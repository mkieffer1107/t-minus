# fig-circuits, looked at in every state

## Where I stopped (21 December 2026, 18:10)

Paused at the user's request, between two circuits. Every file is whole; `tsc` is clean and the figure tests pass (last lines of this section).

**Finished, 20 of the 39 circuits** (run with the engine through the caption and the lesson, seen wide and on a phone, every sentence compared): battery-resistor, ohmmeter, ammeter-placement, led-resistor, series-parallel, voltage-divider, loaded-divider, superposition-two-sources, thevenin-match, battery-sag, wheatstone-bridge, rc-charge, capacitor-holdup, rl-kick, rlc-ring, rc-lowpass, rc-highpass, pwm-rc-filter, valve-driver, gate-pulldown.

**Not finished, 19 circuits:** half-wave-rectifier, zener-regulator, reverse-polarity, diode-or, npn-switch, emitter-follower, nmos-led-switch, pmos-high-side, mosfet-pwm, opamp-noninverting, opamp-inverting, opamp-buffer, bridge-difference-amp, opamp-comparator, cmos-inverter, cmos-nand, pullup-button, h-bridge-switches, servo-brownout. What has been done on these: their labels were checked by a sweep of every slider and switch at 390 and 1280 px (clear), and no goal is met before the reader acts. Not done: following the caption, reaching each goal, comparing the lesson's sentences, looking at the scope.

**Next step:** lesson 09, `content/07-electronics/09-diodes.md`: line 168 led-resistor (as in lesson 02, but read the sentences), then line 241 half-wave-rectifier and line 292 zener-regulator, with their presets in `src/widgets/electronics/circuits/`. Then in order: 10 (lines 232, 330), 11 (96, 206, 364), 12 (104, 209, 259, 319), 13 (107, 129, 204, 271, 338), 14 (50, 113, 352), 19 (161, 167, 287).

**Also open:**

- Two read-outs a finer time step does not confirm (run at an eighth of the step): half-wave-rectifier **Average Vout** without the capacitor, 2.75 V against 2.84; mosfet-pwm **Average current** at 20 kHz, 225 mA against 237. Find out why before changing anything.
- Off-state read-outs to compare with lessons 10, 11 and 12: npn-switch VCE 3.70 V, nmos-led-switch VDS 4.18 V.
- Tests to add in `tests/circuits.test.ts`, one for each place the model was wrong: the instant after a coil is cut off holds 1.2 kV and stays in the peak; a steady coil reads 0 V and 0 W; `ScopeBuffer.series` draws a ramp as a line and still visits a spike.
- Not looked at: the empty sandbox (`src/app/pages/Misc.tsx`), and the reader's text in `src/widgets/lib/*` and `src/widgets/registry.ts`.
- Left alone: wheatstone-bridge's RT slider cannot be moved with the arrow keys (it snaps to standard values on a narrow range); the "floating" warning also names a supply rail that reaches ground through no part.

**How to pick it up.** With the dev server on port 5190, `docs/proofread/briefs/8-figures-by-eye.md` has the picture tool. My own tools are in `<scratch>/fig-circuits/tools/` (a restart may clear that folder): `lab.ts` runs a preset without a browser and prints what the reader would see, `seq.ts` works one circuit on the page and photographs it, `sweeplab.ts` checks labels at every setting, `fine.ts` compares the time step with a finer one.

**Changes wanted in files that are not mine:**

- `content/07-electronics/02-lab-bench-basics.md` line 92: "Now spoil the measurement. Switch on **Power the circuit**, which closes S1." → "Now set RX back to 4.7 kΩ and spoil the measurement. Switch on **Power the circuit**, which closes S1." (The −3.30 V that follows holds only at 4.7 kΩ, and the reader has just dragged RX.)
- `content/07-electronics/05-capacitors-rc.md` line 195 and `08-lab-rc-filters.md` line 181: "(or untick "Switch to ground (discharge)")" → "(or switch off "Switch to ground (discharge)")". The control is a switch.
- `content/07-electronics/08-lab-rc-filters.md` line 240: "Settle on that frequency and hold it there for a second, and the step checks itself off." → "Settle on that frequency and leave it there for about six seconds (the amplitude read-outs take four of them to catch up), and the step checks itself off."

**Checks after the last edit:** `bunx tsc --noEmit -p .` clean; `bun test tests/circuits.test.ts tests/qa-fig-electronics.test.tsx tests/figures.test.ts` 93 pass, 0 fail; `bun test tests/widgets.test.tsx` 118 pass, 0 fail. The whole suite was not run.

## What was done

The circuit simulator (`circuit-lab.tsx`, `sim/`) and its presets. The circuits listed as finished above were photographed on a desktop (1280 px) and a phone (390 px), driven with the simulator's own engine through what the caption and the lesson tell the reader to do, and compared sentence by sentence with the lesson.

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
