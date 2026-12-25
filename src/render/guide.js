// Guide: chalk on the ground showing where the two ends of the bar are about to go.
//   tracks : two thin pale dashed lines running on from the bar ends, tapering and fading with distance. With nothing
//            pressed they show the present course, or (one sensible way to turn at an edge ahead) the turn-in itself;
//            with a turn held they show where it comes out if the key is let go now.
//   mark   : a short stroke across the outer track where that bar end will be when the turn should start
//   landing: the stretch of edge (or arc of a pole ring) the bar end is going to meet, faint until the moment, then
//            warm gold for as long as the turn lasts
// Quiet by design: gone at timelapse speed, parked, folded or raised, and while an edge or ring is simply being followed.
import * as THREE from 'three';
import { makePath, predictPath, makeCue, turnInCue, holdFor, makeRingCue, ringCue, PREDICT_TUNE } from '../sim/predict.js';
import { makeAim, aimRelease } from '../sim/drift.js';

export const GUIDE_TUNE = {
  width: 0.7, widthFar: 0.6,    // m, ribbon width at the bar and at the far end (incl. the soft dark rim)
  dash: 1.7, duty: 0.6,          // m dash period, painted fraction
  alpha: 0.95, calm: 0.0,         // track opacity when it matters / while an edge is simply being followed
  open: 0.72,                    // track opacity on a straight course with no edge in play
  cueFrom: 2.6,                  // s before the turn-in moment at which the mark and landing fade in
  lift: 3.2,                     // m pulled toward the eye in depth only, so standing crop does not swallow the line
};
const G = GUIDE_TUNE, PT = PREDICT_TUNE;
const MAXQ = 420;

const VERT = `
attribute vec2 aUv; attribute vec3 aP; uniform float uLift; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
void main(){
  vUv = aUv; vP = aP; vW = position.xz;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mv;
  // same place on screen, a little nearer in depth: reads over 0.6 m of wheat, still hidden by the tractor and towers
  vec4 near = projectionMatrix * vec4(mv.xyz * (1.0 - uLift / max(length(mv.xyz), uLift * 2.0)), 1.0);
  clip.z = near.z / near.w * clip.w;
  gl_Position = clip;
}`;
const FRAG = `
uniform float uAlpha, uDash, uDuty; varying vec2 vUv; varying vec3 vP; varying vec2 vW;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){
  float ax = abs(vUv.x), gold = vP.x;
  float grain = n2(vW * 7.0) * 0.6 + n2(vW * 19.0) * 0.4;                      // chalk is never solid
  float core = 1.0 - smoothstep(0.55, 0.74, ax + (grain - 0.5) * 0.2);
  float shell = 1.0 - smoothstep(0.84, 1.0, ax);
  float f = fract(vUv.y / uDash), dash = mix(1.0, smoothstep(0.0, 0.07, f) * (1.0 - smoothstep(uDuty - 0.07, uDuty, f)), vP.z);
  vec3 chalk = mix(vec3(1.0, 0.97, 0.88), vec3(0.92, 0.43, 0.025), gold) * (0.88 + 0.24 * grain);
  vec3 col = mix(vec3(0.05, 0.03, 0.02), chalk, core);
  float a = vP.y * dash * uAlpha * max(core * (0.78 + 0.22 * grain), shell * 0.45);
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const ease = (cur, target, dt, up, down) => cur + (target - cur) * (1 - Math.exp(-dt / (target > cur ? up : down)));
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function createGuide({ scene, quality = 'high' }) {
  const pos = new Float32Array(MAXQ * 12), uv = new Float32Array(MAXQ * 8), par = new Float32Array(MAXQ * 12), idx = new Uint16Array(MAXQ * 6);
  for (let q = 0; q < MAXQ; q++) idx.set([q * 4, q * 4 + 1, q * 4 + 2, q * 4 + 2, q * 4 + 1, q * 4 + 3], q * 6);
  const geo = new THREE.BufferGeometry();
  const aPos = new THREE.BufferAttribute(pos, 3), aUv = new THREE.BufferAttribute(uv, 2), aP = new THREE.BufferAttribute(par, 3);
  for (const a of [aPos, aUv, aP]) a.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', aPos); geo.setAttribute('aUv', aUv); geo.setAttribute('aP', aP); geo.setIndex(new THREE.BufferAttribute(idx, 1));
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uAlpha: { value: 0 }, uLift: { value: G.lift }, uDash: { value: G.dash }, uDuty: { value: G.duty } } });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = 12; mesh.visible = false; mesh.name = 'guide';
  // where the eye is (a frame late is fine): strokes lying across the view are thickened so they do not thin to a hair
  const eye = { x: 0, y: 18, z: 0, on: false };
  mesh.onBeforeRender = (r, sc, cam) => { const e = cam.matrixWorld.elements; eye.x = e[12]; eye.y = e[13]; eye.z = e[14]; eye.on = true; };
  scene.add(mesh);

  const path = makePath(quality === 'low' ? 48 : 64), cueR = makeCue(), cueL = makeCue(), ring = makeRingCue(), aim = makeAim(); let aimGold = 0;
  const N = 72, px = new Float32Array(N), pz = new Float32Array(N), pw = new Float32Array(N), pa = new Float32Array(N), ps = new Float32Array(N);
  let nq = 0, show = 0, track = 0, gold = 0, landA = 0, ringA = 0, ringGold = 0, frame = 0, okR = false, okL = false;
  const opt = { analog: false, cap: 1, hold: Infinity, wait: 0 };
  const plan = (analog, cap, hold, wait) => { opt.analog = analog; opt.cap = cap; opt.hold = hold; opt.wait = wait; return opt; };
  const land = { x: 0, z: 0, tx: 0, tz: 1, on: false }, ringAt = { x: 0, z: 0, r: 0, a0: 0, on: false };
  const Y = 0.06;

  /** ribbon through the first n scratch points: width pw, opacity pa, distance ps (for the dashes) */
  function ribbon(n, g, dash) {
    for (let i = 0; i + 1 < n && nq < MAXQ; i++) {
      if (pa[i] <= 0.004 && pa[i + 1] <= 0.004) continue;
      const o = nq * 12, u = nq * 8;
      for (let k = 0; k < 2; k++) {
        const j = i + k, a = j > 0 ? j - 1 : j, b = j + 1 < n ? j + 1 : j;
        let tx = px[b] - px[a], tz = pz[b] - pz[a]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
        let hw = pw[j] * 0.5; const v = o + k * 6, w = u + k * 4;
        if (eye.on) { // foreshortening of the stroke's width as seen from the eye, undone (up to 3x)
          const gx = px[j] - eye.x, gz = pz[j] - eye.z, g2 = gx * gx + gz * gz, d2 = g2 + eye.y * eye.y, ng = g2 > 1e-6 ? (-tz * gx + tx * gz) ** 2 / g2 : 0;
          hw /= Math.max(0.34, Math.sqrt(ng * (eye.y * eye.y / d2) + 1 - ng));
        }
        pos[v] = px[j] - tz * hw; pos[v + 1] = Y; pos[v + 2] = pz[j] + tx * hw; pos[v + 3] = px[j] + tz * hw; pos[v + 4] = Y; pos[v + 5] = pz[j] - tx * hw;
        uv[w] = -1; uv[w + 1] = ps[j]; uv[w + 2] = 1; uv[w + 3] = ps[j];
        par[v] = g; par[v + 1] = pa[j]; par[v + 2] = dash; par[v + 3] = g; par[v + 4] = pa[j]; par[v + 5] = dash;
      }
      nq++;
    }
  }
  /** would turning that way put the bar on land worth working? */
  function sensible(cue, field, half) {
    const e = cue.edge, cx = cue.landX - e.nx * half, cz = cue.landZ - e.nz * half; // bar centre once landed
    if (!field.inside(cx + cue.tx * 5, cz + cue.tz * 5)) return false;
    return field.stateAt(cx + cue.tx * 4, cz + cue.tz * 4) === 1 || field.stateAt(cx + cue.tx * 11, cz + cue.tz * 11) === 1;
  }

  function update({ dt, sim, visible, raised = false }) { // raised: also while the bar is up (it drops by itself, so its line is worth seeing early)
    const s = sim.sim || sim, v = s.vehicle, im = s.implement, as = s.assist, st = as.state, c = s._c, field = s.field;
    const rdt = Math.min(0.1, Math.max(dt, 1 / 240));
    const key = st.key, ti = st.turnIn, orbiting = st.kind === 'orbit' && st.strength > 0.5;
    const want = visible && as.mode !== 'off' && im.unfolded && (raised || im.targetLower === 1) ? sm(0.6, 2.0, v.v) : 0;
    show = ease(show, want, rdt, 0.25, 0.18);
    if (show < 0.01 && want === 0) { mesh.visible = false; track = 0; gold = 0; landA = 0; ringA = 0; ringGold = 0; land.on = false; return; }

    // ---- sideways: where both bar ends run if the brake is let go now; gold when that comes down on a line ----
    if (v.loose) {
      nq = 0; track = gold = landA = ringA = ringGold = 0; land.on = ringAt.on = false; okR = okL = false;
      aimRelease(aim, field, v, im); aimGold = ease(aimGold, aim.good && c?.hand ? 1 : 0, rdt, 0.03, 0.09); const n = Math.min(aim.n, N), len = aim.s[n - 1] || 1;
      for (let side = 0; side < 2; side++) {
        const xs = side ? aim.rx : aim.lx, zs = side ? aim.rz : aim.lz, mine = aim.side === (side ? 'R' : 'L') ? 1 : 0.35; let run = 0;
        for (let i = 0; i < n; i++) { run += i ? Math.hypot(xs[i] - xs[i - 1], zs[i] - zs[i - 1]) : 0; px[i] = xs[i]; pz[i] = zs[i]; ps[i] = run; pw[i] = G.width * (1 + 0.45 * aimGold * mine); pa[i] = show * G.alpha * (0.62 + 0.38 * aimGold) * sm(0.6, 3, aim.s[i]) * (1 - sm(len * 0.6, len, aim.s[i])); }
        ribbon(n, aimGold, 1 - aimGold * mine);
      }
      geo.setDrawRange(0, nq * 6); aPos.needsUpdate = aUv.needsUpdate = aP.needsUpdate = true; mat.uniforms.uAlpha.value = show; mesh.visible = nq > 0; return;
    }
    aimGold = 0;

    // ---- what is coming ----
    const straight = key === 0 && ti === 0 && Math.abs(v.steer) < 0.05;
    if (straight && !orbiting) {
      if ((frame & 3) === 0) { // solved at a quarter of the frame rate, counted down in between (the mark is fixed on the ground)
        const half = im.def.width * 0.5;
        okR = turnInCue(cueR, field, v, im, 1) && sensible(cueR, field, half);
        okL = turnInCue(cueL, field, v, im, -1, cueR.edge.valid ? cueR.edge : null) && sensible(cueL, field, half);
      } else { cueR.early -= rdt; cueL.early -= rdt; cueR.dist = cueR.early * v.v; cueL.dist = cueL.early * v.v; }
    } else { okR = false; okL = false; }
    frame++;
    const one = okR !== okL ? (okR ? cueR : cueL) : null;       // exactly one way to turn: show the turn itself
    const near = (q) => q.early < G.cueFrom && q.early > -0.4;
    const cueOn = (okR && near(cueR)) || (okL && near(cueL));
    const inWin = (q) => q.early <= PT.cueLead && q.early > -0.15;

    // ---- tracks ----
    if (ti === 1) predictPath(path, v, im, as._tiDir, plan(false, as._tiLam, Math.max(0, holdFor(v, im, as._tiDir, as._tiLam, as._tiYaw)), 0));
    else if (ti === 2) predictPath(path, v, im, 0, plan(false, 1, 0, 0));
    else if (key !== 0 && !orbiting) predictPath(path, v, im, key, plan(false, 1, PT.react, 0));
    else if (one && near(one)) predictPath(path, v, im, one.dir, plan(false, 1, one.hold, Math.max(0, one.early)));
    else predictPath(path, v, im, c ? c.steer : 0, plan(c ? c.analog : true, c ? c.cap : 1, Infinity, 0));

    // calm: an edge or ring is simply being followed, nothing to decide
    const following = (st.tracking && Math.abs(st.dev) < 0.35 && key === 0 && Math.abs(v.steer) < 0.04) || (orbiting && Math.abs(st.dev) < 0.6);
    const turning = key !== 0 || ti !== 0 || Math.abs(v.steer) > 0.05;
    const tTarget = cueOn || (turning && !orbiting) ? G.alpha : following ? G.calm : G.open;
    track = ease(track, tTarget, rdt, 0.18, 0.45);

    // ---- landing stretch + gold ----
    let gTarget = 0;
    const live = okR && near(cueR) && (!okL || cueR.early <= cueL.early) ? cueR : okL && near(cueL) ? cueL : null;
    if (live) { land.x = live.landX; land.z = live.landZ; land.tx = live.tx; land.tz = live.tz; land.on = true; if (inWin(live)) gTarget = 1; }
    else if (land.on && (ti !== 0 || (key !== 0 && gold > 0.3))) gTarget = 1; // through the turn that was started on it
    else if (land.on && gold < 0.03) land.on = false;
    gold = ease(gold, gTarget, rdt, 0.05, 0.4);
    landA = ease(landA, land.on && (live || gold > 0.03) ? 1 : 0, rdt, 0.2, 0.3);

    // ---- pole ring ----
    const rOn = !orbiting && ringCue(ring, field, v, im) && ring.early < G.cueFrom && ring.early > -1 && ring.off > -2.5 && ring.off < 4.5;
    if (rOn) { ringAt.x = ring.x; ringAt.z = ring.z; ringAt.r = ring.r; ringAt.a0 = Math.atan2(im.z - ring.z, im.x - ring.x); ringAt.on = true; }
    ringA = ease(ringA, rOn ? 1 : 0, rdt, 0.2, 0.35);
    ringGold = ease(ringGold, rOn && st.ring === ring.pole ? 1 : 0, rdt, 0.06, 0.35);
    if (ringA < 0.02) ringAt.on = false;

    // ---- build ----
    nq = 0;
    const ifx = -Math.sin(im.yaw), ifz = -Math.cos(im.yaw), n = path.n, len = path.s[n - 1] || 1;
    for (let side = 0; side < 2 && track > 0.01; side++) {
      const xs = side ? path.rx : path.lx, zs = side ? path.rz : path.lz;
      let m = 0, run = 0;
      for (let i = 0; i < n && m < N; i++) {
        const sd = path.s[i], seg = i ? Math.hypot(xs[i] - xs[i - 1], zs[i] - zs[i - 1]) : PT.step;
        run += i ? seg : 0;
        // never over the fresh soil behind the bar (the inner end of a tight turn runs backwards)
        const behind = (xs[i] - im.x) * ifx + (zs[i] - im.z) * ifz < -0.05;
        px[m] = xs[i]; pz[m] = zs[i]; ps[m] = run; // (dashes are spaced along the end's own path)
        pw[m] = G.width + (G.widthFar - G.width) * (sd / len);
        // ...and an end that is all but standing still (the pivot of a tight turn) draws nothing: no knot of chalk
        pa[m] = behind ? 0 : track * sm(0.6, 2.2, sd) * (1 - sm(len * 0.6, len, sd)) * sm(0.35, 0.8, seg / PT.step);
        m++;
      }
      ribbon(m, 0, 1);
    }
    // the mark: a stroke across the outer track where that end is when the turn should begin
    for (let k = 0; k < 2; k++) {
      const q = k ? cueL : cueR;
      if (!(k ? okL : okR) || !near(q) || q.dist < 0.3) continue;
      const a = show * sm(G.cueFrom, G.cueFrom - 0.8, q.early), rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw), hw = 1.7;
      px[0] = q.markX - rx * hw; pz[0] = q.markZ - rz * hw; px[1] = q.markX + rx * hw; pz[1] = q.markZ + rz * hw;
      pw[0] = pw[1] = 0.6; pa[0] = pa[1] = a; ps[0] = 0; ps[1] = 2 * hw;
      ribbon(2, inWin(q) ? 1 : 0, 0);
    }
    // the landing: the stretch of edge the outer end comes down on and runs along
    if (land.on && landA > 0.01) {
      const L = 15, m = 7;
      for (let i = 0; i < m; i++) {
        const t = i / (m - 1), d = -1.5 + t * L;
        px[i] = land.x + land.tx * d; pz[i] = land.z + land.tz * d; ps[i] = d;
        pw[i] = 0.9 - 0.35 * t; pa[i] = show * landA * (0.4 + 0.6 * gold) * sm(0, 0.12, t) * (1 - sm(0.45, 1, t));
      }
      ribbon(m, gold, 0);
    }
    if (ringAt.on && ringA > 0.01) {
      const m = 21, span = 2.5;
      for (let i = 0; i < m; i++) {
        const t = i / (m - 1), a = ringAt.a0 + (t - 0.5) * span;
        px[i] = ringAt.x + Math.cos(a) * ringAt.r; pz[i] = ringAt.z + Math.sin(a) * ringAt.r; ps[i] = t * span * ringAt.r;
        pw[i] = 0.6; pa[i] = show * ringA * (0.4 + 0.6 * ringGold) * sm(0, 0.25, t) * (1 - sm(0.75, 1, t));
      }
      ribbon(m, ringGold, 0);
    }
    geo.setDrawRange(0, nq * 6);
    aPos.needsUpdate = true; aUv.needsUpdate = true; aP.needsUpdate = true;
    mat.uniforms.uAlpha.value = show;
    mesh.visible = nq > 0;
  }

  return {
    update,
    reset() { show = 0; track = 0; gold = 0; landA = 0; ringA = 0; ringGold = 0; land.on = false; ringAt.on = false; okR = okL = false; mesh.visible = false; },
    dispose() { scene.remove(mesh); geo.dispose(); mat.dispose(); },
    get debug() { return { aim: aim.good, aimGold, show, track, gold, landA, ringA, ringGold, quads: nq, okR, okL, earlyR: cueR.early, earlyL: cueL.early }; },
  };
}
