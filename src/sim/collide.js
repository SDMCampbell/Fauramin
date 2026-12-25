// Collisions: tractor body and the implement bar slide round pole towers (push-out + a little yaw so you pivot
// off instead of stopping dead), and the farm has soft outer bounds.
import { clamp } from './util.js';

export const FARM_MARGIN = 25;

export class Collider {
  constructor(field) { this.field = field; this._cool = 0; this.contact = false; }
  reset() { this._cool = 0; this.contact = false; }

  step(vehicle, implement, dt, events) {
    const obs = this.field.obstacles, d = vehicle.def;
    if (this._cool > 0) this._cool -= dt;
    let hit = false, hitSpeed = 0, hx = 0, hz = 0;
    const yaw = vehicle.yaw, fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    const go = vehicle.course, gx = -Math.sin(go), gz = -Math.cos(go); // which way she is moving: not where the nose points, in a slide
    const br = d.width * 0.5, front = d.wheelbase + d.frontOverhang - br, back = Math.min(0, br - d.rearAxleToHitch);
    for (let i = 0; i < obs.length; i++) {
      const o = obs[i];
      const ddx = o.x - vehicle.x, ddz = o.z - vehicle.z;
      if (ddx * ddx + ddz * ddz > 1600) continue;
      // --- body: capsule along the centreline ---
      {
        const t = clamp(ddx * fx + ddz * fz, back, front);
        const cx = vehicle.x + fx * t, cz = vehicle.z + fz * t;
        const nx = cx - o.x, nz = cz - o.z, dist = Math.hypot(nx, nz), pen = o.towerR + br - dist;
        if (pen > 0 && dist > 1e-6) {
          const ux = nx / dist, uz = nz / dist;
          vehicle.x += ux * pen; vehicle.z += uz * pen;
          const closing = -(gx * ux + gz * uz) * vehicle.v;
          // steer the nose away: lever = t along the body
          const tang = t * (fz * ux - fx * uz); // d(contact)/dyaw . n : turn the nose away
          if (Math.abs(tang) > 0.5) vehicle.yaw += clamp((0.3 * pen) / tang, -0.02, 0.02);
          if (closing > 0) vehicle.v *= Math.max(0, 1 - 4 * dt * Math.min(1, closing / Math.max(0.5, Math.abs(vehicle.v))));
          hit = true; hitSpeed = Math.max(hitSpeed, closing); hx = cx; hz = cz;
        }
      }
      // --- implement bar ---
      const segs = implement.flatSegments();
      let a = segs[0].a, b = segs[segs.length - 1].b;
      const tw = implement.def.transportWidth * 0.5;
      if (a > -tw) a = -tw; if (b < tw) b = tw;
      const iy = implement.trailed ? implement.yaw : vehicle.yaw;
      const rx = Math.cos(iy), rz = -Math.sin(iy);
      let wx, wz;
      if (implement.trailed) { wx = implement.x; wz = implement.z; }
      else { const D = d.rearAxleToHitch + implement.def.hitchToWork; wx = vehicle.x - fx * D; wz = vehicle.z - fz * D; }
      const t = clamp((o.x - wx) * rx + (o.z - wz) * rz, a, b);
      const cx = wx + rx * t, cz = wz + rz * t;
      const nx = cx - o.x, nz = cz - o.z, dist = Math.hypot(nx, nz), pen = o.towerR + 0.3 - dist;
      if (pen > 0 && dist > 1e-6) {
        const ux = nx / dist, uz = nz / dist;
        // velocity of the contact point
        const lx = cx - vehicle.x, lz = cz - vehicle.z;
        const w = vehicle.yawRate;
        const vx = gx * vehicle.v + w * lz, vz = gz * vehicle.v - w * lx; // yaw+ (left) rotates (x,z) -> v = w * (z, -x)
        const closing = -(vx * ux + vz * uz);
        // share: rotate about the axle (hooked wing swings the tractor) + translate the rest
        const tang = lz * ux - lx * uz; // d(contact)/dyaw . n
        let rot = 0;
        if (Math.abs(tang) > 1.5) { rot = clamp((0.6 * pen) / tang, -0.012, 0.012); vehicle.yaw += rot; }
        const rest = pen - rot * tang;
        vehicle.x += ux * rest; vehicle.z += uz * rest;
        if (implement.trailed) { implement.x += ux * pen; implement.z += uz * pen; }
        if (closing > 0) vehicle.v *= Math.max(0, 1 - 3 * dt);
        hit = true; hitSpeed = Math.max(hitSpeed, closing); hx = cx; hz = cz;
      }
    }
    if (hit && !this.contact && this._cool <= 0 && hitSpeed > 0.3) { events.push({ type: 'bump', x: hx, z: hz, speed: hitSpeed }); this._cool = 0.5; }
    this.contact = hit;

    // --- soft farm bounds ---
    const B = this.field.bounds;
    let ox = 0, oz = 0;
    if (vehicle.x < B.minX - FARM_MARGIN) ox = B.minX - FARM_MARGIN - vehicle.x; else if (vehicle.x > B.maxX + FARM_MARGIN) ox = B.maxX + FARM_MARGIN - vehicle.x;
    if (vehicle.z < B.minZ - FARM_MARGIN) oz = B.minZ - FARM_MARGIN - vehicle.z; else if (vehicle.z > B.maxZ + FARM_MARGIN) oz = B.maxZ + FARM_MARGIN - vehicle.z;
    if (ox !== 0 || oz !== 0) {
      const k = 1 - Math.exp(-5 * dt), depth = Math.hypot(ox, oz);
      vehicle.x += ox * k; vehicle.z += oz * k;
      const outward = -(gx * ox + gz * oz) / depth * Math.sign(vehicle.v || 1); // >0 when still heading out
      if (outward > 0) vehicle.v *= Math.max(0, 1 - Math.min(1, depth / 4) * 5 * dt * outward);
    }
  }
}
