// Ground plane is y=0. x = east(right), z = south(+)/north(-). yaw 0 faces north (-z); positive yaw turns LEFT (three.js rotation.y).
// polygon: CCW or CW list of [x,z]. obstacles: poles with towerR (solid) and keepR (ring you are expected to till up to; ground inside keepR is optional).
// pad: half-size of the square grass/bush pad around the pole, which the implement trims into a circle.
export const FIELDS = [
  { id: 'windrow', name: 'Turbine Row', blurb: 'Six turbines beside a farm track. Orbit every one.', size: 'Large',
    polygon: [[-50, 145], [-50, -145], [50, -145], [50, 145]],
    start: { x: -42, z: 144.2, yaw: 0 },
    obstacles: [105, 63, 21, -21, -63, -105].map((z, i) => ({ type: 'turbine', x: -30.5, z, towerR: 1.5, keepR: 3.5, pad: 4.6, bushy: [1, 0, 1, 1, 0, 1][i] })),
    crop: 'wheat', cropAngle: 0,
    scenery: { trackSide: 'west', neighbours: { west: 'orange', east: 'wheat', north: 'village', south: 'ripe' } } },
  { id: 'paddock', name: 'Home Paddock', blurb: 'A small square with one pole in the middle. Learn the orbit here.', size: 'Small',
    polygon: [[-40, 32], [-40, -32], [40, -32], [40, 32]],
    start: { x: -32, z: 31.2, yaw: 0 },
    obstacles: [{ type: 'turbine', x: 0, z: 0, towerR: 1.5, keepR: 3.5, pad: 4.6, bushy: 1 }],
    crop: 'wheat', cropAngle: 0,
    scenery: { trackSide: 'west', neighbours: { west: 'orange', east: 'ripe', north: 'soil', south: 'grass' } } },
  { id: 'dogleg', name: 'Dogleg Hollow', blurb: 'Angled corners, a kinked edge, two pylons and an old oak.', size: 'Medium',
    polygon: [[-70, 60], [-70, -20], [-38, -72], [44, -72], [72, -34], [72, 60]],
    start: { x: -62, z: 59.2, yaw: 0 },
    obstacles: [{ type: 'pylon', x: -18, z: -14, towerR: 1.6, keepR: 3.5, pad: 4.2, bushy: 0 }, { type: 'pylon', x: 34, z: -30, towerR: 1.6, keepR: 3.5, pad: 4.2, bushy: 0 }, { type: 'oak', x: 30, z: 26, towerR: 1.3, keepR: 5.0, pad: 5.6, bushy: 1 }],
    crop: 'stubble', cropAngle: 0,
    scenery: { trackSide: 'south', neighbours: { west: 'ripe', east: 'orange', north: 'soil', south: 'orange' } } },
];
