// What counts as a moment. Shared by the HUD and the sound so they always agree on what is big and what is a tick.
import { SCORE_TUNE } from '../sim/score.js';
/** Good lines arrive every 20 m, so only these counts in a row get a full callout. */
export const streakMark = (n) => n === 5 || n === 10 || n === 25 || (n >= 50 && n % 50 === 0);
export const fullOrbit = (e) => (e.turns ?? 1) >= 0.97 && e.label !== 'ARC';
/** 3 perfect, 2 clean, 1 passable, 0 not worth mentioning */
export const tier = (q) => (q >= 0.92 ? 3 : q >= 0.75 ? 2 : q >= 0.5 ? 1 : 0);
/** Average distance from the ideal line in metres, recovered from the quality the sim reports (its signed error can cancel out). */
export const meanOff = (q) => (1 - q) * SCORE_TUNE.lineTol;
