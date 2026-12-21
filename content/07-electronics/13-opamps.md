---
id: opamps
title: Op-Amps
summary: How negative feedback turns an op-amp's huge, sloppy gain into a precise one, and how amplifiers, buffers and comparators get a real sensor's signal ready for an ADC.
minutes: 42
prereqs:
  - circuit-analysis
  - ac-impedance-filters
exercises:
  - circuit-analysis
objectives:
  - Derive the closed-loop gain from finite open-loop gain, and the golden rules as its limit
  - Design inverting, non-inverting, buffer and difference amplifiers
  - Explain comparators, saturation and rail limits
  - Condition a bridge sensor signal for an ADC, within the limits of a real op-amp
terms:
  - operational-amplifier
  - golden-rules
  - negative-feedback
  - inverting-amplifier
  - non-inverting-amplifier
  - comparator
  - instrumentation-amplifier
  - wheatstone-bridge
  - gain-bandwidth-product
notes: "Negative feedback here is the same idea as in the Control part; plant the seed. Strain gauge bridge →
  instrumentation amp → ADC as the rocket example (thrust stand load cell). circuit-lab presets:
  opamp-noninverting, opamp-inverting, opamp-buffer, bridge-difference-amp, opamp-comparator."
---

Bolt a small solid motor to a thrust stand. Under it sits a load cell, which is four strain gauges wired in a bridge, and its rating is 2 mV per volt of excitation at full load. We give it 5 V of excitation, so the whole thrust curve, the ignition spike and the plateau and the tail-off, fits inside **ten millivolts**. Now look at what has to read it. A 10-bit ADC, the kind in a basic microcontroller, covers 0 to 3.3 V in about a thousand steps, so each step is about 3 mV. Wire the bridge straight to it and the entire burn is three or four counts tall.

So the signal has to be multiplied by a few hundred before the ADC sees it. The multiplying has to be accurate, it has to stay put as the temperature drifts, and it mustn't load the bridge. The part that does all this has eight legs and costs less than a coffee. What's odd about it is that its own gain is enormous and sloppy, different by a factor of several from one chip to the next, and it turns out that this is exactly what you want to build a precise amplifier from.

## A huge gain, tamed by feedback

An [[operational-amplifier]], op-amp for short, has two inputs, called $V_+$ and $V_-$, and one output. All it does is amplify the difference between the two inputs:

$$V_\text{out} = A\,(V_+ - V_-)$$

The number $A$ is the open-loop gain, and it's something like $10^5$ to $10^6$. It also varies by a factor of several between parts and with temperature, so you can't count on its value. Used just like this, the op-amp is useless as an amplifier. A difference of 0.1 mV between the inputs already asks for 10 V at the output, and our 10 mV bridge signal would ask for a thousand.

What we do instead is take a fraction $\beta$ of the output and feed it back to the − input, so that the op-amp works against its own output. If the output climbs too high, the − input climbs with it, the difference between the inputs shrinks, and the output comes back down. This is [[negative-feedback]]. It's the same idea the [feedback lesson](lesson:feedback) in the Control part uses to keep a rocket standing on its engine, running here at megahertz instead of hertz.

Let's take the simplest case. The signal $V_\text{in}$ goes straight to $V_+$. From the output, two resistors run in series down to ground, $R_f$ on top and $R_g$ underneath, and the point between them is wired to $V_-$. That pair is a voltage divider, and as long as nothing draws current from its mid-point it hands on the bottom resistor's share of the voltage across it:

$$V_- = \beta V_\text{out}, \qquad \beta = \frac{R_g}{R_g + R_f}$$

:::think
Substitute $V_- = \beta V_\text{out}$ into $V_\text{out} = A(V_\text{in} - V_-)$ and solve for the closed-loop gain $G = V_\text{out}/V_\text{in}$. What does $G$ become as $A \to \infty$?

---

The op-amp sees $V_\text{in} - \beta V_\text{out}$ across its inputs and multiplies it by $A$. Multiply out the bracket, and notice that the output is now on both sides. Bring it all to the left:

$$
\begin{aligned}
V_\text{out} &= A V_\text{in} - A\beta V_\text{out} \\
V_\text{out}(1 + A\beta) &= A V_\text{in}
\end{aligned}
$$

Divide by $V_\text{in}$ and by $1 + A\beta$, and then pull out a factor of $1/\beta$ so we can see what's left over:

$$G = \frac{A}{1 + A\beta} = \frac{1}{\beta}\cdot\frac{A\beta}{1 + A\beta}$$

When $A$ is very large, the 1 in the denominator is nothing next to $A\beta$, so the second factor goes to 1 and $G \to 1/\beta = 1 + R_f/R_g$. The gain is set by two resistors, and the op-amp's own gain has dropped out.
:::

How good is this with a real, finite $A$? Divide the top and bottom of $A/(1 + A\beta)$ by $A\beta$:

$$G = \frac{V_\text{out}}{V_\text{in}} = \frac{A}{1 + A\beta} = \frac{1/\beta}{1 + 1/(A\beta)}$$

In this form the gain is the ideal $1/\beta$, spoiled only by the small correction $1/(A\beta)$ underneath it. Put in numbers. With $R_f = 10\,\text{k}\Omega$ and $R_g = 1\,\text{k}\Omega$ we have $\beta = 1/11$, and with $A = 10^5$ the product $A\beta$ is about 9,100. So $G = 10.9988$ instead of 11, which is an error of 0.01%. Now suppose the next chip out of the tube has only half the gain. The error doubles, to 0.02%, and that's all that happens. We've traded a huge gain we couldn't trust for a modest one we can.

The product $A\beta$ is what a signal gets multiplied by in going once around the loop, and it's called the loop gain. You'll meet it again in the feedback lesson as $L_0$, with the same factor $1 + L_0$ turning up everywhere for the same reason.

Two rules, one from that huge gain and one from the chip itself, let you analyze almost any op-amp circuit in a line or two. The first comes from turning the gain around. If $V_\text{out} = A(V_+ - V_-)$, then the difference between the inputs is $V_\text{out}/A$, and with the output at a few volts and $A$ near $10^5$ that's tens of microvolts. The figure shows it for our gain-of-11 amplifier with half a volt going in.

::figure[The non-inverting amplifier with 0.5 V in. Feedback holds the − input within 55 µV of the + input, so for any practical purpose the two inputs sit at the same voltage, and no current flows into either.]{src="figures/opamps-virtual-short.svg" alt="A non-inverting amplifier: 0.5 V on the + input, a divider of 10 kilohms from the output to the − input and 1 kilohm from the − input to ground. With an open-loop gain of 100,000 the output is 5.4994 V, the − input sits at 0.499945 V, and the difference between the inputs is only 55 microvolts, the output divided by the gain. No current enters either input."}

The second rule isn't about feedback at all. The inputs of the chip are built to draw almost no current, picoamps to nanoamps, which next to the currents in the resistors around them is nothing. That's what let us treat $R_f$ and $R_g$ as a plain divider a moment ago.

:::key[The golden rules (negative feedback, output not at a rail)]
1. **The output does whatever is necessary to make $V_+ = V_-$.** (Because $V_+ - V_- = V_\text{out}/A$, which is microvolts.)
2. **No current flows into either input.** (A property of the chip: input currents are picoamps to nanoamps.)
:::

Keep the two apart in your head, because they fail for different reasons. Rule 1 is something the feedback loop does, so it holds only while there is negative feedback and the loop is in control. Rule 2 is a fact about the chip, and it holds whenever the inputs stay within the range the datasheet allows.

```problem
id: closed-loop-exact
type: expression
level: 2
vars: {A: [1000, 1000000], b: [0.01, 1]}
prompt: |
  An op-amp with open-loop gain `A` has a fraction `b` of its output fed back to its − input, and the signal on its + input. Write the exact closed-loop gain $V_\text{out}/V_\text{in}$.
answer: A / (1 + A * b)
answerTex: \frac{A}{1 + A\beta}
solution: |
  The op-amp multiplies the difference between its inputs by $A$, and the − input is at $\beta V_\text{out}$, so $V_\text{out} = A(V_\text{in} - \beta V_\text{out})$. The output is on both sides. Collect it on the left, $V_\text{out}(1 + A\beta) = A V_\text{in}$, and divide:

  $$G = \frac{A}{1 + A\beta}$$

  When $A\beta \gg 1$ this is very nearly $1/\beta$, so it's the feedback network that sets the gain and the op-amp hardly matters.
```

## Non-inverting and inverting amplifiers

The circuit we've just worked through is the [[non-inverting-amplifier]], and with the golden rules in hand we can do it again in one line. Rule 1 says $V_-$ must equal $V_\text{in}$. But $V_-$ is the mid-point of the divider, which is $V_\text{out}\,R_g/(R_g + R_f)$, so the output has to sit at $V_\text{out} = V_\text{in}(1 + R_f/R_g)$ to make that true. And by rule 2 the signal source feeds an input that takes no current, so the amplifier's input resistance is, for practical purposes, infinite.

::widget{name="circuit-lab" circuit="opamp-noninverting"}

The preset starts with $R_f = 10\,\text{k}\Omega$ and $R_g = 1\,\text{k}\Omega$, a gain of 11, so the 0.5 V sine comes out with an amplitude of 5.5 V. Drag **Rf** and **Rg** until the gain is 5, and the goal is checked off. Then put the gain back up to 11, raise **Input amplitude**, and watch the tops of the output flatten at ±12 V. Those are the op-amp's supply rails, and no amount of feedback can push the output past them, because the chip has nothing higher to connect it to. While the output is stuck there the loop has lost control, and rule 1 doesn't hold.

Now let's turn the circuit around. Ground $V_+$, feed the signal through a resistor $R_\text{in}$ into $V_-$, and connect $R_f$ from the output back to $V_-$. This is the [[inverting-amplifier]].

:::think
By rule 1, what voltage sits on $V_-$? By rule 2, where must the current through $R_\text{in}$ go? Use both to find $V_\text{out}/V_\text{in}$.

---

$V_+$ is grounded, so rule 1 holds $V_-$ at 0 V. People call this point a *virtual ground*, because it sits at zero volts without being connected to ground. That puts the whole input voltage across $R_\text{in}$, so the current through it is $V_\text{in}/R_\text{in}$.

By rule 2 none of that current can go into the op-amp, and the only other way out of the node is $R_f$. So all of it flows on through $R_f$, and by Ohm's law it drops $R_f\,V_\text{in}/R_\text{in}$ along the way. The current is flowing away from the 0 V node, so the output end of $R_f$ is that far *below* 0 V:

$$V_\text{out} = -\frac{R_f}{R_\text{in}}\,V_\text{in}$$
:::

There's a picture of this that I find easier to hold on to than the algebra. The same current runs through both resistors, and the same current means the same volts lost per ohm. So if you walk along the chain from the input end to the output end, the voltage falls in one straight line, and that line has to pass through zero at the − input. It behaves like a lever on a pivot, and the figure draws it that way. The input sets the slope, $V_\text{in}/R_\text{in}$ volts per ohm, and $R_f$ ohms past the pivot the line has reached $R_f V_\text{in}/R_\text{in}$ below zero. So the gain is a ratio of two resistors again, and it's negative because the output is on the other side of the pivot.

::figure[The inverting amplifier as a lever. With the resistors drawn to length in proportion to their resistance, the voltage along them is a straight line pivoting at the virtual ground, so the output swings 2.2 times as far as the input, the other way.]{src="figures/opamps-lever.svg" alt="An inverting amplifier with its input resistor of 10 kilohms and its feedback resistor of 22 kilohms drawn end to end, their lengths in proportion. Above them the voltage along the chain is a straight line: +1 V at the input end, 0 V at the junction with the − input, which acts as a pivot, and −2.2 V at the output end. The same current flows through both resistors."}

::widget{name="circuit-lab" circuit="opamp-inverting"}

With **Rin** = 10 kΩ and **Rf** = 22 kΩ the scope shows the output 2.2 times larger than the input and upside down. Set a gain of 10 (Rf = 100 kΩ) to check off the goal. Then hover over the − input of U1, and you'll see it stay within 50 µV of 0 V while the input swings back and forth. That's $V_\text{out}/A$ again.

The inverting circuit has a cost, and it's the input resistance. The far end of $R_\text{in}$ is held at (virtual) ground, so the source is driving a resistor $R_\text{in}$ to ground and has to supply $V_\text{in}/R_\text{in}$ of current. The non-inverting circuit asked its source for nothing.

:::rule[Choosing resistors]
Keep feedback resistors between about 1 kΩ and 1 MΩ. Go much lower and the op-amp has to supply milliamps into its own feedback network. Go much higher and the nanoamp input currents and stray capacitance, which we've been ignoring, start to matter.
:::

```problem
id: noninv-gain
level: 1
quick: true
params:
  rf: {choice: [4.7, 10, 22, 33, 47, 68, 100]}
  rg: {choice: [1, 2.2, 4.7, 10]}
  vin: {range: [0.05, 0.5], step: 0.01}
derived:
  g: 1 + rf / rg
  vout: g * vin
require: vout < 11
prompts:
  - |
    A non-inverting amplifier has $R_f = {{rf}}\,\text{k}\Omega$ and $R_g = {{rg}}\,\text{k}\Omega$. Its input is ${{vin}}\,\text{V}$ DC and the rails are ±12 V. What is the output voltage?
  - |
    A sensor gives ${{vin}}\,\text{V}$ into the + input of an op-amp whose feedback divider is $R_f = {{rf}}\,\text{k}\Omega$ (output to −) and $R_g = {{rg}}\,\text{k}\Omega$ (− to ground). Find $V_\text{out}$ (rails ±12 V).
answer: vout
unit: V
hint: The gain of a non-inverting amplifier is $1 + R_f/R_g$.
solution: |
  The feedback divider sets the gain:

  $$G = 1 + \frac{R_f}{R_g} = 1 + \frac{ {{rf}} }{ {{rg}} } = {{g:4}}$$

  So the output is the input times that:

  $$V_\text{out} = {{g:4}} \times {{vin}}\,\text{V} \approx {{vout:3}}\,\text{V}$$

  That's inside the ±12 V rails, so the output isn't clipped and the answer stands.
```

```problem
id: inverting-clip
level: 2
params:
  rin: {choice: [1, 2.2, 4.7, 10]}
  rf: {choice: [10, 22, 47, 100]}
  vin: {range: [0.05, 1], step: 0.05}
  vr: {choice: [5, 9, 12, 15]}
derived:
  g: rf / rin
  ideal: -g * vin
  vout: clamp(ideal, -vr, vr)
prompt: |
  An inverting amplifier has $R_\text{in} = {{rin}}\,\text{k}\Omega$ and $R_f = {{rf}}\,\text{k}\Omega$. Its output can swing between $-{{vr}}\,\text{V}$ and $+{{vr}}\,\text{V}$. The input is $+{{vin}}\,\text{V}$ DC. What is the output voltage (with its sign)?
answer: vout
unit: V
hints:
  - The ideal output is $-(R_f/R_\text{in})\,V_\text{in}$.
  - The output can't go beyond the rails. If the ideal answer does, the output sits at the rail.
solution: |
  The ideal gain is $-R_f/R_\text{in} = -{{rf}}/{{rin}} = -{{g:4}}$, so the ideal output is

  $$-\frac{ {{rf}} }{ {{rin}} } \times {{vin}}\,\text{V} = {{ideal:4}}\,\text{V}$$

  The output can only reach $\pm{{vr}}\,\text{V}$, so it gives the ideal value if that lies between the rails and stops at the rail if it doesn't: $V_\text{out} = {{vout:4}}\,\text{V}$. Whenever the ideal value lies beyond the rail, the op-amp is saturated. Feedback has lost control, and the − input is no longer at virtual ground.
```

## Buffers

Take the non-inverting amplifier and set $R_f = 0$ and $R_g = \infty$, which is to say, replace $R_f$ with a wire and leave $R_g$ out. The output is now connected straight to $V_-$, so $\beta = 1$ and $V_\text{out} = V_\text{in}$.

An amplifier with a gain of one sounds pointless. But think back to the [[loading-effect]] in [the divider lesson](lesson:kirchhoff-dividers). A divider is a source with a [[thevenin-equivalent|Thévenin]] resistance, and when you hang a load on it that's comparable to that resistance, the load pulls the output down. What we'd like is something to put in between that looks at the divider's voltage without taking any current from it, and then supplies the load from somewhere else. That's what this circuit is. A unity-gain *buffer* has nearly infinite [[input-impedance]] and nearly zero [[output-impedance]], so it copies a voltage without disturbing it.

::widget{name="circuit-lab" circuit="opamp-buffer"}

This is the same 9 V divider of two 10 kΩ resistors as in the divider lesson, with a follower put in after it. Close S1 with **Connect the load**, and turn **Load RL** down to 1 kΩ, or even 100 Ω. Vout stays at 4.50 V in the simulation. Without the buffer, a 10 kΩ load pulls the same divider down to 3.0 V.

The load current hasn't gone away, of course. It now comes out of the op-amp's output, and a real part can only give a few tens of milliamps (the datasheet has the figure), so a real buffer may not manage 100 Ω the way the simulated one does.

```problem
id: buffer-vs-load
level: 2
params:
  vs: {choice: [5, 9, 12]}
  r: {choice: [4.7, 10, 22, 47]}
  rl: {choice: [2.2, 4.7, 10, 22]}
derived:
  rp: r * rl / (r + rl)
  vload: vs * rp / (r + rp)
  vbuf: vs / 2
  diff: vbuf - vload
prompt: |
  A ${{vs}}\,\text{V}$ supply feeds a divider of two equal ${{r}}\,\text{k}\Omega$ resistors. A ${{rl}}\,\text{k}\Omega$ load is connected to the mid-point. By how many volts does the load voltage rise if a unity-gain op-amp buffer is placed between the divider and the load?
answer: diff
unit: V
hints:
  - Without the buffer, the load is in parallel with the bottom resistor.
  - With the buffer, the divider is unloaded.
solution: |
  Without the buffer, the load sits in parallel with the bottom resistor, so the bottom of the divider is ${{r}} \parallel {{rl}} = {{rp:5}}\,\text{k}\Omega$ and

  $$V_\text{load} = {{vs}} \times \frac{ {{rp:5}} }{ {{r}} + {{rp:5}} } = {{vload:4}}\,\text{V}$$

  With the buffer, the divider sees only the op-amp's input, which takes no current, so it gives its unloaded ${{vs}}/2 = {{vbuf:4}}\,\text{V}$, and the buffer copies that to the load. The rise is ${{diff:3}}\,\text{V}$.
```

## Bridges and difference amplifiers

None of these circuits will do for the bridge on the thrust stand yet, and to see why we have to look at what a bridge puts out.

A [[wheatstone-bridge]] is two dividers side by side, fed from the same excitation voltage. With four equal resistors it's balanced, and both mid-points sit at half the excitation, 2.5 V for our 5 V. Now let the gauge in the lower half of one divider stretch, so its resistance goes from $R$ to $R + \Delta R$. That mid-point moves to

$$V_\text{ex}\,\frac{R + \Delta R}{2R + \Delta R}$$

and the other one stays where it was. How far did it move? For $\Delta R \ll R$ we can work to first order. The numerator has grown by the fraction $\Delta R/R$, and the denominator by the fraction $\Delta R/2R$, half as much. So the quotient rises by the difference, the fraction $\Delta R/2R$ of its 2.5 V, which is about $V_\text{ex}\,\Delta R/(4R)$. For a 1 kΩ bridge on 5 V, a ΔR of 10 Ω moves the mid-point by 12.5 mV by this estimate, and the exact formula gives 12.4 mV.

So the signal is a dozen millivolts of *difference* between two nodes that both sit near 2.5 V. An amplifier that multiplied either node's voltage by a few hundred would be asking for hundreds of volts. We want the difference amplified and the 2.5 V the two sides share ignored.

A **difference amplifier** does that by combining an inverting and a non-inverting amplifier around one op-amp. Signal $V_1$ goes into the − input through a resistor $R_a$, with $R_f$ from the output back to the − input, exactly as in the inverting amplifier. Signal $V_2$ goes into the + input through another $R_a$, and a matching $R_f$ runs from the + input to a reference voltage $V_\text{ref}$.

We can guess the answer before doing any algebra. The inverting path should give $-(R_f/R_a)V_1$, as it did before, and the + side has been arranged so that it gives $+(R_f/R_a)V_2$. The golden rules confirm the guess. No current enters the + input, so its two resistors are a plain divider between $V_2$ and $V_\text{ref}$. The − input is held at that same voltage, and whatever current arrives through its $R_a$ has to leave through $R_f$. Put those two facts together (the algebra is in the box below) and you get

$$V_\text{out} = V_\text{ref} + \frac{R_f}{R_a}\,(V_2 - V_1)$$

Try it on the case we care about. Set $V_1 = V_2$ and the bracket is zero, so the output sits at $V_\text{ref}$ whether the two inputs are both at 2.5 V or both at 4. Anything the two inputs have in common, their *common-mode voltage*, cancels.

:::derivation[The difference amplifier, step by step]
Start on the + side. No current goes into the input, so $R_a$ and $R_f$ are a divider strung between $V_2$ and $V_\text{ref}$, and its mid-point is the average of the two ends, each weighted by the resistor on the *other* side:

$$V_+ = \frac{R_f V_2 + R_a V_\text{ref}}{R_a + R_f}$$

Now the − side. The current coming in through $R_a$ can't enter the op-amp, so it equals the current going out through $R_f$, $(V_1 - V_-)/R_a = (V_- - V_\text{out})/R_f$. Multiply through by $R_f$ and solve for the output:

$$V_\text{out} = V_-\left(1 + \frac{R_f}{R_a}\right) - \frac{R_f}{R_a}V_1$$

Rule 1 sets $V_- = V_+$, so we can put the first result into the second. The factor $1 + R_f/R_a$ is $(R_a + R_f)/R_a$, and it cancels the denominator of $V_+$, which leaves $V_-(1 + R_f/R_a) = (R_f/R_a)V_2 + V_\text{ref}$. So $V_\text{out} = V_\text{ref} + (R_f/R_a)(V_2 - V_1)$.

Look at what made that cancellation work. It needed the $R_f/R_a$ on the + side to be the same as the $R_f/R_a$ on the − side. If the two ratios differ a little, the cancellation is a little off, and some of the common-mode voltage gets through to the output.
:::

::widget{name="circuit-lab" circuit="bridge-difference-amp"}

Here $R_f/R_a = 1\,\text{M}\Omega/10\,\text{k}\Omega = 100$ and $V_\text{ref} = 2.5\,\text{V}$, so with the bridge balanced the output sits in the middle of a 0 to 5 V ADC range, and it moves up as the gauge stretches. (This gauge is in the upper half of its divider, so its mid-point goes down as it stretches, by the same amount. But that mid-point is the $V_1$ side, which counts negative, so the output still goes up.) Drag **ΔR**. At 10 Ω the bridge output reads 11.8 mV and $V_\text{out}$ is 3.68 V. Strain the gauge until $V_\text{out}$ reaches 3.5 V to check off the goal.

Did you catch that 11.8? We worked out 12.4 mV a minute ago.

:::warning[The bridge is a source with resistance too]
An unloaded bridge with ΔR = 10 Ω gives 12.4 mV, not 11.8 mV. The amplifier is loading it. Each side of the bridge has about 500 Ω of Thévenin resistance, and that sits in series with the 10 kΩ input resistor, so the effective gain from the *unloaded* bridge is $1\,\text{M}\Omega/10.5\,\text{k}\Omega \approx 95$ and not 100. The matching of the resistors matters as well. With 1% resistors the two ratios can differ by a few percent, and then some of the common-mode voltage leaks into the output, in proportion to how far it sits from $V_\text{ref}$. Here both are at 2.5 V, so there's nothing to leak. Reference the output to ground instead and the whole 2.5 V counts. At this gain it can look like an extra millivolt at the input, which is nearly a tenth of a 12 mV signal, and it changes whenever the common-mode voltage does.
:::

## The thrust-stand amplifier

So the difference amplifier has two problems. It loads the bridge, and it needs its resistors matched better than you can buy them loose. Both have the same cure. Put a buffer in front of each input, so the bridge feeds op-amp inputs that draw nothing, and have the resistors made on the chip and trimmed by laser until they match. Sold as one part, that's an [[instrumentation-amplifier]] (the INA and AD62x families are common ones). Its inputs draw almost nothing, it rejects the common-mode voltage very well, and you set its gain with a single external resistor, by a formula given on the datasheet.

That's the part for the thrust stand. All that's left is to choose the gain.

:::example[Sizing the thrust-stand amplifier]
The load cell is rated 2 mV/V at its 50 kg (490 N) capacity, and we excite it with 5 V. We want full load to give 3.0 V on a 0 to 3.3 V ADC. What gain do we need, and how much does the output change for 1 N of thrust?

---

Start with what the bridge gives at full load. The rating is per volt of excitation, so it's $2\,\text{mV/V} \times 5\,\text{V} = 10\,\text{mV}$ at 490 N.

We want that 10 mV to become 3.0 V, so the gain has to be $G = 3.0\,\text{V} / 0.010\,\text{V} = 300$.

Those 3.0 V are spread over 490 N, so at the ADC the sensitivity is $3.0\,\text{V} / 490\,\text{N} = 6.1\,\text{mV/N}$.

Why 3.0 V and not the full 3.3? The 0.3 V left over is headroom. The ignition spike can go above the motor's rated thrust, and the amplifier's output may not be able to get all the way to its rail. In the [microcontrollers lesson](lesson:microcontrollers) we'll find out what one ADC step is worth in newtons.
:::

```problem
id: load-cell-chain
level: 3
params:
  s: {choice: [1, 1.5, 2, 3]}
  vex: {choice: [3.3, 5, 10]}
  cap: {choice: [50, 100, 200, 500]}
  g: {choice: [100, 200, 250, 500]}
  f: {range: [0.1, 0.9], step: 0.05}
derived:
  fs: s * vex
  ffs: cap * 9.80665
  force: f * ffs
  vbr: fs * f
  vout: g * vbr / 1000
require: g * fs / 1000 < 4.5
prompt: |
  A load cell rated ${{s}}\,\text{mV/V}$ at ${{cap}}\,\text{kg}$ capacity is excited with ${{vex}}\,\text{V}$ and read through an instrumentation amplifier with gain ${{g}}$ (output reference 0 V). The amplifier output reads ${{vout:4}}\,\text{V}$. What force is on the load cell, in newtons? Assume the cell is linear.
answer: force
unit: N
hints:
  - Divide the output by the gain to get the bridge output in millivolts.
  - Full scale is (rating × excitation) millivolts at the capacity, which is capacity × $g_0$ newtons.
solution: |
  Work backward from the output. Undo the amplifier first: the bridge output is ${{vout:4}}\,\text{V} / {{g}} \approx {{vbr:3}}\,\text{mV}$.

  Now find what full scale looks like. The bridge gives ${{s}}\,\text{mV/V} \times {{vex}}\,\text{V} = {{fs}}\,\text{mV}$ at capacity, and capacity is a force of ${{cap}}\,\text{kg} \times 9.807\,\text{m/s}^2 = {{ffs:4}}\,\text{N}$.

  The cell is linear, so the load is the same fraction of full scale as the signal is, ${{vbr:3}}/{{fs}} \approx {{f}}$:

  $$F = {{f}} \times {{ffs:4}}\,\text{N} \approx {{force:3}}\,\text{N}$$
```

## Comparators and the rails

Take the feedback away and golden rule 1 goes with it. The output is back to $A(V_+ - V_-)$ with $A \approx 10^5$, so a millivolt of difference between the inputs is already enough to drive it into a rail. The output is now high when $V_+ > V_-$ and low otherwise, and an op-amp used this way is a [[comparator]]. It takes an analog question, such as whether the battery is above 6.6 V, and gives a logic answer.

::widget{name="circuit-lab" circuit="opamp-comparator"}

The 2 V sine goes to the + input, and **B1**, the threshold, to the − input. The rails here are 0 and 5 V, and the output is high exactly while the sine is above the threshold, which the LED shows. Drag **Threshold** up and watch the LED's on-time shrink. Above 2 V the sine never gets there, and the LED never lights.

On a flight computer this circuit is a **brown-out detector**. A divider scales the battery voltage down, a reference sets the trip point, and the comparator's output warns the processor (or cuts the pyrotechnic arming circuit) before the supply sags too low for things to work reliably. Microcontrollers have one built in to watch their own supply.

:::warning[Noise and chatter]
A noisy signal hovering near the threshold crosses it over and over, and a plain comparator toggles every time. Practical designs add a little *positive* feedback, which gives the comparator hysteresis (the circuit is a "Schmitt trigger"), so that the trip point on the way up is higher than the one on the way down, and the noise has to be bigger than the gap to cause a second toggle. Dedicated comparator chips also switch faster than op-amps and recover from saturation better. An op-amp used as a comparator is fine for slow signals such as a battery voltage.
:::

```problem
id: brownout-divider
level: 2
params:
  vtrip: {choice: [6.4, 6.6, 7.0, 9.9, 10.5]}
  vref: {choice: [1.2, 1.25, 2.5]}
  rb: {choice: [10, 22, 47]}
derived:
  ratio: vtrip / vref
  rt: rb * (ratio - 1)
prompt: |
  A brown-out detector compares a divided-down battery voltage with a ${{vref}}\,\text{V}$ reference. The divider's bottom resistor is ${{rb}}\,\text{k}\Omega$. What top resistor (in kΩ) makes the comparator trip when the battery falls to ${{vtrip}}\,\text{V}$?
answer: rt
unit: kΩ
hint: At the trip point the divider output equals the reference, so $V_\text{trip}\,R_b/(R_t + R_b) = V_\text{ref}$.
solution: |
  At the trip point the divider's output is just equal to the reference, so the divider ratio has to be $V_\text{ref}/V_\text{trip}$. Turn that upside down and subtract 1 to get $R_t$:

  $$\frac{R_b}{R_t + R_b} = \frac{V_\text{ref}}{V_\text{trip}} \quad\Longrightarrow\quad R_t = R_b\left(\frac{V_\text{trip}}{V_\text{ref}} - 1\right)$$

  $$R_t = {{rb}} \times \left(\frac{ {{vtrip}} }{ {{vref}} } - 1\right) = {{rt:3}}\,\text{k}\Omega$$

  In practice we'd pick the nearest standard value and, ideally, add some hysteresis.
```

```problem
id: why-rules-fail
type: self
level: 1
prompts:
  - |
    A classmate applies "the two inputs are at the same voltage" to an op-amp comparator with no feedback, and gets nonsense. In two or three sentences, say which golden rule failed, why it failed, and which one still holds.
  - |
    An inverting amplifier's output is stuck at the −12 V rail. Is its − input still at virtual ground, and do its inputs still draw no current? Explain in two or three sentences.
rubric:
  - Rule 1 ($V_+ = V_-$) comes from negative feedback with a huge gain; it holds only while feedback is in control and the output is not at a rail
  - Without feedback, or with the output saturated, the input difference can be anything, and the output sits at a rail
  - Rule 2 (no input current) is a property of the chip and still holds
solution: |
  Rule 1 isn't a property of the op-amp. It's what negative feedback does when it acts through a huge gain. With no feedback, as in a comparator, or with the output pinned at a rail, nothing is forcing the inputs together. They can differ by volts, and the output just sits at whichever rail the sign of the difference picks. Rule 2, no current into the inputs, is a property of the input transistors, and it holds regardless, as long as the inputs stay within their allowed range.
```

## What a real op-amp will not do

The op-amp in the simulator is ideal apart from its finite gain, $A = 10^5$, and its output rails. It has no bandwidth limit, no slew-rate limit (a cap on how fast the output can change) and no input offset. Real ones have all of these, and three figures on the datasheet decide whether our thrust-stand amplifier works.

The first is the **gain–bandwidth product**. I've been writing $A$ as if it were one number, and it's only that huge at low frequency. Above a few hertz it falls off as $1/f$, so gain times frequency stays roughly constant. That constant is the [[gain-bandwidth-product]], GBW, and $A(f) \approx \text{GBW}/f$.

What does that do to our amplifier? The closed-loop gain stays at $1/\beta$ only while the loop gain $A\beta$ is much bigger than 1, since that was the condition for the correction $1/(A\beta)$ to be small. As the frequency goes up, $A$ comes down, until it meets $1/\beta$. There $A\beta = 1$ and the op-amp has no gain to spare, and above that frequency the amplifier can only follow the falling $A$. So the bandwidth is where the two meet. Set $\text{GBW}/f = 1/\beta$ and solve for $f$, and an amplifier with noise gain $1/\beta$ has a bandwidth of about

$$f_{-3\,\text{dB}} \approx \frac{\text{GBW}}{1/\beta}$$

(Noise gain is the name for $1/\beta$. For the non-inverting amplifier it's the same thing as the signal gain.) An LM358-class op-amp has a GBW of roughly 1 MHz, so a gain of 300 leaves about 3 kHz. That's plenty for a thrust curve, and too little if you wanted to measure vibration at audio frequencies. When you need more gain and more bandwidth than one op-amp can give, you split the gain between two stages.

The second is **input offset**. The two inputs of a real op-amp aren't perfectly matched, and the effect is as if a small voltage $V_{os}$ sat in series with one of them. For inexpensive parts it's typically a fraction of a millivolt to a few millivolts. That sounds harmless until you remember that the amplifier can't tell the offset from signal, so it multiplies it by the noise gain like everything else. On the thrust stand 2 mV × 300 is 0.6 V of error, a fifth of full scale. So a load cell is **tared**, meaning the reading with no load is recorded and subtracted from every reading after it, and precision parts specify their offset in microvolts.

The third is the **rails**. Many older op-amp designs can't drive their output to within about 1 to 1.5 V of the positive supply, and some need their inputs kept away from the rails as well. A *rail-to-rail* part gets within tens of millivolts. On a 3.3 V system, losing 1.5 V at the top can decide whether the amplifier works at all.

:::rule[Reading an op-amp datasheet]
Check, in order: the supply range; the input common-mode range and output swing (rail-to-rail or not); the GBW against the gain times the highest frequency you need; and the offset voltage against the smallest signal you care about. These figures vary a great deal from part to part, so read the datasheet of the part you're actually using and don't rely on typical values.
:::

```problem
id: gbw-bandwidth
level: 2
params:
  gbw: {choice: [0.7, 1, 3, 10]}
  g: {choice: [10, 50, 100, 300, 1000]}
derived:
  bw: gbw * 1000 / g
prompts:
  - |
    An op-amp has a gain–bandwidth product of ${{gbw}}\,\text{MHz}$. It is used as a non-inverting amplifier with gain ${{g}}$. Roughly what is the amplifier's bandwidth, in kHz?
  - |
    What bandwidth (kHz) can you expect from a non-inverting stage with a gain of ${{g}}$, built with an op-amp whose GBW is ${{gbw}}\,\text{MHz}$?
answer: bw
unit: kHz
solution: |
  Gain times bandwidth is roughly constant and equal to the GBW, so divide the GBW by the gain:

  $$f_{-3\,\text{dB}} \approx \frac{\text{GBW}}{G} = \frac{ {{gbw}}\,\text{MHz} }{ {{g}} } = {{bw:3}}\,\text{kHz}$$
```

:::recap
- An op-amp amplifies $V_+ - V_-$ by a huge, poorly controlled gain $A$. Negative feedback of a fraction $\beta$ gives $G = A/(1 + A\beta) \to 1/\beta$, so resistors set the gain.
- The golden rules: the inputs sit at equal voltages (only while feedback is in control), and no current flows into them (always).
- The non-inverting amplifier has gain $1 + R_f/R_g$ and a very high input resistance. The inverting amplifier has gain $-R_f/R_\text{in}$ and input resistance $R_\text{in}$. A buffer has gain 1 and removes loading. A difference or instrumentation amplifier reads a bridge's millivolts on top of volts of common-mode voltage.
- Without feedback the op-amp is a comparator. Outputs clip at the rails, and many parts can't reach them.
- Real op-amps are limited in bandwidth (about GBW divided by the gain), add their offset times the gain to the output, and may or may not swing rail to rail. The simulator models only the rails and a gain of $10^5$.
:::
