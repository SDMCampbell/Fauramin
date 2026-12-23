// Agile Loops bookkeeping. Past versions are kept as notes in CHANGELOG.md, not as playable copies; git holds the old code.
//   node tools/loop.mjs start <N>
//   node tools/loop.mjs finish <N> '<json: {title,hypothesis,outcome,note,brief}>'
// finish = write the notes, then advance the counter (in that order).
import { readFileSync, writeFileSync, renameSync, existsSync } from 'node:fs';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (f) => path.join(root, f);
const write = (f, d) => { writeFileSync(at(f + '.tmp'), d); renameSync(at(f + '.tmp'), at(f)); };
const readState = () => JSON.parse(readFileSync(at('iteration-state.json'), 'utf8'));
const saveState = (s) => { s.updated = new Date().toISOString(); write('iteration-state.json', JSON.stringify(s, null, 2) + '\n'); };
const HEAD = '# Changelog\n\nWhat changed in each version, newest first.\n';

export function entry(n, { title, hypothesis, outcome = 'kept', note }, date = new Date().toISOString().slice(0, 10)) {
  return `## Version ${n}: ${title}\n\n${date}, ${outcome}\n\n${note}\n${hypothesis ? `\n**Idea tested:** ${hypothesis}\n` : ''}`;
}
/** Adds a version's notes at the top, or replaces them if that version is already there. */
export function addNotes(text, n, body) {
  const parts = (text || HEAD).split(/^(?=## Version )/m), head = parts.shift().trimEnd() + '\n';
  const rest = parts.filter((p) => !p.startsWith(`## Version ${n}:`)).map((p) => p.trimEnd() + '\n'), num = (p) => Number(p.match(/^## Version (\d+)/)[1]);
  return [head, ...[...rest, body].sort((a, b) => num(b) - num(a))].join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, n, json] = process.argv.slice(2), N = Number(n);
  if (!Number.isInteger(N) || !['start', 'finish'].includes(cmd)) { console.error('usage: node tools/loop.mjs start|finish <N> [json]'); process.exit(1); }
  const s = readState();
  if (cmd === 'start') { s.in_progress_round = { version: N, started: new Date().toISOString(), step: 1 }; saveState(s); console.log('started', N); }
  else {
    const e = JSON.parse(json); if (!e.title || !e.note) throw new Error('a version needs a title and a note');
    write('CHANGELOG.md', addNotes(existsSync(at('CHANGELOG.md')) ? readFileSync(at('CHANGELOG.md'), 'utf8') : '', N, entry(N, e)));
    if (e.brief) s.next_round_brief = e.brief;
    s.last_completed_version = N; if (e.outcome !== 'discarded') s.strongest_version = N; s.in_progress_round = null; saveState(s);
    console.log('finished', N, e.outcome ?? 'kept', 'strongest', s.strongest_version);
  }
}
