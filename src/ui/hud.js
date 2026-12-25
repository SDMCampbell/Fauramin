import { h, setText, setClass, setVar, setAttr, store, clamp } from './dom.js';
import { FieldMap } from './fieldmap.js';
import { implementDiagram, furrowGlyph } from './drawings.js';
import { createTouch } from './touch.js';
import { tier, fullOrbit, streakMark, meanOff } from './moments.js';

const MILE = { 25: 'A quarter done', 50: 'Half the field', 75: 'Three quarters done', 90: 'Nearly there' };
const ASSIST = { off: 'Assist off', soft: 'Soft assist', gps: 'GPS assist' };
const KEYCAPS = { keyboard: { drive: 'W', unfold: 'F', lower: 'Space', lapse: 'Shift', steer: 'A D', drift: 'E' }, gamepad: { drive: 'RT', unfold: 'X', lower: 'A', lapse: 'RB', steer: 'Stick', drift: 'LB' }, touch: {} };

export function createHud(api) {
  const input = api.input;
  /* left: progress and plan */
  const pct = h('b', { class: 'pct' }, '0'), left = h('span', { class: 'left-note' }), mapSlot = h('div', { class: 'map-slot' });
  const streak = h('div', { class: 'streak' }, h('span'), h('b'));
  const plan = h('div', { class: 'plan' }, h('div', { class: 'progress', role: 'img', 'aria-label': 'Field progress' }, pct, h('span', { class: 'unit' }, '%'), h('span', { class: 'tilled' }, 'tilled')), mapSlot, left, streak);
  /* top centre: line gauge, then one message at a time */
  const ticks = Array.from({ length: 21 }, (_, i) => { const x = 10 + i * 10, big = i % 5 === 0; return `<path d="M${x} 6v${i === 10 ? 0 : big ? 13 : 7}"/>`; }).join('');
  const gauge = h('div', { class: 'gauge', role: 'img', 'aria-label': 'Line accuracy', html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 30" aria-hidden="true"><rect x="1" y="5" width="218" height="20" rx="2" fill="#f6ead0" stroke="#211610" stroke-width="2"/><rect x="104" y="6" width="12" height="18" fill="var(--gold)"/><g stroke="#211610" stroke-width="1.2">${ticks}</g></svg><i class="needle"></i>` });
  const gRead = h('div', { class: 'gauge-read' }), tick = h('span', { class: 'tick', 'aria-hidden': 'true', html: '<svg viewBox="0 0 26 26" fill="none"><path d="M4 14l6 7L22 5" stroke="#211610" stroke-width="8.5"/><path d="M4 14l6 7L22 5" stroke="currentColor" stroke-width="4"/></svg>' }); gauge.append(gRead, tick);
  function mark2(t) { tickT = now + 0.8; gaugeHold = Math.max(gaugeHold, tickT); setClass(tick, 'best', t === 3); tick.classList.remove('pop'); void tick.offsetWidth; tick.classList.add('pop'); }
  const say = h('div', { class: 'say', role: 'status', 'aria-live': 'polite' }), prompt = h('div', { class: 'prompt' });
  const top = h('div', { class: 'centre' }, gauge, h('div', { class: 'slot' }, say, prompt));
  /* right: instruments */
  const speed = h('b', { class: 'num' }, '0'), lapse = h('span', { class: 'lapse', 'aria-hidden': 'true' }), rigSlot = h('div', { class: 'rig-slot' }), state = h('span', { class: 'rig-state' }), cruise = h('span', { class: 'lamp' }, 'Cruise'), assist = h('span', { class: 'lamp on' });
  const dash = h('div', { class: 'dash' }, h('div', { class: 'dash-rig' }, rigSlot, state), h('div', { class: 'dash-row' }, h('span', { class: 'speed' }, speed, h('small', {}, 'km/h')), lapse), h('div', { class: 'dash-row lamps' }, assist, cruise));
  const pause = h('button', { type: 'button', class: 'icon', 'aria-label': 'Pause', title: 'Pause (Esc)', html: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.6v14H5zM11.4 3H15v14h-3.6z" fill="currentColor"/></svg>', onclick: () => { pause.blur(); api.pause ? api.pause() : input?.fire('pause'); } });
  const touch = input?.touch ? createTouch(input) : null;
  const fArrow = h('i', { html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 18-9-4.5L3 20z" fill="var(--gold)" stroke="var(--soil)" stroke-width="2.4" stroke-linejoin="round"/></svg>' }), fDist = h('b'), finder = h('div', { class: 'finder', 'aria-hidden': 'true' }, fArrow, fDist); let fx = 0, fy = 0;
  const el = h('div', { class: 'screen hud' }, plan, top, dash, pause, touch?.el, finder);

  let map = null, rig = null, fdef = null, idef = null, sayT = 0, sayAt = 0, sayRank = 0, gaugeHold = 0, tickT = 0, dev = 0, spot = false, longest = store.get('longest', 0), prior = store.get('longest', 0), now = 0, last = performance.now(), lastAssist = null, lastScale = '', small = null;
  const seen = store.get('learnt', {}); let hint = null, hintAt = 0, worked = 0, drove = 0, steered = 0, lapsed = 0;

  function build(sim) {
    const m = innerWidth < 700 || innerHeight < 520;
    if (sim.field && (fdef !== (sim.field.def ?? sim.fieldDef) || m !== small)) { fdef = sim.field.def ?? sim.fieldDef; map = fdef ? new FieldMap(fdef, m ? 96 : 150, innerHeight < 520 ? 118 : m ? 128 : 196) : null; mapSlot.replaceChildren(...(map ? [map.el] : [])); }
    if (idef !== sim.implement.def || m !== small) { idef = sim.implement.def; rig = idef ? implementDiagram(idef, m ? 132 : 188, m ? 60 : 74) : null; rigSlot.replaceChildren(...(rig ? [rig.el] : [])); }
    small = m;
  }
  function speak(text, sub = '', { rank = 1, glyph = null, lit = 3, ms = 1700, perfect = false, small = false } = {}) {
    if (sayT > now && rank < sayRank && now - sayAt < 0.9) return; // a bigger moment gets at least 0.9 s to itself
    sayRank = rank; sayAt = now; sayT = now + ms / 1000;
    say.replaceChildren(h('div', { class: `decal${perfect ? ' perfect' : ''}${small ? ' small' : ''}` }, glyph ? h('span', { class: 'glyph', html: furrowGlyph(glyph, lit) }) : null, h('span', { class: 'words' }, h('strong', {}, text), sub ? h('span', { class: 'sub' }, sub) : null)));
    setClass(el, 'talking', true);
  }
  const mult = () => { const m = lastStats?.multiplier; return m > 1.01 ? `${+m.toFixed(1)}× streak` : ''; };
  let lastStats = null;

  /** Simple driving: say one thing at a time, and only until it has been done. */
  let held = 0, freed = 0, sped = 0, cruised = 0;
  // The drift is taught where it is useful: coming up to the end of a pass, with ground still to till on the way back.
  let endT = 0, taught = 0;
  function passEnd(sim, dt) {
    const v = sim.vehicle, f = sim.field, sx = Math.sin(v.yaw), cz = Math.cos(v.yaw);
    if (seen.drift || taught > 16 || v.v < 3) return false;
    if (sim.implement.working && worked > 6 && Math.abs(v.steer) < 0.08 && f.inside(v.x, v.z) && !f.inside(v.x - sx * 20, v.z - cz * 20)) endT = 2.5; else endT -= dt;
    if (endT > 0) taught += dt; return endT > 0;
  }
  function easyHint(e, sim, moving, dt) {
    const T = input.touch; if (sim.finished) return null;
    if (e.stalled) return 'stuck'; if (!e.started) return sim.implement.def?.sections?.some((s) => s.hinge != null) ? 'open' : 'go'; if (e.parked) return 'parked';
    if (!sim.implement.unfolded || (!moving && !T.grip && T.speed !== 0)) return null;
    if (Math.abs(T.steer) > 0.15) held += dt; if (held > 0.8) mark('slide');
    if (seen.slide && !T.held) freed += dt; if (freed > 2.5) mark('letgo');
    if (T.grip && T.speed !== null) sped += dt; if (sped > 0.6) mark('speed'); if (T.slotted && T.speed !== null) mark('slot');
    if (T.speed === 0 && T.slotted && T.held) return 'halt'; if (!seen.slot && T.grip && !T.slotted && sped > 1.2) return 'slot'; if (seen.slide && sim.implement.working) cruised += dt;
    return !seen.slide && !T.held ? 'slide' : !seen.letgo && T.held && held > 2.5 && Math.abs(T.steer) < 0.15 ? 'letgo' : seen.letgo && passEnd(sim, dt) ? 'drift' : !seen.speed && seen.letgo && T.speed === null && cruised > 5 && cruised < 14 ? 'speed' : null;
  }
  function learn(view, sim, speedKmh, dt) {
    const im = sim.implement, open = im.targetUnfold ?? 1, moving = speedKmh > 4;
    const wing = im.def?.sections?.some((s) => s.hinge != null);
    if (open && wing) mark('unfold'); if (im.working || im.targetLower) mark('lower');
    if (moving) drove += dt; if (drove > 1.5) mark('drive');
    if (im.working && moving) worked += dt;
    if (Math.abs(sim.vehicle.steer ?? 0) > 0.08 && moving) steered += dt; if (steered > 1) mark('steer');
    if (input?.sample && lastScale !== '') lapsed += dt; if (lapsed > 1) mark('lapse');
    if (Math.abs(sim.vehicle.slide) > 0.4) mark('drift');
    const busy = wing && Object.values(im.wings ?? {}).some((w) => w.t > 0.002 && w.t < 0.998);
    const want = view.easy ? easyHint(view.easy, sim, moving, dt) : busy ? null : !open && wing ? (seen.unfold && now < 20 ? null : 'unfold') : !(im.targetLower ?? im.working) ? (seen.lower ? null : 'lower') : !seen.drive ? 'drive' : !seen.steer && worked > 3 ? 'steer' : passEnd(sim, dt) ? 'drift' : !seen.lapse && worked > 7 ? 'lapse' : null;
    if (input) input.touch.coach = want === 'drift';
    const k = want && `${want}/${input?.device ?? 'keyboard'}`;
    if (k !== hint) { hint = k; hintAt = now; renderHint(want); }
    setClass(prompt, 'on', !!want && now - hintAt > (want === 'slide' ? 1 : 0.35) && sayT <= now);
  }
  /** Points at the nearest leftover: hangs over it when it is in view, otherwise sits on a ring round the tractor. */
  function point(f, dt) {
    const on = !!f?.on, was = finder.classList.contains('on'); setClass(finder, 'on', on); if (!on) return;
    const W = innerWidth, H = innerHeight, tall = H > W, x = f.seen ? f.sx * W : W * (0.5 + 0.36 * Math.sin(f.angle)), y = f.seen ? Math.max(f.sy * H - 34, H * (tall ? 0.31 : 0.16)) : H * (0.48 - (tall ? 0.2 : 0.27) * Math.cos(f.angle)), k = was ? 1 - Math.exp(-dt / 0.09) : 1;
    fx += (x - fx) * k; fy += (y - fy) * k; finder.style.transform = `translate(${fx.toFixed(1)}px,${fy.toFixed(1)}px)`;
    fArrow.style.transform = `rotate(${f.seen ? 180 : (f.angle * 57.2958).toFixed(1)}deg)`; setText(fDist, `${Math.round(f.dist)} m`);
  }
  function mark(k) { if (!seen[k]) { seen[k] = 1; store.set('learnt', seen); } }
  function renderHint(w) {
    if (!w) return; // text stays while it fades out
    const dev = input?.device ?? 'keyboard', cap = KEYCAPS[dev]?.[w], caps = cap ? cap.split(' ').map((c) => h('kbd', {}, c)) : [];
    const name = idef?.name ?? 'implement';
    const t = { drive: ['Hold ', ' to pull away', 'Push the throttle up'], unfold: ['Press ', ` to unfold the ${name}`, 'Tap Unfold to open the wings'], lower: ['Press ', ' to drop it in', 'Tap Lower to drop it in'], steer: [cap === 'Stick' ? '' : 'Tap ', ' to trim, hold to turn', 'Slide your left thumb to steer'], lapse: ['Hold ', ' for timelapse', 'Hold Timelapse to speed up'],
      open: ['', '', `Tap to unfold the ${name}`], go: ['', '', 'Tap to set off'], slide: ['', '', 'Slide a thumb to steer'], letgo: ['', '', 'Let go to run straight'], parked: ['', '', 'Tap to drive on'], drift: ['Hold ', ' and steer to drift round', 'Hold Drift and steer round'], speed: ['', '', 'Slide the lever for speed'], slot: ['', '', 'Push it into a slot to keep it'], halt: ['', '', 'Slide the lever up to go'], stuck: ['', '', 'Pull the lever down'] }[w];
    prompt.replaceChildren(...(caps.length ? [t[0], ...caps, t[1]] : [t[2]]));
  }

  return {
    el, first: null, reset() { map = null; fdef = null; sayT = 0; say.replaceChildren(); setClass(el, 'talking', false); worked = drove = steered = lapsed = held = freed = sped = cruised = endT = 0; hint = null; lastAssist = null; now = 0; gaugeHold = tickT = 0; prior = longest; tick.classList.remove('pop'); touch?.reset(true); },
    releaseTouch() { touch?.reset(); },
    frame(view) {
      const t = performance.now(), dt = Math.min(0.25, (t - last) / 1000); last = t; now += dt;
      const { sim } = view; if (!sim) return; build(sim);
      const im = sim.implement, v = sim.vehicle, p = sim.field.progress ?? 0; lastStats = sim.score?.stats;
      setText(pct, sim.finished || p >= 0.99995 ? '100' : p > 0.99 ? (Math.floor(p * 1000) / 10).toFixed(1) : String(Math.floor(p * 100)));
      const patches = p > 0.9 && p < 1 && !sim.finished ? sim.field.remainingPatches?.() : null;
      map?.update(sim.field, im, (im.def?.width ?? 8) / 2); map?.markers(v, patches, 0.5 + 0.5 * Math.sin(now * 4), idef?.color ?? '#c81e5a');
      setText(left, patches?.length ? `${patches.length} ${patches.length === 1 ? 'patch' : 'patches'} left` : '');
      const st = lastStats?.streak ?? 0; setClass(streak, 'on', st >= 2); if (st >= 2) { setText(streak.firstChild, `${st} in a row`); setText(streak.lastChild, `${+(lastStats.multiplier ?? 1).toFixed(1)}×`); }
      rig?.update(im);
      const wings = im.wings ? Object.values(im.wings) : [], moving = wings.some((w) => w.t > 0.002 && w.t < 0.998), open = im.targetUnfold ?? 1;
      setText(state, moving ? (open ? 'Unfolding' : 'Folding') : !open && wings.length ? 'Folded' : im.working ? 'Working' : (im.targetLower ? 'Lowered' : 'Raised'));
      setClass(state, 'live', im.working);
      setText(speed, String(Math.round(view.speedKmh ?? 0)));
      const ts = view.timeScale ?? 1, s = ts > 1.06 ? `${ts.toFixed(1)}×` : ''; lastScale = s; setClass(lapse, 'on', !!s); if (s) setText(lapse, s); setClass(el, 'boosting', ts > 1.5);
      setText(assist, ASSIST[view.assist] ?? 'Assist off'); setClass(assist, 'on', view.assist !== 'off'); setClass(cruise, 'on', view.cruise);
      if (lastAssist !== null && lastAssist !== view.assist) speak(ASSIST[view.assist] ?? '', '', { rank: 1, ms: 1100, small: true }); lastAssist = view.assist;
      const a = sim.assist?.state;
      // dev = distance from the ideal line (which laps the last pass by a hand's width). + is more overlap. Shown with assist off too.
      if (a?.tracking && im.working && Math.abs(a.dev) < 0.9) {
        dev = gaugeHold > now ? dev + (a.dev - dev) * (1 - Math.exp(-dt / 0.07)) : a.dev; gaugeHold = Math.max(gaugeHold, now + 0.5);
        const c = Math.round(Math.abs(dev) * 100); spot = c <= (spot ? 4 : 3);
        setVar(gauge, '--x', `${Math.round(clamp(a.side === 'L' ? -dev : dev, -0.5, 0.5) * 400) / 2}px`); // the needle moves the way the wing tip has strayed
        setText(gRead, spot ? 'Spot on' : `${c} cm ${dev > 0 ? 'overlap' : 'gap'}`); setClass(gauge, 'perfect', spot);
      }
      setClass(gauge, 'on', gaugeHold > now);
      if (sayT && sayT <= now) { sayT = 0; sayRank = 0; setClass(el, 'talking', false); }
      setClass(el, 'aside', !!view.finale); point(view.finder, dt);
      learn(view, sim, view.speedKmh ?? 0, dt); setClass(el, 'easy', !!view.easy);
      if (touch) touch.update(im, api.touchMode, view.easy, v, ts, view.real ?? 0);
    },
    event(e) {
      const q = clamp(e.quality ?? 0, 0, 1), t = tier(q); let big = t === 3 && (e.type === 'corner' || e.type === 'drift' || (e.type === 'orbit' && fullOrbit(e)));
      if (e.type === 'line') {
        const n = e.streak ?? lastStats?.streak ?? 0, record = prior >= 5 && n === prior + 1; // once, as this streak passes the best you had when it began
        if (record || streakMark(n)) { big = true; speak(record ? 'Your longest streak' : `${n} good lines`, `Last one ${Math.round(meanOff(q) * 100)} cm off, ${mult()}`, { rank: 2, glyph: 'line', lit: t, perfect: t === 3 }); }
        if (n < 2) prior = longest;
        if (n > longest) store.set('longest', (longest = n));
        if (t >= 2) mark2(t);
      } else if (e.type === 'corner') { if (t === 3) speak('Square corner', mult(), { rank: 3, glyph: 'corner', perfect: true }); else speak(t === 2 ? 'Tidy corner' : 'Corner filled', '', { rank: 1, glyph: 'corner', lit: t, small: true, ms: 1300 }); }
      else if (e.type === 'drift') { if (t === 3) speak('Landed it', mult(), { rank: 3, glyph: 'drift', perfect: true }); else if (t === 2) speak('Drift landed', '', { rank: 1, glyph: 'drift', lit: t, small: true, ms: 1400 }); }
      else if (e.type === 'orbit') {
        if (!fullOrbit(e)) { if (t >= 2) mark2(t); }
        else if (t === 3) speak('Perfect orbit', mult(), { rank: 4, glyph: 'orbit', perfect: true, ms: 2300 });
        else speak(t === 2 ? 'Clean orbit' : t === 1 ? 'Orbit closed' : 'Wide orbit', '', { rank: 2, glyph: 'orbit', lit: t, small: true, ms: 1500 });
      } else if (e.type === 'bump' && (e.speed ?? 1) > 0.6) speak('Mind the pole', '', { rank: 1, ms: 1200, small: true });
      else if (e.type === 'milestone' && MILE[e.pct]) speak(MILE[e.pct], '', { rank: 2, ms: 1800 });
      else if (e.type === 'complete') speak('Field finished', '', { rank: 9, ms: 4000, perfect: true });
      if (input?.device === 'touch' && (big || e.type === 'wing-down' || e.type === 'lower')) navigator.vibrate?.(big ? [10, 40, 18] : 14);
    },
  };
}
