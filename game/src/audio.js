// audio.js — every sound is synthesised with WebAudio, no audio files.
// Finds chime higher as the streak grows; misses thud; hints shimmer.

let audioCtx = null;
let muted = false;

function ensureContext() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, duration, type, volume, slideTo) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

/** A bright two-note chime; pitch climbs a scale with the streak. */
export function playFindChime(streak) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const base = scale[Math.min(streak, scale.length - 1)];
  tone(base, 0, 0.34, 'sine', 0.22);
  tone(base * 1.5, 0.07, 0.4, 'sine', 0.18);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.1);
}

export function playMissThud() {
  tone(150, 0, 0.22, 'triangle', 0.24, 82);
}

export function playHintShimmer() {
  tone(1567.98, 0, 0.5, 'sine', 0.1);
  tone(2093, 0.12, 0.55, 'sine', 0.09);
  tone(2637, 0.24, 0.6, 'sine', 0.07);
}

export function playTick() {
  tone(1174.66, 0, 0.07, 'square', 0.05);
}

export function playLevelFanfare() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.55, 'triangle', 0.2));
  tone(1318.51, 0.56, 0.8, 'sine', 0.18);
}

export function playTimeUp() {
  [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.2, 0.5, 'triangle', 0.2));
}

export function playButtonClick() {
  tone(880, 0, 0.08, 'triangle', 0.08);
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}
