# fig-comms: proofread of the comms figures

All 17 files read in full (6 helpers, 11 figures), each against the lesson passage that shows it. Every default read-out
was recomputed independently in Python or Bun and agrees with what the code shows (numbers below).

10 text fixes, in 17 places, in 7 files: hamming-syndrome, array-factor, link-budget-calculator, laser-pump-threshold,
laser-terminal, latency-by-route, network-model. Nothing outside src/widgets/comms was touched.

## Files

### src/widgets/comms/_comms1-math.ts
Read, nothing wrong (no reader-visible text).

### src/widgets/comms/comms1-pulse-spectrum.tsx (signals-bandwidth)
Read, nothing wrong. Default τ = 1 µs gives first-null bandwidth 1.00 MHz, Bτ = 1; carrier mode gives 2/τ and Bτ = 2, as
the lesson's "a total width of 2B" says. "Carrier mode" in the caption and lesson = the "On a 10 MHz carrier" option.

### src/widgets/comms/comms1-capacity.tsx (channel-capacity)
Read, nothing wrong. Defaults 60 dB-Hz, 1 MHz: capacity 1,000,000 bit/s, SNR 0 dB, share of the ceiling 69.3 %
(lesson: 69 %), E_b/N_0 0 dB, marker "the knee". Checked (2^η−1)/η = (P/N_0)/C at the operating point.

### src/widgets/comms/comms1-constellation.tsx (modulation)
Read, nothing wrong. Default QPSK at 10 dB: theoretical BER Q(√20) = 3.87e-6, shown "3.9 × 10⁻⁶". Noise σ² = 1/(2k·E_b/N_0)
with E_s = 1 is right; decision boundaries at ±2, 0 × 1/√10 for 16-QAM are right; BER formula matches the lesson's.

### src/widgets/comms/hamming-syndrome.tsx (error-correction)
- Readout "Decoded message": "WRONG" → "wrong". Its other state is "correct"; the capitals shout, which is outside the
  voice of AUTHORING §3.
- Check-row labels "s1 = 0", "s2 = …", "s4 = …" (both layouts) → "s₁ = 0", "s₂ = …", "s₄ = …" (template now indexes
  `["₁", "₂", "₄"]` instead of `[1, 2, 4]`). The same rows say "p₁", the readout typesets s₄s₂s₁, the lesson writes $s_1$;
  AUTHORING §7: "Text in SVG is plain text. Use unicode for symbols (… `v₀`, `m₀` …)".
- Checked: message 1011 encodes to 0110011, the lesson's example codeword.

### src/widgets/comms/array-factor.tsx (antennas)
- "Phase step per element" and "Grating lobes at" printed `toFixed(0)`, so a hyphen for every negative value (steer to
  −30°: "-90"), and "-0" at spacing 2.00, steer 30° (β = −5.7e-14, lobe at −3e-15°). Now
  `String(Math.round(x)).replace("-", "−")`: a real minus, and 0 instead of −0.
- Checked: defaults (N 8, d/λ 0.5, 30°) give β = 90° (the lesson's example), beamwidth 14.9° (lesson's 51°λ/(Nd cos θ₀)
  gives 14.7°), one beam, no grating lobe.

### src/widgets/comms/_comms2-link.ts
Read, nothing wrong in the text. Presets reproduce the lesson's three tables: LEO C/N₀ 89.5, margin 5.5; GEO C/N₀ 85.5,
margin 6.5; Voyager path loss 318.5, C −186.5 dBW, C/N₀ 29.1, rate at 0 dB margin 286 bit/s (the DSN lesson's "about 144 bit/s at 160 AU with a 3 dB margin" is the
same link: 286 / 2 = 143), light time 22.2 h (lesson table: 22 h).

### src/widgets/comms/link-budget-calculator.tsx (link-budget, deep-space-network)
- Every number in the waterfall and four read-outs (EIRP, G/T, C/N₀, Margin) printed negatives with a hyphen; the
  default chart shows "-4.0", "-318.5", "-186.5", "-22.0", "-4.5". Added `.replace("-", "−")` to those `toFixed(1)` strings
  (Path loss is always positive and is unchanged).
- Caption "Gains (green) point up, losses (red) point down" → "Gains (green) add, losses (red) subtract". Under 520 px
  the chart is drawn sideways (one row per line), where nothing points up or down.
- Checked the DSN lesson's instructions: "rate at 0 dB margin" and the light time are read-outs; 74.3 → 68 dBi costs
  6.3 dB, a rate ×0.23.

### src/widgets/comms/laser-pump-threshold.tsx (laser-physics)
- Caption "fills until the gain just beats the cavity loss" → "just matches". The tick marks threshold, where gain
  equals loss; the lesson: "the gain … falls until it's back at exactly γ_th"; recap: "threshold is where round-trip gain
  equals round-trip loss".
- Caption "all the extra pump power leaves as laser light" → "all the extra pumping goes into laser light". Power cannot
  all leave as laser light: the figure itself draws the "fast, no light" decays (the quantum defect). The lesson says
  "each extra watt of pump goes into laser light instead, with an efficiency that depends on the design". The model's
  slope of 1 is one laser photon per extra excitation, which the new words describe.

### src/widgets/comms/_laser-terminal-model.ts, _laser-terminal-geometry.ts
Read, nothing wrong in the text (the geometry draws no lettering; the drawn path relay → FSM → dichroic → beam splitter →
quad cell / fiber, laser into the dichroic, matches the caption).

### src/widgets/comms/laser-terminal.tsx (optical-comms)
- Readout "Power on a 40 cm receiver" → "Fraction of the beam on a 40 cm receiver". It shows a pure number
  (2.7 × 10⁻⁹ at the default), the fraction of the transmitted power, with no unit; "power" invites reading it as watts.
  "Fraction of the beam" is the lesson's phrase.
- Checked defaults (10 cm, Moon, 6 µrad): θ 9.9 µrad, spot 7.59 km (lesson 7.6 km), fraction 5.56e-9 × e^(−0.739) =
  2.7 × 10⁻⁹, loss 8.686 × (6/9.87)² = 3.2 dB, point-ahead 2 × 1.0/c = 7 µrad. LEO gives 51 µrad (lesson 51).

### src/widgets/comms/gnss-clock-bias.tsx (gnss)
Read, nothing wrong. Checked the least-squares fit by brute-force search: spread, bias 0 → misfit 17.96, error 1.76;
clustered, bias 17 → misfit 0.030 (shown "good") but error 1.04 (shown "bad"), which is the caption's point.

### src/widgets/comms/latency-by-route.tsx (satellite-networks)
- Caption "Slide the route length" → "Slide the ground distance". The slider is "Ground distance" (great-circle d); in
  this figure and lesson the route (cable) length is f·d, so "route length" named the wrong thing.
- Checked defaults: fiber 38.8 ms, LEO 29.1 ms, GEO 239 ms, crossover 2,576 km (lesson "about 2,600 km").

### src/widgets/comms/_network-model-truth.ts, _network-model-geometry.ts
Read, nothing wrong in the text (geometry has no lettering; mask stops sit at ±λc as the caption says).

### src/widgets/comms/network-model.tsx (satellite-networks)
- Caption "with the gateway near it usually goes up" → "with the gateway near, it usually goes up" (read as "near it").
- Checked initial read-outs: elevation 66°, slant 597 km, 2.0 + 0 + 3.6 ms, 5.6 ms, next handover 2 min 46 s, fiber
  4.3 ms; near gateway is a bent pipe 66 % of the time ("usually"), far gateway needs 1 or 2 hops.

## For the editor

1. **Plot tick labels print hyphens for negative numbers** (src/widgets/lib/Plot.tsx `tickLabel`, line 121:
   `String(Number(v.toPrecision(4)))`, also the hover value at line 543). Every figure with a negative axis shows "-40",
   "-90", "-6": here array-factor (both axes) and comms1-pulse-spectrum (time and amplitude). A `.replace("-", "−")` in
   `tickLabel` would fix the whole book. Not mine to change.
2. **network-model caption, "each satellite serves the house for about {PASS} s" (270 s).** PASS (269 s) is the time
   above the mask, but the model hands over every SPACING/RATE = 16.36°/0.0628°/s = 260 s (the next satellite rises 0.55°
   before the old one sets), and the figure's own "Next handover" read-out starts at 4 min 20 s. Either compute the
   caption from SPACING / RATE, or reword to "each satellite stays above the mask for about 270 s".
3. **Crosslink length differs between two figures.** laser-terminal's link "LEO crosslink, 1,977 km" is the *arc*
   2π·6921/22 = 1,976.6 km (also the optical-comms problem `photons-per-bit`, R: 1977); network-model's CROSSLINK_KM is the
   chord, 1,969.9 km, which is the distance a laser travels. laser-terminal also uses 6378.137 km for the speed of the same
   shell. 0.35 %, invisible in the read-outs, but the chord is the right number.
4. **link-budget-calculator caption: "The path-loss bar usually dwarfs everything else".** The "÷ N₀" bar is +207 to +216
   in every preset: larger than the path loss in LEO (175.3), equal in GEO (205.6), two thirds of it for Voyager (318.5).
   Suggest "dwarfs every other loss".
5. **link-budget-calculator "−0.0".** With the hyphen fixed, a margin between −0.05 and 0 dB now prints "−0.0" (the
   house rule is no −0.0); fixing it needs rounding before `toFixed`, which is logic.
6. **link-budget-calculator EIRP for the LEO preset reads 15.0 dBW**, while the link-budget lesson ("Feed it through a line that loses 1 dB into an
   8 dBi antenna and the EIRP is 7 + 8 − 1 = 14 dBW") gives 14 dBW for the same satellite: the figure puts the 1 dB line loss into "Other losses", not into EIRP.
   Harmless, but a careful reader will see 15 against 14.
7. `_comms2-link.ts` `fmtRate` uses `toPrecision(3)`, which for rates below 1e-6 bit/s prints "1.07e-13 bit/s" (reached
   only at 4e10 km with every other slider at its worst). Edge case.

Taste, left as they are (not certainly wrong):
- link-budget-calculator: "Tx antenna gain"/"Rx antenna gain" next to a spelled-out "Transmitter power"; "Rx" is never
  defined in the book, and the DSN lesson tells the reader to "set the receive gain to 68 dBi". "Transmit/Receive antenna
  gain" would match the lesson. Title "A link budget, add by add" reads oddly ("line by line"?). "System noise temp".
- latency-by-route caption "a fixed 4h of climbing" in plain text can read as four hours; the lesson has $4h$.
- laser-terminal caption: "quad-cell detector" where the lesson says "quadrant detector"; "2v sin(φ/2)" with v and φ
  undefined in the figure (φ = 360°/22, v = 7.6 km/s).
- comms1-capacity read-out unit "dB min" for the E_b/N_0 at capacity: right, but terse.
- optical-comms lesson ("Here's such a terminal with its cover off… then add a pointing error") says to add one, but the figure starts with 6 µrad already.
- laser-physics lesson, the sentence before the pump figure: "every extra bit of pump comes out as laser light instead"
  has the same overstatement I corrected in the figure (the quantum defect and the lesson's own "with an efficiency that
  depends on the design" a few paragraphs later). Suggest "every extra bit of pumping goes into laser light instead".

## Checks
- `bun run typecheck`: passes (exit 0, no errors in any file).
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 130 pass, 0 fail. No test quotes
  any text I changed (qa-widgets-b pins `fractionText`/`lengthText` from _laser-terminal-model, which I did not touch).
- Also ran tests/laser-terminal.test.ts and tests/network-model.test.ts: 9 pass, 0 fail.
- Rendered the edited figures server-side: the link budget at all three presets now shows no hyphen-minus number
  (LEO "−175.3", GEO "−205.6", Voyager "−318.5"); array-factor at spacing 2, steer 30° shows "Grating lobes at −90°, −30°,
  0°, 90°" and phase step "0" (were "-0°" and "-0"); Hamming rows read "s₁ = 0 s₂ = 0 s₄ = 0".
- The only hyphen-minus numbers left in any rendered comms figure are Plot tick labels (array-factor "-80 … -10",
  pulse-spectrum "-6 -4 -2", "-1"), which come from src/widgets/lib/Plot.tsx (item 1 above).
