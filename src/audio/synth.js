// Buffers rendered once at start-up. Everything loops seamlessly because each grain is written modulo the loop length.
export function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
const buf = (ctx, d) => { const b = ctx.createBuffer(1, d.length, ctx.sampleRate); b.copyToChannel(d, 0); return b; };
function level(d, rms) { let s = 0, m = 0; for (const v of d) m += v; m /= d.length; for (let i = 0; i < d.length; i++) { d[i] -= m; s += d[i] * d[i]; } const k = rms / Math.sqrt(s / d.length || 1); for (let i = 0; i < d.length; i++) d[i] *= k; return d; }

/** Straight-six four-stroke: three firings a revolution, each cylinder a slightly different damped knock, so it has the half-order lope of a real diesel. */
export function engineLoop(ctx, rpm, load, seed) {
  const sr = ctx.sampleRate, R = rng(seed), cycle = 120 / rpm, cycles = Math.max(4, Math.round(1.7 / cycle)), n = Math.round(cycles * cycle * sr), d = new Float32Array(n);
  const len = Math.round(0.11 * sr), cyl = [];
  for (let c = 0; c < 6; c++) {
    const p = new Float32Array(len), det = 1 + (R() - 0.5) * 0.07, ph = R() * 0.3; let lp = 0, bp1 = 0, bp2 = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr, at = 1 - Math.exp(-t / 0.0012); let v = 0;
      v += 0.5 * Math.exp(-t / 0.026) * Math.sin(6.2832 * 58 * det * t + ph); v += (0.6 + 0.2 * load) * Math.exp(-t / 0.017) * Math.sin(6.2832 * 104 * det * t);
      v += (0.75 + 0.5 * load) * Math.exp(-t / 0.0105) * Math.sin(6.2832 * 193 * det * t); v += (0.5 + 0.75 * load) * Math.exp(-t / 0.0075) * Math.sin(6.2832 * 371 * det * t + 1); v += (0.16 + 0.5 * load) * Math.exp(-t / 0.0048) * Math.sin(6.2832 * 720 * det * t);
      const w = R() * 2 - 1; lp += 0.32 * (w - lp); const f = 2 * Math.sin((3.1416 * 1900) / sr); bp1 += f * bp2; bp2 += f * (w - bp1 - 0.35 * bp2); // injector clatter
      v += (0.5 - 0.1 * load) * Math.exp(-t / 0.0034) * bp2 * 0.9 + (0.06 + 0.22 * load) * Math.exp(-t / 0.02) * lp; p[i] = v * at;
    }
    cyl.push(p);
  }
  const amp = [1, 0.9, 1.06, 0.86, 1.03, 0.95], total = cycles * 6, gap = n / total;
  for (let k = 0; k < total; k++) {
    const a = amp[k % 6] * (1 + (R() - 0.5) * (0.14 - 0.05 * load)), at = Math.round(k * gap + (R() - 0.5) * gap * 0.03 + ((k % 6) - 2.5) * gap * 0.008), p = cyl[(k * 5) % 6];
    for (let i = 0; i < len; i++) { const j = (at + i + n) % n; d[j] += p[i] * a; }
  }
  return buf(ctx, level(d, 0.2));
}
/** kind: 'white' | 'pink' | 'brown'. The tail is cross-faded into the head for a clean loop. */
export function noiseLoop(ctx, sec, kind, seed) {
  const n = Math.round(sec * ctx.sampleRate), x = Math.round(0.12 * ctx.sampleRate), R = rng(seed), s = new Float32Array(n + x); let a = 0, b = 0, c = 0;
  for (let i = 0; i < n + x; i++) { const w = R() * 2 - 1; if (kind === 'white') s[i] = w; else if (kind === 'brown') { a = a * 0.996 + w * 0.06; s[i] = a; } else { a = 0.99765 * a + w * 0.099; b = 0.963 * b + w * 0.2965; c = 0.57 * c + w * 1.0527; s[i] = a + b + c + w * 0.1848; } }
  const d = s.slice(0, n); for (let i = 0; i < x; i++) { const t = i / x; d[i] = s[i] * Math.sqrt(t) + s[n + i] * Math.sqrt(1 - t); }
  return buf(ctx, level(d, 0.2));
}
/** Clods breaking over steel: a dense random patter of short pitched crumbs plus a few heavier knocks. */
export function crumbleLoop(ctx, sec, seed) {
  const sr = ctx.sampleRate, n = Math.round(sec * sr), R = rng(seed), d = new Float32Array(n);
  for (let k = 0; k < sec * 330; k++) {
    const big = R() < 0.09, f = big ? 130 + R() * 190 : 420 + R() * R() * 2600, tau = big ? 0.014 + R() * 0.012 : 0.0015 + R() * 0.005, a = (big ? 1.5 : 0.75) * R() ** 1.6, at = Math.floor(R() * n), len = Math.round(tau * 6 * sr), g = R();
    for (let i = 0; i < len; i++) { const t = i / sr; d[(at + i) % n] += a * Math.exp(-t / tau) * (Math.sin(6.2832 * f * t) * (1 - g * 0.6) + (R() * 2 - 1) * g); }
  }
  return buf(ctx, level(d, 0.2));
}
/** Open-air tail: sparse early slaps off a tree line, then a soft dark wash. */
export function airImpulse(ctx) {
  const sr = ctx.sampleRate, n = Math.round(1.5 * sr), b = ctx.createBuffer(2, n, sr);
  for (let c = 0; c < 2; c++) { const R = rng(91 + c), d = b.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / sr; lp += (0.34 - 0.2 * (t / 1.5)) * (R() * 2 - 1 - lp); d[i] = t < 0.012 ? 0 : lp * Math.exp(-t / 0.33) * 0.5; } for (const t of [0.031, 0.067, 0.113]) d[Math.round((t + c * 0.004) * sr)] += 0.22; }
  return b;
}
