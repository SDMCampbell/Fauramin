import { Simulation, DT } from '../../src/sim/simulation.js';
import { makeAutopilot } from '../../src/sim/autopilot.js';
import { TRACTORS } from '../../src/config/tractors.js';
import { IMPLEMENTS } from '../../src/config/implements.js';
import { FIELDS } from '../../src/config/fields.js';
const sim = new Simulation({ fieldDef: FIELDS[1], tractorDef: TRACTORS[0], implementDef: IMPLEMENTS[0] });
sim.assist.mode = 'off'; const ap = makeAutopilot(sim);
while (!ap.done && sim.time < 900) { sim.step(ap.controls(DT)); for (const e of sim.events) if (e.type === 'corner') console.log(sim.time.toFixed(1), e.x, e.z, e.quality.toFixed(2), 'fill', e.fill.toFixed(2), 'flush', e.flush); sim.events.length = 0; sim.strokes.length = 0; }
console.log(sim.score.corners.map(c => [c.x, c.z, c.done, c.sum.map(v => v.toFixed(2)).join("/"), c.len.map(v => v.toFixed(1)).join("/"), c.filled, c.cells.length, c.cells.filter(k => sim.field.state[k] === 1).length].join(' ')).join(' | '));
{ const sim2 = new Simulation({ fieldDef: FIELDS[1], tractorDef: TRACTORS[0], implementDef: IMPLEMENTS[0] }); const ap2 = makeAutopilot(sim2); let n = 0;
while (!ap2.done && sim2.time < 900) { sim2.step(ap2.controls(DT)); sim2.events.length = 0; sim2.strokes.length = 0; if (sim2.time > 66 && n++ % 60 === 0) console.log(sim2.time.toFixed(1), 'x', sim2.vehicle.x.toFixed(2), 'z', sim2.vehicle.z.toFixed(1), 'yaw', (sim2.vehicle.yaw * 57.3).toFixed(1), 'work', sim2.implement.working, 'ne', sim2.score.corners[2].len.map(v => v.toFixed(1)).join('/'), sim2.score.corners[2].sum.map(v => v.toFixed(2)).join('/')); } }
