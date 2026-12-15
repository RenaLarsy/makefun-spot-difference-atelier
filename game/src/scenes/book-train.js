// scenes/book-train.js — "The Midnight Book Train", the true finale.
// A lamplit library carriage rolling through the night: arched windows
// show moonlit hills sliding past, shelves of cloth-bound books line the
// wall between them, a brass clock keeps railway time, and somebody has
// left tea, a scarf and a very patient owl on the luggage rack. Ten
// differences hide from the rack to the rug — an owl that flew the
// carriage, a teapot repainted, a clock that jumped an hour.

import {
  SCENE_W, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, scatterStars, glow, pictureFinish,
} from '../paint-kit.js';

const WOOD = '#7a4a32';
const WOOD_DARK = '#54301f';
const BRASS = '#c9a86a';

/** Arched carriage window with the night rolling past outside. */
function archedWindow(ctx, x, y, w, h, seed, moonColor) {
  // brass-trimmed frame
  ctx.fillStyle = WOOD_DARK;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  const inset = 9;
  ctx.beginPath();
  ctx.moveTo(x + inset, y + h - inset);
  ctx.lineTo(x + inset, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2 - inset, Math.PI, 0);
  ctx.lineTo(x + w - inset, y + h - inset);
  ctx.closePath();
  ctx.clip();
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, '#1b2450');
  grad.addColorStop(0.65, '#33406e');
  grad.addColorStop(1, '#5a5a86');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  const rand = seededRandom(seed);
  for (let i = 0; i < 26; i++) {
    disc(ctx, x + 12 + rand() * (w - 24), y + 14 + rand() * (h * 0.55),
      0.9 + rand() * 1.5, 'rgba(234,242,255,0.9)');
  }
  if (moonColor) {
    const mx = x + w * 0.68;
    const my = y + h * 0.3;
    glow(ctx, mx, my, 52, 'rgba(247,239,201,0.45)');
    disc(ctx, mx, my, 24, moonColor);
    disc(ctx, mx - 8, my - 6, 5, 'rgba(190,170,130,0.55)');
    disc(ctx, mx + 8, my + 9, 3.8, 'rgba(190,170,130,0.5)');
    sparkle(ctx, mx - 34, my + 20, 6, '#fff3c9');
  }
  // hills and a pine or two sliding by, speed lines in the glass
  polygon(ctx, [[x, y + h * 0.78], [x + w * 0.3, y + h * 0.62],
    [x + w * 0.62, y + h * 0.74], [x + w, y + h * 0.6],
    [x + w, y + h], [x, y + h]], '#24304f');
  for (const [px, ph] of [[0.18, 52], [0.82, 64]]) {
    const bx = x + w * px;
    const by = y + h * 0.86;
    polygon(ctx, [[bx - ph * 0.28, by], [bx + ph * 0.28, by], [bx, by - ph]], '#18223c');
  }
  polygon(ctx, [[x + w * 0.1, y + h], [x + w * 0.55, y], [x + w * 0.72, y],
    [x + w * 0.34, y + h]], 'rgba(200,240,255,0.08)');
  ctx.restore();
  // sill and a little brass latch
  roundRect(ctx, x - 6, y + h - 4, w + 12, 12, 5, WOOD);
  disc(ctx, x + w / 2, y + h + 2, 5, BRASS);
}

/** Curtain swag tied back at one side of a window. */
function curtain(ctx, x, y, color, shade) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 34, y + 30, x + 26, y + 118);
  ctx.quadraticCurveTo(x + 12, y + 150, x + 4, y + 196);
  ctx.lineTo(x - 8, y + 196);
  ctx.quadraticCurveTo(x - 4, y + 90, x - 6, y);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    strokeLine(ctx, x + 2 + i * 8, y + 14, x + 4 + i * 6, y + 178, shade, 3);
  }
  // tie-back band and tassel
  roundRect(ctx, x - 8, y + 128, 38, 11, 5, BRASS);
  strokeLine(ctx, x + 12, y + 139, x + 12, y + 154, '#e86a92', 3);
  disc(ctx, x + 12, y + 158, 4, '#e86a92');
}

/** One shelf of cloth-bound books; one fat spine may change colour. */
function bookShelf(ctx, x, y, w, seed, fatBookColor) {
  roundRect(ctx, x - 8, y + 62, w + 16, 10, 4, WOOD_DARK);
  const rand = seededRandom(seed);
  const palette = ['#b84a5a', '#3e7d8c', '#d9a441', '#5d8a5a', '#7a5fd0',
    '#c96f52', '#46689e', '#a83e6e'];
  let bx = x;
  let i = 0;
  while (bx < x + w - 16) {
    const fat = i === 5;
    const bw = fat ? 30 : 15 + rand() * 9;
    const bh = fat ? 62 : 46 + rand() * 14;
    const color = fat ? fatBookColor : palette[Math.floor(rand() * palette.length)];
    roundRect(ctx, bx, y + 62 - bh, bw, bh, 3, color);
    roundRect(ctx, bx + 3, y + 68 - bh, bw - 6, 5, 2, 'rgba(255,240,200,0.75)');
    roundRect(ctx, bx + 3, y + 52, bw - 6, 4, 2, 'rgba(255,240,200,0.55)');
    if (fat) sparkle(ctx, bx + bw / 2, y + 34, 7, '#ffe9b0');
    bx += bw + 3;
    i++;
  }
}

/** Railway clock over the shelves; the twin jumps it an hour. */
function wallClock(ctx, hourAngle) {
  const x = 320;
  const y = 108;
  glow(ctx, x, y, 62, 'rgba(255,220,160,0.35)');
  disc(ctx, x, y, 42, WOOD_DARK);
  disc(ctx, x, y, 36, BRASS);
  disc(ctx, x, y, 31, '#f7efdc');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strokeLine(ctx, x + Math.cos(a) * 24, y + Math.sin(a) * 24,
      x + Math.cos(a) * 28, y + Math.sin(a) * 28, '#5b4a2a', i % 3 ? 2 : 3.6);
  }
  strokeLine(ctx, x, y, x + Math.cos(hourAngle) * 17, y + Math.sin(hourAngle) * 17, '#3a2c14', 5);
  strokeLine(ctx, x, y, x + 6, y - 24, '#3a2c14', 3.6);
  disc(ctx, x, y, 4, '#c23b54');
  sparkle(ctx, x - 30, y - 34, 6, '#fff3c9');
}

/** Hanging carriage lamp on a brass stem; shade colour may swap. */
function hangingLamp(ctx, x, shade, glowColor) {
  strokeLine(ctx, x, 0, x, 52, WOOD_DARK, 5);
  glow(ctx, x, 84, 66, glowColor);
  polygon(ctx, [[x - 34, 92], [x + 34, 92], [x + 16, 54], [x - 16, 54]], shade);
  polygon(ctx, [[x - 34, 92], [x + 34, 92], [x + 28, 100], [x - 28, 100]], BRASS);
  ellipse(ctx, x, 104, 17, 12, '#fff3c9');
  disc(ctx, x, 102, 7, '#ffffff');
  for (const dx of [-24, 0, 24]) {
    strokeLine(ctx, x + dx, 100, x + dx, 112, BRASS, 2.6);
    disc(ctx, x + dx, 116, 3.4, '#ffd166');
  }
}

/** The luggage-rack owl, round-eyed and unbothered by the journey. */
function rackOwl(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(0.82, 0.82);
  ctx.translate(-x, -y);
  glow(ctx, x, y, 48, 'rgba(255,220,170,0.35)');
  ellipse(ctx, x, y + 16, 24, 28, '#8a6844');
  ellipse(ctx, x, y + 24, 15, 19, '#e8d5b0');
  for (const dy of [16, 26, 36]) {
    ctx.strokeStyle = '#b08d5a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(x, y + dy - 6, 10, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  ellipse(ctx, x - 25, y + 16, 9, 20, '#75552f');
  ellipse(ctx, x + 25, y + 16, 9, 20, '#75552f');
  disc(ctx, x, y - 16, 21, '#9a7648');
  polygon(ctx, [[x - 19, y - 28], [x - 13, y - 46], [x - 4, y - 32]], '#8a6844');
  polygon(ctx, [[x + 19, y - 28], [x + 13, y - 46], [x + 4, y - 32]], '#8a6844');
  disc(ctx, x - 9, y - 17, 9.5, '#f7efdc');
  disc(ctx, x + 9, y - 17, 9.5, '#f7efdc');
  disc(ctx, x - 9, y - 17, 4.6, '#2c2118');
  disc(ctx, x + 9, y - 17, 4.6, '#2c2118');
  disc(ctx, x - 10.6, y - 19, 1.7, '#ffffff');
  disc(ctx, x + 7.4, y - 19, 1.7, '#ffffff');
  polygon(ctx, [[x - 4, y - 7], [x + 4, y - 7], [x, y - 1]], '#e8913c');
  ellipse(ctx, x - 17, y - 6, 5, 3.4, 'rgba(244,150,160,0.6)');
  ellipse(ctx, x + 17, y - 6, 5, 3.4, 'rgba(244,150,160,0.6)');
  for (const dx of [-10, 10]) {
    strokeLine(ctx, x + dx, y + 42, x + dx - 5, y + 48, '#e8913c', 3.4);
    strokeLine(ctx, x + dx, y + 42, x + dx + 5, y + 48, '#e8913c', 3.4);
  }
  ctx.restore();
}

/** Suitcase with straps and travel stickers; one star may vanish. */
function suitcase(ctx, x, y, w, h, color, showStar) {
  roundRect(ctx, x, y, w, h, 9, color);
  roundRect(ctx, x, y, w, 10, 5, 'rgba(255,255,255,0.22)');
  for (const sx of [x + w * 0.22, x + w * 0.72]) {
    roundRect(ctx, sx, y, 9, h, 3, WOOD_DARK);
    roundRect(ctx, sx - 2, y + h / 2 - 7, 13, 14, 3, BRASS);
  }
  ctx.strokeStyle = WOOD_DARK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 2, 17, Math.PI, 0);
  ctx.stroke();
  disc(ctx, x + w * 0.47, y + h * 0.62, 10, '#f4ecd9');
  disc(ctx, x + w * 0.47, y + h * 0.62, 6.5, '#51b8a8');
  if (showStar) sparkle(ctx, x + w * 0.6, y + h * 0.34, 10, '#ffd166');
  roundRect(ctx, x + w * 0.3, y + h * 0.3, 20, 13, 3, '#e86a92');
}

/** Teapot and cups on the fold-down table; the pot may be repainted. */
function teaTable(ctx, potColor, potShade) {
  const x = 320;
  ellipse(ctx, x, 452, 118, 11, 'rgba(20,14,36,0.45)');
  roundRect(ctx, x - 104, 386, 208, 14, 6, WOOD);
  roundRect(ctx, x - 104, 386, 208, 5, 2, '#96683f');
  for (const lx of [x - 84, x + 72]) roundRect(ctx, lx, 400, 12, 50, 4, WOOD_DARK);
  ellipse(ctx, x, 388, 92, 9, '#f4ecd9');
  ellipse(ctx, x, 387, 92, 8, '#e8dcc2');
  // teapot, steam curling
  const px = x - 34;
  const py = 356;
  glow(ctx, px, py, 52, 'rgba(255,220,170,0.35)');
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const dx of [-8, 6]) {
    ctx.beginPath();
    ctx.moveTo(px + dx, py - 34);
    ctx.quadraticCurveTo(px + dx - 8, py - 48, px + dx + 2, py - 60);
    ctx.stroke();
  }
  ellipse(ctx, px, py, 34, 27, potColor);
  ellipse(ctx, px - 10, py - 8, 16, 11, 'rgba(255,255,255,0.3)');
  polygon(ctx, [[px - 30, py - 6], [px - 56, py - 24], [px - 48, py - 4], [px - 28, py + 8]], potShade);
  ctx.strokeStyle = potShade;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(px + 36, py - 2, 16, -Math.PI * 0.45, Math.PI * 0.5);
  ctx.stroke();
  ellipse(ctx, px, py - 25, 17, 7, potShade);
  disc(ctx, px, py - 32, 6, BRASS);
  sparkle(ctx, px + 14, py + 6, 6, 'rgba(255,255,255,0.85)');
  // two cups, one already poured
  for (const [cx, tea] of [[x + 38, true], [x + 74, false]]) {
    ellipse(ctx, cx, 384, 19, 5, '#d9c8ae');
    polygon(ctx, [[cx - 15, 362], [cx + 15, 362], [cx + 11, 382], [cx - 11, 382]], '#f7efdc');
    ellipse(ctx, cx, 362, 15, 4.6, tea ? '#b85c2e' : '#e8dcc2');
    ctx.strokeStyle = '#d9c8ae';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(cx + 17, 372, 7, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
  }
  // an open book face-down beside the tray
  polygon(ctx, [[x - 96, 378], [x - 72, 370], [x - 72, 384], [x - 96, 388]], '#f4ecd9');
  polygon(ctx, [[x - 72, 370], [x - 48, 378], [x - 48, 388], [x - 72, 384]], '#efe2c8');
  strokeLine(ctx, x - 72, 370, x - 72, 384, '#c9b48a', 2);
}

/** Velvet bench seat with buttons; a striped scarf may be left on it. */
function benchSeat(ctx, x, w, velvet, showScarf) {
  roundRect(ctx, x, 330, w, 76, 14, velvet);
  roundRect(ctx, x, 330, w, 16, 8, 'rgba(255,255,255,0.16)');
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 2; j++) {
      disc(ctx, x + 26 + i * ((w - 52) / 3), 356 + j * 26, 4, 'rgba(30,16,40,0.45)');
    }
  }
  roundRect(ctx, x - 6, 402, w + 12, 30, 10, velvet);
  roundRect(ctx, x - 6, 402, w + 12, 9, 4, 'rgba(255,255,255,0.2)');
  roundRect(ctx, x + 8, 432, 12, 24, 4, WOOD_DARK);
  roundRect(ctx, x + w - 20, 432, 12, 24, 4, WOOD_DARK);
  if (!showScarf) return;
  // somebody's striped scarf, draped over the cushion
  const sx = x + w * 0.52;
  ctx.strokeStyle = '#e8b13c';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx - 42, 398);
  ctx.quadraticCurveTo(sx, 382, sx + 30, 400);
  ctx.quadraticCurveTo(sx + 48, 412, sx + 44, 438);
  ctx.stroke();
  ctx.strokeStyle = '#b84a5a';
  ctx.lineWidth = 15;
  for (const t of [0.18, 0.45, 0.72]) {
    const bx = sx - 42 + t * 86;
    const by = 398 - Math.sin(t * Math.PI) * 12 + t * t * 26;
    strokeLine(ctx, bx - 4, by - 7, bx + 4, by + 7, '#b84a5a', 6);
  }
  for (let i = 0; i < 4; i++) {
    strokeLine(ctx, sx + 38 + i * 5, 442, sx + 38 + i * 5, 454, '#e8b13c', 3);
  }
}

/** Potted fern on the window sill; its one flower may change colour. */
function sillPlant(ctx, x, y, flowerColor) {
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.36;
    ctx.strokeStyle = i % 2 ? '#2f7d5c' : '#37906a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y - 14);
    ctx.quadraticCurveTo(x + Math.cos(a) * 26, y - 14 + Math.sin(a) * 26,
      x + Math.cos(a) * 44, y - 6 + Math.sin(a) * 40);
    ctx.stroke();
    disc(ctx, x + Math.cos(a) * 44, y - 6 + Math.sin(a) * 40, 4.6,
      i % 2 ? '#37906a' : '#2f7d5c');
  }
  strokeLine(ctx, x, y - 14, x + 4, y - 52, '#2f7d5c', 3.6);
  glow(ctx, x + 4, y - 58, 30, 'rgba(255,170,200,0.45)');
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ellipse(ctx, x + 4 + Math.cos(a) * 11, y - 58 + Math.sin(a) * 11, 9, 7, flowerColor);
  }
  disc(ctx, x + 4, y - 58, 6, '#ffd166');
  polygon(ctx, [[x - 22, y - 16], [x + 22, y - 16], [x + 16, y + 18], [x - 16, y + 18]], '#51b8a8');
  roundRect(ctx, x - 25, y - 24, 50, 11, 4, '#37907e');
  ellipse(ctx, x, y - 22, 19, 4.4, '#3d2b22');
}

function paintBookTrain(ctx, diffs) {
  // carriage wall: deep teal panels over dark wood wainscot
  skyGradient(ctx, [[0, '#274b4a'], [0.62, '#1f3d3e'], [1, '#18302f']]);
  for (let i = 0; i < 8; i++) {
    roundRect(ctx, 18 + i * 78, 26, 62, 300, 8, 'rgba(255,255,255,0.045)');
  }
  roundRect(ctx, 0, 322, SCENE_W, 158, 0, '#3d2a20');
  for (let i = 0; i < 10; i++) {
    strokeLine(ctx, i * 68 + 20, 330, i * 68 + 8, 478, 'rgba(20,12,8,0.5)', 3);
  }
  roundRect(ctx, 0, 314, SCENE_W, 12, 4, WOOD);
  // patterned rug down the aisle
  polygon(ctx, [[196, 480], [444, 480], [420, 438], [220, 438]], '#7a3550');
  polygon(ctx, [[216, 480], [424, 480], [408, 448], [232, 448]], '#93425f');
  for (let i = 0; i < 5; i++) {
    sparkle(ctx, 252 + i * 36, 464, 7, 'rgba(255,217,138,0.8)');
  }
  // windows and curtains; the right moon turns copper on the twin,
  // and the left curtain is repainted plum
  archedWindow(ctx, 44, 84, 150, 216, 4242, null);
  archedWindow(ctx, 446, 84, 150, 216, 777, diffs.has('moon-copper') ? '#ff9a7a' : '#f7efc9');
  curtain(ctx, 40, 78,
    diffs.has('curtain-color') ? '#7a5fd0' : '#b84a5a',
    diffs.has('curtain-color') ? '#5d45a8' : '#93384a');
  curtain(ctx, 592, 78, '#b84a5a', '#93384a');
  // luggage rack over the left window: suitcases and the owl
  roundRect(ctx, 30, 66, 196, 9, 4, BRASS);
  for (const rx of [44, 118, 206]) strokeLine(ctx, rx, 66, rx, 84, BRASS, 4);
  // a round hat box and two stacked books share the rack with the owl
  ellipse(ctx, 72, 40, 38, 26, '#7a5fd0');
  ellipse(ctx, 72, 22, 38, 11, '#9378e0');
  roundRect(ctx, 34, 34, 76, 9, 4, '#e8b13c');
  roundRect(ctx, 108, 48, 44, 13, 3, '#b84a5a');
  roundRect(ctx, 112, 35, 38, 13, 3, '#3e7d8c');
  if (!diffs.has('missing-owl')) rackOwl(ctx, 178, 34);
  // shelves between the windows, clock above them
  wallClock(ctx, diffs.has('clock-time') ? 0.6 : -2.2);
  bookShelf(ctx, 232, 168, 176, 1357,
    diffs.has('fat-book-color') ? '#51b8a8' : '#e8b13c');
  bookShelf(ctx, 232, 244, 176, 2468, '#c96f52');
  // a leaning ladder of bookmarks and a hanging route map card
  roundRect(ctx, 424, 176, 34, 52, 4, '#f4ecd9');
  polygon(ctx, [[430, 214], [442, 192], [452, 206]], '#7a9a6e');
  disc(ctx, 450, 186, 5, '#e8b13c');
  strokeLine(ctx, 441, 176, 441, 164, BRASS, 3);
  // lamps: the right shade burns violet on the twin
  hangingLamp(ctx, 128, '#e86a5a', 'rgba(255,190,140,0.5)');
  hangingLamp(ctx, 512,
    diffs.has('lamp-color') ? '#7a5fd0' : '#e86a5a',
    diffs.has('lamp-color') ? 'rgba(180,140,255,0.55)' : 'rgba(255,190,140,0.5)');
  // seats, scarf, tea table, sill plant
  benchSeat(ctx, 22, 176, '#5d3a6e', !diffs.has('missing-scarf'));
  benchSeat(ctx, 442, 176, '#5d3a6e', false);
  suitcase(ctx, 478, 350, 104, 52, '#46689e', !diffs.has('missing-sticker'));
  sillPlant(ctx, 520, 316, diffs.has('flower-color') ? '#7a9ae8' : '#f28bb4');
  teaTable(ctx,
    diffs.has('teapot-color') ? '#51b8a8' : '#e86a5a',
    diffs.has('teapot-color') ? '#37907e' : '#c2543e');
  // drifting dust in the lamplight, identical on both panels
  const dust = seededRandom(1618);
  for (let i = 0; i < 36; i++) {
    const px = 40 + dust() * (SCENE_W - 80);
    const py = 60 + dust() * 360;
    glow(ctx, px, py, 7, 'rgba(255,230,180,0.35)');
    disc(ctx, px, py, 1.6, '#ffe9b0');
  }
  pictureFinish(ctx, 2718);
}

export const bookTrainScene = {
  id: 'book-train',
  name: 'The Midnight Book Train',
  place: 'Level 10 · tea is served in the last carriage',
  paint: paintBookTrain,
  differences: [
    { id: 'missing-owl', x: 178, y: 34, r: 38, label: 'the luggage-rack owl flew the carriage' },
    { id: 'teapot-color', x: 286, y: 356, r: 40, label: 'the teapot changed colour' },
    { id: 'moon-copper', x: 548, y: 149, r: 38, label: 'the moon outside turned copper' },
    { id: 'fat-book-color', x: 345, y: 200, r: 38, label: 'the fat book changed its binding' },
    { id: 'lamp-color', x: 512, y: 84, r: 38, label: 'a carriage lamp burns violet' },
    { id: 'missing-scarf', x: 120, y: 408, r: 38, label: 'the striped scarf left the seat' },
    { id: 'clock-time', x: 320, y: 108, r: 38, label: 'the railway clock jumped an hour' },
    { id: 'flower-color', x: 524, y: 258, r: 36, label: 'the sill flower changed colour' },
    { id: 'missing-sticker', x: 540, y: 368, r: 34, label: 'a star sticker left the suitcase' },
    { id: 'curtain-color', x: 52, y: 170, r: 38, label: 'a curtain changed colour' },
  ],
};
