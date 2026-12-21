# Last look: capstone

## Where I stopped

21 December 2026, 18:07. The batch is finished; nothing is half read or half edited.

- **Read to the end:** all seven lessons (`falcon9-case-study`, `starship-architecture`, `starship-flight`, `orbital-refilling`, `mars-mission`, `capstone-design`, `where-next`) and both glossaries.
- **Not read:** nothing.
- **Checks:** `bun run check --part capstone` after the last edit gave 0 errors, 0 warnings (7 lessons, 48 problem templates).
- **Not done:** the changed places have not been seen on a built page, because the page pictures were taken before the edits. The two changed drawings were redrawn and looked at on their own.
- **Next, for whoever takes new pictures:** look at `content/14-capstone/01-falcon9-case-study.md` line 172 (a formula now on two rows, desktop and phone), `content/14-capstone/07-where-next.md` line 39 (the table heading that was cut off on the phone) and the drawings `mars-mission-dv-chain.svg` and `where-next-tvc-model.svg` on their pages.

Read as finished pages (desktop, then phone), every drawing and figure at full size, then the source, then one variant of every problem worked out before its solution. Numbers recomputed with short scripts; the figures' own models were run to check what the text says they show.

## falcon9-case-study

Read: all.

Fixed:

- **A formula ran off the page.** "What a metric ton is worth": the stage-2 and stage-1 costs stood side by side in one display that is wider than the column, so the reader saw "stage 1: 2,942 (…) =" and no result. Now two lines, one above the other, same numbers (102 and 13 m/s).
- "it reports 0.85 t" said of the workbook, which has no such readout. Now "there you gain 100 m/s of margin by taking 0.85 t off the payload", which is what a reader can do with it (22.8 → 21.95 t gives a margin of 99.6 m/s).
- Recap: "Differentiating the rocket equation gives about 0.85 t" contradicted the section, where differentiating gives 0.87 t and the full equations 0.85. Now "Here 100 m/s is worth about 0.85 t of payload and a second of stage-1 Isp about 0.11 t".
- `e^{1,300/2942}` in the reserve formula, and `/2942` and `/3413` in the solution of `forward-recovery-cost`: the thousands comma was in one number and not in the one beside it. Now 2,942 and 3,413.
- `forward-recovery-cost`, prompt: "Its mass during those burns ends at about 28 t, with v_e = …" → "It finishes them at a mass of about 28 t, and its engines have v_e = …".

Left: nothing.

## starship-architecture

Read: all.

Fixed:

- 4.6 kg of propellant in "5.52 liters" → 5.53. The two volumes just before it are 2.37 and 3.16, and those add up to 5.53.

Left: nothing. (The commas in `2,000/3,207` came from the course-wide comma pass, not from me.)

## starship-flight

Read: all.

Fixed:

- "spends its last minutes at 70 to 90 m/s" → "last minute or so". A body with β = 280 to 300 is still at about 90 m/s 5 km up and 122 to 128 m/s at 10 km, with a minute and nearly two minutes to go.
- `catch-divert`, end of the solution: dropped "That's small and comfortable at this point. But". The problem runs up to 5 m of error with 4 s to go, and there the tilt is 11°, which is neither.
- Recap: "The gains of polynomial guidance grow as 1/t²" → "Polynomial guidance's gain on a position error grows as 1/t²". The law printed in the lesson has two gains, and the one on velocity grows only as 1/t.

Left: nothing.

## orbital-refilling

Read: all.

Fixed:

- `tankers-with-boiloff`: some variants landed on a whole number of tankers and the solution then read "≈ 11.00 ⇒ 12 flights" (1,200 t, 130 t tankers, 8 days, 0.4% a day: N = 11.0005) or "15.00 ⇒ 16" (1,300 t, 100 t, 9 days, 0.2%: 15.0034). A learner who rounds r in the fourth place gets 11 and is marked wrong. `require` now also asks for N to be more than 0.03 from a whole number, as `tankers-no-losses` in the same lesson already does. 1,899 variants are left; answer, unit, level, tolerance and ranges are untouched.
- `transfer-time`: "chilldown" twice → "chill-down", the spelling the lesson and the rest of the course print.

Left: nothing. (The comma in `/1,141` came from the course-wide comma pass.)

## mars-mission

Read: all. The transit table (tangent departures, 259 to 150 days) and the 454-day stay were recomputed and are right.

Fixed:

- **A question that could be read backward.** `isru-power` gave 1.143 MJ per mole for a lossless electrolyzer "and the real ones reach 0.65 of that", which says that a real one needs less energy. Now "have an efficiency of 0.65", in the prompt and in the solution. The same in the text: "Electrolyzers reach perhaps 60 to 80% of that" (after "230 kW with no losses") → "are perhaps 60 to 80% efficient". Answer unchanged.
- **The drawing contradicted its own key.** The key says "dashed: paid by the atmosphere", and the line from the end of the first row to the start of the second ("about 454 days on the surface") was dashed too. It is now a plain thin line; the alt text and the drawing's title say so.
- `mars-entry-speed`: R = 3390 km → 3,390 km in both prompts, as in the solution and the text.
- "the answer comes to hundreds of tons" → "metric tons", as everywhere else in the lesson.
- `long-poles`: "hardest to retire", "can be retired" → "hardest to deal with", "can be settled". Retiring a risk is a program manager's idiom, and the course never explains it.

Left: "Fission reactors of tens of kilowatts each are in development". NASA's target for a lunar surface reactor has been quoted as 40 kW and later as 100 kW, and the flight reactor announced in 2026 is 20 kW, so the sentence is fair as it stands.

## capstone-design

Read: all. Every number the lesson and the review-board answer give for the reference design was checked by running the workbook's own model.

Fixed:

- "But the empty stage is mostly tanks" → "But what it weighs empty depends on its tanks". The worked example finds the opposite: the walls, even tripled, are about 1% of the propellant and "the 3% for everything else is most of the structure" (0.66 t of 3.23 t is tank wall).
- "retire the biggest risks", in the recap and in the rubric of `design-review` → "settle", "aimed at". Same reason as above.

Left: nothing.

## where-next

Read: all.

Fixed:

- **The drawing of the steered model rocket contradicted the text.** The text says the plant is an inverted pendulum in "the usual case for a rocket without fins", and the drawing, labeled "plant: an inverted pendulum", had two fins. The fins are gone (the alt text never mentioned any).
- The same drawing had "delay" on the arrow from the rocket's attitude to the IMU, while the text puts it "between a reading and the servos' answer to it". The label now sits under "command", on the way to the servos.
- "The drawing shows both." → "The drawing shows the rocket and its loop." The nearest pair before "both" was the IMU and the microcontroller.
- Level table: the heading "Besides a successful witnessed flight" was cut off at the edge of the phone page → "Besides the witnessed flight". The sentence above the table already says the flight has to succeed.

Left: nothing.

## Glossaries

Read: every entry in both files, against the lessons.

Fixed, both in `glossary-capstone-1.yaml`:

- `flip-and-burn`: the flip, the braking burn and the engine starts fit "into the few seconds the ship takes to fall a few hundred meters at terminal speed". The lesson's own numbers give 4.4 s of flip and about 7.6 s of braking over some 610 m, and its table says "last ~20 s". Now "into the last several hundred meters of the fall, some ten to twenty seconds".
- `super-heavy-booster`: "a 9 m stainless-steel stage" reads as its height → "a stainless-steel stage 9 m in diameter".

Left: nothing.
