import { DT, mk, run, ready } from '../../tests/sim-helpers.mjs';
for (const [x, pz] of [[-11.5, 0.5], [-11.5, 11], [-11.5, 8], [-9.7, 8], [-10.41, 22]]) {
  const sim = mk('verdant', 'talon16', 'paddock', 'soft'); ready(sim, x, 31, 0);
  let on = false, out = 0, inn = 0, bumps = 0, grabbed = false;
  const tipR = (s) => Math.hypot(s.implement.x + 8 * Math.cos(s.implement.yaw), s.implement.z - 8 * Math.sin(s.implement.yaw));
  run(sim, 14, (c, s) => { if (s.vehicle.z < pz) on = true; c.steer = on ? 1 : 0; }, (s) => { for (const e of s.events) if (e.type === 'bump') bumps++; if (s.assist.state.kind === 'orbit' && s.assist.state.strength > 0.5) grabbed = true; if (on && (s.implement.z < 0 || s.implement.x > 0)) { out = Math.max(out, tipR(s) - 3.4); inn = Math.max(inn, 3.4 - tipR(s)); } });
  console.log(x, pz, 'grabbed', grabbed, 'out', out.toFixed(2), 'in', inn.toFixed(2), 'bumps', bumps);
}
