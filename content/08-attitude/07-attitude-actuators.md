---
id: attitude-actuators
title: Spacecraft Attitude Hardware
summary: How reaction wheels, control-moment gyroscopes, thrusters and magnetorquers turn a spacecraft that has
  nothing to push on, and how its sensors find which way it points.
minutes: 36
prereqs:
  - eulers-equations
exercises:
  - rotational-dynamics
objectives:
  - Size a reaction wheel for a slew maneuver using momentum exchange
  - Explain wheel saturation and momentum dumping
  - Compare reaction wheels, CMGs, thrusters and magnetorquers
  - Describe how star trackers and sun sensors determine attitude
terms:
  - reaction-wheel
  - control-moment-gyroscope
  - magnetorquer
  - star-tracker
  - momentum-desaturation
  - gravity-gradient-torque
  - sun-sensor
  - minimum-impulse-bit
notes: "Conservation of angular momentum: wheel spins one way, spacecraft the other. Starlink uses reaction
  wheels + magnetorquers; ISS uses CMGs. Problems: slew time, wheel momentum capacity, thruster propellant for
  desaturation."
---

The Hubble Space Telescope turns about as fast as the minute hand of a clock. A swing of $90°$ takes it roughly a quarter of an hour, and once it gets there it holds its aim to a few thousandths of an arcsecond, for hours. It never fires a thruster to do any of this, since exhaust drifting onto the mirror would contaminate it. And out where it is, there's nothing to push against.

A rocket steers by tilting its exhaust. A spacecraft coasting between burns has no exhaust to tilt, no air to lean on and no ground, so whatever turns it has to be something it carries: spinning wheels, gyroscopes on gimbals, small thrusters, or electromagnets that push against the Earth's magnetic field. Each has its catch, and none is any use until the spacecraft knows which way it's pointing, which takes sensors of its own.

## Momentum exchange

Put a flywheel inside the spacecraft, on an electric motor, with everything at rest, and switch the motor on. The motor pushes on the wheel to spin it up, and by Newton's third law the wheel pushes back on the motor, whose housing is bolted to the spacecraft. So the wheel starts turning one way and the spacecraft the other.

Nothing outside took part in that. Torque is the rate of change of angular momentum, $\tau = dL/dt$ ([rotational dynamics](lesson:rotational-dynamics)), so with no outside torque the total angular momentum can't change: it was zero before the motor came on, and it's still zero. About the wheel's axis, starting from rest,

$$I_{sc}\,\omega_{sc} + h_w = 0, \qquad h_w = I_w\,\Omega_w$$

Here $I_{sc}$ is the moment of inertia of the whole spacecraft, wheel included, and $\omega_{sc}$ is the rate it turns at. $h_w$ is the wheel's angular momentum relative to the spacecraft: its rotor's moment of inertia $I_w$ times its speed $\Omega_w$ relative to the body.

So the spacecraft turns at $\omega_{sc} = -h_w/I_{sc}$. Spin the wheel up and the spacecraft turns; stop the wheel and the spacecraft stops, pointing somewhere new, though the total angular momentum never left zero. That's a [[reaction-wheel]]. In terms of torque, differentiate the balance: $I_{sc}\,\dot\omega_{sc} = -\dot h_w$. The wheel's momentum grows at the rate of the torque $\tau$ the motor applies to it, so the body feels a control torque $-\tau$, the same size the other way.

In three dimensions the bookkeeping is the same, but it goes through [[eulers-equations|Euler's equations]], so let's recall [how we got them](lesson:eulers-equations). Newton's law $\dot{\mathbf L} = \boldsymbol\tau$ holds in inertial space, and seen from there a vector whose components we keep in body axes changes for two reasons: its components change, and the axes turn underneath it at $\boldsymbol\omega$:

$$\Big(\frac{d\mathbf L}{dt}\Big)_{\text{inertial}} = \Big(\frac{d\mathbf L}{dt}\Big)_{\text{body}} + \boldsymbol\omega\times\mathbf L$$

For a rigid body $\mathbf L = \mathbf I\boldsymbol\omega$, with $\mathbf I$ constant in body axes, and that gave $\mathbf I\dot{\boldsymbol\omega} + \boldsymbol\omega\times(\mathbf I\boldsymbol\omega) = \boldsymbol\tau$.

Now the angular momentum is the body's plus the wheels', $\mathbf L = \mathbf I\boldsymbol\omega + \mathbf h_w$. The wheels' axles are fixed in the body, so in body axes their momentum changes only when the motors change their speeds, at the rate $\dot{\mathbf h}_w$. Put both pieces into the rule and set the result equal to the outside torque:

$$\mathbf I\dot{\boldsymbol\omega} + \dot{\mathbf h}_w + \boldsymbol\omega\times(\mathbf I\boldsymbol\omega + \mathbf h_w) = \boldsymbol\tau_{\text{ext}}$$

and move the wheels' rate over to the right, where the torques are:

$$\mathbf I\dot{\boldsymbol\omega} + \boldsymbol\omega\times(\mathbf I\boldsymbol\omega + \mathbf h_w) = -\dot{\mathbf h}_w + \boldsymbol\tau_{\text{ext}}$$

Two things have changed from Euler's equations. The term $-\dot{\mathbf h}_w$ sits beside the outside torque and acts just like one, except that we choose it: it's the control torque. And the wheels' momentum has joined the body's inside the cross product, because when the body turns it carries the spinning wheels around with it.

Three wheels on perpendicular axes are enough to control all three axes. Most spacecraft fly four, skewed at angles to one another, so that if any one fails the other three can still do the whole job. Hubble carries four.

## How fast a wheel can turn a spacecraft

A wheel's motor can only apply so much torque, and that's the first limit on how quickly a spacecraft can be swung around to a new target.

:::think
The wheel can apply at most a torque $\tau$. We want to turn a spacecraft of moment of inertia $I$ through an angle $\theta$, from rest to rest, as quickly as possible. What torque would you apply, and when, and how long does the turn take? Guess first: how much longer would a turn four times as big take?

---

To drive a car between two stop signs in the least time, you floor it and then brake as hard as you can from exactly halfway. Here that's full torque one way for the first half of the time and full torque the other way for the second half, a "bang-bang" slew.

Under full torque the angular acceleration is $\tau/I$. In the first half, lasting $t/2$, the spacecraft starts from rest, reaches the rate $\omega = (\tau/I)(t/2) = \tau t/(2I)$, and turns through

$$\tfrac12\,\frac{\tau}{I}\Big(\frac t2\Big)^2 = \frac{\tau t^2}{8I}$$

The braking half is the same motion run backward and covers the same angle, so the total is twice that. Multiply through by $4I/\tau$ and take the square root:

$$\theta = \frac{\tau\,t^2}{4I} \qquad\Longrightarrow\qquad t = 2\sqrt{\frac{\theta\,I}{\tau}}$$

The time goes as the square root of the angle, so four times the angle takes only twice as long: a bigger slew also reaches a higher speed before it has to brake.

At the midpoint the spacecraft's angular momentum is $I\times\tau t/(2I) = \tau t/2$, and since the total is zero, the wheel holds exactly that much the other way. Put in $t$:

$$h_{\text{peak}} = \frac{\tau t}{2} = \tau\sqrt{\frac{\theta I}{\tau}} = \sqrt{\theta I\tau}$$
:::

That last line is the second limit. A wheel can only spin so fast, so it can hold at most some $h_{\max}$, and if $\sqrt{\theta I\tau}$ comes out bigger than that, the bang-bang slew can't be flown. The example shows what happens then.

:::example[Slewing a small satellite]
A $150\,\text{kg}$ Earth-observation satellite has $I = 40\,\text{kg·m}^2$ about its slew axis. Its wheels give $\tau = 0.02\,\text{N·m}$ and store up to $h_{\max} = 0.5\,\text{N·m·s}$. How long does a slew of $30°$ take?

---

Start by pretending that only the torque limits us. In radians $\theta = 30° = 0.524\,\text{rad}$, and

$$t = 2\sqrt{\frac{0.524\times40}{0.02}} = 2\sqrt{1{,}048} = 64.7\,\text{s}, \quad h_{\text{peak}} = \sqrt{0.524\times40\times0.02} = 0.65\,\text{N·m·s}$$

Now check the wheel. It would have to hold $0.65\,\text{N·m·s}$ at the midpoint and can only hold $0.5$, so it fills up, or *saturates*, before the slew is half done. The slew has to change shape: speed up until the wheel is full, coast, then brake.

While the wheel is full the spacecraft turns at $\omega = h_{\max}/I = 0.5/40 = 0.0125\,\text{rad/s}$. The wheel's momentum grows by $\tau$ each second, so filling it takes $h_{\max}/\tau = 0.5/0.02 = 25\,\text{s}$, and since the rate climbs steadily from zero, the angle turned meanwhile is the average rate times the time, $\tfrac12\times0.0125\times25 = 0.156\,\text{rad}$. Braking covers the same, so the two together take $0.313\,\text{rad}$, leaving $0.524 - 0.313 = 0.211\,\text{rad}$ for the coast, which takes $0.211/0.0125 = 16.9\,\text{s}$. Altogether,

$$t = 25 + 16.9 + 25 \approx 67\,\text{s}$$

That's barely slower than the $65\,\text{s}$ the torque alone allowed. Both limits are real, though, and sizing a wheel means balancing them: more torque shortens the speeding up and the braking, more capacity raises the coasting rate. Real slews also round off the corners of the torque profile, so as not to set the flexible solar arrays shaking.
:::

The figure is the laboratory version of this example: a satellite floating on an air bearing, with the example's inertia, wheel torque and wheel capacity. Command $30°$ and the wheel fills, the body coasts and brakes, $67\,\text{s}$ in all. Push the body by hand to watch the stored momentum creep toward saturation, and fire the thrusters to dump it.

::widget{name="momentum-exchange"}

```problem
id: slew-time
level: 1
quick: true
params:
  I: {range: [20, 400], step: 10}
  tau: {choice: [0.01, 0.02, 0.05, 0.1, 0.2]}
  th: {range: [10, 90], step: 5}
derived:
  t: 2 * sqrt(rad(th) * I / tau)
prompts:
  - |
    A spacecraft with moment of inertia ${{I}}\,\text{kg·m}^2$ about its slew axis has to turn through ${{th}}^\circ$, starting and ending at rest. Its reaction wheel can apply ${{tau}}\,\text{N·m}$ and has momentum capacity to spare. What's the shortest time the slew can take?
  - |
    How long does a bang-bang slew of ${{th}}^\circ$ take for a spacecraft of ${{I}}\,\text{kg·m}^2$ with ${{tau}}\,\text{N·m}$ of wheel torque? The wheel's momentum capacity isn't a limit.
answer: t
unit: s
hint: Full torque one way for the first half of the time and the other way for the second half gives $\theta = \tau t^2/(4I)$.
solution: |
  The angle has to be in radians, $\theta = {{th}}\times\pi/180$. Then the bang-bang time is

  $$t = 2\sqrt{\frac{\theta\,I}{\tau}} = 2\sqrt{\frac{ {{th}}\times\pi/180\times{{I}} }{ {{tau}} }} = {{t:3}}\,\text{s}$$

  The time grows only as the square root of the angle, so a slew four times as big would take twice as long.
```

```problem
id: wheel-speed
level: 2
params:
  I: {range: [50, 500], step: 50}
  tau: {choice: [0.05, 0.1, 0.2]}
  th: {range: [20, 90], step: 10}
  iw: {choice: [0.005, 0.01, 0.02]}
derived:
  h: sqrt(rad(th) * I * tau)
  W: h / iw
  rpm: W * 60 / (2 * pi)
prompt: |
  A spacecraft of ${{I}}\,\text{kg·m}^2$ makes a bang-bang slew of ${{th}}^\circ$ using ${{tau}}\,\text{N·m}$ from a reaction wheel whose rotor has $I_w = {{iw}}\,\text{kg·m}^2$. The wheel starts at rest. What's its peak speed, in rpm?
answer: rpm
unit: rpm
hints:
  - The wheel is fastest at the midpoint of the slew, where it holds all of the spacecraft's angular momentum, $h = \sqrt{\theta I\tau}$.
solution: |
  The wheel is fastest at the midpoint, where the spacecraft is turning fastest and the wheel holds the whole of its angular momentum:

  $$h = \sqrt{\theta\,I\,\tau} = \sqrt{ {{th}}\times\tfrac{\pi}{180}\times{{I}}\times{{tau}} } = {{h:5}}\,\text{N·m·s}$$

  The wheel's momentum is its rotor's moment of inertia times its speed, $h = I_w\Omega$, so the speed is $\Omega = h/I_w = {{h:5}}/{{iw}} = {{W:4}}\,\text{rad/s} \approx {{rpm:3}}\,\text{rpm}$, the last step multiplying by $60/2\pi$ to turn radians per second into revolutions per minute.

  Real wheels run at up to a few thousand rpm. If your answer is far above that, the slew has to be slower or the wheel bigger.
```

```problem
id: slew-time-expression
type: expression
level: 2
vars: {th: [0.1, 3], I: [10, 1000], tau: [0.005, 0.5], hmax: [0.01, 0.3]}
prompt: |
  A slew is limited by momentum: the wheel reaches its capacity `hmax` early, the spacecraft coasts at $\omega = h_{\max}/I$, and then it brakes. For a slew angle `th`, inertia `I` and wheel torque `tau`, write the total slew time. (Assume the angle is big enough that there is a coast.)
answer: th * I / hmax + hmax / tau
answerTex: \dfrac{\theta I}{h_{\max}} + \dfrac{h_{\max}}{\tau}
hints:
  - Speeding up takes $h_{\max}/\tau$ and covers $\tfrac12\,\omega\,(h_{\max}/\tau)$; braking is the same.
solution: |
  Speeding up takes $t_a = h_{\max}/\tau$, the time the torque needs to fill the wheel, and covers $\tfrac12\omega t_a$, the average rate times the time. Braking takes as long and covers as much, so together they cover $\omega t_a$. The coast covers the rest, $\theta - \omega t_a$, at the rate $\omega$, which takes $\theta/\omega - t_a$. Add the three pieces, and use $\omega = h_{\max}/I$ to write $\theta/\omega$ as $\theta I/h_{\max}$:

  $$t = 2t_a + \frac{\theta}{\omega} - t_a = \frac{\theta I}{h_{\max}} + \frac{h_{\max}}{\tau}$$

  Check it on the worked example: $0.524\times40/0.5 + 0.5/0.02 = 41.9 + 25 \approx 67\,\text{s}$, the same answer we got there step by step.
```

## Saturation

A wheel can move angular momentum between itself and the spacecraft, but it can't get rid of any, and small outside torques act on every spacecraft. Some reverse during an orbit and average out, so the wheels take the momentum in and give it back. The part that doesn't average out keeps adding up, and since the wheels are holding the spacecraft still against it, the wheels collect it, spinning a little faster every orbit until they reach their top speed. That's saturation. After it a wheel can't take on any more momentum in that direction, so it can't fight a disturbance that way, and the spacecraft starts to drift.

In low Earth orbit the torques come from aerodynamic drag on a surface off the center of mass, from the pressure of sunlight on such a surface, from the spacecraft's own leftover magnetism turning in the Earth's field like a weak compass needle, and from the [[gravity-gradient-torque]]. I think the last one is worth working out, because it comes from gravity alone, and because it's surprising that a body in free fall, with nothing touching it, feels a torque at all.

It arises because the near end of a long body is pulled slightly harder than the far end. Take the simplest case, which the drawing shows: a dumbbell, two equal masses on a light rod, tilted by $\theta$ from the local vertical. The center of mass is in free fall, so let's measure everything from it. The lower mass is pulled a little harder than the center and feels a small leftover pull toward the Earth; the upper mass is pulled a little less hard and feels a small leftover pull away. Each leftover is proportional to the mass's height above or below the center, and the two, pointing opposite ways at opposite ends of the rod, make a couple that swings the rod toward the vertical.

You can see the shape of the answer without any algebra. With the rod vertical, the pulls lie along it and have no arm. With the rod horizontal, both masses are at the same height and neither is pulled harder. Either way there's no torque. In between there is one, biggest at $45°$, which is the shape of $\sin 2\theta$, and working it out properly for a general body gives

$$\tau_{gg} = \frac{3\mu}{2r^3}\,|I_z - I_x|\,\sin 2\theta$$

::figure[The gravity-gradient torque on a dumbbell. Measured from the freely falling center of mass, the near mass is pulled down and the far mass up, and the pair of forces swings the rod toward the local vertical.]{src="figures/attitude-actuators-gravity-gradient.svg" alt="A dumbbell in orbit, its rod tilted by theta from the local vertical, which points down toward the Earth. Small arrows show the leftover pull on each mass relative to the center of mass: toward the Earth on the lower mass and away from it on the upper mass. Together they make a couple that turns the rod back toward the vertical."}

:::derivation[Where the 3/2 and the sin 2θ come from]
Put the center of mass at distance $r$ from the Earth's center, and a small piece of the body at displacement $\boldsymbol\rho$ from the center of mass, so at $\mathbf R = \mathbf r + \boldsymbol\rho$, where gravity's acceleration is $-\mu\mathbf R/R^3$. We want that to first order in $\rho/r$, and the only awkward part is $R^{-3}$. Squaring, $R^2 = r^2 + 2\,\mathbf r\cdot\boldsymbol\rho + \rho^2 \approx r^2\big(1 + 2(\boldsymbol\rho\cdot\hat{\mathbf r})/r\big)$, and the [[binomial-approximation]] raises that to the power $-3/2$:

$$R^{-3} \approx r^{-3}\Big(1 - \frac{3\,(\boldsymbol\rho\cdot\hat{\mathbf r})}{r}\Big)$$

Multiply by $-\mu(\mathbf r + \boldsymbol\rho)$ and drop the product of $\boldsymbol\rho$ with the small correction, which is second order. Since $\mathbf r/r = \hat{\mathbf r}$, the piece accelerates at

$$-\frac{\mu}{r^3}\Big(\mathbf r + \boldsymbol\rho - 3(\boldsymbol\rho\cdot\hat{\mathbf r})\,\hat{\mathbf r}\Big)$$

The first term is the acceleration of the center of mass, which the whole body falls with. Subtract it, and what's left is the tidal acceleration

$$\mathbf a = \frac{\mu}{r^3}\,\big(3(\boldsymbol\rho\cdot\hat{\mathbf r})\,\hat{\mathbf r} - \boldsymbol\rho\big)$$

That's a stretch of $2\mu/r^3$ per meter along the vertical (where the bracket is $3\boldsymbol\rho - \boldsymbol\rho$) and a squeeze of $\mu/r^3$ per meter across it.

The torque about the center of mass is the sum of $m\,\boldsymbol\rho\times\mathbf a$ over the pieces. The $-\boldsymbol\rho$ term gives $\boldsymbol\rho\times\boldsymbol\rho = 0$, so it makes no torque, and only the $3$ survives:

$$\boldsymbol\tau = \frac{3\mu}{r^3}\sum m\,(\boldsymbol\rho\cdot\hat{\mathbf r})\,(\boldsymbol\rho\times\hat{\mathbf r})$$

For the dumbbell, two masses $m/2$ at $\pm\tfrac{\ell}{2}$ along a rod tilted by $\theta$, each term has $\boldsymbol\rho\cdot\hat{\mathbf r} = \pm\tfrac{\ell}{2}\cos\theta$ and $|\boldsymbol\rho\times\hat{\mathbf r}| = \tfrac{\ell}{2}\sin\theta$. Going from one mass to the other flips the sign of $\boldsymbol\rho$, which flips both factors, so the two signs cancel in the product and both masses add. With $\sin\theta\cos\theta = \tfrac12\sin 2\theta$,

$$\tau = \frac{3\mu}{r^3}\,m\,\frac{\ell^2}{4}\,\sin\theta\cos\theta = \frac{3\mu}{2r^3}\,\Big(m\frac{\ell^2}{4}\Big)\sin 2\theta$$

The bracket is the dumbbell's moment of inertia about an axis across the rod, $2\times\tfrac m2\times(\tfrac\ell2)^2$, and its moment about the rod itself is zero, so this is the formula above with $I_z - I_x = m\ell^2/4$. For a general body the same sum produces the difference of the two moments in the plane of the tilt.
:::

Two things are worth reading off the formula. It falls as $1/r^3$, faster than gravity itself, because it comes from the difference in gravity across the body. And it needs a difference of moments of inertia: a body whose moments are all equal, a ball for instance, feels none.

The same torque also does some good. It holds a long boom hanging stably along the vertical, and simple satellites use exactly that to point at the Earth with no active control at all.

## Dumping momentum

How long do the wheels take to fill? Take the gravity-gradient torque, $\tau_{gg} = (3\mu/2r^3)\,|I_z - I_x|\sin 2\theta$, and put in numbers. In low Earth orbit, with $r \approx 6{,}900\,\text{km}$, the factor in front is

$$\frac{3\mu}{2r^3} = \frac{1.5\times3.986\times10^{14}}{(6.9\times10^{6})^3} = \frac{5.98\times10^{14}}{3.29\times10^{20}} \approx 1.8\times10^{-6}\,\text{s}^{-2}$$

in units of m³/s² over m³, which is 1/s². So a difference of moments of $100\,\text{kg·m}^2$ gives at most about $2\times10^{-4}\,\text{N·m}$, at a tilt of $45°$, and satellites typically feel between $10^{-5}$ and $10^{-3}\,\text{N·m}$ from it. It's tiny, but it doesn't let up. Kept up steadily, $10^{-4}\,\text{N·m}$ would fill the example's $0.5\,\text{N·m·s}$ wheel in $0.5/10^{-4} = 5{,}000\,\text{s}$, under an hour and a half.

So something has to empty the wheels. That's [[momentum-desaturation]], or momentum dumping, and it takes two things at once. Slowing the wheels would by itself hand their momentum to the body and set it turning, so while they slow, we apply a deliberate *external* torque that cancels what they hand over. The spacecraft stays still and the momentum leaves it altogether. There are two common ways to make that outside torque.

The first is a pair of thrusters on opposite sides of the spacecraft, each at a moment arm $l$ from the center of mass and firing in opposite directions, so that they twist the spacecraft without pushing it anywhere. To remove momentum $H$, their angular impulse, torque times time, has to come to $H$. Torque is force times arm, so the angular impulse is their linear impulse $J$ times $l$, and they must deliver $J = H/l$. Each kilogram of propellant gives $v_e = I_{sp}\,g_0$ newton-seconds of impulse (that's what [[specific-impulse]] measures, as we saw in [its own lesson](lesson:specific-impulse)), so

$$m_p = \frac{J}{I_{sp}\,g_0} = \frac{H}{l\,I_{sp}\,g_0}$$

The second way uses no propellant. A [[magnetorquer]] is a coil of wire, often wound on a rod, and with a current through it, it's an electromagnet with a magnetic dipole moment $\mathbf m$. In the Earth's field $\mathbf B$ it feels a torque

$$\boldsymbol\tau = \mathbf m\times\mathbf B$$

the torque that turns a compass needle. All it needs is electricity, but it's weak. In low Earth orbit $B$ is about $20$–$50\,\mu\text{T}$, so a rod of $10\,\text{A·m}^2$ gives at most $10\times50\times10^{-6} = 5\times10^{-4}\,\text{N·m}$. And because of the cross product, it can never give a torque about the direction of $\mathbf B$ itself. That sounds like a serious hole, but the field's direction changes around the orbit, so on average all three axes can be reached. Hubble, with no thrusters at all, empties its wheels this way.

```problem
id: desat-propellant
level: 2
params:
  H: {range: [2, 20], step: 1}
  l: {range: [0.5, 1.5], step: 0.1}
  isp: {range: [200, 230], step: 5}
derived:
  J: H / l
  mpkg: H / (l * isp * 9.80665)
  mp: 1000 * mpkg
prompt: |
  A satellite's wheels have built up ${{H}}\,\text{N·m·s}$ of momentum. It's dumped using hydrazine thrusters with $I_{sp} = {{isp}}\,\text{s}$, acting at a moment arm of ${{l}}\,\text{m}$. How many grams of propellant does one dump use?
answer: mp
unit: g
hints:
  - Angular impulse is force × arm × time, so the linear impulse needed is $H/l$.
  - Each kilogram of propellant gives $I_{sp}\,g_0$ newton-seconds, so divide the impulse by that.
solution: |
  The thrusters have to deliver an angular impulse of $H$, and at an arm of $l$ that takes a linear impulse $J = H/l = {{H}}/{{l}} = {{J:3}}\,\text{N·s}$. Each kilogram of propellant gives $I_{sp}g_0 = {{isp}}\times9.807\,\text{N·s}$, so

  $$m_p = \frac{H}{l\,I_{sp}\,g_0} = \frac{ {{H}} }{ {{l}}\times{{isp}}\times9.807 } \approx {{mpkg:3}}\,\text{kg} = {{mp:3}}\,\text{g}$$

  A few grams doesn't sound like much. But if it's done every day, say, it adds up to kilograms over a mission, and that's one reason satellites in low orbit prefer magnetorquers, which need only electricity.
```

```problem
id: magnetorquer-dump
level: 2
params:
  m: {range: [5, 30], step: 5}
  B: {range: [20, 45], step: 5}
  H: {range: [0.2, 2], step: 0.1}
derived:
  tau: m * B * 1e-6
  t: H / tau
  tmin: t / 60
prompt: |
  A magnetorquer rod with dipole moment ${{m}}\,\text{A·m}^2$ is used to unload ${{H}}\,\text{N·m·s}$ from a wheel. The local field is ${{B}}\,\mu\text{T}$, and the rod can be held at right angles to it. At best, how many minutes does the dump take?
answer: tmin
unit: min
hint: When the two are perpendicular, $|\boldsymbol\tau| = |\mathbf m\times\mathbf B| = mB$.
solution: |
  With the rod at right angles to the field, the cross product is as big as it gets, just the product of the two sizes. With the field in teslas,

  $$\tau = mB = {{m}}\times{{B}}\times10^{-6} = {{tau}}\,\text{N·m}$$

  That torque takes out $\tau$ newton-meter-seconds of momentum every second, so

  $$t = \frac{H}{\tau} = \frac{ {{H}} }{ {{tau}} } = {{t:4}}\,\text{s} \approx {{tmin:3}}\,\text{min}$$

  In practice it's slower. The field's direction changes around the orbit and only part of $\mathbf m$ is ever perpendicular to it, so dumps like this run continuously in the background.
```

## Choosing an actuator

A reaction wheel gives at most about a newton-meter, plenty for a satellite and nowhere near enough for a space station. To get far more, stop changing the wheel's speed and turn the wheel instead.

I find this the hardest of the four to picture, so follow it on the figure below. A [[control-moment-gyroscope]] (CMG) keeps a heavy wheel spinning at a constant, high speed, and mounts it on a gimbal so that a motor can tilt its spin axis. The wheel's angular momentum $\mathbf h$ then keeps its length and only changes direction. A vector of fixed length turning at an angular velocity $\boldsymbol\Omega_g$ changes at

$$\dot{\mathbf h} = \boldsymbol\Omega_g\times\mathbf h$$

which is the rule for any rotating vector, the same one that moves the body axes in [angular velocity](lesson:angular-velocity-kinematics). That change has to be supplied by a torque from the spacecraft, through the gimbal's bearings, so the spacecraft feels the equal and opposite torque. The gimbal axis is perpendicular to the spin axis, so that torque has size $\Omega_g h$, and it points at right angles to both, as the figure shows.

That's where the advantage comes from. The gimbal motor only has to turn the wheel's axis, which takes very little torque, while the output is proportional to the large $h$. A gimbal rate of $0.1\,\text{rad/s}$ on a wheel holding $h = 1{,}000\,\text{N·m·s}$ gives the spacecraft $0.1\times1{,}000 = 100\,\text{N·m}$, a hundred times what a big reaction wheel manages.

::figure[A control-moment gyroscope. The wheel spins fast with angular momentum $\mathbf h$; turning its axis on the gimbal at $\boldsymbol\Omega_g$ changes $\mathbf h$ at $\boldsymbol\Omega_g\times\mathbf h$, and the spacecraft feels the opposite torque, at right angles to both axes.]{src="figures/attitude-actuators-cmg.svg" alt="A flywheel mounted in a gimbal frame. The wheel's spin axis carries its angular momentum h. The gimbal axis is perpendicular to it, and the gimbal turns at the rate omega g. The rate of change of h points at right angles to both, and the output torque on the spacecraft is drawn opposite to it."}

The International Space Station holds its attitude with four CMGs that store about $4{,}800\,\text{N·m·s}$ each. A cluster of CMGs has its own catch. Each can only push at right angles to its own $\mathbf h$, since its torque is $\boldsymbol\Omega_g\times\mathbf h$, and the $\mathbf h$'s move as the gimbals turn. In some arrangements the directions they can push in leave one direction out, and the cluster can't make torque that way. That's [[gimbal-lock|gimbal lock]] again in a different form, and the steering laws that command the gimbals have to keep away from those arrangements.

Thrusters are strong but coarse. A thruster's valve is open or shut, so it pulses rather than throttles, and the smallest impulse it can reliably deliver in one pulse, its [[minimum-impulse-bit]], sets how finely it can control the vehicle. Think about holding a spacecraft still with them. The controller lets the attitude drift to the edge of an allowed band, the deadband, then fires a pulse that sends it back across to the other edge, where it gets another pulse, and so on, back and forth for as long as it's held. That's a *limit cycle*. Each kick comes from angular impulse again: one pulse of impulse $I_{\text{bit}}$ at arm $l$ gives an angular impulse $I_{\text{bit}}\,l$, which has to equal the change in angular momentum, $I\,\Delta\omega$, so

$$\Delta\omega = \frac{I_{\text{bit}}\,l}{I}$$

the angular impulse of one pulse divided by the moment of inertia. A smaller impulse bit, or a bigger spacecraft, makes the steps finer.

Here are all four side by side:

| Actuator | Torque | Consumable | Strengths | Limits |
|---|---|---|---|---|
| Reaction wheel | $10^{-3}$–$1\,\text{N·m}$ | power | smooth, precise | saturates; vibration; wears |
| CMG | $10$–$10^3\,\text{N·m}$ | power | very large torque for its power | complex; singular gimbal states |
| Thrusters | $0.1$–$100\,\text{N·m}$ | propellant | large, available at any time, removes momentum | finite propellant; pulsed |
| Magnetorquer | $10^{-5}$–$10^{-2}\,\text{N·m}$ | power | no wear, no propellant | weak; LEO only; no torque about $\mathbf B$ |

Wheels and CMGs can both fill up, so they're flown together with something that can take momentum out.

```problem
id: limit-cycle-rate
level: 2
params:
  bit: {range: [5, 50], step: 5}
  l: {range: [0.5, 2], step: 0.25}
  I: {range: [200, 2000], step: 100}
derived:
  dw: bit * 1e-3 * l / I
  dwdeg: deg(dw)
prompt: |
  A spacecraft with $I = {{I}}\,\text{kg·m}^2$ is held by thrusters at a moment arm of ${{l}}\,\text{m}$. Their minimum impulse bit is ${{bit}}\,\text{mN·s}$. What's the smallest change in rotation rate that one pulse can make, in degrees per second?
answer: dwdeg
unit: °/s
hint: The angular impulse of one pulse, its linear impulse times the arm, equals $I\,\Delta\omega$.
solution: |
  One pulse gives an angular impulse $I_{\text{bit}}\,l$, and that's the change in angular momentum, $I\,\Delta\omega$. With the impulse bit in newton-seconds,

  $$\Delta\omega = \frac{I_{\text{bit}}\,l}{I} = \frac{ {{bit}}\times10^{-3}\times{{l}} }{ {{I}} } = {{dw:4}}\,\text{rad/s} \approx {{dwdeg:3}}\,°/\text{s}$$

  The vehicle can never be held stiller than this. It wanders between the edges of the deadband at rates of about this size, which is why a telescope that needs to be steady to an arcsecond does its fine pointing with wheels and keeps thrusters for big moves and for dumping momentum.
```

## Attitude sensors

Every one of these actuators is there to correct an error in pointing, and you can't correct an error you haven't measured.

The first instrument is the gyro, which we met in [angular velocity](lesson:angular-velocity-kinematics). Integrating the body rates it measures gives the attitude, smoothly and many times a second, but the integration adds up the gyros' small errors too, so the attitude drifts further from the truth the longer it runs. Something has to pin it down from outside, by looking at things whose directions are known.

The most accurate instrument for that is the [[star-tracker]], a small camera that photographs the sky, picks out the stars and matches their pattern against a catalog it carries on board. From that it outputs the full attitude, as a quaternion, typically to a few arcseconds, several times a second. Its weakness is glare: it's blinded whenever the Sun, the Earth or the Moon comes near its field of view.

A [[sun-sensor]] measures the direction to the Sun. Its accuracy ranges from a few degrees, for a coarse one built from photocells, to about $0.01°$–$0.1°$ for a fine digital one. Sun sensors are cheap and robust, and useless in eclipse. Magnetometers measure the direction of the Earth's field, to about a degree, and Earth-horizon sensors find the direction of nadir, straight down.

:::think
Suppose a sun sensor gives you a perfect unit vector pointing at the Sun. Why isn't that enough to tell you the spacecraft's attitude?

---

A direction fixes only two of the attitude's three degrees of freedom. Turn the spacecraft *about* the Sun line and the measured vector doesn't change at all, so the third angle is still unknown. You need a second direction that isn't parallel to the first: the magnetic field, nadir or a star. With two vectors the attitude is fixed, and the classic TRIAD method does exactly this. A star tracker sees many stars at once, which is why it can give the full attitude on its own.
:::

In flight none of these sensors is used alone. The software combines them in an estimator, usually a [Kalman filter](lesson:kalman-filter). The gyros carry the quaternion forward at a high rate, and each time a star tracker or sun sensor reports, the filter corrects the estimate and at the same time works out how far off the gyros have been reading, their bias, so that the next stretch between measurements drifts less.

```problem
id: actuator-choice
type: self
level: 3
prompt: |
  Choose a set of attitude actuators and sensors for a 200 kg Earth-imaging satellite in a 550 km orbit. It has to slew quickly between targets and then hold steady for each image, on a five-year mission. Justify each choice in a sentence, and say what you would *not* use.
rubric:
  - Reaction wheels (four, skewed) for agile slews and for fine pointing with controlled vibration during imaging
  - Magnetorquers for momentum desaturation, since the satellite is in LEO and they need no propellant over five years
  - A star tracker (plus gyros, a sun sensor and a magnetometer for coarse and safe modes) for attitude knowledge
  - Not CMGs (more than is needed, and complex, at this size) and not thrusters as the primary actuator (propellant, and pulses disturb imaging); thrusters only if needed for orbit keeping or as a backup
solution: |
  I'd fly four reaction wheels in a skewed arrangement. They give smooth torque for the slews and quiet, precise pointing while the camera is taking its picture, and they can lose a wheel and carry on. To empty them, magnetorquers: in low orbit the Earth's field is strong enough, and they need no propellant over five years. To know where it's pointing, the satellite gets a star tracker (better two, for redundancy, and so that one can still see when the Sun blinds the other), gyros to carry the attitude between updates, and a sun sensor and a magnetometer for coarse acquisition and safe mode.

  CMGs would be far more than a 200 kg satellite needs. Thrusters would make a poor main actuator, because their pulses would disturb the images and their propellant runs out, although a small propulsion system might be carried to maintain the orbit.
```

:::recap
- With no external torque, the total angular momentum is conserved, so spinning a reaction wheel one way turns the spacecraft the other way.
- A bang-bang slew takes $t = 2\sqrt{\theta I/\tau}$ and needs a peak wheel momentum of $\sqrt{\theta I\tau}$; a slew limited by momentum takes $\theta I/h_{\max} + h_{\max}/\tau$.
- Disturbance torques accumulate in the wheels until they saturate, and thrusters or magnetorquers then dump the momentum with an external torque.
- CMGs steer a large constant $\mathbf h$ to give large torques. Thrusters are strong but pulsed, limited by their minimum impulse bit. Magnetorquers are weak but use no propellant.
- One measured direction fixes only two attitude angles. A star tracker, or two independent vectors, gives the full attitude.
:::
