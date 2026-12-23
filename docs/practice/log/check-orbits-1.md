# Check of orbits-1: two-body-problem, conic-orbits, vis-viva, orbital-elements

Every new numeric or formula problem, and every stop, was solved from its prompt before the lesson was opened, two variants each. All 77 answers agreed with the key at the first try, counting each step, variant and stop. No key was wrong. The two written problems (`one-orbit-late`, `what-changed-overnight`) were reasoned through without the solution and the main numbers compared afterward: they agree.

After the edits all four lessons end with `check` at 0 errors and 0 warnings, `try.ts` with nothing to fix, `voice-lint.ts` at 0 flags and `arith.ts` clean on the new problems. (It lists 1 AU = 1.496 × 10⁸ km in `visitor-or-not` as "scaled"; the statement is true.)

## two-body-problem (23 agreed, 0 differed)

- `engine-seen-from-the-ground`: "some hours later" is now "some time later". The stage can get to the nearer radar distances in under an hour or so.
- The remark that the 2022 impact did several times what the simple sum gives is right. The published momentum factor is about 3.6 (2.2 to 4.9, depending on the asteroid's density).

## conic-orbits (20 agreed, 0 differed)

- `where-to-fire-the-deorbit-burn`: the target turns with the Earth during the fall, and the prompt didn't say whether to count that. It now says to leave it out, and that the angle is measured around the Earth's center. The answers don't change.

## vis-viva (17 agreed, 0 differed)

- First stop: the text before it guessed that a = (r_p + r_a)/2 stands in for r in −μ/2r, which is the answer. Now it guesses only that some average does, and the paragraph after the stop says which.
- `drifting-off-the-slot`: the slot width is now "a tenth or two of a degree". The usual limits are ±0.05° to ±0.1°.

## orbital-elements (17 agreed, 0 differed)

- `lowest-inclination`: somebody who forgot the launch pad and looked only at the cities was right in 5 of the 8 cases. One case (Kourou with Punta Arenas) is replaced by Wallops Island with Tokyo, Cairo and Santiago, where the pad decides. Now it's half.
- `next-pass-over-the-dish`: going to the crossing nearest the dish, instead of the first usable one, was right in about three quarters of the variants by estimate, since the window is wider than half a jump. The sampling now favors the others, and the shortcut is right in 47%.
- Both were solved again by a separate script that reads the prompt's numbers (1,500 variants each). All agree.
- `refund-for-three-degrees`: the solution could say that the orbit is "−1.6° from what was ordered". It now says what the minus means.

## Counted, and left

Over 800 variants: `how-long-an-ellipse`, the radio decides in 52%. `which-drop-off`, A is better in 50%. `visit-the-navigation-satellite`, comparing speeds only gets the sign right in 52%. `room-on-the-stage`, negative in 50%. `keep-the-camera-on-it`, 0 in 40%. `visitor-or-not`, 0 in 44%. `where-to-fire-the-deorbit-burn`, 0 in 28%.

## Doubts

- conic-orbits, the older quick problem that asks for e from ε, h and μ stands right under the formula it asks for. It isn't in the practice list and was there before, so it's left.
- The 130 N of the thrusters in `how-many-thrusters-fired` couldn't be confirmed by a search. The prompt states it as this ship's own figure and names no real ship. NASA's records do confirm reboosts with eight thrusters.
- Nothing was looked at in a browser.
