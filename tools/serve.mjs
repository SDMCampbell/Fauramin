// Dev server: static files, plus /bundle/<path>.js -> esbuild bundle of that entry (always fresh).
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { buildEntry } from './build.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
export function serve(port = 0) {
  const srv = http.createServer(async (q, r) => {
    try {
      let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
      if (p === '/game.js') p = '/bundle/src/main.js';
      if (p.startsWith('/bundle/')) {
        const js = await buildEntry(p.slice(8));
        r.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'no-store' }); return r.end(js);
      }
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(root, p);
      if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
      let b = await readFile(f);
      if (f === path.join(root, 'index.html')) b = b.toString().replace('src="dist/game.js"', 'src="game.js"'); // develop against live source, not the last build
      r.writeHead(200, { 'content-type': MIME[path.extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); r.end(b);
    } catch (e) { r.writeHead(e.code === 'ENOENT' ? 404 : 500, { 'content-type': 'text/plain' }); r.end(String(e.message ?? e)); }
  });
  return new Promise((ok) => srv.listen(port, '127.0.0.1', () => ok({ srv, port: srv.address().port, url: `http://127.0.0.1:${srv.address().port}` })));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const s = await serve(Number(process.env.PORT ?? 5180)); console.log('Fauramin dev server ->', s.url);
}
