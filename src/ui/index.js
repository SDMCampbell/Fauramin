import css from './styles.css';
import { h, setClass, inkFor } from './dom.js';
import { createGarage } from './garage.js';
import { createHud } from './hud.js';
import { createPause, createComplete, createReplay } from './panels.js';
import { createPadNav } from './padnav.js';
import { fullOrbit } from './moments.js';

export function createUI(root, api) {
  const style = h('style', { id: 'fauramin-ui' }); style.textContent = css; if (!document.getElementById(style.id)) document.head.append(style);
  const el = h('div', { class: 'fm' }); root.append(el);
  const paint = (def) => { if (!def) return; el.style.setProperty('--paint', def.color); el.style.setProperty('--paint-dark', def.dark); el.style.setProperty('--paint-ink', inkFor(def.color)); };
  const title = createGarage(api, paint), hud = createHud(api), pause = createPause(api), complete = createComplete(api), replay = createReplay(api);
  const screens = { title, hud, pause, complete, replay };
  for (const k in screens) { screens[k].el.inert = true; el.append(screens[k].el); }
  const mute = h('button', { type: 'button', class: 'icon mute', onclick: () => { api.setMuted(!api.muted); syncMute(); } }); title.el.append(mute);
  const past = window.FAURAMIN_VERSIONS_URL; // only where a timeline sits next to the game, and never inside the timeline's own frame
  if (past && window.top === window) title.el.append(h('a', { class: 'past', href: past }, 'Versions'));
  const wave = '<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5h3L10.5 4v12L6 12.5H3z" fill="currentColor"/>';
  let lastMute = null, screen = null, view = null, run = fresh();
  function fresh() { return { orbits: [], corners: [], stats: null, track: [] }; }
  function trace(im) { // where the implement has worked, about every 1.5 m, for the finished plan
    const t = run.track, p = t[t.length - 1]; if (!im?.working) { if (p) t.push(null); return; }
    if ((!p || Math.hypot(im.x - p.x, im.z - p.z) > 1.5) && t.length < 12000) t.push({ x: im.x, z: im.z });
  }
  function syncMute() { const m = !!api.muted; if (m === lastMute) return; lastMute = m; mute.innerHTML = `${wave}${m ? '<path d="M13 8l4 4M17 8l-4 4"/>' : '<path d="M13 7.4q2 2.6 0 5.2M15.4 5.2q3.6 4.8 0 9.6"/>'}</svg>`; mute.setAttribute('aria-label', m ? 'Turn sound on' : 'Turn sound off'); pause.sound(m); }
  const nav = createPadNav(() => screens[screen].el, (menuKey) => { if (screen === 'pause') api.resume(); else if (screen === 'replay') api.endReplay?.(); else if (screen === 'title' && menuKey) title.first.click(); });
  // Escape on a focused menu button still reaches input.js, which owns pause/resume.
  const coarse = matchMedia('(pointer: coarse)').matches; setClass(el, 'touching', coarse);
  api.input?.on?.('device', (d) => setClass(el, 'touching', d === 'touch'));

  // Clicking the scenery drops focus; Enter should still press the obvious button.
  addEventListener('keydown', (e) => { if (e.code === 'Enter' && !e.repeat && screen && screen !== 'hud' && (!document.activeElement || document.activeElement === document.body)) { e.preventDefault(); screens[screen].first?.click(); } });

  const ui = {
    el,
    /** px at the bottom covered by the open menu; the camera can shift its centre up by half of this. */
    get inset() { return screens[screen]?.el.querySelector('.shelf')?.offsetHeight ?? 0; },
    get screen() { return screen; }, get choice() { return title.choice; },
    show(name) {
      if (!screens[name]) return; const from = screen; screen = name;
      if (name === 'hud') { if (from !== 'pause') { run = fresh(); hud.reset(); } paint(view?.sim?.implement?.def ?? title.selected().i); }
      if (from === 'hud' && name !== 'hud') hud.releaseTouch();
      if (name === 'title') title.sync(); else title.stop();
      if (name === 'pause') pause.sync(view); if (name === 'complete') complete.sync(view, run);
      for (const k in screens) { const on = k === name; screens[k].el.classList.toggle('show', on); screens[k].el.inert = !on; }
      api.input?.setEnabled?.(name === 'hud');
      if (name === 'hud') document.activeElement?.blur?.(); else screens[name].first?.focus({ preventScroll: true });
      name === 'hud' ? nav.stop() : nav.start(); syncMute();
    },
    frame(v) { view = v; syncMute(); if (screen === 'hud') { if (v.sim?.implement?.def) paintOnce(v.sim.implement.def); trace(v.sim?.implement); hud.frame(v); } else if (screen === 'replay') replay.frame(v); },
    event(e) {
      if (e.type === 'orbit' && fullOrbit(e)) run.orbits.push(e.quality ?? 0); else if (e.type === 'corner') run.corners.push(e.quality ?? 0); else if (e.type === 'complete') run.stats = e.stats ? { ...e.stats } : null;
      if (screen === 'hud') hud.event(e);
    },
  };
  let painted = null; function paintOnce(d) { if (d !== painted) { painted = d; paint(d); } }
  return ui;
}
