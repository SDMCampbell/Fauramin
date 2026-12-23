import { Simulation, DT } from '../src/sim/simulation.js';
import { TRACTORS } from '../src/config/tractors.js';
import { IMPLEMENTS } from '../src/config/implements.js';
import { FIELDS } from '../src/config/fields.js';
export { DT, TRACTORS, IMPLEMENTS, FIELDS };
export const F = (id) => FIELDS.find((f) => f.id === id), Tr = (id) => TRACTORS.find((f) => f.id === id), Im = (id) => IMPLEMENTS.find((f) => f.id === id);
export function mk(t = 'verdant', im = 'talon16', f = 'paddock', mode = 'off') {
  const sim = new Simulation({ fieldDef: F(f), tractorDef: Tr(t), implementDef: Im(im) });
  sim.assist.mode = mode; return sim;
}
/** run for secs; ctl(c, sim, t) may edit controls; each(sim, t, c) is called after every step. Events/strokes are drained unless keep. */
export function run(sim, secs, ctl, each, keep) {
  const n = Math.round(secs / DT), c = { throttle: 1, steer: 0, brake: 0, boost: false, analog: false };
  for (let i = 0; i < n; i++) {
    if (ctl) ctl(c, sim, i * DT);
    sim.step(c);
    if (each) each(sim, i * DT, c);
    if (!keep) { sim.events.length = 0; sim.strokes.length = 0; }
  }
}
/** teleport, unfold and lower, standing still */
export function ready(sim, x, z, yaw = 0, lower = true) {
  sim.vehicle.reset({ x, z, yaw }); sim.implement.reset(sim.vehicle);
  if (sim.implement.T > 0 && !sim.implement.targetUnfold) sim.toggleFold();
  if (lower !== !!sim.implement.targetLower) sim.toggleLower();
  run(sim, 6, (c) => { c.throttle = 0; });
}
export const std = (a) => { const m = a.reduce((s, v) => s + v, 0) / a.length; return Math.sqrt(a.reduce((s, v) => s + (v - m) * (v - m), 0) / a.length); };
export const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
