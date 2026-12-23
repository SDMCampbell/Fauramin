// node dev/models.mjs [sheet[:arg[:arg]] ...]  -> dev/out/models-*.png
import { open } from '../tools/shot.mjs';
const all = ['tractors', 'implements', 'unfold', 'unfold:leviathan24:goliath', 'foldside', 'artic', 'flip', 'fx', 'fx:talon16:verdant:drop', 'fx:talon16:verdant:perfect', 'fx:talon16:verdant:complete'];
const h = await open('/dev/models.html'); try {
  await h.page.waitForFunction('window.ready', null, { timeout: 15000 }).catch(() => {});
  for (const a of process.argv.length > 2 ? process.argv.slice(2) : all) { const [n, ...r] = a.split(':'); if (n === 'clash' || n === 'info') { console.log((await h.page.evaluate((n) => (n === 'clash' ? window.clash() : [JSON.stringify(window.info)]), n)).join('\n')); continue; } if (n === 'leak' || n === 'cost') { console.log(n, JSON.stringify(await h.page.evaluate((n) => window[n](), n))); continue; } if (n === 'times') { console.log(await h.page.evaluate(() => window.buildTimes())); continue; } console.log(a, await h.page.evaluate(([n, r]) => window.sheet(n, ...r), [n, r])); await h.page.locator('#out').screenshot({ path: `dev/out/models-${a.replaceAll(':', '-')}.png` }); }
} catch (e) { console.log(String(e).slice(0, 1500)); } finally { console.log(h.errors.slice(0, 6).map((e) => e.slice(0, 1200))); await h.close(); }
