// All units SI (m, s, rad, kg, kW). Tuned for feel first, realism second.
// slide: how far the tail hangs out on the e-brake (rad); slideQuick: how fast it gets there (1 = ordinary).
export const TRACTORS = [
  { id: 'verdant', name: 'Verdant 370', tag: 'All-rounder', blurb: 'Balanced row-crop power. Planted, precise, forgiving.',
    colors: { body: '#19c52a', dark: '#0d5a1c', accent: '#ffd21f', rim: '#ffd21f', cab: '#10161a' },
    drive: 'wheels', articulated: false, duals: false, length: 5.6, width: 2.6, wheelbase: 3.05, rearAxleToHitch: 1.25, frontOverhang: 1.3,
    maxSpeed: 12.5, workSpeed: 9.0, reverseSpeed: 4.5, mass: 12500, power: 272, maxSteer: 0.62, steerRate: 1.7, steerReturn: 2.4, slide: 0.95, slideQuick: 1 },
  { id: 'bluebell', name: 'Bluebell 120', tag: 'Nimble', blurb: 'Light, eager and quick to turn. Struggles with the wide gear.',
    colors: { body: '#2f6fe0', dark: '#173a80', accent: '#f3f6fa', rim: '#f3f6fa', cab: '#141a22' },
    drive: 'wheels', articulated: false, duals: false, length: 4.3, width: 2.2, wheelbase: 2.45, rearAxleToHitch: 1.0, frontOverhang: 0.95,
    maxSpeed: 11.0, workSpeed: 8.0, reverseSpeed: 4.5, mass: 5600, power: 110, maxSteer: 0.78, steerRate: 2.4, steerReturn: 3.2, slide: 1.1, slideQuick: 1.25 },
  { id: 'goliath', name: 'Goliath 620 Artic', tag: 'Heavyweight', blurb: 'Bends in the middle. Enormous pull, enormous momentum.',
    colors: { body: '#e8b21a', dark: '#5b4408', accent: '#1d1d1d', rim: '#2a2a2a', cab: '#15130c' },
    drive: 'wheels', articulated: true, duals: true, length: 7.4, width: 3.9, wheelbase: 3.9, rearAxleToHitch: 1.55, frontOverhang: 2.0,
    maxSpeed: 11.5, workSpeed: 9.5, reverseSpeed: 4.0, mass: 25500, power: 462, maxSteer: 0.70, steerRate: 1.6, steerReturn: 2.2, slide: 0.82, slideQuick: 0.72 },
  { id: 'rustler', name: 'Rustler 450 Trac', tag: 'Tracks', blurb: 'Rubber tracks. Glued to its line, turns with calm authority.',
    colors: { body: '#d8322a', dark: '#5d120e', accent: '#e9e4da', rim: '#33302c', cab: '#17110f' },
    drive: 'tracks', articulated: false, duals: false, length: 6.1, width: 3.0, wheelbase: 3.0, rearAxleToHitch: 1.35, frontOverhang: 1.2,
    maxSpeed: 11.0, workSpeed: 9.5, reverseSpeed: 4.5, mass: 19000, power: 336, maxSteer: 0.58, steerRate: 1.65, steerReturn: 2.3, slide: 0.66, slideQuick: 0.85 }, // tracks let go last
];
