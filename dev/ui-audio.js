import { createAudio } from '../src/audio/index.js';
// Scripted half minute through an OfflineAudioContext: levels, peaks and band energy per phase.
const PH = [['idle', 0, 3], ['unfold', 3, 6], ['drop', 6, 7], ['pull-in', 7, 9.5], ['work', 9.5, 14], ['timelapse', 14, 18], ['chimes', 18, 23], ['bump', 23, 24.5], ['road', 24.5, 27], ['complete', 27, 31.5], ['soil', 31.8, 33], ['slide-soil', 33.2, 35], ['slide-road', 35.2, 37.5], ['bite', 37.6, 38.2]];
const EV = [[3, 'unfold-start'], [4.35, 'wing-down'], [5.3, 'wing-down'], [5.6, 'unfold-done'], [6.1, 'lower'], [7.4, 'soil-enter'], [18.2, 'line', 0.8], [19, 'line', 0.97], [19.8, 'corner', 0.95], [20.8, 'orbit', 0.98], [23.1, 'bump', 0, 4], [24.4, 'lift'], [27.2, 'complete'], [37.62, 'bite', 0, 7.5]];
function state(t) {
  const S = (a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  if (t < 7) return { rpm: t > 3 && t < 5.6 ? 0.35 : 0.05, load: 0.05, v: 0, working: false, unfolding: t > 3 && t < 5.4, timeScale: 1, width: 16 };
  if (t < 24.4) return { rpm: 0.9 - 0.45 * S(7.4, 8.2) + 0.33 * S(8.4, 10.5), load: 0.4 + 0.6 * S(7.4, 8), v: 9 * S(7, 10), working: t > 7.4, unfolding: false, timeScale: 1 + 3 * S(14, 14.4) - 3 * S(17.6, 18), width: 16 };
  if (t < 27) return { rpm: 0.85, load: 0.25, v: 11, working: false, unfolding: false, timeScale: 1, width: 16 };
  if (t < 31.5) return { rpm: 0.85, load: 0.2, v: 9, working: true, unfolding: false, timeScale: 1, width: 16, mode: 'complete' };
  return { rpm: 0.8, load: 0.6, v: 7.5, working: t < 35, unfolding: false, timeScale: 1, width: 16, slide: t > 33 && t < 37.6 ? 1 : 0 };
}
function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } } for (let l = 2; l <= n; l <<= 1) { const a = (-2 * Math.PI) / l; for (let i = 0; i < n; i += l) for (let k = 0; k < l / 2; k++) { const c = Math.cos(a * k), s = Math.sin(a * k), u = i + k, v = u + l / 2, x = re[v] * c - im[v] * s, y = re[v] * s + im[v] * c; re[v] = re[u] - x; im[v] = im[u] - y; re[u] += x; im[u] += y; } } }
window.render = async (solo) => {
  const sr = 44100, T = 38.5, ctx = new OfflineAudioContext(2, sr * T, sr), t0 = performance.now(), a = createAudio({ ctx }); a.unlock(); const buildMs = performance.now() - t0; let i = 0;
  for (let t = 0; t < T; t += 1024 / sr) ctx.suspend(t).then(() => { a.frame(state(ctx.currentTime)); while (i < EV.length && EV[i][0] <= ctx.currentTime) { const e = EV[i++]; a.event({ type: e[1], quality: e[2], speed: e[3] }); } ctx.resume(); });
  const b = await ctx.startRendering(), d = b.getChannelData(0), dB = (x) => +(20 * Math.log10(x || 1e-9)).toFixed(1), rows = [];
  for (const [name, s, e] of PH) {
    let p = 0, q = 0; for (let k = Math.floor(s * sr); k < e * sr; k++) { p = Math.max(p, Math.abs(d[k])); q += d[k] * d[k]; }
    const N = 8192, bands = [60, 150, 400, 1200, 4000, 22050], en = bands.map(() => 0), mag = new Float64Array(N / 2); let c = 0, m = 0;
    for (let w = 0; w < 14; w++) { const o = Math.floor((s + ((e - s) * w) / 14) * sr), re = new Float64Array(N), im = new Float64Array(N); for (let k = 0; k < N; k++) re[k] = (d[o + k] || 0) * (0.5 - 0.5 * Math.cos((6.2832 * k) / N)); fft(re, im); for (let k = 1; k < N / 2; k++) { const E = re[k] ** 2 + im[k] ** 2, f = (k * sr) / N; mag[k] += E; en[bands.findIndex((x) => f <= x)] += E; c += f * Math.sqrt(E); m += Math.sqrt(E); } }
    const tot = en.reduce((x, y) => x + y); let top = [...mag].map((v, k) => [v, k]).sort((x, y) => y[0] - x[0]).slice(0, 4).map((x) => Math.round((x[1] * sr) / N));
    rows.push({ name, rms: dB(Math.sqrt(q / ((e - s) * sr))), peak: dB(p), centroid: Math.round(c / m), bands: en.map((x) => Math.round((100 * x) / tot)).join('/'), top: top.join(',') });
  }
  const wav = new DataView(new ArrayBuffer(44 + d.length * 2)), w4 = (o, s) => [...s].forEach((ch, k) => wav.setUint8(o + k, ch.charCodeAt(0))); w4(0, 'RIFF'); wav.setUint32(4, 36 + d.length * 2, true); w4(8, 'WAVEfmt '); wav.setUint32(16, 16, true); wav.setUint16(20, 1, true); wav.setUint16(22, 1, true); wav.setUint32(24, sr, true); wav.setUint32(28, sr * 2, true); wav.setUint16(32, 2, true); wav.setUint16(34, 16, true); w4(36, 'data'); wav.setUint32(40, d.length * 2, true); for (let k = 0; k < d.length; k++) wav.setInt16(44 + k * 2, Math.max(-1, Math.min(1, d[k])) * 32767, true);
  let bin = ''; const u = new Uint8Array(wav.buffer); for (let k = 0; k < u.length; k += 32768) bin += String.fromCharCode(...u.subarray(k, k + 32768));
  // loop seam check: biggest sample step should not exceed what the material itself does
  return { rows, buildMs: Math.round(buildMs), wav: btoa(bin), nan: d.some((x) => !Number.isFinite(x)) };
};
