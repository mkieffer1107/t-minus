# thermal-cryogens

Scope: the 06-thermal lessons, glossary and widgets, plus every other place in content/ and src/widgets/ that states a thermal or cryogen fact from the slice. Propellant densities and bulk densities overlap the engines slice. I checked them anyway, and D2 and D4 may also turn up in the engines report.

## Disagreements (most serious first)

### D1. Fraction of a low orbit spent in eclipse: the thermal lesson says "about a third", which disagrees with its own "35 minutes" and with the 39% / 36 min in Space Power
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

### D2. Bulk density of storable hypergolics: 1,150 in Combustion against 1,200 in Specific Impulse
Right value: ≈ 1,160 for NTO/MMH at the course's own O/F 1.65 with its own densities (NTO 1,440, MMH 880 in `11b-injection-ignition.md` ≈L212). Computation: `(1+r)/(r/ρo + 1/ρf)` gives 1,161 at O/F 1.65 and 1,188 at O/F 2.0 for NTO/MMH, and 1,172 at O/F 2.6 for NTO/UDMH (790). Confidence: medium, since the table rows are "≈" family figures.
Places:
- `content/03-propulsion/09-combustion.md` (≈L254): "| NTO / MMH (hypergolic) | 310–330 | ≈ 1,150 | years, at room temperature | highly toxic |" — OK (within 1% of 1,161)
- `content/03-propulsion/03-specific-impulse.md` (≈L399): "| Storable hypergolic | ≈ 290 | 310–330 | ≈ 1,200 | upper stages, spacecraft |" — WRONG (disagrees with Combustion; 3% above the course's own pair)
- `content/03-propulsion/11b-injection-ignition.md` (≈L212): "{prop: monomethylhydrazine and nitrogen tetroxide, r: 1.65, rho_o: 1440, rho_f: 880}" — the inputs (OK)
Replacements:
- `content/03-propulsion/03-specific-impulse.md`: "| Storable hypergolic | ≈ 290 | 310–330 | ≈ 1,200 |" → "| Storable hypergolic | ≈ 290 | 310–330 | ≈ 1,150 |"
Notes: no problem uses either figure. If the editor prefers rounding to 10 like the other rows (1,020, 830, 360), "≈ 1,160" in both tables is the more exact choice.

### D3. Heat flux at a rocket-engine throat: "~100 MW/m²" on the widget against "tens of MW/m²" in the prose beside it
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

### D4. Density of liquid methane: 422 in Fluids, its glossary and Vibrations, 423 everywhere else (and a 513 vs 514 m³ mismatch that follows from it)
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

### D5. How much chilling raises kerolox bulk density: "a few percent" in Pressure Vessels, but Cryogenics' own LOX figures give about 6–7%
Right value: about 6–7% for the bulk load. Computation with the course's numbers at O/F 2.4: bulk density is 1,019 at 1,141/810. LOX alone at 1,250 (Cryogenics) gives 1,078 (+5.8%). Adding RP-1 chilled ~25 K (810 → ≈830, assumed) gives 1,088 (+6.8%). Confidence: medium, because how far the RP-1 is chilled is an assumption, though the LOX part alone already gives ~6%.
Places:
- `content/06-thermal/05-cryogenics.md` (≈L224): "Liquid oxygen at $66\,\text{K}$ has a density of roughly $1{,}250\,\text{kg/m}^3$, about $10\%$ more than the $1{,}141$" and "for a gain in oxidizer density of order $8$ to $10\%$" — OK
- `content/05-structures/03-pressure-vessels.md` (≈L349): "chilling them below their usual temperatures, as Falcon 9 does, raises it a few percent" — WRONG (understates; "a few" reads as ~3%)
Replacements:
- `content/05-structures/03-pressure-vessels.md`: "raises it a few percent" → "raises it by six or seven percent"
Notes: this is prose in a parenthesis. The problem it introduces uses the 1,020 figure and is unaffected.

### D6. Heat-transfer coefficient of a boiling liquid: "2,000–100,000" in Heat-transfer Modes against "h ≈ 200" for film boiling in Thermal Circuits
Right value: both are right for their regimes. Nucleate boiling is ~10³–10⁵ W/(m²K). Film boiling, which is what LOX does on a warm line, is ~10²–10³. The first list doesn't say it means nucleate boiling, so a reader meets a value 10× below its "boiling" range two lessons later with no explanation. Confidence: high (standard heat-transfer texts, e.g. Incropera's boiling curve).
Places:
- `content/06-thermal/01-heat-transfer-modes.md` (≈L124): "- Boiling liquids: **2,000–100,000**" — WRONG (incomplete; silently excludes film boiling)
- `content/06-thermal/02-thermal-circuits.md` (≈L407): "Film boiling on the warm wall gives $h \approx 200\,\text{W/(m}^2\text{K)}$ at first." — OK
Replacements:
- `content/06-thermal/01-heat-transfer-modes.md`: "- Boiling liquids: **2,000–100,000**" → "- Boiling liquids: **2,000–100,000**, but only a few hundred when a film of vapor blankets a hot wall"
Notes: no problem changes.

### D7. Latent heat of methane: 511 kJ/kg in a widget constant, 510 in the lessons and glossary
Right value: 510 (the NIST saturation table gives ≈ 510.8 kJ/kg at the normal boiling point). The course text uses 510 everywhere. Confidence: high. Nothing reads or displays the widget field (`wall-profile.tsx` reads only `cryo.T`, `name` and `long`), so no reader sees it.
Places:
- `content/06-thermal/05-cryogenics.md` (≈L58): "| Liquid methane | 112 | 423 | 510 |"; cases (≈L77, L114, L272, L314) "hfg: 510000" — OK
- `content/06-thermal/glossary-thermal.yaml` (≈L213): "213 kJ/kg for oxygen, 510 for methane and 446 for hydrogen" — OK
- `src/widgets/thermal/_thermal.ts` (≈L57): "hfg: 511e3" — WRONG (dead data)
Replacements:
- `src/widgets/thermal/_thermal.ts`: "hfg: 511e3" → "hfg: 510e3" (already included in the D4 replacement line)

### D8. ISS outer-surface temperature swing: author note (not shown) says ~250 K, the prose says −150 °C to +120 °C (270 K)
Right value: ~270 K. The prose follows the commonly quoted −157 °C to +121 °C. Confidence: high. This is author-facing only.
Places:
- `content/06-thermal/03-radiation-space.md` (≈L28): "swing between roughly $-150\,^\circ\text{C}$ and $+120\,^\circ\text{C}$ every 92 minutes" — OK
- `content/06-thermal/03-radiation-space.md` (≈L24, frontmatter notes): "sun-facing and shadow sides of the ISS differ by ~250 K" — WRONG (author note, not shown)
Replacements:
- `content/06-thermal/03-radiation-space.md`: "shadow sides of the ISS differ by ~250 K" → "shadow sides of the ISS differ by ~270 K"

## Checked and consistent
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

## Could not settle
- D5's exact figure depends on how far Falcon 9 chills its RP-1, which the course doesn't state. A public figure for the chilled RP-1 temperature (often quoted near −7 °C) would pin it between 6 and 7%.
