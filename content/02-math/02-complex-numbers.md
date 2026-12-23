---
id: complex-numbers
title: Complex Numbers and Euler's Formula
summary: Why engineers describe oscillations with complex exponentials, and how multiplying by a complex number turns an arrow.
minutes: 85
prereqs:
  - approximations
  - oscillations
exercises:
  - oscillations
objectives:
  - Convert between rectangular and polar form
  - Multiply and divide complex numbers geometrically
  - Use Euler's formula to turn sums and derivatives of sinusoids into algebra
  - Represent a sinusoid as a rotating phasor and add sinusoids by adding phasors
practice:
  - pump-on-a-shaking-stand
  - second-quadrant-angle
  - keep-them-out-of-step
  - soft-mounts
  - slow-transducer
  - balance-the-rotor
  - nearly-in-step
terms:
  - complex-number
  - eulers-formula
  - phasor
  - complex-conjugate
  - magnitude-and-phase
  - imaginary-unit
notes: "Introduce j (engineering convention; i is current) and say the course uses j from here on. Derive
  Euler's formula from Taylor series (ties to previous lesson). Widget: rotating phasor whose projection draws
  a sine wave."
---

A shaker table is vibrating a satellite at 40 Hz, and the accelerometers pick up two sinusoidal contributions at that frequency. One has an amplitude of $3\,g$. The other has an amplitude of $4\,g$ and runs a quarter of a cycle ahead of the first. How big is their sum?

It can't be $7\,g$, because the two peaks don't arrive together, and it can't be $1\,g$, because the two aren't pushing against each other either. With trigonometry you'd expand $\cos(\omega t + 90^\circ)$, collect terms and wrestle the result back into a single cosine with a new phase. With complex numbers the same calculation is one line of addition, and the answer is $5\,g$.

That's why engineers use complex numbers all through vibration, circuits, control and signal processing. Nothing physical is complex here; the accelerometer reads a real number. The complex numbers are bookkeeping that makes the algebra of oscillation easy, so let's set the bookkeeping up.

## Numbers with a direction

You've met $\sqrt{-1}$ in physics, probably as $i$. Engineers can't use $i$ for it, because $i$ is already the electric current, so they write $j$, and from here on this course does the same:

$$j^2 = -1$$

A [[complex-number]] is $z = a + bj$, with $a$ and $b$ ordinary real numbers. Think of it as a point in a plane, or an arrow from the origin out to that point. We measure $a$ along the horizontal axis, called the "real" axis, and $b$ up the vertical one, the "imaginary" axis, and we write $a = \operatorname{Re} z$ and $b = \operatorname{Im} z$. The [[imaginary-unit]] $j$ itself is then the point $(0, 1)$, one step straight up.

But an arrow also has a length and a direction, and those two numbers pin down the point just as well as $a$ and $b$ do. That's the **polar form**:

$$|z| = \sqrt{a^2 + b^2} \qquad \angle z = \theta = \operatorname{atan2}(b, a)$$

The length $|z|$ is called the **magnitude**, and the angle $\theta$, measured counterclockwise from the positive real axis, is the **phase** (mathematicians say argument). Together they're the [[magnitude-and-phase]]. Going back is trigonometry on the same right triangle: $a = |z|\cos\theta$ and $b = |z|\sin\theta$. As shorthand we'll write $z = |z|\angle\theta$, so $2\angle 30^\circ$ is the arrow of length 2 pointing $30^\circ$ above the real axis.

:::warning[Use atan2, not atan]
$\arctan(b/a)$ only ever gives back angles between $-90^\circ$ and $90^\circ$, so it can't tell $3 + 4j$ from $-3 - 4j$: both have $b/a = 4/3$. You have to look at which quadrant the point is in, and $\operatorname{atan2}(b, a)$, which takes the two numbers separately, does that for you. The point $-3 + 4j$ is up and to the left, at $180^\circ - 53.1^\circ = 126.9^\circ$, but $\arctan(4/(-3))$ says $-53.1^\circ$, down and to the right.
:::

There's one more operation we'll need. The [[complex-conjugate]] of $z$ flips the sign of the imaginary part, $\bar z = a - bj$, which reflects the point in the real axis. Multiply a number by its conjugate and the imaginary parts cancel:

$$z\bar z = (a + bj)(a - bj) = a^2 - abj + abj - b^2j^2 = a^2 + b^2 = |z|^2$$

which is real. That's how we divide by a complex number: multiply top and bottom by the conjugate of the bottom, and the bottom becomes the real number $|z|^2$.

```problem
id: polar-magnitude
level: 1
quick: true
params:
  a: {int: [2, 12]}
  b: {int: [2, 12]}
derived:
  s2: a ^ 2 + b ^ 2
  r: hypot(a, b)
prompts:
  - |
    Find the magnitude $|z|$ of $z = {{a}} + {{b}}j$.
  - |
    A complex amplitude is ${{a}} + {{b}}j$. How long is its arrow in the complex plane?
answer: r
hint: The real and imaginary parts are the two sides of a right triangle, and the arrow is its hypotenuse.
solution: |
  The arrow is the hypotenuse of a right triangle whose sides are the real part and the imaginary part, so Pythagoras gives its length:

  $$|z| = \sqrt{ {{a}}^2 + {{b}}^2 } = \sqrt{ {{s2}} } = {{r}}$$
```

```problem
id: second-quadrant-angle
level: 2
params:
  a: {int: [1, 9]}
  b: {int: [1, 9]}
derived:
  th: deg(atan2(b, -a))
  naive: deg(atan(b / -a))
prompt: |
  Find the phase angle of $z = -{{a}} + {{b}}j$, in degrees between $-180^\circ$ and $180^\circ$.
answer: th
unit: °
hints:
  - Sketch the point. Which quadrant is it in?
solution: |
  The real part is negative and the imaginary part positive, so the point is up and to the left, in the second quadrant, between $90^\circ$ and $180^\circ$.

  The plain arctangent, $\arctan(b/a)$ with the signs as written, gives ${{naive:4}}^\circ$, which points into the fourth quadrant, exactly the opposite way. Adding $180^\circ$ turns it around:

  $$\theta = 180^\circ + ({{naive:4}}^\circ) = {{th:4}}^\circ$$
```

## Multiplication is rotation

Here's what makes the polar form worth having. Take $z_1 = 2\angle 30^\circ$ and $z_2 = 3\angle 45^\circ$ and multiply them. You get $6\angle 75^\circ$. The lengths have multiplied, $2 \times 3 = 6$, and the angles have added, $30^\circ + 45^\circ = 75^\circ$. That's the rule in general: **magnitudes multiply and phases add**. Division runs the other way, with the magnitudes divided and the phases subtracted.

Why should that be? Multiplying $a + bj$ by $c + dj$ in rectangular form gives a jumble of four products, and it isn't obvious that lengths and angles come out so cleanly. The way in is the simplest multiplication there is, by $j$ alone.

Take any $z = x + yj$ and multiply by $j$. Using $j^2 = -1$,

$$jz = jx + j^2 y = -y + xj$$

The point $(x, y)$ has moved to $(-y, x)$. Sketch it for $(2, 1)$, which goes to $(-1, 2)$, and you'll see the same arrow, the same length, turned a quarter turn counterclockwise. Multiplying by $j$ is a $90^\circ$ rotation.

Now we can do a general product. Let $z_2 = a + bj$ and multiply $z_1$ by it. The distributive law splits the product in two:

$$z_1 z_2 = a\,z_1 + b\,(j z_1)$$

Read that as directions to the point $z_1z_2$: go $a$ times along $z_1$, then $b$ times along $jz_1$, which is $z_1$ turned through $90^\circ$. Now compare how you get to $z_2 = a\cdot 1 + b\cdot j$: go $a$ times along $1$, then $b$ times along $j$, which is $1$ turned through $90^\circ$. The directions are the same, with $z_1$ in the place of $1$.

So the triangle with corners $0$, $1$, $z_2$ is copied, enlarged by $|z_1|$ and turned through $\angle z_1$, into the triangle $0$, $z_1$, $z_1z_2$, as the figure shows. In the copy every length is $|z_1|$ times what it was, so $|z_1z_2| = |z_1|\,|z_2|$. And the copy is turned through $\angle z_1$, so the arrow that pointed at $\angle z_2$ now points at $\angle z_1 + \angle z_2$.

::figure[Multiplying by $z_1$ copies the picture of $z_2$. The triangle $0$, $1$, $z_2$ (the smaller one) reappears scaled by $|z_1|$ and turned through $\angle z_1$ as the triangle $0$, $z_1$, $z_1 z_2$, so lengths multiply and angles add.]{src="figures/complex-numbers-multiply.svg" alt="The complex plane with two similar triangles. The first has corners at 0, at 1 on the real axis and at z2, which lies at 45 degrees. The second, larger and turned through 30 degrees, has corners at 0, at z1 and at the product z1 z2, which lies at 75 degrees. Matching angles at the origin are marked."}

So multiplying by a complex number does two things at once: it *scales* by the magnitude and *rotates* by the phase. Multiplying by $j = 1\angle 90^\circ$ is a quarter turn and no scaling. Do it twice, $j \cdot j = 1\angle 180^\circ = -1$, and that's $j^2 = -1$ again. I find it more convincing this way, as a fact about turning arrows, than as a rule somebody made up.

:::think
Try the rule on a case you can multiply out by hand. Take $z_1 = z_2 = 1 + j$. Work out $(1 + j)^2$ in rectangular form, then read off the magnitude and phase of the result and compare them with those of the factors.

---

$(1 + j)^2 = 1 + 2j + j^2 = 1 + 2j - 1 = 2j$. Each factor has magnitude $\sqrt{1^2 + 1^2} = \sqrt 2$ and points at $45^\circ$. The product $2j$ has magnitude $2$, which is $\sqrt2 \times \sqrt2$, and it points straight up, at $90^\circ = 45^\circ + 45^\circ$. In the next section Euler's formula gives a second, purely algebraic reason for the rule.
:::

This is what ties complex numbers to oscillation. An oscillation is the shadow of a steady rotation, as a figure in the next section shows, and we've just seen that rotation is multiplication, so repeated rotation is repeated multiplication.

```problem
id: product-angle
level: 2
params:
  a: {int: [1, 9]}
  b: {int: [1, 9]}
  c: {int: [1, 9]}
  d: {int: [1, 9]}
derived:
  th: deg(atan(b / a)) + deg(atan(d / c))
prompt: |
  What is the phase angle, in degrees, of the product $(\,{{a}} + {{b}}j\,)(\,{{c}} + {{d}}j\,)$? You can multiply it out, or use the fact that phases add.
answer: th
unit: °
solution: |
  Both factors are in the first quadrant, so the plain arctangent is safe for their phases, $\arctan({{b}}/{{a}})$ and $\arctan({{d}}/{{c}})$. Under multiplication the phases add, so

  $$\theta = {{th:4}}^\circ$$

  To check it the long way, the product has real part $ac - bd$ and imaginary part $ad + bc$, and the angle of that point comes out the same.
```

## Euler's formula

Repeated multiplication is what exponentials do, so let's see what happens when we put an imaginary number into one. In [the approximations lesson](lesson:approximations) we wrote down the power series for the exponential:

$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \cdots$$

Nothing in that series needs $x$ to be real; it's just additions and multiplications. So put in $x = j\theta$, with $\theta$ real. Every term now has a power of $j$ in it, and the powers of $j$ go around in a cycle of four:

$$j^1 = j \qquad j^2 = -1 \qquad j^3 = -j \qquad j^4 = 1$$

and then $j^5 = j$ and it starts again, four quarter turns bringing you home.

:::think
Write out the first six terms of $e^{j\theta}$ using that cycle, and sort them into the real ones and the imaginary ones. Each lot is the start of a series you met in the last lesson. What function do the real ones add up to?

```formula
lhs: \operatorname{Re} e^{j\theta}
answer: cos(theta)
vars: [theta]
symbols: {theta: \theta}
catch:
  - answer: 1 - theta^2 / 2 + theta^4 / 24
    say: Right as far as it goes. Those are the first terms of a function with a name.
  - answer: sin(theta)
    say: That series has the odd powers in it, and those are the terms with a j.
  - answer: exp(theta)
    say: The powers of j change some of the signs, and they take half the terms out of the real part.
```

---

$$e^{j\theta} = 1 + j\theta - \frac{\theta^2}{2!} - j\frac{\theta^3}{3!} + \frac{\theta^4}{4!} + j\frac{\theta^5}{5!} - \cdots$$

The real terms are $1 - \theta^2/2! + \theta^4/4! - \cdots$, which is the series for $\cos\theta$. The imaginary terms are $j\,(\theta - \theta^3/3! + \theta^5/5! - \cdots)$, which is $j\sin\theta$.
:::

Six terms only show the pattern getting started. To see that it never breaks, look at the general term. Every term of the series is $(j\theta)^n/n!$, and it's the power of $j$ that decides where the term goes.

When $n$ is even, write it as $2k$. Then $j^{2k} = (j^2)^k = (-1)^k$, which is real and flips between $+1$ and $-1$. So the even terms are all real, with alternating signs, $1$, $-\theta^2/2!$, $+\theta^4/4!$, which is term for term the cosine series from the table in the last lesson. When $n$ is odd, write it as $2k+1$. Then $j^{2k+1} = j\,(j^2)^k = (-1)^k j$, so each odd term is $j$ times a real number, again with alternating signs, $\theta$, $-\theta^3/3!$, $+\theta^5/5!$, and those are the sine series.

So the exponential of an imaginary number splits cleanly into a cosine and a sine. This still surprises me. Nothing about the exponential, which we think of as growth, suggested that it had anything to do with circles.

:::key[Euler's formula]
$$e^{j\theta} = \cos\theta + j\sin\theta$$

$e^{j\theta}$ is the point on the unit circle at angle $\theta$, and a general complex number can be written $z = |z|\,e^{j\theta}$.
:::

Why the unit circle? The magnitude of $e^{j\theta}$ is $\sqrt{\cos^2\theta + \sin^2\theta} = 1$ for every $\theta$, and its phase is $\theta$ itself. The second half of the box follows at once: multiply by $|z|$ and you get $|z|e^{j\theta} = |z|\cos\theta + j\,|z|\sin\theta$, and we saw in the first section that $|z|\cos\theta = a$ and $|z|\sin\theta = b$. So $|z|e^{j\theta}$ is just $a + bj$, the polar form written as an exponential. Two values are worth knowing by heart: half a turn, $e^{j\pi} = -1$, and a quarter turn, $e^{j\pi/2} = j$.

Now the rule that phases add is just the rule of exponents:

$$e^{j\alpha}\,e^{j\beta} = e^{j(\alpha+\beta)}$$

That hands you the trigonometric identities without memorizing any. Write both sides out with [[eulers-formula|Euler's formula]]. The left side is

$$
\begin{aligned}
&(\cos\alpha + j\sin\alpha)(\cos\beta + j\sin\beta) \\
&\qquad = (\cos\alpha\cos\beta - \sin\alpha\sin\beta) \\
&\qquad\quad + j\,(\sin\alpha\cos\beta + \cos\alpha\sin\beta)
\end{aligned}
$$

where the $-\sin\alpha\sin\beta$ is $j\sin\alpha \times j\sin\beta$ with $j^2 = -1$. The right side is $\cos(\alpha+\beta) + j\sin(\alpha+\beta)$. Two complex numbers are equal only if their real parts are equal and their imaginary parts are equal, so

$$\cos(\alpha+\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta \qquad \sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$$

Those are both angle-addition formulas, from one line of multiplication, and this is the quickest way I know to find out which one has the minus sign.

One more pair comes up all the time, and it's the formula run backward. Replace $\theta$ by $-\theta$. Cosine is even, $\cos(-\theta) = \cos\theta$, and sine is odd, $\sin(-\theta) = -\sin\theta$, so

$$e^{-j\theta} = \cos\theta - j\sin\theta$$

which is the mirror image of $e^{j\theta}$ in the real axis, its conjugate. Add this to $e^{j\theta} = \cos\theta + j\sin\theta$ and the sines cancel, leaving $2\cos\theta$; subtract it and the cosines cancel, leaving $2j\sin\theta$. So

$$\cos\theta = \frac{e^{j\theta} + e^{-j\theta}}{2} \qquad \sin\theta = \frac{e^{j\theta} - e^{-j\theta}}{2j}$$

A cosine, then, is the average of two arrows turning in opposite directions, whose imaginary parts always cancel.

The figure below puts Euler's formula in motion. The arrow is $A e^{j(\omega t + \varphi)}$, of length $A$, turning at $\omega$ radians per second. Its shadow on the real axis traces a cosine, and its shadow on the imaginary axis a sine. That's what people mean when they say a sinusoid is a circle seen edge-on.

::widget{name="euler-phasor"}

```problem
id: phasor-real-part
type: expression
level: 1
vars: {A: [0.5, 5], w: [1, 20], t: [0, 3], phi: [-3, 3]}
prompt: |
  Write the real part of $A\,e^{j(\omega t + \varphi)}$ as a real function.
answer: A * cos(w * t + phi)
symbols: {w: \omega, phi: \varphi}
catch:
  - answer: A * sin(w * t + phi)
    say: That's the imaginary part, the one with the j.
  - answer: A * cos(w * t) + phi
    say: The phase is part of the angle, so it belongs inside the cosine.
answerTex: A\cos(\omega t + \varphi)
solution: |
  Euler's formula with the angle $\omega t + \varphi$ gives

  $$A e^{j(\omega t + \varphi)} = A\cos(\omega t + \varphi) + jA\sin(\omega t + \varphi)$$

  and the real part, the part without the $j$, is $A\cos(\omega t + \varphi)$.
```

## Phasors: sinusoids as arrows

Now back to the shaker table. Any steady sinusoid, $x(t) = A\cos(\omega t + \varphi)$, is the real part of an arrow going around, because Euler's formula with the angle $\omega t + \varphi$ gives

$$Ae^{j(\omega t + \varphi)} = A\cos(\omega t + \varphi) + jA\sin(\omega t + \varphi)$$

The rule of exponents then splits the exponential into a factor that stays put and one that turns:

$$x(t) = \operatorname{Re}\!\left\{ A e^{j\varphi}\, e^{j\omega t} \right\}$$

The first factor, $X = A e^{j\varphi}$, holds the amplitude and the phase of the signal and doesn't change with time. It's called the [[phasor]]. The second factor, $e^{j\omega t}$, is the turning, and it's the same for every signal at the frequency $\omega$, so we can leave it out while we calculate and put it back at the end. (The two together, the arrow that spins in the figure, make a *rotating* phasor.)

Two things follow, and between them they do most of the work. The first is about adding signals. The real part of a sum is the sum of the real parts. So if $x_1 = \operatorname{Re}\{X_1e^{j\omega t}\}$ and $x_2 = \operatorname{Re}\{X_2e^{j\omega t}\}$, then

$$x_1 + x_2 = \operatorname{Re}\{(X_1 + X_2)\,e^{j\omega t}\}$$

so to add two sinusoids of the same frequency, we add their phasors. In a picture, the two arrows turn together. Put one at the tip of the other and the arrow to the far tip turns with them without changing length, and at every moment its shadow on the real axis is the sum of their shadows. The figure freezes one instant.

For the shaker table, the first signal has phasor $3$. The second is a quarter cycle ahead, a phase of $90^\circ$, so its phasor is $4e^{j90^\circ} = 4(\cos 90^\circ + j\sin 90^\circ) = 4j$. Add them: $3 + 4j$. Its magnitude is $\sqrt{9 + 16} = 5$ and its phase is $\arctan(4/3) = 53.1^\circ$. So the total vibration is $5\cos(\omega t + 53.1^\circ)$, in units of $g$, the $5\,g$ we were promised.

::figure[The shaker-table signals at one instant, $\omega t = 20^\circ$. The phasors $3$ and $4j$, both turned through $20^\circ$ and placed head to tail, add to an arrow of length $5$; dropping each tip onto the real axis shows that the sum's shadow, $1.45\,g$, is the sum of the two shadows, $2.82\,g$ and $-1.37\,g$.]{src="figures/complex-numbers-phasor-sum.svg" alt="Two phasors drawn head to tail in the complex plane, both turned 20 degrees from their starting position: the first of length 3, the second of length 4 at right angles to it, and their sum of length 5. Dotted lines drop from each tip to the real axis, where the projections are labeled as the two measured signals and their sum."}

The right angle made that easy. In general, with amplitudes $A_1$ and $A_2$ and the second ahead of the first by a phase $\varphi$, the phasor sum is $A_1 + A_2e^{j\varphi}$.

:::think
Find the amplitude of the total. Split the sum into its real and imaginary parts, take the length, and tidy up what's under the root.

```formula
lhs: '|A_1 + A_2e^{j\varphi}|'
answer: sqrt(A1^2 + A2^2 + 2 * A1 * A2 * cos(phi))
vars: [A1, A2, phi]
symbols: {A1: A_1, A2: A_2, phi: \varphi}
catch:
  - answer: sqrt(A1^2 + A2^2 - 2 * A1 * A2 * cos(phi))
    say: Try it with a phase of zero, where the two should simply add.
  - answer: A1 + A2 * cos(phi)
    say: That's the real part. The arrow has an imaginary part as well.
  - answer: A1^2 + A2^2 + 2 * A1 * A2 * cos(phi)
    say: That's the square of the length.
  - answer: sqrt(A1^2 + A2^2)
    say: That's the right-angled case. What does the cosine in the real part leave behind when you square it?
```

---

By Euler's formula the real part is $A_1 + A_2\cos\varphi$ and the imaginary part is $A_2\sin\varphi$. To get the magnitude, square both parts and add:

$$(A_1 + A_2\cos\varphi)^2 + (A_2\sin\varphi)^2 = A_1^2 + 2A_1A_2\cos\varphi + A_2^2\cos^2\varphi + A_2^2\sin^2\varphi$$

The last two terms are $A_2^2(\cos^2\varphi + \sin^2\varphi) = A_2^2$, so taking the square root,

$$|A_1 + A_2e^{j\varphi}| = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos\varphi}$$
:::

That's the law of cosines for the triangle the two arrows make. (The sign of the cosine term is a plus here because $\varphi$ is the angle between the two arrows, and the angle inside the triangle is $180^\circ - \varphi$.) Try it on cases we know. In phase, $\cos\varphi = 1$ and it gives $A_1 + A_2$. Opposed, $\cos\varphi = -1$ and it gives $|A_1 - A_2|$. At $\varphi = 90^\circ$ the cosine is zero and it's Pythagoras, the $5\,g$ of the shaker table.

```problem
id: phasor-sum
level: 2
quick: true
params:
  A1: {range: [1, 6], step: 0.5}
  A2: {range: [1, 6], step: 0.5}
  phi: {range: [20, 160], step: 10}
derived:
  re: A1 + A2 * cosd(phi)
  im: A2 * sind(phi)
  amp: hypot(re, im)
prompt: |
  Two vibration sources at the same frequency contribute $x_1 = ({{A1}}\,\text{m/s}^2)\cos\omega t$ and $x_2 = ({{A2}}\,\text{m/s}^2)\cos(\omega t + {{phi}}^\circ)$. What is the amplitude of $x_1 + x_2$?
answer: amp
unit: m/s²
hints:
  - Add the phasors $A_1 + A_2e^{j\varphi}$, then take the magnitude.
solution: |
  The phasors are $A_1 = {{A1}}$ and $A_2e^{j\varphi} = {{A2}}\angle {{phi}}^\circ$, both in $\text{m/s}^2$.

  Add real parts and imaginary parts separately. The real part of the sum is ${{A1}} + {{A2}} \times \cos {{phi}}^\circ = {{re:4}}$ and the imaginary part is ${{A2}} \times \sin {{phi}}^\circ = {{im:4}}$, and the amplitude is the length of that arrow:

  $$|{\rm sum}| = \sqrt{ ({{re:4}})^2 + ({{im:4}})^2 } \approx {{amp:4}}\,\text{m/s}^2$$

  As a check, it lies between $|A_1 - A_2|$ and $A_1 + A_2$.
```

```problem
id: pump-on-a-shaking-stand
level: 1
params:
  M: {range: [5, 9], step: 0.5}
  am: {range: [40, 80], step: 5}
  S: {range: [1, 3], step: 0.5}
  as: {choice: [10, 20, 110, 130, 150]}
derived:
  mx: M * cosd(am)
  my: M * sind(am)
  sx: S * cosd(as)
  sy: S * sind(as)
  px: mx - sx
  py: my - sy
  P: hypot(px, py)
prompt: |
  This one is half done, and you finish it.

  An accelerometer sits on the mount of a pump on a test stand. The stand shakes a little by itself, because of the machinery around it. With the pump off, the accelerometer reads ${{S}}\,\text{m/s}^2$ at a phase of ${{as}}^\circ$. With the pump running, it reads ${{M}}\,\text{m/s}^2$ at a phase of ${{am}}^\circ$. Both are at the same frequency, and both phases are measured from the same clock. How much of the vibration does the pump itself make?

  **First,** what we read with the pump on is the pump and the stand together, so the pump's phasor is the difference of the two readings, $P = M - S$. Phasors don't subtract by length, so we need real and imaginary parts.

  **Second,** the reading with the pump on is

  $$M = {{M}}\cos {{am}}^\circ + j\,{{M}}\sin {{am}}^\circ = {{mx:4}} + {{my:4}}j$$

  **Third,** do the same for the stand, subtract, and find the amplitude.
answer: P
unit: m/s²
hints:
  - The stand's phasor has real part ${{S}}\cos {{as}}^\circ$ and imaginary part ${{S}}\sin {{as}}^\circ$.
solution: |
  The stand's phasor is

  $$S = {{S}}\cos {{as}}^\circ + j\,{{S}}\sin {{as}}^\circ = {{sx:4}} + {{sy:4}}j$$

  Take it away from the first one, real part from real part and imaginary from imaginary:

  $$P = ({{mx:4}} - ({{sx:4}})) + ({{my:4}} - {{sy:4}})j \approx {{px:4}} + {{py:4}}j$$

  and the amplitude is its length:

  $$|P| = \sqrt{ ({{px:4}})^2 + ({{py:4}})^2 } \approx {{P:3}}\,\text{m/s}^2$$

  Subtracting the two readings as plain numbers would have been right only if they'd had the same phase.
```

```problem
id: keep-them-out-of-step
level: 2
params:
  A1: {range: [0.4, 0.9], step: 0.05}
  A2: {range: [0.4, 0.9], step: 0.05}
  L: {range: [0.4, 1.2], step: 0.05}
derived:
  sq: A1^2 + A2^2
  L2: L^2
  two: 2 * A1 * A2
  c: (L2 - sq) / two
  phi: acosd(clamp(c, -1, 1))
  sum: A1 + A2
  least: abs(A1 - A2)
require: [c > -0.9, c < 0.75, abs(c) > 0.05]
prompt: |
  Two cooling pumps on a satellite sit on the same panel as a camera. They run at 3,000 rpm from one clock, so they turn at exactly the same speed, and the controller can hold any phase it likes between them.

  Running alone, one of them shakes the camera with an amplitude of ${{A1}}\,\text{m/s}^2$ and the other with ${{A2}}\,\text{m/s}^2$, both along the same line. The camera's pictures blur above ${{L}}\,\text{m/s}^2$. With both pumps running, how far apart in phase must they be kept, at the least? Take the phase between their two vibrations, in degrees from 0 to 180.
answer: phi
unit: °
hints:
  - With no phase difference the amplitudes simply add. As the two arrows open out, what happens to the length of their sum?
  - Set the amplitude of the sum equal to the limit and solve for the cosine of the angle.
solution: |
  In step they'd make ${{A1}} + {{A2}} = {{sum}}\,\text{m/s}^2$, which is too much. Opposed they'd leave only the difference, ${{least}}\,\text{m/s}^2$. Somewhere in between, the total passes the limit, and we want the angle where it does.

  The amplitude of the sum of two phasors an angle $\varphi$ apart obeys $L^2 = A_1^2 + A_2^2 + 2A_1A_2\cos\varphi$. Solve it for the cosine:

  $$\cos\varphi = \frac{L^2 - A_1^2 - A_2^2}{2A_1A_2} = \frac{ {{L}}^2 - {{A1}}^2 - {{A2}}^2 }{2 \times {{A1}} \times {{A2}} } = {{c}}$$

  and $\varphi = {{phi:4}}^\circ$. Any phase between that and $180^\circ$ keeps the camera happy. The speed of the pumps didn't come into it, only that they're the same.
```

```problem
id: balance-the-rotor
level: 3
params:
  O: {range: [3, 8], step: 0.5}
  ao: {range: [20, 160], step: 10}
  T: {range: [3, 9], step: 0.5}
  at: {range: [-80, 170], step: 10}
  Wt: {choice: [2, 4, 5]}
derived:
  ox: O * cosd(ao)
  oy: O * sind(ao)
  tx: T * cosd(at)
  ty: T * sind(at)
  dx: tx - ox
  dy: ty - oy
  D: hypot(dx, dy)
  ad: deg(atan2(dy, dx))
  W: Wt * O / D
  back: ao - 180
  raw: back - ad
  aw: raw - 360 * round(raw / 360)
require: [D > 2, abs(aw) < 172, abs(aw) > 5, abs(ad) < 175, W > 1]
prompt: |
  The rotor of a turbopump is never perfectly balanced. A little extra metal somewhere off the axis swings around with it and shakes the bearings. Nobody can see where it is, so you find it by a trial. Run the pump and read the vibration. Stop it, fix a small trial mass at a marked place on the rim, run again at the same speed, and read it again.

  Two facts make this work. The vibration a mass causes is proportional to the mass, and if you move the mass around the rim by some angle, the phase of its vibration moves by the same angle. So a mass can be written as a phasor too: so many grams, at such an angle on the rim.
steps:
  - ask: |
      The vibration was $O$ to begin with, and $T$ with the trial mass $W_t$ in place. All three are complex numbers. The trial mass is now taken off. What mass $W$ would bring the vibration to zero?
    lhs: W
    answer: -O * Wt / (T - O)
    vars: {O: [1, 2], T: [3, 5], Wt: [1, 3]}
    symbols: {Wt: W_t}
    catch:
      - {answer: O * Wt / (T - O), say: "That mass would double the vibration you began with."}
      - {answer: -O * Wt / T, say: "T is what the rotor and the trial mass do together. What did the trial mass do by itself?"}
      - {answer: -T * Wt / (T - O), say: "That's the mass to add with the trial mass still in place. It's been taken off again."}
    hints:
      - The trial mass by itself added $T - O$ to the vibration. So how much vibration does one gram at angle zero make?
      - The correction has to make a vibration of $-O$.
    solution: |
      The trial mass changed the vibration from $O$ to $T$, so by itself it makes $T - O$. Divide by $W_t$ and you have the vibration per gram, $(T - O)/W_t$, a complex number that knows about the size and the phase at once. We want a mass whose vibration is $-O$:

      $$W\,\frac{T - O}{W_t} = -O \qquad\Longrightarrow\qquad W = -\frac{O\,W_t}{T - O}$$
  - ask: |
      The first run gave ${{O}}\,\text{mm/s}$ at a phase of ${{ao}}^\circ$. With ${{Wt}}\,\text{g}$ at the $0^\circ$ mark, the second gave ${{T}}\,\text{mm/s}$ at ${{at}}^\circ$. How many grams does the correction weigh?
    answer: W
    unit: g
    tolerance: 0.03
    hints:
      - You need the length of $T - O$. Put both into real and imaginary parts and subtract.
    solution: |
      Subtraction wants real and imaginary parts:

      $$O = {{ox:4}} + ({{oy:4}})j, \qquad T = {{tx:4}} + ({{ty:4}})j$$

      so $T - O \approx {{dx:4}} + ({{dy:4}})j$, and its length is ${{D:4}}\,\text{mm/s}$. Magnitudes multiply and divide by themselves, so

      $$|W| = \frac{|O|\,|W_t|}{|T - O|} = \frac{ {{O}} \times {{Wt}} }{ {{D:4}} } \approx {{W:3}}\,\text{g}$$
  - ask: |
      At what angle on the rim does it go? Give it in degrees, between $-180^\circ$ and $180^\circ$.
    answer: aw
    unit: °
    abs: 2
    hints:
      - Phases subtract in a division, and the minus sign is half a turn.
      - Check which quadrant $T - O$ is in before you trust an arctangent.
    solution: |
      The difference $T - O$ has the phase $\operatorname{atan2}({{dy:4}},\ {{dx:4}}) = {{ad:4}}^\circ$. The trial mass was at $0^\circ$ and adds nothing. The minus sign turns $O$ through half a circle, from ${{ao}}^\circ$ to ${{back}}^\circ$. Now subtract the phase of the bottom from that of the top:

      $${{back}}^\circ - ({{ad:4}}^\circ) \approx {{raw:4}}^\circ$$

      which, brought into the range from $-180^\circ$ to $180^\circ$, is ${{aw:4}}^\circ$. Then you run the pump a third time. What's left won't be exactly zero, because neither reading was perfect, and a second round usually takes care of most of it.
```

```problem
id: nearly-in-step
type: self
level: 2
prompt: |
  Two pumps are bolted to the same frame. One turns at 500.0 revolutions a second and the other at 500.4. Each makes the frame vibrate once per revolution. Running alone, one gives an amplitude of $4\,g$ and the other $2\,g$, along the same direction. The frame's limit is $5\,g$.

  A colleague has looked at a tenth of a second of the accelerometer record with both pumps running, and writes: "The amplitude is $2.5\,g$. The two of them are partly canceling, so we're well inside the limit."

  Write your reply. Say what a longer record would show, with numbers, and what you'd want done about it.
rubric:
  - The frequencies differ by 0.4 Hz, so the phase between the two arrows goes all the way around every 2.5 s
  - The amplitude swings between $4 - 2 = 2\,g$ and $4 + 2 = 6\,g$, which is over the limit for part of every cycle
  - Says what to do, for instance record for many seconds, design for $6\,g$, or lock the speeds together and choose the phase
solution: |
  The two would hold their phase only if they turned at exactly the same speed. They differ by 0.4 revolutions a second, so seen from the first pump's arrow, the second one goes slowly around, once every $1/0.4 = 2.5$ seconds. When the two arrows line up, the amplitude is $4 + 2 = 6\,g$. When they're opposed it's $4 - 2 = 2\,g$. A tenth of a second is a twenty-fifth of that cycle, and it happened to fall near the bottom.

  How long is it over the limit? The sum reaches $5\,g$ when $25 = 16 + 4 + 16\cos\varphi$, so $\cos\varphi = 0.31$ and $\varphi = 72^\circ$. It's over whenever the arrows are closer than that, which is $144^\circ$ out of $360^\circ$, or 40% of the time.

  So I'd ask for a record of at least ten seconds, to see the swing for ourselves, and I'd treat the vibration as $6\,g$. If that's too much for the frame, either one pump has to be quieter, or both have to run from one clock with the phase held where they oppose each other.
```

## Derivatives become multiplication

The second thing phasors do is make calculus disappear. Differentiate the turning factor. The chain rule works with $j\omega$ in the exponent just as with a real constant (check it on $\cos\omega t + j\sin\omega t$ if you like), so

$$\frac{d}{dt}e^{j\omega t} = j\omega\, e^{j\omega t}$$

The phasor $X$ is a constant, so differentiating $Xe^{j\omega t}$ just multiplies it by $j\omega$. If $X$ is the position phasor, the velocity phasor is $j\omega X$.

:::think
The acceleration takes one more derivative. What single real number does it multiply the position phasor by?

```formula
lhs: \frac{\text{acceleration phasor}}{X}
answer: -(w^2)
vars: [w]
symbols: {w: \omega}
catch:
  - answer: w^2
    say: What is j times j?
  - answer: w
    say: Each derivative brings down a whole factor of jω. How many have there been since the position?
```

---

Two derivatives bring down two factors of $j\omega$, and $j^2 = -1$, so the acceleration phasor is

$$(j\omega)^2 X = -\omega^2 X$$

You may remember this from [oscillations](lesson:oscillations), where differentiating $\cos\omega t$ twice gave back $-\omega^2\cos\omega t$.
:::

There's one thing to clear up. The real signal is only the *real part* of $Xe^{j\omega t}$, and we've differentiated the whole thing. That's allowed, because differentiating a complex function means differentiating its real and imaginary parts separately, and they never mix.

Now read the phasors with the multiplication rule. Multiplying by $j\omega$ scales by $\omega$ and turns by $90^\circ$, so the velocity has amplitude $\omega A$ and runs a quarter cycle ahead of the position. Multiplying by $-\omega^2 = \omega^2\angle 180^\circ$ scales by $\omega^2$ and turns by half a cycle, so the acceleration has amplitude $\omega^2 A$ and is exactly opposite to the position: when a vibrating panel is farthest out it's being pulled back hardest. You can check the velocity the old way: the derivative of $A\cos(\omega t + \varphi)$ is $-\omega A\sin(\omega t + \varphi) = \omega A\cos(\omega t + \varphi + 90^\circ)$.

:::rule[Vibration is specified by acceleration]
A displacement amplitude of $1\,\text{mm}$ at $10\,\text{Hz}$ is a gentle sway. Its acceleration amplitude is $\omega^2 A = (2\pi\cdot10)^2\times 10^{-3} \approx 3.9\,\text{m/s}^2$, about $0.4\,g$. The same $1\,\text{mm}$ at $100\,\text{Hz}$ gives $100$ times as much, about $40\,g$. Acceleration grows with the *square* of the frequency, and that's why high-frequency vibration damages electronics even when the displacements are tiny, and why vibration engineers quote acceleration rather than displacement.
:::

The real payoff is what $d/dt \to j\omega$ does to a differential equation.

:::example[A first-order lag driven by a sinusoid]
A thermocouple, a servo or a sensor filter often behaves like $\tau\dot y + y = u$, where $u$ is the input, $y$ the output and $\tau$ a time constant. If the input is $u = \cos\omega t$, what fraction of its amplitude reaches the output, and how late does it arrive?

---

Once the start-up transient has died away, the output is a sinusoid at the input's frequency, so both have phasors, $U$ and $Y$. The derivative $\dot y$ becomes $j\omega Y$, and the equation becomes

$$j\omega\tau\,Y + Y = U$$

with no derivatives left. Factor out $Y$ and divide:

$$\frac{Y}{U} = \frac{1}{1 + j\omega\tau}$$

The ratio's magnitude is the fraction of the amplitude that gets through, and its phase is the shift. Division divides magnitudes and subtracts phases, and the bottom, $1 + j\omega\tau$, has magnitude $\sqrt{1 + (\omega\tau)^2}$ and phase $\arctan(\omega\tau)$, so

$$\left|\frac{Y}{U}\right| = \frac{1}{\sqrt{1 + (\omega\tau)^2}} \qquad \angle\frac{Y}{U} = -\arctan(\omega\tau)$$

where the minus sign means a lag. At $\omega = 1/\tau$ the magnitude is $1/\sqrt 2 = 0.707$ and the phase $-45^\circ$, an eighth of a cycle late. Slow signals, $\omega\tau \ll 1$, pass almost unchanged, and fast ones are strongly cut down.

That's the frequency response of a low-pass filter, found without solving a differential equation. The [first-order lesson](lesson:first-order-odes) gets to the same $\tau$ in the time domain.
:::

```problem
id: lag-magnitude
level: 2
params:
  tau: {range: [0.05, 2], step: 0.05}
  w: {range: [1, 40], step: 1}
require:
  - w * tau > 0.3
  - w * tau < 6
derived:
  wt: w * tau
  gain: 1 / sqrt(1 + wt ^ 2)
  lag: deg(atan(wt))
prompt: |
  A sensor with time constant $\tau = {{tau}}\,\text{s}$ (so $\tau\dot y + y = u$) is driven by $u = \cos(\omega t)$ with $\omega = {{w}}\,\text{rad/s}$. By what factor does the amplitude of the steady output differ from that of the input? Give the ratio $|Y/U|$.
answer: gain
hints:
  - Replace $d/dt$ by $j\omega$ and solve for $Y/U$.
solution: |
  In phasor form the equation is $j\omega\tau Y + Y = U$, so $Y/U = 1/(1 + j\omega\tau)$.

  Here $\omega\tau = {{w}} \times {{tau}} = {{wt}}$, and the magnitude of the ratio is 1 over the magnitude of the bottom:

  $$\left|\frac{Y}{U}\right| = \frac{1}{\sqrt{1 + {{wt}}^2}} = {{gain:4}}$$

  The output also lags the input, by $\arctan({{wt}}) = {{lag:3}}^\circ$.
```

```problem
id: vibration-acceleration
level: 3
params:
  f: {range: [20, 200], step: 10}
  d: {range: [0.02, 0.2], step: 0.02}
derived:
  w: 2 * pi * f
  acc: w ^ 2 * d / 1000
  ag: acc / g0
prompt: |
  A panel on an engine mount vibrates sinusoidally at ${{f}}\,\text{Hz}$ with a displacement amplitude of ${{d}}\,\text{mm}$. What is the amplitude of its acceleration, in multiples of $g_0$?
answer: ag
unit: g
hints:
  - For $x = A\cos\omega t$ the acceleration is $-\omega^2 x$. Convert Hz to rad/s and mm to m first.
solution: |
  The acceleration amplitude is $\omega^2 A$, with $\omega$ in radians per second and $A$ in meters. One cycle is $2\pi$ radians, so $\omega = 2\pi f = {{w:4}}\,\text{rad/s}$, and $A = {{d}}\times10^{-3}\,\text{m}$. Then

  $$a_{\max} = \omega^2 A = (2\pi \times {{f}})^2 \times {{d}}\times 10^{-3} = {{acc:4}}\,\text{m/s}^2 = {{ag:3}}\,g_0$$

  The acceleration goes as $f^2$, so doubling the frequency at the same displacement multiplies the load by four.
```

```problem
id: soft-mounts
level: 3
params:
  m: {range: [4, 20], step: 2}
  f: {range: [80, 150], step: 10}
  fn: {range: [25, 40], step: 5}
  a: {range: [15, 40], step: 5}
  N: {choice: [10, 15, 20]}
derived:
  k: round(m * (2 * pi * fn)^2, -3)
  kk: k / 1000
  w: 2 * pi * f
  mw2: m * w^2
  mw2k: mw2 / 1000
  G: k / (mw2 - k)
  box: a * G
  Np: N + 1
  kmax: mw2k / Np
prompt: |
  A box of electronics rides on rubber mounts, which act as a spring of stiffness $k$ between the deck and the box. The deck shakes up and down. Call its displacement $u$ and the box's displacement $x$, both measured from rest. The mounts are stretched by $x - u$, so a box of mass $m$ obeys

  $$m\ddot x = -k\,(x - u)$$

  Leave the damping in the rubber out of it. We'd like to know how well the mounts protect the box.
steps:
  - ask: |
      The deck shakes steadily at angular frequency $\omega$, and so does the box once it has settled. Give the two motions phasors $U$ and $X$ and find their ratio.
    lhs: \frac{X}{U}
    answer: k / (k - m * w^2)
    vars: {k: [20, 50], m: [1, 3], w: [0.5, 2.4]}
    symbols: {w: \omega}
    catch:
      - {answer: k / (k + m * w^2), say: "Check the sign. Two derivatives bring down (jω)²."}
      - {answer: k / (k - m * w), say: "There are two dots on that x."}
      - {answer: (k - m * w^2) / k, say: "That's U over X."}
    hints:
      - Two derivatives multiply the phasor by $-\omega^2$. Put that in and there's nothing left but algebra.
    solution: |
      Two derivatives turn $\ddot x$ into $-\omega^2X$, and the equation of motion becomes

      $$-m\omega^2X = -kX + kU$$

      Collect the terms with $X$ on one side, $(k - m\omega^2)\,X = kU$, and divide:

      $$\frac{X}{U} = \frac{k}{k - m\omega^2}$$

      Shake it slowly and the ratio is 1, so the box goes along with the deck. Shake it fast and the bottom is large and negative: the box hardly moves, and what motion it has is opposite to the deck's.
  - ask: |
      The box is ${{m}}\,\text{kg}$ and its mounts have a stiffness of ${{kk}}\,\text{kN/m}$. The deck shakes at ${{f}}\,\text{Hz}$ with an acceleration amplitude of ${{a}}\,\text{m/s}^2$. What's the amplitude of the box's acceleration? (An amplitude is positive.)
    answer: box
    unit: m/s²
    tolerance: 0.03
    hints:
      - Your ratio is for displacements. What do you do to each phasor to get an acceleration, and what does that do to the ratio?
      - ${{f}}\,\text{Hz}$ is cycles per second, and $\omega$ is in radians per second.
    solution: |
      The acceleration phasors are $-\omega^2X$ and $-\omega^2U$, so they're in the same ratio as the displacements. With $\omega = 2\pi \times {{f}} = {{w:4}}\,\text{rad/s}$,

      $$m\omega^2 \approx {{mw2k:4}}\,\text{kN/m}$$

      which is well above the ${{kk}}\,\text{kN/m}$ of the mounts, so the bottom of the fraction is negative. That only says the box moves against the deck. Its size is

      $$ {{a}} \times \frac{ {{kk}} }{ {{mw2k:4}} - {{kk}} } \approx {{box:3}}\,\text{m/s}^2$$
  - ask: |
      The maker of the box won't accept more than a fraction $1/{{N}}$ of the deck's vibration at that frequency. What are the stiffest mounts you could use?
    answer: kmax
    unit: kN/m
    hints:
      - The ratio has to be $1/{{N}}$ in size. Is it positive or negative when the mounts are doing their job?
    solution: |
      When the mounts work, $m\omega^2$ is larger than $k$, so the size of the ratio is $k/(m\omega^2 - k)$. Set that equal to $1/{{N}}$ and solve:

      $$ {{N}}\,k = m\omega^2 - k \qquad\Longrightarrow\qquad k = \frac{m\omega^2}{ {{Np}} } = \frac{ {{mw2k:4}} }{ {{Np}} } \approx {{kmax:3}}\,\text{kN/m}$$

      Anything softer does better at this frequency. Two things stop you from going very far. The box sinks onto its mounts when the vehicle accelerates, and a softer mount moves the box's own natural frequency down to where something else may be shaking.
```

```problem
id: slow-transducer
level: 2
params:
  pc: {range: [60, 100], step: 10}
  tau: {range: [0.6, 2], step: 0.2}
  f: {range: [100, 400], step: 20}
  A: {range: [1, 4], step: 0.1}
derived:
  w: 2 * pi * f
  wt: w * tau / 1000
  fac: sqrt(1 + wt^2)
  real: A * fac
  lim: 0.05 * pc
  over: real - lim
  shown: 100 * A / pc
require: [wt > 0.6, wt < 3.5, real < 12, abs(over) > 0.4, A < lim - 0.2]
prompt: |
  An engine was run at a steady ${{pc}}\,\text{bar}$ of chamber pressure. On the record the pressure wobbles about that value at ${{f}}\,\text{Hz}$, with an amplitude of ${{A}}\,\text{bar}$. The rule on this stand is that an engine doesn't go on to the next test if its chamber pressure swings by more than 5% of its mean to either side.

  The pressure sensor sits at the end of a thin tube, to keep it away from the heat. A calibration showed that its reading $y$ follows the real pressure $p$ according to $\tau\dot y + y = p$, with $\tau = {{tau}}\,\text{ms}$.

  Does the engine go on? Answer with the number of bar by which the swing is over the limit, and make it negative if it's inside.
answer: over
unit: bar
abs: 0.15
hints:
  - Is the amplitude on the record the amplitude in the chamber?
  - The sensor shrinks a wobble by $|1/(1 + j\omega\tau)|$. Which of the two amplitudes do you know?
solution: |
  On the record the swing is ${{shown:2}}\,\%$ of the mean, and that would pass. But the sensor is a first-order lag, and a lag cuts down anything fast. The first thing to find out is how much of the wobble it let through.

  Put phasors into $\tau\dot y + y = p$ and you get $Y/P = 1/(1 + j\omega\tau)$. Here

  $$\omega\tau = 2\pi \times {{f}} \times {{tau}}\times10^{-3} \approx {{wt:4}}$$

  so what we see is the real amplitude divided by $\sqrt{1 + ({{wt:4}})^2} \approx {{fac:4}}$. Go backward to get what was in the chamber:

  $$|P| = {{A}} \times {{fac:4}} \approx {{real:3}}\,\text{bar}$$

  The limit is $0.05 \times {{pc}} = {{lim}}\,\text{bar}$, so the swing is over it by ${{over:.1f}}\,\text{bar}$ (inside it, if that's negative). I'd ask for a sensor closer to the chamber either way. When the correction is this large, the answer leans heavily on the calibration.
```

```problem
id: why-complex
type: self
level: 2
prompts:
  - |
    Accelerometers measure real numbers. In three or four sentences, explain why an engineer analyzing vibration still uses complex numbers, and what is being added when two sinusoids of the same frequency are combined.
  - |
    A colleague objects: "Nothing physical is imaginary, so why write sinusoids as $e^{j\omega t}$?" Answer in a few sentences, saying what happens to a derivative and to a sum.
rubric:
  - The measured signal is the real part of a rotating complex exponential; the complex form is bookkeeping
  - Same-frequency sinusoids add by adding their complex amplitudes (phasors), which keeps track of amplitude and phase together
  - Differentiation becomes multiplication by $j\omega$, so differential equations become algebra
solution: |
  Every steady sinusoid $A\cos(\omega t + \varphi)$ is the real part of $Ae^{j\varphi}e^{j\omega t}$. The complex form puts the amplitude and the phase into one number, the phasor, so two sinusoids at the same frequency are combined by adding their phasors as arrows, and no trigonometric identities are needed. Differentiating becomes multiplying by $j\omega$, which turns a linear differential equation into an algebraic one. The instruments only ever record the real part. The complex numbers are a way of doing the calculation.
```

:::recap
- A complex number $z = a + bj$ is a point or an arrow in the plane. Its polar form is $|z|\angle\theta$, with $|z| = \sqrt{a^2+b^2}$ and $\theta = \operatorname{atan2}(b,a)$; check the quadrant.
- Multiplication multiplies magnitudes and adds phases, so it scales and rotates. Multiplying by $j$ is a quarter turn.
- Euler's formula, $e^{j\theta} = \cos\theta + j\sin\theta$, follows from the exponential series, and it turns the adding of phases into the rule of exponents.
- A sinusoid is the real part of a rotating phasor. Sinusoids of the same frequency add as phasors, and $d/dt$ becomes multiplication by $j\omega$.
- A first-order lag, $1/(1 + j\omega\tau)$, passes slow signals and cuts down fast ones; at $\omega = 1/\tau$ the output is $0.707$ of the input and lags by $45^\circ$.
:::
