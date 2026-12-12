# Review: mechanics-1

Six lessons, read in full (prose, examples, think blocks, problems, solutions, hints, captions). Every number in the prose and worked examples recomputed with python3; each problem sampled with `bun scripts/content.ts sample <id> --n 2` and at least one variant checked by hand. Widgets checked from their source for the things the text tells the reader to look at (`projectile-coast`, `free-body-rocket`, `discrete-rocket`); SVG text checked against the lessons. None of these lessons is in the writers' corrections list. Not checked: how the widgets and drawings look in the app (no browser), and the hint text of every problem beyond the sampled ones.

## units-estimation   verdict: minor
Physics: Recomputed: MCO factor 4.45; 845 kN = 190,000 lbf; 7,607 kN = 1.71 M lbf; 3,000 psi = 20.7 MPa; the Falcon 9 flow estimate (1.4 × 5.5 MN = 7.7 MN, 7.7 MN / 2.8 km/s = 2,750 kg/s, 306 kg/s per engine, 411 t / 2.75 t/s = 150 s); the tank (π·1.83² = 10.5 m², 411/10.5 = 39 m, 10.7 times its width); the second-stage burn (107.5 t × 348 s × g0 / 981 kN = 373.97 s); the conversion table; the I_sp-in-US-units argument (lbf/lbm·g0 cancels exactly: 4.4482216 / (0.45359237 × 9.80665) = 1). All checked out. MCO facts (Sept 1999, ~57 km against ~80 km minimum, lbf·s vs N·s, ~$125M orbiter) are right and suitably round.
Corrections list: not in the list.
Prose: Reads well; the MCO opening is a real story and the Falcon 9 estimate is told as thinking aloud with a guess first. The think block opened with "Seconds? Why would you rate an engine in seconds?", which is the AUTHORING §3 example sentence nearly word for word (EDITOR-NOTES #8); rewritten.
Figures: fine. Both SVGs agree with the text (57 km, 80 km; 3.66 m, 39 m, 411 m³, 10.5 m²).
Fixed by me:
- line 117: replaced the borrowed "Seconds? Why would you rate an engine in seconds?" with the lesson's own question.
- `orbiter-impulse` solution: displayed `missing` to 4 figures instead of 3, so the line no longer reads "1423 − 320 = 1100" (sampled variant).
For the editor:
- `lbf-to-newtons`: the second prompt calls a 1.1-million-lbf engine "a thruster" (params run 500 to 2,000,000 lbf). Use "an engine" or narrow the range for that prompt.
- `isp-from-lbf` solution writes 9.81 while the answer uses g0 = 9.80665; harmless at the displayed precision.

## vectors-kinematics   verdict: good
Physics: Recomputed: 400 km is 6.3% of R; v(400 km) = 7.67 km/s; Falcon 9 liftoff a = 13.86 − 9.81 = 4.05 m/s², t(100 m) = 7.0 s, v = 28 m/s, and the "roughly 10%" rise in a over 7 s (mass down 3.5%, a up about 12%: fine as "roughly"); the logarithm integral and its identification with v_e ln(m0/m) − gt; the curvature drop x²/2R (1 km → 7.8 cm, 8 km → 5.0 m); √(2R·4.9) = 7.90 km/s; ωR = 465 m/s and 408.7 m/s at 28.5° (4.3% of 9.4 km/s). All checked out. Problems sampled (coast-range 555.5 km for 2,200 m/s at 45°; falling-orbit 7.906 and 3.546 km/s; earth-rotation 408.7 m/s; exhaust-ground-frame) are right.
Corrections list: not in the list.
Prose: Good. The opening puzzle (why 7.67 km/s) is answered by the curvature think block, which is the best passage in the chunk. "Hold on to the question" (line 27) is a small stage direction of the kind EDITOR-NOTES #12 mentions; harmless.
Figures: fine. The widget's caption and code match the text's references to the blue v_x arrow and the dashed "real sea level" line; the `discrete-rocket` widget does draw forward-moving pieces in a different color, as this lesson's pointer to "pieces turn yellow" claims (color `s4`; I could not see the palette to confirm it is yellow).
Fixed by me: nothing.
For the editor:
- Baikonur is 45.6° in `earth-rotation` here and 45.9° in `circular-motion` (`rotation-bonus`, `ground-speed-needed`). Both are defensible (town vs. Gagarin's Start pad); pick one.

## newtons-laws   verdict: minor
Physics: Recomputed: W = 5,384 kN, F/W = 1.413, a = 4.05 m/s² both ways, H = 2,223 kN (227 t-weight, "roughly 225"); ω²R = 0.034 m/s² (0.35% of g, text says "about 0.3%", fine); 80 kg astronaut 785 N / 130 N; g at 400 km = 88.5% of surface; MECO 549 − 411 = 138 t, n = 5.62, 3.98 times liftoff; hopper at 1,200 kg needs 39.2%; the along-path/across-path decomposition and its limits. All checked out. Shuttle 3 g throttling and Merlin ~40% minimum throttle are right as hedged. Sampled problems right (tilted-path 15.38 m/s² for 7,750 kN, 350 t, 40°, 160 kN; g-load-limit 39.9%; hold-down 4,841 kN).
Corrections list: not in the list. The open item in STATUS ("To verify before the book is called finished") applies: this lesson's 138 t at MECO (549 − 411) does not match `momentum-impulse`'s 28 t + 126.5 t = 154.5 t at separation. With staging's 25.6 t dry first stage, 25.6 + 411 + 126.5 = 563 t, more than the 549 t liftoff mass. Not changed (other lessons use these numbers).
Prose: Reads naturally; the "what do you actually feel" passage is good. The three-ways-out list in the think block (line 180) is a row of fragments ("Accept… Or accept… Or build…"), acceptable in speech.
Figures: fine. The `free-body-rocket` widget uses 7,607 kN, 549 t and 411 t and has the "Propellant burned", throttle, flight-path-angle and drag sliders the text sends the reader to; at 100% burned it reads 5.6 g as the think block says. "Set the flight-path angle in the figure above to 30°" (line 265) points at a widget about 100 lines up; fine but far.
Fixed by me:
- `weightless-iss` solution: "from the station being small, but not infinitely small, compared with its orbit" was garbled; now says the residual comes from drag and from tidal pull on anything not at the station's center of mass.
For the editor:
- The 138 t / 154.5 t inconsistency above (book-wide fix).
- `hold-down-force` allows thrust-to-weight up to about 5 (e.g. 210 t at 6,900 kN). Physics is right; a `require` of F/W < 2 would keep the vehicles plausible.
- The MECO example holds thrust at the sea-level 7,607 kN; near MECO the engines give more (closer to vacuum thrust), so the real unthrottled load would be a bit higher still. Already hedged with "if"; could be said.

## momentum-impulse   verdict: minor
Physics: Recomputed: thrust-curve areas 0.90 + 1.70 + 7.00 + 0.25 = 9.85 N·s, average 5.3 N, class C 5.01–10 N·s (matches the glossary); I_t = 411 t × 3,000 m/s = 1.2 × 10⁹ N·s; separation v2 = 28/154.5 = 0.18 m/s, v1 = −0.82 m/s; one-throw Δv = μu/M (the u is relative to the thrower after the throw, consistently in text, figure and problems); four throws 1.875 + 2.308 + 3.000 + 4.286 = 11.47 m/s; all-at-once 7.5 m/s; 10 ln 4 = 13.86 m/s; the argument that the finite sum falls short of the integral; the center-of-mass derivation. All checked out. Sampled problems right (three-throws 12.71 m/s vs 15.38; one-big-throw 65.5%; tether 10.4 m).
Corrections list: not in the list (see the 154.5 t note under `newtons-laws`).
Prose: Good, with a clear chain from wrench to rocket equation. The think block's answer and the following text don't repeat each other.
Figures: fine. `one-throw` SVG labels the wrench's backward speed u − Δv, consistent with the text's velocity Δv − u. `discrete-rocket` has the dashed u ln(m0/mf) curve and the 100 kg sled the example uses.
Fixed by me:
- line 37: removed quotation marks from "there is nothing to push against", which was presented as a quotation from the 1920 *New York Times* editorial. As far as I know the editorial's words were about needing "something better than a vacuum against which to react"; the paraphrase is now unquoted. Worth a source check if the editor wants a real quotation there.
For the editor:
- `separation-speed` says the stages are "pushed apart by springs"; the lesson's example (and Falcon 9) uses pneumatic pushers. Harmless; "pushers" would match.
- `push-on-exhaust` solution ends "and why a nozzle designed for vacuum does better there". That doesn't follow from "the air adds only drag"; the real reason (ambient pressure on the exit plane) belongs to the thrust lesson. Suggest cutting the clause. Line 35 ("If anything it gets in the way, because it adds drag") has the same gap: back-pressure on the nozzle is the bigger effect on the engine itself.

## work-energy   verdict: minor
Physics: Recomputed: KE at 7.67 km/s = 29.4 MJ/kg, PE to 400 km = 3.7 MJ/kg, total 33 MJ/kg; capsule KE = 140.6 GJ, PE at 120 km = 5.9 GJ (4%), 33.6 t TNT; Raptor v_e = 3,207 m/s, P_jet = 3.7 GW, ×33 = 122 GW; work-energy theorem; η = 2x/(1 + x²) and the expansion ṁv_e v + ½ṁ(v_e − v)² = ½ṁv_e² + ½ṁv²; e^(9.4/3.4) = 15.9; 150 MJ vs 33 MJ ≈ 22%. All checked out. Kerolox ~10 MJ/kg and hydrolox ~13 MJ/kg of mixture are right as round figures. Sampled problems right (jet-power 220.6 MW at 100 kN, 450 s; reentry 79.97 GJ; η = 80% at x = 0.5).
Corrections list: not in the list.
Prose: Good; the opening puzzle (10 MJ against 33 MJ) is set up and paid off. The "where does the other half come from" paragraph is the right kind of noticing.
Figures: fine. Both SVGs agree with the text (¾, 0, ½ v_e in the three frames; ṁ dt, v_e dt, F = ṁ v_e).
Fixed by me:
- line 58: the gravitational potential was written −μm/r with μ undefined here (and μ was the wrench's mass in the previous lesson); now −GMm/r.
- line 230: the link for "the best exhaust speed isn't simply the highest one" pointed to `specific-impulse`, which doesn't discuss it; it now says this holds when the energy has to be paid for and links `electric-propulsion`, where the optimal exhaust velocity is derived.
For the editor:
- Line 242, "a lot of it goes into speeding up propellant that's still on board… only part of the energy it was given comes back": that energy ends up in the exhaust too, so listed beside "kinetic energy in the exhaust" it reads like a separate sink. Not wrong, a little loose.
- "15 kg of propellant for each kilogram that arrives in orbit" and the self-check's "per kilogram of payload" treat burnout mass as payload. Real vehicles are worse (Falcon 9: about 520 t of propellant for at most ~23 t of payload). Worth one hedging clause.

## circular-motion   verdict: minor
Physics: Recomputed: 40,075 km / 86,164 s = 465.1 m/s; Kourou 463.2, Cape 408.6 m/s (difference 55); car 8 m/s²; √(gR) = 7.906 km/s, T = 5,063 s = 84.4 min; Ω = 7.292 × 10⁻⁵ rad/s; Ω²R = 0.0339 m/s²; 2Ωv = 0.146 m/s²; the rail derivation of 2mωv and the angular-momentum derivation of the factor 2; 20 g on an 8 m arm = 4.95 rad/s = 47 rpm; 1 g at 100 m = 0.31 rad/s = 3 rpm; Vandenberg 382 m/s. All checked out.
One number: "A real orbit at 400 km is a bit slower (7.67 km/s, 92.6 min)" (line 72). With the R = 6,371 km used in the same think block, the period is 92.4 min; 92.6 min comes from the equatorial 6,378 km. `vis-viva` explains this and uses 92.4; `approximations`, `space-power` and `rendezvous` use 92.6. Not changed; the book should pick one convention or say which radius.
Sampled problems right (centripetal-from-rpm 21.5 g; surface-orbit Mars 3.55 km/s, 100 min; centrifugal-at-pad 22.76 mm/s² at 35°; station 1.38%).
Corrections list: not in the list.
Prose: Good, with sentences a little longer than in the other five (18 words on average). The paragraph on the vertically climbing vehicle (line 150) is dense: inertial-frame picture, two causes, the "rail's two halves" link back and the start of the derivation all in one paragraph. Splitting it before "We can watch the 2 come out" would help.
Figures: The centripetal-acceleration argument (line 47) asks the reader to "sketch it on the circle" with no figure; a small drawing of the two velocity vectors tail to tail and dv pointing to the center would help. The turntable SVG matches the text (counterclockwise, track curves back against the rotation). The latitude SVG matches (Ω R cos φ, 465 m/s).
Fixed by me: nothing.
For the editor:
- 92.6 vs 92.4 min, above.
- Baikonur 45.9° here vs 45.6° in `vectors-kinematics`.
- `centripetal-from-rpm` asks how many g a centrifuge "rider" experiences, and the params reach 21 g (12 m at 40 rpm). The answer ignores the 1 g of gravity, and 21 g isn't something a rider feels and survives. Narrow the rpm range for the rider prompt, or ask about "the end of the arm" only.
- `ground-speed-needed` solution: "the choice of site changes it by a few percent". Rotation as a whole is 3.5–5% of 9.4 km/s; the difference between sites is 1–1.5%. Suggest "by a percent or two".
