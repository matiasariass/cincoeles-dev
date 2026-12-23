// cincoELES.dev · avisos de actualización para la app instalada (Web Push, sin librerías)
//
// GET  /api/avisos  → qué versión está publicada y qué cambió. La primera vez que alguien lo llama
//                     después de un redeploy, compara los juegos con la versión anterior y manda la
//                     notificación a todos los que la activaron (una sola vez por versión).
//                     Lo llama la portada en cada visita y, por las dudas, un cron diario (vercel.json).
// POST /api/avisos  → { op:'alta', sub } guarda un celular · { op:'baja', endpoint } lo borra.
//
// Las claves se crean solas la primera vez y quedan en Upstash, nunca en el repo. No hay que configurar nada.

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const db = require('./cinco-db.js');

const K = { claves: 'avisos:claves', estado: 'avisos:estado', subs: 'avisos:subs', hecho: 'avisos:hecho:' };
const MAX_SUBS = 5000;
const SITIO = 'https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || 'cincoeles-dev.vercel.app');
const GENERICO = 'Hay una versión nueva de los juegos. ¡Entrá a verla!';
const sha = (x) => crypto.createHash('sha256').update(x).digest('hex').slice(0, 24);
const b64 = (x) => Buffer.from(x).toString('base64url');
const uno = (cmd) => db.redis([cmd]).then((r) => r[0]);

// ---- versión publicada: una huella por juego + la portada ----
let memoVersion = null;
function version() {
  if (memoVersion) return memoVersion;
  const raiz = path.join(__dirname, '..');
  const juegos = {};
  let portada = '';
  try {
    portada = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
    const re = /href="juegos\/([\w-]+)\/"[\s\S]*?class="name[^"]*">([\s\S]*?)<\/span>/g;
    for (let m; (m = re.exec(portada));) {
      const dir = path.join(raiz, 'juegos', m[1]);
      const h = [];
      (function ver(d) {
        for (const f of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
          const p = path.join(d, f.name);
          if (f.isDirectory()) ver(p); else if (/\.(html|js)$/.test(f.name)) h.push(f.name + sha(fs.readFileSync(p)));
        }
      })(dir);
      juegos[m[1]] = { h: sha(h.join()), n: titulo(m[2]) };
    }
  } catch (e) { /* si faltan archivos, alcanza con el número de commit */ }
  const id = Object.keys(juegos).length ? sha(portada + JSON.stringify(juegos)) : sha(process.env.VERCEL_GIT_COMMIT_SHA || 'local');
  return (memoVersion = { id, juegos });
}
// "AGARRÁ EL<br>MICRÓFONO" → "Agarrá el micrófono"
function titulo(t) {
  t = t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  if (t === 'a ojo') return 'A Ojo';
  if (t === 'un día tranqui') return 'Un Día Tranqui';
  return t.charAt(0).toUpperCase() + t.slice(1);
}
const lista = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]);
function texto(antes, ahora) {
  const nuevos = [], cambios = [];
  for (const s of Object.keys(ahora)) {
    if (!antes[s]) nuevos.push(ahora[s].n); else if (antes[s].h !== ahora[s].h) cambios.push(ahora[s].n);
  }
  const p = [];
  if (nuevos.length) p.push((nuevos.length > 1 ? 'Juegos nuevos: ' : 'Juego nuevo: ') + lista(nuevos) + '.');
  if (cambios.length) p.push('Se ' + (cambios.length > 1 ? 'actualizaron ' : 'actualizó ') + lista(cambios) + '.');
  return p.join(' ') || GENERICO;
}

// ---- claves del servidor (VAPID) ----
let memoClaves = null;
async function claves() {
  if (memoClaves) return memoClaves;
  let v = await uno(['GET', K.claves]);
  if (!v) {
    const jwk = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ format: 'jwk' });
    await uno(['SET', K.claves, JSON.stringify(jwk), 'NX']);
    v = await uno(['GET', K.claves]);      // si dos llegan juntos, gana la primera
  }
  const jwk = JSON.parse(v);
  const pub = b64(Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, 'base64url'), Buffer.from(jwk.y, 'base64url')]));
  return (memoClaves = { pub, priv: crypto.createPrivateKey({ key: jwk, format: 'jwk' }) });
}
function firma(endpoint, c) {
  const cab = b64(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const cuerpo = b64(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SITIO }));
  const s = crypto.sign('sha256', Buffer.from(cab + '.' + cuerpo), { key: c.priv, dsaEncoding: 'ieee-p1363' });
  return 'vapid t=' + cab + '.' + cuerpo + '.' + b64(s) + ', k=' + c.pub;
}

// solo se aceptan los servicios de notificaciones de los navegadores
function endpointValido(e) {
  if (typeof e !== 'string' || e.length > 1000) return false;
  let u; try { u = new URL(e); } catch (_) { return false; }
  return u.protocol === 'https:' && !u.port && !u.username &&
    /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([\w-]+\.)*push\.apple\.com|([\w-]+\.)*notify\.windows\.com)$/.test(u.hostname);
}

// el push va vacío: el service worker pide el texto a /api/avisos al recibirlo
async function mandar() {
  const c = await claves();
  const todo = (await uno(['HGETALL', K.subs])) || [];
  const subs = []; for (let i = 0; i < todo.length; i += 2) subs.push([todo[i], todo[i + 1]]);
  const bajas = []; let ok = 0;
  for (let i = 0; i < subs.length; i += 50) {
    await Promise.all(subs.slice(i, i + 50).map(async ([id, endpoint]) => {
      try {
        const r = await fetch(endpoint, {
          method: 'POST',
          headers: { Authorization: firma(endpoint, c), TTL: '172800', Urgency: 'normal', Topic: 'novedades' },
          signal: AbortSignal.timeout(8000),
        });
        if (r.status === 404 || r.status === 410) bajas.push(id); else if (r.ok) ok++;
      } catch (_) { /* ese celular lo recibe en la próxima */ }
    }));
  }
  if (bajas.length) await uno(['HDEL', K.subs, ...bajas]);
  return ok;
}

async function revisar() {
  const v = version();
  const prev = JSON.parse((await uno(['GET', K.estado])) || 'null');
  if (prev && prev.id === v.id) return prev.texto;
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') return GENERICO;
  // una sola vez por versión, aunque entren muchos juntos o quede abierto un deploy viejo
  if (!(await uno(['SET', K.hecho + v.id, '1', 'NX', 'EX', 31536000]))) return prev ? prev.texto : GENERICO;
  const t = prev ? texto(prev.juegos, v.juegos) : GENERICO;
  await uno(['SET', K.estado, JSON.stringify({ id: v.id, juegos: v.juegos, texto: t })]);
  if (prev) await mandar();
  return t;
}

async function cuerpo(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const p = []; for await (const c of req) p.push(c);
  return JSON.parse(Buffer.concat(p).toString('utf8') || '{}');
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!db.conectado()) return res.status(503).json({ error: 'Falta conectar Upstash Redis en Vercel' });
  try {
    if (req.method === 'GET') {
      const t = await revisar();
      return res.status(200).json({ id: version().id, texto: t, clave: (await claves()).pub });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Usá GET o POST' });
    let b; try { b = await cuerpo(req); } catch (_) { return res.status(400).json({ error: 'JSON inválido' }); }
    const e = b.op === 'alta' ? b.sub && b.sub.endpoint : b.endpoint;
    if (!endpointValido(e)) return res.status(400).json({ error: 'Suscripción inválida' });
    if (b.op === 'alta') {
      if ((await uno(['HLEN', K.subs])) >= MAX_SUBS) return res.status(429).json({ error: 'No entran más' });
      await uno(['HSET', K.subs, sha(e), e]);
      return res.status(200).json({ ok: true });
    }
    if (b.op === 'baja') { await uno(['HDEL', K.subs, sha(e)]); return res.status(200).json({ ok: true }); }
    return res.status(400).json({ error: 'Operación desconocida' });
  } catch (err) {
    return res.status(500).json({ error: 'No se pudo revisar' });
  }
};
