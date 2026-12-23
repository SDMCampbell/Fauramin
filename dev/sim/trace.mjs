import { Simulation, DT } from '../../src/sim/simulation.js';
import { makeAutopilot } from '../../src/sim/autopilot.js';
import { TRACTORS } from '../../src/config/tractors.js';
import { IMPLEMENTS } from '../../src/config/implements.js';
import { FIELDS } from '../../src/config/fields.js';
const [fid = 'paddock', tid = 'verdant', iid = 'talon16', t0 = 0, t1 = 20, every = 30] = process.argv.slice(2);
const sim = new Simulation({ fieldDef: FIELDS.find(f => f.id === fid), tractorDef: TRACTORS.find(f => f.id === tid), implementDef: IMPLEMENTS.find(f => f.id === iid) });
sim.assist.mode = 'off';
const ap = makeAutopilot(sim); let n = 0;
while (!ap.done && sim.time < +t1) {
  const c = ap.controls(DT); sim.step(c); n++;
  for (const e of sim.events) if (e.type === 'bump') console.log('BUMP', sim.time.toFixed(2), e.speed.toFixed(2));
  sim.events.length = 0; sim.strokes.length = 0;
  if (sim.time >= +t0 && n % +every === 0 && ap._m) { const p = ap.route[ap.idx] || {}; console.log(`t=${sim.time.toFixed(2)} i=${ap.idx} ${p.dir === 0 ? 'L' : 'A' + (p.dir > 0 ? 'r' : 'l') + (p.r || 0).toFixed(1)} s=${ap.s.toFixed(1)}/${(p.len || 0).toFixed(1)} eR=${ap._m.eR.toFixed(2)} psi=${ap._m.sinPsi.toFixed(3)} st=${c.steer.toFixed(2)} wheel=${sim.vehicle.steer.toFixed(3)} v=${sim.vehicle.v.toFixed(1)} thr=${c.throttle.toFixed(2)} br=${c.brake.toFixed(2)} low=${sim.implement.lower.toFixed(2)} x=${sim.vehicle.x.toFixed(1)} z=${sim.vehicle.z.toFixed(1)}`); }
}
