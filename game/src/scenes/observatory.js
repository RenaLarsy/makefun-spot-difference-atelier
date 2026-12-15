// scenes/observatory.js — "Observatory on Comet Hill", the grand finale.
// A copper dome under a ringed planet and a passing comet, an astronomer
// at her tripod, an owl on a pine branch and a little glasshouse glowing
// at the hill's edge. Ten differences hide in the sky and the grass alike:
// a comet that never came, a telescope swung the other way, a signpost
// pointing home instead of away.

import {
  SCENE_W, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, scatterStars, glow, pineTree,
  windowPane, pictureFinish,
} from '../paint-kit.js';

/** Ringed planet hanging over the hill; the twin repaints its ring. */
function ringedPlanet(ctx, ringColor) {
  const x = 522;
  const y = 94;
  glow(ctx, x, y, 92, 'rgba(150,220,210,0.28)');
  // back half of the ring, behind the disc
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.32);
  ctx.strokeStyle = ringColor;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.ellipse(0, 0, 66, 17, 0, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  // banded disc
  disc(ctx, x, y, 40, '#e8b478');
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 40, 0, Math.PI * 2);
  ctx.clip();
  roundRect(ctx, x - 42, y - 26, 84, 13, 6, '#d98e5f');
  roundRect(ctx, x - 42, y - 4, 84, 10, 5, '#f2d29b');
  roundRect(ctx, x - 42, y + 14, 84, 12, 6, '#c97b52');
  ellipse(ctx, x + 13, y + 7, 13, 7, '#e86a5a');
  ellipse(ctx, x - 22, y - 18, 10, 5, 'rgba(255,240,210,0.65)');
  ctx.restore();
  ctx.strokeStyle = 'rgba(120,70,40,0.45)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y, 40, 0, Math.PI * 2);
  ctx.stroke();
  // front half of the ring, sweeping across the disc
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.32);
  ctx.strokeStyle = ringColor;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.ellipse(0, 0, 66, 17, 0, 0, Math.PI);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,246,220,0.75)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.ellipse(0, 0, 66, 17, 0, 0.15, Math.PI - 0.15);
  ctx.stroke();
  ctx.restore();
  sparkle(ctx, x - 58, y - 44, 7, '#d8fff4');
}

/** A bright comet with a forked tail, gone entirely on the twin. */
function comet(ctx) {
  const x = 146;
  const y = 82;
  // twin tails fanning down-left, widest and faintest first
  for (const [len, wid, alpha] of [[122, 32, 0.30], [106, 22, 0.45], [86, 13, 0.65]]) {
    ctx.fillStyle = `rgba(150,230,220,${alpha})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len, y + wid + 34);
    ctx.lineTo(x - len + 26, y + 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = `rgba(255,220,160,${alpha * 0.8})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.82, y - wid * 0.4 - 16);
    ctx.lineTo(x - len * 0.82 + 30, y + 12);
    ctx.closePath();
    ctx.fill();
  }
  glow(ctx, x, y, 46, 'rgba(190,245,235,0.8)');
  disc(ctx, x, y, 13, '#eafffb');
  disc(ctx, x - 3, y - 3, 6, '#ffffff');
  sparkle(ctx, x, y, 22, 'rgba(220,255,248,0.9)');
}

/** The Kite constellation: six stars, one of which the twin mislays. */
function kiteConstellation(ctx, missingStar) {
  const stars = [
    [206, 58], [244, 38], [282, 56], [262, 96], [224, 104], [252, 140],
  ];
  ctx.strokeStyle = 'rgba(200,225,255,0.5)';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  const order = [0, 1, 2, 3, 5, 4, 0, 3];
  order.forEach((idx, i) => {
    const [x, y] = stars[idx];
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);
  stars.forEach(([x, y], i) => {
    if (missingStar && i === 1) return;
    glow(ctx, x, y, 15, 'rgba(210,235,255,0.55)');
    sparkle(ctx, x, y, i === 1 ? 11 : 8, '#eef6ff');
    disc(ctx, x, y, 2.6, '#ffffff');
  });
}

/** Milky Way: a soft diagonal river of dust and pinprick stars. */
function milkyWay(ctx) {
  const rand = seededRandom(88);
  for (let i = 0; i < 34; i++) {
    const t = rand();
    const x = 40 + t * 560;
    const y = 176 - t * 150 + (rand() - 0.5) * 56;
    ctx.globalAlpha = 0.025 + rand() * 0.05;
    ellipse(ctx, x, y, 30 + rand() * 44, 7 + rand() * 10, '#cfe4ff');
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 90; i++) {
    const t = rand();
    const x = 30 + t * 580;
    const y = 184 - t * 158 + (rand() - 0.5) * 78;
    ctx.globalAlpha = 0.3 + rand() * 0.7;
    disc(ctx, x, y, 0.7 + rand() * 1.3, '#eaf2ff');
  }
  ctx.globalAlpha = 1;
}

/**
 * The observatory: stone drum, copper dome with an open slit, and the
 * great telescope poking through it. On the twin the tube has swung to
 * watch the other side of the sky, and one round window has gone dark.
 */
function observatory(ctx, diffs) {
  const cx = 320;
  // stone drum with buttresses and a warm doorway
  roundRect(ctx, cx - 104, 268, 208, 142, 10, '#8d7d9b');
  roundRect(ctx, cx - 104, 268, 208, 20, 9, '#a08fb0');
  const stoneRand = seededRandom(31);
  for (let i = 0; i < 42; i++) {
    roundRect(ctx, cx - 98 + stoneRand() * 188, 296 + stoneRand() * 106,
      12 + stoneRand() * 18, 6, 3, 'rgba(70,58,96,0.35)');
  }
  for (const bx of [cx - 116, cx + 92]) {
    polygon(ctx, [[bx, 410], [bx + 24, 410], [bx + 16, 292], [bx + 6, 292]], '#77688c');
  }
  // arched door with a star medallion and step lanterns
  roundRect(ctx, cx - 25, 336, 50, 74, 22, '#4a3550');
  roundRect(ctx, cx - 19, 342, 38, 68, 17, '#6b4a5e');
  strokeLine(ctx, cx, 344, cx, 408, '#4a3550', 3);
  disc(ctx, cx, 366, 10, '#2e2440');
  sparkle(ctx, cx, 366, 7.5, '#ffd166');
  disc(ctx, cx - 8, 388, 3, '#ffd166');
  disc(ctx, cx + 8, 388, 3, '#ffd166');
  for (const lx of [cx - 44, cx + 44]) {
    glow(ctx, lx, 352, 26, 'rgba(255,205,120,0.55)');
    roundRect(ctx, lx - 7, 340, 14, 20, 4, '#ffd98a');
    polygon(ctx, [[lx - 10, 341], [lx + 10, 341], [lx, 330]], '#3a2c4a');
  }
  // windows: two square, one round — the round one sleeps on the twin
  windowPane(ctx, cx - 82, 306, 26, 34, true, '#4a3a5e');
  windowPane(ctx, cx + 56, 306, 26, 34, true, '#4a3a5e');
  const roundLit = !diffs.has('dark-window');
  if (roundLit) glow(ctx, cx + 64, 368, 34, 'rgba(255,205,120,0.5)');
  disc(ctx, cx + 64, 368, 17, '#4a3a5e');
  disc(ctx, cx + 64, 368, 13, roundLit ? '#ffd98a' : '#2c3e57');
  strokeLine(ctx, cx + 51, 368, cx + 77, 368, '#4a3a5e', 3);
  strokeLine(ctx, cx + 64, 355, cx + 64, 381, '#4a3a5e', 3);
  windowPane(ctx, cx - 76, 356, 24, 30, true, '#4a3a5e');
  // copper dome: verdigris panels, riveted seams, open slit
  ctx.fillStyle = '#3f8f83';
  ctx.beginPath();
  ctx.arc(cx, 272, 98, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, 272, 98, Math.PI, 0);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.07)' : 'rgba(10,50,48,0.14)';
    ctx.fillRect(cx - 98 + i * 28, 168, 28, 108);
  }
  ellipse(ctx, cx - 38, 212, 52, 30, 'rgba(190,240,225,0.20)');
  ctx.restore();
  ctx.strokeStyle = '#2c6b62';
  ctx.lineWidth = 3;
  for (const a of [0.35, 0.7, 1.05, 2.09, 2.44, 2.79]) {
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(Math.PI + a) * 98, 272 + Math.sin(Math.PI + a) * 98);
    ctx.lineTo(cx + Math.cos(Math.PI + a) * 30, 272 + Math.sin(Math.PI + a) * 30);
    ctx.stroke();
  }
  roundRect(ctx, cx - 108, 264, 216, 15, 6, '#2c6b62');
  // the slit: a dark wedge from crown to rim
  polygon(ctx, [[cx - 13, 272], [cx + 21, 272], [cx + 15, 176], [cx - 4, 172]], '#141c33');
  // great telescope through the slit; the twin swings it left
  const swung = diffs.has('telescope-swing');
  const tipX = swung ? cx - 86 : cx + 88;
  const tipY = 128;
  const baseX = cx + 4;
  const baseY = 252;
  strokeLine(ctx, baseX, baseY, tipX, tipY, '#5e4a7a', 21);
  strokeLine(ctx, baseX, baseY, tipX, tipY, '#8a6fb8', 13);
  const midX = baseX + (tipX - baseX) * 0.62;
  const midY = baseY + (tipY - baseY) * 0.62;
  strokeLine(ctx, midX, midY, tipX, tipY, '#c9a86a', 15);
  glow(ctx, tipX, tipY, 30, 'rgba(170,230,255,0.65)');
  disc(ctx, tipX, tipY, 11, '#dff4ff');
  disc(ctx, tipX, tipY, 6, '#7ad0e8');
  // finder scope riding on top of the tube
  strokeLine(ctx, midX - 6, midY - 14, tipX - (swung ? -14 : 14), tipY + 16, '#3a2c4a', 6);
  // weathervane star on the crown
  strokeLine(ctx, cx - 34, 186, cx - 34, 156, '#2c6b62', 4);
  sparkle(ctx, cx - 34, 148, 10, '#ffd166');
}

/** Astronomer at a tripod telescope; the twin swaps her bobble hat. */
function astronomer(ctx, hatColor) {
  const x = 212;
  const ground = 452;
  ellipse(ctx, x + 8, ground + 4, 52, 8, 'rgba(10,30,34,0.35)');
  // tripod and little brass telescope aimed at the comet
  strokeLine(ctx, x + 34, 398, x + 16, ground, '#4a3550', 5);
  strokeLine(ctx, x + 34, 398, x + 52, ground, '#4a3550', 5);
  strokeLine(ctx, x + 34, 398, x + 36, ground, '#3a2c4a', 5);
  strokeLine(ctx, x + 18, 408, x + 66, 366, '#8a6fb8', 13);
  strokeLine(ctx, x + 46, 385, x + 66, 366, '#c9a86a', 10);
  disc(ctx, x + 67, 365, 6.5, '#dff4ff');
  // coat, scarf, boots
  polygon(ctx, [[x - 17, ground], [x - 12, 392], [x + 13, 392], [x + 18, ground]], '#c2543e');
  polygon(ctx, [[x - 17, ground], [x - 12, 392], [x - 2, 392], [x - 3, ground]], '#a8432f');
  roundRect(ctx, x - 14, 434, 30, 8, 3, '#8a3524');
  roundRect(ctx, x - 16, ground - 4, 13, 8, 3, '#3a2c4a');
  roundRect(ctx, x + 4, ground - 4, 13, 8, 3, '#3a2c4a');
  // arm reaching to the eyepiece, other holding a star chart
  strokeLine(ctx, x + 8, 400, x + 26, 396, '#c2543e', 10);
  disc(ctx, x + 28, 396, 5.5, '#f2c49b');
  polygon(ctx, [[x - 34, 414], [x - 12, 406], [x - 10, 432], [x - 32, 438]], '#f4ecd9');
  sparkle(ctx, x - 24, 418, 4.5, '#8a6fb8');
  disc(ctx, x - 16, 428, 2, '#c2543e');
  // head, hair, bobble hat (the colour that changes)
  disc(ctx, x, 376, 15, '#f2c49b');
  ellipse(ctx, x - 12, 388, 6, 13, '#5b3a29');
  ctx.fillStyle = hatColor;
  ctx.beginPath();
  ctx.arc(x, 372, 16, Math.PI, 0);
  ctx.fill();
  roundRect(ctx, x - 17, 368, 34, 8, 4, hatColor);
  disc(ctx, x, 354, 6.5, '#f4ecd9');
  disc(ctx, x + 6, 378, 2.4, '#3a2c4a');
  ellipse(ctx, x + 11, 384, 4, 2.6, 'rgba(244,150,130,0.75)');
  // scarf tails in the wind
  roundRect(ctx, x - 13, 388, 27, 9, 4, '#f4c95d');
  polygon(ctx, [[x - 12, 392], [x - 34, 402], [x - 30, 412], [x - 10, 400]], '#f4c95d');
}

/** Owl blinking on a pine branch; on the twin the branch is bare. */
function branchOwl(ctx, present) {
  // the branch itself always hangs there
  strokeLine(ctx, 6, 330, 128, 306, '#4a3550', 9);
  strokeLine(ctx, 52, 322, 84, 292, '#4a3550', 6);
  for (const [lx, ly] of [[26, 318], [66, 308], [108, 300], [84, 292]]) {
    ellipse(ctx, lx, ly, 17, 7, '#1f5c46');
    ellipse(ctx, lx + 6, ly - 5, 13, 6, '#276b50');
  }
  if (!present) return;
  const x = 82;
  const y = 282;
  glow(ctx, x, y, 42, 'rgba(255,220,160,0.35)');
  ellipse(ctx, x, y + 8, 21, 26, '#8a6844');
  ellipse(ctx, x, y + 16, 13, 17, '#e8d3ae');
  for (const dy of [8, 18, 28]) {
    ctx.strokeStyle = '#b08d5a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x, y + dy, 8, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }
  disc(ctx, x, y - 18, 17, '#9c764c');
  polygon(ctx, [[x - 16, y - 28], [x - 18, y - 42], [x - 5, y - 32]], '#8a6844');
  polygon(ctx, [[x + 16, y - 28], [x + 18, y - 42], [x + 5, y - 32]], '#8a6844');
  disc(ctx, x - 7, y - 18, 7.5, '#f4ecd9');
  disc(ctx, x + 7, y - 18, 7.5, '#f4ecd9');
  disc(ctx, x - 7, y - 18, 3.6, '#2e2440');
  disc(ctx, x + 7, y - 18, 3.6, '#2e2440');
  disc(ctx, x - 8.4, y - 19.6, 1.3, '#ffffff');
  disc(ctx, x + 5.6, y - 19.6, 1.3, '#ffffff');
  polygon(ctx, [[x - 3.4, y - 11], [x + 3.4, y - 11], [x, y - 5]], '#f2813c');
  ellipse(ctx, x - 20, y + 10, 7, 17, '#77603e');
  ellipse(ctx, x + 20, y + 10, 7, 17, '#77603e');
  strokeLine(ctx, x - 8, y + 34, x - 8, y + 40, '#f2813c', 3.4);
  strokeLine(ctx, x + 8, y + 34, x + 8, y + 40, '#f2813c', 3.4);
}

/** Wooden signpost; the twin turns its arrow the other way. */
function signpost(ctx, flipped) {
  const x = 138;
  ellipse(ctx, x, 456, 30, 6, 'rgba(10,30,34,0.35)');
  roundRect(ctx, x - 5, 382, 10, 72, 3, '#6b4a36');
  disc(ctx, x, 380, 7, '#8a6844');
  const dir = flipped ? -1 : 1;
  polygon(ctx, [
    [x - 34 * dir, 392], [x + 30 * dir, 392], [x + 46 * dir, 402],
    [x + 30 * dir, 412], [x - 34 * dir, 412],
  ], '#96683f');
  polygon(ctx, [
    [x - 34 * dir, 392], [x + 30 * dir, 392], [x + 46 * dir, 402],
    [x + 30 * dir, 412], [x - 34 * dir, 412],
  ], 'rgba(0,0,0,0)');
  sparkle(ctx, x + 8 * dir, 402, 6, '#ffd166');
  disc(ctx, x - 18 * dir, 402, 3, '#f4ecd9');
  disc(ctx, x - 4 * dir, 402, 2.2, '#f4ecd9');
  // a second, smaller board under it that never moves
  polygon(ctx, [[x - 26, 422], [x + 26, 422], [x + 26, 436], [x - 26, 436]], '#7d5636');
  disc(ctx, x - 12, 429, 2.6, '#ffd166');
  disc(ctx, x + 2, 429, 2.6, '#7ad0c2');
  disc(ctx, x + 14, 429, 2.6, '#ff9ab0');
}

/** Glasshouse at the hill's edge, sunflowers nodding inside. */
function glasshouse(ctx, flowerColor) {
  const x = 478;
  const base = 448;
  ellipse(ctx, x + 52, base + 4, 74, 8, 'rgba(10,30,34,0.35)');
  glow(ctx, x + 52, 392, 78, 'rgba(255,205,120,0.30)');
  // glass panes with a warm interior
  roundRect(ctx, x, 368, 104, 80, 6, 'rgba(190,235,225,0.30)');
  roundRect(ctx, x + 5, 373, 94, 70, 5, 'rgba(255,214,150,0.38)');
  polygon(ctx, [[x - 6, 370], [x + 52, 326], [x + 110, 370]], 'rgba(190,235,225,0.42)');
  ctx.strokeStyle = '#d8f2ea';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(x - 6, 370);
  ctx.lineTo(x + 52, 326);
  ctx.lineTo(x + 110, 370);
  ctx.stroke();
  for (const fx of [x, x + 26, x + 52, x + 78, x + 104]) {
    strokeLine(ctx, fx, 368, fx, base, '#d8f2ea', 3);
  }
  strokeLine(ctx, x, 408, x + 104, 408, '#d8f2ea', 3);
  roundRect(ctx, x - 4, base - 4, 112, 10, 4, '#5e4a7a');
  // plant rows: leafy mounds, tomato dots, tall sunflowers
  for (const px of [x + 16, x + 40, x + 88]) {
    ellipse(ctx, px, 436, 15, 11, '#2f7d5c');
    ellipse(ctx, px - 6, 428, 10, 8, '#37906a');
    disc(ctx, px + 4, 432, 3.4, '#e8455a');
    disc(ctx, px - 7, 438, 3, '#e8455a');
  }
  for (const [px, top] of [[x + 24, 384], [x + 80, 378]]) {
    strokeLine(ctx, px, 444, px, top + 12, '#2f7d5c', 4);
    ellipse(ctx, px - 8, top + 30, 9, 4.6, '#37906a');
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ellipse(ctx, px + Math.cos(a) * 11, top + Math.sin(a) * 11, 6, 3.6, flowerColor);
    }
    disc(ctx, px, top, 7.5, '#6b4a2a');
    disc(ctx, px - 2, top - 2, 1.8, '#8a6844');
    disc(ctx, px + 3, top + 2, 1.8, '#8a6844');
  }
  // watering can by the door step
  roundRect(ctx, x + 44, 428, 20, 16, 4, '#51b8a8');
  strokeLine(ctx, x + 64, 432, x + 76, 424, '#51b8a8', 4.6);
  ctx.strokeStyle = '#51b8a8';
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.arc(x + 54, 428, 9, Math.PI, 0);
  ctx.stroke();
}

/** Lanterns along the winding path; one burns teal on the twin. */
function lanternPath(ctx, tealLantern) {
  const spots = [[352, 448], [404, 436], [448, 448]];
  spots.forEach(([x, y], i) => {
    const teal = tealLantern && i === 1;
    strokeLine(ctx, x, y + 12, x, y - 16, '#3a2c4a', 4.4);
    glow(ctx, x, y - 24, 30, teal ? 'rgba(90,230,210,0.6)' : 'rgba(255,205,120,0.6)');
    polygon(ctx, [[x - 10, y - 32], [x + 10, y - 32], [x, y - 42]], '#3a2c4a');
    roundRect(ctx, x - 8, y - 32, 16, 19, 4, teal ? '#5ae6d2' : '#ffd98a');
    strokeLine(ctx, x, y - 32, x, y - 13, '#3a2c4a', 2.4);
    disc(ctx, x, y - 22, 3.6, teal ? '#eafffb' : '#fff6dd');
  });
}

function paintObservatory(ctx, diffs) {
  skyGradient(ctx, [[0, '#0d1b33'], [0.42, '#14304a'], [0.72, '#1b4a5e'], [1, '#256a72']]);
  scatterStars(ctx, 1208, 130, 300, '#eaf2ff');
  milkyWay(ctx);
  if (!diffs.has('missing-comet')) comet(ctx);
  kiteConstellation(ctx, diffs.has('missing-star'));
  ringedPlanet(ctx, diffs.has('ring-color') ? '#5ae6d2' : '#ff9a7a');
  // distant ridge and pine silhouettes
  polygon(ctx, [[0, 356], [110, 316], [230, 344], [360, 312], [480, 342], [640, 318], [640, 480], [0, 480]], '#173d4a');
  pineTree(ctx, 44, 392, 118, ['#123c3a', '#17493f'], null);
  pineTree(ctx, 606, 388, 104, ['#123c3a', '#17493f'], null);
  pineTree(ctx, 566, 400, 76, ['#17493f', '#1f5c46'], null);
  // the hill itself, with a pale path curling to the door
  polygon(ctx, [[0, 420], [150, 396], [330, 406], [500, 394], [640, 414], [640, 480], [0, 480]], '#1e5c4e');
  ellipse(ctx, 320, 486, 380, 52, '#276b57');
  ctx.strokeStyle = 'rgba(232,211,174,0.75)';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(320, 414);
  ctx.bezierCurveTo(330, 440, 400, 446, 470, 462);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(232,211,174,0.4)';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(320, 414);
  ctx.bezierCurveTo(296, 438, 240, 452, 168, 468);
  ctx.stroke();
  // grass tufts and night flowers, identical on both panels
  const grassRand = seededRandom(64);
  for (let i = 0; i < 70; i++) {
    const gx = grassRand() * SCENE_W;
    const gy = 412 + grassRand() * 62;
    strokeLine(ctx, gx, gy, gx - 3, gy - 8 - grassRand() * 6, '#37906a', 2.2);
    strokeLine(ctx, gx + 3, gy, gx + 6, gy - 7 - grassRand() * 6, '#2f7d5c', 2.2);
  }
  const flowerRand = seededRandom(97);
  for (let i = 0; i < 26; i++) {
    const fx = flowerRand() * SCENE_W;
    const fy = 420 + flowerRand() * 52;
    disc(ctx, fx, fy, 2.6, ['#ff9ab0', '#ffd166', '#c48dff', '#eaf2ff'][i % 4]);
  }
  // low fence along the left slope
  for (let i = 0; i < 5; i++) {
    const fx = 18 + i * 34;
    const fy = 428 - i * 3;
    roundRect(ctx, fx, fy - 22, 6, 26, 2, '#5e4a3a');
    if (i < 4) strokeLine(ctx, fx + 3, fy - 16, fx + 37, fy - 19, '#6b563f', 4);
  }
  observatory(ctx, diffs);
  branchOwl(ctx, !diffs.has('missing-owl'));
  signpost(ctx, diffs.has('sign-flip'));
  astronomer(ctx, diffs.has('hat-color') ? '#7a5fd0' : '#e86a5a');
  glasshouse(ctx, diffs.has('flower-color') ? '#c48dff' : '#f4c95d');
  lanternPath(ctx, diffs.has('lantern-color'));
  // fireflies drifting over the grass
  const flyRand = seededRandom(515);
  for (let i = 0; i < 22; i++) {
    const fx = flyRand() * SCENE_W;
    const fy = 356 + flyRand() * 104;
    glow(ctx, fx, fy, 9, 'rgba(255,230,150,0.5)');
    disc(ctx, fx, fy, 1.9, '#ffe696');
  }
  pictureFinish(ctx, 1512);
}

export const observatoryScene = {
  id: 'observatory',
  name: 'Observatory on Comet Hill',
  place: 'Level 8 · the grand finale, mind the comet',
  paint: paintObservatory,
  differences: [
    { id: 'missing-comet', x: 140, y: 84, r: 38, label: 'the comet never came' },
    { id: 'ring-color', x: 522, y: 94, r: 40, label: "the planet's ring changed colour" },
    { id: 'telescope-swing', x: 366, y: 168, r: 40, label: 'the great telescope swung around' },
    { id: 'missing-owl', x: 82, y: 282, r: 36, label: 'the owl left its branch' },
    { id: 'hat-color', x: 212, y: 368, r: 34, label: 'the astronomer swapped her hat' },
    { id: 'flower-color', x: 530, y: 382, r: 38, label: 'the sunflowers changed colour' },
    { id: 'dark-window', x: 384, y: 368, r: 32, label: 'a round window went dark' },
    { id: 'sign-flip', x: 138, y: 402, r: 34, label: 'the signpost points the other way' },
    { id: 'lantern-color', x: 404, y: 414, r: 32, label: 'a path lantern burns teal' },
    { id: 'missing-star', x: 244, y: 42, r: 32, label: 'a constellation star went missing' },
  ],
};
