# mechanics-3: oscillations, fluids, thermo-gases, thermo-processes

All four lessons are done. For each: check gives 0 errors and 0 warnings, try.ts nothing to fix with my own solutions for every checkable practice problem (written from the prompts, with the wrong ways people would go), voice-lint 0 flags, spelling clean. arith.ts reports only unit steps (Pa to bar, and the like) and ≈ lines that are off by one or two in the last figure.

New problems: 6 per lesson, 24 in all. Each practice list has 7, one of them an older problem.

## oscillations (35 → 100 min)

**Stops (4).** The stiffness of a pendulum, k = mg/L. The critical damping, c = 2√(km). The fraction of amplitude kept per cycle in ζ. The amplitude of the driven oscillator, from two arrows the reader has to draw (the triangle figure now comes after the stop). ζ = c/2√(km) used to be stated before it was derived; it's now defined after the reader finds c_crit. The question about halving the damping used to be half answered by the box above it; it now asks how wide the peak is, with the short derivation in the answer.

**Practice.**
1. `ring-down-record` (half done, L1): damping from a tap test, then the amplification.
2. `soft-mount` (steps): X/Y for a box on a shaking shelf; the highest mount frequency allowed; the room left when the mounts sag at high g-load (negative if it hits).
3. `pogo-sweep` (older, L3): the mass at which two frequencies cross.
4. `swing-test` (L3, method not named, needs rotational-dynamics): moment of inertia from a rocket swinging on a pin.
5. `find-the-slosher` (L3, diagnosis): which tank sloshes, from readings before and after a throttle-down, or 0 if it's the body bending.
6. `more-give-in-the-line` (L3, call): how many accumulators keep the feed line a factor 1.3 away all through the burn.
7. `sign-off-the-bracket` (written): a colleague compares a static test with a shaking force.

**Objectives** reworded so each can be tested (reading damping off a record; choosing stiffness, mass or damping).

## fluids (32 → 90 min)

**Stops (3).** dp/dz in an accelerating tank. The pressure difference from the work-energy theorem, which gives Bernoulli. The injector jet speed. The caption of the slab figure gave the first away, so I reworded its last clause. I left the draining tank worked out in the text, because two stops would have stood in a row; `drain-speed` still asks for it.

**Practice.**
1. `size-the-line` (half done, L1): pipe size from a shelf.
2. `which-tank-is-worse` (steps, needs newtons-laws): head = ρhF/m; the draining tank at its worst moment; how the full upper tank compares.
3. `venturi-meter` (steps): throat speed; mass flow; the largest flow the gauge can show.
4. `injector-sizing` (older, L3): the formula moved from the prompt to a hint.
5. `blocked-holes` (L3, diagnosis, psi): count blocked injector holes from a water test, or 0.
6. `set-the-ullage` (L3, two limits): the pump and the wall have different worst moments; room left, or negative.
7. `check-the-sheet` (written): three uses of Bernoulli's equation, one nearly right and two wrong.

**Added:** one line giving ṁ = C_d A√(2ρΔp) in the answer to the 60-bar question, since the problems need it, and a sentence in each worked example on how one knows what to do.

## thermo-gases (32 → 85 min)

**Stops (3).** c_p = c_v + R from the piston. γ = 1 + 2/f. The flow work p/ρ. I left c_v and c_p in terms of R and γ in the text: it's two lines of algebra, and `cv-expression` asks for it.

**Practice.**
1. `how-big-a-bottle` (half done, L1): size a helium bottle.
2. `leak-or-cold-night` (L2, diagnosis): percent leaked, or 0.
3. `find-molar-mass` (older, L3).
4. `bottle-in-the-sun` (steps): Δp = (γ−1)Q/V; the rise in so many hours; when the relief valve opens.
5. `warm-the-helium` (L3, call): does a heat exchanger save more helium than it weighs.
6. `too-good-an-engine` (L3, needs work-energy): check a data sheet against the enthalpy of the gas.
7. `nitrogen-is-cheaper` (written).

## thermo-processes (38 → 95 min)

**Stops (3).** dT/dv for an adiabatic expansion. T/T₀ in terms of the pressure ratio. The full exhaust-velocity formula. There's also one ordinary question: which of two nozzles, with and without friction, has the hotter exit. Carnot's derivation stays in the text, because this reader will know the result.

**Practice.**
1. `fast-bottle` (half done, L1): helium delivered in a fast blowdown.
2. `modules-for-the-rover` (L2): number of plutonium modules, at the end of the mission.
3. `turbine-for-the-pump` (steps): work per kilogram; ideal gas flow; real flow from a measured exit temperature.
4. `chamber-pressure-gain` (older, L3).
5. `cold-air-for-nothing` (L3): entropy decides whether a supplier's tube can exist.
6. `enough-nitrogen` (L3, needs momentum-impulse and thermo-gases): cold-gas thruster, nitrogen left over.
7. `pressure-came-back` (written): a vented bottle whose pressure rises again.

## `exercises:` (what the practice really uses)

oscillations: newtons-laws, rotational-dynamics. fluids: newtons-laws. thermo-gases: work-energy. thermo-processes: thermo-gases, momentum-impulse.

## For somebody else

- `catch` in a `formula` block or an expression problem doesn't accept `pi` ("is not one of `vars`"), although the answer does. In oscillations I wrote 6.28318530718 in two catches. If that check is loosened, they can say `2 * pi`.

## Not sure of, or worth knowing

- The hours are long. They follow the rule in the brief; most of it is the seven problems.
- `swing-test`: rotational-dynamics comes earlier in the course but isn't a prerequisite of oscillations, so a reader who skips around can meet the problem without it. The hint links to it.
- Round figures from general knowledge, not looked up: vacuum engines turning 55 to 75% of the chamber enthalpy into motion (`too-good-an-engine`), pump turbines at 50 to 70% (`turbine-for-the-pump`), thermocouples at about 15% of Carnot and plutonium losing 0.8% a year (`modules-for-the-rover`), and the masses given for heat exchangers in `warm-the-helium`, which are made up to be plausible and stated as given.
- Choices with two answers: the rarer one turns up in 25 to 48% of the variants. In `find-the-slosher`, somebody who looks only at the first column is right in about 60% of them; the solution says why that's luck.
- `blocked-holes` accepts one hole either way, so that rounding to three figures is allowed.
- I checked the pages with the tools only, not in the browser.
