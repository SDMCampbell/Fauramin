// Five implements. Group origin = centre of the working line on the ground, facing -z; the hitch sits at (0, ~0.6, -hitchToWork).
import * as THREE from 'three';
import { Rig, M, mat, vivid, box, loft, lathe, sweep, curve, circ, rect, plate, finish } from './build.js';
import { addSmallWheel } from './wheels.js';
const PI = Math.PI;
// Tractor-side hitch points in rear-axle space: lower ball, top-link pin, lift-arm tip
const HITCH = {
  verdant: { low: [0.4, 0.62, 0.44], top: [0, 1.26, 0.5], arm: [0.32, 1.42, 0.76] }, bluebell: { low: [0.35, 0.6, 0.34], top: [0, 1.16, 0.4], arm: [0.28, 1.32, 0.66] },
  goliath: { low: [0.49, 0.64, 0.74], top: [0, 1.34, 0.8], arm: [0.39, 1.5, 1.06] }, rustler: { low: [0.44, 0.62, 0.62], top: [0, 1.3, 0.68], arm: [0.35, 1.46, 0.94] },
};
const paint = (def) => ({ body: vivid(def.color, 0.34, 0, 0.2), dark: mat(def.dark, 0.42, 0.05, 0.5), hi: vivid(def.color, 0.28, 0, 0.12) });
const flipX = (p, fn) => { const keep = p.pre; p.pre = keep.clone().multiply(new THREE.Matrix4().makeScale(-1, 1, 1)); fn(); p.pre = keep; };
const local = (p) => { p.pre = new THREE.Matrix4(); return p; }; // author in bone space even though the bone was placed in machine space

// ---- parts bin ----
// C-shank tine hanging from (0,0,0) down to y=-h, point swept forward (-z)
const tines = new Map();
function tineShape(h, back = 0.27, w = 0.05, th = 0.026) {
  const k = `${h.toFixed(3)},${back},${w},${th}`; if (tines.has(k)) return tines.get(k);
  const f = (z, y) => [0, -y * h, z * back / 0.27], pts = curve([f(-0.05, 0.0), f(0.05, 0.03), f(0.2, 0.13), f(0.28, 0.32), f(0.255, 0.54), f(0.13, 0.76), f(0.0, 0.92), f(-0.07, 1.0)], 11);
  const s = sweep(pts, rect(th, w), { up: [1, 0, 0], crease: 0.8 }); tines.set(k, s); return s;
}
function addTine(p, x, y, z, h, C, o = {}) {
  p.add(tineShape(h, o.back, o.w), M.tine, [x, y, z]); p.box(0.1, 0.13, 0.13, C.dark, [x, y + 0.03, z], null, { b: 0.018 });
  p.add(box(o.share ?? 0.1, 0.022, 0.2, { b: 0.006 }), M.worn, [x, y - h + 0.035, z - 0.055 * ((o.back ?? 0.27) / 0.27)], [0.62, 0, 0]);
  if (o.spring) p.add(lathe([[-0.035, 0.045], [-0.03, 0.062], [0.03, 0.062], [0.035, 0.045]], 10, { closed: true }), M.iron, [x, y - 0.01, z + 0.09]);
}
// Flat ladder truss between x=a..b: two square tubes, cross rungs and zig-zag diagonals
function truss(p, C, a, b, y, z0, z1, { t = 0.125, rungs = 5 } = {}) {
  const c = (a + b) / 2, len = Math.abs(b - a), zm = (z0 + z1) / 2;
  p.box(len, t, t, C.body, [c, y, z0], null, { b: 0.018 }); p.box(len, t, t, C.body, [c, y, z1], null, { b: 0.018 }); p.box(len, t * 0.62, t * 0.62, C.dark, [c, y - 0.02, zm], null, { b: 0.012 });
  for (let i = 0; i <= rungs; i++) { const X = (k) => a + (b - a) * (0.03 + 0.94 * k / rungs), x = X(i); p.box(0.09, t * 0.72, z1 - z0, C.body, [x, y, zm], null, { b: 0.014 });
    if (i < rungs) p.bar([i % 2 ? x : X(i + 1), y + 0.005, z0 + 0.04], [i % 2 ? X(i + 1) : x, y + 0.005, z1 - 0.04], [0.07, 0.07], C.hi); }
}
// Three-point headstock from the hitch line back to the frame
function headstock(p, C, zh, zf, yBar, { w = 0.46, low = 0.62, top = 1.24, back = zf + 0.55 } = {}) {
  p.sym(() => {
    p.add(plate([[zh - 0.07, low - 0.1], [zh + 0.09, low - 0.1], [zh + 0.24, top - 0.05], [zh + 0.2, top + 0.07], [zh + 0.06, top + 0.07], [zh - 0.05, low + 0.16]], 0.05), C.body, [w - 0.06, 0, 0]); p.cyl(0.03, 0.2, M.steel, [w, low, zh], null, 10);
    p.bar([w - 0.06, low + 0.04, zh + 0.05], [w - 0.02, yBar, zf], [0.09, 0.12], C.body); p.bar([w - 0.1, top - 0.02, zh + 0.14], [w - 0.02, yBar + 0.05, back], [0.07, 0.09], C.body);
  });
  p.box(w * 2 - 0.06, 0.1, 0.1, C.body, [0, top, zh + 0.13], null, { b: 0.02 }); p.box(w * 2 - 0.06, 0.1, 0.1, C.dark, [0, low + 0.02, zh + 0.06], null, { b: 0.02 }); p.box(0.16, 0.16, 0.14, C.dark, [0, top + 0.02, zh + 0.05], null, { b: 0.03 }); p.cyl(0.028, 0.2, M.steel, [0, top + 0.03, zh + 0.02], null, 10);
}
// inner = wing side of the hinge
const knuckle = (p, C, x, y, zs, inner) => { for (const z of zs) { for (const dz of inner ? [0] : [-0.06, 0.06]) p.box(0.24, 0.2, 0.05, C.dark, [x + (inner ? 0.07 : -0.07), y - 0.045, z + dz], null, { b: 0.02 }); if (!inner) p.cyl(0.042, 0.24, M.steel, [x, y, z], [0, PI / 2, 0], 10); } };
const lampBar = (p, x, y, z) => { p.box(0.22, 0.1, 0.05, M.black, [x, y, z], null, { b: 0.015 }); p.box(0.09, 0.07, 0.02, M.red, [x + 0.05, y, z + 0.028], null, { b: 0.006 }); p.box(0.08, 0.07, 0.02, M.amberRef, [x - 0.055, y, z + 0.028], null, { b: 0.006 }); };
const marker = (p, x, y, z) => { p.box(0.26, 0.26, 0.02, M.white, [x, y, z], null, { b: 0.005 }); for (let i = -1; i <= 1; i++) p.box(0.055, i ? 0.14 : 0.3, 0.012, M.redRef, [x + i * 0.075, y - i * 0.075, z + 0.01], [0, 0, 0.785], { b: 0.003 }); };
const manifold = (p, x, y, z) => { p.box(0.24, 0.12, 0.14, M.hydr, [x, y, z], null, { b: 0.02 }); for (let i = 0; i < 4; i++) p.cyl(0.018, 0.05, M.steel, [x - 0.08 + i * 0.053, y + 0.08, z], [0, 0, PI / 2], 6); };

// ---- TALON 16 / LEVIATHAN 24 ----
function cultivator(rig, def, frame, big) {
  const C = paint(def), S = Object.fromEntries(def.sections.map((s) => [s.id, s])), zh = -def.hitchToWork;
  const yF = big ? 0.86 : 0.8, yH = yF + 0.17, t = big ? 0.17 : 0.15, z0 = big ? -0.62 : -0.46, z1 = big ? 0.66 : 0.5, zm = (z0 + z1) / 2, ranks = [z0, zm, z1], hT = yF - 0.05 + 0.1, spins = [], wings = [];
  const pitch = def.furrow.spacing / 2, n = Math.floor(def.width / pitch / 2) * 2, x0 = -(n - 1) / 2 * pitch;
  const outfit = (p, a, b) => { // tines for the lateral range a..b, two per furrow, staggered over the ranks
    for (let i = 0; i < n; i++) { const x = x0 + i * pitch; if (x < a || x >= b) continue; addTine(p, x, yF - 0.05, ranks[[0, 2, 1, 2][i % 4]], hT, C, { back: big ? 0.3 : 0.27, w: big ? 0.06 : 0.05, spring: i % 2 === 0, share: big ? 0.13 : 0.1 }); }
  };
  const cage = mat('#6f6c6a', 0.42, 0.85, 0.5), roller = (parent, a, b) => { // open cage roller
    const len = b - a - 0.16, r = 0.21, c = (a + b) / 2, p = local(rig.bone('roller', parent, [c, 0.19, 1.2], true));
    for (const f of [-0.5, -0.17, 0.17, 0.5]) p.add(lathe([[-0.012, 0.03], [-0.012, r], [0.012, r], [0.012, 0.03]], 18, { closed: true }), C.dark, [f * len, 0, 0]);
    for (let k = 0; k < 10; k++) { const pts = []; for (let i = 0; i <= 6; i++) { const an = k / 10 * PI * 2 + i / 6 * 1.1; pts.push([(i / 6 - 0.5) * len, Math.cos(an) * r, Math.sin(an) * r]); } p.add(sweep(pts, rect(0.03, 0.03)), cage); }
    p.cyl(0.03, len + 0.1, M.iron, [0, 0, 0], null, 8); spins.push({ o: p.obj, R: r, x: c }); for (const s of [-1, 1]) parent.bar([c + s * (len / 2 + 0.05), 0.19, 1.2], [c + s * (len / 2 + 0.05), yF, z1], [0.03, 0.09], C.body); parent.bar([a + 0.1, 0.5, 1.02], [b - 0.1, 0.5, 1.02], [0.07, 0.07], C.body);
  };
  const gauge = (parent, x, z, R = 0.31) => { const p = local(rig.bone('gauge', parent, [x, R, z], true)), zb = z > 0 ? z - 0.22 : z + 0.22; addSmallWheel(p, R, 0.2, C.body); spins.push({ o: p.obj, R, x }); for (const s of [-1, 1]) parent.bar([x + s * 0.15, R, z], [x + s * 0.15, yF - 0.02, zb], [0.03, 0.09], C.dark); parent.bar([x - 0.17, yF - 0.02, zb], [x + 0.17, yF - 0.02, zb], [0.09, 0.09], C.dark); parent.bar([x, yF - 0.02, zb], [x, yF - 0.02, z > 0 ? z1 : z0], [0.09, 0.09], C.dark); };
  // centre section
  const a = S.C.a, b = S.C.b; truss(frame, C, a + 0.14, b - 0.14, yF, z0, z1, { t, rungs: 8 }); outfit(frame, a, b);
  headstock(frame, C, zh, z0, yF, { w: 0.46, top: big ? 1.34 : 1.24, back: z1 }); frame.sym(() => { knuckle(frame, C, b, yH, [z0, z1], false); frame.bar([b - 0.14, yF, z0], [b - 0.14, yF, z1], [0.1, t], C.body); });
  if (big) { roller(frame, a, -0.02); roller(frame, 0.02, b); frame.sym(() => frame.bar([1.3, yF + 0.04, z0], [0.36, 1.34, zh + 0.14], [0.08, 0.08], C.body)); }
  // the little square rear loop seen in the clip, carrying the lamps
  frame.within([0, yF + 0.02, z1 + 0.02], [0.5, 0, 0], () => { const L = big ? 1.1 : 0.92; frame.sym(() => { frame.bar([0.36, 0, 0], [0.36, 0, L], [0.085, 0.085], C.hi); lampBar(frame, 0.24, 0.09, L + 0.03); }); frame.bar([-0.4, 0, L], [0.4, 0, L], [0.085, 0.085], C.hi); });
  manifold(frame, 0.0, yF + 0.13, zm); for (const s of [1, -1]) gauge(frame, s * 2.55, big ? -1.12 : -0.98); frame.sym(() => frame.hose([[0.1, yF + 0.2, 0.02], [0.6, yF + 0.26, 0.06], [1.3, yF + 0.12, 0.12], [1.7, yF + 0.13, 0.1]], 0.016));
  for (const s of [1, -1]) frame.hose([[s * 0.04, yF + 0.15, 0], [s * 0.07, yF + 0.17, -0.36], [s * 0.08, 1.36, zh + 0.1], [0.06 + s * 0.05, 1.2, zh - 0.35]], 0.018, M.hose, 12);
  // wings: authored flat in machine space, hung on the hinge axis just above the main tubes. k remaps the sim angle so the
  // folded wings stack without touching: Talon left lies almost flat with the right one leaning over it (as in the clip);
  // Leviathan inner wings park near-vertical with the outer wings tucked down inside them.
  const K = big ? { R: 1.85 / 2.79, L: 1.85 / 2.79, R2: 1, L2: 1 } : { R: 2.7 / 2.79, L: 3.07 / 2.79 }, made = {};
  for (const id of big ? ['R', 'R2', 'L', 'L2'] : ['R', 'L']) {
    const s = S[id], sg = s.hinge > 0 ? 1 : -1, par = s.parent ? made[s.parent] : frame, w = made[id] = rig.bone(id, par, [s.hinge, yH, 0], true), lo = Math.min(Math.abs(s.a), Math.abs(s.b)), hi = Math.max(Math.abs(s.a), Math.abs(s.b)), inner = id.length === 1, tt = inner ? t : t * 0.9, end = big && inner ? hi - 0.14 : hi - 0.06;
    const steelwork = () => {
      truss(w, C, lo + 0.14, end, yF, z0, z1, { t: tt, rungs: inner ? 5 : 4 }); for (const x of [lo + 0.14, end - 0.02]) w.bar([x, yF, z0], [x, yF, z1], [0.1, tt], C.body); knuckle(w, C, lo, yH, [z0, z1], true);
      w.add(plate([[-0.1, yF], [0.1, yF], [0.06, yH + 0.1], [-0.06, yH + 0.1]], 0.14), C.dark, [lo + 0.42, 0, zm]); if (big && inner) knuckle(w, C, hi, yH, [z0, z1], false);
      if (!big || !inner) { w.box(0.03, 0.12, 0.12, M.amberRef, [hi - 0.03, yF, z1 - 0.2]); marker(w, hi - 0.24, yF + 0.17, z1 + 0.09); w.box(0.03, 0.4, 0.04, C.dark, [hi - 0.24, yF + 0.1, z1 + 0.06]); }
      w.hose([[lo - 0.12, yF + 0.12, z1 - 0.14], [lo + 0.05, yH + 0.1, z1 - 0.14], [lo + 0.35, yF + 0.1, z1 - 0.14], [lo + 1.6, yF + 0.08, z1 - 0.14]], 0.014);
    };
    if (sg < 0) flipX(w, steelwork); else steelwork();
    const A = sg > 0 ? lo : -hi, B = sg > 0 ? hi : -lo; outfit(w, A, B); if (big) roller(w, A, B); if (!big || !inner) gauge(w, sg * (hi - 0.95), big ? -1.1 : -0.96, 0.29);
    const ax = sg * (lo - (inner ? 1.75 : 1.6)), hx = s.parent ? S[s.parent].hinge : 0; par.box(0.14, 0.14, 0.16, C.dark, [ax, yF + 0.08, zm], null, { b: 0.03 });
    rig.ram(par, [ax - hx, yF + 0.1 - (s.parent ? yH : 0), zm], w, [sg * 0.42, 0.07, zm], inner ? 1.3 : 1.15, inner ? 0.062 : 0.052); wings.push({ id, o: w.obj, k: K[id] * sg });
  }
  return { wings, spins, lift: big ? 0.95 : 0.9, tilt: 0.055, low: [0.46, 0.62, 0], top: [0, big ? 1.37 : 1.27, 0.02] };
}

// ---- RIPSAW 10: trailed disc ----
function ripsaw(rig, def, frame) {
  const C = paint(def), yF = 0.74, sp = def.furrow.spacing, spins = [], wings = [], R = 0.31, yD = R - 0.09, zF = -0.78, zR = 0.8, yaw = 0.22, decks = [-0.98, 0.34, 1.0];
  const disc = lathe([[-0.052, 0], [-0.05, 0.08], [-0.02, 0.2], [0.05, R], [0.056, R - 0.012], [-0.006, 0.19], [-0.034, 0.075], [-0.036, 0]], 20, { crease: 0.5 }), spool = lathe([[-0.1, 0], [-0.1, 0.05], [-0.06, 0.036], [0.06, 0.036], [0.1, 0.05], [0.1, 0]], 9);
  const hanger = sweep(curve([[0, 0, 0], [0, 0.03, 0.16], [0, -0.16, 0.2], [0, -0.34, 0.1], [0, -0.44, 0]], 8), rect(0.026, 0.06), { up: [1, 0, 0] });
  // discs x=a..b on a spinning shaft, yawed so they cut across the line of travel; dir = throw side
  const gang = (parent, a, b, z, dir) => {
    const c = (a + b) / 2, L = b - a, m = Math.round(L / sp), X = (i) => (i - (m - 1) / 2) * (L / m), p = local(rig.bone('gang', parent, [c, yD, z], true)); p.obj.rotation.order = 'YXZ'; p.obj.rotation.y = dir * yaw;
    for (let i = 0; i < m; i++) { p.add(disc, i % 2 ? M.worn : M.steel, [X(i), 0, 0], null, [dir, 1, 1]); if (i < m - 1) p.add(spool, M.iron, [X(i) + L / m / 2, 0, 0]); p.box(0.012, 0.05, 0.12, M.iron, [X(i) - dir * 0.04, 0.09, 0], [i, 0, 0], { b: 0.003 }); }
    p.cyl(0.024, L * 0.98, M.iron, [0, 0, 0], null, 6); for (const e of [-1, 1]) p.cyl(0.05, 0.05, M.steel, [e * L * 0.485, 0, 0], null, 6); spins.push({ o: p.obj, R, x: c });
    parent.within([c, 0, z], [0, dir * yaw, 0], () => { parent.box(L * 0.98, 0.13, 0.13, C.body, [0, yF - 0.06, 0], null, { b: 0.018 }); for (const f of [-0.36, 0.36]) { parent.add(hanger, C.dark, [f * L, yF - 0.09, 0]); parent.box(0.09, 0.09, 0.11, M.iron, [f * L, yD, 0], null, { b: 0.02 }); }
      for (let i = 0; i < m; i++) parent.bar([X(i) + dir * 0.09, yF - 0.1, 0.09], [X(i) + dir * 0.03, R + 0.02, 0.17], [0.045, 0.012], C.dark); });
  };
  const deck = (p, a, b) => { const c = (a + b) / 2, L = b - a, m = Math.max(2, Math.round(L / 0.95)); for (const z of [-0.98, -0.3, 0.34, 1.0]) p.box(L, 0.11, 0.11, C.body, [c, yF + 0.06, z], null, { b: 0.016 }); for (let i = 0; i <= m; i++) p.box(0.1, 0.1, 2.05, C.body, [a + L * (0.03 + 0.94 * i / m), yF + 0.04, 0.01], null, { b: 0.016 }); };
  deck(frame, -2.08, 2.08); gang(frame, -2.12, -0.04, zF, 1); gang(frame, 0.04, 2.12, zF, -1); gang(frame, -2.12, -0.04, zR, -1); gang(frame, 0.04, 2.12, zR, 1);
  const yH = yF + 0.2; frame.sym(() => { knuckle(frame, C, 2.2, yH, decks, false); frame.bar([1.0, yF + 0.1, -0.98], [0.42, 1.5, -0.62], [0.09, 0.09], C.body); frame.bar([0.42, 1.5, -0.62], [1.0, yF + 0.1, 0.34], [0.07, 0.07], C.body); lampBar(frame, 1.5, yF + 0.16, 1.07); }); frame.box(0.96, 0.12, 0.12, C.dark, [0, 1.5, -0.62], null, { b: 0.02 }); manifold(frame, 0, 1.63, -0.62);
  for (const id of ['R', 'L']) {
    const s = def.sections.find((q) => q.id === id), sg = s.hinge > 0 ? 1 : -1, w = rig.bone(id, frame, [s.hinge, yH, 0], true), A = sg > 0 ? 2.24 : -4.98, B = sg > 0 ? 4.98 : -2.24;
    const f = () => { deck(w, 2.34, 4.94); knuckle(w, C, 2.2, yH, decks, true); w.add(plate([[-0.1, yF], [0.1, yF], [0.05, yH + 0.26], [-0.05, yH + 0.26]], 0.14), C.dark, [2.85, 0, -0.62]); w.box(0.03, 0.1, 0.14, M.amberRef, [4.96, yF + 0.05, 0.6]); marker(w, 4.7, yF + 0.22, 1.08); w.box(0.03, 0.3, 0.04, C.dark, [4.7, yF + 0.16, 1.05]); }; if (sg < 0) flipX(w, f); else f();
    gang(w, A, B, zF, -sg); gang(w, A, B, zR, sg); rig.ram(frame, [sg * 0.52, 1.46, -0.62], w, [sg * 0.65, 0.2, -0.62], 1.5, 0.055); wings.push({ id, o: w.obj, k: sg });
  }
  // transport axle on a rockshaft: arms swing down to carry the raised frame
  const axle = local(rig.bone('axle', frame, [0, yF, -0.52], true)); axle.cyl(0.07, 2.6, M.chassis, [0, 0, 0], null, 12); axle.sym(() => { for (const x of [0.62, 1.12]) axle.bar([x, 0, 0], [x, 0, 0.8], [0.09, 0.13], C.dark); axle.cyl(0.04, 0.6, M.iron, [0.87, 0, 0.8], null, 8); });
  for (const s of [1, -1]) { const w = rig.bone('tw', axle, [s * 0.87, 0, 0.8]); addSmallWheel(w, 0.38, 0.32, C.hi); spins.push({ o: w.obj, R: 0.38, x: s * 0.87, road: true }); }
  const Ld = Math.hypot(def.hitchToWork - 0.98, 0.26), db = local(rig.bone('drawbar', frame, [0, yF, -0.98], true));
  db.sym(() => { db.bar([0.95, 0, 0], [0.09, 0, -Ld + 0.42], [0.13, 0.16], C.body); db.cyl(0.05, 0.24, M.steel, [0.95, 0, 0], null, 10); }); db.box(1.05, 0.1, 0.1, C.body, [0, 0, -Ld * 0.38], null, { b: 0.02 }); db.box(0.22, 0.17, 0.5, C.dark, [0, 0, -Ld + 0.3], null, { b: 0.03 }); db.add(lathe([[-0.03, 0.04], [-0.03, 0.09], [0.03, 0.09], [0.03, 0.04]], 14, { closed: true }), M.iron, [0, 0, -Ld], [0, 0, PI / 2]);
  db.bar([0.2, -0.36, -Ld + 0.75], [0.2, 0.34, -Ld + 0.75], 0.04, M.iron); db.box(0.18, 0.02, 0.18, M.iron, [0.2, -0.36, -Ld + 0.75]); db.box(0.3, 0.2, 0.36, M.plastic, [0, 0.17, -Ld + 1.0], null, { b: 0.04 });
  for (const s of [1, -1]) db.hose([[s * 0.05, 0.1, -Ld + 1], [s * 0.05, 0.42, -Ld + 0.5], [s * 0.05, 0.55, -Ld], [0.1 + s * 0.05, 0.6, -Ld - 0.45]], 0.018);
  return { wings, spins, lift: 0.4, tilt: 0, trailed: true, axle: axle.obj, axleY: yF, axleL: 0.8, wheelR: 0.38, drawbar: db.obj, dbAt: [0, yF, -0.98], pin: 0.48 };
}

// ---- HERITAGE 5: reversible mouldboard plough ----
function mouldboard() { // swept, twisting surface with thickness; turns soil to +x. origin = share point
  const nu = 12, nv = 7, P = (u, v, off) => { const tw = Math.pow(u, 1.25); return [0.05 + 0.50 * tw + v * (-0.13 + 0.46 * u * u) + 0.10 * v * v * u - off * 0.8, 0.02 + v * (0.62 - 0.1 * u) + 0.16 * u * u * (1 - v) - off * 0.15, -0.02 + 1.02 * u - v * 0.03 * (1 - u) + 0.10 * v * u + off * 0.4]; };
  const pos = [], tris = [], id = (k, i, j) => k * (nu + 1) * (nv + 1) + i * (nv + 1) + j; for (const k of [0, 1]) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) pos.push(...P(i / nu, j / nv, k * 0.022));
  const q = (a, b, c, d) => tris.push(a, b, c, a, c, d); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { q(id(0, i, j), id(0, i, j + 1), id(0, i + 1, j + 1), id(0, i + 1, j)); q(id(1, i, j), id(1, i + 1, j), id(1, i + 1, j + 1), id(1, i, j + 1)); }
  for (let i = 0; i < nu; i++) { q(id(0, i, 0), id(0, i + 1, 0), id(1, i + 1, 0), id(1, i, 0)); q(id(0, i, nv), id(1, i, nv), id(1, i + 1, nv), id(0, i + 1, nv)); } for (let j = 0; j < nv; j++) { q(id(0, 0, j), id(1, 0, j), id(1, 0, j + 1), id(0, 0, j + 1)); q(id(0, nu, j), id(0, nu, j + 1), id(1, nu, j + 1), id(1, nu, j)); }
  return finish(pos, tris, 0.7);
}
function heritage(rig, def, frame) {
  const C = paint(def), zh = -def.hitchToWork, yA = 1.0, depth = 0.2, spins = [], mb = mouldboard();
  headstock(frame, C, zh, zh + 0.5, yA, { w: 0.42, top: 1.3, back: zh + 0.6 }); frame.box(0.56, 0.5, 0.34, C.dark, [0, yA, zh + 0.52], null, { b: 0.06 }); frame.cyl(0.17, 0.36, M.iron, [0, yA, zh + 0.78], [0, PI / 2, 0], 18);
  const r = local(rig.bone('roll', frame, [0, yA, 0], true)); r.bar([0, 0, zh + 0.86], [0, 0, 0.5], [0.2, 0.2], C.body); r.cyl(0.2, 0.1, C.dark, [0, 0, zh + 0.96], [0, PI / 2, 0], 18);
  const pt = (i) => [1.6 - 0.8 * i, -1.42 + 0.74 * i], [xa, za] = pt(-0.45), [xb, zb] = pt(4.5); r.bar([xa, 0, za], [xb, 0, zb], [0.2, 0.2], C.body); r.bar([0.02, 0.0, zh + 1.0], [1.55, 0, -1.36], [0.11, 0.14], C.hi); r.bar([0, 0.0, -0.75], [-0.75, 0, 0.72], [0.09, 0.12], C.hi);
  const bottoms = () => { for (let i = 0; i < 5; i++) {
    const [x, z] = pt(i), y0 = -yA - depth, H = yA + depth;
    r.within([x - 0.36, y0, z - 0.42], null, () => {
      r.add(mb, M.worn); r.box(0.07, 0.09, 0.42, M.iron, [0.06, 0.035, -0.02], [0.12, 0.12, 0], { b: 0.02 }); r.box(0.035, 0.14, 0.78, M.steel, [-0.02, 0.1, 0.46], null, { b: 0.01 }); // point, landside
      r.add(sweep(curve([[0.02, 0.26, 0.2], [0.02, 0.6, 0.16], [0.08, 0.92, 0.2], [0.2, H - 0.12, 0.34], [0.36, H - 0.02, 0.42]], 8), rect(0.09, 0.2, 0.02), { up: [1, 0, 0] }), C.body); r.bar([0.03, 0.44, 0.26], [0.33, 0.42, 0.62], [0.04, 0.05], C.dark); r.box(0.26, 0.3, 0.26, C.dark, [0.36, H - 0.01, 0.42], [0, -0.82, 0], { b: 0.03 }); });
    r.within([x - 0.2, y0 + 0.36, z - 0.86], null, () => r.add(mb, M.steel, [0, 0, 0], null, [0.42, 0.42, 0.42])); r.bar([x - 0.17, y0 + 0.55, z - 0.72], [x + 0.02, -0.08, z - 0.1], [0.05, 0.08], C.dark); // skimmer
  } }; bottoms(); r.mirrorY(bottoms);
  // tail depth wheel is a pendulum: it hangs down whichever way the frame lies
  const arm = rig.bone('pend', r, [xb + 0.1, 0, zb - 0.05]); arm.box(0.14, 0.2, 0.2, C.dark, [0, 0, 0], null, { b: 0.03 }); arm.bar([0, 0, 0], [0.0, -yA + 0.36, 0.42], [0.08, 0.12], C.dark); const wh = rig.bone('dw', arm, [0.18, -yA + 0.36, 0.42]); addSmallWheel(wh, 0.36, 0.24, C.hi); spins.push({ o: wh.obj, R: 0.36, x: 0 }); lampBar(r, xb, 0.0, zb + 0.14);
  for (const s of [1, -1]) { rig.ram(frame, [s * 0.3, yA + 0.42, zh + 0.66], r, [-s * 0.13, 0.02, zh + 1.04], 0.36, 0.045); frame.box(0.1, 0.24, 0.1, C.dark, [s * 0.3, yA + 0.34, zh + 0.58], null, { b: 0.02 }); frame.hose([[s * 0.1, yA + 0.4, zh + 0.6], [s * 0.09, 1.52, zh + 0.2], [0.08 + s * 0.06, 1.25, zh - 0.4]], 0.018); }
  return { wings: [], spins, lift: 0.9, tilt: 0.03, low: [0.42, 0.62, 0], top: [0, 1.33, 0.02], roll: r.obj, pend: arm.obj, flipLift: 0.62 };
}

// ---- FEATHERBED 6: power harrow + packer ----
function featherbed(rig, def, frame) {
  const C = paint(def), zh = -def.hitchToWork, spins = [], rotors = [], wings = [], yT = 0.42, R = 0.25, zR = 0.72, yH = yT + 0.3;
  const pack = (parent, a, b) => { const len = b - a - 0.06, p = local(rig.bone('packer', parent, [(a + b) / 2, R - 0.02, zR], true)), m = Math.round(len / 0.115); p.cyl(R * 0.78, len, M.iron, [0, 0, 0], null, 22);
    const ring = lathe([[-0.028, R * 0.77], [-0.01, R], [0.01, R], [0.028, R * 0.77]], 26), tooth = box(0.05, 0.035, 0.05, { b: 0.008 }); for (let i = 0; i < m; i++) { const x = (i - (m - 1) / 2) * len / m; p.add(ring, M.steel, [x, 0, 0]); for (let k = 0; k < 8; k++) { const an = (k / 8 + (i % 4) / 32) * PI * 2; p.add(tooth, M.worn, [x, Math.cos(an) * R, Math.sin(an) * R], [an, 0, 0]); } } spins.push({ o: p.obj, R, x: (a + b) / 2 }); };
  const unit = (p, a, b) => {
    const c = (a + b) / 2, L = b - a, sec = (x) => [[x, yT - 0.08, -0.3], [x, yT + 0.02, -0.33], [x, yT + 0.13, -0.2], [x, yT + 0.13, 0.2], [x, yT + 0.02, 0.33], [x, yT - 0.08, 0.3]]; p.add(loft([sec(a + 0.02), sec(b - 0.02)], { crease: 0.3 }), C.body);
    p.box(L - 0.06, 0.12, 0.14, C.dark, [c, yT + 0.24, 0.02], null, { b: 0.02 }); for (let i = 0; i <= 3; i++) p.box(0.05, 0.14, 0.42, C.dark, [a + 0.08 + (L - 0.16) * i / 3, yT + 0.17, 0], null, { b: 0.012 }); const m = Math.round(L / 0.25); for (let i = 0; i < m; i++) p.cyl(0.05, 0.03, M.iron, [a + 0.125 + i * 0.25, yT + 0.14, i % 2 ? 0.1 : -0.1], [0, 0, PI / 2], 8);
    for (const x of [a + 0.03, b - 0.03]) { p.add(plate([[-0.42, 0.03], [0.42, 0.03], [0.5, yT], [0.25, yT + 0.1], [-0.3, yT + 0.1], [-0.46, yT - 0.12]], 0.022), C.dark, [x, 0, 0]); p.add(plate([[0.1, yT + 0.02], [zR - 0.02, R + 0.1], [zR + 0.07, R - 0.02], [zR + 0.02, R - 0.1], [0.1, yT - 0.12]], 0.035), C.body, [x, 0, 0]); }
    p.box(L - 0.1, 0.07, 0.07, C.body, [c, yT + 0.1, zR + 0.3], null, { b: 0.012 }); for (const x of [a + 0.2, b - 0.2]) p.bar([x, yT + 0.1, zR + 0.3], [x, yT + 0.16, 0.22], [0.05, 0.07], C.body); p.box(L - 0.1, 0.16, 0.025, C.dark, [c, 0.16, 0.42], [0.12, 0, 0]);
    const ns = Math.round(L / 0.12); for (let i = 0; i < ns; i++) p.box(0.055, 0.17, 0.016, C.dark, [a + 0.08 + i * (L - 0.16) / (ns - 1), yT - 0.03, zR + 0.27], [-0.35, 0, 0], { b: 0.004 });
    for (let i = 0; i < m; i++) { const q = local(rig.bone('rotor', p, [a + L * (i + 0.5) / m, yT - 0.1, 0], true)); q.box(0.2, 0.05, 0.07, M.iron, [0, 0, 0], null, { b: 0.012 }); for (const s of [-1, 1]) q.box(0.07, 0.38, 0.018, M.worn, [s * 0.085, -0.2, 0], null, { b: 0.005 }); rotors.push({ o: q.obj, d: i % 2 ? 1 : -1 }); }
  };
  unit(frame, -1.5, 1.5); pack(frame, -1.5, 1.5); headstock(frame, C, zh, -0.12, yH, { w: 0.44, top: 1.2, back: 0.2 });
  frame.box(0.42, 0.36, 0.4, M.chassis, [0, yT + 0.42, -0.1], null, { b: 0.07 }); frame.cyl(0.2, 0.06, M.iron, [0, yT + 0.42, -0.32], [0, PI / 2, 0], 16); frame.bar([-1.3, yT + 0.42, -0.02], [1.3, yT + 0.42, -0.02], 0.055, M.black, { seg: 12 }); frame.box(0.9, 0.02, 0.3, C.hi, [0, yT + 0.34, 0.34], [0.2, 0, 0]);
  frame.sym(() => { frame.box(0.2, 0.24, 0.26, C.dark, [1.28, yT + 0.38, 0], null, { b: 0.04 }); knuckle(frame, C, 1.5, yH, [-0.2, 0.2], false); frame.box(0.12, 0.24, 0.5, C.body, [1.38, yT + 0.17, 0], null, { b: 0.03 }); lampBar(frame, 1.12, yT + 0.2, zR + 0.36); frame.bar([0.36, 1.2, zh + 0.16], [1.2, yT + 0.3, 0.02], [0.06, 0.08], C.body); });
  for (const id of ['R', 'L']) { const s = def.sections.find((q) => q.id === id), sg = s.hinge > 0 ? 1 : -1, w = rig.bone(id, frame, [s.hinge, yH, 0], true), A = sg > 0 ? 1.5 : -3, B = sg > 0 ? 3 : -1.5; unit(w, A, B); pack(w, A, B);
    const f = () => { knuckle(w, C, 1.5, yH, [-0.2, 0.2], true); w.box(0.2, 0.22, 0.26, C.dark, [1.78, yT + 0.32, 0], null, { b: 0.04 }); w.box(0.025, 0.1, 0.1, M.amberRef, [2.99, yT + 0.05, 0.2]); }; if (sg < 0) flipX(w, f); else f();
    rig.ram(frame, [sg * 0.62, yT + 0.56, 0.17], w, [sg * 0.42, 0.14, 0.17], 0.72, 0.045); frame.box(0.1, 0.34, 0.1, C.dark, [sg * 0.62, yT + 0.4, 0.17], null, { b: 0.02 }); wings.push({ id, o: w.obj, k: sg }); }
  return { wings, spins, rotors, lift: 0.8, tilt: 0.05, low: [0.44, 0.62, 0], top: [0, 1.23, 0.02], pto: [0, yT + 0.42, -0.36] };
}

const BUILD = { talon16: (r, d, f) => cultivator(r, d, f, false), leviathan24: (r, d, f) => cultivator(r, d, f, true), ripsaw10: ripsaw, heritage5: heritage, featherbed6: featherbed };
const KIND = { cultivator: 'talon16', disc: 'ripsaw10', plow: 'heritage5', tiller: 'featherbed6' };
const V = () => new THREE.Vector3(), clamp = (v, a, b) => (v < a ? a : v > b ? b : v), num = (v, d = 0) => (Number.isFinite(v) ? v : d);

export function createImplementModel(def, tractorDef) {
  const rig = new Rig('implement-' + def.id), frame = rig.bone('frame'), B = (BUILD[def.id] ?? BUILD[KIND[def.kind]])(rig, def, frame), hp = HITCH[tractorDef?.id] ?? HITCH.verdant, r2h = tractorDef?.rearAxleToHitch ?? 1.25;
  // three-point linkage, drawn from the implement back to the tractor
  const L = B.trailed ? null : { r: rig.link('low', [0.06, 0.1], M.iron, 0.05), l: rig.link('low', [0.06, 0.1], M.iron, 0.05), t: rig.link('top', 0.032, M.steel, 0.045), tb: rig.link('topb', 0.048, M.redRef, 0), rr: rig.link('rod', 0.024, M.steel, 0.03), rl: rig.link('rod', 0.024, M.steel, 0.03) };
  const pto = B.pto ? rig.link('pto', 0.06, M.black, 0) : null; rig.build();
  const a = V(), b = V(), c = V(), rel = { x: 0, z: 0, c: 1, s: 0 }, fwd = new THREE.Vector3(0, 0, -1), lamps = rig.lamps, spin = B.spins.map((_, i) => i * 0.9); lamps.set(0.12, 0, 0, 0);
  const topT = hp.top, ptoT = [0, hp.top[1] - 0.46, hp.top[2] + 0.1];
  let px = NaN, pz = 0, pyaw = 0, t = 0, y = NaN, vy = 0, vPrev = 0, brake = 0, rot = 0, jr = 0, jrV = 0;
  const T = (p, sx, out) => { const x = p[0] * sx, z = p[2]; return out.set(rel.x + x * rel.c + z * rel.s, p[1], rel.z - x * rel.s + z * rel.c); }; // tractor space -> implement space
  const pin = (p, sx, out) => rig.toGroup(frame.obj, out.set(p[0] * sx, p[1], -def.hitchToWork + p[2]), out);
  const api = {
    group: rig.group, rig, drawCalls: rig.meshes.length, tris: rig.tris,
    /** Knock the frame: rollV (+ right side drops, rad/s) and down (m/s). Settles like a heavy bar on its linkage. */
    jolt(rollV, down = 0) { jrV -= rollV; vy -= down; },
    update(st, veh, dt) {
      t += dt; const h = Math.min(dt, 0.033), x = num(st.x), z = num(st.z), yaw = num(st.yaw), v = num(veh?.v), lower = clamp(num(st.lower), 0, 1), up = 1 - lower;
      let ds = 0, dyaw = 0; if (px === px) { ds = -(Math.sin(yaw) * (x - px) + Math.cos(yaw) * (z - pz)); dyaw = Math.atan2(Math.sin(yaw - pyaw), Math.cos(yaw - pyaw)); if (Math.hypot(x - px, z - pz) > 15) ds = dyaw = 0; } px = x; pz = z; pyaw = yaw;
      // tractor pose relative to the implement (exact for mounted gear, articulated for trailed)
      const vx = num(veh?.x) - x, vz = num(veh?.z) - z, cy = Math.cos(yaw), sy = Math.sin(yaw), dy = num(veh?.yaw) - yaw, nominal = -(def.hitchToWork + r2h); rel.x = vx * cy - vz * sy; rel.z = vx * sy + vz * cy; rel.c = Math.cos(dy); rel.s = Math.sin(dy);
      if (!veh || Math.hypot(rel.x, rel.z) > def.hitchToWork + r2h + 1) { rel.x = 0; rel.z = nominal; rel.c = 1; rel.s = 0; }
      // plough turnover: needs extra height while it is on its side
      let extra = 0; if (B.roll) { const f = clamp(num(st.flip, 1), 0, 1), roll = PI * rollFraction(st.side === -1 ? -1 : 1, f); extra = Math.sin(Math.abs(Math.sin(roll)) * PI / 2) * B.flipLift; B.roll.rotation.z = roll; B.pend.rotation.z = -roll; }
      // lift: sim position through a small spring so the frame settles into the ground with weight
      const yT = up * (0.65 + 0.35 * up * (3 - 2 * up)) * B.lift + extra; if (y !== y || dt === 0) { y = yT; vy = 0; } else { vy += ((yT - y) * 900 - vy * 34) * h; y += vy * h; } jrV += (-170 * jr - 7 * jrV) * h; jr += jrV * h;
      const rumble = st.working ? Math.min(1, Math.abs(v) / 8) : 0; frame.obj.position.y = Math.max(-0.05, y) + (Math.sin(t * 47) + Math.sin(t * 29.3)) * 0.004 * rumble; frame.obj.rotation.set(-up * B.tilt + Math.sin(t * 37) * 0.0016 * rumble, 0, Math.sin(t * 23.7) * 0.0012 * rumble + jr * (0.25 + 0.75 * up));
      // sim: angle = ref + flex. Remap only the rigid part (ref) so flex keeps its true amplitude
      for (const w of B.wings) { const q = st.wings?.[w.id]; if (q) w.o.rotation.z = w.k * num(q.ref ?? q.angle) + Math.sign(w.k) * (num(q.flex) + Math.sin(t * 33 + w.k) * 0.0018 * rumble); }
      // rolling gear only turns when it touches the ground
      const touch = clamp(1 - up * 2.2, 0, 1); for (let i = 0; i < B.spins.length; i++) { const s = B.spins[i]; spin[i] = (spin[i] - (ds + dyaw * s.x) * (s.road ? 1 : touch) / s.R) % (PI * 2); s.o.rotation.x = spin[i]; }
      if (B.rotors) { rot = (rot + dt * (3 + 15 * lower) * (0.3 + num(veh?.rpm) * 0.9)) % (PI * 2); for (let i = 0; i < B.rotors.length; i++) B.rotors[i].o.rotation.y = rot * B.rotors[i].d + (i % 2) * PI / 2; }
      if (B.trailed) { // running gear and drawbar
        const fy = frame.obj.position.y; B.axle.rotation.x = Math.asin(clamp((B.axleY + fy - B.wheelR) / B.axleL, -1, 1));
        a.set(rel.x + r2h * rel.s, B.pin, rel.z + r2h * rel.c); c.set(B.dbAt[0], B.dbAt[1] + fy, B.dbAt[2]); B.drawbar.quaternion.setFromUnitVectors(fwd, a.sub(c).normalize());
      } else {
        for (let s = -1; s <= 1; s += 2) { T(hp.low, s, a); pin(B.low, s, b); rig.placeLink(s > 0 ? L.r : L.l, a, b); c.lerpVectors(a, b, 0.6); T(hp.arm, s, a); rig.placeLink(s > 0 ? L.rr : L.rl, a, c); }
        T(topT, 1, a); pin(B.top, 1, b); rig.placeLink(L.t, a, b); c.lerpVectors(a, b, 0.72); a.lerp(b, 0.24); rig.placeLink(L.tb, a, c);
        if (pto) { T(ptoT, 1, a); rig.toGroup(frame.obj, b.set(B.pto[0], B.pto[1], B.pto[2]), b); rig.placeLink(pto, a, b); }
      }
      rig.updateRams();
      if (dt > 0) { const acc = (v - vPrev) / Math.max(dt, 1e-3); vPrev = v; const on = Math.abs(v) > 0.3 && acc * Math.sign(v) < -2.2 ? 1 : 0; brake += (on - brake) * Math.min(1, dt * 14); lamps.x = 0.12 + brake * 2.4; }
    },
    dispose() { rig.dispose(); },
  };
  // 0 = right-hand bottoms down (side +1), 1 = left-hand down (side -1). flip runs 0..1 TOWARDS the current side, 1 = settled.
  function rollFraction(side, f) { const s = f * f * (3 - 2 * f); return side > 0 ? 1 - s : s; }
  api.update({ wings: Object.fromEntries(def.sections.filter((s) => s.hinge != null).map((s) => [s.id, { angle: s.foldAngle, flex: 0 }])), lower: 0, side: 1, flip: 1 }, null, 0); px = NaN; return api;
}
