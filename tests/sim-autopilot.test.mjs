import test from 'node:test';
import assert from 'node:assert/strict';
import { makeAutopilot } from '../src/sim/autopilot.js';
import { DT, mk } from './sim-helpers.mjs';

function drive(t, im, f, limit) {
  const sim = mk(t, im, f, 'soft'), ap = makeAutopilot(sim);
  const ev = {}; let keysOnly = true;
  while (!ap.done && sim.time < limit) {
    const c = ap.controls(DT);
    for (const k of Object.keys(c)) if (!['throttle', 'steer', 'brake', 'boost', 'analog', 'pilot', 'fold', 'lower'].includes(k)) keysOnly = false;
    sim.step(c);
    for (const e of sim.events) ev[e.type] = (ev[e.type] || 0) + 1;
    sim.events.length = 0; sim.strokes.length = 0;
  }
  return { sim, ap, ev, keysOnly };
}

// every sensible pairing completes the paddock to 100% through the player's controls alone
const PAIRS = [['verdant', 'talon16', 110], ['verdant', 'ripsaw10', 220], ['bluebell', 'featherbed6', 260], ['bluebell', 'heritage5', 420], ['verdant', 'heritage5', 480],
  ['goliath', 'leviathan24', 130], ['goliath', 'talon16', 190], ['rustler', 'talon16', 160], ['rustler', 'leviathan24', 110]];
for (const [t, im, limit] of PAIRS) {
  test(`autopilot completes paddock: ${t} + ${im}`, () => {
    const { sim, ap, ev, keysOnly } = drive(t, im, 'paddock', limit);
    assert.ok(keysOnly);
    assert.equal(sim.finished, true, `progress ${(sim.field.progress * 100).toFixed(2)}% after ${sim.time.toFixed(0)} s`);
    assert.equal(sim.field.progress, 1); assert.equal(ap.done, true); assert.equal(ev.complete, 1);
    assert.equal(ev.bump || 0, 0, 'never touches the tower');
    assert.equal(ev.milestone, 4);
    const s = sim.score.stats;
    assert.ok(s.lineAccuracy > 0.8, `line accuracy ${s.lineAccuracy.toFixed(2)}`);
    assert.ok(s.efficiency > 0.55 && s.efficiency <= 1);
    assert.equal(s.corners, 4, "all four corners credited");
    if (im === 'talon16' || im === 'leviathan24') assert.equal(s.orbits, 1, 'one full orbit of the pole');
    assert.equal(sim.implement.targetLower, 0, 'lifts when done'); assert.ok(Math.abs(sim.vehicle.v) < 0.1);
  });
}

test('autopilot completes the clip field (windrow): six orbits, straight passes, headland turns', () => {
  const { sim, ev } = drive('verdant', 'talon16', 'windrow', 420);
  assert.equal(sim.finished, true, `progress ${(sim.field.progress * 100).toFixed(2)}%`);
  assert.equal(sim.score.stats.orbits, 6); assert.equal(ev.bump || 0, 0);
  assert.ok(ev.orbit >= 6 && ev['orbit-start'] >= 6 && ev.line > 50);
  assert.ok(sim.score.stats.lineAccuracy > 0.85);
});

test('autopilot also handles angled boundaries, three obstacles and the monster rig', () => {
  const a = drive('verdant', 'talon16', 'dogleg', 320);
  assert.equal(a.sim.finished, true); assert.equal(a.ev.bump || 0, 0); assert.equal(a.sim.score.stats.orbits, 3);
  const b = drive('goliath', 'leviathan24', 'windrow', 420);
  assert.equal(b.sim.finished, true); assert.equal(b.ev.bump || 0, 0); assert.equal(b.sim.score.stats.orbits, 6);
});
