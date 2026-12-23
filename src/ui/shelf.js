// The one menu surface: a painted implement bar unfolds across the screen and lays a shelf of worked soil beneath it.
import { h } from './dom.js';
export function shelf(cls, label, ...kids) {
  const bar = h('div', { class: 'bar', 'aria-hidden': 'true' }, h('i', { class: 'wing l' }), h('i', { class: 'mid' }), h('i', { class: 'wing r' }));
  return h('section', { class: `shelf ${cls}`, 'aria-label': label }, bar, h('div', { class: 'soil', 'data-scroll': true }, ...kids));
}
/** Two-step button for anything that throws away work. */
export function armed(label, ask, fn, cls = 'btn') {
  let t = 0; const b = h('button', { type: 'button', class: cls }, label), off = () => { clearTimeout(t); t = 0; b.textContent = label; b.classList.remove('armed'); };
  b.addEventListener('click', () => { if (t) { off(); fn(); } else { b.textContent = ask; b.classList.add('armed'); t = setTimeout(off, 3500); } });
  b.addEventListener('blur', () => t && off()); b.disarm = off; return b;
}
export function segmented(label, opts, onPick) {
  const el = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': label });
  const bs = opts.map(([v, t]) => { const b = h('button', { type: 'button', role: 'radio', 'data-v': v, onclick: () => { set(v); onPick(v); } }, t); el.append(b); return b; });
  function set(v) { for (const b of bs) { const on = b.dataset.v === String(v); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; } }
  roving(el); return { el: h('div', { class: 'setting' }, h('span', { class: 'setting-name' }, label), el), set };
}
/** Arrow keys move and select inside a radio group. */
export function roving(el) {
  el.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.code]; if (!d) return;
    const l = [...el.querySelectorAll('[role=radio]')], i = l.indexOf(document.activeElement); if (i < 0) return;
    const n = l[(i + d + l.length) % l.length]; n.focus(); n.click(); e.preventDefault(); e.stopPropagation();
  });
}
