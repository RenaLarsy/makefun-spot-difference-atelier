// campaign.js — the thirteen pictures in order, how many differences each level
// hides, how long the clock allows, and what each difficulty changes.
// Early levels hide the obvious changes; later levels keep the subtle ones.

import { harborScene } from './scenes/harbor.js';
import { alpineScene } from './scenes/alpine.js';
import { desertScene } from './scenes/desert.js';
import { neonCityScene } from './scenes/neon-city.js';
import { forestScene } from './scenes/forest.js';
import { reefScene } from './scenes/reef.js';
import { winterMarketScene } from './scenes/winter-market.js';
import { observatoryScene } from './scenes/observatory.js';
import { glasshouseScene } from './scenes/glasshouse.js';
import { bookTrainScene } from './scenes/book-train.js';
import { kiteFestivalScene } from './scenes/kite-festival.js';
import { moonlitCarouselScene } from './scenes/moonlit-carousel.js';
import { sunriseRegattaScene } from './scenes/sunrise-regatta.js';

export const SCENES = [
  harborScene, alpineScene, desertScene, neonCityScene,
  forestScene, reefScene, winterMarketScene, observatoryScene,
  glasshouseScene, bookTrainScene, kiteFestivalScene, moonlitCarouselScene,
  sunriseRegattaScene,
];

/** Differences hidden and seconds allowed, per level (index = level - 1). */
export const LEVEL_PLAN = [
  { differences: 6, seconds: 150 },
  { differences: 7, seconds: 150 },
  { differences: 7, seconds: 140 },
  { differences: 8, seconds: 140 },
  { differences: 8, seconds: 130 },
  { differences: 9, seconds: 130 },
  { differences: 9, seconds: 125 },
  { differences: 10, seconds: 125 },
  { differences: 10, seconds: 120 },
  { differences: 10, seconds: 115 },
  { differences: 10, seconds: 110 },
  { differences: 10, seconds: 105 },
  { differences: 10, seconds: 100 },
];

export const DIFFICULTIES = {
  cozy: {
    id: 'cozy',
    name: 'Cozy',
    blurb: 'Generous clock, 4 hints, gentle misses, lazy combo.',
    timeScale: 1.45,
    hints: 4,
    comboWindowSeconds: 18,
    missPenaltySeconds: 3,
    scoreScale: 1,
  },
  classic: {
    id: 'classic',
    name: 'Classic',
    blurb: 'The intended hunt: 3 hints, misses cost 5 seconds.',
    timeScale: 1,
    hints: 3,
    comboWindowSeconds: 13,
    missPenaltySeconds: 5,
    scoreScale: 1.5,
  },
  sharp: {
    id: 'sharp',
    name: 'Sharp Eye',
    blurb: 'Tight clock, 2 hints, misses cost 8 seconds, double score.',
    timeScale: 0.72,
    hints: 2,
    comboWindowSeconds: 9,
    missPenaltySeconds: 8,
    scoreScale: 2.2,
  },
};

/**
 * Pick which differences a level hides. The scene lists run roughly
 * obvious-to-subtle, so early levels take a spread from the front and
 * later levels reach deeper into the subtle end of the list.
 */
export function chooseDifferences(scene, count, levelIndex) {
  const all = scene.differences;
  if (count >= all.length) return [...all];
  const picked = [];
  const stride = all.length / count;
  const offset = Math.min(levelIndex * 0.35, stride - 0.01);
  for (let i = 0; i < count; i++) {
    picked.push(all[Math.floor(offset + i * stride) % all.length]);
  }
  return [...new Map(picked.map((d) => [d.id, d])).values()];
}

/** Star rating for a cleared level: speed, accuracy and hints saved. */
export function starsForLevel({ secondsLeft, secondsTotal, mistakes, hintsUsed }) {
  let stars = 1;
  if (secondsLeft >= secondsTotal * 0.28) stars++;
  if (mistakes <= 2 && hintsUsed <= 1) stars++;
  return stars;
}
