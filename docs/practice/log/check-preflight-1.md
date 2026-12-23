# check-preflight-1

Lessons: `how-this-works`, `anatomy-of-a-rocket`, `rocket-equation` (the pilot). Solved blind with `--n 2`, then read. After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on every new problem.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| how-this-works | 19 | 0 |
| anatomy-of-a-rocket | 16 | 0 |
| rocket-equation | 28 | 0 |

No answer key was wrong. (The written problems aren't in the count. I noted an answer for each and it matched the rubric.)

## how-this-works

- Fixed: "Finding your way around" promised a problem "in this lesson's practice" on the daily pace. `replan-the-date` isn't in the list any more, so the clause is gone.
- The practice has four problems and 50 minutes, where the author's log says five and 65. Somebody trimmed it afterward, and I took that as decided. All three objectives are still tested. `replan-the-date` and `read-the-record` are sound and stay for reviews.
- What the text says about practice agrees with `src/core/engine/practice.ts`.
- `two-ways-to-spend-an-hour`: the claim about rereading (a little ahead after five minutes, well behind after a week) agrees with Roediger and Karpicke 2006, looked up.
- How often each outcome turns up: `last-two-problems` can still be mastered in 25% of variants, `read-the-record` passes in 32%, `replan-the-date` is late in 49%.

## anatomy-of-a-rocket

- `fairing-stayed-on`: "a small launcher" had a last stage of 19 t at burnout with a 1.9 t fairing, which are Falcon 9's numbers. It's now "a launcher", and the two real flights are said to be on a much smaller one. The two losses (2009, 2011) and the joint as the cause agree with NASA's account, looked up.
- `how-high-it-coasts`: "the crew of the ship" it lands on, where the lesson says the ship has no crew. Now "the people who look after the ship".
- `slow-off-the-pad`: the overload went up to 40 t, about 8% more propellant than the vehicle holds, and I doubt the tanks have room for it. Now 12 to 20 t, and the tolerance is 2 t instead of 3. The answer is 0 in 48% of variants. Putting the whole loss of clamp pull down to weight gives a wrong answer in every weak-engine variant.
- Text after the second stop: "nearly twice as much propellant" for 27 against 16. Now "about 1.7 times".
- Objective 4 also promised "which part of the course teaches them", which no problem asks. Dropped from the objective. The last section and its think still cover it.
- `what-the-payload-feels`: no engines off in 33% of variants, one in 32%, two or three in 35%.

## rocket-equation

- `exercises` listed `momentum-impulse`, which none of the seven problems uses (the momentum balance is in a stop, unscored). It now lists `thrust` (`stopped-short` and `climb-against-gravity` need v_e = F/ṁ), and `newtons-laws` and `first-order-odes` at 0.25 (one part each of `climb-against-gravity`).
- `mass-remaining` and `mass-ratio-symbolic` still told the reader to type `dv` and `ve`. They have `symbols`, `lhs` and a `catch` now, with the same answers.
- `which-upper-stage`: hydrogen wins in 66% of variants. `stopped-short`: tanks empty in 49%.
- All the derivations that were in the lesson are still there.

## Doubts

- Load cells in the hold-down clamps (`slow-off-the-pad`) are plausible, and I didn't find a source for a particular pad.
- In rocket-equation, the objective "Derive the rocket equation from conservation of momentum" is tested by the stops, and in the practice only from forces, by `climb-against-gravity`.
- `mass-remaining` asks the same thing as the lesson's third stop. It isn't in the practice list, so a reader meets it only in reviews and free practice.
- `first-order-odes`, which comes before it, shows m dv = −v_e dm and stops short of the integral. So a reader with a good memory has seen the result of the first stop of rocket-equation, without its derivation. I left it.
