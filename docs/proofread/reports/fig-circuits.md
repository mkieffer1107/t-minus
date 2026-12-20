# fig-circuits: proofreading and checking the circuit presets, sim messages and figure toolkit (PAUSED, partly done)

Summary:
1. I simulated all 39 presets. 37 were also checked against their lesson passages. For gate-pulldown and valve-driver I ran the simulation and read the wording, but did not compare them with their lessons.
2. I made 17 string edits: 10 preset files, 3 in sim/circuit.ts, 1 in sim/parts.ts. I also fixed one formatting bug in sim/units.ts: rounding up to a new digit gave 4 figures, so 9.9996 V showed as "10.00 V".
3. Some lesson sentences are wrong and the presets are right. They are listed below with replacements; I did not edit any lesson.
4. Not started: the whole toolkit `src/widgets/lib/*` (Plot, controls, svg, hooks, index, jax, lab, math) and `src/widgets/registry.ts`.
5. Checks: `bun run typecheck` is clean. `bun test` on circuits, qa-fig-electronics, widgets, qa-widgets-a and qa-widgets-b gives 212 pass, 0 fail.

## Changes (file, before → after, why)

Presets (`src/widgets/electronics/circuits/`):
- pullup-button.ts: `the 'high' level` → `the “high” level`. The book uses curly double quotes.
- superposition-two-sources.ts: `B1 and B2 both push current into the middle node X through R1 and R2; R3 carries it to ground.` → `B1 feeds the middle node X through R1, B2 feeds it through R2, and R3 runs from X to ground.` The old sentence is false: with both sources on, I(R2) = +1.42 mA flows from X *into* B2.
- reverse-polarity.ts: `the diode's drop, about 0.7 V, all the time.` → `about 0.8 V here`. The simulated drop is 769 mV at 82.3 mA, and the lesson says 0.77 V.
- diode-or.ts: `both feed the load through their own diode` → `both feed the load, each through its own diode`. This is grammar only.
- rl-kick.ts:
  - `(the 10 kΩ insulation/meter resistance)` → `(the 10 kΩ leakage path across the switch)`, to match lesson 06.
  - `Now close S2 to add the flyback diode and open S1 again: the spike is clamped to about 0.7 V above the supply` → `Now close S2 to add the flyback diode, then close S1 and open it again: the spike is clamped to about 0.8 V above the supply`.
  - Why: S1 is already open at that point, so the reader has to close it first. The clamp peak is 12.78 V, and the lesson says 12.8 V.
- Percent written as the book writes it, `5%` not `5 %`:
  - battery-resistor.ts goal `(±5 %)`
  - rc-charge.ts, description and goal `63 %`
  - rlc-ring.ts goal `10 %`
  - pwm-rc-filter.ts goal `20 % and 80 %`
  - opamp-noninverting.ts and opamp-inverting.ts goals `±5 %`

Simulator (`src/widgets/electronics/sim/`):
- parts.ts: LED parameter label `Forward voltage @ 10 mA` → `Forward voltage at 10 mA`. The `@` is shorthand the book doesn't use.
- circuit.ts, source short:
  - `a wire (or a closed switch) joins its two terminals directly.` → `its two terminals are connected directly, with no part between them.`
  - Why: a closed switch never triggers this check, which only sees terminals on the same node. A switch short is caught by the separate live ">100 A would flow" message. The check also fires when both terminals sit on ground symbols, with no wire involved.
- circuit.ts, loose-terminal message: `Not connected at one end:` → `Not connected at one or more terminals:`.
  - Why: it also fires for parts with both ends loose and for 3-terminal parts.
  - The tests' /not connected/i and /Not connected/ still match.
- circuit.ts, floating-island message: `voltages are not defined (they read about 0 V).` → `voltages are not defined and the readings there mean nothing.`
  - Why: an island that contains a source does not read about 0 V. A separate 9 V battery loop read −4.50 V and +4.50 V.
- units.ts `engParts`: a rounding carry now keeps 3 significant figures. 9.9996 → "10.0 V" (was "10.00 V"), 0.099996 → "100 mV" (was "100.0 mV").
  - Seen in: ohmmeter with RX = 100 Ω ("100.0 mV") and RX = 10 kΩ ("10.00 V"), and emitter-follower with Vin = 10 V.
  - Display only. 4.7 kΩ, 100 nF, 1.001 kΩ and 3.20 mA are unchanged.
- Left unchanged after checking: the "shorted out" message that was rewritten today. It is correct.

## Lesson sentences that are wrong (preset is right). NOT edited; for the lesson editors
- content/07-electronics/04-circuit-analysis.md L358: delete `(RT's label still says 1 kΩ, because it's rounded to three figures)`, or replace it with `(RT's label now reads 1.001 kΩ)`. formatValue keeps the typed digits.
- content/07-electronics/09-diodes.md L338 and 12-lab-transistor-switch.md L253: `leaps to about 1,200 V` → `leaps to about a kilovolt`. The Peak voltage read-out shows 1.00 kV, because the 2 µs steps miss the top. The lesson 06 wording, "about 1 kV", is right.
- content/07-electronics/06-inductors-rlc.md L189: `settles within about 50 µs` → `within about 100 µs`. At 50 µs the switch node is still at 17.9 V. The final 11.9 V is right.
- content/07-electronics/14-digital-logic.md L115: delete `(the simulation shows picoamps of leakage)`. The leakage is 14–18 pA, below the 200 pA display floor, so the Supply current read-out shows 0 A in all four cases.
- 14-digital-logic.md L353: says the pin drops "to 0 V", but the read-out shows `330 nV` (0.33 mA through the closed switch's 1 mΩ). The fix is a display-floor decision; see "Left" below.
- 13-opamps.md, buffer: "Close **S1** and turn **RL** down". The controls are labelled "Connect the load" and "Load RL". I did not check the exact line.

## Claims verified by simulation (the number I got)
- battery-resistor:
  - 9.00 V, 9.00 mA, 81.0 mW; at 5 V: 5.00 mA, 25.0 mW.
  - 9.1 kΩ gives 989 µA, goal met.
- ohmmeter: 1.00 mA; RX 1 kΩ gives 1.00 V; S1 closed gives −3.30 V.
- ammeter-placement: 5.00 mA; meter across the battery gives 5.00 A and 25.0 W.
- led-resistor:
  - 1 kΩ: 3.16 mA. 220 Ω: 14.0 mA. 330 Ω: 9.40 mA. Blue at 330 Ω: 6.14 mA.
  - 47 Ω: 63.9 mA, with the overload warning.
- series-parallel: 2.81 mA; closed: 3.60, 2.45 and 1.15 mA.
- voltage-divider: 4.50 V; 20 kΩ gives 3.00 V.
- loaded-divider: 4.50, 4.29, 3.00 V and 750 mV.
- superposition: 8.12 V = 6.83 + 1.29 V.
- thevenin-match: matched at 6.00/6.00, loaded 1.88/1.88.
- battery-sag: 3.52 V and 3.52 A; 51 mΩ gives 36.3 A.
- wheatstone: −119 mV; balance at 1.1 kΩ; 1.001k gives −1.25 mV; 1.101k gives −1.14 mV.
- rc-charge: 3.16 V at 1 s; 4.97 V at 5 s.
- capacitor-holdup: 4.5 V at 9.6 ms; 3 V at 50.1 ms.
- rl-kick: peak 1.00 kV; diode clamp 12.78 V; decay 0.90 ms.
- rlc-ring: peak 8.64 V; critical damping at 200 Ω.
- rc-lowpass, ratios: 300 Hz 0.957; 1 kHz 0.705; 3 kHz 0.315; 10 kHz 0.099.
- rc-highpass: 300 Hz 0.289.
- pwm-rc-filter, ripple: 2.35 V, 255 mV, 54.2 mV, 25.5 mV. Settling t90 is 0.231 s.
- half-wave-rectifier:
  - Peak 9.29 V, average 2.84 V.
  - With C: average 8.52 V, ripple 1.52 V. With 1000 µF: ripple 173 mV.
- zener-regulator: 5.14 V; 5.09 to 5.18 V across the supply range; RL = 220 Ω gives 4.50 V.
- reverse-polarity: 8.23 V and 82.3 mA.
- diode-or: 6.62 V and 141 mA; D2 at −1.62 V; S1 open gives 4.23 V.
- npn-switch:
  - RB 470 kΩ: 925 µA, VCE 2.62 V. RB 100 kΩ: 4.31 mA.
  - RB 47 kΩ: 0.170 V. RB 4.7 kΩ: 8.32 mA, VCE 64.7 mV.
- emitter-follower: 3.92 V; 100 Ω load gives 2.14 V.
- nmos-led-switch: 14.0 mA, VDS 3.91 mV; 1.55 V gives 2.17 mA; 1.5 V gives 0.
- pmos-high-side: 499 mA, VDS −23.8 mV.
- opamp-noninverting: amplitude 5.50 V (gain 11); clips at ±12.000 V; gain-5 goal met with 4.7k/1.2k (4.92).
- opamp-inverting: gain 2.200; Rf 100 kΩ gives 9.999, goal met; |V−| peaks at 11 µV.
- opamp-buffer: 4.50 V with RL = 10k, 1k and 100 Ω.
- bridge-difference-amp: ΔR 10 Ω gives 11.8 mV and 3.68 V. Balanced, the bridge output is 13.1 µV and Vout 2.50 V.
- opamp-comparator, LED on-time: 33% at 1 V, 23% at 1.5 V, 0 at 2 V.
- mosfet-pwm:
  - D 0.25: 239 mA. D 0.75: 870 mA.
  - Ripple 0.234 A at 1 kHz, 0.048 A at 5 kHz.
  - 0.9 A needs D ≈ 0.774.
- h-bridge-switches: ±3.00 A.
- servo-brownout: lowest supply 4.31 V (1.37 A); with 2200 µF 4.87 V; with 1000 µF 4.47 V.
- cmos-inverter: 0 A up to 1.5 V; peak 1.000 mA at 2.50 V; 0 A from 3.5 V.
- cmos-nand: output 5, 5, 5, 0 V.
- pullup-button: 3.27, 3.00 and 1.65 V; pressed 330 µA.
- gate-pulldown: floating gate stays at 3.30 V and the valve at 494 mA; with the pull-down the gate is below 1.5 V in 0.16 ms.
- valve-driver: idle 1.20 mA and 12.0 V; fired 494 mA and 143 mV; release peak 12.8 V; harness open gives 0.

## Status for picking this up later
- Presets fully checked: the 37 listed above.
- Simulated but not compared with their lessons: gate-pulldown, valve-driver.
- sim/: all of it was reviewed.
  - circuit.ts: every message, tested with built faulty circuits.
  - parts.ts: names and labels.
  - units.ts: formatting.
  - types.ts and engine.ts: no strings a reader sees.
- lib/ and registry.ts: NOT read.

## Left, with reason
- Display floor for dust (units.ts `FLOOR`) needs a decision. Raising V to 1e-6 and A to 1e-9 would hide:
  - pullup "330 nV" (lesson says 0 V)
  - pmos-high-side off "VGS = −250 nV" (lesson says 0)
  - npn-switch open "IC = 269 pA"
  - Against that, lesson 14 L115 claims picoamps are shown. Pick one and fix the other.
- Logic, not strings:
  - The floating-island check flags a supply rail whose net reaches ground through no part, but the rail's node really reads its value.
  - A current source into an open circuit gives 1 GV with no message.
  - The "no single solution" message: I could not make it fire. Two batteries or rails fighting give the "short-circuited: 2.00 MA would flow" message instead, so its examples may never be seen.
- Small, not done (time):
  - The LED message prints its rating as "30.0 mA"; formatValue would give "30 mA".
  - "MA" (mega-amps) is easily misread as mA.
  - Hidden probe label "I(R2) (right to left)" in superposition has the sign backwards. It is hidden, so no reader sees it.
- wheatstone-bridge description uses a different procedure (1.101k, "about a millivolt", sim −1.14 mV) from the lesson's (1.001k, −1.25 mV). Both are true; aligning them is optional.
