// Prediction: where will the two ends of the working line go?
// A reduced copy of the vehicle steering + kinematics (same wind-on, self-centring and curvature relaxation, speed
// held) carries the implement along, mounted or trailed, and samples both bar ends every half metre. On top of it:
//   predictPath  : the tracks for an input held from now (optionally released after `hold` seconds)
//   findEdgeAhead: the field boundary or earlier pass the tractor is driving at
//   turnInCue    : the moment at which starting a held turn would land the OUTER bar end flush on that edge,
//                  and how early (+) / late (-) the player is right now
//   solveShape   : how much lock a turn that has already been started needs to land flush (used by the assist)
// Pure, deterministic and allocation-free after construction.
import { VEHICLE_TUNE } from './vehicle.js';
import { EDGE_TUNE, passEdgeNear } from './edges.js';
import { wrapPi } from './util.js';

const VT = VEHICLE_TUNE;
export const PREDICT_TUNE = {
  dt: 1 / 60,          // model step (s)
  step: 0.5,           // m between stored samples
  length: 30,          // m of track
  minTurn: 0.6, maxTurn: 2.55, // rad: an edge met at less than ~35 deg is a line-up, not a turn-in
  reach: 40,           // m: how far ahead an edge is looked for
  lamMin: 0.45,        // least fraction of lock a shaped turn may use
  cueLead: 0.3,        // s before the unassisted moment at which the cue lights (a reaction time, and a little in hand)
  react: 0.2,          // s of reaction allowed for when showing where a held turn would come out
};
const PT = PREDICT_TUNE;

// ---- model state (module scratch: one prediction at a time) ----
let mx = 0, mz = 0, myaw = 0, msteer = 0, mkap = 0, mhold = 0, mholdSign = 0, mix = 0, miz = 0, miyaw = 0;
let eDt = -1, eK = 0;
let kV = 0, kSp = 0, kLock = 0, kRs = 0, kL = 1, kArt = false, kSwing = 0, kRate = 1, kRet = 1, kRelax = 1, kH = 0, kD = 0, kTrailed = false, kLatL = 0, kLatR = 0;

function load(vehicle, implement, vMin) {
  const d = vehicle.def;
  mx = vehicle.x; mz = vehicle.z; myaw = vehicle.yaw; msteer = vehicle.steer; mkap = vehicle.kappa; mhold = vehicle._hold; mholdSign = vehicle._holdSign;
  mix = implement.x; miz = implement.z; miyaw = implement.yaw;
  kV = Math.max(vehicle.v, vMin); kSp = Math.abs(kV); kLock = vehicle.lockAt(kSp); kRs = 1 / (1 + (kSp / 15) * (kSp / 15));
  kL = vehicle.L; kArt = vehicle.articulated; kSwing = vehicle.swingAt(kSp); kRate = d.steerRate; kRet = d.steerReturn * (0.55 + 0.45 * Math.min(1, kSp / 3));
  kRelax = kSp / vehicle.relax + 1 / VT.relaxTau0; kH = d.rearAxleToHitch; kD = implement.def.hitchToWork; kTrailed = implement.trailed;
  const segs = implement.flatSegments();
  kLatL = segs[0].a; kLatR = segs[segs.length - 1].b; eDt = -1;
}

/** one model step: `st` is the steering input (-1..1, + = right), `cap` the fraction of lock it may wind on to */
function adv(st, analog, dt, cap = 1) {
  const target = st * kLock * cap, sgn = st > 0.05 ? 1 : st < -0.05 ? -1 : 0;
  if (sgn !== 0 && sgn === mholdSign) mhold = Math.min(1, mhold + dt / VT.holdTime);
  else if (sgn !== 0) { mholdSign = sgn; mhold = 0; }
  else { mhold = Math.max(0, mhold - dt / 0.15); if (mhold === 0) mholdSign = 0; }
  const diff = target - msteer, prev = msteer;
  if (diff !== 0) {
    const away = Math.abs(target) > Math.abs(msteer) && target * msteer >= 0;
    let rate;
    if (away) rate = kRate * kRs * (!analog && Math.abs(st) >= 0.999 ? VT.rate0 + (1 - VT.rate0) * mhold : 1);
    else rate = kRet * (0.3 + 0.7 * Math.min(1, Math.abs(diff) / 0.1));
    const ds = rate * dt;
    msteer = Math.abs(diff) <= ds ? target : msteer + (diff > 0 ? ds : -ds);
  }
  // the wheel moves through the step: relax toward the mid-step curvature
  const sm = (prev + msteer) * 0.5, kT = kArt ? Math.tan(sm * 0.5) / (kL * 0.5) : Math.tan(sm) / kL;
  if (dt !== eDt) { eDt = dt; eK = 1 - Math.exp(-dt * kRelax); }
  mkap += (kT - mkap) * eK;
  let w = -kV * mkap;
  if (kArt) { const lf = kL * 0.5; w += kSwing * (lf * (msteer - prev) / dt) / (lf * Math.cos(msteer) + lf); }
  const dy = w * dt, half = dy * 0.5, sinc = Math.abs(half) < 1e-6 ? 1 - half * half / 6 : Math.sin(half) / half;
  const ds = kV * dt * sinc, mid = myaw + half;
  mx -= Math.sin(mid) * ds; mz -= Math.cos(mid) * ds; myaw += dy;
  if (kTrailed) {
    const hx = mx + Math.sin(myaw) * kH, hz = mz + Math.cos(myaw) * kH;
    const dx = hx - mix, dz = hz - miz;
    if (dx * dx + dz * dz > 1e-18) {
      let yaw = miyaw + wrapPi(Math.atan2(-dx, -dz) - miyaw);
      const rel = wrapPi(yaw - myaw);
      if (rel > 1.25) yaw = myaw + 1.25 + (yaw - myaw - rel); else if (rel < -1.25) yaw = myaw - 1.25 + (yaw - myaw - rel);
      miyaw = yaw; mix = hx + Math.sin(yaw) * kD; miz = hz + Math.cos(yaw) * kD;
    }
  }
}
/** bring the implement pose up to date (a mounted bar is rigid with the tractor: only worked out when asked for) */
function pose() { if (!kTrailed) { miyaw = myaw; mix = mx + Math.sin(myaw) * (kH + kD); miz = mz + Math.cos(myaw) * (kH + kD); } }
const straight = () => Math.abs(msteer) < 1e-4 && Math.abs(mkap) < 1.5e-4;

export function makePath(cap = 64) {
  return { n: 0, cap, lx: new Float32Array(cap), lz: new Float32Array(cap), rx: new Float32Array(cap), rz: new Float32Array(cap), yaw: new Float32Array(cap), s: new Float32Array(cap), endYaw: 0 };
}
function sample(out, s) {
  pose();
  const i = out.n++, c = Math.cos(miyaw), sn = -Math.sin(miyaw);
  out.lx[i] = mix + kLatL * c; out.lz[i] = miz + kLatL * sn; out.rx[i] = mix + kLatR * c; out.rz[i] = miz + kLatR * sn; out.yaw[i] = miyaw; out.s[i] = s;
}

/**
 * Tracks of both bar ends for `steer` held from now. opts: analog (the input is followed directly, not key-shaped),
 * cap (fraction of lock), hold (s, then the input is released), wait (s of no input before the hold starts), length, step.
 */
export function predictPath(out, vehicle, implement, steer, opts) {
  const analog = !!(opts && opts.analog), cap = (opts && opts.cap) || 1, hold = opts && opts.hold !== undefined ? opts.hold : Infinity, wait = (opts && opts.wait) || 0;
  const length = (opts && opts.length) || PT.length, step = (opts && opts.step) || PT.step;
  load(vehicle, implement, 1.5);
  out.n = 0; sample(out, 0);
  const dt = Math.min(PT.dt, (step * 0.5) / kSp);
  let s = 0, next = step, t = 0;
  while (s < length && out.n < out.cap) {
    adv(t < wait ? 0 : t < wait + hold ? steer : 0, analog, dt, cap); t += dt; s += kSp * dt;
    if (s >= next) { sample(out, s); next += step; }
  }
  out.endYaw = myaw;
  return out;
}

// ---- hold `st` for T seconds, let go, run until straight (and a trailed bar has swung in behind) ----
let fTipX = 0, fTipZ = 0, fYaw = 0;
function manoeuvre(vehicle, implement, st, cap, T, outer) {
  const analog = false;
  load(vehicle, implement, 1.5);
  const dt = PT.dt;
  let t = 0;
  for (; t < T - 1e-9; t += dt) adv(st, analog, Math.min(dt, T - t), cap);
  for (let i = 0; i < 240 && !(i > 2 && straight()); i++) adv(0, analog, dt);
  if (kTrailed) for (let i = 0, n = Math.ceil((4 * kD) / (kSp * dt)); i < n; i++) adv(0, analog, dt);
  const lat = outer > 0 ? kLatR : kLatL;
  pose();
  fTipX = mix + lat * Math.cos(miyaw); fTipZ = miz - lat * Math.sin(miyaw); fYaw = myaw;
}
/** hold time that ends the turn exactly on `yawT` (dir +1 = right = yaw falling). Leaves the f* results of that run. */
function solveHold(vehicle, implement, st, cap, yawT, dir, outer) {
  const turn = Math.abs(wrapPi(yawT - vehicle.yaw));
  let lo = 0, hi = 0.4;
  for (let i = 0; i < 6; i++) { manoeuvre(vehicle, implement, st, cap, hi, outer); if (-dir * (fYaw - vehicle.yaw) >= turn) break; lo = hi; hi *= 2; }
  if (-dir * (fYaw - vehicle.yaw) < turn) return -1;
  for (let i = 0; i < 8; i++) { const m = (lo + hi) * 0.5; manoeuvre(vehicle, implement, st, cap, m, outer); if (-dir * (fYaw - vehicle.yaw) >= turn) hi = m; else lo = m; }
  const T = (lo + hi) * 0.5;
  manoeuvre(vehicle, implement, st, cap, T, outer);
  return T;
}

export function makeEdge() { return { valid: false, kind: 'edge', qx: 0, qz: 0, nx: 0, nz: 0, dist: 0, x0: 0, z0: 0, x1: 0, z1: 0 }; }
const _pe = { x: 0, z: 0, nx: 0, nz: 0 };
/**
 * The edge the tractor is driving at: the first field boundary its centre line crosses, or sooner than that the
 * side of an earlier pass with standing crop in front of it. n points across the edge, away from us.
 */
export function findEdgeAhead(out, field, vehicle, implement) {
  out.valid = false;
  const ax = implement.x, az = implement.z, fx = -Math.sin(vehicle.yaw), fz = -Math.cos(vehicle.yaw);
  let tb = PT.reach, hit = null;
  const E = field.edges;
  for (let i = 0; i < E.length; i++) {
    const e = E[i], fn = fx * e.nx + fz * e.nz;
    if (fn < 0.2) continue;
    const t = ((e.x0 - ax) * e.nx + (e.z0 - az) * e.nz) / fn;
    if (t < -1 || t >= tb) continue;
    const s = (ax + fx * t - e.x0) * e.dx + (az + fz * t - e.z0) * e.dz;
    if (s < -0.5 || s > e.len + 0.5) continue;
    tb = t; hit = e;
  }
  // an earlier pass lying across the way (crop first, then soil)
  if (field.passEdges.n > 1) {
    let crop = 0;
    for (let t = 1; t < tb - 0.5; t += 0.5) {
      const s = field.stateAt(ax + fx * t, az + fz * t);
      if (s === 1) crop += 0.5;
      else if (s === 2 && crop >= 2) {
        if (passEdgeNear(field.passEdges, ax + fx * (t - 0.25), az + fz * (t - 0.25), 1.2, _pe)) {
          let nx = _pe.nx, nz = _pe.nz, fn = fx * nx + fz * nz;
          if (fn < 0) { nx = -nx; nz = -nz; fn = -fn; }
          if (fn >= 0.2) {
            out.valid = true; out.kind = 'line'; out.qx = _pe.x; out.qz = _pe.z; out.nx = nx; out.nz = nz;
            out.dist = (out.qx - ax) * nx + (out.qz - az) * nz;
            out.x0 = out.qx - nz * 60; out.z0 = out.qz + nx * 60; out.x1 = out.qx + nz * 60; out.z1 = out.qz - nx * 60;
            return true;
          }
        }
        break;
      } else crop = 0;
    }
  }
  if (!hit) return false;
  out.valid = true; out.kind = 'edge'; out.nx = hit.nx; out.nz = hit.nz;
  out.dist = (hit.x0 - ax) * hit.nx + (hit.z0 - az) * hit.nz;
  out.qx = ax + fx * tb; out.qz = az + fz * tb;
  out.x0 = hit.x0; out.z0 = hit.z0; out.x1 = hit.x1; out.z1 = hit.z1;
  return true;
}

export function makeCue() {
  return { valid: false, dir: 0, kind: 'edge', turn: 0, hold: 0, dist: 0, early: 0, yawT: 0, tx: 0, tz: 0, markX: 0, markZ: 0, landX: 0, landZ: 0, edge: makeEdge() };
}
const overlapFor = (kind) => (kind === 'edge' ? EDGE_TUNE.boundaryOverlap : EDGE_TUNE.overlap);
/** heading (yaw) that runs along `edge` after a turn to `dir`, with the outer bar end on the edge side */
function yawAlong(edge, dir) { return dir > 0 ? Math.atan2(edge.nz, -edge.nx) : Math.atan2(-edge.nz, edge.nx); }

/**
 * Turn-in cue for a held turn to `dir` (+1 right) from a straight approach. Fills:
 *  dist/early : metres / seconds still to go before the key should go down (negative = already late)
 *  hold       : how long the key is then held;  mark : where the outer bar end is at that moment
 *  land, t    : where that end comes to rest on the edge and which way it then runs
 */
export function turnInCue(out, field, vehicle, implement, dir, edge) {
  out.valid = false; out.dir = dir;
  const e = edge || (findEdgeAhead(out.edge, field, vehicle, implement) ? out.edge : null);
  if (!e || !e.valid) return false;
  if (Math.abs(vehicle.steer) > 0.05 || Math.abs(vehicle.kappa) > 0.012) return false; // only from a straight approach
  const yawT = yawAlong(e, dir), dy = wrapPi(yawT - vehicle.yaw), turn = Math.abs(dy);
  if (dy * dir > 0 || turn < PT.minTurn || turn > PT.maxTurn) return false;
  const T = solveHold(vehicle, implement, dir, 1, yawT, dir, -dir);
  if (T < 0) return false;
  const fx = -Math.sin(vehicle.yaw), fz = -Math.cos(vehicle.yaw), fn = fx * e.nx + fz * e.nz;
  const e0 = (fTipX - e.qx) * e.nx + (fTipZ - e.qz) * e.nz - overlapFor(e.kind);
  const d = -e0 / fn;
  if (d > PT.reach || d < -12) return false;
  const lat = dir > 0 ? kLatL : kLatR; // outer end
  out.valid = true; out.kind = e.kind; out.turn = turn; out.hold = T; out.dist = d; out.early = d / kSp; out.yawT = yawT;
  out.tx = -Math.sin(yawT); out.tz = -Math.cos(yawT);
  out.markX = implement.x + lat * Math.cos(implement.yaw) + fx * d; out.markZ = implement.z - lat * Math.sin(implement.yaw) + fz * d;
  out.landX = fTipX + fx * d; out.landZ = fTipZ + fz * d;
  if (edge && edge !== out.edge) Object.assign(out.edge, edge);
  return true;
}

export function makeShape() { return { valid: false, lam: 1, hold: 0, err: 0, short: 0, yawT: 0 }; }
/**
 * A turn to `dir` is under way (any wheel state). Find the fraction of lock `lam` to cap the held key at so that it
 * lands the outer end flush on `edge`. err = where full lock would put it (m, + = past the edge, - = short).
 * short = what even the widest allowed turn (lamMin) still misses by when the key went down far too early.
 */
export function solveShape(out, vehicle, implement, dir, edge) {
  out.valid = false;
  const yawT = yawAlong(edge, dir), dy = wrapPi(yawT - vehicle.yaw), turn = Math.abs(dy);
  if (dy * dir > 0 || turn < 0.35 || turn > PT.maxTurn) return false;
  const ov = overlapFor(edge.kind), outer = -dir;
  const errAt = (lam) => { const T = solveHold(vehicle, implement, dir, lam, yawT, dir, outer); if (T < 0) return NaN; out.hold = T; return (fTipX - edge.qx) * edge.nx + (fTipZ - edge.qz) * edge.nz - ov; };
  const e1 = errAt(1);
  if (!(e1 === e1)) return false;
  out.err = e1; out.yawT = yawT; out.lam = 1; out.short = 0;
  if (e1 >= 0) { out.valid = true; return true; } // on time or late: all the lock there is
  let lo = PT.lamMin, hi = 1;
  const eLo = errAt(lo);
  if (!(eLo === eLo)) return false;
  if (eLo < 0) { out.lam = lo; out.short = -eLo; out.valid = true; return true; } // too early even for the widest turn: it still helps
  for (let i = 0; i < 9; i++) { const m = (lo + hi) * 0.5, em = errAt(m); if (em >= 0) lo = m; else hi = m; }
  out.lam = lo; errAt(lo); out.valid = true;
  return true;
}
/** would letting go `lead` seconds from now (input `st` kept until then) roll the turn out onto heading `yawT`, or past it? */
export function releaseReaches(vehicle, implement, yawT, dir, lead = 0, st = 0, cap = 1) {
  load(vehicle, implement, 1.5);
  for (let t = 0; t < lead - 1e-9; t += PT.dt) adv(st, false, PT.dt, cap);
  for (let i = 0; i < 240 && !(i > 2 && straight()); i++) adv(0, false, PT.dt);
  return -dir * wrapPi(myaw - yawT) >= 0;
}
/** seconds a key held to `dir` (capped at `cap` of lock) still needs before letting go rolls out onto `yawT`; -1 = never */
export function holdFor(vehicle, implement, dir, cap, yawT) {
  if (wrapPi(yawT - vehicle.yaw) * dir > 0) return 0;
  return solveHold(vehicle, implement, dir, cap, yawT, dir, -dir);
}
/** after turnInCue / holdFor / solveShape: where the outer bar end of that manoeuvre came to rest */
export function lastLanding(out) { out.x = fTipX; out.z = fTipZ; out.yaw = fYaw; return out; }

export function makeRingCue() { return { valid: false, pole: -1, side: 0, early: 0, off: 0, Ra: 0, x: 0, z: 0, r: 0 }; }
/**
 * Pole cue: for the nearest pole still ahead, the axle circle that keeps the inner bar end on its ring (radius Ra),
 * how far outside (+) / inside (-) that circle the present line passes (off, m), and how long until a held turn
 * toward the pole, with the wheel's wind-on lag, should begin (early, s; negative = late).
 */
export function ringCue(out, field, vehicle, implement) {
  out.valid = false;
  const obs = field.obstacles, ay = vehicle.yaw, fx = -Math.sin(ay), fz = -Math.cos(ay), rx = Math.cos(ay), rz = -Math.sin(ay);
  const segs = implement.flatSegments(), h = vehicle.def.rearAxleToHitch, d = implement.def.hitchToWork, D = h + d;
  const sp = Math.max(Math.abs(vehicle.v), 1.5);
  let best = PT.reach;
  for (let i = 0; i < obs.length; i++) {
    const o = obs[i], dx = o.x - vehicle.x, dz = o.z - vehicle.z, ahead = dx * fx + dz * fz, lat = dx * rx + dz * rz;
    if (ahead < -2 || ahead > best) continue;
    const c = lat > 0 ? 1 : -1, alat = Math.abs(c > 0 ? segs[segs.length - 1].b : segs[0].a), rho = o.keepR - EDGE_TUNE.ringOverlap;
    let Ra;
    if (implement.trailed) { const Rw = rho + alat, q = Rw * Rw + d * d - h * h; if (q <= 0) continue; Ra = Math.sqrt(q); }
    else { const q = rho * rho - D * D; if (q <= 0) continue; Ra = alat + Math.sqrt(q); }
    if (Ra < vehicle.minRadius(0) * 1.02 || Math.abs(lat) > Ra + 6) continue;
    const rate = vehicle.def.steerRate / (1 + (sp / 15) * (sp / 15));
    const lead = sp * (0.1 + 0.5 * Math.abs(vehicle.steerFor(1 / Ra)) / rate);
    best = ahead;
    out.valid = true; out.pole = i; out.side = c; out.Ra = Ra; out.off = Math.abs(lat) - Ra; out.early = (ahead - lead) / sp; out.x = o.x; out.z = o.z; out.r = o.keepR;
  }
  return out.valid;
}
