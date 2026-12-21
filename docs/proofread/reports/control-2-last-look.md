# control-2, last look (21 December 2026)

Read as finished pages (desktop pictures in order, then the phone pictures), every figure larger, one variant of every problem worked before its solution, and the glossary entries that go with each lesson. Numbers recomputed with Octave or with the figures' own code.

## lqr

Read: all pages, all three figures, all seven problems, seven glossary entries.

Changed:

- Think block on the shape of J: "the error hangs about for a very long time" → "hangs around" (American).
- Where the Riccati equation comes from: "$P$ is what each unit of error will cost from here on" → "$P$ is what an error of 1 will cost from here on". The cost is $Px^2$, not $P$ per unit; the section before already says "the price of starting with an error of 1".
- LQR on the test rocket, first line: "Let's put the test rocket's pitch axis through it, at high speed." could be read as doing the calculation fast → "…through it, in the same fast dash through the lower atmosphere as before."
- Rule of thumb on scheduling: "Check the design at the breakpoints" used a word nobody had explained → "at the tabulated flight conditions (the *breakpoints*)".
- `place-pole-with-weights`, solution: "With many states there are infinitely many gains, each placing the poles somewhere different, and the weights choose which one we get." That is just as true of one state, so it was no contrast → "With many states there are many poles to place, and the weights choose them all at once."
- `expensive-control`, solution: "Here the two cases part company" pointed at the (a) and (b) of only one of its two prompts → "What that comes to depends on the sign of $a$."

Checked and right: K = [4.4817, 1.0453, 0.1544], poles −4.88 ± 4.05j (|s| = 6.34 against 6.39 for the two-state shortcut, so "a shade slower and less damped" is true); the bowl drawing's curves, its points A, B, C and its three small responses; expensive control in the figure (poles near −2).

Left: the widest display formulas (the scalar LQR box, the 3 × 3 matrices) scroll sideways on a phone, as formulas do everywhere in the course.

## digital-control

Read: all pages, all three figures, all seven problems, six glossary entries.

Changed:

- After the hold drawing: "For a signal that changes a lot during one step, the curve through the middles comes out a little flattened as well as late." The curve through the middles of the steps passes through the sampled values, so it is *not* flattened (the think block above it says as much); what is flattened is the smoothed staircase, which is what the drawing's dashed curve is (amplitude 0.975 = sinc of half a step). → "The dashed curve is a little flatter than the signal as well as late, because smoothing out the staircase averages the signal over a step, and a signal that changes a lot during one step loses some of its height in the average."
- Phase lost to sampling: the sentence and the formula both said "at the crossover frequency" → $\omega_c$ is now named in the sentence and the formula ends in "radians". It also fits a phone now.
- PID code: the two comments ran off the right edge of the code box on a desktop page ("# filtered derivative of the mea…") → each comment on its own line above the line it explains.
- Stability in discrete time: "the controller only ever sees the rocket through the staircase" is the wrong way around (the computer sees samples; the rocket sees the staircase) → "only ever reaches the rocket through the staircase".
- Glossary, z-transform: "Sampling maps $z = e^{sT}$." did not say what is mapped → "Sampling every $T$ seconds takes a continuous pole $s$ to $z = e^{sT}$."

Checked and right: crossover 9.05 rad/s, phase margin 62.2°, poles −4.2 ± 4.28j, largest |z| 0.793 at 20 Hz, stability edges 4.12 and 12.37 Hz, both drawings against their numbers.

## estimation-filters

Read: all pages, all three figures (the blend drawing in its new, wider version), all six problems, five glossary entries.

Changed:

- `tuning-q-r`, first wording: "Using the figure, describe what happens…" → "Describe what happens…". The problem is met in practice and in reviews, where there is no figure to use; it was the only problem in the course that leaned on one.

Checked and right: the filter's variance and lag (0.0101, 0.5 s, 5°), the bias error (0.49, printed ≈ 0.5), the blend (0.64 and 1.2), every entry of the three-step table, the settled gain 0.146 and the figure's 0.139 and 0.75 m, the heights and positions of the bands in the cycle drawing.

## kalman-filter

Read: all pages, both drawings, all six problems, six glossary entries.

Changed:

- Recap: "until the innovations are consistent ($y^2/S \approx 1$)" broke right after its opening parenthesis, on the desktop page and on the phone, leaving "(" alone at the end of a line → "Tune $R$ from sensor data, and $Q$ until the innovations are consistent, with $y^2/S$ averaging about 1."

Checked and right: 28 m/s, 2.5 m and 90 m; the covariance product; the derivation of the gain, term by term; the whole worked cycle (2.210, 1.1005, 1.010, 0.688, 0.343, 102.69, 20.54, 0.633); −12 Pa/m and "half at 6 km". The ellipses are drawn to the lesson's own equations: with $P^-$ from a unit circle sheared by 1 and the strip's half-width as $\sqrt R$, the last ellipse has to be 0.63 wide and 0.77 high, and it is.

For the app (not a lesson fault): a formula that follows an opening parenthesis can leave the parenthesis at the end of the line above. The closing side is taken care of; the opening side isn't. See the end of this report.

## tvc-control

Read: all pages, all three figures, all eight problems, seven glossary entries.

The two moment arrows in `tvc-control-loop.svg` are right as they now stand. The rocket leans to the right of its flight path. The air comes from ahead, so it pushes the body to the right; that force acts above the CG and turns the nose clockwise, further over (blue arrow, clockwise). The nozzle points left of the body's axis, so the side thrust is to the right as well; it acts below the CG and turns the nose counterclockwise, back (orange arrow, counterclockwise). The control law on the same drawing agrees: $\theta > 0$ asks for $\delta < 0$.

Changed:

- "the air meets the rocket at exactly the angle it leans, so $\alpha \approx \theta$" → "$\alpha = \theta$". It is exact under the two conditions the sentence sets, and the next section says "still with $\alpha = \theta$".
- "A flexible rocket adds a third ceiling … All three together:" There is one ceiling before it (actuator and delay share a formula), so the reader looks for a second one that isn't there → "adds a second ceiling … The floor and the two ceilings together:".
- "as in the 6-DOF lesson" → "as in the rigid-body lesson". The same lesson is called that everywhere else on the page, and its title is "The Rocket as a Rigid Body".
- Table, first row: "$\mu_c$, $\mu_\alpha$ ($\text{s}^{-2}$)" broke after its opening parenthesis on a phone → "$\mu_c$ and $\mu_\alpha$, in $\text{s}^{-2}$".
- Notch filter: "a narrow band around the frequency it's aimed at:" led into a formula in $\omega_b$ that nothing had named → "around the frequency $\omega_b$ it's aimed at:".

Checked and right: $\mu_\alpha \approx 4$ at 115 m/s and 0.35 s; the gains, the gust response, the crossover of 9.0 rad/s, the 46°, 18 dB and 20 dB; the think block with $\mu_\alpha = 12$; the floor's derivation and its 2.1 to 3; the ceiling of 16; every entry of both tables; the notch's 28 dB; the pendulum and the bent shape in the drawing are to scale; what this lesson quotes from the rigid-body and vibrations lessons, and what digital-control quotes from this one.

Left: the loop delay is written $\tau$ here and in the interactive figure's ruler ("0.5/(τa+τ)"), while feedback, frequency-domain and digital-control write $T_d$. It is defined where it is used and does not mislead; changing it would mean the lesson and `src/widgets/control/tvc-loop-designer.tsx` together.

## lab-tvc-hopper

Read: all pages, the drawing, the interactive figure in its five places (pictures and code), all six problems. The flights and the 256-flight runs below were flown with the lab's own simulation code.

Changed:

- Step 7, the hint: "remember the steady-wind offset from step 4, which goes as $a_w/K_{px}$." $a_w$ is defined only in the solution of a practice problem, and the question step 4 asks ("Where does that position error come from, and how large is it?") had no answer anywhere in the reading → "remember the steady-wind offset from step 4. The position loop has no integral term, so holding a lean against the wind takes a standing error, and it goes as $F_w/(mK_{px})$."
- What the model leaves out: "because this vehicle never flies fast enough for it to matter" contradicted the same sentence, whose "fast dash" was flown by the same rocket at 115 m/s → "because on a short hop the rocket never flies fast enough for it to matter".
- Step 5: "Restore the defaults, and raise…" The figure has no such control (**Reset** restarts the flight and keeps the gains) → "Turn the gusts off again, and raise…". And "do the same with the default gains" sent the reader looking for numbers they had just overwritten → "with the gains the figure started with, $K_{p\theta} = 1.5$ and $K_{d\theta} = 1.0$".
- Monte-Carlo section: "in jax-js. One compiled, vectorized step advances every flight" (the first time the course names the library) → "with jax-js, a library that compiles array arithmetic. One compiled step advances all the flights together".
- Same section: "dispersed cases" and "dispersions" were never explained → one short sentence after the table, "Engineers call these variations dispersions." Step 7's "dispersion plot" → "scatter plot".
- LQR section: the matrix sign function and the Hamiltonian matrix appear nowhere else and aren't needed → "The numerical method, if you'd like to look it up, is…".
- Opening: "starts the rocket sliding at about $g$ times the lean" gave an acceleration as if it were a speed → "accelerates the rocket at about…".
- "about $2{,}000 \times 9.81 = 19{,}600\,\text{N}$" → "$2{,}000 \times 9.81 \approx 19{,}600\,\text{N}$" (it's 19,620).
- `wind-offset`, solution: "about half as far again downwind as this" (British) → "about one and a half times as far downwind as this".

Checked and right: the under-tuned loop's swings (10°, 5.7°, 3.3°, 1.9°, 4.5 s apart); 1,605 kg and 1.9 m too high after 50 s of hovering without the mass model; the hop at a frequency ratio of 3.5 and its failure at 3.0; about 0.36 m of offset in a 5 m/s wind, which is the factor 1.56 of `wind-offset`; the soft loop, fine in calm air and lost in 15 m/s gusts; the stiff loop, which flies at 120 ms of delay and is lost at 140 (at 120 with a slower actuator); the starting gains, which still land at 200 ms; the damping ratios 0.05 and 0.4 of the coupled loops; both gain rows; six inversions; 88.7% for the reference gains with every failure 1.50 to 2.15 m downwind; and 98.0, 97.7, 92.2 and 35.2% for the LQR design at 20, 140, 160 and 200 ms.

The pictures of this figure are older than its file. The faults visible in them ("Press Fly" on a grid line, the last column of the gain table cut off, "90 %") are already gone from the code, and "Hopper" is nowhere a reader can see it.

Left: headings can't change, so "Two hundred and fifty-six" keeps its British "and".

## glossary-ctrl-2.yaml

Every entry read with its lesson. One change, the z-transform (above). `bun run check --part control`: 0 errors, 0 warnings.

## Files that are not mine

`src/app/content/Blocks.tsx`: a formula that follows an opening bracket or quotation mark can leave that character alone at the end of the line above. Seven other reports of this round mention it; I saw it in the kalman-filter recap (desktop and phone) and in a table of tvc-control (phone), and the lessons and glossaries have about 470 formulas that follow an opening parenthesis, so where it happens depends only on the width of the page. The cure is to put the character and the formula in one unbreakable span. I type-checked this in a copy; I have not seen it in a browser.

Old:

```tsx
          case "text":
            return raised(n.v);
```

New:

```tsx
          case "text":
            return raised(nodes[i + 1]?.t === "math" ? n.v.replace(OPENS, "") : n.v);
```

Old:

```tsx
          case "math":
            return <Tex key={i} v={n.v} />;
```

New (`.nowrap` is already in `base.css`):

```tsx
          case "math": {
            const before = nodes[i - 1];
            const open = before?.t === "text" ? OPENS.exec(before.v)?.[0] : undefined;
            return open ? <span key={i} className="nowrap">{open}<Tex v={n.v} /></span> : <Tex key={i} v={n.v} />;
          }
```

And above `Inlines`:

```tsx
/** A bracket or quotation mark that opens on a formula. It goes on the formula's line; the browser would leave it at the end of the line above. */
const OPENS = /[(["“]$/;
```
