// Keyboard player who presses Start on the title screen like anyone would: is the steering help really working?
import { open } from '../tools/shot.mjs';
const h = await open((process.argv[2] ?? '/dist/index.html') + '?field=windrow', { width: 1280, height: 800 }), { page } = h, k = page.keyboard; let bad = 0; const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, v ? '' : JSON.stringify(x)); };
const run = (sec, stop) => page.evaluate(([sec, stop]) => { const g = __game, f = stop ? new Function('g', 'return ' + stop) : null; g.manual(true); for (let t = 0; t < sec; t += 1 / 60) { g.frame(1 / 60); if (f?.(g)) return true; } return false; }, [sec, stop]);
await page.waitForFunction(() => window.__game?.mode === 'title'); await page.waitForTimeout(1200); await k.press('Enter'); await page.waitForFunction(() => __game.mode === 'play');
await k.press('f'); await run(3); await k.press('Space'); await run(1); await k.down('w'); await run(2.5);
ok('follows the edge', await page.evaluate(() => __game.sim.assist.state.engaged && !__game.sim._c.pilot)); await run(9, 'g.sim.vehicle.z < g.sim.fieldDef.obstacles[0].z + 5');
await k.down('d'); await run(1); ok('ring takes hold', await page.evaluate(() => __game.sim.assist.state.kind === 'orbit')); ok('circle closes', await run(16, 'g.sim.vehicle.yaw < -6.2')); await k.up('d'); ok('no bump', await page.evaluate(() => __game.sim.score.stats.bumps === 0));
await page.evaluate(() => { __game.api.menu(); __game.manual(false); }); await page.waitForTimeout(700); await page.evaluate(() => { __game.api.start(); __game.manual(true); __game.frame(1 / 60); }); ok('still on after Change machine', await page.evaluate(() => !__game.sim._c.pilot));
console.log('errors', h.errors.slice(0, 3), bad ? `${bad} FAILED` : 'ALL PASS'); await h.close();
