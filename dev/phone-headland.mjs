// Drift turns at the end of real passes on the phone build (automatic till), pulled at different moments, both thumbs simply held until she bites. usage: node dev/phone-headland.mjs
import { open } from '../tools/shot.mjs';
const h = await open('/dist/index.html?field=windrow', { width: 390, height: 844, mobile: true }), { page } = h; let bad = 0;
await page.waitForFunction(() => window.__game?.mode === 'title'); await page.waitForTimeout(1200); await page.getByRole('button', { name: /^start/i }).first().tap(); await page.waitForTimeout(600);
const rows = await page.evaluate(() => { const g = __game, T = g.input.touch, s = g.sim, v = s.vehicle, im = s.implement, out = []; g.manual(true); T.tap = true; const run = (sec, f) => { for (let t = 0; t < sec; t += 1 / 60) { g.frame(1 / 60); if (f?.(t)) return true; } return false; };
  run(0.2); let x = 6;
  for (const [end, dir] of [[-133, 1], [-139, 1], [-145, 1], [-151, 1], [-133, -1], [-145, -1]]) {
    s.field.reset?.(); s.reset(); g.surface.reset(); T.tap = true; run(0.1); if (!im.targetUnfold) im.setFold(true); v.reset({ x, z: -70, yaw: 0 }); im.reset(v); im.setFold(true); run(4.5);
    T.held = false; T.steer = 0; if (!run(20, () => v.z < end)) { out.push({ end, dir, err: 'never got there', z: v.z, v: v.v }); continue; }
    const x0 = v.x, v0 = v.v, w0 = im.working; let at = null, most = 0, gold = false, ev = null, bump = s.score.stats.bumps; T.held = true; T.steer = dir; T.hand = true; run(12, (t) => { most = Math.max(most, Math.abs(v.slide)); if (at === null) gold ||= g.guide.debug.aimGold > 0.7; if (at === null && s.assist.fit.notch > 0) at = t; if (at !== null && t - at > 0.45) { T.hand = false; T.steer = 0; T.held = false; } if (at === null && t > 8) { T.hand = false; T.steer = 0; T.held = false; } });
    out.push({ end, dir, start: +v0.toFixed(1), working: w0, slide: +(most * 57).toFixed(0), bite: at && +at.toFixed(1), gold, off: +((v.x - x0) * dir - 15.9).toFixed(2), drifts: s.score.stats.drifts, bumps: s.score.stats.bumps - bump, down: im.working });
  } return out; });
console.table(rows); for (const r of rows) if (!(Math.abs(r.off) < 0.25 && r.bumps === 0)) bad++; console.log('errors', h.errors.slice(0, 4), bad ? `${bad} FAILED` : 'ALL PASS'); await page.screenshot({ path: 'dev/out/play/headland.png' }); await h.close();
