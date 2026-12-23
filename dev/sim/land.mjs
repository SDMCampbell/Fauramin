import { DT, mk, run, ready } from '../../tests/sim-helpers.mjs';
import { makeCue, turnInCue } from '../../src/sim/predict.js';
const mode = process.argv[2] || 'soft', x0 = +(process.argv[3] ?? -32.1), early = +(process.argv[4] ?? 0.18), tr = process.argv[5] || 'verdant', im = process.argv[6] || 'talon16';
const sim = mk(tr, im, 'paddock', mode), v = sim.vehicle, imp = sim.implement, cue = makeCue();
ready(sim, x0, 20, 0);
let pressed = null, rel = null; const W = imp.def.width / 2;
run(sim, 11, (c, s, t) => {
  c.steer = 0;
  if (pressed === null && turnInCue(cue, s.field, v, imp, 1) && cue.early <= early) pressed = t;
  if (pressed !== null && rel === null) { c.steer = 1; if (s.assist.state.turnIn === 2) rel = t + 0.25; } else if (rel !== null && t < rel) c.steer = 1;
}, (s, t) => { if (pressed !== null && Math.round(t / DT) % 30 === 0) { const a = s.assist, st = a.state; console.log(t.toFixed(2), 'x', v.x.toFixed(1), 'yaw', (v.yaw * 57.3).toFixed(1), 'tip past edge', (-32 - (imp.z + W * Math.sin(imp.yaw))).toFixed(2), 'ti', st.turnIn, 'lam', a._tiLam.toFixed(2), 'kind', st.kind, st.side, 'err', st.error.toFixed(2), 'dev', st.dev.toFixed(2), 'str', st.strength.toFixed(2), 'wheel', v.steer.toFixed(3), 'v', v.v.toFixed(1)); } });
