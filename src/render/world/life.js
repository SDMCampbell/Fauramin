// Small moving details: a gull-ish flock, a tractor plodding along the back road, a car.
import * as THREE from 'three';
import { lit } from './grade.js';
import { Builder } from './builder.js';
export function createLife({ layout: L, shared }) {
  const group = new THREE.Group(); group.name = 'world-life';
  const N = 9, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -.35, 0, 0, .3, -.62, .1, -.05, -1.25, 0, .16, 0, 0, -.35, 0, 0, .3, .62, .1, -.05, 1.25, 0, .16], 3)); g.setIndex([0, 1, 2, 1, 3, 2, 4, 6, 5, 5, 6, 7]);
  g.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: N * 4 }, (_, i) => ((i * 0.6180339 + .13) % 1))), 4)); g.instanceCount = N;
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, toneMapped: false, uniforms: { uTime: shared.uTime, uC: { value: new THREE.Vector3(L.x1 * .3, 0, (L.z0 + L.z1) / 2) } }, vertexShader: `attribute vec4 aS; uniform float uTime; uniform vec3 uC; varying float vS; void main(){ float t=uTime*(.09+.02*aS.y)+aS.x*1.7+floor(aS.z*2.)*3.1, R=70.+45.*aS.y; vec2 c=vec2(cos(t),sin(t*1.0)); vec3 o=uC+vec3(c.x*R,25.+9.*aS.w+2.*sin(uTime*.5+aS.x*9.),c.y*R*1.2); vec2 f=normalize(vec2(-c.y,c.x*1.2)); float gl=smoothstep(-.2,.5,sin(uTime*.7+aS.z*20.)); float fl=sin(uTime*9.+aS.x*30.)*.6*gl+.12; vec3 p=position; p.y+=abs(p.x)*fl; p.x*=1.-.2*abs(fl); vec3 w=o+vec3(f.y*p.x+f.x*-p.z,p.y,-f.x*p.x-f.y*p.z); vS=p.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`, fragmentShader: `varying float vS; void main(){ gl_FragColor=vec4(mix(vec3(.2,.2,.27),vec3(.9,.9,.96),smoothstep(-.05,.35,vS)),1.); }` });
  const birds = new THREE.Mesh(g, m); birds.frustumCulled = false; group.add(birds);
  const b = new Builder(), K = lit('#1a1a1f'), BL = lit('#2f6fe0'), RD = lit('#c8362c'), W = lit('#eef0f6'); // tractor + trailer (faces -z)
  b.box(0, .9, -1.2, 1.2, 1.1, 2.4, BL); b.box(0, .9, .7, 1.5, 2, 1.5, K); b.box(0, 2.9, .7, 1.7, .2, 1.7, W); for (const x of [-1, 1]) { b.box(x, 0, .8, .55, 1.8, 1.8, K); b.box(x * .9, 0, -1.8, .4, 1.1, 1.1, K); } b.box(0, .9, 5.2, 2.3, 1.7, 5.4, RD); b.box(0, 0, 6.2, 2.1, .9, 1, K);
  const tg = b.build(), c = new Builder(); c.box(0, .35, 0, 1.8, .75, 4.3, W); c.box(0, 1.1, .2, 1.6, .6, 2.3, K, 0, W); for (const z of [-1.4, 1.4]) c.box(0, 0, z, 1.9, .65, .7, K); const cg = c.build(), mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const tr = new THREE.Mesh(tg, mat), car = new THREE.Mesh(cg, mat); group.add(tr, car);
  const rd = L.roads.filter((q) => q.axis === 1).sort((p, q) => p.pos - q.pos), back = rd[0], other = L.roads[L.roads.length - 1] === back ? L.roads[0] : L.roads[L.roads.length - 1];
  const drive = (o, q, s, span, lane) => { const k = ((s % (span * 2)) + span * 2) % (span * 2), f = k < span ? 1 : -1, m = (k < span ? k : span * 2 - k) - span / 2 + (Math.max(-1200, q.a) + Math.min(1200, q.b)) / 2; if (q.axis) { o.position.set(m, -.05, q.pos + lane * f); o.rotation.y = f > 0 ? -Math.PI / 2 : Math.PI / 2; } else { o.position.set(q.pos + lane * f, -.05, m); o.rotation.y = f > 0 ? Math.PI : 0; } };
  return { group, update(t) { drive(tr, back, 420 + t * 5, 700, 1.1); drive(car, other, 90 + t * 17, 1200, 1.1); }, dispose() { g.dispose(); m.dispose(); tg.dispose(); cg.dispose(); mat.dispose(); } };
}
