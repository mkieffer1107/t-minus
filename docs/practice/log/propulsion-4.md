# propulsion-4

Lessons 13 to 16 of Propulsion. All four pass `check`, `try.ts` with my own solutions, `arith.ts` on the new problems, `voice-lint` and `spelling`. I haven't looked at them in the app.

## solid-hybrid (90 min, was 38)

**Stops.** Derived: the equilibrium pressure from the mass balance; the burning area of a BATES segment after a distance *w* has burned (its answer goes on to the rule L = 3R + r₀). Kept as open questions: why the balance is stable only for n < 1, and the figure's n = 0.3 against 0.7.

**Practice**
1. `finish-the-throat`, half done: the throat diameter for a chosen pressure
2. `tube-progressivity` (existing)
3. `squeeze-the-throat`, steps: pressure and then thrust against throat area, then the most thrust a case limit allows
4. `pick-from-the-catalog`, choice under two limits: thrust to weight and a tested fin speed; asks for the burnout speed (momentum-impulse)
5. `fast-batch-or-extra-surface`, fault from a test record: how much extra surface was burning
6. `no-way-to-stop-it`: hydrazine to correct a solid motor's error (rocket-equation)
7. `the-faster-propellant`, written: a reply about n = 1.1

**Objectives** reworded so that each asks for something done. **Structure:** the grain section passed the length limit, so I added a heading, "Grains that hold their thrust", in the middle of it and moved the BATES paragraph after the star drawing. No existing heading changed.

## electric-propulsion (95 min, was 36)

**Stops.** Ion speed from the voltage; thrust from power; the best exhaust velocity; the Δv of a spiral. The cold-gas question stays as it was.

**Practice**
1. `finish-the-array`, half done: the electrical power for a Δv in a given time
2. `cold-gas-or-hydrazine`, choice: whole-system mass; either can win
3. `count-the-ions`, steps: thrust from beam current and voltage, numbers, then the un-ionized fraction from a flow meter
4. `optimal-isp` (existing; the prompt and the first hint no longer hand over the model)
5. `hold-it-down-low`, steps: longest life against drag, numbers, then a fixed thruster that may not hold at all
6. `days-to-spare`: an electric climb to geostationary orbit against a contract date (gravitation, rocket-equation)
7. `twice-the-isp`, written: a reply about doubling the specific impulse

## throttling-gimbaling (70 min, was 34)

**Stops.** Injector stiffness at a throttle setting; the gimbal's torque; the thrust difference that matches a gimbal angle. Settling time is still given, because it's one line.

**Practice** (six: the lesson is shorter)
1. `finish-the-throttle-range`, half done: the higher of two lower limits, injector and nozzle
2. `enough-engines-to-hover`: the fewest engines that suit both launch and landing (newtons-laws)
3. `thrust-through-the-middle`, steps: one of two engines out, the gimbal angle, the worst moment, the torque left over
4. `steer-by-throttle`: gimbals frozen, whichever engine runs out of room first
5. `is-the-third-burn-worth-it`: settling and chill-down against the Δv saved (rocket-equation)
6. `just-close-the-valves`, written: a reply about 35% throttle with fixed holes

**Objectives:** hover, restart and throttle range now ask for a number.

## design-an-engine (105 min, was 55)

The project's steps and their recorded measurements are unchanged.

**Stop.** The exit diameter straight from the requirement and the choices. I didn't ask for C_F at sea level or I_sp, because the drawing above them prints both. The two existing questions stay.

**Practice** (six, on top of the project's own steps)
1. `finish-the-chain`, half done: the chain run backward, from the pumps' flow to the thrust
2. `room-for-seven`: the chamber pressure forced by the width of the booster
3. `what-the-pumps-allow`, steps: pump power, numbers, then the pressure a turbine limit allows (engine-cycles, combustion)
4. `pick-the-bell`: the largest of four bells that stays attached and fits
5. `same-chamber-upstairs`: the booster's chamber in vacuum and how far it must throttle (newtons-laws)
6. `design-review` (existing, written; a project step points to it)

`nozzle-flow` is out of `exercises`: the problems supply its numbers.

## Not done, or worth knowing

- 13 and 14 each have six new problems and one existing one. In 15 all six are new.
- I wrote and then dropped three problems (chamber or nozzle from test readings, a bigger bell against its mass, ballast to hover) because the new ones in nozzle-performance do the same jobs.
- Assumed figures, sensible but not from a source: the hardware and tank masses in `cold-gas-or-hydrazine`, the chill-down flow and the "three times a clean fall" rule in `is-the-third-burn-worth-it`, the pump outlet at 1.6 times chamber pressure in `what-the-pumps-allow`, and the ±0.5 to 1% on specific impulse in `no-way-to-stop-it`. Each is stated in its prompt.
- In `pick-from-the-catalog` the motor codes are realistic but the total impulses are defined by the prompt, not by any maker's data.

## Needs a change elsewhere

- `catch` refuses the constant `pi` ("not one of `vars`"), although an answer may use it. I wrote `acos(-1)` in the catches of two stops (solid-hybrid, design-an-engine). The fix is in `fieldKeys` in `src/build/problems.ts`.
