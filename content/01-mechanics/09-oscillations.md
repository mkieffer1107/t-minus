---
id: oscillations
title: Oscillations and Resonance
summary: Springs, pendulums, damping and resonance, and the physics they share with propellant slosh, pogo and a vehicle's control loops.
minutes: 100
prereqs:
  - work-energy
  - rotational-dynamics
exercises:
  - newtons-laws
  - rotational-dynamics
objectives:
  - Derive simple harmonic motion from a linear restoring force, and recognize it where there is no spring
  - Compute the natural frequency and period of springs and pendulums
  - Say how fast a damped vibration dies away, and read the damping ratio off a record of it
  - Explain resonance, and choose stiffness, mass or damping to keep a vehicle clear of it
practice:
  - ring-down-record
  - soft-mount
  - pogo-sweep
  - swing-test
  - find-the-slosher
  - more-give-in-the-line
  - sign-off-the-bracket
terms:
  - simple-harmonic-motion
  - natural-frequency
  - damping
  - resonance
  - restoring-force
  - amplitude
notes: "Keep ODE solving light (the math part does it properly); here build physical intuition. Examples:
  propellant slosh as a pendulum, pogo. Widget: mass-spring with damping slider and a driven mode showing the
  resonance peak."
---

On Apollo 13, a few minutes into the second-stage burn of the Saturn V, the center engine of that stage shut itself down early. Nothing was wrong with the engine. The beam it was mounted on had started to vibrate along the rocket's length, the vibration made the pressure in the propellant lines pulse, the pulsing pressure made the thrust pulse, and the pulsing thrust shook the beam harder. Engineers call this **pogo**, after the pogo stick, and it has damaged rockets and put crewed flights in danger.

The same mathematics covers a spring on a bench, a pendulum, propellant sloshing in a tank, a wing in flutter and the feedback loops in a flight computer, so once you understand one of them you have the pattern for all of them. I'm after the physical picture here; the mathematics part does the solving properly in [second-order ODEs](lesson:second-order-odes) and [forced response](lesson:forced-response).

## Simple harmonic motion

Nudge anything sitting in a stable equilibrium (a mass on a spring, a ball in a bowl) a small distance $x$, and something pushes it back. That push is the [[restoring-force]], and for small $x$ we know how it depends on $x$. Expand the potential energy $U(x)$ in a Taylor series about the minimum: the linear term is zero because it's a minimum, so the first term that matters is $\tfrac12 U''(0)\,x^2$ (see [approximations](lesson:approximations)). The force is minus its slope, $F = -U''(0)\,x$. So whatever the system is, for small enough motions the restoring force is proportional to the displacement and opposite to it,

$$F = -kx$$

with $k = U''(0)$ playing the part of a spring's stiffness. Put that into Newton's second law and we get the equation of [[simple-harmonic-motion]]:

$$m\ddot x = -kx \;\Longrightarrow\; \ddot x = -\omega_n^2\,x,\quad \omega_n = \sqrt{\frac{k}{m}}$$

You can see that square root coming before you solve anything. The only quantities in the problem are $k$, in N/m (which is kg/s²), and $m$, in kg, and the only frequency, something in 1/s, you can make from them is $\sqrt{k/m}$ times a pure number. To find the number, try $x = A\cos\omega t$. Differentiating twice gives $\ddot x = -\omega^2 x$, which matches $m\ddot x = -kx$ when $\omega^2 = k/m$. So the number is 1, and the general solution is a sinusoid,

$$x = A\cos(\omega_n t + \phi)$$

The [[amplitude]] $A$ and the phase $\phi$ are whatever the starting conditions make them. But the frequency isn't up to you: pull the mass a millimeter or a centimeter and it swings at the same $\omega_n$. That's the defining property of a linear oscillator: **the natural frequency belongs to the system, and doesn't depend on how hard it was disturbed.**

:::key[The natural frequency]
$$\omega_n = \sqrt{k/m}\ \ \text{(rad/s)},\qquad f_n = \frac{\omega_n}{2\pi}\ \ \text{(Hz)},\qquad T = \frac{2\pi}{\omega_n}$$

A stiffer spring or a lighter mass raises the [[natural-frequency]]. The frequency goes as the *square root*, so to double it you need four times the stiffness.
:::

While it swings, the energy passes back and forth between the spring, $\tfrac12 kx^2$, and the motion, $\tfrac12 m\dot x^2$, and the total stays at $\tfrac12 kA^2$, as [energy conservation](lesson:work-energy) says it must: it's all in the spring at the ends of the swing and all in the motion as the mass passes through the middle.

```problem
id: spring-frequency
level: 1
quick: true
params:
  m: {range: [5, 40], step: 5}
  k: {log: [2e4, 1e6], sig: 2}
derived:
  w: sqrt(k / m)
  f: w / (2 * pi)
prompts:
  - |
    An avionics box of mass ${{m}}\,\text{kg}$ rests on vibration isolators with a combined stiffness of ${{k}}\,\text{N/m}$. What is its natural frequency in Hz?
  - |
    A ${{m}}\,\text{kg}$ instrument is mounted on a bracket that behaves as a spring of stiffness ${{k}}\,\text{N/m}$. What is its vertical natural frequency in Hz?
answer: f
unit: Hz
hint: |
  Find $\omega_n = \sqrt{k/m}$ first, which comes out in rad/s, then divide by $2\pi$ to get cycles per second.
solution: |
  The stiffness and the mass give the natural frequency in radians per second, and dividing by $2\pi$ (one cycle is $2\pi$ radians) turns that into hertz:

  $$\omega_n = \sqrt{\frac{k}{m}} = \sqrt{\frac{ {{k}} }{ {{m}} }} = {{w:4}}\,\text{rad/s}\qquad f_n = \frac{\omega_n}{2\pi} \approx {{f:3}}\,\text{Hz}$$
```

## Pendulums and sloshing propellant

A pendulum doesn't have a spring in it, but for small swings it's exactly the same system. A bob of mass $m$ hangs on a string of length $L$. When it has swung through an angle $\theta$, it has moved a distance $x = L\theta$ along its arc. Gravity pulls it straight down with $mg$, and only part of that pull acts along the arc, back toward the bottom.

:::think
Find that part for a small swing and write it as a force proportional to $x$. Then compare it with $F = -kx$. What stiffness does a pendulum have?

```formula
lhs: k
answer: m * g / L
vars: [m, g, L]
catch:
  - answer: m * g
    say: That's how much force you get for each radian of swing. A stiffness is the force for each meter along the arc.
  - answer: m * g * L
    say: That's a torque for each radian. Use the force along the arc and the distance along the arc.
  - answer: -m * g / L
    say: The minus sign already stands in F = -kx. The stiffness itself is positive.
```

---

The part of the pull along the arc is $mg\sin\theta$. For small angles $\sin\theta \approx \theta$, and $\theta = x/L$, so the restoring force is

$$F = -\frac{mg}{L}\,x$$

That's a spring with stiffness $k = mg/L$.
:::

Put it into $\omega_n = \sqrt{k/m}$:

$$\omega_n = \sqrt{\frac{mg/L}{m}} = \sqrt{g/L}$$

The mass dropped out: a heavier bob is pulled back harder but is also harder to move. What the frequency does depend on is $g$, or more precisely the effective gravity. On a vehicle accelerating upward that's $g_\text{eff} = n\,g_0$, where $n$ is the [load factor](lesson:newtons-laws), the [[g-load]] the crew would feel. We'll need that in a minute.

Why care about pendulums on a rocket? Because the propellant in a tank behaves like one.

:::think
For small motions, the propellant in a tank acts like a pendulum whose length is set by the tank's shape. During a burn, the load factor $n$ grows from a little over 1 at liftoff to about 3 near burnout. What happens to the slosh frequency, and why might that be a problem?

---

The pendulum frequency is $\omega_n = \sqrt{g_\text{eff}/L}$, so it goes as $\sqrt{n}$, and roughly tripling the load factor raises it by a factor of about $\sqrt3 \approx 1.7$. So the slosh frequency sweeps upward through a range during the burn. If the frequency of the flight-control loop, or of one of the structure's own modes, sits anywhere in that range, the slosh will cross it. The designer can't prevent the crossing, only make sure it's harmless.
:::

How long is the pendulum? For an upright cylindrical tank of radius $R$ filled to a depth $h$, there's a classical result for the first side-to-side slosh mode. It's linear, so it holds for small amplitudes, and it assumes a tank without baffles:

$$\omega_n^2 = \frac{1.841\,g_\text{eff}}{R}\,\tanh\!\left(\frac{1.841\,h}{R}\right)$$

Treat it as an approximation. Deriving it means solving for the flow inside a cylinder, which is beyond us here, but we can see where each piece comes from. A sloshing surface is a standing gravity wave, and gravity waves on liquid of depth $h$ obey

$$\omega^2 = g\,k\tanh(kh)$$

where $k$ is now the wavenumber (the usual letter, and nothing to do with the spring). The tank's wall picks the wavenumber. Between two flat walls the first mode fits half a wave across; in a round tank the first side-to-side mode has $k = 1.841/R$, where 1.841 is the first zero of the derivative of the Bessel function $J_1$. Put that $k$ into the wave relation and you have the formula above. The hyperbolic tangent is a depth correction that goes to 1 for a deep fill.

::figure[Slosh in a tank under acceleration. For small motions the liquid's first mode acts like a pendulum of length about $0.54R$ swinging in the effective gravity $n\,g_0$.]{src="figures/oscillations-slosh-pendulum.svg" alt="Cross-section of a cylindrical tank of radius R filled to depth h, its liquid surface tilted, with an equivalent pendulum of length about 0.54 R drawn inside. Beside it, the vehicle accelerates upward and the effective gravity n g zero points down."}

So in a deep tank, set the tanh to 1 and we're left with $\omega_n^2 = 1.841\,g_\text{eff}/R$. Compare that with a pendulum, $\omega_n^2 = g_\text{eff}/L$, and the liquid is behaving as a pendulum of length

$$L \approx \frac{R}{1.841} \approx 0.54R$$

Let's put in a real size. A tank $3.66\,\text{m}$ in diameter has $R = 1.83\,\text{m}$, so $L = 1.83/1.841 \approx 0.994\,\text{m}$, and at $1\,g_0$

$$f_n = \frac{1}{2\pi}\sqrt{\frac{9.807}{0.994}} \approx \frac{3.14}{2\pi} \approx 0.5\,\text{Hz}$$

About 0.5 Hz is slow, and that's the trouble: it's in the same range as the bandwidth of a launch vehicle's autopilot, the frequencies it responds to. So stage designers fit **baffles**, ring-shaped plates inside the tank, which get in the liquid's way and add damping.

```problem
id: slosh-pendulum
level: 1
params:
  L: {range: [0.3, 3.0], step: 0.1}
  n: {choice: [1, 2, 3, 4]}
derived:
  f: sqrt(n * g0 / L) / (2 * pi)
prompt: |
  Propellant slosh in a tank is modeled as a pendulum of equivalent length ${{L}}\,\text{m}$. What is its frequency, in Hz, when the vehicle's acceleration makes the effective gravity ${{n}}\,g_0$?
answer: f
unit: Hz
solution: |
  A pendulum swings at $\omega_n = \sqrt{g_\text{eff}/L}$, and here $g_\text{eff} = n g_0$. Dividing by $2\pi$ to get hertz,

  $$f = \frac{1}{2\pi}\sqrt{\frac{n g_0}{L}} = \frac{1}{2\pi}\sqrt{\frac{({{n}})(9.807)}{ {{L}} }} = {{f:3}}\,\text{Hz}$$

  Notice that doubling $n$ multiplies the frequency by $\sqrt2$, not by 2, because $n$ sits under the square root.
```

```problem
id: slosh-cylinder
level: 2
cases:
  - {tank: small upper-stage tank, R: 1.0, h: 1.5}
  - {tank: mid-size tank, R: 1.83, h: 3.0}
  - {tank: wide tank, R: 2.5, h: 1.0}
params:
  n: {choice: [1, 2, 3]}
derived:
  k: 1.841
  arg: k * h / R
  depth: tanh(arg)
  w2: k * n * g0 / R * tanh(arg)
  f: sqrt(w2) / (2 * pi)
prompt: |
  Use $\omega_n^2 = \dfrac{1.841\,g_\text{eff}}{R}\tanh\!\dfrac{1.841\,h}{R}$ for the {{tank}}, with radius ${{R}}\,\text{m}$ and liquid depth ${{h}}\,\text{m}$, at an effective gravity of ${{n}}\,g_0$. What is the first slosh frequency in Hz?
answer: f
unit: Hz
solution: |
  Start with the depth correction, since it's a single number: $\tanh(1.841\times{{h}}/{{R}}) = \tanh({{arg:4}}) \approx {{depth:4}}$. Then put it and $g_\text{eff} = n g_0$ into the formula:

  $$\omega_n^2 = \frac{1.841\,({{n}})(9.80665)}{ {{R}} }\times{{depth:4}} \approx {{w2:4}}\,\text{s}^{-2}\quad\Rightarrow\quad f = {{f:3}}\,\text{Hz}$$

  The last step takes the square root to get $\omega_n$ in rad/s and divides by $2\pi$ for hertz.
```

```problem
id: swing-test
level: 3
params:
  m: {range: [8, 24], step: 1}
  L: {range: [1.8, 2.6], step: 0.1}
  a: {range: [0.54, 0.62], step: 0.01}
  kap: {choice: [1.15, 1.2, 1.25, 1.3, 1.35]}
derived:
  d: round(a * L, 2)
  I0: kap * m * L ^ 2 / 12 + m * d ^ 2
  T20: round(20 * 2 * pi * sqrt(I0 / (m * 9.81 * d)), 1)
  T: T20 / 20
  Ip: m * 9.81 * d * (T / (2 * pi)) ^ 2
  md2: m * d ^ 2
  I: Ip - md2
  rod: m * L ^ 2 / 12
  slip: 2 * Ip / I
prompt: |
  The steering software for a small rocket needs its moment of inertia for pitching about the center of gravity, and nobody quite trusts the figure worked out from the drawings. So the rocket is loaded as it will fly and hung from a pin through its nose, with the center of gravity ${{d}}\,\text{m}$ below the pin. It's pulled a few degrees to one side and let go, and 20 full swings take ${{T20:.1f}}\,\text{s}$.

  The rocket is ${{L}}\,\text{m}$ long and has a mass of ${{m}}\,\text{kg}$. What moment of inertia would you give the software people? Take $g = 9.81\,\text{m/s}^2$.
answer: I
unit: kg·m²
tolerance: 0.05
hints:
  - The whole body turns about the pin, so write the torque that brings it back, and set it equal to moment of inertia times angular acceleration.
  - The swings tell you the moment of inertia about the pin. [Rotational dynamics](lesson:rotational-dynamics) has the theorem that moves it to the center of gravity.
solution: |
  Something that swings has a restoring push in it somewhere, and once we've found that, the period tells us the inertia. Here the motion is a turning one. When the rocket hangs at a small angle $\theta$, its weight acts at the center of gravity, a distance $d$ below the pin, so the torque back toward the vertical is $mgd\sin\theta \approx mgd\,\theta$. With $\tau = I\alpha$ about the pin,

  $$I_\text{pin}\,\ddot\theta = -mgd\,\theta \qquad\Longrightarrow\qquad \omega_n = \sqrt{\frac{mgd}{I_\text{pin}}}$$

  It's the equation of the mass on the spring, with $mgd$ for the stiffness and $I_\text{pin}$ for the mass. One swing takes $T = {{T20:.1f}}/20 = {{T:5}}\,\text{s}$, and $T = 2\pi/\omega_n$, so

  $$I_\text{pin} = mgd\left(\frac{T}{2\pi}\right)^2 = {{m}} \times 9.81 \times {{d}} \times \left(\frac{ {{T:5}} }{2\pi}\right)^2 \approx {{Ip}}\,\text{kg·m}^2$$

  That's about the pin, and a rocket in flight turns about its center of gravity. The [parallel-axis theorem](lesson:rotational-dynamics) says the two differ by $md^2$:

  $$I = {{Ip}} - {{m}} \times {{d}}^2 \approx {{I:3}}\,\text{kg·m}^2$$

  A uniform rod of this length and mass would have $mL^2/12 \approx {{rod:3}}\,\text{kg·m}^2$. The rocket has a good deal of its mass at its two ends, so somewhat more than that is what we'd expect. The test is a delicate one, though. We've subtracted two large numbers, and a slip of 1% in the period would move the answer by about {{slip:2}}%, which is why they timed 20 swings and not one.
```

## Damping

An ideal oscillator would go on forever. Real ones don't, because friction, air drag, losses inside the flexing material and sloshing liquid all take energy out. The simplest model of all that is a force $-c\,\dot x$, proportional to the velocity and opposing it:

$$m\ddot x + c\,\dot x + k x = 0$$

Engineers almost never quote $c$ itself. They use a dimensionless **damping ratio**, $\zeta$, and to see what it's a ratio of, we have to solve the equation.

Try $x = e^{st}$. Each derivative brings down a factor of $s$, so the equation becomes $(ms^2 + cs + k)\,e^{st} = 0$, and since the exponential is never zero,

$$ms^2 + cs + k = 0 \qquad\Longrightarrow\qquad s = -\frac{c}{2m} \pm \sqrt{\left(\frac{c}{2m}\right)^2 - \frac{k}{m}}$$

Look at the square root. With a little damping it's imaginary, and $e^{st}$ contains a sine and cosine: the thing rings. With a lot of damping it's real, both values of $s$ are negative, and the motion just decays without swinging.

:::think
So somewhere between a little and a lot there's a switch. How much damping does it take to reach it? Give $c$ in terms of $k$ and $m$.

```formula
lhs: c_\text{crit}
answer: 2 * sqrt(k * m)
vars: [k, m]
catch:
  - answer: 4 * k * m
    say: That's the square of it.
  - answer: sqrt(k * m)
    say: Nearly. It's c/2m that gets squared under the root, and the 2 has to go somewhere.
  - answer: sqrt(k / m)
    say: That's a frequency, in 1/s. Here c is a force divided by a speed, which makes it kg/s.
```

---

The switch is where the root is zero, which means the two terms under it are equal: $c^2/4m^2 = k/m$, so $c^2 = 4km$, or

$$c_\text{crit} = 2\sqrt{km}$$

With less damping than this the thing rings, and with more it creeps back.
:::

That's called the critical damping, and the damping ratio is the damping you have, measured in units of it:

$$\zeta = \frac{c}{c_\text{crit}} = \frac{c}{2\sqrt{km}}$$

Now write the equation that way. Divide $ms^2 + cs + k = 0$ by $m$. The last term is $k/m = \omega_n^2$, and the middle one is $c/m = 2\zeta\sqrt{km}/m = 2\zeta\sqrt{k/m} = 2\zeta\omega_n$. So

$$s^2 + 2\zeta\omega_n s + \omega_n^2 = 0 \qquad\Longrightarrow\qquad s = -\zeta\omega_n \pm \omega_n\sqrt{\zeta^2 - 1}$$

Everything now depends on the sign of $\zeta^2 - 1$, and there are three cases.

With $\zeta < 1$ the system is **underdamped**. The root is $\pm j\,\omega_n\sqrt{1-\zeta^2}$ (this book writes $j$ for $\sqrt{-1}$, as engineers do, because $i$ is their letter for current), so the motion is a sinusoid at $\omega_d = \omega_n\sqrt{1-\zeta^2}$, slightly slower than the undamped frequency, inside a shrinking envelope $e^{-\zeta\omega_n t}$. It rings and dies away.

With $\zeta = 1$ it's **critically damped**. It returns to rest as fast as it possibly can without overshooting.

With $\zeta > 1$ it's **overdamped**, and creeps slowly back without oscillating. More damping beyond critical makes it slower, not faster, which surprises people the first time.

How much [[damping]] does real hardware have? Not much:

| System | Damping ratio $\zeta$ |
|---|:--:|
| Structural modes of a vehicle | about 0.005 to 0.05 |
| A bell | far less |
| A car on its shock absorbers | about 0.2 to 0.4 |

A vehicle structure sits in the underdamped corner, so let's work out how fast it dies down. The ringing is at $\omega_d = \omega_n\sqrt{1-\zeta^2}$, inside the envelope $e^{-\zeta\omega_n t}$.

:::think
One full swing later, what fraction of the amplitude is left? You should find that it depends on $\zeta$ and nothing else.

```formula
lhs: \frac{A_1}{A_0}
answer: exp(-2 * pi * z / sqrt(1 - z ^ 2))
vars: [z]
symbols: {z: \zeta}
catch:
  - answer: exp(-(2 * pi) * z)
    say: Very close when the damping is light. You've taken one swing to last 2π/ω_n, and a damped one takes a little longer.
  - answer: 1 - exp(-(2 * pi) * z / sqrt(1 - z ^ 2))
    say: That's the fraction that's lost. What's left?
```

---

One period of the ringing is $2\pi/\omega_d$. Over that time the envelope is multiplied by

$$\exp\!\left(-\zeta\omega_n\cdot\frac{2\pi}{\omega_n\sqrt{1-\zeta^2}}\right) = e^{-2\pi\zeta/\sqrt{1-\zeta^2}}$$

and the $\omega_n$ canceled.
:::

With $\zeta = 0.05$ the exponent is $-2\pi(0.05)/0.9987 \approx -0.315$, and $e^{-0.315} \approx 0.73$: each swing is about 27% smaller than the last. That's at the well-damped end for a structure. At $\zeta = 0.005$ it would take dozens of cycles to fade.

```problem
id: decay-cycles
level: 2
params:
  z: {range: [0.02, 0.1], step: 0.01}
  N: {range: [4, 20], step: 2}
derived:
  per: exp(-2 * pi * z / sqrt(1 - z ^ 2))
  left: 100 * per ^ N
prompt: |
  A structural mode has a damping ratio $\zeta = {{z}}$. After it is struck, what percentage of its initial amplitude remains after ${{N}}$ complete cycles?
answer: left
unit: "%"
hints:
  - Each cycle multiplies the amplitude by $e^{-2\pi\zeta/\sqrt{1-\zeta^2}}$.
solution: |
  Over one cycle the decaying envelope multiplies the amplitude by

  $$e^{-2\pi({{z}})/\sqrt{1-{{z}}^2}} = {{per:5}}$$

  Every cycle does the same, so after ${{N}}$ cycles that factor has been applied ${{N}}$ times:

  $$({{per:5}})^{ {{N}} } \approx {{left:3}}\,\%$$

  of the initial amplitude is left.
```

## Resonance

So far we've struck the oscillator and let it go. Now let's keep pushing it, with a force $F_0\cos\omega t$ at a drive frequency $\omega$ of our choosing. The natural ringing mixed in at first decays, as we just saw, and the mass settles into a steady motion at the *drive's* frequency, with some amplitude $X$, lagging the force by some angle $\delta$:

$$x = X\cos(\omega t - \delta)$$

We want $X$. Guess the two ends first. Push very slowly and the mass should just follow the force at the static deflection, $F_0/k$. Push very fast and it shouldn't have time to go anywhere much, so $X$ should be small. The equation of motion now has the drive on the right:

$$m\ddot x + c\dot x + kx = F_0\cos\omega t$$

Every term is a cosine at the same frequency $\omega$, just shifted in phase, and cosines like that add the way arrows do if you picture them all rotating together at rate $\omega$. So let's draw the arrows. The spring term $kx$ has length $kX$ and points along the displacement. That's one of the three on the left, and the applied force on the right is an arrow of length $F_0$.

:::think
Draw the other two. How long is the arrow for $m\ddot x$, how long is the one for $c\dot x$, and which way does each point compared with $x$? All three have to add up to the applied force, and that gives you the amplitude.

```formula
lhs: X
answer: F0 / sqrt((k - m * w ^ 2) ^ 2 + (c * w) ^ 2)
vars: [F0, k, m, c, w]
symbols: {F0: F_0, w: \omega}
catch:
  - answer: F0 / (k - m * w ^ 2 + c * w)
    say: You've added the lengths as if all three lay along one line. Velocity is a quarter cycle away from displacement.
  - answer: F0 / sqrt((k + m * w ^ 2) ^ 2 + (c * w) ^ 2)
    say: Differentiate the cosine twice and look at its sign. Which way does the inertia arrow point?
  - answer: F0 / sqrt(k ^ 2 + (m * w ^ 2) ^ 2 + (c * w) ^ 2)
    say: Two of the arrows lie along the same line, so add those two first, with their signs.
```

---

The inertia term is $m\ddot x = -m\omega^2 x$, which points exactly opposite to the spring's, so spring and inertia together make one arrow of length $(k - m\omega^2)X$ along that line. The damping term $c\dot x$ is different: velocity is a quarter cycle ahead of displacement, so this arrow stands at right angles to the others, with length $c\omega X$. Those arrows must add up to the applied force, which closes a right triangle, and Pythagoras gives

$$F_0^2 = \big[(k - m\omega^2)^2 + (c\omega)^2\big]X^2$$

Take the root and solve for $X$, and you have the amplitude. The triangle is drawn below.
:::

::figure[The forces in steady forced vibration, drawn as arrows rotating together. Spring and inertia partly cancel along one line, damping acts at right angles, and the applied force closes the triangle. At resonance the horizontal leg vanishes.]{src="figures/oscillations-phasor-triangle.svg" alt="A right triangle of force arrows: a horizontal leg (k minus m omega squared) X, the spring force less the inertia force; a vertical leg, the damping force c omega X; and the applied force F zero as the hypotenuse, at the lag angle delta."}

It's easier to read in dimensionless form. Start from the squared line, $F_0^2 = [(k - m\omega^2)^2 + (c\omega)^2]X^2$. Divide both sides by $k^2$ and write $r = \omega/\omega_n$ for how fast we drive compared with the natural frequency. The two ratios that appear are

$$\frac{m\omega^2}{k} = \frac{\omega^2}{\omega_n^2} = r^2, \qquad \frac{c\omega}{k} = \frac{2\zeta\sqrt{km}\,\omega}{k} = 2\zeta\,\frac{\omega}{\sqrt{k/m}} = 2\zeta r$$

using $c = 2\zeta\sqrt{km}$ from the last section. Take the square root and measure $X$ in units of the static deflection $F_0/k$:

$$\frac{X}{F_0/k} = \frac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$

Now check the guesses. Drive slowly, $r \ll 1$, and the root is about 1, so $X = F_0/k$: the mass follows the force and deflects by the static amount, as expected. Drive fast, $r \gg 1$, and the $r^4$ inside the root wins, so the response falls off as $1/r^2$, which is $X \approx F_0/(m\omega^2)$. That's just $F = ma$ for a mass being shaken so fast that the spring hardly matters. This fall-off is how soft mounts protect a payload: put the mount's natural frequency well below the vibration, and the vibration that gets through shrinks as the square of the ratio.

And in between, at $r = 1$, something happens. The first term under the root, $(1 - r^2)^2$, goes to zero. Spring and inertia cancel exactly, the horizontal leg of the triangle disappears, and the only thing left to hold the motion back is the damping:

:::key[Resonance]
At $\omega = \omega_n$ the steady amplitude is $\dfrac{F_0}{k}\cdot\dfrac{1}{2\zeta} = Q\,\dfrac{F_0}{k}$.

$Q = 1/(2\zeta)$ is the *quality factor*. Drive a lightly damped system steadily at its natural frequency and the response is $Q$ times the static deflection, which is 25 times for $\zeta = 0.02$. Each push arrives while the mass is already moving in the direction of the push, so every push adds energy, and the energy piles up from cycle to cycle until the damping is taking it out as fast as the drive puts it in.
:::

That's [[resonance]]. Try the figure below: turn the damping down, sweep the drive frequency, and watch the peak grow.

::widget{name="oscillator-resonance"}

:::think
Halve the damping ratio and the peak doubles in height, since $Q = 1/(2\zeta)$. In the figure it gets narrower as well. How much narrower? (Write $r = 1 + \epsilon$ and keep only the largest terms when $\epsilon$ and $\zeta$ are small.) And which matters more, the height or the width, for a rocket whose own frequency sweeps through the forcing frequency as it burns its propellant?

---

With $r = 1 + \epsilon$, the first term under the root is $(1 - r^2)^2 \approx 4\epsilon^2$ and the second is about $4\zeta^2$, so near the peak the response is

$$\frac{X}{F_0/k} \approx \frac{1}{2\sqrt{\epsilon^2 + \zeta^2}}$$

At $\epsilon = 0$ that's $Q$. It has fallen to $1/\sqrt2$ of its peak when $\epsilon = \pm\zeta$, so measured there the peak is about $2\zeta$ wide in $r$, and halving the damping halves the width too. Now think about a frequency that's sweeping past. It spends less time inside a narrower peak, so it has less time to build up, and the amplitude it actually reaches is limited by both effects together. That's why the real design questions come in a particular order. First, does the frequency *cross* the forcing frequency at all? Keeping them apart (frequency separation) is the best answer. If the crossing can't be avoided, how quickly does it happen, and with how much damping? Adding damping helps in every case, because it lowers the peak however you meet it.
:::

```problem
id: resonant-amplification
level: 2
params:
  z: {range: [0.01, 0.05], step: 0.005}
  xs: {range: [0.1, 2.0], step: 0.1}
derived:
  Q: 1 / (2 * z)
  X: xs * Q
prompt: |
  A panel with damping ratio $\zeta = {{z}}$ is driven at exactly its natural frequency by a force that, applied statically, would deflect it by ${{xs}}\,\text{mm}$. What is the steady-state amplitude, in mm?
answer: X
unit: mm
solution: |
  At resonance the amplitude is the static deflection multiplied by the quality factor, $X = x_s/(2\zeta)$. The quality factor here is $Q = 1/(2\times{{z}}) = {{Q:3}}$, so

  $$X = x_s Q = \frac{ {{xs}} }{ 2\times{{z}} } = {{X:3}}\,\text{mm}$$
```

```problem
id: ring-down-record
level: 1
params:
  a0: {range: [3, 8], step: 0.5}
  N: {choice: [8, 10, 12, 15]}
  z0: {range: [0.008, 0.026], step: 0.001}
derived:
  aN: round(a0 * exp(-2 * pi * z0 * N / sqrt(1 - z0 ^ 2)), 2)
  drop: ln(a0 / aN)
  per: drop / N
  z: per / (2 * pi)
  Q: 1 / (2 * z)
prompt: |
  This one is half done, and you finish it.

  A technician taps an equipment shelf with a rubber hammer, and an accelerometer on the shelf records it ringing. One of the peaks reads ${{a0:.1f}}\,g_0$, and the peak ${{N}}$ cycles later reads ${{aN:.2f}}\,g_0$. A pump that will run nearby happens to shake the shelf at just the frequency it rings at. How many times larger will the shaking be than the deflection the same force would cause if it simply pushed and held?

  **First,** every cycle keeps the same fraction of the amplitude, so ${{N}}$ cycles multiply it by that fraction ${{N}}$ times:

  $$(\text{fraction})^{ {{N}} } = \frac{ {{aN:.2f}} }{ {{a0:.1f}} } \qquad\Longrightarrow\qquad \ln(\text{fraction}) = -\frac{1}{ {{N}} }\ln\frac{ {{a0:.1f}} }{ {{aN:.2f}} } \approx -{{per}}$$

  **Second,** the damping is light, so $\sqrt{1-\zeta^2}$ is as good as 1, and the fraction is $e^{-2\pi\zeta}$.

  **Third,** put those two lines together, and then ask what limits the motion when something is driven at its own natural frequency.
answer: Q
tolerance: 0.03
hints:
  - The two lines give $2\pi\zeta \approx {{per}}$.
  - At resonance the spring and the inertia cancel, and the amplitude is $1/(2\zeta)$ times the static deflection.
solution: |
  The first line says the logarithm of the fraction is $-{{per}}$, and the second says it's $-2\pi\zeta$. So

  $$\zeta \approx \frac{ {{per}} }{2\pi} \approx {{z:3}}$$

  Driven at its natural frequency, the shelf has only its damping to hold it back, and the amplitude is $Q$ times the static deflection:

  $$Q = \frac{1}{2\zeta} \approx {{Q:3}}$$

  So one tap with a hammer has told us how the shelf will behave beside a running pump. This is how damping is usually found in practice, because nobody can calculate it from a drawing with any confidence.
```

```problem
id: soft-mount
level: 3
params:
  fd: {range: [18, 30], step: 2}
  K: {choice: [6, 8, 10, 12]}
  n: {range: [4, 6], step: 0.5}
  q: {choice: [0.55, 0.7, 0.8, 1.25, 1.4, 1.6]}
derived:
  f: fd / sqrt(K + 1)
  K1: K + 1
  w: 2 * pi * f
  sag1: 1000 * 9.81 / w ^ 2
  sagn: n * sag1
  s: round(q * sagn)
  room: s - sagn
prompt: |
  The shelf where the guidance computer goes shakes up and down while the engines run, and the computer can't take it. The proposal is to stand the computer on soft rubber mounts. You don't know its mass or the stiffness of the mounts, and you'll find that you don't need them.
steps:
  - ask: |
      The shelf moves up and down as $y = Y\cos\omega t$, and the computer as $x$. What works the mounts is the difference $x - y$, and their damping is small enough to leave out. The shaking is faster than the natural frequency $\omega_n$ of the computer on its mounts. How large is the computer's motion, as a fraction of the shelf's? Write it with $r = \omega/\omega_n$, as a positive number.
    lhs: \frac{X}{Y}
    answer: 1 / (r ^ 2 - 1)
    vars: {r: [1.4, 6]}
    catch:
      - {answer: 1 / (1 - r ^ 2), say: "The equation is right. With r above 1 this comes out negative, because the computer moves opposite to the shelf. The size of the motion is what's wanted."}
      - {answer: 1 / r ^ 2, say: "That's what it tends to when the shaking is very fast. Keep the other term."}
      - {answer: 1 / (r ^ 2 + 1), say: "Check the sign of the inertia term. Differentiate the cosine twice."}
    hints:
      - Newton's second law is $m\ddot x = -k(x - y)$. Move the term with $y$ to the other side and compare it with the driven oscillator in the lesson.
      - A shaking floor acts like a force $kY\cos\omega t$ on the mass.
    solution: |
      Newton's second law for the computer is $m\ddot x = -k(x - y)$, or

      $$m\ddot x + kx = kY\cos\omega t$$

      That's the driven oscillator from the lesson with no damping and with $F_0 = kY$, so its static deflection $F_0/k$ is just $Y$. The response is $1/|1 - r^2|$ times that, and since $r$ is above 1,

      $$\frac{X}{Y} = \frac{1}{r^2 - 1}$$

      Shake it slowly and the computer rides along with the shelf. Shake it at more than $\sqrt2$ times its natural frequency and it moves less than the shelf does.
  - ask: |
      The shelf shakes at ${{fd}}\,\text{Hz}$, and the computer must move at least ${{K}}$ times less than the shelf does. What's the highest natural frequency the computer may have on its mounts?
    answer: f
    unit: Hz
    hints:
      - What does $r$ have to be?
    solution: |
      We need $r^2 - 1$ to be at least ${{K}}$, so $r$ must be at least $\sqrt{ {{K1}} }$, and the natural frequency can be at most

      $$f_n = \frac{ {{fd}} }{\sqrt{ {{K1}} }} \approx {{f:3}}\,\text{Hz}$$
  - ask: |
      You choose mounts that give exactly that frequency. With no weight on them, there'd be ${{s}}\,\text{mm}$ between the underside of the computer and the shelf. The g-load climbs to ${{n}}$ before the engines shut down. How much room is left then? Leave out the vibration itself, take $g_0 = 9.81\,\text{m/s}^2$, and give a negative answer if the computer comes down on the shelf.
    answer: room
    unit: mm
    abs: 0.8
    hints:
      - How far does a spring sag under a weight $mg$? It needs $m/k$, and you know $\omega_n$.
      - At a g-load of $n$ the mounts have to carry $n$ times the weight.
    solution: |
      Under a g-load of $n$ the mounts carry a force $m\,n g_0$, so they're squeezed by $m n g_0/k$. And $m/k$ is $1/\omega_n^2$, which the frequency gives us:

      $$\omega_n = 2\pi \times {{f:4}} \approx {{w:4}}\,\text{rad/s}, \qquad \text{sag} = \frac{n g_0}{\omega_n^2} = \frac{ {{n}} \times 9.81 }{ {{w:4}}^2 } \approx {{sagn:3}} \times 10^{-3}\,\text{m} = {{sagn:3}}\,\text{mm}$$

      The room left is ${{s}} - {{sagn:3}} \approx {{room:.1f}}\,\text{mm}$. If that's negative, the mounts bottom out just when they're needed and the shaking goes straight through.

      Softer mounts keep out more vibration and sag further, and the choice of frequency settles both. If you can't have both, raise the computer or let it shake a little more. Stiffer rubber alone won't do it.
```

```problem
id: sign-off-the-bracket
type: self
level: 3
prompt: |
  A small pump will be bolted to a bracket. It turns at 2,400 revolutions a minute, and because its rotor isn't perfectly balanced it pushes on the bracket with a force that swings between $+15$ and $-15\,\text{N}$, once a turn. Two tests have been made. The bracket carried a steady $600\,\text{N}$ for an hour with no damage. And with the pump bolted on, a tap with a hammer set it ringing at $40\,\text{Hz}$, and ten cycles later the ringing was down to half.

  A colleague writes: "It held 600 newtons and the pump only shakes it with 15. That's a factor of forty. I'm signing it off."

  Write the reply you'd send. Say what the bracket will really feel, with a number, and what you'd have changed.
rubric:
  - Notices that 2,400 rpm is 40 turns a second, which is the frequency the bracket rings at
  - Gets the damping from the tap ($\zeta \approx 0.011$) and so an amplification of about 45, which makes the 15 N act like roughly 700 N, more than was tested
  - Asks for the frequencies to be moved apart (a stiffer bracket, a different speed) by a factor of about 1.3 or more, or for damping, and doesn't just ask for a stronger bracket
solution: |
  Please don't sign it yet. 2,400 revolutions a minute is 40 a second, and 40 Hz is what the bracket rings at with the pump on it. The pump will be driving it at resonance, so a steady-load test doesn't tell us much.

  The tap says how bad it'll be. The ringing halves in ten cycles, so $2\pi\zeta \times 10 = \ln 2$ and $\zeta \approx 0.011$. Driven at its natural frequency the bracket moves $Q = 1/(2\zeta) \approx 45$ times as far as it would under a steady push, so the 15 N strains it like about $45 \times 15 \approx 680\,\text{N}$, first one way and then the other, forty times a second. That's more than the 600 N we tested, and it comes on top of the pump's own weight.

  I'd stiffen the bracket until it rings at 52 Hz or higher, which takes about $1.3^2 \approx 1.7$ times the stiffness. Then $r = 40/52 \approx 0.77$, the amplification drops to about 2.4, and the 15 N acts like some 37 N. I'd rather go stiffer than softer, because with a softer bracket the pump has to pass through the resonance every time it starts and stops. Then I'd tap it again to check.
```

```problem
id: gain-expression
type: expression
level: 2
vars: {r: [0.1, 3], z: [0.02, 1]}
prompt: |
  Write the steady-state amplitude, in units of the static deflection $F_0/k$, for a frequency ratio $r = \omega/\omega_n$ and a damping ratio $\zeta$.
answer: 1 / sqrt((1 - r ^ 2) ^ 2 + (2 * z * r) ^ 2)
answerTex: \frac{1}{\sqrt{(1-r^2)^2 + (2\zeta r)^2}}
symbols: {z: \zeta}
lhs: \frac{X}{F_0/k}
catch:
  - {answer: 1 / ((1 - r ^ 2) ^ 2 + (2 * z * r) ^ 2), say: "That's the square of the ratio. One more step."}
  - {answer: 1 / sqrt((1 - r ^ 2) ^ 2 + (z * r) ^ 2), say: "Check the damping term. What is c in terms of ζ, k and m?"}
solution: |
  Put the steady motion $x = X\cos(\omega t - \delta)$ into $m\ddot x + c\dot x + kx = F_0\cos\omega t$. Picture each cosine as an arrow rotating at $\omega$. The spring and inertia terms lie along the same line, together $(k - m\omega^2)X$, in phase with $x$. The damping term $c\omega X$ is a quarter cycle ahead, at right angles to them. Their sum is the applied force, so by Pythagoras

  $$X^2\big[(k - m\omega^2)^2 + (c\omega)^2\big] = F_0^2$$

  Now divide by $k^2$. Since $\omega_n^2 = k/m$, the first ratio is $m\omega^2/k = r^2$, and since $c = 2\zeta\sqrt{km}$ we have $c/k = 2\zeta/\omega_n$, so the second is $c\omega/k = 2\zeta r$. Taking the square root gives the amplitude in units of $F_0/k$:

  $$\frac{X}{F_0/k} = \frac{1}{\sqrt{(1-r^2)^2 + (2\zeta r)^2}}$$
```

## Slosh and pogo in launch vehicles

Back to the rocket. Liquid with a free surface in a tank is an oscillator with a low frequency (about 0.5 Hz for the tank we sized earlier) and, without baffles, very little damping. If that frequency sits near the bandwidth of the control system, the sloshing liquid, the autopilot and the motion of the whole vehicle can couple into an oscillation that grows. The remedies are the two we've already met. Baffles add damping to the slosh, and the control system is designed with a bandwidth that keeps clear of the slosh frequencies. Slosh has cost real flights. On the second launch of SpaceX's Falcon 1, in 2007, propellant sloshing in the upper stage built up into a roll the control system couldn't hold, and the engine shut down before orbit.

Pogo is the same kind of thing with different parts, and it needs three of them to make a loop. The first is the vehicle's own longitudinal mode, the whole stack stretching and squeezing along its length like a stiff spring. The second is the column of propellant in the feed line. That's an oscillator in its own right: the liquid in the pipe is the mass, and the springiness comes from the line's compliance, its walls and any gas in it giving a little under pressure. The third is the engine.

Follow a disturbance around. A small wobble in thrust shakes the structure. The structure's motion squeezes and releases the propellant column, so the pressure at the pump inlet rises and falls. The flow through the pump rises and falls with it, so the engine gets more propellant, then less, and the thrust wobbles again. The figure draws the loop. If what comes back around is bigger than what the damping removes on the way, each trip around makes the wobble larger, and that's pogo: a resonance with feedback driving it.

::figure[Pogo as a loop: each element drives the next, and the thrust shakes the structure again. The accumulator breaks the match in frequency and adds damping.]{src="figures/oscillations-pogo-loop.svg" alt="Three boxes in a loop: structure, feed line and pump, engine. Vibration changes the pump inlet pressure, the flow to the engine pulses, and the thrust pulses shake the vehicle. An accumulator hangs on the feed line."}

The loop only closes strongly when the structure and the feed line resonate near the same frequency, because that's where each of them amplifies by its $Q = 1/(2\zeta)$, and for lightly damped parts with $\zeta$ of a percent or two that's a factor of 25 to 50. So the usual fix is to detune it, to pull the two frequencies apart. An accumulator, a gas-filled volume hung on the feed line, makes the line much springier, which lowers its frequency away from the structure's, and it adds damping as well. The Space Shuttle's main engines used one. The [vibrations and modes](lesson:vibrations-modes) lesson looks at the structural side of this, and the [forced response](lesson:forced-response) lesson shows in full why damping and detuning work.

:::rule[Design practice]
Keep frequencies apart. A vehicle's structural and feed-system modes should be separated from each other and from the sources of forcing (engine, aerodynamics, control) by a factor of order 1.3 or more where possible, with damping added where separation is not possible. Frequencies move as mass and stiffness change during flight, so the check has to cover the whole burn and not one instant.
:::

```problem
id: pogo-sweep
level: 3
params:
  m0: {range: [300, 600], step: 50}
  f0: {range: [3, 5], step: 0.5}
  ratio: {range: [1.2, 1.6], step: 0.1}
derived:
  ff: f0 * ratio
  m: m0 / ratio ^ 2
  burned: m0 - m
prompt: |
  Model a vehicle's first longitudinal mode as a mass on a spring of fixed stiffness. At the liftoff mass of ${{m0}}\,\text{t}$ its frequency is ${{f0}}\,\text{Hz}$. The engine's feed-line resonance is at a fixed ${{ff}}\,\text{Hz}$. As propellant burns, the structural frequency rises. At what vehicle mass, in metric tons, do the two frequencies coincide? (The model is crude, since real modes depend on how the propellant is distributed.)
answer: m
unit: t
hints:
  - At fixed stiffness the frequency scales as $m^{-1/2}$.
solution: |
  A mass on a spring has $\omega_n = \sqrt{k/m}$, and with $k$ fixed that means $f \propto m^{-1/2}$: lighter vehicle, higher frequency. So the ratio of the frequencies is the square root of the inverse ratio of the masses, $f_\text{feed}/f_0 = \sqrt{m_0/m}$. Square both sides and solve for $m$:

  $$m = m_0\left(\frac{f_0}{f_\text{feed}}\right)^2 = {{m0}}\times\left(\frac{ {{f0}} }{ {{ff}} }\right)^2 = {{m:4}}\,\text{t}$$

  So the vehicle passes through resonance after burning ${{burned:3}}\,\text{t}$ of propellant. Changing the structure to avoid that would be very expensive; detuning the feed line (changing $f_\text{feed}$) is far cheaper.
```

```problem
id: find-the-slosher
level: 3
cases:
  - {w: 1, yes: 1, end: "The frequency followed the square root of the g-load, so the thing that sways has gravity for a spring, and that's a liquid."}
  - {w: 2, yes: 1, end: "The frequency followed the square root of the g-load, so the thing that sways has gravity for a spring, and that's a liquid."}
  - {w: 3, yes: 1, end: "The frequency followed the square root of the g-load, so the thing that sways has gravity for a spring, and that's a liquid."}
  - {w: 1, yes: 0, end: "The frequency went up a little while the g-load fell a long way, so gravity isn't the spring here. It fits a structure that keeps its stiffness and gets lighter, and that's the body of the rocket bending. Baffles would have been wasted in any of the tanks."}
  - {w: 2, yes: 0, end: "The frequency went up a little while the g-load fell a long way, so gravity isn't the spring here. It fits a structure that keeps its stiffness and gets lighter, and that's the body of the rocket bending. Baffles would have been wasted in any of the tanks."}
  - {w: 3, yes: 0, end: "The frequency went up a little while the g-load fell a long way, so gravity isn't the spring here. It fits a structure that keeps its stiffness and gets lighter, and that's the body of the rocket bending. Baffles would have been wasted in any of the tanks."}
params:
  Ra: {choice: [1.0, 1.1, 1.2]}
  Rb: {choice: [1.7, 1.8, 1.9]}
  Rc: {choice: [2.5, 2.6, 2.7]}
  n1: {range: [1.9, 2.3], step: 0.1}
  thr: {choice: [0.66, 0.7, 0.74]}
  M1: {range: [380, 460], step: 20}
derived:
  M2: round(M1 * 0.95)
  n2: round(n1 * thr, 2)
  R: if(w == 1, Ra, if(w == 2, Rb, Rc))
  f1: round(sqrt(1.841 * n1 * 9.81 / R) / (2 * pi), 2)
  sl: sqrt(n2 / n1)
  st: sqrt(M1 / M2)
  f2: round(f1 * if(yes == 1, sl, st), 2)
  ratio: f2 / f1
  Rf: 1.841 * n1 * 9.81 / (2 * pi * f1) ^ 2
  ans: yes * R
prompt: |
  Partway through a first-stage burn the gyros picked up a slow swaying that nobody had predicted. It was still there after the engines were throttled down to ease the push of the air on the rocket. These are the readings a few seconds before the throttling and a few seconds after.

  | | Before | After |
  |:--|:--:|:--:|
  | G-load | ${{n1:.2f}}$ | ${{n2:.2f}}$ |
  | Mass of the rocket | ${{M1}}\,\text{t}$ | ${{M2}}\,\text{t}$ |
  | Frequency of the swaying | ${{f1:.2f}}\,\text{Hz}$ | ${{f2:.2f}}\,\text{Hz}$ |

  The rocket has three tanks, all of them round and all filled at that moment to more than their own diameter. Their radii are ${{Ra:.1f}}$, ${{Rb:.1f}}$ and ${{Rc:.1f}}\,\text{m}$. The one other thing that could sway this slowly is the body of the rocket itself, which bends a little.

  Somebody is about to order baffles. For which tank? Answer with its radius in meters, or with 0 if none of the tanks is to blame.
answer: ans
unit: m
abs: 0.2
hints:
  - Two columns are given and not one. If liquid were sloshing, what should its frequency have done when the g-load dropped?
  - For a deep tank $\omega_n^2 = 1.841\,g_\text{eff}/R$.
solution: |
  A single frequency could belong to anything. What tells the suspects apart is how they answer to the throttling. Slosh has the effective gravity for its spring, so its frequency goes as $\sqrt{n}$ and should have changed by a factor $\sqrt{ {{n2:.2f}}/{{n1:.2f}} } \approx {{sl:3}}$. A bending body keeps its stiffness and loses a little mass, so its frequency should have gone up by a factor of about $\sqrt{ {{M1}}/{{M2}} } \approx {{st:4}}$. The record says

  $$\frac{ {{f2:.2f}} }{ {{f1:.2f}} } \approx {{ratio:3}}$$

  {{end}}

  If you put the first column into $\omega_n^2 = 1.841\,g_\text{eff}/R$ you get

  $$R = \frac{1.841 \times {{n1:.2f}} \times 9.81}{(2\pi \times {{f1:.2f}})^2} \approx {{Rf:3}}\,\text{m}$$

  which matches one of the tanks whether or not a tank is to blame, so do the comparison first. The answer is {{ans}}.
```

```problem
id: more-give-in-the-line
level: 3
params:
  fs: {range: [4, 6], step: 0.2}
  rise: {range: [1.4, 1.8], step: 0.1}
  u: {choice: [1.1, 1.2, 1.3]}
  a: {choice: [0.3, 0.35, 0.4, 0.5, 0.6, 0.7]}
derived:
  fe: round(fs * rise, 1)
  fl: round(fs * u, 1)
  top: fs / 1.3
  soft: (fl / top) ^ 2
  extra: soft - 1
  raw: extra / a
  num: ceil(raw)
  off: raw - floor(raw)
  fnew: fl / sqrt(1 + num * a)
require: [off > 0.12, off < 0.9, num >= 2]
prompt: |
  A stage stretches and squeezes along its length at ${{fs:.1f}}\,\text{Hz}$ when it lifts off, and the frequency climbs to ${{fe:.1f}}\,\text{Hz}$ by the end of the burn as the tanks empty. Its oxygen feed line has a resonance of its own at ${{fl:.1f}}\,\text{Hz}$, which stays put: the liquid in the pipe is the mass, and the spring is the small amount by which the pipe swells when the pressure rises.

  The rule in your office is that these two frequencies must be a factor of 1.3 apart or more at every moment of the burn. What you have to work with is a shelf of small gas-filled accumulators. Hang one on the line and, for the same rise in pressure, it takes in ${{a}}$ times as much liquid as the swelling of the pipe does. How many do you need?
answer: num
unit: accumulators
abs: 0.01
hints:
  - Does an accumulator raise the line's frequency or lower it? So on which side of the stage's frequency must the line end up, and at which moment of the burn is that hardest?
  - With $N$ accumulators the line gives $1 + {{a}}N$ times as much as before, so its spring is that many times softer.
solution: |
  First, which way can we go? An accumulator lets the line give more, so the spring gets softer and the frequency drops. That means the line has to end up *below* the stage's frequency, by a factor of 1.3, all through the burn. The stage's frequency is lowest at liftoff, so that's the moment that decides it, and the line must come down to

  $$\frac{ {{fs:.1f}} }{1.3} \approx {{top:3}}\,\text{Hz}$$

  The liquid's mass doesn't change, so the frequency goes as the square root of the stiffness. To bring ${{fl:.1f}}\,\text{Hz}$ down to that, the spring must be softer by

  $$\left(\frac{ {{fl:.1f}} \times 1.3}{ {{fs:.1f}} }\right)^2 \approx {{soft:3}}$$

  Each accumulator adds ${{a}}$ of the line's own give, so we need $1 + {{a}}N$ to be at least ${{soft:3}}$, or $N \ge {{raw:3}}$. That's ${{num}}$ accumulators, and they put the line at about ${{fnew:3}}\,\text{Hz}$.

  The ${{fe:.1f}}\,\text{Hz}$ at the end of the burn never came into it. Once the line is safely below the stage at liftoff, the gap only widens.
```

```problem
id: resonance-explain
type: self
level: 2
prompt: |
  In three or four sentences, explain why a small, repeated force can produce a large oscillation, and name two things an engineer can do to prevent a resonance from damaging a vehicle.
rubric:
  - The drive is timed with the natural motion so that each push adds energy; the amplitude grows until damping removes energy as fast as it is supplied (amplification $Q = 1/2\zeta$)
  - A remedy that adds damping (baffles, dampers, accumulators, damped joints)
  - A remedy that separates frequencies (changing stiffness or mass, detuning a feed line, avoiding the forcing frequency)
solution: |
  Near the natural frequency the force is in step with the motion, so every push does positive work on the mass and adds energy. The amplitude keeps growing until the energy the damping removes each cycle equals what the drive puts in. For a lightly damped system that happens at $Q = 1/(2\zeta)$ times the static deflection, which can be tens of times larger. To prevent it, an engineer can add damping (baffles in tanks, damped mounts) or move the frequencies apart (stiffening or lightening the structure, detuning the feed line with an accumulator, keeping the control bandwidth away from the slosh frequencies).
```

:::recap
- A linear restoring force gives simple harmonic motion at $\omega_n = \sqrt{k/m}$, independent of the amplitude. A pendulum has $\omega_n = \sqrt{g/L}$, and slosh frequencies go as the square root of the effective gravity.
- The damping ratio $\zeta = c/(2\sqrt{km})$ sets the rate of decay; structures typically have $\zeta$ between about $0.005$ and $0.05$.
- Driven at $\omega_n$, the amplitude is $Q = 1/(2\zeta)$ times the static deflection. Far above $\omega_n$ the response is small.
- Slosh and pogo are resonances within the vehicle, and they are controlled by damping and by separating frequencies.
:::
