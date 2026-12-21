# Last look: thermal

Batch: heat-transfer-modes, thermal-circuits, radiation-space, radiators-heat-rejection, cryogenics, thermal-protection; `content/06-thermal/glossary-thermal.yaml`; the drawings these lessons show. Read as finished pages (desktop, then phone), then the Markdown, then one variant of every problem worked out before its solution. Written as I go; a lesson with no section here was not finished.

## Where I stopped

Paused on 21 December 2026 at 18:09, on request.

- **Read to the end** (pages, phone pages, figures, all problems worked): heat-transfer-modes, thermal-circuits, radiation-space, radiators-heat-rejection, cryogenics.
- **Not read:** thermal-protection, from its first line on. The one edit in it is the layout of a formula in the solution of `wall-temperature` (see under radiators-heat-rejection). `content/06-thermal/glossary-thermal.yaml`: no entry read.
- **Next:** `content/06-thermal/06-thermal-protection.md`, line 1, with the ten pages in `<scratch>/pages/thermal-protection/`, then the seventeen phone pages in `<scratch>/pages-phone/thermal-protection/`, then its problems. (Those folders are temporary; if they're gone, the pictures have to be taken again.) Two things to look at there: the sentence that ties this part's $q$ to Flight's $\dot q$, and the solutions of `flux-for-limit` and `heat-soak-depth`, whose results run off a phone. Then the glossary from line 1, and `bun run check --part thermal`.
- Nothing is half made: all six lessons pass `bun run check --lesson <id>` with 0 errors and 0 warnings.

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
