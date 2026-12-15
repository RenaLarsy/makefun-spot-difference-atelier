// scenes/reef.js — "Sunken Reef Garden", the final picture.
// A turtle cruises over coral, a clam guards its pearl and a chest spills
// gold. Differences hide in stripes, bubbles and things that swim away.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, glow, pictureFinish,
} from '../paint-kit.js';

function fish(ctx, x, y, scale, body, stripe, flip) {
  const dir = flip ? -1 : 1;
  // tail fin
  polygon(ctx, [
    [x - dir * 22 * scale, y],
    [x - dir * 40 * scale, y - 15 * scale],
    [x - dir * 40 * scale, y + 15 * scale],
  ], stripe);
  ellipse(ctx, x, y, 26 * scale, 15 * scale, body);
  // stripes clipped to the body
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, 26 * scale, 15 * scale, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = stripe;
  for (const t of [-0.35, 0.18]) {
    ctx.fillRect(x + dir * t * 26 * scale - 4 * scale, y - 16 * scale, 8 * scale, 32 * scale);
  }
  ctx.restore();
  // dorsal fin, eye, smile
  polygon(ctx, [[x - 8 * scale, y - 13 * scale], [x + 8 * scale, y - 13 * scale], [x, y - 24 * scale]], stripe);
  disc(ctx, x + dir * 15 * scale, y - 4 * scale, 3.4 * scale, '#12303e');
  disc(ctx, x + dir * 16.4 * scale, y - 5.4 * scale, 1.3 * scale, '#ffffff');
  ctx.strokeStyle = '#12303e';
  ctx.lineWidth = 2 * scale;
  ctx.beginPath();
  ctx.arc(x + dir * 19 * scale, y + 3 * scale, 4.4 * scale, 0.2, Math.PI * 0.8);
  ctx.stroke();
}

function coralBranch(ctx, x, baseY, height, color, seed) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branch = (bx, by, angle, len, width, depth) => {
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    disc(ctx, ex, ey, width * 0.62, color);
    if (depth === 0) return;
    branch(ex, ey, angle - 0.42 - rand() * 0.25, len * 0.72, width * 0.72, depth - 1);
    branch(ex, ey, angle + 0.38 + rand() * 0.25, len * 0.68, width * 0.7, depth - 1);
  };
  branch(x, baseY, -Math.PI / 2, height * 0.42, 13, 3);
}

function seaweed(ctx, x, baseY, height, color, sway) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.lineWidth = 7 - i;
    ctx.beginPath();
    const bx = x + (i - 1.5) * 11;
    ctx.moveTo(bx, baseY);
    ctx.bezierCurveTo(
      bx + sway, baseY - height * 0.35,
      bx - sway, baseY - height * 0.7,
      bx + sway * 0.6, baseY - height * (0.82 + i * 0.06),
    );
    ctx.stroke();
  }
}

function turtle(ctx, x, y, scale) {
  // flippers
  ellipse(ctx, x - 34 * scale, y + 16 * scale, 20 * scale, 9 * scale, '#4e9a6a');
  ellipse(ctx, x + 30 * scale, y + 18 * scale, 20 * scale, 9 * scale, '#4e9a6a');
  ellipse(ctx, x + 40 * scale, y - 8 * scale, 17 * scale, 8 * scale, '#5cab7c');
  // shell with patterned plates
  ellipse(ctx, x, y, 52 * scale, 34 * scale, '#3d7d55');
  ellipse(ctx, x, y - 4 * scale, 44 * scale, 27 * scale, '#4e9a6a');
  const plates = [[-24, -10], [0, -16], [24, -10], [-13, 6], [13, 6], [0, -2]];
  for (const [px, py] of plates) {
    ctx.fillStyle = '#35704c';
    ctx.beginPath();
    ctx.ellipse(x + px * scale, y + py * scale, 11 * scale, 8.4 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(220,245,220,0.5)';
    ctx.lineWidth = 1.8 * scale;
    ctx.stroke();
  }
  // head with a friendly eye
  disc(ctx, x + 62 * scale, y - 6 * scale, 15 * scale, '#5cab7c');
  disc(ctx, x + 68 * scale, y - 11 * scale, 3.2 * scale, '#12303e');
  disc(ctx, x + 69.2 * scale, y - 12.2 * scale, 1.2 * scale, '#ffffff');
  ctx.strokeStyle = '#2c5c40';
  ctx.lineWidth = 2.2 * scale;
  ctx.beginPath();
  ctx.arc(x + 68 * scale, y - 1 * scale, 5 * scale, 0.15, Math.PI * 0.75);
  ctx.stroke();
  disc(ctx, x + 58 * scale, y + 1 * scale, 4.4 * scale, 'rgba(244,160,140,0.75)');
}

function paintReef(ctx, diffs) {
  skyGradient(ctx, [[0, '#1b7f9e'], [0.4, '#1a6b8c'], [0.75, '#155a7d'], [1, '#0f4768']]);
  // god rays from the surface
  ctx.globalAlpha = 0.13;
  for (let i = 0; i < 5; i++) {
    polygon(ctx, [[60 + i * 128, 0], [118 + i * 128, 0], [70 + i * 128, 480], [-30 + i * 128, 480]], '#cfeef7');
  }
  ctx.globalAlpha = 1;
  // distant reef silhouettes
  polygon(ctx, [[0, 380], [90, 322], [190, 366], [300, 330], [430, 372], [540, 336], [640, 374], [640, 480], [0, 480]], 'rgba(13,64,92,0.75)');
  // sandy floor
  polygon(ctx, [[0, 424], [200, 406], [430, 420], [640, 408], [640, 480], [0, 480]], '#e8d29e');
  ellipse(ctx, 320, 466, 340, 34, '#f2e0ae');
  const sandRand = seededRandom(17);
  for (let i = 0; i < 70; i++) {
    ellipse(ctx, sandRand() * SCENE_W, 420 + sandRand() * 54, 3 + sandRand() * 6, 1.8 + sandRand() * 2, 'rgba(190,160,100,0.55)');
  }
  // coral garden
  coralBranch(ctx, 84, 448, 150, '#ff8a7a', 5);
  coralBranch(ctx, 150, 456, 104, '#e86a92', 9);
  coralBranch(ctx, 556, 450, 138, '#ffb26b', 13);
  if (!diffs.has('missing-coral')) coralBranch(ctx, 492, 458, 92, '#c48dff', 21);
  // anemones: tufts of tentacles with pale tips
  const anemone = (x, y, color) => {
    const rand = seededRandom(x);
    for (let i = 0; i < 16; i++) {
      const a = -Math.PI / 2 + (rand() - 0.5) * 1.7;
      const len = 20 + rand() * 16;
      const ex = x + Math.cos(a) * len;
      const ey = y + Math.sin(a) * len;
      strokeLine(ctx, x, y, ex, ey, color, 4.4);
      disc(ctx, ex, ey, 3.4, '#fdf0f5');
    }
    ellipse(ctx, x, y + 4, 20, 8, color);
  };
  anemone(222, 446, '#7ad0c2');
  anemone(420, 452, '#e86a92');
  seaweed(ctx, 36, 462, 128, '#2e8a6a', 16);
  seaweed(ctx, 612, 464, diffs.has('seaweed-height') ? 84 : 142, '#37945f', -14);
  // treasure chest spilling gold; the twin shuts the lid
  const chestX = 292;
  const chestY = 428;
  roundRect(ctx, chestX, chestY, 86, 44, 6, '#7d5636');
  for (let i = 0; i < 3; i++) strokeLine(ctx, chestX + 4, chestY + 14 + i * 13, chestX + 82, chestY + 14 + i * 13, '#5b3a29', 3.4);
  if (diffs.has('chest-lid')) {
    ctx.fillStyle = '#8a6844';
    ctx.beginPath();
    ctx.arc(chestX + 43, chestY + 2, 43, Math.PI, 0);
    ctx.fill();
    strokeLine(ctx, chestX, chestY + 2, chestX + 86, chestY + 2, '#5b3a29', 4);
  } else {
    // open lid leaning back, gold heaped inside
    polygon(ctx, [[chestX + 2, chestY + 4], [chestX - 16, chestY - 40], [chestX + 66, chestY - 46], [chestX + 84, chestY + 4]], '#8a6844');
    ellipse(ctx, chestX + 43, chestY + 2, 40, 13, '#f4c95d');
    for (let i = 0; i < 9; i++) disc(ctx, chestX + 12 + i * 8, chestY - 2 - (i % 3) * 5, 6, i % 2 ? '#ffd98a' : '#e8b04b');
    sparkle(ctx, chestX + 30, chestY - 22, 8, '#fff3c9');
    sparkle(ctx, chestX + 60, chestY - 14, 6, '#fff3c9');
  }
  roundRect(ctx, chestX + 36, chestY + 8, 14, 20, 4, '#f4c95d');
  disc(ctx, chestX + 43, chestY + 17, 3.4, '#7d5636');
  // clam with a pearl; the twin closes it
  const clamX = 150;
  const clamY = 440;
  ctx.fillStyle = '#c48dff';
  ctx.beginPath();
  ctx.ellipse(clamX, clamY + 12, 34, 17, 0, 0, Math.PI);
  ctx.fill();
  if (diffs.has('clam-closed')) {
    ctx.beginPath();
    ctx.ellipse(clamX, clamY + 12, 34, 19, 0, Math.PI, 0);
    ctx.fill();
    strokeLine(ctx, clamX - 34, clamY + 12, clamX + 34, clamY + 12, '#9a6bc9', 3.4);
  } else {
    ctx.save();
    ctx.translate(clamX - 30, clamY + 8);
    ctx.rotate(-0.62);
    ctx.fillStyle = '#d9b3ff';
    ctx.beginPath();
    ctx.ellipse(30, 0, 34, 16, 0, Math.PI, 0);
    ctx.fill();
    ctx.restore();
    glow(ctx, clamX, clamY, 40, 'rgba(255,240,220,0.65)');
    disc(ctx, clamX, clamY + 2, 11, '#fdf6ec');
    disc(ctx, clamX - 4, clamY - 2, 4, '#ffffff');
  }
  // starfish and shells on the sand; one starfish changes colour
  const starfish = (x, y, r, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 ? r * 0.46 : r;
      const px = x + Math.cos(a) * rr;
      const py = y + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    disc(ctx, x, y, r * 0.2, 'rgba(255,255,255,0.65)');
  };
  starfish(452, 458, 19, diffs.has('starfish-color') ? '#7ad0c2' : '#ff9a5c');
  starfish(66, 466, 14, '#e86a92');
  ellipse(ctx, 528, 466, 15, 10, '#f7d9c9');
  strokeLine(ctx, 516, 466, 540, 466, '#d9a58c', 2.6);
  // the turtle cruises by (elsewhere on the twin)
  if (!diffs.has('missing-turtle')) turtle(ctx, 392, 150, 1.05);
  // fish school; the leader's stripes change colour
  fish(ctx, 150, 128, 1.0, '#ffb26b', diffs.has('fish-stripes') ? '#1f8a8c' : '#e86a4b', false);
  fish(ctx, 226, 172, 0.78, '#7ad0e8', '#2f7fb8', false);
  fish(ctx, 108, 196, 0.66, '#f7d774', '#e8a04b', false);
  fish(ctx, 548, 108, 0.84, '#c48dff', '#7d5a8c', true);
  fish(ctx, 478, 196, 0.62, '#8ae8b0', '#2e9a6a', true);
  // jellyfish drifting in (only on the twin)
  if (diffs.has('extra-jellyfish')) {
    glow(ctx, 300, 96, 52, 'rgba(232,160,220,0.5)');
    ctx.fillStyle = 'rgba(240,170,225,0.88)';
    ctx.beginPath();
    ctx.arc(300, 96, 26, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240,170,225,0.8)';
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      ctx.lineWidth = 4;
      ctx.beginPath();
      const tx = 282 + i * 9;
      ctx.moveTo(tx, 96);
      ctx.bezierCurveTo(tx - 6, 118, tx + 6, 132, tx - 3, 152);
      ctx.stroke();
    }
    disc(ctx, 292, 84, 3, '#5d3a6b');
    disc(ctx, 308, 84, 3, '#5d3a6b');
  }
  // bubble columns; one column stops on the twin
  const bubbles = (x, baseY, count, seed) => {
    const rand = seededRandom(seed);
    for (let i = 0; i < count; i++) {
      const bx = x + (rand() - 0.5) * 16;
      const by = baseY - i * 30 - rand() * 12;
      ctx.strokeStyle = 'rgba(220,245,255,0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, 3.4 + rand() * 4.6, 0, Math.PI * 2);
      ctx.stroke();
      disc(ctx, bx - 2, by - 2, 1.4, 'rgba(255,255,255,0.95)');
    }
  };
  bubbles(196, 410, 7, 3);
  if (!diffs.has('missing-bubbles')) bubbles(470, 404, 6, 8);
  bubbles(84, 330, 5, 12);
  // drifting plankton motes
  const moteRand = seededRandom(99);
  for (let i = 0; i < 60; i++) {
    ctx.globalAlpha = 0.14 + moteRand() * 0.3;
    disc(ctx, moteRand() * SCENE_W, moteRand() * SCENE_H, 1 + moteRand() * 2, '#dff6ff');
  }
  ctx.globalAlpha = 1;
  pictureFinish(ctx, 2026);
}

export const reefScene = {
  id: 'reef',
  name: 'Sunken Reef Garden',
  place: 'Level 6 · the deep end, mind the turtle',
  paint: paintReef,
  differences: [
    { id: 'missing-turtle', x: 398, y: 150, r: 56, label: 'the turtle swam away' },
    { id: 'fish-stripes', x: 150, y: 128, r: 36, label: 'the lead fish changed its stripes' },
    { id: 'extra-jellyfish', x: 300, y: 112, r: 40, label: 'a jellyfish drifted in' },
    { id: 'chest-lid', x: 335, y: 408, r: 44, label: 'the treasure chest shut' },
    { id: 'clam-closed', x: 150, y: 438, r: 38, label: 'the clam closed over its pearl' },
    { id: 'missing-coral', x: 492, y: 414, r: 38, label: 'a coral branch vanished' },
    { id: 'starfish-color', x: 452, y: 458, r: 28, label: 'a starfish changed colour' },
    { id: 'seaweed-height', x: 612, y: 392, r: 38, label: 'the seaweed was trimmed' },
    { id: 'missing-bubbles', x: 470, y: 330, r: 40, label: 'a bubble column stopped' },
  ],
};
