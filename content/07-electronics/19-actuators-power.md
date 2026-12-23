---
id: actuators-power
title: Actuators and Power
summary: Motors, servos, valves and igniters, and the batteries and regulators that must feed them without
  disturbing the flight computer.
minutes: 125
prereqs:
  - transistors-mosfet
  - microcontrollers
  - aero-forces
exercises:
  - transistors-mosfet
  - inductors-rlc
  - aero-forces
objectives:
  - Model a DC motor as a circuit ($V = IR + k\omega$, torque $= kI$) and find its speed, current and torque under a load
  - Command a hobby servo with pulses, and use the feedback loop inside it to say where it holds under load and when it gives way
  - Drive a solenoid valve through a fast flyback path, and review an igniter channel for its continuity current, arming and safe default
  - Work out how far a battery sags under a burst of current, and trace a brown-out to its cause
  - Compare linear and switching regulators, and build a power budget that says how long a pack will last
practice:
  - a-quarter-turn
  - battery-sag
  - fin-under-load
  - pack-or-lead
  - valve-closes-late
  - how-long-a-hold
  - igniter-review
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

Say the load asks for a torque $\tau$, and the motor has settled to a steady speed. We have the two facts, $V = IR + k\omega$ and $\tau = kI$, and that's all we need.

:::think
How fast does it turn? Get the speed from the supply voltage, the load torque and the motor's own two constants. The current shouldn't be in it, because nobody has told us the current.

```formula
lhs: \omega
answer: V / k - R * tau / k^2
vars: [V, R, k, tau]
symbols: {tau: \tau}
catch:
  - answer: V / k
    say: That's the speed with no load at all. The load needs a current, and the current drops some voltage in the winding.
  - answer: V / k - R * tau / k
    say: Check the units of the second term, or solve for the speed once more. Everything gets divided by k.
  - answer: V / k + R * tau / k^2
    say: That motor speeds up when you load it.
```

---

The load fixes the current, because $\tau = kI$ means $I = \tau/k$. Put that current into $V = IR + k\omega$:

$$V = \frac{\tau}{k}R + k\omega$$

Now solve for the speed. Move the resistance term to the left and divide by $k$:

$$\omega = \frac{V}{k} - \frac{R}{k^2}\,\tau$$
:::

This is a straight line, sloping down. With no load at all, $\tau = 0$, the motor runs at the *no-load speed* $\omega_0 = V/k$, which is the speed where the back-EMF has risen to equal the supply and no current flows. As the load torque goes up, the speed comes down in proportion, and it reaches zero when $V/k = R\tau/k^2$, that is at the stall torque $\tau_s = kV/R$. That's just $k$ times the stall current $V/R$, as it should be. Both ends of the line are proportional to $V$, so doubling the voltage doubles the no-load speed and the stall torque together.

Where on this line does the motor deliver the most mechanical power? The power is $\tau\omega$, and it's zero at both ends, since at one end nothing resists the shaft and at the other nothing moves. So the peak is somewhere in the middle.

:::think
Find that greatest power. Write it with what you'd know about a motor lying on the bench, which is the supply voltage, the winding resistance and, if you need it, $k$.

```formula
lhs: P_{\max}
answer: V^2 / (4 * R)
vars: [V, R, k]
catch:
  - answer: V^2 / R
    say: That's what the supply delivers at stall, and all of it becomes heat.
  - answer: V^2 / (2 * R)
    say: That's the electrical power going in at that point. How much of it goes to heating the winding?
  - answer: V^2 / 4
    say: Those aren't watts yet. Which resistance is missing?
```

---

Write the line in terms of its two ends. The slope $R/k^2$ is the same as $\omega_0/\tau_s$, because $(V/k)\big/(kV/R) = R/k^2$, so $\omega = \omega_0(1 - \tau/\tau_s)$ and

$$P = \tau\omega = \tau\,\omega_0\left(1 - \frac{\tau}{\tau_s}\right)$$

That's a parabola in $\tau$, zero at $\tau = 0$ and at $\tau = \tau_s$, and a parabola is symmetric about the point halfway between its zeros. So the power peaks at half the stall torque. The speed there is half of $\omega_0$, and the power is $\tfrac12\tau_s \times \tfrac12\omega_0 = \omega_0\tau_s/4$. Now put in what the two ends are:

$$P_{\max} = \frac14 \cdot \frac{V}{k} \cdot \frac{kV}{R} = \frac{V^2}{4R}$$

The motor constant has dropped out. How the coil is wound decides whether we get the power as a fast shaft with little torque or a slow one with a lot, and the winding resistance decides how much power there is.
:::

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
lhs: \omega
answer: (V - tau * R / k) / k
symbols: {tau: \tau}
catch:
  - {answer: V / k, say: "That's the no-load speed. What does the load do to the current, and the current to the voltage that's left?"}
answerTex: \omega = \frac{V}{k} - \frac{R}{k^2}\,\tau
solution: |
  The torque fixes the current, because $\tau = kI$ gives $I = \tau/k$. Put that into $V = IR + k\omega$ and solve for $\omega$:

  $$\omega = \frac{V - (\tau/k)R}{k} = \frac{V}{k} - \frac{R}{k^2}\,\tau$$

  It's a straight line, from the no-load speed $V/k$ at $\tau = 0$ down to zero at the stall torque $kV/R$.
```

```problem
id: a-quarter-turn
level: 2
params:
  V: {choice: [9.9, 11.1, 12]}
  R: {range: [1, 2], step: 0.1}
  km: {range: [12, 18], step: 1}
  n: {range: [100, 200], step: 10}
  M: {range: [3, 6], step: 0.5}
derived:
  k: km / 1000
  tm: M / (0.7 * n)
  I: tm / k
  drop: I * R
  w: (V - I * R) / k
  wo: w / n
  t: pi / 2 / wo
  tn: pi / 2 * n * k / V
require: [I * R < 0.55 * V, I * R > 0.15 * V]
prompt: |
  This one is half done, and you finish it.

  A brushed motor opens a ball valve in a propellant line. The valve needs $ {{M}}\,\text{N·m}$ to turn, and it has to turn through a quarter of a circle. The motor drives it through a gearbox that slows the shaft by a factor of ${{n}}$ and passes on 70% of the power. The winding resistance is ${{R}}\,\Omega$, the motor constant is ${{k}}\,\text{V·s/rad}$ and the supply is ${{V}}\,\text{V}$. The people writing the start sequence want to know how long the valve takes to open.

  **First,** the gearbox would multiply the motor's torque by ${{n}}$ if it were perfect. This one gives 70% of that, so the motor has to supply

  $$\tau = \frac{ {{M}} }{0.7 \times {{n}} } \approx {{tm:.4f}}\,\text{N·m}$$

  **Second,** torque takes current:

  $$I = \frac{\tau}{k} \approx {{I:3}}\,\text{A}$$

  **Third,** find how fast the motor turns while it's carrying that current, and from that the time for the quarter turn, in seconds. Leave out the moment it takes to get up to speed.
answer: t
unit: s
tolerance: 0.03
hints:
  - Some of the supply voltage is dropped in the winding. The back-EMF is the rest.
  - The valve turns ${{n}}$ times slower than the motor, and a quarter turn is $\pi/2$ radians.
solution: |
  The winding takes $IR \approx {{drop:3}}\,\text{V}$ of the supply, and what's left is the back-EMF, which sets the speed:

  $$\omega = \frac{V - IR}{k} = \frac{ {{V}} - {{drop:3}} }{ {{k}} } \approx {{w:3}}\,\text{rad/s}$$

  The valve turns ${{n}}$ times slower, at ${{wo:3}}\,\text{rad/s}$, so a quarter turn takes

  $$t = \frac{\pi/2}{ {{wo:3}} } \approx {{t:3}}\,\text{s}$$

  If you'd used the no-load speed $V/k$ you'd have promised ${{tn:3}}\,\text{s}$, and the engine would have been waiting for its propellant.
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

```problem
id: fin-under-load
level: 3
params:
  tp: {range: [1.65, 1.9], step: 0.05}
  km: {range: [1, 1.2], step: 0.05}
  R: {range: [3.5, 5], step: 0.5}
  G: {range: [1, 2], step: 0.25}
  V: {choice: [4.8, 5, 6]}
  M: {range: [0.08, 0.18], step: 0.01}
  v: {range: [50, 90], step: 5}
derived:
  k: km / 1000
  I: M / (250 * k)
  Vm: I * R
  err: Vm / G
  cmd: (tp - 1.5) * 90
  pos: cmd - err
  Mmax: 250 * k * V / R
  vmax: v * sqrt(Mmax / M)
require: [err > 1.2, pos > 5, Vm < 0.6 * V]
prompt: |
  A servo holds a rocket's fin at an angle while the air tries to push it back to center. Look inside the servo. Its motor has winding resistance $R$ and motor constant $k$, and it turns the output shaft through gears that slow it by a factor $n$. The control board compares the shaft's angle with the angle commanded, and puts a voltage $Ge$ on the motor, where $e$ is the error in degrees and $G$ is in volts per degree. It can't give more than the supply voltage.

  Leave out friction in the gears and the dead band.
steps:
  - ask: |
      The air's torque on the output shaft is $M$, and the fin is holding still. How big is the error $e$?
    lhs: e
    answer: M * R / (n * k * G)
    vars: [M, R, n, k, G]
    catch:
      - {answer: M * R / (k * G), say: "The motor doesn't feel all of the load. What do the gears do for it?"}
      - {answer: M * n * R / (k * G), say: "With those gears the motor would be worse off than without them."}
      - {answer: M / (n * k * G), say: "That's a current over a gain. What voltage pushes that current through a motor that isn't turning?"}
      - {answer: M * R / (n * k), say: "That's the voltage on the motor. What error makes the board put it there?"}
    hints:
      - The motor isn't turning, so there's no back-EMF.
      - Go from the load to the motor's torque, then to its current, its voltage and the error.
    solution: |
      Work inward from the load. The gears cut the torque the motor has to supply to $M/n$. That takes a current $I = M/(nk)$. The motor isn't turning, so there's no back-EMF, and the board has to supply just $IR$. It only does that if there's an error to act on, $Ge = IR$, so

      $$e = \frac{MR}{n\,k\,G}$$

      The servo can't hold a load without being a little out of place. If the error were zero, the motor would get no voltage and give no torque.
  - ask: |
      The gears slow the motor by $n = 250$, and it has $k = {{k}}\,\text{N·m/A}$, $R = {{R}}\,\Omega$ and $G = {{G}}\,\text{V}$ per degree. The servo turns $90^\circ$ for each millisecond of pulse width and is centered at 1.5 ms. The flight computer sends ${{tp}}\,\text{ms}$ pulses while the air pushes back with $ {{M}}\,\text{N·m}$. Where does the shaft really sit, in degrees from center?
    answer: pos
    unit: °
    tolerance: 0.03
    hints:
      - Find the angle that's commanded, then how far short of it the shaft stays.
    solution: |
      The pulse asks for $({{tp}} - 1.5) \times 90 = {{cmd:3}}^\circ$. To hold the load, the motor needs $I = {{M}}/(250 \times {{k}}) \approx {{I:3}}\,\text{A}$, which takes ${{Vm:3}}\,\text{V}$, and the board only gives that when the error is ${{Vm:3}}/{{G}} \approx {{err:3}}^\circ$. The air pushes toward center, so the shaft stays that far short:

      $$ {{cmd:3}} - {{err:3}} \approx {{pos:3}}^\circ$$
  - ask: |
      That load was measured at ${{v}}\,\text{m/s}$. The servo's supply is ${{V}}\,\text{V}$. How fast can the rocket fly before the air drives this fin back, whatever the flight computer asks for? Take the load for a given fin angle to grow with the square of the speed.
    answer: vmax
    unit: m/s
    tolerance: 0.03
    hints:
      - What's the most torque the servo can give while it isn't turning?
    solution: |
      The board runs out when it's giving the motor the whole supply. That's the motor at stall, with a current $V/R$, and after the gears the torque is

      $$M_{\max} = \frac{n k V}{R} = \frac{250 \times {{k}} \times {{V}} }{ {{R}} } \approx {{Mmax:3}}\,\text{N·m}$$

      The load goes up as $v^2$, like every [aerodynamic force](lesson:aero-forces), so it gets there at

      $$v = {{v}} \times \sqrt{\frac{ {{Mmax:3}} }{ {{M}} }} \approx {{vmax:3}}\,\text{m/s}$$

      I'd want the rocket to stay well below that, because at this speed the servo is stalled, drawing its full stall current from the supply and heating up.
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

```problem
id: valve-closes-late
level: 3
cases:
  - {Vs: 12.6, R: 20, Vz: 33, bad: 43}
  - {Vs: 16.8, R: 24, Vz: 24, bad: 33}
  - {Vs: 22.2, R: 30, Vz: 24, bad: 33}
  - {Vs: 28, R: 40, Vz: 18, bad: 24}
params:
  L: {range: [80, 200], step: 10}
  q: {range: [0.15, 0.3], step: 0.05}
derived:
  I0: Vs / R
  Ih: round(q * Vs / R, 2)
  tau: L / R
  t1: tau * ln(I0 / Ih)
  x: Vz / R
  top: I0 + x
  bot: Ih + x
  t2: tau * ln((I0 + x) / (Ih + x))
  room: 48 - Vs
  drain: Vs + Vz
  badd: Vs + bad
  saved: t1 - t2
prompt: |
  A solenoid valve has been open long enough for its current to settle. Then the MOSFET that drives it turns off, and the current goes on circulating through the coil and the flyback path. The spring only closes the valve once the current has dropped to the value $I_h$ that can just hold the plunger. We'd like to know how late that is.
steps:
  - ask: |
      The coil has inductance $L$ and winding resistance $R$, and it carries $I_0$ at the moment of switch-off. The flyback path is a plain diode. Take its voltage drop as zero, and find the time until the current reaches $I_h$.
    lhs: t
    answer: L / R * ln(I0 / Ih)
    vars: {L: [0.05, 0.2], R: [10, 50], I0: [0.4, 0.9], Ih: [0.05, 0.3]}
    symbols: {I0: I_0, Ih: I_h}
    catch:
      - {answer: L / R, say: "That's the time constant, the time to fall to 37%. You want the time to reach one particular current."}
      - {answer: L / R * ln(Ih / I0), say: "This one comes out negative."}
      - {answer: R / L * ln(I0 / Ih), say: "Check the units. Which way up is an RL time constant?"}
    hints:
      - The current dies away as $I_0\,e^{-t/\tau}$. What's $\tau$ for a coil and its own resistance?
    solution: |
      With nothing in the path but the coil and its own resistance, the current [dies away exponentially](lesson:inductors-rlc) with the time constant $L/R$. Set $I_0\,e^{-Rt/L} = I_h$, take the logarithm of both sides and solve for the time:

      $$t = \frac{L}{R}\,\ln\frac{I_0}{I_h}$$
  - ask: |
      The coil has $L = {{L}}\,\text{mH}$ and $R = {{R}}\,\Omega$, the supply is ${{Vs}}\,\text{V}$, and the valve lets go at ${{Ih}}\,\text{A}$. How long after switch-off does it let go, in milliseconds?
    answer: t1
    unit: ms
    hints:
      - The valve had been open for a while, so what was limiting its current?
    solution: |
      After a long time on, only the winding limits the current, so $I_0 = {{Vs}}/{{R}} = {{I0}}\,\text{A}$. The time constant is ${{L}}\,\text{mH}/{{R}}\,\Omega = {{tau:3}}\,\text{ms}$, and

      $$t = {{tau:4}} \times \ln\frac{ {{I0}} }{ {{Ih}} } \approx {{t1:3}}\,\text{ms}$$
  - ask: |
      That's too late, so you put a Zener in series with the diode. While the current is dying it holds a steady voltage across the coil, against the current, and it puts the MOSFET's drain at the supply voltage plus the Zener's. The MOSFET is rated for $60\,\text{V}$, and the house rule is to stay below 80% of a rating. The drawer has Zeners of 12, 18, 24, 33 and 43 V. Pick the one that closes the valve soonest. How long after switch-off does the valve let go now, in milliseconds? (The winding still has its resistance.)
    answer: t2
    unit: ms
    tolerance: 0.03
    hints:
      - The current falls faster the more voltage opposes it. How much does the MOSFET allow?
      - Going around the loop, $L\,di/dt = -(iR + V_Z)$. What value is the current heading for now?
    solution: |
      More voltage against the current stops it sooner, so we want the largest Zener the MOSFET can stand. The rule allows $0.8 \times 60 = 48\,\text{V}$ on the drain, and ${{Vs}}\,\text{V}$ of that is the supply, which leaves ${{room:3}}\,\text{V}$. The ${{Vz}}\,\text{V}$ part fits. The next one up, ${{bad}}\,\text{V}$, would put the drain at ${{badd:3}}\,\text{V}$.

      Going around the loop, $L\,di/dt = -(iR + V_Z)$. That's the same decay as before with a new resting point: the current heads for $-V_Z/R = -{{x:3}}\,\text{A}$, and the diode cuts it off when it reaches zero. So measure the current from that resting point. It starts ${{I0}} + {{x:3}}$ above it and lets go ${{Ih}} + {{x:3}}$ above it:

      $$t = \frac{L}{R}\ln\frac{I_0 + V_Z/R}{I_h + V_Z/R} = {{tau:4}} \times \ln\frac{ {{top:4}} }{ {{bot:4}} } \approx {{t2:3}}\,\text{ms}$$

      The valve now closes ${{saved:3}}\,\text{ms}$ sooner. The energy stored in the coil goes into the Zener as well as the winding every time, so its power rating is worth a check too if the valve is pulsed quickly.
```

```problem
id: igniter-review
type: self
level: 3
prompt: |
  A colleague sends you the schematic of an igniter channel to check before the board is ordered.

  - One low-side MOSFET switches the igniter. Its gate goes straight to a microcontroller pin, and to nothing else.
  - The firing supply is the 2S LiPo that also feeds the flight computer, 7.4 V nominal, wired permanently to the igniter. Pack and wiring together come to about $0.3\,\Omega$, and the flight computer's regulator needs at least 6.2 V.
  - The continuity check puts 5 V through a $22\,\Omega$ resistor and the igniter.
  - The igniter is $1.5\,\Omega$. Its data sheet says it fires reliably at 1 A and won't fire at 0.25 A or less.

  The note says: "Tested ten times on the bench, fired every time." Write your review. Say what you'd change and why, and put numbers on the two points that can be calculated.
rubric:
  - "The continuity current is 5/(22 + 1.5) ≈ 0.21 A, just under the no-fire current; it should be a milliamp or so, with a resistor of a few kilohms"
  - "Firing draws 7.4/(1.5 + 0.3) ≈ 4 A and pulls the shared pack down by about 1.2 V to about 6.2 V, right at the regulator's limit, so the computer can reset at the moment of firing; use a separate firing supply or limit the current"
  - There's no pull-down on the gate, so the channel isn't held off during reset, power-up or brown-out
  - There's no arming switch to remove the firing supply, so one shorted transistor or stuck pin fires it
  - (Bonus) Ten good firings test whether it fires when asked, and say nothing about whether it can fire when it wasn't
solution: |
  Your ten tests show that it fires when it's told to. I'm more worried about when it isn't told to, and there are three things there I'd change before anybody connects a live igniter.

  The gate has nothing holding it down. While the processor is in reset or starting up, its pins aren't driven, the gate floats, and the MOSFET may turn on. It needs a pull-down resistor to ground.

  The firing supply is always connected. One MOSFET that fails shorted, or one line of bad code, fires the channel with somebody standing next to it. Put an arming switch in series, one that a person closes last.

  The continuity check runs

  $$\frac{5}{22 + 1.5} \approx 0.21\,\text{A}$$

  through the igniter, and the data sheet only promises that it won't fire up to 0.25 A. A slightly high 5 V rail or a low resistor and the test could fire it. With $4.7\,\text{k}\Omega$ in place of the $22\,\Omega$ it would be about 1 mA, and that's still easy to detect.

  Then there's the shared battery. Firing draws about $7.4/(1.5 + 0.3) \approx 4.1\,\text{A}$, four times what the igniter needs. Across $0.3\,\Omega$ that takes 1.2 V off the pack, which leaves about 6.2 V, just what the regulator needs with nothing to spare, and less than that once the pack has run down a little. So the flight computer may reset at the moment it fires. I'd give the igniters a battery of their own, or at least put a resistor in series to bring the current down to about 2 A.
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

"Hundreds to thousands of µF" is a wide range, so let's find out how much capacitance a given burst needs. Picture the supply as in the circuit above, an ideal battery $E$ behind a resistance $R_{\text{int}}$, with a capacitor $C$ across the load. Before the burst everything is at $E$. Then the servo starts to draw a steady current $I$. The resistance can't deliver it at once, because at the first instant there's no voltage across it. So the capacitor supplies the current, and its voltage falls until the battery has taken over.

:::think
How far has the supply fallen after a time $t$? What the capacitor loses is $I$ less whatever is by then arriving through $R_{\text{int}}$.

```formula
lhs: E - V
answer: I * R * (1 - exp(-t / (R * C)))
vars: [I, R, C, t]
symbols:
  R: R_{\text{int}}
catch:
  - answer: I * R
    say: That's where it ends up if the burst goes on long enough. How does it get there?
  - answer: I * R * exp(-t / (R * C))
    say: At the first instant that's the full sag. What does the capacitor hold the voltage at just then?
  - answer: I * t / C
    say: That's a good estimate for a short burst, but it has the capacitor doing all the work. Some current comes through the resistance as soon as the voltage has dropped.
```

---

Call the sag $u = E - V$. The current through the resistance is $u/R_{\text{int}}$, so the capacitor has to supply $I - u/R_{\text{int}}$, and that's the rate at which it loses charge:

$$C\,\frac{du}{dt} = I - \frac{u}{R_{\text{int}}} \qquad\Longrightarrow\qquad \frac{du}{dt} = \frac{I R_{\text{int}} - u}{R_{\text{int}}C}$$

This is [the charging capacitor](lesson:capacitors-rc) again. The sag starts at zero and heads for $IR_{\text{int}}$, the sag we'd have with no capacitor, with the time constant $R_{\text{int}}C$:

$$E - V = I R_{\text{int}}\left(1 - e^{-t/(R_{\text{int}}C)}\right)$$

Try it on the circuit. With 1.2 Ω and 2,200 µF the time constant is 2.6 ms, and the burst lasts 2 ms, so the sag gets to $1 - e^{-2/2.64} \approx 53\%$ of its full 1.7 V, about 0.9 V. The simulator shows a little more than that, because its servo draws more current when the voltage stays up.
:::

So the capacitor has to be big enough that $R_{\text{int}}C$ is longer than the burst. If the servo stalls for half a second, no capacitor you'd want to carry will save the supply, and only separate power will.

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
id: pack-or-lead
level: 3
cases:
  - {rp: 0.095, rl: 0.015, part: pack, other: lead}
  - {rp: 0.11, rl: 0.017, part: pack, other: lead}
  - {rp: 0.13, rl: 0.016, part: pack, other: lead}
  - {rp: 0.046, rl: 0.04, part: lead, other: pack}
  - {rp: 0.048, rl: 0.044, part: lead, other: pack}
  - {rp: 0.047, rl: 0.046, part: lead, other: pack}
params:
  E: {range: [7.9, 8.3], step: 0.05}
  I: {range: [10, 18], step: 1}
derived:
  Vp: round(E - I * rp, 2)
  Vb: round(E - I * rp - I * rl, 2)
  dp: E - Vp
  dl: Vp - Vb
  Rp: dp / I
  Rl: dl / I
  vnp: Vb + dp - 0.04 * I
  vnl: Vb + dl - 0.012 * I
  best: max(vnp, vnl)
  worse: min(vnp, vnl)
  newp: if(vnp > vnl, 0.04, Rp)
  newl: if(vnp > vnl, Rl, 0.012)
require: best - worse > 0.2
prompt: |
  A rocket's gimbal servos run from a 2S LiPo pack, through a lead with a connector in the middle. The gimbal computer is fed from the far end of the same lead, and it has begun to reset during hard maneuvers. You put one probe on the pack's terminals and another on the board's input, and command a hard move.

  | | At the pack | At the board |
  |:--|:--:|:--:|
  | Servos at rest | ${{E:.2f}}\,\text{V}$ | ${{E:.2f}}\,\text{V}$ |
  | Hard move, drawing ${{I}}\,\text{A}$ | ${{Vp:.2f}}\,\text{V}$ | ${{Vb:.2f}}\,\text{V}$ |

  A healthy cell of this kind has an internal resistance of about $20\,\text{m}\Omega$, and a good lead with its connector comes to about $12\,\text{m}\Omega$. There's time to replace the pack or the lead before the flight, and not both. Replace the right one. What will the board's input drop to in the same move?
answer: best
unit: V
abs: 0.04
hints:
  - The same current goes through the pack and through the lead. What resistance does each one have?
  - The one that drops the most isn't always the one that has gone bad. Compare each with what it ought to be.
solution: |
  The two probes split the sag into the part lost inside the pack and the part lost in the lead, and the same ${{I}}\,\text{A}$ goes through both:

  $$R_{\text{pack}} = \frac{ {{E:.2f}} - {{Vp:.2f}} }{ {{I}} } \approx {{Rp:3}}\,\Omega, \qquad R_{\text{lead}} = \frac{ {{Vp:.2f}} - {{Vb:.2f}} }{ {{I}} } \approx {{Rl:3}}\,\Omega$$

  Now compare each with a healthy one. Two good cells in series would be $2 \times 0.020 = 0.040\,\Omega$, and a good lead is $0.012\,\Omega$. So the {{part}} has gone bad. The {{other}} is close to what it should be, and replacing it would hardly change anything.

  With a healthy {{part}} the board sees

  $${{E:.2f}} - {{I}} \times ({{newp:.4f}} + {{newl:.4f}}) \approx {{best:.2f}}\,\text{V}$$

  where it had ${{Vb:.2f}}\,\text{V}$. A new {{other}} would have got it only to ${{worse:.2f}}\,\text{V}$.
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

Something odd follows from that.

:::think
A buck of efficiency $\eta$ turns $V_{\text{in}}$ into $V_{\text{out}}$ and gives its load a current $I_{\text{out}}$. What current does it draw from the battery?

```formula
lhs: I_{\text{in}}
answer: Vout * Iout / (eta * Vin)
vars: [Vin, Vout, Iout, eta]
symbols:
  Vin: V_{\text{in}}
  Vout: V_{\text{out}}
  Iout: I_{\text{out}}
  eta: \eta
catch:
  - answer: Iout
    say: That's the linear regulator, which sits in series with its load. What does a buck pass on nearly all of?
  - answer: eta * Vout * Iout / Vin
    say: The battery has to pay for the losses. Does that raise the current it gives, or lower it?
  - answer: Vout * Iout / Vin
    say: That's for a perfect one. Put the efficiency in.
```

---

The load takes a power $V_{\text{out}}I_{\text{out}}$. Only a fraction $\eta$ of what the battery supplies gets that far, so $\eta\,V_{\text{in}}I_{\text{in}} = V_{\text{out}}I_{\text{out}}$, and

$$I_{\text{in}} = \frac{V_{\text{out}}\,I_{\text{out}}}{\eta\,V_{\text{in}}}$$
:::

The input voltage is higher than the output, so unless the efficiency is terrible the input current is *smaller* than the output current. A buck conserves power, where a linear regulator conserves current. What you pay for it is switching noise, which needs filtering near sensitive sensors.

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

```problem
id: how-long-a-hold
level: 3
params:
  Q: {choice: [1500, 1800, 2200, 3000]}
  Ia: {range: [120, 240], step: 20}
  Ir: {range: [150, 350], step: 50}
  Ih: {range: [700, 1000], step: 100}
  X: {range: [45, 90], step: 15}
derived:
  use: 0.8 * Q
  br: 5 * Ir / (0.9 * 7.4)
  bh: 5 * Ih / (0.9 * 7.4)
  pad: Ia + br
  fly: Ia + bh
  res: fly * X / 60
  left: use - res
  hrs: left / pad
  mins: 60 * hrs
  naive: 60 * use / pad
require: [mins > 45, mins < 300]
prompt: |
  A rocket is on the pad with its electronics running, and the launch director asks how long the countdown can be held before somebody has to go out and change the battery.

  The battery is a 2S LiPo, 7.4 V nominal, ${{Q}}\,\text{mAh}$, rated 25C. The club's rule is to use no more than 80% of the capacity. Two things run from it:

  - The flight computer and its sensors draw ${{Ia}}\,\text{mA}$ from a 3.3 V linear regulator, which is connected straight to the battery.
  - The radio runs at 5 V from a buck converter with an efficiency of 90%. It draws ${{Ir}}\,\text{mA}$ on the pad. From liftoff on it's at high power and draws ${{Ih}}\,\text{mA}$.

  After liftoff everything has to keep running for ${{X}}$ minutes, so that the rocket can be found. How long a hold can you allow, in minutes?
answer: mins
unit: min
tolerance: 0.03
hints:
  - What current does each of the two regulators take from the battery, for the current it gives?
  - The minutes after liftoff have to be set aside before any of the hold is given away.
solution: |
  The battery's capacity is a charge, so turn everything into current drawn from the battery. The two regulators do that differently. A linear regulator is in series with its load, so the flight computer's ${{Ia}}\,\text{mA}$ comes out of the battery as it stands. The buck passes on power, so for the radio

  $$I_{\text{pad}} = \frac{5 \times {{Ir}} }{0.9 \times 7.4} \approx {{br:4}}\,\text{mA}, \qquad I_{\text{flight}} = \frac{5 \times {{Ih}} }{0.9 \times 7.4} \approx {{bh:4}}\,\text{mA}$$

  Altogether the battery gives ${{pad:4}}\,\text{mA}$ on the pad and ${{fly:4}}\,\text{mA}$ after liftoff.

  We may use $0.8 \times {{Q}} = {{use}}\,\text{mAh}$. The ${{X}}$ minutes after liftoff come first, and they need ${{fly:4}} \times {{X}}/60 \approx {{res:4}}\,\text{mAh}$. That leaves about ${{left:4}}\,\text{mAh}$ for the pad:

  $$\frac{ {{left:4}}\,\text{mAh} }{ {{pad:4}}\,\text{mA} } \approx {{hrs:.2f}}\,\text{h} \approx {{mins:3}}\,\text{min}$$

  Forget the search afterward and you'd have said ${{naive:3}}$ minutes, and the radio would have gone quiet while somebody was still looking for the rocket. The 25C rating isn't the limit here, since these currents are below 1C. It would matter if there were servos on this battery.
```

:::recap
- A DC motor obeys $V = IR + k\omega$ with torque $kI$. Its speed falls on a straight line with load, and at rest it draws the stall current $V/R$.
- Motors need drivers: a MOSFET and PWM for speed, an H-bridge for direction, and a flyback path for the coil's current.
- A hobby servo is a closed position loop commanded by a 1–2 ms pulse every 20 ms, with a slew-rate limit and a dead band.
- Valve and igniter channels are switched coils and resistors. They need flyback paths, a continuity check far below the no-fire current, an arming interlock and a safe default.
- Batteries sag by $IR_{\text{int}}$. Actuator current belongs off the logic supply, with bulk capacitance, and both energy and peak current are budgeted with margin. Linear regulators waste $(V_{\text{in}} - V_{\text{out}})I$, and bucks waste far less.
:::
