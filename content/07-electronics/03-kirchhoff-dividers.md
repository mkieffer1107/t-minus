---
id: kirchhoff-dividers
title: Kirchhoff's Laws and Voltage Dividers
summary: Conservation of charge and energy turned into two rules for circuits, then used on series and parallel
  resistors and on the voltage divider, the circuit behind most of a flight computer's inputs.
minutes: 85
prereqs:
  - charge-voltage-current
exercises:
  - charge-voltage-current
objectives:
  - Use Kirchhoff's current and voltage laws, and say which conservation law each one is
  - Reduce a network of series and parallel resistors to one equivalent resistance
  - Design a voltage divider, and predict what a load does to its output
  - Read a resistive sensor (a thermistor, a platinum thermometer, an igniter on a continuity check) with a divider
practice:
  - finish-the-tank-reading
  - network-req
  - widest-swing
  - missing-milliamps
  - half-connected-igniter
  - month-on-the-shelf
  - volts-that-dont-add
terms:
  - kirchhoffs-current-law
  - kirchhoffs-voltage-law
  - voltage-divider
  - equivalent-resistance
  - loading-effect
  - potentiometer
  - series-and-parallel
notes: "KCL/KVL from conservation; series/parallel; divider; loading (first appearance of output resistance R1∥R2,
  forward to circuit-analysis). Presets: series-parallel (new, goal parallel-equal-split), voltage-divider
  (divider-3v), loaded-divider. Continuity-check example simulated: 3.3 V, 10k sense, 100k pull-down, 2 Ω igniter
  gives 0.66 mV connected, 3.00 V open. Battery monitor 18k/10k: 8.4 V → 3.00 V; with a 50k load 2.66 V."
---

A rocket sits on the pad with nothing armed yet, and its flight computer wants to know whether each igniter is really connected. The obvious test is to fire one and see, and that's the one test it can't run. So it does something gentler. It pushes a third of a milliamp through the igniter, far too little to heat the bridge wire, and reads one voltage. If the reading is near zero the igniter is there. If it's three volts, the wire is broken or the clip has fallen off.

The whole check is three resistors and one voltage reading. The flight computer's battery monitor is the same idea, and so are its tank-temperature input and the position sensor on a valve. Every one of them is a [[voltage-divider|voltage divider]], and to understand it we need only two rules. Both are conservation laws you already know.

## Kirchhoff's two laws

Start with a place where several wires meet, which is called a *node*. Current is charge on the move, and a bare junction of wires has nowhere to keep charge. So whatever flows in along some of the wires has to flow out along the others, at the same instant and in the same amount. If 5 mA arrives on one wire and 2 mA leaves on a second, the third is carrying away 3 mA. That's conservation of charge, and said about a node it's called [[kirchhoffs-current-law|Kirchhoff's current law]], KCL for short.

The second rule is about voltages, and it's the one we already used at the end of [the bench lab](lesson:lab-bench-basics). There the voltage across the LED and the voltage across its resistor added up to the supply. Go around that loop following one coulomb of charge: the supply lifts its energy by 5 J, and the resistor and the LED between them take all 5 J back. The rises and the drops around the loop cancel. That's [[kirchhoffs-voltage-law|Kirchhoff's voltage law]], KVL.

:::key[Kirchhoff's laws]
**Current law (KCL).** At any node, the currents flowing in sum to zero (counting outflows as negative):
$$\sum_{\text{node}} I_k = 0$$

**Voltage law (KVL).** Around any closed loop, the voltage rises and drops sum to zero:
$$\sum_{\text{loop}} V_k = 0$$
:::

On the node above, the current law reads $5 - 2 - 3 = 0$, and on the LED loop the voltage law reads $5 - V_R - V_{\text{LED}} = 0$.

KCL is plainly conservation of charge. KVL is conservation of energy, and I'd like you to see exactly why it has to hold, because everything in this part of the book rests on it.

:::think
Why must the voltages around a closed loop add to zero? Carry a test charge $q$ once around the loop and back to where it started, and keep track of its energy.

---

Each part the charge passes through changes its potential energy by $qV_k$, up in a source and down in everything else. When it gets back to the start it's at the same point it left from, so it has the same potential energy it left with. The changes along the way must have canceled:

$$\sum_{\text{loop}} qV_k = 0$$

and dividing by $q$ gives $\sum V_k = 0$. Every joule a coulomb picks up in the battery, it hands over somewhere in the rest of the loop.

The step that did the work was "the same point, so the same energy". It says that voltage is a *potential*: every node has one definite voltage relative to ground, so if you add up the differences along *any* path between two nodes you get the same answer, and around a closed path you get zero.

That's true as long as no changing magnetic field threads the loop. In a compact circuit at the frequencies of these lessons the effect is negligible, and ignoring it is the "lumped circuit" assumption behind every lesson in this part.
:::

```problem
id: kvl-find
level: 1
quick: true
params:
  Vs: {choice: [5, 9, 12, 24]}
  f1: {range: [0.1, 0.4], step: 0.05}
  f2: {range: [0.1, 0.4], step: 0.05}
derived:
  V1: Vs * f1
  V2: Vs * f2
  V3: Vs - V1 - V2
prompts:
  - |
    Three resistors are in series across a ${{Vs}}\,\text{V}$ battery. You measure ${{V1:3}}\,\text{V}$ across the first and ${{V2:3}}\,\text{V}$ across the second. What is the voltage across the third?
  - |
    A ${{Vs}}\,\text{V}$ supply drives a chain of three parts in series. Two of them drop ${{V1:3}}\,\text{V}$ and ${{V2:3}}\,\text{V}$. How many volts are left across the last one?
answer: V3
unit: V
hint: Go once around the loop. The rise in the supply has to equal the three drops added together.
solution: |
  Go once around the loop. The supply raises the voltage by ${{Vs}}\,\text{V}$, and by KVL the three drops have to use up all of it. Two of them are known, so the third is what's left:

  $$V_3 = {{Vs}} - {{V1:3}} - {{V2:3}} = {{V3:3}}\,\text{V}$$
```

```problem
id: missing-milliamps
level: 2
cases:
  - {leak: 1, verdict: "Four readings, each good to 5 mA, can't be that far out between them. The rest of the current is going somewhere that isn't on the drawing, most likely where a wire has chafed through its insulation."}
  - {leak: 0, verdict: "Four readings, each good to 5 mA, can disagree by that much with nothing wrong, so there's no sign of a leak, and the answer is 0."}
params:
  Vb: {choice: [8.1, 8.2, 8.3]}
  dV: {choice: [0.2, 0.3]}
  a: {range: [180, 260], step: 5}
  b: {range: [90, 140], step: 5}
  c: {range: [40, 80], step: 5}
  x: {range: [60, 180], step: 5}
  n: {int: [-9, 9]}
derived:
  Vj: Vb - dV
  sum: a + b + c
  tot: sum + if(leak == 1, x, n)
  diff: tot - sum
  heat: leak * diff * Vj / 1000
prompt: |
  A rocket's avionics hang from one junction block, fed by a cable from the battery. The battery has been running down faster than it should, so somebody has gone around with a clamp meter, which reads the current in a wire to within $5\,\text{mA}$.

  | Where | Reading |
  |:--|:--:|
  | Battery terminals | ${{Vb:.1f}}\,\text{V}$ |
  | Junction block | ${{Vj:.1f}}\,\text{V}$ |
  | Current into the block, from the battery | ${{tot}}\,\text{mA}$ |
  | Out to the flight computer | ${{a}}\,\text{mA}$ |
  | Out to the radio | ${{b}}\,\text{mA}$ |
  | Out to the GPS receiver | ${{c}}\,\text{mA}$ |

  Nothing else is supposed to be connected to the block. Is something at the block making heat that it shouldn't? Give the heat in watts, or 0 if the readings can be explained by the meter.
answer: heat
unit: W
tolerance: 0.03
hints:
  - Charge can't pile up in a junction block.
  - If four readings can each be 5 mA out, how far apart can the total and the sum be before you worry?
solution: |
  A junction block can't store charge, so what goes in has to come out. The three boxes take ${{a}} + {{b}} + {{c}} = {{sum}}\,\text{mA}$, and ${{tot}}\,\text{mA}$ goes in, which is a difference of ${{diff}}\,\text{mA}$. {{verdict}}

  Current that really has gone astray falls from the block's ${{Vj:.1f}}\,\text{V}$ to ground, and each coulomb gives up that many joules on the way. So the heat from a leak here is $P = VI = {{heat:3}}\,\text{W}$. The battery's ${{Vb:.1f}}\,\text{V}$ doesn't come into it: the difference is lost along the cable, and it would be with or without a leak.
```

## Series and parallel

There are two ways to connect a pair of resistors, and in each case we'd like to replace the pair by the single resistor that would behave the same, its [[equivalent-resistance]].

Two parts are in **series** when the same current has to flow through both, one after the other, with nothing branching off in between. Take resistors $R_1$ and $R_2$ connected that way, with a voltage $V$ across the pair. KCL at the joint between them says the current $I$ that leaves the first is the current that enters the second. Each resistor obeys [[ohms-law|Ohm's law]], $V = IR$, so the first drops $IR_1$ and the second $IR_2$, and KVL says those two drops add up to $V$:

$$V = IR_1 + IR_2 = I\,(R_1 + R_2)$$

That's Ohm's law for one resistor of size $R_1 + R_2$, so in series the resistances add: $R_{\text{s}} = R_1 + R_2$.

Two parts are in **parallel** when they connect between the same two nodes, so that they share the same voltage. Now it's $V$ that is common, and each resistor carries its own current, $V/R_1$ in one and $V/R_2$ in the other. KCL at the node where they meet says the total is the sum:

$$I = \frac{V}{R_1} + \frac{V}{R_2}$$

The equivalent resistance is whatever $R_{\text{p}}$ makes $I = V/R_{\text{p}}$.

:::think
Get rid of $V$ and $I$, and write $R_{\text{p}}$ in terms of the two resistors.

```formula
lhs: R_{\text{p}}
answer: R1 * R2 / (R1 + R2)
vars: [R1, R2]
catch:
  - answer: 1 / R1 + 1 / R2
    say: Check the units. That's one over an ohm, so there's a step left.
  - answer: R1 + R2
    say: That's the pair in series. Here each resistor has a current of its own.
```

---

Divide through by $V$. Then, to get $R_{\text{p}}$ by itself, put the two fractions over the common denominator $R_1R_2$ and turn the result upside down:

$$\frac{1}{R_{\text{p}}} = \frac{1}{R_1} + \frac{1}{R_2} \qquad\Longrightarrow\qquad R_{\text{p}} = \frac{R_1 R_2}{R_1 + R_2}$$
:::

People say "product over sum", and write

$$R_1 \parallel R_2 = \frac{R_1 R_2}{R_1 + R_2}$$

The two bars are shorthand for "in parallel with", and we'll use them a lot.

Read the parallel result back. Adding a second path can only make it *easier* for current to get through, so $R_1 \parallel R_2$ is always less than the smaller of the two. Two equal resistors give $R \cdot R/2R$, half of one. A 10 kΩ resistor in parallel with 100 Ω gives $10{,}000 \times 100/10{,}100 = 99\,\Omega$, a little under 100 Ω, because nearly all the current takes the easy path.

What adds in parallel is $1/R$, which is called the conductance and is measured in siemens. Conductances add in parallel the same way resistances add in series.

::widget{name="circuit-lab" circuit="series-parallel"}

In the simulator the 9 V battery B1 drives R1 (1 kΩ) in series with R2 (2.2 kΩ). That's 3.2 kΩ in all, so 2.81 mA flows and 6.19 V sits across R2. Now close **S1**, which puts R3 (4.7 kΩ) in parallel with R2. The total current goes up to 3.60 mA, and it splits into 2.45 mA through R2 and 1.15 mA through R3. Check that those two add up to the total, as KCL says they must.

Look at the voltage across R2 while you do it. It has *fallen*, to 5.40 V, though nobody touched R2. The parallel pair is a smaller resistance than R2 was alone, so it takes a smaller share of the 9 V, and R1 takes more. We'll come back to that. Then set R3 so that it carries the same current as R2.

```problem
id: parallel-pair
type: expression
level: 1
vars: {R1: [10, 100000], R2: [10, 100000]}
prompt: |
  Write the equivalent resistance of $R_1$ in parallel with $R_2$.
lhs: R_{\text{p}}
answer: R1 * R2 / (R1 + R2)
catch:
  - {answer: 1 / R1 + 1 / R2, say: "That's the conductance of the pair. The resistance is one over it."}
  - {answer: R1 + R2, say: "That's the two in series."}
answerTex: \frac{R_1 R_2}{R_1 + R_2}
solution: |
  Both resistors have the same voltage $V$ across them, and by KCL their currents add, so $I = V/R_1 + V/R_2$. The equivalent resistance is the voltage divided by that total current:

  $$R_{\text{p}} = \frac{V}{I} = \frac{1}{1/R_1 + 1/R_2} = \frac{R_1 R_2}{R_1 + R_2}$$

  People remember this as "product over sum". It only works for two resistors. For three or more, add the conductances $1/R$ and turn the total upside down.
```

```problem
id: network-req
level: 2
params:
  Ra: {choice: [100, 220, 470, 1000, 2200]}
  Rb: {choice: [1000, 2200, 3300, 4700, 10000]}
  Rc: {choice: [1000, 2200, 3300, 4700, 10000]}
  V: {choice: [5, 9, 12]}
derived:
  Rp: Rb * Rc / (Rb + Rc)
  Req: Ra + Rp
  I: 1000 * V / Req
prompt: |
  A ${{V}}\,\text{V}$ supply drives $R_a = {{Ra}}\,\Omega$ in series with the parallel pair $R_b = {{Rb}}\,\Omega$ and $R_c = {{Rc}}\,\Omega$. What current, in milliamps, does the supply deliver?
answer: I
unit: mA
hints:
  - Reduce the parallel pair to one resistance first, then add $R_a$ in series with it.
solution: |
  Work from the inside out. The parallel pair acts as one resistance, product over sum: $R_b \parallel R_c = \dfrac{ {{Rb}} \times {{Rc}} }{ {{Rb}} + {{Rc}} } = {{Rp:4}}\,\Omega$.

  That sits in series with $R_a$, so the two add: $R_{\text{eq}} = {{Ra}} + {{Rp:4}} = {{Req:4}}\,\Omega$.

  Now the supply sees a single resistor, and Ohm's law gives the current. Volts over ohms is amps, so multiply by 1,000 for milliamps:

  $$I = \frac{V}{R_{\text{eq}}} = \frac{ {{V}}\,\text{V} }{ {{Req:4}}\,\Omega } \approx {{I:3}}\,\text{mA}$$
```

## The voltage divider

Put two resistors in series across a voltage $V_{\text{in}}$, with $R_1$ on top and $R_2$ underneath going to ground, and take the voltage at the point where they join. What is it?

You can say a good deal before doing any algebra. The potential falls as we go down through the resistors, from $V_{\text{in}}$ at the top to 0 at the bottom, so the junction has to sit somewhere in between. If the bottom resistor $R_2$ is much the larger of the two, most of the fall happens in it and the junction stays up near $V_{\text{in}}$. If $R_2$ is much the smaller, the junction sits down near ground. And suppose we doubled both resistors. Half the current would flow, but each resistor would still take the same share of the voltage, so the answer can't depend on how big the resistors are. It can only depend on their *ratio*.

Now get the fraction itself.

:::think
Nothing is connected to the junction, so there's one current, and it goes down through both resistors. Find it, and then find the voltage of the junction above ground.

```formula
lhs: V_{\text{out}}
answer: Vin * R2 / (R1 + R2)
vars: [Vin, R1, R2]
symbols: {Vin: 'V_{\text{in}}'}
catch:
  - answer: Vin * R1 / (R1 + R2)
    say: That's the voltage across the top resistor. The output is measured from ground.
  - answer: Vin / (R1 + R2)
    say: That's the current. What voltage does it make across the lower resistor?
```

---

By KCL the current that comes down through $R_1$ all goes on through $R_2$. Call it $I$. By KVL around the loop, the two drops share out the supply between them, and that gives us the current:

$$V_{\text{in}} = IR_1 + IR_2 \quad\Longrightarrow\quad I = \frac{V_{\text{in}}}{R_1 + R_2}$$

The output is the voltage across $R_2$, which by Ohm's law is $IR_2$. Put the current in and you have $V_{\text{out}} = V_{\text{in}}R_2/(R_1 + R_2)$.
:::

:::key[The voltage divider]
$$V_{\text{out}} = V_{\text{in}}\,\frac{R_2}{R_1 + R_2}$$

$R_2$ is the resistor between the output and ground. The formula holds only when nothing draws current from the output.
:::

So the output is the input times a fraction, and the fraction is how much of the total resistance sits below the output. Does it do what we said it should? The fraction has ohms over ohms, so it's a pure number, and it lies between 0 and 1. It goes to 1 as $R_2 \to \infty$ and to 0 as $R_2 \to 0$. Two equal resistors give exactly half the input. And doubling both resistors doubles the top and the bottom of the fraction and changes nothing.

What the size of the resistors does set is the current $I = V_{\text{in}}/(R_1 + R_2)$, which flows from the supply to ground the whole time and does nothing useful on the way. Small resistors waste a lot of it. That will matter when we pick values.

::figure[A divider of 10 kΩ over 20 kΩ on 12 V, drawn so that height on the page is potential. The junction sits two-thirds of the way up, at 8 V.]{src="figures/kirchhoff-dividers-potential.svg" alt="A 12 V battery feeding a 10 kilohm resistor above a 20 kilohm resistor to ground. Dotted level lines carry the top node, the junction and ground across to a potential scale reading 12 V, 8 V and 0 V; the drop is 4 V across the top resistor and 8 V across the bottom one."}

The figure is the same argument as a drawing. Each resistor is drawn with a length in proportion to its resistance. The same 0.4 mA flows through both, so by $V = IR$ the potential falls by the same 0.4 V for every kilohm, in either one. Go down 10 kΩ and you've lost 4 V. Go down the remaining 20 kΩ and you've lost the other 8. The junction sits at the height, and so at the voltage, that the ratio of the lengths puts it at, and the formula agrees: $12 \times 20/30 = 8\,\text{V}$.

::widget{name="circuit-lab" circuit="voltage-divider"}

Here R1 and R2 are both 10 kΩ, so the 9 V of battery B1 is split in half and the output is 4.5 V. Your job is to make $V_{\text{out}}$ exactly 3 V. One way is to double R1 to 20 kΩ. Find another pair that also works, and watch what each choice does to the current.

## Two dividers on a flight computer

Here are two of the dividers from the opening, with real numbers. One term first: an ADC (analog-to-digital converter) is the input of the flight computer that turns a voltage into a number.

:::example[A battery monitor and an igniter check]
**(a)** A flight computer's ADC reads 0–3.3 V. Its 2S LiPo (two cells in series) is 8.4 V when full. Choose a divider that maps 8.4 V to 3.0 V, leaving some headroom.

**(b)** In the igniter continuity check from the opening, 3.3 V feeds a 10 kΩ sense resistor to the igniter channel, and a 100 kΩ [[pull-up-resistor|pull-down resistor]] and the igniter (about 2 Ω) both connect that node to ground. What does the ADC read with and without the igniter?

---

**(a)** The ADC can't take the pack's voltage, so it has to be scaled down by a fixed fraction, and that's what a divider does. Its formula, $V_{\text{out}}/V_{\text{in}} = R_2/(R_1 + R_2)$, tells us the fraction we need:

$$\frac{R_2}{R_1 + R_2} = \frac{3.0}{8.4} = 0.357$$

Turn both sides upside down and it reads $1 + R_1/R_2 = 2.8$, so $R_1 = 1.8\,R_2$. That fixes the ratio and leaves the size up to us. Try $R_2 = 10\,\text{k}\Omega$, which makes $R_1 = 18\,\text{k}\Omega$, and both are standard E12 values. The fraction is exactly $10/28$, and a full pack reads $8.4 \times 10/28 = 3.00\,\text{V}$. A pack that has run down to 6.0 V reads $6.0 \times 10/28 = 2.14\,\text{V}$.

Why tens of kilohms? Because of the wasted current. This divider draws $8.4\,\text{V}/28\,\text{k}\Omega = 0.3\,\text{mA}$ for as long as the battery is connected. Over a week, 168 hours, that's 50 mAh, which is acceptable. Build the same ratio out of hundreds of ohms and it would draw a hundred times as much.

**(b)** This one doesn't look like a divider until you see that the igniter and the pull-down both run from the same node to ground, so they're in parallel, and together they're the bottom resistor. The 10 kΩ sense resistor is the top. With the igniter connected, the bottom is $2 \parallel 100\,\text{k} \approx 2\,\Omega$ (the small one wins), so

$$V = 3.3\,\text{V} \times \frac{2}{10{,}000 + 2} \approx 0.66\,\text{mV}$$

which to the ADC is zero. Nearly all of the 3.3 V is dropped across the sense resistor, so the test current is $3.3\,\text{V}/10\,\text{k}\Omega = 0.33\,\text{mA}$, the third of a milliamp from the opening.

Take the igniter away and only the pull-down is left at the bottom, a 100 kΩ under a 10 kΩ:

$$V = 3.3\,\text{V} \times \frac{100}{110} = 3.0\,\text{V}$$

So a reading near 0 means "connected" and one near 3 V means "open".

One number still has to be checked, and it's the one that matters for safety. The 0.33 mA has to stay far below the igniter's no-fire current, the largest current it's guaranteed not to fire on. For commercial electric matches that's typically hundreds of milliamps, but look it up in the datasheet of the igniter you're actually using.
:::

A thermistor, which you'll meet in this lesson's practice, is a resistor whose resistance changes with temperature. It goes in a divider as one of the two resistors. The position sensor on a valve is a [[potentiometer]], one strip of resistance with a sliding contact, and the contact is the junction of the divider.

```problem
id: thermistor-divider
level: 1
params:
  Vin: {choice: [3.3, 5]}
  R1: {choice: [4700, 10000, 22000]}
  RT: {range: [1500, 30000], step: 500}
derived:
  Vout: Vin * RT / (R1 + RT)
prompts:
  - |
    A tank-temperature thermistor sits at the bottom of a divider, with ${{R1}}\,\Omega$ on top and ${{Vin}}\,\text{V}$ across both. At the moment the thermistor's resistance is ${{RT}}\,\Omega$. What voltage does the ADC see?
  - |
    A divider has a fixed ${{R1}}\,\Omega$ resistor to ${{Vin}}\,\text{V}$ and a thermistor of ${{RT}}\,\Omega$ to ground. Find the junction voltage.
answer: Vout
unit: V
solution: |
  The thermistor is the resistor between the output and ground, so it plays the part of $R_2$ in the divider formula, with the fixed resistor as $R_1$:

  $$V_{\text{out}} = {{Vin}} \times \frac{ {{RT}} }{ {{R1}} + {{RT}} } = {{Vout:3}}\,\text{V}$$

  The usual kind of thermistor (an NTC) has a resistance that falls as it warms, so this voltage falls as the temperature rises. A [[potentiometer]] on a valve shaft is read the same way. It's one strip of resistance with a sliding contact, the wiper, and the wiper is the junction of the divider.
```

```problem
id: monitor-design
level: 2
params:
  Vmax: {choice: [8.4, 12.6, 16.8, 25.2]}
  Vadc: {choice: [2.5, 3.0, 3.2]}
  R1: {choice: [10000, 22000, 47000, 100000]}
derived:
  R2: R1 * Vadc / (Vmax - Vadc)
prompt: |
  A battery monitor must map the pack's maximum of ${{Vmax}}\,\text{V}$ to ${{Vadc}}\,\text{V}$ at the ADC. The top resistor is $R_1 = {{R1}}\,\Omega$. What should the bottom resistor $R_2$ be, in ohms?
answer: R2
unit: Ω
hints:
  - Write the divider equation, $V_{\text{adc}} = V_{\max}R_2/(R_1 + R_2)$, and solve it for $R_2$.
  - There's a shorter way. $R_1$ has $V_{\max} - V_{\text{adc}}$ across it and $R_2$ has $V_{\text{adc}}$, and the same current flows through both, so the resistances are in the ratio of those two voltages.
solution: |
  The same current $I$ flows through both resistors. The bottom one has $V_{\text{adc}} = IR_2$ across it, and the top one has whatever is left, $V_{\max} - V_{\text{adc}} = IR_1$. Divide one by the other and the current cancels, so the resistances are in the ratio of the voltages:

  $$\frac{R_2}{R_1} = \frac{V_{\text{adc}}}{V_{\max} - V_{\text{adc}}} = \frac{ {{Vadc}} }{ {{Vmax}} - {{Vadc}} } \quad\Longrightarrow\quad R_2 = {{R2:4}}\,\Omega$$

  You usually can't buy exactly that value. Take the next E-series value *down* for $R_2$, so that a full pack reads a little under ${{Vadc}}\,\text{V}$ and not a little over it.
```

```problem
id: finish-the-tank-reading
level: 1
params:
  T0: {range: [-35, 60], step: 1}
derived:
  Rt: 1000 + 3.85 * T0
  V: round(3.3 * Rt / (1000 + Rt), 4)
  VR: 3.3 - V
  R: 1000 * V / VR
  T: (R - 1000) / 3.85
require: abs(T0) > 5
prompt: |
  This one is half done, and you finish it.

  A platinum thermometer is glued to a propellant tank. It's a resistor of $1{,}000\,\Omega$ at $0\,^\circ\text{C}$, and it gains $3.85\,\Omega$ for every degree above that. It sits between the ADC input and ground, with a fixed $1.000\,\text{k}\Omega$ resistor from the input up to $3.300\,\text{V}$. The ADC reads ${{V:.4f}}\,\text{V}$, and we want the temperature of the tank.

  **First,** the voltage across the fixed resistor is whatever the thermometer leaves: $3.3 - {{V:.4f}} = {{VR:.4f}}\,\text{V}$.

  **Second,** the fixed resistor is $1\,\text{k}\Omega$, so the current through it is ${{VR:.4f}}\,\text{mA}$.

  **Third,** that current has to go somewhere, and nothing flows into the ADC. Finish it, and give the temperature in °C. (Keep four figures as you go.)
answer: T
unit: °C
abs: 0.7
hints:
  - The same current goes through the thermometer, and you know the voltage across that.
  - Once you have its resistance, how far is it from 1,000 Ω?
solution: |
  With nothing flowing into the ADC, the same ${{VR:.4f}}\,\text{mA}$ goes on through the thermometer, which has the ADC's ${{V:.4f}}\,\text{V}$ across it. So its resistance is

  $$R_T = \frac{ {{V:.4f}}\,\text{V} }{ {{VR:.4f}}\,\text{mA} } \approx {{R:5}}\,\Omega$$

  counting volts over milliamps as kilohms. That's ${{R:5}} - 1{,}000$ away from its value at zero, and at $3.85\,\Omega$ a degree it means a tank at ${{T:3}}\,^\circ\text{C}$.

  You didn't need the divider formula for any of this. Following the current does the same job, and it works for the top resistor as easily as for the bottom one.
```

```problem
id: widest-swing
level: 3
cases:
  - {Tc: -20, Rc: 97000, Th: 40, Rh: 5300}
  - {Tc: -10, Rc: 55000, Th: 50, Rh: 3600}
  - {Tc: 0, Rc: 32600, Th: 60, Rh: 2500}
params:
  Vin: {choice: [3, 3.3, 5]}
derived:
  R: sqrt(Rc * Rh)
  hi: Vin * Rc / (R + Rc)
  lo: Vin * Rh / (R + Rh)
  best: hi - lo
  hi1: Vin * Rc / (100000 + Rc)
  lo1: Vin * Rh / (100000 + Rh)
  now: hi1 - lo1
  gain: best - now
prompt: |
  A thermistor watches the temperature of a battery bay. Its resistance falls as it warms, from $R_c$ at the coldest the bay ever gets to $R_h$ at the hottest. It's the bottom resistor of a divider on $V_{\text{in}}$, and you're choosing the fixed resistor $R$ on top. The more the output moves between cold and hot, the finer the steps in which the flight computer can tell the temperature.
steps:
  - ask: |
      How far does the output move between the coldest and the hottest? Write it so that it comes out positive.
    lhs: \Delta V
    answer: Vin * (Rc / (R + Rc) - Rh / (R + Rh))
    vars: {Vin: [3, 5], R: [5000, 50000], Rc: [30000, 100000], Rh: [2000, 5000]}
    symbols: {Vin: 'V_{\text{in}}', Rc: R_c, Rh: R_h}
    catch:
      - {answer: Vin * (Rh / (R + Rh) - Rc / (R + Rc)), say: "That comes out negative. When does the thermistor take the bigger share of the voltage, cold or hot?"}
      - {answer: Vin * (Rc - Rh) / (R + Rc - Rh), say: "Work out the output twice, once for each temperature, and then subtract. The divider doesn't take a difference of resistances."}
    solution: |
      The output is the thermistor's share of $V_{\text{in}}$, once when it's cold and once when it's hot. The cold share is the bigger, because $R_c$ is:

      $$\Delta V = V_{\text{in}}\left(\frac{R_c}{R + R_c} - \frac{R_h}{R + R_h}\right)$$
  - ask: |
      With a very small $R$ the output sits near $V_{\text{in}}$ whatever the temperature is, and with a very large one it sits near 0. Somewhere in between it moves the most. What value of $R$ gives that?
    lhs: R
    answer: sqrt(Rc * Rh)
    vars: {Rc: [30000, 100000], Rh: [2000, 5000]}
    symbols: {Rc: R_c, Rh: R_h}
    catch:
      - {answer: (Rc + Rh) / 2, say: "That's halfway in ohms, which is far too close to the cold value. Set the derivative to zero and see."}
      - {answer: Rc * Rh, say: "Check the units, and see whether you've left out a square root."}
    hints:
      - Differentiate with respect to $R$ and set the result to zero. You get two fractions that have to be equal.
      - Take the square root of both sides before you multiply anything out.
    solution: |
      Differentiate with respect to $R$. The derivative of $1/(R + R_c)$ is $-1/(R + R_c)^2$, so the slope is zero when

      $$\frac{R_c}{(R + R_c)^2} = \frac{R_h}{(R + R_h)^2}$$

      Everything is positive, so take the square root of both sides, and then multiply across:

      $$\sqrt{R_c}\,(R + R_h) = \sqrt{R_h}\,(R + R_c)$$

      Collect $R$. On the other side $\sqrt{R_h}\,R_c - \sqrt{R_c}\,R_h$ has a factor $\sqrt{R_cR_h}$ in it:

      $$R\,(\sqrt{R_c} - \sqrt{R_h}) = \sqrt{R_c R_h}\,(\sqrt{R_c} - \sqrt{R_h}) \quad\Longrightarrow\quad R = \sqrt{R_c R_h}$$

      It's as many times smaller than $R_c$ as it is bigger than $R_h$.
  - ask: |
      The data sheet gives ${{Rc}}\,\Omega$ at ${{Tc}}\,^\circ\text{C}$ and ${{Rh}}\,\Omega$ at ${{Th}}\,^\circ\text{C}$, and $V_{\text{in}} = {{Vin}}\,\text{V}$. The board already has $100\,\text{k}\Omega$ on top, which somebody chose to save current. How many volts of swing would you gain by changing it to your value?
    answer: gain
    unit: V
    tolerance: 0.03
    hints:
      - Put each of the two resistors into your first formula.
    solution: |
      The best value is $\sqrt{ {{Rc}} \times {{Rh}} } \approx {{R}}\,\Omega$. With that on top the output runs from ${{hi}}\,\text{V}$ cold to ${{lo}}\,\text{V}$ hot, a swing of ${{best}}\,\text{V}$.

      With 100 kΩ it runs from ${{hi1}}$ to ${{lo1}}\,\text{V}$, a swing of ${{now}}\,\text{V}$. So the change gains

      $$ {{best}} - {{now}} \approx {{gain:3}}\,\text{V}$$

      It costs a few times the current, which is still well under a milliamp. If even that were too much, you could switch the divider on only while the ADC takes a reading.
```

```problem
id: half-connected-igniter
level: 3
params:
  Rx0: {range: [1000, 6000], step: 100}
  Vp: {choice: [7.4, 8.4, 11.1, 12.6]}
derived:
  Rp0: Rx0 * 100000 / (Rx0 + 100000)
  V: round(3.3 * Rp0 / (10000 + Rp0), 3)
  VS: 3.3 - V
  Rp: 10000 * V / VS
  Rx: 1 / (1 / Rp - 1 / 100000)
  I: 1000 * Vp / Rx
prompt: |
  An hour before launch, one igniter channel reads ${{V:.3f}}\,\text{V}$ on its continuity check. It's the circuit of the worked example: 3.3 V through $10\,\text{k}\Omega$ to the igniter channel, with $100\,\text{k}\Omega$ from the channel to ground beside the igniter. The other channels read less than a millivolt.

  "An open channel reads three volts," says the technician, "and this doesn't, so the igniter's connected. We're good."

  To fire, the computer puts the ${{Vp}}\,\text{V}$ pack straight across the igniter and its leads, and the igniter needs at least 1 A. How many milliamps would this one get? (Take whatever is in its path to be a plain resistance that doesn't change.)
answer: I
unit: mA
hints:
  - The channel is a divider with a known top resistor. What must the bottom one be to give this reading?
  - The bottom is two things in parallel, and you know one of them.
solution: |
  The reading is neither "connected" nor "open", so find out what resistance would produce it. The $10\,\text{k}\Omega$ on top has $3.3 - {{V:.3f}} = {{VS:.3f}}\,\text{V}$ across it, and the same current goes on through whatever is between the channel and ground:

  $$R_{\text{bottom}} = 10{,}000 \times \frac{ {{V:.3f}} }{ {{VS:.3f}} } \approx {{Rp}}\,\Omega$$

  That's the $100\,\text{k}\Omega$ in parallel with the igniter's path. Conductances add in parallel, so take the known one away:

  $$\frac{1}{R_x} = \frac{1}{ {{Rp}} } - \frac{1}{100{,}000} \quad\Longrightarrow\quad R_x \approx {{Rx}}\,\Omega$$

  A good igniter is a couple of ohms. This path has thousands, probably a corroded clip or a wire hanging by a strand. The pack would push

  $$\frac{ {{Vp}}\,\text{V} }{ {{Rx}}\,\Omega } \times 1{,}000 \approx {{I:3}}\,\text{mA}$$

  through it, and the igniter needs more than 1,000. Read the check as three cases, then: near zero is good, near 3 V is open, and anything in between is a fault to be found before anybody launches.
```

## Loading

The divider formula, $V_{\text{out}} = V_{\text{in}}R_2/(R_1 + R_2)$, came with a condition: nothing draws current from the output. But we built the divider to connect something to it, so the condition is going to be broken, and we'd better find out by how much.

Say the thing we connect is a resistance $R_L$ from the output to ground, the *load*. It runs between the same two nodes as $R_2$, so it's in parallel with $R_2$, and the bottom of the divider is no longer $R_2$ but $R_2 \parallel R_L$. That's smaller than $R_2$, and a smaller bottom resistor takes a smaller share of the input. The output falls. This is called [[loading-effect|loading]], and you've already seen it happen, when closing S1 in the first simulator pulled the voltage across R2 down from 6.19 V to 5.40 V.

::widget{name="circuit-lab" circuit="loaded-divider"}

The divider here is 9 V into 10 kΩ over 10 kΩ, which gives 4.5 V with nothing connected. Click **Connect the load** to add a 10 kΩ $R_L$, and the output drops to 3.0 V, a third lower. Drag **Load RL** around and see how much the size of the load matters:

| Load $R_L$ | Output |
|:--:|:--:|
| none | 4.5 V |
| 100 kΩ | 4.29 V |
| 10 kΩ | 3.0 V |
| 1 kΩ | 0.75 V |

A big load resistance hardly disturbs the divider and a small one flattens it. Big or small compared with what, though?

:::think
Write $V_{\text{out}}$ with the load connected, and divide it by the output without the load, $V_{\text{in}}R_2/(R_1 + R_2)$. What's left is the factor by which the load pulls the output down. Tidy it until you can see which combination of $R_1$ and $R_2$ the load is up against.

```formula
lhs: \frac{V_{\text{out}}}{V_{\text{unloaded}}}
answer: RL / (RL + R1 * R2 / (R1 + R2))
vars: [R1, R2, RL]
symbols: {RL: R_L}
catch:
  - answer: (R2 * RL / (R2 + RL)) / (R1 + R2 * RL / (R2 + RL))
    say: That's the loaded output as a fraction of the input. Now divide by the fraction you had without the load.
  - answer: RL / (RL + R2)
    say: Try it with a very small R1, straight to the supply. Could the load pull the output down then?
  - answer: (R1 * R2 / (R1 + R2)) / (RL + R1 * R2 / (R1 + R2))
    say: That's the part that's lost. How much is left?
```

---

With the load connected, the bottom resistor is $R_2 \parallel R_L$, and the divider formula gives

$$V_{\text{out}} = V_{\text{in}}\,\frac{R_2\parallel R_L}{R_1 + R_2\parallel R_L}$$

Write out the parallel combination, $R_2\parallel R_L = R_2R_L/(R_2+R_L)$, and multiply the top and bottom of the big fraction by $R_2 + R_L$ to clear the small ones:

$$\begin{aligned} V_{\text{out}} &= V_{\text{in}}\,\frac{R_2R_L}{R_1(R_2 + R_L) + R_2R_L} \\[6pt] &= V_{\text{in}}\,\frac{R_2R_L}{R_1R_2 + R_1R_L + R_2R_L} \end{aligned}$$

That's correct and not very informative. We want to see the unloaded answer in it, so collect the two terms of the denominator that contain $R_L$, which makes it $R_L(R_1 + R_2) + R_1R_2$, and then divide top and bottom by $R_1 + R_2$. The top becomes $R_2R_L/(R_1+R_2)$. The bottom becomes $R_L + R_1R_2/(R_1+R_2)$, and that last piece is $R_1 \parallel R_2$. So

$$V_{\text{out}} = \underbrace{V_{\text{in}}\frac{R_2}{R_1 + R_2}}_{\text{unloaded}} \cdot \frac{R_L}{R_L + R_1\parallel R_2}$$

The combination is $R_1 \parallel R_2$, the two divider resistors in parallel with each other, and the sag is small when $R_L \gg R_1 \parallel R_2$.
:::

I think this is the most useful line in the lesson, so let's read it slowly.

$$V_{\text{out}} = V_{\text{in}}\frac{R_2}{R_1 + R_2} \cdot \frac{R_L}{R_L + R_1\parallel R_2}$$

The first factor is the output with no load. The second has a shape we know: it's the fraction a divider would give with a resistance $R_1\parallel R_2$ on top and $R_L$ underneath. So as far as the load can tell, it isn't connected to two resistors and a supply at all. It's connected to a source at the unloaded voltage, through one resistor of size $R_1 \parallel R_2$, and it forms a divider with that resistor.

Check it on the simulator's numbers. For 10 kΩ over 10 kΩ the parallel combination is 5 kΩ, so a 10 kΩ load keeps $10/15$ of the 4.5 V, which is the 3.0 V we saw, and a 1 kΩ load keeps $1/6$ of it, the 0.75 V.

This $R_1 \parallel R_2$ is called the divider's *output resistance*, and it measures how stiff the divider is, meaning how well it holds its voltage when something leans on it. Every source has one. [The next lesson](lesson:circuit-analysis) shows that any network of sources and resistors, however complicated, can be reduced to exactly this picture of one voltage behind one resistance.

```problem
id: loaded-output
level: 2
params:
  Vin: {choice: [5, 9, 12]}
  R1: {choice: [1000, 4700, 10000, 22000]}
  R2: {choice: [1000, 4700, 10000, 22000]}
  RL: {choice: [2200, 10000, 47000, 100000]}
derived:
  V0: Vin * R2 / (R1 + R2)
  Rp: R2 * RL / (R2 + RL)
  VL: Vin * Rp / (R1 + Rp)
prompt: |
  A divider of $R_1 = {{R1}}\,\Omega$ (top) and $R_2 = {{R2}}\,\Omega$ (bottom) runs from ${{Vin}}\,\text{V}$. A load of ${{RL}}\,\Omega$ is connected from the output to ground. What is the output voltage now?
answer: VL
unit: V
hints:
  - The load runs from the output to ground, and so does $R_2$, so the two are in parallel.
solution: |
  First, for comparison, what it was before. Unloaded, the output would be ${{Vin}} \times {{R2}}/({{R1}} + {{R2}}) = {{V0:3}}\,\text{V}$, and we expect the load to pull it below that.

  The load is in parallel with $R_2$, so the bottom of the divider is now $R_2 \parallel R_L = R_2R_L/(R_2 + R_L) = {{Rp:4}}\,\Omega$. Use that as the bottom resistor in the divider formula:

  $$V_{\text{out}} = {{Vin}} \times \frac{ {{Rp:4}} }{ {{R1}} + {{Rp:4}} } \approx {{VL:3}}\,\text{V}$$
```

```problem
id: volts-that-dont-add
type: self
level: 2
prompt: |
  Two $1\,\text{M}\Omega$ resistors are in series across a supply that reads $5.00\,\text{V}$. A colleague touches an old meter across the top resistor and reads $1.67\,\text{V}$, then across the bottom one and reads $1.67\,\text{V}$. The meter's own resistance is $1\,\text{M}\Omega$.

  "There," they say. "One and two thirds volts are missing. Kirchhoff's voltage law is only for ideal circuits. In a real one, some of the energy turns to heat in the resistors, so the voltages can't add up."

  Reply. Say which conservation law the voltage law is and whether heat gets around it, explain where the 1.67 V went, and predict what each reading would be with a modern $10\,\text{M}\Omega$ meter.
rubric:
  - KVL is conservation of energy, and the heat is already in it. The voltage across a resistor is the energy each coulomb turns into heat there
  - The meter is a load in parallel with the resistor it's touching, which halves that resistance, so the two readings were taken on two different circuits
  - With the meter on one resistor, that one has 1.67 V and the other has 3.33 V, and they do add up to 5 V
  - A 10 MΩ meter would read about 2.38 V each time, against 2.50 V with no meter there
solution: |
  "The voltage law is conservation of energy, and heat doesn't get around it, because the heat is what's being counted. The volts across a resistor are the joules each coulomb leaves there as heat. They have to add up to what the supply gave it.

  "What's wrong is that you measured two different circuits. Your meter is a $1\,\text{M}\Omega$ resistor. Put it across the bottom resistor and that half becomes $1\,\text{M}\Omega \parallel 1\,\text{M}\Omega = 0.5\,\text{M}\Omega$, under a full $1\,\text{M}\Omega$, so it shows $5 \times 0.5/1.5 = 1.67\,\text{V}$. At that moment the top one has the other $3.33\,\text{V}$. Then you move the meter up and it's the top one's turn to be pulled down.

  "With a $10\,\text{M}\Omega$ meter the half you're touching is $1 \parallel 10 = 0.909\,\text{M}\Omega$, and it'll read $5 \times 0.909/1.909 \approx 2.38\,\text{V}$ each time. That's still 5% short of the true $2.50\,\text{V}$, because the pair's output resistance is $0.5\,\text{M}\Omega$ and 10 MΩ is only twenty times that."
```

## What a divider is for

The second factor, $R_L/(R_L + R_{\text{out}})$ with $R_{\text{out}} = R_1 \parallel R_2$, tells us how big a load has to be. With $R_L = 10\,R_{\text{out}}$ it's $10/11$, so the output is 9% low. Ten times is where engineers usually draw the line.

:::rule[The ×10 rule]
Keep the load at least ten times the source's output resistance, and the sag stays under about 10%. That makes a divider fine for feeding a high-resistance input (an ADC, a meter, an op-amp) and useless for powering anything. A divider stiff enough to hold its voltage under a real load would waste more current than the load uses. A load that needs power is fed from a regulator.
:::

```problem
id: adc-loading-error
level: 3
params:
  R1: {choice: [10000, 22000, 47000, 100000, 220000]}
  k: {choice: [0.5, 1]}
  Rin: {choice: [50000, 100000, 500000, 1000000]}
derived:
  R2: k * R1
  Rout: R1 * R2 / (R1 + R2)
  err: 100 * Rout / (Rin + Rout)
prompt: |
  A battery-monitor divider uses $R_1 = {{R1}}\,\Omega$ and $R_2 = {{R2}}\,\Omega$. The ADC it feeds behaves, on average, like a resistance of ${{Rin}}\,\Omega$ to ground. By what percentage does the ADC read low, compared with an ideal input of infinite resistance?
answer: err
unit: "%"
hints:
  - To the ADC, the divider looks like its unloaded voltage behind a resistance $R_1 \parallel R_2$.
  - The reading is the unloaded value times $R_{\text{in}}/(R_{\text{in}} + R_1\parallel R_2)$. The error is how far that factor falls short of 1.
solution: |
  The ADC is the load here. The divider's output resistance is $R_{\text{out}} = R_1 \parallel R_2 = {{Rout:4}}\,\Omega$, and with $R_{\text{in}}$ connected the output is the unloaded value times $R_{\text{in}}/(R_{\text{in}} + R_{\text{out}})$. The fraction it falls short by is 1 minus that factor, which is $R_{\text{out}}/(R_{\text{in}} + R_{\text{out}})$:

  $$\frac{R_{\text{out}}}{R_{\text{in}} + R_{\text{out}}} = \frac{ {{Rout:4}} }{ {{Rin}} + {{Rout:4}} } = {{err:3}}\,\%$$

  So the two things we want pull against each other. Large divider resistors save battery, but they raise $R_{\text{out}}$, and the error goes up with it. A common way out is a capacitor across $R_2$ that supplies the ADC's brief sampling current, or a buffer [op-amp](lesson:opamps) between the divider and the ADC.
```

```problem
id: month-on-the-shelf
level: 3
cases:
  - {Vb: 8.4, S: 2}
  - {Vb: 12.6, S: 3}
params:
  Rm: {choice: [0.5, 1, 1.5, 2]}
  pct: {choice: [0.5, 1]}
  Q: {range: [40, 200], step: 10}
  D: {choice: [14, 21, 30, 45]}
derived:
  k: 3 / Vb
  Rok: 1000 * Rm * pct / (100 - pct)
  share: k * (1 - k)
  Rt: Rok / share
  I: Vb / Rt
  days: Q / I / 24
  spare: days - D
require: [days < 90, abs(spare) > 4]
prompt: |
  A {{S}}-cell pack stays connected to its rocket from the day it's packed until launch. Everything is switched off except the battery monitor, a divider that turns the full pack's ${{Vb}}\,\text{V}$ into $3.0\,\text{V}$ for the flight computer. The computer's input behaves like a resistance of ${{Rm}}\,\text{M}\Omega$ to ground, and it mustn't make the reading more than ${{pct}}\,\%$ low.

  The pack can spare ${{Q}}\,\text{mAh}$ while it waits. The launch is ${{D}}$ days away. Can one divider do both jobs? Answer with the number of days to spare for the best divider you could choose, and make it negative if it can't last. (Take the pack to stay at ${{Vb}}\,\text{V}$, and count only the current in the two resistors.)
answer: spare
unit: days
abs: 1.5
hints:
  - Big resistors save the battery and small ones hold the reading up. Which of the two requirements tells you how big they may be?
  - The reading falls short by $R_{\text{out}}/(R_{\text{in}} + R_{\text{out}})$, where $R_{\text{out}} = R_1 \parallel R_2$.
  - With $R_1$ and $R_2$ in a fixed ratio, how is $R_1 \parallel R_2$ related to $R_1 + R_2$?
solution: |
  The battery wants large resistors and the reading wants small ones. So make them as large as the reading allows, and see how long the pack lasts.

  The reading falls short by a fraction $R_{\text{out}}/(R_{\text{in}} + R_{\text{out}})$. Set that to ${{pct}}\,\%$ and the output resistance may be at most

  $$R_{\text{out}} = \frac{ {{pct}} }{100 - {{pct}} } \times {{Rm}}\,\text{M}\Omega \approx {{Rok}}\,\text{k}\Omega$$

  What drains the pack is the total, $R_1 + R_2$. The divider's fraction is fixed, $R_2/(R_1 + R_2) = 3.0/{{Vb}} \approx {{k}}$, and the top resistor is the remaining $1 - {{k}}$ of the total. The two in parallel are the product over the sum, so

  $$R_{\text{out}} = {{k}} \times (1 - {{k}}) \times (R_1 + R_2) \quad\Longrightarrow\quad R_1 + R_2 \approx \frac{ {{Rok}} }{ {{share}} } \approx {{Rt}}\,\text{k}\Omega$$

  That draws ${{Vb}}\,\text{V}/{{Rt}}\,\text{k}\Omega \approx {{I}}\,\text{mA}$. At that rate ${{Q}}\,\text{mAh}$ lasts ${{Q}}/{{I}}$ hours, which is about ${{days:3}}\,\text{days}$, against the ${{D}}$ needed: ${{spare:.1f}}\,\text{days}$ to spare.

  If that's negative or too close for comfort, don't look for better resistors. Put a switch above the divider, or a buffer after it, and the two requirements stop fighting.
```

```problem
id: divider-not-supply
type: self
level: 2
prompt: |
  A teammate wants to power a 3.3 V GPS module, which draws about 30 mA, from the 7.4 V battery, using two resistors as a voltage divider. In a few sentences, explain what will happen and what to use instead.
rubric:
  - The module is a load in parallel with the bottom resistor, so the output sags far below the unloaded value (and varies as the module's current changes)
  - To keep the sag small the divider resistors would have to be much smaller than the module's effective resistance (~100 Ω), wasting more current than the module uses
  - Use a voltage regulator (linear or switching), which holds its output with a very low output resistance
solution: |
  Start by asking what the module looks like to the divider. At 3.3 V and 30 mA it behaves roughly like a load of $3.3/0.030 = 110\,\Omega$, and that figure moves around as the module works and its current changes. The load sits in parallel with the bottom resistor. Unless the divider's own output resistance is much smaller than 110 Ω, the output collapses well below 3.3 V, and it wanders every time the module's current does.

  Could we make the divider stiff enough? By the ×10 rule it would need an output resistance under about 11 Ω, and that takes resistors of a few tens of ohms, around 25 Ω on top and 20 Ω below. Those would pull some 170 mA out of the battery the whole time, more than five times what the module itself uses, and the output still wouldn't be regulated. A divider is for feeding high-resistance inputs. To power something we use a regulator, which [later lessons](lesson:actuators-power) cover.
```

:::recap
- KCL: the currents into a node sum to zero, because charge is conserved. KVL: the voltages around a loop sum to zero, because voltage is a potential.
- Series resistances add, and parallel conductances add, so $R_1\parallel R_2 = R_1R_2/(R_1+R_2)$, which is less than either.
- An unloaded divider gives $V_{\text{out}} = V_{\text{in}}R_2/(R_1+R_2)$. Only the ratio sets the voltage; the size sets the wasted current. Resistive sensors (a thermistor, a potentiometer, an igniter on a continuity check) are read this way.
- Under load a divider acts like its unloaded voltage behind $R_1\parallel R_2$. Keep the load ten or more times larger than that, and never use a divider as a power supply.
:::
