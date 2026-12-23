// Turbines (towers + rotors, instanced), pylons + lines, village / silos / elevator, hills, and complementary far shadows.
import * as THREE from 'three';
import { lit, rng, SUN_DIR } from './grade.js';
import { Builder } from './builder.js';
export const HUB_Y = 36, BLADE = 13.5; // measured from the clip (verticals + orbit circle give hub ~33 m, blade ~11-13 m)
const WIND = 1.42; // rotor axis heading: nearly east-west, so blades are seen close to edge-on when driving up the row
function towerGeo(SEG = 28) {
  const b = new Builder(), W = lit('#e4e8f4'), G = ['#1c5a2c', '#2f7446', '#55936a', '#86b295', '#b4cbc4'].map((c) => lit(c, 2.2)), CON = lit('#b7b2b0');
  b.lathe(0, -.1, 0, [[2.35, 0, CON], [2.3, .3, CON], [1.9, .42, CON], [1.5, .44, CON]], SEG, false);
  const R = (y) => 1.5 + (.8 - 1.5) * Math.pow(y / HUB_Y, .85), p = []; let y = .3; for (const c of G) { p.push([R(y), y, c]); y += .8; } for (const q of [y, 12, 20, 28, HUB_Y - 1.2]) p.push([R(q), q, W]); b.lathe(0, 0, 0, p, SEG);
  // seams + door
  const S = lit('#dbdfee'); for (const q of [13, 25]) b.lathe(0, q, 0, [[R(q) + .03, 0, S], [R(q) + .03, .16, S]], SEG, false);
  const DR = lit('#7d8794', 1.6); b.box(-1.44, .55, 0, .16, 2.1, .95, DR); b.box(-1.75, -.1, 0, .9, .62, 1.3, CON); b.box(-2.3, -.1, 0, .5, .32, 1.3, CON); // door + steps
  // nacelle along +z (toward the rotor)
  const N = lit('#eceefc'), ND = lit('#c3c9ea'); const prof = [[.01, -2.74], [.4, -2.7], [.8, -2.5], [1.0, -1.7], [1.08, 0], [1.0, 1.4], [.84, 1.9]], seg = 14, s0 = b.count, n = new THREE.Vector3();
  prof.forEach(([r, z]) => { for (let j = 0; j <= seg; j++) { const a = j / seg * 6.28318, c = Math.cos(a), s = Math.sin(a), k = 1 / Math.pow(Math.abs(c) ** 4 + Math.abs(s) ** 4, .25); n.set(Math.sign(c) * Math.abs(c) ** 2, Math.sign(s) * Math.abs(s) ** 2, 0).normalize(); b.vert(c * r * k, HUB_Y + s * r * k, z, n.x, n.y, n.z, s < -.2 ? ND : N); } });
  for (let i = 0; i < prof.length - 1; i++) for (let j = 0; j < seg; j++) { const q = s0 + i * (seg + 1) + j; b.i.push(q, q + 1, q + seg + 2, q, q + seg + 2, q + seg + 1); }
  b.box(0, HUB_Y + 1.0, -1.6, .8, .5, 1, ND); return b.build();
}
function rotorGeo() { // rotates about local z, origin at the hub
  const b = new Builder(), W = lit('#eef0fc'), RD = lit('#e0202c', 1.15), H = lit('#dfe3f6'), n = new THREE.Vector3();
  // spinner
  const sp = [[.9, -.6], [.95, .1], [.74, .65], [.35, 1.05], [.02, 1.18]], seg = 14, s0 = b.count; sp.forEach(([r, z]) => { for (let j = 0; j <= seg; j++) { const a = j / seg * 6.28318; n.set(Math.cos(a) * .9, Math.sin(a) * .9, z > 0 ? z * .7 : 0).normalize(); b.vert(Math.cos(a) * r, Math.sin(a) * r, z, n.x, n.y, n.z, H); } });
  for (let i = 0; i < sp.length - 1; i++) for (let j = 0; j < seg; j++) { const q = s0 + i * (seg + 1) + j; b.i.push(q, q + 1, q + seg + 2, q, q + seg + 2, q + seg + 1); }
  const st = [.5, 1.5, 2.6, 4, 6, 8.3, 8.3, 10.1, 10.1, 11.7, 11.7, BLADE - .35, BLADE], chord = (r) => r < 1.6 ? .7 : r < 3.2 ? .7 + (r - 1.6) / 1.6 * .65 : r > BLADE - .2 ? .14 : 1.35 - (r - 3.2) / (BLADE - 3.2) * .85;
  const colr = (i) => (i === 6 || i >= 10) ? RD : W;
  for (let k = 0; k < 3; k++) { const A = k * 2.0943951, ca = Math.cos(A), sa = Math.sin(A);
    for (let i = 0; i < st.length - 1; i++) { if (st[i] === st[i + 1]) continue; const col = colr(i), ring = (r) => { const c = chord(r), th = r < 1.6 ? .6 : .42 * (1 - r / BLADE) + .1, tw = .5 * (1 - r / BLADE) ** 1.5 + .06, ct = Math.cos(tw), s = Math.sin(tw); return [[-.32 * c, 0], [0, th * .5], [.68 * c, 0], [0, -th * .5]].map(([x, z]) => { const X = x * ct - z * s, Z = x * s + z * ct; return [X * ca - r * sa, X * sa + r * ca, Z]; }); };
      const p = ring(st[i]), q = ring(st[i + 1]); for (let j = 0; j < 4; j++) { const m = (j + 1) % 4; b.quad(p[m], p[j], q[j], q[m], col); } } }
  return b.build();
}
function pylonGeo() {
  const b = new Builder(), S = lit('#b3bccb', 1.1), D = lit('#8f99ab'), I = lit('#5c7d76'), K = lit('#b1aca8'), H = 38, w = (y) => y < 26 ? 1.45 - (1.45 - .62) * y / 26 : .62 - .3 * (y - 26) / 12;
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { b.box(x * 1.45, -.1, z * 1.45, .55, .5, .55, K); const C = [0, 26, H]; for (let i = 0; i < 2; i++) b.tube([x * w(C[i]), C[i], z * w(C[i])], [x * w(C[i + 1]), C[i + 1], z * w(C[i + 1])], .1, .085, S, 4); }
  let y = .4; while (y < H - 1) { const s = Math.max(1.3, w(y) * 1.9), y2 = Math.min(H, y + s), a = w(y), c = w(y2), P = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let i = 0; i < 4; i++) { const p = P[i], q = P[(i + 1) % 4]; b.tube([p[0] * a, y, p[1] * a], [q[0] * c, y2, q[1] * c], .05, .05, D, 3); b.tube([q[0] * a, y, q[1] * a], [p[0] * c, y2, p[1] * c], .05, .05, D, 3); b.tube([p[0] * c, y2, p[1] * c], [q[0] * c, y2, q[1] * c], .05, .05, D, 3); } y = y2; }
  for (const [h, L] of [[28, 4.6], [32, 5.8], [35.8, 3.8]]) for (const s of [-1, 1]) { const t = w(h); for (const z of [-1, 1]) { b.tube([s * t, h, z * t], [s * L, h + .15, 0], .07, .05, S, 3); b.tube([s * t, h + 1.5, z * t], [s * L, h + .2, 0], .06, .05, S, 3); } for (let i = 1; i < 4; i++) { const x = s * (t + (L - t) * i / 4); b.tube([x, h + .05, t * (1 - i / 4)], [x, h + 1.4 * (1 - i / 4) + .1, 0], .04, .04, D, 3); } b.tube([s * L, h + .1, 0], [s * L, h - 1.5, 0], .1, .13, I, 5); }
  return b.build();
}
const ATT = [[28, 4.6], [32, 5.8], [35.8, 3.8]];
/** village cluster; `o` origin, faces +z. Returns footprint list for tree avoidance. */
function village(b, ox, oz, rot, r, full) {
  const c = Math.cos(rot), s = Math.sin(rot), F = [], at = (x, z) => [ox + x * c + z * s, oz - x * s + z * c], W = ['#e9e2dc', '#d9cfc6', '#efe6d2', '#c9b9ae', '#b8765a'].map((q) => lit(q)), Rf = ['#a5523a', '#8d4a3b', '#6b6f86', '#56607e', '#b56a4a'].map((q) => lit(q)), BL = lit('#6f89b4', 1.3), BD = lit('#56698f', 1.5), ST = lit('#c9d2e4'), SR = lit('#e6e9f2'), GL = lit('#33415a');
  const put = (x, z, q) => { const p = at(x, z); F.push([p[0], p[1], q]); return p; };
  for (let i = 0; i < (full ? 13 : 8); i++) { const row = i % 2, x = -70 + i * 11.5 + r() * 4, z = 24 - row * 26 - r() * 8, p = put(x, z, 8), a = rot + (r() < .3 ? Math.PI / 2 : 0) + (r() - .5) * .2, w = 9 + r() * 4, h = 3.4 + (r() < .4 ? 2.6 : 0); b.house(p[0], 0, p[1], w, h, 7 + r() * 2, 2.8 + r(), W[r() * 5 | 0], Rf[r() * 5 | 0], a); const e = at(x + 2, z); b.box(e[0], h + 1.6, e[1], .8, 2.3, .8, Rf[1], a); for (let k = -1; k < 2; k += 2) { const g = at(x + k * w * .22, z + 4.2); b.box(g[0], 1.1, g[1], 1.4, 1.3, .3, GL, rot); } }
  for (const [x, z, w, d, h] of [[40, -34, 46, 17, 6], [-44, -48, 34, 15, 5.5], [96, -14, 30, 13, 5]]) { const p = put(x, z, w * .55); b.house(p[0], 0, p[1], w, h, d, 3, lit('#a9b4c9'), BL, rot + .05); }
  for (let i = 0; i < 8; i++) { const p = put(74 + (i % 4) * 7.6, -52 - (i >> 2) * 8, 5); b.lathe(p[0], 0, p[1], [[3.6, 0, ST], [3.6, 13, SR], [.5, 15.6, SR]], 14); }
  // elevator: slab tower, conveyor and lattice headframe
  let p = put(62, -58, 9); b.box(p[0], 0, p[1], 13, 21, 10, BD, rot, BL); p = at(62, -58); b.box(p[0], 21, p[1], 6, 9, 6, BD, rot, BL); p = put(118, -66, 8); b.box(p[0], 0, p[1], 20, 11, 12, BL, rot, lit('#8396bd'));
  for (const [i, k] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const A = at(118 + i * 5, -66 + k * 4), B = at(118 + i * 2.4, -66 + k * 2.4); b.tube([A[0], 11, A[1]], [B[0], 36, B[1]], .4, .35, BD, 4); } for (let y = 14; y < 36; y += 5) { const q = at(118, -66), w = 9.5 - (y - 11) * .19; b.box(q[0], y, q[1], w, .5, w * .85, BD, rot); } p = at(118, -66); b.box(p[0], 36, p[1], 7, 2.6, 6, BD, rot);
  const q1 = at(66, -58), q2 = at(88, -52); b.tube([q1[0], 27, q1[1]], [q2[0], 17, q2[1]], .7, .7, BL, 4); p = at(62, -58); b.tube([p[0], 30, p[1]], [p[0], 44, p[1]], .18, .06, BD, 4);
  if (full) for (let i = 0; i < 14; i++) { const g = at(-30 + (i % 7) * 4.2, -10 - (i > 6 ? 9 : 0)); b.box(g[0], .1, g[1], 1.9, 1.3, 4.2, lit(['#e8ecf5', '#b03038', '#3b4a66', '#d8d2c8'][i & 3]), rot); }
  return F;
}
export function planVillage(L) { // position is needed by both the builder and the trees
  const near = L.def.scenery.neighbours.north === 'village'; return near ? { x: L.x0 + 78, z: L.z0 - 128, rot: .06, full: true } : { x: L.x1 + 250, z: L.z0 - 380, rot: -.4, full: false };
}
export function createStructures({ layout: L, quality, shared }) {
  const group = new THREE.Group(); group.name = 'world-structures'; const disp = [], hq = quality === 'high', r = rng(51);
  const M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), M3 = new THREE.Matrix4();
  const solid = new THREE.MeshLambertMaterial({ vertexColors: true }); disp.push(solid);
  const white = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: new THREE.Color('#8ea6e6'), emissiveIntensity: .24 }); disp.push(white); white.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vColor.rgb;'); };
  // --- turbines: field ones first, then a few on the horizon
  const T = L.def.obstacles.filter((o) => o.type === 'turbine').map((o) => ({ x: o.x, z: o.z, s: 1 })), main = T.length;
  for (const [x, z] of [[-230, -760], [-90, -900], [60, -840], [210, -980], [420, -700], [820, 260], [900, 60], [-820, 420], [-950, 180], [120, 980], [-140, 1060]]) if (L.roadDist(x, z) > 6) T.push({ x, z, s: 1.05 });
  T.forEach((t, i) => { t.yaw = WIND + Math.sin(i * 2.7) * .09; t.ph = (i * 1.37 + .4) % 2.0944; t.w = .8 + .16 * Math.sin(i * 4.1); });
  const tg = towerGeo(hq ? 28 : 14), rg = rotorGeo(); disp.push(tg, rg); const towers = new THREE.InstancedMesh(tg, white, T.length), rotors = new THREE.InstancedMesh(rg, white, T.length); disp.push(towers, rotors);
  T.forEach((t, i) => { M.makeRotationY(t.yaw).scale(new THREE.Vector3(t.s, t.s, t.s)).setPosition(t.x, 0, t.z); towers.setMatrixAt(i, M); t.base = M.clone().multiply(M2.makeTranslation(0, HUB_Y, 2.6)).multiply(M3.makeRotationX(-.07)); });
  const spin = (time) => { for (let i = 0; i < T.length; i++) { const t = T[i]; M.makeRotationZ(t.ph - time * t.w); M2.multiplyMatrices(t.base, M); M2.toArray(rotors.instanceMatrix.array, i * 16); } rotors.instanceMatrix.needsUpdate = true; };
  rotors.instanceMatrix.setUsage(THREE.DynamicDrawUsage); spin(0);
  for (const m of [towers, rotors]) { m.castShadow = true; m.receiveShadow = false; m.frustumCulled = false; group.add(m); }
  // --- far shadows: the same instances squashed onto the ground along the sun direction, drawn only OUTSIDE the shadow-map box
  const fm = new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthFunc: THREE.LessDepth, uniforms: { uSun: { value: SUN_DIR }, uBoxC: shared.uBoxC, uBoxR: shared.uBoxR, uBoxU: shared.uBoxU, uBoxH: shared.uBoxH },
    vertexShader: `uniform vec3 uSun; varying vec3 vP; varying float vD; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); w.xyz-=uSun*(w.y-.15)/uSun.y; vP=w.xyz; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v; vec4 q=projectionMatrix*viewMatrix*vec4(w.x,1.7,w.z,1.); gl_Position.z=q.z/max(q.w,.01)*gl_Position.w; }`,
    fragmentShader: `uniform vec3 uBoxC,uBoxR,uBoxU; uniform float uBoxH; varying vec3 vP; varying float vD; void main(){ vec3 d=vP-uBoxC; if(abs(dot(d,uBoxR))<uBoxH&&abs(dot(d,uBoxU))<uBoxH) discard; float a=.6*(1.-smoothstep(260.,520.,vD)); if(a<.01) discard; gl_FragColor=vec4(.10,.065,.06,a); }` }); disp.push(fm);
  for (const m of [towers, rotors]) { const g = m.geometry, f = new THREE.InstancedMesh(g, fm, 0); f.instanceMatrix = m.instanceMatrix; f.count = main; f.frustumCulled = false; f.renderOrder = -8; if (main) group.add(f); }
  // --- pylons
  const pyl = L.def.obstacles.filter((o) => o.type === 'pylon');
  if (pyl.length) { const a = pyl[0], b = pyl[1] ?? { x: a.x + 100, z: a.z }, dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz), ux = dx / l, uz = dz / l, P = [[a.x - ux * 420, a.z - uz * 420], [a.x - ux * 285, a.z - uz * 285], [a.x - ux * 145, a.z - uz * 145], [a.x, a.z], [b.x, b.z], [b.x + ux * 150, b.z + uz * 150], [b.x + ux * 300, b.z + uz * 300], [b.x + ux * 450, b.z + uz * 450]];
    const g = pylonGeo(); disp.push(g); const yaw = Math.atan2(-uz, ux) + Math.PI / 2, m = new THREE.InstancedMesh(g, solid, P.length); disp.push(m); P.forEach(([x, z], i) => m.setMatrixAt(i, M.makeRotationY(yaw).setPosition(x, 0, z))); m.castShadow = true; m.frustumCulled = false; group.add(m);
    const pos = [], ox = Math.cos(yaw), oz = -Math.sin(yaw); for (let i = 0; i < P.length - 1; i++) for (const [h, w] of ATT) for (const s of [-1, 1]) { const A = P[i], B = P[i + 1], sp = Math.hypot(B[0] - A[0], B[1] - A[1]), sag = Math.min(4.5, sp * sp / 5200), n = 14; for (let k = 0; k < n; k++) for (const t of [k / n, (k + 1) / n]) pos.push(A[0] + (B[0] - A[0]) * t + ox * w * s, h - 1.5 - sag * 4 * t * (1 - t), A[1] + (B[1] - A[1]) * t + oz * w * s); }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); const lm = new THREE.LineBasicMaterial({ color: '#2f3440', transparent: true, opacity: .75, toneMapped: false }); disp.push(lg, lm); const wires = new THREE.LineSegments(lg, lm); wires.frustumCulled = false; group.add(wires); }
  // --- village + scattered farmsteads (single mesh)
  const b = new Builder(), V = shared.village; const F = village(b, V.x, V.z, V.rot, r, V.full); shared.foot.push(...F); if (V.full) village(b, 640, 520, 2.2, r, false); else village(b, -560, 420, 1.1, r, false);
  for (const [x, z] of [[-470, -330], [430, -260], [390, 330], [-420, 260]]) { if (L.roadDist(x, z) < 16) continue; const a = r() * 3; b.house(x, 0, z, 12, 4.5, 8, 3, lit('#ece3d8'), lit('#a5523a'), a); b.house(x + 20, 0, z + 9, 26, 5.5, 13, 3.4, lit('#a8715a'), lit('#6b6f86'), a); for (let i = 0; i < 2; i++) b.lathe(x - 14 - i * 6, 0, z + 6, [[2.6, 0, lit('#c9d2e4')], [2.6, 11, lit('#e6e9f2')], [.3, 13, lit('#e6e9f2')]], 12); }
  const vg = b.build(); disp.push(vg); const vm = new THREE.Mesh(vg, solid); vm.name = 'world-village'; group.add(vm);
  // --- hills: low brown mounds closing the horizon in every direction
  const A = 260, Rn = 13, hp = [], hc = [], hi = [], c1 = lit('#7d564b'), c2 = lit('#b28672'), c3 = lit('#6d6a42'), C = new THREE.Color(), n1 = shared.fbm;
  for (let i = 0; i <= Rn; i++) for (let j = 0; j <= A; j++) { const t = i / Rn, a = j / A * 6.28318, R = 1560 + 1750 * t, u = j / A, x = Math.cos(a) * R, z = Math.sin(a) * R; const big = Math.max(0, n1(u * 2, .17) - .5) * 2.6, m = Math.max(0, n1(u * 5, t * .7 + .2) - .42), env = Math.sin(Math.min(1, t * 1.25) * Math.PI * .5) , crest = Math.exp(-(((t - .28) / .16) ** 2)); const h = -3 + env * 20 + crest * (big * 165 + m * 130) + env * m * 120 * (.5 + big); hp.push(x, h, z); const g = n1(u * 9 + .3, t * 3); C.copy(c1).lerp(c2, Math.min(1, Math.max(0, (g - .3) * 2.2))); if (h < 16) C.lerp(c3, .75); else if (g > .62) C.lerp(c3, .5); hc.push(C.r, C.g, C.b); }
  for (let i = 0; i < Rn; i++) for (let j = 0; j < A; j++) { const q = i * (A + 1) + j, w = q + A + 1; hi.push(q, q + 1, w, q + 1, w + 1, w); }
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3)); hg.setAttribute('color', new THREE.Float32BufferAttribute(hc, 3)); hg.setIndex(hi); hg.computeVertexNormals(); const hm = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); disp.push(hg, hm);
  hm.onBeforeCompile = (sh) => { sh.uniforms.uNoise = { value: shared.noise }; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D uNoise;').replace('#include <color_fragment>', '#include <color_fragment>\nvec4 hn=texture2D(uNoise,vW.xz*.0045+vW.y*.006); diffuseColor.rgb*=.62+.76*hn.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022),smoothstep(.62,.74,hn.r)*.75);'); };
  const hills = new THREE.Mesh(hg, hm); hills.frustumCulled = false; hills.name = 'world-hills'; hills.renderOrder = 1; group.add(hills);
  return { group, spin, turbines: T, dispose() { disp.forEach((d) => d.dispose()); } };
}
