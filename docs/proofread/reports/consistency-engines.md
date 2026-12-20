# Consistency check: engines and propellants

Report only: no file in the repository was changed. Each place is given as `file:line` plus an exact quote. The line numbers were current on 2026-12-19 at the end of the run, but files are being edited, so match on the quote. Every quote below was re-checked verbatim just before writing.

**Scope.**
- Every named engine: Merlin 1D and Vacuum, Raptor, RS-25, F-1, J-2, RL10, RD-180, RD-170, Rutherford, BE-4, Vulcain 2, RS-68, LE-9, AJ10/SPS, the LM engines, the solid boosters, and ion and Hall thrusters.
- Every propellant fact: I_sp ranges by family, densities, boiling points, mixture ratios, flame temperatures, exhaust molar mass, γ, c* and energy per kilogram.
- The course's standard kerosene chamber: 97 bar, 3,500 K, 22 g/mol, γ = 1.2.

Three sub-themes were checked by helpers, and their quotes were re-verified here:
- electric, cold-gas and monopropellant;
- solids, hybrids and storables;
- liquid-propellant physical properties.

**Totals.**
- About 120 facts compared, in roughly 600 places.
- 26 disagreements and 9 notation items.
- The pause came before the final sweep; what was not checked is listed at the end.

How sure I am: **high** means a computation or a primary source settles it; **medium** means the course is clearly inconsistent but which side to move is a judgment call.

---

## Disagreements (most serious first)

### 1. Merlin's minimum sea-level thrust: 338 kN, or ≈ 300 kN "and not 338" (medium-high)

**The propulsion lessons say ≈ 300 kN, because 40% throttle means 40% of chamber pressure:**
- `content/03-propulsion/15-throttling-gimbaling.md:120`: "For Merlin, $F_{SL} \approx 0.4 F_{vac} - p_a A_e \approx 0.4 \times 914 - 69 \approx 300\,\text{kN}$, and not 338."
  - Its opening at `:33` says "Forty percent of 845 kN is 338 kN." The note at :120 corrects this ("I cheated a little in the opening").
- `content/03-propulsion/07-nozzle-flow.md:218`: "so the Merlin's 40% throttle setting corresponds to roughly 40% of full chamber pressure."
- `content/03-propulsion/08-nozzle-performance.md:352`: "At 40% of full chamber pressure the exit pressure is down to about 0.26 bar".

**Later lessons and widgets use 338 kN (0.4 × 845) as the fact:**
- `content/11-gnc/04-powered-descent.md`:
  - `:35`: "roughly 40% of that, $338\,\text{kN}$."
  - `:143`: "For the Falcon 9 stage it's $338/275 = 1.23$."
  - `:226`/`:236`: "and at 40% ($338\,\text{kN}$)." with $F/m = 338/28$.
  - `:379`: "A 28 t Falcon 9 stage on one Merlin at 40% has $F/W \approx 1.2$."
- `content/11-gnc/05-landing-guidance.md:361`: "The Falcon 9's single Merlin at about 40% throttle, roughly 338 kN, still pushes harder than the 275 kN the empty stage weighs"
- `content/14-capstone/03-starship-flight.md:165`: "one Merlin at its lowest throttle, about 338 kN, still pushes harder than the empty 28 t stage weighs, about 275 kN"
- `content/11-gnc/glossary-gnc-1.yaml:213`: "has $F/W \approx 338/275 \approx 1.2$."
- `content/11-gnc/07-lab-landing.md:33`: "Even at 40% its thrust-to-weight ratio is about 1.15". This is 338/(30 × 9.81). With 300 kN it would be 1.02.
- Widgets: `src/widgets/gnc/_gnc2-landing.ts:27`, `src/widgets/labs/_landing-model.ts:34` and `src/widgets/gnc/suicide-burn-lander.tsx:55` all use `minThrottle: 0.4` × `fMax: 845` kN.

**The glossary hedges:** `content/03-propulsion/glossary-prop-3.yaml:214`: "one Merlin at minimum throttle gives roughly 300 to 340 kN at sea level."

**Which is right.**
- The physics in 07, 08 and 15 is right: throttling lowers chamber pressure, so vacuum thrust scales and the p_a·A_e penalty (69 kN) does not. That gives ≈ 300 kN, a T/W ≈ 1.09 at 28 t.
- At 0.26 bar exit pressure the nozzle is at the separation edge, so the true figure could sit a little higher. SpaceX does not publish what its 40% refers to. "≈ 300–340 kN" is the defensible statement.
- Both values keep the conclusion (it cannot hover). The contradiction is the explicit "and not 338" against later lessons that quote 338 as fact.

**Recommended fix, the lightest:** keep 338 as the course's round figure and stop the throttling note from contradicting it.
- `15-throttling-gimbaling.md:120`: "\approx 300\,\text{kN}$, and not 338. That's still more than the 275 kN the landing stage weighs, so the conclusion stands." → "\approx 300\,\text{kN}$, somewhat less than 338. Either is more than the 275 kN the landing stage weighs, so the conclusion stands, and later lessons keep the round 338 kN."
- `11-gnc/04-powered-descent.md:35`: "and the furthest it can be turned down is roughly 40% of that, $338\,\text{kN}$." → "and the furthest it can be turned down is roughly 40% of that, $338\,\text{kN}$ (nearer 300 kN at sea level, as the [throttling](lesson:throttling-gimbaling) lesson showed; we'll use the round figure)."
- Alternative: move everything to ≈ 300 kN. This changes the powered-descent worked example (h_ign 13.8 km becomes ≈ 35 km), the lab's 1.15 and three widgets. Not recommended.

### 2. Specific impulse of gridded ion thrusters (high; from the electric helper)

Lesson 14's table gives ion "≈ 3,000–4,000 s" and Hall "≈ 1,500–2,500 s". These places disagree with it:
- `content/03-propulsion/glossary-prop-1.yaml:82`: "hydrolox 420–465 s, ion engines 1,500–4,000 s." → "hydrolox 420–465 s, electric thrusters (Hall and ion) 1,500–4,000 s."
- `content/03-propulsion/glossary-prop-3.yaml:99`: "reaching exhaust speeds of 20 to 50 km/s at a very low thrust." → "reaching exhaust speeds of about 30 to 40 km/s at a very low thrust."
- `content/03-propulsion/14-electric-propulsion.md:268`: "That's an $I_{sp}$ of about 4,500 s, which is gridded-ion-engine territory." → "That's an $I_{sp}$ of about 4,500 s, just past the top of gridded-ion-engine territory."
- `content/12-comms/14-satellite-networks.md:399`: "With an ion or Hall thruster at $I_{sp} \approx 1{,}500\,\text{s}$" → "With a Hall thruster at $I_{sp} \approx 1{,}500\,\text{s}$"

**Evidence:**
- NSTAR gives more than 3,100 s (NASA/TM-2008-214986).
- NEXT-C peaks at 4,220 s (NASA fact sheet).
- 1,500 s is a Hall value.

### 3. Hydrazine monopropellant I_sp: 220–235 s in the text, 200–230 s in a problem (high; electric helper)

The four places that say 220–235:
- `14-electric-propulsion.md:50`: "≈ 220–235 s"
- `glossary-prop-3.yaml:128`: "giving roughly 220 to 235 s of $I_{sp}$ in vacuum."
- `03-specific-impulse.md:384`: "which leave the nozzle at about 220 to 235 s in vacuum."
- `03-specific-impulse.md:397`: "| Monopropellant (hydrazine) | n/a | 220–235 |"

The place that disagrees: `content/08-attitude/07-attitude-actuators.md:257`: "  isp: {range: [200, 230], step: 5}" (hydrazine thrusters).

**Right value:** 200–235 s. NASA's 2022 small-spacecraft state-of-the-art report says "200 – 235 seconds" for 1-N-class and larger thrusters. The 1 N MR-103G gives 202–224 s.

**Fix:** "220–235" → "200–235" and "220 to 235" → "200 to 235" in the four places. The minimal alternative is to change the problem to `[220, 235]`.

### 4. Hydrazine thruster gas "thousands of degrees" (high; electric helper)

- `14-electric-propulsion.md:63`: "the gas is thousands of degrees hot instead of 300 K".
- Decomposed hydrazine is about 860–1,660 K adiabatic, and about 1,100–1,250 K in real thrusters (MIT 16.522, lecture 12). Only bipropellants reach 3,000 K or more.
- **Fix:** → "the gas is 1,000 to 3,500 K instead of 300 K".

### 5. Number of turns of the low-thrust spiral to geostationary orbit (high; electric helper)

- `14-electric-propulsion.md:343` (alt text) and `content/03-propulsion/figures/electric-propulsion-spiral.svg:2` (title): "five turns are drawn where a real spiral makes hundreds."
- `electric-propulsion-spiral.svg:35`: "five turns of hundreds".
- **Evidence:** N = (v₁⁴ − v₂⁴)/(8πμa). I re-derived it: with 7.67 → 3.07 km/s at the lesson's 10⁻⁴ m/s², N ≈ 3,400 at constant acceleration, and ≈ 3,200 with the mass loss.
- **Fix:** "makes hundreds." → "makes a thousand or more." in both, and "five turns of hundreds" → "five turns of a thousand or more".

### 6. How much denser Falcon 9's chilled propellant is (medium-high; props helper)

- `content/05-structures/03-pressure-vessels.md:349`: "raises it a few percent".
- Against this, `06-thermal/05-cryogenics.md` says liquid oxygen at 66 K is "about 10%" denser, and its recap says "about 8 to 10% denser".
- **Right value:** the mixture density rises ≈ 7% (6.8–7.5%). This uses NIST liquid oxygen ≈ 1,252 kg/m³ at 66.5 K and RP-1 2.5–4% denser at −7 °C.
- **Fix:** "raises it a few percent" → "raises it by about 7%".

### 7. Solid-motor sea-level I_sp in a problem exceeds the lesson's own range (high; solids helper)

- `03-specific-impulse.md:167`: "isp0: {range: [230, 285], step: 1}". This is a sea-level stand, per its solution.
- Against the table: "| Solid (aluminized composite) | 240–270 | 265–295 |". The Shuttle SRB gives 242 s at sea level.
- **Fix:** → "isp0: {range: [230, 270], step: 1}". The problem id is unchanged.

### 8. Flame-temperature range: "3,500 to 3,800 K" against "3,000 to 3,800 K" (medium; my check and the solids helper)

The places:
- `content/03-propulsion/09-combustion.md:161`: "it holds the flame of every chemical rocket to around 3,500 to 3,800 K."
- `content/03-propulsion/glossary-prop-2.yaml:33` (long): "limits the flame temperature of every chemical propellant to roughly 3,500 to 3,800 K, with a flat peak near the [[stoichiometric-ratio]]."
- The same entry's short text at `:31`: "For rocket propellants it is about 3,000 to 3,800 K".
- The course's own hydrolox cases use 3,300 K: `06-compressible-flow.md:100` and `:205`, and `08-nozzle-performance.md:95`.

**Evidence:**
- Storables run at 3,265–3,395 K (Rocketdyne/JANNAF table).
- Hydrolox at O/F 5 is 3,349 K in the course's own equilibrium table (`_propb-chem.ts`).
- The peaks (the dissociation cap) are 3,680–3,830 K.
- So "3,500–3,800" is right only as a cap. Read as "the flame temperature", it excludes values the course uses.

**Fix (keeps the dissociation point and removes the clash):**
- 09: "it holds the flame of every chemical rocket to around 3,500 to 3,800 K." → "it holds the flame of every chemical rocket below about 3,800 K."
- glossary-prop-2 long: "to roughly 3,500 to 3,800 K, with a flat peak" → "to roughly 3,800 K at most, with a flat peak"

The helper's alternative is "3,000 to 3,800 K" in both places. That is also true, but it reads oddly as a dissociation limit.

### 9. NSTAR input power (high; electric helper)

- `14-electric-propulsion.md:212`: "The thruster took $P \approx 2.5\,\text{kW}$ at full power".
- `14-electric-propulsion.md:214`: "0.6 \times 2500}{30{,}400} \approx 0.10".
- **Right value:** the thruster takes 2.3 kW. 2.5 kW is what the power unit draws (NASA/TM-2008-214986). The measured thrust is 92 mN.
- **Fix:** "2.5\,\text{kW}" → "2.3\,\text{kW}", and "0.6 \times 2500}{30{,}400} \approx 0.10" → "0.6 \times 2300}{30{,}400} \approx 0.09".

### 10. Saturn V first-stage thrust: 35 MN against 33.9 MN (medium)

- `content/03-propulsion/01-thrust.md:386`: "The first stage of the Saturn V reached about 35 MN this way with five F-1 engines"
- Against `content/14-capstone/02-starship-architecture.md:359`: "| Saturn V | ≈ 33,900 (5 × F-1) |" and its problem case at `:374`: "Fe: 6770".
- AUTHORING §9 is itself loose. Its F-1 row says ≈ 6.8 MN (× 5 = 34 MN), but its Saturn V row says "≈ 35 MN (5 × F-1)" (`AUTHORING.md:690`).
- **Right value:** ≈ 34 MN. The F-1 is 1,522,000 lbf = 6.77 MN, and the S-IC 7.5–7.6 Mlbf = 33.4–33.9 MN.
- **Fix:** 01-thrust "reached about 35 MN this way" → "reached about 34 MN this way", and AUTHORING "≈ 35 MN (5 × F-1)" → "≈ 34 MN (5 × F-1)".

### 11. Spiral exhaust velocity "ten times" against "five to ten times" (high; electric helper)

- `14-electric-propulsion.md:341`: "and the spiral has ten times the exhaust velocity to set against its 20% more $\Delta v$" → "and the spiral has five to ten times the exhaust velocity to set against its 20% more $\Delta v$"
- `:343` caption: "but with ten times the exhaust velocity it uses far less propellant" → "but with five to ten times the exhaust velocity it uses far less propellant"
- `10-orbits/06-orbital-maneuvers.md` already says "five to ten times". By the course's own ranges it is 4.7–12.5 times.

### 12. Hall-thruster I_sp in a problem (medium; electric helper)

- In 14, problem propellant-saving says "a Hall thruster" but draws `isp: {range: [1500, 3000], step: 100}` (`14-electric-propulsion.md:81` or `:351`). Pick the instance under `dv: {range: [300, 2000], step: 100}`, because burn-duration has the same isp line.
- The stated range is "≈ 1,500–2,500 s" (14 table; glossary-prop-3).
- **Fix:** → `isp: {range: [1500, 2500], step: 100}`. The alternative is to widen the stated range to 1,500–3,000 s, since the 12 kW HERMeS/AEPS reach ≈ 3,000 s.

### 13. Glossary calls the best real chemical engines an energy ceiling (medium; electric helper)

- `glossary-prop-3.yaml:170`: "and $v_e$ cannot exceed about" (next line "4.5 km/s.").
- Against 03's ceiling of "about 520 s for hydrogen-oxygen" (≈ 5.1 km/s).
- **Fix:** "and $v_e$ cannot exceed about" → "and even the best (hydrogen with oxygen) reach only about".

### 14. Why Starship burns methane (low-medium; props helper)

- `09-combustion.md:265`: "and that's the main reason Starship was designed around it".
- The lesson it links, `14-capstone/05-mars-mission.md`, says "partly *because*". 02-starship-architecture lists other reasons first.
- **Fix:** → "and that's one of the main reasons Starship was designed around it".

### 15. Liquid I_sp range in the solid/hybrid comparison table (high)

- `content/03-propulsion/13-solid-hybrid.md:396`: "| $I_{sp}$, vacuum | ≈ 265–295 s | ≈ 310–450 s | ≈ 260–320 s |"
- Against hydrolox "420–465" in 03, 09 and glossary-prop-1 (×2), and RL10 "465 s on Delta IV".
- **Fix:** "≈ 310–450 s" → "≈ 310–465 s".

### 16. Kerolox sea-level I_sp range excludes the F-1 (medium-low)

- `03-specific-impulse.md:400`: "| Kerosene / oxygen ("kerolox") | 280–310 | 310–350 |"
- Against `01-mechanics/12-thermo-processes.md:299`: "from about $2.6\,\text{km/s}$ for the F-1" (≈ 265 s), and AUTHORING's F-1 "≈ 263 s sea level".
- The same row also lists RD-180 311 s.
- **Fix:** "| Kerosene / oxygen ("kerolox") | 280–310 |" → "| Kerosene / oxygen ("kerolox") | 260–310 |".

### 17. Rocket-equation range for hydrocarbon exhaust velocity (medium-low)

- `content/03-propulsion/02-rocket-equation.md:243`: "and engines burning kerosene or methane reach 3.3 to 3.7 km/s."
- Against kerolox vacuum 310–350 s = 3.04–3.43 km/s (03 table), and the Merlin 1D's 311 s = 3.05 km/s quoted in about 15 places.
- **Fix:** → "and engines burning kerosene or methane reach 3.0 to 3.7 km/s."
- Optionally, in the same paragraph, "a $\Delta v/v_e$ between 2 and 3." → "a $\Delta v/v_e$ of about 2 to 3.", since 9.4/3.0 = 3.1.

### 18. Starship propellant temperatures (low; props helper)

- `content/05-structures/05-materials.md:220`: "are liquid oxygen at about 90 K and liquid methane at about 112 K, so".
- These are boiling points; Raptor's propellants are subcooled.
- **Fix:** → "are liquid oxygen and liquid methane, loaded at or below their boiling points of about 90 K and 112 K, so".

### 19. γ of hot exhaust: "1.15–1.25" against the design lesson's effective γ 1.128 (low)

- `01-mechanics/11-thermo-gases.md:240` "about 1.15 to 1.25"
- `:359` "Hot combustion gas has $\gamma \approx 1.15$–$1.25$."
- `01-mechanics/glossary-mech-2.yaml:332` "roughly 1.15–1.25 for hot rocket exhaust."
- Against `03-propulsion/16-design-an-engine.md:82` "and $\gamma = 1.128$" (cases at `:116–117` give 1.128 and 1.121; `_propb-chem.ts` goes down to 1.12).

The design lesson's γ is an *effective* (shifting-equilibrium) value, and `:43` says "in our model, an effective $\gamma$". It never says why it is lower.

**Fix at 16:43:** "and, in our model, an effective $\gamma$." → "and, in our model, an effective $\gamma$, a little below the 1.15 to 1.25 of the hot gas itself because it also counts the heat the products give back as they recombine in the nozzle."

### 20. Methane–oxygen density "a little less" than water (low; props helper)

- `03-specific-impulse.md:409`: "and methane with oxygen a little less."
- Against 830 against 1,000 kg/m³ (17% less), and 09's "about 20% less dense than kerosene and oxygen".
- **Fix:** → "and methane with oxygen about a sixth less."

### 21. Monopropellant thrust range (low; electric helper)

- `14-electric-propulsion.md:50`: "1 N to hundreds of N".
- Against 03's example of Curiosity's descent stage, whose MR-80B engines give up to ≈ 3.1 kN each.
- **Fix:** → "1 N to a few kN".

### 22. Kerosene stoichiometric ratio 3.41 shown beside 3.42 (trivial)

- `09-combustion.md:186` table: "| Kerosene | 3.42 |". The derivation (48.0/14.03) and `11b-injection-ignition.md:422` ("st: 3.42") agree with it.
- `09-combustion.md:201` rich-gain case: "rst: 3.41". This value is displayed: "at the stoichiometric O/F of {{rst}}". The widget's `stoich: 3.41` agrees with it.
- **Fix:** in the 09:201 case, "rst: 3.41" → "rst: 3.42". T1 and M1 are unchanged to their precision.

### 23. Methalox exhaust molar mass 20 g/mol in a problem (trivial)

- `08-nozzle-performance.md:94`: "{prop: methalox, Tc: 3550, mm: 20}". In the course's own table this is O/F ≈ 2.9.
- Against `09-combustion.md:245`: "At their working mixture ratios … the hydrocarbons give $\mathcal{M} \approx 22$ to $23$". Raptor at 3.6 gives 3,678 K and 22.4.
- **Fix:** → "{prop: methalox, Tc: 3650, mm: 22}". This keeps methalox a few percent ahead of kerolox, as 03 says. Alternatively, leave it.

### 24. Methane surface tension (trivial; props helper)

- `14-capstone/04-orbital-refilling.md:330`: "  - {liq: liquid methane, rho: 423, st: 0.014}" → "st: 0.013".
- NIST gives 0.0129 N/m at the boiling point.

### 25. Burn-rate problem exceeds the stated 5–15 mm/s (optional; solids helper)

- `13-solid-hybrid.md:55`: "a: {range: [3, 8], step: 0.5}" gives up to 25 mm/s → "a: {range: [3, 5], step: 0.5}".

### 26. Cross-theme, for the vehicles agent (not verified here)

- `02-starship-architecture.md:374` problem case "mb: 2950" against its own table at `:359`, "≈ 2,970" (Saturn V mass), and against AUTHORING's 2,970 t.

---

## Notation

- **N1. Molar mass: M in mechanics, 𝓜 in propulsion (low).**
  - `11-thermo-gases.md` (e.g. `:278` "$M = 22\,\text{g/mol}$", `:291`, `:357`, `:361`), `12-thermo-processes.md:259, 283, 322` and `glossary-mech-2.yaml:272, 283, 285` use M.
  - Propulsion from 06 on uses 𝓜: 03, 06, 07, 08, 09, 11, 11b, 16, glossary-prop-1/2.
  - §9 reserves M for Mach and has no molar-mass row. `06-compressible-flow.md:42` announces the switch ("Molar mass, written $M$ in the thermodynamics lessons, is written $\mathcal{M}$"), so learners are told.
  - **Fix:** add to AUTHORING §9 "Molar mass | $\mathcal{M}$ | $M$ in the two thermodynamics lessons, before Mach appears". No lesson edit is needed.
- **N2. α means two reciprocal things (electric helper).** It is kg/W in 14 and glossary-prop-3, and W/kg in 13-systems/03 and glossary-systems.
  - **Fix:** in 14 (`:248`), "in W/kg turned upside down." → "in W/kg turned upside down (the systems lessons use $\alpha$ for the specific power itself; here it is the inverse)."
- **N3. "F = 2P/v_e" in 03 means jet power (electric helper).**
  - `03-specific-impulse.md:614`: "At fixed power, $F = 2P/v_e$." → "At fixed power, $F = 2P_\text{jet}/v_e$."
  - `:599`: "($F = 2P/v_e$)" → "($F = 2P_\text{jet}/v_e$)"
- **N4. "P_{jet}" against "P_\text{jet}".** Replace all "P_{jet}" with "P_\text{jet}" in `14-electric-propulsion.md` (5×) and `glossary-prop-3.yaml` (3×).
- **N5. Propellant mass written m_\text{prop} and m_{prop}.**
  - `14-electric-propulsion.md:252`: "m_\text{prop} + m_\text{power}" → "m_p + m_\text{power}".
  - `05-structures/03-pressure-vessels.md:332`: "\frac{m_{tank}}{m_{prop}}" → "\frac{m_{tank}}{m_p}" (props helper).
  - `05-structures/06-vehicle-loads.md` has "m_{prop}" too.
- **N6. Bulk density written ρ_prop instead of ρ_bulk (props helper).**
  - `05-structures/03-pressure-vessels.md:330, 332, 400`: "\rho_{prop}" ×5 → "\rho_\text{bulk}".
  - `14-capstone/06-capstone-design.md`: "\rho_\text{prop}" ×7 → "\rho_\text{bulk}".
- **N7. Latent heat written L instead of h_fg (props helper).** `11b-injection-ignition.md:309–344` has 14 uses, and `glossary-prop-inj.yaml:57` and nearby have 3. Replace L with h_fg; the helper's exact strings are listed in the next bullet. (11b also uses L* for characteristic length.)
  - In 11b:
    - "takes the [[latent-heat|latent heat]] $L$ with it, so the drop loses mass at $Q/L$." → "…$h_{fg}$ with it, so the drop loses mass at $Q/h_{fg}$."
    - "Set the loss equal to $Q/L$:"
    - "-\frac{2\pi k\,d\,\Delta T}{L}$$"
    - "$d\,\dot d = -4k\Delta T/(\rho_l L)$"
    - "-\frac{8k\,\Delta T}{\rho_l L} \equiv -K$$"
    - "and $L = 0.3\,\text{MJ/kg}$"
    - "where $B = c_p\Delta T/L$ compares"
    - "c_p(T - T_s) + L\right]$$"
    - "\frac{dT}{c_p(T - T_s) + L} ="
    - "\ln\dfrac{c_p\Delta T + L}{L}"
    - "$2\pi k\,d\,\Delta T/L = (2\pi k\,d/c_p)\,B$"
    - "we're back to $8k\Delta T/(\rho_l L)$."
  - In glossary-prop-inj:
    - "takes the latent heat $L$."
    - "-8k\Delta T/(\rho_l L)$"
    - "B = \frac{c_p\,\Delta T}{L}$$"
  - In each, L → h_fg.
- **N8. r used for two things (solids and props helpers).**
  - In `13-solid-hybrid.md:291, 294`, "$2\pi r L$" (core radius, while r is the burn rate) → "$2\pi(r_0 + w)L$". Only these two; the same string in 05-structures is a plain radius and is fine.
  - In `glossary-prop-3.yaml:74`, "$\dot r = a\,G_{ox}^{\,n}$" → "$r = a\,G_{ox}^{\,n}$".
  - In `11b-injection-ignition.md:240`, "(that's the Laplace pressure, $2\sigma/r$ with $r = d/2$)" → "(that's the Laplace pressure, $2\sigma/R$ for a drop of radius $R = d/2$)".
- **N9. Bond-number radius L in the prose, R in the problem (props helper).**
  - `14-capstone/04-orbital-refilling.md:343`: "Solve $\text{Bo} = \rho a R^2/\sigma$ for the acceleration $a$." → "Solve $\text{Bo} = \rho a L^2/\sigma$, with $L$ the tank radius, for the acceleration $a$."
  - "$$a = \frac{\text{Bo}\,\sigma}{\rho R^2} = " → "$$a = \frac{\text{Bo}\,\sigma}{\rho L^2} = "
  - Cosmetic: `glossary-prop-1.yaml:112` "1/\rho_\text{fuel}" → "1/\rho_f".

---

## Checked and consistent (facts and approximate number of places)

**Merlin and Raptor**
- Merlin 1D 845 / 914 kN: ≈ 12, including widgets and 9 × = 7,607 / 8,226 kN.
- Merlin I_sp 282 / 311 s: ≈ 15.
- Merlin Vacuum 981 kN, 348 s, 3,413 m/s, 287 kg/s, ε ≈ 165: ≈ 20.
- Merlin flow ≈ 300 (306) kg/s, total ≈ 2.8 t/s, exit speed 2.9 km/s, v_e 2.8 / 3.05 km/s: ≈ 10. 2,766 against 2,820 m/s is explained by 306 against 300 kg/s.
- Merlin ε ≈ 16 (4), p_e 0.66 / 0.7 bar (6), O/F 2.36 (4).
- Merlin p_c 97 bar / "about 100 bar" / 10 MPa: ≈ 15.
- Merlin: gas-generator cycle, pintle injector, TEA-TEB ignition, nine engines plus one MVac on Falcon 9.
- Raptor ≈ 2,300 kN, 327 / 350 / 380 s, ≈ 300 bar ("three times a Merlin's"), O/F 3.6, ≈ 700 kg/s (548 + 152), full-flow staged combustion, 33 on the booster and 3 + 3 on the ship: ≈ 15. Matches AUTHORING.

**Other named engines**
- RS-25: 1.9 / 2.3 MN; 366 / 452 s; 4.4 km/s; ≈ 200 / 206 bar; O/F 6.0; ε 69; 514 kg/s; 67–109% throttle and a ≈ 2/3 bucket; ≈ 8.5 min burn; HPFTP 35,000 rpm, ≈ 50 MW; three on the Shuttle. ≈ 20 places.
- RD-180: 311 / 338 s; 257–260 bar / 26 MPa; oxygen-rich staged combustion; swirl-coaxial injector. ≈ 8.
- RL10: ≈ 450 s on Centaur and 465 s on Delta IV; 40–45 bar; expander cycle; RL10B-2 ε 285; "100–200 kN" size class. ≈ 8.
- F-1: 6,770 kN; ≈ 2.6 km/s at sea level; gas generator; like-doublet injector and baffles; ≈ 2,000 test firings; 65 engines on 13 Saturn Vs. ≈ 8.
- Qualitative only, and consistent: J-2, Vulcain 2, RS-68 (gas generator, ablative nozzle); BE-4 (oxygen-rich staged combustion, methane); RD-170 (swirl coaxial); LE-9 (≈ 1.5 MN, expander bleed); Rutherford (< 10 kg/s, electric pumps; AUTHORING 25 kN / 311 s gives 8.2 kg/s); AJ10/SPS ≈ 7 bar; LM descent engine 10% throttle and pintle.

**Propellant families and energy**
- Vacuum I_sp: kerolox 310–350, methalox 350–380, hydrolox 420–465, storables 310–330, solids 265–295, cold gas ≈ 70, electric 1,500–4,000 s. Found in 03 (table, text, figure), 09, glossary-prop-1 (×2), the energy-ceiling SVG and the capstone widget limits: ≈ 30.
- Energy per kilogram and its ceiling: H₂/O₂ 13.4 MJ/kg → 510–520 s; methane ≈ 10 MJ/kg → 455 s; kerosene a little under 10 → 450 s; "about 10 / about 13" in 05-work-energy and 11-thermo-gases. 7 places.

**Exhaust gas, chemistry and the standard chamber**
- Exhaust 𝓜: hydrolox 12–14, hydrocarbons 22–23, against 11-thermo-gases' broader "20–25 / 10–14" (labelled indications); the "≈ 30% faster" of hydrogen. 03, 08, 09, 11 and the widget: ≈ 8 places.
- Stoichiometric ratios 3.99 / 4.0 (methane) and 7.94 / 7.9 (hydrogen): ≈ 10. Kerosene: see item 22.
- Best-I_sp O/F in the model: methane ≈ 3.5, kerosene ≈ 2.8, hydrogen ≈ 4.8. I recomputed these from `_propb-chem.ts` and got 3.4–3.6, 2.8 and 4.5–5.0.
- c*: 1,770 (illustrative kerolox chamber), "about 1,800" kerolox, 1,850 / 1,842 methalox, 2,300 and "2,200–2,400" hydrolox, 1,500 solid. 11b, 08, 16, 13, the widgets and glossary-prop-inj: ≈ 15. The model recomputes to 1,810 (kerolox at 2.36), 1,842 and 2,310.
- The standard chamber in 06, 07, 08, 11b, the SVGs and two widgets (≈ 25 places):
  - inputs: 97 bar, 3,500 K, 22 g/mol, γ 1.2, R 378;
  - throat: Γ 0.649, 0.055 m² (0.26 m across), 55 bar, 3,180 K, 1,200 m/s;
  - exit at ε 16: M 3.6, 1,520 K, 0.66 bar, 2,990 m/s;
  - c* 1,770; C_F 1.80 / 1.63 / 1.98 → 325 / 295 / 359 s.
- 12-thermo-processes uses 100 bar on purpose (1,625 K, 2,920 m/s); it is consistent because it says so.
- γ: 1.2 for exhaust and 1.4 for air in every problem; Γ 0.685 / 0.649; critical pressure ratio 0.528 / 0.564. Except item 19.
- p_0 = p_c and T_0 = T_c: stated wherever both appear (06:301, 07:203, 08:60, 12:235).
- I_sp is written I_{sp} everywhere (358 uses).

**Helpers' consistent lists, condensed**
- Electric: cold gas ≈ 70 s, Hall 1,500–2,500, electric 1,500–4,000, NSTAR 3,100 s, ideal xenon beam ≈ 40 km/s, Dawn figures, Starlink 170 mN / 2,500 s / 4.2 kW, mN/kW values, spiral 4.6 against 3.85 km/s.
- Solids and storables: solid vacuum 265–295 and storable 310–330 (now uniform); SRB 242 / 268 s, its composition and "more than 10 MN" (AUTHORING 12.5); solid density 1,750 / 1,800; storable bulk density 1,150 / 1,200 (both roundings of 1,161); burn-rate law; motor classes.
- Physical properties: LOX 1,141 (≈ 70 lines), LH₂ 70.8 / 71, RP-1 810, CH₄ 422–423, bulk densities 1,020 / 833 / 362; boiling points 90 / 20 / 112 / 77 K; h_fg 213 / 446 / 510; pump powers; ISRU numbers; boil-off; helium pressurant.

---

## Could not settle

- **What Merlin's "40%" refers to.** If it is sea-level thrust, 338 kN is right; if it is chamber pressure, ≈ 300 kN. SpaceX does not publish it (item 1).
- **Exit area of the illustrative chamber.** Throat 0.055 m² × ε 16 = 0.88 m², against the thrust lesson's A_e = 0.68 m² for the real Merlin. The authors chose deliberately not to compare these (07 frontmatter note). Real Merlin throat and exit figures would be needed to close them.
- **Chamber temperature of the illustrative chamber.**
  - 06 says Merlin's gas is "about 3,500 K". 09's equilibrium case gives 3,704 K / 22.76 g/mol at O/F 2.36 (150 bar).
  - √(T/𝓜) differs by only 1%, so c* is unaffected, and the lessons call the chamber illustrative.
  - A CEA run at 97 bar would settle whether to add a clause.
- **Flame temperatures** at real spacecraft-engine pressures and for AP/Al/HTPB: these need CEA (solids helper).
- **Starship's real propellant loading temperatures and densities, and its boil-off rate:** not published.
- **Starlink thruster originals:** only press reports were available. Also Goebel & Katz Table 1-1, and Dawn's exact Δv.
- **Estes C6-5:** "average thrust about 6 N" is the code's nominal value; certified data gives 4.7 N, seen in a search snippet only.

## Not yet checked (stopped when the pause came)

- **Raptor throttle range** against the Starship problems' throttle settings (03-starship-flight "{{thr}}%", "two engines at 60%"). This was the next check when the pause came.
- **Engine masses and engine thrust-to-weight:** only the Merlin's "roughly half a metric ton" (01-thrust) and the capstone's assumed T/W 120 were seen. No comparison across lessons.
- **Turbopump, cooling and injector numbers beyond those listed** (12-engine-cooling heat fluxes and wall temperatures; 11-turbopumps-feed heads; 11b L* and stay times). Only spot-checked.
- **Raptor version-specific figures** (Raptor 2 against 3) and any Starship engine-out or throttle statements in 14-capstone beyond those quoted.
- **Thrust and I_sp figures inside widgets other than those named** (the ascent, landing and nozzle-bench widgets were read only for the values quoted above).
- **AUTHORING §9's own vehicle table** against the lessons (Shuttle 30 MN, Ariane 5 15 MN, Electron 0.22 MN). These belong mostly to the vehicles agent; no lesson quotes them with numbers that I saw.
