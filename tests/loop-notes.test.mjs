import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs'; import { entry, addNotes } from '../tools/loop.mjs';
test('version notes: newest first, nothing lost, a repeat replaces its own entry only', () => {
  const now = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8'), nums = (t) => [...t.matchAll(/^## Version (\d+)/gm)].map((m) => +m[1]), had = nums(now), n = had[0] + 1;
  const one = addNotes(now, n, entry(n, { title: 'A', note: 'first' }, '2030-01-01')); assert.deepEqual(nums(one), [n, ...had]); assert.ok(one.endsWith(now.slice(now.indexOf('## Version'))));
  const two = addNotes(one, n, entry(n, { title: 'B', note: 'second' }, '2030-01-01')); assert.deepEqual(nums(two), [n, ...had]); assert.ok(!two.includes('first\n') && two.includes('second'));
  assert.deepEqual(had, [...had].sort((a, b) => b - a)); assert.deepEqual(nums(addNotes('', 0, entry(0, { title: 'x', note: 'y' }))), [0]);
});
