// CPU-baked textures. Pixel data is cached for the session (cheap field switches); GPU textures are created per world and disposed with it.
import * as THREE from 'three';
import { rng } from './grade.js';
const cache = {};
const once = (k, f) => (cache[k] ??= f());
function lattice(n, seed) { const r = rng(seed), a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = r(); return a; }
// periodic fbm, u,v in 0..1
export function makeFbm(base, oct, seed, gain = 0.5) {
  const L = []; let amp = 1, tot = 0; for (let o = 0; o < oct; o++) { L.push({ n: base << o, a: lattice(base << o, seed + o * 17), amp }); tot += amp; amp *= gain; }
  return (u, v) => { let s = 0;
    for (const { n, a, amp } of L) {
      const x = (u - Math.floor(u)) * n, y = (v - Math.floor(v)) * n, xi = Math.floor(x) % n, yi = Math.floor(y) % n; let fx = x - Math.floor(x), fy = y - Math.floor(y);
      fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); const x1 = (xi + 1) % n, y1 = (yi + 1) % n;
      s += amp * ((a[yi * n + xi] * (1 - fx) + a[yi * n + x1] * fx) * (1 - fy) + (a[y1 * n + xi] * (1 - fx) + a[y1 * n + x1] * fx) * fy);
    } return s / tot; };
}
function tex(data, w, h, { wrap = THREE.RepeatWrapping, aniso = 8, mips = true } = {}) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = wrap; t.magFilter = THREE.LinearFilter; t.minFilter = mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.generateMipmaps = mips; t.anisotropy = aniso; t.needsUpdate = true; return t;
}
/** R clumps (cellular, crop/tuft relief) · G fbm mid · B fine grain · A fbm low */
export function noiseTexture() {
  const S = 512; const d = once('noise', () => {
    const o = new Uint8Array(S * S * 4), C = 52, r = rng(5), cx = new Float32Array(C * C), cy = new Float32Array(C * C), ch = new Float32Array(C * C);
    for (let i = 0; i < C * C; i++) { cx[i] = r(); cy[i] = r(); ch[i] = r(); }
    const f1 = makeFbm(8, 5, 11, 0.6), f2 = makeFbm(110, 2, 23, 0.7), f3 = makeFbm(4, 5, 37, 0.5);
    const g = new Float32Array(S * S), b = new Float32Array(S * S), a = new Float32Array(S * S), c = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S, i = y * S + x, px = u * C, py = v * C, xi = Math.floor(px), yi = Math.floor(py); let best = 9, bh = 0;
      for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) { const q = ((yi + k + C) % C) * C + (xi + j + C) % C, dx = xi + j + cx[q] - px, dy = yi + k + cy[q] - py, dd = dx * dx + dy * dy; if (dd < best) { best = dd; bh = ch[q]; } }
      g[i] = f1(u, v); b[i] = f2(u, v); a[i] = f3(u, v); c[i] = (1 - Math.sqrt(best)) * 0.62 + bh * 0.28 + b[i] * 0.35;
    }
    const norm = (A, ch) => { let m = 0, s = 0; for (const q of A) m += q; m /= A.length; for (const q of A) s += (q - m) ** 2; s = Math.sqrt(s / A.length); for (let i = 0; i < A.length; i++) o[i * 4 + ch] = Math.max(0, Math.min(255, 128 + (A[i] - m) / s * 48)); };
    norm(c, 0); norm(g, 1); norm(b, 2); norm(a, 3); return o;
  });
  return tex(d, S, S);
}
function paint(w, h, bg, draw) { // canvas: R=brightness, G=alpha -> RGBA(brightness x3, alpha)
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = `rgb(${bg},0,0)`; g.fillRect(0, 0, w, h); draw(g);
  const p = g.getImageData(0, 0, w, h).data, o = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = ((h - 1 - y) * w + x) * 4, j = (y * w + x) * 4; o[i] = o[i + 1] = o[i + 2] = p[j]; o[i + 3] = p[j + 1]; }
  return o;
}
const col = (b) => `rgb(${Math.max(0, Math.min(255, b | 0))},255,0)`;
/** left half: leaf cluster, right half: solid white (trunks, blobs) */
export function leafTexture() {
  const d = once('leaf', () => paint(512, 256, 150, (g) => {
    const r = rng(77);
    g.save(); g.beginPath(); g.rect(0, 0, 254, 256); g.clip();
    for (let i = 0; i < 330; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * (92 + 26 * Math.sin(a * 5 + 1)), x = 128 + Math.cos(a) * q, y = 128 + Math.sin(a) * q; g.save(); g.translate(x, y); g.rotate(r() * 6.283); g.fillStyle = col(95 + i / 330 * 90 + r() * 70); g.beginPath(); g.ellipse(0, 0, 11 + r() * 6, 5 + r() * 3, 0, 0, 7); g.fill(); g.restore(); }
    g.restore(); g.fillStyle = 'rgb(255,255,0)'; g.fillRect(256, 0, 256, 256);
  }));
  return tex(d, 512, 256, { wrap: THREE.ClampToEdgeWrapping, aniso: 4 });
}
/** 2x2: left cereal, right grass; upper v = clump seen from above, lower v = side view */
export function tuftTexture() {
  const d = once('tuft', () => paint(512, 512, 140, (g) => {
    const r = rng(31); g.lineCap = 'round';
    for (const ox of [128, 384]) { g.save(); g.beginPath(); g.rect(ox - 126, 2, 252, 252); g.clip(); const gr = ox > 200;
      const m = gr ? 11 : 10; // several small ear clusters per card: fine grain from above without extra geometry
      for (let c = 0; c < m; c++) { const ca = c * 2.4 + r() * .5, cq = Math.sqrt((c + .3) / m) * 88, cx = ox + Math.cos(ca) * cq, cy = 128 + Math.sin(ca) * cq, br = r() * 90, R = (gr ? 20 : 25) + r() * 14;
        for (let i = 0; i < 17; i++) { const k = i / 17, a = r() * 6.283, l = gr ? R * (.55 + r() * .75) * (1 - k * .4) : 13 + r() * 14, o = gr ? 0 : R * Math.sqrt(r()) * 1.15, e = r() * 6.283, X = cx + Math.cos(e) * o, Y = cy + Math.sin(e) * o; g.strokeStyle = col(40 + br + k * 95 + r() * 45); g.lineWidth = gr ? 5 : 8 + r() * 5; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.cos(a) * l, Y + Math.sin(a) * l); g.stroke(); } } g.restore(); }
    g.translate(0, 256);
    g.save(); g.beginPath(); g.rect(2, 0, 252, 256); g.clip();
    for (let i = 0; i < 74; i++) { const x = 34 + r() * 188, l = 120 + r() * 100, lean = (r() - 0.5) * 60 + (x - 128) * 0.22, k = i / 74; g.strokeStyle = col(70 + k * 80 + r() * 30); g.lineWidth = 3 + r() * 3; g.beginPath(); g.moveTo(x, 256); g.quadraticCurveTo(x, 256 - l * 0.6, x + lean, 256 - l); g.stroke();
      g.strokeStyle = col(135 + k * 80 + r() * 50); g.lineWidth = 8 + r() * 5; const ex = x + lean, ey = 256 - l; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + lean * 0.22, Math.max(8, ey - 20 - r() * 12)); g.stroke(); }
    g.restore(); g.save(); g.beginPath(); g.rect(258, 0, 252, 256); g.clip();
    for (let i = 0; i < 80; i++) { const x = 300 + r() * 168, l = 70 + r() * 150, lean = (r() - 0.5) * 120 + (x - 384) * 0.4, k = i / 80; g.fillStyle = col(90 + k * 100 + r() * 50); const w = 5 + r() * 5; g.beginPath(); g.moveTo(x - w, 256); g.quadraticCurveTo(x - w * 0.5, 256 - l * 0.7, x + lean, 256 - l); g.quadraticCurveTo(x + w, 256 - l * 0.6, x + w, 256); g.fill(); }
    g.restore();
  }));
  return tex(d, 512, 512, { wrap: THREE.ClampToEdgeWrapping, aniso: 4 });
}
/** 4x2 atlas of cumulus sprites. rgb = shade, a = density */
export function cloudTexture() {
  const W = 1024, H = 320, cw = 256, chh = 160; const d = once('cloud', () => {
    const o = new Uint8Array(W * H * 4), warp = makeFbm(4, 5, 91, 0.6), warp2 = makeFbm(4, 5, 191, 0.6), r = rng(1234);
    for (let c = 0; c < 8; c++) {
      const flat = c >= 5, n = flat ? 12 : 17, P = []; const ox = (c % 4) * cw, oy = (c >> 2) * chh;
      for (let i = 0; i < n; i++) { const t = r() * 2 - 1, env = 1 - Math.abs(t) ** 1.7, R = (flat ? 9 : 12) + env * (flat ? 14 : 24) * (0.5 + r() * 0.6); P.push([128 + t * (flat ? 88 : 74), 48 + (flat ? 3 : 8) * r() + r() * env * (flat ? 12 : 42), R]); }
      for (let y = 0; y < chh; y++) for (let x = 0; x < cw; x++) {
        const u = x / cw * 0.8 + c * 0.137, v = y / chh * 0.5 + c * 0.31, qx = x + (warp(u, v) - 0.5) * 46, qy = y + (warp2(u, v) - 0.5) * 38; let dens = 0, sh = 0, w = 0;
        for (const [px, py, R] of P) { const dx = (qx - px) / R, dy = (qy - py) / R, q = 1 - dx * dx - dy * dy; if (q > -0.35) { const k = Math.max(0, q + 0.35); dens = Math.max(dens, k); const ww = k * k * k; sh += ww * (0.5 + 0.5 * Math.max(-1, Math.min(1, dy * 1.1 - dx * 0.25))); w += ww; } }
        const base = Math.max(0, Math.min(1, (qy - 34) / 16)), a = Math.max(0, Math.min(1, dens * 1.9 - 0.12)) * base, hgt = Math.max(0, Math.min(1, (qy - 40) / 60));
        const s = w > 0 ? 0.55 * (sh / w) + 0.45 * hgt : 0, e = Math.min(1, x / 12, (cw - 1 - x) / 12, y / 8, (chh - 1 - y) / 8), i = ((oy + y) * W + ox + x) * 4;
        o[i] = o[i + 1] = o[i + 2] = Math.min(255, (s * 1.05 + (warp2(u * 2.3, v * 2.3) - 0.5) * 0.35) * 255 | 0) < 0 ? 0 : Math.max(0, Math.min(255, (s * 1.05 + (warp2(u * 2.3, v * 2.3) - 0.5) * 0.35) * 255)); o[i + 3] = a * a * (3 - 2 * a) * e * 255;
      }
    } return o;
  });
  return tex(d, W, H, { wrap: THREE.ClampToEdgeWrapping, aniso: 1 });
}
