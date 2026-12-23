// WORLD: sky, light, fog, tone, everything outside the field polygon, and all pole structures.
import * as THREE from 'three';
import { SUN_DIR, SUN_COLOR, SUN_INTENSITY, HEMI_SKY, HEMI_GROUND, HEMI_INTENSITY, HORIZON } from './grade.js';
import { noiseTexture, leafTexture, tuftTexture, cloudTexture, makeFbm } from './textures.js';
import { createLayout, createLand, createTufts } from './land.js';
import { createSky } from './sky.js';
import { createFlora } from './flora.js';
import { createStructures, planVillage } from './structures.js';
import { createLife } from './life.js';
export { lit, unACES, SUN_DIR } from './grade.js';
export { HUB_Y, BLADE } from './structures.js';

export function createWorld({ renderer, scene, fieldDef, quality = 'high' }) {
  const hq = quality === 'high';
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const prev = { fog: scene.fog, bg: scene.background }; scene.fog = new THREE.FogExp2(HORIZON, 0.00034); scene.background = new THREE.Color(HORIZON);

  const root = new THREE.Group(); root.name = 'world'; scene.add(root);
  const HALF = hq ? 86 : 78, SIZE = hq ? 4096 : 2048, DIST = 190;
  const sun = new THREE.DirectionalLight(SUN_COLOR, SUN_INTENSITY); sun.name = 'sun'; sun.castShadow = true; sun.shadow.mapSize.set(SIZE, SIZE);
  Object.assign(sun.shadow.camera, { left: -HALF, right: HALF, top: HALF, bottom: -HALF, near: 20, far: 330 }); sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = hq ? .05 : .09; sun.shadow.radius = hq ? 1.6 : 1.2;
  const hemi = new THREE.HemisphereLight(HEMI_SKY, HEMI_GROUND, HEMI_INTENSITY); root.add(sun, sun.target, hemi);

  const tex = { noise: noiseTexture(), leaf: leafTexture(), tuft: tuftTexture(), cloud: cloudTexture() };
  const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), SUN_DIR).normalize(), up = new THREE.Vector3().crossVectors(SUN_DIR, right).normalize();
  const layout = createLayout(fieldDef), foot = [];
  const shared = { uTime: { value: 0 }, uTuftC: { value: new THREE.Vector3(0, 0, 100) }, uCam: { value: new THREE.Vector3() }, uFoc: { value: new THREE.Vector3() }, uBoxC: { value: new THREE.Vector3() }, uBoxR: { value: right }, uBoxU: { value: up }, uBoxH: { value: HALF * .995 },
    noise: tex.noise, fbm: makeFbm(6, 5, 401, .5), village: planVillage(layout), foot, blocked: (x, z, m) => foot.some(([a, b, c]) => Math.hypot(a - x, b - z) < c + m) };
  const ctx = { layout, tex, quality, shared };
  const land = createLand(ctx), tufts = createTufts({ ...ctx, land }), structures = createStructures(ctx), flora = createFlora(ctx), sky = createSky(ctx), life = createLife(ctx);
  root.add(land.mesh, tufts.mesh, structures.group, flora.group, sky.group, life.group);
  root.traverse((o) => { if (o !== sun && o !== sun.target && !o.isLight) { o.updateMatrix(); o.matrixAutoUpdate = o.parent === life.group; } });

  const fwd = new THREE.Vector3(), c = new THREE.Vector3(), texel = 2 * HALF / SIZE; let t = 0;
  function update({ dt = 0, time, camera, focus }) {
    t = time ?? t + dt; shared.uTime.value = t;
    camera.getWorldDirection(fwd); fwd.y = 0; const l = fwd.length(); if (l > 1e-4) fwd.multiplyScalar(1 / l); const lead = 34 * l;
    shared.uCam.value.copy(camera.position); shared.uFoc.value.set(focus.x, 0, focus.z);
    shared.uTuftC.value.x = camera.position.x + fwd.x * lead; shared.uTuftC.value.y = camera.position.z + fwd.z * lead;
    // shadow box leads the focus a little and snaps to whole texels in light space
    c.set(focus.x + fwd.x * 24, 0, focus.z + fwd.z * 24);
    const a = Math.round(c.dot(right) / texel) * texel, b = Math.round(c.dot(up) / texel) * texel, d = c.dot(SUN_DIR);
    c.set(0, 0, 0).addScaledVector(right, a).addScaledVector(up, b).addScaledVector(SUN_DIR, d); shared.uBoxC.value.copy(c);
    sun.target.position.copy(c); sun.position.copy(c).addScaledVector(SUN_DIR, DIST);
    tufts.update(camera);
    structures.spin(t); life.update(t);
  }
  return { sun, hemi, group: root, layout, debug: { tufts: tufts.state }, turbines: structures.turbines, counts: flora.counts, update,
    dispose() { scene.remove(root); for (const m of [land, tufts, structures, flora, sky, life]) m.dispose(); for (const k in tex) tex[k].dispose(); sun.shadow.map?.depthTexture?.dispose(); sun.shadow.map?.dispose(); sun.shadow.map = null; sun.dispose(); hemi.dispose(); scene.fog = prev.fog; scene.background = prev.bg; } };
}
