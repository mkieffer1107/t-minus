# gnc-1, the last look

Batch: gnc-architecture, inertial-navigation, ascent-guidance, powered-descent, landing-guidance; glossary-gnc-1.yaml, glossary-gnc-2.yaml; the drawings these lessons show. Read as finished pages, then the phone pages, then one variant of every problem worked out before its solution. Written as I go; a lesson with no section here was not finished.

## gnc-architecture

Read to the end: pages, phone pages, both drawings, all seven problems.

Changed:

- Opening: "Those three questions get answered many times a second, each by its own algorithms, from its own sensors, and on a real program…" → "…get answered again and again, each by its own algorithms, at its own pace, and on a real program…". The lesson itself says two sections later that guidance runs only every 0.5–2 s, and that it works from navigation's estimate, not from sensors.
- Before the table of rates: "from the inside out." → "from the inside out, with navigation, which supplies the estimates, listed last." Without it the last row reads as the outermost loop, running faster than the one inside it, against the rule the section has just given.
- The bandwidth ladder: "the position loop around that about 0.1 to 0.3 Hz" → "0.1 to 0.4 Hz" (1 to 2 Hz, down by a factor of 5 to 10; `control-loop-rate` draws up to 0.4 Hz too).
- Recap: "guidance every 0.5–2 s." → "guidance once every 0.5 to 2 s." The "s." stood alone on a line.
- `gnc-architecture-tilt.svg`: the θ beside the tilted vehicle lay on the head of the thrust arrow; moved into the gap (x 196 → 190.5, y 44 → 46). Pictured after the edit.

Left: nothing.

## inertial-navigation

Read to the end: pages, phone pages, both drawings, the figure's source, all eight problems. Every number in the text, the table and the drawings recomputed; all hold.

Changed:

- `grade-for-requirement`: "a 9-minute coast with no GPS" → "a 9-minute stretch with no GPS". On a coast nothing pushes on the vehicle, the accelerometers read zero and a tilt mis-resolves nothing, as the lesson says itself, so the ⅙gεt³ the problem asks for wouldn't be there. The rest of the prompt ("level and non-accelerating") already describes the supported case.
- Aside: "The Apollo spacecraft didn't use a strapdown system." → "Apollo's main navigation system wasn't strapdown." The lunar module's backup, the Abort Guidance System, was strapdown, and is often called the first one in space.
- Vertical channel: "That's why every INS also takes its altitude from something else" → "That's why an INS that has to run for long also takes its altitude…". The runaway multiplies an error by e in about 9.5 minutes (√(R/2g) = 570 s), so a short flight can do without, and many do.
- Caption of the fan: "the gyro bias, whose share grows as the cube of time" → "whose contribution grows…". Its share of the total doesn't.
- "The figure simulates each grade in turn." → "The figure simulates the first three of these, one at a time." The table has four grades, the figure three.
- Worked example, last paragraph: "It's ample for a sounding rocket" → "It's fine for…"; the subject is the 3.5 km of error, not the accuracy.
- The grade table: "°/h" moved into the header, because on a phone each cell of that column broke into two to four lines and pushed the last column off the page.
- "A $50\,\mu g$ accelerometer" → "A 50 µg accelerometer", as the unit is written in the table and named under it.

Left: nothing.

## ascent-guidance

Read to the end: pages, phone pages, both drawings, the picture of the figure, all seven problems. The worked example, the insertion errors and the two limits of the time-to-go formula recomputed; all hold.

Changed:

- Opening, second paragraph: "No plan made before launch covered a center engine lost at 330 seconds, and none was needed. The computer was solving the whole problem again…" → "The computer held no path worked out in advance for a center engine lost at 330 seconds, and it needed none. It was solving the whole problem again…". Engine-out cases were studied before every Saturn V launch, so the first version claimed more than the lesson needs or can support.
- `ascent-guidance-price-vector.svg`: the red θ was crossed by the line to t₂. The arc is now drawn at radius 105 instead of 70 and the θ sits just outside it, between two lines. Pictured after the edit.
- Caption of the ascent drawing: "well above the path at first" → "above the path at first". The noses are drawn 2° to 6° above it.
- Two thousands without a comma, both in exponents: `/3413` → `/3{,}413` in the worked example and in the solution of `insertion-burn-time`. Three variants sampled, arithmetic check passes.

Left:

- "r δγ = 11.5 km" is followed by "about 11 km each way". The unrounded value is 11.47, so both are right.

## powered-descent

Read to the end: pages, phone pages, the drawing, the figure's source, all eight problems. The burn simulated again with mass loss (32 t, 845 kN, 250 m/s: 1,752 m and 4.14 t, as the text and the figure say) and the derivation box checked line by line.

Changed:

- Worked example, last sentence, **wrong as it stood**: "A stage carrying 17 t of extra propellant would be much heavier at ignition and would decelerate even more weakly, so the real figure would be worse still." → "But a stage carrying 17 t of extra propellant would weigh about 440 kN at ignition, more than the engine's 338 kN, so it wouldn't even begin to slow down. Count the mass loss, and without drag to help there's no amount of propellant that makes this landing at 40%." 45 t weighs 441 kN. By the lesson's own formula, with 28 t at touchdown, 338 kN can take off at most 56 m/s, whatever the load (ignition at 34.5 t); burning down to the 25.6 t dry mass makes it 111 m/s, against the 250 needed. The figure says the same: at 55% and below it reads "none: runs out of propellant".
- Two sentences that leaned on the old one. The paragraph after the example: "any ignition altitude between the full-throttle value and the minimum-throttle value can be flown to a stop" → "any ignition altitude above the full-throttle value, up to a limit set by the minimum throttle and the propellant, can be flown to a stop". Recap: "at 40% it would need about 17 t" → "the same estimate at 40% comes to 17 t".
- `powered-descent-strip.svg`, its caption, title and alt text: "at equal steps of time … the speed falls by the same amount in each step" → "every three seconds and at touchdown … the speed falls by the same 61 m/s in every three seconds, but the height covered shrinks". The last step is 3.3 s and 67 m/s. The tag in the drawing now says "the burn, every 3 seconds".
- The same drawing: "a = F/m − g" → "a_net = F/m − g", the text's symbol. Pictured after both edits.
- "For a landing vehicle the trouble is never making enough thrust. It's making little enough." → "For a landing vehicle, making enough thrust is never the trouble. Making little enough is." The old one first reads as its opposite.
- "Vehicles that can hover usually don't touch down at the end of the burn itself." → "Vehicles that can hover usually don't brake all the way to touchdown." The slow descent that follows is flown on the engine too.
- `hopper-hover-mass`, solution: "the last part of every flight has to end in a burn that stops exactly at the ground" → "a flight that comes down lighter than the limit has to end in a burn that stops exactly at the ground". A flight that lands with propellant left needn't.
- Thousands without a comma in exponents and fractions: `/2766` → `/2{,}766` (twice in the worked example, once in `landing-propellant`), `/2766.4` → `/2{,}766.4` (`exact-ignition-altitude`).

No answer changed. The three changed problems read in three variants each.

Left:

- "With constant thrust and no drag, that's exact" (Δv = v + g t_b). True, though it holds for any thrust history, constant or not.

## landing-guidance

Read to the end: pages, phone pages, both drawings, the figure's source, all eight problems. All the algebra redone; the figure's model run over its sliders, and what the text says of it holds.

The two drawings whose labels grew were rendered fresh. "a sideways divert of distance d in time T, at five equally spaced moments; lean exaggerated" and "thrust = 1,500 kg × 9.85 m/s²" both fit with room to spare and touch nothing. Neither drawing needed a change.

Changed:

- Opening: "Ten or more times a second, the flight computer has to answer…" → "Again and again on the way down, the flight computer has to answer…". The first lesson of this part has guidance running every 0.5–2 s and says a few updates a second are plenty; Apollo's ran every 2 s, as this lesson says itself.
- "Where does the 6 come from? You can see it without the algebra.": the speed was written $\ldots = \frac{6d}{T^2}\,\tau(1-\tau/T)$, with the 6 it sets out to explain already in it → $\ldots = a_0\,\tau(1-\tau/T)$. The next lines then find $a_0$, as they were meant to.
- After the figure: "It hardly changes the throttle at all" → "It changes the throttle by only a few percent". The figure's peak goes from 88% without a divert to 93% at 300 m.
- "solving again for $t_{go}$ every couple of seconds from a cubic of this kind." → "which meant solving a cubic equation for $t_{go}$ every couple of seconds." No cubic had been mentioned.
- "Polynomial guidance knows none of these limits." → "Polynomial guidance aims for the right speed at touchdown and knows none of the other limits." Touchdown speed is one of the four in the list, and the law is built to meet it.
- Recap: "the damping is constant ($\zeta \approx 0.82$)" → "the damping ratio stays at about 0.82". The opening bracket was left alone at the end of a line.
- Recap: "which is why flight software moved to optimization" → "which is why newer landing guidance is built on optimization". Not all of it did.

Left:

- The Apollo sentence itself (one component of the jerk given a target value, hence a cubic for t_go). I know it from Klumpp's report R-695. Three web searches found the report, but none showed the passage, so take it as not confirmed by me. Only its wording changed.
- A long t_go (17 s and up in the figure) also makes the start of the burn ask for slightly more than 100%. The text speaks only of the end; it isn't wrong.
- `landing-guidance-rest-to-rest.svg` prints d and T upright in its bottom note, and in italics elsewhere.

## The two glossaries

Every entry of glossary-gnc-1.yaml and glossary-gnc-2.yaml read against the lessons.

Changed:

- `hoverslam`, formula: `F_\text{min}` → `F_{min}`, as the entry's own text and the lesson write it.

Left:

- `tower-catch` dates the first catch of a Starship upper stage to November 2026. I did not check it again: `gnc-1-final.md` did, against news reports, and starship-flight says the same.

## Files that aren't mine

1. `src/widgets/gnc/polynomial-divert.tsx`, line 100. At the settings the figure opens with, the blue throttle line runs through the words "engine can do this", on the desktop and on the phone.
   Old: `bands={[{ y0: 40, y1: 100, color: C.good, label: "engine can do this" }]}`
   New: `bands={[{ y0: 40, y1: 100, color: C.good, label: "engine can do this", labelAt: "bottom-left" }]}`
   I chose the corner by running the model, not by seeing it drawn. A line still crosses it for a small divert with t_go near 10 or 11 s.
2. Thousands still without a comma (RULINGS.md), from a scan of every lesson and glossary just before 18:00 on 21 December. Others were fixing them while I scanned (two files dropped off the list within minutes), so look before you change:
   - `R = 6378` → `R = 6{,}378` in problem prompts: 10-orbits/06-orbital-maneuvers.md 395, 397; 07-oberth-plane-changes.md 326, 328; 08-launch-windows.md 184, 186; 11-orbit-zoo.md 155, 157; 12-interplanetary.md 252, 254
   - `R = 6371` → `R = 6{,}371` in problem prompts: 10-orbits/16-lab-orbit-sandbox.md 74, 76, 151, 153
   - `R = 3390` → `R = 3{,}390` in problem prompts: 14-capstone/05-mars-mission.md 99, 101
   - 05-structures/08-fatigue-fracture.md 255: `\times1000` → `\times1{,}000`
   - 07-electronics/04-circuit-analysis.md 364: "1100 Ω" → "1,100 Ω"
   - 07-electronics/14-digital-logic.md 200: "worth 4096" → "worth 4,096", `15\cdot4096` → `15\cdot4{,}096`

`suicide-burn-lander.tsx` was being changed by its owner while I finished (the label "ideal", a new message for too little thrust). I ran its model again afterward: every number the lesson takes from it still holds.

## Checks

`bun run check --part gnc` and `--lesson` for each of the five: 0 errors, 0 warnings. `arith.ts` over all 38 problems of the five lessons: no error; it marks one line of `crossover-time`, "3,094 s = 51.6 min", which is a change of units and right. No number from 1,000 up without a comma left in my files.

One thing I did out of order: I read `gnc-1-final.md` after the first lesson, not after the last, so the other four were not read entirely fresh.
