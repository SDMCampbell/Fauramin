// The built game must open straight from disk.
import { chromium } from 'playwright-core'; import { pathToFileURL } from 'node:url'; import path from 'node:path';
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu'] }), p = await b.newPage(); const er = [];
p.on('pageerror', (e) => er.push(String(e))); p.on('console', (m) => m.type() === 'error' && er.push(m.text()));
await p.goto(pathToFileURL(path.resolve(process.argv[2] ?? 'dist/index.html')).href); await p.waitForFunction(() => window.__game?.mode === 'title', null, { timeout: 20000 }); await p.waitForTimeout(500);
console.log('file:// ok', er); await b.close();
