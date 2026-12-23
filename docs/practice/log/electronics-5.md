# electronics-5: lab-imu, actuators-power, flight-computers, lab-servo-gimbal

All four pass `check` (0 errors, 0 warnings), `try.ts` with my own solutions in a spec file, `arith.ts`, `voice-lint.ts` (0 flags) and `spelling.ts`. I didn't look at the pages in a browser, and I didn't run `bun test` or the whole-course check.

In both labs the steps, warnings and measurements are as they were, and every formula stop comes after the last of them in its section.

## lab-imu

**Stops**
1. Tilt from gravity: the tilt error that the axis offsets make, $b_x\cos\theta - b_z\sin\theta$. It explains the error the simulator showed at 0° and 30°.
2. The gyro and its bias: how the angle wanders from noise alone, $\sigma\sqrt{t\,\Delta t}$.

**Practice**
1. `bytes-to-tilt` (half done, L2): raw burst bytes to a tilt; two's complement and the quadrant.
2. `flip-calibration` (existing, L3).
3. `time-on-the-pad` (3 steps, uses probability-noise): error after averaging; how long to stand still; how much warming undoes it.
4. `which-range` (engineering call, L2): the range that holds the flight's peak, then the counts for a 1° lean.
5. `turned-a-right-angle` (diagnosis from a log, L3): which gyro range was really set.
6. `near-the-pivot` (method not named, uses oscillations, L3): how close to the pivot the IMU must sit.
7. `two-estimates` (existing, written).

**Objectives** sharpened to match. `exercises`: sensors, digital-logic, probability-noise, oscillations. I took serial-buses out, because no practice problem needs it. `minutes` 65 to 130 (rule 100, plus about 30 at the bench).

**Not done:** the tilt formula itself is still worked in the text, because lab steps follow it in the section.

## actuators-power

**Stops**
1. A motor's steady speed under load, $V/k - R\tau/k^2$.
2. The most mechanical power it can give, $V^2/4R$.
3. The sag with a bulk capacitor after a time t.
4. A buck converter's input current.

**Practice**
1. `a-quarter-turn` (half done, L2): time for a geared motor to open a ball valve.
2. `battery-sag` (existing).
3. `fin-under-load` (3 steps, uses aero-forces): a servo's holding error; the real fin angle; the airspeed that drives the fin back.
4. `pack-or-lead` (diagnosis): replace the pack or the lead, and the voltage at the board afterwards.
5. `valve-closes-late` (3 steps, uses inductors-rlc and transistors-mosfet): decay time with a Zener; number; the largest Zener allowed and the new delay.
6. `how-long-a-hold` (method not named, L3): minutes on the pad from a pack, with a reserve for flight. The C rating isn't needed.
7. `igniter-review` (written): reviewing an unsafe igniter channel, with two numbers.

**Objectives** all five rewritten. "Explain why" an H-bridge is needed is gone, since nothing in the seven tested it; the text is still there. `exercises`: transistors-mosfet, inductors-rlc, aero-forces. `minutes` 45 to 125, by the rule. `speed-torque-line` got `lhs`, `symbols` and a `catch`.

## flight-computers

**Stops**
1. Deadlines: how long a log buffer takes to empty after a stall, $D t_s/(W - D)$. The paragraph around it is new.
2. State machine: false triggers per second with N in a row, $f p^N$. The old text gave $p^N$ and then the rate for one case.
3. Voting: $R_\text{TMR}$. The old derivation is the answer, in full.

There's also an ordinary think in "Failing safe": a MOSFET that failed shorted months ago, and how the computer could find out.

**Practice**
1. `will-it-fit` (half done, L2): the average load is worked and is the wrong number; find the fastest allowed loop rate from the worst pass.
2. `watchdog-setting` (method not named, uses first-order-odes, L2): the longest timeout for an unstable launcher. The pass times aren't needed.
3. `how-many-in-a-row` (3 steps): N from the allowed number of false liftoffs; a whole N; what a windy day does to it.
4. `set-the-backup` (two constraints, uses sensors, L3): the room between the earliest and latest timer setting, signed. Negative in 63% of variants.
5. `one-or-three` (engineering call, L3): one hardened computer or three commercial ones that share software. Signed; the hardened one wins in 26%.
6. `wobble-in-the-telemetry` (diagnosis, uses sensors, L3): which bending mode aliased to the wobble that was seen.
7. `fail-safe-igniter` (existing, written). It had no number, so the prompt now also asks for a continuity resistor and a backup time.

**Objectives** rewritten around these. `exercises`: added first-order-odes. `minutes` 50 to 110, by the rule. `tmr-reliability` got `lhs` and two catches.

**Not done:** no stop on the failure probability in ε, which comes straight after stop 3. Nothing in Radiation was worth deriving.

## lab-servo-gimbal

**Stops**
1. Measuring the servo: the complementary filter's time constant, $T/(1-\beta)$. The old derivation is the answer.
2. Closing the loop: the least $K_d$ that stops the swings growing when the loop has a small delay, $K_p\tau$. New. The lab's own simulation code puts the edge at 0.045 s for $K_p = 0.9$, which is what the formula gives. It only holds near the edge, and the text says the next section does the real design.

**Practice**
1. `gains-for-another-rocket` (half done, uses pid-control, L2): $K_p$ from a settling time.
2. `horn-falls-short` (diagnosis, L2): the right `US_PER_DEG` from two readings that also contain a shift.
3. `what-will-the-meter-say` (method not named, uses serial-buses, L2): pin 13's frequency when the log may be too long for the tick. The log is the limit in about 62%.
4. `how-late-can-it-be` (3 steps): longest latency; number; the crossover a slower computer allows.
5. `knock-at-touchdown` (method not named, L3): the largest rate of turn a gimbal at its limit can catch, throttled down.
6. `which-servo-which-lever` (engineering call, uses actuators-power, L3): two servos, any lever, limited travel.
7. `desk-to-engine` (existing, written). The prompt now asks for one number as well.

**Objectives** four of the five are new or reworded. `exercises`: added serial-buses. `minutes` 80 to 145 (rule 110, plus about 35 at the bench). `pulse-calibration` accepts ±5 µs where it was ±2, because the right answer to three figures was refused in most variants.

**Not done:** the two gain formulas are still worked in the text, because the step that uses them follows in the same section. The same goes for the phase cost of a delay.

## Unsure

- `aero-forces`, `oscillations`, `digital-logic`, `probability-noise` and `first-order-odes` are now in `exercises` of lessons that don't list them as prerequisites. They come earlier in the course.
- In `pack-or-lead`, someone who just replaces whichever part drops most is right in about two thirds of variants. In `which-servo-which-lever`, someone who forgets the travel limit is right in 62%.
- `speed-torque-line` and `tmr-reliability` now repeat a stop. Neither is in the practice.
- These are typical values I chose, not taken from a source: the servo stiffness, winding values, vibration levels and igniter currents, the upset rates and the common-fault odds in `one-or-three`, and the servo data in `which-servo-which-lever`. Each prompt gives them.
- The bench time in the two labs' `minutes` is what the old figure left over after the reading. Nobody has timed it.

Nothing needs changing in other files.
