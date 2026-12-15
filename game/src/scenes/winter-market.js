// scenes/winter-market.js — "Winter Night Market", the penultimate picture.
// Snow falls over striped stalls, a lit fir and a patient snowman while a
// church clock watches. Differences hide in scarves, stars, bulbs and a
// cat that slips away from its crate of baubles.

import {
  SCENE_W, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, scatterStars, glow, pineTree, pictureFinish,
} from '../paint-kit.js';

/** One market stall: posts, counter, striped awning, hanging sign. */
function stall(ctx, x, awningA, awningB) {
  const w = 156;
  const counterY = 356;
  // warm interior glow behind the goods
  roundRect(ctx, x + 8, 252, w - 16, counterY - 252, 6, '#4a2c3d');
  glow(ctx, x + w / 2, 306, 86, 'rgba(255,190,110,0.35)');
  // side posts and counter
  roundRect(ctx, x + 4, 244, 9, 172, 3, '#5b3a29');
  roundRect(ctx, x + w - 13, 244, 9, 172, 3, '#5b3a29');
  roundRect(ctx, x, counterY, w, 58, 5, '#7d5636');
  for (let i = 0; i < 3; i++) {
    strokeLine(ctx, x + 6, counterY + 15 + i * 15, x + w - 6, counterY + 15 + i * 15, '#5b3a29', 3);
  }
  roundRect(ctx, x - 4, counterY - 8, w + 8, 12, 5, '#96683f');
  // striped awning with a scalloped snow-dusted edge
  for (let i = 0; i < 8; i++) {
    const sx = x - 8 + i * ((w + 16) / 8);
    polygon(ctx, [
      [sx, 252], [sx + (w + 16) / 8, 252],
      [sx + (w + 16) / 8 - 7, 214], [sx + 7, 214],
    ], i % 2 ? awningB : awningA);
    ellipse(ctx, sx + (w + 16) / 16, 252, (w + 16) / 16, 7, i % 2 ? awningB : awningA);
  }
  roundRect(ctx, x - 2, 206, w + 4, 11, 5, '#f4f7ff');
}

/** Rows of little goods: jars, baubles and mugs on a stall shelf. */
function goods(ctx, x, kind, accent) {
  const rand = seededRandom(kind === 'jars' ? 41 : 73);
  for (const shelfY of [300, 338]) {
    roundRect(ctx, x + 16, shelfY + 16, 124, 6, 3, '#96683f');
    for (let i = 0; i < 5; i++) {
      const gx = x + 30 + i * 25;
      if (kind === 'jars') {
        roundRect(ctx, gx - 8, shelfY - 12, 16, 28, 5, ['#e86a92', '#7ad0c2', '#f4c95d', '#c48dff', '#ff9a5c'][i]);
        roundRect(ctx, gx - 9, shelfY - 17, 18, 7, 3, '#f4ecd9');
        disc(ctx, gx - 3, shelfY - 2, 2.6, 'rgba(255,255,255,0.8)');
      } else {
        disc(ctx, gx, shelfY + 2, 10.5, i === 2 ? accent : ['#e8455a', '#f4c95d', '#51b8a8', '#e8455a', '#7a9ae8'][i]);
        roundRect(ctx, gx - 3, shelfY - 12, 6, 5, 2, '#c9b48a');
        disc(ctx, gx - 3.5, shelfY - 2, 2.8, 'rgba(255,255,255,0.85)');
      }
      if (rand() > 0.6) sparkle(ctx, gx + 7, shelfY - 8, 4.5, '#fff3c9');
    }
  }
}

/** A garland of bulbs sagging between two points. */
function bulbString(ctx, x1, y1, x2, y2, sag, missingAt) {
  const bulbs = 13;
  const palette = ['#ffd166', '#ff8fab', '#7ad0c2', '#f4c95d', '#c48dff'];
  ctx.strokeStyle = 'rgba(20,16,40,0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const bx = x1 + (x2 - x1) * t;
    const by = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    if (i === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
  }
  ctx.stroke();
  for (let i = 0; i < bulbs; i++) {
    if (i === missingAt) continue;
    const t = (i + 0.5) / bulbs;
    const bx = x1 + (x2 - x1) * t;
    const by = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    glow(ctx, bx, by + 9, 17, 'rgba(255,209,102,0.4)');
    strokeLine(ctx, bx, by, bx, by + 5, '#241d3d', 2.4);
    disc(ctx, bx, by + 10, 5.6, palette[i % palette.length]);
    disc(ctx, bx - 1.8, by + 8, 1.7, '#ffffff');
  }
}

/** The great fir: layered boughs, baubles, garland swags, star on top. */
function greatFir(ctx, diffs) {
  const cx = 320;
  roundRect(ctx, cx - 26, 414, 52, 30, 5, '#8a4b3a');
  roundRect(ctx, cx - 31, 406, 62, 13, 5, '#a85f49');
  pineTree(ctx, cx, 424, 308, ['#1f5c46', '#276b50', '#2f7d5c', '#37906a'], 'rgba(244,247,255,0.85)');
  // garland swags draped tier to tier
  ctx.strokeStyle = '#f4c95d';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [halfW, y] of [[64, 372], [50, 318], [36, 268], [23, 222]]) {
    ctx.beginPath();
    ctx.moveTo(cx - halfW, y - 16);
    ctx.quadraticCurveTo(cx, y + 14, cx + halfW, y - 16);
    ctx.stroke();
  }
  // baubles, fixed positions so both panels match
  const baubles = [
    [-52, 388, '#e8455a'], [-18, 402, '#f4c95d'], [26, 394, '#7ad0e8'], [56, 380, '#ff8fab'],
    [-40, 336, '#f4c95d'], [2, 348, '#e8455a'], [42, 332, '#51e6a8'],
    [-28, 288, '#c48dff'], [16, 298, '#ffd166'], [34, 280, '#e8455a'],
    [-16, 240, '#7ad0e8'], [14, 248, '#ff8fab'], [0, 206, '#f4c95d'],
  ];
  for (const [dx, y, color] of baubles) {
    glow(ctx, cx + dx, y, 13, 'rgba(255,220,150,0.35)');
    disc(ctx, cx + dx, y, 6.4, color);
    disc(ctx, cx + dx - 2, y - 2, 1.9, '#ffffff');
  }
  if (!diffs.has('missing-tree-star')) {
    glow(ctx, cx, 104, 44, 'rgba(255,220,130,0.75)');
    sparkle(ctx, cx, 104, 21, '#ffd166');
    sparkle(ctx, cx, 104, 11, '#fff3c9');
  }
}

/** Snowman with twig arms; the twin swaps his scarf. */
function snowman(ctx, scarfColor) {
  const x = 232;
  ellipse(ctx, x, 448, 44, 10, 'rgba(170,190,235,0.55)');
  disc(ctx, x, 414, 31, '#f4f7ff');
  disc(ctx, x, 366, 23, '#fbfdff');
  disc(ctx, x, 330, 16.5, '#ffffff');
  // twig arms, one raised in a wave
  strokeLine(ctx, x - 20, 362, x - 48, 338, '#5b3a29', 4);
  strokeLine(ctx, x - 48, 338, x - 56, 326, '#5b3a29', 3);
  strokeLine(ctx, x + 20, 364, x + 46, 380, '#5b3a29', 4);
  strokeLine(ctx, x + 46, 380, x + 56, 374, '#5b3a29', 3);
  // scarf: wrap plus a tail down the chest
  roundRect(ctx, x - 17, 340, 34, 11, 5, scarfColor);
  roundRect(ctx, x + 4, 348, 12, 34, 5, scarfColor);
  for (let i = 0; i < 3; i++) strokeLine(ctx, x + 6 + i * 4, 382, x + 6 + i * 4, 390, scarfColor, 2.6);
  // face and buttons
  disc(ctx, x - 6, 326, 2.6, '#241d3d');
  disc(ctx, x + 6, 326, 2.6, '#241d3d');
  polygon(ctx, [[x, 330], [x + 21, 334], [x, 337]], '#f2813c');
  disc(ctx, x - 11, 336, 4, 'rgba(244,160,140,0.7)');
  for (const by of [392, 410, 428]) disc(ctx, x, by, 3.2, '#241d3d');
  // bobble hat
  ctx.fillStyle = '#2f7d8c';
  ctx.beginPath();
  ctx.arc(x, 322, 16, Math.PI, 0);
  ctx.fill();
  roundRect(ctx, x - 18, 318, 36, 8, 4, '#51b8a8');
  disc(ctx, x, 304, 6.5, '#f4f7ff');
}

/** Ginger cat sitting on a crate, tail curled round its paws. */
function crateCat(ctx) {
  const x = 78;
  const y = 414;
  ctx.save();
  ctx.translate(x, y + 34);
  ctx.scale(1.3, 1.3);
  ctx.translate(-x, -(y + 34));
  roundRect(ctx, x - 34, y, 68, 34, 4, '#96683f');
  strokeLine(ctx, x - 34, y + 17, x + 34, y + 17, '#7d5636', 3.4);
  strokeLine(ctx, x - 34, y, x + 34, y + 34, '#7d5636', 3);
  strokeLine(ctx, x + 34, y, x - 34, y + 34, '#7d5636', 3);
  // warm halo so the cat reads against the dark counter behind it
  glow(ctx, x, y - 26, 46, 'rgba(255,205,130,0.55)');
  // body, chest, head
  ellipse(ctx, x, y - 16, 19, 21, '#e8913c');
  ellipse(ctx, x, y - 10, 10.5, 13, '#f7d9ae');
  disc(ctx, x, y - 44, 14.5, '#f09a44');
  polygon(ctx, [[x - 13, y - 52], [x - 11, y - 68], [x - 3, y - 57]], '#e8913c');
  polygon(ctx, [[x + 13, y - 52], [x + 11, y - 68], [x + 3, y - 57]], '#e8913c');
  polygon(ctx, [[x - 11, y - 55], [x - 10, y - 64], [x - 5, y - 57]], '#f7b8c4');
  polygon(ctx, [[x + 11, y - 55], [x + 10, y - 64], [x + 5, y - 57]], '#f7b8c4');
  // stripes, closed happy eyes, nose
  for (const dy of [-26, -19]) strokeLine(ctx, x - 15, y + dy, x - 7, y + dy + 3, '#c96f24', 3);
  ctx.strokeStyle = '#5b3a29';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (const ex of [-6, 6]) {
    ctx.beginPath();
    ctx.arc(x + ex, y - 46, 3.6, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  polygon(ctx, [[x - 3, y - 39], [x + 3, y - 39], [x, y - 35]], '#e86a92');
  // tail curled around the front
  ctx.strokeStyle = '#e8913c';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x + 4, y - 2, 17, Math.PI * 0.15, Math.PI * 0.95);
  ctx.stroke();
  strokeLine(ctx, x - 12, y + 2, x - 8, y - 4, '#c96f24', 3);
  ctx.restore();
}

/** Iron lamp post; `lit` decides whether its lantern glows. */
function lampPost(ctx, x, lit) {
  strokeLine(ctx, x, 446, x, 300, '#241d3d', 6);
  roundRect(ctx, x - 11, 440, 22, 9, 3, '#241d3d');
  if (lit) glow(ctx, x, 282, 52, 'rgba(255,205,120,0.65)');
  polygon(ctx, [[x - 15, 268], [x + 15, 268], [x, 250]], '#241d3d');
  ellipse(ctx, x, 252, 13, 5, '#f4f7ff');
  roundRect(ctx, x - 10, 268, 20, 27, 4, lit ? '#ffd98a' : '#3a4470');
  strokeLine(ctx, x, 268, x, 295, '#241d3d', 2.6);
  disc(ctx, x, 282, 4.4, lit ? '#fff6dd' : '#5a6694');
}

function paintWinterMarket(ctx, diffs) {
  skyGradient(ctx, [[0, '#131a3d'], [0.45, '#1d2650'], [0.75, '#2c3468'], [1, '#3a4478']]);
  scatterStars(ctx, 731, 90, 210, '#e8ecff');
  // crescent moon, flipped on the twin
  glow(ctx, 562, 62, 58, 'rgba(245,240,210,0.5)');
  disc(ctx, 562, 62, 27, '#f7efc9');
  disc(ctx, diffs.has('moon-flip') ? 546 : 578, 54, 23, '#1a2150');
  // distant rooftops and the church tower with its clock
  polygon(ctx, [[0, 262], [70, 222], [150, 254], [240, 216], [330, 250], [430, 220], [530, 252], [640, 224], [640, 480], [0, 480]], '#232c58');
  roundRect(ctx, 40, 128, 52, 150, 4, '#2c3468');
  polygon(ctx, [[32, 130], [100, 130], [66, 74]], '#1d2650');
  ellipse(ctx, 66, 84, 20, 6, '#dfe8ff');
  disc(ctx, 66, 158, 19, '#f4ecd9');
  disc(ctx, 66, 158, 19, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(66, 158, 19, 0, Math.PI * 2);
  ctx.stroke();
  const hourAngle = diffs.has('clock-time') ? -0.5 : -2.1;
  strokeLine(ctx, 66, 158, 66 + Math.cos(hourAngle) * 10, 158 + Math.sin(hourAngle) * 10, '#3a2c14', 3.4);
  strokeLine(ctx, 66, 158, 66, 144, '#3a2c14', 2.6);
  disc(ctx, 66, 158, 2.8, '#3a2c14');
  roundRect(ctx, 57, 196, 18, 30, 8, '#ffd98a');
  // snowfield with drifts and a trampled path to the fir
  polygon(ctx, [[0, 408], [160, 392], [360, 404], [640, 390], [640, 480], [0, 480]], '#e6edfb');
  ellipse(ctx, 320, 470, 360, 40, '#f4f7ff');
  ellipse(ctx, 320, 452, 92, 30, 'rgba(190,205,240,0.5)');
  const driftRand = seededRandom(19);
  for (let i = 0; i < 46; i++) {
    ellipse(ctx, driftRand() * SCENE_W, 404 + driftRand() * 68, 5 + driftRand() * 13, 2 + driftRand() * 3, 'rgba(180,198,238,0.45)');
  }
  // footprints wandering in from the corner
  for (let i = 0; i < 6; i++) {
    ellipse(ctx, 176 + i * 24, 462 - i * 5 + (i % 2) * 7, 6, 3.4, 'rgba(165,185,228,0.8)');
  }
  // background pines dusted with snow
  pineTree(ctx, 196, 402, 128, ['#1a4a3a', '#1f5c46'], 'rgba(244,247,255,0.8)');
  pineTree(ctx, 452, 398, 112, ['#1a4a3a', '#1f5c46'], 'rgba(244,247,255,0.8)');
  // the two stalls; the left awning changes colour on the twin
  stall(ctx, 38, diffs.has('awning-color') ? '#2f7d8c' : '#c23b54', '#f4ecd9');
  goods(ctx, 38, 'jars', '#f4c95d');
  stall(ctx, 428, '#2e7d5b', '#f4ecd9');
  goods(ctx, 428, 'baubles', diffs.has('bauble-color') ? '#7a9ae8' : '#c48dff');
  // wreath on the right stall post, gone on the twin
  if (!diffs.has('missing-wreath')) {
    ctx.strokeStyle = '#2f7d5c';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(441, 292, 15, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      disc(ctx, 441 + Math.cos(a) * 15, 292 + Math.sin(a) * 15, 3.2, i % 2 ? '#e8455a' : '#f4c95d');
    }
    polygon(ctx, [[441, 310], [430, 322], [441, 320]], '#c23b54');
    polygon(ctx, [[441, 310], [452, 322], [441, 320]], '#c23b54');
  }
  // cocoa mugs steaming on the left counter
  for (const mx of [132, 160]) {
    roundRect(ctx, mx, 332, 17, 15, 3, mx === 132 ? '#e86a92' : '#51b8a8');
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.bezierCurveTo(mx + 4, 326, mx + 12, 320, mx + 7, 311);
    ctx.stroke();
  }
  // bulb garlands overhead; one bulb is missing on the twin
  bulbString(ctx, 14, 150, 320, 128, 44, -1);
  bulbString(ctx, 320, 128, 626, 150, 44, diffs.has('missing-bulb') ? 8 : -1);
  greatFir(ctx, diffs);
  lampPost(ctx, 26, true);
  lampPost(ctx, 614, !diffs.has('dark-lantern'));
  if (!diffs.has('missing-cat')) crateCat(ctx);
  else {
    // the empty crate the cat left behind
    roundRect(ctx, 44, 414, 68, 34, 4, '#96683f');
    strokeLine(ctx, 44, 431, 112, 431, '#7d5636', 3.4);
    strokeLine(ctx, 44, 414, 112, 448, '#7d5636', 3);
    strokeLine(ctx, 112, 414, 44, 448, '#7d5636', 3);
    ellipse(ctx, 78, 412, 26, 5, '#f4f7ff');
  }
  snowman(ctx, diffs.has('scarf-color') ? '#7a5fd0' : '#c23b54');
  // falling snow, identical on both panels
  const snowRand = seededRandom(2025);
  for (let i = 0; i < 130; i++) {
    ctx.globalAlpha = 0.35 + snowRand() * 0.6;
    disc(ctx, snowRand() * SCENE_W, snowRand() * 440, 1 + snowRand() * 2.4, '#ffffff');
  }
  ctx.globalAlpha = 1;
  pictureFinish(ctx, 1215);
}

export const winterMarketScene = {
  id: 'winter-market',
  name: 'Winter Night Market',
  place: 'Level 7 · snow, stalls and a snowman',
  paint: paintWinterMarket,
  differences: [
    { id: 'missing-tree-star', x: 320, y: 104, r: 34, label: 'the fir lost its star' },
    { id: 'moon-flip', x: 562, y: 62, r: 36, label: 'the crescent moon flipped' },
    { id: 'awning-color', x: 116, y: 234, r: 46, label: 'a stall awning changed colour' },
    { id: 'missing-cat', x: 78, y: 392, r: 38, label: 'the cat left its crate' },
    { id: 'scarf-color', x: 232, y: 360, r: 38, label: 'the snowman swapped his scarf' },
    { id: 'missing-bulb', x: 520, y: 190, r: 34, label: 'a garland bulb went missing' },
    { id: 'clock-time', x: 66, y: 158, r: 32, label: 'the church clock tells a new time' },
    { id: 'missing-wreath', x: 441, y: 294, r: 32, label: 'the wreath was taken down' },
    { id: 'dark-lantern', x: 614, y: 282, r: 36, label: 'a lantern went dark' },
    { id: 'bauble-color', x: 508, y: 332, r: 32, label: 'a bauble changed colour' },
  ],
};
