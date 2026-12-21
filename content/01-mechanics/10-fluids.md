---
id: fluids
title: Fluid Pressure, Flow and Bernoulli's Equation
summary: Hydrostatic pressure, continuity and Bernoulli's equation, the fluid mechanics we need to follow propellant from the tank to the engine.
minutes: 32
prereqs:
  - work-energy
objectives:
  - Compute hydrostatic pressure, including in an accelerating vehicle
  - Apply continuity to relate area, velocity and mass flow rate
  - Use Bernoulli's equation along a streamline and say when it fails
  - Convert between pressure units (Pa, bar, psi, atm)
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

::figure[A slab of liquid in a tank. The pressure below it must exceed the pressure above by its weight per unit area, so pressure grows steadily with depth; in an accelerating vehicle the slab must also be pushed upward, and $g$ becomes $n\,g_0$.]{src="figures/fluids-tank-slab.svg" alt="A propellant tank with ullage gas at pressure p zero. A slab of liquid of thickness dz, a depth h below the surface, is pushed down by p A, pushed up by (p plus dp) A, and pulled down by its weight rho g A dz. The vehicle accelerates upward."}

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

On the pad that's the whole story. In flight the vehicle is accelerating, and the liquid has to accelerate with it, which changes the [[hydrostatic-pressure]].

Go back to the slab and let the tank accelerate upward at $a$. Now the slab isn't at rest, so the forces on it no longer balance. Their sum has to be the slab's mass times its acceleration, Newton's second law:

$$(p + dp)A - pA - \rho g A\,dz = (\rho A\,dz)\,a$$

Cancel the $pA$ terms, divide by $A$, and move the weight term to the right:

$$dp = \rho\,(g + a)\,dz$$

The push from below now has two jobs: hold the slab up, and speed it up along with the tank. And the sum $g + a$ is exactly what an accelerometer on the vehicle reads, the [g-load](lesson:newtons-laws) $n$ times $g_0$. As far as the liquid can tell, gravity has just got stronger, $g_\text{eff} = n\,g_0$, and the hydrostatic formula goes through with $n g_0$ in place of $g$: $p = p_0 + \rho\,(n g_0)\,h$.

It works the other way too, and that way is a nuisance. During a coast, with the engines off, $n \approx 0$, and the liquid floats around its tank wherever it likes, which may not be over the outlet. So before an upper stage restarts its engines it fires small settling thrusters, called ullage motors, to push the propellant back down over the outlets.

:::example[The bottom of a LOX tank at 3 g]
A column of liquid oxygen (LOX) stands $15\,\text{m}$ high above the outlet, under an ullage pressure of $3.0\,\text{bar}$ (absolute), in a vehicle at a g-load of $n = 3$. What is the pressure at the outlet?

---

This is the tank from the start of the lesson, where I said the column adds about 5 bar at a g-load of 3, so we should land near 8 bar.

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

## Bernoulli's equation

Continuity says the liquid speeds up in the narrow part of the pipe, but not what makes it. Something must: a slug entering the narrow section gets faster, so there's a net force pushing it forward, and in a level pipe the only thing around to push is the pressure. So the pressure behind it has to be higher than the pressure ahead. Before any algebra, then, I'd expect the pressure to be lower where the liquid moves faster. Speed gets bought with pressure, and the question is how much.

Go back to the pipe in the figure, take the flow as steady and frictionless, and watch all the liquid between section 1 and section 2 for a short time $dt$.

The liquid behind section 1 pushes on ours with a force $p_1 A_1$ through a distance $v_1\,dt$, so it does work $p_1 A_1 v_1\,dt$. The liquid ahead of section 2 pushes back with $p_2 A_2$ while ours advances $v_2\,dt$, so it takes away $p_2 A_2 v_2\,dt$. Now look at what multiplies the pressures: $A_1 v_1\,dt$ and $A_2 v_2\,dt$ are the volumes of the two slugs in the figure, and by continuity they're the same volume, call it $V$. So the net work by pressure is $(p_1 - p_2)\,V$.

What did that work do? Here's the step that makes this easy. The flow is steady, so the liquid in the middle of the pipe looks exactly the same after $dt$ as before. All that has happened is that a slug of volume $V$ has gone from section 1 and an identical one has appeared at section 2. It's as if one slug of mass $\rho V$ had been carried from section 1 to section 2. That slug gains kinetic energy $\tfrac12\rho V(v_2^2 - v_1^2)$, and on the way gravity does work $-\rho V g\,(z_2 - z_1)$ on it (negative if it rises).

Now the [[work-energy-theorem|work–energy theorem]] from [the work and energy lesson](lesson:work-energy): the total work done on something equals its gain in kinetic energy, $W = \Delta K$. Here the work is the pressure's plus gravity's:

$$(p_1 - p_2)V - \rho V g(z_2 - z_1) = \tfrac12\rho V(v_2^2 - v_1^2)$$

Every term has a $V$ in it, so divide it out. Then gather everything about section 1 on the left and everything about section 2 on the right:

$$p_1 + \tfrac12\rho v_1^2 + \rho g z_1 = p_2 + \tfrac12\rho v_2^2 + \rho g z_2$$

We never said where sections 1 and 2 were. They could be any two places along the flow, so the sum must be the same everywhere along it:

:::key[Bernoulli's equation]
$$p + \tfrac12\rho v^2 + \rho g z = \text{constant along a streamline}$$

Pressure, kinetic energy per unit volume and gravitational potential energy per unit volume are exchanged with one another. Where the fluid moves faster, the pressure is lower.
:::

That's [[bernoulli-equation]], and it confirms the guess: in a level pipe, wherever $v$ goes up, $p$ comes down. Every term has the units of pressure, which are also those of energy per volume ($\text{J/m}^3$), so it's the energy equation for [[incompressible-flow]], each kind of energy counted per cubic meter. Check it on a case we know: stop the flow, $v = 0$, and $p + \rho g z$ is constant, so going down by $h$ raises $p$ by $\rho g h$. That's hydrostatics back again.

## Injectors, drains, and where Bernoulli fails

The case we care about most is the injector. Liquid waits in a manifold behind the injector plate, then squirts through small holes into the chamber, which is at a lower pressure. In the manifold it moves slowly compared with the jet, so its $\tfrac12\rho v^2$ can be neglected, and both ends are at about the same height. So Bernoulli says the whole pressure drop $\Delta p$ across the hole goes into the jet's kinetic energy, which gives its speed:

$$\Delta p = \tfrac12\rho v^2 \quad\Longrightarrow\quad v = \sqrt{\frac{2\,\Delta p}{\rho}}$$

A tank draining through a hole a depth $h$ below the surface, with ullage pressure $p_u$ on top, works the same way, provided the surface drops slowly compared with the jet. At the surface the gauge pressure is $p_u$, the speed about zero and the height $h$; in the jet the gauge pressure is zero, the speed $v$ and the height zero. Setting the two sums equal,

$$p_u + \rho g h = \tfrac12\rho v^2 \;\Longrightarrow\; v = \sqrt{2\left(\frac{p_u}{\rho} + g h\right)}$$

With no ullage pressure this is $\sqrt{2gh}$, and I like that one: the jet leaves at the speed of a stone dropped from the height of the surface.

:::think
An injector orifice sprays LOX into a chamber whose pressure is $60\,\text{bar}$ below the pressure upstream. Estimate the speed of the jet. Then: would it help to raise the pressure in the feed line further, and what would that cost?

---

With $\Delta p = 6\times10^6\,\text{Pa}$, the ideal speed is $v = \sqrt{2\times6\times10^6/1{,}141} = \sqrt{10{,}520} \approx 103\,\text{m/s}$.

More upstream pressure makes the jet faster, but only as $\sqrt{\Delta p}$. Speed isn't really why the drop is there, though. A bigger $\Delta p$ makes the injection *stiffer*: the chamber pressure always flickers a little, and if the drop is large those flickers are a small fraction of it and hardly change the flow. That steadies the combustion, and it's the main reason for having a pressure drop at all. A typical design rule puts it at 15–20% of the chamber pressure.

The cost is pump power. The pump has to deliver the chamber pressure *plus* the injector drop *plus* the line losses, and its power grows with the pressure rise (see the [turbopumps and feed systems](lesson:turbopumps-feed) lesson). And real orifices pass less flow than the ideal, which engineers account for with a *discharge coefficient* $C_d \approx 0.6$–$0.8$. Writing $v_\text{eff} = C_d\sqrt{2\Delta p/\rho}$ is a loose way to put it; strictly, the coefficient applies to the mass flow.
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
  A tank holds liquid of density `rho`, with an ullage pressure `pu` (in pascals, gauge) acting on its surface. The liquid drains through an outlet a depth `h` below the surface into an ambient pressure of zero gauge. Neglecting friction and the motion of the surface, write the jet speed in terms of `pu`, `rho`, `h` and the effective gravity `g`.
answer: sqrt(2 * (pu / rho + g * h))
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
  An engine's oxidizer injector must pass ${{mdot}}\,\text{kg/s}$ of LOX ($\rho = 1{,}141\,\text{kg/m}^3$) through ${{N}}$ identical round orifices, each ${{d}}\,\text{mm}$ in diameter, with $C_d = {{cd}}$. Using $\dot m_i = C_d\,\rho A\sqrt{2\Delta p/\rho}$ for each orifice, what pressure drop is needed, in bar?
answer: dp
unit: bar
hints:
  - Divide the total flow by the number of orifices first.
  - Bring the $\rho$ inside the square root, so the formula reads $\dot m_i = C_d A\sqrt{2\rho\,\Delta p}$, then solve it for $\Delta p$.
solution: |
  The orifices share the flow equally, so each one carries $\dot m_i = {{mdot}}/{{N}} = {{mi}}\,\text{kg/s}$. Each has an area $A = \pi({{d}}\times10^{-3})^2/4 = {{A:5}}\,\text{m}^2$.

  Now solve $\dot m_i = C_d A\sqrt{2\rho\,\Delta p}$ for the drop: divide by $C_d A$, square both sides, and divide by $2\rho$:

  $$\Delta p = \frac{1}{2\rho}\left(\frac{\dot m_i}{C_d A}\right)^2 = \frac{1}{2(1{,}141)}\left(\frac{ {{mi}} }{ ({{cd}})({{A:5}}) }\right)^2 \approx {{dp:3}}\times10^5\,\text{Pa} = {{dp:3}}\,\text{bar}$$

  If that comes out high compared with 15–20% of the chamber pressure, the designer adds orifices or makes them bigger. Both work strongly, because $\Delta p \propto 1/(N d^2)^2$.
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

:::recap
- Pressure is force per unit area, and in a vehicle at a g-load of $n$ the hydrostatic pressure is $p = p_0 + \rho n g_0 h$. Pressures are quoted in bar, atm and psi, and as gauge or absolute values.
- Continuity, $\rho A v = \dot m$, relates the flow speed to the size of the line and the mass flow rate.
- Bernoulli's equation, $p + \tfrac12\rho v^2 + \rho g z = \text{const}$, gives the speed of injector and drain flows, $v = \sqrt{2\Delta p/\rho}$.
- It is a result for incompressible, inviscid flow. Real flows lose pressure to friction and gases change density; compressible flow is treated in the Propulsion part.
:::
