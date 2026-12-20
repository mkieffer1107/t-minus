# notation-within

One symbol with two meanings inside a single lesson (or one quantity with two symbols inside a single lesson), where nothing warns the reader. Method: `notation/scan.py` extracted every math segment of all 161 lessons (`content/*/*.md`, prose + problem blocks; 70,548 symbol occurrences, 6,239 lesson–symbol pairs) with the words around it; `analyze.py`, `analyze2.py`, `defs.py` and `pairscan.py` flagged lessons where one symbol picks up two or more defining phrases, and `reverse.py` flagged lessons where one named quantity is written with two symbols; every flag was then read in the lesson. Figure text (`figs.py`, 307 lesson–figure pairs) and widget labels (`widgets.py`, `wcheck.py`, 93 widgets that show symbols) were compared with the lesson that shows them. Quotes are exact at the time of reading (files were being edited concurrently, so all quotes were re-checked in the live files at the end); line numbers are hints only.

## Disagreements (most serious first)

(none in this slice: every item is notation, see below)

## Notation

### N1. `10-orbits/11-orbit-zoo`: $T$ is the orbital period in sections 1 and 3, then the total number of satellites in section 4 and the recap, with no word of warning: CLASH

Right value: keep the standard Walker letters (they are what the literature uses) and say once that this $T$ is a count. The danger is specific: in section 4 the lesson writes $\Delta u = F \times 360°/T$ and "the unit there, $360°/T$", and a reader who has just computed $T = 95.6$ min in section 3 reads $360°/T$ as the mean motion (degrees per second), which is exactly what $360°/T$ is when $T$ is a period.

Places:
- `content/10-orbits/11-orbit-zoo.md` (≈L50, s1 "A field guide to Earth orbits"): "$$T = 2\pi\sqrt{\frac{r^3}{\mu}}$$" — $T$ = period
- same (≈L55, s1 problem `sync-orbit-altitude` and ≈L98–100): "Once you have the period, use $T = 2\pi\sqrt{r^3/\mu}$ to find the radius." — $T$ = period
- same (≈L205, s3 "One satellite at 550 km"): "gives $T = 2\pi\sqrt{6928^3/398{,}600} = 5739\,\text{s} = 95.6\,\text{min}$" — $T$ = period
- same (≈L242, s3 problem `pass-duration`): "Then the period, from Kepler's third law: $T = 2\pi\sqrt{(6378 + {{z}})^3/398{,}600} = {{T:4}}\,\text{s}$." — $T$ = period
- same (≈L282–288, s4 "Covering the Earth"): "There are $T$ satellites in all, spread over $P$ orbital planes of equal inclination $i$, so each plane holds $S = T/P$ of them" … "$$\Delta u = F \times \frac{360°}{T}$$" … "The unit there, $360°/T$, is what the spacing would be if all $T$ satellites were strung round a single orbit." — $T$ = number of satellites, CLASH (no warning)
- same (≈L340–350, s4 problem `walker-phasing`): "In $i : T/P/F$ the phase offset between adjacent planes is $F$ steps of the pattern unit $360°/T$." and "The pattern unit is $360°/T = 360°/{{T}}$" — $T$ = number of satellites
- same (≈L416, recap): "In the Walker notation $i : T/P/F$, $P$ planes have nodes $360°/P$ apart, each holds $T/P$ satellites" — $T$ = number of satellites, undefined in the recap

Replacements:
- `content/10-orbits/11-orbit-zoo.md`: "There are $T$ satellites in all, spread over $P$ orbital planes" → "There are $T$ satellites in all (here $T$ is a count, not the period of the sections before), spread over $P$ orbital planes"
- `content/10-orbits/11-orbit-zoo.md` (recap): "In the Walker notation $i : T/P/F$, $P$ planes have nodes" → "In the Walker notation $i : T/P/F$, with $T$ the number of satellites (not the period), $P$ planes have nodes"
- (Optional, problem `walker-phasing` hint) "In $i : T/P/F$ the phase offset" → "In $i : T/P/F$ ($T$ satellites in all) the phase offset"

Notes: the lesson's other reused-looking letters are each used one way throughout: $\varepsilon$ = elevation mask angle, $\lambda$ = Earth central angle, $\eta$ = nadir angle, $i$ = inclination, $F$ = Walker phasing number (thrust does not appear).

### N2. `03-propulsion/11b-injection-ignition`: $f$ is the film-cooling fuel fraction (section 7), a frequency (section 8), the fraction of full flow before ignition (section 10), and the film fraction again (section 11, recap); $r$ is the mixture ratio (sections 3, 7, 11) and a radius (sections 4–5): CLASH

Right value: give each fraction its own symbol. The worst spots are section 11, which uses $r/(1 - f)$ (film fraction) immediately after section 10 redefined $f$ as the flow fraction at ignition, and the recap, where two adjacent bullets use $f$ in the two senses: "Fuel spent on the wall leaves the core at $r/(1 - f)$." and "A late flame gives $\Delta p/p_c \approx f\tau/t_s$."

Places ($f$):
- `content/03-propulsion/11b-injection-ignition.md` (≈L402, s7 "Mixing, and what poor mixing costs"): "Say the engine as a whole runs at mixture ratio $r = \dot m_o/\dot m_f$, and a fraction $f$ of the fuel goes into the layer at the wall." — $f$ = film fraction (defined)
- same (≈L404, s7): "$$r_\text{core} = \frac{r\,\dot m_f}{(1 - f)\,\dot m_f} = \frac{r}{1 - f}$$"
- same (≈L433–437, s7 problem `film-core-ratio`): "The core gets all of the oxidizer and only the fraction $1 - f$ of the fuel." / "$$r_\text{core} = \frac{r}{1 - f} = \frac{ {{r}} }{ 1 - {{f}} } = {{rc:3}}$$"
- same (≈L454, s8 "When the burning feeds a wave"): "we met in [turbopumps and feed systems](lesson:turbopumps-feed): $f \approx 1.84\,a/(\pi D)$" and "half a wavelength fits between them, $\lambda = 2\ell$, and $f = a/\lambda = a/(2\ell)$" — $f$ = frequency (the display right after already writes $f_T$ and $f_L$)
- same (≈L492, s10 "Lighting it"): "propellant starts to come in at a fraction $f$ of its full flow $\dot m$, but the flame doesn't take hold until a time $\tau$ later. In that time a mass $f\dot m\,\tau$ collects" — $f$ = flow fraction, new meaning, no warning
- same (≈L496, ≈L507, s10 and example "A late flame"): "$$\frac{\Delta p}{p_c} \approx \frac{f\dot m\,\tau}{\dot m\,t_s} = \frac{f\,\tau}{t_s}$$", "$$\frac{\Delta p}{p_c} \approx \frac{f\tau}{t_s} = \frac{0.10 \times 30}{1.48} = 2.0$$"
- same (≈L541–543, s10 problem `hard-start-spike`): "The collected propellant is $f\dot m\tau$" / "\frac{\Delta p}{p_c} \approx \frac{f\tau}{t_s}"
- same (≈L556, s11 "What a green flame means"): "and the core, which runs at $r/(1 - f)$ and so already leaner than the overall figure" — $f$ = film fraction again, one section after it meant the ignition flow fraction, CLASH
- same (≈L592 and ≈L594, recap, adjacent bullets): "Fuel spent on the wall leaves the core at $r/(1 - f)$." / "A late flame gives $\Delta p/p_c \approx f\tau/t_s$." — CLASH

Places ($r$):
- same (≈L201, s3 "Aiming an unlike doublet"): "so $\dot m_o = r\,\dot m_f$ (the [[mixture-ratio]], oxidizer over fuel)"; problem `doublet-angle`: "must deliver a mixture ratio of $r = {{r}}$" — $r$ = mixture ratio
- same (≈L240, s4 "Breaking the liquid up"): "(that's the Laplace pressure, $2\sigma/r$ with $r = d/2$)" — $r$ = drop radius
- same (≈L303, s5 "How long a drop lasts"): "Through a shell of radius $r$, Fourier's law says $Q = 4\pi r^2\,k\,dT/dr$" and (≈L332–338) "the heat conducted inward through radius $r$ must equal what the vapor carries out" — $r$ = radial coordinate
- same (≈L402, s7; ≈L556, s11; ≈L590, recap): "$r = \dot m_o/\dot m_f$", "from $r = 3.6$ to $3.6/0.9 = 4.0$ overall", "$\sin\alpha_o = \sin\alpha_f\sqrt{\rho_o/\rho_f}/r$" — mixture ratio again

Replacements:
- s8: "$f \approx 1.84\,a/(\pi D)$" → "$f_T \approx 1.84\,a/(\pi D)$"; "and $f = a/\lambda = a/(2\ell)$" → "and $f_L = a/\lambda = a/(2\ell)$" (the display that follows already uses $f_T$, $f_L$)
- s10: "propellant starts to come in at a fraction $f$ of its full flow $\dot m$" → "propellant starts to come in at a fraction $x$ of its full flow $\dot m$", and then $f$ → $x$ in "a mass $f\dot m\,\tau$", "\frac{f\dot m\,\tau}{\dot m\,t_s} = \frac{f\,\tau}{t_s}", the example's "\frac{f\tau}{t_s} = \frac{0.10 \times 30}{1.48}", problem `hard-start-spike` (prompt, hints and solution: "The collected propellant is $f\dot m\tau$", "\frac{f\tau}{t_s} = \frac{ {{f}} \times {{tau}} }{ {{ts:3}} }" — the template variable name `f` may stay, only the TeX letter changes), and the recap "A late flame gives $\Delta p/p_c \approx f\tau/t_s$" → "A late flame, with a fraction $x$ of the flow arriving for a delay $\tau$, gives $\Delta p/p_c \approx x\tau/t_s$"
  - lighter alternative if the letter must stay: s10 "at a fraction $f$ of its full flow" → "at a fraction $f$ of its full flow (a new $f$, not the film fraction of the mixing section)", s11 "the core, which runs at $r/(1 - f)$" → "the core, which runs at $r/(1 - f)$ with $f$ the film fraction", recap "leaves the core at $r/(1 - f)$" → "leaves the core at $r/(1 - f)$, with $f$ the fraction of fuel on the wall"
- s4: "(that's the Laplace pressure, $2\sigma/r$ with $r = d/2$)" → "(that's the Laplace pressure, $2\sigma/(d/2) = 4\sigma/d$)"
- s5: "Through a shell of radius $r$, Fourier's law says" → "Through a shell of radius $r$ (a radius here, not the mixture ratio), Fourier's law says"

Notes: rank high within the slice because $f$ carries three meanings and two of them sit side by side in the recap.

### N3. `01-mechanics/08-rotational-dynamics`: $L$ is the rod's length (sections 2–4 and their problems) and the angular momentum (sections 5–6), and the recap puts the two in adjacent bullets: CLASH (mild)

Right value: both letters are standard, so keep them and say so at the switch. Do not move the length to $\ell$: $\ell$ is already the gimbal lever arm ("$\tau = F\,\ell\,\sin\delta$", sections 1 and 4) and, in the yo-yo derivation of section 5, the cable length.

Places:
- `content/01-mechanics/08-rotational-dynamics.md` (≈L152, s2 "Moment of inertia", table): "| Thin rod, length $L$, about its center | $\tfrac{1}{12}mL^2$ |" — $L$ = length
- same (≈L162, s3 "A rocket as a rod"): "Take a uniform rod of mass $m$ and length $L$, with the axis through its middle" — $L$ = length
- same (≈L194, ≈L311–315, s4 "Moving the axis", problems `hinge-inertia`, `hinge-release`): "$$I = \tfrac{1}{12}mL^2 + m\left(\tfrac{L}{2}\right)^2 = \tfrac{1}{12}mL^2 + \tfrac{3}{12}mL^2 = \tfrac{1}{3}mL^2$$", "$I = \tfrac{1}{12}mL^2 + md^2$" — $L$ = length
- same (≈L324, s5 "Angular momentum"): "For a body turning about a fixed axis, the twin of momentum is the [[angular-momentum]]" followed by the display "$$L = I\omega$$" — $L$ = angular momentum, new meaning, no warning
- same (≈L447–450, s6 "Energy of rotation"): "angular momentum $L = I\omega$, with $\tau = dL/dt$", "Since $L = I\omega$, we can write $\omega = L/I$"
- same (≈L462 and ≈L464, recap, adjacent bullets): "A rocket in pitch is roughly a rod, $\tfrac{1}{12}mL^2$." / "$L = I\omega$ (or $m\,r\,v_\perp$ for a particle) is conserved when no outside torque acts" — CLASH

Replacements:
- s5: "For a body turning about a fixed axis, the twin of momentum is the [[angular-momentum]]" → "For a body turning about a fixed axis, the twin of momentum is the [[angular-momentum]] (a new use of $L$: the rod's length is finished with)"
- recap: "A rocket in pitch is roughly a rod, $\tfrac{1}{12}mL^2$." → "A rocket in pitch is roughly a rod of length $L$, $\tfrac{1}{12}mL^2$."
- recap: "- $L = I\omega$ (or $m\,r\,v_\perp$ for a particle) is conserved" → "- Angular momentum $L = I\omega$ (or $m\,r\,v_\perp$ for a particle) is conserved"

Notes: within section 5 the yo-yo derivation also reuses $\ell$ (cable length; the gimbal lever arm in sections 1 and 4). It is introduced inside the derivation ("$R$ along the radius plus $\ell$ along the tangent") under the title "Where the cable length comes from" and the figure labels the cable "l", so it reads acceptably; optional: "plus $\ell$ along the tangent" → "plus the cable length $\ell$ along the tangent".

### N4. `11-gnc/03-ascent-guidance`: $a$ is the thrust acceleration in sections 2–6, and the semi-major axis in the section-5 problem `insertion-burn-time` and in sections 7–8, with no word of warning: CLASH (mild)

Right value: both uses are standard; keep the letter and say so where the meaning changes. The sharp spot is section 5: the text has just derived $t_{go} \approx v_{go}/a$ with $a$ the thrust acceleration, and the problem directly below asks for $t_{go}$ and defines $a$ in its first hint as $(r_p + r_a)/2$.

Places:
- `content/11-gnc/03-ascent-guidance.md` (≈L79, s2 "The optimal steering law"): "And the engine's thrust acceleration, $a(t) = F/m(t)$, isn't ours to change" — $a$ = thrust acceleration (defined); used through s3–s4 ("the engine adds a velocity $a\,dt$", "$H = \lambda_y w + \lambda_u a\cos\theta + \lambda_w (a\sin\theta - g)$")
- same (≈L217–225, s5 "What closed-loop guidance computes every cycle"): "the thrust acceleration is $a = F/m = \dot m v_e/m$, and turning that over gives $m/\dot m = v_e/a$", "$$t_{go} \approx \tau\,\frac{v_{go}}{v_e} = \frac{v_e}{a}\cdot\frac{v_{go}}{v_e} = \frac{v_{go}}{a}$$", "comes out shorter than $v_{go}/a$" — thrust acceleration
- same (≈L277–282, s5 problem `insertion-burn-time`): hint "Use vis-viva for the perigee speed of the target orbit, with $a = (r_p + r_a)/2$."; solution "and the semi-major axis is their average, $a = {{a:5}}\,\text{m}$" — semi-major axis, same section, CLASH
- same (≈L295 and ≈L304, s6 "When the engine falls short"): "An engine failure changes $\dot m$ and $a$", "Right now the stage accelerates at $a = F/m = 981{,}000/70{,}000 = 14.0\,\text{m/s}^2$" — thrust acceleration again
- same (≈L359, s7 "Hitting the orbit"): "ties the speed at a given radius to the [[semi-major-axis|semi-major axis]] $a$:" — semi-major axis from here on ($\delta a = 2a\,\delta v/v$; s8 "$r \approx a\,(1 - e\cos nt)$", "$n = v/a$"; problem `gamma-error` "$a \approx r$"); the new meaning is named but the change is not flagged

Replacements:
- `content/11-gnc/03-ascent-guidance.md` (problem `insertion-burn-time`, first hint): "Use vis-viva for the perigee speed of the target orbit, with $a = (r_p + r_a)/2$." → "Use vis-viva for the perigee speed of the target orbit, with its semi-major axis $a = (r_p + r_a)/2$ (not the thrust acceleration $a$)."
- `content/11-gnc/03-ascent-guidance.md` (s7): "ties the speed at a given radius to the [[semi-major-axis|semi-major axis]] $a$:" → "ties the speed at a given radius to the [[semi-major-axis|semi-major axis]] $a$ (from here on $a$ is the orbit's size, not the thrust acceleration):"

Notes: the recap uses neither meaning. The lesson's figures (`ascent-guidance-price-vector.svg`, `ascent-guidance-steering.svg`) and widget `upper-stage-guidance` label only $\theta$, $\lambda$, $A - Bt$.

### N5. `11-gnc/06-convex-landing`: the thrust is $\mathbf T$, $\lVert\mathbf T\rVert$ in the text, displays and figure, but $F$ in the opening sentence and in the section-2 problem: one quantity, two letters, and AUTHORING §9 says thrust is $F$: CLASH (reverse case)

Right value: $F$ (§9). The other 11-gnc lessons follow it (`04-powered-descent` ≈59 uses of $F$, `07-lab-landing` ≈44, no $\mathbf T$). In this lesson $\mathbf T$ appears ≈57 times (s1 17, s2 14, s4 4, s5 17, s6 2, s7 3) and $F$ 4 times (s1 once, s2 problem three times). No other $T$ or $\mathbf F$ occurs in the lesson, so the swap is mechanical. The papers on lossless convexification write the thrust vector with a T (Açıkmeşe and Ploen's $\mathbf T_c$), which explains the choice, but the lesson never says so, and it writes the same integral both ways within one section.

Places:
- `content/11-gnc/06-convex-landing.md` (≈L41, s1 "Landing as an optimization problem"): "thrust is mass flow times exhaust velocity, $F = \dot m\,v_e$, so a thrust of magnitude $\lVert\mathbf T\rVert$ newtons uses up $\lVert\mathbf T\rVert/v_e$ kilograms a second" — both letters in one sentence
- same (≈L43, s1): "$\ddot{\mathbf r} = \mathbf T/m + \mathbf g$"; (≈L48–54, s1, the optimization problem written out) "\text{minimize}\quad & \int_0^{t_f} \lVert\mathbf{T}\rVert\,dt", "& \rho_1 \le \lVert\mathbf{T}\rVert \le \rho_2 \qquad \text{(throttle range)}"
- same (≈L71, s2 "Why the optimum is bang-bang"): "The propellant, $\int\lVert\mathbf T\rVert\,dt/v_e$, can then be written $(m/v_e)\int(\lVert\mathbf T\rVert/m)\,dt$, and that integral is the $\Delta v$."
- same (≈L90, s2 derivation): "$$H = \lVert\mathbf{T}\rVert + \boldsymbol\lambda_r\cdot\mathbf{v} + \boldsymbol\lambda_v\cdot(\mathbf{T}/m + \mathbf{g})$$"
- same (≈L114–123, s2 problem `landing-dv-gravity`): "how much $\Delta v$ (the total $\int F/m\,dt$) does the engine deliver?", "Along the vertical, $\dot v = F/m - g$.", "$$0 - (-v_0) = \int F/m\,dt - g\,t \quad\Longrightarrow\quad \Delta v = v_0 + g\,t$$" — the integral the text wrote with $\lVert\mathbf T\rVert$ a few paragraphs above, now with $F$
- same (≈L244, s4 "The obstacle: a ring of allowed thrust"): "every $\mathbf T$ with $\rho_1 \le \lVert\mathbf{T}\rVert \le \rho_2$"; (≈L286, s5 "Lossless convexification"): "$$\lVert\mathbf{T}\rVert \le \Gamma, \qquad \rho_1 \le \Gamma \le \rho_2, \qquad \text{cost} = \int\Gamma\,dt$$"; and so on through s7
- `content/11-gnc/figures/convex-landing-ring-cone.svg` (≈L42, ≈L46): labels `surface ‖<tspan font-style="italic">T</tspan>‖ = Γ:` and `the solid ‖<tspan font-style="italic">T</tspan>‖ ≤ Γ is convex`; the figure's alt text in the lesson (≈L296) says "where the magnitude of T equals Gamma"

Replacements (preferred, follows §9):
- `content/11-gnc/06-convex-landing.md`: every "\mathbf T" → "\mathbf F" and every "\mathbf{T}" → "\mathbf{F}" (all ≈57 are the thrust vector; prose, displays, problems and solutions alike). The opening then reads "…$F = \dot m\,v_e$, so a thrust of magnitude $\lVert\mathbf F\rVert$ newtons uses up $\lVert\mathbf F\rVert/v_e$ kilograms a second", and the problem's $F$ is the magnitude of the same vector.
- `content/11-gnc/figures/convex-landing-ring-cone.svg`: in both labels `<tspan font-style="italic">T</tspan>` → `<tspan font-style="italic">F</tspan>` (they then read "surface ‖F‖ = Γ:" and "the solid ‖F‖ ≤ Γ is convex")
- `content/11-gnc/06-convex-landing.md` (alt text of that figure): "where the magnitude of T equals Gamma" → "where the magnitude of F equals Gamma"

Lighter alternative (keeps the papers' letter): s1 "so a thrust of magnitude $\lVert\mathbf T\rVert$ newtons" → "so a thrust of magnitude $\lVert\mathbf T\rVert$ newtons (in this lesson I write the thrust vector $\mathbf T$, as the papers on this method do; it is the $F$ of the other lessons)", and in problem `landing-dv-gravity` replace the three $F$: "(the total $\int F/m\,dt$)" → "(the total $\int \lVert\mathbf T\rVert/m\,dt$)", "$\dot v = F/m - g$" → "$\dot v = \lVert\mathbf T\rVert/m - g$", "\int F/m\,dt - g\,t" → "\int \lVert\mathbf T\rVert/m\,dt - g\,t".

Notes: the lesson's other letters are consistent: $\rho_1, \rho_2$ thrust bounds, $\Gamma$ slack, $\sigma = \Gamma/m$, $z = \ln m$, $\mathbf u$ thrust acceleration in s6. Widget `bang-bang-landing` shows no symbol.

### N6. `09-control/09-digital-control`: $\tau$ is a time delay in section 1 and its problem, then a filter's or lag's time constant in sections 2 and 4: CLASH (mild)

Right value: write the delay $T_d$, as the lesson this passage cites does (`content/09-control/06-frequency-domain.md`, s4 "Delay removes phase": "A delay of $T_d$ is the fraction $T_d\omega/2\pi$ of a period, so it costs that fraction of $2\pi$, which is $\omega T_d$ radians"), and keep $\tau$ for time constants. This lesson already writes the computation delay $T_c$, so $T_d$ sits naturally beside it. It matters because a lag $1/(\tau s + 1)$ and a delay lose nearly the same phase at low frequency but are different things, and the frequency-domain lesson takes care to keep them apart; here the same letter means each, one section apart.

Places:
- `content/09-control/09-digital-control.md` (≈L51, s1 "Sampling and the hold"): "In [the frequency-domain lesson](lesson:frequency-domain) we found that a delay $\tau$ leaves the size of a sine wave alone and takes away phase. A sine of frequency $\omega$ has a period of $2\pi/\omega$ seconds, so arriving $\tau$ seconds late puts it behind by the fraction $\tau\omega/2\pi$ of a cycle." — $\tau$ = delay
- same (≈L53): "$$2\pi \times \frac{\tau\omega}{2\pi} = \omega\tau \ \text{radians}$$"
- same (≈L85–87, s1 problem `zoh-phase-loss`): hint "The hold acts like a delay of $T/2$, and a delay $\tau$ costs $\omega\tau$ radians."; solution "A delay costs $\omega\tau$ radians, and we want it at the crossover:" — delay
- same (≈L123–139, s2 "Difference equations and the z-transform", example): "A first-order low-pass filter $C(s) = \dfrac{1}{\tau s + 1}$, the kind used as a [[derivative-filter]], with $\tau = 20\,\text{ms}$" … "$$y_k = \frac{2\tau - T}{2\tau + T}\,y_{k-1} + \frac{T}{2\tau + T}\,(e_k + e_{k-1})$$" — time constant
- same (≈L156–165, s2 problem `tustin-coefficients`): "A first-order low-pass filter $1/(\tau s + 1)$ with $\tau = {{tau}}\,\text{ms}$" — time constant
- same (≈L305–314, s4 problem `euler-step-limit`): "A simulator integrates a first-order lag $\dot x = -x/\tau$ with $\tau = {{tau}}\,\text{ms}$", "$$T < 2\tau = 2 \times {{tau}} = {{Tmax}}\,\text{ms}$$" — time constant

Replacements:
- `content/09-control/09-digital-control.md` (s1): "we found that a delay $\tau$ leaves the size" → "we found that a delay $T_d$ leaves the size"; "so arriving $\tau$ seconds late puts it behind by the fraction $\tau\omega/2\pi$ of a cycle" → "so arriving $T_d$ seconds late puts it behind by the fraction $T_d\omega/2\pi$ of a cycle"; "$$2\pi \times \frac{\tau\omega}{2\pi} = \omega\tau \ \text{radians}$$" → "$$2\pi \times \frac{T_d\omega}{2\pi} = \omega T_d \ \text{radians}$$"
- same (problem `zoh-phase-loss`): hint "and a delay $\tau$ costs $\omega\tau$ radians." → "and a delay $T_d$ costs $\omega T_d$ radians."; solution "A delay costs $\omega\tau$ radians" → "A delay $T_d$ costs $\omega T_d$ radians"

Notes: the figure `digital-control-zoh-delay.svg` labels the hold delay "T/2" (consistent). `09-control/12-tvc-control` also writes a loop delay as $\tau$, but there it is defined in the same sentence as the actuator lag $\tau_a$ and reads clearly; delay is $T_d$ in `01-feedback` and `06-frequency-domain` (a cross-lesson matter for another slice).

### N7. `03-propulsion/05-staging`: $\pi_i$ is the payload fraction of stage $i$ in the text of sections 3–4, but in the section-4 problem `one-versus-two` $\pi_1$ and $\pi_2$ are the overall fractions of a one-stage and a two-stage vehicle: CLASH (mild)

Right value: the section defines $\pi_i$ per stage and says the overall fraction is the product. In the solution "$\pi_2 = (\ldots)^2$" is that product, so a reader takes $\pi_2$ for the second stage's fraction, which is exactly what the section just told them it is.

Places:
- `content/03-propulsion/05-staging.md` (≈L227, s3 "How much of the rocket is payload"): "Each stage is the payload of the one below it, so the fractions multiply, $\pi = \pi_1\,\pi_2 \cdots$."
- same (≈L280–284, s4 "Dividing the work"): "$$\pi_i = \frac{e^{-x_i} - \varepsilon}{1 - \varepsilon}$$" and "Second, the overall payload fraction is a product, $\pi_1 \pi_2 \cdots$"
- same (≈L366, s4 problem `one-versus-two`, solution): "**One stage** has to supply all of the $\Delta v$: $\pi_1 = \dfrac{e^{-{{dv}}/{{ve:4}} } - {{eps}}}{1 - {{eps}}} = {{p1:3}}$" — $\pi_1$ = the whole one-stage vehicle
- same (≈L368): "**Two stages** supply half each, and their fractions multiply: $\pi_2 = \left(\dfrac{e^{-{{dv}}/(2 \times {{ve:4}})} - {{eps}}}{1 - {{eps}}}\right)^2 = {{p2:3}}$" — $\pi_2$ = the whole two-stage vehicle, CLASH

Replacements:
- `content/03-propulsion/05-staging.md` (problem `one-versus-two`, solution): "$\pi_1 = \dfrac{e^{-{{dv}}/{{ve:4}} }" → "$\pi_\text{one} = \dfrac{e^{-{{dv}}/{{ve:4}} }"; "$\pi_2 = \left(\dfrac{" → "$\pi_\text{two} = \left(\dfrac{". The template variables `p1`, `p2` and the line "The ratio is ${{p2:3}} / {{p1:3}} = {{gain:3}}$" need no change.

### N8. `09-control/01-feedback`: the recap uses $K$ for the plant gain and, in the next bullet, for the gain of the whole loop; the text warns once, the recap does not: CLASH (mild, recap only)

Places:
- `content/09-control/01-feedback.md` (≈L267, s4 "When feedback fails: delay"): "This $K$ is the gain of the whole loop, not the car's $K$ from before." — the warning, in the text
- same (recap, third bullet): "Proportional feedback on $\tau\dot y + y = Ku + d$ gives the time constant $\tau/(1+L_0)$ … where $L_0 = KK_p$ is the loop gain." — $K$ = plant gain
- same (recap, fourth bullet): "Delay turns negative feedback into positive feedback when corrections arrive half a period late. For $\dot y = -Ky(t-T_d)$ the limit is $KT_d = \pi/2$." — $K$ = loop gain (in s⁻¹), right after a bullet that called the loop gain $L_0 = KK_p$

Replacement:
- `content/09-control/01-feedback.md` (recap): "For $\dot y = -Ky(t-T_d)$ the limit is $KT_d = \pi/2$." → "For $\dot y = -Ky(t-T_d)$, with $K$ now the gain of the whole loop, the limit is $KT_d = \pi/2$."

### N9. `12-comms/09-deep-space-network`: the received power is $P_r$ in one sentence and "the carrier power $C$" in the next, with nothing saying they are the same: CLASH (reverse case, mild)

Places:
- `content/12-comms/09-deep-space-network.md` (≈L169–173, s4 "Rate falls as 1/r²"): "The [[friis-equation|Friis equation]] from the link budget gives the received power," then the display "$$P_r = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^2$$", then "and the distance $d$ appears in only one place, squared in the denominator. So the carrier power $C$ falls as $1/d^2$."
- same (≈L95, s2 "A receiver at 20 kelvin", think): "The data rate is proportional to $C/N_0$" — $C$ is used here without definition in this lesson (it comes from the link-budget lesson)

Replacement:
- `content/12-comms/09-deep-space-network.md` (s4): "So the carrier power $C$ falls as $1/d^2$." → "So the received carrier power, $C = P_r$, falls as $1/d^2$."

### N10. `14-capstone/06-capstone-design`: the lesson writes the thrust-to-weight ratio $F/W$ (19 times), and its widget `vehicle-workbook` labels it "T/W" (8 strings): CLASH (reverse case, low)

Right value: $F/W$ (§9: thrust is $F$). The glossary entry `thrust-to-weight-ratio` lists "aka: [T/W, F/W]", so the learner has met "T/W", but inside this lesson the two spellings sit side by side, the widget's verdict lines on the very numbers the text computes as $F/W$.

Places:
- `content/14-capstone/06-capstone-design.md` (≈L259–269, s3 "Can it lift off, and can it steer?"): "The first is the liftoff [[thrust-to-weight-ratio]], $F/(m_0 g_0)$.", "$$\mu_c = \frac{F\,L/2}{mL^2/12} = \frac{6F}{mL} = \frac{6\,(F/W)\,g_0}{L}$$"; problems: "All the engines together have to give at least $(F/W)\,m_0 g_0$.", "which give $F/W = {{twa:3}}$"
- `src/widgets/capstone/vehicle-workbook.tsx` (≈L38–43): verdict strings "`Liftoff T/W ${r.tw1.toFixed(2)}: it does not leave the pad. …`", "`Liftoff T/W ${r.tw1.toFixed(2)} < ${TW1_MIN}: huge gravity loss, …`", "`Liftoff T/W ${r.tw1.toFixed(2)}`", "`Liftoff T/W ${r.tw1.toFixed(2)} is far above 1.3–1.5: …`", "`Stage-2 ignition T/W ${r.tw2.toFixed(2)}: an oversized upper-stage engine, …`", "`Stage-2 ignition T/W ${r.tw2.toFixed(2)} < ${TW2_MIN}: expect large gravity losses. …`"
- same (≈L140): `label="Upper-stage T/W at ignition"`; (≈L176): `label="Liftoff T/W"`

Replacements:
- `src/widgets/capstone/vehicle-workbook.tsx`: "T/W" → "F/W" in those eight visible strings ("Liftoff T/W" → "Liftoff F/W", "Stage-2 ignition T/W" → "Stage-2 ignition F/W", "Upper-stage T/W at ignition" → "Upper-stage F/W at ignition"). Identifiers (`tw1`, `TW1_MIN`) and the comments in `src/widgets/capstone/_cap2-vehicle.ts` ("// liftoff T/W") are not shown and can stay. (The frontmatter `notes:` strings of this lesson and of `01-mechanics/03-newtons-laws`, `11-gnc/04-powered-descent`, `14-capstone/02-starship-architecture` also say T/W; they are author notes and not shown.)

### N11. `03-propulsion/01-thrust`: the widget `thrust-terms` labels the momentum term "ṁ·v", in the lesson whose point is the difference between $v_\text{exit}$ and $v_e$: CLASH (reverse case, low)

Places:
- `content/03-propulsion/01-thrust.md` (≈L143, s3, key "The thrust equation"): "$$F = \dot m\,v_\text{exit} + (p_e - p_a)\,A_e$$"; (≈L365, s5) "$$v_e \equiv \frac{F}{\dot m} = v_\text{exit} + \frac{(p_e - p_a)\,A_e}{\dot m}$$" — the text always writes the momentum term $\dot m\,v_\text{exit}$
- `src/widgets/propulsion/thrust-terms.tsx` (≈L160; shown in s4 at `::widget{name="thrust-terms"}`): "`momentum out: ṁ·v = ${(MOMENTUM / 1000).toFixed(0)} kN`" — a bare $v$ the lesson never uses for this; the same widget's readout is `label={<>Effective <M>{"v_e = F/\\dot m"}</M></>}`, so the reader can't tell which speed "v" is

Replacement:
- `src/widgets/propulsion/thrust-terms.tsx`: "momentum out: ṁ·v = " → "momentum out: ṁ·vₑₓᵢₜ = " (Unicode subscripts, as the widget already does for "pₑ"; or "ṁ·v_exit" if the label font lacks them)

### N12. `05-structures/04-buckling`: $k$ is the column's wavenumber ($k^2 = P/EI$) in sections 1–2 and the stiffness of the hoop "springs" ($k = Et/r^2$) in sections 3–4; section 1 calls the column "a mass on a spring", and the section-4 derivation compares straight back to the column: CLASH (low)

Places:
- `content/05-structures/04-buckling.md` (≈L55, s1 "Why a straight column fails sideways"): "It's the equation of a mass on a spring, $y'' + k^2 y = 0$ with $k^2 = P/EI$" — $k$ = wavenumber (it plays the oscillator's $\omega$)
- same (≈L59–66; ≈L84, s2 "How the ends are held"): "when $kL = n\pi$", "The same idea leads to the equation $\tan kL = kL$"
- same (≈L213, s3 "Thin shells: why the wall wrinkles"): "Every bit of the wall is sitting on a bed of springs, of stiffness $k = Et/r^2$ per unit area, made out of the hoops." — $k$ = stiffness, no warning
- same (≈L232–236, s4 "Where the 0.6 comes from", derivation): "Treat a strip of wall of unit width as a column resting on the spring bed of stiffness $k$." … "This is the Euler result again, $D(\pi/\lambda)^2$, with $\lambda$ in place of $L$" … "$$N = D\,s + \frac{k}{s}$$" — the column's old $k^2$ is now written $s = (\pi/\lambda)^2$ and $k$ is the springs, in a passage that points back at the column

Replacement:
- `content/05-structures/04-buckling.md` (s3): "of stiffness $k = Et/r^2$ per unit area, made out of the hoops." → "of stiffness $k = Et/r^2$ per unit area, made out of the hoops (a new $k$: a stiffness, not the column's $k$ of the first section)."

## Checked and consistent

Scope: all 161 lessons (6,239 lesson–symbol pairs, 70,548 occurrences, prose, displays, problem prompts, hints and solutions); 307 lesson–figure pairs (SVG text); 93 widgets that show symbols, each against the lesson that embeds it. About 400 flagged lesson–symbol pairs were read in place; those not listed in Notation are below.

- γ (heat-capacity ratio / flight-path angle, §9 "say which"): two meanings with a warning in `01-mechanics/11-thermo-gases` and `04-flight/06-ascent-trajectories`; one meaning only in `03-propulsion/04-delta-v-budgets`, `04-flight/04-supersonic-shocks` (with β shock angle, θ wedge angle, μ Mach angle), `04-flight/08-reentry`, `05-structures/07-vibrations-modes`, `08-attitude/06-rocket-6dof`, `10-orbits/02-conic-orbits`; `05-structures/04-buckling` γ = knockdown factor only; `11-gnc/03-ascent-guidance` δγ flight-path error only.
- M: `03-propulsion/06-compressible-flow` warns (":::note[A clash of symbols]", molar mass moved to $\mathcal M$); bending moment only in `05-structures/04-buckling` and `05-structures/06-vehicle-loads`; mass only in `01-mechanics/04-momentum-impulse` (μ = thrown mass, u = throw speed); Mach elsewhere, single meaning per lesson.
- T: thrust is $F$ in every lesson except `11-gnc/06-convex-landing` (N5); period vs satellite count in `10-orbits/11-orbit-zoo` (N1); `12-comms/04-channel-capacity` warns ("here, and only here, $T$ is a duration"); `08-attitude/05-eulers-equations` T = kinetic energy, τ = torque, single; `11-gnc/05-landing-guidance` T = time span only; `12-comms/14-satellite-networks` T is a point label in s3 and the period in s4 (a label on a figure point, reads fine).
- ε (emissivity, expansion ratio, structural coefficient, strain, specific energy, elevation mask, gyro bias): one meaning per lesson in every lesson that uses it (`pairscan.py`).
- σ (stress, Stefan–Boltzmann constant, standard deviation, pole real part, $\sigma = \Gamma/m$ in `11-gnc/06-convex-landing`): one meaning per lesson; stress only in 05-structures.
- μ: GM throughout 10-orbits; mass ratio only in `10-orbits/15-three-body` (which writes GM as $GM$ and has an $E$/$C_J$ note); thrown mass in `01-mechanics/04-momentum-impulse`; Mach angle in `04-flight/04-supersonic-shocks`; $\mu_\alpha$, $\mu_c$ always subscripted in 08-attitude and 09-control.
- τ: `07-electronics/19-actuators-power` warns ("That $\tau$ is a time, not the torque"); torque only in `08-attitude/05-eulers-equations` and `08-attitude/07-attitude-actuators`; both delays (ignition delay, drop life) in `03-propulsion/11b-injection-ignition` are times; pulse width in `12-comms/02-signals-bandwidth`; delay τ beside lag $\tau_a$, defined together, in `09-control/12-tvc-control`; `09-control/09-digital-control` is N6.
- θ pitch, α angle of attack, δ gimbal (§9): consistent in 04-flight, 08-attitude, 09-control; `04-flight/05-rocket-stability` writes the angular acceleration $\ddot\theta$ because α is taken (said so). φ, β, i in `10-orbits/08-launch-windows` and β (sun-beta), ρ in `13-systems/02-space-power`: one meaning each.
- k: `01-mechanics/09-oscillations` spring constant vs wavenumber, warned; `09-control/08-lqr` scalar $k$ vs matrix $K$, distinct; conductivity only in `06-thermal/01-heat-transfer-modes`; `05-structures/04-buckling` is N12.
- R: mass ratio only in `03-propulsion/05-staging`; Earth radius only in `13-systems/02-space-power`; range in `12-comms/11-optical-comms` (w beam radius, P(k) Poisson only in s5, far from P power).
- h / L / H (angular momentum): `10-orbits/01-two-body-problem` defines $L$ and $h$ as different quantities; `08-attitude/07-attitude-actuators` $L$ total, $\mathbf h_w$ and $h$ wheel, $H$ "momentum $H$" to be dumped, each defined where introduced; altitude is $z$ in 10-orbits (§9).
- e / E: eccentricity vs Euler's number vs charge in `03-propulsion/14-electric-propulsion` (standard, no shared equation).
- i / j: $j$ imaginary in `02-math/02-complex-numbers` (and the widget `euler-phasor`); i, j, k quaternion units in `08-attitude/02-quaternions`.
- q: `08-attitude/03-angular-velocity-kinematics` warns ("Aircraft texts call them p, q and r, and I'll keep q for the quaternion").
- λ / ν: `02-math/14-optimization` warns ("I'm sorry about the letter"); `03-propulsion/05-staging` uses ν for the multiplier "because λ is already taken by the payload ratio"; `10-orbits/11-orbit-zoo` λ = Earth central angle only; ν = Poisson's ratio, true anomaly or optical frequency, one per lesson.
- Q, L, G, C, I, P, K, N, η: `02-math/04-eigenvalues` ("with $I_d$ the identity"); `09-control/01-feedback` K warned in the text (recap: N8); `12-comms/12-gnss` ("a count here, not the noise power"); `12-comms/14-satellite-networks` ("It's no relation to the nadir angle"); `12-comms/08-link-budget` problem `freq-choice` names "received carrier power C"; `12-comms/04-channel-capacity` renames S to P explicitly.
- Two meanings far apart (different sections, no shared equation, each defined where used): `06-thermal/02-thermal-circuits` V voltage (s1) / volume (s5); `05-structures/07-vibrations-modes` V shear (s1–2) / gas volume (s6); `09-control/03-stability-poles` L broom length (s0) / loop gain (s5); `07-electronics/11-transistors-mosfet` L channel length (s2) / inductance (s7); `07-electronics/17-sensors` f specific force (s1) / frequency (s8); `09-control/13-lab-tvc-hopper` p pole (s3) / probability (s5); `02-math/13-probability-noise` ρ correlation / air density inside problem `propagate-q`, which defines it ("The air density is ρ"); `03-propulsion/11-turbopumps-feed` reuses $a$ for the speed of sound in the liquid in s6 and says so ("the speed of sound in the liquid, which I'll call $a$ again").
- $m_p$ = propellant mass in all 24 lessons that use it (payload is $m_L$ in `03-propulsion/05-staging` and `14-capstone/06-capstone-design`, $P$ in `14-capstone/01-falcon9-case-study` and `14-capstone/02-starship-architecture`, each single within its lesson).
- $v_e$ = effective exhaust velocity everywhere; the true exit speed is $v_\text{exit}$ in `03-propulsion/01-thrust` and `03-propulsion/08-nozzle-performance`, kept apart deliberately and consistently (widget label: N11).
- Figures: labels agree with their lessons in all 307 lesson–figure pairs except `convex-landing-ring-cone.svg` (N5); e.g. `gimbal-torque.svg` "τ = F ℓ sin δ", `rotational-dynamics-rod-inertia.svg` "L, the length of the vehicle" (consistent with keeping $L$ for the length in N3), `digital-control-zoh-delay.svg` "T/2", `deep-space-network-doppler-ranging.svg` "d = cτ/2", `orbit-zoo-footprint.svg` ε, λ, η, `inertial-navigation-chain.svg` b, ε.
- Widgets: labels agree with their lessons except `vehicle-workbook` (N10) and `thrust-terms` (N11); e.g. `pole-placement-pendulum` $K_\theta$, $K_\omega = -2\sigma/\mu_c$ (σ, ω_d defined on its sliders), `tvc-loop-designer` "0.5/(τa+τ)", `gimbal-mount` $F\,l\sin\delta$, `feedback-loop-delay` $T_d/\tau$, `kalman-1d-tracker` Q, R, `cooling-wall-temperature` $h_g$, $h_c$, `momentum-exchange` $h_w + I\omega$, `power-system-sizer` β* (defined in its caption), `lagrange-points` μ = m/(M+m).
- Optional polish, not misleading (not counted as clashes): `11-gnc/04-powered-descent` derivation "The burn with mass depletion": "That's $\Delta v_{burn} = v + g\,t_b$ again, now with nothing about the mass approximated." just after naming the same speed $v_0$ → "That's $\Delta v_{burn} = v_0 + g\,t_b$ again (the $v$ of before is this $v_0$), now with nothing about the mass approximated."; `12-comms/10-laser-physics` problem `radio-vs-laser-gain` solution "The radio wavelength is $\lambda = c/f$" in a lesson that writes frequency ν → "$\lambda = c/\nu$"; `13-systems/03-orbital-data-centers` problem `orbit-mass` hint "The array and the radiator both handle the full electrical power, $1.1 P$." where the text calls the compute power $P_c$ → "$P_e = 1.1\,P_c$".

## Could not settle

- `notes:` frontmatter strings (author notes using "T/W", "μ_c = 6F/(mL)" etc.) were treated as not shown to learners and not compared.
- Helper files in `src/widgets/*/_*.ts(x)` (e.g. `_momentum-exchange-art.ts`, `_laser-terminal-geometry.ts`, `_anatomy-scene.ts`, `_nozzle-bench-art.ts`, `_ctrla-splane.tsx`, `_scope.tsx`) are not tied to a lesson by name; only the labels that reach a lesson through the widget that imports them were compared. Labels built at run time from data tables were checked only where the template string is in the widget file.
- Glossary YAML entries are not part of a lesson and were not checked for within-lesson notation.
- N5: whether to move the lesson to $F$ (§9) or keep the literature's $\mathbf T$ with a sentence of explanation is the author's call; both replacements are given.
