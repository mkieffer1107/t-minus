---
id: thrust
title: Where Thrust Comes From
summary: What a rocket pushes against, and the thrust equation that says so, worked out from a box drawn around the engine, as momentum thrust plus a pressure term.
minutes: 90
prereqs:
  - momentum-impulse
  - fluids
  - anatomy-of-a-rocket
exercises:
  - momentum-impulse
  - fluids
  - newtons-laws
objectives:
  - Draw a control volume, derive the thrust equation from it, and use the same bookkeeping on other hardware
  - Separate momentum thrust from pressure thrust and compute each
  - Explain why an engine's thrust rises as it climbs out of the atmosphere, and predict by how much
  - Define effective exhaust velocity and use $F = \dot m\,v_e$ to size a burn or a set of engines
practice:
  - stand-in-the-desert
  - feedline-elbow
  - burn-duration
  - short-or-long-bell
  - how-many-engines
  - load-cell-zero
  - thrust-is-up
terms:
  - thrust
  - momentum-thrust
  - pressure-thrust
  - effective-exhaust-velocity
  - control-volume
  - exit-pressure
notes: 'F = mdot v_e + (p_e - p_a) A_e. Use Merlin 1D sea-level vs vacuum thrust (845 → 914 kN) as the worked
  example. Widget: engine with ambient-pressure slider showing the two thrust terms. Address "what does it
  push against?" directly. AUTHOR NOTE: v_e is reserved course-wide for the EFFECTIVE exhaust velocity
  (F/mdot), so the gas speed at the exit plane is written v_exit here and in the nozzle lessons. Widget
  thrust-terms (altitude slider → ambient pressure).'
---

In January 1920 the *New York Times* made fun of Robert Goddard for suggesting that a rocket could reach the Moon. A rocket, the editorial explained, needs "something better than a vacuum against which to react", and Professor Goddard seemed to lack "the knowledge ladled out daily in high schools". The paper printed a correction on 17 July 1969, the day after Apollo 11 left for the Moon.

It's easy to laugh at now, but the question behind it is a fair one. A swimmer pushes on the water and a car pushes on the road, so what does a rocket push on, out where there's nothing? Before we work it out, here's a piece of evidence. Engine makers quote the [[thrust]] of an engine twice, once for the launch pad and once for space. These are the Merlin 1D, the first-stage engine of the Falcon 9, and the RS-25 of the Space Shuttle (the RS-25 figures are rounder because they're approximate):

| Engine | Thrust at sea level | Thrust in vacuum |
|:--|:--:|:--:|
| Merlin 1D | 845 kN | 914 kN |
| RS-25 | 1.9 MN | 2.3 MN |

Take the air away and the thrust goes up. So the editorial had the physics backward: whatever the engine is pushing on, it isn't the air, and the air seems if anything to be in the way. Both columns of that table come out of one short expression for the thrust. We can get it from the conservation of momentum and the pressure of a gas, and once we have it we'll be able to say exactly what a rocket pushes against.

## The momentum of the exhaust

Start with what an engine does that you can see: it throws gas out of the back, a lot of it, very fast. That gas was riding along with the vehicle a moment ago, and now it's leaving at a few kilometers per second, so its [[momentum]] has changed. And a force is a rate of change of momentum, which is how we put Newton's second law in [momentum and impulse](lesson:momentum-impulse). So let's count the momentum.

Say the engine burns a mass $\dot m$ of propellant every second (that's the [[mass-flow-rate]], in kg/s) and throws it backward at a speed $v_\text{exit}$ relative to the engine. Each second, then, $\dot m$ kilograms of gas go from no speed relative to the engine to $v_\text{exit}$, and the exhaust gains backward momentum at the rate $\dot m\,v_\text{exit}$. Something has to be pushing the gas backward that hard, and the only thing touching it is the engine. By Newton's third law the gas pushes the engine forward just as hard:

$$F \approx \dot m\,v_\text{exit}$$

This is called the [[momentum-thrust]]. I've written $\approx$ because it isn't quite the whole thrust, but in a real engine it's most of it.

:::think
A Merlin 1D burns about 300 kg of propellant per second, and the exhaust leaves its nozzle at roughly 2.9 km/s. Estimate the thrust. And to get a feel for the size of it, what mass could that force hold up against the Earth's gravity?

---

$$F \approx 300\,\text{kg/s} \times 2{,}900\,\text{m/s} = 870{,}000\,\text{N} = 870\,\text{kN}$$

Divide by $g_0 \approx 9.8\,\text{m/s}^2$ and that's the weight of about 89 metric tons, from an engine whose own mass is roughly half a metric ton.

Now look back at the table. Our estimate lands between the two published figures, 845 and 914 kN, so one line of physics has gotten us to within a few percent. The rest of the lesson is about those few percent.
:::

We can already answer the editorial. The engine pushes on the exhaust and the exhaust pushes back on the engine, and that's the whole transaction. Nothing outside the vehicle has to take part in it.

:::intuition[What it pushes against]
If you'd like to see where the push actually lands on the hardware, picture the combustion chamber as a sealed box full of gas at high pressure. The gas presses on every wall, the forces on opposite walls cancel, and the box stays where it is. Now cut a hole in the back wall. The front wall still feels the gas pressing forward, but the patch of back wall that used to balance it is gone, so the box is driven forward by its own contents while the escaping gas is driven backward. The rocket and its exhaust push on each other, and no outside medium is needed.
:::

```problem
id: momentum-thrust
level: 1
quick: true
params:
  mdot: {range: [40, 600], step: 10}
  v: {range: [2200, 3400], step: 50}
derived:
  FN: mdot * v
  F: FN / 1000
prompts:
  - |
    An engine throws out ${{mdot}}\,\text{kg/s}$ of exhaust at ${{v}}\,\text{m/s}$ relative to itself. Ignoring any pressure effects, what thrust does it produce?
  - |
    Exhaust leaves an engine at ${{v}}\,\text{m/s}$ and the propellant flow is ${{mdot}}\,\text{kg/s}$. What is the momentum thrust?
answer: F
unit: kN
hint: Thrust is the momentum the exhaust is given each second. Give the answer in kilonewtons.
solution: |
  Every second, ${{mdot}}\,\text{kg}$ of gas goes from rest (relative to the engine) to ${{v}}\,\text{m/s}$. The momentum it picks up in that second is the thrust:

  $$F = \dot m\,v_\text{exit} = {{mdot}} \times {{v}} = {{FN}}\,\text{N} = {{F}}\,\text{kN}$$
```

## The control volume

That estimate took one line, and it can't tell 845 from 914. To make it exact we have to keep track of pressure as well as momentum, and there's a standard tool for doing that with any machine that has fluid running through it. It's called a [[control-volume]]. We draw an imaginary closed surface around the engine, a box, and we agree not to look inside it. All we keep track of is what crosses the surface and what forces act on it from outside.

That may sound like throwing information away, and it is, on purpose. What goes on inside a combustion chamber is very complicated, and the box lets us get the thrust without knowing any of it.

Let's bolt the engine to a test stand and draw the box so that it wraps the whole engine, tanks and all, and cuts straight across the nozzle exit. While the engine runs steadily, the momentum of whatever is inside the box isn't changing from one second to the next. So any net force on the box can only be going into the momentum of what flows through it, and Newton's second law takes a simple form:

$$\text{net force on the box} = \text{momentum out per second} - \text{momentum in per second}$$

The right-hand side is quick. Only one thing crosses the surface, and that's the exhaust. It leaves through the exit plane, whose area we'll call $A_e$, and it carries momentum backward at the rate $\dot m\,v_\text{exit}$, the quantity we counted in the last section. The propellant comes from tanks inside the box, so nothing enters.

Now the left-hand side. I'm going to take *backward* as the positive direction, since that's the way the momentum is going, and two kinds of force act on the box.

The first comes from the stand. The engine pushes forward on the stand with the thrust $F$, which is the thing we're after, so the stand pushes backward on the engine with a force $+F$.

The second is pressure. The surrounding air presses inward on the box with the ambient pressure $p_a$ everywhere except on the exit plane. There the box's surface runs through the exhaust, and the exhaust has a pressure of its own, the [[exit-pressure]] $p_e$, which needn't be the same as the air's.

::figure[The control volume wraps the engine and cuts across the nozzle exit. The stand pushes the engine backward with $F$, the air presses inward on every face except the exit plane, the exhaust presses on the exit plane with $p_e$, and momentum leaves through that plane at the rate $\dot m\,v_\text{exit}$.]{src="figures/thrust-control-volume.svg" alt="A rocket engine bolted to a test stand, with a dashed control volume drawn around it that cuts straight across the nozzle exit. Ambient pressure presses inward on every face except the exit plane, where the exhaust pressure acts; the stand pushes the engine backward with the thrust F; the exhaust carries momentum out through the exit plane."}

Everything we need is in that figure. Whatever happens inside the dashed line, the combustion included, stays out of the bookkeeping, and only the arrows that cross the line or press on it count. The stand's arrow is simple. The pressure arrows look like a nuisance, because there's one on every face, and adding them up is the one step in this derivation that takes some thought.

:::think
A closed surface with the same pressure on every face feels no net force. (If it did, a sealed box sitting in still air would accelerate away by itself.) Our box has $p_a$ on every face except the exit plane, where the pressure is $p_e$. Find the net pressure force on the box, and give it the sign that goes with counting backward as positive.

```formula
lhs: \text{net pressure force}
answer: -(pe - pa) * Ae
vars: [pe, pa, Ae]
symbols: {pe: p_e, pa: p_a, Ae: A_e}
catch:
  - answer: (pe - pa) * Ae
    say: The size is right. Pressure pushes inward, and this is the back face. Which way is inward there, and which way did we call positive?
  - answer: -pe * Ae
    say: That's the push of the exhaust alone. If the exhaust had exactly the pressure of the air, the box would feel nothing, and this says it would.
  - answer: pa * Ae
    say: That would be right if there were a vacuum at the exit plane. The exhaust has a pressure too.
```

---

Split the real pressure into two layers. The first is $p_a$ spread over the whole closed surface, exit plane included. The second is whatever is left over, and that's an extra $(p_e - p_a)$ on the exit plane alone. Add the two layers and you get back exactly the pressures we started with.

The first layer is the same on every face, so it pushes inward equally from all sides and cancels itself. The second layer acts only on the exit plane, of area $A_e$, and it pushes inward there. On the back face of the box, inward means *forward*. So

$$\text{net pressure force} = -(p_e - p_a)\,A_e$$

with the minus sign because we took backward as positive. If the exhaust reaches the exit at a higher pressure than the air around it, the box gets an extra push forward. If it arrives at a lower pressure, the air wins and pushes the box backward.
:::

The drawing below shows the same split.

::figure[Splitting the pressure in two. The uniform ambient layer cancels itself on a closed surface, so only the excess $p_e - p_a$ on the exit plane is left to push the box.]{src="figures/thrust-pressure-split.svg" alt="The pressure on the control volume split into two layers. The actual pressures, ambient on every face and exhaust pressure on the exit face, equal a uniform ambient pressure on every face, which gives no net force, plus an extra exhaust-minus-ambient pressure on the exit face alone, which pushes the box forward."}

```problem
id: feedline-elbow
level: 2
params:
  d: {range: [160, 240], step: 10}
  mdot: {range: [120, 300], step: 10}
  p: {range: [250, 500], step: 25}
derived:
  A: pi * (d / 1000)^2 / 4
  v: mdot / (1141 * A)
  pA: p * A
  mv: mdot * v / 1000
  leg: pA + mv
  tot: sqrt(2) * leg
  pct: 100 * pA / leg
require: [v > 4, v < 10]
prompt: |
  A control volume works on more than engines. Just above an engine, the liquid oxygen line turns through a right angle, and brackets hold the bend in place. The flexible joints on either side of it pass no force along the pipe, so the brackets have to do all the holding.

  The pipe has the same cross-section $A$ before and after the bend. The liquid has density $\rho$, moves at speed $v$, and is at a pressure $p$ above the air outside. Leave out its weight and the friction, so that $v$ and $p$ are the same on both sides of the bend.
steps:
  - ask: |
      Look only along the direction the liquid comes in. How hard must the brackets push back against it in that direction?
    lhs: F_\text{in}
    answer: p * A + rho * A * v^2
    vars: [p, A, rho, v]
    symbols: {rho: \rho}
    catch:
      - {answer: rho * A * v^2, say: "That stops the liquid's motion in this direction. Something else presses on the box where it cuts the pipe."}
      - {answer: p * A, say: "That holds the bend when the liquid is standing still. What happens to the momentum it brings in once it's moving?"}
      - {answer: rho * A * v^2 - p * A, say: "The liquid outside your box presses on the cut. Does that push the bend the same way as the arriving momentum does, or the opposite way?"}
      - {answer: p * A - rho * A * v^2, say: "Stopping the incoming liquid takes a push against the flow. Is the pressure on the cut making that easier, or harder?"}
      - {answer: p * A + rho * A * v, say: "Check the units of the second term. It's a mass flow so far, and you want the momentum it carries."}
    hints:
      - Draw the box around the bend, cutting the pipe squarely before it and after it. What crosses the first cut, and what presses on it?
      - The liquid leaves sideways, so it carries no momentum out in this direction.
    solution: |
      Put the box around the bend, cutting the pipe before it and after it. In the incoming direction, momentum arrives at the rate $\dot m\,v = \rho A v^2$ and none leaves, because the liquid goes out sideways. So the net force on the box has to be $\rho A v^2$, pointing back against the flow.

      The pressure doesn't help. The liquid upstream presses on the cut with $pA$, along the flow. (The air presses everywhere, and it cancels as it did for the engine, so only the excess $p$ counts.) The brackets have to hold that off as well:

      $$F_\text{in} = pA + \rho A v^2$$
  - ask: |
      The line is ${{d}}\,\text{mm}$ across inside and carries ${{mdot}}\,\text{kg/s}$ of liquid oxygen ($1{,}141\,\text{kg/m}^3$) at ${{p}}\,\text{kPa}$ above the outside air. What's the size of the whole force on the brackets?
    answer: tot
    unit: kN
    hints:
      - The flow and the size of the line give the speed.
      - What happens in the outgoing direction? Do the same bookkeeping there, and remember the two directions are at right angles.
    solution: |
      The cross-section is ${{A}}\,\text{m}^2$, so the liquid moves at $v = \dot m/(\rho A) = {{v}}\,\text{m/s}$. In the incoming direction the brackets hold

      $$pA + \dot m\,v = {{pA}} + {{mv}} \approx {{leg}}\,\text{kN}$$

      Going out, it's the same story turned around: momentum has to be given to the liquid at the same rate, and the pressure on the second cut presses back on the bend just as hard. So there's another ${{leg}}\,\text{kN}$ at right angles to the first, and the two together make $\sqrt2 \times {{leg}} \approx {{tot}}\,\text{kN}$, along the diagonal of the bend.
  - ask: |
      Before the engine starts, the valve below the bend is shut and the liquid stands still at the same pressure. What percentage of the running load are the brackets already carrying?
    answer: pct
    unit: "%"
    hints:
      - Which of the two terms has the speed in it?
    solution: |
      Only the momentum term needs a flow. The pressure is there from the moment the tank is pressurized:

      $$\frac{pA}{pA + \dot m\,v} = \frac{ {{pA}} }{ {{leg}} } \approx {{pct:3}}\,\%$$

      So most of the load is on the brackets before anything moves. In the high-pressure lines after a pump the share is larger still.
```

## The thrust equation

Now we have all the pieces. The net force on the box is made of two parts, the stand's push and the pressure force you've just found, and together they have to equal the momentum that leaves each second.

:::think
Write that down as an equation, with backward positive as before, and solve it for the thrust $F$.

```formula
lhs: F
answer: mdot * vx + (pe - pa) * Ae
vars: [mdot, vx, pe, pa, Ae]
symbols: {mdot: \dot m, vx: 'v_\text{exit}', pe: p_e, pa: p_a, Ae: A_e}
catch:
  - answer: mdot * vx - (pe - pa) * Ae
    say: Check it on a case. If the exhaust leaves at a higher pressure than the air, should the engine push harder or less hard? The sign got lost on the way across the equals sign.
  - answer: mdot * vx
    say: That's the momentum alone, the estimate we started with. The pressure force belongs in the balance too.
```

---

The stand pushes with $+F$ and the pressures with $-(p_e - p_a)A_e$, so

$$F - (p_e - p_a)\,A_e = \dot m\,v_\text{exit}$$

Add $(p_e - p_a)A_e$ to both sides to get the thrust by itself:

$$F = \dot m\,v_\text{exit} + (p_e - p_a)\,A_e$$
:::

That's what the whole lesson has been heading for.

:::key[The thrust equation]
$$F = \dot m\,v_\text{exit} + (p_e - p_a)\,A_e$$

$\dot m$ is the propellant mass flow, $v_\text{exit}$ the speed of the gas at the nozzle exit relative to the engine, $p_e$ the gas pressure there, $p_a$ the ambient pressure and $A_e$ the exit area.
:::

Let's say it back a term at a time. The first term is the momentum thrust we estimated at the start. It grows with the mass thrown per second and with the speed it's thrown at. The second term is new, and it's called the [[pressure-thrust]]. The exhaust hasn't dropped to zero pressure by the time it leaves, and whatever pressure it has in excess of the surroundings pushes on the exit area the way a gas pushes on a piston.

It's worth looking at what's missing from it too. The vehicle's speed isn't there. We derived this on a test stand, but nothing would change in flight, because a rocket carries everything it throws and nothing enters the box from outside. A jet engine takes in air, so its box does have momentum coming in, and that has to be subtracted.

And the atmosphere shows up exactly once, as $p_a$ with a minus sign in front of it. So ambient pressure can take thrust away from a rocket and it can never add any. That's the editorial answered a second time, and now with the sign of the effect.

```problem
id: thrust-equation
level: 1
cases:
  - {where: at sea level, pa: 101.3}
  - {where: at 5 km altitude, pa: 54.0}
  - {where: at 10 km altitude, pa: 26.5}
  - {where: at 20 km altitude, pa: 5.5}
  - {where: in vacuum, pa: 0}
params:
  mdot: {range: [100, 500], step: 20}
  v: {range: [2400, 3200], step: 50}
  pe: {range: [40, 120], step: 5}
  Ae: {range: [0.4, 1.6], step: 0.1}
derived:
  Fm: mdot * v / 1000
  dp: pe - pa
  Fp: dp * Ae
  F: Fm + Fp
prompts:
  - |
    An engine runs {{where}}, where the ambient pressure is ${{pa}}\,\text{kPa}$. Its mass flow is ${{mdot}}\,\text{kg/s}$, the exhaust leaves at ${{v}}\,\text{m/s}$ with a pressure of ${{pe}}\,\text{kPa}$, and the nozzle exit area is ${{Ae}}\,\text{m}^2$. What is the thrust?
  - |
    Find the thrust of an engine with $\dot m = {{mdot}}\,\text{kg/s}$, $v_\text{exit} = {{v}}\,\text{m/s}$, $p_e = {{pe}}\,\text{kPa}$ and $A_e = {{Ae}}\,\text{m}^2$, operating {{where}} ($p_a = {{pa}}\,\text{kPa}$).
answer: F
unit: kN
hints:
  - Work out the momentum thrust and the pressure thrust separately, then add them.
  - A pressure in kPa times an area in m² is a force in kN.
solution: |
  The thrust equation, $F = \dot m\,v_\text{exit} + (p_e - p_a)A_e$, has two terms, so let's work them out one at a time. The momentum thrust comes first. The product $\dot m\,v_\text{exit}$ is in newtons, and dividing by 1,000 puts it in kilonewtons:

  $$\dot m\,v_\text{exit} = {{mdot}} \times {{v}} / 1{,}000 = {{Fm}}\,\text{kN}$$

  For the pressure thrust we need the difference between the exhaust pressure and the ambient pressure, which is ${{pe}} - {{pa}} = {{dp}}\,\text{kPa}$. It acts on the exit area of ${{Ae}}\,\text{m}^2$, and kilopascals times square meters gives kilonewtons directly:

  $$(p_e - p_a)\,A_e = {{dp}} \times {{Ae}} = {{Fp}}\,\text{kN}$$

  Now add the two:

  $$F = {{Fm}} + ({{Fp}}) = {{F}}\,\text{kN}$$

  The pressure term is the smaller of the two, often only a few percent of the total, and it's negative whenever the exhaust leaves at less than ambient pressure.
```

```problem
id: pushes-against
type: self
level: 1
prompts:
  - |
    The 1920 editorial claimed that a rocket can't work in space because it has nothing to push against. In two or three sentences, say what a rocket actually pushes against and what the atmosphere does to its thrust.
  - |
    A friend says: "At liftoff the exhaust pushes against the ground, and after that against the air. That is why rockets need such a big flame." In two or three sentences, correct this using the thrust equation.
rubric:
  - The rocket pushes against its own exhaust; engine and gas exert equal and opposite forces on each other (momentum conservation)
  - No outside medium is needed, so the engine works in vacuum
  - Ambient pressure appears in the thrust equation only as $-p_a A_e$, so the atmosphere *reduces* thrust
  - (Bonus) Thrust is therefore highest in vacuum
solution: |
  A rocket pushes against its own exhaust. The engine forces gas backward, and by Newton's third law the gas forces the engine forward. The momentum the exhaust carries away each second, $\dot m\,v_\text{exit}$, is most of the thrust, and nothing outside the vehicle takes part.

  As for the atmosphere, look at where it appears in the thrust equation, $F = \dot m\,v_\text{exit} + (p_e - p_a)A_e$. It's there only as the term $-p_a A_e$. Ambient pressure presses on the engine from every side except the exit, and all that does is take thrust away. So a rocket engine works *best* in vacuum.
```

## Why thrust rises with altitude

We started with two ratings for one engine and an estimate that fell between them. Now we have what should account for both,

$$F = \dot m\,v_\text{exit} + (p_e - p_a)\,A_e$$

so let's try it on the Merlin. We can do better than check it, in fact. With the two published numbers we can work out things about the engine that nobody has told us, and the first is the size of its nozzle.

Both ratings belong to the same engine, burning the same propellant at the same rate, so what's different between them? Only the air outside. The ambient pressure $p_a$ is $101{,}325\,\text{Pa}$ at sea level and zero in vacuum.

You might wonder whether the gas inside the nozzle notices the change and adjusts. It doesn't. The gas in the nozzle is supersonic, and a supersonic flow can't respond to conditions downstream of it (we'll see why in [the de Laval nozzle](lesson:nozzle-flow)). So $\dot m$, $v_\text{exit}$ and $p_e$ are the same in both ratings.

:::think
Call the two ratings $F_\text{vac}$ and $F_\text{SL}$, and let $p_a$ be the pressure at sea level. What's the area of the nozzle exit?

```formula
lhs: A_e
answer: (Fvac - Fsl) / pa
vars: [Fvac, Fsl, pa]
symbols: {Fvac: 'F_\text{vac}', Fsl: 'F_\text{SL}', pa: p_a}
catch:
  - answer: (Fsl - Fvac) / pa
    say: An area can't come out negative. Which of the two thrusts is the bigger?
  - answer: Fvac / pa
    say: Only part of the vacuum thrust has anything to do with the air. Write the thrust equation once for each rating and compare them.
```

---

Write the thrust down twice, once for vacuum and once for sea level,

$$F_\text{vac} = \dot m\,v_\text{exit} + p_e A_e, \qquad F_\text{SL} = \dot m\,v_\text{exit} + (p_e - p_a)\,A_e$$

and subtract the second from the first. Everything we don't know cancels, and only the ambient term is left:

$$F_\text{vac} - F_\text{SL} = p_a A_e \qquad\Longrightarrow\qquad A_e = \frac{F_\text{vac} - F_\text{SL}}{p_a}$$
:::

:::example[Reverse-engineering a Merlin]
A Merlin 1D is rated at $845\,\text{kN}$ at sea level and $914\,\text{kN}$ in vacuum, at the same propellant flow of about $300\,\text{kg/s}$.

1. How large is the nozzle exit?
2. The exit pressure isn't published, but ideal-nozzle theory puts it near $0.7\,\text{bar}$ $(70\,\text{kPa})$. Split the thrust into its momentum and pressure parts, in vacuum and at sea level.

---

**Step 1: the exit area.** The two ratings differ only by what the air takes off, so their difference gives the area:

$$A_e = \frac{F_\text{vac} - F_\text{SL}}{p_a} = \frac{914{,}000 - 845{,}000}{101{,}325} = 0.68\,\text{m}^2$$

That's a circle $0.93\,\text{m}$ across, which is about the size of the real engine's bell. We've measured a nozzle from two lines of a data sheet.

**Step 2: vacuum.** With $p_a = 0$ the pressure thrust is $p_e A_e = 70{,}000 \times 0.68 \approx 48{,}000\,\text{N} = 48\,\text{kN}$. The rest of the 914 has to be momentum thrust, $914 - 48 = 866\,\text{kN}$. Divide that by the mass flow and we get the speed of the gas at the exit, $866{,}000 / 300 \approx 2{,}890\,\text{m/s}$, which is the 2.9 km/s we used for the first estimate.

**Step 3: sea level.** The momentum thrust is still $866\,\text{kN}$, since nothing inside the nozzle has changed. The pressure thrust is now

$$(p_e - p_a)\,A_e = (70{,}000 - 101{,}325) \times 0.68 \approx -21{,}000\,\text{N} = -21\,\text{kN}$$

and the total is $866 - 21 = 845\,\text{kN}$, the rated figure.

Look at the sign of that pressure term. At sea level it's *negative*, because the exhaust leaves at a lower pressure than the air around it, and the air is pushing the engine back. That looks like a design mistake, and it isn't one. The designers chose it deliberately, and [nozzle performance](lesson:nozzle-performance) explains why.
:::

Here is the same engine, with the same numbers, and a slider that takes it up from the pad. As you climb, watch the two terms. The momentum thrust doesn't move, and the pressure thrust goes from about $-21\,\text{kN}$ through zero to about $+48\,\text{kN}$.

::widget{name="thrust-terms"}

Nothing in that subtraction was special to the Merlin, or to sea level. It works for any engine whose nozzle flows full (the exhaust fills it all the way to the exit plane), and at any ambient pressure $p_a$: the difference between the thrust in vacuum and the thrust in that air is $p_a A_e$.

:::rule[From sea level to vacuum]
$$F(p_a) = F_\text{vac} - p_a A_e$$

Thrust falls linearly with ambient pressure, by about $101\,\text{kN}$ for every square meter of exit area at sea level. Air pressure roughly halves with every 5.5 km of altitude, so nearly all of the gain arrives in the first 20 km. An engine's vacuum thrust is always its highest.
:::

```problem
id: exit-diameter-from-ratings
level: 2
params:
  De: {range: [0.6, 2.4], step: 0.1}
  Fsl: {range: [400, 2400], step: 50}
derived:
  Fvac: round(Fsl + 101.325 * pi * De^2 / 4)
  dF: Fvac - Fsl
  Ae: dF / 101.325
  D: sqrt(4 * Ae / pi)
require: dF < 0.3 * Fsl
prompt: |
  An engine is rated at ${{Fsl}}\,\text{kN}$ at sea level and ${{Fvac}}\,\text{kN}$ in vacuum, at the same propellant flow. Estimate the diameter of its nozzle exit. (Sea-level pressure is $101.325\,\text{kPa}$.)
answer: D
unit: m
tolerance: 0.03
hints:
  - Between the two ratings only $p_a$ changes. Subtract one thrust equation from the other.
  - $F_\text{vac} - F_\text{SL} = p_a A_e$. Then turn the area into a diameter.
solution: |
  This is what we did to the Merlin. The mass flow, the exit speed and the exit pressure are the same in both ratings, so in $F = \dot m\,v_\text{exit} + (p_e - p_a)A_e$ the whole difference between them comes from the ambient-pressure term. Subtract the sea-level thrust from the vacuum thrust and solve for the area:

  $$F_\text{vac} - F_\text{SL} = p_a A_e \qquad\Longrightarrow\qquad A_e = \frac{ {{Fvac}} - {{Fsl}} }{101.325} = \frac{ {{dF}} }{101.325} = {{Ae:3}}\,\text{m}^2$$

  (Kilonewtons divided by kilopascals gives square meters.) The exit is a circle, so $A_e = \pi D^2/4$, and turning that around gives the diameter:

  $$D = \sqrt{\frac{4 A_e}{\pi}} \approx {{D:3}}\,\text{m}$$
```

```problem
id: thrust-vs-ambient
type: expression
level: 2
vars: {Fvac: [400000, 2000000], pa: [0, 100000], Ae: [0.3, 3]}
prompt: |
  An engine produces a thrust $F_\text{vac}$ in vacuum and has a nozzle exit area $A_e$. Write its thrust when the ambient pressure is $p_a$, assuming the flow inside the nozzle is unchanged.
lhs: F
symbols: {Fvac: 'F_\text{vac}', pa: p_a, Ae: A_e}
catch:
  - answer: Fvac + pa * Ae
    say: That makes the engine stronger in thick air. Which way does the air push on it?
answer: Fvac - pa * Ae
answerTex: F_\text{vac} - p_a A_e
solution: |
  In vacuum the ambient pressure is zero, so $F_\text{vac} = \dot m\,v_\text{exit} + p_e A_e$. Bring in an ambient pressure $p_a$ and the pressure term becomes $(p_e - p_a)A_e$, while nothing else changes:

  $$F = \dot m\,v_\text{exit} + (p_e - p_a)A_e = F_\text{vac} - p_a A_e$$

  What's lost is the ambient pressure times the exit area, so a larger nozzle exit pays a larger penalty at sea level.
```

```problem
id: throttled-at-sea-level
level: 3
params:
  mdot: {range: [200, 400], step: 20}
  v: {range: [2700, 3100], step: 50}
  pe: {range: [60, 90], step: 5}
  Ae: {range: [0.5, 1.1], step: 0.1}
  x: {range: [50, 80], step: 5}
derived:
  Fm: mdot * v / 1000
  Ffull: Fm + (pe - 101.3) * Ae
  f: x / 100
  Fmt: f * Fm
  pet: f * pe
  Fthr: Fmt + (pet - 101.3) * Ae
  pct: 100 * Fthr / Ffull
prompt: |
  At full throttle an engine has $\dot m = {{mdot}}\,\text{kg/s}$, $v_\text{exit} = {{v}}\,\text{m/s}$, $p_e = {{pe}}\,\text{kPa}$ and $A_e = {{Ae}}\,\text{m}^2$. It is throttled to ${{x}}\,\%$ of its full mass flow **at sea level** ($p_a = 101.3\,\text{kPa}$).

  Throttling leaves the exit speed essentially unchanged, and the exit pressure falls in proportion to the mass flow. What is the throttled thrust, as a percentage of the full-throttle sea-level thrust?
answer: pct
unit: "%"
hints:
  - Find the full-throttle sea-level thrust first, with both terms.
  - At the reduced setting the momentum thrust and $p_e$ both scale with the throttle fraction. The penalty $p_a A_e$ doesn't scale at all.
solution: |
  You might guess ${{x}}\,\%$, the same as the throttle setting. Let's see. We need the thrust $F = \dot m\,v_\text{exit} + (p_e - p_a)A_e$ twice, once at each setting.

  **Full throttle.** The momentum thrust is $\dot m\,v_\text{exit}$, divided by 1,000 to put it in kilonewtons, and the pressure term is in kilonewtons already:

  $$F = {{mdot}} \times {{v}}/1{,}000 + ({{pe}} - 101.3) \times {{Ae}} = {{Fm}} + ({{pe}} - 101.3) \times {{Ae}} = {{Ffull}}\,\text{kN}$$

  **Throttled to ${{x}}\,\%$.** The exit speed stays put and the mass flow drops, so the momentum thrust scales down to ${{f}} \times {{Fm}} = {{Fmt}}\,\text{kN}$. The exit pressure scales down with it, to ${{f}} \times {{pe}} = {{pet}}\,\text{kPa}$. But the air outside hasn't changed, so the ambient pressure is still 101.3 kPa:

  $$F = {{Fmt}} + ({{pet}} - 101.3) \times {{Ae}} \approx {{Fthr}}\,\text{kN}$$

  Now divide one by the other:

  $$\frac{F_\text{throttled}}{F_\text{full}} = \frac{ {{Fthr}} }{ {{Ffull}} } \approx {{pct:3}}\,\%$$

  So the thrust falls further than the throttle setting. The reason is that the atmosphere's penalty $p_a A_e$ doesn't throttle down with the engine. That makes deep throttling near the ground expensive, which matters for landing burns.
```

```problem
id: stand-in-the-desert
level: 1
params:
  D: {range: [0.9, 1.4], step: 0.05}
  Fc: {range: [700, 1200], step: 10}
  ps: {range: [83, 87], step: 0.5}
  m: {range: [-14, 14], step: 1}
derived:
  A: pi * D^2 / 4
  dp: 101.3 - ps
  corr: dp * A
  Fs: round(Fc + m + corr)
  Fsl: Fs - corr
  margin: Fsl - Fc
require: abs(margin) > 2.5
prompt: |
  This one is half done, and you finish it.

  An engine is sold on a promise of at least ${{Fc}}\,\text{kN}$ at sea level. The stand it's tested on is in the New Mexico desert, about $1{,}500\,\text{m}$ up, where the air pressure on the day was ${{ps}}\,\text{kPa}$. It read ${{Fs}}\,\text{kN}$. The nozzle flowed full, and its exit is ${{D}}\,\text{m}$ across.

  **First,** the exit area is $\pi D^2/4 = {{A}}\,\text{m}^2$.

  **Second,** the engine itself behaves the same in both places. Only the air is different: at sea level its pressure is $101.3\,\text{kPa}$, which is ${{dp}}\,\text{kPa}$ more than at the stand.

  **Third,** find the thrust the engine would give at sea level. By how much does it beat the promise? Make your answer negative if it falls short.
answer: margin
unit: kN
abs: 1
hints:
  - Will the engine push harder at sea level than it did in the desert, or less hard?
  - The extra pressure acts on the exit area. Kilopascals times square meters are kilonewtons.
solution: |
  Thicker air takes more off the thrust. The extra ${{dp}}\,\text{kPa}$ acts on an exit of ${{A}}\,\text{m}^2$, so at sea level the engine gives up another ${{dp}} \times {{A}} \approx {{corr}}\,\text{kN}$:

  $$F_\text{SL} = {{Fs}} - {{corr}} \approx {{Fsl}}\,\text{kN}$$

  Against the promised ${{Fc}}\,\text{kN}$ that's a margin of ${{margin:.1f}}\,\text{kN}$. Take the stand's reading as it is and you'd flatter the engine by the whole ${{corr}}\,\text{kN}$.
```

```problem
id: short-or-long-bell
level: 3
cases:
  - {v1: 2720, p1: 75, k1: 1.035, v2: 2869, p2: 35, k2: 1.388}
  - {v1: 2720, p1: 75, k1: 1.035, v2: 2841, p2: 41, k2: 1.309}
  - {v1: 2770, p1: 79, k1: 0.982, v2: 2892, p2: 41, k2: 1.268}
  - {v1: 2809, p1: 81, k1: 0.949, v2: 2931, p2: 40, k2: 1.242}
  - {v1: 2770, p1: 99, k1: 0.878, v2: 2931, p2: 40, k2: 1.242}
params:
  md: {range: [200, 400], step: 20}
derived:
  D1: round(k1 * sqrt(md / 300), 2)
  D2: round(k2 * sqrt(md / 300), 2)
  A1: pi * D1^2 / 4
  A2: pi * D2^2 / 4
  F1: md * v1 / 1000 + p1 * A1
  F2: md * v2 / 1000 + p2 * A2
  dF: F2 - F1
  dA: A2 - A1
  ps: dF / dA
  n: ln(101.3 / ps) / ln(2)
  h: 5.5 * n
  pad: 101.3 * dA - dF
prompt: |
  A first-stage engine burns ${{md}}\,\text{kg/s}$ and can be fitted with either of two nozzles. The long bell lets the gas expand further, so it comes out faster and at a lower pressure.

  | | Speed at the exit | Pressure at the exit | Exit diameter |
  |:--|:--:|:--:|:--:|
  | Short bell | ${{v1}}\,\text{m/s}$ | ${{p1}}\,\text{kPa}$ | ${{D1}}\,\text{m}$ |
  | Long bell | ${{v2}}\,\text{m/s}$ | ${{p2}}\,\text{kPa}$ | ${{D2}}\,\text{m}$ |

  Both flow full all the way up from sea level. Above what altitude would you rather have the long one? Take the air pressure as $101.3\,\text{kPa}$ at the ground, halving with every $5.5\,\text{km}$.
answer: h
unit: km
tolerance: 0.07
hints:
  - Work out what each bell gives in vacuum. How does the thrust of each one change as the air gets thicker?
  - There's one air pressure at which they give the same thrust. Find it, and then ask how high that is.
  - Keep four figures in the thrusts, because you'll be subtracting two numbers that are nearly equal.
solution: |
  We want an altitude, and the only thing altitude changes is the air pressure. So find the pressure at which the two bells are level, and turn that into a height.

  In vacuum each engine gives $\dot m\,v_\text{exit} + p_e A_e$. The exits are ${{A1}}$ and ${{A2}}\,\text{m}^2$, so that's ${{F1}}\,\text{kN}$ for the short bell and ${{F2}}\,\text{kN}$ for the long one. The long bell is ahead by ${{dF:3}}\,\text{kN}$ up there. But every kilopascal of air takes $A_e$ kilonewtons off, and the long bell has ${{dA:3}}\,\text{m}^2$ more exit for the air to push on. They're level where

  $$p_a = \frac{F_2 - F_1}{A_2 - A_1} \approx \frac{ {{dF:3}} }{ {{dA:3}} } \approx {{ps:3}}\,\text{kPa}$$

  The pressure has halved ${{n:3}}$ times by then, since $\log_2(101.3/{{ps:3}}) \approx {{n:3}}$, and at $5.5\,\text{km}$ each that's ${{h:2}}\,\text{km}$.

  A first stage is through that height in about a minute and burns for two or three, so for most of the burn the long bell is ahead. On the pad it's behind by about ${{pad:2}}\,\text{kN}$, though, and I'd check that the rocket still gets off the ground smartly before I chose it.
```

```problem
id: load-cell-zero
level: 3
cases:
  - {z: 0, verdict: "That's zero to within the scatter of the readings, so the cell was sound and the record can be used as it is."}
  - {z: -18, verdict: "So the cell was reading low before the engine ever lit, and every thrust in the table should go up by that much."}
  - {z: -13, verdict: "So the cell was reading low before the engine ever lit, and every thrust in the table should go up by that much."}
  - {z: 14, verdict: "So the cell was reading high before the engine ever lit, and every thrust in the table should come down by that much."}
  - {z: 22, verdict: "So the cell was reading high before the engine ever lit, and every thrust in the table should come down by that much."}
params:
  D: {range: [0.8, 1.1], step: 0.05}
  c: {range: [2980, 3120], step: 10}
  m3: {range: [240, 320], step: 10}
derived:
  A: pi * D^2 / 4
  air: 101.3 * A
  m1: round(0.55 * m3)
  m2: round(0.75 * m3)
  F1: round(m1 * c / 1000 - air + z, 1)
  F2: round(m2 * c / 1000 - air + z, 1)
  F3: round(m3 * c / 1000 - air + z, 1)
  s: (F3 - F1) / (m3 - m1)
  sN: 1000 * s
  b: F1 - s * m1
prompt: |
  An engine was run at three throttle settings on a stand at sea level ($101.3\,\text{kPa}$), and here is the record.

  | Propellant flow | Thrust shown by the load cell |
  |:--:|:--:|
  | ${{m1}}\,\text{kg/s}$ | ${{F1:.1f}}\,\text{kN}$ |
  | ${{m2}}\,\text{kg/s}$ | ${{F2:.1f}}\,\text{kN}$ |
  | ${{m3}}\,\text{kg/s}$ | ${{F3:.1f}}\,\text{kN}$ |

  The nozzle is ${{D}}\,\text{m}$ across at the exit and flowed full at every setting. Throttling hardly changes the speed of the gas at the exit, and the pressure there goes up and down in proportion to the flow.

  Afterward somebody asks what the load cell was showing before the engine was lit, when it should have been showing zero. Nobody wrote it down. What was it showing? (Answer 0 if you think it was fine, and make it negative if it was reading low.)
answer: z
unit: kN
abs: 3
hints:
  - Which parts of the thrust are proportional to the flow, and which part doesn't care about the flow at all?
  - Plot thrust against flow. Where should the line meet the thrust axis, and where does it?
solution: |
  The cell was sound at zero or it wasn't, and an error in the zero is the same at every setting. So look for something in the record that doesn't change with the throttle.

  In $F = \dot m\,v_\text{exit} + p_e A_e - p_a A_e$ the first two terms go up in proportion to the flow, because $v_\text{exit}$ stays put and $p_e$ follows $\dot m$. The last doesn't change. So thrust against flow is a straight line, and carried back to no flow at all it should arrive at $-p_a A_e$. For an exit of ${{A}}\,\text{m}^2$ that's $-{{air:3}}\,\text{kN}$.

  The record's own line, from its first and last rows, climbs by

  $$\frac{ {{F3:.1f}} - {{F1:.1f}} }{ {{m3}} - {{m1}} } \approx {{s}}\,\text{kN for each kg/s}$$

  and going back from the first row by ${{m1}}\,\text{kg/s}$ brings it to ${{F1:.1f}} - {{m1}} \times {{s}} \approx {{b:3}}\,\text{kN}$.

  The difference between that and $-{{air:3}}\,\text{kN}$ is what the cell was adding, about ${{z}}\,\text{kN}$. {{verdict}}
```

```problem
id: thrust-is-up
type: self
level: 2
prompt: |
  A colleague is going through the record of a launch. The engine gave $845\,\text{kN}$ at liftoff and $905\,\text{kN}$ by the time the rocket was $15\,\text{km}$ up, with the throttle setting the same throughout.

  "That's 7% more thrust than we asked for," they write. "It must be burning propellant 7% too fast. Next time let's throttle it back as it climbs, or it'll run dry early."

  The nozzle exit has an area of $0.68\,\text{m}^2$, and the air pressure at $15\,\text{km}$ is about $12\,\text{kPa}$. Write the reply you'd send. Say how much thrust the engine should have gained, and name a reading that would settle it.
rubric:
  - The air has lost about 89 kPa, and on 0.68 m² that's worth about 60 kN, which accounts for the whole rise
  - The flow hasn't changed. The engine makes the same gas at the same speed, and the air takes less off it
  - Names a reading that depends on the engine and not on the air, such as the propellant flow, the chamber pressure or how fast the tanks are emptying
solution: |
  The engine is fine. At sea level the air presses back on the nozzle with $101.3 \times 0.68 \approx 69\,\text{kN}$, and at $15\,\text{km}$ with only $12 \times 0.68 \approx 8\,\text{kN}$. So it should have gained about $61\,\text{kN}$ on the way up, and 60 is what you've found. In vacuum it would reach 914.

  None of that comes from burning more. The gas leaves at the same rate, the same speed and the same exit pressure as it did on the pad, and there's less air in the way.

  If you'd like to be sure, look at the flow meters, or at the chamber pressure, which follows the flow. An engine burning 7% too fast would show 7% there. If those are level, leave the throttle alone, because the extra thrust is free.
```

## The effective exhaust velocity

The thrust equation, $F = \dot m\,v_\text{exit} + (p_e - p_a)A_e$, has two terms, and for a lot of purposes that's one too many. Often all we want to know about an engine is how much thrust it gets out of each kilogram of propellant per second, and we don't care how that splits between momentum and pressure. So engineers fold the two terms into one number. Take the thrust equation and divide it by the mass flow:

$$v_e \equiv \frac{F}{\dot m} = v_\text{exit} + \frac{(p_e - p_a)\,A_e}{\dot m}$$

A force divided by a mass flow has the units of a speed, and this one is called the [[effective-exhaust-velocity]]. It's the speed the exhaust would have to leave at to give the same thrust by momentum alone, with no pressure term at all. Multiply the definition through by $\dot m$ and the thrust equation becomes about as short as an equation can be:

$$F = \dot m\,v_e$$

Notice that $v_e$ isn't the speed of anything you could point at. Try it on the Merlin, at $300\,\text{kg/s}$:

| | Thrust $F$ | $v_e = F/\dot m$ |
|:--|:--:|:--:|
| In vacuum | 914 kN | $914{,}000/300 \approx 3{,}050\,\text{m/s}$ |
| At sea level | 845 kN | $845{,}000/300 \approx 2{,}820\,\text{m/s}$ |

In both rows the gas itself leaves at about $2{,}890\,\text{m/s}$, as we found in the worked example. The effective velocity is higher than that in vacuum, where the pressure term helps, and lower at sea level, where it hurts.

So why prefer a made-up speed to the real one? Because $v_e$ is the one we can measure. On a test stand a load cell gives $F$ and flow meters give $\dot m$, and dividing one reading by the other gives $v_e$. There's no such direct way to get at $v_\text{exit}$, which belongs to a supersonic jet of very hot gas. And $v_e$ is also the one that matters for the vehicle. It's what appears in [the rocket equation](lesson:rocket-equation), the subject of the next lesson.

:::note
Published figures for a single engine rarely agree to better than a couple of percent, because thrust, flow and efficiency are quoted for different versions and throttle settings. Treat the last digit of every engine figure in this lesson as uncertain.
:::

With the equation in the form $F = \dot m\,v_e$, you can see that an engineer who wants more thrust has two things to turn up. Raising $v_e$ is hard. It's set by the chemistry of the propellants and the design of the nozzle, and those two subjects take up several lessons later in this part of the course. Raising $\dot m$ is more a matter of size, and it means larger pumps or more engines. The first stage of the Saturn V reached about 34 MN this way with five F-1 engines, and a Falcon 9 leaves the pad on nine Merlins that together get through about 2.8 metric tons of propellant every second.

:::think
Those nine engines give $7{,}607\,\text{kN}$ at liftoff, and the rocket has a mass of about 549 metric tons. Is that enough?

---

It has to beat the weight, so work that out first. The weight is $549{,}000 \times 9.81 \approx 5{,}390{,}000\,\text{N}$, or $5{,}390\,\text{kN}$, and the [[thrust-to-weight-ratio]] is $7{,}607/5{,}390 \approx 1.4$. So yes, but not by a lot. Of that 1.4, one whole unit goes into holding the rocket up, and what's left over accelerates it upward at only $0.4\,g$, about $4\,\text{m/s}^2$.

A ratio this modest is typical of launch vehicles. Each extra engine is more mass to carry, and the ratio gets better as the flight goes on without anyone doing anything, because the same engines are pushing a lighter rocket through thinner air.
:::

:::recap
- A rocket pushes against its own exhaust. Its thrust is the momentum the exhaust carries away each second, plus a correction for pressure at the exit.
- A control volume around the engine gives $F = \dot m\,v_\text{exit} + (p_e - p_a)A_e$, the momentum thrust plus the pressure thrust.
- Ambient pressure only ever subtracts, so $F = F_\text{vac} - p_a A_e$ and thrust rises as the vehicle climbs.
- The effective exhaust velocity $v_e = F/\dot m$ folds both terms into one number, so that $F = \dot m\,v_e$.
- To get more thrust you need either a greater mass flow or a higher effective exhaust velocity.
:::

```problem
id: effective-exhaust-velocity
level: 1
params:
  F: {range: [200, 2400], step: 20}
  mdot: {range: [60, 900], step: 5}
derived:
  ve: 1000 * F / mdot
require: ve > 2300 && ve < 4500
prompts:
  - |
    On a test stand an engine produces ${{F}}\,\text{kN}$ of thrust while consuming ${{mdot}}\,\text{kg/s}$ of propellant. What is its effective exhaust velocity?
  - |
    An engine's load cell reads ${{F}}\,\text{kN}$ and its flow meters add up to ${{mdot}}\,\text{kg/s}$. Find $v_e$.
answer: ve
unit: m/s
hint: $v_e$ is defined as thrust divided by mass flow. Convert the thrust to newtons.
solution: |
  The effective exhaust velocity is the thrust divided by the mass flow. The thrust is given in kilonewtons, so multiply it by 1,000 to get newtons first:

  $$v_e = \frac{F}{\dot m} = \frac{ {{F}} \times 1{,}000\,\text{N} }{ {{mdot}}\,\text{kg/s} } = {{ve}}\,\text{m/s}$$

  This number already has the pressure term in it, whatever its size. We didn't need $p_e$ or $A_e$ to measure it.
```

```problem
id: burn-duration
level: 2
params:
  F: {range: [500, 8000], step: 100}
  ve: {range: [2700, 3500], step: 50}
  mp: {range: [50, 450], step: 10}
derived:
  mdot: 1000 * F / ve
  t: 1000 * mp / mdot
  Itot: mp * ve / 1000
require: t > 60 && t < 600
prompt: |
  A stage's engines deliver a total thrust of ${{F}}\,\text{kN}$ with an effective exhaust velocity of ${{ve}}\,\text{m/s}$. The stage carries ${{mp}}\,\text{t}$ of propellant. For how long can it burn at this thrust?
answer: t
unit: s
hints:
  - First find the mass flow from $F = \dot m\,v_e$.
  - The burn lasts until the propellant runs out, so divide the propellant mass by the mass flow.
solution: |
  The burn ends when the tanks are empty, so we need to know how fast they're emptying. That's the mass flow, and $F = \dot m\,v_e$ gives it to us once we divide both sides by $v_e$ (with the thrust in newtons):

  $$\dot m = \frac{F}{v_e} = \frac{ {{F}} \times 1{,}000 }{ {{ve}} } = {{mdot}}\,\text{kg/s}$$

  The tanks hold ${{mp}}\,\text{t} = {{mp}} \times 1{,}000\,\text{kg}$, and at that rate they last

  $$t = \frac{m_p}{\dot m} = \frac{ {{mp}} \times 1{,}000 }{ {{mdot}} } \approx {{t:3}}\,\text{s}$$

  As a check, the [[total-impulse]] is $F\,t = m_p v_e = {{Itot}}\,\text{MN·s}$, and it comes out the same computed either way. Each kilogram of propellant is worth $v_e$ newton-seconds, however quickly it's spent.
```

```problem
id: how-many-engines
level: 3
params:
  m0: {range: [120, 430], step: 5}
  md: {range: [220, 320], step: 10}
  ve: {range: [2950, 3100], step: 50}
  D: {range: [0.9, 1.1], step: 0.05}
derived:
  A: pi * D^2 / 4
  Fv: md * ve / 1000
  air: 101.3 * A
  F: Fv - air
  W: m0 * 9.81
  x: W / F
  xa: 1.3 * x
  xb: 1.05 * x
  na: ceil(xa)
  nb: ceil(xb)
  nc: nb + 1
  n: max(na, nc)
  nv: max(ceil(1.3 * W / Fv), ceil(1.05 * W / Fv) + 1)
require: [na != nc, nv != n, abs(xa - round(xa)) > 0.07, abs(xb - round(xb)) > 0.07]
prompt: |
  You're choosing the number of engines for a first stage. The rocket will have a mass of ${{m0}}\,\text{t}$ on the pad. The engine you can buy burns ${{md}}\,\text{kg/s}$, its effective exhaust velocity in vacuum is ${{ve}}\,\text{m/s}$, and its nozzle is ${{D}}\,\text{m}$ across at the exit.

  At liftoff, at sea level ($101.3\,\text{kPa}$), two things are required:

  - with everything running, the thrust is at least 1.3 times the weight;
  - if one engine quits just as the rocket leaves the pad, the others still give at least 1.05 times the weight.

  What's the smallest number of engines that will do? Take $g = 9.81\,\text{m/s}^2$.
answer: n
abs: 0.01
hints:
  - What does one engine give at sea level? The exhaust velocity you have is for vacuum.
  - Work out how many engines each requirement asks for by itself. In the second, how many are still running?
solution: |
  Both requirements compare thrust with weight, so we need one engine's thrust on the pad. In vacuum it gives $\dot m\,v_e = {{md}} \times {{ve}}/1{,}000 = {{Fv}}\,\text{kN}$. At sea level the air presses on an exit of ${{A}}\,\text{m}^2$ and takes off ${{air:3}}\,\text{kN}$, which leaves about ${{F}}\,\text{kN}$. The rocket weighs ${{m0}} \times 9.81 \approx {{W}}\,\text{kN}$.

  **Everything running.** We need $1.3 \times {{W}}/{{F}} \approx {{xa:3}}$ engines, so ${{na}}$.

  **One out.** The engines that are left must number at least $1.05 \times {{W}}/{{F}} \approx {{xb:3}}$, so ${{nb}}$ of them, and with the one that quit that's ${{nc}}$.

  The larger answer wins, and it's ${{n}}$. On a rocket with few engines the second requirement is usually the one that decides, since losing one of three costs a third of the thrust and losing one of nine only a ninth.
```
