// Light constants + inverse ACES, so palette entries can be written as the *final on-screen* colour of sunlit level ground.
import * as THREE from 'three';
const EL = 70 * Math.PI / 180;            // sun elevation
const AZ = [0.62, -0.785];                // toward the sun, xz (north-east)
const azl = Math.hypot(...AZ);
export const SUN_DIR = new THREE.Vector3(AZ[0] / azl * Math.cos(EL), Math.sin(EL), AZ[1] / azl * Math.cos(EL)).normalize();
export const SUN_COLOR = new THREE.Color('#fff2df'), SUN_INTENSITY = 3.0;
export const HEMI_SKY = new THREE.Color('#d5e0ff'), HEMI_GROUND = new THREE.Color('#a8896c'), HEMI_INTENSITY = 1.0;
export const HORIZON = '#a5afda', ZENITH = '#2f74d6';
const inv3 = (m) => new THREE.Matrix3().set(...m).invert();
const Mi = inv3([0.59719, 0.35458, 0.04823, 0.07600, 0.90834, 0.01566, 0.02840, 0.13383, 0.83777]);
const Mo = inv3([1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602]);
const v = new THREE.Vector3();
const invFit = (y) => { // solve y = (x(x+a)-b)/(x(cx+d)+e)
  y = Math.min(Math.max(y, 0), 0.98);
  const A = 1 - 0.983729 * y, B = 0.0245786 - 0.4329510 * y, C = -0.000090537 - 0.238081 * y;
  return (-B + Math.sqrt(Math.max(B * B - 4 * A * C, 0))) / (2 * A);
};
/** Linear radiance that three's ACESFilmic (exposure 1) maps to the given sRGB hex. */
export function unACES(hex, out = new THREE.Color()) {
  out.set(hex); v.set(out.r, out.g, out.b).applyMatrix3(Mo);
  v.set(invFit(v.x), invFit(v.y), invFit(v.z)).applyMatrix3(Mi).multiplyScalar(0.6);
  return out.setRGB(Math.max(v.x, 0.0004), Math.max(v.y, 0.0004), Math.max(v.z, 0.0004));
}
const E = ['r', 'g', 'b'].map((k) => (SUN_COLOR[k] * SUN_INTENSITY * SUN_DIR.y + HEMI_SKY[k] * HEMI_INTENSITY) / Math.PI);
/** Albedo which, on level sunlit ground under this rig, ends up as `hex` on screen. */
export function lit(hex, k = 1) { const c = unACES(hex); return c.setRGB(c.r / E[0] * k, c.g / E[1] * k, c.b / E[2] * k); }
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
