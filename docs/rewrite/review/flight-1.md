# Review: chunk flight-1

Five lessons of Part 4 (Atmospheric Flight). None of them is in the list of writers' corrections of 12 December. I recomputed the numbers with Python. For the standard atmosphere I integrated the 1976 US Standard Atmosphere layer by layer, with geopotential altitude. For the shocks I evaluated the normal-shock and θ-β-M relations, found θ_max numerically and solved the 10° wedge. I sampled every problem (`bun scripts/content.ts sample <id> --n 1`) and ran voice-lint on each lesson. I didn't look at anything in a browser. I read widget source only to check that what the text tells the reader to try is really there.

## atmosphere   verdict: minor
Physics: All checked out. The globe film is 0.73 mm. The fraction lost per 100 m is 1.19%. H comes out at 8.43 km at 288 K and 6.35 km at 217 K. Half the mass lies below 4.85 km (rule) and 5.5 km (true), with 90/99/99.9% at 16/31/48 km. Every entry of the "How far to trust it" table agrees with the 1976 standard to the digits shown, including p/p0 = 1.04e-5 at 80 km. The density example (0.22, 18.2 kPa, 0.29, standard 0.31, 30% and 7%) and the layer table (216.65, 270.65 and about 187 K) are right. The troposphere power law has exponent 5.26 and gives 0.223 at 11 km. On the Kármán line: 100 km is 4.6e-7 of sea-level density, the ISS sits roughly 1e5 lower again, 1 MJ against 30.4 MJ is about 3%, and 50 mi is 80.5 km. Falcon 9 is above 99.99% of the air at MECO: at a typical MECO height of 65 to 70 km, 99.989 to 99.995% is below, so this is right but only just.
Prose: It reads well. It opens on a picture (the varnish on the globe), does the derivation in full with the callback to first-order ODEs, and its asides are honest. Small points:
- Line 172 says "anything from 7 to 8.5 km quoted", but the line before it computed 6.3 km, and the recap and glossary say 6 to 8.5 km.
- The `ambient-pressure-time` problem sits in the "Where space begins" section although it is about pressure decay. This is only a placement matter.
Figures: The SVGs match the text: 31 km, 100 km and 400 km, and the 2,000 km strip, where the Earth's curve drops about 79 km against the 100 km line. The `atmosphere-profile` widget had no introduction in the text; I added one.
Fixed by me:
- In the half-mass think block, the computation shown in the display was repeated in prose ("That's 7 × 0.693 ≈ 4.9…"); I cut the repeat.
- Added a two-sentence lead-in for the `atmosphere-profile` widget saying what to slide and what to watch.
For the editor: Bring the 7 to 8.5 km on line 172 into line with "6 to 8.5" (recap and glossary), or the other way round.

## aero-forces   verdict: minor
Physics: All checked out. The hand in the window feels 9.4 N. Every row of the q table is right (0.47, 2.9, 11.3 and 31.7 kPa), so are the ratios 0.25, about 10 and 6.6, and 670 psf. The dimensional-analysis exponents and the Bernoulli stagnation argument are right. A = 10.52 m² and D = 168 kN, which is 2.2% of 7,600 kN. The 50 to 150 m/s drag loss agrees with `delta-v-budgets`. Re of 1e7 to 1e9 is right. The booster's v_t is 206.7 m/s (Mach 0.61, 745 km/h) and v_t/g is 21 s; the t-dependence is the tanh law, so the timescale is right. 1/√0.073 is 3.7. β = 2,667 gives the same 207 m/s. The parachute β of 3 gives 7 m/s. β = 10,000 gives a 400 m/s terminal velocity, but an entry decay estimate leaves roughly 3 km/s at the ground, so "still hypersonic" is right. 1 lb/ft² is 4.88 kg/m².
Prose: It is lively and well ordered, with the falling booster carried from the opening to the answer. "Here's the answer to the question we started with" pays off the opening properly.
Figures: The `terminal-fall` widget appeared with no introduction, and its caption asks the reader to try β = 3, 120, 2,700 and 10,000 one section before β is defined. I added a lead-in that says what the two curves are and gives a working meaning of β until the next section.
Fixed by me:
- Cut "which is about 21 seconds" right after the displayed 21 s.
- Added the widget lead-in.
For the editor:
1. Consider moving `::widget{name="terminal-fall"}` to after the ballistic-coefficient key box, where its β slider makes full sense. My lead-in is a stopgap.
2. The β table gives "crew capsule, heat shield first: 350–600", but the `terminal-velocity` problem's case of a 9 t capsule with C_D A = 13 m² is β ≈ 690. That is a small mismatch; widen the table to 350–700 or change the case.

## max-q   verdict: minor
Physics: All checked out. The toy derivation (q = ρ0 a h e^{-h/H}, peak at h = H) is right, and so is the d ln q/dt route to v² = 2aH. 460²/(2 × 8,500) = 12.4 m/s² = 1.27 g0. Falcon 9 liftoff T/W is 1.41 (7.6 MN on 549 t). My estimate of the acceleration at T+70 s at full throttle is about 1.4 g, so the think block's reasoning holds. ½ × 0.31 × 460² = 32.8 kPa. The speed of sound at 12 km is 295 m/s, so the vehicle is at Mach 1.56. The gust example: α = 0.054 rad = 3.1°, N = 36.6 kN, 0.48% of thrust, and 0.54 MN·m of moment. At half speed the force is half, which is right. The SSME bucket to about two thirds is right. I checked the widget's simulation: in "real rocket" mode at T/W 1.4, throttling to 80% between 4 and 15 km takes the peak from 27.9 to 19.6 kPa, which is about 30%.
Prose: It is good, especially the "I like this line more than the answer" read-back of d ln q/dt.
- Line 29, "the whole airframe was sized to get through that moment", overstates. Many parts are sized by axial load near burnout, ground winds or pressure. Consider "much of the airframe".
Figures: The text said the throttle-bucket experiment worked "in the toy model", but the widget's throttle slider is disabled in constant-acceleration mode. It also said the figure shows both cases "side by side", but it is a toggle. I fixed both sentences. The `max-q-crosswind.svg` labels agree with the text.
Fixed by me:
- Line 292: rewrote the widget instruction (switch to the real rocket, throttle to 80% from 4 to 15 km, about a third off the peak).
- Line 157: the widget is now described as a toggle, with what to watch in each mode.
For the editor: The "sized to get through that moment" overstatement on line 29.

## supersonic-shocks   verdict: minor
Physics: All checked out, and this is the most mathematical lesson of the five. The Mach angles are right. Every entry of the normal-shock table is right to the digits shown (for example M=2: 0.577, 4.50, 2.67, 1.69, 0.721; M=5: 0.415, 29.0, 5.00, 5.80, 0.062). M2 tends to 0.378 and the density ratio is capped at 6. I followed the derivation line by line: the energy equation in x, k and P, the (1 − x) factoring, k − ½ and kP + ½, 1 − 1/r, and the M2² identity. All correct. The entropy relation s2 − s1 = −R ln(p02/p01) and the reverse-shock argument are right. The Falcon 9 example: p2/p1 = 2.67, ρ2/ρ1 = 1.96, T2 = 295 K, M2 = 0.68 and a 9% p0 loss. The reentry comparison (T ratio of about 120 at Mach 25) is right. On oblique shocks, the tan β/tan(β−θ) relation and the trig derivation of the θ-β-M formula are right. For the 10° wedge at Mach 2, β = 39.3°, Mn = 1.27, p ratio 1.71 and M2 = 1.64. θ_max is 23.0°, 34.1° and 41.1° at Mach 2, 3 and 5. The Newtonian C_p = 2 sin²δ argument is right, and so are the cone values 0.060, 0.134 and 0.234; the hemisphere's 1.0 is the Newtonian value. The shock thickness of about 1e-7 m is right (the mean free path at sea level is 68 nm).
Prose: It is clear and well paced, and it builds the derivation with expectations stated first.
- Lines 417–420, the transonic drag rise, are a numbered sequence of stages chopped into bullets, which §3 lists as a tell. It would read better as a short paragraph.
- The opening's "sharp double crack" for a returning Falcon 9 booster: landings at the Cape are widely reported as a double or triple boom. I'd hedge it ("a sharp double or triple crack") rather than state double. I didn't change it, because I'm not certain which is usual.
Figures: Both SVGs match the text. The "Oblique shocks" section runs about 700 words of hard geometry (velocity split into normal and tangential components, β, θ and β − θ) with no picture. A small sketch of a wedge with its shock, the two velocity components and the three angles would help a lot. The lesson notes say no widget; this would be a static figure.
Fixed by me: nothing.
For the editor:
1. A figure for the oblique-shock geometry (above).
2. The `nose-self` problem has two prompts, but its solution answers only the first (pointed against blunt). A learner who gets the second prompt (why C_D peaks near Mach 1) sees an unrelated model answer. The rubric covers both. Add a paragraph to the solution for the second prompt.
3. "Double crack" hedge.
4. Turn the transonic bullets into prose.

## rocket-stability   verdict: minor
Physics: All checked out, with one claim I'd soften. The Barrowman values are right (nose C_Nα = 2; CP at 0.466L for an ogive and 0.666L for a cone; body tube 0). The bench example gives x_cp = 52.0 cm and SM = 1.8. The Falcon-class example: N = 41.3 kN, a moment of 0.62 MN·m, δ = 3.4e-3 rad = 0.20°, and a thrust-to-air ratio of 146. k = 1.18e7 N·m/rad, λ = 0.28 s⁻¹ and a doubling time of 2.5 s. An I of 1.5e8 kg·m² is plausible (m L²/12 for 350 t over 70 m is 1.4e8). The Saturn V S-IC's four fins and Falcon 9's grid fins stowed for ascent are right.
The claim to soften is line 187: "A launcher whose first-stage tanks sit underneath a heavy upper stage does the same thing [CG moves forward] as the lower tanks drain." A liquid tank drains from the top of its liquid column, since the propellant that's left settles to the bottom. Early in the burn the mass removed can sit above the vehicle's CG, which moves the CG aft. It moves forward only later. The real direction depends on tank layout, as the frontmatter note itself says. I'm fairly but not fully sure, so I didn't change it. Suggest: "In a liquid stage it's less simple, because each tank empties from the top of its liquid down, so the CG can move one way early in the burn and the other way later."
Prose: It is the best of the five for the Socratic thread: the string test, then the dart think block, then "I'd ask two things of it". The pendulum read-back of the sign is good.
Figures: The `rocket-stability-cp-cg.svg` labels match the caption. The `cp-cg-stability` widget had no introduction; I added one (drag the CG, shrink the fins, watch the CP cross it), which matches the widget's sliders.
Fixed by me: Added the widget lead-in.
For the editor: The CG-shift claim on line 187 (above).

## Not checked
How the widgets look and behave in the app. I didn't independently verify the hedged real-vehicle figures beyond the plausibility checks above: Falcon 9 Max-Q at 30 to 35 kPa, the ISS decay of a couple of kilometers a month, Kármán's 84 km, and the Starship β of 300.
