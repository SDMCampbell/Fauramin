// Plays with REAL keyboard events in real time: fold, lower, drive, timelapse, steer, orbit a pole by holding D, pause/resume.
import { open } from '../tools/shot.mjs';
const h = await open('/?play&field=' + (process.argv[2] ?? 'windrow'), { width: 1280, height: 800 }), { page } = h, k = page.keyboard;
const st = () => page.evaluate(() => { const g = __game, s = g.sim, v = s.vehicle; return { mode: g.mode, ts: +g.timeScale.toFixed(2), fps: +g.fps.toFixed(0), x: +v.x.toFixed(2), z: +v.z.toFixed(2), yaw: +v.yaw.toFixed(3), v: +v.v.toFixed(2), work: s.implement.working, p: +s.field.progress.toFixed(4), a: s.assist.state.kind + ':' + s.assist.state.engaged, orbits: s.score.stats.orbits }; });
const log = async (n) => console.log(n.padEnd(10), JSON.stringify(await st()));
try {
  await page.waitForFunction(() => window.__game?.mode === 'play'); await page.waitForTimeout(400);
  await k.press('f'); await page.waitForTimeout(3300); await k.press('Space'); await page.waitForTimeout(900); await log('unfolded');
  await k.down('w'); await page.waitForTimeout(2500); await log('driving'); await page.screenshot({ path: 'dev/out/play/keys-1.png' });
  // wait until the implement is level with the first pole, then hold D
  await page.evaluate(() => { window.__ev = []; const s = __game.sim; });
  await page.waitForFunction(() => { const s = __game.sim, o = s.field.def.obstacles[0]; return s.vehicle.z < o.z + 3; }, null, { polling: 'raf', timeout: 20000 });
  await k.down('d'); await log('turn-in'); const t0 = Date.now(); let far = 0;
  for (let i = 0; i < 5; i++) { await page.waitForTimeout(1500); await log('orbit ' + i); if (i % 2 === 0) await page.screenshot({ path: `dev/out/play/keys-o${i}.png` }); }
  await k.up('d'); await k.down('Shift'); await page.waitForTimeout(1200); await log('timelapse'); await page.screenshot({ path: 'dev/out/play/keys-boost.png' }); await k.up('Shift'); await k.up('w');
  await k.press('Escape'); await page.waitForTimeout(400); await log('paused'); await page.screenshot({ path: 'dev/out/play/keys-pause.png' });
  await k.press('Escape'); await page.waitForTimeout(300); await log('resumed'); await k.press('r'); await page.waitForTimeout(200); await log('reset');
} catch (e) { console.log('FAIL', e.message.slice(0, 400)); await log('at-fail').catch(() => {}); }
console.log('errors', [...new Set(h.errors)].slice(0, 8)); await h.close();
