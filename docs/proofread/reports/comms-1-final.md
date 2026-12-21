# comms-1: finishing pass (21 December 2026)

Files: content/12-comms/01-em-waves.md … 08-link-budget.md, glossary-comms-1.yaml, glossary-comms-2.yaml, and the drawings of those lessons. Written as I went, one section per lesson. "x of y" is how many of a problem's variants printed a false line; the counts come from `tools/arith.ts` (all variants, or 15,000 drawn at random where there are more).

**Not finished: none.** Totals: 4 consistency findings applied; 2 edits of the last pass repaired; the editor's 3 leftovers done; 18 problems with false printed lines fixed, and 7 more that only lost trailing zeros; 2 drawings with cut-off labels given room. All eight drawings I changed were looked at with `svg-shot.ts`. Nothing is needed in a file outside this batch, and nothing needs a decision.

## em-waves
Finished.
- **Consistency findings applied.** constants comms-gnss D1 (band letters): the sentence before the table now says the limits are the IEEE ones and that space services keep a band's letter for allocations a little outside them (X-band uplink 7.2 GHz, Ku reception from 10.7 GHz).
- **Edits of the last pass.** All read in place and right (Ka 27–40 GHz, the second prompt of `wavelength-from-band`, `band-choice` moved to the bands section). None repaired.
- **Arithmetic.**
  - `dish-received-power`: printed "−254.0 + 27.4 = −226.7", false in 122 of 342. Now both terms carry two decimals and the sum is ≈: "−254.05 + 27.36 ≈ −226.7". 0 false.
  - Think block, photon ratio: "2.998 × 10⁸/1.55 × 10⁻⁶ = 193.4 THz" set hertz equal to terahertz and left the denominator open to misreading. Now "2.998 × 10⁸/(1.55 × 10⁻⁶) = 1.934 × 10¹⁴ Hz = 193.4 THz".
  - Still listed by the scanner, all correct unit statements: "1 AU = 1.496 × 10¹¹ m", "0 dBW = 1 W = 30 dBm", "1.55 µm/4 cm ≈ 40 µrad".
- **Left.** Nothing.

## signals-bandwidth
Finished.
- **Consistency findings.** None names this lesson.
- **Edits of the last pass.** Both (`bandwidth-explain` solution, `fractional-bandwidth` prompt) read in place and right.
- **Arithmetic.**
  - `fractional-bandwidth`: "(4 × 10⁶)/(2.2 × 10⁹) × 100 = 0.182 %" was false by a factor of 100 in all 20 (the "× 100" and the "%" each count once). Now "× 100 % = 0.182 %". 0 false.
  - `telemetry-bandwidth`: an exact result printed as "99.00 kHz"; now "99 kHz".
- **Other fixes.**
  - `telemetry-bandwidth`, last paragraph: said digitizing multiplies the bandwidth by the number of channels. It doesn't; N analog channels need N shares too. Now "The $N$ would be there in any case, since every channel needs its own share. The $n$ is the price of a digital stream …".
  - Recap: "A carrier shifts the whole spectrum to $f_c$ without changing its width" contradicted the lesson's own definitions (a baseband signal of bandwidth $B$ fills a passband $2B$ wide, as the think block and `fractional-bandwidth` say). Now "A carrier copies the spectrum onto both sides of $f_c$, so a message of bandwidth $B$ fills a passband $2B$ wide, wherever $f_c$ is." Same correction in glossary `carrier-wave`.
  - Rubric of `bandwidth-explain`: "complex symbols" is not explained until the modulation lesson; now "symbols".
  - "the other way round" → "around" (2); "either side of the peak" → "on either side of the peak".
- **Left.** Nothing.

## information-entropy
Finished.
- **Consistency findings.** N12 names this lesson only as an example of $k_B$, which it keeps. RULINGS "Words": "(max-q)" → "(Max-Q)".
- **Left by the editor, now done.** The Huffman drawing's label says "codeword"; so do the `<title>`s of both drawings.
- **Edits of the last pass.** Three moved problems and the captions read in place and right. None repaired.
- **Arithmetic.**
  - `entropy-four-symbols`: "0.442 + 0.464 + 0.332 + 0.332 = 1.571" (the terms add to 1.570), false in 2 of 5. Terms now carry four figures and the sum three decimals (display-only `Hsum`): "0.4422 + 0.4644 + 0.3322 + 0.3322 = 1.571". 0 false.
  - `telemetry-entropy`: "20 × 0.4474 = 8.949", false in 36 of 190. The rate is now given to three figures and joined by ≈, "≈ 8.95 bit/s", because two of the 190 land on a rounding tie. 0 false.
  - Trailing zeros on exact values removed: `code-average-length` ("1.450" → "1.45", "5.00%" → "5%"), `block-coding` ("0.6400(1) + 0.1600(2) + … 0.04000(3)" → "0.64(1) + 0.16(2) + … 0.04(3)"), `telemetry-entropy` ("0.02000" → "0.02"). In `block-coding` the per-symbol figure is now three figures, so that it is half of the per-pair figure printed above it for every draw.
- **Other fixes.** "the other way round" → "around" in `entropy-explain`.
- **Left.** Nothing.

## channel-capacity
Finished.
- **Consistency findings applied.** N12: after "is Boltzmann's constant" the text now says "(the $k_B$ of the earlier parts; link engineers drop the subscript)". Nothing else about $k$ changed.
- **Edits of the last pass.** The two problems moved into "Two regimes" and the reworded solution read in place and right. None repaired.
- **Arithmetic.**
  - Prose, five lines that set bit/s equal to Mbit/s ("$10^6\log_2 3 = 1.58$ Mbit/s", and the like): the bandwidth is now written with its unit, "$(1\,\text{MHz})\log_2 3 = 1.58$ Mbit/s"; the ceiling reads "$1.443\times1.45\times10^6 = 2.09\times10^6$ bit/s, or 2.09 Mbit/s".
  - `ultimate-ceiling`: "−195 − (−216.8) = 21.84", false in 80 of 80. $N_0$ now carries two decimals, "−195 − (−216.84) = 21.84". 0 false. The last line, $1.443\,P/N_0$, is ≈ and three figures.
  - `ebn0-from-cn0`: "55 − 54.0 = 1.02", false in 1 of 6; now "55 − 53.98 = 1.02". 0 false.
  - `shannon-capacity`: 1 of 80 on a rounding tie; the capacity is now three figures. 0 false.
  - `shannon-min-ebn0`: "0.8284 ⇒ −0.817 dB" (it gives −0.818); now "−0.82 dB", as in the lesson's table.
  - Trailing zeros on exact values removed in `shannon-capacity` ("1.000 + 1") and `required-snr` ("$2^3 - 1 = 7.000$").
- **Other fixes.** "round" → "around" (3).
- **Left.** Nothing.

## modulation
Finished.
- **Consistency findings.** None names this lesson.
- **Edits of the last pass.** `transponder-rate` in its new section, the two-part solution of `acm-explain`, `shannon-gap`, `bit-rate` prompt: read in place and right. None repaired.
- **Arithmetic.**
  - `bandwidth-for-rate`: "3.333 × 1.25 = 4.167", false in 4 of 60. The step is now shown from the exact numbers, "(20/6) × 1.25 = 4.167". 0 false.
  - `transponder-rate`: "26.67 × 2 × 0.9 = 48.00", false in 7 of 108. Three figures now, "= 48.0". 0 false.
  - Prose, 6.8 dB: "a ratio of 4.79 … √9.57 = 3.09" (2 × 4.79 is 9.58); now "a ratio of 4.786 … √(2 × 4.786) = 3.09", like the 9.6 dB case before it.
  - The table of required $E_b/N_0$ recomputed from the lesson's formula: all five rows and gaps right.
- **Other fixes.** "round" → "around" (3, one of them "Round the four points"). `bit-rate` said "worth $\log_2 2 = 1$ bits"; reworded so that no plural is needed. `symbol-phase` "45.00°" → "45°". Alt text and `<title>` of the BPSK drawing printed "E_b" and "N_0"; now in words.
- **Left.** Nothing.

## error-correction
Finished.
- **Consistency findings.** None names this lesson (its "code word"s were already "codeword").
- **Edits of the last pass.** The two-part rubric and solution of `arq-or-fec` read in place and right. None repaired.
- **Arithmetic.** `arq-delay`: the light time was printed as "0.5 × 1.496 × 10¹¹ / 2.998 × 10⁸ = 249.5 s", which reads as a division by 2.998 and a multiplication by 10⁸ (6 of 6). Now a proper fraction, with what an AU is, and ≈ because two distances land on a rounding tie. The minutes now show their step, "3 × 249.5/60 ≈ 12.5 min". 0 false (the scanner still lists "1 AU = 1.496 × 10¹¹ m", a unit statement).
- **Checked and right.** The worked Hamming example, the codeword of 1000, 0.99²⁰⁰⁰, the 11 dB of room, the drawings' bits and groups.
- **Left.** Nothing.

## antennas
Finished.
- **Consistency findings.** D1 lists the Ku-band sentence here as right; nothing to apply.
- **Left by the editor, now done.** `gain-beam-trade`: its second prompt asks how a flat array steers with no moving parts, and that is taught two sections later. The block now stands at the end of "Steering a beam with no moving parts", after `phase-step`, the section that teaches the last thing it needs. Text, id and rubric unchanged; no prose points to its old place.
- **Edits of the last pass.** The move above replaces the last pass's own move of that problem (repaired, 1). `phase-step` in its new section and the two-part solution read in place and right.
- **Arithmetic.**
  - `pointing-loss`: "12 × 0.148² = 0.264" (it is 0.263), false in 5 of 9. The step now uses the numbers of the problem, "12 (0.1/0.6736)² = 0.264". 0 false.
  - `dish-size-for-gain`: false in 11 of 256, all rounding ties; now ≈. 0 false.
  - `dish-beamwidth`: 1 of 24, a tie; now ≈ (the formula is itself an estimate). 0 false.
  - `dish-gain` and `array-gain`: the scanner can't read these lines, so I computed them. The gain in dBi was off in its last figure in 18 of 144 and 3 of 60. Three figures now, 0 false; the wavelength carries five figures and the circumference is ≈.
  - Worked examples: "2.998 × 10⁸/8.4 × 10⁹" and "3 × 10⁸/12 × 10⁹ = 2.5 cm" now have their brackets, and the second goes through 0.025 m.
  - 34 m against 70 m: the text said 6.3 dB is "the same as the difference between the two answers", which as printed is 74.2 − 68 = 6.2; now "give or take the rounding".
- **Other fixes.** "the limit drops to 1/(1 + 0.866) = 0.536λ" set a number equal to a length; now λ/(1 + 0.866). "the other way round" → "around"; "either side of" → "on either side of" (4, one in a `<title>`). Alt text and `<title>` of the steering drawing printed "theta_0"; now in words.
- **Labels cut off by the frame** (sent by the coordinator). `antennas-dish-section.svg`: "has the same length" and "F" ran past the bottom edge; the viewBox is 420 high now (was 400). `antennas-array-steering.svg`: "d" did too; 350 now (was 340). Pictured with `svg-shot.ts`: every label is inside the frame.
- **Left.** Nothing.

## link-budget
Finished.
- **Consistency findings applied.** Vehicles 31: "Voyager 1, more than 160 times farther …"; the worked budget stays at "a round 160 AU", as it says. comms-gnss D4: the ledger drawing's `<title>` says "the losses", not "the line losses".
- **Left by the editor, now done.** The satellite-TV budget: 20 + 31 = 51 dBW is now "an EIRP of 51 dBW before the line loss", which agrees with the definition above it, the table's loss line and the calculator's own label.
- **Edits of the last pass.** Four moved problems, $T_{\text{sys}}$, the note on rounding under the TV table, the rubric and solution of `spend-the-db`: read in place and right. One thing the pass missed: the ledger drawing still labeled the noise "N₀ = kT$_s$"; now "kT$_{sys}$" (repaired, 1).
- **Arithmetic.**
  - `full-budget`: the $E_b/N_0$ line was false in 1,223 of 1,920, the carrier sum in 360, the margin in 24; one variant printed "−3.554 × 10⁻⁴ dB". Each line now carries two decimals on to the next (display-only `Pd`, `Ld`, `Cd`, `Nd`, `Kd`, `Ed`, `Md`), and $C - N_0$ shows its numbers. 0 false. The printed margin is never more than 0.007 dB from the exact answer; the tolerance is 0.3 dB.
  - `fspl`: "92.45 + 57.95 + 6.848 = 157.3", false in 43 of 1,305. Two decimals and ≈ now. 0 false.
  - `eirp-calc`, `cn0-calc`: trailing zeros on exact values removed ("10.00 dBW", "82.60").
  - Low-orbit example: "92.45 + 64.6 + 18.3 = 175.3" adds to 175.35; now "92.45 + 64.58 + 18.28 = 175.3".
  - Same example: "10^((89.5 − 4)/10) ≈ 360 Mbit/s" is 355 from the numbers shown and set bit/s equal to Mbit/s; now "= 3.5 × 10⁸ bit/s, or 350 Mbit/s". No other file quotes the 360.
  - The three budgets and the side-by-side table recomputed line by line: right.
- **Other fixes.** The example's "3 dB of other losses (1 dB of line loss …)" clashed with $L_{other}$, which leaves the line out; now "3 dB of losses besides the path loss". The recap gave Voyager "about 150 to 300 bit/s" where the text works out 144 and 290; now "about 140 to 290". Alt text and `<title>` of the spreading drawing printed "P_t G_t", "A_e", "P_r"; now in words.
- **Left.** Nothing.

## Glossaries (glossary-comms-1, glossary-comms-2)
Finished. Both read in full; the last pass's edits are right.
- `frequency-band`: a `long` note on the letters of space allocations (D1), put there because the short text was at its limit.
- `carrier-wave`: "copies a signal's spectrum onto both sides of $f_c$, so a signal of bandwidth $B$ fills a passband $2B$ wide", to agree with signals-bandwidth.
- glossary-comms-2: no change needed.
