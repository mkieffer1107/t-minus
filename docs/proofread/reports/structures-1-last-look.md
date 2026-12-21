# Last look: structures-1

Read as finished pages (desktop, every page; phone, quickly), then every problem from `sample --n 1`, worked before its solution was read.

## stress-strain
Read: all 11 pages, 3 figures, 6 problems, phone pages.

Changed:
- "The stiffnesses differ by less than a factor of four, and we'll see that the strengths of these same materials differ by more" → "… the stresses at which these same materials stop springing back differ by more". The table two pages on gives two strengths. The yield strengths do differ by more (210 to 965, a factor of 4.6), but the ultimate strengths, the only column in which all five materials have a number, differ by 2.3, which is less than the stiffnesses do.
- "stiffness (how much strain it shows for each unit of stress)" → "how little strain". As written it defined the opposite of stiffness.
- "Read them as the right order of magnitude and not as a law" → "Read them as about right and not as a law". The numbers are 1.25 and 1.4; an order of magnitude is a factor of ten.
- "a large part of the stage's reserve" → "a large part of what the stage has to spare". No reserve had been mentioned; the rocket-equation example it leans on says "with a little to spare".
- Table of the doubled dry mass: "≈ 6,470" and "≈ 5,920" → "6,470" and "5,920". On a phone the ≈ stood on a line of its own above the number; the other rounded column (6.66, 5.67) has none.
- `axial-stress`, solution: "by 1000" → "by 1,000" (missed by the comma sweep, see the end of this report).

Left: nothing.

## beams-bending
Read: all 13 pages, 3 figures, 8 problems, phone pages.

Changed:
- Opening: "several hundred times stiffer on edge" → "a few hundred times". The lesson's own ruler comes out at 280, "nearly three hundred".
- "and that's why a liquid-propellant vehicle is almost entirely thin tube" → "and that's one reason". The first reason is that it is tanks, which is the subject of the next lesson.
- `wind-base-stress`, solution: "Doubling the radius would divide this stress by four" → "Under the same load, doubling the radius …". In a wind the load itself grows with the width, as the worked example just above says ($w = q\,C_D\,D$), so for a real rocket the stress would only halve.
- `wind-base-stress`, solution: the moment is always a whole number of N·m, and was printed rounded to five figures after an equals sign ($0.75\times10^3\times35^2/2 = 459{,}380$; it is 459,375). Now printed exactly.
- `rect-stress` and `tip-deflection`, solutions: "= 2,126,300 mm⁴" → "≈ 2,126,300 mm⁴". The value is 2,126,250, and a seven-figure number after "=" looks exact.
- `tip-deflection`, solution: `\times1000` → `\times1{,}000`, twice.
- The definition of the second moment of area, $I \equiv \int y^2\,dA$, stood at the right end of a long line and was off the screen on a phone. It now has a line of its own ("where …"). In the key-idea box and in the tip-deflection line I took out a little space so that both fit a phone.
- "m⁴" in two sentences and "mm⁴" in two hints → $\text{m}^4$, $\text{mm}^4$. In the pictures the raised 4 sat lower than the raised 2 beside it. (The app now draws such figures itself, `raised.tsx`, so this is no longer needed anywhere else.)

Left: nothing.

## pressure-vessels
Read: all 11 pages, 3 figures, 7 problems, phone pages.

Changed:
- "turns into hundreds of megapascals in the metal" → "a hundred megapascals or more". With the lesson's own numbers (3.5 bar, r/t = 390) it is 137 MPa.
- "it sets the scale of the energy stored in what the tank holds" → "if the tank holds a gas, it sets the scale of the energy stored there". For a liquid, which is what most of this lesson's tanks hold, the stored energy is thousands of times smaller than pV.
- "This stress runs around the circumference", the first line after the drawing, → "The stress $\sigma_h$ runs …". The drawing and the last line of its caption are about the axial stress, so "this" pointed at the wrong one.
- Key idea "Thin-wall stresses": the sphere's formula stood at the right end of one long line. On a phone it was off the screen, and what was left looked complete. The cylinder and the sphere now have a line each.
- Key idea "Tank mass": the two values of $k$ were cut off on a phone in the same way. They are now in the sentence under the formula ("Here $k$ is 2 for a cylinder and 3/2 for a sphere").
- Table head "Wall mass as a fraction of propellant mass" → "Wall mass over propellant mass", which fits a phone.
- `pressure-fed-dv-loss`, solution: the wall masses were called $m_{t,3}$ (at 3 bar) and $m_{t,p}$, where p was not the pressure p of the line above. Now $m_{t,3}$ and, for example, $m_{t,15}$.
- "411,000/1020" → "411,000/1,020".

Left: nothing.

## buckling
Read: all 15 pages, 3 drawings, 7 problems, phone pages.

Changed:
- Thickness example: "that's the reason launch vehicles aren't built with smooth shells" → "don't rely on a smooth wall alone". Some are built with smooth shells, among them this lesson's own two examples: the Falcon 9's liquid-oxygen tank has a smooth wall (its kerosene tank has stringers and ring frames), and so do the Atlas and Centaur balloon tanks in the next section. What none of them does is carry its flight loads on a smooth wall with neither pressure nor stiffeners behind it. Sources: [AIAA vehicle guide](https://aiaa.org/vehicle-guide/vehicles/falcon/vehicle-design), [Wikipedia, Longeron](https://en.wikipedia.org/wiki/Longeron).
- "That comparison holds at room temperature only. The materials lesson shows what cryogenic temperatures and reentry heating do to it." → "That comparison is for buckling, at room temperature. The materials lesson shows what … do to the two metals." The comparison is $\rho/\sqrt E$, and the cold hardly changes a metal's stiffness; what the materials lesson shows is what temperature does to strength.
- The classical buckling stress was $\sigma_{cr}$ in its own formula and $\sigma_{cl}$ two paragraphs later, with "cl" never explained. Now $\sigma_{cl}$ in both ("the classical result is $\sigma_{cl} = …$"), and $\sigma_{cr}$ is kept for the value with the knockdown factor.
- "(the box below shows it)" and "it's in the box" → "the derivation". It is not a box on the page, and it is labeled "Derivation".
- "a wall thinner than a sheet of paper" → "no thicker than". Paper and the wall of a can are both about 0.1 mm, which is the figure the lesson before gives for the can.
- Tube example: the wall's area, 628 mm², stood to the right of the second moment of area and was off the screen on a phone, with nothing to show it was there. The two now have a line each.
- Key idea "Shell buckling estimate": the range of $\gamma$ was cut off on a phone. It is now in the sentence under the formula.
- Two long lines with an arrow in the middle ($EI\,y'' = -Py$; $n^2\pi^2$): a little less space, so that they fit a phone.
- `euler-load` and `buckle-or-crush`, solutions: "= 1,045,400 mm⁴" → "≈" (it is 1,045,365), and `1000` → `1,000`. "4.7/1830" → "4.7/1,830".
- `buckling-shell-strip.svg`: the label "r + w" stood well to the left of its line. Moved next to it. Rendered and looked at.

Left: "it does no better" (steel, per kilogram) is an understatement, since the next section finds it 1.8 times worse. Not wrong.

## materials
Read: all 11 pages, 3 figures, 7 problems, phone pages.

Changed:
- Recap: "At room temperature stainless steel is the heavier structural choice, but it's better on strength when cold, strength when hot, cost and weldability" → "On mass alone stainless steel is the heavier choice, but it gets stronger in the cold, stays useful in the heat, costs less and welds easily". In the cold it is not better per kilogram: the lesson's own chart gives 158 kN·m/kg for cold-rolled steel at −196 °C and 256 for aluminum–lithium.
- Recap: "while stainless steel and superalloys keep their strength" → "while stainless steel keeps a useful part of its strength and superalloys keep nearly all of theirs". On the chart cold-rolled steel falls from 965 to 550 MPa at 500 °C, and the text above it says "a useful fraction".
- `why-steel`, solution: "worth more than the last few percent of structural mass" → "worth the extra structural mass". The lesson has just found the steel skin 1.7 to 1.8 times as heavy, which is not a few percent.
- "The real ones depend on the temper, the product form, …" → "on how the metal was heat-treated and rolled, on whether it's sheet, plate or a forging, …". "Temper" and "product form" are trade words, and neither is explained anywhere in the course.
- `buckling-skin-mass`, solution: "as the think block in this lesson shows" → "as we found in the lesson". The page calls it "Stop and think"; "think block" is our name for it.
- `specific-strength`, solution: "= 203,700 J/kg" → "≈" (it is 203,704).
- Table head "Governing demand" → "Main demand". The last column ran off the edge of a phone by a few letters.
- Commas: "0.35 × 1830 × …" twice, and "× 1000" in `cryo-thickness` (twice) and `skin-mass-area`.

Left:
- "that wins back part of steel's mass penalty" (the cold). True, but how large a part depends on the steel. With the chart's numbers aluminum–lithium's lead over annealed 304L falls from 7.7 to 5.0, and over cold-rolled 301 only from 1.67 to 1.62.
- On a phone the last two columns of the first table, the two the text is about, are reached only by swiping. Six columns do not fit.

## glossary-struct-1.yaml
All 32 entries read.

Changed:
- `knockdown-factor`: "the empirical fraction (often 0.2–0.5) by which the classical buckling stress … is reduced" → "is multiplied". Reduced by 0.2 leaves 0.8, and the factor means the opposite.
- `shell-buckling`, short text: $\sigma_{cr}$ → $\sigma_{cl}$ for the classical value, as in its long text and now in the lesson.
- `ultimate-strength`: "the highest engineering stress" → "the highest stress … (load over original area)". The term is explained in the stress lesson, but not to someone who arrives from elsewhere.
- `youngs-modulus`: "depends on the lay-up" → "depends on how the fibers are laid".

Left: nothing.

## For files that are not mine
Nothing here was edited.

**Numbers the comma sweep missed.** The list of texts a reader sees in the sweep's script (`commas.py`, `VISIBLE`) has `prompt` but not `prompts`, so it passes over every problem that has more than one wording. I ran a copy with `prompts` added, without writing: 16 numbers in 7 lessons, all of them a radius given in a problem.

| File | Lines | Old | New |
|---|---|---|---|
| `content/10-orbits/06-orbital-maneuvers.md` | 395, 397 | `$R = 6378\,` | `$R = 6{,}378\,` |
| `content/10-orbits/07-oberth-plane-changes.md` | 326, 328 | `$R = 6378\,` | `$R = 6{,}378\,` |
| `content/10-orbits/08-launch-windows.md` | 184, 186 | `$R = 6378\,` | `$R = 6{,}378\,` |
| `content/10-orbits/11-orbit-zoo.md` | 155, 157 | `$R = 6378\,` | `$R = 6{,}378\,` |
| `content/10-orbits/12-interplanetary.md` | 252, 254 | `$R = 6378\,` | `$R = 6{,}378\,` |
| `content/10-orbits/16-lab-orbit-sandbox.md` | 74, 76, 151, 153 | `$R = 6371\,` | `$R = 6{,}371\,` |
| `content/14-capstone/05-mars-mission.md` | 99, 101 | `$R = 3390\,` | `$R = 3{,}390\,` |

It also cannot see a number straight after a letter (`\times1000`) or before a comma, and it takes 1100 for an alloy. Four of those are left:

| File | Line | Old | New |
|---|---|---|---|
| `content/05-structures/08-fatigue-fracture.md` | 255 | `({{r}}\times1000)` | `({{r}}\times1{,}000)` |
| `content/07-electronics/04-circuit-analysis.md` | 364 | `at 1100 Ω` | `at 1,100 Ω` |
| `content/07-electronics/14-digital-logic.md` | 200 | `are worth 4096, 256` | `are worth 4,096, 256` |
| `content/07-electronics/14-digital-logic.md` | 200 | `15\cdot4096` | `15\cdot4{,}096` |

The rest of what my scan found is years, names, bits, code and notes to authors, which stay as they are.

**An opening bracket left alone at the end of a line.** A full stop or comma after a formula stays with it, but the "(" before one does not, so now and then a line ends in "(" and the formula starts the next. Seen in the recap of pressure-vessels and in a hint of materials, on the desktop and on the phone. About 420 places in the lessons have `($`. One change in `src/app/content/Blocks.tsx`, `Inlines`, would settle all of them: when a text ends in "(" and a formula follows, put the two in one `<span style={{ whiteSpace: "nowrap" }}>`. Cosmetic, and I have not tried it.

## How the edits were checked
`bun run check` gives 0 errors and 0 warnings for each of the five lessons and for the part. `arith.ts` over all five lessons flags nothing but unit steps. No heading, id, answer, unit or level differs from the copy I took before starting. The edits have not been seen as finished pages: the pictures are older than they are, and I had no browser. The one changed drawing was rendered and looked at.
