# fig-electronics: the editor's pass

I settled all ten items under "For the editor" and the two notes in "Files" (the gimbal comment and the IMU's ASCII minus). I also re-read the proofreader's six wording changes and kept all of them. Two of the items ask for a change to a file that isn't mine. I couldn't make those, so the exact replacements are below.

## The reported items

### 1. servo-gimbal-rig prints a hyphen for a minus sign: fixed

- **Found.** `fmt` used `toFixed`. At the default settings (Kp 0.9, Kd 0) the phase margin is −8.56°, and the readout showed "-9". At Kp 2 it showed "-13". The drawing's labels read "θ = -6.2°" at Kp 0.7, and a value just below zero printed as "-0.0".
- **Changed** in `src/widgets/electronics/servo-gimbal-rig.tsx`:
  - `formatNumber` is now imported from `../lib`.
  - Old: `const fmt = (v: number, d = 1) => (Number.isFinite(v) ? v.toFixed(d) : "—");`
  - New: `const fmt = (v: number, d = 1) => (Number.isFinite(v) ? formatNumber(v, `.${d}f`) : "—");`
- **Result.** The figure now shows "−9", "−13", "θ = −6.2°", and "0.0" where it used to show "-0.0". Positive values look the same as before. The `.Nf` format only adds a thousands comma from 10,000 up, and nothing in this figure gets that large.
- **Lesson.** Step 3 says "the phase-margin readout is negative throughout", which still holds. No lesson quotes a value in the old form.

### 2. radiator-sizing caption: "smaller" was wrong, and the caption is reworded

- **Checked against the figure's own model** (100 kW, ε 0.85, two faces), raising the panel from 300 K to 350 K:

  | Sink | Area at 300 K | Area at 350 K | Saved | Ratio |
  |---|---|---|---|---|
  | 3 K | 128.1 m² | 69.1 m² | 58.9 m² (46%) | ×1.85 |
  | 200 K | 159.6 m² | 77.4 m² | 82.2 m² | ×2.06 |
  | 250 K | 247.4 m² | 93.5 m² | 153.9 m² (62%) | ×2.65 |

  Running hot gains more against a warm sink, whether you measure it in square meters saved, as a ratio or as a fraction. So the original "gets smaller" was false, and the proofreader's "gets larger" is true.
- **Changed** in `src/widgets/thermal/radiator-sizing.tsx`. I kept the proofreader's meaning but reworded it to tell the reader what to look for.
  - Proofreader's text: "…as if the panel were looking at a warm Earth, and the benefit of a hot radiator gets larger."
  - New text: "…as if the panel were looking at a warm Earth. Every area grows, and the cooler the panel the more it grows, so running hot pays off even more."
- **The lesson sentence** (`content/06-thermal/04-radiators-heat-rejection.md` L261, "…watch how much of the gain from running hot it takes back") changed on disk while I was working. It now reads: "…then give the panel a warm sink and watch every area grow, a cool panel's most of all, so that running hot is worth even more." That agrees with the figure, so it needs no replacement from me. The solution of problem `warm-sink-penalty` (L196) already agreed.

### 3. The shorted-out message in sim/circuit.ts: fixed, message string only

- **Found.**
  - The message printed "D1 (led)", "Q1 (npn transistor)", "Q1 (n-mosfet)" and "U1 (op-amp)".
  - "both its ends are joined by a wire" is wrong for parts with three terminals. It is also wrong for a part whose two ends sit on ground symbols, where there is no wire.
  - "so no current goes through it" is false in three cases a reader can reach. I simulated each one:
    - A shorted current source (placed from **More parts…**) still carries its 10 mA.
    - An inductor that is shorted while carrying current keeps its 5 mA circulating, because the lab keeps the circuit's state across edits.
    - An op-amp with all three pins joined sinks 5 mA through its output.
- **Changed** in `src/widgets/electronics/sim/circuit.ts`, line 305:
  - Old: `` `${p.spec.id} (${def.name.toLowerCase()}) is shorted out: both its ends are joined by a wire, so no current goes through it.` ``
  - New: `` `${def.name} ${p.spec.id} is shorted out: its terminals are connected to each other, so there's no voltage across it.` ``
  - With the name first, each part keeps its own capitals at the start of the sentence: "LED D1", "NPN transistor Q1", "N-MOSFET Q1", "Op-amp U1", "Zener diode D2", "Resistor R1".
  - "No voltage across it" is true for every part type.
- **Left alone:** the message for a shorted source, "a wire (or a closed switch) joins its two terminals directly". A closed switch never triggers this check, because only wires and ground symbols join nodes. The text is still right for the wire case it fires on, and nobody reported it. If anyone wants it exact: "its two terminals are connected directly, with no part between them".
- **No lesson quotes either message.** `bun test tests/circuits.test.ts`: 79 pass, 0 fail.

### 4. Lesson sentence for radiator-sizing

This is covered under item 2: the lesson editors have already rewritten L261, and it now agrees with the figure.

### 5. heat-modes: the throat line at "~100 MW/m²": fixed in the figure

- **Found.** Several places say "tens of" MW/m², against the figure's ~100:

  | Where | What it says |
  |---|---|
  | heat-transfer-modes L26 (the figure's own lesson) | "tens of megawatts per square meter", about the Sun's 63 MW/m² |
  | engine-cooling L30 | "tens of megawatts per square meter and more than that in the engines with the highest chamber pressures" |
  | engine-cooling worked example | 39.8 MW/m² |
  | engine-cooling L392, L396, L404 | "tens of MW/m²" |

  The line's position is a constant, so it can change.
- **Changed** in `src/widgets/thermal/heat-modes.tsx`:
  - `const xThroat = xOf(1e8);` → `const xThroat = xOf(5e7);`, with a comment.
  - Label "rocket-engine throat, ~100 MW/m²" → "rocket-engine throat, ~50 MW/m²".
  - The label still fits: it ends at x ≈ 561 of 640, on its own row under the Sun label.
- **No lesson quotes the figure's 100.**

### 6. UART data bits labeled b0–b7: changed to D0–D7

- In `src/widgets/electronics/_e5-serial.ts`: `` label: `b${i}` `` → `` label: `D${i}` ``.
- This matches the lesson's drawing (serial-buses-uart-frame.svg labels the bits D0…D7) and this figure's own I²C and SPI modes.

### 7. The UART sample dot in the start bit: kept, and explained

- **Found.** The figure puts a dot half a bit after the start edge. The lesson (L43 and its drawing) describes the first read as coming 1.5 bit times after the edge, in the middle of D0.
- The dot is what real receivers do: the AVR USART and the 16550 check the middle of the start bit to reject noise spikes. So I kept it. The S slot is the one shown by default, so its text now says why the dot is there.
- **Changed** in `_e5-serial.ts`, the UART "S" slot description:
  - Old: "Start bit: the falling edge tells the receiver a byte is coming and starts its bit timer."
  - New: the same sentence, plus "Most receivers look again half a bit later, to check that the line is still low and the edge wasn't a glitch."

### 8. Baud buttons "9600" and "115200": left

That is how the setting is written in code and in the Arduino Serial Monitor.

### 9. power-system-sizer "about 36 minutes of eclipse": left

The figure computes 35.550 min and shows 35.6. The lesson's 35.5 comes from its rounded factors (0.372 × 95.5). "About 36" is true of both. "About 35.5" would sit next to a readout that says 35.6.

### 10. The circuit presets: not on my list, so not changed

Exact replacements for whoever owns `src/widgets/electronics/circuits/`:
- `half-wave-rectifier.ts:29` `label: "Ripple (p-p)"` and `pwm-rc-filter.ts:29` `label: "Ripple (pk–pk)"` → both `label: "Ripple (peak-to-peak)"`. The lessons write "peak-to-peak" ten times and never "p-p" or "pk–pk". No lesson names this readout.
- `pullup-button.ts:7`: "the 'high' level sags out of the valid range." → "the “high” level sags out of the valid range."
- "read-out" against "readout": the lessons use both (20 "readout", 13 "read-out"). That is a matter of taste, so I'd leave it.

### Notes from the proofreader's file list

- The "Hopper H-1" header comment in `_e6-gimbal-sim.ts` is a code comment the reader never sees. Left.
- The imu-bench serial monitor prints an ASCII "-131". That is literally what `Serial.print` sends, so it was left.

## Changes nobody reported (same kinds of fix as above)

- `src/widgets/electronics/imu-bench.tsx`, `fmt`: a value that rounded to zero printed "−0.000" or "−0.0°".
  - Old: `(v >= 0 ? "+" : "−") + Math.abs(v).toFixed(d)`
  - New: the sign is "−" only when `v < 0` and the rounded magnitude isn't 0, so a value that rounds to zero reads "+0.000".
- Percent signs. The book writes "80%" (734 times, against 57 with a space), and the proofreader made the same change to circuit-lab's duty:
  - `_e5-serial.ts`: "80 % efficiency" → "80% efficiency".
  - `serial-waveforms.tsx`: readout label "Rise time 0.85 RC (30→70 %)" → "(30→70%)".

## The proofreader's wording changes

I re-read all six and kept them:
- `circuit-lab.tsx`:
  - the place hint is now "LED: click on the grid to place it…"
  - the duty reads "30%"
- `logic-playground.tsx`: “forbidden” in double quotes.
- `heat-modes.tsx`: the unit is W/(m²·K).
- `wall-profile.tsx`: "liquid air" without the exclamation mark.
- `radiator-sizing.tsx`: "larger" was right, and I reworded it as described in item 2.

## Lesson sentences that need changing

None now. L261 of radiators-heat-rejection was changed by the lesson editors during this pass and now agrees with the figure. No lesson or problem quotes a number I changed: I searched for 205 µs, 100 MW/m², b0/b7 and the old message text.

## Tests

- `bun run typecheck`: clean, with no errors in any file.
- `bun test` on widgets.test.tsx, qa-widgets-a.test.tsx, qa-widgets-b.test.tsx, servo-gimbal.test.ts, circuits.test.ts, figures.test.ts, imu-bench.test.ts and the new qa-fig-electronics.test.tsx: 238 pass, 0 fail.
- New file `tests/qa-fig-electronics.test.tsx` has three tests. Each would fail on the old code:
  - the gimbal rig shows "−9" and "θ = −6.2°", with no "-digit" in its text;
  - the I²C write reads "200" µs at 100 kHz, and the UART bits are D0–D7;
  - the shorted-out message starts with "LED D1" or "NPN transistor Q1", with no lowercased names and no "both its ends".

## Files I edited

- `src/widgets/electronics/servo-gimbal-rig.tsx`
- `src/widgets/electronics/_e5-serial.ts`
- `src/widgets/electronics/serial-waveforms.tsx`
- `src/widgets/electronics/imu-bench.tsx`
- `src/widgets/thermal/heat-modes.tsx`
- `src/widgets/thermal/radiator-sizing.tsx`
- `src/widgets/electronics/sim/circuit.ts` (one message string)
- `tests/qa-fig-electronics.test.tsx` (new)
