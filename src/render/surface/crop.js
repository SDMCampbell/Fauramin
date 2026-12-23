// Standing crop: a toroidally wrapping grid of instanced tufts that follows the camera. Each tuft reads the field maps in the
// vertex shader, so it folds over and vanishes the moment the implement stamps the soil under it.
import * as THREE from 'three';
import { MAP_UNIFORMS_GLSL, MAX_HI } from './common.js';

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// One tuft = `blades` petals fanning out of a point. Unit space: y 0..1 up, horizontal radius about 0.45. Each petal: 5 verts, 3 tris.
// One instance = `blades` short upright stalk bunches spread over the cell (unit space: y 0..1, footprint about +-0.5). 2 tris per bunch.
// The first `core` bunches are the distance LOD: beyond uCropLod.y only they are drawn (wider), the rest have shrunk away by then.
function tuftGeometry(blades, core, seed = 7) {
  const r = rng(seed), pos = [], idx = [], shade = [], org = [], order = [];
  for (let i = 0; i < blades; i++) order.push(i);
  // spread the core bunches evenly round the cell rather than taking neighbours
  const pick = []; for (let k = 0; k < core; k++) pick.push(Math.floor(k * blades / core)); const rest = order.filter((i) => !pick.includes(i)), seq = [...pick, ...rest];
  const B = [];
  for (let i = 0; i < blades; i++) {
    const a = (i + 0.2 + 0.6 * r()) / blades * Math.PI * 2, ro = blades > 1 ? 0.2 + 0.3 * r() : 0, la = r() * Math.PI * 2, fa = la + 1.2 + r() * 0.8;
    B.push({ ox: Math.cos(a) * ro, oz: Math.sin(a) * ro, ca: Math.cos(la), sa: Math.sin(la), tx: Math.cos(fa), tz: Math.sin(fa), top: 0.68 + 0.32 * r(), lean: 0.16 + 0.26 * r(), w1: 0.1 + 0.05 * r(), sh: 0.8 + 0.4 * r() });
  }
  seq.forEach((bi, k) => {
    const { ox, oz, ca, sa, tx, tz, top, lean, w1, sh } = B[bi], w0 = 0.07, b = pos.length / 3, detail = k >= core ? 1 : 0;
    const P = (rad, y, side, w) => { pos.push(ox + ca * rad + tx * side * w, y, oz + sa * rad + tz * side * w); shade.push(sh, 1, detail); org.push(ox, oz); };
    P(0, 0, -1, w0); P(0, 0, 1, w0); P(lean, top, -1, w1); P(lean, top, 1, w1);
    idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  g.setAttribute('normal', new THREE.Float32BufferAttribute(shade, 3)); // normal.x = per-bunch shade, normal.z = 1 for detail bunches; the lit normal is always +y
  g.setAttribute('uv', new THREE.Float32BufferAttribute(org, 2));       // bunch origin inside the cell
  return g;
}

const MAX_TILES = 196;
const VERT_PRE = /* glsl */`
uniform float uTiles[${MAX_TILES}]; uniform vec4 uTileP; uniform vec4 uTileQ; // per-slot tile ids (ti + tj*T) | instances per tile, per tile side, tiles per side, lattice spacing | near instances, near slots, instances kept per far tile
${MAP_UNIFORMS_GLSL}
varying vec3 vCropCol;
float cRnd(uint i){ i = i * 747796405u + 2891336453u; i = ((i >> ((i >> 28u) + 4u)) ^ i) * 277803737u; i ^= i >> 22u; return float(i >> 8u) * (1.0 / 16777216.0); }
`;
const VERT_BEGIN = /* glsl */`
  // No per-instance buffers: an instance is (slot, local index). The slot's tile comes from uTiles, everything else is hashed from the lattice
  // index, so any set of tiles can be drawn in ONE call and a clump looks the same whichever call draws it.
  int cPer = int(uTileP.x), cM = int(uTileP.y), cT = int(uTileP.z), cNear = int(uTileQ.x), cKeep = int(uTileQ.z), cSlot, cIx;
  // slots of near tiles come first and hold every instance; far tiles follow and hold only the first cKeep (the LOD survivors)
  if (gl_InstanceID < cNear) { cSlot = gl_InstanceID / cPer; cIx = gl_InstanceID - cSlot * cPer; }
  else { int cR = gl_InstanceID - cNear; cSlot = int(uTileQ.y) + cR / cKeep; cIx = cR - (cR / cKeep) * cKeep; }
  float cDetail = cIx < cKeep ? 0.0 : 1.0;
  int cTile = int(uTiles[cSlot] + 0.5), cSc = cIx * 211; cSc -= (cSc / cPer) * cPer;              // scatter the index over the tile so survivors are spread evenly
  int cI = (cTile - (cTile / cT) * cT) * cM + (cSc - (cSc / cM) * cM), cJ = (cTile / cT) * cM + cSc / cM;
  uint cK = uint(cJ * cM * cT + cI) * 6u;
  vec2 iPos = vec2(float(cI) + 0.5 + (cRnd(cK) - 0.5) * 0.22, float(cJ) + 0.5 + (cRnd(cK + 1u) - 0.5) * 0.7) * uTileP.w;
  vec4 iRnd = vec4(cRnd(cK + 2u), cRnd(cK + 3u), cRnd(cK + 4u), cRnd(cK + 5u));
  vec2 cLp = mod(iPos - uCropGrid.xy + 0.5 * uCropGrid.z, uCropGrid.z) - 0.5 * uCropGrid.z;
  vec2 cQ = uCropGrid.xy + cLp;
  vec2 cBase = vec2(uCropP.y * cQ.x - uCropP.z * cQ.y, uCropP.z * cQ.x + uCropP.y * cQ.y);
  float cFade = 1.0 - smoothstep(uCropGrid.w * 0.7, uCropGrid.w * 0.98, length(cLp));
  float cCF = 1.0 - smoothstep(uCropGrid.w * 0.4, uCropGrid.w * 0.92, length(cLp));
  float cVis = step(iRnd.x * 0.9 + 0.02, cFade);
  vec2 cUv = (cBase - uMap.xy) * uMap.zw;
  cVis *= step(0.0, cUv.x) * step(cUv.x, 1.0) * step(0.0, cUv.y) * step(cUv.y, 1.0);
  vec4 cC = textureLod(uCover, cUv, 0.0);
  cVis *= step(0.045, cC.r) * step(cC.g, 0.5);
  vec4 cD = texelFetch(uData, ivec2(clamp(floor(cUv * uMapPx), vec2(0.0), uMapPx - 1.0)), 0);
  float cKnock = 0.0; vec2 cFwd = vec2(0.0);
  if (cD.a > 0.5) { cKnock = clamp((uTime - cD.b) / (0.035 + 0.05 * iRnd.y), 0.0, 1.0); cFwd = vec2(sin(cD.g), -cos(cD.g)); }
  cVis *= step(cKnock, 0.999);
  float cY = position.y;
  float cH = uCropShape.x * (0.72 + 0.56 * iRnd.y) * mix(0.3, 1.0, cFade);
  float cS = uCropShape.y * (0.8 + 0.55 * iRnd.z);
  float cAng = iRnd.w * 6.28318; float cCa = cos(cAng), cSa = sin(cAng);
  // distance LOD, continuous: 'detail' clumps shrink into the ground while the surviving clumps widen their bunches to keep the cover
  float cLod = smoothstep(uCropLod.x, uCropLod.y, distance(cameraPosition, vec3(cBase.x, 0.0, cBase.y)));
  vec2 cLoc = mix(uv + (position.xz - uv) * (1.0 + uCropLod.z * cLod), position.xz * (1.0 - cLod), cDetail);
  cH *= mix(1.0, 1.0 - cLod, cDetail);
  vec2 cXZ = vec2(cCa * cLoc.x - cSa * cLoc.y, cSa * cLoc.x + cCa * cLoc.y);
  cXZ *= cS;
  float cWv = sin(uWind * 1.6 + cBase.x * 0.19 + cBase.y * 0.13) + 0.5 * sin(uWind * 2.7 + cBase.x * 0.47 - cBase.y * 0.36 + iRnd.w * 3.0);
  float cK2 = cKnock * cKnock;
  vec3 transformed = vec3(cBase.x + cXZ.x, cY * cH * (1.0 - 0.92 * cK2), cBase.y + cXZ.y);
  transformed.xz += vec2(0.8, 0.6) * (cWv * uCropShape.w * cY * cY * cH) + cFwd * (cK2 * cY * cH * 0.9);
  transformed = mix(vec3(cBase.x, -0.5, cBase.y), transformed, cVis);
  float cG = smoothstep(0.1, 0.55, cY); float cTip = smoothstep(0.55, 0.8, cY);
  vCropCol = mix(uCropBase, uCropTop * (0.72 + 0.5 * cTip) * (0.84 + 0.3 * iRnd.z) * normal.x * mix(vec3(1.0), vec3(1.04, 0.97, 0.88), iRnd.x), cG) * (1.0 + 0.05 * cWv * cG) * uTune.y;
  vec3 cFar = mix(uCropFarB, uCropFarA, smoothstep(0.25, 0.75, textureLod(uNoise, cBase.yx * 0.041 + 0.37, 1.0).b)) * uTune.y;
  vCropCol = mix(cFar, vCropCol, cCF);
  float cGlow = 0.0;
  for (int i = 0; i < ${MAX_HI}; i++) { vec4 hl = uHi[i]; if (hl.z > 0.0) cGlow = max(cGlow, 1.0 - smoothstep(hl.z * 0.45, hl.z, distance(cBase, hl.xy))); }
  vCropCol = mix(vCropCol, vec3(1.0, 0.86, 0.25) * 1.3, cGlow * (0.25 + 0.5 * uPulse));
`;

const _f = new THREE.Frustum(), _m = new THREE.Matrix4(), _sph = new THREE.Sphere(), _cp = new THREE.Vector3();
const wrap = (v, G) => v - G * Math.floor(v / G + 0.5);

function insidePoly(poly, x, z) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; }

export function createCrop(uniforms, { spacing, grid, blades, core, tiles, lod, polygon = null }) {
  const T = tiles, M = Math.max(1, Math.round(grid / spacing / T)), n = M * T, G = n * spacing, count = n * n, per = M * M;
  const tuft = tuftGeometry(blades, blades);
  uniforms.uCropLod.value.set(lod[0], lod[1], blades / core * 0.8 - 1);  // z: how much the survivors' bunches widen
  const keep = Math.max(1, Math.round(per * core / blades)), tileP = { value: new THREE.Vector4(per, M, T, spacing) }, tileQ = { value: new THREE.Vector4(0, 0, keep, 0) };
  // ONE draw for the whole crop: near tiles with every clump, then far tiles with only the surviving clumps.
  const ids = new Float32Array(MAX_TILES), farIds = new Float32Array(MAX_TILES), mat = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms); sh.uniforms.uTiles = { value: ids }; sh.uniforms.uTileP = tileP; sh.uniforms.uTileQ = tileQ;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PRE)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
      .replace('#include <begin_vertex>', VERT_BEGIN);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCropCol;')
      .replace('#include <map_fragment>', 'diffuseColor.rgb = vCropCol;')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
  };
  mat.customProgramCacheKey = () => 'fauramin-crop-v4';
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', tuft.attributes.position); geo.setAttribute('normal', tuft.attributes.normal); geo.setAttribute('uv', tuft.attributes.uv); geo.setIndex(tuft.index); geo.instanceCount = 0;
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.castShadow = false; mesh.matrixAutoUpdate = false; mesh.visible = false; mesh.name = 'surface.crop';
  const tileList = [];
  for (let tj = 0; tj < T; tj++) for (let ti = 0; ti < T; ti++) tileList.push({ id: ti + tj * T, x0: ti * M * spacing, x1: (ti + 1) * M * spacing, y0: tj * M * spacing, y1: (tj + 1) * M * spacing });
  const R = G / 2, full = blades * 2, pad = 0.5 * uniforms.uCropShape.value.y + 0.6, state = { tris: 0, tiles: 0, noCull: false };
  // cx,cy: grid centre in the crop frame; ca,sa: crop frame rotation
  function update(camera, cx, cy, ca, sa) {
    camera.updateMatrixWorld(); _m.copy(camera.matrixWorld).invert(); _m.premultiply(camera.projectionMatrix); _f.setFromProjectionMatrix(_m); camera.getWorldPosition(_cp);
    let nNear = 0, nFar = 0; const D1 = uniforms.uCropLod.value.y;
    for (let t = 0; t < tileList.length; t++) {
      const tl = tileList[t], ex = tl.x1 - tl.x0, ey = tl.y1 - tl.y0, lx = wrap(tl.x0 - cx, G), ly = wrap(tl.y0 - cy, G);
      let show = false, near = 1e9;
      // a tile that straddles the wrap seam lives in two (or four) places at once: test each piece
      for (let px = 0; px < 2; px++) for (let py = 0; py < 2; py++) {
        const ax = Math.max(lx - px * G, -R), bx = Math.min(lx - px * G + ex, R), ay = Math.max(ly - py * G, -R), by = Math.min(ly - py * G + ey, R);
        if (bx <= ax || by <= ay) continue;
        const nx = Math.max(ax, Math.min(0, bx)), ny = Math.max(ay, Math.min(0, by)); if (nx * nx + ny * ny > R * R * 0.97) continue;      // outside the crop disc
        const mx = cx + (ax + bx) / 2, my = cy + (ay + by) / 2, rad = Math.hypot(bx - ax, by - ay) / 2 + pad;
        _sph.center.set(ca * mx - sa * my, 0.45, sa * mx + ca * my); _sph.radius = rad;
        if (!_f.intersectsSphere(_sph)) continue;
        if (polygon) { // crop only stands inside the field: skip pieces that lie wholly outside it (track side, headland, beyond the far edge)
          let out = true;
          for (let k = 0; k < 4 && out; k++) { const qx = cx + (k & 1 ? bx : ax), qy = cy + (k & 2 ? by : ay); if (insidePoly(polygon, ca * qx - sa * qy, sa * qx + ca * qy)) out = false; }
          for (let k = 0; k < polygon.length && out; k++) { const wx = polygon[k][0], wz = polygon[k][1], qx = ca * wx + sa * wz - cx, qy = -sa * wx + ca * wz - cy; if (qx > ax && qx < bx && qy > ay && qy < by) out = false; }
          if (out) continue;
        }
        show = true; near = Math.min(near, _sph.center.distanceTo(_cp) - rad);
      }
      if (state.noCull) { show = true; near = 0; } // debug: submit everything (dev/surface-orbit.mjs compares against this to prove culling changes no pixel)
      if (show) { if (near > D1) farIds[nFar++] = tl.id; else ids[nNear++] = tl.id; }
    }
    for (let k = 0; k < nFar; k++) ids[nNear + k] = farIds[k];
    tileQ.value.x = nNear * per; tileQ.value.y = nNear; geo.instanceCount = nNear * per + nFar * keep; mesh.visible = geo.instanceCount > 0;
    state.tris = geo.instanceCount * full; state.tiles = nNear + nFar;
  }
  return { mesh, G, radius: R, count, state, update, dispose() { geo.dispose(); mat.dispose(); tuft.dispose(); } };
}
