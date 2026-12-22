# fig-circuits, looked at in every state

## Where I stopped (21 December 2026, 23:00)

**Nowhere: all 39 circuits are finished.** Three readers did them:

- the first twenty, described from here down to "Seen in passing, lesson 09";
- op-amps, logic gates and motors (ten), in "Second half";
- diodes and transistors (nine), the simulator's open items and four circuits with a fault left, in "First half, finished" at the end.

The dark theme: `dark-circuits-1.md` and `dark-fig-circuits.md`.

**What was open at the pause (18:10), and what became of it.** Details in "First half, finished".

- The two readouts a finer time step did not confirm (**Average Vout** of the rectifier, **Average current** of the PWM drive at 20 kHz): both were the simulator's fault, and fixed.
- The off-state readouts, npn-switch VCE 3.70 V and nmos-led-switch VDS 4.18 V: right. The LED keeps the rest.
- The tests: written, with four more.
- The empty bench and the shared controls: looked at.
- The slider that arrow keys could not move, and the "floating" warning that named a supply rail: fixed.
- The four changes wanted in lessons 02, 05 and 08: all made.

**To change the simulator later.** After a change to `sim/` or `_scope.tsx`, run every preset before and after and compare the readouts; that is how the side effects were caught here. My tools for it are in `<scratch>/figs/circuits-1/tools/` (a restart may clear that folder): `lab.ts` runs a preset without a browser and prints what the reader would see, `closing.ts` runs all 39 and reports any message, any goal that ticks by itself and any reading that is not a number, `falsetick.ts` and `falsepwm.ts` jump a slider between settings and look for goals that tick wrongly, `one.ts` works a circuit on the page and photographs it.

**Checks after the last edit:** at the end of this file.

## What was done

The circuit simulator (`circuit-lab.tsx`, `sim/`) and its presets. The first twenty circuits, the ones under lessons 01 to 08 and 11 below, were photographed on a desktop (1280 px) and a phone (390 px), driven with the simulator's own engine through what the caption and the lesson tell the reader to do, and compared sentence by sentence with the lesson.

"Run" below means a headless copy of the lab's own clock (same time step, scope window, statistics, goal test and number formatting), so the numbers are the ones a reader sees.

## The simulator itself

**1. Labels cut off at the frame's edge (coordinator's item).** The drawing's frame was the grid the preset was laid out on; labels were not counted. Cut off before: `diode-or` "RL load 47 Ω" and "Vload 6.62 V" (right), `emitter-follower` "Vin 5.00 V" (left), `opamp-buffer` "RL 10 kΩ" (phone). Now `circuit-lab` counts every part, wire, label and probe tag. The frame widens where a label sticks out, and where the grid would have to be shown reduced (phones, the widest circuits) it closes in on the circuit instead, which makes the lettering larger. Room is kept for the longest reading, so the drawing does not move as numbers change. Checked on all 39 presets at both widths: no label outside its frame, none on a line, and the smallest lettering on a phone is 7.7 px (it was 6.1 px in `bridge-difference-amp`).

**2. The top of a fast spike.** Opening the coil in `rl-kick` showed 1.00 kV; the truth is 0.12 A × 10 kΩ = 1.2 kV. The first reading was taken at the end of the first 2 µs step, by which time the spike had fallen by a sixth. The simulator already solves the instant after a switch flips, so the scope and the statistics are now given that instant too. One extra reading per flip, nothing per step. **Peak voltage** now reads 1.20 kV and the trace reaches it. Run against every switch and slider of every preset: the only other readings it changes are true ones (the inrush into an empty capacitor, the gulp of supply current when the NAND's output rises).

**3. The display floor.** Voltages below 1 µV and currents below 1 nA now read 0 (they were 0.2 µV and 0.2 nA), and powers below 10 nW (1 pW before). A good bench meter resolves about a microvolt and a nanoamp. The power floor is a nanoamp at 10 V, so a part that reads 0 A also reads 0 W; an off MOSFET used to read "0 A" and "144 pW" side by side. Smallest reading any lesson asks for: the microvolts at the op-amp's − input (11 to 50 µV) and on the balanced strain bridge (13 µV), both far above it.

**4. A coil with a steady current read a voltage and a power** (3 µV and 9 µW in the H-bridge), left over from the solver's own 1 µΩ. It now reads 0 V and 0 W.

**5. Labels that named an old value.** A fixed label such as "valve 24 Ω" stayed when the reader changed the part. It now gives way to the new value. Three of these labels sat on parts with their own slider and are now without a number: `pullup-button` R1 "pull-up 10k" → "pull-up"; `servo-brownout` RINT "pack + wires 1.2 Ω" → "pack + wires"; `bridge-difference-amp` VREF "2.5 V ref" → "ref".

**6. Edit mode** showed two dot grids on top of each other, the page's paper and the grid that wires snap to. Only the second is shown now. Placing, tapping, hovering and the inspector were tried at both widths after the frame change.

**7. Words.** "Current only flows round a closed loop" → "around".

**8. The current dots did not show the current.** The caption of `battery-resistor` says "their speed shows the current", and lesson 01 says "watch the dots slow down as $R$ goes up". Their speed was scaled to the largest current of the moment, with a few seconds' delay, so in a one-loop circuit they slowed down and then crept back to full speed while the current stayed where it was. Measured on the page: 9 mA, 74 px/s; at once after setting 1 mA, 10 px/s; seven seconds later 71 px/s, still at 1 mA; battery raised to 19 V, no change. Now the pace is measured against the current the circuit carried before the reader touched it: 80 px/s there, slower for less, faster for more (twice as fast at most). Same test now: 72, then 16 and still 15 after seven seconds, then 29 px/s with the battery raised. Within one picture the branches keep their proportions, as before. After the ammeter's 5 A mistake the 5 mA dots are back at once; they used to stand still for several seconds. `CIRCUITS.md` says so too.

**9. Two wordings.** The LED warning said "above its 30.0 mA rating"; it says 30 mA. A changeover switch's hover said "to t1" or "to t2", names drawn nowhere; it now says "click to flip" (the lever shows the rest).

**10. Thousands commas.** `formatNumber` now writes "1,440"; the lab does not use it. Its read-outs, sliders and scope have their own format, three digits and a prefix ("1.44 kΩ"), so nothing gets wider.

**11. Every sloping trace on the scope was a staircase.** The scope put a vertical bar at each of its 400 samples, from the lowest to the highest value since the last one. That keeps a spike that falls between two samples, but it turned every sine, ramp and ring into steps, plainest in `rlc-ring`. Now an extreme is drawn only where the signal went outside the line between two samples (`_scope.tsx`, used by this figure alone). Slopes are smooth, square edges still look square, and the 1.2 kV spike still shows. The statistics are computed as before.

## Lesson 01, charge-voltage-current

**battery-resistor.** Looked at: first state, R at 9.1 kΩ and 100 kΩ, battery at 0, 1, 19 and 20 V, wide and phone. 9 V / 1 kΩ = 9.00 mA and 81.0 mW as shown; goal reached at 9.1 kΩ (989 µA) or at 1 V, and not at 8.2 or 10 kΩ. At 0 V every read-out is a plain 0. Wrong: the dots (item 8). Every sentence of the lesson is now true.

## Lesson 02, lab-bench-basics

**ohmmeter.** Looked at: first state, RX from 47 Ω to 1 MΩ, S1 closed at several RX, wide and phone. By hand with S1 closed: (1 mA − 5 V/1 kΩ)/(1/1 kΩ + 1/4.7 kΩ) = −3.30 V, as shown. Wrong: the caption has the reader change RX and then promises "the “resistance” reads −3.3 kΩ", which holds only at 4.7 kΩ. Now "a 4.7 kΩ part reads −3.3 kΩ", with quotation marks around the control's name. The lesson has the same slip (see the list at the top).

**battery-resistor** (again), at 5 V: 5.00 V across R1 and across B1, 5.00 mA, 25.0 mW. Agrees.

**ammeter-placement.** First state 5.00 mA and 25.0 µW; the mistake 5.00 A and 25.0 W, "a million times" as the lesson says; goal reached after 0.4 s; flipping back restores 5.00 mA. Agrees.

**led-resistor.** 1 kΩ: 3.16 mA. 220 Ω: 14.0 mA, 1.92 V and 3.08 V, as the lesson says. The warning comes on at 100 Ω (30.4 mA). Blue at 47 Ω: 3.07 V. S1 open: all zero. Agrees. Fault: the warning's "30.0 mA" (item 9).

## Lesson 03, kirchhoff-dividers

**series-parallel.** 2.81 mA and 6.19 V; with R3 in, 3.60 = 2.45 + 1.15 mA and 5.40 V; equal split at R3 = 2.2 kΩ (2.14 mA each, half of 4.29) meets the goal. Every number in the lesson agrees.

**voltage-divider.** 4.50 V; 20 kΩ over 10 kΩ gives 3.00 V and 300 µA; other exact pairs on the slider are 2:1, 2.2:1.1, 2.4:1.2, 3:1.5, 3.6:1.8 and 15:7.5, so the lesson's "find another pair" can be done. Agrees.

**loaded-divider.** The lesson's table (4.5, 4.29, 3.0, 0.75 V) is what the read-out shows. Goal met at 10 kΩ. Agrees.

## Lesson 04, circuit-analysis

**superposition-two-sources.** 8.12, 6.83 and 1.29 V, and 15.0 / 20.0 mW, as the lesson says. By hand: 12/1.7576 = 6.828, (5/2.2)/1.7576 = 1.293, sum 8.121. Goal met by either source at 0. A probe that is never shown had its direction written backwards ("right to left"); corrected in the preset.

**thevenin-match.** VTH 6 V and RTH 2.2 kΩ meet the goal; 6.00 V without loads, 1.88 V on both with them. At RTH 2 kΩ and 2.4 kΩ, B is 2.00 and 1.76 V, so a wrong answer shows. Agrees.

**battery-sag.** 1 Ω: 3.52 A, 3.52 V. 51 mΩ: 36.3 A, 1.89 V, 67.1 W in the load and 65.8 W in the cell. Agrees with every number in the lesson. RL was moved one grid step to the right (it touched "Terminal voltage 3.70 V").

**wheatstone-bridge.** −119 mV; 0 V with R3 at 1.1 kΩ; RT typed as 1.001k with R3 back at 1 kΩ gives −1.25 mV and the label reads 1.001 kΩ; caption's 1.101k gives −1.14 mV, "about a millivolt". Tapped and typed on a phone as well. Agrees. Left: the RT slider steps through standard values, and on its narrow range an arrow key moves it by less than half a step, so the keyboard cannot move it. Mouse, touch and typing work, and nothing asks for that slider.

## Lesson 05, capacitors-rc

**rc-charge.** 3.16 V one second after the flip, 4.97 V after five, current from 0.5 mA, all as the lesson says; discharge after 1 s 1.84 V (37% of 5). Goal met 0.98 s after the flip. Agrees.

**capacitor-holdup.** First state 4.95 V and 49.5 mA. After S1 opens: 4.5 V at 9.6 ms (9.5 by hand; the step is 0.1 ms), 3 V at 50.1 ms; with 4.7 mF, 4.5 V at 44.9 ms. Agrees with every number in the lesson.

## Lesson 06, inductors-rlc

**rl-kick.** Coil on: 120 mA. S1 opened: **Peak voltage** 1.20 kV, held about 4 s, node back to 11.9 V within 100 µs, 1.19 mA through R2. With the diode: peak 12.8 V, and the current falls to 3.3 mA over 2.5 ms. Both goals met by the caption's steps. Changed: caption "jumps to about a kilovolt" → "jumps to 1.2 kV". The lesson already says 1.20 kV, four seconds and 100 µs.

**rlc-ring.** By hand and as measured at the start: peak 8.65 V (8.64), 1.58 kHz (1.58), each cycle 0.532 of the last (0.532); critical at 200 Ω, goal met there. Two changes. The caption gave "≈ 1.6 kHz" for every setting; now "1.6 kHz at first". And the time step went from 5 to 3 µs, because at the fastest corner of the sliders (1 mH, 100 nF, 1 Ω) the step itself damped the ringing: first peak 8.60 V, now 9.40 (theory 9.92); 14.9 kHz, now 15.4 (15.9); each cycle × 0.86, now 0.94 (0.97). At the values the lesson uses nothing changes.

## Lesson 07, ac-impedance-filters

**rc-lowpass, rc-highpass.** Output over input at 200, 300, 995, 1,000, 3,000 and 10,000 Hz agrees with 1/√(1 + (f/fc)²) and its high-pass twin to three figures (0.957, 0.707, 0.315, 0.099; 0.289, 0.707, 0.949, 0.995), so the lesson's 0.96, 0.71, 0.31, 0.10 and 0.29 are what the reader sees. Two things were wrong. The goal could tick at the wrong frequency: after a jump from 200 Hz to 1,743 Hz (true ratio 0.50) the amplitude read-out passes through 0.68–0.74 on its way and stayed there for the one second the goal asked for. It now has to hold for 1.5 s: 39 such jumps, none ticks; the true corner ticks about 5.5 s after the slider stops. And both captions said "≈ 1 kHz" for every setting; now "1 kHz at first".

## Lesson 08, lab-rc-filters

**rc-charge.** 3.16 V at 1.000 s, as the step says. Caption "(1 s here)" → "(1 s for 10 kΩ and 100 µF)", because the sliders change it.

**rc-lowpass.** As above; the lesson's "for a second" needs the change listed at the top.

**pwm-rc-filter.** Start: average 2.51 V, ripple 2.35 V. The lesson's table: 254, 54.0 and 25.4 mV against its 255, 54 and 25. Duty 50% to 25% at 10 kΩ and 10 µF: 90% of the way after 0.227 s, as it says. Goal met. Duty 0% and 100% read a clean 0 and 5.00 V. Wrong: at R = 100 Ω and C = 100 nF the ripple of a 5 V wave read 5.20 V, because the time step was twice RC. The lowest R is now 470 Ω (5.00 V there); 100 Ω would also have asked an Arduino pin for 50 mA.

## Lesson 11, transistors-mosfet (two of its five circuits)

**valve-driver.** Agrees with the lesson: 1.197 mA of trickle with the drain at 11.97 V; 63% of the current at 2.05 ms; 494 mA and 143 mV when on; the drain peaks at 12.8 V on release; below 50 mA after 3.86 ms; 0 V with the harness open. Both goals reachable. Changed: the caption ("carries the coil's current round … above the battery" → "gives the coil's current a way around … above the 12 V supply") and the coil's label ("valve coil" → "coil").

**gate-pulldown.** Agrees: with the pin let go, the gate holds 3.30 V and the valve 494 mA for over a minute; with the pull-down the current is under 1 mA after 154 µs. Both goals reachable, in either order. Changed: CG's label "2 nF gate" is now its value alone, "2 nF". On a phone "B1 3.3 V" stands close beside "RPD 100 kΩ" (3.6 px) without touching; left.

## Labels moved after the sweep

A changeover switch's name sat where the lever swings ("SA A" under it in `cmos-nand`); it now stands between the two contacts (`_schematic.tsx`), in every circuit that has one without touching anything (swept at 390 and 1280 px). `cmos-nand`: the A and B read-outs moved one grid step to clear the supply mark and the ground. `bridge-difference-amp`: the op-amp moved one grid step left, so that "Vout 1.19 mV" clears it on a phone; swept again at 390 px, clear; its numbers are unchanged (2.62 V at 1 Ω, 2.97 V at 4 Ω).

## Seen in passing, lesson 09

**rl-kick** 1.20 kV on opening and 12.8 V with the diode. **reverse-polarity** 0 V reversed; with S2 closed −9.00 V (the old caption's order gave +9.00 V; corrected). **diode-or** 6.62 V and 141 mA; with S1 open 4.23 V and 90.0 mA through D2. All three as the lesson says; their other sentences are still to read.

# Second half: op-amps, logic gates, motors (second reader, 21 December 2026)

**Finished, all ten:** opamp-noninverting, opamp-inverting, opamp-buffer, bridge-difference-amp, opamp-comparator, cmos-inverter, cmos-nand, pullup-button, h-bridge-switches, servo-brownout. None left.

**Changed:** words in five presets (eight faults). No value, part, probe, goal key or goal test was touched.

**How each was looked at.** The first state at 1280 and at 390 px; every slider at both ends and every switch, for labels that touch (clear at both widths); the caption's steps and the goal, on the page; then every sentence of lessons 13, 14 and 19 about it. With the simulator as it stood at 22:46 I ran all ten on the page again: the readings and the goals came out as written below. The comparator's on-times, the 81 jumps, the clipped − input and the capacitor's 63% come from the simulator's engine run without a page. The same circuits in the dark theme: `dark-fig-circuits.md`.

## Lesson 13, opamps

**opamp-noninverting.** 0.5 V in gives 5.50 V out, a gain of 11 (by hand 1 + 10/1 = 11, and 10.9988 with the simulator's open-loop gain of 100,000). 12 kΩ over 3 kΩ gives 2.50 V and the goal ticks after about 6 s, because the amplitude read-outs take four seconds to catch up. The output clips flat at ±12.0 V, from 1.09 V of input at a gain of 11. With the input at 0 every read-out is a plain 0. Agrees with the lesson.

- Changed: caption "a gain of 11 here" → "a gain of 11 at first". It stayed on screen at every other gain.

**opamp-inverting.** 1.10 V out, 2.2 times the input and upside down. Rf 100 kΩ gives 5.00 V and the goal ticks. The − input stays within 50 µV of 0 V, as the lesson says. The goal ticks only for a true gain of 10 (not 9.1, not 11), and no jump between settings ticks it in passing (81 tried). Two changes:

- The caption said without condition that the − input is held at 0 V. At Rf 220 kΩ and Rin 1 kΩ the output is clipped and the − input swings by ±0.44 V (±1.9 V with 2 V in). Added at the end: "All this holds as long as the output stays within its ±12 V rails."
- On a phone two lines broke right after a minus sign, so a line ended in a bare "−". "the − input" now has a no-break space, and "Vout = −(Rf/Rin)·Vin" is now "Vout = −Vin · Rf/Rin", the form the non-inverting caption uses.

**opamp-buffer.** 4.50 V with the load off and at 10 kΩ, 1 kΩ (4.50 mA, goal ticks) and 100 Ω (45.0 mA). The lesson's 3.0 V without the buffer is right: 9 × 5/15. Nothing changed.

**bridge-difference-amp.** Balanced: 13.1 µV and 2.50 V. 10 Ω: 11.8 mV and 3.68 V. 20 Ω: 23.6 mV and 4.85 V. The goal ticks at 8.2 Ω (3.47 V). By hand the bridge alone gives 12.4 mV at 10 Ω; the amplifier's 10 kΩ inputs load it down to 11.8, and the gain from there is 100. Two changes in the caption:

- "adds it to the 2.5 V reference" → "adds it to the reference (2.5 V at first)". The **Reference** slider runs from 0 to 5 V.
- "watch the bridge output (mV) and Vout" → "watch the bridge output and Vout". Below 0.84 Ω the read-out is in µV.

**opamp-comparator.** The LED is lit 32.5% of the time at a threshold of 1 V (33.3% by hand), 22.5% at 1.5 V (23.0% by hand), and never from 2 V up. 8.51 mA when lit. Agrees. Left: the source reads "2 V 500 mHz", the simulator's way of writing 0.5 Hz.

## Lesson 14, digital-logic

**cmos-inverter.** Supply current 0 up to 1.5 V, 810 µA at 2.4 V, 1.00 mA at 2.5 V, 810 µA at 2.6 V, 0 from 3.5 V. The goal ticks from 2.4 to 2.6 V. All as the lesson says, except one sentence (below, "Changes wanted").

**cmos-nand.** Output 5.00, 5.00, 5.00 and 0 V; 0 A of supply current in all four states. The goal ticks with both inputs high. Agrees.

**pullup-button.** 3.27 V open; 0 V and 330 µA pressed; 3.00 V at 100 kΩ, 1.65 V at 1 MΩ, 300 mV at 10 MΩ. Agrees with the lesson's table.

- Changed: caption "Then make R1 huge" → "Then let go of it and make R1 huge". Followed as it was written, the button is still pressed, the pin stays at 0 V, and nothing sags.

## Lesson 19, actuators-power

**h-bridge-switches.** 3.00 A one way (12 V over 4 Ω), −3.00 A with both legs flipped, and the goal ticks. With both legs on the same side the current dies away with a time constant of 0.5 ms and the dots go round through the bridge, as the caption says. Agrees.

**servo-brownout.** 4.31 V with S1 open (1.41 A × 1.2 Ω = 1.69 V below 6 V). With 2.2 mF: 4.87 V. With 1 mF: 4.47 V. The lesson's 4.3, 4.9 and 4.5 V are right, and the capacitor does supply most of the burst (63%). Two changes:

- On closing S1 the lowest supply reads 5.00 mV for about two seconds, because C1 is empty. That looked like a broken figure. Caption "connect the bulk capacitor C1 with S1 and see the dips shrink, then try…" → "connect the bulk capacitor C1 with S1. It is empty, so for a moment it pulls the supply down to zero; once it has charged, the dips shrink. Then try…".
- Goal "Keep the lowest supply voltage above 4.5 V" → "With the capacitor connected, keep the lowest supply voltage above 4.5 V". The goal's test needs S1 closed. With S1 open and the pack at 0.5 Ω the lowest supply is 5.16 V, and the old goal stayed unticked although it was met as written.

## For the first half

**Done since, the last one** (last section of this file, item 17). `circuit-lab.tsx`. On a phone the inspector's readings can break between a letter and its value: "V 1.84 V · I 3.16 mA · P" and, on the next line, "5.81 mW" (`led-resistor`, tap the LED, 390 px).

- In `powerText`. Old: `` `P ${formatLive(p, "W")}` ``. New: `` `P\u00a0${formatLive(p, "W")}` ``
- In `const inspector`. Old: `` `V ${formatLive(selLive.v, "V")} · I ${formatLive(selLive.i, "A")} · `` . New: `` `V\u00a0${formatLive(selLive.v, "V")} · I\u00a0${formatLive(selLive.i, "A")} · ``

**Done.** I had listed five more. The reader of the first half made all five while I was still writing, and I looked at each again on the page:

1. A white LED was near-black in the light theme (`_schematic.tsx`, `LED_FILL`). Now a cool white in both themes.
2. The tooltip's text ran out of its box: over a ground, by 1.7 px at 1280 px and 4.7 px at 390. The box allowed 6.6 px a letter, and a letter is 6.9 px wide. Now 9 px to spare at both widths.
3. An op-amp feeding a load read "P −20.2 mW" where a battery says "delivers". Now "delivers 20.2 mW".
4. On a phone the inspector's ✕ dropped to a line of its own at the left edge. Now it stays at the top right.
5. "Forward voltage at 10 / mA" broke between number and unit in an LED's inspector (`sim/parts.ts`). Now "10 mA" stays together.

Their new backing for the labels in Edit mode (no grid dot between "R1" and "10 kΩ") looks right in both themes too.

## Changes wanted in files that are not mine

`content/07-electronics/14-digital-logic.md`:

- Line 54. On the page Vout stops at 3.99 V coming up to 2.5 V and at 1.00 V coming down, never in between (`electronics-2.md` found the same two values).
  - Old: "the Vout readout can settle almost anywhere between about 1 and 4 V."
  - New: "the Vout readout stops near 4 V if you came up to 2.5 V from below, and near 1 V if you came down to it from above."
- Line 356. The reader has just pressed the button, and it stays pressed.
  - Old: "Raise **Pull-up R1** and see."
  - New: "Let go of the button, raise **Pull-up R1** and see."

## Checks

After the last edit: `bun run typecheck` clean. `tests/widgets.test.tsx`, `tests/circuits.test.ts` and `tests/qa-fig-electronics.test.tsx` 207 pass, `tests/figures.test.ts` 10 pass, no failures. The whole suite was not run.

# First half, finished: the simulator, nine circuits and four old faults (21 December 2026)

**Finished:** half-wave-rectifier, zener-regulator, reverse-polarity, diode-or, npn-switch, emitter-follower, nmos-led-switch, pmos-high-side, mosfet-pwm; the four that were finished but had a fault left (rl-kick, loaded-divider, wheatstone-bridge, battery-resistor); the empty bench. None left.

**Changed:** 28 faults, seventeen of them in the simulator, its drawing code and its guide, eleven in presets. No goal key, part id, prop or file name was touched. One goal's holding time was (`mosfet-pwm`, below).

**How each was looked at.** At 1280 and 390 px: the first state, both ends of every slider, every switch, and the caption's steps in order up to the goal. Every number was worked out by hand or by a separate integration, and every sentence of lessons 06, 09, 10, 11, 12 and 19 about these circuits was compared with the page. Then all of it in the dark theme: `dark-circuits-1.md`.

## The simulator

**1. A PWM drive was on for the wrong share of the time.** This is the first of the two averages left open: **Average current** in `mosfet-pwm` read 227 mA at 20 kHz, against 239 with a finer time step (and 252 at 10 kHz). The time step that held an edge of the square wave gave the gate a voltage between low and high. The MOSFET took that as wholly on or wholly off, so its on-time was rounded to whole steps, and at 20 kHz a cycle has only 25 of them. Now the edge cuts the step in two (`sim/engine.ts`, `waveJump` and `advance`; at most four cuts a step). It reads 239 mA at every frequency from 1 to 20 kHz.

**2. An average counted samples and not time.** This is the second: **Average Vout** in `half-wave-rectifier` read 2.75 V. By hand it's 2.84 V. The samples lie three or four time steps apart, by rounding, and each counted the same. `mean` and `rms` are now integrals over time (`_scope.tsx`). It reads 2.84 V.

**3. An average was taken over a broken number of cycles.** At 100 Hz two screens of `mosfet-pwm` hold less than one cycle, so the average swung between 110 and 365 mA while nothing changed (true: 276). Statistics now cover whole periods of the source, and at least one. They are also right from the first whole period after a restart: the rectifier's average used to wander between 2.6 and 3.8 V for four cycles, and now reads 2.84 V from the end of the first one on.

All 39 presets were run before and after items 1 to 3. Only averages moved: `pwm-rc-filter` 2.51 → 2.50, 3.99 → 4.00 and 2.52 → 2.50 V, `mosfet-pwm` 240 → 239 mA, and the two above.

**4. The trace began a little after the left edge of the scope.** It starts at the edge now.

**5. A supply rail was called floating.** With Q1 taken out of `npn-switch`, the lab said "VCC1, S1, RC, VCC2 are not connected to ground through any part, so their voltages are not defined". A rail stands at its voltage above ground whatever is wired to it. The warning no longer names one (`sim/circuit.ts`). A battery's loop without a ground still gets it.

**6. In Edit mode a grid point inside the lettering read as a minus sign:** "RL·1 kΩ". The points now stop at the edge of the letters, in both themes. This settles the last line of "For the first half" too.

**7. A slider that arrow keys couldn't move** (RT in `wheatstone-bridge`, left alone in the section on lesson 04). Its value is rounded to the standard series, and the thumb jumped back with it. The thumb now stays where it was put: 1.1 → 1.2 kΩ on the fifth press, 1.3 kΩ on the twelfth. It was the only slider of the 39 presets that stuck.

**8. A number and its unit could part at the end of a line** ("290 / Ω"). The lab now holds them together in captions, goals, messages and the inspector.

**9. The empty bench and the stock caption said only "hover over".** On a phone nothing hovers. Now "hover over anything, or tap a part, to read it" and "Hover over parts, or tap them, to read voltages and currents".

**10 to 14, the five asked for under "For the first half".** All done as written there, and looked at on the page in both themes:

- The white LED is a cool white.
- The tooltip's box is as wide as its text. The ground's line now ends 12.6 px inside it at 1280 px.
- An op-amp that feeds a load "delivers 2.02 mW". The inspector uses the same word as the tooltip, for batteries too; it used to say "P −81.0 mW".
- The inspector's ✕ stays at the top right on a phone.
- "10 mA" stays in one piece in the LED's inspector.

**15. A yellow LED was brown on paper,** next to the white one. Old `yellow: C.warn,`; new ``yellow: `color-mix(in oklab, ${C.warn} 35%, gold)`,``. Yellow in both themes, and still different from orange.

**16. `CIRCUITS.md` said the opposite of items 1 to 3** ("exact on average", "the window must contain at least one period"). It now says what the simulator does.

**17. A letter could part from its value in the inspector on a phone** ("P" / "5.81 mW"), the other reader's last request. V, I and P now stay with their numbers. Seen at 390 px on an LED, a transistor and an op-amp, and on the LED in the dark theme.

**The empty bench.** Built on the page from nothing: a battery, a resistor, wires, a ground. Every message on the way was true, and the finished loop read 5.00 mA and 25.0 mW. The shared controls (`src/widgets/lib`) show no words but Play, Pause, Resume and Reset.

## The four with a fault left

**rl-kick.** It opened with **Coil current** 120 nA under a caption that says the coil carries 120 mA, and S1 opened early gave a smaller kick. The preset now starts with the coil at its steady current (`startDC: true`). First frame 120 mA; S1 open 1.20 kV, held about four seconds, then 11.9 V; with the diode 12.8 V at most, 3.3 mA after 2.5 ms, and from 3 ms on only the 1.19 mA that goes through the 10 kΩ. Both goals tick. Lessons 06, 09 and 12 are true from the first frame.

**loaded-divider.** "R2 10 kΩ" ran into RL's zigzag, and "S1" sat right under "R1 10 kΩ". S1 and RL moved one square to the right (S1 x 4 → 5, RL x 6 → 7, one wire more, width 9 → 10). In the caption "∥" and "≫" came out tiny: "with R1 ∥ R2 = 5 kΩ in series" → "with R1 and R2 in parallel, 5 kΩ, in series", and "(≫ 5 kΩ)" → "(much more than 5 kΩ)". 3.00 V and 300 µA at 10 kΩ, 4.48 V at 1 MΩ. No label touches anything in 16 states at both widths.

**wheatstone-bridge.** "1000 Ω at 0 °C, here 1100 Ω" → "1,000 Ω at 0 °C, here 1,100 Ω". −119 mV as before.

**battery-resistor.** "Hover over a part to read" → "Hover over a part, or tap it, to read".

## Lesson 09, diodes

**half-wave-rectifier.** Without C1: peak 9.29 V, average 2.84 V. With 100 µF: 8.52 V and 1.52 V of ripple. With 1,000 µF: 173 mV. Also 1 µF, a 100 Ω and a 100 kΩ load, and both ends of the time scale. Agrees with the lesson. Wrong: the average (item 2).

**zener-regulator.** 9 V in: 5.14 V, and 17.6 = 5.14 + 12.4 mA. 15 V in: 5.18 V, 44.6 mA through R1, 39.4 mA and 204 mW in the Zener. Agrees with the lesson. By hand the Zener drops out below 288 Ω at 9 V, and only below 113 Ω at 15 V. The simulator agrees: at 9 V, 1.2 mA is left for the Zener at 300 Ω and 0.1 mA at 270 Ω.

- Changed: the caption sends the reader to 15 V and then says "Then lower the load resistance: below a few hundred ohms R1 can no longer supply the load". At 15 V that isn't so. Now "Then set it back to 9 V and lower the load resistance: below about 290 Ω R1 can no longer supply the load".

**reverse-polarity.** 8.23 V, 82.3 mA and a drop of 769 mV; reversed 0 V; bypassed −9.00 V. Goal ticks. Nothing changed.

**diode-or.** 6.62 V and 141 mA from the battery; S1 open 4.23 V and 90.0 mA through D2; with the battery at 5 V each diode carries 45.2 mA.

- Changed: "only the higher source conducts, and D2 is reverse biased, so the battery cannot push current back into B2" stayed on screen after S1 was opened, when D2 is the one that conducts. Now "only the higher source conducts. While that is the battery, D2 is reverse biased, so the battery cannot push current back into B2."

## Lesson 10, transistors-bjt

**npn-switch.** IB, IC and VCE: 43.1 µA, 4.31 mA and 1.42 V with RB at 100 kΩ; 9.25 µA, 925 µA and 2.62 V at 470 kΩ; 91.3 µA, 8.00 mA and 170 mV at 47 kΩ, where the goal ticks; 912 µA, 8.32 mA and 64.7 mV at 4.7 kΩ. Agrees with lessons 10 and 12. Nothing changed. The 3.70 V of VCE with the switch open (a question left at the pause) is right: the LED keeps 1.30 V across itself at next to no current.

**emitter-follower.** 3.92 V, 38.8 µA, 3.92 mA, a ratio of 101. 2.14 V at 100 Ω, 773 mV at 22 Ω. Input 0 gives 0, 10 V gives 8.45 V. Agrees. Nothing changed.

## Lessons 11 and 12, transistors-mosfet and lab-transistor-switch

**nmos-led-switch.** On: 14.0 mA and 3.91 mV. Pin at 1.7 V 13.8 mA, at 1.55 V 2.17 mA, at 1.5 V the LED is out, as the caption says. RD 47 Ω: 63.5 mA and a true warning. VDS 4.18 V with the switch open is right, for the same reason as above (0.82 V across a red LED). Agrees.

- Changed: the tag "VGS 3.29 V" lay on RG's zigzag, under RG's label. Q1 and what hangs from it moved one square to the right (width 11 → 12). Clear in 30 states at both widths.

**pmos-high-side.** Off: 0 A and VGS 0. On: 499 mA, VGS −12.0 V, 23.8 mV lost in Q1. Agrees. Nothing changed.

**mosfet-pwm.** 25% 0.24 A, 75% 0.87 A, 100% 1.18 A, 0% 0 A; ripple 0.23 A at 1 kHz and 0.05 A at 5 kHz. Agrees with lessons 11, 12 and 19. Three changes besides items 1 and 3:

- **The goal ticked at wrong settings.** It asks for 0.9 A ± 0.05. The average looks back over four seconds of watching, so on its way from 100% down to 70% (which settles at 0.807 A) it stayed inside the band long enough to tick. The same happened at 82% (0.958 A). `hold: 1` → `hold: 2`. Of 220 jumps between settings none now ticks wrongly, and every right setting ticks after 5.2 to 7.2 s. Lesson 12's step uses this goal and names no holding time.
- The caption said "a thousand times a second" and "The motor's inductance smooths the current" at every frequency. Now "a thousand times a second at first" and "(better the faster the switching)". At 100 Hz and 25% the current falls to zero in every cycle.
- "Gate 5.00 V" touched RG's zigzag. RG moved two squares to the left, and the tag sits above the wire.

## Tests added, in `tests/circuits.test.ts`

One for each place the model was wrong: PWM on-time at 25 steps a cycle against 500; a coil at rest reads 0 V and 0 W, and its kick is whole in the first instant and stays in the peak; an average weighs by time; statistics span whole periods; the scope draws a ramp as a line and still visits a spike; a rail isn't floating and a battery's loop is.

## Left, and why

- **Edit mode on a phone:** "B1 3.3 V" runs into RPD in `pmos-high-side`, and "V1 10 V 50 Hz" touches C1 in `half-wave-rectifier`. Edit mode shows the whole bench, so the circuit is small and the lettering isn't. In Run mode both are clear. The cure would be less room to build in.
- **`mosfet-pwm` at the slowest time scale** shows its edges 2 µs wide. That's the time step.
- **An ideal coil cut off with no path at all** (delete the 10 kΩ resistor and the diode in Edit mode) kicks to an arbitrary height. `CIRCUITS.md` says to give the current a path always.
- **The inspector's hint "e.g. 4.7k, 100n, 2.2µ"** also stands beside a transistor's β.
- **On offer, not needed:** `content/07-electronics/10-transistors-bjt.md`, near line 234, could say why VCE reads 3.7 V with the switch open: "With it open, VCE reads 3.7 V and not the full 5 V: the LED keeps 1.3 V across itself even at next to no current."

## Checks, after the last edit

`bunx tsc --noEmit -p .` clean. `bun test` on `tests/circuits.test.ts`, `tests/qa-fig-electronics.test.tsx`, `tests/figures.test.ts` and `tests/widgets.test.tsx`: 217 pass, 0 fail. All 39 presets run for twenty seconds untouched: no message, no goal ticks by itself, every reading is a number. The whole suite was not run.
