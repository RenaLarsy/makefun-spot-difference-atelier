// game.js — the rules of Twinlight Atelier, kept apart from drawing.
// A level hides N differences between two panels; the player marks them
// before the clock runs out. Finds build a streak multiplier that cools
// if you dawdle (the combo window), misses cost seconds and break it,
// hints ring one unfound difference. The class emits events and
// the shell (main.js) turns them into sound, markers and HUD updates.

import { SCENES, LEVEL_PLAN, DIFFICULTIES, chooseDifferences, starsForLevel } from './campaign.js';

export class TwinlightGame {
  constructor(onEvent) {
    this.onEvent = onEvent;
    this.difficulty = DIFFICULTIES.classic;
    this.levelIndex = 0;
    this.totalScore = 0;
    this.starsByLevel = [];
    this.phase = 'menu'; // menu | playing | paused | level-complete | time-up | campaign-complete
    this.resetLevelFields();
  }

  resetLevelFields() {
    this.scene = SCENES[this.levelIndex];
    this.hidden = [];
    this.foundIds = new Set();
    this.score = 0;
    this.streak = 0;
    this.comboSecondsLeft = 0; // time before the streak cools to zero
    this.bestStreak = 0;
    this.mistakes = 0;
    this.hintsLeft = this.difficulty.hints;
    this.hintsUsed = 0;
    this.secondsLeft = 0;
    this.secondsTotal = 0;
    this.hintTargetId = null;
    this.lastTickSecond = -1;
  }

  setDifficulty(id) {
    this.difficulty = DIFFICULTIES[id] ?? DIFFICULTIES.classic;
  }

  startCampaign() {
    this.levelIndex = 0;
    this.totalScore = 0;
    this.starsByLevel = [];
    this.startLevel(0);
  }

  startLevel(levelIndex) {
    this.levelIndex = levelIndex;
    this.resetLevelFields();
    const plan = LEVEL_PLAN[levelIndex];
    this.hidden = chooseDifferences(this.scene, plan.differences, levelIndex);
    this.secondsTotal = Math.round(plan.seconds * this.difficulty.timeScale);
    this.secondsLeft = this.secondsTotal;
    this.phase = 'playing';
    this.onEvent({ type: 'level-started', levelIndex, scene: this.scene });
  }

  get foundCount() {
    return this.foundIds.size;
  }

  get remainingCount() {
    return this.hidden.length - this.foundIds.size;
  }

  /** Advance the clock; called once per animation frame while playing. */
  tick(dtSeconds) {
    if (this.phase !== 'playing') return;
    // the combo cools: dawdle past the window and the streak resets,
    // so a hot hand is worth more than a slow perfect sweep
    if (this.streak > 0 && this.comboSecondsLeft > 0) {
      this.comboSecondsLeft = Math.max(0, this.comboSecondsLeft - dtSeconds);
      if (this.comboSecondsLeft <= 0) {
        const lost = this.streak;
        this.streak = 0;
        if (lost >= 2) this.onEvent({ type: 'combo-lost', lostStreak: lost });
      }
    }
    this.secondsLeft = Math.max(0, this.secondsLeft - dtSeconds);
    const whole = Math.ceil(this.secondsLeft);
    if (whole !== this.lastTickSecond) {
      this.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) this.onEvent({ type: 'clock-tick', secondsLeft: whole });
    }
    if (this.secondsLeft <= 0) {
      this.phase = 'time-up';
      this.onEvent({ type: 'time-up', remaining: this.remainingCount });
    }
  }

  /**
   * Mark a point (scene coordinates) on either panel.
   * Returns 'found' | 'already' | 'miss' | 'ignored'.
   */
  markAt(x, y) {
    if (this.phase !== 'playing') return 'ignored';
    let nearest = null;
    let nearestDist = Infinity;
    for (const diff of this.hidden) {
      const dist = Math.hypot(diff.x - x, diff.y - y);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = diff;
      }
    }
    const reach = Math.max(nearest.r, 30);
    if (nearest && nearestDist <= reach) {
      if (this.foundIds.has(nearest.id)) {
        this.onEvent({ type: 'already-found', diff: nearest });
        return 'already';
      }
      this.foundIds.add(nearest.id);
      this.streak++;
      this.comboSecondsLeft = this.difficulty.comboWindowSeconds;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      if (this.hintTargetId === nearest.id) this.hintTargetId = null;
      const timeBonus = Math.round(this.secondsLeft * 0.6);
      const points = Math.round((100 + timeBonus + (this.streak - 1) * 35) * this.difficulty.scoreScale);
      this.score += points;
      this.onEvent({
        type: 'found', diff: nearest, points, streak: this.streak,
        remaining: this.remainingCount,
      });
      if (this.remainingCount === 0) this.completeLevel();
      return 'found';
    }
    this.streak = 0;
    this.comboSecondsLeft = 0;
    this.mistakes++;
    this.secondsLeft = Math.max(0, this.secondsLeft - this.difficulty.missPenaltySeconds);
    this.onEvent({
      type: 'miss', x, y, mistakes: this.mistakes,
      penalty: this.difficulty.missPenaltySeconds,
    });
    if (this.secondsLeft <= 0) {
      this.phase = 'time-up';
      this.onEvent({ type: 'time-up', remaining: this.remainingCount });
    }
    return 'miss';
  }

  /** Spend a hint: ring the unfound difference nearest the picture centre. */
  useHint() {
    if (this.phase !== 'playing' || this.hintsLeft <= 0) return null;
    const unfound = this.hidden.filter((d) => !this.foundIds.has(d.id));
    if (unfound.length === 0) return null;
    const target = unfound[Math.floor(unfound.length / 2)];
    this.hintsLeft--;
    this.hintsUsed++;
    this.hintTargetId = target.id;
    this.score = Math.max(0, this.score - 40);
    this.onEvent({ type: 'hint', diff: target, hintsLeft: this.hintsLeft });
    return target;
  }

  completeLevel() {
    const timeBonus = Math.round(this.secondsLeft * 8 * this.difficulty.scoreScale);
    this.score += timeBonus;
    this.totalScore += this.score;
    const stars = starsForLevel({
      secondsLeft: this.secondsLeft,
      secondsTotal: this.secondsTotal,
      mistakes: this.mistakes,
      hintsUsed: this.hintsUsed,
    });
    this.starsByLevel[this.levelIndex] = Math.max(stars, this.starsByLevel[this.levelIndex] ?? 0);
    const isFinal = this.levelIndex >= SCENES.length - 1;
    this.phase = isFinal ? 'campaign-complete' : 'level-complete';
    this.onEvent({
      type: isFinal ? 'campaign-complete' : 'level-complete',
      stars, timeBonus, levelScore: this.score, totalScore: this.totalScore,
    });
  }

  nextLevel() {
    if (this.levelIndex < SCENES.length - 1) this.startLevel(this.levelIndex + 1);
  }

  retryLevel() {
    this.startLevel(this.levelIndex);
  }

  togglePause() {
    if (this.phase === 'playing') this.phase = 'paused';
    else if (this.phase === 'paused') this.phase = 'playing';
    this.onEvent({ type: 'pause-changed', phase: this.phase });
    return this.phase;
  }

  /** Deterministic mid-level state for screenshots: some found, some to go. */
  stageForScreenshot(levelIndex, foundCount, secondsLeft, streak) {
    this.levelIndex = levelIndex;
    this.resetLevelFields();
    const plan = LEVEL_PLAN[levelIndex];
    this.hidden = chooseDifferences(this.scene, plan.differences, levelIndex);
    this.secondsTotal = plan.seconds;
    this.secondsLeft = secondsLeft;
    this.streak = streak;
    this.comboSecondsLeft = 9;
    this.bestStreak = streak;
    this.score = 1240 + levelIndex * 640;
    this.totalScore = levelIndex * 900; // earlier pictures already banked
    this.hintsLeft = this.difficulty.hints - 1;
    this.hintsUsed = 1;
    this.mistakes = 1;
    for (let i = 0; i < Math.min(foundCount, this.hidden.length); i++) {
      this.foundIds.add(this.hidden[i].id);
    }
    this.phase = 'playing';
  }
}
