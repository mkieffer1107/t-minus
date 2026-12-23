# comms-1: em-waves, signals-bandwidth, information-entropy, channel-capacity

All four pass `check` (0 errors, 0 warnings), `try.ts` with my own solutions in spec files, `voice-lint.ts` (0 flags) and `spelling.ts`. `arith.ts` on the new problems leaves only unit steps ("1 AU = 1.496×10¹¹ m") and a few ≈ that are off in the last figure. I didn't look at the pages in a browser.

"Half done" means the first steps are worked. L1 to L3 are the levels.

## em-waves (34 → 90 minutes)

**Stops**
1. The fraction of a linearly polarized wave's power that a dipole at an angle receives.
2. The flux at a distance $r$. The glossary link on "power flux density" now comes after it, because its hover shows the formula.
3. The fall in decibels between two distances. The old question about 1.5 and 3 AU is folded into it.

**Practice**
1. `finish-the-range` (half done, L2): farthest range at which a cubesat still gives the flux a receiver needs.
2. `rolled-or-weak` (diagnosis, L3): readings from two crossed dipoles. How many dB has the transmitter itself lost? 0 in about half.
3. `two-data-sheets` (engineering call, uses charge-voltage-current, L2): one sensitivity in µV into 50 Ω, the other in dBm. Negative in about 61%.
4. `horizon-to-overhead` (3 steps): distance to a satellite on the horizon; dB between horizon and overhead; lowest orbit a receiver's range of levels allows.
5. `dish-received-power` (existing, L3).
6. `counts-against-prediction` (method not named, L2): photon counts against a predicted dBm. Negative in about 70%.
7. `move-to-ka` (written): what a move to Ka-band gains and costs.

**Objectives** one added on polarization; the one on bands now asks what a change of band would gain and cost.

## signals-bandwidth (35 → 90 minutes)

**Stops**
1. The fastest symbol rate in a bandwidth $B$. The text no longer says $2B$ before it.
2. The lower tone that gives the same samples as $f$, then the general alias formula.

I left the integral for the sinc in the text, since fourier already asks for it.

**Practice**
1. `finish-the-channels` (half done, L2): how many sensors fit into a channel.
2. `bandwidth-explain` (existing, written, L1).
3. `fits-the-slot` (method not named, L2): kHz of room left once the oscillator has drifted. Negative in about half.
4. `sample-past-the-pump` (3 steps): lowest sample rate that keeps a pump tone out of the band; the number; the margin when the pump speed wanders. Negative in about half.
5. `two-recorders` (diagnosis, L3): the true frequency from what two sample rates show. I searched all 14 cases for a second solution and there is none.
6. `radar-over-the-deck` (uses em-waves and fourier, L3): MHz left in a radar altimeter's slot. Negative in 28%.
7. `filter-afterward` (written): why a filter after the sampling is too late.

**Objectives** rewritten as five, one for each thing the lesson teaches.

## information-entropy (35 → 90 minutes)

**Stops**
1. The information in an event of probability $p$.
2. Average bits per toss of a lopsided coin. The general sum follows in the text.

**Practice**
1. `finish-the-valve-code` (half done, L2): a Huffman code for five valve states, and the bit/s it saves.
2. `which-test-first` (engineering call, L2): bits per hour from two fault-finding tests. Negative in about 68%.
3. `too-good-compressor` (judging a claim, L2): negative means impossible, about half.
4. `what-the-noise-costs` (3 steps, uses probability-noise): entropy of Gaussian noise in a converter; the bit rate it costs; the coarsest rounding allowed.
5. `block-coding` (existing, L3).
6. `through-the-loud-part` (L3): memory left after Max-Q. Negative in about half.
7. `smaller-still` (written): compressing a compressed file.

**Objectives** the last two became three: judge a compressor, build a Huffman code, find a stream's rate and what its noise costs.

## channel-capacity (36 → 95 minutes)

**Stops**
1. The noise power, from $2B$ values a second at $\tfrac12kT$ each.
2. The capacity, from the number of levels. The drawing of the levels moved up, to before the question.
3. The ceiling of a power-limited link. $B$ is offered as a letter and isn't needed.
4. The least $E_b/N_0$ at a given spectral efficiency.

**Practice**
1. `finish-the-least-power` (half done, L2): least received power for a rate in a given bandwidth.
2. `weaker-or-noisier` (diagnosis, L2): readings with the satellite silent and sending. How far has the signal itself dropped? 0 in about a third.
3. `modem-claim` (judging a claim, L2): a brochure compares itself with −1.59 dB, which is the wrong limit. Negative in about half.
4. `cold-amp-or-spectrum` (engineering call, L3): Mbit/s from a cooled amplifier over a wider license. Negative in about half.
5. `most-of-the-ceiling` (3 steps): fraction of the ceiling against $S/N$; the rate of a link; the bandwidth for 70 to 90%, by trial.
6. `stuck-antenna` (method not named, uses em-waves and information-entropy, L3): hours left after sending one picture from Jupiter through a small antenna. Negative in about 45%.
7. `capacity-meaning` (existing, written).

**Objectives** all four sharpened. `exercises`: em-waves added; signals-bandwidth taken out, since no practice problem really needs it (it's still a prerequisite).

## Existing problems touched

- `flux-symbolic` and `bits-to-select`: `lhs` and `catch` added, typing instructions removed.
- Tolerances widened because a correct answer rounded to three figures was refused: `flux-density` 0.3 → 0.5 dB, `dish-received-power` 0.4 → 0.5 dB, `noise-power` 0.3 → 0.5 dB.
- No ids, headings or answers changed.

## For somebody else

- em-waves lists `charge-voltage-current` in `exercises`, and it isn't among the `prereqs`. That's for `prereqs.ts`.
- `minutes.ts` counts the text inside inline drawings. It says 110 for signals-bandwidth, where counting only the prose gives about 87. It's 5 over my figure for the last two lessons for the same reason.

## Unsure

- Wrong ways that are sometimes accepted by luck: "always 0" in `rolled-or-weak` (49%) and `weaker-or-noisier` (36%), which comes with asking a question whose answer can be "nothing". In `finish-the-valve-code`, guessing lengths 1, 2, 3, 4, 4 is right in 39%, and using the entropy in place of the code passes in 23%. In `two-recorders`, reading off one recorder is right in 21 to 28%.
- Numbers I made up to be plausible, not taken from a source: oscillator drift, receiver sensitivities, detector efficiency, sensor noise in converter steps, memory sizes, the odds of the valve states.
- From memory: the radar altimeter band, 4.2 to 4.4 GHz, and the facts about Galileo's antenna at the end of `stuck-antenna`. Real altimeters mostly sweep their frequency and don't send simple pulses.
