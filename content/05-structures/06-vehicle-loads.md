---
id: vehicle-loads
title: Loads on a Launch Vehicle
summary: How thrust, inertia, wind and pressure act on a launch vehicle together, followed along the load path from the engines to the nose.
minutes: 40
prereqs:
  - buckling
  - max-q
exercises:
  - buckling
  - pressure-vessels
  - max-q
objectives:
  - Compute the axial compressive load along a vehicle under thrust acceleration
  - Combine axial load and bending moment into an equivalent line load
  - Identify the governing load case for different parts of the vehicle
  - Explain the structural mass fraction and where mass budgets come from
terms:
  - load-path
  - line-load
  - equivalent-axial-load
  - wind-shear
  - load-case
  - structural-mass-fraction
  - thrust-structure
notes: "N_x = P/(2πr) ± M/(πr²); pressure relief term p r/2. Load cases: liftoff, Max-qα, max acceleration
  before MECO. Use Falcon 9 reference numbers. Widget: vehicle stack with axial load diagram vs time of
  flight."
---

Just above the Falcon 9's first stage there's a short tube called the interstage, a thin shell of carbon-fiber sandwich wrapped around a circle 3.66 m across. Sitting on top of it is the whole second stage and its payload, about 130 t. That would be a respectable load if the rocket were standing still, but near the end of the first-stage burn the stack is accelerating at roughly 4 g, and the interstage has to push on those 130 t hard enough to keep them accelerating too. That comes to a compressive force of 5 MN, the weight of 500 t resting on a thin tube.

We already have the tools to look at this: stress, bending, hoop stress and buckling. What we haven't done is use them together. A rocket in flight feels thrust, inertia, wind and pressure all at once, and they don't peak at the same moment or in the same place. So the designer has to ask, for each part of the vehicle separately, which combination is the worst one for that part. I've just claimed that for the interstage it's the end of the burn. I haven't shown it, and before we're done we'll check it with numbers.

## Axial load: the mass above times the load factor

Cut the vehicle with an imaginary plane at some station, which is just the engineer's word for a position along its length, and look only at the piece above the cut. That piece is being held up against gravity and it's being accelerated, and the only thing touching it from below is the structure at the cut. So whatever force it takes to do both jobs has to come up through the wall at that station. The route the force takes through the structure, from the engines to each piece of mass that needs pushing, is called the [[load-path]], and in the shell it shows up as compression.

:::think
A mass $m_{\text{above}}$ sits above the cut. The vehicle has thrust $F$ and total mass $m$, and it's climbing straight up with negligible drag. What compressive force $P$ does the cut have to carry? Try to write it in terms of the vehicle's thrust-to-weight ratio.

---

Use Newton's second law on the piece above the cut, which is the picture on the left of the figure below. Two forces act on it along the axis: its weight $m_{\text{above}}\,g$ pulling down, and the push $P$ of the structure below. The piece accelerates at $a$ along with the rest of the vehicle, so $P - m_{\text{above}}\,g = m_{\text{above}}\,a$, and that gives $P = m_{\text{above}}(g + a)$.

Now, what is $g + a$? Apply the same law to the whole vehicle: thrust up, weight down, so $ma = F - mg$ and $a = F/m - g$. Add $g$ to both sides and it's gone: $g + a = F/m$, the thrust per unit mass. So

$$\begin{aligned} P &= m_{\text{above}}\,\frac{F}{m} = m_{\text{above}}\,n\,g_0, \\ n &= \frac{F - D}{m\,g_0} \end{aligned}$$

Here $n$ is the axial load factor, measured in units of $g_0$. It's thrust minus drag, per unit weight (I've written the drag $D$ in, and we'll see in a moment that the same argument goes through with it). It's also what an accelerometer lined up with the axis would read. Sitting on the pad, held down, $n = 1$. At the moment of liftoff it equals the thrust-to-weight ratio.
:::

So the push at any station is

$$P = m_{\text{above}}\,n\,g_0$$

and it's worth saying back in words: the load at a station is the mass above it, weighed in a gravity $n$ times stronger than Earth's. Gravity and acceleration came into the argument added together, as $g + a$, and that's why the load climbs as the vehicle picks up acceleration, even though nothing above the cut has gotten any heavier.

I left drag out of the argument, so let's put it back. Drag on the vehicle cuts its acceleration, and carrying it through the same steps gives $n = (F - D)/(m g_0)$. There's also a smaller term, the drag on the piece above the cut itself, which presses directly down on the cut. It's usually folded into the load estimate and I won't carry it separately.

::figure[A station cut free. The structure below has to hold up and accelerate everything above it (the arrow pointing down is weight and inertia together), and bending makes that push uneven around the wall: largest on the side the vehicle leans toward, smallest on the windward side.]{src="figures/vehicle-loads-free-body.svg" alt="Left: the part of a launch vehicle above a cut station, with the forces on it: the weight and inertia of the mass above, equal to that mass times n times g zero, acting down; a side force from the air; and, at the cut, the push of the structure below. Right: that push spread along the cut wall. It has a uniform part, P over 2 pi r, and a part from bending that adds M over pi r squared on the compressed side and subtracts it on the other."}

Try it on the Falcon 9. At liftoff $F = 7{,}607\,\text{kN}$ and the weight is $m g_0 = 549\,\text{t}\times9.807 = 5{,}384\,\text{kN}$, so $n = 1.41$. Late in the first-stage burn most of the propellant is gone and the engines are still pushing, so $n$ rises to a few $g$. (The engines are throttled back to hold it near 4 g or less. The exact figures aren't public, so take the 4 g I use here as illustrative.)

One more step, and it's only a change of bookkeeping. The force $P$ doesn't act at a point. It's spread around the whole circumference of the shell, so engineers quote it per unit length of circumference:

$$N = \frac{P}{2\pi r}\qquad[\text{N/m}]$$

This is the [[line-load]], and it's the shell designer's version of stress. You can get it from the stress, too: stress times wall thickness is a force per meter of wall. Why not just use stress? Because what we'll compare it with is a buckling capacity, and how much a meter of shell can carry before it buckles depends on how the shell is built, with stiffeners or a sandwich or a plain skin (see [buckling](lesson:buckling)), and not only on how much metal is in the wall. A force per meter can be compared with any of those constructions.

Now follow the load from one end of the vehicle to the other. At the very bottom the engines push on a [[thrust-structure]], a cone or a truss whose job is to spread the point loads of the engines (nine of them on the Falcon 9) out into the round shell. A cut just above the engines carries nearly the whole thrust $F$: all of it except the part spent accelerating the engines themselves. (The drag is no help here. It cuts the acceleration, but the drag on everything above the cut presses down on it, and the two cancel.) As we move up, each cut has less mass above it, and the load tapers away to zero at the nose.

```problem
id: axial-line-load
level: 1
quick: true
params:
  m: {range: [50, 200], step: 10}
  n: {range: [1, 5], step: 0.25}
  r: {range: [1.0, 3.0], step: 0.25}
derived:
  P: m * 1000 * n * g0 / 1000
  N: P / (2 * pi * r)
prompt: |
  A station on a vehicle of radius ${{r}}\,\text{m}$ has ${{m}}\,\text{t}$ of mass above it. The vehicle's axial load factor is $n = {{n}}$. What is the compressive line load at that station, in kN/m? (Use $g_0 = 9.807\,\text{m/s}^2$.)
answer: N
unit: kN/m
hints:
  - Find the force first, $P = m_{\text{above}}\,n\,g_0$, in newtons. Then spread it around the circumference by dividing by $2\pi r$.
solution: |
  The force is the mass above the station, weighed at $n$ times $g_0$. Put the mass in kilograms:

  $$P = m_{\text{above}}\,n\,g_0 = ({{m}}\times10^3)({{n}})(9.807) \approx {{P:4}}\times10^3\ \text{N} = {{P:4}}\ \text{kN}$$

  That force is shared around the circumference, so divide by $2\pi r$ to get the line load:

  $$N = \frac{P}{2\pi r} = \frac{ {{P:4}} }{2\pi({{r}})} \approx {{N:3}}\ \text{kN/m}$$
```

## Adding the bending

So far the push is the same all the way around the wall. Wind and steering spoil that. They put a sideways load on the vehicle, and a sideways load on a long tube bends it, so at each station there's a bending moment $M$ as well as the axial force. Bending squeezes one side of the tube and stretches the other, and the side being squeezed is already in compression from the thrust. We want to know how much worse the bending makes it.

From the [beams lesson](lesson:beams-bending), the bending stress a distance $y$ from the middle of the section is $\sigma = My/I$, so it's biggest at the outermost fiber, $y = r$. For a thin tube of wall thickness $t$ the second moment of area is $I \approx \pi r^3 t$, and so

$$\sigma_b = \frac{M r}{I} = \frac{M}{\pi r^2 t}$$

The axial force, for its part, is shared evenly over the wall's cross-section, which has area $2\pi r t$, so it gives a uniform stress $\sigma_a = P/(2\pi r t)$. Both stresses have a $t$ underneath. Multiply each by $t$ to turn stress into line load and the thickness drops out of both, which is the convenience of line loads: we can work out the load on the shell before we've decided how thick to make it. On the side that bending puts into compression the two add. The right-hand side of the figure above shows what the cut feels: a uniform push with a straight-line variation laid on top of it, as $\sigma = My/I$ says it should be.

:::key[Equivalent axial load]
$$N_x = \frac{P}{2\pi r} \pm \frac{M}{\pi r^2} = \frac{P \pm 2M/r}{2\pi r}$$

To the shell, the bending moment looks like an extra axial force of $2M/r$. This [[equivalent-axial-load]], $P_{eq} = P + 2M/r$, is what gets compared with the shell's buckling capacity. The $+$ sign is for the compressed side, and that's the side that governs.
:::

The second form comes from putting both terms over $2\pi r$: the bending term $M/(\pi r^2)$ is the same thing as $(2M/r)/(2\pi r)$. Put a number in. A moment of 1 MN·m on a tube of radius 1.83 m counts as $2\times1/1.83 = 1.09\,\text{MN}$ of extra force pushing straight down. And it tells us when bending matters: when $2M/r$ is as big as $P$, that is, when $M \gtrsim P r/2$. Below that the axial term dominates, and the more slender the rocket, the smaller the moment it takes to get there.

Now for some help. In a pressurized tank the gas pushes on the end closures, trying to pull the tank apart lengthwise. A closure has area $\pi r^2$, so the force on it is $p\,\pi r^2$, and the only thing holding the two ends together is the wall, around its circumference $2\pi r$. The wall carries that as a tension per unit length of

$$\frac{p\,\pi r^2}{2\pi r} = \frac{p\,r}{2}$$

You've met this before: it's the axial stress of the [pressure vessel lesson](lesson:pressure-vessels), multiplied by the thickness. It's a tension and our loads are compression, so it subtracts:

$$N_x = \frac{P}{2\pi r} + \frac{M}{\pi r^2} - \frac{p\,r}{2}$$

How big is it? For the Falcon 9's $r = 1.83\,\text{m}$ at roughly $3.5\,\text{bar}$ (an illustrative figure; the real one isn't published), the relief is $0.35\times10^6\times1.83/2 = 3.2\times10^5\,\text{N/m}$, or $320\,\text{kN/m}$. We'll work out shortly that the whole liftoff load at the interstage is less than that. This is the loads engineer's view of why a thin tank can stand up under pressure and buckle without it.

One caution about taking the credit. The relief is calculated at the lowest pressure the tank is guaranteed to hold, not at its nominal pressure, because a tank that has lost pressure has lost its stiffening along with it.

```problem
id: equivalent-load
level: 2
params:
  P: {range: [1.0, 6.0], step: 0.5}
  M: {range: [0.5, 4.0], step: 0.5}
  r: {range: [1.0, 2.5], step: 0.25}
derived:
  Na: P * 1e6 / (2 * pi * r) / 1000
  Nb: M * 1e6 / (pi * r^2) / 1000
  N: Na + Nb
prompt: |
  At a station on a tube of radius ${{r}}\,\text{m}$, the axial force is ${{P}}\,\text{MN}$ and the bending moment is ${{M}}\,\text{MN·m}$. What is the peak compressive line load, in kN/m?
answer: N
unit: kN/m
hints:
  - On the compressed side the two parts add, $N_x = P/(2\pi r) + M/(\pi r^2)$.
solution: |
  Do the two parts separately, so we can see how they compare. The axial part is the force spread around the circumference, $\dfrac{ {{P}}\times10^6 }{2\pi({{r}})} = {{Na:4}}\times10^3\ \text{N/m} = {{Na:4}}\ \text{kN/m}$.

  The bending part is the moment over $\pi r^2$, $\dfrac{ {{M}}\times10^6 }{\pi({{r}})^2} = {{Nb:4}}\times10^3\ \text{N/m} = {{Nb:4}}\ \text{kN/m}$.

  On the compressed side they add:

  $$N_x = {{Na:4}} + {{Nb:4}} \approx {{N:4}}\ \text{kN/m}$$

  Set the bending part, about {{Nb:2}} kN/m, beside the axial part, about {{Na:2}} kN/m, and you can see which of the two dominates at this station.
```

```problem
id: nx-expression
type: expression
level: 2
vars: {P: [1e6, 6e6], M: [5e5, 4e6], r: [1, 3]}
prompt: |
  Write the peak compressive line load $N_x$ as a function of the axial force `P`, the bending moment `M` and the radius `r` of a thin tube (in any consistent units).
answer: P / (2 * pi * r) + M / (pi * r^2)
answerTex: \frac{P}{2\pi r} + \frac{M}{\pi r^2}
solution: |
  The axial stress is $P/(2\pi r t)$, the force over the area of the wall. The bending stress at the outermost fiber is $M r/I = M/(\pi r^2 t)$, using $I \approx \pi r^3 t$ for a thin tube. On the compressed side they add, and multiplying by $t$ turns the stress into a line load and removes the thickness:

  $$N_x = \frac{P}{2\pi r} + \frac{M}{\pi r^2}$$
```

```problem
id: pressure-relief
level: 2
params:
  P: {range: [4.0, 8.0], step: 0.5}
  M: {range: [0.5, 3.0], step: 0.5}
  r: {range: [1.0, 2.0], step: 0.25}
  p: {range: [1.0, 3.0], step: 0.5}
derived:
  Nraw: (P * 1e6 / (2 * pi * r) + M * 1e6 / (pi * r^2)) / 1000
  relief: p * 1e5 * r / 2 / 1000
  net: Nraw - relief
require: net > 20
prompt: |
  A pressurized tank section of radius ${{r}}\,\text{m}$ carries an axial force of ${{P}}\,\text{MN}$ and a bending moment of ${{M}}\,\text{MN·m}$. Its minimum guaranteed gauge pressure is ${{p}}\,\text{bar}$. Taking credit for the pressure, what is the net compressive line load?
answer: net
unit: kN/m
hints:
  - The pressure puts the wall in tension by $p r/2$, which comes off the compression. Convert bar to Pa first ($1\,\text{bar} = 10^5\,\text{Pa}$).
solution: |
  Start with the load as if the tank weren't pressurized: $N_x = \dfrac{ {{P}}\times10^6 }{2\pi({{r}})} + \dfrac{ {{M}}\times10^6 }{\pi({{r}})^2} = {{Nraw:.1f}}\times10^3\ \text{N/m} = {{Nraw:.1f}}\ \text{kN/m}$.

  Now the pressure, in pascals. It pulls on the wall with $\dfrac{p\,r}{2} = \dfrac{ ({{p}}\times10^5)({{r}}) }{2} = {{relief}}\times10^3\ \text{N/m} = {{relief}}\ \text{kN/m}$.

  That tension comes off the compression, so the net line load is ${{Nraw:.1f}} - {{relief}} \approx {{net:.1f}}\ \text{kN/m}$.
```

## Where the bending comes from

I've been using a bending moment $M$ without saying where it comes from. It comes from the air hitting the vehicle a little from the side. At any instant there's some angle between the vehicle's axis and the oncoming air, the angle of attack $\alpha$, and for small angles the aerodynamic side force on a slender body is

$$N_a = q\,S\,C_{N\alpha}\,\alpha,\qquad S = \pi r^2$$

That's the usual way of writing an aerodynamic force: a pressure, times a reference area, times a dimensionless coefficient. The pressure is the dynamic pressure $q = \tfrac12\rho v^2$ and the area $S$ is the body's cross-section. The coefficient is the part that knows about the angle. For small angles it grows in proportion to the angle, the way the lift of a wing does, so it's written $C_{N\alpha}\,\alpha$, where $C_{N\alpha}$ is the normal-force slope, a few per radian for a slender body (the [Max-Q lesson](lesson:max-q) and [stability](lesson:rocket-stability) treat it fully). Everything else in the formula is fixed by the vehicle, so the product $q\alpha$ is what measures the lateral load.

But why should there be any angle of attack at all? A rocket flying a gravity turn points along its own velocity, so in still air $\alpha$ would be zero. The trouble is that the air is never still. Say there's a horizontal wind of speed $w$ and the vehicle is climbing at speed $v$. Seen from the vehicle, the air arrives from straight ahead at speed $v$, because of the vehicle's own climb, and from the side at speed $w$, because of the wind. The two add as vectors into a relative wind that's tilted away from the axis, and the right triangle in the figure gives the tilt: $\tan\alpha = w/v$, so $\alpha = \arctan(w/v)$. A 30 m/s wind on a vehicle climbing at 450 m/s gives about 3.8°.

::figure[Where the angle of attack comes from. The vehicle's own climb and a crosswind add, as velocities, into a relative wind that meets the vehicle at an angle α to its axis.]{src="figures/vehicle-loads-wind-alpha.svg" alt="A vehicle climbing straight up at speed v meets a horizontal wind w. Seen from the vehicle, the air comes at it from above and to one side: the vehicle's own motion, minus v, plus the wind give a relative wind inclined to the vehicle's axis by the angle of attack alpha, with tangent alpha equal to w over v."}

And the winds are strongest just where we'd least like them. The jet stream lies at altitudes close to those where $q$ peaks, so the big $\alpha$ and the big $q$ tend to arrive together. It gets worse where there is [[wind-shear]], a rapid change of wind speed with altitude, because then the vehicle climbs into gusts faster than the guidance can turn it to meet them.

Two things are done about this. Launches are cleared against wind profiles measured on the day, and the ascent guidance can steer into the wind to shed lateral load, a technique called load relief.

That leaves getting from the side force to a moment. Do what we did for the axial load: take the free body above a station, put on it the aerodynamic side force and the sideways inertia of the mass above, and take moments about the cut. That's a real calculation, and for a rough sizing I'll use something much cruder, $M \approx N_a\,\ell$, the side force times a lever arm $\ell$ that is of the order of 10 to 20 m.

```problem
id: wind-alpha
level: 2
params:
  q: {range: [20, 40], step: 2}
  w: {range: [20, 60], step: 5}
  V: {range: [350, 500], step: 25}
  r: {range: [1.0, 2.5], step: 0.25}
  ell: {range: [10, 25], step: 5}
derived:
  alpha: atan(w / V)
  Na: q * 1000 * pi * r^2 * 3 * alpha / 1000
  M: Na * ell / 1000
prompt: |
  At Max-Q the dynamic pressure is ${{q}}\,\text{kPa}$, and the vehicle (radius ${{r}}\,\text{m}$) climbs at $v = {{V}}\,\text{m/s}$ into a horizontal gust of $w = {{w}}\,\text{m/s}$. Take $C_{N\alpha} = 3$ per radian and $\alpha = \arctan(w/v)$. Estimate the bending moment at a station ${{ell}}\,\text{m}$ from the center of pressure of the side force above it, $M \approx N_a\,\ell$, in MN·m.
answer: M
unit: MN·m
hints:
  - The side force is $N_a = q\,\pi r^2\,C_{N\alpha}\,\alpha$, and $\alpha$ has to be in radians.
solution: |
  First the angle of attack the gust makes, in radians:

  $$\alpha = \arctan\frac{ {{w}} }{ {{V}} } = {{alpha:5}}\ \text{rad}$$

  Then the side force, which is the dynamic pressure times the cross-section $\pi r^2$ times $C_{N\alpha}\,\alpha$:

  $$N_a = ({{q}}\times10^3)(\pi\times{{r}}^2)(3)({{alpha:5}}) \approx {{Na:4}}\times10^3\ \text{N} = {{Na:4}}\ \text{kN}$$

  Multiply by the lever arm to get the moment:

  $$M \approx N_a\,\ell = ({{Na:4}}\times10^3)({{ell}}) \approx {{M:3}}\times10^6\ \text{N·m} = {{M:3}}\ \text{MN·m}$$

  To see whether this much bending matters, you'd compare it with $P r/2$ for the axial load at the same station.
```

## Load cases

Now we have three ingredients, axial load, bending and pressure, and each of them changes all through the flight. Nobody can analyze every instant, so the flight is boiled down to a handful of [[load-case]]s. Each is a snapshot of the vehicle at one of its worst moments, and every station is checked against all of them. For a launch vehicle three dominate.

| Load case | When | Why it is severe | Where it usually governs |
|---|---|---|---|
| Liftoff | $n \approx 1.2$–$1.5$, vehicle heaviest | Full propellant mass pushing on the thrust structure; ground winds; engine start transients | Thrust structure and the lowest tank walls |
| Max-$q\alpha$ | around Max-Q; lateral load from wind and $\alpha$ | Largest bending moment; axial load moderate | Mid-body and anywhere bending is large |
| Max axial acceleration | just before main-engine cutoff, $n \approx 3$–$5$ | Mass above is the same but $n$ has tripled; no bending | Stations carrying a fixed upper stage, such as the interstage |

Look down the last column: no single case is worst everywhere. At the base, the liftoff thrust sets the load. At the interstage the mass above never changes, so what matters is $n$, and $n$ is highest late in the burn. So engineers draw the envelope, which is the largest load at each station from any of the cases, and size each part to that.

Here's the check I promised on the interstage.

:::example[Which case governs at the interstage?]
The interstage of a vehicle like the Falcon 9 ($r = 1.83\,\text{m}$) carries $130\,\text{t}$ above it and has no pressure to help it. The loads, which are illustrative, are:

- liftoff: $n = 1.41$, wind moment $0.3\,\text{MN·m}$
- max-$q\alpha$: $n = 1.8$ (throttled), moment $1.8\,\text{MN·m}$
- max axial: $n = 4$, moment $\approx 0$

Find the equivalent line load in each case.

---

The radius is the same in every case, so work out the two geometric factors once: $2\pi r = 11.498\,\text{m}$ and $\pi r^2 = 10.521\,\text{m}^2$. The mass above is the same too, so the axial force is $P = 130\times10^3\times9.807\,n = 1.275\times10^6\,n$ newtons, and only $n$ changes from row to row. Then each row is $N_x = P/(2\pi r) + M/(\pi r^2)$.

| Case | $P$ (MN) | $P/2\pi r$ | $M/\pi r^2$ | $N_x$ (kN/m) |
|---|:-:|:-:|:-:|:-:|
| Liftoff | 1.798 | 156 | 29 | **185** |
| Max-$q\alpha$ | 2.295 | 200 | 171 | **371** |
| Max axial | 5.100 | 444 | 0 | **444** |

So the late-burn axial acceleration does govern at the interstage, though only by a modest margin over max-$q\alpha$, where bending nearly doubles a much smaller axial load. And notice how much this depends on where we cut. In a tank lower down at $3.5\,\text{bar}$ we'd subtract $320\,\text{kN/m}$ of pressure relief from every row, and the mass above the cut would no longer be fixed, because the propellant above it drains away as the burn goes on. There the ranking can come out differently. Each station has its own answer.

I should say that none of these three figures is what a real interstage is designed to. They'd also carry load uncertainty, dynamic amplification and factors of safety, so a real design is checked against the full envelope with margin.
:::

```problem
id: governing-case
level: 3
params:
  m: {range: [80, 160], step: 10}
  n1: {range: [1.3, 1.5], step: 0.05}
  M1: {range: [0.1, 0.6], step: 0.1}
  n2: {range: [1.5, 2.2], step: 0.1}
  M2: {range: [1.0, 2.5], step: 0.25}
  n3: {range: [3.0, 4.5], step: 0.25}
  r: {choice: [1.5, 1.83, 2.0]}
derived:
  k: m * 1000 * g0 / 1e6
  N1: k * n1 * 1e6 / (2 * pi * r) / 1000 + M1 * 1e6 / (pi * r^2) / 1000
  N2: k * n2 * 1e6 / (2 * pi * r) / 1000 + M2 * 1e6 / (pi * r^2) / 1000
  N3: k * n3 * 1e6 / (2 * pi * r) / 1000
  Nmax: max(N1, max(N2, N3))
prompt: |
  An unpressurized interstage of radius ${{r}}\,\text{m}$ carries ${{m}}\,\text{t}$. Three load cases apply: liftoff ($n = {{n1}}$, $M = {{M1}}\,\text{MN·m}$), max-$q\alpha$ ($n = {{n2}}$, $M = {{M2}}\,\text{MN·m}$) and late burn ($n = {{n3}}$, no moment). What is the design line load, the largest equivalent line load of the three, in kN/m?
answer: Nmax
unit: kN/m
hints:
  - Work out $N_x = n\,m g_0/(2\pi r) + M/(\pi r^2)$ for each case on its own, then take the largest.
solution: |
  The axial force in each case is $P = m\,n\,g_0$, with its own $n$, and each case adds its own $M/(\pi r^2)$:

  - liftoff: $N_1 = {{N1:4}}\ \text{kN/m}$
  - max-$q\alpha$: $N_2 = {{N2:4}}\ \text{kN/m}$
  - late burn: $N_3 = {{N3:4}}\ \text{kN/m}$

  The design load is the largest of the three, ${{Nmax:4}}\ \text{kN/m}$. Which case wins depends on how big the moment is compared with the extra acceleration, and you can't tell that without working out every case.
```

```problem
id: loads-margin
level: 2
params:
  gam: {range: [0.25, 0.40], step: 0.05}
  t: {range: [7, 12], step: 1}
  N: {range: [150, 450], step: 25}
derived:
  Ncr: 0.6 * gam * 76e9 * (t / 1000)^2 / 1.83 / 1000
  MS: Ncr / (1.4 * N) - 1
require: abs(MS) > 0.1
prompt: |
  A thin aluminum–lithium shell ($E = 76\,\text{GPa}$, $r = 1.83\,\text{m}$, wall ${{t}}\,\text{mm}$) has a buckling knockdown factor $\gamma = {{gam}}$, so its buckling stress is $\sigma_{cr} = 0.6\,\gamma\,E\,t/r$. The limit line load on it is ${{N}}\,\text{kN/m}$. With a factor of safety of 1.4, what is the margin of safety, $\text{MS} = N_{cr}/(FS\,N) - 1$?
answer: MS
tolerance: 0.03
hints:
  - The load is per meter, so the capacity has to be per meter too. Multiply the buckling stress by the wall thickness, $N_{cr} = \sigma_{cr}\,t = 0.6\,\gamma\,E\,t^2/r$.
solution: |
  The load is given per meter of wall, so turn the buckling stress into a capacity per meter by multiplying it by the thickness:

  $$N_{cr} = \frac{0.6\,\gamma\,E\,t^2}{r} = \frac{0.6({{gam}})(76\times10^9)({{t}}\times10^{-3})^2}{1.83} = {{Ncr:.1f}}\times10^3\ \text{N/m} = {{Ncr:.1f}}\ \text{kN/m}$$

  Then compare it with the limit load scaled up by the factor of safety:

  $$\text{MS} = \frac{ {{Ncr:.1f}} }{1.4\times{{N}}} - 1 \approx {{MS:3}}$$

  A positive margin means the shell can carry the factored load, and zero means it's exactly at the limit. If the margin is negative, the shell needs a thicker wall, stiffening or pressure.
```

```problem
id: loads-design-self
type: self
level: 2
prompts:
  - |
    A rocket's interstage is unpressurized, but the tank directly below it is pressurized. Explain why the late-burn load case may drive the design of the interstage while the liftoff case drives the lowest part of the stack.
  - |
    Why does a designer have to check every load case at every station, instead of finding "the" worst moment of the flight and designing the whole vehicle to it?
rubric:
  - The axial force at a station is the mass above it times the load factor $n$; mass above is fixed for an upper stage but $n$ grows through the burn, so late burn governs there
  - At the base the thrust structure carries the whole thrust, and liftoff adds the ignition transient, the release from the hold-downs and the ground winds, so liftoff (or a later full-thrust case) governs there
  - Bending moment peaks at max-$q\alpha$ and pressure relief ($pr/2$) differs by station, so the combination that governs changes along the length
solution: |
  At each station the axial force is $m_{\text{above}}\,n\,g_0$. For a stage that sits above a given cut, $m_{\text{above}}$ stays the same all through the burn while $n$ rises from about 1.4 to 4 as the propellant below is used up, so the late-burn case governs at stations like the interstage. At the base of the vehicle the thrust structure carries the full thrust whatever the vehicle weighs. What makes liftoff the case to design for there is what comes with it: the jolt of ignition, the release from the hold-downs and the ground winds on a full stack.

  Pressure relief exists only in pressurized tanks, and bending peaks at max-$q\alpha$. So each station has its own mixture of axial load, bending and pressure, the worst case is a different one at different places along the length, and the design load is the envelope over all the cases.
```

## Structural mass fraction

All of this load-chasing has one purpose, which is to find out how little structure we can get away with. Every kilogram of structure above the engines is a kilogram the engines have to lift along with everything else. So engineers keep track of the structural mass fraction, the dry structure's share of a stage's loaded mass, leaving the payload out. With $m_s$ for the structure and $m_p$ for the propellant,

$$\varepsilon = \frac{m_s}{m_s + m_p}$$

Here it is for the Falcon 9, with approximate public numbers, in metric tons:

| Stage | Structure $m_s$ | Propellant $m_p$ | $\varepsilon$ |
|---|:-:|:-:|:-:|
| Stage 1 | 25.6 | 411 | $25.6/(25.6+411) = 5.9\%$ |
| Stage 2 | 4.0 | 107.5 | $4.0/(4.0+107.5) = 3.6\%$ |

Stage 1 has to carry landing legs, grid fins and nine engines, which is why its figure is higher. This $\varepsilon$ is the number the [rocket equation](lesson:rocket-equation) turns into a mass ratio, and every point of it is a point taken from the propellant. The [[structural-mass-fraction]] of an orbital-class stage is typically somewhere from a few percent to about ten, and everything in this part of the course (the $pV$ rule for tanks, buckling, the choice of metal) is a way of keeping it down.

You might guess, after a lesson spent on thrust loads, that most of a structure's mass is there to carry the thrust. It isn't. Carrying the thrust is simple compression and takes little metal. Most of the mass is stiffness against buckling, minimum gauge for handling and manufacture (a wall can only be made and moved about if it's at least so thick), tank walls sized by pressure, joints and fittings, and the margin on all of these. So the places to save mass are the ones where the load is small but the gauge isn't.

Where a kilogram is saved matters as well. Take one off the last stage and it's a kilogram you can add to the satellite, so mass saved on an upper stage counts almost one for one in payload. A kilogram off the first stage is worth only a fraction of that, and how big a fraction depends on the design. That's why upper stages are lightened more aggressively than first stages.

:::recap
- The axial force at a station is $P = m_{\text{above}}\,n\,g_0$, where $n = (F-D)/(m g_0)$ is the load factor. Per unit circumference it's the line load $N = P/(2\pi r)$.
- Bending adds $M/(\pi r^2)$ on the compressed side, so $N_x = P/(2\pi r) + M/(\pi r^2) = (P + 2M/r)/(2\pi r)$.
- Internal pressure relieves the compression by $pr/2$, evaluated at the minimum guaranteed pressure.
- Lateral load comes from $q\alpha$, driven by wind and wind shear, and the guidance can steer to relieve it.
- The governing cases are liftoff (at the base), max-$q\alpha$ (where bending is high) and maximum acceleration late in the burn (under a fixed upper-stage mass, where $n$ is highest). The design load at each station is the envelope over all the cases.
- The structural mass fraction of a stage is a few percent, and mass saved on the last stage counts nearly one for one in payload.
:::
