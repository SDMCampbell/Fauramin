// A whole small field on the phone build, started from the title, steering through the touch input only; then the finish and the timelapse.
import { open } from '../tools/shot.mjs';
const h = await open('/dist/index.html?field=paddock', { width: 390, height: 844, mobile: true }), { page } = h;
await page.waitForFunction(() => window.__game?.mode === 'title'); await page.waitForTimeout(1200); await page.getByRole('button', { name: /^start/i }).first().tap(); await page.waitForFunction(() => __game.mode === 'play');
await page.evaluate(() => { __game.manual(true); __game.setPilot(true); }); // borrow a route...
const r = await page.evaluate(async () => { const g = __game, T = g.input.touch; let p = null; { const P = g.sim; g.frame(0); }
  const pilot = await new Promise((ok) => ok(g.pilotFor(g.sim))); g.setPilot(false); let t = 0; T.tap = true;
  g.sim.score.stats.drifts = 3; for (; t < 300 && g.mode === 'play'; t += 1 / 60) { const s = g.sim.finished ? 0 : pilot.controls(g.timeScale / 60).steer; T.steer = Math.abs(s) < 0.06 ? 0 : s; T.held = T.steer !== 0; g.frame(1 / 60); if (Math.round(t * 60) % 300 === 0) await new Promise(requestAnimationFrame); } return { mode: g.mode, real: t.toFixed(0), game: g.sim.time.toFixed(0), progress: g.sim.field.progress }; });
console.log(JSON.stringify(r)); await page.evaluate(() => __game.manual(false)); await page.waitForTimeout(1500); await page.screenshot({ path: 'dev/out/play/phone-finish.png' });
await page.getByRole('button', { name: /timelapse/i }).tap({ timeout: 3000 }); await page.waitForTimeout(1500); console.log('timelapse', await page.evaluate(() => [__game.mode, +__game.timeScale.toFixed(1)])); console.log('errors', h.errors.slice(0, 4)); await h.close();
