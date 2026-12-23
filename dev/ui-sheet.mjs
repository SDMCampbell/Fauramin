// Contact sheet: node dev/ui-sheet.mjs out.png height cols a.png b.png ... (names inside dev/out)
import { open } from '../tools/shot.mjs';
const [out, H, C, ...f] = process.argv.slice(2); const h = await open('/dev/gpu.html', { width: 1900, height: 1000 });
await h.page.setContent(`<body style="margin:0;background:#fff;display:inline-grid;grid-template-columns:repeat(${C},auto);gap:8px">${f.map((n) => `<img height=${H} src="${h.url}/dev/out/${n}">`).join('')}`); await h.page.waitForLoadState('networkidle');
await (await h.page.$('body')).screenshot({ path: `dev/out/${out}` }); await h.close();
