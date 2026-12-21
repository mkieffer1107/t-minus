---
id: actuators-power
title: Actuators and Power
summary: Motors, servos, valves and igniters, and the batteries and regulators that must feed them without
  disturbing the flight computer.
minutes: 45
prereqs:
  - transistors-mosfet
  - microcontrollers
exercises:
  - transistors-mosfet
objectives:
  - Model a DC motor as a circuit ($V = IR + k\omega$, torque $= kI$) and explain why it needs a driver and an H-bridge
  - Command a hobby servo with pulses and explain the feedback loop inside it
  - Drive solenoid valves and igniter channels safely, with flyback paths, continuity checks and arming interlocks
  - Size a battery from current, capacity, C-rating and internal resistance, and explain brown-outs
  - Compare linear and switching regulators and build a power budget
terms:
  - electromechanical-actuator
  - back-emf
  - brushless-motor
  - servo-motor
  - solenoid-valve
  - lithium-polymer-battery
  - c-rating
  - internal-resistance
  - brown-out-reset
  - voltage-regulator
  - buck-converter
  - power-budget
notes: "Servo: 1-2 ms pulse at 50 Hz; it is itself a closed-loop position controller. Linear regulator waste =
  (V_in − V_out) I. Brownout when a servo stalls: separate rails, bulk capacitance. TVC actuators:
  electromechanical vs electrohydraulic at full scale. Presets: mosfet-pwm (shipped), h-bridge-switches and
  servo-brownout (batch e6). Igniters at circuit level only."
---

There's one fault that turns up in hobby avionics more often than any other. The flight computer boots, reads its IMU and commands the servo, and then it reboots. Every time the servo moves, the board resets. You go through the code line by line and there's nothing wrong with it.

What's wrong is the power supply. A motor that's just starting to turn draws many times its running current, the battery and its wires drop voltage in proportion to that current, and for a few milliseconds the microcontroller sees a supply too low to run on. So the parts that act on the world (motors, servos, valves and igniters) can't be understood apart from the batteries and regulators that feed them, and that have to feed them without starving everything else. We'll take the motor first, because once you can see it as a circuit, the reset stops being a mystery.

## The DC motor is a circuit

A brushed DC motor is a coil of wire turning in a magnetic field. Electrically, two facts describe it, and the nice thing is that they share one constant. Both facts come from looking at a single wire of the coil.

Take a straight length $L$ of that wire, carrying a current $I$ across a field $B$. It feels a sideways force $BIL$. If the wire sits at a radius $r$ from the shaft, that force has a torque $BILr$ about the shaft, and a coil of $N$ such lengths gives $N$ times as much, which is $NBLr$ times $I$. So the torque is proportional to the current.

Now let the shaft turn at angular speed $\omega$. The same wire is moving through the field at speed $v = \omega r$, and a conductor moving through a field has a voltage $BLv$ induced along it. Each length contributes $BL\omega r$, and the coil $NBLr$ times $\omega$. So the motor makes a voltage proportional to its speed.

Look at the factor in front in each case. It's $NBLr$ both times, nothing but the geometry of the coil and the strength of the magnets, and we call it $k$. The first fact is then

$$\tau = kI$$

and the second is that a turning motor is also a generator. It produces a voltage $k\omega$, called the [[back-emf]], and that voltage opposes the supply that's driving it.

What does the motor look like from its two terminals, then? The winding is a long piece of copper, so it has a resistance $R$, and in series with that resistance sits the back-EMF. The supply voltage $V$ has to cover both. That's [[kirchhoffs-voltage-law|Kirchhoff's voltage law]] around the loop, and it gives

$$V = IR + k\omega$$

Is it a coincidence that the same $k$ turned up in both facts? It isn't, and energy conservation shows why. The electrical power that flows into the back-EMF is the voltage times the current, $k\omega \cdot I$. It doesn't heat anything (the heating is the $I^2R$ in the resistance), so it has to come out as mechanical power, which is $\tau\omega$. Put $\tau = kI$ in and the two are the same thing, $kI\omega$. If the two constants were different, the motor would be making or losing energy from nowhere. In SI units, $k$ in V·s/rad is the same number as $k$ in N·m/A.

I've left out the winding's inductance. It matters when we switch the motor on and off quickly, which we'll come to when we get to drivers, but at a steady speed the current isn't changing and the inductance drops out.

:::think
At the instant a motor is connected, before it has started to turn, $\omega = 0$. What current does it draw? Why does that matter more than the current printed as "running current"?

---

With $\omega = 0$ there's no back-EMF, so $V = IR$ and the current is $I = V/R$, held back by nothing but the winding resistance. This is the *stall current*. It flows at every start, and it flows whenever the shaft is jammed.

It's a lot bigger than you'd guess from the label. A small motor with $R = 2\,\Omega$ on 6 V draws 3 A at stall, perhaps ten times what it draws when it's turning freely. The battery, the wires, the driver and the fuse all have to survive that current, and the voltage it drops on the way is what resets the flight computer.
:::

```problem
id: stall-current
level: 1
quick: true
params:
  V: {choice: [3, 4.8, 6, 7.4, 12]}
  R: {range: [0.5, 4], step: 0.1}
derived:
  I: V / R
prompts:
  - |
    A brushed motor has a winding resistance of ${{R}}\,\Omega$. What current does it draw from a ${{V}}\,\text{V}$ supply at the moment it starts?
  - |
    A motor with $R = {{R}}\,\Omega$ jams while running on ${{V}}\,\text{V}$. What current flows through it while it's stalled?
answer: I
unit: A
hint: A motor that isn't turning has no back-EMF.
solution: |
  The motor obeys $V = IR + k\omega$. With $\omega = 0$ the back-EMF $k\omega$ is zero, so the winding resistance is the only thing limiting the current:

  $$I_{\text{stall}} = \frac{V}{R} = \frac{ {{V}} }{ {{R}} } = {{I:3}}\,\text{A}$$

  Every start passes through this current for a moment, so it's this figure, and not the running current, that the supply and the driver have to be sized for.
```

## Speed against load

The stall is one end of the motor's range. What happens in between, when the motor is turning and working against a load?

Say the load asks for a torque $\tau$. That fixes the current, because $\tau = kI$ means $I = \tau/k$. Put that current into $V = IR + k\omega$:

$$V = \frac{\tau}{k}R + k\omega$$

Now solve for the speed. Move the resistance term to the left and divide by $k$:

$$\omega = \frac{V}{k} - \frac{R}{k^2}\,\tau$$

This is a straight line, sloping down. With no load at all, $\tau = 0$, the motor runs at the *no-load speed* $\omega_0 = V/k$, which is the speed where the back-EMF has risen to equal the supply and no current flows. As the load torque goes up, the speed comes down in proportion, and it reaches zero when $V/k = R\tau/k^2$, that is at the stall torque $\tau_s = kV/R$. That's just $k$ times the stall current $V/R$, as it should be. Both ends of the line are proportional to $V$, so doubling the voltage doubles the no-load speed and the stall torque together.

Where on this line does the motor deliver the most mechanical power? The power is $\tau\omega$, and it's zero at both ends, since at one end nothing resists the shaft and at the other nothing moves. So the peak is somewhere in the middle. To find it, write the line in terms of its two ends. The slope $R/k^2$ is the same as $\omega_0/\tau_s$, because $(V/k)\big/(kV/R) = R/k^2$, so $\omega = \omega_0(1 - \tau/\tau_s)$ and

$$P = \tau\omega = \tau\,\omega_0\left(1 - \frac{\tau}{\tau_s}\right)$$

That's a parabola in $\tau$, zero at $\tau = 0$ and at $\tau = \tau_s$, and a parabola is symmetric about the point halfway between its zeros. So the power peaks at half the stall torque. The speed there is half of $\omega_0$, and the power is $\tfrac12\tau_s \times \tfrac12\omega_0 = \omega_0\tau_s/4$.

:::example[Reading a motor's line]
A small motor has $R = 2\,\Omega$ and $k = 0.01\,\text{V·s/rad}$ and runs on 6 V. Find its no-load speed, its stall torque and its maximum mechanical power. How efficient is it at that maximum?

---

Start with the two ends of the line. The no-load speed is $\omega_0 = V/k = 6/0.01 = 600\,\text{rad/s}$, which is about 5,700 rpm.

At stall the current is $I_s = V/R = 6/2 = 3\,\text{A}$, so the stall torque is $\tau_s = kI_s = 0.01 \times 3 = 0.03\,\text{N·m}$.

The power peaks at half the stall torque, where the speed is half of $\omega_0$:

$$P_{\max} = \frac{\tau_s}{2}\cdot\frac{\omega_0}{2} = 0.015 \times 300 = 4.5\,\text{W}$$

Now for the efficiency. Half the stall torque means half the stall current, 1.5 A, so the supply is delivering $6 \times 1.5 = 9\,\text{W}$. Of that, 4.5 W comes out as motion, and the other 4.5 W heats the winding (check: $I^2R = 1.5^2 \times 2 = 4.5\,\text{W}$). The efficiency is 50%.

So the point of maximum power is a wasteful place to sit. Motors are normally run nearer their no-load end, where less of the supply voltage is dropped in the winding and the efficiency is higher, unless every watt of output counts.
:::

```problem
id: speed-torque-line
type: expression
level: 2
vars: {V: [3, 12], R: [0.5, 5], k: [0.005, 0.05], tau: [0, 0.01]}
prompt: |
  A DC motor has winding resistance `R` and motor constant `k`, and runs from a supply `V`. Write its steady speed $\omega$ when it delivers a load torque `tau`.
answer: (V - tau * R / k) / k
answerTex: \omega = \frac{V}{k} - \frac{R}{k^2}\,\tau
solution: |
  The torque fixes the current, because $\tau = kI$ gives $I = \tau/k$. Put that into $V = IR + k\omega$ and solve for $\omega$:

  $$\omega = \frac{V - (\tau/k)R}{k} = \frac{V}{k} - \frac{R}{k^2}\,\tau$$

  It's a straight line, from the no-load speed $V/k$ at $\tau = 0$ down to zero at the stall torque $kV/R$.
```

## Drivers, H-bridges and other motors

A microcontroller pin can source a few tens of milliamps at 3.3 or 5 V, and a motor wants amps. So the pin can't run the motor itself. What it can do is drive the gate of a [[mosfet]], and the MOSFET switches the motor's current, exactly as in [the MOSFET lesson](lesson:transistors-mosfet).

That gets us on and off. To get the speeds in between, we switch the MOSFET on and off rapidly, which is [[pulse-width-modulation]]. This works because of the inductance I set aside earlier. The coil won't let its current jump about, so the current stays nearly steady through the switching and the motor responds to the average voltage. If the switch is on for a fraction $D$ of the time (the [[duty-cycle]]), that average is $D\,V$.

The same inductance makes one bit of trouble. When the MOSFET turns off, the coil's current is still flowing and has to go somewhere, and the [[flyback-diode]] across the motor gives it a path.

::widget{name="circuit-lab" circuit="mosfet-pwm"}

Here the motor is stood in for by a 10 mH coil with 10 Ω of resistance on a 12 V rail. Think of it as a motor held still, so there's no back-EMF to worry about. Before you touch anything, predict the duty cycle that gives an average current of 0.9 A, and then set it. With ideal switches you'd need an average of $0.9 \times 10 = 9\,\text{V}$ across the coil, so $D = 9/12 = 0.75$. The simulator's MOSFET has some resistance and its diode has a drop, and those push the answer up to about 0.78.

A single low-side switch can only push current through the motor one way. To reverse a motor we need to be able to swap which terminal is at the supply and which is at ground, and the circuit that does it is the [[h-bridge]]. It has two legs, one for each motor terminal, and each leg can connect its terminal either to the supply or to ground. In the circuit below, each leg is drawn as a changeover switch.

::widget{name="circuit-lab" circuit="h-bridge-switches"}

With S1 high and S2 low, 3 A flows one way through the motor, which is 12 V across 4 Ω. Swap the two and the same 3 A flows the other way.

In silicon each leg is two transistors, one to the supply and one to ground, and that brings a new way to fail. If both transistors of a leg are on together, even for an instant, they short the supply straight to ground. The fault is called *shoot-through*, and driver chips prevent it by putting a short dead time between turning one transistor off and turning the other on.

Two other kinds of motor matter here. The first is the [[brushless-motor]], which turns the brushed motor inside out. The coils sit on the stationary part, and the permanent magnets ride on the rotor, so no current has to reach a moving part. The drawing shows a small one cut across.

::figure[A brushless motor cut across. Six coils on the steel stator form three phases, and the controller energizes them in turn (phase A in color) so that their field keeps pulling the rotor's permanent magnets around. Not to scale.]{src="figures/actuators-power-brushless.svg" alt="Cross-section of a brushless motor: a fixed steel stator with six inward teeth carrying coils of phases A, B and C, around a rotor with four permanent magnets (N, S, N, S) on the shaft; the two phase A coils are highlighted as energized."}

In a brushed motor the brushes switch the current from coil to coil as the shaft turns. Here that job is done electronically, by a three-phase bridge that energizes each set of coils, in sequence, at the moment its pull on the magnets turns the rotor forward. There are no brushes to wear out or spark, so a brushless motor lasts longer and can spin much faster, and it gets a good deal more power out of each kilogram. What it costs is the controller, an electronic speed controller or ESC, which has to know where the rotor is so that it can switch at the right moments. Drones fly on brushless motors, and so do the electric pumps of some small rocket engines.

The second is the *stepper motor*, which moves in fixed steps, typically 1.8°, as its coils are energized in turn. It holds a position without any feedback, which is convenient, but there's a catch: if it's overloaded it loses steps, and nothing tells you that it has.

## Servos: a control loop in a box

A [[servo-motor]] is a small motor, a gearbox, a potentiometer on the output shaft and a small controller, all in one case with three wires coming out: ground, power (often 4.8–6 V) and signal.

The signal is a pulse, repeated about every 20 ms (50 Hz), and it's the *width* of the pulse that commands the angle. A pulse of around 1.5 ms means center. Roughly 1 to 2 ms covers the normal range, which is about 90° on many servos and more on others, so check the datasheet of the servo you have in your hand.

How does a pulse width become an angle? The drawing shows a servo with its lid off.

::figure[A hobby servo with its lid off, not to scale. The motor's pinion drives a gear train down to the output shaft. The potentiometer under the output gear reports the shaft angle to the control board, which drives the motor in proportion to the error (the loop in color).]{src="figures/actuators-power-servo.svg" alt="Plan view inside a hobby servo: a motor and pinion, two compound gears and an output gear; a potentiometer under the output gear wired to a control board, which drives the motor; three wires leave the board."}

The motor is small, and it spins fast with little torque, which isn't what you want for holding a fin against the airflow. So a train of gears trades that speed for torque, by a large ratio, before it gets to the output shaft. Under the output gear is the potentiometer, a variable resistor that the output shaft turns, so its voltage reports the angle the shaft is at. Now the controller has two things to compare: the pulse width, which says where the shaft should be, and the potentiometer reading, which says where it is. It drives the motor through its own H-bridge in proportion to the difference.

So a servo is a closed-loop position controller, complete, in a box. Two things about how it moves follow from that.

The first is a *slew rate*. On a large move the error is big, the controller runs the motor flat out, and the angle ramps at whatever rate the motor and gears can manage. Small servos are commonly specified at around 0.1–0.2 s per 60°.

The second is a *dead band*. Errors smaller than a few microseconds of pulse width, which is a fraction of a degree up to about a degree, are ignored. Without that, the motor would hunt back and forth forever over errors too small to matter.

:::think
A servo is holding its position and we push on the horn. What does the servo do, and what happens to the current it draws?

---

The push makes a position error, so the servo drives its motor against us, and the further we push the harder it drives. Once the error is big enough, the driver is fully on. At that point the motor is stalled against your hand, and it draws its stall current $V/R$ for as long as you keep pushing.

So a servo that's fighting a load, or pressed up against its mechanical stop, is a steady stall-current load. It heats up, and it drags the supply down the whole time.
:::

```problem
id: servo-pulse-angle
level: 1
params:
  span: {choice: [90, 120, 180]}
  tp: {range: [1.0, 2.0], step: 0.05}
derived:
  ang: (tp - 1.5) * span
prompts:
  - |
    A servo turns through ${{span}}^\circ$ as its pulse width goes from 1.0 ms to 2.0 ms, linearly, with 1.5 ms at center. What angle from center does a ${{tp}}\,\text{ms}$ pulse command? (Positive toward the 2.0 ms end.)
  - |
    A servo is centered at 1.5 ms and moves ${{span}}^\circ$ per millisecond of pulse width. Where does it point, relative to center, for a ${{tp}}\,\text{ms}$ pulse?
answer: ang
unit: °
abs: 0.5
solution: |
  The servo moves ${{span}}^\circ$ for each millisecond of pulse width, and what counts is how far the pulse is from the 1.5 ms center:

  $$\theta = ({{tp}} - 1.5)\,\text{ms} \times {{span}}^\circ/\text{ms} = {{ang:3}}^\circ$$
```

At full scale, a gimbaled engine is pushed around by linear actuators. The classic choice was hydraulic, with a pump and servo-valves moving pistons, because hydraulics are compact for the force they give. The alternative is an [[electromechanical-actuator]], in which a brushless motor turns a ball screw. It needs no hydraulic fluid, and it has become common on newer and smaller vehicles. Either way, what's inside is the loop we just found in the hobby servo: a command, a position sensor, an error and a drive.

## Valves and igniters

A [[solenoid-valve]] is a coil that pulls a plunger off its seat when it's energized. Electrically that makes it an inductor with some resistance, the same thing as our stalled motor, so we drive it the same way, with a low-side MOSFET and a [[flyback-diode]].

There's one complication, and it comes from the diode doing its job too gently. When the MOSFET turns off, the coil's current keeps circulating through the diode, and with a plain diode it dies away slowly, with the time constant $\tau = L/R$ of the coil. (That $\tau$ is a time, not the torque of a few pages back.) As long as the current is still flowing, the plunger is still being held, so the valve closes late. The cure is to put a Zener diode in series with the flyback diode. That lets the coil voltage rise further at turn-off, and the coil's energy is dissipated faster.

An *igniter channel* is the same circuit with higher stakes. At circuit level it's a switch, a MOSFET, that passes a firing current of the order of an ampere through a small resistive igniter. I'd worry much less about whether it fires when asked than about whether it could ever fire when it wasn't asked. Three features take care of both:

1. A continuity check. A tiny current through a resistor shows whether the igniter is connected. It has to stay far below the igniter's specified *no-fire* current.
2. An arming interlock. A second switch in series, often a physical key or a relay, cuts the firing supply until the vehicle is deliberately armed, so that one failed transistor can't fire the channel.
3. A safe default. On reset or power-up, a pull-down resistor holds the gate low, so the channel stays off until the software says otherwise.

```problem
id: continuity-current
level: 1
params:
  Vs: {choice: [3.3, 5]}
  Rs: {choice: [1000, 2200, 4700, 10000]}
  Rig: {range: [0.8, 2.5], step: 0.1}
derived:
  I: Vs / (Rs + Rig) * 1000
prompt: |
  A continuity check feeds an igniter of resistance ${{Rig}}\,\Omega$ from ${{Vs}}\,\text{V}$ through a ${{Rs}}\,\Omega$ resistor. What current flows through the igniter during the check, in milliamps?
answer: I
unit: mA
hint: The two resistances are in series, and the igniter's is negligible next to the resistor's.
solution: |
  The resistor and the igniter are in series, so the same current flows through both, and it's the supply voltage divided by the sum of the two resistances:

  $$I = \frac{V_s}{R_s + R_{ig}} = \frac{ {{Vs}}\,\text{V} }{ ({{Rs}} + {{Rig}})\,\Omega } = {{I:3}}\times10^{-3}\,\text{A} = {{I:3}}\,\text{mA}$$

  Firing takes of the order of an ampere, which is hundreds to thousands of times more. So the check proves that the circuit is closed without coming anywhere near firing it. The real margin still has to be checked against the no-fire current in the igniter's datasheet.
```

## Batteries, sag and brown-outs

Most small vehicles fly on a [[lithium-polymer-battery]], a LiPo. Each of its cells sits at 4.2 V when full and 3.7 V nominal, and shouldn't be run below about 3.0–3.3 V. Two numbers on the label tell you how much charge the pack holds and how fast it can give it up.

The first is the *capacity*, in mAh. A 1,000 mAh pack delivers 1 A for an hour, ideally. To get the energy, multiply the capacity by the voltage: a 2S pack (two cells in series, 7.4 V nominal) of 1,000 mAh holds $7.4\,\text{V} \times 1\,\text{Ah} = 7.4\,\text{Wh}$.

The second is the [[c-rating]], which gives the largest current the pack may deliver, measured against its own capacity. A current of 1C is the one that would empty the pack in an hour, so for a 1,000 mAh pack 1C is 1 A, and a rating of 20C means it may deliver 20 A.

There's a third number that usually isn't on the label, and it's the one behind the fault we started with. Every battery has an [[internal-resistance]] $R_{\text{int}}$ in series with its ideal voltage $E$, so the voltage at its terminals sags when current is drawn:

$$V = E - IR_{\text{int}}$$

A healthy small LiPo cell has tens of milliohms. An old pack has more, and a cheap connector or thin wires add their own resistance on top.

:::warning[Lithium cells store a lot of energy]
A lithium cell that's shorted, punctured, overcharged or over-discharged can vent and burn. Charge only with a balance charger made for the chemistry, on a non-flammable surface, and never unattended. Retire any pack that has swollen. Fuse the battery lead, and never let bare leads touch.
:::

Now we can put the opening fault together. The servo and the electronics share a supply. Each time the servo's motor starts, it pulls a pulse of current close to its stall current, that current drops voltage across the internal resistance and the wiring, and the electronics, hanging on the same wires, see the dip.

::widget{name="circuit-lab" circuit="servo-brownout"}

With S1 open, the 6 V pack falls to about 4.3 V on every 2 ms burst, because about 1.4 A through 1.2 Ω drops $1.4 \times 1.2 \approx 1.7\,\text{V}$. Closing S1 adds a 2,200 µF bulk capacitor, which supplies most of the burst itself, and the lowest supply voltage comes up to about 4.9 V. Try 1,000 µF instead and the dip comes back, down to about 4.5 V.

Why does a dip reset the processor, when it could just carry on? Because the chip is built to. A microcontroller's [[brown-out-reset]] holds it in reset whenever its supply falls below a threshold, and that's the better of two bad options, since below that voltage the logic can't be trusted and the chip might do anything. But a reset in flight is still a failure, so the dip has to be kept away from the processor. The remedies, most effective first:

:::rule[Keep actuators off the logic supply]
- Feed servos and motors from their own supply or regulator, and the electronics from another, with the grounds joined at one point.
- Put bulk capacitance (hundreds to thousands of µF) where the servo power enters the board, and a 100 nF [[decoupling-capacitor]] beside every chip.
- Use short, thick power wires, and a pack whose C-rating covers every stall current at once.
:::

```problem
id: battery-sag
level: 2
params:
  n: {choice: [2, 3]}
  E: {range: [3.7, 4.1], step: 0.1}
  r: {range: [10, 60], step: 5}
  I: {range: [5, 30], step: 5}
derived:
  Rtm: n * r
  Rt: n * r / 1000
  drop: I * Rt
  V: n * E - drop
require: E - I * r / 1000 >= 3
prompt: |
  A ${{n}}$S LiPo pack has cells at an open-circuit voltage of ${{E}}\,\text{V}$, each with ${{r}}\,\text{m}\Omega$ of internal resistance. What is the pack's terminal voltage while it delivers ${{I}}\,\text{A}$?
answer: V
unit: V
hints:
  - Cells in series add their voltages and their resistances.
solution: |
  The pack is ${{n}}$ cells in series, so both the voltages and the resistances add: $E_{\text{pack}} = {{n}} \times {{E}}\,\text{V}$ and $R_{\text{int}} = {{n}} \times {{r}}\,\text{m}\Omega = {{Rtm}}\,\text{m}\Omega = {{Rt}}\,\Omega$.

  The terminal voltage is what's left after the current has dropped its share across that resistance:

  $$V = E_{\text{pack}} - I R_{\text{int}} = {{n}} \times {{E}} - {{I}} \times {{Rt}} = {{V:4}}\,\text{V}$$

  The pack has lost ${{drop:3}}\,\text{V}$ to its own resistance, and that's before any wiring is counted.
```

```problem
id: brownout-diagnosis
type: self
level: 2
prompt: |
  A flight computer and a gimbal servo run from the same pack of four AA cells. The computer resets every time the servo makes a large, fast move, but never while the servo sits still. Explain what is happening electrically, and give two changes that would fix it.
rubric:
  - A large fast move draws close to stall current, because the motor starts from rest with little back-EMF
  - That current through the pack's internal resistance and the wiring makes the shared supply dip
  - The dip falls below the microcontroller's brown-out threshold (or below what its regulator needs), so it resets
  - Fixes include a separate servo supply with a common ground, bulk capacitance at the servo, lower-resistance batteries and wiring
solution: |
  A large, fast move starts the servo's motor from rest at full drive. It isn't turning yet, so there's no back-EMF, and the motor draws close to its stall current, an ampere or more. AA cells and thin wires have an internal and wiring resistance of the order of an ohm in total, so for those few milliseconds the shared supply dips by around a volt. That's enough to cross the microcontroller's brown-out threshold, or to leave its regulator too little headroom, and the chip resets. While the servo sits still it draws very little, so nothing happens.

  There are three fixes to choose from. Power the servo from its own supply or regulator, with the grounds joined at one point. Put a large capacitor (hundreds of µF or more) at the servo's power input to supply the bursts. Or use a pack and wiring with lower resistance. Whichever you pick, you confirm it by watching the supply on an oscilloscope while the servo moves.
```

## Regulators and the power budget

A battery gives you whatever voltage its state of charge happens to give, and that drifts down as it empties. Chips want a fixed 3.3 or 5 V. The part that stands between the two is a [[voltage-regulator]], and there are two quite different ways to build one.

The simple way is the *linear regulator*. It's a transistor in series with the load, acting as a resistor that adjusts itself to drop whatever voltage is in excess. Since it's in series, the current that goes in is the current that comes out, and the regulator has to burn off the voltage difference at that current:

$$P_{\text{heat}} = (V_{\text{in}} - V_{\text{out}})\,I, \qquad \eta = \frac{V_{\text{out}}}{V_{\text{in}}}$$

The efficiency $\eta$ is the power out, $V_{\text{out}}I$, over the power in, $V_{\text{in}}I$, and the current cancels. A linear regulator is quiet, cheap and simple, and it's the right part when the current is small or the voltage drop is small. It does need a minimum headroom to work at all, called the *dropout voltage*, which ranges from a fraction of a volt to about 2 V depending on the part.

The other way is the [[buck-converter]]. It switches the input on and off rapidly into an inductor and a capacitor, which average it out. That's the same idea as PWM driving a motor, where the coil smoothed the current and the motor saw $D\,V$. The attraction is that an ideal switch and an ideal inductor dissipate nothing, and real bucks reach 85–95% efficiency.

Something odd follows from that. If nearly all the power gets through, then the power in is about the power out, and since the input voltage is higher, the input current has to be *smaller* than the output current. A buck conserves power, where a linear regulator conserves current. What you pay for it is switching noise, which needs filtering near sensitive sensors.

:::example[Linear or buck?]
A flight computer and radio need 5 V at 2 A from a 2S LiPo (7.4 V). Compare a linear regulator with a buck converter of 90% efficiency.

---

Take the linear regulator first. It drops $7.4 - 5 = 2.4\,\text{V}$ at 2 A, so it burns $(7.4 - 5) \times 2 = 4.8\,\text{W}$. Its efficiency is $5/7.4 = 68\%$, and 4.8 W in a small package needs a real heatsink.

Now the buck. The load takes $5 \times 2 = 10\,\text{W}$, and at 90% efficiency the converter has to draw $10/0.9 = 11.1\,\text{W}$ to deliver that, so it loses $1.1\,\text{W}$. Its input current is $11.1/7.4 = 1.5\,\text{A}$, less than the 2 A it puts out.

So the buck makes about a quarter as much waste heat. And because it draws 1.5 A from the battery where the linear regulator draws 2 A, the same battery lasts about a third longer.

That doesn't make the buck the answer to everything. For a 3.3 V sensor drawing 20 mA, a linear regulator wastes only $(7.4 - 3.3) \times 0.02 = 0.08\,\text{W}$ and makes no noise, so there it's the better choice.
:::

```problem
id: linear-regulator-heat
level: 1
quick: true
params:
  Vin: {choice: [7.4, 9, 12]}
  Vout: {choice: [3.3, 5]}
  I: {range: [0.1, 0.8], step: 0.05}
derived:
  P: (Vin - Vout) * I
  eff: 100 * Vout / Vin
prompts:
  - |
    A linear regulator makes ${{Vout}}\,\text{V}$ from ${{Vin}}\,\text{V}$ for a load drawing ${{I}}\,\text{A}$. How much power does it turn into heat?
  - |
    How many watts does a linear regulator dissipate when it drops ${{Vin}}\,\text{V}$ to ${{Vout}}\,\text{V}$ at ${{I}}\,\text{A}$?
answer: P
unit: W
solution: |
  A linear regulator sits in series with the load, so the same current flows in and out, and what it dissipates is the voltage it drops times that current:

  $$P = (V_{\text{in}} - V_{\text{out}})\,I = ({{Vin}} - {{Vout}}) \times {{I}} = {{P:3}}\,\text{W}$$

  Its efficiency is ${{Vout}}/{{Vin}} = {{eff:3}}\,\%$.
```

:::think
Why can a linear regulator never be more efficient than $V_{\text{out}}/V_{\text{in}}$, however well it's made, while a buck converter has no such limit?

---

A linear regulator is in series with the load, so its input current equals its output current. The power in is $V_{\text{in}}I$ and the power out is $V_{\text{out}}I$, and their ratio is fixed by the two voltages.

A buck converter doesn't act as a resistor. It trades voltage for current through the inductor, so its input current can be smaller than its output current, and the only things standing between it and 100% are its switching and resistive losses.
:::

The last job is to add everything up. A [[power-budget]] is a table that lists every consumer, with its voltage, its average current, its peak current and how long it runs. You need both currents because they answer different questions. Summing the energy tells you how big the battery has to be. Summing the peaks tells you whether the C-rating, the regulators and the wiring can stand the worst moment.

Then we add margin, because batteries lose capacity in the cold and with age, and a LiPo shouldn't be drained to empty. [Systems engineering](lesson:systems-engineering) treats budgets and margins in general, and [space power](lesson:space-power) does the same arithmetic for solar arrays.

```problem
id: power-budget-capacity
level: 3
params:
  Pfc: {range: [0.5, 1.5], step: 0.1}
  Prad: {range: [1, 3], step: 0.25}
  Psv: {range: [0.5, 2], step: 0.25}
  hrs: {range: [0.5, 2], step: 0.25}
derived:
  Pout: Pfc + Prad + Psv
  Pin: Pout / 0.85
  Wh: Pin * hrs
  Wdesign: 1.5 * Wh / 0.8
  mAh: Wdesign / 7.4 * 1000
  Ah: Wdesign / 7.4
prompt: |
  A small vehicle's electronics must run for ${{hrs}}\,\text{h}$ (mostly waiting on the pad). On average the flight computer uses ${{Pfc}}\,\text{W}$, the radio ${{Prad}}\,\text{W}$ and the servos ${{Psv}}\,\text{W}$, all fed by a buck converter of 85% efficiency from a 2S LiPo (7.4 V nominal). The design rules are to budget 1.5 times the energy and to use only 80% of the pack's rated capacity. What capacity, in mAh, should the pack have?
answer: mAh
unit: mAh
tolerance: 0.03
hints:
  - Add the loads, then divide by the converter's efficiency to get the power drawn from the battery.
  - Energy in Wh is power times hours. Capacity in Ah is energy divided by the pack voltage.
solution: |
  Start with what the loads use. Together they take $P_{\text{out}} = {{Pfc}} + {{Prad}} + {{Psv}} = {{Pout:3}}\,\text{W}$. The converter loses some on the way, so the battery has to supply more than that: $P_{\text{in}} = {{Pout:3}}/0.85 = {{Pin:4}}\,\text{W}$.

  Over ${{hrs}}\,\text{h}$ that's an energy of ${{Pin:4}} \times {{hrs}} = {{Wh:3}}\,\text{Wh}$. Now apply the two design rules. We budget 1.5 times the energy, and since only 80% of the rated capacity may be used, we divide by 0.8:

  $$E_{\text{rated}} = \frac{1.5 \times {{Wh:4}}}{0.8} \approx {{Wdesign:3}}\,\text{Wh}$$

  Capacity is energy divided by the pack voltage:

  $$Q = \frac{ {{Wdesign:4}}\,\text{Wh} }{7.4\,\text{V}} \approx {{Ah:3}}\,\text{Ah} = {{mAh:3}}\,\text{mAh}$$

  That's only the energy half of the budget. The other half still needs checking: the pack's C-rating has to cover the peak current with every servo stalled at once.
```

:::recap
- A DC motor obeys $V = IR + k\omega$ with torque $kI$. Its speed falls on a straight line with load, and at rest it draws the stall current $V/R$.
- Motors need drivers: a MOSFET and PWM for speed, an H-bridge for direction, and a flyback path for the coil's current.
- A hobby servo is a closed position loop commanded by a 1–2 ms pulse every 20 ms, with a slew-rate limit and a dead band.
- Valve and igniter channels are switched coils and resistors. They need flyback paths, a continuity check far below the no-fire current, an arming interlock and a safe default.
- Batteries sag by $IR_{\text{int}}$. Actuator current belongs off the logic supply, with bulk capacitance, and both energy and peak current are budgeted with margin. Linear regulators waste $(V_{\text{in}} - V_{\text{out}})I$, and bucks waste far less.
:::
