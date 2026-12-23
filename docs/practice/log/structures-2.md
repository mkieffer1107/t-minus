# structures-2: buckling, materials, vehicle-loads

All three pass `check` (0 errors, 0 warnings), `try.ts` with independent solutions in a spec, `voice-lint` (0 flags) and `spelling`. `arith.ts` is clean on every new problem. It lists one line in `loads-margin` as "scaled(1e-3)" (N/m = kN/m with the power of ten shown); that line was there before and is correct.

## buckling (38 → 105 min)

**Stops**
1. Solve $y'' + (P/EI)y = 0$ between two pins for the smallest load (was an ordinary think that asked four things at once; the $n = 1$ step moved into the answer).
2. The flagpole's buckling load, from the mirror picture.
3. The pressure with which a stretched ring pushes a bulge back, $Etw/r^2$.
4. The net compressive stress in a pressurized tank wall.

The ordinary think about stiffening used to ask for three ways right after a section on one of them (pressure). It now sets pressure aside and asks for the other two.

**Practice**
1. `finish-the-strut`: half done; the thinnest wall that satisfies buckling and yield. Each governs about half the variants.
2. `shorter-strut`: no method named; a strut buckles early in a test. How short must it be? (End conditions.)
3. `best-tube`: steps; column stress, the best radius for a fixed amount of metal, the load it carries, then a colleague's wider tube.
4. `what-the-test-says`: no method named; the knockdown factor a test tank really showed, with the gas and the measured wall to account for.
5. `stringers-or-skin`: engineering call; closer stringers or a thicker skin, signed answer.
6. `vented-in-the-wind`: needs beams-bending; the highest wind an open, empty rocket may stand in.
7. `four-proposals`: written; alloy, isogrid, pressure, common dome.

**Objectives**: the fourth ("Describe the ways a shell is stiffened…") is now a choice between them.

**Not done**: no stop for $t_b$. It's worked in the text, and the materials lesson asks for the same step a lesson later. The derivation of the 0.6 stays in its collapsed box, where a stop can't go.

Seven new problems, one more than the brief suggests, because every existing level 2 or 3 problem reran a worked example or a displayed formula.

## materials (36 → 85 min)

**Stops**
1. The least mass of a tie rod that mustn't stretch by more than δ. The lesson used to state that $E/\rho$ matters there without showing it.
2. The mass per area of a skin that just doesn't buckle, $\rho\sqrt{Nr/(kE)}$ (was an ordinary think).
3. Ordinary think: make the case for a steel Starship before the text does.

**Practice**
1. `finish-the-heat-shield`: half done; the tile thickness at which a steel ship and an aluminum one weigh the same.
2. `breakeven-steel` (existing).
3. `the-better-alloy`: engineering call, no method named; a supplier's "8% lighter" is true for a pressure-sized wall and false for a buckling-sized one. Signed answer, about 60/40.
4. `through-the-hole`: no method named; the lightest rod that meets a stretch limit, a strength limit and a diameter limit. Each of three metals wins about a third of the time.
5. `proof-test-in-the-shop`: no method named, needs pressure-vessels; would a room-temperature proof test yield a tank sized for its cold strength?
6. `rim-speed`: steps, needs circular-motion; $\sigma = \rho v^2$, a pump wheel, then the choice of a turbine metal at temperature.
7. `one-material-rocket`: written; "why not all carbon fiber?"

**Objectives**: the first now says "work out which property sets the mass of a part"; the third adds what the steel costs in mass. `exercises` added (there was none): stress-strain, pressure-vessels, buckling, circular-motion.

**Unsure of**
- `rim-speed` uses strengths at 300 and 550 °C typical of handbook curves (Ti-6Al-4V about 600–640 and 380–420 MPa, Inconel 718 about 1,000 MPa, Al–Li small). They're presented as sample tests, and agree with the lesson's text, but I didn't look them up.
- `finish-the-heat-shield` says Shuttle tiles were "mostly a few centimeters thick", and `proof-test-in-the-shop` that early Starship tanks were tested with liquid nitrogen. Both from memory.
- The lesson uses the buckling lesson throughout but lists only pressure-vessels in `prereqs`. I left that alone; you may want to add `buckling`.

## vehicle-loads (40 → 90 min)

**Stops**
1. The compressive force at a cut from $F$, $m$ and $m_{above}$, with $g$ offered as a symbol that isn't needed (was an ordinary think). The section heading says "mass above times the load factor", so this asks for the step the heading doesn't give.
2. Ordinary think: what happens to the load at the interstage, and just above the engines, while $n$ goes from 1.4 to 4?
3. The axial force equivalent to a moment, $2M/r$. ($N_x$ itself is printed in an earlier drawing, so I didn't ask for that.)
4. The mass ratio of a bare stage, $1/\varepsilon$.

**Practice**
1. `finish-the-pressure-floor`: half done; the lowest pressure a tank may fall to.
2. `loads-margin` (existing): the prompt no longer hands over both formulas; the first hint does. Needs buckling.
3. `two-strain-gauges`: reading a flight record; how far was the predicted moment off? Needs stress-strain.
4. `when-to-throttle`: no method named; the time at which an interstage limit forces the engines back.
5. `launch-day-winds`: steps, needs max-q; the side force, the worst altitude in a balloon table, then go or hold (signed, about half and half).
6. `heavier-satellite`: engineering call, no method named; payload growth under two load cases that take turns governing.
7. `ten-percent-everywhere`: written; a manager wants 10% more structure everywhere.

**Objectives**: the second now includes tank pressure and comparing with what the wall can carry; the fourth asks what a kilogram of structure costs on each stage. `exercises`: pressure-vessels out (the relief $pr/2$ is derived again here), stress-strain in.

**New heading**: "Spreading the load around the wall" splits the first section, which had become too long for the checker. No existing heading was changed.

**Unsure of**: the first stage's mass costing "about a tenth" of itself in payload, in the model answer to `ten-percent-everywhere`. It's stated there as an assumption; the rocket equation with the lesson's Falcon 9 figures gives roughly a twelfth.

## Needs a change elsewhere

- **`catch` doesn't accept `pi`.** `fieldKeys` in `src/build/problems.ts` rejects any free name in a catch that isn't in `vars`, and `pi` counts as one, although `answer` allows it. My catches use the number 3.141592653589793 instead, and they work. If the check is fixed (skip `pi` and `e`, as `checkExpression` does), they can be turned back into `pi`.
