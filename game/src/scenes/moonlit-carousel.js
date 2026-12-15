// scenes/moonlit-carousel.js — "The Moonlit Carousel", the true finale.
// After the kite festival the tour stays out past bedtime: a fairground
// carousel turning under a crescent moon, its canopy striped like a circus
// tent, three painted horses rising and falling on brass poles, and a
// ferris wheel dozing in the distance. A ticket booth keeps the gate, a
// popcorn cart steams beside the fence, and somebody's red balloon is
// still tied to the rail. Ten differences hide from the canopy to the
// cobbles — a horse repainted, a balloon that slipped its knot, a moon
// that turned its face the other way.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, glow, scatterStars, pictureFinish,
} from '../paint-kit.js';

const BRASS = '#d9a84e';
const BRASS_DARK = '#a87c2e';
const CREAM = '#f7efdc';

/** Crescent moon; on the twin it faces the other way. */
function crescentMoon(ctx, flipped) {
  const x = 92;
  const y = 74;
  glow(ctx, x, y, 74, 'rgba(255,238,190,0.55)');
  disc(ctx, x, y, 34, '#ffeec2');
  disc(ctx, x + (flipped ? -15 : 15), y - 6, 29, '#2c2a5e');
  sparkle(ctx, x + 52, y - 30, 8, '#fff3d9');
  sparkle(ctx, x - 48, y + 22, 6, 'rgba(255,243,217,0.9)');
}

/** The dozing ferris wheel on the horizon, cabins like hanging lanterns. */
function ferrisWheel(ctx, cabinColor) {
  const x = 548;
  const y = 178;
  const r = 92;
  // support legs
  strokeLine(ctx, x, y, x - 58, 356, '#3a3568', 9);
  strokeLine(ctx, x, y, x + 58, 356, '#3a3568', 9);
  strokeLine(ctx, x - 34, 292, x + 34, 292, '#3a3568', 6);
  // rim and spokes
  ctx.strokeStyle = '#4a4480';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r - 18, 0, Math.PI * 2);
  ctx.stroke();
  const cabins = ['#e86a92', '#51b8a8', '#ffd166', '#7a9ae8',
    '#e86a5a', '#9a7ae8', '#51b8a8', '#f28bb4'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const cx = x + Math.cos(a) * r;
    const cy = y + Math.sin(a) * r;
    strokeLine(ctx, x, y, cx, cy, '#4a4480', 3.4);
    // cabin hanging below its rim point; the top one may change colour
    const color = i === 6 ? cabinColor : cabins[i];
    strokeLine(ctx, cx, cy, cx, cy + 10, '#2c2a5e', 3);
    roundRect(ctx, cx - 13, cy + 10, 26, 20, 6, color);
    roundRect(ctx, cx - 8, cy + 14, 16, 9, 3, '#ffeec2');
    polygon(ctx, [[cx - 15, cy + 11], [cx + 15, cy + 11], [cx, cy - 1]], '#2c2a5e');
  }
  disc(ctx, x, y, 11, BRASS);
  disc(ctx, x, y, 5, CREAM);
  // rim bulbs, same on both panels
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    disc(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 3,
      i % 2 ? '#ffd166' : '#f28bb4');
  }
}

/** One painted carousel horse on its brass pole. */
function carouselHorse(ctx, x, y, body, mane, saddle, showStar) {
  // pole first, horse paints over it
  strokeLine(ctx, x + 6, y - 96, x + 6, y + 74, BRASS, 7);
  strokeLine(ctx, x + 3.5, y - 96, x + 3.5, y + 74, '#ffe9b0', 2.2);
  // tail, flowing behind
  ctx.strokeStyle = mane;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 46, y - 18);
  ctx.quadraticCurveTo(x - 74, y + 2, x - 66, y + 38);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 44, y - 10);
  ctx.quadraticCurveTo(x - 64, y + 12, x - 54, y + 42);
  ctx.stroke();
  // legs in a gallop: front pair reaching, back pair trailing
  const legs = [
    [34, 18, 58, 34], [26, 24, 44, 48], [-34, 20, -58, 30], [-26, 26, -42, 50],
  ];
  for (const [lx, ly, hx, hy] of legs) {
    strokeLine(ctx, x + lx, y + ly, x + hx, y + hy, body, 13);
    disc(ctx, x + hx, y + hy, 6.5, BRASS_DARK);
  }
  // barrel body with a pale belly
  ellipse(ctx, x, y, 52, 27, body);
  ellipse(ctx, x - 2, y + 12, 40, 15, 'rgba(255,248,230,0.5)');
  // arched neck and head, muzzle forward
  polygon(ctx, [[x + 30, y - 22], [x + 58, y - 58], [x + 74, y - 48],
    [x + 52, y - 6], [x + 38, y + 8]], body);
  polygon(ctx, [[x + 56, y - 60], [x + 88, y - 44], [x + 86, y - 30],
    [x + 62, y - 34]], body);
  ellipse(ctx, x + 84, y - 36, 9, 7, 'rgba(255,248,230,0.65)');
  disc(ctx, x + 82, y - 37, 2.6, '#4a3040');
  // ear and forelock
  polygon(ctx, [[x + 54, y - 58], [x + 58, y - 74], [x + 66, y - 58]], body);
  polygon(ctx, [[x + 56, y - 60], [x + 60, y - 72], [x + 64, y - 59]], mane);
  // mane down the crest of the neck, in scallops
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    disc(ctx, x + 56 - t * 26, y - 56 + t * 34, 11 - t * 2, mane);
  }
  // eye with a painted lash, and a rosy cheek
  disc(ctx, x + 66, y - 48, 4.2, '#33242e');
  disc(ctx, x + 67.4, y - 49.4, 1.5, '#ffffff');
  strokeLine(ctx, x + 62, y - 52, x + 58, y - 55, '#33242e', 2.2);
  ellipse(ctx, x + 70, y - 38, 6, 4.4, 'rgba(242,139,180,0.55)');
  // bridle with a brass rosette
  strokeLine(ctx, x + 58, y - 56, x + 84, y - 40, saddle, 4);
  strokeLine(ctx, x + 64, y - 34, x + 80, y - 30, saddle, 3.4);
  disc(ctx, x + 60, y - 52, 5, BRASS);
  // saddle blanket, saddle, and the star that may go missing
  polygon(ctx, [[x - 26, y - 20], [x + 24, y - 20], [x + 18, y + 16],
    [x - 20, y + 16]], saddle);
  polygon(ctx, [[x - 26, y - 20], [x + 24, y - 20], [x + 22, y - 10],
    [x - 24, y - 10]], 'rgba(255,243,217,0.85)');
  for (let i = 0; i < 5; i++) {
    disc(ctx, x - 16 + i * 8.5, y + 18, 3.4, BRASS);
  }
  ellipse(ctx, x - 1, y - 24, 21, 9, '#8a5a3b');
  ellipse(ctx, x - 1, y - 27, 17, 7, '#a8744a');
  if (showStar) sparkle(ctx, x - 1, y + 2, 11, '#ffe9b0');
  // chest strap with bells
  strokeLine(ctx, x + 34, y - 14, x + 26, y + 20, saddle, 6);
  disc(ctx, x + 31, y + 2, 4.6, BRASS);
  disc(ctx, x + 28, y + 14, 4.2, BRASS);
}

/** Striped canopy with a scalloped valance and a crown of bulbs. */
function carouselCanopy(ctx, stripeA, stripeB, flagColor) {
  const cx = 320;
  const topY = 58;
  const eaveY = 168;
  // roof stripes fanning from the crown
  const stripes = 12;
  for (let i = 0; i < stripes; i++) {
    const t0 = i / stripes;
    const t1 = (i + 1) / stripes;
    const x0 = cx - 218 + t0 * 436;
    const x1 = cx - 218 + t1 * 436;
    const dip0 = Math.sin(t0 * Math.PI) * 16;
    const dip1 = Math.sin(t1 * Math.PI) * 16;
    polygon(ctx, [[cx, topY], [x1, eaveY - dip1], [x0, eaveY - dip0]],
      i % 2 ? stripeB : stripeA);
  }
  // soft shading toward the eaves
  polygon(ctx, [[cx - 218, eaveY], [cx + 218, eaveY], [cx + 218, eaveY - 26],
    [cx - 218, eaveY - 26]], 'rgba(40,26,70,0.18)');
  // valance: alternating scallops with a bulb on every point
  for (let i = 0; i < 12; i++) {
    const x = cx - 218 + i * (436 / 12);
    const w = 436 / 12;
    ellipse(ctx, x + w / 2, eaveY + 4, w / 2, 17, i % 2 ? stripeA : stripeB);
    disc(ctx, x + w / 2, eaveY + 18, 4.4, '#ffd166');
    glow(ctx, x + w / 2, eaveY + 18, 13, 'rgba(255,205,110,0.5)');
  }
  roundRect(ctx, cx - 222, eaveY - 8, 444, 10, 5, BRASS_DARK);
  // crown finial and the pennant that may change colour
  strokeLine(ctx, cx, topY, cx, topY - 34, BRASS_DARK, 5);
  disc(ctx, cx, topY - 2, 10, BRASS);
  disc(ctx, cx, topY - 38, 6, BRASS);
  polygon(ctx, [[cx, topY - 44], [cx + 44, topY - 35], [cx, topY - 26]], flagColor);
  sparkle(ctx, cx - 120, 104, 7, 'rgba(255,243,217,0.85)');
  sparkle(ctx, cx + 132, 96, 6, 'rgba(255,243,217,0.8)');
}

/** Ticket booth at the gate; its star sign may go dark. */
function ticketBooth(ctx, signLit, roofColor) {
  const x = 34;
  const y = 292;
  ellipse(ctx, x + 52, y + 128, 66, 10, 'rgba(16,12,40,0.45)');
  roundRect(ctx, x, y + 26, 104, 100, 8, '#5d45a8');
  roundRect(ctx, x, y + 26, 104, 16, 8, 'rgba(255,255,255,0.16)');
  // arched serving window with tickets fanned inside
  roundRect(ctx, x + 18, y + 52, 68, 52, 10, '#2c2a5e');
  roundRect(ctx, x + 23, y + 57, 58, 42, 8, '#ffd98a');
  for (let i = 0; i < 3; i++) {
    const tx = x + 34 + i * 18;
    polygon(ctx, [[tx, y + 92], [tx + 12, y + 92], [tx + 14, y + 68],
      [tx + 2, y + 68]], ['#e86a92', '#51b8a8', '#ffd166'][i]);
    sparkle(ctx, tx + 7, y + 78, 4.6, CREAM);
  }
  roundRect(ctx, x + 12, y + 102, 80, 9, 4, BRASS_DARK);
  // roof and sign board
  polygon(ctx, [[x - 10, y + 30], [x + 114, y + 30], [x + 52, y - 16]], roofColor);
  polygon(ctx, [[x - 10, y + 30], [x + 52, y - 16], [x + 52, y + 30]],
    'rgba(255,255,255,0.14)');
  roundRect(ctx, x + 14, y + 2, 76, 24, 8, '#33265e');
  if (signLit) {
    glow(ctx, x + 52, y + 14, 26, 'rgba(255,220,140,0.65)');
    sparkle(ctx, x + 52, y + 14, 12, '#ffe9b0');
  } else {
    sparkle(ctx, x + 52, y + 14, 12, '#4a4480');
  }
  disc(ctx, x + 24, y + 14, 3.6, '#ffd166');
  disc(ctx, x + 80, y + 14, 3.6, '#ffd166');
}

/** Popcorn cart; the striped bucket on top may be sold out. */
function popcornCart(ctx, showBucket) {
  const x = 500;
  const y = 330;
  ellipse(ctx, x + 56, y + 104, 72, 10, 'rgba(16,12,40,0.45)');
  // glass case heaped with popcorn
  roundRect(ctx, x + 8, y - 44, 96, 62, 8, 'rgba(190,225,245,0.35)');
  const rand = seededRandom(60606);
  for (let i = 0; i < 34; i++) {
    const px = x + 16 + rand() * 80;
    const py = y + 8 - rand() * 34;
    disc(ctx, px, py, 6 + rand() * 4, i % 3 ? '#fff3d9' : '#ffd98a');
  }
  roundRect(ctx, x + 8, y - 44, 96, 62, 8, 'rgba(255,255,255,0)');
  ctx.strokeStyle = BRASS_DARK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(x + 8, y - 44, 96, 62, 8);
  ctx.stroke();
  polygon(ctx, [[x + 2, y - 44], [x + 110, y - 44], [x + 56, y - 74]], '#c23b54');
  sparkle(ctx, x + 56, y - 58, 7, '#ffe9b0');
  // cart body, wheels, push handle
  roundRect(ctx, x, y + 18, 112, 52, 8, '#b84a5a');
  roundRect(ctx, x, y + 18, 112, 13, 6, 'rgba(255,255,255,0.2)');
  for (let i = 0; i < 3; i++) {
    roundRect(ctx, x + 13 + i * 34, y + 40, 22, 20, 4, 'rgba(255,243,217,0.85)');
    sparkle(ctx, x + 24 + i * 34, y + 50, 6, '#e8b13c');
  }
  for (const wx of [x + 24, x + 88]) {
    disc(ctx, wx, y + 82, 16, '#33265e');
    disc(ctx, wx, y + 82, 10, '#e8d5b0');
    disc(ctx, wx, y + 82, 4, '#c23b54');
  }
  strokeLine(ctx, x + 112, y + 34, x + 132, y + 22, BRASS_DARK, 5);
  if (showBucket) {
    // the big striped bucket, popcorn mounded over the rim
    polygon(ctx, [[x + 38, y - 108], [x + 74, y - 108], [x + 68, y - 72],
      [x + 44, y - 72]], CREAM);
    for (let i = 0; i < 3; i++) {
      polygon(ctx, [[x + 42 + i * 11, y - 108], [x + 48 + i * 11, y - 108],
        [x + 47 + i * 10, y - 72], [x + 43 + i * 10, y - 72]], '#e86a5a');
    }
    for (const [dx, dy, r] of [[42, -110, 9], [56, -116, 10], [69, -110, 9],
      [49, -104, 8], [63, -104, 8]]) {
      disc(ctx, x + dx, y + dy, r, '#fff3d9');
      disc(ctx, x + dx - 2, y + dy - 2, r * 0.45, '#ffd98a');
    }
  }
}

/** Bunting strung from the booth to the canopy; one flag may change. */
function bunting(ctx, oddFlagColor) {
  const flags = ['#e86a92', '#ffd166', '#51b8a8', '#7a9ae8', '#e86a5a',
    '#9a7ae8', '#51b8a8', '#ffd166'];
  ctx.strokeStyle = 'rgba(247,239,220,0.8)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(138, 286);
  ctx.quadraticCurveTo(320, 330, 502, 286);
  ctx.stroke();
  for (let i = 0; i < flags.length; i++) {
    const t = (i + 0.5) / flags.length;
    const fx = 138 + t * 364;
    const fy = 286 + Math.sin(t * Math.PI) * 26;
    const color = i === 4 ? oddFlagColor : flags[i];
    polygon(ctx, [[fx - 13, fy], [fx + 13, fy], [fx, fy + 26]], color);
    disc(ctx, fx, fy + 8, 3, 'rgba(255,243,217,0.9)');
  }
}

function paintMoonlitCarousel(ctx, diffs) {
  // night sky deepening overhead, fairground glow at the horizon
  skyGradient(ctx, [[0, '#1d1b4a'], [0.45, '#2c2a5e'], [0.78, '#4a3a78'],
    [1, '#6a4a86']]);
  scatterStars(ctx, 424242, 90, 210, '#fff3d9');
  crescentMoon(ctx, diffs.has('moon-flipped'));
  ferrisWheel(ctx, diffs.has('cabin-color') ? '#ffd166' : '#51b8a8');
  // distant tents and the fairground fence line
  polygon(ctx, [[0, 356], [70, 306], [140, 356]], '#3a3568');
  polygon(ctx, [[120, 356], [176, 318], [232, 356]], '#33265e');
  polygon(ctx, [[408, 356], [464, 318], [520, 356]], '#33265e');
  // ground: plum-dark cobbles catching the carousel light
  polygon(ctx, [[0, 356], [SCENE_W, 356], [SCENE_W, SCENE_H], [0, SCENE_H]],
    '#3d2c5e');
  ellipse(ctx, 320, 424, 268, 44, 'rgba(255,205,130,0.16)');
  const cobbles = seededRandom(13579);
  for (let i = 0; i < 70; i++) {
    const cx = cobbles() * SCENE_W;
    const cy = 366 + cobbles() * 106;
    ellipse(ctx, cx, cy, 12 + cobbles() * 16, 4 + cobbles() * 3,
      cobbles() > 0.5 ? 'rgba(255,230,190,0.07)' : 'rgba(16,12,40,0.22)');
  }
  // carousel platform: stepped drum with a bulb skirt
  ellipse(ctx, 320, 402, 232, 30, '#33265e');
  ellipse(ctx, 320, 392, 232, 30, '#5d45a8');
  ellipse(ctx, 320, 388, 214, 26, '#6a52b8');
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI;
    const bx = 320 + Math.cos(a) * 224;
    const by = 396 + Math.sin(a) * 26;
    disc(ctx, bx, by, 4, i % 2 ? '#ffd166' : '#f28bb4');
    glow(ctx, bx, by, 11, 'rgba(255,205,110,0.4)');
  }
  // centre column with mirror panels and painted swirls
  roundRect(ctx, 282, 182, 76, 202, 12, '#7a3a6e');
  for (let i = 0; i < 3; i++) {
    roundRect(ctx, 290 + i * 24, 196, 18, 150, 8, i % 2 ? '#a8d8e8' : '#ffd98a');
    sparkle(ctx, 299 + i * 24, 226 + i * 34, 6, 'rgba(255,255,255,0.9)');
  }
  roundRect(ctx, 276, 176, 88, 14, 7, BRASS_DARK);
  roundRect(ctx, 276, 372, 88, 14, 7, BRASS_DARK);
  for (let i = 0; i < 6; i++) disc(ctx, 288 + i * 13, 379, 3.6, '#ffd166');
  // back horses, smaller and dimmer, turning behind the column
  carouselHorse(ctx, 168, 268, '#8a7ab8', '#5d45a8', '#3a7a8e', true);
  carouselHorse(ctx, 440, 262, '#b88a9e', '#7a3a5e', '#3e7d6e', true);
  // the three front horses; the middle one may be repainted, the right
  // one may lose its saddle star, the left one rides at a new height
  carouselHorse(ctx, 196, diffs.has('horse-height') ? 322 : 342,
    '#f4ecd9', '#e86a92', '#51b8a8', true);
  carouselHorse(ctx, 320, 356,
    diffs.has('middle-horse-color') ? '#51b8a8' : '#e86a5a',
    diffs.has('middle-horse-color') ? '#2c6e62' : '#7a3a2e',
    '#ffd166', true);
  carouselHorse(ctx, 444, 342, '#7a9ae8', '#3a4a8e', '#e86a92',
    !diffs.has('missing-saddle-star'));
  // canopy over everything, then the gate dressing in front
  carouselCanopy(ctx,
    diffs.has('canopy-color') ? '#51b8a8' : '#c23b54',
    CREAM, '#ffd166');
  ticketBooth(ctx, !diffs.has('sign-dark'), '#c23b54');
  popcornCart(ctx, !diffs.has('missing-bucket'));
  bunting(ctx, diffs.has('flag-color') ? '#ffd166' : '#e86a5a');
  // the red balloon tied to the fence rail; it may slip its knot
  strokeLine(ctx, 150, 404, 150, 448, BRASS_DARK, 6);
  strokeLine(ctx, 486, 404, 486, 448, BRASS_DARK, 6);
  roundRect(ctx, 140, 412, 356, 7, 3, '#4a3a78');
  if (!diffs.has('missing-balloon')) {
    ctx.strokeStyle = 'rgba(247,239,220,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, 414);
    ctx.quadraticCurveTo(138, 386, 146, 362);
    ctx.stroke();
    glow(ctx, 148, 336, 34, 'rgba(232,106,90,0.45)');
    ellipse(ctx, 148, 334, 21, 26, '#e86a5a');
    ellipse(ctx, 140, 324, 7, 11, 'rgba(255,255,255,0.55)');
    polygon(ctx, [[143, 359], [153, 359], [148, 367]], '#c2543e');
    sparkle(ctx, 160, 318, 6, '#ffe9b0');
  }
  // fireflies and drifting fairground dust, same on both panels
  const dust = seededRandom(24680);
  for (let i = 0; i < 26; i++) {
    const dx = 24 + dust() * (SCENE_W - 48);
    const dy = 220 + dust() * 220;
    glow(ctx, dx, dy, 8, 'rgba(255,230,150,0.4)');
    disc(ctx, dx, dy, 1.8, '#ffe9b0');
  }
  pictureFinish(ctx, 86420);
}

export const moonlitCarouselScene = {
  id: 'moonlit-carousel',
  name: 'The Moonlit Carousel',
  place: 'Level 12 · the true finale, one last ride',
  paint: paintMoonlitCarousel,
  differences: [
    { id: 'canopy-color', x: 196, y: 118, r: 46, label: 'the carousel canopy changed colour' },
    { id: 'middle-horse-color', x: 320, y: 356, r: 46, label: 'the middle horse was repainted' },
    { id: 'missing-balloon', x: 148, y: 334, r: 40, label: 'the red balloon slipped its knot' },
    { id: 'moon-flipped', x: 92, y: 74, r: 40, label: 'the crescent moon turned its face' },
    { id: 'sign-dark', x: 86, y: 306, r: 38, label: 'the ticket booth star went dark' },
    { id: 'missing-bucket', x: 556, y: 226, r: 40, label: 'the popcorn bucket sold out' },
    { id: 'missing-saddle-star', x: 443, y: 344, r: 38, label: 'a saddle star went missing' },
    { id: 'horse-height', x: 196, y: 332, r: 42, label: 'the cream horse rides higher now' },
    { id: 'cabin-color', x: 548, y: 92, r: 40, label: 'the top ferris cabin changed colour' },
    { id: 'flag-color', x: 342, y: 322, r: 38, label: 'one bunting flag changed colour' },
  ],
};
