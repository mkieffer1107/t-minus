# math-1: the last look

Files: `content/02-math/01-approximations.md` … `08-state-space.md`, `glossary-math-1.yaml`, `glossary-math-2.yaml` and the drawings those lessons show. Read as finished pages (desktop, then phone), then as Markdown, then one variant of every problem worked by hand.

## Where I stopped
Nothing of this batch is left to do. All 8 lessons (approximations, complex-numbers, linear-algebra, eigenvalues, first-order-odes, second-order-odes, forced-response, state-space) are read to the end with their problems and drawings, and so are both glossaries. Every file is whole and passes its check.
Still open, all in files that are not mine and all cosmetic: the four items under "Changes wanted in files that are not mine", below. Start with number 1, `src/widgets/math/state-phase-portrait.tsx`, line 48.
The page pictures were taken before these edits, so nobody has seen the corrected pages yet. After the next build, look at two places: complex-numbers, the angle-addition product (now on two lines), and the drawing `eigenvalues-directions.svg` in eigenvalues.

## approximations
Read to the end: 13 pages, 3 figures, 8 problems.
Changed:
- Gravity table, 10 km row: "0.99687 | 0.99686 | −0.001%" → "0.996868 | 0.996861 | −0.0007%". The paragraph under the table says "the line is off in the sixth digit", and the two rounded numbers showed a difference in the fifth. (Exact: 0.9968682 and 0.9968608, −0.00074%.)
- Worked example: "we'd have needed eight-digit arithmetic to find the same 1.23 s" → "seven-digit". 5,544.855 and 5,546.084 are seven digits each, and working the whole formula in seven digits gives 1.228. (The editor and the finishing pass had both noted that seven is right and left it as harmless; in a lesson about counting digits it isn't.)
- `period-change`, last line: "between 1.2 and 1.3 s for every kilometer, anywhere in low Earth orbit" → "between 1.2 and 1.4 s". It's 1.21 s at 160 km, 1.30 at 1,200 km and 1.37 at 2,000 km.
- Rule box: "Orbital period goes as $a^{3/2}$" → "$r^{3/2}$". In this lesson $a$ is the operating point until the worked example names an orbit's radius $a$; the sentence before uses $r$ for the same distance.
- Last think block: "which is low by 0.30%" → "0.3%". The two ratios printed there give 0.31%, the exact ones 0.302%.
Left: nothing.

## complex-numbers
Read to the end: 12 pages, 3 figures, 8 problems.
Changed (two of them things only the finished page shows):
- "The left side is …" (angle addition): the one-line product was 735 px wide in a 704 px column, so its end, "+ cos α sin β)", was cut off on a desktop screen. Now on two lines (`aligned`).
- Think block on $e^{j\theta}$: two lines of running text held built-up fractions, and the "4!" of one was printed on top of the "θ³" of the next. Now "$1 - \theta^2/2! + \theta^4/4! - \cdots$" and "$j\,(\theta - \theta^3/3! + \theta^5/5! - \cdots)$", as the paragraph below already writes them.
- "when the panel is farthest out it's being pulled back hardest": no panel had been mentioned (it comes later, in a practice problem). Now "when a vibrating panel is farthest out".
- "An oscillation is a rotation repeated over and over": a mass on a spring doesn't rotate, and the lesson's own point is that the sinusoid is the arrow's shadow. Now "An oscillation is the shadow of a steady rotation, as a figure in the next section shows".
- Box "Use atan2, not atan": it said why arctan fails and never said what atan2 is (first use in the course). Added to the sentence about the quadrant: "and $\operatorname{atan2}(b, a)$, which takes the two numbers separately, does that for you".
- "the arrow to the far tip turns with them without changing shape" → "length".
- The text defines the phasor as the factor that doesn't change with time; the figure's title, the objective and the recap speak of a spinning or rotating phasor. One clause at the definition now joins them: "(The two together, the arrow that spins in the figure, make a *rotating* phasor.)"
Left: nothing.

## linear-algebra
Read to the end: 12 pages, 3 figures, 8 problems. Text, derivations, both drawings and the figure's presets (Flip, Squash) agree.
Changed:
- "A nearly singular matrix is nearly as bad" (box title, and the box's last word): *singular* was never explained. The paragraph before the box now says "$\det A = 0$, and there's no inverse. (Such a matrix is called *singular*.)".
- `thruster-allocation`, solution: matrix and determinant stood on one line, 730 px wide in a 647 px card, so the value of the determinant was cut off. Now two displays.
- `product-entry`, solution: "column 2 of $B$, which is $(5, 1)^T$" → "$(5, 1)$". The transpose comes a section later, and the lesson writes every other column plainly.
- Worked example "Allocating two thrusters", end: "outside the wedge between them, one of the answers would have come out negative" → "at least one of the answers". For a request in the opposite wedge both come out negative.
- "Press **Flip** in the figure" → "in the grid figure". The nearest figure above it is the parallelogram drawing, which has no buttons.
Left: nothing.

## eigenvalues
Read to the end: 12 pages, 3 figures, 8 problems (`principal-moment` has its `kg·m²` now, as the last pass asked).
Changed:
- "stiffness matrices, whose eigenvectors are a structure's mode shapes" → "… when its masses are all equal". In general the mode shapes come from stiffness and mass together ($K\boldsymbol\phi = \omega^2M\boldsymbol\phi$), not from the stiffness matrix alone.
- "The drawing shows one. The symmetric matrix …": one what? The sentence before ends on "which arrow along it we pick", and the drawing shows two eigenvectors. Now "The drawing shows an example."
- `eigenvalues-directions.svg`: the gray eigenvector line ran through the first letter of the label "Av₂ = v₂". Label moved 11 units right and 4 up; it is clear of the line and of the ellipse.
Left: nothing.

## first-order-odes
Read to the end: 14 pages, 3 figures, 8 problems.
Changed:
- Think block after the draining tank (**wrong physics**): "A pressurized propellant tank vents gas through a small orifice. For small pressure differences the flow is roughly proportional to the pressure excess $p - p_a$". Through an orifice it goes as $\sqrt{p - p_a}$, which the fluids lesson derived, and which the draining tank three lines higher had just used to show that such a tank empties in a finite time, not exponentially. The question, the answer and the point stay; the leak is now one for which they are true: "leaks gas through a fine crack in a seal. In a passage that narrow the flow is slow and viscous, and it's roughly proportional to the pressure excess". "Orifice" → "crack" twice in the answer. Last paragraph, was "This only holds for small departures from ambient pressure. When the tank pressure is high enough, the flow through the orifice chokes, and then it isn't proportional to $p - p_a$ at all": now "This only holds for a fine leak and a small excess. Through an open hole the gas would leave as the water did, at a rate that goes as $\sqrt{p - p_a}$, and the excess would be gone in a finite time."
- `actuator-step`, solution: "$t$ is exactly 1 time constants" (the variant on the page) → "$t/\tau$ is exactly 1".
Left: nothing.

## second-order-odes
Read to the end: 12 pages, 3 figures, 8 problems.
Changed:
- "The slow root is the one with the minus sign, $-\omega_n(\zeta - \sqrt{\zeta^2 - 1})$": in the formula it refers to, $s = -\zeta\omega_n \pm \omega_n\sqrt{\zeta^2 - 1}$, the slow root is the one with the plus sign. Now "the one closer to zero", as the practice problem says it.
- "for $\zeta > 1$ they split apart along it. They don't wander off, though": one of them does, to minus infinity as $\zeta$ grows. Now "They stay tied to each other, though", which is what the next sentence ($s_1s_2 = \omega_n^2$) shows.
- Key box: "Every second-order linear system can be put in this form" → "Every second-order linear system with a restoring force". An unstable one ($\ddot x - x = 0$, a rocket with its center of pressure ahead) has no real $\omega_n$.
- "a pair of first-order ones, $\dot{\mathbf x} = [\dots]\mathbf x$": the bold $\mathbf x$ was never said to be $(x, v)$. Now "a pair of first-order ones for $\mathbf x = (x, v)$,".
Left: nothing.

## forced-response
Read to the end: 13 pages, 3 figures, 7 problems.
Changed:
- Below the step-response table: "There's no oscillation left for the envelope to describe at critical damping, and the slow real root takes over". At $\zeta = 1$ the two roots are equal, so there is no slow one; what makes the settling 5.8 and not 4 is the second solution of the double root. Now "and the $te^{-\omega_nt}$ that comes with the double root takes longer to die away".
- Same paragraph: "the shortest 2% settling time … somewhere between about 0.7 and 0.9 … That's one reason for the usual design target of $\zeta \approx 0.7$". The table just above gives 6.0 at 0.7, *longer* than the 5.8 at 1.0, so it was no reason. Now "It's near $\zeta = 0.8$" (computed: 3.6 at 0.78) and "For a band of $\pm5\%$ the best is about 0.7 (computed: 2.9 at 0.695), which is one reason for the usual design target".
- "a specification of the two pins down both" (both what?) → "pins down both $\zeta$ and $\omega_n$".
- Worked example, thrust oscillation: "a force that's a fraction of a percent of the engine's thrust". The example never gives the engine's thrust. Now "of a large engine's thrust" (±2 kN is under 1% of anything above 200 kN).
- "Its magnitude is the **amplitude ratio**, how many times bigger …" → "the **amplitude ratio**, or **gain**, how many …". From the next page on the lesson says "gain" some fifteen times, and nothing before had said what it is.
- Before the pogo drawing: "the second one, the link between the motion of the structure and the pressure the pump sees". The second arrow of the drawing goes from the feed line to the engine. Now "the pressure oscillation that the line passes on to the pump", as the arrow is labeled.
Left: nothing. (The "F₀" of the force drawing printed as "Fo"; somebody corrected the subscripts of all the drawings while I was reading. I looked at the four of this batch again afterward: right.)

## state-space
Read to the end: 14 pages, 3 figures, 8 problems.
Changed:
- Saddle paragraph: "it's the portrait of every system that needs active control to stay put". The lesson's own test rocket needs active control and has no saddle (both eigenvalues zero, it drifts), and the table two paragraphs up has unstable spirals. Now "the portrait of anything that tips over unless it's actively held up", which is what the three examples that follow are.
- Trace: "$\lambda^2 - (p + s)\lambda + (ps - qr)$. The coefficient in the middle is the trace": it's minus the trace. Now "The $p + s$ in the middle is the trace".
- Caption of the mode-split drawing: "two times $\mathbf{v}_1$ plus minus one times $\mathbf{v}_2$" → "split along the two eigenvectors as $2\mathbf{v}_1 - \mathbf{v}_2$", the labels in the drawing.
- "[Numerical integration] takes the function "state in, rate of change out" and steps it forward": it steps the state, not the function. Now "steps the state forward".
- Recap: "Each derivative below the highest becomes a state, so an $n$-th order ODE becomes $n$ first-order equations" counts $n - 1$ states. Now "The variable and its derivatives below the highest become the states".
Left: nothing.

## glossary-math-1.yaml, glossary-math-2.yaml
All entries read, short and long, against the lessons.
Changed:
- `time-constant`: "the storage divided by the rate of leakage: $mc/hA$". The rate of leakage is $hA(T - T_a)$, not $hA$. Now the lesson's own words, "the size of the store divided by how easily it leaks".
- `damping-ratio`: "Together with $\omega_n$ it describes any second-order linear system" → "with a restoring force", as in the lesson.
- `jacobian`: the last formula used $\boldsymbol\delta$ and $\boldsymbol\mu$ and said what neither is. Added: "where $\boldsymbol\delta$ and $\boldsymbol\mu$ are the small changes of the state and the input from that point".
Left: nothing.

## Changes wanted in files that are not mine (figures' code; all cosmetic)
1. `src/widgets/math/state-phase-portrait.tsx`, line 48. The label "x(0) = (1.50, 0.00)" is printed over the top row of arrows, which run through it like a line through a word (desktop and phone).
   Old: `      for (let j = 0; j < ny; j++) {`
   New: the same line, and under it `        if (j === ny - 1 && i < 5) continue; // room for the x(0) label`
   (Row 8 is at y = 25.7 and the label at y = 24; the label covers the first four arrows on a desktop, the first five on a phone.)
2. `src/widgets/math/taylor-approximation.tsx`, lines 142–143. "Approximation" is read out in orange, the color of the exact curve; the approximation is drawn in blue.
   Old: `value={signed(exact, 4)} />` and `value={signed(approx, 4)} tone="accent" />`
   New: `value={signed(exact, 4)} tone="accent" />` and `value={signed(approx, 4)} />`
3. `src/widgets/math/ode-first-order-response.tsx`, line 67. At the opening settings the label "63% of the gap closed" lies across the curve. It can still be read. `Plot` always puts a marker's label above and to the right of the point, so I have no one-line change to offer; below and to the right would be clear of a rising curve.
4. `src/widgets/math/eigenvector-finder.tsx`: at the opening angle the label "Av" sits on the ellipse. It can still be read.

## For a decision
Nothing.

## Totals
- Read to the end: all 8 lessons (102 desktop pages, 24 figures, the phone pictures), 63 problems (one variant of each worked before its solution; three of each changed one), both glossaries. Not read: none.
- Fixed: 40 (approximations 5, complex-numbers 7, linear-algebra 5, eigenvalues 3, first-order-odes 2, second-order-odes 4, forced-response 6, state-space 5, glossaries 3).
- Problems changed: 4 (`period-change`, `product-entry`, `thruster-allocation`, `actuator-step`), wording and layout of the solution only. No id, answer, unit, level, tolerance, parameter or heading changed.
- `bun run check --lesson <id>` on each lesson after its last edit, and `bun run check --part math` at the end: 0 errors, 0 warnings. `arith.ts` on the changed problems: right. No displayed formula is wider than its column on a desktop screen any more.
