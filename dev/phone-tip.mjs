// Is the drift taught at the end of the first pass, on phones and with keys? The page clock is made to follow the game's. usage: node dev/phone-tip.mjs
import { open } from '../tools/shot.mjs';
let bad = 0;
await Promise.all([['phone', { width: 390, height: 844, mobile: true }], ['landscape', { width: 844, height: 390, mobile: true }], ['keys', { width: 1280, height: 800 }]].map(async ([kind, size]) => {
  const h = await open('/dist/index.html?field=windrow', size), { page } = h, ok = (n, v, x) => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', kind, n, v ? '' : JSON.stringify(x)); };
  await page.waitForFunction(() => window.__game?.mode === 'title'); await page.waitForTimeout(1200); await page.getByRole('button', { name: /^start/i }).first().click(); await page.waitForTimeout(500);
  await page.evaluate(() => { const g = __game; g.manual(true); let t = performance.now(); performance.now = () => t; window.go = (sec, stop) => { for (let k = 0; k < sec * 60; k++) { t += 1000 / 60; g.frame(1 / 60); if (stop?.()) return true; } return false; }; });
  const tip = () => page.evaluate(() => { const e = document.querySelector('.prompt'); return { on: e.classList.contains('on'), text: e.textContent, coach: !!document.querySelector('.s-drift.coach') }; });
  if (kind === 'keys') { await page.keyboard.press('f'); await page.evaluate(() => go(5)); await page.keyboard.press('Space'); await page.keyboard.down('w'); } else await page.evaluate(() => { __game.input.touch.tap = true; go(5); });
  await page.evaluate(() => { const g = __game, T = g.input.touch, v = g.sim.vehicle, im = g.sim.implement; v.reset({ x: 6, z: 60, yaw: 0 }); im.reset(v); im.setFold(true); go(5); if (g.easy.started) { T.held = true; T.steer = 0.2; go(1); T.steer = -0.2; go(1); T.held = false; T.steer = 0; go(4); } });
  if (kind === 'keys') { for (const k of ['d', 'a']) { await page.keyboard.down(k); await page.evaluate(() => go(1.3)); await page.keyboard.up(k); } await page.evaluate(() => go(1)); }
  const mid = await tip(); ok('nothing about drifting in mid field', !(mid.on && /drift/i.test(mid.text)), mid);
  await page.evaluate(() => { const v = __game.sim.vehicle; v.yaw = 0; go(40, () => v.z < -126); go(0.6); }); const end = await tip(); ok('taught at the end of the pass', end.on && /drift/i.test(end.text) && (kind === 'keys' || end.coach), end); await page.waitForTimeout(250); await page.screenshot({ path: `dev/out/play/tip-${kind}.png` });
  if (kind === 'keys') { await page.keyboard.down('d'); await page.keyboard.down('e'); } await page.evaluate((k) => { const T = __game.input.touch; if (!k) { T.held = T.hand = true; T.steer = 1; } go(1.5); }, kind === 'keys'); const did = await tip(); ok('gone once she has drifted', !(did.on && /drift/i.test(did.text)) && !did.coach, did);
  if (h.errors.length) { bad++; console.log(kind, h.errors.slice(0, 3)); } await h.close();
})); console.log(bad ? `${bad} FAILED` : 'ALL PASS');
