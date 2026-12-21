---
id: circuit-analysis
title: Node Analysis, Thévenin and Superposition
summary: A method that solves any linear circuit by turning the crank, and the theorem that lets you replace a whole
  network by one source and one resistor.
minutes: 40
prereqs:
  - kirchhoff-dividers
  - linear-algebra
exercises:
  - kirchhoff-dividers
  - linear-algebra
objectives:
  - Write node-voltage equations as a linear system and solve them
  - Use superposition to split a circuit with several sources into simpler ones
  - Find the Thévenin and Norton equivalents of a network, and measure a battery's internal resistance
  - Explain source and load impedance, and why the Wheatstone bridge is the standard front end for resistive sensors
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

:::example[Two nodes]
A 12 V source feeds node 1 through $R_1 = 1\,\text{k}\Omega$. Node 1 has $R_2 = 2\,\text{k}\Omega$ to ground and $R_3 = 1\,\text{k}\Omega$ to node 2. Node 2 has $R_4 = 1\,\text{k}\Omega$ to ground. Find $V_1$ and $V_2$.

---

Let's work in kilohms and milliamps, because volts divided by kilohms comes out in milliamps and we never have to write a power of ten.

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

## Thévenin's theorem

Now for the thing I promised at the start, which I still find a little surprising. Take any network of resistors and sources, as tangled as you like, and pick two of its terminals. What does the network look like to whatever we connect there?

We can guess part of the answer. If we draw current out of the terminals, their voltage ought to sag, because that current has to get through some of the network's resistors on its way out, and it drops voltage across them. What we can't guess is how the sag depends on the current, and it might be a different complicated curve for every network.

Linearity says it isn't. Imagine the load replaced by a test source that draws a current $I$ out of the terminals, whatever $I$ we choose, and ask what the terminal voltage $V$ is. The circuit now has the network's own sources and our test source, so by superposition $V$ is a sum of two pieces.

For the first piece, switch the test current off. Then $I = 0$, the terminals are open, and the network's own sources produce some voltage across them. That's the open-circuit voltage, $V_{\text{oc}}$.

For the second piece, switch the network's sources off and leave the test current on. What's left inside is nothing but resistors, and from the outside a network of resistors is just one resistance, the one you'd measure looking into the terminals. Call it $R_{\text{th}}$. Drawing $I$ out through it lowers the terminal voltage by $R_{\text{th}}I$, which is [[ohms-law|Ohm's law]].

Add the two pieces:

$$V = V_{\text{oc}} - R_{\text{th}}\,I$$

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

At that point the two resistances split $E$ evenly, so the terminal voltage is $E/2$. The current is $E/2R_{\text{int}}$, half of the short-circuit current $E/R_{\text{int}}$. Multiply them and $P_{\max} = E^2/4R_{\text{int}}$, where the 4 is the two halves. For 3.7 V and 50 mΩ that's $3.7^2/(4 \times 0.05) = 68\,\text{W}$. The simulator showed 67 W, a bit less because its load is 51 mΩ and the switch has a small resistance of its own.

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

## Input and output impedance, and the bridge

Thévenin's theorem turns every connection between two circuits into the same picture. Whatever is doing the driving is a source $V_{\text{th}}$ behind some resistance, which we call its [[output-impedance]] $R_{\text{out}}$. Whatever is being driven is a load of some resistance, its [[input-impedance]] $R_{\text{in}}$. The two make a divider, and the load sees

$$V_{\text{load}} = V_{\text{th}}\,\frac{R_{\text{in}}}{R_{\text{in}} + R_{\text{out}}}$$

If $R_{\text{in}}$ is much bigger than $R_{\text{out}}$ the fraction is nearly 1 and the load gets nearly all of the signal. So the rule about [[loading-effect|loading]] a divider from the last lesson is really a rule about everything: **a low output impedance should drive a high input impedance.** A meter with 10 MΩ of input resistance reading a 5 kΩ divider is fine. A flight computer's ADC reading a 100 kΩ thermistor network may not be. ("Impedance" generalizes resistance to AC signals, as [the lesson on AC and impedance](lesson:ac-impedance-filters) explains. For DC the two are the same.)

Sensors bring one more difficulty. Take a platinum resistance temperature detector, a Pt1000 RTD. It's 1,000 Ω at 0 °C and changes by only about 3.85 Ω per °C. Put it in a divider with a 1,000 Ω resistor on 5 V and a one-degree change moves the output by about 5 mV, out of 2.5 V. If we want to resolve a tenth of a degree we have to see half a millivolt riding on top of 2.5 V. Amplifying doesn't help, because whatever gain we give the half millivolt we also give the 2.5 V.

What we'd like is to subtract the 2.5 V off before we amplify, and the standard way to do that is a [[wheatstone-bridge]]. It's two dividers fed from the same supply, with the output taken *between* their midpoints. One divider is fixed, $R_1$ over $R_2$, and the other has the sensor $R_T$ as its bottom arm under $R_3$. Each midpoint sits at its own divider's fraction of the supply,

$$V_a = V_s\,\frac{R_2}{R_1 + R_2}, \qquad V_b = V_s\,\frac{R_T}{R_3 + R_T}$$

and the output is the difference of the two. The fractions are equal when the ratios match, $R_1/R_2 = R_3/R_T$. Then the bridge is **balanced** and the output is exactly zero, and it's zero whatever the supply voltage is, since both midpoints are the same fraction of the same $V_s$.

Now let the sensor change a little. Say all four arms are equal to $R$ and the sensor becomes $R(1 + \Delta)$. Its divider fraction is

$$\begin{aligned} \frac{R(1 + \Delta)}{R + R(1 + \Delta)} &= \frac{1 + \Delta}{2 + \Delta} = \frac12\cdot\frac{1 + \Delta}{1 + \Delta/2} \\[6pt] &\approx \frac12\,(1 + \Delta)\left(1 - \frac{\Delta}{2}\right) \\[6pt] &\approx \frac12 + \frac{\Delta}{4} \end{aligned}$$

where I've used $1/(1+x) \approx 1 - x$ for small $x$ and dropped the $\Delta^2$ term. The fixed side is still at exactly $\tfrac12$, so the output has a size of about $V_s\,\Delta/4$. It's proportional to the fractional change in the sensor and to the supply, and it's centered on zero, so an amplifier can magnify it without magnifying any 2.5 V along with it.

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

:::recap
- Node analysis takes the node voltages as unknowns, writes KCL at each node and solves $G\mathbf{v} = \mathbf{i}$. $G$ holds the total conductance at each node on the diagonal and minus each shared conductance off it. Simulators do exactly this.
- With several sources, superposition adds the effect of each acting alone, the others switched off (voltage sources to wires, current sources to open circuits). It does not apply to power.
- By Thévenin's theorem, any linear two-terminal network is $V_{\text{oc}}$ behind $R_{\text{th}}$ (found with the sources off, or as $V_{\text{oc}}/I_{\text{sc}}$). The Norton form is $I_{\text{sc}}$ in parallel with the same $R_{\text{th}}$.
- A battery is a Thévenin source, and its internal resistance is measured from the sag under a known load.
- A high input impedance should be driven from a low output impedance. Small changes of resistance are read with a balanced bridge.
:::
