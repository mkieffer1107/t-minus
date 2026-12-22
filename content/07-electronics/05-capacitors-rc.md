---
id: capacitors-rc
title: Capacitors and RC Circuits
summary: How a capacitor stores charge, why a resistor and a capacitor together take a time RC to respond, and why every chip on a board has a capacitor beside it.
minutes: 35
prereqs:
  - kirchhoff-dividers
  - first-order-odes
exercises:
  - first-order-odes
  - kirchhoff-dividers
objectives:
  - Use $Q = CV$ and $i = C\,dv/dt$, and explain why a capacitor's voltage can't jump
  - Derive, solve and sketch RC charging and discharging, and use the 63% and 5τ rules
  - Work out the energy stored in a capacitor
  - Explain what decoupling, hold-up and timing capacitors do, and size a hold-up capacitor
terms:
  - capacitor
  - capacitance
  - rc-circuit
  - rc-time-constant
  - decoupling-capacitor
  - electrolytic-capacitor
notes: "Same ODE as the thermal lumped model and first-order lesson (callback explicitly). Voltage on a
  capacitor cannot jump. Practical: polarity of electrolytics, 100 nF decoupling. circuit-lab presets:
  rc-charge (shipped) and capacitor-holdup (batch e2)."
---

On a small rocket the flight computer and the pyrotechnic (pyro) channel often run off the same battery. That works until the pyro channel fires the parachute charge. For a few milliseconds the igniter pulls an amp or more, the battery voltage sags under the load, and the processor's supply dips below what it needs. So the processor resets, in the middle of the flight. At best you lose data. At worst the second deployment command never comes.

The usual cure costs a few cents. You put a capacitor across the computer's supply, big enough to carry it through those few milliseconds. How big is big enough? We'll be able to answer that by the end of the lesson, and it won't take any new mathematics, because a capacitor with a resistor obeys a [[differential-equation|differential equation]] we've already solved, in [first-order ODEs](lesson:first-order-odes):

$$\frac{dx}{dt} = \frac{x_{ss} - x}{\tau}$$

What's new is the circuit. Every circuit so far has had no memory. Change the input and every voltage changes at once, to whatever [Kirchhoff's laws](lesson:kirchhoff-dividers) say it must be now. A capacitor remembers. Its voltage depends on what has flowed into it in the past, and that's what makes timing, filtering and energy storage possible.

## Charge on two plates

A [[capacitor]] is two conductors with an insulator between them. Push a charge $+Q$ onto one plate and the same amount leaves the other, so the device as a whole stays neutral. Separated charge means a voltage between the plates, and we'd like to know how much voltage for how much charge.

Let's do the simplest case, two flat plates of area $A$ a small distance $d$ apart, with an insulator of permittivity $\varepsilon$ filling the gap. The charge spreads evenly over each plate, and Gauss's law says that a sheet of charge like that makes a uniform field in the gap, $E = Q/(\varepsilon A)$. The voltage between the plates is the field times the distance across it:

$$V = E\,d = \frac{d}{\varepsilon A}\,Q \qquad\Longrightarrow\qquad Q = \frac{\varepsilon A}{d}\,V$$

So the charge is proportional to the voltage. Twice the charge makes twice the field and twice the voltage. And that didn't really depend on the plates being flat. For conductors of any shape, the field is linear in the charge that produces it, so the voltage is too, and only the constant of proportionality changes. For every ideal capacitor, then,

$$Q = C\,V$$

The constant $C$ is the [[capacitance]]. It's measured in farads (F), which are coulombs per volt, and it says how much charge the device takes on for each volt across it. A farad is an enormous capacitance. The parts you'll actually solder run from picofarads ($10^{-12}\,\text{F}$) up to a few thousand microfarads. There are "supercapacitors" that reach whole farads, and they pay for it with a low voltage rating.

::figure[A capacitor in section, and the stack inside a ceramic chip capacitor. The charge on the plates sets up a field across the insulator, and the voltage is that field times the gap. The chip gets its plate area by interleaving many thin electrodes.]{src="figures/capacitors-rc-plates.svg" alt="Left: two parallel plates of area A separated by a gap d filled with an insulator, the top plate carrying plus Q and the bottom minus Q, with field arrows running from top to bottom and the voltage V across them. Right: a cut through a multilayer ceramic capacitor, with thin electrodes alternately joined to the left and right end terminals and ceramic layers between them."}

For the flat plates we can read the capacitance straight off the equation above: $C = \varepsilon A/d$. Bigger plates, a thinner insulator and a better dielectric (a larger $\varepsilon$) each raise it. Real parts want a large $A$ and a tiny $d$ in a small package, so they roll up long strips of foil, or stack hundreds of thin ceramic layers as in the figure.

Now, $Q = CV$ is a statement about charge, and circuits are about current. But current is just the rate at which charge arrives, $i = dQ/dt$. So differentiate both sides of $Q = Cv$ with respect to time (I'm writing a lower-case $v$ from here on, for a voltage that changes with time). $C$ is a constant and comes out in front:

:::key[The capacitor law]
$$i = C\,\frac{dv}{dt}$$

Current flows into a capacitor only while its voltage is changing. A steady voltage means no current, so at DC a capacitor is an open circuit.
:::

This is quite unlike a resistor. A resistor's current depends on the voltage across it right now. A capacitor's current doesn't care what the voltage is, only how fast it's moving.

:::think
Suppose we tried to change a capacitor's voltage from 0 to 5 V *instantly*. What current would that take? And what does your answer say about the voltage on a real capacitor in a real circuit?

---

An instant change means $dv/dt \to \infty$, so $i = C\,dv/dt \to \infty$ as well. No real circuit can supply an infinite current, because there's always some resistance in the way. So **a capacitor's voltage can't jump**. It can only ramp, and the law turned around tells us how fast: $dv/dt = i/C$, whatever current is available divided by the capacitance.

I think this is the most useful single fact for analyzing a circuit with a switch in it. Just after the switch moves, every capacitor still has the voltage it had just before, and you can work out everything else from there.
:::

```problem
id: charge-from-cv
level: 1
quick: true
params:
  C: {choice: [1, 2.2, 4.7, 10, 22, 47, 100]}
  V: {range: [3, 24], step: 1}
derived:
  Q: C * V
prompts:
  - |
    A ${{C}}\,\mu\text{F}$ capacitor is charged to ${{V}}\,\text{V}$. How much charge is on its positive plate, in microcoulombs?
  - |
    How much charge, in $\mu\text{C}$, does a ${{C}}\,\mu\text{F}$ capacitor hold at ${{V}}\,\text{V}$?
answer: Q
unit: µC
hint: You don't need to convert anything. Microfarads times volts gives microcoulombs directly.
solution: |
  Charge is capacitance times voltage, and since the capacitance is in microfarads the answer comes out in microcoulombs:

  $$Q = CV = {{C}}\,\mu\text{F} \times {{V}}\,\text{V} = {{Q}}\,\mu\text{C}$$

  The same amount of charge has left the other plate, so the capacitor as a whole is still neutral.
```

```problem
id: current-from-ramp
level: 1
params:
  C: {choice: [10, 22, 47, 100, 220]}
  V: {range: [2, 12], step: 1}
  t: {range: [5, 50], step: 5}
derived:
  rate: V / t
  i: C * V / t
prompt: |
  A supply ramps the voltage on a ${{C}}\,\mu\text{F}$ capacitor steadily from $0$ to ${{V}}\,\text{V}$ in ${{t}}\,\text{ms}$. What current flows into the capacitor during the ramp, in milliamps?
answer: i
unit: mA
hint: A steady ramp has a constant $dv/dt$. Find it, then use $i = C\,dv/dt$.
solution: |
  The voltage rises steadily, so its slope is the same all the way up, the total rise divided by the time it takes:

  $$\frac{dv}{dt} = \frac{ {{V}}\,\text{V} }{ {{t}}\,\text{ms} } = {{rate}}\,\text{V/ms}$$

  Now the capacitor law, with the capacitance in farads and the slope in volts per second:

  $$i = C\,\frac{dv}{dt} = {{C}}\times10^{-6}\,\text{F} \times {{rate}}\times10^{3}\,\text{V/s} = {{i:3}}\,\text{mA}$$

  That current is constant for as long as the ramp lasts, and it drops to zero the moment the voltage stops changing.
```

## Charging through a resistor

Take a battery of voltage $V_B$, a resistor $R$ and an empty capacitor $C$, and connect them in a single loop. This is the [[rc-circuit]], and you'll find it inside nearly every timing circuit, filter and sensor input. We want the capacitor's voltage $v$ as a function of time after the connection is made.

Before any equations, what should happen? The capacitor's voltage can't jump, so at the first instant it's still zero, and the whole battery voltage has to be sitting across the resistor. That drives a current $V_B/R$, which starts filling the capacitor. But as the capacitor's voltage comes up, there's less left over for the resistor, so the current drops and the filling slows down. The fuller it gets the slower it fills. You've heard this before: it's the hot part cooling toward the air.

Now the symbols. Go around the loop with [[kirchhoffs-voltage-law]]: the battery's voltage is shared between the resistor, which takes $iR$ by Ohm's law, and the capacitor, which has $v$.

$$V_B = iR + v$$

The same current $i$ flows through both, because it's a single loop, and for the capacitor we know that current is $i = C\,dv/dt$. Put that in for $i$:

$$RC\,\frac{dv}{dt} + v = V_B$$

:::think
The [[differential-equation|first-order equation]] from [first-order ODEs](lesson:first-order-odes) was

$$\frac{dx}{dt} = \frac{x_{ss} - x}{\tau}$$

with the solution

$$x(t) = x_{ss} + (x_0 - x_{ss})\,e^{-t/\tau}$$

Put the loop equation into that form. What are $x_{ss}$ and $\tau$? Then write down $v(t)$ for a capacitor that starts empty.

---

Move $v$ to the right-hand side and divide by $RC$:

$$\frac{dv}{dt} = \frac{V_B - v}{RC}$$

Matching it term by term against the general form, the [[steady-state]] is $x_{ss} = V_B$ and the time constant is $\tau = RC$. In words, the capacitor charges at a rate proportional to the voltage it still lacks, which is what we said would happen.

The capacitor starts empty, so $x_0 = v(0) = 0$, and the general solution becomes $V_B + (0 - V_B)\,e^{-t/RC}$, or

$$v(t) = V_B\left(1 - e^{-t/RC}\right)$$
:::

So the gap between the capacitor and the battery starts at $V_B$ and dies away as $V_B\,e^{-t/RC}$. The current comes straight from that, because whatever voltage the capacitor doesn't have yet is across the resistor, and Ohm's law gives $i = (V_B - v)/R$. Together:

$$v(t) = V_B\,(1 - e^{-t/RC}), \quad i(t) = \frac{V_B}{R}\,e^{-t/RC}$$

Check them against the picture we started with. At $t = 0$ the exponential is 1, so $v = 0$ and $i = V_B/R$, the largest current there will ever be. As $t$ grows the exponential goes to zero, $v$ settles at $V_B$ and the current dies away, which is the "open circuit at DC" of the capacitor law.

## What the time constant means

The solution says the time scale is $RC$, and that's a little surprising. Why should a resistance times a capacitance be a time, and why doesn't the battery voltage come into it?

Here's a way to see it. To fill up, the capacitor needs a charge $Q = CV_B$. The current at the start is $V_B/R$. If that first current just kept flowing, the capacitor would be full after

$$\frac{\text{charge needed}}{\text{initial current}} = \frac{CV_B}{V_B/R} = RC$$

The battery voltage cancels. A bigger battery means more charge to deliver, and it pushes proportionally harder, so the time comes out the same. Of course the current doesn't keep flowing at its first rate. It falls as the capacitor fills, so after one $RC$ the capacitor has only got $1 - e^{-1} = 63\%$ of the way.

:::key[The RC time constant]
$$\tau = RC$$

Ohms times farads is seconds, since $(\text{V/A})(\text{C/V}) = \text{C/A} = \text{s}$. After one $\tau$ the capacitor has covered 63% of the way to its final voltage, and after $5\tau$, 99.3%. Discharging through $R$ from $V_0$ follows the same curve upside down, $v = V_0\,e^{-t/RC}$.
:::

You can also say the [[rc-time-constant]] in words. A larger resistor slows the charging because it lets less current through. A larger capacitor slows it because it needs more charge for every volt. Only the product of the two matters, so $10\,\text{k}\Omega$ with $100\,\mu\text{F}$ is exactly as slow as $1\,\text{k}\Omega$ with $1{,}000\,\mu\text{F}$. Both give one second.

The discharge in the box is the same equation with the battery taken out: the steady state is zero, the start is $V_0$, and the gap that decays is the voltage itself.

And when I said this was the hot part cooling, I meant it exactly. A component cooling to ambient in [thermal circuits](lesson:thermal-circuits) obeys the same equation, with a thermal resistance and a heat capacity, $R_{th}C_{th}$, where we have $RC$.

::widget{name="circuit-lab" circuit="rc-charge"}

Try it. The simulator starts with switch S1 connecting C1 to ground, so the capacitor is empty. Click S1 (or switch off "Switch to ground (discharge)") and C1 is connected to the 5 V battery through R1 = 10 kΩ. With C1 = 100 µF the time constant is $\tau = 1\,\text{s}$. On the scope you should see $V_C$ reach about 3.16 V after one second, which is 63% of 5 V, and 4.97 V after five, while the current starts at 0.5 mA and decays with the same time constant. Hover over C1, or tap it on a phone, to read its values, then flip S1 back and watch the discharge.

:::example[A power-on delay]
Many boards hold a chip in reset for a moment after power arrives, so the supply has time to settle first. In a simple version of this, the chip's reset input is fed through $R = 47\,\text{k}\Omega$ from the 3.3 V rail, with $C = 1\,\mu\text{F}$ from that input to ground. The chip leaves reset when the input passes $0.7 \times 3.3\,\text{V}$. How long is the delay?

---

Let's guess first. The chip wakes up when the capacitor is 70% of the way to the rail. We know 63% takes one time constant, and 70% isn't much further, so the delay should be a bit more than one $\tau$. The time constant is $\tau = RC = 47{,}000\,\Omega \times 1\times10^{-6}\,\text{F} = 47\,\text{ms}$.

Now we need the charging curve the other way around: we know the voltage and want the time. Write the threshold as a fraction of the rail, $v = f\,V_B$ with $f = 0.7$, and put it into $v = V_B(1 - e^{-t/\tau})$. The $V_B$ divides out of both sides. Then get the exponential alone, take the logarithm of both sides and multiply by $-\tau$, which turns $-\ln(1 - f)$ into $\ln\frac{1}{1-f}$:

$$\begin{aligned} f = 1 - e^{-t/\tau} \quad&\Longrightarrow\quad e^{-t/\tau} = 1 - f \\[6pt] &\Longrightarrow\quad t = \tau\ln\frac{1}{1 - f} \end{aligned}$$

With the numbers, $t = 47\,\text{ms} \times \ln(1/0.3) = 47 \times 1.204 \approx 57\,\text{ms}$.

That's a little more than one $\tau$, as we guessed. Notice that the supply voltage canceled, so the delay depends only on the *fraction* of the rail at which the chip switches, and it would be the same on a 5 V board. The weak point is the threshold itself. A datasheet gives it only as a range, and the delay inherits that spread.
:::

```problem
id: vc-after-t
level: 2
params:
  V: {range: [3, 15], step: 0.5}
  R: {choice: [1, 2.2, 4.7, 10, 22, 47]}
  C: {choice: [10, 22, 47, 100, 220]}
  k: {range: [0.3, 3], step: 0.1}
derived:
  tau: R * C
  t: k * tau
  frac: 1 - exp(-k)
  v: V * frac
prompts:
  - |
    A supply of ${{V}}\,\text{V}$ charges an empty ${{C}}\,\mu\text{F}$ capacitor through ${{R}}\,\text{k}\Omega$. What is the capacitor voltage ${{t:3}}\,\text{ms}$ after the switch closes?
  - |
    An RC circuit has $R = {{R}}\,\text{k}\Omega$ and $C = {{C}}\,\mu\text{F}$. The capacitor starts at $0\,\text{V}$ and is connected to ${{V}}\,\text{V}$ at $t = 0$. What is $v_C$ at $t = {{t:3}}\,\text{ms}$?
answer: v
unit: V
hints:
  - Find the time constant first. Kilohms times microfarads gives milliseconds.
  - Use $v = V_B\left(1 - e^{-t/RC}\right)$.
solution: |
  Start with the time constant, because what matters is how many time constants have gone by. Kilohms times microfarads gives milliseconds, so $\tau = RC = {{R}}\,\text{k}\Omega \times {{C}}\,\mu\text{F} = {{tau:4}}\,\text{ms}$, and $t/\tau = {{k:2}}$.

  The capacitor starts empty and heads for the supply voltage, so

  $$v = V_B\left(1 - e^{-t/\tau}\right) = {{V}} \times \left(1 - e^{-{{k:2}}}\right) = {{V}} \times {{frac:4}} \approx {{v:3}}\,\text{V}$$
```

```problem
id: time-to-threshold
level: 2
cases:
  - {Vs: 5, use: an Arduino Uno}
  - {Vs: 3.3, use: a 3.3 V microcontroller}
params:
  R: {choice: [10, 22, 47, 100]}
  C: {choice: [0.1, 0.22, 0.47, 1]}
  f: {range: [0.5, 0.8], step: 0.05}
derived:
  tau: R * C
  vth: f * Vs
  t: tau * ln(1 / (1 - f))
prompt: |
  On {{use}}, an input is fed from the ${{Vs}}\,\text{V}$ rail through ${{R}}\,\text{k}\Omega$, with ${{C}}\,\mu\text{F}$ from the input to ground. The capacitor is empty when the power comes on. The input reads "high" once it passes ${{vth:3}}\,\text{V}$. How long after power-on, in milliseconds, does that happen?
answer: t
unit: ms
hints:
  - The threshold is a fraction ${{f}}$ of the rail. Solve $f = 1 - e^{-t/\tau}$ for $t$.
solution: |
  The time constant is $\tau = RC = {{R}}\,\text{k}\Omega \times {{C}}\,\mu\text{F} = {{tau}}\,\text{ms}$.

  Only the fraction of the rail matters, and the threshold is ${{vth:3}} / {{Vs}} = {{f}}$ of the final voltage. Setting the fraction covered, $1 - e^{-t/\tau}$, equal to $f$ and solving for $t$ as in the power-on example,

  $$t = \tau \ln\frac{1}{1 - f} = {{tau}} \times \ln\frac{1}{1 - {{f}}} = {{t:3}}\,\text{ms}$$
```

```problem
id: discharge-expression
type: expression
level: 1
vars: {V0: [1, 12], t: [0.001, 0.01], R: [1000, 10000], C: [0.000001, 0.00001]}
prompt: |
  A capacitor `C` charged to `V0` is connected across a resistor `R` at time zero. Write its voltage at time `t`.
answer: V0 * exp(-t / (R * C))
answerTex: V_0\,e^{-t/RC}
solution: |
  There's no source in the loop this time, so KVL gives $iR + v = 0$. The current is still $i = C\,dv/dt$, and putting that in and dividing by $RC$,

  $$\frac{dv}{dt} = -\frac{v}{RC}$$

  That's the first-order equation with a steady state of $0$, and the capacitor starts at $V_0$. So $v = V_0\,e^{-t/RC}$, an exponential decay with the same $\tau = RC$ as charging.
```

## Energy in a capacitor

Charging a capacitor takes work. The first bit of charge goes onto empty plates and costs nothing. But every bit after that has to be pushed against the voltage that the earlier charge has already built up, and the more charge there is, the harder the next bit is to add.

Say the capacitor already holds a charge $Q'$, so its voltage is $v = Q'/C$. Moving a further small charge $dQ'$ through that voltage costs $v\,dQ'$. Add those up from empty to the full charge $Q$:

$$E = \int_0^{Q} \frac{Q'}{C}\,dQ' = \frac{Q^2}{2C} = \tfrac12 C V^2$$

The integral of $Q'$ is $Q^2/2$, and the last step uses $Q = CV$ to swap the charge for the voltage. The factor of a half is there because the average voltage during the charging was half the final one.

Look at the square. The energy grows with the *square* of the voltage and only in proportion to the capacitance. So if you want a capacitor bank to store a lot of energy, you charge it to a high voltage, and you don't try to build an enormous $C$. It's also why a capacitor charged to tens of volts can still give you a spark after the power is off.

```problem
id: stored-energy
level: 1
params:
  C: {choice: [470, 1000, 2200, 4700]}
  V: {range: [5, 25], step: 1}
derived:
  E: 0.5 * C * V^2 / 1000
prompts:
  - |
    How much energy, in millijoules, is stored in a ${{C}}\,\mu\text{F}$ capacitor charged to ${{V}}\,\text{V}$?
  - |
    A capacitor-discharge firing circuit keeps a ${{C}}\,\mu\text{F}$ capacitor at ${{V}}\,\text{V}$. How much energy does it hold, in mJ?
answer: E
unit: mJ
hint: Use $E = \tfrac12 CV^2$, with $C$ in farads.
solution: |
  Put the capacitance in farads and the energy comes out in joules, which we then read as millijoules:

  $$E = \tfrac12 C V^2 = \tfrac12 \times {{C}}\times10^{-6}\,\text{F} \times ({{V}}\,\text{V})^2 = {{E:3}}\,\text{mJ}$$

  Because of the square, doubling the voltage would quadruple the energy.
```

## What capacitors do on a board

On a real board capacitors do four jobs, and the commonest is *decoupling*. A digital chip doesn't draw its current smoothly. It draws it in spikes a few nanoseconds long, one at every clock edge. The supply is centimeters away, at the end of traces that resist fast changes in current (the next lesson, on [inductors](lesson:inductors-rlc), explains why), so the supply can't get the charge to the chip in time. A [[decoupling-capacitor]] sitting right beside each supply pin can. It hands over the charge for the spike locally. How much does the pin's voltage move when it does? A 100 mA spike lasting 10 ns is a charge of 1 nC, and taking that out of a 100 nF capacitor sags it by $Q/C = 10\,\text{mV}$. Without the capacitor the sag is whatever the long trace allows.

The second job is *hold-up*, and this is the capacitor from the opening story. A bulk capacitor across a supply carries the load through a short dropout. We can now size it. Suppose the load draws a roughly constant current $I$ and the supply disappears for a time $\Delta t$. During that time the load takes a charge $I\,\Delta t$ out of the capacitor, and by $Q = CV$ losing that much charge lowers the capacitor's voltage by $I\,\Delta t/C$. If the load can stand a drop of $\Delta V$ and no more, we need

$$C \approx \frac{I\,\Delta t}{\Delta V}$$

Try it on a flight computer drawing 50 mA that has to ride through 10 ms while losing at most 0.5 V. That's $0.05\,\text{A} \times 0.01\,\text{s}/0.5\,\text{V} = 1{,}000\,\mu\text{F}$. It works only if the capacitor's charge goes to the computer and nowhere else. Wired straight across the battery, the capacitor would feed the igniter as well and sag along with the battery. So a real board puts a one-way valve between the two, a diode, which gets [its own lesson](lesson:diodes) later in this part.

The third is *timing*. A known $RC$ sets a delay, a blink rate or a filter, as in the power-on example above.

The fourth is *smoothing and debouncing*. A capacitor resists fast changes in its voltage, so it averages out ripple on a supply, and it rounds off the few milliseconds of chatter you get when a mechanical switch closes.

::widget{name="circuit-lab" circuit="capacitor-holdup"}

This is the hold-up case with the numbers we just used. RL stands for a flight computer drawing about 50 mA from 5 V (it sees 4.95 V after the 1 Ω supply resistance), and C1 = 1,000 µF is its bulk capacitor. Click S1 to open it, which is the dropout, and watch Vload on the scope. The capacitor is now discharging through the load with $\tau = R_L C_1 = 0.1\,\text{s}$, so the load comes down to 4.5 V about 10 ms later, as the sizing rule promised (9.5 ms, to be exact, a little early because it started from 4.95 V and not 5), and it reaches 3 V after about 50 ms. Now close S1, set C1 to 4.7 mF and do it again. This time the load stays above the same 4.5 V line for about 45 ms.

:::rule[Practical capacitor rules]
- **One 100 nF ceramic per supply pin**, as close to the pin as it can be placed, plus a bulk capacitor (10–100 µF) where power enters the board.
- **Hold-up sizing**, for a load drawing a roughly constant current $I$ that must survive a dropout $\Delta t$ while losing at most $\Delta V$: $C \approx I\,\Delta t / \Delta V$. The load takes a charge $I\,\Delta t$ from the capacitor, and by $Q = CV$ that lowers its voltage by $I\,\Delta t/C$.
- **[[electrolytic-capacitor|Electrolytics]] are polarized.** On the common aluminum kind the stripe marks the negative lead (on a tantalum chip the bar marks the positive end). Reversed, they can heat, vent and burst. Their tolerance is wide, often ±20%.
- **Use a voltage rating comfortably above the working voltage**, commonly 1.5–2×, and check the part's datasheet, because some ceramic types also lose much of their capacitance as the voltage approaches the rating.
:::

:::warning[Stored charge]
A large capacitor stays charged after the power is removed. Discharge it through a resistor (a few hundred ohms to a few kilohms, depending on the voltage) before you touch or rework a board, and never with a screwdriver across its leads.
:::

```problem
id: holdup-capacitance
level: 3
params:
  I0: {range: [50, 300], step: 10}
  Vmin: {choice: [4.5, 4.2, 4.0]}
  th: {range: [5, 40], step: 5}
derived:
  RL: 5000 / I0
  lr: ln(5 / Vmin)
  Cuf: 1000 * th / (RL * lr)
  dV: 5 - Vmin
  Capprox: I0 * th / dV
prompt: |
  A flight computer draws ${{I0}}\,\text{mA}$ from a $5.0\,\text{V}$ supply. Treat it as a fixed resistor. When a pyro channel fires, the supply drops out for ${{th}}\,\text{ms}$, and the computer resets if its voltage falls below ${{Vmin}}\,\text{V}$. What is the smallest capacitor across its supply, in microfarads, that rides through the dropout? (Assume the capacitor alone carries the load during the dropout.)
answer: Cuf
unit: µF
hints:
  - As a resistor the load is $R_L = 5.0\,\text{V} / I$. During the dropout the capacitor discharges through it.
  - Solve $V_{\min} = V_0\,e^{-t/R_LC}$ for $C$.
solution: |
  First turn the load into a resistor. It draws ${{I0}}\,\text{mA}$ at 5.0 V, so $R_L = 5.0\,\text{V} / {{I0}}\,\text{mA} = {{RL:4}}\,\Omega$.

  During the dropout the capacitor is on its own, discharging through that resistor from $V_0 = 5.0\,\text{V}$, so $v = V_0\,e^{-t/R_LC}$. The smallest capacitor that works is the one that has just reached $V_{\min}$ when the dropout ends at $t = t_h$. Set $V_{\min} = V_0\,e^{-t_h/R_LC}$, take the logarithm of both sides to get $t_h/(R_LC) = \ln(V_0/V_{\min})$, and solve for $C$. The logarithm is $\ln(5/{{Vmin}}) = {{lr:4}}$, so

  $$C = \frac{t_h}{R_L \ln(V_0/V_{\min})} = \frac{ {{th}}\times10^{-3}\,\text{s} }{ {{RL:4}}\,\Omega \times {{lr:4}} } \approx {{Cuf:3}}\,\mu\text{F}$$

  Compare the constant-current rule, $C \approx I\,\Delta t/\Delta V = {{I0}}\,\text{mA} \times {{th}}\,\text{ms} / {{dV:2}}\,\text{V}$, which gives ${{Capprox:3}}\,\mu\text{F}$. It's close, and it errs slightly on the safe side, because a resistor draws a little less current as the voltage falls. In practice we'd pick the next standard value up and add margin for the capacitor's −20% tolerance.
```

```problem
id: decoupling-why
type: self
level: 2
prompts:
  - |
    A colleague lays out a board with all the 100 nF decoupling capacitors in a neat row at the power connector, "since that is where the power comes in". In two or three sentences, explain what's wrong with this and what the capacitors are actually for.
  - |
    Why does a 100 nF decoupling capacitor have to sit within a few millimeters of a chip's supply pin, when the board already has a large bulk capacitor at the power input?
rubric:
  - The chip draws current in very short spikes; a long path from far away cannot supply fast changes of current
  - The local capacitor supplies the spike's charge, so the pin voltage barely moves ($\Delta V = Q/C$)
  - The capacitor only helps if the path between it and the pin is short; at the connector it is as far away as the supply
solution: |
  A decoupling capacitor is a local reservoir of charge. A chip draws its supply current in nanosecond spikes at every clock edge, and a long trace back to the power input can't deliver changes of current that fast. A capacitor right at the pin supplies the spike's charge from a few millimeters away, so the pin voltage barely moves ($\Delta V = Q/C$, about 10 mV for a 1 nC spike from 100 nF). Put the capacitors at the connector and they're as far from the chip as the supply itself, so they do nothing for the spikes. A bulk capacitor at the power input only looks after the slow changes.
```

:::recap
- $Q = CV$ and $i = C\,dv/dt$. Current flows only while the voltage changes, so at DC a capacitor is an open circuit, and its voltage can't jump.
- An RC circuit obeys $\tau\,\dot v = V_B - v$ with $\tau = RC$. Charging follows $V_B(1 - e^{-t/\tau})$ and discharging $V_0 e^{-t/\tau}$. The voltage is 63% of the way after one $\tau$ and essentially settled after about $5\tau$.
- The stored energy is $\tfrac12 CV^2$.
- A board needs 100 nF decoupling at every supply pin, bulk capacitors for hold-up ($C \approx I\Delta t/\Delta V$), and RC networks for timing and smoothing. Respect electrolytic polarity and voltage ratings.
:::
