---
id: rocket-equation
title: The Tsiolkovsky Rocket Equation
summary: How much velocity a rocket can gain from the propellant it carries, and why the answer is a logarithm.
minutes: 38
prereqs:
  - thrust
  - first-order-odes
exercises:
  - momentum-impulse
  - first-order-odes
objectives:
  - Derive the rocket equation from conservation of momentum
  - Compute $\Delta v$ from exhaust velocity and mass ratio, and invert it for propellant mass
  - Explain why $\Delta v$, not speed or altitude, is the currency of spaceflight
  - Explain why the mass ratio required grows exponentially with $\Delta v$
terms:
  - rocket-equation
  - delta-v
  - mass-ratio
  - propellant-mass-fraction
  - burnout-mass
notes: Exemplar lesson for voice and structure (AUTHORING.md §3). Widget rocket-equation.
---

A Saturn V standing on the pad had a mass of about 2,970 metric tons. The part of it that was sent on to the Moon, the Apollo spacecraft, was about 45. Everything else was propellant, or tanks and engines to be dropped once they were empty. A Falcon 9 today is in the same position, with roughly 549 metric tons at liftoff for a satellite of perhaps five on its way to a high orbit, or fifteen to a low one.

That looks wasteful, and you'd think that after all these decades somebody would have found a design that carries less. Nobody has, and it isn't for want of trying. The proportion is fixed, to a good approximation, by one short equation with only two quantities in it, the [[rocket-equation|rocket equation]]. We can get it from the conservation of momentum in about a page, so let's do that first and then see what it has to say about those 2,970 tons.

## One throw at a time

Start with the simplest rocket there is: a person floating in empty space, holding two wrenches. If she throws one wrench backward, [[conservation-of-momentum]] says she has to drift forward. If she then throws the second, she gains speed again.

Which throw does more for her? You might say they're the same, since it's the same wrench thrown the same way. But when she made the first throw she was still holding the other wrench, so that throw had to set in motion both her and a wrench. The second throw has only her to move, and it speeds her up more.

Put numbers on it. Say she's 80 kg, each wrench is 10 kg, and she throws each one backward at 10 m/s. The first throw sends $10 \times 10 = 100\,\text{kg·m/s}$ backward, and the 90 kg going the other way (her and the second wrench) must carry the same amount forward, so she gains $100/90 \approx 1.11\,\text{m/s}$. The second throw sends off another 100, and now only 80 kg has to carry it: $100/80 = 1.25\,\text{m/s}$.

It's a small difference, and the whole lesson grows out of it. Propellant burned early has to accelerate all the propellant that hasn't been burned yet.

::figure[Two throws at the same speed $u$. The first must push her and the wrench she still holds. The second pushes her alone, so it gives a larger increase in speed.]{src="figures/rocket-equation-two-throws.svg" alt="Three frames of a person floating in space with two wrenches. First she holds both and is at rest. Then she throws one wrench backward and drifts forward with a small speed. Then she throws the second wrench at the same speed and gains a larger increment of speed, because only she is left to be pushed."}

A rocket does the same thing with gas, in a very large number of very small throws, so let's work out one small throw with symbols. Take a rocket of mass $m$ coasting in empty space, far from any gravity. I'm going to watch it from a frame that moves along with it, so that at this instant the rocket is at rest, because then the momentum we start with is simply zero. The rocket ejects a small mass of exhaust, $dm_e$, backward at speed $v_e$ relative to itself. (This $v_e$ is the [[effective-exhaust-velocity]] of [the last lesson](lesson:thrust), the thrust divided by the mass flow, $v_e = F/\dot m$.) The rocket gains a small forward speed $dv$ in return, and we want to know how big it is. The drawing shows the moment before and the moment after.

::figure[One small ejection, seen from a frame moving with the rocket. Before it the total momentum is zero. After it the rocket's forward momentum and the exhaust element's backward momentum must cancel.]{src="figures/rocket-equation-before-after.svg" alt="A rocket seen from a frame moving with it. Before: mass m, at rest, total momentum zero. After ejecting a small mass of exhaust: the rocket, lighter by that mass, moves forward at dv, and the exhaust element moves backward at the exhaust velocity; the two momenta are equal and opposite, so the total is still zero."}

:::think
In the co-moving frame the total momentum before the ejection is zero, and no outside force acts, so it's still zero afterward. Write the total momentum afterward in terms of $m$, $dm_e$, $v_e$ and $dv$, and set it equal to zero. What does that tell you about $dv$ and $dm_e$?

---

After the ejection the rocket has mass $m - dm_e$ and moves forward at $dv$, so it carries $(m - dm_e)\,dv$ forward. The exhaust has mass $dm_e$ and moves backward at $v_e$, so it carries $dm_e\,v_e$ backward. The two have to cancel:

$$(m - dm_e)\,dv - dm_e\,v_e = 0$$

Multiply out the bracket and there's a term $dm_e\,dv$ in it, a small quantity times a small quantity. The other two terms each have only one small factor, so as we make the throw smaller this one shrinks much faster than they do, and in the limit it's gone. Drop it and what's left is

$$m\,dv = v_e\,dm_e$$

The rocket's mass times the speed it gains equals the exhaust's speed times the mass thrown. That's the wrench calculation again: the momentum sent forward equals the momentum sent backward.
:::

There's one piece of bookkeeping left. We don't really want to keep track of the exhaust, we want to keep track of the rocket, and the exhaust came out of the rocket. So if $dm_e$ of gas has left, the rocket's own mass has changed by $dm = -dm_e$, negative because the mass goes down. Put that in, and then divide both sides by $m$:

$$m\,dv = -v_e\,dm \qquad\Longrightarrow\qquad dv = -v_e\,\frac{dm}{m}$$

This is already the rocket equation, in differential form, and it's worth a look before we do anything else to it. The speed gained from a little propellant doesn't depend on how many kilograms it is. It depends on what fraction of the rocket's present mass it is, $dm/m$. A kilogram thrown from a light rocket is worth more than a kilogram thrown from a heavy one, which is what the two wrenches were telling us.

## From one throw to a whole burn

A real burn is an enormous number of those small throws one after another, so we add them up. Say the burn begins with the rocket at mass $m_0$ and velocity $v_0$, and ends at mass $m_f$ and velocity $v_f$. Adding up all the little $dv$'s on the left and all the little $-v_e\,dm/m$'s on the right is an integral on each side, between those limits:

$$\int_{v_0}^{v_f} dv = -v_e \int_{m_0}^{m_f} \frac{dm}{m}$$

I've taken $v_e$ outside the integral, which assumes it doesn't change during the burn. We'll come back to that. The left side is just the change in velocity, $v_f - v_0$. On the right, the integral of $1/m$ is $\ln m$, taken between the two limits:

$$v_f - v_0 = -v_e\,\big(\ln m_f - \ln m_0\big)$$

The minus sign out front flips the bracket to $\ln m_0 - \ln m_f$, and a difference of logarithms is the logarithm of the ratio, so

$$v_f - v_0 = v_e \ln\frac{m_0}{m_f}$$

We call the left side $\Delta v$, and we're done.

:::key[The Tsiolkovsky rocket equation]
$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Here $m_0$ is the mass when the burn starts, $m_f$ the mass when it ends, and $v_e$ the effective exhaust velocity. The ratio $m_0/m_f$ is called the [[mass-ratio]].
:::

Two things were assumed on the way, and I should say what they were. One is that $v_e$ stays constant during the burn, which is a good approximation for an engine running steadily in vacuum. The other is that no other force acts on the rocket. Gravity and the atmosphere break that one, and we'll account for them later as losses subtracted from this ideal figure.

Why a logarithm? Go back to the differential form. Each small throw adds speed in proportion to the *fraction* of the present mass it removes. So burning the rocket down from 100 t to 50 t buys exactly as much speed as burning it from 50 t to 25 t: both halve the mass, and both give $v_e \ln 2$, about $0.69\,v_e$. A quantity that goes up by equal steps every time its argument is divided by the same factor is a logarithm, and nothing else behaves that way. The units come out right too, because the logarithm is a pure number, so $\Delta v$ has the units of $v_e$.

Konstantin Tsiolkovsky, a schoolteacher in provincial Russia, published this result in 1903, the year of the Wright brothers' first flight. The only rockets anyone had flown by then burned powder, and none of them had come anywhere near space.

If you've just come from [first-order differential equations](lesson:first-order-odes), the differential form may have looked familiar. Turn $dv = -v_e\,dm/m$ over and it reads

$$\frac{dm}{dv} = -\frac{m}{v_e}$$

As the velocity piles up, the mass goes down at a rate proportional to itself. That's the equation we solved there, $dy/dt = -y/\tau$ with solution $y = y_0\,e^{-t/\tau}$, wearing different letters: $m$ for $y$, the velocity gained for $t$, and $v_e$ for $\tau$. So we can write its solution straight down,

$$m = m_0\,e^{-\Delta v / v_e}$$

and this is the rocket equation solved for the mass instead of the velocity. (Check it: divide by $m_0$, take the logarithm, and you're back at the boxed form.) The exhaust velocity plays the part that the [[time-constant]] played there. Each time the rocket gains another $v_e$ of speed, its mass falls by another factor of $e$.

```problem
id: dv-from-masses
level: 1
quick: true
params:
  ve: {range: [2500, 4500], step: 100}
  m0: {range: [80, 400], step: 20}
  ratio: {range: [3, 9], step: 0.5}
derived:
  mf: m0 / ratio
  dv: ve * ln(m0 / mf)
prompts:
  - |
    A stage starts its burn at ${{m0}}\,\text{t}$ and ends it at ${{mf}}\,\text{t}$. Its effective exhaust velocity is ${{ve}}\,\text{m/s}$. What $\Delta v$ does the burn deliver?
  - |
    An engine with $v_e = {{ve}}\,\text{m/s}$ burns until the vehicle's mass has dropped from ${{m0}}\,\text{t}$ to ${{mf}}\,\text{t}$. Find the $\Delta v$.
answer: dv
unit: m/s
hint: Only the *ratio* of the two masses matters, so the units of mass cancel and you can leave them in metric tons.
solution: |
  The equation only wants the ratio of the two masses, so get that first. Both are in metric tons and the units cancel:

  $$\frac{m_0}{m_f} = \frac{ {{m0}} }{ {{mf}} } \approx {{ratio}}$$

  Then take its logarithm and multiply by the exhaust velocity:

  $$\Delta v = v_e \ln\frac{m_0}{m_f} = {{ve}} \times \ln({{ratio}}) = {{dv}}\,\text{m/s}$$
```

```problem
id: mass-remaining
type: expression
level: 3
vars: {m0: [50, 500], dv: [500, 6000], ve: [2500, 4500]}
prompt: |
  A vehicle starts a burn with mass `m0`. Write its mass at the moment it has gained a velocity change `dv`, for an engine with exhaust velocity `ve`.
answer: m0 * exp(-dv / ve)
answerTex: m_0\,e^{-\Delta v / v_e}
solution: |
  The rocket equation holds at every moment of the burn, with the present mass $m$ in place of $m_f$. So start from $\Delta v = v_e \ln(m_0/m)$, divide by $v_e$, take the exponential of both sides, and then solve for $m$:

  $$\frac{m_0}{m} = e^{\Delta v/v_e} \qquad\Longrightarrow\qquad m = m_0\,e^{-\Delta v / v_e}$$

  The mass decays exponentially as the $\Delta v$ accumulates, with $v_e$ in the role of the time constant.
```

## Reading the equation

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Look first at what isn't in it. There's no thrust, no burn time, and nothing about the size of the engine. You'd expect a bigger engine to do more, so let's see why it doesn't. What a bigger engine does is throw out more kilograms each second, at the same speed. Each kilogram still leaves at $v_e$ and still hands over the same momentum, so the total comes to the same thing, only sooner. In empty space a small thruster running for a week and a large engine running for a minute produce the same $\Delta v$, provided they have the same exhaust velocity and use up the same fraction of the vehicle.

(Near a planet that's no longer the whole story, because gravity acts all through the burn and a slow burn loses more to it. That correction is the subject of [Δv budgets](lesson:delta-v-budgets).)

What's left is two quantities. One is how fast the exhaust leaves, $v_e$, which is decided by the engine and its propellants. The other is how much of the vehicle can be thrown away, the mass ratio $m_0/m_f$, which is decided by how the vehicle is built. An engine designer works on the first and a structural designer on the second, and the equation tells them exactly how their efforts trade against each other.

Notice also that the answer came out as a change in velocity and nothing more. The $\Delta v$ of a burn belongs to the vehicle alone. It doesn't depend on where the vehicle is or how fast it's already going. That's why engineers describe missions in terms of [[delta-v]]: reaching orbit, changing orbit and landing each cost a certain number of meters per second, and a vehicle has a certain number of meters per second to spend. To a first approximation, planning a mission is adding up the costs and comparing them with what the vehicle can afford.

Try it in the figure below. One slider sets the mass ratio and the other sets the exhaust velocity. (That one is labeled $I_{sp}$, which is another way of quoting the same thing and is the subject of the next lesson. The $v_e$ it stands for is shown in the readout.) Move them one at a time, and watch which of them $\Delta v$ answers to more readily.

::widget{name="rocket-equation"}

:::think
Suppose a stage with a mass ratio of 4 delivers a certain $\Delta v$, and we want twice that $\Delta v$ from the same engine. What mass ratio do we need? (It isn't 8.)

---

We need 16. The engine is the same, so $v_e$ is the same, and the only way to double $\Delta v = v_e \ln(m_0/m_f)$ is to double the logarithm. Doubling a logarithm squares its argument: $2\ln 4 = \ln 4^2 = \ln 16$.

Now look at what that does to the vehicle. A mass ratio of 4 means that 75% of the initial mass is propellant. A mass ratio of 16 means that 93.75% is. And we can't get there by adding propellant to the first design, because the tanks would have to grow as well. The whole vehicle has to be designed again so that structure, engines and payload together fit into the remaining 6.25%.
:::

```problem
id: doubling-dv
level: 2
params:
  r: {range: [2, 6], step: 0.5}
  k: {choice: [2, 3]}
derived:
  rnew: r ^ k
  fold: rnew / r
prompt: |
  A stage with mass ratio ${{r}}$ delivers a certain $\Delta v$. Using the same engine, what mass ratio would deliver ${{k}}$ times that $\Delta v$?
answer: rnew
tolerance: 0.01
hint: Multiplying a logarithm by ${{k}}$ is the same as raising its argument to the power ${{k}}$.
solution: |
  The engine hasn't changed, so $v_e$ hasn't, and $\Delta v \propto \ln(m_0/m_f)$. To get ${{k}}$ times the $\Delta v$ we need a new ratio $R'$ whose logarithm is ${{k}}$ times as big: $\ln R' = {{k}} \ln {{r}} = \ln\!\left({{r}}^{ {{k}} }\right)$.

  $$R' = {{r}}^{ {{k}} } = {{rnew}}$$

  The mass ratio had to grow by a factor of ${{fold:3}}$ to get ${{k}}$ times the $\Delta v$.
```

```problem
id: thrust-does-not-matter
type: self
level: 1
prompts:
  - |
    A friend says: "A bigger engine burns the propellant faster, so it must give the rocket more $\Delta v$." You are both talking about a burn in empty space. In two or three sentences, explain what the rocket equation says about this.
  - |
    Two identical spacecraft in deep space carry the same propellant load and have engines with the same exhaust velocity, but one engine has ten times the thrust. Which gains more speed by the time its tanks are empty, and why?
rubric:
  - The rocket equation contains only exhaust velocity and mass ratio, not thrust or burn time
  - A high-thrust burn and a low-thrust burn therefore give the same $\Delta v$; the high-thrust one just finishes sooner
  - (Bonus) Thrust starts to matter once another force such as gravity acts during the burn
solution: |
  In free space the $\Delta v$ is $v_e \ln(m_0/m_f)$, and neither thrust nor burn time is anywhere in it. Each kilogram of propellant hands over the same momentum whether it leaves quickly or slowly, so a big engine and a small one with the same exhaust velocity give the same change in velocity, as long as they use up the same fraction of the vehicle. The high-thrust one just gets there sooner.

  Thrust only starts to matter when something else is acting on the vehicle during the burn. Gravity during a launch, for instance, steals speed for every second the burn lasts. That's the subject of [the Δv budgets lesson](lesson:delta-v-budgets).
```

## What the logarithm costs

That last answer is the designer's side of the equation, so let's turn the equation around and look at it from there. Somebody hands us a required $\Delta v$. What fraction of the vehicle has to be propellant?

Start from $\Delta v = v_e \ln(m_0/m_f)$. Divide both sides by $v_e$ to get the logarithm alone, then take the exponential of both sides to undo it:

$$\ln\frac{m_0}{m_f} = \frac{\Delta v}{v_e} \qquad\Longrightarrow\qquad \frac{m_0}{m_f} = e^{\Delta v / v_e}$$

That's the mass ratio. The propellant burned is the difference between the two masses, $m_p = m_0 - m_f$. Divide it by $m_0$ and we have the fraction of the initial mass that is propellant, the [[propellant-mass-fraction]]. The $m_f/m_0$ that appears is the mass ratio upside down, so the exponent changes sign:

$$\frac{m_p}{m_0} = 1 - \frac{m_f}{m_0} = 1 - e^{-\Delta v / v_e}$$

Only the ratio $\Delta v/v_e$ appears. What matters is how many exhaust velocities' worth of speed we're asking for, and the table shows what each additional one costs.

| $\Delta v / v_e$ | Mass ratio $m_0/m_f$ | Propellant fraction | What is left for everything else |
|:--:|:--:|:--:|:--:|
| 0.5 | 1.65 | 39% | 61% |
| 1 | 2.72 | 63% | 37% |
| 2 | 7.39 | 86% | 14% |
| 3 | 20.1 | 95% | 5% |
| 4 | 54.6 | 98% | 2% |

Each additional $v_e$ multiplies the mass ratio by $e$, and the last column, which is everything on the vehicle that isn't propellant, gets squeezed accordingly.

So where does the Earth put us? The best chemical engines, burning hydrogen and oxygen, reach $v_e \approx 4.5\,\text{km/s}$, and engines burning kerosene or methane reach 3.0 to 3.7 km/s. Reaching a low orbit costs about $9.4\,\text{km/s}$ of $\Delta v$ once the losses to gravity and drag are included. Divide one by the other and the Earth asks for a $\Delta v/v_e$ of about 2 to 3. That puts every orbital rocket in the rows of the table where 86 to 95% of the vehicle is propellant, and it's the answer to the question we started with. So the Saturn V wasn't wasteful. With chemical engines and a planet this size, something like nine tenths of any rocket that reaches orbit has to be propellant.

:::intuition[How little is left over]
The last column of the table has to hold the tanks, the engines, the structure, the guidance equipment and the payload. For comparison, a full soda can is about 95% drink by mass. So an orbital rocket has to be built about as lightly as a soda can, and it still has to survive several $g$ of acceleration, cryogenic propellants and supersonic airflow. If the Earth had the same density and twice the diameter, orbital speed would be twice as great, $\Delta v/v_e$ would exceed 4, and a chemical rocket to orbit would be very nearly impossible to build.
:::

```problem
id: propellant-for-dv
level: 2
params:
  dv: {range: [1500, 6000], step: 250}
  ve: {range: [2800, 4400], step: 100}
  mf: {range: [2, 30], step: 1}
derived:
  ratio: exp(dv / ve)
  m0: mf * ratio
  mp: m0 - mf
  mp_shown: sig(m0, 4) - mf
prompts:
  - |
    A spacecraft must end a maneuver with a mass of ${{mf}}\,\text{t}$ (dry mass plus payload). The maneuver requires $\Delta v = {{dv}}\,\text{m/s}$ and the engine's exhaust velocity is ${{ve}}\,\text{m/s}$. How much propellant must it burn?
  - |
    How many metric tons of propellant does a vehicle with a burnout mass of ${{mf}}\,\text{t}$ need to make a ${{dv}}\,\text{m/s}$ burn with an engine whose $v_e$ is ${{ve}}\,\text{m/s}$?
answer: mp
unit: t
hints:
  - Find the mass ratio first, from $m_0/m_f = e^{\Delta v/v_e}$.
  - The propellant is the difference between the starting mass and the burnout mass.
solution: |
  We know the mass at the end of the burn and want the mass at the start, so turn the rocket equation around to give the mass ratio:

  $$\frac{m_0}{m_f} = e^{\Delta v / v_e} = e^{ {{dv}} / {{ve}} } = {{ratio:5}}$$

  The vehicle has to start the burn that many times heavier than it ends it:

  $$m_0 = {{ratio:5}} \times {{mf}} \approx {{m0}}\,\text{t}$$

  and the propellant is whatever was there at the start and isn't at the end:

  $$m_p = m_0 - m_f = {{m0}} - {{mf}} = {{mp_shown}}\,\text{t}$$
```

```problem
id: mass-ratio-symbolic
type: expression
level: 1
vars: {dv: [500, 9000], ve: [2500, 4500]}
prompt: |
  Solve the rocket equation for the mass ratio $m_0/m_f$ in terms of the required $\Delta v$ (write it `dv`) and the exhaust velocity (write it `ve`).
answer: exp(dv / ve)
answerTex: e^{\Delta v / v_e}
solution: |
  Start from $\Delta v = v_e \ln(m_0/m_f)$. Divide both sides by $v_e$ to leave the logarithm on its own, then take the exponential of both sides to undo it:

  $$\ln\frac{m_0}{m_f} = \frac{\Delta v}{v_e} \qquad\Longrightarrow\qquad \frac{m_0}{m_f} = e^{\Delta v / v_e}$$
```

```problem
id: half-dv-propellant
level: 3
params:
  r: {range: [4, 12], step: 1}
derived:
  mid: 1 / sqrt(r)
  frac: (1 - mid) / (1 - 1 / r)
  pct: 100 * frac
prompt: |
  A stage has mass ratio ${{r}}$. At the moment it has gained exactly **half** of its total $\Delta v$, what percentage of its propellant has it burned?
answer: pct
unit: "%"
hints:
  - Half the $\Delta v$ means half the logarithm. What mass ratio has been reached at that moment?
  - Express both the propellant burned so far and the total propellant as fractions of $m_0$.
solution: |
  Half the $\Delta v$ means half the logarithm: $\ln(m_0/m) = \tfrac12 \ln({{r}})$. Halving a logarithm takes the square root of its argument, so at that moment $m_0/m = \sqrt{ {{r}} }$, which is to say $m = {{mid}}\,m_0$.

  Now write both amounts of propellant as fractions of $m_0$. Burned so far: $m_0 - m = (1 - {{mid}})\,m_0$.

  Total, over the whole burn: $m_0 - m_f = \left(1 - \tfrac{1}{ {{r}} }\right) m_0$.

  $$\frac{\text{burned}}{\text{total}} = \frac{1 - {{mid}}}{1 - 1/{{r}}} \approx {{frac:3}} = {{pct:3}}\,\%$$

  More than half the propellant goes into the first half of the $\Delta v$. Late in the burn the vehicle is light, so each kilogram of propellant buys more speed, and that's also why the acceleration climbs steeply just before engine cutoff.
```

## A real stage

:::example[A Falcon 9 second stage]
After the first stage has dropped away, the second stage of a Falcon 9 and its payload have approximately these properties:

- propellant: $107{,}500\,\text{kg}$
- dry stage: $4{,}000\,\text{kg}$
- payload: $15{,}000\,\text{kg}$
- vacuum exhaust velocity: $v_e \approx 3{,}413\,\text{m/s}$

How much $\Delta v$ can it deliver?

---

Let's guess before we calculate. Most of the stage is propellant, so the mass ratio will be well above $e$, and from the table we should expect about two exhaust velocities, some 6 to 7 km/s.

The equation is $\Delta v = v_e \ln(m_0/m_f)$, so we need the mass at each end of the burn. At ignition the stage carries everything:

$$m_0 = 107{,}500 + 4{,}000 + 15{,}000 = 126{,}500\,\text{kg}$$

At burnout the propellant is gone, but the dry stage and the payload are still there. This is the [[burnout-mass]]:

$$m_f = 4{,}000 + 15{,}000 = 19{,}000\,\text{kg}$$

Their ratio is the mass ratio,

$$\frac{m_0}{m_f} = \frac{126{,}500}{19{,}000} = 6.66$$

and now the logarithm of that, times $v_e$, is the $\Delta v$:

$$\Delta v = 3{,}413 \times \ln(6.66) = 3{,}413 \times 1.896 \approx 6{,}470\,\text{m/s}$$

That's inside the guess. It also fits the job the stage has to do. The first stage hands over at roughly $2.3\,\text{km/s}$, having already paid most of the losses to gravity and drag, and a low orbit requires about $7.8\,\text{km/s}$ of actual speed, so a second stage worth about $6.5\,\text{km/s}$ can finish the ascent with a little to spare.

Did you notice where the payload went? It was counted in both $m_0$ and $m_f$. A heavier payload adds the same amount to both. That's a small change to the big mass and a large one to the small mass, so the mass ratio falls, and that's why the performance of an upper stage is so sensitive to what it carries.
:::

The table leaves us with a question. A mass ratio of 20 would reach orbit in one piece, so why is no launch vehicle built as a single stage with that ratio? The trouble is that the tanks and engines needed to hold and burn that much propellant weigh more than the 5% of the vehicle that would be left for them. The way out is to throw tanks and engines away during the flight, as soon as they're empty, so that the propellant still on board no longer has to accelerate them. That's [staging](lesson:staging), which gets a lesson of its own later, and it's why launch vehicles are built in sections.

:::recap
- Conservation of momentum for one small ejection gives $m\,dv = -v_e\,dm$: the speed gained depends on the fraction of the mass that is thrown.
- Integrating over a burn gives $\Delta v = v_e \ln(m_0/m_f)$.
- Thrust and burn time do not appear. In free space only the exhaust velocity and the mass ratio matter.
- Inverted, $m_0/m_f = e^{\Delta v/v_e}$: each additional $v_e$ of speed multiplies the required mass ratio by $e$.
- Reaching Earth orbit needs $\Delta v/v_e$ of 2 to 3, which is why launch vehicles are 86 to 95% propellant.
:::

```problem
id: stage-with-payload
level: 2
params:
  mp: {range: [20, 120], step: 5}
  ms: {range: [2, 8], step: 0.5}
  ml: {range: [1, 12], step: 0.5}
  ve: {range: [2900, 4400], step: 100}
derived:
  m0: mp + ms + ml
  mf: ms + ml
  ratio: m0 / mf
  dv: ve * ln(ratio)
prompt: |
  A stage carries ${{mp}}\,\text{t}$ of propellant. Its dry mass (tanks, engine, structure) is ${{ms}}\,\text{t}$ and it carries a payload of ${{ml}}\,\text{t}$. With $v_e = {{ve}}\,\text{m/s}$, what $\Delta v$ can it give the payload?
answer: dv
unit: m/s
hint: The payload rides along for the whole burn, so it belongs in both $m_0$ and $m_f$.
solution: |
  We need the mass at each end of the burn. At ignition the stage carries everything: $m_0 = {{mp}} + {{ms}} + {{ml}} = {{m0}}\,\text{t}$.

  At burnout the propellant is gone, and the dry stage and the payload are still there: $m_f = {{ms}} + {{ml}} = {{mf}}\,\text{t}$.

  Take the ratio of the two, and then the rocket equation gives the $\Delta v$:

  $$\frac{m_0}{m_f} = \frac{ {{m0}} }{ {{mf}} } = {{ratio}} \qquad\Longrightarrow\qquad \Delta v = {{ve}} \times \ln\!\left(\frac{ {{m0}} }{ {{mf}} }\right) = {{dv}}\,\text{m/s}$$
```
