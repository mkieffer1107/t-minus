# Editor's pass: batch `attitude`

Files: content/08-attitude/01-rotations-3d.md … 07-attitude-actuators.md, glossary-attitude.yaml.
Baseline before any edit: `bun run check --part attitude` 0 errors, 0 warnings.

## Open items

### 1. Glossary hover formulas after the first reader wrapped 11 `short` symbols in `$…$`

How the formula is chosen (src/build/pipeline.ts `glossaryFormula`, src/app/content/Term.tsx, AUTHORING §6):
a `formula:` key (supported, listed in the build's allowed keys) is shown as written; otherwise, if `short`
contains any math, no formula is shown; otherwise the display equation that `long` opens with is used.
Term.tsx draws `formula` on its own line above `short`; the Glossary page (src/app/pages/Glossary.tsx) shows
it above `short` and drops `long`'s first block when it is the same TeX, so a `formula:` must copy that
equation character for character.

Evidence: a script (scratchpad attitude-editor/formula-compare.ts) runs the build's own `glossaryFormula`
on the HEAD glossary and on the working copy. Before my edit, HEAD→now:

| entry | HEAD card formula | after first reader | now |
|---|---|---|---|
| direction-cosine-matrix | column matrix + $R_{ij}$ (from `long`) | none (lost) | same as HEAD, explicit `formula:` |
| quaternion-kinematics | $\dot q = \tfrac12 q\otimes[0,\omega_b]$ | none (lost) | same as HEAD, explicit `formula:` |
| pitch-plane-model | both forms of the model | none (lost) | same as HEAD, explicit `formula:` |
| control-moment-gyroscope | $\tau = \Omega_g\times h$ | none (lost) | same as HEAD, explicit `formula:` |
| yaw-pitch-roll, precession, control-moment, normal-force-slope, aerodynamic-moment, jet-damping, minimum-impulse-bit | none (`long` absent or opens with prose) | none | none: nothing was lost; the card shows the same `short`, now with the symbols typeset instead of printing `_` |

Decision: added `formula:` (copied exactly from each `long`'s opening equation) to the four entries that lost
it. Kept their `short`s: three of them repeat the equation inline, as they did at HEAD in plain text; the
`short` must stand alone because the Practice page's "which term is this?" question shows it without the
formula. Checked: `bun run check --part attitude` 0/0; the dev watcher regenerated
public/content/glossary.json (the glossary is not in src/generated/course.json; it is in
public/content/glossary.json and in each lesson's `terms` map in public/content/lessons/<id>.json): all
four entries carry `formula`, it equals `long[0]` (so the glossary page does not print it twice), and the
lesson term maps (rotations-3d, angular-velocity-kinematics, rocket-6dof, attitude-actuators) carry it to
the hover card. The seven others have no `formula` in HEAD or now.

control-moment-gyroscope `short` also reworded (sign): "produces a torque Ω_g × h" →
"takes a torque $\boldsymbol\Omega_g\times\mathbf h$ on the wheel, so the spacecraft feels an equal and
opposite torque". With the restored formula line $\boldsymbol\tau = \boldsymbol\Omega_g\times\mathbf h$ above
it, the old wording read as the torque on the spacecraft, which is $-\boldsymbol\Omega_g\times\mathbf h$
(the entry's own `long`: "acting on the wheel; the spacecraft feels the opposite"; attitude-actuators L313).

### (d) Glossary `precession`
dL = τ dt, so the tip of L moves along τ; τ = r × F is perpendicular to both the force and L (the spin axis).
The first wording ("at right angles to the applied torque") was false if "torque" means the torque vector;
the first reader's ("moves along the torque vector") can be read as "lines up with it". Now:
"The tip of $\mathbf L$, and the spin axis with it, moves in the direction of the torque vector, at right
angles to the force that makes the torque." Agrees with eulers-equations L292.

### Glossary `yaw-pitch-roll` long (found while settling (a))
"At θ = ±90° … yaw and roll become the same rotation" → "turn the vehicle about the same axis". At +90° a
positive yaw is the inverse of a positive roll, not the same rotation (see (a)); the new wording is true at
both signs.

### 2. rocket-6dof `trim-gimbal`: "a small fraction of the ±8° limit"
Computed |δ| = (μα/μc)·(w/V) over the whole parameter grid (V 30–70 step 5, w 3–12, l_cp 1.5–3): 0.119° (V 30,
w 3, l_cp 1.5) to 2.223° (V 70, w 12, l_cp 3), at most 27.8 % of 8°. "A small fraction" is not true of the
largest draws. L382 now "That's well inside the $\pm8°$ limit.", true for every draw. Nothing else changed.

### 3. Placement of `stuck-gimbal` and `pendulum-fallacy` (rule: the section that teaches the last thing needed)
- `stuck-gimbal` MOVED, whole and unchanged, from "A big rocket, and how to read the two numbers" to the end of
  "The linearized model" (now L277, after time-to-double-expression). It needs θ̈ − μαθ = μcδ with α = θ, the
  cosh response from rest and solving cosh(√μα t) = c with arcosh; all of that is taught in "The linearized
  model" (L227–L258, "It reaches twice its starting value when cosh(√μα t) = 2"). It uses nothing from the last
  section (Falcon-like example, reading μα and μc, trim against wind). `sample rocket-6dof --problem
  stuck-gimbal` now reports section "the-linearized-model".
- `pendulum-fallacy` LEFT in the last section. Its third rubric line and the second paragraph of its solution
  ("what decides stability is ... CP behind the CG gives μα < 0 ... gimbaling so that μcδ opposes any tilt")
  are the "Reading μα and μc" rule of the last section; that is the last thing it needs, though the fallacy
  itself is in "Six degrees of freedom".
- Every other problem of the batch was mapped to its section (awk over `## ` and `id:`); all sit in the section
  that teaches their last need, including the first reader's two moves (double-cover-telemetry,
  first-order-under-rotation).

### 4(a). rotations-3d, yaw and roll at pitch ±90°
Evidence: R = R_z(ψ)R_y(θ)R_x(φ) computed numerically. At θ = +90° the nose is (0,0,−1) (up, NED); a positive
yaw turns about +z (down), a positive roll about the nose (up); adding 10° to both leaves R unchanged; R
depends only on φ − ψ. At θ = −90° both turn about +z in the same sense and R depends on φ + ψ. The
euler-angles widget uses the same product and its pitch slider at +90° gives the + case. (Wikipedia's gimbal
lock page uses X-Y-Z and gets the sum; checked: that convention keeps α + γ, ours keeps φ − ψ.)
- L291 (lesson text sits at θ = +90°): "They do the same thing, in opposite directions." → "They do the same
  thing, spinning the rocket about its upright nose, only in opposite directions." Exactly true at +90°.
- L304 (think answer): "so their effects just add" was false at +90° (they subtract) → "so they merge into a
  single turn (by $\phi - \psi$, because the yaw axis points down and the nose points up)". Agrees with the
  matrix two paragraphs up.
- L364 (launch-pad-attitude solution) "yaw and roll describe the same rotation" → "turn the rocket about the
  same axis" (opposite rotations at +90°).
- glossary yaw-pitch-roll `long`: same fix, true at both ±90° (see above).

### 4(b). rocket-6dof pendulum think block (L62, L70)
The drawing (rocket-6dof-pendulum-fallacy.svg, alt text: "a rocket with its engine at the top"), the answer
(a hanging pendulum swung back by its weight) and Goddard's 1926 rocket (engine at the top, tanks below,
chosen for stability; his May 1926 rocket was the first with the motor at the base: Wikipedia "Pendulum
rocket fallacy", Clark University and NASA pages via web search) all describe the engine-on-top case.
- L62 → "Gravity pulls the rocket's CG down. Put the engine at the top, above the tanks, and the thrust pulls
  from above, so the rocket looks like a pendulum hanging from its engine. Is it stable for that reason?"
  (the first reader's version was right but put the engine-on-top case in a side clause; the question now
  sets up that rocket, above its tanks, as the drawing and Goddard's did).
- L70 'thrust "from below" (or from above)' → 'thrust "from above" (or from below)', so the answer names
  first the case the question asks about. "later designs moved it back to the bottom" checked and left.

### 4(c). rocket-6dof L55, axial vs normal force
For the lesson's own rocket at 50 m/s and 4°: N = 242 N, drag ≈ qS·C_D ≈ 1531 Pa × 1.13 m² × 0.3–0.5 ≈
520–870 N, so the axial part is the larger, and the first reader's text ("the part of it that turns the rocket
is a normal force") said true things but left the reader wondering about the rest. Now: "At a small angle of
attack most of it is usually drag, pushing back along the body's axis, but a force along the axis passes
through the CG and can't turn the rocket. What turns it is a *normal force* $N$, pushing across the body, and
for a slender body it acts as if it were applied at one point, the [[center-of-pressure]]."

### 5. "the problem below" pointers
HEAD had five pointers at unseen problems (angular-velocity-kinematics L76, inertia-tensor L247 and L289,
eulers-equations L278, rocket-6dof L144); all are rewritten in the working copy. A rescan of all seven lessons
for problem/below/above/next/last pointers finds one left, angular-velocity-kinematics L70 "the first problem
below" → climbing-turn-roll-gyro, which is `quick` and the next problem: correct. Each lesson has exactly one
`quick` problem. Moving stuck-gimbal broke no pointer (nothing names it).

## Problems moved
- rocket-6dof `stuck-gimbal`: "A big rocket, and how to read the two numbers" → end of "The linearized model".

## Other checks (nothing to change)
- Symbols outside `$…$` in printed text: none (scan of all seven lessons and the glossary; hits were only
  `answerTex`, `derived`, frontmatter author notes, `formula:` and `aka`, which the app typesets).
- Prompts sharing one solution: body-to-ned, quat-from-axis-angle, climbing-turn-roll-gyro, gyro-bias-drift,
  cylinder-transverse, gyroscopic-acceleration, control-moment, slew-time read right under each prompt.
- Negative placeholders: 30 variants of every problem sampled; no unparenthesized negative, no "+ −", no
  negative squared without brackets.
- No em dashes added; no heading, id, parameter range or frontmatter touched; no file outside the batch.

## Left, and why
- quaternions composite-angle solution: a, b (angles) next to bold 𝐚, 𝐛 (vector parts). The bold tells them
  apart and the next sentence names them; taste, left.
- Seven glossary entries (yaw-pitch-roll, precession, control-moment, normal-force-slope, aerodynamic-moment,
  jet-damping, minimum-impulse-bit) had no hover formula at HEAD either; nothing to restore.
- quaternion-kinematics and pitch-plane-model `short`s repeat the restored formula inline (they did at HEAD in
  plain text). Kept, because the Practice vocabulary question shows `short` without the formula.
- rotations-3d L302 "turning one is indistinguishable from turning the other": true as stated (the matrix
  depends on φ − ψ, printed just above); left.

## Checks run
`bun run check --part attitude` 0 errors 0 warnings after the glossary edits and again at the end;
`bun run check --lesson rotations-3d` and `--lesson rocket-6dof` 0/0 after each edit.
I did not run `bun run content`: the user's dev watcher (`bun scripts/content.ts watch`) was already running
and regenerates the same files; running a second build beside it risked racing it. The watcher's output was
read instead: public/content/glossary.json (written 21:01:13, after the glossary edit, and containing the new
wording) and public/content/lessons/*.json. The glossary is not in src/generated/course.json at all.
