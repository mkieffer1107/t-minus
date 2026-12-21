---
id: transistors-mosfet
title: "Transistors II: MOSFETs and Power Switching"
summary: How a gate voltage switches a MOSFET on, what has to be put around the gate to make that safe, and how PWM sets the current in a valve or motor on a flight board.
minutes: 42
prereqs:
  - transistors-bjt
  - inductors-rlc
exercises:
  - transistors-bjt
  - diodes
objectives:
  - Explain how a gate voltage creates a conducting channel, and why the gate draws no steady current
  - Choose a MOSFET by threshold voltage, $R_{DS(on)}$ at the available gate voltage, and ratings
  - Design low-side and high-side switches with a gate resistor and a pull-down
  - Compute conduction loss and estimate switching loss
  - Use PWM to control the average current in an inductive load, and explain the body diode and the H-bridge
terms:
  - mosfet
  - threshold-voltage
  - on-resistance
  - gate-drive
  - low-side-switch
  - high-side-switch
  - body-diode
  - pulse-width-modulation
  - duty-cycle
  - h-bridge
notes: "Logic-level FETs for 3.3 V microcontrollers. Running application: a valve/igniter driver channel
  (circuit level). circuit-lab presets: nmos-led-switch, valve-driver, gate-pulldown, pmos-high-side (new),
  mosfet-pwm (shipped). Simulator MOSFET: square law, V_th 1.5 V, k = 2 A/V² (R_on 0.28 Ω at 3.3 V), much
  worse than a real power MOSFET; the text says so. Numbers quoted come from scratch simulations."
---

Here is one valve channel on a flight computer: a 3.3 V pin of the microcontroller, a transistor about the size of a fingernail, a diode and three resistors. That's all of it, and it opens a solenoid valve that draws half an ampere from the 12 V bus. While the valve is open the transistor turns about 6 milliwatts into heat.

The [BJT](lesson:transistors-bjt) of the last lesson can't do this job from a pin. It's controlled by current, $I_C = \beta I_B$, and to be sure of saturating it we designed for a forced $\beta$ of 10. Half an ampere in the collector would then need 50 mA of base current, and a pin won't give that.

The transistor in this channel is a different kind. It's controlled by *voltage*, it takes no steady current from the pin at all, and when it's on it behaves like a resistor of a few hundredths of an ohm. We'll build the channel up one part at a time, because each of those three resistors was put there to stop one particular thing going wrong, and I'd like you to know which.

## A switch controlled by voltage

Start with a piece of p-type silicon and put two n-type islands into it, a little way apart. One island is the **source** and the other is the **drain**. Over the gap between them goes a very thin layer of oxide, which is an insulator, and on top of the oxide sits a conductor called the **gate**. That's an N-channel [[mosfet]].

What does the path from source to drain look like with the gate at 0 V? It goes n, then p, then n, so it's two PN junctions back to back. Whichever way around you put a voltage across the pair, one of them is reverse biased, and no current flows.

Now raise the gate above the source. The gate, the oxide and the silicon under it make a capacitor, and a positive gate draws electrons up to the surface just beneath the oxide. Once the gate is above a certain voltage, the [[threshold-voltage]] $V_{th}$, there are enough electrons there to turn a thin layer of the surface n-type. That layer is the **channel**, and it joins the n-type source to the n-type drain, so now there's a way through. Push the gate further past threshold and more electrons collect, and the channel's resistance goes down.

Two things follow from building a transistor this way. The first is that the gate is one plate of a capacitor, insulated from everything else. Charging it takes a pulse of current, and after that it draws nothing. So a pin can hold a power MOSFET on indefinitely without supplying any current, which is exactly what the BJT couldn't offer.

The second is that a MOSFET that's fully on is a resistor, the [[on-resistance]] $R_{DS(on)}$. A saturated BJT drops a more or less fixed voltage, its $V_{CE(sat)}$, whatever current goes through it. The MOSFET drops $I\,R_{DS(on)}$, and for our half ampere through a few hundredths of an ohm that's only 10 or 20 millivolts.

## How the gate sets the resistance

::figure[A MOSFET in section. With the gate at the source's voltage there's no channel, and the drain is cut off by a reverse-biased junction. Above threshold a thin layer of electrons joins source to drain. With a large drain voltage the layer thins toward the drain and pinches off.]{src="figures/transistors-mosfet-channel.svg" alt="Three cross-sections of an N-channel MOSFET: a p-type body with n-type source and drain islands, and a gate on a thin oxide between them. Gate at 0 V: no channel. Gate above threshold, small drain voltage: an even layer of electrons joins source to drain. Large drain voltage: the layer thins to nothing near the drain."}

How does the channel's resistance depend on the gate voltage? We can guess the two ends. It has to be infinite at threshold, where the channel disappears, and it has to fall as the gate rises. To fill in the middle we count the electrons in the channel and ask how fast they move.

The gate and the channel are the two plates of a capacitor, with a capacitance $C_{ox}$ for each unit of area. A capacitor holds a charge $Q = CV$, but not all of the gate voltage goes into electrons that can move. In the simplest picture the first $V_{th}$ of it is spent pushing holes away from the surface, and only what's left over, the *overdrive* $V_{GS} - V_{th}$, draws mobile electrons. So each unit area of channel carries a charge $C_{ox}(V_{GS} - V_{th})$.

Now put a small voltage $V_{DS}$ between drain and source, across a channel of length $L$ from source to drain and width $W$. The field along the channel is $V_{DS}/L$, and the electrons drift at a speed proportional to it, $\mu V_{DS}/L$, where $\mu$ is their mobility. The current is the charge that passes a line drawn across the channel each second. That's the charge sitting on each unit of length, $W C_{ox}(V_{GS} - V_{th})$, times the speed it's moving at:

$$
\begin{aligned}
I_D &= W C_{ox}(V_{GS} - V_{th}) \times \mu\,\frac{V_{DS}}{L} \\
&= \mu C_{ox}\,\frac{W}{L}\,(V_{GS} - V_{th})\,V_{DS}
\end{aligned}
$$

Look at how $V_{DS}$ comes in. The current is proportional to it, and something whose current is proportional to the voltage across it is a resistor, with resistance $V_{DS}/I_D$. Gather the constants of the device into one number, $k = \mu C_{ox} W/L$, which comes out in amperes per volt squared, and we have the standard square-law model, the one the simulator uses:

$$R_{on} \approx \frac{1}{k\,(V_{GS} - V_{th})}$$

Twice the overdrive gives half the resistance, and at zero overdrive the resistance is infinite, as we guessed. A large $k$ needs a wide, short channel, which is why a power MOSFET is built as many thousands of small channels in parallel.

I said a *small* $V_{DS}$, and the third drawing shows what happens when it isn't. What holds electrons in the channel is the voltage between the gate and the channel beneath it. At the source end that's $V_{GS}$. But the drain end of the channel sits at $V_{DS}$, so there the gate is only $V_{GS} - V_{DS}$ above it, and the channel gets thinner toward the drain. When $V_{DS}$ reaches the overdrive, the channel at the drain end vanishes, and from there on more $V_{DS}$ doesn't buy more current. The current levels off at $I_D = \tfrac{k}{2}(V_{GS} - V_{th})^2$, and that square gives the model its name.

Confusingly, this leveled-off region is called "saturation" for a MOSFET, which is the opposite of saturation in a BJT, where it meant fully on. A MOSFET used as a switch should sit in the resistive region, where it has almost no voltage across it, and not up here, where it carries current and holds a large voltage at the same time and gets hot.

:::derivation[Where the factor of one half comes from]
Let $V(x)$ be the channel's voltage at a distance $x$ from the source. The overdrive at that spot is no longer $V_{GS} - V_{th}$ but $V_{GS} - V_{th} - V$, because the channel there has risen by $V$ toward the gate. The field there is $dV/dx$, so the electrons drift at $\mu\,dV/dx$. And the same current has to pass through every cross-section, since charge isn't piling up anywhere. Charge per unit length times speed, as before:

$$I_D = \mu W C_{ox}\,(V_{GS} - V_{th} - V)\,\frac{dV}{dx}$$

$I_D$ is a constant here, so we can multiply both sides by $dx$ and integrate, the left side over $x$ from 0 to $L$ and the right over $V$ from 0 to $V_{DS}$. The left gives $I_D L$. Divide by $L$ and collect $\mu C_{ox}W/L$ into $k$:

$$I_D = k\left[(V_{GS} - V_{th})V_{DS} - \tfrac12 V_{DS}^2\right]$$

For small $V_{DS}$ the squared term is negligible and this is the resistor we found above. As $V_{DS}$ grows the bracket rises to a peak at $V_{DS} = V_{GS} - V_{th}$, which is just where the channel pinches off, and its value there is $\tfrac12(V_{GS} - V_{th})^2$. The half is there because the mobile charge falls off linearly with the channel's voltage $V$, from the full overdrive at the source to nothing at the drain, so averaged over the voltage there's half of it. Beyond pinch-off the model holds the current at this peak. In a real MOSFET it creeps up slightly.
:::

## Trying it at 3.3 V

Here's that model switching an LED from a pin.

::widget{name="circuit-lab" circuit="nmos-led-switch"}

Close S1. The gate goes to 3.3 V, the LED lights at 14 mA and $V_{DS}$ falls to about 4 mV. The formula agrees. This model has $V_{th} = 1.5\,\text{V}$ and $k = 2\,\text{A/V}^2$, so the overdrive is $3.3 - 1.5 = 1.8\,\text{V}$ and $R_{on} = 1/(2 \times 1.8) = 0.28\,\Omega$, and 14 mA through 0.28 Ω is 4 mV.

Now drag the pin voltage down and watch how late the LED notices. At 1.7 V it's still fully lit, at 1.55 V it carries only 2 mA, and at 1.5 V it's out.

:::warning[Threshold is not "on"]
A datasheet's $V_{GS(th)}$ is the voltage at which the part *starts* to conduct, typically defined at 250 µA, and it's given as a range such as 1 to 2 V or 2 to 4 V. It doesn't tell you the part is usefully on. What matters is $R_{DS(on)}$ **at the gate voltage you actually have**. A **logic-level** MOSFET has its $R_{DS(on)}$ specified at 4.5 V or lower (some at 2.5 V), and for a 3.3 V pin you should look for a figure at 2.5 to 3.3 V. Real power MOSFETs reach milliohms, far better than the simulator's 0.28 Ω.
:::

```problem
id: on-resistance-square-law
level: 1
params:
  vth: {range: [1.0, 2.0], step: 0.1}
  k: {choice: [2, 5, 10, 20]}
  vgs: {choice: [3.3, 5, 10]}
derived:
  ron: 1 / (k * (vgs - vth)) * 1000
  ron_ohm: ron / 1000
prompt: |
  A MOSFET follows the square-law model with $V_{th} = {{vth}}\,\text{V}$ and $k = {{k}}\,\text{A/V}^2$. It's fully on, with $V_{GS} = {{vgs}}\,\text{V}$ and a small $V_{DS}$. What is its on-resistance in milliohms?
answer: ron
unit: mΩ
hint: In the resistive region the channel's conductance is $k(V_{GS} - V_{th})$, and the resistance is one over that.
solution: |
  Only the overdrive counts, the part of the gate voltage above threshold, and the resistance is one over $k$ times it:

  $$R_{on} = \frac{1}{k(V_{GS} - V_{th})} = \frac{1}{ {{k}} \times ({{vgs}} - {{vth}}) } = {{ron_ohm:3}}\,\Omega = {{ron:3}}\,\text{m}\Omega$$

  More overdrive gives a lower resistance. That's why a part designed for a 10 V gate is only partly on when a 3.3 V pin drives it.
```

## Driving the gate safely

The simplest place to put the MOSFET is between the load and ground, which is called a [[low-side-switch]]. Its source is at ground, so $V_{GS}$ is just the pin voltage, and the pin can drive the gate directly. Here is the whole valve channel.

::widget{name="circuit-lab" circuit="valve-driver"}

Close S1 (FIRE). The coil is an inductance in series with a resistance, so its current doesn't jump. It rises to 0.49 A with the [time constant](lesson:inductors-rlc) $L/R = 50\,\text{mH}/24\,\Omega \approx 2.1\,\text{ms}$. Open S1 and the coil's current goes around through D1. The drain stops at 12.8 V, one diode drop above the bus, and the current is below 50 mA after about 4 ms.

Now the other parts, one at a time. D1 is the [flyback diode](lesson:diodes). A coil won't let its current stop suddenly, and without the diode the drain voltage would climb until the MOSFET broke down.

RG, 100 Ω in series with the gate, is part of the [[gate-drive]]. The gate of a power MOSFET has a capacitance of a few nanofarads, and at the instant the pin goes high that capacitance is empty and looks like a short circuit. RG limits the charging pulse, here to at most $3.3\,\text{V}/100\,\Omega = 33\,\text{mA}$, and it also damps ringing in the wiring.

RCS is for checking the harness before anything is fired. With S1 off it lets about 1.2 mA trickle through the valve, far too little to open it, and if the wiring is intact the drain sits near 12 V. Open S2, which stands for a broken connector, and the drain drops to 0 V. A real board reads this voltage through a divider into an ADC before launch. On an igniter channel the trickle has to stay well below the igniter's rated no-fire current.

That leaves RPD, 100 kΩ from gate to ground, the pull-down. On the bench the circuit works perfectly well without it, so what is it for?

The pin isn't always driving. While a microcontroller is in reset, or before its firmware has configured the pin, the pin is **high-impedance**, which means it's connected to nothing and drives nothing. And we've just said the gate is a capacitor that draws no current. Leave a charged capacitor connected to nothing and it stays charged. So a floating gate keeps whatever charge it had, or picks some up from leakage and noise.

::widget{name="circuit-lab" circuit="gate-pulldown"}

Opening S1 here stands for the pin letting go. Open it now, with no pull-down fitted. The gate stays at 3.3 V and the valve stays on, with nothing commanding it.

Now close S1 again, close S2 to fit the pull-down, and open S1 once more. This time the gate has a way to discharge, through 100 kΩ, the [RC discharge](lesson:capacitors-rc) $V = V_0\,e^{-t/\tau}$ with $\tau = RC = 100\,\text{k}\Omega \times 2\,\text{nF} = 0.2\,\text{ms}$. The valve shuts off when the gate has fallen from 3.3 V to the 1.5 V threshold, which takes $0.2\,\text{ms} \times \ln(3.3/1.5) \approx 0.16\,\text{ms}$, and that's what the simulator shows.

On a pyrotechnic channel the same floating gate could fire an igniter at power-up, which is one reason such channels also have separate arming switches.

```problem
id: pulldown-turnoff
level: 2
params:
  rpd: {choice: [10, 47, 100, 220]}
  cg: {choice: [1, 2.2, 4.7]}
  v0: {choice: [3.3, 5]}
  vth: {range: [1.2, 2.0], step: 0.1}
derived:
  tau: rpd * 1000 * cg * 1e-9 * 1e6
  t: tau * ln(v0 / vth)
prompt: |
  A MOSFET's gate (effective capacitance ${{cg}}\,\text{nF}$) is charged to ${{v0}}\,\text{V}$ when the microcontroller resets and its pin goes high-impedance. A ${{rpd}}\,\text{k}\Omega$ pull-down then discharges it. How long, in microseconds, does the gate take to fall to the ${{vth}}\,\text{V}$ threshold?
answer: t
unit: µs
hints:
  - The gate capacitance discharges through the pull-down, so this is an RC circuit with $\tau = RC$.
  - Solve $V_0 e^{-t/\tau} = V_{th}$ for $t$.
solution: |
  The gate capacitance can only discharge through the pull-down. That's an RC circuit, and its time constant is $\tau = RC = {{rpd}}\,\text{k}\Omega \times {{cg}}\,\text{nF} = {{tau}}\,\mu\text{s}$.

  The gate voltage decays as $V_0 e^{-t/\tau}$, and we want the time at which it reaches the threshold. Divide by $V_0$, take the logarithm, and turn the fraction over to get rid of the minus sign:

  $${{v0}}\,e^{-t/\tau} = {{vth}} \quad\Longrightarrow\quad t = \tau \ln\frac{ {{v0}} }{ {{vth}} } = {{t:3}}\,\mu\text{s}$$

  That's quicker than most valves can move, but only because the resistor is there. Without it, $\tau$ is set by leakage and could be seconds or hours.
```

```problem
id: gate-safety
type: self
level: 2
prompts:
  - |
    A valve driver uses an N-MOSFET switched by a microcontroller pin, with no resistor from gate to ground. On the bench it works perfectly. Explain what could go wrong on the pad, and how to fix it.
  - |
    Explain in two or three sentences why every MOSFET gate driven by a microcontroller on a flight board has a resistor to its source.
rubric:
  - During reset, power-up or a firmware fault the pin is high-impedance, so the gate floats
  - A floating gate keeps its charge or drifts with leakage and noise, so the valve or igniter can turn on without being commanded
  - A pull-down of 10 to 100 kΩ from gate to source holds the switch off whenever nothing drives it
solution: |
  Whenever the microcontroller is in reset, powering up or misconfigured, its pin is high-impedance and drives nothing. The gate is then a small capacitor connected to nothing. It holds whatever charge it last had, or drifts with leakage and coupled noise, so the MOSFET can be on, and open a valve or fire an igniter that nobody commanded. The fix is a resistor of 10 to 100 kΩ from gate to source. It discharges the gate and holds the switch off whenever nothing is driving it, and all it costs is a few tens to a few hundred microamps while the pin is high.
```

## Switching the high side

A low-side switch leaves the load's wire sitting at 12 V all the time, even when the load is off. If you'd rather have that wire at 0 V until the switch closes, the switch has to go between the battery and the load instead, and that's a [[high-side-switch]].

The usual part for this is a P-MOSFET, which is the N-channel device with everything reversed. Its source goes to the battery, and it turns on when its gate is pulled *below* the source.

::widget{name="circuit-lab" circuit="pmos-high-side"}

RPU ties Q1's gate to its source, at 12 V, so $V_{GS} = 0$ and Q1 is off. Close S1, and the small N-MOSFET Q2 turns on and pulls Q1's gate down to ground. Now $V_{GS} = -12\,\text{V}$, Q1 is hard on, and the load voltage reads 12.0 V. At 0.5 A, Q1 drops only about 24 mV.

:::think
Why not drive Q1's gate directly from the 3.3 V pin and leave out Q2?

---

Work out what $V_{GS}$ would be. The source is at 12 V and the pin swings between 0 and 3.3 V, so $V_{GS}$ would swing between $-12\,\text{V}$ and $-8.7\,\text{V}$. Both of those are far beyond the $-1.5\,\text{V}$ threshold, so Q1 would be on all the time, whatever the pin did.

To turn Q1 off, its gate has to get up to the *battery* voltage, and a 3.3 V pin can't reach that. So something has to shift the level, and Q2 with RPU is that something. One more thing to check is that $|V_{GS}|$ stays within the part's maximum, which is often ±20 V. On higher-voltage buses a Zener clamps the gate.
:::

## Conduction and switching losses

How hot does the switch get? Take first the time it spends fully on. It's a resistor then, carrying a current $I$, and a resistor dissipates $I^2R$. That's the **conduction loss**,

$$P_\text{cond} = I^2 R_{DS(on)}$$

For the valve's 0.49 A and a real 25 mΩ part, that's the 6 mW we started with. The simulator's 0.28 Ω gives about 70 mW. But $R_{DS(on)}$ rises as the silicon warms, by about half from 25 °C to 100 °C and to roughly double by 150 °C, so the hot figure is the one to check.

Fully off, the MOSFET carries no current and dissipates nothing. The trouble is in getting from one state to the other. Every time it switches, the MOSFET passes through the middle of its load line, with a good share of the supply voltage across it and a good share of the load current through it at once. It gets through quickly, but it does it thousands of times a second.

How much does one crossing cost? Say the edge lasts a time $t_r$, and the load is a coil. The coil's current can't change during so brief an edge, so the MOSFET carries nearly the full $I$ while the voltage across it ramps between nearly zero and $V$. (For the rest of the edge the diode holds the voltage at $V$ while the MOSFET's current ramps.) Either way the power $vi$ ramps between 0 and $VI$, and a straight ramp averages half its peak, $\tfrac12 VI$. So one edge costs an energy $\tfrac12 VI\,t_r$.

There's one rising and one falling edge in each period, and $f$ periods a second, so the **switching loss** is roughly

$$P_\text{sw} \approx \tfrac12\, V I\,(t_r + t_f)\, f$$

It grows in proportion to the frequency, which the conduction loss doesn't. And it's only an estimate. Real edges aren't straight ramps, and with a resistive load, where voltage and current change together, the factor comes out nearer $\tfrac16$ than $\tfrac12$. You can reduce the loss with faster edges, from a stronger gate drive or a smaller RG, and you pay for that in electrical noise.

:::example[Is a small surface-mount MOSFET enough for the valve?]
The valve takes 0.5 A from 12 V. To save power, once it has pulled in it's held open by PWM at 20 kHz (the next section says what that is). For a worst case, take the conduction loss at 100% duty and add switching at 20 kHz anyway. The candidate part has $R_{DS(on)} = 40\,\text{m}\Omega$ at $V_{GS} = 2.5\,\text{V}$ and 25 °C, and with the gate resistor we've chosen each edge takes about 100 ns. Estimate the total dissipation.

---

Start with conduction, and use the hot resistance, since the datasheet's 40 mΩ is for 25 °C. Allowing a factor of 1.5 for heating, $R_{DS(on)} \approx 1.5 \times 40 = 60\,\text{m}\Omega$, so

$$P_\text{cond} = (0.5\,\text{A})^2 \times 60\,\text{m}\Omega = 15\,\text{mW}$$

For switching, there are two 100 ns edges in each period, so $t_r + t_f$ is 200 ns:

$$
\begin{aligned}
P_\text{sw} &\approx \tfrac12 \times 12\,\text{V} \times 0.5\,\text{A} \times 200\,\text{ns} \times 20\,\text{kHz} \\
&= 12\,\text{mW}
\end{aligned}
$$

The total is about 27 mW. A small surface-mount package can typically shed a few hundred milliwatts on a reasonable area of copper (the datasheet's thermal resistance gives the figure), so this part runs barely warm.

The two losses came out about equal here. At 200 kHz the switching loss would be ten times bigger and would dominate.
:::

```problem
id: conduction-loss
level: 1
quick: true
params:
  i: {range: [0.5, 10], step: 0.5}
  ron: {choice: [5, 10, 25, 50]}
derived:
  p: i ^ 2 * ron
prompts:
  - |
    A MOSFET with $R_{DS(on)} = {{ron}}\,\text{m}\Omega$ carries ${{i}}\,\text{A}$ continuously. What is its conduction loss, in mW?
  - |
    An igniter channel passes ${{i}}\,\text{A}$ through a fully on MOSFET whose on-resistance is ${{ron}}\,\text{m}\Omega$. How much power does the MOSFET dissipate, in mW?
answer: p
unit: mW
hint: A MOSFET that's fully on is a resistor, and a resistor dissipates $I^2R$.
solution: |
  Fully on, the MOSFET is just a resistor $R_{DS(on)}$ with the load current going through it. With the resistance in milliohms the answer comes out in milliwatts:

  $$P = I^2 R_{DS(on)} = {{i}}^2 \times {{ron}}\,\text{m}\Omega = {{p:3}}\,\text{mW}$$

  The loss goes as the square of the current, so doubling the current gives four times the heat.
```

```problem
id: switching-loss
level: 2
params:
  v: {choice: [12, 24]}
  i: {range: [1, 5], step: 0.5}
  tsw: {choice: [50, 100, 200]}
  f: {choice: [1, 20, 50]}
derived:
  p: 0.5 * v * i * (2 * tsw * 1e-9) * f * 1000 * 1000
prompt: |
  A MOSFET switches ${{i}}\,\text{A}$ from a ${{v}}\,\text{V}$ bus at ${{f}}\,\text{kHz}$. Its rise and fall times are each ${{tsw}}\,\text{ns}$. Estimate the switching loss in mW.
answer: p
unit: mW
hint: Use $P_\text{sw} \approx \tfrac12 V I (t_r + t_f) f$.
solution: |
  Each edge costs about $\tfrac12 VI$ for as long as it lasts, and there are two edges of ${{tsw}}\,\text{ns}$ in every period:

  $$P_\text{sw} \approx \tfrac12 \times {{v}}\,\text{V} \times {{i}}\,\text{A} \times (2 \times {{tsw}}\,\text{ns}) \times {{f}}\,\text{kHz} = {{p:3}}\,\text{mW}$$

  Compare it with the conduction loss. At low frequencies conduction dominates, and the switching loss grows in proportion to $f$.
```

## PWM and inductive loads

Suppose we want less than full current in a coil, to hold a valve open on less power or to run a motor at part speed. [[pulse-width-modulation|PWM]] gets it using only the switch's two cheap states, fully on and fully off, in which we've just seen it wastes almost nothing. The switch is fully on for a fraction $D$ of each period, called the [[duty-cycle]], and fully off for the rest, and the cycle repeats quickly enough that a slowly responding load only sees the average.

What is that average, for a coil of resistance $R$ and inductance $L$? Take the voltage first. With the switch on, the coil has the supply $V$ across it. With the switch off, the coil's current goes around through the diode, and the voltage across the coil is nearly zero. So the coil's voltage is $V$ for a fraction $D$ of the time and about zero for the rest, and it averages $DV$.

Now, that voltage is shared between the resistance, which takes $iR$, and the inductance, which takes $L\,di/dt$. Once things have settled, the current ends each period at the value it began with. So over a period $di/dt$ has averaged zero, and the inductance has taken no voltage on average. The whole of the average voltage falls across the resistance, and the current settles at about

$$\bar I = \frac{DV}{R}$$

:::think
Suppose we want the 24 Ω valve coil on 12 V to carry half its full current, 0.25 A. Compare holding the MOSFET half on, or switching it fully on and off at 50% duty. How much does the MOSFET dissipate in each case? (Take $R_{DS(on)} = 50\,\text{m}\Omega$ and ignore switching loss.)

---

Held half on, the coil takes $0.25 \times 24 = 6\,\text{V}$ of the 12, so the MOSFET is left holding the other 6 V while it passes 0.25 A. It dissipates $P = 6 \times 0.25 = 1.5\,\text{W}$. That's the middle of the load line, the worst place to be.

With PWM, the coil's inductance keeps the current near 0.25 A all the time. While the MOSFET is on it drops $0.25\,\text{A} \times 0.05\,\Omega = 12.5\,\text{mV}$, and it's on half the time, so $P \approx 0.5 \times (0.25\,\text{A})^2 \times 0.05\,\Omega = 1.6\,\text{mW}$. While it's off it carries nothing, because the diode has the current. The same average current costs about a thousand times less heat.
:::

```problem
id: pwm-average-current
level: 2
params:
  v: {choice: [12, 14.8, 24]}
  r: {range: [4, 20], step: 1}
  d: {range: [0.2, 0.9], step: 0.05}
derived:
  iavg: d * v / r
prompt: |
  A motor that's held still is just its winding, here ${{r}}\,\Omega$ with a significant inductance. It's driven from ${{v}}\,\text{V}$ by a low-side MOSFET switched at a few kHz with duty cycle ${{d}}$. Ignoring the diode drop and $R_{DS(on)}$, what is the average motor current?
answer: iavg
unit: A
hints:
  - The inductance smooths the current, so it settles at the average voltage divided by the resistance.
solution: |
  The winding has the supply across it for a fraction $D$ of the time and about nothing for the rest, so the average voltage across it is $D V = {{d}} \times {{v}}\,\text{V}$. The inductance takes none of that on average, so all of it drives current through the resistance:

  $$\bar I = \frac{D V}{R} = \frac{ {{d}} \times {{v}} }{ {{r}} } = {{iavg:3}}\,\text{A}$$

  In practice it comes out a little lower. During the off-time the current loses a diode drop on its way around, and while the MOSFET is on its resistance takes a share. And if the motor is let go and turns, it generates a voltage of its own that opposes the supply, and draws much less.
```

## Ripple and the body diode

The current isn't perfectly steady. It climbs a little while the switch is on and sags a little while it's off, and the size of that ripple comes out of the same picture, which the figure below shows.

::figure[One PWM period in a valve or motor channel. While the MOSFET is on, the supply drives a rising current through the coil. While it's off, the coil keeps the current flowing around through the diode, and it decays slowly.]{src="figures/transistors-mosfet-pwm-paths.svg" alt="A low-side switch drawn twice: a 12 V supply, a coil (inductance L in series with resistance R) with a diode across it, and a MOSFET to ground. MOSFET on: current flows from the supply through the coil and the MOSFET, and rises. MOSFET off: current circulates around the coil and the diode, and falls."}

I'll assume the period is short compared with $L/R$, so the current never gets far from $\bar I = DV/R$. An inductance obeys $v = L\,di/dt$, so its current changes at a rate $v/L$, and all we need is the voltage across the inductance in each part of the period.

While the switch is on, the coil has $V$ across it, and the resistance takes $\bar I R$ of that. Put in $\bar I = DV/R$ and the inductance is left with $V - \bar I R = V - DV = V(1 - D)$. So the current climbs at $V(1-D)/L$, and it does so for the on-time, which is the fraction $D$ of the period $1/f$, or $D/f$. Rate times time gives a rise of $V D(1-D)/(Lf)$.

While the switch is off, the coil has nothing across it (I'm ignoring the diode drop), so the inductance sees $-\bar I R = -DV$. The current falls at $DV/L$ for the off-time $(1-D)/f$, and that's a fall of $VD(1-D)/(Lf)$, the same amount. It had to be, if the current is to come back each period to where it started.

::widget{name="circuit-lab" circuit="mosfet-pwm"}

Try it on the simulator's motor, which is 10 Ω and 10 mH on 12 V. (Think of it as held still. A motor that's turning generates a voltage of its own, which we'll leave for [a later lesson](lesson:actuators-power).) At 25% duty the average motor current is 0.24 A. Set 75% and it reads 0.87 A, a little under the ideal $0.75 \times 12/10 = 0.9\,\text{A}$. The shortfall is the two things we ignored: during the off-time the current flows around through D1 and loses a diode drop, and $R_{on}$ takes a little more. The scope shows the current ramping up and down by about 0.23 A at 1 kHz. Move the frequency to 5 kHz and the ripple shrinks to about 0.05 A while the average stays put.

:::key[PWM ripple in an inductive load]
When the period is short compared with $\tau = L/R$, the current ramps at about $(V - \bar I R)/L$ while the switch is on, so the peak-to-peak ripple is

$$\Delta I \approx \frac{V\,D(1-D)}{L\,f}$$

It's largest at $D = 0.5$ and inversely proportional to the frequency. For the simulator's motor, 10 mH on 12 V at 75% duty and 1 kHz, it gives $12 \times 0.75 \times 0.25/(0.01 \times 1{,}000) = 0.23\,\text{A}$, and at 5 kHz 0.045 A, as the scope showed.
:::

Every power MOSFET also contains a diode that nobody asked for, the [[body-diode]]. Inside an N-channel part the p body is wired to the source, so of the two junctions we started with only the one at the drain is left, and it points from source to drain. So a MOSFET that's off blocks current in one direction only. Push current the other way and the body diode conducts.

An [[h-bridge]] puts that diode to work. It's four switches arranged so that they can connect a motor across the supply either way around. Each side of the bridge has two switches in series from the supply to ground, and turning both on at once short-circuits the supply. So the controller leaves a brief dead time at each changeover when both switches on that side are off. The motor's inductance still insists on its current during that time, and the body diodes carry it.

```problem
id: pwm-ripple
level: 3
params:
  v: {choice: [12, 24]}
  l: {choice: [2, 5, 10, 20]}
  f: {choice: [2, 5, 10, 20]}
  d: {range: [0.2, 0.8], step: 0.1}
derived:
  di: v * d * (1 - d) / (l * 1e-3 * f * 1000)
prompt: |
  A ${{l}}\,\text{mH}$ solenoid valve is held open by PWM at ${{f}}\,\text{kHz}$ and duty ${{d}}$ from a ${{v}}\,\text{V}$ bus. The period is much shorter than the coil's $L/R$. Estimate the peak-to-peak current ripple.
answer: di
unit: A
hints:
  - While the switch is on, the coil's inductance sees about $V - \bar I R = V(1 - D)$, for a time $D/f$.
solution: |
  The period is short, so the current stays near its average $\bar I = DV/R$. While the switch is on, the resistance takes $\bar I R = DV$ of the supply and the inductance is left with $V - \bar I R = V(1 - D)$. The current climbs at that voltage over $L$, for the on-time $D/f$:

  $$\Delta I = \frac{V(1-D)}{L}\cdot\frac{D}{f} = \frac{ {{v}} \times {{d}} \times (1 - {{d}}) }{ {{l}}\times10^{-3} \times {{f}}\times10^{3} } = {{di:3}}\,\text{A}$$

  Raising the frequency reduces the ripple in proportion, until the switching loss sets a limit.
```

:::recap
- A MOSFET's gate voltage forms a conducting channel. The gate is a capacitor and draws no steady current, and a fully on MOSFET is a resistor, $R_{DS(on)}$.
- The threshold is where conduction *begins*. Choose a part by its $R_{DS(on)}$ at the gate voltage you actually have (a logic-level part for 3.3 to 5 V pins).
- A valve channel has a low-side N-MOSFET, a gate resistor, a gate pull-down (which holds it off during reset), a flyback diode and, optionally, a continuity-sense resistor. A high-side P-MOSFET needs its gate taken to the supply to turn off.
- The losses are $I^2 R_{DS(on)}$ while on, plus about $\tfrac12 V I (t_r + t_f) f$ for switching.
- PWM at duty $D$ gives an inductive load an average current of about $DV/R$, with ripple $V D(1-D)/(Lf)$. The body diode means that a MOSFET blocks in one direction only, and an H-bridge reverses a motor.
:::
