# Last look: batch flight-1

## Where I stopped (21 December 2026, 18:09)

- Read to the end, desktop and phone pages, source, figures and problems: atmosphere, aero-forces, max-q, supersonic-shocks, rocket-stability. `glossary-flight-2.yaml` is read in full too. Nothing in the batch is unread.
- Every file I touched is whole. `bun run check --lesson` on all five and `bun run check --part flight`: 0 errors, 0 warnings, run after the last edit.
- Not seen: the pages as they look after my edits. I rendered the changed drawings and measured the changed formulas by themselves. There are no pictures of the glossary page, so its entries were read in the source only.
- I was going through the worked solutions of the problems on a phone, where the column is 301 px. One variant of each problem, measured: 23 of 41 display formulas are still wider than that (rocket-stability 6 of 8, atmosphere 5 of 10, aero-forces 6 of 9, max-q 4 of 5, supersonic-shocks 2 of 9). In rocket-stability I looked at all of them and broke the two in `gimbal-angle` (below); of the other six, `cp-weighted` still shows "= 42" for 42.14 cm and `divergence-time` loses the square on the diameter, and the rest are plainly cut.
- Next would have been the other four lessons, looking for a cut that gives a wrong number. Start at `content/04-flight/01-atmosphere.md` line 170 (`ambient-pressure-time`), then `scale-height-worlds`, `fraction-below`, `density-two-step`, `coast-to-altitude`; aero-forces: `dynamic-pressure`, `drag-force`, `terminal-velocity`, `drag-deceleration`, `subsonic-altitude`; max-q: `toy-peak-q`, `accel-at-maxq`, `gust-load`, `design-limit`; supersonic-shocks: `oblique-pressure`, `newtonian-nose`. The cure is `aligned` over two lines, as in `gimbal-angle`. If the decision at the end of this report is to shrink wide formulas or fade their edge, none of this is needed.

Read as finished pages (desktop, then phone), then the Markdown, then one variant of every problem worked by hand. Line numbers are those of the file after the edits.

## atmosphere

Read: all pages, the drawings, the figure, 8 problems.

Changed:

- "Where space begins", three altitudes named in a row (84, 100 and 80 km) and then "Neither number is wrong, because neither marks a physical edge." Now "None of these numbers is wrong, because none of them marks a physical edge."
- Same section, and the alt text and `<title>` of `figures/atmosphere-to-scale.svg`: the air was "a hairline". On the page it is a band about ten pixels thick with a fill and two edges, and the caption calls it a band. Now "a thin band".
- Key box "The barometric formula": on a phone the row of three formulas was cut exactly after the second comma, so H = RT/g was hidden and nothing showed it. H H now stands on a second line (`gathered`); checked at 318 px.
- Two more formulas that a phone cut into something false: the one with dy/dt read "y = y₀" (its `\qquad` is now `\quad`), and the half-mass formula in the think block now stands on two lines.

Left: nothing.

## aero-forces

Read: all pages, the drawings, the figure, 8 problems.

Changed:

- "Dynamic pressure": "the meaning comes from the Bernoulli's equation" (the glossary link prints "Bernoulli's equation"). Now without "the".
- "There's one more convention before we give this a name. The scale is always written with a factor of one half" : no first convention had been mentioned and "the scale" had not been used. Now "There's one convention to deal with before we give this a name. The ρv² is always written with a factor of one half in front."
- Table: "Category-5 hurricane" is now "Category 5 hurricane", as the National Hurricane Center writes it.
- "What the coefficients conceal": the text says to divide the viscosity and the speed of sound by a combination of ρ, v and ℓ, which gives μ/ρvℓ and a/v, and then shows the reciprocals. Added "and the custom is to write both of them upside down".
- The figure's introduction: "the booster it opens with (β = 2,700) is" left a lone "(" at the end of a line on a phone. Now "the booster it opens with, at β = 2,700, is".
- Recap: "so a falling body decelerates all the way down" is not what the figure shows (the body speeds up from 60 km to 27 km first). Now "so once drag takes hold a falling body decelerates all the way down", as in the section.
- Two results that a phone cut into a wrong number now stand on a second line: D read "168,00" (168,000 N) and the terminal speed read "≈ 20" (207 m/s).

Left: nothing.

## max-q

Read: all pages, the drawing, the figure (its model recomputed), 7 problems.

Changed:

- "Neither assumption is right for a real launcher, and we'll put that straight in the next section": the next section drops the constant acceleration and keeps the exponential air. Now "and in the next section we'll drop the first one."
- "Let's differentiate with respect to time this time, because time is what we know things about": now "This time let's differentiate with respect to t, because time is what we know things about".
- "C_Nα and A belong to the shape, fixed when the vehicle was built" contradicted the lesson before, where a coefficient depends on Mach number. Added "(though C_Nα, like any coefficient, shifts somewhat with Mach number)", and "What changes most during the flight".
- "The ascent we build in the next lessons" linked to ascent-trajectories, three lessons on, a page before "the next lesson" linked to supersonic-shocks. Now "later in this part".
- "in the transonic flow range" (the glossary term's name is "transonic flow"): now "in the transonic range".
- Problem `loadrelief-self`, solution: "The other two measures go after α" has nothing to refer to under the second prompt, which asks only about throttling. Now "Two other measures go after α."
- The dq/dh formula ended in "⟹ h = H", which a phone hid. The sentence after it now says "where the bracket does, at h = H". The formula for a = v²/2H now ends at 12.4 m/s², and "or about 1.3 g₀" is in the text.
- Key box: on a phone only two of the four results showed. The four now stand in two rows; checked at 318 px and at page width.

Checked and left: 80% throttle in the figure takes 29.6% off the peak ("roughly a third"); Mach 1.56 at 460 m/s and "about Mach 1.5" in the recap.

## supersonic-shocks

Read: all pages, the three drawings, both derivations line by line, 8 problems.

Changed, drawings:

- `supersonic-shocks-two-noses.svg`, blunt nose: the bow shock almost touched the capsule's shoulders (a gap of 6 units there, 34 on the axis). That can't be: all the air the shock has slowed has to get out past the shoulder, and a mass balance needs a gap there about as wide as on the axis or wider. It also contradicted the text, where the shock "stands off". Redrawn with the same stand-off on the axis and a flatter curve (about 31 at the shoulder).
- Same drawing, pointed nose: the waves of the expansion fan stood at 40°, 52° and 64° to the axis behind a shock drawn at 24°, though the lesson has just said that a shock is always steeper than a Mach wave. For that shock and cone (Taylor-Maccoll and Prandtl-Meyer, about Mach 2.8) the fan runs from 36° to 19°. Redrawn so.
- `supersonic-shocks-oblique.svg`: the shock ran through the β of the label "M₁ sin β". Label moved up. A dashed line drawn over the wedge's bottom edge made it look broken: removed. The M₂ arrow was not on the scale of the M₁ arrow (1.95 instead of 2.26): lengthened.

Changed, text:

- Opening: "they hear it some time after the stage has already gone by overhead". The stage comes down on its pad and goes over nobody. Recordings of these landings have the boom arriving just ahead of the noise of the landing burn. Now "by the time it reaches them the stage is already on the ground, or very nearly." Sources: https://physics.byu.edu/docs/publication/12033, https://physics.byu.edu/docs/thesis/1594, https://www.aip.org/scilights/grid-fins-and-landing-gear-responsible-for-falcon-9-boosters-unique-sonic-boom
- Key box: on a phone the pressure ratio read "p₂/p₁ = 1 +". The four relations now stand one under another.
- Falcon 9 example: "A bow shock stands ahead of a blunt part of the nose, and its strongest part, straight ahead of the nose" used a term that is explained two sections later, and "part" for two things. Now "The tip of the nose is rounded, so a curved shock stands a little way ahead of it, and straight ahead of the tip that shock is square to the flow: a normal shock."
- "Through transonic flow speeds, 0.8 to 1.2" is now "Through transonic speeds, Mach 0.8 to 1.2".
- Wave drag: "The work the vehicle does against it ends up as the entropy produced in the shocks" (work is not entropy) and "it's only large in the range of speeds where the shocks are strong" (shocks get stronger with Mach number, while the lesson says the coefficient falls past Mach 1.2). Now "goes into heating the air in the shocks, and the entropy produced there is the loss of stagnation pressure we saw in the table. It has nothing to do with viscosity, and at speeds too low for shocks there isn't any." Also "the front faces, which the shocks have compressed" is now "where the shocks have compressed the air".
- Newtonian pressure: p∞ was not explained, and it is used in no other lesson. Added "Here p∞ is the pressure of the undisturbed air."
- Recap: "Shocks must compress, because entropy rises across them" had the reason backward. Now "Shocks always compress, because the entropy can't go down across them. The entropy they add shows up as a loss of stagnation pressure."
- Recap: "blunt for entry" is now "blunt for reentry", the word used in the rest of the lesson.

Left: nothing.
- Two formulas (p₂/p₁ in the Falcon 9 example, and p − p∞) now stand on two lines, so that a phone doesn't hide the result.

## rocket-stability

Read: all pages, the drawing, the figure (its model recomputed), 7 problems.

Changed:

- Drawing, its `<title>` and the alt text: the unstable case was labelled "overturning". The section heading, the bold term just above and the interactive figure all say "diverging". Now "diverging".
- "How stiff the spring is depends on three things: the dynamic pressure, the size of the vehicle, and the distance...": the formula just above has four factors. Now "depends on the dynamic pressure, the size and shape of the vehicle, and the distance between the CP and the CG."
- Bench example: "45 cm behind the nose, so the nose has hardly pulled it forward at all." The CP is 52 cm from the tip; 45 cm is from the point where the nose pushes, and the nose moves the CP by 10 cm. Now "10 cm ahead of where the fins push and 45 cm behind where the nose does, so the nose has pulled it forward only a little."
- "gets most of its sideways force from the nose region and the body": the lesson has just said that a plain body tube contributes nothing. Now "from the nose region".
- "I'd ask two things of it" is now "two things about it".
- "their margin only exists once the vehicle is moving": the margin is a distance and is there at rest. Now "only counts once the vehicle is moving".
- k formula: a phone cut it at "× 15" and hid the result. Now on three lines.
- Problem `gimbal-angle`, solution: on a phone the result read "≈ 0.07" where the value is 0.0728°, and the moment was hidden. Both formulas now stand on several lines.
- Problem `cp-weighted`, solution: "the CP ends up close to them" is not so when the fins have a slope of 4 or 5 (18 cm away). Now "nearer to them than to the nose".
- Problem `fins-self`, prompt: "a Falcon 9 has none" (the lesson describes its grid fins). Now "A model rocket has large fins at its tail; a Falcon 9 has none there."

Left: "overturning moment" in the text at two places, as plain English. The N formula (line 257) is wider than a phone, but what shows is right.

## glossary-flight-2.yaml

Read all 37 entries. Wrong, now right:

- `angle-of-attack`: "between the axis and the velocity of the air relative to it" gives 180° at zero angle of attack. Now "its velocity relative to the air", as in reference-frames.
- `gravity-turn`: "The rate at which the path bends is inversely proportional to the speed" contradicts the formula beside it (at orbital speed the rate is zero). Now "The faster the vehicle goes, the more slowly its path bends."
- `stagnation-point-heating`: k was labelled "(SI: W/m²)", which is the unit of the heat flux, not of k. Now worded as in the reentry lesson.
- `wave-drag`: "paid for by the entropy they generate" (work is not entropy), and "It ... peaks near Mach 1 to 1.2" is true of the coefficient, not of the drag. Both reworded as in the lesson.
- `normal-shock`: the limit of 6 on the density ratio holds for a perfect gas; hot air at entry speeds goes past it. Now "For air, treated as a perfect gas". Its three relations stood in one row, 627 px wide; now one under another, as in the lesson.
- `load-relief` and `max-q`: they called wind-biased steering load relief. The lesson, gnc-architecture and vehicle-loads use the term only for steering into the wind in flight.

Could not be followed by a reader from another lesson, now can: M_n,2 in `oblique-shock`; the symbols in `peak-deceleration`, `heat-load`, `gravity-turn` and `frame-transformation`; "calibers" in `static-margin`; "CFD" in `center-of-pressure`; "strapdown" in `body-frame`.

## Changes needed in files that are not mine

1. `content/04-flight/glossary-flight.yaml` (flight-2), entry `drag-coefficient`, line 137. The bare link prints "through the transonic flow range".
   - Old: `rises steeply through the [[transonic]] range`
   - New: `rises steeply through the [[transonic|transonic]] range`

(Three others I had noted, in fluids, `prose.css` and `Plot.tsx`, are already fixed.)

## Needs a decision

Wide formulas on a phone are cut with nothing to show that more follows. In the reading of the whole course I measured 674 of 2,422 display formulas wider than their place (43 of them in key boxes). I broke only those of this batch where the cut gave a false number or hid a key result. A general cure: shrink a wide formula to fit, down to about 75% (378 of the 674 would then fit), and give the rest the fade that glossary formulas already have (`.term-formula[data-more]` in `prose.css`, logic in `Tex.tsx`).
