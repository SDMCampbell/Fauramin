// FieldSim: 0.25 m state grid, robust swept-quad painting, progress, remaining patches, sliver finishing.
// Also owns the EdgeMap (analytic polylines of every pass edge) used by assist + score.
import { EdgeMap } from './edges.js';

export const OUTSIDE = 0, UNTILLED = 1, TILLED = 2, OPT_UNTILLED = 3, OPT_TILLED = 4, SOLID = 5;
const BLOCK = 16;          // coarse block = 16 cells = 4 m
const PAINT_PAD = 0.08;    // m of lateral generosity when rasterising (sim only)
const EPS = 1e-9;
const CORE = 2;  // sliver test half-size in cells (5 x 5 cells = 1.25 m)

export class FieldSim {
  constructor(fieldDef) {
    this.def = fieldDef;
    this.cell = 0.25;
    const poly = fieldDef.polygon;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const [x, z] of poly) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; }
    this.bounds = { minX: x0, maxX: x1, minZ: z0, maxZ: z1 };
    const c = this.cell;
    this.minX = Math.floor(x0 / c) * c - c; this.minZ = Math.floor(z0 / c) * c - c;
    this.nx = Math.ceil((x1 - this.minX) / c) + 1; this.nz = Math.ceil((z1 - this.minZ) / c) + 1;
    this.state = new Uint8Array(this.nx * this.nz);
    this.bnx = Math.ceil(this.nx / BLOCK); this.bnz = Math.ceil(this.nz / BLOCK);
    this.blocks = new Int32Array(this.bnx * this.bnz);
    // polygon edges with outward normals (for inside tests and edge following)
    let area2 = 0;
    for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; area2 += p[0] * q[1] - q[0] * p[1]; }
    const sgn = area2 > 0 ? 1 : -1;
    this.edges = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length];
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / len, dz = (q[1] - p[1]) / len;
      this.edges.push({ x0: p[0], z0: p[1], x1: q[0], z1: q[1], dx, dz, len, nx: dz * sgn, nz: -dx * sgn });
    }
    this.obstacles = fieldDef.obstacles || [];
    this.passEdges = new EdgeMap();
    this._res = { fresh: 0, overlap: 0, optional: 0 };
    this._init = null;
    this.dirtyRegion = { x0: 0, z0: 0, x1: 0, z1: 0 };
    this.reset();
  }

  reset() {
    const { nx, nz, cell: c, state } = this;
    if (!this._init) {
      const poly = this.def.polygon, n = poly.length;
      const xs = [];
      for (let iz = 0; iz < nz; iz++) {
        const zc = this.minZ + (iz + 0.5) * c;
        xs.length = 0;
        for (let i = 0; i < n; i++) {
          const p = poly[i], q = poly[(i + 1) % n];
          if ((p[1] > zc) !== (q[1] > zc)) xs.push(p[0] + ((zc - p[1]) / (q[1] - p[1])) * (q[0] - p[0]));
        }
        xs.sort((a, b) => a - b);
        for (let k = 0; k + 1 < xs.length; k += 2) {
          const i0 = Math.max(0, Math.ceil((xs[k] - this.minX) / c - 0.5)), i1 = Math.min(nx - 1, Math.floor((xs[k + 1] - this.minX) / c - 0.5 - 1e-12));
          for (let ix = i0; ix <= i1; ix++) state[iz * nx + ix] = UNTILLED;
        }
      }
      for (const o of this.obstacles) {
        const r = o.keepR, i0 = Math.max(0, Math.floor((o.x - r - this.minX) / c)), i1 = Math.min(nx - 1, Math.ceil((o.x + r - this.minX) / c));
        const j0 = Math.max(0, Math.floor((o.z - r - this.minZ) / c)), j1 = Math.min(nz - 1, Math.ceil((o.z + r - this.minZ) / c));
        for (let iz = j0; iz <= j1; iz++) for (let ix = i0; ix <= i1; ix++) {
          const dx = this.minX + (ix + 0.5) * c - o.x, dz = this.minZ + (iz + 0.5) * c - o.z, d2 = dx * dx + dz * dz, k = iz * nx + ix;
          if (state[k] === OUTSIDE) continue;
          if (d2 < o.towerR * o.towerR) state[k] = SOLID; else if (d2 < r * r) state[k] = OPT_UNTILLED;
        }
      }
      this._init = state.slice();
    } else state.set(this._init);
    this.blocks.fill(0);
    let req = 0;
    for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx; ix++) if (state[iz * nx + ix] === UNTILLED) { req++; this.blocks[((iz / BLOCK) | 0) * this.bnx + ((ix / BLOCK) | 0)]++; }
    this.required = req; this.remaining = req;
    this.requiredArea = req * c * c;
    this.version = 0; this._patchVersion = -1; this._patches = []; this._coreVersion = -1; this._core = true;
    this.dirty = true;
    const d = this.dirtyRegion; d.x0 = 0; d.z0 = 0; d.x1 = nx - 1; d.z1 = nz - 1;
    this.passEdges.reset();
  }

  clearDirty() { this.dirty = false; const d = this.dirtyRegion; d.x0 = this.nx; d.z0 = this.nz; d.x1 = -1; d.z1 = -1; }
  get progress() { return this.required ? 1 - this.remaining / this.required : 1; }
  get remainingArea() { return this.remaining * this.cell * this.cell; }

  stateAt(x, z) {
    const ix = Math.floor((x - this.minX) / this.cell), iz = Math.floor((z - this.minZ) / this.cell);
    if (ix < 0 || iz < 0 || ix >= this.nx || iz >= this.nz) return OUTSIDE;
    return this.state[iz * this.nx + ix];
  }
  tillable(x, z) { const s = this.stateAt(x, z); return s === UNTILLED || s === OPT_UNTILLED; }
  /** analytic point-in-polygon */
  inside(x, z) {
    const poly = this.def.polygon; let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  }

  /** Rasterise one swept quad. Returns {fresh, overlap, optional} in m^2 (object is reused). */
  paint(st) {
    const res = this._res; res.fresh = 0; res.overlap = 0; res.optional = 0;
    const c = this.cell, nx = this.nx, nz = this.nz, minX = this.minX, minZ = this.minZ, state = this.state;
    let ax = st.l0.x, az = st.l0.z, bx = st.r0.x, bz = st.r0.z, cx = st.r1.x, cz = st.r1.z, dx = st.l1.x, dz = st.l1.z;
    // pad laterally (along each l->r bar)
    let ux = bx - ax, uz = bz - az, ul = Math.hypot(ux, uz);
    if (ul > 1e-9) { ux *= PAINT_PAD / ul; uz *= PAINT_PAD / ul; ax -= ux; az -= uz; bx += ux; bz += uz; }
    ux = cx - dx; uz = cz - dz; ul = Math.hypot(ux, uz);
    if (ul > 1e-9) { ux *= PAINT_PAD / ul; uz *= PAINT_PAD / ul; dx -= ux; dz -= uz; cx += ux; cz += uz; }
    const zmin = Math.min(az, bz, cz, dz), zmax = Math.max(az, bz, cz, dz);
    let iz0 = Math.ceil((zmin - minZ) / c - 0.5 - EPS), iz1 = Math.floor((zmax - minZ) / c - 0.5 + EPS);
    if (iz0 < 0) iz0 = 0; if (iz1 > nz - 1) iz1 = nz - 1;
    let fresh = 0, over = 0, opt = 0, tx0 = nx, tx1 = -1;
    for (let iz = iz0; iz <= iz1; iz++) {
      const zc = minZ + (iz + 0.5) * c;
      let lo = Infinity, hi = -Infinity, x;
      if ((az <= zc + EPS && bz >= zc - EPS) || (bz <= zc + EPS && az >= zc - EPS)) {
        if (Math.abs(bz - az) < 1e-12) { if (ax < lo) lo = ax; if (ax > hi) hi = ax; if (bx < lo) lo = bx; if (bx > hi) hi = bx; }
        else { let t = (zc - az) / (bz - az); t = t < 0 ? 0 : t > 1 ? 1 : t; x = ax + t * (bx - ax); if (x < lo) lo = x; if (x > hi) hi = x; }
      }
      if ((bz <= zc + EPS && cz >= zc - EPS) || (cz <= zc + EPS && bz >= zc - EPS)) {
        if (Math.abs(cz - bz) < 1e-12) { if (bx < lo) lo = bx; if (bx > hi) hi = bx; if (cx < lo) lo = cx; if (cx > hi) hi = cx; }
        else { let t = (zc - bz) / (cz - bz); t = t < 0 ? 0 : t > 1 ? 1 : t; x = bx + t * (cx - bx); if (x < lo) lo = x; if (x > hi) hi = x; }
      }
      if ((cz <= zc + EPS && dz >= zc - EPS) || (dz <= zc + EPS && cz >= zc - EPS)) {
        if (Math.abs(dz - cz) < 1e-12) { if (cx < lo) lo = cx; if (cx > hi) hi = cx; if (dx < lo) lo = dx; if (dx > hi) hi = dx; }
        else { let t = (zc - cz) / (dz - cz); t = t < 0 ? 0 : t > 1 ? 1 : t; x = cx + t * (dx - cx); if (x < lo) lo = x; if (x > hi) hi = x; }
      }
      if ((dz <= zc + EPS && az >= zc - EPS) || (az <= zc + EPS && dz >= zc - EPS)) {
        if (Math.abs(az - dz) < 1e-12) { if (dx < lo) lo = dx; if (dx > hi) hi = dx; if (ax < lo) lo = ax; if (ax > hi) hi = ax; }
        else { let t = (zc - dz) / (az - dz); t = t < 0 ? 0 : t > 1 ? 1 : t; x = dx + t * (ax - dx); if (x < lo) lo = x; if (x > hi) hi = x; }
      }
      if (hi < lo) continue;
      let ix0 = Math.ceil((lo - minX) / c - 0.5 - EPS), ix1 = Math.floor((hi - minX) / c - 0.5 + EPS);
      if (ix0 < 0) ix0 = 0; if (ix1 > nx - 1) ix1 = nx - 1;
      if (ix1 < ix0) continue;
      const row = iz * nx, brow = ((iz / BLOCK) | 0) * this.bnx;
      let touched = false;
      for (let ix = ix0; ix <= ix1; ix++) {
        const s = state[row + ix];
        if (s === UNTILLED) { state[row + ix] = TILLED; fresh++; this.blocks[brow + ((ix / BLOCK) | 0)]--; touched = true; }
        else if (s === TILLED) over++;
        else if (s === OPT_UNTILLED) { state[row + ix] = OPT_TILLED; opt++; touched = true; }
      }
      if (touched) { if (ix0 < tx0) tx0 = ix0; if (ix1 > tx1) tx1 = ix1; const d = this.dirtyRegion; if (iz < d.z0) d.z0 = iz; if (iz > d.z1) d.z1 = iz; }
    }
    if (fresh || opt) {
      this.remaining -= fresh; this.version++; this.dirty = true;
      const d = this.dirtyRegion; if (tx0 < d.x0) d.x0 = tx0; if (tx1 > d.x1) d.x1 = tx1;
    }
    const a = c * c; res.fresh = fresh * a; res.overlap = over * a; res.optional = opt * a;
    return res;
  }

  /** Untilled required land grouped into patches, biggest first. Cached per paint version.
   *  Early on (lots left) patches are coarse 4 m blocks; once under 25% remains they are exact, grouped at 0.5 m. */
  remainingPatches() {
    if (this._patchVersion === this.version) return this._patches;
    this._patchVersion = this.version;
    const { bnx, bnz, blocks, cell: c, nx, nz, state } = this;
    const out = [];
    if (this.remaining > 0) {
      const exact = this.remaining < this.required * 0.25;
      const stack = [];
      if (!exact) {
        const seen = new Uint8Array(bnx * bnz);
        for (let b = 0; b < blocks.length; b++) {
          if (!blocks[b] || seen[b]) continue;
          let cells = 0, sx = 0, sz = 0, x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
          stack.push(b); seen[b] = 1;
          while (stack.length) {
            const k = stack.pop(), bx = k % bnx, bz = (k / bnx) | 0, n = blocks[k];
            cells += n; sx += n * (bx * BLOCK + BLOCK / 2 - 0.5); sz += n * (bz * BLOCK + BLOCK / 2 - 0.5);
            if (bx * BLOCK < x0) x0 = bx * BLOCK; if (bx * BLOCK + BLOCK - 1 > x1) x1 = bx * BLOCK + BLOCK - 1;
            if (bz * BLOCK < z0) z0 = bz * BLOCK; if (bz * BLOCK + BLOCK - 1 > z1) z1 = bz * BLOCK + BLOCK - 1;
            for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
              const qx = bx + dx, qz = bz + dz;
              if (qx < 0 || qz < 0 || qx >= bnx || qz >= bnz) continue;
              const q = qz * bnx + qx;
              if (blocks[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
            }
          }
          out.push({ x: this.minX + (sx / cells + 0.5) * c, z: this.minZ + (sz / cells + 0.5) * c, area: cells * c * c,
            minX: this.minX + x0 * c, maxX: this.minX + (x1 + 1) * c, minZ: this.minZ + z0 * c, maxZ: this.minZ + (z1 + 1) * c });
        }
      } else {
        // half-resolution occupancy (0.5 m), 8-connected flood fill, only inside blocks that still hold something
        const hx = (nx + 1) >> 1, hz = (nz + 1) >> 1;
        const occ = this._occ || (this._occ = new Uint8Array(hx * hz));
        occ.fill(0);
        for (let b = 0; b < blocks.length; b++) {
          if (!blocks[b]) continue;
          const bx = b % bnx, bz = (b / bnx) | 0, ix1 = Math.min(nx, (bx + 1) * BLOCK), iz1 = Math.min(nz, (bz + 1) * BLOCK);
          for (let iz = bz * BLOCK; iz < iz1; iz++) for (let ix = bx * BLOCK; ix < ix1; ix++) if (state[iz * nx + ix] === UNTILLED) occ[(iz >> 1) * hx + (ix >> 1)] = 1;
        }
        for (let h = 0; h < occ.length; h++) {
          if (occ[h] !== 1) continue;
          let cells = 0, sx = 0, sz = 0, x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
          stack.push(h); occ[h] = 2;
          while (stack.length) {
            const k = stack.pop(), kx = k % hx, kz = (k / hx) | 0;
            for (let iz = kz * 2; iz < kz * 2 + 2 && iz < nz; iz++) for (let ix = kx * 2; ix < kx * 2 + 2 && ix < nx; ix++) if (state[iz * nx + ix] === UNTILLED) {
              cells++; sx += ix; sz += iz; if (ix < x0) x0 = ix; if (ix > x1) x1 = ix; if (iz < z0) z0 = iz; if (iz > z1) z1 = iz;
            }
            for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
              const qx = kx + dx, qz = kz + dz;
              if (qx < 0 || qz < 0 || qx >= hx || qz >= hz) continue;
              const q = qz * hx + qx;
              if (occ[q] === 1) { occ[q] = 2; stack.push(q); }
            }
          }
          out.push({ x: this.minX + (sx / cells + 0.5) * c, z: this.minZ + (sz / cells + 0.5) * c, area: cells * c * c,
            minX: this.minX + x0 * c, maxX: this.minX + (x1 + 1) * c, minZ: this.minZ + z0 * c, maxZ: this.minZ + (z1 + 1) * c });
        }
      }
      out.sort((p, q) => q.area - p.area);
    }
    this._patches = out;
    return out;
  }

  /** true while some untilled land is still "substantial": a 1.25 m square of nothing but untilled crop (or the field edge) */
  hasCore() {
    if (this._coreVersion === this.version) return this._core;
    this._coreVersion = this.version;
    const { nx, nz, state, bnx, blocks } = this;
    let core = false;
    outer: for (let b = 0; b < blocks.length; b++) {
      if (!blocks[b]) continue;
      const bx = b % bnx, bz = (b / bnx) | 0;
      const ix1 = Math.min(nx, (bx + 1) * BLOCK), iz1 = Math.min(nz, (bz + 1) * BLOCK);
      for (let iz = bz * BLOCK; iz < iz1; iz++) for (let ix = bx * BLOCK; ix < ix1; ix++) {
        if (state[iz * nx + ix] !== UNTILLED) continue;
        let ok = true;
        for (let dz = -CORE; dz <= CORE && ok; dz++) {
          const jz = iz + dz; if (jz < 0 || jz >= nz) continue;
          for (let dx = -CORE; dx <= CORE; dx++) {
            const jx = ix + dx; if (jx < 0 || jx >= nx) continue;
            const s = state[jz * nx + jx];
            if (s !== UNTILLED && s !== OUTSIDE) { ok = false; break; } // tilled, or the optional ground round a pole
          }
        }
        if (ok) { core = true; break outer; }
      }
    }
    this._core = core;
    return core;
  }
  /** practical 100%: at least 99.5% done and only slivers (nothing 1.25 m wide) are left */
  canFinish() { return this.remaining === 0 || (this.progress >= 0.995 && !this.hasCore()); }

  /** Fill every leftover speck. Returns axis-aligned quads (stroke-shaped: l0,r0,l1,r1) so the renderer can paint them. */
  finishSlivers() {
    const { nx, nz, state, bnx, blocks, cell: c } = this;
    const quads = [];
    for (let b = 0; b < blocks.length; b++) {
      if (!blocks[b]) continue;
      const bx = b % bnx, bz = (b / bnx) | 0;
      const ix1 = Math.min(nx, (bx + 1) * BLOCK), iz1 = Math.min(nz, (bz + 1) * BLOCK);
      for (let iz = bz * BLOCK; iz < iz1; iz++) {
        let run = -1;
        for (let ix = bx * BLOCK; ix <= ix1; ix++) {
          const un = ix < ix1 && state[iz * nx + ix] === UNTILLED;
          if (un) { state[iz * nx + ix] = TILLED; if (run < 0) run = ix; }
          else if (run >= 0) {
            const xa = this.minX + run * c, xb = this.minX + ix * c, za = this.minZ + iz * c, zb = za + c;
            quads.push({ l0: { x: xa, z: zb }, r0: { x: xb, z: zb }, l1: { x: xa, z: za }, r1: { x: xb, z: za }, a: 0, b: xb - xa, s0: 0, s1: c, passId: -1, side: 1, def: null, v: 0, sliver: true });
            run = -1;
          }
        }
      }
      blocks[b] = 0;
    }
    if (quads.length) {
      this.remaining = 0; this.version++; this.dirty = true;
      const d = this.dirtyRegion; d.x0 = 0; d.z0 = 0; d.x1 = nx - 1; d.z1 = nz - 1;
    }
    return quads;
  }
}
