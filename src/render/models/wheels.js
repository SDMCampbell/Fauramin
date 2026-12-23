import { loft, lathe, cylX, box, M } from './build.js';
const PI = Math.PI;

// Agricultural tyre + rim, axis along x, outer face towards +x. o: { R, w, rim (radius), lugs, rimMat, disc: rim dish depth, front }
export function addWheel(p, o, x0 = 0) {
  const { R, w, rim, lugs = 21, lugH = 0.055, rimMat, dish = 0.1, seg = 40, hub = 0.13, nuts = 10, inner = true } = o, h = w / 2, Rc = R - lugH;
  const side = Rc - rim;
  // carcass
  p.add(lathe([[-h * 0.74, rim - 0.03], [-h * 0.8, rim + side * 0.1], [-h * 0.99, rim + side * 0.42], [-h * 0.98, rim + side * 0.68], [-h * 0.84, Rc - 0.022], [-h * 0.4, Rc - 0.002], [0, Rc + 0.004], [h * 0.4, Rc - 0.002], [h * 0.84, Rc - 0.022], [h * 0.98, rim + side * 0.68], [h * 0.99, rim + side * 0.42], [h * 0.8, rim + side * 0.1], [h * 0.74, rim - 0.03]], seg, { crease: 0.9 }), M.rubber, [x0, 0, 0]);
  // chevron lugs: bar from the centre line to the shoulder, wrapping onto the sidewall
  const sweepA = h * 1.05 / R, half = Math.min(0.036 * R / 1.02, PI * R / lugs * 0.24) / R;
  const st = [[-0.02, Rc - 0.01, R - 0.004, 0, 0.9], [h * 0.45, Rc - 0.012, R, 0.5, 1], [h * 0.93, Rc - 0.04, R - 0.014, 1, 1.15], [h * 1.02, rim + side * 0.72, rim + side * 0.8, 1.08, 1.0]];
  for (const s of [1, -1]) for (let k = 0; k < lugs; k++) {
    const a = (k + (s > 0 ? 0 : 0.5)) / lugs * PI * 2;
    p.add(loft(st.map(([x, r0, r1, t, f], i) => { const c = a + t * sweepA, d = half * f, q = i === 3 ? 0.03 : 0; const P = (ang, r, xx) => [xx * s + x0, r * Math.cos(ang), r * Math.sin(ang)]; return [P(c - d * 1.25, r0, x), P(c - d * 0.8, r1, x + q), P(c + d * 0.8, r1, x + q), P(c + d * 1.25, r0, x)]; }), { crease: 0.5 }), M.tread);
  }
  // rim: flange, barrel, dished disc
  const d = dish, f = h * 0.74;
  p.add(lathe([[f - d - 0.07, rim - 0.075], [f - d - 0.07, rim - 0.02], [f, rim + 0.02], [f + 0.02, rim + 0.035], [f + 0.05, rim + 0.03], [f + 0.05, rim - 0.01], [f + 0.02, rim - 0.055]], 32, { closed: true, crease: 0.6 }), rimMat, [x0, 0, 0]);
  p.add(lathe([[-f - 0.045, rim - 0.02], [-f - 0.045, rim + 0.03], [-f, rim + 0.02], [-f + 0.1, rim - 0.02], [-f + 0.1, rim - 0.06]], 28, { closed: true, crease: 0.6 }), rimMat, [x0, 0, 0]);
  p.add(lathe([[-f + 0.06, 0], [-f + 0.06, rim - 0.03], [-f + 0.1, rim - 0.03], [-f + 0.1, 0]], 24, { crease: 0.5 }), M.chassis, [x0, 0, 0]);
  p.add(lathe([[f - d - 0.12, 0], [f - d - 0.12, rim * 0.96], [f - d - 0.05, rim - 0.05], [f - d - 0.03, rim * 0.78], [f - d + 0.05, rim * 0.6], [f - d + 0.06, rim * 0.42], [f - d + 0.02, hub * 1.25], [f - d + 0.02, 0]], 28, { crease: 0.5 }), rimMat, [x0, 0, 0]);
  // wheel windows (dark ovals), nuts, hub
  const nW = o.windows ?? 8; for (let k = 0; k < nW; k++) { const a = (k + 0.5) / nW * PI * 2, r = rim * 0.79; p.add(box(0.03, rim * 0.13, rim * 0.24, { b: 0.012 }), M.black, [x0 + f - d - 0.024, r * Math.cos(a), r * Math.sin(a)], [a, 0, 0]); }
  for (let k = 0; k < nuts; k++) { const a = k / nuts * PI * 2, r = rim * 0.36; p.add(cylX(0.021, 0.05, 6, 0.2), M.steel, [x0 + f - d + 0.06, r * Math.cos(a), r * Math.sin(a)]); }
  p.add(cylX(hub, 0.22, 16, 0.25), o.hubMat ?? rimMat, [x0 + f - d + 0.08, 0, 0]); p.add(cylX(hub * 0.55, 0.06, 12, 0.3), M.iron, [x0 + f - d + 0.2, 0, 0]);
  if (inner) p.add(cylX(hub * 1.5, 0.12, 14), M.chassis, [x0 - f + 0.02, 0, 0]);
}

// Small implement gauge / transport wheel (cheap): axis x, centred
export function addSmallWheel(p, R, w, rimMat, x = 0, y = 0, z = 0, ribs = true) {
  const h = w / 2; p.within([x, y, z], null, () => {
    p.add(lathe([[-h * 0.8, R * 0.56], [-h, R * 0.72], [-h * 0.92, R * 0.92], [-h * 0.5, R], [h * 0.5, R], [h * 0.92, R * 0.92], [h, R * 0.72], [h * 0.8, R * 0.56]], 22, { crease: 0.8 }), M.rubber);
    p.add(lathe([[-h * 0.45, 0], [-h * 0.5, R * 0.3], [-h * 0.84, R * 0.58], [h * 0.84, R * 0.58], [h * 0.5, R * 0.3], [h * 0.55, 0]], 16, { crease: 0.5 }), rimMat);
    p.add(cylX(R * 0.16, w * 1.05, 8), M.iron);
    if (ribs) for (let k = 0; k < 14; k++) { const a = k / 14 * PI * 2; p.add(box(w * 0.86, 0.022, 0.035, { b: 0.006 }), M.tread, [0, R * Math.cos(a), R * Math.sin(a)], [a, 0, 0]); }
  });
}

// Rubber belt path around a big rear wheel (z=0) and a front idler; outward normal, arc-length parameterised.
export class BeltPath {
  constructor(z0, y0, r0, z1, y1, r1) { // 0 = rear, 1 = front (z1 < z0)
    const dz = z0 - z1, dy = y0 - y1, L = Math.hypot(dz, dy), a = Math.atan2(dy, dz), b = Math.asin((r0 - r1) / L);
    // angle measured from up, positive towards the rear. top run leaves the rear wheel at angle at, bottom run at ab
    this.at = -(a + b); this.ab = -(a - b) + 0; this.c = [z0, y0, r0, z1, y1, r1];
    const run = Math.sqrt(L * L - (r0 - r1) ** 2); this.run = run;
    this.T = this.at; this.B = PI - (a - b); // unit normal angles of the top and bottom runs
    this.l0 = r0 * (this.B - this.T); this.l1 = r1 * (PI * 2 - (this.B - this.T)); this.len = this.l0 + this.l1 + run * 2;
  }
  // s increases: over the rear wheel top -> rear -> bottom run forwards -> front idler -> top run rearwards. writes {y,z,a}
  at_(s, out) {
    const [z0, y0, r0, z1, y1, r1] = this.c; s = ((s % this.len) + this.len) % this.len;
    let a, z, y, r;
    if (s < this.l0) { a = this.T + s / r0; z = z0; y = y0; r = r0; }
    else if ((s -= this.l0) < this.run) { a = this.B; const t = s / this.run; z = z0 + (z1 - z0) * t; y = y0 + (y1 - y0) * t; r = r0 + (r1 - r0) * t; }
    else if ((s -= this.run) < this.l1) { a = this.B + s / r1; z = z1; y = y1; r = r1; }
    else { s -= this.l1; a = this.T; const t = s / this.run; z = z1 + (z0 - z1) * t; y = y1 + (y0 - y1) * t; r = r1 + (r0 - r1) * t; }
    out.a = a; out.z = z + Math.sin(a) * r; out.y = y + Math.cos(a) * r; return out;
  }
}
