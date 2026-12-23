---
id: circuit-analysis
title: Node Analysis, Thévenin and Superposition
summary: A method that solves any linear circuit by turning the crank, and the theorem that lets you replace a whole
  network by one source and one resistor.
minutes: 100
prereqs:
  - kirchhoff-dividers
  - linear-algebra
  - approximations
exercises:
  - kirchhoff-dividers
  - {id: linear-algebra, w: 0.25}
  - {id: approximations, w: 0.25}
objectives:
  - Write node-voltage equations as a linear system and solve them
  - Use superposition to split a circuit with several sources into simpler ones
  - Find the Thévenin and Norton equivalents of a network, and measure a battery's internal resistance
  - Work out how much a load disturbs the source that drives it, and read a resistive sensor with a Wheatstone bridge
practice:
  - finish-the-loaded-bridge
  - how-many-servos
  - short-and-open
  - how-dry-is-the-connector
  - hot-wire-cutter
  - display-reads-wrong
  - stop-the-resets
terms:
  - node-voltage-method
  - thevenin-equivalent
  - superposition-principle
  - output-impedance
  - input-impedance
  - norton-equivalent
notes: "Node equations as G v = i, the same thing the circuit-lab solver does (MNA). Presets (all new):
  superposition-two-sources (12 V/1k, 5 V/2.2k, 3.3k: V_X 8.12 = 6.83 + 1.29), thevenin-match (12 V, 2k/2k, 1.2k
  gives 6 V behind 2.2k; 1k load gives 1.875 V), battery-sag (3.7 V, 50 mΩ), wheatstone-bridge (1k arms, Pt1000 RTD at
  1100 Ω gives −119 mV). Two-node worked example simulated: V1 = 6 V, V2 = 3 V. Wheatstone-bridge term is owned by opamps (e4)."
---

The flight computer of a small rocket and its fin servos share one LiPo pack. On the bench the pack reads a healthy voltage and everything works. On the pad, the moment all four servos move at once, the flight computer resets.

Nothing is broken, and that's what makes it maddening to chase. What's happening is that the battery isn't the perfect voltage source we draw on a schematic. It behaves like a perfect source with a small resistance hidden inside the cell, in series, and when the servos suddenly pull a big current through that resistance, the voltage at the terminals drops below what the computer's regulator needs.

Notice what we just did to the battery. We took a complicated chemical object and replaced it with two parts, a source and a resistor. You can do that to any network of sources and resistors at all, a sensor circuit or a whole avionics bus, and we're going to show why and how to find the two parts. First we need a way to solve a circuit that doesn't depend on being clever.

## Node analysis

In [the last lesson](lesson:kirchhoff-dividers) we solved circuits by spotting resistors in series or in parallel and merging them. That runs out sooner than you'd hope. The bridge circuit at the end of this lesson, once something is connected across its middle, doesn't have a single pair of resistors in series or in parallel, so there's nothing to merge.

So we want a method that works without spotting anything, and it's called the [[node-voltage-method]]. It starts from choosing the right unknowns. If we knew the voltage of every node we'd know everything, because the current in any resistor is the voltage difference across it divided by $R$. So pick one node as ground, call the voltages of the others $V_1, V_2, \dots$, and make those the unknowns.

Now we need one equation per unknown, and [[kirchhoffs-current-law|KCL]] hands them to us: charge doesn't pile up at a node, so the currents leaving it add up to zero. At each unknown node we go around its resistors one by one and write the current leaving through each. For a resistor that runs from node $n$ to node $m$, that current is $(V_n - V_m)/R$. Set the sum to zero and that's the node's equation. Do it at every unknown node and we have as many linear equations as unknowns, and solving those is arithmetic.

Try it first on a circuit you've already solved the other way, the loaded divider of the last lesson. $R_1$ runs from the supply, $V_{\text{in}}$, to the output, and $R_2$ and the load $R_L$ both run from the output to ground. Last time we merged $R_2$ with $R_L$ before we did anything else. This time, merge nothing.

:::think
There's one unknown node, the output. Write the currents that leave it through its three resistors, set their sum to zero, and solve for $V_{\text{out}}$.

```formula
lhs: V_{\text{out}}
answer: (Vin / R1) / (1 / R1 + 1 / R2 + 1 / RL)
vars: [Vin, R1, R2, RL]
symbols: {Vin: 'V_{\text{in}}', RL: R_L}
catch:
  - answer: Vin * R2 / (R1 + R2)
    say: That's the output with nothing connected. Three resistors meet at this node, so there are three currents.
  - answer: (Vin / R1) / (1 / R2 + 1 / RL)
    say: The current through R1 depends on V_out as well, because V_out is at one end of it.
```

---

The current leaving through $R_1$ is $(V_{\text{out}} - V_{\text{in}})/R_1$, since the supply is at its far end. The other two go to ground:

$$\frac{V_{\text{out}} - V_{\text{in}}}{R_1} + \frac{V_{\text{out}}}{R_2} + \frac{V_{\text{out}}}{R_L} = 0$$

Collect the $V_{\text{out}}$ terms on the left, move $V_{\text{in}}/R_1$ to the right, and divide:

$$V_{\text{out}} = \frac{V_{\text{in}}/R_1}{1/R_1 + 1/R_2 + 1/R_L}$$

On the simulator's numbers from last time, 9 V and three resistors of 10 kΩ, that's $0.9\,\text{mA}/0.3\,\text{mS} = 3.0\,\text{V}$, as it was then.
:::

## More than one node

There was only one unknown in that circuit. With two, the currents at each node depend on the voltage of the other one, so we can't finish with either node by itself.

:::example[Two nodes]
A 12 V source feeds node 1 through $R_1 = 1\,\text{k}\Omega$. Node 1 has $R_2 = 2\,\text{k}\Omega$ to ground and $R_3 = 1\,\text{k}\Omega$ to node 2. Node 2 has $R_4 = 1\,\text{k}\Omega$ to ground. Find $V_1$ and $V_2$.

---

There are two nodes at voltages we don't know, so we'll write KCL twice, once at each. Let's work in kilohms and milliamps, because volts divided by kilohms comes out in milliamps and we never have to write a power of ten.

Stand at node 1. Three resistors meet there. $R_1$ goes to the source, which holds its far end at 12 V, $R_2$ goes to ground at 0 V, and $R_3$ goes to node 2. The currents leaving through the three of them have to add up to zero:

$$\frac{V_1 - 12}{1} + \frac{V_1}{2} + \frac{V_1 - V_2}{1} = 0$$

At node 2 there are only two ways out, $R_3$ back to node 1 and $R_4$ to ground:

$$\frac{V_2 - V_1}{1} + \frac{V_2}{1} = 0$$

Now collect the terms. In the first equation $V_1$ appears with $1 + \tfrac12 + 1 = 2.5$ and $V_2$ with $-1$, and the lone 12 moves to the right-hand side. In the second, $V_1$ has $-1$ and $V_2$ has $2$. Written as a matrix,

$$\begin{bmatrix} 2.5 & -1 \\ -1 & 2 \end{bmatrix} \begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} 12 \\ 0 \end{bmatrix}$$

The second row says $V_1 = 2V_2$. Put that into the first row, $2.5 \times 2V_2 - V_2 = 12$, which is $5V_2 - V_2 = 12$, so $V_2 = 3\,\text{V}$ and $V_1 = 6\,\text{V}$. The source supplies $(12 - 6)/1 = 6\,\text{mA}$.

Let's check that by following the current at node 1. We have 6 mA arriving through $R_1$. Leaving, there's $6/2 = 3\,\text{mA}$ down through $R_2$ and $(6-3)/1 = 3\,\text{mA}$ across through $R_3$. Six in, six out.
:::

The matrix is called the conductance matrix $G$, and the whole system has the form $G\mathbf{v} = \mathbf{i}$: node voltages on the left, the currents the sources push in on the right. It's exactly the kind of system we solved in [the linear-algebra lesson](lesson:linear-algebra).

:::think
Look at the matrix in the example. Without redoing the algebra, what do its diagonal entries and its off-diagonal entries mean physically? Why is it symmetric?

---

Each diagonal entry $G_{nn}$ is the total conductance connected to node $n$. For node 1 that's $1/1 + 1/2 + 1/1 = 2.5\,\text{mS}$ (conductance is $1/R$, and one over a kilohm is a millisiemens). Each off-diagonal entry $G_{nm}$ is minus the conductance directly between nodes $n$ and $m$, here $-1/R_3 = -1\,\text{mS}$. A resistor between $n$ and $m$ shows up in row $n$ and in row $m$ with the same value, and that's why $G$ is symmetric.

So you can write $G$ down just by looking at the circuit, without writing KCL out at all. The right-hand side holds what the sources inject, and here the 12 V source behind $R_1$ pushes in $12/R_1 = 12\,\text{mA}$, the current it would give if node 1 were held at 0 V.
:::

A circuit simulator, including the one in these lessons, builds this same [[linear-system|linear system]] and solves it, with a few additions. Voltage sources go in as extra equations, with their currents as extra unknowns, which is called "modified nodal analysis". Capacitors and inductors are turned into resistors and sources at each time step. Nonlinear parts such as diodes are linearized, and the system is solved again and again until it converges. Every time you move a slider in the simulator, a matrix like ours gets solved.

```problem
id: node-one
level: 1
quick: true
params:
  V1: {choice: [5, 9, 12]}
  V2: {choice: [3.3, 5, 9]}
  R1: {choice: [1000, 2200, 4700]}
  R2: {choice: [1000, 2200, 4700]}
  R3: {choice: [1000, 2200, 3300, 4700, 10000]}
derived:
  G: 1 / R1 + 1 / R2 + 1 / R3
  Iin: V1 / R1 + V2 / R2
  Vx: Iin / G
require: V1 != V2
prompt: |
  Node X connects to a ${{V1}}\,\text{V}$ source through $R_1 = {{R1}}\,\Omega$, to a ${{V2}}\,\text{V}$ source through $R_2 = {{R2}}\,\Omega$, and to ground through $R_3 = {{R3}}\,\Omega$. Both sources are referenced to ground. Find $V_X$.
answer: Vx
unit: V
hints:
  - |
    Write KCL at X, one term for each resistor: $(V_X - V_1)/R_1 + (V_X - V_2)/R_2 + V_X/R_3 = 0$.
  - Collect the $V_X$ terms. What multiplies $V_X$ is the total conductance at X.
solution: |
  There's one unknown node, so we need one equation. Write KCL at X, counting the current leaving through each of the three resistors:

  $$\frac{V_X - {{V1}}}{ {{R1}} } + \frac{V_X - {{V2}}}{ {{R2}} } + \frac{V_X}{ {{R3}} } = 0$$

  Collect the $V_X$ terms. What multiplies $V_X$ is the total conductance at the node, $G = 1/R_1 + 1/R_2 + 1/R_3 = {{G:4}}\,\text{S}$. The terms without $V_X$ move to the right, where they're the current the two sources inject, $V_1/R_1 + V_2/R_2 = {{Iin:4}}\,\text{A}$. So

  $$V_X = \frac{ {{Iin:4}}\,\text{A} }{ {{G:4}}\,\text{S} } \approx {{Vx:3}}\,\text{V}$$

  Does that look right? $V_X$ comes out below the larger source voltage, and it has to, because $R_3$ is pulling the node toward 0 V.
```

```problem
id: node-two
level: 2
params:
  Vs: {choice: [5, 9, 12, 15]}
  R1: {choice: [1, 2.2, 4.7]}
  R2: {choice: [1, 2.2, 4.7, 10]}
  R3: {choice: [1, 2.2, 4.7]}
  R4: {choice: [1, 2.2, 4.7, 10]}
derived:
  a: 1 / R1 + 1 / R2 + 1 / R3
  b: 1 / R3
  d: 1 / R3 + 1 / R4
  det: a * d - b * b
  V1: (Vs / R1) * d / det
  V2: (Vs / R1) * b / det
prompt: |
  A ${{Vs}}\,\text{V}$ source feeds node 1 through $R_1 = {{R1}}\,\text{k}\Omega$. Node 1 has $R_2 = {{R2}}\,\text{k}\Omega$ to ground and $R_3 = {{R3}}\,\text{k}\Omega$ to node 2. Node 2 has $R_4 = {{R4}}\,\text{k}\Omega$ to ground. Find $V_2$.
answer: V2
unit: V
hints:
  - There are two unknown nodes, so you need two KCL equations. Work in kΩ and mA and the numbers stay small.
  - |
    You can write the system by inspection. The conductance matrix is $\begin{bmatrix} 1/R_1 + 1/R_2 + 1/R_3 & -1/R_3 \\ -1/R_3 & 1/R_3 + 1/R_4 \end{bmatrix}$ and the source vector is $(V_s/R_1,\ 0)$.
solution: |
  This is the circuit of the worked example with new values, so we can write the system by inspection. Each diagonal entry is the total conductance at its node, the off-diagonal entries are minus the conductance of $R_3$, which joins the two nodes, and the source pushes $V_s/R_1$ into node 1. In kΩ and mA,

  $$\begin{bmatrix} {{a:4}} & -{{b:4}} \\ -{{b:4}} & {{d:4}} \end{bmatrix} \begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} {{Vs}}/{{R1}} \\ 0 \end{bmatrix}$$

  The determinant is the product of the two diagonal entries less the square of the off-diagonal one:

  $$\left(\tfrac{1}{ {{R1}} } + \tfrac{1}{ {{R2}} } + \tfrac{1}{ {{R3}} }\right)\left(\tfrac{1}{ {{R3}} } + \tfrac{1}{ {{R4}} }\right) - \left(\tfrac{1}{ {{R3}} }\right)^2 = {{det:4}}$$

  Cramer's rule then gives each voltage as a ratio of determinants:

  $$V_1 = \frac{({{Vs}}/{{R1}}) \times {{d:4}}}{ {{det:4}} } \approx {{V1:3}}\,\text{V}, \qquad V_2 = \frac{({{Vs}}/{{R1}}) \times {{b:4}}}{ {{det:4}} } \approx {{V2:3}}\,\text{V}$$

  There's a quick check on these. Node 2 hangs off node 1 through $R_3$ with $R_4$ to ground, so it's a divider of $V_1$, and $V_2$ should equal $V_1 R_4/(R_3 + R_4)$.
```

## Superposition

The node equations $G\mathbf{v} = \mathbf{i}$ are linear, and that one fact carries the rest of the lesson.

The solution is $\mathbf{v} = G^{-1}\mathbf{i}$, and the sources appear only in $\mathbf{i}$. Suppose a circuit has two sources. Then $\mathbf{i}$ is the sum of two vectors, what the first source injects and what the second injects, and multiplying a sum by $G^{-1}$ gives the sum of the products. So we can solve the circuit with only the first source present, solve it again with only the second, and add the two answers. That's called [[superposition-principle|superposition]].

One thing needs care, which is what "only the first source present" means for the other one. We don't pull it out of the circuit. We set its value to zero, and a voltage source set to 0 V holds its two ends at the same voltage, which is just what a wire does. A current source set to 0 A passes no current, so it's a gap.

:::key[Superposition]
In a linear circuit, every voltage and current is the sum of the contributions of each independent source acting alone, with the others switched off. A voltage source switched off is a wire (0 V); a current source switched off is an open circuit (0 A).
:::

::widget{name="circuit-lab" circuit="superposition-two-sources"}

In this circuit B1 (12 V) is connected to node X through R1 (1 kΩ) and B2 (5 V) through R2 (2.2 kΩ), and R3 (3.3 kΩ) runs from X to ground. With both sources on, $V_X = 8.12\,\text{V}$. Now drag **B2** to 0, and $V_X$ reads 6.83 V. That's what B1 contributes by itself. Put B2 back and drag **B1** to 0, and you get 1.29 V, which is B2's share. And $6.83 + 1.29 = 8.12$, as promised.

:::warning[Power does not superpose]
Power is quadratic in current ($I^2R$), so the power in a resistor is *not* the sum of the powers from each source alone. Try it on R3 above. B1 alone puts $6.83^2/3.3 = 14.1\,\text{mW}$ into it and B2 alone $1.29^2/3.3 = 0.5\,\text{mW}$, but with both on it dissipates $8.12^2/3.3 = 20.0\,\text{mW}$. Superpose currents and voltages, and compute the power from the totals.
:::

```problem
id: superposition-node
level: 2
params:
  V1: {choice: [6, 9, 12]}
  V2: {choice: [3, 5, 9]}
  R: {choice: [1000, 2200, 4700]}
derived:
  vA: V1 / 3
  vB: V2 / 3
  vx: vA + vB
require: V1 != V2
prompt: |
  Three equal resistors of ${{R}}\,\Omega$ meet at node X. The far end of the first is held at ${{V1}}\,\text{V}$ by a source, the far end of the second at ${{V2}}\,\text{V}$ by another, and the third goes to ground. Use superposition (one source at a time) to find $V_X$.
answer: vx
unit: V
hints:
  - Switch the second source off, which makes it a wire to ground. The first source then sees $R$ in series with $R \parallel R$.
solution: |
  Take the first source alone. The second source is switched off, so it's a wire, and now two of the resistors run from X to ground side by side, $R \parallel R = R/2$. The first source drives a divider with $R$ on top and $R/2$ below:

  $$V_X' = {{V1}} \times \frac{R/2}{R + R/2} = \frac{ {{V1}} }{3} = {{vA:4}}\,\text{V}$$

  Now the second source alone. The circuit is the same with the two sources swapped, so by symmetry $V_X'' = {{V2}}/3 = {{vB:4}}\,\text{V}$. Add the two:

  $$V_X = {{vA:4}} + {{vB:4}} = {{vx:4}}\,\text{V}$$

  Notice that the value of $R$ never came into it, only the fact that the three are equal. $V_X$ is the average of the three end voltages ${{V1}}$, ${{V2}}$ and 0.
```

```problem
id: how-dry-is-the-connector
level: 3
params:
  Vs: {choice: [3.3, 5]}
  R1: {choice: [4.7, 10, 22]}
  R2: {choice: [4.7, 10, 22]}
  d: {choice: [2, 3, 5, 8, 10]}
derived:
  V0: Vs * R2 / (R1 + R2)
  Rp: R1 * R2 / (R1 + R2)
  rest: 28 - V0
  Rk: Rp * (1000 * rest / d - 1)
  RM: Rk / 1000
require: V0 > 1
prompt: |
  In a connector on the side of a rocket, the pin that carries a sensor's signal sits next to a pin at $28\,\text{V}$. When the connector gets damp, a little current creeps across the plastic from one pin to the other.

  The sensor's circuit is a divider on ${{Vs}}\,\text{V}$, ${{R1}}\,\text{k}\Omega$ on top and ${{R2}}\,\text{k}\Omega$ below, with the signal taken from the middle. Everything shares one ground. The reading mustn't shift by more than ${{d}}\,\text{mV}$ because of the leak.

  Before every launch a technician measures the insulation resistance between the two pins. What's the lowest value they may accept, in megohms?
answer: RM
unit: MΩ
tolerance: 0.03
hints:
  - Draw the leak as a resistor from 28 V to the signal pin. Now the circuit has two sources.
  - Switched off, a source is a wire. Take them one at a time, and remember that the leak resistor is still there when it's the 28 V that's off.
  - Or write the currents at the signal node.
solution: |
  The leak is a resistor $R_x$ from the $28\,\text{V}$ pin to the signal node, and the node now has two sources pulling on it. The divider alone holds it at ${{Vs}} \times {{R2}}/({{R1}} + {{R2}}) \approx {{V0}}\,\text{V}$, behind a resistance of ${{R1}} \parallel {{R2}} \approx {{Rp}}\,\text{k}\Omega$. Call those $V_0$ and $R_p$.

  Take the sources one at a time. With the 28 V off, $R_x$ goes to ground and loads the divider, so the node gets $V_0R_x/(R_x + R_p)$. With the divider's supply off, the 28 V drives $R_x$ over $R_p$ and adds $28\,R_p/(R_x + R_p)$. Add the two, take away $V_0$, and the shift is

  $$\frac{V_0R_x + 28R_p}{R_x + R_p} - V_0 = (28 - V_0)\,\frac{R_p}{R_x + R_p}$$

  That makes sense: what drives the leak is the *difference* between the two pins, ${{rest}}\,\text{V}$. Set the shift to ${{d}}\,\text{mV}$ and solve:

  $$R_x = R_p\left(\frac{28 - V_0}{\text{shift}} - 1\right) = {{Rp}}\,\text{k}\Omega \times \left(\frac{ {{rest}} }{ {{d}}\times10^{-3} } - 1\right) \approx {{RM:3}}\,\text{M}\Omega$$

  Clean, dry connectors measure in the gigohms, so a reading anywhere near this limit already says that water has got in.
```

## Thévenin's theorem

Now for the thing I promised at the start, which I still find a little surprising. Take any network of resistors and sources, as tangled as you like, and pick two of its terminals. What does the network look like to whatever we connect there?

We can guess part of the answer. If we draw current out of the terminals, their voltage ought to sag, because that current has to get through some of the network's resistors on its way out, and it drops voltage across them. What we can't guess is how the sag depends on the current, and it might be a different complicated curve for every network.

Linearity says it isn't. Imagine the load replaced by a test source that draws a current $I$ out of the terminals, whatever $I$ we choose, and ask what the terminal voltage $V$ is. The circuit now has the network's own sources and our test source, so by superposition $V$ is a sum of two pieces.

For the first piece, switch the test current off. Then $I = 0$, the terminals are open, and the network's own sources produce some voltage across them. That's the open-circuit voltage, $V_{\text{oc}}$.

For the second piece, switch the network's sources off and leave the test current on. What's left inside is nothing but resistors, and from the outside a network of resistors is just one resistance, the one you'd measure looking into the terminals. Call it $R_{\text{th}}$.

:::think
What does the current $I$, drawn out through that one resistance, do to the terminal voltage by itself? Get its sign right, and then add the two pieces.

```formula
lhs: V
answer: Voc - Rth * I
vars: [Voc, Rth, I]
symbols: {Voc: 'V_{\text{oc}}', Rth: 'R_{\text{th}}'}
catch:
  - answer: Voc + Rth * I
    say: With that sign, the harder you load the network, the higher its voltage climbs. Which way does current run through a resistor, uphill or downhill?
  - answer: -Rth * I
    say: That's the second piece. The network's own sources are still there.
  - answer: Rth * I
    say: That's the size of the second piece. Does it raise the terminals or lower them? And the first piece has to be added.
```

---

The current runs out through $R_{\text{th}}$ to get to the terminal, and current runs downhill in a resistor, so with the sources off the terminal sits $R_{\text{th}}I$ *below* zero, by [[ohms-law|Ohm's law]]. The second piece is $-R_{\text{th}}I$, and the sum is

$$V = V_{\text{oc}} - R_{\text{th}}\,I$$
:::

That's a straight line in the $(I, V)$ plane, and two numbers fix it. Now think of the simplest thing that has the same line. A battery of voltage $V_{\text{oc}}$ in series with a resistor $R_{\text{th}}$ does: with no current its terminals show $V_{\text{oc}}$, and a current $I$ drops $R_{\text{th}}I$ across the resistor. A load only ever experiences the network through the voltage and current at the terminals, so if the two obey the same line, no load can tell them apart.

The line also gives a second way to find $R_{\text{th}}$. Short the terminals together, so that $V = 0$, and the line gives the current that flows, the short-circuit current $I_{\text{sc}} = V_{\text{oc}}/R_{\text{th}}$. So $R_{\text{th}} = V_{\text{oc}}/I_{\text{sc}}$.

::figure[A tangled network on the left and one source behind one resistor on the right. Both obey the line $V = V_{\text{th}} - R_{\text{th}}I$ ($V_{\text{th}}$ is another name for $V_{\text{oc}}$), so a load connected at A and B can't tell which one it's connected to.]{src="figures/circuit-analysis-thevenin.svg" alt="Left: a dashed box containing two batteries and three resistors, with terminals A and B; a current I is drawn out of A and the terminal voltage is V. Right: a single source V-th in series with a resistor R-th, with the same terminals, current and voltage, and the equation V equals V-th minus R-th times I."}

:::key[Thévenin's theorem]
Seen from two terminals, any linear network behaves exactly like a source $V_{\text{th}}$ in series with a resistance $R_{\text{th}}$.

- $V_{\text{th}}$ is the **open-circuit voltage** at the terminals.
- $R_{\text{th}}$ is the resistance **looking into the terminals with every source switched off**, or equivalently $V_{\text{oc}}/I_{\text{sc}}$, open-circuit voltage over short-circuit current.
:::

The same line can be drawn as a different pair of parts. The [[norton-equivalent]] is a current source $I_N = V_{\text{th}}/R_{\text{th}}$, which is the short-circuit current, in parallel with $R_{\text{th}}$. It holds the same two numbers, and we use whichever form makes the next step easier.

You've met a [[thevenin-equivalent]] already, without the name. In the last lesson a loaded divider turned out to act like its unloaded voltage, $V_{\text{in}}R_2/(R_1+R_2)$, sitting behind a resistance $R_1\parallel R_2$. Now we can see why it had to.

::widget{name="circuit-lab" circuit="thevenin-match"}

On the left, B1 (12 V), R1 and R2 (2 kΩ each) and R3 (1.2 kΩ) make a network with output A. On the right there's a bare source VTH and a resistor RTH with output B. Work out $V_{\text{th}}$ and $R_{\text{th}}$ of the left network on paper, set **VTH** and **RTH** to match, and then close both load switches. If your values are right, A and B read the same with the loads off (6.00 V) and with them on (1.88 V on the readout, 1.875 V exactly).

:::think
Find $V_{\text{th}}$ and $R_{\text{th}}$ for the left-hand network before touching the sliders.

---

Start with the open-circuit voltage. With nothing connected at A, no current flows in R3, so there's no drop across it and A sits at the same voltage as the midpoint of the divider, $12 \times 2/(2+2) = 6\,\text{V}$.

For the resistance, switch the source off, which means replacing B1 with a wire. Now look into A. We go through R3, and then there are two ways to ground, R1 through the wire and R2 directly, so R3 is in series with $R_1\parallel R_2 = 1\,\text{k}\Omega$. That makes $R_{\text{th}} = 1.2 + 1 = 2.2\,\text{k}\Omega$.

With the 1 kΩ load attached, the equivalent is a plain [[voltage-divider|divider]], $6 \times 1/(1 + 2.2) = 1.875\,\text{V}$. We got the loaded voltage of the real network without solving the real network again.
:::

```problem
id: thevenin-divider
level: 2
params:
  Vin: {choice: [5, 9, 12, 24]}
  R1: {choice: [1000, 2200, 4700, 10000]}
  R2: {choice: [1000, 2200, 4700, 10000]}
  RL: {choice: [1000, 4700, 10000, 47000]}
derived:
  Vth: Vin * R2 / (R1 + R2)
  Rth: R1 * R2 / (R1 + R2)
  VL: Vth * RL / (RL + Rth)
prompt: |
  A divider has $R_1 = {{R1}}\,\Omega$ (top) and $R_2 = {{R2}}\,\Omega$ (bottom) on ${{Vin}}\,\text{V}$. Find its Thévenin equivalent, and use it to find the output voltage when a ${{RL}}\,\Omega$ load is connected.
answer: VL
unit: V
hints:
  - |
    $V_{\text{th}}$ is what the divider puts out with no load. For $R_{\text{th}}$, replace the source by a wire and look into the output.
solution: |
  First the open-circuit voltage, which is just the unloaded divider: $V_{\text{th}} = {{Vin}} \times {{R2}}/({{R1}} + {{R2}}) = {{Vth:4}}\,\text{V}$.

  Next the resistance. Replace the source by a wire, and $R_1$ now runs from the output to ground just as $R_2$ does. Looking into the output we see the two in parallel, $R_{\text{th}} = R_1 \parallel R_2 = {{Rth:4}}\,\Omega$.

  Now connect the load to the equivalent. The load and $R_{\text{th}}$ form a divider of $V_{\text{th}}$:

  $$V_L = {{Vth:4}} \times \frac{ {{RL}} }{ {{RL}} + {{Rth:4}} } \approx {{VL:3}}\,\text{V}$$
```

```problem
id: short-and-open
level: 2
params:
  Voc: {range: [2.8, 4.8], step: 0.1}
  Isc: {range: [0.6, 2.4], step: 0.05}
  Ra: {choice: [22, 33, 47]}
  Rb: {choice: [10, 15, 27]}
derived:
  Rth: Voc / Isc
  Rl: Ra * Rb / (Ra + Rb)
  V: Voc * Rl / (Rl + Rth)
  low: 100 * (1 - V / Voc)
prompt: |
  A pressure sensor has turned up without its data sheet. On the bench, at a steady pressure, a $10\,\text{M}\Omega$ voltmeter across its output reads ${{Voc:.1f}}\,\text{V}$. Then somebody picks up the meter with the red lead still in the mA jack and touches it to the same two terminals. This time nothing blows, and it reads ${{Isc:.2f}}\,\text{mA}$.

  In the rocket, two boxes will be connected to that output side by side: a recorder with an input resistance of ${{Ra}}\,\text{k}\Omega$, and a telemetry unit with ${{Rb}}\,\text{k}\Omega$. What voltage will they see at that same pressure? (Take whatever is inside the sensor to be sources and resistors.)
answer: V
unit: V
hints:
  - An ammeter is almost a wire. So what two facts about the sensor do you have?
  - What does a network look like from two of its terminals?
solution: |
  You can't see inside the sensor, and you don't need to. From its two terminals it's one source behind one resistance, and the two readings give you both. The voltmeter draws next to nothing, so it read the open-circuit voltage. The ammeter is nearly a wire, so by accident somebody has measured the short-circuit current:

  $$R_{\text{th}} = \frac{V_{\text{oc}}}{I_{\text{sc}}} = \frac{ {{Voc:.1f}}\,\text{V} }{ {{Isc:.2f}}\,\text{mA} } \approx {{Rth}}\,\text{k}\Omega$$

  The two boxes are in parallel, so together they load it with ${{Ra}} \parallel {{Rb}} \approx {{Rl}}\,\text{k}\Omega$, and that forms a divider with $R_{\text{th}}$:

  $$V = {{Voc:.1f}} \times \frac{ {{Rl}} }{ {{Rl}} + {{Rth}} } \approx {{V:3}}\,\text{V}$$

  That's ${{low:2}}\,\%$ low, so both boxes would report a pressure that's wrong by a good deal. They need a buffer in front of them, or a calibration done with both of them connected.
```

## A battery as a Thévenin source

The Thévenin equivalent you'll meet most often is a battery, and it's the one we began with. Every cell behaves like an ideal voltage $E$ behind an [[internal-resistance]] $R_{\text{int}}$, so when it delivers a current $I$ its terminal voltage is $E - IR_{\text{int}}$. That's the Thévenin line again, with $E$ as $V_{\text{oc}}$.

::widget{name="circuit-lab" circuit="battery-sag"}

B1 and RINT together model one LiPo cell, 3.7 V behind 50 mΩ. (That's a plausible value for a small cell. A real cell's specifications give its own.) Close **S1** to connect the 1 Ω load. A current of 3.52 A flows and the terminal voltage sags to 3.52 V, so we've already lost 0.18 V inside the cell.

Now ask more of it. Drag **Load RL** down to 51 mΩ, the standard resistor value nearest RINT. The cell delivers 36.3 A and its terminals sit at 1.89 V, about half of 3.7 V. The load and the cell's own interior each take about 66 W (67.1 W and 65.8 W). That's the *most* power this cell can deliver to any load, and to get it we're putting about as much again into heating the cell.

And there are the resets from the opening. A big current through even a few tens of milliohms is a real voltage drop. If the four servos together pulled, say, 8 A from a pack with 50 mΩ inside it, the terminals would drop by $8 \times 0.05 = 0.4\,\text{V}$ for as long as the servos were moving, and a regulator with little margin would drop out.

Why should the most power come when the load equals the internal resistance? Look at the two extremes first, because both deliver nothing. A short circuit draws the largest current the cell can give, but there's no voltage across a short, so no power. An open circuit has the full voltage across it and no current. So the best load is somewhere in between, and we can find it. The cell's $E$ drives the load and the internal resistance in series, so the current is $I = E/(R_L + R_{\text{int}})$, and the load receives

$$P_L = I^2 R_L = \frac{E^2 R_L}{(R_L + R_{\text{int}})^2}$$

To find the top of that curve, differentiate with respect to $R_L$ by the product rule, treating $P_L$ as $E^2 R_L$ times $(R_L + R_{\text{int}})^{-2}$:

$$\begin{aligned} \frac{dP_L}{dR_L} &= \frac{E^2}{(R_L + R_{\text{int}})^2} - \frac{2E^2 R_L}{(R_L + R_{\text{int}})^3} \\[6pt] &= E^2\,\frac{(R_L + R_{\text{int}}) - 2R_L}{(R_L + R_{\text{int}})^3} \end{aligned}$$

This is zero when the numerator is, $(R_L + R_{\text{int}}) - 2R_L = 0$, so $R_L = R_{\text{int}}$.

:::think
So what's the most power this source can give to any load at all?

```formula
lhs: P_{\max}
answer: E^2 / (4 * Rint)
vars: [E, Rint]
symbols: {Rint: 'R_{\text{int}}'}
catch:
  - answer: E^2 / Rint
    say: That's a dead short, and all of that heat is inside the cell. What are the voltage and the current when the load is matched?
  - answer: E^2 / (2 * Rint)
    say: That's everything the cell gives out. The load gets only its share.
```

---

At that point the two resistances split $E$ evenly, so the terminal voltage is $E/2$. The current is $E/2R_{\text{int}}$, half of the short-circuit current $E/R_{\text{int}}$. Multiply them and

$$P_{\max} = \frac{E^2}{4R_{\text{int}}}$$

where the 4 is the two halves.
:::

For 3.7 V and 50 mΩ that's $3.7^2/(4 \times 0.05) = 68\,\text{W}$. The simulator showed 67 W, a bit less because its load is 51 mΩ and the switch has a small resistance of its own.

The same current flows through an equal resistance inside the source, so an equal power is spent there. Matching the load gets you the most power and an efficiency of only one half, which is a poor bargain for a battery.

```problem
id: battery-rint
level: 3
params:
  E: {choice: [3.85, 7.7, 11.55]}
  Ri: {range: [10, 120], step: 5}
  RL: {choice: [0.5, 1, 2, 4.7]}
derived:
  VL: round(E * RL / (RL + Ri / 1000), 3)
  I: VL / RL
  Rint: RL * (E / VL - 1)
  mOhm: 1000 * Rint
prompt: |
  To measure a LiPo pack's internal resistance, you first read its voltage with no load, ${{E}}\,\text{V}$. Then you connect a ${{RL}}\,\Omega$ power resistor across it and, within a second, read ${{VL:.3f}}\,\text{V}$. What is the pack's internal resistance, in milliohms?
answer: mOhm
unit: mΩ
tolerance: 0.03
hints:
  - The reading with no load is $V_{\text{th}}$. Under load, the pack's internal resistance and the resistor form a divider.
  - Find the load current first, $I = V_L/R_L$.
solution: |
  We know the voltage across the resistor and its resistance, so we know the current, $I = V_L/R_L = {{VL:.3f}}/{{RL}} = {{I:4}}\,\text{A}$. The same current flows inside the pack, and the voltage that went missing, ${{E}} - {{VL:.3f}}$, is what it drops across the internal resistance:

  $$R_{\text{int}} = \frac{E - V_L}{I} = R_L\left(\frac{E}{V_L} - 1\right) = {{mOhm:3}}\,\text{m}\Omega$$

  Two practical points. Read the loaded voltage quickly, before the pack warms up and its chemistry shifts. And use as large a current as the pack safely allows, because the drop you're measuring is small and the meter's resolution is what limits the accuracy.
```

```problem
id: how-many-servos
level: 2
params:
  E: {range: [7.6, 8.2], step: 0.05}
  r: {range: [45, 90], step: 1}
  I1: {range: [1.2, 1.8], step: 0.1}
  Is: {range: [2, 3], step: 0.1}
  Vmin: {choice: [6.8, 7]}
derived:
  I2: I1 + Is
  V1: round(E - I1 * r / 1000, 3)
  V2: round(E - I2 * r / 1000, 3)
  dV: V1 - V2
  R: dV / Is
  RmO: 1000 * R
  E1: V1 + I1 * R
  Imax: (E1 - Vmin) / R
  each: (Imax - I1) / Is
  n: floor(each)
require: [each > 1.15, each < 7.9, each - floor(each) > 0.15, each - floor(each) < 0.85]
prompt: |
  The rocket from the start of the lesson is on the bench. You'd like to know what its pack has inside it, but you can't take a reading with nothing connected, because the flight computer has to stay on. So you take two readings at the pack's terminals, with two different currents.
steps:
  - ask: |
      With a current $I_1$ the terminals read $V_1$. With a larger current $I_2$ they read $V_2$. What's the pack's internal resistance?
    lhs: R_{\text{int}}
    answer: (V1 - V2) / (I2 - I1)
    vars: {V1: [7.6, 8], V2: [7, 7.5], I1: [1, 2], I2: [3, 5]}
    catch:
      - {answer: (V1 - V2) / I2, say: "The pack was already delivering a current when you took the first reading."}
      - {answer: (V2 - V1) / (I2 - I1), say: "That comes out negative. Which of the two voltages is the higher?"}
      - {answer: (I2 - I1) / (V1 - V2), say: "Upside down. Check the units."}
    hints:
      - Write the pack's line, $V = E - IR_{\text{int}}$, twice. You don't know $E$, so get rid of it.
    solution: |
      Both readings lie on the pack's line, $V_1 = E - I_1R_{\text{int}}$ and $V_2 = E - I_2R_{\text{int}}$. Subtract the second from the first, and the unknown $E$ goes:

      $$V_1 - V_2 = (I_2 - I_1)\,R_{\text{int}} \qquad\Longrightarrow\qquad R_{\text{int}} = \frac{V_1 - V_2}{I_2 - I_1}$$
  - ask: |
      The computer and the video transmitter by themselves draw ${{I1:.1f}}\,\text{A}$, and the terminals read ${{V1:.3f}}\,\text{V}$. Then you hold one fin so that its servo stalls. The current goes up to ${{I2:.1f}}\,\text{A}$ and the terminals drop to ${{V2:.3f}}\,\text{V}$. What's the internal resistance, in milliohms?
    answer: RmO
    unit: mΩ
    tolerance: 0.03
    solution: |
      $$R_{\text{int}} = \frac{ {{V1:.3f}} - {{V2:.3f}} }{ {{I2:.1f}} - {{I1:.1f}} } = \frac{ {{dV:.3f}}\,\text{V} }{ {{Is:.1f}}\,\text{A} } \approx {{RmO:3}}\,\text{m}\Omega$$
  - ask: |
      The computer resets if the pack's terminals fall below ${{Vmin:.1f}}\,\text{V}$. Every stalled servo takes as much current as the one you held. How many could stall at the same moment without resetting the computer? (Go by what the pack can stand, even if that's more servos than the rocket has.)
    answer: n
    abs: 0.1
    hints:
      - What current brings the terminals down to the limit? The computer and the transmitter take some of it.
      - Your two readings give you $E$ as well.
    solution: |
      Run the line back to zero current for the pack's $E$, which is ${{V1:.3f}} + {{I1:.1f}} \times {{R}} \approx {{E1:.2f}}\,\text{V}$. The terminals reach ${{Vmin:.1f}}\,\text{V}$ when

      $$I = \frac{ {{E1:.2f}} - {{Vmin:.1f}} }{ {{R}} } \approx {{Imax:3}}\,\text{A}$$

      The computer and the transmitter take ${{I1:.1f}}\,\text{A}$ of that, and the rest is enough for ${{each:3}}$ servos at ${{Is:.1f}}\,\text{A}$ each. So ${{n}}$ of them may stall together.

      This rocket has four, and at launch they can all move at once. If your number is below four you know why it resets on the pad. If it's only just four or five I still wouldn't fly it, because the pack's voltage falls as it runs down, and its resistance goes up in the cold.
```

```problem
id: hot-wire-cutter
level: 3
params:
  r: {range: [1.5, 2.2], step: 0.1}
  P: {range: [5, 8], step: 0.5}
  w: {range: [40, 80], step: 5}
derived:
  b: 81 / P - 2 * r
  disc: b^2 - 4 * r^2
  big: (b + sqrt(disc)) / 2
  small: (b - sqrt(disc)) / 2
  cm: 100 * big / w
  cms: 100 * small / w
  Vbig: 9 * big / (big + r)
  Vsmall: 9 * small / (small + r)
require: [disc > 1, Vbig > 5.4]
prompt: |
  A small rocket lets go of its parachute line by melting it. A piece of resistance wire is wound around the line and connected across a 9 V battery, and it has to give off ${{P}}\,\text{W}$ to do the job.

  The battery is at $9.0\,\text{V}$ with nothing connected, and it has ${{r:.1f}}\,\Omega$ inside it. The wire comes on a reel, at ${{w}}\,\Omega$ per meter. The same battery also runs the altimeter, which stops working if its supply falls below $5\,\text{V}$.

  How long a piece do you cut, in centimeters?
answer: cm
unit: cm
tolerance: 0.03
hints:
  - Write the power in the wire in terms of its resistance. The battery's own resistance is in the loop too.
  - You'll get a quadratic. What does each of its two answers do to the battery's terminals?
solution: |
  The wire, $R$, and the battery's own ${{r:.1f}}\,\Omega$ are in one loop, so the current is $9/(R + {{r:.1f}})$ and the wire gets $I^2R$. We want that to be ${{P}}\,\text{W}$:

  $$\frac{81\,R}{(R + {{r:.1f}})^2} = {{P}}$$

  Multiply out and divide by ${{P}}$, and it's a quadratic, $R^2 - {{b}}\,R + {{r:.1f}}^2 = 0$. Its two solutions are

  $$R \approx {{big}}\,\Omega \qquad\text{and}\qquad R \approx {{small}}\,\Omega$$

  There are two because the power is zero for a short and zero for an open circuit, with a top in between, so every smaller power is reached once on the way up and once on the way down. Both wires get ${{P}}\,\text{W}$. They don't treat the battery alike. With the small one the terminals drop to $9 \times {{small}}/({{small}} + {{r:.1f}}) \approx {{Vsmall:2}}\,\text{V}$, the altimeter goes dead, and most of the heat is inside the battery. With the large one they stay at ${{Vbig:2}}\,\text{V}$. So cut the long piece:

  $$\frac{ {{big}}\,\Omega }{ {{w}}\,\Omega/\text{m} } \times 100 \approx {{cm:3}}\,\text{cm}$$

  Then test it with a battery that's cold and half used, because the resistance inside it will have gone up.
```

```problem
id: stop-the-resets
type: self
level: 3
prompt: |
  A rocket's flight computer resets whenever all four servos move. You've measured this much:

  - The pack reads $8.1\,\text{V}$ when almost no current is flowing.
  - With all four servos straining, the current from the pack is $10\,\text{A}$, and the voltage at the *computer's* supply pins is $6.6\,\text{V}$. It needs $6.8\,\text{V}$.
  - The pack's label gives its internal resistance as $40\,\text{m}\Omega$.
  - From the pack, one pair of wires runs through a connector and a switch to the board that feeds the computer and the servos.

  A colleague wants to order an expensive pack with half the internal resistance. Write your recommendation. Say what the new pack would do for the voltage at the computer, with a number, what you'd do instead and what voltage that would give, and one measurement that would show whether you're right before anybody spends money.
rubric:
  - The pack accounts for only 0.4 V of the 1.5 V that's lost. The other 1.1 V, or about 110 mΩ, is in the shared wires, connector and switch
  - A 20 mΩ pack gives back 0.2 V, which brings the computer to 6.8 V and leaves no margin
  - Gives the computer its own pair of wires from the pack's terminals (or shortens and thickens the shared path), and predicts about 7.7 V there
  - Measures the voltage at the pack's own terminals with the servos straining. It should read about 7.7 V
solution: |
  "I wouldn't order the pack yet. We lose $8.1 - 6.6 = 1.5\,\text{V}$ at 10 A, so there are $150\,\text{m}\Omega$ between the source inside the pack and the computer. The pack is 40 of those and takes $0.4\,\text{V}$. The other $110\,\text{m}\Omega$, and $1.1\,\text{V}$, must be in the wires, the connector and the switch. A pack with half the resistance gives back $10 \times 0.02 = 0.2\,\text{V}$. That puts the computer at $6.8\,\text{V}$, exactly on its limit.

  "The trouble is that the computer shares those $110\,\text{m}\Omega$ with the servos, so it feels their current. Give it a separate pair of thin wires, straight from the pack's terminals. Its own current is small and drops next to nothing in them, so it would see what the terminals have, about $8.1 - 0.4 = 7.7\,\text{V}$, with the servos straining as hard as they like. The servos go on losing their 1.1 V, and I'd still find out where, because at 10 A that's 11 W of heat, and a connector may be cooking.

  "To check, put a meter right on the pack's terminals and strain the servos. I expect about $7.7\,\text{V}$. If it reads close to $6.6\,\text{V}$, I'm wrong, the pack is far worse than its label, and you should order the new one."
```

## Input and output impedance, and the bridge

Thévenin's theorem turns every connection between two circuits into the same picture. Whatever is doing the driving is a source $V_{\text{th}}$ behind some resistance, which we call its [[output-impedance]] $R_{\text{out}}$. Whatever is being driven is a load of some resistance, its [[input-impedance]] $R_{\text{in}}$. The two make a divider, and the load sees

$$V_{\text{load}} = V_{\text{th}}\,\frac{R_{\text{in}}}{R_{\text{in}} + R_{\text{out}}}$$

If $R_{\text{in}}$ is much bigger than $R_{\text{out}}$ the fraction is nearly 1 and the load gets nearly all of the signal. So the rule about [[loading-effect|loading]] a divider from the last lesson is really a rule about everything: **a low output impedance should drive a high input impedance.** A meter with 10 MΩ of input resistance reading a 5 kΩ divider is fine. A flight computer's ADC reading a 100 kΩ thermistor network may not be. ("Impedance" generalizes resistance to AC signals, as [the lesson on AC and impedance](lesson:ac-impedance-filters) explains. For DC the two are the same.)

Sensors bring one more difficulty. Take a platinum resistance temperature detector, a Pt1000 RTD. It's 1,000 Ω at 0 °C and changes by only about 3.85 Ω per °C. Put it in a divider with a 1,000 Ω resistor on 5 V and a one-degree change moves the output by about 5 mV, out of 2.5 V. If we want to resolve a tenth of a degree we have to see half a millivolt riding on top of 2.5 V. Amplifying doesn't help, because whatever gain we give the half millivolt we also give the 2.5 V.

What we'd like is to subtract the 2.5 V off before we amplify, and the standard way to do that is a [[wheatstone-bridge]]. It's two dividers fed from the same supply, with the output taken *between* their midpoints. One divider is fixed, $R_1$ over $R_2$, and the other has the sensor $R_T$ as its bottom arm under $R_3$. Each midpoint sits at its own divider's fraction of the supply,

$$V_a = V_s\,\frac{R_2}{R_1 + R_2}, \qquad V_b = V_s\,\frac{R_T}{R_3 + R_T}$$

and the output is the difference of the two. The fractions are equal when the ratios match, $R_1/R_2 = R_3/R_T$. Then the bridge is **balanced** and the output is exactly zero, and it's zero whatever the supply voltage is, since both midpoints are the same fraction of the same $V_s$.

Now let the sensor change a little. Say all four arms are equal to $R$ and the sensor becomes $R(1 + \Delta)$. The fixed side stays at exactly half the supply.

:::think
Find the midpoint of the sensor's side, and then the size of the output when $\Delta$ is small. Keep only the first power of $\Delta$.

```formula
lhs: V_b - V_a
answer: Vs * D / 4
vars: [Vs, D]
symbols: {Vs: V_s, D: \Delta}
catch:
  - answer: Vs * D / (2 * (2 + D))
    say: That's exact, and you're nearly there. Now let Δ be small compared with 2.
  - answer: Vs * D / 2
    say: The sensor is in the bottom of its fraction too, so the total resistance has gone up as well.
  - answer: Vs / 2 + Vs * D / 4
    say: That's the midpoint of the sensor's side. Take off the fixed side.
```

---

The sensor's divider fraction is

$$\begin{aligned} \frac{R(1 + \Delta)}{R + R(1 + \Delta)} &= \frac{1 + \Delta}{2 + \Delta} = \frac12\cdot\frac{1 + \Delta}{1 + \Delta/2} \\[6pt] &\approx \frac12\,(1 + \Delta)\left(1 - \frac{\Delta}{2}\right) \\[6pt] &\approx \frac12 + \frac{\Delta}{4} \end{aligned}$$

where I've used $1/(1+x) \approx 1 - x$ for small $x$ and dropped the $\Delta^2$ term. The fixed side is still at exactly $\tfrac12$, so the output has a size of about $V_s\,\Delta/4$.
:::

So the output is about $V_s\,\Delta/4$. It's proportional to the fractional change in the sensor and to the supply, and it's centered on zero, so an amplifier can magnify it without magnifying any 2.5 V along with it.

::widget{name="circuit-lab" circuit="wheatstone-bridge"}

All arms are 1 kΩ except the RTD RT, at 1,100 Ω (about 26 °C), and $V_{ab}$ reads −119 mV. Drag **R3 (balance)** to 1.1 kΩ and the bridge balances. Now drag R3 back to 1 kΩ, click RT and type `1.001k`. That puts the bridge one ohm off balance, which for a Pt1000 is about a quarter of a degree (RT's label now reads 1.001 kΩ). $V_{ab}$ reads −1.25 mV, and our formula agrees: $5\,\text{V} \times 0.001/4 = 1.25\,\text{mV}$.

```problem
id: bridge-output
level: 2
params:
  Vs: {choice: [2.5, 3.3, 5, 10]}
  R: {choice: [120, 350, 1000]}
  dpct: {range: [0.1, 2], step: 0.1}
derived:
  RT: R * (1 + dpct / 100)
  Vb: Vs * RT / (R + RT)
  Va: Vs / 2
  Vab: 1000 * (Va - Vb)
  mag: abs(Vab)
  approx: 1000 * Vs * dpct / 100 / 4
prompt: |
  A Wheatstone bridge is excited with ${{Vs}}\,\text{V}$. Three arms are ${{R}}\,\Omega$; the fourth is a sensor that has risen ${{dpct}}\,\%$ above ${{R}}\,\Omega$. The sensor is the bottom arm of its divider. What is the magnitude of the bridge output, in millivolts?
answer: mag
unit: mV
hints:
  - The fixed divider has two equal arms, so its midpoint is at exactly half the supply.
  - |
    The midpoint of the sensor's divider is at $V_s R_T/(R + R_T)$, with $R_T = R(1 + \Delta)$.
solution: |
  The fixed divider has two equal arms, so its midpoint is at half the supply, $V_a = {{Vs}}/2 = {{Va:4}}\,\text{V}$.

  In the sensor's divider the bottom arm is now $R_T = {{RT:5}}\,\Omega$, so $V_b = {{Vs}} \times {{RT:5}}/({{R}} + {{RT:5}}) = {{Vb:7}}\,\text{V}$. Keep all of those digits, because the next step subtracts most of them away. The output is the difference between the two midpoints:

  $$|V_a - V_b| = {{mag:3}}\,\text{mV}$$

  Compare the small-change formula, $V_s\,\Delta R/(4R) = {{approx:3}}\,\text{mV}$. It's close, and it shows the output is proportional to the fractional change and to the excitation voltage. A [[strain-gauge]] (gauge factor about 2) at 1,000 microstrain changes by about 0.2%, so outputs of a few millivolts are typical. The [sensors lesson](lesson:sensors) continues from here.
```

```problem
id: why-bridge
type: self
level: 2
prompt: |
  A [[strain-gauge]] could be read with a single divider (the gauge plus a fixed resistor) by measuring its midpoint. Why do nearly all strain-gauge circuits, and many RTD ones, use a Wheatstone bridge instead? Give two reasons.
rubric:
  - The bridge output is centered on zero, so a small change is not riding on a large constant voltage; it can be amplified hard without saturating
  - At balance the output does not depend on the supply voltage, so supply drift and noise largely cancel (they would appear directly at a single divider's midpoint)
  - "(Bonus) A second, unstrained gauge in the adjacent arm cancels temperature effects, and arranging active gauges in several arms raises the output"
solution: |
  A single divider's midpoint sits near half the supply, and the signal is a change of millivolts on top of that. To resolve it you'd have to measure 2.5 V to a precision of microvolts, and any change in the supply voltage would look exactly like strain.

  The bridge subtracts a matching fixed divider, so the output is near zero and contains only the change, which an [[instrumentation-amplifier]] can then amplify a thousandfold. At balance the output is zero whatever the supply is, so supply drift largely cancels. And if you put an identical but unstrained gauge in the neighboring arm, the two gauges respond to temperature together and that cancels as well.
```

```problem
id: finish-the-loaded-bridge
level: 2
params:
  Vs: {choice: [3.3, 5, 10]}
  pct: {range: [10, 40], step: 5}
  Rm: {choice: [1.5, 2, 3, 5]}
derived:
  RT: 1 + pct / 100
  g: 1 / Rm
  ga: 2 + g
  gb: 1 + 1 / RT + g
  det: ga * gb - g^2
  Va: Vs * (gb + g) / det
  Vb: Vs * (ga + g) / det
  out: 1000 * (Vb - Va)
  open: 1000 * Vs * (RT / (1 + RT) - 0.5)
prompt: |
  This one is half done, and you finish it.

  A Wheatstone bridge has a ${{Vs}}\,\text{V}$ supply, three arms of $1\,\text{k}\Omega$, and a sensor of ${{RT}}\,\text{k}\Omega$ as the lower arm on the right. Somebody has connected an old moving-needle indicator across the middle, from midpoint a on the left to midpoint b on the right, and its resistance is only ${{Rm}}\,\text{k}\Omega$. You want to know what it will show.

  With the indicator in place no two resistors are in series or in parallel, so there's nothing to merge.

  **First,** the currents leaving node a, in milliamps, with the resistances in kilohms:

  $$\frac{V_a - {{Vs}} }{1} + \frac{V_a}{1} + \frac{V_a - V_b}{ {{Rm}} } = 0$$

  **Second,** the same at node b:

  $$\frac{V_b - {{Vs}} }{1} + \frac{V_b}{ {{RT}} } + \frac{V_b - V_a}{ {{Rm}} } = 0$$

  **Third,** finish it. What's the voltage across the indicator, $V_b - V_a$, in millivolts? (The two are close together, so keep five figures until you've subtracted.)
answer: out
unit: mV
tolerance: 0.03
hints:
  - Collect the terms first. Each equation has a multiple of $V_a$ and a multiple of $V_b$ on the left and the supply on the right.
  - Solve one equation for $V_a$ and put it into the other, or use Cramer's rule.
solution: |
  Collect the terms. In each equation the node's own voltage is multiplied by the total conductance at that node, and the other one by minus the conductance of the indicator, $1/{{Rm}} \approx {{g}}$:

  $$\begin{bmatrix} {{ga:5}} & -{{g:5}} \\ -{{g:5}} & {{gb:5}} \end{bmatrix} \begin{bmatrix} V_a \\ V_b \end{bmatrix} = \begin{bmatrix} {{Vs}} \\ {{Vs}} \end{bmatrix}$$

  The determinant is ${{ga:5}} \times {{gb:5}} - {{g:5}}^2 \approx {{det:5}}$, and Cramer's rule gives

  $$V_a = \frac{ {{Vs}} \times ({{gb:5}} + {{g:5}})}{ {{det:5}} } \approx {{Va:5}}\,\text{V}, \qquad V_b = \frac{ {{Vs}} \times ({{ga:5}} + {{g:5}})}{ {{det:5}} } \approx {{Vb:5}}\,\text{V}$$

  So the indicator has $V_b - V_a \approx {{out:3}}\,\text{mV}$ across it.

  With nothing connected across the middle the two midpoints would be ${{open:3}}\,\text{mV}$ apart, so the indicator has pulled its own reading down by loading the bridge. An amplifier with an input of many megohms wouldn't.
```

```problem
id: display-reads-wrong
level: 3
params:
  T0: {range: [-80, 120], step: 5}
  Vs: {choice: [2.5, 3.3, 5]}
derived:
  x: 0.00385 * T0
  V: round(1000 * Vs * x / (2 * (2 + x)), 1)
  Td: 4 * V / 1000 / Vs / 0.00385
  D: 0.00385 * Td
  xt: 2 * D / (2 - D)
  T: xt / 0.00385
  off: Td - T
require: abs(T0) >= 40
prompt: |
  A tank thermometer is a Pt1000, $1{,}000\,\Omega$ at $0\,^\circ\text{C}$ and $3.85\,\Omega$ more for each degree. It's one arm of a bridge whose other three arms are $1{,}000\,\Omega$, on ${{Vs}}\,\text{V}$. The display takes the bridge's output $V$, positive when the sensor is above $1{,}000\,\Omega$, and works out

  $$T = \frac{4V}{V_s \times 0.00385}$$

  In a test near freezing it agreed with a reference thermometer to a tenth of a degree. Now the bridge puts out ${{V:.1f}}\,\text{mV}$, the display says ${{Td:.1f}}\,^\circ\text{C}$, and the reference thermometer says something else. The wiring and the sensor have been checked, and they're fine.

  What is the temperature of the tank?
answer: T
unit: °C
abs: 0.8
hints:
  - Where does the display's formula come from, and what was assumed on the way to it?
  - The formula keeps the first power of a small quantity, as in [the approximations lesson](lesson:approximations). How small is it here?
  - Go back to the sensor's divider fraction, before anything was dropped, and solve that for the resistance.
solution: |
  The display's formula is $V = V_s\,\Delta/4$ turned around, and that holds only while $\Delta$, the fractional change in the sensor, is small. Near freezing it was. Here ${{Td:.1f}}$ degrees would already mean a $\Delta$ of ${{D:3}}$, and that isn't small enough to drop its square. So go back to the step before the approximation:

  $$\frac{V}{V_s} = \frac{1 + \Delta}{2 + \Delta} - \frac12 = \frac{\Delta}{2(2 + \Delta)}$$

  Write $D$ for $4V/V_s$, which is the display's idea of $\Delta$, about ${{D:4}}$. Then $D(2 + \Delta) = 2\Delta$, and

  $$\Delta = \frac{2D}{2 - D} \approx {{xt:4}}, \qquad T = \frac{ {{xt:4}} }{0.00385} \approx {{T:3}}\,^\circ\text{C}$$

  The display is ${{off:.1f}}$ degrees out. It always reads low, too cool for a warm tank and too cold for a cold one, because the output of a bridge isn't a straight line. The cure costs nothing: put the exact formula in the display.
```

:::recap
- Node analysis takes the node voltages as unknowns, writes KCL at each node and solves $G\mathbf{v} = \mathbf{i}$. $G$ holds the total conductance at each node on the diagonal and minus each shared conductance off it. Simulators do exactly this.
- With several sources, superposition adds the effect of each acting alone, the others switched off (voltage sources to wires, current sources to open circuits). It does not apply to power.
- By Thévenin's theorem, any linear two-terminal network is $V_{\text{oc}}$ behind $R_{\text{th}}$ (found with the sources off, or as $V_{\text{oc}}/I_{\text{sc}}$). The Norton form is $I_{\text{sc}}$ in parallel with the same $R_{\text{th}}$.
- A battery is a Thévenin source, and its internal resistance is measured from the sag under a known load.
- A high input impedance should be driven from a low output impedance. Small changes of resistance are read with a balanced bridge.
:::
