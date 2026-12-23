# Brief: derive it, then use it

The owner tried a pilot in one lesson, the rocket equation, and wants the same built into every other lesson. This page is the whole assignment. You have been given a batch of lessons; everything here applies to each of them.

## What the owner wants

The reader works alone, knows physics and math at the level of a first degree, is rusty on ODEs, and has no engineering training. Three goals, in the owner's words: **learn it, retain it, apply it, and "apply it is the most important part"**. More of their words:

- Have "problems where you have to derive equations or parts of equations", and "a multi-step problem where first you have to actually derive an equation from some other equation, then from there you put numbers into it".
- "The lesson doesn't work you through deriving things. It just sort of gives it to you at some point. That's a no-no, unless we say: at this point take a minute to derive this, or why would this look like this."
- Strong analytical skills, "but we don't want to forget the practicality". Don't "muse too deep into the math".
- "Learning and retention by action, by doing."
- No multiple choice.

## What an audit of 32 lessons and 234 problems found

These are the faults to fix.

1. In **71%** of the problems the reader is effectively told which formula to use. In 2% they have to work out what kind of problem it is.
2. Only 4% need anything from another lesson.
3. **The book makes the engineering calls for the reader.** "Would this fail, and what would you change?" is answered in the solution and never asked.
4. Many "hard" problems rerun a worked example, or a formula displayed just above, with new numbers.
5. The reader goes from one complete worked example straight to working alone. Nothing half-done comes in between.
6. Some `:::think` questions are given away by the lines, the heading or the caption just before them.
7. A third to a half of the stated objectives are not tested by any problem.
8. The stated minutes are too low by a factor of about 1.7.

## Read first

1. `AUTHORING.md` §3 (voice), §4, §5 (all of it: `steps`, `formula`, `symbols`, `lhs`, `catch`, `practice`), §8 if you have a lab, and §9.
2. `content/03-propulsion/02-rocket-equation.md`, all of it. It is the pilot and the standard to match. Look at how the text sets a result up and then stops, at the replies to foreseen mistakes, and at the seven problems in `practice:` (`finish-the-payload`, `propellant-law`, `years-left`, `climb-against-gravity`, `which-upper-stage`, `stopped-short`, `stretch-the-tanks`).
3. Each of your lessons, all of it, before you change a word of it.
4. `docs/proofread/RULINGS.md`, the numbers and symbols the course has settled on.

## What to do in each lesson

### A. In the text: let the reader do the derivation

Find the results the lesson hands over which this reader could reach in a minute or two with a pencil. For the ones the lesson is *about*, set the step up, stop, and ask, with a `:::think` that has a `formula` block. Most lessons want **one to four** of these. The reader's answer is checked, unscored, and the section goes on after it.

- If a `:::think` already asks for a derivation, turn it into this form. If the text derives a result in full, move the decisive step into the question and the working into the answer. Don't work the same thing out twice.
- **Give the reader what they need and not the answer.** Nothing before the stop may give it away: not a sentence, a heading, a caption, a drawing, the `summary` line, or an earlier problem. (A section heading may not be changed. If a heading or drawing gives the result away, ask for a different step.)
- The answer must be one scalar formula in at most about five symbols. For a component of a vector or one entry of a matrix, ask for that component. Where the thing to find is an argument, a sketch or a choice, use an ordinary `:::think`: "why would this look like this?", "what would happen if…", with a real answer.
- `catch` the one to three mistakes a person really makes there (sign, a missing factor, the reciprocal, stopping one step early), and say something that helps them see it without giving the answer. `pi` works in a `catch` as it does in an answer.
- Ask for the step that carries the idea, not for bookkeeping. If the algebra is a page long, walk most of it and ask for the piece that matters.
- A stop **hides the rest of its section** on a first reading. So never put one ahead of a safety warning, a lab step or anything a person at a bench needs, and don't put two in a row with nothing between them.
- Some lessons have no result worth deriving (organization, history, a tour of hardware). Don't force one. Ask a "what would you do" or "why is it built like this" instead, and say so in your log.
- Every derivation that is in the lesson now must still be there in full, either in the text or in the answer to a stop.

### B. The practice: from supported to on your own

Write **four to six new problems** and choose **seven** (never more; five or six if the lesson is small) for a `practice:` list in the frontmatter, in the order they'll be met. Good problems that already exist may be in it. Over the seven:

1. **One half-done.** The first steps are worked, the reader finishes. It comes first.
2. **One or two that derive and then use** (`type: steps`, that is, a `steps:` list): a formula, its numbers, then a "what if" or a decision that the formula answers. Two to four parts.
3. **At least two where nobody names the method.** Describe the situation as it would reach an engineer, ask for what they'd want to know, and leave the approach to the reader. Now and then include a number that isn't needed, or leave out one that must be found from others.
4. **At least one that can't be done without an earlier lesson.** Name that lesson in a hint or the solution, not in the prompt.
5. **At least one engineering call**: a choice between options with conflicting limits, a size that must satisfy two constraints, or a fault to be diagnosed from readings. Ask for it so that it can be checked: "the payload gained by choosing hydrogen, negative if kerosene carries more", "how much propellant was still aboard; answer 0 if the tanks were empty".
6. **One written** (`type: self`): a reply to a colleague who is wrong, a recommendation with a number in it, a prediction before a test. The rubric names what a good answer contains.

One problem can do two or three of these at once, and better ones do. Use this as a checklist, not a template: seven problems that follow the pilot's scenarios with the nouns changed would be a failure. **Take the situations from what a working engineer does with this subject**: sizing, checking a supplier's claim, reading a test record, finding why it broke, deciding whether a margin is enough. In a math lesson take them from rocket hardware. In a lab take them from the bench: predict before you measure, explain a reading that's off.

Also:

- **Every objective is tested by something in the seven.** If an objective is empty words, sharpen it.
- **No problem reruns a worked example or the line above it.** If the reader could copy the method from the screen, change what's asked.
- Use only what the course has taught by then: earlier lessons in the course order (the folder and file numbers), and best of all the lesson's `prereqs` and theirs.
- Each problem stands in the section that teaches its skill. The app sends a reader who misses it back there. `quick: true` problems appear in the text; a new problem shouldn't be quick.
- Difficulty should come from deciding what to do, not from arithmetic or trick wording. A reader who understands the lesson should finish each in 3 to 10 minutes.
- **The judgment goes in the question.** If a solution says "in practice we'd add margin" or "I'd check this first", ask for that.
- Solutions say how you'd know what to do ("the demands are in meters per second and the supply is in kilograms, so the first job is…"), then do it with the numbers, then look at the answer.

### C. Tidy what's there

- Give every existing `expression` problem `symbols` (and `lhs` where it helps) so its keys look like the lesson's notation, and take out instructions like "(write it `dv`)": the field has a key for each symbol now. Add a `catch` where a mistake is easy to foresee. Don't change its answer.
- `exercises:` lists the earlier lessons that the problems in `practice:` really need, and no others. The app counts these as reviewed, so an unearned entry means a lesson is never reviewed.
- `minutes:` honest, rounded to 5. Count prose at about 180 words a minute (leave out the problems), 4 minutes for each stop or think, and for each of the seven problems 4, 6 or 9 minutes by level (a `steps` problem: 4 a part). For a lab add the bench time that is there now.
- If a worked example doesn't say how one knows which approach to take, add a sentence or two that does. Nothing longer.

### Leave alone

Existing lesson and problem **ids**, and existing problems (you may improve their wording, never delete or rename one). Existing `##` headings. Facts, figures, and prose that has nothing to do with the above: this course has been proofread, and it isn't being rewritten.

## Accuracy

This matters more than anything else here. A wrong answer key is the worst thing you can leave behind.

- Use real, sensible numbers for real hardware, and hedge what you aren't sure of. Ranges must keep the physics sensible at every corner.
- **Solve every new problem again from its prompt alone**, in a spec file for the trial tool, without looking at `derived`. Include the ways a person would go wrong.
- The approach a careful reader might take instead of yours must also be accepted, or the prompt must rule it out. State the assumptions the answer depends on, and the value of a constant if the answer is sensitive to it.
- A formula answer is accepted in any algebraic form. Give sampling ranges that keep roots and logarithms real: `vars: {ve: [2500, 4500], …}`.
- For a problem that asks for a choice, both outcomes should turn up in a fair share of the variants (at least a fifth), and never so close that rounding decides.

## Voice

AUTHORING.md §3, in problems too. A person talking across a table, in full sentences, with contractions. American spelling. No em dashes, no "It's not X, it's Y", no announcing, no praise, no drama, no moral at the end. Say "figure", never "widget". Plain question, real unit, no invented company names or cute characters.

## Tools

Run these from the repo root. The first four take a second or two.

```bash
bun run check --lesson <id>                        # must end with 0 errors, 0 warnings
bun docs/practice/tools/try.ts <id> [spec.ts]      # 800 variants of every problem; your own solutions; every catch
bun scripts/content.ts sample <id> --problem <pid> --n 3    # read three variants as the reader sees them
bun scripts/voice-lint.ts <id>                     # habits of voice; 0 flags wanted
bun docs/proofread/tools/arith.ts <id> <pid> …     # every printed "a = b" in the problems you name (--limit 3000 is plenty)
bun scripts/spelling.ts <file>                     # American spelling
```

`arith.ts` explains its categories at the top. An equals sign has to be true for the numbers printed; the rulings page says how to keep that promise (print one more figure, or use ≈).

## Rules

- **Change only the lesson files in your batch and your own log.** Not the app, not the glossary, not another lesson, not this brief. If you need something elsewhere changed, put it in your log.
- Put spec files and scratch work in `<your scratch folder>/<batch>/` and nowhere else.
- No git commands that change anything. No servers. No browser tools (`mcp__…`). No downloads, no installs. Never touch `data/`.
- Don't start other agents.
- Other people are editing other lessons at the same time. If the full build complains about a file that isn't yours, ignore it. The machine is shared: run the tools for your lesson only, one at a time, and don't run `bun test` or the whole-course check.
- Finish a lesson completely, with all its checks, before starting the next. Save as you go, so that nothing is lost if you're interrupted.

## When you're done

Write `docs/practice/log/<batch>.md`. For each lesson, briefly: the stops (what is asked); the practice list in order with each problem's kind and what it asks for; objectives you changed; what you chose not to do and why; anything that needs a change elsewhere; anything you're unsure of, plainly.

Then reply in **under 150 words**: lessons finished, anything unfinished or that you doubt, and anything I have to act on. The detail is in the log.
