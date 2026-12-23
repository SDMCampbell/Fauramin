// SURFACE: everything inside the field polygon. See SPEC.md "SURFACE exports".
//   createSurface({ renderer, scene, fieldSim?, fieldDef, quality }) ->
//     paint(stroke)                queue one Stroke (flushed to the GPU in update(); thousands per frame are fine)
//     paintMany(strokes, {dry})    bulk; dry:true = no damp sheen / knock-down animation (replay fast-forward, restore)
//     update({dt,time,camera,focus})
//     reset()                      back to an untouched field
//     syncFromSim()                stamp generic furrows wherever fieldSim says "tilled" but no stroke painted (after finishSlivers())
//     setHighlight(patches|null)   patches: [{x,z,area}] pulsing discs over leftovers (max 8)
//     tune({soilGain,cropGain,wet,relief,rowContrast,grassGain})   look knobs for the PM/WORLD grade
//     stats(), sampleDebug(x,z), dispose(), group, map
import * as THREE from 'three';
import { makeNoiseTexture, makeCoverTexture, fieldBounds, makeSharedUniforms, CROPS, lin, MAX_HI } from './common.js';
import { FieldMap } from './paint.js';
import { createGround } from './ground.js';
import { createCrop } from './crop.js';
import { createPads } from './pads.js';

const QUALITY = {
  high: { ppm: 14, cropSpacing: 0.37, cropGrid: 104, blades: 7, core: 3, tiles: 11, lod: [22, 35], coverPpm: 6 },
  low: { ppm: 8, cropSpacing: 0.54, cropGrid: 86, blades: 5, core: 3, tiles: 8, lod: [24, 38], coverPpm: 4 },
};

export function createSurface({ renderer, scene, fieldSim = null, fieldDef, quality = 'high' }) {
  const Q = QUALITY[quality] ?? QUALITY.high, U = makeSharedUniforms(), bounds = fieldBounds(fieldDef, 2);
  const noise = makeNoiseTexture(256), cover = makeCoverTexture(fieldDef, bounds, Q.coverPpm);
  U.uNoise.value = noise; U.uCover.value = cover;
  const map = new FieldMap(renderer, bounds, Q.ppm, U);
  const cropLook = CROPS[fieldDef.crop] ?? CROPS.wheat, ang = fieldDef.cropAngle ?? 0, ca = Math.cos(ang), sa = Math.sin(ang);
  U.uCropP.value.set(cropLook.row, ca, sa, 1);
  U.uCropShape.value.set(cropLook.height, cropLook.size * Q.cropSpacing / 0.37, cropLook.lean, cropLook.wind);
  U.uCropFarA.value.copy(lin(cropLook.farA)); U.uCropFarB.value.copy(lin(cropLook.farB)); U.uCropUnder.value.copy(lin(cropLook.under));
  U.uCropTop.value.copy(lin(cropLook.top)); U.uCropBase.value.copy(lin(cropLook.base));
  U.uTune2.value.x = cropLook.rowContrast;
  const tower = Math.max(1.2, ...(fieldDef.obstacles ?? []).map((o) => o.towerR ?? 1.5)); U.uTune2.value.y = tower + 0.9;

  const group = new THREE.Group(); group.name = 'surface';
  const ground = createGround(fieldDef, U); group.add(ground.mesh);
  const spacing = Q.cropSpacing; U.uCropP.value.x = spacing;
  const crop = createCrop(U, { spacing, grid: Q.cropGrid, blades: Q.blades, core: Q.core, tiles: Q.tiles, lod: Q.lod, polygon: fieldDef.polygon }); group.add(crop.mesh);
  U.uCropGrid.value.set(0, 0, crop.G, crop.radius); U.uCrop3D.value.set(0, 0, crop.radius);
  const pads = createPads(fieldDef, U, quality); group.add(pads.group);
  scene.add(group);

  const dir = new THREE.Vector3(), cpos = new THREE.Vector3();
  let frame = 0, cropOn = true;
  const api = {
    group, map, quality, debug: { crop: crop.state, pads: pads.state },
    paint(stroke) { map.add(stroke); },
    paintMany(strokes, { dry = false } = {}) { const t = dry ? -1000 : map.time; for (let i = 0; i < strokes.length; i++) map.add(strokes[i], t); },
    update({ dt = 0, time = 0, camera, focus } = {}) {
      frame++; map.time = time; U.uTime.value = time;
      map.flush(true);
      const now = performance.now() * 0.001; U.uWind.value = now % 3600; U.uPulse.value = 0.5 + 0.5 * Math.sin(now * 5.2);
      // centre the 3D crop disc in front of the camera
      let cx = focus?.x ?? 0, cz = focus?.z ?? 0;
      if (camera) {
        camera.getWorldPosition(cpos); camera.getWorldDirection(dir);
        const hl = Math.hypot(dir.x, dir.z), R = crop.radius;
        let reach = R * 0.6;
        if (dir.y < -1e-3 && hl > 1e-3) reach = Math.min(reach, Math.max(0, cpos.y) * hl / -dir.y); else if (hl <= 1e-3) reach = 0;
        cx = cpos.x + (hl > 1e-3 ? dir.x / hl : 0) * reach; cz = cpos.z + (hl > 1e-3 ? dir.z / hl : 0) * reach;
      }
      U.uCrop3D.value.set(cx, cz, crop.radius);
      U.uCropGrid.value.x = ca * cx + sa * cz; U.uCropGrid.value.y = -sa * cx + ca * cz;
      if (camera) pads.update(cpos);
      if (camera && cropOn) crop.update(camera, U.uCropGrid.value.x, U.uCropGrid.value.y, ca, sa);
    },
    reset() { map.clear(); api.setHighlight(null); },
    syncFromSim() { const f = fieldSim; if (f?.state) map.fillFromGrid(f.state, f.nx, f.nz, f.minX, f.minZ, f.cell ?? 0.25, Math.atan2(sa, ca)); },
    fillAll() { map.fillAll(Math.atan2(sa, ca)); },
    setHighlight(patches) {
      const H = U.uHi.value;
      for (let i = 0; i < MAX_HI; i++) { const p = patches?.[i]; if (p) H[i].set(p.x, p.z, Math.min(7, Math.max(1.6, Math.sqrt((p.area ?? 1) / Math.PI) * 1.5 + 1.3)), 0); else H[i].set(0, 0, 0, 0); }
    },
    tune(t = {}) {
      const a = U.uTune.value, b = U.uTune2.value;
      if (t.soilGain !== undefined) a.x = t.soilGain; if (t.cropGain !== undefined) a.y = t.cropGain; if (t.wet !== undefined) a.z = t.wet; if (t.relief !== undefined) a.w = t.relief;
      if (t.rowContrast !== undefined) b.x = t.rowContrast; if (t.grassGain !== undefined) b.z = t.grassGain;
      if (t.crop3D !== undefined) { U.uCropP.value.w = t.crop3D ? 1 : 0; cropOn = !!t.crop3D; if (!cropOn) crop.mesh.visible = false; }
    },
    stats() { return { quality, map: [map.w, map.h], ppm: +map.ppm.toFixed(2), strokes: map.total, flushes: map.flushes, cropInstances: crop.count, cropTris: crop.state.tris, cropTiles: crop.state.tiles, cropRadius: crop.radius, bushInstances: pads.bushCount, leafInstances: pads.leafCount, padTufts: pads.tuftCount }; },
    sampleDebug(x, z) { try { return map.sample(x, z); } catch (e) { return null; } },
    dispose() { scene.remove(group); ground.dispose(); crop.dispose(); pads.dispose(); map.dispose(); noise.dispose(); cover.dispose(); },
  };
  return api;
}
