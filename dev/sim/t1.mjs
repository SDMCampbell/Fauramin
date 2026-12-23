import { Simulation, DT } from '../../src/sim/simulation.js';
import { TRACTORS } from '../../src/config/tractors.js';
import { IMPLEMENTS } from '../../src/config/implements.js';
import { FIELDS } from '../../src/config/fields.js';
const F = id => FIELDS.find(f => f.id === id), Tr = id => TRACTORS.find(f => f.id === id), I = id => IMPLEMENTS.find(f => f.id === id);
for (const [t, im] of [['verdant','talon16'],['bluebell','featherbed6'],['bluebell','talon16'],['goliath','leviathan24'],['rustler','talon16'],['verdant','heritage5'],['verdant','ripsaw10']]) {
  const out = [];
  for (const soil of [false, true]) {
    const sim = new Simulation({ fieldDef: F('windrow'), tractorDef: Tr(t), implementDef: I(im) });
    sim.vehicle.reset({ x: 0, z: 100, yaw: 0 }); sim.implement.reset(sim.vehicle);
    const c = { throttle: 0, steer: 0 };
    if (soil) { sim.toggleFold(); sim.toggleLower(); for (let i = 0; i < 120 * 6; i++) sim.step(c); }
    c.throttle = 1; let t95 = -1, minRpm = 1;
    const ws = sim.vehicle.def.workSpeed;
    for (let i = 0; i < 120 * 12; i++) { sim.step(c); if (t95 < 0 && sim.vehicle.v >= 0.95 * ws) t95 = (i + 1) * DT; }
    const vss = sim.vehicle.v; const x = sim.vehicle.x;
    c.throttle = 0; let tc = 0; const z0 = sim.vehicle.z;
    while (sim.vehicle.v > 0.05 && tc < 60) { sim.step(c); tc += DT; }
    out.push(`${soil ? 'soil' : 'light'}: t95=${t95.toFixed(2)} vss=${vss.toFixed(2)} load=${(sim.implement.load*sim.loadScale).toFixed(2)} coast=${tc.toFixed(1)}s/${(z0 - sim.vehicle.z).toFixed(0)}m xdrift=${x}`);
  }
  console.log(t, im, '|', out.join(' | '));
}
