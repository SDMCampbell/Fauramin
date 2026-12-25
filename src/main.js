import * as THREE from 'three';
import { TRACTORS } from './config/tractors.js';
import { IMPLEMENTS } from './config/implements.js';
import { FIELDS } from './config/fields.js';
import { Simulation } from './sim/simulation.js';
import { makeAutopilot } from './sim/autopilot.js';
import { Easy } from './sim/easy.js';
import { createSurface } from './render/surface/index.js';
import { createWorld } from './render/world/index.js';
import { createTractorModel, createImplementModel } from './render/models/index.js';
import { createFx } from './render/fx/index.js';
import { createGuide } from './render/guide.js';
import { createUI } from './ui/index.js';
import { createInput } from './input.js';
import { createAudio } from './audio/index.js';
import { CameraRig } from './camera.js';

const SLIDE_VIEW = 0.72, DT = 1 / 120, BOOST = 4, BOOST_HAND = 1.25, HAND_LINGER = 0.35, REPLAY_SECONDS = 24;
const params = new URLSearchParams(location.search);
const byId = (l, id) => l.find((e) => e.id === id) ?? l[0];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('fauramin.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('fauramin.' + k, JSON.stringify(v)); } catch { /* private mode */ } } };
const lerp = (a, b, t) => a + (b - a) * t;
const lerpAngle = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;

function boot() {
  const canvas = document.getElementById('view');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
  catch { document.getElementById('fatal').style.display = 'grid'; return; }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const camera = new THREE.PerspectiveCamera(62, 1, 0.5, 6000), rig = new CameraRig(camera);
  const input = createInput(window), audio = createAudio();
  let quality = params.get('quality') ?? store.get('quality', matchMedia('(pointer: coarse)').matches ? 'low' : 'high');
  let muted = store.get('muted', false), assistMode = store.get('assist', 'soft'), touchMode = store.get('touch', 'simple');
  const easy = new Easy(), easyOn = () => touchMode === 'simple' && input.device === 'touch' && !pilot && !replay && !forced;
  let choice = { fieldId: params.get('field') ?? store.get('field', 'windrow'), tractorId: params.get('tractor') ?? 'verdant', implementId: params.get('implement') ?? 'talon16' };
  let scene, world, surface, fx, guide, tractor, impl, sim, pilot = null, replay = null;
  let mode = 'title', acc = 0, time = 0, timeScale = 1, cruise = false, handT = 0, fps = 60, pixelRatio = 1, slow = 0, manual = false, forced = null;
  let frameNo = 0, inset = 0; const exhaust = new THREE.Vector3();
  const focus = { x: 0, z: 0, yaw: 0, v: 0, look: 0 };
  let finT = -1; const finder = { on: false, seen: false, id: null, idle: 0, area: 0, dist: 0, angle: 0, sx: 0.5, sy: 0.5, p: new THREE.Vector3(), v: new THREE.Vector3() };

  function disposeStage() { for (const o of [surface, world, tractor, impl, fx, guide]) o?.dispose?.(); }
  function buildStage() {
    disposeStage();
    const fieldDef = byId(FIELDS, choice.fieldId), tractorDef = byId(TRACTORS, choice.tractorId), implementDef = byId(IMPLEMENTS, choice.implementId);
    sim = new Simulation({ fieldDef, tractorDef, implementDef }); sim.assist.mode = assistMode;
    scene = new THREE.Scene();
    world = createWorld({ renderer, scene, fieldDef, quality });
    surface = createSurface({ renderer, scene, fieldSim: sim.field, fieldDef, quality });
    fx = createFx({ scene, quality }); guide = createGuide({ scene, quality });
    tractor = createTractorModel(tractorDef); impl = createImplementModel(implementDef, tractorDef);
    scene.add(tractor.group, impl.group);
    rig.obstacles = fieldDef.obstacles; rig.setField(fieldDef.polygon); replay = null; finT = -1; finder.id = null; acc = 0; easy.reset(); snapCamera();
  }
  // --- r6: the finish. One clock that only runs while the game does, so pausing holds it and a new field clears it.
  function finale(real) {
    if (finT < 0 || mode !== 'play') return; finT += real;
    if (manual || finT > 0.9) rig.startReveal();
    if (manual || finT > 6.4) showCard();
  }
  function showCard() { finT = -1; rig.startReveal(); setMode('complete'); }
  const skipFinale = () => { if (mode === 'play' && finT > 1.2) showCard(); };
  // Where the nearest leftover is, once the player has stopped turning fresh ground near the end of a field.
  function find(s, real) {
    const f = s.field, im = s.implement; finder.on = false;
    finder.idle = s.score.stats.area > finder.area + 1e-3 ? 0 : finder.idle + real; finder.area = s.score.stats.area;
    if (mode !== 'play' || replay || s.finished || f.progress < 0.9 || finder.idle < 1) return finder;
    let best = null, bd = 1e9;
    for (const p of f.remainingPatches()) {
      const box = (p.maxX - p.minX) * (p.maxZ - p.minZ), slim = box < p.area * 3 + 4, x = slim ? Math.max(p.minX, Math.min(p.maxX, im.x)) : p.x, z = slim ? Math.max(p.minZ, Math.min(p.maxZ, im.z)) : p.z;
      const d = Math.hypot(x - im.x, z - im.z) * (finder.id && Math.hypot(p.x - finder.id.x, p.z - finder.id.z) < 3 ? 0.7 : 1); // do not flicker between two equally near ones
      if (d < bd) { bd = d; best = { x, z, id: p }; }
    }
    if (!best) return finder;
    finder.id = { x: best.id.x, z: best.id.z }; finder.dist = Math.hypot(best.x - im.x, best.z - im.z); finder.on = finder.dist > im.def.width * 0.75;
    finder.p.set(best.x, 1.2, best.z).project(camera); finder.v.set(best.x, 1.2, best.z).applyMatrix4(camera.matrixWorldInverse);
    const seen = finder.v.z < 0 && Math.abs(finder.p.x) < 0.88 && finder.p.y < 0.62 && finder.p.y > -0.6;
    camera.getWorldDirection(finder.v); finder.angle = Math.atan2(best.x - focus.x, -(best.z - focus.z)) - Math.atan2(finder.v.x, -finder.v.z);
    finder.seen = seen; finder.sx = (finder.p.x + 1) / 2; finder.sy = (1 - finder.p.y) / 2; return finder;
  }
  function active() { return replay ?? sim; }
  function snapCamera() { const v = active().vehicle; rig.snap({ x: v.x, z: v.z, yaw: v.yaw }); }
  function setMode(m) { mode = m; rig.cineT = m === 'title' ? 1 : 0; ui.show(m === 'play' ? 'hud' : m); input.setTouch?.(m === 'play'); if (m === 'pause') audio.suspend(); else audio.resume(); stayAwake(m === 'play' || m === 'replay'); }
  // One-thumb driving leaves long stretches with nothing touching the screen: do not let the phone dim in the middle of a field.
  let lock = null, wantLock = false;
  function stayAwake(b) { wantLock = b; if (!b) { lock?.release?.().catch(() => {}); lock = null; } else if (!lock && navigator.wakeLock && input.device === 'touch' && !document.hidden) navigator.wakeLock.request('screen').then((l) => { if (!wantLock) return l.release(); lock = l; l.addEventListener('release', () => { if (lock === l) lock = null; }); }).catch(() => {}); }

  const api = {
    tractors: TRACTORS, implements: IMPLEMENTS, fields: FIELDS, input, choice,
    get quality() { return quality; }, get muted() { return muted; }, get assist() { return assistMode; }, get touchMode() { return touchMode; },
    preview(c) { choice = { ...choice, ...c }; api.choice = choice; buildStage(); pilot = makeAutopilot(sim); rig.cine = 1; },
    start(c = {}) {
      choice = { ...choice, ...c }; api.choice = choice; store.set('field', choice.fieldId); audio.unlock();
      buildStage(); pilot = params.has('auto') ? makeAutopilot(sim) : null; cruise = false; timeScale = 1; setMode('play'); rig.cine = reduced ? 0 : 0.7; canvas.focus?.();
    },
    resume() { if (mode === 'pause') setMode('play'); },
    pause() { if (mode === 'play') setMode('pause'); },
    restart() { api.start(); },
    menu() { cruise = false; api.preview({}); setMode('title'); },
    setAssist(m) { assistMode = m; store.set('assist', m); sim.assist.mode = m; },
    setTouchMode(m) { touchMode = m; store.set('touch', m); input.releaseAll(); if (sim.implement.targetUnfold && sim.vehicle.dist > 1) easy.started = true; },
    setQuality(q) { quality = q; store.set('quality', q); }, // applied on next stage build
    setMuted(b) { muted = b; store.set('muted', b); audio.setMuted(b); },
    replay() { rig.endReveal(true); replay = sim.makeReplay(); surface.reset(); fx.reset(); acc = 0; snapCamera(); setMode('replay'); },
    endReplay() { finishReplay(); },
  };
  const ui = createUI(document.getElementById('ui'), api);
  audio.setMuted(muted);

  function finishReplay() {
    if (!replay) return;
    // fast-forward the remaining strokes so the finished field is what stays on screen
    while (!replay.finished) { replay.step(DT); if (replay.strokes.length > 2000) flushStrokes(replay, true); }
    flushStrokes(replay, true); surface.syncFromSim?.();
    replay = null; rig.startReveal(); setMode('complete');
  }
  function flushStrokes(s, bulk) { if (!s.strokes.length) return; if (bulk) surface.paintMany(s.strokes, { dry: true }); else for (const st of s.strokes) surface.paint(st); s.strokes.length = 0; }

  const playing = () => mode === 'play';
  input.on('fold', () => playing() && sim.implement.toggleFold());
  input.on('lower', () => playing() && sim.implement.toggleLower());
  input.on('lower', skipFinale); input.on('thumb', skipFinale); canvas.addEventListener('pointerdown', skipFinale); addEventListener('keydown', (e) => { if (e.code !== 'Enter' || e.repeat || mode !== 'play' || finT <= 1.2) return; e.preventDefault(); e.stopImmediatePropagation(); skipFinale(); });
  input.on('cruise', () => { if (playing()) cruise = !cruise; });
  input.on('camera', () => { if (mode === 'play' || mode === 'replay') rig.cycle(); });
  input.on('assist', () => { if (playing()) api.setAssist({ off: 'soft', soft: 'gps', gps: 'off' }[assistMode]); });
  input.on('reset', () => { if (playing()) { sim.vehicle.reset(sim.field.def?.start ?? byId(FIELDS, choice.fieldId).start); sim.implement.reset(sim.vehicle); snapCamera(); } });
  input.on('pause', () => { if (mode === 'play') api.pause(); else if (mode === 'pause') api.resume(); else if (mode === 'replay') finishReplay(); });
  input.on('mute', () => api.setMuted(!muted));
  input.on('zoom', (d) => { if (mode === 'play' || mode === 'replay') rig.addZoom(d); });
  addEventListener('blur', () => { if (mode === 'play' && !manual) api.pause(); });

  const ctl = { throttle: 0, steer: 0, brake: 0, hand: false, boost: false, analog: false };
  function readControls(dt) {
    ctl.pilot = false; // the title screen's demo driver sets this; left on, it would switch the steering assist off for the player
    if (forced) return Object.assign(ctl, { throttle: 0, steer: 0, brake: 0, hand: false, boost: false, analog: false }, forced);
    if (pilot && !replay) return Object.assign(ctl, { boost: false, hand: false, brake: 0, analog: true }, pilot.controls(dt));
    if (easyOn()) { input.sample(); cruise = false; Object.assign(ctl, easy.controls(input.touch, sim, dt)); input.touch.tap = false; return ctl; }
    const s = input.sample(); Object.assign(ctl, s);
    if (cruise) { if (s.throttle < -0.1 || s.brake > 0.1) cruise = false; else ctl.throttle = 1; }
    return ctl;
  }

  function advance(real) {
    const s = active(); let target = 1;
    if (mode === 'replay') target = Math.max(6, sim.time / REPLAY_SECONDS);
    else if (pilot) target = mode === 'play' ? Number(params.get('speed') ?? 1) : 1;
    else if (mode === 'play') {
      // Timelapse eases to near real time while the wheel is really in the player's hands (at 4x a normal reaction is four times as late),
      // and runs on at full pace on straights and once the assist holds the line or the ring.
      const c = readControls(real * timeScale); handT = Math.abs(c.steer) > 0.3 && !sim.assist.state.engaged ? HAND_LINGER : handT - real;
      target = easyOn() ? easy.pace : c.boost && !sim.vehicle.loose ? (handT > 0 ? BOOST_HAND : BOOST) : 1;
    }
    timeScale = lerp(timeScale, target, 1 - Math.exp(-real / (target < timeScale ? 0.09 : 0.18)));
    acc += real * timeScale;
    let n = Math.min(Math.floor(acc / DT), mode === 'replay' ? 2400 : 240); acc -= n * DT; if (acc > DT * 4) acc = 0;
    while (n-- > 0 && !s.finished) {
      if (replay) replay.step(DT); else { if (pilot) readControls(DT); sim.step(ctl, DT); }
    }
    flushStrokes(s);
    for (const e of s.events) handle(e, s);
    s.events.length = 0;
    if (replay?.finished) { if (!rig.revealT) { flushStrokes(replay, true); surface.syncFromSim?.(); rig.startReveal(); } else if (rig.reveal >= 1) finishReplay(); }
  }
  // --- r3: mass you can see. Camera dip + sprung tractor body + implement frame all answer the same event.
  function knock(e, im, k) {
    if (e.type === 'lower') { rig.thump(0.55 * k); tractor.jolt(0.95 * k, 0.42 * k); }
    else if (e.type === 'lift') { rig.thump(-0.12 * k); tractor.jolt(-0.3 * k, -0.25 * k); }
    else if (e.type === 'wing-down') { const side = e.section[0] === 'R' ? 1 : -1, a = k * Math.min(1.2, 0.5 + (e.speed ?? 1) * 0.25); rig.thump(0.4 * a); tractor.jolt(0.35 * a, 0, side * 0.3 * a); impl.jolt(side * 0.5 * a, 0.5 * a); }
  }
  // the slide seen in the body: she rocks away as the tail lets go and drops back square with a thud when the tyres bite
  let wasOut = 0;
  function skidFeel(v) {
    const out = v.loose && Math.abs(v.slide) > 0.2 ? Math.sign(v.slide) : 0; if (out === wasOut) return;
    if (mode === 'play' || mode === 'replay') { if (out) { tractor.jolt(0.12, 0.1, -out * 0.55); rig.thump(0.12); } else { tractor.jolt(0.45, -0.3, wasOut * 0.4); rig.thump(0.3); if (!replay) audio.event({ type: 'bite', speed: v.v }); } }
    wasOut = out;
  }
  // Where a perfect moment shows: round the pole's ring, or along the two edges that meet in the corner, plus the bar end that did it.
  function momentOpts(e, s) {
    const im = s.implement, segs = im.flatSegments(), rx = Math.cos(im.yaw), rz = -Math.sin(im.yaw), side = (e.x - im.x) * rx + (e.z - im.z) * rz >= 0 ? 1 : -1, lat = side > 0 ? segs[segs.length - 1].b : segs[0].a;
    const o = { yaw: im.yaw, tipX: im.x + rx * lat, tipZ: im.z + rz * lat, side, quality: e.quality };
    if (e.type === 'orbit') { o.radius = sim.fieldDef.obstacles[e.pole].keepR; return o; }
    const P = sim.fieldDef.polygon, k = P.findIndex(([x, z]) => Math.hypot(x - e.x, z - e.z) < 0.1); if (k < 0) return o;
    o.edges = [P[(k + 1) % P.length], P[(k + P.length - 1) % P.length]].map(([x, z]) => { const l = Math.hypot(x - e.x, z - e.z); return [(x - e.x) / l, (z - e.z) / l]; }); return o;
  }
  let cutFresh = 1, seenArea = 0, seenOver = 0; // share of the ground under the tines that is still standing crop
  function freshShare(s) { const q = s.score.stats, a = q.area - seenArea, b = q.overlapArea - seenOver; seenArea = q.area; seenOver = q.overlapArea; if (a < 0 || b < 0) cutFresh = 1; else if (a + b > 0) cutFresh = lerp(cutFresh, a / (a + b), 0.3); return cutFresh; }
  function handle(e, s) {
    if (mode === 'title') return;
    if (!replay) { ui.event(e); audio.event(e); }
    // --- r3 weight & moments ---
    const im = s.implement, heavy = Math.min(1.25, 0.55 + im.def.width / 32); if (!replay) knock(e, im, heavy);
    if (e.type === 'lower') fx.burst('drop', im.x, im.z, { yaw: im.yaw, width: im.def.width });
    else if (e.type === 'lift') fx.burst('lift', im.x, im.z);
    else if (e.type === 'wing-down') { const w = im.def.sections.find((q) => q.id === e.section); if (w) fx.burst('shake', im.x, im.z, { yaw: im.yaw, a: w.a, b: w.b }); }
    else if (e.type === 'bump') rig.thump(Math.min(1, e.speed / 6));
    else if ((e.type === 'corner' || e.type === 'orbit' || e.type === 'drift') && e.quality > 0.85) fx.burst('perfect', e.x, e.z, momentOpts(e, s));
    else if (e.type === 'complete' && !replay) { surface.syncFromSim?.(); fx.burst('complete', s.vehicle.x, s.vehicle.z, { polygon: sim.fieldDef.polygon }); surface.setHighlight?.(null); finT = 0; }
  }

  function frame(real) {
    time += real; finale(real);
    if (mode !== 'pause' && mode !== 'complete') advance(real);
    const s = active(), v = s.vehicle, im = s.implement, a = Math.min(1, acc / DT), p = v.prev ?? v, q = im.prev ?? im;
    focus.x = lerp(p.x, v.x, a); focus.z = lerp(p.z, v.z, a); focus.yaw = lerpAngle(p.yaw, v.yaw, a); focus.v = v.v;
    // in a slide the camera stays mostly with the way she is going, so you see her hang sideways
    focus.look = focus.yaw - SLIDE_VIEW * lerp(p.slide ?? 0, v.slide ?? 0, a);
    tractor.group.position.set(focus.x, 0, focus.z); tractor.group.rotation.y = focus.yaw;
    const ix = lerp(q.x, im.x, a), iz = lerp(q.z, im.z, a), iyaw = lerpAngle(q.yaw, im.yaw, a);
    impl.group.position.set(ix, 0, iz); impl.group.rotation.y = iyaw;
    const simDt = mode === 'pause' ? 0 : real * timeScale;
    tractor.update(v, simDt); impl.update(im, v, simDt);
    rig.update(focus, real, { boost: Math.min(1, (timeScale - 1) / (BOOST - 1)), aspect: camera.aspect0 ?? 1, reduced, visible: 1 - inset / innerHeight });
    // Keep the tractor in the part of the screen the open menu shelf leaves free.
    inset = lerp(inset, ui.inset ?? 0, 1 - Math.exp(-real / 0.2));
    if (inset > 1) camera.setViewOffset(innerWidth, innerHeight, 0, inset / 2, innerWidth, innerHeight); else if (camera.view?.enabled) camera.clearViewOffset();
    fx.pose(ix, iz, iyaw, v.v, v.load, im); // r3: curl, lift crumbs
    if (im.working) fx.emitSoil(ix, iz, iyaw, im.def?.width ?? 10, v.v, im.segments(), freshShare(s));
    fx.skid(focus.x, focus.z, focus.yaw, v, im.working); skidFeel(v);
    if (tractor.exhaustPoint) { tractor.exhaustPoint(exhaust); fx.emitExhaust(exhaust.x, exhaust.y, exhaust.z, v.load, v.power); }
    const info = { dt: simDt, time, camera, focus };
    world.update(info); info.time = s.time; surface.update(info); fx.update(simDt, camera);
    guide.update({ dt: real, sim: s, visible: mode === 'play' && !replay && !pilot && timeScale < 1.5, raised: easyOn() });
    if (sim.field.progress > 0.9 && !replay && mode === 'play') { if ((frameNo & 31) === 0) surface.setHighlight?.(sim.field.remainingPatches()); }
    ui.frame({ real: mode === 'play' ? real : 0, sim: s, speedKmh: Math.abs(v.v) * 3.6, timeScale, paused: mode === 'pause', assist: assistMode, cruise, fps, mode, finale: finT > 0.6, finder: find(s, simDt), easy: easyOn() ? easy : null });
    audio.frame({ rpm: v.rpm, load: v.load, v: v.v, working: im.working, width: im.def?.width ?? 10, slide: v.loose ? Math.min(1, Math.abs(v.slide) / 0.7) : 0, tracks: v.def.drive === 'tracks', unfolding: Object.values(im.wings).some((w) => w.t > 0.001 && w.t < 0.999), timeScale: mode === 'replay' ? Math.min(timeScale, BOOST) : timeScale, mode });
    renderer.render(scene, camera); frameNo++;
  }
  function resize() {
    const w = innerWidth, h = innerHeight; camera.aspect0 = w / h;
    pixelRatio = Math.min(devicePixelRatio || 1, quality === 'low' ? 1.25 : 2) * resScale;
    renderer.setPixelRatio(pixelRatio); renderer.setSize(w, h, false);
  }
  let resScale = 1;
  // Dynamic resolution: only steps down when the frame rate is persistently poor.
  function govern(real) {
    fps = lerp(fps, 1 / Math.max(real, 1e-3), 0.05);
    slow = fps < 45 ? slow + real : 0;
    if (slow > 2.5 && resScale > 0.55) { resScale *= 0.82; slow = 0; resize(); }
  }
  addEventListener('resize', resize);

  api.preview({}); setMode('title'); resize();
  if (params.has('play') || params.has('auto')) api.start();
  let last = performance.now();
  function loop(now) { requestAnimationFrame(loop); if (manual) return; const real = Math.min(0.05, (now - last) / 1000); last = now; if (document.hidden) return; govern(real); frame(real); }
  requestAnimationFrame(loop);

  // Test hook: deterministic stepping and input injection for tests/play*.mjs
  window.__game = {
    api, rig, renderer, finder, easy, input, get fx() { return fx; }, get sim() { return sim; }, get mode() { return mode; }, get surface() { return surface; }, get guide() { return guide; }, get fps() { return fps; }, get timeScale() { return timeScale; }, get replaying() { return replay; },
    manual(b) { manual = b; last = performance.now(); }, frame, setForced(c) { forced = c; }, setPilot(b) { pilot = b ? makeAutopilot(sim) : null; }, pilotFor: makeAutopilot,
    run(seconds, dt = 1 / 60) { for (let t = 0; t < seconds; t += dt) frame(dt); },
    fastForward(seconds) { for (let i = 0; i < seconds / DT && !sim.finished; i++) { readControls(DT); sim.step(ctl, DT); if ((i & 4095) === 0) flushStrokes(sim, true); } flushStrokes(sim, true); for (const e of sim.events) handle(e, sim); sim.events.length = 0; snapCamera(); },
  };
}
boot();
