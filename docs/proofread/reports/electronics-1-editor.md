# Editor: electronics-1 (paused on request; batch passes `bun run check --part electronics`, 0 errors, 0 warnings)

## SETTLED (file, line, change)

Open items (6 of 7 settled; 1 needed no change):
- 01-charge-voltage-current.md L224: new paragraph in "Power and heat" teaching that mAh is a charge (1 mAh = 3.6 C), before `battery-runtime`.
- 02-lab-bench-basics.md L222: the 1 Ω "voltmeter" sentence now says what happens on this circuit (straight across the supply: the ammeter trap; 5 A and 25 W from an ideal source, a USB supply's protection drags the reading to nearly zero).
- 03-kirchhoff-dividers.md L32: "So is the flight computer's battery monitor" (false: it's two resistors) → "The flight computer's battery monitor is the same idea".
- 04-circuit-analysis.md L81: "turned into small resistors" → "turned into resistors" (an inductor's companion resistor L/Δt is large).
- 07-ac-impedance-filters.md L351: 150 nF kept, now "Capacitors are mostly sold in the coarser E12 and E6 series, which suit their wider tolerances, and there the nearest value is 150 nF." Later numbers unchanged and rechecked.
- 08-lab-rc-filters.md L248: scope/generator suggestion now uses the listed 10 kΩ and 1 µF (drive the D9 jumper's free end with a 0–2 V sine, skip A1), so it agrees with the parts list, the measure labels and the think at L257.
- 08-lab-rc-filters.md sketch 0.98τ note: no change needed.

Printed equations false by a power of ten (8 found beyond the first reader's nine, all fixed by adding units; the nine re-checked in samples and print right):
- 01-charge-voltage-current.md L265 (`resistor-rating` solution); 03-kirchhoff-dividers.md L220; 04-circuit-analysis.md L360; 05-capacitors-rc.md L198; 06-inductors-rlc.md L51, L187, L368; 07-ac-impedance-filters.md L349.

Other fixes:
- 08-lab-rc-filters.md L32: card names "Simulate it"/"Build it" → "In the simulator"/"On the bench" (step 4's bench card is "Check it").
- 05-capacitors-rc.md L191 and 08-lab-rc-filters.md L177: control label quoted in full, "Switch to ground (discharge)".

Problems moved: none (all placements checked; the first reader's move of `loaded-output` is right).

## NOT DONE

- 07-ac-impedance-filters.md, problem `why-low-pass` (end of "A filter for the accelerometer"): placement left undecided. Its rubric draws on "Sinusoids as phasors" (L52), "The RC low-pass" and "Decibels and Bode plots"; if it must move, "Decibels and Bode plots" is the best single home.
- BRIEF2 item 5 (several prompts, one solution): my own pass not done. 18 problems have `prompts:` (charge-voltage-current: ground-confusion, ohms-current; lab-bench-basics: led-resistor-size; kirchhoff-dividers: kvl-find, thermistor-divider; capacitors-rc: charge-from-cv, vc-after-t, stored-energy, decoupling-why; inductors-rlc: inductor-voltage-ramp, flyback-explain, resonant-frequency-lc, q-factor; ac-impedance-filters: capacitor-reactance, corner-frequency, ratio-to-db, why-low-pass; lab-rc-filters: predict-tau). The first reader checked them and fixed four (ground-confusion, decoupling-why, flyback-explain, why-low-pass); the other 14 still want an editor's read of each solution under each prompt.
- Figure note from the parent (breadboard current readout, RC time axis, Ohm's-law caption): no report or diff shows those changes (breadboard-map.tsx, rc-charge.ts, battery-resistor.ts unchanged; fig-electronics.md and fig-electronics-editor.md don't mention them). I checked every label and number my lessons quote against the current figure code; the only mismatch was the "Switch to ground (discharge)" label, fixed. If those figure changes land later, re-check lab-bench-basics (breadboard step, L54–68), capacitors-rc L191 and lab-rc-filters L177 (rc-charge), charge-voltage-current L101 (battery-resistor).
- Style only, left: lab-rc-filters writes "63 %" with a space (31 times), the other lessons "63%".

Details per lesson follow.

## charge-voltage-current

Open item: problem `battery-runtime` (in "Power and heat") rests on "a milliamp-hour is a charge", which only its hint taught.
- Decided: the section now teaches it before the problems. New paragraph after the LiPo example (L224, before `power-forms`): a pack's capacity in mAh is a current times a time, so a charge, $1\,\text{mAh} = 10^{-3}\,\text{A} \times 3600\,\text{s} = 3.6\,\text{C}$, and charge divided by the load's current is the running time. How I know it was missing: grep of content/ for mAh/amp-hour finds the idea taught only in actuators-power (L271, part 7 lesson 19), long after this lesson. The problem stays where it is (it uses $I = V/R$ and $P = VI$ from this section too).

Other fixes:
- L265 (problem `resistor-rating` solution), the same kind as the nine first-reader fixes: "$\frac{3.3^2}{1000} = 10.9\,\text{mW}$" was false as written by 1000. Now "$\frac{(3.3\,\text{V})^2}{1000\,\Omega} = 10.9\,\text{mW}$". Sampled after the edit: prints right.

Checked, no change: the first reader's `pick-e12` fix (L387) prints "9 V/5600 Ω = 1.61 mA". Placement: all 8 problems in the section that teaches them. Quick: one (`ohms-current`). No raw subscripts outside math.

## lab-bench-basics

Open item: L222 (think answer) "A 1 Ω "voltmeter" would short the resistor out and read nearly zero."
- Decided: false on this lab's circuit. The think is about "the 1 kΩ circuit of the last two steps", which is a 1 kΩ resistor straight across the 5 V supply (L136, L146, L152), so a meter across the resistor is across the supply: the ammeter trap of L83. What it would do: with the simulator's ideal battery it reads 5 V but takes $5\,\text{V}/1\,\Omega = 5\,\text{A}$ and 25 W (the same numbers the `ammeter-placement` step shows); on the bench a USB port or the board's fuse holds the current to around half an amp (L47), so the supply collapses and the reading falls to about 0.5 V or less, nearly zero. Now: "A 1 Ω "voltmeter" would try to take a thousand times the resistor's current. It would also be sitting straight across the supply, as the resistor is, so it's the ammeter trap again: an ideal 5 V source would drive 5 A through it and heat it with 25 W, and a real USB supply's protection would cut in and drag the reading down to nearly zero." (5 A against 5 mA is the factor of a thousand.)

Checked, no change: the first reader's fixes at L208 ("9 V/1000 Ω = 9.000 mA", "9 V/(1000 + 0.5) Ω") and L333 ("(4.95 − 1.9) V/330 Ω = 9.24 mA") print right in samples. Placement: all 5 problems fine; `ammeter-burden` is pointed at as "a problem on it in this lesson's practice" (L186), which is true. Quick: one (`tolerance-check`).

## kirchhoff-dividers

Open item: L32 "The whole check is three resistors and one voltage reading. So is the flight computer's battery monitor, …" (first reader: taste).
- Decided: not taste, it's false as written. "So is" claims the monitor is three resistors and a reading too, and the lesson's own monitor (example (a), L214) is two resistors, 18 kΩ over 10 kΩ; the thermistor input is two (L252) and the valve potentiometer is one strip with a wiper (L256). Now "The flight computer's battery monitor is the same idea, and so are its tank-temperature input and the position sensor on a valve." The next sentence ("Every one of them is a voltage divider") says what the idea is.

Other fixes:
- L220 (example (b)), the power-of-ten kind: "$3.3 \times \frac{2}{10{,}000 + 2} \approx 0.66\,\text{mV}$" was false as written by 1000. Now "$3.3\,\text{V} \times \dots \approx 0.66\,\text{mV}$".

Checked, no change: the first reader's fix at L166 ("9 V/907.5 Ω = 9.92 mA") prints right. Their move of `loaded-output` into "Loading" is right (it puts $R_L$ in parallel with $R_2$, which is what "Loading" teaches). Every other problem sits in the section that teaches it (`thermistor-divider` and `monitor-design` in "Two dividers on a flight computer", where the reading of a resistive sensor and the monitor design are taught). L233 points at the practice, not the reading: true. Quick: within the limit.

## circuit-analysis

Open item: L81 "Capacitors and inductors are turned into small resistors and sources at each time step."
- Decided: "small" is wrong for the inductor; deleted it ("turned into resistors and sources at each time step"). How I know: in the course's own simulator (src/widgets/electronics/sim/engine.ts) a capacitor is stamped as a conductance $C\,a_0$ with $a_0 = 1/\Delta t$ (backward Euler; 1.5/Δt for BDF2), a resistor $\Delta t/C$, small; an inductor's branch equation carries $L\,a_0$, a resistance $L/\Delta t$, large for a small step. Both are a resistor plus a source, so the sentence without "small" is true of both.

Other fixes:
- L360 (prose after the bridge figure), the power-of-ten kind: "$5 \times 0.001/4 = 1.25\,\text{mV}$" was false as written by 1000 (it's 0.00125). Now "$5\,\text{V} \times 0.001/4 = 1.25\,\text{mV}$". The −1.25 mV it's compared with: $V_b = 5 \times 1001/2001 = 2.50125\,\text{V}$ against $V_a = 2.5\,\text{V}$, so $V_{ab} = -1.25\,\text{mV}$, as stated.

Checked, no change: the kilohm-and-milliamp arithmetic (L64–78, "(12 − 6)/1 = 6 mA", "2.5 mS", "12/R_1 = 12 mA") and "6.83²/3.3 = 14.1 mW" (L171) are bare numbers in kΩ, mA and mW under the convention the lesson states (L50, L76), so they read right. Placement: all 7 problems fine. Quick: one.

## capacitors-rc

No open items.

Fixes:
- L198 (power-on delay example), the power-of-ten kind: "$\tau = RC = 47{,}000 \times 1\times10^{-6} = 47\,\text{ms}$" was false as written by 1000 (it's 0.047). Now "$47{,}000\,\Omega \times 1\times10^{-6}\,\text{F} = 47\,\text{ms}$". (L204, "$47 \times 1.204 \approx 57\,\text{ms}$", is in milliseconds already and reads right.)
- L191 (figure label): "untick "Switch to ground"" quoted part of the control's label; the `rc-charge` preset's control is "Switch to ground (discharge)" (src/widgets/electronics/circuits/rc-charge.ts). Now quoted in full. The rest of L191 matches the preset: S1 starts on ground (`closed: true`), B1 5 V, R1 10 kΩ, C1 100 µF, so τ = 1 s, 3.16 V at 1 s, 4.97 V at 5 s, 0.5 mA at the start.

Checked, no change: the first reader's fixes at L316 and L375 print right in samples ("½ × 4700×10⁻⁶ F × (8 V)² = 150 mJ"; "20×10⁻³ s/(19.23 Ω × …)"); other unit arithmetic (L118–122 "100×10⁻⁶ F × 0.440×10³ V/s = 44.0 mA", L233 and L261 in kΩ × µF = ms) reads right. Placement: all 8 problems fine. Quick: one.

## inductors-rlc

No open items.

Fixes, all the power-of-ten kind (bare SI numbers on the left, a prefixed unit on the right):
- L51 (air-core solenoid): "$L = 4\pi\times10^{-7} \times 10^6 \times 10^{-4}/0.05 \approx 2.5\,\text{mH}$" (the left is 0.0025). Now "$4\pi\times10^{-7}\,\text{H/m} \times 10^6 \times 10^{-4}\,\text{m}^2/0.05\,\text{m} \approx 2.5\,\text{mH}$" ($N^2 = 10^6$ is a pure number; H/m × m²/m = H; 2.51 mH).
- L187 (`rl-kick` prediction): "$0.12 \times 10{,}000 = 1.2\,\text{kV}$" (the left is 1200). Now "$0.12\,\text{A} \times 10{,}000\,\Omega = 1.2\,\text{kV}$".
- L368 (example "Predicting the ringing"): "$f_0 = 10^4/2\pi \approx 1.59\,\text{kHz}$" (the left is 1592). Now "$f_0 = (10^4\,\text{rad/s})/2\pi \approx 1.59\,\text{kHz}$".

Checked, no change: the first reader's fixes at L141, L168 and L459 print right in samples. L88 ("$10^{-8} \times 10^{8} = 1\,\text{V}$"), L370 ("$\sqrt{10^{-6}/10^{-2}} = 0.01\,\text{S}$") and L463 ("$N = f_d\,t_e$" in Hz × s) are bare SI and read right. Placement: all 8 problems fine. Quick: one.

## ac-impedance-filters

Open item: L351 "The nearest standard value is 150 nF" for 159 nF, while E24 (taught in charge-voltage-current L346) has 160 nF.
- Decided: keep 150 nF and say which series. Capacitors are mostly made in E12 and E6 (IEC 60063 pairs E6 with ±20%, E12 with ±10%, E24 with ±5%; Wikipedia's E-series article: most electrolytics are made in E6 or E12), and the course itself teaches that a series' step is matched to the parts' tolerance (charge-voltage-current L355) and gives capacitor tolerances of ±10% (ceramic) and ±20% (electrolytic) (lab-rc-filters L398–399, capacitors-rc L342). In E12 the neighbors of 159 nF are 150 and 180 nF, in E6 150 and 220 nF, so 150 nF is nearest in both. Now: "You can't buy 159 nF. Capacitors are mostly sold in the coarser E12 and E6 series, which suit their wider tolerances, and there the nearest value is 150 nF. With that the corner lands at …". Keeping 150 nF keeps every later number; recomputed: $f_c = 106.1\,\text{Hz}$; at 20 Hz $f/f_c = 0.189$, $|H| = 0.983$ (−0.15 dB), −10.7°; at 2 kHz $f/f_c = 18.9$, $|H| = 0.053$ (−25.5 dB). All as printed.

Other fixes:
- L349, the power-of-ten kind: "$\frac{1}{2\pi \times 10^4 \times 100} = 159\,\text{nF}$" (the left is 1.59×10⁻⁷). Now "$\frac{1}{2\pi \times 10^4\,\Omega \times 100\,\text{Hz}} = 159\,\text{nF}$".

Left:
- Problem `why-low-pass` (end of "A filter for the accelerometer"): its rubric draws on three sections, "Sinusoids as phasors" ($dv/dt = i/C$, L52), "The RC low-pass" (the capacitor can't keep up; the lag from the phasor triangle) and "Decibels and Bode plots" ($|H| \approx f_c/f$, −20 dB per decade, phase to −90°). No one section teaches it, so I left it where it is, in the section that draws the lesson together. If it must move, "Decibels and Bode plots" is the best single home (it has the −20 dB per decade that the second prompt names).

Checked, no change: other numbers in prose (995 Hz, the table 0.96/0.71/0.31/0.10, 0.29, 92%, −3.0 dB, ±15%, 6°) as the first reader recomputed. Placement of the other 7 problems fine. Quick: one.

## lab-rc-filters

Open item 1: L248 "If you have a function generator and a scope, use the simulator's values instead (1.6 kΩ and 100 nF) …", neither part on the parts list (L36–42).
- Decided: changed the suggestion, not the list, so that it uses the parts the list already has. Adding 1.6 kΩ and 100 nF would have left a second fault: a reader who did that "instead" gets a corner near 995 Hz, but the two measure fields below are labeled "(10 kΩ, 1 µF)" and "|H| at 100 Hz", the think at L257 says "You measured |H| at 100 Hz and got about 0.16", and step 4 measures the 10 kΩ and 1 µF parts. Simply driving the existing circuit with a 1 V sine was not safe to suggest either: it would fight pin D9, put −1 V on A1 (the warning at L58 allows 0 V to the supply only), and reverse-bias the 1 µF if it's an electrolytic (the list allows that). Now: "If you have a function generator and a scope, you can skip the uploads and the **A1** jumper. Unplug the jumper from pin **D9** and drive its free end from the generator, with the generator's ground on the − rail. Set it to a sine that swings from 0 to 2 V (a 1 V amplitude on a 1 V offset, so nothing goes below 0 V), and compare the amplitudes at the two ends of the resistor on the scope's two channels. Put the jumper back in D9 afterward." The parts list's optional line ("an oscilloscope and a function generator, which make steps 2 and 3 quicker") is now true of step 2 as written. (Even a generator that doubles its output into a high-impedance load gives 0 to 4 V, still inside 0–5 V.) This adds bench instructions I could not try on hardware; the parent may prefer the other way (add the two parts to the list and say "as well" instead of "instead").

Open item 2: the sketch's step-response timer reports about 0.98τ (first reader's note). Agreed: inside "Expect about 1,000 ms" and the 760–1,260 ms band, nothing to change.

Other fixes:
- L32 (reference), the same fault the first reader fixed in lab-bench-basics: "**Simulate it** needs nothing but this page … **Build it** does the same thing on real hardware" named a card title that step 4 doesn't use (its bench card is "Check it", L410). Now "The one marked **In the simulator** … The one marked **On the bench** …", the labels the app prints on every card (src/app/content/Blocks.tsx L117–118).
- L177 (figure label): "untick "Switch to ground"" now quotes the `rc-charge` control in full, "Switch to ground (discharge)" (as in capacitors-rc L191).

Checked, no change: the unit arithmetic in prose and problems (L170 and L227 kΩ × µF = ms; L244 "1/(2π × 10 kΩ × 1 µF) = 15.9 Hz"; L292 and L357 "… V = 255 mV"; L382 "1.25/(980 × 20×10⁻³) s = 63.8 ms" in a sample; L440–442 in ms) reads right. The `pwm-rc-filter` readout was renamed in the figure code from "Ripple (pk–pk)" to "Ripple (peak-to-peak)" and its duty readout from "50 %" to "50%"; the lesson quotes neither label, and "the duty slider from 50 % to 25 %" (L312) still names the right values. Placement: all 6 problems fine. Quick: one.

Left (style, not wrong): this lab writes percentages with a space ("63 %", 31 times) where the other seven lessons write "63%". No rule in AUTHORING says which; not changed.
