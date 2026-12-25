// Keyboard, gamepad and touch in one place. Keys give raw -1/0/1 (the sim shapes them); stick and touch are analogue.
// Reverse/brake pedal (S, down, LT, touch brake) is reported as negative throttle: the sim brakes first, then backs up.
const KEYS = {
  KeyW: 'go', ArrowUp: 'go', KeyS: 'back', ArrowDown: 'back', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  ShiftLeft: 'boost', ShiftRight: 'boost', KeyE: 'hand',
};
const PRESS = { Space: 'lower', KeyF: 'fold', KeyX: 'cruise', KeyC: 'camera', KeyG: 'assist', KeyR: 'reset', Escape: 'pause', KeyP: 'pause', KeyM: 'mute' };
const ALWAYS = new Set(['pause', 'mute']); // still live while a menu is open
// Standard mapping: A lower, X fold, Y camera, B cruise, View reset, Menu pause, d-pad up assist, L3 mute
const PAD = { 0: 'lower', 2: 'fold', 3: 'camera', 1: 'cruise', 8: 'reset', 9: 'pause', 12: 'assist', 10: 'mute' };
const clamp1 = (v) => (v < -1 ? -1 : v > 1 ? 1 : v);

/** Dead zone, then a curve that is gentle around centre and still reaches full lock. */
export function stickCurve(x, dead = 0.09) {
  const a = Math.abs(x); if (a <= dead) return 0;
  const t = Math.min(1, (a - dead) / (0.97 - dead)); return Math.sign(x) * (0.38 * t + 0.62 * t * t * t);
}
/** Connected pads, or none where the browser refuses to say (it throws inside some embedded frames). */
export function gamepads() { try { return navigator.getGamepads?.() ?? []; } catch { return []; } }
/** Is this key press meant for a focused control rather than for the tractor? */
function ownedByControl(e) {
  const t = e.target; if (!t || t.nodeType !== 1 || !t.closest) return false;
  if (e.code === 'Escape') return false;
  if (t.closest('input,select,textarea,[contenteditable]')) return true;
  return !!t.closest('button,[role="button"],[role="radio"],a[href],summary') && (e.code === 'Space' || e.code === 'Enter' || e.code.startsWith('Arrow'));
}

export function createInput(target = window) {
  const held = new Set(), subs = new Map(), padWas = {}, off = [];
  const touch = { steer: 0, throttle: 0, boost: false, held: false, tap: false, speed: null, grip: false, slotted: true, hand: false }; // held to slotted: simple driving (src/sim/easy.js)
  const out = { throttle: 0, steer: 0, brake: 0, boost: false, hand: false, analog: false, device: matchMedia('(pointer: coarse)').matches ? 'touch' : 'keyboard' };
  let enabled = true, touchOn = true, boostWas = false, padSkip = true;
  const doc = target.document ?? target.ownerDocument ?? document, win = doc.defaultView ?? window;

  const emit = (a, v) => { const s = subs.get(a); if (s) for (const f of [...s]) f(v); };
  const fire = (a, v) => { if (enabled || ALWAYS.has(a)) emit(a, v); };
  function device(d) { if (out.device !== d) { out.device = d; emit('device', d); } }
  const has = (k) => { for (const c of held) if (KEYS[c] === k) return true; return false; };
  function releaseTouch() { touch.steer = touch.throttle = 0; touch.boost = touch.held = touch.tap = touch.grip = touch.hand = false; touch.speed = null; emit('touchrelease'); }
  function releaseAll() { held.clear(); releaseTouch(); padSkip = true; setBoost(false); }
  function setBoost(b) { if (b !== boostWas) { boostWas = b; emit('timelapse', b); } }

  const listen = (t, n, f, o) => { t.addEventListener(n, f, o); off.push(() => t.removeEventListener(n, f, o)); };
  listen(target, 'keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (ownedByControl(e)) return;
    const h = KEYS[e.code], p = PRESS[e.code]; if (!h && !p) return;
    if (enabled) e.preventDefault(); // no page scroll while driving
    if (e.repeat) return;
    device('keyboard');
    if (h) { if (enabled) held.add(e.code); } else fire(p);
  });
  listen(target, 'keyup', (e) => {
    held.delete(e.code);
    if (e.key === 'Shift') { held.delete('ShiftLeft'); held.delete('ShiftRight'); } // Windows drops one keyup when both were down
    if (e.key === 'Meta') held.clear(); // macOS swallows keyups while cmd is held
  });
  listen(win, 'blur', releaseAll);
  listen(doc, 'visibilitychange', () => { if (doc.hidden) releaseAll(); });
  listen(target, 'wheel', (e) => {
    if (!enabled || e.ctrlKey || e.target?.closest?.('[data-scroll]')) return;
    e.preventDefault(); fire('zoom', Math.max(-0.3, Math.min(0.3, e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1) * 0.001)));
  }, { passive: false });
  listen(target, 'pointerdown', (e) => { if (e.pointerType === 'touch') device('touch'); }, { passive: true });
  listen(target, 'contextmenu', (e) => { if (enabled) e.preventDefault(); });

  function readPad() {
    const list = gamepads();
    let g = null; for (const p of list) if (p && p.connected && (!g || p.mapping === 'standard')) { g = p; if (p.mapping === 'standard') break; }
    if (!g) return null;
    const b = (i) => g.buttons[i]?.value ?? 0;
    for (const i in PAD) { const d = b(i) > 0.5; if (d && !padWas[i] && !padSkip) { device('gamepad'); fire(PAD[i]); } padWas[i] = d; }
    padSkip = false;
    const sx = stickCurve(g.axes[0] ?? 0), nudge = b(15) > 0.5 ? 0.22 : b(14) > 0.5 ? -0.22 : 0; // d-pad sideways = fine trim
    const go = b(7), back = b(6), zoom = Math.abs(g.axes[3] ?? 0) > 0.25 ? g.axes[3] : 0;
    if (sx || nudge || go > 0.05 || back > 0.05) device('gamepad');
    if (zoom) fire('zoom', zoom * 0.02);
    return { steer: sx || nudge, throttle: (go > 0.04 ? go : 0) - (back > 0.04 ? back : 0), boost: b(5) > 0.5, hand: b(4) > 0.5 }; // RB timelapse, LB e-brake
  }

  return {
    touch, // written by the on-screen controls in src/ui/touch.js
    get enabled() { return enabled; }, get device() { return out.device; },
    sample() {
      const pad = readPad();
      if (!enabled) { out.throttle = out.steer = out.brake = 0; out.boost = out.hand = false; return out; }
      const ks = (has('right') ? 1 : 0) - (has('left') ? 1 : 0), kt = (has('go') ? 1 : 0) - (has('back') ? 1 : 0), T = touchOn ? touch : null;
      if (ks || has('left')) { out.steer = ks; out.analog = false; }
      else if (pad?.steer) { out.steer = pad.steer; out.analog = true; }
      else if (T?.steer) { out.steer = T.steer; out.analog = true; }
      else { out.steer = 0; out.analog = out.device !== 'keyboard'; }
      out.throttle = clamp1(kt || pad?.throttle || T?.throttle || 0);
      out.brake = 0; out.hand = has('hand') || !!pad?.hand || !!T?.hand;
      out.boost = has('boost') || !!pad?.boost || !!T?.boost; setBoost(out.boost);
      return out;
    },
    on(action, fn) { if (!subs.has(action)) subs.set(action, new Set()); subs.get(action).add(fn); return () => subs.get(action).delete(fn); },
    /** On-screen buttons use this so they behave exactly like a key press. */
    fire,
    setTouch(b) { touchOn = !!b; if (!b) releaseTouch(); },
    /** false while a menu is open: driving stops, only pause and mute still fire. */
    setEnabled(b) { b = !!b; if (b === enabled) return; if (!b) releaseAll(); enabled = b; padSkip = true; },
    releaseAll,
    dispose() { releaseAll(); for (const f of off) f(); subs.clear(); },
  };
}
