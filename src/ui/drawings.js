// Everything here is drafted from the config data: true shapes at true relative scale.
import { inkFor } from './dom.js';
const S = 'xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"';
const r1 = (n) => Math.round(n * 100) / 100;

/* ---- wordmark: letters laid as furrow passes, the newest pass overwriting the older one ---- */
const LETTERS = [ // [advance, passes...] centre lines; baseline 72, x-height 30
  [24, 'M8 72V20A14 14 0 0 1 22 6H27', 'M-6 34H25'],
  [42, 'M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30', 'M42 30V72'],
  [42, 'M0 30V51A21 21 0 0 0 42 51', 'M42 30V72'],
  [23, 'M0 51A21 21 0 0 1 21 30H25', 'M0 30V72'],
  [42, 'M21 30A21 21 0 1 0 21 72A21 21 0 1 0 21 30', 'M42 30V72'],
  [68, 'M34 47A17 17 0 0 1 68 47V72', 'M0 47A17 17 0 0 1 34 47V72', 'M0 30V72'],
  [0, 'M0 30V72'],
  [42, 'M0 51A21 21 0 0 1 42 51V72', 'M0 30V72'],
];
export function wordmark() {
  let x = 16, under = '', over = '';
  LETTERS.forEach(([adv, ...ps], i) => {
    const t = `transform="translate(${x} 10)"`;
    under += `<g ${t}>${ps.map((p) => `<path d="${p}" stroke="#211610" stroke-width="27" stroke-linejoin="round" stroke-linecap="square"/>`).join('')}</g>`;
    over += `<g ${t}>${ps.map((p) => `<path d="${p}" stroke="#f6ead0" stroke-width="17"/><path d="${p}" stroke="#211610" stroke-width="10.4"/><path d="${p}" stroke="#f6ead0" stroke-width="3.8"/>`).join('')}</g>`;
    if (i === 6) { under += `<circle cx="${x}" cy="20" r="14" fill="#211610" stroke="none"/>`; over += `<circle cx="${x}" cy="20" r="8.5" fill="var(--paint)" stroke="none"/>`; }
    x += adv + 26;
  });
  const w = x - 26 + 16;
  return `<svg ${S} viewBox="0 0 ${w} 97" fill="none">${under}${over}</svg>`;
}

/* ---- furrow glyphs for callouts: three passes, lit from the inside by grade ---- */
export function furrowGlyph(kind, lit) {
  const g = { orbit: (o) => `M${22 + o} 22A${o} ${o} 0 1 1 ${22 + o - 0.01} 21.9`, corner: (o) => `M${44 - o * 2} 42V${44 - o * 2}H42`, line: (o) => `M${o * 2 - 1} 42V2`, drift: (o) => `M${o - 1} 42V22A${23 - o} ${23 - o} 0 0 1 ${45 - o} 22V36` }[kind] ?? ((o) => `M2 ${o * 2 - 1}H42`);
  const at = kind === 'orbit' ? [6, 12, 18] : kind === 'corner' ? [6, 13, 20] : [5, 11.5, 18];
  return `<svg ${S} viewBox="0 0 44 44" fill="none">${at.map((o) => `<path d="${g(o)}" stroke="#211610" stroke-width="7.5"/>`).join('')}${at.map((o, i) => `<path class="pass" style="--i:${i}" pathLength="1" d="${g(o)}" stroke="${i < lit ? 'var(--gold)' : 'rgba(246,234,208,.32)'}" stroke-width="3.6"/>`).join('')}</svg>`;
}

/* ---- field plan ---- */
export function bounds(def) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (const [x, z] of def.polygon) { a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, z); d = Math.max(d, z); }
  return { minX: a, minZ: b, maxX: c, maxZ: d, w: c - a, h: d - b };
}
export function areaHa(def) { let s = 0; const p = def.polygon; p.forEach(([x, z], i) => { const [u, v] = p[(i + 1) % p.length]; s += x * v - u * z; }); return Math.abs(s) / 2 / 1e4; }
export function fieldPlan(def) {
  const b = bounds(def), k = 46 / Math.max(b.w, b.h), X = (x) => r1(32 + (x - b.minX - b.w / 2) * k), Y = (z) => r1(27 + (z - b.minZ - b.h / 2) * k);
  const pts = def.polygon.map(([x, z]) => `${X(x)},${Y(z)}`).join(' ');
  const poles = def.obstacles.map((o) => `<circle cx="${X(o.x)}" cy="${Y(o.z)}" r="${Math.max(1.9, r1(o.keepR * k))}" fill="${o.type === 'oak' ? '#4f7a33' : '#f6ead0'}" stroke="#211610" stroke-width="1"/>`).join('');
  return `<svg ${S} viewBox="0 0 64 54"><polygon points="${pts}" fill="var(--gold)" stroke="#f6ead0" stroke-width="1.4" stroke-linejoin="round"/>${poles}</svg>`;
}

/* ---- tractor, side elevation, all at one scale ---- */
export function tractorSide(def) {
  const k = 7, base = 46, L = def.length * k, c = def.colors, big = def.mass / 25500, R = def.articulated ? 6.6 : def.drive === 'tracks' ? 6 : 5.4 + big * 2.4;
  const x0 = 32 - L / 2, rear = x0 + R * 0.95, wb = def.wheelbase * k, front = rear + wb, fr = def.articulated ? R : R * 0.72;
  const deck = base - R * 1.15, hoodH = 6 + big * 3.4, cabW = 10 + big * 3, cabH = 10 + big * 2, nose = x0 + L;
  const cabX = def.articulated ? rear + wb * 0.42 : rear - cabW * 0.32;
  const wheel = (x, r) => `<circle cx="${r1(x)}" cy="${r1(base - r)}" r="${r1(r)}" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${r1(x)}" cy="${r1(base - r)}" r="${r1(r * 0.46)}" fill="${c.rim}"/>`;
  const track = `<path d="M${r1(rear - 4)} ${base}H${r1(front + 4)}Q${r1(front + 8)} ${base} ${r1(front + 6)} ${base - 5}L${r1(front + 2)} ${base - 9}L${r1(rear + 1)} ${base - 13}Q${r1(rear - 5)} ${base - 14} ${r1(rear - 7)} ${base - 6}Q${r1(rear - 8)} ${base} ${r1(rear - 4)} ${base}Z" fill="#15100d" stroke="#f6ead0" stroke-opacity=".28" stroke-width=".7"/><circle cx="${r1(rear)}" cy="${base - 7.5}" r="3.6" fill="${c.rim}"/><circle cx="${r1(front + 2)}" cy="${base - 4.5}" r="2.6" fill="${c.rim}"/>`;
  const body = def.articulated
    ? `<path d="M${r1(x0 + 1)} ${r1(deck + 1)}h${r1(wb * 0.55)}v4h${r1(-wb * 0.55)}z" fill="${c.dark}"/><path d="M${r1(cabX)} ${r1(deck + 4)}V${r1(deck - hoodH)}H${r1(nose - 2)}q2 0 2 3V${r1(deck + 4)}z" fill="${c.body}"/>`
    : `<path d="M${r1(rear - R * 0.9)} ${r1(deck + 4)}q1-6 6-6H${r1(cabX + cabW)}V${r1(deck - hoodH + 1)}L${r1(nose - 3)} ${r1(deck - hoodH + 2.5)}q3 0 3 4V${r1(deck + 4)}z" fill="${c.body}"/>`;
  return `<svg ${S} viewBox="0 0 64 54"><path d="M2 ${base + 0.5}H62" stroke="#f6ead0" stroke-opacity=".25"/>${body}
    <path d="M${r1(cabX)} ${r1(deck - 1)}V${r1(deck - hoodH - cabH + 2)}H${r1(cabX + cabW - 1.5)}L${r1(cabX + cabW + 1)} ${r1(deck - 1)}Z" fill="${c.cab}" stroke="${c.body}" stroke-width="1.3"/><path d="M${r1(cabX - 1.4)} ${r1(deck - hoodH - cabH + 1.2)}h${r1(cabW + 1.6)}" stroke="${c.body}" stroke-width="2.4"/>
    <path d="M${r1(cabX + cabW + 3)} ${r1(deck - hoodH + 2)}v-6" stroke="#15100d" stroke-width="1.5"/><path d="M${r1(cabX + cabW + 1.5)} ${r1(deck - hoodH * 0.35)}H${r1(nose - 1)}" stroke="${c.accent}" stroke-width="1.3"/>
    ${def.drive === 'tracks' ? track : wheel(rear, R) + wheel(front, fr)}</svg>`;
}

/* ---- implement, seen from behind. Wings are nested groups so the HUD can fold them for real ---- */
function tines(def, a, b, k, y) {
  const f = def.furrow.spacing, n = Math.max(1, Math.round((b - a) / Math.max(f, 2.6 / k))), st = (b - a) / n; let s = '';
  for (let i = 0; i < n; i++) {
    const x = r1((a + (i + 0.5) * st) * k);
    if (def.kind === 'disc') s += `<ellipse cx="${x}" cy="${y + 5}" rx="1" ry="4"/>`;
    else if (def.kind === 'plow') { const w = Math.min(5, st * k * 0.72); s += `<path d="M${r1(x - w / 2)} ${y}l${r1(w * 0.3)} 8.5h${r1(w)}l${r1(-w * 0.5)}-8.5z"/>`; }
    else s += `<path d="M${x} ${y}v${def.kind === 'tiller' ? 5 : 7.5}" />`;
  }
  return `<g class="tines" ${def.kind === 'cultivator' || def.kind === 'tiller' ? 'fill="none" stroke="#f6ead0" stroke-opacity=".75" stroke-width="1"' : 'fill="#f6ead0" fill-opacity=".8"'}>${s}</g>`;
}
function section(def, s, k, live) {
  const x = s.a * k, w = (s.b - s.a) * k, kids = def.sections.filter((c) => c.parent === s.id).map((c) => section(def, c, k, live)).join('');
  const beam = `<rect x="${r1(x)}" y="-3" width="${r1(w)}" height="5.4" rx="1" fill="${def.color}" stroke="#211610" stroke-width=".6"/><path d="M${r1(x + 1)} -.3h${r1(w - 2)}" stroke="#211610" stroke-opacity=".45" stroke-width=".9"/>`;
  const roller = def.kind === 'tiller' ? `<rect x="${r1(x + 0.6)}" y="6.6" width="${r1(w - 1.2)}" height="3" rx="1.4" fill="#f6ead0" fill-opacity=".5"/>` : '';
  const mirror = def.reversible ? `<g transform="scale(1 -1)">${tines(def, s.a, s.b, k, 2.4)}</g>` : '';
  return `<g${s.hinge != null ? ` data-wing="${s.id}" data-hinge="${r1(s.hinge * k)}"` : ''}>${tines(def, s.a, s.b, k, 2.4)}${mirror}${beam}${roller}${s.hinge != null ? `<circle cx="${r1(s.hinge * k)}" cy="0" r="2" fill="#f6ead0" stroke="#211610" stroke-width=".7"/>` : ''}${kids}</g>`;
}
const rootSections = (def) => def.sections.filter((s) => !s.parent).sort((a, b) => (a.hinge != null) - (b.hinge != null));
export function implementTile(def) {
  const k = 58 / 24;
  return `<svg ${S} viewBox="0 0 64 54"><path d="M2 38.5H62" stroke="#f6ead0" stroke-opacity=".25"/><path d="M${r1(32 - (def.width / 2) * k)} 41v4M${r1(32 + (def.width / 2) * k)} 41v4M${r1(32 - (def.width / 2) * k)} 43H${r1(32 + (def.width / 2) * k)}" stroke="#f6ead0" stroke-opacity=".5"/><g transform="translate(32 28)">${rootSections(def).map((s) => section(def, s, k)).join('')}<path d="M-3 -3L0 -9L3 -3" fill="none" stroke="${def.color}" stroke-width="1.6"/></g></svg>`;
}
/** Live rear-view diagram. update(impl) mirrors real wing angle, flex, lift and plough roll-over. */
export function implementDiagram(def, W = 188, H = 74) {
  const span = Math.max(def.width, 10), k = (W - 12) / span, ground = H - 12;
  const box = document.createElement('div'); box.className = 'rig';
  box.innerHTML = `<svg ${S} viewBox="0 0 ${W} ${H}"><g class="rig-crop" stroke="var(--gold)" stroke-width="1.4">${Array.from({ length: Math.floor(W / 5) }, (_, i) => `<path d="M${i * 5 + 3} ${ground + 9}v${-7 - ((i * 7) % 4)}"/>`).join('')}</g>
    <rect class="rig-soil" x="${r1(W / 2 - (def.width / 2) * k)}" y="${ground - 3}" width="${r1(def.width * k)}" height="13" fill="#5a4334"/><path d="M0 ${ground + 9.5}H${W}" stroke="#f6ead0" stroke-opacity=".35"/>
    <g class="rig-frame">${rootSections(def).map((s) => section(def, s, k)).join('')}<path d="M-6 -3L0 -13L6 -3" fill="none" stroke="${def.color}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`;
  const frame = box.querySelector('.rig-frame'), soil = box.querySelector('.rig-soil');
  const wings = [...box.querySelectorAll('[data-wing]')].map((el) => ({ el, id: el.dataset.wing, h: Number(el.dataset.hinge), last: '' }));
  const defs = Object.fromEntries(def.sections.map((s) => [s.id, s])); let lf = '', ls = '';
  return { el: box, update(im) {
    const low = im.lower ?? 0, y = ground - 25 + low * 17, roll = def.reversible ? (im.flip ?? (im.side < 0 ? 1 : 0)) * 180 : 0;
    const t = `translate(${W / 2} ${r1(y)})${roll ? ` rotate(${Math.round(roll)})` : ''}`; if (t !== lf) { lf = t; frame.setAttribute('transform', t); }
    const o = im.working ? '1' : '0'; if (o !== ls) { ls = o; soil.style.opacity = o; }
    for (const w of wings) {
      const st = im.wings?.[w.id]; if (!st) continue;
      const a = ((Math.abs(st.angle ?? (1 - st.t) * defs[w.id].foldAngle) + (st.flex ?? 0)) * 180) / Math.PI * (w.h > 0 ? -1 : 1), s = `rotate(${Math.round(a * 4) / 4} ${w.h} 0)`;
      if (s !== w.last) { w.last = s; w.el.setAttribute('transform', s); }
    }
  } };
}

/* ---- ploughing-match rosette ---- */
export function rosette(def, place) {
  const paint = place ? def.color : '#8a6b4c', ink = inkFor(paint); let p = '';
  for (let i = 0; i < 20; i++) { const a = (i / 20) * 360; p += `<path transform="rotate(${a} 60 56)" d="M52 22Q60 4 68 22L60 56Z" fill="${i % 2 ? '#f6ead0' : paint}"/>`; }
  return `<svg ${S} viewBox="0 0 120 150"><path d="M44 84L30 146L46 134L56 146L62 88ZM76 84L90 146L74 134L64 146L58 88Z" fill="${def.dark}"/><path d="M50 84L42 138L56 146L62 88Z" fill="${paint}"/>${p}<circle cx="60" cy="56" r="29" fill="${paint}" stroke="#f6ead0" stroke-width="2.4"/><circle cx="60" cy="56" r="24" fill="none" stroke="${ink}" stroke-opacity=".45"/><text x="60" y="${place ? 66 : 64}" text-anchor="middle" fill="${ink}" class="ros">${['Done', '1st', '2nd', '3rd'][place]}</text></svg>`;
}
