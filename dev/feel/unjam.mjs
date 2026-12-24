// Drive every tractor into a pole at many angles until wedged, then hold Back up: how far clear does it get, and does it then drive past?
import { DT, mk, ready } from '../../tests/sim-helpers.mjs'; import { Easy } from '../../src/sim/easy.js';
for (const [t, i] of [['goliath', 'leviathan24'], ['verdant', 'talon16'], ['rustler', 'ripsaw10'], ['bluebell', 'featherbed6']]) {
  let stuck = 0, freed = 0, n = 0, worst = 99, late = 0;
  for (let off = -11; off <= 11; off += 1) for (const st of [-0.8, 0, 0.8]) {
    const sim = mk(t, i, 'paddock', 'soft'), e = new Easy(); ready(sim, off, 20, 0); n++; let when = 0;
    const go = (secs, steer, back, until) => { for (let k = 0; k < secs * 60; k++) { const c = e.controls({ steer, held: true, speed: back ? -1 : null }, sim, 1 / 60); sim.step(c); sim.step(c); sim.events.length = 0; sim.strokes.length = 0; if (until?.()) { when = k / 60; return true; } } return false; };
    if (!go(12, st * (sim.vehicle.z < 12 ? 1 : 0), false, () => e.stalled)) continue; stuck++; if (when > 8) late++;
    const x = sim.vehicle.x, z = sim.vehicle.z; go(1.8, 0, true); const d = Math.hypot(sim.vehicle.x - x, sim.vehicle.z - z); worst = Math.min(worst, d); if (d > 2) freed++;
  }
  console.log(t, i, `runs ${n} wedged ${stuck} freed by 1.8 s of Back up ${freed}, least ${worst.toFixed(1)} m`);
}
