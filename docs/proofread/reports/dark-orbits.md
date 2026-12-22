# dark-orbits: the dark theme (21 December 2026, 23:15)

The 17 interactive figures of `fig-orbits-gnc` and the 81 drawings of 08-attitude, 09-control, 10-orbits and 11-gnc.

**Result:** the dark theme holds. Two faults fixed, both captions that were true only in the light theme. Two more need a change in files that are not mine (below). No fault in any of the 81 drawings. Everything on the list was reached.

While looking I also found three faults that both themes had. They are fixed, and described in `fig-orbits-gnc-final.md` ("Found later"): seams between the colored cells of two maps, a "dashed" line that was solid, and a caption that called the planets circular.

## How I looked

- **Figures:** the sweep of `shots.ts --dark` at 1,280 px, 137 pictures: the first state, both ends of every slider, every option, every button. No fault on the tool's list. Beside the light theme at full size: the three maps drawn on a canvas (constellation-viewer, porkchop-plot, lagrange-points), launch-window-globe and orbit-3d's globe. The box that follows the pointer was tried on the eight figures with a plot; it can be read in all of them. On a phone in the dark I looked at the three maps only.
- **Drawings:** all 81 on sheets at 900 px each, the doubtful ones at full size. At 23:05, after others had changed the style and formula code, I photographed them all again: 53 are the same to the pixel, and the other 28 (among them `attitude-actuators-cmg`, which its reader had edited meanwhile) I looked at once more. They are still right. There is no fixed color, gradient or filter in any of them. What is drawn `solid` or `tone2` is a dot, an arrowhead or a body, never a shadow, a night side or soot, so the new classes `black` and `shade` are not needed here.
- **Words:** I searched the captions of the 17 figures and the lessons of the four parts for every word of color or shade and compared each with the picture.
- **Contrast,** computed from the theme's colors: the six series colors, both grays and the grid are stronger against the dark page than against the light one (series 7.8 to 10.0 in dark, 3.8 to 5.5 in light; faint gray 4.4 and 3.5; grid 1.27 and 1.22). Only the full ink is a little weaker, 14.8 and 15.8.

## Fixed

**`src/widgets/orbits/porkchop-plot.tsx`, caption.** The cells with the least launch energy are the darkest orange on the light page and the *brightest* on the dark one, so "deeper" said the opposite of the picture.

- Old: "Deeper color means less launch energy C3"
- New: "Stronger color means less launch energy C3"

**`src/widgets/orbits/lagrange-points.tsx`, caption.** The same: in the dark the hills at L4 and L5 are the lightest part of the map.

- Old: "Deeper shading is higher effective potential: hills at L4 and L5, wells at the two bodies."
- New: "The stronger the blue, the higher the effective potential: hills at L4 and L5, wells at the two bodies."

Both were looked at again in both themes, wide, and on a phone in the dark.

## Changes needed in files that are not mine

**1. `src/widgets/lib/iso/theme.css`** (the isometric toolkit). In launch-window-globe the left of the stand's base shows dark wedges between lighter faces. A face without shading is painted in `--anatomy-paper`, the color of the page. On the light page that lies between the lightest shade and the lit top, as it should. On the dark page (#131414) it lies between shade 1 (#121313) and shade 2 (#161717), so an unshaded face looks darker than a shaded one. In the block `:root[data-theme="night"] .iso {`:

- Old: `  --anatomy-top: #1e1f1f;`
- New: `  --anatomy-top: #1e1f1f;` and below it `  --anatomy-paper: #1b1c1c;`

I tried it by adding the rule to the open page: the wedges are gone. The other eight isometric figures look the same with it: the five I opened with and without (engine-plumbing, network-model, turbopump-cutaway, rocket-anatomy, gimbal-mount) show no visible difference, and in nozzle-bench, laser-terminal and momentum-exchange fewer than 400 pixels change. The light theme is not touched.

**2. `content/11-gnc/05-landing-guidance.md`, line 90** (caption of `landing-guidance-rest-to-rest`). In the dark the acceleration arrows are a light orange, not vermilion. This is the only "vermilion" in the lessons and figures. "Orange", the word used elsewhere, is true in both themes.

- Old: "The commanded acceleration (vermilion) falls in a straight line"
- New: "The commanded acceleration (orange) falls in a straight line"

## Interactive figures

- **conic-explorer** (both modes): right. The dark rims around the lettering do what the light ones do on the light page.
- **equal-areas:** right. The slice being swept is drawn at half strength, so it is darker than the others here and paler in the light theme; no words depend on it.
- **orbit-3d:** right. The dashed 0° meridian and the paler half of the orbit behind the globe can be made out.
- **kepler-anomalies:** right.
- **hohmann-transfer:** right.
- **launch-window-globe:** the globe, its coasts and both rings are right, and lit faces are lighter than shaded ones; the stand needs change 1.
- **cw-relative-motion:** right. V-bar and R-bar are as faint as in the light theme.
- **sun-sync-designer:** right. The Sun is the brightest disk.
- **constellation-viewer:** right. "Red means none": the empty cells are a dark red-brown. More satellites in view is a brighter blue here and a deeper one in the light theme; the caption names no direction.
- **porkchop-plot:** right after the change above. The blank corners can be told from the weakest cells as well as in the light theme.
- **lagrange-points:** right after the change above. The region the particle cannot enter is fainter than the rest here too, so "faded" holds.
- **ins-drift-growth:** right.
- **upper-stage-guidance:** right.
- **suicide-burn-lander:** right.
- **polynomial-divert:** right. Red marks what the engine cannot do, as the caption says.
- **bang-bang-landing:** right. The green band and the red stretches agree with the caption.
- **recovery-timeline:** right. The strips of the burns stand out from the orange area under the curve.

## Drawings

An asterisk marks a lesson that others were reading; nothing needed changing in those.

### 08-attitude (15)

- `rotations-3d-yaw-pitch-roll`: right.
- `rotations-3d-two-triads`: right.
- `rotations-3d-gimbal-lock`: right.
- `quaternions-axis-angle`: right.
- `quaternions-double-cover`: right.
- `angular-velocity-kinematics-coning`: right.
- `angular-velocity-kinematics-euler-axes`: right; "90° − θ" read at full size.
- `inertia-tensor-ellipsoid`: right; read at full size.
- `inertia-tensor-slender-rocket`: right.
- `eulers-equations-precession`*: right.
- `eulers-equations-three-spins`*: right.
- `rocket-6dof-pitch-plane`*: right; read at full size.
- `rocket-6dof-pendulum-fallacy`*: right.
- `attitude-actuators-gravity-gradient`*: right.
- `attitude-actuators-cmg`*: right.

### 09-control (23)

- `feedback-broom-pencil`: right.
- `feedback-block-diagram`: right.
- `feedback-hardware-loop`: right.
- `transfer-functions-reduction`: right.
- `stability-poles-map`: right.
- `stability-poles-geometry`: right.
- `pid-control-broom-terms`: right.
- `pid-control-spring-damper`: right.
- `frequency-domain-margins`: right.
- `frequency-domain-loop-sine`: right.
- `state-feedback-two-brooms`: right.
- `state-feedback-loop`: right.
- `lqr-gain-schedule`: right.
- `lqr-cost-bowl`: right; the "shaded error and push" of the caption can be seen.
- `digital-control-zoh-delay`: right.
- `digital-control-s-to-z`: right.
- `estimation-filters-blend`: right.
- `estimation-filters-cycle`: right.
- `kalman-filter-ellipses`: right.
- `kalman-filter-loop`: right.
- `tvc-control-bending-slosh`: right.
- `tvc-control-loop`: right.
- `lab-tvc-hopper-cascade`: right.

### 10-orbits (29)

- `two-body-problem-velocity-parts`: right; the dotted orbit is as faint in the light theme.
- `two-body-problem-barycenter`: right; the dotted circles are as faint in the light theme.
- `conic-orbits-family`: right.
- `conic-orbits-ellipse`: right.
- `vis-viva-excess-triangle`: right.
- `vis-viva-same-a`: right.
- `orbital-elements-ground-track`: right.
- `orbital-elements-angles`: right.
- `keplers-equation-equal-times`*: right.
- `keplers-equation-construction`*: right.
- `orbital-maneuvers-hohmann`*: right.
- `orbital-maneuvers-far-side`*: right.
- `oberth-plane-changes-squares`*: right.
- `oberth-plane-changes-triangles`*: right.
- `launch-windows-azimuth-triangle`*: right.
- `rendezvous-free-drift`: right.
- `rendezvous-lvlh-frame`: right.
- `perturbations-bulge-twist`: right.
- `perturbations-sun-sync`: right.
- `orbit-zoo-footprint`: right.
- `orbit-zoo-to-scale`: right.
- `interplanetary-phase-angle`: right.
- `interplanetary-patched-conics`: right.
- `lamberts-porkchop-cell`: right.
- `lamberts-porkchop-family`: right.
- `gravity-assist-hyperbola`*: right.
- `gravity-assist-two-frames`*: right.
- `three-body-balance`*: right.
- `three-body-potential`*: right.

### 11-gnc (14)

- `gnc-architecture-tilt`: right.
- `gnc-architecture-loop`: right.
- `inertial-navigation-chain`: right; the errors "in color" stand out from the gray signals.
- `inertial-navigation-fan`: right.
- `ascent-guidance-steering`: right.
- `ascent-guidance-price-vector`: right.
- `powered-descent-strip`: right.
- `landing-guidance-rest-to-rest`: right; only its caption calls the orange "vermilion" (change 2).
- `landing-guidance-divert`: right; the dotted path can be read at full size, and is as faint in the light theme.
- `convex-landing-ring-cone`: right.
- `booster-recovery-body-lift`: right.
- `booster-recovery-profile`: right; the burns are "in color", as the lesson says.
- `entry-guidance-corridor`*: right.
- `entry-guidance-bank`*: right.

## Left

- The guide lines in the grid's color (V-bar, R-bar, the Earth's path in sun-sync-designer, the line of apsides) and a few dotted paths in the drawings are very faint. They are just as faint in the light theme.
- Two descriptions for screen readers say "pale" of an area that is dark gray here (`orbital-elements-angles`, "a pale disk"; `oberth-plane-changes-squares`, "a large pale square"). They are heard, not seen beside the picture.

## Not reached

Nothing on the list. The figures were not looked at on a phone in the dark, except the three maps.
