# Last look: batch propulsion-3

## Where I stopped

Paused on 21 December 2026 at about 18:10, on request. All five lessons and `glossary.yaml` are read to the end; every file I touched is whole, and each lesson passed `bun run check --lesson <id>` with 0 errors and 0 warnings after its last edit.

- Read to the end: engine-cooling, solid-hybrid, electric-propulsion, throttling-gimbaling, design-an-engine, `glossary.yaml`.
- Not read: nothing. Desktop pages, phone pages, large figures, Markdown and one variant of every problem are done for all five.
- Next, for whoever picks this up: (1) the open point on the order of the design chain, `content/03-propulsion/16-design-an-engine.md` lines 41 and 57 with `content/03-propulsion/figures/design-an-engine-chain.svg` (section design-an-engine, "Left"); it needs a decision, not a repair; (2) the two changes to files that aren't mine, at the end of this report.
- The drawings I changed were looked at with `svg-shot.ts`, not on a rebuilt page: `engine-cooling-wall-profile`, `solid-hybrid-mass-balance`, `throttling-gimbaling-lever-arms`.

Files: `content/03-propulsion/12-engine-cooling.md`, `13-solid-hybrid.md`, `14-electric-propulsion.md`, `15-throttling-gimbaling.md`, `16-design-an-engine.md`, `glossary.yaml`, and the drawings those lessons show. Read as finished pages (desktop, then phone), every number worked out again, then one variant of every problem worked before its solution was read.
(Written as I go; a lesson has a section when it is finished and its check passes.)

## engine-cooling: read to the end

Changed:
- "Where the heat goes": "measurement and theory agree on roughly this" → "it goes roughly like this". Two paragraphs down the lesson says nobody derives the law from first principles, so theory can't have agreed.
- Worked example: "$k \approx 20$" → "$k \approx 20\,\text{W/(m·K)}$"; it was a bare number.
- Caption of the wall profile: "Nearly all of the fall from flame to coolant happens in the thin layer of gas" → "Most of the fall …". The drawing says 84%.
- Drawing `engine-cooling-wall-profile.svg`: the label "closeout" → "outer wall" (and the same in its title and in the lesson's alt text). The word is explained nowhere in the course; "double wall" is what the lesson calls the construction.
- "What makes a good coolant": "Hydrogen (≈ 14 kJ/(kg·K)) is" → "Hydrogen, at about 14 kJ/(kg·K), is": doubled parentheses, and on a phone the first one was left alone at the end of a line. In the same sentence "are easy to cool" → "are easier to cool": the RS-25's throat, at 200 bar, is one of the hardest there is.
- "the think block says that's enough only for modest fluxes" → "we've just seen that's enough only for modest fluxes". "Think block" is this guide's word; the page calls the box "Stop and think".
- `wall-temperature`, solution: the sum was written "$R'' = \dots$", a symbol this lesson never introduces (it comes from thermal-circuits, which isn't a prerequisite) → the lesson's own "$1/h_g + t/k + 1/h_c = \dots$".

Left: nothing.

## solid-hybrid: read to the end

Changed:
- "Grain geometry sets the thrust curve": "The distance burned is called the *web*, $w$, and the shape …" → "The thickness of propellant the flame has to get through is called the *web*, and the distance it has burned so far, the web burned, is $w$. The shape …". The web is the thickness (Nakka's design notes and the propellant papers use it so, with "web distance burned" for the other), the figure's axis already says "Web burned w", and two paragraphs later the lesson itself has the flame "get through the web".
- Same section: "burns outward from its core" → "burns outward from the hole down its middle, called the *core* or the *port*". The lesson uses both words from there on and had explained neither.
- Drawing `solid-hybrid-mass-balance.svg`: "port drawn wide for clarity" → "hole drawn wide for clarity" (it comes a section before the word "port"; the opening calls it "the hole"). The throat was drawn with a corner and a short flat step in it, narrowest a little to the right of where its label pointed: now a smooth throat, with the label's line on it.
- "raises the pressure by $1.1^{1.67} = 1.17$, which is 17%" → "multiplies the pressure by $1.1^{1.67} = 1.17$, a rise of 17%".
- `area-sensitivity`, solution: "cracks and debonds" → "cracks and debonds (places where the propellant has come away from the case)"; the word appears nowhere else in the course.
- Recap: "a small $n$ keeps errors in area from being amplified" → "… from being amplified much". The section shows that any $n$ above 0 amplifies them.

Left: nothing.

## electric-propulsion: read to the end

Changed:
- Example "Dawn's thruster", the reasons why the delivered $v_e$ is below the ion speed: removed ", and some of the ions are doubly charged". By the lesson's own $v = \sqrt{2qV/m}$ a doubly charged ion leaves $\sqrt2$ times faster, so it raises the average instead of lowering it. The other two reasons (neutral atoms, a spreading beam) are right and cover the loss.
- After the "power limit" think block: "the only way to more thrust at that $v_e$ would have been more panels" → "more power". Dawn's panels gave about 10 kW near the Earth; what held the engine to 90 mN there was the 2.3 kW it could take.
- Hall thruster paragraph: "Both gases are far cheaper than xenon, and what they cost is a lighter ion" → "… far cheaper than xenon. The price is a lighter ion, which comes out faster and so gives less thrust per kilowatt". The page before says a lighter ion is faster, which sounds like a gain; nothing said why it is a cost.
- Think block on the spiral: "Every meter per second of thrust we apply" → "Every meter per second of $\Delta v$ we apply" (thrust is in newtons).
- Think block on cold gas: "it doesn't leave combustion products on the optics" → "a residue". The comparison is with hydrazine, which the table and the glossary say decomposes and doesn't burn.

Left: nothing. The doubled word in the picture of the key idea ("thrust-to-power ratio ratio") is already gone from the Markdown.

## throttling-gimbaling: read to the end

Changed:
- Drawing `throttling-gimbaling-lever-arms.svg`. The caption says the two halves make "the same pitching torque", but they turned the rocket in opposite directions: on the left the tail is pushed to the right (counterclockwise), on the right the larger thrust was on the left engine (clockwise). The larger thrust is now on the right engine. The nozzles under "gimbal both engines" were drawn straight with the thrust arrows tilted; they're now tilted with their arrows, and the arrows' lines pass through the pivots. The two thrusts on the right are now 86 and 42 units long, the example's $1.35F$ and $0.65F$ on the scale of the left half's $F$ (they were 88 and 48).
- Its caption: "Gimbaling works through the length of the vehicle, $l$, and differential throttling only through the spacing of the engines, $y$" → "… through the long lever arm $l$, and differential throttling only through the short one, $y$". $y$ is 1 m from the centerline, so the engines' spacing is $2y$, and $l$ runs from the center of mass. For the same reason, `differential-equivalent`, last line of the solution: "The ratio $l/y$, the vehicle's length divided by the spacing of its engines, is why" → "The ratio $l/y$, one lever arm divided by the other, is why".
- "Restarting in flight": "vapor in a pump causes cavitation" → "a pump full of vapor stops pumping". Cavitation is the making of the vapor, as turbopumps-feed defines it, and the new words are that lesson's own.
- "How far down an engine goes": "The main answer is to stop the injector's holes being a fixed size" (which starts out as "stop the holes") → "The main answer is an injector whose holes aren't a fixed size".
- Think block on the injector: "It goes down, and by exactly the throttle setting" → "It goes down: it's multiplied by exactly the throttle setting". From 20% to 8% is a fall by 60%, at a throttle setting of 40%.
- Summary: "beyond what the ascent required; deep throttling, …" → a colon (the text is now in quotes, as YAML needs).

Left: "the length of the vehicle" and "the spacing of the engines" in the think block and the recap, where they stand without a symbol and only as long against short.

## design-an-engine: read to the end

Checked by running the workbook's own model (`src/widgets/propulsion/_propb-chem.ts`): the worked example, the model answer of `design-review`, "at 100 bar $\varepsilon$ of about 14 and about 319 s", the peaks in O/F, the 20 to 30 s gained by the vacuum nozzle, Raptor's 95%, and the tables of $C_{F,vac}$ and $p_e/p_c$ in the problems. All right except the first line below.

Changed:
- `design-review`, solution: "and the chamber still runs cooler and less oxidizing than it would on a stoichiometric mixture" → "and the chamber gas is still less oxidizing than it would be with a stoichiometric mixture". It isn't cooler: the lesson's own `cstar-from-gas` gives 3,678 K at O/F 3.6 and 3,675 K at 4.0.
- "The chain of relations": "so a chamber with a high $c^*$ holds its pressure on fewer kilograms a second. The gas gets into it in two places" → "The gas comes into the formula in two places". At first reading the gas was getting into the chamber.
- Caption of the chain: "Each box takes one of your choices and passes its results to the next" → "The first three boxes take your choices, and each passes its results to the next". Box 3 takes two and box 4 none.

Left, for a decision: the chain gives $C_F = C_{F,vac} - \varepsilon p_a/p_c$ in box 2, but $p_c$ is chosen in box 3 (in the drawing, and in the text, "Now we bring in the thrust $F$ and the chamber pressure $p_c$"). Nothing is wrong in the numbers. Moving the choice of $p_c$ to box 2 would put it right, but it also touches the drawing, its alt text, the "Box 3" paragraph and the think block that says "Look at box 3", so I didn't start it.

**Settled later the same day.** $p_c$ is now chosen in box 2, beside $\varepsilon$, and box 3 takes only the thrust, which is the requirement. The drawing, its caption and alt text, the paragraphs on boxes 2 and 3 and the first line of the question were changed to match. The worked example and the steps of the project already went in this order, and the arrow back from the check already pointed to box 2.

## glossary.yaml: read, nothing changed

The five entries are true, read on their own, and use the lessons' symbols. One figure is on the narrow side: propellant-mass-fraction says stages "typically" run from 0.88 to 0.95, and the course's own Falcon 9 second stage comes to 107.5/111.5 = 0.96. "Typically" covers it, so I left it.

## Changes wanted in files that aren't mine

- `content/03-propulsion/glossary-prop-3.yaml` (propulsion-2), entry `grain-geometry`, line 46: "distance burned (the *web*)" → "distance burned (the *web burned*)", to agree with solid-hybrid now.
- Optional: `content/09-control/08-lqr.md` line 156, "as the think block about doubling $Q$ and $R$ led us to expect" → "as the stop-and-think box about doubling $Q$ and $R$ led us to expect". "Think block" is the authoring guide's word; the page says "Stop and think".
