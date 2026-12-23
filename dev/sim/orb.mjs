import { Simulation, DT } from '../../src/sim/simulation.js';
import { makeAutopilot } from '../../src/sim/autopilot.js';
import { TRACTORS } from '../../src/config/tractors.js';
import { IMPLEMENTS } from '../../src/config/implements.js';
import { FIELDS } from '../../src/config/fields.js';
const [fid = 'paddock', tid = 'verdant', iid = 'talon16', every = 40] = process.argv.slice(2);
const sim = new Simulation({ fieldDef: FIELDS.find(f => f.id === fid), tractorDef: TRACTORS.find(f => f.id === tid), implementDef: IMPLEMENTS.find(f => f.id === iid) });
sim.assist.mode = 'off';
const ap = makeAutopilot(sim); let n = 0, lines = 0;
while (!ap.done && sim.time < 600 && lines < 45) {
  const c = ap.controls(DT); sim.step(c); n++;
  sim.events.length = 0; sim.strokes.length = 0;
  const p = ap.route[ap.idx];
  const o = sim.assist.sense.L.orbit.valid ? sim.assist.sense.L.orbit : sim.assist.sense.R.orbit;
  if (p && p.dir !== 0 && p.work && n % +every === 0) { lines++; console.log(`t=${sim.time.toFixed(2)} i=${ap.idx} r=${p.r.toFixed(2)} s=${ap.s.toFixed(1)}/${p.len.toFixed(1)} eR=${ap._m.eR.toFixed(2)} psi=${ap._m.sinPsi.toFixed(3)} st=${c.steer.toFixed(2)} v=${sim.vehicle.v.toFixed(1)} | ring valid=${o.valid} dev=${o.dev.toFixed(2)} Ra=${o.Ra.toFixed(2)} eRs=${o.eR.toFixed(2)}`); }
}
