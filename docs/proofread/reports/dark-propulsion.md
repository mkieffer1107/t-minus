# dark-propulsion: the dark theme (21 December 2026)

Fourteen figures (`fig-propulsion-b`) and the 91 drawings of the parts 00-preflight, 01-mechanics, 02-math and 03-propulsion.

**Result:** the dark theme holds. Two faults fixed, both of the same kind: pale lettering on a colored ground, in a figure. No fault in any drawing. No change is needed in a file that isn't mine. Everything on the list was reached.

## How I looked

- **Figures:** dark pictures at 1280 px of the first state, both ends of every slider and every option (89 states), beside the same states in light, and the extra states named below.
- **Drawings:** all 91 in both themes, side by side. I opened the doubtful ones at full size. Five were changed by other readers while I worked (`optimization-lagrange-tangent`, `staging-serial-parallel`, `turbopumps-feed-npsh`, `turbopumps-feed-injector`, `injection-ignition-elements`); I looked at those again as they stood at 22:11.
- **Measured, text:** every label against what is behind it, in both themes. Drawings (1,178 labels): the weakest is 3.5:1 in dark, 2.9:1 in light, and none under 6:1 is weaker in dark than in light. Figures (5,521 pieces of text over the 89 states, buttons, readouts and captions included): after the two repairs, everything is at 4:1 or better in dark except "All flows" in `engine-plumbing`, a button that is switched off (2.8:1, against 2.2:1 in light).
- **Measured, lines:** 1,553 lines of the drawings and of the ten flat figures (first state) against what is on either side of them. None fades in dark. The faintest are the dotted drop lines of `complex-numbers-phasor-sum`, about 2:1 in dark and 1.75:1 in light. The four isometric figures I judged by eye.
- **Searched:** no hard-coded color in the 91 drawings, the 14 figures or their helpers. Every `tone2` shape in the drawings is a material (a nozzle, a seat, a piston, a propellant grain), never a shadow, and nothing drawn `solid` is black by nature. So the new classes `shade` and `black` are not needed here.

## Fixed

**`src/widgets/propulsion/solid-grain-burn.tsx`** (lesson `solid-hybrid`), grain "End burner". The words "solid: burns only from the aft face" stand on the green propellant. In dark they were pale on a middling green, 2.5:1, and sank into it. They are now dark in both themes: 5.9:1 in dark, unchanged in light.

- Old, both labels: `color={C.fg}`
- New: `color={onProp}`, with `const onProp = "light-dark(var(--text), var(--bg))";`

**`src/widgets/propulsion/cooling-wall-temperature.tsx`** (lesson `engine-cooling`). When the wall is over its limit, its temperature is written across the wall itself. In dark the gray figures were weak there: 3.6:1 on the violet nickel (light: 4.6:1), 3.9:1 on the orange copper (light: 4.8:1). This is the number the figure is about, and nickel shows it as soon as it is picked. Now 6.1:1 and 6.7:1, unchanged in light.

- Old: no color given, so `--text-2`
- New: `color="light-dark(var(--text-2), var(--text))"`

I looked at both again in both themes.

## Figures looked at and right

The box under the pointer was tried in dark on the six figures that have one.

- **thrust-terms:** the sweep, and 3 and 12 km. The blue air and the orange exhaust agree with the caption; the gas in the engine is brighter than the plume.
- **rocket-equation:** the sweep, and the pointer.
- **staging-payload:** the sweep, and the pointer. The three curves stay apart.
- **nozzle-profile:** the sweep, and the pointer on both plots. The gas is blue where it is slower than sound and orange where it is faster, as the caption says.
- **expansion-altitude:** the sweep, 3.5 km (ideally expanded), 10 km (underexpanded), and ε 165 at 12 km (separated flow). The shock diamonds are the brightest part of the plume.
- **mixture-ratio-explorer:** the sweep, with all three fuels.
- **engine-cycle-diagram:** all seven cycles. Each fluid keeps its own color.
- **engine-plumbing:** all six cycles, and steps 1, 5 and 7 of the gas generator's flow. The tints can be followed from the tanks to the chamber.
- **turbopump-cutaway:** whole, taken apart, cavitating (the inducer turns orange), and with a part picked: it stands out from the rest, which step back.
- **cooling-wall-temperature:** the sweep, with both metals. One fault, above.
- **solid-grain-burn:** the sweep, with all four grains, and the pointer. One fault, above.
- **gimbal-mount:** at rest, and at both ends of pitch and yaw.
- **engine-workbook:** the sweep, with the three verdicts (attached, may detach, detaches).
- **nozzle-bench:** cut open and whole, and both ends of the three sliders. The inside of the bell stays darker than the cut metal.

## Drawings looked at and right

A number after a name is the contrast of its weakest label in dark, where that is under 4:1. In light the same label is weaker still (2.9 to 3.2:1).

**Preflight (3)**
- anatomy-of-a-rocket-thrust-weight
- flight-profile
- how-this-works-review-intervals

**Mechanics (26)**
- circular-motion-latitude: 3.8:1, "N", "S" and "equator" on the globe
- circular-motion-turntable
- fluids-streamtube: 3.5:1, "flow" on the blue
- fluids-tank-slab
- gimbal-torque: the center-of-gravity mark keeps two light and two dark quarters
- gravitation-newtons-cannon: 3.8:1, "planet"
- gravitation-radius-to-scale: 3.8:1, "center"
- momentum-impulse-firework
- momentum-impulse-one-throw
- newtons-laws-cut-free
- newtons-laws-seat
- oscillations-phasor-triangle
- oscillations-pogo-loop
- oscillations-slosh-pendulum: 3.5:1, "liquid" on the blue
- rotational-dynamics-rod-inertia: the center-of-gravity mark, as above
- rotational-dynamics-yoyo-despin
- thermo-gases-control-volume
- thermo-gases-piston-first-law: 3.5:1, "internal energy U" on the blue
- thermo-processes-adiabatic-piston
- thermo-processes-nozzle-energy
- units-estimation-mco-pass
- units-estimation-tank-scale: 3.8:1, "411 t at about 1,000 kg/m³" on the tank
- vectors-kinematics-ascent-velocity
- vectors-kinematics-curvature: 3.8:1, "Earth's center"
- work-energy-exhaust-frames
- work-energy-exhaust-slug: 3.8:1, "vehicle"

**Math (28)**
- approximations-small-angle
- approximations-tangent
- complex-numbers-multiply
- complex-numbers-phasor-sum: the dotted drop lines are faint in both themes, fainter in light
- eigenvalues-directions
- eigenvalues-thermal-modes
- first-order-odes-stores
- first-order-odes-tank: 3.5:1, "level falls" on the blue
- forced-response-force-phasors
- forced-response-pogo-loop
- fourier-aliasing
- fourier-stacked-harmonics
- laplace-transform-pitch-chain
- linear-algebra-determinant
- linear-algebra-rotation
- nonlinear-linearization-broom
- nonlinear-linearization-tangent
- numerical-integration-euler-circle
- numerical-integration-euler-rk4-step
- optimization-lagrange-tangent
- optimization-zigzag
- probability-noise-gaussian
- probability-noise-least-squares
- s-plane-poles
- second-order-odes-msd
- second-order-odes-root-triangle
- state-space-mode-split
- state-space-state-point

**Propulsion (34)**
- combustion-tank-volumes
- compressible-flow-energy: 3.8:1, "chamber"
- compressible-flow-wavefronts
- delta-v-budgets-gravity-component
- delta-v-budgets-map
- design-an-engine-chain: 3.8:1, "it asks" and the other quiet words in the boxes
- electric-propulsion-ion-grids: 3.8:1, "xenon is ionized"
- electric-propulsion-spiral
- engine-cooling-methods
- engine-cooling-wall-profile
- engine-cycles-feed-systems
- engine-cycles-tank-wall
- injection-ignition-chamber
- injection-ignition-elements: fuel is orange and oxidizer blue, as the lesson says
- injection-ignition-start
- nozzle-flow-area-velocity
- nozzle-flow-section: 3.8:1, "M < 1"
- nozzle-performance-bells: 3.8:1
- nozzle-performance-plumes
- rocket-equation-before-after
- rocket-equation-two-throws
- solid-hybrid-mass-balance
- solid-hybrid-star-grain: the port shows the page, darker than the propellant
- specific-impulse-energy-ceiling
- specific-impulse-tank-volumes: 3.8:1, "case"
- specific-impulse-test-stand
- staging-mass-stack
- staging-serial-parallel
- throttling-gimbaling-lever-arms
- throttling-gimbaling-ullage-settling
- thrust-control-volume: 3.8:1, "chamber"
- thrust-pressure-split
- turbopumps-feed-injector
- turbopumps-feed-npsh

## Seen on the way, not a matter of the theme, not changed

**`staging-payload`:** the axis counts the payload in percent, and the box under the pointer gives the same thing as a fraction ("0.1892" beside "10%"). Both are right. Making them agree needs a change in `src/widgets/lib/Plot.tsx`, which every plot uses.

## Checks

- `bun run typecheck`: clean.
- `bun test` on `widgets`, `qa-widgets-a`, `solid-grain`, `engine-plumbing`, `engine-plumbing-labels`, `gimbal-mount` and `nozzle-bench`: 144 pass, 0 fail.
- `shots.ts` on the 45 lessons of the four parts that have a drawing or a figure, in both themes: 0 possible faults.
- No drawing or lesson was edited, so `bun run check` was not needed.

## Not reached

Nothing on the list. The interactive figures of parts 01 and 02 were left to their own reader.
