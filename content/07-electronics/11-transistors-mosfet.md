---
id: transistors-mosfet
title: "Transistors II: MOSFETs and Power Switching"
summary: How a gate voltage switches a MOSFET on, what has to be put around the gate to make that safe, and how PWM sets the current in a valve or motor on a flight board.
minutes: 110
prereqs:
  - transistors-bjt
  - inductors-rlc
  - thermal-circuits
exercises:
  - capacitors-rc
  - thermal-circuits
objectives:
  - Explain how a gate voltage creates a conducting channel, and why the gate draws no steady current
  - Choose a MOSFET by threshold voltage, $R_{DS(on)}$ at the available gate voltage, and ratings
  - Design low-side and high-side switches with a gate resistor and a pull-down
  - Compute conduction loss, estimate switching loss, and turn the two into a chip temperature
  - Use PWM to control the average current in an inductive load and its ripple, and say what the body diode does in an H-bridge
practice:
  - finish-the-hold
  - pulldown-turnoff
  - pick-the-part
  - slow-to-let-go
  - more-in-parallel
  - dead-time
  - gate-draws-nothing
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

Now put a small voltage $V_{DS}$ between drain and source, across a channel of length $L$ from source to drain and width $W$. The field along the channel is $V_{DS}/L$, and the electrons drift at a speed proportional to it, $\mu V_{DS}/L$, where $\mu$ is their mobility.

:::think
The current is the charge that passes a line drawn across the channel each second. Work it out from what we have, and then find the channel's resistance, $R_{on} = V_{DS}/I_D$. Write $V_{ov}$ for the overdrive, $V_{GS} - V_{th}$.

```formula
lhs: R_{on}
answer: L / (mu * Cox * W * Vov)
vars: [mu, Cox, W, L, Vov]
symbols: {mu: '\mu', Cox: 'C_{ox}', Vov: 'V_{ov}'}
catch:
  - answer: mu * Cox * W * Vov / L
    say: That's the current for each volt, a conductance. The resistance is the other way up.
  - answer: 1 / (mu * Cox * W * Vov)
    say: The length of the channel has dropped out. The electrons are driven by the field, and that's the voltage divided by a length.
  - answer: L / (mu * Cox * Vov)
    say: That has the charge on each unit of area. How much charge sits on each unit of length, in a channel as wide as W?
```

---

Each unit of length of the channel has an area $W$ under the gate, so it carries a charge $W C_{ox}(V_{GS} - V_{th})$. The current is that times the speed it's moving at:

$$
\begin{aligned}
I_D &= W C_{ox}(V_{GS} - V_{th}) \times \mu\,\frac{V_{DS}}{L} \\
&= \mu C_{ox}\,\frac{W}{L}\,(V_{GS} - V_{th})\,V_{DS}
\end{aligned}
$$

Look at how $V_{DS}$ comes in. The current is proportional to it, and something whose current is proportional to the voltage across it is a resistor. Divide, and $V_{DS}$ cancels:

$$R_{on} = \frac{V_{DS}}{I_D} = \frac{L}{\mu C_{ox} W\,(V_{GS} - V_{th})}$$
:::

Gather the constants of the device into one number, $k = \mu C_{ox} W/L$, which comes out in amperes per volt squared, and we have the standard square-law model, the one the simulator uses:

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

```problem
id: slow-to-let-go
level: 3
params:
  vb: {choice: [12, 14.8]}
  f: {choice: [1, 2, 5]}
  cg: {choice: [1.5, 2.2, 3.3, 4.7]}
  va: {choice: [1, 1.2, 1.5]}
  p: {choice: [3, 4, 5]}
derived:
  vz: va + 1.5
  T: 1000 / f
  t: p * T / 100
  L: ln(vb / va)
  R: t / (cg * L)
  told: 100 * cg * L
  im: vb / R
  Rw: t / (cg * ln(vb / vz))
require: [R > 1, told > 0.7 * T]
prompt: |
  A high-side channel is built in the usual way. A P-MOSFET feeds a tank heater from a ${{vb}}\,\text{V}$ bus, a $100\,\text{k}\Omega$ resistor ties its gate to the bus, and a small N-MOSFET pulls the gate to ground to turn it on. It has switched the heater on and off for years without trouble.

  Last week somebody changed the firmware to run the heater at part power, with PWM at ${{f}}\,\text{kHz}$. Now the heater hardly cares what duty cycle you ask for, and the P-MOSFET gets very hot. Its datasheet gives an effective gate capacitance of ${{cg}}\,\text{nF}$ and a threshold somewhere between ${{va:.1f}}$ and ${{vz:.1f}}\,\text{V}$ below the source.

  You decide that any part in the batch should be off within ${{p}}\%$ of a period after it's told to let go. What's the largest resistor that does it?
answer: R
unit: kΩ
tolerance: 0.03
hints:
  - Turning on, the small MOSFET pulls the gate down hard. What pulls it back up?
  - It's a capacitor discharging through a resistor. What voltage does it start from, and which end of the threshold's range is the harder one to get below?
solution: |
  What has changed is the hurry. The small MOSFET pulls the gate down quickly, but only the resistor pulls it back up, so turning off is an [RC discharge](lesson:capacitors-rc). The gate starts ${{vb}}\,\text{V}$ below the source, and the channel is gone once it's within the threshold voltage of it. With $100\,\text{k}\Omega$ and the most sensitive part in the batch that takes

  $$t = RC\ln\frac{ {{vb}} }{ {{va:.1f}} } = 100\,\text{k}\Omega \times {{cg}}\,\text{nF} \times {{L}} \approx {{told:3}}\,\mu\text{s}$$

  and the whole period is only ${{T}}\,\mu\text{s}$. The MOSFET has hardly let go before it's told to turn on again, and on the way it spends a long time half on, which is where it makes the most heat.

  We can allow ${{p}}\%$ of the period, ${{t}}\,\mu\text{s}$. The part that takes longest is the one with the *smallest* threshold, ${{va:.1f}}\,\text{V}$, because it holds on until the gate is nearly back at the source. Solve for the resistor:

  $$R = \frac{t}{C\,\ln({{vb}}/{{va:.1f}})} = \frac{ {{t}}\,\mu\text{s} }{ {{cg}}\,\text{nF} \times {{L}} } \approx {{R:3}}\,\text{k}\Omega$$

  Work from the other end of the range and you'd get ${{Rw:3}}\,\text{k}\Omega$, and some of the boards would still run hot. The price of the smaller resistor is the current it draws whenever the heater is on, about ${{im:2}}\,\text{mA}$. That's nothing beside a heater, and it's why the old value was fine as long as nobody was in a hurry.
```

## Conduction and switching losses

How hot does the switch get? Take first the time it spends fully on. It's a resistor then, carrying a current $I$, and a resistor dissipates $I^2R$. That's the **conduction loss**,

$$P_\text{cond} = I^2 R_{DS(on)}$$

For the valve's 0.49 A and a real 25 mΩ part, that's the 6 mW we started with. The simulator's 0.28 Ω gives about 70 mW. But $R_{DS(on)}$ rises as the silicon warms, by about half from 25 °C to 100 °C and to roughly double by 150 °C, so the hot figure is the one to check.

Fully off, the MOSFET carries no current and dissipates nothing. The trouble is in getting from one state to the other. Every time it switches, the MOSFET passes through the middle of its load line, with a good share of the supply voltage across it and a good share of the load current through it at once. It gets through quickly, but it does it thousands of times a second.

How much does one crossing cost? Say the edge lasts a time $t_r$, and the load is a coil. The coil's current can't change during so brief an edge, so the MOSFET carries nearly the full $I$ while the voltage across it ramps between nearly zero and $V$. (For the rest of the edge the diode holds the voltage at $V$ while the MOSFET's current ramps.) Either way the power $vi$ ramps between 0 and $VI$, and we'll take the ramp to be a straight line.

:::think
There's one rising edge in each period, lasting $t_r$, and one falling edge, lasting $t_f$, and there are $f$ periods in a second. How much power goes into switching, on average? This is called the **switching loss**.

```formula
lhs: P_{\text{sw}}
answer: V * I * (tr + tf) * f / 2
vars: [V, I, tr, tf, f]
symbols: {tr: t_r, tf: t_f}
catch:
  - answer: V * I * (tr + tf) * f
    say: The power is only at VI for an instant. What does a straight ramp average?
  - answer: V * I * (tr + tf) / 2
    say: That's the energy lost in one period, in joules. How many periods are there in a second?
  - answer: V * I * tr * f / 2
    say: That's one of the two edges.
```

---

A straight ramp averages half its peak, $\tfrac12 VI$, so the rising edge costs an energy $\tfrac12 VI\,t_r$ and the falling edge costs $\tfrac12 VI\,t_f$. Add the two and you have the energy of one period. There are $f$ periods a second, so

$$P_\text{sw} \approx \tfrac12\, V I\,(t_r + t_f)\, f$$
:::

It grows in proportion to the frequency, which the conduction loss doesn't. And it's only an estimate. Real edges aren't straight ramps, and with a resistive load, where voltage and current change together, the factor comes out nearer $\tfrac16$ than $\tfrac12$. You can reduce the loss with faster edges, from a stronger gate drive or a smaller RG, and you pay for that in electrical noise.

:::example[Is a small surface-mount MOSFET enough for the valve?]
The valve takes 0.5 A from 12 V. To save power, once it has pulled in it's held open by PWM at 20 kHz (the next section says what that is). For a worst case, take the conduction loss at 100% duty and add switching at 20 kHz anyway. The candidate part has $R_{DS(on)} = 40\,\text{m}\Omega$ at $V_{GS} = 2.5\,\text{V}$ and 25 °C, and with the gate resistor we've chosen each edge takes about 100 ns. Estimate the total dissipation.

---

"Enough" means that the part doesn't overheat, so what we need is the heat. It comes in two kinds, one for the time the switch is on and one for the edges, and we work out each and add.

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

```problem
id: pick-the-part
level: 3
params:
  I: {range: [3, 6], step: 0.5}
  Ra: {choice: [4, 5, 6, 8]}
  vt: {choice: [1.8, 2, 2.2, 2.4, 2.5]}
  Rb: {choice: [40, 50, 60, 70, 80, 90]}
  Ta: {choice: [40, 50, 60]}
  Rth: {choice: [40, 50, 60]}
derived:
  oa: 10 - vt
  oa3: 3.3 - vt
  ra: Ra * oa / oa3
  rb: Rb * 1.4 / 2.2
  r: min(ra, rb)
  rx: max(ra, rb)
  hot: 1.5 * r
  P: I^2 * hot / 1000
  dT: Rth * P
  T: Ta + dT
  Tx: Ta + Rth * I^2 * 1.5 * rx / 1000
  q: ra / rb
  pick: if(ra < rb, 1, 2)
require: ["abs(ln(q)) > 0.25", T > Ta + 18, T < 140]
prompt: |
  A fuel pump draws ${{I}}\,\text{A}$ from the $12\,\text{V}$ bus, for minutes at a time. It will be switched by an N-MOSFET in its ground lead, with the gate driven straight from a $3.3\,\text{V}$ pin. Two parts have been proposed, in the same package:

  | | $R_{DS(on)}$ | quoted at $V_{GS}$ | Threshold |
  |:--|:--:|:--:|:--:|
  | Part 1 | ${{Ra}}\,\text{m}\Omega$ | $10\,\text{V}$ | 1.0 to ${{vt:.1f}}\,\text{V}$ |
  | Part 2 | ${{Rb}}\,\text{m}\Omega$ | $2.5\,\text{V}$ | 0.6 to $1.1\,\text{V}$ |

  You can't pick and choose among the parts you're sent, so allow for the worst threshold in each range, and take the square law to hold for both. A hot chip has about 1.5 times the resistance of a cold one. On this board the package has a thermal resistance of ${{Rth}}\,\text{K/W}$ from the chip to the air in the bay, which gets as warm as ${{Ta}}\,^\circ\text{C}$.

  Take the part whose chip will run cooler. What temperature does it reach?
answer: T
unit: °C
abs: 1.5
hints:
  - Neither resistance is quoted at the gate voltage you have. How does the resistance go with the overdrive?
  - The pump runs for minutes, so nothing much is lost in switching. Work out the heat, and then how many kelvin that costs on the way out.
  - "[Thermal Circuits and Transients](lesson:thermal-circuits) has the resistance in kelvin per watt."
solution: |
  Both resistances are quoted at a gate voltage we don't have, so before the parts can be compared they have to be brought to $3.3\,\text{V}$. By the square law the resistance goes as one over the overdrive. For the worst part of each kind,

  $$R_1 = {{Ra}} \times \frac{10 - {{vt:.1f}}}{3.3 - {{vt:.1f}}} \approx {{ra:3}}\,\text{m}\Omega, \qquad R_2 = {{Rb}} \times \frac{2.5 - 1.1}{3.3 - 1.1} \approx {{rb:3}}\,\text{m}\Omega$$

  So it's part {{pick}} that runs cooler. Hot, it has $1.5 \times {{r:4}} \approx {{hot:4}}\,\text{m}\Omega$, and the pump's current makes

  $$P = I^2 R = {{I}}^2 \times {{hot:4}}\times10^{-3} \approx {{P:4}}\,\text{W}$$

  That heat has to get out through ${{Rth}}\,\text{K/W}$, which costs ${{Rth}} \times {{P:4}} \approx {{dT:3}}\,\text{K}$, so the chip sits at ${{Ta}} + {{dT:3}} \approx {{T:.0f}}\,^\circ\text{C}$. The other part would reach about ${{Tx:.0f}}\,^\circ\text{C}$. Many silicon parts are rated to 150 °C, and I'd want to stay well short of that.

  The front page of part 1's datasheet says ${{Ra}}\,\text{m}\Omega$, and at this gate it can be as much as ${{ra:3}}$.
```

```problem
id: more-in-parallel
level: 3
params:
  I: {range: [10, 24], step: 2}
  R: {choice: [8, 10, 12, 15]}
  V: {choice: [24, 36, 48]}
  t: {choice: [80, 100, 150]}
  f: {choice: [20, 30, 40]}
derived:
  Pc: I^2 * R / 1000
  Ps: V * I * t * f * 1e-6
  x: sqrt(Pc / Ps)
  lo: floor(x)
  hi: lo + 1
  Pa: Pc / lo + lo * Ps
  Pb: Pc / hi + hi * Ps
  n: if(Pa <= Pb, lo, hi)
  Pn: min(Pa, Pb)
  a: Pc / n
  b: n * Ps
  one: Pc + Ps
  save: one - Pn
require: [x > 1.6, x < 4.6, save > 0.2 * one]
prompt: |
  The MOSFET in a pump's motor drive runs too hot. Somebody wants to solder more of the same kind beside it, all switched together, so that they share the current. That does cut the conduction loss. But the driver chip can only push so much current into the gates, so with $n$ gates to charge, every edge takes $n$ times as long.
steps:
  - ask: |
      A single MOSFET would lose $P_c$ in conduction and $P_s$ in switching. With $n$ of them sharing the current equally, what's the total heat made by all $n$ together?
    lhs: P
    answer: Pc / n + n * Ps
    vars: {Pc: [1, 10], Ps: [0.2, 3], n: [1, 6]}
    symbols: {Pc: P_c, Ps: P_s}
    catch:
      - {answer: Pc / n^2 + n * Ps, say: "Each one makes a square less heat in conduction, that's right. How many of them are there?"}
      - {answer: Pc / n^2 + Ps, say: "That's the heat in each one. The question is about all of them together."}
      - {answer: Pc / n + Ps, say: "What have the slower edges done to the switching loss?"}
      - {answer: Pc / n + n^2 * Ps, say: "The edges take n times as long, but the current they switch is the same total as before. Where did the second n come from?"}
    hints:
      - Each carries $I/n$. What's $(I/n)^2 R$, and how many of them are there?
      - The switching loss goes with the total current and with the length of the edges.
    solution: |
      Each MOSFET carries $I/n$ and loses $(I/n)^2R$, which is $P_c/n^2$. There are $n$ of them, so conduction costs $P_c/n$ altogether. The switching loss is $\tfrac12 VI(t_r + t_f)f$. The total current is the same as before and the edges are $n$ times as long, so it's $nP_s$:

      $$P = \frac{P_c}{n} + n P_s$$
  - ask: |
      Too few and conduction wins, too many and the edges do. Treat $n$ as a number that can take any value, and find the one that makes the least heat.
    lhs: n
    answer: sqrt(Pc / Ps)
    vars: {Pc: [1, 10], Ps: [0.2, 3]}
    symbols: {Pc: P_c, Ps: P_s}
    catch:
      - {answer: Pc / Ps, say: "Check the last step of the algebra. It's n squared that comes out equal to that."}
      - {answer: sqrt(Ps / Pc), say: "That one is upside down. If conduction is most of the loss, you'd want more of them."}
    hints:
      - Differentiate with respect to $n$ and set the result to zero.
    solution: |
      Differentiate and set the slope to zero:

      $$-\frac{P_c}{n^2} + P_s = 0 \qquad\Longrightarrow\qquad n = \sqrt{\frac{P_c}{P_s}}$$

      At that $n$ the two losses are equal.
  - ask: |
      The motor takes ${{I}}\,\text{A}$ from a ${{V}}\,\text{V}$ battery. One MOSFET has ${{R}}\,\text{m}\Omega$ when it's hot, and by itself its rising and falling edges last ${{t}}\,\text{ns}$ each, at ${{f}}\,\text{kHz}$. For the worst case, count the conduction loss as if the switch were on all the time. How much less heat in total do you get with the best number of MOSFETs than with one?
    answer: save
    unit: W
    tolerance: 0.04
    hints:
      - Work out $P_c$ and $P_s$ for the one that's there now.
      - You can't solder in a fraction of a MOSFET. Try the whole numbers on either side.
    solution: |
      The one that's there now loses

      $$P_c = {{I}}^2 \times {{R}}\times10^{-3} \approx {{Pc}}\,\text{W}$$

      $$P_s = \tfrac12 \times {{V}} \times {{I}} \times (2 \times {{t}}\times10^{-9}) \times {{f}}\times10^{3} \approx {{Ps}}\,\text{W}$$

      which is ${{one:4}}\,\text{W}$ in all. The formula says $n = \sqrt{ {{Pc}}/{{Ps}} } \approx {{x:3}}$. Of the whole numbers around it, ${{n}}$ makes the least heat:

      $$P = {{a:4}} + {{b:4}} \approx {{Pn:4}}\,\text{W}$$

      and that's about ${{save:3}}\,\text{W}$ less. If it's still too much, more MOSFETs won't help. A stronger gate driver would, because it takes the $n$ off the second term.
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

```problem
id: gate-draws-nothing
type: self
level: 3
prompt: |
  A valve of $6\,\Omega$ on $12\,\text{V}$ is to be held open with PWM at $20\,\text{kHz}$ and about half duty, through an N-MOSFET driven from a $3.3\,\text{V}$ pin. The gate has an effective capacitance of $2\,\text{nF}$, the threshold is between 1 and 2 V, and the datasheet quotes $R_{DS(on)}$ at $V_{GS} = 10\,\text{V}$ and nowhere else.

  The colleague who drew the circuit writes: "The gate is insulated and draws no current, so I've put $1\,\text{M}\Omega$ in series with it to protect the pin. And the threshold is 2 V at the most, so 3.3 V turns it on with plenty to spare."

  Write your reply. Say what's right in this, work out with numbers what the MOSFET would do, and say what you'd put in its place.
rubric:
  - "The gate draws no *steady* current, but it's a capacitor that has to be charged and discharged on every edge"
  - "$1\\,\\text{M}\\Omega \\times 2\\,\\text{nF} = 2\\,\\text{ms}$, forty periods long, so the gate never follows the pin; it sits near the pin's average, close to threshold, and the MOSFET is half on and may have to get rid of several watts"
  - "Threshold is where a channel only begins to form, so the part needs an $R_{DS(on)}$ quoted at 3.3 V or less"
  - "A series resistor of the order of 100 Ω, which still limits the pin's pulse to a few tens of milliamps, and a pull-down of 10 to 100 kΩ"
solution: |
  You're right that the gate is insulated, and once it's charged it takes nothing. But it has to be charged first. It's one plate of a $2\,\text{nF}$ capacitor, and at $20\,\text{kHz}$ we fill it and empty it twenty thousand times a second.

  Through $1\,\text{M}\Omega$ that has a time constant of $10^6 \times 2\times10^{-9} = 2\times10^{-3}\,\text{s}$, or 2 ms, and a whole period lasts $50\,\mu\text{s}$. So the gate can't follow the pin at all. It settles near the pin's average, about 1.65 V, right in the range where the channel is just forming. The MOSFET sits there half on. At the middle of its load line it holds 6 V and passes 1 A, and that's 6 W in a part that was meant to run cool.

  And 2 V isn't "on". The threshold is where the first thin channel appears, at a fraction of a milliamp. What we need is a low resistance at 3.3 V, and this datasheet doesn't promise one. I'd choose a logic-level part with $R_{DS(on)}$ quoted at 2.5 V.

  In front of the gate I'd put $100\,\Omega$. The time constant is then $0.2\,\mu\text{s}$, and the pulse from the pin is at most $3.3\,\text{V}/100\,\Omega = 0.033\,\text{A}$, or 33 mA, for a moment. I'd also want a $100\,\text{k}\Omega$ from gate to source, so that the valve stays shut while the pin isn't driving.
```

## Ripple and the body diode

The current isn't perfectly steady. It climbs a little while the switch is on and sags a little while it's off, and the size of that ripple comes out of the same picture, which the figure below shows.

::figure[One PWM period in a valve or motor channel. While the MOSFET is on, the supply drives a rising current through the coil. While it's off, the coil keeps the current flowing around through the diode, and it decays slowly.]{src="figures/transistors-mosfet-pwm-paths.svg" alt="A low-side switch drawn twice: a 12 V supply, a coil (inductance L in series with resistance R) with a diode across it, and a MOSFET to ground. MOSFET on: current flows from the supply through the coil and the MOSFET, and rises. MOSFET off: current circulates around the coil and the diode, and falls."}

I'll assume the period is short compared with $L/R$, so the current never gets far from $\bar I = DV/R$. An inductance obeys $v = L\,di/dt$, so its current changes at a rate $v/L$.

:::think
How far does the current climb while the switch is on? You'll need the voltage across the inductance during that time (the inductance alone, since the coil's resistance is there too) and how long the time is. The answer shouldn't have $R$ or $\bar I$ in it.

```formula
lhs: \Delta I
answer: V * D * (1 - D) / (L * f)
vars: [V, D, L, f]
catch:
  - answer: V * D / (L * f)
    say: The inductance doesn't get the whole supply. The resistance is already taking its share of it.
  - answer: V * (1 - D) / L
    say: That's how fast the current climbs, in amps per second. For how long does it climb?
  - answer: V * (1 - D) / (L * f)
    say: The voltage is right. The switch isn't on for the whole period, though.
  - answer: V * D^2 / (L * f)
    say: DV is what the resistance takes. The inductance gets the rest.
```

---

While the switch is on, the coil has $V$ across it, and the resistance takes $\bar I R$ of that. Put in $\bar I = DV/R$ and the inductance is left with $V - \bar I R = V - DV = V(1 - D)$. So the current climbs at $V(1-D)/L$, and it does so for the on-time, which is the fraction $D$ of the period $1/f$, or $D/f$. Rate times time:

$$\Delta I \approx \frac{V(1-D)}{L}\cdot\frac{D}{f} = \frac{V\,D(1-D)}{L\,f}$$
:::

Now check it against the other half of the period, because the current has to come down as far as it went up. While the switch is off, the coil has nothing across it (I'm ignoring the diode drop), so the inductance sees $-\bar I R = -DV$. The current falls at $DV/L$ for the off-time $(1-D)/f$, and that's a fall of $VD(1-D)/(Lf)$, the same amount.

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
id: finish-the-hold
level: 2
params:
  V: {choice: [12, 24]}
  R: {range: [20, 60], step: 4}
  L: {choice: [30, 50, 80, 100]}
  Ih: {range: [120, 300], step: 10}
  m: {choice: [10, 15, 20]}
derived:
  Id: Ih - m
  D: Ih * R / (1000 * V)
  dI: 2 * m
  od: 1 - D
  f: 1e6 * V * D * od / (L * dI)
  tau: 1000 * L / R
  T: 1e6 / f
  half: f / 2
require: [D > 0.2, D < 0.7, T < 0.4 * tau]
prompt: |
  This one is half done, and you finish it.

  A valve needs its full current to open, but much less will hold it. Its coil has ${{R}}\,\Omega$ and ${{L}}\,\text{mH}$, on a ${{V}}\,\text{V}$ bus. We'll hold it with PWM at an average of ${{Ih}}\,\text{mA}$. If the current falls below ${{Id}}\,\text{mA}$, even for a moment, the valve may let go. What's the lowest frequency we can use? Leave out the drops in the diode and the MOSFET.

  **First,** the average fixes the duty cycle:

  $$D = \frac{\bar I R}{V} = \frac{ {{Ih}}\times10^{-3} \times {{R}} }{ {{V}} } = {{D}}$$

  **Second,** the current doesn't sit at its average. It swings up and down around it, as far above as below, and it's the bottom of the swing that mustn't go under ${{Id}}\,\text{mA}$.

  **Third,** decide how large the swing may be from peak to peak, and find the frequency that keeps it there.
answer: f
unit: Hz
tolerance: 0.03
hints:
  - The bottom of the swing is half the peak-to-peak ripple below the average.
  - The ripple is inversely proportional to the frequency.
solution: |
  From the average down to the limit there's ${{Ih}} - {{Id}} = {{m}}\,\text{mA}$. That's half the swing, so the ripple may be $2 \times {{m}} = {{dI}}\,\text{mA}$ from peak to peak. Solve $\Delta I = VD(1-D)/(Lf)$ for the frequency:

  $$f = \frac{V D (1-D)}{L\,\Delta I} = \frac{ {{V}} \times {{D}} \times {{od}} }{ {{L}}\times10^{-3} \times {{dI}}\times10^{-3} } \approx {{f:3}}\,\text{Hz}$$

  The formula wants a period that's short compared with $L/R$, and here it's about ${{T:3}}\,\mu\text{s}$ against ${{tau:3}}\,\mu\text{s}$, which will do. Take the ${{m}}\,\text{mA}$ for the whole ripple and you'd get twice this, which is safe and costs a little more in switching. A real driver runs well above the limit in any case.
```

```problem
id: dead-time
level: 3
params:
  D: {range: [0.3, 0.7], step: 0.05}
  I: {range: [8, 16], step: 1}
  R: {choice: [3, 4, 5]}
  VF: {choice: [0.8, 0.9, 1.0]}
  f: {choice: [20, 25, 30, 40]}
  t0: {range: [0.9, 2.4], step: 0.1}
derived:
  x0: 2 * t0 * f / 1000
  Pd: VF * I
  Pr: I^2 * R / 1000
  od: 1 - D
  Pch: od * Pr
  P: round(x0 * Pd + (od - x0) * Pr, 2)
  over: P - Pch
  gap: Pd - Pr
  x: over / gap
  t: 1000 * x / (2 * f)
  Pw: Pch + 2 * 0.3 * f / 1000 * gap
  T: 1000 / f
prompt: |
  One side of an H-bridge drives a motor from $24\,\text{V}$ at ${{f}}\,\text{kHz}$. The upper MOSFET is on for a fraction ${{D}}$ of each period and the lower one takes over for the rest, with a short dead time at each of the two changeovers when both are off. The motor's current is a steady ${{I}}\,\text{A}$ and always flows out of the bridge into the motor, so whenever the upper MOSFET isn't carrying it, it comes up from ground through the lower one, by whichever way is open.

  The lower MOSFET has ${{R}}\,\text{m}\Omega$ when it's hot, and its body diode drops ${{VF:.1f}}\,\text{V}$. It has hardly any voltage across it when it switches, so you can leave out its switching loss. The dead time was meant to be $0.3\,\mu\text{s}$. From its temperature you work out that this MOSFET is making ${{P:.2f}}\,\text{W}$ of heat, which seems a lot.

  How long is the dead time really, in microseconds?
answer: t
unit: µs
tolerance: 0.1
hints:
  - Where does the motor's current go during the dead time, and how much heat does it make there?
  - The diode and the channel share the time that the upper MOSFET is off. Let the diode have a fraction $x$ of the period and write down the total heat.
solution: |
  While the lower MOSFET is on, the current comes up through its channel and makes $I^2R = {{I}}^2 \times {{R}}\times10^{-3} = {{Pr:4}}\,\text{W}$. In the dead time the channel is gone. The motor still insists on its current, so it goes through the body diode and makes $V_F I = {{VF:.1f}} \times {{I}} = {{Pd:4}}\,\text{W}$, a great deal more.

  The two of them share a fraction $1 - {{D}} = {{od:.2f}}$ of the period. If the channel had all of it, the average would be ${{od:.2f}} \times {{Pr:4}} \approx {{Pch:4}}\,\text{W}$. Give the diode a fraction $x$ of the period and it adds the difference between the two for that long:

  $$ {{Pch:4}} + x\,({{Pd:4}} - {{Pr:4}}) = {{P:.2f}} \qquad\Longrightarrow\qquad x \approx {{x:3}}$$

  A period lasts ${{T:4}}\,\mu\text{s}$ and has two dead times in it, so each is

  $$\frac{ {{x:3}} \times {{T:4}} }{2} \approx {{t:3}}\,\mu\text{s}$$

  At the $0.3\,\mu\text{s}$ that was intended, the MOSFET would be making about ${{Pw:2}}\,\text{W}$. I'd look at how the controller's dead time is set. But I'd shorten it with a scope on the gates, because if it ever gets shorter than the time a MOSFET takes to turn off, the two of them short the battery.
```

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
