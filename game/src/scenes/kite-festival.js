// scenes/kite-festival.js — "The Kite Festival at Dusk", the encore.
// The tour ends outdoors: a meadow at golden hour, a string of paper
// lanterns sagging between two poles, a kite cart with a striped awning,
// and a sky busy with diamond kites tugging at their strings. A cat
// supervises from the fence, a picnic waits on its blanket, and the
// little windmill on the hill turns in the same breeze that lifts
// everything else. Ten differences hide from the lanterns to the lawn —
// a kite repainted, a cat that wandered off, a sun that sank early.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, cloud, distantBird, glow, pictureFinish,
} from '../paint-kit.js';

const WOOD = '#8a5a3b';
const WOOD_DARK = '#5f3d26';

/** A diamond kite with cross spars, a bow tail and a sagging string. */
function diamondKite(ctx, x, y, size, leftColor, rightColor, tailColor, anchorX, anchorY) {
  // string first, so the kite body paints over its top end
  ctx.strokeStyle = 'rgba(255,248,230,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.4);
  ctx.quadraticCurveTo((x + anchorX) / 2 + 26, (y + anchorY) / 2, anchorX, anchorY);
  ctx.stroke();
  // bow tail curling below the kite
  ctx.strokeStyle = 'rgba(90,60,40,0.7)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x, y + size);
  ctx.quadraticCurveTo(x - size * 0.5, y + size * 1.45, x + size * 0.12, y + size * 1.9);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const bx = x - Math.sin(t * Math.PI) * size * 0.34 + t * size * 0.12;
    const by = y + size + t * size * 0.9;
    polygon(ctx, [[bx - 11, by - 6], [bx, by], [bx - 11, by + 6]], tailColor);
    polygon(ctx, [[bx + 11, by - 6], [bx, by], [bx + 11, by + 6]], tailColor);
    disc(ctx, bx, by, 3.2, '#fff3d9');
  }
  // sail: two triangles split by the spine, a pale belly band
  polygon(ctx, [[x, y - size], [x - size * 0.72, y], [x, y + size]], leftColor);
  polygon(ctx, [[x, y - size], [x + size * 0.72, y], [x, y + size]], rightColor);
  polygon(ctx, [[x - size * 0.72, y], [x + size * 0.72, y], [x, y + size * 0.42]],
    'rgba(255,243,217,0.55)');
  strokeLine(ctx, x, y - size, x, y + size, WOOD_DARK, 3.4);
  strokeLine(ctx, x - size * 0.72, y, x + size * 0.72, y, WOOD_DARK, 3.4);
  disc(ctx, x, y, 5.5, '#fff3d9');
  sparkle(ctx, x - size * 0.34, y - size * 0.42, 7, 'rgba(255,255,255,0.9)');
}

/** A small striped delta kite, the one that may slip its string. */
function deltaKite(ctx, x, y, size, anchorX, anchorY) {
  ctx.strokeStyle = 'rgba(255,248,230,0.8)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.3);
  ctx.quadraticCurveTo((x + anchorX) / 2 - 20, (y + anchorY) / 2, anchorX, anchorY);
  ctx.stroke();
  const stripes = ['#e86a5a', '#f4ecd9', '#51b8a8', '#f4ecd9', '#e8b13c'];
  for (let i = 0; i < stripes.length; i++) {
    const t0 = i / stripes.length;
    const t1 = (i + 1) / stripes.length;
    polygon(ctx, [
      [x - size + t0 * size * 2, y + size * 0.55],
      [x - size + t1 * size * 2, y + size * 0.55],
      [x, y - size * 0.75],
    ], stripes[i]);
  }
  strokeLine(ctx, x - size, y + size * 0.55, x + size, y + size * 0.55, WOOD_DARK, 3);
  // ribbon tails
  for (const dx of [-0.6, 0, 0.6]) {
    ctx.strokeStyle = dx === 0 ? '#e86a92' : '#7a9ae8';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + dx * size, y + size * 0.55);
    ctx.quadraticCurveTo(x + dx * size - 10, y + size * 1.05,
      x + dx * size + 6, y + size * 1.5);
    ctx.stroke();
  }
}

/** Paper lantern on the festoon string; one may change its glow. */
function lantern(ctx, x, y, color, shade) {
  glow(ctx, x, y, 30, 'rgba(255,205,130,0.5)');
  ellipse(ctx, x, y, 15, 18, color);
  for (const dx of [-9, -4.5, 0, 4.5, 9]) {
    ctx.strokeStyle = shade;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, 15 - Math.abs(dx) * 1.1), 18, 0, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  }
  roundRect(ctx, x - 7, y - 21, 14, 5, 2, WOOD_DARK);
  roundRect(ctx, x - 7, y + 16, 14, 5, 2, WOOD_DARK);
  strokeLine(ctx, x, y + 21, x, y + 32, '#e86a92', 2.6);
  disc(ctx, x, y + 35, 3.4, '#e86a92');
  ellipse(ctx, x - 5, y - 6, 5, 8, 'rgba(255,255,255,0.45)');
}

/** The kite cart: striped awning, spare kites racked like umbrellas. */
function kiteCart(ctx, awningA, awningB) {
  const x = 238;
  const y = 330;
  ellipse(ctx, x + 82, y + 104, 104, 12, 'rgba(60,36,20,0.35)');
  // racked spare kites behind the counter
  const rack = [
    [x + 18, '#51b8a8', '#37907e'], [x + 52, '#e8b13c', '#c98f2a'],
    [x + 86, '#7a5fd0', '#5d45a8'], [x + 120, '#e86a92', '#c2547a'],
  ];
  for (const [kx, a, b] of rack) {
    polygon(ctx, [[kx, y - 58], [kx - 17, y - 14], [kx, y + 26]], a);
    polygon(ctx, [[kx, y - 58], [kx + 17, y - 14], [kx, y + 26]], b);
    strokeLine(ctx, kx, y - 58, kx, y + 26, WOOD_DARK, 2.6);
  }
  // cart body and counter
  roundRect(ctx, x, y + 18, 164, 62, 9, '#b84a5a');
  roundRect(ctx, x, y + 18, 164, 14, 7, 'rgba(255,255,255,0.22)');
  roundRect(ctx, x - 8, y + 8, 180, 15, 6, WOOD);
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, x + 14 + i * 40, y + 44, 26, 24, 4, 'rgba(255,243,217,0.85)');
    sparkle(ctx, x + 27 + i * 40, y + 56, 7, '#e8b13c');
  }
  // spoked wheels
  for (const wx of [x + 30, x + 134]) {
    disc(ctx, wx, y + 92, 19, WOOD_DARK);
    disc(ctx, wx, y + 92, 14, '#e8d5b0');
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      strokeLine(ctx, wx - Math.cos(a) * 13, y + 92 - Math.sin(a) * 13,
        wx + Math.cos(a) * 13, y + 92 + Math.sin(a) * 13, WOOD, 3);
    }
    disc(ctx, wx, y + 92, 4.5, '#c23b54');
  }
  // awning poles and the striped canopy, scalloped edge
  for (const px of [x + 6, x + 158]) strokeLine(ctx, px, y + 12, px, y - 74, WOOD_DARK, 5);
  for (let i = 0; i < 8; i++) {
    const sx = x - 14 + i * 24;
    polygon(ctx, [[sx, y - 74], [sx + 24, y - 74], [sx + 19, y - 40], [sx + 5, y - 40]],
      i % 2 ? awningB : awningA);
    ellipse(ctx, sx + 12, y - 40, 12, 7, i % 2 ? awningB : awningA);
  }
  roundRect(ctx, x - 16, y - 80, 196, 9, 4, WOOD_DARK);
  sparkle(ctx, x + 82, y - 96, 8, '#ffe9b0');
}

/** Little hill windmill; its sail cross may turn a quarter. */
function windmill(ctx, sailAngle, flagColor) {
  const x = 552;
  const baseY = 356;
  polygon(ctx, [[x - 30, baseY], [x + 30, baseY], [x + 17, baseY - 104], [x - 17, baseY - 104]],
    '#f4ecd9');
  polygon(ctx, [[x - 30, baseY], [x - 6, baseY], [x - 10, baseY - 104], [x - 17, baseY - 104]],
    'rgba(190,160,120,0.5)');
  polygon(ctx, [[x - 24, baseY - 104], [x + 24, baseY - 104], [x, baseY - 138]], '#b84a5a');
  roundRect(ctx, x - 10, baseY - 44, 20, 44, 8, WOOD_DARK);
  disc(ctx, x + 5, baseY - 22, 3, '#e8b13c');
  roundRect(ctx, x - 8, baseY - 88, 16, 20, 3, '#ffd98a');
  strokeLine(ctx, x, baseY - 88, x, baseY - 68, WOOD_DARK, 2.4);
  // pennant on the cap
  strokeLine(ctx, x, baseY - 138, x, baseY - 158, WOOD_DARK, 3);
  polygon(ctx, [[x, baseY - 158], [x + 30, baseY - 151], [x, baseY - 144]], flagColor);
  // four lattice sails
  const hubY = baseY - 116;
  for (let i = 0; i < 4; i++) {
    const a = sailAngle + (i / 4) * Math.PI * 2;
    const tipX = x + Math.cos(a) * 58;
    const tipY = hubY + Math.sin(a) * 58;
    const sideX = Math.cos(a + Math.PI / 2) * 15;
    const sideY = Math.sin(a + Math.PI / 2) * 15;
    polygon(ctx, [[x, hubY], [tipX, tipY], [tipX + sideX, tipY + sideY]],
      'rgba(255,248,230,0.92)');
    strokeLine(ctx, x, hubY, tipX, tipY, WOOD_DARK, 4);
    strokeLine(ctx, tipX, tipY, tipX + sideX, tipY + sideY, WOOD, 3);
  }
  disc(ctx, x, hubY, 8, '#c23b54');
  disc(ctx, x, hubY, 3.6, '#fff3d9');
}

/** The fence cat, sitting where the breeze smells of picnic. */
function fenceCat(ctx, x, y) {
  ellipse(ctx, x, y + 16, 17, 20, '#4a3b52');
  ellipse(ctx, x, y + 22, 10, 13, '#e8d5b0');
  // tail curled around the fence rail
  ctx.strokeStyle = '#4a3b52';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 14, y + 30);
  ctx.quadraticCurveTo(x + 34, y + 34, x + 36, y + 12);
  ctx.stroke();
  disc(ctx, x + 36, y + 9, 5, '#e8d5b0');
  disc(ctx, x, y - 8, 15, '#55455f');
  polygon(ctx, [[x - 13, y - 16], [x - 10, y - 30], [x - 2, y - 19]], '#55455f');
  polygon(ctx, [[x + 13, y - 16], [x + 10, y - 30], [x + 2, y - 19]], '#55455f');
  polygon(ctx, [[x - 10, y - 18], [x - 9, y - 26], [x - 4, y - 19]], '#f28bb4');
  polygon(ctx, [[x + 10, y - 18], [x + 9, y - 26], [x + 4, y - 19]], '#f28bb4');
  // contented closed eyes and whiskers
  for (const dx of [-6, 6]) {
    ctx.strokeStyle = '#f4ecd9';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x + dx, y - 9, 4, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  polygon(ctx, [[x - 3, y - 3], [x + 3, y - 3], [x, y + 1]], '#f28bb4');
  for (const s of [-1, 1]) {
    strokeLine(ctx, x + s * 8, y - 2, x + s * 20, y - 5, 'rgba(244,236,217,0.8)', 1.8);
    strokeLine(ctx, x + s * 8, y + 1, x + s * 20, y + 3, 'rgba(244,236,217,0.8)', 1.8);
  }
  // red collar with a bell
  ctx.strokeStyle = '#c23b54';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y + 4, 11, Math.PI * 0.2, Math.PI * 0.8);
  ctx.stroke();
  disc(ctx, x, y + 15, 4.4, '#e8b13c');
  for (const dx of [-9, 9]) ellipse(ctx, x + dx, y + 36, 8, 5, '#4a3b52');
}

/** Apple tree with a rope swing; one cluster may ripen gold. */
function appleTree(ctx, appleColor, showSwing) {
  const x = 92;
  // trunk and branches
  polygon(ctx, [[x - 13, 408], [x + 13, 408], [x + 7, 300], [x - 7, 300]], '#6b4630');
  strokeLine(ctx, x, 318, x - 52, 268, '#6b4630', 13);
  strokeLine(ctx, x, 310, x + 56, 258, '#6b4630', 13);
  strokeLine(ctx, x, 300, x + 6, 238, '#6b4630', 11);
  // canopy blobs, dusk-lit on the sun side
  const blobs = [
    [x, 218, 74], [x - 58, 252, 52], [x + 58, 248, 54],
    [x - 30, 188, 50], [x + 36, 184, 52], [x + 2, 262, 58],
  ];
  for (const [bx, by, br] of blobs) disc(ctx, bx, by, br, '#3e7d4e');
  for (const [bx, by, br] of blobs) {
    ellipse(ctx, bx + br * 0.34, by - br * 0.3, br * 0.55, br * 0.42, 'rgba(255,190,110,0.35)');
  }
  const rand = seededRandom(90210);
  for (let i = 0; i < 42; i++) {
    const a = rand() * Math.PI * 2;
    const rr = rand() * 86;
    disc(ctx, x + Math.cos(a) * rr, 226 + Math.sin(a) * rr * 0.72, 5 + rand() * 5,
      i % 3 ? '#2f6640' : '#4c945e');
  }
  // apples: one proud cluster at lower right changes colour
  const apples = [[-52, 238], [-18, 196], [24, 176], [58, 224], [-64, 282], [6, 252]];
  for (const [dx, dy] of apples) {
    disc(ctx, x + dx, dy, 7.5, '#d94f5a');
    disc(ctx, x + dx - 2.4, dy - 2.6, 2.4, 'rgba(255,255,255,0.75)');
    strokeLine(ctx, x + dx, dy - 7, x + dx + 3, dy - 12, '#5f3d26', 2.4);
  }
  for (const [dx, dy] of [[44, 272], [62, 258], [52, 288]]) {
    disc(ctx, x + dx, dy, 8.5, appleColor);
    disc(ctx, x + dx - 2.8, dy - 3, 2.8, 'rgba(255,255,255,0.8)');
    strokeLine(ctx, x + dx, dy - 8, x + dx + 3, dy - 13, '#5f3d26', 2.4);
  }
  sparkle(ctx, x + 52, 262, 8, '#ffe9b0');
  // rope swing hanging from the left branch; it may be taken in
  if (!showSwing) return;
  strokeLine(ctx, x - 52, 268, x - 58, 352, '#d9c8ae', 3.4);
  strokeLine(ctx, x - 30, 282, x - 34, 352, '#d9c8ae', 3.4);
  roundRect(ctx, x - 70, 352, 48, 9, 4, WOOD);
  roundRect(ctx, x - 70, 352, 48, 3.6, 2, '#b07a4f');
}

/** Picnic blanket in the foreground; the cake may be eaten already. */
function picnic(ctx, showCake, basketColor) {
  const x = 452;
  const y = 414;
  // checked blanket in perspective
  polygon(ctx, [[x - 86, y + 44], [x + 92, y + 44], [x + 66, y - 16], [x - 60, y - 16]], '#f4ecd9');
  for (let i = 0; i < 5; i++) {
    const t = i / 5;
    polygon(ctx, [
      [x - 86 + t * 178, y + 44], [x - 86 + (t + 0.1) * 178, y + 44],
      [x - 60 + (t + 0.1) * 126, y - 16], [x - 60 + t * 126, y - 16],
    ], 'rgba(200,80,95,0.55)');
  }
  for (let i = 0; i < 3; i++) {
    const yy = y - 6 + i * 17;
    strokeLine(ctx, x - 68 + i * 6, yy, x + 74 - i * 6, yy, 'rgba(200,80,95,0.55)', 7);
  }
  // basket with a cloth peeking out
  roundRect(ctx, x - 58, y - 34, 54, 38, 7, basketColor);
  roundRect(ctx, x - 58, y - 34, 54, 10, 5, 'rgba(255,255,255,0.25)');
  ctx.strokeStyle = WOOD_DARK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x - 31, y - 32, 22, Math.PI, 0);
  ctx.stroke();
  polygon(ctx, [[x - 50, y - 34], [x - 34, y - 52], [x - 18, y - 34]], '#f7efdc');
  disc(ctx, x - 31, y - 16, 5, '#e8b13c');
  // lemonade jug and two glasses
  polygon(ctx, [[x + 34, y - 30], [x + 58, y - 30], [x + 54, y + 6], [x + 38, y + 6]],
    'rgba(255,214,120,0.9)');
  ellipse(ctx, x + 46, y - 30, 12, 4.4, '#ffe9b0');
  disc(ctx, x + 42, y - 14, 6, '#f2c94c');
  disc(ctx, x + 50, y - 4, 5, '#f2c94c');
  for (const gx of [x + 8, x + 66]) {
    polygon(ctx, [[gx - 7, y - 12], [gx + 7, y - 12], [gx + 5, y + 8], [gx - 5, y + 8]],
      'rgba(255,233,176,0.9)');
    strokeLine(ctx, gx + 3, y - 12, gx + 9, y - 26, '#e86a92', 3);
  }
  if (showCake) {
    // strawberry cake on a stand, one slice already brave
    ellipse(ctx, x - 2, y + 16, 34, 7, '#d9c8ae');
    strokeLine(ctx, x - 2, y + 16, x - 2, y + 28, '#b8a888', 5);
    ellipse(ctx, x - 2, y + 30, 20, 5, '#d9c8ae');
    roundRect(ctx, x - 30, y - 8, 56, 24, 6, '#f7e3ee');
    roundRect(ctx, x - 30, y - 8, 56, 9, 4, '#f28bb4');
    for (const dx of [-18, -2, 14]) {
      disc(ctx, x + dx, y - 14, 7, '#d94f5a');
      polygon(ctx, [[x + dx - 5, y - 19], [x + dx + 5, y - 19], [x + dx, y - 26]], '#37906a');
      disc(ctx, x + dx - 2, y - 16, 2, 'rgba(255,255,255,0.8)');
    }
    sparkle(ctx, x + 22, y - 22, 6, '#ffe9b0');
  }
}

function paintKiteFestival(ctx, diffs) {
  // dusk sky, peach at the horizon cooling to violet overhead
  skyGradient(ctx, [[0, '#4a4a86'], [0.42, '#9a6a9e'], [0.72, '#e88a6e'], [1, '#f7c873']]);
  const rand = seededRandom(31415);
  for (let i = 0; i < 46; i++) {
    const sx = rand() * SCENE_W;
    const sy = rand() * 130;
    disc(ctx, sx, sy, 0.9 + rand() * 1.4, 'rgba(255,244,220,0.85)');
  }
  // the sun, low over the far hill; on the twin it has sunk a notch
  const sunY = diffs.has('sun-sank') ? 252 : 224;
  glow(ctx, 470, sunY, 110, 'rgba(255,190,110,0.65)');
  disc(ctx, 470, sunY, 40, '#ffd98a');
  disc(ctx, 470, sunY, 32, '#ffe9b0');
  cloud(ctx, 150, 66, 0.9, 'rgba(255,214,190,0.9)', 'rgba(200,140,170,0.75)');
  cloud(ctx, 520, 52, 0.75, 'rgba(255,224,200,0.9)', 'rgba(200,140,170,0.7)');
  cloud(ctx, 330, 108, 0.6, 'rgba(255,205,180,0.85)', 'rgba(190,130,165,0.7)');
  distantBird(ctx, 250, 64, 13, 'rgba(60,44,80,0.85)');
  distantBird(ctx, 292, 84, 10, 'rgba(60,44,80,0.8)');
  distantBird(ctx, 96, 118, 11, 'rgba(60,44,80,0.8)');
  // far hills, then the meadow
  polygon(ctx, [[0, 300], [130, 252], [300, 292], [460, 248], [640, 296],
    [640, SCENE_H], [0, SCENE_H]], '#7a6a8e');
  polygon(ctx, [[0, 340], [180, 306], [400, 334], [640, 310],
    [640, SCENE_H], [0, SCENE_H]], '#5d8a5a');
  polygon(ctx, [[0, 392], [240, 362], [640, 384], [640, SCENE_H], [0, SCENE_H]], '#4c7a4e');
  // a worn path from the cart to the picnic
  polygon(ctx, [[286, 480], [392, 480], [368, 402], [318, 402]], 'rgba(232,205,160,0.55)');
  // windmill on its hill, sails turning with the festival breeze
  windmill(ctx, diffs.has('sails-turned') ? Math.PI / 4 + 0.35 : 0.35, '#e86a5a');
  // festoon lanterns sagging between two poles across the top
  for (const px of [26, 614]) {
    strokeLine(ctx, px, 196, px, 34, WOOD_DARK, 6);
    disc(ctx, px, 30, 6, '#e8b13c');
  }
  ctx.strokeStyle = 'rgba(70,48,60,0.85)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(26, 40);
  ctx.quadraticCurveTo(320, 118, 614, 40);
  ctx.stroke();
  const lanternColors = [
    ['#f28bb4', '#c2547a'], ['#ffd166', '#c98f2a'], ['#51b8a8', '#37907e'],
    ['#f28bb4', '#c2547a'], ['#ffd166', '#c98f2a'], ['#7a9ae8', '#5d7ac2'],
    ['#f28bb4', '#c2547a'],
  ];
  for (let i = 0; i < lanternColors.length; i++) {
    const t = (i + 1) / (lanternColors.length + 1);
    const lx = 26 + t * 588;
    const ly = 40 + Math.sin(t * Math.PI) * 40;
    strokeLine(ctx, lx, ly - 14, lx, ly + 2, 'rgba(70,48,60,0.85)', 2.4);
    const isOdd = i === 3;
    const [c, s] = isOdd && diffs.has('lantern-color')
      ? ['#7a5fd0', '#5d45a8'] : lanternColors[i];
    lantern(ctx, lx, ly + 20, c, s);
  }
  // kites aloft: the big diamond may be repainted, the delta may slip away
  diamondKite(ctx, 196, 150, 56,
    diffs.has('big-kite-color') ? '#51b8a8' : '#e86a5a',
    diffs.has('big-kite-color') ? '#37907e' : '#c2543e',
    '#e8b13c', 330, 402);
  if (!diffs.has('missing-delta')) deltaKite(ctx, 428, 128, 40, 452, 398);
  diamondKite(ctx, 96, 96, 30, '#7a5fd0', '#5d45a8', '#f28bb4', 150, 398);
  // tree, cart, fence with its supervisor, picnic
  appleTree(ctx, diffs.has('golden-apples') ? '#e8b13c' : '#d94f5a',
    !diffs.has('missing-swing'));
  kiteCart(ctx,
    diffs.has('awning-color') ? '#51b8a8' : '#e86a5a',
    diffs.has('awning-color') ? '#f4ecd9' : '#f4ecd9');
  // fence running off to the right, cat on the middle rail
  for (let i = 0; i < 5; i++) {
    const fx = 452 + i * 44;
    roundRect(ctx, fx, 368, 9, 58, 3, WOOD);
    polygon(ctx, [[fx - 2, 368], [fx + 11, 368], [fx + 4.5, 356]], WOOD_DARK);
  }
  roundRect(ctx, 444, 380, 196, 8, 3, WOOD);
  roundRect(ctx, 444, 404, 196, 8, 3, WOOD);
  if (!diffs.has('missing-cat')) fenceCat(ctx, 516, 342);
  picnic(ctx, !diffs.has('missing-cake'), '#b07a4f');
  // grass tufts and meadow flowers, identical on both panels
  const meadow = seededRandom(27182);
  for (let i = 0; i < 90; i++) {
    const gx = meadow() * SCENE_W;
    const gy = 392 + meadow() * 82;
    strokeLine(ctx, gx, gy, gx - 3, gy - 9, '#3e6e42', 2.2);
    strokeLine(ctx, gx + 3, gy, gx + 6, gy - 8, '#4c945e', 2.2);
    if (meadow() > 0.72) {
      disc(ctx, gx + 8, gy - 4, 3, ['#f28bb4', '#ffd166', '#f4ecd9'][i % 3]);
    }
  }
  // fireflies rising as the light goes, same on both panels
  const flies = seededRandom(16180);
  for (let i = 0; i < 22; i++) {
    const fx = 30 + flies() * (SCENE_W - 60);
    const fy = 300 + flies() * 150;
    glow(ctx, fx, fy, 9, 'rgba(255,230,150,0.5)');
    disc(ctx, fx, fy, 1.9, '#ffe9b0');
  }
  pictureFinish(ctx, 57721);
}

export const kiteFestivalScene = {
  id: 'kite-festival',
  name: 'The Kite Festival at Dusk',
  place: 'Level 11 · the encore, strings in the last light',
  paint: paintKiteFestival,
  differences: [
    { id: 'big-kite-color', x: 196, y: 150, r: 44, label: 'the big diamond kite changed colour' },
    { id: 'missing-delta', x: 428, y: 128, r: 42, label: 'the striped delta kite slipped its string' },
    { id: 'missing-cat', x: 516, y: 342, r: 40, label: 'the fence cat wandered off' },
    { id: 'awning-color', x: 320, y: 272, r: 44, label: 'the kite cart awning changed colour' },
    { id: 'lantern-color', x: 320, y: 100, r: 38, label: 'the middle lantern changed colour' },
    { id: 'sun-sank', x: 470, y: 238, r: 44, label: 'the sun sank a notch early' },
    { id: 'golden-apples', x: 144, y: 272, r: 38, label: 'a cluster of apples ripened gold' },
    { id: 'missing-cake', x: 450, y: 404, r: 38, label: 'the strawberry cake was eaten already' },
    { id: 'sails-turned', x: 552, y: 240, r: 44, label: 'the windmill sails turned a quarter' },
    { id: 'missing-swing', x: 46, y: 330, r: 38, label: 'the rope swing was taken in' },
  ],
};
