# math-1: approximations, complex-numbers, linear-algebra, eigenvalues

All four are finished: 0 errors and 0 warnings from the check, every new problem solved again from its prompt in a spec file (exact methods where the lesson uses an approximation), all catches answered, printed arithmetic clean. Kinds: H half-done, S derive then use, N nobody names the method, E needs an earlier lesson, C engineering call, W written.

## approximations (minutes 35 → 90)

**Stops** (4 with a formula, 1 without)
1. The straight line for g(h) about the surface.
2. The percent rule, Δy/y = nΔx/x, for a power law.
3. How far the true gravity curve lies above that line, 3g(h/R)².
4. The sine series up to x³.
5. (plain) How high the gravity line can be used if 0.1% is allowed.

**Practice**
1. `warmer-radiator` H: how many kelvins hotter a radiator runs for a few percent more heat.
2. `loosest-gauge` N E C: the loosest pressure gauge that still gives the mass flow to a stated accuracy (needs the orifice flow from `fluids`).
3. `taylor-small-burn` (was there): second-order series.
4. `over-the-horizon` S, 3 parts: line-of-sight height s²/2R, its value, what a tower buys.
5. `catch-the-station` N: how far below the station a cargo ship must fly to arrive on time.
6. `drag-line-check` N C: is a simulator's drag slope wrong, and by how much, or is it only curvature (0 in about half the variants).
7. `keep-the-sine` W: answer a reviewer who wants every small-angle approximation removed.

**Changed in the text.** The opening gave the gravity formula away, so it now says only "a straight line". The table of series stood right above the question about the sine; it now comes after it. The last think gave its answer away through the key box and asks the inverse question instead (the 200 km check went with it).

**Objectives.** The fourth now ends "good enough for the job".

## complex-numbers (35 → 85)

**Stops** (3 with a formula; the plain one on (1 + j)² was there)
1. What function the real terms of e^{jθ} add up to.
2. The amplitude of A₁ + A₂e^{jφ}.
3. What two derivatives multiply a phasor by.

**Practice**
1. `pump-on-a-shaking-stand` H: subtract the stand's own vibration.
2. `second-quadrant-angle` (was there).
3. `keep-them-out-of-step` N C: the smallest phase between two pumps that keeps a camera within its limit.
4. `soft-mounts` S E, 3 parts: X/U for a box on springs, the box's acceleration, the stiffest mounts allowed (needs the spring from `oscillations`).
5. `slow-transducer` N C: was the real pressure swing over the limit, given what a slow sensor recorded (negative if inside, about 44%).
6. `balance-the-rotor` S, 3 parts: balancing a rotor from one trial mass; formula, grams, angle.
7. `nearly-in-step` W: two pumps 0.4 Hz apart and a record that is too short.

**Objectives.** The third is now "turn sums and derivatives of sinusoids into algebra", which is what the lesson does and the practice tests.

**Not done.** The worked example of the first-order lag stays a worked example. The angle-addition formulas stay in the text, since this reader knows them.

## linear-algebra (40 → 90)

**Stops** (3 with a formula; the plain one on RS and SR was there)
1. The horizontal part of ŷ after a turn.
2. The vertical part of a gimbaled thrust in world axes.
3. The factor p in the first row of the inverse, 1/(ad − bc).

**Practice**
1. `cross-talk` H: side force from two load cells that each feel a little of the other's.
2. `thruster-allocation` (was there).
3. `blind-spot` N: the mounting of a third gyro that leaves a rotation unseen (3×3 determinant, not named).
4. `two-engines` S E C, 3 parts: thrust split for a total and a torque, its value, the largest torque within the throttle limits (needs torque from `rotational-dynamics`). Each limit binds in 40 to 60% of variants.
5. `rescue-the-log` N: real climb rate from a log made with the transposed matrix.
6. `how-far-to-cant` N C: choose between two thruster angles when thrusters can't pull and have a maximum (54% / 46%).
7. `tiny-determinant` W: a reviewer calls a layout singular because its determinant is 2.5 × 10⁻⁷.

**Not done.** ad − bc as the area is not a stop: this reader knows it by heart and the drawing's caption states it.

## eigenvalues (38 → 85)

**Stops** (3 with a formula; the plain one on trace 7, determinant 10 was there)
1. det(A − λI) for a general 2×2 matrix.
2. The first component of Aⁿ(1, 0).
3. The ringing frequency of a damped spring from its eigenvalues, √(k − c²/4). The lesson had this only in a problem; the answer works it out.

**Practice**
1. `what-is-left` H: the ratio of two temperatures once the fast mode has died.
2. `matrix-power` (was there). It is close to the example in the text. I kept it as the step before `filter-cycles`.
3. `two-boxes` S E C, 3 parts: the faster frequency of two boxes tied by a brace, its value, the brace that clears a pump by 20% (needs `oscillations`).
4. `filter-cycles` N: how long a navigation filter takes to lose a starting error.
5. `ring-down` N C: is the spring of a landing leg cracked, from frequency and decay time (0 in half the variants, when the damper changed).
6. `tilted-axis` N C: tilt of the principal axis against a limit (inside it in 26%).
7. `eigenvalue-list` W: read four eigenvalues for a burn and a coast.

**Objectives.** The third is now "Use diagonalization to find what a matrix does when it's applied many times".

## Everywhere

- All existing `expression` problems have `symbols`, `lhs` and catches, and no longer say how to type a symbol. No id, heading or existing answer changed.
- `exercises`: approximations gets `fluids`; complex-numbers gets `oscillations`; linear-algebra gets `rotational-dynamics`; eigenvalues keeps `linear-algebra` and adds `oscillations`.
- Minutes follow the brief's formula. Counted the same way, the pilot comes to about 100, and it says 65.

## Unsure

- The numbers in the scenarios (gauge tolerances, vibration limits, mount stiffnesses, damping of a landing leg, tilt limits) are plausible round figures, not taken from a source, and no real vehicle is named with them.
- In `how-far-to-cant` the maximum thrust decides the choice in only about 5% of variants. Usually it's the thruster that would have to pull.
- `balance-the-rotor` is the longest on a calculator, perhaps 12 to 15 minutes.

## Elsewhere

Nothing needs changing.
