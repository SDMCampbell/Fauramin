// UI bench: real UI and input over a painted backdrop and a mock sim (same shape as SPEC).
import { TRACTORS } from '../src/config/tractors.js';
import { IMPLEMENTS } from '../src/config/implements.js';
import { FIELDS } from '../src/config/fields.js';
import { createUI } from '../src/ui/index.js';
import { createInput } from '../src/input.js';
const by = (l, i) => l.find((e) => e.id === i);
function inPoly(p, x, z) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [d, e] = p[j]; if (b > z !== e > z && x < ((d - a) * (z - b)) / (e - b) + a) c = !c; } return c; }
class MockSim {
  constructor(f, t, i) {
    const xs = f.polygon.map((p) => p[0]), zs = f.polygon.map((p) => p[1]), C = 0.25, F = (this.field = { def: f, cell: C, minX: Math.min(...xs), minZ: Math.min(...zs), progress: 0, remainingPatches: () => this.patches });
    F.nx = Math.round((Math.max(...xs) - F.minX) / C); F.nz = Math.round((Math.max(...zs) - F.minZ) / C); F.state = new Uint8Array(F.nx * F.nz); this.need = 0; this.done = 0; this.patches = [];
    for (let z = 0; z < F.nz; z++) for (let x = 0; x < F.nx; x++) { const X = F.minX + (x + 0.5) * C, Z = F.minZ + (z + 0.5) * C; let s = inPoly(f.polygon, X, Z) ? 1 : 0; for (const o of f.obstacles) { const d = Math.hypot(X - o.x, Z - o.z); if (d < o.towerR) s = 5; else if (d < o.keepR) s = 3; } F.state[z * F.nx + x] = s; if (s === 1) this.need++; }
    this.vehicle = { x: f.start.x, z: f.start.z, yaw: 0, v: 0, steer: 0, rpm: 0.4, load: 0 };
    this.implement = { def: i, x: f.start.x, z: f.start.z + 2, yaw: 0, wings: {}, targetUnfold: 0, lower: 0, targetLower: 0, working: false, side: 1, flip: 0 }; this.fold(0);
    this.assist = { state: { engaged: false, tracking: false, side: 'R', kind: 'line', error: 0, dev: 0, strength: 1 } };
    this.score = { stats: { area: 27000, overlapArea: 1240, efficiency: 0.94, lineAccuracy: 0.96, streak: 0, multiplier: 1, points: 0, corners: 7, orbits: 6, time: 754, distance: 5000 } }; this.finished = false; this.time = 0;
  }
  fold(t) { for (const s of this.implement.def.sections) if (s.hinge != null) this.implement.wings[s.id] = { t, angle: (1 - t) * s.foldAngle, flex: 0 }; }
  disc(x, z, yaw, a, b, len = 0.6) { const F = this.field, c = Math.cos(yaw), s = Math.sin(yaw); for (let l = a; l < b; l += 0.2) for (let k = -len; k < len; k += 0.2) { const X = Math.floor((x + c * l + s * k - F.minX) / F.cell), Z = Math.floor((z - s * l + c * k - F.minZ) / F.cell); if (X < 0 || Z < 0 || X >= F.nx || Z >= F.nz) continue; const n = Z * F.nx + X, q = F.state[n]; if (q === 1) { F.state[n] = 2; this.done++; } else if (q === 3) F.state[n] = 4; } F.progress = this.done / this.need; }
  run(x0, z0, x1, z1) { const d = Math.hypot(x1 - x0, z1 - z0), yaw = Math.atan2(-(x1 - x0), -(z1 - z0)), w = this.implement.def.width / 2; for (let t = 0; t <= d; t += 0.5) this.disc(x0 + ((x1 - x0) * t) / d, z0 + ((z1 - z0) * t) / d, yaw, -w, w); this.pose(x1, z1, yaw); }
  orbit(o, r = o.keepR + this.implement.def.width / 2, sweep = 6.3) { const w = this.implement.def.width / 2; for (let a = 0; a < sweep; a += 0.02) this.disc(o.x + Math.cos(a) * -r, o.z + Math.sin(a) * -r, -a, -w, w); }
  pose(x, z, yaw) { Object.assign(this.vehicle, { x, z, yaw }); Object.assign(this.implement, { x, z, yaw }); }
}
/* backdrop in the colours and layout of the clip */
const cv = document.getElementById('view');
function paint(mode = 'line') {
  const W = (cv.width = innerWidth), H = (cv.height = innerHeight), g = cv.getContext('2d'), hz = H * 0.2, cx = W / 2, ty = H * 0.51, k = H / 844, poly = (c, ...p) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
  const sky = g.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, '#3d8be0'); sky.addColorStop(1, '#a9cdf2'); g.fillStyle = sky; g.fillRect(0, 0, W, hz);
  g.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { g.globalAlpha = 0.8; g.beginPath(); g.ellipse((i * 173) % W, hz * (0.2 + ((i * 37) % 60) / 100), 26 * k, 8 * k, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
  g.fillStyle = '#6d5648'; g.fillRect(0, hz - 8 * k, W, 12 * k); g.fillStyle = '#4c6b34'; g.fillRect(0, hz + 2 * k, W, 14 * k);
  g.fillStyle = '#c69a5c'; g.fillRect(0, hz + 14 * k, W, H); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < W * H / 60; i++) { const y = hz + 16 * k + R() ** 0.7 * (H - hz), q = (y - hz) / H; g.fillStyle = R() > 0.5 ? '#ac7b51' : '#d8ae6c'; g.fillRect(R() * W, y, 1 + q * 5, 1 + q * 6); }
  poly('#ce8058', [0, hz + 14 * k], [cx - 20 * k, hz + 14 * k], [cx - 330 * k, H], [0, H]); poly('#5f8a3a', [cx - 20 * k, hz + 14 * k], [cx - 8 * k, hz + 14 * k], [cx - 175 * k, H], [cx - 340 * k, H]); poly('#a98f85', [cx - 17 * k, hz + 14 * k], [cx - 11 * k, hz + 14 * k], [cx - 200 * k, H], [cx - 318 * k, H]);
  const hw = 97 * k, bw = 215 * k, top = ty + 20 * k; poly('#34261f', [cx - hw, top], [cx + hw, top], [cx + bw, H], [cx - bw, H]);
  g.lineWidth = 1.6 * k; for (let i = 0; i <= 27; i++) { const t = i / 27 * 2 - 1; g.strokeStyle = i % 2 ? '#4a372d' : '#271b15'; g.beginPath(); g.moveTo(cx + t * hw, top); g.lineTo(cx + t * bw, H); g.stroke(); }
  g.strokeStyle = '#e8eef8'; g.lineWidth = 17 * k; g.beginPath(); g.moveTo(cx + 125 * k, ty - 60 * k); g.lineTo(cx + 215 * k, 0); g.stroke(); poly('#4d8a2f', [cx + 85 * k, ty - 78 * k], [cx + 160 * k, ty - 78 * k], [cx + 182 * k, ty - 38 * k], [cx + 88 * k, ty - 38 * k]);
  g.fillStyle = '#15100d'; g.fillRect(cx - 17 * k, ty - 6 * k, 34 * k, 22 * k); g.fillStyle = '#19c52a'; g.fillRect(cx - 9 * k, ty - 16 * k, 18 * k, 26 * k); g.fillStyle = '#c81e5a'; g.fillRect(cx - hw, top - 5 * k, hw * 2, 5 * k);
}
paint(); addEventListener('resize', () => paint());
const log = [], input = createInput(window); let sim, mode = 'title', muted = false, assist = 'soft';
const view = { sim: null, speedKmh: 0, timeScale: 1, paused: false, assist, cruise: false, fps: 60 };
const choice = { fieldId: 'windrow', tractorId: 'verdant', implementId: 'talon16' };
const build = () => { view.sim = sim = new MockSim(by(FIELDS, choice.fieldId), by(TRACTORS, choice.tractorId), by(IMPLEMENTS, choice.implementId)); };
const set = (m) => { mode = m; ui.show(m === 'play' ? 'hud' : m); input.setTouch(m === 'play'); };
const L = (n, f) => (...a) => { log.push([n, ...a]); return f?.(...a); };
const api = { tractors: TRACTORS, implements: IMPLEMENTS, fields: FIELDS, input, choice, get muted() { return muted; }, get assist() { return assist; }, get quality() { return 'high'; },
  preview: L('preview', (c) => { Object.assign(choice, c); build(); }), start: L('start', (c) => { Object.assign(choice, c); build(); set('play'); }), resume: L('resume', () => set('play')), pause: L('pause', () => set('pause')), restart: L('restart', () => { build(); set('play'); }), menu: L('menu', () => set('title')),
  setAssist: L('assist', (m) => { view.assist = assist = m; }), setQuality: L('quality'), setMuted: L('muted', (b) => { muted = b; }), replay: L('replay', () => set('replay')), endReplay: L('endReplay', () => set('complete')) };
for (const a of ['fold', 'lower', 'cruise', 'camera', 'assist', 'reset', 'pause', 'mute', 'timelapse', 'zoom']) input.on(a, (v) => { log.push(['act:' + a, v]); if (a === 'pause') mode === 'play' ? api.pause() : mode === 'pause' && api.resume(); if (a === 'mute') api.setMuted(!muted); });
const ui = createUI(document.getElementById('ui'), api); build(); set('title');
let cost = 0, n = 0; const extra = [];
(function loop() { requestAnimationFrame(loop); for (const f of extra) f(); const t = performance.now(); ui.frame(view); cost += performance.now() - t; n++; if (mode === 'play') api.last = { ...input.sample() }; })();
window.__ui = { ui, api, input, view, log, paint, extra, set, get sim() { return sim; }, get mode() { return mode; }, perf: () => { const r = cost / n; cost = n = 0; return r; } };
