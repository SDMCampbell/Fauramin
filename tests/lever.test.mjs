import test from 'node:test'; import assert from 'node:assert/strict'; import { Lever, SLOTS, HOME, LEVER } from '../src/ui/lever.js';
const LEN = 186, slide = (l, dx, up, n = 20) => { let hit = false; for (let k = 0; k < n; k++) hit = l.move(dx / n, up / n, LEN) || hit; return hit; }, idle = (l, s) => { for (let t = 0; t < s; t += 1 / 60) l.step(1 / 60); };
test('starts at home, where the tractor looks after the speed; slots alternate sides', () => { const l = new Lever(); assert.equal(l.speed, null); idle(l, 5); assert.equal(l.slot, HOME); SLOTS.forEach((s, i) => i && assert.equal(s.side, -SLOTS[i - 1].side)); });
test('a sideways push drops it into the nearest slot on that side, and it stays there', () => {
  for (const s of SLOTS) for (const off of [-0.15, 0, 0.15]) for (const n of [3, 20, 40]) { const l = new Lever(); l.grab(Math.max(-0.1, Math.min(1, s.u + off))); assert.ok(slide(l, s.side * 26, 0, n), `${s.u} ${off} ${n}`); assert.equal(l.speed, SLOTS.indexOf(s) === HOME ? null : s.u); l.release(); idle(l, 30); assert.equal(l.u, s.u); assert.ok(l.slot !== null); }
});
test('left out of a slot it waits a moment, then goes home by itself', () => {
  for (const u of [-0.8, 0.1, 0.9]) { const l = new Lever(); l.grab(u); idle(l, 9); assert.equal(l.u, u, 'not while it is held'); l.release(); idle(l, 1); assert.equal(l.u, u); idle(l, 1.3); assert.equal(l.slot, HOME, `from ${u}`); assert.equal(l.speed, null); }
});
test('a thumb swinging in an arc does not fall into a slot; slow or fast', () => {
  for (const r of [230, 320]) for (const dir of [1, -1]) for (const n of [6, 40, 200]) { const l = new Lever(); l.grab(-0.9); let px = 0, py = 0; for (let k = 1; k <= n; k++) { const a = (k / n) * 150 / r, x = Math.round(dir * r * (1 - Math.cos(a))), y = Math.round(r * Math.sin(a)); l.move(x - px, y - py, LEN); px = x; py = y; assert.equal(l.slot, null, `r ${r} n ${n} k ${k}`); } assert.ok(l.u > 0.5); }
});
test('up and down pulls it out of a slot, a small wobble does not, and across takes it back to the rail', () => {
  const l = new Lever(); l.grab(); slide(l, 0, 6); slide(l, 0, -6); assert.equal(l.slot, HOME); slide(l, 0, 40); assert.equal(l.slot, null); assert.ok(l.u > 0.8, String(l.u));
  l.reset(); l.grab(); slide(l, -14, 0); assert.equal(l.slot, null); assert.equal(l.u, SLOTS[HOME].u); slide(l, -14, 0); assert.ok(l.slot !== null && l.side === -1);
});
test('reverse never latches', () => { for (const d of [1, -1]) { const l = new Lever(); l.grab(-0.6); assert.equal(slide(l, d * 60, 0), false); assert.equal(l.slot, null); } assert.ok(LEVER.wait >= 1 && LEVER.wait <= 2); });
