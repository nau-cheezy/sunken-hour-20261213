# Sunken Hour

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/nau-cheezy/sunken-hour-20261213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/nau-cheezy/sunken-hour-20261213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

An entry for the [make.fun](https://make.fun) fishing-game bounty.
Lantern Fen at dusk: ninety seconds of usable light, an open ledger,
and a survey that only counts if you land 460 points of fish. Above
the surface the wetland is warm and illustrated; below it the pond is
a cool cross-section where every fish can be seen deciding.

## Play it

Open `game/index.html` in a desktop browser, or serve this folder
with any static file server. The game is one self-contained page —
canvas 2D with inline style and script, no network requests, fully
offline, and happy running from `file://`. At phone width (390px)
the species ledger stacks beneath the pond instead of squeezing it.

## The ninety seconds

Every cast runs the same small ritual, and the skill is rhythm:

- **Aim** with the pointer or the arrow keys. The ring on the surface
  is where your lure will land, and depth decides who can notice it.
- **Cast** by holding the Cast button or Space to charge, then
  letting go. The lure sinks and drifts with the seeded wind.
- **Strike** when the warning turns into the HOOK NOW prompt. Tap
  early and you spook the fish; tap late and it leaves with the bait.
- **Reel** in pulses — Reel button or Space — keeping the tension
  needle in the green. Hold too hard for too long and the line snaps;
  leave slack and the fish shakes free.
- **Land** the fish by draining its stamina, and the catch is entered
  in the ledger with its species, size and points.

As the light fades the fen gets less forgiving: fish move faster,
bite windows shrink, and the drift strengthens, so the last casts
are the tense ones. The round closes with species totals, your best
catch, and hook accuracy — successful hooks over casts made.

Useful keys: `P` or `Esc` pauses, `X` lifts the lure back out. Small
synthesized sounds — plips, a strike cue, a landing chord — start
after your first interaction, and the note button silences them.

## Who lives in the fen

| Species | Base points | Temperament |
| --- | ---: | --- |
| Wickfin | 65 | shallow water, generous bite window |
| Ribbon Dace | 85 | quick and mid-water |
| Blush Bream | 105 | deep, slow, steady |
| Inkwell Perch | 135 | the deepest of the standard five |
| Copper Pike | 160 | fastest fish, shortest window |
| Halo Sturgeon | 285 | the trophy; a third of the target alone |
| Old Boot | 5 | junk, as always |

A winning survey usually means four or five honest catches, or three
catches plus the sturgeon. Bank-hugging small fry will not reach 460,
so the numbers quietly push you toward deeper, riskier water while
the clock drains — that push is the game.

## Deterministic scenes

A seed deals the same fish, wind and scenery every time, and a state
parameter freezes a named moment until your first input:

- `game/index.html?seed=7` — a fresh, reproducible ninety seconds.
- `game/index.html?seed=7&state=play` — mid-round, lure sinking,
  0:54 left, two catches and 130 points on the ledger.
- `game/index.html?seed=7&state=hooked` — a Copper Pike on the line,
  rod bent, tension meter live.
- `game/index.html?seed=7&state=catch` — a Blush Bream breaking the
  surface for +111, third entry in the ledger.
- `game/index.html?seed=7&state=win` — survey complete: 714 points,
  five catches, the sturgeon as best catch.
- `game/index.html?seed=7&state=lose` — time expired, same breakdown,
  restart offered.

The four screenshots in `screenshots/` are 1280×480 captures of these
frozen scenes; the first by name is the cover.

## Repository layout

- `game/index.html` — the complete game, self-contained.
- `screenshots/` — the seeded captures described above.
- `main.ts` — the entry packager, Node 22 standard library only.
- `vendor/makefun-game.ts` — vendored dossier builder, unchanged.
- `DESIGN.md` — design notes behind the balance numbers.
- `LICENSE` — MIT.

## Packaging the entry

The packager copies `game/` and `screenshots/` into an output folder
and writes `dossier.json` there for the judges:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs over the same commit produce byte-identical output. That
check, a full simulated cast-to-catch round on `file://` with an
empty console, and a 390px layout pass are how this entry was
verified before submission. No score ever leaves the page, and the
only thing the game remembers between visits is nothing at all.
