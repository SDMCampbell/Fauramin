// Four tractors, each with its own construction. All authored in machine space: origin = rear axle centre on the ground, facing -z.
import * as THREE from 'three';
import { Rig, M, mat, vivid, box, loft, lathe, cylX, sweep, curve, circ, rect, rring, plate } from './build.js';
import { addWheel, BeltPath } from './wheels.js';
import { makeMachineMaterial } from './material.js';
const PI = Math.PI;

const palette = (def) => {
  const c = def.colors; return { body: vivid(c.body, 0.3, 0, 0.3), dark: mat(c.dark, 0.42, 0.05, 0.5), accent: vivid(c.accent, 0.34, 0, 0.3), rim: vivid(c.rim, 0.38, 0, 0.45), cab: mat(c.cab, 0.36, 0, 0.2) };
};

// ---- shared assemblies ----
// Glasshouse with raked pillars. o: { z0,z1 floor front/rear, y0, y1, wb, wt half widths, rf, rr rake front/rear at the top, belt }
function cab(p, C, o) {
  const { z0, z1, y0, y1, wb, wt, rf = 0.12, rr = -0.1, pr = 0.035, mid = 0.5 } = o, zm = z0 + (z1 - z0) * mid;
  const L = (t, z, rk) => [wb + (wt - wb) * t, y0 + (y1 - y0) * t, z + rk * t];
  // glass: one slightly inset tapered shell
  const g = 0.012, ring = (t) => { const w = wb + (wt - wb) * t - g, y = y0 + (y1 - y0) * t, a = z0 + rf * t + g, b = z1 + rr * t - g, bow = 0.07; return [[-w, y, b], [-w, y, a], [-w * 0.5, y, a - bow], [w * 0.5, y, a - bow], [w, y, a], [w, y, b], [w * 0.5, y, b + 0.03], [-w * 0.5, y, b + 0.03]]; };
  p.add(loft([ring(0.02), ring(0.98)], { caps: false, crease: 0.3 }), M.glass);
  p.sym(() => {
    p.bar(L(0, z0, rf), L(1, z0, rf), [0.065, 0.09], C.cab); p.bar(L(0, z1, rr), L(1, z1, rr), [0.075, 0.1], C.cab); p.bar(L(0, zm, 0), L(1, zm, 0), [0.05, 0.06], C.cab);
    p.bar(L(0, z0, 0), L(0, z1, 0), [0.07, 0.08], C.cab); p.bar(L(0.985, z0, rf), L(0.985, z1, rr), [0.06, 0.06], C.cab);
    p.bar([wb * 1.02, y0 + 0.62, zm - 0.1], [wb * 1.04, y0 + 0.62, zm - 0.34], 0.014, M.steel); // door handle
  });
  const fr = L(0, z0, 0), rrp = L(0, z1, 0); p.bar([-fr[0], y0, z0], [fr[0], y0, z0], [0.07, 0.08], C.cab); p.bar([-rrp[0], y0, z1], [rrp[0], y0, z1], [0.07, 0.08], C.cab);
  // rear window frame and wiper
  const m = 0.42, R = L(m, z1, rr); p.bar([-R[0], R[1] - 0.25, R[2] + 0.02], [R[0], R[1] - 0.25, R[2] + 0.02], [0.03, 0.035], C.cab); p.bar([-0.08, R[1] + 0.55, z1 + rr * 0.85 + 0.05], [0.28, R[1] + 0.15, z1 + rr * 0.6 + 0.05], 0.009, M.black);
  // interior: floor, seat, console, wheel, driver
  const zs = zm + 0.18, ys = y0 + 0.5;
  p.box(wb * 1.86, 0.05, z1 - z0 - 0.06, M.black, [0, y0 + 0.02, (z0 + z1) / 2]);
  p.box(0.5, 0.42, 0.44, M.black, [0, y0 + 0.24, zs]); p.box(0.52, 0.12, 0.5, M.seat, [0, ys, zs], null, { b: 0.05 }); p.box(0.48, 0.62, 0.12, M.seat, [0, ys + 0.36, zs + 0.26], [0.14, 0, 0], { b: 0.05 });
  p.box(0.2, 0.32, 0.6, M.plastic, [0.4, ys + 0.03, zs - 0.05], null, { b: 0.04 }); p.box(0.26, 0.2, 0.03, M.gloss, [0.5, ys + 0.42, zs - 0.4], [-0.3, -0.35, 0]);
  p.bar([0, y0, z0 + 0.22], [0, y0 + 0.66, z0 + 0.42], [0.16, 0.12], M.plastic); p.add(lathe([[-0.014, 0.17], [0, 0.156], [0.014, 0.17], [0, 0.186]], 18, { closed: true }), M.black, [0, y0 + 0.72, z0 + 0.46], [0, 0, PI / 2 - 0.0].map((v, i) => (i === 0 ? 0 : v)));
  const S = o.shirt ?? mat('#b8452f', 0.9, 0, 0), hat = o.hat ?? C.body;
  p.add(loft([rring(0.17, -0.1, 0.1, 0.08, 0.08, ys + 0.05, 'xz'), rring(0.2, -0.12, 0.12, 0.1, 0.1, ys + 0.34, 'xz'), rring(0.19, -0.1, 0.1, 0.09, 0.09, ys + 0.5, 'xz'), rring(0.07, -0.06, 0.06, 0.05, 0.05, ys + 0.58, 'xz')]), S, [0, 0, zs + 0.06]);
  p.add(lathe([[-0.1, 0.0], [-0.085, 0.06], [0, 0.105], [0.09, 0.07], [0.11, 0]], 12, { crease: 2 }), M.skin, [0, ys + 0.68, zs + 0.04], [0, 0, PI / 2]);
  p.add(lathe([[0.02, 0.0], [0.02, 0.118], [0.07, 0.112], [0.13, 0.06], [0.14, 0]], 12, { crease: 1.2 }), hat, [0, ys + 0.69, zs + 0.04], [0, 0, PI / 2]); p.box(0.16, 0.018, 0.14, hat, [0, ys + 0.72, zs - 0.12], [0.12, 0, 0]);
  p.sym(() => { p.bar([0.2, ys + 0.44, zs + 0.04], [0.25, ys + 0.2, zs - 0.14], 0.05, S); p.bar([0.25, ys + 0.2, zs - 0.14], [0.13, ys + 0.24, z0 + 0.5], 0.04, M.skin); p.bar([0.1, ys + 0.08, zs], [0.12, ys + 0.06, zs - 0.38], 0.075, M.denim); p.bar([0.12, ys + 0.06, zs - 0.38], [0.12, y0 + 0.06, zs - 0.44], 0.06, M.denim); });
}
// Puffy moulded roof from stacked rounded rings
function roof(p, m, under, { z0, z1, w, y, h, r = 0.16, crown = 0.3 }) {
  const zc = (z0 + z1) / 2, hd = (z1 - z0) / 2, R = (k, yy, i) => rring(w * k, zc - hd * k - (i ?? 0), zc + hd * k, r * k, r * k, yy, 'xz', 4);
  p.add(loft([R(0.9, y - 0.05), R(0.94, y)], { crease: 0.5 }), under);
  p.add(loft([R(0.95, y - 0.005), R(1, y + h * 0.16), R(1.005, y + h * 0.42), R(0.96, y + h * 0.68), R(0.82, y + h * 0.88), R(0.5, y + h * 0.985), R(0.2, y + h)], { crease: 0.95 }), m);
}
const fenderArc = (p, m, x0, x1, R, a0, a1, th = 0.045, lip = 0.07, seg = 16) => p.add(lathe([[x0, R - lip * 0.2], [x0, R + th], [x1 - 0.05, R + th], [x1, R + th * 0.5], [x1 + 0.01, R - lip], [x1 - 0.025, R - lip], [x1 - 0.05, R]], seg, { a0, a1, closed: true, crease: 0.7 }), m);
function mirror(p, C, x, y, z, reach = 0.42) { p.sym(() => { p.hose([[x, y, z], [x + reach * 0.6, y + 0.04, z - 0.1], [x + reach, y - 0.06, z - 0.12]], 0.018, M.black, 6); p.box(0.2, 0.36, 0.06, M.black, [x + reach + 0.02, y - 0.24, z - 0.12], [0, 0.18, 0], { b: 0.03 }); p.box(0.16, 0.3, 0.012, M.chrome, [x + reach + 0.02, y - 0.24, z - 0.086], [0, 0.18, 0], { b: 0.004 }); }); }
const beacon = (p, x, y, z) => { p.cyl(0.05, 0.06, M.black, [x, y, z], [0, 0, PI / 2], 10); p.add(lathe([[0, 0.062], [0.08, 0.06], [0.13, 0.04], [0.145, 0]], 12), M.amber, [x, y + 0.02, z], [0, 0, PI / 2]); };
const spot = (p, x, y, z, s = 1, m = M.lamp, ry = 0) => { p.box(0.17, 0.11, 0.07, M.black, [x, y, z], [0, ry, 0], { b: 0.02 }); p.box(0.14, 0.08, 0.02, m, [x, y, z + 0.035 * s], [0, ry, 0], { b: 0.008 }); };
function exhaust(p, x, z, y0, y1, r = 0.065) {
  p.bar([x, y0, z], [x, y0 + (y1 - y0) * 0.62, z], r * 1.45, M.black, { seg: 14 });
  for (let i = 0; i < 6; i++) p.box(0.018, (y1 - y0) * 0.075, 0.012, M.gloss, [x, y0 + (y1 - y0) * (0.1 + i * 0.09), z + r * 1.45], null, { b: 0.003 });
  p.add(sweep(curve([[x, y0 + (y1 - y0) * 0.55, z], [x, y1 - 0.14, z], [x, y1 - 0.03, z + 0.03], [x, y1 + 0.03, z + 0.12]], 8), circ(r * 0.8, 12), { up: null }), M.chrome); p.cyl(r * 0.62, 0.02, M.gloss, [x, y1 + 0.034, z + 0.128], [0, PI / 2, 0.55], 10);
}
// rear end shared furniture: three-point arms, top-link bracket, PTO, drawbar, remotes, lamps
function rearHitch(p, C, { zb, y = 0.95, w = 0.46, zh }) {
  p.box(w * 1.55, 0.62, 0.5, M.chassis, [0, y - 0.08, zb - 0.22], null, { b: 0.05 }); p.box(0.3, 0.34, 0.12, M.iron, [0, y + 0.24, zb + 0.04], null, { b: 0.03 });
  p.sym(() => { p.box(0.07, 0.16, 0.5, M.iron, [w * 0.7, y + 0.34, zb + 0.12], [-0.2, 0, 0], { b: 0.02 }); p.bar([w * 0.88, 0.62, zb - 0.25], [w * 0.88, 0.62, zb + 0.02], [0.08, 0.14], M.iron); });
  p.box(0.34, 0.12, 0.1, M.black, [0.26, y + 0.2, zb + 0.07], null, { b: 0.02 }); for (let i = 0; i < 4; i++) p.cyl(0.028, 0.06, [M.redRef, M.amberRef, M.hydr, M.steel][i], [0.14 + i * 0.075, y + 0.2, zb + 0.13], [0, PI / 2, 0], 8);
  p.cyl(0.035, 0.24, M.steel, [0, y - 0.22, zb + 0.1], [0, PI / 2, 0], 8); p.box(0.26, 0.2, 0.18, M.black, [0, y - 0.1, zb + 0.1], null, { b: 0.03 });
  p.box(0.14, 0.05, Math.max(0.3, zh - zb + 0.35), M.iron, [0, 0.46, (zb + zh) / 2 - 0.12]);
}
const tail = (p, x, y, z, s = 1) => { p.box(0.24 * s, 0.13, 0.07, M.black, [x, y, z], null, { b: 0.02 }); p.box(0.12 * s, 0.09, 0.02, M.red, [x + 0.05 * s, y, z + 0.034], null, { b: 0.006 }); p.box(0.07 * s, 0.09, 0.02, M.amberRef, [x - 0.06 * s, y, z + 0.034], null, { b: 0.006 }); };
const louvres = (p, x, y, z0, z1, n, h, m = M.gloss) => { for (let i = 0; i < n; i++) { const z = z0 + (z1 - z0) * (i + 0.5) / n; p.box(0.02, h, Math.abs(z1 - z0) / n * 0.55, m, [x, y, z], [0.0, 0, 0], { b: 0.006 }); } };

// ---- VERDANT: classic row-crop ----
function verdant(rig, def, C) {
  const W = { rear: { R: 1.03, w: 0.68, rim: 0.56, lugs: 21, rimMat: C.rim, dish: 0.14, seg: 44 }, front: { R: 0.79, w: 0.54, rim: 0.4, lugs: 19, rimMat: C.rim, dish: 0.03, seg: 38 } }, wb = def.wheelbase;
  const ch = rig.bone('chassis'), body = rig.bone('body', null, [0, 0.95, -1.4], true);
  // chassis: transmission, axles, front beam
  ch.box(0.62, 0.62, 2.5, M.chassis, [0, 0.98, -0.95], null, { b: 0.08 }); ch.bar([-0.8, 1.03, 0], [0.8, 1.03, 0], 0.17, M.chassis, { seg: 14 }); ch.box(0.46, 0.34, 1.7, M.chassis, [0, 0.86, -2.8], null, { b: 0.05 }); ch.bar([-0.62, 0.72, -wb], [0.62, 0.72, -wb], [0.2, 0.2], C.dark);
  ch.cyl(0.05, 1.5, M.steel, [0, 0.62, -wb + 0.2], null, 8); ch.sym(() => { ch.box(0.36, 0.42, 1.0, C.dark, [0.52, 0.86, -1.5], null, { b: 0.07 }); for (let i = 0; i < 3; i++) ch.box(0.34, 0.04, 0.4, M.iron, [0.72, 0.55 + i * 0.28, -1.42 + i * 0.05]); ch.bar([0.88, 0.5, -1.62], [0.86, 1.3, -1.5], [0.03, 0.05], M.black); });
  rearHitch(ch, C, { zb: 0.42, zh: def.rearAxleToHitch, y: 1.02 });
  // hood: long, sloping, with a black grille band and a crisp shoulder line
  const H = (z, w, y0, y1, r) => rring(w, y0, y1, r, 0.05, z, 'xy', 4);
  body.add(loft([H(-1.42, 0.44, 1.3, 2.24, 0.18), H(-2.2, 0.45, 1.28, 2.21, 0.2), H(-3.0, 0.44, 1.25, 2.12, 0.21), H(-3.55, 0.41, 1.2, 1.99, 0.22), H(-3.84, 0.37, 1.16, 1.84, 0.22), H(-3.97, 0.3, 1.14, 1.66, 0.17)], { crease: 0.9 }), C.body);
  body.add(loft([[-1.5, 2.23, 0.2], [-2.3, 2.215, 0.21], [-3.1, 2.12, 0.18], [-3.6, 2.0, 0.12]].map(([z, y, w]) => [[-w, y - 0.03, z], [w, y - 0.03, z], [w - 0.05, y + 0.035, z], [-w + 0.05, y + 0.035, z]]), { crease: 0.5 }), C.body); body.box(0.24, 0.02, 0.5, M.black, [0, 2.245, -1.85], [-0.02, 0, 0]);
  body.box(0.74, 0.6, 2.35, M.black, [0, 1.08, -2.65], null, { b: 0.06 });
  body.add(loft([rring(0.31, 0.86, 1.46, 0.12, 0.08, -3.98), rring(0.34, 0.84, 1.5, 0.13, 0.08, -3.86), rring(0.34, 0.84, 1.5, 0.13, 0.08, -3.5)], { crease: 0.7 }), M.black);
  for (let i = 0; i < 6; i++) body.box(0.5, 0.018, 0.03, M.gloss, [0, 0.96 + i * 0.075, -3.99]);
  body.sym(() => {
    louvres(body, 0.432, 1.55, -2.1, -3.35, 9, 0.3); body.add(plate([[-1.5, 1.98], [-3.72, 1.7], [-3.72, 1.645], [-1.5, 1.9]], 0.02, 0.004), C.accent, [0.452, 0, 0], [0, -0.012, 0]);
    body.box(0.2, 0.1, 0.05, M.head, [0.2, 1.66, -3.93], [-0.5, 0.25, 0], { b: 0.02 }); body.box(0.12, 0.09, 0.05, M.head, [0.24, 0.98, -3.97], [0, 0.2, 0], { b: 0.02 });
  });
  // front weight block
  for (let i = -3; i <= 3; i++) ch.box(0.105, 0.42, 0.34, i % 2 ? M.chassis : C.dark, [i * 0.113, 0.78, -4.18], null, { b: 0.035 }); ch.box(0.5, 0.14, 0.4, M.iron, [0, 0.74, -3.86]);
  // cab + roof
  body.box(1.22, 0.3, 1.75, C.dark, [0, 1.3, -0.62], null, { b: 0.06, tx: 1.04 });
  cab(body, C, { z0: -1.5, z1: 0.2, y0: 1.42, y1: 2.95, wb: 0.64, wt: 0.69, rf: 0.14, rr: 0.04, mid: 0.52 });
  roof(body, C.body, M.black, { z0: -1.56, z1: 0.44, w: 0.8, y: 2.97, h: 0.34, r: 0.3 });
  for (const x of [-0.5, 0.5]) { spot(body, x, 2.93, 0.4); spot(body, x, 2.93, -1.55, -1); } for (const x of [-0.28, 0.28]) spot(body, x, 2.93, -1.57, -1);
  beacon(body, -0.52, 3.22, 0.1); mirror(body, C, 0.7, 2.72, -1.36, 0.5); exhaust(body, 0.58, -1.7, 1.5, 3.12); body.bar([-0.58, 1.4, -1.7], [-0.58, 2.35, -1.7], 0.085, M.black, { seg: 12 }); body.cyl(0.1, 0.12, M.black, [-0.58, 2.4, -1.7], [0, 0, PI / 2]);
  // rear fenders sit on the sprung body so they breathe over the tyres
  body.within([0, 1.03, 0], null, () => body.sym(() => {
    fenderArc(body, C.body, 0.52, 0.9, 1.13, -1.02, 1.12, 0.05, 0.09, 20); fenderArc(body, M.black, 0.87, 1.02, 1.125, -0.95, 1.05, 0.03, 0.03, 18); body.add(plate([[-0.98, 0.1], [-0.96, 0.6], [-0.55, 1.05], [0, 1.17], [0.5, 1.06], [0.92, 0.66], [1.0, 0.3], [0.5, 0.05]], 0.05), C.body, [0.55, 0, 0]);
    body.box(0.26, 0.05, 0.5, C.dark, [0.72, 1.195, -0.05], null, { b: 0.02 });
  }));
  body.sym(() => { tail(body, 0.74, 1.7, 1.0); });
  body.box(1.1, 0.5, 0.12, C.body, [0, 1.5, 0.34], [-0.1, 0, 0], { b: 0.04 }); body.box(0.5, 0.24, 0.04, C.dark, [0, 1.52, 0.41], [-0.1, 0, 0]);
  // front fenders ride on the knuckles
  const wheels = rowCropWheels(rig, ch, W, { xr: 1.0, xf: 0.97, wb, fender: (k) => fenderArc(k, M.black, -0.24, 0.16, 0.87, -0.35, 1.0, 0.03, 0.04, 12) });
  return { body, wheels, exhaust: [0.58, 3.18, -1.52], pivotY: 0.9 };
}
function rowCropWheels(rig, ch, W, { xr, xf, wb, fender }) {
  const wheels = [];
  for (const s of [1, -1]) {
    const r = rig.bone('wr' + s, null, [s * xr, W.rear.R - 0.02, 0]); r.within([0, 0, 0], [0, s > 0 ? 0 : PI, 0], () => addWheel(r, W.rear)); wheels.push({ o: r.obj, R: W.rear.R, x: s * xr, z: 0 });
    const k = rig.bone('k' + s, null, [s * xf, W.front.R - 0.015, -wb]); k.box(0.2, 0.4, 0.24, M.chassis, [-s * 0.26, 0.02, 0], null, { b: 0.04 }); k.cyl(0.15, 0.2, M.chassis, [-s * 0.18, 0, 0], null, 14);
    if (fender) { k.within([0, 0, 0], null, () => { if (s < 0) { const keep = k.pre; k.pre = keep.clone().multiply(new THREE.Matrix4().makeScale(-1, 1, 1)); fender(k); k.pre = keep; } else fender(k); }); k.bar([-s * 0.2, 0.2, 0.05], [-s * 0.2, W.front.R + 0.1, 0.1], [0.05, 0.05], M.black); }
    const f = rig.bone('wf' + s, k, [0, 0, 0]); f.within([0, 0, 0], [0, s > 0 ? 0 : PI, 0], () => addWheel(f, W.front)); wheels.push({ o: f.obj, R: W.front.R, x: s * xf, z: -wb, k: k.obj });
  }
  return wheels;
}

// ---- BLUEBELL: small, round, upright ----
function bluebell(rig, def, C) {
  const W = { rear: { R: 0.86, w: 0.5, rim: 0.46, lugs: 19, lugH: 0.048, rimMat: C.rim, dish: 0.12, seg: 38, nuts: 8, windows: 6 }, front: { R: 0.56, w: 0.36, rim: 0.28, lugs: 17, lugH: 0.036, rimMat: C.rim, dish: 0.03, seg: 32, hub: 0.09, nuts: 6, windows: 6 } }, wb = def.wheelbase;
  const cream = mat('#f3f1e6', 0.34, 0, 0.3), ch = rig.bone('chassis'), body = rig.bone('body', null, [0, 0.8, -1.1], true);
  ch.box(0.5, 0.5, 2.0, M.chassis, [0, 0.82, -0.75], null, { b: 0.09 }); ch.bar([-0.62, 0.86, 0], [0.62, 0.86, 0], 0.13, M.chassis, { seg: 14 }); ch.box(0.34, 0.26, 1.4, M.chassis, [0, 0.66, -2.2], null, { b: 0.05 }); ch.bar([-0.6, 0.54, -wb], [0.6, 0.54, -wb], [0.14, 0.14], C.dark);
  rearHitch(ch, C, { zb: 0.32, zh: def.rearAxleToHitch, y: 0.92, w: 0.4 });
  ch.sym(() => { ch.box(0.26, 0.3, 0.7, C.dark, [0.44, 0.66, -1.3], null, { b: 0.09 }); for (let i = 0; i < 2; i++) ch.box(0.28, 0.035, 0.34, M.iron, [0.66, 0.42 + i * 0.27, -1.02]); });
  // bull-nosed hood with a soft crown and a chrome-ringed face
  const H = (z, w, y0, y1, r, rb = 0.1) => rring(w, y0, y1, r, rb, z, 'xy', 6);
  body.add(loft([H(-1.16, 0.4, 0.98, 1.74, 0.3), H(-1.9, 0.4, 0.96, 1.72, 0.32), H(-2.6, 0.385, 0.93, 1.66, 0.33), H(-2.98, 0.35, 0.92, 1.58, 0.32, 0.13), H(-3.16, 0.28, 0.98, 1.46, 0.23, 0.16), H(-3.22, 0.18, 1.06, 1.34, 0.13, 0.12)], { crease: 1.2 }), C.body);
  body.add(loft([rring(0.27, 0.84, 1.24, 0.17, 0.09, -3.2, 'xy', 5), rring(0.29, 0.82, 1.26, 0.18, 0.1, -3.1, 'xy', 5), rring(0.29, 0.82, 1.26, 0.18, 0.1, -2.7, 'xy', 5)], { crease: 0.8 }), cream);
  body.add(loft([rring(0.21, 0.89, 1.19, 0.13, 0.06, -3.215, 'xy', 5), rring(0.21, 0.89, 1.19, 0.13, 0.06, -3.1, 'xy', 5)], { crease: 0.7 }), M.black); for (let i = -3; i <= 3; i++) body.box(0.018, 0.26, 0.02, M.chrome, [i * 0.052, 1.03, -3.22]);
  body.sym(() => {
    body.add(lathe([[0, 0], [0, 0.1], [0.05, 0.118], [0.2, 0.1], [0.24, 0.05], [0.25, 0]], 18, { crease: 0.7 }), C.body, [0.33, 1.38, -3.12], [0, -PI / 2, 0]); body.cyl(0.118, 0.03, M.chrome, [0.33, 1.38, -3.13], [0, PI / 2, 0], 18); body.cyl(0.095, 0.03, M.head, [0.33, 1.38, -3.145], [0, PI / 2, 0], 16);
    louvres(body, 0.397, 1.24, -1.75, -2.6, 7, 0.2); body.box(0.02, 0.05, 1.75, cream, [0.4, 1.42, -2.08], [0.0, 0, 0], { b: 0.008 });
  });
  for (let i = -1; i <= 1; i++) ch.box(0.13, 0.28, 0.22, C.dark, [i * 0.14, 0.66, -3.24], null, { b: 0.05 }); ch.box(0.32, 0.1, 0.5, M.iron, [0, 0.66, -2.95]);
  // tall upright cab
  body.box(1.16, 0.26, 1.4, C.dark, [0, 1.13, -0.46], null, { b: 0.08 });
  cab(body, C, { z0: -1.16, z1: 0.18, y0: 1.24, y1: 2.6, wb: 0.6, wt: 0.62, rf: 0.02, rr: -0.02, mid: 0.6, shirt: mat('#e9c04a', 0.9, 0, 0), hat: mat('#d9c08a', 0.9, 0, 0) });
  roof(body, cream, C.dark, { z0: -1.36, z1: 0.36, w: 0.75, y: 2.61, h: 0.3, r: 0.3 });
  for (const x of [-0.46, 0.46]) spot(body, x, 2.57, 0.3); for (const x of [-0.46, 0.46]) spot(body, x, 2.57, -1.32, -1); beacon(body, 0.4, 2.85, 0.02); mirror(body, C, 0.62, 2.4, -1.1, 0.34);
  body.bar([0.26, 1.66, -1.9], [0.26, 2.2, -1.9], 0.055, M.black, { seg: 12 }); body.bar([0.26, 2.16, -1.9], [0.26, 2.6, -1.9], 0.035, M.chrome, { seg: 10 }); body.box(0.09, 0.012, 0.09, M.chrome, [0.26, 2.63, -1.88], [0.5, 0, 0]);
  body.within([0, 0.86, 0], null, () => body.sym(() => { fenderArc(body, C.body, 0.46, 1.05, 0.95, -1.35, 1.12, 0.05, 0.13, 22); body.add(plate([[-0.93, 0.02], [-0.86, 0.45], [-0.5, 0.84], [0, 0.98], [0.5, 0.84], [0.83, 0.48], [0.8, 0.2], [0.4, -0.05]], 0.05), C.body, [0.5, 0, 0]); }));
  body.sym(() => { body.add(lathe([[0, 0], [0, 0.07], [0.05, 0.06], [0.07, 0]], 12), M.red, [0.8, 1.36, 0.89], [0, -PI / 2, 0]); body.cyl(0.085, 0.05, M.chrome, [0.8, 1.36, 0.875], [0, PI / 2, 0], 14); });
  body.box(0.86, 0.36, 0.1, C.body, [0, 1.3, 0.28], null, { b: 0.05 });
  const wheels = rowCropWheels(rig, ch, W, { xr: 0.8, xf: 0.74, wb, fender: (k) => fenderArc(k, C.body, -0.17, 0.2, 0.63, -0.7, 1.15, 0.03, 0.06, 12) });
  return { body, wheels, exhaust: [0.26, 2.68, -1.86], pivotY: 0.7 };
}

// ---- GOLIATH: articulated, eight wheels ----
function goliath(rig, def, C) {
  const W = { R: 1.04, w: 0.62, rim: 0.56, lugs: 20, rimMat: C.rim, dish: 0.12, seg: 40, hubMat: C.body, hub: 0.17 }, wb = def.wheelbase, pz = -wb / 2;
  const rear = rig.bone('chassis'), front = rig.bone('front', null, [0, 0, pz], true), bodyR = rig.bone('bodyR', null, [0, 1.0, -0.4], true), body = rig.bone('body', front, [0, 1.1, -3.6], true);
  const X = [0.86, 1.58];
  // frames
  for (const [f, z] of [[rear, 0], [front, -wb]]) { f.bar([-1.7, 1.02, z], [1.7, 1.02, z], 0.19, M.chassis, { seg: 14 }); f.sym(() => f.cyl(0.3, 0.3, M.chassis, [0.4, 1.02, z], null, 18)); f.box(0.62, 0.52, 1.5, M.chassis, [0, 1.0, z], null, { b: 0.08 }); }
  rear.sym(() => rear.box(0.12, 0.42, 2.2, C.dark, [0.4, 1.02, -0.62], null, { b: 0.03 })); front.sym(() => front.box(0.12, 0.42, 3.4, C.dark, [0.42, 1.02, -3.75], null, { b: 0.03 }));
  // articulation joint: stacked clevises, oscillation tube, steering rams
  rear.box(0.5, 0.1, 0.75, C.dark, [0, 1.3, pz + 0.24], null, { b: 0.03 }); rear.box(0.5, 0.1, 0.75, C.dark, [0, 0.72, pz + 0.24], null, { b: 0.03 }); front.box(0.44, 0.1, 0.7, M.iron, [0, 1.18, pz - 0.22], null, { b: 0.03 }); front.box(0.44, 0.1, 0.7, M.iron, [0, 0.84, pz - 0.22], null, { b: 0.03 }); rear.cyl(0.11, 0.78, M.steel, [0, 1.0, pz], [0, 0, PI / 2], 14);
  for (const s of [1, -1]) rig.ram(rear, [s * 0.52, 1.0, -1.0], front, [s * 0.52, 1.0, -0.72 + 0], 0.95, 0.06, M.black);
  rearHitch(rear, C, { zb: 0.72, zh: def.rearAxleToHitch, y: 1.1, w: 0.56 });
  // rear deck: twin tanks, tread plate, slab fenders
  bodyR.box(1.0, 0.42, 1.9, C.body, [0, 1.52, -0.32], null, { b: 0.06 }); bodyR.box(0.86, 0.05, 1.7, M.iron, [0, 1.75, -0.32]); for (let i = 0; i < 6; i++) bodyR.box(0.8, 0.02, 0.05, M.chassis, [0, 1.78, -1.0 + i * 0.27]);
  bodyR.add(lathe([[-0.52, 0], [-0.52, 0.24], [-0.48, 0.28], [0.48, 0.28], [0.52, 0.24], [0.52, 0]], 22, { crease: 0.6 }), C.dark, [0, 2.02, -0.82]); bodyR.cyl(0.07, 0.07, M.chrome, [0.3, 2.31, -0.82], [0, 0, PI / 2]); bodyR.sym(() => bodyR.box(0.06, 0.6, 0.08, M.chassis, [0.4, 2.02, -0.82]));
  bodyR.sym(() => {
    bodyR.box(1.36, 0.06, 1.5, C.body, [1.2, 2.2, 0.02], null, { b: 0.025 }); bodyR.box(1.36, 0.34, 0.06, C.body, [1.2, 2.05, 0.88], [-0.42, 0, 0], { b: 0.02 }); bodyR.box(1.36, 0.36, 0.06, C.body, [1.2, 2.04, -0.84], [0.45, 0, 0], { b: 0.02 }); bodyR.box(0.08, 0.6, 1.2, C.dark, [0.54, 1.9, 0], null, { b: 0.02 });
    bodyR.box(1.2, 0.02, 0.14, M.black, [1.2, 2.235, 0.5]); bodyR.box(1.2, 0.02, 0.14, M.black, [1.2, 2.235, -0.42]);
    tail(bodyR, 1.62, 2.06, 0.94, 1.3); bodyR.box(0.2, 0.2, 0.02, M.redRef, [0.7, 1.55, 0.7]);
  });
  bodyR.box(1.0, 0.42, 0.08, C.body, [0, 1.56, 0.66], null, { b: 0.03 }); bodyR.box(0.74, 0.12, 0.03, M.black, [0, 1.62, 0.71]);
  // long square-shouldered hood
  const H = (z, w, y0, y1, r) => rring(w, y0, y1, r, 0.04, z, 'xy', 3);
  body.add(loft([H(-3.1, 0.56, 1.3, 2.5, 0.12), H(-4.3, 0.56, 1.28, 2.44, 0.12), H(-5.3, 0.54, 1.26, 2.34, 0.13), H(-5.72, 0.52, 1.24, 2.24, 0.14), H(-5.84, 0.47, 1.26, 2.12, 0.1)], { crease: 0.7 }), C.body);
  body.box(0.66, 0.05, 2.3, M.black, [0, 2.44, -4.4], [-0.062, 0, 0], { b: 0.02 }); for (let i = 0; i < 8; i++) body.box(0.56, 0.03, 0.1, M.gloss, [0, 2.505 - i * 0.0155, -3.6 - i * 0.25], [-0.062, 0, 0]);
  body.box(0.86, 0.72, 0.08, M.black, [0, 1.72, -5.83], null, { b: 0.03 }); for (let i = 0; i < 7; i++) body.box(0.78, 0.03, 0.05, M.iron, [0, 1.45 + i * 0.09, -5.875]); body.box(0.94, 0.08, 0.07, C.body, [0, 2.12, -5.85], null, { b: 0.02 });
  body.sym(() => { body.box(0.22, 0.14, 0.05, M.head, [0.3, 2.02, -5.89], null, { b: 0.02 }); body.box(0.02, 0.16, 2.2, M.black, [0.562, 2.2, -4.4], [-0.045, 0, 0]); louvres(body, 0.555, 1.75, -3.5, -5.2, 10, 0.42); });
  front.box(1.2, 0.5, 0.3, C.dark, [0, 1.0, -5.78], null, { b: 0.06 }); front.box(1.0, 0.16, 0.1, C.body, [0, 1.06, -5.92], null, { b: 0.03 });
  // front fenders, catwalk, ladder
  body.sym(() => { body.box(1.3, 0.06, 1.7, C.body, [1.2, 2.2, -3.94], null, { b: 0.025 }); body.box(1.3, 0.34, 0.06, C.body, [1.2, 2.05, -4.86], [0.42, 0, 0], { b: 0.02 }); body.box(1.2, 0.02, 0.14, M.black, [1.2, 2.235, -4.5]);
    for (let i = 0; i < 4; i++) body.box(0.4, 0.035, 0.2, M.iron, [1.3, 0.75 + i * 0.36, -2.8 + i * 0.03]); body.bar([1.5, 0.7, -2.75], [1.5, 2.15, -2.72], [0.035, 0.05], M.black); body.bar([1.1, 0.7, -2.75], [1.1, 2.15, -2.72], [0.035, 0.05], M.black);
    body.hose([[1.78, 2.22, -3.2], [1.78, 2.95, -3.2], [1.78, 3.0, -3.3], [1.78, 3.0, -4.3], [1.78, 2.95, -4.45], [1.78, 2.22, -4.45]], 0.022, M.amberRef, 16); });
  // big square cab
  body.box(1.6, 0.36, 1.7, C.dark, [0, 1.95, -2.75], null, { b: 0.05 });
  cab(body, C, { z0: -3.45, z1: -1.86, y0: 2.12, y1: 3.55, wb: 0.86, wt: 0.88, rf: 0.18, rr: -0.02, mid: 0.5, pr: 0.05, shirt: mat('#4a5a3a', 0.9, 0, 0), hat: mat('#26282b', 0.9, 0, 0) });
  roof(body, C.body, M.black, { z0: -3.6, z1: -1.62, w: 1.02, y: 3.56, h: 0.24, r: 0.14 }); body.box(1.3, 0.1, 1.1, M.black, [0, 3.79, -2.55], null, { b: 0.04 }); body.box(0.7, 0.06, 0.6, C.dark, [0, 3.85, -2.55], null, { b: 0.02 });
  for (const x of [-0.8, -0.5, 0.5, 0.8]) { spot(body, x, 3.52, -1.68); spot(body, x, 3.52, -3.56, -1); } beacon(body, -0.8, 3.78, -1.85); beacon(body, 0.8, 3.78, -1.85); mirror(body, C, 0.92, 3.3, -3.3, 0.5);
  for (const s of [1, -1]) exhaust(body, s * 0.74, -3.66, 2.25, 3.95, 0.085);
  const wheels = []; for (const [par, z] of [[rear, 0], [front, -wb]]) for (const s of [1, -1]) {
    const o = rig.bone('w', par === front ? front : null, [0, W.R - 0.02, z], par === front); const pre = o.pre; o.pre = new THREE.Matrix4(); // geometry local to the axle
    o.within([0, 0, 0], [0, s > 0 ? 0 : PI, 0], () => { addWheel(o, { ...W, dish: 0.26, inner: false, hub: 0.1 }, X[0]); addWheel(o, W, X[1]); o.cyl(0.22, 0.2, C.dark, [(X[0] + X[1]) / 2, 0, 0], null, 16); }); void pre;
    wheels.push({ o: o.obj, R: W.R, x: s * 1.22, z });
  }
  return { body, bodyR, front, wheels, exhaust: [0.74, 4.0, -3.5], exhaust2: [-0.74, 4.0, -3.5], exhaustFront: true, pivotY: 1.0 };
}

// ---- RUSTLER: twin rubber tracks ----
function rustler(rig, def, C) {
  const ch = rig.bone('chassis'), body = rig.bone('body', null, [0, 1.0, -1.5], true), xT = 1.14, bw = 0.66, cream = C.accent;
  const path = new BeltPath(0, 0.93, 0.84, -def.wheelbase, 0.69, 0.6), P = {}, belt = [];
  // belt skin
  const N = 72, prof = [[-bw / 2, 0], [-bw / 2, 0.035], [bw / 2, 0.035], [bw / 2, 0]];
  for (let i = 0; i < N; i++) { path.at_(i / N * path.len, P); const ny = Math.cos(P.a), nz = Math.sin(P.a); belt.push(prof.map(([x, r]) => [x, P.y + ny * r, P.z + nz * r])); }
  const beltShape = loft(belt, { loop: true, crease: 0.6 });
  ch.box(0.7, 0.66, 3.3, M.chassis, [0, 1.0, -1.35], null, { b: 0.08 }); ch.bar([-0.95, 0.93, 0], [0.95, 0.93, 0], 0.2, M.chassis, { seg: 14 }); ch.box(1.7, 0.26, 0.4, M.chassis, [0, 0.82, -2.0], null, { b: 0.05 });
  rearHitch(ch, C, { zb: 0.6, zh: def.rearAxleToHitch, y: 1.06, w: 0.5 });
  const wheels = [];
  ch.sym(() => {
    ch.add(beltShape, M.rubber, [xT, 0, 0]);
    ch.box(0.2, 0.3, 2.1, C.dark, [xT, 0.56, -1.5], null, { b: 0.06 }); ch.box(0.24, 0.16, 1.2, M.chassis, [xT, 0.78, -1.5], null, { b: 0.05 }); ch.box(0.3, 0.1, 0.5, C.body, [xT + 0.02, 0.76, -1.5], null, { b: 0.03 });
  });
  for (const s of [1, -1]) {
    const w = (z, y, R, big) => { const b = rig.bone('tw', null, [s * xT, y, z]); b.within([0, 0, 0], [0, s > 0 ? 0 : PI, 0], () => {
      if (big) { b.add(lathe([[-0.27, R - 0.09], [-0.27, R - 0.01], [0.27, R - 0.01], [0.27, R - 0.09]], 32, { closed: true }), M.black); b.add(lathe([[0.02, 0], [0.02, R - 0.1], [0.16, R - 0.09], [0.2, R - 0.14], [0.12, R * 0.62], [0.16, R * 0.3], [0.2, 0]], 28, { crease: 0.5 }), C.dark);
        for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2, r = R * 0.74; b.box(0.06, R * 0.24, R * 0.2, M.gloss, [0.165, r * Math.cos(a), r * Math.sin(a)], [a, 0, 0], { b: 0.02 }); } b.cyl(R * 0.26, 0.2, C.body, [0.2, 0, 0], null, 18); for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2; b.cyl(0.022, 0.05, M.steel, [0.3, R * 0.19 * Math.cos(a), R * 0.19 * Math.sin(a)], null, 6); } }
      else { b.add(lathe([[0.03, 0], [0.03, R], [0.25, R], [0.27, R - 0.03], [0.24, R * 0.6], [0.26, 0]], 18, { crease: 0.5 }), M.black); b.add(lathe([[-0.25, 0], [-0.25, R], [-0.03, R], [-0.03, 0]], 18), M.black); b.cyl(R * 0.4, 0.05, C.dark, [0.27, 0, 0], null, 12); for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; b.box(0.02, R * 0.2, R * 0.16, M.steel, [0.265, R * 0.66 * Math.cos(a), R * 0.66 * Math.sin(a)], [a, 0, 0]); } }
    }); wheels.push({ o: b.obj, R, x: s * xT, z }); };
    w(0, 0.93, 0.84, true); w(-3.0, 0.69, 0.6, true); for (const z of [-0.95, -1.5, -2.05]) w(z, 0.33, 0.235, false); 
  }
  // aggressive wedge hood, black mask, cream blade stripes
  const H = (z, w, y0, y1, r) => rring(w, y0, y1, r, 0.03, z, 'xy', 2);
  body.add(loft([H(-1.75, 0.5, 1.4, 2.32, 0.1), H(-2.7, 0.5, 1.36, 2.2, 0.11), H(-3.6, 0.46, 1.28, 2.0, 0.12), H(-4.05, 0.41, 1.2, 1.82, 0.13), H(-4.24, 0.33, 1.14, 1.6, 0.1)], { crease: 0.55 }), C.body);
  body.add(loft([[[-0.3, 2.34, -1.8], [0.3, 2.34, -1.8], [0.34, 2.3, -1.8], [-0.34, 2.3, -1.8]], [[-0.24, 2.225, -2.7], [0.24, 2.225, -2.7], [0.28, 2.17, -2.7], [-0.28, 2.17, -2.7]], [[-0.12, 2.02, -3.65], [0.12, 2.02, -3.65], [0.15, 1.97, -3.65], [-0.15, 1.97, -3.65]]], { crease: 0.4 }), M.gloss);
  body.box(0.8, 0.66, 2.3, M.black, [0, 1.16, -3.0], null, { b: 0.06 }); body.add(loft([rring(0.34, 0.84, 1.5, 0.1, 0.06, -4.27, 'xy', 2), rring(0.39, 0.82, 1.56, 0.1, 0.06, -4.1, 'xy', 2), rring(0.4, 0.82, 1.6, 0.1, 0.06, -3.6, 'xy', 2)], { crease: 0.6 }), M.black); for (let i = 0; i < 5; i++) body.box(0.56, 0.022, 0.03, C.body, [0, 0.95 + i * 0.1, -4.275]);
  body.sym(() => { body.add(plate([[-1.85, 2.1], [-3.95, 1.68], [-3.6, 1.62], [-1.85, 1.92]], 0.02, 0.004), cream, [0.498, 0, 0], [0, -0.03, 0]); louvres(body, 0.487, 1.62, -2.2, -3.4, 7, 0.3); body.box(0.24, 0.07, 0.06, M.head, [0.21, 1.6, -4.2], [-0.6, 0.35, -0.2], { b: 0.02 }); body.box(0.14, 0.06, 0.05, M.head, [0.24, 1.38, -4.26], [0, 0.25, 0], { b: 0.015 }); });
  ch.box(0.86, 0.3, 0.26, C.dark, [0, 0.74, -4.2], null, { b: 0.06 });
  // cab: wide, raked, with a flat two-tone roof
  body.box(1.5, 0.34, 1.9, C.dark, [0, 1.6, -0.86], null, { b: 0.05 });
  cab(body, C, { z0: -1.78, z1: 0.08, y0: 1.75, y1: 3.12, wb: 0.76, wt: 0.84, rf: 0.3, rr: -0.12, mid: 0.52, shirt: mat('#3a4d63', 0.9, 0, 0), hat: C.accent });
  roof(body, C.body, M.black, { z0: -1.7, z1: 0.2, w: 0.96, y: 3.13, h: 0.2, r: 0.12 }); body.sym(() => body.box(0.13, 0.05, 1.7, cream, [0.74, 3.31, -0.75], [0, 0, -0.1], { b: 0.02 })); body.box(0.9, 0.08, 0.7, M.black, [0, 3.34, -0.5], null, { b: 0.03 });
  body.box(1.7, 0.07, 0.16, M.black, [0, 3.18, 0.24], null, { b: 0.03 }); for (const x of [-0.72, -0.44, 0.44, 0.72]) spot(body, x, 3.09, 0.16); for (const x of [-0.7, -0.35, 0.35, 0.7]) spot(body, x, 3.12, -1.68, -1); beacon(body, 0.7, 3.33, 0.02); mirror(body, C, 0.86, 2.95, -1.5, 0.52);
  exhaust(body, 0.68, -1.98, 1.7, 3.35, 0.075); body.bar([-0.66, 1.7, -1.98], [-0.66, 2.7, -1.98], 0.1, M.black, { seg: 12 });
  // track guards
  body.sym(() => {
    body.box(0.74, 0.05, 1.5, C.body, [xT, 1.93, -0.2], null, { b: 0.02 }); body.box(0.74, 0.05, 0.62, C.body, [xT, 1.79, 0.76], [0.5, 0, 0], { b: 0.02 }); body.box(0.74, 0.05, 0.8, C.body, [xT, 1.78, -1.28], [-0.4, 0, 0], { b: 0.02 }); body.box(0.05, 0.5, 2.0, C.dark, [xT - 0.36, 1.7, -0.2], null, { b: 0.02 });
    body.box(0.5, 0.02, 1.2, M.black, [xT, 1.96, -0.2]); tail(body, xT + 0.1, 1.62, 1.08, 1.2); for (let i = 0; i < 3; i++) body.box(0.42, 0.035, 0.2, M.iron, [xT + 0.1, 1.0 + i * 0.28, -1.72 + i * 0.06]);
  });
  body.box(1.3, 0.44, 0.1, C.body, [0, 1.62, 0.34], [-0.08, 0, 0], { b: 0.03 }); body.box(0.66, 0.18, 0.03, M.black, [0, 1.64, 0.4], [-0.08, 0, 0]);
  return { body, wheels, exhaust: [0.68, 3.42, -1.82], pivotY: 0.9, track: { path, x: xT, bw } };
}

const BUILD = { verdant, bluebell, goliath, rustler };
const _o = new THREE.Object3D(), _P = {};
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), num = (v) => (Number.isFinite(v) ? v : 0);

export function createTractorModel(def) {
  const rig = new Rig('tractor-' + def.id), C = palette(def), B = (BUILD[def.id] ?? verdant)(rig, def, C); rig.build();
  let lugs = null, lugMat = null;
  if (B.track) { // tread bars: instanced, marched along the belt path each frame
    const { path, bw } = B.track, n = Math.round(path.len / 0.17), shape = new Rig('lug'), p = shape.bone('b');
    for (const s of [1, -1]) p.box(bw * 0.52, 0.055, 0.062, M.tread, [s * bw * 0.235, 0.03, s > 0 ? 0 : 0.03], [0, s * 0.32, 0], { b: 0.012 });
    p.box(0.07, 0.09, 0.07, M.tread, [0, -0.07, 0], null, { b: 0.015 }); shape.build(); const g = shape.meshes[0].geometry; g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight');
    lugMat = makeMachineMaterial(rig.lamps); lugs = new THREE.InstancedMesh(g, lugMat, n * 2); lugs.castShadow = lugs.receiveShadow = true; lugs.frustumCulled = false; lugs.instanceMatrix.setUsage(THREE.DynamicDrawUsage); rig.group.add(lugs); rig.tris += g.index.count / 3 * n * 2; B.lugN = n; shape.material.dispose();
  }
  const base = B.body.obj.position.clone(), baseR = B.bodyR?.obj.position.clone(), roll = B.wheels.map((_, i) => i * 0.7), trackS = [0, 0], arm = Math.max(...B.wheels.map((w) => Math.abs(w.x)));
  let px = NaN, pz = 0, pyaw = 0, t = 0, brake = 0, vPrev = 0, sag = 0, sagV = 0, jp = 0, jpV = 0, jr = 0, jrV = 0, work = 0;
  const exLocal = new THREE.Vector3(...B.exhaust);
  function placeLugs() {
    const { path, x } = B.track, n = B.lugN, pitch = path.len / n;
    for (let sd = 0; sd < 2; sd++) for (let i = 0; i < n; i++) { path.at_(i * pitch + trackS[sd], _P); const h = 0.035; _o.position.set(sd ? -x : x, _P.y + Math.cos(_P.a) * h, _P.z + Math.sin(_P.a) * h); _o.rotation.set(_P.a, 0, 0); _o.updateMatrix(); lugs.setMatrixAt(sd * n + i, _o.matrix); }
    lugs.instanceMatrix.needsUpdate = true;
  }
  const api = {
    group: rig.group, rig, drawCalls: rig.meshes.length + (lugs ? 1 : 0), tris: rig.tris,
    // World position of the exhaust tip, for emitExhaust
    exhaustPoint(out) { rig.group.updateWorldMatrix(true, false); rig.toGroup(B.body.obj, _ex.copy(exLocal).sub(exBase), out); return out.applyMatrix4(rig.group.matrixWorld); },
    /** Knock the sprung body: down = squat speed (m/s, negative = pops up), pitchV (+ nose up) and rollV (+ leans right) in rad/s. */
    jolt(down, pitchV = 0, rollV = 0) { sagV -= down; jpV += pitchV; jrV -= rollV; },
    update(st, dt) {
      const x = num(st.x), z = num(st.z), yaw = num(st.yaw), v = num(st.v), rpm = num(st.rpm), load = num(st.load); t += dt;
      // roll distance from the pose itself, so timelapse and replay stay in step; ignore teleports
      let ds = 0, dyaw = 0; if (px === px) { ds = -(Math.sin(yaw) * (x - px) + Math.cos(yaw) * (z - pz)); dyaw = Math.atan2(Math.sin(yaw - pyaw), Math.cos(yaw - pyaw)); if (Math.hypot(x - px, z - pz) > 15) ds = dyaw = 0; } px = x; pz = z; pyaw = yaw;
      const slip = 1 / (1 - clamp(num(st.slip), 0, 0.5) * 0.8), steer = num(st.steer), artic = num(st.artic);
      for (let i = 0; i < B.wheels.length; i++) { const w = B.wheels[i]; let d = ds + dyaw * w.x; if (w.k) d /= Math.max(0.6, Math.cos(steer)); else if (st.loose && st.hand && !B.front) d *= 0.12; roll[i] = (roll[i] - d * slip / w.R) % (PI * 2); w.o.rotation.x = roll[i]; }
      if (lugs) { trackS[0] -= (ds + dyaw * B.track.x) * slip; trackS[1] -= (ds - dyaw * B.track.x) * slip; placeLugs(); }
      // Ackermann front wheels
      if (Math.abs(steer) > 1e-4) { const R = def.wheelbase / Math.tan(steer); for (const w of B.wheels) if (w.k) w.k.rotation.y = -Math.atan(def.wheelbase / (R - w.x)); } else for (const w of B.wheels) if (w.k) w.k.rotation.y = 0;
      if (B.front) { B.front.obj.rotation.y = -artic; rig.updateRams(); }
      // sprung body: sim attitude plus a soft seat-spring sag under load and engine shake
      const shake = 0.25 + rpm * 0.75, k = 1 + load * 0.8, sagT = -0.012 * load; const h = Math.min(dt, 0.033); sagV += ((sagT - sag) * 160 - sagV * 12) * h; sag += sagV * h; sag = Math.max(-0.1, sag); jpV += (-130 * jp - 9 * jpV) * h; jp += jpV * h; jrV += (-110 * jr - 7 * jrV) * h; jr += jrV * h;
      const sx = Math.sin(t * 71.3) * 0.0011 * k * shake, sy = Math.sin(t * 83.1 + 1) * 0.0016 * k * shake + sag, sr = Math.sin(t * 59.7 + 2) * 0.0013 * k * shake, pitch = clamp(num(st.pitch) + jp, -0.2, 0.2), rollA = -clamp(num(st.roll) * (1 + 1.3 * Math.abs(num(st.slide))), -0.2, 0.2) + jr;
      B.body.obj.position.set(base.x + sx, base.y + sy, base.z); B.body.obj.rotation.set(pitch, 0, rollA + sr);
      if (B.bodyR) { B.bodyR.obj.position.set(baseR.x, baseR.y + sy * 0.6, baseR.z); B.bodyR.obj.rotation.set(pitch * 0.5, 0, rollA * 0.8 + sr * 0.5); }
      // lamps
      if (dt > 0) { const a = (v - vPrev) / Math.max(dt, 1e-3); vPrev = v; const on = (st.brake > 0.05) || (Math.abs(v) > 0.3 && a * Math.sign(v) < -2.2) ? 1 : 0; brake += (on - brake) * Math.min(1, dt * 14); work += (clamp(load * 2, 0, 1) - work) * Math.min(1, dt * 3); }
      const f = (t * 1.5) % 1; rig.lamps.set(0.12 + brake * 2.6, 0.25 + work * 0.9, 0.25 + 2.4 * Math.max(0, 1 - Math.abs(f - 0.2) * 9) + 1.6 * Math.max(0, 1 - Math.abs(f - 0.42) * 10), 0.7);
    },
    dispose() { if (lugs) { lugs.geometry.dispose(); lugMat.dispose(); lugs.dispose(); } rig.dispose(); },
  };
  const _ex = new THREE.Vector3(), exBase = new THREE.Vector3(); { let o = B.body.obj; while (o !== rig.group) { exBase.add(o.position); o = o.parent; } }
  api.update({ rpm: 0.2 }, 0); px = NaN; return api;
}
