# earth-sun-moon

## Disagreements (most serious first)

### D1. Earth radius for the 400 km orbit in the maths lesson: the "One kilometer higher" example quietly uses the equatorial radius (6,780 km, 92.6 min), but the lessons on either side use 6,771 km and 92.4 min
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

### D2. The `orbit-3d` figure measures altitude from 6,378 km in a lesson that measures every altitude from 6,371 km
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

### D3. The Orbits part's radius convention: AUTHORING §9 describes it wrongly, and the orbit-sandbox lab quietly returns to 6,371 km after nine lessons on 6,378 km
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

### D4. The Moon's gravitational parameter: 4,905 km³/s² (§9, mechanics, Orbits 01–05, built-ins) against 4,903 km³/s² (Orbits 06–07)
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

### D5. The Moon's mass: 7.346×10²² kg (two-body-problem) against 7.342×10²² kg (three-body, built-in)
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

### D6. The Earth's year: 365.26 d (interplanetary) against 365.25 d (orbit-sandbox lab)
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

## Notation

### N1. Symbol for the Earth's rotation rate: ω, Ω, ω_E and Ω_E (and R, R_⊕, R_E for its radius). Each lesson defines its own; no change needed.
Right value: §9 has no entry for either symbol. Every lesson defines the symbol where it first uses it, so nothing is ambiguous where it is read. Confidence: n/a (style).
Places:
- `content/01-mechanics/02-vectors-kinematics.md` (≈L275): "a point on the equator is carried east at $\omega R = 7.292\times10^{-5} \times 6{,}378\,\text{km} \approx 465\,\text{m/s}$"
- `content/01-mechanics/06-circular-motion.md` (≈L57): "I'll call that $\Omega$, capital, to keep it apart from the $\omega$ of anything else" (also `glossary-mech-2.yaml` "On Earth ($\Omega = 7.29\times10^{-5}\,\text{rad/s}$)")
- `content/04-flight/09-reference-frames.md` (≈L42): "$$\omega_E = \frac{2\pi}{86{,}164\,\text{s}} = 7.292\times10^{-5}\,\text{rad/s}$$" (also `content/10-orbits/08-launch-windows.md` ≈L127, `glossary-flight-2.yaml`, `glossary-orbits-2.yaml`)
- `content/11-gnc/02-inertial-navigation.md` (≈L389): "The Earth turns at $\Omega_E = 15.04\,°/\text{h}$" (also `glossary-gnc-1.yaml`)
- Radius: "$R_\oplus = 6{,}371\,\text{km}$" (delta-v-budgets ≈L358), "Use $R_\oplus = 6371\,\text{km}$" (three-body ≈L313), $R_E$ (satellite-networks, gnss, glossary-comms-3), plain $R$ elsewhere — each defined where used
Replacements: none recommended. Ω in circular-motion is deliberate and explained. Ω_E is the usual inertial-navigation symbol, and ω_E is defined in both reference-frames and launch-windows.

## Checked and consistent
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

## Could not settle
- None. Every disagreement above has a computed or primary-source value.
