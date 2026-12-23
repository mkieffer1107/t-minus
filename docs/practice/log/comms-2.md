# comms-2: modulation, error correction, antennas, link budget

All four pass `check` with 0 errors and 0 warnings, `voice-lint` with 0 flags and `spelling` with nothing to change. `try.ts` finds nothing to fix. Every new numeric answer was worked again from its prompt in a spec, by another route where there was one (scanning every symbol of the grid, bisection, linear units in place of decibels). The formula answers were checked by hand and by their catches. `arith.ts` is clean on the new problems, except that it reports "1 pW = 10⁻¹² W" as a unit step. "New" marks a problem written for this pass.

## modulation (minutes 38 → 115)

**Stops (4).** What the receiver gets when it multiplies the wave by cos θ and averages. How many standard deviations the BPSK boundary is away. The spacing d of a square grid from E_s and M. What sits inside Q for M-QAM.

**Practice**
1. `finish-the-bench-test`, new, half done: decibels a real receiver loses, from an error count.
2. `transponder-rate`, existing.
3. `what-moved-the-dots`, new, diagnosis: averaged pilot symbols; how far the constellation has turned, or 0 if the amplifier is squeezing it (a third of variants). Needs complex-numbers.
4. `reference-out-of-step`, new, steps: I cos δ + Q sin δ; the margin it costs QPSK; the phase error at which 16- or 64-QAM fails without any noise.
5. `after-the-rain`, new, method not named, a call: fastest mode that still has 1 dB to spare after a fade, 0 if none (21%). Needs channel-capacity.
6. `same-channel-more-bits`, new, method not named, a call: decibels left after a move to 16-, 64- or 256-QAM with the amplifier turned down (negative in 49%).
7. `bpsk-is-safer`, new, written: reply to "BPSK's dots are farther apart, so there will be fewer errors".

**Objectives.** "Describe AM, FM and PM…" became one about I + jQ and separating the two, since nothing could test the old one. One added (E_b/N_0 to error rate and back), the others sharpened.

## error-correction (36 → 105)

**Stops (4).** The number of flips t from an odd d_min (the floor comes in the answer). The longest word m checks can guard, 2^m − 1, which is a short new passage. The energy of a code bit. The chance that a frame gets through untouched.

**Practice**
1. `finish-the-fifteen`, new, half done: locate the flip in a 15-bit Hamming word.
2. `hamming-encode`, existing.
3. `scrub-the-memory`, new, steps: two flips in one word; words lost a year; longest interval between scrubs.
4. `old-probe-new-code`, new, method not named: years of data bought by a better code. Needs em-waves (inverse square). The 20 W isn't needed.
5. `code-or-ask-again`, new, a call: extra data with a code over resending (negative in 57%).
6. `ride-out-the-dropout`, new, method not named, two constraints: Reed–Solomon blocks interleaved to survive a dropout, against a limit on the wait (negative in 48%). Interleaving is explained in the prompt.
7. `turn-the-code-off`, new, written: reply to "half of what we transmit is check bits".

**Objectives.** All sharpened. "Describe the code families" now also asks for a Reed–Solomon scheme to be sized. `exercises`: em-waves added.

## antennas (40 → 110)

**Stops (4).** Gain from A_e and λ. The Gaussian beam as a fraction of its peak, from where it must be half. The phase step β that steers the beam. It now comes before the array factor, so the sum starts from a known β. The largest spacing without a grating lobe.

**Practice**
1. `finish-the-coarse-steps`, new, half done: where the beam goes when the phase step can only be set coarsely.
2. `dish-size-for-gain`, existing.
3. `light-the-islands`, new, method not named: flux at the edge of a patch lit from geostationary orbit. Needs em-waves. The frequency cancels.
4. `dish-against-pointing`, new, steps: the best diameter for a given pointing error; its size; which of two dishes to fly (negative in 43%).
5. `ghost-beam`, new, diagnosis: how far a badly spaced array can really be steered, from one stray beam.
6. `fewest-elements`, new, two constraints: gain at the edge of the scan and no grating lobe.
7. `same-dish-higher-band`, new, written: prediction before a test at 32 GHz.

**Objectives.** Rewritten so that each asks for a size, a loss or a limit. `exercises`: complex-numbers removed, because none of the seven needs it (the text still does, and it's still a prerequisite).

## link-budget (38 → 95)

**Stops (3).** The Friis equation (this was already a think). The same with a dish of fixed size at each end, so the wavelength ends up underneath. The rate for a given margin. The existing think about the missing 4 dB stays.

**Practice**
1. `finish-the-ground-dish`, new, half done: dish diameter from the G/T that's needed. Needs antennas.
2. `full-budget`, existing.
3. `mars-near-and-far`, new, steps: rate against distance; how far the link keeps up with the instruments; how many dishes to add up at the far end.
4. `dish-or-amplifier`, new, a call: bigger dish or quieter amplifier (negative in 31%).
5. `power-for-the-pass`, new, method not named: electrical power of a transmitter, from gigabits a day. The 15 orbits aren't needed.
6. `weak-since-tuesday`, new, diagnosis: pointing error in degrees, or 0 if the new amplifier's noise explains the loss (32%). Needs antennas and channel-capacity.
7. `higher-band-higher-loss`, new, written: reply to "the path loss is higher, so stay with the lower band".

**Other.** `friis-expression` has symbols, `lhs` and two catches. `fspl` and `cn0-calc` refused a right answer rounded to three figures, so their tolerance went from 0.2 to 0.55 dB. No answer changed. `exercises`: em-waves removed, because the lesson derives the spreading again.

## Not done

- The dish gain η(πD/λ)² isn't a stop: it's one substitution. The array factor is still worked in full in the text.
- The first null of the array (λ/Nd) would make a good stop, but the lesson has four already.
- The existing problems that hand over a formula (`qam-loss`, `ber-to-ebn0`, `shannon-gap`, `pointing-loss`, `coding-gain-power`) are as they were and stay out of `practice`.

## Not sure of

- `after-the-rain`: the needs of the four modes (1.0, 3.6, 5.4, 7.6 dB) are close to what I remember of DVB-S2, from memory. The prompt gives them as this link's own data and names no standard. Taking energy per symbol for energy per bit still lands on the right mode in 40% of variants, and forgetting the 1 dB in 78%.
- `scrub-the-memory`: flip rates of 0.5 to 2 in a million per bit per day are a plausible order of magnitude, not sourced.
- `dish-against-pointing`, part 3: the larger dish sits at 0.7 to 0.9 of a beamwidth off axis, where a real beam falls faster than the Gaussian. The solution says so. The key follows the lesson's formula.
- `light-the-islands` accepts 5%, so that G ≈ 30,000/θ² passes as well.
- `fewest-elements` treats each row as a linear array and ignores the diagonal of the grid. The prompt says so.
- In `code-or-ask-again`, writing 1 − np for the chance of a clean frame passes in about 15% of variants, where np is small.
- The glossary's hover cards may show a formula that a stop asks for (antenna gain, Friis). I didn't look at them or change them.
