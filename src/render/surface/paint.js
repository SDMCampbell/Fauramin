// FieldMap: the GPU "soil memory". Strokes are stamped as quads into two field-space render targets:
//   mask (RGBA8, linear + mipmaps): R = tilled, G = pass-edge berm, B = implement slot*16 + pass seed (read with texelFetch), A = painted
//   data (RGBA16F, nearest):        R = lateral coordinate u across the implement (m), G = angle of the across axis, B = time painted (s), A = painted
// The ground shader rebuilds furrows analytically from (u, angle), so ridges are resolution independent and can be anti-aliased exactly.
import * as THREE from 'three';
import { MAX_IMPL } from './common.js';

const STRIDE = 10, VERTS = 6; // x,z,u, ax,az, a,b, time, id, seed
const DEFAULT_FURROW = { spacing: 0.6, depth: 0.14, sharp: 0.55, clod: 0.25, tint: '#34261f' };

export class FieldMap {
  constructor(renderer, bounds, ppm, uniforms, capacity = 4096) {
    this.renderer = renderer; this.bounds = bounds; this.uniforms = uniforms; this.capacity = capacity;
    const maxTex = Math.min(4096, renderer.capabilities.maxTextureSize);
    ppm = Math.min(ppm, maxTex / bounds.sizeX, maxTex / bounds.sizeZ);
    this.ppm = ppm; this.w = Math.round(bounds.sizeX * ppm); this.h = Math.round(bounds.sizeZ * ppm);
    const rt = this.rt = new THREE.WebGLRenderTarget(this.w, this.h, { count: 2, depthBuffer: false, stencilBuffer: false, format: THREE.RGBAFormat, type: THREE.UnsignedByteType,
      minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, colorSpace: THREE.NoColorSpace });
    this.mask = rt.textures[0]; this.data = rt.textures[1];
    this.mask.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); this.mask.name = 'surface.mask';
    this.data.type = THREE.HalfFloatType; this.data.minFilter = this.data.magFilter = THREE.NearestFilter; this.data.generateMipmaps = false; this.data.name = 'surface.data';
    uniforms.uMask.value = this.mask; uniforms.uData.value = this.data;
    uniforms.uMap.value.set(bounds.minX, bounds.minZ, 1 / bounds.sizeX, 1 / bounds.sizeZ); uniforms.uMapPx.value.set(this.w, this.h);

    this.buf = new Float32Array(capacity * VERTS * STRIDE); this.n = 0; // queued strokes
    const ib = this.ib = new THREE.InterleavedBuffer(this.buf, STRIDE); ib.setUsage(THREE.DynamicDrawUsage);
    const g = this.geo = new THREE.BufferGeometry();
    g.setAttribute('aPos', new THREE.InterleavedBufferAttribute(ib, 2, 0)); g.setAttribute('aU', new THREE.InterleavedBufferAttribute(ib, 1, 2));
    g.setAttribute('aAcross', new THREE.InterleavedBufferAttribute(ib, 2, 3)); g.setAttribute('aExt', new THREE.InterleavedBufferAttribute(ib, 2, 5));
    g.setAttribute('aMeta', new THREE.InterleavedBufferAttribute(ib, 3, 7));
    this.mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.NoBlending,
      uniforms: { uMap: uniforms.uMap },
      vertexShader: /* glsl */`precision highp float;
        in vec2 aPos; in float aU; in vec2 aAcross; in vec2 aExt; in vec3 aMeta; uniform vec4 uMap;
        out float vU; out vec2 vAcross; flat out vec2 vExt; flat out vec3 vMeta;
        void main(){ vU = aU; vAcross = aAcross; vExt = aExt; vMeta = aMeta; gl_Position = vec4((aPos - uMap.xy) * uMap.zw * 2.0 - 1.0, 0.0, 1.0); }`,
      fragmentShader: /* glsl */`precision highp float;
        in float vU; in vec2 vAcross; flat in vec2 vExt; flat in vec3 vMeta;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          float e = min(vU - vExt.x, vExt.y - vU);
          o0 = vec4(1.0, 1.0 - smoothstep(0.0, 0.42, e), (vMeta.y * 16.0 + vMeta.z + 0.25) / 255.0, 1.0);
          o1 = vec4(vU, atan(vAcross.y, vAcross.x), vMeta.x, 1.0);
        }` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.mesh); this.scene.matrixWorldAutoUpdate = false;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // fill pass: paints generic furrows wherever a coarse CPU grid says "tilled" but nothing was stamped (blend keeps existing texels)
    this.fillMat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
      blendSrc: THREE.OneMinusDstAlphaFactor, blendDst: THREE.DstAlphaFactor, blendSrcAlpha: THREE.OneMinusDstAlphaFactor, blendDstAlpha: THREE.DstAlphaFactor,
      uniforms: { uState: { value: null }, uRect: { value: new THREE.Vector4() }, uMap: uniforms.uMap, uGen: { value: new THREE.Vector4() }, uAll: { value: 0 } },
      vertexShader: /* glsl */`precision highp float; in vec3 position; out vec2 vP; uniform vec4 uMap;
        void main(){ vP = (position.xy * 0.5 + 0.5) / uMap.zw + uMap.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      fragmentShader: /* glsl */`precision highp float; precision highp sampler2D; in vec2 vP; uniform sampler2D uState; uniform vec4 uRect; uniform vec4 uGen; uniform float uAll;
        layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
        void main(){
          if (uAll < 0.5) { vec2 c = (vP - uRect.xy) * uRect.zw; if (c.x < 0.0 || c.y < 0.0 || c.x >= 1.0 || c.y >= 1.0) discard;
            float s = texelFetch(uState, ivec2(c * vec2(textureSize(uState, 0))), 0).r * 255.0; if (!(abs(s - 2.0) < 0.5 || abs(s - 4.0) < 0.5)) discard; }
          vec2 ax = vec2(cos(uGen.x), sin(uGen.x));
          o0 = vec4(1.0, 0.0, (uGen.y * 16.0 + 3.25) / 255.0, 1.0);
          o1 = vec4(dot(vP, ax), uGen.x, uGen.z, 1.0);
        }` });
    this.fillMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.fillMat); this.fillMesh.frustumCulled = false; this.fillMesh.visible = false; this.scene.add(this.fillMesh);

    this.slots = new Map(); this.nSlots = 1; this.lastSlot = 1; this.time = 0; this.dirty = false; this.total = 0; this.flushes = 0; this._prevClear = new THREE.Color();
    this._setSlot(0, DEFAULT_FURROW, 0);
    this.clear();
  }
  _setSlot(i, f, asym) {
    const c = new THREE.Color(f.tint ?? DEFAULT_FURROW.tint);
    this.uniforms.uImplA.value[i].set(f.spacing ?? 0.6, f.depth ?? 0.14, f.sharp ?? 0.5, f.clod ?? 0.25);
    this.uniforms.uImplB.value[i].set(c.r, c.g, c.b, asym);
  }
  slotFor(def, side) {
    const key = def ? (def.id ?? def.name ?? 'x') + '|' + (def.reversible ? (side < 0 ? -1 : 1) : 0) : '?';
    let s = this.slots.get(key);
    if (s === undefined) {
      s = this.nSlots < MAX_IMPL ? this.nSlots++ : MAX_IMPL - 1; this.slots.set(key, s);
      const kind = def?.kind; this._setSlot(s, def?.furrow ?? DEFAULT_FURROW, kind === 'plow' ? (side < 0 ? -1 : 1) : kind === 'disc' ? 0.35 : 0);
    }
    return this.lastSlot = s;
  }
  // Queue one Stroke. `time` < -100 paints it already dry and with the crop long gone (replay / restore).
  add(st, time = this.time) {
    if (this.n >= this.capacity) this.flush(false);
    const l0 = st.l0, r0 = st.r0, l1 = st.l1, r1 = st.r1, a = st.a ?? -0.5 * Math.hypot(r0.x - l0.x, r0.z - l0.z), b = st.b ?? -a;
    const slot = this.slotFor(st.def, st.side ?? 1), seed = ((st.passId ?? 0) * 7 + 3) % 16;
    let ax0 = r0.x - l0.x, az0 = r0.z - l0.z, ax1 = r1.x - l1.x, az1 = r1.z - l1.z;
    const n0 = Math.hypot(ax0, az0) || 1, n1 = Math.hypot(ax1, az1) || 1; ax0 /= n0; az0 /= n0; ax1 /= n1; az1 /= n1;
    const B = this.buf; let o = this.n * VERTS * STRIDE;
    const put = (x, z, u, ax, az) => { B[o] = x; B[o + 1] = z; B[o + 2] = u; B[o + 3] = ax; B[o + 4] = az; B[o + 5] = a; B[o + 6] = b; B[o + 7] = time; B[o + 8] = slot; B[o + 9] = seed; o += STRIDE; };
    // do the two working lines cross (pivot inside the implement: inner tip runs backwards)? then the quad is a bow-tie: split at the pivot
    const d0x = r0.x - l0.x, d0z = r0.z - l0.z, d1x = r1.x - l1.x, d1z = r1.z - l1.z, den = d0x * d1z - d0z * d1x;
    let s = -1, t = -1;
    if (Math.abs(den) > 1e-12) { const ex = l1.x - l0.x, ez = l1.z - l0.z; s = (ex * d1z - ez * d1x) / den; t = (ex * d0z - ez * d0x) / den; }
    if (s > 0 && s < 1 && t > 0 && t < 1) {
      const px = l0.x + d0x * s, pz = l0.z + d0z * s, pu = a + (b - a) * (s + t) * 0.5, pax = (ax0 + ax1) * 0.5, paz = (az0 + az1) * 0.5;
      const e = 0.15; // overlap the two fans a little past the pivot so consecutive bow-ties leave no pinholes there
      put(l0.x, l0.z, a, ax0, az0); put(l1.x, l1.z, a, ax1, az1); put(px + pax * e, pz + paz * e, pu + e, pax, paz);
      put(r0.x, r0.z, b, ax0, az0); put(r1.x, r1.z, b, ax1, az1); put(px - pax * e, pz - paz * e, pu - e, pax, paz);
    } else {
      put(l0.x, l0.z, a, ax0, az0); put(r0.x, r0.z, b, ax0, az0); put(l1.x, l1.z, a, ax1, az1);
      put(r0.x, r0.z, b, ax0, az0); put(r1.x, r1.z, b, ax1, az1); put(l1.x, l1.z, a, ax1, az1);
    }
    this.n++; this.total++;
  }
  _render(withMips) {
    const r = this.renderer, prevRT = r.getRenderTarget(), prevAuto = r.autoClear;
    this.mask.mipmapsAutoUpdate = withMips; r.autoClear = false;
    r.setRenderTarget(this.rt); r.render(this.scene, this.cam); r.setRenderTarget(prevRT); r.autoClear = prevAuto; this.flushes++;
  }
  flush(final = true) {
    if (this.n === 0 && !(final && this.dirty)) return false;
    const floats = this.n * VERTS * STRIDE;
    this.ib.clearUpdateRanges(); if (floats > 0) { this.ib.addUpdateRange(0, floats); this.ib.needsUpdate = true; }
    this.geo.setDrawRange(0, this.n * VERTS); this.mesh.visible = this.n > 0;
    this._render(final); this.n = 0; this.dirty = !final; return true;
  }
  clear() {
    const r = this.renderer, prevRT = r.getRenderTarget(), prevA = r.getClearAlpha(); r.getClearColor(this._prevClear);
    r.setRenderTarget(this.rt); r.setClearColor(0x000000, 0); r.clear(true, false, false); r.setRenderTarget(prevRT); r.setClearColor(this._prevClear, prevA);
    this.n = 0; this.total = 0; this.dirty = true; this.flush(true);
  }
  // state: Uint8Array nx*nz of FieldSim cells (2 / 4 = tilled). Texels already stamped by real strokes are left untouched.
  fillFromGrid(state, nx, nz, minX, minZ, cell, angle = 0, time = -1000) {
    this.flush(false);
    if (!this.stateTex || this.stateTex.image.width !== nx || this.stateTex.image.height !== nz) { this.stateTex?.dispose();
      this.stateTex = new THREE.DataTexture(new Uint8Array(nx * nz), nx, nz, THREE.RedFormat, THREE.UnsignedByteType); this.stateTex.minFilter = this.stateTex.magFilter = THREE.NearestFilter; this.stateTex.unpackAlignment = 1; }
    this.stateTex.image.data.set(state); this.stateTex.needsUpdate = true;
    const u = this.fillMat.uniforms; u.uState.value = this.stateTex; u.uRect.value.set(minX, minZ, 1 / (nx * cell), 1 / (nz * cell)); u.uGen.value.set(angle, this.lastSlot, time, 0); u.uAll.value = 0;
    this._fill();
  }
  fillAll(angle = 0, time = -1000) { this.flush(false); const u = this.fillMat.uniforms; u.uGen.value.set(angle, this.lastSlot, time, 0); u.uAll.value = 1; this._fill(); }
  _fill() { this.mesh.visible = false; this.fillMesh.visible = true; this._render(true); this.fillMesh.visible = false; this.dirty = false; }
  // slow, debug only
  sample(x, z) {
    const px = Math.floor((x - this.bounds.minX) / this.bounds.sizeX * this.w), pz = Math.floor((z - this.bounds.minZ) / this.bounds.sizeZ * this.h);
    if (px < 0 || pz < 0 || px >= this.w || pz >= this.h) return null;
    const m = new Uint8Array(4), d = new Float32Array(4);
    this.renderer.readRenderTargetPixels(this.rt, px, pz, 1, 1, m, undefined, 0); this.renderer.readRenderTargetPixels(this.rt, px, pz, 1, 1, d, undefined, 1);
    return { tilled: m[0] > 127, berm: m[1] / 255, slot: m[2] >> 4, u: d[0], angle: d[1], time: d[2] };
  }
  dispose() { this.rt.dispose(); this.geo.dispose(); this.mat.dispose(); this.fillMat.dispose(); this.fillMesh.geometry.dispose(); this.stateTex?.dispose(); }
}
