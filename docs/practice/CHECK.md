# Brief: check the new problems, as someone who hasn't seen the answers

Every lesson has just been given new problems and new "Work it out" stops, by somebody following `docs/practice/BRIEF.md`. You check a batch of lessons that you didn't write. **A wrong answer key is the worst thing that could be left in this book**, and a problem that can fairly be read two ways is the second worst. Assume there are some of each.

The reader: a physics BSc, no engineering training, working alone, with nobody to ask.

## First, blind

For each lesson, before you open its file:

1. `bun docs/practice/tools/blind.ts ask <id> --n 2` prints the new problems and the stops without their answers.
2. Solve every one from what is printed, and nothing else. Use what you know, and write a small script for the arithmetic. Work it the way a careful reader would, not the way you guess the author did. For the written ones, note the answer you'd give.
3. As you go, note where you had to assume something, where the wording allows a second reading, where a number is unrealistic, and where the prompt tells you the method when it shouldn't.
4. Write your answers as JSON, then `bun docs/practice/tools/blind.ts mark <id> <answers.json> --n 2`.

For **every** difference, find out who is right. If it's you, fix the problem. If it's the key, ask why a careful person got it wrong: usually the prompt needs a clause. Don't change your answer and move on.

## Then read the lesson, as the reader

Now open the file and read what changed (`git diff HEAD -- <file>`) in its place in the lesson. Look for:

- A stop whose answer is given away before it: in the text, a heading, a caption, a figure's alt text or label, the lesson's `summary`, an earlier problem. The step before a stop must also be enough to do it from.
- A stop that hides something a person needs: a safety warning, a lab step.
- A stop's working, or a solution, with a wrong or missing step, a wrong sign or unit, or a formula that doesn't match the lesson's symbols. Check the algebra line by line.
- Anything the lesson used to derive that isn't derived any more.
- A `catch` reply that is wrong, unhelpful, or gives the answer.
- A problem that reruns the worked example or the line above it; one whose solution makes a decision the question never asked for; one that needs something not yet taught.
- A decision problem ("which one?", "answer 0 if…", "negative if…") that a lazy method gets right in most variants. Count it over a few hundred variants; the shortcut should fail in at least half. Narrow the numbers or add a `require` if it doesn't.
- A practice that leaves out an objective, or has fewer than seven where the lesson has room for one more.
- Numbers the author's log says were written from memory. Look for them in the rest of the course first, then with a web search (search only for the engineering fact, nothing about this project). If you can't confirm one, make it plainly this problem's own supposition, or change it.
- Numbers that aren't true of the hardware named. Check against AUTHORING.md §9, `docs/proofread/RULINGS.md` and the rest of the course (grep).
- `practice:` has its half-done problem first, tests every objective, and doesn't have seven of the same kind. `exercises:` names only lessons its problems really need.
- Voice (AUTHORING.md §3): no em dashes, no "It's not X, it's Y", no announcing, no moral at the end, no stiff sentences nobody would say.

Fix what you find, with the smallest change that does it. Don't rewrite what is only different from how you'd have done it.

## Tools and rules

The tools and rules in `docs/practice/BRIEF.md` ("Tools", "Rules", "Leave alone") hold for you too, with these differences: you edit the lesson files of your batch and write your report to `docs/practice/log/check-<batch>.md`; scratch work goes in `<your scratch folder>/check-<batch>/`. Read the author's `docs/practice/log/*.md` for the lessons **after** the blind part, for the doubts they listed.

For each lesson end with `bun run check --lesson <id>` at 0 errors and 0 warnings, `try.ts` with nothing to fix, `voice-lint.ts` at 0 flags, and `arith.ts` clean on the new problems (rounding in the last figure of an ≈ is fine).

## Report

In the log, for each lesson: how many answers agreed and differed at first; for each difference, who was right and what was changed; other faults found and fixed; anything left that you doubt.

Reply in **under 150 words**: the counts, the real errors you fixed (a wrong key, a misleading prompt), and anything I must act on.
