---
id: aero-forces
title: Drag, Lift and Dynamic Pressure
summary: The quantity ½ρv² that sets the size of every aerodynamic force, the two coefficients that go with it, terminal velocity and the ballistic coefficient.
minutes: 90
prereqs:
  - atmosphere
exercises:
  - atmosphere
  - newtons-laws
objectives:
  - Compute dynamic pressure and the aerodynamic force on a body from its coefficients
  - Explain what $C_D$ and $C_L$ conceal and what they depend on (shape, attitude, Mach number, Reynolds number)
  - Find the terminal velocity, and say how it changes with altitude
  - Use the ballistic coefficient to compare how hard different bodies are to slow down
practice:
  - finish-the-parachutes
  - the-coefficient-box
  - coefficient-comparison
  - open-the-mains
  - coast-down
  - fire-the-drogues
  - land-in-the-field
terms:
  - dynamic-pressure
  - drag-coefficient
  - lift-coefficient
  - reynolds-number
  - ballistic-coefficient
  - terminal-velocity
  - reference-area
notes: Dimensional-analysis argument for F = C ½ρv²A (callback to units lesson). Falling booster terminal
  velocity example. Ballistic coefficient β = m/(C_D A) returns in reentry. Static figure aero-forces.svg
  (lift/drag definition); widget terminal-fall.
---

A Falcon 9 first stage coming back to land is a 28-metric-ton aluminum tube falling engines first. When it reaches the top of the dense atmosphere it's traveling at well over a kilometer per second.

It has no parachute and no wings. And yet by the time it's a few kilometers above the sea it's down to roughly 300 m/s, and nothing but the air has done that. The landing burn only has to remove what's left.

Why 300 m/s, and not 3,000? To answer that we need to know how hard air pushes on something moving through it, and nearly all of the answer is in one expression, $\tfrac12\rho v^2$. It sits inside every aerodynamic force in this book, so let's see where it comes from.

## Dynamic pressure

Hold your hand out of a car window and the air pushes it back. It pushes because your hand is shoving air out of the way, and air has mass, so moving it takes force. The natural first thing to ask is how much air the hand runs into each second, and how much momentum that air has.

It's easiest to sit on the body and let the air come to us. Then air of density $\rho$ streams toward a body of frontal area $A$ at speed $v$. In one second the body meets all the air in a cylinder of cross-section $A$ and length $v \times 1\,\text{s}$. So $vA$ cubic meters of air arrive every second, and since each cubic meter holds $\rho$ kilograms, the mass arriving every second is $\rho v A$. That's the [[mass-flow-rate]] of [the fluids lesson](lesson:fluids), $\dot m = \rho A v$, with the body's own outline playing the part of the pipe.

:::think
Suppose the body stopped all of that air dead. What force would it feel?

```formula
lhs: F
answer: rho * v^2 * A
vars: [rho, v, A]
symbols: {rho: \rho}
catch:
  - answer: rho * v * A
    say: That's the mass that arrives each second. What does each kilogram of it bring along?
  - answer: rho * v^2 * A / 2
    say: The half belongs to kinetic energy. A force is momentum per second, so count the momentum.
```

---

Seen from the body, every kilogram of that air is moving at $v$, so every kilogram carries momentum $v$. Stop it, and that momentum is gone. Each second the body takes it away from $\rho v A$ kilograms, and momentum removed per second is a force:

$$F = \rho v A \times v = \rho v^2 A$$
:::

::figure[In the body's frame the air streams in at speed v. Each second the body meets the air in a cylinder of its own cross-section, v times one second long, and that air brings its mass and its momentum with it.]{src="figures/aero-forces-air-swept.svg" alt="A body of frontal area A moving into still air, drawn in the body's frame so the air arrives at speed v. The air it meets in one second fills a cylinder of cross-section A and length v times one second, so its mass is rho v A and the momentum it carries in is rho v squared A."}

Stopping all the air dead is only a first guess, and in detail it's wrong. A real body doesn't stop the air, it pushes it aside, and some shapes do that far more gently than others. So the true force is some fraction or multiple of $\rho v^2 A$ that depends on the shape. But the size of it is set by this product, and you can try that on your hand. At 100 km/h, which is 28 m/s, with air at 1.2 kg/m³ and a palm of about a hundredth of a square meter, $\rho v^2 A$ comes to about 9 N, roughly the weight of a one-kilogram bag. That's the right sort of push.

:::think
Did we need the cylinder and the momentum to get here? Say you knew only that the force depends on the density $\rho$ (kg/m³), the speed $v$ (m/s) and the area $A$ (m²). Could it have come out as anything other than a number times $\rho v^2 A$?

---

Try $\rho^a v^b A^c$ and match its units against $\text{N} = \text{kg·m/s}^2$.

- Kilograms show up only in $\rho$, so $a = 1$.
- Seconds show up only in $v$, as $\text{s}^{-b}$, so $b = 2$.
- For meters, $-3a + b + 2c = 1$. With $a = 1$ and $b = 2$ that leaves $c = 1$.

So there's only one combination with the units of a force, and we'd have found it without any physics at all. What the units can't tell us is the number in front. This is the [[dimensional-analysis]] argument from [the units lesson](lesson:units-estimation), and it's why every formula for an aerodynamic force you'll ever meet has the same form.
:::

There's one convention to deal with before we give this a name. The $\rho v^2$ is always written with a factor of one half in front.

:::key[Dynamic pressure]
$$q = \tfrac12 \rho v^2$$

$q$ is the [[dynamic-pressure]], in pascals. It's the kinetic energy of the oncoming air per cubic meter, and it's the natural unit for aerodynamic force per unit area.
:::

The half changes nothing about the physics. Whatever number we put in front, the shape-dependent factor will soak it up, so all the half decides is what the coefficients in the next section will mean. It was chosen because $\tfrac12\rho v^2$ is a quantity with a meaning of its own, and the meaning comes from [[bernoulli-equation]]. For slow, steady flow at one height, Bernoulli says that along a streamline

$$p + \tfrac12\rho v^2 = \text{constant}$$

Follow the streamline that runs straight into the nose of the body. Far upstream the air has speed $v$ and pressure $p$. At the nose it has been brought to rest, so the $\tfrac12\rho v^2$ term is gone, and the pressure must have risen by exactly that much to keep the sum the same. So $q$ is the extra pressure the air piles up on the very front of a slowly moving body. (At high Mach numbers the rise is larger, which is a matter for [the lesson on shock waves](lesson:supersonic-shocks), but $q$ is still defined the same way.)

Look at what the formula does with speed. $q$ goes up in proportion to the density but as the *square* of the speed, so doubling the speed quadruples the load. Here are some values to calibrate against:

| Situation | $\rho$ (kg/m³) | $v$ (m/s) | $q$ (kPa) |
|---|:--:|:--:|:--:|
| Hand out of a car window at 100 km/h | 1.2 | 28 | 0.5 |
| Category 5 hurricane | 1.2 | 70 | 3 |
| Airliner cruising at 11 km | 0.36 | 250 | 11 |
| Falcon 9 at its highest load during ascent | 0.3 | 460 | ≈ 32 |

The rocket is in air a quarter as dense as the hurricane's, and it still sees ten times the load, because it's going more than six times as fast.

American sources quote $q$ in pounds per square foot. Since $1\,\text{psf} = 47.9\,\text{Pa}$, the last row is about 670 psf.

```problem
id: dynamic-pressure
level: 1
quick: true
params:
  rho: {range: [0.1, 1.2], step: 0.05}
  v: {range: [100, 600], step: 25}
derived:
  q: 0.5 * rho * v^2 / 1000
  qPa: 0.5 * rho * v^2
prompts:
  - |
    A rocket is moving at ${{v}}\,\text{m/s}$ through air of density ${{rho}}\,\text{kg/m}^3$. What is the dynamic pressure?
  - |
    Find $q$ for a vehicle traveling at ${{v}}\,\text{m/s}$ at an altitude where $\rho = {{rho}}\,\text{kg/m}^3$.
answer: q
unit: kPa
hint: $q = \tfrac12\rho v^2$ comes out in pascals. Divide by 1,000 to get kilopascals.
solution: |
  Half the density times the speed squared gives pascals, and dividing by 1,000 turns them into kilopascals:

  $$q = \tfrac12 \rho v^2 = \tfrac12 \times {{rho}} \times {{v}}^2 = {{qPa}}\,\text{Pa} = {{q:3}}\,\text{kPa}$$
```

## Drag and lift

So the force on a body is $q$ times an area times a pure number, and the pure number holds everything about the shape. The force doesn't have to point straight back, though. A tilted body gets pushed sideways as well. So we split the force into the part along the airflow and the part across it, and give each its own number:

$$D = C_D\,q\,A \qquad\qquad L = C_L\,q\,A$$

The drag $D$ points along the oncoming air, straight back, and the lift $L$ is perpendicular to it. $C_D$ is the [[drag-coefficient]] and $C_L$ is the [[lift-coefficient]].

::figure[Drag acts along the oncoming airflow and lift acts across it. Both grow when the body is tilted by an angle of attack α.]{src="figures/aero-forces.svg" alt="A rocket nose-up at an angle of attack alpha to the oncoming air. The total aerodynamic force splits into drag, along the airflow, and lift, across it."}

And $A$? It's called the [[reference-area]], and I should warn you that it's only a convention. For rockets and capsules people use the cross-section of the body. For aircraft they use the wing area, which isn't the area facing the wind at all. Nothing is wrong with either choice, since the coefficient just comes out bigger or smaller to make up for it, but it means a coefficient tells you nothing until you know which area it was divided by.

| Body | $C_D$ | Reference area |
|---|:--:|---|
| Flat plate, face-on | ≈ 1.2 | plate area |
| Skydiver, belly-down | ≈ 1 | frontal, about 0.7 m² |
| Modern car | 0.25–0.35 | frontal |
| Launch vehicle, subsonic | 0.2–0.3 | body cross-section |
| Launch vehicle, near Mach 1 | 0.4–0.6 | body cross-section |
| Blunt capsule, heat shield first | 1.3–1.5 | heat-shield area |
| Airliner in cruise | ≈ 0.03 | wing area |

Blunt things that face the wind squarely come out near 1. That's the same order as our stop-all-the-air guess, which in this notation is $C_D = 2$, since $\rho v^2 A$ is $2qA$. Slender things do several times better. And the airliner's 0.03 isn't a fair comparison with the rest, because a good part of its smallness comes from the big wing area it's divided by.

Let's put $D = C_D\,q\,A$ to work on a rocket, because the answer isn't what most people expect.

:::example[How large is the drag on a Falcon 9?]
At its highest load a Falcon 9 sees $q \approx 32\,\text{kPa}$. Take $C_D \approx 0.5$ on its body cross-section (diameter 3.66 m). How does the drag compare with the thrust of about 7,600 kN?

---

We need the reference area first, and for a rocket that's the circle of the body:

$$A = \frac{\pi d^2}{4} = \frac{\pi \times 3.66^2}{4} = 10.5\,\text{m}^2$$

Now the drag is the coefficient times $q$ times that area. With $q$ in pascals the force comes out in newtons:

$$\begin{aligned} D &= C_D\,q\,A = 0.5 \times 32{,}000 \times 10.5 \\ &= 168{,}000\,\text{N} \approx 170\,\text{kN} \end{aligned}$$

That's about 2% of the thrust. (The real figure is somewhat higher, because the payload fairing is wider than the body, but the conclusion doesn't change.)

So even at its worst moment, drag hardly slows a large rocket. If that's so, why does everybody watch $q$ so closely during ascent? Because it also sets the loads that try to bend and crush the structure, and those are what can break the vehicle. Drag itself costs an orbital launcher only 50 to 150 m/s out of about 9,400, as [the Δv budget lesson](lesson:delta-v-budgets) showed.
:::

```problem
id: the-coefficient-box
level: 2
cases:
  - {Df: 5.2, d: 3.66}
  - {Df: 5.4, d: 3.8}
  - {Df: 4.2, d: 3}
  - {Df: 4, d: 2.9}
params:
  Cd: {range: [0.34, 0.56], step: 0.01}
  qk: {range: [24, 34], step: 1}
derived:
  D: Cd * qk * pi * Df^2 / 4
  C: Cd * (Df / d)^2
  Af: pi * Df^2 / 4
  Ab: pi * d^2 / 4
prompt: |
  The aerodynamics group sends you one number for a new launcher near Mach 1.2: $C_D = {{Cd}}$, "based on the payload fairing", which is ${{Df}}\,\text{m}$ across. The program that computes your trajectories has a box for $C_D$, and works out its own reference area from the diameter of the first stage, ${{d}}\,\text{m}$. The dynamic pressure at that point of the flight is about ${{qk}}\,\text{kPa}$.

  What do you type in the box?
answer: C
hints:
  - The program has to end up with the right force. Which two things does it multiply to get there?
solution: |
  What has to come out right is the force, and the force is $D = C_D\,q\,A$. The aerodynamics group and the program use different areas for $A$, so they need different coefficients, chosen so that the products agree:

  $$C_D' \times \frac{\pi \times {{d}}^2}{4} = {{Cd}} \times \frac{\pi \times {{Df}}^2}{4}$$

  The $\pi/4$ cancels, and so does the dynamic pressure, which we didn't need:

  $$C_D' = {{Cd}} \times \left(\frac{ {{Df}} }{ {{d}} }\right)^2 \approx {{C:3}}$$

  Type the ${{Cd}}$ in as it stands and the program flies a rocket with about half the drag, and it won't complain.
```

```problem
id: drag-force
level: 1
params:
  q: {range: [15, 40], step: 1}
  Cd: {range: [0.25, 0.6], step: 0.05}
  d: {choice: [1.2, 2.4, 3.0, 3.66, 5.2, 9]}
derived:
  A: pi * d^2 / 4
  D: Cd * q * A
prompts:
  - |
    A rocket of diameter ${{d}}\,\text{m}$ is flying at a dynamic pressure of ${{q}}\,\text{kPa}$. Its drag coefficient, referred to its body cross-section, is ${{Cd}}$. What is the drag force?
  - |
    Find the drag on a ${{d}}\,\text{m}$-diameter launch vehicle with $C_D = {{Cd}}$ (based on the body cross-section) when $q = {{q}}\,\text{kPa}$.
answer: D
unit: kN
hint: The reference area is the circle $\pi d^2/4$. With $q$ in kPa and the area in m², the force comes out in kN.
solution: |
  The coefficient is referred to the body cross-section, so the reference area is the circle $A = \pi d^2/4 = \pi \times {{d}}^2/4 = {{A:5}}\,\text{m}^2$. Leave $q$ in kilopascals and the force comes out in kilonewtons:

  $$D = C_D\,q\,A = {{Cd}} \times {{q}} \times {{A:5}} = {{D:3}}\,\text{kN}$$
```

## What the coefficients conceal

The values in that table are typical figures, not constants of nature. All the hard physics has been swept into the one number: how the air separates from the body, where the shock waves sit, how thick the boundary layer is. So we'd better ask what that number can depend on, or we won't know when a value from a table can be trusted.

Dimensional analysis answers again, and it's the same argument as before with a longer list. Besides $\rho$, $v$ and the body's size $\ell$, the air has two more properties that could matter. One is its viscosity $\mu$, which says how strongly it resists being sheared. The other is its speed of sound $a$. That makes five quantities, and they're built from only three units, the kilogram, the meter and the second.

Three of them, say $\rho$, $v$ and $\ell$, can be multiplied together in the right powers to make any units we like. So we can take each of the other two and divide it by whatever combination of $\rho$, $v$ and $\ell$ has the same units, and what's left is a pure number. There are two quantities to do that to, so we get two pure numbers, and nothing else independent can be built. Five quantities less three units leaves exactly two, and the custom is to write both of them upside down:

$$Re = \frac{\rho v \ell}{\mu} \qquad\qquad M = \frac{v}{a}$$

The second is the [[mach-number]], which compares the vehicle's speed with the speed at which pressure waves travel through the air.

The first is the [[reynolds-number]], and it compares the air's inertia with its viscosity. You can see how by comparing two stresses. The stress it takes to stop the oncoming air is of order $\rho v^2$, as we found at the start. A viscous stress is the viscosity times a velocity gradient, and since the speed changes by about $v$ over a distance of about $\ell$, that's of order $\mu v/\ell$. Divide the first by the second:

$$\frac{\rho v^2}{\mu v/\ell} = \frac{\rho v \ell}{\mu}$$

So a coefficient can depend on the shape, the attitude, $Re$ and $M$, and on nothing else. Wind tunnels are built on that fact. A small model can stand in for the full-size vehicle, because if the shape, the angle, $Re$ and $M$ all match, the coefficients have to match too.

:::rule[Which one matters for rockets]
A launch vehicle flies at Reynolds numbers of $10^7$ to $10^9$. At values like these the flow over the body is fully turbulent, and the coefficients barely change with $Re$. The Mach number is what moves them: $C_D$ roughly doubles between Mach 0.8 and Mach 1.2. Treat $C_D$ as a function of Mach number, and as a constant only over a narrow range of speed.
:::

Attitude matters as well. A rocket flying exactly nose first has no lift. Tilt it by a small [[angle-of-attack]] $\alpha$ and it feels a sideways force roughly proportional to $\alpha$. On a launch vehicle that force is unwelcome, because it bends the structure, and [the Max-Q lesson](lesson:max-q) deals with it. On a returning capsule it's welcome, because it's how the capsule steers, and [the reentry lesson](lesson:reentry) uses it that way.

```problem
id: reynolds-number
level: 1
params:
  rho: {range: [0.2, 1.2], step: 0.1}
  v: {range: [100, 500], step: 50}
  L: {choice: [8, 40, 70, 121]}
  mu: {choice: [1.5, 1.6, 1.8]}
derived:
  Re: rho * v * L / (mu * 1e-5)
  ReM: Re / 1e6
prompt: |
  A vehicle ${{L}}\,\text{m}$ long flies at ${{v}}\,\text{m/s}$ where the air density is ${{rho}}\,\text{kg/m}^3$ and the viscosity is ${{mu}}\times10^{-5}\,\text{Pa·s}$. Find the Reynolds number based on length. Give the answer in millions.
answer: ReM
unit: million
hint: $Re = \rho v \ell/\mu$ is a pure number. Check that the units cancel.
solution: |
  Density times speed times length, divided by the viscosity:

  $$Re = \frac{\rho v \ell}{\mu} = \frac{ {{rho}} \times {{v}} \times {{L}} }{ {{mu}}\times10^{-5} } = {{Re:e2}}$$

  That's ${{ReM:3}}$ million. Inertia outweighs viscosity by many orders of magnitude, which is why viscosity only matters in a thin boundary layer right next to the skin.
```

```problem
id: coast-down
level: 3
cases:
  - {k: 0.92}
  - {k: 1.02}
  - {k: 1.2}
  - {k: 1.3}
params:
  Cp: {range: [0.34, 0.46], step: 0.02}
  m: {range: [60, 100], step: 5}
  dcm: {choice: [22, 25, 28]}
  v1: {range: [540, 640], step: 5}
  rho: {range: [0.55, 0.75], step: 0.05}
derived:
  d: dcm / 100
  A: pi * d^2 / 4
  tot: 9.81 + k * Cp * 0.5 * rho * (v1 - 8)^2 * A / m
  v2: round(v1 - tot / 2, 1)
  dv: v1 - v2
  a: dv / 0.5
  ad: a - 9.81
  vm: (v1 + v2) / 2
  q: 0.5 * rho * vm^2
  D: m * ad
  C: D / (q * A)
  naive: m * a / (q * A)
  part: dv / v1
require: part < 0.044
prompt: |
  A sounding rocket has burned out and is coasting straight up. Without its propellant it has a mass of ${{m}}\,\text{kg}$, and it's ${{dcm}}\,\text{cm}$ across. Radar measures its speed as ${{v1}}\,\text{m/s}$, and half a second later as ${{v2:.1f}}\,\text{m/s}$. A balloon that went up in the morning gives the air density at that height as ${{rho}}\,\text{kg/m}^3$.

  The design was based on a drag coefficient of ${{Cp}}$ at this speed, referred to the body's cross-section. What was it in flight?
answer: C
tolerance: 0.045
hints:
  - The radar tells you how quickly the rocket is slowing down. What is slowing it down?
  - There are two forces on a rocket coasting upward, and only one of them is the air. A free-body diagram, as in [Newton's laws](lesson:newtons-laws), settles it.
solution: |
  We want a coefficient, so we need the drag force, and the only thing that shows it is how fast the rocket is losing speed. It lost ${{dv:.1f}}\,\text{m/s}$ in half a second, a deceleration of ${{a:.1f}}\,\text{m/s}^2$.

  The air didn't do all of that. A rocket coasting upward is also being pulled back by gravity, which takes $9.81\,\text{m/s}^2$ of it and leaves ${{ad:3}}\,\text{m/s}^2$ for the drag:

  $$D = {{m}} \times {{ad:3}} \approx {{D:3}}\,\text{N}$$

  The speed halfway through was about ${{vm:int}}\,\text{m/s}$, so the dynamic pressure was $q = \tfrac12 \times {{rho}} \times {{vm:int}}^2 \approx {{q:3}}\,\text{Pa}$, and the cross-section is $\pi \times {{d}}^2/4 \approx {{A:3}}\,\text{m}^2$. So

  $$C_D = \frac{D}{q A} \approx {{C:3}}$$

  against the ${{Cp}}$ of the design. Forget the gravity and you'd get ${{naive:2}}$, and somebody would spend a month looking for drag that isn't there.
```

```problem
id: coefficient-comparison
type: self
level: 2
prompts:
  - |
    A data sheet gives $C_D = 0.30$ for a launch vehicle and $C_D = 0.03$ for an airliner. A colleague concludes that the rocket has ten times the drag of the airliner at the same dynamic pressure. Explain in three or four sentences what is wrong with that conclusion, and what else you would need to know.
  - |
    A colleague hands you a slip of paper that says "$C_D = 0.27$", measured on a small model of your launcher in a wind tunnel at Mach 0.3, and asks for the drag at the worst moment of the ascent, when the real vehicle is at Mach 1.5. Reply in four or five sentences. Say what you'd have to know before you could use the number, and which way you'd expect the answer to be wrong if you used it as it stands.
rubric:
  - A coefficient is tied to its reference area (body cross-section for a rocket, wing area for an aircraft), so coefficients with different reference areas cannot be compared directly
  - The force is $C_D\,q\,A$, so the areas (and the dynamic pressure) are needed to compare actual drag
  - $C_D$ is not a constant. It depends on Mach number, angle of attack and (weakly, for rockets) Reynolds number, so the flight condition it was quoted for must be known
solution: |
  A drag coefficient means something only together with its reference area, so the first thing to ask of any $C_D$ is which area it was divided by. A rocket's is divided by its body cross-section (about 10 m² for a Falcon 9), and an airliner's by its wing area (several hundred square meters). The force is $C_D\,q\,A$, so to get a drag we need that area and the dynamic pressure too. Set a rocket with $C_D = 0.30$ beside an airliner with $C_D = 0.03$ at the same $q$, and it's the airliner, with thirty or forty times the reference area, that has the larger drag.

  We'd also want to know the flight condition. $C_D$ changes with Mach number (for a rocket it roughly doubles near Mach 1) and with angle of attack, so a single value is good only near the speed and attitude at which it was measured. A number taken at Mach 0.3 belongs to the first twenty seconds or so of a flight. Use it near or above Mach 1 and the drag comes out too low, perhaps by half, so I'd ask for a test at the Mach number of the moment we care about. The model's smaller Reynolds number worries me less, because once the flow is fully turbulent the coefficient hardly changes with it.
```

## Terminal velocity

Now we can go back to the booster, and to start with let's just drop something. Gravity pulls it down with $mg$. Drag pushes up on it with $C_D\,\tfrac12\rho v^2 A$, which is nothing at all when the body is released and grows as it picks up speed. Newton's second law for the downward speed $v$ is

$$m\frac{dv}{dt} = mg - \tfrac12 \rho v^2 C_D A$$

:::think
This is a first-order ODE, though not a linear one, because of the $v^2$. Without solving it, find its [[steady-state]], the speed $v_t$ at which $dv/dt = 0$.

```formula
lhs: v_t
answer: sqrt(2 * m * g / (rho * CD * A))
vars: [m, g, rho, CD, A]
symbols: {rho: \rho, CD: C_D}
catch:
  - answer: sqrt(m * g / (rho * CD * A))
    say: Close. What happened to the one half in the drag?
  - answer: 2 * m * g / (rho * CD * A)
    say: That's the square of the speed. Check the units.
```

---

Set the right-hand side to zero. That says the drag has grown until it equals the weight:

$$mg = \tfrac12 \rho v_t^2 C_D A$$

Multiply both sides by 2, divide by $\rho\,C_D A$, and take the square root:

$$v_t = \sqrt{\frac{2mg}{\rho\,C_D A}}$$

This is the [[terminal-velocity]]. Below it the weight is the larger force and the body speeds up. Above it the drag is larger and the body slows down. Either way the speed heads for $v_t$, and it gets there on a timescale of roughly $v_t/g$.
:::

A few things about $v_t = \sqrt{2mg/(\rho\,C_D A)}$ deserve a second look. The square root is there because drag goes as the square of the speed. The units come out right: $mg/(\rho A)$ is newtons divided by kg/m, and $\text{N}/(\text{kg/m}) = \text{m}^2/\text{s}^2$, the square of a speed. And the timescale $v_t/g$ has a plain reason behind it. A body dropped from rest feels almost no drag at first, so it gains speed at $g$, and at that rate it would reach $v_t$ in a time $v_t/g$. Drag makes the last part of the approach slower than that, but it doesn't change the scale.

The formula also says which things fall fast. Heavy, compact bodies do, since $m$ is on top and $A$ underneath. And look at where $\rho$ is. Thin air gives a *higher* terminal velocity, because the body has to move faster through it before the drag adds up to the weight.

:::example[The falling booster]
A Falcon 9 first stage returning to land has a mass of about 28 t and falls engines first. For a blunt cylinder moving end-on, $C_D \approx 1$ is a reasonable rough figure. What is its terminal velocity at sea level, and on what timescale does it settle to it?

---

The reference area is the same circle as before, $A = 10.5\,\text{m}^2$. At sea level the air density is 1.225 kg/m³, so

$$\begin{aligned} v_t &= \sqrt{\frac{2 \times 28{,}000 \times 9.81}{1.225 \times 1.0 \times 10.5}} \\ &= \sqrt{42{,}700} \approx 207\,\text{m/s} \end{aligned}$$

That's about 740 km/h, or Mach 0.6. The timescale is

$$\frac{v_t}{g} = \frac{207}{9.81} \approx 21\,\text{s}$$

so a stage that comes into the lower atmosphere too fast loses most of the excess within a few tens of seconds.

Here's the answer to the question we started with. Drag can never slow the stage below about 200 m/s, and in practice the stage runs out of time before it gets all the way there, so it's still doing roughly 300 m/s when the landing burn starts. That speed, plus the gravity loss during the burn, is all the engine has to remove, and it's a small fraction of the speed the stage had at separation. On the way up, drag costs the vehicle very little. On the way down it does most of the braking.
:::

I've been talking as if the terminal velocity were one number for the whole fall, and it isn't, because $\rho$ is in the formula and $\rho$ changes with height. At 20 km the density is about 7% of its sea-level value (it's in the table in [the atmosphere lesson](lesson:atmosphere)). Since $v_t$ goes as $1/\sqrt\rho$, the same stage's terminal velocity up there would be $1/\sqrt{0.07}$, nearly four times higher.

Think about what that does to a falling body. It's always dropping into thicker air, where the terminal velocity is lower than it was a moment ago. So once drag takes hold, the body is always going faster than the local terminal velocity, always being slowed toward a target that keeps sinking ahead of it. It decelerates all the way down and never quite catches up.

The figure shows this. The dashed curve is the local terminal velocity, sinking as the air thickens, and the solid one is a body falling through it. The first slider sets the body's ballistic coefficient $\beta$, which we'll meet properly in the next section; for now read it as the body's mass per square meter of $C_D A$. The figure holds $C_D$ at its low-speed value, though, so the booster it opens with, at $\beta = 2{,}700$, is still near 500 m/s a few kilometers up. A real one has a larger $C_D$ above Mach 1, and it's down to about 300 m/s by the time it's four or five kilometers up.

::widget{name="terminal-fall"}

```problem
id: finish-the-parachutes
level: 1
params:
  m: {range: [6.5, 9.5], step: 0.5}
  n: {choice: [3, 4]}
  v: {range: [7, 9], step: 0.5}
derived:
  W: m * 9.81
  q: 0.5 * 1.225 * v^2
  Atot: 1000 * W / (0.8 * q)
  A1: Atot / n
  d: sqrt(4 * A1 / pi)
prompt: |
  This one is half done, and you finish it.

  A crew capsule of ${{m}}\,\text{t}$ is to come down on the sea at a steady ${{v}}\,\text{m/s}$ under ${{n}}$ equal parachutes. A round canopy has a drag coefficient of about $0.8$ on its full area, the area of the cloth laid out as a flat circle. How wide does each one have to be, laid out like that?

  **First,** the weight that has to be held up is $W = {{m}} \times 9.81 \approx {{W:3}}\,\text{kN}$.

  **Second,** at ${{v}}\,\text{m/s}$ in air at sea level the dynamic pressure is

  $$q = \tfrac12 \times 1.225 \times {{v}}^2 \approx {{q:3}}\,\text{Pa}$$

  **Third,** the capsule is neither speeding up nor slowing down. Say what that means for the drag, get the total area of cloth from it, and share it out.
answer: d
unit: m
hints:
  - At a steady speed the drag equals the weight, so $C_D\,q\,A = W$, with everything in newtons and pascals.
  - That's the area of all ${{n}}$ together.
solution: |
  A steady descent means the drag equals the weight, $C_D\,q\,A = W$, so the canopies together need

  $$A = \frac{W}{C_D\,q} = \frac{ {{W:3}} \times 1{,}000 }{0.8 \times {{q:3}} } \approx {{Atot:3}}\,\text{m}^2$$

  Divided among ${{n}}$ that's ${{A1:3}}\,\text{m}^2$ each, and a circle of that area is

  $$d = \sqrt{\frac{4A}{\pi}} \approx {{d:3}}\,\text{m}$$

  across. The real ones are this big: the main parachutes of Apollo and Orion are 25 and 35 meters wide. Coming down half as fast would take four times the cloth, all of it carried to space and back.
```

```problem
id: land-in-the-field
level: 3
params:
  m: {range: [3, 9], step: 0.5}
  vmax: {choice: [5.5, 6, 6.5]}
  w: {range: [4, 9], step: 1}
  L: {range: [300, 600], step: 50}
derived:
  Amin: m * 9.81 / (0.8 * 0.5 * 1.2 * vmax^2)
  dmin: sqrt(4 * Amin / pi)
  d: if(dmin <= 1.2, 1.2, if(dmin <= 1.5, 1.5, if(dmin <= 1.8, 1.8, if(dmin <= 2.1, 2.1, if(dmin <= 2.5, 2.5, 3)))))
  A: pi * d^2 / 4
  v: sqrt(m * 9.81 / (0.8 * 0.5 * 1.2 * A))
  t: L / w
  h: v * t
  slack: v / vmax
  n1: abs(dmin / 1.2 - 1)
  n2: abs(dmin / 1.5 - 1)
  n3: abs(dmin / 1.8 - 1)
  n4: abs(dmin / 2.1 - 1)
  n5: abs(dmin / 2.5 - 1)
require: [slack < 0.95, n1 > 0.04, n2 > 0.04, n3 > 0.04, n4 > 0.04, n5 > 0.04]
prompt: |
  An amateur rocket has a mass of ${{m}}\,\text{kg}$ when it comes down. It breaks if it lands faster than ${{vmax}}\,\text{m/s}$. The wind is ${{w}}\,\text{m/s}$, and downwind of the pad there are ${{L}}\,\text{m}$ of open field and then a road, which it mustn't reach.

  The parachutes on the shelf are $1.2$, $1.5$, $1.8$, $2.1$, $2.5$ and $3.0\,\text{m}$ across, each with a drag coefficient of $0.8$ on its circle. Choose the one that lets the parachute open as high as possible, and give that height. The rocket goes up straight, and drifts at the speed of the wind once the parachute is open. The air is at $1.2\,\text{kg/m}^3$ all the way down.
answer: h
unit: m
tolerance: 0.03
hints:
  - A bigger parachute lands more softly. What does it do to the drift?
  - Find the smallest parachute that lands slowly enough, and then the speed it really gives.
solution: |
  The two limits pull against each other. A big parachute lands gently and hangs in the wind for a long time, and a small one gets down before it has drifted far but lands hard. So we want the smallest one that doesn't break the rocket.

  At the greatest speed allowed, the drag has to equal the weight, so the area must be at least

  $$A = \frac{mg}{C_D\,\tfrac12\rho v^2} = \frac{ {{m}} \times 9.81 }{0.8 \times 0.5 \times 1.2 \times {{vmax}}^2} \approx {{Amin:3}}\,\text{m}^2$$

  which is a circle ${{dmin:3}}\,\text{m}$ across. The next size up on the shelf is ${{d}}\,\text{m}$, with ${{A:3}}\,\text{m}^2$, and under that one the rocket comes down at

  $$v_t = \sqrt{\frac{ {{m}} \times 9.81 }{0.8 \times 0.5 \times 1.2 \times {{A:3}} }} \approx {{v:3}}\,\text{m/s}$$

  The wind covers the field in ${{L}}/{{w}} \approx {{t:3}}\,\text{s}$, and in that time the rocket falls ${{v:3}} \times {{t:3}} \approx {{h:3}}\,\text{m}$. So that's the highest the parachute may open.

  Rockets that fly much higher than this carry two: a small one at the top, which lets them fall fast through most of the drift, and the big one a few hundred meters up.
```

```problem
id: terminal-velocity
level: 2
cases:
  - {thing: "a skydiver falling belly-down", m: 85, CdA: 0.7}
  - {thing: "a skydiver diving head-first", m: 85, CdA: 0.25}
  - {thing: "a Falcon 9 first stage falling engines-first", m: 28000, CdA: 10.5}
  - {thing: "a 9-metric-ton crew capsule falling heat-shield-first", m: 9000, CdA: 13}
  - {thing: "a 1.2-metric-ton test rocket falling tail-first with its engine off", m: 1200, CdA: 1.1}
params:
  rho: {choice: [1.225, 1.0, 0.9, 0.74]}
derived:
  vt: sqrt(2 * m * 9.81 / (rho * CdA))
  kmh: 3.6 * vt
prompt: |
  Estimate the terminal velocity of {{thing}}. Take the mass as ${{m}}\,\text{kg}$, the product $C_D A$ as ${{CdA}}\,\text{m}^2$, and the air density as ${{rho}}\,\text{kg/m}^3$.
answer: vt
unit: m/s
hint: At terminal velocity the drag equals the weight, $C_D A \times \tfrac12\rho v_t^2 = mg$.
solution: |
  At terminal velocity the drag equals the weight, $\tfrac12\rho v_t^2\,C_D A = mg$. Solve that for the speed and put the numbers in:

  $$v_t = \sqrt{\frac{2mg}{\rho\,C_D A}} = \sqrt{\frac{2 \times {{m}} \times 9.81}{ {{rho}} \times {{CdA}} }} = {{vt:3}}\,\text{m/s}$$

  That's about ${{kmh:int}}\,\text{km/h}$.
```

## The ballistic coefficient

In the terminal-velocity formula the body's own properties, $m$, $C_D$ and $A$, always turned up together. That's no accident, and you can see why by asking how hard drag decelerates a body. Divide the drag force by the mass:

$$a_{\text{drag}} = \frac{D}{m} = \frac{C_D A}{m}\,q$$

Everything about the *vehicle* is in the first factor, and everything about the *flight condition* is in $q$. The custom is to turn the vehicle factor upside down and give it a name.

:::key[Ballistic coefficient]
$$\beta = \frac{m}{C_D A} \qquad\Longrightarrow\qquad a_{\text{drag}} = \frac{q}{\beta}$$

The [[ballistic-coefficient]] $\beta$, in kg/m², measures how hard a body is to slow down. It's the mass per square meter of effective frontal area.
:::

A high $\beta$ means a dense, slender body, a lot of mass behind each square meter, and it goes through the air and keeps its speed. A low $\beta$ means a light, broad body, and the air stops it quickly.

The terminal velocity is tidier in these terms.

:::think
A body is falling at its terminal velocity. What dynamic pressure does it feel, in terms of its ballistic coefficient?

```formula
lhs: q
answer: beta * g
vars: [beta, g, rho]
symbols: {beta: \beta, rho: \rho}
catch:
  - answer: g / beta
    say: Try the units. You want pascals.
  - answer: sqrt(2 * beta * g / rho)
    say: That's the speed. The question is about the pressure, and it's a shorter answer.
```

---

At terminal velocity the drag just cancels the weight, so the drag deceleration $q/\beta$ equals $g$. Multiply by $\beta$ and $q = \beta g$.
:::

The speed follows from that. Write $q$ out and solve:

$$\tfrac12\rho v_t^2 = \beta g \quad\Longrightarrow\quad v_t = \sqrt{\frac{2\beta g}{\rho}}$$

Check it on the booster. Its $\beta$ is $28{,}000/(1.0 \times 10.5) \approx 2{,}700\,\text{kg/m}^2$, and $\sqrt{2 \times 2{,}700 \times 9.81/1.225}$ is 207 m/s again, give or take the rounding.

| Body | $\beta$ (kg/m²), roughly |
|---|:--:|
| Crew capsule hanging under its parachutes | 3 |
| Skydiver, belly-down | 120 |
| Starship falling belly-first | 300 |
| Crew capsule, heat shield first | 350–600 |
| Falcon 9 first stage, engines first | 2,700 |
| Ballistic-missile warhead | 10,000 |

These numbers span more than three orders of magnitude, and the bodies behave as differently as that suggests. The capsule under its parachutes comes down at 7 m/s, which is what the formula gives for $\beta = 3$ at sea level. The warhead is still hypersonic when it reaches the ground.

:::rule[Larger vehicles have larger β]
Scale a vehicle up by a factor $k$, keeping its shape, and its mass grows as $k^3$ while its area grows as $k^2$, so $\beta$ grows as $k$. A 70-meter launcher loses about 1% of its Δv to drag, and a model rocket of the same shape can lose half its altitude, for just this reason. It's also why a vehicle that wants drag, such as Starship on its return, turns broadside to the flow.
:::

:::warning[Check the definition]
American texts often give $\beta$ in pounds per square foot ($1\,\text{lb/ft}^2 = 4.88\,\text{kg/m}^2$), and some authors include $g$ and quote it in pascals. Work on satellite drag often uses the *inverse*, $C_D A/m$, under the same name. Look at the units before you use anyone's number.
:::

The ballistic coefficient comes back in [the reentry lesson](lesson:reentry), where it decides how high in the atmosphere a vehicle does its braking, and so how hot it gets. Before that, the next lesson looks at the moment in the ascent when $q$ is largest, [Max-Q](lesson:max-q).

```problem
id: open-the-mains
level: 3
params:
  b1: {range: [120, 180], step: 10}
  b2: {choice: [3, 3.5, 4]}
  n: {choice: [2.5, 3, 3.5, 4]}
derived:
  r: b1 / b2
  br: b1 / n
  pct: 100 * b2 / br
prompt: |
  A capsule comes down in two stages. First it hangs under small parachutes, the drogues, and falls steadily, with a ballistic coefficient $\beta_1$ for the whole assembly. Then the drogues are cut away and the big main canopies come out, and the ballistic coefficient drops to $\beta_2$. Suppose, to see the worst that could happen, that the mains open all at once, so quickly that the speed hasn't changed yet.
steps:
  - ask: |
      At that moment, what deceleration does the drag alone give the capsule?
    lhs: a_{\text{drag}}
    answer: g * b1 / b2
    vars: [b1, b2, g]
    symbols: {b1: \beta_1, b2: \beta_2}
    catch:
      - {answer: g * b2 / b1, say: "This comes out smaller than g, and the canopy has just become far bigger."}
      - {answer: g * (b1 / b2 - 1), say: "You've taken gravity off, which gives the net deceleration. The question is about the drag alone."}
      - {answer: g, say: "That was true a moment ago, under the drogues. What changed, and what didn't?"}
    hints:
      - The speed and the air are the same just before and just after, so the dynamic pressure is too.
      - Under the drogues the fall was steady. What does that say about $q$?
    solution: |
      Under the drogues the capsule was falling at its terminal velocity, so the dynamic pressure was $q = \beta_1 g$. The speed hasn't had time to change, so that's still the dynamic pressure when the mains are open. What has changed is the ballistic coefficient:

      $$a_{\text{drag}} = \frac{q}{\beta_2} = g\,\frac{\beta_1}{\beta_2}$$
  - ask: |
      Under the drogues the ballistic coefficient is ${{b1}}\,\text{kg/m}^2$, and under the open mains it's ${{b2}}\,\text{kg/m}^2$. How many $g$ is that deceleration? (It's also what the crew would feel.)
    answer: r
    unit: g
    tolerance: 0.01
    solution: |
      $$\frac{a_{\text{drag}}}{g} = \frac{ {{b1}} }{ {{b2}} } \approx {{r:3}}$$

      Nobody would do that to a crew, and the lines and the cloth wouldn't stand it either.
  - ask: |
      The load at opening must stay below ${{n}}\,g$. So a line is run around the rim of each canopy to hold it partly closed at first. To what percentage of its full $C_D A$ may it open in this first step?
    answer: pct
    unit: "%"
    hints:
      - Use your formula the other way. What ballistic coefficient gives ${{n}}\,g$?
      - The mass doesn't change, so $C_D A$ goes as $1/\beta$.
    solution: |
      The formula says the ballistic coefficient may drop by a factor of ${{n}}$ in one step and no more, to ${{b1}}/{{n}} \approx {{br:4}}\,\text{kg/m}^2$. Fully open it would be ${{b2}}$. The mass is the same in both, so $C_D A$ goes as $1/\beta$, and

      $$\frac{ {{b2}} }{ {{br:4}} } \approx {{pct:3}}\,\%$$

      of the full value is all we can use to begin with. The capsule then settles to a new, lower terminal velocity, the line is cut, and the canopy may open further. This is called reefing, and crew capsules do it in two or three steps.
```

```problem
id: fire-the-drogues
level: 3
cases:
  - {f: 0.82, ok: 0, verdict: "That's more than the drogues may be opened at. And there's no height in this result, so going higher or waiting longer doesn't help. The answer is 0. We'd have to find a stronger parachute, or give the capsule a lower ballistic coefficient."}
  - {f: 0.9, ok: 0, verdict: "That's more than the drogues may be opened at. And there's no height in this result, so going higher or waiting longer doesn't help. The answer is 0. We'd have to find a stronger parachute, or give the capsule a lower ballistic coefficient."}
  - {f: 1.12, ok: 1, verdict: "That's inside the drogues' limit. And there's no height in this result, so if the pressure is acceptable anywhere it's acceptable everywhere, and only the speed limit is left to decide."}
  - {f: 1.25, ok: 1, verdict: "That's inside the drogues' limit. And there's no height in this result, so if the pressure is acceptable anywhere it's acceptable everywhere, and only the speed limit is left to decide."}
  - {f: 1.4, ok: 1, verdict: "That's inside the drogues' limit. And there's no height in this result, so if the pressure is acceptable anywhere it's acceptable everywhere, and only the speed limit is left to decide."}
params:
  beta: {range: [400, 620], step: 20}
  vlim: {range: [170, 220], step: 10}
derived:
  q: beta * 9.81 / 1000
  qPa: beta * 9.81
  qlim: round(q * f, 1)
  rho: 2 * beta * 9.81 / vlim^2
  hv: 7 * ln(1.225 / rho)
  h: ok * hv
prompt: |
  A returning capsule has a ballistic coefficient of ${{beta}}\,\text{kg/m}^2$, and by the time its first parachutes, the drogues, are wanted it's falling at the terminal velocity of whatever air it's in. The people who make the drogues guarantee them for a dynamic pressure of up to ${{qlim}}\,\text{kPa}$ and a speed of up to ${{vlim}}\,\text{m/s}$, and both have to be respected.

  What's the greatest height at which they may be fired? If no height will do, answer 0. Take the air's density as $1.225\,\text{kg/m}^3$ at sea level, falling by a factor of $e$ every $7\,\text{km}$.
answer: h
unit: km
abs: 0.25
hints:
  - Take the two limits one at a time. What's the dynamic pressure of a body falling at its terminal velocity?
  - For the speed limit, find the density that makes the terminal velocity come out right, and then the height that has that density, as in [the atmosphere lesson](lesson:atmosphere).
solution: |
  There are two limits, so take them one at a time, the pressure first. At terminal velocity the drag deceleration $q/\beta$ equals $g$, so

  $$q = \beta g = {{beta}} \times 9.81 \approx {{qPa:3}}\,\text{Pa}$$

  or ${{q:3}}\,\text{kPa}$, against a limit of ${{qlim}}\,\text{kPa}$. {{verdict}}

  The speed limit, taken by itself, does depend on height. The terminal velocity is ${{vlim}}\,\text{m/s}$ where the air has a density of

  $$\rho = \frac{2\beta g}{v_t^2} = \frac{2 \times {{beta}} \times 9.81}{ {{vlim}}^2 } \approx {{rho:3}}\,\text{kg/m}^3$$

  and the exponential atmosphere has that density at $7 \times \ln(1.225/{{rho:3}}) \approx {{hv:3}}\,\text{km}$. Above that the capsule is falling too fast for the drogues.

  A real capsule is always a little faster than its local terminal velocity, because the air keeps thickening ahead of it, so both numbers are on the hopeful side. I'd want some room on each.
```

:::recap
- The dynamic pressure $q = \tfrac12\rho v^2$ sets the scale of every aerodynamic force. It's proportional to the density and to the square of the speed.
- Drag and lift are $D = C_D\,q\,A$ and $L = C_L\,q\,A$. The coefficients are pure numbers tied to a chosen reference area.
- A coefficient depends on shape, attitude, Reynolds number and Mach number. For rockets the Mach number matters most.
- The terminal velocity, $v_t = \sqrt{2mg/(\rho C_D A)}$, is the speed at which drag balances weight. It's higher in thin air, so once drag takes hold a falling body decelerates all the way down.
- The ballistic coefficient $\beta = m/(C_D A)$ sums up the vehicle: the drag deceleration is $q/\beta$, and $\beta$ grows with size.
:::

```problem
id: drag-deceleration
level: 2
params:
  m: {range: [3, 30], step: 1}
  Cd: {range: [0.8, 1.5], step: 0.1}
  d: {choice: [2.2, 3.66, 4, 5]}
  q: {range: [6, 30], step: 2}
derived:
  A: pi * d^2 / 4
  beta: 1000 * m / (Cd * A)
  a: 1000 * q / beta
  ag: a / 9.81
require: ag > 0.5 && ag < 9
prompt: |
  A returning vehicle has a mass of ${{m}}\,\text{t}$, a diameter of ${{d}}\,\text{m}$ and a drag coefficient of ${{Cd}}$ based on its cross-section. Find its ballistic coefficient, and then the deceleration due to drag, in units of $g$, when the dynamic pressure is ${{q}}\,\text{kPa}$.
answer: ag
unit: g
hints:
  - $\beta = m/(C_D A)$ with $m$ in kilograms and $A = \pi d^2/4$.
  - The deceleration is $q/\beta$, with $q$ in pascals. Divide by 9.81 to get it in $g$.
solution: |
  Start with the cross-section, $A = \pi \times {{d}}^2/4 = {{A:5}}\,\text{m}^2$. The ballistic coefficient is the mass, in kilograms, over $C_D A$:

  $$\beta = \frac{m}{C_D A} = \frac{ {{m}}{,}000 }{ {{Cd}} \times {{A:5}} } \approx {{beta:4}}\,\text{kg/m}^2$$

  The drag deceleration is the dynamic pressure, in pascals, over $\beta$, and dividing by 9.81 puts it in $g$:

  $$a_{\text{drag}} = \frac{q}{\beta} = \frac{ {{q}}{,}000 }{ {{beta:4}} } \approx {{a:3}}\,\text{m/s}^2 \approx {{ag:3}}\,g$$
```

```problem
id: terminal-velocity-expression
type: expression
level: 2
vars: {beta: [50, 5000], g: [1, 12], rho: [0.01, 1.3]}
symbols: {beta: \beta, rho: \rho}
lhs: v_t
prompt: |
  Write the terminal velocity of a falling body in terms of its ballistic coefficient $\beta$, gravity $g$ and the air density $\rho$.
answer: sqrt(2 * beta * g / rho)
catch:
  - {answer: sqrt(beta * g / rho), say: "What happened to the one half in the dynamic pressure?"}
  - {answer: 2 * beta * g / rho, say: "That's the square of the speed."}
answerTex: \sqrt{\dfrac{2\beta g}{\rho}}
hint: Start from drag = weight and collect $m/(C_D A)$ into $\beta$.
solution: |
  At terminal velocity the drag equals the weight, $C_D A\,\tfrac12\rho v_t^2 = mg$. Divide both sides by $C_D A$, and the right-hand side becomes $\beta g$, since $\beta = m/(C_D A)$:

  $$\tfrac12 \rho v_t^2 = \beta g \quad\Longrightarrow\quad v_t = \sqrt{\frac{2\beta g}{\rho}}$$

  The first form is easy to read: at terminal velocity the dynamic pressure equals $\beta g$.
```

```problem
id: subsonic-altitude
level: 3
params:
  beta: {range: [1500, 4000], step: 250}
  vs: {choice: [300, 320, 340]}
  H: {choice: [7, 7.5, 8]}
derived:
  rho: 2 * beta * 9.81 / vs^2
  h: H * ln(1.225 / rho)
require: rho < 1.0
prompt: |
  A spent stage with ballistic coefficient ${{beta}}\,\text{kg/m}^2$ is falling at its local terminal velocity. Using $\rho = 1.225\,e^{-h/H}\,\text{kg/m}^3$ with $H = {{H}}\,\text{km}$, at what altitude does its terminal velocity drop to ${{vs}}\,\text{m/s}$ (roughly the speed of sound)?
answer: h
unit: km
hints:
  - First find the air density at which $v_t = \sqrt{2\beta g/\rho}$ equals ${{vs}}\,\text{m/s}$.
  - Then invert the exponential atmosphere to get the altitude that has that density.
solution: |
  We want the air density at which the terminal velocity is ${{vs}}\,\text{m/s}$. From $\tfrac12\rho v_t^2 = \beta g$,

  $$\rho = \frac{2\beta g}{v_t^2} = \frac{2 \times {{beta}} \times 9.81}{ {{vs}}^2 } = {{rho}}\,\text{kg/m}^3$$

  Now find the altitude where the air is that dense. Divide $\rho = \rho_0 e^{-h/H}$ by $\rho_0$, take the logarithm, and solve for $h$:

  $$h = H \ln\frac{\rho_0}{\rho} = {{H}} \times \ln\frac{1.225}{ {{rho}} } \approx {{h:3}}\,\text{km}$$

  Above this altitude the air is too thin to hold the stage below the speed of sound. So a returning booster stays supersonic until it's deep in the lower atmosphere, and its grid fins have to work on both sides of Mach 1.
```
