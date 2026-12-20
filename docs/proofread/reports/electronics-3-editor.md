# electronics-3: editor's pass

Files: content/07-electronics/16-serial-buses.md, 17-sensors.md, 18-lab-imu.md, 19-actuators-power.md, 20-flight-computers.md, 21-lab-servo-gimbal.md, glossary-e5.yaml, glossary-e6.yaml.

(Written as I go; line numbers are those of the file after my edits.)

## serial-buses

Open items settled:
- **The two serial-waveforms figures had no introduction (first reader's L47, L159).** Added one sentence before each, after reading the widget and its frame model (`src/widgets/electronics/serial-waveforms.tsx`, `_e5-serial.ts`, both as they now stand on disk):
  - L47: "In the figure below you can type any byte, a letter or a number, and step through its frame one bit at a time to see what each bit is for." (The widget takes hex, decimal, binary or a single character, starts on 0x4B like the drawing above it, and has Previous/Next slot stepping.)
  - L161: "Here's the figure from the UART section again, switched to I²C and writing one byte to a chip at address 0x68: step through it and count the clocks each byte takes." (Its I²C frame is START, A6–A0, W, ACK, D7–D0, ACK, STOP to address 0x68, i.e. 9 + 9 clocks, which the next line, "So every byte ... costs nine clocks", then states. L326's "Switch the figure above to SPI" still points at this figure.)
- **"GPS modules ship set to 9,600 baud" (gps-uart-load solution, L107).** Not always so: u-blox's ZED-F9P integration manual gives 38,400 baud as UART1's default (and SparkFun's MAX-M10S documentation also says 38,400), while the common NEO-6M/M8N and MTK3339 modules default to 9,600. Now "Many GPS modules ship set to 9,600 baud, …".

Problem placement: all nine checked; each sits in the section that teaches it (uart-bytes-per-second and gps-uart-load in "UART: two clocks that agree"; uart-clock-tolerance in "How well the clocks have to agree"; i2c-imu-burst in "I²C: many chips, two wires" where the 9-clock byte is taught; the three pull-up problems in "What the pull-up costs"; spi-burst-time in the SPI section; bus-choice in "Long wires and choosing a bus"). No moves. No prose points at an unseen problem. Several-prompt problems (uart-bytes-per-second, bus-choice): solutions read right under each prompt. No raw subscripts outside math; no signed placeholders.

UART bit names (figure reader's item): this lesson names the UART data bits only in the alt text of the 8N1 frame drawing (L45): "eight data bits D0 to D7", matching the drawing's own labels. The prose says only "eight data bits, least significant first". The widget's UART slots now also read D0–D7 (changed on disk during this pass by whoever owns `_e5-serial.ts`), so all three agree. Noted, not changed: the uart-clock-tolerance hint and solution count slots from "the start bit (bit 0)", so their "bit 1" is the drawing's D0; the problem defines its own numbering explicitly, so it reads correctly.

## lab-imu

Open items settled:
- **predict-accel-noise sits in "The gyro and its bias", and no lab section teaches the noise rule.** The rule (rms noise = noise density × √bandwidth) is taught in sensors, "Reading a datasheet line" (problem noise-rms there). In this lab the only place noise is met is the step "Measure the gyro bias", in "The gyro and its bias": its sim card shows the σ of gy and az, and its bench card records accel-noise-bench, "Bench: σ of az, still". So the problem already sits right after the step that uses it; left in place, and added one sentence to that sim card (L300): "That's their noise, and you can predict its size from the datasheet with the rule from [Flight Sensors](lesson:sensors): the rms noise is the noise density times the square root of the bandwidth." (Link text as the lab already uses at L29 and L377. Checked against the model, `_e5-imu.ts`: accel noise 400 µg/√Hz × √260 Hz ≈ 6.45 mg ≈ 106 counts, gyro 0.005 °/s/√Hz × √256, so the rule predicts what the panel shows.)
- **predict-counts-at-tilt opens "Work this out before you tilt the board." but was not quick.** Set `quick: true` (L191), so the reader meets it inline just before the tilt step, as its prompt says (predict-then-measure, AUTHORING L595). The lab now has two quick problems: counts-to-units and this one. (L213 no longer points at it since the first reader's fix, so nothing else changes.)
- **Measure labels "az …", "(gy, still)", "σ of az" (coordinator's item).** Labels are printed as plain text: `src/build/markdown.ts` passes the attribute through raw and `src/app/content/Blocks.tsx` renders `<span className="measure-label">{b.label}</span>`, so `$a_z$` would print with its dollar signs. Unicode has no subscript y or z. Left as the first reader wrote them: they match the names on the sketch's serial output and the widget's noise panel ("gy … az"), and the other labs write VCE, VDS, VGS, Isp the same way.

Other fix:
- **flip-calibration solution printed a rounded k (L267, L269).** `{{half}}` uses 4 significant figures, so whenever r₊ − r₋ is odd the shown k was off by up to 5 counts and the line was visibly false, e.g. "(16,761 − (−16,892))/2 = 16,830" (true 16,826.5); also 15,974.5 → "15,970", 16,498.5 → "16,500". Now `{{half:.1f}}` in both places ("= 16,826.5 counts per g", "(16,826.5/16,384 − 1) × 100%"). Resampled: all correct. Answer and tolerance unchanged.

Problem placement: counts-to-units (First contact); predict-counts-at-tilt and flip-calibration (Tilt from gravity, where the per-axis share of g and the accelerometer's bias are met; flip-calibration could also sit in First contact, so not clearly misplaced: left); predict-accel-noise and drift-time (The gyro and its bias); two-estimates (Two bad answers). No moves. Every numeric problem swept over three variants: prints correctly. (Not mine, noted: `{{x:int}}` groups four-digit numbers, "8,192", while the default format does not, "8192"; both appear in this lab. `src/core/format.ts`.)

## lab-servo-gimbal

Open items settled:
- **L445 counted "the servo's own response" as extra bench lag.** The simulator (`_e6-gimbal-sim.ts`) already models the servo as a 40 ms first-order lag with a 300 °/s slew limit; what it leaves out is the IMU filter (its controller is fed the true θ and ω), the 20 ms pulse frame and the dead band (its added-latency slider is what stands for filtering, transfers and the frame). Now "…because the bench loop already contains lags that the simulator leaves out: the servo's 20 ms pulse frame, the IMU filter and the servo's dead band." This matches the predict-overshoot solution (L406: "the servo's pulse frame and dead band add lag that the model doesn't have") and L61. (A dead band does add lag here: the horn stops as soon as the error is inside the band, so it trails the command like backlash.)
- **L171 forward link** "with the [[complementary-filter]] from [estimation](lesson:estimation-filters)": estimation-filters comes after this lab in course order (topological order of prereqs, ties by part and file; this lab follows pid-control). It does treat the same filter in full (section "The complementary filter", same update, τ = T/(1 − β)). Now "with a [[complementary-filter]], which [estimation](lesson:estimation-filters) will treat in full:".
- **L455 forward link** "which is the rule from [digital control](lesson:digital-control)": digital control comes later, and its section "Choosing a loop rate" uses Δφ = ω_c τ. Now "which is the rule [digital control](lesson:digital-control) will use to choose a loop rate." (The next paragraph already says "as digital control will show".)

Other fix:
- predict-overshoot opens "Predict the step before you run it." and sat just before the step "Add D and meet the spec", but was not quick. Set `quick: true` (L389), as with predict-counts-at-tilt in lab-imu. The lab now has two quick problems: slew-time and this one.

Problem placement: slew-time, pulse-calibration, comp-filter-beta (Measuring the servo; the filter's τ = T/(1 − β) is derived there, L171–183); design-kd, predict-overshoot (Designing the gains); latency-phase (Breaking it on purpose); desk-to-engine (From the desk to the engine). No moves. Numeric problems swept over three variants: correct (9 × 0.08 = 0.72 rad ≈ 41°; latency-phase's "80 ms … about 43°" uses ω_c = 9.3: 0.744 rad = 42.6°).

## sensors

No edits. Placement: coast-accelerometer (What an accelerometer feels), gyro-drift (Why the integrated angle drifts), baro-altitude and baro-resolution (barometer and GNSS), bridge-output (Temperature, pressure and strain), noise-rms (Reading a datasheet line), what-calibration-fixes (What calibration can fix), alias-frequency (Sampling and aliasing): each in the section that teaches it. Several-prompt solutions read right under each prompt. Swept every numeric problem over three variants: correct and printed right. No raw subscripts outside math.

## actuators-power

No edits. Placement: stall-current (The DC motor is a circuit), speed-torque-line (Speed against load), servo-pulse-angle (Servos: a control loop in a box), continuity-current (Valves and igniters), battery-sag and brownout-diagnosis (Batteries, sag and brown-outs), linear-regulator-heat and power-budget-capacity (Regulators and the power budget). "Drivers, H-bridges…" has none, which is fine. servo-pulse-angle's 90/120/180° per ms span is stated in each prompt, and the prose ("about 90° on many servos and more on others") and glossary agree. Swept: correct.

## flight-computers

One fix:
- **coast-time solution (L180) wrote "$g = 9.81\,\text{m/s}$"**, a unit slip (g is an acceleration). Now "the climb rate falls by $9.81\,\text{m/s}$ every second, which is what $g = 9.81\,\text{m/s}^2$ means." No other "g = 9.81 m/s" in the batch.

Placement: cpu-utilisation (Deadlines, and the watchdog, where the loop budget is worked); false-trigger and coast-time (Flight phases as a state machine); tmr-reliability (Redundancy and voting); seu-count (Radiation); telemetry-rate (Logging, telemetry and testing); fail-safe-igniter (Failing safe). No moves. Swept: correct.

## glossary-e5, glossary-e6

No edits. Every symbol in a `short` is inside `$…$`; re-checked the numbers (8.68 µs per bit, 0.85 RC = ln(7/3) RC, 92.7°, 12 Pa/m and 8 cm per Pa, 990 Hz → 10 Hz, 0.2% at 1000 µε, 41 µV/°C, 0.385 Ω/°C, 16,384, 2,048 and 131 counts; k in V·s/rad = N·m/A, 20C on 1,000 mAh = 20 A, 3R² − 2R³ = 0.993 at R = 0.95, buck V_in I_in ≈ V_out I_out/η). All agree with the lessons.

## Checks

`bun run check --lesson` serial-buses, lab-imu, lab-servo-gimbal, flight-computers after the last edit to each, then `bun run check --part electronics` at the end: 0 errors, 0 warnings each time. sensors and actuators-power unchanged; glossaries unchanged. No `## ` heading, id, parameter range, answer or tolerance changed.

## Outside my batch (listed, not touched)

- `src/widgets/electronics/_e5-serial.ts` changed on disk during this pass: UART data slots now read D0–D7 (agreeing with this lesson's drawing and alt text), and the start-bit text explains the half-bit check. Its UART stop-bit slot is labelled "P", which a reader could take for parity; worth a look by its owner.
- `src/core/format.ts`: `int` groups thousands at four digits ("8,192") but the default and `.Nf` formats only from 10,000 ("8192"), so the same number can print both ways in one lesson (lab-imu).
