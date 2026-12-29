// Iluminación global: trazador de rayos en CPU que corre en un worker.
// Calcula lightmaps de paredes, pisos y techos, y un volumen de luz para los muebles.
let job = 0;
onmessage = e => { const m = e.data; job = m.id; if (m.boxes) run(m, m.id); };
const EPS = 1e-4;
function run(m, id) {
  const B = m.boxes, S = 13, n = B.length / S;
  // AABB por caja y BVH
  const mn = new Float32Array(n * 3), mx = new Float32Array(n * 3), idx = new Uint32Array(n);
  for (let i = 0; i < n; i++) {
    const o = i * S, c = Math.abs(B[o + 6]), s = Math.abs(B[o + 7]), hx = B[o + 3] * c + B[o + 5] * s, hz = B[o + 3] * s + B[o + 5] * c;
    mn[i * 3] = B[o] - hx; mx[i * 3] = B[o] + hx; mn[i * 3 + 1] = B[o + 1] - B[o + 4]; mx[i * 3 + 1] = B[o + 1] + B[o + 4]; mn[i * 3 + 2] = B[o + 2] - hz; mx[i * 3 + 2] = B[o + 2] + hz; idx[i] = i;
  }
  const nodes = [];
  (function build(a, b) {
    const k = nodes.length, nd = { a, b, l: -1, r: -1, m: [1e9, 1e9, 1e9], M: [-1e9, -1e9, -1e9] }; nodes.push(nd);
    for (let i = a; i < b; i++) for (let j = 0; j < 3; j++) { nd.m[j] = Math.min(nd.m[j], mn[idx[i] * 3 + j]); nd.M[j] = Math.max(nd.M[j], mx[idx[i] * 3 + j]); }
    if (b - a > 3) {
      let ax = 0, best = -1; for (let j = 0; j < 3; j++) if (nd.M[j] - nd.m[j] > best) { best = nd.M[j] - nd.m[j]; ax = j; }
      const part = Array.from(idx.subarray(a, b)).sort((p, q) => mn[p * 3 + ax] + mx[p * 3 + ax] - mn[q * 3 + ax] - mx[q * 3 + ax]); idx.set(part, a);
      const mid = (a + b) >> 1; nd.l = build(a, mid); nd.r = build(mid, b);
    }
    return k;
  })(0, n);
  const N = nodes.length, nb = new Float32Array(N * 6), nl = new Int32Array(N * 4);
  nodes.forEach((d, i) => { nb.set(d.m, i * 6); nb.set(d.M, i * 6 + 3); nl[i * 4] = d.l; nl[i * 4 + 1] = d.r; nl[i * 4 + 2] = d.a; nl[i * 4 + 3] = d.b; });
  const st = new Int32Array(64);
  let hT, hI, hx, hy, hz; // impacto
  function trace(ox, oy, oz, dx, dy, dz, tmax, any) {
    const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9); let sp = 0; st[sp++] = 0; hT = tmax; hI = -1;
    while (sp) {
      const k = st[--sp], q = k * 6;
      let a = (nb[q] - ox) * ix, b = (nb[q + 3] - ox) * ix, t0 = Math.min(a, b), t1 = Math.max(a, b);
      a = (nb[q + 1] - oy) * iy; b = (nb[q + 4] - oy) * iy; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
      a = (nb[q + 2] - oz) * iz; b = (nb[q + 5] - oz) * iz; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
      if (t1 < Math.max(t0, 0) || t0 > hT) continue;
      if (nl[k * 4] >= 0) { st[sp++] = nl[k * 4]; st[sp++] = nl[k * 4 + 1]; continue; }
      for (let i = nl[k * 4 + 2]; i < nl[k * 4 + 3]; i++) {
        const o = idx[i] * S, c = B[o + 6], s = B[o + 7], px = ox - B[o], pz = oz - B[o + 2], py = oy - B[o + 1];
        const lx = px * c - pz * s, lz = px * s + pz * c, ex = dx * c - dz * s, ez = dx * s + dz * c;
        const jx = 1 / (ex || 1e-9), jz = 1 / (ez || 1e-9);
        let u = (-B[o + 3] - lx) * jx, v = (B[o + 3] - lx) * jx, n0 = Math.min(u, v), n1 = Math.max(u, v), ax = 0;
        u = (-B[o + 4] - py) * iy; v = (B[o + 4] - py) * iy; let w = Math.min(u, v); if (w > n0) { n0 = w; ax = 1; } n1 = Math.min(n1, Math.max(u, v));
        u = (-B[o + 5] - lz) * jz; v = (B[o + 5] - lz) * jz; w = Math.min(u, v); if (w > n0) { n0 = w; ax = 2; } n1 = Math.min(n1, Math.max(u, v));
        if (n1 < n0 || n0 < EPS || n0 >= hT) continue; // arrancar adentro de una caja no cuenta
        if (any) return true;
        hT = n0; hI = idx[i];
        if (ax === 0) { const g = ex > 0 ? -1 : 1; hx = g * c; hy = 0; hz = -g * s; }
        else if (ax === 1) { hx = 0; hy = dy > 0 ? -1 : 1; hz = 0; }
        else { const g = ez > 0 ? -1 : 1; hx = g * s; hy = 0; hz = g * c; }
      }
    }
    return hI >= 0;
  }
  const sun = m.sun, sky = m.sky, lamps = m.lamps, F = m.surf;
  F.forEach(f => { f.k = f.nu * f.nv; f.sum = new Float32Array(f.k * 3); f.val = new Float32Array(f.k * 3); f.ok = new Uint8Array(f.k); });
  let mean = [0, 0, 0], cnt = 0;
  function skyL(dy, out) { if (dy >= 0) { const t = Math.sqrt(dy); for (let i = 0; i < 3; i++) out[i] = sky.hor[i] * (1 - t) + sky.top[i] * t; } else for (let i = 0; i < 3; i++) out[i] = sky.gnd[i]; }
  const L = [0, 0, 0];
  // ventanas: se muestrean directamente para que la luz de afuera llegue sin ruido
  const ARR = [0, 1, 0], PT = m.noche ? [] : m.portals; const pd = [0, 0, 0];
  function portal(q, su, sv, ox, oy, oz) { // deja en L la luz y en pd la dirección; devuelve ángulo sólido / muestra
    const V = q.v || ARR, ax = q.o[0] + q.u[0] * su * q.w + V[0] * sv * q.h - ox, ay = q.o[1] + V[1] * sv * q.h - oy, az = q.o[2] + q.u[2] * su * q.w + V[2] * sv * q.h - oz, d2 = ax * ax + ay * ay + az * az, d = Math.sqrt(d2); pd[0] = ax / d; pd[1] = ay / d; pd[2] = az / d; const c = -(pd[0] * q.n[0] + pd[1] * q.n[1] + pd[2] * q.n[2]); if (c <= .001) return 0;
    if (trace(ox, oy, oz, pd[0], pd[1], pd[2], 60, true)) return 0; skyL(pd[1], L); return c * q.w * q.h / Math.max(d2, .02);
  }
  function radiance(ox, oy, oz, dx, dy, dz, first) {
    if (!trace(ox, oy, oz, dx, dy, dz, 60, false)) { if (first && PT.length) { L[0] = L[1] = L[2] = 0; } else skyL(dy, L); return; }
    const o = hI * S, nx = hx, ny = hy, nz = hz, px = ox + dx * hT + nx * .004, py = oy + dy * hT + ny * .004, pz = oz + dz * hT + nz * .004;
    let E0 = 0, E1 = 0, E2 = 0;
    const cs = nx * sun.d[0] + ny * sun.d[1] + nz * sun.d[2];
    if (cs > 0 && sun.e[0] > .01 && !trace(px, py, pz, sun.d[0], sun.d[1], sun.d[2], 60, true)) { E0 += sun.e[0] * cs; E1 += sun.e[1] * cs; E2 += sun.e[2] * cs; }
    if (lamps.length) { // una lámpara al azar por impacto
      const q = lamps[(Math.random() * lamps.length) | 0]; let ax = q.p[0] - px, ay = q.p[1] - py, az = q.p[2] - pz; const d2 = ax * ax + ay * ay + az * az, d = Math.sqrt(d2); ax /= d; ay /= d; az /= d; const cl = nx * ax + ny * ay + nz * az;
      if (cl > 0 && d < 8 && !trace(px, py, pz, ax, ay, az, d - .12, true)) { const w = cl / Math.max(d2, .05) * lamps.length; E0 += q.c[0] * w; E1 += q.c[1] * w; E2 += q.c[2] * w; }
    }
    // rebotes siguientes: se reusa lo ya calculado para esa superficie
    const si = B[o + 11]; let g0 = mean[0], g1 = mean[1], g2 = mean[2];
    if (si >= 0) { const f = F[si]; if (nx * f.n[0] + ny * f.n[1] + nz * f.n[2] > .9) { const rx = px - f.o[0], ry = py - f.o[1], rz = pz - f.o[2]; const u = Math.min(f.nu - 1, Math.max(0, ((rx * f.u[0] + ry * f.u[1] + rz * f.u[2]) / f.w * f.nu) | 0)), v = Math.min(f.nv - 1, Math.max(0, ((rx * f.v[0] + ry * f.v[1] + rz * f.v[2]) / f.h * f.nv) | 0)), k = (v * f.nu + u) * 3; g0 = f.val[k]; g1 = f.val[k + 1]; g2 = f.val[k + 2]; } else { g0 *= .3; g1 *= .3; g2 *= .3; } }
    else { g0 *= .8; g1 *= .8; g2 *= .8; }
    L[0] = B[o + 8] / Math.PI * (E0 + g0); L[1] = B[o + 9] / Math.PI * (E1 + g1); L[2] = B[o + 10] / Math.PI * (E2 + g2);
    const cap = 12; for (let i = 0; i < 3; i++) if (L[i] > cap) L[i] = cap;
  }
  function inside(x, y, z) { for (let i = 0; i < n; i++) { const o = i * S; if (Math.abs(y - B[o + 1]) >= B[o + 4]) continue; const px = x - B[o], pz = z - B[o + 2], c = B[o + 6], s = B[o + 7]; if (Math.abs(px * c - pz * s) < B[o + 3] && Math.abs(px * s + pz * c) < B[o + 5]) return true; } return false; }
  const inPoly = (p, x, z) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; };
  F.forEach(f => { for (let v = 0; v < f.nv; v++) for (let u = 0; u < f.nu; u++) { const a = (u + .5) / f.nu * f.w, b = (v + .5) / f.nv * f.h, x = f.o[0] + f.u[0] * a + f.v[0] * b + f.n[0] * .02, y = f.o[1] + f.u[1] * a + f.v[1] * b + f.n[1] * .02, z = f.o[2] + f.u[2] * a + f.v[2] * b + f.n[2] * .02; f.ok[v * f.nu + u] = (!f.poly || f.poly.some(p => inPoly(p, x, z))) && !inside(x, y, z) ? 1 : 0; } });
  const V = m.vol, vn = V.n[0] * V.n[1] * V.n[2], vsum = new Float32Array(vn * 12), vok = new Uint8Array(vn);
  for (let i = 0; i < vn; i++) { const x = i % V.n[0], y = ((i / V.n[0]) | 0) % V.n[1], z = (i / V.n[0] / V.n[1]) | 0, wx = V.o[0] + x * V.s[0], wz = V.o[2] + z * V.s[2]; vok[i] = m.polys.some(p => inPoly(p, wx, wz)) && !inside(wx, V.o[1] + y * V.s[1], wz) ? 1 : 0; }
  function fill(val, ok, dims, ch) { // rellena puntos inválidos con sus vecinos
    let have = ok.slice(); const [a, b, c] = dims;
    for (let it = 0; it < 6; it++) { const nx = have.slice(); let left = 0; for (let i = 0; i < have.length; i++) if (!have[i]) { const x = i % a, y = ((i / a) | 0) % b, z = (i / a / b) | 0; let w = 0; const acc = new Float32Array(ch); for (let dz = -1; dz < 2; dz++) for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const X = x + dx, Y = y + dy, Z = z + dz; if (X < 0 || Y < 0 || Z < 0 || X >= a || Y >= b || Z >= c) continue; const j = X + a * (Y + b * Z); if (have[j]) { w++; for (let q = 0; q < ch; q++) acc[q] += val[j * ch + q]; } } if (w) { for (let q = 0; q < ch; q++) val[i * ch + q] = acc[q] / w; nx[i] = 1; } else left++; } have = nx; if (!left) break; }
  }
  function blur(f, src) { const o = new Float32Array(src.length); for (let v = 0; v < f.nv; v++) for (let u = 0; u < f.nu; u++) { let w = 0, a = 0, b = 0, c = 0; for (let dv = -1; dv < 2; dv++) for (let du = -1; du < 2; du++) { const U = u + du, Q = v + dv; if (U < 0 || Q < 0 || U >= f.nu || Q >= f.nv) continue; const k = (Q * f.nu + U), g = (du ? 1 : 2) * (dv ? 1 : 2); w += g; a += src[k * 3] * g; b += src[k * 3 + 1] * g; c += src[k * 3 + 2] * g; } const k = (v * f.nu + u) * 3; o[k] = a / w; o[k + 1] = b / w; o[k + 2] = c / w; } return o; }
  let pass = 0, tot = 0;
  function step() {
    if (id !== job) return;
    const spp = pass < 2 ? 12 : m.spp, warm = pass === 0; if (pass === 1) { F.forEach(f => f.sum.fill(0)); vsum.fill(0); tot = 0; }
    let ms = [0, 0, 0], mc = 0;
    for (const f of F) {
      const [nx, ny, nz] = f.n, ux = f.u, vx = f.v;
      for (let i = 0; i < f.k; i++) {
        if (!f.ok[i]) continue; let a = 0, b = 0, c = 0; const iu = i % f.nu, iv = (i / f.nu) | 0;
        for (let s = 0; s < spp; s++) {
          const r1 = (s + Math.random()) / spp, r2 = Math.random() * 6.28318, sr = Math.sqrt(r1), cz = Math.sqrt(1 - r1), sx = sr * Math.cos(r2), sy = sr * Math.sin(r2);
          const pu = (iu + Math.random()) / f.nu * f.w, pv = (iv + Math.random()) / f.nv * f.h;
          radiance(f.o[0] + ux[0] * pu + vx[0] * pv + nx * .006, f.o[1] + ux[1] * pu + vx[1] * pv + ny * .006, f.o[2] + ux[2] * pu + vx[2] * pv + nz * .006, ux[0] * sx + vx[0] * sy + nx * cz, ux[1] * sx + vx[1] * sy + ny * cz, ux[2] * sx + vx[2] * sy + nz * cz, true);
          a += L[0]; b += L[1]; c += L[2];
        }
        for (const q of PT) { const K = 3; for (let s = 0; s < K * K; s++) { const pu = (iu + Math.random()) / f.nu * f.w, pv = (iv + Math.random()) / f.nv * f.h; const w = portal(q, ((s % K) + Math.random()) / K, (((s / K) | 0) + Math.random()) / K, f.o[0] + ux[0] * pu + vx[0] * pv + nx * .006, f.o[1] + ux[1] * pu + vx[1] * pv + ny * .006, f.o[2] + ux[2] * pu + vx[2] * pv + nz * .006); if (!w) continue; const cs = pd[0] * nx + pd[1] * ny + pd[2] * nz; if (cs <= 0) continue; const g = w * cs / (K * K) * spp / Math.PI; a += L[0] * g; b += L[1] * g; c += L[2] * g; } }
        const k = i * 3; f.sum[k] += a; f.sum[k + 1] += b; f.sum[k + 2] += c;
      }
    }
    tot += spp;
    if (m.directo) for (const f of F) { // luz directa de las lámparas, con sombra suave
      f.dir ||= new Float32Array(f.k * 3); if (pass === 1) f.dir.fill(0); const [nx, ny, nz] = f.n, Ls = lamps.filter(q => { const d = (q.p[0] - f.o[0]) * nx + (q.p[1] - f.o[1]) * ny + (q.p[2] - f.o[2]) * nz; return d > .01 && d < 7; });
      for (const q of Ls) for (let i = 0; i < f.k; i++) { if (!f.ok[i]) continue; const pu = ((i % f.nu) + Math.random()) / f.nu * f.w, pv = (((i / f.nu) | 0) + Math.random()) / f.nv * f.h, ox = f.o[0] + f.u[0] * pu + f.v[0] * pv + nx * .006, oy = f.o[1] + f.u[1] * pu + f.v[1] * pv + ny * .006, oz = f.o[2] + f.u[2] * pu + f.v[2] * pv + nz * .006; let ax = q.p[0] + (Math.random() - .5) * .09 - ox, ay = q.p[1] - oy, az = q.p[2] + (Math.random() - .5) * .09 - oz; const d2 = ax * ax + ay * ay + az * az; if (d2 > 49) continue; const d = Math.sqrt(d2); ax /= d; ay /= d; az /= d; const cl = nx * ax + ny * ay + nz * az; if (cl <= 0 || trace(ox, oy, oz, ax, ay, az, d - .12, true)) continue; const v = 1 - (d / 7) ** 4, w = cl * v * v / Math.max(d2, .04), k = i * 3; f.dir[k] += q.c[0] * w; f.dir[k + 1] += q.c[1] * w; f.dir[k + 2] += q.c[2] * w; } }
    for (const f of F) { const g = Math.PI / tot; for (let i = 0; i < f.k * 3; i++) f.val[i] = f.sum[i] * g; fill(f.val, f.ok, [f.nu, f.nv, 1], 3); f.val = blur(f, blur(f, f.val)); for (let i = 0; i < f.k; i++) if (f.ok[i]) { mc++; for (let q = 0; q < 3; q++) ms[q] += f.val[i * 3 + q]; } }
    mean = ms.map(x => x / Math.max(1, mc));
    const vs = spp * 2;
    for (let i = 0; i < vn; i++) {
      if (!vok[i]) continue; const x = V.o[0] + (i % V.n[0]) * V.s[0], y = V.o[1] + (((i / V.n[0]) | 0) % V.n[1]) * V.s[1], z = V.o[2] + ((i / V.n[0] / V.n[1]) | 0) * V.s[2];
      for (let s = 0; s < vs; s++) { const dy = 1 - 2 * (s + Math.random()) / vs, r = Math.sqrt(Math.max(0, 1 - dy * dy)), p = Math.random() * 6.28318, dx = r * Math.cos(p), dz = r * Math.sin(p); radiance(x, y, z, dx, dy, dz, true); const k = i * 12; for (let q = 0; q < 3; q++) { const l = L[q]; vsum[k + q] += l; vsum[k + 3 + q] += l * dx; vsum[k + 6 + q] += l * dy; vsum[k + 9 + q] += l * dz; } }
      for (const q of PT) for (let s = 0; s < 9; s++) { const w = portal(q, ((s % 3) + Math.random()) / 3, (((s / 3) | 0) + Math.random()) / 3, x, y, z); if (!w) continue; const g = Math.min(w, 6) / 9 * vs / (4 * Math.PI), k = i * 12; for (let c = 0; c < 3; c++) { const l = L[c] * g; vsum[k + c] += l; vsum[k + 3 + c] += l * pd[0]; vsum[k + 6 + c] += l * pd[1]; vsum[k + 9 + c] += l * pd[2]; } }
    }
    const vol = new Float32Array(vn * 12), g = Math.PI / (tot * 2); for (let i = 0; i < vn * 12; i++) vol[i] = vsum[i] * g * (i % 12 < 3 ? 1 : 2);
    if (m.directo) for (let i = 0; i < vn; i++) { if (!vok[i]) continue; const x = V.o[0] + (i % V.n[0]) * V.s[0], y = V.o[1] + (((i / V.n[0]) | 0) % V.n[1]) * V.s[1], z = V.o[2] + ((i / V.n[0] / V.n[1]) | 0) * V.s[2], k = i * 12; for (const q of lamps) { let ax = q.p[0] - x, ay = q.p[1] - y, az = q.p[2] - z; const d2 = ax * ax + ay * ay + az * az; if (d2 > 49) continue; const d = Math.sqrt(d2) || .01; ax /= d; ay /= d; az /= d; if (trace(x, y, z, ax, ay, az, d - .12, true)) continue; const v = 1 - (d / 7) ** 4, w = v * v / Math.max(d2, .3); for (let c = 0; c < 3; c++) { const l = q.c[c] * w; vol[k + c] += l * .25; vol[k + 3 + c] += l * .5 * ax; vol[k + 6 + c] += l * .5 * ay; vol[k + 9 + c] += l * .5 * az; } } }
    fill(vol, vok, V.n, 12); pass++; const np = Math.max(1, pass - 1);
    postMessage({ id, maps: F.map(f => { const r = f.val.slice(); if (f.dir) { const D = f.dir.map(x => x / (pass === 1 ? 1 : np)); fill(D, f.ok, [f.nu, f.nv, 1], 3); const S = blur(f, D); for (let i = 0; i < r.length; i++) r[i] += S[i]; } return r; }), vol, mean, pass, done: pass >= m.passes });
    if (pass < m.passes) setTimeout(step, 0);
  }
  setTimeout(step, 0);
}
