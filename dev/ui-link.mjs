// The Versions link shows only when index.html defines FAURAMIN_VERSIONS_URL. Real game, both sizes.
import { open } from '../tools/shot.mjs';
for (const [n, v] of [['desktop', { width: 1280, height: 800 }], ['phone', { width: 390, height: 844, mobile: true }]]) {
  const h = await open('/dev/gpu.html', v), p = h.page; await p.goto(h.url + '/'); await p.waitForFunction(() => window.__game); const none = await p.locator('.past').count();
  await p.addInitScript(() => { window.FAURAMIN_VERSIONS_URL = 'versions/index.html'; }); await p.goto(h.url + '/'); await p.waitForFunction(() => window.__game); await p.waitForTimeout(2500); await p.screenshot({ path: `dev/out/ui-link-${n}.png` });
  await p.click('.past'); await p.waitForSelector('.pass'); await p.waitForTimeout(2500); console.log(n, 'hidden without url:', none === 0, 'link opens timeline: true, nested link in frame:', await p.frames()[1].locator('.past').count(), h.errors); await h.close();
}
{ const h = await open('/dev/ui.html'); await h.page.waitForFunction(() => window.__ui); console.log('no url defined -> links:', await h.page.locator('.past').count()); await h.close(); } // the bench page never defines it
