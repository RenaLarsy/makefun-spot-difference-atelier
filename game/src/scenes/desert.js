// scenes/desert.js — "Oasis Market at Noon", the third picture.
// Striped tents, a resting camel and a well under palm shade. Differences
// hide in saddle blankets, lanterns, pots and the bunting overhead.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, cloud, sparkle, distantBird, glow, pictureFinish,
} from '../paint-kit.js';

function palm(ctx, x, baseY, height, lean, diffs, tag) {
  // curved trunk with ring marks
  ctx.strokeStyle = '#8a6844';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + lean * 0.3, baseY - height * 0.6, x + lean, baseY - height);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,58,40,0.6)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const px = x + lean * t * t;
    const py = baseY - height * t;
    strokeLine(ctx, px - 7, py, px + 7, py - 3, 'rgba(90,58,40,0.6)', 3);
  }
  const topX = x + lean;
  const topY = baseY - height;
  // fronds: the twin drops one frond from the left palm
  const fronds = 8;
  for (let i = 0; i < fronds; i++) {
    if (tag === 'left' && i === 6 && diffs.has('missing-frond')) continue;
    const a = (i / fronds) * Math.PI * 2 + 0.35;
    const len = 74 + (i % 3) * 12;
    const ex = topX + Math.cos(a) * len;
    const ey = topY + Math.sin(a) * len * 0.42 + 26;
    ctx.strokeStyle = i % 2 ? '#2e7d52' : '#37945f';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + Math.cos(a) * len * 0.6, topY + Math.sin(a) * len * 0.3 - 20, ex, ey);
    ctx.stroke();
  }
  // coconuts
  disc(ctx, topX - 9, topY + 10, 8, '#6b4a2f');
  if (!(tag === 'right' && diffs.has('missing-coconut'))) disc(ctx, topX + 10, topY + 12, 8, '#7d5636');
  disc(ctx, topX, topY + 17, 7.5, '#5b3a29');
}

function tent(ctx, x, y, w, stripe, diffs, tag) {
  // conical striped tent
  const apexX = x + w / 2;
  const apexY = y - 104;
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const x0 = x + (w / stripes) * i;
    const x1 = x + (w / stripes) * (i + 1);
    polygon(ctx, [[apexX, apexY], [x0, y], [x1, y]], i % 2 ? '#fdf0d8' : stripe);
  }
  polygon(ctx, [[apexX, apexY], [x, y], [x + w * 0.3, y]], 'rgba(120,60,30,0.18)');
  // finial flag; the twin repaints it
  strokeLine(ctx, apexX, apexY, apexX, apexY - 24, '#6b4a2f', 3.4);
  const flag = tag === 'left' && diffs.has('tent-flag') ? '#1f8a8c' : '#d64550';
  polygon(ctx, [[apexX, apexY - 24], [apexX + 24, apexY - 18], [apexX, apexY - 12]], flag);
  // doorway with rolled flaps
  polygon(ctx, [[apexX - 24, y], [apexX, y - 58], [apexX + 24, y]], '#4a2f22');
  polygon(ctx, [[apexX - 24, y], [apexX, y - 58], [apexX - 6, y]], '#8c4a3c');
  polygon(ctx, [[apexX + 24, y], [apexX, y - 58], [apexX + 6, y]], '#8c4a3c');
  // guy ropes and pegs
  strokeLine(ctx, x + 8, y - 30, x - 22, y + 6, '#a9764f', 2.6);
  strokeLine(ctx, x + w - 8, y - 30, x + w + 22, y + 6, '#a9764f', 2.6);
}

function camel(ctx, x, y, diffs) {
  // resting camel, legs folded, long neck up
  ellipse(ctx, x, y, 62, 30, '#d9a566');
  ellipse(ctx, x - 6, y - 26, 30, 20, '#e2b078');
  ellipse(ctx, x + 30, y - 22, 22, 16, '#e2b078');
  // folded legs
  roundRect(ctx, x - 52, y + 20, 44, 13, 6, '#c68f4e');
  roundRect(ctx, x + 14, y + 22, 46, 13, 6, '#c68f4e');
  // neck and head
  ctx.strokeStyle = '#d9a566';
  ctx.lineWidth = 21;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 48, y - 18);
  ctx.quadraticCurveTo(x + 76, y - 52, x + 72, y - 88);
  ctx.stroke();
  ellipse(ctx, x + 80, y - 94, 19, 12, '#e2b078');
  ellipse(ctx, x + 94, y - 90, 10, 8, '#d9a566');
  disc(ctx, x + 76, y - 98, 3, '#3a2a1c');
  polygon(ctx, [[x + 64, y - 104], [x + 72, y - 116], [x + 76, y - 102]], '#c68f4e');
  // bridle with a tassel
  strokeLine(ctx, x + 66, y - 92, x + 96, y - 88, '#b5533c', 3.4);
  disc(ctx, x + 70, y - 80, 5, '#f4c95d');
  // saddle blanket: the twin swaps its pattern colour
  const blanket = diffs.has('saddle-blanket') ? '#1f8a8c' : '#b5533c';
  polygon(ctx, [[x - 34, y - 38], [x + 26, y - 38], [x + 34, y + 2], [x - 42, y + 2]], blanket);
  polygon(ctx, [[x - 34, y - 38], [x + 26, y - 38], [x + 28, y - 26], [x - 36, y - 26]], '#f4c95d');
  for (let i = 0; i < 4; i++) {
    const dx = x - 26 + i * 17;
    polygon(ctx, [[dx, y - 16], [dx + 7, y - 8], [dx, y], [dx - 7, y - 8]], '#fdf0d8');
  }
  // tail
  ctx.strokeStyle = '#c68f4e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 60, y - 12);
  ctx.quadraticCurveTo(x - 78, y + 8, x - 72, y + 28);
  ctx.stroke();
  disc(ctx, x - 72, y + 32, 6, '#8a6844');
}

function paintDesert(ctx, diffs) {
  skyGradient(ctx, [[0, '#7ec8e3'], [0.45, '#bfe6f2'], [0.72, '#fdeecb'], [1, '#f7d9a0']]);
  glow(ctx, 540, 84, 110, 'rgba(255,220,130,0.75)');
  disc(ctx, 540, 84, 36, '#ffdf8a');
  disc(ctx, 540, 84, 29, '#fff0bc');
  cloud(ctx, 130, 70, 0.9, '#ffffff', '#e3f0f7');
  cloud(ctx, 350, 48, 0.7, '#ffffff', '#e3f0f7');
  distantBird(ctx, 226, 110, 11, '#5d7ba6');
  if (!diffs.has('missing-bird')) distantBird(ctx, 272, 92, 9, '#5d7ba6');
  distantBird(ctx, 452, 140, 10, '#5d7ba6');
  // dunes in three warm layers
  const dune = (baseY, amp, color, seed) => {
    const rand = seededRandom(seed);
    const phase = rand() * 6;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, SCENE_H);
    for (let x = 0; x <= SCENE_W; x += 8) ctx.lineTo(x, baseY + Math.sin(phase + x / 130) * amp);
    ctx.lineTo(SCENE_W, SCENE_H);
    ctx.closePath();
    ctx.fill();
  };
  dune(286, 20, '#eec27f', 3);
  dune(330, 16, '#e5ae62', 9);
  dune(392, 12, '#dda254', 15);
  // oasis pool with sparkle
  ellipse(ctx, 118, 436, 104, 26, '#57b8c9');
  ellipse(ctx, 118, 432, 92, 20, '#79cdd9');
  const rand = seededRandom(31);
  for (let i = 0; i < 16; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.5;
    roundRect(ctx, 40 + rand() * 156, 420 + rand() * 26, 10 + rand() * 18, 2.6, 1.3, '#ffffff');
  }
  ctx.globalAlpha = 1;
  // reeds at the pool edge
  for (let i = 0; i < 9; i++) {
    const rx = 26 + i * 22;
    ctx.strokeStyle = '#2e7d52';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(rx, 448);
    ctx.quadraticCurveTo(rx + 4, 420, rx + (i % 2 ? 10 : -6), 402 - (i % 3) * 7);
    ctx.stroke();
  }
  // palms framing the market
  palm(ctx, 66, 428, 218, 44, diffs, 'left');
  palm(ctx, 592, 420, 238, -52, diffs, 'right');
  // tents
  tent(ctx, 150, 392, 168, '#c65b39', diffs, 'left');
  tent(ctx, 420, 384, 150, '#2f7f7a', diffs, 'right');
  // bunting strung between the tents; the twin reorders two flags
  const buntA = [252, 300];
  const buntB = [470, 292];
  ctx.strokeStyle = '#8a6844';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(buntA[0], buntA[1]);
  ctx.quadraticCurveTo(361, 348, buntB[0], buntB[1]);
  ctx.stroke();
  const flagColors = ['#d64550', '#f4c95d', '#1f8a8c', '#e8846b', '#7d5a8c', '#37945f', '#d64550', '#f4c95d'];
  if (diffs.has('bunting-order')) [flagColors[2], flagColors[5]] = [flagColors[5], flagColors[2]];
  for (let i = 0; i < flagColors.length; i++) {
    const t = (i + 0.5) / flagColors.length;
    const fx = (1 - t) * (1 - t) * buntA[0] + 2 * (1 - t) * t * 361 + t * t * buntB[0];
    const fy = (1 - t) * (1 - t) * buntA[1] + 2 * (1 - t) * t * 348 + t * t * buntB[1];
    polygon(ctx, [[fx - 11, fy], [fx + 11, fy], [fx, fy + 24]], flagColors[i]);
  }
  // market rug with pots and fruit; one pot vanishes on the twin
  polygon(ctx, [[238, 452], [392, 452], [412, 476], [220, 476]], '#8c3b54');
  polygon(ctx, [[252, 456], [380, 456], [392, 472], [242, 472]], '#a64a66');
  const pot = (x, y, s, color) => {
    ellipse(ctx, x, y, s, s * 0.86, color);
    roundRect(ctx, x - s * 0.42, y - s * 1.05, s * 0.84, s * 0.4, 3, color);
  };
  pot(272, 448, 17, '#b5533c');
  pot(310, 452, 14, '#2f7f7a');
  if (!diffs.has('missing-pot')) pot(344, 446, 16, '#c98a3c');
  for (let i = 0; i < 5; i++) disc(ctx, 262 + i * 9, 428 - (i % 2) * 6, 6.5, i % 2 ? '#e8843c' : '#d64550');
  // hanging lanterns by the big tent; one goes dark
  const lantern = (x, y, lit) => {
    strokeLine(ctx, x, y - 26, x, y - 10, '#6b4a2f', 2.6);
    if (lit) glow(ctx, x, y + 4, 34, 'rgba(255,214,120,0.65)');
    roundRect(ctx, x - 9, y - 10, 18, 26, 7, lit ? '#ffd98a' : '#9a8a76');
    roundRect(ctx, x - 11, y - 14, 22, 6, 3, '#8c4a3c');
    roundRect(ctx, x - 11, y + 14, 22, 6, 3, '#8c4a3c');
  };
  lantern(196, 352, true);
  lantern(330, 344, !diffs.has('dark-lantern'));
  // the resting camel and a water jar
  camel(ctx, 472, 430, diffs);
  pot(566, 452, 15, '#8c5a3c');
  sparkle(ctx, 404, 150, 6, 'rgba(255,255,255,0.9)');
  pictureFinish(ctx, 777);
}

export const desertScene = {
  id: 'desert',
  name: 'Oasis Market at Noon',
  place: 'Level 3 · tents, palms and a patient camel',
  paint: paintDesert,
  differences: [
    { id: 'missing-frond', x: 132, y: 196, r: 38, label: 'a palm frond fell' },
    { id: 'missing-coconut', x: 550, y: 194, r: 28, label: 'a coconut dropped' },
    { id: 'tent-flag', x: 246, y: 276, r: 28, label: 'the tent flag changed colour' },
    { id: 'bunting-order', x: 361, y: 330, r: 44, label: 'two bunting flags swapped places' },
    { id: 'saddle-blanket', x: 468, y: 412, r: 38, label: 'the camel’s blanket changed colour' },
    { id: 'missing-pot', x: 344, y: 446, r: 28, label: 'a market pot vanished' },
    { id: 'dark-lantern', x: 330, y: 348, r: 28, label: 'a lantern went dark' },
    { id: 'missing-bird', x: 272, y: 92, r: 26, label: 'a bird flew off' },
  ],
};
