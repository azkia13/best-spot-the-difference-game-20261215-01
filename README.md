# Harbour of Two Dawns — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/azkia13/best-spot-the-difference-game-20261215-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/azkia13/best-spot-the-difference-game-20261215-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game in three hand-drawn-by-code scenes. Each level
shows two near-identical pictures side by side; the right-hand twin hides
10–12 differences — a shrunken sun, a missing harbour cat, a reworded sign,
a moon with a bite taken out. Click either picture where the twins disagree
and a pulsing ring marks the find on **both** panels, while the counter
tracks how many remain.
## Levels

1. **Dawn Harbour** — 12 differences among lighthouse stripes, sails,
   gulls, bunting and one wandering cat.
2. **Night Market** — 11 differences under lantern strings: awnings,
   balloons, a soup pot, oranges that became apples.
3. **City Park** — 11 differences around a fountain, kite, clock tower,
   picnic blanket and a pond duck.

## How to play

- **Click** either panel on a difference: +120 points, ring on both panels,
  a soft chime that rises as you find more.
- **Wrong click**: the panel shakes, a red ✘ flashes, −25 points.
- **Hint** button or **H**: 3 per level, −40 points, circles a rough
  neighbourhood (never the exact spot) on both panels.
- **R** restarts the level; **1 / 2 / 3** jump between levels; **N**
  advances from the summary card.
- Finish a level for a 1–3 star summary (time, mistakes, hints, time
  bonus); finish all three for the total score out of 34 differences.

Everything is procedural canvas art plus synthesized WebAudio — no images,
fonts, libraries or network requests. The first screen is level 1, live.

## Run it

```sh
node serve.ts          # serves game/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes the dossier
```

Layout: `game/index.html` with `game/src/` split by job — `levels.js`
(scene + difference data), `scenes.js` (the three painters), `main.js`
(state, input, markers, HUD, hints, summaries), `audio.js` (chimes).
`main.ts` hands `game/` and `screenshots/` in via the kit's
`vendor/makefun-game.ts`. MIT licensed; see `LICENSE`.
