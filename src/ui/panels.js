import { h, setText, clamp } from './dom.js';
import { shelf, armed, segmented } from './shelf.js';
import { FieldMap } from './fieldmap.js';
import { rosette } from './drawings.js';

const KEYS = [['W S', 'Drive, brake and reverse'], ['A D', 'Steer'], ['F', 'Fold or unfold'], ['Space', 'Lower or lift'], ['Shift', 'Hold for timelapse'], ['E', 'Hold to drift'], ['X', 'Cruise'], ['C', 'Camera'], ['G', 'Steering assist'], ['R', 'Back to the start'], ['M', 'Sound']];
const PAD = [['RT LT', 'Drive, brake and reverse'], ['Stick', 'Steer'], ['X', 'Fold or unfold'], ['A', 'Lower or lift'], ['RB', 'Hold for timelapse'], ['LB', 'Hold to drift'], ['B', 'Cruise'], ['Y', 'Camera'], ['Up', 'Steering assist'], ['View', 'Back to the start'], ['L3', 'Sound']];
const TOUCH = [['Left thumb', 'Slide to steer'], ['Throttle', 'Stays where you leave it'], ['Brake', 'Hold to stop, then reverse'], ['Lower', 'Drop or lift the implement'], ['Drift', 'Hold it and steer'], ['Timelapse', 'Hold to speed up']];

const THUMB = [['Slide', 'Steer, from anywhere on the screen'], ['Lever', 'Up for faster, down to stop and reverse'], ['Slots', 'Push the lever sideways to keep a speed'], ['Drift', 'Hold it and steer. Let go to grip'], ['Let go', 'Runs straight at its own speed'], ['The till', 'Drops and lifts by itself']];

export function createPause(api) {
  const resume = h('button', { type: 'button', class: 'btn go', onclick: () => api.resume() }, 'Resume');
  const restart = armed('Restart field', 'Lose this field?', () => api.restart()), menu = armed('Change machine', 'Leave this field?', () => api.menu());
  const assist = segmented('Steering assist', [['off', 'Off'], ['soft', 'Soft'], ['gps', 'GPS']], (v) => api.setAssist(v));
  const thumbs = segmented('Controls', [['simple', 'Simple'], ['full', 'Full']], (v) => { api.setTouchMode?.(v); help(); });
  const quality = segmented('Graphics', [['low', 'Fast'], ['high', 'Fine']], (v) => { api.setQuality(v); setText(note, 'Graphics change when you next start a field.'); });
  const sound = segmented('Sound', [['on', 'On'], ['off', 'Off']], (v) => api.setMuted(v === 'off'));
  const note = h('p', { class: 'note', role: 'status' }), keys = h('dl', { class: 'keys' });
  const el = h('div', { class: 'screen pause', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Paused' }, shelf('three', 'Paused',
    h('div', { class: 'col acts' }, h('h1', {}, 'Paused'), resume, restart, menu),
    h('div', { class: 'col settings' }, thumbs.el, assist.el, quality.el, sound.el, note),
    h('div', { class: 'col' }, h('h2', { class: 'kind' }, 'How to drive'), keys)));
  function help() {
    const d = api.input?.device, l = d === 'touch' ? (api.touchMode === 'full' ? TOUCH : THUMB) : d === 'gamepad' ? PAD : KEYS;
    keys.replaceChildren(...l.map(([k, t]) => h('div', {}, h('dt', {}, d === 'touch' ? k : k.split(' ').map((c) => h('kbd', {}, c))), h('dd', {}, t))));
  }
  return { el, first: resume, sync(view) {
    thumbs.el.hidden = api.input?.device !== 'touch'; thumbs.set(api.touchMode ?? 'simple');
    restart.disarm(); menu.disarm(); assist.set(view?.assist ?? api.assist ?? 'soft'); quality.set(api.quality ?? 'high'); this.sound(api.muted); setText(note, '');
    help();
  }, sound(m) { sound.set(m ? 'off' : 'on'); } };
}

const count = (v) => (Array.isArray(v) ? v.length : typeof v === 'object' && v ? v.count ?? v.n ?? 0 : v ?? 0);
const frac = (v) => (v == null || !Number.isFinite(v) ? null : clamp(v > 1.5 ? v / 100 : v, 0, 1));
const pc = (v) => (v == null ? 'n/a' : `${Math.round(v * 100)}%`);
export const clock = (s) => { s = Math.max(0, Math.round(s || 0)); const m = Math.floor(s / 60); return m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${m}:${String(s % 60).padStart(2, '0')}`; };

/** Weighted like a ploughing match: straightness first, then waste, then turns. Returns 1, 2, 3 or 0. */
export function judge(stats, run) {
  const line = frac(stats.lineAccuracy) ?? 0.8, eff = frac(stats.efficiency) ?? 0.8, best = [...run.orbits, ...run.corners].sort((a, b) => b - a).slice(0, 8), turns = best.length ? best.reduce((a, b) => a + b, 0) / best.length : line;
  const s = 0.45 * line + 0.35 * eff + 0.2 * turns; return { score: s, place: s >= 0.9 ? 1 : s >= 0.8 ? 2 : s >= 0.66 ? 3 : 0 };
}

export function createComplete(api) {
  const title = h('h1'), sub = h('p', { class: 'blurb' }), rose = h('div', { class: 'rosette' }), stats = h('dl', { class: 'stats' }), plot = h('div', { class: 'plot' });
  const next = h('button', { type: 'button', class: 'btn go' }), again = h('button', { type: 'button', class: 'btn', onclick: () => api.restart() }, 'Till again'), film = h('button', { type: 'button', class: 'btn', onclick: () => api.replay() }, 'Watch timelapse'), change = h('button', { type: 'button', class: 'btn quiet', onclick: () => api.menu() }, 'Change machine');
  let nextId = null; next.addEventListener('click', () => api.start({ fieldId: nextId }));
  const el = h('div', { class: 'screen complete', role: 'dialog', 'aria-label': 'Field finished' }, shelf('finish', 'Field finished', plot, h('div', { class: 'col award' }, rose, h('div', {}, title, sub)), stats, h('div', { class: 'col acts' }, next, film, again, change)));
  return { el, first: next, sync(view, run) {
    const sim = view?.sim, s = run.stats ?? sim?.score?.stats ?? {}, idef = sim?.implement?.def, fdef = sim?.field?.def ?? sim?.fieldDef ?? api.fields[0];
    const { place } = judge(s, run); rose.innerHTML = rosette(idef ?? { color: '#c81e5a', dark: '#6d0f31' }, place);
    setText(title, ['Field finished', 'First prize', 'Second prize', 'Third prize'][place]);
    setText(sub, [`${fdef.name} is all turned. Straighter lines win ribbons.`, `${fdef.name}, worked like a champion.`, `${fdef.name}, very nearly flawless.`, `${fdef.name}, a good honest job.`][place]);
    const i = api.fields.findIndex((f) => f.id === fdef.id), nf = api.fields[(i + 1) % api.fields.length]; nextId = nf.id; setText(next, `Next: ${nf.name}`);
    const bestOrbits = [...run.orbits].sort((a, b) => b - a).slice(0, 3), nO = Math.max(count(s.orbits), run.orbits.length), nC = Math.max(count(s.corners), run.corners.length);
    const rows = [['Time', clock(s.time ?? sim?.time)], ['Line accuracy', pc(frac(s.lineAccuracy))], ['Efficiency', pc(frac(s.efficiency))], ['Overlap', s.overlapArea == null ? 'n/a' : `${(s.overlapArea / 1e4).toFixed(2)} ha`], ['Corners', String(nC)], [bestOrbits.length ? 'Best orbits' : 'Orbits', bestOrbits.length ? [pc(bestOrbits[0]), ...bestOrbits.slice(1).map((q) => h('span', { class: 'extra' }, `  ${pc(q)}`))] : String(nO)]];
    if (count(s.drifts)) rows.push(['Drifts landed', String(count(s.drifts))]);
    stats.replaceChildren(...rows.map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v))));
    if (sim?.field?.state) { const m = new FieldMap(fdef, ...(innerWidth < 700 ? [84, 118] : innerHeight < 520 ? [130, 190] : [230, 210])); m.refresh(sim.field); if (run.track.length > 2) m.passes(run.track, idef?.width ?? 8); m.markers(null, null, 0, ''); plot.replaceChildren(m.el); }
  } };
}

export function createReplay(api) {
  const skip = h('button', { type: 'button', class: 'btn small', onclick: () => (api.endReplay ?? api.menu)() }, 'Skip'), bar = h('i'), rate = h('b');
  const el = h('div', { class: 'screen replay' }, h('div', { class: 'reel' }, h('span', {}, 'Timelapse '), rate, h('div', { class: 'reel-bar' }, bar)), skip);
  let last = -1;
  return { el, first: skip, frame(view) { const p = Math.round((view.sim?.field?.progress ?? 0) * 200) / 200; if (p !== last) { last = p; bar.style.transform = `scaleX(${p})`; } setText(rate, `${Math.round(view.timeScale ?? 1)}×`); } };
}
