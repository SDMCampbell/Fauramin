// usage: node dev/sim/run.mjs field tractor implement [svg]
import { Simulation, DT } from '../../src/sim/simulation.js';
import { makeAutopilot } from '../../src/sim/autopilot.js';
import { TRACTORS } from '../../src/config/tractors.js';
import { IMPLEMENTS } from '../../src/config/implements.js';
import { FIELDS } from '../../src/config/fields.js';
import fs from 'node:fs';
const [fid = 'paddock', tid = 'verdant', iid = 'talon16', svg] = process.argv.slice(2);
const sim = new Simulation({ fieldDef: FIELDS.find(f => f.id === fid), tractorDef: TRACTORS.find(f => f.id === tid), implementDef: IMPLEMENTS.find(f => f.id === iid) });
sim.assist.mode = 'off';
const ap = makeAutopilot(sim);
const path = []; const evc = {}; let maxE = 0, bumps = 0; const orb = [];
const t0 = performance.now(); let steps = 0;
while (!ap.done && sim.time < 3600) {
  sim.step(ap.controls(DT)); steps++;
  if (steps % 12 === 0) path.push([sim.vehicle.x, sim.vehicle.z, sim.implement.working]);
  if (ap._m && sim.implement.working && ap.route[ap.idx] && ap.route[ap.idx].dir === 0) maxE = Math.max(maxE, Math.abs(ap._m.eR));
  for (const e of sim.events) { evc[e.type] = (evc[e.type] || 0) + 1; if (e.type === 'orbit') orb.push(e.label + ':' + e.rms.toFixed(2)); }
  sim.events.length = 0; sim.strokes.length = 0;
}
const ms = performance.now() - t0;
const s = sim.score.stats;
console.log(`${fid} ${tid} ${iid}: finished=${sim.finished} progress=${(sim.field.progress * 100).toFixed(2)}% time=${sim.time.toFixed(0)}s steps=${steps} ${(ms * 1000 / steps).toFixed(1)}us/step cleanups=${ap.cleanups} maxLineErr=${maxE.toFixed(2)} eff=${s.efficiency.toFixed(3)} lineAcc=${s.lineAccuracy.toFixed(2)} orbits=${s.orbits} corners=${s.corners} pts=${Math.round(s.points)}`);
console.log(' bumps', evc.bump || 0, 'lines', evc.line, 'orb', orb.join(' '), 'patches', sim.field.remainingPatches().slice(0, 5).map(p => `${p.x.toFixed(1)},${p.z.toFixed(1)}:${p.area.toFixed(1)}`).join(' '));
if (svg) {
  const zlib = await import('node:zlib');
  const f = sim.field, sc = 2, m = 30 * 4, W = f.nx * sc + 2 * m, H = f.nz * sc + 2 * m, px = new Uint8Array(W * H * 3).fill(150);
  const cols = [[120, 140, 110], [201, 160, 95], [58, 42, 34], [90, 200, 90], [40, 110, 60], [255, 255, 255]];
  for (let iz = 0; iz < f.nz; iz++) for (let ix = 0; ix < f.nx; ix++) { const c = cols[f.state[iz * f.nx + ix]]; for (let a = 0; a < sc; a++) for (let b = 0; b < sc; b++) { const k = ((iz * sc + m + a) * W + ix * sc + m + b) * 3; px[k] = c[0]; px[k + 1] = c[1]; px[k + 2] = c[2]; } }
  for (const p of path) { const X = Math.round((p[0] - f.minX) / f.cell * sc + m), Y = Math.round((p[1] - f.minZ) / f.cell * sc + m); if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const k = (Y * W + X) * 3; px[k] = p[2] ? 0 : 255; px[k + 1] = p[2] ? 255 : 60; px[k + 2] = 0; }
  const raw = Buffer.alloc((W * 3 + 1) * H); for (let y = 0; y < H; y++) { raw[y * (W * 3 + 1)] = 0; Buffer.from(px.buffer, y * W * 3, W * 3).copy(raw, y * (W * 3 + 1) + 1); }
  const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
  const crc = (b) => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
  const chunk = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length, 0); b.write(t, 4); d.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + d.length)), 8 + d.length); return b; };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2;
  fs.mkdirSync('dev/out', { recursive: true });
  fs.writeFileSync(`dev/out/sim-${fid}-${tid}-${iid}.png`, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
}
