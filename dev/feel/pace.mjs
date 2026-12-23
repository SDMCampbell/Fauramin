// real keys: does timelapse slow down for hand steering, come back on the straight, and stay fast round an assisted orbit?
import { open } from '../../tools/shot.mjs';
const h = await open('/dist/index.html?play&field=windrow', { width: 1280, height: 800 }), { page } = h, k = page.keyboard;
const log = (n) => page.evaluate((n) => { const g = __game, a = g.sim.assist.state; return `${n}: pace ${g.timeScale.toFixed(2)}x assist ${a.kind}:${a.engaged} progress ${(g.sim.field.progress * 100).toFixed(2)}%`; }, n).then((s) => console.log(s));
await page.waitForFunction(() => window.__game?.mode === 'play'); await page.waitForTimeout(400);
await k.press('f'); await page.waitForTimeout(3300); await k.press('Space'); await page.waitForTimeout(900); await k.down('w'); await page.waitForTimeout(1500); await k.down('Shift');
await page.waitForFunction(() => __game.timeScale > 3.8); await log('straight');
await page.waitForFunction(() => { const s = __game.sim, o = s.field.def.obstacles[0]; return s.vehicle.z < o.z + 8; }, null, { polling: 'raf', timeout: 20000 });
await k.down('d'); await page.waitForTimeout(150); await log('turn just started'); await page.waitForTimeout(1500); await log('held orbit'); await page.waitForTimeout(1500); await log('held orbit later'); await k.up('d');
await k.down('a'); await page.waitForTimeout(450); await log('steering by hand'); await k.up('a'); await page.waitForTimeout(1300); await log('straight again');
console.log('errors', h.errors.slice(0, 3)); await h.close();
