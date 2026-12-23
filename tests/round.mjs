// Per-round check at both loop viewports: title, live orbit via pilot, HUD state, console errors. usage: node tests/round.mjs <tag> [base url path]
import { open } from '../tools/shot.mjs';
const [tag, base = '/'] = process.argv.slice(2);
await Promise.all([['d', { width: 1280, height: 800 }], ['m', { width: 390, height: 844, mobile: true }]].map(async ([n, vp]) => {
  const h = await open(base + '?play&auto=1', vp), { page } = h; const ev = [];
  try {
    await page.waitForFunction(() => window.__game?.mode === 'play'); await page.evaluate(() => { const g = __game; g.manual(true); g.run(13); g.manual(false); }); await page.waitForTimeout(1500);
    await page.screenshot({ path: `dev/out/play/${tag}-${n}-orbit.png` });
    // Tab reaches pause; Escape toggles
    await page.keyboard.press('Escape'); await page.waitForTimeout(900); const m = await page.evaluate(() => [__game.mode, document.activeElement?.textContent?.trim()]); await page.screenshot({ path: `dev/out/play/${tag}-${n}-pause.png` });
    await page.keyboard.press('Enter'); await page.waitForTimeout(300); const m2 = await page.evaluate(() => __game.mode);
    console.log(tag, n, 'pause->', JSON.stringify(m), 'enter->', m2, 'errors', [...new Set(h.errors)].slice(0, 5));
  } catch (e) { console.log(tag, n, 'FAIL', e.message.slice(0, 300)); }
  await h.close();
}));
