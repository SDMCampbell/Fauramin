// Tiny merged-geometry builder: position, normal, linear vertex colour, uv, flag.
import * as THREE from 'three';
const a = new THREE.Vector3(), b = new THREE.Vector3(), t = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Vector3();
export const SOLID_UV = [0.75, 0.5];
export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.f = []; this.i = []; }
  get count() { return this.p.length / 3; }
  vert(x, y, z, nx, ny, nz, c, u = SOLID_UV[0], v = SOLID_UV[1], f = 0) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c.r, c.g, c.b); this.u.push(u, v); this.f.push(f); return this.count - 1; }
  /** flat quad, CCW points as [x,y,z] */
  quad(A, B, C, D, col) { a.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); b.set(D[0] - A[0], D[1] - A[1], D[2] - A[2]); n.crossVectors(a, b).normalize(); const s = this.count; for (const P of [A, B, C, D]) this.vert(...P, n.x, n.y, n.z, col); this.i.push(s, s + 1, s + 2, s, s + 2, s + 3); }
  tri(A, B, C, col) { a.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); b.set(C[0] - A[0], C[1] - A[1], C[2] - A[2]); n.crossVectors(a, b).normalize(); const s = this.count; for (const P of [A, B, C]) this.vert(...P, n.x, n.y, n.z, col); this.i.push(s, s + 1, s + 2); }
  /** box with base centre (x,y,z), rotated by r about y */
  box(x, y, z, sx, sy, sz, col, r = 0, top = col) {
    const c = Math.cos(r), s = Math.sin(r), P = (i, j, k) => { const dx = i * sx / 2, dz = k * sz / 2; return [x + dx * c + dz * s, y + j * sy, z - dx * s + dz * c]; };
    this.quad(P(-1, 0, 1), P(1, 0, 1), P(1, 1, 1), P(-1, 1, 1), col); this.quad(P(1, 0, -1), P(-1, 0, -1), P(-1, 1, -1), P(1, 1, -1), col);
    this.quad(P(1, 0, 1), P(1, 0, -1), P(1, 1, -1), P(1, 1, 1), col); this.quad(P(-1, 0, -1), P(-1, 0, 1), P(-1, 1, 1), P(-1, 1, -1), col); this.quad(P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), top);
  }
  /** gabled building: ridge along local x */
  house(x, y, z, sx, h, sz, rh, wall, roof, r = 0) {
    const c = Math.cos(r), s = Math.sin(r), o = 0.5, P = (dx, dy, dz) => [x + dx * c + dz * s, y + dy, z - dx * s + dz * c], X = sx / 2, Z = sz / 2;
    this.quad(P(-X, 0, Z), P(X, 0, Z), P(X, h, Z), P(-X, h, Z), wall); this.quad(P(X, 0, -Z), P(-X, 0, -Z), P(-X, h, -Z), P(X, h, -Z), wall);
    this.quad(P(X, 0, Z), P(X, 0, -Z), P(X, h, -Z), P(X, h, Z), wall); this.quad(P(-X, 0, -Z), P(-X, 0, Z), P(-X, h, Z), P(-X, h, -Z), wall);
    this.tri(P(X, h, Z), P(X, h, -Z), P(X, h + rh, 0), wall); this.tri(P(-X, h, -Z), P(-X, h, Z), P(-X, h + rh, 0), wall);
    const e = rh / Z * o; this.quad(P(-X - o, h - e, Z + o), P(X + o, h - e, Z + o), P(X + o, h + rh + .05, 0), P(-X - o, h + rh + .05, 0), roof); this.quad(P(X + o, h - e, -Z - o), P(-X - o, h - e, -Z - o), P(-X - o, h + rh + .05, 0), P(X + o, h + rh + .05, 0), roof);
  }
  /** surface of revolution about y: profile [[r,y,color],...] smooth shaded around, flat between colour changes */
  lathe(x, y, z, prof, seg = 16, cap = true) {
    for (let k = 0; k < prof.length - 1; k++) { const [r0, y0] = prof[k], [r1, y1] = prof[k + 1], col = prof[k][2]; const dr = r0 - r1, dy = y1 - y0, l = Math.hypot(dr, dy) || 1, ny = dr / l, nr = dy / l, s = this.count;
      for (let j = 0; j <= seg; j++) { const A = j / seg * Math.PI * 2, c = Math.cos(A), q = Math.sin(A); this.vert(x + c * r0, y + y0, z + q * r0, c * nr, ny, q * nr, col); this.vert(x + c * r1, y + y1, z + q * r1, c * nr, ny, q * nr, col); }
      for (let j = 0; j < seg; j++) { const i = s + j * 2; this.i.push(i, i + 1, i + 3, i, i + 3, i + 2); } }
    if (cap) { const [r, h, col] = prof[prof.length - 1]; if (r > 0.01) { const s = this.vert(x, y + h, z, 0, 1, 0, col ?? prof[prof.length - 2][2]); for (let j = 0; j <= seg; j++) { const A = j / seg * Math.PI * 2; this.vert(x + Math.cos(A) * r, y + h, z + Math.sin(A) * r, 0, 1, 0, col ?? prof[prof.length - 2][2]); } for (let j = 0; j < seg; j++) this.i.push(s, s + 2 + j, s + 1 + j); } }
  }
  /** tapered tube from A to B */
  tube(A, B, r0, r1, col, seg = 5) {
    t.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]).normalize(); q.set(Math.abs(t.y) > 0.9 ? 1 : 0, Math.abs(t.y) > 0.9 ? 0 : 1, 0); a.crossVectors(q, t).normalize(); b.crossVectors(t, a); const s = this.count;
    for (let j = 0; j <= seg; j++) { const g = j / seg * Math.PI * 2, c = Math.cos(g), d = Math.sin(g); n.set(a.x * c + b.x * d, a.y * c + b.y * d, a.z * c + b.z * d); this.vert(A[0] + n.x * r0, A[1] + n.y * r0, A[2] + n.z * r0, n.x, n.y, n.z, col); this.vert(B[0] + n.x * r1, B[1] + n.y * r1, B[2] + n.z * r1, n.x, n.y, n.z, col); }
    for (let j = 0; j < seg; j++) { const i = s + j * 2; this.i.push(i, i + 2, i + 1, i + 1, i + 2, i + 3); }
  }
  /** lumpy ellipsoid from an icosahedron; colour lerps lo->hi with normal.y */
  blob(x, y, z, rx, ry, rz, lo, hi, detail = 1, lump = 0.12, rand = Math.random, flag = 0) {
    const g = new THREE.IcosahedronGeometry(1, detail), P = g.attributes.position, m = new Map(), C = new THREE.Color();
    for (let i = 0; i < P.count; i++) { a.fromBufferAttribute(P, i); const key = `${a.x.toFixed(3)},${a.y.toFixed(3)},${a.z.toFixed(3)}`; let id = m.get(key); if (id === undefined) { const k = 1 + (rand() - 0.5) * 2 * lump; n.set(a.x / rx, a.y / ry, a.z / rz).normalize(); C.copy(lo).lerp(hi, Math.max(0, Math.min(1, n.y * 0.5 + 0.5)));
      id = this.vert(x + a.x * rx * k, y + a.y * ry * k, z + a.z * rz * k, n.x, n.y, n.z, C, SOLID_UV[0], SOLID_UV[1], flag); m.set(key, id); } this.i.push(id); }
    g.dispose();
  }
  /** textured card facing dir (dx,dy,dz), normal given separately */
  card(x, y, z, dx, dy, dz, size, roll, N, col, u0, v0, u1, v1, flag) {
    t.set(dx, dy, dz).normalize(); q.set(Math.abs(t.y) > 0.9 ? 1 : 0, Math.abs(t.y) > 0.9 ? 0 : 1, 0); a.crossVectors(q, t).normalize(); b.crossVectors(t, a); const c = Math.cos(roll) * size, s = Math.sin(roll) * size, i = this.count;
    for (const [e, f, u, v] of [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, 1, u0, v1]]) { const p = e * c - f * s, r = e * s + f * c; this.vert(x + a.x * p + b.x * r, y + a.y * p + b.y * r, z + a.z * p + b.z * r, N[0], N[1], N[2], col, u, v, flag); }
    this.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('aFlag', new THREE.Float32BufferAttribute(this.f, 1)); g.setIndex(this.i); g.computeBoundingSphere(); return g; }
}
