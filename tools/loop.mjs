// Agile Loops bookkeeping.
//   node tools/loop.mjs start <N>
//   node tools/loop.mjs finish <N> '<json: {title,direction,hypothesis,outcome,featured,note,brief}>'
// finish = build snapshot versions/vN, append to timeline, advance the counter (in that order).
import { readFileSync, writeFileSync, renameSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(root, ...p);
const read = (f) => JSON.parse(readFileSync(at(f), 'utf8'));
const write = (f, d) => { writeFileSync(at(f + '.tmp'), d); renameSync(at(f + '.tmp'), at(f)); };
const saveState = (s) => { s.updated = new Date().toISOString(); write('iteration-state.json', JSON.stringify(s, null, 2)); };
// timeline.js mirrors timeline.json so the timeline page works from file:// (no fetch)
const saveTimeline = (t) => { const j = JSON.stringify(t, null, 2); write('versions/timeline.json', j); write('versions/timeline.js', `window.FAURAMIN_TIMELINE = ${j};\n`); };
const [cmd, n, json] = process.argv.slice(2), N = Number(n);
if (cmd === 'start') { const s = read('iteration-state.json'); s.in_progress_round = { version: N, started: new Date().toISOString(), step: 1 }; saveState(s); console.log('started', N); }
if (cmd === 'finish') {
  const e = JSON.parse(json), s = read('iteration-state.json'), t = existsSync(at('versions/timeline.json')) ? read('versions/timeline.json') : { current_best: 0, versions: [] };
  mkdirSync(at('versions'), { recursive: true });
  execFileSync(process.execPath, [at('tools/build.mjs'), `versions/v${N}`], { cwd: root, stdio: 'inherit' });
  const { brief, ...entry } = e;
  t.versions = t.versions.filter((v) => v.version !== N);
  t.versions.push({ version: N, cycle: N === 0 ? 0 : Math.ceil((N - s.run_start_version) / s.settings.rounds_per_cycle), ...entry, path: `versions/v${N}/index.html`, date: new Date().toISOString().slice(0, 10) });
  if (e.outcome !== 'discarded') t.current_best = N;
  saveTimeline(t);
  if (brief) s.next_round_brief = brief;
  s.last_completed_version = N; if (e.outcome !== 'discarded') s.strongest_version = N; s.in_progress_round = null; saveState(s);
  console.log('finished', N, e.outcome, 'strongest', s.strongest_version);
}
