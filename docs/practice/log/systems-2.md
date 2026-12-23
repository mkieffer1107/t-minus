# systems-2

Lessons: `systems-engineering`, `starlink-satellites`, `constellation-operations`. All three finished. `check` 0 errors and 0 warnings, `try.ts` nothing to fix, `voice-lint` 0 flags, `spelling` clean, `arith.ts` clean for every new problem. Every new numeric and formula problem was solved again from its prompt in a spec, with the likely wrong ways. No sourced Starlink figure was changed. I didn't run `tests/starlink-lessons.test.ts` (the brief says no `bun test`); it tests the figures' code, which I didn't touch, and the lesson numbers it names are still in the text.

## systems-engineering (36 → 90 min)

**Stops.** (1) One pooled reserve as a fraction of separate ones, 1/√n. (2) Reliability of N parts in series as an exponential (was a numbers-only think; the general formula used to be handed over after it). (3) How often a redundant pair fails when a fraction β of failures is shared, βq + q². New: the lesson only said that common causes dominate.

**Practice.**
1. `will-it-close`, half-done: dry mass still to give away under a launch allocation once the propellant is counted, negative if over (rocket-equation).
2. `radar-minutes`: minutes of radar imaging per orbit that can be promised, with a power budget and a downlink budget. Either can be the limit.
3. `nine-engines`, steps: reliability with one engine out, then with a share of violent failures, then the share at which it's no better than one engine.
4. `one-change`, engineering call: which of three fixes to an ignition system helps most, on a fault tree with a shared supply line. Each wins in about a third of the variants.
5. `flown-before`, written: reply to a supplier who wants to skip qualification because the unit is at TRL 9 (3 dB in g rms; vibrations-modes).
6. `clean-firings`: how many more valves must be tried before a reliability counts as shown, 0 if enough (about a sixth).
7. `development-philosophy`, existing, written.

**Objectives changed.** All five reworded so that each is something the seven test. FMEA is no longer "explain", it's "turn a list of failure modes into a fault tree".

**Other.** Two sections went over 700 words, so I added two headings, "Other budgets, and the size of the reserve" and "What redundancy buys". Existing headings are unchanged. `mass-margin`, `series-reliability` and `parallel-expression` moved up so that they stay in the section that teaches them. The sentence that called the fault-tree drawing "the same one you'll work in this lesson's practice" now says a bigger one, which is `one-change`. `probability-noise` came out of `exercises`: none of the seven needs it (the reserve stop does).

**Not done.** The two-of-three vote stays an ordinary think, because flight-computers already has it as a stop.

## starlink-satellites (40 → 115 min)

**Stops.** (1) The thickness that uses up lift and room together. (2) Distance of a satellite from the center a time τ after release. (3) Landing energy of a fragment with v eliminated. The derivations are all still there, in the answers.

**Practice.**
1. `largest-lump`, half-done: into how many cubes a titanium or steel rotor must break so that each lands under a limit.
2. `gaps-doubled`, existing, with symbols and catches.
3. `leave-the-dispenser`, engineering call: satellites gained by leaving the dispenser at home and stiffening each satellite. Negative in 15%, zero in 18%.
4. `short-train`, steps: train length if the rods let go late, the planned length, then how late they were from a measured length (rendezvous).
5. `how-low-to-let-go`: lowest release height with a thrust margin in a magnetic storm (atmosphere). The mass isn't needed.
6. `where-to-wait`, engineering call: shortest wait at one of three heights within an argon allowance (electric-propulsion). Each height wins in about a third.
7. `make-it-last`, written: reply to "build them for ten years and halve the launches". The saving is a third.

**Objectives changed.** Each now names the decision that goes with it. `perturbations` came out of `exercises`: `where-to-wait` gives the nodal rates in a table. `next-plane`, which computes them, is still in the lesson.

**Other.** Three small wording changes in the prose, only to clear voice-lint flags.

## constellation-operations (42 → 110 min)

**Stops.** (1) Length of the shortest path on a square grid. (2) The collision probability, from the density at the center of the disk; the boxed result follows it. (3) How far below the horizon the Sun can be. I moved the twilight drawing to just after that stop, because it's labeled with (R_E + h) cos α.

**Practice.**
1. `raise-it-enough`, half-done: braking needed to pass far enough below a head-on object (rendezvous).
2. `laser-or-cable`: milliseconds saved by a laser route, negative if the cable wins, about 30% (satellite-networks).
3. `where-the-spare-goes`: which of two satellites is worth a spare, by the delay its loss causes. Checked with a separate Dijkstra.
4. `wait-for-better-tracking`, engineering call: argon saved by dodging later and less often. Negative in 45%.
5. `is-it-safe`, steps: largest P for any σ, the miss that's safe however bad the tracking, then P after a radar measurement as a multiple of the limit (probability-noise). Above 1 in 54%.
6. `bigger-and-lower`, steps: magnitude of a bigger, lower satellite, light it may still send down, minutes of darkness gained.
7. `lower-or-higher`, existing, written.

**Objectives changed.** Four of the five now ask for the decision as well.

## For somebody else

- `systems-engineering` needs `rocket-equation` and `vibrations-modes`, and neither is upstream of it in `prereqs`. Both come earlier in the course. `docs/practice/tools/prereqs.ts --write` would add them; I left `prereqs` alone.

## Not sure of

- Plausible round figures of mine, given in the prompts as the problem's own data: engine failure rates and the violent share in `nine-engines`; igniter, line and controller rates in `one-change`; the radar satellite's powers and data rates; dispenser mass and stiffening in `leave-the-dispenser`; the drag in `where-to-wait` (scaled from the lesson's densities); milliseconds per hop in `laser-or-cable`; the share of warnings still standing in `wait-for-better-tracking`.
- `nine-engines` says that a stage like the Falcon 9's has blast shields between its engines. That's from memory, not from the course or a source.
- `leave-the-dispenser`: a shortcut that looks at lift alone gets the right number in 47% of the variants, and one that looks at room alone in 30%.
- Two of the seven in `systems-engineering` are written.
