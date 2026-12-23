# comms-3

Lessons: `deep-space-network`, `laser-physics`, `optical-comms`. All three finished. `check` 0 errors and 0 warnings, `try.ts` nothing to fix, `voice-lint` 0 flags, `spelling` clean, `arith.ts` clean for every problem in the three practice lists. Every numeric and formula problem in the lists was solved again from its prompt in a spec, with the likely wrong ways.

## deep-space-network (34 → 95 min)

**Stops.** (1) The noise temperature of two stages, referred to the antenna: T₁ + T₂/G₁. (2) How much better N arrayed dishes are than one (was an open question, now a formula). (3) The two-way Doppler shift, 2fv/c. (4) The angle error from a timing error, cδτ/(B sin θ). The rain question stays as it was.

**Practice.**
1. `spare-amplifier`, half-done: the rate left when the front amplifier is replaced by one with less gain.
2. `which-station`, engineering call: a wet 70 m dish or a dry array of 34 m dishes, for different hours. Gbit gained by the array, negative if the 70 m wins (43%).
3. `last-years`, two limits: years until an old probe runs out of link margin or of electric power, whichever is first (link-budget). About half each.
4. `empty-the-recorder`, steps: data sent by a receding probe, years to empty its recorder, what's left aboard with less antenna time (0 in 29%).
5. `short-burn`, diagnosis: velocity still to be made up after a burn, from the Doppler shift and the burn's direction (vectors-kinematics). Negative in 37%.
6. `delta-dor-error`, existing: the prompt no longer hands over the formula. Same answer.
7. `watch-the-burn`, written: reply to "we'll command a longer burn if the thrust comes out low". Uses a ranging round trip.

**Objectives.** All four sharpened to things that can be tested. The third now includes delta-DOR and asks which motion each measurement misses.

## laser-physics (40 → 95 min)

**Stops.** (1) The steady ratio N₂/N₁ in a pumped two-level system, W/(W + A₂₁); the old "how far can you push it?" is now the answer's second half. (2) Threshold gain, with the medium's own loss included, because the cavity drawing above it already shows the lossless round trip. (3) The Rayleigh range.

**Practice.**
1. `fill-the-upper-level`, half-done: light a ruby rod must absorb to reach a given inversion.
2. `pump-readings`, test record: two bench readings, watts of pump in hand for 4 W out, negative if short (51%). Scaling in proportion always fails.
3. `one-mode`, two conflicting limits: the leakiest front mirror for a single-frequency chip laser. The chip's length isn't given.
4. `suppliers-spot`, checking a claim: is the beam diffraction-limited? Decibels lost far away, 0 if the claim stands (a third).
5. `best-telescope`, steps: waist for the smallest spot at a distance, the spot, then a choice of two telescopes (larger wins in 44%).
6. `radio-vs-laser-gain`, existing: the prompt no longer hands over the gain formula (antennas). Same answer.
7. `just-use-a-lamp`, written: reply to "a filtered lamp in our telescope would do".

**Objectives.** All four sharpened; the first now asks why no lamp amplifies light.

**Other.** `rayleigh-range` has symbols, `lhs` and two catches. One "powerful" reworded for the lint.

**Not done.** Einstein's relations are derived in a collapsed `:::derivation`, where a stop can't go, so they stay worked in full. The divergence's 1/π is still quoted first and derived by Fourier a few paragraphs later, as before.

## optical-comms (42 → 95 min)

**Stops.** (1) Gain of a Gaussian beam, 8/θ² (the integral for the intensity on the axis is still walked through). (2) Light left when the beam is off by δ. (3) The point-ahead angle, now checked as a formula. The Poisson question stays as it was.

**Practice.**
1. `power-for-the-relay`, half-done: laser power for a low orbit to geostationary link.
2. `laser-or-radio`, engineering call: ratio of the two bit rates for a probe (link-budget: E_b/N₀ and kT). Radio wins in 43%. The distance isn't needed.
3. `find-the-partner`, steps: search time (the beam's width drops out), its number, then the narrowest beam once the mirror needs time to settle.
4. `stuck-mirror`: rate left when the point-ahead mirror has seized and the beam can be widened (gravitation for the speeds, antennas for the best width).
5. `pick-the-order`, two limits: best PPM order for the photons and the shortest slot. "The largest that fits" is right in only half the variants.
6. `site-diversity`, existing: reworded, with two telescopes at each place so that the reader must decide what counts as independent. Same answer; the tolerance went from 1% to 0.2 points, because 1% let the wrong count through.
7. `take-off-the-radio`, written: recommendation on dropping the radio for a Mars mission.

**Objectives.** All four sharpened. "Describe inter-satellite links … demonstrations" became the number of ground stations and what a radio is still needed for.

**Other.** The figure `laser-terminal` moved from the end of the pointing section to the end of "Aiming ahead", because its caption gives 2v/c, which is what stop 3 asks for. The words around it are the same.

## For somebody else

- `prereqs.ts` will want `antennas` added to `laser-physics` and `gravitation` added to `optical-comms`. I left `prereqs` alone.

## Less sure

- Supposed numbers, meant as each problem's own: gain, loss and bandwidth of the Nd:YAG and Nd:YVO₄ chips in `one-mode` (from memory, right order of magnitude), the ruby figure of 1.6 × 10²⁵ chromium atoms per m³ (the usual one for 0.05% ruby, from memory), 40 to 90 photons per bit at the relay, the 3 to 6 ms settling time and 20 to 40 million photons in `find-the-partner`, and the 200 W floor in `last-years`.
- `which-station` gets the rain's noise from its attenuation, taking the rain at 275 K. The prompt gives both, so the reader doesn't need that.
- `stuck-mirror` uses the same optimum as `dish-against-pointing` in antennas, on purpose, without saying so in the prompt. The third hint points there.
- `just-use-a-lamp` asks the reader to assume a filament size and a focal length, so answers will vary. The rubric allows "some hundreds of microradians or more".
