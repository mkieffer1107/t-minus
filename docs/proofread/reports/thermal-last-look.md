# Last look: thermal

Batch: heat-transfer-modes, thermal-circuits, radiation-space, radiators-heat-rejection, cryogenics, thermal-protection; `content/06-thermal/glossary-thermal.yaml`; the drawings these lessons show. Read as finished pages (desktop, then phone), then the Markdown, then one variant of every problem worked out before its solution. Written as I go; a lesson with no section here was not finished.

The batch is finished (21 December 2026, evening), except for the phone pages of thermal-protection, whose pictures didn't exist yet.

## heat-transfer-modes

Read to the end: 10 pages, 16 phone pages, all three figures, all seven problems. Every number recomputed.

- Still air's coefficient: "and a film of a few millimeters either way gives 5 to 10, which is what's measured for still air" → "and anything from 2.5 to 5 mm gives between 5 and 10, which is typical of what's measured for still air". Three millimeters "a few either way" includes zero, and the rule a page further on gives 5 to 25 for still air.
- Stefan's constant from Planck's law: "$\sigma = 2\pi^5 k_B^4/(15 h^3 c^2)$." → added ", where $h$ is Planck's constant for once and not our coefficient." The section before had just made $h$ the heat-transfer coefficient.
- Warning about Celsius in $T^4$: "wrong by a factor of $10^4$" → "wrong by a factor of about 15,000". (300/27)⁴ is 15,242.
- `radiation-vs-conduction`, prompt: "a ${{Lmm}}\,\text{mm}$ layer of foam" → "a layer of foam ${{Lmm}}\,\text{mm}$ thick". It could read "a 80 mm layer".
- The line for $h_{\text{rad}}$ near 300 K: spaces tightened, so that its last "K" is no longer cut off on a phone.

Left: "the surface of the Sun's photosphere" says surface twice, which isn't wrong; W/(m²K) and W/(m²·K) are both used.

## thermal-circuits

Read to the end: 12 pages, 18 phone pages, all three figures, all eight problems. The box on its cold plate and the chill-down (49 s, 150 s) worked again; all hold.

- "The resistance per unit area is $R'' = L/k$ …, in m²K/W" → "The resistance per unit area, as it's called, is … It's the resistance of one square meter, in m²K/W, and a layer of area $A$ has $R''/A$." The name says per area, the unit says times area, and the worked example then divides by the area without a word.
- Drawing of the wall, its description, and the figure's labels: 278 K, 187 K and 22 K → 277.5 K, 187.5 K and 22.5 K. The rounded ones didn't add up: 187 + 22 is 209 across 210 K, and 278 − 90 is 188.
- Think block: "$0.025\,\text{m}/0.03$" → "$0.025/0.03$"; a unit on one of the two numbers only.
- `layered-wall-flux`, solution: "Nearly all of the resistance is the foam" → "Most of the resistance is the foam". With 10 mm of foam and $h = 5$ it's 62%.
- Three displayed lines (the three resistances, the parallel sum, the exponential): spaces tightened, so that they fit a phone.

Left: the box example takes the heat straight through the 3 mm base and ignores its spreading sideways (a few kelvin). `parallel-paths` speaks of "the blanket" a few lessons before multilayer insulation is taught; the prompt can be followed without it.

## radiation-space

Read to the end: 11 pages, 15 phone pages, all three figures, all seven problems. Both temperature tables, the coatings, the Earth's 255 K and Wien's constant recomputed; all hold.

- Earth's infrared: "warms any spacecraft below it" → "warms any spacecraft from below". The spacecraft is above.
- Table of coatings: the ≈ in front of every number is gone (the sentence under the table already says the values are typical and rounded). On a phone each ≈ stood on a line of its own above its number.
- The Stefan–Boltzmann line: one space tightened, so that it fits a phone.

Left: "It's the coldest surface available" for the optical solar reflector. Silvered Teflon gets about as cold; roughly true.

## radiators-heat-rejection

Read to the end: 10 pages, 16 phone pages, all three figures, all eight problems. The table, the heat pump's 14%, the 1.3% per kelvin, the megawatt panel and array recomputed; all hold.

- Key box: "Here $A$ is the planform area of the panel, the surface that does the work of a radiator" → "Here $A$ is the area of the panel itself, its length times its width; if a second face radiates too, $n$ takes care of it". "Planform" is explained nowhere in the course before this, and "the surface that does the work" would be both faces.
- Rule: "A hot sink (sunlit, or looking at the Earth) subtracts directly from $T^4 - T_{\text{sink}}^4$" → "A panel that's sunlit or looks at the Earth has a warm sink, and that subtracts directly from its $T^4$". The difference already has the sink taken off, and it's the panel that is sunlit.
- Same rule: "**about** 0.8 kW per m² **of panel**" was bold around the number and not on it. Bold removed.
- Heat pipe: "The vapor at both ends is at nearly the same saturation temperature" → "The vapor is at nearly the same pressure all along the pipe, so it condenses at nearly the temperature it boiled at". The term hadn't been met, and this says why.
- List of resistances: "the film coefficient where the fluid meets its tube, the fin resistance of the panel itself" → "the film where the fluid meets its tube, and the thin panel itself, along which the heat has to spread to the parts far from any pipe". "Fin resistance" was unexplained.
- "we'll work through that in the systems lesson" → "in [Data Centers in Orbit]"; there is a whole Systems part.
- "1 MW" broke over two lines on the desktop page and "0.06 m²" on the phone (plain text) → set as formulas.
- `radiator-area`, solution: the flux line was twice as wide as a phone, its result out of sight → on three lines. The quick checks of three other lessons had the same (`conduction-wall`, `sphere-equilibrium`, `wall-temperature`) and got the same.

Left: "face(s)" in the prompts of `radiator-area`. "The figure shows one cut open" for a drawing; it's the next thing on the page.

## cryogenics

Read to the end: 10 pages, 15 phone pages, both drawings, all eight problems. The boil-off of one watt, the foam wall, the gap formula and its series, the 20-shield blanket, the chill-down, the eighth for hydrogen and the cryocooler's 2.3 W and 14 W recomputed; all hold.

- Drawing of the tank: the label "down the supports" stood beside an arrow pointing up → "along the supports", in the drawing, its title, its description, the caption and the sentence before it ("conduction down the struts").
- Table of propellants: on a phone the latent heat was out of sight, and the question under it begins "Going by the last column" → shorter headers ("Boils at", with K in the cells; "Density"), and the sentence before it now says "each at its boiling point at 1 atm".
- Sum of the reflections: on a phone the result $1/(2-\varepsilon)$ was out of sight, and the next sentence explains "the last step" → on two lines.
- Foam wall: $k\,\Delta T/L$ removed from the displayed line (it stands in the sentence before), so that the line fits a phone.
- Chill-down: "… ≈ 2.7 kg of LOX per meter" ran off a phone → "so the oxygen boiled by each meter of line is … ≈ 2.7 kg".

Left: "which is what Radiative Balance in Space taught us to assume" (one number for emitting and absorbing) holds in the infrared only, which is all this section uses. The solutions of `mli-flux`, `subcool-gain`, `fraction-per-day` and `zbo-power` are wider than a phone and scroll; the answer is printed above them.

## thermal-protection

Read to the end: 10 pages, both drawings, all eight problems worked out. The table of wall temperatures, the 310 kW/m² of the reentry lesson, the ablator example (8 kg/m², 30 mm) and the tile's 2 cm in 1,000 s recomputed; all hold.

- "Above those temperatures there's no material that can sit in equilibrium and just glow" → "no material in regular use can …". "beyond what any material can stand without melting or burning" → "beyond what even carbon-carbon can stand". Recap: "more than any non-ablating material tolerates" → "… in regular use tolerates". A zirconium diboride wedge has reached 2,450 °C in a supersonic arc jet (iris.cnr.it/handle/20.500.14243/17751), and zirconia, an oxide already, melts only near 3,000 K, so "no material" and "any material" weren't true.
- "A capsule can afford to be consumed, because it's small and it flies once. A winged orbiter that's meant to fly again needs a surface that doesn't erode." → "A capsule can afford a shield that's consumed, because the shield is small and can be replaced after each flight. A winged orbiter has its whole airframe to cover and is meant to fly again and again, so it needs a surface that doesn't erode." Dragon, named a paragraph earlier, flies again and again (one capsule has made six trips), and on the crew flights NASA has reported on, the shield's ablator was new each time.
- `tps-self`, solution and first rubric line: "and it flies once" → "and its shield has to work only once". Same reason.
- "The $q$ is the net flux into the wall" → "The $q$ stands for everything the hot gas delivers to the wall". In equilibrium the net flux into the wall is zero, and the first lesson of the part uses "net" for in minus out. "Net" is gone from the prompts of `wall-temperature` and `flux-for-limit` too; no number changes.
- The fourth root "hurts because the temperatures are high to begin with" → "hurts because even the smallest flux in the table already means 1,200 K". The old wording didn't say what that had to do with the root.
- Ablators protect "in several ways at once, and they happen in order as the heat works its way in" → "in several ways, one leading to the next". At once and in order can't both be right.
- `ablator-mass`, solution: "A short intense pulse and a long gentle one with the same peak" → "A short pulse and a long one with the same peak". With the same peak neither is the gentler.
- `flux-scaling`: "A tile surface is at" → "The surface of a heat shield is at", and "take a tile past its limit" → "take a material past its limit". The numbers go up to 1,600 K, and the lesson gives tiles 1,500 K.
- Dragon's shield "uses a version of PICA (…), in a variant called PICA-X that SpaceX makes" → "is made of PICA-X, SpaceX's own version of PICA (…)". Said twice.
- Insulation: "So the thickness of the insulation goes with how long the heating lasts, and a long, gentle entry" → "So a long, gentle entry". The two sentences before had said it.
- Heat soak: "doesn't stop moving because the flux has dropped" → "doesn't stop moving just because the flux has dropped". It could be read the other way.
- Starship: "a much higher back-face temperature than the Shuttle's aluminum" → "a much higher temperature behind the tiles than the Shuttle's aluminum did". The term wasn't explained.
- The sentence on $\dot q$ and $q$: "because there $q$ was the dynamic pressure" → "because in that part $q$ is the dynamic pressure". The reentry lesson itself never writes $q$; the lessons before it do.
- Rule box: "As a rule of thumb, the peak flux selects …" → "The peak flux selects …". The box is already labeled "Rule of thumb".

Left: the summary promises "how each is sized", and the lesson sizes ablators and tiles but not hot structures (frontmatter isn't mine to change). "Heat soak" is used once for any heat conducted inward and later for what flows in after the peak; the second is the glossary's. The ablator drawing names the boundary layer without drawing its edge.

Phone: the phone pictures of this lesson didn't exist yet when I finished, so its phone pages are **not read**. I took the two drawings at phone width myself: they scroll sideways and their labels are readable. When the pictures are there, look at the comparison table near the end (four columns of words).

## glossary-thermal

All 40 entries read against the six lessons. Every number and symbol agrees with them, and the part passes `bun run check --part thermal` with 0 errors and 0 warnings.

- `ablation`: "The loss is roughly $Q''/H_{\text{eff}}$ per unit area." → "The mass lost per unit area is roughly $Q''/H_{\text{eff}}$, the total heat load over the material's effective heat of ablation." Neither symbol is explained in any other entry.
- `optical-solar-reflector`: "A thin glass mirror over a reflective metal layer" → "A thin sheet of glass with a metal film on its back". The metal is the mirror.
- `subcooled-propellant`: Falcon 9's oxygen "is held near 66 K" → "is chilled to about 66 K". The lesson says it warms all through the countdown.
- `conduction`: "by molecular collisions (and, in a metal, by its free electrons)" → "as atoms and molecules jostle their neighbors (and, in a metal, mostly by its free electrons)". The atoms of a solid vibrate in place, and the lesson says "jostle" too.
- `heat-transfer-coefficient`: "The constant $h$" → "The coefficient $h$". The lesson takes care to say that it isn't a constant of anything.
- `lumped-capacitance-model`: "Treating a body as a single uniform temperature $T(t)$ that exchanges heat" → "Treating a body as being at a single uniform temperature $T(t)$ while it exchanges heat". It's the body that exchanges heat.
- `contact-resistance`: "It is typically" → "Quoted per unit area, it is typically". The unit is m²K/W, while thermal resistance is in K/W.
- `boil-off`: the formula now has its words, "the heat leak divided by the latent heat". $h_{fg}$ is an engineer's symbol, and Orbital Refilling sends readers here.
- `equilibrium-temperature`, long entry: says what $S$, $\alpha$, $\varepsilon$ and the two areas are.
- `propellant-settling`: "a small acceleration, such as a short thruster firing" → "such as that of a short thruster firing".
