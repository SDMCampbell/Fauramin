// Pole pads: chunky bush blobs (bushy pads) and short grass tufts (grass pads). Both are cut per fragment by the till mask,
// so a square pad becomes a neat circle after one orbit.
import * as THREE from 'three';
import { MAP_UNIFORMS_GLSL } from './common.js';

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function patch(mat, uniforms, { depth = false, grow = 0.3, tuft = false, leaf = false } = {}) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPadW;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        #ifdef USE_INSTANCING
          vPadW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vPadW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`);
    if (tuft || leaf) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);');
    const cut = /* glsl */`
      vec2 pUv = (vPadW.xz - uMap.xy) * uMap.zw;
      if (textureLod(uMask, pUv, 0.0).r > 0.5) discard;
      if (textureLod(uCover, pUv, 0.0).g < ${(0.5 - grow / 4).toFixed(4)}) discard;`;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPadW;\n' + MAP_UNIFORMS_GLSL);
    if (depth) sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + cut);
    else sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n${cut}
      float pN = texture2D(uNoise, vPadW.xz * 0.9 + vPadW.y * 0.37).b;
      diffuseColor.rgb *= ${leaf ? 'mix(0.6, 1.12, smoothstep(0.1, 1.1, vPadW.y))' : `mix(0.42, 1.2, smoothstep(0.05, ${tuft ? '0.3' : '1.0'}, vPadW.y))`} * (0.82 + 0.36 * pN) * uTune2.z;
      ${tuft || leaf ? '' : 'diffuseColor.rgb *= 0.55 + 0.9 * smoothstep(0.35, 0.75, texture2D(uNoise, vPadW.xz * 2.3 + vPadW.y * 1.7).a); if (!gl_FrontFacing) diffuseColor.rgb *= 0.28;'}`);
    if (tuft || leaf) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
  };
  mat.customProgramCacheKey = () => 'fauramin-pad-' + (depth ? 'd' : 'c') + grow + tuft + leaf;
  return mat;
}

export function createPads(fieldDef, uniforms, quality) {
  const group = new THREE.Group(); group.name = 'surface.pads';
  const r = rng(4242), obs = fieldDef.obstacles ?? [], disposables = [];
  // ---- bushes: one blob mesh + one leaf mesh PER PAD, each with a bounding sphere, so pads out of view (and out of the shadow box) cost nothing ----
  let bushCount = 0, leafCount = 0; const allBlobs = [], allLeaves = [];
  const bgeo = new THREE.IcosahedronGeometry(1, quality === 'low' ? 0 : 1), bp = bgeo.attributes.position, jr = rng(5), seen = new Map();
  // lumpy: push each unique vertex in/out (same displacement for duplicated verts so faces stay closed); the leaf sprays hide the low tessellation
  for (let i = 0; i < bp.count; i++) { const key = bp.getX(i).toFixed(3) + bp.getY(i).toFixed(3) + bp.getZ(i).toFixed(3); let k = seen.get(key); if (k === undefined) { k = 0.86 + 0.28 * jr(); seen.set(key, k); } bp.setXYZ(i, bp.getX(i) * k, bp.getY(i) * k, bp.getZ(i) * k); }
  for (let i = 0; i < bp.count; i++) { const l = Math.hypot(bp.getX(i), bp.getY(i), bp.getZ(i)); bgeo.attributes.normal.setXYZ(i, bp.getX(i) / l, bp.getY(i) / l, bp.getZ(i) / l); } // smooth, seam-free
  const bmat = patch(new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), uniforms);
  const bdepth = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }), uniforms, { depth: true });
  const per = quality === 'low' ? 12 : 34, lp = [], li = [], lr = rng(77);
  for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + lr(), ca = Math.cos(a), sa = Math.sin(a), b0 = lp.length / 3, L = 0.8 + 0.4 * lr(), up = 0.35 + 0.5 * lr(), w = 0.3;
    lp.push(0, 0, 0, ca * L * 0.5 - sa * w, up * 0.6, sa * L * 0.5 + ca * w, ca * L * 0.5 + sa * w, up * 0.6, sa * L * 0.5 - ca * w, ca * L, up, sa * L); li.push(b0, b0 + 1, b0 + 2, b0 + 1, b0 + 3, b0 + 2); }
  const lgeo = new THREE.BufferGeometry(); lgeo.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); lgeo.setIndex(li); lgeo.computeVertexNormals();
  const lmat = patch(new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), uniforms, { leaf: true });
  disposables.push(bgeo, bmat, bdepth, lgeo, lmat);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), sv = new THREE.Vector3(), t = new THREE.Vector3(), nv = new THREE.Vector3(), yAxis = new THREE.Vector3(0, 1, 0), q2 = new THREE.Quaternion(), spin = new THREE.Quaternion();
  for (const ob of obs) {
    if (!ob.bushy || !ob.pad) continue;
    const blobs = [], step = quality === 'low' ? 0.95 : 0.72, n = Math.ceil(ob.pad * 2 / step);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = ob.x - ob.pad + (i + 0.5 + (r() - 0.5) * 0.7) * step, z = ob.z - ob.pad + (j + 0.5 + (r() - 0.5) * 0.7) * step, d = Math.hypot(x - ob.x, z - ob.z);
      const rad = (0.5 + 0.3 * r()) * (quality === 'low' ? 1.2 : 1);
      if (d < (ob.towerR ?? 1.5) + rad * 0.55) continue;
      blobs.push({ x, z, rad, sy: 0.85 + 0.6 * r(), rot: r() * 6.283, tone: r(), lift: 0.25 + 0.3 * r() });
    }
    if (!blobs.length) continue;
    const sphere = new THREE.Sphere(new THREE.Vector3(ob.x, 0.6, ob.z), ob.pad * 1.42 + 1.2);
    blobs.forEach((b, i) => { e.set((r() - 0.5) * 0.6, b.rot, (r() - 0.5) * 0.6); q.setFromEuler(e); sv.set(b.rad, b.rad * b.sy, b.rad); t.set(b.x, b.rad * b.sy * b.lift + 0.12, b.z); m.compose(t, q, sv); allBlobs.push({ m: m.clone(), c: [0.022 + 0.02 * b.tone, 0.075 + 0.05 * b.tone, 0.012 + 0.01 * b.tone] }); b.q = q.clone(); b.cy = t.y; });
    bushCount += blobs.length;
    // small-leaved foliage: sprays of tiny leaves over the upper surface of every blob (lit as if facing up, so the dark core reads as gaps).
    // Leaves are stored in shuffled order: drawing only the first part of the list thins the whole pad evenly (distance LOD in update()).
    const L = [];
    for (const b of blobs) for (let k = 0; k < per; k++) {
      const u = lr() * 1.25 - 0.25, th = lr() * Math.PI * 2, rr = Math.sqrt(Math.max(0, 1 - u * u)); nv.set(rr * Math.cos(th), u, rr * Math.sin(th));  // mostly upper hemisphere
      t.set(nv.x * b.rad, nv.y * b.rad * b.sy, nv.z * b.rad).multiplyScalar(0.97).applyQuaternion(b.q); t.x += b.x; t.y += b.cy; t.z += b.z; if (t.y < 0.03) t.y = 0.03;
      nv.applyQuaternion(b.q); nv.y += 0.9; nv.normalize(); q2.setFromUnitVectors(yAxis, nv); spin.setFromAxisAngle(yAxis, lr() * 6.283); q2.multiply(spin);
      const sc = (0.15 + 0.12 * lr()) * (quality === 'low' ? 1.5 : 1.3); sv.set(sc, sc, sc); m.compose(t, q2, sv);
      const tone = lr(), tip = lr() < 0.22 ? 1 : 0; L.push({ m: m.clone(), c: [0.05 + 0.06 * tone + 0.07 * tip, 0.15 + 0.15 * tone + 0.13 * tip, 0.024 + 0.014 * tone + 0.02 * tip], k: lr() });
    }
    for (const l of L) allLeaves.push(l);
  }
  // ---- grass tufts on the non-bushy pads ----
  const tufts = [];
  for (const ob of obs) {
    if (ob.bushy || !ob.pad) continue;
    const step = quality === 'low' ? 0.5 : 0.3, n = Math.ceil(ob.pad * 2 / step);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = ob.x - ob.pad + (i + r()) * step, z = ob.z - ob.pad + (j + r()) * step, d = Math.hypot(x - ob.x, z - ob.z);
      if (d < (ob.towerR ?? 1.5) + 1.0) continue;
      tufts.push({ x, z, s: 0.22 + 0.2 * r(), h: 0.16 + 0.2 * r(), rot: r() * 6.283, tone: r() });
    }
  }
  let tuftCount = 0;
  if (tufts.length) {
    const geo = new THREE.ConeGeometry(1, 1, 5, 1, true); geo.translate(0, 0.5, 0); geo.rotateX(Math.PI); geo.translate(0, 1, 0); // open cup: wide at the top
    const mat = patch(new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), uniforms, { grow: 0.05, tuft: true });
    const mesh = new THREE.InstancedMesh(geo, mat, tufts.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), s = new THREE.Vector3(), t = new THREE.Vector3();
    tufts.forEach((b, i) => { e.set(0, b.rot, 0); q.setFromEuler(e); s.set(b.s, b.h, b.s); t.set(b.x, 0, b.z); m.compose(t, q, s); mesh.setMatrixAt(i, m); c.setRGB(0.10 + 0.09 * b.tone, 0.36 + 0.16 * b.tone, 0.03 + 0.03 * b.tone); mesh.setColorAt(i, c); });
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.name = 'surface.padgrass';
    group.add(mesh); tuftCount = tufts.length; disposables.push(geo, mat, mesh);
  }
  if (allBlobs.length) { // the dark cores of ALL pads are one draw (+ one in the shadow pass); only the leaf sprays stay per pad for culling and LOD
    const mesh = new THREE.InstancedMesh(bgeo, bmat, allBlobs.length); allBlobs.forEach((b, i) => { mesh.setMatrixAt(i, b.m); mesh.setColorAt(i, c.setRGB(b.c[0], b.c[1], b.c[2])); });
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.name = 'surface.bushes';
    mesh.customDepthMaterial = bdepth; group.add(mesh); disposables.push(mesh);
  }
  if (allLeaves.length) { // every leaf spray of every pad: one draw, no LOD (so nothing ever changes on screen)
    const leaves = new THREE.InstancedMesh(lgeo, lmat, allLeaves.length); allLeaves.forEach((l, i) => { leaves.setMatrixAt(i, l.m); leaves.setColorAt(i, c.setRGB(l.c[0], l.c[1], l.c[2])); });
    leaves.instanceMatrix.needsUpdate = true; leaves.instanceColor.needsUpdate = true; leaves.receiveShadow = true; leaves.frustumCulled = false; leaves.name = 'surface.leaves';
    group.add(leaves); leafCount = allLeaves.length; disposables.push(leaves);
  }
  const state = { leaves: leafCount, noCull: false }; function update() {}
  return { group, bushCount, leafCount, tuftCount, state, update, dispose() { for (const d of disposables) d.dispose?.(); } };
}
