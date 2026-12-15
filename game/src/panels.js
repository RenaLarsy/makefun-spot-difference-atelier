// panels.js — draws the two pictures and everything that happens on them:
// found rings with a satisfying pop, sparkle bursts, miss ripples, the
// pulsing hint ring, the keyboard crosshair, the magnifier lens and the
// hold-to-blink comparison overlay. Scenes are painted once to offscreen
// canvases and blitted each frame, so animation stays cheap.

import { SCENE_W, SCENE_H } from './paint-kit.js';

export class TwinPanels {
  constructor(leftCanvas, rightCanvas) {
    this.canvases = [leftCanvas, rightCanvas];
    this.contexts = this.canvases.map((c) => c.getContext('2d'));
    this.bitmaps = [null, null];
    this.foundMarks = new Map(); // diff id -> {diff, bornAt}
    this.bursts = []; // sparkle particles
    this.ripples = []; // miss markers
    this.hintMark = null; // {diff, bornAt}
    this.crosshair = null; // {panel, x, y}
    this.lens = null; // {panel, x, y}
    this.blink = false;
    this.shakeUntil = 0;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /** Paint the original (no differences) and the twin (differences on). */
  paintScene(scene, hiddenDiffs) {
    const make = (diffSet) => {
      const off = document.createElement('canvas');
      off.width = SCENE_W;
      off.height = SCENE_H;
      scene.paint(off.getContext('2d'), diffSet);
      return off;
    };
    this.bitmaps = [make(new Set()), make(new Set(hiddenDiffs.map((d) => d.id)))];
    this.foundMarks.clear();
    this.bursts = [];
    this.ripples = [];
    this.hintMark = null;
  }

  markFound(diff, now) {
    this.foundMarks.set(diff.id, { diff, bornAt: now });
    if (!this.reducedMotion) {
      for (let panel = 0; panel < 2; panel++) {
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
          const speed = 46 + Math.random() * 84;
          this.bursts.push({
            panel, x: diff.x, y: diff.y,
            vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 26,
            bornAt: now, life: 620 + Math.random() * 320,
            color: ['#ffd166', '#fff3c9', '#7ad0c2', '#ff9ab0'][i % 4],
            size: 2.4 + Math.random() * 3,
          });
        }
      }
    }
  }

  markMiss(panel, x, y, now) {
    this.ripples.push({ panel, x, y, bornAt: now });
    this.shakeUntil = now + (this.reducedMotion ? 0 : 260);
  }

  showHint(diff, now) {
    this.hintMark = { diff, bornAt: now };
  }

  clearHint() {
    this.hintMark = null;
  }

  draw(now) {
    for (let panel = 0; panel < 2; panel++) {
      const ctx = this.contexts[panel];
      ctx.save();
      if (now < this.shakeUntil) {
        const t = (this.shakeUntil - now) / 260;
        ctx.translate(Math.sin(now / 16) * 4.5 * t, 0);
      }
      // blink-compare: while held, the left panel flickers to the twin
      const blinkSwap = this.blink && panel === 0 && Math.floor(now / 280) % 2 === 0;
      const bitmap = this.bitmaps[blinkSwap ? 1 : panel];
      if (bitmap) ctx.drawImage(bitmap, 0, 0);
      if (blinkSwap) {
        ctx.fillStyle = 'rgba(255,209,102,0.12)';
        ctx.fillRect(0, 0, SCENE_W, SCENE_H);
      }
      this.drawFoundRings(ctx, now);
      if (this.hintMark) this.drawHintRing(ctx, now);
      this.drawRipples(ctx, panel, now);
      this.drawBursts(ctx, panel, now);
      if (this.crosshair && this.crosshair.panel === panel) this.drawCrosshair(ctx);
      if (this.lens && this.lens.panel === panel) this.drawLens(ctx, panel);
      ctx.restore();
    }
    this.bursts = this.bursts.filter((p) => now - p.bornAt < p.life);
    this.ripples = this.ripples.filter((r) => now - r.bornAt < 650);
    if (this.hintMark && now - this.hintMark.bornAt > 5200) this.hintMark = null;
  }

  drawFoundRings(ctx, now) {
    for (const { diff, bornAt } of this.foundMarks.values()) {
      const age = now - bornAt;
      const pop = age < 380 ? 1 + Math.sin((age / 380) * Math.PI) * 0.45 : 1;
      const r = Math.max(diff.r * 0.82, 24) * pop;
      // soft halo, gold ring, white inner ring, check badge: readable
      // even for colour-blind players and at screenshot size
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, r + 5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(20,16,40,0.28)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 4.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, r - 4.6, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.lineWidth = 2;
      ctx.stroke();
      const bx = diff.x + r * 0.72;
      const by = diff.y - r * 0.72;
      ctx.beginPath();
      ctx.arc(bx, by, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#2e9a6a';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx - 5, by);
      ctx.lineTo(bx - 1.6, by + 4);
      ctx.lineTo(bx + 5.4, by - 4.4);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
  }

  drawHintRing(ctx, now) {
    const { diff, bornAt } = this.hintMark;
    const age = now - bornAt;
    const pulse = 1 + Math.sin(age / 240) * 0.14;
    const r = Math.max(diff.r, 30) * pulse + 12;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(122,208,194,0.95)';
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 9]);
    ctx.lineDashOffset = -age / 28;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r + 10 + Math.sin(age / 240) * 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(122,208,194,0.35)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  drawRipples(ctx, panel, now) {
    for (const ripple of this.ripples) {
      if (ripple.panel !== panel) continue;
      const age = now - ripple.bornAt;
      const t = age / 650;
      ctx.globalAlpha = 1 - t;
      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, 10 + t * 30, 0, Math.PI * 2);
      ctx.strokeStyle = '#ff5a6e';
      ctx.lineWidth = 3.4;
      ctx.stroke();
      const s = 9;
      ctx.beginPath();
      ctx.moveTo(ripple.x - s, ripple.y - s);
      ctx.lineTo(ripple.x + s, ripple.y + s);
      ctx.moveTo(ripple.x + s, ripple.y - s);
      ctx.lineTo(ripple.x - s, ripple.y + s);
      ctx.strokeStyle = '#ff5a6e';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  drawBursts(ctx, panel, now) {
    for (const p of this.bursts) {
      if (p.panel !== panel) continue;
      const age = (now - p.bornAt) / 1000;
      const x = p.x + p.vx * age;
      const y = p.y + p.vy * age + 130 * age * age;
      ctx.globalAlpha = Math.max(0, 1 - (now - p.bornAt) / p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  drawCrosshair(ctx) {
    const { x, y } = this.crosshair;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2;
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * 10, y + dy * 10);
      ctx.lineTo(x + dx * 24, y + dy * 24);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  /** Magnifier: a 2.2x circular zoom of this panel under the cursor. */
  drawLens(ctx, panel) {
    const { x, y } = this.lens;
    const radius = 86;
    const zoom = 2.2;
    const src = radius / zoom;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      this.bitmaps[panel],
      x - src, y - src, src * 2, src * 2,
      x - radius, y - radius, radius * 2, radius * 2,
    );
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, radius + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,16,40,0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();
    // little handle
    ctx.strokeStyle = '#8a6844';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + radius * 0.72, y + radius * 0.72);
    ctx.lineTo(x + radius * 1.08, y + radius * 1.08);
    ctx.stroke();
  }
}
