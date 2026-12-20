# Other real launch vehicles + the course's standard example vehicles: consistency check

Slice: (1) every real launcher other than Saturn V, Shuttle, Falcon 9 and Starship; (2) the course's own example vehicles: the ascent lab's Falcon-9-modeled two-stage vehicle and its widget, the capstone design vehicle, and the recurring "Falcon-9-like" vehicles in propulsion, flight, structures, attitude, control and GNC. The single-engine test rocket is left out.

Status: FINAL (19 Dec 2026). I changed nothing in the repository. Method: searched `content/` and `src/widgets/` (SVGs and widget code included) for vehicle names, engine names, tonnages, thrusts and "same vehicle" phrases. I recomputed every derived figure with awk, and ported `src/widgets/flight/_flight2-ascent.ts` to awk so its outputs could be checked. The port is in `docs/proofread/reports/consistency-vehicles-parts/ol/sim/ascent.awk`. I web-checked the AUTHORING §9 rows for Atlas V, Ariane 5, Soyuz 2 and Electron.

Overlap with the Falcon 9 readers: D1, D2, D4 and D6 are also in their notes (`falcon9-ascent.md` #6, #2, #7, #8; `falcon-recovery.md` D1). `falcon9-ascent.md` #10 passed D3 on to this slice. Deduplicate as you see fit. Every number below was recomputed here.

## Disagreements (most serious first)

### D1. The Falcon-9-modeled vehicle at first-stage cutoff: the ascent lab against the lesson just before it (speed and path angle)

The lab lists `ascent-trajectories` and `staging` as prerequisites, so these lessons are read back to back.

- `content/04-flight/07-lab-ascent-sim.md` (near line 133): "hands over at roughly 65 to 90 km, at 2.7 to 2.9 km/s, and 18 to 35° above the horizon"
- `content/04-flight/06-ascent-trajectories.md` (near line 27, real Falcon 9): "it's traveling at about $2$ to $2.5\,\text{km/s}$ on a path inclined only 30 to 40 degrees"
- Every other place agrees with ascent-trajectories:
  - `content/00-preflight/02-anatomy-of-a-rocket.md` (near line 63): "the vehicle is at about 70 km altitude and moving at about 2.2 km/s"
  - `content/00-preflight/figures/flight-profile.svg` (line 54): "≈ T+2:30 · ≈ 70 km · ≈ 2.2 km/s"
  - `content/00-preflight/glossary-anatomy.yaml` (line 31): "at about 70 km altitude and about 2 km/s"
  - `content/03-propulsion/02-rocket-equation.md` (near line 359): "The first stage hands over at roughly $2.3\,\text{km/s}$"
  - `content/11-gnc/08-booster-recovery.md` (near line 40): "roughly 65–70 km up and moving at something like 1.6–2.3 km/s"
  - `src/widgets/gnc/upper-stage-guidance.tsx` (line 38): "A Falcon-9-like upper stage starts at 80 km, 2.4 km/s, climbing at 20°"
  - `content/14-capstone/01-falcon9-case-study.md` (near line 238): "At staging the vehicle is already moving at about 2 km/s"
- The gravity-turn figure in ascent-trajectories agrees with its own text. My awk port of `_flight2-ascent.ts` at the figure's defaults (kick 1.0°, payload 10 t) cuts off at T+143 s, 73.5 km, 2.34 km/s and 37.7°. So the lab is the outlier.
- Why they differ: the lab's first stage burns all of its 411 t. Its own problem says so (near line 170): "At MECO the 411 t of first-stage propellant is gone and nothing else is". A real Falcon 9 keeps tens of metric tons for landing (booster recovery: "about 40 t of extra mass at separation") and flies a lofted path. Both sets of numbers are physically sound, but the lab never says why its numbers are higher and flatter.
- Right value: both, each in its own context. Confidence: high that the text disagrees as written. Medium that the reserve is the whole explanation; the gravity-turn model supports it, since it loads 370 t instead of 411 t and keeps 10 t, and it lands in the 2–2.5 km/s, 30–40° window.
- Replacement: in the lab, after "and 18 to 35° above the horizon.", add: "That's faster and flatter than the 2 to 2.5 km/s and 30 to 40° of a real Falcon 9 in [the last lesson](lesson:ascent-trajectories), because the lab's first stage burns all 411 t, while a real one keeps tens of metric tons back to fly itself home ([booster recovery](lesson:booster-recovery))."

### D2. Ideal Δv of the same 15 t Falcon 9: 10.5 km/s in the lab, 10.3 km/s in staging, which the lab names as a prerequisite

- `content/04-flight/07-lab-ascent-sim.md` (line 23): "what the two stages can do, and it says about 10.5 km/s of $\Delta v$"
- `content/03-propulsion/05-staging.md` (near line 161): "Add the two and we get about $10.3\,\text{km/s}$, close to the guess"
- `content/03-propulsion/05-staging.md` (near line 145): "$v_{e1} \approx 2{,}900\,\text{m/s}$ (about 296 s) is an average over the burn"
- Arithmetic. Both use stage 1 going from 563.1 t to 152.1 t, and stage 2 from 126.5 t to 19 t, which gives 6,470 m/s.
  - Lab, vacuum 311 s: 3,050 ln 3.702 = 3,992 m/s, so the total is 10,463 m/s.
  - Staging, average 2,900 m/s: 3,796 m/s, so the total is 10,266 m/s.
  - Both are right for the I_sp each uses. The lab sentence doesn't say it uses vacuum I_sp; its practice problems do ("ideal (vacuum) $\Delta v$").
- Confidence high. Severity low (2%), but it's the same vehicle a learner has just met.
- Replacement (lab, line 23): "and it says about 10.5 km/s of $\Delta v$." → "and it says about 10.5 km/s of $\Delta v$ (with the first stage's vacuum $I_{sp}$ of 311 s; the average of about 296 s used in [staging](lesson:staging) gave 10.3)."

### D3. First bending mode of the Falcon-9-size vehicle: the TVC lesson's ≈2 Hz against the vibrations lesson's own estimate

- `content/09-control/12-tvc-control.md`:
  - (near line 327): "| First bending mode | tens of Hz | ≈ 2 Hz (≈ 13 rad/s) |"
  - (near line 332): "But its first bending mode is near 2 Hz, and a fifth of that, 2.5 rad/s, is the ceiling that wins."
  - (near line 330): "illustrative round numbers of the right size for a Falcon 9 first stage, not published data"
- `content/05-structures/07-vibrations-modes.md`:
  - (near line 148): "Let's put a real vehicle in, something the size of a Falcon 9."
  - That gives 0.70 Hz at liftoff, and (near line 158) "the frequency has gone up to $0.70\sqrt{549/155} = 1.3\,\text{Hz}$" at burnout.
  - (near line 160): "long, slender launch vehicles typically have a first bending mode of the order of one to a few hertz"
- Arithmetic: at max-q, near T+70 s, the stack is about 357 t (549 − 70 × 2.75), or about 385 t if the 70% throttle bucket starts at 35 s. The vibrations model then gives 0.70 √(549/357…385) ≈ 0.84–0.87 Hz (5.3–5.5 rad/s). It never passes 1.3 Hz in the whole burn. The TVC figure is 2.3 times higher.
- This matters to the argument. With 0.87 Hz, the TVC lesson's "a fifth of" ceiling is 1.1 rad/s. Against its floor of 0.56 rad/s, the window is a factor of about 2, not "about four".
- Slosh agrees. The vibrations formula with n = 1.8 at max-q gives ω = √(1.841 × 1.8 × 9.807/1.83) = 4.2 rad/s (0.67 Hz), against TVC's "near 0.7 Hz (4 rad/s)".
- Right value: no published Falcon 9 figure. Confidence: high that the two lessons give different numbers for the same-size vehicle; low on which is nearer the real rocket.
- Replacement (TVC, near line 332): "But its first bending mode is near 2 Hz," → "But its first bending mode is near 2 Hz (the uniform tube of [vibrations and modes](lesson:vibrations-modes) gives under 1 Hz at this point in the flight, and real vehicles of this size sit at one to a few hertz; a lower mode would squeeze the window further),"

### D4. Falcon 9 first-stage mass at separation: 28 t, when 28 t is the course's landing mass

- The two examples:
  - `content/01-mechanics/04-momentum-impulse.md` (near line 169): "At separation the first stage (about 28 t, which is its empty structure with a little propellant still aboard)"
  - `content/05-structures/09-mechanisms.md` (near lines 91–92): example "Separating a stack the size of a Falcon 9", "At first-stage cutoff a stage of $28\,\text{t}$ separates from a $130\,\text{t}$ upper stage". Then (near line 98): "the empty booster does nearly all the backing away".
  - The same lesson's opening (near line 25) is about reusable boosters: "have to take the landing of a 28 t stage".
- The same stage at separation elsewhere:
  - `content/11-gnc/08-booster-recovery.md` (near line 286): "So about 40 t of extra mass at separation costs 5.3 t of payload". That is 25.6 + 41 ≈ 66.6 t.
  - `content/14-capstone/01-falcon9-case-study.md` (near line 320): "everything above the 28 t is propellant it must save for them, the reserve". That is 28 + 15.6 = 43.6 t.
  - `src/widgets/gnc/_gnc2-recovery.ts` (line 78): "asds: { h: 67_000, v: 2_280, gammaDeg: 30, down: 85_000, prop: 26_000". With `DRY = 25_600` that is 51.6 t; the RTLS start (`prop: 44_000`) gives 69.6 t.
  - The gravity-turn model keeps 10 t, so 36.6 t.
  - AUTHORING §9: "A landing first stage is ≈ 28 t."
- Assessment: 28 t is right for an expended stage (25.6 t dry plus about 2 t of residuals), but neither example says the stage is expended. It is exactly the course's landing mass, and the mechanisms example sits in a lesson about landing legs. A recovered stage carries 16–44 t more at separation.
- Confidence high (it's context, not arithmetic). Severity low–medium.
- Minimal replacements, keeping every number as it is:
  - momentum-impulse: "At separation the first stage (about 28 t, which is its empty structure with a little propellant still aboard)" → "At separation an expended first stage (about 28 t, its empty structure with a little propellant still aboard; one that flies home keeps tens of metric tons more)"
  - mechanisms: "At first-stage cutoff a stage of $28\,\text{t}$ separates" → "At first-stage cutoff an expended stage of $28\,\text{t}$ separates"
- Alternative, if mechanisms should show a recovered booster of 55 t: μ = 55 × 130/185 = 38.6 t, E = ½(38,600)(1.5)² = 43.5 kJ, total force 290 kN, ≈ 72 kN per pusher; v₂ = 55/185 × 1.5 = 0.45 m/s and the booster 1.05 m/s.

### D5. Average stage-1 I_sp of the same exemplar: 296 s (2,900 m/s) against 300 s (2,942 m/s) (nit)

- At 296 s:
  - `content/03-propulsion/05-staging.md` (near line 145): "(about 296 s) is an average over the burn"
  - `content/03-propulsion/04-delta-v-budgets.md` (near line 167): "| Average exhaust velocity, $v_e$ | about 2,900 m/s |"
- At 300 s:
  - `content/11-gnc/08-booster-recovery.md` (near line 255): "| Stage 1 | 411 t | 25.6 t | $300 \times 9.807 = 2{,}942\,\text{m/s}$ |"
  - `content/14-capstone/01-falcon9-case-study.md` (near line 179): "Now remember that 300 s was my judgment, not a measurement."
  - `src/widgets/capstone/_cap1-model.ts` (line 75): "isp1: 300"
- They differ by 1.4%, which is 55 m/s of stage-1 Δv at 15 t (3,796 against 3,851 m/s). Both are called averages or judgments. Confidence high.
- No change needed. Optionally add to booster-recovery after the table: "(staging used 2,900 m/s; the average is a judgment, and the case study shows what 5 s is worth)".

### D6. The gravity-turn figure's "approximate Falcon 9 figures" describe a lightened Falcon 9 (code and caption only; lowest)

- `src/widgets/flight/_flight2-ascent.ts`:
  - (line 16): "const STAGE1 = { thrustSL: 7_607e3, ispSL: 282, ispVac: 311, usable: 360_000, dry: 25_600 + 1_000 };"
  - (line 70): "+ payload + 10_000;"
  - (line 11): "a rounded two-stage Falcon-9-like launcher (public figures, approximate)"
- `src/widgets/flight/gravity-turn-ascent.tsx` (line 37): "(Non-rotating Earth, drag included, approximate Falcon 9 figures.)"
- `content/04-flight/06-ascent-trajectories.md` (near line 222): "The figure below flies a simplified Falcon 9 through a gravity turn"
- Against §9 and the lab (411 t propellant, 25.6 t dry):
  - Stage 1 is loaded with 370 t and has 26.6 t dry.
  - Liftoff is 508.1 t + payload, against 548.1 t + payload (−7.3%).
  - The flow is taken from the sea-level figures, 2,750.7 kg/s, which implies 8,389 kN in vacuum against the lab's 8,226 kN.
  - Liftoff T/W is 1.50 at the default 10 t, against the course's 1.41.
- Simulated, not displayed: max-Q is 23.7 kPa at T+49 s and 7.1 km, against the course's 30–35 kPa near 12 km at about T+70 s.
- The readouts the learner does see agree with the lesson (D1). In effect, the lighter load stands in for a landing reserve.
- Confidence high on the numbers. Severity very low: nothing visible contradicts the text.
- Replacement (comment, line 11): "The vehicle is a rounded two-stage Falcon-9-like launcher (public figures, approximate)." → "The vehicle is a rounded two-stage Falcon-9-like launcher (public figures, approximate). Stage 1 is loaded with 370 t, not 411 t, and keeps 10 t at cutoff, standing in for the propellant a recovered booster holds back, so cutoff comes near the 2.3 km/s and 38° of a real flight."
- Optional caption: "approximate Falcon 9 figures." → "rough Falcon 9 figures for a flight that recovers its booster."
- If the constants are ever changed instead, the default kick and the levelling law need re-tuning.

## Notation

- **T/W against F/W in the capstone.** `src/widgets/capstone/vehicle-workbook.tsx` labels its readouts "Liftoff T/W" (line 176) and "Upper-stage T/W at ignition" (line 140), and uses the same in its messages (lines 38–43). `content/14-capstone/06-capstone-design.md` writes "liftoff $F/W$ and $\mu_c$" (near line 429) and "$F/W = 1.45$" (near line 444), and §9 uses F for thrust. The glossary lists both as aliases. Suggest "F/W" in the workbook so the figure matches its lesson.
- **ε has two meanings in lessons read together.**
  - Structural coefficient: staging, capstone design (ε₁ ≈ 0.056, ε₂ ≈ 0.052), and glossary-prop-1, "For $\varepsilon = 0.08$ and $I_{sp} = 340\,\text{s}$".
  - Tilt from the vertical after the kick: ascent-trajectories (near line 173), "gets its kick $\varepsilon_0$ at time $t_0$".
  - The ascent lab's prerequisites are those two lessons. Each defines ε locally and §9 doesn't list it. Low priority; another letter in ascent-trajectories would remove the clash.
- **μ.** The mechanisms example uses μ for the reduced mass: "Start with the reduced mass, $\mu = 28\times130/158 = 23.0\,\text{t}$". It is defined there, but the same letter is §9's gravitational parameter and the control lessons' μ_c and μ_α. Low priority.
- **γ as flight-path angle** in the ascent lessons and the case study is always said, as §9 asks. Fine.

## Checked and consistent

Part 1, real launchers. The lessons name these only in passing; every number for them sits in AUTHORING §9.

- Atlas V 401 ≈ 10 t to LEO: radiators lesson ("an Atlas V 401 carries about 10 metric tons to low orbit") and §9 "≈ 9.8 t" (2 places). ULA gives 9,800 kg (200 km, 28.7°).
- Atlas V 401 liftoff ≈ 334 t: §9 only (1). A NASA datasheet gives 333.3 t.
- Parallel staging (4–5 places): Soyuz lights core and four boosters on the pad; Atlas V and Ariane 5 carry solid boosters; Falcon Heavy is three cores. Places: staging, glossary-prop-1, solid-hybrid, §9. All consistent; the 401 in §9 flies without boosters, while the 5xx versions carry up to five.
- Soyuz 2 ≈ 312 t and ≈ 4.1 MN (§9; 4 × 839 + 792 = 4,148 kN). Soyuz hot staging (starship-flight) and verniers (throttling table) are correct (3 places).
- Electron and Rutherford (2 places plus §9): electric pumps, batteries jettisoned in flight, and "under $10\,\text{kg/s}$" (25 kN/(311 × 9.807) = 8.2 kg/s), in engine-cycles.
- RL10 (3 places; engines reader): "about 450 s on Centaur, 465 s on Delta IV" (specific-impulse table), "450 to 465" (engine-cycles) and §9 ≈ 450 s on Centaur.
- RD-180 of the Atlas V at 311/338 s (4 places; engines): specific-impulse ×2, thermo-processes "about $3.0\,\text{km/s}$" (311 × 9.807 = 3.05), §9.
- Other engines in engine-cycles and combustion: Vulcain 2 on Ariane 5 is a gas-generator engine, as are RS-68 and Merlin; LE-9 ≈ 1.5 MN expander bleed; BE-4 on Vulcan burns methane. All correct.
- Single mentions, all correct: Titan II pogo, Titan III secondary injection, V-2 jet vanes, N1 differential throttling, early-Atlas verniers, Atlas and Centaur balloon tanks of about 1 mm, SpaceShipOne hybrid.
- Gemini 4 (June 1965, McDivitt, the spent upper stage of his own rocket, a Titan II) appears in rendezvous and the orbit-sandbox lab (2). Gemini 6A/7 and Gemini 12's sextant (1 each) are also correct.
- Not mentioned anywhere in content or widgets: Neutron, Delta II, Vega, Vulcan's vehicle figures, New Glenn or New Shepard, Proton, Zenit, H-II or H3 as vehicles, Long March, PSLV/GSLV, Pegasus, Minotaur, Antares, Firefly Alpha, Terran.

Part 2, the course's example vehicles:

- Ascent-lab vehicle: lab text (about 6 places), `_ascent-model.ts`, `_ascent-jax.ts` and `ascent-lab.tsx` all match §9 and each other.
  - Stage 1: 411 t / 25.6 t, 282/311 s, 7,607 → 8,226 kN ("7.6 MN on the pad to 8.2 MN in vacuum").
  - Stage 2: 107.5 t / 4.0 t, 981 kN, 348 s. Diameter 3.66 m.
  - Derived figures check: burn 152 s (411,000/2,697), vertical gravity loss 1,495 m/s, and AE1 6.11 m² = 9 × 0.68 m² from the thrust lesson.
- The 15 t exemplar's upper stage, 126.5 → 19 t for 6,470 m/s (4 places): rocket-equation, staging, the lab, and `_gnc1-ascent.ts` `UPPER` m0 126,500.
- Falcon 9 workbook model `_cap1-model.ts` (411/25.6/300 s; 107.5/4.0/348 s) matches the case study and booster-recovery tables (3).
- Capstone reference design (about 8 places in text, notes and model answer), recomputed from the `_cap2-vehicle.ts` defaults. Every stated figure is reproduced:
  - Stage 2: R 5.43, 58.6 t propellant, 3.23 t dry, 71.8 t. Stage 1: 271.6 t propellant, 16.0 t dry.
  - Gross 359.4 t; ε₁ 0.056 and ε₂ 0.052; F/W 1.447; length 50.9 m; μ_c 1.67.
  - Capacity 12.2 t without margin. Optimum split 34% (351.8 t), with 30–40% within about 1.2%.
- Falcon-9-like vehicle at max-q (3 lessons: rocket-stability, rocket-6dof, tvc-control):
  - Inputs: q 30 kPa, F 6,000 kN, I 1.5 × 10⁸ kg·m², l_cg 30 m, S 10.5 m², C_Nα 2.5, CP 15 m ahead.
  - Results: μ_c = 1.2, μ_α = 0.0788, t₂ = 2.47 s, floor 2√μ_α = 0.56 rad/s.
  - I matches a uniform 70 m rod of 357 t (1.46 × 10⁸). Slosh agrees (D3).
- Falcon 9 structure (5 lessons: beams, pressure vessels, buckling, vehicle-loads, vibrations): r 1.83 m, 4.7 mm wall (5 mm "effective" in vibrations), liftoff n 1.41, interstage about 130 t at roughly 4 g ≈ 5 MN (throttled, as the text says), 3.5 bar pressure relief.
- Landing-stage masses, each consistent in its context:
  - 28 t at touchdown: powered-descent, aero-forces, throttling, anatomy data, §9 (5).
  - 30 t at ignition, falling to 26 t: landing lab and `_landing-model.ts`.
  - 32 t, marked illustrative: `_gnc1-lander.ts` and `_gnc2-landing.ts`.
  - Thrust-to-weight at 40% throttle: 1.15 at 30 t and 1.23 at 28 t, both as stated.
- 9.4 km/s to LEO: about 20 places including figures and widgets. The budget table sums correctly: 7.67 + 1.60 + 0.15 + 0.25 − 0.29 = 9.38.

## Single-place errors noticed

- **AUTHORING §9, Ariane 5 ECA, "Lift-off thrust ≈ 15 MN".** ESA says: "Together the twin boosters delivered a thrust of 1300 tonnes at liftoff" (12.7 MN). The Vulcain 2 adds about 1 MN at sea level; ESA's 137 t is vacuum thrust. That makes ≈ 13.7 MN at liftoff, so 15 MN looks like the in-flight peak. Suggest "≈ 14 MN". Medium confidence. No lesson uses it.
- **AUTHORING §9, Electron, "Lift-off thrust ≈ 0.22 MN (9 × Rutherford)".** Rocket Lab's specification gives lift-off 190 kN and peak 224 kN; I read this in a search summary of the page, because the page refused automated fetches. Suggest "≈ 0.19 MN (≈ 0.22 MN peak)". Medium confidence. No lesson uses it.
- **capstone-design: the reference split.** The model answer's "split 42/58 between the stages" (near line 444) lies outside the band the lesson calls nearly optimal: "anything from 30% to 40% gives a liftoff mass within about a percent of the best" (near line 216). It also leans the opposite way to "a real booster is often given less $\Delta v$ than the optimum". The cost is +2.2% liftoff mass (359.4 against 351.8 t). It is probably deliberate, since the learner is asked to find the optimum. The model answer could add "(a little above the 34% optimum; a reusable booster would move it lower)". Low.
- **Newton's laws:** "leaving about 138 t of vehicle: the empty first stage, the second stage and the payload" (549 − 411) leaves about 1 t of payload. That contradicts the case study's point that 549 t can't include a full payload. This belongs to the Falcon 9 ascent reader (their #5).

## Could not settle

- The real Falcon 9 first bending frequency (D3): no published figure, so I used the course's own "one to a few hertz".
- How much propellant a real Falcon 9 booster keeps at separation (D4): no public figure. The course's own estimates run from 15.6 t to 44 t (from 41 t for a ship landing implied by the published payloads).
- Whether the ascent-lab simulator reproduces its stated cutoff window (2.7–2.9 km/s, 18–35°, 65–90 km): I didn't port that model, so I took the text as given. The physics points the right way.
- Electron's official specification page returned 403 to automated fetches; its figures above come from a search summary quoting it.
