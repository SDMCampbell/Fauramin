// Procedural modelling kit. Everything on a machine is merged into one rigidly-skinned mesh (a "Rig"):
// each moving part is a bone, so a whole tractor or implement costs a couple of draw calls however many parts move.
import * as THREE from 'three';
import { makeMachineMaterial, makeGlassMaterial } from './material.js';

const PI = Math.PI;
export const lin = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
// surface: colour, roughness, metalness, dirt pick-up 0..1, lamp channel (0 none, 1 brake, 2 work, 3 beacon, 4 head)
export const mat = (hex, rough = 0.5, metal = 0, dirt = 0.5, lamp = 0) => ({ c: lin(hex), r: rough, m: metal, d: dirt, l: lamp, glass: false });
// Albedos for the config swatches: ACES bleeds bright saturated paint towards pastel, so these sit deeper and purer than
// the swatch and land on it once sunlit and tone-mapped.
const PAINT = { '#19c52a': '#00ae10', '#e8b21a': '#dba600', '#d8322a': '#cf160e', '#2f6fe0': '#1c5ae2', '#ffd21f': '#ffc400', '#c81e5a': '#ea1062', '#1f8f6a': '#0a8a5c', '#2458c9': '#174fd2', '#e07b1c': '#e46a04', '#d43a1e': '#da2a0a' };
export const vivid = (hex, ...a) => mat(PAINT[hex] ?? hex, ...a);
export const M = {
  rubber: mat('#1c1b1a', 0.88, 0, 0.9), tread: mat('#232120', 0.92, 0, 1), black: mat('#141416', 0.55, 0, 0.35), plastic: mat('#1f2023', 0.62, 0, 0.45), gloss: mat('#0b0c0e', 0.22, 0, 0.15),
  chassis: mat('#26282b', 0.6, 0.25, 0.8), iron: mat('#3a3c40', 0.5, 0.7, 0.7), steel: mat('#a9adb2', 0.34, 0.95, 0.25), worn: mat('#aeb2b7', 0.26, 1, 0.12), chrome: mat('#e3e6ea', 0.12, 1, 0.05),
  brass: mat('#b98a3a', 0.35, 0.9, 0.3), tine: mat('#2c2a2d', 0.48, 0.55, 0.5), seat: mat('#2a2c30', 0.85, 0, 0), skin: mat('#c98f6b', 0.7, 0, 0), denim: mat('#39547f', 0.9, 0, 0), hose: mat('#17181a', 0.6, 0, 0.3),
  hydr: mat('#33307a', 0.4, 0.2, 0.3), red: mat('#c4161a', 0.28, 0, 0.1, 1), amber: mat('#ff9a14', 0.3, 0, 0.1, 3), amberRef: mat('#f08a1c', 0.3, 0, 0.2), lamp: mat('#f4f6f2', 0.16, 0.1, 0.05, 2), head: mat('#f4f6f2', 0.14, 0.1, 0.05, 4), white: mat('#f1f1ee', 0.45, 0, 0.3), redRef: mat('#d3201f', 0.35, 0, 0.2),
};
M.glass = { ...mat('#0d1a1e', 0.06, 0, 0), glass: true };

// ---------- shapes: { p:[], n:[], i:[] } ----------
const Q = 4000, B17 = 131072;
// Area-weighted normals with a crease angle, then re-indexed. Small chamfers next to big faces shade like rounded edges.
// Closed shapes are oriented outward automatically (signed volume about the centroid).
export function finish(pos, tris, crease = 0.95) {
  { let mx = 0, my = 0, mz = 0, vol = 0; const c = pos.length / 3; for (let v = 0; v < pos.length; v += 3) { mx += pos[v] / c; my += pos[v + 1] / c; mz += pos[v + 2] / c; }
    for (let t = 0; t < tris.length; t += 3) { const a = tris[t] * 3, b = tris[t + 1] * 3, d = tris[t + 2] * 3, ax = pos[a] - mx, ay = pos[a + 1] - my, az = pos[a + 2] - mz, bx = pos[b] - mx, by = pos[b + 1] - my, bz = pos[b + 2] - mz, dx = pos[d] - mx, dy = pos[d + 1] - my, dz = pos[d + 2] - mz;
      vol += ax * (by * dz - bz * dy) + ay * (bz * dx - bx * dz) + az * (bx * dy - by * dx); }
    if (vol < 0) for (let t = 0; t < tris.length; t += 3) { const q = tris[t + 1]; tris[t + 1] = tris[t + 2]; tris[t + 2] = q; } }
  const nt = tris.length / 3, fn = new Float64Array(nt * 3), fu = new Float64Array(nt * 3), at = new Map(), cosC = Math.cos(crease);
  const keyOf = (v) => ((Math.round(pos[v * 3] * Q) + 65536) * B17 + Math.round(pos[v * 3 + 1] * Q) + 65536) * 131072 + Math.round(pos[v * 3 + 2] * Q) + 65536;
  const keys = new Array(pos.length / 3); for (let v = 0; v < keys.length; v++) keys[v] = keyOf(v);
  for (let t = 0; t < nt; t++) {
    const a = tris[t * 3] * 3, b = tris[t * 3 + 1] * 3, c = tris[t * 3 + 2] * 3;
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1e-12;
    fn[t * 3] = x; fn[t * 3 + 1] = y; fn[t * 3 + 2] = z; fu[t * 3] = x / l; fu[t * 3 + 1] = y / l; fu[t * 3 + 2] = z / l;
    if (l < 1e-10) continue;
    for (let k = 0; k < 3; k++) { const key = keys[tris[t * 3 + k]]; const e = at.get(key); if (e) e.push(t); else at.set(key, [t]); }
  }
  const p = [], n = [], idx = [], seen = new Map();
  for (let t = 0; t < nt; t++) {
    if (Math.hypot(fn[t * 3], fn[t * 3 + 1], fn[t * 3 + 2]) < 1e-10) continue;
    for (let k = 0; k < 3; k++) {
      const v = tris[t * 3 + k], key = keys[v]; let x = 0, y = 0, z = 0;
      for (const g of at.get(key)) if (g === t || fu[t * 3] * fu[g * 3] + fu[t * 3 + 1] * fu[g * 3 + 1] + fu[t * 3 + 2] * fu[g * 3 + 2] >= cosC) { x += fn[g * 3]; y += fn[g * 3 + 1]; z += fn[g * 3 + 2]; }
      const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
      let list = seen.get(key), hit = -1; if (!list) seen.set(key, list = []);
      for (const h of list) if (n[h * 3] * x + n[h * 3 + 1] * y + n[h * 3 + 2] * z > 0.9995) { hit = h; break; }
      if (hit < 0) { hit = p.length / 3; p.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); n.push(x, y, z); list.push(hit); }
      idx.push(hit);
    }
  }
  return { p, n, i: idx };
}
const cache = new Map();
const memo = (k, f) => { let v = cache.get(k); if (!v) cache.set(k, v = f()); return v; };

// Chamfered box. o: { b: bevel, tx,tz: top scale, sx,sz: top shift, fy: front face top drop }
export function box(w, h, d, o = {}) {
  const b = Math.min(o.b ?? 0.02, w * 0.45, h * 0.45, d * 0.45), { tx = 1, tz = 1, sx = 0, sz = 0, fy = 0 } = o;
  return memo(`b${w.toFixed(4)},${h.toFixed(4)},${d.toFixed(4)},${b.toFixed(4)},${tx},${tz},${sx},${sz},${fy}`, () => {
    const pos = [], tris = [], id = (sx1, sy, sz1, ax) => { // vertex of corner (signs) belonging to the face with axis ax
      const x = sx1 * (w / 2 - (ax === 0 ? 0 : b)), y = sy * (h / 2 - (ax === 1 ? 0 : b)), z = sz1 * (d / 2 - (ax === 2 ? 0 : b));
      const t = y / h + 0.5; pos.push(x * (1 + (tx - 1) * t) + sx * t, y - (z < 0 ? fy * t * (-z / d * 2) : 0), z * (1 + (tz - 1) * t) + sz * t); return pos.length / 3 - 1;
    };
    const V = {}; for (const a of [-1, 1]) for (const e of [-1, 1]) for (const c of [-1, 1]) for (const ax of [0, 1, 2]) V[`${a}${e}${c}${ax}`] = id(a, e, c, ax);
    const g = (a, e, c, ax) => V[`${a}${e}${c}${ax}`];
    const quad = (A, B1, C, D, nx, ny, nz) => { // orient outward
      const P = (i) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], a = P(A), b1 = P(B1), c = P(C);
      const ux = b1[0] - a[0], uy = b1[1] - a[1], uz = b1[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      const s = (uy * vz - uz * vy) * nx + (uz * vx - ux * vz) * ny + (ux * vy - uy * vx) * nz;
      if (s >= 0) tris.push(A, B1, C); else tris.push(A, C, B1);
      if (D !== null) { if (s >= 0) tris.push(A, C, D); else tris.push(A, D, C); }
    };
    for (const s of [-1, 1]) {
      quad(g(s, -1, -1, 0), g(s, 1, -1, 0), g(s, 1, 1, 0), g(s, -1, 1, 0), s, 0, 0);
      quad(g(-1, s, -1, 1), g(1, s, -1, 1), g(1, s, 1, 1), g(-1, s, 1, 1), 0, s, 0);
      quad(g(-1, -1, s, 2), g(1, -1, s, 2), g(1, 1, s, 2), g(-1, 1, s, 2), 0, 0, s);
      for (const r of [-1, 1]) {
        quad(g(s, r, -1, 0), g(s, r, 1, 0), g(s, r, 1, 1), g(s, r, -1, 1), s, r, 0);
        quad(g(s, -1, r, 0), g(s, 1, r, 0), g(s, 1, r, 2), g(s, -1, r, 2), s, 0, r);
        quad(g(-1, s, r, 1), g(1, s, r, 1), g(1, s, r, 2), g(-1, s, r, 2), 0, s, r);
        for (const q of [-1, 1]) quad(g(s, r, q, 0), g(s, r, q, 1), g(s, r, q, 2), null, s, r, q);
      }
    }
    return finish(pos, tris, 0.98);
  });
}
// Rings of equal point count joined into a skin; caps fan from centroid.
export function loft(rings, { closed = true, caps = true, crease = 0.75, loop = false, flip = false } = {}) {
  const n = rings[0].length, pos = [], tris = [];
  for (const r of rings) for (const q of r) pos.push(q[0], q[1], q[2]);
  const m = rings.length, tri = (a, b, c) => (flip ? tris.push(a, c, b) : tris.push(a, b, c));
  for (let i = 0; i < (loop ? m : m - 1); i++) for (let j = 0; j < (closed ? n : n - 1); j++) {
    const a = i * n + j, b = i * n + (j + 1) % n, c = ((i + 1) % m) * n + (j + 1) % n, d = ((i + 1) % m) * n + j; tri(a, b, c); tri(a, c, d);
  }
  if (caps && !loop) for (const [ri, f] of [[0, 1], [m - 1, 0]]) {
    const c = [0, 0, 0]; for (const q of rings[ri]) { c[0] += q[0] / n; c[1] += q[1] / n; c[2] += q[2] / n; }
    const ci = pos.length / 3; pos.push(...c);
    for (let j = 0; j < n; j++) { const a = ri * n + j, b = ri * n + (j + 1) % n; if (f) tri(ci, b, a); else tri(ci, a, b); }
  }
  return finish(pos, tris, crease);
}
// Surface of revolution about x. profile [[x, r]...]; angle 0 = up, +90deg = rear (+z). cup of partial arcs is capped when the profile is closed.
export function lathe(profile, seg = 24, { a0 = 0, a1 = PI * 2, closed = false, crease = 0.6, scallop = 0 } = {}) {
  const full = Math.abs(a1 - a0) > PI * 2 - 1e-6, rings = [], m = full ? seg : seg + 1;
  for (let i = 0; i < m; i++) { const a = a0 + (a1 - a0) * i / seg, c = Math.cos(a), s = Math.sin(a), k = scallop && i % 2 ? 1 - scallop : 1; rings.push(profile.map(([x, r], j) => { const q = j === 0 || !scallop || r < 0.05 ? r : r * k; return [x, q * c, q * s]; })); }
  return loft(rings, { closed, caps: closed && !full, loop: full, crease });
}
export const cylX = (r, len, seg = 12, b = 0.12) => memo(`cx${r},${len},${seg},${b}`, () => { const e = Math.min(b * r, len * 0.3), h = len / 2; return lathe([[-h, 0], [-h, r - e], [-h + e, r], [h - e, r], [h, r - e], [h, 0]], seg); });
export const coneX = (r0, r1, len, seg = 12) => lathe([[-len / 2, 0], [-len / 2, r0], [len / 2, r1], [len / 2, 0]], seg);
// Rectangular / round section swept through 3D points. up keeps the section upright; up: null = twist-free frame for hoses.
export function sweep(points, section, { up = [0, 1, 0], caps = true, crease = 0.7, scale = null } = {}) {
  const v = points.map((q) => new THREE.Vector3(...q)), U = up ? new THREE.Vector3(...up) : null, side = new THREE.Vector3(1, 0, 0), t = new THREE.Vector3(), r = new THREE.Vector3(), u = new THREE.Vector3(), t2 = new THREE.Vector3();
  const rings = v.map((q, i) => {
    t.set(0, 0, 0); if (i > 0) t.add(t2.subVectors(q, v[i - 1]).normalize()); if (i < v.length - 1) t.add(t2.subVectors(v[i + 1], q).normalize());
    t.normalize(); if (U) { r.crossVectors(t, U); if (r.lengthSq() < 1e-6) r.set(1, 0, 0); r.normalize(); } else { if (Math.abs(side.dot(t)) > 0.95) side.set(0, 0, 1); r.copy(side).addScaledVector(t, -side.dot(t)).normalize(); side.copy(r); } u.crossVectors(r, t).normalize();
    const s = scale ? scale[i] : 1;
    return section.map(([a, b]) => [q.x + r.x * a * s + u.x * b * s, q.y + r.y * a * s + u.y * b * s, q.z + r.z * a * s + u.z * b * s]);
  });
  return loft(rings, { caps, crease, flip: true });
}
export const circ = (r, n = 8) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * PI * 2) * r, Math.sin(i / n * PI * 2) * r]);
export const rect = (w, h, b = 0) => b ? [[w / 2 - b, h / 2], [-w / 2 + b, h / 2], [-w / 2, h / 2 - b], [-w / 2, -h / 2 + b], [-w / 2 + b, -h / 2], [w / 2 - b, -h / 2], [w / 2, -h / 2 + b], [w / 2, h / 2 - b]]
  : [[w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2]];
// Smooth curve through control points
export function curve(pts, n) { const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, 'centripetal'); return c.getPoints(n).map((q) => [q.x, q.y, q.z]); }
// Rounded rectangle ring. plane 'xy' (ring at z) or 'xz' (ring at y). rt/rb corner radii for +v / -v sides.
export function rring(hw, v0, v1, rt, rb, at, plane = 'xy', n = 4, cx = 0) {
  const out = [], arc = (x, y, r, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * PI / 2; out.push([cx + x + Math.cos(a) * r, y + Math.sin(a) * r]); } };
  arc(hw - rt, v1 - rt, rt, 0); arc(-hw + rt, v1 - rt, rt, PI / 2); arc(-hw + rb, v0 + rb, rb, PI); arc(hw - rb, v0 + rb, rb, PI * 1.5);
  return out.map(([a, b]) => (plane === 'xy' ? [a, b, at] : [a, at, b]));
}
// Flat plate from a 2D outline with a chamfer; outline in (z, y), thickness along x.
export function plate(outline, th, bevel = 0.012) {
  const pts = outline.map((q) => new THREE.Vector2(q[0], q[1])); if (THREE.ShapeUtils.area(pts) < 0) pts.reverse();
  const n = pts.length, ins = pts.map((q, i) => { const a = pts[(i + n - 1) % n], c = pts[(i + 1) % n]; const e1 = q.clone().sub(a).normalize(), e2 = c.clone().sub(q).normalize(); const nx = -(e1.y + e2.y), ny = e1.x + e2.x, l = Math.hypot(nx, ny) || 1, k = bevel / Math.max(0.35, Math.sqrt((1 + e1.dot(e2)) / 2)); return new THREE.Vector2(q.x + nx / l * k, q.y + ny / l * k); });
  const pos = [], tris = [], f = THREE.ShapeUtils.triangulateShape(ins, []), h = th / 2, b = Math.min(bevel, th * 0.4);
  const ring = (P, x) => { const s = pos.length / 3; for (const q of P) pos.push(x, q.y, q.x); return s; };
  const r = [ring(ins, h), ring(pts, h - b), ring(pts, -h + b), ring(ins, -h)];
  for (const t of f) { tris.push(r[0] + t[0], r[0] + t[2], r[0] + t[1]); tris.push(r[3] + t[0], r[3] + t[1], r[3] + t[2]); }
  for (let k = 0; k < 3; k++) for (let j = 0; j < n; j++) { const a = r[k] + j, b1 = r[k] + (j + 1) % n, c = r[k + 1] + (j + 1) % n, d = r[k + 1] + j; tris.push(a, b1, c, a, c, d); }
  return finish(pos, tris, 0.9);
}

// ---------- rig ----------
const _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _d = new THREE.Vector3(), _Z = new THREE.Vector3(0, 0, 1), _a = new THREE.Vector3(), _b = new THREE.Vector3();
class Part {
  constructor(rig, obj, index, pre) { this.rig = rig; this.obj = obj; this.index = index; this.base = pre; this.pre = pre.clone(); }
  add(shape, m, at = [0, 0, 0], rot = null, scale = null) {
    _e.set(rot?.[0] ?? 0, rot?.[1] ?? 0, rot?.[2] ?? 0); _q.setFromEuler(_e); _p.set(at[0], at[1], at[2]); _s.set(scale?.[0] ?? 1, scale?.[1] ?? 1, scale?.[2] ?? 1);
    return this.addM(shape, m, _m.compose(_p, _q, _s));
  }
  addM(shape, m, matrix) {
    _m2.multiplyMatrices(this.pre, matrix); const e = _m2.elements, L = m.glass ? this.rig.glass : this.rig.solid, base = L.pos.length / 3, neg = _m2.determinant() < 0;
    const { p, n, i } = shape;
    // inverse-transpose via cofactors, so mirrored / scaled pieces shade correctly
    const c00 = e[5] * e[10] - e[9] * e[6], c01 = e[8] * e[6] - e[4] * e[10], c02 = e[4] * e[9] - e[8] * e[5], c10 = e[9] * e[2] - e[1] * e[10], c11 = e[0] * e[10] - e[8] * e[2], c12 = e[8] * e[1] - e[0] * e[9], c20 = e[1] * e[6] - e[5] * e[2], c21 = e[4] * e[2] - e[0] * e[6], c22 = e[0] * e[5] - e[4] * e[1], sg = neg ? -1 : 1;
    for (let v = 0; v < p.length; v += 3) {
      const x = p[v], y = p[v + 1], z = p[v + 2], nx = n[v], ny = n[v + 1], nz = n[v + 2];
      L.pos.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]);
      const a = (c00 * nx + c10 * ny + c20 * nz) * sg, b = (c01 * nx + c11 * ny + c21 * nz) * sg, c = (c02 * nx + c12 * ny + c22 * nz) * sg, l = Math.hypot(a, b, c) || 1;
      L.nor.push(a / l, b / l, c / l); L.col.push(m.c[0], m.c[1], m.c[2]); L.surf.push(m.r * 255, m.m * 255, m.d * 255, m.l); L.bone.push(this.index, 0, 0, 0);
    }
    if (neg) for (let t = 0; t < i.length; t += 3) L.idx.push(base + i[t], base + i[t + 2], base + i[t + 1]); else for (let t = 0; t < i.length; t++) L.idx.push(base + i[t]);
    return this;
  }
  box(w, h, d, m, at, rot, o) { return this.add(box(w, h, d, o), m, at, rot); }
  cyl(r, len, m, at, rot, seg = 12) { return this.add(cylX(r, len, seg), m, at, rot); }
  // straight member between two points; section is [w,h] (box) or r (round)
  bar(a, b, sec, m, o = {}) {
    _a.set(...a); _b.set(...b); _d.subVectors(_b, _a); const len = _d.length(); _d.normalize();
    const up = Math.abs(_d.y) > 0.98 ? _p.set(0, 0, 1) : _p.set(0, 1, 0), X = new THREE.Vector3().crossVectors(up, _d).normalize(), Y = new THREE.Vector3().crossVectors(_d, X);
    const mm = new THREE.Matrix4().makeBasis(X, Y, _d.clone()).setPosition((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    if (typeof sec === 'number') { const c = cylX(sec, len, o.seg ?? 8, 0.2); return this.addM(c, m, mm.multiply(new THREE.Matrix4().makeRotationY(-PI / 2))); }
    return this.addM(box(sec[0], sec[1], len, { b: o.b ?? Math.min(sec[0], sec[1]) * 0.14 }), m, mm);
  }
  hose(pts, r, m = M.hose, n = 10, sides = 6) { return this.add(sweep(curve(pts, n), circ(r, sides), { up: null }), m); }
  // run fn normally and mirrored in x
  sym(fn) { fn(1); const keep = this.pre; this.pre = keep.clone().multiply(new THREE.Matrix4().makeScale(-1, 1, 1)); fn(-1); this.pre = keep; return this; }
  mirrorY(fn) { const keep = this.pre; this.pre = keep.clone().multiply(new THREE.Matrix4().makeScale(1, -1, 1)); fn(); this.pre = keep; return this; }
  within(at, rot, fn) { const keep = this.pre; _e.set(...(rot ?? [0, 0, 0])); this.pre = keep.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(_e), new THREE.Vector3(1, 1, 1))); fn(); this.pre = keep; return this; }
}
const layer = () => ({ pos: [], nor: [], col: [], surf: [], bone: [], idx: [] });
export class Rig {
  constructor(name) { this.group = new THREE.Group(); this.group.name = name; this.bones = []; this.solid = layer(); this.glass = layer(); this.meshes = []; this.lamps = new THREE.Vector4(0, 0, 0, 0); this.rams = []; }
  // abs: author geometry in machine space; it is re-based to the bone origin
  bone(name, parent = null, at = [0, 0, 0], abs = false) {
    const o = new THREE.Object3D(); o.name = name; o.position.set(...at); if (parent && abs) { let q = parent.obj; while (q !== this.group) { o.position.sub(q.position); q = q.parent; } }
    (parent?.obj ?? this.group).add(o); const pre = new THREE.Matrix4(); if (abs) pre.makeTranslation(-at[0], -at[1], -at[2]);
    const part = new Part(this, o, this.bones.length, pre); this.bones.push(o); return part;
  }
  // telescoping hydraulic ram between two bone-local anchors; min = shortest length it must reach
  ram(pa, a, pb, b, min, r = 0.045, colour = M.hydr) {
    const barrel = this.bone('barrel'), rod = this.bone('rod'), L = min * 0.86;
    barrel.bar([0, 0, 0.04], [0, 0, L], r, colour, { seg: 10 }); barrel.bar([0, 0, L - 0.03], [0, 0, L + 0.03], r * 1.18, M.black, { seg: 10 }); barrel.cyl(r * 0.9, r * 3, M.iron, [0, 0, 0]);
    rod.bar([0, 0, 0.02], [0, 0, L], r * 0.52, M.chrome, { seg: 8 }); rod.cyl(r * 0.85, r * 3, M.iron, [0, 0, 0]);
    this.rams.push({ pa: pa.obj, a: new THREE.Vector3(...a), pb: pb.obj, b: new THREE.Vector3(...b), barrel: barrel.obj, rod: rod.obj });
  }
  // stretch link: unit-length bar scaled along z between two points given each frame via placeLink
  link(name, sec, m, eye = 0.05) {
    const p = this.bone(name); p.bar([0, 0, 0], [0, 0, 1], sec, m); const e1 = this.bone(name + 'E'), e2 = this.bone(name + 'F');
    if (eye) { e1.cyl(eye, eye * 1.5, M.iron, [0, 0, 0], null, 10); e2.cyl(eye, eye * 1.5, M.iron, [0, 0, 0], null, 10); }
    return { bar: p.obj, e1: e1.obj, e2: e2.obj };
  }
  placeLink(l, a, b) { _d.subVectors(b, a); const len = _d.length() || 1e-4; l.bar.position.copy(a); l.bar.quaternion.setFromUnitVectors(_Z, _d.multiplyScalar(1 / len)); l.bar.scale.set(1, 1, len); l.e1.position.copy(a); l.e2.position.copy(b); }
  toGroup(obj, v, out) { out.copy(v); while (obj !== this.group) { obj.updateMatrix(); out.applyMatrix4(obj.matrix); obj = obj.parent; } return out; }
  updateRams() {
    for (const r of this.rams) {
      this.toGroup(r.pa, r.a, _a); this.toGroup(r.pb, r.b, _b); _d.subVectors(_b, _a).normalize();
      r.barrel.position.copy(_a); r.barrel.quaternion.setFromUnitVectors(_Z, _d); r.rod.position.copy(_b); r.rod.quaternion.setFromUnitVectors(_Z, _d.negate());
    }
  }
  build() {
    const id = this.bones.map(() => new THREE.Matrix4()); this.skeleton = new THREE.Skeleton(this.bones, id);
    this.material = makeMachineMaterial(this.lamps); this.glassMaterial = this.glass.idx.length ? makeGlassMaterial() : null; this.tris = 0;
    for (const [L, mt] of [[this.solid, this.material], [this.glass, this.glassMaterial]]) {
      if (!L.idx.length) continue;
      const g = new THREE.BufferGeometry(), nv = L.pos.length / 3, w = new Uint8Array(nv * 4); for (let i = 0; i < nv; i++) w[i * 4] = 255;
      g.setAttribute('position', new THREE.Float32BufferAttribute(L.pos, 3));
      const nn = new Int8Array(nv * 4); for (let i = 0; i < nv; i++) { nn[i * 4] = Math.round(L.nor[i * 3] * 127); nn[i * 4 + 1] = Math.round(L.nor[i * 3 + 1] * 127); nn[i * 4 + 2] = Math.round(L.nor[i * 3 + 2] * 127); }
      const nb = new THREE.InterleavedBuffer(nn, 4); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(nb, 3, 0, true));
      g.setAttribute('color', new THREE.Float32BufferAttribute(L.col, 3));
      g.setAttribute('aSurf', new THREE.BufferAttribute(new Uint8Array(L.surf.map(Math.round)), 4)); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(L.bone), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(w, 4, true));
      g.setIndex(nv > 65535 ? new THREE.Uint32BufferAttribute(L.idx, 1) : new THREE.Uint16BufferAttribute(L.idx, 1));
      const mesh = new THREE.SkinnedMesh(g, mt); mesh.bind(this.skeleton, new THREE.Matrix4()); mesh.frustumCulled = false; mesh.castShadow = mt === this.material; mesh.receiveShadow = mt === this.material; mesh.renderOrder = mt === this.material ? 0 : 5;
      this.group.add(mesh); this.meshes.push(mesh); this.tris += L.idx.length / 3;
    }
    this.solid = this.glass = null; return this;
  }
  dispose() { for (const m of this.meshes) m.geometry.dispose(); this.material?.dispose(); this.glassMaterial?.dispose(); this.skeleton?.dispose(); this.group.removeFromParent(); }
}
