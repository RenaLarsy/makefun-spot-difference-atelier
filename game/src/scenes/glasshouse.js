// scenes/glasshouse.js — "The Clockwork Glasshouse", the grand finale.
// Dusk through a brass-ribbed dome: meshing gears keep time for the
// plants, lanterns hang from the ribs, a giant orchid opens over the
// bench where the glasshouse cat keeps watch, and butterflies drift in
// the pollen light. Ten differences hide from the rose window at the
// apex to the striped pot by the door — a gear that turned while you
// blinked, a butterfly that slipped out, a moon gone copper.

import {
  SCENE_W, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, scatterStars, glow, pictureFinish,
} from '../paint-kit.js';

const BRASS = '#c9a86a';
const BRASS_DARK = '#8a6d3b';

/** The dome silhouette: steep glass shoulders, base at the garden wall. */
function domePath(ctx, scale = 1) {
  ctx.save();
  ctx.translate(320, 434);
  ctx.scale(scale, scale);
  ctx.translate(-320, -434);
  ctx.beginPath();
  ctx.moveTo(28, 434);
  ctx.bezierCurveTo(28, 215, 115, 58, 320, 36);
  ctx.bezierCurveTo(525, 58, 612, 215, 612, 434);
  ctx.closePath();
  ctx.restore();
}

/** Crescent moon through the glass; the twin turns it copper. */
function moon(ctx, copper) {
  const x = 512;
  const y = 158;
  glow(ctx, x, y, 64, copper ? 'rgba(255,154,122,0.55)' : 'rgba(247,239,201,0.5)');
  disc(ctx, x, y, 30, copper ? '#ff9a7a' : '#f7efc9');
  disc(ctx, x - 10, y - 8, 6, copper ? '#e87f5f' : '#e8dcb4');
  disc(ctx, x + 9, y + 11, 4.6, copper ? '#e87f5f' : '#e8dcb4');
  disc(ctx, x + 13, y - 13, 3.4, copper ? '#f2a184' : '#efe4c2');
  sparkle(ctx, x - 40, y + 26, 7, '#fff3c9');
}

/** Stained-glass rose window at the apex; one petal changes colour. */
function roseWindow(ctx, petalColor) {
  const x = 320;
  const y = 86;
  glow(ctx, x, y, 58, 'rgba(255,190,140,0.35)');
  disc(ctx, x, y, 31, BRASS_DARK);
  disc(ctx, x, y, 27, '#2c2a55');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const px = x + Math.cos(a) * 16;
    const py = y + Math.sin(a) * 16;
    disc(ctx, px, py, 8.6, i === 2 ? petalColor : ['#e86a92', '#7ad0c2', '#f4c95d', '#c48dff'][i % 4]);
    disc(ctx, px - 2.4, py - 2.4, 2.2, 'rgba(255,255,255,0.75)');
  }
  disc(ctx, x, y, 9, '#ffd166');
  sparkle(ctx, x, y, 7, '#fff3c9');
  // finial star crowning the dome
  strokeLine(ctx, x, 40, x, 24, BRASS, 4);
  sparkle(ctx, x, 17, 10, '#ffd166');
}

/**
 * A brass gear: trapezoid teeth, cut-out spokes, riveted hub. The great
 * gear carries a ruby marker jewel; on the twin it has turned a quarter
 * of the way round, jewel and all.
 */
function gear(ctx, x, y, r, teeth, fill, rim, phase, markerAngle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(phase);
  ctx.fillStyle = fill;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    polygon(ctx, [[-r * 0.13, -r * 0.86], [r * 0.13, -r * 0.86],
      [r * 0.09, -r * 1.08], [-r * 0.09, -r * 1.08]], fill);
    ctx.restore();
  }
  disc(ctx, 0, 0, r * 0.92, fill);
  ctx.strokeStyle = rim;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
  ctx.stroke();
  disc(ctx, 0, 0, r * 0.68, '#274b4a');
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    strokeLine(ctx, 0, 0, Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68, fill, r * 0.17);
  }
  disc(ctx, 0, 0, r * 0.24, rim);
  disc(ctx, 0, 0, r * 0.11, '#f4ecd9');
  if (markerAngle !== null) {
    const mx = Math.cos(markerAngle) * r * 0.8;
    const my = Math.sin(markerAngle) * r * 0.8;
    glow(ctx, mx, my, r * 0.34, 'rgba(255,90,120,0.65)');
    disc(ctx, mx, my, r * 0.13, '#e8455a');
    disc(ctx, mx - r * 0.04, my - r * 0.04, r * 0.045, '#ffffff');
  }
  ctx.restore();
}

/** The little clock set into a gear; the twin tells a different hour. */
function clockGear(ctx, hourAngle) {
  const x = 242;
  const y = 192;
  gear(ctx, x, y, 37, 12, '#b08d5a', BRASS_DARK, 0.26, null);
  disc(ctx, x, y, 25, '#f4ecd9');
  ctx.strokeStyle = BRASS_DARK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 25, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    strokeLine(ctx, x + Math.cos(a) * 20, y + Math.sin(a) * 20,
      x + Math.cos(a) * 23, y + Math.sin(a) * 23, '#5b4a2a', i % 3 ? 1.8 : 3);
  }
  strokeLine(ctx, x, y, x + Math.cos(hourAngle) * 13, y + Math.sin(hourAngle) * 13, '#3a2c14', 4);
  strokeLine(ctx, x, y, x + 4, y - 18, '#3a2c14', 3);
  disc(ctx, x, y, 3.2, '#c2543e');
}

/** A paper lantern on a chain from the dome ribs. */
function lantern(ctx, x, y, chainTop, color, glowColor) {
  ctx.strokeStyle = 'rgba(30,24,52,0.9)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x, chainTop);
  ctx.lineTo(x, y - 24);
  ctx.stroke();
  ctx.setLineDash([]);
  glow(ctx, x, y, 46, glowColor);
  polygon(ctx, [[x - 15, y - 20], [x + 15, y - 20], [x + 8, y - 30], [x - 8, y - 30]], BRASS_DARK);
  ellipse(ctx, x, y, 19, 23, color);
  ctx.strokeStyle = 'rgba(90,58,30,0.55)';
  ctx.lineWidth = 2;
  for (const dx of [-11, 0, 11]) {
    ctx.beginPath();
    ctx.ellipse(x + dx * 0.4, y, 19 - Math.abs(dx) * 0.9, 23, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  strokeLine(ctx, x - 19, y - 9, x + 19, y - 9, 'rgba(90,58,30,0.4)', 2);
  strokeLine(ctx, x - 19, y + 9, x + 19, y + 9, 'rgba(90,58,30,0.4)', 2);
  disc(ctx, x, y, 5.5, '#fff6dd');
  polygon(ctx, [[x - 8, y + 22], [x + 8, y + 22], [x + 4, y + 30], [x - 4, y + 30]], BRASS_DARK);
  strokeLine(ctx, x, y + 30, x, y + 42, '#e86a92', 3);
  disc(ctx, x, y + 45, 3.4, '#e86a92');
}

/** A butterfly with spotted wings, mid-drift over the beds. */
function butterfly(ctx, x, y, scale, wing, spot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.18);
  ctx.scale(scale, scale);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.rotate(side * 0.28);
    ellipse(ctx, side * 17, -9, 18, 11, wing);
    ellipse(ctx, side * 14, 10, 13, 9, wing);
    disc(ctx, side * 21, -11, 4.4, spot);
    disc(ctx, side * 12, 10, 3.2, spot);
    disc(ctx, side * 26, -4, 2.4, '#fff6dd');
    ctx.restore();
  }
  ellipse(ctx, 0, 0, 4.6, 15, '#3a2c4a');
  disc(ctx, 0, -16, 5, '#3a2c4a');
  ctx.strokeStyle = '#3a2c4a';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -19);
    ctx.quadraticCurveTo(side * 9, -30, side * 15, -28);
    ctx.stroke();
    disc(ctx, side * 15, -28, 2.6, spot);
  }
  ctx.restore();
}

/** One broad leaf on a stem, angled from its base point. */
function leaf(ctx, x, y, length, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.42, -length * 0.3, length, 0);
  ctx.quadraticCurveTo(length * 0.42, length * 0.3, 0, 0);
  ctx.fill();
  strokeLine(ctx, 2, 0, length * 0.92, 0, 'rgba(20,60,40,0.5)', 2.2);
  ctx.restore();
}

/** The giant orchid over the right bed; the twin repaints its petals. */
function giantOrchid(ctx, petal, petalShade) {
  const bx = 528;
  const by = 292;
  // arching stem with two buds still to open
  ctx.strokeStyle = '#2f7d5c';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(548, 438);
  ctx.bezierCurveTo(540, 386, 516, 348, bx, by + 26);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(536, 380);
  ctx.quadraticCurveTo(492, 356, 476, 322);
  ctx.stroke();
  ellipse(ctx, 474, 314, 11, 16, petalShade);
  ellipse(ctx, 496, 342, 8, 12, petal);
  leaf(ctx, 548, 438, 74, -2.75, '#276b50');
  leaf(ctx, 548, 438, 86, -0.35, '#2f7d5c');
  leaf(ctx, 540, 420, 58, -2.2, '#37906a');
  // five broad petals around a speckled lip
  glow(ctx, bx, by, 72, 'rgba(255,150,190,0.35)');
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(a);
    ellipse(ctx, 30, 0, 32, 17, i % 2 ? petalShade : petal);
    ellipse(ctx, 34, 0, 20, 9, 'rgba(255,255,255,0.28)');
    strokeLine(ctx, 8, 0, 54, 0, 'rgba(120,40,80,0.35)', 2.4);
    disc(ctx, 44, -6, 2.6, 'rgba(255,255,255,0.65)');
    disc(ctx, 50, 4, 2, 'rgba(255,255,255,0.55)');
    ctx.restore();
  }
  disc(ctx, bx, by, 17, '#fff1f6');
  ellipse(ctx, bx, by + 9, 12, 9, '#c23b54');
  for (const [dx, dy] of [[-7, 6], [0, 12], [7, 6], [-3, 2], [4, 3]]) {
    disc(ctx, bx + dx, by + dy, 2.2, '#ffd166');
  }
  disc(ctx, bx, by - 3, 5.5, '#f4c95d');
  sparkle(ctx, bx - 44, by - 38, 6.5, '#ffd9e8');
}

/** Raised bed with tulips, ferns and mushroom stools. */
function plantBed(ctx, x, w, seed, tulipColors) {
  roundRect(ctx, x, 404, w, 52, 8, '#6b4a36');
  roundRect(ctx, x - 4, 396, w + 8, 16, 7, '#8a6844');
  for (let i = 0; i < 4; i++) {
    strokeLine(ctx, x + 8, 424 + i * 9, x + w - 8, 424 + i * 9, 'rgba(60,38,24,0.55)', 3);
  }
  ellipse(ctx, x + w / 2, 402, w / 2 - 6, 12, '#3d2b22');
  const rand = seededRandom(seed);
  for (let i = 0; i < 9; i++) {
    const px = x + 18 + rand() * (w - 36);
    const top = 356 + rand() * 30;
    strokeLine(ctx, px, 404, px + (rand() - 0.5) * 10, top + 14, '#2f7d5c', 3.6);
    leaf(ctx, px, 402, 30 + rand() * 18, -2.5 + rand() * 0.7, '#276b50');
    leaf(ctx, px, 402, 26 + rand() * 16, -0.6 + rand() * 0.6, '#37906a');
    const color = tulipColors[i % tulipColors.length];
    polygon(ctx, [[px - 8, top], [px - 3, top + 15], [px + 3, top + 15], [px + 8, top],
      [px + 4, top + 6], [px, top - 2], [px - 4, top + 6]], color);
  }
  for (const mx of [x + 26, x + w - 34]) {
    roundRect(ctx, mx - 4, 388, 8, 14, 3, '#f4ecd9');
    ctx.fillStyle = '#e86a5a';
    ctx.beginPath();
    ctx.arc(mx, 390, 13, Math.PI, 0);
    ctx.fill();
    disc(ctx, mx - 5, 384, 2.6, '#fff6dd');
    disc(ctx, mx + 5, 387, 2, '#fff6dd');
  }
}

/** Bench with a cushion and an open book; the cat may or may not sit. */
function benchAndCat(ctx, catPresent) {
  const x = 320;
  ellipse(ctx, x, 456, 104, 10, 'rgba(20,14,36,0.4)');
  // iron sides and wooden slats
  for (const sx of [x - 82, x + 74]) {
    roundRect(ctx, sx, 372, 9, 78, 4, '#2c3e57');
    disc(ctx, sx + 4.5, 368, 7, BRASS);
  }
  for (let i = 0; i < 3; i++) {
    roundRect(ctx, x - 86, 362 + i * 17, 172, 11, 5, i % 2 ? '#96683f' : '#a8744a');
  }
  roundRect(ctx, x - 90, 414, 180, 13, 6, '#96683f');
  roundRect(ctx, x - 90, 414, 180, 5, 2, '#b98a5c');
  for (const lx of [x - 74, x + 64]) roundRect(ctx, lx, 427, 10, 26, 3, '#2c3e57');
  // cushion and the book somebody left open
  roundRect(ctx, x - 66, 398, 62, 17, 8, '#7a5fd0');
  roundRect(ctx, x - 66, 398, 62, 6, 3, '#9378e0');
  polygon(ctx, [[x - 44, 404], [x - 24, 398], [x - 24, 410], [x - 44, 414]], '#f4ecd9');
  polygon(ctx, [[x - 24, 398], [x - 4, 404], [x - 4, 414], [x - 24, 410]], '#efe2c8');
  strokeLine(ctx, x - 24, 398, x - 24, 410, '#c9b48a', 2);
  if (!catPresent) return;
  // the glasshouse cat, cream with a striped tail and a bell collar
  const cx = 368;
  const seat = 414;
  glow(ctx, cx, seat - 36, 52, 'rgba(255,220,170,0.4)');
  ctx.strokeStyle = '#d9c8ae';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(cx + 5, seat - 6, 28, 9, 0, Math.PI * 0.08, Math.PI * 0.92);
  ctx.stroke();
  for (const dx of [-14, 2, 18]) {
    strokeLine(ctx, cx + dx, seat - 1, cx + dx + 3, seat - 9, '#a8906e', 3.6);
  }
  ellipse(ctx, cx, seat - 26, 23, 28, '#efe3cc');
  ellipse(ctx, cx, seat - 16, 13, 17, '#fbf4e2');
  for (const dy of [-40, -31]) {
    strokeLine(ctx, cx - 19, seat + dy, cx - 9, seat + dy + 4, '#c9b48a', 3.4);
    strokeLine(ctx, cx + 19, seat + dy, cx + 9, seat + dy + 4, '#c9b48a', 3.4);
  }
  roundRect(ctx, cx - 15, seat - 9, 11, 9, 4, '#fbf4e2');
  roundRect(ctx, cx + 4, seat - 9, 11, 9, 4, '#fbf4e2');
  disc(ctx, cx, seat - 62, 18, '#f2e7d0');
  polygon(ctx, [[cx - 16, seat - 72], [cx - 14, seat - 92], [cx - 4, seat - 79]], '#efe3cc');
  polygon(ctx, [[cx + 16, seat - 72], [cx + 14, seat - 92], [cx + 4, seat - 79]], '#efe3cc');
  polygon(ctx, [[cx - 13, seat - 76], [cx - 12, seat - 87], [cx - 6, seat - 79]], '#f7b8c4');
  polygon(ctx, [[cx + 13, seat - 76], [cx + 12, seat - 87], [cx + 6, seat - 79]], '#f7b8c4');
  for (const dx of [-7, 0, 7]) {
    strokeLine(ctx, cx + dx, seat - 79, cx + dx, seat - 72, '#c9b48a', 2.6);
  }
  ctx.strokeStyle = '#5b4a36';
  ctx.lineWidth = 2.4;
  for (const ex of [-7, 7]) {
    ctx.beginPath();
    ctx.arc(cx + ex, seat - 64, 4.2, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
  }
  polygon(ctx, [[cx - 3.4, seat - 56], [cx + 3.4, seat - 56], [cx, seat - 51]], '#e86a92');
  ellipse(ctx, cx - 13, seat - 54, 4.6, 3, 'rgba(244,150,160,0.65)');
  ellipse(ctx, cx + 13, seat - 54, 4.6, 3, 'rgba(244,150,160,0.65)');
  // collar with a brass bell
  ctx.strokeStyle = '#c23b54';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, seat - 48, 13, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  disc(ctx, cx, seat - 34, 5, '#ffd166');
  disc(ctx, cx - 1.6, seat - 36, 1.6, '#fff6dd');
}

/** Watering can by the left bed; the twin repaints it. */
function wateringCan(ctx, color, shade) {
  const x = 118;
  const y = 438;
  ellipse(ctx, x, y + 24, 44, 7, 'rgba(20,14,36,0.4)');
  // spout with a rose head, droplets still falling
  strokeLine(ctx, x - 16, y + 8, x - 52, y - 16, color, 10);
  ellipse(ctx, x - 56, y - 18, 10, 7, shade);
  for (const [dx, dy] of [[-64, -2], [-56, 6], [-48, 0], [-60, 14]]) {
    disc(ctx, x + dx, y + dy, 2.6, 'rgba(170,225,255,0.9)');
  }
  roundRect(ctx, x - 26, y - 14, 54, 38, 9, color);
  roundRect(ctx, x - 26, y - 14, 54, 11, 5, shade);
  ellipse(ctx, x + 1, y - 14, 17, 6, shade);
  ellipse(ctx, x + 1, y - 15, 12, 4, 'rgba(170,225,255,0.85)');
  ctx.strokeStyle = shade;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x + 30, y + 4, 15, -Math.PI * 0.45, Math.PI * 0.55);
  ctx.stroke();
  sparkle(ctx, x - 12, y + 4, 5, 'rgba(255,255,255,0.8)');
}

/** Striped pot with a fern, by the right bed; stripes change colour. */
function stripedPot(ctx, stripe) {
  const x = 578;
  const y = 438;
  ellipse(ctx, x, y + 26, 42, 7, 'rgba(20,14,36,0.4)');
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    leaf(ctx, x, y - 22, 52 + (i % 3) * 12, a, i % 2 ? '#2f7d5c' : '#37906a');
  }
  polygon(ctx, [[x - 30, y - 20], [x + 30, y - 20], [x + 22, y + 24], [x - 22, y + 24]], '#b85c43');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 30, y - 20);
  ctx.lineTo(x + 30, y - 20);
  ctx.lineTo(x + 22, y + 24);
  ctx.lineTo(x - 22, y + 24);
  ctx.closePath();
  ctx.clip();
  for (const dy of [-6, 8]) roundRect(ctx, x - 32, y + dy, 64, 8, 3, stripe);
  ctx.restore();
  roundRect(ctx, x - 34, y - 30, 68, 13, 5, '#c96f52');
  roundRect(ctx, x - 34, y - 30, 68, 5, 2, '#e08a6a');
  ellipse(ctx, x, y - 28, 27, 5, '#3d2b22');
}

/** Hanging vine strands with little bell flowers, from the ribs. */
function vines(ctx) {
  const strands = [[86, 210, 96], [300, 128, 74], [404, 150, 88], [566, 196, 80]];
  for (const [x, top, len] of strands) {
    ctx.strokeStyle = '#276b50';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.quadraticCurveTo(x + 12, top + len * 0.55, x - 4, top + len);
    ctx.stroke();
    for (let i = 1; i <= 4; i++) {
      const t = i / 4.6;
      const vx = x + Math.sin(t * 2.4) * 9;
      const vy = top + len * t;
      leaf(ctx, vx, vy, 24, i % 2 ? -0.5 : -2.6, i % 2 ? '#37906a' : '#2f7d5c');
      if (i % 2 === 0) {
        polygon(ctx, [[vx - 6, vy + 4], [vx + 6, vy + 4], [vx + 3, vy + 15], [vx - 3, vy + 15]], '#c48dff');
        disc(ctx, vx, vy + 16, 2.6, '#ffd166');
      }
    }
  }
}

function paintGlasshouse(ctx, diffs) {
  // the night garden outside the glass
  skyGradient(ctx, [[0, '#141033'], [0.6, '#1d183f'], [1, '#241a45']]);
  scatterStars(ctx, 909, 70, 200, '#cfd8ff');
  for (const [fx, fy, fr] of [[8, 452, 74], [632, 446, 82], [26, 330, 46], [618, 318, 52]]) {
    ellipse(ctx, fx, fy, fr, fr * 0.72, '#173d33');
    ellipse(ctx, fx + 14, fy - 16, fr * 0.6, fr * 0.42, '#1f4a3a');
  }
  // dusk sky inside the dome
  ctx.save();
  domePath(ctx);
  ctx.clip();
  skyGradient(ctx, [[0, '#232a5e'], [0.38, '#4a3a72'], [0.66, '#9a5570'], [0.85, '#e88a5c'], [1, '#f2a56b']]);
  scatterStars(ctx, 1215, 90, 250, '#eaf2ff');
  moon(ctx, diffs.has('moon-copper'));
  // hills and pine silhouettes seen through the glass
  polygon(ctx, [[0, 368], [120, 322], [250, 352], [390, 318], [520, 350], [640, 326], [640, 480], [0, 480]], 'rgba(46,42,92,0.85)');
  for (const [px, ph] of [[84, 92], [150, 66], [486, 74], [566, 98]]) {
    polygon(ctx, [[px - ph * 0.3, 382], [px + ph * 0.3, 382], [px, 382 - ph]], 'rgba(30,36,74,0.9)');
  }
  // glass sheen: two soft diagonal streaks
  polygon(ctx, [[150, 480], [330, 0], [410, 0], [250, 480]], 'rgba(200,240,255,0.07)');
  polygon(ctx, [[430, 480], [560, 60], [600, 60], [490, 480]], 'rgba(200,240,255,0.05)');
  ctx.restore();
  // brass ribs: concentric arcs and a fan from the apex
  ctx.save();
  domePath(ctx);
  ctx.clip();
  ctx.strokeStyle = 'rgba(201,168,106,0.75)';
  for (const [scale, width] of [[0.82, 3.4], [0.62, 3], [0.42, 2.6]]) {
    ctx.lineWidth = width;
    domePath(ctx, scale);
    ctx.stroke();
  }
  ctx.lineWidth = 3.2;
  for (const baseX of [70, 150, 235, 405, 490, 570]) {
    ctx.beginPath();
    ctx.moveTo(320, 36);
    ctx.quadraticCurveTo(320 + (baseX - 320) * 0.72, 210, baseX, 434);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 7;
  domePath(ctx);
  ctx.stroke();
  ctx.strokeStyle = BRASS_DARK;
  ctx.lineWidth = 2.4;
  domePath(ctx, 0.985);
  ctx.stroke();
  roseWindow(ctx, diffs.has('rose-petal') ? '#51e6a8' : '#f4c95d');
  // garden wall and tiled floor
  roundRect(ctx, 30, 402, 580, 34, 6, '#3d5a58');
  for (let i = 0; i < 12; i++) {
    roundRect(ctx, 44 + i * 48, 410 + (i % 2) * 12, 34, 7, 3, 'rgba(20,44,44,0.5)');
  }
  polygon(ctx, [[18, 434], [622, 434], [640, 480], [0, 480]], '#8a5a4a');
  for (let i = 0; i <= 10; i++) {
    strokeLine(ctx, 40 + i * 56, 434, 8 + i * 64, 480, 'rgba(70,38,30,0.55)', 3);
  }
  strokeLine(ctx, 12, 456, 628, 456, 'rgba(70,38,30,0.55)', 3);
  ellipse(ctx, 320, 464, 120, 15, 'rgba(122,95,208,0.4)');
  ellipse(ctx, 320, 464, 96, 11, 'rgba(147,120,224,0.4)');
  // the clockwork: frame posts, meshing gears, the little clock
  roundRect(ctx, 96, 168, 10, 240, 4, BRASS_DARK);
  roundRect(ctx, 272, 150, 10, 258, 4, BRASS_DARK);
  strokeLine(ctx, 101, 176, 277, 158, BRASS_DARK, 7);
  gear(ctx, 104, 306, 30, 10, '#a87f4e', BRASS_DARK, 0.5, null);
  gear(ctx, 286, 262, 22, 9, '#b08d5a', BRASS_DARK, 0.15, null);
  gear(ctx, 168, 232, 52, 14, BRASS, BRASS_DARK, 0.2,
    diffs.has('gear-turned') ? 0 : -Math.PI / 2);
  clockGear(ctx, diffs.has('clock-time') ? 0.7 : -2.35);
  // a belt from the great gear down to a watering pump wheel
  ctx.strokeStyle = 'rgba(60,42,26,0.85)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(196, 272);
  ctx.lineTo(232, 372);
  ctx.moveTo(140, 272);
  ctx.lineTo(196, 374);
  ctx.stroke();
  gear(ctx, 214, 384, 21, 9, '#8a6d3b', '#6b5327', 0.4, null);
  // hanging lanterns; the right-hand one burns violet on the twin
  lantern(ctx, 96, 178, 118, '#ffd98a', 'rgba(255,205,120,0.55)');
  lantern(ctx, 368, 150, 74, '#ffc4d6', 'rgba(255,170,200,0.5)');
  lantern(ctx, 440, 218, 126,
    diffs.has('lantern-color') ? '#c48dff' : '#ffd98a',
    diffs.has('lantern-color') ? 'rgba(180,130,255,0.6)' : 'rgba(255,205,120,0.55)');
  vines(ctx);
  // beds, the giant orchid, bench and cat
  plantBed(ctx, 26, 196, 47, ['#e86a92', '#f4c95d', '#c48dff']);
  plantBed(ctx, 424, 190, 83, ['#ff9a5c', '#e86a92', '#7ad0c2']);
  giantOrchid(ctx,
    diffs.has('flower-color') ? '#7a9ae8' : '#f28bb4',
    diffs.has('flower-color') ? '#5a7ad0' : '#e86a92');
  benchAndCat(ctx, !diffs.has('missing-cat'));
  wateringCan(ctx,
    diffs.has('watering-can-color') ? '#e86a5a' : '#51b8a8',
    diffs.has('watering-can-color') ? '#c2543e' : '#37907e');
  stripedPot(ctx, diffs.has('pot-stripes') ? '#51e6a8' : '#f4c95d');
  // butterflies in the pollen light; the big one slips out on the twin
  if (!diffs.has('missing-butterfly')) {
    butterfly(ctx, 152, 130, 1.15, '#b79aff', '#ffd166');
  }
  butterfly(ctx, 432, 300, 0.72, '#51b8a8', '#fff6dd');
  butterfly(ctx, 262, 322, 0.6, '#e8913c', '#c23b54');
  // drifting pollen, identical on both panels
  const pollen = seededRandom(2026);
  for (let i = 0; i < 42; i++) {
    const px = 50 + pollen() * (SCENE_W - 100);
    const py = 90 + pollen() * 330;
    glow(ctx, px, py, 8, 'rgba(255,230,160,0.4)');
    disc(ctx, px, py, 1.8, '#ffe9b0');
  }
  pictureFinish(ctx, 1616);
}

export const glasshouseScene = {
  id: 'glasshouse',
  name: 'The Clockwork Glasshouse',
  place: 'Level 9 · the grand finale, mind the gears',
  paint: paintGlasshouse,
  differences: [
    { id: 'missing-butterfly', x: 152, y: 130, r: 38, label: 'the big butterfly slipped out' },
    { id: 'missing-cat', x: 368, y: 372, r: 38, label: 'the glasshouse cat left the bench' },
    { id: 'flower-color', x: 528, y: 292, r: 42, label: 'the giant orchid changed colour' },
    { id: 'lantern-color', x: 440, y: 218, r: 36, label: 'a lantern burns violet' },
    { id: 'moon-copper', x: 512, y: 158, r: 38, label: 'the moon turned copper' },
    { id: 'watering-can-color', x: 118, y: 436, r: 36, label: 'the watering can changed colour' },
    { id: 'gear-turned', x: 168, y: 232, r: 44, label: 'the great gear turned' },
    { id: 'rose-petal', x: 320, y: 86, r: 36, label: 'a rose-window petal changed colour' },
    { id: 'clock-time', x: 242, y: 192, r: 34, label: 'the gear clock tells a new time' },
    { id: 'pot-stripes', x: 578, y: 438, r: 34, label: 'the striped pot changed its stripes' },
  ],
};
