---
id: second-order-odes
title: Second-Order Linear ODEs
summary: The mass, spring and damper, solved from scratch; the characteristic equation, the damping ratio and the three kinds of response.
minutes: 45
prereqs:
  - first-order-odes
  - complex-numbers
  - oscillations
exercises:
  - first-order-odes
  - complex-numbers
objectives:
  - Solve a constant-coefficient second-order ODE by way of its characteristic equation
  - Tell an underdamped response from a critically damped or overdamped one
  - Read the natural frequency and the damping ratio off the standard form
  - Fit the two constants of a solution to a starting position and velocity
terms:
  - characteristic-equation
  - damping-ratio
  - undamped-natural-frequency
  - underdamped
  - critically-damped
  - overdamped
  - homogeneous-solution
notes: "Standard form x'' + 2 zeta wn x' + wn^2 x = 0. Roots in the complex plane and what they mean
  (foreshadow the s-plane). Widget: root locations ↔ time response, with zeta and wn sliders."
---

A landing leg is a spring and a damper working together. The spring, which might be a gas strut or the flex of the leg itself, takes up the energy of touchdown, and the damper turns that energy into heat. Make the damper too weak and the vehicle bounces on the pad. Make it too strong and the leg hardly gives at all, so the shock goes straight up into the airframe. Somewhere in between is a leg that brings the vehicle to rest quickly and doesn't bounce, and the engineer's question is where.

"Somewhere in between" can be made exact, and it takes a single dimensionless number to do it, the damping ratio $\zeta$. Together with one frequency, $\omega_n$, it describes a mass on a spring, a pendulum, a circuit with a coil and a capacitor in it, the pitch control loop of a vehicle and the bending of a wing. You met both numbers in [oscillations](lesson:oscillations), where we were after the physical picture. Here we'll solve the equation properly, step by step, in case it's been a while since you last saw $y'' + \dots = 0$. All it needs is the [first-order exponential](lesson:first-order-odes) and [Euler's formula](lesson:complex-numbers).

## The natural frequency and the damping ratio

The system is in the figure: a mass $m$ on a spring of stiffness $k$, with a viscous damper of coefficient $c$ alongside. Say the mass is out at $x$ and moving at $\dot x$. The spring pulls it back with a force $-kx$, and the damper, which only cares about speed, resists the motion with $-c\dot x$. Those are the only horizontal forces, so Newton's second law just adds them up:

$$m\ddot x = -kx - c\dot x \qquad\Longrightarrow\qquad m\ddot x + c\dot x + kx = 0$$

::figure[The mass, spring and damper. Displaced by $x$ and moving at $\dot x$, the mass feels the spring's restoring force $kx$ and the damper's resisting force $c\dot x$, both pointing back toward rest. Every second-order linear system in this lesson is this drawing in another form.]{src="figures/second-order-odes-msd.svg" alt="A block of mass m on a smooth floor, tied to a wall on the left by a coil spring of stiffness k and, beside it, a dashpot damper of coefficient c. The rest position is marked by a dashed line and the block is displaced to the right by x. A free-body sketch shows two forces pointing left, back toward rest: k x from the spring and c x-dot from the damper."}

There are three constants in that equation, but the motion can't depend on all three of them separately. Double $m$, $c$ and $k$ together and nothing changes, since you could divide the whole equation by 2 and be back where you started. So let's divide by $m$ and see what's really there:

$$\ddot x + \frac cm\,\dot x + \frac km\,x = 0$$

Two combinations are left. The first, $k/m$, is newtons per meter per kilogram, and a newton is a $\text{kg}\cdot\text{m/s}^2$, so it comes to $1/\text{s}^2$. Its square root is a rate, and we call it $\omega_n = \sqrt{k/m}$, the same $\omega_n$ the oscillations lesson found for an undamped spring. The second, $c/m$, has units of $1/\text{s}$. I'd like to measure it against the natural rate, so I'll write it as $2\zeta\omega_n$ and let $\zeta$ be a pure number. The 2 looks arbitrary, and for the moment it is: it's there so that a special case we'll run into in the next section falls exactly at $\zeta = 1$. To get $\zeta$ in the original constants, solve $c/m = 2\zeta\omega_n$ for it and put in $\omega_n = \sqrt{k/m}$:

$$\zeta = \frac{c}{2m\omega_n} = \frac{c}{2m\sqrt{k/m}} = \frac{c}{2\sqrt{km}}$$

where the last step uses $m\sqrt{k/m} = \sqrt{m^2k/m} = \sqrt{km}$. With these names the equation takes its **standard form**:

$$\ddot x + 2\zeta\omega_n\dot x + \omega_n^2\,x = 0, \qquad \omega_n = \sqrt{\frac km},\qquad \zeta = \frac{c}{2\sqrt{km}}$$

:::key[The standard form]
$\omega_n$ is the [[undamped-natural-frequency]], in rad/s: the angular frequency the system would oscillate at if there were no damping. $\zeta$ is the [[damping-ratio]], a pure number: the actual damping $c$ as a fraction of the **critical** damping $c_\text{crit} = 2\sqrt{km}$. Every second-order linear system with a restoring force can be put in this form, and once it is, these two numbers settle nearly everything about how it behaves.
:::

Is that the right way to slice it? One way to find out is to push the equation $m\ddot x + c\dot x + kx = 0$ to its two extremes and see what each constant does on its own.

:::think
Set $c = 0$ in $m\ddot x + c\dot x + kx = 0$. What's the solution, and at what angular frequency? Then set $k = 0$ instead and look at the velocity $v = \dot x$. Which earlier lesson does that case look like?

---

With $c = 0$ the equation is $\ddot x = -(k/m)x$, which is simple harmonic motion, $x = A\cos(\omega_n t + \varphi)$ with $\omega_n = \sqrt{k/m}$. That's the [[natural-frequency]] of the oscillations lesson, and the system swings forever.

With $k = 0$ there's no spring, and the equation is $m\dot v + cv = 0$, or $\dot v = -(c/m)v$. That's the **first-order decay** of the last lesson, with time constant $\tau = m/c$. The velocity dies away exponentially, and nothing oscillates at all.

So the spring pulls the behavior toward oscillation and the damper pulls it toward exponential decay, and $\zeta$ is the number that says which of them wins.
:::

This equation turns up all over the place, and the job is always the same: match the coefficients against the standard form and read off $\omega_n$ and $\zeta$.

| System | Equation | $\omega_n$ | $\zeta$ |
|---|---|:--:|:--:|
| Mass, spring, damper | $m\ddot x + c\dot x + kx = 0$ | $\sqrt{k/m}$ | $c/(2\sqrt{km})$ |
| Series RLC circuit (charge $q$) | $L\ddot q + R\dot q + q/C = 0$ | $1/\sqrt{LC}$ | $\tfrac R2\sqrt{C/L}$ |
| Pendulum, small angle | $\ddot\theta + (g/L)\theta = 0$ | $\sqrt{g/L}$ | 0 (plus any friction) |
| Pitch loop of a vehicle with a PD controller | $I\ddot\theta + K_d\dot\theta + K_p\theta = 0$ | $\sqrt{K_p/I}$ | $K_d/(2\sqrt{K_pI})$ |

Take the circuit as an example. Divide by $L$ and the last coefficient is $1/LC$, so $\omega_n = 1/\sqrt{LC}$. The middle one is $R/L = 2\zeta\omega_n$, which gives $\zeta = (R/2L)\sqrt{LC} = \tfrac R2\sqrt{C/L}$. The inductor plays the mass, the capacitor the spring and the resistor the damper. The pendulum row leans on [the small-angle approximation](lesson:approximations). The last row is a look ahead to the control lessons, and there's a twist in it: nobody hands you $K_p$ and $K_d$. The controller's designer *chooses* them, to give the vehicle whatever $\omega_n$ and $\zeta$ they want.

```problem
id: zeta-from-mck
level: 1
quick: true
params:
  m: {range: [2, 40], step: 2}
  k: {range: [500, 8000], step: 250}
  cc: {range: [20, 600], step: 10}
derived:
  wn: sqrt(k / m)
  ccrit: 2 * sqrt(k * m)
  zeta: cc / ccrit
require:
  - zeta > 0.1
  - zeta < 2.5
prompts:
  - |
    A sensor mount is modeled as a mass $m = {{m}}\,\text{kg}$ on a spring of stiffness $k = {{k}}\,\text{N/m}$ with a damper of $c = {{cc}}\,\text{N·s/m}$. What's its damping ratio $\zeta$?
  - |
    A model of a landing leg has $m = {{m}}\,\text{kg}$, $k = {{k}}\,\text{N/m}$ and $c = {{cc}}\,\text{N·s/m}$. Find $\zeta$.
answer: zeta
hints:
  - Work out the critical damping $c_\text{crit} = 2\sqrt{km}$ first.
solution: |
  The damping ratio is the actual damping as a fraction of the critical damping, so find that first:

  $$c_\text{crit} = 2\sqrt{km} = 2\sqrt{ {{k}}\times{{m}} } = {{ccrit:4}}\,\text{N·s/m}$$

  Then divide the damper's coefficient by it:

  $$\zeta = \frac{c}{c_\text{crit}} = \frac{ {{cc}} }{ {{ccrit:4}} } \approx {{zeta:3}}$$

  (For reference, the natural frequency is $\omega_n = \sqrt{k/m} = {{wn:4}}\,\text{rad/s}$.)
```

```problem
id: ccrit-expression
type: expression
level: 1
vars: {k: [100, 5000], m: [1, 50]}
prompt: |
  Write the critical damping coefficient $c_\text{crit}$, the value of $c$ that makes $\zeta = 1$, in terms of `k` and `m`.
answer: 2 * sqrt(k * m)
answerTex: 2\sqrt{km}
solution: |
  The damping ratio is defined as $\zeta = c/(2\sqrt{km})$, so it equals 1 when $c = 2\sqrt{km}$. You can also write that as $c_\text{crit} = 2m\omega_n$.
```

## Solving by trying an exponential

In the last lesson the equation $\dot x = -x/\tau$ was solved by $e^{-t/\tau}$, a function whose derivative is just a constant times itself. Our equation asks for something similar: a function that, added to a multiple of its first derivative and a multiple of its second, gives zero. An exponential's derivatives all look like the exponential, so it's the natural thing to try again. Let $x = e^{st}$, with $s$ a constant we don't know yet. Each time we differentiate, a factor of $s$ comes down, so $\dot x = se^{st}$ and $\ddot x = s^2e^{st}$. Put those in, and every term carries the same exponential, which we can pull out:

$$\left(s^2 + 2\zeta\omega_n s + \omega_n^2\right)e^{st} = 0$$

An exponential is never zero, so the bracket has to be. That condition is the **[[characteristic-equation]]**, and look what it is: a quadratic in $s$. The calculus has gone, and we're left with school algebra. The quadratic formula gives

$$s = \frac{-2\zeta\omega_n \pm \sqrt{4\zeta^2\omega_n^2 - 4\omega_n^2}}{2}$$

and a factor of $4\omega_n^2$ comes out of the square root as $2\omega_n$, which cancels the 2 underneath:

$$s^2 + 2\zeta\omega_n s + \omega_n^2 = 0 \qquad\Longrightarrow\qquad s = -\zeta\omega_n \pm \omega_n\sqrt{\zeta^2 - 1}$$

So there are two roots, $s_1$ and $s_2$, and two exponentials. Which one is the answer? Both, and any mixture of them. The equation is linear, so if $e^{s_1t}$ and $e^{s_2t}$ each satisfy it, then $c_1e^{s_1t} + c_2e^{s_2t}$ does too: substitute it, and the $c_1$ terms and the $c_2$ terms vanish separately. We need exactly that much freedom. A second-order equation has to be told where the mass starts and how fast it's moving, and two constants are what two facts like that can fix. The solution of the unforced equation, with nothing pushing on the system from outside, is called the **[[homogeneous-solution]]**.

Now everything hangs on the square root. What's under it, $\zeta^2 - 1$, is positive when $\zeta > 1$ and negative when $\zeta < 1$, and the switch comes at $\zeta = 1$. Put that back into the original constants: $\zeta = 1$ means $c = 2\sqrt{km}$, or $c^2 = 4km$. That's the critical damping of the key box, and it's why the 2 went into the definition of $\zeta$. So there are three cases, and we'll take them one at a time.

Start with heavy damping, $\zeta > 1$, the **[[overdamped]]** case. The square root is real and smaller than $\zeta$, so both roots are real and negative, and the solution is

$$x = c_1e^{s_1t} + c_2e^{s_2t}$$

a sum of two decaying exponentials, with no oscillation anywhere. One root is close to zero and the other is far out to the left. The far one decays fast and is gone after a moment, and what's left is the *slow* one, so after a short while the system behaves like a first-order lag with $\tau \approx 1/|s_\text{slow}|$.

How slow? I'd like a formula for the slow root when the damping is heavy, and [the binomial approximation](lesson:approximations) gives one. Pull a $\zeta$ out of the square root, $\sqrt{\zeta^2 - 1} = \zeta\sqrt{1 - 1/\zeta^2}$. When $\zeta$ is large, $1/\zeta^2$ is small, and $\sqrt{1 - \epsilon} \approx 1 - \tfrac12\epsilon$, so

$$\sqrt{\zeta^2 - 1} \approx \zeta\left(1 - \frac{1}{2\zeta^2}\right) = \zeta - \frac{1}{2\zeta}$$

The slow root is the one closer to zero, $-\omega_n\left(\zeta - \sqrt{\zeta^2 - 1}\right)$, and the two $\zeta$'s cancel, leaving

$$s_\text{slow} \approx -\frac{\omega_n}{2\zeta}, \qquad \tau \approx \frac{2\zeta}{\omega_n}$$

Try it at $\zeta = 3$: the exact root is $-\omega_n(3 - \sqrt 8) = -0.172\,\omega_n$, and the approximation gives $-0.167\,\omega_n$, close enough. But look at what the formula says. The slow time constant goes *up* in proportion to $\zeta$. Beyond critical, **more damping makes the system slower**, which surprises most people the first time they see it. The reason is that the damper resists all motion, including the motion back home, so a very stiff one holds the mass back and the spring can only ease it in.

At exactly $\zeta = 1$, the **[[critically-damped]]** case, the square root is zero and the two roots land on top of each other at $s = -\omega_n$. That leaves us a little stuck, because a single exponential has only one constant, and we need two. There has to be a second solution. The one that works is $te^{-\omega_nt}$. I don't know a way to guess it that's much quicker than being told, so let's at least check it. Write $r = -\omega_n$ for the double root. Then the characteristic polynomial is $(s - r)^2 = s^2 - 2rs + r^2$, and the equation is $\ddot x - 2r\dot x + r^2x = 0$. Differentiate $x = te^{rt}$ twice with the product rule:

$$\dot x = (1 + rt)\,e^{rt}, \qquad \ddot x = (2r + r^2t)\,e^{rt}$$

Substitute, cancel the $e^{rt}$, and collect:

$$(2r + r^2t) - 2r(1 + rt) + r^2t = 2r + r^2t - 2r - 2r^2t + r^2t = 0$$

It works. So the general solution is

$$x = (c_1 + c_2t)\,e^{-\omega_nt}$$

and it's the fastest return to rest that doesn't cross zero on the way.

```problem
id: slow-time-constant
level: 2
params:
  wn: {range: [2, 20], step: 1}
  zeta: {range: [1.5, 5], step: 0.5}
derived:
  s1: wn * (zeta - sqrt(zeta ^ 2 - 1))
  tau: 1 / s1
  approx: 2 * zeta / wn
prompt: |
  A heavily damped system has $\omega_n = {{wn}}\,\text{rad/s}$ and $\zeta = {{zeta}}$. Once the fast transient has passed, it decays like a single exponential. Working from the exact roots, what's the time constant of that slow decay?
answer: tau
unit: s
tolerance: 0.03
hints:
  - The roots are $s = -\omega_n\left(\zeta \mp \sqrt{\zeta^2 - 1}\right)$. Which one is closer to zero?
solution: |
  The slow root is the one closer to zero, the one where the square root is subtracted:

  $$s = -\omega_n\left(\zeta - \sqrt{\zeta^2 - 1}\right) = -{{wn}}\left({{zeta}} - \sqrt{ {{zeta}}^2 - 1 }\right) = -{{s1:4}}\,\text{s}^{-1}$$

  Its time constant is one over its size:

  $$\tau = \frac{1}{ {{s1:4}} } \approx {{tau:3}}\,\text{s}$$

  Compare the heavy-damping approximation, $2\zeta/\omega_n = {{approx:3}}\,\text{s}$, which gets better as $\zeta$ grows. It says that doubling the damping roughly doubles the time constant, so past critical damping a stiffer damper gives a *slower* system.
```

## Complex roots and the root plane

That leaves light damping, $\zeta < 1$, the **[[underdamped]]** case, and it's the one you'll meet most often in rockets. Now the square root is of a negative number. Write $\sqrt{\zeta^2 - 1} = j\sqrt{1 - \zeta^2}$, and the roots come as a complex-conjugate pair:

$$s = -\sigma \pm j\omega_d, \qquad \sigma = \zeta\omega_n, \qquad \omega_d = \omega_n\sqrt{1 - \zeta^2}$$

What does an exponential with a complex exponent mean? Split it into a real part and an imaginary part, $e^{(-\sigma \pm j\omega_d)t} = e^{-\sigma t}e^{\pm j\omega_dt}$, and use [Euler's formula](lesson:complex-numbers), $e^{j\theta} = \cos\theta + j\sin\theta$, on the second factor:

$$e^{(-\sigma \pm j\omega_d)t} = e^{-\sigma t}\left(\cos\omega_dt \pm j\sin\omega_dt\right)$$

So it's a cosine and a sine inside a decaying exponential. But $x$ is a real displacement, and this has $j$ in it. The way out is to choose the two constants as complex conjugates of each other, $C$ and $\bar C$, so the solution is $Ce^{(-\sigma + j\omega_d)t} + \bar Ce^{(-\sigma - j\omega_d)t}$. The second term is then the conjugate of the first, and a number plus its conjugate is twice its real part, which is real. To make the arithmetic tidy, write $C = \tfrac12(A - jB)$ with $A$ and $B$ real. Twice the real part of $\tfrac12(A - jB)(\cos\omega_dt + j\sin\omega_dt)$ is the real part of the product, and multiplying out, the real terms are $A\cos\omega_dt$ and $(-jB)(j\sin\omega_dt) = B\sin\omega_dt$. The $e^{-\sigma t}$ rides along outside:

$$x = e^{-\sigma t}\left(A\cos\omega_dt + B\sin\omega_dt\right)$$

That's an oscillation at the **damped frequency** $\omega_d$, a little below $\omega_n$, inside a decaying envelope $e^{-\sigma t}$ whose time constant is $1/\sigma = 1/(\zeta\omega_n)$. Damping does two things to the swing, then: it slows it slightly, and it makes it die away.

Two limits round this out. With $\zeta = 0$, $\sigma$ is zero too, and we're back to an oscillation at $\omega_n$ that never decays. And with $\zeta < 0$, negative damping, the envelope grows instead of shrinking. That isn't as exotic as it sounds: it's what an unstable feedback loop does, with the controller pushing energy in on every swing instead of taking it out.

::widget{name="ode-root-locations"}

The first panel of the figure above plots the roots in the *root plane*, real part across and imaginary part up, and you can read the response straight off their position. Move the sliders and watch. The real part of a root is $-\zeta\omega_n$, the decay rate, so roots further to the left die away faster. The imaginary part is $\omega_d$, so roots higher up oscillate faster. And the distance from the origin is $\omega_n$, because

$$\sigma^2 + \omega_d^2 = \zeta^2\omega_n^2 + \omega_n^2(1 - \zeta^2) = \omega_n^2$$

So while $\zeta < 1$ the pair sits on a circle of radius $\omega_n$. Drawn for the upper root, that's one right triangle, as in the figure below: the horizontal leg is the decay rate $\zeta\omega_n$, the vertical leg is $\omega_d$, and Pythagoras makes the hypotenuse $\omega_n$. The angle $\theta$ at the origin, measured from the negative real axis, has the adjacent side over the hypotenuse for its cosine, $\zeta\omega_n/\omega_n$, so $\cos\theta = \zeta$. Raise $\zeta$ while holding $\omega_n$ fixed and the root swings around the circle toward the negative real axis, giving up oscillation for decay. At $\zeta = 1$ the two roots meet on the axis, and for $\zeta > 1$ they split apart along it. They stay tied to each other, though. The product of the roots of $s^2 + 2\zeta\omega_ns + \omega_n^2$ is the constant term, $s_1s_2 = \omega_n^2$, so their geometric mean is still $\omega_n$.

::figure[The root of an underdamped system as a right triangle. The legs are the decay rate $\zeta\omega_n$ and the damped frequency $\omega_d$, the hypotenuse is $\omega_n$, and the angle from the negative real axis has $\cos\theta = \zeta$. Drawn for $\zeta = 0.5$.]{src="figures/second-order-odes-root-triangle.svg" alt="The upper root of an underdamped pair in the complex plane, at minus zeta omega-n plus j omega-d. It lies on a circle of radius omega-n about the origin. The right triangle from the origin has a horizontal leg zeta omega-n, a vertical leg omega-d equal to omega-n times the square root of one minus zeta squared, and a hypotenuse omega-n; the angle theta at the origin, measured from the negative real axis, has cosine zeta."}

This picture comes back for good. It's called the **s-plane**, it's where the [Laplace transform](lesson:laplace-transform) lives and where the whole of classical control is done, and the roots are called the [[pole]]s of the system.

```problem
id: wd-from-coefficients
level: 2
params:
  p: {range: [2, 12], step: 2}
  q: {range: [20, 100], step: 5}
require:
  - 4 * q > p ^ 2 + 4
derived:
  wn: sqrt(q)
  zeta: p / (2 * sqrt(q))
  sg: p / 2
  wd: sqrt(q - p ^ 2 / 4)
prompt: |
  A system obeys $\ddot x + {{p}}\,\dot x + {{q}}\,x = 0$. At what angular frequency $\omega_d$ does it oscillate?
answer: wd
unit: rad/s
hints:
  - Compare with $\ddot x + 2\zeta\omega_n\dot x + \omega_n^2x$ to read off $\omega_n$ and $\zeta$, or solve the characteristic equation directly.
solution: |
  Match the coefficients against the standard form. The last one is $\omega_n^2 = {{q}}$, so $\omega_n = {{wn:4}}\,\text{rad/s}$. The middle one is $2\zeta\omega_n = {{p}}$, so $\zeta = {{zeta:3}}$. That's less than 1, so the system is underdamped and the roots are complex:

  $$s = -{{sg}} \pm j\sqrt{ {{q}} - {{sg}}^2 } \qquad\Rightarrow\qquad \omega_d = \omega_n\sqrt{1 - \zeta^2} = {{wd:4}}\,\text{rad/s}$$

  The imaginary part of the root is the frequency it oscillates at.
```

## Fitting the initial conditions

The general solutions each have two constants in them, and two facts about the start pin them down: where the mass is, $x(0) = x_0$, and how fast it's moving, $\dot x(0) = v_0$.

In the underdamped case the position is easy. At $t = 0$ the exponential is 1, the cosine is 1 and the sine is 0, so $x(0) = A$, and $A = x_0$. The velocity takes a derivative. Differentiate $x = e^{-\sigma t}(A\cos\omega_dt + B\sin\omega_dt)$ with the product rule, the $-\sigma$ from the envelope times the bracket plus the envelope times the bracket's own derivative, and collect the cosines and the sines:

$$\dot x = e^{-\sigma t}\left[(-\sigma A + \omega_dB)\cos\omega_dt + (-\sigma B - \omega_dA)\sin\omega_dt\right]$$

At $t = 0$ only the cosine term survives, so $\dot x(0) = -\sigma A + \omega_dB = v_0$. Put in $A = x_0$ and solve for $B$:

$$A = x_0, \qquad B = \frac{v_0 + \sigma x_0}{\omega_d}$$

Notice that $B$ isn't zero even when the mass starts from rest. The envelope is already shrinking at $t = 0$, and a little sine is needed to cancel the velocity that shrinking would otherwise give it.

In the overdamped case the two conditions are $c_1 + c_2 = x_0$ from the position and $s_1c_1 + s_2c_2 = v_0$ from the velocity. That's a $2\times2$ [linear system](lesson:linear-algebra), with determinant $s_2 - s_1$, which isn't zero because the roots are distinct. Take $c_2 = x_0 - c_1$ from the first equation, put it in the second and solve:

$$c_1 = \frac{v_0 - s_2x_0}{s_1 - s_2}, \qquad c_2 = \frac{s_1x_0 - v_0}{s_1 - s_2}$$

:::example[A sensor mount released from a displacement]
A $2\,\text{kg}$ sensor on a mount with $k = 800\,\text{N/m}$ and $c = 16\,\text{N·s/m}$ is pulled aside by $5\,\text{mm}$ and let go from rest. Describe the motion.

---

First put it in standard form, to see which kind of response we're dealing with. The natural frequency is $\omega_n = \sqrt{800/2} = 20\,\text{rad/s}$, and the critical damping is $c_\text{crit} = 2\sqrt{800\times2} = 80\,\text{N·s/m}$. The damper is a fifth of that, $\zeta = 16/80 = 0.2$, so the mount is underdamped and will ring.

Next the roots. The decay rate is $\sigma = \zeta\omega_n = 4\,\text{s}^{-1}$, and the damped frequency is $\omega_d = 20\sqrt{1 - 0.04} = 19.6\,\text{rad/s}$, barely below $\omega_n$, so $s = -4 \pm 19.6j$.

Then the constants. With $x_0 = 5\,\text{mm}$ and $v_0 = 0$, $A = 5$ and $B = (0 + 4\times5)/19.6 = 1.02$, both in millimeters. So

$$x(t) = e^{-4t}\left(5\cos19.6t + 1.02\sin19.6t\right)\,\text{mm}$$

What does that look like? The period is $2\pi/19.6 = 0.32\,\text{s}$, so about 3 oscillations a second. The envelope has time constant $1/\sigma = 0.25\,\text{s}$, and after $1\,\text{s}$, four time constants, the amplitude is down to $e^{-4} = 1.8\%$ of where it started. So you'd see the mount shake through roughly three visible cycles and stop.
:::

That example runs the calculation forward, from $\zeta$ to the motion. In the lab you usually have to run it backward: you can measure the motion, and you want $\zeta$. The [oscillations lesson](lesson:oscillations) worked out how much an underdamped swing shrinks in one cycle. Successive peaks are one damped period $T_d = 2\pi/\omega_d$ apart, and over that time the envelope is multiplied by $e^{-\sigma T_d}$, with

$$\sigma T_d = \zeta\omega_n\cdot\frac{2\pi}{\omega_n\sqrt{1 - \zeta^2}} = \frac{2\pi\zeta}{\sqrt{1 - \zeta^2}}$$

(For the sensor mount that's $1.28$, so each peak is about 28% of the one before.) The $\omega_n$ has canceled, so the ratio of two successive peaks depends on $\zeta$ alone. Measure two of them, $x_1$ and $x_2$, and take the logarithm of their ratio. That's called the logarithmic decrement, $\delta = \ln(x_1/x_2)$, and it equals $\sigma T_d$:

$$\delta = \frac{2\pi\zeta}{\sqrt{1 - \zeta^2}}$$

Now turn it around to get $\zeta$. Square both sides and multiply out the denominator, $\delta^2(1 - \zeta^2) = 4\pi^2\zeta^2$. Collect the terms in $\zeta^2$ on one side, $\delta^2 = \zeta^2(4\pi^2 + \delta^2)$, and take the square root:

$$\zeta = \frac{\delta}{\sqrt{4\pi^2 + \delta^2}}$$

This is really how the damping of a structure gets measured. You strike it, record the ringing, and take the ratio of two peaks.

```problem
id: overdamped-release
level: 2
params:
  r1: {int: [1, 4]}
  r2: {int: [5, 9]}
  t: {range: [0.1, 0.6], step: 0.1}
derived:
  b: r1 + r2
  q: r1 * r2
  x: (r2 * exp(-r1 * t) - r1 * exp(-r2 * t)) / (r2 - r1)
prompt: |
  A system obeys $\ddot x + {{b}}\,\dot x + {{q}}\,x = 0$ with $x(0) = 1$ and $\dot x(0) = 0$. Find $x$ at $t = {{t}}\,\text{s}$.
answer: x
hints:
  - Solve the characteristic equation $s^2 + {{b}}s + {{q}} = 0$. It has two real roots.
  - Write $x = c_1e^{s_1t} + c_2e^{s_2t}$ and apply both initial conditions.
solution: |
  The characteristic equation factors, $s^2 + {{b}}s + {{q}} = (s + {{r1}})(s + {{r2}})$, so the roots are $s_1 = -{{r1}}$ and $s_2 = -{{r2}}$. They're real and distinct, so the system is overdamped.

  The starting position gives $c_1 + c_2 = 1$, and the starting velocity gives $s_1c_1 + s_2c_2 = 0$. Solving the pair, $c_1 = \dfrac{ {{r2}} }{ {{r2}} - {{r1}} }$ and $c_2 = \dfrac{ -{{r1}} }{ {{r2}} - {{r1}} }$. So

  $$x({{t}}) = \frac{ {{r2}} \times e^{-{{r1}} \times {{t}}} - {{r1}} \times e^{-{{r2}} \times {{t}}} }{ {{r2}} - {{r1}} } = {{x:4}}$$
```

```problem
id: underdamped-release
level: 2
params:
  zeta: {range: [0.1, 0.5], step: 0.1}
  wn: {range: [2, 10], step: 1}
  x0: {int: [1, 5]}
  v0: {range: [0, 10], step: 2}
  t: {range: [0.2, 1], step: 0.1}
derived:
  sg: zeta * wn
  wd: wn * sqrt(1 - zeta ^ 2)
  B: (v0 + sg * x0) / wd
  x: exp(-sg * t) * (x0 * cos(wd * t) + B * sin(wd * t))
prompt: |
  A system $\ddot x + 2\zeta\omega_n\dot x + \omega_n^2x = 0$ has $\zeta = {{zeta}}$ and $\omega_n = {{wn}}\,\text{rad/s}$. It starts at $x(0) = {{x0}}$ with $\dot x(0) = {{v0}}$. Find $x$ at $t = {{t}}\,\text{s}$, taking the trigonometric functions in radians.
answer: x
abs: 0.02
hints:
  - Compute $\sigma = \zeta\omega_n$ and $\omega_d$, then $A = x_0$ and $B = (v_0 + \sigma x_0)/\omega_d$.
solution: |
  First the decay rate and the damped frequency: $\sigma = \zeta\omega_n = {{sg}}\,\text{s}^{-1}$ and $\omega_d = \omega_n\sqrt{1 - \zeta^2} = {{wd:4}}\,\text{rad/s}$.

  Then the constants from the starting conditions, $A = x_0 = {{x0}}$ and $B = (v_0 + \sigma x_0)/\omega_d = ({{v0}} + {{sg}}\times{{x0}})/{{wd:4}} \approx {{B:3}}$. Now put everything into the solution:

  $$x({{t}}) = e^{-{{sg}} \times {{t}}}\left({{x0}} \times \cos({{wd:4}} \times {{t}}) + {{B:3}} \times \sin({{wd:4}} \times {{t}})\right) \approx {{x:.2f}}$$
```

```problem
id: log-decrement
level: 3
params:
  x1: {int: [10, 20]}
  ratio: {range: [1.5, 4], step: 0.25}
derived:
  x2: x1 / ratio
  d: ln(ratio)
  zeta: d / sqrt(4 * pi ^ 2 + d ^ 2)
prompt: |
  After a hammer tap, a structure oscillates, and two successive peaks on the same side measure ${{x1}}\,\text{mm}$ and ${{x2:3}}\,\text{mm}$. Estimate its damping ratio $\zeta$.
answer: zeta
tolerance: 0.03
hints:
  - The ratio of the peaks is $e^{\sigma T_d} = \exp\!\left(2\pi\zeta/\sqrt{1 - \zeta^2}\right)$. Take the logarithm.
  - Solve $\delta = 2\pi\zeta/\sqrt{1 - \zeta^2}$ for $\zeta$ by squaring.
solution: |
  The logarithmic decrement is the log of the ratio of the peaks, $\delta = \ln(x_1/x_2) = \ln({{ratio}}) = {{d:4}}$.

  It's related to the damping by $\delta = \dfrac{2\pi\zeta}{\sqrt{1 - \zeta^2}}$. Square that and clear the denominator, $\delta^2(1 - \zeta^2) = 4\pi^2\zeta^2$, then collect the $\zeta^2$ terms, $\zeta^2 = \dfrac{\delta^2}{4\pi^2 + \delta^2}$, and take the root:

  $$\zeta = \frac{ {{d:4}} }{\sqrt{4\pi^2 + {{d:4}}^2}} = {{zeta:3}}$$

  When the damping is light, $\delta^2$ is small next to $4\pi^2$, and this is close to $\delta/2\pi$.
```

## Choosing $\zeta$

Now we can say what the landing leg was asking for. Here's the range a designer chooses from:

| $\zeta$ | Behavior | Typical occurrence |
|:--:|---|---|
| $0$ | oscillates indefinitely at $\omega_n$ | idealized structure, orbit-like oscillation |
| $0.005$–$0.05$ | oscillates for tens of cycles | metal structures and tanks |
| $0.2$–$0.5$ | clearly oscillatory, a few cycles | a lightly damped mount |
| $\approx 0.7$ | one small overshoot, then settled | the usual design target |
| $1$ | fastest return without crossing | a common target for door closers and instrument needles |
| $\gg 1$ | slow creep toward rest | over-stiff dampers |

:::rule[Why 0.7?]
In a feedback loop the aim is to settle quickly. A $\zeta$ near $0.7$ gives a fast response with an overshoot of only about 5%, a figure we'll derive in the next lesson. Go lower and the response takes longer to settle because it keeps oscillating; go higher and it takes longer because it creeps. Critical damping is the edge of the region with no overshoot, the point where there's just enough damping to prevent it.
:::

:::warning[Two kinds of "natural frequency"]
$\omega_n$ is the frequency the system *would* oscillate at without damping. The frequency you actually see in an underdamped oscillation is $\omega_d = \omega_n\sqrt{1 - \zeta^2}$, which is somewhat lower. At $\zeta = 0.1$ the difference is half a percent, but at $\zeta = 0.7$ it's 29%. $\omega_n$ is also the distance of the roots from the origin, the radius of the circle in the root-plane figure.
:::

From here the book takes this equation in two directions. One is to write $v = \dot x$, which turns the single second-order equation into a pair of first-order ones for $\mathbf x = (x, v)$,

$$\dot{\mathbf x} = \begin{bmatrix}0&1\\-\omega_n^2&-2\zeta\omega_n\end{bmatrix}\mathbf x$$

and the eigenvalues of that matrix are exactly the roots we found. That's the [state-space](lesson:state-space) form, and it's how a flight computer stores the same system. The other is to push on the system from outside, with a force that acts all the time, and ask for its *forced* response, which is the [next lesson](lesson:forced-response).

```problem
id: door-closer
type: self
level: 2
prompts:
  - |
    A hydraulic door closer is set so that, after the door is opened and released, it swings past the closed position, bounces back, and rattles a few times before settling. In a few sentences, say which of $\zeta$ and $\omega_n$ you would change, in which direction, and what goes wrong if the change is overdone.
  - |
    A landing leg bounces three times after touchdown. Which parameter is wrong, how would you correct it, and why shouldn't the damper be made as stiff as possible?
rubric:
  - The bouncing means the system is underdamped ($\zeta < 1$), so the damping coefficient $c$ should be increased, raising $\zeta$
  - A value of roughly $\zeta \approx 0.7$ to $1$ removes the repeated overshoot
  - Too much damping ($\zeta \gg 1$) makes the return slow, because the slow root moves toward zero, and a stiff damper also transmits the shock
solution: |
  Crossing the rest position again and again means it's oscillating, so the system is underdamped, with $\zeta < 1$. To raise $\zeta$, increase the damper's coefficient $c$, and aim for somewhere between about $0.7$ and $1$, where there's at most one overshoot.

  Going far past critical damping is a mistake, for two reasons. The slow root, $-\omega_n(\zeta - \sqrt{\zeta^2 - 1}) \approx -\omega_n/2\zeta$, moves toward zero, so the response creeps in instead of settling. And a very stiff damper hardly gives, so a sudden load on it, a landing or a hard shove on the door, goes straight into the structure.
```

:::recap
- The standard form is $\ddot x + 2\zeta\omega_n\dot x + \omega_n^2x = 0$, with $\omega_n = \sqrt{k/m}$ and $\zeta = c/(2\sqrt{km})$, the damping as a fraction of its critical value.
- Trying $x = e^{st}$ gives the characteristic equation $s^2 + 2\zeta\omega_ns + \omega_n^2 = 0$, whose roots are $s = -\zeta\omega_n \pm \omega_n\sqrt{\zeta^2 - 1}$.
- For $\zeta > 1$ the response is two real decays and no oscillation, dominated by the slow root. For $\zeta = 1$ it's $(c_1 + c_2t)e^{-\omega_nt}$. For $\zeta < 1$ it's $e^{-\sigma t}(A\cos\omega_dt + B\sin\omega_dt)$, with $\sigma = \zeta\omega_n$ and $\omega_d = \omega_n\sqrt{1 - \zeta^2}$.
- In the root plane, $-\zeta\omega_n$ is the decay rate, $\omega_d$ the frequency of oscillation and $\omega_n$ the radius, with $\cos\theta = \zeta$.
- In the underdamped case the constants are $A = x_0$ and $B = (v_0 + \sigma x_0)/\omega_d$. The damping ratio can be estimated from two successive peaks as $\zeta = \delta/\sqrt{4\pi^2 + \delta^2}$.
:::
