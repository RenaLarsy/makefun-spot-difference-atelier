// scenes/harbor.js — "Harbor at First Light", the opening picture.
// A lighthouse, fishing boats and a pier cottage at dawn. The twin panel
// repaints this same scene with a chosen set of difference ids switched on;
// each difference is a small, fair change hidden in a busy part of the art.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, cloud, sparkle, scatterStars, distantBird,
  windowPane, waveBand, glow, pictureFinish,
} from '../paint-kit.js';

function sailboat(ctx, x, y, scale, hull, sail, flagColor) {
  // hull
  polygon(ctx, [
    [x - 34 * scale, y], [x + 34 * scale, y],
    [x + 24 * scale, y + 13 * scale], [x - 24 * scale, y + 13 * scale],
  ], hull);
  roundRect(ctx, x - 36 * scale, y - 4 * scale, 72 * scale, 6 * scale, 3 * scale, '#f4e3c8');
  // mast and sails
  strokeLine(ctx, x, y - 2 * scale, x, y - 66 * scale, '#4a3226', 3 * scale);
  polygon(ctx, [[x + 3 * scale, y - 64 * scale], [x + 3 * scale, y - 6 * scale], [x + 30 * scale, y - 6 * scale]], sail);
  polygon(ctx, [[x - 3 * scale, y - 58 * scale], [x - 3 * scale, y - 6 * scale], [x - 24 * scale, y - 6 * scale]], '#fff6e6');
  polygon(ctx, [[x, y - 66 * scale], [x + 16 * scale, y - 61 * scale], [x, y - 56 * scale]], flagColor);
  // reflection
  ctx.globalAlpha = 0.22;
  ellipse(ctx, x, y + 24 * scale, 34 * scale, 5 * scale, hull);
  ctx.globalAlpha = 1;
}

function lighthouse(ctx, x, baseY, diffs) {
  const band = diffs.has('lighthouse-band') ? '#1f8a8c' : '#d64550';
  // rocky point
  polygon(ctx, [[x - 74, baseY + 26], [x - 40, baseY - 8], [x + 6, baseY - 16], [x + 52, baseY + 2], [x + 78, baseY + 26]], '#3d4a63');
  polygon(ctx, [[x - 40, baseY - 8], [x + 6, baseY - 16], [x + 20, baseY + 8], [x - 22, baseY + 10]], '#55678a');
  // tapered tower with painted bands
  const topY = baseY - 196;
  const bands = ['#fdf6ec', band, '#fdf6ec', band, '#fdf6ec'];
  for (let i = 0; i < bands.length; i++) {
    const t0 = i / bands.length;
    const t1 = (i + 1) / bands.length;
    const y0 = baseY - 8 - t0 * (baseY - 8 - topY);
    const y1 = baseY - 8 - t1 * (baseY - 8 - topY);
    const w0 = 30 - t0 * 11;
    const w1 = 30 - t1 * 11;
    polygon(ctx, [[x - w0, y0], [x + w0, y0], [x + w1, y1], [x - w1, y1]], bands[i]);
  }
  // gallery, lamp room and roof
  roundRect(ctx, x - 27, topY - 8, 54, 9, 3, '#2c3550');
  glow(ctx, x, topY - 26, 58, 'rgba(255,216,130,0.55)');
  roundRect(ctx, x - 15, topY - 40, 30, 32, 4, '#ffe9a8');
  strokeLine(ctx, x - 15, topY - 24, x + 15, topY - 24, '#2c3550', 3);
  strokeLine(ctx, x, topY - 40, x, topY - 8, '#2c3550', 3);
  polygon(ctx, [[x - 21, topY - 40], [x + 21, topY - 40], [x, topY - 62]], '#2c3550');
  disc(ctx, x, topY - 65, 4, '#2c3550');
  // light beam sweeping over the water
  ctx.globalAlpha = 0.16;
  polygon(ctx, [[x + 12, topY - 30], [x + 250, topY + 66], [x + 250, topY + 118], [x + 12, topY - 14]], '#ffe9a8');
  ctx.globalAlpha = 1;
  // door and one small window
  roundRect(ctx, x - 8, baseY - 42, 16, 34, 7, '#2c3550');
  windowPane(ctx, x - 6, baseY - 128, 12, 16, true, '#2c3550');
}

function pierCottage(ctx, x, y, diffs) {
  // walls and roof
  roundRect(ctx, x, y, 132, 84, 4, '#f2dfc4');
  polygon(ctx, [[x - 12, y + 4], [x + 66, y - 44], [x + 144, y + 4]], '#8c4a3c');
  polygon(ctx, [[x - 12, y + 4], [x + 66, y - 44], [x + 78, y + 4]], '#a85a48');
  roundRect(ctx, x + 96, y - 40, 18, 34, 2, '#7a5a4a');
  // striped awning over the shopfront
  const awning = diffs.has('awning-stripes') ? '#1f8a8c' : '#d64550';
  for (let i = 0; i < 6; i++) {
    polygon(ctx, [
      [x + 10 + i * 19, y + 34], [x + 29 + i * 19, y + 34],
      [x + 33 + i * 19, y + 50], [x + 6 + i * 19, y + 50],
    ], i % 2 ? '#fdf6ec' : awning);
  }
  // windows: the twin leaves one dark
  windowPane(ctx, x + 16, y + 56, 24, 22, true, '#6b4a36');
  windowPane(ctx, x + 54, y + 56, 24, 22, !diffs.has('cottage-window'), '#6b4a36');
  // door with a round porthole
  roundRect(ctx, x + 94, y + 44, 28, 40, 10, '#2f6f6a');
  disc(ctx, x + 108, y + 58, 7, '#ffe9a8');
  disc(ctx, x + 116, y + 68, 2.6, '#f4c95d');
  // hanging sign
  strokeLine(ctx, x + 66, y - 6, x + 66, y + 8, '#4a3226', 3);
  roundRect(ctx, x + 40, y + 8, 52, 20, 5, '#2c3550');
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(diffs.has('pier-sign') ? 'PIER 6' : 'PIER 9', x + 66, y + 23);
}

function paintHarbor(ctx, diffs) {
  skyGradient(ctx, [[0, '#2b3a67'], [0.42, '#7d5a8c'], [0.68, '#e8846b'], [0.82, '#f7b267']]);
  scatterStars(ctx, 41, 70, 150, '#fff3d6');
  // rising sun and its halo (the twin hides a cloud across it)
  glow(ctx, 452, 268, 130, 'rgba(255,183,102,0.65)');
  disc(ctx, 452, 268, 40, '#ffd98a');
  disc(ctx, 452, 268, 33, '#ffeec2');
  cloud(ctx, 120, 74, 1.05, '#8d7bb5', '#6f5d99');
  cloud(ctx, 330, 52, 0.8, '#a58bc0', '#826da6');
  cloud(ctx, 560, 96, 0.9, '#c98ba6', '#a96f8c');
  if (diffs.has('sun-cloud')) cloud(ctx, 452, 258, 0.95, '#f2a48b', '#d9826b');
  // gulls: one goes missing on the twin
  const gulls = [[196, 128, 13], [238, 106, 10], [282, 138, 12], [520, 150, 11], [566, 128, 9]];
  gulls.forEach(([x, y, s], i) => {
    if (i === 2 && diffs.has('missing-gull')) return;
    distantBird(ctx, x, y, s, '#2c3550');
  });
  // far headland and sea
  polygon(ctx, [[0, 292], [120, 258], [250, 284], [330, 300], [0, 316]], '#46557c');
  waveBand(ctx, 308, 5, 150, '#2e5f7a', 7);
  waveBand(ctx, 336, 6, 190, '#35708c', 13);
  // sun path glitter on the water
  const rand = seededRandom(99);
  for (let i = 0; i < 46; i++) {
    const y = 318 + rand() * 128;
    const spread = 14 + (y - 318) * 0.55;
    const x = 452 + (rand() - 0.5) * 2 * spread;
    ctx.globalAlpha = 0.25 + rand() * 0.55;
    roundRect(ctx, x, y, 8 + rand() * 22, 2.6, 1.3, '#ffd98a');
  }
  ctx.globalAlpha = 1;
  // boats at anchor
  sailboat(ctx, 300, 356, 0.92, '#b5533c', '#fdf0d8', diffs.has('boat-flag') ? '#1f8a8c' : '#f4c95d');
  sailboat(ctx, 516, 398, 1.12, '#2f6f6a', '#ffe9c9', '#d64550');
  if (!diffs.has('missing-boat')) sailboat(ctx, 168, 402, 0.72, '#46648c', '#f6e7ce', '#e8846b');
  // buoy bobbing near the channel
  const buoy = diffs.has('buoy-color') ? '#f4c95d' : '#d64550';
  polygon(ctx, [[392, 430], [408, 430], [403, 404], [397, 404]], buoy);
  roundRect(ctx, 391, 416, 18, 6, 2, '#fdf6ec');
  disc(ctx, 400, 400, 4.5, buoy);
  ellipse(ctx, 400, 436, 22, 4, 'rgba(255,255,255,0.25)');
  // pier boards, posts and crates
  polygon(ctx, [[0, 452], [268, 438], [268, 480], [0, 480]], '#6b4a36');
  for (let i = 0; i < 7; i++) strokeLine(ctx, 8 + i * 38, 450 - i * 1.6, 8 + i * 38, 480, '#54382a', 3);
  for (const px of [36, 128, 224]) roundRect(ctx, px, 428, 10, 34, 3, '#54382a');
  const crate = (x, y, s) => {
    roundRect(ctx, x, y, s, s, 3, '#a9764f');
    strokeLine(ctx, x, y, x + s, y + s, '#7d5636', 3);
    strokeLine(ctx, x + s, y, x, y + s, '#7d5636', 3);
  };
  crate(196, 404, 34);
  crate(232, 412, 28);
  if (!diffs.has('missing-crate')) crate(208, 372, 30);
  // barrels and a coiled rope
  roundRect(ctx, 150, 412, 26, 34, 8, '#7d5636');
  strokeLine(ctx, 150, 422, 176, 422, '#54382a', 3);
  strokeLine(ctx, 150, 436, 176, 436, '#54382a', 3);
  ctx.strokeStyle = '#d9b380';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(96, 440, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(96, 440, 8, 0, Math.PI * 2);
  ctx.stroke();
  // cottage on the pier, lighthouse on its rock
  pierCottage(ctx, 18, 330, diffs);
  lighthouse(ctx, 596, 330, diffs);
  // sparkles in the dawn air
  sparkle(ctx, 352, 196, 7, 'rgba(255,240,200,0.9)');
  sparkle(ctx, 96, 210, 5, 'rgba(255,240,200,0.8)');
  if (!diffs.has('missing-sparkle')) sparkle(ctx, 588, 196, 8.5, 'rgba(255,240,200,0.95)');
  pictureFinish(ctx, 1234);
}

export const harborScene = {
  id: 'harbor',
  name: 'Harbor at First Light',
  place: 'Level 1 · the pier wakes up',
  paint: paintHarbor,
  differences: [
    { id: 'lighthouse-band', x: 596, y: 238, r: 34, label: 'the lighthouse bands changed colour' },
    { id: 'sun-cloud', x: 452, y: 262, r: 44, label: 'a cloud drifted across the sun' },
    { id: 'missing-gull', x: 282, y: 138, r: 26, label: 'one gull flew away' },
    { id: 'missing-boat', x: 168, y: 382, r: 40, label: 'a sailboat left the harbour' },
    { id: 'boat-flag', x: 316, y: 300, r: 26, label: 'the pennant changed colour' },
    { id: 'buoy-color', x: 400, y: 416, r: 26, label: 'the buoy was repainted' },
    { id: 'missing-crate', x: 223, y: 387, r: 30, label: 'a crate vanished from the stack' },
    { id: 'cottage-window', x: 84, y: 397, r: 26, label: 'a cottage window went dark' },
    { id: 'pier-sign', x: 84, y: 348, r: 32, label: 'the pier sign renumbered itself' },
    { id: 'awning-stripes', x: 84, y: 372, r: 36, label: 'the awning stripes changed colour' },
    { id: 'missing-sparkle', x: 588, y: 196, r: 24, label: 'a dawn sparkle faded' },
  ],
};
