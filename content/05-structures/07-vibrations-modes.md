---
id: vibrations-modes
title: Vibration, Modes and Pogo
summary: How a launch vehicle shakes, from its bending modes and sloshing propellant to the noise of liftoff and pogo, the loop in which engine and structure drive each other.
minutes: 95
prereqs:
  - forced-response
  - beams-bending
  - thermo-gases
exercises:
  - forced-response
  - oscillations
  - beams-bending
  - thermo-gases
  - newtons-laws
objectives:
  - Estimate the bending frequencies of a slender vehicle, and recognize them in a test record
  - Explain why modes must be kept away from control and engine frequencies, and what it costs to move one
  - Explain the pogo feedback loop, tell it from a forced vibration, and size the accumulator that suppresses it
  - Estimate a slosh frequency, and compare a random-vibration test with the environment it has to cover
practice:
  - finish-the-accumulator
  - tap-test
  - slosh-and-bending
  - pogo-or-ripple
  - pogo-self
  - covered-by-test
  - stiffen-the-skin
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

Before solving anything, let's see how much we can get for nothing. What could the frequency of a mode depend on? Only the stiffness $EI$, the mass $m$ and the length $L$, because those are the only things in the problem.

:::think
There's only one way to multiply and divide powers of $EI$, $m$ and $L$ and come out with the units of a frequency, 1/s. Find it, and call it $\omega_0$. ($EI$ is one quantity here, in N·m², and $m$ is the mass of the whole beam.)

```formula
lhs: \omega_0
answer: sqrt(EI / (m * L^3))
vars: [EI, m, L]
symbols: {EI: EI}
catch:
  - answer: EI / (m * L^3)
    say: You have the right three powers, but the units of that are 1/s², and we want 1/s.
  - answer: sqrt(m * L^3 / EI)
    say: That one comes out in seconds. It's a period, near enough, and we want a frequency.
  - answer: sqrt(EI / (m * L^4))
    say: That's right for a mass per meter, the μ of the last section. Here m is the whole beam, in kilograms.
  - answer: sqrt(EI / m)
    say: The kilograms have gone, but there are still meters left over.
```

---

The stiffness has units of N·m², which is kg·m³/s². The seconds are only in $EI$, so it has to be there. The mass has to be underneath it to take away the kilograms, and three powers of $L$ take away the meters. Divide $EI$ by $mL^3$ and what's left is 1/s², so take the square root:

$$\omega_0 = \sqrt{\frac{EI}{mL^3}}$$
:::

Every mode frequency has to be a pure number times this. The numbers are all that the real calculation can add, and they come from what happens at the ends of the beam. If you'd like to see how, open the box.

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
symbols: {f0: f_0}
lhs: f
prompt: |
  A vehicle's first bending frequency is $f_0$. It's stretched in length by a factor $s$, while its mass, its stiffness $EI$ and its uniform shape stay the same. Write the new frequency.
answer: f0 * s^(-1.5)
catch:
  - {answer: f0 * s^(-3), say: "The L³ is right. Look again at what it sits under."}
  - {answer: f0 * s^1.5, say: "That says a longer beam vibrates faster. Which way should it go?"}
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

  So the mode rises through the flight. The payload's own modes stay where they are, so one that was well clear of the vehicle's at liftoff can find it on top of it later.
```

```problem
id: tap-test
level: 2
params:
  L: {range: [36, 48], step: 2}
  m: {range: [22, 32], step: 1}
  EI0: {range: [5, 12], step: 0.5}
  fs: {range: [0.4, 0.7], step: 0.05}
  dec: {range: [3.4, 4.6], step: 0.1}
derived:
  fr: 4.730040745^2 / (2 * pi) * sqrt(EI0 * 1e9 / (m * 1000 * L^3))
  f1: round(fr, 2)
  f2: round(2.7565 * fr, 1)
  fp: round(dec * fr, 1)
  f3: round(5.4039 * fr, 1)
  q2: f2 / f1
  qp: fp / f1
  q3: f3 / f1
  s2: 2.76 * fs
  EI: m * 1000 * L^3 * (f1 / 3.56)^2 / 1e9
prompt: |
  An empty first stage, ${{L}}\,\text{m}$ long and ${{m}}\,\text{t}$, has been hung from a crane in soft slings, so that it's as good as free, and tapped from the side with a padded hammer. The accelerometers along it picked up ringing at five frequencies:

  | Peak | Frequency (Hz) |
  |:--:|:--:|
  | A | {{fs:.2f}} |
  | B | {{f1:.2f}} |
  | C | {{f2:.1f}} |
  | D | {{fp:.1f}} |
  | E | {{f3:.1f}} |

  The technician warns you that some of these peaks have nothing to do with the stage bending. The loads group, which treats the stage as a uniform tube, wants one number from you: its effective bending stiffness $EI$.
answer: EI
unit: GN·m²
tolerance: 0.03
hints:
  - The stiffness follows from the first bending frequency. Which peak is that? The other bending modes have to stand in the right ratio to it.
  - The ladder of a free–free beam runs 1, 2.76, 5.40. Something with zero frequency on a truly free beam wouldn't quite have it in slings.
solution: |
  $EI$ comes from $f_1$, so the job is to find out which peak is the first bending mode. A uniform free beam has its modes at $f_1$, $2.76\,f_1$ and $5.40\,f_1$, and that pattern is what we can look for.

  Try the lowest peak first. If A were $f_1$ there'd be a second mode near $2.76 \times {{fs:.2f}} \approx {{s2:2}}\,\text{Hz}$, and there's nothing there. Now try B. C stands at ${{q2:3}}$ times B, D at ${{qp:3}}$ and E at ${{q3:3}}$. So B, C and E are the ladder.

  Turn $f_1 = 3.56\sqrt{EI/(mL^3)}$ around, with $f_1 = {{f1:.2f}}\,\text{Hz}$:

  $$EI = mL^3\left(\frac{f_1}{3.56}\right)^2 = ({{m}}\times10^3)({{L}})^3\left(\frac{ {{f1:.2f}} }{3.56}\right)^2 \approx {{EI:3}}\times10^9\,\text{N·m}^2$$

  or ${{EI:3}}\,\text{GN·m}^2$. Peak A is the whole stage swaying in its slings. A free beam does that at zero frequency, and soft slings make it nearly zero. Peak D is something ringing by itself, a panel or a bracket, and I'd want to know what before the stage flies.
```

```problem
id: stiffen-the-skin
type: self
level: 3
prompt: |
  The vehicle we worked out above is a tube $70\,\text{m}$ long with a radius of $1.83\,\text{m}$ and an effective skin of $5\,\text{mm}$ of aluminum–lithium ($2{,}700\,\text{kg/m}^3$). It weighs $549\,\text{t}$ at liftoff, and its first bending mode is then at $0.70\,\text{Hz}$. The people designing the autopilot find that too close to the frequencies they need, and they'd like it at $1.4\,\text{Hz}$.

  A colleague writes: "Easy. Twice the frequency needs twice the skin. Let's go to 10 mm."

  Write the reply you'd send. Say what 10 mm would really give, what it would take to reach 1.4 Hz and what that would weigh, and what you'd do instead. Say what your own suggestion costs, too.
rubric:
  - Frequency goes as the square root of the stiffness, and the stiffness is proportional to the skin, so 10 mm gives only about 1.0 Hz
  - Reaching 1.4 Hz takes about four times the skin, 20 mm, which adds roughly 30 t of metal (more than the whole dry mass of a Falcon 9 first stage)
  - Proposes something that leaves the structure alone, such as a notch filter, a gyro placed where the slope of the mode is small, or a slower attitude loop
  - Names a cost of that, for example that the filter has to follow a frequency that doubles as the propellant burns
solution: |
  The frequency goes as $\sqrt{EI}$, and for a thin tube $I = \pi r^3 t$, so it goes as the square root of the skin thickness. Twice the skin gives $0.70 \times \sqrt2 = 0.99\,\text{Hz}$. To double the frequency we'd need four times the stiffness, a skin of $20\,\text{mm}$.

  The skin has an area of $2\pi \times 1.83 \times 70 \approx 805\,\text{m}^2$, so the extra $15\,\text{mm}$ weighs $805 \times 0.015 \times 2{,}700 \approx 32{,}600\,\text{kg}$. That's more than a whole Falcon 9 first stage weighs empty. And we've ignored that the added metal itself brings the frequency down a little.

  So I'd leave the skin alone and deal with it in the control system. Put the gyro near the middle of the vehicle, where the slope of the first mode is small, and add a notch filter at the mode's frequency. The cost is that the mode won't sit still. It climbs from 0.70 to about 1.4 Hz as the propellant burns, so the filter has to follow it, and we'd have to measure the real frequencies on the ground to know where to put it. If the filter turned out not to be enough, I'd ask for a slower attitude loop before I asked for metal.
```

## Slosh: the liquid as a pendulum

So far we've treated the propellant as dead weight riding along in the tube. It isn't. A tank that's mostly liquid has a free surface, and the surface can tip and rock from side to side, the way coffee does in a cup you're carrying.

What brings the surface back to level? In the cup it's gravity. In a rocket it's whatever presses the liquid toward the bottom of the tank, and that is gravity and the vehicle's own acceleration together. So [[propellant-slosh]] is a pendulum whose "gravity" is the axial acceleration $n g_0$, where $n$ is the load factor, and not the Earth's $g$. In free fall, with the engines off, nothing restores the liquid at all, and it wanders wherever it likes.

For a cylindrical tank of radius $R$ filled to a depth $h$, the linear theory of waves gives the frequency of the first slosh mode as

$$\omega^2 = \frac{1.841\,g_{ax}}{R}\tanh\!\left(\frac{1.841\,h}{R}\right)$$

where $g_{ax} = n g_0$. I'm not going to derive this one. The 1.841 is the first root of the derivative of a Bessel function, and Bessel functions are beyond this course. All we need to know about them is that one is the shape of the lowest wave that fits in a round tank, as a sine is the shape that fits between two flat walls.

But we can check that the formula makes sense. Take a deep tank first, where the $\tanh$ is close to one (that's true once $h \gtrsim R$), so it drops out.

:::think
A pendulum of length $\ell$, hung in the same effective gravity, swings at $\omega^2 = g_{ax}/\ell$. How long is the pendulum that keeps time with the liquid in a deep tank?

```formula
lhs: \ell
answer: R / 1.841
vars: [R, g]
symbols: {g: "g_{ax}"}
catch:
  - answer: 1.841 * R
    say: Look at where the length sits in the pendulum's formula. It's underneath.
  - answer: 1.841 * g / R
    say: That's the liquid's ω². Set it equal to the pendulum's and solve for the length.
```

---

With the $\tanh$ gone, the liquid has $\omega^2 = 1.841\,g_{ax}/R$. Set that equal to $g_{ax}/\ell$. The effective gravity cancels, and turning both sides over gives

$$\ell = \frac{R}{1.841} \approx 0.54\,R$$
:::

So the liquid rocks like a pendulum a little over half the tank's radius long, swinging in the effective gravity, and that's what the figure draws. A wider tank makes a longer pendulum and a slower slosh, and a harder acceleration makes a faster one. As for the $\tanh$, it's less than one when the liquid is shallow, so it lowers the frequency, as it should, because waves in shallow water are slower than waves in deep water.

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

```problem
id: slosh-and-bending
level: 3
params:
  m0: {range: [400, 600], step: 20}
  n0: {range: [1.3, 1.6], step: 0.05}
  R: {range: [1.2, 1.8], step: 0.1}
  fb: {range: [0.4, 0.7], step: 0.02}
  mf: {range: [120, 200], step: 10}
derived:
  F: round(n0 * m0 * 9.807, -2)
  gx: F / m0
  w: sqrt(1.841 * gx / R)
  fs: w / (2 * pi)
  q: sqrt(m0 / mf)
  gap0: fs - fb
  gap: gap0 * q
  fsf: fs * q
  fbf: fb * q
  thr: 100 * (fb / fs)^2
  rr: fb / fs
require: [fs / fb > 1.1, fs / fb < 1.42]
prompt: |
  A rocket climbs straight up, and its engines keep a constant thrust. The second stage's tanks stay full for as long as the first stage burns, and deep enough to count as deep. You've been asked whether the slosh in one of them will ever run into the vehicle's first bending mode. Leave out the drag, and treat the vehicle as a uniform tube.
steps:
  - ask: |
      The thrust is $F$, the mass of the vehicle at some moment is $m$, and the tank has radius $R$. Write the slosh frequency $\omega$ in rad/s.
    lhs: \omega
    answer: sqrt(1.841 * F / (m * R))
    vars: {F: [20, 40], m: [1, 1.5], R: [1, 3], g: [9, 10]}
    catch:
      - {answer: sqrt(1.841 * (F / m - g) / R), say: "F/m − g is how fast the vehicle picks up speed. What presses the liquid to the bottom of the tank is what an accelerometer on board would read."}
      - {answer: sqrt(1.841 * g / R), say: "That's a tank standing on the ground. This one is being pushed."}
      - {answer: 1.841 * F / (m * R), say: "That's the square of the frequency."}
    hints:
      - What does the liquid feel as gravity, when the tank it sits in is being pushed by a thrust $F$?
    solution: |
      What the liquid feels as gravity is the thrust per kilogram. The vehicle accelerates at $F/m - g$, and the $g$ comes back when you add the weight, so $g_{ax} = n g_0 = F/m$. Put that in the deep-tank formula:

      $$\omega = \sqrt{\frac{1.841\,g_{ax}}{R}} = \sqrt{\frac{1.841\,F}{m\,R}}$$
  - ask: |
      At liftoff the thrust is ${{F}}\,\text{kN}$ and the mass is ${{m0}}\,\text{t}$. The tank has a radius of ${{R}}\,\text{m}$. What's the slosh frequency in hertz?
    answer: fs
    unit: Hz
    solution: |
      Kilonewtons over metric tons is m/s² directly, $F/m = {{F}}/{{m0}} \approx {{gx:4}}\,\text{m/s}^2$. Then

      $$\omega \approx \sqrt{\frac{1.841 \times {{gx:4}} }{ {{R}} }} \approx {{w:4}}\,\text{rad/s}, \qquad f = \frac{ {{w:4}} }{2\pi} \approx {{fs:3}}\,\text{Hz}$$
  - ask: |
      The first bending mode is at ${{fb:.2f}}\,\text{Hz}$ at liftoff. How far above it will the slosh be when the mass has fallen to ${{mf}}\,\text{t}$? The thrust and the stiffness haven't changed.
    answer: gap
    unit: Hz
    tolerance: 0.05
    hints:
      - Both frequencies move as the mass falls. How does each depend on $m$?
    solution: |
      Your formula has the mass under the square root, so the slosh goes as $1/\sqrt m$. So does the bending mode, for its own reason, $f_1 \propto \sqrt{EI/(mL^3)}$. They climb together, both by the factor

      $$\sqrt{\frac{ {{m0}} }{ {{mf}} }} = {{q:4}}$$

      The slosh goes to ${{fsf:3}}\,\text{Hz}$ and the bending mode to ${{fbf:3}}\,\text{Hz}$, and the gap between them grows by the same factor:

      $$({{fs:4}} - {{fb:.2f}}) \times {{q:4}} \approx {{gap:3}}\,\text{Hz}$$

      At constant thrust the two never meet.
  - ask: |
      Then somebody mentions that the engines will be throttled down to ease the vehicle through Max-Q. To what percentage of full thrust would they have to go for the slosh to land on the bending mode?
    answer: thr
    unit: "%"
    tolerance: 0.04
    hints:
      - The throttle changes one of the two frequencies and not the other.
    solution: |
      The bending mode doesn't care about the thrust. The slosh goes as $\sqrt F$, and it has to come down to ${{rr:4}}$ of what it was, which is the ratio of the two frequencies, the same at every moment of the burn. So the thrust has to come down by the square of that:

      $$\left(\frac{ {{fb:.2f}} }{ {{fs:4}} }\right)^2 \approx {{thr:3}}\,\%$$

      That's a setting an engine might well be asked for, so now we know which one to keep away from, or to pass through quickly. And I'd want baffles in that tank in any case.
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

```problem
id: pogo-or-ripple
level: 3
cases:
  - {pogo: 1, verdict: "It went up, and by just the amount that the lighter vehicle's own mode did, while the engine's ripple went down. So the shaking belongs to the vehicle. Something is feeding it at whatever frequency the structure chooses, and that's pogo."}
  - {pogo: 0, verdict: "It went down with the throttle, just as the ripple did on the stand, and paid no attention to the vehicle getting lighter. So the engine is setting the pace and the vehicle is only following, which is a forced vibration and not pogo."}
params:
  mA: {range: [380, 480], step: 10}
  mB: {range: [280, 330], step: 10}
  mC: {range: [180, 230], step: 10}
  fA: {range: [9, 13], step: 0.2}
  c70: {range: [0.78, 0.84], step: 0.01}
  c85: {range: [0.9, 0.94], step: 0.01}
derived:
  r85: round(fA * c85, 1)
  r70: round(fA * c70, 1)
  qB: sqrt(mA / mB)
  qC: sqrt(mA / mC)
  pB: fA * qB
  pC: fA * qC
  fB: if(pogo == 1, round(pB, 1), r70)
  fC: if(pogo == 1, pC, r85)
prompt: |
  During the first-stage burn a rocket shook along its length, hard enough to worry the customer. On a test stand bolted to the ground, the thrust of the same engine had carried a small ripple of its own:

  | Thrust setting | 100% | 85% | 70% |
  |:--|:--:|:--:|:--:|
  | Ripple on the stand (Hz) | {{fA:.1f}} | {{r85:.1f}} | {{r70:.1f}} |

  These are the flight records from three moments of the burn. The last reading was lost.

  | Moment | A | B | C |
  |:--|:--:|:--:|:--:|
  | Vehicle mass (t) | {{mA}} | {{mB}} | {{mC}} |
  | Thrust setting | 100% | 70% | 85% |
  | Shaking (Hz) | {{fA:.1f}} | {{fB:.1f}} | lost |

  One group says the engine's ripple was shaking the vehicle. Another says it was pogo. At what frequency do you think the vehicle was shaking at moment C? Along its length, treat the vehicle as a spring whose stiffness doesn't change while the mass on it falls.
answer: fC
unit: Hz
tolerance: 0.025
hints:
  - At moment A the two groups expect the same thing. What does each of them expect at B?
  - A forced vibration runs at the frequency of whatever is forcing it. Pogo runs at the structure's own.
solution: |
  Reading A can't settle it, because there the ripple and the vehicle's own mode happen to agree. So work out what each group should expect at B, and see who's right.

  If the ripple is driving the vehicle, the vehicle has to shake at the ripple's frequency, and at 70% thrust that's ${{r70:.1f}}\,\text{Hz}$. If it's pogo, the vehicle shakes at its own natural frequency, $\sqrt{k/m}/2\pi$, which climbs as the mass falls:

  $${{fA:.1f}} \times \sqrt{\frac{ {{mA}} }{ {{mB}} }} \approx {{pB:3}}\,\text{Hz}$$

  The record at B says ${{fB:.1f}}\,\text{Hz}$. {{verdict}}

  At C the ripple would be at ${{r85:.1f}}\,\text{Hz}$ and the vehicle's own mode at ${{fA:.1f}} \times \sqrt{ {{mA}}/{{mC}} } \approx {{pC:3}}\,\text{Hz}$, so I'd expect ${{fC:3}}\,\text{Hz}$.

  It's worth getting this right before anyone orders hardware. An accumulator on the feedline treats pogo. For a ripple made inside the engine you'd go after the engine.
```

## Breaking the loop

To cure pogo we have to break the feedback somewhere, and the feedline is the link that's easiest to get at. The liquid in the line has a natural frequency of its own, and the loop is at its worst when that frequency sits near the structure's. So the cure is to move the line's frequency well away from the structural mode, and to add some damping while we're at it.

The standard hardware is an accumulator, a volume of gas attached to the feedline near the pump. Liquid is nearly incompressible and gas is soft, so the gas becomes the spring of the system, and the liquid in the line is the mass that bounces on it. Let's work out the frequency of that bounce, since it's a mass on a spring and we know $\omega^2 = k/m$.

Say the line has length $l$ and cross-section $A$, and the gas has volume $V$, pressure $p$ and heat-capacity ratio $\gamma$. The liquid in the line is a slug of mass

$$m = \rho\,l\,A$$

For the spring constant we push the slug a distance $x$ toward the accumulator and ask what force pushes back. The slug squeezes the gas volume by $Ax$. The squeeze is quick, with no time for heat to leak away, so it's adiabatic, and a quick compression raises the pressure of a gas by $\gamma p$ times the fractional change in its volume:

$$\Delta p = \gamma p\,\frac{Ax}{V}$$

:::think
That's the extra pressure on the end of the slug. What's the spring constant $k$, the force pushing back for each meter of displacement?

```formula
lhs: k
answer: gam * p * A^2 / V
vars: [gam, p, A, V, x]
symbols: {gam: \gamma}
catch:
  - answer: gam * p * A / V
    say: That's the rise in pressure for each meter. What force does that pressure put on the slug?
  - answer: gam * p * A^2 * x / V
    say: That's the force itself. The spring constant is the force for each meter of x.
```

---

The extra pressure acts on the area $A$ of the slug and pushes it back with a force

$$F = \Delta p\,A = \frac{\gamma p A^2}{V}\,x$$

A force proportional to the displacement is a spring, and its constant is whatever multiplies the $x$:

$$k = \frac{\gamma p A^2}{V}$$

The area comes in twice, once because a wide slug sweeps out more gas for each meter it moves, and once because the pressure then has more slug to push on.
:::

We have the mass and the spring, so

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
id: finish-the-accumulator
level: 2
params:
  l: {range: [6, 14], step: 1}
  d: {range: [0.2, 0.3], step: 0.05}
  fs: {range: [12, 21], step: 3}
  p: {range: [4, 8], step: 0.5}
  p0: {range: [2, 3.5], step: 0.5}
derived:
  A: pi * d^2 / 4
  m: 1141 * l * A
  ft: fs / 3
  w: 2 * pi * ft
  k: m * w^2
  Vf: 1.67 * p * 1e5 * A^2 / k
  Vfl: 1000 * Vf
  V0: Vfl * p / p0
prompt: |
  This one is half done, and you finish it.

  A stack rings along its length at ${{fs}}\,\text{Hz}$. To keep pogo away, its oxygen feedline is to be tuned to a third of that with a helium accumulator ($\gamma = 1.67$). The line is ${{l}}\,\text{m}$ long and ${{d}}\,\text{m}$ across, and liquid oxygen has a density of $1{,}141\,\text{kg/m}^3$. During the burn the pressure at the accumulator is ${{p}}\,\text{bar}$. But the helium is sealed in on the pad, where the pressure is only ${{p0}}\,\text{bar}$. (Both pressures are absolute.)

  What volume should the helium fill on the pad?

  **First,** what bounces is the liquid in the line. Its cross-section is $A = \pi d^2/4 = {{A:4}}\,\text{m}^2$, so its mass is $\rho\,l\,A = {{m:4}}\,\text{kg}$.

  **Second,** the line has to bounce at ${{ft}}\,\text{Hz}$, and $\omega^2 = k/m$ says how stiff the gas spring must be for that:

  $$k = {{m:4}} \times (2\pi \times {{ft}})^2 \approx {{k:4}}\,\text{N/m}$$

  **Third,** find the volume of helium that makes a spring of that stiffness during the burn. Then ask yourself what the same helium does at the lower pressure on the pad. Take its temperature to be the same both times.
answer: V0
unit: L
tolerance: 0.03
hints:
  - You found the stiffness of the gas spring in the lesson, $k = \gamma p A^2/V$. Which pressure belongs in it here?
  - The helium is sealed in, so there's a fixed amount of it. At a fixed temperature, $pV$ stays the same.
solution: |
  The spring that matters is the one the line feels during the burn, so use the pressure of the burn, ${{p}}\times10^5\,\text{Pa}$. Turn $k = \gamma p A^2/V$ around:

  $$V = \frac{\gamma p A^2}{k} = \frac{1.67 \times {{p}}\times10^5 \times ({{A:4}})^2}{ {{k:4}} } \approx {{Vf:3}}\,\text{m}^3$$

  or ${{Vfl:3}}\,\text{L}$. That's its size in flight. On the pad the same helium is under less pressure, so it takes up more room, and at a fixed temperature [$pV$ stays put](lesson:thermo-gases):

  $$V_{\text{pad}} = {{Vfl:3}} \times \frac{ {{p}} }{ {{p0}} } \approx {{V0:3}}\,\text{L}$$

  Set it to ${{Vfl:3}}\,\text{L}$ on the pad and the burn would squeeze it smaller. The spring would be too stiff, and the line would sit closer to the structure's frequency than you'd promised.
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

```problem
id: covered-by-test
level: 2
params:
  gq: {range: [9, 14], step: 0.5}
  w1: {range: [0.005, 0.015], step: 0.005}
  w2: {range: [0.02, 0.06], step: 0.005}
  w3: {range: [0.004, 0.012], step: 0.002}
derived:
  Wq: gq^2 / 1980
  ge: sqrt(80 * w1 + 500 * w2 + 1400 * w3)
  gm: ge * sqrt(2)
  need: 2 * w2
  ratio: Wq / need
  away: abs(ratio - 1)
require: [gq > 1.05 * gm, away > 0.08]
prompt: |
  A supplier wants to sell you a valve controller that was qualified for somebody else's rocket. It sat on a shaker table with a flat spectrum from 20 to 2,000 Hz, at ${{gq}}\,g_{\text{rms}}$ overall, and passed. On your rocket, at the place where it'll be bolted, the predicted environment is

  | Band (Hz) | PSD ($\text{g}^2/\text{Hz}$) |
  |:--:|:--:|
  | 20 to 100 | {{w1}} |
  | 100 to 600 | {{w2}} |
  | 600 to 2,000 | {{w3}} |

  Your rule is that hardware must have been tested with a margin of 3 dB over the predicted environment.

  The supplier writes: "Your environment is ${{ge:3}}\,g_{\text{rms}}$, or ${{gm:3}}$ with the margin. We tested to ${{gq}}$. You're covered."

  Are you? Answer with a ratio of levels in $\text{g}^2/\text{Hz}$: the one it was tested at over the one your rule asks for, at the frequencies where that comparison comes out worst. (Below 1, it has to go back on the shaker.)
answer: ratio
tolerance: 0.03
hints:
  - The overall $g_{\text{rms}}$ adds up the whole band. Would a part inside the box that rings at 300 Hz care about the shaking at 1,500 Hz?
  - Work back from the overall figure to the level of the flat spectrum they used.
solution: |
  The supplier compares the overall figures, and those add the shaking up over every frequency. But a circuit board that rings at 300 Hz only answers to the shaking near 300 Hz. So the levels have to be compared frequency by frequency.

  Their test was flat, so its level is the mean square spread over the width of the band:

  $$\frac{g_{\text{rms}}^2}{f_2 - f_1} = \frac{ {{gq}}^2 }{1{,}980} \approx {{Wq:3}}\,\text{g}^2/\text{Hz}$$

  Your environment is worst between 100 and 600 Hz, where it's ${{w2}}\,\text{g}^2/\text{Hz}$. A margin of 3 dB is a factor of two in power, so your rule asks for ${{need}}$ there, and

  $$\frac{ {{Wq:3}} }{ {{need}} } \approx {{ratio:3}}$$

  Above 1 the box is covered, there and everywhere else, since the other bands ask for less. Below 1 it isn't, however good the overall figure looks, because most of what the supplier's $g_{\text{rms}}$ is made of is shaking above 600 Hz that your rocket hardly has.
```

:::recap
- A free–free beam vibrates in modes with $f_n = \dfrac{(\beta_nL)^2}{2\pi}\sqrt{EI/(mL^3)}$, where $\beta L = 4.73,\ 7.85,\ 11.0$. The frequency falls with mass and length and rises with stiffness, so it climbs as propellant burns.
- Gyros read bending as attitude error, so bending modes have to be kept away from the control bandwidth or taken out with notch filters.
- Slosh is a pendulum whose gravity is $n g_0$, with $\omega^2 = 1.841\,g_{ax}/R$ for a deep cylinder. Baffles damp it.
- Pogo is a positive feedback loop through structure, feedline and thrust. Accumulators break it by moving the feedline frequency and adding damping.
- The acoustic environment is given in decibels and the random-vibration environment as a PSD, with $g_{\text{rms}} = \sqrt{\int \text{PSD}\,df}$, and hardware is qualified to them with margin.
:::
