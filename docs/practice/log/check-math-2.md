# Check of math-2: first-order ODEs, second-order ODEs, forced response, state space

Two variants of every new problem and every stop, solved from the prompts alone before the lesson files were opened: 70 answers, 69 agreed, 1 differed. No wrong answer key. After the edits all four pass `check` (0 errors, 0 warnings), `try.ts` has nothing to fix, `arith.ts` is clean on the new problems, and the same blind answers still agree. The written problems were compared with their rubrics by hand and agree.

## first-order-odes (17 agreed, 1 differed)

- Stop 4 (the sensor behind a ramp): I answered −rτ, the key is rτ. The key is right. The stop said only "try that guess", and the sign of b is set by x = rt − b in the paragraph before it. The question now says "Try x = rt − b in the equation".
- One phrase reworded for a voice-lint flag in the new line about the rocket equation.
- The author's log says the rocket equation is still derived in full here. It isn't any more: the text separates the variables and leaves the integral to the stop in the rocket-equation lesson. That reads as deliberate, so I left it.

## second-order-odes (18 agreed, 0 differed)

- `finish-the-knock`: the solution said the quarter-cycle swing is "within a percent or two" of the farthest. At ζ = 0.3 it's 5% short. Now says it was farthest out a little earlier, by 5% more at most.
- `cold-valve`: the answer depends on the spring being relaxed when the valve is shut (a preloaded spring would finish sooner). The prompt now says so.
- `soft-capture`: "forty times heavier" was true only of the lightest capsules in the range. Now "at least thirty times".

## forced-response (17 agreed, 0 differed)

- `finish-the-step-test`: "how long after the command does the swing stay within 1%" could be read as a duration. Reworded to ask when the swing has shrunk to 1%.

## state-space (17 agreed, 0 differed)

- `one-autopilot-for-the-climb`: the solution said the determinant at Max-Q is the one nearest to changing sign. In some variants (2.16, 2.28, 3.00, for one) another moment's is smaller. It now says that the air cancels about half (or two thirds) of the autopilot's pull there, which holds in every variant. The answers were right: the damping is highest at Max-Q in all 20,000 variants I tried.
- `finish-the-two-box-model`: the matrix could print −0.3937 beside 0.3938 for the same number. The entries are now rounded once, before use. "Hardly moving" after an hour or two was too strong for the quicker variants, and is now "drifting only slowly".

## Shortcuts counted (20,000 variants each)

- `one-autopilot-for-the-climb`, leaving the air out: accepted in 23%.
- `sudden-start`, a flat factor of 2: accepted in 0%.
- `short-burst`, steady amplitude only: right sign in 72%, but the size is asked for too, so a right sign alone isn't accepted.

## Left, and doubts

- `voice-lint` is not at 0 flags in three lessons: first-order-odes 5, forced-response 2, state-space 3. All are in sentences that were there before this work, and most are the linter missing a formula close by. I didn't reword proofread text for them.
- "Rise time" is in an objective of forced-response and nothing in its seven asks for it. (The half-done problem of first-order-odes does use a rise time.)
- Hardware figures (valve, bracket, docking ring, thermal capacities, a and b in the pitch problems) read as each problem's own data and are of a sensible size. I didn't look any up on the web.
