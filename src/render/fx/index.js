// Field FX: two ring-buffered instanced pools whose motion is solved in the vertex shader.
//   solids: soil crumbs, chaff and gold flecks (lit, opaque, land on the ground and rest)   soft: dust and exhaust (alpha sprites)
// plus two single meshes: the soil curl (a lumpy strip boiling right behind the tines, heaving on the drop) and a small flock of gulls.
// CPU cost is only writing newborn particles; nothing is allocated per frame.
import * as THREE from 'three';
const STRIDE = 12; // p0.xyz t0 | v.xyz life | size kind seed tint
const CRUMB = 0, CHAFF = 1, GOLD = 2, DUST = 0, SMOKE = 1;
const COMMON = `
attribute vec4 iA, iB, iC; uniform float uTime; varying vec3 vCol; varying float vA;
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
`;
const SOLID_V = COMMON + `
varying vec3 vN; varying float vGlow;
mat3 rot(vec3 a, float t){ float c = cos(t), s = sin(t), k = 1.0 - c; return mat3(c+a.x*a.x*k, a.y*a.x*k+a.z*s, a.z*a.x*k-a.y*s, a.x*a.y*k-a.z*s, c+a.y*a.y*k, a.z*a.y*k+a.x*s, a.x*a.z*k+a.y*s, a.y*a.z*k-a.x*s, c+a.z*a.z*k); }
void main(){
  float age = uTime - iA.w, life = iB.w; vA = 1.0; vGlow = 0.0; vCol = vec3(0.0); vN = vec3(0.0, 1.0, 0.0);
  if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float kind = iC.y, seed = iC.z, g = kind < 0.5 ? 9.8 : 2.3, drag = kind < 0.5 ? 0.7 : 1.7;
  float land = (iB.y + sqrt(max(0.0, iB.y * iB.y + 2.0 * g * iA.y))) / g, t = min(age, land), e = (1.0 - exp(-drag * t)) / drag;
  vec3 p = iA.xyz + vec3(iB.x * e, iB.y * t - 0.5 * g * t * t, iB.z * e);
  float sz = iC.x * smoothstep(0.0, 0.05, age) * (1.0 - smoothstep(life * 0.72, life, age));
  if (kind < 0.5) sz = max(sz, (0.0010 + 0.050 * iC.x) * smoothstep(0.0, 0.04, age) * (1.0 - smoothstep(life * 0.72, life, age)) * distance(cameraPosition, p));
  if (kind > 1.5) sz = max(sz, 0.055 * iC.x * smoothstep(0.0, 0.05, age) * (1.0 - smoothstep(life * 0.72, life, age)) * distance(cameraPosition, p)); sz = min(sz, 0.0165 * distance(cameraPosition, p) + step(kind, 0.5)); // flecks stay visible from the chase camera, never huge at the lens
  vec3 q = position; float spin = t * mix(6.0, 13.0, h1(seed));
  if (kind > 0.5) { q *= vec3(1.0, 0.12, kind > 1.5 ? 0.46 : 0.34); p.xz += 0.16 * vec2(sin(t * 5.0 + seed * 40.0), cos(t * 4.3 + seed * 23.0)) * min(1.0, t * 2.0); }
  else q *= vec3(1.0, 0.72 + 0.3 * h1(seed + 2.0), 0.85);
  mat3 R = rot(normalize(vec3(h1(seed + 1.0) - 0.5, h1(seed + 3.0) - 0.3, h1(seed + 5.0) - 0.5)), spin + seed * 20.0);
  vN = R * (kind > 0.5 ? vec3(0.0, sign(normal.y), 0.0) : normal);
  vec3 c0 = kind < 0.5 ? mix(vec3(0.045, 0.027, 0.017), vec3(0.23, 0.148, 0.096), iC.w) : kind < 1.5 ? mix(vec3(0.50, 0.29, 0.095), vec3(0.80, 0.58, 0.26), iC.w) : mix(vec3(1.0, 0.46, 0.03), vec3(1.0, 0.74, 0.20), iC.w);
  vGlow = kind > 1.5 ? 0.38 : 0.0; vCol = c0; p.y = max(p.y, 0.01) + sz * 0.3;
  gl_Position = projectionMatrix * viewMatrix * vec4(p + R * q * sz, 1.0);
}`;
const SOLID_F = `
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vCol, vN; varying float vA, vGlow;
void main(){ vec3 n = normalize(vN); float d = dot(n, uSun); vec3 L = uSunCol * (max(d, 0.0) * 0.8 + 0.2 * abs(d)) + mix(uGnd, uSky, n.y * 0.5 + 0.5);
  gl_FragColor = vec4(vCol * (L * 0.3183 + vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const SOFT_V = COMMON + `
uniform vec2 uWind; varying vec2 vUv; varying float vH, vSeed;
void main(){
  float age = uTime - iA.w, life = iB.w; vUv = position.xy; vSeed = iC.z; vA = 0.0; vCol = vec3(0.0); vH = 1.0;
  if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float u = age / life, smoke = iC.y, drag = mix(1.5, 1.1, smoke), e = (1.0 - exp(-drag * age)) / drag;
  vec3 p = iA.xyz + iB.xyz * e + vec3(uWind.x, 0.0, uWind.y) * (age - e) + vec3(0.0, mix(0.03, 0.25, smoke) * age * age, 0.0); // puffs relax to the wind
  float sz = iC.x * mix(1.0 + 2.1 * sqrt(u), 1.0 + 5.0 * sqrt(u), smoke), a = iC.z * 6.28 + age * (iC.z - 0.5) * 1.4;
  vec2 r = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * sz; if (smoke < 0.5) r.y *= 0.62;
  vec4 mv = viewMatrix * vec4(p, 1.0); mv.xy += r; vH = smoke > 0.5 ? 1.0 : clamp((p.y + r.y) * 3.0, 0.0, 1.0);
  vA = iC.w * smoothstep(0.0, mix(0.22, 0.10, smoke), u) * (1.0 - u) * (1.0 - u * 0.4);
  vCol = smoke > 0.5 ? mix(vec3(0.15), vec3(0.045, 0.042, 0.040), smoothstep(0.08, 0.28, iC.w)) : vec3(0.52, 0.39, 0.27);
  gl_Position = projectionMatrix * mv;
}`;
const SOFT_F = `
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying vec2 vUv; varying float vA, vH, vSeed;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float r = length(vUv) * 2.0; if (r > 1.0 || vA <= 0.0) discard; float n = n2(vUv * 5.0 + vSeed * 37.0) * 0.65 + n2(vUv * 11.0 - vSeed * 19.0) * 0.35;
  float a = vA * vH * smoothstep(1.0, 0.15, r + (n - 0.5) * 0.7);
  gl_FragColor = vec4(vCol * (uSunCol * 0.62 + uSky) * 0.3183, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// The curl: x = -1..1 along the bar, y = 0..1 front to back. A low wave of clods that rises at the tines and folds back into the furrows.
const CURL_V = `
uniform vec4 uPose, uSeg; uniform float uW, uAmp, uHeave, uRoll, uSp, uTurn; varying vec3 vP; varying float vK, vN;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
float seg(float u, vec2 s){ return smoothstep(s.x, s.x + 0.12, u) * (1.0 - smoothstep(s.y - 0.12, s.y, u)); }
void main(){
  float u = position.x * uW, s = position.y, on = max(seg(u, uSeg.xy), seg(u, uSeg.zw));
  float z = mix(-0.12, 0.62 + uAmp * 0.8, s), zh = mix(-0.85, 1.25, s), hk = clamp(uHeave * 5.0, 0.0, 1.0); z = mix(z, zh, hk);
  float tine = 0.5 + 0.5 * cos(6.2832 * u / uSp), lump = n2(vec2(u * 4.3, z * 3.4 - uRoll)), fine = n2(vec2(u * 10.5, z * 8.0 - uRoll * 1.7) + 9.0);
  float wave = smoothstep(0.0, 0.28, s) * (1.0 - smoothstep(0.30, 1.0, s)), hump = smoothstep(0.0, 0.5, s) * (1.0 - smoothstep(0.5, 1.0, s));
  float a = uAmp * clamp(1.0 + uTurn * position.x, 0.15, 1.9);
  float h = on * (a * wave * (0.35 + 0.65 * tine) * (0.35 + 1.15 * lump) + uHeave * hump * (0.35 + 1.1 * lump)) * (0.72 + 0.56 * fine);
  z += h * (0.55 - 0.9 * hk * (0.5 - s)); // the crest leans back over itself
  vK = h; vN = lump * 0.6 + fine * 0.4; vec3 w = vec3(uPose.x + u * uPose.z + z * uPose.w, h - 0.012, uPose.y - u * uPose.w + z * uPose.z); vP = w;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`;
const CURL_F = `
uniform vec3 uSun, uSunCol, uSky, uGnd; varying vec3 vP; varying float vK, vN;
void main(){ if (vK < 0.022 + 0.03 * vN) discard; vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (n.y < 0.0) n = -n;
  vec3 c = mix(vec3(0.050, 0.031, 0.021), vec3(0.30, 0.195, 0.125), smoothstep(0.28, 0.72, vN)) * mix(0.55, 1.12, smoothstep(0.02, 0.2, vK));
  gl_FragColor = vec4(c * (uSunCol * max(dot(n, uSun), 0.0) + mix(uGnd, uSky, n.y * 0.5 + 0.5)) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
// Gulls: burst steeply off the ground, level out and glide away downwind.
const BIRD_V = COMMON + `
uniform vec2 uWind; varying float vS;
void main(){
  float age = uTime - iA.w, life = iB.w; vA = 1.0; vCol = vec3(0.0); vS = 0.0; if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float seed = iC.z, e = age - 0.55 * (1.0 - exp(-age / 0.55)), up = 1.0 - exp(-0.85 * age);
  float bend = (h1(seed) - 0.5) * 0.9; vec2 d = normalize(iB.xz); float a = bend * min(age, 2.5) * 0.6; d = mat2(cos(a), sin(a), -sin(a), cos(a)) * d;
  vec3 p = iA.xyz + vec3(d.x, 0.0, d.y) * length(iB.xz) * e + vec3(uWind.x, 0.0, uWind.y) * 0.5 * e; p.y += iB.y * up + 0.35 * sin(age * 2.2 + seed * 30.0) * up;
  float glide = smoothstep(1.5, 2.6, age) * smoothstep(-0.2, 0.5, sin(age * 1.7 + seed * 20.0)), fl = sin(age * mix(24.0, 15.0, smoothstep(0.3, 1.6, age)) + seed * 40.0) * mix(0.75, 0.10, glide) + 0.14;
  float sz = iC.x * smoothstep(0.0, 0.16, age) * (1.0 - smoothstep(life * 0.86, life, age)) * smoothstep(7.0, 15.0, distance(cameraPosition, p)); vec3 q = position; float span = abs(q.x); q.y += span * fl; q.x *= 1.0 - 0.22 * abs(fl); q *= sz;
  vCol = mix(vec3(0.86, 0.87, 0.90), vec3(0.06, 0.06, 0.07), smoothstep(0.95, 1.2, span)); vCol *= mix(0.62, 1.0, smoothstep(-0.5, 0.6, fl));
  gl_Position = projectionMatrix * viewMatrix * vec4(p + vec3(-d.y * q.x - d.x * q.z, q.y, d.x * q.x - d.y * q.z), 1.0);
}`;
const BIRD_F = `
uniform vec3 uSunCol, uSky; varying vec3 vCol; varying float vA, vS;
void main(){ gl_FragColor = vec4(vCol * (uSunCol * 0.85 + uSky) * 0.3183, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// Wheel marks: a ring of flat quads laid under each back tyre while she slides with the till up; they fade away on their own.
const MARK_V = `
attribute float aBorn, aSide; uniform float uTime; varying float vA, vS; varying vec2 vP;
void main(){ float age = uTime - aBorn; vA = age < 0.0 ? 0.0 : 1.0 - smoothstep(5.0, 14.0, age); vS = aSide; vP = position.xz; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`;
const MARK_F = `
uniform vec3 uSunCol, uSky; varying float vA, vS; varying vec2 vP;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ float r = abs(vS), e = 1.0 - smoothstep(0.7, 1.0, r), g = h(floor(vP * 7.0)), berm = smoothstep(0.55, 0.8, r);
  vec3 c = mix(vec3(0.20, 0.132, 0.088), vec3(0.05, 0.031, 0.021), berm) * (0.75 + 0.5 * g); // packed smear between two dark ridges
  gl_FragColor = vec4(c * (uSunCol * 0.8 + uSky) * 0.3183, vA * e * 0.78);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
class Marks {
  constructor(cap) {
    this.cap = cap; this.pos = new Float32Array(cap * 12); this.born = new Float32Array(cap * 4).fill(-1e6); this.head = 0; this.until = -1; this.last = [null, null];
    const side = new Float32Array(cap * 4), ix = new Uint16Array(cap * 6); for (let i = 0; i < cap; i++) { side.set([-1, 1, -1, 1], i * 4); const v = i * 4; ix.set([v, v + 2, v + 1, v + 1, v + 2, v + 3], i * 6); }
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aBorn', new THREE.BufferAttribute(this.born, 1).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aSide', new THREE.BufferAttribute(side, 1)); g.setIndex(new THREE.BufferAttribute(ix, 1));
  }
  build(U) { this.mesh = new THREE.Mesh(this.geo, new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uSunCol: U.uSunCol, uSky: U.uSky }, vertexShader: MARK_V, fragmentShader: MARK_F, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = 2; this.mesh.name = 'fx-marks'; return this; }
  lift() { this.last[0] = this.last[1] = null; }
  /** tyre k (0, 1) now stands at x,z; the mark is `half` wide each side, square across the way it moves */
  lay(k, x, z, half, now) {
    const l = this.last[k]; if (!l) { this.last[k] = { x, z, nx: 0, nz: 0, ok: false }; return; }
    const dx = x - l.x, dz = z - l.z, d = Math.hypot(dx, dz); if (d < 0.22) return; if (d > 3) { l.x = x; l.z = z; l.ok = false; return; }
    const nx = -dz / d * half, nz = dx / d * half, ox = l.ok ? l.nx : nx, oz = l.ok ? l.nz : nz, o = this.head * 12, y = 0.035;
    this.pos.set([l.x - ox, y, l.z - oz, l.x + ox, y, l.z + oz, x - nx, y, z - nz, x + nx, y, z + nz], o); this.born.fill(now, this.head * 4, this.head * 4 + 4);
    this.head = (this.head + 1) % this.cap; l.x = x; l.z = z; l.nx = nx; l.nz = nz; l.ok = true; this.until = now + 14; this.geo.attributes.position.needsUpdate = this.geo.attributes.aBorn.needsUpdate = true;
  }
  clear() { this.born.fill(-1e6); this.geo.attributes.aBorn.needsUpdate = true; this.until = -1; this.lift(); }
}

class Pool {
  constructor(base, cap, material, order) {
    this.cap = cap; this.data = new Float32Array(cap * STRIDE); this.buf = new THREE.InstancedInterleavedBuffer(this.data, STRIDE, 1); this.buf.setUsage(THREE.DynamicDrawUsage);
    const g = this.geo = new THREE.InstancedBufferGeometry(); g.setAttribute('position', base.attributes.position); if (base.attributes.normal) g.setAttribute('normal', base.attributes.normal); if (base.index) g.setIndex(base.index);
    g.setAttribute('iA', new THREE.InterleavedBufferAttribute(this.buf, 4, 0)); g.setAttribute('iB', new THREE.InterleavedBufferAttribute(this.buf, 4, 4)); g.setAttribute('iC', new THREE.InterleavedBufferAttribute(this.buf, 4, 8));
    g.instanceCount = 0; this.mesh = new THREE.Mesh(g, material); this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = order; this.mesh.name = 'fx';
    this.head = 0; this.high = 0; this.from = 0; this.pending = 0; this.dieAt = -1; this.r0 = { start: 0, count: 0 }; this.r1 = { start: 0, count: 0 }; this.clear();
  }
  clear() { for (let i = 0; i < this.cap; i++) { this.data[i * STRIDE + 3] = -1e6; } this.head = this.high = this.from = this.pending = 0; this.dieAt = -1; this.buf.updateRanges.length = 0; this.buf.needsUpdate = true; this.geo.instanceCount = 0; this.mesh.visible = false; }
  add(x, y, z, t0, vx, vy, vz, life, size, kind, seed, tint) {
    const d = this.data, o = this.head * STRIDE; d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = t0; d[o + 4] = vx; d[o + 5] = vy; d[o + 6] = vz; d[o + 7] = life; d[o + 8] = size; d[o + 9] = kind; d[o + 10] = seed; d[o + 11] = tint;
    this.head = (this.head + 1) % this.cap; if (this.pending < this.cap) this.pending++; if (this.high < this.cap) this.high++; if (t0 + life > this.dieAt) this.dieAt = t0 + life;
  }
  flush(now) {
    if (this.pending) { // upload only what was written this frame (one or two spans of the ring)
      const u = this.buf.updateRanges; u.length = 0; const end = this.from + this.pending;
      this.r0.start = this.from * STRIDE; this.r0.count = (Math.min(end, this.cap) - this.from) * STRIDE; u.push(this.r0); if (end > this.cap) { this.r1.start = 0; this.r1.count = (end - this.cap) * STRIDE; u.push(this.r1); }
      this.buf.needsUpdate = true; this.from = this.head; this.pending = 0; this.geo.instanceCount = this.high;
    }
    this.mesh.visible = now < this.dieAt;
  }
  dispose() { this.geo.dispose(); this.mesh.material.dispose(); this.mesh.removeFromParent(); }
}

const CURL_AT = { v: 9, base: 0.14, gain: 0.32 }; // m of crest at rest-speed and what full speed adds
const birdGeo = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.02, -0.42, 0, 0.02, 0.36, -0.62, 0.08, -0.06, -1.25, 0, 0.14, 0.62, 0.08, -0.06, 1.25, 0, 0.14, -0.13, 0, 0.62, 0.13, 0, 0.62], 3)); g.setIndex([0, 1, 2, 1, 3, 2, 0, 4, 1, 1, 4, 5, 1, 7, 6]); return g; };
const inside = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };

export function createFx({ scene, quality = 'high' }) {
  const hi = quality !== 'low', K = hi ? 1 : 0.45, rnd = Math.random;
  const U = { uTime: { value: 0 }, uWind: { value: new THREE.Vector2(2.6, 1.0) }, uSun: { value: new THREE.Vector3(0.25, 0.93, -0.27) }, uSunCol: { value: new THREE.Color(3, 2.85, 2.6) }, uSky: { value: new THREE.Color(0.75, 0.85, 1) }, uGnd: { value: new THREE.Color(0.4, 0.3, 0.2) } };
  const lump = new THREE.OctahedronGeometry(0.62, 0); { const p = lump.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * (1 + y * 0.25), y * (1 - x * 0.3), z * (1 + x * 0.35)); } lump.computeVertexNormals(); }
  const quad = new THREE.PlaneGeometry(1, 1), gull = birdGeo();
  const solids = new Pool(lump, hi ? 4096 : 1500, new THREE.ShaderMaterial({ uniforms: U, vertexShader: SOLID_V, fragmentShader: SOLID_F }), 1);
  const soft = new Pool(quad, hi ? 640 : 220, new THREE.ShaderMaterial({ uniforms: U, vertexShader: SOFT_V, fragmentShader: SOFT_F, transparent: true, depthWrite: false }), 6);
  const birds = new Pool(gull, hi ? 48 : 24, new THREE.ShaderMaterial({ uniforms: U, vertexShader: BIRD_V, fragmentShader: BIRD_F, side: THREE.DoubleSide }), 1);
  const C = { ...U, uPose: { value: new THREE.Vector4(0, 0, 1, 0) }, uSeg: { value: new THREE.Vector4() }, uW: { value: 8 }, uAmp: { value: 0 }, uHeave: { value: 0 }, uRoll: { value: 0 }, uSp: { value: 0.6 }, uTurn: { value: 0 } };
  const strip = new THREE.PlaneGeometry(2, 1, hi ? 260 : 130, hi ? 9 : 6); strip.translate(0, 0.5, 0);
  const curl = new THREE.Mesh(strip, new THREE.ShaderMaterial({ uniforms: C, vertexShader: CURL_V, fragmentShader: CURL_F, side: THREE.DoubleSide })); curl.frustumCulled = false; curl.visible = false; curl.renderOrder = 1; curl.name = 'fx-curl';
  const marks = new Marks(hi ? 700 : 360).build(U); let cS = 0;
  scene.add(solids.mesh, soft.mesh, birds.mesh, curl, marks.mesh);
  let time = 0, dtLast = 1 / 60, lx = NaN, lz = 0, lyaw = 0, lastSoil = -9, cC = 0, cD = 0, cH = 0, cE = 0, cL = 0, cT = 0, loadS = 0, sunLight = null, hemi = null, looked = 0, eye = null;
  let amp = 0, ampT = 0, turn = 0, heaveAt = -9, liftAt = -9, px = 0, pz = 0, pyaw = 0, pv = 0, pload = 0, pw = 8;
  const shows = Array.from({ length: 6 }, () => ({ kind: '', t: 0, dur: 0, x: 0, z: 0, carry: 0, r: 0, a0: 0, e: null, poly: null, flocks: 0, side: 1, yaw: 0 }));

  function findLights() { looked++; scene.traverse((o) => { if (o.isDirectionalLight && (!sunLight || o.intensity > sunLight.intensity)) sunLight = o; if (o.isHemisphereLight) hemi = o; }); }
  const crumb = (x, y, z, vx, vy, vz, big = 1, life = 0.35 + rnd() * 0.4) => { const s = rnd(); solids.add(x, y, z, time - rnd() * dtLast, vx, vy, vz, life, (0.028 + 0.075 * s * s * s) * big, CRUMB, rnd(), rnd()); };
  const fleck = (x, y, z, vx, vy, vz, kind, life, big = 1) => solids.add(x, y, z, time - rnd() * dtLast, vx, vy, vz, life, (0.07 + rnd() * 0.09) * big, kind, rnd(), rnd());
  const dust = (x, y, z, vx, vy, vz, life, size, a) => soft.add(x, y, z, time - rnd() * dtLast, vx, vy, vz, life, size, DUST, rnd(), a);
  const bird = (x, z, dx, dz, delay) => { const a = Math.atan2(dz, dx) + (rnd() - 0.5) * 1.3, s = 6.5 + rnd() * 4.5; birds.add(x + (rnd() - 0.5) * 5, 0.4, z + (rnd() - 0.5) * 5, time + delay + rnd() * 0.45, Math.cos(a) * s, 6.5 + rnd() * 5, Math.sin(a) * s, 4.2 + rnd() * 1.6, 0.62 + rnd() * 0.16, 0, rnd(), 0); };
  const flock = (x, z, dx, dz, n, delay = 0) => { for (let i = 0; i < n; i++) bird(x, z, dx, dz, delay); };
  const show = (kind, x, z, dur) => { let s = shows[0]; for (const q of shows) if (q.t >= q.dur) { s = q; break; } s.kind = kind; s.t = 0; s.dur = dur; s.x = x; s.z = z; s.carry = 0; s.flocks = 0; s.e = s.poly = null; return s; };

  const pick = (a, w, ds, dy, width) => { const l = a + rnd() * w; return rnd() * Math.max(1e-3, Math.abs(ds) + Math.abs(dy) * width * 0.5) <= Math.max(0, ds + dy * l) ? l : a + rnd() * w; }; // outer end of a turn throws more
  const seen = (x, z) => { if (!eye) return true; const m = eye.matrixWorldInverse.elements, p = eye.projectionMatrix.elements, w = -(m[2] * x + m[10] * z + m[14]); return w > 5 && Math.abs(p[0] * (m[0] * x + m[8] * z + m[12]) - p[8] * w) < w * 1.05 && Math.abs(p[5] * (m[1] * x + m[9] * z + m[13]) - p[9] * w) < w * 1.05; };

  // Staged celebrations: called every frame while one runs
  function stage(s, dt) {
    const p = s.t / s.dur; s.t += dt;
    if (s.kind === 'ring') { // chaff and gold lift off the ring, the front running round it from the bar end both ways
      s.carry += dt * 420 * K; let k = Math.min(s.carry | 0, 60); s.carry -= s.carry | 0;
      while (k-- > 0) { const a = s.a0 + (rnd() < 0.5 ? -1 : 1) * Math.PI * Math.min(1, p * 1.35) * Math.sqrt(rnd()), r = s.r + 0.1 + rnd() * 0.9, c = Math.cos(a), n = Math.sin(a), w = 1.6 + rnd() * 1.4; fleck(s.x + c * r, 0.25, s.z + n * r, c * 0.9 - n * w, 3.2 + rnd() * 3.6, n * 0.9 + c * w, rnd() < 0.7 ? GOLD : CHAFF, 1.5 + rnd() * 1.1, 1.4); }
    } else if (s.kind === 'edges') { // runs out of the corner along both edges, squaring it in the air
      s.carry += dt * 380 * K; let k = Math.min(s.carry | 0, 60); s.carry -= s.carry | 0;
      while (k-- > 0) { const e = s.e[rnd() < 0.5 ? 0 : 1], l = 9 * Math.min(1, 0.12 + p * 1.2) * Math.sqrt(rnd()); fleck(s.x + e[0] * l + (rnd() - 0.5) * 0.5, 0.2, s.z + e[1] * l + (rnd() - 0.5) * 0.5, e[0] * 1.2 + (rnd() - 0.5) * 0.7, 3.0 + rnd() * 3.4, e[1] * 1.2 + (rnd() - 0.5) * 0.7, rnd() < 0.7 ? GOLD : CHAFF, 1.4 + rnd() * 1.0, 1.4); }
    } else if (s.kind === 'tip') { // the bar end that did it, following the machine
      s.carry += dt * 170 * K; let k = Math.min(s.carry | 0, 40); s.carry -= s.carry | 0; const cx = Math.cos(pyaw), sx = Math.sin(pyaw);
      while (k-- > 0) { const l = s.side * (pw / 2 - rnd() * 1.6), o = s.side * (0.6 + rnd() * 1.6); fleck(px + cx * l, 0.4, pz - sx * l, cx * o - sx * pv * 0.35, 2.8 + rnd() * 3.2, -sx * o - cx * pv * 0.35, rnd() < 0.6 ? GOLD : CHAFF, 1.2 + rnd() * 0.8, 1.3); }
    } else { // completion: a gust of gold rolls out over the whole field, putting the gulls up as it goes
      const R = 4 + 62 * p; s.carry += dt * 950 * Math.max(0.36, K * K) * (0.45 + p); let k = Math.min(s.carry | 0, 200); s.carry -= s.carry | 0;
      while (k-- > 0) { let ok = false, a = 0, x = 0, z = 0; for (let q = 0; q < 7 && !ok; q++) { a = rnd() * 6.283; const r = rnd() < 0.8 ? R * (0.86 + 0.14 * rnd()) : R * Math.sqrt(rnd()); x = s.x + Math.cos(a) * r; z = s.z + Math.sin(a) * r; ok = seen(x, z) && (!s.poly || inside(s.poly, x, z)); } if (!ok) continue; // only where the player is looking
        fleck(x, 0.2, z, Math.cos(a) * 2.4 + 0.8, 3.0 + rnd() * 4.2, Math.sin(a) * 2.4 + 0.4, rnd() < 0.35 ? GOLD : CHAFF, 1.6 + rnd() * 1.4, 1.25); if (rnd() < 0.045) dust(x, 0.5, z, Math.cos(a) * 5, 0.8, Math.sin(a) * 5, 1.1 + rnd() * 0.8, 2.2 + rnd() * 1.6, 0.3); }
      while (s.flocks < 4 && p > s.flocks * 0.2) { // put up in front of the lens and flying away from it
        const m = eye?.matrixWorld.elements, l = m ? Math.hypot(m[8], m[10]) || 1 : 1, vx = m ? -m[8] / l : 0, vz = m ? -m[10] / l : -1, o = (s.flocks % 2 ? 1 : -1) * (5 + 9 * rnd()), r = 22 + 9 * s.flocks, cx = eye ? eye.position.x : s.x, cz = eye ? eye.position.z : s.z;
        flock(cx + vx * r - vz * o, cz + vz * r + vx * o, vx - vz * o * 0.05, vz + vx * o * 0.05, hi ? 10 : 6); s.flocks++; }
    }
  }

  const api = {
    /** Every frame, before emitSoil. im = ImplementSim. Drives the soil curl and the crumbs that fall off a lifted bar. */
    pose(x, z, yaw, v, load, im) {
      px = x; pz = z; pyaw = yaw; pv = v; pload = load; pw = im.def.width; C.uPose.value.set(x, z, Math.cos(yaw), Math.sin(yaw)); C.uW.value = pw / 2; C.uSp.value = Math.max(0.4, im.def.furrow.spacing);
      const g = im.flatSegments(), q = C.uSeg.value; if (g.length) q.set(g[0].a, g[0].b, g.length > 1 ? g[1].a : 9e3, g.length > 1 ? g[1].b : 9e3 + 1); else q.set(9e3, 9e3 + 1, 9e3, 9e3 + 1);
      ampT = im.working ? (CURL_AT.base + CURL_AT.gain * Math.min(1.25, Math.abs(v) / CURL_AT.v)) * (0.8 + 0.4 * Math.min(1, load)) * (0.62 + 2.6 * im.def.furrow.depth) : 0;
      const age = time - liftAt; if (age < 0.75) { // soil still hanging in the tines lets go as they come up
        const e = 1 - age / 0.75; cL += dtLast * pw * 85 * K * e; let k = Math.min(cL | 0, 130); cL -= cL | 0; const cx = Math.cos(yaw), sx = Math.sin(yaw), h = 0.7 + Math.min(0.6, age * 1.3);
        while (k-- > 0) { const l = (rnd() - 0.5) * pw, b = (rnd() - 0.4) * 0.8; crumb(x + cx * l + sx * b, h * (0.5 + 0.5 * rnd()), z - sx * l + cx * b, -sx * v * 0.4 + (rnd() - 0.5) * 0.7, rnd() * 0.9, -cx * v * 0.4 + (rnd() - 0.5) * 0.7, 2.3, 0.55 + rnd() * 0.4); if (rnd() < 0.08) dust(x + cx * l, h * 0.6, z - sx * l, -sx * v * 0.5, -0.1, -cx * v * 0.5, 1.0 + rnd() * 0.8, 0.8 + rnd() * 0.6, 0.3); }
      }
    },
    /** Call once per frame while cutting. segments: [{a,b}] active lateral intervals. fresh 0..1: share of standing crop being cut (chaff, dry dust). */
    emitSoil(x, z, yaw, width, v, segments, fresh = 0.6) {
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw), cont = lx === lx && time - lastSoil < 0.25;
      // amount follows ground actually covered, so timelapse and tight turns look right
      let ds = cont ? (x - lx) * fx + (z - lz) * fz : v * dtLast, dy = cont ? Math.atan2(Math.sin(yaw - lyaw), Math.cos(yaw - lyaw)) : 0; if (Math.abs(ds) > 8) { ds = 0; dy = 0; } lx = x; lz = z; lyaw = yaw; lastSoil = time;
      const n = segments ? segments.length : 0, sp = Math.min(1.25, Math.abs(v) / 9), power = (0.25 + 0.75 * sp) * (0.8 + 0.4 * Math.min(1, pload)); if (ds <= 0 && dy === 0) return;
      C.uRoll.value = (C.uRoll.value + ds * 1.5) % 512; const tw = Math.max(-0.9, Math.min(0.9, dy * width * 0.5 / Math.max(0.02, Math.abs(ds)))); turn += (tw - turn) * Math.min(1, dtLast * 7);
      for (let i = 0; i < (n || 1); i++) {
        const a = n ? segments[i].a : -width / 2, b = n ? segments[i].b : width / 2, w = b - a, mid = (a + b) / 2, area = Math.max(0, ds + dy * mid) * w;
        cC += area * 9 * K * power; cD += area * 0.62 * K * power * (0.35 + 0.65 * fresh); cH += area * 1.7 * K * fresh * power;
        let k = Math.min(cC | 0, 160 * K + 20); cC = cC > k + 1 ? 0 : cC - k; while (k-- > 0) { const l = pick(a, w, ds, dy, width), q = rnd() * 0.5 - 0.1, back = rnd() * ds, up = (0.9 + rnd() * rnd() * 2.8) * power, s = (rnd() - 0.5) * 1.6 * power, f = v * (0.12 + rnd() * 0.3); crumb(x + rx * l - fx * (q + back), 0.06 + rnd() * 0.12, z + rz * l - fz * (q + back), fx * f + rx * s, up, fz * f + rz * s); }
        k = Math.min(cD | 0, 14); cD = cD > k + 1 ? 0 : cD - k; const lee = (U.uWind.value.x * rx + U.uWind.value.y * rz) / 2.8; while (k-- > 0) { const u = rnd() * (rnd() < Math.abs(lee) ? 0.4 * rnd() : 1), l = lee > 0 ? b - u * w : a + u * w, q = 0.6 + rnd() * 1.0 + rnd() * ds, f = v * 0.12; // mostly off the lee end: it blows clear of the fresh furrows
          dust(x + rx * l - fx * q, 0.15 + rnd() * 0.2, z + rz * l - fz * q, fx * f + (rnd() - 0.5) * 0.6, 0.35 + rnd() * 0.5 * power, fz * f + (rnd() - 0.5) * 0.6, 1.3 + rnd() * 1.5, 0.9 + rnd() * 1.1, (0.05 + rnd() * 0.06) * power * (1 - 0.5 * Math.min(1, Math.abs(turn)))); }
        k = Math.min(cH | 0, 60); cH = cH > k + 1 ? 0 : cH - k; while (k-- > 0) { const l = pick(a, w, ds, dy, width), q = -0.5 + rnd() * 0.5, f = v * (0.1 + rnd() * 0.25); fleck(x + rx * l - fx * q, 0.25 + rnd() * 0.4, z + rz * l - fz * q, fx * f + (rnd() - 0.5) * 1.6, 0.8 + rnd() * 2.0 * power, fz * f + (rnd() - 0.5) * 1.6, CHAFF, 0.5 + rnd() * 0.6, 0.85); }
      }
      // the outer end of a turn sweeps fastest and slings soil outwards
      const hard = Math.abs(turn) - 0.22; if (hard > 0 && n) { const o = turn > 0 ? 1 : -1, tip = o > 0 ? segments[n - 1].b : segments[0].a; cT += dtLast * 420 * K * Math.min(1, hard * 1.8) * power; let k = Math.min(cT | 0, 40); cT -= cT | 0;
        while (k-- > 0) { const l = tip - o * rnd() * rnd() * 2.6, s = o * (1.2 + rnd() * 2.8) * power, f = v * (0.1 + rnd() * 0.3), q = rnd() * 0.4; crumb(x + rx * l - fx * q, 0.1, z + rz * l - fz * q, fx * f + rx * s, (2.0 + rnd() * 3.0) * power, fz * f + rz * s, 2.1, 0.5 + rnd() * 0.5); if (rnd() < 0.11) dust(x + rx * tip - fx * 0.5, 0.2, z + rz * tip - fz * 0.5, fx * f + rx * s * 0.8, 0.5 + rnd() * 0.5, fz * f + rz * s * 0.8, 1.2 + rnd() * 1.2, 0.9 + rnd() * 0.8, 0.24 + rnd() * 0.12); } }
    },
    /** Once per frame. The back tyres ploughing sideways: clods off them and, with the till up, dark marks. v = VehicleSim, hand = brake still held. */
    skid(x, z, yaw, v, working) {
      const s = Math.min(1, Math.abs(v.slide) / 0.6), sp = Math.abs(v.v); if (!v.loose || s < 0.15 || sp < 1.2 || dtLast <= 0) { marks.lift(); return; }
      const cx = Math.cos(yaw), sx = Math.sin(yaw), cr = yaw - v.slide, gx = -Math.sin(cr), gz = -Math.cos(cr), half = v.def.width * 0.5 - 0.35, P = s * Math.min(1, sp / 7);
      for (let k = 0; k < 2; k++) { const l = k ? half : -half, tx = x + cx * l, tz = z - sx * l; if (!working) marks.lay(k, tx, tz, v.def.drive === 'tracks' ? 0.42 : 0.32, time);
        cS += dtLast * 190 * K * P; let n = Math.min(cS | 0, 20); cS -= cS | 0; while (n-- > 0) { const f = sp * (0.85 + rnd() * 0.65), a = (rnd() - 0.5) * 3.2, q = rnd(); solids.add(tx + gx * 0.7 + (rnd() - 0.5) * 0.9, 0.12, tz + gz * 0.7 + (rnd() - 0.5) * 0.9, time - rnd() * dtLast, gx * f - gz * a, (1.8 + rnd() * rnd() * 3.4) * P, gz * f + gx * a, 0.7 + rnd() * 0.6, 0.09 + 0.19 * q * q, CRUMB, rnd(), 0.45 + rnd() * 0.75); if (rnd() < 0.05) dust(tx + gx * 0.8, 0.2, tz + gz * 0.8, gx * f * 0.5, 0.35, gz * f * 0.5, 0.9 + rnd() * 0.7, 0.9 + rnd() * 0.7, 0.12 * P); } }
      if (working) marks.lift();
    },
    /** Once per frame with the exhaust tip in world space, load 0..1.5 and engine power 0..1. A jump in load barks a dark puff; standing under load only simmers. */
    emitExhaust(x, y, z, load = 0, power = 1) {
      const surge = Math.max(0, load - loadS); loadS += (load - loadS) * Math.min(1, dtLast * 2.2); const hard = Math.min(1, load * 0.5 * power + surge + 0.95 * Math.exp((heaveAt - time) * 3.6)); cE += dtLast * (6 + 30 * hard) * (hi ? 1 : 0.6);
      let k = Math.min(cE | 0, 4); cE -= cE | 0; while (k-- > 0) soft.add(x + (rnd() - 0.5) * 0.05, y, z + (rnd() - 0.5) * 0.05, time - rnd() * dtLast, (rnd() - 0.5) * 0.35, 1.2 + 2.6 * hard + rnd() * 0.5, (rnd() - 0.5) * 0.35, 0.5 + 0.5 * rnd() + 0.5 * hard, 0.17 + 0.13 * hard, SMOKE, rnd(), 0.035 + 0.27 * hard * hard);
    },
    /** 'drop' {yaw,width} soil heaves along the bar | 'lift' crumbs fall off the tines | 'shake' {yaw,a,b} dust off a landed wing
     *  'perfect' {radius} round a pole, or {edges:[[dx,dz],[dx,dz]]} out of a corner; {tipX,tipZ,side,yaw} the bar end and gulls | 'complete' {polygon} */
    burst(kind, x, z, opts) {
      const yaw = opts?.yaw ?? 0, rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      if (kind === 'drop') {
        heaveAt = time; const line = opts && opts.width, W = line ? opts.width : 5, n = Math.round((40 + W * 26) * K), m = Math.round((6 + W * 3.6) * K);
        for (let i = 0; i < n; i++) { const l = (rnd() - 0.5) * W, o = rnd() < 0.62 ? -1 : 1, s = o * (0.6 + rnd() * 2.2); crumb(x + rx * l, 0.1, z + rz * l, fx * (s + pv * 0.4) + rx * (rnd() - 0.5) * 1.4, 2.2 + rnd() * 3.6, fz * (s + pv * 0.4) + rz * (rnd() - 0.5) * 1.4, 1.7, 0.6 + rnd() * 0.5); }
        for (let i = 0; i < m; i++) { const l = (rnd() - 0.5) * W * 1.04, o = i & 1 ? -1 : 1, s = o * (1.6 + rnd() * 2.2); dust(x + rx * l + fx * o * 0.4, 0.18, z + rz * l + fz * o * 0.4, fx * (s + pv * 0.3), 0.3 + rnd() * 0.5, fz * (s + pv * 0.3), 1.0 + rnd() * 1.1, 1.1 + rnd() * 1.0, 0.42 + rnd() * 0.22); }
      } else if (kind === 'lift') liftAt = time;
      else if (kind === 'shake') {
        const w = opts.b - opts.a, n = Math.round(w * 30 * K), m = Math.round(w * 4.5 * K) + 2;
        for (let i = 0; i < n; i++) { const l = opts.a + rnd() * w, b = (rnd() - 0.5) * 0.9; crumb(x + rx * l + fx * b, 0.7 + rnd() * 0.9, z + rz * l + fz * b, (rnd() - 0.5) * 1.2, rnd() * 1.1 - 0.4, (rnd() - 0.5) * 1.2, 1.3, 0.55 + rnd() * 0.4); }
        for (let i = 0; i < m; i++) { const l = opts.a + rnd() * w, b = (rnd() - 0.5) * 1.2; dust(x + rx * l + fx * b, 0.5 + rnd() * 0.6, z + rz * l + fz * b, (rnd() - 0.5) * 1.6, -0.25 + rnd() * 0.3, (rnd() - 0.5) * 1.6, 0.9 + rnd() * 0.9, 0.9 + rnd() * 0.8, 0.42 + rnd() * 0.2); }
      } else if (kind === 'perfect') {
        const tx = opts?.tipX ?? x, tz = opts?.tipZ ?? z, sd = opts?.side ?? 1;
        if (opts?.radius) { const s = show('ring', x, z, 0.9); s.r = opts.radius; s.a0 = Math.atan2(tz - z, tx - x); } else if (opts?.edges) show('edges', x, z, 0.8).e = opts.edges;
        const s = show('tip', x, z, 0.55); s.side = sd;
        flock(tx + fx * 9 + rx * sd * 4, tz + fz * 9 + rz * sd * 4, fx + rx * sd * 0.8, fz + rz * sd * 0.8, hi ? 9 : 6);
      } else if (kind === 'complete') show('field', x, z, 1.7).poly = opts?.polygon ?? null;
    },
    update(dt, camera) {
      eye = camera; dt = Math.min(dt, 0.5); time += dt; if (dt > 0) dtLast = Math.min(dt, 0.1);
      if (time > 2000) { api.reset(); } // keep float32 birth times precise
      if (!sunLight && looked < 20) findLights();
      if (sunLight) { U.uSun.value.copy(sunLight.position).sub(sunLight.target.position).normalize(); U.uSunCol.value.copy(sunLight.color).multiplyScalar(sunLight.intensity); } if (hemi) { U.uSky.value.copy(hemi.color).multiplyScalar(hemi.intensity); U.uGnd.value.copy(hemi.groundColor).multiplyScalar(hemi.intensity); }
      for (const s of shows) if (s.t < s.dur) stage(s, dt);
      amp += (ampT - amp) * Math.min(1, dt * (ampT > amp ? 9 : 14)); if (!ampT) turn *= Math.exp(-dt * 6); const h = time - heaveAt; C.uAmp.value = amp; C.uTurn.value = turn; C.uHeave.value = h < 1.4 ? 1.0 * Math.min(1, h / 0.07 + 0.25) * Math.exp(-Math.max(0, h - 0.07) * 4.2) : 0;
      curl.visible = amp > 0.012 || C.uHeave.value > 0.02;
      U.uTime.value = time; solids.flush(time); soft.flush(time); birds.flush(time); marks.mesh.visible = time < marks.until;
    },
    reset() { time = 0; lx = NaN; lastSoil = heaveAt = liftAt = -9; amp = ampT = turn = 0; cC = cD = cH = cE = cL = cT = loadS = 0; for (const s of shows) s.t = s.dur = 0; solids.clear(); soft.clear(); birds.clear(); marks.clear(); cS = 0; },
    stats() { return { solids: solids.high, soft: soft.high, birds: birds.high, drawCalls: 5 }; },
    dispose() { solids.dispose(); soft.dispose(); birds.dispose(); strip.dispose(); curl.material.dispose(); curl.removeFromParent(); lump.dispose(); quad.dispose(); gull.dispose(); marks.geo.dispose(); marks.mesh.material.dispose(); marks.mesh.removeFromParent(); },
  };
  return api;
}
