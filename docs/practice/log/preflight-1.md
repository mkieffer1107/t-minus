# preflight-1

Two lessons: `how-this-works`, `anatomy-of-a-rocket`. Both finished. Check, try, arith, voice and spelling are clean.

## how-this-works

**Stop (1).** How much higher does a rocket coast after its engine quits at speed v? (v²/2g; replies to v²/g and v/g.) It introduces the "Work it out" stop and the equation field, which the text now describes: `/`, `^`, the right arrow to step out, keys under the field.

**Practice (5, small lesson), all new.**

1. `last-two-problems` (numeric, L1, half done): the best score still in reach after five problems of seven.
2. `burn-then-coast` (steps, L2): derive the height of a burn and a coast, put numbers in, then the share the air took, from an altimeter reading.
3. `two-ways-to-spend-an-hour` (self, L2): predict rereading against recalling, that evening and two weeks later.
4. `reviews-on-one-day` (numeric, L3, method not named): minutes of review on a given day at a steady pace.
5. `replan-the-date` (steps, L3): derive minutes a day with your own slowness in it, numbers, then days late or early at the time you really have.

`read-the-record` (numeric, L2) is also new and not in the list: score a practice record that has a problem in steps and repeats. It overlaps with no. 1, and six would have made the first lesson longer still. It can come up in reviews and mixed practice.

**What the text says about practice**, checked against `src/core/engine/practice.ts` and the problem card. Changed: the number and order of the problems (first one half done, then less and less help), a new paragraph on problems in steps, the three kinds of answer, "any warm-up problems that are left". Still true and left alone: credits, 80%, the rest after a failure, repeats, fast track down to four, Test out.

**Other.** Objective 3 was "Describe how a lesson is mastered and how reviews are scheduled"; it now asks to work out a score, a review date and the minutes a day. `kinetic-energy-expression` has `lhs` and two `catch`es, and its typing instructions (which showed `m*v^2`) are gone. Minutes 14 → 65 by the brief's rule.

**Not done.** Nothing in the practice needs an earlier lesson, because there is none. No `exercises`.

## anatomy-of-a-rocket

**Stops (2).** The acceleration off the pad from the ratio R, (R − 1)g₀. Propellant per kilogram of structure from the propellant fraction, f/(1 − f). The two ordinary `:::think`s stay.

**Practice (7; six new).**

1. `check-the-brochure` (numeric, L2, half done): how many kilograms an empty stage must lose to make a claimed propellant fraction true.
2. `narrate-flight` (self, L2, existing).
3. `what-the-payload-feels` (steps, L2): derive the push on a satellite, m_L F/m, evaluate it at burnout, then decide how many engines must be shut down.
4. `how-high-it-coasts` (numeric, L2, method not named, uses how-this-works): the top of the first stage's path. The mass isn't needed.
5. `read-the-flight-log` (numeric, L3, method not named): the fairing's mass from a table of times and masses.
6. `slow-off-the-pad` (numeric, L3, diagnosis): overloaded or weak engines, from the pull on the clamps and the acceleration.
7. `fairing-stayed-on` (self, L3): why the flight was lost, what the accelerometer showed, whose records to ask for first.

**Other.**

- New heading, "How lightly a stage is built", because the section with both stops in it went over the length the check allows. The propellant-fraction text and `propellant-fraction`, `burn-time` and `propellant-per-payload` moved under it. No old heading changed, no id changed.
- Objective 4 ("Say which part of the course teaches each subsystem") now asks to tell from the symptoms of a fault which subsystems to look at.
- `exercises` lists how-this-works at weight 0.25: one problem of seven uses its coast result.
- One sentence in the worked example says how you'd know it's a thrust-to-weight question. Minutes 28 → 85.

## Unsure

- 65 and 85 minutes are what the brief's rule gives, and a lot for the first two lessons. Dropping a steps problem from each would take off about 12.
- `slow-off-the-pad` supposes load cells in the hold-down clamps. That's plausible, but I have no source for a particular pad.
- `two-ways-to-spend-an-hour` leans on the well-known 2006 experiment by Roediger and Karpicke, and `fairing-stayed-on` on OCO (2009) and Glory (2011), both from memory.
- `how-high-it-coasts` uses flat ground and g = 9.5, both stated. The solution says the real stage goes a few kilometers higher.

## Elsewhere

- `src/app/pages/Lesson.tsx` still says "{n} problems, in the order of the sections" at the end of a lesson. With a `practice:` list that isn't so.
- `AUTHORING.md` and `AGENTS.md` may describe the old order too (AGENTS.md: "in the order of the lesson's sections, the easier ones of each section first").
- While looking for a tool I ran `bun run content --help`, which is the content build. It writes only the generated files that git ignores.
