// input.js — mouse, touch and keyboard hunting.
// Click or tap either panel to mark a difference. Arrow keys (or WASD)
// move a crosshair, Tab switches panels, Enter marks, H spends a hint,
// hold B to blink-compare, L toggles the magnifier lens, P pauses.

import { SCENE_W, SCENE_H } from './paint-kit.js';

export class HuntInput {
  constructor(canvases, panels, handlers) {
    this.canvases = canvases;
    this.panels = panels;
    this.handlers = handlers;
    this.lensOn = false;
    this.crosshair = { panel: 1, x: SCENE_W / 2, y: SCENE_H / 2 };
    this.keyboardActive = false;
    this.bindPointer();
    this.bindKeyboard();
  }

  toSceneCoords(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * SCENE_W,
      y: ((event.clientY - rect.top) / rect.height) * SCENE_H,
    };
  }

  bindPointer() {
    this.canvases.forEach((canvas, panel) => {
      canvas.addEventListener('pointerdown', (event) => {
        const { x, y } = this.toSceneCoords(canvas, event);
        this.keyboardActive = false;
        this.panels.crosshair = null;
        this.handlers.onMark(panel, x, y);
      });
      canvas.addEventListener('pointermove', (event) => {
        if (!this.lensOn) return;
        const { x, y } = this.toSceneCoords(canvas, event);
        this.panels.lens = { panel, x, y };
      });
      canvas.addEventListener('pointerleave', () => {
        if (this.panels.lens && this.panels.lens.panel === panel) this.panels.lens = null;
      });
    });
  }

  bindKeyboard() {
    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      const step = event.shiftKey ? 42 : 15;
      const moves = {
        arrowleft: [-step, 0], a: [-step, 0],
        arrowright: [step, 0], d: [step, 0],
        arrowup: [0, -step], w: [0, -step],
        arrowdown: [0, step], s: [0, step],
      };
      if (moves[key]) {
        event.preventDefault();
        this.keyboardActive = true;
        this.crosshair.x = clamp(this.crosshair.x + moves[key][0], 8, SCENE_W - 8);
        this.crosshair.y = clamp(this.crosshair.y + moves[key][1], 8, SCENE_H - 8);
        this.panels.crosshair = { ...this.crosshair };
      } else if (key === 'tab') {
        event.preventDefault();
        this.crosshair.panel = 1 - this.crosshair.panel;
        this.keyboardActive = true;
        this.panels.crosshair = { ...this.crosshair };
        this.handlers.onAnnounce(this.crosshair.panel === 0 ? 'Crosshair on the original picture.' : 'Crosshair on the twin picture.');
      } else if (key === 'enter' || key === ' ') {
        if (this.keyboardActive) {
          event.preventDefault();
          this.handlers.onMark(this.crosshair.panel, this.crosshair.x, this.crosshair.y);
        }
      } else if (key === 'h') {
        this.handlers.onHint();
      } else if (key === 'b') {
        this.panels.blink = true;
      } else if (key === 'l') {
        this.toggleLens();
      } else if (key === 'p' || key === 'escape') {
        this.handlers.onPause();
      } else if (key === 'm') {
        this.handlers.onMute();
      } else if (key === 'r') {
        this.handlers.onRestart();
      }
    });
    window.addEventListener('keyup', (event) => {
      if (event.key.toLowerCase() === 'b') this.panels.blink = false;
    });
  }

  toggleLens() {
    this.lensOn = !this.lensOn;
    if (!this.lensOn) this.panels.lens = null;
    this.handlers.onAnnounce(this.lensOn ? 'Magnifier lens on. Move over a picture to zoom.' : 'Magnifier lens off.');
    return this.lensOn;
  }
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
