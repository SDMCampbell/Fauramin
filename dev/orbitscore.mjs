// real key events: hold D before a pole; print orbit/line/corner events. usage: node dev/orbitscore.mjs <base>
import { open } from '../tools/shot.mjs';
const base = process.argv[2] ?? '/'; const h = await open(base + '?play', { width: 1280, height: 800 }), { page } = h, k = page.keyboard;
await page.waitForFunction(() => window.__game?.mode === 'play');
await page.evaluate(() => { window.__ev = []; const s = __game.sim, st = s.step.bind(s); s.step = (c, d) => { const n = s.events.length; st(c, d); for (let i = n; i < s.events.length; i++) { const e = s.events[i]; if (/orbit|corner|bump/.test(e.type)) __ev.push([e.type, e.label, +(e.quality ?? 0).toFixed(2)].join(' ')); } }; });
await page.waitForTimeout(300); await k.press('f'); await page.waitForTimeout(3300); await k.press('Space'); await page.waitForTimeout(800); await k.down('w');
await page.waitForFunction(() => __game.sim.vehicle.z < 105 + 9, null, { polling: 'raf', timeout: 20000 }); await k.down('d'); await page.waitForTimeout(9500); await page.screenshot({ path: 'dev/out/play/orbitscore.png' }); await k.up('d'); await page.waitForTimeout(1500);
console.log(base, JSON.stringify(await page.evaluate(() => __ev)), h.errors.slice(0, 3)); await h.close();
