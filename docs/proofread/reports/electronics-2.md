# Proofread report: electronics-2

Batch: diodes, transistors-bjt, transistors-mosfet, lab-transistor-switch, opamps, digital-logic, microcontrollers; glossary-e3.yaml, glossary-e4.yaml.

## diodes
Read: all (frontmatter, prose, both figure captions and alt text, all 7 problems sampled; every quoted simulator number re-run in the circuit-lab solver: LED 9.40 mA/1.897 V, blue 6.14 mA, 0.22→41 mA and +0.27 V over R1's range, Zener 17.56/5.14/12.43 mA and 63.8 mW, Vout 5.09→5.18 V over 7–15 V, rectifier 9.29 V peak/2.84 V mean, 8.52 V mean/1.52 V ripple, 0.17 V at 1000 µF, kick 1,200 V at the instant of opening, 12.78 V clamped, reverse-polarity 0.769 V at 82.3 mA, OR 6.62 V/141 mA and 4.23 V)
Fixed:
- L77 (correctness): "every $V_T$ of forward voltage multiplies the current by another factor of $e$" → "every $nV_T$ …": the sentence reads back the equation just displayed, whose exponent is $V/(nV_T)$; it is only $V_T$ when $n = 1$.
- L394 why-flyback solution (several prompts, one solution): "When the transistor tries to stop it" → "When the transistor that switches the coil tries to stop it": the second prompt (the colleague) never mentions a transistor.
Left for the editor:
- "the right way round" (L342), "a path round the coil" (rubric L392) and "circulate round the coil" (L394) use British "round" where American usage is "around". Not a spelling the checker catches; left as a matter of taste.

## transistors-bjt
Read: all (prose, both figures' captions and alt text, all 7 problems sampled; the load-line widget's model and the npn-switch and emitter-follower presets re-run: 0.67 V / 17.7 µA / 1.77 mA at the default, V_CE 0.070 V at 5 V and 4.7 kΩ; npn-switch 4.31 mA / 1.42 V at 100 kΩ, 0.170 V and forced β 87.7 at 47 kΩ, 0.91 mA / 8.32 mA / 0.065 V at 4.7 kΩ; follower 3.92 V, 3.92 mA, 38.8 µA, and 2.14 V at 100 Ω)
Fixed:
- L53 think answer (correctness): "for an electron there the junction's field points downhill, toward the collector" → "… the junction's field pushes it downhill, toward the collector". The field in the base–collector depletion region points from the n collector to the p base (as the diodes lesson's figure says); it is the force on the electron that points toward the collector.
- L60 figure alt text (language): "the electrons drift across it by diffusion" → "the electrons cross it by diffusion" (drift and diffusion are the two opposite transport mechanisms; the prose says "crosses by diffusion").
- L298 switch-dissipation solution (correctness of the shown equation): "$V_{CE} I_C = 0.2 \times 0.0787 = 15.7\,\text{mW}$" printed a false equality; units added: "$0.2\,\text{V} \times 0.0787\,\text{A} = 15.7\,\text{mW}$".
- L317 pin-or-transistor solution (several prompts, one solution): "the lamp's voltage", "the lamp's 100 mA", "through the lamp" → "load" in all three; the second prompt speaks of "a 100 mA load", never a lamp.
Left for the editor:
- Base-junction dissipation is left out of "the transistor dissipates" in saturation. With forced β ≈ 10 the base adds $V_{BE} I_B \approx 0.07\,I_C$, about as much as $V_{CE(sat)} I_C$. In the example (L227) the simulator's own power figure for Q1 at 4.7 kΩ is 1.19 mW (0.54 mW collector–emitter + 0.65 mW base; circuit-lab's hover "P" sums V×I over all three terminals), not the 0.54 mW the text says the transistor dissipates; and L234's "6.1 mW, more than ten times what it'll dissipate once it's saturated" is about 5× on total power (6.16 vs 1.19 mW), 11× on V_CE·I_C alone. The lesson defines P = V_CE·I_C at L148 (fine in the active region, where the base term is ~0.5%), and switch-dissipation's answer uses it too. Suggested fix if wanted: in L227 say "dissipates only 0.54 mW between collector and emitter, and the base junction adds about 0.7 V × 0.91 mA ≈ 0.65 mW", and change L234's "more than ten times" to "about five times". Not changed because it touches the lesson's model in four places.
- L140 "The widget shows …": reader-facing "widget" (the same cross-file question as engine-cooling:182 and others).
- L90/L92: the diode law is quoted with $I_s$ and the next line has $I_C \approx I_S e^{V_{BE}/V_T}$ (capital S). Standard notation (diode vs transistor saturation current), but a reader may take them for one symbol. Left.

## transistors-mosfet
Read: all (prose, derivation, both figures' captions and alt text, all 8 problems sampled; every simulator number re-run: nmos-led 14.0 mA / 3.9 mV, 13.8 mA at 1.7 V, 2.2 mA at 1.55 V, off at 1.5 V; valve 0.494 A, τ 2.05 ms, drain 12.82 V, < 50 mA after 3.86 ms, trickle 1.20 mA, drain 11.97 V, 0 V with the harness open; pull-down turn-off 0.154–0.158 ms; high side 11.98 V and 23.8 mV at 0.499 A; PWM 0.240 A at 25 %, 0.870 A at 75 %, ripple 0.235 A at 1 kHz and 0.048 A at 5 kHz)
Fixed:
- L14 objective (markup): "R_DS(on)" printed with its underscore → "$R_{DS(on)}$".
- Problems moved (whole blocks, unchanged; verified byte-identical and prose unchanged):
  - conduction-loss (quick) from "Ripple and the body diode" to the end of "Conduction and switching losses" (it tests $I^2R_{DS(on)}$, taught there).
  - switching-loss from "Ripple and the body diode" to the end of "Conduction and switching losses" (it tests $\tfrac12 VI(t_r+t_f)f$, taught there), after conduction-loss.
  - pwm-average-current from "Ripple and the body diode" to the end of "PWM and inductive loads" (it tests $\bar I = DV/R$, taught there).
  pwm-ripple stays in "Ripple and the body diode".
Left for the editor:
- pwm-average-current asks for "the average motor current" of a "motor winding" as $DV/R$. That holds for a stalled motor or a plain R–L load (the simulator's "motor"); a turning motor's back-EMF lowers it, $(DV - E)/R$ (taught later, in actuators-power). The lesson's own prose also says PWM is used "to run a motor at part speed" and then treats the motor as R + L. Low priority; could add "(stalled, so there's no back-EMF)" to the prompt.
- L296: "the controller leaves a brief dead time at each changeover when all the switches are off": dead time is per half-bridge (both switches of one side off); "all" is only true when the whole bridge reverses. Left; a matter of precision.

## lab-transistor-switch
Read: all (frontmatter, parts list, both warnings, all four steps with their sim and bench cards, measure labels, the Arduino sketch, both think blocks, all 6 problems sampled; npn-switch re-run: 9.25 µA / 0.925 mA / 2.62 V at 470 kΩ, 8.32 mA / 0.065 V at 4.7 kΩ; the MOSFET, rl-kick and PWM numbers match the runs listed under transistors-mosfet and diodes)
Fixed:
- L93 (reference): "So the load wants about 8 mA." followed the quick problem, whose variants give 6.4 to 13.6 mA; now "So with our 330 Ω and a green LED, the load wants about 8 mA." ((5 − 2.2 − 0.1)/330 = 8.2 mA.)
- L125 (problem the reader never sees): "The next problem turns your readings into a value of β." → "A problem in this lab's practice turns …" (lab-beta-from-readings is not quick).
- L196 lab-vds-prediction solution (correctness under one variant): "For a real power MOSFET that's below what many meters can resolve …, so a reading of 0.000 to 0.002 V is the right answer" was false when the variant draws 280 mΩ (up to 5.6 mV); now "For a real power MOSFET, with a few tens of milliohms, the drop is below …".
- L313 (reference to something not shown): "slightly low for the reason given in the solution above" pointed at lab-duty-for-current's solution, which the reader doesn't see in the reading; now "slightly low, because the current loses a diode drop in D1 while the switch is off, and a little more in the MOSFET while it's on" (the two causes the MOSFET lesson names; at 75 % they are ≈ 0.019 A and ≈ 0.009 A of the 0.03 A shortfall).
- L340 (problem the reader never sees): "The last problem turns that around" → "The last problem in this lab's practice turns that around" (lab-diagnose is not quick).
- lab-diagnose (several prompts, one solution + correctness + markup):
  - The solution began "Both switches are only partly on. Take the BJT first … Now the MOSFET …" under prompts that each describe one switch; now "Whichever switch it is, it's only partly on. For the BJT, … For the MOSFET, …".
  - The BJT prompt said "and the transistor feels warm". At V_CE = 0.9 V with a 330 Ω + LED load from 5 V the transistor dissipates about 0.9 V × 6.4 mA ≈ 6 mW (at most 14 mW), about 1 to 3 °C above ambient in a TO-92 (≈ 200 °C/W), which nobody can feel. Clause removed, and the solution's last line "In both cases the warm part is the symptom, since a good switch should barely heat at all" → "Either way, the voltage across the switch is the symptom, since a good switch has almost none."
  - Rubric: "a higher V_GS" printed its underscore → "$V_{GS}$".
Left for the editor:
- lab-diagnose sits in the last section, "Speed control with PWM", but tests the BJT section (prompt 1) and the MOSFET section (prompt 2). No single right section, so not moved.
- L174 "The LED stays as it is. What changes is the control side", but the bench card then wires the LED with 220 Ω instead of the BJT step's 330 Ω (and the sim preset changes from green/330 Ω to red/220 Ω). Suggest "The LED stays (with a 220 Ω resistor this time)".
- L27 "A microcontroller pin can source a few tens of milliamps" vs the BJT lesson's "about 20 mA, and often less" and this lab's own lab-diagnose/pin rubric "about 10 mA … at the pin's limit". Not wrong as an absolute maximum, but the three figures read differently.
- L169 "A part from the bottom of the datasheet's β range won't make it": the 2N3904's minimum h_FE at 10 mA is 100, which is what the simulator uses, and the simulator does just saturate (V_CE 0.17 V). True at lower currents (min 70 at 1 mA) or in the cold; left.

## opamps
Read: all
Fixed:
- L109 "Drag **Rf** and **Rg** until the gain is 5 ... Then raise **Input amplitude** and watch the tops of the output flatten at ±12 V." → "Then put the gain back up to 11, raise **Input amplitude**, and watch ...". At gain 5 the slider's 2 V maximum gives at most 10 V (simulated: ±10.00 V with Rf 4k, Rg 1k, 2 V in), so nothing flattens; at gain 11 it clips at ±12.00 V.
- L206 "the 9 V divider of two 10 kΩ resistors from the `loaded-divider` preset" → "the same 9 V divider of two 10 kΩ resistors as in the divider lesson" (the reader never sees preset names; that preset is the widget in kirchhoff-dividers, which L202 links as "the divider lesson").
- L273 "V_out is 3.68 V ... until V_out reaches 3.5 V" → `$V_\text{out}$` both times (the underscore printed).
- L283 run-on "has two problems, it loads the bridge and it needs its resistors matched ..., and both have the same cure." → "has two problems. It loads the bridge, and it needs its resistors matched better than you can buy them loose. Both have the same cure."
- inverting-clip solution: "The output can only reach ±vr V, so V_out = ..." → "..., so it gives the ideal value if that lies between the rails and stops at the rail if it doesn't: V_out = ...". Four of six sampled variants don't clip (e.g. 2.2k/10k, +1 V, ±5 V rails → −4.545 V), and there the old "so" didn't follow.
- why-rules-fail prompt 2 "Is its − input still at virtual ground?" → "Is its − input still at virtual ground, and do its inputs still draw no current?" (the third rubric line, "Rule 2 ... still holds", marked something that prompt never asked).
- Moved why-rules-fail (block unchanged, rest of file byte-identical) from "What a real op-amp will not do" (GBW, offset, output swing) to the end of "Comparators and the rails", where rule 1 failing without feedback or at a rail is taught. Sample confirms section comparators-and-the-rails.
- Checked and right: G = 10.9988 (0.011%, 0.022% at half the gain); 55 µV, 5.4994 V, 0.499945 V; bridge 12.5 mV estimate, 12.44 mV exact; simulator: 5.499 V amplitude at gain 11, buffer holds 4.500 V at RL 1 kΩ and 100 Ω, unbuffered 3.0 V; bridge at ΔR 10 Ω reads 11.84 mV and 3.681 V (= 2.5 + 12.44 mV × 1M/10.5k); comparator high 33.4% of the time at a 1 V threshold, never above 2 V; example 300 and 6.1 mV/N; 1 MHz/300 ≈ 3 kHz; 2 mV × 300 = 0.6 V = a fifth of 3 V; the feedback lesson does use $L_0$ and a rocket standing on its engine.
Left for the editor:
- L375 "The op-amp in the simulator is ideal apart from its output rails" and recap "The simulator models only the rails": the simulated op-amp also has a finite open-loop gain, 10^5 by default (sim/parts.ts "Open-loop gain" def 1e5), so in the lesson's own terms (ideal = A → ∞) it isn't ideal; it's what gives 5.499 V rather than 5.5. Suggest "ideal apart from its finite gain of $10^5$ and its output rails".
- Summary (frontmatter) "the amplifiers, buffers and comparators built that way": comparators are built without feedback. Not a typo, so not changed.
- L73 "Letting $A$ go to infinity leaves us with two rules", then L77 "The second rule isn't about feedback at all": only rule 1 comes from the limit.
- L298 "The ignition spike can go above the motor's rated thrust": the headroom is above the cell's 490 N full load, which the example never ties to the motor's rating.
- L345 "add a little *positive* feedback, called hysteresis": hysteresis is what the positive feedback produces, not the feedback itself.
- L127 figure alt text writes "R_in" and "R_f" (alt can't hold math; a screen reader may read the underscore).

## digital-logic
Read: all
Fixed:
- L128 "Most of its identities look like ordinary algebra and you can guess them. Two don't, and you do have to learn them. They're De Morgan's laws:" → "... Two that don't, and that you do have to learn, are De Morgan's laws:". More than two don't (A + A = A, A·A = A, A + 1 = 1, A + BC = (A + B)(A + C)), and the think block a few lines on uses A·A = A.
- twos-complement-accel solution "... by subtracting 65,536, so the signed value here is {{signed}}." → "... by subtracting 65,536, while values below that stand as they are. So the signed value here is {{signed}}." (cases 07D0 and 0C00 are positive, and the old "so" implied a subtraction).
- why-cmos-cool: prompt 1 now also asks "what it does spend power on", and prompt 2 also asks "what a floating input does to this", so each prompt asks for all three points listed under "A complete answer mentions" (prompt 1 never asked about $CV^2f$, prompt 2 never asked about floating inputs).
- Checked and right: simulator cmos-inverter supply current 0 up to 1.5 V, 1.000 mA at 2.5 V, 0 from 3.5 V; at 2.5 V, Vout settles at 4.0 V coming up and 1.0 V coming down; NAND output 5/5/5/0 V with 14 to 18 pA; pull-up 3.267 V and 0.33 mA, 3.0 V at 100 kΩ, 1.65 V at 1 MΩ; 1.09 mW; (1.8/3.3)² = 0.30; 182 = 0xB6; 0xFC18 = 64,536 → −1000 → −0.488 g, 31.5 g unsigned; 4.096 ms; all six truth-table counts and all seven hex cases; the widget controls named in the text exist (A, B, S, R, "Release S and R together", "Input voltage Vin", "Press the button", "Pull-up R1").
Left for the editor:
- "round" for "around": L111 "the other way round", L278 "ripple round the loop", L287 "all the way round" (as in diodes).
- noise-margin: one variant (V_OH = V_IH = 3.0 V) has a margin of exactly 0, which the solution's "If it's positive ... If it's negative ..." doesn't cover. Harmless.
- L137 "Chip makers build almost everything out of NAND gates": the usual textbook line, but an overstatement for modern standard-cell chips.
- truth-table-count's second hint (about ⊕) is beside the point for five of its six cases.

## microcontrollers
Read: all
Fixed:
- poll-or-interrupt solution: "For the breakwire, a 200 Hz loop ..." → "For a breakwire that has to be timestamped to within 0.1 ms, a 200 Hz loop ..."; "For the IMU, the loop looks once every 2 ms ..." → "For an IMU that produces data at 1 kHz, polled once per 500 Hz loop, the loop looks once every 2 ms ...". Each prompt asks about one case only, so the model answer was referring to details the reader of the other prompt never saw (sampled: prompt 2 shown, answer opened "For the breakwire"); now each paragraph states its own case.
- poll-or-interrupt rubric 1 "Polling responds at best once per loop period (5 ms at 200 Hz, 2 ms at 500 Hz), too slow ..." → "Polling responds at best once per loop period, too slow ..." (same fault: each figure belongs to one prompt).
- Moved adc-code-to-volts (quick; block unchanged, rest of file byte-identical) from after the thrust-stand example in "Resolution isn't accuracy" to the end of "Turning volts into numbers", whose key block teaches exactly code × LSB. pressure-from-counts and adc-bits-needed stay, since they build on the example's volts-to-newtons step. Sample confirms section turning-volts-into-numbers.
- Checked and right: 0.806 mV; 0.23 mV RMS and the q²/12 integral; 1% of 3.3 V = 41 steps ("forty"); example 6.12 mV/N, 0.132 N per count, code 1519 (1519.86 unrounded, 1518.6 from the rounded figures), 0.53 N at 10 bits; 180 Hz at 100 Hz → 20 Hz; widget: 3 bits on 3.3 V = 0.41 V steps, default 40 Hz so 38 Hz shows 2 Hz; 800 and 16,000 duty steps; servo 40,000 ticks, top 39,999, 2,000 positions; 2^32 µs = 71.6 min, 49.7 days; 2^24 µs = 16.8 s; all problem samples; link targets (digital-control does derive the T/2 delay, flight-computers does cover the watchdog, the op-amp example's 490 N → 3.0 V matches).
Left for the editor:
- poll-or-interrupt, prompt 2 ("What goes wrong, and what would you change?") against rubric lines 2 and 3 (an interrupt; what the ISR should do): the model answer also accepts the FIFO, DMA or running the IMU at the loop rate, so a reader who gives one of those is told "a complete answer mentions" an interrupt and an ISR. Needs a decision: narrow prompt 2 to interrupts, or loosen those two rubric lines.
- L277 "Every time round the main loop": "round" for "around", as in diodes and digital-logic.

## glossary-e3.yaml
Read: all (26 entries)
Fixed: nothing
- Checked and right: no raw subscript or caret in any `short` (symbols in `aka` are typeset by the app, see Tex.tsx aliasTex); 25.9 mV and 60 mV per decade; LED 1.9 V red to 3 V blue (same as the simulator); ripple I/(fC); half that for full wave; body diode source to drain; forced β ≈ 10; the simulator's β = 100; square law k/2·(V_GS − V_th)² (the simulator's kp convention, which gives the inverter's 1.0 mA); R_DS(on) ×1.5 at 100 °C; intrinsic silicon about 10^10 cm⁻³.
Left for the editor:
- h-bridge `short` "can be connected across the supply either way round": "round" for "around", as in the lessons.
- Word subscripts are italic here ($V_{out}$, $V_{in}$ in emitter-follower; $V_{supply}$ in pulse-width-modulation; $I_{rms}$ in on-resistance) where the lessons write $V_\text{out}$. AUTHORING §9 has no rule, so left.

## glossary-e4.yaml
Read: all (25 entries)
Fixed: nothing
- Checked and right: no raw subscript or caret in any `short` ("10⁵ to 10⁶" and "LSB/√12" are plain characters); bridge formula V_ex ΔR/(4R) as in the lesson; 1 MHz GBW → 100 kHz at 10, 1 kHz at 1000; 1011₂ = 11, 1011 0110₂ = B6₁₆ = 182; two's complement range; 6.02N + 1.76 dB; PWM frequency and steps formula as in microcontrollers; T/2 sampling delay as in digital-control; Boolean identities (A + AB = A etc.) correct, and they support the digital-logic fix above.
Left for the editor:
- comparator `long` "for any input difference larger than microvolts": with A = 10^5 it takes tens of microvolts to reach a rail (the lesson says "a millivolt ... is already enough"). Loose, not wrong.
- pull-up-resistor `long` "typically 4.7 to 100 kΩ" against the digital-logic lesson's "Values from 4.7 to 47 kΩ suit most buttons". Not a contradiction, but the two ranges differ.
