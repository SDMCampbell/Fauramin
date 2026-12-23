// Bundles src/main.js into a self-contained dist/ (opens from file:// too).
// usage: node tools/build.mjs [outDir] ; also exports buildEntry() for the dev server
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export async function buildEntry(entry, { minify = false, write = false, outfile } = {}) {
  const r = await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'iife', target: 'es2022', minify, write, outfile,
    sourcemap: write ? false : 'inline', loader: { '.glsl': 'text', '.css': 'text' }, logLevel: 'silent' });
  return write ? null : r.outputFiles[0].text;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = path.resolve(root, process.argv[2] ?? 'dist');
  await mkdir(out, { recursive: true });
  await buildEntry('src/main.js', { minify: true, write: true, outfile: path.join(out, 'game.js') });
  // The timeline sits at <root>/versions/; link to it relative to wherever this build lives.
  const link = path.relative(out, path.join(root, 'versions/index.html')).replaceAll('\\', '/');
  await writeFile(path.join(out, 'index.html'), (await readFile(path.join(root, 'index.html'), 'utf8')).replace('"versions/index.html"', JSON.stringify(link)));
  console.log('built', out);
}
