import { Simulation, DT } from '../../src/sim/simulation.js';
import { makeAutopilot } from '../../src/sim/autopilot.js';
import { TRACTORS } from '../../src/config/tractors.js';
import { IMPLEMENTS } from '../../src/config/implements.js';
import { FIELDS } from '../../src/config/fields.js';
const [fid, tid, iid] = process.argv.slice(2);
const sim = new Simulation({ fieldDef: FIELDS.find(f => f.id === fid), tractorDef: TRACTORS.find(f => f.id === tid), implementDef: IMPLEMENTS.find(f => f.id === iid) });
sim.assist.mode = 'off'; const ap = makeAutopilot(sim); let last = null;
while (!ap.done && sim.time < 900) { sim.step(ap.controls(DT)); sim.events.length = 0; sim.strokes.length = 0; if (ap._target && ap._target !== last) { last = ap._target; console.log('cleanup at t', sim.time.toFixed(0), 'prog', (sim.field.progress * 100).toFixed(2), JSON.stringify(sim.field.remainingPatches().slice(0, 6).map(p => [+p.x.toFixed(1), +p.z.toFixed(1), +p.area.toFixed(1), +(p.maxX - p.minX).toFixed(1), +(p.maxZ - p.minZ).toFixed(1)]))); } }
