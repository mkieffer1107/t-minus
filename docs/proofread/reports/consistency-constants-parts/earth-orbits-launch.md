# earth-orbits-launch

## Disagreements (most serious first)

### D1. What the course's 9.4 km/s to LEO assumes about the Earth's rotation: capstone-design contradicts delta-v-budgets and the ascent lab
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

### D2. Vandenberg is made to launch north-east (or due east) in two problems; the course says Vandenberg launches south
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

### D3. A GTO "launched due east from Baikonur" at 45.9°, while orbital-elements says about 51.6° is the lowest inclination Baikonur can reach
Right value: launches from Baikonur don't fly due east (the spent stages would fall on China). orbital-elements gives about 51.6° as the practical minimum. Proton GTO missions in fact start from a 51.5° parking orbit (general knowledge, not re-checked online). Confidence: high that the two places disagree.
Places:
- `content/10-orbits/04-orbital-elements.md` (≈L32): "It's roughly the lowest inclination that Russian rockets launched from Baikonur, at 45.9° N, can reach while their spent stages still come down on Russian and Kazakh territory rather than on China." — OK
- `content/10-orbits/07-oberth-plane-changes.md`, problem `combined-apogee` (≈L312): case "  - {site: Baikonur, lat: 45.9}" with the prompt "A satellite is launched due east from {{site}} (latitude ${{lat}}°$) into a GTO with perigee altitude ${{zp}}\,\text{km}$ and apogee at $42{,}164\,\text{km}$ radius, inclined at ${{lat}}°$." — WRONG for Baikonur
- `content/03-propulsion/04-delta-v-budgets.md`, problem `rotation-gain`: "How much eastward speed does the Earth's rotation give a rocket launched due east from {{site}}" (with Baikonur and Plesetsk among the cases) — acceptable. The quantity asked for is a property of the latitude, and the second prompt words it as a hypothetical ("How much $\Delta v$ does the Earth's rotation save on a launch due east?").
- `content/10-orbits/08-launch-windows.md`, problems `ground-relative-speed` (i from 50°) and `window-spacing` (i from 50°) with Baikonur — OK, within the "roughly"
Replacements:
- `content/10-orbits/07-oberth-plane-changes.md`: "  - {site: Baikonur, lat: 45.9}\n" → "" (delete the line; it occurs once in the file)
Notes: the problem id is unchanged; Cape Canaveral, Kourou and Tanegashima remain.

### D4. The Cape's eastward ground speed: 408 m/s in reference-frames, 409 m/s in four other lessons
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

### D5. A callback in vectors-kinematics answers "the question we started with" with the wrong number from the opening
Right value: the opening's question ("Why that much?") is about 7.67 km/s at 400 km; 7.8 km/s is the cutoff speed in the sentence before it. Confidence: high (a matter of reading). Low severity.
Places:
- `content/01-mechanics/02-vectors-kinematics.md` (≈L27): "and yet anything in it is moving at 7.67 km/s. Why that much? Hold on to the question. By the end of the lesson we'll have a number very close to it" — OK
- `content/01-mechanics/02-vectors-kinematics.md` (≈L174): "And there's the answer to the question we started with. It's close to the 7.8 km/s of the opening. The small difference comes from the extra height of a real orbit." — WRONG reference (7.9 is close to both, but the question was about 7.67)
Replacements:
- `content/01-mechanics/02-vectors-kinematics.md`: "It's close to the 7.8 km/s of the opening." → "It's close to the 7.67 km/s of the opening."
Notes: the next sentence ("The small difference comes from the extra height of a real orbit") stays true, since 7.9 → 7.67 is the 400 km height.

### D6. Tanegashima "heads north-east" in a launch-windows problem; Japanese launches leave Tanegashima to the east-south-east (not a contradiction inside the course)
Right value: JAXA's press release for the first H-IIB/HTV launch, bound for the Space Station's 51.6° orbit, says "The launch azimuth was 108.5 degrees." (global.jaxa.jp/press/2009/09/20090911_h2bf1_e.html). Confidence: high on the fact. Severity: lowest. No other place in the course gives Tanegashima's direction. The answer is unchanged on the mirror south-east branch, since the east component, and so the ground-relative speed, is the same.
Places:
- `content/10-orbits/08-launch-windows.md`, problem `ground-relative-speed` (≈L169): case "  - {site: Tanegashima, lat: 30.4}" with the prompts "A rocket from {{site}} (latitude ${{lat}}°$) heads north-east into a ${{z}}\,\text{km}$ circular orbit inclined at ${{i}}°$." and "A vehicle is launched north-east from {{site}}" — WRONG for Tanegashima (harmless to the answer)
Replacements (optional):
- `content/10-orbits/08-launch-windows.md`: "  - {site: Tanegashima, lat: 30.4}\nparams:\n  i: {range: [50, 70], step: 1}" → "params:\n  i: {range: [50, 70], step: 1}" (the anchor is unique to `ground-relative-speed`; the Tanegashima row of `window-spacing` stays, since that problem makes no claim about direction)
Notes: `07-oberth-plane-changes.md` `combined-apogee` also has "launched due east from" Tanegashima. That is a hypothetical I did not try to settle (H-IIA's real GTO inclination depends on yaw steering).

## Notation

- **Which Earth radius the Orbits part uses** (a note against AUTHORING §9, not against any lesson). §9 says "the Orbits part uses 6,378 km for orbit geometry, and the vis-viva lesson explains the difference".
  - Orbits lessons 01–05 (two-body, conic-orbits, vis-viva, orbital-elements, keplers-equation), 15 (three-body) and 16 (lab-orbit-sandbox) use 6,371 km in both text and problems. vis-viva's reference table gives "| 400 km circular | 6,771 | 7.67 | 92.4 min |".
  - Lessons 06–14 use 6,378 km. `06-orbital-maneuvers.md` (≈L215) announces the switch: "(The earlier lessons used the mean radius, 6,371 km. I've switched …)".
  - vis-viva (≈L257) does explain 92.4 against 92.6.
  - Every 92.4 and 92.6 in the course follows its own stated radius. Scanning every `problem` block in `content/`, none uses `R_earth` or 6,371 while its text says 6,378, or the reverse.
  - Suggested wording for §9: "the Orbits part uses the mean radius, 6,371 km, through orbital elements and Kepler's equation, and the equatorial 6,378 km from orbital maneuvers on (that lesson says so); the vis-viva lesson explains the difference".
  - Widgets follow the same split: conic-explorer and equal-areas use `R_BODY = 6371`, and labs/_orbit-sim uses `R_EARTH`. hohmann-transfer, cw-relative-motion, sun-sync-designer and launch-window use 6,378(.137). orbit-3d (`RE = 6378`) sits in orbital-elements, which uses 6,371, but its defaults (a = 16,000 km, e = 0.3) show nothing that conflicts with the text.

## Checked and consistent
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

## Could not settle
- Starbase on north-east azimuths. `content/04-flight/09-reference-frames.md` `inclination-from-azimuth` puts Starbase on 45–90° inertial azimuths, and `azimuth-for-inclination` asks for the "northeast branch" from Starbase (its solution does add "Which of the two a site can actually use depends on what lies downrange"). Starship flights from Starbase have gone east over the Gulf of Mexico. A 45–70° heading would cross the US Gulf coast. Nothing in the course says otherwise, so this is not a disagreement. Settling it needs the FAA-licensed azimuth range for Starbase (the Starship/Super Heavy environmental assessment documents).
- Kourou in the launch-windows `launch-azimuth` problem: north-east for i ≥ 8.2°. I believe Ariane's flights to the Space Station flew north-east, but I did not verify this.
