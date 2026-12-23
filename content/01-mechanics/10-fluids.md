---
id: fluids
title: Fluid Pressure, Flow and Bernoulli's Equation
summary: Hydrostatic pressure, continuity and Bernoulli's equation, the fluid mechanics we need to follow propellant from the tank to the engine.
minutes: 90
prereqs:
  - work-energy
exercises:
  - newtons-laws
objectives:
  - Compute hydrostatic pressure in an accelerating vehicle, and say when in a burn a tank is loaded hardest
  - Apply continuity to relate area, velocity and mass flow rate, and size a line with it
  - Derive Bernoulli's equation from the work-energy theorem, use it, and say when it fails
  - Convert between pressure units (Pa, bar, psi, atm), and keep gauge and absolute pressure apart
practice:
  - size-the-line
  - which-tank-is-worse
  - venturi-meter
  - injector-sizing
  - blocked-holes
  - set-the-ullage
  - check-the-sheet
terms:
  - pressure
  - hydrostatic-pressure
  - mass-flow-rate
  - continuity-equation
  - bernoulli-equation
  - incompressible-flow
  - density
notes: "Rocket hooks: head pressure at the bottom of a LOX tank at 3 g; mass flow through a feed line;
  injector pressure drop via Bernoulli (v = sqrt(2 Δp/ρ)). State clearly Bernoulli is incompressible/inviscid;
  compressible flow comes in Propulsion."
---

The liquid-oxygen tank of a large rocket holds a column of liquid perhaps 15 meters tall. Sitting on the pad at $1\,g_0$, the liquid at the bottom of that column is at about $1.7\,\text{bar}$ more than the liquid at the top, just from the weight of what's above it. Near the end of the first-stage burn, when the [[g-load]] has climbed to 3 or more, a column that tall in an upper-stage tank, which is still full, adds about $5\,\text{bar}$ at the bottom. That's five atmospheres, and nobody has pressurized the tank yet.

That pressure matters twice over. The tank wall has to hold it. And the pump at the bottom of the tank depends on it, because a pump needs its liquid to arrive at a pressure comfortably above the point where the liquid would start to boil. From the pump on, it's pressure again that drives the liquid down the feed line, through the injector and into the combustion chamber. Following the oxygen along that path takes only three pieces of fluid mechanics, all of them old: how pressure grows with depth, how a liquid speeds up when its pipe narrows, and how pressure gets traded for speed.

## Pressure and hydrostatics

The [[pressure]] in a fluid is force per unit area, $p = F/A$, and it pushes perpendicular to any surface the fluid touches. Its SI unit is the pascal, $1\,\text{Pa} = 1\,\text{N/m}^2$, which is tiny (the air around you is at about a hundred thousand of them), so rocket engineers mostly use bigger units. You'll meet all of these:

| Unit | In pascals | Where it is used |
|:--|:--|:--|
| bar | $100{,}000$ | tank, chamber and feed pressures in engineering practice |
| atm | $101{,}325$ | sea-level reference pressure |
| psi | $6{,}894.76$ | US practice; $14.7\,\text{psi} = 1\,\text{atm}$ |
| MPa | $10^6$ | structures and materials (10 bar = 1 MPa) |

Why should pressure grow with depth? Because the liquid at the bottom is holding up the liquid above it. To make that exact we need the liquid's [[density]] $\rho$, in kg/m³, which connects a volume of liquid to its weight.

Take a thin horizontal slab of liquid at rest in the tank, as in the figure, with area $A$ and thickness $dz$. Call the pressure on its top face $p$, and on its bottom face, a distance $dz$ lower, $p + dp$. The liquid above pushes the slab down with $pA$, the liquid below pushes it up with $(p + dp)A$, and gravity pulls it down with its weight, its mass $\rho A\,dz$ times $g$. The slab isn't going anywhere, so the forces balance:

$$(p + dp)A - pA - \rho g A\,dz = 0$$

The $pA$ terms cancel, and dividing what's left by $A$ gives

$$dp = \rho g\,dz$$

::figure[A slab of liquid in a tank. The pressure below it must exceed the pressure above by its weight per unit area, so pressure grows steadily with depth. This vehicle is accelerating upward, and what that changes is the subject of the next section.]{src="figures/fluids-tank-slab.svg" alt="A propellant tank with ullage gas at pressure p zero. A slab of liquid of thickness dz, a depth h below the surface, is pushed down by p A, pushed up by (p plus dp) A, and pulled down by its weight rho g A dz. The vehicle accelerates upward."}

So every meter you go down, the pressure goes up by $\rho g$. (With $z$ measured upward, the same statement reads $dp/dz = -\rho g$.) A liquid's $\rho$ hardly changes with pressure, so we treat it as constant and integrate from the surface, where the pressure is $p_0$, down to a depth $h$:

:::key[Hydrostatic pressure]
$$p = p_0 + \rho\,g\,h$$

Here $h$ is the depth below the surface and $p_0$ is the pressure acting on the surface (from the atmosphere, or from the gas in the space above the liquid, which is called the [[ullage]]). The pressure depends on depth and density, and not on the shape of the container.
:::

That last point surprises people: a thin pipe and a wide tank filled to the same depth have the same pressure at the bottom, because nothing about the walls came into the argument.

Here are the densities we'll use, each at its storage temperature:

| Liquid | Density (kg/m³) |
|:--|:--:|
| liquid oxygen | $1{,}141$ |
| RP-1 (rocket kerosene) | about $810$ |
| liquid methane | about $422$ |
| liquid hydrogen | about $71$ |
| water | $1{,}000$ |

Liquid hydrogen is about a sixteenth as dense as liquid oxygen, so the same depth of it adds only a sixteenth as much pressure at the bottom of its tank.

:::warning[Gauge and absolute pressure]
A pressure gauge reads *gauge* pressure, relative to the surrounding atmosphere. A tank labeled "3 bar" on the pad may be at 4 bar absolute. The stress in the wall is set by the gauge pressure across it, while thermodynamics ([the following lessons](lesson:thermo-gases)) needs absolute pressure. So always say which one you mean when you write a pressure down.
:::

```problem
id: hydrostatic-head
level: 1
quick: true
cases:
  - {fluid: liquid oxygen, rho: 1141}
  - {fluid: RP-1, rho: 810}
  - {fluid: liquid methane, rho: 422}
  - {fluid: water, rho: 1000}
params:
  h: {range: [3, 40], step: 1}
derived:
  p: rho * g0 * h / 1e5
prompt: |
  What is the pressure difference between the top and the bottom of a ${{h}}\,\text{m}$ column of {{fluid}} ($\rho = {{rho}}\,\text{kg/m}^3$) at $1\,g_0$? Give the answer in bar.
answer: p
unit: bar
solution: |
  The difference is just the weight of the column per unit area, $\rho g h$. In pascals, and then in bar (dividing by $10^5$):

  $$\Delta p = \rho g h = ({{rho}})(9.80665)({{h}}) = {{p:3}}\times10^5\,\text{Pa} = {{p:3}}\,\text{bar}$$

  A handy figure to keep in your head: 10 m of water is about 1 bar.
```

```problem
id: psi-to-bar
level: 1
params:
  psi: {log: [30, 6000], sig: 2}
derived:
  bar: psi * 6894.76 / 1e5
  atm: psi / 14.696
prompt: |
  A pressure transducer reads ${{psi}}\,\text{psi}$. Convert the reading to bar. ($1\,\text{psi} = 6{,}894.76\,\text{Pa}$.)
answer: bar
unit: bar
solution: |
  Multiply by the number of pascals in a psi to get pascals, then divide by $10^5$ to get bar:

  $${{psi}}\times6{,}894.76 = {{bar:4}}\times10^5\,\text{Pa} = {{bar:4}}\,\text{bar}$$

  That's the same as ${{atm:4}}\,\text{atm}$. In psi, a gauge pressure is often written "psig" and an absolute one "psia"; here we just take the reading as given.
```

## The tank in flight

On the pad that's the whole story. In flight the vehicle is accelerating, and the liquid has to accelerate with it, which changes the pressure at the bottom.

:::think
Go back to the slab and let the tank accelerate upward at $a$. The same three forces act on it, and now they don't have to balance. How fast does the pressure grow with depth?

```formula
lhs: \frac{dp}{dz}
answer: rho * (g + a)
vars: [rho, g, a]
symbols: {rho: \rho}
catch:
  - answer: rho * g
    say: That's the slab at rest. Now something has to speed it up as well.
  - answer: rho * (g - a)
    say: Then a tank accelerating at g would have no pressure at the bottom. Which way does the extra push on the slab have to point?
  - answer: rho * a
    say: That would be enough to speed the slab up, but its weight still has to be held.
```

---

The slab isn't at rest anymore, so the forces on it don't add up to zero. Their sum has to be the slab's mass times its acceleration, Newton's second law:

$$(p + dp)A - pA - \rho g A\,dz = (\rho A\,dz)\,a$$

Cancel the $pA$ terms, divide by $A$, and move the weight term to the right:

$$dp = \rho\,(g + a)\,dz$$
:::

The push from below now has two jobs: hold the slab up, and speed it up along with the tank. And the sum $g + a$ is exactly what an accelerometer on the vehicle reads, the [g-load](lesson:newtons-laws) $n$ times $g_0$. As far as the liquid can tell, gravity has just got stronger, $g_\text{eff} = n\,g_0$, and the [[hydrostatic-pressure|hydrostatic formula]] goes through with $n g_0$ in place of $g$: $p = p_0 + \rho\,(n g_0)\,h$.

It works the other way too, and that way is a nuisance. During a coast, with the engines off, $n \approx 0$, and the liquid floats around its tank wherever it likes, which may not be over the outlet. So before an upper stage restarts its engines it fires small settling thrusters, called ullage motors, to push the propellant back down over the outlets.

:::example[The bottom of a LOX tank at 3 g]
A column of liquid oxygen (LOX) stands $15\,\text{m}$ high above the outlet, under an ullage pressure of $3.0\,\text{bar}$ (absolute), in a vehicle at a g-load of $n = 3$. What is the pressure at the outlet?

---

This is the tank from the start of the lesson, where I said the column adds about 5 bar at a g-load of 3, so we should land near 8 bar. We're after the pressure at a known depth in a liquid that isn't moving in its tank, and for that $p = p_0 + \rho\,(n g_0)\,h$ is enough.

The column's contribution is called the head, and with $g$ replaced by $n g_0$ it's $\rho\,(n g_0)\,h = 1{,}141\times3\times9.807\times15 = 5.04\times10^5\,\text{Pa} = 5.04\,\text{bar}$. Add the ullage pressure pushing on the surface: $p = 3.0 + 5.04 = 8.0\,\text{bar}$, as expected.

On the pad ($n = 1$) the head is only $1.68\,\text{bar}$ and $p = 4.7\,\text{bar}$. So for a given depth of liquid the bottom of the tank is loaded hardest when the g-load is highest. A tank that's feeding the engines drains while the g-load climbs, so its worst moment is whenever the depth times the g-load is largest, and that's what the wall there has to be sized for. This calculation is where the design of [pressure vessels](lesson:pressure-vessels) starts.
:::

```problem
id: tank-head-at-g
level: 2
cases:
  - {fluid: liquid oxygen, rho: 1141}
  - {fluid: RP-1, rho: 810}
  - {fluid: liquid methane, rho: 422}
params:
  h: {range: [4, 30], step: 2}
  n: {choice: [1, 2, 3, 4, 5]}
  pu: {range: [1.5, 4.0], step: 0.5}
derived:
  head: rho * n * g0 * h / 1e5
  p: pu + head
prompt: |
  A tank of {{fluid}} ($\rho = {{rho}}\,\text{kg/m}^3$) has ${{h}}\,\text{m}$ of liquid above the outlet and an ullage pressure of ${{pu}}\,\text{bar}$. What is the pressure at the outlet when the vehicle's g-load is $n = {{n}}$ (an accelerometer on board reads ${{n}}\,g_0$)? Answer in bar.
answer: p
unit: bar
solution: |
  At a g-load of $n$ the effective gravity is $n g_0$, so the head is $\rho (n g_0) h = ({{rho}})({{n}}\times9.80665)({{h}}) = {{head:3}}\times10^5\,\text{Pa} = {{head:3}}\,\text{bar}$.

  The ullage gas pushes on the surface as well, so we add its pressure: $p = {{pu}} + {{head:3}} = {{p:3}}\,\text{bar}$.
```

```problem
id: which-tank-is-worse
level: 3
params:
  m0: {range: [500, 600], step: 10}
  fr: {choice: [0.68, 0.7, 0.72, 0.74]}
  tw: {range: [1.25, 1.45], step: 0.05}
  h1: {range: [12, 18], step: 1}
  h2: {range: [3, 8], step: 0.5}
derived:
  P: 10 * round(fr * m0 / 10)
  me: m0 - P
  F: round(tw * m0 * 9.81, -2)
  p1: 1141 * h1 * F / m0 / 1e5
  p2: 1141 * h2 * F / me / 1e5
  diff: p2 - p1
  gap: abs(diff)
  a0: F / m0
  ae: F / me
require: gap > 0.25
prompt: |
  The first stage of a two-stage rocket burns at a steady thrust. The oxygen tank of the first stage drains while it does, and the oxygen tank of the second stage, higher up, stays full until its own turn comes. We'd like to know how hard the liquid presses on the bottom of each. Leave out the ullage pressure and the drag of the air.
steps:
  - ask: |
      At some moment the whole rocket has mass $m$, the engines push with $F$, and liquid of density $\rho$ stands to a depth $h$ in one of the tanks. How much pressure does the liquid add at the bottom of that tank? Write it with $\rho$, $h$, $F$ and $m$ only.
    lhs: \Delta p
    answer: rho * h * F / m
    vars: {rho: [400, 1200], h: [2, 30], F: [1e6, 1e7], m: [1e5, 6e5]}
    symbols: {rho: \rho}
    catch:
      - {answer: rho * h * m / F, say: "Upside down. More thrust should press the liquid harder against the bottom."}
      - {answer: F / m, say: "That's what an accelerometer on board reads. The liquid's density and depth come in too."}
    hints:
      - The liquid feels $g + a$. What's $g + a$, if the engines push with $F$ and the rocket weighs $mg$?
      - "The engines and the weight are the only forces on the rocket: $F - mg = ma$. See [Newton's laws](lesson:newtons-laws)."
    solution: |
      The liquid feels $g + a$, and Newton's second law for the rocket tells us what that is. From $F - mg = ma$ we get $a = F/m - g$, so $g + a = F/m$ and the gravity drops out. That's the accelerometer reading, $n g_0$. What the liquid adds is called its head, and it's

      $$\Delta p = \rho\,(g + a)\,h = \frac{\rho h F}{m}$$
  - ask: |
      The rocket lifts off at ${{m0}}\,\text{t}$ with a thrust of ${{F}}\,\text{kN}$ and burns ${{P}}\,\text{t}$ of propellant in its first stage. The oxygen in that stage ($1{,}141\,\text{kg/m}^3$) stands ${{h1}}\,\text{m}$ deep at liftoff and goes down steadily to nothing. How large is the head at the bottom of this tank at the worst moment of the burn?
    answer: p1
    unit: bar
    hints:
      - The depth goes down and the g-load goes up. Which changes by the larger factor?
      - When half the propellant is gone the depth has halved. Has the mass?
    solution: |
      The head goes as $h/m$, so which falls faster? By the end of the burn all of the depth has gone and only ${{P}}$ of the ${{m0}}\,\text{t}$. At every moment in between the depth has lost a larger share than the mass has, so $h/m$ only goes down, and the worst moment is the first one:

      $$\Delta p = \frac{\rho h F}{m} = \frac{1{,}141 \times {{h1}} \times {{F}} \times 10^3}{ {{m0}} \times 10^3 } \approx {{p1:3}} \times 10^5\,\text{Pa} = {{p1:3}}\,\text{bar}$$
  - ask: |
      The second stage's oxygen tank holds a depth of ${{h2}}\,\text{m}$ and stays full. How much larger is the worst head at its bottom, during the same burn, than the worst one in the first stage's tank? Give a negative answer if it's smaller.
    answer: diff
    unit: bar
    abs: 0.06
    hints:
      - Nothing drains here, so only the mass changes. When is it smallest?
    solution: |
      Here $h$ doesn't change, so the head grows all through the burn as the rocket gets lighter, and the worst moment is the last one, when ${{m0}} - {{P}} = {{me}}\,\text{t}$ is left:

      $$\Delta p = \frac{1{,}141 \times {{h2}} \times {{F}} \times 10^3}{ {{me}} \times 10^3 } \approx {{p2:3}} \times 10^5\,\text{Pa} = {{p2:3}}\,\text{bar}$$

      Compared with the ${{p1:3}}\,\text{bar}$ of the first stage's tank that's a difference of about ${{diff:.2f}}\,\text{bar}$. So a much shallower tank can turn out the harder one to build, only because it's still full when the g-load peaks. Many rockets throttle back near the end of the burn, and this is one of the reasons.
```

## Flow: continuity and mass flow rate

Now let the liquid move. Picture it running steadily through a pipe, where "steadily" means that if you stood at one spot and watched, nothing there would change with time. In a flow like that, mass can't pile up anywhere in the pipe, so whatever crosses one cross-section each second has to cross every other one too. That's the thing to count.

Watch one cross-section, of area $A$, for a short time $dt$. The liquid crossing it at speed $v$ moves on a distance $v\,dt$, so it fills a short slug of the pipe with volume $A\,v\,dt$ and mass $\rho A v\,dt$, like the shaded slugs in the figure below. Divide by $dt$ and we have the mass per second, the [[mass-flow-rate]]:

$$\dot m = \rho\,A\,v$$

where $v$ is the average speed across the section (the liquid near the wall moves slower than in the middle). Setting $\dot m$ equal at any two sections gives the [[continuity-equation]]:

:::key[Continuity]
$$\rho_1 A_1 v_1 = \rho_2 A_2 v_2 \qquad\text{and, if } \rho \text{ is constant,}\qquad A_1 v_1 = A_2 v_2$$
:::

You can see it in the figure. The two shaded slugs carry the same mass in the same time, so the one in the narrow part has to be longer, and the liquid there is moving faster. Speed goes inversely with area, and area goes as the diameter squared, so halving a pipe's diameter makes the liquid go four times as fast.

::figure[Steady flow through a pipe that narrows and rises. In a time $dt$ the same mass passes both sections, so the narrow section's slug is longer. The pressure forces on the two ends do work on the fluid between them.]{src="figures/fluids-streamtube.svg" alt="A pipe that narrows and rises from section 1 to section 2. A short, fat slug of length v1 dt and a long, thin slug of length v2 dt hold the same mass. Pressure p1 A1 pushes the fluid forward, p2 A2 pushes back, and the heights z1 and z2 are measured from a datum."}

A flow whose density we can treat as constant is called [[incompressible-flow|incompressible]], and then the simple form $A_1 v_1 = A_2 v_2$ is all we need. That's an excellent approximation for liquids at any speed a pump can produce, and for a gas moving well below the speed of sound, with a rough threshold at Mach 0.3. Past that, a gas's density changes as it speeds up, so continuity has to keep its $\rho$, and together with the gas's energy balance it decides the shape of a rocket nozzle, in [the de Laval nozzle](lesson:nozzle-flow).

:::example[Speed in a LOX feed line]
An engine produces $1\,\text{MN}$ at $I_{sp} = 300\,\text{s}$ with an oxidizer-to-fuel mass ratio of $2.5$. The LOX line has a diameter of $0.20\,\text{m}$. How fast does the LOX move?

---

Continuity gives a speed from a mass flow and an area. The diameter gives us the area, but nobody has told us the flow, so that has to come from the engine.

For the mass flow we borrow two results from the propulsion part: the [[specific-impulse|specific impulse]] times $g_0$ is the exhaust velocity, $v_e = 300\times9.807 = 2{,}942\,\text{m/s}$, and the thrust is $F = \dot m\,v_e$ (from the [thrust](lesson:thrust) lesson). So the total mass flow is $\dot m = F/v_e = 10^6/2{,}942 = 340\,\text{kg/s}$.

An oxidizer-to-fuel ratio of 2.5 means 2.5 kg of oxygen for every 1 kg of fuel, so the oxygen is $2.5/3.5$ of the total, $243\,\text{kg/s}$. The line's radius is $0.10\,\text{m}$, and continuity, $\dot m = \rho A v$, solved for $v$, gives

$$v = \frac{\dot m}{\rho A} = \frac{243}{1{,}141\times\pi(0.10)^2} = 6.8\,\text{m/s}$$

That's slower than you might guess for a pipe feeding a meganewton engine, and it's typical: feed-line speeds run from a few meters per second to about ten. Faster flow loses more pressure to friction and gives a bigger surge when a valve slams shut.
:::

```problem
id: feedline-speed
level: 2
cases:
  - {fluid: liquid oxygen, rho: 1141}
  - {fluid: RP-1, rho: 810}
  - {fluid: liquid methane, rho: 422}
params:
  mdot: {range: [20, 300], step: 10}
  d: {range: [80, 250], step: 10}
derived:
  A: pi * (d / 1000) ^ 2 / 4
  v: mdot / (rho * A)
require: v <= 12
prompt: |
  A feed line of inside diameter ${{d}}\,\text{mm}$ carries {{fluid}} ($\rho = {{rho}}\,\text{kg/m}^3$) at ${{mdot}}\,\text{kg/s}$. What is the average flow speed, in m/s?
answer: v
unit: m/s
hint: |
  Work out the area from the diameter first, and convert millimeters to meters before you do.
solution: |
  First the area of the line, with the diameter in meters: $A = \pi d^2/4 = \pi({{d}}\times10^{-3})^2/4 = {{A:5}}\,\text{m}^2$. Then continuity, $\dot m = \rho A v$, solved for the speed:

  $$v = \frac{\dot m}{\rho A} = \frac{ {{mdot}} }{ ({{rho}})({{A:5}}) } = {{v:3}}\,\text{m/s}$$
```

```problem
id: size-the-line
level: 1
params:
  md: {range: [200, 420], step: 20}
  r: {choice: [2.3, 2.6, 3.4]}
  vm: {range: [6, 9], step: 1}
derived:
  mo: md * r / (r + 1)
  r1: r + 1
  A: mo / (1141 * vm)
  dmin: 1000 * sqrt(4 * A / pi)
  raw: dmin / 25
  size: 25 * ceil(raw)
  off: raw - floor(raw)
  v: mo / (1141 * pi * (size / 1000) ^ 2 / 4)
require: [off > 0.08, off < 0.48]
prompt: |
  This one is half done, and you finish it.

  An engine uses ${{md}}\,\text{kg/s}$ of propellant altogether, ${{r}}\,\text{kg}$ of liquid oxygen ($1{,}141\,\text{kg/m}^3$) for every kilogram of fuel. The oxygen mustn't go faster than ${{vm}}\,\text{m/s}$ in its feed line, or a valve slamming shut would do damage. The pipe you can buy comes in inside diameters of 100, 125, 150 mm and so on, in steps of 25. Which size do you order?

  **First,** the oxygen's share of the flow:

  $$\dot m = \frac{ {{r}} }{ {{r1}} } \times {{md}} \approx {{mo}}\,\text{kg/s}$$

  **Second,** continuity gives the area this needs at the highest speed allowed:

  $$A = \frac{\dot m}{\rho v} = \frac{ {{mo}} }{1{,}141 \times {{vm}} } \approx {{A}}\,\text{m}^2$$

  **Third,** turn the area into a diameter, and pick from the shelf.
answer: size
unit: mm
abs: 0.5
hints:
  - A round pipe has an area of $\pi d^2/4$.
  - The diameter you find is one the shelf hasn't got. Does the next size up or the next size down keep the speed under the limit?
solution: |
  From $A = \pi d^2/4$,

  $$d = \sqrt{\frac{4A}{\pi}} = \sqrt{\frac{4 \times {{A}} }{\pi}} \approx {{dmin:4}} \times 10^{-3}\,\text{m} = {{dmin:4}}\,\text{mm}$$

  That's the smallest pipe that will do, because a narrower one makes the oxygen go faster. So we go up to the next size, ${{size}}\,\text{mm}$, and in it the oxygen moves at ${{v:3}}\,\text{m/s}$. We wouldn't go up further than we need, because a wider line is heavier and holds more oxygen that never gets burned.
```

## Bernoulli's equation

Continuity says the liquid speeds up in the narrow part of the pipe, but not what makes it. Something must: a slug entering the narrow section gets faster, so there's a net force pushing it forward, and in a level pipe the only thing around to push is the pressure. So the pressure behind it has to be higher than the pressure ahead. Before any algebra, then, I'd expect the pressure to be lower where the liquid moves faster. Speed gets bought with pressure, and the question is how much.

Go back to the pipe in the figure, take the flow as steady and frictionless, and watch all the liquid between section 1 and section 2 for a short time $dt$.

The liquid behind section 1 pushes on ours with a force $p_1 A_1$ through a distance $v_1\,dt$, so it does work $p_1 A_1 v_1\,dt$. The liquid ahead of section 2 pushes back with $p_2 A_2$ while ours advances $v_2\,dt$, so it takes away $p_2 A_2 v_2\,dt$. Now look at what multiplies the pressures: $A_1 v_1\,dt$ and $A_2 v_2\,dt$ are the volumes of the two slugs in the figure, and by continuity they're the same volume, call it $V$. So the net work by pressure is $(p_1 - p_2)\,V$.

What did that work do? Here's the step that makes this easy. The flow is steady, so the liquid in the middle of the pipe looks exactly the same after $dt$ as before. All that has happened is that a slug of volume $V$ has gone from section 1 and an identical one has appeared at section 2. It's as if one slug of mass $\rho V$ had been carried from section 1 to section 2. So the pressure has done its work, $(p_1 - p_2)\,V$, on a slug of mass $\rho V$, which has changed its speed and its height.

:::think
Finish it with the [[work-energy-theorem|work–energy theorem]] from [the work and energy lesson](lesson:work-energy): the total work done on something equals its gain in kinetic energy, $W = \Delta K$. The slug came in at speed $v_1$, leaves at $v_2$, and has climbed by $\Delta z = z_2 - z_1$. What pressure difference does that take?

```formula
lhs: p_1 - p_2
answer: rho * (v2 ^ 2 - v1 ^ 2) / 2 + rho * g * dz
vars: [rho, v1, v2, g, dz]
symbols: {rho: \rho, dz: \Delta z}
catch:
  - answer: rho * (v2 ^ 2 - v1 ^ 2) / 2
    say: That's right for a level pipe. This slug also had to be lifted.
  - answer: rho * (v2 ^ 2 - v1 ^ 2) / 2 - rho * g * dz
    say: Check the sign of gravity's work. Does lifting the slug take more pressure or less?
  - answer: rho * (v1 ^ 2 - v2 ^ 2) / 2 + rho * g * dz
    say: With this one, liquid that speeds up would need no push. Which kinetic energy is the final one?
  - answer: rho * (v2 ^ 2 - v1 ^ 2) + rho * g * dz
    say: The kinetic energy has a half in it.
```

---

The slug gains kinetic energy $\tfrac12\rho V(v_2^2 - v_1^2)$, and on the way gravity does work $-\rho V g\,(z_2 - z_1)$ on it (negative if it rises). The total work is the pressure's plus gravity's, so $W = \Delta K$ reads

$$(p_1 - p_2)V - \rho V g(z_2 - z_1) = \tfrac12\rho V(v_2^2 - v_1^2)$$

Every term has a $V$ in it, so divide it out, and take the gravity term to the right:

$$p_1 - p_2 = \tfrac12\rho\,(v_2^2 - v_1^2) + \rho g\,(z_2 - z_1)$$

The pressure behind the slug has to be higher by what it takes to speed the liquid up and to lift it.
:::

Now gather everything about section 1 on the left and everything about section 2 on the right:

$$p_1 + \tfrac12\rho v_1^2 + \rho g z_1 = p_2 + \tfrac12\rho v_2^2 + \rho g z_2$$

We never said where sections 1 and 2 were. They could be any two places along the flow, so the sum must be the same everywhere along it:

:::key[Bernoulli's equation]
$$p + \tfrac12\rho v^2 + \rho g z = \text{constant along a streamline}$$

Pressure, kinetic energy per unit volume and gravitational potential energy per unit volume are exchanged with one another. Where the fluid moves faster, the pressure is lower.
:::

That's [[bernoulli-equation]], and it confirms the guess: in a level pipe, wherever $v$ goes up, $p$ comes down. Every term has the units of pressure, which are also those of energy per volume ($\text{J/m}^3$), so it's the energy equation for [[incompressible-flow]], each kind of energy counted per cubic meter. Check it on a case we know: stop the flow, $v = 0$, and $p + \rho g z$ is constant, so going down by $h$ raises $p$ by $\rho g h$. That's hydrostatics back again.

```problem
id: venturi-meter
level: 3
params:
  D: {range: [160, 240], step: 20}
  q: {choice: [0.6, 0.65, 0.7, 0.75]}
  v0: {range: [4, 8], step: 0.5}
  k: {choice: [1.3, 1.5, 1.8, 2.2]}
derived:
  dt: 5 * round(q * D / 5)
  a: (dt / D) ^ 2
  a1: 1 - a ^ 2
  dp: sig(0.5 * 1141 * v0 ^ 2 * (1 / a ^ 2 - 1) / 1000, 3)
  v2: sqrt(2 * dp * 1000 / (1141 * a1))
  A2: pi * (dt / 1000) ^ 2 / 4
  md: 1141 * A2 * v2
  top: 5 * round(dp * k / 5)
  up: sqrt(top / dp)
  most: md * up
prompt: |
  There's a way to measure the flow in a feed line with nothing moving inside it. Narrow the pipe for a short stretch, smoothly, and read the difference in pressure between the full pipe and the narrow part. It's called a Venturi meter. This one sits in a level line on a test stand and carries liquid oxygen, at a pressure high enough that it won't boil even where the pressure is lowest.
steps:
  - ask: |
      The narrow part has an area $A_2$, and we'll write $a = A_2/A_1$ for its share of the full pipe's area. The pressure is lower there by $\Delta p$. How fast does the liquid move in the narrow part? Leave out friction.
    lhs: v_2
    answer: sqrt(2 * dp / (rho * (1 - a ^ 2)))
    vars: {dp: [1e4, 3e5], rho: [400, 1200], a: [0.2, 0.7]}
    symbols: {dp: \Delta p, rho: \rho}
    catch:
      - {answer: sqrt(2 * dp / rho), say: "That would be right if the liquid were standing still in the full pipe. How fast is it going there?"}
      - {answer: sqrt(2 * dp / (rho * (1 - a))), say: "Close. The speeds are in the ratio of the areas, and Bernoulli wants their squares."}
      - {answer: a * sqrt(2 * dp / (rho * (1 - a ^ 2))), say: "That's the speed in the full pipe. The narrow part is faster."}
    hints:
      - Bernoulli has two unknown speeds in it. What else connects them?
      - Continuity gives $v_1 = a\,v_2$.
    solution: |
      The line is level, so Bernoulli leaves $p_1 - p_2 = \Delta p = \tfrac12\rho\,(v_2^2 - v_1^2)$. That has two unknown speeds in it, and continuity connects them: $A_1 v_1 = A_2 v_2$, so $v_1 = a v_2$. Put that in and solve:

      $$\Delta p = \tfrac12\rho v_2^2\,(1 - a^2) \qquad\Longrightarrow\qquad v_2 = \sqrt{\frac{2\,\Delta p}{\rho\,(1 - a^2)}}$$
  - ask: |
      The pipe is ${{D}}\,\text{mm}$ across inside, the narrow part is ${{dt}}\,\text{mm}$ across, and the gauge between them reads ${{dp}}\,\text{kPa}$. The oxygen has a density of $1{,}141\,\text{kg/m}^3$. How many kilograms go by each second?
    answer: md
    unit: kg/s
    tolerance: 0.025
    hints:
      - The share $a$ is a ratio of areas, and you have diameters.
      - Once you know $v_2$, the flow is $\rho A_2 v_2$.
    solution: |
      The areas go as the squares of the diameters, so $a = ({{dt}}/{{D}})^2 \approx {{a:4}}$ and $1 - a^2 \approx {{a1:4}}$. The speed in the narrow part is

      $$v_2 = \sqrt{\frac{2 \times {{dp}} \times 10^3}{1{,}141 \times {{a1:4}} }} \approx {{v2:4}}\,\text{m/s}$$

      The narrow part has an area $\pi \times ({{dt}} \times 10^{-3})^2/4 \approx {{A2:4}}\,\text{m}^2$, so

      $$\dot m = \rho A_2 v_2 = 1{,}141 \times {{A2:4}} \times {{v2:4}} \approx {{md:3}}\,\text{kg/s}$$
  - ask: |
      The engine people want to raise the flow. Your gauge goes up to ${{top}}\,\text{kPa}$. What's the largest flow this meter can measure with it?
    answer: most
    unit: kg/s
    tolerance: 0.025
    hints:
      - How does the flow go with $\Delta p$ in your formula? You don't need to put the numbers in again.
    solution: |
      In the formula the flow goes as $\sqrt{\Delta p}$ and nothing else has changed, so

      $$\dot m_{\max} = {{md:4}} \times \sqrt{\frac{ {{top}} }{ {{dp}} }} \approx {{most:3}}\,\text{kg/s}$$

      The gauge has room for {{k}} times the present reading, or close to it, and that's room for only {{up:3}} times the flow. If the engine is to go beyond that, you need a gauge with a longer range or a wider throat.
```

## Injectors, drains, and where Bernoulli fails

The case we care about most is the injector. Liquid waits in a manifold behind the injector plate, then squirts through small holes into the chamber, which is at a lower pressure.

:::think
In the manifold the liquid moves slowly compared with the jet, and both ends of the hole are at about the same height. If the pressure falls by $\Delta p$ from one side of the plate to the other, how fast is the jet?

```formula
lhs: v
answer: sqrt(2 * dp / rho)
vars: [dp, rho]
symbols: {dp: \Delta p, rho: \rho}
catch:
  - answer: sqrt(dp / rho)
    say: The units are right. Look again at the kinetic term in Bernoulli's equation.
  - answer: 2 * dp / rho
    say: That's the square of the speed.
```

---

Since the liquid in the manifold is slow, its $\tfrac12\rho v^2$ can be neglected, and the heights are the same. So Bernoulli says the whole pressure drop $\Delta p$ across the hole goes into the jet's kinetic energy, which gives its speed:

$$\Delta p = \tfrac12\rho v^2 \quad\Longrightarrow\quad v = \sqrt{\frac{2\,\Delta p}{\rho}}$$
:::

A tank draining through a hole a depth $h$ below the surface, with ullage pressure $p_u$ on top, works the same way, provided the surface drops slowly compared with the jet. At the surface the gauge pressure is $p_u$, the speed about zero and the height $h$; in the jet the gauge pressure is zero, the speed $v$ and the height zero. Setting the two sums equal,

$$p_u + \rho g h = \tfrac12\rho v^2 \;\Longrightarrow\; v = \sqrt{2\left(\frac{p_u}{\rho} + g h\right)}$$

With no ullage pressure this is $\sqrt{2gh}$, and I like that one: the jet leaves at the speed of a stone dropped from the height of the surface.

:::think
An injector orifice sprays LOX into a chamber whose pressure is $60\,\text{bar}$ below the pressure upstream. Estimate the speed of the jet. Then: would it help to raise the pressure in the feed line further, and what would that cost?

---

With $\Delta p = 6\times10^6\,\text{Pa}$, the ideal speed is $v = \sqrt{2\times6\times10^6/1{,}141} = \sqrt{10{,}520} \approx 103\,\text{m/s}$.

More upstream pressure makes the jet faster, but only as $\sqrt{\Delta p}$. Speed isn't really why the drop is there, though. A bigger $\Delta p$ makes the injection *stiffer*: the chamber pressure always flickers a little, and if the drop is large those flickers are a small fraction of it and hardly change the flow. That steadies the combustion, and it's the main reason for having a pressure drop at all. A typical design rule puts it at 15–20% of the chamber pressure.

The cost is pump power. The pump has to deliver the chamber pressure *plus* the injector drop *plus* the line losses, and its power grows with the pressure rise (see the [turbopumps and feed systems](lesson:turbopumps-feed) lesson). And real orifices pass less flow than the ideal, which engineers account for with a *discharge coefficient* $C_d \approx 0.6$–$0.8$. Writing $v_\text{eff} = C_d\sqrt{2\Delta p/\rho}$ is a loose way to put it; strictly, the coefficient applies to the mass flow. The ideal flow through a hole of area $A$ is $\rho A v$ with the jet speed above, so the real one is

$$\dot m = C_d\,\rho A\sqrt{\frac{2\,\Delta p}{\rho}} = C_d\,A\sqrt{2\rho\,\Delta p}$$
:::

:::warning[When Bernoulli's equation fails]
[[bernoulli-equation|Bernoulli's equation]] assumes steady, inviscid (frictionless), incompressible flow along a single streamline. It fails in three common situations:

- **Viscous losses.** Real pipe flow loses pressure to friction, roughly in proportion to $\rho v^2 L/d$ for a pipe of length $L$ and diameter $d$ (the Darcy–Weisbach relation), and injectors and valves lose more. Bernoulli's equation gives the best case.
- **Compressible flow.** In gas flow near or above Mach 0.3 the density changes, and Bernoulli has to be replaced by an energy balance written with enthalpy. Compressible flow is developed in the Propulsion part, building on [the thermodynamics lessons](lesson:thermo-processes).
- **Unsteady flow.** A valve closed suddenly produces a pressure surge (water hammer) that no steady-flow analysis predicts.
:::

```problem
id: injector-speed
level: 2
cases:
  - {fluid: liquid oxygen, rho: 1141}
  - {fluid: RP-1, rho: 810}
  - {fluid: liquid methane, rho: 422}
params:
  dp: {range: [5, 80], step: 5}
  cd: {choice: [0.6, 0.7, 0.8, 1.0]}
derived:
  v: cd * sqrt(2 * dp * 1e5 / rho)
prompt: |
  An injector for {{fluid}} ($\rho = {{rho}}\,\text{kg/m}^3$) has a pressure drop of ${{dp}}\,\text{bar}$ and a discharge coefficient $C_d = {{cd}}$. Using $v = C_d\sqrt{2\Delta p/\rho}$, what is the effective jet speed, in m/s?
answer: v
unit: m/s
solution: |
  Convert the drop to pascals (multiply by $10^5$) and put everything into the formula:

  $$v = {{cd}}\sqrt{\frac{2({{dp}}\times10^5)}{ {{rho}} }} = {{v:3}}\,\text{m/s}$$

  Notice that for the same pressure drop a lighter propellant comes out faster, since $v \propto 1/\sqrt\rho$.
```

```problem
id: drain-speed
type: expression
level: 2
vars: {pu: [1e5, 5e5], rho: [400, 1200], h: [1, 30], g: [5, 30]}
prompt: |
  A tank holds liquid of density $\rho$, with an ullage pressure $p_u$ (gauge) acting on its surface. The liquid drains through an outlet a depth $h$ below the surface into an ambient pressure of zero gauge. Neglecting friction and the motion of the surface, write the jet speed in terms of $p_u$, $\rho$, $h$ and the effective gravity $g$.
answer: sqrt(2 * (pu / rho + g * h))
symbols: {pu: p_u, rho: \rho}
lhs: v
catch:
  - {answer: sqrt(2 * g * h), say: "That's a tank open to the air. The gas above the liquid pushes too."}
  - {answer: sqrt(2 * (pu + g * h)), say: "Check the units inside the bracket. One term is a pressure and the other isn't."}
answerTex: \sqrt{2\left(\frac{p_u}{\rho} + g h\right)}
solution: |
  Compare two points with Bernoulli's equation. At the surface the pressure is $p_u$, the speed is about zero and the height is $h$ above the outlet. In the jet the pressure is 0 gauge, the speed is $v$ and the height is 0. Setting the two sums equal and solving for $v$:

  $$p_u + \rho g h = \tfrac12\rho v^2 \;\Rightarrow\; v = \sqrt{2\left(\frac{p_u}{\rho} + gh\right)}$$
```

```problem
id: injector-sizing
level: 3
params:
  mdot: {range: [150, 300], step: 10}
  N: {range: [300, 600], step: 50}
  d: {range: [4, 6], step: 0.5}
  cd: {choice: [0.6, 0.7, 0.8]}
  rho: 1141
derived:
  A: pi * (d / 1000) ^ 2 / 4
  mi: mdot / N
  dp: (mi / (cd * A)) ^ 2 / (2 * rho) / 1e5
prompt: |
  An engine's oxidizer injector must pass ${{mdot}}\,\text{kg/s}$ of LOX ($\rho = 1{,}141\,\text{kg/m}^3$) through ${{N}}$ identical round orifices, each ${{d}}\,\text{mm}$ in diameter, with $C_d = {{cd}}$. What pressure drop across the injector does that take, in bar?
answer: dp
unit: bar
hints:
  - Divide the total flow by the number of orifices first.
  - One orifice passes $\dot m_i = C_d A\sqrt{2\rho\,\Delta p}$. Solve that for $\Delta p$.
solution: |
  The orifices share the flow equally, so each one carries $\dot m_i = {{mdot}}/{{N}} = {{mi}}\,\text{kg/s}$. Each has an area $A = \pi({{d}}\times10^{-3})^2/4 = {{A:5}}\,\text{m}^2$.

  What the pressure drop buys is the speed of the jet, and speed, area and density make the flow. With the discharge coefficient that's $\dot m_i = C_d\,\rho A\sqrt{2\Delta p/\rho}$, and we know everything in it except $\Delta p$. Solve $\dot m_i = C_d A\sqrt{2\rho\,\Delta p}$ for the drop: divide by $C_d A$, square both sides, and divide by $2\rho$:

  $$\Delta p = \frac{1}{2\rho}\left(\frac{\dot m_i}{C_d A}\right)^2 = \frac{1}{2(1{,}141)}\left(\frac{ {{mi}} }{ ({{cd}})({{A:5}}) }\right)^2 \approx {{dp:3}}\times10^5\,\text{Pa} = {{dp:3}}\,\text{bar}$$

  If that comes out high compared with 15–20% of the chamber pressure, the designer adds orifices or makes them bigger. Both work strongly, because $\Delta p \propto 1/(N d^2)^2$.
```

```problem
id: blocked-holes
level: 3
params:
  N: {range: [72, 120], step: 4}
  dh: {choice: [1.5, 2, 2.5]}
  cd: {choice: [0.72, 0.74, 0.76, 0.78]}
  P: {range: [60, 140], step: 5}
  b: {choice: [0, 0, 4, 5, 6, 8, 9, 11]}
derived:
  dp: P * 6894.76
  dpk: dp / 1000
  A: pi * (dh / 1000) ^ 2 / 4
  one: cd * A * sqrt(2 * 1000 * dp)
  md: sig((N - b) * one, 4)
  open: md / one
  full: N * one
  ans: b
  end: N - b
prompt: |
  Before an injector is trusted with propellant, water is run through it. This plate was drilled with ${{N}}$ holes, each ${{dh}}\,\text{mm}$ across. One hole from the same drill, tested by itself, had a discharge coefficient of ${{cd}}$. With a pressure drop of ${{P}}\,\text{psi}$ across the plate, ${{md:4}}\,\text{kg}$ of water comes through each second.

  Are any of the holes blocked, and how many? Answer 0 if they're all open. (Water is $1{,}000\,\text{kg/m}^3$, and $1\,\text{psi} = 6{,}894.76\,\text{Pa}$.)
answer: ans
unit: holes
abs: 1
hints:
  - How much water should one open hole pass at this pressure?
  - The real flow through a hole is $C_d$ times the ideal one, $\rho A v$, with $v$ from Bernoulli.
solution: |
  The holes are all alike and all see the same pressure drop, so if we know what one of them passes we can count how many are working. The drop is ${{P}} \times 6{,}894.76\,\text{Pa} \approx {{dpk:4}}\,\text{kPa}$, and one hole has an area $\pi \times ({{dh}} \times 10^{-3})^2/4 \approx {{A:4}}\,\text{m}^2$. The flow through it is

  $$\dot m_1 = C_d A\sqrt{2\rho\,\Delta p} = {{cd}} \times {{A:4}} \times \sqrt{2 \times 1{,}000 \times {{dpk:4}} \times 10^3} \approx {{one:4}}\,\text{kg/s}$$

  The plate passes ${{md:4}}\,\text{kg/s}$, and

  $$\frac{ {{md:4}} }{ {{one:4}} } \approx {{open:3}}$$

  So about ${{end}}$ of the ${{N}}$ holes are doing their job, which makes ${{b}}$ blocked. If that number had come out above ${{N}}$ I'd have doubted the gauge or the drill before anything else. And if some are blocked, the total won't tell us which, so the next thing to do is to turn the water on and look at the jets.
```

```problem
id: set-the-ullage
level: 3
params:
  n1: {range: [1.25, 1.4], step: 0.05}
  h1: {range: [12, 16], step: 1}
  n2: {range: [2.0, 2.4], step: 0.1}
  n3: {range: [3.4, 4.0], step: 0.2}
  h3: {choice: [0.4, 0.6, 0.8]}
  z: {choice: [2, 3]}
  v: {range: [6, 9], step: 1}
  loss: {choice: [0.3, 0.4, 0.5]}
  need: {range: [3.0, 3.8], step: 0.2}
  off: {choice: [-0.6, -0.4, 0.4, 0.6, 0.8]}
derived:
  h2: h1 / 2
  g: 9.81
  gg: 1141 * 9.81 / 1e5
  b1: gg * n1 * (h1 + z)
  b2: gg * n2 * (h2 + z)
  b3: gg * n3 * (h3 + z)
  dz3: h3 + z
  low: min(b1, b2, b3)
  dyn: 0.5 * 1141 * v ^ 2 / 1e5
  pu: need - low + dyn + loss
  w1: pu + gg * n1 * h1 - 1.01
  c2: gg * n2 * h2
  w2: pu + c2 - 0.1
  w3: pu + gg * n3 * h3
  wall: max(w1, w2, w3)
  lim: round(wall + off, 1)
  room: lim - wall
require: [b3 < b2 - 0.1, b3 < b1 - 0.1, w2 > w1 + 0.1, w2 > w3 + 0.1]
prompt: |
  You're choosing the ullage pressure for a first-stage oxygen tank. It will be held constant all through the burn, and here are three moments of it.

  | | G-load | Depth of oxygen above the tank's outlet | Pressure of the air outside |
  |:--|:--:|:--:|:--:|
  | Liftoff | ${{n1:.2f}}$ | ${{h1}}\,\text{m}$ | $1.01\,\text{bar}$ |
  | Halfway | ${{n2:.2f}}$ | ${{h2}}\,\text{m}$ | $0.10\,\text{bar}$ |
  | Just before cutoff | ${{n3:.2f}}$ | ${{h3}}\,\text{m}$ | $0$ |

  The pump sits ${{z}}\,\text{m}$ below the tank's outlet. The oxygen ($1{,}141\,\text{kg/m}^3$) arrives there at ${{v}}\,\text{m/s}$, having lost ${{loss}}\,\text{bar}$ to friction on the way, and its pressure on arrival must never be under ${{need:.1f}}\,\text{bar}$ absolute, or it boils in the pump. The bottom of the tank is built to hold ${{lim:.1f}}\,\text{bar}$ more inside than outside.

  You set the ullage pressure as low as the pump will allow. How much room is left at the bottom of the tank before the wall reaches its limit, at the worst of the three moments? Give a negative answer if the wall won't hold. Take $g_0 = 9.81\,\text{m/s}^2$.
answer: room
unit: bar
abs: 0.1
hints:
  - The pump and the wall don't have their worst moments at the same time. Find each separately.
  - Bernoulli from the surface of the oxygen to the pump, with the friction taken off. Getting the liquid moving costs pressure too.
  - The wall feels the difference between inside and outside, so subtract the air at each moment.
solution: |
  Two different things can fail here, and each picks its own worst moment. Start with the pump, because it settles the ullage pressure.

  Follow the oxygen from the surface in the tank, where it hardly moves, down to the pump. The head helps, and the speed and the friction cost:

  $$p_\text{pump} = p_u + \rho\,n g_0\,(h + {{z}}\,\text{m}) - \tfrac12\rho v^2 - {{loss}}\,\text{bar}$$

  The head down to the pump is ${{b1:3}}\,\text{bar}$ at liftoff, ${{b2:3}}$ halfway and only ${{b3:3}}$ just before cutoff, when the tank is nearly empty. So the pump is worst off at the end. The speed costs $\tfrac12 \times 1{,}141 \times {{v}}^2\,\text{Pa} \approx {{dyn:3}}\,\text{bar}$, and the ullage pressure has to be at least

  $$p_u \approx {{need:.1f}} - {{b3:3}} + {{dyn:3}} + {{loss}} \approx {{pu:3}}\,\text{bar, absolute}$$

  Now the wall at the bottom of the tank. It holds the ullage pressure and the head above the outlet, less the air outside. At liftoff that's ${{w1:3}}\,\text{bar}$, halfway ${{w2:3}}\,\text{bar}$ and before cutoff ${{w3:3}}\,\text{bar}$. Halfway is the worst: the tank still holds a good depth of oxygen, the g-load has gone up, and the air that was helping from outside has almost gone. The room left is

  $${{lim:.1f}} - {{w2:3}} \approx {{room:.2f}}\,\text{bar}$$

  If that's negative, no ullage pressure will do, because lowering it to save the wall starves the pump. Then something else has to give: a wider feed line, so that the oxygen arrives more slowly, a pump that puts up with a lower inlet pressure, or a thicker wall.
```

```problem
id: bernoulli-limits
type: self
level: 2
prompt: |
  Bernoulli's equation predicts the flow speed through an orifice from the pressure drop. In three or four sentences, state the assumptions it makes and give two situations in a rocket where they fail or need correcting.
rubric:
  - States steady, inviscid (frictionless), incompressible flow along a streamline
  - Viscous losses in feed lines, valves and injectors make the real pressure drop larger or the flow smaller (discharge coefficient below 1)
  - Gas flow in a nozzle is compressible, and unsteady events such as valve closure produce surges
solution: |
  The equation assumes steady, frictionless, incompressible flow along a streamline. In a rocket it overestimates the speed through injectors, valves and long feed lines, because friction turns some of the pressure into heat, which is part of the reason the discharge coefficient is below one (the jet also narrows as it leaves the hole). It fails entirely for the hot gas in the chamber and nozzle, which expands and accelerates to Mach numbers where its density changes by large factors. And it can't handle a valve closing quickly, which sends a pressure surge back up the line.
```

```problem
id: check-the-sheet
type: self
level: 2
prompt: |
  A colleague asks you to look over three lines of a calculation sheet before it goes out. All three rest on Bernoulli's equation.

  1. *Oxygen injector.* The pressure drop is 20 bar and the density $1{,}141\,\text{kg/m}^3$, "so the jets leave at $\sqrt{2\Delta p/\rho} = 59\,\text{m/s}$, and the flow is that times the density and the area of the holes."
  2. *Helium valve.* Helium at 200 bar and $30\,\text{kg/m}^3$ goes through an open valve into a tank at 4 bar. "The drop is 196 bar, so it leaves the valve at $\sqrt{2\Delta p/\rho} \approx 1{,}140\,\text{m/s}$." (Sound travels at about $1{,}000\,\text{m/s}$ in this helium.)
  3. *Feed line.* It's level, 12 m long and equally wide all the way. "The speed is the same at both ends, so the pressure is too, and I've allowed nothing for it."

  Which would you let stand? For each one that you wouldn't, say what's wrong, which way it's out if you can tell, and what you'd ask for instead.
rubric:
  - The injector's speed is fair as an upper limit, but the flow is too high because there's no discharge coefficient (about 0.6 to 0.8), so ask for a water test or allow for it
  - The helium line can't stand, because the gas is moving at about the speed of sound, far above Mach 0.3, and its density falls enormously on the way; it needs compressible flow
  - The feed line loses pressure to friction, in proportion to $\rho v^2 L/d$, so the pump gets less than the sheet says
solution: |
  The first is nearly right. Oxygen is a liquid, so its density stays put, and 59 m/s is a fair figure for the best the jets could do. The flow is another matter. Real holes pass only 60 to 80% of the ideal flow, so the sheet promises the engine more oxygen than it will get. I'd ask for a discharge coefficient, measured with water if possible.

  The second has to come out. Bernoulli's equation was derived for a density that doesn't change, which for a gas means staying below about Mach 0.3. This helium would be moving at about the speed of sound, and between 200 bar and 4 its density drops by something like a factor of fifty, so there isn't one density to put into the formula. I wouldn't use the 1,140 m/s even as a rough figure. It needs a compressible calculation, which comes in the Propulsion part.

  The third is wrong in the direction that hurts. The equation leaves out friction, and in a long pipe friction is the whole story: the loss goes as $\rho v^2 L/d$. So the pressure at the far end is lower than the sheet says, and the far end is where the pump is. I'd ask for a friction loss for this pipe and its bends, and while they're at it for the surge when the valve at the end shuts, which a steady calculation doesn't show at all.
```

:::recap
- Pressure is force per unit area, and in a vehicle at a g-load of $n$ the hydrostatic pressure is $p = p_0 + \rho n g_0 h$. Pressures are quoted in bar, atm and psi, and as gauge or absolute values.
- Continuity, $\rho A v = \dot m$, relates the flow speed to the size of the line and the mass flow rate.
- Bernoulli's equation, $p + \tfrac12\rho v^2 + \rho g z = \text{const}$, gives the speed of injector and drain flows, $v = \sqrt{2\Delta p/\rho}$.
- It is a result for incompressible, inviscid flow. Real flows lose pressure to friction and gases change density; compressible flow is treated in the Propulsion part.
:::
