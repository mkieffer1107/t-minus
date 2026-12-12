# Rewriting one lesson in the book's voice

T-Minus is an interactive textbook of rocket engineering at `the repository root` (lessons are Markdown + YAML under `content/`, validated by `bun run check`). The whole book is being rewritten, one lesson at a time, into a new voice that the owner has approved. You are rewriting **one lesson**, named in your instructions. An editor reads every lesson after you and before the next one starts.

## Why

The owner read three earlier versions of the prose and rejected each: "It doesn't feel like a human wrote this. I want it to feel like you're reading the Feynman lectures or Andrej Karpathy, or listening to Andrej Karpathy." The earlier text was correct and complete and nobody was talking in it: no "I", no "you", not one contraction in the whole book, every paragraph the same size, a moral at the end of each. They then read a sample in the new voice and said: "that sounds great… basically a down to earth socratic walk up to a topic, just don't add too much fluff."

## Read first, in this order

1. `AUTHORING.md` §3, "Voice: a lecture, written down". This is the voice. Read it twice.
2. The reference lesson, already rewritten and approved: `content/03-propulsion/03-specific-impulse.md`. Read its prose from start to finish for the sound of it. Do not imitate its sentences or its order of sections; every lesson has its own shape.
3. `docs/rewrite/EDITOR-NOTES.md`: what the editor has corrected in the rewrites so far. Short. Do not repeat those mistakes.
4. `AUTHORING.md` §2, §4 to §7 and §9: the lesson format, problems, glossary links, figures, notation and reference data. The contract.
5. Your lesson, closely. Then skim the lessons in its `prereqs` (so you know what the reader already has and can lean on it) and the lesson just before it in the same folder (so the book reads as one voice from page to page).

## The job

The owner wants every word of the book rewritten: "I do want to rewrite everything with Opus 5.5, all of the text basically… that style is perfect, but it should be used throughout, through everything, even through derivations… actually walking you through an equation in that manner." So all of the lesson's text is yours: the running prose, the derivations, the `:::think` blocks, the worked examples, the captions, the recap, and the words of every problem (prompt, hints, solution). In problems only the words change, never the numbers or the `{{…}}` slots.

Rewrite it all so that it is the same teaching, said by a person. The lesson already has the right content and, mostly, the right order: each idea is built up before its equation appears. Keep that substance. Change how it is said, and reshape a passage wherever the explanation, told aloud, would go differently.

- **A Socratic walk up.** Come at each idea through the question the reader would ask. Let the reader take steps: a `:::think` where a lecturer would stop and ask. Picture, then numbers, then symbols.
- **Some life in it** (`AUTHORING.md` §3, the subsection of that name, with its before-and-after). The owner found an earlier rewrite "a little too terse… it just tells you everything without any flair", and could not follow a procedure that had been squeezed into a row of commands. Plain is not flat: each sentence should be prompted by the one before, sentences may run when the thought runs, every step is said along with what it is for, and the lecturer reacts to the material. No decorative similes or metaphors.
- **All of the mathematics stays.** The owner again: "don't make it too excessive where it's like we don't do any math at all. We need to show math." Every derivation, every algebraic step, every `:::key` equation, every worked number in the lesson now must still be there when you finish, said better. The talk is how we get to the equation; it never replaces it.
- **Not padded.** A little warmth is welcome; a wandering lecturer is not. No warm-up paragraphs, no asides that teach nothing. The earlier passes left repeats behind (a `:::think` that works something out, then a paragraph that works it out again; a caption restated in the text): keep one. Do not squeeze it either: speech takes a little more room than terse textbook prose, so the lesson may come out up to about 40% longer than it went in (the check allows from 20% shorter to 45% longer). **Never cut teaching to meet a length number**: not a `:::rule`, not a recap line, not an aside that carries a fact. If the lesson comes out long, raise `minutes` to match and say so in your report.
- **Every equation you lean on is in sight** (`AUTHORING.md` §3, "Equations and numbers in sight"; the owner asked for this after reading the reference lesson). When the text uses an equation that is not on the page within the last few paragraphs, above all one from another lesson, show it again and link where it is derived. When it only names an equation or law, link the glossary entry (`[[id|name]]`), which shows the formula on hover. Nothing is used before the reader has it. Sets of numbers go in a small table. This is the one place where you may add to a lesson: restating an equation, or turning a sentence of numbers into a table, is expected.
- **Accuracy before voice.** Change no fact, number, symbol or claim unless it is wrong, and if you think one is wrong, fix it only when you are sure and say so in your report. Do not add facts from memory that you are not certain of. Hedges that carry real uncertainty stay.

## What must not change

- The lesson `id`, and every problem: its `id`, `type`, `level`, `params`, `derived`, `require`, `cases`, `answer`, `unit`, `vars`, rubric and numbers. Rewrite the words of its prompt, hints and solution in the voice (a prompt is a plain, exact question; a solution walks through the calculation as a worked example would), keeping every `{{…}}` slot, every number and the order of the steps. If a problem has several `prompts`, keep the same number of them, each asking exactly what it asked before.
- Every `::widget` and `::figure` line (a caption may be reworded; `src`, widget names, props and `alt` stay), every `lesson:` link target, every glossary link `[[…]]` and `term:` (keep each term's first use linked), every `:::key` equation, the `terms`, `prereqs` and `exercises` lists.
- Frontmatter: keep `id`, `prereqs`, `exercises`, `terms`, `tier`, `kind`. You may improve `summary` and `objectives` wording. Leave `minutes` unless the length changed by more than a fifth.
- Other files. Touch only your lesson. Glossary files, widgets and drawings are not yours.

Unless your instructions name an addition, add no new problems, figures or glossary terms. Sections are different: `bun run check` warns when one `##` section passes about 900 words, and the fix for that is never to cut teaching. Split the section in two at a natural break, with a plain heading for the second half (each `##` is one page to the reader, and each problem goes with the half that teaches its skill).

## Checks before you finish (run them, and report the real output)

- `bun run check --lesson <id>`: 0 errors, 0 warnings.
- `bun scripts/voice-check.ts docs/rewrite/baseline/content <id>` (add `--grow` only if your instructions asked for additions): nothing lost.
- `bun scripts/voice-lint.ts <id>`: an advisory count of the machine habits. Aim for no flags, contractions well above half, some "you" and a little "I", and look at each "short last sentence" it lists to make sure none is a moral. Do not write to the numbers: a clean report on dull prose is a failure. They are there to show you where to look.
- Read the finished lesson once more from the top, aloud in your head, as the listener. Fix what you would not say.

## Working here

- One lesson, one file. No git commands. Never use any `mcp__Claude_Browser__*` tool. Never start, stop or restart the dev server.
- If `bun run check` reports a problem in a file that is not yours, ignore it and mention it.

## Report (five lines at most)

Words of prose before and after (from `voice-lint`); what you reshaped and why, if anything; any fact you changed or doubted; anything in the voice guide or the editor's notes that was unclear or that you think is wrong.
