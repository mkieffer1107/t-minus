# Check of comms-1: em-waves, signals-bandwidth, information-entropy, channel-capacity

Two variants of every new problem and every stop, solved from the prompts alone before the lesson files were opened: 69 answers, 69 agreed, 0 differed. No wrong answer key. After the edits all four pass `check` (0 errors, 0 warnings), `try.ts` has nothing to fix, `voice-lint.ts` is at 0 flags, `arith.ts` is clean on the new problems apart from two unit steps (seconds to nanoseconds, 1 AU in meters), and the same blind answers still agree. The three new written problems (`move-to-ka`, `filter-afterward`, `smaller-still`) aren't in that count. I compared them with their rubrics by hand and they hold up.

## em-waves (17 agreed, 0 differed)

- The `summary` said "inverse-square spreading", which gives away half of the second stop and all of the third. Now "how a signal weakens as it spreads".
- `rolled-or-weak`: answering 0 without working was accepted in 51% of 600 variants. A second "transmitter is weaker" case brings it to about a third.

## signals-bandwidth (16 agreed, 0 differed)

- Nothing changed. I repeated the search for a second solution in all 14 cases of `two-recorders`, allowing 5 Hz of slack, and there is none.

## information-entropy (16 agreed, 0 differed)

- `finish-the-valve-code`: it stated as fact that a pad valve reports a fault in 5 to 11% of its reports "over a countdown", which no pad would live with. The prompt now supposes the numbers, for a busy test. I redid the merges of all eight cases by hand, and the lengths are right.

## channel-capacity (20 agreed, 0 differed)

- `weaker-or-noisier`: when the signal hadn't changed, the solution showed two signals that differ slightly (the readings are rounded to 0.1 dB) and then said the drop was 0.0 dB. It now prints what the readings give, up to 0.18 dB either way, and says that's no more than the rounding can make. Both that figure and 0 are accepted.

## Shortcuts counted (600 variants each)

- Answering 0: `rolled-or-weak` about a third (after the change), `weaker-or-noisier` 34%.
- Negative: `two-data-sheets` 60%, `counts-against-prediction` 65%, `fits-the-slot` 47%, `sample-past-the-pump` 48%, `radar-over-the-deck` 31%, `which-test-first` 70%, `too-good-compressor` 54%, `through-the-loud-part` 50%, `cold-amp-or-spectrum` 47%, `stuck-antenna` 51%, `modem-claim` 50%. All of them ask for the size too, so knowing the sign isn't enough.

## Numbers from memory

- Radar altimeters: ITU-R M.2059 confirms 4.2 to 4.4 GHz. The band is reserved for altimeters on aircraft, and many real ones sweep in frequency. The problem's lander with simple pulses is a supposition.
- Galileo: JPL and NASA confirm April 1991, the antenna that opened only partway, the low-gain antenna, better coding, compression and arrayed dishes. About 8 to 16 bit/s is what NASA gives for the small antenna without those improvements, and the problem's rates come out at the same size.
- Not looked up: oscillator drift, receiver sensitivities, detector efficiency, sensor noise in converter steps, memory sizes. The prompts give each as this problem's own number.

## Left as it is

- `what-the-noise-costs`, part 3: the exact rounding error of whole-number readings is a little less than the given kΔ/√12. The prompt states the formula to use, so the answer is settled.
- `flux-symbolic` repeats a stop. It isn't in the practice list.
- `em-waves` needs `charge-voltage-current` for `two-data-sheets` without having it as a prerequisite. It comes earlier in the course and the hint links to it.
