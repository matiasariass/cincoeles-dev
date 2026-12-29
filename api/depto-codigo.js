// DeptoDeco · códigos de guardado. Cada código corto apunta a una copia comprimida del proyecto en el mismo Upstash de los rankings.
//
// POST { op:'guardar', d } → { codigo }     d: proyecto comprimido (gzip en base64url)
// POST { op:'traer', codigo } → { d }       null si no existe
//
// Lo guardado no se puede listar ni cambiar desde afuera: guardar de nuevo da otro código. Vive un año desde el último uso.
const crypto = require('crypto');
const db = require('./cinco-db.js');
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ', LARGO = 8, TTL = 60 * 60 * 24 * 365, MAX = 900 * 1024, POR_HORA = { guardar: 40, traer: 60 };
const nuevo = () => Array.from({ length: LARGO }, () => LETRAS[crypto.randomInt(LETRAS.length)]).join('');
const mal = (res, st, error) => res.status(st).json({ error });
async function cuerpo(req) { if (req.body && typeof req.body === 'object') return req.body; if (typeof req.body === 'string') return JSON.parse(req.body || '{}'); const c = []; for await (const x of req) c.push(x); return JSON.parse(Buffer.concat(c).toString('utf8') || '{}'); }

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return mal(res, 405, 'Usá POST');
  if (!db.conectado()) return mal(res, 503, 'Falta conectar Upstash Redis en Vercel');
  let b; try { b = await cuerpo(req); } catch { return mal(res, 400, 'JSON inválido'); }
  if (!Object.hasOwn(POR_HORA, b.op)) return mal(res, 400, 'Operación desconocida');
  try {
    // tope por conexión para que nadie llene la base ni pruebe códigos al azar
    const quien = crypto.createHash('sha256').update(String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '')).digest('hex').slice(0, 16);
    const kq = 'depto:tope:' + b.op + ':' + quien + ':' + Math.floor(Date.now() / 36e5), [n] = await db.redis([['INCR', kq], ['EXPIRE', kq, 3700]]);
    if (n > POR_HORA[b.op]) return mal(res, 429, 'Demasiados intentos. Probá dentro de un rato.');
    if (b.op === 'guardar') {
      if (typeof b.d !== 'string' || !/^H4sI[\w-]{20,}$/.test(b.d)) return mal(res, 400, 'Datos inválidos');
      if (b.d.length > MAX) return mal(res, 413, 'El proyecto es muy grande');
      for (let i = 0; i < 6; i++) { const c = nuevo(), [ok] = await db.redis([['SET', 'depto:cod:' + c, b.d, 'EX', TTL, 'NX']]); if (ok) return res.json({ codigo: c }); }
      return mal(res, 500, 'No se pudo crear el código');
    }
    const c = String(b.codigo || '').toUpperCase().replace(/[^A-Z]/g, ''); if (c.length !== LARGO) return res.json({ d: null });
    const [d] = await db.redis([['GETEX', 'depto:cod:' + c, 'EX', TTL]]); return res.json({ d: d || null });
  } catch (e) { return mal(res, 500, 'No se pudo conectar con la base'); }
};
