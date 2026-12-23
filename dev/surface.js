// Dev harness for the SURFACE module: stand-in sun/sky/poles/tractor, synthetic strokes shaped like the SPEC's Stroke.
// URL: ?field=windrow&q=high&impl=talon16&play=1&hud=0     window.dev = { goto(mark), ... } for scripts.
import * as THREE from 'three';
import { createSurface } from '../src/render/surface/index.js';
import { FIELDS } from '../src/config/fields.js';
import { IMPLEMENTS } from '../src/config/implements.js';
import { clipRig } from '../src/camera.js';
import { createWorld } from '../src/render/world/index.js'; // read-only use of the real WORLD (pass ?world=0 for the stand-in)

const P = new URLSearchParams(location.search);
const fieldDef = FIELDS.find((f) => f.id === (P.get('field') ?? 'windrow')), quality = P.get('q') ?? 'high';
let implDef = IMPLEMENTS.find((i) => i.id === (P.get('impl') ?? 'talon16'));
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#4f9be6');
scene.fog = new THREE.Fog('#a9c8ec', 400, 2600);
const camera = new THREE.PerspectiveCamera(62, 1, 1, 4000);

const useWorld = P.get('world') !== '0';
let world = null, sun, sunDir, rotors = [];
if (useWorld) { world = createWorld({ renderer, scene, fieldDef, quality }); sun = world.sun; }
else {
// stand-in WORLD: sun 68 deg up from the north-east, sky fill
sunDir = new THREE.Vector3(Math.cos(68 * Math.PI / 180) * Math.SQRT1_2, Math.sin(68 * Math.PI / 180), -Math.cos(68 * Math.PI / 180) * Math.SQRT1_2);
sun = new THREE.DirectionalLight('#fff4e0', 3.1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
Object.assign(sun.shadow.camera, { left: -130, right: 130, top: 130, bottom: -130, near: 10, far: 700 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05;
scene.add(sun, sun.target); scene.add(new THREE.HemisphereLight('#bcd9ff', '#8a6a4a', 1.05));
const out = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshLambertMaterial({ color: '#b5693f' })); out.rotation.x = -Math.PI / 2; out.position.y = -0.06; out.receiveShadow = true; scene.add(out);
{ let minX = 1e9, minZ = 1e9, maxZ = -1e9; for (const [x, z] of fieldDef.polygon) { minX = Math.min(minX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); }
  const track = new THREE.Mesh(new THREE.PlaneGeometry(7, maxZ - minZ + 400), new THREE.MeshLambertMaterial({ color: '#9c8176' })); track.rotation.x = -Math.PI / 2; track.position.set(minX - 4.5, -0.05, (minZ + maxZ) / 2); track.receiveShadow = true; scene.add(track);
  const vg = new THREE.Mesh(new THREE.PlaneGeometry(1, maxZ - minZ + 400), new THREE.MeshLambertMaterial({ color: '#4f9a2c' })); vg.rotation.x = -Math.PI / 2; vg.position.set(minX - 0.5, -0.045, (minZ + maxZ) / 2); scene.add(vg); }
for (const ob of fieldDef.obstacles) {
  const H = 95, tw = new THREE.Mesh(new THREE.CylinderGeometry(1.0, ob.towerR, H, 20), new THREE.MeshLambertMaterial({ color: '#e9eef5' })); tw.position.set(ob.x, H / 2, ob.z); tw.castShadow = true; scene.add(tw);
  const rot = new THREE.Group(); rot.position.set(ob.x, H, ob.z + 3);
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 44, 0.5), new THREE.MeshLambertMaterial({ color: '#f4f6f8' })); b.position.y = 22; const g = new THREE.Group(); g.rotation.z = i * Math.PI * 2 / 3; g.add(b); b.castShadow = true; rot.add(g); }
  scene.add(rot); rotors.push(rot);
}
}
const tractor = new THREE.Group();
{ const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 5.4), new THREE.MeshLambertMaterial({ color: '#19c52a' })); body.position.set(0, 1.7, -1.4); body.castShadow = true; tractor.add(body);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1, 0.5, 1.0), new THREE.MeshLambertMaterial({ color: '#c81e5a' })); bar.position.set(0, 0.75, 2.0); bar.castShadow = true; bar.name = 'bar'; tractor.add(bar); }
scene.add(tractor);

const surface = createSurface({ renderer, scene, fieldSim: null, fieldDef, quality });

// ---------- synthetic driving path -> Strokes ----------
const DT = 1 / 120, WORK = 2.4;
function buildPath(def) {
  const v = 9, ds = v * DT, half = def.width / 2, poses = []; // rear-axle poses
  let x = fieldDef.start.x, z = fieldDef.start.z, yaw = fieldDef.start.yaw, pass = 1; const marks = {};
  const push = () => poses.push({ x, z, yaw, pass });
  const straight = (len) => { for (let s = 0; s < len; s += ds) { x += -Math.sin(yaw) * ds; z += -Math.cos(yaw) * ds; push(); } };
  const arc = (radius, angle) => { const n = Math.ceil(Math.abs(angle) * radius / ds), da = angle / n; for (let i = 0; i < n; i++) { yaw += da / 2; x += -Math.sin(yaw) * Math.abs(da) * radius; z += -Math.cos(yaw) * Math.abs(da) * radius; yaw += da / 2; push(); } };
  push();
  if (fieldDef.id === 'windrow') {
    const R = 11.5, zs = fieldDef.obstacles.map((o) => o.z);
    straight(z - 118); marks.a = poses.length;
    straight(z - zs[0]); arc(R, -Math.PI * 0.62); marks.b = poses.length; arc(R, -Math.PI * 1.38); straight(14); marks.c = poses.length;
    straight(z - zs[1]); arc(R, -Math.PI * 2); straight(9); marks.d = poses.length;
    for (let i = 2; i < zs.length; i++) { straight(z - zs[i]); arc(R, -Math.PI * 2); }
    straight(z + 136); arc(7.6, -Math.PI); pass = 2;       // headland U-turn to the east, back south
    straight(150); marks.e = poses.length;
    straight(60); pass = 3; arc(3.2, Math.PI); marks.f = poses.length; straight(50); marks.g = poses.length; // tight arc: pivot inside the implement (bow-tie quads)
  } else { straight(40); marks.a = poses.length; arc(11.5, -Math.PI * 2); marks.b = poses.length; straight(15); marks.c = marks.d = marks.e = marks.f = marks.g = poses.length; }
  const strokes = []; let prev = null, s = 0;
  for (const p of poses) {
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw), cx = p.x - fx * WORK, cz = p.z - fz * WORK;
    const l = { x: cx - rx * half, z: cz - rz * half }, r = { x: cx + rx * half, z: cz + rz * half };
    if (prev) { strokes.push({ l0: prev.l, r0: prev.r, l1: l, r1: r, a: -half, b: half, s0: s, s1: s + ds, passId: p.pass, side: 1, def, v }); s += ds; }
    prev = { l, r };
  }
  return { poses, strokes, marks };
}
let path = buildPath(implDef), cursor = 0, simTime = 0, playing = P.get('play') === '1';
const camMode = { rig: null, yawOff: 0, zoom: 1 }; // rig: null = clipRig(aspect), or {back, up, fov, pitch}

function paintTo(n, { dry = true, tail = 0 } = {}) { // the last `tail` strokes get real timestamps so the fresh damp band shows
  n = Math.max(0, Math.min(path.strokes.length, n | 0));
  if (n < cursor) { surface.reset(); cursor = 0; }
  const liveFrom = Math.max(cursor, n - tail);
  if (liveFrom > cursor) surface.paintMany(path.strokes.slice(cursor, liveFrom), { dry });
  for (let i = liveFrom; i < n; i++) { surface.map.time = simTime - (n - i) * DT; surface.paint(path.strokes[i]); }
  cursor = n;
}
function place() {
  const p = path.poses[Math.min(cursor, path.poses.length - 1)];
  tractor.position.set(p.x, 0, p.z); tractor.rotation.y = p.yaw; tractor.getObjectByName('bar').scale.x = implDef.width;
  const yaw = p.yaw + camMode.yawOff, fx = -Math.sin(yaw), fz = -Math.cos(yaw), aspect = innerWidth / innerHeight, rig = camMode.rig ?? clipRig(aspect);
  camera.fov = rig.fov; camera.aspect = aspect; camera.updateProjectionMatrix();
  camera.position.set(p.x - fx * rig.back * camMode.zoom, rig.up * camMode.zoom, p.z - fz * rig.back * camMode.zoom); camera.rotation.set(-rig.pitch * Math.PI / 180, yaw, 0, 'YXZ');
  if (!world) { sun.target.position.set(p.x, 0, p.z); sun.position.copy(sun.target.position).addScaledVector(sunDir, 300); sun.target.updateMatrixWorld(); }
  return p;
}
let last = performance.now(), fpsAcc = 0, fpsN = 0, hud = document.getElementById('hud'), rotorT = 1.3, freeze = false, wallT = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (renderer.domElement.width !== innerWidth || renderer.domElement.height !== innerHeight) renderer.setSize(innerWidth, innerHeight, false);
  if (playing) { const steps = Math.round(dt / DT); for (let i = 0; i < steps && cursor < path.strokes.length; i++) { simTime += DT; surface.map.time = simTime; surface.paint(path.strokes[cursor++]); } }
  if (!freeze) rotorT += dt * 0.9; for (const [i, r] of rotors.entries()) r.rotation.z = rotorT + i * 0.7;
  const p = place();
  camera.updateMatrixWorld();
  world?.update({ dt, time: wallT += (freeze ? 0 : dt), camera, focus: { x: p.x, z: p.z, yaw: p.yaw, v: 9 } });
  surface.update({ dt, time: simTime, camera, focus: { x: p.x, z: p.z, yaw: p.yaw, v: 9 } });
  renderer.render(scene, camera);
  fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { if (P.get('hud') !== '0') hud.textContent = `${(fpsN / fpsAcc).toFixed(0)} fps  ${JSON.stringify(surface.stats())}`; fpsAcc = 0; fpsN = 0; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const sync = () => { const gl = renderer.getContext(), px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
window.dev = {
  world, surface, renderer, scene, camera, THREE, tractor, get path() { return path; }, cam: camMode,
  // jump to a named mark (a..g, full) or a stroke index; `tail` strokes get live timestamps (fresh damp band)
  goto(mark, tail = 1400) { const n = mark === 'full' ? path.strokes.length : typeof mark === 'number' ? mark : path.marks[mark]; simTime = 1000; paintTo(n, { tail }); place(); return n; },
  step(n) { simTime += n * DT; paintTo(cursor + n, { tail: n }); },
  play(b) { playing = b; }, freeze(b) { freeze = b; }, setTime(t) { simTime = t; },
  impl(id) { implDef = IMPLEMENTS.find((i) => i.id === id); path = buildPath(implDef); surface.reset(); cursor = 0; },
  frames(n) { return new Promise((ok) => { let i = 0; const f = () => (++i >= n ? ok() : requestAnimationFrame(f)); requestAnimationFrame(f); }); },
  // GPU+CPU cost per frame: render N frames back to back, sync with a 1px readback
  bench(n = 120) { sync(); const t0 = performance.now();
    for (let i = 0; i < n; i++) { surface.update({ dt: 1 / 60, time: simTime, camera, focus: tractor.position }); renderer.render(scene, camera); }
    sync(); return (performance.now() - t0) / n; },
  benchPaint(n = 60, perFrame = 8) { sync(); const t0 = performance.now();
    for (let i = 0; i < n; i++) { for (let k = 0; k < perFrame; k++) surface.paint(path.strokes[(cursor + i * perFrame + k) % path.strokes.length]); surface.update({ dt: 1 / 60, time: simTime, camera, focus: tractor.position }); renderer.render(scene, camera); }
    sync(); return (performance.now() - t0) / n; },
  benchBulk() { surface.reset(); sync(); const t0 = performance.now(); surface.paintMany(path.strokes, { dry: true }); surface.update({ time: simTime, camera }); sync(); cursor = path.strokes.length; return { strokes: path.strokes.length, ms: performance.now() - t0 }; },
};
