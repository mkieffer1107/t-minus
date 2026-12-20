# Proofread: electronics-1

## charge-voltage-current
Read: all (prose, both figures' captions and alt text against the SVG labels, the circuit-lab preset `battery-resistor` against the text, all 8 problems sampled)
Fixed:
- L78–80 (problem `ground-confusion`, two prompts, one solution): the solution quoted "12 volts on this wire" (only the teammate prompt has it) and "the igniter battery … the meter" (only the multimeter prompt has them). Reworded so it reads right under both: "The voltage on this wire" means relative to the circuit's ground; two unconnected circuits (the igniter battery and flight computer given as the example) float; "the first thing to check is what it was measured against"; then measure against the wire's own circuit's ground (for the igniter, its battery's negative) or tie the grounds. Rubric unchanged.
- L385 (problem `pick-e12` solution): "${{V}}/{{Rbuy}} = {{Iact:3}}\,\text{mA}$" printed e.g. "9/5600 = 1.61 mA", false as written (9/5600 = 0.00161). Now "9 V/5600 Ω = 1.61 mA".
Left for the editor:
- Problem `battery-runtime` (level 3, in "Power and heat") rests on "a milliamp-hour is a charge, time = charge/current", which no section teaches (its hint does). It is a synthesis problem with no clearly better section, so I left it where it is.

## lab-bench-basics
Read: all (prose, all five steps against the presets `ohmmeter`, `battery-resistor`, `ammeter-placement`, `led-resistor` and the `breadboard-map` widget's LED-circuit and Spot-the-mistake layouts; LED numbers re-simulated: 3.16 mA at 1.84 V with 1 kΩ, 14.0 mA at 1.92 V and 3.08 V across R1 with 220 Ω, as the text says; all 5 problems sampled)
Fixed:
- L32 (reference): "**Simulate it** needs nothing but this page, and **Build it** …" named card titles that the first step doesn't use (its cards are "Explore it" and "Probe it"). Now "The one marked **In the simulator** … the one marked **On the bench** …", the labels the app prints on every card (src/app/content/Blocks.tsx).
- L186 (prose pointing at an unseen problem): "it's worth working out how much the meter changes what it measures." was followed by the non-quick `ammeter-burden`. Added "(there's a problem on it in this lesson's practice)".
- L218 (reference): the think block said "the voltmeter of the last step", but the last step was the current measurement. Now "On the 1 kΩ circuit of the last two steps, the voltmeter had …".
- L235 and L343 (reference): KVL was called "the first idea of the next lesson"; kirchhoff-dividers opens with KCL and calls KVL "the second rule". Both now say "one of the two laws the next lesson opens with".
- L208 (problem `ammeter-burden` solution): "$I_0 = 9/1000 = 9.000\,\text{mA}$" (false as written, off by 1000). Units added: "9 V/1000 Ω = 9.000 mA", and the same for $I_1$.
- L333 (problem `led-current-predict` solution): "\frac{4.95 - 1.9}{330} = 9.24 mA", same fault. Now "(4.95 − 1.9) V / 330 Ω = 9.24 mA".
Left for the editor:
- L222 (think block answer): "A 1 Ω "voltmeter" would short the resistor out and read nearly zero." On this particular circuit the resistor sits straight across the supply, so a 1 Ω meter is across the supply too (the ammeter trap of L83). It reads nearly zero only if the supply collapses (a USB port's protection would); an ideal supply would hold 5 V and put 25 W in the meter. A clause like "and here the supply with it, which is the ammeter trap again" would make it right; I left it because it adds content.

## kirchhoff-dividers
Read: all (prose, figure caption and labels, the presets `series-parallel`, `voltage-divider`, `loaded-divider` against the text; every in-prose number recomputed: 2.81 mA / 6.19 V, 3.60 = 2.45 + 1.15 mA / 5.40 V, 0.4 mA and 8 V, 10/28 and 3.00 / 2.14 V, 50 mAh a week, 0.66 mV, 3.0 V, the loading table 4.29 / 3.0 / 0.75 V, 25 Ω over 20 Ω giving 11.1 Ω and 164–176 mA; all 8 problems sampled)
Fixed:
- L233 (prose pointing at an unseen problem): "A thermistor, in the next problem, is …" pointed at `thermistor-divider`, which is not quick. Now "A thermistor, which you'll meet in this lesson's practice, is …".
- L166 (problem `network-req` solution): "\frac{9}{907.5} = 9.92 mA" was false as written (off by 1000). Units added: "9 V / 907.5 Ω = 9.92 mA" (the sentence before already says volts over ohms is amps).
- Moved problem `loaded-output` (unchanged) from the end of "What a divider is for" to the end of "Loading". It asks for a loaded divider's output by putting $R_L$ in parallel with $R_2$, which is exactly what "Loading" teaches; "What a divider is for" teaches the ×10 rule and not powering loads, and keeps `adc-loading-error` and `divider-not-supply`.
Left for the editor:
- L32: "The whole check is three resistors and one voltage reading. So is the flight computer's battery monitor, …" The battery monitor is two resistors, so "So is" is loose. Taste; left.

## circuit-analysis
Read: all (prose, figure labels, presets `superposition-two-sources`, `thevenin-match`, `battery-sag`, `wheatstone-bridge` against the text; recomputed the two-node example (6 V, 3 V, 6 mA), 8.12 = 6.83 + 1.29 V and the 14.1 / 0.5 / 20.0 mW, 6 V behind 2.2 kΩ and 1.875 V, 3.52 A / 3.52 V, 36.3 A / 1.89 V / 67.1 and 65.8 W, 68 W, the Pt1000 numbers (4.8 mV per degree, −119 mV, −1.25 mV) and the bridge expansion; all 7 problems sampled)
Fixed: nothing
Left for the editor:
- L81: "Capacitors and inductors are turned into small resistors and sources at each time step." In the usual companion model the inductor's resistor is $L/\Delta t$, large for a small step, so "small resistors" is true only of the capacitor (if "small" means low resistance). "turned into a resistor and a source" would be safe. Low priority.

## capacitors-rc
Read: all (prose, figure caption, presets `rc-charge` and `capacitor-holdup` against the text; recomputed 63% / 99.3%, 3.16 V and 4.97 V, 0.5 mA, the 57 ms power-on delay, 10 mV decoupling sag, 1000 µF hold-up, and the hold-up simulation: 4.95 V start, 9.5 ms to 4.5 V, 50 ms to 3 V, 45 ms with 4.7 mF; all 8 problems sampled)
Fixed:
- L316 (problem `stored-energy` solution): "½ × 4700×10⁻⁶ × 8² = 150 mJ" (false as written; it is 0.150). Units added: "½ × 4700×10⁻⁶ F × (8 V)² = 150 mJ".
- L375 (problem `holdup-capacitance` solution): "20×10⁻³ / (19.23 × 0.223) = 4660 µF" (false by 10⁶ as written). Units added on the time (s) and the resistance (Ω) in both fractions.
- L394 (problem `decoupling-why`, two prompts, one solution): "The bulk capacitor there only looks after the slow changes" leaned on the bulk capacitor that only the second prompt mentions. Now "A bulk capacitor at the power input only looks after the slow changes."
Left for the editor: nothing

## inductors-rlc
Read: all (prose, table, figure caption and alt text, presets `rl-kick` and `rlc-ring` against the text; recomputed 2.5 mH air-core coil, 1 V trace drop, 76 mA after one τ, 1.2 kV kick and the ~1 kV first sample (backward-Euler step of 2 µs on τ ≈ 9.9 µs), 11.9 V and 12.8 V, 1.59 kHz, ζ = 0.1, Q = 5, 0.73 overshoot and 8.6 V, 200 Ω; re-simulated `rlc-ring`: peak 8.64 V, rising 5 V crossings every 0.63 ms, as stated; all 8 problems sampled)
Fixed:
- L372 (reference): "From the step response of a second-order system in [second-order ODEs](lesson:second-order-odes), the first peak overshoots by … $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$". That lesson does not have the step response or this formula (it says the overshoot figure is derived "in the next lesson"); forced-response derives it (its sections "The step response" and "Overshoot and settling time", L86). Link now "[the forced-response lesson](lesson:forced-response)", the same link the lesson uses at L355.
- L254–256 (problem `flyback-explain`, two prompts, one solution): "When the transistor turns off" had no transistor to refer to under the second prompt, and "A heater is a pure resistance …" came from nowhere under the first. Now "When the transistor that switches it turns off …" and "A resistive load such as a heater stores no energy, so its current just stops when it's switched off, and there's no spike to clamp."
- L141 (prose): "$L/R = 0.1/100 = 1\,\text{ms}$ … $12/100 = 120\,\text{mA}$" (false as written by 1000). Now with units, "0.1 H/100 Ω = 1 ms … 12 V/100 Ω = 120 mA", as L187 already writes the same current.
- L168 (problem `rl-current-after-t` solution): "$V/R = 24/30 = 800.0\,\text{mA}$", same fault; now "24 V/30 Ω = 800.0 mA".
- L459 (problem `ring-cycles` solution): "$t_e = 2 \times 2.2\times10^{-3}/2 = 2.20\,\text{ms}$", same fault; units H and Ω added.
Left for the editor: nothing

## ac-impedance-filters
Read: all (prose, think blocks, the example, rule, recap, both figure captions and alt texts against the SVGs, presets `rc-lowpass` and `rc-highpass`, the `filter-response` widget's defaults, readouts and controls; recomputed the 50 Hz alias of 2,050 Hz at 1 kHz, 995 Hz, the low-pass table 0.96/0.71/0.31/0.10, the high-pass 0.29 at 300 Hz, πf_c/f time constants and the 92% swing (tanh(π/2) = 0.917), −3.0 dB and −20 dB on the widget, 159 nF, 106 Hz, 0.983/−0.15 dB/−10.7°, 0.053/−25.5 dB, the 6° at f_c/10 and the ±15% tolerance; all 8 problems sampled)
Fixed:
- L406 (problem `why-low-pass`, two prompts, one solution): the first prompt asked only why the output shrinks and lags, but the shared solution goes on "To put a number on it … −20 dB" and rubric line 3 grades "a factor 10 per decade, which is 20 dB", which only the second prompt asks for. The first prompt now ends "…as the input frequency rises, and how fast it shrinks well above the corner."
Left for the editor:
- L351 "The nearest standard value is 150 nF" (for 159 nF). True in E12, but the E24 series the course teaches in charge-voltage-current has 160 nF, which is nearer. Perhaps "The nearest common value", or "the nearest E12 value". Low priority.

## lab-rc-filters
Read: all (prose, parts list, breadboard steps, warning, the whole Arduino sketch line by line, think blocks, the four steps with their sim and bench cards against presets `rc-charge`, `rc-lowpass` and `pwm-rc-filter` (labels, defaults, goals, scope windows, the click-to-inspect editing the step 4 card relies on), tables, recap; recomputed 0.5 mA, 760–1,260 ms, 4.8 V → 65.8% → 1.07τ, 15.9 Hz and |H| 0.95/0.70/0.16, 0.016 and −36 dB at 1 kHz, ~9,000 conversions/s, the ripple derivation and 255 mV, τ ln 10 = 0.23 s, 4.9 mV per ADC step, 82/120 µF → 0.82/1.20 s, 115 µF; re-simulated `pwm-rc-filter`: 2.35 V, 253 mV, 54 mV, 25.5 mV, as the text and table say; all 6 problems sampled, and 60 variants of `predict-tau` for number formatting)
Fixed:
- L64 (language): the sketch's header comment "// RC transients & filters — illustrative Arduino C++ …" held the only em dash left anywhere in content/; now a colon.
Left for the editor:
- L248 "If you have a function generator and a scope, use the simulator's values instead (1.6 kΩ and 100 nF)": neither part is on the parts list (L36–42 has only the 10 kΩ resistor and 100 µF, 10 µF and 1 µF capacitors). Add them to the optional line of the list, or drop the suggestion. Low priority.
- The sketch's step-response timer compares with 63.2% of the level measured at the end of a 5τ charge (99.3% of the supply), and the capacitor starts 0.7% up after a 5τ discharge, so it reports about 0.98τ (≈ 982 ms for 1 s). Inside "Expect about 1,000 ms" and the tolerance band, so nothing to change; noted in case anyone compares closely.

## glossary-e1.yaml and glossary-e2.yaml
Read: all 48 entries (term, aka, short, long, see), checked against the lessons; recomputed the E-series ratios, 300 Ω, the 10% sag for $R_L = 10R_{out}$, 36.8/13.5/0.7 %, Q/π cycles, the dB table. Aliases such as `f_0` and `f_c` are typeset by the app (src/app/content/Tex.tsx, `aliasTex`), so they are not raw subscripts; no short has a subscript or power outside `$…$`.
Fixed:
- glossary-e1 L122 (`current-limiting-resistor`, consistency): "$R = 3\,\text{V}/10\,\text{mA} = 300\,\Omega$; the nearest common value is 330 Ω". 270 Ω and 330 Ω are equally far from 300 Ω (and E24 has 300 Ω), and both lessons tell the reader to go *up* to the next value, "not to the nearest one" (charge-voltage-current L379, lab-bench-basics L274). Now "the next common value up is 330 Ω".
- glossary-e2 L191 (`low-pass-filter`, correctness): "above $f_c$ it falls at 20 dB per decade, approaching −90° of lag". A lag of −90° would be a lead; now "approaching 90° of lag" (the phase itself goes to −90°, as the lesson says).
Left for the editor: nothing
