import { h, setText, clamp } from './dom.js';
import { shelf, roving } from './shelf.js';
import { wordmark, fieldPlan, tractorSide, implementTile, areaHa } from './drawings.js';

const byId = (l, id) => l.find((e) => e.id === id) ?? l[0];
const spec = (name, value, frac, mark) => h('div', { class: 'spec' }, h('dt', {}, name), h('dd', {}, h('span', { class: 'meter', style: `--f:${clamp(frac, 0.03, 1).toFixed(3)}` }, mark ? h('i', { style: `--m:${mark.toFixed(3)}`, title: 'Needed by this implement' }) : null), h('b', {}, value)));
const POLES = { turbine: ['turbine', 'turbines'], pylon: ['pylon', 'pylons'], oak: ['oak', 'oaks'] };
const turn = (t) => t.wheelbase / Math.tan(t.maxSteer) * (t.articulated ? 0.8 : 1);

export function createGarage(api, paint) {
  const pick = { fieldId: byId(api.fields, api.choice?.fieldId).id, tractorId: byId(api.tractors, api.choice?.tractorId).id, implementId: byId(api.implements, api.choice?.implementId).id };
  let timer = 0; const groups = [];
  const maxP = Math.max(...api.tractors.map((t) => t.power)), maxM = Math.max(...api.tractors.map((t) => t.mass)), maxW = Math.max(...api.implements.map((t) => t.width)), maxR = Math.max(...api.tractors.map(turn));

  function group(title, key, list, draw, details) {
    const tiles = h('div', { class: 'tiles', role: 'radiogroup', 'aria-label': title });
    const name = h('h2'), more = h('div', { class: 'more' });
    for (const d of list) tiles.append(h('button', { type: 'button', role: 'radio', class: 'tile', 'data-id': d.id, 'aria-label': `${d.name}. ${d.blurb}`, html: draw(d), onclick: () => choose(d.id) }));
    roving(tiles);
    const el = h('div', { class: 'group' }, h('div', { class: 'group-head' }, h('span', { class: 'kind' }, title), name), tiles, more);
    const g = { el, sync() {
      const d = byId(list, pick[key]); setText(name, d.name);
      for (const b of tiles.children) { const on = b.dataset.id === d.id; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }
      more.replaceChildren(...[h('p', { class: 'blurb' }, d.blurb), key === 'fieldId' ? null : h('p', { class: 'blurb short' }, shortfall()), details(d)].filter(Boolean));
      more.classList.toggle('weak', key !== 'fieldId' && !!shortfall());
    } };
    function choose(id) {
      for (const o of groups) o.el.classList.toggle('open', o === g);
      if (pick[key] === id) return; pick[key] = id; sync(); clearTimeout(timer); timer = setTimeout(() => api.preview?.({ ...pick }), 260);
    }
    groups.push(g); return el;
  }

  const warn = h('p', { class: 'warn', role: 'status' });
  const start = h('button', { type: 'button', class: 'btn go', onclick: go }, 'Start');
  function go() { clearTimeout(timer); api.start({ ...pick }); }
  const sel = () => ({ t: byId(api.tractors, pick.tractorId), i: byId(api.implements, pick.implementId), f: byId(api.fields, pick.fieldId) });
  function shortfall() { const { t, i } = sel(); return t.power < i.minPower ? `${t.name} makes ${t.power} kW. ${i.name} likes ${i.minPower}, so it will be slow going.` : ''; }
  function sync() {
    for (const g of groups) g.sync(); paint(sel().i); setText(warn, shortfall());
  }

  const sf = shelf('garage', 'Choose your field and machine',
    group('Field', 'fieldId', api.fields, fieldPlan, (f) => { const n = {}; for (const o of f.obstacles) n[o.type] = (n[o.type] ?? 0) + 1;
      return h('dl', { class: 'facts' }, h('div', {}, h('dt', {}, 'Area'), h('dd', {}, `${areaHa(f).toFixed(1)} ha`)), h('div', {}, h('dt', {}, 'Obstacles'), h('dd', {}, Object.entries(n).map(([k, c]) => `${c} ${POLES[k]?.[c > 1 ? 1 : 0] ?? k}`).join(', ')))); }),
    group('Tractor', 'tractorId', api.tractors, tractorSide, (t) => h('dl', {}, spec('Power', `${t.power} kW`, t.power / maxP, byId(api.implements, pick.implementId).minPower / maxP), spec('Agility', `${turn(t).toFixed(1)} m turn`, 1.25 - turn(t) / maxR), spec('Weight', `${(t.mass / 1000).toFixed(1)} t`, t.mass / maxM))),
    group('Implement', 'implementId', api.implements, implementTile, (i) => h('dl', {}, spec('Width', `${i.width} m`, i.width / maxW), spec('Pull', `${i.minPower} kW`, i.minPower / maxP), spec('Depth', `${Math.round(i.furrow.depth * 100)} cm`, i.furrow.depth / 0.26))),
    h('div', { class: 'launch' }, start, warn));
  groups[2].el.classList.add('open');
  const el = h('div', { class: 'screen title' }, h('h1', { class: 'mark', 'aria-label': 'Fauramin', html: wordmark() }), sf);
  el.addEventListener('keydown', (e) => { if (e.code === 'Enter' && !e.repeat && e.target.getAttribute('role') === 'radio') { e.preventDefault(); go(); } });
  sync();
  return { el, first: start, sync() { Object.assign(pick, Object.fromEntries(Object.entries(api.choice ?? {}).filter(([k, v]) => v && k in pick))); sync(); }, get choice() { return { ...pick }; }, selected: sel, stop() { clearTimeout(timer); } };
}
