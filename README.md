# Sunken Hour

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/nau-cheezy/sunken-hour-20261213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/nau-cheezy/sunken-hour-20261213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Ninety seconds of sinking light. One dock, one pond, and a ledger that
wants every species in it: cast into the dusk, read the bite, and land
1,200 points of fish before the sun goes under.

A single self-contained `game/index.html` (canvas 2D, inline CSS/JS, no
network requests, works offline). Open it in a desktop browser, or serve
the folder with any static file server. It also plays at 390px wide.

## How to play

- **Cast:** hold Space (or press and hold) to charge the cast, release to
  throw. Arrow keys / W / S adjust the rod angle; the dotted arc previews
  the flight. Wind pushes the bobber while it floats.
- **Hook:** fish drift toward the lure. When the red bobber dips and the
  big **!** pops, tap Space / click inside the bite window — rarer fish
  give you less time. Tapping early spooks the pond.
- **Reel:** hold to reel the fish in, but tension climbs while you hold
  and surges as the fish fights. Ease off before the meter hits the red
  or the line snaps; let it run too far and it shakes free.
- **Score:** seven ledger entries, from the 40-point Glass Minnow to the
  700-point Sunken Crownfish — and one Old Boot worth 5. Bigger specimens
  score more. The sky darkens as the 90 seconds run out.
- **Keys:** `P` pause, `R` restart, `M` mute. Sound is generated with
  WebAudio and stays silent until your first input.

## URL parameters

- `?seed=7` — deterministic pond (same seed, same fish and wind).
- `?seed=7&state=play` — mid-run: bobber out, three fish already landed.
- `?seed=7&state=hooked` — a Lantern Koi on the line, tension climbing.
- `?seed=7&state=catch` — the landed-catch card.
- `?seed=7&state=win` — dusk over, target landed, full stats.

Screenshot presets freeze the clock until your first input, so captures
are reproducible.

## Packaging

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` into the output directory and writes `dossier.json` using
the vendored library in `vendor/`. Local check:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice produces byte-identical output. Screenshots live in
`screenshots/`; the first by name is the cover.

## License

MIT — see `LICENSE`.

## The pond ledger

| Species | Points | Where it lurks |
| --- | ---: | --- |
| Glass Minnow | 40 | just under the surface, quick and careless |
| Ember Perch | 90 | mid-water, striped and bold |
| Moon Carp | 160 | deep, slow, whiskered |
| Ribbon Eel | 220 | near the weeds, fast and wary |
| Lantern Koi | 340 | mid-depth, spotted, shy |
| Sunken Crownfish | 700 | the trophy, deepest water, shortest bite window |
| Old Boot | 5 | the pond floor, as always |
