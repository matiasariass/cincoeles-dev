// Espejo de verdad: dibuja solo lo que cae dentro de la luna, a la resolución exacta con la que se ve en pantalla.
// Así el reflejo queda nítido de cerca y desde la otra punta del depto, y de lejos cuesta menos.
import * as T from 'three';
const V3 = T.Vector3, V4 = T.Vector4, TODOS = new Set(), RT = []; let nivel = 0;
const mat0 = () => new T.ShaderMaterial({ name: 'Espejo', uniforms: { t: { value: null }, m: { value: new T.Matrix4() }, lim: { value: new V4() }, c: { value: new T.Color(.965, .975, .97) } },
  vertexShader: 'uniform mat4 m;varying vec4 q;void main(){q=m*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform sampler2D t;uniform vec3 c;uniform vec4 lim;varying vec4 q;void main(){vec2 u=clamp(q.xy/q.w,lim.xy,lim.zw);gl_FragColor=vec4(texture2D(t,u).rgb*c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
function lienzo(n, w, h) { let r = RT[n]; if (!r) r = RT[n] = new T.WebGLRenderTarget(16, 16, { type: T.HalfFloatType, samples: 4 }); const W = Math.min(4096, Math.ceil(w / 256) * 256), H = Math.min(4096, Math.ceil(h / 256) * 256); if (r.width < W || r.height < H) r.setSize(Math.max(r.width, W), Math.max(r.height, H)); return r; }
export class Espejo extends T.Mesh {
  static vista = null;
  constructor(g, bases) {
    super(g, mat0()); this.isReflector = true; this.bases = bases; for (const b of bases) b.visible = false; TODOS.add(this); g.computeBoundingBox(); const bb = g.boundingBox, pts = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) pts.push(new V3(x, y, 0));
    const cam = new T.PerspectiveCamera(), pos = new V3(), n = new V3(), cp = new V3(), rot = new T.Matrix4(), look = new V3(), v = new V3(), tg = new V3(), pl = new T.Plane(), cl = new V4(), q = new V4(), C = new T.Matrix4(), vp = new V4(), e4 = new V4(), P = new T.Matrix4();
    this.onBeforeRender = (r, scene, camera) => {
      if (nivel > 1 || camera.isOrthographicCamera || (nivel && Espejo.vista)) return; pos.setFromMatrixPosition(this.matrixWorld); cp.setFromMatrixPosition(camera.matrixWorld); rot.extractRotation(this.matrixWorld); n.set(0, 0, 1).applyMatrix4(rot); v.subVectors(pos, cp); if (v.dot(n) > 0) return;
      v.reflect(n).negate().add(pos); rot.extractRotation(camera.matrixWorld); look.set(0, 0, -1).applyMatrix4(rot).add(cp); tg.subVectors(pos, look).reflect(n).negate().add(pos); cam.position.copy(v); cam.up.set(0, 1, 0).applyMatrix4(rot).reflect(n); cam.lookAt(tg); cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld(); P.copy(camera.userData.P0 || camera.projectionMatrix);
      // rectángulo que ocupa la luna en pantalla
      let x0 = 1, x1 = -1, y0 = 1, y1 = -1; for (const p of pts) { e4.set(p.x, p.y, p.z, 1).applyMatrix4(this.matrixWorld).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(P); if (e4.w < .06) { x0 = y0 = -1; x1 = y1 = 1; break; } const x = e4.x / e4.w, y = e4.y / e4.w; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      r.getCurrentViewport(vp); const px = 3 / vp.z, py = 3 / vp.w; x0 = Math.max(-1, x0 - px); x1 = Math.min(1, x1 + px); y0 = Math.max(-1, y0 - py); y1 = Math.min(1, y1 + py); if (x1 - x0 < 1e-4 || y1 - y0 < 1e-4) return;
      const k = nivel ? 1 : 1.4, w = Math.min(4096, Math.max(24, Math.ceil((x1 - x0) / 2 * vp.z * k))), h = Math.min(4096, Math.max(24, Math.ceil((y1 - y0) / 2 * vp.w * k))), rt = lienzo(nivel, w, h); rt.viewport.set(0, 0, w, h); rt.scissor.set(0, 0, w, h); rt.scissorTest = true;
      const sx = 2 / (x1 - x0), sy = 2 / (y1 - y0); C.set(sx, 0, 0, -(x1 + x0) / (x1 - x0), 0, sy, 0, -(y1 + y0) / (y1 - y0), 0, 0, 1, 0, 0, 0, 0, 1); C.elements[8] = 0; C.elements[9] = 0;
      cam.projectionMatrix.multiplyMatrices(C, P); (cam.userData.P0 ||= new T.Matrix4()).copy(cam.projectionMatrix); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); const a = w / rt.width, b = h / rt.height, u = this.material.uniforms;
      const M = u.m.value; M.set(a / 2, 0, 0, a / 2, 0, b / 2, 0, b / 2, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse).multiply(this.matrixWorld); u.lim.value.set(.5 / rt.width, .5 / rt.height, a - .5 / rt.width, b - .5 / rt.height); u.t.value = rt.texture; this.material.uniformsNeedUpdate = true;
      // recorte: nada de lo que está detrás del espejo
      pl.setFromNormalAndCoplanarPoint(n, pos).applyMatrix4(cam.matrixWorldInverse); cl.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const m = cam.projectionMatrix.elements; q.set((Math.sign(cl.x) + m[8]) / m[0], (Math.sign(cl.y) + m[9]) / m[5], -1, (1 + m[10]) / m[14]); cl.multiplyScalar(2 / cl.dot(q)); m[2] = cl.x; m[6] = cl.y; m[10] = cl.z + 1 - .0005; m[14] = cl.w;
      const t0 = r.getRenderTarget(), au = r.shadowMap.autoUpdate, nu = r.shadowMap.needsUpdate, tm = r.toneMapping, otros = []; this.visible = false; if (nivel) for (const o of TODOS) if (o !== this) { otros.push([o, o.visible]); o.visible = false; for (const s of o.bases) s.visible = true; }
      const fin = Espejo.vista && Espejo.vista(this); nivel++; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; r.setRenderTarget(rt); r.state.buffers.depth.setMask(true); r.clear(); r.render(scene, cam); nivel--; if (fin) fin(); r.shadowMap.autoUpdate = au; r.shadowMap.needsUpdate = nu; r.toneMapping = tm; r.setRenderTarget(t0);
      for (const [o, v] of otros) { o.visible = v; for (const s of o.bases) s.visible = false; } this.visible = true;
    };
  }
  plano(on) { for (const b of this.bases) b.visible = on; }
  dispose() { TODOS.delete(this); this.material.dispose(); this.geometry.dispose(); }
}
