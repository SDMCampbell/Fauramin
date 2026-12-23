import test from 'node:test';
import assert from 'node:assert/strict';
import { FieldSim } from '../src/sim/field.js';
import { DT, F, mk, run, ready } from './sim-helpers.mjs';

const big = { id: 't', polygon: [[-60, 60], [-60, -60], [60, -60], [60, 60]], start: { x: 0, z: 0, yaw: 0 }, obstacles: [] };
// strokes for a bar [a,b] whose centre moves on a circle of radius R (R=Infinity: straight at `yaw`)
function sweep(f, { R, a, b, yaw = 0, len = 40, step = 0.15, x = 0, z = 0 }) {
  let fresh = 0, overlap = 0, px = x, pz = z, py = yaw;
  const n = Math.ceil(len / step);
  for (let i = 1; i <= n; i++) {
    const dy = R === Infinity ? 0 : -step / R, ny = py + dy, mid = py + dy / 2;
    const nx = px - Math.sin(mid) * step * (dy ? Math.sin(dy / 2) / (dy / 2) : 1), nz = pz - Math.cos(mid) * step * (dy ? Math.sin(dy / 2) / (dy / 2) : 1);
    const r0x = Math.cos(py), r0z = -Math.sin(py), r1x = Math.cos(ny), r1z = -Math.sin(ny);
    const st = { l0: { x: px + a * r0x, z: pz + a * r0z }, r0: { x: px + b * r0x, z: pz + b * r0z }, l1: { x: nx + a * r1x, z: nz + a * r1z }, r1: { x: nx + b * r1x, z: nz + b * r1z } };
    const r = f.paint(st); fresh += r.fresh; overlap += r.overlap;
    px = nx; pz = nz; py = ny;
  }
  return { fresh, overlap };
}

test('grid classification: outside / untilled / optional ring / solid tower', () => {
  const f = new FieldSim(F('paddock'));
  assert.equal(f.cell, 0.25);
  assert.equal(f.stateAt(-41, 0), 0); assert.equal(f.stateAt(-39.9, 31.9), 1); assert.equal(f.stateAt(39.9, -31.9), 1);
  assert.equal(f.stateAt(0.1, 0.1), 5); assert.equal(f.stateAt(2.5, 0.1), 3); assert.equal(f.stateAt(3.7, 0.1), 1);
  assert.ok(Math.abs(f.requiredArea - (80 * 64 - Math.PI * 3.5 * 3.5)) < 3);
  assert.equal(f.progress, 0); assert.ok(f.inside(0, 0) && !f.inside(41, 0) && f.tillable(10, 10) && !f.tillable(0.1, 0.1));
});

test('painting leaves no holes: straight passes at any angle', () => {
  for (const yaw of [0, 0.3, Math.PI / 4, 1.2, Math.PI / 2, 2.5]) {
    const f = new FieldSim(big);
    const { fresh } = sweep(f, { R: Infinity, a: -8, b: 8, yaw, len: 50, x: 25 * Math.sin(yaw), z: 25 * Math.cos(yaw) });
    assert.ok(Math.abs(fresh - 800) < 30, `area ${fresh} at yaw ${yaw}`);
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw); let holes = 0, n = 0;
    for (let iz = 0; iz < f.nz; iz++) for (let ix = 0; ix < f.nx; ix++) {
      const x = f.minX + (ix + 0.5) * f.cell, z = f.minZ + (iz + 0.5) * f.cell;
      const al = x * fx + z * fz, lat = x * fz - z * fx;
      if (Math.abs(al) < 24.8 && Math.abs(lat) < 7.99) { n++; if (f.state[iz * f.nx + ix] !== 2) holes++; }
    }
    assert.ok(n > 12000); assert.equal(holes, 0);
  }
});

test('painting leaves no holes on arcs, including a pivot inside the bar (inner end moving backwards)', () => {
  for (const R of [40, 12, 9.5, 8, 5, 2, 0.5, -3, -11]) {
    const f = new FieldSim(big), aR = Math.abs(R);
    // centre of the turn at the origin: start at (-R, 0) heading north turns right about (0,0)
    sweep(f, { R, a: -8, b: 8, yaw: 0, x: -R, z: 0, len: 2 * Math.PI * aR * 1.02, step: Math.min(0.15, aR * 0.0175) });
    const rIn = aR > 8 ? aR - 8 : 0, rOut = aR + 8;
    let holes = 0, n = 0, stray = 0;
    for (let iz = 0; iz < f.nz; iz++) for (let ix = 0; ix < f.nx; ix++) {
      const x = f.minX + (ix + 0.5) * f.cell, z = f.minZ + (iz + 0.5) * f.cell, r = Math.hypot(x, z), s = f.state[iz * f.nx + ix];
      if (r > rIn + 0.01 && r < rOut - 0.01) { n++; if (s !== 2) holes++; }
      if ((r < rIn - 0.2 || r > rOut + 0.2) && s === 2) stray++;
    }
    assert.ok(n > 3000); assert.equal(holes, 0, `holes at R=${R}`); assert.equal(stray, 0, `stray paint at R=${R}`);
  }
});

test('the real implement on a tight held turn tills a solid disc/annulus (split strokes at the pivot)', () => {
  const sim = mk('bluebell', 'talon16', 'windrow');
  ready(sim, 0, 0, 0);
  let backs = 0; const v = sim.vehicle;
  run(sim, 30, (c) => { c.throttle = 0.5; c.steer = 1; }, (s) => { for (const st of s.strokes) if (st.back) backs++; });
  assert.ok(backs > 50, 'inner part of the bar swept backwards');
  const Ra = 1 / v.kappa, cx = v.x + Ra * Math.cos(v.yaw), cz = v.z - Ra * Math.sin(v.yaw);
  assert.ok(Ra < 8);
  const f = sim.field, D = 1.0 + 1.15, rOut = Math.hypot(Ra + 8, D), rIn = D; // nearest point of the bar to the pivot is D behind it
  let holes = 0, n = 0;
  for (let iz = 0; iz < f.nz; iz++) for (let ix = 0; ix < f.nx; ix++) {
    const x = f.minX + (ix + 0.5) * f.cell, z = f.minZ + (iz + 0.5) * f.cell, r = Math.hypot(x - cx, z - cz);
    if (r > rIn + 0.15 && r < rOut - 0.15) { n++; if (f.state[iz * f.nx + ix] !== 2) holes++; }
  }
  assert.ok(n > 5000); assert.equal(holes, 0);
});

test('fresh vs overlap accounting, optional ring, polygon clipping', () => {
  const f = new FieldSim(F('paddock'));
  const a = sweep(f, { R: Infinity, a: -8, b: 8, yaw: 0, x: -30, z: 45, len: 90 });
  assert.ok(Math.abs(a.fresh - 16 * 64) < 25 && a.overlap < 2, `first pass ${a.fresh} ${a.overlap}`);
  const b = sweep(f, { R: Infinity, a: -8, b: 8, yaw: 0, x: -22, z: 45, len: 90 });
  assert.ok(Math.abs(b.fresh - 8 * 64) < 25 && Math.abs(b.overlap - 8 * 64) < 25, `second pass ${b.fresh} ${b.overlap}`);
  assert.ok(Math.abs(f.progress - (24 * 64) / f.requiredArea) < 0.01);
  const before = f.remaining;
  sweep(f, { R: Infinity, a: -8, b: 8, yaw: 0, x: 0, z: 45, len: 90 }); // straight over the pole
  assert.equal(f.stateAt(2.5, 0.1), 4); assert.equal(f.stateAt(0.1, 0.1), 5);
  assert.ok(Math.abs((before - f.remaining) * 0.0625 - (16 * 64 - Math.PI * 3.5 * 3.5)) < 25);
  assert.equal(f.stateAt(-41, 0), 0, 'nothing outside the polygon');
});

test('practical 100%: patches are listed, slivers auto-finish, real gaps do not', () => {
  const f = new FieldSim(F('paddock'));
  assert.equal(f.remainingPatches().length, 1);
  // till everything except a 0.25 m sliver and a 3 x 3 m block
  for (let x = -40; x < 40; x += 4) sweep(f, { R: Infinity, a: 0, b: x === 12 ? 3.75 : 4, yaw: 0, x, z: 40, len: 80, step: 0.2 });
  const st = f.state; let blocked = 0;
  for (let iz = 0; iz < f.nz; iz++) for (let ix = 0; ix < f.nx; ix++) { const x = f.minX + (ix + 0.5) * f.cell, z = f.minZ + (iz + 0.5) * f.cell; if (x > 20 && x < 23 && z > 10 && z < 13 && st[iz * f.nx + ix] === 2) { st[iz * f.nx + ix] = 1; f.remaining++; f.blocks[((iz / 16) | 0) * f.bnx + ((ix / 16) | 0)]++; blocked++; } }
  f.version++;
  assert.equal(blocked, 144);
  assert.ok(f.progress > 0.99 && f.progress < 1);
  const p = f.remainingPatches();
  assert.equal(p.length, 2);
  assert.ok(p[0].area >= p[1].area);
  const blk = p.find((q) => Math.abs(q.x - 21.5) < 0.3 && Math.abs(q.z - 11.5) < 0.3); assert.ok(blk && Math.abs(blk.area - 9) < 0.01);
  assert.equal(f.remainingPatches(), p, 'cached');
  assert.equal(f.canFinish(), false, 'a 3 m block is not a sliver');
  sweep(f, { R: Infinity, a: -2, b: 2, yaw: 0, x: 21.5, z: 16, len: 8 });
  assert.ok(f.progress < 1 && f.remainingPatches().length === 1);
  assert.equal(f.canFinish(), true);
  const quads = f.finishSlivers();
  assert.ok(quads.length > 100 && quads[0].sliver && quads[0].l0 && quads[0].r1);
  assert.equal(f.progress, 1); assert.equal(f.remainingPatches().length, 0);
  f.reset(); assert.equal(f.progress, 0);
});
