# gnc-2 editor's report

Files: content/11-gnc/06-convex-landing.md, 07-lab-landing.md, 08-booster-recovery.md, 09-entry-guidance.md, glossary-lab-landing.yaml.
After the last edit: `bun run check --lesson` gives 0 errors, 0 warnings for all four lessons, and `bun run check --part gnc` gives 0/0. Every problem in all four lessons was sampled (`sample <id> --n 3`), with no unfilled placeholders and no bad signs. The glossary file was not edited.

## Open items, settled

### convex-landing
1. **Γ had two meanings.** Changed. The derivation (L96–100) now writes the magnitude as $\lVert\mathbf T\rVert$, the lesson's existing notation, in all five places it had Γ: "split into its magnitude ‖T‖", "−‖T‖‖λ_v‖", "H = ‖T‖(1 − ‖λ_v‖/m) + …", "terms without ‖T‖", "linear in ‖T‖". Every other Γ in the lesson is the slack: L284, 286, 288, 290, 292, 294, the figure caption at L296, 301, 304, 312, the rubric at 316–318, 320, 322, 327 and the recap at 375. I listed them with grep and read each one. So "one new variable … Γ" at L284 is now the first Γ the reader meets. The figure and glossary-gnc-2 (`lossless-convexification`) use Γ only for the slack, so they agree. L304's callback ("With the cost charged on Γ … at its full length Γ") still reads correctly against the derivation.
2. **L31, "In about a tenth of a second".** Changed to "In a fraction of a second". The evidence:
   - JPL's August 2013 release: on 30 July 2013 G-FOLD was triggered in flight and computed "in real time" an "on-board calculation of a fuel-optimal trajectory" to a point 2,460 ft (750 m) away.
   - Açıkmeşe et al., AAS 13-386 (read in full from the PDF): the earlier 550/650/750 m flights of 2012 flew trajectories computed before flight, so the July 2013 flight was the first to compute on board.
   - Scharf et al., JGCD 40(2) 2017 (through search summaries; the paper itself is paywalled): the on-board sequence took about 240 ms including the file transfer to the flight computer, and about 100 ms of that was G-FOLD (six time-of-flight solves on a 1.4 GHz payload computer).
   - The ADAPT paper (IEEE Aerospace 2014), as summarized: it ties "~100 ms" to the ~800 m divert of September 2013.

   No source I could reach gives a time for the July flight itself. "About a tenth of a second" fits only the solver part of a later flight, while "a fraction of a second" is supported for July 30 either way.
3. **Thrust written T, where §9 says F.** Left. The SVG figure (`convex-landing-ring-cone.svg`, which I may not edit) labels the thrust "T". The glossary entries in glossary-gnc-2.yaml (another batch) write the vector as T. The lesson ties the two at L41 ("F = ṁ v_e, so a thrust of magnitude ‖T‖"). Renaming in the lesson alone would make it disagree with its figure and glossary. Note for whoever owns landing-guidance: it writes the same limits with **F** and F_min/F_max, and this lesson switches to **T** and ρ₁/ρ₂.
4. **L242, "a solver that hasn't converged isn't an answer".** Changed to "…hasn't given an answer anyone can use". The old sentence equated a solver with an answer; the new one keeps the sentence and the voice.

### lab-landing
5. **L426, open-loop ellipse "roughly 65 × 55 m".** Changed to "roughly 70 × 55 m". I ran the lab's own model (`_landing-disp.ts`) the way the widget does: B = 300, t_go = 20 s, 800 steps, default dispersions, wind 6 m/s. The widget draws a new random seed on every run, so I ran 40 seeds (script: <scratch, not kept>/gnc2-editor/scripts/disp.ts, output: <scratch, not kept>/gnc2-editor/disp40.txt).
   - Open-loop 1-σ semi-axes: 68.6 ± 3.3 m (median 68.1, range 63–79) by 56.2 ± 2.8 m (median 55.8).
   - Open-loop center: 74 ± 4 m short. "Some 70 m" was kept, since it is hedged and inside that spread.
   - Closed loop: median 0.62 × 0.50 m, so "about 0.6 × 0.5 m" stands.
   - Closed loop: 40.6 of 300 landings faster than 2 m/s on average (13.5%), so "about one in eight" stands.
6. **L410/L414: the think block asked for the 3-σ ellipse and answered per σ.** Changed the question to "the 1-σ ellipse" and dropped the now-redundant "per σ" from the answer. The answer's "tens of meters" for open loop is right only at 1-σ: at 3-σ open loop is about 205 × 170 m. The step text and the widget's readout also give the 1-σ ellipse, so question, answer and readout now agree.
7. **L215, depletion-propellant prompt "Now let the mass go down."** Deleted the sentence. It leaned on the problem before it, but the prompt is drawn alone in practice. The rest of the prompt already says "getting lighter as it burns".
8. **L117, ignition-altitude: prompt 1 gives thrust as a percentage, and the shared solution started from kN.** The solution now reads "A thrust of {{F:4}} kN ({{thr}}% of a Merlin's 845 kN) on …". That shows the step for prompt 1 and is true, and harmless, under prompt 2. Checked with `sample`.
9. **L138 and the recap L430: `h = v^2/2(F/m - g)` was ambiguous.** Both are now `v^2/\big(2(F/m - g)\big)`, matching the displayed fraction at L56.
10. **Frontmatter `notes` says "landing-optimizer" (the widget is `landing-optimiser`).** Left. Notes are not shown to readers and are frontmatter I may not change.

### booster-recovery
11. **payload-for-reserve printed an unevaluated fraction.** Added `pert: loss / mr` to `derived` (id, params and answer unchanged). The last line now prints e.g. "about $6.65/50 = 0.13\,\text{t}$ of payload". Across the parameter range it gives 0.17 (mr = 10) down to 0.13 (mr = 60), consistent with the rule block's "1/7 to 1/8".
12. **L44, "on one engine (sometimes starting on three)".** Changed to "on one engine (on some flights three, cut back to one before touchdown)". The evidence:
    - Single center-engine landing burns are the norm (Space Launch Report's Falcon 9 v1.2 data sheet, via search: a single-engine landing burn on the center engine).
    - Three-engine landing burns have been flown (Wikipedia, Falcon 9 first-stage landing tests: JCSAT-14 "a shorter landing burn with three engines instead of the single-engine burns seen in earlier attempts"; flight 26 failed with low thrust on one of three engines in its landing burn).
    - Spaceflight101 (via search summary) says the outer two shut down about 5–6 s before touchdown and the center engine finishes alone.
    - Physics agrees: three Merlins at 40% give about 1,014 kN on a 28 t stage, T/W ≈ 3.7, so the end must be flown on one engine.
    - The order at the start (center first, then the two outer engines, "1-3-1") is reported only in a forum, so the new text says nothing about how the burn starts.

    The glossary entry `landing-burn` in content/11-gnc/glossary-gnc-2.yaml (not mine) has the same "sometimes starting on three". **Report for its owner:** suggest "flown on one engine (on some flights three, cut back to one before touchdown)".
13. **L128, "a first stage has no heat shield".** Changed to "has nothing like a capsule's heat shield". The first reader notes that Falcon 9 carries thermal protection around its engine section; my searches did not settle the details. Either way the hedged sentence is true, and the sentences that follow make the lesson's point unchanged.
14. **Table L68–72 headed "Rough Δv (simulated)".** Left. The sentence before it says these are what the simulation gets. They are a statement about the model, not about what the readout shows, and the first reader reproduced them from the model.

### entry-guidance
15. **Where `lateral-accel` belongs.** Moved it, whole, from the end of "Bank reversals and cross-range" to the end of "Rolling the lift vector", after `glide-bank`; it is now at L119. Its skill, sideways acceleration = (L/D)·(D/m)·sin φ, is taught only in "Rolling the lift vector": the split L cos φ / L sin φ at L46 and the example's L/m = (L/D)(D/m) and 8 sin 60° = 6.9 m/s². "Bank reversals" only uses the 6.9 and teaches no part of the computation. `sample` now reports the section as rolling-the-lift-vector.
16. **Where `why-reverse` belongs.** Kept the first reader's move: it stays at the end of "Bank reversals and cross-range". Prompt 2 is wholly about reversals and their trigger, and prompt 1's core (|φ| for range, the free sign for cross-range) is also taught there. The drag-profile mention is a "(Bonus)" rubric line and an "for example" clause in the solution.
17. **The symbol D: force before L186, deceleration after.** In the moved `lateral-accel` the solution wrote (L/D)·D with D the deceleration, right next to the example's (L/D)·(D/m) with D the force. It now writes $(L/D)(D/m)$ and $\frac{L}{D}\cdot\frac{D}{m}\sin\varphi$ (L137, L139), in step with its new section. The numbers it prints are unchanged. Everything else that says "drag deceleration" says so in words. Left as is.
18. **L134 "A capsule can steer a few tens of kilometers" (and the glossary `cross-range`, not mine, which says the same).** Left. The two agree; it is hedged; and it is of the right order for what capsule guidance is used for (Curiosity's 20 × 7 km ellipse in this lesson). My searches found no published capsule cross-range figure to replace it with. The first reader's rough upper bound for L/D = 0.3 (about 100 km) is a theoretical maximum, not what is flown.

## Problems moved
- entry-guidance `lateral-accel`: "Bank reversals and cross-range" → end of "Rolling the lift vector".
- Confirmed the first reader's moves: lab-landing `loss-terms` (to "By optimization") and entry-guidance `why-reverse` (to "Bank reversals and cross-range").
- Every other problem in the four lessons sits in the section that teaches it; checked one by one: 6 in convex-landing, 7 in lab-landing, 6 in booster-recovery, 5 in entry-guidance.

## Other checks (BRIEF2 §3–6)
- Prose pointing at problems: none in the four lessons. The only problem text leaning on another problem was the depletion-propellant prompt (item 7).
- Symbols outside math: none. I scanned objectives, rubric lines, step titles, table cells, captions and glossary `short`s for `_`, `^` or TeX outside `$…$`; the only hit is frontmatter `notes`, which readers never see. No `## ` heading has a symbol.
- Several prompts, one solution: ignition-altitude fixed (item 8). landing-dv-gravity, why-lossless, convex-for-flight, heating-cut, choose-recovery, glide-bank, lateral-accel and why-reverse read right under each prompt.
- Negative values: only guidance-command has signed parameters. Its solution prints x as −x and wraps v_x and v_z in parentheses; checked on samples.

## Left, with reason
- Frontmatter `notes` spelling "landing-optimizer" (item 10): frontmatter I may not change.
- glossary-gnc-2.yaml `landing-burn` "(sometimes starting on three)": another batch's file. Suggested text in item 12.
- T versus F (item 3): changing it needs the SVG and the other batch's glossary changed together.
