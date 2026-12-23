---
id: work-energy
title: Work, Energy and Power
summary: Energy accounting for flight, covering kinetic and potential energy, power, and what an energy balance can and can't tell us about a rocket.
minutes: 85
prereqs:
  - newtons-laws
  - momentum-impulse
exercises:
  - newtons-laws
  - momentum-impulse
objectives:
  - Use the work-energy theorem and energy conservation to size a part, such as a landing leg or a separation spring
  - Compute kinetic and gravitational potential energy near Earth's surface
  - Relate force, velocity and power, and find the jet power of an engine from its thrust
  - Distinguish conservative from dissipative forces, and find from a flight record what the dissipative ones took
practice:
  - finish-the-landing-leg
  - short-of-its-height
  - springs-for-separation
  - up-the-ramp
  - too-good-to-buy
  - fast-exhaust-slow-trip
  - energy-from-nowhere
terms:
  - work
  - kinetic-energy
  - potential-energy
  - power
  - conservative-force
  - energy-conservation
  - work-energy-theorem
notes: "Opening: energy per kilogram to reach orbit (~33 MJ/kg) versus the chemical energy of propellant (~10-13
  MJ/kg of mixture), and why the mass ratio must be large. Jet power = 1/2 mdot ve^2 example (a Raptor is
  gigawatts)."
---

Putting one kilogram into low Earth orbit takes about $33\,\text{MJ}$. Nearly 30 of those megajoules are kinetic energy, the energy of moving at $7.67\,\text{km/s}$, and the other 4 or so pay for the climb to $400\,\text{km}$. Now take a kilogram of kerosene and oxygen, mixed in the proportion in which they burn. It releases roughly $10\,\text{MJ}$. So a kilogram of propellant holds less than a third of the energy a kilogram of payload needs.

You could read that two ways. Either a rocket can never get to orbit, or it needs only about three kilograms of propellant for every kilogram of payload. Both are wrong, and badly: the real figure is at least fifteen. The energy in the propellant isn't what limits a rocket, and to see what does, we need the accounting of work and energy set up properly, and then we need to watch what happens to that accounting on a vehicle that throws most of its own mass away.

## Work, kinetic energy and the theorem that links them

You've met all of this before, so I'll go quickly. The **work** a force does along a path is

$$W = \int \mathbf{F}\cdot d\mathbf{r}$$

The dot product means only the part of the force that lies along the motion does any work. Gravity does no work on a satellite moving horizontally, because it pulls at right angles to the motion, while the thrust on a rocket flying along its own axis does work at full strength.

The [[work-energy-theorem|work–energy theorem]] comes out of [[newtons-second-law|Newton's second law]] in one line. Stay in one dimension. The second law says $F = m\,dv/dt$, and in a short time $dt$ the body moves $dx = v\,dt$. Put both into the integral for the work, and the $dt$ goes away, leaving an integral over the velocity:

$$W = \int F\,dx = \int m\,\frac{dv}{dt}\,v\,dt = \int_{v_0}^{v_1} m v\,dv = \tfrac12 m v_1^2 - \tfrac12 m v_0^2$$

So the net work done on a body is the change in its [[kinetic-energy]], $\tfrac12 m v^2$. What we've really done is integrate the second law over distance instead of over time. Integrated over *time*, the same law gave us [impulse and momentum](lesson:momentum-impulse) in the last lesson. That tells you when to reach for which: if you know how long a force acts, momentum is the natural tool, and if you know how far it acts, energy is.

:::think
A rocket with thrust $F$ climbs a height $h$ at constant speed. How much work does the engine do, and what happens to the vehicle's kinetic energy? Is there a contradiction?

---

The thrust does work $Fh$ and gravity does work $-mgh$. The speed is constant, so $F = mg$, the two cancel, and the *net* work is zero. The kinetic energy doesn't change, just as the theorem says. There's no contradiction, because the work the engine did hasn't vanished: it went into [[potential-energy]], which is the account we keep for work done *against* gravity.

The engine's chemical energy is a separate question, and we'll come back to it. Most of it went into the exhaust.
:::

```problem
id: kinetic-per-kg
level: 1
quick: true
params:
  v: {range: [1.0, 8.0], step: 0.5}
derived:
  e: 0.5 * (v * 1000) ^ 2 / 1e6
prompts:
  - |
    How much kinetic energy per kilogram does a body moving at ${{v}}\,\text{km/s}$ carry? Answer in MJ/kg.
  - |
    A satellite travels at ${{v}}\,\text{km/s}$. What is its kinetic energy per unit mass, in MJ/kg?
answer: e
unit: MJ/kg
hint: Convert the speed to m/s first. Then $\tfrac12 v^2$ comes out in J/kg.
solution: |
  Per kilogram, the kinetic energy is just $\tfrac12 v^2$. Put the speed in meters per second so the answer comes out in joules per kilogram, then divide by a million to get megajoules:

  $$\frac{E_k}{m} = \tfrac12 v^2 = \tfrac12 ({{v}}\times10^3)^2 = {{e}}\times10^{6}\,\text{J/kg} = {{e}}\,\text{MJ/kg}$$

  At orbital speed, $7.67\,\text{km/s}$, the same sum gives $29.4\,\text{MJ/kg}$, which is most of the 33 MJ/kg it takes to reach low Earth orbit.
```

```problem
id: finish-the-landing-leg
level: 1
params:
  m: {range: [1000, 2000], step: 100}
  v: {range: [2, 4], step: 0.25}
  F: {range: [40, 80], step: 5}
derived:
  K: 0.5 * m * v^2
  W: m * 9.81
  net: F * 1000 - W
  s: K / net
  scm: 100 * s
  short: 100 * K / (F * 1000)
require: s < 0.5
prompt: |
  This one is half done, and you finish it.

  A lander of ${{m}}\,\text{kg}$ shuts its engine down and touches the ground at ${{v}}\,\text{m/s}$. Its legs hold blocks of aluminum honeycomb that crush on landing, and while they're being crushed they push back with a steady ${{F}}\,\text{kN}$ in all. How far do they crush before the lander has stopped? ($g = 9.81\,\text{m/s}^2$.)

  **First,** the kinetic energy that has to go:

  $$\tfrac12 m v^2 = \tfrac12 ({{m}})({{v}})^2 = {{K}}\,\text{J}$$

  **Second,** if the honeycomb crushes by a distance $s$, it does work $-F s$ on the lander.

  **Third,** the lander's weight, ${{W}}\,\text{N}$, hasn't gone away. It's still pulling while the honeycomb gives. Work out what it does over the same distance, write down the balance, and find $s$.
answer: scm
unit: cm
hints:
  - The lander moves down by $s$ while it's stopping, and the weight points down too. So is the weight's work positive or negative?
  - The *net* work is the change in kinetic energy, and that's $-\tfrac12 m v^2$.
solution: |
  The lander goes on moving down while it stops, the same way its weight points, so the weight does positive work $mg\,s$. The net work is the change in kinetic energy:

  $$mg\,s - F s = -\tfrac12 m v^2 \qquad\Longrightarrow\qquad s = \frac{\tfrac12 m v^2}{F - mg}$$

  $$s = \frac{ {{K}} }{ {{F}}\times10^3 - {{W}} } \approx {{s:3}}\,\text{m} = {{scm:3}}\,\text{cm}$$

  Leave the weight out and you'd get ${{short:3}}\,\text{cm}$, and you'd build a leg that runs out of honeycomb with the lander still moving. The legs of the Apollo lunar module had crushable honeycomb inside them for the same job.
```

## Potential energy, conservative forces and the energy ledger

Some forces have a special property: the work they do between two points doesn't depend on the path you take between them. Gravity is like this. Lift a box onto a shelf straight up or by a long zigzag, and gravity does the same work on it either way. A force like that is called [[conservative-force|conservative]], and for such a force we can define a potential energy $U(\mathbf{r})$ with $\mathbf{F} = -\nabla U$. Then the work done between two points is just a difference of $U$ at the two ends, and the path stops mattering.

Near the ground gravity is uniform and $U = mgh$. A rocket goes far enough that the force weakens on the way, and then $mgh$ won't do. The formula that takes its place is worked out in [gravitation](lesson:gravitation), but nothing in what follows depends on which form we use.

Now here's what makes potential energy worth having. If only conservative forces act, the sum of kinetic and potential energy stays constant, and the reason takes two lines. By the definition of $U$, the work a conservative force does going from one point to another is the drop in potential energy, $W = -\Delta U$. By the work–energy theorem, that same work is the change in kinetic energy, $W = \Delta K$. Set the two equal and you get $\Delta K = -\Delta U$, or $\Delta K + \Delta U = 0$. Whatever the body gains in one account, it loses from the other.

:::key[Energy conservation]
$$\tfrac12 m v^2 + U = \text{constant}$$

If non-conservative forces such as drag and friction act, the sum decreases by exactly the work they do, and that energy appears as heat. Total energy, including heat, is [[energy-conservation|conserved]]; mechanical energy is not.
:::

Drag and friction are called *dissipative*. The work they do depends on the path, and you can't get it back: there's no potential energy to store it in, so it ends up as heat. That's why coming back from orbit is mostly a problem of getting rid of heat, as the next example shows.

:::example[Energy of a returning capsule]
A $5{,}000\,\text{kg}$ capsule enters the atmosphere at $7.5\,\text{km/s}$ and is eventually slowed to a descent under parachutes at about $100\,\text{m/s}$. How much energy does the atmosphere take from it, and how does that compare with TNT ($4.184\,\text{GJ}$ per metric ton)?

---

We know the speed at both ends and nothing about the force in between, so this is a job for energy and not for the second law. There's potential energy as well as kinetic here, so first let's see whether it matters. The capsule begins reentry at about $120\,\text{km}$, where its potential energy relative to the ground is $mgh \approx 6\,\text{GJ}$. That's only a few percent of the kinetic energy, as we're about to see, so I'll drop it.

The energy the air takes is then just the kinetic energy the capsule loses between the two speeds:

$$E = \tfrac12 m\,(v_0^2 - v_1^2) = \tfrac12 (5{,}000)\big(7{,}500^2 - 100^2\big) \approx 1.4\times10^{11}\,\text{J} = 140\,\text{GJ}$$

Notice that the final $100\,\text{m/s}$ hardly counts. Its square is ten thousand, against fifty-six million for the entry speed.

Divide by $4.184\,\text{GJ}$ per ton, and that's the energy of about $33$ metric tons of TNT, carried by a vehicle the size of a small room. Almost all of it has to end up as heat in the air around the capsule rather than in the capsule itself, and arranging that is the central design problem of [reentry](lesson:reentry).
:::

```problem
id: reentry-energy
level: 2
params:
  m: {range: [2000, 8000], step: 500}
  v0: {range: [6.5, 8.0], step: 0.5}
  v1: {range: [50, 200], step: 50}
derived:
  e: 0.5 * m * ((v0 * 1000) ^ 2 - v1 ^ 2) / 1e9
  ej: 0.5 * m * ((v0 * 1000) ^ 2 - v1 ^ 2)
prompt: |
  A ${{m}}\,\text{kg}$ capsule enters the atmosphere at ${{v0}}\,\text{km/s}$ and ends its descent at ${{v1}}\,\text{m/s}$. Ignoring the change in potential energy, how much energy is dissipated, in GJ?
answer: e
unit: GJ
hint: With potential energy left out, the energy dissipated is just the kinetic energy the capsule loses.
solution: |
  The air takes whatever kinetic energy the capsule loses between the two speeds. Convert the entry speed to meters per second, take the difference of the squares, and divide by $10^9$ to get gigajoules:

  $$E = \tfrac12 m (v_0^2 - v_1^2) = \tfrac12 ({{m}})\big(({{v0}}\times10^3)^2 - {{v1}}^2\big) = {{ej:e4}}\,\text{J} = {{e}}\,\text{GJ}$$
```

```problem
id: short-of-its-height
level: 2
params:
  mw: {range: [16, 26], step: 1}
  mp: {range: [4, 8], step: 0.5}
  v0: {range: [180, 280], step: 10}
  hb: {range: [300, 600], step: 20}
  k: {range: [0.5, 0.75], step: 0.05}
derived:
  mb: mw - mp
  vac: v0^2 / (2 * 9.81)
  h: round(k * vac, -1)
  hp: hb + h
  hv: hb + vac
  K: 0.5 * mb * v0^2 / 1000
  U: mb * 9.81 * h / 1000
  lost: K - U
  D: 1000 * lost / h
prompt: |
  A small sounding rocket has come back with its recorder. These are from the log:

  | | |
  |:--|:--:|
  | Mass at liftoff | ${{mw}}\,\text{kg}$ |
  | Mass at burnout | ${{mb}}\,\text{kg}$ |
  | Altitude at burnout | ${{hb}}\,\text{m}$ |
  | Speed at burnout, straight up | ${{v0}}\,\text{m/s}$ |
  | Highest altitude | ${{hp}}\,\text{m}$ |

  It should have gone a good deal higher if the air hadn't been there. The people who wrote the flight simulation want one number to compare with theirs: the average drag force on the rocket over its coast upward. What was it? ($g = 9.81\,\text{m/s}^2$.)
answer: D
unit: N
tolerance: 0.03
hints:
  - Nothing in the log says anything about the force. But you know the speed and the height at both ends of the coast.
  - How much of the energy it had at burnout never turned up as height? Then ask over what distance that was taken.
solution: |
  We have no record of the force, only the state of the rocket at the two ends of the coast, so do the energy accounts between them. The coast starts at burnout, so the mass that counts is ${{mb}}\,\text{kg}$, and the climb is ${{hp}} - {{hb}} = {{h}}\,\text{m}$.

  At burnout the rocket had $\tfrac12({{mb}})({{v0}})^2 = {{K}}\times10^3\,\text{J}$ of kinetic energy. At the top it's stopped, and gravity has been paid $({{mb}})(9.81)({{h}}) = {{U}}\times10^3\,\text{J}$. The rest, about ${{lost:3}}\,\text{kJ}$, went into the air. Drag did that work over a path of ${{h}}\,\text{m}$, so on average it was

  $$D = \frac{ {{lost:4}}\times10^3 }{ {{h}} } \approx {{D:3}}\,\text{N}$$

  Without the air it would have reached about ${{hv:3}}\,\text{m}$. The part of the energy that went into height comes back as speed on the way down, because gravity is conservative. The part the drag took is heat in the air, and that's gone.
```

```problem
id: springs-for-separation
level: 3
params:
  m1: {range: [2, 6], step: 0.5}
  m2: {range: [3, 10], step: 0.5}
  u: {range: [0.4, 1], step: 0.1}
  Es: {range: [60, 200], step: 10}
derived:
  m1k: m1 * 1000
  m2k: m2 * 1000
  mt: m1 + m2
  v1: u * m2 / mt
  v2: u * m1 / mt
  E1: 0.5 * m1k * v1^2
  E2: 0.5 * m2k * v2^2
  E: E1 + E2
  q: E / Es
  need: ceil(q)
  n: need + 1
  part: q - floor(q)
require: [part > 0.08, part < 0.92, need >= 2, need <= 14, m1 != m2]
prompt: |
  A spent stage of ${{m1}}\,\text{t}$ and the spacecraft it was carrying, ${{m2}}\,\text{t}$, are coasting together. When the clamp between them opens, a ring of compressed springs pushes them apart, and each spring gives up ${{Es}}\,\text{J}$ as it opens.

  They have to drift apart at ${{u}}\,\text{m/s}$ or more, or the stage could catch the spacecraft and bump it. And there's a rule: it must still work if any one of the springs sticks. How many springs do you fit?

  (Count all of the springs' energy as going into the motion.)
answer: n
abs: 0.4
hints:
  - Watch the pair from a frame that coasts along with them. They start at rest there, so what do their two momenta add up to afterward? [Momentum and impulse](lesson:momentum-impulse) has a stage separation worked out.
  - The springs have to supply the kinetic energy of both bodies.
  - You can't fit part of a spring. And then think about the rule.
solution: |
  The springs come rated in joules and the requirement is a speed, so the question is how much kinetic energy a separation at ${{u}}\,\text{m/s}$ takes. For that we need both speeds, not only their difference.

  Coast along with the pair, so that they start at rest. The springs push equally hard on both, so the momenta afterward are equal and opposite, $m_1 v_1 = m_2 v_2$, and the two speeds add up to ${{u}}\,\text{m/s}$. That shares the speed out in inverse proportion to the masses:

  $$v_1 = {{u}}\times\frac{ {{m2}} }{ {{mt}} } = {{v1}}\,\text{m/s}, \qquad v_2 = {{u}}\times\frac{ {{m1}} }{ {{mt}} } = {{v2}}\,\text{m/s}$$

  Now add up the kinetic energy of the two:

  $$E = \tfrac12({{m1k}})({{v1}})^2 + \tfrac12({{m2k}})({{v2}})^2 \approx {{E:3}}\,\text{J}$$

  At ${{Es}}\,\text{J}$ each that's ${{q:3}}$ springs, so ${{need}}$ have to work. One may stick, so fit ${{n}}$.
```

## Power, and the power of a rocket

[[power|Power]] is how fast work gets done. Take a body moving at velocity $\mathbf{v}$. In a short time $dt$ it moves $d\mathbf{r} = \mathbf{v}\,dt$, so a force acting on it does work $\mathbf{F}\cdot d\mathbf{r} = \mathbf{F}\cdot\mathbf{v}\,dt$ in that time. Divide by $dt$ to get the rate:

$$P = \frac{dW}{dt} = \mathbf{F}\cdot\mathbf{v}$$

That one expression covers an aircraft engine during a climb and a winch hauling up a load. A rocket is more involved, because it's doing two things at once. It delivers useful power $Fv$ to the vehicle, and at the same time it throws exhaust backward, and the exhaust carries kinetic energy away with it. The engine has to supply that energy too. How much is it?

Look at what leaves the engine in a short time $dt$, sitting on the vehicle and watching. From there the exhaust leaves at $v_e$, so in that time a column of gas of length $v_e\,dt$ comes out of the nozzle. If the engine burns $\dot m$ kilograms every second, that column has mass $dm = \dot m\,dt$. It carries momentum $dm\,v_e$, which is where the thrust comes from, and kinetic energy $\tfrac12\,dm\,v_e^2$, which the engine had to give it.

::figure[What an engine expels in a short time $dt$, seen from the vehicle: a column of gas of mass $\dot m\,dt$ moving at $v_e$. Its momentum gives the thrust, and its kinetic energy is the jet power times $dt$.]{src="figures/work-energy-exhaust-slug.svg" alt="A rocket engine nozzle pointing left, with a shaded column of exhaust gas just leaving it. The column has length v e times dt and mass m dot times dt, moves left at v e, and carries momentum m dot dt times v e and kinetic energy one half m dot dt times v e squared. The thrust F equals m dot times v e and points right, on the vehicle."}

Divide that energy by $dt$ and we have the power going into the exhaust, $\tfrac12\dot m v_e^2$. What you usually know about an engine, though, is its thrust and not its mass flow. From the [momentum lesson](lesson:momentum-impulse) (and again in the [thrust](lesson:thrust) lesson) the thrust is

$$F = \dot m\,v_e$$

:::think
So how much power does an engine of thrust $F$ put into its exhaust? Get rid of the mass flow, and write the power with the thrust and the exhaust speed only.

```formula
lhs: P_\text{jet}
answer: F * ve / 2
vars: [F, ve]
symbols: {ve: v_e}
catch:
  - answer: F * ve
    say: That would be right if each kilogram left with an energy of v² in it. How much does it leave with?
  - answer: F * ve^2 / 2
    say: Check the units. A newton times a meter per second is already a watt, so there's one speed too many.
```

---

The power is $\tfrac12\dot m v_e^2$, and one factor of $\dot m v_e$ in it is the thrust, so swap that for $F$:

$$P_\text{jet} = \tfrac12\,(\dot m\,v_e)\,v_e = \tfrac12\,F\,v_e$$
:::

:::key[Jet power]
$$P_\text{jet} = \tfrac12\,\dot m\,v_e^2 = \tfrac12\,F\,v_e$$
:::

Check the units: kilograms per second times meters squared per second squared is joules per second, a watt. The factor $\tfrac12$ is the one from $\tfrac12 mv^2$, and it's why the jet power comes out as half of thrust times exhaust speed.

Now read it at fixed thrust. The power you have to supply goes up in proportion to the exhaust speed. So an engine with a high [[specific-impulse|$I_{sp}$]], which means a fast exhaust, gives the same thrust only if you feed it a lot more power. Double the exhaust speed and the same thrust costs twice the power. That's the central trade-off of electric propulsion, where the power usually comes from solar panels and there's only so much of it to go around.

For a big chemical engine the numbers are enormous. A Raptor at sea level makes about $2{,}300\,\text{kN}$ of thrust at $I_{sp} \approx 327\,\text{s}$. Multiply the specific impulse by $g_0$ to get the exhaust speed, $v_e = 327\times9.807 \approx 3{,}200\,\text{m/s}$, and then

$$P_\text{jet} \approx \tfrac12 (2.3\times10^6)(3{,}200) \approx 3.7\times10^{9}\,\text{W} = 3.7\,\text{GW}$$

That's from an engine that would fit in the back of a truck. Thirty-three of them, as on the Super Heavy booster, make about $120\,\text{GW}$, more than a hundred large power stations put out, for a few minutes. (These figures are approximate, and Starship's are still changing.)

```problem
id: jet-power
level: 2
params:
  F: {range: [100, 2500], step: 100}
  isp: {range: [280, 450], step: 10}
derived:
  ve: isp * g0
  mdot: F * 1000 / ve
  P: 0.5 * F * 1000 * ve / 1e6
  Pw: 0.5 * F * 1000 * ve
prompt: |
  An engine produces ${{F}}\,\text{kN}$ of thrust at a specific impulse of ${{isp}}\,\text{s}$. What jet power does it deliver to its exhaust, in MW? (Use $v_e = I_{sp}\,g_0$.)
answer: P
unit: MW
hints:
  - Get the exhaust speed $v_e$ from $I_{sp}$ first.
  - Then use $P = \tfrac12 F v_e$.
solution: |
  First the exhaust speed, $v_e = I_{sp}\,g_0 = {{isp}}\times9.80665 = {{ve:5}}\,\text{m/s}$. Then the jet power is half the thrust times that speed, with the thrust in newtons:

  $$P = \tfrac12 F v_e = \tfrac12\,({{F}}\times10^3)({{ve:5}}) \approx {{Pw:e3}}\,\text{W} = {{P:4}}\,\text{MW}$$

  As a check, the mass flow is $\dot m = F/v_e = {{mdot:3}}\,\text{kg/s}$, and $\tfrac12 \dot m v_e^2$ gives the same power.
```

```problem
id: jet-power-symbolic
type: expression
level: 1
vars: {F: [1000, 3e6], ve: [2000, 4500]}
prompt: |
  An engine makes a thrust $F$ with an exhaust velocity $v_e$. Write the power it puts into its exhaust.
lhs: P_\text{jet}
symbols: {ve: v_e}
answer: F * ve / 2
catch:
  - {answer: F * ve, say: "There's a factor missing. Go back to the kinetic energy of one kilogram of exhaust."}
answerTex: \tfrac12 F v_e
solution: |
  The exhaust carries away kinetic energy $\tfrac12\dot m v_e^2$ every second, and the thrust is $F = \dot m\,v_e$. So $\dot m = F/v_e$, and putting that in gives $\tfrac12 (F/v_e)\,v_e^2 = \tfrac12 F v_e$.
```

```problem
id: up-the-ramp
level: 2
params:
  M: {range: [6000, 9000], step: 500}
  v1: {choice: [0.4, 0.45, 0.5]}
  P1: {range: [0.9, 1.4], step: 0.1}
  Pm: {range: [2.5, 3.5], step: 0.25}
  p: {choice: [3, 4, 5]}
  L: {range: [400, 600], step: 50}
derived:
  R: P1 / v1
  G: M * 9.81 * p / 100 / 1000
  T: R + G
  v: Pm / T
  t: L / v
  tm: t / 60
prompt: |
  A tracked transporter is carrying a rocket and its launch platform out to the pad, ${{M}}\,\text{t}$ altogether. On the level road its instruments showed ${{P1}}\,\text{MW}$ going into the tracks at a steady ${{v1}}\,\text{m/s}$. The most its motors can put into the tracks is ${{Pm}}\,\text{MW}$.

  The last ${{L}}\,\text{m}$ of the road is the ramp up to the pad, and it rises ${{p}}\,\text{m}$ for every $100\,\text{m}$ of road. The pad crew want to know how many minutes the ramp will take at full power. What do you tell them? (The ground resists the tracks as much on the ramp as it does on the level. $g = 9.81\,\text{m/s}^2$.)
answer: tm
unit: min
hints:
  - At full power, what decides how fast it can go?
  - The run on the level tells you how hard the ground resists, and you can't look that up anywhere else.
  - On the ramp a part of the weight acts back along the road. [Newton's laws](lesson:newtons-laws) has the same split for a rocket on a tilted path.
solution: |
  To get a time we need the speed on the ramp, and at a given power the speed is set by the force, since $P = Fv$. So the job is to find the force the tracks have to push with.

  The level run gives one part of it. At a steady speed the tracks were only pushing against the ground's resistance:

  $$R = \frac{P}{v} = \frac{ {{P1}} }{ {{v1}} } = {{R}}\,\text{MN}$$

  On the ramp the weight joins in. The road rises ${{p}}\,\text{m}$ in $100$, so $\sin\gamma = {{p}}/100$ and the part of the weight along the road is

  $$mg\sin\gamma = ({{M}}\times10^3)(9.81)\times\frac{ {{p}} }{100}\,\text{N} \approx {{G}}\,\text{MN}$$

  Together that's ${{T}}\,\text{MN}$, and at full power

  $$v = \frac{ {{Pm}} }{ {{T}} } \approx {{v:3}}\,\text{m/s}$$

  so ${{L}}\,\text{m}$ takes about ${{t:3}}\,\text{s}$, or ${{tm:3}}\,\text{min}$.
```

```problem
id: too-good-to-buy
level: 2
cases:
  - {k: 0.5, verdict: "So about half of the electricity ends up in the jet, which is ordinary for an electric thruster. This sheet can be true, and you can go on to the next question."}
  - {k: 0.6, verdict: "So about six tenths of the electricity ends up in the jet, which is what a good electric thruster does. This sheet can be true, and you can go on to the next question."}
  - {k: 1.2, verdict: "More power would come out than goes in, so this sheet can't be true. One of the three figures is wrong, or they weren't measured at the same setting, and I'd ask which."}
  - {k: 1.4, verdict: "Far more power would come out than goes in, so this sheet can't be true. One of the three figures is wrong, or they weren't measured at the same setting, and I'd ask which."}
params:
  Pe: {range: [1.5, 5], step: 0.5}
  isp: {range: [1500, 3000], step: 100}
  mt: {range: [6, 14], step: 1}
derived:
  ve: isp * g0
  F: round(2 * k * Pe * 1000 / ve * 1000)
  Pj: 0.5 * F * ve / 1e6
  left: Pe - Pj
prompt: |
  A supplier is offering an electric thruster, the kind that flings out a thin stream of xenon using power from the solar panels. The data sheet says:

  | | |
  |:--|:--:|
  | Thrust | ${{F}}\,\text{mN}$ |
  | Specific impulse | ${{isp}}\,\text{s}$ |
  | Electrical power drawn | ${{Pe}}\,\text{kW}$ |
  | Mass | ${{mt}}\,\text{kg}$ |

  Before anybody asks about the price, somebody should ask whether this can be true. Xenon doesn't burn, so the electricity is all the energy there is. How much of the electrical power would be left over to cover the thruster's losses? Make it negative if the sheet can't be true.
answer: left
unit: kW
abs: 0.05
hints:
  - What does a thruster have to give its exhaust, besides momentum?
  - The specific impulse gives you the exhaust speed, $v_e = I_{sp}\,g_0$.
solution: |
  The sheet can be checked against itself, because a thrust at a given exhaust speed can't be had for less than the power that goes into the jet. The exhaust speed is

  $$v_e = I_{sp}\,g_0 = {{isp}}\times9.80665 = {{ve:5}}\,\text{m/s}$$

  and the jet power is half the thrust times that, with the thrust in newtons:

  $$P_\text{jet} = \tfrac12\,({{F}}\times10^{-3})({{ve:5}}) \approx {{Pj:3}}\times10^3\,\text{W}$$

  Out of ${{Pe}}\,\text{kW}$ that leaves ${{left:.2f}}\,\text{kW}$. {{verdict}}
```

```problem
id: fast-exhaust-slow-trip
level: 3
params:
  m: {range: [600, 1400], step: 50}
  dv: {range: [800, 1800], step: 100}
  P: {range: [1.5, 4], step: 0.5}
  T: {range: [60, 160], step: 10}
  k: {choice: [0.7, 0.8, 0.85, 1.15, 1.25, 1.35]}
derived:
  Ts: T * 86400
  ve: 2 * P * 1000 * Ts / (m * dv)
  vek: ve / 1000
  mp: m * dv / ve
  tank: round(k * mp)
  left: tank - mp
  gap: abs(left)
  F: 2 * P * 1000 / ve
  frac: dv / ve
require: [ve > 15000, ve < 40000, frac < 0.09, gap > 3]
prompt: |
  A spacecraft with an electric thruster can't have everything. Its solar panels give the thruster only so much power, and the faster the exhaust, the more of that power each newton costs. We'll find what that does to a maneuver.

  The propellant is only a few percent of the spacecraft, so treat its mass as constant. There's no other force to worry about.
steps:
  - ask: |
      The spacecraft has a mass $m$ and has to change its speed by $\Delta v$. The thruster puts a power $P$ into its exhaust, which leaves at $v_e$. How long does the maneuver take?
    lhs: t
    answer: m * dv * ve / (2 * P)
    vars: [m, dv, ve, P]
    symbols: {dv: \Delta v, ve: v_e}
    catch:
      - {answer: m * dv * ve / P, say: "Close. Look again at how much power a newton of thrust costs."}
      - {answer: 2 * P / ve, say: "That's the thrust. How long does it have to push?"}
      - {answer: m * dv / (2 * P * ve), say: "Check the units, and check the sense of it: does a faster exhaust make this quicker or slower?"}
    hints:
      - What thrust can the thruster make with that much power?
      - A steady force $F$ acting for a time $t$ changes the momentum by $Ft$.
    solution: |
      The power fixes the thrust. Turn $P = \tfrac12 F v_e$ around and it's $F = 2P/v_e$. And the thrust has to supply the momentum, $F t = m\,\Delta v$. So

      $$t = \frac{m\,\Delta v}{F} = \frac{m\,\Delta v\,v_e}{2P}$$

      At a fixed power, twice the exhaust speed takes twice as long.
  - ask: |
      Now a real one. The spacecraft is ${{m}}\,\text{kg}$, the thruster puts ${{P}}\,\text{kW}$ into its exhaust, and the maneuver is ${{dv}}\,\text{m/s}$. It has to be finished in ${{T}}$ days. What's the fastest exhaust you can use?
    answer: vek
    unit: km/s
    hints:
      - The formula has everything in it. Solve it for $v_e$, with the time in seconds.
    solution: |
      Solve for the exhaust speed, with ${{T}}$ days as ${{T}}\times86{,}400 = {{Ts}}\,\text{s}$:

      $$v_e = \frac{2P\,t}{m\,\Delta v} = \frac{2({{P}}\times10^3)({{Ts}})}{({{m}})({{dv}})} \approx {{ve:3}}\,\text{m/s}$$

      which is ${{vek:3}}\,\text{km/s}$. Any faster and the thrust is too small to finish in time.
  - ask: |
      The xenon tank holds ${{tank}}\,\text{kg}$. Is there any exhaust speed at all that does this maneuver in the time, on what's in the tank? Answer with the most xenon you could have left over at the end, and make it negative if there's no way.
    answer: left
    unit: kg
    abs: 1
    hints:
      - The exhaust has to carry off $m\,\Delta v$ of momentum. How many kilograms does that take, and does a faster exhaust need more of them or fewer?
    solution: |
      The exhaust carries off the momentum the spacecraft gains, $m_p v_e = m\,\Delta v$. So the faster the exhaust, the less xenon it takes, and the least we can use goes with the fastest exhaust the deadline allows:

      $$m_p = \frac{m\,\Delta v}{v_e} = \frac{({{m}})({{dv}})}{ {{ve:5}} } \approx {{mp:3}}\,\text{kg}$$

      From ${{tank}}\,\text{kg}$ that leaves ${{left:.1f}}\,\text{kg}$. If it's negative, no choice of exhaust speed will rescue the plan. A slower exhaust uses even more xenon and a faster one misses the deadline, so you need more power, more time or a bigger tank.
```

## Matching the vehicle to its exhaust

The jet power is what the engine spends. Only part of it reaches the vehicle, and the share depends on how fast the vehicle is already going.

Start with a rocket that has barely begun to move. It receives power $Fv$, while the engine is pouring $\tfrac12 F v_e$ into the exhaust. The ratio of the two is $2v/v_e$, so while $v$ is much smaller than $v_e$, nearly all the power goes into the exhaust and the vehicle gets almost none.

:::think
As the rocket speeds up, does it get better or worse at this? Is there a vehicle speed at which a rocket wastes *none* of the energy it puts into its exhaust?

---

To answer it we have to look at the exhaust from the ground, not from the vehicle, because that's where the waste is: energy left behind in gas that keeps moving after the rocket has gone. The vehicle moves forward at $v$, and the gas leaves backward at $v_e$ relative to it, so seen from the ground the exhaust moves backward at $v_e - v$. The kinetic energy it carries off each second is $\tfrac12\dot m (v_e - v)^2$.

That vanishes at $v = v_e$. A rocket moving exactly as fast as its own exhaust leaves the gas sitting still behind it, carrying no energy away at all.
:::

Let's turn that into a number. Call the useful power $Fv$, and the wasted power the kinetic energy left in the exhaust each second, $\tfrac12\dot m(v_e - v)^2$. A natural measure of how well the engine is doing, the *propulsive efficiency*, is the useful share of the two together:

$$\eta = \frac{Fv}{Fv + \tfrac12\dot m(v_e - v)^2}$$

There are four letters in that, and most of them don't matter.

:::think
Put in $F = \dot m v_e$, and write $x = v/v_e$ for the ratio of the two speeds. Then tidy up until $x$ is the only letter left.

```formula
lhs: \eta
answer: 2 * x / (1 + x^2)
vars: [x]
catch:
  - answer: 2 * x
    say: That's how the curve starts, while the rocket is slow. Keep the whole of the bottom line.
  - answer: x / (x + (1 - x)^2)
    say: Nearly. The kinetic energy of the exhaust has a ½ in front of it.
  - answer: x / (x + (1 + x)^2 / 2)
    say: Look at the speed of the exhaust over the ground again. The rocket's own speed comes off it.
```

---

With $F = \dot m v_e$ the top becomes $\dot m v_e v$. Every term now has a $\dot m$ and two powers of speed, so divide top and bottom by $\dot m v_e^2$ and write $x = v/v_e$ for the speed ratio. The top becomes $x$ and the bottom becomes $x + \tfrac12(1 - x)^2$. Then multiply top and bottom by 2 and multiply out the square, $2x + 1 - 2x + x^2$, where the $2x$ terms cancel:

$$\eta = \frac{x}{x + \tfrac12(1 - x)^2} = \frac{2x}{1 + x^2}$$
:::

So everything about the engine has dropped out except the ratio of the two speeds,

$$\eta = \frac{2x}{1 + x^2}, \qquad x = \frac{v}{v_e}$$

Try it at the cases we know. At $x = 1$ it's $2/2 = 1$, no waste, as we found a moment ago. At small $x$ it's about $2x$, the $2v/v_e$ we started from. And it falls away on both sides of 1, which the figure explains. A rocket much slower than its exhaust throws the gas backward fast, and the gas carries off most of the energy. A rocket moving at exactly $v_e$ leaves its exhaust at rest. A rocket faster than its exhaust drags the gas forward along with it, and that gas carries energy away again.

::figure[The exhaust seen from the ground, for a rocket moving at a quarter of its exhaust speed, at its exhaust speed, and at one and a half times it. Only in the middle case is the exhaust left at rest, carrying no kinetic energy away.]{src="figures/work-energy-exhaust-frames.svg" alt="Three rows. In each a rocket moves right at speed v and leaves exhaust behind it. Top, v is a quarter of v e: the exhaust moves left at three quarters of v e. Middle, v equals v e: the exhaust is at rest. Bottom, v is one and a half v e: the exhaust moves right, following the rocket, at half of v e."}

Something here should bother you.

:::think
At $v = v_e$ the vehicle gets $Fv = \dot m v_e^2$ every second, which is *twice* the jet power $\tfrac12\dot m v_e^2$. The engine is burning no more than it did on the pad. Where does the other half come from?

---

Multiply out the bottom of $\eta$, which is all the power there is to share, and you can see:

$$\dot m v_e v + \tfrac12\dot m(v_e - v)^2 = \tfrac12\dot m v_e^2 + \tfrac12\dot m v^2$$

The first term is the jet power, from the chemistry. The second is the kinetic energy of the propellant that's being burned, which it already had because it was riding along at $v$. A fast rocket gets to spend the energy that was put into its propellant earlier, when that propellant was being carried up to speed.
:::

So a rocket is most efficient when it moves as fast as its own exhaust. That's part of the reason why, for a given $\Delta v$, the best exhaust speed isn't simply the highest one available when the energy has to be paid for, as it is in electric propulsion (see [in-space propulsion](lesson:electric-propulsion)).

```problem
id: propulsive-efficiency
level: 3
params:
  x: {choice: [0.1, 0.25, 0.5, 0.75, 1.0, 1.5, 2.0]}
derived:
  eta: 100 * 2 * x / (1 + x ^ 2)
prompt: |
  A rocket in space moves at $v = {{x}}\,v_e$ relative to a fixed inertial frame, where $v_e$ is its exhaust speed relative to the vehicle. Using $\eta = Fv\big/\big(Fv + \tfrac12\dot m(v_e - v)^2\big)$, what is the propulsive efficiency, in percent?
answer: eta
unit: "%"
hints:
  - Put $F = \dot m v_e$ and divide top and bottom by $\dot m v_e^2$. Everything then becomes a function of $x = v/v_e$.
solution: |
  Put in $F = \dot m v_e$, divide top and bottom by $\dot m v_e^2$, and write $x = v/v_e$. Multiplying top and bottom by 2 then tidies it up:

  $$\eta = \frac{x}{x + \tfrac12(1-x)^2} = \frac{2x}{1 + x^2}$$

  For $x = {{x}}$ this gives $\eta = {{eta:4}}\,\%$. The efficiency is 100% only at $x = 1$ and falls off on either side, so an engine whose $v_e$ is far below or far above the vehicle's speed wastes a lot of its energy.
```

```problem
id: energy-from-nowhere
type: self
level: 3
prompt: |
  A satellite in low orbit is moving at $7{,}670\,\text{m/s}$. It burns $4.0\,\text{kg}$ of propellant in a thruster with an exhaust speed of $2{,}500\,\text{m/s}$, and tracking shows it $10\,\text{m/s}$ faster afterward, with $1{,}000\,\text{kg}$ left.

  A colleague has checked the energy. The satellite's kinetic energy went up by about $77\,\text{MJ}$. The thruster put $\tfrac12(4.0)(2{,}500)^2 = 12.5\,\text{MJ}$ into its exhaust. "The satellite got six times what the thruster had to give," they write. "Tracking must be wrong."

  Write the reply. Say whether you believe the $10\,\text{m/s}$, and account for the missing $64\,\text{MJ}$ with a calculation.
rubric:
  - The 10 m/s is right, and momentum shows it, since 4.0 kg at 2,500 m/s is 10,000 kg·m/s, shared over 1,000 kg
  - The propellant was already moving at 7,670 m/s, so it had about 118 MJ of kinetic energy before it was burned
  - The exhaust is left moving forward at 5,170 m/s with about 53 MJ, so it gave up about 64 MJ, and that plus 12.5 MJ is the 77 MJ
  - The colleague left the propellant's own kinetic energy out of a balance done in the Earth's frame
solution: |
  I believe the tracking. Check it with momentum, which doesn't need any energy: the exhaust carried off $4.0\times2{,}500 = 10{,}000\,\text{kg·m/s}$, and spread over $1{,}000\,\text{kg}$ that's $10\,\text{m/s}$.

  What's missing from the energy sum is the propellant. It was going around the Earth at $7{,}670\,\text{m/s}$ along with everything else, so before the burn it had

  $$\tfrac12(4.0)(7{,}670)^2 \approx 117.7\,\text{MJ}$$

  Afterward it's still moving forward over the ground, only more slowly, at $7{,}670 - 2{,}500 = 5{,}170\,\text{m/s}$, and it has $\tfrac12(4.0)(5{,}170)^2 \approx 53.5\,\text{MJ}$. So it gave up about $64.2\,\text{MJ}$. Add the $12.5$ from the thruster and you have $76.7\,\text{MJ}$, which is what the satellite gained.

  That energy was put into the propellant during the launch, by the rocket that carried it up to speed. If you do the sum in the frame that was moving with the satellite before the burn, the propellant starts at rest, and the thruster's $12.5\,\text{MJ}$ accounts for everything. Either frame will do, as long as you stay in it.
```

## Energy per kilogram: why the mass ratio is large

Now we can go back to the puzzle we started with. Orbit takes $33\,\text{MJ}$ per kilogram of payload. The propellants offer about $10\,\text{MJ}$ per kilogram of mixture for kerosene or methane with oxygen, and about $13\,\text{MJ/kg}$ for hydrogen with oxygen, counting the oxygen in the mass.

The energy budget doesn't decide how much propellant we need. Momentum does, through the [[rocket-equation|rocket equation]], which the [rocket equation](lesson:rocket-equation) lesson derives:

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Turn it around for the mass ratio, $m_0/m_f = e^{\Delta v/v_e}$. With about $9.4\,\text{km/s}$ for orbit and an exhaust speed of $3.4\,\text{km/s}$, that's $e^{9.4/3.4} \approx 16$. The vehicle starts sixteen times as heavy as it ends, so about 15 kg of propellant is burned for each kilogram that arrives in orbit. At $10\,\text{MJ}$ a kilogram, that's about $150\,\text{MJ}$ of chemical energy spent to give the payload $33\,\text{MJ}$, an efficiency of roughly 20%, and that's before we've counted the structure of the stages.

Where does the rest go? Some of it is kinetic energy in the exhaust, the waste we just computed, which is large while the rocket is slow. Some is heat in the exhaust plume. And a lot of it goes into speeding up propellant that's still on board. That's the second wrench from the [momentum lesson](lesson:momentum-impulse) seen from the energy side: propellant burned early has to accelerate all the propellant that will be burned later, and when that later propellant is finally burned, only part of the energy it was given comes back to the vehicle.

:::rule[What the energy view can tell us]
An energy balance tells us what is possible, a minimum cost. Conservation of momentum, through the [[rocket-equation|rocket equation]] $\Delta v = v_e\ln(m_0/m_f)$, tells us what a rocket *actually* pays. Use energy for losses, heating, power and efficiency, and the rocket equation for propellant.
:::

:::warning[Energy depends on the frame]
Kinetic energy isn't the same in every frame. A satellite in orbit has $29\,\text{MJ/kg}$ in a frame centered on the Earth, and a quite different amount in a frame fixed to the Sun. A balance of work and energy has to be done in *one* inertial frame from start to finish. The apparent energy paradoxes of rocketry come from mixing frames.
:::

:::recap
- The net work on a body equals the change in its kinetic energy, $W = \Delta(\tfrac12 m v^2)$. This is Newton's second law integrated over distance.
- Conservative forces have a potential energy. Drag and friction are dissipative and turn mechanical energy into heat.
- Power is $\mathbf{F}\cdot\mathbf{v}$. A rocket's jet power is $\tfrac12 F v_e$, which amounts to gigawatts for a large engine.
- Orbit costs about $33\,\text{MJ/kg}$, of which about 30 is kinetic energy, while propellant offers about 10. The exhaust and heat carry away most of the energy released.
- Energy accounting must be done in a single inertial frame.
:::

```problem
id: ledger-explain
type: self
level: 2
prompt: |
  Reaching orbit takes about 33 MJ per kilogram of payload, and a kilogram of kerosene and oxygen releases about 10 MJ. In three or four sentences, explain why this doesn't mean that a rocket needs only about three kilograms of propellant per kilogram of payload.
rubric:
  - Most propellant is needed to accelerate other propellant that is still on board (the rocket equation, exponential in $\Delta v/v_e$)
  - Much of the chemical energy ends up as kinetic energy and heat in the exhaust, not in the vehicle
  - The 33 MJ is a minimum for the payload alone; gravity and drag losses, and the stage structure, add to it
solution: |
  The 33 MJ/kg is only the energy that ends up in the payload. The propellant also has to accelerate other propellant that's still on board, so the mass ratio is set by the rocket equation, $e^{\Delta v/v_e}\approx 16$ for orbit, and about 15 kg of propellant is burned for each kilogram that reaches orbit. On the way, most of the energy released leaves as kinetic energy and heat in the exhaust, and some goes into gravity and drag losses. So comparing energies gives a lower bound on the propellant, not a prediction of it.
```
