// paint-kit.js — small canvas brushes every Twinlight scene shares.
// Each scene is painted from code (no image files): a seeded random source
// makes the scatter of stars, windows and leaves identical on both panels,
// so the only differences on screen are the ones the level hides on purpose.

export const SCENE_W = 640;
export const SCENE_H = 480;

/** Deterministic random source: same seed, same scatter, every repaint. */
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function skyGradient(ctx, stops) {
  const grad = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

/** A soft layered cloud built from overlapping ellipses. */
export function cloud(ctx, x, y, scale, color, shade) {
  ellipse(ctx, x, y + 6 * scale, 46 * scale, 15 * scale, shade);
  ellipse(ctx, x - 30 * scale, y + 4 * scale, 30 * scale, 13 * scale, color);
  ellipse(ctx, x + 4 * scale, y - 8 * scale, 34 * scale, 18 * scale, color);
  ellipse(ctx, x + 36 * scale, y + 5 * scale, 28 * scale, 12 * scale, color);
}

/** Four-point sparkle used for stars, glints on water and magic dust. */
export function sparkle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

export function scatterStars(ctx, seed, count, maxY, color) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * SCENE_W;
    const y = rand() * maxY;
    const r = 0.8 + rand() * 1.7;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    if (rand() > 0.86) sparkle(ctx, x, y, r * 3.2, color);
    else disc(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

/** A distant bird: two arcs, the classic far-away gull silhouette. */
export function distantBird(ctx, x, y, size, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.6, size * 0.16);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.quadraticCurveTo(x - size * 0.45, y - size * 0.62, x, y);
  ctx.quadraticCurveTo(x + size * 0.45, y - size * 0.62, x + size, y);
  ctx.stroke();
}

/** A pine tree with layered boughs and an optional snow dusting. */
export function pineTree(ctx, x, baseY, height, greens, snowColor) {
  const trunkW = height * 0.07;
  roundRect(ctx, x - trunkW / 2, baseY - height * 0.16, trunkW, height * 0.16, 2, '#5b3a29');
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const tierY = baseY - height * 0.12 - t * height * 0.72;
    const halfW = height * 0.30 * (1 - t * 0.62);
    const tierH = height * 0.30;
    polygon(ctx, [[x - halfW, tierY], [x + halfW, tierY], [x, tierY - tierH]], greens[i % greens.length]);
    if (snowColor) {
      polygon(ctx, [[x - halfW * 0.55, tierY - tierH * 0.42], [x + halfW * 0.55, tierY - tierH * 0.42], [x, tierY - tierH]], snowColor);
    }
  }
}

/** A glowing window with a cross frame; `lit` picks warm glass or dark. */
export function windowPane(ctx, x, y, w, h, lit, frameColor) {
  roundRect(ctx, x - 2, y - 2, w + 4, h + 4, 3, frameColor);
  roundRect(ctx, x, y, w, h, 2, lit ? '#ffd98a' : '#2c3e57');
  if (lit) {
    ctx.fillStyle = 'rgba(255,214,120,0.35)';
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2, w * 1.15, h * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, frameColor, 2);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, frameColor, 2);
}

/** Wavy horizontal band, used for water, dunes and distant hills. */
export function waveBand(ctx, baseY, amp, wavelength, color, seed) {
  const rand = seededRandom(seed);
  const phase = rand() * Math.PI * 2;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, SCENE_H);
  for (let x = 0; x <= SCENE_W; x += 8) {
    ctx.lineTo(x, baseY + Math.sin(phase + (x / wavelength) * Math.PI * 2) * amp);
  }
  ctx.lineTo(SCENE_W, SCENE_H);
  ctx.closePath();
  ctx.fill();
}

/** Soft radial glow behind suns, moons, lamps and lanterns. */
export function glow(ctx, x, y, r, color) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Grain + vignette finish so flat shapes feel like a printed picture. */
export function pictureFinish(ctx, seed) {
  const rand = seededRandom(seed);
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 260; i++) {
    ctx.fillRect(rand() * SCENE_W, rand() * SCENE_H, 1.4, 1.4);
  }
  const grad = ctx.createRadialGradient(SCENE_W / 2, SCENE_H / 2, SCENE_H * 0.42, SCENE_W / 2, SCENE_H / 2, SCENE_H * 0.95);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(10,8,24,0.28)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}
