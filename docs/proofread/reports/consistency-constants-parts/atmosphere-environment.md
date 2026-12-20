# atmosphere-environment

Reference values: US Standard Atmosphere 1976 (USSA76), checked against a Python copy of the course's own
`atmosphere()` (src/widgets/lib/math.ts), which reproduces USSA76 to 86 km exactly. Above 86 km:
100 km 5.604e-7 kg/m³ at 195.08 K; 120 km 2.222e-8; 150 km 2.08e-9; 200 km 2.54e-10; 300 km 1.92e-11;
400 km 2.80e-12 (p ≈ 1.5e-6 Pa); 500 km 5.2e-13; 600 km 1.14e-13; 800 km 1.14e-14.
No repository file was changed.

## Disagreements (most serious first)

### D1. Air density above 86 km in the figure toolkit: `atmosphere()` (and `stdAir()` above 120 km) disagrees with the densities the lessons state. Learners can't see it today.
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

### D2. Mach number at Falcon 9 Max-Q: the 03-max-q recap says "just after Mach 1", but the same lesson's worked example and the next lesson say about Mach 1.5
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

### D3. How a barometer's resolution falls off with height: 17-sensors says "by a factor of e every 8.4 km" (its problem runs to 25 km), but the atmosphere lesson says the scale height is 6.3 km above 11 km
Right value: the e-folding length of pressure is 8.4 km only near the ground (288 K) and 6.3 km in the 217 K layer from 11 to 20 km. At 25 km the 8.4 km isothermal model gives 5.2 kPa against the real 2.55 kPa, and it understates the altitude noise there by about 1.6× (1.6 m against the real 2.6 m per pascal). Confidence: high.
Places:
- `content/04-flight/01-atmosphere.md` (≈L202): "about $217\,\text{K}$ between 11 and 20 km, and there the same formula gives $6.3\,\text{km}$. So the Earth doesn't have one scale height." OK.
- `content/07-electronics/17-sensors.md` (≈L193): "an isothermal atmosphere with [[scale-height]] $H \approx 8.4\,\text{km}$". OK: this is the sea-level value, and the lesson adds "below a few kilometers the two agree to within a few percent", which checks (3 km: +1% in pressure, +3% in altitude).
- `content/07-electronics/17-sensors.md` (problem baro-resolution, ≈L230 and L248): "hkm: {range: [0, 25], step: 1}" and "The same sensor gets worse as it climbs, by a factor of $e$ every $8.4\,\text{km}$, because there's less pressure left to change." The closing sentence is WRONG for the real atmosphere above ≈10 km. The computed answer is fine, because the prompt says "In the isothermal atmosphere".
Replacements:
- `content/07-electronics/17-sensors.md`: "by a factor of $e$ every $8.4\,\text{km}$, because there's less pressure left to change." → "by a factor of $e$ every scale height, because there's less pressure left to change. That's 8.4 km in this model. In the real, colder air above 11 km it's nearer 6.3 km, so a real sensor degrades faster."
Notes: low. Narrowing `hkm` to [0, 10] would also remove the conflict. The problem id stays the same either way.

### D4. Where "low orbit" ends: 2,000 km (orbit zoo and the LEO glossary) or "below ~1,000 km" (space-environment hazard table)? The LEO glossary also credits its 2,000 km edge to the inner belt, which the belt entries start at 1,000 km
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

### D5. Molar mass of air: 28.97 g/mol in thermo-gases, 28.96 g/mol in compressible-flow
Right value: 28.9644 g/mol (USSA76; it matches the R = 287.05287 J/(kg·K) in math.ts and _atmo.ts), which is 28.96 to four figures. Both values give R = 287. Confidence: high.
Places:
- `content/01-mechanics/11-thermo-gases.md` (≈L68): "| Air | 28.97 | 287 |". WRONG in the fourth figure (a common textbook rounding).
- `content/01-mechanics/11-thermo-gases.md` (≈L251): "($28.97/4.003 \approx 7.2$)". Same.
- `content/03-propulsion/06-compressible-flow.md` (≈L71, table L75–76, cases L95–96): "Air has $\mathcal{M} = 28.96\,\text{g/mol}$". OK.
Replacements:
- `content/01-mechanics/11-thermo-gases.md`: "| Air | 28.97 | 287 |" → "| Air | 28.96 | 287 |"
- `content/01-mechanics/11-thermo-gases.md`: "($28.97/4.003 \approx 7.2$)" → "($28.96/4.003 \approx 7.2$)"
Notes: nit.

### D6. Range of Earth's scale height: the author note says "7-8.5 km"; every learner-visible place says "6 to 8.5 km". Author note, not shown.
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

## Checked and consistent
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

## Could not settle
- "Below about 600 km, drag brings a dead satellite down within a few years" (`content/10-orbits/11-orbit-zoo.md` ≈L323) agrees with the other lessons and with NASA ODPO. But the course's own decay law ȧ = −ρ√(μa)/β, using its own 600 km density of 1e-13 kg/m³, gives a lifetime of about 30–40 years at β ≈ 100 kg/m² and mid-cycle density (≈5–10 years at solar maximum or β ≈ 20). "A few years" holds at the 600 km edge only for light, draggy satellites or high solar activity. Settling it needs the β the author had in mind. If the claim should cover typical satellites, "Below about 500 km" would be safer.
