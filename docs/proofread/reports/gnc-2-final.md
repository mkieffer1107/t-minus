# gnc-2: finishing pass

Files: `content/11-gnc/06-convex-landing.md`, `07-lab-landing.md`, `08-booster-recovery.md`, `09-entry-guidance.md`, `glossary-lab-landing.yaml`, and the drawings `convex-landing-ring-cone.svg`, `booster-recovery-*.svg`, `entry-guidance-*.svg`. Lines are as the files stand at hand-back. "Variants" are the parameter combinations `arith.ts` enumerates.

## convex-landing

**Consistency findings applied**
- Thrust symbol (`notation-across` N1, `notation-within` N5, the lighter path of RULINGS). L41 now says once: "In this lesson I'll write the thrust vector as **T**, the way the papers on this method do, so its size ‖T‖ is the F of the other lessons." Problem `landing-dv-gravity` writes ‖T‖ in its prompt and in both lines of its solution, and the prompt says in words what the integral is ("the integral of thrust over mass"), since the problem is also drawn alone in practice. $\hat{\mathbf z}$ and $z = \ln m$ are left, as ruled. The drawing already used T.
- Merlin's 338 kN: this lesson quotes no Merlin number. Nothing to do.

**Edits of the last pass**: all nine re-read in place, all right. None repaired.

**Printed arithmetic, problems**

| Problem | Printed before | Printed now | False variants before → now |
|---|---|---|---|
| `switch-time` | t₁ from three-figure v₁ and a₁: "(31.0 − 15)/1.81 = 8.83" (it is 8.84) | v₁ to five figures and a₁ to four, "≈", with a sentence saying why the extra figures are there | 207 of 336 → 0 |
| `optimal-vs-gentle` | propellant from three-figure times: "(12,000 × 12.4 + 30,000 × 1.67)/2452 = 81.4" (it is 81.1); same for the gentle landing | times to four figures, "≈"; $v_e = 250 \times 9.807 = 2452$ is now shown (the prompt gives only $I_{sp}$) | 88 and 30 of 336 → 0 |
| `optimal-vs-gentle`, last line | "costs 63.6 kg more" under "99.1" and "163", which differ by 63.9; off by more than one unit in 126 variants | the subtraction itself, "162.63 − 99.08 = 63.6 kg" | 202 of 336 → 0 |

**Printed arithmetic, worked example** (L137–161): the times were 6.5 s and 6.1 s, from which the propellant comes to 106 kg, not the 107 printed. They are now 6.51 and 6.11 s, with v₁ and t₂ worked out in the line. "1,700 × (9.81 + 1.125) = 18.6 kN" was a product in newtons set equal to kilonewtons; now "= 18,590 N", which also makes the next line true (18,600 gave 203 kg, not 202).

**Also fixed**
- L256: "Only the hole spoils the convexity" → "Of all the limits, only the hole spoils the convexity". The changing mass spoils it too, and the lesson deals with that two sections later.
- `optimal-vs-gentle`, hint 2: "$v_d^2/2h$" → "$v_d^2/(2h)$".

Checked and right: the figure's numbers (best feasible $t_{go}$ 15 s at +16.7%, 20 s at +47.5%), the quadratic, the gravity losses, the formula for v₁, the drawing against its caption and alt text.

Left: nothing.

## lab-landing

**Consistency findings applied**
- Ignition height (`notation-across` N18): written $h_{ign}$ everywhere it stood as a bare $h$: both displays before the simulator, the energy answer, "the two formulas are really one", the solution of `ignition-from-start`, the opening of "A booster that gets lighter" and the recap. The figure's own labels already said $h_{ign}$. The coordinate $z$ of the simulator stays, as ruled.
- Tilt limit (`consistency-vehicles`, small items): L35 now says "here the thrust may point at most 30° from vertical", and that the control lab's position loop never asked for more than 15° (`THETA_MAX` in `_hopper-sim.ts`), with the reason the two differ (that pad was 20 m away, this one is 200 m).
- Merlin's minimum thrust stays 338 kN (ruling), so "about 1.15" stays.

**Edits of the last pass**: all twelve re-read in place, all right. The moved `loss-terms` sits after the text that explains every term of the loss. One sentence they had touched (the solution of `ignition-altitude`) was rewritten for the arithmetic below.

**The simulator's numbers.** I ran `_landing-model.ts`, `_landing-opt.ts` and `_landing-disp.ts` (WebAssembly, as the page does) for everything the text quotes. All of it is right:
- Stages 1 and 2: 1,581 m, coast 919 m, 241 m/s; at 70% the constant-mass burn runs dry; with depletion it stops 99.6 m up and hits at 44.2 m/s; corrected 1,514 m, 67 m lower, 3.68 t against 4.01 t.
- Stage 3: 15 s fails, 17 s is the first that lands (151.6 kg), 30 s lands with 235 kg, Late divert fails from 25.5 s up by touching down short.
- Stage 4: converged after 2,145 steps, 146.4 kg at 15.47 s, low phase 56 to 70% with the tilt at 30°; 152.8 kg with $t_f$ fixed at 17 s; Gentle 40 then 100%; Late divert 92, 61, 100% and 142.5 against 143.0 kg; weight 0: 146.7 kg; weight 1,000: 143.0 kg, 0.8 m off at 1.75 m/s. Started from a perfect 40 → 100% step at three different switch times it returns to 146.2 to 146.7 kg.
- Stage 5, on 6,000 landings: closed loop 0.60 × 0.50 m, 12.7% faster than 2 m/s (one in eight); open loop 68 × 56 m, 73 m short.

**Printed arithmetic, problems**

| Problem | Printed before | Printed now | False variants before → now |
|---|---|---|---|
| `ignition-altitude` | "549.3/32 = 17.16"; "150²/(2 × 6.034) = 1865" | "65% × 845/32 = 17.164", the deceleration to three decimals, "≈" on the last line; "845.0 kN" → "845 kN" in the prompt too | 112 and 620 of 1,872 → 0 |
| `burn-time-propellant` | "633.8/28 − 9.81 = 12.82", "180/10.94 = 16.4", "845.0 × 10³/(282 × 9.807) = 305.6" | "75% × 845/28 − 9.81 = 12.824", "≈" and four figures for the burn time, the thrust in newtons (633,750), 9.8067 | 55, 36 and 121 of 847 → 0 |
| `burn-time-propellant`, last line (the scanner skips it) | flow × three-figure burn time "=" a four-figure mass, up to 16 kg off | four-figure burn time, "≈", mass to three figures | 819 of 847 → 0 |
| `depletion-propellant` | "282 × 9.807 = 2765" (it is 2766), "700 × 10³/2765 = 253.1", "253.1 × 11.21 = 2838" | "282 × 9.8067 = 2765.5", the flow from that, "≈" and three figures for the mass; "about 290 kg less" instead of a three-figure difference | 2,970, 1,584 and 1,617 of 2,970 → 0 |

`ignition-from-start`, `guidance-command`, `loss-terms` and `why-bang-bang` were right. One derived value added for display (`Fn`, the thrust in newtons).

**Printed arithmetic, prose**: "241²/(2 × 18.36) = 1,581 m, the same height" → "= 1,582 m, the same height but for the rounding".

**Also fixed**
- Stage 5 told the reader to raise the wind to 15 m/s "and see what changes", and never said what does. Four sentences added after the results, from the 6,000-landing run (59% land; 28% reach the pad too fast; 13% miss by more than 3 m, down to 3% if the tilt limit is lifted to 60°).
- `depletion-propellant`: "and go round:" → "and repeat:".

Left: nothing. (Frontmatter `notes` says "landing-optimizer" where the figure's name is `landing-optimiser`; readers never see it.)

## booster-recovery

I re-ran the figure's simulation (`_gnc2-recovery.ts`), both landings, entry burn on and off, and checked every number the text takes from it.

**Consistency findings applied**
- Landing burn (`consistency-vehicles` 10, `falcon-recovery` D2; ruling: about 300 m/s, four or five kilometers up). After "from about 1.4 km/s to about 0.4 km/s with the engines off" the text now says that the simulation holds the drag coefficient fixed, and that a real booster is down to about 0.3 km/s when its landing burn lights.
- Entry burn (24, D3). Recap: "entry (about 0.25–1 km/s)" → "entry (a few hundred m/s to about 1 km/s)". Under the table of simulated Δv: a real return to the launch site spends nearer 0.5 km/s on it. The simulated 251 m/s stays in the table, which is headed "simulated".
- Peak heating: "come tens of kilometers up … long before the landing burn lights" → "come ten to twenty kilometers up, during the unpowered fall, and the landing burn lights only in the last four or five". In the simulation: peak pressure at 11.3 and 9.7 km, peak heating at 17.4 and 14.9 km, 6 to 24 s before the landing burn, which is not long.
- Legs and fins: the 41 t was said to include them, but our 25.6 t dry mass already does (`staging` says so). Now: some of the 5.3 t isn't the reserve's doing, because the expendable flights behind the 22.8 t leave them off.
- Payload per metric ton: the rule said "1/7 to 1/8", while the problem under it gives 1/6 at 10 t. Now "1/6 to 1/8 …, the first few metric tons the most" (1/5.9 at 10 t, 1/7.9 at 60 t).
- Tower catch: "within a few meters of a pair of arms" and "to within meters" → about a meter, as in `starship-flight`.
- Total Δv: 9,245 under 5,500 and 3,744 → 9,244, as the capstone now has it, and 3,130 → 3,129.

**The figure editors' optional sentence** (after "four- to fivefold"): taken, for the ship landing only, where it is true: without the entry burn the stage is still doing about 1.7 km/s when the landing burn lights (1,678 m/s at 11.9 km) and hits at about 180 m/s (176). The next paragraph opened "That matters a great deal", which would now point at the crash, so it reads "The heating matters a great deal".

**Edits of the last pass**: all seven re-read in place, right. One extended: `payload-for-reserve`'s last line (below).

**Printed arithmetic, problems**

| Problem | Printed before | Printed now | False variants before → now |
|---|---|---|---|
| `boostback-propellant` | "e^{1742/2950} = 1.81" (it is 1.805), too coarse to give the mass on the next line | four figures, "≈" | 80 of 4,224 → 0 |
| `body-lift-divert` | "½ × 1.18 × 35² = 721" (it is 723); "353 m ≈ 0.353 km" | acceleration to four figures, "≈ 721 m = 0.721 km" | 31 of 108 → 0 |
| `payload-for-reserve` | "e^{(5500 + 178)/3413} = 5.280" (it is 5.279); "17.7 t", then "5.05 t less" than 22.8 | "3,413 ln(134.3/26.8) = 5500.6" now shown, loss and mass ratio to four figures, "≈"; payload to four figures, so 22.8 − 17.75 = 5.05 | 11 of 11 → 0 |

**Printed arithmetic, prose**: "565.6/2.90 = 195.2" (it is 195.0) → "565.6/2.897"; "3,413 ln(134.3/26.8) = 5,500" → "≈"; "½ × 2 × 60² ≈ 3.6 km" → "= 3,600 m = 3.6 km".

**Also fixed**
- Opening: "The expensive maneuvers happen minutes earlier, around 100 kilometers up" → "earlier, 40 to 100 kilometers up". The passage is about the ship landing, whose one expensive burn runs from 55 to 38 km, a minute before the landing burn.
- "heading steeply down" → "heading down at about 30°" (simulated: 23° at 100 km, 32° at 55 km).
- "the engines are off for a minute or more" → "for about a minute" (46 to 48 s simulated, 49 and 51 s flown).
- "the wrong way round" → "the wrong way around".

Both drawings rendered and compared with text, caption and alt: right, not edited. One derived value added for display (`dv2s`).

Left: the finding's optional `require: mf > 34` for `boostback-propellant`. `require` may not be changed, and the problem never claims that its stage lands.

## entry-guidance

**Consistency findings applied**
- Speed is $v$, not $V$ (`notation-across` N4): all 68 capital V's inside formulas, and the label and `<title>` of `entry-guidance-bank.svg` with the alt text that repeats it. The names nobody sees (`{{V}}`, `{{V0}}`, `{{Vf}}`) are left, as the finding says.
- The same ruling changes the symbols the learner reads and types in `range-constant-drag`: `V0`, `Vf` → `v0`, `vf` in `vars`, prompt, `answer`, `answerTex` and solution. It is the same expression. I ran the app's checker on it: three ways of writing the right answer pass, a missing factor of 2 fails, and `V0` typed out of habit gets the message that lists the problem's symbols.

**"A capsule can steer a few tens of kilometers"** (L160; the coordinator's note, and `gnc-1-editor`). Now: "A capsule returning from orbit can steer a few tens of kilometers, or more than a hundred with an $L/D$ of 0.3." The wording offered was "a little over a hundred". I wrote "more than", because the numbers don't support "a little":
- The closed form for a glide gives 110 km at an L/D of 0.3.
- A point-mass entry I integrated (7.83 km/s at 120 km, −1 to −2.5°, bank held to one side down to 10 km) reaches at most 141 to 161 km, and 73 to 87 km at an L/D of 0.2.
- The gnc-1 editor had 120 to 150 km. The glossary's `cross-range` says "over a hundred", which agrees.
- I found no published figure for a capsule coming back from low orbit.

**Edits of the last pass**: three (`lateral-accel` moved, `why-reverse` moved, $(L/D)(D/m)$ in the solution), all right. Both problems sit where their skill is taught, and no prose points to their old places.

**Printed arithmetic**: all five problems and the body were true in every variant, before and after. Two lines made cleaner: "6,000²/6.441×10⁶" → "6,000²/(6.441×10⁶)", and "½ × 6.9 × 60² ≈ 12 km" → "≈ 12,400 m, about 12 km".

**Also fixed**: "the other way round" → "the other way around".

Both drawings rendered and compared with text, caption and alt. `entry-guidance-corridor.svg` is right and unchanged.

Left: nothing.

## glossary-lab-landing.yaml

Two entries, read against the lesson: right, no edit.

## The batch as a whole

- After the last edit, `bun run check --part gnc` gives 0 errors, 0 warnings. No id, heading, level, unit, `params`, `cases` or `require` was changed; the one `answer` line changed is the renaming above.
- 18 findings name a file of this batch. 11 changed it. The other seven need nothing here, because these lessons are already the side that is right or the ruling keeps the number: Merlin's 338 kN, Vandenberg, the 28 t stage at separation (two findings), the ascent lab's cutoff speed, 296 against 300 s, and the Shuttle's peak deceleration.
- Lessons not finished: none.

**Wanted in a file that isn't mine** (`content/11-gnc/02-inertial-navigation.md`, gnc-1, L353, still there at hand-back): "Go back to the drift figure on the previous page and switch on GPS aiding" → "Go back to the drift figure in the previous section and switch on GPS aiding".
