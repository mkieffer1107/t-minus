# check-gnc-1: gnc-architecture, inertial-navigation, ascent-guidance

Solved blind, two variants of every new problem and every formula stop, before opening the files. All 55 checked answers agreed at the first try, and no answer key was wrong. The three written problems were worked by hand too, and their numbers hold. After the changes all three lessons end with 0 errors, 0 warnings, 0 voice flags, nothing for `try.ts` to fix, and `arith.ts` clean on the new problems.

## gnc-architecture: 20 agreed, 0 differed

- `cutoff-on-time`: a task that makes 500 passes a second can only do better than one that makes 25 if the speed is refreshed that often, and the table has navigation at 25. The prompt now says the speed is worked out afresh from the accelerometers 1,000 times a second.
- `one-engine-out`: the highest acceleration together with the longest burn meant about 8 g at cutoff. A `require` keeps the two from meeting. This changed which variants are drawn; the second one was solved again.
- `one-mode-for-the-whole-flight`: the prompt asks what you'd do about the worry instead, and the rubric had nothing on it. Added.
- Decisions, from `try.ts`: `seas-under-the-deck` is 0 in 38%.

## inertial-navigation: 17 agreed, 0 differed

- `bench-drift`: **misleading prompt.** The lesson has just said the round Earth bends the growth laws, and this problem runs for 8 to 12 minutes and finds the gyro's share by subtraction. With the Schuler swing in the readings, the simple method would be 5 to 30% off, against a tolerance of 3%. The prompt now says to take the Earth as flat, and the solution says what a real test would do.
- `one-pass`: the same assumption was missing (it matters by about 2%). Added.
- `first-fix-after-the-gap`: "three standard deviations" didn't say of what, and using the prediction's own spread alone throws out fixes the key accepts. It now says the standard deviation expected for such a miss, as the Kalman lesson does.
- Decisions: `first-fix-after-the-gap` is 0 in 40%, `leveled-then-launched` negative in 43%, `a-pad-in-the-north` 0 in 33%.

## ascent-guidance: 18 agreed, 0 differed

- `aim-the-last-minute`: the pull that's left was described as its value now, but over a burn of 1.5 to 3 km/s it falls a good deal. It's now given as the average over the rest of the burn.
- `let-the-engine-die-away`: it had the customer allowing 0.5 to 1.5 km on the far side, where the lesson says about ten is typical. That figure is now the tail's share of the allowed error.
- `which-error-was-it`: the solution ended "you'd accuse the wrong people", which is false when the engine did run on. It now gives the speed error you'd have read off the highest point alone.
- `will-it-make-orbit`: the solution's advice for a shortfall ("while there's still speed to choose") didn't mean anything. Reworded.
- `a-library-of-failures`: the rubric wanted "thousands" of paths. A fair coarse estimate can give hundreds, so both count.
- Decisions: `will-it-make-orbit` is negative in 51%, `which-error-was-it` is 0 in 37% and negative in 19%.

## Numbers the author had from memory

- Pad latitudes: confirmed by one web search (Andøya 69.1°, SaxaVord 60.8°, Kodiak 57.4°; the last from a Wikipedia mirror).
- Thrust tail of 0.2 to 0.4 s: one search on the RL10 found no figure. The prompt gives it as a supposition for an unnamed hydrogen stage, so I left it.
- Not searched for: the swell and "three times the sway", the task rates, the bending limits. All are data in the prompts.

## Left alone

- `prereqs.ts` asks for `frequency-domain` and `rocket-6dof` in `gnc-architecture`. I left `prereqs` as it is, like most of the other checkers.
- Stated minutes are 5 above `minutes.ts` in all three.
- I ran `bun scripts/content.ts` without arguments by mistake, which did one full content build. It ended with 0 errors.
- Not looked at in a browser.
