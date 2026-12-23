// Phone-sized run with real touch events: tap Start, Unfold, Lower, push throttle, steer with left thumb.
import { open } from '../tools/shot.mjs';
const h = await open('/', { width: 390, height: 844, mobile: true }), { page, ctx } = h, c = await ctx.newCDPSession(page);
const touch = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
const st = () => page.evaluate(() => { const g = __game, v = g.sim.vehicle; return { mode: g.mode, v: +v.v.toFixed(2), x: +v.x.toFixed(1), z: +v.z.toFixed(1), yaw: +v.yaw.toFixed(3), work: g.sim.implement.working, p: +g.sim.field.progress.toFixed(4), fps: +g.fps.toFixed(0) }; });
try {
  await page.waitForFunction(() => window.__game?.mode === 'title'); await page.waitForTimeout(1500);
  await page.getByRole('button', { name: /^start/i }).first().tap(); await page.waitForTimeout(900);
  await page.getByRole('button', { name: /unfold/i }).first().tap(); await page.waitForTimeout(3300);
  await page.getByRole('button', { name: /lower/i }).first().tap(); await page.waitForTimeout(900); console.log(JSON.stringify(await st()));
  await touch('touchStart', [[737 / 2 + 0, 733, 1]]); for (let y = 733; y > 600; y -= 12) await touch('touchMove', [[368, y, 1]]); await touch('touchEnd', []);
  await page.waitForTimeout(4000); console.log(JSON.stringify(await st())); await page.screenshot({ path: 'dev/out/play/touch-1.png' });
  await touch('touchStart', [[76, 752, 2]]); for (let x = 76; x < 130; x += 6) await touch('touchMove', [[x, 752, 2]]); await page.waitForTimeout(1800); console.log(JSON.stringify(await st())); await page.screenshot({ path: 'dev/out/play/touch-2.png' }); await touch('touchEnd', []);
} catch (e) { console.log('FAIL', e.message.slice(0, 400), JSON.stringify(await st().catch(() => 0))); }
console.log('errors', [...new Set(h.errors)].slice(0, 6)); await h.close();
