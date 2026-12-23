// Stand-in harness for the WORLD module: flat field plane, pads, tractor block, reference camera.
import * as THREE from 'three';
import { FIELDS } from '../src/config/fields.js';
import { clipRig } from '../src/camera.js';
import { createWorld, lit } from '../src/render/world/index.js';
const q = new URLSearchParams(location.search), quality = q.get('q') ?? 'high';
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, powerPreference: 'high-performance' }); renderer.setSize(innerWidth, innerHeight, false); renderer.info.autoReset = false;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 1, 5000), focus = { x: 0, z: 0, yaw: 0, v: 0 };
let world, stand, def, zoom = 1;
function tile(hi, lo) { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = lo; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 5000; i++) { g.globalAlpha = .35; g.fillStyle = Math.random() < .5 ? hi : '#8a5a30'; g.fillRect(Math.random() * 256, Math.random() * 256, 3, 4); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(.12, .12); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function load(id) {
  world?.dispose(); if (stand) { scene.remove(stand); stand.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); } def = FIELDS.find((f) => f.id === id); const t0 = performance.now(); world = createWorld({ renderer, scene, fieldDef: def, quality }); const ms = performance.now() - t0; stand = new THREE.Group(); scene.add(stand);
  const sh = new THREE.Shape(def.polygon.map(([x, z]) => new THREE.Vector2(x, -z))), f = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshLambertMaterial({ map: tile('#e0b878', '#c2955a'), color: lit('#fff').setRGB(1, .82, .62) })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; stand.add(f);
  const box = (x, y, z, a, b, c, col) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), new THREE.MeshLambertMaterial({ color: col })); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
  for (const o of def.obstacles) { const g = box(o.x, .25, o.z, o.pad * 2, .5, o.pad * 2, lit('#5f9a2e')); g.castShadow = false; stand.add(g); }
  const s = box(def.start.x, .02, def.start.z - 22, 16, .04, 42, lit('#34261f')); s.castShadow = false; stand.add(s);
  const tr = new THREE.Group(); tr.add(box(0, 1.7, -1, 2, 2.6, 4.6, '#19c52a'), box(0, 1, 2.4, 16, .4, .5, '#c81e5a'), box(-1.2, .9, .4, .6, 1.8, 1.8, '#111'), box(1.2, .9, .4, .6, 1.8, 1.8, '#111')); stand.add(tr); stand.userData.tr = tr; return ms;
}
function pose(x, z, yawDeg, { time = 3, ...o } = {}) {
  const { back, up, pitch, fov } = { ...clipRig(camera.aspect), ...o };
  const yaw = yawDeg * Math.PI / 180, fx = -Math.sin(yaw), fz = -Math.cos(yaw); Object.assign(focus, { x, z, yaw }); stand.userData.tr.position.set(x, 0, z); stand.userData.tr.rotation.y = yaw;
  if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  camera.position.set(x - fx * back, up, z - fz * back); camera.rotation.set(-pitch * Math.PI / 180, yaw, 0, 'YXZ'); render(time);
}
function render(time) { renderer.info.reset(); camera.updateMatrixWorld(); world.update({ dt: 1 / 60, time, camera, focus }); renderer.render(scene, camera); }
const gl = renderer.getContext(), px = new Uint8Array(4);
function bench(n = 60) { const t0 = performance.now(); for (let i = 0; i < n; i++) { render(3 + i / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return (performance.now() - t0) / n; }
function mean(x0, y0, x1, y1) { const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, a = Math.round((x1 - x0) * w), b = Math.round((y1 - y0) * h), d = new Uint8Array(a * b * 4); gl.readPixels(Math.round(x0 * w), Math.round((1 - y1) * h), a, b, gl.RGBA, gl.UNSIGNED_BYTE, d); const s = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) s[k] += d[i + k]; return s.map((v) => Math.round(v / (a * b))); }
window.W = { mean, tufts(on) { scene.getObjectByName('world-tufts').visible = on; scene.getObjectByName('world-ground').material.userData.u.uTuft.value = on ? 1 : 0; }, load, pose, bench, render, info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, texs: renderer.info.memory.textures, ...world.counts }), resize(w, h) { renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }, get world() { return world; } };
load(q.get('field') ?? 'windrow'); pose(def.start.x, def.start.z, 0); window.ready = true;
if (q.has('live')) { let a = 0; (function loop(t) { requestAnimationFrame(loop); a = t / 1000; pose(def.start.x + 12, 60 - (a * 9) % 150, a * 20, { time: a }); })(0); }
