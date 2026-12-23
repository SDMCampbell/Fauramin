// Shared helpers for the SURFACE module: static textures (noise, cover) and the uniform block every surface shader reads.
import * as THREE from 'three';

export const MAX_IMPL = 16;   // implement look-up slots (slot 0 = "no data")
export const MAX_HI = 8;      // leftover highlight discs

function mulberry(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Tileable noise, RGBA8 with mipmaps. R,G = slope of a clod height field (0.5 = flat), B = smooth fbm value, A = blotchy grain.
export function makeNoiseTexture(size = 256) {
  const rnd = mulberry(1337);
  const oct = (freq) => { const g = new Float32Array(freq * freq); for (let i = 0; i < g.length; i++) g[i] = rnd(); return { g, freq }; };
  const samp = (o, x, y) => { // x,y in 0..1, periodic
    const f = o.freq, fx = x * f, fy = y * f, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), a = (x0 % f + f) % f, b = (y0 % f + f) % f, a1 = (a + 1) % f, b1 = (b + 1) % f;
    const v00 = o.g[b * f + a], v10 = o.g[b * f + a1], v01 = o.g[b1 * f + a], v11 = o.g[b1 * f + a1];
    return (v00 + (v10 - v00) * sx) * (1 - sy) + (v01 + (v11 - v01) * sx) * sy;
  };
  const smooth = [4, 8, 16, 32].map(oct), clod = [24, 48, 96].map(oct), grain = [64, 128].map(oct);
  const fbm = (os, x, y) => { let s = 0, a = 0.5, n = 0; for (const o of os) { s += samp(o, x, y) * a; n += a; a *= 0.5; } return s / n; };
  const H = new Float32Array(size * size), S = new Float32Array(size * size), G = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x + 0.5) / size, v = (y + 0.5) / size, i = y * size + x;
    let c = fbm(clod, u, v); c = Math.pow(Math.min(1, Math.max(0, (c - 0.28) * 2.2)), 1.5); // lumpy clods on a flatter bed
    H[i] = c; S[i] = fbm(smooth, u, v); G[i] = fbm(grain, u, v);
  }
  const norm = (A) => { let lo = 1e9, hi = -1e9; for (const v of A) { lo = Math.min(lo, v); hi = Math.max(hi, v); } for (let i = 0; i < A.length; i++) A[i] = (A[i] - lo) / (hi - lo); };
  norm(H); norm(S); norm(G);
  const d = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, xl = y * size + (x + size - 1) % size, xr = y * size + (x + 1) % size, yu = ((y + size - 1) % size) * size + x, yd = ((y + 1) % size) * size + x;
    d[i * 4] = Math.max(0, Math.min(255, 127.5 + (H[xr] - H[xl]) * 420));
    d[i * 4 + 1] = Math.max(0, Math.min(255, 127.5 + (H[yd] - H[yu]) * 420));
    d[i * 4 + 2] = S[i] * 255; d[i * 4 + 3] = (0.6 * G[i] + 0.4 * H[i]) * 255;
  }
  const t = new THREE.DataTexture(d, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4;
  t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; return t;
}

function segDist(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz; let t = l > 0 ? ((px - ax) * dx + (pz - az) * dz) / l : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; return Math.hypot(px - ax - dx * t, pz - az - dz * t); }
export function insidePoly(poly, x, z) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; }

export const COVER_EDGE_RANGE = 4, COVER_PAD_RANGE = 4, COVER_POLE_RANGE = 8; // metres per full 8-bit range
// Static field description sampled by every shader: R = distance inside the polygon edge (0 = outside), G = pad square SDF (0.5 = edge, >0.5 inside),
// B = bushy pad flag, A = distance to the nearest pole centre.
export function makeCoverTexture(fieldDef, bounds, ppm = 5) {
  const w = Math.ceil(bounds.sizeX * ppm), h = Math.ceil(bounds.sizeZ * ppm), d = new Uint8Array(w * h * 4), poly = fieldDef.polygon, obs = fieldDef.obstacles ?? [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = bounds.minX + (i + 0.5) / w * bounds.sizeX, z = bounds.minZ + (j + 0.5) / h * bounds.sizeZ, o = (j * w + i) * 4;
    let e = 1e9; for (let k = 0, m = poly.length - 1; k < poly.length; m = k++) e = Math.min(e, segDist(x, z, poly[m][0], poly[m][1], poly[k][0], poly[k][1]));
    const ins = insidePoly(poly, x, z);
    let sd = -1e9, bush = 0, pd = 1e9;
    for (const ob of obs) { const s = (ob.pad ?? 0) - Math.max(Math.abs(x - ob.x), Math.abs(z - ob.z)); if (s > sd) { sd = s; bush = ob.bushy ? 1 : 0; } pd = Math.min(pd, Math.hypot(x - ob.x, z - ob.z)); }
    d[o] = ins ? Math.max(1, Math.min(255, e / COVER_EDGE_RANGE * 255)) : 0;
    d[o + 1] = Math.max(0, Math.min(255, (0.5 + sd / COVER_PAD_RANGE) * 255));
    d[o + 2] = bush * 255; d[o + 3] = Math.min(255, pd / COVER_POLE_RANGE * 255);
  }
  const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true;
  return t;
}

export function fieldBounds(fieldDef, margin = 2) {
  let minX = 1e9, minZ = 1e9, maxX = -1e9, maxZ = -1e9;
  for (const [x, z] of fieldDef.polygon) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); }
  minX -= margin; minZ -= margin; maxX += margin; maxZ += margin;
  return { minX, minZ, maxX, maxZ, sizeX: maxX - minX, sizeZ: maxZ - minZ };
}

export const lin = (hex) => { const c = new THREE.Color(hex); return new THREE.Vector3(c.r, c.g, c.b); };

// Looks for the two crops. Colours are albedo (sRGB hex -> linear), tuned under ACES exposure 1.0 with a ~3.0 sun + ~1.0 hemisphere.
export const CROPS = {
  wheat: { farA: '#bb8a4e', farB: '#ab7a44', under: '#6b4b2b', top: '#b98f5c', base: '#5e4124', height: 0.62, size: 0.44, lean: 0.30, wind: 0.05, row: 0.5, rowContrast: 0.13 },
  stubble: { farA: '#d0b47c', farB: '#bfa06a', under: '#7d6642', top: '#d8c08c', base: '#86704a', height: 0.32, size: 0.5, lean: 0.42, wind: 0.02, row: 0.5, rowContrast: 0.2 },
};

export function makeSharedUniforms() {
  const v4 = (n) => Array.from({ length: n }, () => new THREE.Vector4());
  return {
    uMask: { value: null }, uData: { value: null }, uCover: { value: null }, uNoise: { value: null },
    uMap: { value: new THREE.Vector4() }, uMapPx: { value: new THREE.Vector2() },
    uTime: { value: 0 }, uWind: { value: 0 }, uPulse: { value: 0 },
    uImplA: { value: v4(MAX_IMPL) }, uImplB: { value: v4(MAX_IMPL) },
    uHi: { value: v4(MAX_HI) },
    uCropP: { value: new THREE.Vector4(0.5, 1, 0, 0) },        // row spacing, cos(cropAngle), sin(cropAngle), 3D crop enabled
    uCropGrid: { value: new THREE.Vector4(0, 0, 100, 50) },    // grid centre in crop frame (x,y), grid size G, fade radius R
    uCrop3D: { value: new THREE.Vector3() },                   // same centre in world xz, radius
    uCropShape: { value: new THREE.Vector4(1, 1, 0.3, 0.05) }, // height, size, lean, wind
    uCropLod: { value: new THREE.Vector3(26, 42, 1) },         // LOD fade start, end (m from camera), widening of the surviving bunches
    uCropFarA: { value: new THREE.Vector3() }, uCropFarB: { value: new THREE.Vector3() }, uCropUnder: { value: new THREE.Vector3() },
    uCropTop: { value: new THREE.Vector3() }, uCropBase: { value: new THREE.Vector3() },
    uTune: { value: new THREE.Vector4(1.25, 1, 1, 1) },           // soil gain, crop gain, wet amount, furrow relief
    uTune2: { value: new THREE.Vector4(0.13, 2.4, 1, 1) },     // row contrast, gravel radius, grass gain, unused
  };
}

export const MAP_UNIFORMS_GLSL = /* glsl */`
uniform sampler2D uMask; uniform sampler2D uData; uniform sampler2D uCover; uniform sampler2D uNoise;
uniform vec4 uMap; uniform vec2 uMapPx; uniform float uTime; uniform float uWind; uniform float uPulse;
uniform vec4 uHi[${MAX_HI}];
uniform vec4 uCropP; uniform vec4 uCropGrid; uniform vec3 uCrop3D; uniform vec4 uCropShape; uniform vec3 uCropLod;
uniform vec3 uCropFarA; uniform vec3 uCropFarB; uniform vec3 uCropUnder; uniform vec3 uCropTop; uniform vec3 uCropBase;
uniform vec4 uTune; uniform vec4 uTune2;
`;
