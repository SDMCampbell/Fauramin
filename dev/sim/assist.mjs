import { Simulation, DT } from '../../src/sim/simulation.js';
import { TRACTORS } from '../../src/config/tractors.js';
import { IMPLEMENTS } from '../../src/config/implements.js';
import { FIELDS } from '../../src/config/fields.js';
const F = id => FIELDS.find(f => f.id === id), Tr = id => TRACTORS.find(f => f.id === id), I = id => IMPLEMENTS.find(f => f.id === id);
export function mk(t = 'verdant', im = 'talon16', f = 'windrow', mode = 'soft') {
  const sim = new Simulation({ fieldDef: F(f), tractorDef: Tr(t), implementDef: I(im) });
  sim.assist.mode = mode; return sim;
}
export function run(sim, secs, ctl, log, every = 30) {
  const n = Math.round(secs / DT); const c = { throttle: 1, steer: 0 };
  for (let i = 0; i < n; i++) { if (ctl) ctl(c, sim, i * DT); sim.step(c); sim.events.length = 0; sim.strokes.length = 0; if (log && i % every === 0) log(sim, i * DT, c); }
}
export function ready(sim, x, z, yaw) {
  sim.vehicle.reset({ x, z, yaw }); sim.implement.reset(sim.vehicle);
  if (sim.implement.T > 0 && !sim.implement.targetUnfold) sim.toggleFold();
  if (!sim.implement.targetLower) sim.toggleLower();
  run(sim, 5, (c) => { c.throttle = 0; });
}
const which = process.argv[2] || 'line';
const mode = process.argv[3] || 'soft', tr = process.argv[4] || 'verdant', imp = process.argv[5] || 'talon16';
const st = (s) => { const a = s.assist.state; return `eng=${a.engaged ? 1 : 0} ${a.kind}/${a.side} str=${a.strength.toFixed(2)} err=${a.error.toFixed(3)} dev=${a.dev.toFixed(3)} wheel=${s.vehicle.steer.toFixed(4)} x=${s.vehicle.x.toFixed(3)} yaw=${(s.vehicle.yaw * 57.3).toFixed(2)}`; };
if (which === 'line' || which === 'edge') {
  const sim = mk(tr, imp, 'windrow', mode); const W = sim.implement.def.width;
  if (which === 'line') {
    ready(sim, 0, 140, 0); run(sim, 14, null, null);          // first pass north along x=0
    sim.toggleLower(); run(sim, 1.5, (c) => { c.throttle = 0; });
    const off = +(process.argv[6] || 0.5), hd = +(process.argv[7] || 0);
    ready(sim, W - 0.1 + off, 130, hd * Math.PI / 180);        // second pass: left tip should sit 0.1 inside the first pass edge
  } else {
    const off = +(process.argv[6] || 0.5), hd = +(process.argv[7] || 0);
    ready(sim, -50 + W / 2 - 0.1 + off, 130, hd * Math.PI / 180);
  }
  run(sim, 9, null, (s, t) => console.log(t.toFixed(2), st(s)), 60);
} else if (which === 'oppose') {
  const sim = mk(tr, imp, 'paddock', mode); const W = sim.implement.def.width;
  const dirn = +(process.argv[6] || 1); ready(sim, -40 + W / 2 + 0.3, 31, 0);
  run(sim, 8, (c, s, t) => { c.steer = t > 3 && t < 3.15 ? dirn : 0; }, (s, t, c) => console.log(t.toFixed(2), 'in=' + c.steer, st(s)), 12);
} else if (which === 'orbit') {
  const sim = mk(tr, imp, 'paddock', mode); const W = sim.implement.def.width;
  const off = +(process.argv[6] || 0), tOn = +(process.argv[7] || 0);
  // heading north, pole (0,0) on the right: right tip tangent to keepR when x = -(W/2 + 3.5)
  ready(sim, -(W / 2 + 3.5) + off, 31, 0);
  let on = false, t0 = -1; const D = sim.vehicle.def.rearAxleToHitch + sim.implement.def.hitchToWork;
  let maxSt = 0, sum2 = 0, n = 0;
  run(sim, 16, (c, s, t) => { if (!on && s.vehicle.z < 1.5 + tOn) { on = true; t0 = t; } c.steer = on ? 1 : 0; }, (s, t) => {
    const tipr = Math.hypot(s.implement.x + W / 2 * Math.cos(s.implement.yaw), s.implement.z - W / 2 * Math.sin(s.implement.yaw));
    if (on && t - t0 > 3) { maxSt = Math.max(maxSt, Math.abs(s.vehicle.steer) / s.vehicle.lockAt(s.vehicle.v)); sum2 += (tipr - 3.4) ** 2; n++; }
    if (Math.round(t / DT) % 60 === 0) console.log(t.toFixed(2), 'on=' + on, 'tipR=' + tipr.toFixed(3), 'v=' + s.vehicle.v.toFixed(2), st(s));
  }, 1);
  console.log('steady: steer/lock max', maxSt.toFixed(3), 'tip rms dev', Math.sqrt(sum2 / n).toFixed(4));
}
