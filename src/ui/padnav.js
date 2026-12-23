// Gamepad navigation for menus: d-pad or stick moves focus spatially, A presses, B or Menu goes back. Polls only while a menu is open.
import { gamepads } from '../input.js';
export function createPadNav(getRoot, onBack) {
  let raf = 0, was = null, next = 0;
  const visible = (e) => !e.disabled && e.offsetParent !== null && e.getClientRects().length;
  function move(dx, dy) {
    const list = [...getRoot().querySelectorAll('button,a[href]')].filter(visible); if (!list.length) return;
    const cur = document.activeElement; if (!list.includes(cur)) { list[0].focus(); return; }
    const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best = null, bs = 1e9;
    for (const e of list) {
      if (e === cur) continue; const b = e.getBoundingClientRect(), x = b.left + b.width / 2 - ax, y = b.top + b.height / 2 - ay;
      const along = x * dx + y * dy, side = Math.abs(x * dy) + Math.abs(y * dx); if (along < 6) continue;
      const s = along + side * 2.4; if (s < bs) { bs = s; best = e; }
    }
    if (best) { best.focus(); best.scrollIntoView({ block: 'nearest' }); if (best.getAttribute('role') === 'radio' && best.parentElement === cur.parentElement) best.click(); }
  }
  function tick(t) {
    raf = requestAnimationFrame(tick);
    let g = null; for (const p of gamepads()) if (p?.connected) { g = p; break; } if (!g) return;
    const b = (i) => g.buttons[i]?.pressed, x = (b(15) ? 1 : 0) - (b(14) ? 1 : 0) || (Math.abs(g.axes[0]) > 0.55 ? Math.sign(g.axes[0]) : 0), y = (b(13) ? 1 : 0) - (b(12) ? 1 : 0) || (Math.abs(g.axes[1]) > 0.55 ? Math.sign(g.axes[1]) : 0);
    const s = { a: b(0), b: b(1), m: b(9), d: x || y ? `${x},${y}` : '' };
    if (was) {
      if (s.a && !was.a) { const f = document.activeElement; if (f && getRoot().contains(f)) f.click(); else move(0, 0); }
      if ((s.b && !was.b) || (s.m && !was.m)) onBack(s.m && !was.m);
      if (s.d && (s.d !== was.d || t > next)) { next = t + (s.d !== was.d ? 380 : 130); Math.abs(x) > Math.abs(y) || !y ? move(x, 0) : move(0, y); }
    }
    was = s;
  }
  return { start() { was = null; if (!raf) raf = requestAnimationFrame(tick); }, stop() { cancelAnimationFrame(raf); raf = 0; } };
}
