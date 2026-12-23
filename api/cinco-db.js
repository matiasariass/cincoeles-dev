// cincoELES.dev · base compartida para los juegos fuera de claude.ai (Vercel + Upstash Redis)
// La usan los rankings de Bajamar, Mochilero y Un Día Tranqui (POST /api/cinco-db). Lee la conexión de las variables que crea
// la integración de Upstash en Vercel: KV_REST_API_URL / KV_REST_API_TOKEN
// (o UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN).

// Busca la conexión con cualquier nombre que le haya puesto Vercel (con o sin prefijo, p. ej. STORAGE_KV_REST_API_URL)
function findConn() {
  const env = process.env;
  const pairs = [['KV_REST_API_URL', 'KV_REST_API_TOKEN'], ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN']];
  for (const [u, t] of pairs) if (env[u] && env[t]) return [env[u], env[t]];
  for (const k of Object.keys(env)) {
    for (const [u, t] of pairs) {
      if (k.endsWith('_' + u)) { const pre = k.slice(0, -u.length); if (env[pre + t]) return [env[k], env[pre + t]]; }
    }
  }
  return [null, null];
}
const [URL_, TOKEN] = findConn();
const GAMES = new Set(['bajamar', 'mochilero', 'a-ojo', 'aojo', 'zombitipeo', 'un-dia-tranqui', 'tranqui']);
const MAX_DATA = 64 * 1024;      // bytes por documento
const MAX_LIST = 500;
const TTL = 60 * 60 * 24 * 120;  // los documentos viven 120 días desde su última escritura

async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'content-type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw Object.assign(new Error('redis ' + r.status), { code: 'unavailable' });
  const out = await r.json();
  return out.map((x) => { if (x.error) throw Object.assign(new Error(x.error), { code: 'unavailable' }); return x.result; });
}

function bad(res, status, error, code) { res.status(status).json({ error, code: code || 'invalid-argument' }); }

// rutas tipo "rank/2026-11-29/abc123": segmentos cortos, sin caracteres raros
function cleanPath(p) {
  if (typeof p !== 'string' || p.length > 200) return null;
  const segs = p.split('/');
  if (!segs.length || segs.length > 8) return null;
  if (!segs.every((s) => /^[A-Za-z0-9_.:@-]{1,80}$/.test(s) && s !== '.' && s !== '..')) return null;
  if (segs[0] === 'data') return null;   // los guardados personales quedan en el navegador
  return segs;
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const chunks = []; for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return bad(res, 405, 'Usá POST', 'method');
  if (!URL_ || !TOKEN) return bad(res, 503, 'Falta conectar Upstash Redis en Vercel', 'unavailable');
  let b;
  try { b = await readBody(req); } catch (e) { return bad(res, 400, 'JSON inválido'); }
  const game = String(b.game || '');
  if (!GAMES.has(game)) return bad(res, 400, 'Juego desconocido');
  const op = b.op;
  try {
    if (op === 'ping') return res.json({ ok: true });

    const segs = cleanPath(b.path);
    if (!segs) return bad(res, 400, 'Ruta inválida');
    const base = 'cinco:' + game + ':';

    if (op === 'list') {
      const col = segs.join('/');
      const lim = Math.max(1, Math.min(MAX_LIST, parseInt(b.limit, 10) || MAX_LIST));
      const ids = await redis([['ZREVRANGE', base + 'col:' + col, 0, lim - 1]]).then((r) => r[0] || []);
      if (!ids.length) return res.json({ docs: [] });
      const vals = await redis([['MGET', ...ids.map((id) => base + 'doc:' + col + '/' + id)]]).then((r) => r[0]);
      const docs = []; const gone = [];
      ids.forEach((id, i) => { if (vals[i] == null) gone.push(id); else { try { docs.push({ id, data: JSON.parse(vals[i]) }); } catch (_) {} } });
      if (gone.length) redis([['ZREM', base + 'col:' + col, ...gone]]).catch(() => {});
      return res.json({ docs });
    }

    if (segs.length < 2) return bad(res, 400, 'Falta el id del documento');
    const docPath = segs.join('/');
    const col = segs.slice(0, -1).join('/');
    const id = segs[segs.length - 1];
    const key = base + 'doc:' + docPath;

    if (op === 'get') {
      const v = await redis([['GET', key]]).then((r) => r[0]);
      return res.json({ data: v == null ? null : JSON.parse(v) });
    }
    if (op === 'del') {
      await redis([['DEL', key], ['ZREM', base + 'col:' + col, id]]);
      return res.json({ ok: true });
    }
    if (op === 'set' || op === 'merge') {
      if (!b.data || typeof b.data !== 'object' || Array.isArray(b.data)) return bad(res, 400, 'Datos inválidos');
      let data = b.data;
      if (op === 'merge') {
        const cur = await redis([['GET', key]]).then((r) => r[0]);
        if (cur != null) { try { data = Object.assign(JSON.parse(cur), b.data); } catch (_) {} }
      }
      const json = JSON.stringify(data);
      if (Buffer.byteLength(json) > MAX_DATA) return bad(res, 413, 'Documento muy grande');
      await redis([
        ['SET', key, json, 'EX', TTL],
        ['ZADD', base + 'col:' + col, Date.now(), id],
        ['EXPIRE', base + 'col:' + col, TTL],
      ]);
      return res.json({ ok: true });
    }
    return bad(res, 400, 'Operación desconocida');
  } catch (e) {
    return bad(res, 500, e.message || 'Error', e.code || 'unavailable');
  }
};

// la usa también api/avisos.js
module.exports.redis = redis;
module.exports.conectado = () => !!(URL_ && TOKEN);
