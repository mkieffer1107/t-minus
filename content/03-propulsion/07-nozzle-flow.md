---
id: nozzle-flow
title: The de Laval Nozzle
summary: Why a rocket nozzle narrows and then widens, and how its narrowest point decides how much propellant the whole engine burns.
minutes: 90
prereqs:
  - compressible-flow
  - first-order-odes
  - thrust
exercises:
  - compressible-flow
  - first-order-odes
  - thermo-gases
  - thrust
objectives:
  - Derive the area–velocity relation and say what it means on each side of Mach 1
  - Explain choking and compute the choked mass flow from chamber conditions
  - Explain why the throat sets the mass flow of the whole engine
  - Use the area–Mach relation to find the exit Mach number
practice:
  - finish-the-exit-mach
  - carbon-on-the-wall
  - leaking-bottle
  - sagging-chamber
  - stuck-regulator
  - chamber-pressure-and-exit
  - flow-with-altitude
terms:
  - de-laval-nozzle
  - choked-flow
  - nozzle-throat
  - area-mach-relation
  - area-ratio
  - critical-pressure-ratio
notes: "dA/A = (M^2 - 1) dv/v: the sign flip at Mach 1 is the whole story. Widget nozzle-profile (new): contour
  shaded by Mach, with Mach, p, T, ρ along the axis; ε slider and γ choice. Merlin-like chamber from
  compressible-flow (97 bar, 3,500 K, 22 g/mol, γ = 1.2) gives a 0.055 m² throat for 300 kg/s; ε = 16 gives
  M_e = 3.6, matching the previous lesson's example. Exit area deliberately not compared with the thrust
  lesson's 0.68 m² (the public figures do not close exactly)."
---

Every rocket engine ends in the same shape. From the F-1 of the Saturn V to the RL10 of a Centaur upper stage, there's a chamber that narrows to a waist and then widens into a bell. A garden hose would lead you to expect only half of that. Narrow the end of a hose and the water speeds up, and widen it and the water slows down. A rocket nozzle narrows the gas *and then widens it*, and the gas keeps speeding up the whole way through.

The shape was invented in the 1880s by the Swedish engineer Gustaf de Laval, who wanted it to drive steam turbines. Around 1915 Robert Goddard fitted one to a rocket, and the fraction of the propellant's energy that ended up in the exhaust rose from a few percent to roughly sixty. Every liquid rocket engine since has used it.

We already have what we need to explain it. In [the previous lesson](lesson:compressible-flow) we found that above Mach 1 the density of a gas falls faster than its speed rises. That one fact gives us the shape of the nozzle. A little further on it gives us the equation I'd call the most useful in engine design, the [[choked-flow|choked mass flow]], which says how fast an engine goes through its propellant.

## Converging, then diverging

Start with the one thing we can be sure of in a steady flow. Gas isn't piling up anywhere in the duct, so the same mass has to pass every cross-section each second. Where the duct has area $A$ and the gas has density $\rho$ and speed $v$, the mass going by is $\rho v A$ kilograms per second, and that number is the same all the way along:

$$\dot m = \rho\,v\,A = \text{constant}$$

This is the [[continuity-equation]] of [the fluids lesson](lesson:fluids), now with a density that's allowed to change. For water $\rho$ is fixed, so $vA$ is constant, and that's the hose: less area, more speed. A gas has three things to trade against one another, and before we can say what the area has to do we need to know what the density does when the speed changes. The previous lesson told us. In an isentropic flow,

$$\frac{d\rho}{\rho} = -M^2\,\frac{dv}{v}$$

so a 1% gain in speed costs $M^2$ percent of the density, which is next to nothing at Mach 0.1 and 4% at Mach 2.

:::think
Take the logarithm of $\rho v A = \text{const}$ and differentiate it to get a relation between $d\rho/\rho$, $dv/v$ and $dA/A$. Then use $d\rho/\rho = -M^2\,dv/v$ to get rid of the density. How does the area have to change for the gas to speed up $(dv > 0)$?

```formula
lhs: \frac{dA}{A}
answer: (M^2 - 1) * x
vars: [M, x]
symbols: {x: '\frac{dv}{v}'}
catch:
  - answer: (1 - M^2) * x
    say: Try it on the hose, where M is nearly zero. Does a faster stream need more area or less?
  - answer: -x
    say: That's water, whose density never changes. Put the density term in.
  - answer: -(1 + M^2) * x
    say: Check the sign on the density. It goes down as the speed goes up.
```

---

The logarithm turns the product into a sum, $\ln\rho + \ln v + \ln A = \text{const}$, and the derivative of $\ln x$ is $dx/x$, so

$$\frac{d\rho}{\rho} + \frac{dv}{v} + \frac{dA}{A} = 0$$

Now put in $d\rho/\rho = -M^2\,dv/v$ and move everything but the area to the other side. We get $dA/A = M^2\,dv/v - dv/v$, which is

$$\frac{dA}{A} = (M^2 - 1)\,\frac{dv}{v}$$

For $dv > 0$, the area has to shrink below Mach 1, where the bracket is negative, and grow above it.
:::

There's a second way to see this, and it's the one I'd keep in my head. Since $\rho v A$ is fixed, the area has to vary inversely with the mass flux $\rho v$, the kilograms crossing each square meter per second: $dA/A = -d(\rho v)/(\rho v)$. And we worked out last time how the flux responds when the gas speeds up:

$$\frac{d(\rho v)}{\rho v} = \frac{d\rho}{\rho} + \frac{dv}{v} = (1 - M^2)\,\frac{dv}{v}$$

Put a minus sign in front and the area has to change by $(M^2 - 1)\,dv/v$, the same result. Where the gas is subsonic, speeding it up raises the mass flux, and the duct must narrow. Where it's supersonic the density loses more than the speed gains, so speeding the gas up *lowers* the mass flux, and each kilogram needs more room as it accelerates.

::figure[Parcels of equal mass speeding up in two ducts. Below Mach 1 the density hardly changes, so a faster parcel is longer and needs less cross-section. Above Mach 1 the density falls faster than the speed rises, so each parcel needs more room in every direction.]{src="figures/nozzle-flow-area-velocity.svg" alt="Two ducts, each with three parcels of gas of equal mass moving left to right and speeding up. In the subsonic duct the walls converge: the gas barely changes density, so each parcel becomes longer and narrower. In the supersonic duct the walls diverge: the density falls faster than the speed rises, so each parcel needs more room in both length and cross-section."}

:::key[The area–velocity relation]
$$\frac{dA}{A} = (M^2 - 1)\,\frac{dv}{v}$$

Below Mach 1 the bracket is negative, and to speed up the gas the area must **shrink**. Above Mach 1 it is positive, and to speed up the gas the area must **grow**. At exactly Mach 1, $dA = 0$.
:::

That last case is what gives the nozzle its waist. At Mach 1 the area isn't changing, and since the duct was narrowing on the way in and has to widen on the way out, that place is the narrowest point. It's called the [[nozzle-throat]], and it's the only place where a flow can pass smoothly through Mach 1.

So a [[de-laval-nozzle]] has three parts. The converging section speeds up the slow chamber gas, the way a hose would. The gas reaches Mach 1 at the throat. Then the diverging section goes on accelerating it, supersonically, for as long as the area keeps growing. The drawing below shows the three parts, with the state of the gas in each for the kerosene engine we've been using in these lessons.

::figure[A nozzle cut lengthwise, with the gas state for the illustrative kerosene chamber. Below it, the speed at which a pressure signal sent upstream actually travels: it slows as the gas speeds up, stalls at the throat, and is carried downstream beyond it.]{src="figures/nozzle-flow-section.svg" alt="A rocket nozzle cut in half lengthwise, with the state of the gas at three places for the kerosene engine of the lessons: in the chamber, 97 bar and 3,500 K, nearly at rest; at the throat, Mach 1, 55 bar, 3,180 K and 1,200 m/s; at the exit, Mach 3.6, 0.66 bar, 1,520 K and 2,990 m/s. Below, arrows show how fast a pressure signal sent upstream actually moves: upstream in the chamber, more slowly in the converging section, not at all at the throat, and swept downstream beyond it."}

Two things follow that people often don't expect.

The first is that a nozzle that **only converges** can never produce supersonic flow. Raise the chamber pressure as high as you like, and the most you'll get is Mach 1 at the exit.

The second is that the diverging section doesn't promise supersonic flow either. If the gas does *not* reach Mach 1 at the throat, it arrives in the widening part still subsonic, and a widening duct slows a subsonic gas down again. A device working that way is a venturi, and a rocket nozzle turns into one when the pressure downstream of it isn't low enough.

```problem
id: area-velocity
type: expression
level: 1
vars: {M: [0.1, 5], x: [0.001, 0.05]}
symbols: {x: '\frac{dv}{v}'}
lhs: \frac{dA}{A}
prompt: |
  In steady isentropic flow through a duct, the gas is at Mach number $M$ and its speed is to change by the fraction $dv/v$. Write the fractional change in area $dA/A$ that this takes.
catch:
  - {answer: (1 - M^2) * x, say: "That's how the mass flux changes. The area has to do the opposite."}
answer: (M^2 - 1) * x
answerTex: (M^2 - 1)\,\frac{dv}{v}
solution: |
  Continuity says the three fractional changes cancel, $d\rho/\rho + dv/v + dA/A = 0$, and in isentropic flow the density follows the speed as $d\rho/\rho = -M^2\,dv/v$. Put the second into the first and solve for the area:

  $$\frac{dA}{A} = (M^2 - 1)\,\frac{dv}{v}$$

  This is negative below Mach 1, where the duct has to converge to speed the gas up, and positive above it, where the duct has to diverge.
```

```problem
id: carbon-on-the-wall
level: 2
cases:
  - {M: 0.3, where: "a little way ahead of the throat", verdict: "Faster, as you'd expect from a hose. The gas there is subsonic, and we've squeezed it."}
  - {M: 0.5, where: "a little way ahead of the throat", verdict: "Faster, as you'd expect from a hose. The gas there is subsonic, and we've squeezed it."}
  - {M: 2, where: "in the bell", verdict: "Slower, though we've made the passage narrower. The gas there is supersonic, and a supersonic gas needs room to speed up."}
  - {M: 2.5, where: "in the bell", verdict: "Slower, though we've made the passage narrower. The gas there is supersonic, and a supersonic gas needs room to speed up."}
params:
  D: {range: [300, 600], step: 25}
  t: {range: [0.6, 1.6], step: 0.2}
derived:
  dA: -4 * t / D
  dApc: 100 * dA
  b: M^2 - 1
  x: dApc / b
prompt: |
  Kerosene leaves carbon on the walls of an engine. After a test you find an even coat ${{t}}\,\text{mm}$ thick {{where}}, at a place where the clean passage is ${{D}}\,\text{mm}$ across and the gas goes by at Mach ${{M}}$. The throat has stayed clean, so the engine passes the same flow as before.

  By what percentage has the coat changed the speed of the gas at that place? Make it negative if the gas has slowed down.
answer: x
unit: "%"
tolerance: 0.05
hints:
  - What fraction of the area has the coat taken away? It goes all the way around, so the diameter shrinks by twice its thickness.
  - Which way a duct pushes the speed depends on which side of Mach 1 you're on.
solution: |
  What we know is a change in area, and what we want is a change in speed, and the area–velocity relation connects the two. The diameter has shrunk by $2 \times {{t}}\,\text{mm}$, and the area goes as its square, so the fraction lost is twice as big again:

  $$\frac{dA}{A} \approx -\frac{4 \times {{t}} }{ {{D}} } = {{dA:3}}$$

  which is ${{dApc:3}}\,\%$. Turn $dA/A = (M^2-1)\,dv/v$ around:

  $$\frac{dv}{v} = \frac{ {{dApc:3}}\,\% }{ {{M}}^2 - 1} \approx {{x:3}}\,\%$$

  {{verdict}}
```

## Choked flow

Here's an experiment to run in your head. Fill the chamber with gas at pressure $p_0$, and set the pressure outside the nozzle, the back pressure, to the same $p_0$. Nothing flows. Now lower the back pressure and gas starts to move, and the lower you take it the more gas moves, as you'd expect. Then, at one particular back pressure, lowering it further makes **no difference** to the mass flow. You could pump the outside down to a vacuum and the chamber would go on delivering the same kilograms per second.

What has happened is that the throat has reached Mach 1. The flow is then said to be [[choked-flow|choked]].

The reason is the one we put off in [the thrust lesson](lesson:thrust), where we took it on trust that a supersonic flow can't respond to what's downstream of it. The chamber only finds out what's going on downstream through pressure signals, and those travel at the speed of sound *relative to the gas*. At the throat the gas is itself moving downstream at the speed of sound. A signal trying to work its way upstream through the throat makes no headway at all, so no news of anything beyond the throat ever reaches the chamber. The strip under the nozzle drawing shows this. Relative to the engine, an upstream signal moves at $a - v$, which shrinks as the gas speeds up, falls to zero at the throat and turns negative beyond it.

Now, how low does the back pressure have to go? Take the simplest case first, a nozzle that stops at its throat, so that the pressure at the throat is the back pressure. We need that pressure at the moment the throat reaches Mach 1, and the isentropic relations of [the previous lesson](lesson:compressible-flow) give the state of the gas at any Mach number in terms of the chamber values $T_0$ and $p_0$:

$$\frac{T_0}{T} = 1 + \frac{\gamma-1}{2}M^2, \qquad \frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\frac{\gamma}{\gamma-1}}$$

I'll mark throat values with a star, as is usual, so the pressure we're after is $p^*$.

:::think
Set $M = 1$ in the first relation, and carry the result into the second. What fraction of the chamber pressure is left at the throat? Nothing but $\gamma$ should be in it.

```formula
lhs: \frac{p^*}{p_0}
answer: (2 / (g + 1))^(g / (g - 1))
vars: [g]
symbols: {g: \gamma}
catch:
  - answer: ((g + 1) / 2)^(g / (g - 1))
    say: That's above 1, and the throat can't be at a higher pressure than the chamber.
  - answer: 2 / (g + 1)
    say: That's the temperature ratio. The pressure is that ratio raised to a power.
```

---

The temperature ratio is $T_0/T^* = 1 + (\gamma - 1)/2 = (\gamma + 1)/2$, and turning it over gives $T^*/T_0 = 2/(\gamma + 1)$. Raising this to the power $\gamma/(\gamma - 1)$ turns it into a pressure ratio:

$$\frac{p^*}{p_0} = \left(\frac{2}{\gamma + 1}\right)^{\frac{\gamma}{\gamma - 1}}$$
:::

This is the [[critical-pressure-ratio]], and it depends on nothing but $\gamma$. It's 0.528 for air and 0.564 for $\gamma = 1.2$. So any chamber at more than about twice the back pressure has a choked throat. A diverging section only makes choking easier: while the flow in it is still subsonic the gas slows down and regains pressure there, so the throat reaches Mach 1 before the back pressure has come down as far as $p^*$. A rocket chamber at 100 bar exhausting to 1 bar is nowhere near the borderline. Check the number against the drawing: for our kerosene chamber $0.564 \times 97 \approx 55\,\text{bar}$, the throat pressure marked on it.

```problem
id: critical-back-pressure
level: 1
quick: true
cases:
  - {gas: air, g: 1.4}
  - {gas: combustion gas with γ = 1.2, g: 1.2}
  - {gas: combustion gas with γ = 1.25, g: 1.25}
  - {gas: helium, g: 1.667}
params:
  p0: {range: [2, 300], step: 1}
derived:
  ratio: (2 / (g + 1)) ^ (g / (g - 1))
  pstar: p0 * ratio
prompts:
  - |
    A tank of {{gas}} at ${{p0}}\,\text{bar}$ discharges through a converging nozzle, one that ends at its narrowest point. Below what back pressure will the nozzle be choked?
  - |
    Gas ({{gas}}) flows from a reservoir at ${{p0}}\,\text{bar}$. What is the pressure at the throat once the flow is choked?
answer: pstar
unit: bar
hint: The critical pressure ratio is $p^*/p_0 = \left(2/(\gamma + 1)\right)^{\gamma/(\gamma - 1)}$.
solution: |
  A choked throat sits at a fixed fraction of the reservoir pressure, the critical pressure ratio. For this gas $\gamma = {{g}}$, so

  $$\frac{p^*}{p_0} = \left(\frac{2}{ {{g}} + 1}\right)^{ {{g}}/({{g}} - 1)} = {{ratio:5}}$$

  Multiply by the reservoir pressure to get the throat pressure:

  $$p^* = {{p0}} \times {{ratio:5}} = {{pstar:3}}\,\text{bar}$$

  Any back pressure at or below this value chokes the throat, and from there on the mass flow doesn't depend on the back pressure at all.
```

```problem
id: flow-with-altitude
type: self
level: 2
prompt: |
  A colleague is working out how much propellant a booster needs. Its engine burns $300\,\text{kg/s}$ on the test stand at sea level, with $97\,\text{bar}$ in the chamber and gas of $\gamma = 1.2$. They write:

  "The thrust goes up by 8% between the ground and vacuum, because the exhaust gets out more easily with no air in the way. So for the upper part of the flight I've raised the propellant flow by 8% as well, to $324\,\text{kg/s}$."

  Write your reply. Put a number in it that shows how far this engine is from feeling the air at all, and say where the extra 8% of thrust does come from.
rubric:
  - The flow stays at 300 kg/s, because the throat is choked and depends only on the chamber and the throat area
  - "A number: the throat sits at about $0.564 \\times 97 \\approx 55\\,\\text{bar}$, against at most 1 bar outside (or, the outside pressure would have to be tens of bar before the flow changed)"
  - The extra thrust is the ambient pressure that no longer pushes back on the exit area, $F = F_\text{vac} - p_a A_e$, with the same kilograms per second
solution: |
  Leave the flow at $300\,\text{kg/s}$ all the way up. The gas goes through the throat at the speed of sound, and pressure signals can't travel upstream against that, so the chamber never finds out what the air is doing. The flow is $\Gamma p_c A_t/\sqrt{R T_c}$, and there's nothing in it from outside the engine.

  We aren't anywhere near the edge of this either. With $\gamma = 1.2$ the throat is at 0.564 of the chamber pressure, about $55\,\text{bar}$. The air outside is at $1\,\text{bar}$ on the ground and less above it. It would have to be tens of times denser before the engine noticed.

  The extra thrust is real, but it comes from the exit and not from the throat. The air presses back on the exit area with $p_a A_e$, and as the rocket climbs that push goes away: $F = F_\text{vac} - p_a A_e$. So the engine gives 8% more thrust from the same propellant, which is to say its specific impulse goes up by 8%. If you budget $324\,\text{kg/s}$ you'll load propellant the engine can't burn in the time you've allowed.
```

## How much a choked throat passes

Once the throat is choked we know the Mach number there exactly, and that's enough to work out the mass flow of the whole engine. Every kilogram has to go through the throat, where the area is $A_t$, the density is $\rho^*$ and the gas moves at the local speed of sound $a^*$. So $\dot m = \rho^* a^* A_t$, and all we have to do is write $\rho^*$ and $a^*$ in terms of things we control, the chamber pressure $p_0$ and temperature $T_0$.

:::think
Before doing it, guess the form of the answer. The throat density will be some fixed fraction of the chamber density, which the ideal gas law gives as $\rho_0 = p_0/(R T_0)$. The throat speed will be some fixed fraction of the speed of sound in the chamber, which goes as $\sqrt{R T_0}$. How must $\dot m$ depend on $p_0$, $A_t$, $R$ and $T_0$? Do the units come out as kilograms per second?

---

Multiply the two together. A density like $p_0/(R T_0)$ times a speed like $\sqrt{R T_0}$ is $p_0/\sqrt{R T_0}$, so the mass flow has to be

$$\dot m = (\text{a number fixed by } \gamma) \times \frac{p_0 A_t}{\sqrt{R T_0}}$$

For the units, $p_0 A_t$ is pascals times square meters, which is newtons, and $\sqrt{R T_0}$ is a speed in meters per second. Newtons divided by meters per second is $\text{N·s/m} = \text{kg/s}$. What the derivation has to supply is the number.
:::

So let's find it. At the throat $M = 1$, where we've just seen that $T^*/T_0 = 2/(\gamma+1)$. The isentropic relation for density, $\rho_0/\rho = (T_0/T)^{1/(\gamma-1)}$, gives the throat density, and the speed of sound $a = \sqrt{\gamma R T}$ at the throat temperature gives the throat speed:

$$\rho^* = \frac{p_0}{R T_0}\left(\frac{2}{\gamma+1}\right)^{\frac{1}{\gamma-1}}, \qquad a^* = \sqrt{\gamma R T^*}$$

:::think
Multiply them out, $\dot m = \rho^* a^* A_t$, until the only thing left from the throat is its area. Collect the powers of $2/(\gamma+1)$ into one if you like, though any form will do.

```formula
lhs: \dot m
answer: sqrt(g) * (2 / (g + 1))^((g + 1) / (2 * (g - 1))) * p0 * At / sqrt(R * T0)
vars: [g, p0, At, R, T0]
symbols: {g: \gamma, At: A_t}
catch:
  - answer: p0 * At / (R * T0) * sqrt(g * R * T0) * (2 / (g + 1))^(1 / (g - 1))
    say: You've used the speed of sound in the chamber. The gas has cooled by the time it gets to the throat.
  - answer: p0 * At / (R * T0) * sqrt(g * R * T0) * (2 / (g + 1))^(1 / 2)
    say: You've used the density in the chamber. The gas has thinned out by the time it gets to the throat.
  - answer: p0 * At / (R * T0) * sqrt(g * R * T0) * (2 / (g + 1))^(1 / (g - 1) + 1)
    say: Nearly. The temperature sits under a square root in the speed of sound, so its factor does too.
```

---

Put $T^* = 2T_0/(\gamma+1)$ into the speed first, so that everything is in chamber values:

$$a^* = \sqrt{\gamma R T_0}\,\left(\frac{2}{\gamma+1}\right)^{\frac12}$$

Now multiply. The two powers of $2/(\gamma+1)$ add, and $\sqrt{\gamma R T_0}/(R T_0)$ is $\sqrt{\gamma}/\sqrt{R T_0}$:

$$\dot m = \rho^* a^* A_t = \frac{p_0}{R T_0}\sqrt{\gamma R T_0}\;\left(\frac{2}{\gamma+1}\right)^{\frac{1}{\gamma-1} + \frac12} A_t = \frac{p_0 A_t}{\sqrt{R T_0}}\,\sqrt{\gamma}\left(\frac{2}{\gamma+1}\right)^{\frac{\gamma+1}{2(\gamma-1)}}$$

The last step only tidies the exponent. Over a common denominator, $\tfrac{1}{\gamma-1} + \tfrac12 = \tfrac{2 + (\gamma - 1)}{2(\gamma-1)} = \tfrac{\gamma+1}{2(\gamma-1)}$.
:::

It's the form we guessed, and the number that depends on $\gamma$ gets a name of its own, $\Gamma$.

:::key[Choked mass flow]
$$\dot m = \Gamma\,\frac{p_0\,A_t}{\sqrt{R\,T_0}}, \qquad \Gamma = \sqrt{\gamma}\left(\frac{2}{\gamma+1}\right)^{\frac{\gamma+1}{2(\gamma-1)}}$$

$\Gamma$ depends only on $\gamma$: it is $0.685$ for $\gamma = 1.4$ and $0.649$ for $\gamma = 1.2$.
:::

Let's say it back. The mass flow is proportional to the chamber pressure and to the throat area, so double either one and the engine burns twice as much. It goes as one over the square root of $R T_0 = R_u T_0/\mathcal{M}$, which you might not have guessed: a hot, light gas goes through a given throat at a *lower* mass flow. It moves faster, but at the same pressure it takes up more volume per kilogram, and the thinning wins.

And look at what's missing. There's no exit area, no bell length and no outside pressure, nothing at all from downstream of the throat, as choking said there couldn't be.

:::example[Sizing the throat of a kerosene engine]
Our illustrative kerolox chamber, modeled on the Merlin, has $p_c = 97\,\text{bar}$, $T_c = 3{,}500\,\text{K}$, $\gamma = 1.2$ and $\mathcal{M} = 22\,\text{g/mol}$. The engine must pass $300\,\text{kg/s}$. How large is the throat?

---

We know a flow and want an area, and the choked throat is the one place where the two are tied together by the chamber alone. The gas in the chamber is nearly at rest, so the chamber values are the stagnation values, $p_0 = p_c$ and $T_0 = T_c$.

First we need the gas constant for this gas, which is the universal one divided by the molar mass: $R = 8{,}314.5/22 = 378\,\text{J/(kg·K)}$. That gives $\sqrt{R T_0} = \sqrt{378 \times 3{,}500} = 1{,}150\,\text{m/s}$.

Now solve the choked-flow equation for $A_t$: multiply both sides by $\sqrt{R T_0}$ and divide by $\Gamma p_0$, with the pressure in pascals.

$$A_t = \frac{\dot m\sqrt{R T_0}}{\Gamma\,p_0} = \frac{300 \times 1{,}150}{0.649 \times 9.7\times10^6} = 0.055\,\text{m}^2$$

A circle of that area has diameter $D_t = \sqrt{4A_t/\pi} \approx 0.26\,\text{m}$.

So about 300 kg of propellant goes every second through an opening that a dinner plate would cover. The throat is the hottest, most heavily cooled and most precisely machined part of the engine, and the precision is there because its area fixes the engine's mass flow.
:::

:::rule[What engineers do with choked flow]
- **Sizing.** The thrust and $I_{sp}$ fix $\dot m$. Once a chamber pressure is chosen, the throat area follows.
- **Throttling.** With the throat fixed, $\dot m \propto p_c$. A liquid engine throttles by feeding less propellant, which lowers the chamber pressure, so the Merlin's 40% throttle setting corresponds to roughly 40% of full chamber pressure.
- **Measuring.** On a test stand, $p_c A_t/\dot m$ shows how well the combustion is going, independently of the nozzle. [Nozzle performance](lesson:nozzle-performance) gives this quantity a name.
:::

```problem
id: choked-mass-flow
level: 2
params:
  pc: {range: [20, 300], step: 5}
  Tc: {range: [2800, 3600], step: 50}
  mm: {range: [12, 26], step: 0.5}
  Dt: {range: [0.05, 0.4], step: 0.01}
derived:
  g: 1.2
  R: 8314.5 / mm
  At: pi * Dt^2 / 4
  Gam: sqrt(g) * (2 / (g + 1)) ^ ((g + 1) / (2 * (g - 1)))
  mdot: Gam * pc * 1e5 * At / sqrt(R * Tc)
prompt: |
  A combustion chamber runs at ${{pc}}\,\text{bar}$ and ${{Tc}}\,\text{K}$, with combustion gas of molar mass ${{mm}}\,\text{g/mol}$ and $\gamma = 1.2$. The throat diameter is ${{Dt}}\,\text{m}$. What mass flow does the engine pass?
answer: mdot
unit: kg/s
hints:
  - $\Gamma(1.2) \approx 0.649$, and $R = 8{,}314.5/\mathcal{M}$.
  - Put the pressure in pascals, using $1\,\text{bar} = 10^5\,\text{Pa}$.
solution: |
  The throat is a circle of diameter ${{Dt}}\,\text{m}$, so $A_t = \pi \times {{Dt}}^2/4 = {{At:4}}\,\text{m}^2$.

  The gas constant is the universal one divided by the molar mass, $R = 8{,}314.5/{{mm}} = {{R:4}}\,\text{J/(kg·K)}$.

  Now put everything in, with the pressure in pascals:

  $$\dot m = \Gamma\,\frac{p_0 A_t}{\sqrt{R T_0}} = {{Gam:4}} \times \frac{ {{pc}} \times 10^5 \times {{At:4}} }{\sqrt{ {{R:4}} \times {{Tc}} }} \approx {{mdot:3}}\,\text{kg/s}$$
```

```problem
id: throat-size
level: 2
params:
  F: {range: [50, 2500], step: 50}
  isp: {range: [290, 360], step: 5}
  pc: {range: [50, 300], step: 10}
derived:
  g: 1.2
  R: 8314.5 / 22
  Tc: 3500
  mdot: 1000 * F / (isp * g0)
  Gam: sqrt(g) * (2 / (g + 1)) ^ ((g + 1) / (2 * (g - 1)))
  At: mdot * sqrt(R * Tc) / (Gam * pc * 1e5)
  Dcm: 100 * sqrt(4 * At / pi)
  Dm: Dcm / 100
prompt: |
  A kerolox engine is to give ${{F}}\,\text{kN}$ of thrust at $I_{sp} = {{isp}}\,\text{s}$, with a chamber pressure of ${{pc}}\,\text{bar}$. Take the chamber gas as $T_c = 3{,}500\,\text{K}$, $\mathcal{M} = 22\,\text{g/mol}$, $\gamma = 1.2$ ($\Gamma = 0.6485$). What throat diameter is needed, in centimeters?
answer: Dcm
unit: cm
hints:
  - The thrust and $I_{sp}$ give the mass flow, $\dot m = F/(I_{sp} g_0)$.
  - Then turn the choked-flow equation around to get $A_t$.
solution: |
  The mass flow comes first. Thrust is $\dot m\,I_{sp}\,g_0$, and with the thrust in newtons,

  $$\dot m = \dfrac{ {{F}} \times 1{,}000}{ {{isp}} \times 9.80665} = {{mdot:4}}\,\text{kg/s}$$

  Now solve the choked-flow equation $\dot m = \Gamma\,p_c A_t/\sqrt{R T_0}$ for the throat area. For this gas $R = 8{,}314.5/22 = 378\,\text{J/(kg·K)}$, so $\sqrt{R T_0} = \sqrt{378 \times 3{,}500} = 1{,}150\,\text{m/s}$, and

  $$A_t = \frac{\dot m\sqrt{R T_0}}{\Gamma\,p_c} = \frac{ {{mdot:4}} \times 1{,}150}{0.6485 \times {{pc}} \times 10^5} \approx {{At:3}}\,\text{m}^2$$

  A circle of that area has diameter $D_t = \sqrt{4A_t/\pi} = \sqrt{4 \times {{At:4}}/\pi} \approx {{Dm:3}}\,\text{m}$, or ${{Dcm:3}}\,\text{cm}$.

  A higher chamber pressure gives a smaller throat, and so a smaller and lighter engine, for the same thrust.
```

```problem
id: leaking-bottle
level: 3
params:
  V: {range: [60, 150], step: 10}
  p1: {range: [280, 310], step: 5}
  fall: {range: [6, 14], step: 1}
  t: {range: [18, 30], step: 2}
  H: {choice: [24, 36, 48, 60, 72]}
  pmin: {choice: [255, 260, 265, 270, 275, 280]}
derived:
  p2: p1 - fall
  R: 8314.5 / 4.003
  c: sqrt(R * 293)
  Gam: 0.7262
  Lg: ln(p1 / p2)
  tau: t * 3600 / Lg
  tauh: t / Lg
  A: V / 1000 / (Gam * tau * c)
  Dum: 1e6 * sqrt(4 * A / pi)
  p3: p2 * exp(-H / tauh)
  margin: p3 - pmin
require: [abs(margin) > 2, margin < 25, margin > -25]
prompt: |
  A helium bottle on a rocket has a very small leak. Bottle pressure is hundreds of bar and the air outside is at one, so the hole is choked. The gas leaks so slowly that heat from the surroundings keeps it at a steady temperature $T$. Treat it as an ideal gas.
steps:
  - ask: |
      As helium leaves, the pressure in the bottle falls, and with it the flow through the hole. So the pressure obeys $dp/dt = -p/\tau$. Find the time constant $\tau$ in terms of the bottle's volume $V$, the area $A$ of the hole, $\Gamma$, $R$ and $T$.
    lhs: \tau
    answer: V / (Gam * A * sqrt(R * T))
    vars: [V, A, Gam, R, T]
    symbols: {Gam: \Gamma}
    catch:
      - {answer: Gam * A * sqrt(R * T) / V, say: "That's in units of one over a time. A bigger hole ought to empty the bottle sooner."}
      - {answer: V * sqrt(R * T) / (Gam * A), say: "The hole takes away kilograms, and you want pascals. The gas law turns one into the other."}
    hints:
      - The mass in the bottle is $m = pV/(RT)$, and it goes down at the choked mass flow.
    solution: |
      The mass in the bottle is $m = pV/(RT)$. With $V$ and $T$ fixed, only $p$ changes, and the mass goes down at the rate the choked hole passes it:

      $$\frac{V}{RT}\,\frac{dp}{dt} = -\Gamma\,\frac{p\,A}{\sqrt{RT}}$$

      Multiply by $RT/V$. An $RT$ over a $\sqrt{RT}$ leaves $\sqrt{RT}$:

      $$\frac{dp}{dt} = -\frac{\Gamma A\sqrt{RT}}{V}\,p \qquad\Longrightarrow\qquad \tau = \frac{V}{\Gamma A\sqrt{RT}}$$

      It's the decay of [first-order equations](lesson:first-order-odes) again, so $p = p_1\,e^{-t/\tau}$.
  - ask: |
      The bottle holds ${{V}}\,\text{liters}$ at $293\,\text{K}$. In the last ${{t}}\,\text{hours}$ its pressure has gone from ${{p1}}$ to ${{p2}}\,\text{bar}$. Taking the hole to be round, how wide is it, in micrometers? (For helium $\Gamma = 0.726$ and $R = 2{,}077\,\text{J/(kg·K)}$.)
    answer: Dum
    unit: µm
    tolerance: 0.03
    hints:
      - The two pressures and the time between them give you $\tau$.
    solution: |
      The two readings give the time constant, because $p_2 = p_1\,e^{-t/\tau}$ turns around to

      $$\tau = \frac{t}{\ln(p_1/p_2)} = \frac{ {{t}} \times 3{,}600}{\ln({{p1}}/{{p2}})} \approx {{tau:e2}}\,\text{s}$$

      Now solve our formula for the hole. $\sqrt{RT} = \sqrt{2{,}077 \times 293} \approx 780\,\text{m/s}$, and ${{V}}$ liters is ${{V}} \times 10^{-3}\,\text{m}^3$:

      $$A = \frac{V}{\Gamma\,\tau\sqrt{RT}} = \frac{ {{V}} \times 10^{-3}}{0.726 \times {{tau:e2}} \times 780} \approx {{A:e2}}\,\text{m}^2$$

      A round hole of that area is ${{Dum:3}}\,\text{µm}$ across. You'd never see it. A speck of grit in a seal would do it.
  - ask: |
      The launch slips by another ${{H}}\,\text{hours}$, and there's no way to top the bottle up. It must hold at least ${{pmin}}\,\text{bar}$ at liftoff. How far above that will it be? Make it negative if it falls short.
    answer: margin
    unit: bar
    abs: 0.6
    hints:
      - The time constant hasn't changed, and you're starting from ${{p2}}\,\text{bar}$ now.
    solution: |
      In hours the time constant is ${{t}}/\ln({{p1}}/{{p2}}) \approx {{tauh:4}}$, so after another ${{H}}$ hours

      $$p = {{p2}} \times e^{-{{H}}/{{tauh:4}} } \approx {{p3:.1f}}\,\text{bar}$$

      and that's ${{margin:.1f}}\,\text{bar}$ from the ${{pmin}}$ we need, with a minus sign meaning too little. If it's negative, somebody has to get to that bottle before the launch. If it's positive but small I'd still want to know whether the hole is growing, and one more reading would tell us.
```

```problem
id: sagging-chamber
level: 2
cases:
  - {gr: 1, fl: 0.94, verdict: "The throat is the size it always was, to within what these readings can tell. The pressure fell because less propellant was coming in, so look at the pumps and valves."}
  - {gr: 1.035, fl: 1, verdict: "The propellant kept coming at the same rate, so the hole it leaves through has grown. The throat is wearing away, and it needs a new insert before the next run."}
  - {gr: 1.045, fl: 0.98, verdict: "Part of the fall is the flow, which dropped by 2%, and the rest is the throat wearing away. It needs a new insert before the next run."}
params:
  D: {range: [150, 240], step: 10}
  pc: {range: [60, 110], step: 5}
  md: {range: [90, 200], step: 10}
derived:
  md2: round(md * fl, 1)
  p2: round(pc * fl / gr^2, 1)
  drop: 100 * (1 - p2 / pc)
  rat: (md2 / md) * (pc / p2)
  Dend: D * sqrt(rat)
prompt: |
  An engine whose throat is lined with a carbon insert has just been run for two minutes. The throat measured ${{D}}\,\text{mm}$ across before the run. During it the chamber pressure sagged:

  | | Start of the run | End of the run |
  |:--|:--:|:--:|
  | Chamber pressure | ${{pc:.1f}}\,\text{bar}$ | ${{p2:.1f}}\,\text{bar}$ |
  | Total propellant flow | ${{md:.1f}}\,\text{kg/s}$ | ${{md2:.1f}}\,\text{kg/s}$ |

  The mixture of the propellants didn't change. The engine is still too hot to go near, and the test team wants to know now what they're going to find. How wide is the throat at the end of the run, in millimeters?
answer: Dend
unit: mm
abs: 1.2
hints:
  - The pressure in a chamber, the flow through it and the size of its throat are tied together. Two of the three were measured.
  - The same propellants in the same mixture burn at the same temperature, so take a ratio of the end to the start and most of the equation drops out.
solution: |
  The chamber pressure fell by ${{drop:.1f}}\,\%$, and there are two things that could do that, less propellant coming in or a bigger hole to leave by. The throat is choked, so $\dot m = \Gamma\,p_c A_t/\sqrt{R T_c}$. The mixture stayed the same, so $\Gamma$, $R$ and $T_c$ did too, and the throat area goes as $\dot m/p_c$:

  $$\frac{A_\text{end}}{A_\text{start}} = \frac{ {{md2:.1f}} }{ {{md:.1f}} } \times \frac{ {{pc:.1f}} }{ {{p2:.1f}} } \approx {{rat:4}}$$

  The diameter goes as the square root of that:

  $$D_\text{end} = {{D}} \times \sqrt{ {{rat:4}} } \approx {{Dend:.1f}}\,\text{mm}$$

  {{verdict}} Looking at the pressure alone, you couldn't have told the two stories apart.
```

```problem
id: stuck-regulator
level: 3
params:
  pb: {range: [200, 300], step: 10}
  Dr: {range: [1.6, 3], step: 0.2}
  Dv: {range: [12, 24], step: 1}
  lim: {range: [4, 7], step: 0.5}
derived:
  rat: Dr / Dv
  ar: rat^2
  pt: pb * ar
  margin: lim - pt
  thr: 0.487 * pt
require: [abs(margin) > 0.35, abs(margin) < 3, pt > 2.8]
prompt: |
  Helium from a bottle at ${{pb}}\,\text{bar}$ and $290\,\text{K}$ goes through a regulator into a propellant tank, to keep the tank at pressure. The worst thing a regulator can do is jam open, and jammed open this one is a hole ${{Dr:.1f}}\,\text{mm}$ across. To protect the tank there's a relief valve, which opens fully well below the danger point and is then a hole ${{Dv}}\,\text{mm}$ across, letting the helium out into the air.

  The tank is good for ${{lim:.1f}}\,\text{bar}$ (absolute). Suppose the regulator jams while no propellant is being drawn, and the bottle is so large that its pressure hardly drops. Where the tank's pressure levels off, how much is left below its limit? Give it in bar, negative if the tank goes over.
answer: margin
unit: bar
abs: 0.12
hints:
  - Once the pressure has leveled off, what must be true of the flow in and the flow out?
  - What does the flow through each hole depend on, and is anything downstream of it on that list?
  - The helium does no work and takes up no heat in the regulator. What does that say about its stagnation temperature in the tank?
solution: |
  The pressure levels off when the relief valve lets out as many kilograms each second as the regulator lets in. Both holes have well over twice the pressure on one side as on the other, so both are choked, and each passes $\Gamma\,p_0 A/\sqrt{R T_0}$ with the pressure *upstream* of it. For the regulator that's the bottle and for the relief valve it's the tank:

  $$\Gamma\,\frac{p_\text{bottle}\,A_\text{reg}}{\sqrt{R T_0}} = \Gamma\,\frac{p_\text{tank}\,A_\text{valve}}{\sqrt{R T_0}}$$

  It's the same gas on both sides, and its stagnation temperature is the same too, because it exchanged no heat and did no work on the way through the regulator. So nearly everything cancels, and the areas go as the diameters squared:

  $$p_\text{tank} = p_\text{bottle}\left(\frac{D_\text{reg}}{D_\text{valve}}\right)^2 = {{pb}} \times \left(\frac{ {{Dr:.1f}} }{ {{Dv}} }\right)^2 \approx {{pt:3}}\,\text{bar}$$

  Against a limit of ${{lim:.1f}}\,\text{bar}$ that leaves ${{margin:.2f}}\,\text{bar}$, where a minus sign means the tank goes over and needs a bigger valve. The temperature wasn't needed. (Was the valve really choked? For helium the critical ratio is 0.487, so its throat is at ${{thr:3}}\,\text{bar}$, still above the air outside. Yes.) A real valve passes some 10 to 20% less than its size suggests, so I'd want a good deal more margin than a few tenths of a bar.
```

```problem
id: why-the-throat
type: self
level: 2
prompts:
  - |
    An engine's nozzle bell is damaged in testing and part of it is cut away, which shortens the diverging section. Does the engine's propellant mass flow change? Explain in two or three sentences.
  - |
    Someone suggests making a rocket's exhaust supersonic with a long, smoothly *converging* nozzle and a higher chamber pressure. In two or three sentences, explain why this can't work and what the nozzle needs instead.
rubric:
  - The throat is choked (Mach 1), so pressure signals cannot travel upstream through it, and the chamber is unaffected by anything downstream
  - The mass flow is set only by the chamber pressure, the chamber temperature and gas properties, and the throat area, $\dot m = \Gamma p_0 A_t/\sqrt{R T_0}$
  - From $dA/A = (M^2 - 1)dv/v$, a converging duct can accelerate gas only up to Mach 1, reached at the minimum area
  - Supersonic acceleration needs a diverging section after the throat
solution: |
  Everything here is decided at the throat. The area–velocity relation $dA/A = (M^2 - 1)\,dv/v$ says that a subsonic gas speeds up only while its duct narrows, so a duct that only converges can bring it to Mach 1 at its narrowest point and no further. Raising the chamber pressure doesn't change that; it just pushes more mass through at Mach 1. To get past Mach 1 the duct has to widen after the throat, and that diverging section is what a de Laval nozzle adds.

  Once the throat is at Mach 1 it's choked. The gas there moves at the speed of sound, so no pressure signal from downstream can travel up through it into the chamber, and the mass flow $\dot m = \Gamma p_0 A_t/\sqrt{R T_0}$ depends only on the chamber and the throat. So anything done to the diverging section, such as cutting part of the bell away, changes the exit Mach number, the exit pressure and the thrust, but not the mass flow.
```

## The expansion ratio and the area–Mach relation

Downstream of the throat, each cross-section of a given area has one definite Mach number. To see why, compare any section with the throat. The same mass passes both, so $\rho v A = \rho^* a^* A_t$, and dividing through gives $A/A_t = \rho^* a^*/(\rho v)$. The area ratio is the inverse of the mass flux, measured against its value at the throat.

The mass flux is greatest at Mach 1, so $A/A_t$ has its minimum there, and the minimum is 1. It rises on both sides. Slow gas needs a large area because it's moving slowly, and fast gas needs one because it has thinned out. To make this a formula we write each density and each speed in terms of the Mach number, using the isentropic relations, and the result is called the [[area-mach-relation]].

:::derivation[From continuity to area–Mach]
Start from the ratio of mass fluxes. Compare each density with the chamber density $\rho_0$, and write the speed as $v = M a$:

$$\frac{A}{A_t} = \frac{\rho^*}{\rho}\,\frac{a^*}{v} = \frac{\rho^*/\rho_0}{\rho/\rho_0}\cdot\frac{a^*/a}{M}$$

Using $\rho_0/\rho = (T_0/T)^{1/(\gamma-1)}$, $a \propto \sqrt T$, and the throat values at $M = 1$, every factor is a power of $\dfrac{2}{\gamma+1}\left(1 + \dfrac{\gamma - 1}{2}M^2\right)$, and the powers add up to $(\gamma + 1)/(2(\gamma-1))$. That's the derivation said quickly. Here it is step by step.

Let $X = 1 + \tfrac{\gamma-1}{2}M^2$. Then $T_0/T = X$ at our section, and at the throat, where $M = 1$, it's $T_0/T^* = X^* = \tfrac{\gamma+1}{2}$. The density ratio comes from dividing one isentropic relation by the other:

$$\frac{\rho^*}{\rho} = \frac{\rho_0/\rho}{\rho_0/\rho^*} = \left(\frac{X}{X^*}\right)^{\frac{1}{\gamma-1}}$$

The speed of sound goes as $\sqrt T$, so its ratio is

$$\frac{a^*}{a} = \sqrt{\frac{T^*}{T}} = \left(\frac{X}{X^*}\right)^{\frac12}$$

Multiply the two, keeping the factor $1/M$ that came from $v = Ma$. The exponents add as they did for the choked mass flow:

$$\frac{A}{A_t} = \frac{1}{M}\left(\frac{X}{X^*}\right)^{\frac{1}{\gamma-1} + \frac12} = \frac{1}{M}\left(\frac{X}{X^*}\right)^{\frac{\gamma+1}{2(\gamma-1)}}$$

and $X/X^* = \tfrac{2}{\gamma+1}\left(1 + \tfrac{\gamma-1}{2}M^2\right)$.
:::

:::key[The area–Mach relation]
$$\frac{A}{A_t} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}$$
:::

Let's try it where we know the answer. At $M = 1$ the square bracket is $\tfrac{2}{\gamma+1}\cdot\tfrac{\gamma+1}{2} = 1$, so the right-hand side is 1, and that's the throat. At small $M$ the bracket tends to a constant and $A/A_t$ grows as $1/M$, which is the hose again: area times speed is fixed.

:::think
Now the fast end. When $M$ is large the 1 inside the bracket stops mattering, and $A/A_t$ grows as a power of the Mach number, $M^n$. What is $n$? Work it out for air and for combustion gas with $\gamma = 1.2$ too.

```formula
lhs: n
answer: 2 / (g - 1)
vars: [g]
symbols: {g: \gamma}
catch:
  - answer: (g + 1) / (g - 1)
    say: That's what the bracket gives. There's also a 1/M in front of it.
  - answer: (g + 1) / (2 * (g - 1)) - 1
    say: Inside the bracket it's M squared, so that power counts twice.
  - answer: (g + 1) / (2 * (g - 1))
    say: Inside the bracket it's M squared, and there's a 1/M in front.
```

---

The bracket grows as $M^2$, and it's raised to $(\gamma+1)/(2(\gamma-1))$, so it contributes $M^{(\gamma+1)/(\gamma-1)}$. The $1/M$ in front takes one off:

$$n = \frac{\gamma+1}{\gamma-1} - 1 = \frac{2}{\gamma-1}$$

That's $M^5$ for air and $M^{10}$ for $\gamma = 1.2$, which is why combustion gas needs so much more nozzle than air does for the same exit Mach number.
:::

Notice that every area ratio greater than 1 has *two* solutions, one subsonic and one supersonic, so the one relation describes both halves of the nozzle. In a working rocket nozzle the flow follows the subsonic branch upstream of the throat and the supersonic branch downstream of it.

## Choosing the exit

The [[area-ratio]] at the exit, $\varepsilon = A_e/A_t$, usually called the expansion ratio, is the main design choice for a nozzle. (This $\varepsilon$ has nothing to do with the structural coefficient of [staging](lesson:staging); both uses of the letter are standard, and they never meet in one formula.) The ratio fixes the exit Mach number, and through the isentropic relations the exit Mach number fixes the exit pressure and temperature as fractions of the chamber values. Here's what the area–Mach relation gives on the supersonic side:

| $M$ | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5 |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| $A/A_t$, ${\gamma = 1.4}$ | 1.18 | 1.69 | 2.64 | 4.23 | 6.79 | 10.7 | 16.6 | 25.0 |
| $A/A_t$, ${\gamma = 1.2}$ | 1.21 | 1.88 | 3.42 | 6.74 | 13.8 | 28.4 | 58.0 | 116 |

You can check an entry by hand. For air at Mach 2 the bracket is $\tfrac{2}{2.4}(1 + 0.2 \times 4) = 1.5$ and the exponent is $2.4/0.8 = 3$, so $A/A_t = 1.5^3/2 = 1.69$.

The area needed climbs very quickly with Mach number, and much faster for combustion gas than for air. Going the other way is awkward, because the relation can't be solved for $M$ in closed form. Engineers read $M_e$ from a table like this one, or have a computer solve for it numerically, which is what the figure below does for whatever expansion ratio you give it.

::widget{name="nozzle-profile"}

For the Merlin 1D, $\varepsilon \approx 16$ gives $M_e \approx 3.6$ with $\gamma = 1.2$, which is the exit Mach number of the previous lesson's example, and an exit pressure of about 0.7 bar from a 97 bar chamber. The very large bell of the Merlin Vacuum, with $\varepsilon \approx 165$, reaches about Mach 5.3 and an exit pressure of a few kilopascals. Why one engine is given 16 and the other 165 is the subject of [nozzle performance](lesson:nozzle-performance).

```problem
id: area-ratio-for-mach
level: 1
cases:
  - {g: 1.2}
  - {g: 1.25}
  - {g: 1.4}
params:
  M: {range: [1.5, 5], step: 0.1}
derived:
  base: (2 / (g + 1)) * (1 + (g - 1) / 2 * M^2)
  ex: (g + 1) / (2 * (g - 1))
  ar: base ^ ex / M
prompts:
  - |
    What expansion ratio $A_e/A_t$ does a nozzle need to accelerate gas with $\gamma = {{g}}$ isentropically to Mach ${{M}}$ at the exit?
  - |
    A nozzle exit is designed for Mach ${{M}}$ with a gas of $\gamma = {{g}}$. Find the ratio of exit area to throat area.
answer: ar
tolerance: 0.02
hint: Evaluate the bracket $\tfrac{2}{\gamma+1}\left(1 + \tfrac{\gamma-1}{2}M^2\right)$ first, then the exponent $(\gamma+1)/(2(\gamma-1))$.
solution: |
  The area–Mach relation is easiest taken in pieces.

  The bracket first: $\dfrac{2}{ {{g}} + 1}\left(1 + \dfrac{ {{g}} - 1}{2} \times {{M}}^2\right) = {{base:5}}$

  Then the exponent: $\dfrac{ {{g}} + 1}{2({{g}} - 1)} = {{ex}}$

  Raise the bracket to the exponent and divide by the Mach number:

  $$\frac{A_e}{A_t} = \frac{ {{base:5}}^{\,{{ex}}} }{ {{M}} } \approx {{ar:3}}$$
```

```problem
id: finish-the-exit-mach
level: 2
cases:
  - {d: 0.1, side: "which is still too big, so we come down from there"}
  - {d: 0.15, side: "which is still too big, so we come down from there"}
  - {d: 0.35, side: "which is still too small, so we go up from there"}
  - {d: 0.4, side: "which is still too small, so we go up from there"}
params:
  lo: {choice: [2.5, 3, 3.5, 4]}
  Dt: {range: [0.12, 0.3], step: 0.01}
derived:
  hi: lo + 0.5
  mid: lo + 0.25
  Me: lo + d
  alo: ((1 + 0.1 * lo^2) / 1.1)^5.5 / lo
  ahi: ((1 + 0.1 * hi^2) / 1.1)^5.5 / hi
  amid: ((1 + 0.1 * mid^2) / 1.1)^5.5 / mid
  ae: ((1 + 0.1 * Me^2) / 1.1)^5.5 / Me
  De: round(Dt * sqrt(ae), 3)
  eps: (De / Dt)^2
prompt: |
  This one is half done, and you finish it.

  A nozzle turns up without its paperwork. With a tape measure you find that its throat is ${{Dt}}\,\text{m}$ across and its exit ${{De}}\,\text{m}$. It was made for combustion gas with $\gamma = 1.2$. At what Mach number does the gas leave it when it flows full?

  **First,** areas go as the square of the diameter, so the expansion ratio is

  $$\varepsilon = \left(\frac{ {{De}} }{ {{Dt}} }\right)^2 = {{eps}}$$

  **Second,** the area–Mach relation can't be turned around to give $M$, so we guess and see. With $\gamma = 1.2$ it reads

  $$\frac{A}{A_t} = \frac{1}{M}\left[\frac{1 + 0.1M^2}{1.1}\right]^{5.5}$$

  Mach ${{lo}}$ gives ${{alo:4}}$, which is too small. Mach ${{hi}}$ gives ${{ahi:4}}$, which is too big.

  **Third,** close in on it. Get the Mach number to within about 1%.
answer: Me
tolerance: 0.01
hints:
  - Try halfway between the two, and see which side you've landed on.
  - The curve bends upward, so a straight line between the two values puts you slightly too low.
solution: |
  Halfway is Mach ${{mid}}$. Put it in and the area ratio is

  $$\frac{1}{ {{mid}} }\left[\frac{1 + 0.1 \times {{mid}}^2}{1.1}\right]^{5.5} \approx {{amid:4}}$$

  {{side}}. One or two more tries like that end at $M \approx {{Me}}$, which gives ${{ae:4}}$ against the ${{eps}}$ we want.

  That's all a computer does with this relation too, only faster. We were looking on the supersonic side on purpose. The same area ratio also has a subsonic answer, which is what you'd get if the throat never choked.
```

:::recap
- Continuity together with compressibility gives $dA/A = (M^2 - 1)\,dv/v$: a subsonic gas is accelerated by a converging duct, a supersonic gas by a diverging one, and the flow passes Mach 1 only at the throat.
- Once the chamber pressure exceeds about twice the back pressure, the throat chokes at Mach 1 and nothing downstream can affect the chamber.
- The choked mass flow is $\dot m = \Gamma\,p_0 A_t/\sqrt{R T_0}$. The throat area and chamber pressure set the engine's propellant flow, and throttling means lowering $p_c$.
- The area–Mach relation links the expansion ratio $\varepsilon = A_e/A_t$ to the exit Mach number, and through it to $p_e/p_c$ and $T_e/T_c$.
:::

```problem
id: chamber-pressure-and-exit
level: 3
params:
  pc: {range: [60, 250], step: 10}
  Me: {range: [3, 4.4], step: 0.1}
  f: {range: [40, 90], step: 5}
derived:
  tr: 1 + 0.1 * Me^2
  pr: tr ^ 6
  pe: 100 * pc / pr
  pe2: pe * f / 100
prompt: |
  An engine with $\gamma = 1.2$ combustion gas runs at a chamber pressure of ${{pc}}\,\text{bar}$, and its nozzle gives an exit Mach number of ${{Me}}$. It is then throttled to ${{f}}\,\%$ of full chamber pressure, with the chamber temperature essentially unchanged. What is the exit pressure after throttling, in kPa?
answer: pe2
unit: kPa
hints:
  - Does the exit Mach number depend on the chamber pressure, or only on the nozzle geometry and $\gamma$?
  - The exit pressure is a fixed fraction of the chamber pressure, set by $M_e$.
solution: |
  Ask first what throttling can change. The exit Mach number is fixed by the area ratio and $\gamma$ alone, so it stays at ${{Me}}$, and that means $p_e/p_c$ stays fixed too. The isentropic relation $p_0/p = \left(1 + \tfrac{\gamma-1}{2}M^2\right)^{\gamma/(\gamma-1)}$ gives it, with $(\gamma-1)/2 = 0.1$ and $\gamma/(\gamma-1) = 6$ for $\gamma = 1.2$:

  $$\frac{p_c}{p_e} = \left(1 + 0.1 \times {{Me}}^2\right)^6 = {{tr:4}}^6 = {{pr:5}}$$

  At full throttle $p_e = {{pc}} \times 100\,\text{kPa} / {{pr:5}} \approx {{pe:4}}\,\text{kPa}$. Throttled to ${{f}}\,\%$, every pressure in the nozzle scales with the chamber pressure:

  $$p_e = {{f}}\,\% \times {{pe:4}} \approx {{pe2:3}}\,\text{kPa}$$

  The flow pattern inside the nozzle hasn't changed, and only the pressure level has dropped. Near the ground, throttling can take the exit pressure well below ambient, which is the difficulty we met in the throttling problem of [the thrust lesson](lesson:thrust), and it's the cause of the flow separation discussed in the next lesson.
```
