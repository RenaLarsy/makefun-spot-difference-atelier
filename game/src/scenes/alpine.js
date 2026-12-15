// scenes/alpine.js — "Alpine Village at Dusk", the second picture.
// Snowy chalets, a clock tower and a snowman under a crescent moon.
// Differences hide in smoke, scarves, icicles and the tower clock.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, cloud, sparkle, scatterStars, pineTree,
  windowPane, glow, pictureFinish,
} from '../paint-kit.js';

function chalet(ctx, x, y, w, wall, roof, diffs, tag) {
  roundRect(ctx, x, y, w, 86, 4, wall);
  // timber beams
  for (let i = 1; i < 4; i++) strokeLine(ctx, x + (w / 4) * i, y + 4, x + (w / 4) * i, y + 82, 'rgba(90,58,40,0.55)', 4);
  strokeLine(ctx, x + 2, y + 42, x + w - 2, y + 42, 'rgba(90,58,40,0.55)', 4);
  // steep snowy roof
  polygon(ctx, [[x - 14, y + 6], [x + w / 2, y - 52], [x + w + 14, y + 6]], roof);
  polygon(ctx, [[x - 14, y + 6], [x + w / 2, y - 52], [x + w / 2 + 16, y + 6]], 'rgba(255,255,255,0.16)');
  polygon(ctx, [[x + w / 2 - 34, y - 30], [x + w / 2, y - 52], [x + w / 2 + 34, y - 30], [x + w / 2 + 18, y - 22], [x + w / 2, y - 30], [x + w / 2 - 18, y - 22]], '#f4f8ff');
  // icicles along the eave; the twin melts the middle one
  const icicles = 7;
  for (let i = 0; i < icicles; i++) {
    if (tag === 'left' && i === 3 && diffs.has('missing-icicle')) continue;
    const ix = x + 6 + i * ((w - 12) / (icicles - 1));
    polygon(ctx, [[ix - 3.4, y + 6], [ix + 3.4, y + 6], [ix, y + 6 + 13 + (i % 3) * 4]], 'rgba(205,232,255,0.92)');
  }
  // chimney and curling smoke
  roundRect(ctx, x + w - 34, y - 46, 17, 34, 2, '#7a5a4a');
  roundRect(ctx, x + w - 37, y - 52, 23, 8, 3, '#f4f8ff');
  if (!(tag === 'left' && diffs.has('missing-smoke'))) {
    ctx.globalAlpha = 0.75;
    ellipse(ctx, x + w - 24, y - 66, 11, 8, '#dfe9f7');
    ellipse(ctx, x + w - 12, y - 84, 15, 10, '#dfe9f7');
    ellipse(ctx, x + w + 4, y - 104, 19, 12, '#dfe9f7');
    ctx.globalAlpha = 1;
  }
  // door and windows
  roundRect(ctx, x + w / 2 - 13, y + 44, 26, 42, 9, '#5b3a29');
  disc(ctx, x + w / 2 + 7, y + 66, 2.6, '#f4c95d');
  windowPane(ctx, x + 14, y + 18, 22, 24, true, '#5b3a29');
  windowPane(ctx, x + w - 36, y + 18, 22, 24, true, '#5b3a29');
  windowPane(ctx, x + 14, y + 54, 22, 22, !(tag === 'right' && diffs.has('chalet-window')), '#5b3a29');
  // flower box under the top window
  roundRect(ctx, x + 10, y + 44, 30, 8, 3, '#8c4a3c');
  for (let i = 0; i < 4; i++) disc(ctx, x + 16 + i * 7, y + 43, 3.4, i % 2 ? '#e86a92' : '#f4c95d');
}

function clockTower(ctx, x, y, diffs) {
  roundRect(ctx, x, y, 64, 168, 4, '#e8dcc8');
  for (let i = 0; i < 5; i++) strokeLine(ctx, x + 4, y + 34 + i * 32, x + 60, y + 34 + i * 32, 'rgba(122,90,74,0.4)', 3);
  polygon(ctx, [[x - 8, y + 4], [x + 32, y - 58], [x + 72, y + 4]], '#3d5a80');
  polygon(ctx, [[x + 14, y - 26], [x + 32, y - 58], [x + 50, y - 26], [x + 32, y - 36]], '#f4f8ff');
  disc(ctx, x + 32, y - 64, 4.5, '#f4c95d');
  // clock face; the twin sets it an hour later
  disc(ctx, x + 32, y + 40, 24, '#fdf6ec');
  ctx.strokeStyle = '#2c3550';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(x + 32, y + 40, 24, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, x + 32 + Math.sin(a) * 19, y + 40 - Math.cos(a) * 19, 1.7, '#2c3550');
  }
  const hourAngle = diffs.has('clock-hour') ? (7.1 / 12) * Math.PI * 2 : (6.1 / 12) * Math.PI * 2;
  strokeLine(ctx, x + 32, y + 40, x + 32 + Math.sin(hourAngle) * 12, y + 40 - Math.cos(hourAngle) * 12, '#2c3550', 4);
  strokeLine(ctx, x + 32, y + 40, x + 32 + Math.sin(0.5) * 17, y + 40 - Math.cos(0.5) * 17, '#d64550', 3);
  disc(ctx, x + 32, y + 40, 3, '#2c3550');
  // arched belfry window and door
  roundRect(ctx, x + 21, y + 78, 22, 34, 11, '#2c3e57');
  disc(ctx, x + 32, y + 92, 7, '#f4c95d');
  roundRect(ctx, x + 19, y + 126, 26, 42, 11, '#5b3a29');
}

function snowman(ctx, x, y, diffs) {
  ellipse(ctx, x, y + 34, 40, 10, 'rgba(160,190,230,0.5)');
  disc(ctx, x, y + 14, 27, '#f7fbff');
  disc(ctx, x, y - 22, 19, '#ffffff');
  disc(ctx, x - 6, y - 26, 2.6, '#2c3550');
  disc(ctx, x + 6, y - 26, 2.6, '#2c3550');
  polygon(ctx, [[x, y - 22], [x + 17, y - 19], [x, y - 17]], '#e8843c');
  for (let i = 0; i < 3; i++) disc(ctx, x, y + 4 + i * 11, 2.8, '#2c3550');
  // scarf: the twin swaps its colour
  const scarf = diffs.has('snowman-scarf') ? '#1f8a8c' : '#d64550';
  roundRect(ctx, x - 17, y - 10, 34, 10, 5, scarf);
  roundRect(ctx, x + 7, y - 2, 11, 26, 4, scarf);
  strokeLine(ctx, x + 9, y + 24, x + 9, y + 30, scarf, 2.4);
  strokeLine(ctx, x + 14, y + 24, x + 14, y + 30, scarf, 2.4);
  // twig arms and a bobble hat
  strokeLine(ctx, x - 24, y + 8, x - 48, y - 12, '#5b3a29', 4);
  strokeLine(ctx, x - 42, y - 6, x - 50, y - 16, '#5b3a29', 3);
  strokeLine(ctx, x + 24, y + 8, x + 46, y - 16, '#5b3a29', 4);
  ctx.fillStyle = '#3d5a80';
  ctx.beginPath();
  ctx.arc(x, y - 34, 17, Math.PI, 0);
  ctx.fill();
  roundRect(ctx, x - 19, y - 38, 38, 8, 4, '#d64550');
  disc(ctx, x, y - 52, 6, '#f4f8ff');
}

function paintAlpine(ctx, diffs) {
  skyGradient(ctx, [[0, '#1d2a52'], [0.5, '#3d5a80'], [0.78, '#8fb6d9'], [1, '#d9ecf7']]);
  scatterStars(ctx, 77, 110, 190, '#ffffff');
  // crescent moon; the twin flips it
  glow(ctx, 96, 78, 74, 'rgba(255,240,200,0.5)');
  disc(ctx, 96, 78, 30, '#fdf3d0');
  disc(ctx, 96 + (diffs.has('moon-flip') ? -13 : 13), 70, 26, '#27355e');
  cloud(ctx, 300, 66, 0.85, 'rgba(190,210,240,0.85)', 'rgba(150,175,220,0.85)');
  cloud(ctx, 540, 104, 0.75, 'rgba(190,210,240,0.8)', 'rgba(150,175,220,0.8)');
  // mountain wall with snowy shoulders
  polygon(ctx, [[0, 300], [110, 168], [210, 262], [320, 140], [440, 268], [540, 176], [640, 286], [640, 480], [0, 480]], '#5d7ba6');
  polygon(ctx, [[110, 168], [142, 208], [118, 200], [96, 214], [78, 198]], '#eef6ff');
  polygon(ctx, [[320, 140], [360, 188], [330, 178], [306, 194], [284, 176]], '#eef6ff');
  polygon(ctx, [[540, 176], [572, 214], [548, 206], [526, 220], [508, 204]], '#eef6ff');
  polygon(ctx, [[0, 340], [180, 286], [380, 330], [640, 300], [640, 480], [0, 480]], '#7d9cc4');
  // snowy village ground
  polygon(ctx, [[0, 372], [220, 352], [460, 366], [640, 356], [640, 480], [0, 480]], '#eef6ff');
  ellipse(ctx, 320, 452, 330, 42, '#ffffff');
  // pine forest edges; the twin grows one extra tree
  pineTree(ctx, 30, 396, 128, ['#1f4d3a', '#27634a', '#1f4d3a', '#2f7355'], '#eef6ff');
  pineTree(ctx, 72, 408, 96, ['#27634a', '#1f4d3a', '#2f7355', '#27634a'], '#eef6ff');
  if (diffs.has('extra-pine')) pineTree(ctx, 586, 404, 104, ['#1f4d3a', '#2f7355', '#27634a', '#1f4d3a'], '#eef6ff');
  pineTree(ctx, 620, 412, 122, ['#27634a', '#1f4d3a', '#27634a', '#2f7355'], '#eef6ff');
  // buildings
  chalet(ctx, 96, 316, 128, '#f0d9b8', '#8c4a3c', diffs, 'left');
  clockTower(ctx, 288, 252, diffs);
  chalet(ctx, 396, 316, 128, '#e6cfae', diffs.has('roof-color') ? '#3d5a80' : '#7a3f34', diffs, 'right');
  // fence with a missing post on the twin
  for (let i = 0; i < 8; i++) {
    if (i === 5 && diffs.has('fence-post')) continue;
    roundRect(ctx, 118 + i * 26, 424, 7, 30, 3, '#8a6844');
  }
  strokeLine(ctx, 114, 434, 310, 434, '#8a6844', 5);
  strokeLine(ctx, 114, 446, 310, 446, '#8a6844', 5);
  // lamp posts with warm halos; one lamp dies on the twin
  const lamp = (x, y, lit) => {
    strokeLine(ctx, x, y, x, y - 56, '#2c3550', 5);
    if (lit) glow(ctx, x, y - 66, 40, 'rgba(255,214,120,0.6)');
    roundRect(ctx, x - 8, y - 78, 16, 22, 5, lit ? '#ffe9a8' : '#5d6b85');
    polygon(ctx, [[x - 12, y - 78], [x + 12, y - 78], [x, y - 90]], '#2c3550');
  };
  lamp(258, 448, true);
  lamp(548, 448, !diffs.has('dead-lamp'));
  // snowman and his sled (the sled slides away on the twin)
  snowman(ctx, 452, 420, diffs);
  if (!diffs.has('missing-sled')) {
    polygon(ctx, [[350, 452], [404, 452], [396, 438], [358, 438]], '#b5533c');
    strokeLine(ctx, 348, 460, 408, 460, '#7a3f34', 4);
    strokeLine(ctx, 356, 452, 352, 460, '#7a3f34', 3);
    strokeLine(ctx, 398, 452, 402, 460, '#7a3f34', 3);
    roundRect(ctx, 366, 424, 26, 16, 4, '#f4c95d');
  }
  // falling snow, seeded so both panels share every flake
  const rand = seededRandom(2024);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 90; i++) disc(ctx, rand() * SCENE_W, rand() * SCENE_H, 1 + rand() * 2.2, 'rgba(255,255,255,0.9)');
  sparkle(ctx, 200, 120, 6, 'rgba(255,255,255,0.95)');
  pictureFinish(ctx, 555);
}

export const alpineScene = {
  id: 'alpine',
  name: 'Alpine Village at Dusk',
  place: 'Level 2 · snow, smoke and lamplight',
  paint: paintAlpine,
  differences: [
    { id: 'moon-flip', x: 96, y: 78, r: 38, label: 'the crescent moon flipped' },
    { id: 'missing-smoke', x: 232, y: 232, r: 36, label: 'the chimney smoke stopped' },
    { id: 'missing-icicle', x: 160, y: 328, r: 26, label: 'an icicle melted away' },
    { id: 'clock-hour', x: 320, y: 292, r: 32, label: 'the tower clock jumped an hour' },
    { id: 'roof-color', x: 460, y: 292, r: 40, label: 'a chalet roof changed colour' },
    { id: 'chalet-window', x: 421, y: 381, r: 26, label: 'a chalet window went dark' },
    { id: 'snowman-scarf', x: 452, y: 412, r: 32, label: 'the snowman swapped his scarf' },
    { id: 'missing-sled', x: 378, y: 446, r: 34, label: 'the sled slid away' },
    { id: 'fence-post', x: 251, y: 439, r: 26, label: 'a fence post went missing' },
    { id: 'dead-lamp', x: 548, y: 382, r: 30, label: 'a street lamp went out' },
    { id: 'extra-pine', x: 586, y: 356, r: 38, label: 'a pine tree grew overnight' },
  ],
};
