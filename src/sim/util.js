// Shared maths for the sim. Pure, allocation-free helpers.
export const DT = 1 / 120;
export const TAU = Math.PI * 2;
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const sign = (x) => (x > 0 ? 1 : x < 0 ? -1 : 0);
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const wrapPi = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
export const expK = (dt, tau) => 1 - Math.exp(-dt / tau);
// Conventions: yaw 0 faces -z, +yaw = left. forward = (-sin, -cos), right = (cos, -sin).
export const fwdX = (yaw) => -Math.sin(yaw);
export const fwdZ = (yaw) => -Math.cos(yaw);
export const rightX = (yaw) => Math.cos(yaw);
export const rightZ = (yaw) => -Math.sin(yaw);
export const yawOf = (fx, fz) => Math.atan2(-fx, -fz);
// keep `yaw` continuous relative to `ref`
export const unwrapNear = (yaw, ref) => ref + wrapPi(yaw - ref);
