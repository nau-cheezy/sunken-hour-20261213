# Sunken Hour

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/nau-cheezy/sunken-hour-20261213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/nau-cheezy/sunken-hour-20261213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Survey Lantern Fen during the last 90 seconds of daylight and land
460 points' worth of fish. A warm, illustrated wetland above the
waterline; a cool, translucent cross-section below it. The angler
frames the left bank, the pond fills the center, and the species
ledger anchors the right edge.

A single self-contained `game/index.html` (canvas 2D, inline CSS/JS,
no network requests, works offline). Open it in a desktop browser, or
serve the folder with any static file server. It also plays at 390px
wide, with the ledger stacked below the pond.

## How to play

- **Aim:** move the pointer or use the arrow keys to adjust the cast.
  The surface ring marks the landing point.
- **Cast:** hold Cast or Space to charge, then release. The lure
  sinks and drifts with the seeded wind.
- **Strike:** a nibble gives advance warning. Tap when **HOOK NOW**
  appears to set the hook; tapping early spooks the fish.
- **Reel:** pulse Reel or Space to keep tension in the green.
  Sustained excess tension snaps the line, and prolonged slack lets
  the fish escape.
- **Land:** safe reeling drains stamina and brings the fish to the
  surface. Species and size determine points.
- **Progression:** fish get faster and warier as light fades, bite
  windows shrink, and drift strengthens.
- **Ledger:** each species has an illustrated entry with its base
  value. Landed catches fill in counts and update the best catch.
- **Results:** the round ends with species totals, best catch, and
  hook accuracy (successful hooks divided by casts).
- **Keys:** `P` / `Esc` pause, `X` lift the lure. Synthesized plips,
  strike cues, and a landing chord begin after interaction; the note
  button toggles sound.

## The pond guide

| Species | Base points | Notes |
| --- | ---: | --- |
| Wickfin | 65 | shallow, forgiving bite window |
| Ribbon Dace | 85 | quick, mid-water |
| Blush Bream | 105 | deep and slow |
| Inkwell Perch | 135 | deepest of the standard five |
| Copper Pike | 160 | fastest, shortest window |
| Halo Sturgeon | 285 | the trophy |
| Old Boot | 5 | junk, as always |

## URL parameters

- `?seed=7` — start screen and a fresh, deterministic 90-second round
  (same seed, same fish, wind, and scenery).
- `?seed=7&state=play` — mid-round: 0:54 left, two catches, 130
  points, lure sinking with line and splash ring visible.
- `?seed=7&state=hooked` — a Copper Pike on the line, rod bent,
  tension meter active.
- `?seed=7&state=catch` — a Blush Bream breaking the surface for
  +111 points, third catch entered in the ledger.
- `?seed=7&state=win` — completed survey: 714 points, five catches,
  hook accuracy, trophy best catch.
- `?seed=7&state=lose` — time-expired result with the same breakdown
  and a restart button.

Screenshot states hold their opening frame until gameplay input, so
captures are reproducible.

## Packaging

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` into the output directory and writes `dossier.json`
using the vendored library in `vendor/`. Local check:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice produces byte-identical output. Screenshots live in
`screenshots/`; the first by name is the cover.

## License

MIT — see `LICENSE`.
