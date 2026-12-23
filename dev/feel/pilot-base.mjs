// The autopilot's own score on a field, as the yardstick for dev/feel/thumb.mjs (which borrows its route).
import { DT, mk } from '../../tests/sim-helpers.mjs'; import { makeAutopilot } from '../../src/sim/autopilot.js';
const [f, t, i] = process.argv.slice(2), sim = mk(t, i, f, 'soft'), p = makeAutopilot(sim), L = []; while (!sim.finished && sim.time < 1500) { sim.step({ ...p.controls(DT), analog: true }); for (const e of sim.events) if (e.type === 'line') L.push(e.quality); sim.events.length = 0; sim.strokes.length = 0; }
console.log('autopilot', f, t, i, sim.time.toFixed(0) + 's', 'eff', sim.score.stats.efficiency.toFixed(2), 'lines', L.length, (L.reduce((a, b) => a + b, 0) / L.length).toFixed(2));
