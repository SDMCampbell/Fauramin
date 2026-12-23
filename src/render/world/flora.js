// Trees, hedges, headland bushes and the oak. All share one leaf-card material; every kind is one instanced draw.
import * as THREE from 'three';
import { lit, rng } from './grade.js';
import { Builder } from './builder.js';
import { T } from './land.js';
const WOOD = lit('#7a5c4c', 1.1), WOODD = lit('#4b382f');
const LEAF = [0.004, 0.004, 0.496, 0.996];
function canopy(b, r, lobes, cards, size, lo, hi, flag = 1, blobK = 0.72, detail = 0) {
  const tot = lobes.reduce((s, l) => s + l[3] * l[4], 0), c = new THREE.Color(), n = new THREE.Vector3();
  for (const [x, y, z, rx, ry] of lobes) {
    b.blob(x, y, z, rx * blobK, ry * blobK, rx * blobK, lo, hi, detail, .1, r, flag);
    const k = Math.max(3, Math.round(cards * rx * ry / tot));
    for (let i = 0; i < k; i++) { const u = (i + .5) / k * 2 - 1, a = i * 2.39996 + r() * .6, q = Math.sqrt(1 - u * u), nx = q * Math.cos(a), nz = q * Math.sin(a), ny = u; const s = size * (.75 + r() * .5);
      n.set(nx / rx, ny / ry, nz / rx).normalize(); const sh = Math.max(0, Math.min(1, ny * .55 + .5 + (r() - .5) * .3)); c.copy(lo).lerp(hi, sh).multiplyScalar(1.45);
      n.y += .35; n.normalize(); b.card(x + nx * rx * .84, y + ny * ry * .84, z + nz * rx * .84, nx + (r() - .5) * 1.1, ny + (r() - .5) * 1.1 + .25, nz + (r() - .5) * 1.1, s, r() * 6.28, [n.x, n.y, n.z], c, ...LEAF, flag); }
  }
}
const shadowDisc = (b, rad, y = .1) => { const c = lit('#1e2a18', .55); for (let i = 0; i < 2; i++) b.card(i * .8, y + i * .01, i * .5, 0, 1, 0, rad, i * 1.1, [0, 1, 0], c, ...LEAF, 2); };
function treeGeo(seed, kind, lite = 0) { // lite: 0 full, 1 fewer bigger cards, 2 also half the lobes (same silhouette, for trees far outside the field)
  const r = rng(seed), b = new Builder(), lo = lit('#26381a'), hi = lit('#6d8238');
  // beyond ~500 m a tree is a few pixels: two lobes and a handful of big cards carry the same silhouette and tone
  if (kind === 'vfar') { b.tube([0, -.2, 0], [.2, 5, 0], .34, .2, WOODD, 3); canopy(b, r, [[0, 6.6, 0, 5, 1.9], [-2.4, 6, 1.6, 2.6, 1.2]], 7, 3.4, lo, hi, 1, .8); shadowDisc(b, 6.2, .22); return b.build(); }
  if (kind === 'far') { b.tube([0, -.2, 0], [.2, 5, 0], .34, .2, WOODD, 3); canopy(b, r, [[0, 6.6, 0, 5, 1.9], [-2.4, 6, 1.6, 2.6, 1.2]], 20, 2.3, lo, hi, 1, .8); shadowDisc(b, 6.2, .22); return b.build(); }
  const lobes = [], n = 6; let fork = [.25, 2.7, .1]; b.tube([0, -.2, 0], fork, .42, .3, WOOD, 6);
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r() * .7, q = i === 0 ? .6 : 2.5 + r() * 1.5, x = Math.cos(a) * q, z = Math.sin(a) * q, y = 5.7 + r() * 1.1 + (i === 0 ? .9 : 0); lobes.push([x, y, z, 2.1 + r() * .8, 1.05 + r() * .4]); b.tube(fork, [x * .8, y - .5, z * .8], .2, .07, WOODD, 4); }
  if (lite === 2) { const big = [lobes[0], lobes[1], lobes[3], lobes[5]].map(([x, y, z, rx, ry]) => [x, y, z, rx * 1.22, ry * 1.12]); canopy(b, r, big, 44, 1.95, lo, hi); }
  else canopy(b, r, lobes, lite ? 78 : 130, lite ? 1.6 : 1.25, lo, hi); shadowDisc(b, 5.6); return b.build();
}
function bushGeo(seed, hi, lite = false) {
  const r = rng(seed), b = new Builder(), lo = lit('#1f431c'), up = lit('#568a3a'), L = []; const n = hi ? 7 : 3;
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = i ? .75 + r() * .35 : 0; L.push([Math.cos(a) * q, .42 + r() * .3 + (i ? 0 : .22), Math.sin(a) * q * .8, .72 + r() * .28, .55 + r() * .25]); }
  canopy(b, r, L, hi ? (lite ? 150 : 250) : (lite ? 12 : 15), hi ? (lite ? .29 : .225) : (lite ? .8 : .72), lo, up, 1, .86, hi && !lite ? 1 : 0); if (!hi) shadowDisc(b, 1.7, .08); return b.build();
}
function oakGeo() {
  const r = rng(8), b = new Builder(), lo = lit('#2c481d'), hi = lit('#7d9c40'), L = [];
  b.lathe(0, -.2, 0, [[1.35, 0, WOOD], [.85, .7, WOOD], [.68, 2, WOOD], [.74, 3.3, WOOD]], 10, false);
  const limbs = [[-2.6, 6.2, .8], [2.7, 6.4, 1.2], [.6, 6.6, -2.8], [-.6, 6, 2.9], [.3, 9, .2], [-3.2, 7.6, -2], [3, 8, -1.9]];
  for (const [x, y, z] of limbs) { const m = [x * .45, 3.1 + (y - 3.1) * .5, z * .45]; b.tube([x * .06, 2.7, z * .06], m, .5, .3, WOOD, 6); b.tube(m, [x, y, z], .3, .12, WOODD, 5); }
  for (let i = 0; i < 15; i++) { const a = i * 2.4, t = i / 15, q = i < 9 ? 3.6 + r() * 1.3 : 1.9 + r() * 1.2, y = i < 9 ? 6.3 + r() * 1.7 : 9 + r() * 1.7; L.push([Math.cos(a) * q, y, Math.sin(a) * q, 2 + r() * .7, 1.45 + r() * .5]); } L.push([0, 11, 0, 2.3, 1.6], [0, 8, 0, 3, 2.2]);
  canopy(b, r, L, 1050, .72, lo, hi, 1, .74, 1); return b.build();
}
export function createFlora({ layout: L, tex, quality, shared }) {
  const group = new THREE.Group(); group.name = 'world-flora'; const hq = quality === 'high', disposables = [];
  const mk = (fade) => { const m = new THREE.MeshLambertMaterial({ map: tex.leaf, vertexColors: true, alphaTest: .42, side: THREE.DoubleSide }); disposables.push(m);
    m.onBeforeCompile = (sh) => { sh.uniforms.uTime = shared.uTime; sh.uniforms.uCam = shared.uCam; sh.uniforms.uFoc = shared.uFoc;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aFlag; uniform float uTime; varying vec3 vWP; varying float vSh;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
        { vec3 o=instanceMatrix[3].xyz; if(aFlag>.5&&aFlag<1.5){ float ph=o.x*.13+o.z*.17; float s=sin(uTime*1.1+ph+position.y*.4)*.6+sin(uTime*2.3+position.x*1.7+position.z*1.3+ph)*.4; transformed.xz+=s*.018*max(position.y,.3); } }`)
        .replace('#include <project_vertex>', `mat4 iM=instanceMatrix; vec4 wp=modelMatrix*iM*vec4(transformed,1.); if(aFlag>1.5) wp.xz+=vec2(-1.35,1.7)*length(iM[1].xyz)*step(3.,length(position.xz)); vWP=wp.xyz; vSh=aFlag;
        vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying float vSh; uniform vec3 uCam,uFoc;')
        .replace('#include <map_fragment>', `vec4 tx=texture2D(map,vMapUv); vec2 tq=vMapUv*vec2(512.,256.); tx.a*=1.+max(0.,.5*log2(max(dot(dFdx(tq),dFdx(tq)),dot(dFdy(tq),dFdy(tq)))))*.28; diffuseColor.rgb*=vMapUv.x>.5?vec3(1.):vec3(.3+1.15*tx.r); diffuseColor.a=tx.a;
        ${fade ? `{ vec3 ax=uFoc+vec3(0.,1.5,0.)-uCam; float tt=dot(vWP-uCam,ax)/dot(ax,ax); float dd=length(vWP-uCam-ax*clamp(tt,0.,1.)); float k=(1.-smoothstep(4.,8.5,dd))*smoothstep(1.02,.93,tt)*step(3.2,vWP.y); float ig=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(k*.86>ig) discard; }` : ''}`)
        .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;'); };
    m.customProgramCacheKey = () => 'leaf' + fade; return m; };
  const mat = mk(false);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), Sc = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), C = new THREE.Color();
  const inst = (geo, list, material = mat, cast = false, sector = false) => { disposables.push(geo); if (!list.length) return;
    // spatial clusters (cell size `sector` metres), each its own instanced draw with a bounding sphere: three's frustum test then drops whole
    // clusters that are behind the camera or outside the sun's shadow box, instead of submitting every tree in the county each frame
    // `sector` = number of angular sectors round the field centre (0 = one draw). Few, big clusters: every extra draw costs CPU on a slow machine.
    const cl = new Map(); for (const l of list) { const k = sector ? Math.floor((Math.atan2(l[2], l[0]) / 6.2832 + .5) * sector * .9999) : 0; (cl.get(k) ?? cl.set(k, []).get(k)).push(l); } const groups = [...cl.values()];
    for (const g of groups) { if (!g.length) continue; const m = new THREE.InstancedMesh(geo, material, g.length); g.forEach(([x, y, z, sx, sy, sz, ro, cr, cg, cb], i) => { M.compose(P.set(x, y, z), Q.setFromAxisAngle(UP, ro), Sc.set(sx, sy, sz)); m.setMatrixAt(i, M); m.setColorAt(i, C.setRGB(cr, cg, cb)); }); m.castShadow = cast; m.receiveShadow = cast; m.computeBoundingSphere(); m.frustumCulled = true; group.add(m); disposables.push(m); } };
  // --- placement
  const r = rng(L.def.id.length * 977 + 3), near = [[], []], far = [], hedge = [], VFAR = 500;
  const tone = () => { const t = r(); return t < .12 ? [1.7, .8, .66] : t < .3 ? [1.35, .98, .8] : t < .6 ? [.72, .9, .72] : [1, 1, 1]; };
  const tree = (x, z, s = 1) => { const d = L.dist(x, z); if (d < 75 || L.roadDist(x, z) < 5 || Math.max(Math.abs(x), Math.abs(z)) > 1500) return; s *= .85 + r() * .5; const c = tone(), k = .8 + r() * .4, e = [x, -.06, z, s * (.9 + r() * .25), s * (.9 + r() * .3), s, r() * 6.28, c[0] * k, c[1] * k, c[2] * k, d]; (d < 240 ? near[(r() * 2) | 0] : far).push(e); };
  const bush = (x, z, s) => { const d = L.dist(x, z); if (d < 9 || L.roadDist(x, z) < 2.4) return; const k = .75 + r() * .5; hedge.push([x, -.1, z, s * (1.2 + r() * .5), s * (.8 + r() * .4), s, r() * 6.28, k * (r() < .15 ? 1.35 : 1), k, k]); };
  for (const l of L.leaves) { const p = l.poly; let cx = 0, cz = 0; for (const q of p) { cx += q[0] / p.length; cz += q[1] / p.length; }
    const cd = L.dist(cx, cz);
    if (l.type === T.wood) { const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), st = cd < 400 ? 8.5 : 14; for (let x = Math.min(...xs); x < Math.max(...xs); x += st) for (let z = Math.min(...zs); z < Math.max(...zs); z += st) { const X = x + (r() - .5) * st, Z = z + (r() - .5) * st; if (L.find(X, Z) === l && r() < .85) tree(X, Z, 1.05); } }
    if (l.type === T.soil || l.type === T.grass || l.type === T.wheat) for (let i = 0, n = r() * 3 | 0; i < n; i++) { const a = r() * p.length | 0, k = .25 + r() * .5; tree(cx + (p[a][0] - cx) * k, cz + (p[a][1] - cz) * k, 1.15); }
    for (let i = 0; i < p.length; i++) { const A = p[i], B = p[(i + 1) % p.length], dx = B[0] - A[0], dz = B[1] - A[1], len = Math.hypot(dx, dz); if (len < 24 || Math.hypot((A[0] + B[0]) / 2, (A[1] + B[1]) / 2) > 1480) continue; const mid = L.dist((A[0] + B[0]) / 2, (A[1] + B[1]) / 2), t = r();
      if (t < .3 && mid < 620) for (let s = 0; s < len; s += 2.6 + r() * 1.4) { if (r() < .12) s += 5 + r() * 14; bush(A[0] + dx * s / len + (r() - .5), A[1] + dz * s / len + (r() - .5), .8 + r() * .7); }
      else if (t < .72) { const rows = 1 + (r() * 2.4 | 0), st = mid > 600 ? 12 : 8; for (let q = 0; q < rows; q++) for (let s = 0; s < len; s += st * (.7 + r() * .7)) { const o = (q - (rows - 1) / 2) * 8 + (r() - .5) * 4; tree(A[0] + dx * s / len - dz / len * o, A[1] + dz * s / len + dx / len * o); } }
      else if (t < .86) for (let s = r() * 40; s < len; s += 25 + r() * 50) tree(A[0] + dx * s / len, A[1] + dz * s / len, 1.1); } }
  // continuous far belt: reads as the thin dark line under the horizon
  for (let i = 0; i < (hq ? 900 : 420); i++) { const a = i * 2.39996, q = 620 + 640 * Math.sqrt((i * .618) % 1) , w = q + 90 * Math.sin(a * 3) ; const f = Math.round(a * 14) / 14; tree(Math.cos(f + (r() - .5) * .06) * w, Math.sin(f + (r() - .5) * .06) * w, 1.25); }
  // village greenery
  if (L.def.scenery.neighbours.north === 'village') for (let i = 0; i < 230; i++) { const x = L.x0 - 3 + r() * 180, z = L.z0 - 76 - r() ** 1.5 * 130; if (!shared.blocked(x, z, 7) && (r() < .62 || z > L.z0 - 105)) tree(x, z); }
  const thin = (a, n) => { while (a.length > n) { a[(r() * a.length) | 0] = a[a.length - 1]; a.pop(); } }; near.forEach((a) => thin(a, hq ? 300 : 90)); thin(far, hq ? 2600 : 540); thin(hedge, hq ? 1500 : 400);
  // three detail tiers by distance from the field (static, so nothing ever swaps on screen)
  // Draw calls are what a slow CPU pays for, so: two tree shapes in total for the near belt (full detail close to the field, lighter beyond T1),
  // every distant tree in one light shape split into 4 sectors (three's frustum test drops the ones behind the camera), hedges in one draw.
  const T1 = hq ? 105 : 60, all = [...near[0], ...near[1]];
  inst(treeGeo(1, 'near', hq ? 0 : 1), all.filter((e) => e[10] < T1)); inst(treeGeo(2, 'near', hq ? 1 : 2), all.filter((e) => e[10] >= T1));
  inst(treeGeo(3, 'vfar'), far, mat, false, 5); inst(bushGeo(4, false, !hq), hedge, mat, false, 2);
  // headland bushes behind the start line (as in the first frames of the clip)
  const hb = [], st = L.def.start; const put = (x, s = 1) => { const z = L.z1 + 6.6 + (r() - .5) * .5; for (let i = 0; i < 2; i++) hb.push([x + (i - .5) * 2.1 * s, -.05, z + (r() - .5) * .8, 1.45 * s, (1.05 + r() * .25) * s, 1.15 * s, r() * 6.28, .95 + r() * .1, 1, .9]); };
  put(st.x - 1.2); put(st.x + 4.6, 1.05); put(st.x + 7.6, 1); for (let x = st.x + 17; x < L.x1 - 4; x += 9 + r() * 22) { put(x, .75 + r() * .4); if (r() < .5) put(x + 3.4, .8 + r() * .3); }
  inst(bushGeo(6, true, !hq), hb, mat, true);
  const oaks = L.def.obstacles.filter((o) => o.type === 'oak'); if (oaks.length) { const g = oakGeo(); inst(g, oaks.map((o) => [o.x, 0, o.z, 1, 1, 1, .6, 1, 1, 1]), mk(true), true); }
  return { group, counts: { near: near[0].length + near[1].length, far: far.length, hedge: hedge.length }, dispose() { disposables.forEach((d) => d.dispose()); } };
}
