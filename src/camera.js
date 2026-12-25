import * as THREE from 'three';
// Chase rig recovered from the reference clip. The orbit's depth pins the lens: ~110deg vertical, close in, looking steeply down
// (a long lens from far back matches the ground plane but puts the far arc and tower lean wrong).
const DEG = Math.PI / 180;
// Solve the rig from framing: where the horizon and the working line sit on screen, and how wide 16 m of implement appears.
export function solveRig({ vfov, horizon, line, frac, aspect }) {
  const t = Math.tan(vfov * DEG / 2), p = Math.atan((0.5 - horizon) * 2 * t), Z = 16 / (frac * 2 * t * aspect);
  const off = Math.atan((line - 0.5) * 2 * t), r = Z / Math.cos(off);
  return { up: r * Math.sin(p + off), back: r * Math.cos(p + off) + 2.4, pitch: p / DEG, fov: vfov };
}
const mix = (a, b, t) => a + (b - a) * t;
export function clipRig(aspect) {
  const k = Math.min(1, Math.max(0, (aspect - 0.6) / 0.9)); // 0 portrait (the clip) .. 1 landscape
  return solveRig({ vfov: mix(110, 84, k), horizon: mix(0.2, 0.17, k), line: 0.53, frac: mix(0.405, 0.215, k), aspect });
}
export const CAMERA_MODES = [
  { id: 'clip', lag: 0.055, rig: clipRig },
  { id: 'near', lag: 0.09, rig: () => ({ back: 15, up: 8, fov: 68, pitch: 24 }) },
  { id: 'drone', lag: 0.12, rig: () => ({ back: 6, up: 46, fov: 60, pitch: 82 }) },
];
// dip spring: about 0.13 s down, one soft rebound, still by 0.6 s
const DIP = { w: 11, zeta: 0.5, kick: 9, max: 9 };
const damp = (a, b, tau, dt) => (tau <= 0 ? b : b + (a - b) * Math.exp(-dt / tau));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class CameraRig {
  constructor(camera) {
    this.camera = camera; this.mode = 0; this.zoom = 1; this.zoomT = 1;
    this.yaw = 0; this.back = 20; this.up = 17.8; this.fov = 110; this.pitch = 40; this.kick = 0; this.dip = 0; this.dipV = 0; this.dodge = new THREE.Vector2(); this.t = 0;
    this.obstacles = []; this.cine = 0; this.cineT = 0;
    this.reveal = 0; this.revealT = 0; this.revealGoal = null; this.revealYaw = 0; this.bounds = null; this.revealPos = new THREE.Vector3(); this.revealQ = new THREE.Quaternion(); this.e = new THREE.Euler(0, 0, 0, 'YXZ');
  }
  cycle() { this.mode = (this.mode + 1) % CAMERA_MODES.length; return CAMERA_MODES[this.mode].id; }
  addZoom(d) { this.zoomT = Math.min(1.7, Math.max(0.45, this.zoomT * Math.exp(d))); }
  snap(f) { this.yaw = f.look ?? f.yaw; const m = CAMERA_MODES[this.mode].rig(this.aspect ?? 1.6); this.back = m.back; this.up = m.up; this.fov = m.fov; this.pitch = m.pitch; this.zoom = this.zoomT; this.dodge.set(0, 0); }
  // Aerial reveal of the finished field: lift off behind the tractor, frame the whole polygon, drift slowly round it.
  setField(polygon) { let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity; for (const [x, z] of polygon) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, z); d = Math.max(d, z); } this.bounds = { x: (a + b) / 2, z: (c + d) / 2, hx: (b - a) / 2, hz: (d - c) / 2 }; this.reveal = this.revealT = 0; }
  startReveal() { if (this.revealT) return; this.revealT = 1; this.revealGoal = null; }
  endReveal(now) { this.revealT = 0; if (now) this.reveal = 0; }
  /** A knock of mass a (0..1): the operator's head drops and is caught again. One damped dip, never a jitter. */
  thump(a) { this.dipV = Math.max(-DIP.max, this.dipV - a * DIP.kick); }
  update(f, dt, { boost = 0, aspect = 1, reduced = false, visible = 1 } = {}) {
    this.t += dt;
    const c = this.camera, lag = CAMERA_MODES[this.mode].lag; this.aspect = aspect;
    const m = CAMERA_MODES[this.mode].rig(aspect);
    this.back = damp(this.back, m.back, 0.25, dt); this.up = damp(this.up, m.up, 0.25, dt);
    this.fov = damp(this.fov, m.fov, 0.25, dt); this.pitch = damp(this.pitch, m.pitch, 0.25, dt);
    this.zoom = damp(this.zoom, this.zoomT, 0.12, dt); this.kick = damp(this.kick, boost, 0.3, dt);
    // lag shrinks with time-scale so timelapse keeps the hard lock of the clip
    this.yaw = this.yaw + wrap((f.look ?? f.yaw) - this.yaw) * (1 - Math.exp(-dt / (lag / (1 + boost * 3))));
    this.cine = damp(this.cine, this.cineT, 0.9, dt);
    const yaw = this.yaw + this.cine * (0.6 + 0.22 * Math.sin(this.t * 0.09));
    const back = mix(this.back * this.zoom, 19, this.cine), up = mix(this.up * this.zoom, 7, this.cine);
    let x = f.x + Math.sin(yaw) * back, z = f.z + Math.cos(yaw) * back;
    // Never fly through a tower: slide smoothly around it.
    let dx = 0, dz = 0;
    for (const o of this.obstacles) {
      const ox = x - o.x, oz = z - o.z, d = Math.hypot(ox, oz) || 1e-3, R = 5;
      if (d < R) { const k = (1 - d / R) ** 2 * R; const rx = Math.cos(yaw), rz = -Math.sin(yaw), s = ox * rx + oz * rz >= 0 ? 1 : -1; dx += rx * s * k; dz += rz * s * k; }
    }
    this.dodge.x = damp(this.dodge.x, dx, 0.12, dt); this.dodge.y = damp(this.dodge.y, dz, 0.12, dt);
    x += this.dodge.x; z += this.dodge.y;
    for (let r = Math.min(dt, 0.1); r > 1e-6; r -= 1 / 120) { const h = Math.min(r, 1 / 120); this.dipV += (-DIP.w * DIP.w * this.dip - 2 * DIP.zeta * DIP.w * this.dipV) * h; this.dip += this.dipV * h; }
    const dip = reduced ? 0 : this.dip * (1 - this.cine);
    c.position.set(x, up + dip * up / 17, z);
    const pitch = (mix(this.pitch, 13, this.cine) - dip * 0.9) * DEG;
    c.rotation.set(-pitch, yaw, 0, 'YXZ');
    const fov = mix(this.fov, aspect > 1 ? 58 : 74, this.cine) + this.kick * 3;
    // --- reveal ---
    this.reveal = this.revealT ? Math.min(1, this.reveal + dt / (reduced ? 0.01 : 3.6)) : Math.max(0, this.reveal - dt / 0.9);
    let fovOut = fov;
    if (this.reveal > 0 && this.bounds) {
      const B = this.bounds, k = this.reveal * this.reveal * this.reveal * (this.reveal * (6 * this.reveal - 15) + 10);
      // settle on the nearest view along the field's long side so a long field fills a wide screen, then keep drifting
      const pit = 50 * DEG, vf = 50, t = Math.tan(vf * DEG / 2);
      const range = (w, d) => Math.max(w / (t * aspect) + d * Math.cos(pit), (d * Math.sin(pit)) / (t * visible) + d * Math.cos(pit) * 0.35) * 1.05 + 6;
      if (this.revealGoal === null) { let best = 1e9; for (let q = -2; q < 2; q++) { const a = q * Math.PI / 2 + 0.2, sw = Math.abs(q % 2) === 1, r = (sw ? range(B.hz, B.hx) : range(B.hx, B.hz)) + Math.abs(wrap(a - this.yaw)) * 6; if (r < best) { best = r; this.revealGoal = a; } } }
      if (!reduced) this.revealGoal += dt * 0.02;
      this.revealYaw = this.yaw + wrap(this.revealGoal - this.yaw);
      const yw = this.revealYaw, sy = Math.sin(yw), cy = Math.cos(yw);
      const halfW = Math.abs(cy) * B.hx + Math.abs(sy) * B.hz, halfD = Math.abs(sy) * B.hx + Math.abs(cy) * B.hz;
      const R = range(halfW, halfD);
      this.revealPos.set(B.x + sy * R * Math.cos(pit), R * Math.sin(pit), B.z + cy * R * Math.cos(pit));
      this.revealQ.setFromEuler(this.e.set(-pit, yw, 0));
      c.position.lerp(this.revealPos, k); c.quaternion.slerp(this.revealQ, k); fovOut = mix(fov, vf, k);
    }
    if (Math.abs(c.fov - fovOut) > 1e-3 || c.aspect !== aspect) { c.fov = fovOut; c.aspect = aspect; c.updateProjectionMatrix(); }
    c.updateMatrixWorld();
  }
}
