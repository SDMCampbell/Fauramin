// Land-use layout (BSP of parcels + roads) and the single ground mesh that shades all of it.
import * as THREE from 'three';
import { lit, rng } from './grade.js';
export const T = { grass: 0, wheat: 1, ripe: 2, orange: 3, soil: 4, village: 5, green: 6, stubble: 7, wood: 8 };
export const R = 1536; const MAP = 1024;
const PAL = [ // [low, high] on-screen colours of sunlit ground
  ['#45662c', '#83a148'], ['#976638', '#d3a963'], ['#8a5019', '#d2943a'], ['#9a4f2d', '#de9060'], ['#231a18', '#4b3a33'],
  ['#6a8042', '#a9a486'], ['#4f7a2a', '#93bd4e'], ['#a98a55', '#dcc48e'], ['#2c4f22', '#56803a']];

export function polyDist(poly, x, z) { // + outside
  let d = 1e12, s = 1; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const ex = poly[j][0] - poly[i][0], ez = poly[j][1] - poly[i][1], wx = x - poly[i][0], wz = z - poly[i][1], k = Math.max(0, Math.min(1, (wx * ex + wz * ez) / (ex * ex + ez * ez))), bx = wx - ex * k, bz = wz - ez * k;
    d = Math.min(d, bx * bx + bz * bz); const c0 = z >= poly[i][1], c1 = z < poly[j][1], c2 = ex * wz > ez * wx; if ((c0 && c1 && c2) || (!c0 && !c1 && !c2)) s = -s;
  } return s * Math.sqrt(d);
}
export function createLayout(def) {
  const poly = def.polygon, xs = poly.map((p) => p[0]), zs = poly.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const sc = def.scenery, nb = sc.neighbours, r = rng([...def.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)), leaves = [], cx = (x0 + x1) / 2, H = 9;
  const clip = (P, nx, nz, d, s) => { const o = []; for (let i = 0; i < P.length; i++) { const A = P[i], B = P[(i + 1) % P.length], a = (A[0] * nx + A[1] * nz - d) * s, b = (B[0] * nx + B[1] * nz - d) * s; if (a <= 0) o.push(A); if (a * b < 0) { const k = a / (a - b); o.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]); } } return o; };
  const leaf = (type) => (P) => { const l = { type: T[type] ?? 0, tint: r(), ang: r(), poly: P }; leaves.push(l); return { leaf: l }; };
  const cut = (nx, nz, d, A, B, hid = false) => (P) => { const a = clip(P, nx, nz, d, 1), b = clip(P, nx, nz, d, -1); return { nx, nz, d, hid, a: A(a), b: B(b) }; };
  const cx_ = (pos, A, B, h) => cut(1, 0, pos, A, B, h), cz_ = (pos, A, B, h) => cut(0, 1, pos, A, B, h);
  const WILD = ['wheat', 'wheat', 'ripe', 'orange', 'soil', 'soil', 'grass', 'green', 'stubble', 'wheat', 'wood'];
  const wild = (first) => (P) => { // recursive patchwork
    let ax = 1e9, bx = -1e9, az = 1e9, bz = -1e9, mx = 0, mz = 0; for (const [x, z] of P) { ax = Math.min(ax, x); bx = Math.max(bx, x); az = Math.min(az, z); bz = Math.max(bz, z); mx += x; mz += z; }
    if (P.length < 3) return leaf('grass')(P); mx /= P.length; mz /= P.length; const w = bx - ax, h = bz - az, far = Math.hypot(mx, mz), lim = 150 + far * 0.22 + r() * 130;
    if (Math.max(w, h) < lim) return leaf(first ?? WILD[(r() * WILD.length) | 0])(P);
    const g = (r() - 0.5) * 0.34, c = Math.cos(g), s = Math.sin(g), k = 0.36 + r() * 0.28; let nx, nz, d; if (w > h) { nx = c; nz = s; d = (ax + w * k) * c + mz * s; } else { nx = -s; nz = c; d = -mx * s + (az + h * k) * c; }
    return cut(nx, nz, d, wild(), wild())(P);
  };
  const roads = []; let root; const road = (axis, pos, a, b, w) => roads.push({ axis, pos, a, b, w });
  const N = nb.north, S = nb.south;
  const north = cx_(x1 + 130, cz_(z0 - 215, wild(), leaf(N)), wild()), eastMid = cx_(x1 + 185, leaf(nb.east), wild());
  if (sc.trackSide === 'west') {
    const tx = x0 - 3, jz = z1 + H + 6; road(0, tx, -R, R, 2); road(1, jz, -R, tx, 2.7); road(1, z0 - 232, -R, R, 2.6); road(1, z1 + 190, tx, R, 2.4);
    root = cx_(tx, cz_(z0 - 62, cz_(z0 - 150, wild(), cx_(tx - 90, leaf('grass'), leaf('wood'))), cz_(jz, cx_(x0 - 290, wild(), leaf(nb.west)), cx_(tx - 170, wild(), cz_(z1 + 190, leaf(S === 'grass' ? 'wheat' : 'soil'), wild())))),
      cz_(z0 - 2.4, north, cz_(z1 + H - 1.5, eastMid, cz_(z1 + 190, cx_(x1 + 70, leaf(S), wild()), cx_(x1 + 160, leaf('soil'), wild())))));
  } else {
    const tz = z1 + H + 3; road(1, tz, -R, R, 2); road(0, x0 - 16, tz, R, 2.5); road(0, x1 + 200, -R, R, 2.4); road(1, z0 - 240, -R, R, 2.6);
    root = cz_(tz, cz_(z0 - 2.4, cx_(x0 - 40, wild(), north), cz_(z1 + 2, cx_(cx, cx_(x0 - 210, wild(), leaf(nb.west)), cx_(x1 + 200, leaf(nb.east), wild()), true), leaf('grass'))),
      cx_(x0 - 16, cx_(x0 - 220, wild(), leaf('ripe')), cz_(tz + 180, cx_(x1 + 90, leaf(S), leaf('soil')), wild())));
  }
  const tree = root([[-R, -R], [R, -R], [R, R], [-R, R]]);
  const find = (x, z) => { let n = tree, d = 1e9; while (!n.leaf) { const e = n.nx * x + n.nz * z - n.d; if (!n.hid) d = Math.min(d, Math.abs(e)); n = e < 0 ? n.a : n.b; } find.d = d; return n.leaf; };
  const roadDist = (x, z) => { let d = 1e9; for (const q of roads) { const l = q.axis ? z : x, m = q.axis ? x : z, al = Math.max(q.a - m, m - q.b, 0); d = Math.min(d, Math.hypot(l - q.pos, al) - q.w); } return d; };
  return { def, poly, x0, x1, z0, z1, headZ: z1, H, leaves, roads, find, roadDist, dist: (x, z) => polyDist(poly, x, z) };
}

export const LAND_GLSL = (L) => /* glsl */`
#define NP ${L.poly.length}
#define NR ${L.roads.length}
uniform sampler2D uLandA, uLandD, uNoise; uniform vec2 uPoly[NP]; uniform vec4 uRoad[NR]; uniform float uRoadW[NR]; uniform vec4 uHead; uniform vec3 uLo[9], uHi[9]; uniform float uTime;
float polyD(vec2 p){ float d=1e12,s=1.; for(int i=0;i<NP;i++){ int j=i==0?NP-1:i-1; vec2 e=uPoly[j]-uPoly[i],w=p-uPoly[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=uPoly[i].y,p.y<uPoly[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
float roadD(vec2 p){ float d=1e4; for(int i=0;i<NR;i++){ vec4 r=uRoad[i]; vec2 q=r.x<.5?p:p.yx; float al=max(max(r.z-q.y,q.y-r.w),0.),e=length(vec2(q.x-r.y,al))-uRoadW[i],k=9.,h=max(k-abs(d-e),0.)/k; d=min(d,e)-h*h*k*.25; } return d; }
vec2 landUV(vec2 p){ return p/${(2 * R).toFixed(1)}+.5; }
`;
const FRAG = /* glsl */`
varying vec3 vW; float gH = 0.;
uniform vec3 uDirt, uDirtLo, uVerge, uVergeLo; uniform float uTuft; uniform vec3 uTuftC;
vec3 groundColor(vec2 p, float dist){
  vec4 a = texture2D(uNoise, p*.0427), b = texture2D(uNoise, mat2(.8,-.6,.6,.8)*p*.0157+.37), m = texture2D(uNoise, p*.0031);
  float dp = polyD(p), dr = roadD(p); vec4 la = texture2D(uLandA, landUV(p)); int t = int(la.r*255.+.5);
  float dq = texture2D(uLandD, landUV(p)).r*25.5, ed = (b.g-.5)*1.5+(a.g-.5)*1.1, px = max(fwidth(p.x)+fwidth(p.y),.02), pr = clamp(fwidth(dr),.03,3.), pq = clamp(fwidth(dq),.03,3.), pp = clamp(fwidth(dp),.03,3.);
  if(max(abs(p.x),abs(p.y))>${(R - 8).toFixed(1)}) { t=0; dq=20.; }
  // parcel surface
  float h = a.r*.62+b.r*.38; h = mix(h, .5+(h-.5)*1.25, .6); float relief=0.; vec3 c;
  float th = la.b*3.14159; vec2 rd = t==1||t==2||t==3 ? (la.b<.5?vec2(1.,0.):vec2(0.,1.)) : vec2(cos(th),sin(th)); float row = dot(p,rd);
  if(t==4){ float f=1.-smoothstep(.12,.5,px*.8), w=abs(fract(row/.8)-.5)*2.; h=mix(.5,w,f*.8)*.75+(a.b-.5)*.5+(m.g-.5)*.5+.08; relief=w*.13*f+a.b*.07; }
  else if(t==5){ h=smoothstep(.40,.60,b.a+(a.g-.5)*.35)*.8+a.b*.25; relief=a.b*.04; }
  else if(t==0||t==8){ h=h*.42+(b.g-.5)*.7+.29+(m.a-.5)*.5; relief=a.r*.16; }
  else { float w=.5+.5*sin(row*7.85), f=1.-smoothstep(.25,.7,px); h=mix(h,h*(.72+.5*w),.55*f); h=(h-.5)*1.25+.5+(m.g-.5)*.34+(b.a-.5)*.22; relief=a.r*.34+w*.1*f; }
  c = mix(uLo[t], uHi[t], clamp(h,0.,1.15)); c *= .9+.2*la.g; c = mix(c, c*vec3(1.06,.97,.9), (m.a-.5)*1.2);
  if(t!=5 && t!=8) c *= 1. + .1*smoothstep(40.,300.,dist);
  if(uTuft>0. && t!=4 && t!=5) c *= 1.-.4*uTuft*(1.-smoothstep(.26,.46,length(p-uTuftC.xy)/uTuftC.z));
  // grass verges
  vec3 g = mix(uLo[0], uHi[0], clamp(a.r*.55+(b.g-.5)*.9+.28,0.,1.1)), v = mix(uVergeLo, uVerge, clamp(a.b*.8+(a.g-.5)*.9+.1,0.,1.1));
  float gr = 1.-smoothstep(1.55-pq,1.55+pq, dq+ed*.7); gr = max(gr, 1.-smoothstep(1.7-pp,1.7+pp, dp+ed*.5));
  if(p.y>uHead.x-.5 && p.x>uHead.z) gr = max(gr, 1.-smoothstep(uHead.y-pp,uHead.y+pp, dp+ed));
  float rv = 1.-smoothstep(.95-pr,.95+pr, dr+ed*.75); c = mix(c, g, max(gr,rv)); c = mix(c, v, rv*(.35+.65*smoothstep(1.1,.2,dr+ed*.5))*(.55+.45*smoothstep(.35,.65,b.g)));
  relief = mix(relief, a.r*.13, max(gr,rv));
  // dirt track
  float cd = abs(dr + 2.), rut = exp(-pow((cd-.9)/.3,2.)), rd2 = 1.-smoothstep(-.12-pr,.12+pr, dr+ed*.28);
  vec3 dirt = mix(uDirtLo, uDirt, clamp(.52+(b.g-.5)*1.1+(a.g-.5)*.8+(a.b-.5)*.6+(m.g-.5)*.5-rut*.26+.16*smoothstep(.5,0.,cd),0.,1.2)); dirt = mix(dirt, dirt*vec3(1.05,.95,.96), smoothstep(.45,.7,b.a));
  vec4 f1 = texture2D(uNoise, mat2(.6,.8,-.8,.6)*p*.17), f2 = texture2D(uNoise, p*.43+.2); float nearK = 1.-smoothstep(18.,70.,dist); dirt *= .9+.2*b.r; dirt *= 1.+nearK*((f1.g-.5)*.55+(f2.b-.5)*.4); dirt = mix(dirt, uDirt*1.12, nearK*smoothstep(.72,.8,f2.r)*.6);
  dirt = mix(dirt, v*.9, .75*smoothstep(.58,.7,b.g+(a.b-.5)*.4)*(1.-smoothstep(.12,.42,cd))); dirt *= 1.-.3*smoothstep(.74,.9,texture2D(uNoise,p*.13).r)*(1.-smoothstep(25.,90.,dist)); c = mix(c, dirt, rd2); relief = mix(relief, f1.g*.07*nearK+f2.r*.03*nearK-rut*.08, rd2);
  // drifting cloud shade, only on far land (never on the field or its rim)
  vec2 cp = p*.0011+vec2(uTime*.0016,uTime*.0007); float cs = smoothstep(.56,.74,texture2D(uNoise,cp).a)*smoothstep(90.,260.,dp); c *= 1.-.42*cs;
  gH = relief*(1.-smoothstep(60.,190.,dist)); return c;
}
`;
export function createLand({ layout: L, tex, quality, shared }) {
  const A = new Uint8Array(MAP * MAP * 4), D = new Uint8Array(MAP * MAP), s = 2 * R / MAP;
  for (let j = 0; j < MAP; j++) for (let i = 0; i < MAP; i++) { const x = (i + .5) * s - R, z = (j + .5) * s - R, l = L.find(x, z), k = j * MAP + i; A[k * 4] = l.type; A[k * 4 + 1] = l.tint * 255; A[k * 4 + 2] = l.ang * 255; A[k * 4 + 3] = 255; D[k] = Math.min(255, L.find.d * 10); }
  const ta = new THREE.DataTexture(A, MAP, MAP), td = new THREE.DataTexture(D, MAP, MAP, THREE.RedFormat); ta.needsUpdate = td.needsUpdate = true; td.minFilter = td.magFilter = THREE.LinearFilter; ta.minFilter = ta.magFilter = THREE.NearestFilter;
  const uniforms = { uLandA: { value: ta }, uLandD: { value: td }, uNoise: { value: tex.noise }, uPoly: { value: L.poly.map((p) => new THREE.Vector2(...p)) }, uRoad: { value: L.roads.map((q) => new THREE.Vector4(q.axis, q.pos, q.a, q.b)) }, uRoadW: { value: L.roads.map((q) => q.w) },
    uHead: { value: new THREE.Vector4(L.headZ, L.H, L.x0 - 1.5, 0) }, uLo: { value: PAL.map((p) => lit(p[0])) }, uHi: { value: PAL.map((p) => lit(p[1])) }, uTime: shared.uTime,
    uDirt: { value: lit('#d2b6ae') }, uDirtLo: { value: lit('#9b7f78') }, uVerge: { value: lit('#b4b47c') }, uVergeLo: { value: lit('#5f7d3c') }, uTuft: { value: quality === 'high' ? 1 : .6 }, uTuftC: shared.uTuftC, uGain: { value: .93 } };
  // near square with a hole for the field, plus an outer frame
  const V2 = (x, z) => new THREE.Vector2(x, z), I = 420, O = 3400, pos = [], idx = [], y = -0.06;
  const inset = L.poly.map((p, i) => { const n = L.poly.length, a = L.poly[(i + n - 1) % n], b = L.poly[(i + 1) % n], ux = a[0] - p[0], uz = a[1] - p[1], vx = b[0] - p[0], vz = b[1] - p[1], ul = Math.hypot(ux, uz), vl = Math.hypot(vx, vz); return V2(p[0] + (ux / ul + vx / vl) * .3, p[1] + (uz / ul + vz / vl) * .3); });
  const add = (contour, hole) => { const base = pos.length / 3; const f = THREE.ShapeUtils.triangulateShape(contour, [hole]); for (const q of [...contour, ...hole]) pos.push(q.x, y, q.y); const P = [...contour, ...hole]; for (const [a, b, c] of f) { const ar = (P[b].x - P[a].x) * (P[c].y - P[a].y) - (P[b].y - P[a].y) * (P[c].x - P[a].x); ar > 0 ? idx.push(base + a, base + c, base + b) : idx.push(base + a, base + b, base + c); } };
  const sq = (h) => [V2(-h, -h), V2(h, -h), V2(h, h), V2(-h, h)]; const cw = THREE.ShapeUtils.isClockWise(inset) ? inset : inset.slice().reverse(); add(sq(I), cw); add(sq(O), sq(I).reverse());
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); geo.setIndex(idx);
  const mat = new THREE.MeshLambertMaterial(); mat.userData.u = uniforms;
  mat.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + LAND_GLSL(L) + FRAG).replace('#include <color_fragment>', 'diffuseColor.rgb = groundColor(vW.xz, length(vViewPosition));')
      .replace('#include <normal_fragment_maps>', `{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gd=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(dt)*normal-gd); }`); };
  mat.customProgramCacheKey = () => 'land' + L.poly.length + '_' + L.roads.length;
  const mesh = new THREE.Mesh(geo, mat); mesh.receiveShadow = true; mesh.name = 'world-ground'; mesh.renderOrder = 2; // after near opaque things: early-z saves its shading
  return { mesh, uniforms, dispose() { geo.dispose(); mat.dispose(); ta.dispose(); td.dispose(); } };
}

/** Wrap-around instanced crop/grass clumps that follow the camera. */
export function createTufts({ layout: L, tex, quality, shared, land }) {
  const hi = quality === 'high', N = hi ? 106000 : 23000, W = hi ? 104 : 88;
  const g = new THREE.BufferGeometry(), P = [], U = [], ix = []; for (let k = 0; k < 2; k++) { const c = k ? 0 : 1, s = k ? 1 : 0, b = k * 4; for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { P.push(x * c, y, x * s); U.push(x * .5 + .5, y); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x * 1.2, .72 + x * .2 + z * .14, z * 1.2); U.push(x * .5 + .5, z * .5 + 1.5); } ix.push(8, 10, 9, 8, 11, 10); // tilted crown: reads as a full clump from above
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(ix); 
  shared.uTuftC.value.z = W;
  const mk = () => {
  const mat = new THREE.MeshLambertMaterial({ map: tex.tuft, alphaTest: 0.4, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, land.uniforms, mat.userData.tiles);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + LAND_GLSL(L) + /* glsl */`
      uniform float uTiles[196]; uniform vec4 uTileP; uniform vec3 uTuftLod; uniform float uGain, uTuft;
      float tRnd(uint i){ i=i*747796405u+2891336453u; i=((i>>((i>>28u)+4u))^i)*277803737u; i^=i>>22u; return float(i>>8u)*(1./16777216.); } uniform vec3 uTuftC, uVerge, uVergeLo; varying vec3 vC;`)
      .replace('#include <uv_vertex>', /* glsl */`#include <uv_vertex>
      /* no per-instance buffers: instance = (slot, local). uTiles gives the slot's tile, the rest is hashed, so any set of tiles is ONE draw.
         uTileP = instances kept in a far tile, instances per tile, tiles per side, number of near slots (near tiles first, all instances; then far tiles). local/perTile is the LOD rank (far draws only the first KEEP share). */
      int tKeep=int(uTileP.x), tPer=int(uTileP.y), tT=int(uTileP.z), tNear=int(uTileP.w), tSlot, tLoc; if(gl_InstanceID<tNear*tPer){ tSlot=gl_InstanceID/tPer; tLoc=gl_InstanceID-tSlot*tPer; } else { int q=gl_InstanceID-tNear*tPer; tSlot=tNear+q/tKeep; tLoc=q-(q/tKeep)*tKeep; } int tTile=int(uTiles[tSlot]+.5); uint tK=uint(tTile*tPer+tLoc)*4u;
      vec4 aO=vec4((vec2(float(tTile-(tTile/tT)*tT),float(tTile/tT))+vec2(tRnd(tK),tRnd(tK+1u)))/float(tT), tRnd(tK+2u), tRnd(tK+3u)); float aR=(float(tLoc)+.5)/float(tPer);
      vec2 tp = uTuftC.z*(aO.xy+floor(uTuftC.xy/uTuftC.z-aO.xy+.5)); vec2 e2=abs(tp-uTuftC.xy)/uTuftC.z; float fd=1.-smoothstep(.0,.05,length(e2)-.27-.18*fract(aO.w*7.31));
      vec4 la=texture2D(uLandA,landUV(tp)); int t=int(la.r*255.+.5); float dq=texture2D(uLandD,landUV(tp)).r*25.5, dp=polyD(tp), dr=roadD(tp);
      vec4 nn=texture2D(uNoise,tp*.0427), nb=texture2D(uNoise,mat2(.8,-.6,.6,.8)*tp*.0157+.37); float ed=(nb.g-.5)*1.5+(nn.g-.5)*1.1;
      bool verge = dq+ed*.7<1.5 || dp+ed*.5<1.7 || dr+ed*.75<.95 || (tp.y>uHead.x-.5&&tp.x>uHead.z&&dp+ed<uHead.y); bool crop=!verge&&(t==1||t==2||t==3||t==6||t==7);
      float sz=0.,ht=0.; float k=aO.w; vec3 lo,hi;
      if(crop){ sz=.15+.11*k; ht=(t==7?.3:.55)+.42*aO.z*k; lo=uLo[t]*.5; hi=uHi[t]*(1.05+.3*(nb.g-.5)); hi=mix(hi,hi*vec3(1.07,.95,.85),nb.a)*(.9+.2*la.g); }
      else { sz=.13+.2*k*k; ht=.12+.5*k*k*nn.g*1.6; lo=uLo[0]*.8; hi=mix(uHi[0],uVerge,dr<1.6?step(.6,aO.z)*.9:step(.86,aO.z)*.7); if(!verge&&t!=0&&t!=8) sz=0.; if(aO.z<.25) sz=0.; }
      if(dp<.15||dr+ed*.28<.1) sz=0.; { float lf=smoothstep(uTuftLod.x,uTuftLod.y,distance(cameraPosition,vec3(tp.x,0.,tp.y))); float kk=aR>uTuftLod.z?1.-lf:1.+.45*lf; sz*=kk; ht*=min(kk,1.); } sz*=fd*${hi ? '1.06' : '1.75'}; ht*=fd; if(sz<=0.) ht=0.; /* suppressed tufts collapse to ONE point: zero-width slivers used to leak sparkle pixels over the soil */
      float top=step(1.5,abs(position.x)+abs(position.z)); vMapUv = vec2(uv.x*.5+(crop?0.:.5), top>.5?(uv.y*.492+.004):(uv.y*.49+.005)); if(aO.z>.5) vMapUv.x=(crop?.5:1.5)-vMapUv.x; vC=mix(lo,hi,top>.5?.92:smoothstep(.1,.95,uv.y))*(crop?uGain*(.56+.5*nn.r+.36*fract(aO.w*13.7)):.75+.4*k);
      /* toward the rim of the tuft disc the clumps take the colour of the ground they stand on, so the 3D zone melts into the flat shading (no ring) */
      if(crop){ float rim=smoothstep(.2,.46,length(e2)); vec3 gm=mix(uLo[t],uHi[t],.56)*(.9+.2*la.g)*(1.-.4*uTuft*(1.-smoothstep(.26,.46,length(e2)))); vC=mix(vC,gm*1.04,rim*.85); }`)
      .replace('#include <begin_vertex>', /* glsl */`float an=aO.z*6.283, cc=cos(an), ss=sin(an); float sw=(sin(uTime*1.6+tp.x*.22+tp.y*.16)+.5*sin(uTime*2.7+tp.x*.7))*.05*min(uv.y,1.)*ht;
      vec3 transformed=vec3(tp.x+(position.x*cc-position.z*ss)*sz+sw, position.y*ht-.08, tp.y+(position.x*ss+position.z*cc)*sz+sw*.6);`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC;').replace('#include <map_fragment>', `vec4 tx=texture2D(map,vMapUv); diffuseColor=vec4(vC*(.12+tx.r*1.25), tx.a*(1.+max(0.,log2(max(length(dFdx(vMapUv*vec2(512.))),length(dFdy(vMapUv*vec2(512.)))))) *(vMapUv.x<.5&&vMapUv.y>.5?.13:.3)));`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;'); };
  mat.customProgramCacheKey = () => 'tufts2' + quality + L.poly.length + '_' + L.roads.length;
  return mat; }; const mat = mk();
  // The wrapping square is cut into TxT tiles (one instanced draw each) so that tiles outside the view, outside the tuft disc, or wholly inside
  // the field (where every tuft is suppressed anyway) are never submitted. Inside a tile instances are sorted by a random rank aR: beyond
  // uTuftLod.y only the first KEEP fraction is drawn; the rest have already shrunk to nothing there (continuous, no pop).
  const TT = hi ? 11 : 8, KEEP = 0.45, lod = hi ? [24, 40] : [20, 32]; land.uniforms.uTuftLod = { value: new THREE.Vector3(lod[0], lod[1], KEEP) };
  const per = Math.floor(N / (TT * TT)), keep = Math.floor(per * KEEP); land.uniforms.uTuftLod.value.z = keep / per; // exactly the drawn share, so the shader's survivors are the instances a far tile draws
  // ONE draw: near tiles (all instances) first, then far tiles (first KEEP share of each)
  const ids = new Float32Array(196), farIds = new Float32Array(196), tileP = { value: new THREE.Vector4(keep, per, TT, 0) }, tg = new THREE.InstancedBufferGeometry(); for (const n of ['position', 'normal', 'uv']) tg.setAttribute(n, g.attributes[n]); tg.setIndex(g.index); tg.instanceCount = 0;
  mat.userData.tiles = { uTiles: { value: ids }, uTileP: tileP }; const mesh = new THREE.Mesh(tg, mat); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; mesh.visible = false; mesh.name = 'world-tufts';
  const tiles = []; for (let t = 0; t < TT * TT; t++) tiles.push({ id: t, x0: (t % TT) / TT * W, y0: Math.floor(t / TT) / TT * W });
  const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), sph = new THREE.Sphere(), cp = new THREE.Vector3(), wrap = (v) => v - W * Math.floor(v / W + .5), E = W / TT, Rd = W * .5, state = { tris: 0, tiles: 0, noCull: false };
  const fb = [Math.min(...L.poly.map((q) => q[0])), Math.min(...L.poly.map((q) => q[1])), Math.max(...L.poly.map((q) => q[0])), Math.max(...L.poly.map((q) => q[1]))];
  const vertIn = (x0, x1, z0, z1) => { for (let i = 0; i < L.poly.length; i++) { const q = L.poly[i]; if (q[0] > x0 && q[0] < x1 && q[1] > z0 && q[1] < z1) return true; } return false; };
  const poly = L.poly, inside = (x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
  function update(camera) {
    camera.updateMatrixWorld(); pm.copy(camera.matrixWorld).invert().premultiply(camera.projectionMatrix); fr.setFromProjectionMatrix(pm); camera.getWorldPosition(cp);
    const cx = shared.uTuftC.value.x, cz = shared.uTuftC.value.y; let nNear = 0, nFar = 0;
    for (const tl of tiles) { const lx = wrap(tl.x0 - cx), lz = wrap(tl.y0 - cz); let show = false, near = 1e9;
      for (let px = 0; px < 2; px++) for (let pz = 0; pz < 2; pz++) { // a tile across the wrap seam sits in up to four places
        const ax = Math.max(lx - px * W, -Rd), bx = Math.min(lx - px * W + E, Rd), az = Math.max(lz - pz * W, -Rd), bz = Math.min(lz - pz * W + E, Rd); if (bx <= ax || bz <= az) continue;
        const nx = Math.max(ax, Math.min(0, bx)), nz = Math.max(az, Math.min(0, bz)); if (nx * nx + nz * nz > Rd * Rd) continue;                    // beyond the tuft disc
        const x0 = cx + ax, x1 = cx + bx, z0 = cz + az, z1 = cz + bz, m = .8;
        sph.center.set((x0 + x1) / 2, .4, (z0 + z1) / 2); sph.radius = Math.hypot(x1 - x0, z1 - z0) / 2 + 1.8; if (!fr.intersectsSphere(sph)) continue;                 // cheap test first
        if (x0 - m > fb[0] && x1 + m < fb[2] && z0 - m > fb[1] && z1 + m < fb[3] && inside(x0 - m, z0 - m) && inside(x1 + m, z0 - m) && inside(x1 + m, z1 + m) && inside(x0 - m, z1 + m) && !vertIn(x0 - m, x1 + m, z0 - m, z1 + m)) continue; // all inside the field
        show = true; near = Math.min(near, sph.center.distanceTo(cp) - sph.radius); }
      if (state.noCull) { show = true; near = 0; } // debug: submit everything
      if (show) { if (near > lod[1]) farIds[nFar++] = tl.id; else ids[nNear++] = tl.id; } }
    for (let k = 0; k < nFar; k++) ids[nNear + k] = farIds[k];
    tileP.value.w = nNear; tg.instanceCount = nNear * per + nFar * keep; mesh.visible = tg.instanceCount > 0; state.tris = tg.instanceCount * 6; state.tiles = nNear + nFar;
  }
  return { mesh, state, update, dispose() { tg.dispose(); g.dispose(); mat.dispose(); } };
}
