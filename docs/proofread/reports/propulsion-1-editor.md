# Editor's report: batch propulsion-1

Files: content/03-propulsion/01-thrust.md … 06-compressible-flow.md, glossary-prop-1.yaml, glossary-prop-2.yaml.
(Written as I go; each lesson section is filled in after its check passes.)

## Cross-part items (settled the same way as propulsion-2 and -3, in my files only)

1. Molar mass is `$\mathcal{M}$`. specific-impulse and compressible-flow already used it everywhere. glossary-prop-2 still had plain `M` in two entries (see glossary-prop-2 below).
2. Storable (hypergolic) vacuum $I_{sp}$ "about 310 to 330 s". specific-impulse (text, table) and glossary-prop-1 already said 310–330. glossary-prop-2 `hypergolic-propellant` said "around 300 to 330 s" (fixed below).
3. Solid vacuum $I_{sp}$ "about 265 to 295 s". specific-impulse table, recap and glossary-prop-1 (two entries) said 265–290 / ≈ 270 (fixed below). This matches solid-hybrid's table (≈ 265–295 s). Evidence that 295 is a fair top: solid upper stages with vacuum nozzles reach the low 290s (Vega's Zefiro 9 third stage, about 293 s, per its Wikipedia entry); the Shuttle SRB, 268 s, is the low end.
4. RL10. AUTHORING §9: RL10 (Centaur) ≈ 450 s. L3Harris data sheet: RL10A-4-2 451.0 s and RL10C-1 449.7 s (Atlas V Centaur), RL10B-2 465.5 s (Delta IV upper stage). The specific-impulse opening table credited "about 465 s" to "Centaur and Delta IV upper stages"; it now says which is which (see specific-impulse below).

## thrust
Open items:
- line 61 "has got us to within a few percent" (left by the first reader as British usage): fixed to "has gotten us". In American English "has got" means possession or obligation; for "has brought us" the form is "has gotten" (the course writes American English, AUTHORING §3 rule 13).
- line 386 "those two subjects [propellant chemistry and nozzle design] take up half of this part of the course": false. The lessons on them (specific-impulse, compressible-flow, nozzle-flow, nozzle-performance, combustion) are 5 of 17 lessons and 201 of 682 minutes (29 %); even adding solid-hybrid it is 35 %. Now "take up several lessons later in this part of the course".
Problems moved: none. All eight sit in the section that teaches them (`pushes-against` and `throttled-at-sea-level` checked: the atmosphere's sign and the $p_a A_e$ penalty are taught in their sections; `effective-exhaust-velocity` and `burn-duration` after the recap belong to the last section, which teaches $v_e = F/\dot m$).
Prose pointing at problems: none. Symbols outside math: none. Several prompts: `momentum-thrust`, `thrust-equation`, `pushes-against`, `effective-exhaust-velocity` read right under each prompt. Negative values: `thrust-equation` prints a negative $p_e - p_a$ only as the leading factor ("−21.3 × 0.7"), and the sum is already "Fm + (Fp)", so nothing prints ambiguously.
Check: `bun run check --lesson thrust` 0 errors, 0 warnings.

## rocket-equation
Open items: none were left. 
Problems moved (all six sat after the recap, at the end of "A real stage", which teaches only a stage with payload):
- `mass-remaining`: A real stage → From one throw to a whole burn (where $m = m_0 e^{-\Delta v/v_e}$ is derived, and $v_e$ "plays the part that the time constant played" in the ODE lesson).
- `doubling-dv`: A real stage → Reading the equation (the think block there does exactly this: twice the $\Delta v$ squares the mass ratio).
- `thrust-does-not-matter`: A real stage → Reading the equation ("Look first at what isn't in it. There's no thrust…").
- `propellant-for-dv`, `mass-ratio-symbolic`, `half-dv-propellant`: A real stage → What the logarithm costs (inverting the equation, $m_0/m_f = e^{\Delta v/v_e}$ and the propellant fraction $1 - e^{-\Delta v/v_e}$; `half-dv-propellant` is that fraction at half the $\Delta v$).
- `stage-with-payload` stays: it is the Falcon 9 example's skill.
Moves verified by script: the eight blocks are byte-identical and the prose is unchanged apart from position.
Several prompts, one solution:
- `thrust-does-not-matter`: the solution said "so both spacecraft end up with the same change in velocity", but only the second prompt has two spacecraft; the first is a friend's claim about "a bigger engine". Now "so a big engine and a small one with the same exhaust velocity give the same change in velocity, as long as they use up the same fraction of the vehicle" (the lesson's own condition, line 139 of the original). Rubric line "Both burns therefore give…" → "A high-thrust burn and a low-thrust burn therefore give…".
Other fix:
- `mass-remaining` solution: ‘with $v_e$ as the "decay constant"’ → ‘with $v_e$ in the role of the time constant’. A decay constant is the rate $\lambda$ in $e^{-\lambda t}$, which here would be $1/v_e$; $v_e$ is the counterpart of $\tau$, and the section itself says so ("The exhaust velocity plays the part that the [[time-constant]] played there").
Check: 0 errors, 0 warnings; `sample` shows each problem in its new section.

## specific-impulse
Open items:
- line 39 (opening table) RL10 "about 465 s" for "Centaur and Delta IV upper stages": the cell now reads "about 450 s on Centaur, 465 s on Delta IV" (AUTHORING §9 and the L3Harris data sheet: RL10A-4-2 451.0 s, RL10C-1 449.7 s on Atlas V's Centaur; RL10B-2 465.5 s on the Delta IV upper stage). "The two hydrogen engines are well ahead…" still reads right.
- line 402 (families table) "RL10 (≈ 465)" → "RL10 (≈ 450–465)", for the same reason.
- line 54 "We worked that out in where thrust comes from … each kilogram of propellant is worth $v_e$ newton-seconds": the thrust lesson's body never says that (only the solution of its practice problem `burn-duration` does), so the reference pointed at something a reader may not have seen. Now "What we found in [where thrust comes from](lesson:thrust), that an engine's thrust is $F = \dot m\,v_e$, is all we need to answer it." The thrust lesson does end on $F = \dot m\,v_e$ (its recap: "$v_e = F/\dot m$ folds both terms into one number, so that $F = \dot m\,v_e$"), and the paragraph goes on to derive the per-kilogram impulse from it.
- line 388 "and so do the Proton launcher, the Space Shuttle's orbital maneuvering engines and most spacecraft": present tense for the retired Shuttle. Now "and so have …", which is true of all three whatever their status.
Cross-part:
- solid vacuum $I_{sp}$: table 265–290 → 265–295; recap "solids ≈ 270" → "solids ≈ 265–295" (the recap already gives ranges for kerolox, methalox and electric). The density-impulse table keeps 270 s as its one representative solid (270 × 1.8 ≈ 490), which lies in the range.
- storable 310–330: already so in text, table and (as ≈ 320) recap. Molar mass: already $\mathcal{M}$ throughout.
Problems moved:
- `fixed-volume`: Thrust versus efficiency (after the recap) → The volume of propellant. It fixes the tank volume and converts it to propellant mass with the bulk density, and its solution ends "which is what the density impulse measures"; both are taught in that section. Verified: blocks byte-identical, prose unchanged.
Other fixes:
- `tank-volume` `unit: m^3` printed "m^3" beside the answer box and in the verdict; now `m³`, the course's convention (every other unit with a power in the propulsion part uses the Unicode superscript). The unit is display-only (src/core/problem.ts uses it only in text).
- `isp-solid-motor` hint "the difference between the two weighings" → "the two masses": the second prompt gives the masses without any weighing.
- `why-not-ion` (two prompts: an ion thruster, or a hydrogen first stage; one rubric shown under "A complete answer mentions"): each rubric line now says which question it belongs to ("For the ion-engine question, …", "For the hydrogen question, …", "(Bonus, for the hydrogen question) …"), the same kind of label other lessons put on such lines (supersonic-shocks "For the peak near Mach 1, …", cryogenics "(For the second prompt) …", antennas "(For the array and the 70 m dish) …"). The solution was already split under bold labels for the two cases.
Left: the frontmatter `notes` still say "solids ~250-280 s" (author notes, not shown to the reader, and frontmatter is outside what I may change).
Check: 0 errors, 0 warnings.

## delta-v-budgets
Open items:
- line 265 (budget table) total "≈ 9.2–9.8" while the rows, at their ends, add to 8.51–9.77: fixed to "**≈ 8.5–9.8**". Evidence beyond the arithmetic: Humble, Henry and Larson, *Space Propulsion Analysis and Design* (1995), Table 2.10, as reproduced in Georgia Tech AE4451 "Vehicle Acceleration" (seitzman.gatech.edu/classes/ae4451/vehicle_acceleration.pdf): gravity 1.15–1.58, drag 0.04–0.16, steering 0.03–0.36, rotation 0.35–0.41 km/s, matching the lesson's rows, and "ascent varies between 8.8 and 9.3 km/s for these selected launch vehicles" (Delta 7925 8.81, Shuttle 9.09, Ariane 44L 9.14). So a floor of 9.2 is contradicted by the published vehicles, and the sum of the rows contains all of them. The case column (9.4), the text's "about 9.4 km/s" standard and the recap are unchanged.
- problem `hover-time` (the test rocket hovers on Earth, the Moon or Mars): the reader met the course's test rocket in newtons-laws, with these same masses, "an engine rated at 30 kN that throttles between 40% and 100%", and was told there that near empty "it can't hover at all". This problem has it hover to empty tanks, which needs 6.5–12 % of its 30 kN on the Moon, 15–28 % on Mars and down to 39 % on Earth. Added to the prompt: "(Ignore any lower limit on its throttle.)" No parameter or answer changed.
Problems moved:
- `hover-time`: The Δv map (after the recap) → Gravity loss. Its solution says "This is gravity loss and nothing else", and the section's own text says "A rocket hovering just off the pad burns propellant at a great rate and gains no speed at all"; the equation it needs is the section's think block with $dv/dt = 0$.
- `why-not-high-twr`: Drag and steering → Thrust and the burn time, which lists exactly its three reasons ("If thrust is the cure, why not fit enough engines for ψ = 5 … There are three things against it … Launch vehicles settle on … about 1.2 to 1.5").
Verified: blocks byte-identical, prose unchanged. The lesson now ends with its recap.
Several prompts, one solution:
- `why-not-high-twr`: the solution opened "Doubling the engines would roughly halve the first stage's burn time…", a detail of the second prompt only. Now "More engines would shorten the first stage's burn, and with it the stage's share of the gravity loss: doubling them roughly halves both." The rubric already read right under both.
Check: 0 errors, 0 warnings.

## staging
Open items:
- line 38 "Every launch vehicle that has ever reached orbit does this [stops carrying a tank when it is empty]": false for the first Atlases. Atlas was a "stage-and-a-half": its booster engines were dropped about two minutes into the flight, and the sustainer went on, with the single set of tanks, sometimes into orbit (SCORE in 1958 put the whole Atlas B in orbit; the Mercury-Atlas sustainers reached orbit with the capsule). Sources: Wikipedia "SM-65 Atlas" and the ASME landmark brochure "Atlas Launch Vehicle". Now "Nearly every launch vehicle that has ever reached orbit does this" (one word).
Problems moved:
- `one-versus-two`: Serial and parallel staging (after the recap) → Dividing the work. It compares one stage with two equal stages through $\pi_\text{total} = \big((e^{-\Delta v/(N v_e)} - \varepsilon)/(1-\varepsilon)\big)^N$ at $N = 1, 2$, the formula that section derives; nothing in the serial/parallel section bears on it. Verified: blocks byte-identical, prose unchanged. The lesson now ends with its recap.
Several prompts, one solution:
- `who-gets-more` (prompt A: a kerosene first stage under a hydrogen upper stage, "say why the answer isn't obvious"; prompt B: why upper stages usually take more than half the $\Delta v$). Under prompt B the solution's second paragraph spoke of "the hydrogen case" and "why it isn't obvious", which that prompt never raised, and two rubric lines belonged to one prompt each. Solution: "Put a hydrogen upper stage on a kerosene first stage and the two effects pull in opposite directions, which is why that case isn't obvious. The hydrogen stage has 50% more exhaust velocity (450 s against about 300 s) but a heavier structure ($\varepsilon$ of 0.10 against 0.07)…" (the numbers are prompt A's own). Rubric lines 2 and 3 now begin "For the general question, …" and "For the kerosene-and-hydrogen question, …".
Check: 0 errors, 0 warnings.

## compressible-flow
Open items:
- problem `stagnation-temperature`, printing "216.7 × (1 + 0.2 × 2²) = 390.0" (and "288.2 × …" for sea level): the static temperatures are now printed with `{{T:5}}` in both prompts and in the solution. Confirmed with src/core/format.ts and `sample`: 216.65 → "216.65", 288.15 → "288.15", 221.6 → "221.60" (a five-figure spec keeps the trailing zero; the value is the stored one, so nothing is false). The line now reads "216.65 × (1 + 0.2 × 2²) = 390.0 K", which is right (389.97). The parameters and the answer are unchanged.
- hydrolox molar mass 13 g/mol here (problems `sound-speed`, `maximum-exhaust-speed`) against "about 14 g/mol" in specific-impulse: left, both right. Without dissociation, hydrogen–oxygen exhaust is 14.1 g/mol at O/F 6.0 (the RS-25's) and 13.1 g/mol at O/F 5.5 (an RL10's), and dissociation lowers both; nozzle-performance (line 83) gives "about 12 to 14 g/mol". The 13 is a `cases` value, so changing it would change answers, which the brief does not allow.
- line 51 "On a stretched string it's √(T/μ), the tension over the mass per meter": left. It is defined in the same sentence, it is the standard form, and it sits in a sentence about strings before any temperature appears in that paragraph.
Problems moved:
- `maximum-exhaust-speed`: When density is no longer constant (after the recap) → Stagnation conditions. It is $h + v^2/2 = h_0$ taken to $T = 0$ ($v_\text{max} = \sqrt{2c_pT_0}$), next to `speed-from-enthalpy`, the same skill in symbols; nothing about compressibility.
- `why-bernoulli-fails`: When density is no longer constant → Pressure and density along the flow. Its chamber prompt (chamber values are stagnation values; friction lowers $p_0$ and leaves $T_0$) is taught only there (lines 210 and 224), and its Bernoulli prompt is answered there too, in the example's closing paragraph ("the speed that Bernoulli couldn't account for comes out once the gas is allowed to cool", with the power $\gamma/(\gamma-1) = 6$ that its solution's "six times the $p/\rho$" uses). The old section teaches only when the constant-density assumption is safe, and nothing of the chamber prompt.
Verified: blocks byte-identical, prose unchanged. The lesson now ends with its recap.
Several prompts, one solution:
- `stagnation-temperature`: the solution opened "Seen from the vehicle, the air … is stopped at the nose", but the second prompt has no vehicle. Now "Air brought to rest reaches its stagnation temperature. That's what happens on the nose of a vehicle flying at Mach $M$: seen from the vehicle, the air comes at it at Mach $M$ and stops there." The closing sentence about "the vehicle's skin" then reads right under both.
- `why-bernoulli-fails` (Bernoulli prompt / chamber prompt): rubric lines now begin "For the Bernoulli question, …" (two) and "For the chamber question, …" (two); the solution's two paragraphs begin "**Bernoulli's equation.**" and "**The chamber.**", as `why-not-ion` does.
Check: 0 errors, 0 warnings.

## glossary-prop-1.yaml
Open items: none were left.
Cross-part fixes:
- line 82 `specific-impulse` long: "solids 265–290 s" → "solids 265–295 s".
- line 100 `propellant-combination` long: "solid composite 265–290 s" → "265–295 s" (its "storable hypergolics 310–330 s" was already right).
Checked and left: molar mass is already $\mathcal{M}$ (line 307, speed of sound); the `aka: ["M"]` of Mach number is right. `aka` values print as plain text, so `aka: [Isp, "I_sp"]`-style lists are left alone (AUTHORING §6 uses that very form).

## glossary-prop-2.yaml
(The file is mine; its entries serve lessons 09–12, which are propulsion-2's. I changed only what the three cross-part items require.)
- line 43 `hypergolic-propellant` long: "around 300 to 330 s" → "about 310 to 330 s" (item 2; combustion's table and electric-propulsion's now say 310–330 as well).
- line 63 `fuel-rich` long: "$\sqrt{T_c/M}$" → "$\sqrt{T_c/\mathcal{M}}$" (item 1; nozzle-performance line 83 writes it so).
- line 187 `autogenous-pressurization` long: "($m = pVM/R_uT$)" → "($m = pV\mathcal{M}/(R_u T)$)" (item 1; the parentheses also remove the reading $(pVM/R_u)\,T$, and match the turbopumps lesson's form).
Left: injector "$-\delta p_c/(2\Delta p_\text{inj})$" and radiative "$(q/\varepsilon\sigma)^{1/4}$" (conventional notation, already in math).
Not mine: during my session someone else changed line 119 (`full-flow-staged-combustion` short, "takes all the fuel … all the oxygen" → "takes nearly all …"). I left it as it is; it is defensible (Raptor taps a little propellant for tank pressurization) and it was not my edit.
Check: `bun run check --part propulsion` 0 errors, 0 warnings.

## Items about files outside my batch (listed, not touched)
- Units with a caret still print literally: content/09-control/05-lab-pid-tuning.md:274 `unit: m/s^3`, content/09-control/13-lab-tvc-hopper.md:106 `unit: 1/s^2`, content/11-gnc/07-lab-landing.md:282 `unit: m/s^2`. (The circular-motion and optimization ones I noted earlier have since been fixed by their editors.)
- The cross-part figures are now consistent everywhere in the part, as far as I can grep: combustion's table (310–330 storable, 265–295 solids), glossary-prop-3 (265 to 295 s), electric-propulsion (≈ 310–330 s), engine-cycles (RL10 "450 to 465 s, depending on the version"), and no plain-$M$ molar mass left in combustion or turbopumps.
- specific-impulse's frontmatter `notes` say "solids ~250-280 s" (author notes, never shown; frontmatter is outside what the brief lets me change).

## What I left, with reasons (summary)
- compressible-flow: hydrolox 13 g/mol in problems vs 14 g/mol in specific-impulse (both right for different mixture ratios; the 13 is a `cases` value). The string's $\sqrt{T/\mu}$ (defined on the spot).
- Nothing else left open.

## Totals
- Open items from the first reader: 13 (thrust 2, specific-impulse 3, delta-v-budgets 2, staging 1, compressible-flow 3, glossary-prop-2 2). Fixed 11; left 2 with evidence (hydrolox 13 vs 14 g/mol, both right; the string's $\sqrt{T/\mu}$).
- Cross-part items: settled in specific-impulse (RL10 in both tables; solids in table and recap), glossary-prop-1 (solids, two entries), glossary-prop-2 (storable, one entry; $\mathcal{M}$, two entries). Storable 310–330 and $\mathcal{M}$ were already right in the lessons.
- Problems moved: 12 (rocket-equation 6, specific-impulse 1, delta-v-budgets 2, staging 1, compressible-flow 2).
- Other fixes: 9 (`tank-volume` unit m³; `isp-solid-motor` hint; `why-not-ion` rubric; `thrust-does-not-matter` rubric and solution; `why-not-high-twr` solution; `who-gets-more` rubric and solution; `stagnation-temperature` wording; `why-bernoulli-fails` rubric and solution labels; `mass-remaining` "decay constant").
- Every lesson and the part pass `bun run check` with 0 errors and 0 warnings.
