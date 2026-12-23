// On-screen controls, in two layouts.
//   simple: one thumb, anywhere. Slide to steer, let go to run straight; the only button is Back up. src/sim/easy.js does the rest.
//   full  : left thumb on a relative steering wheel; right thumb on a hand throttle that stays where you leave it, a brake that also
//           knocks the throttle off, and the lower / timelapse buttons. Outlines only, so soil shows through.
import { h, setText, setClass, setAttr, clamp } from './dom.js';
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

function createSimple(input) {
  const T = input.touch;
  const dot = h('i'), track = h('div', { class: 's-track' }, h('b'), dot), zone = h('div', { class: 's-zone', 'aria-hidden': 'true' }, track);
  let id = null, ox = 0, left = THUMB, right = THUMB;
  const put = (v) => { T.steer = v; };
  /** full lock is always within reach: a slide that starts near the side of the screen needs less travel that way */
  function origin(x) { ox = x; right = clamp(innerWidth - x - 6, 18, THUMB); left = clamp(x - 6, 18, THUMB); }
  function draw(d) { dot.style.transform = `translateX(${d.toFixed(1)}px)`; track.style.setProperty('--l', `${-left}px`); track.style.setProperty('--w', `${left + right}px`); }
  zone.addEventListener('pointerdown', (e) => {
    if (id !== null) return; id = e.pointerId; zone.setPointerCapture(id); origin(e.clientX); T.held = T.tap = true; put(0); input.fire('thumb');
    track.style.left = `${ox}px`; track.style.top = `${e.clientY}px`; draw(0); track.classList.add('on'); e.preventDefault();
  });
  zone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return; let d = e.clientX - ox; const r = d > 0 ? right : left;
    // the origin follows an over-long slide, so sliding back answers at once
    if (Math.abs(d) > r + 3) { const s = Math.sign(d); ox = e.clientX - s * (r + 3); d = s * (r + 3); track.style.left = `${ox}px`; }
    put(touchCurve(d, r)); draw(clamp(d, -left, right));
  });
  const end = (e) => { if (e && e.pointerId !== id) return; id = null; T.held = false; put(0); track.classList.remove('on'); };
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(n, end);

  // Back up: hold to brake, then reverse. Sliding the same thumb steers, so it never needs a second hand.
  const back = h('button', { class: 's-back', type: 'button', tabindex: '-1', html: `<svg ${svg} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"><path d="M12 4v15M5.5 12.5L12 19l6.5-6.5"/></svg><span>Back up</span>` });
  let bx = 0; const rel = hold(back, (e) => { bx = e.clientX; T.back = true; }, () => { T.back = false; if (id === null) put(0); });
  back.addEventListener('pointermove', (e) => { if (T.back && id === null) put(touchCurve(e.clientX - bx, THUMB)); });
  return {
    el: h('div', { class: 'simple' }, zone, back),
    reset() { id = null; rel(); T.held = T.back = false; put(0); track.classList.remove('on'); },
    update(easy) { setClass(back, 'ready', !!easy?.stalled); },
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
  const lower = h('button', { class: 't-btn t-lower', type: 'button' }, h('span', {}, 'Lower'));
  const fold = h('button', { class: 't-btn t-fold', type: 'button' }, h('span', {}, 'Unfold'));
  const r1 = hold(brake, () => { braking = true; setLevel(0); T.throttle = -1; }, () => { braking = false; T.throttle = 0; });
  const r2 = hold(lapse, () => { T.boost = true; }, () => { T.boost = false; });
  for (const [b, a] of [[lower, 'lower'], [fold, 'fold']]) b.addEventListener('click', () => { input.fire(a); navigator.vibrate?.(12); });
  return {
    el: h('div', { class: 'full' }, zone, fold, h('div', { class: 't-right' }, h('div', { class: 't-acts' }, lapse, lower), h('div', { class: 't-pedals' }, lever, brake))),
    reset() { if (id !== null) { id = null; wheel.classList.remove('on'); } braking = false; lid = null; r1(); r2(); steer(0); setLevel(0); T.boost = false; },
    update(im) {
      const open = im.targetUnfold ?? 1, down = im.targetLower ?? im.lower > 0.5;
      setText(lower.firstChild, down ? 'Lift' : 'Lower'); setText(fold.firstChild, open ? 'Fold' : 'Unfold');
      fold.hidden = !im.def?.sections?.some((s) => s.hinge != null); lower.classList.toggle('ready', !!open && !down); fold.classList.toggle('ready', !open);
    },
  };
}

export function createTouch(input) {
  const simple = createSimple(input), full = createFull(input), el = h('div', { class: 'touch' }, simple.el, full.el);
  const reset = () => { simple.reset(); full.reset(); };
  input.on('touchrelease', reset);
  return {
    el, reset,
    /** which layout is up; `easy` is the live one-thumb driver, or null */
    update(im, mode, easy) { const s = mode !== 'full'; setAttr(simple.el, 'hidden', s ? null : ''); setAttr(full.el, 'hidden', s ? '' : null); if (s) simple.update(easy); else full.update(im); },
  };
}
