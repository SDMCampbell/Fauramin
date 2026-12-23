import * as THREE from 'three';
import { rng, HORIZON, ZENITH, SUN_DIR } from './grade.js';
const S = (h) => { const c = new THREE.Color(h); c.convertLinearToSRGB(); return c; };
export function createSky({ tex, quality, shared }) {
  const group = new THREE.Group(); group.name = 'world-sky';
  const dg = new THREE.SphereGeometry(1, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.56);
  // Colours are authored directly in output (sRGB) space: the dome bypasses tone mapping so the blue stays exactly as graded.
  const dm = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, toneMapped: false, uniforms: { uH: { value: S(HORIZON) }, uL: { value: S('#7fa6ea') }, uM: { value: S('#4f92e6') }, uZ: { value: S(ZENITH) }, uNoise: { value: tex.noise }, uTime: shared.uTime, uSun: { value: SUN_DIR } },
    vertexShader: `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*500.),1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }`,
    fragmentShader: /* glsl */`varying vec3 vD; uniform vec3 uH,uL,uM,uZ,uSun; uniform sampler2D uNoise; uniform float uTime;
    void main(){ vec3 d=normalize(vD); float e=max(d.y,0.); vec3 c=mix(uH,uL,smoothstep(0.,.06,e)); c=mix(c,uM,smoothstep(.035,.2,e)); c=mix(c,uZ,smoothstep(.2,.95,e));
      vec2 q=d.xz/(e+.12); vec2 w=vec2(q.x*.8+q.y*.6,-q.x*.6+q.y*.8); float t=uTime*.0006;
      float s=texture2D(uNoise,w*vec2(.05,.21)+vec2(t,.13)).g*.55+texture2D(uNoise,w*vec2(.11,.62)+vec2(t*1.7,.4)).a*.3+texture2D(uNoise,w*vec2(.34,1.7)).g*.15, k=texture2D(uNoise,q*.045+.21+t*.5).a;
      float ci=smoothstep(.5,.78,s)*smoothstep(.45,.66,k)*smoothstep(.02,.1,e); c=mix(c,vec3(.86,.89,.97),ci*.42);
      c+=vec3(1.,.93,.8)*(pow(max(dot(d,uSun),0.),900.)*1.2+pow(max(dot(d,uSun),0.),24.)*.13);
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; gl_FragColor=vec4(c,1.); }` });
  const dome = new THREE.Mesh(dg, dm); dome.frustumCulled = false; dome.renderOrder = 5; group.add(dome);
  const n = quality === 'high' ? 150 : 96, r = rng(4242), a = new Float32Array(n * 4), b = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const t = i / n, el = t < .42 ? .03 + r() * .09 : t < .86 ? .1 + r() * .24 : .4 + r() * .75, low = el < .13; const s = (low ? .022 + el * .16 : .036 + r() * .05) * (.7 + r() * .7); a.set([r() * 6.283, el, s, low ? 5 + (r() * 3 | 0) : (r() * 5 | 0)], i * 4); b.set([.78 + r() * .22, (low ? .52 : .8) + r() * .25, r() < .5 ? -1 : 1, r()], i * 4); }
  const cg = new THREE.InstancedBufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); cg.setIndex([0, 1, 2, 0, 2, 3]); cg.setAttribute('aA', new THREE.InstancedBufferAttribute(a, 4)); cg.setAttribute('aB', new THREE.InstancedBufferAttribute(b, 4)); cg.instanceCount = n;
  const cm = new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, uniforms: { uMap: { value: tex.cloud }, uTime: shared.uTime, uTop: { value: S('#f3edf6') }, uBase: { value: S('#a7a2cf') }, uHaze: { value: S('#d3b6cf') } },
    vertexShader: `attribute vec4 aA,aB; varying vec2 vU; varying vec4 vB; varying float vE; uniform float uTime; void main(){ float az=aA.x+uTime*.0011*(.7+.6*aB.w), el=aA.y; vec3 d=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el)), r=vec3(-sin(az),0.,cos(az)), u=cross(d,r); if(u.y<0.)u=-u;
      vec3 p=d+(r*position.x*aB.z+u*position.y*.625*aB.y)*aA.z; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*(p*500.),1.); gl_Position=q; gl_Position.z=q.w*.999998; vec2 c=vec2(mod(aA.w,4.),floor(aA.w/4.)); vU=(c+position.xy*.5+.5)*vec2(.25,.5); vB=aB; vE=el; }`,
    fragmentShader: `uniform sampler2D uMap; uniform vec3 uTop,uBase,uHaze; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ vec4 t=texture2D(uMap,vU); vec3 c=mix(uBase,uTop,smoothstep(.12,.72,t.r)); float h=1.-smoothstep(.03,.17,vE); c=mix(c,uHaze,h*.55); gl_FragColor=vec4(c,t.a*vB.x*(1.-.25*h)); }` });
  const clouds = new THREE.Mesh(cg, cm); clouds.frustumCulled = false; clouds.renderOrder = -5; group.add(clouds);
  return { group, dispose() { dg.dispose(); dm.dispose(); cg.dispose(); cm.dispose(); } };
}
