import test from 'node:test';
import assert from 'node:assert/strict';
import { Vehicle } from '../src/sim/vehicle.js';
import { DT, TRACTORS, Tr, mk, ready, run, std, mean } from './sim-helpers.mjs';

const drive = (v, secs, c, each) => { const n = Math.round(secs / DT); for (let i = 0; i < n; i++) { v.step(typeof c === 'function' ? c(i * DT) : c, 0, DT); if (each) each(i * DT); } };

test('hands off is dead straight (1e-9) at any heading, after steering too', () => {
  for (const def of TRACTORS) {
    const v = new Vehicle(def);
    v.reset({ x: 3, z: 7, yaw: 0 });
    drive(v, 20, { throttle: 1, steer: 0 });
    assert.ok(Math.abs(v.x - 3) < 1e-9 && v.yaw === 0, `${def.id} drifted ${v.x - 3}`);
    assert.ok(v.z < -100);
    // steer, release, then it must settle to an exactly constant heading
    drive(v, 1.5, { throttle: 1, steer: 1 }); drive(v, 4, { throttle: 1, steer: 0 });
    const yaw = v.yaw, x0 = v.x, z0 = v.z;
    assert.equal(v.steer, 0); assert.equal(v.kappa, 0);
    drive(v, 10, { throttle: 1, steer: 0 });
    assert.equal(v.yaw, yaw);
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw), dx = v.x - x0, dz = v.z - z0;
    assert.ok(Math.abs(dx * fz - dz * fx) < 1e-9, 'lateral drift after release');
  }
});

test('a held turn is a perfect circle at constant speed', () => {
  for (const def of TRACTORS) for (const st of [1, -0.45]) {
    const v = new Vehicle(def);
    v.reset({ x: 0, z: 0, yaw: 0.3 });
    drive(v, 8, { throttle: 0.8, steer: st, analog: true });
    const pts = []; const sp = [];
    drive(v, 14, { throttle: 0.8, steer: st, analog: true }, () => { pts.push([v.x, v.z]); sp.push(v.v); });
    // circle through three samples, then radius of every sample
    const [a, b, c] = [pts[0], pts[(pts.length / 3) | 0], pts[((2 * pts.length) / 3) | 0]];
    const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
    const cx = ((a[0] ** 2 + a[1] ** 2) * (b[1] - c[1]) + (b[0] ** 2 + b[1] ** 2) * (c[1] - a[1]) + (c[0] ** 2 + c[1] ** 2) * (a[1] - b[1])) / d;
    const cz = ((a[0] ** 2 + a[1] ** 2) * (c[0] - b[0]) + (b[0] ** 2 + b[1] ** 2) * (a[0] - c[0]) + (c[0] ** 2 + c[1] ** 2) * (b[0] - a[0])) / d;
    const r = pts.map((p) => Math.hypot(p[0] - cx, p[1] - cz));
    assert.ok(std(r) / mean(r) < 0.01, `${def.id} radius std ${(std(r) / mean(r) * 100).toFixed(4)}%`);
    assert.ok(std(r) / mean(r) < 1e-4, `should in fact be near exact: ${std(r) / mean(r)}`);
    assert.ok(std(sp) < 0.01, 'speed constant');
    assert.ok(Math.abs(mean(r) - 1 / Math.abs(v.kappa)) < 1e-3);
  }
});

test('16 m orbit (axle radius ~10.4 m) is reachable at full work speed with under 85% of the lock', () => {
  const def = Tr('verdant'), v = new Vehicle(def);
  const D = def.rearAxleToHitch + 1.15, Ra = 8 + Math.sqrt(3.4 * 3.4 - D * D);
  assert.ok(Ra > 10 && Ra < 12);
  const need = v.steerFor(1 / Ra);
  assert.ok(need / v.lockAt(def.workSpeed) < 0.85, `needs ${(need / v.lockAt(def.workSpeed) * 100).toFixed(0)}% of lock`);
  assert.ok(need / v.lockAt(def.maxSpeed) < 0.85, 'even flat out');
  // and it is easy to hold: a fixed analogue input gives exactly that radius
  v.reset({ x: 0, z: 0, yaw: 0 });
  const u = need / v.lockAt(def.workSpeed);
  drive(v, 12, { throttle: 1, steer: u, analog: true });
  assert.ok(Math.abs(1 / v.kappa - Ra) < 0.05, `radius ${1 / v.kappa}`);
  assert.ok(Math.abs(v.v - def.workSpeed) < 0.05);
});

test('weight: acceleration, coasting, braking, reverse beat', () => {
  const targets = { verdant: [1.6, 2.4], bluebell: [1.4, 2.2], goliath: [2.0, 2.9], rustler: [2.0, 2.9] };
  for (const def of TRACTORS) {
    const v = new Vehicle(def); v.reset({ x: 0, z: 0, yaw: 0 });
    let t95 = -1, maxJerk = 0, lastA = 0;
    drive(v, 8, { throttle: 1, steer: 0 }, (t) => { if (t95 < 0 && v.v >= 0.95 * def.workSpeed) t95 = t; maxJerk = Math.max(maxJerk, Math.abs(v.accel - lastA) / DT); lastA = v.accel; });
    const [lo, hi] = targets[def.id];
    assert.ok(t95 > lo && t95 < hi, `${def.id} 0->work ${t95.toFixed(2)} s`);
    assert.ok(Math.abs(v.v - def.workSpeed) < 0.02, 'settles on work speed with no droop');
    assert.ok(maxJerk < 60, `${def.id} jerk ${maxJerk.toFixed(0)}`);
    // boost reaches transport speed
    drive(v, 8, { throttle: 1, steer: 0, boost: true });
    assert.ok(Math.abs(v.v - def.maxSpeed) < 0.05);
    drive(v, 6, { throttle: 1, steer: 0 });
    // coasting is long
    let tc = 0; const z0 = v.z;
    while (v.v > 0.05 && tc < 60) { v.step({ throttle: 0, steer: 0 }, 0, DT); tc += DT; }
    assert.ok(tc > 6 && tc < 14, `${def.id} coast ${tc.toFixed(1)} s`);
    assert.equal(v.v !== 0 && Math.abs(v.v) < 0.06 || v.v === 0, true);
    // firm braking with negative throttle, a beat at rest, then reverse
    drive(v, 6, { throttle: 1, steer: 0 });
    let tb = 0, rest = 0, minV = 0; const zb = v.z;
    while (v.v > 0 && tb < 10) { v.step({ throttle: -1, steer: 0 }, 0, DT); tb += DT; }
    assert.ok(tb > 1.0 && tb < 2.2, `${def.id} brake time ${tb.toFixed(2)}`);
    assert.ok(zb - v.z < 12, 'brake distance');
    while (v.v === 0 && rest < 2) { v.step({ throttle: -1, steer: 0 }, 0, DT); rest += DT; }
    assert.ok(rest > 0.15 && rest < 0.5, `beat at rest ${rest.toFixed(2)}`);
    drive(v, 4, { throttle: -1, steer: 0 }, () => { minV = Math.min(minV, v.v); });
    assert.ok(Math.abs(v.v + def.reverseSpeed) < 0.05, 'reverse speed');
  }
});

test('engine lugs when the draft arrives, then recovers', () => {
  const def = Tr('verdant'), v = new Vehicle(def); v.reset({ x: 0, z: 0, yaw: 0 });
  drive(v, 6, { throttle: 1, steer: 0 });
  const rpm0 = v.rpm; let minV = 99, minRpm = 9, n = 0;
  for (let t = 0; t < 6; t += DT) { v.step({ throttle: 1, steer: 0 }, Math.min(0.65, t / 0.75 * 0.65), DT); minV = Math.min(minV, v.v); if (t < 2) minRpm = Math.min(minRpm, v.rpm); n++; }
  assert.ok(minV < def.workSpeed - 0.25 && minV > def.workSpeed - 2.5, `speed sag to ${minV.toFixed(2)}`);
  assert.ok(Math.abs(v.v - def.workSpeed) < 0.05, 'recovers to work speed');
  assert.ok(v.rpm > rpm0 + 0.05, 'works harder under load');
});

test('steering shaping: tap is small, hold winds on, release self-centres smoothly', () => {
  for (const def of TRACTORS) {
    const v = new Vehicle(def); v.reset({ x: 0, z: 0, yaw: 0 });
    drive(v, 5, { throttle: 1, steer: 0 });
    const yaw0 = v.yaw;
    drive(v, 0.08, { throttle: 1, steer: 1 });
    const tap = v.steer / v.lockAt(v.v);
    drive(v, 2, { throttle: 1, steer: 0 });
    assert.ok(tap > 0.02 && tap < 0.16, `${def.id} tap ${tap.toFixed(3)} of lock`);
    const dyaw = Math.abs(v.yaw - yaw0) * 180 / Math.PI;
    assert.ok(dyaw > 0.1 && dyaw < 2.5, `${def.id} tap heading change ${dyaw.toFixed(2)} deg`);
    assert.equal(v.steer, 0);
    // hold: progressive, reaches full lock, monotone
    let tFull = -1, last = 0, mono = true, half = -1;
    drive(v, 3, { throttle: 1, steer: -1 }, (t) => { const f = -v.steer / v.lockAt(v.v); if (tFull < 0 && -v.steer < last - 1e-9) mono = false; last = -v.steer; if (half < 0 && f >= 0.2) half = t; if (tFull < 0 && f >= 0.999) tFull = t; });
    assert.ok(mono && tFull > 0.35 && tFull < 1.6, `${def.id} full lock in ${tFull.toFixed(2)} s`);
    assert.ok(half > tFull * 0.2 * 1.4, `winds on progressively (slow start): 20% at ${half.toFixed(2)} of ${tFull.toFixed(2)}`);
    // release: smooth, no overshoot through centre
    let over = false, tc = -1;
    drive(v, 3, { throttle: 1, steer: 0 }, (t) => { if (v.steer > 1e-12) over = true; if (tc < 0 && v.steer === 0) tc = t; });
    assert.ok(!over && tc > 0.2 && tc < 1.5, `${def.id} self-centre ${tc.toFixed(2)} s`);
  }
});

test('analogue input is followed directly as the steering target', () => {
  const v = new Vehicle(Tr('verdant')); v.reset({ x: 0, z: 0, yaw: 0 });
  drive(v, 4, { throttle: 0.5, steer: 0 });
  drive(v, 1.2, { throttle: 0.5, steer: 0.4, analog: true });
  assert.ok(Math.abs(v.steer - 0.4 * v.lockAt(v.v)) < 1e-3);
});

test('articulated Goliath bends in the middle and swings; body leans and squats', () => {
  const v = new Vehicle(Tr('goliath')); v.reset({ x: 0, z: 0, yaw: 0 });
  drive(v, 0.4, { throttle: 0, steer: 1 });
  assert.ok(v.artic > 0.05 && v.yaw > 0.005, 'rear half swings the other way while stopped');
  assert.equal(v.x, 0);
  let maxPitch = 0, maxRoll = 0;
  drive(v, 6, { throttle: 1, steer: 1 }, () => { maxPitch = Math.max(maxPitch, v.pitch); maxRoll = Math.max(maxRoll, Math.abs(v.roll)); });
  assert.ok(maxPitch > 0.02 && maxPitch < 0.12 && maxRoll > 0.02 && maxRoll < 0.1);
});

test('gear in the soil widens the turn, lifting it frees the tractor, and light gear hardly matters', () => {
  const rate = (tr, im, down) => { const s = mk(tr, im, 'windrow'); ready(s, 0, 0, 0, down); run(s, 7); run(s, 2.5, (c) => { c.steer = -1; }); return s.vehicle.yawRate; };
  for (const [tr, im, lo, hi] of [['verdant', 'talon16', 0.7, 0.9], ['goliath', 'leviathan24', 0.65, 0.9], ['verdant', 'featherbed6', 0.9, 0.99]]) {
    const r = rate(tr, im, true) / rate(tr, im, false);
    assert.ok(r > lo && r < hi, `${tr}/${im}: turns at ${(r * 100).toFixed(0)}% of the lifted rate`);
  }
});

test('at work speed no tractor answers the wheel late or the wrong way round', () => {
  for (const [tr, im] of [['verdant', 'talon16'], ['bluebell', 'featherbed6'], ['goliath', 'leviathan24'], ['rustler', 'talon16']]) {
    const s = mk(tr, im, 'windrow'); ready(s, 0, 0); run(s, 7);
    let wrong = 0, t1 = 0; run(s, 1, (c) => { c.steer = -1; }, (q, t) => { const d = q.vehicle.yaw * 180 / Math.PI; wrong = Math.min(wrong, d); if (!t1 && d > 1) t1 = t; });
    assert.ok(wrong > -0.01, `${tr} swings ${wrong.toFixed(2)} deg the wrong way first`);
    assert.ok(t1 < 0.26, `${tr} takes ${t1.toFixed(2)} s to turn 1 degree`);
  }
});
