# Review: mechanics-2

Six lessons, read in full (prose, examples, think blocks, problems, solutions, captions, SVG text). Every number in prose and worked examples recomputed with python3. Problems: `bun scripts/content.ts sample <id> --n 2`, first variant of each checked by hand. None of these six lessons is in "Writers' corrections on 12 December"; `rotational-dynamics` has an open item under "To verify" (Dawn), settled below.

## gravitation   verdict: good
Physics: Recomputed the Moon test (27.3 d = 2.359e6 s, a = 0.00272 m/s², 9.81/0.00272 = 3,600), g at the ISS (0.885, 8.69 m/s²), the "nearly 300 times" error (286), the table of circular speeds and periods (7.91 km/s and 84.3 min; 7.67 and 92.4 min; 3.07 and 86,164 s; Moon 1.02 km/s, 27.45 d with Earth-only μ, "≈ 27 days" fine), the energy table (−62.57, −58.87, +29.43, total −29.43 MJ/kg; 3.70 + 29.43 split; 89% horizontal), the sounding-rocket example (ε = −57.10 MJ/kg, r_max = 6,981 km, 610 km, constant-g 473 km at g = 9.52, ratio 1.08), escape speeds 11.19 and 10.85 km/s, v∞ = 2.94 km/s, Heinlein 53%. ΔU = mgh/(1 + h/R) derivation correct. G to about 2 parts in 10⁵ and μ to a few parts in 10⁹ are right (CODATA, IERS). The g₀ note (lower mainly because of rotation) is right at mid-latitudes (9.820 − 0.017 ≈ 9.803). Apollo TLI at about 10.8 km/s, below local escape (≈ 10.9 at ~330 km), is right. All problems sampled (g-at-altitude, altitude-for-g-fraction, circular-speed, orbit-period, coast-altitude, speed-far-away, departure-burn, escape-is-not-a-barrier): answers and solutions agree with the wording; all checked out.
Corrections list: not in it.
Prose: Reads well, the best of the six. The opening puzzle (89% gravity, floating crew) is answered in the think block; Newton's Moon test is done with real numbers before the law is trusted. Nothing that needs rewriting.
Figures: fine. The to-scale figure's 9.82 and 8.69 m/s² and 89% match the text; the cannon figure is introduced and described. The widget `gravity-well-energy` is placed without a sentence saying what to do with it (line 336); one line ("drag the energy level and watch where the object is bound") would help.
Fixed by me: nothing.
For the editor:
- Line 336: the gravity-well widget appears with no introduction or instruction.
- Glossary `gravitational-potential-energy` and `escape-velocity` agree with the lesson (62.6 MJ/kg, 10.85 km/s).

## rotational-dynamics   verdict: minor
Physics: Recomputed the opening (15.7 kN × 3 m × sin 1° = 822 N·m, α = 0.091 rad/s² = 5.2°/s², 2.6° after 1 s), the misalignment think (300 vs 1,571 N·m, ≈ 0.19°), small-angle error at 8° (0.33%), rod derivation and 1/12 (8,533 kg·m²), roll inertia of a 0.6 m cylinder (288, "a few hundred", consistent with `inertia-tensor`'s 290), the parallel-axis derivation, the pitching example (3,140 N·m, 0.349 rad/s² = 20°/s², 0.71 s, 0.247 rad/s = 14°/s), the strongback limits (3g/2L, tip 1.5 g), and the yo-yo derivation (both conservation laws; ℓ² = I/m + R² matches the standard Kaplan result with zero final spin; 3 × (144 − 1) ≈ 430 kg·m²). Test-rocket figures (30 kN, ±8°, 3.0 m, 9,000 kg·m², 1.6 t, 8 m) agree with `throttling-gimbaling`, `state-space`, `inertia-tensor` and `rocket-6dof`. Explorer 1 story is right. All problems sampled (gimbal-torque, steering-with-thrust, hinge-inertia, pitch-time, hinge-release, spin-after-deploy, apogee-speed, deployment-energy): all checked out.
One factual error, in the yo-yo think block (line 335 and 343, and the SVG): "spinning at 36 rpm ... the numbers are roughly those of NASA's Dawn probe in 2007". Dawn and its Star 48 stage were spun to about 46 rpm (Wikipedia, "Yo-yo de-spin": 3 kg of weights on 12 m cables, 1,420 kg, 46 rpm to about 3 rpm the other way) or about 50 rpm (NASA's Dawn launch press kit and Rayman's Dawn Journal: "from about 50 rpm to zero, then ... about 3 rpm in the opposite direction"). The 3 kg, 12 m and 1.4 t are right; the spin rate is not. This confirms the editor's doubt in STATUS.md. Since the cable length does not depend on the spin rate (the lesson's own point), the fix is just the number: 46 rpm in the think block and in `figures/rotational-dynamics-yoyo-despin.svg` ("36 rpm" label), or keep 36 and drop "roughly those of Dawn" for "close to those of NASA's Dawn probe, which was spinning somewhat faster". I left it because the SVG has to change with it. Also, strictly, Dawn's yo-yo overshot to about 3 rpm backward, so "the hub has stopped" is the ideal case; fine as written.
Corrections list: not in it; the "To verify" item on Dawn is resolved as above (Dawn was 46 to 50 rpm, not 36).
Prose: Good, with a clear chain of twins (F = ma → τ = Iα, p → L, ½mv² → ½Iω²) and a payoff (Explorer 1). The derivations are all on the page.
Figures: fine apart from the 36 rpm label. The gimbal, rod and yo-yo figures are introduced and the text says what to look at.
Fixed by me: "within about 6%" → "within about 5%" (8,533 against 9,000 is 5.2%).
For the editor:
- Dawn spin rate 36 rpm is wrong (46 to 50 rpm); change text and SVG label together.

## oscillations   verdict: minor
Physics: Re-derived SHM from the Taylor expansion, the pendulum k = mg/L, the damping roots and c_crit = 2√(km), the decay per cycle (ζ = 0.05: exponent −0.3146, 0.730 kept), the phasor triangle and the amplitude ratio, its limits, Q = 1/2ζ (25 at ζ = 0.02; 25 to 50 for ζ of 1 to 2 percent), half-power width ≈ 2ζ. Slosh: 1.841 is the first zero of J₁′, ω² = gk tanh(kh), L = R/1.841 = 0.543R, R = 1.83 m gives L = 0.99 m and f = 0.50 Hz. Apollo 13 S-II center-engine pogo shutdown is told correctly (it was the center engine's own low-pressure cutoff responding to the oscillation). SSME used a LOX pogo accumulator: correct. All problems sampled (spring-frequency, slosh-pendulum, decay-cycles, resonant-amplification, gain-expression, slosh-cylinder, pogo-sweep, resonance-explain): all checked out.
Not checked: the "factor of order 1.3" frequency-separation rule in the :::rule; I know of no standard source for that exact figure. It is hedged ("of order", "where possible").
Corrections list: not in it.
Prose: Reads well; the dimensional argument for √(k/m) before solving and the "guess the two ends first" before the resonance formula are exactly the voice. Two spots are thin: "Slosh has caused anomalies in real flights." (line 297) is a bare assertion where a named case would carry it (Falcon 1's second flight in 2007 lost roll control to second-stage LOX slosh, if the editor wants one; I have not checked the source); and the damping table puts "A bell: far less" between two numeric rows, which reads oddly (give a number, about 10⁻⁴, or move it).
Figures: fine. The slosh, phasor and pogo figures are introduced and match the text; the widget is introduced with an instruction ("turn the damping down, sweep the drive frequency").
Fixed by me: "creeps slowly back without ever crossing zero" → "without oscillating" (an overdamped system given an initial push toward zero can cross it once); added the missing blank line before `:::rule[Design practice]` (the paragraph ran straight into the block).
For the editor:
- Line 297: "Slosh has caused anomalies in real flights" wants a real example or should go.
- The 1.3 separation factor in the rule is unsourced.
- Damping table, "A bell: far less".

## fluids   verdict: minor
Physics: Recomputed the LOX head (1141 × 9.807 × 15 = 1.68 bar at 1 g, 5.04 bar at 3 g), the outlet example (8.0 and 4.7 bar), the feed-line example (v_e = 2,942 m/s, ṁ = 340 kg/s, LOX 243 kg/s, 6.8 m/s), the injector jet (√10,517 = 103 m/s), the density table and "a sixteenth" (1141/71 = 16.1), unit table. Re-derived the slab balance, the accelerating-tank version, continuity and Bernoulli (the steady-flow slug argument is right). Injector-sizing scaling Δp ∝ 1/(Nd²)² correct. All problems sampled (hydrostatic-head, psi-to-bar, tank-head-at-g, feedline-speed, injector-speed, drain-speed, injector-sizing, bernoulli-limits): all checked out.
Corrections list: not in it.
Prose: Plain and clear, with the guess before Bernoulli ("I'd expect the pressure to be lower where the liquid moves faster") and the hydrostatics check at the end. The opening's second paragraph was muddled about what drives the liquid after the pump (see fix).
Figures: fine; slab and streamtube figures are introduced, captions agree.
Fixed by me: "From there the pressure is what drives the liquid down the feed line" → "From the pump on, it's pressure again that drives…" (the old sentence read as if tank pressure pushed propellant into the chamber).
For the editor:
- Problem `feedline-speed`: the parameter ranges (20–300 kg/s through 80–250 mm lines, methane included) produce speeds the lesson has just called atypical. A sampled variant gave 33 m/s, and the worst case (300 kg/s of methane through 80 mm) gives about 140 m/s, against the text's "a few meters per second to about ten". The answers are right; the ranges want narrowing (for example the diameter tied to the flow), which is a parameter change I did not make.
- "Feed-line speeds run from a few meters per second to about ten" is a fair rule of thumb, unsourced.

## thermo-gases   verdict: good
Physics: Recomputed the R table (all eight rows), nitrogen check (296.8), "14 times the room" (13.9), the helium bottle (4.81 kg; non-ideality at 300 bar: second virial B ≈ 12 cm³/mol gives Z ≈ 1.14, so "roughly 15%" and the excluded-volume reason are right), c_p of helium (5,193; 0.52 vs 0.10 MJ/kg per 100 K; 7.2 × 5/7 = 5.2), the equipartition table, the 22 g/mol exhaust (R = 378, c_p = 2,268, h = 7.94 MJ/kg, √2h = 3.98 km/s; matches the next lesson's figure at 7.94), the opening table (≈ 3.4 vs 4.4 km/s vacuum, 29% faster) and the √(22/12) = 1.35 factor. The 10 MJ/kg for kerosene/methane agrees with `specific-impulse`. All problems sampled (specific-r, tank-gas-mass, heat-rigid-tank, cv-expression, enthalpy-of-exhaust, find-molar-mass, why-light-gas): all checked out.
Corrections list: not in it.
Prose: Good. The enthalpy section earns u + p/ρ from the push of the gas behind, and "the extra R in c_p was the push" is a nice return.
Figures: fine; both figures introduced and consistent with the text.
Fixed by me: nothing.
For the editor:
- Helium example, line 87: the second reason given for helium ("neither dissolves in nor reacts with cryogenic propellants") omits the one that matters most for hydrogen tanks, that helium stays a gas at LH2 temperature where nitrogen would freeze. Helium also dissolves slightly in LOX. Worth a clause.
- Glossary `enthalpy` says hot exhaust "typically carries a few MJ/kg"; the lesson computes 7.9. "Several MJ/kg" would agree.

## thermo-processes   verdict: good
Physics: Re-derived T v^(γ−1) = const, p ρ^(−γ), T/T₀ = (p/p₀)^((γ−1)/γ), the entropy change Δs = c_p ln(T₂/T₁) − R ln(p₂/p₁) and its isentropic case, the Carnot argument by entropy, the steady-flow energy equation and the ideal v_e formula and its limits. Recomputed 100^(1/6) = 2.15, the adiabatic-piston SVG (3.79 bar/227 K at 2V, 1.44 bar/172 K at 4V; isothermal 5.0/2.5), helium venting (119 K), the steam-plant Carnot bound (64.7%), the kerosene example (T_e = 1,625 K, v_e = 2,916 m/s, 54%), and the nozzle-energy SVG (throat T* = T₀·2/(γ+1) = 3,182 K, KE 0.72 MJ/kg; exit KE 4.25, h 3.68; total 7.94). F-1 sea-level ≈ 2.58 km/s (263 s) and RD-180 ≈ 3.05 km/s (311 s) are right. All problems sampled (isentropic-temperature, isentropic-symbolic, carnot, exit-velocity, chamber-pressure-gain, why-not-all): all checked out.
One physics slip, fixed: line 259 listed "shifts in the chemistry of the gas as it cools" as a loss. A gas whose composition shifts with temperature (recombination) releases heat and gains performance; the loss comes when the chemistry fails to keep up (frozen flow). The problem `why-not-all` already says it the right way.
Corrections list: not in it.
Prose: Good. The opening table poses the question (why leave half the temperature in the plume?) and the lesson answers both halves explicitly. The derivations are walked through step by step.
Figures: fine; the SVGs match the numbers. The widget `isothermal-adiabatic` sits right after the figure with no sentence of its own (line 133); one line saying what to compare would help.
Fixed by me: the chemistry sentence above.
For the editor:
- Line 133: the isothermal/adiabatic widget has no introduction.

## Not checked
- I could not see the app, so widgets were judged only by their placement and the text around them.
- The frequency-separation factor (oscillations) and feed-line speed range (fluids) were not checked against a source.
