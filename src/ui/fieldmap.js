// Drafted plan of the field that fills in from FieldSim.state. Two canvases: ground (incremental pixels) and markers.
import { bounds } from './drawings.js';
const WHEAT = [221, 170, 84], WHEAT2 = [196, 143, 66], SOIL = [48, 33, 25], GRASS = [104, 146, 66];
export class FieldMap {
  constructor(def, boxW, boxH) {
    this.def = def; const b = (this.b = bounds(def)), dpr = Math.min(3, window.devicePixelRatio || 1);
    this.k = Math.min(boxW / b.w, boxH / b.h); this.pad = 7; this.dpr = dpr; this.S = this.k * dpr;
    this.cssW = Math.round(b.w * this.k); this.cssH = Math.round(b.h * this.k);
    this.W = Math.max(1, Math.round(this.cssW * dpr)); this.H = Math.max(1, Math.round(this.cssH * dpr));
    this.el = document.createElement('div'); this.el.className = 'map'; this.el.style.cssText = `width:${this.cssW}px;height:${this.cssH}px`;
    this.ground = this._cv(this.W, this.H, 'map-ground', 0); const P = this.pad * dpr; this.top = this._cv(this.W + 2 * P, this.H + 2 * P, 'map-top', this.pad);
    this.g = this.ground.getContext('2d', { alpha: true }); this.t = this.top.getContext('2d');
    this.img = this.g.createImageData(this.W, this.H); this.row = 0; this.src = null; this.ox = null; this.key = '';
  }
  _cv(w, h, cls, pad) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.className = cls; c.style.cssText = `left:${-pad}px;top:${-pad}px;width:${this.cssW + 2 * pad}px;height:${this.cssH + 2 * pad}px`; this.el.append(c); return c; }
  _bind(f) {
    this.src = f.state; const { b, S } = this, C = f.cell ?? 0.25;
    this.cx = new Int32Array(this.W + 1); this.cz = new Int32Array(this.H + 1);
    for (let i = 0; i <= this.W; i++) this.cx[i] = Math.max(0, Math.min(f.nx, Math.round((b.minX + i / S - f.minX) / C)));
    for (let i = 0; i <= this.H; i++) this.cz[i] = Math.max(0, Math.min(f.nz, Math.round((b.minZ + i / S - f.minZ) / C)));
    this._scan(f, 0, 0, this.W, this.H); this.g.putImageData(this.img, 0, 0); this.ox = null; this.key = '';
  }
  // Each map pixel is the average of its field cells, so edges stay smooth however small the map is.
  _scan(f, x0, y0, x1, y1) {
    const st = f.state, nx = f.nx, d = this.img.data;
    for (let y = y0; y < y1; y++) {
      const za = this.cz[y], zb = Math.max(za + 1, this.cz[y + 1]);
      for (let x = x0; x < x1; x++) {
        const xa = this.cx[x], xb = Math.max(xa + 1, this.cx[x + 1]); let n = 0, out = 0, till = 0, grass = 0;
        for (let j = za; j < zb && j < f.nz; j++) for (let i = xa; i < xb && i < nx; i++) { const s = st[j * nx + i]; n++; if (s === 0) out++; else if (s === 2 || s === 4) till++; else if (s === 3 || s === 5) grass++; }
        const o = (y * this.W + x) * 4; if (!n || out === n) { d[o + 3] = 0; continue; }
        const m = n - out, t = till / m, g = grass / m, w = 1 - t - g, W = (x + y) % Math.round(5 * this.dpr) < this.dpr ? WHEAT2 : WHEAT;
        d[o] = W[0] * w + SOIL[0] * t + GRASS[0] * g; d[o + 1] = W[1] * w + SOIL[1] * t + GRASS[1] * g; d[o + 2] = W[2] * w + SOIL[2] * t + GRASS[2] * g; d[o + 3] = (255 * m) / n;
      }
    }
  }
  refresh(f) { if (f?.state) this._bind(f); }
  /** Cheap per-frame update: the patch around the implement, plus a slow rolling scan that catches anything else. */
  update(f, im, halfW) {
    if (!f?.state) return;
    if (f.state !== this.src) { this._bind(f); }
    const { b, S } = this, r = halfW + 2, ax = this.ox ?? im.x, az = this.oz ?? im.z; this.ox = im.x; this.oz = im.z;
    const x0 = Math.max(0, Math.floor((Math.min(ax, im.x) - r - b.minX) * S)), x1 = Math.min(this.W, Math.ceil((Math.max(ax, im.x) + r - b.minX) * S));
    const y0 = Math.max(0, Math.floor((Math.min(az, im.z) - r - b.minZ) * S)), y1 = Math.min(this.H, Math.ceil((Math.max(az, im.z) + r - b.minZ) * S));
    if (im.working && x1 > x0 && y1 > y0) { this._scan(f, x0, y0, x1, y1); this.g.putImageData(this.img, 0, 0, x0, y0, x1 - x0, y1 - y0); }
    const n = Math.max(2, Math.ceil(this.H / 60)), ye = Math.min(this.H, this.row + n);
    this._scan(f, 0, this.row, this.W, ye); this.g.putImageData(this.img, 0, 0, 0, this.row, this.W, ye - this.row); this.row = ye >= this.H ? 0 : ye;
  }
  /** Overlay the passes actually driven, newest over oldest, laid like furrows. track = [{x,z}|null...] (null = lifted) */
  passes(track, width) {
    const g = this.g, X = (p) => (p.x - this.b.minX) * this.S, Y = (p) => (p.z - this.b.minZ) * this.S, w = width * this.S;
    g.save(); g.globalCompositeOperation = 'source-atop'; g.lineJoin = 'round';
    const L = [[w, '#8a6a4c'], [w - 1.6 * this.dpr, '#2d1f17'], [w * 0.62, '#5d4635'], [w * 0.62 - 1.4 * this.dpr, '#2d1f17'], [w * 0.22, '#5d4635'], [w * 0.22 - 1.4 * this.dpr, '#2d1f17']].filter((l) => l[0] > 0.3);
    for (let i = 0; i < track.length - 1; i += 5) for (const [lw, c] of L) {
      g.beginPath(); let pen = false; for (let j = i; j <= Math.min(i + 6, track.length - 1); j++) { const p = track[j]; if (!p) { pen = false; continue; } pen ? g.lineTo(X(p), Y(p)) : g.moveTo(X(p), Y(p)); pen = true; }
      g.lineWidth = lw; g.strokeStyle = c; g.stroke();
    }
    g.restore();
  }
  /** Outline, poles, heading arrow and rings on whatever is left. pulse 0..1 */
  markers(v, patches, pulse, paint) {
    const q = v ? `${Math.round(v.x * this.S * 2)},${Math.round(v.z * this.S * 2)},${Math.round(v.yaw * 40)},${patches?.length ?? 0},${patches?.length ? Math.round(pulse * 12) : 0}` : 'x';
    if (q === this.key) return; this.key = q;
    const t = this.t, D = this.dpr, P = this.pad * D, X = (x) => P + (x - this.b.minX) * this.S, Y = (z) => P + (z - this.b.minZ) * this.S;
    t.clearRect(0, 0, this.top.width, this.top.height); t.lineJoin = 'round';
    t.beginPath(); this.def.polygon.forEach(([x, z], i) => (i ? t.lineTo(X(x), Y(z)) : t.moveTo(X(x), Y(z)))); t.closePath();
    t.strokeStyle = '#211610'; t.lineWidth = 5 * D; t.stroke(); t.strokeStyle = '#f6ead0'; t.lineWidth = 2 * D; t.stroke();
    for (const o of this.def.obstacles) { t.beginPath(); t.arc(X(o.x), Y(o.z), 2.1 * D, 0, 7); t.fillStyle = '#f6ead0'; t.fill(); t.lineWidth = D; t.strokeStyle = '#211610'; t.stroke(); }
    if (patches) for (let i = 0; i < Math.min(6, patches.length); i++) {
      const p = patches[i], r = Math.max(4, Math.sqrt(p.area ?? 4) * this.k * 0.7) + pulse * 3.5;
      t.beginPath(); t.arc(X(p.x), Y(p.z), r * D, 0, 7); t.strokeStyle = '#211610'; t.lineWidth = 4 * D; t.stroke(); t.strokeStyle = '#ffd166'; t.lineWidth = 2 * D; t.stroke();
    }
    if (v) {
      t.save(); t.translate(X(v.x), Y(v.z)); t.rotate(-v.yaw); t.scale(D, D);
      t.beginPath(); t.moveTo(0, -8); t.lineTo(5.4, 5.5); t.lineTo(0, 2.6); t.lineTo(-5.4, 5.5); t.closePath(); t.fillStyle = paint; t.strokeStyle = '#f6ead0'; t.lineWidth = 3.4; t.stroke(); t.lineWidth = 1.2; t.fill(); t.restore();
    }
  }
}
