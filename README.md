# makefun-spot-difference-atelier

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/RenaLarsy/makefun-spot-difference-atelier/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/RenaLarsy/makefun-spot-difference-atelier/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twinlight Atelier** — a spot-the-difference hunt across seven hand-painted
pictures: a dawn harbour, an alpine village, an oasis market, a rainy neon
lane, an autumn cabin clearing, a sunken reef and a winter night market
finale under falling snow. Every scene is drawn from code on canvas (no
image files, no network), and its twin hides 6–9 quiet changes: colour
swaps, missing objects, a flipped crescent moon, a cat that left its crate,
a snowman who swapped his scarf.

- Click either panel to mark a difference; gold rings and sparkle bursts
  confirm a find on both pictures, misses cost seconds and break your streak.
- Streak multiplier, countdown clock with low-time pulse, progress pips,
  three difficulties (Cozy / Classic / Sharp Eye), star ratings per level.
- A picture gallery in the menu — every scene as a live miniature render —
  doubles as level select for unlocked pictures, and becomes the tour wall
  (stars per picture, tap to replay) when the campaign is cleared.
- Tools: limited hints that ring one hiding difference, a 2.2× magnifier
  lens, and hold-to-blink comparison that flickers the twin over the original.
- Keyboard hunting (arrows/WASD + Enter, Tab switches panel, H hint, hold B
  blink, L lens, P pause, M mute), screen-reader announcements, reduced-motion
  support, and fully synthesised WebAudio sound — no audio files either.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser. To produce the
make.fun hand-in (copies `game/` + `screenshots/` and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Source layout: `game/src/scenes/` paints one picture per file,
`game/src/game.js` holds the rules, `panels.js` draws rings/particles/lens,
`input.js` handles mouse/touch/keyboard, `audio.js` synthesises every sound,
`campaign.js` sets level plans and difficulties, `main.js` wires the shell.

---

<sub>Entered on [make.fun](https://make.fun/?ref=b8gkzp92&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
