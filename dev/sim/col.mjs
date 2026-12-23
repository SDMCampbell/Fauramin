import { mk, run } from '../../tests/sim-helpers.mjs';
for (const t of ['verdant', 'goliath', 'rustler', 'bluebell']) {
const sim = mk(t, 'heritage5', 'paddock');
sim.vehicle.reset({ x: 0.9, z: 25, yaw: 0 }); sim.implement.reset(sim.vehicle);
let b = [], minV = 99;
run(sim, 9, null, (s, tt) => { for (const e of s.events) if (e.type === 'bump') b.push(tt.toFixed(2) + ':' + e.speed.toFixed(1)); if (tt > 3) minV = Math.min(minV, s.vehicle.v); });
console.log(t, b.join(' '), 'end', sim.vehicle.x.toFixed(1), sim.vehicle.z.toFixed(1), (sim.vehicle.yaw * 57.3).toFixed(0), 'minV', minV.toFixed(2));
}
