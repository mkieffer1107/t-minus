# Brief 6: printed arithmetic in problem solutions

You check, across every variant a problem can generate, that the arithmetic a learner sees printed is true, and you fix the text where it is not.

## The book

T-Minus, an interactive rocket-engineering textbook: .. Lessons are Markdown files under `content/`, each with problems in fenced blocks. A problem draws its numbers from `params`/`cases`, computes `derived` values and an `answer`, and prints a `prompt`, `hints` and a worked `solution` with `{{name}}` placeholders (`{{name:4}}` prints 4 significant figures; read AUTHORING.md, the section on problems, for the placeholder formats before you edit). Every attempt gets new numbers, so a line such as "160 × 9.81 = 1569" can be right for one draw and wrong for the next.

## The fault you are hunting

A printed line of working that does not hold for the numbers printed in it. The usual causes:

- the text shows a rounded constant (9.81, 4.448, 3.14) while the code uses a longer one (g0 = 9.80665, 4.4482216, pi);
- an intermediate value is printed to too few figures and then used in the next printed step;
- a product, sum, difference or quotient is printed with operands that were rounded separately from the result;
- a unit prefix or power of ten is missing from a printed step (for example "9/5600 = 1.61 mA");
- a number is printed with a thousands separator glued on by hand (`{{F}}{,}000`), which prints "1030,000" for some draws.

## The tool

`bun docs/proofread/tools/arith2.ts <lesson-id> [problem-id …]`

It enumerates every parameter combination of each problem in the lesson, renders prompt, hints and solution, and reports printed products, sums, differences and fractions that do not multiply out, with how many variants fail. Read its source first so you know what it can and cannot see; it reads the built lesson from `public/content/lessons/<id>.json`, so run `bun run content` after you edit and before you scan again. It has false positives (for example an eight-figure constant it takes for float noise, or a near-tie in the last digit) and it cannot see every pattern, so for each problem also read two or three sampled variants yourself:

`bun scripts/content.ts sample <lesson-id> --problem <problem-id> --n 3`

## What you may change

- The **solution**, **hints** and, only where a printed number in it is wrong, the **prompt** text: show the value the code really uses, print an intermediate to one more figure, or add a display-only `derived` field so a printed step is exact.
- You may add a display-only `derived` entry. Give it a new name that nothing else uses.

## What you may not change

- No `id`, no `## ` heading, no problem's `answer`, `params`, `cases`, `require`, `unit`, `level`, `quick`, tolerance or position in the file. The learner's history is stored against these.
- No prose outside problem blocks, unless a worked example in the lesson text prints a line of arithmetic that is false (then fix that line and say so).
- No file outside the lessons of your batch. No glossary edits.
- No git commands that change anything, no browser tools, no dev server, no installs.

Other people have just finished editing these lessons. Read each file fresh before you edit it, and keep every edit as small as the fault.

## Finish

- `bun run check --part <part>` must give 0 errors, 0 warnings for every part you touched.
- Re-run the scanner on every lesson you edited; what it still reports must be explained in your report (false positive, near-tie).
- Write your report to the file named in your task: first a five-line summary (lessons scanned, problems fixed, variants that were wrong before, what is left and why), then one line per fix (lesson, problem, what was printed, what is printed now).
- Hand back a short summary.
