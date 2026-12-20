# Brief: the last read before a reader does

T-Minus (`.`) is an interactive textbook of rocket engineering: 161 lessons in Markdown under `content/`, with problems in fenced YAML blocks and glossary entries in `glossary*.yaml`. One person is working through it now: a physics graduate with no engineering background. They asked for every lesson to be reviewed so that it **reads correctly and has no mistakes**. You are one of several readers working at the same moment, each with a batch of lessons. This is the final proofread.

Your batch is the lines of `docs/proofread/lesson-batches.txt` that start with your batch name: `lesson` lines are lesson files, `glossary` lines are glossary files. Those files are yours and nobody else's; every other file belongs to someone else.

## What has already been done (do not repeat it blindly)

- A machine check (`bun run check`) passes for every lesson: the content builds, links and glossary terms resolve, formulas parse, spelling is American.
- Earlier this month a physics audit re-worked the arithmetic of the worked examples and sampled the problems, and fixed what it found.

So the easy errors are gone. What is left is what only a careful person reading every word finds: a sentence that does not say what it means, a number that disagrees with one two paragraphs up, a step that does not follow, a reference to something that is not there, a symbol that changes meaning, a solution that explains a different problem from the one asked.

## Before you start

Read `AUTHORING.md` §3 (the voice the lessons are written in, so you can tell style from error and keep the voice when you fix), §4 (lesson Markdown, so you can tell valid markup from broken), §5 (how problems are written) and §9 (notation and reference data: the course's agreed symbols and numbers).

## What to do

Take the lessons one at a time, in order. Read the file from the first line to the last: frontmatter (title, summary, objectives), every paragraph, example, think block, derivation, table, figure caption and alt text, and every problem (prompt, choices, hints, solution). Then read the glossary entries in your glossary files. Read as the learner would, slowly, asking of each sentence "is this true, and does it say it clearly?".

1. **Language.** Typos; doubled or missing words; wrong word (affect/effect, its/it's, principal/principle); broken grammar; a sentence that trails off, repeats the one before, or contradicts it; a paragraph that is duplicated or out of order; a pronoun with nothing to point to; text left over from drafting (notes to self, placeholders, "TODO", a stray heading); British spelling; the word "Hopper" (the course's example vehicle is "the test rocket"); an em dash used as punctuation (the house style does not use them).
2. **References.** "As we saw above", "the figure below", "in the last lesson", "section 3", "the table" must point at something that exists, in the place stated, saying what is claimed. A term must be explained before it is leaned on, or be a `[[glossary link]]`. `lesson:` links must go to the lesson the words describe. A figure or widget must be introduced, and what the text says it shows must be something its caption and controls plausibly show (you cannot run the app; read the widget's source under `src/widgets/` if in real doubt).
3. **Consistency.** One symbol, one meaning, within a lesson and against AUTHORING §9. A number quoted twice must agree with itself, with the glossary, and with the neighboring lesson that uses it. Units are present and right. Names (vehicles, engines, people, missions) are spelled the same way every time.
4. **Correctness.** Every statement of fact, every derivation step, every number. Recompute the arithmetic of each worked example and each in-prose calculation yourself (`python3 -c` or `bun -e`), carrying the precision the text shows. For the problems, run `bun scripts/content.ts sample <lesson-id> --n 1` once per lesson and read each concrete problem with its answer and worked solution: is the question unambiguous, does the solution solve *that* question, do its steps lead to its answer, are the units and the rounding right, does a hint give away or contradict the answer? Recompute an answer whenever anything looks off.
5. **Markup that will show wrong.** An unbalanced `$` or `**`, a `:::` block that never closes or closes early, a list that will run into its paragraph, a table with a missing cell, a `[[term]]` wrapped around the wrong words, a literal backslash or brace that will print.

## Four things the first readers kept finding (look for them in every lesson)

- **Prose that points at a problem the reader never sees.** Only problems marked `quick: true` are drawn in the reading; all the others appear only in the lesson's practice. So "the problem below", "try the next problem", "here are two more" must be followed by a `quick: true` problem. If it is not, reword the sentence to say the problem is in the lesson's practice (do not change the `quick` field).
- **A problem in the wrong section.** A problem belongs to the `## ` section it sits in, and a learner who misses it is sent back to that section (AUTHORING §5: "Put each problem in the section that teaches its skill"). The usual fault is a problem left after the recap, at the end of the last section, that tests an earlier section. When it is clear which section teaches the skill, move the whole fenced `problem` block, unchanged, to the end of that section (after its prose, next to any problems already there). List each move in your report. If it is not clear, leave it.
- **Several prompts, one solution.** A problem may have alternative prompts (`prompts:` or two wordings) that share one solution or rubric. Read the solution under each prompt: it must not refer to details only one of them gives.
- **A negative value dropped into a formula.** When a parameter can be negative, a solution that prints `\sqrt{ {{x}}^2 + … }` or `a \cdot {{b}}` shows `-1.2^2` or `2 \cdot -3`. Wrap such placeholders in parentheses. Sample a problem with signed parameters several times (`--problem <id> --n 6`) to see it.

## What you may change

Fix it yourself, in your own files, when you are sure: language, references, consistency, a wrong number or step where the right one is certain and you have computed it, broken markup, a missing word or unit, an unclear sentence (rewrite that sentence, in the lesson's voice). For a problem: its prompt, hint and solution *text*, and an answer, tolerance or `require` that you have shown to be wrong by computation (show the working in your report).

This is a proofread. Make the smallest change that makes the passage right. Do not restyle prose that is correct, do not reorganize (the one exception is moving a misplaced problem, above), do not add sections or figures, do not shorten or lengthen for taste.

## What you must not change

- **Any `## ` heading.** The learner's reading record is stored against the heading's text. If a heading is wrong, report it.
- Lesson `id`s, problem `id`s, file names, and frontmatter other than a typo in `title`, `summary` or `objectives` text.
- Problem parameter ranges, except as above. SVG drawings and anything under `src/`. Any file not in your batch.
- A physical or historical claim you only *suspect* is wrong. Check it (you may search the web for a fact; never put anything about this project or its owner in a query), and if you still cannot be sure, report it and leave the text.

Do not use any browser tool, do not start or stop any server, do not run `bun test` or `bun run build`, do not run git commands that change anything, do not install or download anything, and never touch `data/`.

After you finish editing a lesson, run `bun run check --lesson <lesson-id>` and get 0 errors and 0 warnings before moving on. If it complains about a file that is not yours, another reader is mid-edit: wait a minute and rerun. After editing a glossary file, run `bun run check --part <part-id>` (the part id is the directory name without its number, e.g. `propulsion`).

## What to hand back

Write `docs/proofread/reports/<your batch name>.md` as you go (append after each lesson, so nothing is lost if you are cut off), one section per lesson:

```
## <lesson-id>
Read: all | all but <what you skipped and why>
Fixed: <each fix in one line: line number, what it said, what it says now, and for a number or fact how you know> or "nothing"
Left for the editor: <anything you were not sure of or were not allowed to change, most serious first> or "nothing"
```

Be honest and concrete. "Nothing" is a good answer when it is true; an invented finding costs more than a missed one. A lesson you ran out of room to read must be listed as not read.

Your final message, at most twelve lines: how many lessons you read in full, how many fixes of each kind (language / reference / consistency / correctness / markup), the three most serious, anything left for the editor that needs a decision, and the path of your report.
