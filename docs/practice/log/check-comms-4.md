# check-comms-4

Lessons: `gnss`, `lab-gps-solver`, `satellite-networks`. Solved blind with `--n 2`, then read. After the changes each lesson has 0 errors and 0 warnings, `try.ts` has nothing to fix, spelling is clean, and `arith.ts` is clean on every new problem (it misreads `arccos` in degrees in `how-far-from-a-gateway`; those lines are right). `tests/starlink-lessons.test.ts` passes.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| gnss | 24 | 0 |
| lab-gps-solver | 22 | 0 |
| satellite-networks | 19 | 0 |

Written problems aren't in the count. No answer key was wrong.

## gnss

- `clock-for-a-low-orbit`, last solution: it said a clock with the wrong setting could be used only with a correction sent up every few seconds. That's wrong. The error grows at a steady rate, and a broadcast rate takes it off. Reworded.
- `bad-clock`: real satellites' raw clocks don't agree to a meter. The prompt now says the pseudoranges are already corrected for the clock error each satellite reports. The answer is unchanged.
- `atomic-clock-for-the-rocket`: the maker's datasheet for a chip-scale clock (SA.45s, Allan deviation) gives 3 parts in 10¹¹ over 100 s, and reaches 1 part in 10¹¹ only over 1,000 s. The problem used 1 part in 10¹¹ to get 330 s. It now says 3 parts in 10¹¹, which gives 110 s, and the rubric and solution follow. For the price I found only an old figure of $1,500, so "a few thousand dollars" stays as the colleague's words.
- `inside-the-building`, 100 to 1,000 ms of adding up: supported, from search summaries of patents and papers (I didn't open the documents). They give a best value of about 75 to 400 ms for ordinary compensated crystals, 640 ms in one weak-signal receiver, and a second or more for one standing still with the data bits known. So 1,000 ms is the top of the range. Unchanged.
- Signs: `bad-clock` negative in 48%, `second-beacon` in 38%, `second-frequency` in 37%, `clock-for-a-low-orbit` in 39%.

## lab-gps-solver

- Two `:::think` blocks stood in a row in "Reading the geometry matrix". There's a sentence between them now.
- Compared with HEAD: the steps, measurements and warnings are unchanged. The only old lines touched are frontmatter, the wording of `pseudorange-partial`, and one sentence at the start of the worked example's answer.
- `clear-the-trees` is 0 in 50%, `rocket-sled` negative in 50%. `supplier-claims` is negative in only 3%, but it asks for a size, so no shortcut works.

## satellite-networks

- `fiber-or-sky`: with slanted legs of 900 km, a reader could fairly take the arc along the shell to be shorter than the distance between the offices. The prompt now says it runs from the point above one office to the point above the other. The key is unchanged.
- `whole-band-everywhere`: the solution said a little rain would finish the link at the edge of a cell. With the whole band it's the neighboring beams that limit the link, and rain weakens them along with the signal. It now says a slightly stronger neighbor would finish it, and the rubric says "very little in hand".
- The dated figures about real networks are unchanged.
- `hill-to-the-west` is 0 in 37%, `fiber-or-sky` negative in 29%, `homes-in-one-cell` in 62%.

## Doubts, and things for somebody else

- `electric-propulsion` is in the `exercises` of `satellite-networks` and not in its `prereqs`. `prereqs.ts` lists it.
- Made up and stated as the problem's own data: the signal ratios in `homes-in-one-cell` and `whole-band-everywhere`, the hold times in `fiber-or-sky`, the thruster and wheel numbers in `how-low-can-it-get`.
- Nothing was looked at in the browser, and I didn't check whether a glossary card gives away a stop.
