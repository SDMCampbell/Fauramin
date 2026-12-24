// The speed lever: a rail with slots on alternate sides. Slide it up and down the rail, push it sideways into a slot and it stays there.
// Let go of it anywhere else and, after a moment, it goes home to the slot where the tractor looks after its own speed.
// No DOM here: src/ui/touch.js feeds it finger movement and draws it. u is the speed bar of src/sim/easy.js, -1..1.
import { WORK, STOP } from '../sim/easy.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const SLOTS = [{ u: 0, side: -1 }, { u: 0.2, side: 1 }, { u: 0.4, side: -1 }, { u: WORK, side: 1 }, { u: 0.8, side: -1 }, { u: 1, side: 1 }], HOME = 3;
export const LEVER = {
  zero: 0.28,   // share of the rail that is reverse
  seg: 12,      // px of finger travel after which its direction is judged: a thumb swings in an arc, so single events cannot be trusted
  slant: 1.3,   // sideways means this many times more across than along
  wait: 1.3,    // s left alone, out of a slot, before it goes home
  glide: 1.8,   // ...at this speed (bar units per s)
  catch: 0.21,  // how far along the rail a slot reaches; slots on one side are 0.4 apart, so any push from stop upward finds one
};
const L = LEVER, Z = L.zero;
export const along = (u) => (u < 0 ? Z * (1 + u) : Z + (1 - Z) * u), unalong = (p) => clamp(p < Z ? p / Z - 1 : (p - Z) / (1 - Z), -1, 1);

export class Lever {
  constructor() { this.reset(); }
  reset() { this.u = WORK; this.slot = HOME; this.grip = false; this._wait = 0; this._x = this._y = 0; }
  /** what the driver has asked for: a place on the speed bar, or null while the lever is at home */
  get speed() { return this.slot === HOME ? null : this.slot === null && Math.abs(this.u) < STOP ? 0 : this.u; }
  get side() { return this.slot === null ? 0 : SLOTS[this.slot].side; }
  /** a finger takes hold; u: put the lever there at once */
  grab(u) { this.grip = true; this._x = this._y = 0; if (u !== undefined) { this.u = u; this.slot = null; } }
  /** finger movement in px, up = positive, on a rail `len` px long. True when it drops into a slot. */
  move(dx, up, len) {
    if (!this.grip) return false;
    this._x += dx; this._y += up; if (this.slot === null) this.u = unalong(along(this.u) + up / len);
    if (Math.hypot(this._x, this._y) < L.seg) return false;
    const x = this._x, y = this._y, across = Math.abs(x) > L.slant * Math.abs(y); this._x = this._y = 0;
    if (this.slot !== null) { // out again: along the rail, or back across it
      if (!across) { this.slot = null; this.u = unalong(along(this.u) + y / len); } else if (x * this.side < 0) this.slot = null;
      return false;
    }
    if (!across) return false;
    let best = -1; SLOTS.forEach((s, i) => { if (s.side * x > 0 && Math.abs(s.u - this.u) < (best < 0 ? L.catch : Math.abs(SLOTS[best].u - this.u))) best = i; });
    if (best < 0) return false; this.slot = best; this.u = SLOTS[best].u; return true;
  }
  release() { this.grip = false; this._wait = 0; }
  /** real seconds */
  step(dt) {
    if (this.grip || this.slot !== null || (this._wait += dt) < L.wait) return;
    const d = SLOTS[HOME].u - this.u, k = L.glide * dt; if (Math.abs(d) <= k) { this.u = SLOTS[HOME].u; this.slot = HOME; } else this.u += Math.sign(d) * k;
  }
}
