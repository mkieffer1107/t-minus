# Derive it, then use it: where it stands

Finished on 22 December 2026 in all 163 lessons. The pilot was `rocket-equation`.

- Every lesson stops at least once for the reader to derive a result ("Work it out", 481 stops in all), and a first reading doesn't go on until they have, or have asked to see it.
- Every lesson has a `practice` list of up to seven problems, a half-done one first. 204 problems in the course go in steps, usually from a formula to its numbers to a decision.
- `BRIEF.md` is what the writers were given, `CHECK.md` what the checkers were given, and `log/` what each of them did. The checkers solved 3,101 answers without seeing the key and agreed with 3,087. Two wrong keys and one memory figure three times too large were among the rest, and are corrected.
- Tools: `try.ts <lesson>` (800 variants of each problem), `blind.ts` (answers without the key), `minutes.ts` (reading and practice time by one rule), `prereqs.ts` (prerequisites the problems really need).

## Checks worth repeating after a large edit

- The sampler prints formulas as code, so it can't show what the page does with them. Render the problems in the app at 360 px, and measure only after the page has settled: wide formulas are shrunk or broken one frame after they're drawn.
- A value in `cases` may hold formulas between dollar signs. A remark (`say`) is plain text, and symbols such as `K_d` or `ω_n` in it are typeset.

## Left open

- Length. The course comes to about 270 hours, of which about 155 are practice. Five problems a lesson in place of seven would save about 45.
- Not attempted: a different order of the parts, one design carried through the whole book, skills with CAD or finite elements, and changes to how reviews are scheduled.
