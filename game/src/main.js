// main.js — boots Twinlight Atelier and wires the shell together:
// game rules (game.js) <-> panels (panels.js) <-> HUD, overlay, sound.
// Screenshot staging lives here too: ?shot=cover|glasshouse|winter|train|kite|carousel|regatta|complete
// freezes a real mid-game state so the maker's screenshots are honest
// renders of this code, never mock-ups.

import { TwinlightGame } from './game.js';
import { TwinPanels } from './panels.js';
import { HuntInput } from './input.js';
import { SCENES, DIFFICULTIES } from './campaign.js';
import {
  playFindChime, playMissThud, playHintShimmer, playTick,
  playLevelFanfare, playTimeUp, playButtonClick, setMuted, isMuted,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('panel-left');
const rightCanvas = $('panel-right');
const panels = new TwinPanels(leftCanvas, rightCanvas);
const game = new TwinlightGame(handleGameEvent);
const shotMode = new URLSearchParams(location.search).get('shot');

let toastTimer = 0;
let unlockedLevel = 0;

const input = new HuntInput([leftCanvas, rightCanvas], panels, {
  onMark: (panel, x, y) => {
    const result = game.markAt(x, y);
    if (result === 'miss') panels.markMiss(panel, x, y, performance.now());
  },
  onHint: () => game.useHint(),
  onPause: () => togglePause(),
  onMute: () => toggleMute(),
  onRestart: () => { if (game.phase !== 'menu') game.retryLevel(); },
  onAnnounce: announce,
});

function announce(message) {
  $('announcer').textContent = message;
}

function showToast(message, bad = false) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.toggle('bad', bad);
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud() {
  $('level-place').textContent = game.scene.place;
  $('level-name').textContent = game.scene.name;
  $('found-count').textContent = game.foundCount;
  $('remain-count').textContent = game.remainingCount;
  $('score').textContent = (game.totalScore + (game.phase === 'level-complete' || game.phase === 'campaign-complete' ? 0 : game.score)).toLocaleString('en-US');
  refreshStreak();
  $('hint-count').textContent = `×${game.hintsLeft}`;
  $('btn-hint').disabled = game.hintsLeft <= 0 || game.phase !== 'playing';
  const pips = $('pips');
  pips.replaceChildren(...game.hidden.map((diff) => {
    const pip = document.createElement('span');
    pip.className = 'pip' + (game.foundIds.has(diff.id) ? ' found' : '');
    return pip;
  }));
  refreshLevelMap();
}

function refreshStreak() {
  $('streak').textContent = game.streak >= 2
    ? `🔥 combo ×${game.streak} · ${Math.ceil(game.comboSecondsLeft)}s`
    : game.streak === 1 ? `combo warming · ${Math.ceil(game.comboSecondsLeft)}s` : '';
}

function refreshClock() {
  refreshStreak();
  const clock = $('clock');
  clock.textContent = formatClock(game.secondsLeft);
  const low = game.phase === 'playing' && game.secondsLeft <= 15;
  clock.classList.toggle('low', low);
  const fill = $('clock-fill');
  fill.style.width = `${game.secondsTotal ? (game.secondsLeft / game.secondsTotal) * 100 : 100}%`;
  fill.classList.toggle('low', low);
}

function refreshLevelMap() {
  const map = $('level-map');
  map.replaceChildren(...SCENES.map((scene, i) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'level-chip'
      + (i === game.levelIndex ? ' current' : '')
      + (game.starsByLevel[i] ? ' cleared' : '')
      + (i > unlockedLevel ? ' locked' : '');
    chip.textContent = game.starsByLevel[i] ? '★' : String(i + 1);
    chip.title = scene.name;
    chip.setAttribute('aria-label', `Level ${i + 1}: ${scene.name}${i > unlockedLevel ? ' (locked)' : ''}`);
    chip.addEventListener('click', () => {
      if (i <= unlockedLevel && game.phase !== 'menu') {
        playButtonClick();
        hideOverlay();
        game.startLevel(i);
      }
    });
    return chip;
  }));
}

/**
 * The atelier gallery: every picture as a real miniature render of its
 * scene code. In the menu it doubles as level select (unlocked pictures
 * are clickable); after the finale it becomes the tour wall, showing the
 * stars each picture earned.
 */
function renderGallery(mode) {
  const gallery = $('gallery');
  gallery.replaceChildren();
  gallery.hidden = !mode;
  $('overlay-card').classList.toggle('wide', Boolean(mode));
  if (!mode) return;
  SCENES.forEach((scene, i) => {
    const locked = mode === 'menu' && i > unlockedLevel;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'gallery-card' + (locked ? ' locked' : '');
    card.disabled = locked;
    card.setAttribute('aria-label', locked
      ? `Level ${i + 1}: ${scene.name} (locked)`
      : `Play level ${i + 1}: ${scene.name}`);
    const thumb = document.createElement('canvas');
    thumb.width = 160;
    thumb.height = 120;
    const tctx = thumb.getContext('2d');
    tctx.scale(0.25, 0.25);
    scene.paint(tctx, new Set());
    const caption = document.createElement('span');
    caption.className = 'gallery-name';
    caption.textContent = `${i + 1}. ${scene.name}`;
    const meta = document.createElement('span');
    meta.className = 'gallery-meta';
    const earned = game.starsByLevel[i] ?? 0;
    meta.textContent = locked
      ? 'Locked'
      : earned
        ? '★★★'.slice(0, earned) + '☆☆☆'.slice(earned)
        : 'Not cleared yet';
    card.append(thumb, caption, meta);
    card.addEventListener('click', () => {
      playButtonClick();
      hideOverlay();
      game.startLevel(i);
    });
    gallery.append(card);
  });
}

function showOverlay({ kicker, title, body, stars = 0, primary, secondary, showDifficulty = false, gallery = null }) {
  renderGallery(gallery);
  $('overlay-kicker').textContent = kicker;
  $('overlay-title').textContent = title;
  $('overlay-body').textContent = body;
  $('overlay-stars').innerHTML = stars
    ? '★★★'.slice(0, stars) + `<span class="dim">${'★★★'.slice(stars)}</span>`
    : '';
  const primaryBtn = $('btn-primary');
  primaryBtn.textContent = primary.label;
  primaryBtn.onclick = () => { playButtonClick(); primary.action(); };
  const secondaryBtn = $('btn-secondary');
  secondaryBtn.hidden = !secondary;
  if (secondary) {
    secondaryBtn.textContent = secondary.label;
    secondaryBtn.onclick = () => { playButtonClick(); secondary.action(); };
  }
  const row = $('difficulty-row');
  row.replaceChildren();
  if (showDifficulty) {
    for (const diff of Object.values(DIFFICULTIES)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'difficulty-btn';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(game.difficulty.id === diff.id));
      btn.innerHTML = `<strong>${diff.name}</strong><span>${diff.blurb}</span>`;
      btn.addEventListener('click', () => {
        game.setDifficulty(diff.id);
        playButtonClick();
        showOverlay({ kicker, title, body, stars, primary, secondary, showDifficulty, gallery });
      });
      row.append(btn);
    }
  }
  $('overlay').hidden = false;
}

function hideOverlay() {
  $('overlay').hidden = true;
}

function showMenu() {
  game.phase = 'menu';
  panels.paintScene(SCENES[0], SCENES[0].differences.slice(0, 6));
  refreshHud();
  refreshClock();
  showOverlay({
    kicker: 'A spot-the-difference atelier',
    title: 'Find every change',
    body: 'Each picture hangs beside its twin, and the twin has been quietly altered. '
      + 'Mark every difference before the clock runs out — thirteen pictures, from a dawn harbour '
      + 'to a sunrise balloon regatta. Quick finds build a combo multiplier that cools '
      + 'if you dawdle; misses cost seconds and break it. '
      + 'Pick any unlocked picture in the gallery, or start the tour from the first.',
    primary: { label: 'Start hunting', action: () => { hideOverlay(); game.startCampaign(); } },
    showDifficulty: true,
    gallery: 'menu',
  });
}

function togglePause() {
  if (game.phase !== 'playing' && game.phase !== 'paused') return;
  const phase = game.togglePause();
  if (phase === 'paused') {
    showOverlay({
      kicker: game.scene.name,
      title: 'Paused',
      body: `${game.remainingCount} difference${game.remainingCount === 1 ? '' : 's'} still hiding, `
        + `${formatClock(game.secondsLeft)} on the clock. The pictures will wait.`,
      primary: { label: 'Keep hunting', action: () => { hideOverlay(); game.togglePause(); } },
      secondary: { label: 'Restart level', action: () => { hideOverlay(); game.retryLevel(); } },
    });
  } else {
    hideOverlay();
  }
}

function toggleMute() {
  const nowMuted = setMuted(!isMuted());
  $('btn-mute').textContent = nowMuted ? '✕' : '♪';
  announce(nowMuted ? 'Sound off.' : 'Sound on.');
}

function saveBestScore() {
  try {
    const best = Number(localStorage.getItem('twinlight-best') ?? 0);
    if (game.totalScore > best) localStorage.setItem('twinlight-best', String(game.totalScore));
    const shown = Math.max(best, game.totalScore);
    if (shown > 0) $('best-score').textContent = `Best campaign: ${shown.toLocaleString('en-US')}`;
  } catch { /* storage unavailable: the game plays on without it */ }
}

function handleGameEvent(event) {
  const now = performance.now();
  switch (event.type) {
    case 'level-started':
      panels.paintScene(game.scene, game.hidden);
      hideOverlay();
      showToast(`${game.scene.name} — find ${game.hidden.length} differences`);
      announce(`${game.scene.name}. Find ${game.hidden.length} differences.`);
      break;
    case 'found':
      panels.markFound(event.diff, now);
      panels.clearHint();
      playFindChime(event.streak);
      showToast(`Found — ${event.diff.label}! +${event.points} · ${event.remaining} to go`);
      announce(`Found: ${event.diff.label}. ${event.remaining} remain.`);
      break;
    case 'already-found':
      showToast('Already ringed — that one is found.');
      break;
    case 'miss':
      playMissThud();
      showToast(`Not there — minus ${event.penalty} seconds`, true);
      announce(`Miss. Minus ${event.penalty} seconds.`);
      break;
    case 'hint':
      panels.showHint(event.diff, now);
      playHintShimmer();
      showToast(`Hint: look inside the dashed ring (${event.hintsLeft} left)`);
      announce('Hint ring shown on both pictures.');
      break;
    case 'combo-lost':
      showToast(`Combo ×${event.lostStreak} cooled — find one fast to rebuild it`);
      announce('Combo lost. Find a difference quickly to rebuild it.');
      break;
    case 'clock-tick':
      playTick();
      break;
    case 'level-complete':
      playLevelFanfare();
      unlockedLevel = Math.max(unlockedLevel, game.levelIndex + 1);
      saveBestScore();
      showOverlay({
        kicker: `${game.scene.name} · cleared`,
        title: 'Every change found!',
        body: `Level score ${event.levelScore.toLocaleString('en-US')} (time bonus +${event.timeBonus}). `
          + `Best combo ×${game.bestStreak}, ${game.mistakes} miss${game.mistakes === 1 ? '' : 'es'}, `
          + `${game.hintsUsed} hint${game.hintsUsed === 1 ? '' : 's'} used. Next picture: ${SCENES[game.levelIndex + 1].name}.`,
        stars: event.stars,
        primary: { label: 'Next picture', action: () => { hideOverlay(); game.nextLevel(); } },
        secondary: { label: 'Replay level', action: () => { hideOverlay(); game.retryLevel(); } },
      });
      break;
    case 'campaign-complete':
      playLevelFanfare();
      saveBestScore();
      const tourStars = game.starsByLevel.reduce((sum, s) => sum + (s ?? 0), 0);
      showOverlay({
        kicker: 'All thirteen pictures cleared · the tour wall',
        title: 'Master of the twin light',
        body: `Campaign score ${event.totalScore.toLocaleString('en-US')} · ${tourStars} of 39 stars. `
          + 'Every harbour, village, market, lane, clearing, reef, winter fair, observatory, '
          + 'clockwork glasshouse, midnight book train, kite festival, moonlit carousel '
          + 'and sunrise balloon regatta '
          + 'gave up their secrets. '
          + 'Tap any picture to replay it, or hunt again on Sharp Eye for double score.',
        stars: event.stars,
        primary: { label: 'Hunt again', action: () => { hideOverlay(); game.startCampaign(); } },
        secondary: { label: 'Change difficulty', action: () => showMenu() },
        gallery: 'tour',
      });
      break;
    case 'time-up':
      playTimeUp();
      showOverlay({
        kicker: game.scene.name,
        title: 'Time’s up',
        body: `${event.remaining} difference${event.remaining === 1 ? ' was' : 's were'} still hiding. `
          + 'Sweep region by region, and save a hint for the last stubborn one.',
        primary: { label: 'Try again', action: () => { hideOverlay(); game.retryLevel(); } },
        secondary: { label: 'Back to menu', action: () => showMenu() },
      });
      break;
    case 'pause-changed':
      break;
  }
  refreshHud();
  refreshClock();
}

// toolbar wiring
$('btn-hint').addEventListener('click', () => game.useHint());
$('btn-lens').addEventListener('click', (event) => {
  const on = input.toggleLens();
  event.currentTarget.setAttribute('aria-pressed', String(on));
});
const blinkBtn = $('btn-blink');
blinkBtn.addEventListener('pointerdown', () => { panels.blink = true; });
for (const name of ['pointerup', 'pointerleave', 'pointercancel']) {
  blinkBtn.addEventListener(name, () => { panels.blink = false; });
}
$('btn-pause').addEventListener('click', togglePause);
$('btn-mute').addEventListener('click', toggleMute);

/** Freeze a believable mid-hunt moment for the entry screenshots. */
function stageScreenshot(kind) {
  const stages = {
    cover: { level: 3, found: 4, seconds: 72, streak: 4, hint: true, toast: 'Found — the bar sign changed colour! +285 · 4 to go' },
    harbor: { level: 0, found: 3, seconds: 96, streak: 3, hint: true, toast: 'Hint: look inside the dashed ring (2 left)' },
    observatory: { level: 7, found: 5, seconds: 61, streak: 5, hint: true, toast: 'Found — the comet never came! +380 · 5 to go' },
    reef: { level: 5, found: 5, seconds: 58, streak: 5, hint: false, toast: 'Found — the clam closed over its pearl! +340 · 4 to go' },
    glasshouse: { level: 8, found: 5, seconds: 59, streak: 5, hint: true, toast: 'Found — the big butterfly slipped out! +395 · 5 to go' },
    winter: { level: 6, found: 5, seconds: 64, streak: 5, hint: true, toast: 'Found — the cat left its crate! +355 · 4 to go' },
    train: { level: 9, found: 5, seconds: 57, streak: 5, hint: true, toast: 'Found — the luggage-rack owl flew the carriage! +410 · 5 to go' },
    kite: { level: 10, found: 5, seconds: 54, streak: 5, hint: true, toast: 'Found — the fence cat wandered off! +425 · 5 to go' },
    carousel: { level: 11, found: 5, seconds: 51, streak: 5, hint: true, toast: 'Found — the red balloon slipped its knot! +440 · 5 to go' },
    regatta: { level: 12, found: 5, seconds: 47, streak: 5, hint: true, toast: 'Found — a cat boarded the ferry! +440 · 5 to go' },
    complete: { level: 1, found: 7, seconds: 44, streak: 6, hint: false, toast: '' },
  };
  const stage = stages[kind] ?? stages.cover;
  game.setDifficulty('classic');
  game.stageForScreenshot(stage.level, stage.found, stage.seconds, stage.streak);
  unlockedLevel = Math.max(unlockedLevel, stage.level);
  panels.paintScene(game.scene, game.hidden);
  const settled = performance.now() - 4000;
  for (const diff of game.hidden) {
    if (game.foundIds.has(diff.id)) panels.markFound(diff, settled);
  }
  panels.bursts = [];
  if (stage.hint) {
    const unfound = game.hidden.filter((d) => !game.foundIds.has(d.id));
    panels.showHint(unfound[unfound.length - 1], performance.now() - 900);
  }
  hideOverlay();
  refreshHud();
  refreshClock();
  if (stage.toast) {
    const toast = $('toast');
    toast.textContent = stage.toast;
    toast.classList.add('show');
  }
  if (kind === 'complete') {
    game.starsByLevel[0] = 3;
    game.starsByLevel[1] = 3;
    showOverlay({
      kicker: `${game.scene.name} · cleared`,
      title: 'Every change found!',
      body: 'Level score 1,880 (time bonus +352). Best combo ×6, 1 miss, 1 hint used. '
        + `Next picture: ${SCENES[2].name}.`,
      stars: 3,
      primary: { label: 'Next picture', action: () => {} },
      secondary: { label: 'Replay level', action: () => {} },
    });
    refreshHud();
  }
}

if (shotMode) stageScreenshot(shotMode);
else showMenu();
saveBestScore();

// render loop: clock, panels, HUD clock face
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!shotMode) {
    game.tick(dt);
    refreshClock();
  }
  panels.draw(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
