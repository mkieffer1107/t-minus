# fig-electronics: every figure looked at in its states

## Where I stopped (21 December 2026, 18:10)

- **Looked at in full, light theme, wide and phone:** all fourteen figures below. Nothing is half made, and nothing is committed: the edits are in the working tree.
- **Dark theme:** only one state of each figure (the first; the LED circuit for breadboard-map), wide and phone. No other state was seen in the dark.
- **Not looked at in full:** circuit-lab with `_schematic.tsx` and `_scope.tsx`. fig-circuits has them (section near the end).
- **Next, found but not fixed:** `src/widgets/systems/power-system-sizer.tsx`, lines 120 (the shadow) and 128 (the Earth's night side). Both are filled with `C.faint`, which is lighter than the page in the dark theme, so there the night side and the shadow are drawn lighter than the sunlit side. In the light theme they are right. No other interactive figure draws a sunlight shadow, so there is no pattern in the toolkit to follow. An untested idea: shade with black in both themes, give the Earth a lighter fill, and draw a thin edge around the shadow, because the dark page leaves little room to go darker. Look at β = 0, 45, 66 and 90° in both themes. Two drawings in `content/13-systems/figures/` also show the Earth's shadow (`space-power-eclipse.svg`, `orbital-data-centers-dawn-dusk.svg`); I have not seen them in the dark.
- **After that:** the dark theme in the other states of the fourteen figures.
- **To take dark pictures:** `docs/proofread/tools/shots.ts --dark` photographs the light theme. It emulates a dark system setting (line 387), but the app stays light until the reader chooses. Run `document.documentElement.dataset.theme = "night"` in the page once the lesson is open.

## How the figures were looked at

States marked "wide" were seen at 1280 px and those marked "phone" at 390 px; unless a line says otherwise, each state was seen at both. "Sweep" means both ends of every slider, every option and every button.

**At the end** (after the shared toolkit had changed how it prints thousands, % and °) all fourteen figures were swept again at both widths, and the five edited after that (wall-profile, equilibrium-temperature, power-system-sizer, orbital-datacenter, bjt-load-line) once more: 0 suspected faults. The pictures with numbers past 1,000 were looked at again. breadboard-map and imu-bench each had one small drawing edit after their last sweep; those were photographed, not swept.

## Commas from 1,000

Numbers that these figures print themselves, not through `formatNumber`, and that can pass 1,000: equilibrium-temperature's readout and marker ("1,278 K (1,005 °C)", polished gold on an insulated plate at 0.3 AU); power-system-sizer's "orbit, 2,000 km"; orbital-datacenter's power and hardware sliders ("1,000 MW", "5,000 $/kg"); serial-waveforms' baud rates ("9,600", "115,200"); imu-bench's "16,384/g". The raw counts in imu-bench's serial monitor, the byte in serial-waveforms and the ADC codes stay as the machine prints them.

Looking for these turned up two slips of the same kind. bjt-load-line printed "1.00e+3 Ω" when the R_C slider passed 1 kΩ, and orbital-datacenter "1.00e+3 t" at a few settings near 1,000 t (17.2 MW, 270 K, 15% cells). They now read "1.00 kΩ" and "1,000 t".

## heat-modes (heat-transfer-modes)

- **Looked at:** the sweep; 1500/300 K; 3500/3000 K; both sliders at the top.
- **Changed:**
  - Throat marker: "rocket-engine throat, ~50 MW/m²" → "~40 MW/m²", and its line moved from 5e7 to 4e7. The engine-cooling lesson works out 39.8 MW/m² and draws 40; this lesson says "tens of megawatts" (consistency finding D3).
  - "Radiation ÷ still air" printed "1.41e+3×" with both sliders at the top. It now prints "1,410×".
  - On a phone the dashed line for full sunlight ran through the three laws at the top (k·ΔT, h·ΔT, T⁴). They now have a halo.
  - `_thermal.ts`: methane 423 → 422 kg/m³ and 511 → 510 kJ/kg (D4, D7). Nothing on screen uses them.
- **Recomputed:** 0.9σ(350⁴ − 300⁴) = 352 W/m², h = 7.05, 1.4×; at 1500/300 K, 258 kW/m² against 120 for fast air; at 3500/3000 K, 3.52 MW/m². Radiation passes fast air near 1,130 K, so the caption's "toward 1,500 K" holds.

## wall-profile (thermal-circuits)

- **Looked at:** the sweep; one and two layers added; foam 100 mm in a breeze and in still air; foam 1 mm in wind; bare aluminum with frost, then with foam over it.
- **Changed:**
  - Caption: "The bare aluminum wall is as cold as the propellant" → "is nearly as cold as the propellant" (96 K beside oxygen at 90 K).
  - A second press of "+ Add layer" puts frost on the outside of the foam at 281–285 K, and the readout said "Outer surface · no frost" in green. When a frost layer is above freezing it now says "Outer surface · frost would melt", in the warning color.
  - The dotted edge of the air film ran through "surface N K" and "outside air · 300 K". Both have a halo.
- **Recomputed:** default R″ = 0.0687 m²·K/W, 3.05 kW/m², 96 K; 25 mm foam 233 W/m², 284.5 K; 5 mm frost 2.24 kW/m² (27% less); foam 100 mm 61.7 W/m². The caption and the lesson's "stop and think" hold.

## equilibrium-temperature (radiation-space)

- **Looked at:** the sweep; gold plates; white and gold at Jupiter; gray at Mars.
- **Changed:** the name of the "electronics-friendly" band sat under the marker in the first state on a phone, and the curve crossed it for white paint. It now moves to the right-hand corner whenever the curve is in the left one.
- **Recomputed:** 278 K at the Earth, 226 at Mars, 89 for white and 217 for gold at Jupiter, 296 for a cylinder; sunlight at 0.3 AU 15,120 W/m². All agree with the lesson's tables.

## radiator-sizing (radiators-heat-rejection)

- **Looked at:** the sweep; 300 and 350 K against each sink; 250–255 K against the 250 K sink; 1 kW, 70 kW, 300 kW–2 MW and 10 MW.
- **Changed:**
  - With the panel and the sink both at 250 K the area and mass showed "—" with no reason. The area now reads "no area is enough".
  - At 251 K against the 250 K sink there was an area (16,500 m²) but no marker, because the curve stopped at 252 K. It now starts one slider step above the sink.
  - The name of the ISS line lay on the curve from about 700 kW to 2 MW, which includes the lesson's 1 MW. It goes to the left end of the line when the curve crosses the right one.
  - The marker said "644336 m²" beside a readout of "644,336 m²", and a 1 kW radiator read "0.3 m²" and "1 kg". Both now carry three figures: "644,000 m²", "0.253 m²", "1.26 kg". The slider prints "10,000", not "10000".
- **Recomputed:** 781 W/m², 128 m² and 640 kg at the first state; 69.1 m² at 350 K; against 250 K, 247 m² at 300 K and 93.5 m² at 350 K; 1,280 m² for 1 MW at 300 K. The caption's three instructions and the lesson's L261 sentence hold.

## power-system-sizer (space-power)

- **Looked at:** β = 0, 30, 50, 60, 66, 67, 68 and 90°; 300, 550 and 2,000 km; both ends of the load and of the depth of discharge; both kinds of cell.
- **Against the lesson's worked example** (1 kW, 550 km, β = 0, 30%, 30% DoD):

  | | Lesson | Figure |
  |---|---|---|
  | Period | 95.5 min | 95.5 min |
  | Eclipse fraction | 0.372 | 0.372 |
  | Eclipse | 35.5 min | 35.6 min |
  | Battery | 2,190 Wh, about 15 kg | 2,190 Wh, 14.6 kg |
  | Array | ≈ 1,700 W, 5.2 m² | 1,700 W, 5.20 m² |
  | β at which the eclipse ends | about 67° | 67.0° |

  They agree. The eclipse is 35.5501 min, so 35.6 is the right rounding; the lesson's 35.5 is 0.372 × 95.5 as printed. Its table at 400 km (36 min) and 2,000 km (35.0 min) agrees as well.
- **Changed** (the drawing):
  - The drawing looks straight down on the orbit plane, but at every β the sunlight came from the left along the page and half the Earth was dark. At β = 90° the satellite seemed to pass right behind the Earth beside the words "no eclipse". The arrows now shorten as cos β, the night side narrows as it does seen from above, and the label reads "sunlight, from 60° above the page".
  - The shadow ran 5 units into the frame of the inset. It stops short of it.
  - "β = …" lay across the inset's frame, and under the Sun at β = 20°. It has moved to the empty side of the inset.
  - "shadow (cut by orbit plane)" is left out near β = 90°, where the cut is hidden under the Earth.
  - "orbit, 300 km" touched the orbit on a phone; moved 9 units (the comma in "1,000 km" needs room as well). The load slider prints "20,000", not "20000".

## orbital-datacenter (orbital-data-centers)

- **Looked at:** 10 and 1 MW; 270, 320 and 380 K; launch and hardware price at both ends and at $100; 1,000 MW with 15% cells; 0.1 MW with 40% cells.
- **Changed:**
  - "Compute power 1.0 MW" could be anything from 0.955 to 1.05, so a reader who set the lesson's 1 MW could read 3,216 m² of array where the lesson works out 3,370. The slider now moves in steps of 0.1 MW, and "1.0" is 1 MW: 3,368 m², 1,213 m², 33.8 t.
  - On a phone "radiator 18%" was wider than its part of the bar and was cut by the next one, in the first state. The share now stands under the name.
  - In the plot, the marker's value ("$9,149") lay on the curve it reads, which climbs to the right. It now stands above the curve on the left, or under it on the right when orbit is the cheaper side, and the cost axis has room for it at both ends.
  - "Launches" read "0.0" at 0.1 MW. It keeps two figures: 0.030, 0.34, 3.4.
  - The price sliders print "10,000", not "10000".
- **Recomputed at 1 MW:** 907 W/m² from the radiator, 33.8 t, $9,149 against $1,403 per kW·yr, 6.52×; with launch and hardware both at $100/kg, 0.82×, so the lesson's "breaks even only when both come down to about $100/kg" holds. At 1,000 MW: 3.37 km², 1.21 km², 33,800 t, as in the lesson.

## adc-sampler (microcontrollers)

- **Looked at:** every bit depth; signal at 0.5, 3, 20, 21, 38, 40, 59.5 and 60 Hz; sample rate at 4, 40 and 200 Hz.
- **Changed:**
  - When the signal is a multiple of half the sample rate, every sample sits at exactly 1.65 V, on the edge between two codes, and rounding noise in the arithmetic made the held output flicker between them. It is now a flat line.
  - At exactly half the sample rate the figure said "20 Hz" in green while the samples were flat. That now counts as aliased: the readout turns red and the mirror-image sine through the same samples appears.
  - The input sine was drawn with 600 points, so near 60 Hz its own peaks rose and fell in a slow beat: an alias in the drawing of a figure about aliasing. It now has 2,400 points.
- **Followed:** the lesson's instructions. 3 bits give steps of 413 mV ("0.41 V"); at 12 bits the staircase vanishes; at 38 Hz the samples trace 2 Hz.

## bjt-load-line (transistors-bjt)

- **Looked at:** V_in 0, 0.5, 0.7, 3, 4.5 and 5 V; R_B at 1 kΩ, 4.7 kΩ, 47 kΩ and 1 MΩ; both ends of R_C.
- **Changed:**
  - In saturation the curve "at your base current" stopped below the dot, or was missing altogether (1 kΩ with 4.7 kΩ), though the caption says the transistor sits where the two lines meet. The curve is now drawn finely near zero and on past the top of the plot, so it runs through the dot.
  - With V_in = 0 the power read "1.00 × 10⁻¹⁰ mW". It now reads "≈ 0", like the two currents beside it.
- **Recomputed:** all the lesson's numbers: 17.7 µA, 1.77 mA, 4.17 V at the start; 911 µA, 10.5 mA, 0.0705 V at 5 V and 4.7 kΩ; the power peaks at 13.3 mW at V_CE = 2.5 V.

## breadboard-map (lab-bench-basics)

- **Looked at:** the bare board, the LED circuit and the mistake, with a hole tapped in columns 10, 14 and 16, in the lower half, and in each kind of rail.
- **Against the lab's text:** red jumper + rail → a10, R1 b10–b14, LED c14 (long leg) and c16, black jumper a16 → − rail. The figure has the same holes, and the mistake (both LED legs in column 14) turns the readout red.
- **Changed:**
  - On a phone "R1 220 Ω", "LED" and the two supply labels came out at about 6 px. They now keep the toolkit's smallest size, and the LED's label has moved beside the LED, clear of the columns that light up.
  - A rail hole was called "top- col 14". It is now "top − rail, column 14".
  - In the dark theme the black jumper, which the lesson names by its color, was drawn white. It is now black with a light edge there, and plain black in the light theme.

## filter-response (ac-impedance-filters)

- **Looked at:** both filters; the marker at both ends, at the corner and a decade above it; R and C at both ends.
- **Changed:**
  - Below −70 dB the curve ran flat along the bottom of the plot, as if the filter stopped cutting there. It now leaves through the bottom, and a marker below the edge says "−136.0 dB ↓".
  - The amplitude ratio printed "9.9e-4" and gave two figures ("0.099", "0.013"). It has three everywhere: 0.957, 0.0995, 9.95 × 10⁻⁴.
  - "0.0 dB", "0°" and "+90°" were printed on top of the flat part of the curve. Both plots have more room above it.
- **Followed:** the lesson's instructions: −3.0 dB and −45.0° at the corner (993 Hz is the nearest the slider gets to 995); −20.0 dB at 10 kHz; changing R or C only slides the curve.

## logic-playground (digital-logic, twice)

- **Looked at:** the half adder with all four inputs; the latch through S on/off, R on/off, S = R = 1, released together, released one at a time, and S pressed while it oscillates.
- **Changed:**
  - While the latch oscillates its lamps show "?" but both gates said "out = 0". They now say "out = ?".
  - The message under the drawing keeps the height of two lines, so on a phone the buttons no longer move when it changes.
- **Followed:** the lesson's instructions. A change settles in one or two gate delays; S = R = 1 forces both outputs to 0; the button makes the loop oscillate.

## serial-waveforms (serial-buses, twice)

- **Looked at:** UART at both speeds, stepping through every slot; bytes 0x00, 0xFF, "A", 32, 7, and "xyz", 256 and an empty box; I²C at both clocks with 1, 4.7 and 47 kΩ, at START, W, ACK and STOP; SPI at both clocks.
- **Changed:**
  - On a phone the drawing is wider than the figure, and "Next" walked the highlighted slot out of view after the fifth step. The drawing now follows the slot.
  - The UART's start and stop bits were labeled "S" and "P". In a UART frame P is the usual letter for the parity bit, which this frame does not have. They are now "start" and "stop", as in the lesson's own drawing of the frame.
  - Typing something that is not a byte left the old waveform with no word about it. The line above the drawing now says "Not a byte (0 to 255). Still showing 0x4B …".
  - The caption now says what a red dot means: a 1 that has not risen far enough to count.
- **Recomputed:** 104 µs per bit and 960 bytes/s at 9,600 baud; 11,520 bytes/s at 115,200; rise time 0.847 × 4.7 kΩ × 200 pF = 796 ns, allowed at 100 kHz and not at 400 kHz; 20 clocks for the write = 200 µs and 50 µs.

## imu-bench (lab-imu)

- **Looked at:** level, 30°, +90°, −90°, a swing from +90° to −90°, shaking, 5 s of stillness, re-zero and 7–9 s of drift, the bias subtracted for 22 s and 62 s.
- **Against the lab's text:** the figure names no part, pin or voltage. What it does quote agrees: 16,384 counts per g, 131 counts per °/s, ten lines a second, 5 s for the bias, "true tilt" printed under the board. The lab's targets can be met: 30 ± 1.5°, 10° of drift, 20 s within 1°. The IMU lab and the servo lab agree with each other on the wiring (VCC to 5V through the breakout's regulator, SCL to A5, SDA to A4, address 0x68, servo signal on pin 9, a separate 4.8–6 V supply for the servo with the grounds joined).
- **Changed:**
  - After a shake the noise line read 176–231 counts (10.8–14.1 mg) for half a minute, where the lab and the sensor's data sheet give about 106 (6.5 mg). The last shaken sample was being counted as "still". It now reads 106.
  - A fast swing (the slider pulled from +90° to −90°) turned the board faster than the gyro's ±250 °/s range, so the gyro angle lost up to 80°, though the lab says it follows the board faithfully. The board now turns at 240 °/s at most (new test in `tests/imu-bench.test.ts`).
  - The label "x" was hidden under the orange handle, and at ±90° the end of the board covered the number in "true tilt". Both are clear.
  - The two tilts jumped between "0.754", "1.22" and "122". They now have one decimal.
  - "hold still… 2.3 / 5 s" pushed "Still for" onto a second row for the first five seconds. It now says "hold still 5 s"; "Still for", beside it, does the counting.
  - The time axis began at 2 s. It begins at 0.
  - The tick at −30° ran into the minus sign of its label. The two labels below the board stand 5 units further out.
- **Recomputed:** the error when level, atan(0.012/1.02) = 0.67° (the lab says "about 0.7°"), 0.02° at 30°; noise 400 µg/√Hz × √260 Hz = 6.5 mg = 106 counts.

## servo-gimbal-rig (lab-servo-gimbal)

- **Looked at:** K_p 0.1, 0.5, 0.9, 3.6 and 20; K_d 0, 0.42, 0.84, 1 and 2; loop rates of 2, 5, 10, 50 and 200 Hz; latency 0, 50, 70, 80 and 150 ms; the bump; in the middle of a run.
- **Changed:**
  - **The engine was drawn swinging the wrong way.** At δ = +5.5° the bell pointed left, so its thrust would push the tail right and the nose left, while the rocket in the drawing (and the equation θ̈ = +μ_c δ) turned right. The bell now swings the other way, as in the test-rocket lab. New test in `tests/qa-fig-electronics.test.tsx`.
  - **The verdict "Loop" was wrong over much of the sliders' range.** It compared the size of the error in the last two seconds, which can't tell a slow approach from a swing. A loop that crept to 5° without a swing (K_p 0.9, K_d 2) was "ringing"; with K_p 0.1–0.2 and K_d 1–2 it was "unstable, never dies out" at a phase margin of 40–60°; swings that died out slowly (K_p 0.3, K_d 0.1) were "unstable" too, and ticked off the lab step "Push it over the edge"; and swings that grew slowly (K_p 0.1, K_d 0) were "ringing". The simulation now runs on, unrecorded, to 20 s to see whether the swings die out, and there is a fourth verdict, "creeping". In a comparison of 3,920 settings nothing moved into or out of "settled", so the steps that depend on it are ticked exactly as before; the lab's own ways to break the loop (80 ms; K_d = 1 with K_p at 20) still tick theirs. Tests added.
  - The word "limit" lay on the traces whenever the gimbal hit its limit. The plot has room for it above the line now.
  - A comment in `_e6-gimbal-sim.ts` said "Hopper H-1 hovering" (consistency finding); it is the test rocket at full thrust.
- **Recomputed, against the lab's text:** K_p 0.9, K_d 0.42: 4.8%, 0.90 s. K_p 3.6, K_d 0.84: 5.6%, 0.72 s, crossover 9.3 rad/s, margin 40°; with 50 ms added 28.8% ("near 30%"), at 80 ms unstable; at 10 Hz 18.3% ("near 20%"), at 5 Hz it never settles; the gentle gains at 5 Hz 10.4% ("about 10%"); the bump 3.2° and 0.7 s, or 3.4° and 1.1 s. All agree.

## circuit-lab, `_schematic.tsx`, `_scope.tsx` (many electronics lessons): left to fig-circuits

The batch list gives these three files to this group, but fig-circuits was editing all of them while I worked (the frame, the dots, the scope's spikes, the switch's label) and is going through the 39 presets one by one, so I changed nothing in them. I looked at five presets running, at both widths, before its last scope edit: rc-charge, rl-kick, rlc-ring, rc-lowpass and opamp-inverting. The scope's scales and traces agreed with the readouts, and nothing was cut off or covered. Two checked by hand: rc-lowpass at 300 Hz, 1/√(1 + (300/995)²) = 0.957, shows 957 mV for 1.00 V; opamp-inverting, 0.5 V × 22/10 = 1.10 V, as shown.

## Changes wanted in files that are not mine

None that a reader needs. Two optional ones:

- `content/13-systems/02-space-power.md`, table row `| 550 | 95.5 | 0.372 | 35.5 |`: the eclipse is 35.5501 min, so the last cell rounds to 35.6, which is what the figure shows. The worked example's 35.5 (0.372 × 95.5) is right for the numbers printed in it.
- `src/widgets/lib/widgets.css`: when a menu's label wraps above it (equilibrium-temperature, "Surface", desktop), the two sit far apart, because the row stretches. `align-content: center` on `.w-segmented-wrap, .w-select-wrap` closes the gap.

## Checks

- `bun run typecheck`: clean.
- `bun test` on `widgets`, `qa-widgets-a`, `qa-widgets-b`, `qa-fig-electronics`, `imu-bench`, `servo-gimbal`, `circuits` and `figures`: all pass.
- New tests, all where a model or a drawing was wrong: the gyro stays on its range however fast the board is swung (`imu-bench`); the three unsettled verdicts of the servo loop (`servo-gimbal`); the direction the bell swings (`qa-fig-electronics`).
