import { open } from '../tools/shot.mjs'; import { writeFileSync } from 'node:fs';
const h = await open('/dev/ui-audio.html'); const r = await h.page.evaluate(() => window.render()).catch((e) => ({ err: e.message }));
if (r.err) console.log(r.err); else { writeFileSync('dev/out/ui-audio.wav', Buffer.from(r.wav, 'base64')); console.table(r.rows); console.log('bands <60/150/400/1200/4000/+ %', 'build', r.buildMs, 'ms nan', r.nan); const bad = r.rows.filter((x) => x.peak > -0.4 || x.rms < -50); console.log(bad.length ? 'FAIL ' + bad.map((b) => b.name) : 'PASS no clipping, nothing silent'); }
console.log(h.errors); await h.close();
