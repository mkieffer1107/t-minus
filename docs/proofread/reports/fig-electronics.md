# fig-electronics: proofreading the electronics, thermal and systems figures

Status: finished. 23 of 23 assigned files read, each against the lesson passages that use it. 6 text fixes in 5 files.

## Files

### Thermal

- `src/widgets/thermal/_thermal.ts`: read, nothing wrong. The cryogen data at the normal boiling point checks out: LOX 90.2 K, 1141 kg/m³, 213 kJ/kg; methane 111.7 K, 423, 511; LH₂ 20.3 K, 70.8, 446.
- `src/widgets/thermal/_thermal2-coatings.ts`: read, nothing wrong. α and ε match the table in radiation-space, and every sphere temperature in that table reproduces.
- `src/widgets/thermal/equilibrium-temperature.tsx`: read, nothing wrong. The defaults give 278 K (5 °C), as the caption says. The shapes give 394 / 331 / 296 / 278 K and the coatings 282 / 203 / 157 / 495 K, as in the lesson's tables.
- `src/widgets/thermal/heat-modes.tsx`: 1 change.
  - Readout unit `W/m²·K` → `W/(m²·K)`. The lesson and §9 write h in W/(m²·K), and without the parentheses it reads as (W/m²)·K.
  - Checked: the defaults give 352 W/m² black-body, h = 7.05 W/(m²·K) and 1.4×. The caption's claims hold: radiation overtakes fast-moving air near 1,130 K, and "toward 1,500 K" is right too. The scale label is an editor item (below).
- `src/widgets/thermal/radiator-sizing.tsx`: 1 change.
  - Caption: "Now set the sink to 250 K, as if the panel were looking at a warm Earth, and the benefit of a hot radiator gets **smaller**." → "… gets **larger**." The old sentence is wrong in the figure's own model. With 100 kW, ε = 0.85 and two faces, raising the panel from 300 to 350 K takes the area from 128 to 69 m² against a 3 K sink (ratio 1.85, saving 59 m²), but from 247 to 93.5 m² against a 250 K sink (ratio 2.65, saving 154 m²). The lesson says the same at L196: "The penalty gets worse the closer the radiator's temperature is to the sink's … a 250 K coolant loop near a warm sink is a poor arrangement." This change alters the meaning on purpose; revert it if you'd rather fix the caption and the lesson together (see the editor items).
  - Checked: the defaults give 781 W/m², 128 m² and 640 kg, as in the lesson. 350/300 is the caption's 17%.
- `src/widgets/thermal/wall-profile.tsx`: 1 change.
  - Readout label `Outer surface · liquid air!` → `Outer surface · liquid air`. The exclamation mark goes, as §3 asks.
  - Checked: the defaults give q = 3.05 kW/m², a 96 K surface (frost), 97% of the resistance in the air film and R″ = 0.0687 m²·K/W. With 25 mm of foam, 233 W/m² and a 284.5 K (11 °C) surface, matching the caption and the lesson's :::think.

### Systems

- `src/widgets/systems/_power.ts`: read, nothing wrong. The eclipse formula matches the lesson.
- `src/widgets/systems/power-system-sizer.tsx`: read, nothing wrong. Defaults at 550 km, β = 0, 1 kW: T = 95.50 min, f = 0.3722, eclipse 35.6 min, array 1,700 W and 5.20 m², battery 2,190 Wh, 14.6 kg, β* = 67.0°, eclipse arc 134°. These agree with the lesson's worked example; one rounding note is listed under "Unsure / minor".
- `src/widgets/systems/orbital-datacenter.tsx`: read, nothing wrong. Defaults at 10 MW:
  - array 33,676 m², radiator 12,129 m² (906.9 W/m²), 338 t, 3.4 launches;
  - orbit $9,149 against ground $1,403 per kW·yr, a ratio of 6.52× (the lesson says about $9,200 and about 6.5×);
  - the mass-split percentages add to 100.

### Electronics

- `src/widgets/electronics/_schematic.tsx`: read, nothing wrong. It has no reader text. The symbols agree with the terminal orders in `sim/parts.ts`: battery long plate is +, the NPN arrow points out, the PNP arrow points in on the emitter, NMOS and PMOS have the right arrows and body ties, and the op-amp has − on top and + below.
- `src/widgets/electronics/_scope.tsx`: read, nothing wrong.
- `src/widgets/electronics/circuit-lab.tsx`: 2 changes.
  - Place hint: `` `Click on the grid to place a ${PARTS[tool].name.toLowerCase()} (its first terminal goes where you click). Esc cancels.` `` → `` `${PARTS[tool].name}: click on the grid to place it (its first terminal goes where you click). Esc cancels.` `` The old text lowercased the part names and used "a" before vowels. It showed "place a led", "a npn transistor", "a n-mosfet", "a op-amp", "a battery / dc source" and "a square / pwm source".
  - Duty-cycle value `` `${Math.round(v * 100)} %` `` → `` `${Math.round(v * 100)}%` ``. The same duty is drawn on the part as "30%" (`sim/parts.ts`), and the book writes "30%".
  - Checked: every other visible string (tool hints, tooltips, buttons, value entry, messages) against the lessons' mentions of Run / Edit, hover read-outs and the bold control names. The rest of the electronics proofreaders already checked the presets against the lesson text.
- `src/widgets/electronics/adc-sampler.tsx`: read, nothing wrong. A 3-bit LSB of 412.5 mV shows as "413 mV" (the lesson says 0.41 V), and 38 Hz sampled at 40 Hz aliases to 2 Hz. The lesson's **Bits** and **Signal frequency** exist.
- `src/widgets/electronics/bjt-load-line.tsx`: read, nothing wrong. The model is reproduced in `<scratch, not kept>/bjt.py`.
  - Defaults: V_CE 4.17 V, V_BE 0.670 V, I_C 1.77 mA, I_B 17.7 µA, P 7.37 mW.
  - At 5 V and 4.7 kΩ: V_CE 0.0705 V, I_B 0.911 mA, I_C 10.5 mA.
  - All of these are the lesson's numbers.
- `src/widgets/electronics/breadboard-map.tsx`: read, nothing wrong. The overlay holes match lab-bench-basics L293–300 and its "Spot the mistake" note.
- `src/widgets/electronics/filter-response.tsx`: read, nothing wrong. f_c = 994.7 Hz shows as "995 Hz". At 300 Hz it gives −0.4 dB, 0.957 and −16.8°; at the corner, −3.0 dB and −45.0°.
- `src/widgets/electronics/_e5-imu.ts`: read, nothing wrong. It has no reader text, and the constants match lab-imu.
- `src/widgets/electronics/imu-bench.tsx`: read, nothing wrong.
  - Controls, readouts, the 5 s / 20 s / 1° thresholds and "10 lines/s" match lab-imu.
  - The lesson's "about 0.7° level, almost nothing at 30°" is what the model's accelerometer biases (x 0.012 g, z 0.02 g) give: 0.67° and 0.02°.
  - The raw counts in its serial monitor print ASCII "-131". That's deliberate (it is what Serial.print sends), so it was left.
- `src/widgets/electronics/_e5-serial.ts`: read; no change (two editor suggestions below).
- `src/widgets/electronics/serial-waveforms.tsx`: read; no change.
  - Defaults: bit time 104 µs, 960 bytes/s and 11,520 at 115,200 baud. The rise time 0.847 × 4.7 kΩ × 200 pF = 796 ns against the 1,000 / 300 ns limits.
  - The slot texts agree with lesson 16 (8N1, START/STOP, ACK, SPI mode 0, 4 wires plus one CS per extra chip).
- `src/widgets/electronics/logic-playground.tsx`: 1 change.
  - Note text `'forbidden'` → `“forbidden”` (American double quotes, as the other figures use: “resistance”, “you”).
  - Checked: the latch logic against lesson 14. Pulse S settles in 2 gate delays; S = R = 1 forces both outputs to 0; "Release S and R together" oscillates forever. R's gate drives Q, as the lesson says. The half-adder readouts match the lesson's instructions.
- `src/widgets/electronics/_e6-gimbal-sim.ts`: read; no reader text. Its header comment says "Hopper H-1", which is a code comment the reader never sees.
- `src/widgets/electronics/servo-gimbal-rig.tsx`: read; no text change (one behavior item below). Every simulator number in lab-servo-gimbal reproduces (scratch script `<scratch, not kept>/gimbal-check.ts`):
  - P only: Kp 0.5, 0.9 and 2 all grow, with phase margins −6.4°, −8.6° and −12.7°.
  - Gentle gains: 4.8% overshoot, settles in 0.90 s.
  - Brisk gains: 5.6% overshoot, settles in 0.72 s; ω_c 9.26 rad/s and phase margin 39.5°.
  - With 50 ms of latency, 28.8% overshoot; at 80 ms, unstable.
  - Kd 1 with Kp 20: unstable.
  - Brisk at 10 Hz: 18.3% overshoot; at 5 Hz it never settles.
  - Gentle at 5 Hz: 10.4%.
  - Bump: brisk peaks at 3.23° and settles in 0.66 s; gentle peaks at 3.41° and settles in 1.14 s.
  - The button names **Replay** and **Bump it** exist.

## For the editor

### Behaviors and formulas (code, not changed)

1. **servo-gimbal-rig.tsx shows hyphen-minus signs, and on its default settings.** `const fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d) : "—")` formats:
   - the **Phase margin** readout, which reads "-9 °" at the defaults (Kp 0.9, Kd 0: phase margin −8.6°), and "-6", "-13" in step 3 of the lab, where the lesson says "the phase-margin readout is negative throughout";
   - the drawing's `θ = …°` and `δ = …°` labels, which go negative on every swing ("θ = -3.2°") and can show "-0.0".

   One-line fix: `const fmt = (v: number, d = 1) => (Number.isFinite(v) ? formatNumber(v, `.${d}f`) : "—");` with `formatNumber` imported from `../lib` (it prints "−" and turns −0.0 into 0.0). Checked: `bun` with the model gives these values.
2. **sim/circuit.ts lowercases part names** (not on anyone's list; the text shows in circuit-lab). The "shorted out" message reads `` `${p.spec.id} (${def.name.toLowerCase()}) is shorted out: both its ends are joined by a wire…` `` and gives:
   - "D1 (led)";
   - "Q1 (npn transistor)", "(pnp transistor)";
   - "(n-mosfet)", "(p-mosfet)".

   Use `def.name` as it is, or lowercase only a leading capital followed by a lowercase letter. Also, "both its ends" is wrong for three-terminal parts (transistors, op-amp). Suggest "all its terminals are joined by wires".
3. **serial-waveforms: the I²C "Time for this write" readout counts the drawn idle time.** `frame.t1 × bitTime` = 20.5 periods, which is 205 µs at 100 kHz. The closing slot text of the same frame says "20 clock periods moved one byte" (200 µs), and the lesson counts it the same way (9 + 9 + about 1 each for START and STOP). Either compute from the START to the end of STOP (19.5 periods), or say "about 20". Minor.

### Where the lesson should change

4. **06-thermal/04-radiators-heat-rejection.md L261** (the sentence before `radiator-sizing`): "then give the panel a warm sink and watch how much of the gain from running hot it takes back." This is backwards, for the reason given under radiator-sizing above: a 250 K sink makes running at 350 K instead of 300 K save 154 m² instead of 59 m². Suggested: "then give the panel a warm sink and watch every area grow, the cool panel's most, so that running hot pays even more." I changed the figure caption to "gets larger"; if you'd rather word both together, the caption could read "…warm Earth: every area grows, the cool settings most, so running hot matters even more."
5. **heat-modes reference line** "rocket-engine throat, ~100 MW/m²", drawn at the constant `xOf(1e8)`. Heat-transfer-modes L26 says "tens of megawatts per square meter, … roughly the flux leaving the surface of the Sun's photosphere" (63 MW/m²), and engine-cooling works its example at 39.8 ≈ 40 MW/m². "~100" is defensible for high-pressure engines (and engine-cooling's notes say 10–100+), but a reader will notice the mismatch with the sentence four screens earlier. Either draw the line at 5e7 with "~50 MW/m²", or let L26 say "tens of megawatts, up to about a hundred". The line's position is a constant, so it was not changed.

### Unsure / minor (no action needed unless you agree)

6. **_e5-serial.ts, UART data-bit labels** are "b0"…"b7". The lesson's UART drawing (serial-buses-uart-frame.svg) and the same figure's I²C and SPI modes say "D0"…"D7". Changing `` `b${i}` `` → `` `D${i}` `` would make them agree. Left alone because "b3" is not wrong.
7. **serial-waveforms, UART sample dots.** There is a dot in the middle of the start bit as well as in each data bit. The lesson (L43) describes the first read as 1.5 bit times after the edge, in the middle of D0. Real UARTs do re-check mid-start-bit to reject glitches, so the dot is defensible, but the slot text for "S" doesn't say so. It could add: "Most receivers look again in the middle of the start bit, to be sure the edge was not a glitch."
8. **serial-waveforms baud buttons** show "9600" and "115200" where the lesson writes 9,600 and 115,200. That's the usual way to write baud settings in code, so it was left.
9. **power-system-sizer caption** says "about 36 minutes of eclipse". The readout shows 35.6 (95.50 min × 0.3722 = 35.55), and the lesson's example and table say 35.5 min (0.372 × 95.5 with rounded factors). Both round the same 35.55. "about 35.5 minutes" would match the lesson word for word.
10. **Presets in `src/widgets/electronics/circuits/`** (not on anyone's list; their text shows in circuit-lab):
    - "Ripple (p-p)" (half-wave-rectifier) against "Ripple (pk–pk)" (pwm-rc-filter);
    - pullup-button's description uses British single quotes: "the 'high' level" (ohmmeter uses “resistance”);
    - "read-out" (ohmmeter, pmos-high-side, pwm-rc-filter) against "readout" elsewhere. The lessons use both.

## Checks

- `bun run typecheck`: passes, with no errors in any file.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 130 pass, 0 fail. All 17 of my figures render, and the radiator-sizing QA test passes. No test quotes any text I changed.
