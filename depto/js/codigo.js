// Códigos de guardado: un código corto que apunta a una copia comprimida de todo lo que se cambió.
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ', LARGO = 8, API = '/api/depto-codigo';
export const limpio = s => String(s || '').toUpperCase().replace(/[^A-Z]/g, ''), lindo = c => c.slice(0, 4) + '-' + c.slice(4), valido = s => limpio(s).length === LARGO && [...limpio(s)].every(x => LETRAS.includes(x));
const nuevo = () => [...crypto.getRandomValues(new Uint32Array(LARGO))].map(n => LETRAS[n % LETRAS.length]).join('');
const pasa = async (bl, S) => new Uint8Array(await new Response(new Blob([bl]).stream().pipeThrough(S)).arrayBuffer());
export const aTexto = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, deTexto = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const aprieta = async o => aTexto(await pasa(new TextEncoder().encode(JSON.stringify(o)), new CompressionStream('gzip'))), abre = async t => JSON.parse(new TextDecoder().decode(await pasa(deTexto(t), new DecompressionStream('gzip'))));
const falla = (m, c) => Object.assign(new Error(m), { claro: 1, c });
const pide = async b => { let r, j; try { r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }); j = await r.json(); } catch { throw falla('No hay conexión con el guardado. Probá de nuevo en un rato.'); } if (!r.ok) throw falla(r.status === 413 ? 'Hay demasiadas cosas para un solo código. Sacá alguna foto y probá de nuevo.' : j.error || 'No se pudo guardar.'); return j; };
let ult = null;
export async function guarda(o, db) { // db: base del artefacto; sin ella, la del sitio
  const d = await aprieta(o); if (ult && ult.d === d) return ult.c; let c; if (db) { c = nuevo(); const q = db.doc('codigos/' + c); if ((await q.get()).exists) return guarda(o, db); await q.set({ d, t: Date.now() }); } else c = (await pide({ op: 'guardar', d })).codigo; ult = { d, c }; return c;
}
export async function trae(s, db) { const c = limpio(s); let d; if (db) { const q = await db.doc('codigos/' + c).get(); d = q.exists ? q.data().d : null; } else d = (await pide({ op: 'traer', codigo: c })).d; if (!d) return null; try { return await abre(d); } catch { throw falla('Ese código está dañado.'); } }
