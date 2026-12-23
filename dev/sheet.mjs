// Contact sheet of screenshots. usage: node dev/sheet.mjs out.png cols a.png b.png ...
import { chromium } from 'playwright-core'; import { readFileSync } from 'node:fs';
const [out, cols, ...f] = process.argv.slice(2), b = await chromium.launch({ channel: 'chrome', headless: true }), p = await b.newPage();
await p.setContent(`<body style="margin:0;background:#888"><div id=g style="display:grid;gap:6px;width:max-content;grid-template-columns:repeat(${cols},auto)">${f.map((x) => `<img src="data:image/png;base64,${readFileSync(x).toString('base64')}">`).join('')}</div>`); await p.locator('#g').screenshot({ path: out }); await b.close();
