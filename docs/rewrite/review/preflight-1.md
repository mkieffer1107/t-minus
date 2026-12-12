# Review: preflight-1

## how-this-works   verdict: minor
Physics: Not a physics lesson. I checked every claim about the app against the code instead. Two tries with credit 1, ½ and 0, and unparseable input not costing a try (`src/app/content/ProblemCard.tsx`). The 2% default tolerance (`src/core/problem.ts`). The 80% pass mark, scored on first exposures only (`state.ts`, `practice.ts`). A repair reinserted two problems later (`index + 3`). The fast track after three straight first-try answers. The rest after a failed practice: two other tasks or 8 h (`RETRY_TASKS`, `RETRY_MS`). The review ladder 1, 3, 7, 16, 35, 75 days (`srs.ts`). One problem per review, a missed review due the next day, implicit credit, the part review. The **Test out** link, the **Write my answer first** button, ⌘K and ⌘B, the sidebar pages, the target date on Contents, export and import on Progress, and Home (the Earth, the ISS ink drawing, a "next" button and a Contents button). All of it checks out apart from the two simplifications I fixed (below). Problem answers recomputed for two variants each (practice-score, review-day 4/11/27, daily-pace): right.
Corrections list: not in the list.
Prose: It reads well. The opening is a real experience and not a tour, the voice is warm without performing, and "I've made it wait on purpose" is the right sort of "I". Two weak spots. (1) The last sentences of the opening, "The rest of this page is how the course arranges that. Along the way you'll meet one of each kind of question…", are a small tour of the lesson. They can be defended on an orientation page. (2) "Finding your way around" is six paragraphs, each opening with a bold page name ("**Home** is…", "**Map** shows…", "**Labs** holds…"). That is the bold run-in-label pattern §3 warns against, and it reads as an inventory. For a tour of the app's UI it may be acceptable. The editor should decide.
Figures: Fine. The review-intervals SVG shows 1, 3, 7 and 16 days, which agrees with the text and with the review-day problem. The figure is introduced before it appears.
Fixed by me:
- "The lesson rests while you do a couple of other things" now adds "(or for eight hours, if that comes first)", to match `RETRY_MS`.
- "Miss a problem and it comes back…" is now "Miss a problem, or need your second try for it, and it comes back…". The code inserts a second look whenever credit < 1, not only after a full miss.
For the editor:
- The `knowledge-graph` paragraph says partial review credit goes to "the lessons underneath". The engine credits only the lessons listed in a lesson's `exercises`, which are not all of its prerequisites. It also doesn't mention that a miss pulls those reviews forward. Acceptable as a simplification. Tighten it if the page must match the engine exactly.
- The Home description ("reviews if any are due and otherwise the next lesson") leaves out retries, lessons in progress and part reviews, which `nextStep` in `Home.tsx` also offers. It is also likely to need updating when the paused Home drawings land (HANDOFF).
- The "Finding your way around" run-in labels (above).
- Not checked: how the app looks. I didn't open the app.

## anatomy-of-a-rocket   verdict: minor
Physics: Recomputed everything:
- Liftoff weight 549 t × 9.81 = 5,386 kN. F/W = 7,607/5,386 = 1.412. Excess 2,221 kN, 2,221/549 = 4.05 m/s² = 0.41 g₀.
- 9 × 845 kN = 7,605 ≈ 7,607 kN.
- Propellant share (411 + 107.5)/549 = 94.4%. Payload 15 to 22.8 t, which is 2.7 to 4.2% of 549 t ("3–4%" is fine).
- Propellant fractions 411/436.6 = 94.1% and 107.5/111.5 = 96.4%.
- Stage 2: 126.5 t × 9.8 = 1,240 kN, and 981/1,240 = 0.79. Below 1 even with no payload (0.90).
- Burn time on the real figures: 7,607 kN/(282 × 9.81) = 2,750 kg/s, so 411 t lasts 149.5 s.
- Density at 17 km is about 0.115 of sea level in the standard atmosphere, so "roughly a tenth" is right.
- The flight timeline (Max-Q T+1:10, MECO T+2:30 at about 70 km and 2.2 km/s, fairing about T+3 min, SECO T+8:40 at 7.8 km/s, landing about T+8:30) matches typical Falcon 9 LEO flights with a droneship landing, and is hedged.

Sampled all seven problems, two variants each. Answers and worked solutions are right. One error of fact, fixed: the text said the stages separate "about three seconds" after MECO "and the second stage's engine lights", which reads as both happening at once. In fact second-stage ignition comes several seconds after separation (on webcasts, about MECO + 8 to 11 s). One wording slip, fixed: the propellant-per-payload solution said "several tens of kilograms", but the payload range 5 to 22 t gives 24 to 104 kg/kg.
Corrections list: not in the list.
Prose: It reads well. It opens on numbers and not a tour, it asks for a guess before the T/W calculation, and the reading of the 0.41 back as "the part of the ratio above 1" is good teaching. The flight section is a timeline of "About T+… is …" paragraphs, which is a little list-like, but a timeline earns it. Two passages need work. (1) The final `:::think` asks the reader to decide "before you look at the table" which part teaches each component, but it sits directly under the table, and the widget has already shown a "Taught in" line for every part. The question can't be done as posed. Rephrase it (for example, as a question about a part the table doesn't list) or move it above the table. (2) The propellant-fraction paragraph (line 114) is dense. It defines the fraction, does two calculations and links forward, all in one paragraph. It would breathe better split after the definition.
Figures: The thrust-weight SVG is right. The left arrows are 150 and 106 px (ratio 1.415) with a net of 44 px. The right arrows are 116 and 147 px (0.789). The right panel is at 6.0× the left scale, as its label says. The labels match the text. The flight-profile SVG times and figures (T+2:30, about 70 km, about 2.2 km/s, T+8:40, entry burn T+6:30, landing T+8:30, "second stage burning, about 6 minutes") agree with the text. The rocket-anatomy widget's data (`src/widgets/preflight/_anatomy-data.ts`) agrees with the lesson: eleven numbered parts, transporter, skin and pull-apart toggles, 3 s separation, 96%/94% fractions, 981 kN, about 2 km/s at staging. No long stretch is without a figure.
Fixed by me:
- MECO paragraph: "About three seconds later the stages separate, and several seconds after that, once the first stage has fallen clear, the second stage's engine lights."
- propellant-per-payload solution: "several tens of kilograms" is now "a few dozen kilograms of propellant, and for a light payload as many as a hundred".
For the editor:
- The final `:::think` can't be done as posed (above).
- In the closing `:::think`, and the table row "Liquid oxygen at −183 °C": −183 °C is the boiling point at 1 atm. Falcon 9 loads densified LOX at about −207 °C. "It's at −183 °C" is not quite right for this rocket. Suggest "colder than −183 °C" or "about −200 °C". I didn't change it, because the widget and the cryogenics lesson use −183 °C too.
- Consider splitting the propellant-fraction paragraph.
- Example "Can the second stage lift itself?" uses g = 9.8 where the rest of the lesson uses 9.81. That's harmless, and it matches the stage2-tw problem.
- burn-time solution: "Some of the propellant is held back for the landing, so the real ascent burn is a little shorter." That's true, but the real MECO is near 150 s mostly because the engines throttle down around Max-Q, which offsets it. Fine as it stands.
