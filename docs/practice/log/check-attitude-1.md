# check-attitude-1

Four lessons: `rotations-3d`, `quaternions`, `angular-velocity-kinematics`, `inertia-tensor`. 73 answers worked blind (two variants of each new problem, and every formula stop). All 73 agreed with the key at first, and no key was wrong. The faults below came from reading. All four end at 0 errors and 0 warnings, `try.ts` with nothing to fix, 0 voice flags, `arith.ts` clean.

One slip in method: I read the author's log after the blind part of the first lesson, and it covers all four. It names the idea of each problem but gives almost no answers. The working was still done from the prompts.

## rotations-3d (21 agreed, 0 differed)

- `minutes` 115 to 100, by `minutes.ts`.
- Nothing else to change.

## quaternions (16 agreed, 0 differed)

- `the-test-that-passed` needs the turn between two attitudes, q* ⊗ q_t, which is taught two sections later than where it stood. Moved, unchanged, to "The error a controller steers on".

## angular-velocity-kinematics (17 agreed, 0 differed)

- `cheaper-gyros`: the MEMS unit had a bias of 0.1 to 0.5 °/h, but the lesson says 1 to 10 °/h for a good one. It now has 1 to 3 °/h, and the coast is 4 to 20 minutes instead of 20 to 90. The lighter unit loses in 49% of the variants. The prompt also didn't say whether the bias was per axis, which changes the answer by √2. The column now reads "Bias, pitch and yaw combined". Solved again from the new prompt: agrees.
- `finish-the-roll-rate`: the prompt says the roll angle "is changing quickly", and it could be as slow as 1 °/s with the gyro reading nearly the same. It's now always above 4 °/s.
- `tilted-over-the-ground`: the solution said that satellites "have found their level this way". What the orbit's turning gives them in practice is the heading (gyrocompassing). Corrected.

## inertia-tensor (19 agreed, 0 differed)

- `whose-sign`: asked for the axis of greatest inertia without giving I_zz, so it could have been z. The table now has I_zz, always smaller than I_xx, and the solution mentions it.
- Stop 1: the paragraph before it gave the size of the answer, mωd_xd_y. Taken out. The stop derives it, and the text after the key box still ties it to the avionics box.
- `finish-the-wheel-load`: the author wrote the wheel sizes from memory. One to ten N·m·s fits satellites of a few hundred kilograms (Rocket Lab lists a 1 N·m·s wheel for small satellites, JAXA one of 5 to 10 for 300 to 500 kg), so the sentence now says that size of satellite.

## Doubts left

- `steering-at-burnout` treats the propellant as a solid rod, as its prompt says. The answer (8 to 16) depends on that.
- `yaw-rate-expression` (old, not in the practice) comes right after a stop that asks the same thing. Left, since old problems aren't to be deleted.
- `prereqs.ts` suggests adding sensors, rotational-dynamics, rocket-equation and angular-velocity-kinematics to the prerequisites of these four lessons, in that order. I left `prereqs` alone.
- `minutes` is 5 over the rule in the last three lessons. Left.
