---
id: work-energy
title: Work, Energy and Power
summary: Energy accounting for flight, covering kinetic and potential energy, power, and what an energy balance can and can't tell us about a rocket.
minutes: 33
prereqs:
  - newtons-laws
objectives:
  - Use the work-energy theorem and energy conservation
  - Compute kinetic and gravitational potential energy near Earth's surface
  - Relate force, velocity and power
  - Distinguish conservative from dissipative forces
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

## Potential energy, conservative forces and the energy ledger

Some forces have a special property: the work they do between two points doesn't depend on the path you take between them. Gravity is like this. Lift a box onto a shelf straight up or by a long zigzag, and gravity does the same work on it either way. A force like that is called [[conservative-force|conservative]], and for such a force we can define a potential energy $U(\mathbf{r})$ with $\mathbf{F} = -\nabla U$. Then the work done between two points is just a difference of $U$ at the two ends, and the path stops mattering.

Near the ground gravity is uniform and $U = mgh$. A rocket goes far enough that the force weakens on the way, and then the potential energy becomes $-GMm/r$, which is the subject of [gravitation](lesson:gravitation), but nothing in what follows depends on which form we use.

Now here's what makes potential energy worth having. If only conservative forces act, the sum of kinetic and potential energy stays constant, and the reason takes two lines. By the definition of $U$, the work a conservative force does going from one point to another is the drop in potential energy, $W = -\Delta U$. By the work–energy theorem, that same work is the change in kinetic energy, $W = \Delta K$. Set the two equal and you get $\Delta K = -\Delta U$, or $\Delta K + \Delta U = 0$. Whatever the body gains in one account, it loses from the other.

:::key[Energy conservation]
$$\tfrac12 m v^2 + U = \text{constant}$$

If non-conservative forces such as drag and friction act, the sum decreases by exactly the work they do, and that energy appears as heat. Total energy, including heat, is [[energy-conservation|conserved]]; mechanical energy is not.
:::

Drag and friction are called *dissipative*. The work they do depends on the path, and you can't get it back: there's no potential energy to store it in, so it ends up as heat. That's why coming back from orbit is mostly a problem of getting rid of heat, as the next example shows.

:::example[Energy of a returning capsule]
A $5{,}000\,\text{kg}$ capsule enters the atmosphere at $7.5\,\text{km/s}$ and is eventually slowed to a descent under parachutes at about $100\,\text{m/s}$. How much energy does the atmosphere take from it, and how does that compare with TNT ($4.184\,\text{GJ}$ per metric ton)?

---

There's potential energy as well as kinetic here, so first let's see whether it matters. The capsule begins reentry at about $120\,\text{km}$, where its potential energy relative to the ground is $mgh \approx 6\,\text{GJ}$. That's only a few percent of the kinetic energy, as we're about to see, so I'll drop it.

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

## Power, and the power of a rocket

[[power|Power]] is how fast work gets done. Take a body moving at velocity $\mathbf{v}$. In a short time $dt$ it moves $d\mathbf{r} = \mathbf{v}\,dt$, so a force acting on it does work $\mathbf{F}\cdot d\mathbf{r} = \mathbf{F}\cdot\mathbf{v}\,dt$ in that time. Divide by $dt$ to get the rate:

$$P = \frac{dW}{dt} = \mathbf{F}\cdot\mathbf{v}$$

That one expression covers an aircraft engine during a climb and a winch hauling up a load. A rocket is more involved, because it's doing two things at once. It delivers useful power $Fv$ to the vehicle, and at the same time it throws exhaust backward, and the exhaust carries kinetic energy away with it. The engine has to supply that energy too. How much is it?

Look at what leaves the engine in a short time $dt$, sitting on the vehicle and watching. From there the exhaust leaves at $v_e$, so in that time a column of gas of length $v_e\,dt$ comes out of the nozzle. If the engine burns $\dot m$ kilograms every second, that column has mass $dm = \dot m\,dt$. It carries momentum $dm\,v_e$, which is where the thrust comes from, and kinetic energy $\tfrac12\,dm\,v_e^2$, which the engine had to give it.

::figure[What an engine expels in a short time $dt$, seen from the vehicle: a column of gas of mass $\dot m\,dt$ moving at $v_e$. Its momentum gives the thrust, and its kinetic energy is the jet power times $dt$.]{src="figures/work-energy-exhaust-slug.svg" alt="A rocket engine nozzle pointing left, with a shaded column of exhaust gas just leaving it. The column has length v e times dt and mass m dot times dt, moves left at v e, and carries momentum m dot dt times v e and kinetic energy one half m dot dt times v e squared. The thrust F equals m dot times v e and points right, on the vehicle."}

Divide that energy by $dt$ and we have the power going into the exhaust, $\tfrac12\dot m v_e^2$. It's often handier written with the thrust instead of the mass flow. From the [momentum lesson](lesson:momentum-impulse) (and again in the [thrust](lesson:thrust) lesson) the thrust is

$$F = \dot m\,v_e$$

so one factor of $\dot m v_e$ in the power can be swapped for $F$:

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
  Write the jet power in terms of the thrust `F` and the exhaust velocity `ve`.
answer: F * ve / 2
answerTex: \tfrac12 F v_e
solution: |
  The exhaust carries away kinetic energy $\tfrac12\dot m v_e^2$ every second, and the thrust is $F = \dot m\,v_e$. So $\dot m = F/v_e$, and putting that in gives $\tfrac12 (F/v_e)\,v_e^2 = \tfrac12 F v_e$.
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

Put in $F = \dot m v_e$, so the top becomes $\dot m v_e v$. Every term now has a $\dot m$ and two powers of speed, so divide top and bottom by $\dot m v_e^2$ and write $x = v/v_e$ for the speed ratio. The top becomes $x$ and the bottom becomes $x + \tfrac12(1 - x)^2$. Then multiply top and bottom by 2 and multiply out the square, $2x + 1 - 2x + x^2$, where the $2x$ terms cancel:

$$\eta = \frac{x}{x + \tfrac12(1 - x)^2} = \frac{2x}{1 + x^2}$$

Everything about the engine has dropped out except the ratio of the two speeds. Try it at the cases we know. At $x = 1$ it's $2/2 = 1$, no waste, as we found a moment ago. At small $x$ it's about $2x$, the $2v/v_e$ we started from. And it falls away on both sides of 1, which the figure explains. A rocket much slower than its exhaust throws the gas backward fast, and the gas carries off most of the energy. A rocket moving at exactly $v_e$ leaves its exhaust at rest. A rocket faster than its exhaust drags the gas forward along with it, and that gas carries energy away again.

::figure[The exhaust seen from the ground, for a rocket moving at a quarter of its exhaust speed, at its exhaust speed, and at one and a half times it. Only in the middle case is the exhaust left at rest, carrying no kinetic energy away.]{src="figures/work-energy-exhaust-frames.svg" alt="Three rows. In each a rocket moves right at speed v and leaves exhaust behind it. Top, v is a quarter of v e: the exhaust moves left at three quarters of v e. Middle, v equals v e: the exhaust is at rest. Bottom, v is one and a half v e: the exhaust moves right, following the rocket, at half of v e."}

Something here should bother you. At $v = v_e$ the vehicle gets $Fv = \dot m v_e^2$, which is *twice* the jet power $\tfrac12\dot m v_e^2$. Where does the other half come from? Multiply out the bottom of $\eta$ and you can see: $\dot m v_e v + \tfrac12\dot m(v_e - v)^2 = \tfrac12\dot m v_e^2 + \tfrac12\dot m v^2$. The first term is the jet power, from the chemistry. The second is the kinetic energy of the propellant that's being burned, which it already had because it was riding along at $v$. A fast rocket gets to spend the energy that was put into its propellant earlier, when that propellant was being carried up to speed.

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
