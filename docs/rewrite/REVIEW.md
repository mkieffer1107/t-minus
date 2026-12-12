# Brief for a reader checking rewritten lessons

Every lesson of T-Minus has been rewritten into the voice of `AUTHORING.md` §3 ("a lecture, written down"). Most have been checked only by machine: nothing was dropped and the content builds. Nobody has read them. You are that reader for a handful of lessons. The owner's words: make sure "the prose sounds good and the physics is good".

Your lessons are the lines of `docs/rewrite/review/chunks.txt` that start with your chunk name. Other readers have the other lessons at the same moment; touch only your own lesson files.

## Before you start

Read `AUTHORING.md` §3 in full (the voice; "Some life in it"; "Equations and numbers in sight"), `docs/rewrite/EDITOR-NOTES.md`, and the section "Writers' corrections on 12 December" in `docs/rewrite/STATUS.md` (some of your lessons may be in it).

## What to do, lesson by lesson

Read the whole lesson: prose, examples, think blocks, problems, solutions, hints, captions.

1. **Physics and mathematics, first.** Re-derive every derivation yourself. Recompute every number in the prose and worked examples (use `bun -e` or `python3`). Check units, signs, limits, and that the stated facts about real vehicles, engines and missions are right and properly hedged. For each problem run `bun scripts/content.ts sample <lesson-id> --n 2` and check that at least one variant's answer and worked solution are right and that the wording matches what is computed. If your lesson is in the list of writers' corrections, work out independently which version is right, the old one (in `docs/rewrite/baseline/content/<same path>`) or the new.
2. **Consistency.** Numbers a lesson shares with its neighbors or the glossary (the test rocket, Falcon 9 figures, constants) should agree. Glossary entries are in the `glossary*.yaml` files of the lesson's part.
3. **The prose.** It should sound like a good lecturer talking: first person, plain words, contractions, thinking aloud, the picture before the symbol, room to breathe. Mark what does not: terse or telegraphic passages; a step skipped; an equation named but not shown where it is used; something used before the reader has it; a quantity with no units; stiff, didactic or AI-sounding phrasing; stacked similes or metaphors; padding that says nothing; a think block whose answer is then repeated right after it; an opening that tours the lesson instead of starting on a question. `bun scripts/voice-lint.ts <lesson-id>` lists some of these.
4. **Figures in the text.** You cannot see the app. Check from the source that each figure or widget is introduced before it appears, that the text says what to look at or try, that captions agree with the text, and that the numbers in an SVG drawing (open the file under the part's `figures/`) agree with the lesson. Note any stretch of about 600 words or more of hard material with no picture, table or interactive figure, and say what would help there.

## What you may change yourself

Fix directly, in your own lesson files only: typos, broken or garbled sentences, a clumsy or AI-sounding phrase, a missing unit, a plainly missing step of algebra, an arithmetic slip in prose where the right value is certain and nothing else depends on it. Keep each fix small.

Do not change, only report: problem parameters, answers, `id`s, frontmatter, anything in a glossary file or an SVG, any physical claim where you are less than sure, anything that needs a new figure, and anything that would change a number other lessons use. Never rename an `id`. No git commands, no dev server, no browser tools.

After editing a lesson run `bun run check --lesson <lesson-id>` and get 0 errors and 0 warnings. If the check complains about a file that is not yours, another reader is in mid-edit: wait and rerun.

## What to hand back

Write `docs/rewrite/review/<your chunk name>.md`, one section per lesson, in this form:

```
## <lesson-id>   verdict: good | minor | needs work
Physics: <what you recomputed; "all checked out", or each error with line, what it says, what is right, and how you know>
Corrections list: <for a lesson in the writers' corrections: confirmed / wrong / cannot tell, with your working>
Prose: <one or two sentences on how it reads, then specific passages that need work, quoted briefly>
Figures: <gaps and mismatches, or "fine">
Fixed by me: <list, or "nothing">
For the editor: <everything you did not fix, most serious first>
```

Be concrete and honest. "All checked out" is a fine answer when it is true; an invented finding wastes more time than no finding. Say what you did not check.

Your final message: at most six lines. The number of lessons read, the count of physics errors found, the two or three most serious things, and the path of your file.
