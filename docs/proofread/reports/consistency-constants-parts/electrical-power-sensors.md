# electrical-power-sensors

## Disagreements (most serious first)

Both items below are low-severity. Everything else in the slice agrees across the places I compared (see "Checked and consistent").

### D1. Test rocket's attitude-loop timing: 100 Hz and 15 ms of total delay in the control lessons, but a 50 Hz controller plus a 20 ms computing delay in the TVC hopper lab
Right value: there's no physical truth here. It's a design parameter of the reference vehicle, and the test-rocket table in AUTHORING §9 lists no loop rate. The only rate the visible text gives is 100 Hz (09-digital-control). 12-tvc-control's "15 ms of loop delay" is exactly what 100 Hz gives by 09-digital-control's own rule ("With a full sample of computing on top, the delay is $1.5\,T$"): 1.5 × 10 ms = 15 ms. The hopper lab's simulator runs its controller at 50 Hz (`TS = 0.02`), with a pure delay of one 20 ms sample on top of the hold, so its effective delay is about 30 ms, twice the TVC lesson's. Recommendation: keep the simulator and say in the lab's text that its computer is the slower one. Confidence: high that the two differ; low that a reader is much misled.
Places:
- `content/09-control/09-digital-control.md` (≈L29): "A hundred times a second it reads the gyro" — OK (the course's one explicit statement of the test rocket's loop rate)
- `content/09-control/09-digital-control.md` (≈L31): "run it at 4 Hz instead of 100, and it falls over" — OK
- `content/09-control/12-tvc-control.md` (≈L152): "Then put in a 10 Hz actuator and 15 ms of loop delay" — OK (= 1.5 samples at 100 Hz)
- `content/09-control/12-tvc-control.md` (≈L180): "a 10 Hz actuator and 15 ms of delay" — OK
- `content/09-control/12-tvc-control.md` (≈L326): "| Ceiling from actuator + delay | 16 rad/s (10 Hz, 15 ms) |" — OK
- `content/09-control/13-lab-tvc-hopper.md` (≈L58): "there's a computing delay of 20 ms" — DIFFERS (one sample of a 50 Hz controller, on top of the hold)
- `content/09-control/13-lab-tvc-hopper.md` (≈L230): "Now raise the **Delay** in 20 ms steps" — DIFFERS (20 ms = one tick at 50 Hz)
- `content/09-control/13-lab-tvc-hopper.md` (≈L22, author note (not shown)): "50 Hz control, 10 ms physics" — DIFFERS
- `src/widgets/labs/_hopper-sim.ts` (≈L17): "Controller (50 Hz, zero-order hold):" — DIFFERS (simulator; also "export const TS = 0.02;" ≈L58 and default "delay: 0.02" ≈L126)
- `content/09-control/05-lab-pid-tuning.md` (≈L42): "The controller runs 50 times a second." — OK. This is the test rocket's *altitude* loop, which may well run slower than its attitude loop. I list it only because a reader may compare the two.
Replacements:
- `content/09-control/13-lab-tvc-hopper.md`: "there's a computing delay of 20 ms" → "there's a computing delay of 20 ms, one tick of this lab's flight computer, which runs 50 times a second (half the rate we assumed in [digital control](lesson:digital-control))"
Notes: The fix is text only. It leaves the simulator and every number the lab reports unchanged (e.g. "Somewhere around 120 to 140 ms the gimbal starts to buzz"). Moving the simulator to 100 Hz instead would change the lab's tuned results and its tests, so I don't recommend it. I checked that the lesson id `digital-control` exists.

### D2. LEO eclipse fraction: "about a third" of the orbit in the thermal lesson, against 0.39 (36 of 92 min) in the power lessons and the glossary
Right value: at 400 km with the Sun in the orbit plane, $f = \arcsin(6371/6771)/\pi = 0.389$, i.e. 36.0 min of 92.4 min (recomputed; matches AUTHORING §9's 92.4 min). At the ISS's ≈415 km it's 36.0 of 92.7 min, the longest eclipse there is, and it shrinks as β grows. "Around 35 minutes for the ISS" is fine. "About a third" (0.33) understates the fraction by about 15%. Confidence: high.
Places:
- `content/06-thermal/03-radiation-space.md` (≈L319): "In low orbit a satellite spends about a third of each 92-minute orbit in the Earth's shadow, around 35 minutes for the ISS." — WRONG (the fraction; the 35 minutes is right)
- `content/13-systems/02-space-power.md` (≈L421): "the eclipse fraction is $\arcsin(R/r)/\pi$, about 36 minutes of every 92 at 400 km" — OK
- `content/13-systems/glossary-systems.yaml` (eclipse-fraction, short): "it is arcsin(R/r)/π, about 0.39 at 400 km altitude" — OK
- `content/13-systems/03-orbital-data-centers.md` (≈L168): "a satellite 400 km up spends 36 minutes of every 92 in the Earth's shadow" — OK
- `content/13-systems/02-space-power.md` (≈L281): "The satellite will be in the dark for about 35 of its 95 minutes" — OK (550 km: 35.5 of 95.5 min)
- `src/widgets/systems/power-system-sizer.tsx` (≈L68): "about 36 minutes of eclipse" — OK (550 km readout is 35.5 min; rounds to 36)
Replacements:
- `content/06-thermal/03-radiation-space.md`: "spends about a third of each 92-minute orbit in the Earth's shadow" → "spends more than a third of each 92-minute orbit in the Earth's shadow"
Notes: no problem, answer or widget depends on this sentence.

## Checked and consistent

Electronics
- Thermal voltage $k_BT/q$ = 25.85–25.9 mV at 300 K (≈26 mV; kT = 0.026 eV). Recomputed: 300 K → 25.852 mV. 7 places (09-diodes text and problem `vt: 0.02585`; glossary-e3; 10-transistors-bjt; `sim/engine.ts` and `bjt-load-line.tsx` VT = 0.025852; 12-comms/10-laser-physics).
- Silicon band gap 1.12 eV, intrinsic carriers ≈1e10 cm⁻³: 2 places (09-diodes, glossary-e3).
- Diode drops: Si 0.6–0.8 V (0.7 V model), Schottky 0.2–0.4 V, −2 mV/°C, 1N4007 0.9–1 V at 1 A: 4 places (09-diodes, glossary-e3, 10-transistors-bjt, 12-lab-transistor-switch).
- LED forward voltage: red 1.9, orange 2.0, yellow 2.1, green 2.2, blue/white 3.0 V, and a range of 1.8–3.3 V: 3 places (09-diodes problem cases, `sim/parts.ts` LED_VF, glossary-e3).
- BJT: β typically 50–300; 100–300 for a 2N3904 (datasheet hFE 100–300); simulator β = 100; forced β ≈ 10; V_BE 0.6–0.7 V; V_CE(sat) 0.1–0.2 V; emitter follower V_in − 0.65 V: 5 places (10-transistors-bjt, glossary-e3, 12-lab, `sim/parts.ts`, CIRCUITS.md "V_CE < 0.2 V").
- Named parts are each quoted in one place only, and each matches its datasheet: IRLZ44N R_DS(on) ≈25 mΩ at 5 V and V_GS(th) 1–2 V (12-lab), LM358 GBW ≈1 MHz (13-opamps), SG90/MG90S (21-lab).
- Logic levels: families 5/3.3/1.8 V; 5 V CMOS V_IH = 0.7 V_CC = 3.5 V (some 0.6 V_CC = 3.0 V); the Uno's I²C pins are guaranteed to read 3.5 V as high: 3 places (glossary-e4, 14-digital-logic, 18-lab-imu). This matches the ATmega328P datasheet (TWI pins 0.7 V_CC).
- Pull-ups: "4.7 to 47 kΩ suit most buttons" (14-digital-logic), "typically 4.7 to 100 kΩ" and internal pull-ups of "tens of kilohms" (glossary-e4), 4.7 kΩ/10 kΩ on I²C breakouts (16-serial-buses): 4 places. These are compatible, because the button range is a subset of the general one.
- Decoupling: 100 nF ceramic per supply pin, plus bulk 10–100 µF at the board input or hundreds to thousands of µF at servo power: 6 places (05-capacitors-rc ×4, glossary-e2, 19-actuators-power). The RC corner 1.6 kΩ·100 nF = 995 Hz is stated the same in 07-ac-impedance-filters and 08-lab-rc-filters (4 mentions).
- E-series: E12 list (10…82) at ±10%, E24 at ±5%, E96 at ±1%: 3 places (01-charge-voltage-current, glossary-e1, `sim/units.ts` E24 list, which is the standard set).
- Op-amp open-loop gain 1e5 (–1e6) and GBW ≈1 MHz (100 kHz at gain 10): 4 places (13-opamps, glossary-e4, `sim/parts.ts` gain 1e5).
- ADC steps: 10-bit at 5 V = 4.9 mV, 12-bit at 3.3 V = 0.806 mV, 10-bit at 3.3 V ≈ 3 mV: 4 places (08-lab, 15-microcontrollers ×2, 13-opamps).
- ATmega328P/Uno: 16 MHz, 32 KB flash, 2 KB RAM; MCU clocks "16–600 MHz" / "tens to hundreds of MHz": 6 places (15-microcontrollers ×3, glossary-e4 ×2, 14-digital-logic counter 4.1 ms, 16-serial-buses 117,647 baud from 16 MHz).
- Uno PWM: 490 Hz on pin 9, ≈980 Hz on pins 5 and 6; ADC ≈9,000 conversions/s (13 ADC clocks at 125 kHz → 9.6 k/s): 2 files, 6 mentions (08-lab-rc-filters, 12-lab-transistor-switch).
- Hobby servo: 20 ms/50 Hz, 1–2 ms covers ≈90°, 1.5 ms (1,500 µs) center, some take 0.5–2.5 ms, 4.8–6 V supply, slew 0.1–0.2 s per 60°: 4 files (19-actuators-power, glossary-e6, 15-microcontrollers TOP = 39,999, 21-lab). The 21-lab simulator's 300°/s is 0.2 s per 60°.
- UART: 9,600 and 115,200 baud, 10 bits per character (960 B/s; ≈11,500 chars/s), 8.68 µs per bit: 5 places (16-serial-buses, glossary-e5, 08-lab, 21-lab, `serial-waveforms.tsx`).
- I²C: 100/400 kHz, rise time 1000/300 ns, 400 pF; a 14-byte IMU read takes ≈390 µs at 400 kHz (recomputed ≈155 bit times × 2.5 µs) / "about 0.4 ms"; the same read over SPI at 8 MHz takes 15 µs: 4 places (16-serial-buses, glossary-e5, `serial-waveforms.tsx`, 20-flight-computers).
- CAN: classic CAN up to 1 Mbit/s over a few tens of meters, 8 data bytes, 120 Ω at each end: 2 places (16-serial-buses, glossary-e5). RS-485 is "up to ~1 Mbit/s" in the 16-serial-buses table, whose column is "Typical speed". TIA-485-A allows 10 Mbit/s only at ≈12 m (rate × length ≲ 1e7–1e8; TI SLLA272, https://www.ti.com/lit/pdf/slla272), so this is a fair typical figure for a vehicle harness. No change.
- RS-232 levels: "about ±5 to ±12 V" (16-serial-buses) and "about ±12 V" (glossary-e5) are compatible.
- Copper resistivity 1.7e-8 Ω·m (1.68e-8 at 20 °C): 1 place (01-charge-voltage-current).
- LiPo cell: 4.2 V full, 3.7 V nominal, floor about 3.0–3.3 V; 2S = 7.4 V: 5 places (19-actuators-power ×2, glossary-e6, 01-charge-voltage-current, 04-circuit-analysis).
- Battery internal resistance: "tens of milliohms" for a small LiPo cell, with examples of 20 mΩ and 50 mΩ: 4 places (19-actuators-power, glossary-e6, 01, 04).
- NiMH ×4: 4.8 V nominal, 5.2–5.6 V freshly charged; alkaline AA ×4 "about 6 V" (12-lab ×2) vs fresh "up to about 1.6 V each … about 6.4 V" (21-lab): 4 places, compatible.

Sensors
- MPU-6050: ±2 g → 16,384 counts/g (±16 g → 2,048), ±250 °/s → 131 counts/(°/s), ±1000 °/s → 32.8, 400 µg/√Hz, 0.005 °/s/√Hz, ≈260/256 Hz with the filter off, zero offset ±50 mg / ±20 °/s: 6 places (17-sensors table, 18-lab-imu, 14-digital-logic, 21-lab, glossary-e5, `_e5-imu.ts`). These match the datasheet.
- Consumer gyro and accelerometer bias in examples: 1 °/s typical, 0.02 °/s after calibration (17-sensors); 1 °/s (10-estimation-filters); 0.8–2.5 °/s (18-lab simulator note); "tens of milli-g" (glossary-e5): 5 places. All are compatible with the 11-gnc grade table's "Consumer ≳ 100 °/h, ≳ 10 mg".
- IMU grade table (bias and position error after 10 min: consumer ≳100 °/h / ≳10 mg / ≳100 km; tactical 1–10 °/h / ≈1 mg / 3–20 km; navigation ≈0.01 °/h / ≈50 µg / ≈100 m; strategic ≈0.0001 °/h / ≈1 µg / meters). I recomputed the navigation row: ½·50 µg·g·600² ≈ 88 m plus the tilt term ≈ 17 m. 5 places (11-gnc/02-inertial-navigation, glossary-gnc-1, `gnc/ins-drift-growth.tsx`, 08-attitude/03 "1–10 °/h good MEMS … 0.01 °/h navigation-grade", glossary-e5 gyroscope). One small difference: glossary-gnc-1 gives strategic as "≈ 0.0001–0.001 °/h", whose range contains the lesson's 0.0001. Compatible.
- Earth rotation 15.04 °/h = 7.292e-5 rad/s: every place compared agrees (11-gnc/02, glossary-gnc-1, others).
- GNSS update rate 1–10 Hz / "about once a second" / 1 Hz in the widget: 4 places (11-gnc/01 table, 11-gnc/02, 17-sensors, `ins-drift-growth.tsx`).
- Star tracker a few arcseconds at a few Hz; sun sensor degrees (coarse) to 0.01°–0.1° (fine); magnetometer attitude ≈1°: 3 places (08-attitude/07, glossary-attitude, 08-attitude/03).
- Earth's magnetic field: 25–65 µT at the surface (17-sensors, glossary-e5) and 20–50 µT in LEO (08-attitude/07). Compatible, because the field falls as $r^{-3}$.
- Barometer: ≈12 Pa per meter at sea level; 1 Pa resolves ≈8 cm / "of the order of 10 cm": 3 places (17-sensors ×2, glossary-e5, 09-control/11-kalman-filter "≈ −12 Pa/m").
- Pt100 0.385 Ω/°C and Pt1000 3.85 Ω/°C (3 places: 17-sensors, glossary-e5, 04-circuit-analysis); type K 41 µV/°C (2 places).
- Noise-equivalent bandwidth of a first-order filter: ≈1.6 f_c (17-sensors) and 1.57 f_c (glossary-e5).
- Loop and sample rates other than D1: attitude autopilot "50–100+ Hz", GPS 1–10 Hz, IMU hundreds of Hz (11-gnc/01); a 200 Hz budgeting example (20-flight-computers); 100 Hz complementary filters (10-estimation-filters, 21-lab BETA comment); 21-lab's simulator starts at 50 Hz and its bench sketch runs at 100 Hz (both said explicitly in the lab); `_e5-imu.ts` FS = 100; Saturn V 25 Hz / 2 s (1 place). No conflicts.

Power
- Solar cell efficiency: silicon ≈20–24% (lesson, glossary) and a "Silicon, 22%" sizer option; triple-junction ≈30% (lesson, glossary ×2, sizer, orbital-datacenter widget, 03-orbital-data-centers); single-junction limit "a little over 30%" / "roughly 30% in theory"; the Mars example assumes 25% cells (14-capstone/05): 9 places, compatible.
- Array output at 1 AU: 300–350 W/m² at the start of life: 3 places (02-space-power ×2, glossary-systems). Recomputed 1361 × 0.30 × 0.80 = 327 W/m².
- Array specific power: rigid 50–80 W/kg, flexible >100 W/kg (02-space-power, glossary-systems specific-power); α = 100 W/kg (03-orbital-data-centers ×3, `orbital-datacenter.tsx` RHO_ARRAY ≈ 3.3 kg/m²): 5 places. The 20 kg/kW (50 W/kg) whole power system in 03-propulsion/14-electric-propulsion is compatible, because it includes more than the array.
- Sunlight at Mars 1361/1.524² ≈ 590 W/m² (02-space-power, 14-capstone/05 text and hint); Juno ≈14 kW near the Earth → ≈500 W at Jupiter (1 place; 14 kW/5.2² = 518 W).
- LEO eclipse geometry apart from D2: 400 km 36.0 of 92.4 min; altitude table 200/550/1000/2000 km (recomputed 88.35 min/0.421/37.2; 95.5/0.372/35.55; 104.97/0.332/34.88; 127.04/0.275/34.98); GEO arcsin 8.7°, ≈69–72 min: 02-space-power, glossary-systems, 03-orbital-data-centers, `_power.ts`/`power-system-sizer.tsx`.
- Cycling: ≈16 cycles a day, 16 × 365 × 5 ≈ 29,000; DoD 20–40% in LEO and 70–80% in GEO; GEO "fewer than a hundred eclipses a year": 2 places each (02-space-power, glossary-systems depth-of-discharge).
- Battery pack specific energy 150 Wh/kg: 3 places (02-space-power, `power-system-sizer.tsx` ×2). 0.2 kWh/kg is assumed in a different application, the electric-pump batteries of 03-propulsion/10-engine-cycles, and is compatible.
- The worked example at 550 km and 1 kW (35.5 min eclipse, 2,190 Wh, 1.7 kW array, 5.2 m²; η_d 0.90, η_b 0.85, k 0.80, 30% cells) agrees with the sizer's constants and caption ("about 36 minutes … 1.7 kW … 2.2 kWh"). I recomputed it.
- RTG: MMRTG ≈110 W_e from ≈2,000 W_th, ≈6%, 45 kg, 2.4 W/kg; Pu-238 half-life 87.7 yr; Voyager 470 W at launch, 0.5^(49/87.7) = 0.68: 2 places (02-space-power, glossary-systems).
- Fuel cells (Apollo, Shuttle): 1 place.
- Radiation tolerance: TID "a few to a few tens of krad" for commercial parts and "100 krad or more" for rad-hard (01-space-environment, glossary-systems, 03-orbital-data-centers); 1 krad = 10 Gy (01-space-environment) ↔ 1 Gy = 100 rad (glossary-systems); SEU/latch-up/TMR/ECC/scrubbing described the same way in 20-flight-computers, glossary-e6, 01-space-environment and glossary-systems.

Not stated anywhere in content/ or src/widgets, so there was nothing to compare: MIL-STD-1553, SpaceWire, Ethernet rates, I²C 1 MHz / 3.4 MHz modes, specific STM32/ESP32/RP2040/Teensy clocks, Li-ion 3.6 V / 2.5 V figures, LiFePO4, NiCd, lead-acid, wire gauges, ISS electrical output, spacecraft bus voltages (28/50/100–120/160 V), Pu-238 W/g, free-inertial "≈1 nmi/h", and solar-array degradation per year (stated only once, in 02-space-power).

## Could not settle
- None.
