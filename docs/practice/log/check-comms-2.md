# check-comms-2

Lessons: `modulation`, `error-correction`, `antennas`, `link-budget`. Each was solved with `--n 2` before its file was opened. One lapse: I read the author's log for all four after the first lesson, so I knew its remarks on the other three (what each problem is about and the author's doubts) before I solved them. It gives no numeric answers.

After the changes: check 0 errors and 0 warnings, `try.ts` nothing to fix, voice 0 flags, spelling clean, `arith.ts` clean on the new problems (it still notes 1 pW = 10⁻¹² W as a unit step). Nothing was looked at in the browser.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| modulation | 18 | 0 |
| error-correction | 18 | 0 |
| antennas | 18 | 0 |
| link-budget | 17 | 0 |

No answer key was wrong. The four new written problems aren't in the count: my answers matched their model answers.

## modulation

- `after-the-rain`, changed: somebody who forgot the operator's 1 dB still got the right mode in 78% of variants. The operator now wants 2 dB, and the ranges are a little different (channel 36 or 72 MHz, 89 to 93 dB-Hz). Forgetting it now passes in 49%, and no mode will do in 21%. Solved again from the new prompt by a separate script: agrees.
- `minutes` 115 to 95, by `minutes.ts`.
- `reference-out-of-step`, part 3: scanned every dot of the 64-point grid. The corner is the first to go, as the solution says.
- `same-channel-more-bits`: worked from the error-rate formula instead of the table. Agrees.

## error-correction

- `scrub-the-memory`, changed: nothing in the seven tested the second objective (what a minimum distance lets a code correct), and the prompt gave away that two flips are fatal. It now gives the minimum distance, 4, and the first part asks for the chance of just enough flips that the code can't put the word right. Two new catches (one flip, three flips), one new hint, and the solution starts from d_min. The answer is the same.
- The stated minutes are 5 over the rule. Left.

## antennas

- "right-angled triangle" is now "right triangle" (American).
- `minutes` 110 to 100, by `minutes.ts`.
- `dish-against-pointing`: the remark that a dish a fifth smaller loses under half a decibel is right (0.38 dB).

## link-budget

- Nothing changed.
- `weak-since-tuesday`: ignoring the noise temperature passes in 34% of variants, and always answering 0 in 32%.
- The stated minutes are 5 over the rule. Left.

## Left, or in doubt

- The author's worry about the glossary cards: the card on a link shows only the short entry. I read the short entries for the main terms linked ahead of the stops, and none gives a stop's answer. The long entries, on the Glossary page, do contain several.
- `code-or-ask-again`: 1 − np for a clean frame passes in 15% of variants. It's a fair approximation there.
- `scrub-the-memory`: the flip rates (0.5 to 2 in a million per bit per day) are unsourced. The prompt gives them as this orbit's own.
- `after-the-rain`: the four modes' needs agree with what I remember of DVB-S2 too, but I didn't look them up. The prompt gives them as this link's own data.
