// Vertex-driven PBR: one MeshStandardMaterial covers paint, rubber, steel and lamps, so a whole machine is a single draw.
// Reflections come from a tiny analytic sky/ground function: no textures, no PMREM pass.
import * as THREE from 'three';
const VERT_PARS = `
attribute vec4 aSurf; varying vec4 vSurf; varying vec3 vLp; varying float vWy;
`;
const VERT = `
vSurf = vec4(aSurf.xyz / 255.0, aSurf.w); vLp = position; vWy = (modelMatrix * vec4(transformed, 1.0)).y;
`;
const NOISE = `
varying vec4 vSurf; varying vec3 vLp; varying float vWy;
float fH(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(fH(i),fH(i+vec3(1,0,0)),f.x),mix(fH(i+vec3(0,1,0)),fH(i+vec3(1,1,0)),f.x),f.y),mix(mix(fH(i+vec3(0,0,1)),fH(i+vec3(1,0,1)),f.x),mix(fH(i+vec3(0,1,1)),fH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`;
const ENV = `
vec3 fEnv(vec3 d, float r){
  float s = mix(0.035, 0.75, r);
  vec3 sky = mix(vec3(1.02, 1.05, 1.08), vec3(0.24, 0.46, 0.92), smoothstep(0.02, 0.75 + r * 0.3, d.y));
  vec3 gnd = mix(vec3(0.36, 0.25, 0.14), vec3(0.16, 0.11, 0.07), smoothstep(0.0, -0.8, d.y));
  vec3 c = mix(gnd, sky, smoothstep(-s, s, d.y));
  c *= 1.0 - 0.45 * (1.0 - r) * smoothstep(0.13, 0.03, abs(d.y - 0.04));
  return c * 0.85;
}
vec3 fBrdf(vec3 f0, float r, float nv){ vec4 c = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(c.x*c.x, exp2(-9.28*nv))*c.x + c.y; vec2 ab = vec2(-1.04, 1.04)*a + c.zw; return f0*ab.x + ab.y; }
`;
export function makeMachineMaterial(lamps) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 1, metalness: 1 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uLamps = { value: lamps };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + VERT_PARS).replace('#include <fog_vertex>', '#include <fog_vertex>' + VERT);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uLamps;' + NOISE + ENV)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float fn1 = fN(vLp * 5.5), fn2 = fN(vLp * 23.0);
        float fDirt = vSurf.z * (smoothstep(1.9, 0.1, vWy) * 0.62 + 0.06) * smoothstep(0.22, 0.95, fn1 * 0.65 + fn2 * 0.45 + smoothstep(0.7, 0.0, vWy) * 0.22);
        diffuseColor.rgb *= 0.95 + 0.1 * fn2;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.185, 0.115, 0.066), fDirt);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(clamp(vSurf.x + (fn2 - 0.5) * 0.08, 0.05, 1.0), 0.95, fDirt);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurf.y * (1.0 - fDirt);')
      .replace('#include <emissivemap_fragment>', `
        if (vSurf.w > 0.5) { float fl = vSurf.w < 1.5 ? uLamps.x : vSurf.w < 2.5 ? uLamps.y : vSurf.w < 3.5 ? uLamps.z : uLamps.w; totalEmissiveRadiance += diffuseColor.rgb * fl; }`)
      .replace('#include <opaque_fragment>', `
        #ifndef USE_ENVMAP
        { vec3 fV = normalize(vViewPosition); float fnv = saturate(dot(normal, fV)); vec3 fR = inverseTransformDirection(reflect(-fV, normal), viewMatrix);
          float fr = clamp(material.roughness, 0.05, 1.0); vec3 f0 = mix(vec3(0.045), diffuseColor.rgb, metalnessFactor);
          outgoingLight += fEnv(normalize(fR), fr) * fBrdf(f0, fr, fnv) * smoothstep(-0.2, 0.9, vWy + 0.25); }
        #endif
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'fauramin-machine-1';
  return m;
}
export function makeGlassMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.5, depthWrite: false });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + VERT_PARS).replace('#include <fog_vertex>', '#include <fog_vertex>' + VERT);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + NOISE + ENV).replace('#include <opaque_fragment>', `
      { vec3 fV = normalize(vViewPosition); float fnv = saturate(abs(dot(normal, fV))); vec3 fR = normalize(inverseTransformDirection(reflect(-fV, normal), viewMatrix));
        float F = 0.05 + 0.95 * pow(1.0 - fnv, 5.0); float a0 = diffuseColor.a, a1 = clamp(a0 + F, 0.0, 1.0);
        outgoingLight = (outgoingLight * a0 + fEnv(fR, 0.05) * (F + 0.03)) / a1; diffuseColor.a = a1; }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'fauramin-glass-1';
  return m;
}
