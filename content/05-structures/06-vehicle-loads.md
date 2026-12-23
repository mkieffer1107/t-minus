---
id: vehicle-loads
title: Loads on a Launch Vehicle
summary: How thrust, inertia, wind and pressure act on a launch vehicle together, followed along the load path from the engines to the nose.
minutes: 90
prereqs:
  - buckling
  - max-q
exercises:
  - stress-strain
  - buckling
  - max-q
objectives:
  - Compute the axial compressive load along a vehicle under thrust acceleration
  - Combine axial load, bending moment and tank pressure into one line load, and compare it with what the wall can carry
  - Identify the governing load case for different parts of the vehicle
  - Explain the structural mass fraction, and what a kilogram of structure costs on each stage
practice:
  - finish-the-pressure-floor
  - loads-margin
  - two-strain-gauges
  - when-to-throttle
  - launch-day-winds
  - heavier-satellite
  - ten-percent-everywhere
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
A mass $m_{\text{above}}$ sits above the cut. The vehicle has thrust $F$ and total mass $m$, and it's climbing straight up with negligible drag. What compressive force $P$ does the cut have to carry? (You're offered a $g$. See whether you need it.)

```formula
lhs: P
answer: ma * F / m
vars: [ma, F, m, g]
symbols: {ma: 'm_{\text{above}}'}
catch:
  - answer: ma * (F / m - g)
    say: That's enough to accelerate the piece above the cut. It also has to be held up.
  - answer: ma * (F / m + g)
    say: You've counted the weight, which is right. But F/m isn't the vehicle's acceleration, because some of the thrust goes into holding the vehicle up.
```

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

:::think
Between liftoff and the end of the burn, $n$ goes from 1.41 to about 4. What happens over that time to the load at the interstage, with its 130 t above the cut? And what happens to the load at a cut just above the engines?

---

At the interstage the mass above never changes, so the load follows $n$. It goes from $130\,\text{t} \times 1.41\,g_0 = 1.8\,\text{MN}$ to $130\,\text{t} \times 4\,g_0 = 5.1\,\text{MN}$, nearly three times as much.

Just above the engines almost the whole vehicle is above the cut, so $m_{\text{above}}$ is nearly $m$, and $P = m_{\text{above}}\,F/m$ is nearly $F$. That's the thrust, and it hardly changes until the engines are throttled. The vehicle gets lighter just as fast as $n$ goes up.
:::

## Spreading the load around the wall

The next step is only a change of bookkeeping. The force $P$ doesn't act at a point. It's spread around the whole circumference of the shell, so engineers quote it per unit length of circumference:

$$N = \frac{P}{2\pi r}\qquad[\text{N/m}]$$

This is the [[line-load]], and it's the shell designer's version of stress. You can get it from the stress, too: stress times wall thickness is a force per meter of wall. Why not just use stress? Because what we'll compare it with is a buckling capacity, and how much a meter of shell can carry before it buckles depends on how the shell is built, with stiffeners or a sandwich or a plain skin (see [buckling](lesson:buckling)), and not only on how much metal is in the wall. A force per meter can be compared with any of those constructions.

Now follow the load from one end of the vehicle to the other. At the very bottom the engines push on a [[thrust-structure]], a cone or a truss whose job is to spread the point loads of the engines (nine of them on the Falcon 9) out into the round shell. A cut just above the engines carries nearly the whole thrust $F$, as we've just seen: all of it except the part spent accelerating the engines themselves. (The drag is no help here. It cuts the acceleration, but the drag on everything above the cut presses down on it, and the two cancel.) As we move up, each cut has less mass above it, and the load tapers away to zero at the nose.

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

```problem
id: when-to-throttle
level: 3
params:
  F: {range: [7.6, 8.2], step: 0.1}
  m0: {range: [540, 580], step: 5}
  md: {range: [2550, 2750], step: 50}
  mu: {range: [110, 135], step: 5}
  N: {range: [340, 420], step: 10}
derived:
  PL: N * 2 * pi * 1.83 / 1000
  m: mu * F / PL
  used: m0 - m
  T: used * 1000 / md
  n: PL * 1e6 / (mu * 1000 * 9.807)
  tb: 400 * 1000 / md
require: [T < tb - 8, T > 60]
prompt: |
  A launcher lifts off with a mass of ${{m0}}\,\text{t}$, of which $400\,\text{t}$ is first-stage propellant. Its engines give ${{F}}\,\text{MN}$ and use ${{md}}\,\text{kg/s}$, and at full thrust they'd hold that all the way through the burn. The second stage and its payload, ${{mu}}\,\text{t}$ together, ride on an interstage with a radius of $1.83\,\text{m}$.

  With the factor of safety already taken care of, the interstage may carry a line load of ${{N}}\,\text{kN/m}$. Late in the burn there's no bending to speak of, and the air is too thin to matter. How many seconds after liftoff do the engines have to start throttling back?
answer: T
unit: s
hints:
  - What axial force does the line load allow, and what is that force a share of?
  - The load at the interstage grows because the vehicle is getting lighter. How light may it get at full thrust?
solution: |
  Turn the line load into a force first. Around the whole circumference it allows

  $$P = 2\pi r N = 2\pi \times 1.83 \times {{N}}\,\text{kN} \approx {{PL:4}}\,\text{MN}$$

  The interstage carries the share of the thrust that belongs to the mass above it, $P = m_{\text{above}}\,F/m$. The thrust is steady and so is the mass above, so the load creeps up as $m$ comes down, and it reaches the limit when the vehicle's mass is

  $$m = \frac{m_{\text{above}}\,F}{P} = \frac{ {{mu}} \times {{F}} }{ {{PL:4}} } \approx {{m:4}}\,\text{t}$$

  By then the engines have used ${{m0}} - {{m:4}} \approx {{used:4}}\,\text{t}$, at ${{md}}\,\text{kg/s}$, and that takes ${{T:3}}\,\text{s}$. The propellant lasts for ${{tb:3}}\,\text{s}$ at that rate, so there is still some of the burn to go, and from here on the thrust has to come down in step with the mass. That holds the load factor at ${{n:2}}$.
```

## Adding the bending

So far the push is the same all the way around the wall. Wind and steering spoil that. They put a sideways load on the vehicle, and a sideways load on a long tube bends it, so at each station there's a bending moment $M$ as well as the axial force. Bending squeezes one side of the tube and stretches the other, and the side being squeezed is already in compression from the thrust. We want to know how much worse the bending makes it.

From the [beams lesson](lesson:beams-bending), the bending stress a distance $y$ from the middle of the section is $\sigma = My/I$, so it's biggest at the outermost fiber, $y = r$. For a thin tube of wall thickness $t$ the second moment of area is $I \approx \pi r^3 t$, and so

$$\sigma_b = \frac{M r}{I} = \frac{M}{\pi r^2 t}$$

The axial force, for its part, is shared evenly over the wall's cross-section, which has area $2\pi r t$, so it gives a uniform stress $\sigma_a = P/(2\pi r t)$. Both stresses have a $t$ underneath. Multiply each by $t$ to turn stress into line load and the thickness drops out of both, which is the convenience of line loads: we can work out the load on the shell before we've decided how thick to make it. On the side that bending puts into compression the two add. The right-hand side of the figure above shows what the cut feels: a uniform push with a straight-line variation laid on top of it, as $\sigma = My/I$ says it should be. So the line load at the worst place on the wall is

$$N_x = \frac{P}{2\pi r} + \frac{M}{\pi r^2}$$

:::think
It's handy to be able to talk about the moment as though it were more push. How much extra axial force, with no bending at all, would load the wall as heavily as the moment $M$ does at its worst place?

```formula
lhs: \Delta P
answer: 2 * M / r
vars: [M, r]
catch:
  - answer: M / (pi * r^2)
    say: That's the line load the moment makes. What axial force makes the same one?
  - answer: M / r
    say: Check the factor. An axial force is spread evenly around the wall, so its line load is the force over the whole circumference.
```

---

An axial force $\Delta P$ makes a line load $\Delta P/(2\pi r)$. Set that equal to the moment's $M/(\pi r^2)$ and multiply both sides by $2\pi r$:

$$\Delta P = 2\pi r \cdot \frac{M}{\pi r^2} = \frac{2M}{r}$$
:::

:::key[Equivalent axial load]
$$N_x = \frac{P}{2\pi r} \pm \frac{M}{\pi r^2} = \frac{P \pm 2M/r}{2\pi r}$$

To the shell, the bending moment looks like an extra axial force of $2M/r$. This [[equivalent-axial-load]], $P_{eq} = P + 2M/r$, is what gets compared with the shell's buckling capacity. The $+$ sign is for the compressed side, and that's the side that governs.
:::

Put a number in. A moment of 1 MN·m on a tube of radius 1.83 m counts as $2\times1/1.83 = 1.09\,\text{MN}$ of extra force pushing straight down. And it tells us when bending matters: when $2M/r$ is as big as $P$, that is, when $M \gtrsim P r/2$. Below that the axial term dominates, and the more slender the rocket, the smaller the moment it takes to get there.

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
  A thin tube of radius $r$ carries an axial compressive force $P$ and a bending moment $M$. Write the peak compressive line load $N_x$.
lhs: N_x
catch:
  - {answer: P / (2 * pi * r), say: "That's the axial part. What does the moment add on the compressed side?"}
  - {answer: P / (2 * pi * r) - M / (pi * r^2), say: "That's the lightest place on the wall. You want the heaviest."}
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

```problem
id: finish-the-pressure-floor
level: 2
params:
  P: {range: [2.5, 5], step: 0.25}
  M: {range: [0.5, 2.5], step: 0.25}
  r: {range: [1.5, 2], step: 0.1}
  Nc: {range: [250, 500], step: 25}
derived:
  Na: P * 1000 / (2 * pi * r)
  Nb: M * 1000 / (pi * r^2)
  N: Na + Nb
  Nr: 1.4 * N
  gap: Nr - Nc
  pf: 2 * gap / r / 100
require: [pf > 0.8, pf < 4]
prompt: |
  This one is half done, and you finish it.

  A tank wall on a radius of ${{r}}\,\text{m}$ is at its worst around Max-Q, when it carries an axial force of ${{P}}\,\text{MN}$ and a bending moment of ${{M}}\,\text{MN·m}$. With no pressure in the tank, the wall buckles at a line load of ${{Nc}}\,\text{kN/m}$. What's the lowest gauge pressure the tank may be allowed to fall to in flight?

  **First,** the loads. On the compressed side they add up to

  $$N_x = \frac{P}{2\pi r} + \frac{M}{\pi r^2} \approx {{N:4}}\,\text{kN/m}$$

  **Second,** the factor of safety of 1.4 goes on these loads, and not on the pressure, because the pressure is helping. So the wall and the pressure together have to stand up to $1.4 \times {{N:4}} \approx {{Nr:4}}\,\text{kN/m}$.

  **Third,** see what the wall can't do by itself, and find the pressure that takes care of it. (Pressure also makes the wall harder to buckle. Leave that out, which errs on the safe side.)
answer: pf
unit: bar
tolerance: 0.03
hints:
  - The gas pulls the two ends of the tank apart, and that puts a tension per meter of $p\,r/2$ in the wall.
solution: |
  The wall takes ${{Nc}}$ of the ${{Nr:4}}\,\text{kN/m}$, so ${{gap:4}}\,\text{kN/m}$ is left for the pressure. The gas gives the wall a tension of $p\,r/2$ per meter, and that has to be at least as much:

  $$p = \frac{2 \times {{gap:4}}\times10^3}{ {{r}} }\,\text{Pa} \approx {{pf:3}}\,\text{bar}$$

  This number goes to the people who design the pressurization system, as a floor. The regulator is set higher than this, so that when it drifts, or a valve is slow, the pressure still doesn't fall through it.
```

```problem
id: two-strain-gauges
level: 2
params:
  P: {range: [2, 4], step: 0.1}
  M0: {range: [0.8, 2], step: 0.1}
  k: {choice: [0.7, 0.8, 1.3, 1.4, 1.5]}
  dP: {choice: [-0.2, 0, 0.3]}
  r: {range: [1.5, 2], step: 0.1}
  t: {range: [4, 6], step: 0.5}
derived:
  P0: round(P + dP, 1)
  At: 2 * pi * r * t / 1000
  Mt: M0 * k
  ea: P * 1e6 / At / 76e9 * 1e6
  eb: Mt * 1e6 / (pi * r^2 * t / 1000) / 76e9 * 1e6
  e1: round(ea - eb)
  e2: round(ea + eb)
  em: (e1 + e2) / 2
  ed: (e2 - e1) / 2
  sb: ed * 76e9 / 1e12
  sm: em * 76e9 / 1e12
  Mr: sb * pi * r^2 * t / 1000
  Pr: sm * At
  over: Mr - M0
require: [e1 > 40, abs(over) > 0.15]
prompt: |
  An unpressurized interstage is a smooth aluminum–lithium shell ($E = 76\,\text{GPa}$) with a radius of ${{r}}\,\text{m}$ and a wall of ${{t}}\,\text{mm}$. Two strain gauges are glued to it, both reading along the axis. One is on the side the wind came from and the other is directly opposite. At the moment of greatest side load they read compressions of ${{e1}}$ and ${{e2}}$ millionths.

  The loads group had predicted ${{P0:.1f}}\,\text{MN}$ of axial force and ${{M0:.1f}}\,\text{MN·m}$ of bending moment at this station. By how much was the real moment larger than the predicted one? (Make it negative if it was smaller.)
answer: over
unit: MN·m
abs: 0.04
hints:
  - A strain and a modulus give you the stress at each gauge.
  - The axial force squeezes both sides alike. What does the moment do to them?
solution: |
  Neither gauge measures the moment by itself, because each feels the axial force and the bending together. But the axial force squeezes both sides alike, while the moment adds on one side what it takes off on the other. So half the sum of the readings is the axial part, and half the difference is the bending:

  $$\frac{ {{e2}} - {{e1}} }{2} = {{ed}} \text{ millionths}$$

  [Hooke's law](lesson:stress-strain) turns that into a stress, $76{,}000\,\text{MPa} \times {{ed}}\times10^{-6} \approx {{sb:3}}\,\text{MPa}$. For a thin tube the bending stress is $M/(\pi r^2 t)$, so

  $$M = \sigma\,\pi r^2 t \approx {{Mr:3}}\,\text{MN·m}$$

  The prediction was ${{M0:.1f}}$, so the difference is ${{over:.2f}}\,\text{MN·m}$.

  The half sum, ${{em}}$ millionths, gives the axial force in the same way, about ${{Pr:3}}\,\text{MN}$ against ${{P0:.1f}}$ predicted. It's worth working out both. If only the moment is off, I'd look at the wind and the steering. If the axial force is off too, I'd look at the thrust and the masses first.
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

```problem
id: launch-day-winds
level: 3
params:
  v1: {range: [310, 340], step: 10}
  v2: {range: [430, 460], step: 10}
  v3: {range: [540, 580], step: 10}
  w1: {range: [20, 45], step: 5}
  w2: {range: [25, 50], step: 5}
  w3: {range: [35, 65], step: 5}
  ell: {range: [12, 18], step: 1}
  P: {range: [2, 3], step: 0.1}
  dx: {choice: [-60, -45, -30, 30, 45, 60]}
derived:
  S: pi * 1.83^2
  f1: 0.5 * 0.59 * v1 * w1
  f2: 0.5 * 0.365 * v2 * w2
  f3: 0.5 * 0.195 * v3 * w3
  f: max(f1, max(f2, f3))
  fl: min(f1, min(f2, f3))
  fm: f1 + f2 + f3 - f - fl
  g1: f1 / 1000
  g2: f2 / 1000
  g3: f3 / 1000
  fs: f / 1000
  Fs: f * S * 3 / 1000
  M: Fs * ell / 1000
  Na: P * 1000 / (2 * pi * 1.83)
  Nb: M * 1000 / S
  N: Na + Nb
  cap: round(N + dx, -1)
  left: cap - N
require: [f > 1.06 * fm, abs(left) > 15]
prompt: |
  It's launch day, and a balloon has just measured the winds. You have to say whether the vehicle can fly through them. It has a radius of $1.83\,\text{m}$ and climbs nearly straight up, and nobody has told the guidance to steer into the wind.
steps:
  - ask: |
      Start with a formula. The vehicle climbs at speed $v$ through air of density $\rho$, into a horizontal wind $w$ that's much slower than $v$, so take the angle of attack as $w/v$. With $S$ for the cross-section and $C$ for the normal-force slope, what's the side force?
    lhs: N_a
    answer: rho * v * w * S * C / 2
    vars: [rho, v, w, S, C]
    symbols: {rho: \rho}
    catch:
      - {answer: rho * v^2 * S * C / 2, say: "That's the force at an angle of attack of one radian. Where does the wind come in?"}
      - {answer: rho * w^2 * S * C / 2, say: "The air meets the vehicle at its own speed v, not at the wind's. The wind only sets the angle."}
      - {answer: rho * v * w * S * C, say: "Check the dynamic pressure. There's a factor in it."}
    hints:
      - The side force is $q\,S\,C\,\alpha$, with $q = \tfrac12\rho v^2$, as in [the Max-Q lesson](lesson:max-q).
    solution: |
      The side force is the dynamic pressure times the cross-section times $C\alpha$, and $\alpha = w/v$ cancels one of the two $v$'s in $q$:

      $$N_a = \tfrac12\rho v^2\,S\,C\,\frac{w}{v} = \tfrac12\,\rho\,v\,w\,S\,C$$

      The wind and the speed come in alike, and so does the density.
  - ask: |
      Here are the balloon's winds, with the vehicle's speed as it goes through.

      | Altitude (km) | $\rho$ (kg/m³) | $v$ (m/s) | $w$ (m/s) |
      |:--:|:--:|:--:|:--:|
      | 7 | 0.590 | ${{v1}}$ | ${{w1}}$ |
      | 11 | 0.365 | ${{v2}}$ | ${{w2}}$ |
      | 15 | 0.195 | ${{v3}}$ | ${{w3}}$ |

      Take $C = 3$ per radian. The station you're worried about is ${{ell}}\,\text{m}$ from where the side force acts. What's the largest bending moment it will feel on the way up?
    answer: M
    unit: MN·m
    tolerance: 0.03
    hints:
      - $S$, $C$ and the lever arm are the same at every altitude. What do you have to compare?
    solution: |
      Only $\tfrac12\rho v w$ changes from one row to the next. It comes to ${{g1:3}}$, ${{g2:3}}$ and ${{g3:3}}\,\text{kPa}$, from 7 km up, so the worst is ${{fs:3}}\,\text{kPa}$. With $S = \pi \times 1.83^2 = 10.52\,\text{m}^2$ the side force there is

      $$N_a = {{fs:4}} \times 10.52 \times 3 \approx {{Fs:3}}\,\text{kN}$$

      and times the ${{ell}}\,\text{m}$ of lever arm it's a moment of ${{M:3}}\,\text{MN·m}$. The worst altitude doesn't have to be the one with the most wind, or the one with the highest dynamic pressure.
  - ask: |
      At that moment the station also carries an axial force of ${{P:.1f}}\,\text{MN}$. With all factors taken care of, its wall may carry ${{cap}}\,\text{kN/m}$. How much is left over? Make it negative if you'd hold the launch.
    answer: left
    unit: kN/m
    abs: 7
    solution: |
      On the compressed side the two add:

      $$N_x = \frac{P}{2\pi r} + \frac{M}{\pi r^2} \approx {{Na:3}} + {{Nb:3}} \approx {{N:3}}\,\text{kN/m}$$

      Against ${{cap}}\,\text{kN/m}$ that leaves about ${{left:2}}\,\text{kN/m}$. If it's negative the vehicle waits, or somebody loads a steering program that leans into this morning's wind and brings $\alpha$ down. If it's positive but small I'd still ask when the balloon went up, because the wind has had time to change since then.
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
id: heavier-satellite
level: 3
params:
  r: {range: [1.6, 2], step: 0.1}
  Nc: {range: [600, 850], step: 50}
  n2: {range: [1.6, 2], step: 0.1}
  M: {range: [2, 4], step: 0.25}
  n3: {range: [3.5, 4.5], step: 0.25}
  x: {range: [5, 20], step: 1}
derived:
  Nl: Nc / 1.4
  PL: Nl * 2 * pi * r / 1000
  Pb: 2 * M / r
  mq: (PL - Pb) * 1e6 / (n2 * 9.807) / 1000
  ma: PL * 1e6 / (n3 * 9.807) / 1000
  mm: min(mq, ma)
  now: round(mm - x)
  more: mm - now
require: [abs(mq - ma) > 5, now > 60, mq > 60]
prompt: |
  A customer wants to fly a heavier satellite, and you've been asked whether the interstage can take it. It's an unpressurized shell with a radius of ${{r}}\,\text{m}$, and in a full-size test it buckled at a line load of ${{Nc}}\,\text{kN/m}$. The rules ask for a factor of safety of 1.4. Today the second stage and its payload put ${{now}}\,\text{t}$ on top of it.

  At max-$q\alpha$ the load factor is ${{n2}}$ and the bending moment at the interstage is ${{M}}\,\text{MN·m}$. Just before the first stage shuts down the load factor is ${{n3}}$, and there's no bending. Assume a heavier stack won't change the load factors or the moment.

  How much heavier can everything above the interstage become?
answer: more
unit: t
abs: 0.7
hints:
  - Work out what force the wall may carry, all told. Some of it is spoken for at max-$q\alpha$.
  - There are two times in the flight to look at. Find the largest mass each of them would allow by itself.
solution: |
  With the factor taken off, the wall may carry ${{Nc}}/1.4 \approx {{Nl:4}}\,\text{kN/m}$. Around the circumference $2\pi r$ that's an axial force of ${{PL:4}}\,\text{MN}$. Now ask each load case what mass it would allow.

  Late in the burn there's nothing but the axial load, so all of that force can go to $m\,n\,g_0$:

  $$m = \frac{ {{PL:4}}\times10^6 }{ {{n3}} \times 9.807 }\,\text{kg} \approx {{ma:4}}\,\text{t}$$

  At max-$q\alpha$ the load factor is lower, but the moment uses up $2M/r \approx {{Pb:4}}\,\text{MN}$ of the force before any mass gets a share:

  $$m = \frac{ ({{PL:4}} - {{Pb:4}})\times10^6 }{ {{n2}} \times 9.807 }\,\text{kg} \approx {{mq:4}}\,\text{t}$$

  The interstage has to survive both, so the smaller one counts. That's ${{mm:4}}\,\text{t}$, which is about ${{more:3}}\,\text{t}$ more than today.

  Which one it is also says what you'd do to get more. If it's the late burn, throttle back earlier. If it's max-$q\alpha$, steer into the wind or wait for a calmer day. And before I promised the customer anything I'd ask how big their satellite is, because a larger fairing catches more wind and the moment wouldn't stay the same.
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
  The dry bay between two tanks is a smooth aluminum–lithium shell ($E = 76\,\text{GPa}$) with a radius of $1.83\,\text{m}$ and a wall of ${{t}}\,\text{mm}$. Tests on shells like it give a knockdown factor of ${{gam}}$. The largest line load it sees in any load case is ${{N}}\,\text{kN/m}$. With a factor of safety of 1.4, what's its margin of safety against buckling?
answer: MS
tolerance: 0.03
hints:
  - A smooth cylinder buckles at a stress of about $0.6\,\gamma\,E\,t/r$. The margin of safety is what the part can take, over what it's required to take, minus one.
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

Stage 1 has to carry landing legs, grid fins and nine engines, which is why its figure is higher. Every point of $\varepsilon$ is a point taken from the propellant, and it puts a ceiling on what the stage can do.

:::think
Fly a stage with nothing on top of it. What's its mass ratio $m_0/m_f$, in terms of $\varepsilon$?

```formula
lhs: \frac{m_0}{m_f}
answer: 1 / eps
vars: [eps]
symbols: {eps: \varepsilon}
catch:
  - answer: 1 / (1 - eps)
    say: That's the loaded mass over the propellant. What's left when the propellant is gone?
  - answer: eps
    say: Which of the two masses goes on top?
```

---

It starts at $m_s + m_p$ and ends at $m_s$, so

$$\frac{m_0}{m_f} = \frac{m_s + m_p}{m_s} = \frac{1}{\varepsilon}$$

For the Falcon 9's first stage that's about 17. The [rocket equation](lesson:rocket-equation), $\Delta v = v_e \ln(m_0/m_f)$, then gives it $2.8\,v_e$ and no more, and anything the stage carries brings that down.
:::

The [[structural-mass-fraction]] of an orbital-class stage is typically somewhere from a few percent to about ten, and everything in this part of the course (the $pV$ rule for tanks, buckling, the choice of metal) is a way of keeping it down.

You might guess, after a lesson spent on thrust loads, that most of a structure's mass is there to carry the thrust. It isn't. Carrying the thrust is simple compression and takes little metal. Most of the mass is stiffness against buckling, minimum gauge for handling and manufacture (a wall can only be made and moved about if it's at least so thick), tank walls sized by pressure, joints and fittings, and the margin on all of these. So the places to save mass are the ones where the load is small but the gauge isn't.

Where a kilogram is saved matters as well. Take one off the last stage and it's a kilogram you can add to the satellite, so mass saved on an upper stage counts almost one for one in payload. A kilogram off the first stage is worth only a fraction of that, and how big a fraction depends on the design. That's why upper stages are lightened more aggressively than first stages.

```problem
id: ten-percent-everywhere
type: self
level: 2
prompt: |
  You're on a team that builds a rocket like the Falcon 9: a first stage with $25.6\,\text{t}$ of structure, a second stage with $4.0\,\text{t}$, and a payload of $15\,\text{t}$. One of the managers, worried about the loads, writes:

  "To be on the safe side, let's make the structure ten percent heavier on both stages. Structure is only about five percent of the rocket, so nobody will notice."

  Write your reply. Say roughly what it would cost in payload, stage by stage, and state anything you had to assume. Then say what you'd do about the loads.
rubric:
  - The second stage's 400 kg comes off the payload almost kilogram for kilogram
  - The first stage's 2.6 t costs only a fraction of itself, and the assumed fraction is stated
  - The total is compared with the payload, a few percent of it, and not with the liftoff mass
  - Says to look at the margin at each station in each load case, and to add metal (or reduce a load) only where the margin is thin
solution: |
  It sounds like nothing, but the right thing to compare it with is the payload. Ten percent of the second stage is $400\,\text{kg}$. That metal goes all the way to orbit, so it comes off the satellite nearly kilogram for kilogram. Ten percent of the first stage is $2.6\,\text{t}$. It's dropped on the way, so it costs only a fraction of itself. I'm assuming about a tenth, which I'd check with the rocket equation, and that makes another $260\,\text{kg}$ or so. Together it's about $660\,\text{kg}$ out of $15\,\text{t}$, more than 4% of what we're paid to carry, on every flight.

  And most of it wouldn't make us safer. A lot of that structure is as thick as it is because of the tank pressure, or because thinner sheet can't be handled, and it already has margin to spare against the flight loads. The places that worry you are a few stations, each in one particular load case.

  So let's list the margin of safety at every station, for liftoff, for max-$q\alpha$ and for the end of the burn, and look at the smallest ones. Where the margin is thin we can add metal just there, or bring the load down by throttling earlier or steering into the wind. If it's the load figures themselves you don't trust, strain gauges on the next flight would tell us more than ten percent of extra metal.
```

:::recap
- The axial force at a station is $P = m_{\text{above}}\,n\,g_0$, where $n = (F-D)/(m g_0)$ is the load factor. Per unit circumference it's the line load $N = P/(2\pi r)$.
- Bending adds $M/(\pi r^2)$ on the compressed side, so $N_x = P/(2\pi r) + M/(\pi r^2) = (P + 2M/r)/(2\pi r)$.
- Internal pressure relieves the compression by $pr/2$, evaluated at the minimum guaranteed pressure.
- Lateral load comes from $q\alpha$, driven by wind and wind shear, and the guidance can steer to relieve it.
- The governing cases are liftoff (at the base), max-$q\alpha$ (where bending is high) and maximum acceleration late in the burn (under a fixed upper-stage mass, where $n$ is highest). The design load at each station is the envelope over all the cases.
- The structural mass fraction of a stage is a few percent, and mass saved on the last stage counts nearly one for one in payload.
:::
