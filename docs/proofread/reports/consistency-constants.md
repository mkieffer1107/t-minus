# Consistency check: constants, planetary data, standard numbers, notation

Report-only (BRIEF4). No repository file was changed. Work was split into ten slices, each searched across all of `content/` and `src/widgets/` (lessons, problems with their `params`/`cases`/`derived`, glossaries, figure SVGs, widget code, the built-in constants in `src/core/expr.ts` and `src/widgets/lib/math.ts`), plus my own check of the fundamental constants. The full evidence for every item (every place as file + exact quote, the right value and its source, and the exact old → new replacement text) is in the slice sections appended below; this top part ranks the findings across slices. Quotes were checked against the live files at about 20:50–21:10 local; other people were editing at the same time, so search by quote, not line number.

**Totals:** about 450 facts / symbol families compared; **39 value disagreements** (none changes a problem answer beyond its tolerance except where noted) and **about 36 notation findings** (21 across lessons + 12 within lessons + a few from other slices, with some overlap).

## Disagreements, most serious first (details and replacement text in the slice named)

1. **LEO eclipse fraction.** `06-thermal/03-radiation-space.md`: "about a third of each 92-minute orbit" in shadow, "around 35 minutes for the ISS". Space-power, orbital-data-centers, `glossary-systems.yaml` and the power-sizer widget all say 0.39 / 36 min, and a third of 92 min is 31 min, so the sentence contradicts itself too. Right: ≈36 min, ≈0.39 (computed). Found independently by two slices. Fix wording in *thermal-cryogens D1* (electrical slice D2 proposes "more than a third"; use the thermal wording, which also fixes the minutes).
2. **The 400 km orbit with the wrong radius.** `02-math/01-approximations.md`, "One kilometer higher" example: a = 6,780 km, T = 5,556 s, 92.6 min (equatorial radius) in a lesson that states R = 6,371 km and after mechanics taught 6,771 km and 92.4 min. Fix: 6,771 km, 5,545 s, 92.4 min (the 1.23 s answer is unchanged). *earth-sun-moon D1.*
3. **What the 9.4 km/s to orbit assumes.** `14-capstone/06-capstone-design.md` says it is "for a launch due east from mid-latitudes" with about 0.4 km/s from rotation; `03-propulsion/04-delta-v-budgets.md` and the ascent lab build it for a 51.6° station orbit from Florida with ≈0.29 km/s. *earth-orbits-launch D1.*
4. **Earth radius in the orbit-3d figure.** `src/widgets/orbits/_orbitsa-geom.ts` `RE = 6378` feeds the "Perigee × apogee altitude" readout; the lesson that embeds it (orbital-elements) uses 6,371 throughout. Fix `RE = 6371` (only orbit-3d uses it). *earth-sun-moon D2.*
5. **AUTHORING §9's radius rule is not what the Orbits part does.** §9 says the Orbits part uses 6,378 km; lessons 01–05, 15 and the orbit-sandbox lab use 6,371 km, 06–14 use 6,378 km (orbital-maneuvers says so); the lab returns to 6,371 without a word after prereqs used r = 6,778 km. Fix §9's sentence and add one sentence to the lab. *earth-sun-moon D3; earth-orbits-launch Notation.*
6. **Storable-hypergolic bulk density:** ≈1,150 kg/m³ in the `09-combustion` table vs ≈1,200 in the `03-specific-impulse` table; the course's own NTO/MMH densities at O/F 1.65 give 1,161 → use 1,150 (or 1,160) in both. *thermal-cryogens D2* (may also be in the engines report).
7. **Throat heat flux in the heat-modes widget:** marker "~100 MW/m²" (drawn at 1e8) vs "tens of megawatts per square meter" in its lesson and ≈40 MW/m² worked out in engine-cooling. *thermal-cryogens D3.*
8. **Vandenberg launching north-east/east** in two problems (launch-windows `launch-azimuth` case row; reference-frames `inclination-from-azimuth` with azimuths 45–90°) while launch-windows says "Vandenberg … launches south" (STATE note: also check the circular-motion problems). *earth-orbits-launch D2.*
9. **"Launched due east from Baikonur" into a 45.9° orbit** (oberth `combined-apogee`) vs orbital-elements: ≈51.6° is the lowest Baikonur reaches (range-safety limits). *earth-orbits-launch D3.*
10. **Aluminum density 2,800 kg/m³** in engine-cycles `tank-mass` (prompt, two `derived` lines, solution) vs 2,700 everywhere else; answer drops 3.6% if changed. *materials D1.*
11. **Max-q Mach number:** 03-max-q recap "just after Mach 1" vs "Mach 1.56" in the same lesson and "about Mach 1.5" in supersonic-shocks. *atmosphere-environment D2.*
12. **Scale height in the barometer problem:** 07-electronics/17-sensors `baro-resolution` solution uses "a factor of e every 8.4 km" for altitudes to 25 km; 01-atmosphere gives 6.3 km above 11 km (altitude noise understated ≈1.6× at 25 km). *atmosphere-environment D3.*
13. **Standard-atmosphere code above 86 km** (`src/widgets/lib/math.ts` `atmosphere()`): fixed 6.5 km scale height at 186.87 K gives 8.1e-7 kg/m³ at 100 km (glossary-flight and `_atmo.ts` say 5.6e-7) and ≈7e-27 at 400 km (10-perturbations: 3e-12). No readout shows it today; the comment invites reuse. *atmosphere-environment D1.*
14. **Band edges vs allocations:** em-waves table and glossary-comms-1 give IEEE edges (X 8–12, Ku 12–18 GHz) while the same table puts the X-band uplink "near 7.2 GHz" and other lessons put Ku at 10.7–12.7 GHz. Add one sentence that space allocations stretch the letters. *comms-gnss D1.*
15. **Test-rocket loop timing:** 09-digital-control 100 Hz and 12-tvc-control 15 ms delay vs 13-lab-tvc-hopper "computing delay of 20 ms" and `_hopper-sim.ts` at 50 Hz. Text-only fix in the lab. *electrical-power-sensors D1.*
16. **Saturn's distance:** 9.537 AU (12-interplanetary; JPL) vs 9.58 AU in 13-systems/02-space-power (prose and a problem case). Use 9.54. *planets-interplanetary D1.*
17. **Mars radius:** two problems (14-gravity-assist `turning-angle-calc`, 11-orbit-zoo second prompt) print the equatorial 3,396 km as plain "radius" (3,390 elsewhere); 03-vis-viva `stationary-orbit` gets 17,040 km areostationary altitude from the mean radius vs 17,032 in orbit-zoo. *planets-interplanetary D2.*
18. **Moon's μ:** 4,905 km³/s² in §9, mechanics and Orbits 01–05 vs 4,903 in Orbits 06–07; JPL 4,902.8 → 4,903 is right, §9 slightly high. Moon mass 7.342e22 (three-body, built-in) vs 7.346e22 (two-body-problem; NASA 7.346). Year 365.25 d (lab) vs 365.26 d (interplanetary). *earth-sun-moon D4–D6.*
19. Cape rotation speed 408 m/s (reference-frames) vs 409 in four lessons (408.8 computed); vectors-kinematics callback "7.8 km/s" should be 7.67; Tanegashima "heads north-east" vs JAXA azimuth 108.5°. *earth-orbits-launch D4–D6.*
20. Liquid methane 423 kg/m³ in 11 places vs 422 in fluids, its glossary and vibrations (NIST 422.36 → 422; also fixes combustion's "513 m³" vs its figure's "514 m³"); "a few percent" densification vs 6–7% from cryogenics' own LOX numbers; boiling h range omits film boiling used later; widget methane latent heat 511e3 vs 510. *thermal-cryogens lower items.*
21. Glossary `specific-stiffness` "Aluminum (28)" is the Al–Li value (course's 70 GPa / 2,700 give 26); proof factor "1.25 × MEOP" is the gas-bottle figure (tanks 1.05–1.1; precision, not contradiction); tiles "about 90% air" vs NASA 94%. *materials D2–D4.*
22. Space-environment "Low orbit (below ~1,000 km)" vs LEO to 2,000 km in orbit-zoo and glossary; air molar mass 28.97 vs 28.96; author note (not shown) H ≈ 7–8.5 km vs learner-visible 6–8.5. *atmosphere-environment D4–D6.* Note: the editor's "100 km to 400 km density ratio 100,000 vs 200,000" is already settled at 200,000 in the working tree.
23. Code comments only: `_network-model-truth.ts` angles, `latency-by-route.tsx` elevation, `link-budget-ledger.svg` title "line losses". *comms-gnss D2–D4.*

## Notation, most serious first (details in notation-within, notation-across)

1. `10-orbits/11-orbit-zoo`: $T$ is the period in two sections, then the total number of satellites in the Walker section and recap ("360°/T" reads as mean motion). *notation-within N1.*
2. `03-propulsion/11b-injection-ignition`: $f$ = film-cooling fraction, a frequency, fraction of full flow before ignition; $r$ = mixture ratio and a radius. *N2.*
3. `01-mechanics/08-rotational-dynamics`: $L$ = rod length and angular momentum, in adjacent recap bullets. *N3.*
4. `11-gnc/06-convex-landing`: thrust as $F$ and $\lVert\mathbf T\rVert$ in one sentence (§9: $F$); $z$ for "up" and for $\ln m$; capstone `vehicle-workbook.tsx` "T/W" vs lesson $F/W$. Both notation slices found it.
5. $\varepsilon$ = structural coefficient (staging) and expansion ratio two lessons later (nozzle-flow), unsaid outside the glossary; add a sentence and a §9 row. *notation-across.*
6. reference-frames $\cos i = \cos\phi\,\sin A_z$ vs launch-windows $\cos i = \sin\beta\cos\varphi$ with new letters and no bridge. *notation-across.*
7. Others: ascent-guidance $a$; digital-control $\tau$; staging $\pi_1/\pi_2$; feedback recap $K$; deep-space-network $C$ vs $P_r$; thrust-terms widget "ṁ·v"; buckling $k$ (notation-within); the rest of notation-across's 21 items; materials N1 (specific-strength unit written three ways).
8. (Mine) `03-propulsion/14-electric-propulsion.md`: the elementary charge is $q$ at "carries one elementary charge, $q = 1.602\times10^{-19}$" and $e$ at "and $e = 1.602\times10^{-19}\,\text{C}$" a few paragraphs later. Pick one ($e$, and keep $q$ for the ion's charge if it needs one).

## Fundamental constants (checked by me): consistent

- $\sigma = 5.67\times10^{-8}$ W/(m²K⁴): 22 places (engine-cooling, reentry, heat-transfer-modes, radiation-space, radiators, cryogenics) + `SIGMA_SB`/`sigma_sb` — consistent.
- $k = 1.380649\times10^{-23}$ / $1.38\times10^{-23}$ J/K: 5 places (channel-capacity ×2, link-budget, gnss, glossary-comms-1) + built-ins — consistent; −228.6 dBW/K/Hz in 28 places (comms slice).
- $R_u = 8.314$ J/(mol·K): thermo-gases and glossary-mech-2; built-in `Ru` per mole; no per-kmol value (8,314) anywhere — consistent.
- $c$ = 299,792 km/s / 2.998e8 / 299,792,458 m/s: orbit-zoo, em-waves, error-correction — consistent.
- $h = 6.626\times10^{-34}$ J·s (em-waves, laser-physics); $e = 1.602\times10^{-19}$ C (electric-propulsion, laser-physics) — consistent.
- $g_0$ written 9.80665 (4×), 9.807 (4×), 9.81 (3×) as explicit "g_0 =": roundings, consistent with §9.
- $G$: no numeric statement in any lesson (only the built-in 6.6743e-11).

## Not checked / could not settle

- Not done: an audit of places that use $g_0$ for local gravity $g$ (or the reverse) and whether a problem's tolerance absorbs 9.81 vs 9.80665; numeric statements of $N_A$, $\varepsilon_0$, $\mu_0$; propellant and engine performance figures (engines report) and named-vehicle data incl. max-q values (vehicles report).
- Facts searched and stated nowhere (nothing to compare): Earth's density, solar luminosity, the Sun's angular size, the synodic month, the Moon's perigee/apogee, the annual swing of the solar constant; MIL-STD-1553, SpaceWire, ISS power, bus voltages, LiFePO4, lead-acid, AWG.
- Could not settle: AIAA S-080/S-081 proof and burst factors (paywalled; materials D2). Each slice's own "Could not settle" list is below.
- Optional, not a disagreement: Voyager 1 passed one light-day (≈173 AU) on 18 Nov 2026; the course states 160 AU / 22 h as lower bounds (comms-gnss).

---

# Slice reports (full evidence and replacement text)


---

<!-- slice: thermal-cryogens -->

## Slice: thermal-cryogens

Scope: the 06-thermal lessons, glossary and widgets, plus every other place in content/ and src/widgets/ that states a thermal or cryogen fact from the slice. Propellant densities and bulk densities overlap the engines slice. I checked them anyway, and D2 and D4 may also turn up in the engines report.

### Disagreements (most serious first)

#### D1. Fraction of a low orbit spent in eclipse: the thermal lesson says "about a third", which disagrees with its own "35 minutes" and with the 39% / 36 min in Space Power
Right value: up to 0.39 of the orbit (36 min) at 400 km with the Sun in the orbit plane. Computation: `asin(6371/6771)/pi = 0.390`, period 92.4 min, so 0.390 × 92.4 = 36.0 min; for the ISS at 415 km it is 0.388 × 92.7 = 36.0 min. A third of 92 min is 30.8 min. Confidence: high.
Places:
- `content/06-thermal/03-radiation-space.md` (≈L319): "In low orbit a satellite spends about a third of each 92-minute orbit in the Earth's shadow, around 35 minutes for the ISS." — WRONG ("a third" is 31 min, which contradicts the 35 min in the same sentence and the 39% elsewhere)
- `content/13-systems/02-space-power.md` (≈L149): "The satellite is in the dark for 39% of every orbit, $0.390 \times 92.4 = 36$ minutes at a time" — OK
- `content/13-systems/02-space-power.md` (≈L163): "a satellite spends 35 to 37 minutes of each lap in the dark" — OK
- `content/13-systems/02-space-power.md` (≈L421): "about 36 minutes of every 92 at 400 km" — OK
- `content/13-systems/03-orbital-data-centers.md` (≈L168): "a satellite 400 km up spends 36 minutes of every 92 in the Earth's shadow" — OK
- `content/13-systems/glossary-systems.yaml` (≈L123): "it is arcsin(R/r)/π, about 0.39 at 400 km altitude" — OK
- `src/widgets/systems/power-system-sizer.tsx` (≈L68): "about 36 minutes of eclipse" (550 km case, 35.5 min) — OK
Replacements:
- `content/06-thermal/03-radiation-space.md`: "In low orbit a satellite spends about a third of each 92-minute orbit in the Earth's shadow, around 35 minutes for the ISS." → "In low orbit a satellite can spend up to two-fifths of each 92-minute orbit in the Earth's shadow, about 36 minutes for the ISS."
Notes: this is prose only and no problem answer changes. "Up to" covers the beta-angle dependence that Space Power explains, since a third is a fair average over beta but is not the figure the rest of the course quotes.

#### D2. Bulk density of storable hypergolics: 1,150 in Combustion against 1,200 in Specific Impulse
Right value: ≈ 1,160 for NTO/MMH at the course's own O/F 1.65 with its own densities (NTO 1,440, MMH 880 in `11b-injection-ignition.md` ≈L212). Computation: `(1+r)/(r/ρo + 1/ρf)` gives 1,161 at O/F 1.65 and 1,188 at O/F 2.0 for NTO/MMH, and 1,172 at O/F 2.6 for NTO/UDMH (790). Confidence: medium, since the table rows are "≈" family figures.
Places:
- `content/03-propulsion/09-combustion.md` (≈L254): "| NTO / MMH (hypergolic) | 310–330 | ≈ 1,150 | years, at room temperature | highly toxic |" — OK (within 1% of 1,161)
- `content/03-propulsion/03-specific-impulse.md` (≈L399): "| Storable hypergolic | ≈ 290 | 310–330 | ≈ 1,200 | upper stages, spacecraft |" — WRONG (disagrees with Combustion; 3% above the course's own pair)
- `content/03-propulsion/11b-injection-ignition.md` (≈L212): "{prop: monomethylhydrazine and nitrogen tetroxide, r: 1.65, rho_o: 1440, rho_f: 880}" — the inputs (OK)
Replacements:
- `content/03-propulsion/03-specific-impulse.md`: "| Storable hypergolic | ≈ 290 | 310–330 | ≈ 1,200 |" → "| Storable hypergolic | ≈ 290 | 310–330 | ≈ 1,150 |"
Notes: no problem uses either figure. If the editor prefers rounding to 10 like the other rows (1,020, 830, 360), "≈ 1,160" in both tables is the more exact choice.

#### D3. Heat flux at a rocket-engine throat: "~100 MW/m²" on the widget against "tens of MW/m²" in the prose beside it
Right value: tens of MW/m². That is the course's own figure, and the reason for it: the worked example gets 39.8 MW/m², the figure shows q ≈ 40 MW/m², and the photosphere comparison is σ·5772⁴ = 63 MW/m². High-pressure engines such as the RS-25 do reach ~100+ MW/m², so the widget's number isn't physically wrong, but the widget sits in the same lesson and disagrees with it. Confidence: medium. This is borderline for the slice, and the engines agent may also report it.
Places:
- `content/06-thermal/01-heat-transfer-modes.md` (≈L26): "the hot gas pours heat into the wall at tens of megawatts per square meter, which is roughly the flux leaving the surface of the Sun's photosphere" — OK
- `src/widgets/thermal/heat-modes.tsx` (≈L168): "rocket-engine throat, ~100 MW/m²" — WRONG (label; the widget is placed at ≈L270 of the same lesson)
- `src/widgets/thermal/heat-modes.tsx` (≈L97): "const xThroat = xOf(1e8);" — WRONG (marker drawn at 100 MW/m²)
- `content/03-propulsion/12-engine-cooling.md` (≈L161): "= 39.8\,\text{MW/m}^2" and (≈L404) "reaches tens of MW/m²" — OK
- `content/03-propulsion/figures/engine-cooling-wall-profile.svg` (≈L52): "q ≈ 40 MW/m²" — OK
- `content/03-propulsion/glossary-prop-2.yaml` (≈L273): "It is typically tens of MW/m² for large engines" — OK
Replacements:
- `src/widgets/thermal/heat-modes.tsx`: "rocket-engine throat, ~100 MW/m²" → "rocket-engine throat, ~40 MW/m²"
- `src/widgets/thermal/heat-modes.tsx`: "const xThroat = xOf(1e8);" → "const xThroat = xOf(4e7);"
Notes: the label is anchored at `Math.min(xThroat + 60, W - 4)` and keeps the same length, so it should still fit. Check it visually.

#### D4. Density of liquid methane: 422 in Fluids, its glossary and Vibrations, 423 everywhere else (and a 513 vs 514 m³ mismatch that follows from it)
Right value: 422 kg/m³. The NIST Chemistry WebBook saturation table gives 422.36 kg/m³ at 111.67 K, 1.01325 bar (https://webbook.nist.gov/cgi/fluid.cgi?Action=Load&ID=C74828&Type=SatP&Digits=5&PLow=1.01325&PHigh=1.01325&PInc=1&RefState=DEF&TUnit=K&PUnit=bar&DUnit=kg%2Fm3&HUnit=kJ%2Fkg&WUnit=m%2Fs&VisUnit=uPa*s&STUnit=N%2Fm). 423 is 0.15% high. Confidence: high on the source; the reader-visible impact is very low.
Places:
- `content/01-mechanics/10-fluids.md` (≈L69): "| liquid methane | about $422$ |" and cases (≈L86, L158, L216, L302) "- {fluid: liquid methane, rho: 422}" — OK
- `content/01-mechanics/glossary-mech-2.yaml` (≈L214): "liquid methane about 422" — OK
- `content/05-structures/07-vibrations-modes.md` (≈L356): "- {fluid: liquid methane, rho: 422}" — OK
- `src/widgets/propulsion/_propb-chem.ts` (≈L57): "rhoFuel: 422.6," — OK (computation only)
- `content/06-thermal/05-cryogenics.md` (≈L58): "| Liquid methane | 112 | 423 | 510 |" and (≈L314) `- {liq: "liquid methane", hfg: 510000, rho: 423}` — WRONG (disagrees)
- `content/03-propulsion/09-combustion.md` (≈L283): "| Methane and oxygen | 3.6 | 423 | $1141/(3.6 \times 423) = 0.75$ |"; (≈L299) "Liquid methane has a density of $423\,\text{kg/m}^3$"; (≈L307) "$$V_f = \frac{217{,}000}{423} = 513\,\text{m}^3"; (≈L341) "rf: 423" — WRONG (disagrees)
- `content/03-propulsion/figures/combustion-tank-volumes.svg` (≈L16): "514 m³" — disagrees with the lesson's own 513 m³ (514 matches the unrounded 217,391 kg / 423 = 513.9)
- `content/03-propulsion/03-specific-impulse.md` (≈L483): "- {name: methane and oxygen, of: 3.6, rf: 423}" — WRONG (disagrees)
- `content/03-propulsion/10-engine-cycles.md` (≈L131): "$423\,\text{kg/m}^3$ for the methane"; (≈L133) "{423 \times 0.7} \approx 26\,\text{MW}"; (≈L144) "- {liq: liquid methane, rho: 423}" — WRONG (disagrees)
- `content/03-propulsion/11-turbopumps-feed.md` (≈L99): "- {liq: liquid methane, rho: 423}" — WRONG (disagrees)
- `content/14-capstone/02-starship-architecture.md` (≈L299): "Liquid methane has a density of 423 kg/m³ and liquid oxygen 1,141, so those take up 2.36 and 3.16 liters" — WRONG (disagrees)
- `content/14-capstone/04-orbital-refilling.md` (≈L329): "- {liq: liquid methane, rho: 423, st: 0.014}" — WRONG (disagrees)
- `src/widgets/thermal/_thermal.ts` (≈L57): "rho: 423, hfg: 511e3" — WRONG (not displayed)
Replacements (to the right value, 422):
- `content/06-thermal/05-cryogenics.md`: "| Liquid methane | 112 | 423 | 510 |" → "| Liquid methane | 112 | 422 | 510 |"; `hfg: 510000, rho: 423}` → `hfg: 510000, rho: 422}`
- `content/03-propulsion/09-combustion.md`: "| Methane and oxygen | 3.6 | 423 | $1141/(3.6 \times 423) = 0.75$ |" → "| Methane and oxygen | 3.6 | 422 | $1141/(3.6 \times 422) = 0.75$ |"; "Liquid methane has a density of $423\,\text{kg/m}^3$" → "Liquid methane has a density of $422\,\text{kg/m}^3$"; "$$V_f = \frac{217{,}000}{423} = 513\,\text{m}^3" → "$$V_f = \frac{217{,}000}{422} = 514\,\text{m}^3"; "rf: 423, r: 3.6}" → "rf: 422, r: 3.6}"
- `content/03-propulsion/03-specific-impulse.md`: "of: 3.6, rf: 423}" → "of: 3.6, rf: 422}"
- `content/03-propulsion/10-engine-cycles.md`: "$423\,\text{kg/m}^3$ for the methane" → "$422\,\text{kg/m}^3$ for the methane"; "{423 \times 0.7} \approx 26" → "{422 \times 0.7} \approx 26"; "- {liq: liquid methane, rho: 423}" → "- {liq: liquid methane, rho: 422}"
- `content/03-propulsion/11-turbopumps-feed.md`: "- {liq: liquid methane, rho: 423}" → "- {liq: liquid methane, rho: 422}"
- `content/14-capstone/02-starship-architecture.md`: "has a density of 423 kg/m³ and liquid oxygen 1,141, so those take up 2.36 and 3.16 liters" → "has a density of 422 kg/m³ and liquid oxygen 1,141, so those take up 2.37 and 3.16 liters"
- `content/14-capstone/04-orbital-refilling.md`: "rho: 423, st: 0.014}" → "rho: 422, st: 0.014}"
- `src/widgets/thermal/_thermal.ts`: "rho: 423, hfg: 511e3" → "rho: 422, hfg: 510e3" (this also fixes D7)
Notes: the knock-ons are checked. V_f/V_ox stays 0.75 (0.751). Bulk density stays 833 (832.6) and "about 830". The Combustion total stays "about 1,200 m³" and "43% of the volume" (42.8%). Starship's "5.52 liters" stays (1/0.422 + 3.6/1.141 = 5.525). Engine-cycles P_f stays ≈ 26 MW (25.7). Problem answers move by 0.2%, inside tolerance. After the edit the Combustion text gives 514 m³ and agrees with the figure's "514 m³". The cheaper alternative is to change the seven "422"s to "423" (no prose knock-ons), but that moves the correct figure to the rounded-up one. In that case also change the figure's "514 m³" to "513 m³", or the text's 513 to 514.

#### D5. How much chilling raises kerolox bulk density: "a few percent" in Pressure Vessels, but Cryogenics' own LOX figures give about 6–7%
Right value: about 6–7% for the bulk load. Computation with the course's numbers at O/F 2.4: bulk density is 1,019 at 1,141/810. LOX alone at 1,250 (Cryogenics) gives 1,078 (+5.8%). Adding RP-1 chilled ~25 K (810 → ≈830, assumed) gives 1,088 (+6.8%). Confidence: medium, because how far the RP-1 is chilled is an assumption, though the LOX part alone already gives ~6%.
Places:
- `content/06-thermal/05-cryogenics.md` (≈L224): "Liquid oxygen at $66\,\text{K}$ has a density of roughly $1{,}250\,\text{kg/m}^3$, about $10\%$ more than the $1{,}141$" and "for a gain in oxidizer density of order $8$ to $10\%$" — OK
- `content/05-structures/03-pressure-vessels.md` (≈L349): "chilling them below their usual temperatures, as Falcon 9 does, raises it a few percent" — WRONG (understates; "a few" reads as ~3%)
Replacements:
- `content/05-structures/03-pressure-vessels.md`: "raises it a few percent" → "raises it by six or seven percent"
Notes: this is prose in a parenthesis. The problem it introduces uses the 1,020 figure and is unaffected.

#### D6. Heat-transfer coefficient of a boiling liquid: "2,000–100,000" in Heat-transfer Modes against "h ≈ 200" for film boiling in Thermal Circuits
Right value: both are right for their regimes. Nucleate boiling is ~10³–10⁵ W/(m²K). Film boiling, which is what LOX does on a warm line, is ~10²–10³. The first list doesn't say it means nucleate boiling, so a reader meets a value 10× below its "boiling" range two lessons later with no explanation. Confidence: high (standard heat-transfer texts, e.g. Incropera's boiling curve).
Places:
- `content/06-thermal/01-heat-transfer-modes.md` (≈L124): "- Boiling liquids: **2,000–100,000**" — WRONG (incomplete; silently excludes film boiling)
- `content/06-thermal/02-thermal-circuits.md` (≈L407): "Film boiling on the warm wall gives $h \approx 200\,\text{W/(m}^2\text{K)}$ at first." — OK
Replacements:
- `content/06-thermal/01-heat-transfer-modes.md`: "- Boiling liquids: **2,000–100,000**" → "- Boiling liquids: **2,000–100,000**, but only a few hundred when a film of vapor blankets a hot wall"
Notes: no problem changes.

#### D7. Latent heat of methane: 511 kJ/kg in a widget constant, 510 in the lessons and glossary
Right value: 510 (the NIST saturation table gives ≈ 510.8 kJ/kg at the normal boiling point). The course text uses 510 everywhere. Confidence: high. Nothing reads or displays the widget field (`wall-profile.tsx` reads only `cryo.T`, `name` and `long`), so no reader sees it.
Places:
- `content/06-thermal/05-cryogenics.md` (≈L58): "| Liquid methane | 112 | 423 | 510 |"; cases (≈L77, L114, L272, L314) "hfg: 510000" — OK
- `content/06-thermal/glossary-thermal.yaml` (≈L213): "213 kJ/kg for oxygen, 510 for methane and 446 for hydrogen" — OK
- `src/widgets/thermal/_thermal.ts` (≈L57): "hfg: 511e3" — WRONG (dead data)
Replacements:
- `src/widgets/thermal/_thermal.ts`: "hfg: 511e3" → "hfg: 510e3" (already included in the D4 replacement line)

#### D8. ISS outer-surface temperature swing: author note (not shown) says ~250 K, the prose says −150 °C to +120 °C (270 K)
Right value: ~270 K. The prose follows the commonly quoted −157 °C to +121 °C. Confidence: high. This is author-facing only.
Places:
- `content/06-thermal/03-radiation-space.md` (≈L28): "swing between roughly $-150\,^\circ\text{C}$ and $+120\,^\circ\text{C}$ every 92 minutes" — OK
- `content/06-thermal/03-radiation-space.md` (≈L24, frontmatter notes): "sun-facing and shadow sides of the ISS differ by ~250 K" — WRONG (author note, not shown)
Replacements:
- `content/06-thermal/03-radiation-space.md`: "shadow sides of the ISS differ by ~250 K" → "shadow sides of the ISS differ by ~270 K"

### Checked and consistent
Surfaces and the radiation environment:
- Black paint α≈0.95 ε≈0.90, white paint 0.25/0.88, OSR 0.08/0.80, polished gold 0.30/0.03: 2 places each (radiation-space table, `_thermal2-coatings.ts`). The equilibrium temperatures 282/203/157/495 K were recomputed and are right.
- Generic emissivities "ε ≈ 0.9 ordinary paints, ≈ 0.05 polished metal": heat-transfer-modes, heat-modes widget (0.9/0.05), cryogenics (aluminized film 0.05), radiation-space (paints 0.88–0.90).
- Radiator emissivity 0.85–0.9: radiators, glossary-thermal, radiator-sizing widget 0.85, orbital-data-centers and its widget 0.9, thermal-protection 0.85, reentry 0.85 (choices 0.8/0.85/0.9), engine-cooling 0.8.
- Deep-space sink 3 K: radiators (×5), glossary-thermal, radiator-sizing widget, orbital-data-centers (×4). It agrees with the DSN table's "Cosmic microwave background | 2.7 K".
- Near-Earth effective sink 200–250 K: radiators, radiator-sizing options 200/250, orbital-data-centers and its widget 200.
- Gray sphere at 1 AU 278 K (5 °C): radiation-space (×3), glossary-thermal, equilibrium-temperature widget. The shapes table (394/331/296/278) and distance table (Venus 328, Mars 226, Jupiter 122 K) are recomputed and right. "At Jupiter … about 150 K below freezing" = 273 − 122 ✓.
- Earth 255 K = −18 °C and surface 288 K: radiation-space. 288 K matches compressible-flow and glossary-flight.
- Albedo 0.3: radiation-space, glossary-thermal, planet-albedo cases (Earth 0.30).
- Solar constant in the thermal lessons: 1,361 or rounded (radiation-space, radiators "1.36 kW", glossary-thermal, `_thermal.ts` S_SUN, heat-modes "1.36 kW/m²", glossary-prop-2 "about 1.4 kW/m²", space-power, glossary-systems). No thermal lesson uses another value.
- ISS radiators ~70 kW over ~450 m²: radiators (×4), radiator-sizing widget (×2).
- Radiator areal density 5 kg/m² ("a few to ten"): radiators, glossary-thermal, radiator-sizing, orbital-data-centers and its widget.
- Chip junction limit 360–380 K: radiators, orbital-data-centers, radiators-path figure (360 K).
- Solar cell absorbing ~90% and sitting near 300 K (orbital-data-centers): recomputed ≈ 303 K ✓.
- Kapton gives spacecraft their gold look: radiation-space, space-environment.

Convection and conduction:
- h for still air 5–25: heat-transfer-modes, glossary-thermal, heat-modes widget (5), wall-profile widget (5/15), thermal-circuits think block (0.07 m²K/W) and figure (0.10, i.e. h = 10, 22 K across the film at 225 W/m²).
- Fast gas 25–250 (heat-modes 100, wall-profile 40); pumped water 500–10,000 (glossary-thermal, heat-modes 10,000, wall-profile inner 500).
- Hot gas on a chamber wall "roughly 10,000 and up": engine-cooling h_g 15,000 and ranges 8,000–25,000. Coolant side ~10⁵ is explained there as a fast, dense coolant.
- Conductivities: copper ≈400 (heat-transfer-modes, glossary-thermal, heat-modes, conduction-wall cases). Copper alloy 320 in engine-cooling is a different material. Stainless ≈15 (×6, including the MLI-strut problem and wall-profile). Foam ≈0.03 (×6, including cryogenics). Still air 0.026. Aluminum 120–200 (table, wall-profile 120, problems 120/150/170). Silica tile "0.05–1" against thermal-protection 0.07 and range 0.05–0.15.
- Contact resistance 10⁻⁴–10⁻³ m²K/W: thermal-circuits, glossary-thermal.
- MLI: "20 to 100" layers, film ε 0.05, ideal 0.56 W/m², "a few watts per square meter or below" installed (cryogenics). This agrees with the thermal-circuits MLI problem range of 1–4 W/m².
- Specific heats: water 4,186 (thermal-circuits, radiators loop problem); stainless ≈400 (thermal-circuits, cryogenics); hydrogen ≈14 kJ/(kg·K) (engine-cooling ×2, glossary-mech-2 14,300); helium 5,193 (glossary-mech-2 = 5/2 × 2,077 from thermo-gases); air 1,005 (thermo-gases, glossary-mech-2).

Cryogens and propellants:
- Normal boiling points. LOX 90 K / −183 °C: anatomy (×2), `_anatomy-data.ts`, specific-impulse (×2), combustion, turbopumps-feed, glossary-prop-2, materials (×2), materials svg, starship-architecture, cryogenics, `_thermal.ts` 90.2. CH4 112 K / −161 °C: combustion, turbopumps-feed, glossary-prop-2, materials, starship-architecture, cryogenics, svg, `_thermal.ts` 111.7. LH2 20 K / −253 °C: specific-impulse, combustion, turbopumps-feed, glossary-prop-2, cryogenics, svg, `_thermal.ts` 20.3. Air liquefies below ≈82 K (wall-profile) ✓.
- LOX density 1,141 in ~14 files ("about 1,140" in units-estimation and pressure-vessels). LH2 71 / 70.8 everywhere ("a fourteenth of water", "a sixteenth of LOX" ✓). RP-1 810 in ~11 files ("about 800" where explicitly rounded). Water 1,000.
- Bulk densities: kerolox ≈1,020 (combustion, specific-impulse, glossary-prop-1, tank svg, pressure-vessels, capstone vehicle data; 1,017–1,019 recomputed at O/F 2.36–2.4). Methalox ≈830/833 (combustion, specific-impulse, glossary-prop-1, starship-architecture). Hydrolox ≈360/362 (combustion, specific-impulse, glossary-prop-1, starship-architecture, capstone-design).
- Latent heats: LOX 213 kJ/kg (cryogenics table, cases, notes, glossary-thermal, chill-down 213,000, `_thermal.ts`). LH2 446 (cryogenics, glossary-thermal, `_thermal.ts`). Methane: see D7.
- Subcooled LOX near 66 K, ≈1,250 kg/m³, ~10% denser: cryogenics, glossary-thermal, turbopumps-feed ("around 66 K"). The vapor pressure at 66 K is "a small fraction of a bar" ✓ (≈0.03 bar).
- LOX vapor pressure 1.0 bar: turbopumps-feed (×5), turbopump model.
- Methane coolant c_p ≈3.5 kJ/(kg·K) and RP-1 2.1 (engine-cooling, both places it is used).

Stated only once, so there was nothing to compare: Earth's outgoing IR ≈240 W/m²; the electronics band 0–50 °C (equilibrium-temperature widget only); LN2 −196 °C / 77 K (structures temps); NTO 1,440 and MMH 880 (injection-ignition); hydrazine monoprop ≈1,000 and solids ≈1,800 (consistent between the combustion and specific-impulse tables); frost, cork and aerogel k (wall-profile only); boil-off %/day (orbital-refilling, labelled illustrative); LOX surface tension 0.013. Not found anywhere: Moon surface temperatures, battery temperature range, heat-pipe capacities, LHe, freezing points, ortho–para heat.

### Could not settle
- D5's exact figure depends on how far Falcon 9 chills its RP-1, which the course doesn't state. A public figure for the chilled RP-1 temperature (often quoted near −7 °C) would pin it between 6 and 7%.


---

<!-- slice: earth-sun-moon -->

## Slice: earth-sun-moon

### Disagreements (most serious first)

#### D1. Earth radius for the 400 km orbit in the maths lesson: the "One kilometer higher" example quietly uses the equatorial radius (6,780 km, 92.6 min), but the lessons on either side use 6,771 km and 92.4 min
Right value: with the course's default mean radius (§9: "$R = 6371\,\text{km}$ (mean; equatorial 6378 km)"), the 400 km orbit has $r = 6{,}771$ km and $T = 2\pi\sqrt{6771^3/398600.4} = 5{,}544.9$ s = 92.4 min (python). The example's numbers fit $r \approx 6{,}778$–$6{,}780$ km, the equatorial radius, but it never says so. The same lesson states $R = 6{,}371$ km a few screens earlier, and mechanics, read before it, taught 6,771 km and 92.4 min. Confidence: high that the radius switches without a word; medium on which fix (see Notes).
Places:
- `content/02-math/01-approximations.md` (≈L311): "The orbit's radius is about $a = 6{,}780\,\text{km}$ and its period about $T = 5{,}556\,\text{s}$ (92.6 minutes)." — WRONG (equatorial radius, unstated)
- `content/02-math/01-approximations.md` (≈L58): "the exact inverse-square value for the Earth ($R = 6{,}371\,\text{km}$)" — the lesson's own radius
- `content/01-mechanics/06-circular-motion.md` (≈L72): "A real orbit at $400\,\text{km}$ is a bit slower ($7.67\,\text{km/s}$, 92.4 min)" — OK
- `content/01-mechanics/07-gravitation.md` (≈L92): "Measured from the center, the station is at $r = 6{,}371 + 400 = 6{,}771\,\text{km}$" and (≈L206) "| ISS, 400 km up | 6,771 | 7.67 | 92 min |" — OK
- `content/10-orbits/03-vis-viva.md` (≈L253): "| 400 km circular | 6,771 | 7.67 | 92.4 min |" — OK
- `content/10-orbits/06-orbital-maneuvers.md` (≈L215): "(The earlier lessons used the mean radius, 6,371 km. I've switched because these transfers are flown in or near the equatorial plane" — the first place a reader is told about 6,378 km, ten lessons later
Replacements:
- `content/02-math/01-approximations.md`: "The orbit's radius is about $a = 6{,}780\,\text{km}$ and its period about $T = 5{,}556\,\text{s}$ (92.6 minutes)." → "The orbit's radius is $a = 6{,}371 + 400 = 6{,}771\,\text{km}$ and its period about $T = 5{,}545\,\text{s}$ (92.4 minutes)."
- same file: "You could work out $T$ again for 6,781 km and subtract." → "You could work out $T$ again for 6,772 km and subtract."
- same file: "\frac32 \times \frac{1}{6{,}780} = 2.21\times10^{-4}" → "\frac32 \times \frac{1}{6{,}771} = 2.22\times10^{-4}"
- same file: "\Delta T \approx 2.21\times10^{-4} \times 5{,}556\,\text{s} = 1.23\,\text{s}" → "\Delta T \approx 2.22\times10^{-4} \times 5{,}545\,\text{s} = 1.23\,\text{s}"
Notes: The result, 1.23 s, does not change (1.5/6771 × 5544.9 = 1.228 s). Nor do "$\Delta a/a = 1.5\times10^{-4}$" (1/6771 = 1.48e-4), "1.2 s sooner" or "about 9 km on the other one every lap" (1.23 s × 7.67 km/s = 9.4 km). The problem after the example (`a: {range: [6700, 7400], step: 50}`, `mu_earth`) is not affected. orbital-elements writes the same period as "5,544 s" (92.4 × 60); 5,545 is the unrounded value, so either is fine. Alternative if the editor prefers to keep the numbers: add "(measured from the equatorial radius, 6,378 km)" after "about $a = 6{,}780\,\text{km}$". But then the learner meets 92.4 → 92.6 → 92.4 → 92.6 min for the same orbit across mechanics, maths, early Orbits and late Orbits, and the replacement above removes one of those switches. The earth-orbits slice may also report this 92.6/92.4. The cause is the radius.

#### D2. The `orbit-3d` figure measures altitude from 6,378 km in a lesson that measures every altitude from 6,371 km
Right value: 6,371 km for this lesson. orbital-elements uses the mean radius in all its prose and problems, and the Orbits part switches to 6,378 km only at orbital-maneuvers (see D3). Confidence: high (code read).
Places:
- `src/widgets/orbits/_orbitsa-geom.ts` (≈L11): "/** Earth's equatorial radius, km. Orbit altitudes in this part are measured from it. */" and (≈L12) "export const RE = 6378;" — WRONG for the figure that uses it
- `src/widgets/orbits/orbit-3d.tsx` (≈L199): "<Readout label="Perigee × apogee altitude" value={`${km(rp - RE)} × ${km(ra - RE)}`}" — WRONG (readout): 7 km below the lesson's convention. At the slider's lowest circular orbit, a = 6,800 km, it reads "422 × 422" where the lesson's radius gives 429 km.
- `content/10-orbits/04-orbital-elements.md` (≈L166): "::widget{name="orbit-3d"}" — the only lesson that embeds it
- `content/10-orbits/04-orbital-elements.md` (≈L451): "Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$" — the lesson's radius; also its case row "- {body: the Earth, mu: 398600, R: 6371, Tsid: 86164}" (≈L409), "r0: 6371 + z" (≈L289, L336) and "the altitude is $z = {{a:5}} - 6{,}371 = {{z:4}}\,\text{km}$" (≈L463)
- `src/widgets/orbits/conic-explorer.tsx` (≈L8): "/** Earth's mean radius, km (drawn to scale). */" + "const R_BODY = 6371;" and `src/widgets/orbits/equal-areas.tsx` (≈L10): "/** Earth's mean radius, km. */" + "const R_BODY = 6371;" — OK (the other figures in these lessons already use 6,371 instead of `RE`)
Replacements:
- `src/widgets/orbits/_orbitsa-geom.ts`: "/** Earth's equatorial radius, km. Orbit altitudes in this part are measured from it. */" → "/** Earth's mean radius, km: the first five Orbits lessons measure altitudes from it (orbital-maneuvers onward uses the equatorial 6,378 km, in _orbits2-util and _orbits3-shared). */"
- `src/widgets/orbits/_orbitsa-geom.ts`: "export const RE = 6378;" → "export const RE = 6371;"
Notes: Only `orbit-3d.tsx` uses `RE` from `_orbitsa-geom.ts`. kepler-anomalies imports only `TAU, wrap`. conic-explorer and equal-areas import `MU`, etc. but define their own `R_BODY = 6371`. No test imports `_orbitsa-geom` or names `orbit-3d` (grep of tests/). In orbit-3d, `RE` also sets the drawn globe, the 150 km minimum perigee (`Z_MIN`) and the sub-satellite footprint, and all of these are fine with 6,371. The period and ground-track readouts depend on `a` only. The lesson text never quotes a number from this readout, so no prose changes.

#### D3. The Orbits part's radius convention: AUTHORING §9 describes it wrongly, and the orbit-sandbox lab quietly returns to 6,371 km after nine lessons on 6,378 km
Right value: what the lessons actually do. two-body-problem, conic-orbits, vis-viva, orbital-elements, keplers-equation and lab-orbit-sandbox use the mean radius, 6,371 km. The lab's simulator also uses it: `R_EARTH` = 6.371e6 m. orbital-maneuvers through gravity-assist use the equatorial 6,378 km. orbital-maneuvers announces the switch (≈L215), and vis-viva (≈L257) and the LEO glossary entry explain the 92.4/92.6 difference. Evidence: a per-file count of every 6371/6,371/6{,}371 and 6378/6,378/6{,}378 in content/10-orbits. Lessons 01, 02, 04, 05 and 16 contain only 6,371. Lesson 03 contains 6,378 only where it explains the 92.6 min figure (≈L257, and its author note). Lessons 07–14 contain only 6,378, and lesson 06 contains 6,371 only in its "I've switched" sentence. Three-body uses 6,371 for an angular size, not orbit geometry. §9 itself is wrong here. Confidence: high.
Places:
- `AUTHORING.md` §9 (≈L682): "the Orbits part uses 6,378 km for orbit geometry, and the vis-viva lesson explains the difference" — WRONG as a description. It is author-facing, but it is the rule authors follow, and the D2 constant's comment repeats it.
- `content/10-orbits/06-orbital-maneuvers.md` (≈L215): "and the Earth's equatorial radius, $R = 6378\,\text{km}$." … "It moves the 400 km orbit's period from 92.4 to 92.6 minutes and nothing else you'd notice.)" — OK (the actual switch)
- `content/10-orbits/09-rendezvous.md` (≈L66): "Chaser and target share a 400 km circular orbit ($r = 6778\,\text{km}$, $T = 92.56\,\text{min}$" and `content/10-orbits/12-interplanetary.md` (≈L210): "At $r = 6378 + 400 = 6778\,\text{km}$" — OK (the lab's two prereqs, both on 6,378)
- `content/10-orbits/16-lab-orbit-sandbox.md` (≈L36): "The sandbox puts the spacecraft in the course's reference orbit: 400 km up, circular, moving at $7.67\,\text{km/s}$ and taking about 92 minutes per lap." — doesn't say which radius (it is the 6,771 km / 92.4 min orbit)
- `content/10-orbits/16-lab-orbit-sandbox.md` (≈L72): "You're in a 400 km circular orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6371\,\text{km}$)", and the same "$R = 6371\,\text{km}$" in its Hohmann (≈L149), phasing (≈L216) and drift (≈L259) prompts. Correct as stated, but the lab is back on the mean radius without a word. Its phasing problem is the rendezvous lesson's worked example, which used $r = 6778$ km for the same orbit.
- `src/widgets/labs/_orbit-sim.ts` (≈L14): "export const RE = R_EARTH;" — 6.371e6 m, the reason the lab uses the mean radius
Replacements:
- `AUTHORING.md`: "the Orbits part uses 6,378 km for orbit geometry, and the vis-viva lesson explains the difference" → "the Orbits part uses the mean radius from two-body-problem to keplers-equation and in the orbit-sandbox lab, and 6,378 km from orbital-maneuvers to gravity-assist, where orbital-maneuvers says so; the vis-viva lesson explains the difference"
- `content/10-orbits/16-lab-orbit-sandbox.md`: "moving at $7.67\,\text{km/s}$ and taking about 92 minutes per lap." → "moving at $7.67\,\text{km/s}$ and taking about 92 minutes per lap. (The sandbox measures altitudes from the mean radius, 6,371 km, as the first orbit lessons did, so this orbit's radius is 6,771 km rather than the 6,778 km of the last few lessons.)"
Notes: No answer changes. Every lab problem states R = 6371 and computes with it. One difference the reader may notice: the lab's ideal LEO→GEO Hohmann is "3,857 m/s, made of 2,399 m/s for the first burn and 1,457 m/s for the second" (r₁ = 6,771 km; python gives 2,399.5 + 1,457.2 = 3,856.7). orbital-maneuvers gives "Δv₁ = 2.397 km/s" and a total of "2.40 + 1.46 ≈ 3.85" (r₁ = 6,778 km; 2,397.5 + 1,456.5 = 3,854.0). The added sentence covers that. I don't recommend moving the lab's simulator to 6,378 km instead. `tests/orbit-lab.test.ts` uses `RE` symbolically and would probably still pass, but the 13 places in the lab that state or use 6371 would all change.
Related, harmless:
- (a) `content/03-propulsion/04-delta-v-budgets.md` `leo-budget` (≈L358): "($R_\oplus = 6{,}371\,\text{km}$, $\mu = 3.986 \times 10^{14}\,\text{m}^3/\text{s}^2$)" with the hint "The Earth's rotation gives $465.1\cos\phi$ m/s". 465.1 m/s comes from 2π·6,378 km/86,164 s, so one problem mixes the two radii. The effect is 0.5 m/s out of ~9 km/s.
- (b) Pointer for the earth-orbits slice (named-site figures are theirs). The Cape's ground speed is "408 m/s" in `content/04-flight/09-reference-frames.md`, from "$$v = \omega_E\,R\cos\phi = 7.292\times10^{-5} \times 6.371\times10^6 \times \cos28.56^\circ = 408\,\text{m/s}$$" (≈L100; also ≈L26, L102, L435, L442). It is "409 m/s" in circular-motion (≈L39), delta-v-budgets (≈L287, L312) and launch-windows (≈L129). The difference comes from the mean against the equatorial radius: python gives 408.0 against 408.7 m/s. The WGS-84 distance from the axis at 28.5° (5,609 km) gives 409 m/s.

#### D4. The Moon's gravitational parameter: 4,905 km³/s² (§9, mechanics, Orbits 01–05, built-ins) against 4,903 km³/s² (Orbits 06–07)
Right value: 4,902.8 km³/s² = 4.9028×10¹² m³/s². JPL SSD astrodynamic parameters (DE440) give "4902.800118" km³/s² (https://ssd.jpl.nasa.gov/astro_par.html), and the NASA Moon fact sheet gives GM 0.00490×10⁶ km³/s² (https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html). So 4,903 is right to four figures and 4,905, including §9's value, is 0.045% high (python). Confidence: high on the value. The stakes are small: it is the fourth figure, and nothing a learner computes moves by more than 0.05%. But keplers-equation shows the learner "μ = 4905" and the next lesson shows "μ = 4903".
Places:
- `AUTHORING.md` §9 (≈L683): "Moon: $\mu = 4.905\times10^{12}$, $R = 1737\,\text{km}$." — WRONG (fourth figure; §9 itself)
- `content/01-mechanics/07-gravitation.md` (≈L72): "| Moon | $4.905\times10^{12}$ | 1,737 | 1.6 |" and case rows (≈L111, L226, L255) "- {body: the Moon, mu: 4.905e12, R: 1737}" — WRONG (fourth figure)
- `content/01-mechanics/glossary-mechanics-b.yaml` (≈L41): "| Moon | $4.905\times10^{12}$ |" — WRONG (fourth figure)
- `content/10-orbits/01-two-body-problem.md` (≈L160, L270, L408), `content/10-orbits/03-vis-viva.md` (≈L163, L266) and `content/10-orbits/05-keplers-equation.md` (≈L134, L354): "- {body: the Moon, mu: 4905, R: 1737}"; `content/10-orbits/03-vis-viva.md` (≈L387): "- {body: the Moon, mu: 4905, R: 1737, zlo: 50, zhi: 150, vlo: 0.6, vhi: 1.2}" and (≈L427): "- {body: the Moon, mu: 4905, R: 1737, vlo: 0.8, vhi: 2.5}" — WRONG (fourth figure)
- `content/10-orbits/06-orbital-maneuvers.md` (≈L82, L270) and `content/10-orbits/07-oberth-plane-changes.md` (≈L99, L189): "- {body: the Moon, mu: 4903, R: 1737}" — OK
- `src/core/expr.ts` (≈L137): "mu_moon: 4.9048695e12," and `src/widgets/lib/math.ts` (≈L10): "export const MU_MOON = 4.9048695e12;" — WRONG (fourth figure). Unused: no `mu_moon` in content and no import of `MU_MOON`.
Replacements (to make every place agree on the right value):
- `AUTHORING.md`: "Moon: $\mu = 4.905\times10^{12}$" → "Moon: $\mu = 4.903\times10^{12}$"
- `content/01-mechanics/07-gravitation.md`: "| Moon | $4.905\times10^{12}$ | 1,737 | 1.6 |" → "| Moon | $4.903\times10^{12}$ | 1,737 | 1.6 |", and "mu: 4.905e12" → "mu: 4.903e12" (three case rows)
- `content/01-mechanics/glossary-mechanics-b.yaml`: "| Moon | $4.905\times10^{12}$ |" → "| Moon | $4.903\times10^{12}$ |"
- `content/10-orbits/01-two-body-problem.md`, `03-vis-viva.md`, `05-keplers-equation.md`: "mu: 4905" → "mu: 4903" (nine case rows)
- `src/core/expr.ts`: "mu_moon: 4.9048695e12," → "mu_moon: 4.9028e12,"; `src/widgets/lib/math.ts`: "export const MU_MOON = 4.9048695e12;" → "export const MU_MOON = 4.9028e12;"
Notes: Prompts and answers are computed from the same case row, so they move together. Nothing quoted in prose changes at the precision printed. vis-viva's "100 km lunar orbit" row (1,837 km, 1.63 km/s, 118 min) stays: 1.634 km/s and 117.75 min with 4,903. The glossary's Moon escape speed "2.4 km/s" stays (2.376). The vis-viva rows' `vlo`/`vhi` ranges are unaffected. If the editor wants fewer edits, change only the four 4903 rows to 4905. The course would then be consistent, but on a value that is wrong in the fourth figure.

#### D5. The Moon's mass: 7.346×10²² kg (two-body-problem) against 7.342×10²² kg (three-body, built-in)
Right value: 7.346×10²² kg. The NASA Moon fact sheet gives a mass of 0.07346×10²⁴ kg, and GM/G = 4.9028e12/6.6743e-11 = 7.3458e22 (python). 7.342e22 is an older figure. The three-body lesson's own mass ratio "ratio: 0.01230" (≈L152) is 7.346/597.2. Confidence: high. Lowest stakes (0.05%).
Places:
- `content/10-orbits/01-two-body-problem.md` (≈L92): "- {pair: the Earth and the Moon, big: the Earth, m1: 5.972e24, m2: 7.346e22, d: 384400, R: 6371}" — OK
- `content/10-orbits/15-three-body.md` (≈L239): "- {pair: Earth and the Moon, M: 5.972e24, m: 7.342e22}" — WRONG (fourth figure)
- `src/core/expr.ts` (≈L139): "M_moon: 7.342e22," — WRONG (fourth figure; no problem uses it)
- `src/widgets/orbits/lagrange-points.tsx` (≈L131): "em: { mu: 0.01215, label: "Earth–Moon" }," — OK (7.346/(597.2 + 7.346) = 0.012151)
Replacements:
- `content/10-orbits/15-three-body.md`: "- {pair: Earth and the Moon, M: 5.972e24, m: 7.342e22}" → "- {pair: Earth and the Moon, M: 5.972e24, m: 7.346e22}"
- `src/core/expr.ts`: "M_moon: 7.342e22," → "M_moon: 7.346e22,"
Notes: In `l4-stability` the Routh quantity moves from 0.3239 to 0.3241 (tolerance 0.01). Nothing visible changes.

#### D6. The Earth's year: 365.26 d (interplanetary) against 365.25 d (orbit-sandbox lab)
Right value: one revolution relative to the stars is the sidereal year, 365.256 d → "365.26" (NASA Earth fact sheet: "Sidereal orbit period (days) 365.256", https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html). 365.242 d is the tropical year, equinox to equinox, and is the right period for a sun-synchronous orbit. Confidence: high. Tiny stakes: 0.986° a day and 780 days come out the same either way. The learner meets "365.26" in interplanetary and "365.25" one lesson later.
Places:
- `content/10-orbits/12-interplanetary.md` (≈L330): "scaled to the Earth's 365.26 days at 1 AU it reads $T = 365.26\,a^{3/2}$ days" — OK. Also its problems, and `src/widgets/orbits/porkchop-plot.tsx` (≈L261) "orbitPath(EARTH, 365.26)".
- `content/10-orbits/16-lab-orbit-sandbox.md` (≈L362): "The Earth goes round once in 365.25 days, which is $0.986°$ a day" — WRONG (365.256 truncated)
- `content/10-orbits/16-lab-orbit-sandbox.md` (≈L364): "\frac{1}{1/365.25 - 1/687.0} \approx 780\ \text{days}" — WRONG (same)
- `content/10-orbits/10-perturbations.md` (≈L242): "The Earth goes round the Sun once in 365.24 days, so the direction to the Sun swings eastward against the stars by" — OK. This is the tropical year, the right one for sun-synchronous orbits, as in `glossary-orbits-2.yaml` "\frac{2\pi}{365.24\,\text{days}}", the case row "yr: 365.2422" and `src/widgets/orbits/sun-sync-designer.tsx` "const YEAR = 365.2422;". It gives 0.9856° a day either way.
- `365.25` as a years-to-days conversion is OK (Julian year): `content/10-orbits/10-perturbations.md` "yr: dpd * 365.25" and `content/10-orbits/16-lab-orbit-sandbox.md` "days: 365.25 * tof". The lab still shows "259 days".
Replacements:
- `content/10-orbits/16-lab-orbit-sandbox.md`: "The Earth goes round once in 365.25 days" → "The Earth goes round once in 365.26 days"
- `content/10-orbits/16-lab-orbit-sandbox.md`: "\frac{1}{1/365.25 - 1/687.0}" → "\frac{1}{1/365.26 - 1/687.0}"
Notes: "\approx 780\ \text{days}" and "$0.986°$ a day" are unchanged (python: 779.9 and 0.9856).

### Notation

#### N1. Symbol for the Earth's rotation rate: ω, Ω, ω_E and Ω_E (and R, R_⊕, R_E for its radius). Each lesson defines its own; no change needed.
Right value: §9 has no entry for either symbol. Every lesson defines the symbol where it first uses it, so nothing is ambiguous where it is read. Confidence: n/a (style).
Places:
- `content/01-mechanics/02-vectors-kinematics.md` (≈L275): "a point on the equator is carried east at $\omega R = 7.292\times10^{-5} \times 6{,}378\,\text{km} \approx 465\,\text{m/s}$"
- `content/01-mechanics/06-circular-motion.md` (≈L57): "I'll call that $\Omega$, capital, to keep it apart from the $\omega$ of anything else" (also `glossary-mech-2.yaml` "On Earth ($\Omega = 7.29\times10^{-5}\,\text{rad/s}$)")
- `content/04-flight/09-reference-frames.md` (≈L42): "$$\omega_E = \frac{2\pi}{86{,}164\,\text{s}} = 7.292\times10^{-5}\,\text{rad/s}$$" (also `content/10-orbits/08-launch-windows.md` ≈L127, `glossary-flight-2.yaml`, `glossary-orbits-2.yaml`)
- `content/11-gnc/02-inertial-navigation.md` (≈L389): "The Earth turns at $\Omega_E = 15.04\,°/\text{h}$" (also `glossary-gnc-1.yaml`)
- Radius: "$R_\oplus = 6{,}371\,\text{km}$" (delta-v-budgets ≈L358), "Use $R_\oplus = 6371\,\text{km}$" (three-body ≈L313), $R_E$ (satellite-networks, gnss, glossary-comms-3), plain $R$ elsewhere — each defined where used
Replacements: none recommended. Ω in circular-motion is deliberate and explained. Ω_E is the usual inertial-navigation symbol, and ω_E is defined in both reference-frames and launch-windows.

### Checked and consistent
- Earth μ = 3.986×10¹⁴ m³/s² / 398,600 km³/s² (built-in 3.986004418e14; widgets 398600.4418): ≈240 lines in 46 files (every part that uses it, widgets, §9). No other value anywhere. JPL 398,600.4355.
- Earth mass = 5.972×10²⁴ kg: 2 case rows (two-body-problem, three-body) + built-in `M_earth` 5.9722e24. NASA 5.9722.
- Sidereal day = 86,164 s / 23 h 56 min / 23.934 h / 1,436 min (widgets 86164.09): 49 lines in 16 files. Whenever the Earth's rotation is meant, it is the sidereal day: reference-frames, launch-windows, orbit-zoo and vis-viva say so explicitly. 86,400 s appears only in day/second conversions. vis-viva's "Use 86,400 s instead and the orbit comes out 77 km too high" checks out (76.9 km).
- Earth rotation rate = 7.292×10⁻⁵ rad/s (also 7.2921, 7.29) = 15.04°/h: 33 lines in 8 files (vectors-kinematics, circular-motion, reference-frames, inertial-navigation, launch-windows, glossaries, widgets). Computed 15.041°/h; 1°/h = 4.85×10⁻⁶ rad/s checks.
- Equatorial ground speed = 465 m/s (465.1 in one hint; widget "0.46 km/s"): 45 lines in 14 files, including the figure circular-motion-latitude.svg "Ω R = 465 m/s" and "40,075,000 m / 86,164 s". Computed 465.1 m/s with 6,378 km (464.6 with 6,371). Capstone's "about 0.4 km/s at the latitude of Florida" agrees.
- Surface gravity 9.78 m/s² (equator) / 9.83 (poles), centrifugal 0.034 m/s² (circular-motion ≈L146–148). μ/R² = 9.82 (gravitation ≈L85 and gravitation-radius-to-scale.svg). 8.69 m/s² and "0.885" at 400 km (gravitation ≈L94, L102). NASA equatorial 9.780.
- Escape speed: 11.2 km/s at the surface, 10.85 km/s (≈ 10.9) from 400 km, 62.6 MJ/kg. 23 lines in 8 files (gravitation, glossary-mechanics-b, vis-viva, oberth-plane-changes, interplanetary, two SVGs, glossary-orbits-2). Computed 11.19 / 10.85 km/s.
- J2 = 1.0826×10⁻³ (widget 1.08263e-3): 10 lines in 3 files (perturbations, glossary-orbits-2, _orbits2-util.ts). NASA 1082.63×10⁻⁶.
- Polar radius 21 km less than equatorial (perturbations ≈L85 "its polar radius 21 km less"; reference-frames ≈L83): 2 places. NASA 6,378.137 − 6,356.752 = 21.4 km.
- Earth's size: 12,742 km / "12,700 km across" / 40,075 km round: 8 lines in 6 files (circular-motion, gravitation, conic-orbits, keplers-equation, optical-comms + its SVG).
- Obliquity 23.4° (space-power ≈L246) / 23.44° (_launch-window-geometry.ts): 2 places agree. JPL 23.4393°.
- Earth's sphere of influence ≈ 925,000 km (interplanetary ≈L73, L121; glossary-orbits-3; _orbit-sim.ts `R_SOI` 9.25e8 m): 4 places. Computed 924,500 km.
- Sun–Earth Hill sphere / L1 / L2 ≈ 1.5 million km (three-body table 1.50 / 1.49 / 1.50 million km; glossary-orbits-3): 7 lines in 2 files. Computed Hill radius 1.496×10⁶ km.
- Earth's speed round the Sun 29.78 km/s (interplanetary ≈L141, L145) / 29.8 km/s (gravity-assist ≈L227, L360, L363): 5 places. NASA 29.78.
- Earth–Moon distance 384,400 km (3.844×10⁵ km, 3.844×10⁸ m; "384,000 km" in comms prose): 13 lines in 8 files (gravitation, two-body-problem, three-body, em-waves, laser-physics, optical-comms, built-in `d_moon`). NASA 384,400.
- Moon radius 1,737 km (built-ins 1.7374e6): 27 lines in 13 files. Moon g = 1.62 m/s² (3 case rows: vectors-kinematics, circular-motion, delta-v-budgets) / 1.6 (gravitation table). Moon escape 2.4 km/s (glossary-mechanics-b). NASA 1,737.4 km, 1.62, 2.38.
- Moon's period 27.3 d = 2.36×10⁶ s (gravitation ≈L47; table "≈ 27 days"), and the case row "2,360,592 s" (launch-windows). Orbital speed 1.02 km/s (gravitation table). "60 Earth radii", 0.00272 m/s² and the ratio 3,600 check. NASA 27.3217 d, 1.022 km/s.
- Moon's sphere of influence 66,000 km (glossary-orbits-3; computed 66,180). Earth–Moon Hill sphere 61,500, L1 58,000, L2 64,500 km (three-body ≈L136; computed Hill 61,525).
- 100 km lunar orbit: r = 1,837 km, 1.63 km/s, 118 min (vis-viva table ≈L255). Computed 1.634 km/s and 117.75 min with either μ.
- Earth–Moon light time 1.3 s (deep-space-network table ≈L352). Computed 1.28 s.
- AU = 1.496×10⁸ km / 1.496×10¹¹ m / "150 million km" (built-ins 1.495978707e11): 28 lines in 9 files.
- Light time 499 s / 8.3 min per AU: 8 lines in 3 files (error-correction, deep-space-network, glossary-comms-2). Computed 499.0 s.
- Sun μ = 1.327×10²⁰ m³/s² / 1.327×10¹¹ km³/s² (built-ins 1.32712440018e20): 37 lines in 9 files. JPL 1.32712440041e20.
- Sun mass 1.989×10³⁰ kg (two-body-problem ≈L94; three-body ≈L228; built-in 1.98847e30); "333,000 Earths". NASA 1.9884e30.
- Sun radius 696,000 km (two-body-problem ≈L94; three-body ≈L310–322): 4 lines in 2 files. NASA 695,700, which rounds to it.
- Sun surface temperature "about 5,770 K" (radiation-space ≈L50, Wien peak 0.5 µm) and "63 MW per m²" (engine-cooling). Computed σ·5,772⁴ = 62.9 MW/m². NASA T_eff 5,772 K.
- Solar constant 1,361 W/m² ("1.36 kW/m²"; widgets `S_SUN`/`S0` 1361; built-in `S_sun` 1361): 61 lines in 16 files. NASA 1,361.0.
- SVG figure text scanned for every value above: only 465 m/s, 6,371 km and 9.82 m/s² appear, all consistent.
- Not stated anywhere in the course (all spellings searched), so there is nothing to compare: the Earth's mean density, the ±3.4% annual swing of the solar constant, the Sun's luminosity, the Sun's angular size, the synodic month (29.5 d), and the Moon's perigee and apogee distances.

### Could not settle
- None. Every disagreement above has a computed or primary-source value.


---

<!-- slice: earth-orbits-launch -->

## Slice: earth-orbits-launch

### Disagreements (most serious first)

#### D1. What the course's 9.4 km/s to LEO assumes about the Earth's rotation: capstone-design contradicts delta-v-budgets and the ascent lab
Right value: the 9.4 km/s is built for a 400 km, 51.6° (Space Station-like) orbit flown north-east from Florida, which gets 0.29 km/s from the rotation; a launch due east from Florida would get 0.41 km/s. Evidence: the delta-v-budgets table and its author note "(400 km, ISS-like 51.6° orbit from Florida: 7.67 + 1.6 + 0.15 + 0.25 - 0.29)". Computed: 7.67 + 1.60 + 0.15 + 0.25 − 0.29 = 9.38 km/s. launch-windows' vector example independently gives a 283 m/s saving for the Space Station from the Cape. Confidence: high.
Places:
- `content/03-propulsion/04-delta-v-budgets.md` (≈L293): "| Item | Typical range (km/s) | 400 km, 51.6° orbit from Florida (km/s) |" — OK
- `content/03-propulsion/04-delta-v-budgets.md` (≈L299): "| Earth rotation | 0 to −0.46 | −0.29 |" — OK
- `content/03-propulsion/04-delta-v-budgets.md` (≈L302): "Why does it get only 0.29 km/s from the rotation when Florida has 0.41 to offer? Because an orbit tilted at 51.6° can't be reached by flying due east from there." — OK
- `content/04-flight/07-lab-ascent-sim.md` (≈L144): "The course figure is for an orbit like the Space Station's, which gets about 0.3 km/s from the rotation for nothing (a launch due east from Florida would get 0.4)." — OK
- `content/04-flight/07-lab-ascent-sim.md` (≈L273): "the course's 9.4 km/s already has the Earth's rotation taken off and this one doesn't, so like for like the optimizer is doing about 0.3 km/s better than the budget" — OK
- `content/14-capstone/06-capstone-design.md` (≈L172): "The 9.4 km/s we've been using is for a launch due east from mid-latitudes, where the Earth's rotation gives a head start of about 0.4 km/s at the latitude of Florida ([launch windows](lesson:launch-windows)). A polar or sun-synchronous orbit gives up most of that, so add it back." — WRONG
Replacements:
- `content/14-capstone/06-capstone-design.md`: "The 9.4 km/s we've been using is for a launch due east from mid-latitudes, where the Earth's rotation gives a head start of about 0.4 km/s at the latitude of Florida ([launch windows](lesson:launch-windows)). A polar or sun-synchronous orbit gives up most of that, so add it back." → "The 9.4 km/s we've been using is for an orbit like the Space Station's, flown north-east from Florida, where the Earth's rotation gives a head start of about 0.3 km/s ([Δv budgets](lesson:delta-v-budgets)). A polar orbit gets none of it, and a sun-synchronous one even pays about 0.07 km/s to fly slightly against the rotation ([launch windows](lesson:launch-windows)), so add 0.3 to 0.4 km/s back."
Notes: the "0.07 km/s" comes from launch-windows' Vandenberg sun-synchronous example (7.742 against 7.669 km/s, which I re-derived: +73 m/s against a non-rotating Earth). A polar orbit from 35° N pays about +10 m/s (√(7.67² + 0.38²) − 7.67). No problem answer changes. The capstone workbook's default `dvReq: 9.4` (`src/widgets/capstone/_cap2-vehicle.ts`) stays as it is.

#### D2. Vandenberg is made to launch north-east (or due east) in two problems; the course says Vandenberg launches south
Right value: Vandenberg launches south over the Pacific. It flies south-east to south-west headings. To the north and east is the Californian mainland. Evidence: the same lesson's range-safety aside, and the entry-guidance lesson, which treats Vandenberg as the polar site. Confidence: high.
Places:
- `content/10-orbits/08-launch-windows.md` (≈L335): "Vandenberg, in California, launches south over the Pacific, which is why it's the main US site for polar and sun-synchronous missions." — OK
- `content/10-orbits/08-launch-windows.md` (≈L156): "For a launch from Vandenberg (34.7° N), does the Earth's rotation help or hinder" (the sun-synchronous example) — OK
- `content/11-gnc/09-entry-guidance.md` (≈L160): "A polar launch would have left from Vandenberg, at about $35°$ north." — OK
- `content/10-orbits/08-launch-windows.md`, problem `launch-azimuth` (≈L95): case "  - {site: Vandenberg, lat: 34.7}" with the prompts "A rocket is launched north-east from {{site}} (latitude ${{lat}}°$) into an orbit of inclination ${{i}}°$." and "From {{site}}, at ${{lat}}°$ latitude, what north-easterly azimuth (in degrees clockwise from north) puts a satellite on an orbit inclined at ${{i}}°$?" — WRONG (the Vandenberg case only)
- `content/04-flight/09-reference-frames.md`, problem `inclination-from-azimuth` (≈L377): case "  - {site: \"Vandenberg\", lat: 34.74}" with `az: {range: [45, 90], step: 5}`, the prompt "A rocket leaves **{{site}}** (latitude ${{lat}}^\circ$) on an inertial azimuth of ${{az}}^\circ$", and the solution "due east ($90^\circ$) gives $i = \phi$, and that's the lowest inclination the site can reach without a plane change" — WRONG (the Vandenberg case only)
- `content/01-mechanics/06-circular-motion.md`, problems `rotation-bonus` and `ground-speed-needed` ("flying due east from the latitude of {{site}}"), and `content/04-flight/09-reference-frames.md`, problem `surface-speed` — OK. They ask only for the ground's speed, or about a hypothetical launch from that latitude.
Replacements:
- `content/10-orbits/08-launch-windows.md`: "  - {site: Vandenberg, lat: 34.7}\n" → "" (delete the line; it occurs once in the file)
- `content/04-flight/09-reference-frames.md`: "  - {site: \"Vandenberg\", lat: 34.74}\n  - {site: \"Kourou\", lat: 5.24}" → "  - {site: \"Kourou\", lat: 5.24}" (this two-line anchor is unique to `inclination-from-azimuth`; the Vandenberg row of `surface-speed` stays)
Notes: the problem ids are unchanged; the case pools shrink to 4 and 3 sites. If a replacement site is wanted, avoid these: Wallops, whose Antares flights to the Space Station headed south-east (Space.com on the OA-5 launch: "toward the southeast and on a course directly away from the U.S. mainland"); Tanegashima, which flies east-south-east (D6); and Starbase, which flies east (see Could not settle). Baikonur in `inclination-from-azimuth` would create a new clash with D3 for azimuths above about 65°.
There is a milder version for the Cape, which I would leave alone. `launch-azimuth` lets i reach 85°, and `azimuth-for-inclination` lets it reach 65°. On the north-east branch the Cape's azimuth then falls to 6° and 29° respectively, which is north to north-north-east. That is outside the aside's "roughly between north-east and south-east", and the aside's polar corridor runs south, down the coast. Both prompts say plainly that they want the north-east branch as a geometry exercise, so this would mislead little.

#### D3. A GTO "launched due east from Baikonur" at 45.9°, while orbital-elements says about 51.6° is the lowest inclination Baikonur can reach
Right value: launches from Baikonur don't fly due east (the spent stages would fall on China). orbital-elements gives about 51.6° as the practical minimum. Proton GTO missions in fact start from a 51.5° parking orbit (general knowledge, not re-checked online). Confidence: high that the two places disagree.
Places:
- `content/10-orbits/04-orbital-elements.md` (≈L32): "It's roughly the lowest inclination that Russian rockets launched from Baikonur, at 45.9° N, can reach while their spent stages still come down on Russian and Kazakh territory rather than on China." — OK
- `content/10-orbits/07-oberth-plane-changes.md`, problem `combined-apogee` (≈L312): case "  - {site: Baikonur, lat: 45.9}" with the prompt "A satellite is launched due east from {{site}} (latitude ${{lat}}°$) into a GTO with perigee altitude ${{zp}}\,\text{km}$ and apogee at $42{,}164\,\text{km}$ radius, inclined at ${{lat}}°$." — WRONG for Baikonur
- `content/03-propulsion/04-delta-v-budgets.md`, problem `rotation-gain`: "How much eastward speed does the Earth's rotation give a rocket launched due east from {{site}}" (with Baikonur and Plesetsk among the cases) — acceptable. The quantity asked for is a property of the latitude, and the second prompt words it as a hypothetical ("How much $\Delta v$ does the Earth's rotation save on a launch due east?").
- `content/10-orbits/08-launch-windows.md`, problems `ground-relative-speed` (i from 50°) and `window-spacing` (i from 50°) with Baikonur — OK, within the "roughly"
Replacements:
- `content/10-orbits/07-oberth-plane-changes.md`: "  - {site: Baikonur, lat: 45.9}\n" → "" (delete the line; it occurs once in the file)
Notes: the problem id is unchanged; Cape Canaveral, Kourou and Tanegashima remain.

#### D4. The Cape's eastward ground speed: 408 m/s in reference-frames, 409 m/s in four other lessons
Right value: about 409 m/s. On the WGS-84 ellipsoid at 28.56° N the distance from the axis is 5,606 km, and × 7.2921e-5 rad/s that gives 408.8 m/s. A sphere of the mean radius (6,371 km) gives 408.1 m/s; 465 × cos 28.5° gives 408.7 m/s. Each lesson's figure follows from its own stated radius and latitude, so this is a third-figure difference. Confidence: high.
Places:
- `content/04-flight/09-reference-frames.md` (≈L26): "carried east by the turning of the Earth at about $408\,\text{m/s}$, which is roughly Mach 1.2" — WRONG (by 1 m/s; consistent with the lesson's own R = 6,371 km)
- `content/04-flight/09-reference-frames.md` (≈L100): "\times \cos28.56^\circ = 408\,\text{m/s}$$" — OK as computed
- `content/04-flight/09-reference-frames.md` (≈L102): "That's the 408 m/s we started the lesson with." — see Replacements
- `content/04-flight/09-reference-frames.md` (≈L108): "| Cape Canaveral | 408 |", followed (≈L110) by "This is the head start that gets credited in [the Δv budget](lesson:delta-v-budgets)." — the linked budget credits 409
- `content/04-flight/09-reference-frames.md` (≈L435): "about $408\,\text{m/s}$ at the Cape"; recap (≈L442): "which is 408 m/s at the Cape." — same
- `content/01-mechanics/02-vectors-kinematics.md` (≈L275): "that's $465 \times \cos 28.5^\circ \approx 409\,\text{m/s}$" — OK
- `content/01-mechanics/06-circular-motion.md` (≈L39): "| Cape Canaveral, Florida | $28.5^\circ$ | about $409\,\text{m/s}$ |" — OK
- `content/03-propulsion/04-delta-v-budgets.md` (≈L287): "it's $465 \times \cos 28.5° = 409\,\text{m/s}$, for nothing." and (≈L312) "| Cape Canaveral, Florida | 28.5° N | 409 m/s |" — OK
- `content/10-orbits/08-launch-windows.md` (≈L129): "multiplied by $\cos 28.5° = 0.879$, it's $409\,\text{m/s}$" — OK
Replacements (optional; one sentence reconciles the two, and nothing else needs to change):
- `content/04-flight/09-reference-frames.md`: "That's the 408 m/s we started the lesson with." → "That's the 408 m/s we started the lesson with. (Other lessons say 409 m/s: on the real, slightly flattened Earth the Cape is about 10 km farther from the axis than on a sphere of the mean radius.)"
Notes: the root cause is the choice of Earth radius, which is outside this slice. No problem answer changes. `surface-speed` states 6,371 km in its prompt, and its answer follows.

#### D5. A callback in vectors-kinematics answers "the question we started with" with the wrong number from the opening
Right value: the opening's question ("Why that much?") is about 7.67 km/s at 400 km; 7.8 km/s is the cutoff speed in the sentence before it. Confidence: high (a matter of reading). Low severity.
Places:
- `content/01-mechanics/02-vectors-kinematics.md` (≈L27): "and yet anything in it is moving at 7.67 km/s. Why that much? Hold on to the question. By the end of the lesson we'll have a number very close to it" — OK
- `content/01-mechanics/02-vectors-kinematics.md` (≈L174): "And there's the answer to the question we started with. It's close to the 7.8 km/s of the opening. The small difference comes from the extra height of a real orbit." — WRONG reference (7.9 is close to both, but the question was about 7.67)
Replacements:
- `content/01-mechanics/02-vectors-kinematics.md`: "It's close to the 7.8 km/s of the opening." → "It's close to the 7.67 km/s of the opening."
Notes: the next sentence ("The small difference comes from the extra height of a real orbit") stays true, since 7.9 → 7.67 is the 400 km height.

#### D6. Tanegashima "heads north-east" in a launch-windows problem; Japanese launches leave Tanegashima to the east-south-east (not a contradiction inside the course)
Right value: JAXA's press release for the first H-IIB/HTV launch, bound for the Space Station's 51.6° orbit, says "The launch azimuth was 108.5 degrees." (global.jaxa.jp/press/2009/09/20090911_h2bf1_e.html). Confidence: high on the fact. Severity: lowest. No other place in the course gives Tanegashima's direction. The answer is unchanged on the mirror south-east branch, since the east component, and so the ground-relative speed, is the same.
Places:
- `content/10-orbits/08-launch-windows.md`, problem `ground-relative-speed` (≈L169): case "  - {site: Tanegashima, lat: 30.4}" with the prompts "A rocket from {{site}} (latitude ${{lat}}°$) heads north-east into a ${{z}}\,\text{km}$ circular orbit inclined at ${{i}}°$." and "A vehicle is launched north-east from {{site}}" — WRONG for Tanegashima (harmless to the answer)
Replacements (optional):
- `content/10-orbits/08-launch-windows.md`: "  - {site: Tanegashima, lat: 30.4}\nparams:\n  i: {range: [50, 70], step: 1}" → "params:\n  i: {range: [50, 70], step: 1}" (the anchor is unique to `ground-relative-speed`; the Tanegashima row of `window-spacing` stays, since that problem makes no claim about direction)
Notes: `07-oberth-plane-changes.md` `combined-apogee` also has "launched due east from" Tanegashima. That is a hypothetical I did not try to settle (H-IIA's real GTO inclination depends on yaw steering).

### Notation

- **Which Earth radius the Orbits part uses** (a note against AUTHORING §9, not against any lesson). §9 says "the Orbits part uses 6,378 km for orbit geometry, and the vis-viva lesson explains the difference".
  - Orbits lessons 01–05 (two-body, conic-orbits, vis-viva, orbital-elements, keplers-equation), 15 (three-body) and 16 (lab-orbit-sandbox) use 6,371 km in both text and problems. vis-viva's reference table gives "| 400 km circular | 6,771 | 7.67 | 92.4 min |".
  - Lessons 06–14 use 6,378 km. `06-orbital-maneuvers.md` (≈L215) announces the switch: "(The earlier lessons used the mean radius, 6,371 km. I've switched …)".
  - vis-viva (≈L257) does explain 92.4 against 92.6.
  - Every 92.4 and 92.6 in the course follows its own stated radius. Scanning every `problem` block in `content/`, none uses `R_earth` or 6,371 while its text says 6,378, or the reverse.
  - Suggested wording for §9: "the Orbits part uses the mean radius, 6,371 km, through orbital elements and Kepler's equation, and the equatorial 6,378 km from orbital maneuvers on (that lesson says so); the vis-viva lesson explains the difference".
  - Widgets follow the same split: conic-explorer and equal-areas use `R_BODY = 6371`, and labs/_orbit-sim uses `R_EARTH`. hohmann-transfer, cw-relative-motion, sun-sync-designer and launch-window use 6,378(.137). orbit-3d (`RE = 6378`) sits in orbital-elements, which uses 6,371, but its defaults (a = 16,000 km, e = 0.3) show nothing that conflicts with the text.

### Checked and consistent
- 400 km circular speed = 7.67 km/s: 45 lines in 19 files (content and widgets), all for 400 km. The four-figure values follow their radius: 7.669 (6,378 km: orbital-maneuvers, launch-windows, rendezvous, lamberts, perturbations) and 7.673 (6,371 km: two-body). Computed 7.6686 / 7.6726.
- 400 km period = 92.4 min with 6,371 km / 92.6 min with 6,378 km.
  - 92.4: circular-motion, vis-viva table and recap, orbital-elements (5,544 s, 23.2° shift), glossary-orbits-1, glossary-orbits-3, space-power.
  - 92.6: orbital-maneuvers, rendezvous (n = 1.131e-3 rad/s), approximations (a ≈ 6,780 km, 5,556 s; self-consistent), glossary-orbits-3 parenthesis, vis-viva note.
  - Computed 92.41 / 92.56. gravitation's "92 min" is fine.
- Generic orbital speeds:
  - 7.8 km/s at cutoff (anatomy, glossary-anatomy, figures, rocket-equation, ascent pages, widgets);
  - 7.7 km/s (gravitation, ascent-trajectories, lab, reentry, systems);
  - 7.9 km/s = √(gR) at the surface (vectors-kinematics, circular-motion, gravitation 7,910 m/s);
  - 7,788 m/s at 200 km (ascent-guidance; computed 7,784 / 7,789).
  - "about 90 minutes" for an orbit in entry-guidance is fine.
- 550 km period: 95.6 min (orbit-zoo, 6,378 km) / 95.5 min (comms, power, 6,371 km); computed 95.65 / 95.50. Starlink itself is not in this slice.
- ISS:
  - 51.6° / 51.64° (35 lines, 22 files, including the launch-window-globe default); about 400 km; a ≈ 6,790 km (orbital-elements);
  - 15½ revolutions a day (computed 15.56–15.58); 23° shift per revolution;
  - nodal regression about −5°/day (computed −4.995°/day). So launch windows come "about 20 minutes sooner than a sidereal day would bring them, which is about 24 minutes earlier by the clock each day" (launch-windows; computed 19.9 and 23.9 min);
  - reboost 19–20 m/s a year; decay 50–150 m a day.
  - From the Cape: azimuth 44.9° / 45° inertial and 42.7° relative to the ground, 7.386 km/s, a 283 m/s saving, which agrees with the budget's 0.29 km/s.
- LEO = "roughly 300 to 2,000 km altitude, with periods of about 90 to 127 minutes" (glossary-orbits-3; the same in orbit-zoo and its SVG); MEO from 2,000 km. Computed 127.2 min at 2,000 km.
- GEO:
  - 42,164 km (35 lines, 11 files), 35,786 km (33 lines, 18 files), 3.07 / 3.075 km/s (11 files), one sidereal day = 86,164 s = 23 h 56 min (42 lines, 16 files), "about 36,000 km".
  - Using 86,400 s gives 77 km too high (computed 77 km).
  - "a ninth of the way to the Moon" for the radius (0.110) and "a tenth" for the altitude (0.093) are both right.
- GTO and Hohmann transfer:
  - 250 km perigee (vis-viva): v_p = 10.20 km/s, v_a = 1.60 km/s, a = 24,393 km, T = 37,900 s ≈ 10.5 h, "a little over five and a quarter hours" to apogee (computed 5.26 h); circularizing costs 1.47 km/s, or about 1.8 with the Cape's 28.5° (computed 1.83).
  - 400 km (orbital-maneuvers): 2.40 + 1.46 ≈ 3.85 km/s, 19,050 s ≈ 5.29 h, "5.3 hours" in the recap, and a phase of 79.6° (computed 2.398 + 1.457 = 3.854 km/s and 5.29 h). The hohmann-transfer widget default gives the same.
  - Combined apogee burn: 1.82 km/s from the Cape and 1.47 from Kourou (oberth, glossary-orbits-2), against 2.97 km/s as separate burns.
  - A 28.5° plane change in LEO costs 3.78 km/s, about 130 m/s per degree.
  - Δv map: LEO→GTO 2.4 + GTO→GEO 1.8 = 4.2 km/s; coplanar 3.9.
  - Glossary: about 1.5 km/s from Kourou and 1.8 km/s from the Cape.
- Δv to LEO = 9.4 km/s: 41 lines in 18 files, including ascent-lab ("course figure ≈ 9.4 km/s"), staging-payload `DV_LEO = 9400` and _cap2-vehicle `dvReq: 9.4`. Starship's 9.5 km/s is stated as an assumption. booster-recovery's ideal 9,245 m/s is "a little short of the 9.4 km/s … losses included" (fine). The only exception is the capstone wording in D1.
- How the budget splits (delta-v-budgets, glossary-prop-1, ascent-trajectories):
  - gravity 1.2–1.6, drag 0.05–0.15, steering 0.05–0.35, rotation 0 to −0.46 km/s;
  - total 8.5–9.8 km/s; worked case 9.38 km/s.
  - The lab's "1 to 2 km/s" of losses is compatible.
- Δv-map legs: TLI 3.1, LOI 0.8–0.9 (0.85), lunar descent 1.8–2.0 (1.9), LEO → lunar surface ≈ 5.9 km/s. The table, SVG text, alt text, glossary-prop-1 and the map-to-propellant cases all agree. No separate lunar ascent figure is stated.
- Escape: 10.85 km/s at 400 km (computed). Apollo left LEO at about 10.8 km/s, slightly below local escape (gravitation; local escape at 185 km is 11.0 km/s); 11.2 km/s at the surface.
- Earth–Moon transfer time: not stated in any lesson or glossary. The hohmann-transfer widget's LEO → Moon preset computes a Hohmann time (≈5.0 days), but there is no text to compare it with.
- Sun-synchronous:
  - 500–800 km, i ≈ 97–99°, 95–101 min (orbit-zoo);
  - 700 km → 98.2° (computed 98.19°; the sun-sync-designer widget uses RE 6,378.137 and J2 1.08263e-3);
  - 0.9856°/day (perturbations); "≈ 98°" (launch-windows);
  - from Vandenberg it costs 73 m/s more than a non-rotating Earth and 455 m/s more than a launch due east (computed).
- Molniya and critical inclination:
  - 63.4° / 116.6° (28 lines, 16 files);
  - period 12 h / 11 h 58 min / half a sidereal day; a = 26,562 / 26,560 / ≈ 26,600 km; e ≈ 0.74;
  - perigee and apogee: conic-orbits gives "about 500 km … to 40,000 km", orbit-zoo and the glossary give "600 → 39,800 km". These are rounded "about"s of the same orbit (a perigee of 500 km gives an apogee of 39,870 km).
  - keplers-equation's 8.8 h and "eight hours" over the north measure different things.
  - Tundra is mentioned once, with no numbers.
- Polar orbits: zero nodal regression (perturbations, glossary-orbits-2) and launches due north or south (launch-windows) — consistent.
- Halo and NRHO: JWST about 6 months; NRHO 6.5 days, 3,000 / 70,000 km.
- Launch-site latitudes:
  - Kourou 5° / 5.2 / 5.24; Cape 28.5 / 28.56 (LC-40); Starbase 26.0 / 25.99; Vandenberg 34.7 / 34.74 / about 35°;
  - Baikonur 45.9 / 45.96; Plesetsk 62.9; Tanegashima 30.4; Wallops 37.9 / 37.94.
  - None of Wenchang, Jiuquan, Sriharikota, Mahia, Kodiak or Vostochny appears.
- Rotation bonuses follow each lesson's own equatorial speed:
  - 465 / 465.1 m/s at the equator, Kourou 463, Baikonur 324, 35° N about 380 m/s;
  - Kourou − Cape ≈ 55 m/s, and "the site near the equator" against 35° N ≈ 80 m/s (circular-motion; computed 54 and 83 m/s);
  - Cape 408 or 409 m/s, see D4.
- The lowest reachable inclination equals the latitude: circular-motion, launch-windows, reference-frames (`inclination-from-azimuth` solution), oberth (≈L349), two-body (≈L144), glossaries, and the GTO glossary's "inclination set by the launch site". The orbital-elements range-safety remark is a practical limit on top of this (see D3).
- Range-safety directions: the launch-windows aside says Florida launches go "roughly between north-east and south-east". The Cape problems agree, with one mild exception noted under D2.
- Late launch: 0.2507° per minute, about 131 m/s after 5 minutes (computed), "over 100 m/s after five minutes".
- Shuttle cross-range: 2,000 km from Vandenberg at 35° N, with 90 min → 22.5° (computed 2,050 km).
- Insertion accuracy at 200 km: 1 m/s → 3.4 km at the far side (computed 3.38) and 0.1° → 11.5 km. The rule's "about 3.5 km" for LEO in general is fine.
- Reentry from LEO: 7.7 / 7.67 / 7.8 km/s, and the ballistic-entry widget's 7.8 km/s at 120 km. Lunar return appears only as "above about 10 km/s" (a threshold for radiative heating). Earth entry from Mars (11.5 km/s) is not in this slice.
- Widgets: no readout disagreements in launch-window-globe (defaults 28.5° / 51.64°, sidereal 86,164 s), sun-sync-designer, hohmann-transfer, cw-relative-motion (400 km, 6,378.137 km: n = 1.131e-3 as in rendezvous), constellation-viewer (GEO 35,786 km), orbit-3d, orbit-sandbox / _orbit-sim, ascent-lab, ballistic-entry, upper-stage-guidance, staging-payload or _cap2-vehicle.

### Could not settle
- Starbase on north-east azimuths. `content/04-flight/09-reference-frames.md` `inclination-from-azimuth` puts Starbase on 45–90° inertial azimuths, and `azimuth-for-inclination` asks for the "northeast branch" from Starbase (its solution does add "Which of the two a site can actually use depends on what lies downrange"). Starship flights from Starbase have gone east over the Gulf of Mexico. A 45–70° heading would cross the US Gulf coast. Nothing in the course says otherwise, so this is not a disagreement. Settling it needs the FAA-licensed azimuth range for Starbase (the Starship/Super Heavy environmental assessment documents).
- Kourou in the launch-windows `launch-azimuth` problem: north-east for i ≥ 8.2°. I believe Ariane's flights to the Space Station flew north-east, but I did not verify this.


---

<!-- slice: atmosphere-environment -->

## Slice: atmosphere-environment

Reference values: US Standard Atmosphere 1976 (USSA76), checked against a Python copy of the course's own
`atmosphere()` (src/widgets/lib/math.ts), which reproduces USSA76 to 86 km exactly. Above 86 km:
100 km 5.604e-7 kg/m³ at 195.08 K; 120 km 2.222e-8; 150 km 2.08e-9; 200 km 2.54e-10; 300 km 1.92e-11;
400 km 2.80e-12 (p ≈ 1.5e-6 Pa); 500 km 5.2e-13; 600 km 1.14e-13; 800 km 1.14e-14.
No repository file was changed.

### Disagreements (most serious first)

#### D1. Air density above 86 km in the figure toolkit: `atmosphere()` (and `stdAir()` above 120 km) disagrees with the densities the lessons state. Learners can't see it today.
Right value: USSA76, as listed above. These are the values glossary-flight, 01-atmosphere and 10-perturbations already use, and `_atmo.ts` tabulates them exactly up to 120 km. Confidence: high.
Places:
- `src/widgets/lib/math.ts` (≈L124–127): "// Thin upper atmosphere: scale height ≈ 6–7 km here; good enough for drag estimates." (code: `Math.exp(-(alt - 86000) / 6500)`, `T: 186.87`). WRONG above ≈95 km. At 95 km it is +25%. At 100 km it gives 8.1e-7 kg/m³ (+44%) and 186.9 K (real 195.1 K). It gives 3.7e-8 at 120 km (+67%), 3.7e-10 at 150 km (×0.18), 1.7e-13 at 200 km (×7e-4) and ≈7e-27 at 400 km, 15 orders of magnitude below the 3e-12 of 10-perturbations.
- `src/widgets/lib/math.ts` (≈L111): "/** 1976 US Standard Atmosphere (to 86 km), exponential extrapolation above. */". Same function.
- `src/widgets/flight/_atmo.ts` (≈L4–6): "`stdAir(h)` is the 1976 US Standard Atmosphere: the toolkit's `atmosphere()`" … "then a" / "slow exponential tail." (code: `/ 12_000` above 120 km). OK to 120 km, where its table matches USSA76 digit for digit, and fair to ≈150 km (−12%). WRONG above ≈170 km: 2.8e-11 at 200 km (×0.11), 6.8e-15 at 300 km, 1.6e-18 at 400 km (×6e-7).
- `content/04-flight/glossary-flight.yaml` (standard-atmosphere table, L62): "| 100 | 195.1 | 0.032 | $5.6\times10^{-7}$ |". OK.
- `content/04-flight/01-atmosphere.md` (≈L430): "At 100 km the density is about half a millionth of its sea-level value." OK.
- `content/10-orbits/10-perturbations.md` (≈L349): "| Density (kg/m³), very roughly | $2\times10^{-11}$ | $3\times10^{-12}$ | $5\times10^{-13}$ | $1\times10^{-13}$ | $1\times10^{-14}$ |". OK.
Replacements:
- `src/widgets/lib/math.ts`: "// Thin upper atmosphere: scale height ≈ 6–7 km here; good enough for drag estimates." → "// Above 86 km: a rough extension (6.5 km scale height, T held at 186.87 K), fair to ~100 km (+44% there) and far too thin above ~120 km (1e-15 of the real density at 400 km). Use flight/_atmo.ts stdAir to 120 km; never use this for orbital drag."
- `src/widgets/lib/math.ts`: "/** 1976 US Standard Atmosphere (to 86 km), exponential extrapolation above. */" → "/** 1976 US Standard Atmosphere (to 86 km), with a rough exponential extension above that is fit for ascent and entry but not for orbital drag. */"
- `src/widgets/flight/_atmo.ts`: " * slow exponential tail. All SI: altitude in metres." → " * 12 km exponential tail (fair to ~150 km, far too thin above 200 km, so not for orbital drag). All SI: altitude in metres."
Notes: No readout shows these values today. atmosphere-profile (to 110 km), the ballistic entry model (starts at 120 km and goes down) and terminal-fall use `stdAir` below 120 km, where it is correct. The ascent lab tabulates `atmosphere()` only to 88 km (`ATM_KNOTS` in `src/widgets/labs/_ascent-model.ts`) and continues the 80–88 km slope above that, a scale height of about 6.2 km. The booster-recovery model (`src/widgets/gnc/_gnc2-recovery.ts` L37, L135) calls `atmosphere()` up to its 100–140 km apogee, where the drag is negligible either way, and none of its readouts depends on density above 86 km. expansion-altitude (0–80 km) and thrust-terms (0–60 km) stay inside the valid range. The risk is reuse: the comment says "good enough for drag estimates", and a decay or lifetime figure for 10-perturbations built on it would be wrong by many orders of magnitude. The sturdier fix, which is the owner's call, is to move the `UPPER` table from `_atmo.ts` into `math.ts` so that the two models agree up to 120 km.

#### D2. Mach number at Falcon 9 Max-Q: the 03-max-q recap says "just after Mach 1", but the same lesson's worked example and the next lesson say about Mach 1.5
Right value: about Mach 1.5. That is 460 m/s at 12 km, where a ≈ 295 m/s, so Mach 1.56. The vehicle passed Mach 1 a few seconds earlier. Confidence: high (the lessons' own arithmetic).
Places:
- `content/04-flight/03-max-q.md` (≈L194): "so 460 m/s is Mach 1.56, and the vehicle is well past the speed of sound." OK.
- `content/04-flight/03-max-q.md` (≈L298): "The Falcon 9 goes through Mach 1 shortly before Max-Q, so the buffeting and the peak pressure arrive within seconds of each other." OK.
- `content/04-flight/04-supersonic-shocks.md` (≈L29): "the same rocket is doing about Mach 1.5 when the air loads on it are at their highest". OK.
- `content/04-flight/04-supersonic-shocks.md` (≈L206): "At Max-Q the vehicle is flying at Mach 1.56 at 12 km". OK.
- `content/04-flight/03-max-q.md` (≈L349, recap): "- For the Falcon 9 the peak is about 30 to 35 kPa near 12 km, just after Mach 1." WRONG as most readers will take it (a Mach number just above 1). It is right only as a statement about timing.
Replacements:
- `content/04-flight/03-max-q.md`: "near 12 km, just after Mach 1." → "near 12 km, at about Mach 1.5, seconds after it passes Mach 1."
Notes: low to medium. Recap lines are what learners carry away.

#### D3. How a barometer's resolution falls off with height: 17-sensors says "by a factor of e every 8.4 km" (its problem runs to 25 km), but the atmosphere lesson says the scale height is 6.3 km above 11 km
Right value: the e-folding length of pressure is 8.4 km only near the ground (288 K) and 6.3 km in the 217 K layer from 11 to 20 km. At 25 km the 8.4 km isothermal model gives 5.2 kPa against the real 2.55 kPa, and it understates the altitude noise there by about 1.6× (1.6 m against the real 2.6 m per pascal). Confidence: high.
Places:
- `content/04-flight/01-atmosphere.md` (≈L202): "about $217\,\text{K}$ between 11 and 20 km, and there the same formula gives $6.3\,\text{km}$. So the Earth doesn't have one scale height." OK.
- `content/07-electronics/17-sensors.md` (≈L193): "an isothermal atmosphere with [[scale-height]] $H \approx 8.4\,\text{km}$". OK: this is the sea-level value, and the lesson adds "below a few kilometers the two agree to within a few percent", which checks (3 km: +1% in pressure, +3% in altitude).
- `content/07-electronics/17-sensors.md` (problem baro-resolution, ≈L230 and L248): "hkm: {range: [0, 25], step: 1}" and "The same sensor gets worse as it climbs, by a factor of $e$ every $8.4\,\text{km}$, because there's less pressure left to change." The closing sentence is WRONG for the real atmosphere above ≈10 km. The computed answer is fine, because the prompt says "In the isothermal atmosphere".
Replacements:
- `content/07-electronics/17-sensors.md`: "by a factor of $e$ every $8.4\,\text{km}$, because there's less pressure left to change." → "by a factor of $e$ every scale height, because there's less pressure left to change. That's 8.4 km in this model. In the real, colder air above 11 km it's nearer 6.3 km, so a real sensor degrades faster."
Notes: low. Narrowing `hkm` to [0, 10] would also remove the conflict. The problem id stays the same either way.

#### D4. Where "low orbit" ends: 2,000 km (orbit zoo and the LEO glossary) or "below ~1,000 km" (space-environment hazard table)? The LEO glossary also credits its 2,000 km edge to the inner belt, which the belt entries start at 1,000 km
Right value: by convention LEO runs to 2,000 km. The inner belt starts near 1,000 km (lower over the South Atlantic Anomaly). Each number is right for what it means, but the wording makes them read as two values for the same thing. Confidence: medium.
Places:
- `content/10-orbits/11-orbit-zoo.md` (≈L42): "| [LEO](term:low-earth-orbit) | ≈ 300–2,000 km | 90–127 min |". OK.
- `content/10-orbits/glossary-orbits-3.yaml` (low-earth-orbit, short): "Orbits from roughly 300 to 2,000 km altitude". OK.
- `content/10-orbits/glossary-orbits-3.yaml` (low-earth-orbit, long): "and the upper edge by convention and by the inner Van Allen belt." Loose: the belt begins near 1,000 km.
- `content/13-systems/glossary-systems.yaml` (van-allen-belts, long): "the inner belt spans about 1,000–6,000 km altitude". OK.
- `content/13-systems/01-space-environment.md` (≈L327): "| Low orbit (below ~1,000 km) |". Differs from the 2,000 km of the LEO entries.
Replacements:
- `content/13-systems/01-space-environment.md`: "| Low orbit (below ~1,000 km) |" → "| Low orbit, below the inner belt (under ~1,000 km) |"
- `content/10-orbits/glossary-orbits-3.yaml`: "and the upper edge by convention and by the inner Van Allen belt." → "and the upper edge by convention. The inner Van Allen belt begins around 1,000 km, so the upper part of LEO is already a harsher radiation environment."
Notes: low.

#### D5. Molar mass of air: 28.97 g/mol in thermo-gases, 28.96 g/mol in compressible-flow
Right value: 28.9644 g/mol (USSA76; it matches the R = 287.05287 J/(kg·K) in math.ts and _atmo.ts), which is 28.96 to four figures. Both values give R = 287. Confidence: high.
Places:
- `content/01-mechanics/11-thermo-gases.md` (≈L68): "| Air | 28.97 | 287 |". WRONG in the fourth figure (a common textbook rounding).
- `content/01-mechanics/11-thermo-gases.md` (≈L251): "($28.97/4.003 \approx 7.2$)". Same.
- `content/03-propulsion/06-compressible-flow.md` (≈L71, table L75–76, cases L95–96): "Air has $\mathcal{M} = 28.96\,\text{g/mol}$". OK.
Replacements:
- `content/01-mechanics/11-thermo-gases.md`: "| Air | 28.97 | 287 |" → "| Air | 28.96 | 287 |"
- `content/01-mechanics/11-thermo-gases.md`: "($28.97/4.003 \approx 7.2$)" → "($28.96/4.003 \approx 7.2$)"
Notes: nit.

#### D6. Range of Earth's scale height: the author note says "7-8.5 km"; every learner-visible place says "6 to 8.5 km". Author note, not shown.
Right value: 6–8.5 km, since RT/g is 6.3 km at 216.65 K and 8.4 km at 288 K. 7 km is the working value. Confidence: high.
Places:
- `content/04-flight/01-atmosphere.md` (L24, notes): "H ≈ 7-8.5 km." Author note (not shown). Lower bound WRONG.
- `content/04-flight/01-atmosphere.md` (≈L202): "you'll see anything from 6 to 8.5 km quoted". OK.
- `content/04-flight/01-atmosphere.md` (≈L452, recap): "The scale height $H = RT/g$ is 6 to 8.5 km on Earth". OK.
- `content/04-flight/03-max-q.md` (≈L47): "$H$ the scale height, 6 to 8.5 km on Earth", and (≈L85): "one scale height up, 6 to 8.5 km". OK.
- `content/04-flight/glossary-flight.yaml` (scale-height, short): "it lies between 6 and 8.5 km, and 7 km is the usual round number". OK.
Replacements:
- `content/04-flight/01-atmosphere.md`: "H ≈ 7-8.5 km." → "H ≈ 6-8.5 km (7 km working value)."
Notes: this is the "7–8.5 vs 6–8.5 km" pair the editor flagged. Only the author note is out of step.

### Checked and consistent
- Sea-level density = 1.225 kg/m³ (1.2 when rounded): 13 places (01-atmosphere, 02-aero-forces, 03-max-q, 08-reentry, glossary-flight, 08-attitude/06-rocket-6dof, 09-control/11-kalman-filter, 09-control/13-lab-tvc-hopper, 14-capstone/03-starship-flight, 05-structures/02-beams-bending, 03-propulsion/11b-injection-ignition, flight/_atmo.ts RHO0, math.ts).
- Sea-level pressure = 101,325 Pa / 101.3 kPa / 1.013 bar / 14.7 psi / 0.101 MPa: 15 places (01-units-estimation, 10-fluids, glossary-mech-2, 03-propulsion/01-thrust, 03-specific-impulse, 08-nozzle-performance, 16-design-an-engine, 14-capstone/05-mars-mission, 01-atmosphere, glossary-flight, 07-electronics/17-sensors, src/core/expr.ts `atm`, _gnc2-recovery P0, _atmo.ts P0, propb-chem ATM_BAR). The air column 101,325/9.81 ≈ 10,300 kg/m² (05-mars-mission) matches ρ0·H = 1.225 × 8.4 km.
- Sea-level temperature = 288 K / 288.15 K: 5 places (01-atmosphere, glossary-flight, 06-compressible-flow, 09-control/11-kalman-filter, math.ts).
- R_air = 287 J/(kg·K) (287.05287 in code): 7 places (01-atmosphere, glossary-flight, glossary-mech-2, 11-thermo-gases, 06-compressible-flow, math.ts, _atmo.ts).
- γ_air = 1.4: 8 places (11-thermo-gases, 12-thermo-processes, glossary-mech-2, 06-compressible-flow, 07-nozzle-flow, 04-supersonic-shocks, math.ts, _atmo.ts).
- Viscosity ≈ 1.8e-5 Pa·s: 2 places (glossary-flight reynolds-number; the 02-aero-forces problem offers 1.5–1.8e-5). Kinematic viscosity: not stated anywhere. Mean free path "of order 1e-7 m at sea level": stated once (04-supersonic-shocks), nothing to compare.
- Speed of sound = 340 m/s at 288 K and 295 m/s at 11–12 km (217 K). 343 m/s at 20 °C appears nowhere. 6 places in 5 files (06-compressible-flow text and table, glossary-prop-1, 03-max-q, 04-supersonic-shocks, 02-aero-forces subsonic-altitude choices 300/320/340 "roughly the speed of sound").
- Tropopause at 11 km / 216.65–217 K, lapse rate 6.5 K/km, up to 17 km in the tropics: 9 places (01-atmosphere text and layer table, glossary-flight troposphere and table, atmosphere-profile bands, math.ts layers, 06-compressible-flow "Air, 11 km 217 K", 04-supersonic-shocks "217 K at 12 km", 03-max-q). The 0.752^5.26 = 0.223 power law and the Kalman baro-Jacobian exponent 4.256 (= g/RL − 1) both check.
- Layer tops (stratosphere to ≈50 km and 271 K, mesosphere to ≈85 km and ≈187 K, thermosphere above 85 km at 1,000 K+; "between about 187 K and 288 K below 100 km"): 4 places (01-atmosphere, glossary-flight troposphere and barometric-formula, atmosphere-profile bands 11/50/85, _atmo.ts table 86–120 km).
- Scale height: RT/g = 8.4 km at 288 K and 6.3 km at 217 K; range 6–8.5 km; working value 7 km; density fit ≈8.5–9 km over 0–15 km and ≈7.2 km over 0–80 km (my fit: least squares 8.8 km for 0–15 km, 7.21 km for 0–80 km): 12 places (01-atmosphere, glossary-flight scale-height and barometric-formula, 03-max-q text and H choices 7–8.5, 02-aero-forces H choices 7–8, 08-reentry H = 7 km and heat-flux `exp(-alt/7.2)`, 07-electronics/17-sensors 8.4 km, atmosphere-profile caption, max-q-ascent `H = 8500`, _flight2-entry `H_AE = 7000`). The only odd one out is D6.
- Values at named altitudes (0, 1, 2, 3, 5, 6, 11, 12, 15, 16, 18, 20, 25, 30, 40, 50, 70, 80, 86–120 km), all within rounding of USSA76: 14 places (glossary-flight standard-atmosphere table; 01-atmosphere trust table, max-q example and density-two-step cases; 03-max-q "0.31" at 12 km; 04-supersonic-shocks "19.4 kPa" at 12 km; 02-aero-forces "about 7%" at 20 km and "0.36" at 11 km; 08-reentry "8.3e-5" at 70 km; 14-capstone/03-starship-flight 1/2/3/5 km; 00-preflight "a tenth … by about 18 km"; 09-control/11-kalman-filter "about half that at 6 km"; _atmo.ts table).
- Mass fractions (half below 5.5 km, 90% below 16 km, 99% below 31 km, 99.9% below 48 km; troposphere about three quarters; "halves with every 5.5 km"): 5 places (01-atmosphere, glossary-flight troposphere, figures/atmosphere-to-scale.svg "below 31 km", 03-propulsion/01-thrust, 03-propulsion/08-nozzle-performance "0.66 bar (roughly 3 to 4 km up)", which is right: 0.66 bar is at 3.5 km).
- Kármán line at 100 km (Kármán's own figure about 84 km; US 50 mi = 80 / 80.5 km): 6 places (01-atmosphere, glossary-flight, atmosphere-to-scale.svg, atmosphere-profile, _ascent-model `SPACE_APOGEE`, 02-math/01-approximations "100 km (edge of space)"). "Reaching 100 km is about 3% of the energy of orbit" (1 vs 30 MJ/kg) agrees across 01-atmosphere (×2), glossary-flight and 06-ascent-trajectories.
- Max-Q is typically at ≈12 km (10–15 km), ≈T+70 s, 30–35 kPa for a Falcon 9 (25–40 kPa in general, 30 kPa in illustrations, ≈32 kPa at 0.3 kg/m³ and 460 m/s): 12 places (03-max-q text, recap and author note; glossary-flight troposphere and dynamic-pressure; glossary-flight-2 max-q; 02-aero-forces table; 00-preflight T+1:10; 06-ascent-trajectories; 03-propulsion/04-delta-v-budgets; 05-rocket-stability; 07-lab "2 to 5 kPa"). The jet stream at 10–12 km agrees between 03-max-q and 05-structures/06-vehicle-loads. The airliner figure of ≈11 kPa at 11 km agrees between 02-aero-forces and glossary-flight.
- Density ratio from 100 km to 400 km ≈ 200,000: 01-atmosphere, against 5.6e-7 (glossary-flight) and 3e-12 (10-perturbations), gives 1.9e5. USSA76 gives 2.0e5. The committed text said "roughly 100,000"; the working tree already says 200,000, and no copy of 100,000 is left. This is the editor's "100,000 vs 200,000" pair, already settled.
- Densities from 300 to 800 km (2e-11, 3e-12, 5e-13, 1e-13, 1e-14) and the problem parameters (350 km 8e-12, 450 km 1.2e-12): 10-perturbations table, decay-per-day and reboost-budget, all within ≈15% of USSA76. The atomic-oxygen problem's 2–20e13 m⁻³ (13-systems/01-space-environment) fits ρ ≈ 3e-12 at 400 km (n ≈ 1e14 m⁻³).
- Pressure at 400 km ≈ 1e-6 Pa, "a hundred billion times lower": stated once (space-environment). It matches USSA76 (1.45e-6 Pa) and the 3e-12 kg/m³ at ≈1,000 K.
- Solar-cycle effect: an 11-year cycle, about tenfold above 200 km, "several times higher" at solar maximum: 3 places (10-perturbations text and reboost solution, glossary-orbits-2 orbital-decay).
- ISS decay of 50–150 m/day (90 m/day in the worked example) = "a couple of kilometers a month"; reboost ≈20 m/s a year: 7 places (10-perturbations L31, example and recap; glossary-orbits-2 orbital-decay and station-keeping; 01-atmosphere L430 and karman-meaning solution). The drag of ≈1e-6 m/s² at 400 km agrees between the 10-perturbations table and glossary-orbits-2 (example: 5.9e-7).
- Orbital lifetimes: below ≈300 km within weeks; the last ≈100 km in days; below ≈600 km a few years; a dead satellite at 550 km a few years; above 600 km decades to centuries; at 800 km "doesn't clear itself quickly"; at 1,000 km centuries. 8 places (glossary-orbits-3, 10-perturbations ×2, 11-orbit-zoo, 13-systems/01-space-environment ×3, 12-comms/14-satellite-networks "can stay up for years"). These match NASA ODPO's rule of thumb (several years below 600 km, decades at 800 km, a century or more above 1,000 km). The course's own decay law also checks: about 2 months at 300 km and about 3 days from 200 km, at β = 100 kg/m².
- Atomic oxygen: dominant between ≈200 and 700 km; arrives at 7.7 km/s with ≈5 eV; Kapton loses 3.0e-24 cm³ per atom: 2 files (space-environment text and problem; glossary-systems atomic-oxygen).
- Van Allen belts: inner ≈1,000–6,000 km (protons), outer ≈13,000–60,000 km (electrons); LEO at 550 km lies below them, GPS at 20,200 km sits in the outer belt, GEO in its outer part; the inner belt dips to low-orbit altitudes over the SAA: 6 places (space-environment table, belts figure title and labels, glossary-systems van-allen-belts and south-atlantic-anomaly, 03-orbital-data-centers "up toward the lower edge of the inner radiation belt", 02-space-power "inside the belts").
- Debris speeds ≈10 km/s (7–14 km/s in the problem): 4 places (space-environment example, problem and recap; glossary-systems space-debris). Parts tolerate "a few to a few tens of krad" (commercial) and "100 krad or more" (hardened) in space-environment, glossary-systems and 03-orbital-data-centers.
- Above 99.99% of the air when the first stage shuts down (01-atmosphere) and "above 99%" (06-ascent-trajectories) at ≈65–70 km: both are true, since p/p0 ≈ 1e-4 at 65 km.
- Found nowhere or only once, so nothing to compare: the altitude of Mach 1, a typical peak-heating altitude, the comms blackout band (11-gnc/02-inertial-navigation mentions blackout without numbers), the SAA altitude, a LEO dose rate (only "very roughly a krad a year" in 03-orbital-data-centers), astronaut dose limits (only "order one sievert" for a Mars trip in 14-capstone/05-mars-mission), the solar-wind speed, tracked-debris counts (only "tens of thousands" in 10-orbits/04-orbital-elements), Kessler thresholds, and the atomic-oxygen flux at the ISS.

### Could not settle
- "Below about 600 km, drag brings a dead satellite down within a few years" (`content/10-orbits/11-orbit-zoo.md` ≈L323) agrees with the other lessons and with NASA ODPO. But the course's own decay law ȧ = −ρ√(μa)/β, using its own 600 km density of 1e-13 kg/m³, gives a lifetime of about 30–40 years at β ≈ 100 kg/m² and mid-cycle density (≈5–10 years at solar maximum or β ≈ 20). "A few years" holds at the 600 km edge only for light, draggy satellites or high solar activity. Settling it needs the β the author had in mind. If the claim should cover typical satellites, "Below about 500 km" would be safer.


---

<!-- slice: materials -->

## Slice: materials

AUTHORING.md §9 has no material data and `src/core/expr.ts` has no material constants, so every decision below rests on the course's own majority value, a computation, or a primary source. All four disagreements are low severity: the material data in this course is unusually consistent.

### Disagreements (most serious first)

#### D1. Density of "aluminum" in the pressure-fed tank problem: 2,800 kg/m³ there, 2,700 kg/m³ everywhere else
Right value: 2,700 kg/m³. That is the course's own value for aluminum and Al–Li in every other place (more than a dozen, listed under "Checked and consistent"). 6061 is 2,700 and 2195 is 2,700 (2,710) in handbooks. 2,800 belongs only to particular high-strength alloys (2014 ≈ 2,800, 7075 ≈ 2,810, 2219 ≈ 2,840), and the problem names none of them. Confidence: high that it is an inconsistency, low that it misleads, because the prompt states the value it computes with.
Places:
- `content/03-propulsion/10-engine-cycles.md` (≈L80, problem `tank-mass`, prompt): "spherical aluminum tanks with a total volume of" … "Take $\rho_w = 2{,}800\,\text{kg/m}^3$ and a working stress of $250\,\text{MPa}$" — DIFFERS
- same problem (≈L77–78), derived: "m: 1.5 * p * 1e5 * V * 2800 / 2.5e8" and "mlow: 1.5 * 3e5 * V * 2800 / 2.5e8" — DIFFERS
- same problem (≈L88), solution: "\times \frac{2800}{2.5\times10^8} = {{m:3}}" — DIFFERS
- `content/05-structures/05-materials.md` (≈L50): "| Al–Li 2195 | 2,700 | 550 | 76 | 204 | 28 |" — OK
- `content/05-structures/03-pressure-vessels.md` (≈L357): "$437 \times 0.0047 \times 2700 \approx 5.5\,\text{t}$" — OK (the same kind of tank-mass sum, with 2,700)
- `content/13-systems/01-space-environment.md` (≈L229): "at aluminum's $2700\,\text{kg/m}^3$ the mass is" — OK
- `src/widgets/structures/_materials.ts` (≈L44): `name: "Aluminum 6061-T6", short: "Al 6061", rho: 2700` — OK
Replacements:
- `content/03-propulsion/10-engine-cycles.md`: "Take $\rho_w = 2{,}800\,\text{kg/m}^3$" → "Take $\rho_w = 2{,}700\,\text{kg/m}^3$"
- `content/03-propulsion/10-engine-cycles.md`: "m: 1.5 * p * 1e5 * V * 2800 / 2.5e8" → "m: 1.5 * p * 1e5 * V * 2700 / 2.5e8"
- `content/03-propulsion/10-engine-cycles.md`: "mlow: 1.5 * 3e5 * V * 2800 / 2.5e8" → "mlow: 1.5 * 3e5 * V * 2700 / 2.5e8"
- `content/03-propulsion/10-engine-cycles.md`: "\times \frac{2800}{2.5\times10^8}" → "\times \frac{2700}{2.5\times10^8}"
Notes: Change all four together: the prompt, both `derived` lines and the solution. The answer `m` and the comparison figure `mlow` both fall by 3.6% (a factor of 27/28). No tolerance or range needs changing. The prose before the problem ("around 40 times heavier than tanks at $3\,\text{bar}$") does not depend on density. If the author would rather keep 2,800, the alternative is to name the alloy (for example "spherical tanks of aluminum alloy 2014"), so a learner who has met 2,700 elsewhere can see why this value differs.

#### D2. Proof-test factor for a flight tank: "typically about 1.25 times" MEOP is the pressure-vessel (gas-bottle) figure; standards proof propellant tanks at 1.05–1.1
Right value: about 1.05–1.1 × MEOP for propellant tanks (pressurized structures) and about 1.25 for pressure vessels such as gas bottles. Sources:
- NASA-STD-5001B w/Change 3, Table 1 (metallic structures, prototype and protoflight): proof factor "N/A or 1.05", where 1.05 applies to propellant tanks and solid-motor cases only. The standard adds that a proof test used to screen for flaws may need higher factors, and it refers pressure vessels to ANSI/AIAA S-080/S-081. https://standards.nasa.gov/sites/default/files/standards/NASA/B-w/CHANGE-3/3/2022-10-24-NASA-STD-5001B-w-Change-3-Approved.pdf
- ECSS-E-ST-32-02C, Table 4-1 (pressure vessels): proof 1.25, burst 1.5. Tables 4-2 and 4-3 (pressurized structures, i.e. tanks that also carry flight loads): proof 1.1, burst 1.25 uncrewed and 1.4 crewed. https://ecss.nl/wp-content/uploads/standards/ecss-e/ECSS-E-ST-32-02C31July2008.pdf

Confidence: medium. The two places agree with each other, so this is a matter of precision against the standards, not a contradiction between lessons.
Places:
- `content/05-structures/03-pressure-vessels.md` (≈L138): "Each flight tank gets a [[proof-test]]: it's pumped up once to a pressure above MEOP, typically about 1.25 times" — IMPRECISE: right for a gas bottle, high for a propellant tank, and propellant tanks are the lesson's subject
- `content/05-structures/glossary-struct-1.yaml` (≈L167, `proof-test`): "Pressurizing every flight vessel once to a level above its maximum operating pressure (often around 1.25 times)" — IMPRECISE (same reason)
Replacements:
- `content/05-structures/03-pressure-vessels.md`: "it's pumped up once to a pressure above MEOP, typically about 1.25 times, which" → "it's pumped up once to a pressure above MEOP, by a factor of about 1.05 to 1.1 for a propellant tank and about 1.25 for a high-pressure gas bottle, which"
- `content/05-structures/glossary-struct-1.yaml`: "(often around 1.25 times)" → "(about 1.05 to 1.1 times for a propellant tank, about 1.25 times for a gas bottle)"
Notes: No problem uses the proof factor, so no answer changes. This does not touch the yield and ultimate factors of 1.25 and 1.4 used throughout the course: those are NASA-STD-5001B's protoflight factors for metallic structures (see "Checked and consistent"). If the author prefers to keep one round number, "for a gas bottle" is the honest qualifier to add.

#### D3. Specific stiffness of "aluminum": 28 MN·m/kg in the glossary, but the course's own "about 70 GPa" and 2,700 kg/m³ give 26
Right value: 28 is the value for aluminum–lithium 2195 (76 GPa / 2,700 = 28.1). Ordinary aluminum alloys give 26 (6061: 69/2,700 = 25.6; "about 70 GPa": 70/2,700 = 25.9). Evidence: computation. Confidence: high (a nit).
Places:
- `content/05-structures/glossary-struct-2.yaml` (≈L48, `specific-stiffness` long): "Aluminum (28), titanium (26) and steel (25 MN·m/kg) lie within about 15% of one another" — IMPRECISE: the Al–Li value given under the plain name
- `content/05-structures/05-materials.md` (≈L50): "| Al–Li 2195 | 2,700 | 550 | 76 | 204 | 28 |" — OK (labelled Al–Li)
- `content/05-structures/glossary-struct-1.yaml` (≈L21, `youngs-modulus` long): "aluminum alloys about 70 GPa" — OK (with 2,700 it gives 26)
Replacements:
- `content/05-structures/glossary-struct-2.yaml`: "Aluminum (28), titanium (26)" → "Aluminum–lithium (28), titanium (26)"
Notes: Nothing else changes. "Within about 15%" stays true: 28/25 = 1.12, and 28/24 = 1.17 if cold-rolled 301 is counted.

#### D4. Air fraction of a Shuttle silica tile: the course says "about 90%", NASA says 94%
Right value: about 94% air by volume. Source: NASA KSC fact sheet "Orbiter Thermal Protection System". It gives LI-900 a bulk density of 9 lb/ft³ (144 kg/m³) and says the tiles "consist of 6 percent solid phase and 94 percent air by volume". https://www3.nasa.gov/centers/kennedy/pdf/167473main_TPS-08.pdf. A check with the course's own tile density: 1 − 144/2,200 (fused silica) = 0.935. Confidence: high on the value, low on importance. The rounder "90%" is widely quoted, so this change is optional.
Places:
- `content/06-thermal/06-thermal-protection.md` (≈L229): "Shuttle tiles were about $90\%$ air by volume" — LOW by 4 points
- `content/06-thermal/figures/thermal-protection-tile.svg` (label under "silica fiber,"): "about 90% air" — same
- `content/06-thermal/06-thermal-protection.md` frontmatter `notes:`: "Shuttle tiles (90% air)" — same, author note (not shown)
- `content/06-thermal/glossary-thermal.yaml` (`ceramic-tile` short): "mostly air by volume" — OK
Replacements:
- `content/06-thermal/06-thermal-protection.md`: "Shuttle tiles were about $90\%$ air by volume" → "Shuttle tiles were about $94\%$ air by volume"
- `content/06-thermal/figures/thermal-protection-tile.svg`: "about 90% air" → "about 94% air"
Notes: Change the lesson and the figure together, or leave both. The new SVG label is the same length, so the drawing needs no layout change.

### Notation

#### N1. One lesson writes the unit of specific strength and stiffness three ways: "kN m/kg", "kN\,m/kg" and "kN·m/kg"
Right form: "kN·m/kg" and "MN·m/kg". The middle dot is the course's usual product sign: about 320 compound units in `content/` use it, for example "J/(kg·K)" and "kg·m²", and so do this lesson's own problems, the glossary and the `material-chart` widget. Confidence: medium, because AUTHORING has no explicit rule.
Places:
- `content/05-structures/05-materials.md` (≈L48, table header): "$\sigma_y/\rho$ (kN m/kg) | $E/\rho$ (MN m/kg)" — space
- same (≈L36): "dividing that by kg/m³ leaves N m/kg" — space; and "So $1\,\text{kN\,m/kg} = 1\,\text{kJ/kg}$" — thin space
- same (≈L59): "Every metal lands between 24 and 28 MN m/kg" — space
- same (≈L85): "a thousand of those is one kN m/kg"; (≈L108): "a million J/kg is one MN m/kg" — space
- same (≈L34, L87, L110, L347): "\text{kN\,m/kg}", "\text{MN\,m/kg}" in math — thin space
- same (≈L77–81, L103–106): "in kN·m/kg", "unit: kN·m/kg", "unit: MN·m/kg" — dot
- `content/05-structures/glossary-struct-2.yaml` (≈L46, L48): "about 24 to 28 MN·m/kg" — dot
- `src/widgets/structures/material-chart.tsx` (≈L51–52): `unit="kN·m/kg"`, `unit="MN·m/kg"` — dot
Replacements:
- `content/05-structures/05-materials.md`: every "N m/kg" → "N·m/kg" (in prose and the table header; this also covers "kN m/kg" and "MN m/kg")
- `content/05-structures/05-materials.md`: every "N\,m/kg" → "N·m/kg" (inside `\text{}` in math; "·" already renders inside `\text{}` elsewhere, e.g. "\text{J/(kg·K)}")
Notes: Typography only. No number changes.

### Checked and consistent
- Al–Li 2195 density = 2,700 kg/m³: 13 places compared (stress-strain table; materials table and skin example; buckling table; pressure-vessels cases, check sum, Falcon 9 sum and `derived`; glossary-struct-2; capstone-design case; `_materials.ts`; `_cap2-vehicle.ts`)
- Generic aluminum density = 2,700 kg/m³ (2.7 g/cm³): 4 places (space-environment ×3, `_materials.ts` al6061). The one exception is D1
- Al–Li Young's modulus = 76 GPa: 9 places (stress-strain, beams-bending, buckling, materials, vehicle-loads problem `loads-margin`, vibrations-modes Falcon 9 example, glossary-struct-2, `_materials.ts`, `bending-modes.tsx` E_SKIN)
- Generic aluminum E ≈ 70 GPa (6061-T6: 69): 7 places (stress-strain rod/tube problems, beams-bending, buckling ×2, glossary-struct-1 youngs-modulus short and long, `_materials.ts`)
- Al–Li σ_y 550 / σ_u 590 MPa, giving a working stress of 421 MPa: 10 places (stress-strain, materials, buckling, beams-bending "52 MPa … less than a tenth", pressure-vessels cases, table and Falcon 9 example, glossary-struct-2, capstone-design case, `_cap2-vehicle.ts`, `_materials.ts`, `_struct2-temps.ts`)
- 6061-T6 σ_y = 275 MPa (σ_u 310): 2 places (buckling, `_materials.ts`)
- Stainless density = 7,900 kg/m³: 8 places (materials, stress-strain, buckling table, thermal-circuits steel-line example, capstone-design case, `_cap2-vehicle.ts`, glossary-struct-2, `_materials.ts` ×2)
- Stainless E = 193–195 GPa; "steels close to 200": 6 places (stress-strain, materials, buckling, beams-bending, glossary-struct-1, `_materials.ts`)
- 304L σ_y 210 / σ_u 560 (working stress 168) and cold-rolled 301 σ_y 965 / σ_u 1,275 (working stress 772): 7 places (stress-strain table, materials table, pressure-vessels table, glossary-struct-2 "about 210" / "over 900", capstone-design 772, `_cap2-vehicle.ts` 772e6, `_materials.ts`)
- Ti-6Al-4V 4,430 kg/m³ / 114 GPa / σ_y 880 / σ_u 950 (working stress 679): 7 places (stress-strain, materials, pressure-vessels, beams-bending, buckling "more than 60% denser" = 4,430/2,700 = 1.64, glossary-struct-1 "about 110 GPa", `_materials.ts`)
- Quasi-isotropic CFRP 1,600 kg/m³ / 55 GPa / 600 MPa ultimate (working stress 429): 4 places (stress-strain, materials, pressure-vessels, `_materials.ts`)
- Inconel 718 8,200 kg/m³ / 200 GPa / σ_y 1,100 / σ_u 1,300: 4 places (materials, glossary-struct-2 `superalloy`, `_materials.ts`, `_struct2-temps.ts`)
- Specific strength and stiffness columns of the materials table (204/27/122/199/375/134; 28/25/24/26/34/24): every entry recomputed and correct. Specific stiffness of 24–28 MN·m/kg for metals (CFRP 34, "30 or more"): 6 places (materials table, text and recap; glossary-struct-2 short and long; `material-chart.tsx` computed). The only issue is the nit in D3
- Copper ≈ 13 and beryllium > 150 MN·m/kg: 1 place (materials). Verified: 120/8.96 = 13.4 and 287/1.85 = 155
- Buckling-limited mass ∝ ρ/√E (Al–Li 310, Ti 415, stainless 566), and "2.6 times as stiff … 1.6 times thinner … 2.9 times as dense … 1.8 times as heavy": 3 places (materials, buckling table). All recomputed
- Skin example, 1.46 mm and 3.9 kg/m² of Al–Li against 0.83 mm and 6.6 kg/m² of 301: 2 places (materials text, `materials-skin-sections.svg`). Verified
- Stainless tanks heavier than Al–Li by ≈ 1.7 (yield basis) and ≈ 1.6 (allowable basis, 7,900/772 ÷ 2,700/421 = 1.596): 3 places (materials, capstone starship-architecture, capstone-design). Verified
- Cryogenic strength gains (304 yield roughly doubles, UTS ×2.5–3; Al–Li +20–30%; titanium more; ordinary carbon steel turns brittle): 4 places (materials, glossary-struct-2 cryogenic entry, `_struct2-temps.ts` 77 K column: 400/210, 690/550, 1,400/880, 340/275)
- Strength when hot (Al–Li fades above 150–200 °C; epoxy 120–180 °C; titanium about half its strength at 500 °C; stainless useful to ≈ 800 °C and melts ≈ 1,400 °C; Inconel 718 keeps nearly all of it past 600 °C): 9 places (materials text and recap; `materials-temperature-range.svg`, whose bar ends I decoded at x = 176.2 + 0.316·T; glossary-struct-2 ×4; mechanisms and booster-recovery "about half its strength at 500 °C"; `_struct2-temps.ts` 500 °C column; `material-chart.tsx` caption)
- Elongation at break (304L "more than 50%" / "40 to 55%"; Al–Li "about 10%" / "8 to 10%"; CFRP ≈ 1%): 3 places (stress-strain, glossary-struct-2 `ductility`, `_materials.ts` ef 0.55/0.10/0.011). The ranges overlap, so there is no disagreement
- Fracture toughness K_Ic (Al–Li ≈ 30, Ti-6Al-4V ≈ 60, 300-series ≥ 100 MPa√m): 3 places (fatigue-fracture table and problem cases, glossary). Both worked examples recomputed: leak-before-break 2a_c = 30.9 mm ≈ 6.6 t; edge-crack a_c = 5.7 mm
- Endurance limit (some steels have one, aluminum has none); Basquin exponent m ≈ 8–12: 2 places (fatigue-fracture, glossary)
- Fatigue scatter factor 4: 4 places (fatigue-fracture text "commonly 4", recap, problem choices [3, 4, 5], glossary S–N "often 4"). It matches NASA-STD-5001B's service-life factor of 4.0
- Factors of safety 1.25 on yield and 1.4 on ultimate (also 1.4 on buckling): 9 places (stress-strain text and margin example, pressure-vessels, buckling, materials problems, vehicle-loads, glossary-struct-1 `factor-of-safety`, `_struct1-tank.ts` FS_YIELD/FS_ULT, `tank-sizing.tsx` readout, `_materials.ts` allowable()). This is NASA-STD-5001B Table 1's protoflight metallic row (yield 1.25, ultimate 1.4). The lesson's hedge "Some uncrewed vehicles use lower factors" covers ECSS-E-ST-32-02C's uncrewed 1.1/1.25. The burst factor of 1.4 in pressure-vessels is the same ultimate factor
- Thermal conductivity of copper ≈ 400 W/(m·K): 4 places (heat-transfer-modes table and problem case, glossary-thermal, `heat-modes.tsx`)
- Copper-alloy liner k ≈ 320: 3 places (engine-cooling example; "sixteenfold" = 320/20; `cooling-wall-temperature.tsx`)
- Aluminum k: table 120–200; values used are 120 (thermal-circuits ×2, `wall-profile.tsx`), 150 and 170 (thermal-circuits, heat-transfer-modes case). 6 places, all inside the range
- Stainless k ≈ 15: 5 places (heat-transfer-modes table, glossary-thermal, thermal-circuits, `heat-modes.tsx`, `wall-profile.tsx`). Titanium k ≈ 7: 1 place (thermal-circuits; handbook 6.7)
- Foam k ≈ 0.03: 6 places (heat-transfer-modes, glossary-thermal, thermal-circuits, cryogenics, two widgets)
- Nickel superalloy k ≈ 20: 2 places (engine-cooling, `cooling-wall-temperature.tsx`)
- Copper-alloy melting point ≈ 1,350 K: 2 places (heat-transfer-modes; engine-cooling "a comfortable 600 K below its melting point" from 750 K)
- Copper hot-wall limit: problem range 700–850 K against the widget's 800 K. 2 places, consistent
- Superalloy temperature limits: 3 places, no contradiction. The structures lesson says Inconel 718 keeps its strength past 600 °C, and the SVG bar fades by about 700 °C. `cooling-wall-temperature.tsx` gives a generic "nickel superalloy" a hot-face limit of 1,100 K (≈ 830 °C). Engine-cooling says 1,600 K is "more than the alloy can take". These are different criteria, and probably different alloys: 1,100 K is reasonable for solid-solution superalloys such as 625 or 230, high for 718
- Niobium-alloy service temperature ≈ 1,500–1,600 K: 3 places (engine-cooling ×2, plus "a niobium wall can survive it" at 1,600 K). glossary-prop-2's "about 1,600 K for 0.3 MW/m²" is a radiative-equilibrium temperature, not a material limit, and it agrees with the lesson's worked (b) at ε = 0.8
- Specific heats: copper 385, steel ≈ 500, aluminum ≈ 900 J/(kg·K) (thermal-circuits table); a cool-down mean of c ≈ 400 for stainless (thermal-circuits, cryogenics ×2, each with its reason given). 4 places
- Silica-tile surface ≈ 1,500 K (≈ 1,260 °C) and RCC ≈ 1,900 K: 6 places (thermal-protection text ×4, problem cases, tile SVG "near 1,500 K"). This agrees with the NASA fact sheet above: tiles serve 1,200–2,500 °F, and the hottest surface reaches 3,000 °F (1,922 K)
- Tile density 144 kg/m³ (= NASA's 9 lb/ft³); tile k ≈ 0.07, inside the problem's range of 0.05–0.15 and the heat-transfer-modes table's "≈ 0.05–1": 4 places
- Shuttle aluminum limit ≈ 175 °C: 3 places (thermal-protection ×2, tile SVG "below about 175 °C"). It matches the NASA fact sheet's 350 °F (177 °C)
- "Some 24,000" Shuttle tiles: 1 place. The NASA fact sheet's counts sum to 24,277 (HRSI 20,525, LRSI 802, FRCI 2,950)
- Ablators: PICA-like 270 kg/m³ and density choices [270, 500, 1000]; effective heat of ablation "tens of MJ/kg", with an example at 25 and ranges of 10–50 and 15–40: 4 places
- Energy to take aluminum from room temperature to vapor ≈ 14 MJ/kg, and "about twice": 2 places (reentry). Computed: 14.1 MJ/kg
- Grid fins are titanium: 4 places (materials table, glossary-struct-2, mechanisms, booster-recovery). Starship changed from carbon fiber to stainless at the end of 2018: 2 places (materials, glossary-struct-2)
- Not stated anywhere in the course, so there is nothing to compare: 2219, 2024, 7075, 5052, 316, 17-4PH; coefficients of thermal expansion; shear moduli; titanium–LOX incompatibility; CFRP microcracking; GRCop, NARloy-Z, CuCrZr; C-103; Mo, W, Re, Invar, Kevlar; structural steel at 7,850 kg/m³ and 250 MPa; concrete and wood properties; Avcoat density; the names LI-900 and LI-2200; SLA-561V; PICA-X properties; cork as TPS

### Could not settle
- ANSI/AIAA S-080 and S-081 proof and burst factors (metallic pressure vessels and COPVs), to which NASA-STD-5001B defers: these standards are not freely available, so checking them needs a purchased copy. D2 rests on NASA-STD-5001B and ECSS-E-ST-32-02C instead, which agree on the pattern: higher proof factors for gas bottles than for propellant tanks.


---

<!-- slice: planets-interplanetary -->

## Slice: planets-interplanetary

### Disagreements (most serious first)

#### D1. Saturn's distance from the Sun: 9.537 AU in the orbits part, 9.58 AU in the power lesson
Right value: 9.54 AU. It is the semi-major axis in JPL's approximate mean elements, "9.53667594" au (https://ssd.jpl.nasa.gov/planets/approx_pos.html, Table 1). Venus 0.7233, Mars 1.5237 and Jupiter 5.2029, which both lessons use, come from the same table. It is also what Kepler III gives from the course's own Saturn period: (10,759/365.256)^(2/3) = 9.538. 9.58 (≈ 9.5826) and the NASA fact sheet's 1,432.041e6 km = 9.573 AU (https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html) are osculating values, which Jupiter pulls about 0.4% off the mean. All three are in circulation; what matters is to use one. Confidence: medium.
Places:
- `content/10-orbits/12-interplanetary.md` (≈L165): "- {planet: Saturn, a2: 9.537}" — OK
- `content/10-orbits/12-interplanetary.md` (≈L360): "- {planet: Saturn, T2: 10759}" — OK (Kepler III gives 9.538 AU)
- `content/12-comms/09-deep-space-network.md` (≈L193): "| 9.5 | Saturn | 79 min | ≈ 41 kbit/s |" — OK (rounded)
- `content/13-systems/02-space-power.md` (≈L104): "- {body: Saturn, d: 9.58}" — WRONG (the only one of its five rows not taken from the mean elements: Venus 0.723, Mars 1.524, Ceres 2.77, Jupiter 5.203)
- `content/13-systems/02-space-power.md` (≈L376): "at Saturn, 9.58 AU out, it's down to $1361/9.58^2 \approx 15\,\text{W/m}^2$" — WRONG
Replacements:
- `content/13-systems/02-space-power.md`: "- {body: Saturn, d: 9.58}" → "- {body: Saturn, d: 9.54}"
- `content/13-systems/02-space-power.md`: "at Saturn, 9.58 AU out, it's down to $1361/9.58^2 \approx 15\,\text{W/m}^2$" → "at Saturn, 9.54 AU out, it's down to $1361/9.54^2 \approx 15\,\text{W/m}^2$"
Notes: `power-at-distance`'s Saturn answer rises by 0.8%: the flux goes from 14.83 to 14.95 W/m², inside the default 2% tolerance, and "≈ 15" stays true. Nothing else depends on it. Going the other way instead (9.57 or 9.58 in 12-interplanetary) would break the agreement with the 10,759-day period the same lesson uses. Saturn's μ 3.793e7 and R 60,268 appear once each (14-gravity-assist) and match NASA's 37.931e6 and 60,268.

#### D2. Mars radius: the equatorial 3,396 km appears unlabelled in two problems, and one of the two areostationary altitudes is measured from the mean radius
Right value: mean radius 3,389.5 km (§9 rounds it to 3,390), equatorial 3,396.2 km (NASA Mars fact sheet, https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html). Both are right. 3,396 should be called "equatorial" wherever it is shown, and an altitude above the equator (areostationary) should be measured from the equatorial radius. Confidence: high. Severity: low; no answer is affected.
Places:
- `AUTHORING.md` §9 (≈L683): "Mars: $\mu = 4.283\times10^{13}$, $R = 3390\,\text{km}$, surface $g = 3.71$." — OK
- `content/01-mechanics/07-gravitation.md` (≈L73): "| Mars | $4.283\times10^{13}$ | 3,390 | 3.7 |" — OK (3,390 is used 32 times in 13 files, plus `R_mars` 3.3895e6 in src/core/expr.ts and `R_MARS` in src/widgets/lib/math.ts)
- `content/10-orbits/12-interplanetary.md` (≈L235): "Mars has $\mu = 4.283\times10^4\,\text{km}^3/\text{s}^2$ and a radius of 3390 km" — OK
- `content/10-orbits/08-launch-windows.md` (≈L212, L220): "- {body: Mars, R: 3396, day: 88643}" with the prompt "which has an equatorial radius of ${{R}}\,\text{km}$" — OK (labelled)
- `content/10-orbits/10-perturbations.md` (≈L165, L285): "- {body: Mars, mu: 42828, R: 3396, J2: 0.001956}" under "Here $R$ is the equatorial radius" — OK (J2 needs the equatorial radius)
- `content/10-orbits/11-orbit-zoo.md` (≈L85, L92): "- {body: Mars, mu: 4.283e13, Tday: 88643, R: 3396, k: 1, what: one Martian sidereal day}", first prompt "an equatorial radius of ${{R}}\,\text{km}$" — OK
- `content/10-orbits/11-orbit-zoo.md` (≈L94), second prompt: "What altitude above {{body}} (radius ${{R}}\,\text{km}$, $\mu = {{mu}}\,\text{m}^3/\text{s}^2$)" — WRONG (shows "radius 3396 km" for Mars, unlabelled)
- `content/10-orbits/14-gravity-assist.md` (≈L139): "- {planet: Mars, mu: 42830, R: 3396, z: 300}", with prompts "radius ${{R}}\,\text{km}$) with $v_\infty" and "The planet has radius ${{R}}\,\text{km}$" — WRONG (unlabelled; all five rows are equatorial radii: Venus 6052, Earth 6378, Mars 3396, Jupiter 71492, Saturn 60268)
- `content/10-orbits/03-vis-viva.md` (≈L300, L320): "- {body: Mars, Body: Mars, mu: 42828, R: 3390, Tsid: 88642.7, name: areostationary}" → solution "That's an altitude of about ${{z:4}}\,\text{km}$" shows 17,040 km — WRONG (the altitude above the equator is taken from the mean radius, so `sync-orbit-altitude` in 11-orbit-zoo gets 17,032 km for the same orbit)
Replacements:
- `content/10-orbits/14-gravity-assist.md`: "radius ${{R}}\,\text{km}$) with $v_\infty" → "equatorial radius ${{R}}\,\text{km}$) with $v_\infty"
- `content/10-orbits/14-gravity-assist.md`: "The planet has radius ${{R}}\,\text{km}$" → "The planet has equatorial radius ${{R}}\,\text{km}$"
- `content/10-orbits/11-orbit-zoo.md`: "What altitude above {{body}} (radius ${{R}}\,\text{km}$," → "What altitude above {{body}} (equatorial radius ${{R}}\,\text{km}$,"
- `content/10-orbits/03-vis-viva.md`: "- {body: Mars, Body: Mars, mu: 42828, R: 3390, Tsid: 88642.7, name: areostationary}" → "- {body: Mars, Body: Mars, mu: 42828, R: 3396, Tsid: 88642.7, name: areostationary}"
Notes: No answer changes. The prompts already give R. `stationary-orbit`'s answer is the orbit radius a = 20,428 km, which R does not enter, and R is never shown in its prompts. Only its solution text moves, from 17,040 to 17,030 km, which matches 11-orbit-zoo (a − R = 20,427.6 − 3,396 = 17,031.6). Out of slice, the same fix applies: `required-periapsis` in 14-gravity-assist says "radius ${{R}}\,\text{km}$) that turns" for Earth 6378 and Jupiter 71492; `stationary-orbit`'s Earth row uses R 6371 and gives "about 35,790 km", the same at 4 significant figures as the 35,786 km in 11-orbit-zoo, so it can stay (earth-orbits checker).

### Checked and consistent
- Mars μ = 4.283e13 m³/s² / 42,828 / 42,830 / 4.283×10⁴ km³/s²: about 25 places (07-gravitation table and four cases, glossary-mechanics-b, 01-two-body, 03-vis-viva ×3, 04-orbital-elements, 05-keplers, 06-orbital-maneuvers, 07-oberth, 09-rendezvous, 10-perturbations ×2, 11-orbit-zoo, 12-interplanetary prose and `mars-capture`, 14-gravity-assist, 05-mars-mission; `mu_mars` 4.282837e13 in expr.ts, `MU_MARS` in math.ts). NASA: 0.042828e6 km³/s².
- Mars radius 3,390 km mean, 3,396 km equatorial: see D2. No Mars mass is stated anywhere.
- Mars surface g = 3.71 m/s² (02-vectors-kinematics, 06-circular-motion, 03-propulsion/04-delta-v-budgets case, 04-flight/01-atmosphere case, 05-mars-mission ×5 including `mars-terminal-velocity`, §9), and "3.7" in the 07-gravitation table: 10 places, consistent. Remark only: 3.71 is μ/R² with the equatorial radius (42,828/3,396.2² = 3.713); with §9's 3,390 it is 3.727. NASA's sheet now lists 3.73 (mean) and 3.69 (equator, with rotation). No place in the course shows 3.73, and the 0.5% gap is inside every tolerance, so change nothing.
- Mars escape speed 5.03 km/s (05-mars-mission) and "from Mars, $5.0\,\text{km/s}$" (glossary-mechanics-b): 2 places; √(2μ/R) = 5.027 (NASA 5.03).
- Mars sidereal rotation 88,642.7 / 88,643 s: 4 places (03-vis-viva, 04-orbital-elements `track-shift`, 08-launch-windows, 11-orbit-zoo; NASA 24.6229 h = 88,642 s). No sol (solar day) is stated anywhere.
- Mars year 687 / 687.0 / 686.98 d: 5 places (12-interplanetary prose and `synodic-period`, 16-lab, 10-perturbations `sso-inclination`, porkchop-plot.tsx `orbitPath(MARS, 687)`); NASA 686.980.
- Mars distance from the Sun 1.524 / 1.5237 / 1.52 / 1.523679 AU, 2.279e8 / 2.2795e8 km: about 12 places (12-interplanetary, 13-lamberts, 15-three-body case, 16-lab, 06-thermal/03-radiation-space table, 13-systems/02-space-power ×3, 05-mars-mission, _orbit-helio.ts, _orbitsb-lambert.ts 1.52371034, thermal widget); NASA 227.956e6 km = 1.5237 AU. Perihelion and aphelion are not stated.
- Mars orbit e = 0.093 and inclination 1.85°: 3 places plus the widget (0.0933941, 1.8497°); NASA 0.0935, 1.848°.
- Mars orbital speed 24.13 km/s (12-interplanetary; the circular speed at 1.524 AU) and "Mars covers about 2 million km a day" (16-lab; 24.13 × 86,400 = 2.08 Mkm): consistent (NASA mean 24.08).
- Sunlight at Mars "about 590 W/m²" (02-space-power L45, its recap, its author note (not shown); 05-mars-mission prose and problem `S = 1361/1.524²`): 1361/1.524² = 586 (NASA 586.2); daily mean 190 W/m² (05-mars-mission). Jupiter "about 50" (×4 in 02-space-power, matching Juno's 14 kW → ~500 W: 14,000/5.2² = 518); Saturn "≈ 15" (D1).
- Mars atmosphere (05-mars-mission, 04-flight/01-atmosphere case and glossary-flight, 06-thermal albedo case):
  - pressure "about 610 Pa", "under 1% of the Earth's" (0.60%); column 610/3.71 = 165 kg/m², "less than 2%" of Earth's (1.6%)
  - ρ ≈ 0.015 kg/m³ (×2; problem range 0.012–0.020); H ≈ 11 km (05-mars-mission; glossary-flight "For Mars it is about 11 km"; case 191 × 210/3.71 = 10.8 km)
  - T ≈ 210 K (case Tb 210; equilibrium-temperature case 209.8 K); "95% carbon dioxide" (×2 plus the propellant-plant SVG); speed of sound "about 240 m/s" (one place)
  - All self-consistent: 610/(191 × 210) = 0.0152; ρH = p/g = 165. NASA: 636 Pa at mean radius (400–870 Pa with season), 0.016 ± 0.006 kg/m³, 11.0 km, ~214 K, 95.1% CO₂.
  - The brief's "≈ 0.020 kg/m³" is NASA's old figure. Its own p and T give 0.016, so 0.015 should stay.
- Mars sphere of influence ≈ 577,000 km / 0.58 million km: 4 places (16-lab, glossary-orbits-3, _orbit-helio.ts, orbit-mission-planner.tsx); computed 577,200 km.
- Mars J2 0.001956 / 1.96×10⁻³: 3 places (10-perturbations ×2, glossary-orbits-2).
- Low-Mars-orbit speed and period appear only as problem data (from g and R, or μ and R). The 400 km circular speed 3.36 km/s (12-interplanetary) appears once.
- Phobos, Deimos, solar escape speed at 1 AU, and Jupiter or Saturn transfer times are not mentioned anywhere.
- Earth sphere of influence 925,000 km / 0.925 million km / "nearly two million kilometers across": 5 places (12-interplanetary ×2, glossary-orbits-3 ×2, `R_SOI = 9.25e8` in _orbit-sim.ts); computed 925,300 km. Jupiter ≈ 48 million km (glossary-orbits-3; computed 48.2).
- Venus a 0.7233 / 0.723 AU / 1.082e8 km, μ 324,860, R 6,052, scale height ≈ 16 km (glossary-flight; case 191 × 730/8.87 = 15.7 km), 0.72 AU → 328 K (06-thermal), Hohmann v∞ 2.50 km/s and 146 d (12-interplanetary): about 9 places, consistent.
- Jupiter (about 20 places, consistent):
  - a 5.2029 / 5.203 / 5.2 AU / 7.785e8 km; period 4,332.6 d; V_J 13.06 km/s
  - μ 1.267e8 km³/s², R 71,492 km (equatorial)
  - mass ratio 9.546e-4 / 0.000954 (lagrange widget); Sun–Jupiter barycenter ≈ 742,000 km (computed 742,200)
  - light time 35–52 min (09-deep-space-network, glossary-comms-2) and 43 min at 5.2 AU
- Uranus "about 19 AU" (14-gravity-assist; NASA 19.19); Neptune 30 AU; Voyager 2 launched 1977, at Neptune "twelve years later" (14-gravity-assist), at Uranus in 1986 (06-error-correction) and Neptune in 1989 (09-deep-space-network): consistent.
- Pluto (all consistent):
  - "| 33 | Pluto | 4.6 h |" (33 × 499 s = 4.57 h; Pluto was 32.9 AU out at the 2015 flyby)
  - Pluto–Charon masses 1.303e22 and 1.586e21 kg, separation 19,596 km, Pluto's radius 1,188 km (01-two-body, 15-three-body)
  - barycenter "about 2,100 km, outside Pluto" (glossary-orbits-1; computed 2,110 km); mass ratio "about 8"; μ 0.1085 (lagrange-points.tsx; 1.586/14.616 = 0.1085)
  - New Horizons "of the order of a kilobit per second", "more than a year" to return its data
- Titan: H ≈ 20 km (glossary-flight; case 290 × 92/1.35 = 19.8 km), "a seventh of Earth's gravity" (1.35/9.81 = 0.138), masses 5.683e26 / 1.345e23 (15-three-body): consistent. Ceres 2.766 (16-lab) / 2.77 AU (02-space-power): consistent.
- Earth→Mars Hohmann figures agree in every place and match §9:
  - Values: a_t = 1.888e8 km = 1.262 AU, v_p 32.73, v_a 21.48, v∞ 2.94 (2.945) at the Earth and 2.65 at Mars, 259 d.
  - Places: 12-interplanetary; 03-vis-viva (2.94, 10.85, 11.24, 3.57); 07-gravitation (11.24, 10.85, 2.9); glossary-orbits-1 and -3; 05-mars-mission; 13-lamberts; 16-lab; SVGs vis-viva-excess-triangle (10.85, 2.94, 11.24, 7.67, 0.39, 3.57), interplanetary-phase-angle (44°, "Mars moves 136° in 259 days") and mars-mission-dv-chain.
- C3 8.67 / "8.7"; "about 8 to 16 km²/s²" (glossary-orbits-3); `c3-to-burn` range [8, 16]; `departure-burn` range [8, 20]; "from about 8 km²/s² in the best years to well above 10 in the worst, on a cycle of about 15 to 17 years"; porkchop contours from 9 up: consistent.
- Trans-Mars injection 3.57 / 3.6 km/s (about 12 places, consistent):
  - Places: 04-delta-v-budgets table "| LEO → trans-Mars injection | 3.6 |" and its case (3600 m/s); delta-v-budgets-map.svg; glossary-prop-1; glossary.yaml; glossary-orbits-1 and -3; 04-orbital-refilling (13 = 9.4 + 3.6); 05-mars-mission; 13-lamberts; §9.
  - 03-vis-viva computes it from r = 6,771 km and glossary-orbits-3 from r = 6,778 km. Both give 3.57 (Earth-radius convention, earth slice).
- Capture into a 400 km circular orbit at Mars: 2.08 / 2.1 km/s (12-interplanetary, the 04-delta-v-budgets table "| Mars arrival → low Mars orbit (by engine) | 2.1 |" and its map SVG, glossary-orbits-3 "≈ 2.1 km/s"); "into a loose ellipse under 1 km/s" (computed 0.91 km/s into a one-sol orbit): consistent.
- 05-mars-mission, prose, table and SVG all agree:
  - entry 5.6 km/s (computed 5.60 at 125 km) and ½v² ≈ 16 MJ/kg
  - landing "≈ 0.7–1 (estimate)"
  - ascent ideal 5.7 (√(5.03² + 2.65²) = 5.69) and "≈ 6 (with losses)"
  - Earth entry "≈ 11.5 km/s" (computed 11.46)
  - corrections ≈ 0.1
  - fast transits verified by recomputation: 200 d 3.64 / 3.96 / 6.3; 180 d 3.71 / 4.96 / 7.0; 150 d 3.94 / 7.00 / 8.6
- Synodic period 780 d / 26 months (25.6): about 14 places, consistent (12-interplanetary, 16-lab, glossary-orbits-2, 08-launch-windows, 09-rendezvous, 09-deep-space-network solar conjunction, 04-orbital-refilling, 05-mars-mission ×5, _orbit-helio.ts, §9). Phase angle 44.3° / 44° and Mars's 135.7° / 136° sweep: 3 places; departure ~96 days before opposition (computed 96).
- Wait at Mars 454 d (12-interplanetary, 05-mars-mission ×3, dv-chain SVG, glossary-capstone-2) and "roughly 450 days"; round trip 972 d ≈ 2.7 years (×5): consistent.
- Porkchop windows: the oppositions in porkchop-plot.tsx (2027-02-19, 2029-03-25, 2031-05-04, 2033-06-27) are correct, and the labels 2026 / 2028–29 / 2031 / 2033 fit departures about 96 d earlier.
- Lambert 200-day example (13-lamberts): Δθ 149.1°, c 2.437, s 2.480, a_m 1.240, t_m 252 d, t_p 107 d, a 1.292 AU, e 0.226, C3 10.2, v∞ at Mars 3.94. All recomputed; it agrees with the 200 d row of 05-mars-mission.
- Perseverance, 30 July 2020 to 18 February 2021 = 203 d: 2 places. "Type I … roughly 140°" checks out (computed 143° from JPL mean elements).
- Gravity assists (14-gravity-assist and its SVG; all recomputed):
  - Jupiter example: V_J 13.06, probe 7.41, v∞ 5.64, r_p 714,900 km, e 1.180, δ 115.9°, 16.3 km/s, Δv 9.6, aphelion ≈ 19 AU
  - largest-turn table: 42 / 7.9 / 7.3 / 3.6 / 1.7 km/s
  - grand tour once in ~175 years; Parker: 7 Venus flybys, perihelion about 6 million km from the surface at about 190 km/s; Cassini VVEJGA
- Light time 499 s/AU (8.3 min) (all consistent):
  - Mars "3 to 22 min", from about 0.37 AU and about 2.7 AU: 09-deep-space-network table and recap, 06-error-correction ("between about 3 and 22 light-minutes", "6 to 44 minutes" round trip), 14-satellite-networks, glossary-comms-2, an author note (not shown)
  - Mars at closest 5.6e7 km in 10-laser-physics (= 0.37 AU); the link budget's Mars range of 80–380 million km
  - rate table: 1.5 AU 12.5 min, 5.2 AU 43 min, 9.5 AU 79 min, 33 AU 4.6 h, 160 AU 22 h
  - Curiosity's confirmation ~14 min; lander at 1.3 AU 10.8 min and at 2.0 AU 16.6 min
- Voyager 1 (comms lessons 01, 04, 06, 07, 08, 09, glossary-comms-2, `_comms2-link.ts` d = 160 AU): "more than 160 AU" / "160 times farther", ~3.6 AU a year, 23 W, 3.7 m dish, more than 22 h one way, "the better part of two days" there and back, ~160 bit/s. The Voyager RTGs gave 470 W in 1977, and 0.5^(49/87.7) = 0.68 (02-space-power). Consistent.
- Curiosity: landed August 2012; L/D about 0.24; 20 km × 7 km ellipse (11-gnc/09-entry-guidance); "seven minutes of terror"; hydrazine descent engines (03-specific-impulse ×2); generator 110 W of electricity from 2,000 W of heat, 45 kg (02-space-power, glossary-systems); dose on a conjunction-class trip "of order one sievert" (05-mars-mission). Consistent.
- Mars Climate Orbiter: September 1999, 4.45 (lbf·s → N·s), 57 km against 80 km (01-units-estimation and its SVG, 13-systems/04-systems-engineering): consistent.

### Could not settle
- none (Saturn's "true" mean distance depends on the definition at the 0.4% level; D1 explains the choice)


---

<!-- slice: comms-gnss -->

## Slice: comms-gnss

Scope: content/12-comms (all 14 lessons, glossary-comms-1/2/3, glossary-lab-gps, figures), the GNSS and latency mentions in 10-orbits (11-orbit-zoo, glossary-orbits-3), 11-gnc (01, 02, glossary-gnc-1), 07-electronics/17-sensors, 13-systems (03, 04), 14-capstone (no comms figures found), and the widgets src/widgets/comms/*, src/widgets/labs/_gps-model.ts + gps-solver.tsx, src/widgets/orbits/constellation-viewer.tsx, src/widgets/gnc/ins-drift-growth.tsx. About 65 facts were compared. Line numbers are hints only. 08-link-budget was being edited while I read it (its problems moved).

### Disagreements (most serious first)

#### D1. Band letters (X, Ku): the em-waves table and the glossary give the IEEE edges (X 8–12, Ku 12–18 GHz), yet the course, that table included, puts the X-band uplink at 7.2 GHz and Starlink/TV Ku at 10.7–12.7 GHz. Add one sentence saying that space allocations stretch the letters.
Right value: both conventions are real, and the text needs to say there are two.
- IEEE Std 521 letters: C 4–8, X 8–12, Ku 12–18, K 18–27, Ka 27–40 GHz (chart reproduced at https://www.eg.bucknell.edu/~dkelley/eceg390/RadarBandLetterDesignations.pdf).
- Space-service allocations keep the letter beyond those edges. ITU/DSN deep-space "X-band" is 7145–7190 MHz up and 8400–8450 MHz down (DSN 810-005 module 201, https://pds-geosciences.wustl.edu/radiosciencedocs/urn-nasa-pds-radiosci_documentation/DSN_810-005/dsn_810-005.2002-12-15.201.txt).
- Starlink user terminals receive in "Ku" at 10.7–12.7 GHz and transmit at 14.0–14.5 GHz (SpaceX filing, https://www.rsm.govt.nz/assets/Uploads/documents/consultations/2018-preparing-for-5g/c4c9f26604/300.3-spacex-submission-preparing-for-5g.pdf).

Confidence: high.
Places:
- `content/12-comms/01-em-waves.md` (≈L66): "The limits below are approximate, and you'll see slightly different ones quoted." — INCOMPLETE. "Approximate" can't stretch to cover a 7.2 GHz "X-band" or a 10.7 GHz "Ku-band": each is 10% or more outside its edge.
- `content/12-comms/01-em-waves.md` (≈L73): "| X | 8–12 GHz | 2.5–3.75 cm | Deep space (downlink near 8.4 GHz, uplink near 7.2 GHz), Earth observation |" — CONTRADICTS ITSELF. 7.2 GHz falls inside the table's own C row.
- `content/12-comms/01-em-waves.md` (≈L74): "| Ku | 12–18 GHz | 1.7–2.5 cm | Satellite TV and broadband; Starlink user terminals |" — CONTRADICTS 07 and 14. The services it names receive at 10.7–12.7 GHz, which is mostly the table's X row.
- `content/12-comms/glossary-comms-1.yaml` (≈L16): "X (8–12), Ku (12–18) or Ka (27–40 GHz), using the IEEE letter convention." — INCOMPLETE (same reason).
- `content/12-comms/09-deep-space-network.md` (≈L249): "An X-band uplink runs at $f = 7.2\,\text{GHz}$." — OK (service usage).
- `content/12-comms/07-antennas.md` (≈L358): "it receives in the Ku band, near 10.7 to 12.7 GHz." — OK (service usage).
- `content/12-comms/14-satellite-networks.md` (≈L39): "publicly filed designs put it in Ku-band, roughly 11 to 14 GHz." — OK (service usage: 10.7–12.7 down, 14.0–14.5 up).
- `content/12-comms/08-link-budget.md` (≈L351): "in Ku-band at 12 GHz." — OK (12 GHz is on the boundary in either convention).

Replacements:
- `content/12-comms/01-em-waves.md`: "The limits below are approximate, and you'll see slightly different ones quoted." → "The limits below are the IEEE ones, and you'll see slightly different ones quoted. Radio services also keep a band's letter for allocations that stray a little past its limits: the deep-space X-band uplink sits near 7.2 GHz, and satellite TV and Starlink terminals receive their Ku-band from 10.7 GHz."
- `content/12-comms/glossary-comms-1.yaml`: "or Ka (27–40 GHz), using the IEEE letter convention." → "or Ka (27–40 GHz), using the IEEE letter convention. Space allocations keep a letter a little beyond those limits: the deep-space X-band uplink is near 7.2 GHz, and satellite Ku-band downlinks start at 10.7 GHz."

Notes:
- No problem answer changes. The doppler-v problem's 7.2 GHz choice and all the 8.4/8.42/12 GHz budgets stay as they are.
- The C row has the same, unstated, problem: C-band satellite downlinks are at 3.7–4.2 GHz. The new sentence covers it.
- Already done by another editor while I worked: the Ka edge now reads 27–40 GHz in both the em-waves table and the glossary, which matches IEEE Std 521. The wavelength column "0.75–1.1 cm" still holds (1.11 cm at 27 GHz).

#### D2. Starlink footprint half-angle at the 25° mask: the widget code comments (not shown) say 8.4°/8.42°/16.8°; the computed value is 8.46°/16.9°, and the lesson's 8.5°/16.9° is right. Fix the comments.
Right value (computation; confidence: high):
- With R = 6371 km, h = 550 km, ε = 25°: λc = arccos(6371·cos 25°/6921) − 25° = 33.4585° − 25° = 8.4585°, so 2λc = 16.917°.
- The code's serving-satellite window is (LAMBDA_C − 360°/22, LAMBDA_C] = (−7.905°, +8.4585°].
- The code computes LAMBDA_C itself, so every readout is right. Only the comments are off.

Places:
- `content/12-comms/14-satellite-networks.md` (≈L159): "so $\lambda_c = 33.5° - 25° = 8.5°$" — OK
- `content/12-comms/14-satellite-networks.md` (≈L161, L165, L167): "$2\lambda_c = 16.9°$" — OK
- `src/widgets/comms/_network-model-truth.ts` (≈L8): "= 8.4 deg and a 270 s overhead pass;" — WRONG (comment)
- `src/widgets/comms/_network-model-truth.ts` (≈L16): "than the 16.8 deg window a terminal sees" — WRONG (comment)
- `src/widgets/comms/_network-model-truth.ts` (≈L30): "in degrees (8.42). */" — WRONG (comment)
- `src/widgets/comms/_network-model-truth.ts` (≈L69): "(-8.0 to +8.4 deg)" — WRONG (comment)

Replacements (all in `src/widgets/comms/_network-model-truth.ts`):
- "= 8.4 deg and a 270 s overhead pass;" → "= 8.46 deg and a 270 s overhead pass;"
- "than the 16.8 deg window a terminal sees" → "than the 16.9 deg window a terminal sees"
- "in degrees (8.42). */" → "in degrees (8.46). */"
- "(-8.0 to +8.4 deg)" → "(-7.9 to +8.46 deg)"

Notes: comments only; nothing a learner sees changes. The comment's claim that 22 to a plane is "about 16.4 deg apart" and closer than the window still holds (16.36° < 16.92°).

#### D3. Slant leg "≈ 2h" in the LEO latency model: the widget comment (not shown) says ≈30° elevation, but it is ≈25°, and the lesson's "1,120 km … at 25°" is right. Fix the comment.
Right value (computation; confidence: high):
- Slant range d = √((R+h)² − R²cos²ε) − R sin ε, with R = 6371 km and h = 550 km.
- That gives 1,123 km at 25° and 993 km at 30°. 2h = 1,100 km is the slant at about 26°, so the leg is the 25° one.

Places:
- `content/12-comms/14-satellite-networks.md` (≈L222): "each leg is about two altitudes long (that's the 1,120 km slant range we found at 25°)" — OK
- `src/widgets/comms/latency-by-route.tsx` (≈L8): "each ground leg taken as ≈ 2h (a slant at roughly 30° elevation)." — WRONG (comment, not shown)

Replacements:
- `src/widgets/comms/latency-by-route.tsx`: "(a slant at roughly 30° elevation)" → "(about the slant at the lesson's 25° mask for h = 550 km)"

Notes: comment only; the code uses 4·alt and is unaffected.

#### D4. The 3 dB loss step in the link-budget ledger drawing: the SVG's `<title>` calls it "line losses", but only 1 dB of it is line loss, and the lesson's alt text ("losses") is right. Fix the title.
Right value: "3 dB of other losses (1 dB of line loss, and 2 dB for the atmosphere, pointing and implementation)" — 08-link-budget's own worked example; confidence: high.
Places:
- `content/12-comms/08-link-budget.md` (≈L321): "Take 3 dB of other losses (1 dB of line loss, and 2 dB for the atmosphere, pointing and implementation)." — OK
- `content/12-comms/08-link-budget.md` (≈L347, figure alt): "the antenna gain to +15, the losses bring it to +12" — OK
- `content/12-comms/figures/link-budget-ledger.svg` (≈L2, `<title>`): "the antenna gain to +15, the line losses bring it to +12" — WRONG (the drawing's visible label at ≈L36 already says just "losses")

Replacements:
- `content/12-comms/figures/link-budget-ledger.svg`: "the line losses bring it to +12" → "the losses bring it to +12"

Notes: text only. If the pipeline regenerates `<title>` from the markdown alt text, this fixes itself.

### Checked and consistent

Constants in decibels
- Boltzmann's constant in dB = −228.6 dBW/K/Hz (exact: −228.599). 28 places in md/yaml:
  - 04-channel-capacity ×9, including notes and a problem
  - 08-link-budget ×14, including three problems
  - 09-deep-space-network ×1, 12-gnss ×2, glossary-comms-1 ×1, glossary-comms-2 ×1
  - One unit spelling throughout ("dBW/K/Hz", 5 explicit). The widgets use the SI k (math.ts K_BOLTZMANN), not the dB form.
- Noise at 290 K. 6 places (04 L76, 12-gnss L114 and L124, glossary-comms-1 L130, 08 ledgers):
  - −204 dBW/Hz
  - 1 MHz → −144.0 dBW = −114 dBm
  - GPS 2 MHz → −141 dBW
  - T = 290(F − 1), with a 1 dB noise figure adding 75 K
- dBW ↔ dBm offset = 30 dB. 4 places (em-waves L181 and recap, 04 L76, glossary-comms-1 L33).
- Shannon limit = −1.59 dB = ln 2 (0.693); C∞ = 1.443 P/N0. 9 places (04 ×4, 05, 06 ×2, glossary-comms-1, comms1-capacity widget).
  - Minimum Eb/N0 by spectral efficiency, (2^η − 1)/η: −1.44 / 0 / 1.76 (shown 1.8) / 5.74 / 10.2 / 15.0 dB for η = 0.1, 1, 2, 4, 6, 8. Verified, and the 05 table and the 04 table agree.
- Free-space path-loss constant 92.45 dB (d in km, f in GHz); derivation 20log(4π·10¹²/c) = 92.448. 9 places (08 ×8 including problems and recap, glossary-comms-2 L209).
  - The widget computes the exact 20log(4πdf/c).
  - 32.45, 147.55 and 27.55 appear nowhere.
- BPSK/QPSK required Eb/N0 at BER 1e-5 = 9.6 dB (exact 9.59). 8 places (05 L185 and table, 06 L270, L279 and the coding-gain problem, plus 12-gnss "roughly 10 dB").
  - 1e-6 → 10.53 dB is not stated anywhere.
  - "about 1.6 dB from 1e-3 to 1e-4" (exact 1.61) and "under 0.8 dB from 1e-6 to 1e-7" (exact 0.78) are correct.
- QAM required Eb/N0 at 1e-5 (Gray, square QAM) = 13.4 / 17.8 / 22.5 dB for 16/64/256-QAM. Computed 13.43 / 17.79 / 22.50. 1 table (05), and its "gap to Shannon" column (9.6 / 7.8 / 7.7 / 7.6 / 7.5) checks.
- Coding gains at 1e-5 relative to 9.6 dB. 06 table and recap, glossary-comms-2 L38, L58, L104, L113, and 08 (Voyager "convolutional one needing ≈4.5 dB"):
  - convolutional r = ½, K = 7: ≈4.4 dB needed, ≈5 dB gain
  - with Reed–Solomon: ≈2.5 dB needed, ≈7 dB gain
  - turbo: ≈0.7 dB needed, ≈9 dB gain
  - LDPC: "within about 1 dB" (06 table) and "a fraction of a dB" (glossary, 06 L339) are compatible
- Link margin ≈ 3 dB as a common minimum, more for rain. 5 places (08 L222, glossary-comms-2 L246, 13-systems/04 L70 "several decibels", 08 rain note, 05 "a decibel or two" for adaptive-modulation switching, which is a different context).

Bands, wavelengths, atmosphere
- Band table (em-waves) and glossary-comms-1 frequency-band entry: same limits, and the wavelength column checks. Apart from D1, the band words in 01, 02, 05, 07, 08, 09, 10, 11 and 14 agree with it (about 45 mentions). K, V and W bands are not listed; V appears only in em-waves author notes.
- Atmospheric window 1–10 GHz; water vapor 22 GHz; rain from about 10 GHz; oxygen 60 GHz. 3 places (em-waves rule and recap, glossary-comms-1 L38).
- Deep-space frequencies: X down 8.4 / 8.42 GHz, X up 7.2 GHz, Ka near 32 GHz; the doppler-v choices are 2.1 / 7.2 / 8.4 / 34.5 GHz. About 25 places (01, 07, 08, 09, 10, 11, widget preset 8.42).
- Wavelengths: 3.6 cm at 8.4 GHz (exact 3.57), 3.66 cm at 8.2 GHz, 2.5 cm at 12 GHz. About 12 places (07, 08, 09, 10, 11, glossary-comms-3).
- Optical: 1550 nm = 193 THz = 1.55 µm. 22 places (01, 10, 11, glossary-comms-3, both laser-terminal widget files).
  - Photon 1.28e-19 J = 0.80 eV (01, 10, 11); an 8.4 GHz photon 5.6e-24 J; ratio 2×10⁴ (exact 2.3×10⁴).
  - 1064 nm (Nd, four-level) is stated once (10 L155) and is correct.

Antennas, noise, DSN
- DSN 70 m gain: 74.2 dBi at 8.4 GHz with η 0.7 (07; exact 74.25) and 74.3 dBi at 8.42 GHz (08, 09 ×3, glossary-comms-2, widget preset; exact 74.27). 8 places, all within rounding.
- DSN 34 m gain 68 dBi, and 6.3 dB below the 70 m ((70/34)² = 4.24). 6 places (08 full-budget problem, 09 ×3, dish-scale SVG title, 09 widget instruction).
- Aperture efficiency 0.5–0.75 (07, glossary). Budgets use 0.6 (LEO 3 m, Voyager 3.7 m) and 0.7 (70 m). Consistent.
- Beamwidth ≈ 70°·λ/D. 5 places state the rule (07 ×2, 09, 10, glossary-comms-3 L244). Values:
  - Voyager 0.7° (07, 09)
  - 70 m 0.036° (07) and "0.04 degrees" (09 ×2)
  - 34 m 0.07°
  - 1 m at 8.4 GHz 2.5° (10)
  - Starlink terminal 3.5° (07), 1 m at 12 GHz 1.75° (glossary-comms-3)
- Side lobes 13 dB (line) and 17.6 dB (circle), 07 and beam-pattern SVG; G ≈ 30,000/(θx·θy), 07.
- DSN sites Goldstone, Madrid, Canberra (09, glossary-comms-2). The longitude gaps in 09 check (112.6°, 153.2°, 94.2°).
- System noise temperature ≈ 20 K at X-band. 7 places (08, 09 ×3, glossary-comms-2 ×2, widget preset). The 34 m problem in 08 uses 25 K as a stated assumption.
  - DSN LNA physical temperature: "roughly 10 to 20 K" and "within about 15 kelvin" (09). These agree, but I did not check them against a source.
- G/T: 70 m ≈ 61 dB/K (09, glossary-comms-2; exact 61.3); "14.5 times better" than 290 K (290/20). Home TV dish 14.6 dB/K (08) and "about 15 dB/K" (glossary-comms-2).
- Arraying 70 m + 3 × 34 m = 1.71, or 2.3 dB (09).
- Doppler and ranging (09):
  - 20.8 ≈ 21 mm/s per Hz at 7.2 GHz
  - 1 ns round trip = 15 cm
  - delta-DOR 3 nrad ≈ 450 m at 1 AU

Named spacecraft
- Voyager 1. 16 places (01, 04, 05, 06, 07, 08, 09, glossaries, link-budget widget preset):
  - transmitter 23 W = 13.6 dBW
  - 3.7 m dish, 48.1 dBi (computed 48.06)
  - 160 bit/s; ≈3.6 AU/yr
  - distance taken as 160 AU = 2.39e13 m
  - received C = −186.5 dBW = 2.2e-19 W ("about 2e-19 W" in 09; "a few times 10^-19 W" in 06)
  - C/N0 29.1 dB-Hz ≈ 800 Hz
  - Rmax 290 bit/s, or 144 bit/s with 3 dB margin
  - the 08 comparison table: 143 dB worse, 83 dB won back, 60 dB paid in rate
- Voyager 1 distance freshness (not a disagreement). Every place states 160 AU or 22 h as a lower bound ("more than 160", "already farther than that", "more than 22 h", "over 22 hours"), so nothing is wrong.
  - In reality Voyager 1 passed one light-day from Earth (25.9 billion km ≈ 173 AU, 24 h) on 18 Nov 2026 (https://svs.gsfc.nasa.gov/15120, https://earthsky.org/space/voyager-1-1-light-day-from-earth-november-17-18-2026/).
  - Optional freshening: 09 light-time table (≈L356) "| Voyager 1 | more than 22 h |" → "| Voyager 1 | about 24 h (one light-day, passed in November 2026) |", and glossary-comms-2 (≈L303) "Voyager 1 over 22 hours" → "Voyager 1 about a day".
  - Neither change touches a budget.
- Voyager 2, July 2023: about 2° off, 3 beamwidths (09). Single place.
- LLCD (11 and its problem): 622 Mbit/s, 0.5 W, 10 cm, 40 cm ground telescope, 384,000 km. Example and glossary-comms-3 agree:
  - θ 9.9 µrad
  - Gt 109 dBi, Gr 118 dBi
  - spot 3.8 km radius / 7.6 km across
  - Rayleigh range 5.1 km
  - 8.7 photons per bit
- DSOC (11): "hundreds of Mbit/s", "roughly 20 cm" flight telescope, 5 m Palomar. The problem uses 22 cm and 4 W. Single prose place. MRO and New Horizons have no stated power, dish or rate ("of the order of a kilobit per second" only).
- Optical against radio, 10 cm aperture: 10 cm X-band dish ≈ 19 dBi (η = 1), about 90 dB difference, "nearly a billion"; wavelength ratio "about 20,000" (exact 23,000); 1 m X-band spot at the Moon 17,000 km; 2,200× in angle. 5 places (10, 11 ×3, spot-scale SVG title).
- Point-ahead 51 µrad; 3-site availability 93.6%; LCRD with California and Hawaii (11).
- Inter-satellite links: ~100 Gbit/s (11, 13-systems/03 L379).
  - In-plane neighbours "about 1,980 km apart" (11) and 1,977 km in the photons-per-bit problem and the laser-terminal widget. That is the arc, 1,976.6 km.
  - The network model uses the chord, 1,969.9 km. The 0.35% difference is within rounding.
  - "about 40 m" spot and "about 500 photons per bit" at 100 Gbit/s check (39 m, 509).

GNSS
- GPS altitude 20,200 km. About 12 places (12-gnss, glossary-comms-3, 10-orbits/11-orbit-zoo, glossary-orbits-3 L21, 13-systems/01 and SVGs). constellation-viewer uses 20,180 (the true value); within rounding.
- GPS orbit radius 26,571 km (12-gnss, glossary-comms-3: R_E + 20,200), 26,562 km (orbit-zoo: half a sidereal day), 26,560 km (lab model). All within 0.05%.
- GPS period 12 h / "near 12 hours" / half a sidereal day. 5 places.
- GPS constellation:
  - 24 satellites, 6 planes, 55°: orbit-zoo, glossary-orbits-3, constellation-viewer preset P 6 × S 4 at 55°.
  - About 31 flying (orbit-zoo) and "about 30" (12-gnss L31).
- L1 = 1575.42 MHz (12-gnss, glossary) and 1.575 GHz (em-waves table); "about 1.2 to 1.6 GHz" for GPS L-band (em-waves problem).
- C/A code: 1,023 chips, 1.023 Mchip/s, 1 ms, a chip 0.98 µs ≈ 293 m. Processing gain 43 dB (exact 43.1); data 50 bit/s, "a few tens of bit/s" in em-waves. 5 places (12-gnss, glossary-comms-3 L206, em-waves).
- Received power −158.5 dBW (12-gnss) and −158 dBW (prose). Noise −141 dBW in 2 MHz, so the signal is 17 dB below. C/N0 45.5 dB-Hz, typical 35–50; Eb/N0 28.5 dB; Gold-code cross-correlation about 24 dB down. 12-gnss and its gps-ebn0 problem.
- Relativity (12-gnss, recap, glossary-comms-3, relativity-drift problem):
  - −7.2 µs/day special, +45.7 µs/day general, net ≈ +38 µs/day = 4.5e-10 = 11.4 km/day
  - Earth's rotation ≈ 0.1 µs/day
- Range per time: 1 ns = 30 cm; 1 µs = 300 m. 5 places (12-gnss, 13-lab ×2, glossary).
- Error budget (12-gnss): UERE 4.3 m; PDOP 2 → 8.6 m; dual-frequency UERE 1.6 m → ≈3 m.
- Fix rate and accuracy, 6 places, all compatible:
  - "a few meters" (12-gnss, 13-lab, 07-electronics/17-sensors, 11-gnc/02, glossary-gnc-1)
  - 1–10 Hz (17-sensors, 11-gnc/01), "about once a second" (11-gnc/02)
  - ins-drift-growth widget: 5 m σ at 1 Hz
- DOP (13-lab, 12-gnss, gnss-dop-geometry SVG):
  - rating scale; "HDOP around 1, VDOP around 1.5" for a full open sky
  - default lab sky HDOP ≈ 1.5 (computed 1.51 with the default 6 satellites)
  - GDOP 3.2 for six and 2.3 for eight in the model comment (computed 3.24 and 2.32), and "even all eight … leave GDOP above 2" checks
  - one-overhead-three-on-horizon example: HDOP = VDOP = √(4/3) = 1.15, GDOP = √3 = 1.73 (checked)
  - SVG: HDOP √2/sin 90° = 1.4 and √2/sin 20° = 4.1
- Lab clock bias: 64 km / 213 µs in the text, 64.2 km / 214 µs in the notes and _gps-model TRUTH. Both right for their rounding.
- Galileo ≈ 23,200 km. 1 place (glossary-orbits-3 L21); correct (23,222 km). GLONASS and BeiDou are named only (glossary-comms-3 L158); no figures anywhere.

Constellations and latency
- Starlink first shell 53°, 1584/72/22, 550 km. 7 places (14, 11, orbit-zoo ×2, glossary-orbits-3 L54, constellation-viewer preset, network-model and laser-terminal widget constants).
- Footprint at a 25° mask (14 and the network-model widget's computed values; comments in D2):
  - λc 8.5° (8.46), 940 km either side of the track, 2λc 16.9°
  - period 95.5 min / 5,730 s; pass 270 s ≈ 4.5 min
- Starlink user link Ku (07: 10.7–12.7 GHz receive; 14: 11–14 GHz; em-waves table, D1); gateways Ka (14). Spot beam 1.75°, 17 km (glossary-comms-3). Deorbit 144 m/s, about 8 kg (14).
- GEO latency, 6 places (14 ×3, glossary-comms-3, orbit-zoo, glossary-orbits-3 L35, latency-by-route caption):
  - one way 239 ms (exact 238.7), "about 240 ms" in 14's notes and recap, "a quarter of a second"
  - round trip 477 ms / 0.48 s / "half a second"
- LEO latency 3.7 ms one way and 7.3 ms round trip (overhead); ~15 ms at the edge; "10–30 ms" in practice (14).
- Fiber at 0.67c (n ≈ 1.5). 4 places (14, latency-by-route widget, network-model FIBER_SPEED). Break-even ≈ 2,600 km (exact 2,576); transatlantic 36 ms against 28 ms; London–New York about 70 ms.
- 13-systems/03: 700 km in 2.3 ms (exact 2.33).
- OneWeb and Iridium are named once (glossary-orbits-3 L54). O3b, Kuiper and TDRS appear nowhere.

Light times
- 1 AU = 499 s = 8.3 min. 6 places (06 problem, 09 ×4, glossary-comms-2).
- Moon 1.3 s (09).
- Mars 3–22 min. 4 places (09, glossary-comms-2, 14 L290, 06 L345). Three one-way trips = 9–66 min (06); round trip 6–44 min (06 problem).
- Lander 10.8 min at 1.3 AU and 16.6 min at 2.0 AU (09); 1.5 AU = 12.5 min.
- Jupiter 35–52 min (glossary) and 43 min at 5.2 AU (09); Saturn 79 min; Pluto 4.6 h; Voyager 1 "more than 22 h" (see freshness note above).
- Voyager round trip "the better part of two days" (06 L35); "days" for three trips (06 L345).

Other arithmetic re-done and found right
- em-waves: GEO flux 6.2e-15 W/m² = −142.1 dBW/m²; hf/k = 0.4 K at 8.4 GHz.
- 04: 50 K, 1 MHz noise floor −151.6 dBW; P/N0 61.6 dB-Hz, 1.29 / 2.09 / 1.95 Mbit/s.
- 05: 16-QAM spacing costs 7 dB per symbol and 4 dB per bit.
- 08: all three ledgers; path losses 175.3 and 318.5 dB; 3×10¹⁷; 14 million; 2×10¹⁴; 360 / 180 Mbit/s; 9×10⁸ Hz; the margin-repair answer (3.0 / 3.5 / 3.0 / 3.0 dB).
- 09: rate scaling 144 × (160/1.5)² ≈ 1.6 Mbit/s.
- 10: kT = 0.026 eV, hν/kT ≈ 31, e⁻³¹ ≈ 4×10⁻¹⁴; at 3000 K hν ≈ 3kT.

### Could not settle
- DSN low-noise-amplifier physical temperature ("roughly 10 to 20 K" in the body of 09 and "within about 15 kelvin" in its summary). The two agree, but I found no DSN source for the actual cryogenic stage temperature (HEMT or maser). I'd need DSN 810-005 module 101/104 (70 m / 34 m subsystem pages) to confirm.
- Voyager 1's exact current X-band transmitter power and the soft "4 dB other losses / 4.5 dB required" inputs. The course flags these as approximate and they agree everywhere. A JPL Voyager telecom summary (DESCANSO series) would be needed to tighten them; no change is recommended.


---

<!-- slice: electrical-power-sensors -->

## Slice: electrical-power-sensors

### Disagreements (most serious first)

Both items below are low-severity. Everything else in the slice agrees across the places I compared (see "Checked and consistent").

#### D1. Test rocket's attitude-loop timing: 100 Hz and 15 ms of total delay in the control lessons, but a 50 Hz controller plus a 20 ms computing delay in the TVC hopper lab
Right value: there's no physical truth here. It's a design parameter of the reference vehicle, and the test-rocket table in AUTHORING §9 lists no loop rate. The only rate the visible text gives is 100 Hz (09-digital-control). 12-tvc-control's "15 ms of loop delay" is exactly what 100 Hz gives by 09-digital-control's own rule ("With a full sample of computing on top, the delay is $1.5\,T$"): 1.5 × 10 ms = 15 ms. The hopper lab's simulator runs its controller at 50 Hz (`TS = 0.02`), with a pure delay of one 20 ms sample on top of the hold, so its effective delay is about 30 ms, twice the TVC lesson's. Recommendation: keep the simulator and say in the lab's text that its computer is the slower one. Confidence: high that the two differ; low that a reader is much misled.
Places:
- `content/09-control/09-digital-control.md` (≈L29): "A hundred times a second it reads the gyro" — OK (the course's one explicit statement of the test rocket's loop rate)
- `content/09-control/09-digital-control.md` (≈L31): "run it at 4 Hz instead of 100, and it falls over" — OK
- `content/09-control/12-tvc-control.md` (≈L152): "Then put in a 10 Hz actuator and 15 ms of loop delay" — OK (= 1.5 samples at 100 Hz)
- `content/09-control/12-tvc-control.md` (≈L180): "a 10 Hz actuator and 15 ms of delay" — OK
- `content/09-control/12-tvc-control.md` (≈L326): "| Ceiling from actuator + delay | 16 rad/s (10 Hz, 15 ms) |" — OK
- `content/09-control/13-lab-tvc-hopper.md` (≈L58): "there's a computing delay of 20 ms" — DIFFERS (one sample of a 50 Hz controller, on top of the hold)
- `content/09-control/13-lab-tvc-hopper.md` (≈L230): "Now raise the **Delay** in 20 ms steps" — DIFFERS (20 ms = one tick at 50 Hz)
- `content/09-control/13-lab-tvc-hopper.md` (≈L22, author note (not shown)): "50 Hz control, 10 ms physics" — DIFFERS
- `src/widgets/labs/_hopper-sim.ts` (≈L17): "Controller (50 Hz, zero-order hold):" — DIFFERS (simulator; also "export const TS = 0.02;" ≈L58 and default "delay: 0.02" ≈L126)
- `content/09-control/05-lab-pid-tuning.md` (≈L42): "The controller runs 50 times a second." — OK. This is the test rocket's *altitude* loop, which may well run slower than its attitude loop. I list it only because a reader may compare the two.
Replacements:
- `content/09-control/13-lab-tvc-hopper.md`: "there's a computing delay of 20 ms" → "there's a computing delay of 20 ms, one tick of this lab's flight computer, which runs 50 times a second (half the rate we assumed in [digital control](lesson:digital-control))"
Notes: The fix is text only. It leaves the simulator and every number the lab reports unchanged (e.g. "Somewhere around 120 to 140 ms the gimbal starts to buzz"). Moving the simulator to 100 Hz instead would change the lab's tuned results and its tests, so I don't recommend it. I checked that the lesson id `digital-control` exists.

#### D2. LEO eclipse fraction: "about a third" of the orbit in the thermal lesson, against 0.39 (36 of 92 min) in the power lessons and the glossary
Right value: at 400 km with the Sun in the orbit plane, $f = \arcsin(6371/6771)/\pi = 0.389$, i.e. 36.0 min of 92.4 min (recomputed; matches AUTHORING §9's 92.4 min). At the ISS's ≈415 km it's 36.0 of 92.7 min, the longest eclipse there is, and it shrinks as β grows. "Around 35 minutes for the ISS" is fine. "About a third" (0.33) understates the fraction by about 15%. Confidence: high.
Places:
- `content/06-thermal/03-radiation-space.md` (≈L319): "In low orbit a satellite spends about a third of each 92-minute orbit in the Earth's shadow, around 35 minutes for the ISS." — WRONG (the fraction; the 35 minutes is right)
- `content/13-systems/02-space-power.md` (≈L421): "the eclipse fraction is $\arcsin(R/r)/\pi$, about 36 minutes of every 92 at 400 km" — OK
- `content/13-systems/glossary-systems.yaml` (eclipse-fraction, short): "it is arcsin(R/r)/π, about 0.39 at 400 km altitude" — OK
- `content/13-systems/03-orbital-data-centers.md` (≈L168): "a satellite 400 km up spends 36 minutes of every 92 in the Earth's shadow" — OK
- `content/13-systems/02-space-power.md` (≈L281): "The satellite will be in the dark for about 35 of its 95 minutes" — OK (550 km: 35.5 of 95.5 min)
- `src/widgets/systems/power-system-sizer.tsx` (≈L68): "about 36 minutes of eclipse" — OK (550 km readout is 35.5 min; rounds to 36)
Replacements:
- `content/06-thermal/03-radiation-space.md`: "spends about a third of each 92-minute orbit in the Earth's shadow" → "spends more than a third of each 92-minute orbit in the Earth's shadow"
Notes: no problem, answer or widget depends on this sentence.

### Checked and consistent

Electronics
- Thermal voltage $k_BT/q$ = 25.85–25.9 mV at 300 K (≈26 mV; kT = 0.026 eV). Recomputed: 300 K → 25.852 mV. 7 places (09-diodes text and problem `vt: 0.02585`; glossary-e3; 10-transistors-bjt; `sim/engine.ts` and `bjt-load-line.tsx` VT = 0.025852; 12-comms/10-laser-physics).
- Silicon band gap 1.12 eV, intrinsic carriers ≈1e10 cm⁻³: 2 places (09-diodes, glossary-e3).
- Diode drops: Si 0.6–0.8 V (0.7 V model), Schottky 0.2–0.4 V, −2 mV/°C, 1N4007 0.9–1 V at 1 A: 4 places (09-diodes, glossary-e3, 10-transistors-bjt, 12-lab-transistor-switch).
- LED forward voltage: red 1.9, orange 2.0, yellow 2.1, green 2.2, blue/white 3.0 V, and a range of 1.8–3.3 V: 3 places (09-diodes problem cases, `sim/parts.ts` LED_VF, glossary-e3).
- BJT: β typically 50–300; 100–300 for a 2N3904 (datasheet hFE 100–300); simulator β = 100; forced β ≈ 10; V_BE 0.6–0.7 V; V_CE(sat) 0.1–0.2 V; emitter follower V_in − 0.65 V: 5 places (10-transistors-bjt, glossary-e3, 12-lab, `sim/parts.ts`, CIRCUITS.md "V_CE < 0.2 V").
- Named parts are each quoted in one place only, and each matches its datasheet: IRLZ44N R_DS(on) ≈25 mΩ at 5 V and V_GS(th) 1–2 V (12-lab), LM358 GBW ≈1 MHz (13-opamps), SG90/MG90S (21-lab).
- Logic levels: families 5/3.3/1.8 V; 5 V CMOS V_IH = 0.7 V_CC = 3.5 V (some 0.6 V_CC = 3.0 V); the Uno's I²C pins are guaranteed to read 3.5 V as high: 3 places (glossary-e4, 14-digital-logic, 18-lab-imu). This matches the ATmega328P datasheet (TWI pins 0.7 V_CC).
- Pull-ups: "4.7 to 47 kΩ suit most buttons" (14-digital-logic), "typically 4.7 to 100 kΩ" and internal pull-ups of "tens of kilohms" (glossary-e4), 4.7 kΩ/10 kΩ on I²C breakouts (16-serial-buses): 4 places. These are compatible, because the button range is a subset of the general one.
- Decoupling: 100 nF ceramic per supply pin, plus bulk 10–100 µF at the board input or hundreds to thousands of µF at servo power: 6 places (05-capacitors-rc ×4, glossary-e2, 19-actuators-power). The RC corner 1.6 kΩ·100 nF = 995 Hz is stated the same in 07-ac-impedance-filters and 08-lab-rc-filters (4 mentions).
- E-series: E12 list (10…82) at ±10%, E24 at ±5%, E96 at ±1%: 3 places (01-charge-voltage-current, glossary-e1, `sim/units.ts` E24 list, which is the standard set).
- Op-amp open-loop gain 1e5 (–1e6) and GBW ≈1 MHz (100 kHz at gain 10): 4 places (13-opamps, glossary-e4, `sim/parts.ts` gain 1e5).
- ADC steps: 10-bit at 5 V = 4.9 mV, 12-bit at 3.3 V = 0.806 mV, 10-bit at 3.3 V ≈ 3 mV: 4 places (08-lab, 15-microcontrollers ×2, 13-opamps).
- ATmega328P/Uno: 16 MHz, 32 KB flash, 2 KB RAM; MCU clocks "16–600 MHz" / "tens to hundreds of MHz": 6 places (15-microcontrollers ×3, glossary-e4 ×2, 14-digital-logic counter 4.1 ms, 16-serial-buses 117,647 baud from 16 MHz).
- Uno PWM: 490 Hz on pin 9, ≈980 Hz on pins 5 and 6; ADC ≈9,000 conversions/s (13 ADC clocks at 125 kHz → 9.6 k/s): 2 files, 6 mentions (08-lab-rc-filters, 12-lab-transistor-switch).
- Hobby servo: 20 ms/50 Hz, 1–2 ms covers ≈90°, 1.5 ms (1,500 µs) center, some take 0.5–2.5 ms, 4.8–6 V supply, slew 0.1–0.2 s per 60°: 4 files (19-actuators-power, glossary-e6, 15-microcontrollers TOP = 39,999, 21-lab). The 21-lab simulator's 300°/s is 0.2 s per 60°.
- UART: 9,600 and 115,200 baud, 10 bits per character (960 B/s; ≈11,500 chars/s), 8.68 µs per bit: 5 places (16-serial-buses, glossary-e5, 08-lab, 21-lab, `serial-waveforms.tsx`).
- I²C: 100/400 kHz, rise time 1000/300 ns, 400 pF; a 14-byte IMU read takes ≈390 µs at 400 kHz (recomputed ≈155 bit times × 2.5 µs) / "about 0.4 ms"; the same read over SPI at 8 MHz takes 15 µs: 4 places (16-serial-buses, glossary-e5, `serial-waveforms.tsx`, 20-flight-computers).
- CAN: classic CAN up to 1 Mbit/s over a few tens of meters, 8 data bytes, 120 Ω at each end: 2 places (16-serial-buses, glossary-e5). RS-485 is "up to ~1 Mbit/s" in the 16-serial-buses table, whose column is "Typical speed". TIA-485-A allows 10 Mbit/s only at ≈12 m (rate × length ≲ 1e7–1e8; TI SLLA272, https://www.ti.com/lit/pdf/slla272), so this is a fair typical figure for a vehicle harness. No change.
- RS-232 levels: "about ±5 to ±12 V" (16-serial-buses) and "about ±12 V" (glossary-e5) are compatible.
- Copper resistivity 1.7e-8 Ω·m (1.68e-8 at 20 °C): 1 place (01-charge-voltage-current).
- LiPo cell: 4.2 V full, 3.7 V nominal, floor about 3.0–3.3 V; 2S = 7.4 V: 5 places (19-actuators-power ×2, glossary-e6, 01-charge-voltage-current, 04-circuit-analysis).
- Battery internal resistance: "tens of milliohms" for a small LiPo cell, with examples of 20 mΩ and 50 mΩ: 4 places (19-actuators-power, glossary-e6, 01, 04).
- NiMH ×4: 4.8 V nominal, 5.2–5.6 V freshly charged; alkaline AA ×4 "about 6 V" (12-lab ×2) vs fresh "up to about 1.6 V each … about 6.4 V" (21-lab): 4 places, compatible.

Sensors
- MPU-6050: ±2 g → 16,384 counts/g (±16 g → 2,048), ±250 °/s → 131 counts/(°/s), ±1000 °/s → 32.8, 400 µg/√Hz, 0.005 °/s/√Hz, ≈260/256 Hz with the filter off, zero offset ±50 mg / ±20 °/s: 6 places (17-sensors table, 18-lab-imu, 14-digital-logic, 21-lab, glossary-e5, `_e5-imu.ts`). These match the datasheet.
- Consumer gyro and accelerometer bias in examples: 1 °/s typical, 0.02 °/s after calibration (17-sensors); 1 °/s (10-estimation-filters); 0.8–2.5 °/s (18-lab simulator note); "tens of milli-g" (glossary-e5): 5 places. All are compatible with the 11-gnc grade table's "Consumer ≳ 100 °/h, ≳ 10 mg".
- IMU grade table (bias and position error after 10 min: consumer ≳100 °/h / ≳10 mg / ≳100 km; tactical 1–10 °/h / ≈1 mg / 3–20 km; navigation ≈0.01 °/h / ≈50 µg / ≈100 m; strategic ≈0.0001 °/h / ≈1 µg / meters). I recomputed the navigation row: ½·50 µg·g·600² ≈ 88 m plus the tilt term ≈ 17 m. 5 places (11-gnc/02-inertial-navigation, glossary-gnc-1, `gnc/ins-drift-growth.tsx`, 08-attitude/03 "1–10 °/h good MEMS … 0.01 °/h navigation-grade", glossary-e5 gyroscope). One small difference: glossary-gnc-1 gives strategic as "≈ 0.0001–0.001 °/h", whose range contains the lesson's 0.0001. Compatible.
- Earth rotation 15.04 °/h = 7.292e-5 rad/s: every place compared agrees (11-gnc/02, glossary-gnc-1, others).
- GNSS update rate 1–10 Hz / "about once a second" / 1 Hz in the widget: 4 places (11-gnc/01 table, 11-gnc/02, 17-sensors, `ins-drift-growth.tsx`).
- Star tracker a few arcseconds at a few Hz; sun sensor degrees (coarse) to 0.01°–0.1° (fine); magnetometer attitude ≈1°: 3 places (08-attitude/07, glossary-attitude, 08-attitude/03).
- Earth's magnetic field: 25–65 µT at the surface (17-sensors, glossary-e5) and 20–50 µT in LEO (08-attitude/07). Compatible, because the field falls as $r^{-3}$.
- Barometer: ≈12 Pa per meter at sea level; 1 Pa resolves ≈8 cm / "of the order of 10 cm": 3 places (17-sensors ×2, glossary-e5, 09-control/11-kalman-filter "≈ −12 Pa/m").
- Pt100 0.385 Ω/°C and Pt1000 3.85 Ω/°C (3 places: 17-sensors, glossary-e5, 04-circuit-analysis); type K 41 µV/°C (2 places).
- Noise-equivalent bandwidth of a first-order filter: ≈1.6 f_c (17-sensors) and 1.57 f_c (glossary-e5).
- Loop and sample rates other than D1: attitude autopilot "50–100+ Hz", GPS 1–10 Hz, IMU hundreds of Hz (11-gnc/01); a 200 Hz budgeting example (20-flight-computers); 100 Hz complementary filters (10-estimation-filters, 21-lab BETA comment); 21-lab's simulator starts at 50 Hz and its bench sketch runs at 100 Hz (both said explicitly in the lab); `_e5-imu.ts` FS = 100; Saturn V 25 Hz / 2 s (1 place). No conflicts.

Power
- Solar cell efficiency: silicon ≈20–24% (lesson, glossary) and a "Silicon, 22%" sizer option; triple-junction ≈30% (lesson, glossary ×2, sizer, orbital-datacenter widget, 03-orbital-data-centers); single-junction limit "a little over 30%" / "roughly 30% in theory"; the Mars example assumes 25% cells (14-capstone/05): 9 places, compatible.
- Array output at 1 AU: 300–350 W/m² at the start of life: 3 places (02-space-power ×2, glossary-systems). Recomputed 1361 × 0.30 × 0.80 = 327 W/m².
- Array specific power: rigid 50–80 W/kg, flexible >100 W/kg (02-space-power, glossary-systems specific-power); α = 100 W/kg (03-orbital-data-centers ×3, `orbital-datacenter.tsx` RHO_ARRAY ≈ 3.3 kg/m²): 5 places. The 20 kg/kW (50 W/kg) whole power system in 03-propulsion/14-electric-propulsion is compatible, because it includes more than the array.
- Sunlight at Mars 1361/1.524² ≈ 590 W/m² (02-space-power, 14-capstone/05 text and hint); Juno ≈14 kW near the Earth → ≈500 W at Jupiter (1 place; 14 kW/5.2² = 518 W).
- LEO eclipse geometry apart from D2: 400 km 36.0 of 92.4 min; altitude table 200/550/1000/2000 km (recomputed 88.35 min/0.421/37.2; 95.5/0.372/35.55; 104.97/0.332/34.88; 127.04/0.275/34.98); GEO arcsin 8.7°, ≈69–72 min: 02-space-power, glossary-systems, 03-orbital-data-centers, `_power.ts`/`power-system-sizer.tsx`.
- Cycling: ≈16 cycles a day, 16 × 365 × 5 ≈ 29,000; DoD 20–40% in LEO and 70–80% in GEO; GEO "fewer than a hundred eclipses a year": 2 places each (02-space-power, glossary-systems depth-of-discharge).
- Battery pack specific energy 150 Wh/kg: 3 places (02-space-power, `power-system-sizer.tsx` ×2). 0.2 kWh/kg is assumed in a different application, the electric-pump batteries of 03-propulsion/10-engine-cycles, and is compatible.
- The worked example at 550 km and 1 kW (35.5 min eclipse, 2,190 Wh, 1.7 kW array, 5.2 m²; η_d 0.90, η_b 0.85, k 0.80, 30% cells) agrees with the sizer's constants and caption ("about 36 minutes … 1.7 kW … 2.2 kWh"). I recomputed it.
- RTG: MMRTG ≈110 W_e from ≈2,000 W_th, ≈6%, 45 kg, 2.4 W/kg; Pu-238 half-life 87.7 yr; Voyager 470 W at launch, 0.5^(49/87.7) = 0.68: 2 places (02-space-power, glossary-systems).
- Fuel cells (Apollo, Shuttle): 1 place.
- Radiation tolerance: TID "a few to a few tens of krad" for commercial parts and "100 krad or more" for rad-hard (01-space-environment, glossary-systems, 03-orbital-data-centers); 1 krad = 10 Gy (01-space-environment) ↔ 1 Gy = 100 rad (glossary-systems); SEU/latch-up/TMR/ECC/scrubbing described the same way in 20-flight-computers, glossary-e6, 01-space-environment and glossary-systems.

Not stated anywhere in content/ or src/widgets, so there was nothing to compare: MIL-STD-1553, SpaceWire, Ethernet rates, I²C 1 MHz / 3.4 MHz modes, specific STM32/ESP32/RP2040/Teensy clocks, Li-ion 3.6 V / 2.5 V figures, LiFePO4, NiCd, lead-acid, wire gauges, ISS electrical output, spacecraft bus voltages (28/50/100–120/160 V), Pu-238 W/g, free-inertial "≈1 nmi/h", and solar-array degradation per year (stated only once, in 02-space-power).

### Could not settle
- None.


---

<!-- slice: notation-within -->

## Slice: notation-within

One symbol with two meanings inside a single lesson (or one quantity with two symbols inside a single lesson), where nothing warns the reader. Method: `notation/scan.py` extracted every math segment of all 161 lessons (`content/*/*.md`, prose + problem blocks; 70,548 symbol occurrences, 6,239 lesson–symbol pairs) with the words around it; `analyze.py`, `analyze2.py`, `defs.py` and `pairscan.py` flagged lessons where one symbol picks up two or more defining phrases, and `reverse.py` flagged lessons where one named quantity is written with two symbols; every flag was then read in the lesson. Figure text (`figs.py`, 307 lesson–figure pairs) and widget labels (`widgets.py`, `wcheck.py`, 93 widgets that show symbols) were compared with the lesson that shows them. Quotes are exact at the time of reading (files were being edited concurrently, so all quotes were re-checked in the live files at the end); line numbers are hints only.

### Disagreements (most serious first)

(none in this slice: every item is notation, see below)

### Notation

#### N1. `10-orbits/11-orbit-zoo`: $T$ is the orbital period in sections 1 and 3, then the total number of satellites in section 4 and the recap, with no word of warning: CLASH

Right value: keep the standard Walker letters (they are what the literature uses) and say once that this $T$ is a count. The danger is specific: in section 4 the lesson writes $\Delta u = F \times 360°/T$ and "the unit there, $360°/T$", and a reader who has just computed $T = 95.6$ min in section 3 reads $360°/T$ as the mean motion (degrees per second), which is exactly what $360°/T$ is when $T$ is a period.

Places:
- `content/10-orbits/11-orbit-zoo.md` (≈L50, s1 "A field guide to Earth orbits"): "$$T = 2\pi\sqrt{\frac{r^3}{\mu}}$$" — $T$ = period
- same (≈L55, s1 problem `sync-orbit-altitude` and ≈L98–100): "Once you have the period, use $T = 2\pi\sqrt{r^3/\mu}$ to find the radius." — $T$ = period
- same (≈L205, s3 "One satellite at 550 km"): "gives $T = 2\pi\sqrt{6928^3/398{,}600} = 5739\,\text{s} = 95.6\,\text{min}$" — $T$ = period
- same (≈L242, s3 problem `pass-duration`): "Then the period, from Kepler's third law: $T = 2\pi\sqrt{(6378 + {{z}})^3/398{,}600} = {{T:4}}\,\text{s}$." — $T$ = period
- same (≈L282–288, s4 "Covering the Earth"): "There are $T$ satellites in all, spread over $P$ orbital planes of equal inclination $i$, so each plane holds $S = T/P$ of them" … "$$\Delta u = F \times \frac{360°}{T}$$" … "The unit there, $360°/T$, is what the spacing would be if all $T$ satellites were strung round a single orbit." — $T$ = number of satellites, CLASH (no warning)
- same (≈L340–350, s4 problem `walker-phasing`): "In $i : T/P/F$ the phase offset between adjacent planes is $F$ steps of the pattern unit $360°/T$." and "The pattern unit is $360°/T = 360°/{{T}}$" — $T$ = number of satellites
- same (≈L416, recap): "In the Walker notation $i : T/P/F$, $P$ planes have nodes $360°/P$ apart, each holds $T/P$ satellites" — $T$ = number of satellites, undefined in the recap

Replacements:
- `content/10-orbits/11-orbit-zoo.md`: "There are $T$ satellites in all, spread over $P$ orbital planes" → "There are $T$ satellites in all (here $T$ is a count, not the period of the sections before), spread over $P$ orbital planes"
- `content/10-orbits/11-orbit-zoo.md` (recap): "In the Walker notation $i : T/P/F$, $P$ planes have nodes" → "In the Walker notation $i : T/P/F$, with $T$ the number of satellites (not the period), $P$ planes have nodes"
- (Optional, problem `walker-phasing` hint) "In $i : T/P/F$ the phase offset" → "In $i : T/P/F$ ($T$ satellites in all) the phase offset"

Notes: the lesson's other reused-looking letters are each used one way throughout: $\varepsilon$ = elevation mask angle, $\lambda$ = Earth central angle, $\eta$ = nadir angle, $i$ = inclination, $F$ = Walker phasing number (thrust does not appear).

#### N2. `03-propulsion/11b-injection-ignition`: $f$ is the film-cooling fuel fraction (section 7), a frequency (section 8), the fraction of full flow before ignition (section 10), and the film fraction again (section 11, recap); $r$ is the mixture ratio (sections 3, 7, 11) and a radius (sections 4–5): CLASH

Right value: give each fraction its own symbol. The worst spots are section 11, which uses $r/(1 - f)$ (film fraction) immediately after section 10 redefined $f$ as the flow fraction at ignition, and the recap, where two adjacent bullets use $f$ in the two senses: "Fuel spent on the wall leaves the core at $r/(1 - f)$." and "A late flame gives $\Delta p/p_c \approx f\tau/t_s$."

Places ($f$):
- `content/03-propulsion/11b-injection-ignition.md` (≈L402, s7 "Mixing, and what poor mixing costs"): "Say the engine as a whole runs at mixture ratio $r = \dot m_o/\dot m_f$, and a fraction $f$ of the fuel goes into the layer at the wall." — $f$ = film fraction (defined)
- same (≈L404, s7): "$$r_\text{core} = \frac{r\,\dot m_f}{(1 - f)\,\dot m_f} = \frac{r}{1 - f}$$"
- same (≈L433–437, s7 problem `film-core-ratio`): "The core gets all of the oxidizer and only the fraction $1 - f$ of the fuel." / "$$r_\text{core} = \frac{r}{1 - f} = \frac{ {{r}} }{ 1 - {{f}} } = {{rc:3}}$$"
- same (≈L454, s8 "When the burning feeds a wave"): "we met in [turbopumps and feed systems](lesson:turbopumps-feed): $f \approx 1.84\,a/(\pi D)$" and "half a wavelength fits between them, $\lambda = 2\ell$, and $f = a/\lambda = a/(2\ell)$" — $f$ = frequency (the display right after already writes $f_T$ and $f_L$)
- same (≈L492, s10 "Lighting it"): "propellant starts to come in at a fraction $f$ of its full flow $\dot m$, but the flame doesn't take hold until a time $\tau$ later. In that time a mass $f\dot m\,\tau$ collects" — $f$ = flow fraction, new meaning, no warning
- same (≈L496, ≈L507, s10 and example "A late flame"): "$$\frac{\Delta p}{p_c} \approx \frac{f\dot m\,\tau}{\dot m\,t_s} = \frac{f\,\tau}{t_s}$$", "$$\frac{\Delta p}{p_c} \approx \frac{f\tau}{t_s} = \frac{0.10 \times 30}{1.48} = 2.0$$"
- same (≈L541–543, s10 problem `hard-start-spike`): "The collected propellant is $f\dot m\tau$" / "\frac{\Delta p}{p_c} \approx \frac{f\tau}{t_s}"
- same (≈L556, s11 "What a green flame means"): "and the core, which runs at $r/(1 - f)$ and so already leaner than the overall figure" — $f$ = film fraction again, one section after it meant the ignition flow fraction, CLASH
- same (≈L592 and ≈L594, recap, adjacent bullets): "Fuel spent on the wall leaves the core at $r/(1 - f)$." / "A late flame gives $\Delta p/p_c \approx f\tau/t_s$." — CLASH

Places ($r$):
- same (≈L201, s3 "Aiming an unlike doublet"): "so $\dot m_o = r\,\dot m_f$ (the [[mixture-ratio]], oxidizer over fuel)"; problem `doublet-angle`: "must deliver a mixture ratio of $r = {{r}}$" — $r$ = mixture ratio
- same (≈L240, s4 "Breaking the liquid up"): "(that's the Laplace pressure, $2\sigma/r$ with $r = d/2$)" — $r$ = drop radius
- same (≈L303, s5 "How long a drop lasts"): "Through a shell of radius $r$, Fourier's law says $Q = 4\pi r^2\,k\,dT/dr$" and (≈L332–338) "the heat conducted inward through radius $r$ must equal what the vapor carries out" — $r$ = radial coordinate
- same (≈L402, s7; ≈L556, s11; ≈L590, recap): "$r = \dot m_o/\dot m_f$", "from $r = 3.6$ to $3.6/0.9 = 4.0$ overall", "$\sin\alpha_o = \sin\alpha_f\sqrt{\rho_o/\rho_f}/r$" — mixture ratio again

Replacements:
- s8: "$f \approx 1.84\,a/(\pi D)$" → "$f_T \approx 1.84\,a/(\pi D)$"; "and $f = a/\lambda = a/(2\ell)$" → "and $f_L = a/\lambda = a/(2\ell)$" (the display that follows already uses $f_T$, $f_L$)
- s10: "propellant starts to come in at a fraction $f$ of its full flow $\dot m$" → "propellant starts to come in at a fraction $x$ of its full flow $\dot m$", and then $f$ → $x$ in "a mass $f\dot m\,\tau$", "\frac{f\dot m\,\tau}{\dot m\,t_s} = \frac{f\,\tau}{t_s}", the example's "\frac{f\tau}{t_s} = \frac{0.10 \times 30}{1.48}", problem `hard-start-spike` (prompt, hints and solution: "The collected propellant is $f\dot m\tau$", "\frac{f\tau}{t_s} = \frac{ {{f}} \times {{tau}} }{ {{ts:3}} }" — the template variable name `f` may stay, only the TeX letter changes), and the recap "A late flame gives $\Delta p/p_c \approx f\tau/t_s$" → "A late flame, with a fraction $x$ of the flow arriving for a delay $\tau$, gives $\Delta p/p_c \approx x\tau/t_s$"
  - lighter alternative if the letter must stay: s10 "at a fraction $f$ of its full flow" → "at a fraction $f$ of its full flow (a new $f$, not the film fraction of the mixing section)", s11 "the core, which runs at $r/(1 - f)$" → "the core, which runs at $r/(1 - f)$ with $f$ the film fraction", recap "leaves the core at $r/(1 - f)$" → "leaves the core at $r/(1 - f)$, with $f$ the fraction of fuel on the wall"
- s4: "(that's the Laplace pressure, $2\sigma/r$ with $r = d/2$)" → "(that's the Laplace pressure, $2\sigma/(d/2) = 4\sigma/d$)"
- s5: "Through a shell of radius $r$, Fourier's law says" → "Through a shell of radius $r$ (a radius here, not the mixture ratio), Fourier's law says"

Notes: rank high within the slice because $f$ carries three meanings and two of them sit side by side in the recap.

#### N3. `01-mechanics/08-rotational-dynamics`: $L$ is the rod's length (sections 2–4 and their problems) and the angular momentum (sections 5–6), and the recap puts the two in adjacent bullets: CLASH (mild)

Right value: both letters are standard, so keep them and say so at the switch. Do not move the length to $\ell$: $\ell$ is already the gimbal lever arm ("$\tau = F\,\ell\,\sin\delta$", sections 1 and 4) and, in the yo-yo derivation of section 5, the cable length.

Places:
- `content/01-mechanics/08-rotational-dynamics.md` (≈L152, s2 "Moment of inertia", table): "| Thin rod, length $L$, about its center | $\tfrac{1}{12}mL^2$ |" — $L$ = length
- same (≈L162, s3 "A rocket as a rod"): "Take a uniform rod of mass $m$ and length $L$, with the axis through its middle" — $L$ = length
- same (≈L194, ≈L311–315, s4 "Moving the axis", problems `hinge-inertia`, `hinge-release`): "$$I = \tfrac{1}{12}mL^2 + m\left(\tfrac{L}{2}\right)^2 = \tfrac{1}{12}mL^2 + \tfrac{3}{12}mL^2 = \tfrac{1}{3}mL^2$$", "$I = \tfrac{1}{12}mL^2 + md^2$" — $L$ = length
- same (≈L324, s5 "Angular momentum"): "For a body turning about a fixed axis, the twin of momentum is the [[angular-momentum]]" followed by the display "$$L = I\omega$$" — $L$ = angular momentum, new meaning, no warning
- same (≈L447–450, s6 "Energy of rotation"): "angular momentum $L = I\omega$, with $\tau = dL/dt$", "Since $L = I\omega$, we can write $\omega = L/I$"
- same (≈L462 and ≈L464, recap, adjacent bullets): "A rocket in pitch is roughly a rod, $\tfrac{1}{12}mL^2$." / "$L = I\omega$ (or $m\,r\,v_\perp$ for a particle) is conserved when no outside torque acts" — CLASH

Replacements:
- s5: "For a body turning about a fixed axis, the twin of momentum is the [[angular-momentum]]" → "For a body turning about a fixed axis, the twin of momentum is the [[angular-momentum]] (a new use of $L$: the rod's length is finished with)"
- recap: "A rocket in pitch is roughly a rod, $\tfrac{1}{12}mL^2$." → "A rocket in pitch is roughly a rod of length $L$, $\tfrac{1}{12}mL^2$."
- recap: "- $L = I\omega$ (or $m\,r\,v_\perp$ for a particle) is conserved" → "- Angular momentum $L = I\omega$ (or $m\,r\,v_\perp$ for a particle) is conserved"

Notes: within section 5 the yo-yo derivation also reuses $\ell$ (cable length; the gimbal lever arm in sections 1 and 4). It is introduced inside the derivation ("$R$ along the radius plus $\ell$ along the tangent") under the title "Where the cable length comes from" and the figure labels the cable "l", so it reads acceptably; optional: "plus $\ell$ along the tangent" → "plus the cable length $\ell$ along the tangent".

#### N4. `11-gnc/03-ascent-guidance`: $a$ is the thrust acceleration in sections 2–6, and the semi-major axis in the section-5 problem `insertion-burn-time` and in sections 7–8, with no word of warning: CLASH (mild)

Right value: both uses are standard; keep the letter and say so where the meaning changes. The sharp spot is section 5: the text has just derived $t_{go} \approx v_{go}/a$ with $a$ the thrust acceleration, and the problem directly below asks for $t_{go}$ and defines $a$ in its first hint as $(r_p + r_a)/2$.

Places:
- `content/11-gnc/03-ascent-guidance.md` (≈L79, s2 "The optimal steering law"): "And the engine's thrust acceleration, $a(t) = F/m(t)$, isn't ours to change" — $a$ = thrust acceleration (defined); used through s3–s4 ("the engine adds a velocity $a\,dt$", "$H = \lambda_y w + \lambda_u a\cos\theta + \lambda_w (a\sin\theta - g)$")
- same (≈L217–225, s5 "What closed-loop guidance computes every cycle"): "the thrust acceleration is $a = F/m = \dot m v_e/m$, and turning that over gives $m/\dot m = v_e/a$", "$$t_{go} \approx \tau\,\frac{v_{go}}{v_e} = \frac{v_e}{a}\cdot\frac{v_{go}}{v_e} = \frac{v_{go}}{a}$$", "comes out shorter than $v_{go}/a$" — thrust acceleration
- same (≈L277–282, s5 problem `insertion-burn-time`): hint "Use vis-viva for the perigee speed of the target orbit, with $a = (r_p + r_a)/2$."; solution "and the semi-major axis is their average, $a = {{a:5}}\,\text{m}$" — semi-major axis, same section, CLASH
- same (≈L295 and ≈L304, s6 "When the engine falls short"): "An engine failure changes $\dot m$ and $a$", "Right now the stage accelerates at $a = F/m = 981{,}000/70{,}000 = 14.0\,\text{m/s}^2$" — thrust acceleration again
- same (≈L359, s7 "Hitting the orbit"): "ties the speed at a given radius to the [[semi-major-axis|semi-major axis]] $a$:" — semi-major axis from here on ($\delta a = 2a\,\delta v/v$; s8 "$r \approx a\,(1 - e\cos nt)$", "$n = v/a$"; problem `gamma-error` "$a \approx r$"); the new meaning is named but the change is not flagged

Replacements:
- `content/11-gnc/03-ascent-guidance.md` (problem `insertion-burn-time`, first hint): "Use vis-viva for the perigee speed of the target orbit, with $a = (r_p + r_a)/2$." → "Use vis-viva for the perigee speed of the target orbit, with its semi-major axis $a = (r_p + r_a)/2$ (not the thrust acceleration $a$)."
- `content/11-gnc/03-ascent-guidance.md` (s7): "ties the speed at a given radius to the [[semi-major-axis|semi-major axis]] $a$:" → "ties the speed at a given radius to the [[semi-major-axis|semi-major axis]] $a$ (from here on $a$ is the orbit's size, not the thrust acceleration):"

Notes: the recap uses neither meaning. The lesson's figures (`ascent-guidance-price-vector.svg`, `ascent-guidance-steering.svg`) and widget `upper-stage-guidance` label only $\theta$, $\lambda$, $A - Bt$.

#### N5. `11-gnc/06-convex-landing`: the thrust is $\mathbf T$, $\lVert\mathbf T\rVert$ in the text, displays and figure, but $F$ in the opening sentence and in the section-2 problem: one quantity, two letters, and AUTHORING §9 says thrust is $F$: CLASH (reverse case)

Right value: $F$ (§9). The other 11-gnc lessons follow it (`04-powered-descent` ≈59 uses of $F$, `07-lab-landing` ≈44, no $\mathbf T$). In this lesson $\mathbf T$ appears ≈57 times (s1 17, s2 14, s4 4, s5 17, s6 2, s7 3) and $F$ 4 times (s1 once, s2 problem three times). No other $T$ or $\mathbf F$ occurs in the lesson, so the swap is mechanical. The papers on lossless convexification write the thrust vector with a T (Açıkmeşe and Ploen's $\mathbf T_c$), which explains the choice, but the lesson never says so, and it writes the same integral both ways within one section.

Places:
- `content/11-gnc/06-convex-landing.md` (≈L41, s1 "Landing as an optimization problem"): "thrust is mass flow times exhaust velocity, $F = \dot m\,v_e$, so a thrust of magnitude $\lVert\mathbf T\rVert$ newtons uses up $\lVert\mathbf T\rVert/v_e$ kilograms a second" — both letters in one sentence
- same (≈L43, s1): "$\ddot{\mathbf r} = \mathbf T/m + \mathbf g$"; (≈L48–54, s1, the optimization problem written out) "\text{minimize}\quad & \int_0^{t_f} \lVert\mathbf{T}\rVert\,dt", "& \rho_1 \le \lVert\mathbf{T}\rVert \le \rho_2 \qquad \text{(throttle range)}"
- same (≈L71, s2 "Why the optimum is bang-bang"): "The propellant, $\int\lVert\mathbf T\rVert\,dt/v_e$, can then be written $(m/v_e)\int(\lVert\mathbf T\rVert/m)\,dt$, and that integral is the $\Delta v$."
- same (≈L90, s2 derivation): "$$H = \lVert\mathbf{T}\rVert + \boldsymbol\lambda_r\cdot\mathbf{v} + \boldsymbol\lambda_v\cdot(\mathbf{T}/m + \mathbf{g})$$"
- same (≈L114–123, s2 problem `landing-dv-gravity`): "how much $\Delta v$ (the total $\int F/m\,dt$) does the engine deliver?", "Along the vertical, $\dot v = F/m - g$.", "$$0 - (-v_0) = \int F/m\,dt - g\,t \quad\Longrightarrow\quad \Delta v = v_0 + g\,t$$" — the integral the text wrote with $\lVert\mathbf T\rVert$ a few paragraphs above, now with $F$
- same (≈L244, s4 "The obstacle: a ring of allowed thrust"): "every $\mathbf T$ with $\rho_1 \le \lVert\mathbf{T}\rVert \le \rho_2$"; (≈L286, s5 "Lossless convexification"): "$$\lVert\mathbf{T}\rVert \le \Gamma, \qquad \rho_1 \le \Gamma \le \rho_2, \qquad \text{cost} = \int\Gamma\,dt$$"; and so on through s7
- `content/11-gnc/figures/convex-landing-ring-cone.svg` (≈L42, ≈L46): labels `surface ‖<tspan font-style="italic">T</tspan>‖ = Γ:` and `the solid ‖<tspan font-style="italic">T</tspan>‖ ≤ Γ is convex`; the figure's alt text in the lesson (≈L296) says "where the magnitude of T equals Gamma"

Replacements (preferred, follows §9):
- `content/11-gnc/06-convex-landing.md`: every "\mathbf T" → "\mathbf F" and every "\mathbf{T}" → "\mathbf{F}" (all ≈57 are the thrust vector; prose, displays, problems and solutions alike). The opening then reads "…$F = \dot m\,v_e$, so a thrust of magnitude $\lVert\mathbf F\rVert$ newtons uses up $\lVert\mathbf F\rVert/v_e$ kilograms a second", and the problem's $F$ is the magnitude of the same vector.
- `content/11-gnc/figures/convex-landing-ring-cone.svg`: in both labels `<tspan font-style="italic">T</tspan>` → `<tspan font-style="italic">F</tspan>` (they then read "surface ‖F‖ = Γ:" and "the solid ‖F‖ ≤ Γ is convex")
- `content/11-gnc/06-convex-landing.md` (alt text of that figure): "where the magnitude of T equals Gamma" → "where the magnitude of F equals Gamma"

Lighter alternative (keeps the papers' letter): s1 "so a thrust of magnitude $\lVert\mathbf T\rVert$ newtons" → "so a thrust of magnitude $\lVert\mathbf T\rVert$ newtons (in this lesson I write the thrust vector $\mathbf T$, as the papers on this method do; it is the $F$ of the other lessons)", and in problem `landing-dv-gravity` replace the three $F$: "(the total $\int F/m\,dt$)" → "(the total $\int \lVert\mathbf T\rVert/m\,dt$)", "$\dot v = F/m - g$" → "$\dot v = \lVert\mathbf T\rVert/m - g$", "\int F/m\,dt - g\,t" → "\int \lVert\mathbf T\rVert/m\,dt - g\,t".

Notes: the lesson's other letters are consistent: $\rho_1, \rho_2$ thrust bounds, $\Gamma$ slack, $\sigma = \Gamma/m$, $z = \ln m$, $\mathbf u$ thrust acceleration in s6. Widget `bang-bang-landing` shows no symbol.

#### N6. `09-control/09-digital-control`: $\tau$ is a time delay in section 1 and its problem, then a filter's or lag's time constant in sections 2 and 4: CLASH (mild)

Right value: write the delay $T_d$, as the lesson this passage cites does (`content/09-control/06-frequency-domain.md`, s4 "Delay removes phase": "A delay of $T_d$ is the fraction $T_d\omega/2\pi$ of a period, so it costs that fraction of $2\pi$, which is $\omega T_d$ radians"), and keep $\tau$ for time constants. This lesson already writes the computation delay $T_c$, so $T_d$ sits naturally beside it. It matters because a lag $1/(\tau s + 1)$ and a delay lose nearly the same phase at low frequency but are different things, and the frequency-domain lesson takes care to keep them apart; here the same letter means each, one section apart.

Places:
- `content/09-control/09-digital-control.md` (≈L51, s1 "Sampling and the hold"): "In [the frequency-domain lesson](lesson:frequency-domain) we found that a delay $\tau$ leaves the size of a sine wave alone and takes away phase. A sine of frequency $\omega$ has a period of $2\pi/\omega$ seconds, so arriving $\tau$ seconds late puts it behind by the fraction $\tau\omega/2\pi$ of a cycle." — $\tau$ = delay
- same (≈L53): "$$2\pi \times \frac{\tau\omega}{2\pi} = \omega\tau \ \text{radians}$$"
- same (≈L85–87, s1 problem `zoh-phase-loss`): hint "The hold acts like a delay of $T/2$, and a delay $\tau$ costs $\omega\tau$ radians."; solution "A delay costs $\omega\tau$ radians, and we want it at the crossover:" — delay
- same (≈L123–139, s2 "Difference equations and the z-transform", example): "A first-order low-pass filter $C(s) = \dfrac{1}{\tau s + 1}$, the kind used as a [[derivative-filter]], with $\tau = 20\,\text{ms}$" … "$$y_k = \frac{2\tau - T}{2\tau + T}\,y_{k-1} + \frac{T}{2\tau + T}\,(e_k + e_{k-1})$$" — time constant
- same (≈L156–165, s2 problem `tustin-coefficients`): "A first-order low-pass filter $1/(\tau s + 1)$ with $\tau = {{tau}}\,\text{ms}$" — time constant
- same (≈L305–314, s4 problem `euler-step-limit`): "A simulator integrates a first-order lag $\dot x = -x/\tau$ with $\tau = {{tau}}\,\text{ms}$", "$$T < 2\tau = 2 \times {{tau}} = {{Tmax}}\,\text{ms}$$" — time constant

Replacements:
- `content/09-control/09-digital-control.md` (s1): "we found that a delay $\tau$ leaves the size" → "we found that a delay $T_d$ leaves the size"; "so arriving $\tau$ seconds late puts it behind by the fraction $\tau\omega/2\pi$ of a cycle" → "so arriving $T_d$ seconds late puts it behind by the fraction $T_d\omega/2\pi$ of a cycle"; "$$2\pi \times \frac{\tau\omega}{2\pi} = \omega\tau \ \text{radians}$$" → "$$2\pi \times \frac{T_d\omega}{2\pi} = \omega T_d \ \text{radians}$$"
- same (problem `zoh-phase-loss`): hint "and a delay $\tau$ costs $\omega\tau$ radians." → "and a delay $T_d$ costs $\omega T_d$ radians."; solution "A delay costs $\omega\tau$ radians" → "A delay $T_d$ costs $\omega T_d$ radians"

Notes: the figure `digital-control-zoh-delay.svg` labels the hold delay "T/2" (consistent). `09-control/12-tvc-control` also writes a loop delay as $\tau$, but there it is defined in the same sentence as the actuator lag $\tau_a$ and reads clearly; delay is $T_d$ in `01-feedback` and `06-frequency-domain` (a cross-lesson matter for another slice).

#### N7. `03-propulsion/05-staging`: $\pi_i$ is the payload fraction of stage $i$ in the text of sections 3–4, but in the section-4 problem `one-versus-two` $\pi_1$ and $\pi_2$ are the overall fractions of a one-stage and a two-stage vehicle: CLASH (mild)

Right value: the section defines $\pi_i$ per stage and says the overall fraction is the product. In the solution "$\pi_2 = (\ldots)^2$" is that product, so a reader takes $\pi_2$ for the second stage's fraction, which is exactly what the section just told them it is.

Places:
- `content/03-propulsion/05-staging.md` (≈L227, s3 "How much of the rocket is payload"): "Each stage is the payload of the one below it, so the fractions multiply, $\pi = \pi_1\,\pi_2 \cdots$."
- same (≈L280–284, s4 "Dividing the work"): "$$\pi_i = \frac{e^{-x_i} - \varepsilon}{1 - \varepsilon}$$" and "Second, the overall payload fraction is a product, $\pi_1 \pi_2 \cdots$"
- same (≈L366, s4 problem `one-versus-two`, solution): "**One stage** has to supply all of the $\Delta v$: $\pi_1 = \dfrac{e^{-{{dv}}/{{ve:4}} } - {{eps}}}{1 - {{eps}}} = {{p1:3}}$" — $\pi_1$ = the whole one-stage vehicle
- same (≈L368): "**Two stages** supply half each, and their fractions multiply: $\pi_2 = \left(\dfrac{e^{-{{dv}}/(2 \times {{ve:4}})} - {{eps}}}{1 - {{eps}}}\right)^2 = {{p2:3}}$" — $\pi_2$ = the whole two-stage vehicle, CLASH

Replacements:
- `content/03-propulsion/05-staging.md` (problem `one-versus-two`, solution): "$\pi_1 = \dfrac{e^{-{{dv}}/{{ve:4}} }" → "$\pi_\text{one} = \dfrac{e^{-{{dv}}/{{ve:4}} }"; "$\pi_2 = \left(\dfrac{" → "$\pi_\text{two} = \left(\dfrac{". The template variables `p1`, `p2` and the line "The ratio is ${{p2:3}} / {{p1:3}} = {{gain:3}}$" need no change.

#### N8. `09-control/01-feedback`: the recap uses $K$ for the plant gain and, in the next bullet, for the gain of the whole loop; the text warns once, the recap does not: CLASH (mild, recap only)

Places:
- `content/09-control/01-feedback.md` (≈L267, s4 "When feedback fails: delay"): "This $K$ is the gain of the whole loop, not the car's $K$ from before." — the warning, in the text
- same (recap, third bullet): "Proportional feedback on $\tau\dot y + y = Ku + d$ gives the time constant $\tau/(1+L_0)$ … where $L_0 = KK_p$ is the loop gain." — $K$ = plant gain
- same (recap, fourth bullet): "Delay turns negative feedback into positive feedback when corrections arrive half a period late. For $\dot y = -Ky(t-T_d)$ the limit is $KT_d = \pi/2$." — $K$ = loop gain (in s⁻¹), right after a bullet that called the loop gain $L_0 = KK_p$

Replacement:
- `content/09-control/01-feedback.md` (recap): "For $\dot y = -Ky(t-T_d)$ the limit is $KT_d = \pi/2$." → "For $\dot y = -Ky(t-T_d)$, with $K$ now the gain of the whole loop, the limit is $KT_d = \pi/2$."

#### N9. `12-comms/09-deep-space-network`: the received power is $P_r$ in one sentence and "the carrier power $C$" in the next, with nothing saying they are the same: CLASH (reverse case, mild)

Places:
- `content/12-comms/09-deep-space-network.md` (≈L169–173, s4 "Rate falls as 1/r²"): "The [[friis-equation|Friis equation]] from the link budget gives the received power," then the display "$$P_r = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^2$$", then "and the distance $d$ appears in only one place, squared in the denominator. So the carrier power $C$ falls as $1/d^2$."
- same (≈L95, s2 "A receiver at 20 kelvin", think): "The data rate is proportional to $C/N_0$" — $C$ is used here without definition in this lesson (it comes from the link-budget lesson)

Replacement:
- `content/12-comms/09-deep-space-network.md` (s4): "So the carrier power $C$ falls as $1/d^2$." → "So the received carrier power, $C = P_r$, falls as $1/d^2$."

#### N10. `14-capstone/06-capstone-design`: the lesson writes the thrust-to-weight ratio $F/W$ (19 times), and its widget `vehicle-workbook` labels it "T/W" (8 strings): CLASH (reverse case, low)

Right value: $F/W$ (§9: thrust is $F$). The glossary entry `thrust-to-weight-ratio` lists "aka: [T/W, F/W]", so the learner has met "T/W", but inside this lesson the two spellings sit side by side, the widget's verdict lines on the very numbers the text computes as $F/W$.

Places:
- `content/14-capstone/06-capstone-design.md` (≈L259–269, s3 "Can it lift off, and can it steer?"): "The first is the liftoff [[thrust-to-weight-ratio]], $F/(m_0 g_0)$.", "$$\mu_c = \frac{F\,L/2}{mL^2/12} = \frac{6F}{mL} = \frac{6\,(F/W)\,g_0}{L}$$"; problems: "All the engines together have to give at least $(F/W)\,m_0 g_0$.", "which give $F/W = {{twa:3}}$"
- `src/widgets/capstone/vehicle-workbook.tsx` (≈L38–43): verdict strings "`Liftoff T/W ${r.tw1.toFixed(2)}: it does not leave the pad. …`", "`Liftoff T/W ${r.tw1.toFixed(2)} < ${TW1_MIN}: huge gravity loss, …`", "`Liftoff T/W ${r.tw1.toFixed(2)}`", "`Liftoff T/W ${r.tw1.toFixed(2)} is far above 1.3–1.5: …`", "`Stage-2 ignition T/W ${r.tw2.toFixed(2)}: an oversized upper-stage engine, …`", "`Stage-2 ignition T/W ${r.tw2.toFixed(2)} < ${TW2_MIN}: expect large gravity losses. …`"
- same (≈L140): `label="Upper-stage T/W at ignition"`; (≈L176): `label="Liftoff T/W"`

Replacements:
- `src/widgets/capstone/vehicle-workbook.tsx`: "T/W" → "F/W" in those eight visible strings ("Liftoff T/W" → "Liftoff F/W", "Stage-2 ignition T/W" → "Stage-2 ignition F/W", "Upper-stage T/W at ignition" → "Upper-stage F/W at ignition"). Identifiers (`tw1`, `TW1_MIN`) and the comments in `src/widgets/capstone/_cap2-vehicle.ts` ("// liftoff T/W") are not shown and can stay. (The frontmatter `notes:` strings of this lesson and of `01-mechanics/03-newtons-laws`, `11-gnc/04-powered-descent`, `14-capstone/02-starship-architecture` also say T/W; they are author notes and not shown.)

#### N11. `03-propulsion/01-thrust`: the widget `thrust-terms` labels the momentum term "ṁ·v", in the lesson whose point is the difference between $v_\text{exit}$ and $v_e$: CLASH (reverse case, low)

Places:
- `content/03-propulsion/01-thrust.md` (≈L143, s3, key "The thrust equation"): "$$F = \dot m\,v_\text{exit} + (p_e - p_a)\,A_e$$"; (≈L365, s5) "$$v_e \equiv \frac{F}{\dot m} = v_\text{exit} + \frac{(p_e - p_a)\,A_e}{\dot m}$$" — the text always writes the momentum term $\dot m\,v_\text{exit}$
- `src/widgets/propulsion/thrust-terms.tsx` (≈L160; shown in s4 at `::widget{name="thrust-terms"}`): "`momentum out: ṁ·v = ${(MOMENTUM / 1000).toFixed(0)} kN`" — a bare $v$ the lesson never uses for this; the same widget's readout is `label={<>Effective <M>{"v_e = F/\\dot m"}</M></>}`, so the reader can't tell which speed "v" is

Replacement:
- `src/widgets/propulsion/thrust-terms.tsx`: "momentum out: ṁ·v = " → "momentum out: ṁ·vₑₓᵢₜ = " (Unicode subscripts, as the widget already does for "pₑ"; or "ṁ·v_exit" if the label font lacks them)

#### N12. `05-structures/04-buckling`: $k$ is the column's wavenumber ($k^2 = P/EI$) in sections 1–2 and the stiffness of the hoop "springs" ($k = Et/r^2$) in sections 3–4; section 1 calls the column "a mass on a spring", and the section-4 derivation compares straight back to the column: CLASH (low)

Places:
- `content/05-structures/04-buckling.md` (≈L55, s1 "Why a straight column fails sideways"): "It's the equation of a mass on a spring, $y'' + k^2 y = 0$ with $k^2 = P/EI$" — $k$ = wavenumber (it plays the oscillator's $\omega$)
- same (≈L59–66; ≈L84, s2 "How the ends are held"): "when $kL = n\pi$", "The same idea leads to the equation $\tan kL = kL$"
- same (≈L213, s3 "Thin shells: why the wall wrinkles"): "Every bit of the wall is sitting on a bed of springs, of stiffness $k = Et/r^2$ per unit area, made out of the hoops." — $k$ = stiffness, no warning
- same (≈L232–236, s4 "Where the 0.6 comes from", derivation): "Treat a strip of wall of unit width as a column resting on the spring bed of stiffness $k$." … "This is the Euler result again, $D(\pi/\lambda)^2$, with $\lambda$ in place of $L$" … "$$N = D\,s + \frac{k}{s}$$" — the column's old $k^2$ is now written $s = (\pi/\lambda)^2$ and $k$ is the springs, in a passage that points back at the column

Replacement:
- `content/05-structures/04-buckling.md` (s3): "of stiffness $k = Et/r^2$ per unit area, made out of the hoops." → "of stiffness $k = Et/r^2$ per unit area, made out of the hoops (a new $k$: a stiffness, not the column's $k$ of the first section)."

### Checked and consistent

Scope: all 161 lessons (6,239 lesson–symbol pairs, 70,548 occurrences, prose, displays, problem prompts, hints and solutions); 307 lesson–figure pairs (SVG text); 93 widgets that show symbols, each against the lesson that embeds it. About 400 flagged lesson–symbol pairs were read in place; those not listed in Notation are below.

- γ (heat-capacity ratio / flight-path angle, §9 "say which"): two meanings with a warning in `01-mechanics/11-thermo-gases` and `04-flight/06-ascent-trajectories`; one meaning only in `03-propulsion/04-delta-v-budgets`, `04-flight/04-supersonic-shocks` (with β shock angle, θ wedge angle, μ Mach angle), `04-flight/08-reentry`, `05-structures/07-vibrations-modes`, `08-attitude/06-rocket-6dof`, `10-orbits/02-conic-orbits`; `05-structures/04-buckling` γ = knockdown factor only; `11-gnc/03-ascent-guidance` δγ flight-path error only.
- M: `03-propulsion/06-compressible-flow` warns (":::note[A clash of symbols]", molar mass moved to $\mathcal M$); bending moment only in `05-structures/04-buckling` and `05-structures/06-vehicle-loads`; mass only in `01-mechanics/04-momentum-impulse` (μ = thrown mass, u = throw speed); Mach elsewhere, single meaning per lesson.
- T: thrust is $F$ in every lesson except `11-gnc/06-convex-landing` (N5); period vs satellite count in `10-orbits/11-orbit-zoo` (N1); `12-comms/04-channel-capacity` warns ("here, and only here, $T$ is a duration"); `08-attitude/05-eulers-equations` T = kinetic energy, τ = torque, single; `11-gnc/05-landing-guidance` T = time span only; `12-comms/14-satellite-networks` T is a point label in s3 and the period in s4 (a label on a figure point, reads fine).
- ε (emissivity, expansion ratio, structural coefficient, strain, specific energy, elevation mask, gyro bias): one meaning per lesson in every lesson that uses it (`pairscan.py`).
- σ (stress, Stefan–Boltzmann constant, standard deviation, pole real part, $\sigma = \Gamma/m$ in `11-gnc/06-convex-landing`): one meaning per lesson; stress only in 05-structures.
- μ: GM throughout 10-orbits; mass ratio only in `10-orbits/15-three-body` (which writes GM as $GM$ and has an $E$/$C_J$ note); thrown mass in `01-mechanics/04-momentum-impulse`; Mach angle in `04-flight/04-supersonic-shocks`; $\mu_\alpha$, $\mu_c$ always subscripted in 08-attitude and 09-control.
- τ: `07-electronics/19-actuators-power` warns ("That $\tau$ is a time, not the torque"); torque only in `08-attitude/05-eulers-equations` and `08-attitude/07-attitude-actuators`; both delays (ignition delay, drop life) in `03-propulsion/11b-injection-ignition` are times; pulse width in `12-comms/02-signals-bandwidth`; delay τ beside lag $\tau_a$, defined together, in `09-control/12-tvc-control`; `09-control/09-digital-control` is N6.
- θ pitch, α angle of attack, δ gimbal (§9): consistent in 04-flight, 08-attitude, 09-control; `04-flight/05-rocket-stability` writes the angular acceleration $\ddot\theta$ because α is taken (said so). φ, β, i in `10-orbits/08-launch-windows` and β (sun-beta), ρ in `13-systems/02-space-power`: one meaning each.
- k: `01-mechanics/09-oscillations` spring constant vs wavenumber, warned; `09-control/08-lqr` scalar $k$ vs matrix $K$, distinct; conductivity only in `06-thermal/01-heat-transfer-modes`; `05-structures/04-buckling` is N12.
- R: mass ratio only in `03-propulsion/05-staging`; Earth radius only in `13-systems/02-space-power`; range in `12-comms/11-optical-comms` (w beam radius, P(k) Poisson only in s5, far from P power).
- h / L / H (angular momentum): `10-orbits/01-two-body-problem` defines $L$ and $h$ as different quantities; `08-attitude/07-attitude-actuators` $L$ total, $\mathbf h_w$ and $h$ wheel, $H$ "momentum $H$" to be dumped, each defined where introduced; altitude is $z$ in 10-orbits (§9).
- e / E: eccentricity vs Euler's number vs charge in `03-propulsion/14-electric-propulsion` (standard, no shared equation).
- i / j: $j$ imaginary in `02-math/02-complex-numbers` (and the widget `euler-phasor`); i, j, k quaternion units in `08-attitude/02-quaternions`.
- q: `08-attitude/03-angular-velocity-kinematics` warns ("Aircraft texts call them p, q and r, and I'll keep q for the quaternion").
- λ / ν: `02-math/14-optimization` warns ("I'm sorry about the letter"); `03-propulsion/05-staging` uses ν for the multiplier "because λ is already taken by the payload ratio"; `10-orbits/11-orbit-zoo` λ = Earth central angle only; ν = Poisson's ratio, true anomaly or optical frequency, one per lesson.
- Q, L, G, C, I, P, K, N, η: `02-math/04-eigenvalues` ("with $I_d$ the identity"); `09-control/01-feedback` K warned in the text (recap: N8); `12-comms/12-gnss` ("a count here, not the noise power"); `12-comms/14-satellite-networks` ("It's no relation to the nadir angle"); `12-comms/08-link-budget` problem `freq-choice` names "received carrier power C"; `12-comms/04-channel-capacity` renames S to P explicitly.
- Two meanings far apart (different sections, no shared equation, each defined where used): `06-thermal/02-thermal-circuits` V voltage (s1) / volume (s5); `05-structures/07-vibrations-modes` V shear (s1–2) / gas volume (s6); `09-control/03-stability-poles` L broom length (s0) / loop gain (s5); `07-electronics/11-transistors-mosfet` L channel length (s2) / inductance (s7); `07-electronics/17-sensors` f specific force (s1) / frequency (s8); `09-control/13-lab-tvc-hopper` p pole (s3) / probability (s5); `02-math/13-probability-noise` ρ correlation / air density inside problem `propagate-q`, which defines it ("The air density is ρ"); `03-propulsion/11-turbopumps-feed` reuses $a$ for the speed of sound in the liquid in s6 and says so ("the speed of sound in the liquid, which I'll call $a$ again").
- $m_p$ = propellant mass in all 24 lessons that use it (payload is $m_L$ in `03-propulsion/05-staging` and `14-capstone/06-capstone-design`, $P$ in `14-capstone/01-falcon9-case-study` and `14-capstone/02-starship-architecture`, each single within its lesson).
- $v_e$ = effective exhaust velocity everywhere; the true exit speed is $v_\text{exit}$ in `03-propulsion/01-thrust` and `03-propulsion/08-nozzle-performance`, kept apart deliberately and consistently (widget label: N11).
- Figures: labels agree with their lessons in all 307 lesson–figure pairs except `convex-landing-ring-cone.svg` (N5); e.g. `gimbal-torque.svg` "τ = F ℓ sin δ", `rotational-dynamics-rod-inertia.svg` "L, the length of the vehicle" (consistent with keeping $L$ for the length in N3), `digital-control-zoh-delay.svg` "T/2", `deep-space-network-doppler-ranging.svg` "d = cτ/2", `orbit-zoo-footprint.svg` ε, λ, η, `inertial-navigation-chain.svg` b, ε.
- Widgets: labels agree with their lessons except `vehicle-workbook` (N10) and `thrust-terms` (N11); e.g. `pole-placement-pendulum` $K_\theta$, $K_\omega = -2\sigma/\mu_c$ (σ, ω_d defined on its sliders), `tvc-loop-designer` "0.5/(τa+τ)", `gimbal-mount` $F\,l\sin\delta$, `feedback-loop-delay` $T_d/\tau$, `kalman-1d-tracker` Q, R, `cooling-wall-temperature` $h_g$, $h_c$, `momentum-exchange` $h_w + I\omega$, `power-system-sizer` β* (defined in its caption), `lagrange-points` μ = m/(M+m).
- Optional polish, not misleading (not counted as clashes): `11-gnc/04-powered-descent` derivation "The burn with mass depletion": "That's $\Delta v_{burn} = v + g\,t_b$ again, now with nothing about the mass approximated." just after naming the same speed $v_0$ → "That's $\Delta v_{burn} = v_0 + g\,t_b$ again (the $v$ of before is this $v_0$), now with nothing about the mass approximated."; `12-comms/10-laser-physics` problem `radio-vs-laser-gain` solution "The radio wavelength is $\lambda = c/f$" in a lesson that writes frequency ν → "$\lambda = c/\nu$"; `13-systems/03-orbital-data-centers` problem `orbit-mass` hint "The array and the radiator both handle the full electrical power, $1.1 P$." where the text calls the compute power $P_c$ → "$P_e = 1.1\,P_c$".

### Could not settle

- `notes:` frontmatter strings (author notes using "T/W", "μ_c = 6F/(mL)" etc.) were treated as not shown to learners and not compared.
- Helper files in `src/widgets/*/_*.ts(x)` (e.g. `_momentum-exchange-art.ts`, `_laser-terminal-geometry.ts`, `_anatomy-scene.ts`, `_nozzle-bench-art.ts`, `_ctrla-splane.tsx`, `_scope.tsx`) are not tied to a lesson by name; only the labels that reach a lesson through the widget that imports them were compared. Labels built at run time from data tables were checked only where the template string is in the widget file.
- Glossary YAML entries are not part of a lesson and were not checked for within-lesson notation.
- N5: whether to move the lesson to $F$ (§9) or keep the literature's $\mathbf T$ with a sentence of explanation is the author's call; both replacements are given.


---

<!-- slice: notation-across -->

## Slice: notation-across

(One quantity written with different symbols in different lessons, measured against AUTHORING §9's symbol table. Places are identified by file + exact quote; line numbers are hints only. Ranked by the brief's order: one symbol for two quantities without a word > a symbol that changes between lessons a reader goes straight between > glossary vs lesson > figure vs lesson > cosmetic glyphs. Names in parentheses are stable handles used in cross-references. The files were being edited while I worked: every quote below was re-checked against the working tree at about 21:10 on 19 Dec 2026, and two findings that were fixed meanwhile are listed after the open ones.)

### Disagreements (most serious first)

(none — this slice is notation only)

### Notation (most misleading first)

#### N1 (N-thrust). Thrust is $F$ four times and $\mathbf T$ 34 times inside convex-landing ("$F = \dot m\,v_e$, so a thrust of magnitude $\lVert\mathbf T\rVert$"), with bounds $\rho_1$, $\rho_2$ ($\rho$ is density everywhere else) and $z$ meaning both "up" and $\ln m$; the capstone workbook says "T/W" where its lesson says $F/W$
Status (re-checked 21:09): while I worked, landing-guidance gained a bridge — "Thrust bounds, $F_{min} \le \lVert\mathbf{F}\rVert \le F_{max}$ (the next lesson writes the thrust as $\mathbf{T}$ and these bounds as $\rho_1$ and $\rho_2$)." So the editor has chosen to keep the literature's $\mathbf T$, $\rho_{1,2}$ in convex-landing (Açıkmeşe & Ploen's notation; §9 says "Thrust | $F$ | not $T$"). The cross-lesson switch is now announced; what remains is inside convex-landing and in the capstone widget.
Right notation: within convex-landing, one symbol for thrust — $\mathbf T$ now that the bridge exists (or $\mathbf F$ throughout, per §9, and then drop the bridge clause; ≈60 edits across the lesson, glossary-gnc-2 and `convex-landing-ring-cone.svg`). Confidence: high that the lesson must not use both.
Places (convex-landing, still as before):
- `content/11-gnc/06-convex-landing.md` (≈L41): "thrust is mass flow times exhaust velocity, $F = \dot m\,v_e$, so a thrust of magnitude $\lVert\mathbf T\rVert$ newtons" — two symbols for one quantity in one sentence, and the lesson never says it is switching
- same (≈L114, prompt of landing-dv-gravity): "how much $\Delta v$ (the total $\int F/m\,dt$) does the engine deliver?"; (≈L121) "Along the vertical, $\dot v = F/m - g$."; (≈L123) "$$0 - (-v_0) = \int F/m\,dt - g\,t"
- same (≈L45): "with $\hat{\mathbf z}$ the unit vector pointing up" vs (≈L327) "the logarithm of the mass, $z = \ln m$" — one letter, two meanings in one lesson
- `src/widgets/capstone/vehicle-workbook.tsx`: `<Readout label="Liftoff T/W"` (≈L176), `label="Upper-stage T/W at ignition"` (≈L140), messages `Liftoff T/W ${…}` (4×) and `Stage-2 ignition T/W ${…}` (2×) (≈L38–43) — figure differs from its lesson, capstone-design ("liftoff $F/W$ of 1.3 or a little", "liftoff $F/W \geq 1.2$", 19 × $F/W$ in all; measure `label="Liftoff thrust-to-weight"`)
Replacements (keeping $\mathbf T$, the lighter path now):
- `06-convex-landing.md`: "thrust is mass flow times exhaust velocity, $F = \dot m\,v_e$, so a thrust of magnitude $\lVert\mathbf T\rVert$ newtons" → "thrust is mass flow times exhaust velocity, $F = \dot m\,v_e$. In this lesson the thrust vector is written $\mathbf T$, as in the papers this method comes from (so $F = \lVert\mathbf T\rVert$), and a thrust of magnitude $\lVert\mathbf T\rVert$ newtons"
- `06-convex-landing.md` problem landing-dv-gravity: "(the total $\int F/m\,dt$)" → "(the total $\int \lVert\mathbf T\rVert/m\,dt$)"; "$\dot v = F/m - g$" → "$\dot v = \lVert\mathbf T\rVert/m - g$"; "\int F/m\,dt - g\,t" → "\int \lVert\mathbf T\rVert/m\,dt - g\,t"
- `06-convex-landing.md` (optional, low): "with $\hat{\mathbf z}$ the unit vector pointing up" → "with $\hat{\mathbf e}_{up}$ the unit vector pointing up", and "\hat{\mathbf{z}}\cdot\mathbf{T}" / "\hat{\mathbf z}\cdot\mathbf T" → "\hat{\mathbf e}_{up}\cdot\mathbf T" (each use), so $z$ is only $\ln m$
- `vehicle-workbook.tsx`: "Liftoff T/W" → "Liftoff F/W" (readout and 4 messages); "Upper-stage T/W at ignition" → "Upper-stage F/W at ignition"; "Stage-2 ignition T/W" → "Stage-2 ignition F/W" (2 messages)
Notes: glossary-gnc-2 (lossless-convexification: "turns the thrust annulus ρ₁ ≤ ‖T‖ ≤ ρ₂ into a convex cone") and `convex-landing-ring-cone.svg` (ρ₁, ρ₂, "the magnitude of T equals Gamma") now agree with their lesson and need no change on this path. Author notes using T/W (newtons-laws, powered-descent, falcon9-case-study, starship-architecture, capstone-design) are not shown. No answers change.

#### N2 (N-eps). $\varepsilon$ is the structural coefficient in staging and the nozzle expansion ratio two lessons later, with no word about the reuse (and engine-cooling uses it for area ratio and emissivity)
Right notation: keep both (each is the standard letter in its own literature: $\varepsilon = m_s/(m_s+m_p)$ in staging texts, $\varepsilon = A_e/A_t$ in nozzle texts) but say so where the second one arrives, and give §9 a row. Renaming either would touch ~90 places in staging or ~70 in the nozzle lessons and figures; not worth it. Confidence: high that a note is needed; the choice of fix is editorial.
Symbol census:
- $\varepsilon$ = structural coefficient: `03-propulsion/05-staging.md` (87 uses), `14-capstone/06-capstone-design.md`, `glossary-prop-1.yaml` (structural-coefficient, `aka: ["ε", structural ratio]`), `src/widgets/propulsion/staging-payload.tsx` (slider `label={<>Structural coefficient <M>{"\\varepsilon"}</M></>}`), `src/widgets/capstone/vehicle-workbook.tsx` (readout `Structural coeff. <M>{"\\varepsilon_1 / \\varepsilon_2"}</M>`).
- $\varepsilon$ = expansion (area) ratio: `07-nozzle-flow.md`, `08-nozzle-performance.md`, `16-design-an-engine.md`, `12-engine-cooling.md` (problem flux-area-scaling), `glossary-prop-1.yaml` (expansion-ratio, `aka: ["ε", …]`), `glossary-prop-3.yaml`, widgets `engine-workbook`, `expansion-altitude`, `nozzle-bench`, `nozzle-profile`, and the SVGs `nozzle-performance-bells.svg`, `design-an-engine-chain.svg`.
- Also $\varepsilon$ elsewhere (fine, different parts, each defined in place): emissivity (Thermal; reentry; engine-cooling), strain (Structures; sensors), specific orbital energy (gravitation; Orbits), permittivity (capacitors-rc), gyro bias (inertial-navigation), elevation angle (orbit-zoo; satellite-networks), a small quantity (approximations). Glyph is consistently `\varepsilon` for physical quantities and `\epsilon` only for throw-away small numbers (vectors-kinematics, second-order-odes, serial-buses, flight-computers, quaternions, eulers-equations, systems-engineering) — consistent enough; approximations uses `\varepsilon` for "a small quantity" too (cosmetic).
Places:
- `content/03-propulsion/05-staging.md` (≈L46): "$$\varepsilon = \frac{m_s}{m_s + m_p}$$" — first meaning
- `content/03-propulsion/07-nozzle-flow.md` (≈L349): "The [[area-ratio]] at the exit, $\varepsilon = A_e/A_t$, usually called the expansion ratio, is the main design choice for a nozzle." — second meaning, unannounced (nozzle-flow is two lessons after staging; capstone-design, whose prereq design-an-engine uses $\varepsilon = A_e/A_t$ throughout, switches back to the structural coefficient)
- `content/03-propulsion/08-nozzle-performance.md` (≈L198): "That ratio is called the [[expansion-ratio]] and written $\varepsilon$." — OK once nozzle-flow carries the note
- `content/03-propulsion/12-engine-cooling.md` (≈L115–119): "answerTex: \varepsilon^{-0.9}" and "= \varepsilon^{-0.9}$$" (area ratio) and (≈L347) "with $\varepsilon$ the emissivity of the surface" — one lesson, two meanings; the second is named, so low
Replacements:
- `07-nozzle-flow.md`: "is the main design choice for a nozzle." (first sentence containing "$\varepsilon = A_e/A_t$, usually called the expansion ratio") → "is the main design choice for a nozzle. (This $\varepsilon$ has nothing to do with the structural coefficient of [staging](lesson:staging); both uses of the letter are standard, and they never meet in one formula.)"
- `14-capstone/06-capstone-design.md` (≈L125, optional): "a stage with [[structural-coefficient]] $\varepsilon = m_s/(m_s + m_p)$" → "a stage with [[structural-coefficient]] $\varepsilon = m_s/(m_s + m_p)$ (staging's $\varepsilon$, not the nozzle's)"
- `12-engine-cooling.md` (optional): in problem flux-area-scaling, "answerTex: \varepsilon^{-0.9}" → "answerTex: (A/A_t)^{-0.9}" and "= \left(\frac{A}{A_t}\right)^{-0.9} = \varepsilon^{-0.9}$$" → "= \left(\frac{A}{A_t}\right)^{-0.9}$$" (the cross-section is not the exit, so it isn't the expansion ratio anyway; the variable `eps` can stay)
- `AUTHORING.md` §9 (suggested row): "| Structural coefficient; nozzle expansion ratio | $\varepsilon$; $\varepsilon$ | two standard uses of one letter, in different lessons; emissivity, strain and specific orbital energy are also $\varepsilon$ in their own parts |"
Notes: the glossary already carries the note the lessons lack — `glossary-prop-1.yaml` expansion-ratio, long: "(It is not to be confused with the structural coefficient, which also uses the symbol $\varepsilon$.)" — so the nozzle-flow sentence above just brings the lesson level with its glossary entry; nozzle-flow, nozzle-performance and design-an-engine never mention the structural coefficient. The glossary has four entries aliased "ε" (structural-coefficient, expansion-ratio, emissivity in glossary-thermal, specific-orbital-energy in glossary-orbits-1); the Glossary page filter on "ε" returns all four — acceptable, mention only.

#### N3 (N-azimuth). The launch-azimuth relation is "$\cos i = \cos\phi\,\sin A_z$" in reference-frames and "$\cos i = \cos\varphi\,\sin\beta$" in oberth-plane-changes, launch-windows and the glossary; launch-windows (whose prereqs are oberth-plane-changes and reference-frames) derives it again with new letters and never mentions reference-frames
Right notation: either letter, but the reader must be told they are the same. Keep $A_z$ in reference-frames (in the Flight part $\beta$ is already the ballistic coefficient — aero-forces, reentry — and the shock angle — supersonic-shocks); keep $\beta$ in the Orbits part (glossary-orbits-2 launch-azimuth, figure `launch-windows-azimuth-triangle.svg` label "β"). Confidence: high that a bridge sentence is needed.
What the reader compares:
| | reference-frames (Flight, ≈L341–367) | launch-windows (Orbits, ≈L34–58) |
|---|---|---|
| azimuth | "its *azimuth* $A_z$, the compass bearing of its velocity, measured clockwise from north" | "The [[launch-azimuth]] $\beta$ is the compass heading of the rocket's velocity … measured clockwise from north" |
| latitude | $\phi$ | $\varphi$ (see N-lat) |
| velocity direction | "$$\hat{\mathbf v} = \sin A_z\,\hat{\mathbf e} + \cos A_z\,\hat{\mathbf n}$$" | "$\hat{\mathbf v} = \sin\beta\,\hat{\mathbf e} + \cos\beta\,\hat{\mathbf n}$" |
| position unit vector | "$\hat{\mathbf u}$" | "$\hat{\mathbf r}$" |
| orbit normal | "$\hat{\mathbf h} = \hat{\mathbf u}\times\hat{\mathbf v}$", "$h_z = \sin A_z\cos\phi$" | "$\hat{\mathbf r}\times\hat{\mathbf v}$" |
| result | "$$\cos i = \cos\phi\,\sin A_z$$" | "$$\cos i = \sin\beta\,\cos\varphi$$" |
Places: `content/04-flight/09-reference-frames.md` (15 uses of $A_z$, ≈L341–446, incl. the key point "With the ENU axes, $\cos i = \cos\phi\sin A_z$"); `content/10-orbits/07-oberth-plane-changes.md` (≈L355) "the [[launch-azimuth]] $\beta$, with $\cos i = \cos\varphi\,\sin\beta$"; `content/10-orbits/08-launch-windows.md` (≈L34 onward, 39 uses of $\beta$; the :::think block re-derives the relation); `content/10-orbits/glossary-orbits-2.yaml` (launch-azimuth) "$$\cos i = \cos\varphi\,\sin\beta$$".
Replacement (one sentence): `08-launch-windows.md`: "Start with direction. The [[launch-azimuth]] $\beta$ is the compass heading of the rocket's velocity at the moment it reaches orbit, measured clockwise from north, so 90° is due east and 180° is due south." → same sentence + " (It's the $A_z$ of [reference frames](lesson:reference-frames), where we already found $\cos i = \cos\phi\sin A_z$ with ENU vectors; here it gets a Greek letter, and the result a second, more pictorial derivation.)" — adjust the wording if N-lat makes both latitudes $\phi$. Optional: in the :::think, "the vehicle at $\hat{\mathbf r} = (\cos\varphi, 0, \sin\varphi)$" could keep $\hat{\mathbf r}$ (the Orbits part's radial unit vector) — no change needed once the bridge sentence exists.

#### N4 (N-speedV). Speed is $v$ throughout the course (14 files write $q = \tfrac12\rho v^2$) but $V$ in rocket-6dof, glossary-attitude and entry-guidance, each next to a prereq that wrote the same formula with $v$
Right notation: $v$ (the bold $\mathbf v$ of §9 has magnitude $v$; aero-forces, max-q, reentry, booster-recovery, glossary-flight, glossary-flight-2, glossary-gnc-2 all use $v$). Confidence: high.
Places:
- `content/08-attitude/06-rocket-6dof.md` (≈L124 table): "| $q = \tfrac12\rho V^2$ | the [[dynamic-pressure]] |"; (≈L190) "$\alpha_w \approx w/V$ is the extra angle a crosswind $w$ adds"; (≈L213 hint) "where $q = \tfrac12\rho V^2$ and $S$"; (≈L216, L337, L345 solutions/prompt) "$q = \tfrac12\times1.225\times{{V}}^2 = {{q:4}}\,\text{Pa}$", "$\alpha_w \approx w/V$", "climb speed alone, $q = \tfrac12\rho V^2$" — vs `04-flight/03-max-q.md` (≈L238) "and $\alpha \approx w/v$ radians." for the same wind triangle; the same lesson writes the velocity "$\mathbf v$" (≈L41)
- `content/08-attitude/glossary-attitude.yaml` (normal-force-slope, ≈L352): "$$N_\alpha = q\,S\,C_{N\alpha}, \qquad q = \tfrac12\rho V^2$$" — vs glossary-flight's "$q = \tfrac12\rho v^2$"
- `content/11-gnc/09-entry-guidance.md` (≈30 uses, from ≈L50 "at speed $V$ and a distance $r$ from Earth's center" to ≈L258 "the dynamic pressure is $q = \tfrac12\rho V^2$"; incl. "$$\dot q = k\sqrt{\frac{\rho}{r_n}}\,V^3, \qquad D = \frac{\rho V^2}{2\beta}$$", "$D_{ref}(V)$", "$dV/dt = -D$", "$s = \int V\,dt$") — vs its prereq `04-flight/08-reentry.md`, which writes the same heating law "$\dot q = k\sqrt{\rho/r_n}\,v^3$" (and "$$\dot q = k\sqrt{\frac{\rho}{r_n}}\;v^3$$") and deceleration "v^2/(2\beta)"; and `content/11-gnc/figures/entry-guidance-bank.svg` (label "V"; alt "V squared over r equal to 5.6")
Replacements: TeX `V` (speed only) → `v` in those three files and the SVG label/alt, e.g. "$q = \tfrac12\rho V^2$" → "$q = \tfrac12\rho v^2$", "$\alpha_w \approx w/V$" → "$\alpha_w \approx w/v$", "at speed $V$ and" → "at speed $v$ and", "$$\dot q = k\sqrt{\frac{\rho}{r_n}}\,V^3, \qquad D = \frac{\rho V^2}{2\beta}$$" → "$$\dot q = k\sqrt{\frac{\rho}{r_n}}\,v^3, \qquad D = \frac{\rho v^2}{2\beta}$$", "$D_{ref}(V)$" → "$D_{ref}(v)$", "$dV/dt = -D$" → "$dv/dt = -D$"; template variables `{{V}}` stay (only their TeX surroundings change; "\times{{V}}^2" is fine as is). No other $v$/$\mathbf v$ in entry-guidance; rocket-6dof's "$\mathbf v$" is the same quantity, so no clash.

#### N5 (N-heatflux). Heat flux (W/m²) is $\dot q$ in the Flight and GNC lessons and $q$ in the Thermal part and engine-cooling; thermal-protection, whose prereq is reentry, writes reentry's own radiative-equilibrium equation with the other symbol
Right notation: both are defensible — $\dot q$ where $q$ is already the dynamic pressure (reentry ≈18 uses, entry-guidance, booster-recovery, starship-flight, glossary-flight-2), $q$ in the Thermal part where $\dot Q$ is the heat rate in watts (heat-transfer-modes: "$q = \dot Q/A$ is the [[heat-flux]]"; thermal-circuits, radiators, cryogenics, thermal-protection, glossary-thermal; also engine-cooling and glossary-prop-2). Recommend keeping both and saying so at the hand-over. Confidence: high that the hand-over needs a word.
Places:
- `content/04-flight/08-reentry.md` (≈L360, hint): "The surface warms up until it radiates as much as it receives, $\dot q = \varepsilon\sigma T^4$" — reentry's form
- `content/06-thermal/06-thermal-protection.md` (≈L38): "Take one square meter of surface with a heat flux $q$ arriving on it, in watts per square meter." then (≈L40) "$$q = \varepsilon\,\sigma\,T_w^4 \qquad\Longrightarrow\qquad T_w = \left(\frac{q}{\varepsilon\,\sigma}\right)^{1/4}$$" — same equation, other symbol, and (≈L53) "The capsule example in the reentry lesson took $310\,\text{kW/m}^2$" sends the reader straight back to compare
Replacement: `06-thermal-protection.md`: "Take one square meter of surface with a heat flux $q$ arriving on it, in watts per square meter." → "Take one square meter of surface with a heat flux $q$ arriving on it, in watts per square meter. (The reentry lesson wrote it $\dot q$, because there $q$ was the dynamic pressure; in this part $q$ is always a flux.)"

#### N6 (N-footprint). The footprint triangle changes four labels between orbit-zoo and satellite-networks, which says "We met this triangle in [the orbit zoo](lesson:orbit-zoo), and I'll go through it again"
Right notation: either is fine; the second lesson should say which labels changed. Confidence: high that the reader compares the two (satellite-networks has orbit-zoo as a prereq and points back to it).
| quantity | orbit-zoo (Orbits) | satellite-networks (Comms) |
|---|---|---|
| point on the ground at the edge | U ("a user at U on the surface") | T ("a terminal $T$ at the very edge of the footprint") |
| Earth's radius | $R$ ("OU $= R$") | $R_E$ ("$OT = R_E$") |
| altitude | $z$ ("a distance $R + z$ from the center") | $h$ ("$OS = R_E + h$") |
| central (footprint half-) angle | $\lambda$ ("the angle at the center $\lambda$") | $\lambda_c$ ("Call it $\lambda_c$.") |
| elevation, nadir angle | $\varepsilon$, $\eta$ | $\varepsilon$, $\eta$ (same) |
$h$ for altitude is §9-correct outside Orbits; $\lambda_c$ keeps the angle apart from the wavelength $\lambda$ the comms lesson also uses ("$\lambda = c/f = (3\times10^8\,\text{m/s})/(12\times10^9\,\text{Hz}) = 2.5\,\text{cm}$"); $R_E$ is the Comms part's habit (satellite-networks, gnss, glossary-comms-3, widgets `_network-model-truth.ts`, `latency-by-route.tsx`) where §9 writes plain $R$ ($R_\oplus$ in delta-v-budgets and three-body). So every change has a reason, but none is told.
Places: `content/10-orbits/11-orbit-zoo.md` (≈L110–131, quotes above) and its figure `orbit-zoo-footprint.svg` (O, S, U, "R plus z"); `content/12-comms/14-satellite-networks.md` (≈L134–146) and `satellite-networks-footprint.svg` (O, T, S, $\lambda_c$).
Replacement (one sentence; supersedes the optional satellite-networks line in N-alt): `14-satellite-networks.md`: "We met this triangle in [the orbit zoo](lesson:orbit-zoo), and I'll go through it again, because the numbers it gives run through the rest of the lesson." → "We met this triangle in [the orbit zoo](lesson:orbit-zoo), and I'll go through it again, because the numbers it gives run through the rest of the lesson. The labels change a little: the user U is now a terminal $T$, the altitude $z$ is $h$ again (as everywhere outside the Orbits part), and the angle at the center, $\lambda$ there, gets a subscript, $\lambda_c$, so that it can't be confused with a wavelength." Low–medium.

#### N7 (N-alt). Altitude written $z$ in problem hints of two non-Orbits lessons whose text uses $h$ (§9: $h$ outside Orbits)
Right notation: $h$ (§9: "in the Orbits part altitude is $z$ because $h$ is specific angular momentum"; outside Orbits it is $h$). The YAML variable `z` leaked into learner-visible TeX. Confidence: high.
Places:
- `content/04-flight/06-ascent-trajectories.md` (≈L33): "its distance from the center of the Earth, $r = R + h$" and (≈L80) "$$\dot h = v\sin\gamma" — the lesson's own symbol
- `content/04-flight/06-ascent-trajectories.md` (≈L105, problem effective-gravity): "hint: Work out $r = R + z$ first" — WRONG ($z$ never defined in this lesson)
- `content/04-flight/06-ascent-trajectories.md` (≈L148, next problem): "with $r = R + z$ and $g = \mu/r^2$." — WRONG
- `content/03-propulsion/04-delta-v-budgets.md` (≈L362, problem leo-budget): "with $r = R_\oplus + z$ in meters." — WRONG ($z$ undefined; the prompt gives "at an altitude of ${{z}}\,\text{km}$", with no symbol)
- Orbits part: consistent $z$ (conic-orbits ≈L221 states the rule: "In this part of the course altitude is written $z$"); Mechanics/Math/Flight: consistent $h$ (gravitation, approximations, atmosphere, reference-frames, lab-ascent-sim). Comms: satellite-networks uses $h$ ("$OS = R_E + h$") for the same footprint triangle that orbit-zoo writes with $z$ — correct by §9, but a reader goes orbit-zoo → satellite-networks (prereq); optional pointer below.
Replacements:
- `04-flight/06-ascent-trajectories.md`: "hint: Work out $r = R + z$ first" → "hint: Work out $r = R + h$ first"
- `04-flight/06-ascent-trajectories.md`: "with $r = R + z$ and $g = \mu/r^2$." → "with $r = R + h$ and $g = \mu/r^2$."
- `03-propulsion/04-delta-v-budgets.md`: "with $r = R_\oplus + z$ in meters." → "with $r = R_\oplus + h$ in meters, $h$ the altitude."
- `12-comms/14-satellite-networks.md` (optional, low): "$OS = R_E + h$. And we know one angle." → "$OS = R_E + h$, with $h$ the altitude (the orbit zoo's $z$). And we know one angle."
Notes: YAML `params: z:` and `derived: r: R_earth + z * 1000` need not change (not shown). Answers unchanged.

#### N8 (N-ins). inertial-navigation writes the strapdown equations with $\mathbf C(\mathbf q)$, bold $\mathbf q$ and a bare $\boldsymbol\omega$, where its prereq angular-velocity-kinematics wrote $R$, plain $q$ and $[\,0,\ \boldsymbol\omega_b\,]$
Right notation: the attitude part's (rotations-3d, quaternions, angular-velocity-kinematics, rocket-6dof, glossary-attitude, and reference-frames all write the rotation matrix $R$; quaternions are plain $q$; "$$\dot q = \tfrac12\,q\otimes[\,0,\ \boldsymbol\omega_b\,]$$"). Confidence: medium. A reason for $\mathbf C$: inertial-navigation uses $R$ for the Earth's radius in its Schuler section ("$\delta\ddot x = -\frac{g}{R}\,\delta x$"), so keep $\mathbf C$ but say so.
Places:
- `content/11-gnc/02-inertial-navigation.md` (≈L92–93): "\dot{\mathbf{q}} &= \tfrac12\,\mathbf{q}\otimes\boldsymbol\omega && \text{attitude, from the gyros} \\" and "\dot{\mathbf{v}} &= \mathbf{C}(\mathbf{q})\,\mathbf{f}_b + \mathbf{g}(\mathbf{r})"; (≈L98) "Here $\mathbf{C}(\mathbf{q})$ is the rotation matrix built from the attitude quaternion $\mathbf{q}$"
- `content/11-gnc/glossary-gnc-1.yaml` (inertial-navigation-system): "$$\dot{\mathbf{C}} = \mathbf{C}\,[\boldsymbol\omega\times], \qquad \dot{\mathbf{v}} = \mathbf{C}\,\mathbf{f}_b + \mathbf{g}(\mathbf{r})" — vs glossary-attitude's "$\dot R = R\,[\boldsymbol\omega_b\times]$"
Replacements:
- `02-inertial-navigation.md`: "\dot{\mathbf{q}} &= \tfrac12\,\mathbf{q}\otimes\boldsymbol\omega &&" → "\dot q &= \tfrac12\,q\otimes[\,0,\ \boldsymbol\omega_b\,] &&"; "\mathbf{C}(\mathbf{q})\,\mathbf{f}_b" → "\mathbf{C}(q)\,\mathbf{f}_b"
- same: "Here $\mathbf{C}(\mathbf{q})$ is the rotation matrix built from the attitude quaternion $\mathbf{q}$, the one that takes a vector from body axes into the inertial frame," → "Here $\mathbf{C}(q)$ is the rotation matrix built from the attitude quaternion $q$, the one that takes a vector from body axes into the inertial frame (the $R$ of [the attitude lessons](lesson:rotations-3d); $R$ is the Earth's radius in this lesson),"
- `glossary-gnc-1.yaml`: "\dot{\mathbf{C}} = \mathbf{C}\,[\boldsymbol\omega\times]" → "\dot{\mathbf{C}} = \mathbf{C}\,[\boldsymbol\omega_b\times]" (optional)

#### N9 (N-meas). The measurement is $y$ in state-feedback's observer ("$y - H\hat{\mathbf{x}}$" is the gap) and $z$ in estimation-filters, kalman-filter and inertial-navigation, where $y$ becomes that gap (the innovation)
Right notation: $z$ for the measurement, $y$ for the innovation (kalman-filter, inertial-navigation, estimation-filters, glossary-ctrl-2 "$\mathbf{z} = H\mathbf{x} + \mathbf{n}$"). Confidence: medium. A reader who meets the observer first (state-feedback is lesson 07 of Control, kalman-filter lesson 11) learns that $y$ is what the sensors read and then reads "$y = z - H\hat{\mathbf{x}}^-$".
Places:
- `content/09-control/07-state-feedback.md` (≈L309): "Write the measurements as $y = H\mathbf{x}$ (the letter $C$ is taken by the controller)." and (≈L317) "$$\dot{\hat{\mathbf{x}}} = A\hat{\mathbf{x}} + Bu + \mathbf{l}\,(y - H\hat{\mathbf{x}})$$", (≈L319, L321) "$y - H\hat{\mathbf{x}}$ is the gap between what the sensors read" — deviates
- `content/09-control/glossary-ctrl-1.yaml` (observability): "Test, with measurements $y = H\mathbf{x}$" — deviates (vs glossary-ctrl-2's measurement-model entry "$\mathbf{z} = H\mathbf{x} + \mathbf{n}$")
- `content/09-control/11-kalman-filter.md` (≈L59) "$$z_k = H\mathbf{x}_k + n_k" and (≈L165) "The surprise is the [[innovation]], the reading minus what we expected it to read, $y = z - H\hat{\mathbf{x}}^-$." — the majority
Replacements: `07-state-feedback.md`: "Write the measurements as $y = H\mathbf{x}$" → "Write the measurements as $z = H\mathbf{x}$"; in the observer display and the next two paragraphs "(y - H\hat{\mathbf{x}})" → "(z - H\hat{\mathbf{x}})" and "$y - H\hat{\mathbf{x}}$ is the gap" → "$z - H\hat{\mathbf{x}}$ is the gap", "$y - H\hat{\mathbf{x}} = H(\mathbf{x} - \hat{\mathbf{x}})$" → "$z - H\hat{\mathbf{x}} = H(\mathbf{x} - \hat{\mathbf{x}})$" and (≈L309) "if the history of $y$, together with the" → "if the history of $z$, together with the"; `glossary-ctrl-1.yaml`: "with measurements $y = H\mathbf{x}$" → "with measurements $z = H\mathbf{x}$". Low–medium.

#### N10 (N-CD). Drag coefficient written $C_d$ in nonlinear-linearization and lab-tvc-hopper; everywhere else it is $C_D$, and $C_d$ is the discharge coefficient (fluids, turbopumps-feed, injection-ignition, throttling-gimbaling)
Right notation: $C_D$ (aero-forces 42 uses, glossary-flight drag-coefficient `aka: ["C_D", Cd]`, reentry, supersonic-shocks, perturbations, capstone lessons, widgets). Confidence: high.
Places:
- `content/02-math/12-nonlinear-linearization.md` (≈L87): "Its drag is $\tfrac12\rho C_d A v^2$." ; (≈L89) "answerTex: \sqrt{\dfrac{2mg}{\rho C_d A}}"; (≈L91) "$m\dot v = mg - \tfrac12\rho C_d A v^2$", "$k = \rho C_d A/2m$"; (≈L93) "$$v^* = \sqrt{g/k} = \sqrt{\frac{2mg}{\rho C_d A}}$$" — WRONG (the learner has just met $C_d$ as the discharge coefficient in fluids: "a *discharge coefficient* $C_d \approx 0.6$–$0.8$")
- `content/09-control/13-lab-tvc-hopper.md` (≈L213): "$$F_w = \tfrac12\rho C_d A\,(w - \dot x)\lvert w - \dot x\rvert$$"; (≈L215) "with $C_d \approx 0.8$ a 10 m/s wind"; (≈L260) "$C_d = 0.8$, $\rho = 1.225\,\text{kg/m}^3$" — WRONG (and the hopper's own throttling-gimbaling ancestry uses $C_d$ for the injector)
Replacements: `C_d` → `C_D` in those eight TeX places (e.g. "Its drag is $\tfrac12\rho C_d A v^2$." → "Its drag is $\tfrac12\rho C_D A v^2$."; "answerTex: \sqrt{\dfrac{2mg}{\rho C_d A}}" → "answerTex: \sqrt{\dfrac{2mg}{\rho C_D A}}"; "$$F_w = \tfrac12\rho C_d A\," → "$$F_w = \tfrac12\rho C_D A\,"). Keep the input variable `Cd` (the learner types it; the glossary aliases "Cd"). Code comments in `src/widgets/labs/_hopper-sim.ts` ("C_d ≈ 0.8") are not shown.

#### N11 (N-energy). Specific orbital energy is $\varepsilon$ everywhere it is defined (gravitation, the Orbits part, glossary, widgets) but $E$ in the integrator lab, unflagged
Right notation: $\varepsilon$ (gravitation ≈L542 "$\varepsilon = v^2/2 - \mu/r = 0$"; two-body-problem, vis-viva, oberth-plane-changes, lab-orbit-sandbox "the [[specific-orbital-energy|specific energy]] $\varepsilon = v^2/2 - \mu/r$", glossary-orbits-1 specific-orbital-energy; widgets gravity-well-energy "ε = 0: free of the Earth", orbit-sandbox `<Readout label={<>Energy <M>{"\\varepsilon"}</M></>}`). Confidence: high.
Places:
- `content/02-math/09b-lab-code-integrators.md` (≈L449): "$$E = \frac{v^2}{2} - \frac{\mu}{r}$$" — WRONG (no flag; the lab sits after gravitation, which wrote $\varepsilon$; the file has no other $\varepsilon$)
- same file (≈L460): "(its semi-major axis, $a = -\mu/2E$)" — WRONG
- `content/03-propulsion/14-electric-propulsion.md` (≈L313): "The energy per kilogram of anything in orbit is $E = v^2/2 - \mu/r$, kinetic plus potential, as in the [gravitation lesson](lesson:gravitation), where it was written $\varepsilon$." — flagged switch; fine as is (then "$$E = \frac{v^2}{2} - v^2 = -\tfrac12 v^2 = -\frac{\mu}{2r}$$", "$dE/dt = a\,v$", "$$dE = -v\,dv$$", "$dE = a\,v\,dt$")
Replacements:
- `09b-lab-code-integrators.md`: "$$E = \frac{v^2}{2} - \frac{\mu}{r}$$" → "$$\varepsilon = \frac{v^2}{2} - \frac{\mu}{r}$$"; "$a = -\mu/2E$" → "$a = -\mu/2\varepsilon$" (the Python names `energy(s)` stay)
- `14-electric-propulsion.md` (optional): drop the switch — "$E = v^2/2 - \mu/r$, kinetic plus potential, as in the [gravitation lesson](lesson:gravitation), where it was written $\varepsilon$." → "$\varepsilon = v^2/2 - \mu/r$, kinetic plus potential, as in the [gravitation lesson](lesson:gravitation)." and the five later $E$/$dE$ → $\varepsilon$/$d\varepsilon$. Low: the existing sentence already tells the reader.
Notes (low): inside the Orbits part $\varepsilon$ is also the minimum elevation angle in orbit-zoo ("a minimum [[elevation-angle]] $\varepsilon$", ≈31 uses), two lessons after perturbations used "\dot\varepsilon = -\rho v^3/(2\beta" for the energy decay; orbit-zoo defines it in place and never uses energy, so leave it.

#### N12 (N-kB). Boltzmann's constant is $k_B$ in Mechanics, Flight, Thermal, Electronics and information-entropy, plain $k$ from channel-capacity on, in the lessons where $k$ is also bits per symbol (modulation) and message bits (error-correction)
Right notation: $k_B$ (the course's majority: thermo-gases, thermo-processes, atmosphere, heat-transfer-modes, radiation-space, diodes, glossary-e3, glossary-mech-2, glossary-flight, information-entropy). Confidence: medium (plain $k$ in $kTB$ is the link-engineering habit, and each lesson defines it).
Reading order: information-entropy ("$S = -k_B \sum p_i \ln p_i$") is the prereq of channel-capacity ("where $k = 1.380649\times10^{-23}\,\text{J/K}$ is Boltzmann's constant"); modulation ("$k = \log_2 M$") and error-correction ("$r = \frac{k}{n}$") come between channel-capacity and link-budget ("$$N_0 = k\,T_{\text{sys}}$$"); laser-physics writes "\frac{1}{e^{h\nu/kT}-1}".
Places (all plain $k$ for Boltzmann; re-checked 21:05, after link-budget's switch to $T_{\text{sys}}$): `12-comms/04-channel-capacity.md` ("$$N = k\,T\,B$$", "$hf/k$ comes to only 0.4", "$10\log_{10}k = -228.6\,\text{dBW/K/Hz}$", "$$N_0 = kT$$", the problem solution "$$N = kTB = (1.38\times10^{-23})"), `08-link-budget.md` ("$$N_0 = k\,T_{\text{sys}}$$", "where $k$ is Boltzmann's constant and $T_{\text{sys}}$", "where $k = 1.38\times10^{-23}\,\text{J/K}$", "dividing by $N_0 = kT_{\text{sys}}$ put the $k$ underneath"), `09-deep-space-network.md` ("The noise density $N_0 = kT_{\text{sys}}$", "the $T_{\text{sys}}$ in $N_0 = kT_{\text{sys}}$"), `10-laser-physics.md` ("\frac{1}{e^{h\nu/kT}-1}", "$kT = 0.026\,\text{eV}$"), `12-gnss.md` ("is $N = kTB$", "$N_0 = kT$", "10\log_{10}(kT) = -228.6 + 24.6"), `glossary-comms-1.yaml` (thermal-noise: "with power $N = kTB$ in a bandwidth $B$")
Replacements: in those places `k` (Boltzmann only) → `k_B`, e.g. "$$N_0 = k\,T_{\text{sys}}$$" → "$$N_0 = k_B\,T_{\text{sys}}$$", "where $k$ is Boltzmann's constant and" → "where $k_B$ is Boltzmann's constant and", "$$N = k\,T\,B$$" → "$$N = k_B\,T\,B$$", "$10\log_{10}k = -228.6" → "$10\log_{10}k_B = -228.6", "e^{h\nu/kT}" → "e^{h\nu/k_BT}", "$N = kTB$" → "$N = k_BTB$". Leave the glossary alias "kTB" (it is a name).
Notes: now that the Comms part writes $N_0 = kT_{\text{sys}}$ consistently, this is the last notational wrinkle in the noise formulas; if the editor prefers $kTB$ as the link-budget idiom, add one clause in channel-capacity after "where $k = 1.380649\times10^{-23}\,\text{J/K}$ is Boltzmann's constant": "(the $k_B$ of the earlier parts; link engineers drop the subscript)".

#### N13 (N-nu). Frequency is $f$ in the radio lessons and $\nu$ in laser-physics, optical-comms and glossary-comms-3, with no word at the switch
Right notation: §9 "| Laplace variable, frequency | $s$, $\omega$ (rad/s), $f$ (Hz) |". The optics lessons follow physics habit ($h\nu$). Confidence: medium (each is clear on its own; a reader who compares em-waves' "$E = hf$" with laser-physics' "$E_2 - E_1 = h\nu$" sees two letters for one thing, and $\nu$ is also true anomaly and Poisson's ratio elsewhere).
Places: `12-comms/01-em-waves.md` (≈L42): "each carrying $E = hf$" — §9; `04-channel-capacity.md` (≈L51): "the energy of one photon, $hf$" — §9; `10-laser-physics.md` (≈L34): "separated by $E_2 - E_1 = h\nu$." — deviates (prereq em-waves); `11-optical-comms.md` (≈L93): "each photon carries $h\nu = hc/\lambda = 1.28\times10^{"; `glossary-comms-3.yaml` ("$A_{21}/B_{21} = 8\pi h\nu^3/c^3$", "$\ell_c \approx c/\Delta\nu$").
Replacement (lightest): `10-laser-physics.md`: "separated by $E_2 - E_1 = h\nu$." → "separated by $E_2 - E_1 = h\nu$, with $\nu$ the frequency (the $f$ of the radio lessons; optics writes $\nu$)." Switching every $\nu$ to $f$ in the optics lessons is the alternative.

#### N14 (N-lat). Latitude is $\phi$ in seven places, $\varphi$ in four, $L$ in inertial-navigation; launch-windows' three prereqs use both glyphs for the same "$i \ge$ latitude" fact
Right notation: $\phi$ (majority). Confidence: medium (glyph variants of one letter are low on their own; here they appear in lessons a reader goes straight between, stating the same fact, and inertial-navigation uses a different letter).
Symbol census:
- $\phi$: `01-mechanics/02-vectors-kinematics.md` (≈L275 "At latitude $\phi$ the ground goes round a smaller circle"), `03-propulsion/04-delta-v-budgets.md` (≈L287 "A site at latitude $\phi$ goes round a smaller circle"), `04-flight/09-reference-frames.md` (≈L71 "the latitude $\phi$, which is the angle north of the equator"), `10-orbits/01-two-body-problem.md` (≈L193 "a site at latitude $\phi$ reach an orbit with an inclination smaller than"), `10-orbits/04-orbital-elements.md`, `10-orbits/10-perturbations.md` (≈L128 "where $\phi$ is the latitude"), `glossary-orbits-1.yaml` (≈L79 "launched from latitude $\phi$ reaches an [[inclination]] of at least $\phi$")
- $\varphi$: `01-mechanics/06-circular-motion.md` (≈L57 "a site at latitude $\varphi$ moves east at $\Omega R\cos\varphi$"; 31 uses), `10-orbits/07-oberth-plane-changes.md` (≈L351 "If it's to pass over a site at latitude $\varphi$, then $i$ can't be less than $\varphi$."), `10-orbits/08-launch-windows.md` (≈L36 "a launch due east from latitude $\varphi$ gives an [[inclination]] $i = \varphi$"; 47 uses), `glossary-orbits-2.yaml` (≈L148 "From latitude $\varphi$, reaching inclination $i$ needs")
- $L$: `11-gnc/02-inertial-navigation.md` (≈L389 "At latitude $L$ the part of that rotation lying in the horizontal plane is $\Omega_E\cos L$"; also "$\psi \approx \frac{\varepsilon}{\Omega_E\cos L}$"), `glossary-gnc-1.yaml` (initial alignment: "$\varepsilon/(\Omega_E\cos L)$ for gyro bias $\varepsilon$, Earth rate $\Omega_E = 15.04\,°/\text{h}$ and latitude $L$")
Reading order: vectors-kinematics ($\phi$) → newtons-laws → circular-motion ($\varphi$), both computing the same 465 m/s·cos(latitude); launch-windows' prereqs are two-body-problem ($\phi$), oberth-plane-changes ($\varphi$) and reference-frames ($\phi$).
Replacements: `\varphi` → `\phi` where it means latitude in `06-circular-motion.md`, `07-oberth-plane-changes.md`, `08-launch-windows.md`, `glossary-orbits-2.yaml` (all their `\varphi` are latitude — check launch-windows' figure SVG text, which uses Unicode φ and needs no change); in `02-inertial-navigation.md` and `glossary-gnc-1.yaml` "$L$" → "$\phi$" (e.g. "At latitude $L$" → "At latitude $\phi$", "$\Omega_E\cos L$" → "$\Omega_E\cos\phi$", 7 places; inertial-navigation has no other $\phi$ — roll does not appear in it). Do not touch the other $\varphi$s: bank angle (entry-guidance, glossary-gnc-2), phase (modulation, antennas), angle between lines of sight (gnss).

#### N15 (N-earthrate). Earth's rotation rate is $\omega$, $\Omega$, $\omega_E$ and $\Omega_E$ in four places
Right notation: $\omega_E$ (reference-frames 19 lines incl. "$$\omega_E = \frac{2\pi}{86{,}164\,\text{s}} = 7.292\times10^{-5}\,\text{rad/s}$$", launch-windows, glossary-flight-2, glossary-orbits-2). Confidence: medium-low (each lesson defines its symbol; circular-motion explains its capital: "I'll call that $\Omega$, capital, to keep it apart from the $\omega$ of anything else").
Places: `01-mechanics/02-vectors-kinematics.md` ("a rotation rate $\omega = 7.292\times10^{-5}\,\text{rad/s}$") — early, fine; `01-mechanics/06-circular-motion.md` and `glossary-mech-2.yaml` (Coriolis: "On Earth ($\Omega = 7.29\times10^{-5}\,\text{rad/s}$)") — explained, fine; `11-gnc/02-inertial-navigation.md` (≈L389 "The Earth turns at $\Omega_E = 15.04\,°/\text{h}$", 7 lines) and `glossary-gnc-1.yaml` (initial alignment) — deviates from the later majority.
Replacement (optional, low): in `02-inertial-navigation.md` and `glossary-gnc-1.yaml`, `\Omega_E` → `\omega_E` (8 places). Can be done together with N-lat's $L$ → $\phi$ and N-ins.

#### N16 (N-QR). $Q$, $R$ (and $P$) are the LQR weights (and Riccati solution) in lqr, then the noise covariances (and error covariance) in estimation-filters and kalman-filter, with no word about the reuse
Right notation: keep both (each is the standard letter in its literature, and the duality is real). Confidence: medium that one sentence helps; the two lessons even use the same phrase — lqr (≈L368) "The engineer's real work is choosing $Q$" and kalman-filter (≈L303) "What the engineer chooses is $Q$ and $R$, and that choice, [[filter-tuning]], is where the real work lies."
Replacement (optional): `11-kalman-filter.md`: "What the engineer chooses is $Q$ and $R$, and that choice, [[filter-tuning]], is where the real work lies." → "What the engineer chooses is $Q$ and $R$, and that choice, [[filter-tuning]], is where the real work lies. (These are not [LQR](lesson:lqr)'s weights, though the letters are the same on purpose: there they priced error and effort, here they say how much to distrust the model and the sensor.)" Low.

#### N17 (N-Rth). Thermal resistance is $R_{th}$ in the Thermal part; Electronics writes it $R_{\text{th}}$ once, two lessons before using $R_{\text{th}}$ for the Thévenin resistance — and circuit-analysis writes Thévenin's both ways
Right notation: thermal $R_{th}$ (thermal-circuits 15×, radiation-space, thermal-protection, glossary-thermal; capacitors-rc ≈L187 "$R_{th}C_{th}$, where we have $RC$"); Thévenin $R_{\text{th}}$, $V_{\text{th}}$ (circuit-analysis 20×/10×, glossary-e1). Confidence: high; cosmetic but it is one glyph for two quantities in one part.
Places and replacements:
- `content/07-electronics/01-charge-voltage-current.md` (≈L184): "There it was $\Delta T = \dot Q R_{\text{th}}$" → "There it was $\Delta T = \dot Q R_{th}$" (it quotes thermal-circuits)
- `content/07-electronics/04-circuit-analysis.md` (≈L271, hint): "$V_{th}$ is what the divider puts out with no load. For $R_{th}$, replace the source" → "$V_{\text{th}}$ is what the divider puts out with no load. For $R_{\text{th}}$, replace the source"; (≈L326, hint) "The reading with no load is $V_{th}$." → "The reading with no load is $V_{\text{th}}$."
Low.

#### N18 (N-zlabs). Altitude is $z$ in three labs (lab-pid-tuning "the acceleration of its altitude $z$", lab-tvc-hopper "the position $(x, z)$", lab-landing "$z_0 = 2{,}500\,\text{m}$"), $h$ in the lessons around them (kalman-filter "$[h, v]$", powered-descent and landing-guidance $h$, $h_{ign}$)
Right notation: §9 says $h$ outside Orbits; a Cartesian vertical coordinate in a 2-D sim frame is naturally $z$. Recommend leaving the labs and adding to §9's altitude row the words: a vertical coordinate in a 2-D frame (the labs) may be $z$. One place mixes both for one quantity type: `content/11-gnc/07-lab-landing.md` (≈L138, solution) "The free-fall speed at height $h$ is given by $v^2 = v_0^2 + 2g(z_0 - h)$" (start altitude $z_0$, ignition altitude $h$; the problem just before writes "$$h_{ign} = \frac{v^2}{2(F/m - g)} = \frac{ {{v}}^2 }"). Optional: in that solution and the :::think above it, "$h$" (ignition altitude) → "$h_{ign}$", e.g. "$$F h = \tfrac12 m v_0^2 + m g z_0 \quad\Rightarrow\quad h = \frac{v_0^2 + 2 g z_0}{2F/m}.$$" → "$$F h_{ign} = \tfrac12 m v_0^2 + m g z_0 \quad\Rightarrow\quad h_{ign} = \frac{v_0^2 + 2 g z_0}{2F/m}.$$" Low.

#### N19 (N-phase). Phase angle for a transfer: $\varphi$ in orbital-maneuvers and lab-orbit-sandbox, $\phi$ once in interplanetary between them
Places: `10-orbits/06-orbital-maneuvers.md` (≈L143) "ahead of the spacecraft by the phase angle $\varphi$ at the first burn" and (≈L257) "$$\varphi = 180° - n_2\,t_\text{transfer}$$"; `10-orbits/12-interplanetary.md` (≈L332) "$$\phi = 180° - 135.7° = 44.3°$$" (its prereq is orbital-maneuvers); `10-orbits/16-lab-orbit-sandbox.md` (≈L301) "(the phase angle $\varphi$)".
Replacement: `12-interplanetary.md`: "$$\phi = 180° - 135.7° = 44.3°$$" → "$$\varphi = 180° - 135.7° = 44.3°$$". Cosmetic (if N-lat is applied, $\varphi$ is then free of latitude in the Orbits part).

#### N20 (N-ell). The gimbal lever arm is $\ell$ in rotational-dynamics, state-space, rocket-stability, inertia-tensor and glossaries mechanics-b/math-b, $l$ in throttling-gimbaling, lab-servo-gimbal, capstone, and $l_{cg}$ in rocket-6dof and all of Control
Right notation: one glyph for the generic lever arm; recommend $\ell$ (more lessons) with $l_{cg}$ where the CG-to-gimbal distance is meant. Each file is internally consistent (no file mixes $\ell$ and $l$). Confidence: low (cosmetic). The visible seam: inertia-tensor (≈L311) "The gimbal torque is $F\,\ell\sin\delta$, from [rotational dynamics](lesson:rotational-dynamics)" vs rocket-6dof (≈L79) "where it was written $\tau = F\,l\sin\delta$" (quoting throttling-gimbaling).
Replacement (optional): `03-propulsion/15-throttling-gimbaling.md` and `glossary-prop-3.yaml`: `l` (lever arm) → `\ell` (e.g. "$$\tau = F\,l\sin\delta \approx F\,\delta\,l$$" → "$$\tau = F\,\ell\sin\delta \approx F\,\delta\,\ell$$", "$2F\delta l$" → "$2F\delta\ell$"), then rocket-6dof's quote "$\tau = F\,l\sin\delta$" → "$\tau = F\,\ell\sin\delta$". Leave $l_{cg}$.

#### N21 (N-vec). Unit vectors without bold beside bold ones in launch-windows and rendezvous; arrows in space-power
- `content/10-orbits/08-launch-windows.md` (≈L43): "$\hat z$ along the Earth's rotation axis, the vehicle at $\hat{\mathbf r} = (\cos\varphi, 0, \sin\varphi)$" and "the orbit normal $\hat{\mathbf r}\times\hat{\mathbf v}$ and $\hat z$"; (≈L51) "The second points along $-\hat y$, due west." → `\hat z` → `\hat{\mathbf z}`, `\hat y` → `\hat{\mathbf y}` (3 places)
- `content/10-orbits/09-rendezvous.md` (≈L225): "$\boldsymbol\omega = n\hat z$" → "$\boldsymbol\omega = n\hat{\mathbf z}$"
- `content/13-systems/02-space-power.md` (≈L229): "The satellite is at $\vec r = r(\cos u, \sin u, 0)$" and (≈L231) "$\vec r\cdot\hat a = r\cos u\cos\beta$" → "$\mathbf r = r(\cos u, \sin u, 0)$", "$\mathbf r\cdot\hat{\mathbf a} = r\cos u\cos\beta$" (the only `\vec` in the course), and the line before: "the unit vector along it is $\hat a = (\cos\beta, 0, \sin\beta)$" → "the unit vector along it is $\hat{\mathbf a} = (\cos\beta, 0, \sin\beta)$"
Cosmetic (§9: "Vectors | $\mathbf{v}$, unit vectors $\hat{\mathbf{r}}$"). Estimates $\hat x$ in the Control part are not vectors and are fine.

### Fixed in the working tree while I worked (re-checked; listed so nobody redoes them)

#### F (N-molar). Molar mass written plain $M$ (= Mach by §9) in combustion, turbopumps-feed, glossary-prop-2 and the mixture-ratio figure — FIXED in the working tree while I worked
Status (re-checked 21:05): combustion (16 × $\mathcal{M}$), turbopumps-feed (6), glossary-prop-2 (2) and `mixture-ratio-explorer.tsx` (2) now write $\mathcal{M}$; a search for "T_c/M", "\frac{T_c}{M}", "molar mass $M$", "R_u/M", "pVM" in Propulsion, Flight, Capstone and their widgets finds nothing learner-visible. Plain $M$ for molar mass survives only in the Mechanics thermo lessons (correct: compressible-flow states "Molar mass, written $M$ in the thermodynamics lessons, is written $\mathcal{M}$") and in author notes (not shown: `08-nozzle-performance.md` notes "v_e ∝ sqrt(T_c / M)", `16-design-an-engine.md` notes "outputs: T_c/M/γ").
Still worth doing: `AUTHORING.md` §9, a row "| Molar mass | $\mathcal{M}$ | $M$ is the Mach number; only the Mechanics part, before Mach appears, writes $M$ |". Optional: `03-specific-impulse.md` (≈L366) "$\mathcal{M}$ the molar mass, and $\gamma$" → "$\mathcal{M}$ the molar mass (the $M$ of the thermodynamics lessons; the book keeps plain $M$ for the Mach number), and $\gamma$" — specific-impulse is the first $\mathcal{M}$ in the book, three lessons before compressible-flow explains the switch.

#### F (N-Tsys). System noise temperature: $T_{\text{sys}}$ in channel-capacity and glossary-comms-1, $T_s$ in link-budget, deep-space-network, glossary-comms-2 (G/T) and the link-budget figure — FIXED in the working tree while I worked
Status (re-checked 21:10): link-budget (16 × $T_{\text{sys}}$, "$$N_0 = k\,T_{\text{sys}}$$"), glossary-comms-2, `link-budget-calculator.tsx` (`label={<>System noise temperature <M>{"T_{\\text{sys}}"}</M></>}`) and, last, deep-space-network (13 × $T_{\text{sys}}$, "the $T_{\text{sys}}$ in $N_0 = kT_{\text{sys}}$") now all write $T_{\text{sys}}$; no `T_s` for a noise temperature is left in `content/12-comms` or `src/widgets/comms`.
Remaining (optional, low): $T_s$ survives only as the PPM slot width — `content/12-comms/11-optical-comms.md` "With slot width $T_s$ a frame lasts $MT_s$" and "$$R_b = \frac{\log_2 M}{M\,T_s}", `glossary-comms-3.yaml` "$R_b = \log_2 M/(M T_s)$". With the noise temperature gone from $T_s$ there is no clash; leave it.

### Checked and consistent

(Counts from a search of `content/**/*.md|yaml` at about 21:10; widgets checked by reading their labels.)

- Effective exhaust velocity = $v_e$ (§9): 686 uses in 46 files; no $c$, $u_e$, $w$ or $v_{ex}$ for it. Nozzle exit velocity = $v_\text{exit}$ (thrust, specific-impulse, compressible-flow, nozzle-performance, glossary-prop-1).
- Specific impulse = $I_{sp}$: 358 uses in 42 files, 0 `\text`/`\mathrm`/`SP` variants; widget sliders `<M>{"I_{sp}"}</M>`. Standard gravity = $g_0$: 326 uses in 51 files, and every $v_e = I_{sp}\,g_0$ uses it.
- Mass ratio = $m_0/m_f > 1$, named $R$ where named: 9 places compared (rocket-equation $R'$, delta-v-budgets, staging $R$/$R_i$, glossary mass-ratio "this course always uses $m_0/m_f$", propellant-mass-fraction, payload-fraction, falcon9-case-study, starship-architecture, capstone-design); never inverted, MR only as an alias.
- Payload ratio $\lambda$, payload fraction $\pi$: 3 places (staging; glossary-prop-1 `aka: ["λ"]`, `aka: ["π"]`); staging names its Lagrange multiplier $\nu$ "because $\lambda$ is already taken by the payload ratio".
- Mixture ratio = $r = \dot m_{ox}/\dot m_f$ in formulas, "O/F" in prose and TeX: 7 places (combustion, glossary-prop-2, injection-ignition, specific-impulse, mars-mission, engine-workbook, mixture-ratio-explorer). Cosmetic only: oxidizer subscript $ox$ (combustion, glossary-prop-2, glossary-prop-3) vs $o$ (injection-ignition, glossary-prop-inj).
- Characteristic velocity = $c^*$: 157 uses in 10 files, 0 × $C^*$. Thrust coefficient = $C_F$ ($C_{F,vac}$, $C_{F,SL}$): 96 uses in 6 files.
- Chamber $p_c$, $T_c$ (275 × $p_c$ in 14 files) vs stagnation $p_0$, $T_0$ in compressible-flow, nozzle-flow, nozzle-performance, each stating the identity ("$p_0 \approx p_c$ and $T_0 \approx T_c$"; "$p_0 = p_c$ and $T_0 = T_c$"); no $t$ subscript for stagnation; $P_c$ appears only in orbital-data-centers as compute power, defined there. Throat area $A_t$: 155 uses in 12 files; sonic values starred (nozzle-flow: "values with a star, as is usual"); reentry's $\rho^*$ is defined in place.
- Heat-capacity ratio = $\gamma$ (910 $\gamma$ in 42 files, with flight-path angle below); never $k$ or $\kappa$ ($\kappa$ = curvature in beams-bending, condition number in optimization, gas conductivity in reentry, each defined).
- Gas constants: $R_u$ universal (56 uses in 12 files), specific $R = R_u/\mathcal{M}$; 0 × $\bar R$, $\mathcal R$, $R_s$. Molar mass $\mathcal{M}$: 80 uses in 10 files after the fix in F (N-molar).
- Flight-path angle = $\gamma$ with §9's "say which" honoured: 4 places compared (vectors-kinematics "the course calls it $\gamma$ everywhere", ascent-trajectories "the same Greek letter that stands for the heat-capacity ratio", thermo-gases, glossary-mech-2); reentry measures it below the horizontal and says so; bank angle $\varphi$ (entry-guidance, glossary-gnc-2) is separate.
- Pitch $\theta$, angle of attack $\alpha$, gimbal $\delta$: 8 places compared (rotations-3d, rocket-stability, rocket-6dof, tvc-control "Here $\theta$ is the pitch, $\delta$ the [[engine-gimbal]] angle and $\alpha$ the [[angle-of-attack]]", ascent-guidance, lab-tvc-hopper, glossary-attitude, glossary-ctrl-1).
- Euler angles roll $\phi$, pitch $\theta$, yaw $\psi$: 4 places (rotations-3d, angular-velocity-kinematics, quaternions "$q = q_z(\psi)\otimes q_y(\theta)\otimes q_x(\phi)$", glossary-attitude); inertial-navigation's heading error $\psi$ agrees.
- Quaternion = scalar first $[w, x, y, z]$, Hamilton product: 5 places (quaternions "We store the components scalar first, $[w, x, y, z]$", angular-velocity-kinematics, glossary-attitude, `_rot3d.ts`, `quaternion-rotation.tsx`); rotation matrix = $R$ in 6 places (reference-frames, rotations-3d, quaternions, angular-velocity-kinematics, rocket-6dof, glossary-attitude) — the exception is N8 (N-ins).
- Damping ratio $\zeta$ (655 uses in 21 files), natural frequency $\omega_n$ (561 in 22), time constant $\tau$; actuators-power flags its $\tau = L/R$ ("That $\tau$ is a time, not the torque of a few pages back").
- Plant, controller, loop = $G(s)$, $C(s)$, $L(s) = CG$ (§9): 26/15/23 uses in 6/5/3 files, 0 × $K(s)$, $D(s)$, $G_c(s)$; $H(s)$ only for a sensor; measurement matrix $H$ with the reason given ("the letter $C$ is taken by the controller").
- Kalman filter $K$, $P$, $Q$, $R$, $F$, $G$, $H$: 4 places (estimation-filters, kalman-filter, inertial-navigation, glossary-ctrl-2); the LQR reuse of $Q$, $R$ is N16 (N-QR).
- Torque = $\tau$ (1017 $\tau$ in 68 files, torque and time constant, each defined); bending moment $M$ in structures; moment of inertia $I$ ($I_{xx}$… in inertia-tensor, $I_w$ for wheels; rotational-dynamics' "$J = I + mR^2$" is a defined local total).
- Structures: stress $\sigma$, strain $\varepsilon$, Young's modulus $E$, second moment $I$: 10 places (stress-strain, beams-bending, pressure-vessels, buckling, materials, vehicle-loads, vibrations-modes, fatigue-fracture, two glossaries).
- Dynamic pressure $q = \tfrac12\rho v^2$: 20 uses in 14 files, 0 × $\bar q$ or $Q$ (the $V$ exceptions are N4 (N-speedV)); Mach = $M$, 0 × Ma.
- Ballistic coefficient $\beta = m/(C_D A)$: 21 uses in 8 files (aero-forces, which warns "Work on satellite drag often uses the *inverse*, $C_D A/m$"; reentry, perturbations, starship-flight, mars-mission, glossaries); drag coefficient $C_D$: 101 uses in 11 files (exceptions N10 (N-CD)).
- Orbits: true anomaly $\nu$ — 25 × "$1 + e\cos\nu$" in 6 files, 0 × with $\theta$ or $f$; $h$ = specific angular momentum, altitude $z$ (rule stated in conic-orbits); $a, e, i, \Omega, \omega, u, E, M, n$; $\mu = GM$; $v_\text{esc}$ (43 uses in 7 files); $C_3$ (22 in 4); $v_\infty$ (239 in 13).
- Imaginary unit = $j$: oscillations ("this book writes $j$ for $\sqrt{-1}$, as engineers do"), complex-numbers, ac-impedance-filters ("Electrical engineers write $j$ for $\sqrt{-1}$"); 0 × $i$ as $\sqrt{-1}$ (quaternions' $i^2 = -1$ is the quaternion unit).
- Thermal: emissivity $\varepsilon$, absorptivity $\alpha$, $\sigma$, heat-transfer coefficient $h$ ($h_c$, $h_g$: 60 uses in 2 files), conductivity $k$; 5 lessons compared (heat-transfer-modes, thermal-circuits, thermal-protection, engine-cooling, injection-ignition); reentry writes gas conductivity $\kappa$ because $k$ is its heating constant — defined in place.
- Comms: antenna gains $G_t$, $G_r$ (63 uses in 8 files), bandwidth $B$, wavelength $\lambda = c/f$, bit rate $R_b$, symbol rate $R_s$; Earth's radius $R_E$ throughout the Comms part (satellite-networks, gnss, glossary-comms-3, widgets) — §9 writes plain $R$, delta-v-budgets/three-body write $R_\oplus$ (cosmetic; separate parts).
- Angular momentum: $\mathbf L$ for the body (rotational-dynamics, inertia-tensor, eulers-equations, attitude-actuators), $\mathbf h_w$/$\mathbf h$ for wheels and CMGs — 4 places, defined.
- Unit vectors bold with bold hats (§9) everywhere except the places in N21 (N-vec); `\vec` only in space-power.
- Local reuses that are defined where used and not contradicted by a neighbor: $\mu$ = wrench mass (momentum-impulse, before gravitation), $\mu$ = viscosity (reentry), $v_E$ = entry speed (reentry, starship-flight, mars-mission) / east velocity (launch-windows) / Earth's orbital speed (interplanetary), $\mu_c$, $\mu_\alpha$ (never in a lesson with $\mu = GM$), $J$ in the yo-yo de-spin, $P_c$ = compute power (orbital-data-centers), $\beta$ = shock angle (supersonic-shocks), beta angle (space-power), launch azimuth (Orbits).

### Could not settle

- Which glyph should win for latitude ($\phi$ vs $\varphi$) and for the generic lever arm ($\ell$ vs $l$) is editorial; I recommended the majority ($\phi$, $\ell$). Neither changes meaning.

- N1 (N-thrust): §9 says thrust is $F$, "not $T$", but the editor has just chosen to keep the literature's $\mathbf T$, $\rho_1$, $\rho_2$ in convex-landing behind a bridge clause in landing-guidance. I gave the replacements for that path; whether §9 should list the exception is theirs to decide.
- N12 (N-kB): plain $k$ in $kTB$ is the link-engineering idiom; switching to $k_B$ or adding one clause are both reasonable.
