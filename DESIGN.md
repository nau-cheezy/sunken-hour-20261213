# Sunken Hour — design notes

These notes record why the numbers in the game are the numbers they
are, so a reader can tell deliberate balance from accident.

## The one-sentence pitch

Ninety seconds, one pond, a ledger that needs 460 points: a fishing
game short enough to replay immediately and structured enough that
each replay teaches something.

## Why ninety seconds

A round has to hold four to six complete cast cycles. One honest
cycle — aim, cast, wait, strike, fight, land, read the ledger —
takes roughly fifteen seconds when it goes well and twenty when it
does not. Ninety seconds therefore buys about five chances, which is
enough for a plan (bank fish first, deep water late) and few enough
that one snapped line still hurts. Longer rounds would let players
brute-force the target with small fish; shorter ones would make the
sturgeon mandatory instead of exciting.

## Why 460 points

The species ladder is 65 / 85 / 105 / 135 / 160, with the trophy at
285 and junk at 5. Against that ladder, 460 sits at a deliberate
crossroads:

- Five mid-water fish (around 85–105 each) clear it with room.
- Four good fish clear it only if at least one is deep water.
- Three fish clear it only with the sturgeon among them.
- No combination of the two shallowest species reaches it in the
  casts available, so hiding by the bank is a losing strategy.

That shape matters more than the exact figure. The target should be
reachable by steady play, comfortable with one moment of luck, and
unreachable by timid play — 460 is where those three lines cross for
this ladder. Size variation on each catch nudges individual scores
around their base values, so two identical species lists rarely
produce identical totals.

## The cast as a rhythm, not a reflex test

Each phase asks for a different kind of attention. Aiming is spatial.
Waiting is patience, with the nibble as a telegraphed warning rather
than a jump scare. The strike is the one true reflex moment, and it
is kept fair by that warning. The fight is the longest phase and the
most expressive: pulsing the reel against a stamina bar and a
tension needle turns one button into a small negotiation. A player
who mashes loses fish two different ways — snapped line or shaken
hook — and both failures are legible, which is what makes the next
cast smarter.

## Escalation without new rules

Nothing new is introduced as the light fades; the same fen simply
tightens. Fish swim faster, bite windows shrink, drift strengthens.
Reusing the opening rules under rising pressure keeps the whole game
teachable in one cast, and the dusk palette does the storytelling:
the scene visibly darkens toward the lantern-lit end state, so the
clock is readable from the picture, not only from the digits.

## The ledger as a second screen that earns its place

The species ledger is not decoration. It shows base values before
you cast, fills in counts as you land fish, and tracks the best
catch, which together turn it into the planning surface: one glance
says whether the survey needs depth, volume, or the trophy. On a
narrow screen it stacks below the pond rather than shrinking the
play area, because the pond is where timing lives.

## Determinism as a feature

A seed fixes fish, wind and scenery; a state parameter freezes five
named moments — play, hooked, catch, win, lose — until first input.
That exists for screenshots and testing, but it also serves players:
a shared seed is a shared pond, and a frozen win screen is proof
that can be reopened. Determinism also made verification honest —
the seeded scenes in the screenshots show real numbers the game
itself produced, not mock-ups.

## What was checked before submission

- The seeded play, hooked, catch and win scenes were captured at
  1280×480 and inspected: subjects uncut, ledger and HUD readable.
- A simulated full cycle on `file://` — cast, bite, hook, pulsed
  reel, landed Wickfin — finished with an empty console.
- At 390px wide there is no horizontal scrolling.
- The packager was run twice into separate folders; outputs matched
  byte for byte, dossier included.

## Known limits, stated plainly

Balance was tuned by simulation and seeded scenes, not by a long
session of human hands, so the 460 line may sit a touch kind or a
touch cruel for a first-time player. Touch play follows the same
buttons as mouse play but was not exercised on physical hardware.
The game was verified in a headless browser shell; a judge's desktop
browser is the same canvas code path, but that exact environment is
the one place these notes cannot claim to have stood. If the target
ever moves, move it by one small fish — about 65 points — and watch
whether deep water still feels necessary; that feeling, not the
arithmetic, is the balance.

## Species by species

Each fish exists to teach one part of the cast:

- **Wickfin (65)** is the tutorial that swims. It lives shallow,
  bites generously, and forgives a late strike, so a first-time
  player lands something inside the opening cast and learns the
  ledger exists.
- **Ribbon Dace (85)** adds speed. It crosses mid-water quickly, so
  the lesson shifts from waiting to placement: cast where it will
  be, not where it is.
- **Blush Bream (105)** rewards patience in deep water. It is slow
  to arrive and slow to fight, trading the player's time for a
  dependable score.
- **Inkwell Perch (135)** is the deepest standard fish and the
  backbone of a winning survey; two perch and two mid-water fish
  already threaten the target.
- **Copper Pike (160)** is the sprinter: fastest approach, shortest
  strike window, hardest fight. It is the fish the hooked screenshot
  shows because it is the moment the game is most itself.
- **Halo Sturgeon (285)** is deliberately rare and deliberately
  huge. At a third of the target it converts a mediocre round into
  a winning one, which keeps every late cast hopeful.
- **Old Boot (5)** is the joke with a job: it proves the pond can
  say no, and its five points make even junk feel recorded rather
  than erased.

## Where the seconds go

A clean cast budgets roughly like this: two seconds to aim, one to
charge and release, three to five waiting for the bite, one for the
strike, five to eight fighting, and a breath to read the ledger.
That is why five casts is a good round and six is a great one. It
also explains the escalation choices: shrinking the bite window and
strengthening drift attack the waiting phase, which is where a
comfortable player would otherwise bank time.

## Failure should be readable

There are exactly three ways to lose a fish, and each names its own
cause. Striking before the prompt spooks it, so the player learns
patience. Holding tension too high snaps the line, so the player
learns pulses. Leaving slack lets it shake free, so the player
learns that releasing is a decision, not a rest. No failure is
random, and none needs a tutorial paragraph: the pond shows what
happened, the ledger shows what it cost, and the next cast is the
correction. That loop — attempt, legible failure, adjusted attempt —
is the whole teaching method, and it is why the game can stay at
one button without feeling thin.

## Sound, kept small

The synthesized plips and the landing chord are feedback, not
music: a rising cue for the strike window, a soft chord when a
catch is logged. They begin only after the first interaction, they
can be muted from the note button, and nothing in the game requires
hearing them — every audio cue has a visual twin on screen.

## Why replay works

A ninety-second round ends before frustration can settle, and the
ledger gives the next attempt a concrete shape: one more deep fish,
one fewer snapped line, a strike timed instead of guessed. Because
the seed can be shared, two players can fish the identical pond and
compare ledgers rather than luck. And because the trophy is rare
without being required, there is always a story the fen has not
told yet — the cast where the sturgeon finally rises in the last
ten seconds of light.
