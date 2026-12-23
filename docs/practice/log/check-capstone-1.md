# Check of capstone-1: the Falcon 9 case study, Starship's architecture and flight, orbital refilling

Two variants of every new problem and every stop, solved from the prompts alone before the lesson files were opened: 74 answers, 74 agreed, 0 differed. No wrong answer key. I then solved every new numeric part again over 800 variants, with the full equations where the key uses a sensitivity, and all were accepted. After the edits all four pass `check` (0 errors, 0 warnings), `try.ts` has nothing to fix, `voice-lint.ts` is at 0 flags and `arith.ts` is clean on the practice problems. The three new written problems aren't in the count; I compared them with their rubrics by hand and they agree.

To answer blind I had to look up the baseline's masses and densities in the committed (old) versions of the lessons, because some prompts didn't give them. That was itself a fault (below).

`blind.ts mark` now shows 4 of the old blind answers as different (`what-to-promise`, `how-hard-to-push`). Their ranges changed, so the same seeds give other numbers.

## The three statements from memory

- **Three of 33 engines not running at liftoff, April 2023: confirmed**, left as it was. Musk, quoted in the press after the flight: the system didn't think three were healthy enough and shut them down before the rocket left the pad. The Wikipedia article on the flight, citing Ars Technica and CNBC, says the same.
- **Falcon 9 second-stage recovery studied and given up: confirmed.** Musk announced in November 2018 that it was dropped to speed up BFR (Bloomberg, Engadget). The solution now gives the year.
- **Centaur: wrong as written, corrected.** ULA's own history has 166 two-engine Centaurs against 85 with one, and every Centaur before 2000 had two. One engine is usual only on Atlas III and V. The second engine came back for Boeing's capsule because it needs a flatter path with a safe abort at any point, and ULA doesn't mention heavy loads. The solution of `second-engine-upstairs` now says that.

## falcon9-case-study (16 agreed, 0 differed)

- Stop 2: the line above it gives $v_{e1}\ln(1 + m_r/m_f)$, so putting in one metric ton gives the exact answer, and that was refused without a word. It now gets a reply that says it's right and asks what the logarithm comes to.
- `what-to-promise`: leaving out the dry mass was accepted in 83% of variants. Tolerance cut from 0.13 to 0.07 t and the ranges changed, and now it's 0%. Negative in 47%.
- `finish-the-harder-orbit`, `one-upgrade-only`, `gentle-ride`, `what-to-promise`: needed masses or prices that were only in the lesson's text, and these problems come back on the Practice page long after. The prompts now give them.
- `gentle-ride`: the solution called the cost "a percent or two of the satellite". It's 0.3 to 2.3%, with a median of 0.9%. Now "around 1%".

## starship-architecture (22 agreed, 0 differed)

- `hydrogen-instead` and `finish-the-overweight-ship`: the baseline's figures are now in the prompts. The second gives the masses and the price of a ton, so the reader has to find what a second of specific impulse is worth, and the solution shows it.
- The warning box said "more powerful engines", which was there before and which the voice check flags. Now "engines with more thrust".

## starship-flight (18 agreed, 0 differed)

- `go-or-divert`: "thrust about equal to its weight" gives a sideways acceleration of g sin θ, and the formula part refused it as a mistake. The prompt now says that the upward part of the thrust holds up the weight, which makes it g tan θ. It also says what the polynomial law is, for somebody who has forgotten it.
- `flip-with-time-to-spare`: now says that today's burn slows the ship at the same rate. I had to assume it.

## orbital-refilling (18 agreed, 0 differed)

- `how-hard-to-push`: it asked for the gentlest push and never said that it was one push throughout. Using a different push for the settling and for the transfer saves propellant, and changes the answer by 2 to 58%. The thrusters now have one setting. The densities are in the prompt, and it says that the Bond number uses the tank's radius.
- The same problem: ignoring the time limit was right in 68% of variants. Ranges changed, now 50%.

## Shortcuts counted (800 variants each)

- `one-upgrade-only` negative in 46%, `hydrogen-instead` in 49%, `cargo-with-what-you-have` in 40%, `go-or-divert` in 28%, `height-to-spare` in 37%, `read-the-depot-log` in 21%. All ask for the size, so guessing the sign isn't enough.
- `thrust-for-the-flip`: the turn decides in 54%, the stop in 46%.
- `spare-tankers`: always answering 2 is right in 40%. `count-the-engines`: 0 to 5, each in 15 to 18%.

## Left as it is

- `finish-the-timetable`: forgetting the 2% transfer loss still gives the right date in 78% of variants, because the count is rounded up. The boil-off, which is the point of the problem, always matters.
- The masses of the legs and fins, the second engine and the hydrogen ship's extra structure are the problems' own suppositions and are worded that way. I didn't look for sources.
- No sourced or dated figure about a real vehicle was changed.
