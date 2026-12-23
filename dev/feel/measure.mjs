// Step-response sheet for every tractor with a fitting implement, in the soil at work speed, assist off.
// usage: node dev/feel/measure.mjs [srcRoot]
import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path';
const root = pathToFileURL(resolve(process.argv[2] ?? 'src') + '/').href;
const { Simulation } = await import(root + 'sim/simulation.js'), { TRACTORS } = await import(root + 'config/tractors.js'), { IMPLEMENTS } = await import(root + 'config/implements.js'), { FIELDS } = await import(root + 'config/fields.js');
const DT = 1 / 120, D = 180 / Math.PI;
const PAIR = { verdant: 'talon16', bluebell: 'featherbed6', goliath: 'leviathan24', rustler: 'talon16' };
function at(tr, im, down, boost = false) {
  const s = new Simulation({ fieldDef: FIELDS[0], tractorDef: TRACTORS.find((t) => t.id === tr), implementDef: IMPLEMENTS.find((i) => i.id === im), record: false }); s.assist.mode = 'off';
  s.vehicle.reset({ x: 0, z: 0, yaw: 0 }); s.implement.reset(s.vehicle); s.implement.setFold(true);
  const go = (sec, c, f) => { for (let i = 0; i < Math.round(sec / DT); i++) { s.step({ throttle: 1, steer: 0, boost, ...c }, DT); f?.(i * DT, s.vehicle); s.events.length = s.strokes.length = 0; } };
  s.step({ throttle: 0 }, DT); go(6, { throttle: 0 }); if (down) s.implement.setLower(true); go(7, {}); return { s, go, v: s.vehicle };
}
const rows = [];
for (const t of TRACTORS) for (const down of [true, false]) {
  const im = PAIR[t.id], r = { machine: t.id, gear: im + (down ? ' down' : ' up') };
  { const { v, go } = at(t.id, im, down); r.speed = v.v; const y0 = v.yaw; let t1 = 0, wMax = 0, jMax = 0, lw = 0, la = 0; const ws = [];
    go(2.5, { steer: -1 }, (q) => { if (!t1 && (v.yaw - y0) * D > 1) t1 = q; const a = (v.yawRate - lw) / DT; ws.push(v.yawRate); jMax = Math.max(jMax, Math.abs(a - la) / DT); lw = v.yawRate; la = a; });
    wMax = ws.at(-1); r['1deg_ms'] = t1 * 1000; r['90%rate_ms'] = ws.findIndex((w) => w > 0.9 * wMax) * DT * 1000; r.degPerS = wMax * D; r.radius = 1 / Math.abs(v.kappa); r.jerk = jMax;
    const y1 = v.yaw; let ts = 0; go(3, {}, (q) => { if (Math.abs(v.yawRate) > 0.01) ts = q; }); r.coastDeg = (v.yaw - y1) * D; r.settle_ms = ts * 1000; r.lean = 0; }
  { const { v, go } = at(t.id, im, down); const y0 = v.yaw; go(0.08, { steer: -1 }); go(2, {}); r.tapDeg = (v.yaw - y0) * D; }
  { const { v, go } = at(t.id, im, down); const y0 = v.yaw; go(0.2, { steer: -1 }); go(2, {}); r['200msDeg'] = (v.yaw - y0) * D; }
  { const { s, v, go } = at(t.id, im, false); let lo = 99, tr = 0; const v0 = v.v; s.implement.setLower(true); go(6, {}, (q) => { if (v.v < lo) lo = v.v; if (v.v < v0 - 0.15) tr = q; }); r.sag = v0 - lo; r.recover_s = tr; }
  for (const k in r) if (typeof r[k] === 'number') r[k] = +r[k].toFixed(k.endsWith('ms') ? 0 : 2);
  rows.push(r);
}
console.table(rows);
