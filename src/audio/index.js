// Procedural farm sound. Continuous layers follow frame(); one-shots follow event(). No samples, no network.
import { tier, fullOrbit, streakMark } from '../ui/moments.js';
import { engineLoop, noiseLoop, crumbleLoop, airImpulse } from './synth.js';
const IDLE = 750, TOP = 2150, REFS = [800, 1300, 2000];
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), mix = (a, b, t) => a + (b - a) * t;
const PENTA = [0, 2, 4, 7, 9], note = (i) => 293.66 * 2 ** ((PENTA[((i % 5) + 5) % 5] + 12 * Math.floor(i / 5)) / 12); // D major pentatonic

/** opts.ctx lets tests render through an OfflineAudioContext. */
export function createAudio(opts = {}) {
  let ctx = opts.ctx ?? null, G = null, muted = false, held = false, streak = 0, step = 0, nextBird = 0, gust = 0.5, spool = 0, load = 0, rpm = 0, fold = 0, lastT = 0, lastNote = -1;
  const last = new WeakMap();
  // Glide a param, skipping changes too small to hear so automation lists stay short.
  function to(p, v, tau = 0.06) { const o = last.get(p); if (o !== undefined && Math.abs(o - v) < Math.max(1e-4, Math.abs(v) * 0.004)) return; last.set(p, v); p.setTargetAtTime(v, ctx.currentTime, tau); }
  const gain = (v, out) => { const g = ctx.createGain(); g.gain.value = v; if (out) g.connect(out); return g; };
  const filt = (type, f, q, out, db) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; if (db != null) b.gain.value = db; if (out) b.connect(out); return b; };
  const loop = (buffer, out, at = 0) => { const s = ctx.createBufferSource(); s.buffer = buffer; s.loop = true; s.connect(out); s.start(0, at); return s; };

  function build() {
    const clip = ctx.createWaveShaper(), c = new Float32Array(1025); for (let i = 0; i <= 1024; i++) { const x = i / 512 - 1, a = Math.abs(x); c[i] = Math.sign(x) * (a < 0.7 ? a : 0.7 + 0.22 * Math.tanh((a - 0.7) / 0.22)); } clip.curve = c; clip.connect(ctx.destination);
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -12; lim.knee.value = 9; lim.ratio.value = 10; lim.attack.value = 0.004; lim.release.value = 0.22; lim.connect(clip); const rumbleCut = filt('highpass', 42, 0.7, lim), master = gain(0, rumbleCut);
    const air = ctx.createConvolver(); air.normalize = false; air.buffer = airImpulse(ctx); air.connect(gain(0.16, master));
    const engine = gain(0, master), soil = gain(1, master), hyd = gain(1, master), fx = gain(0.62, master), bells = gain(0.42, master), amb = gain(1, master);
    fx.connect(gain(0.35, air)); bells.connect(gain(0.9, air)); engine.connect(gain(0.12, air));
    /* engine */
    const tone = filt('lowpass', 900, 0.5, engine), body = filt('peaking', 260, 0.9, tone, 4), chest = filt('lowshelf', 110, 0.7, body, 0), layers = [];
    REFS.forEach((r, i) => { for (const L of [0, 1]) { const g = gain(0, chest); layers.push({ r, i, L, g, s: loop(engineLoop(ctx, r, L ? 0.95 : 0.12, 11 + i * 7 + L * 3), g, i * 0.13) }); } });
    const white = noiseLoop(ctx, 2.3, 'white', 5), pink = noiseLoop(ctx, 3.7, 'pink', 6), brown = noiseLoop(ctx, 4.3, 'brown', 7), crumbs = crumbleLoop(ctx, 3.1, 8);
    const whG = gain(0, engine), whistle = ctx.createOscillator(); whistle.type = 'sine'; whistle.connect(whG); whistle.start(); const whB = filt('bandpass', 2400, 9, gain(1.4, whG)); loop(white, whB);
    const intakeG = gain(0, engine), intake = filt('bandpass', 700, 0.8, intakeG); loop(pink, intake, 1.1);
    /* soil */
    const rumG = gain(0, soil), rum = filt('lowpass', 130, 0.8, rumG); loop(brown, rum);
    const tearG = gain(0, soil), tear = filt('lowpass', 1500, 0.4, filt('highpass', 170, 0.4, tearG)), crumb = loop(crumbs, tear);
    const ripG = gain(0, soil), rip = filt('bandpass', 620, 0.7, ripG); loop(pink, rip, 0.6);
    const strawG = gain(0, soil), straw = filt('bandpass', 4300, 0.6, strawG); loop(white, straw, 0.9);
    /* sliding tyres: a low shuddering scrape with grit over it */
    const skidG = gain(0, soil), skid = filt('bandpass', 240, 1.1, skidG), gritG = gain(0, soil), grit = filt('bandpass', 1500, 0.8, gritG), chat = ctx.createOscillator(), chatG = gain(0, null); loop(brown, skid, 1.3); loop(crumbs, grit, 0.7); chat.type = 'triangle'; chat.frequency.value = 17; chat.connect(chatG); chatG.connect(skidG.gain); chat.start();
    /* hydraulics: gear pump teeth plus valve hiss */
    const pumpG = gain(0, hyd), pumpF = filt('bandpass', 520, 1.3, pumpG), pump = [1, 2.004, 3.01].map((m, i) => { const o = ctx.createOscillator(); o.type = i ? 'triangle' : 'sawtooth'; o.frequency.value = 220 * m; o.connect(gain([0.5, 0.45, 0.2][i], pumpF)); o.start(); return { o, m }; }), hissG = gain(0, hyd), hiss = filt('bandpass', 2900, 1.2, hissG); loop(white, hiss, 1.4);
    /* wind */
    const windG = gain(0, amb), wind = filt('lowpass', 420, 0.3, filt('highpass', 90, 0.4, windG)); loop(pink, wind, 2);
    const leafG = gain(0, amb); loop(pink, filt('bandpass', 2600, 0.5, leafG), 0.3);
    G = { master, engine, tone, chest, layers, whG, whistle, whB, intakeG, intake, rumG, rum, tearG, tear, crumb, ripG, rip, strawG, skidG, skid, gritG, grit, chat, chatG, pumpG, pumpF, pump, hissG, windG, wind, leafG, fx, bells, amb, white, pink };
    master.gain.setTargetAtTime(muted ? 0 : 0.56, ctx.currentTime, 0.25); nextBird = ctx.currentTime + 1.5;
  }

  /* ---- one-shots ---- */
  const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  function tone(out, t, f, peak, d, { type = 'sine', to: f2, a = 0.002, glide = d } = {}) { const o = ctx.createOscillator(), g = gain(0, out); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + glide); env(g, t, a, peak, d); o.connect(g); o.start(t); o.stop(t + a + d + 0.05); }
  function burst(out, t, type, f, q, peak, d, { to: f2, a = 0.001, src = G.white } = {}) { const s = ctx.createBufferSource(), g = gain(0, out), b = filt(type, f, q, g); s.buffer = src; s.loop = true; if (f2) { b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + d); } env(g, t, a, peak, d); s.connect(b); s.start(t, Math.random() * 1.5); s.stop(t + a + d + 0.05); }
  const steel = (t, k, base = 1) => [187, 331, 524, 811, 1290, 2070].forEach((f, i) => tone(G.fx, t, f * base * (1 + (Math.random() - 0.5) * 0.02), k * [0.2, 0.17, 0.12, 0.08, 0.05, 0.03][i], [0.5, 0.42, 0.3, 0.22, 0.15, 0.09][i]));
  function thunk(t, k = 1) { tone(G.fx, t, 128, 0.85 * k, 0.24, { to: 44, glide: 0.12 }); burst(G.fx, t, 'lowpass', 1100, 0.7, 0.5 * k, 0.07); steel(t, k); burst(G.fx, t + 0.075, 'bandpass', 1500, 2, 0.13 * k, 0.05); steel(t + 0.082, k * 0.3, 1.13); burst(G.fx, t + 0.15, 'bandpass', 1900, 3, 0.06 * k, 0.04); }
  function drop(t) { tone(G.fx, t, 86, 0.95, 0.3, { to: 36, glide: 0.16 }); burst(G.fx, t, 'lowpass', 340, 0.6, 0.75, 0.16, { src: G.pink }); burst(G.fx, t + 0.03, 'bandpass', 700, 0.6, 0.35, 0.28, { src: G.pink, a: 0.03 }); steel(t, 0.16, 0.8); }
  // Struck wood with a small bell inside it: bar partials are 1, 3.93 and 9.2.
  function bar(t, f, k = 1, ring = 0.7) { tone(G.bells, t, f, 0.34 * k, ring); tone(G.bells, t, f * 2.001, 0.07 * k, ring * 1.5, { a: 0.006 }); tone(G.bells, t, f * 3.93, 0.1 * k, ring * 0.28); tone(G.bells, t, f * 9.2, 0.03 * k, 0.05); burst(G.bells, t, 'bandpass', 1300, 1.5, 0.12 * k, 0.018); }
  function bird(t) { const n = 2 + Math.floor(Math.random() * 4), b = 2500 + Math.random() * 1900, up = Math.random() > 0.5, k = 0.006 + Math.random() * 0.009, p = ctx.createStereoPanner(); p.pan.value = Math.random() * 1.6 - 0.8; p.connect(G.amb); setTimeoutFree(p, n * 0.2 + 1); for (let i = 0; i < n; i++) tone(p, t + i * (0.09 + Math.random() * 0.05), b * (1 + 0.05 * i), k, 0.06 + Math.random() * 0.05, { to: b * (up ? 1.28 : 0.78), a: 0.012 }); }
  const setTimeoutFree = (node, s) => { if (!opts.ctx) setTimeout(() => node.disconnect(), s * 1000); };

  // Good lines are a quiet knock that climbs and comes round again; full phrases are kept for the moments the HUD makes large.
  function chime(e, q) {
    const t = ctx.currentTime, r = tier(q), kind = e.type; if (kind === 'line') streak = e.streak ?? (r >= 2 ? streak + 1 : 0);
    if (kind === 'line' || (kind === 'orbit' && !fullOrbit(e))) {
      if (kind === 'line' && streakMark(streak)) { [0, 2, 4].forEach((d, k) => bar(t + k * 0.085, note(d + 2), 0.75)); bar(t + 0.27, note(7), 0.5, 1.3); return; }
      if (r >= 2 && t - lastNote > 0.9) { lastNote = t; bar(t, note(step++ % 5), r === 3 ? 0.26 : 0.17, 0.4); } return;
    }
    if (kind === 'drift') { if (r < 2) return; tone(G.bells, t, note(0) / 2, 0.16, 0.3, { to: note(2), glide: 0.16, type: 'triangle', a: 0.02 }); bar(t + 0.17, note(4), r === 3 ? 1 : 0.5); if (r === 3) bar(t + 0.3, note(7), 0.6, 1.3); return; }
    if (!r) return; const i = Math.min(4, Math.floor(streak / 5)), k = r === 3 ? 1 : 0.5;
    bar(t, note(i), k); if (r >= 2) bar(t + 0.085, note(i + 2), k); if (kind === 'orbit' && r >= 2) bar(t + 0.18, note(i + 4), k, 1);
    if (r === 3) bar(t + (kind === 'corner' ? 0.17 : 0.3), note(i + 5), 0.5, 1.3);
  }
  function finale(t) { // seven falling-then-rising bars over two held fifths: job done
    [[0, 4], [0.17, 3], [0.34, 2], [0.62, 4], [0.79, 5], [0.96, 7], [1.36, 9]].forEach(([d, i], n) => bar(t + d, note(i), n === 6 ? 1.05 : 0.85, n === 6 ? 2 : 0.8));
    for (const [d, f] of [[0.05, 146.83], [0.05, 220], [1.36, 146.83], [1.36, 220], [1.36, 369.99]]) { tone(G.bells, t + d, f, 0.13, d > 1 ? 2.6 : 1.3, { a: 0.09, type: 'triangle' }); }
  }

  const api = {
    get context() { return ctx; },
    unlock() {
      if (!ctx) { const C = globalThis.AudioContext ?? globalThis.webkitAudioContext; if (!C) return; try { ctx = new C({ latencyHint: 'interactive' }); } catch { return; } }
      if (!G) build();
      if (!held && ctx.state === 'suspended' && ctx.resume && !opts.ctx) ctx.resume().catch(() => {});
    },
    /** {rpm 0..1, load 0..1.5, v m/s, working, width m, unfolding, timeScale, mode} */
    frame(s) {
      if (!G || held) return; const t = ctx.currentTime, dt = clamp(t - lastT, 0, 0.1); if (dt < 0.012) return; lastT = t;
      const menu = s.mode === 'title' || s.mode === 'complete', idle = s.mode === 'complete', v = idle ? 0 : Math.abs(s.v || 0), warp = clamp(((s.timeScale || 1) - 1) / 3), work = s.working && !idle && v > 0.15;
      const ease = (a, b, tau) => a + (b - a) * (1 - Math.exp(-dt / tau));
      rpm = ease(rpm, idle ? 0 : clamp(s.rpm || 0), 0.07); load = ease(load, idle ? 0 : clamp(s.load || 0, 0, 1.4), 0.1); spool = ease(spool, clamp(rpm * (0.35 + 0.75 * load)), load > spool ? 0.55 : 0.3); fold = ease(fold, s.unfolding && !idle ? 1 : 0, s.unfolding ? 0.12 : 0.06);
      /* engine: loops recorded at three speeds, never bent far from home, so timelapse gets busier but not smaller */
      const n = mix(IDLE, TOP, rpm) * (1 + 0.04 * warp), L = clamp(load), x = n <= REFS[1] ? clamp((n - REFS[0]) / (REFS[1] - REFS[0])) : 1 + clamp((n - REFS[1]) / (REFS[2] - REFS[1]));
      for (const l of G.layers) { const near = clamp(1 - Math.abs(x - l.i)), w = Math.sin(near * 1.5708) * (l.L ? Math.sin(L * 1.5708) : Math.cos(L * 1.5708)); to(l.g.gain, w, 0.05); to(l.s.playbackRate, n / l.r, 0.04); }
      const lug = clamp(load - 0.55, 0, 0.6) * clamp(1.15 - rpm);
      to(G.engine.gain, (menu ? 0.4 : 1) * (0.17 + 0.12 * rpm + 0.13 * L + 0.03 * warp)); to(G.tone.frequency, 900 + 700 * rpm + 1900 * L + 600 * warp); to(G.chest.gain, 8 * lug - 1, 0.12);
      to(G.whistle.frequency, 1500 + 2300 * spool, 0.08); to(G.whB.frequency, 1500 + 2300 * spool, 0.08); to(G.whG.gain, 0.03 * spool * spool, 0.08); to(G.intake.frequency, 420 + 700 * rpm); to(G.intakeG.gain, 0.05 + 0.16 * rpm * (0.4 + 0.6 * L));
      /* ground */
      const sp = clamp(v / 9.5, 0, 1.3), wd = Math.sqrt(clamp((s.width || 10) / 16, 0.2, 1.5)), on = work ? sp ** 0.7 * wd : 0, boost = 1 + 0.45 * warp, k = menu ? 0.45 : 1;
      to(G.rumG.gain, k * ((work ? 0.42 * on : 0.12 * sp) * boost), 0.09); to(G.rum.frequency, 95 + 70 * sp + 40 * warp);
      to(G.tearG.gain, k * 0.76 * on * boost, 0.05); to(G.tear.frequency, 900 + 1500 * sp + 1600 * warp); to(G.crumb.playbackRate, 0.72 + 0.36 * Math.min(1, sp) + 0.14 * warp);
      to(G.ripG.gain, k * 0.36 * on * boost, 0.06); to(G.rip.frequency, 420 + 330 * sp + 220 * warp); to(G.strawG.gain, k * (0.05 * on + 0.012 * sp) * (1 + warp), 0.06);
      const sk = (idle || menu ? 0 : clamp(s.slide || 0)) * Math.min(1, sp * 1.5); to(G.skidG.gain, 1.5 * sk, 0.05); to(G.chatG.gain, 0.55 * sk, 0.05); to(G.gritG.gain, 0.55 * sk, 0.05); to(G.skid.frequency, 170 + 190 * sp + 60 * sk, 0.08); to(G.grit.frequency, 1050 + 900 * sp, 0.08); to(G.chat.frequency, (s.tracks ? 26 : 13) + 8 * sp, 0.1);
      /* hydraulics */
      const pf = 205 + 120 * rpm + 46 * fold; for (const p of G.pump) to(p.o.frequency, pf * p.m, 0.09); to(G.pumpF.frequency, pf * 2.3, 0.09); to(G.pumpG.gain, k * 0.26 * fold, 0.04); to(G.hissG.gain, k * 0.06 * fold, 0.04);
      /* air */
      gust += (Math.random() - 0.5) * dt * 0.9 + (0.5 - gust) * dt * 0.25; gust = clamp(gust, 0.1, 1);
      to(G.windG.gain, (0.07 + 0.13 * gust) * (1 + 0.9 * warp + 0.3 * sp), 0.3); to(G.wind.frequency, 260 + 330 * gust + 420 * warp, 0.3); to(G.leafG.gain, 0.012 + 0.02 * gust * gust, 0.4);
      if (t > nextBird) { nextBird = t + 1.8 + Math.random() * 5.5; if (warp < 0.3) bird(t + 0.02); }
    },
    event(e) {
      if (!G || held || !e) return; const t = ctx.currentTime, q = clamp(e.quality ?? 0);
      switch (e.type) {
        case 'unfold-start': burst(G.fx, t, 'bandpass', 2300, 2, 0.3, 0.03); steel(t, 0.22, 1.5); break;
        case 'wing-down': thunk(t, 0.9 + Math.random() * 0.15); break;
        case 'unfold-done': tone(G.fx, t + 0.05, 96, 0.4, 0.16, { to: 60 }); break;
        case 'fold-done': thunk(t, 0.5); break;
        case 'lower': drop(t); break;
        case 'lift': burst(G.hissG, t, 'bandpass', 1800, 1, 1.6, 0.3, { a: 0.05 }); tone(G.fx, t, 190, 0.07, 0.38, { to: 265, type: 'triangle', a: 0.05 }); steel(t + 0.36, 0.12, 0.9); break;
        case 'soil-enter': burst(G.fx, t, 'bandpass', 480, 0.5, 0.5, 0.35, { a: 0.02, src: G.pink }); tone(G.fx, t, 64, 0.4, 0.22, { to: 42 }); break;
        case 'soil-exit': burst(G.fx, t, 'bandpass', 900, 0.6, 0.16, 0.22, { a: 0.02, to: 500, src: G.pink }); break;
        case 'line': case 'corner': case 'orbit': case 'drift': chime(e, q); break;
        case 'bump': { streak = 0; const k = clamp((e.speed ?? 2) / 5, 0.2, 1); thunk(t, 0.55 * k); burst(G.fx, t + 0.02, 'bandpass', 2700, 9, 0.9 * k, 0.42, { to: 1250, a: 0.03 }); burst(G.fx, t + 0.05, 'bandpass', 3900, 14, 0.6 * k, 0.3, { to: 2300, a: 0.04 }); break; }
        case 'bite': { const k = clamp((e.speed ?? 6) / 9, 0.3, 1); tone(G.fx, t, 92, 0.6 * k, 0.2, { to: 48, glide: 0.1 }); burst(G.fx, t, 'bandpass', 420, 0.7, 0.45 * k, 0.16, { src: G.pink }); break; }
        case 'flip': burst(G.fx, t, 'bandpass', 2100, 2, 0.22, 0.04); thunk(t + 1.45, 0.6); break;
        case 'milestone': bar(t, note(0), 0.8, 1); bar(t + 0.14, note(3), 0.8, 1.2); break;
        case 'complete': finale(t + 0.25); break;
      }
    },
    setMuted(b) { muted = !!b; if (G) G.master.gain.setTargetAtTime(muted ? 0 : 0.56, ctx.currentTime, 0.04); },
    suspend() { held = true; if (ctx && !opts.ctx) ctx.suspend().catch(() => {}); },
    resume() { held = false; if (G && ctx && !opts.ctx) ctx.resume().catch(() => {}); },
    dispose() { if (ctx && !opts.ctx) ctx.close().catch(() => {}); ctx = G = null; },
  };
  // Browsers only start audio from a gesture, so the title screen wakes up on the first touch or key.
  if (!opts.ctx && typeof addEventListener === 'function') { const wake = () => { api.unlock(); if (ctx?.state === 'running' || G) for (const n of ['pointerdown', 'keydown']) removeEventListener(n, wake, true); }; for (const n of ['pointerdown', 'keydown']) addEventListener(n, wake, true); }
  return api;
}
