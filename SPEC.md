# Fauramin: spec and module contracts

Browser game (three.js, WebGL2, plain ES modules, no TypeScript, no frameworks). Recreate the feel of a ~10 s farming timelapse clip:
a green tractor unfolds a 16 m pink-red cultivator, then lays a perfect ribbon of dark furrowed soil through golden wheat, orbiting each wind turbine
with the wing tip brushing the pole, sweeping back onto the track edge, over and over. **Tilling only for now**; seeding/harvesting come later (keep state extensible).

## What the clip looks like (measured) - THE QUALITY BAR
Measured from still frames of the reference clip, which are not part of this repository.
- **Camera** (CORRECTED): locked behind the tractor, wide lens, close in. Portrait (clip): vfov 110, 17.8 m up, ~19.4 m behind the rear axle, pitched 40.7deg down; horizon 20% from top, working line at 53%, implement ~40% of width. Landscape: vfov ~84. Use `clipRig(aspect)` exported by `src/camera.js` (back/up/fov/pitch) in dev pages. Heading rigidly follows the tractor. Nearest visible ground is only ~18 m from the lens and seen almost straight down.
- **Wheat** (untilled): golden tan, `#ac7b51`-`#c69a5c`, visibly clumpy 3D stalks near camera with a ragged vertical edge where soil begins, faint drill rows. Distance: flat pale gold.
- **Soil**: near-black brown `#34261f`, crisp parallel ridges every 0.6 m (~27 across the implement) following the implement's path exactly: straight ribbons, concentric arcs. Newest pass overwrites older furrows with a clean visible seam. Tiny clod texture, sunlit ridges, dark troughs.
- **Turbine base**: square pad of bright green grass or bushes gets *trimmed into a neat circle* as the implement passes over it.
- **Unfold**: right wing flips up and over the top (~160deg arc), then the left, staggered; tips overshoot and flex; then the frame drops and the soil starts.
- **World**: farm track `#a98f85` pinkish-dirt with grass verges on the left, burnt orange crop `#ce8058` beyond it, tree belts, low brown hills, silos/village, saturated blue sky with small white clouds, white turbines (green gradient at the foot, red bands on blade tips) with huge sweeping rotor shadows on the soil. Turbine hubs ~36 m, blades ~13.5 m. Sun is high (~68deg elevation), from the north-east. Saturated, cheerful grade.
- **Speed**: clip is a timelapse. We keep true handling geometry and offer a hold-to-timelapse multiplier.

## Conventions
SI units. y up, ground y=0. `yaw=0` faces -z; positive yaw = LEFT (three `rotation.y`). forward = (-sin yaw, -cos yaw); right = (cos yaw, -sin yaw). Lateral coords are right-positive. `controls.steer` +1 = RIGHT.
Data lives in `src/config/{tractors,implements,fields}.js` (owned by PM; read-only for others: request changes in your report).
`src/sim/**` must be pure JS (no three, no DOM) and deterministic: no Math.random/Date in sim.
Fixed step `DT = 1/120`. Rendering interpolates.

## Modules and owners (edit ONLY your files)
| Owner | Files |
|---|---|
| SIM | `src/sim/*`, `tests/sim*.test.mjs` |
| SURFACE | `src/render/surface/*` |
| WORLD | `src/render/world/*` |
| MODELS | `src/render/models/*`, `src/render/fx/*` |
| UI | `src/ui/*`, `src/audio/*`, `src/input.js` |
| PM | `index.html`, `src/main.js`, `src/camera.js`, `src/config/*`, `tools/*`, `tests/play*.mjs` |

### SIM exports
```js
// src/sim/vehicle.js
export class Vehicle { constructor(tractorDef); reset({x,z,yaw}); step(controls, load /*0..1.5 draft*/, dt);
  // state: x,z (REAR AXLE centre), yaw, v (signed m/s), steer (actual wheel angle, + = right), yawRate, artic (rad), rpm 0..1, throttle, load, slip 0..1, pitch, roll (body, rad), wheelAngle (rolling, rad), prev:{x,z,yaw,...} for interpolation
  hitch() /* -> {x,z} */ }
// src/sim/implement.js
export class ImplementSim { constructor(def); reset(vehicle); step(vehicle, controls, dt, events);
  // state: x,z,yaw (centre of WORKING LINE), wings: {[sectionId]: {t:0..1 unfold progress, angle: rad from flat (0 = flat/working), flex: rad spring overshoot}}, targetUnfold, lower 0..1 (1=down), targetLower, side +1/-1 (reversible plough), flip 0..1, working:boolean, load 0..1, prev
  toggleFold(); toggleLower(); 
  segments() /* -> [{a,b}] merged lateral intervals currently able to cut */
  strokes()  /* -> Stroke[] for the last step, [] when not cutting */ }
// Stroke = { l0:{x,z}, r0:{x,z}, l1:{x,z}, r1:{x,z}, a, b /*lateral extents*/, s0, s1 /*distance along pass*/, passId, side, def /*implement def*/, v }
// src/sim/field.js
export class FieldSim { constructor(fieldDef); reset(); cell=0.25; nx,nz,minX,minZ; state:Uint8Array /*0 outside,1 untilled,2 tilled,3 optional untilled (inside keepR),4 optional tilled,5 solid*/;
  dirty:boolean/region for minimap; paint(stroke) /* -> {fresh, overlap, optional} in m^2 */; get progress() /*0..1 of required area*/; tillable(x,z); stateAt(x,z); inside(x,z); remainingPatches() /* -> [{x,z,area}] biggest first, cheap+cached */;
  finishSlivers() /* fill leftover specks when progress is effectively complete */ }
// src/sim/assist.js
export class Assist { constructor(field); mode: 'off'|'soft'|'gps'; step(controls, vehicle, implement, dt) /* -> mutated steer; state: {engaged, side:'L'|'R', kind:'line'|'edge'|'orbit', error /*signed m, + = overlap*/, strength} */ }
// src/sim/score.js
export class Score { constructor(field); step(ctx, dt, events); stats: {area, overlapArea, efficiency, lineAccuracy, streak, multiplier, points, corners, orbits, time, distance}; }
// src/sim/collide.js : keep tractor + implement out of pole towers and gently inside the farm bounds (field + ~25 m)
// src/sim/simulation.js
export class Simulation { constructor({fieldDef, tractorDef, implementDef}); step(controls, dt); vehicle, implement, field, assist, score, events: [] /*drained by PM each frame*/, strokes: [] /*drained by PM each frame*/, time, finished; reset(); 
  recorder: compact path log so a whole run can be REPLAYED as a timelapse (makeReplay() -> object with step(dt)/state same shape as a Simulation) }
```
Events: `{type, x, z, ...}` with types `unfold-start|wing-down|unfold-done|fold-done|lower|lift|soil-enter|soil-exit|line {quality:0..1,error}|corner {quality}|orbit-start|orbit {quality,label}|bump {speed}|flip|milestone {pct}|complete {stats}`.

### SURFACE exports
```js
// src/render/surface/index.js
export function createSurface({ renderer, scene, fieldSim, fieldDef, quality /*'high'|'low'*/ })
 -> { paint(stroke), update({dt,time,camera,focus:{x,z,yaw,v}}), reset(), dispose(), sampleDebug? }
```
Owns everything INSIDE the field polygon: ground/crop/soil shading, 3D standing crop, pole pads (grass/bush foliage that gets trimmed). Receives shadows and works with the scene's lights.

### WORLD exports
```js
// src/render/world/index.js
export function createWorld({ renderer, scene, fieldDef, quality }) -> { sun /*DirectionalLight*/, update({dt,time,camera,focus}), dispose() }
```
Owns sky, light, fog, tone, everything OUTSIDE the polygon and all pole structures (turbine/pylon/oak). Must leave a hole (or sit >=0.05 m lower) where the field is.

### MODELS exports
```js
// src/render/models/index.js
export function createTractorModel(def) -> { group, update(state, dt), dispose() }      // origin: rear axle centre on ground, faces -z. state = Vehicle
export function createImplementModel(def, tractorDef) -> { group, update(implState, vehState, dt), dispose() } // origin: working line centre on ground, faces -z. Links back to hitch.
// PM sets group.position/rotation.y from interpolated poses; update() animates parts, incl. body pitch/roll, articulation, wheels, fold angles, flex, lift.
// src/render/fx/index.js
export function createFx({ scene, quality }) -> { emitSoil(x,z,yaw,width,v,segments), emitExhaust(x,y,z,load), burst(kind,x,z), update(dt,camera), reset(), dispose() }
```

### UI exports
```js
// src/input.js
export function createInput(target) -> { sample() /* -> {throttle:-1..1, steer:-1..1 (+right), brake:0..1, boost:boolean} */, on(action, fn), setTouch(bool), dispose() }
// actions: 'fold','lower','cruise','camera','assist','reset','pause','mute','timelapse','zoom'(delta)
// src/ui/index.js
export function createUI(root, api) -> { frame(view), event(ev), show(screen) }
// api: { tractors, implements, fields, start({fieldId,tractorId,implementId}), resume(), restart(), menu(), setAssist(m), setQuality(q), setMuted(b), replay(), input }
// view: { sim, speedKmh, timeScale, paused, assist, fps }   screens: 'title'|'hud'|'pause'|'complete'|'replay'
// src/audio/index.js
export function createAudio() -> { unlock(), frame({rpm,load,v,working,unfolding,timeScale}), event(ev), setMuted(b), suspend(), resume() }
```

## Feel targets (these are the product)
1. **Weight**: throttle has mass (0->work speed ~2.0 s light, ~3.5 s with gear in soil), engine lugs when tines bite then recovers, coasting is long, braking is firm. Never jerky, never floaty.
2. **Steering**: tap = small, precise correction; hold = progressively winds on to full lock; release = self-centres smoothly. A held turn is a PERFECT circle at constant speed. No drift from numerical noise: hands off = dead straight.
3. **Orbit**: 16 m implement, inside wing tip tracing the keepR=3.5 m circle means rear-axle radius ~11.5 m. This must be comfortably reachable at full work speed with steering in hand to spare, and easy to HOLD.
4. **Lines**: following the previous pass or field edge should feel magnetic but earned: soft assist only trims small errors when you're nearly aligned, never fights a deliberate input.
5. **Corners**: turn-in near an edge can land the implement end exactly along the boundary. Soil is clipped to the polygon so corners fill crisply.
6. **Unfold**: a mechanical event with anticipation, momentum, overshoot, thunk.
7. **Completion**: reaching 100% must be practical: no invisible single-cell misery. Highlight what is left, auto-finish specks.

## Dev workflow
`tools/shot.mjs` gives a private server + GPU headless Chrome per script. Make your own page in `dev/<module>.html` that loads `/bundle/dev/<module>.js`, and scripts `dev/<module>.mjs`. Screenshot to `dev/out/<module>-*.png`, LOOK at the images with Read, compare with the reference, iterate.
Keep scripts fast (each under ~1 min; run independent checks in parallel; stop your own browsers). Do not run global process kills. Do not install packages. Do not touch other owners' files. three is v0.188 (import * as THREE from 'three').
Performance budget: 60 fps at 1080p on integrated graphics in `low`, on a mid desktop GPU in `high`. Avoid per-frame allocations.
