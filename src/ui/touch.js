// On-screen controls, in two layouts.
//   simple: a steering bar that jumps to the first finger, and a speed lever that stays put (src/ui/lever.js). One finger is enough:
//           src/sim/easy.js looks after the speed, and the till, until somebody moves the lever.
//   full  : left thumb on a relative steering wheel; right thumb on a hand throttle that stays where you leave it, a brake that also
//           knocks the throttle off, and the lower / timelapse buttons. Outlines only, so soil shows through.
import { h, setText, setClass, setAttr, setVar, clamp } from './dom.js';
import { speedMark } from '../sim/easy.js';
import { Lever, SLOTS, HOME, along, unalong } from './lever.js';
const RANGE = 92, THUMB = 68; // px of thumb travel for full lock: on the wheel, and anywhere on the screen
export const touchCurve = (px, range = RANGE) => { const t = clamp(Math.abs(px) - 3, 0, range) / range; return Math.sign(px) * (0.42 * t + 0.58 * t * t); };
const svg = 'xmlns="http://www.w3.org/2000/svg" aria-hidden="true"';

function hold(el, on, end) {
  let p = null;
  el.addEventListener('pointerdown', (e) => { if (p !== null) return; p = e.pointerId; el.setPointerCapture(p); el.classList.add('on'); on(e); e.preventDefault(); });
  const stop = (e) => { if (e.pointerId !== p) return; p = null; el.classList.remove('on'); end(); };
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, stop);
  return () => { p = null; el.classList.remove('on'); };
}

const DRIFT = `<svg ${svg} viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 17C6 9 13 5 22 5M10 18c2-4 6-7 12-7.4M18 1.5L24 5.2l-4 5.6"/></svg>`;

function createSimple(input) {
  const T = input.touch;
  const tip = (d) => h('span', { html: `<svg ${svg} viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"><path d="${d}"/></svg>` });
  const dot = h('i'), track = h('div', { class: 's-track' }, h('b'), dot), zone = h('div', { class: 's-zone', 'aria-hidden': 'true' }, track);
  const rest = h('div', { class: 's-rest', 'aria-hidden': 'true' }, tip('M8 2L4 6l4 4'), h('i'), tip('M4 2l4 4-4 4'));

  // Steering: the first finger down, anywhere. The bar jumps from its resting place to just above that finger.
  let id = null, ox = 0, left = THUMB, right = THUMB;
  const put = (v) => { T.steer = v; };
  /** full lock is always within reach: a slide that starts near the side of the screen needs less travel that way */
  function origin(x) { ox = x; right = clamp(innerWidth - x - 6, 18, THUMB); left = clamp(x - 6, 18, THUMB); }
  function draw(d) { dot.style.transform = `translateX(${d.toFixed(1)}px)`; track.style.setProperty('--l', `${-left}px`); track.style.setProperty('--w', `${left + right}px`); }
  /** the bar sits over the thumb, but steps aside rather than cover the speed bar */
  let side = 0, oy = 0;
  function place() { const r = gate.getBoundingClientRect(), y = oy - 58; side = y > r.top - 16 && y < r.bottom + 16 ? Math.max(0, r.right + 4 - (ox - left - 13)) : 0; track.style.left = `${ox + side}px`; track.style.top = `${oy}px`; }
  function steerDown(e) { id = e.pointerId; zone.setPointerCapture(id); origin(e.clientX); oy = e.clientY; T.held = T.tap = true; put(0); input.fire('thumb'); place(); draw(0); track.classList.add('on'); rest.classList.add('off'); }
  function steerMove(e) {
    let d = e.clientX - ox; const r = d > 0 ? right : left;
    // the origin follows an over-long slide, so sliding back answers at once
    if (Math.abs(d) > r + 3) { const s = Math.sign(d); ox = e.clientX - s * (r + 3); d = s * (r + 3); track.style.left = `${ox + side}px`; }
    put(touchCurve(d, r)); draw(clamp(d, -left, right));
  }
  function steerUp() { id = null; T.held = false; put(0); track.classList.remove('on'); rest.classList.remove('off'); }

  // Speed: the gold line shows how fast she is going, the knob is the lever. A wide patch of screen round the bar belongs to it, so a thumb can
  // work the speed alone without ever steering. While the first finger steers, a second one may slide anywhere, so nobody has to look for the bar.
  const SLIP = 10, ON = 28; // px a finger elsewhere must slide before it counts; px either side of the rail that count as the bar itself
  const lever = new Lever(), knob = h('i', {}, h('b')), rail = h('div', { class: 's-rail' }, h('u'), SLOTS.map((s, i) => h('s', { class: `${s.side < 0 ? 'l' : 'r'}${i === HOME ? ' home' : ''}`, style: `bottom:${(along(s.u) * 100).toFixed(1)}%` })), h('em'), knob);
  const gate = h('div', { class: 's-gate' }, tip('M2 8l4-4 4 4'), rail, tip('M2 4l4 4 4-4')), speed = h('div', { class: 's-speed', 'aria-hidden': 'true' }, gate);
  let sid = null, sx = 0, sy = 0, live = false, len = 1;
  function tell() { T.speed = lever.speed; T.grip = lever.grip; T.slotted = lever.slot !== null; }
  function take(u) { live = true; lever.grab(u); speed.classList.add('on'); tell(); }
  function speedDown(e, near) {
    sid = e.pointerId; sx = e.clientX; sy = e.clientY; live = false; const r = rail.getBoundingClientRect(); len = r.height; if (!near) return;
    // on the bar but well away from the knob: it comes to the finger. Anywhere else nothing changes until the finger slides.
    const p = (r.bottom - sy) / len, on = Math.abs(sx - (r.left + r.right) / 2) < ON && Math.abs(p - along(lever.u)) > 0.2; take(on ? unalong(p) : undefined); T.tap = true; input.fire('thumb');
  }
  function speedMove(e) {
    if (!live) { if (Math.abs(e.clientY - sy) < SLIP) return; take(); }
    if (lever.move(e.clientX - sx, sy - e.clientY, len)) navigator.vibrate?.(10); sx = e.clientX; sy = e.clientY; tell();
  }
  function speedUp() { sid = null; live = false; lever.release(); speed.classList.remove('on'); tell(); }

  // The e-brake: a hold button between the lever and the map, with a patch of its own round it so a thumb finds it without looking.
  const drift = h('div', { class: 's-drift', 'aria-hidden': 'true' }, h('div', { class: 's-hand', html: DRIFT }, h('span', {}, 'Drift')));
  const loose = hold(drift, () => { T.hand = T.tap = true; input.fire('thumb'); navigator.vibrate?.(14); }, () => { T.hand = false; });

  zone.addEventListener('pointerdown', (e) => { e.preventDefault(); if (id === null) steerDown(e); else if (sid === null) { zone.setPointerCapture(e.pointerId); speedDown(e, false); } });
  speed.addEventListener('pointerdown', (e) => { e.preventDefault(); if (sid === null) { speed.setPointerCapture(e.pointerId); speedDown(e, true); } });
  for (const el of [zone, speed]) {
    el.addEventListener('pointermove', (e) => { if (e.pointerId === id) steerMove(e); else if (e.pointerId === sid) speedMove(e); });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, (e) => { if (e.pointerId === id) steerUp(); else if (e.pointerId === sid) speedUp(); });
  }
  return {
    el: h('div', { class: 'simple' }, zone, rest, speed, drift),
    /** let go of everything; a slotted lever stays slotted, unless it is a new field */
    reset(fresh) { steerUp(); speedUp(); loose(); T.hand = false; if (fresh) lever.reset(); tell(); },
    update(easy, v, timeScale, dt) {
      lever.step(dt); tell();
      setClass(speed, 'ready', !!easy?.stalled); setClass(drift, 'going', Math.abs(v.slide) > 0.2); setClass(drift, 'coach', !!T.coach && !T.hand); const shown = easy ? speedMark(v.def, v.v, timeScale) : 0;
      const Z = along(0), a = along(shown), lo = Math.min(a, Z);
      setVar(rail, '--k', along(lever.u).toFixed(3)); setVar(rail, '--x', `${lever.side * 15}px`); setClass(rail, 'slotted', lever.slot !== null);
      setVar(rail, '--lo', lo.toFixed(3)); setVar(rail, '--n', (Math.max(a, Z) - lo).toFixed(3));
    },
  };
}

function createFull(input) {
  const T = input.touch;
  const wheel = h('div', { class: 't-wheel', html: `<svg ${svg} viewBox="0 0 132 132" fill="none"><g class="halo"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><g class="ink"><circle cx="66" cy="66" r="56"/><path d="M66 66V114M66 66L22 48M66 66L110 48"/></g><path d="M58 12h16" stroke="var(--gold)" stroke-width="7"/><circle cx="66" cy="66" r="11" fill="#f6ead0"/></svg>` });
  const zone = h('div', { class: 't-zone', 'aria-hidden': 'true' }, wheel);
  let id = null, ox = 0;
  const steer = (v) => { T.steer = v; wheel.firstChild.style.transform = `rotate(${(v * 110).toFixed(1)}deg)`; };
  zone.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; ox = e.clientX; zone.setPointerCapture(id); wheel.classList.add('on'); e.preventDefault(); });
  zone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return; let d = e.clientX - ox;
    if (Math.abs(d) > RANGE + 3) { ox = e.clientX - Math.sign(d) * (RANGE + 3); d = Math.sign(d) * (RANGE + 3); } // origin follows, so reversing responds at once
    steer(touchCurve(d));
  });
  const endSteer = (e) => { if (e && e.pointerId !== id) return; id = null; steer(0); wheel.classList.remove('on'); };
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(n, endSteer);

  const knob = h('i'), fill = h('b'), lever = h('div', { class: 't-lever', role: 'slider', tabindex: '-1', 'aria-label': 'Throttle', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '0', 'aria-orientation': 'vertical' }, fill, knob, h('span', {}, 'Throttle'));
  let lid = null, ly = 0, lv = 0, level = 0, braking = false;
  function setLevel(v) { level = v < 0.06 ? 0 : v > 0.94 ? 1 : v; if (!braking) T.throttle = level; lever.style.setProperty('--v', level.toFixed(3)); lever.setAttribute('aria-valuenow', Math.round(level * 100)); }
  lever.addEventListener('pointerdown', (e) => {
    if (lid !== null) return; lid = e.pointerId; lever.setPointerCapture(lid); e.preventDefault();
    const r = lever.getBoundingClientRect(), at = clamp(1 - (e.clientY - r.top - 24) / (r.height - 48), 0, 1);
    if (Math.abs(at - level) > 0.2) setLevel(at); ly = e.clientY; lv = level;
  });
  lever.addEventListener('pointermove', (e) => { if (e.pointerId === lid) setLevel(clamp(lv - (e.clientY - ly) / (lever.clientHeight - 48), 0, 1)); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) lever.addEventListener(n, (e) => { if (e.pointerId === lid) lid = null; });

  const brake = h('button', { class: 't-btn t-brake', type: 'button', tabindex: '-1' }, h('span', {}, 'Brake'));
  const lapse = h('button', { class: 't-btn t-lapse', type: 'button', tabindex: '-1' }, h('span', {}, 'Time', h('br'), 'lapse'));
  const slide = h('button', { class: 't-btn t-hand', type: 'button', tabindex: '-1' }, h('span', {}, 'Drift'));
  const lower = h('button', { class: 't-btn t-lower', type: 'button' }, h('span', {}, 'Lower'));
  const fold = h('button', { class: 't-btn t-fold', type: 'button' }, h('span', {}, 'Unfold'));
  const r1 = hold(brake, () => { braking = true; setLevel(0); T.throttle = -1; }, () => { braking = false; T.throttle = 0; });
  const r3 = hold(slide, () => { T.hand = true; }, () => { T.hand = false; });
  const r2 = hold(lapse, () => { T.boost = true; }, () => { T.boost = false; });
  for (const [b, a] of [[lower, 'lower'], [fold, 'fold']]) b.addEventListener('click', () => { input.fire(a); navigator.vibrate?.(12); });
  return {
    el: h('div', { class: 'full' }, zone, fold, h('div', { class: 't-right' }, h('div', { class: 't-acts' }, slide, lapse, lower), h('div', { class: 't-pedals' }, lever, brake))),
    reset() { if (id !== null) { id = null; wheel.classList.remove('on'); } braking = false; lid = null; r1(); r2(); r3(); T.hand = false; steer(0); setLevel(0); T.boost = false; },
    update(im) {
      const open = im.targetUnfold ?? 1, down = im.targetLower ?? im.lower > 0.5;
      setText(lower.firstChild, down ? 'Lift' : 'Lower'); setText(fold.firstChild, open ? 'Fold' : 'Unfold');
      fold.hidden = !im.def?.sections?.some((s) => s.hinge != null); lower.classList.toggle('ready', !!open && !down); fold.classList.toggle('ready', !open);
    },
  };
}

export function createTouch(input) {
  const simple = createSimple(input), full = createFull(input), el = h('div', { class: 'touch' }, simple.el, full.el);
  const reset = (fresh) => { simple.reset(fresh); full.reset(); };
  input.on('touchrelease', () => reset());
  return {
    el, reset,
    /** which layout is up; `easy` is the live simple driver, or null */
    update(im, mode, easy, v, timeScale, dt) { const s = mode !== 'full'; setAttr(simple.el, 'hidden', s ? null : ''); setAttr(full.el, 'hidden', s ? '' : null); if (s) simple.update(easy, v, timeScale, dt); else full.update(im); },
  };
}
