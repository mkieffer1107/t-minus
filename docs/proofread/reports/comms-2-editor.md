# comms-2 editor's report

Batch: deep-space-network, laser-physics, optical-comms, gnss, lab-gps-solver, satellite-networks, glossary-comms-3, glossary-lab-gps.
Line numbers are those of the file after my edits unless marked "was".

## SETTLED

### 1. satellite-networks: the laser route (coordinator item 1)
Decision: the model is now "straight up to a satellite overhead, along the shell, straight down", path $2h + d(R_E+h)/R_E$.
- Text (14-satellite-networks.md L202-222, paragraph on the climb at L204): the climb paragraph now states the assumption and adds one sentence that real legs are slanted and real routes zigzag, "so a real path can differ from this one by tens of percent, and it's more often longer than shorter". Every 4h became 2h in the two times, the break-even equation, the bracket step and $d^*$.
- How I know the caveat's size (python, footprint at 25° mask, λc = 8.46°, 940.5 km): the most favourable slanted legs (both satellites at the footprint edge, leaning toward each other) shorten the 5,600 km path by about 900 km (-12%); a serving satellite placed at random in the footprint lengthens each leg by about 320 km on average; zigzag on a +grid adds 0 to 35% of the shell distance (+23% averaged over headings). So "tens of percent, more often longer" is right, and "upper bound" was no longer strictly true: it now says "read the figure as an optimistic estimate".
- Break-even: $d^* = 1{,}100/(1.940-1.086) = 1{,}100/0.854 = 1{,}288$ km, written "about 1,300 km" (was 2,600). The sentence after it now reads "Beyond that, at least in this simple geometry, the route through the sky is the faster one." Recap (L444) "beyond about 1,300 km in the simplest geometry, and farther in practice" (was "beyond roughly a few thousand kilometers").
- Transatlantic (L222): fiber 7,280 km at 200,861 km/s = 36.2 ms (unchanged); laser 5,600 × 1.0863 + 1,100 = 7,183 km = 23.96 ms, written "≈ 7,180 km … about 24 ms … That's 12 ms saved" (was 8,280 km, 28 ms, 8 ms). Checked with bun: fiber 36.24, LEO 23.96, saving 12.28 ms.
- Problem `fibre-vs-leo`: derived `tl` uses `2 * 550`; prompt now names $d$, $h = 550$ km, $R_E = 6371$ km and says "straight up, along the shell and straight down, a path $d(R_E+h)/R_E + 2h$ long"; solution "$+ 2\times550 = … + 1100$ km". The hint carries no number, so it needed no change. I also raised the two latencies in the solution from 3 to 4 significant figures (`{{tf:4}}`, `{{tl:4}}`) so the printed subtraction is right ("104.5 - 54.40 = 50.2"; before, "105 - 54.4 = 50.2" did not subtract) and added the missing "s" unit after the fraction. Sampled 4 variants: d = 14,000, factor 1.5 gives 104.5 - 54.40 = 50.2 ms; d = 7,000, factor 1.3 gives 16.27 ms.
- Route factor renamed f → $\beta$ throughout the section (L202-222), in the figure's alt, and in the drawing's label "β times longer" and `<title>`. Reason: AUTHORING §9 keeps f for frequency, and the same lesson uses $\lambda = c/f$ at 12 GHz in "Spot beams and reuse" (L67). The problem's internal parameter name `f` is not shown and was left (parameter names are keys).
- Drawing (figures/satellite-networks-routes.svg): legs are now radial, from each city straight up to a satellite at (88.5, 114.4) and (591.5, 114.4) on the shell radius 1310 about the Earth's centre (340, 1400); the shell arc runs between them; seven satellites evenly spaced on the arc; labels "up h" and "down h" (h in the italic `sym` class) replace "up ≈ 2h" / "down ≈ 2h"; caption and alt updated ("climbs $h$ to the shell … comes down $h$ again"; "Each up or down leg is one altitude h long"). Rendered with qlmanage to check: legs vertical to the ground, labels clear of the lines and the city names.
- Widget src/widgets/comms/latency-by-route.tsx: `4 * alt` → `2 * alt` in `leo` and in `cross`; caption "a fixed 4h" → `a fixed <M>{"2h"}</M>`, with M added to the import from "../lib"; doc comment updated to "each ground leg taken as h (straight up … straight down …). Ignores slanted legs, switching and zig-zag routing." `bun run typecheck` clean; `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 130 pass, 0 fail. No test pins the crossover (grep found no reference to latency-by-route numbers), so no expected value changed. At the default sliders (6,000 km, 550 km, 1.3) the widget now reads fiber 38.8 ms, LEO 25.4 ms, crossover 1,288 km.

### 5. satellite-networks: `reuse-expression` and the double meanings of f and d
- `reuse-expression` (quick) needed η and capacity per area, which first appear in "Capacity per square kilometer". MOVED whole and unchanged from the end of "Spot beams and reuse" to the end of "Capacity per square kilometer" (after `capacity-density`). It stays quick: the lesson still has two quick problems (`latency-leo-geo`, `reuse-expression`). Sample confirms its section is now `capacity-per-square-kilometer`.
- f: frequency ($\lambda = c/f$, L67) and route factor. Settled by renaming the route factor to β (above).
- d: slant range $d$ (footprint section, L128) and great-circle distance $d$ (Latency). Left: each is defined where it is used, the two sections never refer to each other's d, and the slant-range d matches the orbit-zoo lesson and the footprint drawing's label, which are not mine.

### Other fixes in satellite-networks
- L80 (think answer): "cells that share a channel are kept several cell widths apart" → "kept apart, with other cells between them". With K = 4 the co-channel cells are two cells away, as the drawing's caption says, not "several cell widths".
- L109 (`spot-size` solution): "$1/\sin\varepsilon$" was used before ε is defined in the lesson (the mask angle comes in the next section); now "by roughly $1/\sin\varepsilon$ for a beam that arrives at an elevation $\varepsilon$".
- L126: "$\cos\lambda_c = R_E/(R_E+h)$, the familiar distance to the horizon" → "the familiar angle out to the horizon" (λc is an angle).

### 6. System noise temperature $T_s$ → $T_{\text{sys}}$
- 09-deep-space-network.md: all 13 uses changed, on L31 (2), L55, L57, L59, L69 (2, including $N_0 = kT_{\text{sys}}$), L88, L95, L113 (`noise-weather` hint), L115 (its solution), L173, L409 (recap). Sampled `noise-weather`: hint and solution print $1/T_{\text{sys}}$. Matches the link-budget figure's label "System noise temperature T_sys".
- 11-optical-comms.md: its only $T_s$ (L341, L343, and glossary-comms-3 L125) is the PPM slot width, not a noise temperature, so it was left.

### 2. deep-space-network heading "Rate falls as 1/r²" with d in the text: LEFT, with reasons
- `## ` headings may not change. Switching the text to r is not clean: d is the lesson's distance everywhere (rate section L171-182, `rate-scaling` hint and solution L219-221, ranging $d = c\tau/2$ L264, light time $t = d/c$ L346 and `light-time` L379-384, recap L410-411), it is the d of the Friis equation in the link-budget lesson and glossary-comms-2 (not mine), and the ranging drawing is labelled "d = cτ/2" (an SVG I may not edit). 1/r² is the usual name of the inverse-square law, so the heading reads as the law's name. The only r for distance is the `delta-dor-error` solution, "$r\,\delta\theta$" (L337), defined in place as "the range"; left.

### Other fixes in deep-space-network
- L35: "about half a day at most" → "about half a day"; "would each see the spacecraft for at most half the day" → "for about half the day". With $\cos H = -\tan\varphi\tan\delta$, Goldstone (35.4° N) sees a spacecraft at δ = +23° for 14.3 h, so "at most" was false for spacecraft on the station's side of the equator.
- L157 (`array-gain-dsn` prompt): "arrayed with ${{n}}$ 34 m dish(es)" printed two numbers side by side ("2 34 m dishes"); now "arrayed with ${{n}}$ dish(es) 34 m across". Sampled.

### 3. laser-physics had 3 quick problems
- `photon-energy` (L77, section 1) is no longer quick: it is the least essential (the text just before it, L74, already works the 1550 nm photon energy itself, and the prose does not point at the problem). Quick ones left: `two-level-self` (L165), `divergence` (L335). Every lesson in the batch now has exactly 2 quick problems.

### 7. Figure reader's points
- laser-physics L160: "every extra bit of pump comes out as laser light instead" → "every extra bit of pumping goes into laser light instead" (not all of it becomes light; L213 already says the efficiency depends on the design).
- laser-physics L158 caption: "Red is the laser transition" → "Orange is the laser transition" (the drawing's laser arrow is class c1, the orange #d4480c, and the other captions call that colour orange).
- optical-comms L249: "then add a pointing error" → "then raise the pointing error" (the figure starts at 6 µrad).
- (a) How long a satellite serves a user, in my lessons: satellite-networks L149, $t = (16.9°/360°)\times5{,}730\,\text{s} \approx 270\,\text{s} \approx 4.5$ min, computed as $2\lambda_c/360° \times T$ with $\lambda_c = 8.46°$ at a 25° mask and $T = 95.5$ min at 550 km (exact: 269 s); L151 "change satellites every few minutes at most, and more often when the pass is off-center"; recap L443 "usable for about 4.5 minutes"; L35 "only a few minutes". All agree with 270 s above the mask and a handover every 260 s; no change needed.
- (b) Crosslink length: optical-comms L411, circumference $2\pi\times6{,}921 = 43{,}500$ km over 22 satellites per plane = 1,977 km of arc; now reads "about 1,980 km apart along the orbit, or 1,970 km in the straight line the laser crosses" (the chord, as both figures show). At 1,970 km the spot is 38.9 m and the link gives 516 photons/bit, so "about 40 m" and "about 500 photons per bit" in the same paragraph still hold. `photons-per-bit` L137 case changed from `R: 1977` to `R: 1970`; sampled 8 variants, the LEO case prints "spans $1970\,\text{km}$".

### 4. lab-gps-solver (part)
- L348 (`bunched-satellites` solution): "HDOP is only 2 or 3" → "HDOP is around 3 to 5". Evidence: the lab's own model (`src/widgets/labs/_gps-model.ts`, dopFromQ) with six satellites within 25° of the zenith, 10,000 random skies per distribution: HDOP medians 3.3 to 6.4 (p10 2.6 to 3.7) depending on how azimuth and elevation are drawn, and VDOP above 10 in every case (medians 22 to 28), so "VDOP is typically above 10" stays.
- L402 (recap): "nearly 100 km" → "about 90 km". The lab model with the clock left out, default sky (6 satellites, σ 3 m, seed 1), gives 89.1 km, 83.9 km of it downward (4 to 8 satellites: 82 to 94 km); the figure's editor confirms 89.1 km. No other line of the lab quotes this distance.

### glossary-comms-3
- L77 (beam-divergence long): "Radio beams from similar apertures are thousands of times wider" → "thousands to tens of thousands of times wider, depending on the band". Same aperture means beamwidth scales with wavelength: 1550 nm against Ka-band (1 cm) is 6,500, against X-band (3.6 cm) 23,000.

### Checked and left
- laser-physics key block (L305): "about 20,000 times" against 23,200 is a one-figure rounding; left.
- gnss: the DOP figure's alt text (L251) is true under its natural reading and matches the SVG title (not mine); the matrix entries a, b, b, d are fine. Problem placement and quick count (2) fine.
- optical-comms: the two uses of η are both efficiencies (the second contains the first); `optical-vs-radio-self` placement left.
- Alt texts containing "z_R" or "lambda_c" are aria-labels (Blocks.tsx L240/242), not printed; left.
- Raw `_`/`^` outside math in printed text: none found in the batch.

### Checks run
- `bun run check --part comms`: 0 errors, 0 warnings (after all edits). `bun run check --lesson satellite-networks` and `--lesson deep-space-network`: 0/0.
- `bun run typecheck`: clean. `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 130 pass, 0 fail.
- Samples: `fibre-vs-leo` (4), `photons-per-bit` (8), `array-gain-dsn`, `noise-weather`, `spot-size`.
- Backups of every file before my edits: <scratch, not kept>/comms2ed/*.orig.*

## NOT DONE (for pick-up)

1. lab-gps-solver, coordinator item 4, two matrices named A. L86 and L94 use $A$ for the least-squares lesson's matrix ("with $H$ in place of that lesson's $A$", "$A^\mathsf{T}(\mathbf{y} - A\mathbf{p}) = 0$"), and L228-232 then define a new local $A = (H^\mathsf{T}H)^{-1}H^\mathsf{T}$ (about 7 occurrences: L228 twice, L230 about four, L232 once). Plan: rename the local one to $W$ in L228-232 only; then `bun run check --lesson lab-gps-solver`.
2. lab-gps-solver, problem placement. `pseudorange-partial` (L178-193) sits in "Four unknowns and Gauss–Newton" but asks for the partial derivatives that "Reading the geometry matrix" teaches. Plan: move it whole and unchanged to the end of "Reading the geometry matrix" (after the think that ends at about L222). `clock-range-error` placement was checked and is fine.
3. optical-comms `photons-per-bit` solution (about L168): "A practical receiver needs 5 to 10 photons per bit. If your answer is much bigger than that, the link has margin…". Variants can come out well below that (sampled: 0.53 and 8.7 photons/bit), and the solution says nothing for an answer that falls short. Planned wording: "somewhere between one and ten photons per bit, depending on how it detects them and what code it uses … If it's well below one, the link falls short at this rate." Not applied because the required photons per bit needs a source check first.
4. BRIEF2 task 5 (several prompts, one solution) and task 6 (negative placeholders that are squared or multiplied, needing parentheses): no finding recorded for this batch in this pass; re-scan before closing the batch.
5. BRIEF2 task 2 (problem placement): checked for satellite-networks (one move, done), gnss and the lab (one move, item 2 above) and optical-comms; deep-space-network and laser-physics have no finding recorded, so give them a quick look.
