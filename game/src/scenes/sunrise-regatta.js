// scenes/sunrise-regatta.js — "The Sunrise Balloon Regatta", the encore.
// Dawn after the moonlit carousel: five hot-air balloons lift over a
// river valley while the village below is still rubbing its eyes. A
// windmill turns on the far hill, a little ferry crosses the ribbon of
// river, and the launch meadow is dotted with baskets, bunting and a
// picnic blanket nobody has folded yet. Ten differences hide from the
// highest envelope to the meadow grass — a balloon repainted, a sun
// that rose a touch further, a cat that boarded the ferry.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, glow, pictureFinish,
} from '../paint-kit.js';

const CREAM = '#fff6e3';
const ROPE = '#7a5a3b';

/** Low sun with long rays; on the twin it has climbed a little higher. */
function risingSun(ctx, climbed) {
  const x = 118;
  const y = climbed ? 118 : 142;
  glow(ctx, x, y, 110, 'rgba(255,196,110,0.65)');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    strokeLine(ctx, x + Math.cos(a) * 46, y + Math.sin(a) * 46,
      x + Math.cos(a) * 64, y + Math.sin(a) * 64,
      'rgba(255,214,140,0.85)', 5);
  }
  disc(ctx, x, y, 38, '#ffd98a');
  disc(ctx, x, y, 31, '#ffe9b0');
  ellipse(ctx, x - 11, y - 12, 12, 8, 'rgba(255,255,255,0.6)');
  sparkle(ctx, x + 58, y - 34, 8, '#fff3d9');
  sparkle(ctx, x - 56, y + 28, 6, 'rgba(255,243,217,0.9)');
}

/** A soft dawn cloud, pink underneath. */
function dawnCloud(ctx, x, y, scale, tint) {
  ellipse(ctx, x, y, 46 * scale, 15 * scale, tint);
  ellipse(ctx, x - 28 * scale, y + 5 * scale, 30 * scale, 12 * scale, tint);
  ellipse(ctx, x + 30 * scale, y + 5 * scale, 32 * scale, 12 * scale, tint);
  ellipse(ctx, x + 2 * scale, y - 10 * scale, 28 * scale, 14 * scale, tint);
  ellipse(ctx, x, y + 9 * scale, 44 * scale, 9 * scale,
    'rgba(242,139,160,0.35)');
}

/** Birds heading out for the day: simple double arcs. */
function birdFlock(ctx, missingOne) {
  const birds = [[252, 74, 11], [292, 58, 9], [330, 82, 10],
    [452, 52, 9], [492, 70, 11]];
  ctx.strokeStyle = '#5a4a72';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  birds.forEach(([x, y, w], i) => {
    if (missingOne && i === 2) return;
    ctx.beginPath();
    ctx.moveTo(x - w, y);
    ctx.quadraticCurveTo(x - w / 2, y - w * 0.8, x, y);
    ctx.quadraticCurveTo(x + w / 2, y - w * 0.8, x + w, y);
    ctx.stroke();
  });
}

/**
 * One hot-air balloon: striped envelope, rigging, wicker basket.
 * `pattern` picks stripes, checks or a big star medallion.
 */
function balloon(ctx, x, y, r, colors, pattern, showStar) {
  const [main, alt, trim] = colors;
  // envelope: a round top pinching to the throat above the basket
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + r * 1.18);
  ctx.bezierCurveTo(x - r * 0.72, y + r * 0.72, x - r, y + r * 0.18,
    x - r, y - r * 0.22);
  ctx.bezierCurveTo(x - r, y - r * 0.86, x - r * 0.52, y - r, x, y - r);
  ctx.bezierCurveTo(x + r * 0.52, y - r, x + r, y - r * 0.86,
    x + r, y - r * 0.22);
  ctx.bezierCurveTo(x + r, y + r * 0.18, x + r * 0.72, y + r * 0.72,
    x, y + r * 1.18);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = main;
  ctx.fillRect(x - r, y - r, r * 2, r * 2.3);
  if (pattern === 'stripes') {
    for (let i = -3; i <= 3; i++) {
      if (i % 2 === 0) continue;
      ellipse(ctx, x + i * r * 0.34, y, r * 0.17, r * 1.25, alt);
    }
  } else if (pattern === 'checks') {
    const cell = r * 0.42;
    for (let row = -3; row < 4; row++) {
      for (let col = -3; col < 4; col++) {
        if ((row + col) % 2 === 0) continue;
        ctx.fillStyle = alt;
        ctx.fillRect(x + col * cell, y + row * cell, cell, cell);
      }
    }
  } else {
    // horizontal bands for the medallion balloon
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? alt : main;
      ctx.fillRect(x - r, y - r + i * r * 0.55, r * 2, r * 0.55);
    }
  }
  // dawn light raking across the left side, shade pooling right
  ellipse(ctx, x - r * 0.42, y - r * 0.34, r * 0.34, r * 0.52,
    'rgba(255,248,225,0.5)');
  ellipse(ctx, x + r * 0.58, y + r * 0.1, r * 0.4, r * 0.8,
    'rgba(70,40,90,0.18)');
  ctx.restore();
  if (showStar) {
    disc(ctx, x, y - r * 0.08, r * 0.34, CREAM);
    sparkle(ctx, x, y - r * 0.08, r * 0.3, trim);
  }
  // throat band, burner block and rigging lines to the basket
  roundRect(ctx, x - r * 0.2, y + r * 1.08, r * 0.4, r * 0.16, 4, trim);
  const basketY = y + r * 1.62;
  for (const dx of [-0.34, -0.12, 0.12, 0.34]) {
    strokeLine(ctx, x + dx * r * 0.4, y + r * 1.2,
      x + dx * r, basketY, ROPE, 2.4);
  }
  // a tiny flame when the burner is lit
  ellipse(ctx, x, y + r * 1.38, r * 0.09, r * 0.17, '#ffb84e');
  ellipse(ctx, x, y + r * 1.42, r * 0.05, r * 0.1, '#fff0b8');
  // wicker basket with a woven band and sandbags
  const bw = r * 0.78;
  const bh = r * 0.52;
  polygon(ctx, [[x - bw / 2, basketY], [x + bw / 2, basketY],
    [x + bw * 0.38, basketY + bh], [x - bw * 0.38, basketY + bh]], '#a8744a');
  roundRect(ctx, x - bw / 2 - 2, basketY - 4, bw + 4, 8, 4, '#8a5a3b');
  for (let i = 0; i < 3; i++) {
    strokeLine(ctx, x - bw * 0.42, basketY + bh * (0.3 + i * 0.24),
      x + bw * 0.42, basketY + bh * (0.3 + i * 0.24),
      'rgba(90,58,36,0.55)', 2.4);
  }
  ellipse(ctx, x - bw * 0.52, basketY + bh * 0.55, 6, 9, trim);
  ellipse(ctx, x + bw * 0.52, basketY + bh * 0.55, 6, 9, trim);
  return basketY + bh;
}

/** Windmill on the far hill; its sails may rest at a new angle. */
function windmill(ctx, turned) {
  const x = 548;
  const baseY = 356;
  polygon(ctx, [[x - 30, baseY], [x + 30, baseY], [x + 17, baseY - 96],
    [x - 17, baseY - 96]], '#f2e3c8');
  polygon(ctx, [[x - 30, baseY], [x, baseY], [x, baseY - 96],
    [x - 17, baseY - 96]], 'rgba(190,140,100,0.35)');
  polygon(ctx, [[x - 24, baseY - 94], [x + 24, baseY - 94], [x, baseY - 126]],
    '#b84a5a');
  roundRect(ctx, x - 9, baseY - 42, 18, 42, 7, '#7a4a32');
  disc(ctx, x, baseY - 68, 8, '#ffd98a');
  ctx.strokeStyle = '#8a5a3b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, baseY - 68, 8, 0, Math.PI * 2);
  ctx.stroke();
  const hubY = baseY - 104;
  const baseAngle = turned ? 0.72 : 0.18;
  for (let i = 0; i < 4; i++) {
    const a = baseAngle + (i / 4) * Math.PI * 2;
    const tipX = x + Math.cos(a) * 62;
    const tipY = hubY + Math.sin(a) * 62;
    strokeLine(ctx, x, hubY, tipX, tipY, '#8a5a3b', 5);
    // lattice sail hanging off each arm
    const px = Math.cos(a + Math.PI / 2) * 17;
    const py = Math.sin(a + Math.PI / 2) * 17;
    polygon(ctx, [
      [x + Math.cos(a) * 20, hubY + Math.sin(a) * 20],
      [tipX, tipY],
      [tipX + px, tipY + py],
      [x + Math.cos(a) * 20 + px, hubY + Math.sin(a) * 20 + py],
    ], 'rgba(255,246,227,0.92)');
  }
  disc(ctx, x, hubY, 8, '#7a4a32');
  disc(ctx, x, hubY, 3.6, '#ffd98a');
}

/** Village rooftops along the river bend; one chimney may smoke. */
function village(ctx, smoke) {
  const houses = [
    [36, 330, 54, 40, '#e86a5a'], [98, 340, 46, 32, '#51b8a8'],
    [150, 328, 58, 44, '#e8a13c'], [420, 336, 50, 36, '#7a9ae8'],
    [476, 344, 44, 30, '#e86a92'],
  ];
  for (const [x, y, w, h, roof] of houses) {
    roundRect(ctx, x, y, w, h, 4, '#f7ecd4');
    polygon(ctx, [[x - 5, y + 2], [x + w + 5, y + 2], [x + w / 2, y - 22]],
      roof);
    roundRect(ctx, x + w * 0.14, y + h * 0.3, 11, 13, 3, '#ffd98a');
    roundRect(ctx, x + w * 0.58, y + h * 0.3, 11, 13, 3, '#ffeec2');
    roundRect(ctx, x + w * 0.38, y + h * 0.52, 13, h * 0.48, 4, '#8a5a3b');
  }
  // chimney on the ochre house
  roundRect(ctx, 188, 300, 12, 22, 3, '#b88a6e');
  if (smoke) {
    const puffs = [[194, 290, 8], [202, 274, 11], [214, 256, 14]];
    for (const [px, py, pr] of puffs) {
      ellipse(ctx, px, py, pr, pr * 0.72, 'rgba(255,250,240,0.85)');
    }
  }
  // church spire behind the teal roof
  roundRect(ctx, 238, 316, 30, 54, 4, '#efe0c2');
  polygon(ctx, [[234, 318], [272, 318], [253, 272]], '#5d7a9e');
  sparkle(ctx, 253, 262, 7, '#e8b13c');
  disc(ctx, 253, 334, 8, '#ffd98a');
}

/** Little ferry on the river; the cat may have boarded. */
function ferry(ctx, catAboard, sailColor) {
  const x = 318;
  const y = 404;
  ellipse(ctx, x, y + 26, 74, 9, 'rgba(40,80,110,0.35)');
  // hull with a painted stripe
  polygon(ctx, [[x - 62, y], [x + 62, y], [x + 44, y + 24], [x - 44, y + 24]],
    '#b84a5a');
  polygon(ctx, [[x - 62, y], [x + 62, y], [x + 57, y + 9], [x - 57, y + 9]],
    '#ffd98a');
  // cabin and mast
  roundRect(ctx, x - 34, y - 30, 52, 30, 6, '#f7ecd4');
  roundRect(ctx, x - 38, y - 38, 60, 10, 5, '#51b8a8');
  for (let i = 0; i < 3; i++) {
    disc(ctx, x - 22 + i * 17, y - 15, 5.6, '#a8d8e8');
  }
  strokeLine(ctx, x + 34, y, x + 34, y - 74, ROPE, 5);
  polygon(ctx, [[x + 36, y - 72], [x + 36, y - 18], [x + 70, y - 18]],
    sailColor);
  polygon(ctx, [[x + 32, y - 66], [x + 32, y - 20], [x + 6, y - 20]],
    'rgba(255,246,227,0.95)');
  sparkle(ctx, x + 48, y - 38, 7, CREAM);
  // wake curls
  ctx.strokeStyle = 'rgba(255,250,240,0.8)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [wx, wy, len] of [[-96, 20, 34], [-82, 30, 26], [70, 28, 24]]) {
    ctx.beginPath();
    ctx.moveTo(x + wx, y + wy);
    ctx.quadraticCurveTo(x + wx + len / 2, y + wy - 5, x + wx + len, y + wy);
    ctx.stroke();
  }
  if (catAboard) {
    // the ship's cat, sitting very upright on the bow
    const cx = x - 48;
    const cy = y - 4;
    ellipse(ctx, cx, cy - 8, 9, 12, '#4a3a52');
    disc(ctx, cx, cy - 24, 8, '#4a3a52');
    polygon(ctx, [[cx - 7, cy - 29], [cx - 4, cy - 38], [cx - 1, cy - 30]],
      '#4a3a52');
    polygon(ctx, [[cx + 1, cy - 30], [cx + 5, cy - 38], [cx + 8, cy - 29]],
      '#4a3a52');
    disc(ctx, cx - 3, cy - 25, 1.7, '#ffd98a');
    disc(ctx, cx + 3, cy - 25, 1.7, '#ffd98a');
    ctx.strokeStyle = '#4a3a52';
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.moveTo(cx + 8, cy);
    ctx.quadraticCurveTo(cx + 20, cy - 4, cx + 18, cy - 16);
    ctx.stroke();
  }
}

/** Launch-meadow dressing: bunting poles and a picnic blanket. */
function meadowDressing(ctx, blanketColor, oddFlag) {
  // bunting between two poles at the meadow's edge
  strokeLine(ctx, 66, 452, 66, 398, ROPE, 5);
  strokeLine(ctx, 238, 452, 238, 398, ROPE, 5);
  disc(ctx, 66, 396, 5, '#e8b13c');
  disc(ctx, 238, 396, 5, '#e8b13c');
  const flags = ['#e86a5a', '#ffd166', '#51b8a8', '#7a9ae8', '#e86a92',
    '#51b8a8', '#ffd166'];
  ctx.strokeStyle = 'rgba(122,90,59,0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(66, 400);
  ctx.quadraticCurveTo(152, 430, 238, 400);
  ctx.stroke();
  flags.forEach((color, i) => {
    const t = (i + 0.5) / flags.length;
    const fx = 66 + t * 172;
    const fy = 400 + Math.sin(t * Math.PI) * 17;
    polygon(ctx, [[fx - 11, fy], [fx + 11, fy], [fx, fy + 22]],
      i === 3 ? oddFlag : color);
  });
  // picnic blanket with a teapot and two cups, bottom right
  const bx = 452;
  const by = 438;
  polygon(ctx, [[bx, by], [bx + 128, by], [bx + 142, by + 34], [bx - 14, by + 34]],
    blanketColor);
  for (let i = 0; i < 4; i++) {
    strokeLine(ctx, bx + 8 + i * 32, by + 2, bx - 2 + i * 34, by + 32,
      'rgba(255,246,227,0.75)', 5);
  }
  strokeLine(ctx, bx - 8, by + 17, bx + 136, by + 17,
    'rgba(255,246,227,0.75)', 5);
  // teapot: round body, spout, handle, lid knob
  ellipse(ctx, bx + 46, by + 14, 17, 13, '#51b8a8');
  polygon(ctx, [[bx + 60, by + 8], [bx + 78, by - 2], [bx + 62, by + 16]],
    '#51b8a8');
  ctx.strokeStyle = '#3e8d80';
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.arc(bx + 28, by + 12, 10, Math.PI * 0.5, Math.PI * 1.55);
  ctx.stroke();
  disc(ctx, bx + 46, by + 1, 4.6, '#e8b13c');
  for (const cx of [bx + 88, bx + 110]) {
    roundRect(ctx, cx, by + 12, 15, 11, 4, CREAM);
    ellipse(ctx, cx + 7.5, by + 13, 6.4, 2.6, '#c98a4e');
  }
  // a croissant on a plate, already half claimed
  ellipse(ctx, bx + 100, by + 30, 17, 5.4, CREAM);
  ellipse(ctx, bx + 100, by + 27, 12, 6, '#e0a458');
  ellipse(ctx, bx + 94, by + 25, 6, 4.4, '#c98a4e');
}

function paintSunriseRegatta(ctx, diffs) {
  // dawn sky: apricot at the horizon cooling to morning blue
  skyGradient(ctx, [[0, '#8ec8e8'], [0.34, '#c8dff0'], [0.62, '#f7d9b0'],
    [0.82, '#fbc98e'], [1, '#f7b87e']]);
  risingSun(ctx, diffs.has('sun-climbed'));
  dawnCloud(ctx, 300, 96, 1, 'rgba(255,250,242,0.92)');
  dawnCloud(ctx, 520, 66, 0.8, 'rgba(255,250,242,0.88)');
  dawnCloud(ctx, 96, 226, 0.72, 'rgba(255,244,230,0.8)');
  birdFlock(ctx, diffs.has('missing-bird'));
  // far hills in two receding bands
  polygon(ctx, [[0, 330], [130, 272], [300, 316], [470, 268], [640, 322],
    [640, 480], [0, 480]], '#9ec49a');
  polygon(ctx, [[0, 368], [180, 322], [380, 360], [640, 330], [640, 480],
    [0, 480]], '#7ab87e');
  // the river ribbon sweeping through the valley floor
  polygon(ctx, [[0, 398], [210, 384], [430, 398], [640, 388], [640, 436],
    [420, 446], [200, 434], [0, 446]], '#7ec3dd');
  polygon(ctx, [[0, 398], [210, 384], [430, 398], [640, 388], [640, 398],
    [430, 408], [210, 394], [0, 408]], 'rgba(255,220,160,0.5)');
  const glints = seededRandom(97531);
  for (let i = 0; i < 30; i++) {
    const gx = 16 + glints() * (SCENE_W - 32);
    const gy = 396 + glints() * 40;
    strokeLine(ctx, gx, gy, gx + 12 + glints() * 18, gy,
      'rgba(255,250,235,0.65)', 2.6);
  }
  village(ctx, !diffs.has('no-smoke'));
  windmill(ctx, diffs.has('sails-turned'));
  // meadow foreground with mown stripes and wildflowers
  polygon(ctx, [[0, 440], [640, 434], [640, 480], [0, 480]], '#5da864');
  for (let i = 0; i < 8; i++) {
    if (i % 2) continue;
    polygon(ctx, [[i * 80, 438], [i * 80 + 42, 438], [i * 80 + 30, 480],
      [i * 80 - 12, 480]], 'rgba(255,246,200,0.13)');
  }
  const flowers = seededRandom(24681);
  const petalColors = ['#ffd166', '#f28bb4', '#fff6e3', '#e86a5a'];
  for (let i = 0; i < 46; i++) {
    const fx = 10 + flowers() * (SCENE_W - 20);
    const fy = 442 + flowers() * 32;
    disc(ctx, fx, fy, 2.8, petalColors[i % petalColors.length]);
    disc(ctx, fx, fy, 1.2, '#e8a13c');
  }
  ferry(ctx, diffs.has('cat-aboard'),
    diffs.has('sail-color') ? '#51b8a8' : '#e86a92');
  meadowDressing(ctx,
    diffs.has('blanket-color') ? '#7a9ae8' : '#e86a5a',
    diffs.has('flag-color') ? '#ffd166' : '#7a9ae8');
  // the regatta itself: hero balloon centre, companions at the edges.
  // The hero may be repainted; the checkered one may lose its star.
  balloon(ctx, 128, 300, 34, ['#51b8a8', '#fff6e3', '#e8a13c'], 'stripes', false);
  balloon(ctx, 486, 252, 40, ['#7a9ae8', '#fff6e3', '#e86a92'], 'checks',
    !diffs.has('missing-star'));
  balloon(ctx, 586, 150, 30, ['#e8a13c', '#e86a5a', '#51b8a8'], 'stripes', false);
  balloon(ctx, 216, 176, 38, ['#9a7ae8', '#f28bb4', '#ffd166'], 'bands', false);
  balloon(ctx, 356, 150, 56,
    diffs.has('hero-color')
      ? ['#51b8a8', '#2c8d80', '#ffd166']
      : ['#e86a5a', '#c23b54', '#ffd166'],
    'stripes', true);
  // a pennant string under the hero basket, fluttering the same both ways
  const pennants = ['#ffd166', '#51b8a8', '#f28bb4', '#7a9ae8', '#ffd166'];
  ctx.strokeStyle = 'rgba(122,90,59,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(322, 272);
  ctx.quadraticCurveTo(356, 288, 390, 272);
  ctx.stroke();
  pennants.forEach((color, i) => {
    const t = (i + 0.5) / pennants.length;
    const fx = 322 + t * 68;
    const fy = 272 + Math.sin(t * Math.PI) * 9;
    polygon(ctx, [[fx - 7, fy], [fx + 7, fy], [fx, fy + 14]], color);
  });
  // drifting seeds and dawn sparkle, same on both panels
  const seeds = seededRandom(13580);
  for (let i = 0; i < 22; i++) {
    const sx = 20 + seeds() * (SCENE_W - 40);
    const sy = 250 + seeds() * 200;
    glow(ctx, sx, sy, 7, 'rgba(255,240,190,0.45)');
    disc(ctx, sx, sy, 1.7, '#fff6e3');
  }
  pictureFinish(ctx, 97531);
}

export const sunriseRegattaScene = {
  id: 'sunrise-regatta',
  name: 'The Sunrise Balloon Regatta',
  place: 'Level 13 · the encore, balloons at dawn',
  paint: paintSunriseRegatta,
  differences: [
    { id: 'hero-color', x: 356, y: 150, r: 52, label: 'the big balloon was repainted' },
    { id: 'cat-aboard', x: 270, y: 388, r: 38, label: 'a cat boarded the ferry' },
    { id: 'sun-climbed', x: 118, y: 130, r: 44, label: 'the sun climbed a little higher' },
    { id: 'missing-star', x: 486, y: 249, r: 40, label: 'the checkered balloon lost its star' },
    { id: 'sails-turned', x: 548, y: 252, r: 46, label: 'the windmill sails turned' },
    { id: 'no-smoke', x: 200, y: 272, r: 38, label: 'the chimney smoke vanished' },
    { id: 'blanket-color', x: 512, y: 452, r: 42, label: 'the picnic blanket changed colour' },
    { id: 'missing-bird', x: 330, y: 82, r: 36, label: 'one bird left the flock' },
    { id: 'sail-color', x: 368, y: 356, r: 38, label: 'the ferry sail changed colour' },
    { id: 'flag-color', x: 152, y: 424, r: 36, label: 'one bunting flag changed colour' },
  ],
};
