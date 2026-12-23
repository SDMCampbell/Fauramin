import test from 'node:test';
import assert from 'node:assert/strict';
import { DT, mk, run, ready } from './sim-helpers.mjs';

const collect = (sim, secs, ctl) => { const ev = []; run(sim, secs, ctl, (s) => { for (const e of s.events) ev.push(e); }); return ev; };
const LABELS = ['OK', 'GOOD', 'GREAT', 'PERFECT'];
const labelFor = (q) => (q >= 0.92 ? 'PERFECT' : q >= 0.78 ? 'GREAT' : q >= 0.55 ? 'GOOD' : 'OK');

function orbit(mode, x, pressAt, wobble) {
  const sim = mk('verdant', 'talon16', 'paddock', mode);
  ready(sim, x, 31, 0);
  let on = false, turned = 0, last = 0, stop = false, rPrev = 0;
  const ev = collect(sim, 24, (c, s, t) => {
    if (!on && s.vehicle.z < pressAt) { on = true; last = s.vehicle.yaw; }
    if (on) { turned += Math.abs(s.vehicle.yaw - last); last = s.vehicle.yaw; if (turned > 2 * Math.PI + 0.8) stop = true; }
    const r = Math.hypot(s.vehicle.x, s.vehicle.z), rd = (r - rPrev) / DT; rPrev = r;
    c.steer = on && !stop ? (wobble ? (r - 10.41 + 0.7 * rd > 0 ? 1 : 0) : 1) : 0;
  });
  return { sim, orbit: ev.find((e) => e.type === 'orbit'), started: ev.some((e) => e.type === 'orbit-start'), bumps: ev.filter((e) => e.type === 'bump').length };
}

test('orbit scoring: a clean closed ring is PERFECT, the turn-in swing costs a little, sloppy circles score low', () => {
  // ideal: axle-tangent line, key held from a second early (the assist times the turn-in)
  const a = orbit('soft', -10.41, 9);
  assert.ok(a.orbit && a.started && a.bumps === 0);
  assert.equal(a.orbit.turns, 1); assert.ok(a.orbit.ring > 0.995, `ring closed ${a.orbit.ring}`);
  assert.ok(a.orbit.quality >= 0.92 && a.orbit.label === 'PERFECT', `ideal entry: ${a.orbit.quality.toFixed(2)} ${a.orbit.label}`);
  assert.equal(a.sim.score.stats.orbits, 1);
  // ordinary: tip brushing the pad (1.1 m wide of ideal), pressed late at abeam: swings wide first, still closes the ring
  const b = orbit('soft', -11.5, 0.5);
  assert.ok(b.orbit && b.orbit.turns === 1 && b.orbit.ring > 0.97);
  assert.ok(b.orbit.quality >= 0.6 && b.orbit.quality < a.orbit.quality - 0.1, `late/wide entry: ${b.orbit.quality.toFixed(2)} vs ${a.orbit.quality.toFixed(2)}`);
  assert.ok(b.orbit.rms > a.orbit.rms);
  // sloppy: no assist, crude bang-bang on the key (press whenever the tractor is, or is heading, outside its circle)
  const c = orbit('off', -10.41, 2.5, true);
  assert.ok(c.orbit, 'still an orbit of sorts');
  assert.ok(c.orbit.quality < 0.6 && c.orbit.quality < b.orbit.quality - 0.2, `sloppy: ${c.orbit.quality.toFixed(2)} ${c.orbit.label}`);
  for (const o of [a, b, c]) { assert.ok(LABELS.includes(o.orbit.label) || o.orbit.label === 'ARC'); if (o.orbit.label !== 'ARC') assert.equal(o.orbit.label, labelFor(o.orbit.quality)); }
  // a part orbit is an ARC and is not counted as an orbit
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'); ready(sim, -10.41, 31, 0);
  let on = false, t0 = 0;
  const ev = collect(sim, 12, (cc, s, t) => { if (!on && s.vehicle.z < 6) { on = true; t0 = t; } cc.steer = on && t - t0 < 4.2 ? 1 : 0; });
  const arc = ev.find((e) => e.type === 'orbit');
  assert.ok(arc && arc.label === 'ARC' && arc.turns > 0.4 && arc.turns < 0.97, `arc ${arc && arc.turns}`);
  assert.equal(sim.score.stats.orbits, 0);
});

test('corner scoring: square filled + how flush the bar end ran the edge; all four paddock corners can be credited', () => {
  // west edge northbound from the start corner: flush (0.1 m over) vs 0.45 m short of the edge
  const res = [];
  for (const off of [0, 0.45]) {
    const sim = mk('verdant', 'talon16', 'paddock', 'off');
    ready(sim, -32.1 + off, 31.2, 0);
    const ev = collect(sim, 12).filter((e) => e.type === 'corner');
    res.push(ev);
  }
  const [flush, short] = res;
  // start corner (SW) is credited once the pass has left it, then NW at the far end
  assert.deepEqual(flush.map((e) => `${e.x},${e.z}`), ['-40,32', '-40,-32']);
  for (const e of flush) { assert.ok(e.quality > 0.95 && e.label === 'PERFECT' && e.fill === 1 && e.flush < 0.08, `flush corner ${e.quality.toFixed(2)}`); }
  // 0.45 m short leaves a strip: the square is not filled, so no credit yet (it can still be earned on a later pass)
  assert.equal(short.length, 0);
  // ragged but filled: overlapping the edge by 0.5 m fills the corner, flushness is poor
  const sim = mk('verdant', 'talon16', 'paddock', 'off');
  ready(sim, -32.1 - 0.4, 31.2, 0);
  const over = collect(sim, 12).filter((e) => e.type === 'corner');
  assert.equal(over.length, 2);
  for (const e of over) assert.ok(e.quality < 0.6 && e.quality > 0.25 && e.fill === 1 && e.flush > 0.3, `overshot corner ${e.quality.toFixed(2)}`);
});

test('line events: quality follows the seam error, streak builds the multiplier', () => {
  const sim = mk('verdant', 'talon16', 'windrow', 'soft');
  ready(sim, -42.1, 144, 0);
  const lines = collect(sim, 30).filter((e) => e.type === 'line');
  assert.ok(lines.length >= 10);
  assert.ok(lines.every((e) => e.quality > 0.9 && Math.abs(e.error) < 0.05));
  const s = sim.score.stats;
  assert.ok(s.streak >= 10 && s.multiplier === 2 && s.lineAccuracy > 0.9);
  assert.ok(s.points > s.area, 'multiplier and bonuses add up');
});
