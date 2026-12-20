# Consistency check: vehicles, missions, history and the test rocket

Status: **partial, paused at the coordinator's request (19 Dec 2026, about 21:15).** Nothing in the repository was changed.

How this was done: eight helpers each checked one family of vehicles and wrote a full report with every place, the evidence and exact replacement text. I checked the course's test rocket myself. The helper reports are the detailed record, and this file merges them. Where an item below says "replacement: see …", the exact text is in that helper report, under the same item:

- `docs/proofread/reports/consistency-vehicles-parts/falcon9-ascent.md`
- `docs/proofread/reports/consistency-vehicles-parts/falcon-recovery.md`
- `docs/proofread/reports/consistency-vehicles-parts/starship.md`
- `docs/proofread/reports/consistency-vehicles-parts/saturn-apollo.md`
- `docs/proofread/reports/consistency-vehicles-parts/shuttle-history.md`
- `docs/proofread/reports/consistency-vehicles-parts/other-launchers.md`
- `docs/proofread/reports/consistency-vehicles-parts/spacecraft.md`
- `docs/proofread/reports/consistency-vehicles-parts/constellations.md`

Line numbers were read at about 21:10 on 19 Dec. Other agents are editing these files, so the numbers will move. Find each place by its quote.

Counts: about 250 facts compared (about 35 of them on the test rocket); **31 disagreements**, plus 9 errors that appear in only one place and 10 notation points.

---

## Disagreements (most serious first)

### 1. GPS navigation-message data rate (a problem generates a false fact)
- `content/12-comms/12-gnss.md:162`, problem `gps-ebn0`: `Rd: {choice: [50, 100]}`. Half the variants give GPS a 100 bit/s navigation message.
- Everywhere else in the GNSS lesson and its glossary: 50 bit/s.
- **Right value: 50 bit/s** for the legacy L1 C/A NAV message (IS-GPS-200). Very sure.
- Replacement: `Rd: 50` (adjust the prompt if it interpolates `{{Rd}}`). See constellations.md D1.

### 2. A ground station "transmits" at 8.4 GHz (a downlink frequency)
- `content/12-comms/09-deep-space-network.md:275`, problem `doppler-v`: `fg: {choice: [2.1, 7.2, 8.4, 34.5]}`, with a prompt that begins "A station transmits…".
- The lesson's own band table: X-band uplink 7.2 GHz, downlink 8.4 GHz.
- **Right:** a DSN station transmits at 7.2 GHz in X band. 8.4 GHz is spacecraft-to-Earth. Very sure (DSN 810-005).
- Replacement: `fg: {choice: [2.1, 7.2, 34.5]}`. See constellations.md D2.

### 3. Number of engines on the Saturn V's second stage
- `content/11-gnc/03-ascent-guidance.md:327`, problem `engine-out-tgo`: "hydrogen-fueled second stage, like the Saturn V's, with ${{n}}$ engines" with `n: {choice: [4, 5]}`.
- Everywhere else: the S-II had five J-2 engines.
- **Right: five.** Very sure (NASA SP-4206).
- Replacement: `n: 5`, or keep the choice and change the prompt to "…with ${{n}}$ engines of ${{F1}}\,\text{kN}$ each (the Saturn V's had five)". See saturn-apollo.md D1.

### 4. Falcon 9 forward-recovery cost: the problem and the text give different answers
- `content/14-capstone/01-falcon9-case-study.md`, problem `forward-recovery-cost` (dvr 900–1,700 m/s, tolerance 0.04). At dvr = 1,300 the problem's formula gives **2.53 t**, but the text's worked figure is "about 2.3 t". The solution also says "close to the rule of 1/7 to 1/8", while the problem itself gives about 1/6.
- **Right:** use the problem's own model, which is the stated one, and reword the text and solution to match. Sure (arithmetic).
- Replacements: see falcon9-ascent.md D1.

### 5. Falcon 9 mass at first-stage burnout
- `content/05-structures/07-vibrations-modes.md:158`: "At burnout the stack has a mass of about $155\,\text{t}$".
- AUTHORING §9 (liftoff ≈ 549 t, first-stage propellant 411 t) and the staging and ascent lessons give 549 − 411 = **138 t**.
- **Right: about 138 t.** Very sure (§9 arithmetic).
- Replacement: "about $138\,\text{t}$", and carry it into the frequency: "$0.70\sqrt{549/138} = 1.4\,\text{Hz}$" (falcon9-ascent.md D4 has the full sentence).

### 6. Mass of a Falcon 9 first stage at separation
- `content/01-mechanics/04-momentum-impulse.md:169`: "At separation the first stage (about 28 t, which is its empty structure with a little propellant still aboard)".
- `content/05-structures/09-mechanisms.md:92`: "At first-stage cutoff a stage of $28\,\text{t}$ separates from a $130\,\text{t}$ upper stage".
- Against these: the booster-recovery and Falcon 9 case-study lessons. A stage that will be recovered separates with its landing reserve, **about 45–70 t**. 28 t is the mass it lands with.
- **Right:** 28 t holds only for an expended stage. Sure.
- Replacements (two options, both written out in falcon-recovery.md D1): say "on a flight where the stage is expended", or use about 60 t and redo the momentum numbers.

### 7. Peak deceleration of the Space Shuttle on reentry
- `content/04-flight/08-reentry.md:442`: "| Space Shuttle | of order 1 | within about 3 g |".
- The entry-guidance lesson flies a drag profile of about 1 g, rising to about 1.5 g.
- **Right: about 1.5 g as flown.** The STS-3 flight report gives a 1.6 g peak, and NASA SP-407 says "less than 1.5g during a typical reentry". Sure.
- Replacement: "| Space Shuttle | of order 1 | about 1.5 g |". See shuttle-history.md D1.

### 8. Starship's belly-first ballistic coefficient
- `content/04-flight/08-reentry.md:464–466`: reference area "a few hundred m² (assume 300)", $C_D$ 1.3, "about 380 kg/m²", and from those "15 times lower", "$H\ln 15 \approx 19$ km" and "$\sqrt{15} \approx 3.9$". Nose-first: "about 5,900 kg/m²".
- The starship-flight lesson gives β ≈ 280–300 kg/m² belly-first, about twenty times below nose-first. The aero-forces lesson gives 300.
- **Right:** β ≈ 300 kg/m². Sure that the lessons should agree. The physical value is uncertain to about ±30%.
- Replacements (starship.md D1): area 450 m², $C_D$ 1.1, β ≈ 300, 20×, 21 km, 4.5. Also starship-flight's "about 5,900, which is the same ship nose-first" becomes 5,500.

### 9. Propellant left in Starship after the baseline refilling mission
- `content/14-capstone/04-orbital-refilling.md:79`: "…with 50 t of propellant left".
- The lesson's own baseline elsewhere is 15 t, and its model gives about 29 t.
- **Right:** recompute from the lesson's model, which gives about 29 t. The ratio in the text becomes "nine → fifteen". Sure (arithmetic).
- Replacements: see starship.md D3.

### 10. Falcon 9 landing burn: how fast and how high at ignition
- `content/04-flight/02-aero-forces.md:30`: "by the time it's a few kilometers above the sea it's down to roughly 300 m/s".
- The booster-recovery simulation says the entry burn takes it "about 1.4 km/s to about 0.4 km/s", and its terminal-fall figure is about 557 m/s at 4 km.
- `content/11-gnc/05-landing-guidance.md`: the landing burn starts when "it's a kilometer or two up".
- **Right:** about 280–320 m/s at 4–5 km, so aero-forces is correct. Webcast telemetry: CRS-12 318 m/s at 4.7 km; Iridium NEXT-8 279 m/s at 4.2 km. Fairly sure.
- Replacements: see falcon-recovery.md D2.

### 11. Saturn V liftoff thrust
- `content/03-propulsion/01-thrust.md:386`: "reached about 35 MN this way with five F-1 engines". AUTHORING §9's vehicles table also says ≈ 35 MN.
- §9's engines table: F-1 ≈ 6.8 MN, so 5 × 6.8 = 34 MN. The starship-architecture table: 33,900 kN.
- **Right: about 34 MN.** NASA SP-4029 gives 33.4–33.9 MN by flight. Sure.
- Replacement: "about 34 MN" in thrust.md and in the §9 vehicles row. See saturn-apollo.md D2.

### 12. Saturn V liftoff mass in a problem
- `content/14-capstone/02-starship-architecture.md`, problem `liftoff-tw`: `mb: 2950`; recap "about 1.17 for Saturn V".
- §9 and the lesson's own (edited) table: 2,970 t, T/W 1.16.
- Replacements: `mb: 2970` and "about 1.16". See saturn-apollo.md D3.

### 13. Molniya perigee altitude
- 500 km: the conic-orbits and keplers-equation lessons, and the two-body lesson (≈ 520 km). The keplers-equation worked numbers are built on 500 km ($r_a/r_p = 6.7$, e ≈ 0.74).
- 600 km: `content/10-orbits/11-orbit-zoo.md:46` "| [Molniya](term:molniya-orbit) | 600 → 39,800 km |", the orbit-zoo figure and its alt text, and glossary-orbits-3.
- Both values are real (operational perigees ran from about 500 to 600 km). **Choose 500 km**, because changing the keplers-equation lesson would cascade through its worked iteration. The half-sidereal-day period gives a = 26,554 km, and with a 500 km perigee the apogee is about 39,850 km.
- Replacements: orbit zoo "500 → 39,900 km", with the same change in the figure, its alt text and glossary-orbits-3.
- Note: the two helpers recommended opposite fixes. This choice is mine.

### 14. Eclipse time for the ISS
- `content/06-thermal/03-radiation-space.md:319`: "spends about a third of each 92-minute orbit in the Earth's shadow, around 35 minutes for the ISS".
- The spacecraft-systems lesson: up to 39%, 36 min.
- **Right:** the longest eclipse at about 410 km is about 36 min, which is 39% of the orbit. Sure.
- Replacement: "can spend up to two fifths of each 92-minute orbit in the Earth's shadow, about 36 minutes for the ISS." See spacecraft.md D1.

### 15. Flight computer rate and loop delay for the test rocket (my check)
- `content/09-control/09-digital-control.md`: "A hundred times a second it reads the gyro", and "at 100 Hz … delay 1.5T = 15 ms … the reason the TVC loop designer starts with 15 ms of delay".
- `content/09-control/12-tvc-control.md`: 15 ms of loop delay; its table says "(10 Hz, 15 ms)".
- The servo lab: "Arduino at 100 Hz".
- Against these: `content/09-control/13-lab-tvc-hopper.md:58`: "there's a computing delay of 20 ms". Its simulator `src/widgets/labs/_hopper-sim.ts` runs the controller at 50 Hz (`TS = 0.02`, `DEFAULT_CONFIG … delay: 0.02`), and the delay slider moves in 20 ms steps.
- **Right:** both can stand if the lab says so. The flight computer is 100 Hz everywhere in the lessons; the simulator runs at 50 Hz.
- Replacement in the lab: "there's a computing delay of 20 ms (the simulator runs its controller 50 times a second, half the rate of the flight computer in [digital control](lesson:digital-control), so its delay comes in whole 20 ms steps)".

### 16. First bending mode of the Falcon-like vehicle
- `content/09-control/12-tvc-control.md`: "First bending mode … ≈ 2 Hz (≈ 13 rad/s)".
- The vibrations-modes lesson's uniform-tube model gives about 0.85 Hz at max-q. On that figure the TVC "window" factor is about 2, not about 4.
- Replacement: add a parenthetical that 2 Hz is the stiffer, near-burnout value. See other-launchers.md D3.

### 17. Falcon 9 first-stage burn time
- The text says "about 160 s" in one place. The delta-v-budgets lesson implies about 182 s, and the burn-time entry in glossary-prop-1 implies about 200 s.
- About nine other places say about 150 s, or "two and a half minutes".
- **Right:** MECO comes about 2:30–2:40 after liftoff. Fairly sure.
- Replacement: "shuts down about two and a half minutes after liftoff". Places and texts: falcon9-ascent.md D5.

### 18. Who navigated Apollo
- `content/09-control/11-kalman-filter.md:37`: "a version of it was navigating Apollo to the Moon".
- The inertial-navigation lesson: Apollo's navigation "came mainly from radio tracking".
- **Right:** ground radio tracking was primary. The onboard Kalman filter was the backup.
- Replacement: "…was riding to the Moon in Apollo's onboard computer." See saturn-apollo.md D4.

### 19. Starship figures that disagree inside the capstone
All in starship.md:
- **D4:** the flight-path angle at staging is 30° in one place and 35° in another. Use 30° and "1.5 cos 30° ≈ 1.3 km/s".
- **D5:** delta-v to orbit is 9.5 km/s in starship-architecture and 9.4 km/s in orbital-refilling. Replacement in refilling: "less than the 9.5 km/s the architecture lesson budgeted".
- **D6:** payload is 130 t and 115 t in starship-architecture. Add a linking sentence.
- **D7:** catch precision is "about a meter" in starship-landing and "a few meters" in booster-recovery. Replacement: "within about a meter".
- **D8:** glossary-capstone-1 (and §9) says "first version … ship about 1,200 to 1,500 t", but 1,500 t is version 2 (2025).
- **D2** (blended I_sp 365 vs 370) was already fixed by another agent at 21:01.

### 20. Ideal delta-v of Falcon 9
- The staging lesson gives 10.3 km/s (average I_sp 296 s). The ascent lab gives 10.5 km/s (vacuum 311 s).
- Both are right for their own assumptions. Add a clause naming the I_sp used. See falcon9-ascent.md D2.

### 21. "0.13 t per metric ton at staging"
- The case-study recap and the booster-recovery rule give this as a constant. It is the average over about 40 t; the first tonnes cost about 0.16, and the case study's own 15.6 t reserve gives 0.147.
- Replacements: see falcon9-ascent.md D3.

### 22. Hand-over at staging in the ascent lab
- The lab says 2.7–2.9 km/s at 18–35°. A real Falcon 9 stages at about 2–2.5 km/s and 30–40°.
- The lab burns all 411 t with nothing kept for recovery. Add a sentence saying so. See falcon9-ascent.md D6 and other-launchers.md D1.

### 23. Does the 25.6 t dry mass include the legs?
- The staging table says "landing legs included".
- The booster-recovery lesson (near line 286) says "the legs and grid fins add a few metric tons of dry mass".
- Replacement: see falcon9-ascent.md D7.

### 24. Entry-burn speed band in the booster-recovery recap
- `content/11-gnc/08-booster-recovery.md:368`: "entry (about 0.25–1 km/s)".
- Its own body and the real return-to-launch-site profile give about 0.5–1 km/s.
- Replacement: "entry (a few hundred m/s to about 1 km/s)". See falcon-recovery.md D3.

### 25. Size of the landing site
- `content/05-structures/09-mechanisms.md:273`: "to a landing site a few meters across".
- The other places give a drone-ship deck of about 50 m.
- Replacement: "a few tens of meters across". See falcon-recovery.md D4.

### 26. Falcon 9 thrust-to-weight on one engine, near empty
- The caption of `src/widgets/gnc/suicide-burn-lander.tsx` gives F_min/W 1.35 "near empty", from the 25.6 t dry mass.
- The powered-descent text gives 1.2 at 28 t.
- Replacement: caption "…at its 25.6 t dry mass)". See falcon-recovery.md D5.

### 27. "Approximate Falcon 9 figures" in the gravity-turn figure
- `src/widgets/flight/_flight2-ascent.ts` uses `usable: 360_000`, `dry: 25_600 + 1_000` and a 10 t reserve: a lightened Falcon 9.
- The caption calls these "approximate Falcon 9 figures", while §9 gives 411 t of propellant.
- Replacements for the comment and caption: see other-launchers.md D6.

### 28. How much Earth's rotation saves on a launch from Florida
- −0.29 km/s: `content/03-propulsion/04-delta-v-budgets.md:299` table "| Earth rotation | 0 to −0.46 | −0.29 |", its text and notes, and `content/03-propulsion/figures/delta-v-budgets-map.svg:18` "Earth's rotation −0.29".
- 283 m/s: the launch-windows lesson.
- **Right: −0.28.** The two differ by just over their rounding. Change to −0.28, or explain the difference. See spacecraft.md D2.

### 29. Test rocket's pitch inertia over the burn (my check; low)
- `content/09-control/12-tvc-control.md:373`: "pitch inertia from very roughly 11,000 to 7,500 kg·m² (assumed values around the mid-flight figure of 9,000)". Its table gives full-thrust μ_c ≈ 8 → 12 and hover ≈ 5.4 → 4.7, consistent with those assumptions.
- `content/08-attitude/04-inertia-tensor.md`, problem `hopper-wet-dry`: the uniform-rod model gives 10,667 wet and **6,400** dry, and "about 1.7 times more responsive".
- `content/09-control/13-lab-tvc-hopper.md` holds I = 9,000 constant: "μ_c has fallen to … 3.9" at 1,200 kg.
- Each lesson states its own assumption, so this is a soft disagreement.
- Optional replacement in TVC: "from very roughly 10,700 to 6,400 kg·m² (the uniform-rod estimate from [the inertia tensor](lesson:inertia-tensor))". The table then becomes full thrust 8.4 → 14, and hover 5.5 → 5.5 (in the rod model hover μ_c does not depend on mass).

### 30. Starlink shell altitude
- The orbit-zoo and satellite-networks lessons give 550 km.
- SpaceX is lowering about 4,400 satellites from 550 km to about 480 km during 2026.
- Add a dated clause. See constellations.md D4.

### 31. Voyager 1's distance
- `content/12-comms/08-link-budget.md:30`: "160 times farther" from the Sun.
- It is now about 170 AU; one light-day was reached on 18 Nov 2026.
- Replacement: "more than 160 times". See spacecraft.md.

---

## Errors found in only one place

- **Shuttle tile porosity:** "about 90% air" in `content/06-thermal/figures/thermal-protection-tile.svg:42` and the lesson notes. LI-900 is about 94% air (144 vs 2,200 kg/m³). See shuttle-history.md.
- **Gateway orbit:** "roughly 3,000 km over the Moon's north pole". The NRHO perilune is about 1,500 km. See saturn-apollo.md.
- **AUTHORING §9, Ariane 5 ECA:** "≈ 15 MN" should be ≈ 14 MN (about 13.7 MN at liftoff).
- **AUTHORING §9, Electron:** "≈ 0.22 MN" should be ≈ 0.19 MN at liftoff (0.22 MN is the peak). See other-launchers.md.
- **Capstone design:** the model answer's 42/58 split lies outside its own 30–40% band. See other-launchers.md.
- **Starship-flight:** the nose-first β "about 5,900" should be 5,500. See starship.md.
- **Booster recovery:** "Peak heating and peak dynamic pressure come tens of kilometers up" should be "ten to twenty kilometers up". See falcon-recovery.md.
- **Starship I_sp rounding:** "365 × 9.807 = 3,579" should use 9.80665. See starship.md.
- **Atmosphere lesson (Kármán line):** "The Station has that speed" gives 7.8 km/s, against the ISS's 7.67 km/s. See spacecraft.md.

## Notation (against AUTHORING §9)

- **ε** has three meanings: the structural coefficient (staging), the nozzle area ratio, and the kick tilt ε₀ (ascent trajectories).
- **ψ, T/W and F/W** are all used for thrust-to-weight. The workbook says T/W; the lesson says F/W.
- **μ** is used for reduced mass in mechanisms, but §9 reserves it for the gravitational parameter (control lessons also use μ_c and μ_α).
- **β** has three meanings: launch azimuth (launch-windows, glossary-orbits-2), ballistic coefficient, and the beta angle. reference-frames writes the azimuth as A_z.
- **Starship capstone symbols:** in starship-landing, e is both the base of the natural log and a sideways error (use Δx). In orbital-refilling, P is both a tanker load and a probability (use pⁿ). Tank radius is L in one place and R in another; T_c and T are used for the same quantity.
- **Max-Q** is written "max-q" in lower case in many lessons, but the glossary term is "Max-Q".
- **Thousands separators:** `content/10-orbits/16-lab-orbit-sandbox.md` writes "20 200 km" and "35 786 km" with spaces; the rest of the course uses commas.
- **Unit dot:** `content/02-math/08-state-space.md` writes `kg\,m^2`; elsewhere it is `kg·m^2`.
- **Starship stack:** starship-landing's "a stack of about 5,000 t" should name the version.
- **GNSS band letters:** the band-letter limits mix IEEE and satellite usage. See constellations.md.

## Checked and consistent (number of places compared)

**Test rocket (my check):**
- Wet and dry mass 2,000 / 1,200 kg (≈ 15 places).
- Thrust 30 kN (≈ 30) and throttle 40–100% (≈ 12).
- I_sp 250 s and v_e 2,452 m/s (≈ 6).
- 8 m long, 1.2 m across (≈ 6). 1.6 t at mid-flight (3).
- Pitch I 9,000 kg·m² (≈ 15). Cylinder estimates: roll 290, pitch 8,700, within 4% (3).
- Lever arm 3.0 m (≈ 15) and gimbal limit ±8° (≈ 10).
- Actuator 10 Hz and τ_a 16 ms (≈ 8).
- μ_c = 10 s⁻² (≈ 15).
- PD design ω_n 3, ζ 0.7 → 0.9 / 0.42 s (≈ 6), with poles −2.1 ± 2.14j (4).
- Frequency-domain check: ω_c 4.63 rad/s, PM 65°, delay margin 246 ms (2).
- TVC design 4.0 / 0.84 s, ω_n 6 (4); servo lab 3.6 / 0.84 s (same poles, no air).
- TVC ω_c 9 rad/s, PM 46°, gain margins ×8 and ×10 (2); digital-control PM 62° (1).
- μ_α 0.77 s⁻² at 50 m/s, t₂ 0.8 s (4); μ_α 4 in a 115 m/s dash, t₂ 0.35 s (4).
- Point of no return 20° (2).
- Torque at full deflection 12.5 kN·m, 1.39 rad/s² (3); 1,570 N·m per degree (2).
- Jet damping 180 N·m per rad/s (1).
- Hovering: 19.6 kN, 65%, 8 kg/s (4). Cannot hover below 1,223 kg, i.e. needs 39% at dry (3).
- Landing-example masses 1,500 / 1,700 / 1,900 kg, all inside 1,200–2,000 (3).
- Inner / outer loop bandwidths 1–2 Hz and 0.1–0.3 Hz (2).
- `_hopper-sim.ts` H1 constants against §9 (all match).

**Vehicles (helpers):**
- Δv to LEO 9.4 km/s (≈ 20 places).
- GPS: 20,200 km (14), 24 satellites, 6 planes, 55°; L1 and C/A code; processing gain; DOPs.
- Starlink shells; DSN; Voyager link budget.
- Starship flight history: Flight 5 catch on 13 Oct 2024 through Flight 15 on 13–14 Nov 2026.
- Falcon-like max-q vehicle: μ_c 1.2, μ_α 0.079 (6-DOF, TVC, capstone).
- Capstone reference design and ascent-lab constants.
- History credits and dates: Goddard 1926; New York Times 1920 and 1969; Hohmann 1925; Kepler 1602/1609/1619; Lambert 1761; Kálmán 1960; Shannon 1948; Mars Climate Orbiter September 1999; Gemini 4 June 1965; and others.
- Each helper report lists its own, with counts.

## Could not settle

- **Falcon 9 first-stage figures:** real dry mass (about 22.2 t?); reusable payload 17.5 or 18.5 t; second-stage thrust 981 or 934 kN; bending frequency. See falcon9-ascent.md.
- **ISS period, 92.4 or 92.6 min:** depends on the Earth radius used. Handed to the constants checker.
- **Falcon 9 row in the starship-architecture table:** "≈ 571 t, T/W ≈ 1.36" (and `mb: 570`) against §9's 549 t and 1.41. It matches 549 t plus 22.8 t of payload. If so, the column should say "with payload".
- **Problem `critical-gain` in `content/02-math/08-state-space.md`:** a ranges over 1–6 s⁻² and is labelled "the test rocket … flying through air". a = 5–6 needs about 130–140 m/s. No lesson states the test rocket's top speed, so this is not a strict disagreement.
- **Engine lag:** the PID lab's optional "Engine lag 0.25 s" (`src/widgets/labs/pid-lab.tsx:237`) against the TVC-lab simulator's `tauF: 0.1`. The PID-lab lag is a demonstration switch. I did not check whether the TVC-lab text states 0.1 s as the engine's real lag.
- **Tilt limit:** the landing lab (`content/11-gnc/07-lab-landing.md:35`) says "the thrust can point at most 30° from vertical". The TVC lab's position loop clips the commanded tilt at 15° (`THETA_MAX`). These look like different limits (a guidance pointing cone and a controller clip). A sentence in either lab would stop a reader taking them as the same.

## Not yet checked (paused)

**Test-rocket widgets.** Defaults not compared against the lessons:
- `src/widgets/control/tvc-loop-designer.tsx`: expect Kp 4, Kd 0.84, 10 Hz, 15 ms, μ_α 4.
- `src/widgets/control/sampled-pitch-loop.tsx`
- `src/widgets/control/loop-bode-margins.tsx`: expect a 60 ms default, μ_cKp 9, μ_cKd 4.2.
- `src/widgets/control/lqr-pitch-designer.tsx`: does it give K ≈ [4.48, 1.05, 0.15] for weights of 2°, 30°/s and 8°?
- `src/widgets/control/pole-placement-pendulum.tsx`
- `src/widgets/attitude/pitch-plane.tsx`
- `src/widgets/propulsion/gimbal-mount.tsx`, `_gimbal-mount-model.ts`, `_gimbal-mount-art.ts`
- `src/widgets/labs/landing-by-guidance.tsx`, `landing-optimiser.tsx`, `_landing-model.ts`, `_landing-disp.ts`, `_hopper-jax.ts`
- `src/widgets/gnc/_gnc1-lander.ts`, `_gnc2-landing.ts`, `bang-bang-landing.tsx`, and the test-rocket preset of `suicide-burn-lander.tsx`
- `src/widgets/electronics/_e6-gimbal-sim.ts` beyond its header comment
- `MC_SPREAD` in `_hopper-sim.ts` against the lab's table: σ 4°, 1,600–2,000 kg, wind ±10, gust ±18, bandwidth ×0.5–1.5.

**Test-rocket figures (SVG):** `content/11-gnc/figures/landing-guidance-divert.svg`, `gnc-architecture-loop.svg`, `content/09-control/figures/transfer-functions-reduction.svg` and `lab-tvc-hopper-cascade.svg` were not read.

**Test-rocket sensor figures:** not cross-checked. These include the PID lesson's gyro noise (0.02° at 50 Hz), IMU noise in the labs, the 5 °/h MEMS bias in angular-velocity kinematics, and any altimeter or GPS figures.

**Old name "Hopper H-1":** the grep for it in reader-visible text was interrupted and not run. So far it has been seen only in code comments (`pid-step-explorer.tsx`, `_e6-gimbal-sim.ts`). "hopper" lines in `05-lab-pid-tuning.md` (near line 228) and `21-lab-servo-gimbal.md` (near line 549) were not inspected.

**Vehicle items the helpers left open:** each helper report's own "Could not settle" section. The vehicles covered only lightly were SLS (in the Saturn V report), New Glenn, Vulcan, Delta IV and Long March (one mention each in other-launchers.md), and Buran / Energia / N1.

**Re-checking:** the quotes above were re-read at about 21:10. Other agents may have changed them since.
