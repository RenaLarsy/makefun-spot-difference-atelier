// scenes/forest.js — "Autumn Cabin Clearing", the fifth picture.
// A log cabin among amber trees, pumpkins on the step and an owl in the
// hollow oak. Differences hide in curtains, mushrooms and falling leaves.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, cloud, sparkle, distantBird, glow, pictureFinish,
} from '../paint-kit.js';

function autumnTree(ctx, x, baseY, height, palette, seed) {
  // trunk with two main branches
  ctx.strokeStyle = '#5b3a29';
  ctx.lineCap = 'round';
  ctx.lineWidth = height * 0.055;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + 6, baseY - height * 0.45, x - 4, baseY - height * 0.72);
  ctx.stroke();
  ctx.lineWidth = height * 0.035;
  ctx.beginPath();
  ctx.moveTo(x, baseY - height * 0.5);
  ctx.quadraticCurveTo(x - height * 0.2, baseY - height * 0.66, x - height * 0.3, baseY - height * 0.84);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, baseY - height * 0.55);
  ctx.quadraticCurveTo(x + height * 0.18, baseY - height * 0.7, x + height * 0.28, baseY - height * 0.88);
  ctx.stroke();
  // canopy: seeded blobs of amber, rust and gold
  const rand = seededRandom(seed);
  for (let i = 0; i < 26; i++) {
    const a = rand() * Math.PI * 2;
    const d = rand() * height * 0.34;
    const cx = x + Math.cos(a) * d;
    const cy = baseY - height * 0.82 + Math.sin(a) * d * 0.62;
    const r = height * (0.09 + rand() * 0.1);
    ctx.globalAlpha = 0.88;
    disc(ctx, cx, cy, r, palette[Math.floor(rand() * palette.length)]);
  }
  ctx.globalAlpha = 1;
}

function cabin(ctx, x, y, diffs) {
  // log walls
  roundRect(ctx, x, y, 196, 116, 5, '#8a5a3c');
  for (let i = 0; i < 6; i++) {
    strokeLine(ctx, x + 4, y + 18 + i * 18, x + 192, y + 18 + i * 18, 'rgba(70,42,26,0.65)', 4);
    disc(ctx, x + 8, y + 18 + i * 18, 4, '#6b4429');
    disc(ctx, x + 188, y + 18 + i * 18, 4, '#6b4429');
  }
  // shingled roof with a mossy ridge
  polygon(ctx, [[x - 18, y + 8], [x + 98, y - 64], [x + 214, y + 8]], '#5d3a2a');
  for (let i = 0; i < 5; i++) {
    strokeLine(ctx, x + 6 + i * 10, y - 2 - i * 11, x + 190 - i * 10, y - 2 - i * 11, 'rgba(40,24,16,0.5)', 3);
  }
  polygon(ctx, [[x + 70, y - 46], [x + 98, y - 64], [x + 126, y - 46], [x + 98, y - 54]], '#7a9a4e');
  // stone chimney with woodsmoke (gone on the twin)
  roundRect(ctx, x + 146, y - 62, 26, 48, 3, '#7d7a72');
  strokeLine(ctx, x + 146, y - 44, x + 172, y - 44, '#5d5a52', 3);
  strokeLine(ctx, x + 146, y - 28, x + 172, y - 28, '#5d5a52', 3);
  if (!diffs.has('missing-smoke')) {
    ctx.globalAlpha = 0.7;
    ellipse(ctx, x + 162, y - 78, 13, 9, '#e8e2d8');
    ellipse(ctx, x + 178, y - 96, 17, 11, '#e8e2d8');
    ellipse(ctx, x + 198, y - 114, 21, 13, '#e8e2d8');
    ctx.globalAlpha = 1;
  }
  // round attic window
  disc(ctx, x + 98, y - 26, 15, '#5b3a29');
  disc(ctx, x + 98, y - 26, 11, '#ffd98a');
  strokeLine(ctx, x + 87, y - 26, x + 109, y - 26, '#5b3a29', 2.6);
  strokeLine(ctx, x + 98, y - 37, x + 98, y - 15, '#5b3a29', 2.6);
  // windows with curtains; the twin closes one pair
  const curtained = (wx, wy, closed) => {
    roundRect(ctx, wx - 3, wy - 3, 46, 52, 4, '#5b3a29');
    roundRect(ctx, wx, wy, 40, 46, 3, '#ffe2a0');
    glow(ctx, wx + 20, wy + 23, 42, 'rgba(255,205,110,0.4)');
    if (closed) {
      roundRect(ctx, wx, wy, 20, 46, 3, '#b5533c');
      roundRect(ctx, wx + 20, wy, 20, 46, 3, '#a64a34');
    } else {
      polygon(ctx, [[wx, wy], [wx + 15, wy], [wx + 7, wy + 46], [wx, wy + 46]], '#b5533c');
      polygon(ctx, [[wx + 40, wy], [wx + 25, wy], [wx + 33, wy + 46], [wx + 40, wy + 46]], '#b5533c');
    }
    strokeLine(ctx, wx + 20, wy, wx + 20, wy + 46, '#5b3a29', 3);
  };
  curtained(x + 22, y + 30, diffs.has('closed-curtains'));
  curtained(x + 134, y + 30, false);
  // door with a wreath; the twin swaps its bow colour
  roundRect(ctx, x + 80, y + 44, 38, 72, 14, '#4a6b4f');
  strokeLine(ctx, x + 92, y + 48, x + 92, y + 112, 'rgba(30,50,34,0.7)', 3);
  strokeLine(ctx, x + 106, y + 48, x + 106, y + 112, 'rgba(30,50,34,0.7)', 3);
  ctx.strokeStyle = '#5d8a4e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 99, y + 66, 12, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    disc(ctx, x + 99 + Math.cos(a) * 12, y + 66 + Math.sin(a) * 12, 3, '#d64550');
  }
  const bow = diffs.has('wreath-bow') ? '#f4c95d' : '#d64550';
  polygon(ctx, [[x + 99, y + 80], [x + 86, y + 72], [x + 87, y + 88]], bow);
  polygon(ctx, [[x + 99, y + 80], [x + 112, y + 72], [x + 111, y + 88]], bow);
  disc(ctx, x + 99, y + 80, 4, bow);
  // porch step and firewood stack
  roundRect(ctx, x + 72, y + 116, 54, 10, 3, '#7d7a72');
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4 - (r === 2 ? 1 : 0); c++) {
      disc(ctx, x + 160 + c * 15 + r * 4, y + 104 - r * 14, 7.5, '#a9764f');
      disc(ctx, x + 160 + c * 15 + r * 4, y + 104 - r * 14, 3.4, '#d9b380');
    }
  }
}

function pumpkin(ctx, x, y, r, color) {
  ellipse(ctx, x, y, r, r * 0.82, color);
  ctx.strokeStyle = 'rgba(120,55,20,0.55)';
  ctx.lineWidth = 2.4;
  for (const t of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x + t * r, y, r * 0.42, r * 0.8, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - 3, y - r * 0.95, 6, 9, 2, '#5d8a4e');
}

function paintForest(ctx, diffs) {
  skyGradient(ctx, [[0, '#f2a65a'], [0.45, '#f7c873'], [0.75, '#fde3ae'], [1, '#fdf0d0']]);
  glow(ctx, 108, 92, 96, 'rgba(255,200,110,0.7)');
  disc(ctx, 108, 92, 34, '#ffdf8a');
  cloud(ctx, 320, 64, 0.85, 'rgba(255,240,220,0.9)', 'rgba(245,205,160,0.9)');
  cloud(ctx, 540, 110, 0.7, 'rgba(255,240,220,0.85)', 'rgba(245,205,160,0.85)');
  distantBird(ctx, 430, 84, 11, '#8c5a3c');
  distantBird(ctx, 476, 104, 9, '#8c5a3c');
  // layered amber hills
  polygon(ctx, [[0, 300], [170, 238], [360, 292], [520, 246], [640, 296], [640, 480], [0, 480]], '#c97b3f');
  polygon(ctx, [[0, 348], [220, 306], [460, 340], [640, 318], [640, 480], [0, 480]], '#a85f30');
  polygon(ctx, [[0, 408], [640, 388], [640, 480], [0, 480]], '#7a4a26');
  // leaf-litter ground with a winding path
  const rand = seededRandom(808);
  const litter = ['#d98a3c', '#b5533c', '#e8b04b', '#8c5a2e'];
  for (let i = 0; i < 130; i++) {
    ellipse(ctx, rand() * SCENE_W, 398 + rand() * 76, 4 + rand() * 7, 2.4 + rand() * 3, litter[Math.floor(rand() * litter.length)]);
  }
  polygon(ctx, [[292, 480], [322, 480], [330, 416], [312, 416]], '#e8cf9e');
  // trees framing the clearing
  autumnTree(ctx, 62, 420, 252, ['#d96c33', '#e88a3c', '#c4532e', '#f0a848'], 17);
  autumnTree(ctx, 588, 428, 272, ['#c4532e', '#e07840', '#d96c33', '#e8a04b'], 29);
  autumnTree(ctx, 168, 392, 168, ['#e8a04b', '#d98a3c', '#c97b3f'], 43);
  // hollow oak with the owl (the owl naps elsewhere on the twin)
  ctx.strokeStyle = '#4a3226';
  ctx.lineCap = 'round';
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.moveTo(500, 430);
  ctx.quadraticCurveTo(494, 356, 506, 300);
  ctx.stroke();
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(502, 330);
  ctx.quadraticCurveTo(462, 300, 438, 262);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(506, 316);
  ctx.quadraticCurveTo(546, 288, 566, 250);
  ctx.stroke();
  const canopyRand = seededRandom(61);
  for (let i = 0; i < 22; i++) {
    const a = canopyRand() * Math.PI * 2;
    const d = canopyRand() * 74;
    disc(ctx, 502 + Math.cos(a) * d, 252 + Math.sin(a) * d * 0.6, 20 + canopyRand() * 20,
      ['#b5533c', '#d96c33', '#e88a3c'][Math.floor(canopyRand() * 3)]);
  }
  ellipse(ctx, 500, 362, 17, 23, '#2e1d12');
  if (!diffs.has('missing-owl')) {
    ellipse(ctx, 500, 366, 12, 16, '#8a6844');
    disc(ctx, 500, 350, 11, '#a9764f');
    disc(ctx, 495, 349, 4.6, '#fdf6ec');
    disc(ctx, 505, 349, 4.6, '#fdf6ec');
    disc(ctx, 495, 349, 2.2, '#2e1d12');
    disc(ctx, 505, 349, 2.2, '#2e1d12');
    polygon(ctx, [[496, 355], [504, 355], [500, 360]], '#e8843c');
    polygon(ctx, [[490, 342], [493, 334], [497, 341]], '#8a6844');
    polygon(ctx, [[510, 342], [507, 334], [503, 341]], '#8a6844');
  }
  // the cabin itself
  cabin(ctx, 196, 308, diffs);
  // pumpkins on and beside the step; one rolls away on the twin
  pumpkin(ctx, 252, 438, 19, '#e07b2e');
  pumpkin(ctx, 356, 442, 16, '#d96c33');
  if (!diffs.has('missing-pumpkin')) pumpkin(ctx, 306, 448, 14, '#e88a3c');
  // mushrooms by the path; the twin grows an extra one
  const mushroom = (x, y, s) => {
    roundRect(ctx, x - s * 0.28, y - s * 0.7, s * 0.56, s * 0.7, 3, '#f2e7d5');
    ctx.fillStyle = '#c4532e';
    ctx.beginPath();
    ctx.arc(x, y - s * 0.62, s * 0.72, Math.PI, 0);
    ctx.fill();
    disc(ctx, x - s * 0.3, y - s * 0.92, s * 0.13, '#fdf6ec');
    disc(ctx, x + s * 0.22, y - s * 1.05, s * 0.11, '#fdf6ec');
  };
  mushroom(148, 458, 20);
  mushroom(178, 466, 14);
  if (diffs.has('extra-mushroom')) mushroom(430, 462, 17);
  // lantern on a post by the path; it goes out on the twin
  strokeLine(ctx, 402, 452, 402, 398, '#4a3226', 6);
  strokeLine(ctx, 402, 400, 424, 400, '#4a3226', 5);
  if (!diffs.has('dead-lantern')) glow(ctx, 424, 420, 38, 'rgba(255,205,110,0.65)');
  roundRect(ctx, 414, 406, 20, 28, 6, diffs.has('dead-lantern') ? '#8a7a66' : '#ffd98a');
  polygon(ctx, [[410, 406], [438, 406], [424, 394]], '#4a3226');
  // squirrel on the fence rail (elsewhere on the twin)
  for (let i = 0; i < 5; i++) roundRect(ctx, 36 + i * 28, 430, 7, 34, 3, '#6b4a2f');
  strokeLine(ctx, 32, 442, 156, 442, '#6b4a2f', 5);
  if (!diffs.has('missing-squirrel')) {
    ellipse(ctx, 104, 424, 13, 10, '#b56a3c');
    disc(ctx, 116, 416, 8, '#c47a48');
    polygon(ctx, [[112, 410], [114, 400], [118, 409]], '#b56a3c');
    disc(ctx, 119, 415, 1.9, '#2e1d12');
    ctx.strokeStyle = '#a85f30';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(92, 428);
    ctx.quadraticCurveTo(74, 412, 82, 392);
    ctx.stroke();
    disc(ctx, 124, 428, 5, '#8a5a2e');
  }
  // falling leaves, seeded and shared
  const leafRand = seededRandom(1212);
  for (let i = 0; i < 26; i++) {
    const x = leafRand() * SCENE_W;
    const y = 120 + leafRand() * 300;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(leafRand() * Math.PI);
    ellipse(ctx, 0, 0, 6, 3.2, litter[Math.floor(leafRand() * litter.length)]);
    ctx.restore();
  }
  sparkle(ctx, 238, 150, 6, 'rgba(255,240,200,0.9)');
  pictureFinish(ctx, 314);
}

export const forestScene = {
  id: 'forest',
  name: 'Autumn Cabin Clearing',
  place: 'Level 5 · woodsmoke, pumpkins and an owl',
  paint: paintForest,
  differences: [
    { id: 'missing-smoke', x: 388, y: 208, r: 38, label: 'the woodsmoke stopped' },
    { id: 'closed-curtains', x: 238, y: 361, r: 32, label: 'a pair of curtains closed' },
    { id: 'wreath-bow', x: 295, y: 388, r: 28, label: 'the wreath bow changed colour' },
    { id: 'missing-owl', x: 500, y: 358, r: 32, label: 'the owl left its hollow' },
    { id: 'missing-pumpkin', x: 306, y: 448, r: 28, label: 'a pumpkin rolled away' },
    { id: 'extra-mushroom', x: 430, y: 450, r: 28, label: 'a mushroom sprouted' },
    { id: 'dead-lantern', x: 424, y: 420, r: 30, label: 'the path lantern went out' },
    { id: 'missing-squirrel', x: 102, y: 414, r: 34, label: 'the squirrel scampered off' },
  ],
};
