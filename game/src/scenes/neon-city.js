// scenes/neon-city.js — "Rainy Neon Lane", the fourth picture.
// A wet side street after midnight: signs, umbrellas, a cat on a crate and
// reflections in the puddles. Differences glow, blink and quietly vanish.

import {
  SCENE_W, SCENE_H, seededRandom, skyGradient, disc, ellipse, roundRect,
  polygon, strokeLine, sparkle, scatterStars, glow, pictureFinish,
} from '../paint-kit.js';

function building(ctx, x, w, topY, color, seed, diffs, tag) {
  roundRect(ctx, x, topY, w, 480 - topY, 3, color);
  // window grid, seeded so both panels light the same rooms
  const rand = seededRandom(seed);
  const cols = Math.floor((w - 18) / 26);
  const rows = Math.floor((392 - topY) / 34);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + 12 + c * 26;
      const wy = topY + 16 + r * 34;
      let lit = rand() > 0.42;
      const shade = rand(); // always drawn, so the twin's rooms stay in step
      if (tag === 'tall' && r === 2 && c === 1 && diffs.has('window-out')) lit = false;
      if (tag === 'tall' && r === 2 && c === 1 && !diffs.has('window-out')) lit = true;
      roundRect(ctx, wx, wy, 16, 21, 2, lit ? (shade > 0.5 ? '#ffd98a' : '#bfe6f2') : '#1c2742');
      if (lit) {
        ctx.globalAlpha = 0.16;
        ellipse(ctx, wx + 8, wy + 10, 17, 15, '#ffd98a');
        ctx.globalAlpha = 1;
      }
    }
  }
  // rooftop clutter: water tank, vents, antenna
  roundRect(ctx, x + w * 0.58, topY - 26, 30, 26, 4, '#2c3550');
  polygon(ctx, [[x + w * 0.58 - 3, topY - 26], [x + w * 0.58 + 33, topY - 26], [x + w * 0.58 + 15, topY - 40]], '#232c46');
  strokeLine(ctx, x + 18, topY, x + 18, topY - 42, '#3d4a63', 3.4);
  strokeLine(ctx, x + 6, topY - 34, x + 30, topY - 34, '#3d4a63', 2.6);
  if (tag === 'tall') {
    // blinking beacon on the tallest roof; the twin switches it off
    if (!diffs.has('beacon-off')) glow(ctx, x + 18, topY - 46, 22, 'rgba(255,90,110,0.8)');
    disc(ctx, x + 18, topY - 46, 4.6, diffs.has('beacon-off') ? '#5d6b85' : '#ff5a6e');
  }
}

function neonSign(ctx, x, y, w, h, text, color, diffs, id) {
  glow(ctx, x + w / 2, y + h / 2, w * 0.72, color.replace(')', ',0.35)').replace('rgb', 'rgba'));
  roundRect(ctx, x, y, w, h, 9, '#141c30');
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x + 3, y + 3, w - 6, h - 6, 7);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = `bold ${h * 0.52}px Verdana, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const shown = id === 'ramen' && diffs.has('sign-letter') ? 'RAMEN!' : text;
  ctx.fillText(shown, x + w / 2, y + h / 2 + 1);
  ctx.textBaseline = 'alphabetic';
}

function pedestrian(ctx, x, y, scale, coat, umbrella) {
  // umbrella canopy with scalloped edge
  ctx.fillStyle = umbrella;
  ctx.beginPath();
  ctx.arc(x, y - 66 * scale, 40 * scale, Math.PI, 0);
  for (let i = 0; i < 5; i++) {
    const sx = x + 40 * scale - i * 16 * scale;
    ctx.arc(sx - 8 * scale, y - 66 * scale, 8 * scale, 0, Math.PI, false);
  }
  ctx.closePath();
  ctx.fill();
  strokeLine(ctx, x, y - 108 * scale, x, y - 34 * scale, '#2c3550', 3.4 * scale);
  // head, coat, legs mid-stride
  disc(ctx, x, y - 56 * scale, 11 * scale, '#f2c9a0');
  polygon(ctx, [
    [x - 14 * scale, y - 44 * scale], [x + 14 * scale, y - 44 * scale],
    [x + 18 * scale, y + 6 * scale], [x - 18 * scale, y + 6 * scale],
  ], coat);
  strokeLine(ctx, x - 6 * scale, y + 6 * scale, x - 14 * scale, y + 34 * scale, '#2c3550', 7 * scale);
  strokeLine(ctx, x + 6 * scale, y + 6 * scale, x + 16 * scale, y + 32 * scale, '#2c3550', 7 * scale);
  ellipse(ctx, x, y + 40 * scale, 30 * scale, 5 * scale, 'rgba(0,0,0,0.35)');
}

function catOnCrate(ctx, x, y) {
  roundRect(ctx, x - 30, y, 60, 44, 4, '#7d5636');
  strokeLine(ctx, x - 30, y + 15, x + 30, y + 15, '#5b3a29', 3);
  strokeLine(ctx, x - 30, y + 30, x + 30, y + 30, '#5b3a29', 3);
  // sitting cat silhouette with tail curled round
  ellipse(ctx, x, y - 16, 17, 21, '#1c2742');
  disc(ctx, x, y - 42, 13, '#1c2742');
  polygon(ctx, [[x - 12, y - 50], [x - 10, y - 64], [x - 2, y - 54]], '#1c2742');
  polygon(ctx, [[x + 12, y - 50], [x + 10, y - 64], [x + 2, y - 54]], '#1c2742');
  disc(ctx, x - 5, y - 43, 2.2, '#ffd98a');
  disc(ctx, x + 5, y - 43, 2.2, '#ffd98a');
  ctx.strokeStyle = '#1c2742';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 16, y - 6);
  ctx.quadraticCurveTo(x + 36, y - 2, x + 30, y - 24);
  ctx.stroke();
}

function paintNeonCity(ctx, diffs) {
  skyGradient(ctx, [[0, '#0d1530'], [0.55, '#1d2a52'], [0.85, '#33477a'], [1, '#46557c']]);
  scatterStars(ctx, 606, 60, 130, '#cfe4ff');
  glow(ctx, 566, 66, 66, 'rgba(220,235,255,0.5)');
  disc(ctx, 566, 66, 24, '#eef4ff');
  disc(ctx, 556, 58, 20, '#16224a');
  // skyline layers
  building(ctx, -8, 118, 120, '#232c46', 11, diffs, 'left');
  building(ctx, 118, 132, 74, '#2c3a5e', 23, diffs, 'tall');
  building(ctx, 258, 116, 142, '#232c46', 37, diffs, 'mid');
  building(ctx, 382, 128, 96, '#2c3a5e', 41, diffs, 'right');
  building(ctx, 518, 130, 150, '#232c46', 53, diffs, 'far');
  // shopfronts at street level
  roundRect(ctx, 16, 330, 150, 92, 4, '#1c2742');
  roundRect(ctx, 28, 344, 86, 58, 3, '#ffe9c9');
  for (let i = 0; i < 4; i++) strokeLine(ctx, 28 + i * 22, 344, 28 + i * 22, 402, '#8c6a4a', 3);
  // bowls on the ramen counter
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#b5533c';
    ctx.beginPath();
    ctx.arc(48 + i * 26, 388, 10, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(48 + i * 26, 378);
    ctx.quadraticCurveTo(44 + i * 26, 368, 48 + i * 26, 360);
    ctx.stroke();
  }
  neonSign(ctx, 24, 292, 134, 34, 'RAMEN', 'rgb(255,107,139)', diffs, 'ramen');
  neonSign(ctx, 404, 262, 118, 34, 'HOTEL', 'rgb(94,234,212)', diffs, 'hotel');
  // vertical sign; the twin turns it from violet to amber
  const vertical = diffs.has('vertical-sign') ? 'rgb(255,190,80)' : 'rgb(196,141,255)';
  glow(ctx, 556, 268, 70, diffs.has('vertical-sign') ? 'rgba(255,190,80,0.4)' : 'rgba(196,141,255,0.4)');
  roundRect(ctx, 536, 196, 40, 144, 9, '#141c30');
  ctx.strokeStyle = vertical;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(539, 199, 34, 138, 7);
  ctx.stroke();
  ctx.fillStyle = vertical;
  ctx.font = 'bold 24px Verdana, sans-serif';
  ctx.textAlign = 'center';
  'BAR'.split('').forEach((ch, i) => ctx.fillText(ch, 556, 238 + i * 44));
  // traffic light on its pole; the twin changes the lit lamp
  strokeLine(ctx, 382, 430, 382, 300, '#2c3550', 6);
  strokeLine(ctx, 382, 302, 420, 302, '#2c3550', 5);
  roundRect(ctx, 408, 302, 26, 66, 7, '#141c30');
  const litLamp = diffs.has('traffic-light') ? 0 : 2;
  const lampColors = ['#ff5a6e', '#ffd166', '#51e6a8'];
  lampColors.forEach((c, i) => {
    const ly = 316 + i * 20;
    if (i === litLamp) glow(ctx, 421, ly, 24, 'rgba(255,255,255,0.35)');
    disc(ctx, 421, ly, 7, i === litLamp ? c : '#33405e');
  });
  // wet street with puddle reflections
  polygon(ctx, [[0, 422], [640, 422], [640, 480], [0, 480]], '#1a2440');
  const puddle = (x, y, rx, color) => {
    ctx.globalAlpha = 0.5;
    ellipse(ctx, x, y, rx, 7, color);
    ctx.globalAlpha = 0.85;
    ellipse(ctx, x, y - 2, rx * 0.62, 3.4, color);
    ctx.globalAlpha = 1;
  };
  puddle(92, 446, 62, '#ff6b8b');
  puddle(300, 460, 76, '#5eead4');
  if (!diffs.has('missing-puddle')) puddle(512, 448, 54, '#c48dff');
  puddle(196, 468, 44, '#ffd98a');
  // people under umbrellas; one umbrella changes colour
  pedestrian(ctx, 196, 402, 0.94, '#b5533c', diffs.has('umbrella-color') ? '#f4c95d' : '#1f8a8c');
  pedestrian(ctx, 478, 396, 1.02, '#3d5a80', '#d64550');
  pedestrian(ctx, 330, 414, 0.8, '#5d7ba6', '#7d5a8c');
  // cat on its crate (gone on the twin), bins and a poster
  if (!diffs.has('missing-cat')) catOnCrate(ctx, 96, 408);
  else {
    roundRect(ctx, 66, 408, 60, 44, 4, '#7d5636');
    strokeLine(ctx, 66, 423, 126, 423, '#5b3a29', 3);
    strokeLine(ctx, 66, 438, 126, 438, '#5b3a29', 3);
  }
  roundRect(ctx, 586, 398, 34, 50, 5, '#2f6f6a');
  roundRect(ctx, 582, 392, 42, 10, 4, '#265a56');
  // poster on the wall: a sun that becomes a moon on the twin
  roundRect(ctx, 272, 316, 52, 68, 3, '#f2e7d5');
  if (diffs.has('poster-moon')) {
    disc(ctx, 298, 342, 14, '#33477a');
    disc(ctx, 306, 336, 12, '#f2e7d5');
  } else {
    disc(ctx, 298, 342, 13, '#f4a93c');
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      strokeLine(ctx, 298 + Math.cos(a) * 17, 342 + Math.sin(a) * 17, 298 + Math.cos(a) * 22, 342 + Math.sin(a) * 22, '#f4a93c', 3);
    }
  }
  roundRect(ctx, 282, 364, 32, 5, 2, '#8c6a4a');
  roundRect(ctx, 288, 373, 20, 5, 2, '#8c6a4a');
  // rain, seeded streaks shared by both panels
  const rand = seededRandom(4242);
  ctx.strokeStyle = 'rgba(190,220,255,0.4)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 130; i++) {
    const x = rand() * (SCENE_W + 40) - 20;
    const y = rand() * SCENE_H;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y + 13);
    ctx.stroke();
  }
  sparkle(ctx, 150, 180, 5, 'rgba(255,255,255,0.85)');
  pictureFinish(ctx, 909);
}

export const neonCityScene = {
  id: 'neon-city',
  name: 'Rainy Neon Lane',
  place: 'Level 4 · midnight, wet pavement, bright signs',
  paint: paintNeonCity,
  differences: [
    { id: 'beacon-off', x: 136, y: 28, r: 26, label: 'the rooftop beacon went dark' },
    { id: 'window-out', x: 164, y: 168, r: 26, label: 'a lit window went dark' },
    { id: 'sign-letter', x: 91, y: 309, r: 40, label: 'the ramen sign gained a shout' },
    { id: 'vertical-sign', x: 556, y: 268, r: 42, label: 'the bar sign changed colour' },
    { id: 'traffic-light', x: 421, y: 336, r: 30, label: 'the traffic light changed' },
    { id: 'umbrella-color', x: 196, y: 340, r: 40, label: 'an umbrella changed colour' },
    { id: 'missing-cat', x: 96, y: 378, r: 36, label: 'the cat left its crate' },
    { id: 'poster-moon', x: 298, y: 342, r: 30, label: 'the poster sun became a moon' },
    { id: 'missing-puddle', x: 512, y: 448, r: 38, label: 'a puddle dried up' },
  ],
};
