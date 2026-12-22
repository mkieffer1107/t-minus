---
id: vibrations-modes
title: Vibration, Modes and Pogo
summary: How a launch vehicle shakes, from its bending modes and sloshing propellant to the noise of liftoff and pogo, the loop in which engine and structure drive each other.
minutes: 44
prereqs:
  - forced-response
  - beams-bending
exercises:
  - forced-response
  - oscillations
objectives:
  - Describe the mode shapes and natural frequencies of a slender vehicle
  - Explain why modes must be kept away from control and engine frequencies
  - Explain the pogo feedback loop and how accumulators suppress it
  - Describe slosh and the random-vibration and acoustic environments
terms:
  - mode-shape
  - bending-mode
  - pogo-oscillation
  - propellant-slosh
  - acoustic-load
  - random-vibration
  - slosh-baffle
notes: "Free-free beam first bending mode f1 ∝ sqrt(EI/(m L³)). Saturn V pogo story (Apollo 6, 13). Flex modes
  appear in the TVC lesson as notch-filter targets. Widget: animate first three bending modes of a free-free
  beam with frequency readouts as stiffness/length change."
---

In April 1970, partway through the second-stage burn of Apollo 13, the center engine of the Saturn V's second stage shut itself down about two minutes early. Nothing was wrong with the engine. The vehicle had started to shake along its length, the shaking made the thrust pulse, the pulsing thrust shook the vehicle harder, and around it went until a safety sensor tripped and cut the engine off. The four outer engines burned longer to make up the lost speed, and the mission went on to a different kind of trouble two days later.

That loop is called pogo, and it's what can happen because a rocket isn't a rigid body. It's a long, springy tube, mostly full of liquid, and it vibrates: it bends from side to side, it stretches and shortens along its length, and the liquid in its tanks rocks back and forth. Each of those motions has a frequency of its own, and each makes trouble when something else on the vehicle works at the same frequency. So first we need the frequencies.

## Every structure vibrates

A mass on a spring has one natural frequency, $\omega = \sqrt{k/m}$, which we found in the [oscillations lesson](lesson:oscillations).

A beam is different, because it has mass and springiness at every point along its length, and there's more than one way for it to move. It can bow in a single arc, or in an S, or in three humps, and each of these shapes swings back and forth at a frequency of its own, the wigglier ones faster. Each such shape is called a [[mode-shape]], and each one behaves like a mass on a spring of its own. So a beam has a whole ladder of natural frequencies where the mass on a spring had one.

A launch vehicle in flight is very nearly a free beam, since nothing is holding it up there. What we'd like is the equation its sideways bending obeys, and we already have all the pieces. Let $y(x,t)$ be the sideways displacement of the beam at a distance $x$ along it, and let $\mu = m/L$ be its mass per meter of length.

From the [beams lesson](lesson:beams-bending) we know that the bending moment is set by how sharply the beam is curved, $\kappa = M/(EI)$, and for a gentle bow the curvature $\kappa$ is just the second derivative of the shape. So

$$M = EI\,\frac{\partial^2 y}{\partial x^2}$$

We also know that the shear force is the slope of the moment, $V = \partial M/\partial x$.

Now cut out a thin slice of the beam, of length $dx$. Its mass is $\mu\,dx$. What pushes it sideways? Only the shear forces on its two cut faces, and they point opposite ways, so all that's left over is the difference between them. That difference is $(\partial V/\partial x)\,dx$, and putting in $V$ and then $M$ from above,

$$\frac{\partial V}{\partial x}\,dx = \frac{\partial^2 M}{\partial x^2}\,dx = EI\,\frac{\partial^4 y}{\partial x^4}\,dx$$

That's its size. Which way does it push? A bent beam springs back toward straight, so the force has to oppose the bow. Try it on a simple bow, $y = \sin kx$. Differentiate four times and you get $k^4\sin kx$, which has the same sign as $y$ itself. A force that points back toward $y = 0$ has the opposite sign to $y$, so it has to be minus this. Now Newton's second law for the slice, mass times acceleration equals force, reads

$$\mu\,dx\,\frac{\partial^2 y}{\partial t^2} = -EI\,\frac{\partial^4 y}{\partial x^4}\,dx$$

Cancel the $dx$ and bring everything to one side:

$$EI\,\frac{\partial^4 y}{\partial x^4} + \mu\,\frac{\partial^2 y}{\partial t^2} = 0$$

This is the Euler–Bernoulli beam equation. Four derivatives in space looks like a lot, but we've seen where each pair comes from: two take us from the shape to the moment, and two more take us from the moment to the net force on a slice. A [[bending-mode]] is a solution of this equation in which the whole beam swings in a single shape, every point going back and forth together at one frequency.

## The ladder of frequencies

Before solving anything, let's see how much we can get for nothing. What could the frequency of a mode depend on? Only the stiffness $EI$, the mass $m$ and the length $L$, because those are the only things in the problem. The stiffness has units of N·m², which is kg·m³/s². Divide it by $mL^3$, in kg·m³, and what's left is 1/s². So

$$\sqrt{\frac{EI}{mL^3}}$$

has units of 1/s, and it's the only combination of the three that does. Every mode frequency has to be a pure number times this. The numbers are all that the real calculation can add, and they come from what happens at the ends of the beam. If you'd like to see how, open the box.

:::derivation[Where the mode frequencies come from]
We're after a standing wave, a fixed shape $\phi(x)$ that swings back and forth in time, so we try $y(x,t) = \phi(x)\cos\omega t$. Two time derivatives of $\cos\omega t$ give $-\omega^2\cos\omega t$, and the beam equation becomes

$$EI\,\phi''''\cos\omega t - \mu\,\omega^2\,\phi\cos\omega t = 0$$

The cosine cancels and leaves an equation for the shape alone, $EI\,\phi'''' = \mu\,\omega^2\,\phi$. Divide by $EI$ and give the constant a name:

$$\phi'''' = \beta^4\phi,\qquad \beta^4 = \frac{\mu\,\omega^2}{EI}$$

So we need functions that come back to themselves after four derivatives, with a factor $\beta^4$. There are four of them: $\sin\beta x$ and $\cos\beta x$, and also $\sinh\beta x$ and $\cosh\beta x$. The general solution is a combination of the four, with four constants to find.

The ends supply the conditions. A free end has nothing attached to it, so it carries no bending moment and no shear force, and since $M \propto \phi''$ and $V \propto \phi'''$ that means $\phi'' = \phi''' = 0$ at both ends. That's four conditions on four constants, and all of them have zero on the right-hand side, so the obvious solution is that every constant is zero and the beam doesn't move. As with [eigenvalues](lesson:eigenvalues), a nonzero solution exists only for special values of $\beta$, the ones that make the determinant of the four equations zero, and multiplied out that says

$$\cos(\beta L)\,\cosh(\beta L) = 1$$

I don't know a way to solve this by hand. Its roots are found numerically, and they are $\beta L = 4.730,\ 7.853,\ 10.996,\ \dots$ (the later ones approach $(n+\tfrac12)\pi$).

Each root gives a frequency. Solve the definition of $\beta$ for $\omega$ and you get $\omega = \beta^2\sqrt{EI/\mu}$. To put it in terms of the whole beam, write $\beta^2 = (\beta L)^2/L^2$ and $\mu = m/L$:

$$\omega = \frac{(\beta L)^2}{L^2}\sqrt{\frac{EI\,L}{m}} = (\beta L)^2\sqrt{\frac{EI}{mL^3}}$$

which is the combination we predicted, times a pure number. Dividing by $2\pi$ turns $\omega$ into a frequency in hertz.

There's one more root, $\beta L = 0$. It gives the two rigid-body "modes", a sideways translation and a rotation, with zero frequency. They aren't vibrations at all. They describe the vehicle flying along as a whole.
:::

So the pure numbers are $(\beta_n L)^2/2\pi$, where the $\beta_n L$ are the roots 4.730, 7.853, 10.996 that the free ends pick out. For the first mode that's $4.730^2/2\pi = 3.56$, and the whole result is short enough to remember:

:::key[Bending frequencies of a free–free beam]
$$\begin{aligned} f_n &= \frac{(\beta_n L)^2}{2\pi}\sqrt{\frac{EI}{m L^3}} \\ f_1 &= 3.56\sqrt{\frac{EI}{m L^3}} \end{aligned}$$

with $f_2 = 2.76\,f_1$ and $f_3 = 5.40\,f_1$. A stiffer beam (larger $EI$) vibrates faster. A heavier one (larger $m$) or a longer one (larger $L$) vibrates more slowly, as $m^{-1/2}$ and $L^{-3/2}$.
:::

Mode 1 has two nodes (points that don't move at all), mode 2 has three, and so on up the ladder. The figure plays the first three modes. Try taking mass off and watch what the frequencies do.

::widget{name="bending-modes"}

```problem
id: mode-n-freq
level: 1
params:
  f1: {range: [0.5, 3.0], step: 0.1}
  n: {choice: [2, 3]}
derived:
  lam: if(n == 2, 7.853204624, 10.99560784)
  fn: f1 * (lam / 4.730040745)^2
prompt: |
  The first bending mode of a free–free beam is at ${{f1}}\,\text{Hz}$. The roots for modes 1, 2 and 3 are $\beta_nL = 4.730,\ 7.853,\ 10.996$. What is the frequency of mode ${{n}}$, in Hz?
answer: fn
unit: Hz
hints:
  - $f_n \propto (\beta_n L)^2$.
solution: |
  Everything in $f_n$ except the root is the same for every mode, and the root comes in squared. So take the ratio of the two roots and square it:

  $$f_{ {{n}} } = f_1\left(\frac{\beta_{ {{n}} }L}{\beta_1 L}\right)^2 = {{f1}}\times\left(\frac{ {{lam:.3f}} }{4.730}\right)^2 \approx {{fn:3}}\ \text{Hz}$$
```

```problem
id: stretch-scaling
type: expression
level: 2
vars: {f0: [0.3, 3], s: [1.1, 3]}
prompt: |
  A vehicle's first bending frequency is `f0`. It's stretched in length by a factor `s`, while its mass, its stiffness $EI$ and its uniform shape stay the same. Write the new frequency.
answer: f0 * s^(-1.5)
answerTex: f_0\,s^{-3/2}
solution: |
  We have $f_1 \propto \sqrt{EI/(mL^3)}$. Here $EI$ and $m$ don't change, so only the $L^3$ under the square root matters, and the frequency goes as $L^{-3/2}$. Replacing $L$ by $sL$ gives

  $$f = f_0\,s^{-3/2}$$

  Try a number: stretching a rocket by 30% lowers its first bending mode by about 33%. In practice a stretch also adds mass, so the drop is larger still, and that's why a stretched version of a vehicle needs its control filters redesigned.
```

## How fast a rocket bends

Let's put a real vehicle in, something the size of a Falcon 9. I'm going to treat it as a uniform tube, which it isn't, and we'll come back to how much that costs us.

Take the radius as $r = 1.83\,\text{m}$ and the skin as aluminum–lithium, with $E = 76\,\text{GPa}$ and an effective thickness of $t = 5\,\text{mm}$. For a thin-walled tube the second moment of area is $I = \pi r^3 t$, so

$$EI = E\,\pi r^3 t = 76\times10^9\times\pi\times1.83^3\times0.005 = 7.3\times10^9\,\text{N·m}^2 = 7.3\,\text{GN·m}^2$$

The vehicle is $L = 70\,\text{m}$ long and has a mass of $549\,\text{t}$ at liftoff. Before we calculate, make a guess: does something that big wobble ten times a second, or once?

$$f_1 = 3.56\sqrt{\frac{7.3\times10^9}{(549\times10^3)(70^3)}} = 0.70\,\text{Hz}$$

Less than once a second. Now let the first stage burn its $411\,\text{t}$ of propellant. At burnout the stack has a mass of about $138\,\text{t}$, the stiffness hasn't changed, and since $f_1 \propto m^{-1/2}$ the frequency has gone up to $0.70\sqrt{549/138} = 1.4\,\text{Hz}$.

How far should we trust these? A real rocket isn't a uniform tube. It has a heavy upper stage at the top and engines at the bottom, and its shell has stringers and rings that add stiffness, so when the actual number matters it comes from a finite-element model. What I'd take from our estimate is the size, since long, slender launch vehicles typically have a first bending mode of the order of one to a few hertz, and the trend: the frequency climbs through the burn as the mass falls.

:::think
The first bending frequency of a vehicle is about 1 Hz. Its flight computer measures pitch with a gyro and steers by gimbaling the engines. Why might a 1 Hz mode be a problem for the control loop, and what could be done about it?

---

The gyro is bolted to the body at one point, and what it measures is which way the body is pointing there, the local slope of the beam. When the vehicle bends, that slope rocks back and forth at $f_1$ even if the vehicle as a whole is pointing exactly where it should. The controller can't tell the difference. It sees an attitude error and gimbals the engine to correct it. But swinging the engine sideways is just what drives the bending, so if the timing is wrong the loop is unstable, and on each cycle the engine pumps the bending up a little further.

There are three things you can do. You can keep the mode well above the bandwidth of the attitude loop, which is a fraction of a hertz or so, and a separation of several times is wanted. You can mount the sensor where the slope of the mode is small, which for mode 1 is near the middle of the vehicle. And you can add a notch filter to the controller, which removes the mode's frequency from what the gyro reports. The frequency moves as propellant burns, as we've just seen, so the filter has to follow it. The [thrust vector control lesson](lesson:tvc-control) designs that filter.
:::

```problem
id: f1-bending
level: 1
quick: true
params:
  EI: {range: [3, 30], step: 1}
  m: {range: [80, 600], step: 20}
  L: {range: [30, 100], step: 5}
derived:
  f1: 4.730040745^2 / (2 * pi) * sqrt(EI * 1e9 / (m * 1000 * L^3))
prompt: |
  A launch vehicle in flight is a free–free beam of length ${{L}}\,\text{m}$ and mass ${{m}}\,\text{t}$, with an effective bending stiffness $EI = {{EI}}\,\text{GN·m}^2$. Treat it as uniform. What is its first bending frequency, in Hz?
answer: f1
unit: Hz
hints:
  - $f_1 = \dfrac{(4.730)^2}{2\pi}\sqrt{\dfrac{EI}{mL^3}} \approx 3.56\sqrt{\dfrac{EI}{mL^3}}$, in SI units.
solution: |
  Put everything in SI units first: the stiffness in N·m² (so GN·m² times $10^9$) and the mass in kilograms (t times $10^3$). Then it's the first-mode formula as it stands:

  $$f_1 = 3.56\sqrt{\frac{ {{EI}}\times10^9 }{ ({{m}}\times10^3)({{L}})^3 }} \approx {{f1:3}}\ \text{Hz}$$
```

```problem
id: f1-flight
level: 2
params:
  m0: {range: [400, 600], step: 25}
  mf: {range: [100, 250], step: 10}
  f0: {range: [0.5, 1.5], step: 0.1}
derived:
  ratio: sqrt(m0 / mf)
  ff: f0 * ratio
prompt: |
  A vehicle's first bending mode is at ${{f0}}\,\text{Hz}$ at liftoff, when its mass is ${{m0}}\,\text{t}$. Assume the stiffness and the length don't change, and treat the vehicle as uniform. What is the first bending frequency near the end of the burn, when the mass has fallen to ${{mf}}\,\text{t}$, in Hz?
answer: ff
unit: Hz
hints:
  - $f_1 \propto m^{-1/2}$ when $EI$ and $L$ are fixed.
solution: |
  With $EI$ and $L$ fixed, the frequency goes as $m^{-1/2}$, so we only need the ratio of the two masses. The vehicle is lighter at the end, so we expect the frequency to be higher:

  $$\frac{f_f}{f_0} = \sqrt{\frac{m_0}{m_f}} = \sqrt{\frac{ {{m0}} }{ {{mf}} }} = {{ratio:4}}$$

  $$f_f = {{f0}}\times{{ratio:4}} \approx {{ff:3}}\ \text{Hz}$$

  So the mode rises through the flight, and on the way up it may cross other frequencies, such as a slosh mode or a mode of the payload.
```

## Slosh: the liquid as a pendulum

So far we've treated the propellant as dead weight riding along in the tube. It isn't. A tank that's mostly liquid has a free surface, and the surface can tip and rock from side to side, the way coffee does in a cup you're carrying.

What brings the surface back to level? In the cup it's gravity. In a rocket it's whatever presses the liquid toward the bottom of the tank, and that is gravity and the vehicle's own acceleration together. So [[propellant-slosh]] is a pendulum whose "gravity" is the axial acceleration $n g_0$, where $n$ is the load factor, and not the Earth's $g$. In free fall, with the engines off, nothing restores the liquid at all, and it wanders wherever it likes.

For a cylindrical tank of radius $R$ filled to a depth $h$, the linear theory of waves gives the frequency of the first slosh mode as

$$\omega^2 = \frac{1.841\,g_{ax}}{R}\tanh\!\left(\frac{1.841\,h}{R}\right)$$

where $g_{ax} = n g_0$. I'm not going to derive this one. The 1.841 is the first root of the derivative of a Bessel function, and Bessel functions are beyond this course. All we need to know about them is that one is the shape of the lowest wave that fits in a round tank, as a sine is the shape that fits between two flat walls.

But we can check that the formula makes sense. Take a deep tank first, where the $\tanh$ is close to one (that's true once $h \gtrsim R$). Then the formula reads

$$\omega^2 = \frac{g_{ax}}{R/1.841}$$

and that is $\omega^2 = g/\ell$, the frequency of a pendulum, with a length $\ell = R/1.841$. So the liquid rocks like a pendulum a little over half the tank's radius long, swinging in the effective gravity, and that's what the figure draws. A wider tank makes a longer pendulum and a slower slosh, and a harder acceleration makes a faster one. As for the $\tanh$, it's less than one when the liquid is shallow, so it lowers the frequency, as it should, because waves in shallow water are slower than waves in deep water.

::figure[Slosh as a pendulum. The tilting surface of the liquid in a deep tank of radius R moves like a pendulum about half the radius long, drawn here to the same scale, swinging in the effective gravity of the vehicle's acceleration.]{src="figures/vibrations-modes-slosh.svg" alt="Left: a cylindrical tank of radius R, partly full, with the free surface of the liquid tilted as it sloshes. The restoring force is the effective gravity n times g zero produced by the vehicle's acceleration. Right: the equivalent pendulum, of length about R divided by 1.84, swinging in that same effective gravity."}

Now numbers, for the same vehicle as before. At liftoff $n = 1.41$, so $g_{ax} = 1.41\times9.807 = 13.8\,\text{m/s}^2$, and the tank radius is $R = 1.83\,\text{m}$:

$$\begin{aligned} \omega^2 &= \frac{1.841\times13.8}{1.83} = 13.9\,\text{s}^{-2} \\ \omega &= 3.7\,\text{rad/s} \\ f &= \frac{\omega}{2\pi} = 0.59\,\text{Hz} \end{aligned}$$

That's slow. It's about where we found the first bending mode at liftoff, and it's close to the bandwidth of the control loop, which is the last place we want it. In a deep tank only the liquid near the surface really takes part in the sloshing, but in a tank this size that's still several metric tons of it, and as it rocks it pushes sideways on the tank wall, so the attitude control feels it. And where a structural mode loses a fair amount of energy on every cycle, a liquid rocking in a smooth-walled tank loses very little, so slosh can be very lightly damped and keeps going once it has started.

What's done about it is a [[slosh-baffle]], a set of rings fixed to the inside of the tank wall. When the liquid moves sideways it has to squeeze past them, and that turns the energy of the slosh into turbulence. Baffles raise the damping from a fraction of a percent to several percent. They don't hold the frequency still, though. It depends on the fill level and on $n$, and both change all through the flight, so slosh, like the bending mode, is a moving target.

```problem
id: slosh-freq
level: 2
params:
  R: {range: [0.6, 4.5], step: 0.1}
  n: {range: [1.0, 4.0], step: 0.25}
derived:
  w2: 1.841 * n * g0 / R
  w: sqrt(w2)
  f: w / (2 * pi)
prompt: |
  A deep cylindrical propellant tank of radius ${{R}}\,\text{m}$ rides on a vehicle whose axial load factor is $n = {{n}}$. Use $\omega^2 = 1.841\,g_{ax}/R$ for a deep tank. What is the first slosh frequency, in Hz?
answer: f
unit: Hz
hints:
  - The effective gravity is $g_{ax} = n g_0$. The formula gives $\omega$ in rad/s, so finish with $f = \omega/2\pi$.
solution: |
  The liquid's "gravity" is the acceleration the vehicle feels, $g_{ax} = n g_0$. Put that in the deep-tank formula and take the square root:

  $$\omega = \sqrt{\frac{1.841\,g_{ax}}{R}} = \sqrt{\frac{1.841\,({{n}})(9.807)}{ {{R}} }} \approx {{w:4}}\ \text{rad/s}$$

  That's in radians per second. Divide by $2\pi$ for hertz:

  $$f = \frac{\omega}{2\pi} = \frac{ {{w:4}} }{2\pi} \approx {{f:3}}\ \text{Hz}$$

  The slosh frequency goes as the square root of the acceleration, so it climbs as the vehicle gets lighter and accelerates harder.
```

## Pogo: coupling between structure and engine

Now back to Apollo 13 and the engine that shut itself down. The bending modes and the slosh are sideways motions. This one runs along the length of the vehicle, and it goes around a loop with four links:

1. The vehicle's structure vibrates along its axis. The stack is a spring in that direction too, and it shortens and lengthens at frequencies of the order of 5 to 20 Hz.
2. That motion shakes the propellant in the feedline, the long pipe from the tank down to the engine, so the pressure at the pump inlet goes up and down.
3. The pressure at the inlet changes how much propellant flows into the engine, and with the flow goes the thrust.
4. The thrust, now pulsing at the structure's own frequency, pushes on the structure again, in step with its motion.

The figure draws the loop.

::figure[The pogo loop. Each link passes the oscillation on to the next; if the thrust returns to the structure in step with its motion and strongly enough, the oscillation grows. An accumulator on the feedline breaks the loop.]{src="figures/vibrations-modes-pogo-loop.svg" alt="The pogo feedback loop. The structure vibrates along its axis; the vibration shakes the propellant in the feedline, so the pressure at the pump inlet oscillates; that changes the flow into the engine and the thrust; the oscillating thrust pushes on the structure in step with its motion, closing the loop. An accumulator, a cushion of gas on the feedline, detunes and damps the line and breaks the loop."}

Whether this matters depends on how the push comes back. If it arrives in step with the motion, and it's strong enough, then each cycle is a little larger than the one before, and the oscillation grows. You've heard the same thing happen when a microphone is held too close to its own loudspeaker and the system howls.

This is [[pogo-oscillation]]. It looks like the resonance of the [forced response lesson](lesson:forced-response), but it isn't quite the same thing. There, something outside pushed on the system at a frequency of its own choosing, and the response was large when that frequency sat near the natural one. Here nothing outside is pushing. The forcing is produced by the response itself, so the vehicle drives its own vibration, always at its own natural frequency.

The Titan II, Apollo 6 and Apollo 13 all suffered from it, and it's a standing item in the design review of every liquid-propellant vehicle.

:::note
Pogo involves the axial mode, which has a much higher frequency than the first bending mode, because a stack is far stiffer in compression than in bending. The mode, the frequency band and the cure are all different.
:::

## Breaking the loop

To cure pogo we have to break the feedback somewhere, and the feedline is the link that's easiest to get at. The liquid in the line has a natural frequency of its own, and the loop is at its worst when that frequency sits near the structure's. So the cure is to move the line's frequency well away from the structural mode, and to add some damping while we're at it.

The standard hardware is an accumulator, a volume of gas attached to the feedline near the pump. Liquid is nearly incompressible and gas is soft, so the gas becomes the spring of the system, and the liquid in the line is the mass that bounces on it. Let's work out the frequency of that bounce, since it's a mass on a spring and we know $\omega^2 = k/m$.

Say the line has length $l$ and cross-section $A$, and the gas has volume $V$, pressure $p$ and heat-capacity ratio $\gamma$. The liquid in the line is a slug of mass

$$m = \rho\,l\,A$$

For the spring constant we push the slug a distance $x$ toward the accumulator and ask what force pushes back. The slug squeezes the gas volume by $Ax$. The squeeze is quick, with no time for heat to leak away, so it's adiabatic, and a quick compression raises the pressure of a gas by $\gamma p$ times the fractional change in its volume:

$$\Delta p = \gamma p\,\frac{Ax}{V}$$

That extra pressure acts on the area $A$ of the slug and pushes it back with a force

$$F = \Delta p\,A = \frac{\gamma p A^2}{V}\,x$$

A force proportional to the displacement is a spring, and its constant is $k = \gamma p A^2/V$. So

$$\omega^2 = \frac km = \frac{\gamma p A^2}{V}\cdot\frac{1}{\rho\,l\,A} = \frac{\gamma p\,A}{\rho\,l\,V}$$

People who work on feed systems write this in a slightly different way, with one name for the liquid's part and one for the gas's:

$$\begin{aligned} \text{inertance }I_f &= \frac{\rho\,l}{A} \\ \text{compliance }C &= \frac{V}{\gamma p} \\ \omega &= \frac{1}{\sqrt{I_f\,C}} \end{aligned}$$

Multiply the two together and you get $I_f C = \rho\,l\,V/(\gamma p A)$, which is one over the $\omega^2$ we just found, so it's the same result. The inertance says how hard the liquid in the line is to get moving, and the compliance says how soft the gas spring is.

A larger gas volume is a softer spring and a lower frequency, and the designer chooses $V$ to put the feedline well below the structural mode. I should say that this lumped model, one mass on one spring, is only a first estimate, and real analyses treat the line as a distributed acoustic system. But the hardware is real enough: a gas accumulator on the oxygen feedline was the fix for the center engine of the Saturn V's second stage after Apollo 13, and each of the Space Shuttle's main engines carried one as well.

```problem
id: accumulator-freq
level: 3
cases:
  - {fluid: liquid oxygen, rho: 1141}
  - {fluid: RP-1 kerosene, rho: 810}
  - {fluid: liquid methane, rho: 422}
params:
  l: {range: [4, 15], step: 1}
  d: {range: [0.1, 0.3], step: 0.025}
  V: {range: [0.02, 0.1], step: 0.01}
  p: {range: [3, 8], step: 1}
derived:
  A: pi * d^2 / 4
  If: rho * l / A
  Cg: V / (1.67 * p * 1e5)
  f: 1 / (2 * pi * sqrt(If * Cg))
require: f < 3
prompt: |
  A feedline ${{l}}\,\text{m}$ long and ${{d}}\,\text{m}$ in diameter carries {{fluid}} ($\rho = {{rho}}\,\text{kg/m}^3$). A helium accumulator ($\gamma = 1.67$) of volume ${{V}}\,\text{m}^3$ at ${{p}}\,\text{bar}$ is attached to it. Treat the liquid in the line as a mass on the gas spring. What is the natural frequency of that oscillation, in Hz?
answer: f
unit: Hz
tolerance: 0.03
hints:
  - Work out the inertance $I_f = \rho l/A$ and the compliance $C = V/(\gamma p)$. The pressure has to be in pascals.
  - Then $\omega = 1/\sqrt{I_f C}$ and $f = \omega/2\pi$.
solution: |
  The liquid is the mass and the gas is the spring. Start with the liquid's side, the inertance, which needs the cross-section of the line:

  $$A = \frac{\pi({{d}})^2}{4} = {{A:5}}\ \text{m}^2$$

  $$I_f = \frac{ ({{rho}})({{l}}) }{ {{A:5}} } \approx {{If:4}}\ \text{kg/m}^4$$

  Then the gas's side, the compliance, with the pressure turned into pascals:

  $$C = \frac{V}{\gamma p} = \frac{ {{V}} }{1.67\times({{p}}\times10^5)} = {{Cg:4}}\ \text{m}^3/\text{Pa}$$

  The two together give $\omega = 1/\sqrt{I_f C}$, and dividing by $2\pi$ gives hertz:

  $$f = \frac{1}{2\pi\sqrt{I_f C}} \approx {{f:3}}\ \text{Hz}$$

  That's below the structure's axial modes at 5 to 20 Hz, and putting the feedline's frequency there is what the accumulator is for.
```

```problem
id: pogo-self
type: self
level: 2
prompts:
  - |
    Explain in your own words how pogo works. Name each link in the feedback loop, say how pogo differs from an ordinary forced resonance, and say what piece of hardware breaks the loop.
  - |
    A colleague says pogo is "just resonance". Trace the loop that drives pogo, explain how it differs from an ordinary forced resonance, and say how an accumulator helps.
rubric:
  - A loop with four links (structure vibration, feedline and pump inlet pressure oscillation, thrust oscillation, which shakes the structure in turn)
  - Different from forced resonance because the forcing is generated by the response itself (positive feedback), so it can grow at the structure's own frequency
  - An accumulator (gas volume in the feedline) lowers the feedline's natural frequency away from the structure's, and adds damping, breaking the loop
solution: |
  The structure vibrates along its axis, and that shakes the propellant in the engine feedline, so the pressure at the pump inlet oscillates. The pressure changes the mass flow into the engine, and so the thrust, and the oscillating thrust pushes on the structure at its own natural frequency and in phase, so each cycle adds energy.

  In an ordinary forced resonance something outside sets the frequency. Here the vehicle supplies its own forcing, so the vibration can grow with no outside input at all.

  An accumulator, a cushion of gas on the feedline, makes the line softer. Its resonance moves well away from the structural mode, so the loop gain at the structural frequency falls, and the accumulator adds damping as well.
```

## Noise and random vibration

Everything so far has been a slow, large motion at a frequency we could calculate. There's also a fast shaking that nobody can calculate cycle by cycle, and most of it starts as noise.

At liftoff the exhaust plume radiates sound, the pad reflects it back up, and the base of the vehicle sits in a sound field of 150 dB or more. Inside the fairing, where the payload is, the user's guides quote roughly 130 to 140 dB, and the values depend a good deal on the vehicle and the pad. What is 140 dB as a pressure? The sound pressure level is defined as

$$L = 20\log_{10}\frac{p_{\text{rms}}}{20\,\mu\text{Pa}}$$

so to undo it, divide $L$ by 20 and raise ten to that power. For 140 dB that's $10^7$ times the reference pressure:

$$p_{\text{rms}} = 20\times10^{-6}\times10^{7} = 200\,\text{Pa}$$

That's about 0.2% of atmospheric pressure, which doesn't sound like much until you remember that it's pushing in and out, hundreds of times a second, on every light panel, solar array and fairing wall. This [[acoustic-load]] excites large thin surfaces between about 20 Hz and 2 kHz, and it's the reason launch pads spray water at liftoff, to damp the sound. Later in the flight, aerodynamic buffeting near Max-Q and the engines themselves add more shaking of the same kind.

What a component bolted to the structure feels as a result is [[random-vibration]], a broadband motion with no single frequency in it. We can't write it down as a function of time, so how do you tell a supplier what their box has to survive? You say how much shaking there is at each frequency. That's a power spectral density (PSD), given in $\text{g}^2/\text{Hz}$: the mean-square acceleration per hertz of bandwidth. Add up the mean square over the whole band and take the square root, and you have the overall root-mean-square acceleration:

$$g_{\text{rms}} = \sqrt{\int \text{PSD}(f)\,df}$$

For a flat spectrum the integral is just the level times the width of the band. A flat PSD of $0.04\,\text{g}^2/\text{Hz}$ from 20 to 2,000 Hz gives

$$g_{\text{rms}} = \sqrt{0.04\times1{,}980} = 8.9\,\text{g}$$

Components are qualified on a shaker table, at levels worked out from the predicted environment plus a margin. The margin is quoted in decibels, and since 3 dB is a factor of two in power, a margin of 3 dB means the PSD is doubled.

```problem
id: grms-flat
level: 1
params:
  psd: {range: [0.01, 0.1], step: 0.01}
  f1: {range: [20, 100], step: 10}
  f2: {range: [1000, 2000], step: 250}
derived:
  df: f2 - f1
  grms: sqrt(psd * df)
prompt: |
  A component is qualified to a flat random-vibration spectrum of ${{psd}}\,\text{g}^2/\text{Hz}$, running from ${{f1}}\,\text{Hz}$ to ${{f2}}\,\text{Hz}$. What is the overall $g_{\text{rms}}$?
answer: grms
unit: g
hints:
  - For a flat PSD the integral is the level times the bandwidth, $g_{\text{rms}}^2 = \text{PSD}\times(f_2 - f_1)$.
solution: |
  The spectrum is flat, so the integral of the PSD is its level times the width of the band. That's the mean-square acceleration, and its square root is $g_{\text{rms}}$:

  $$g_{\text{rms}} = \sqrt{ ({{psd}})({{f2}} - {{f1}}) } = \sqrt{ {{psd}}\times{{df}} } = {{grms:3}}\ \text{g}$$
```

:::recap
- A free–free beam vibrates in modes with $f_n = \dfrac{(\beta_nL)^2}{2\pi}\sqrt{EI/(mL^3)}$, where $\beta L = 4.73,\ 7.85,\ 11.0$. The frequency falls with mass and length and rises with stiffness, so it climbs as propellant burns.
- Gyros read bending as attitude error, so bending modes have to be kept away from the control bandwidth or taken out with notch filters.
- Slosh is a pendulum whose gravity is $n g_0$, with $\omega^2 = 1.841\,g_{ax}/R$ for a deep cylinder. Baffles damp it.
- Pogo is a positive feedback loop through structure, feedline and thrust. Accumulators break it by moving the feedline frequency and adding damping.
- The acoustic environment is given in decibels and the random-vibration environment as a PSD, with $g_{\text{rms}} = \sqrt{\int \text{PSD}\,df}$, and hardware is qualified to them with margin.
:::
