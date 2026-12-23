// Tiny DOM helpers. Every live write goes through these setters, which skip unchanged values.
export function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v; // only ever called with our own static markup
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) el.append(c);
  return el;
}
export function setText(el, s) { if (el._t !== s) { el._t = s; el.textContent = s; } }
export function setAttr(el, k, v) { const c = (el._a ??= {}); if (c[k] !== v) { c[k] = v; v == null ? el.removeAttribute(k) : el.setAttribute(k, v); } }
export function setClass(el, k, on) { const c = (el._c ??= {}); on = !!on; if (c[k] !== on) { c[k] = on; el.classList.toggle(k, on); } }
export function setVar(el, k, v) { const c = (el._v ??= {}); if (c[k] !== v) { c[k] = v; el.style.setProperty(k, v); } }

const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex) => { const n = parseInt(hex.slice(1), 16); return 0.2126 * lin((n >> 16) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255); };
// Which of cream / soil reads better on a given paint.
export function inkFor(hex) { const l = lum(hex); return (lum('#f6ead0') + 0.05) / (l + 0.05) > (l + 0.05) / (lum('#211610') + 0.05) ? '#f6ead0' : '#211610'; }

export const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('fauramin.ui.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('fauramin.ui.' + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
