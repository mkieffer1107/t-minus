---
id: lab-transistor-switch
title: "Lab: Transistor Switches and PWM"
summary: We switch loads a microcontroller pin can't drive, prove with a meter that the switch is fully on, protect it with a diode, and set a motor's speed with PWM.
kind: lab
minutes: 55
prereqs:
  - transistors-mosfet
  - lab-bench-basics
exercises:
  - transistors-bjt
  - transistors-mosfet
  - diodes
objectives:
  - Build a BJT and a MOSFET low-side switch for an LED, and size the base resistor for saturation
  - Verify saturation by measuring the switch's voltage drop, and measure a transistor's β
  - Add a flyback diode to an inductive load and explain why it is needed
  - Control a motor's speed or an LED's brightness with PWM, and predict the average current
terms: []
notes: "Simulate + Build. Presets: npn-switch (goal npn-saturated), nmos-led-switch (new, goal nmos-on),
  rl-kick (goal flyback-clamped), mosfet-pwm (goal pwm-average). Parts: 2N3904/2N2222, logic-level MOSFET
  (IRLZ44N or similar), small DC motor, 1N4007. Sim numbers from scratch runs: npn-switch R_B 470k → I_C 0.92 mA,
  V_CE 2.6 V; R_B 4.7k → V_CE 0.065 V, I_C 8.3 mA; nmos-led-switch V_DS 3.9 mV at 14 mA; mosfet-pwm D = 0.75 →
  0.87 A average."
---

A microcontroller pin can source a few tens of milliamps, at 3.3 or 5 V, and that's all it can do. Nearly everything on a rocket that does physical work wants more than that. A valve, an igniter, a servo, a heater, a pump motor: each needs more current than a pin has, or more voltage, and often both. What sits between the pin and the load is a transistor used as a switch, and in this lab you'll build one.

You'll build it twice, in fact, once with a BJT and once with a MOSFET. Lighting the LED isn't the hard part. The thing I want you to get out of the lab is how you *know* the switch is fully on, and the answer is that you put a meter across it and read the voltage. A switch that is fully on has almost nothing across it. After that we'll swap the LED for a motor, find out why a motor needs a diode beside it, and set its speed with PWM.

Each step has two cards. **Simulate it** needs nothing but this page, and **Build it** does the same thing on real hardware. You can complete every step from the simulator alone.

## The bench

For the bench cards you'll need:

- a breadboard, jumper wires and the 5 V supply from the [bench basics lab](lesson:lab-bench-basics) (I'll assume an Arduino-class board on USB),
- an NPN transistor, a **2N3904** or **2N2222** (TO-92 package),
- a logic-level N-MOSFET, an **IRLZ44N** or any MOSFET whose datasheet gives $R_{DS(on)}$ at $V_{GS} = 4.5\,\text{V}$ or lower,
- resistors of $220\,\Omega$ (two of them), $330\,\Omega$, $4.7\,\text{k}\Omega$, $100\,\text{k}\Omega$ and $470\,\text{k}\Omega$ (or $1\,\text{M}\Omega$), and a $10\,\text{k}\Omega$ potentiometer,
- a green or red LED, a **1N4007** diode, and a small DC hobby motor (3 to 6 V),
- a separate supply for the motor, either 4 × AA cells (about 6 V) or a USB breadboard power module, so that the motor's current and its electrical noise stay off the microcontroller's 5 V pin,
- a digital multimeter.

:::warning[Pinouts vary]
The order of a transistor's legs isn't standardized. Many TO-92 2N3904s read **E–B–C** from left to right when the flat face is toward you and the legs point down, but some 2N2222 variants don't. The IRLZ44N reads **G–D–S** when you face its printed side, and its metal tab is connected to the drain. **Check your own part's datasheet** before you wire it, and keep the motor supply's ground joined to the microcontroller's ground.
:::

:::warning[Before you power up]
- Make every change with the power off, which means USB unplugged and the motor supply disconnected.
- Never let a wire join 5V, or the motor supply's +, directly to GND. On USB that resets the board or trips the port's protection. A battery pack is worse: it heats its wires and can melt the breadboard.
- If a transistor gets hot to the touch, power off at once. The usual cause is legs in the wrong rows (check the pinout), a missing base resistor or a gate connected to nothing. Any of these can leave the transistor carrying current with volts across it.
- The board's 5V pin is fine for an LED. The motor always gets its own supply, never the 5V pin and never an I/O pin. Don't hold its shaft still while it's powered, because a stalled motor can draw ten times its running current.
:::

## A BJT switch, proved saturated

This is the switch from the [BJT lesson](lesson:transistors-bjt). An LED and a 330 Ω resistor run from 5 V down to the collector, the emitter goes to ground, and the base is driven through a resistor $R_B$.

Let's remember how it's supposed to work before we touch it. The base resistor sets the base current. One end of it is at the 5 V of the pin and the other is at the base, which sits one diode drop above ground, so

$$I_B = \frac{5 - 0.7}{R_B}$$

The transistor then lets through a collector current of up to $\beta I_B$, where $\beta$ is its current gain, somewhere between 100 and 300 for these parts. "Up to" is the important phrase. If $\beta I_B$ is less than the load could take, the transistor is rationing the current. It's in its active region, with a volt or two left across it. If $\beta I_B$ is more than the load could ever take, the transistor has nothing left to ration. It's saturated, $V_{CE}$ collapses to about 0.1 V, and the current is whatever the LED and the 330 Ω allow. That second condition is the one a switch should be in, so start by working out what the load allows.

```problem
id: lab-led-current
level: 1
quick: true
cases:
  - {colour: red, vf: 1.9}
  - {colour: green, vf: 2.2}
params:
  r: {choice: [220, 330, 470]}
derived:
  ic: (5 - vf - 0.1) / r * 1000
  ib: ic / 10
prompts:
  - |
    A {{colour}} LED ($V_F = {{vf}}\,\text{V}$) and a ${{r}}\,\Omega$ resistor run from 5 V to the collector of a saturated NPN switch ($V_{CE} = 0.1\,\text{V}$). Predict the LED current in mA.
  - |
    Predict the collector current of a saturated NPN transistor ($V_{CE(sat)} = 0.1\,\text{V}$) whose load is a ${{r}}\,\Omega$ resistor in series with a {{colour}} LED ($V_F = {{vf}}\,\text{V}$), all from 5 V.
answer: ic
unit: mA
hint: Once it's saturated, the transistor is just a 0.1 V drop, and it's the load that sets the current.
solution: |
  Go around the collector loop. The 5 V is shared between the LED, the resistor and the transistor, $5 = V_F + I R + V_{CE}$, and solving that for the current gives

  $$I_C = \frac{(5 - {{vf}} - 0.1)\,\text{V}}{ {{r}}\,\Omega } = {{ic:3}}\,\text{mA}$$

  A forced β of 10 then calls for about ${{ib:2}}\,\text{mA}$ of base current.
```

So with our 330 Ω and a green LED, the load wants about 8 mA. We'll come at saturation from the wrong side first, with far too little base current, so you can see what a switch that isn't fully on looks like on the meter.

::::step[Saturate the BJT switch]{auto="npn-saturated"}
Drive the base hard enough that $V_{CE}$ falls below 0.2 V.

:::sim[Simulate it]
Close the base switch S1 and drag RB up to 470 kΩ. The LED is dim. The readouts show $I_C = 925\,\mu\text{A}$, which is 100 times $I_B$, and $V_{CE} = 2.6\,\text{V}$. That's the active region: the transistor is passing $\beta I_B$ and no more, and it's holding 2.6 V across itself to do it.

Now lower RB to 4.7 kΩ, the value a forced β of 10 asks for. $I_C$ rises to 8.3 mA and stops there, because that's all the load will take, and $V_{CE}$ falls to 0.065 V. The step is checked off when $V_{CE}$ drops below 0.2 V.

::widget{name="circuit-lab" circuit="npn-switch"}
:::

:::bench[Build it]
Power off. Place the 2N3904 with each leg in its own breadboard row and the flat face toward you. On most 2N3904s the legs then read emitter, base, collector from left to right, but confirm that on your part's datasheet. Now wire the load: **5V → 330 Ω → LED anode (long leg)**, **LED cathode (short leg, flat edge of the rim) → collector**, and **emitter → GND**. For the drive, connect a **470 kΩ** resistor from the base to a free row, and run a jumper from that row to 5V. The jumper is standing in for a pin that has gone high.

Power on. The LED should be dim or barely visible. With the meter on DC volts, take three readings:

::measure{id="vce-weak" label="VCE with 470 kΩ base resistor" unit="V"}

::measure{id="vrc-weak" label="Voltage across the 330 Ω resistor (470 kΩ base)" unit="V"}

::measure{id="vrb-weak" label="Voltage across the 470 kΩ base resistor" unit="V"}

You should see about 4.3 V across the base resistor. That's the 5 V less one $V_{BE}$, and it puts $I_B$ at about $9\,\mu\text{A}$. (The meter's 10 MΩ input barely disturbs a reading across 470 kΩ.) The other two readings I can't predict for you, because they depend on your transistor's β. With a green LED and β = 100 you'd get roughly 0.3 V across the 330 Ω and 2.6 V for $V_{CE}$. At β = 300 it's more like 0.9 V and 2.0 V.

Power off, replace the 470 kΩ with **4.7 kΩ**, and power on. The LED is now fully bright. Measure again:

::measure{id="vce-sat" label="VCE with 4.7 kΩ base resistor (saturated)" unit="V"}

::measure{id="vbe-sat" label="VBE when saturated" unit="V"}

This time $V_{CE}$ should be below about 0.2 V. The simulator's ideal model gives 0.065 V, and real parts read somewhat higher. $V_{BE}$ should be around 0.7 to 0.8 V. If your 470 kΩ reading of $V_{CE}$ was already under 1 V, measure that resistor with the ohmmeter, because even at β = 300 so little base current should leave about 2 V. A problem in this lab's practice turns your readings into a value of β.
:::
::::

Those three readings with the weak drive are enough to measure the transistor's β. The meter only reads volts, but each of the two resistors has a known value, so the voltage across it tells you the current through it. The base resistor carries $I_B$, the collector resistor carries $I_C$, and β is the ratio of the two.

```problem
id: lab-beta-from-readings
level: 2
params:
  vrb: {range: [4.15, 4.4], step: 0.01}
  rb: {choice: [330, 470, 680]}
  b0: {range: [100, 300], step: 10}
derived:
  ib: vrb / (rb * 1000) * 1e6
  vrc: round(b0 * ib * 1e-6 * 330, 2)
  ic: vrc / 330 * 1000
  beta: ic * 1000 / ib
prompt: |
  In the weakly driven BJT switch you read ${{vrb}}\,\text{V}$ across the ${{rb}}\,\text{k}\Omega$ base resistor and ${{vrc}}\,\text{V}$ across the $330\,\Omega$ collector resistor. The transistor is still in its active region. What is its β?
answer: beta
tolerance: 0.02
hints:
  - Ohm's law on each resistor gives you the current through it.
  - The base resistor carries $I_B$ and the collector resistor carries $I_C$.
solution: |
  Ohm's law on the base resistor gives the base current: $I_B = {{vrb}}\,\text{V} / {{rb}}\,\text{k}\Omega = {{ib:4}}\,\mu\text{A}$.

  The same on the collector resistor gives the collector current: $I_C = {{vrc}}\,\text{V} / 330\,\Omega = {{ic:4}}\,\text{mA}$.

  The transistor is in its active region, so the ratio of the two is β:

  $$\beta = \frac{I_C}{I_B} = \frac{ {{ic:4}}\,\text{mA} }{ {{ib:4}}\,\mu\text{A} } \approx {{beta:3}}$$

  Now do the same with your own readings. Anything from 100 to 300 is normal for a 2N3904, and that spread is exactly why the switch is designed for a forced β of 10.
```

:::think
On the bench, $V_{CE}$ with the 4.7 kΩ resistor was well under 0.2 V. Someone suggests saving base current by using 47 kΩ instead, on the grounds that "β is at least 100". You measured β and got 200. Is the change safe?

---

Not for a flight board. With 47 kΩ the base current is $4.3\,\text{V}/47\,\text{k}\Omega$, so $I_B \approx 90\,\mu\text{A}$, and at β = 200 the transistor could carry 18 mA. That's comfortably more than the 8 mA load, so *this* part saturates.

But try it in the simulator, whose transistor has β = 100. It sits at $V_{CE} = 0.17\,\text{V}$, only just saturated. A part with a β of 80 won't make it, and neither will one with a β of 100 on a cold day, since β falls as a transistor cools. It falls out of saturation and dims the load, and with a heavier load it would run hot as well. A forced β of 10 costs under a milliamp, and it means you never have to care what β is.
:::

## A MOSFET switch

Now the same job with a MOSFET, and this time the load is a red LED and a 220 Ω resistor. What changes is the control side: the gate draws no steady current at all, so there's no base resistor to size and no β to worry about. There's one new part, a 100 kΩ pull-down from the gate to ground, which holds the gate off whenever nothing is driving it, as in the [MOSFET lesson](lesson:transistors-mosfet). You'll see what it's for in a few minutes.

How do we prove this switch is fully on? The same way, with the meter across it, but the number we expect is different. A saturated BJT drops roughly a fixed 0.1 V. A MOSFET that's fully on behaves as a small resistor, its [[on-resistance]] $R_{DS(on)}$, so the drop is the current times that resistance, $V_{DS} = I\,R_{DS(on)}$. Work out how big that is before you measure it.

```problem
id: lab-vds-prediction
level: 1
params:
  i: {range: [5, 20], step: 1}
  ron: {choice: [25, 35, 50, 280]}
derived:
  vds: i * ron / 1000
  vds_uv: i * ron
prompt: |
  A fully on MOSFET with $R_{DS(on)} = {{ron}}\,\text{m}\Omega$ at the applied gate voltage switches an LED drawing ${{i}}\,\text{mA}$. Predict $V_{DS}$ in millivolts.
answer: vds
unit: mV
hint: When it's fully on, the MOSFET is just a resistor.
solution: |
  The MOSFET is a resistor of $R_{DS(on)}$ carrying the LED's current, so Ohm's law gives the drop across it:

  $$V_{DS} = I R_{DS(on)} = {{i}}\,\text{mA} \times {{ron}}\,\text{m}\Omega = {{vds_uv}}\,\mu\text{V} = {{vds:3}}\,\text{mV}$$

  For a real power MOSFET, with a few tens of milliohms, the drop is below what many meters can resolve on their 2 V range, so a reading of 0.000 to 0.002 V is the right answer. (280 mΩ is the simulator's model at $V_{GS} = 3.3\,\text{V}$.)
```

::::step[Switch the LED with a MOSFET]{auto="nmos-on"}
Turn the MOSFET fully on from a logic-level gate voltage and confirm that $V_{DS}$ is very small.

:::sim[Simulate it]
Close S1, which stands for the pin going high. $V_{DS}$ drops to about 4 mV with 14 mA in the LED, and the step is checked off.

Then find out how much gate voltage this MOSFET really needs. Drag the pin voltage down slowly and watch for where the LED goes out. It's still fully on at 1.7 V, it carries 2 mA at 1.55 V, and it's dark at 1.5 V, which is this model's threshold.

::widget{name="circuit-lab" circuit="nmos-led-switch"}
:::

:::bench[Build it]
Power off and remove the BJT and its base resistor. Place the MOSFET with each leg in its own row. For an IRLZ44N, looking at the printed side with the legs down, the legs are gate, drain and source from left to right. The metal tab is the drain as well, so keep it clear of other wires. For any other part, check its datasheet. Wire **5V → 220 Ω → LED anode (long leg)**, **LED cathode → drain**, **source → GND**, **100 kΩ from gate to source**, and **220 Ω from the gate to a free row**. A jumper from that row to 5V stands for "pin high", and taking it out stands for "pin released".

Power on with the jumper in place. The LED is fully bright, at about $(5 - 1.9)\,\text{V}/220\,\Omega \approx 14\,\text{mA}$ for a red LED. Measure across the MOSFET:

::measure{id="vds-on" label="VDS with the gate at 5 V" unit="V"}

Expect a few millivolts or less. An IRLZ44N's $R_{DS(on)}$ is about 25 mΩ at 5 V, so 14 mA drops well under 1 mV, and many meters will show 0.000 to 0.003 V. Now pull the jumper's end out of 5V. The LED goes off at once, because the pull-down discharges the gate.

Next, find the threshold. Power off and take out the 5V jumper. Wire the 10 kΩ potentiometer's outer legs to 5V and GND and its wiper to the free end of the 220 Ω gate resistor, so that turning the knob sweeps the gate from 0 to 5 V. Power on, turn it slowly up from 0 V until the LED just starts to glow, and measure from gate to source:

::measure{id="vgs-glow" label="VGS where the LED starts to glow" unit="V"}

You should land somewhere in the datasheet's $V_{GS(th)}$ range, which is 1 to 2 V for an IRLZ44N. The simulator's model snaps on. A real part doesn't, and you'll see the LED fade in gradually over a few tenths of a volt.
:::
::::

:::think
Suppose you take out the 100 kΩ pull-down, touch the gate jumper to 5 V, and then pull the jumper away so that the gate is connected to nothing. What should the LED do, and why? (Try it. At 5 V it's harmless, as long as you first take out the potentiometer's wiper wire too, with the power off. With the wiper still in place the gate isn't floating, and if the knob is at its GND end, the jumper shorts 5 V to ground through it.)

---

It usually stays on. The gate is a capacitor of a few nanofarads with almost no leakage, so it keeps the charge you gave it, and the MOSFET stays on with nothing driving it. Touch the gate with a finger and it may turn off, or flicker, as leakage through your body and pickup from the building's AC wiring push the charge around. (Touch the GND rail first, though. A static charge from your body, dumped into the gate, can puncture its thin oxide.)

On a flight board, a gate left floating like this is a valve that opens while the microcontroller is resetting. That's what the pull-down is for.
:::

## Inductive loads and the flyback diode

Swap the LED for a motor and the switch has a new kind of load, because a motor's winding is an inductor. An inductor's current can't stop in an instant: the voltage across it is $v = L\,di/dt$, so the faster you try to cut the current off, the bigger the voltage it produces to keep the current going. When the MOSFET turns off, the winding pushes its current through whatever path is left, and if the only path is a high resistance $R_\text{path}$, the voltage it reaches is about

$$V_\text{kick} \approx I\,R_\text{path}$$

That's the [inductive kick](lesson:inductors-rlc), and it lands on the drain of your MOSFET. The cure is to give the current an easy path, a diode across the coil that conducts only when the coil is trying to drive its end above the supply. That diode is the [[flyback-diode|flyback diode]].

:::warning[Diode the right way around]
A reversed diode is a short circuit across the motor supply the moment the MOSFET turns on, and the diode, the MOSFET or the supply will heat up quickly. Check the stripe before you power up. And don't run the motor without the diode just to see the spike. A small MOSFET may survive it a few times and then fail without warning.
:::

::::step[Clamp the inductive kick]{auto="flyback-clamped"}
See the spike, then catch it with a diode.

:::sim[Simulate it]
The simulator is the safe place to see the kick with no diode. With S2 open, open S1. The switch node leaps to 1.2 kV (watch the **Peak voltage** readout), as the coil's 120 mA is forced through the 10 kΩ leakage path across the open switch.

Now do it with the diode. Close S1 again, close S2 to put D1 across the coil, and open S1. This time the node stops at 12.8 V, one diode drop above the supply, and the current dies away through the diode over a couple of milliseconds. The step is checked off when you switch off with the diode in place.

::widget{name="circuit-lab" circuit="rl-kick"}
:::

:::bench[Build it]
Power off. Take out the potentiometer's wiper wire if it's still there, and put the jumper back in the gate resistor's row with its other end free for now. Replace the LED and its 220 Ω with the motor: **motor supply + (4 × AA or the power module) → one motor terminal**, and **other motor terminal → drain**. Join the motor supply's **−** to the breadboard GND. Its **+** goes only to the motor and the diode, never to the board's 5V. Then put the **1N4007 across the motor**, with its **stripe (cathode) to the motor terminal on the + supply** and its other end (anode) to the motor terminal on the drain. The gate resistor stays where it was, and so does the 100 kΩ pull-down (put it back if you took it out).

Before you power up, measure the motor supply on its own, so you have something to compare with. Four fresh alkaline AA cells give a little over 6 V, and a USB module gives 5 V. Then power on and connect the gate jumper to 5V, and the motor runs. While it's running, measure the voltage across the motor and across the MOSFET:

::measure{id="vmotor-on" label="Voltage across the running motor" unit="V"}

::measure{id="vds-motor" label="VDS with the motor running" unit="V"}

The motor should be getting nearly all of the supply. Typically it's within a few tenths of a volt of the unloaded reading, the difference being mostly AA cells sagging under the motor's current. $V_{DS}$ should still be tens of millivolts at most, which is a few hundred milliamps through 25 mΩ.

You won't see the kick itself. It's over in well under a millisecond, far too quick for a multimeter to register. An oscilloscope on the drain would show it when you pull the jumper, clamped at about 0.7 to 1 V above the motor supply.

:::
::::

## Speed control with PWM

So far the motor has been either on or off. To run it at part speed we switch it on and off hundreds of times a second and let the motor do the averaging. Its inductance smooths the current and its inertia smooths the speed, so what it responds to is the fraction of each period the switch spends on. That fraction is the [[duty-cycle|duty cycle]] $D$, and the technique is [[pulse-width-modulation|PWM]].

How much current does a given duty cycle give? Model the winding as a resistance $R$ in series with an inductance, which is what the simulator's motor is, and what a real motor is while it's held still. (One that's turning generates a voltage of its own and draws less.) The [MOSFET lesson](lesson:transistors-mosfet) worked this out, and the argument is short enough to go through again. The winding sees the full supply $V$ for a fraction $D$ of each period and nearly nothing for the rest, so its average voltage is $DV$. Once the current has settled, it ends each period where it began, and that means the inductance can't be holding any of that average voltage: a net voltage across an inductor would make its current climb from one period to the next. So the resistance takes all of it, and

$$\bar I \approx \frac{DV}{R}$$

Use that to pick a duty cycle before you try one.

```problem
id: lab-duty-for-current
level: 2
params:
  v: {choice: [12, 24]}
  r: {range: [8, 20], step: 1}
  i: {range: [0.3, 0.9], step: 0.05}
derived:
  d: i * r / v
require: d < 0.95
prompt: |
  A motor modeled as ${{r}}\,\Omega$ in series with its inductance is driven by PWM from ${{v}}\,\text{V}$ through a low-side MOSFET with a flyback diode. Ignoring the diode drop and $R_{DS(on)}$, what duty cycle (as a fraction) gives an average current of ${{i}}\,\text{A}$?
answer: d
tolerance: 0.02
hint: The average current is the average voltage, $DV$, divided by the resistance.
solution: |
  The average current is the average voltage over the resistance, $\bar I = DV/R$. Solve that for the duty cycle:

  $$D = \frac{\bar I R}{V} = \frac{ {{i}} \times {{r}} }{ {{v}} } = {{d:3}}$$

  The real current comes out slightly lower, because a diode drop is lost while the switch is off, so in practice you'd trim the duty up a little.
```

::::step[Control the average current with PWM]{auto="pwm-average"}
Set the duty cycle for an average motor current of 0.9 A.

:::sim[Simulate it]
The motor here is 10 Ω and 10 mH on 12 V, so the prediction for 0.9 A is $D = 0.9 \times 10/12 = 0.75$. Set the duty cycle to 0.75. The average reads about 0.87 A, which is inside the target band, and slightly low, because the current loses a diode drop in D1 while the switch is off, and a little more in the MOSFET while it's on.

Look at the scope. The current ramps up while the gate is high and ramps down, through D1, while it's low. Now raise the PWM frequency to 5 kHz. The ripple shrinks from about 0.23 A to 0.05 A, and the average doesn't move. Faster switching gives each ramp less time to run, and it doesn't change the fraction of the time the supply is connected.

::widget{name="circuit-lab" circuit="mosfet-pwm"}
:::

:::bench[Build it]
Power off. Take the end of the gate jumper that's in 5V and move it to **pin 9** of the Arduino (any PWM-capable pin will do, and on an Uno they're the ones marked with ~). The pin drives only the gate. The motor stays on its own supply, with the diode and the shared ground as before. Upload a sketch like this one, which I'm giving as an illustration and haven't tested on this exact setup:

```cpp
void setup() { pinMode(9, OUTPUT); }
void loop() {
  analogWrite(9, 64);  delay(3000);   // duty 64/255 = 25%
  analogWrite(9, 128); delay(3000);   // 50%
  analogWrite(9, 192); delay(3000);   // 75%
}
```

The motor should step through three speeds, although at 25% it may not start at all, because it has to make a certain minimum torque just to overcome its own friction. On an Uno, pin 9 switches at about 490 Hz, so you may hear the winding whine. Now change the code to hold `analogWrite(9, 128)` and measure the motor's voltage on the DC range:

::measure{id="vmotor-pwm50" label="Average voltage across the motor at 50% duty" unit="V"}

Expect roughly half the supply, and often a little more, because the voltage a spinning motor generates holds the reading up during the off-time. Some meters also don't read PWM waveforms well, so compare what you get with the full-on reading from the last step.
:::
::::

One habit ties the whole lab together. In every step the test of the switch was the voltage across it, and a healthy switch showed almost none. The last problem in this lab's practice turns that around: it gives you a switch with far too much voltage across it, and it's your job to say what's wrong.

```problem
id: lab-diagnose
type: self
level: 2
prompts:
  - |
    On the bench, an NPN switch driving a 330 Ω and LED load from 5 V reads $V_{CE} = 0.9\,\text{V}$. Diagnose the problem and give two possible fixes.
  - |
    A MOSFET switching a 2 A load reads $V_{DS} = 1.5\,\text{V}$ with its gate at 3.3 V, and it is getting hot. Diagnose the problem and give two possible fixes.
rubric:
  - The transistor is not fully on; the BJT is in its active region (not enough base current), or the MOSFET is only partly on (gate voltage too low for its threshold and $R_{DS(on)}$ rating)
  - It therefore dissipates $V I$, far more than a saturated or fully on switch
  - "Fixes: for the BJT, a smaller base resistor (forced β ≈ 10) or a check of the wiring and pinout; for the MOSFET, a logic-level part rated at the available gate voltage, or a gate driver giving a higher $V_{GS}$"
solution: |
  Whichever switch it is, it's only partly on.

  For the BJT, a saturated one should show 0.05 to 0.2 V, so at 0.9 V it's in its active region, with too little base current. Reduce $R_B$ until $I_B \approx I_C/10$. Check the pinout too, because a transistor with its emitter and collector swapped still works, but with a much lower β.

  For the MOSFET, fully on, with tens of milliohms, it should drop tens of millivolts at 2 A. A reading of 1.5 V means the gate voltage is barely above threshold, and the part is dissipating about 3 W. Use a logic-level MOSFET with $R_{DS(on)}$ specified at 2.5 to 3.3 V, or drive the gate harder, with a gate driver or a level shifter.

  Either way, the voltage across the switch is the symptom, since a good switch has almost none.
```

:::recap
- You show that a switch is fully on by its voltage drop: $V_{CE(sat)}$ under about 0.2 V for a BJT, and $I \cdot R_{DS(on)}$, a few millivolts, for a MOSFET.
- A BJT switch is driven with a forced β of about 10. A β of 200 measured on one bench part is not a design value.
- A MOSFET gate needs a pull-down. Without one the gate keeps its charge and the load stays on.
- Every inductive load gets a flyback diode, connected the right way around, with its cathode to the supply side.
- PWM sets the average, $\bar I \approx DV/R$ for an inductive load, and slightly less in practice.
:::
