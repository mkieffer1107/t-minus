---
id: approximations
title: Taylor Series, Linearization and Small Angles
summary: How a curve is swapped for a straight line near an operating point, and how to tell what that swap costs.
minutes: 35
prereqs:
  - units-estimation
objectives:
  - Linearize a function about an operating point and read the slope as a sensitivity
  - Write the first few terms of a Taylor series about a point
  - Use the small-angle and binomial approximations, with angles in radians
  - Estimate the error of a first-order approximation from the first neglected term, and decide whether it's acceptable
terms:
  - taylor-series
  - linearization
  - small-angle-approximation
  - binomial-approximation
  - first-order-approximation
notes: "Opening: g(h) ~ g0 (1 - 2h/R); a gimbal angle of 5°, where sin δ ≈ δ to 0.13%. Widget: function with tangent
  line/parabola approximations and an error readout as you move away from the expansion point. Expression-type
  problems for linearizations."
---

A small rocket can steer by swiveling its engine. Tilt a $30\,\text{kN}$ engine through an angle $\delta$ and its thrust picks up a sideways component, $F\sin\delta$, and that sideways push is what turns the vehicle. But look at the equations of the control engineer who designs the steering and you won't find a sine anywhere. They'll have written $F\delta$. At $\delta = 5^\circ$ the two differ by 0.13%, and the engineer knows that. Ask the same person how gravity weakens as you climb to an altitude $h$ and you won't get the inverse-square law either. You'll get $g \approx g_\text{surface}\,(1 - 2h/R)$, which is a straight line.

Nobody is being sloppy. Each of these swaps gives up a fraction of a percent of accuracy, and in return a problem you couldn't do with a pencil becomes one you can. A great many of the formulas engineers design with, in control, in structures, in orbits, started out as an awkward curve that somebody replaced by a straight line near the point they cared about. And notice that the engineer could put a number on the price, 0.13%. That number comes out of the same mathematics that justifies the swap, and by the middle of this lesson you'll be able to get it in your head.

## The tangent line at an operating point

Take any smooth curve and zoom in on one point of it. The more you magnify, the straighter the piece in view looks, and if you keep going you reach a stage where you can't tell the curve from its tangent line.

[[linearization]] takes that literally. We pick the value $x = a$ we care about, which engineers call the *operating point* (a cruise speed, say, or the altitude of the launch pad), and we replace the function by its tangent line there. To write a line down we need two facts about it. It goes through the point $(a, f(a))$, because that's where it touches the curve. And its slope is the curve's slope at that point, $f'(a)$. Now walk from $a$ to some nearby $x$. A line with slope $f'(a)$ climbs $f'(a)$ for every unit you move to the right, so over the distance $x - a$ it climbs $f'(a)\,(x-a)$, starting from the height $f(a)$:

$$f(x) \approx f(a) + f'(a)\,(x - a)$$

Start from the value you know at $a$, and add the slope times how far you've moved. At $x = a$ that's exact. Move away and it gets worse, because the curve bends while the line carries straight on. The figure shows the two pieces, the starting height and the rise, and the gap that opens between line and curve.

::figure[The tangent line at an operating point $a$. Its height at $x$ is the known value $f(a)$ plus the rise $f'(a)(x-a)$. The curve bends away from it, and the gap at $x$ is the error of the linearization, which grows as the square of the step.]{src="figures/approximations-tangent.svg" alt="A smooth curve f(x) with its tangent line drawn at an operating point a. A short way from a the line and the curve nearly coincide; at a farther point x the curve has pulled away above the line, and the gap between them is marked as the error, about one half f double-prime of a times (x minus a) squared."}

Let's try it on gravity, since that's where the engineer's straight line came from.

:::think
Gravity at altitude $h$ above a planet of radius $R$ is

$$g(h) = \frac{\mu}{(R+h)^2}$$

where $\mu$ is a constant of the planet, its [[gravitational-parameter|gravitational parameter]], and $g_\text{surface} = \mu/R^2$ is the value at the surface (both from [the gravitation lesson](lesson:gravitation)). Linearize $g(h)$ about the surface, $h = 0$. The tangent-line formula wants two things from you: $g(0)$ and $g'(0)$.

---

The first is just $g_\text{surface}$. For the slope, differentiate, bringing the power of $-2$ down in front: $g'(h) = -2\mu/(R+h)^3$. At the surface that's $g'(0) = -2\mu/R^3$, and since $\mu/R^2$ is $g_\text{surface}$ with one factor of $R$ left over, $g'(0) = -2g_\text{surface}/R$. Put both into the tangent line:

$$g(h) \approx g_\text{surface} - \frac{2g_\text{surface}}{R}\,h = g_\text{surface}\left(1 - \frac{2h}{R}\right)$$

That's the engineer's formula. In words, climb by 1% of the planet's radius and gravity drops by 2%. For the Earth, 1% of the radius is 64 km.
:::

How good is the line? Here it is against the exact inverse-square value for the Earth ($R = 6{,}371\,\text{km}$):

| Altitude $h$ | Exact $g/g_\text{surface}$ | Linear $1 - 2h/R$ | Error |
|---|:--:|:--:|:--:|
| 10 km (airliner) | 0.996868 | 0.996861 | −0.0007% |
| 100 km (edge of space) | 0.9693 | 0.9686 | −0.07% |
| 400 km (space station) | 0.8853 | 0.8744 | −1.2% |
| 2,000 km | 0.579 | 0.372 | −36% |

At airliner height you can't tell them apart: the line is off in the sixth digit. At the edge of space it's off by less than a tenth of a percent. At the space station it's 1.2% low, which is good enough for plenty of purposes and not for others. And by 2,000 km it's useless, more than a third too small. While you're looking at the table, notice that gravity at the station is still 89% of its value on the ground. The astronauts float because they and the station are falling together, not because gravity has gone away.

The slope has a second job, and engineers lean on it all the time. $f'(a)$ is how much the output changes for each unit of change in the input, which is to say it's a **sensitivity**. Most of the laws of physics are power laws, $y = kx^n$, and for those the sensitivity takes a very handy form. The slope is $y' = nkx^{n-1}$, and $kx^{n-1}$ is just $y/x$, so $y' = n\,y/x$. A small change $\Delta x$ then moves $y$ by about

$$\Delta y \approx y'\,\Delta x = n\,y\,\frac{\Delta x}{x}$$

Divide both sides by $y$ and everything is in fractions, which gives a rule I'd use more often than any other in this lesson.

:::rule[Percent in, n percent out]
If $y \propto x^n$, then for small changes

$$\frac{\Delta y}{y} \approx n\,\frac{\Delta x}{x}$$

A 1% change in $x$ makes an $n$% change in $y$. Drag goes as $v^2$, so flying 1% faster costs 2% more drag. Gravity goes as $r^{-2}$, so moving 1% farther out weakens it by 2%. Orbital period goes as $r^{3/2}$, so an orbit 1% larger takes 1.5% longer to go around.
:::

```problem
id: percent-sensitivity
level: 1
quick: true
cases:
  - y: drag force
    x: airspeed
    n: 2
  - y: gravitational acceleration
    x: distance from the planet's center
    n: -2
  - y: orbital period
    x: orbit radius
    n: 1.5
  - y: power radiated by a hot nozzle
    x: absolute temperature
    n: 4
  - y: orbital speed
    x: orbit radius
    n: -0.5
params:
  p: {range: [0.5, 2], step: 0.5}
derived:
  ans: n * p
  exact: 100 * ((1 + p / 100) ^ n - 1)
prompt: |
  The {{y}} is proportional to the {{x}} raised to the power ${{n}}$. If the {{x}} goes up by ${{p}}\,\%$, by roughly what percentage does the {{y}} change? Give a negative number for a decrease.
answer: ans
unit: "%"
tolerance: 0.05
hint: For a power law $y \propto x^n$, the fractional change in $y$ is about $n$ times the fractional change in $x$.
solution: |
  For a power law $y \propto x^n$, small changes obey $\Delta y/y \approx n\,\Delta x/x$, so all we do is multiply the percentage by the power:

  $$\frac{\Delta y}{y} \approx {{n}} \times {{p}}\,\% = {{ans}}\,\%$$

  If you work it out exactly, $(1 + p/100)^n - 1$, you get ${{exact:3}}\,\%$, so for a change this small the first-order rule is already close.
```

```problem
id: linearize-drag
type: expression
level: 1
vars: {k: [0.2, 2], v0: [50, 300], v: [40, 320]}
prompt: |
  The drag on a vehicle is $D = k v^2$. The vehicle cruises at speed $v_0$, and we're interested in speeds $v$ close to $v_0$.

  Write the linear approximation of $D$ about the operating point $v_0$, in terms of `k`, `v0` and `v`.
answer: k * v0^2 + 2 * k * v0 * (v - v0)
answerTex: k v_0^2 + 2 k v_0\,(v - v_0)
hints:
  - Use $f(x) \approx f(a) + f'(a)\,(x - a)$ with $a = v_0$.
  - The derivative of $kv^2$ is $2kv$. Evaluate it at the operating point $v_0$, not at $v$.
solution: |
  The tangent-line formula needs two things at the operating point, the value and the slope:

  $$D(v_0) = k v_0^2 \qquad\qquad D'(v_0) = 2 k v_0$$

  Putting them into $f(a) + f'(a)\,(x-a)$,

  $$D \approx k v_0^2 + 2 k v_0\,(v - v_0)$$

  The first term is the drag at cruise, $D_0$. The second says that each extra meter per second costs another $2kv_0$ newtons. Divide through by $D_0 = kv_0^2$ and you get $\Delta D/D_0 \approx 2\,(v - v_0)/v_0$, which is "percent in, $n$ percent out" with $n = 2$.
```

## Taylor series

The tangent line copies two things about the function at $a$: its value and its slope. Why stop there? We could add a term that copies the curvature as well, and another that copies the third derivative, and keep going. Let's find out what the coefficients would have to be. Write a polynomial in powers of the step $x - a$,

$$p(x) = c_0 + c_1\,(x-a) + c_2\,(x-a)^2 + c_3\,(x-a)^3 + \dots$$

and ask it to agree with $f$ at $a$: the same value, the same slope, the same curvature, and so on up.

The thing that makes this easy is that setting $x = a$ wipes out every term with a factor of $(x-a)$ in it. Do that to $p$ itself and only $c_0$ survives, so matching the value means $c_0 = f(a)$. Differentiate once and the polynomial becomes $c_1 + 2c_2\,(x-a) + 3c_3\,(x-a)^2 + \dots$. Set $x = a$ and only $c_1$ is left, so $c_1 = f'(a)$, which is the tangent line again, as it should be. Differentiate a second time. The constant $c_1$ is gone, $c_2\,(x-a)^2$ has turned into $2c_2$, and everything after it still carries a factor of $(x-a)$ and vanishes at $a$. So $2c_2 = f''(a)$, or $c_2 = f''(a)/2$.

You can see the pattern now. Differentiating $(x-a)^n$ exactly $n$ times brings down $n$, then $n-1$, and so on down to 1, which leaves the constant $n!$. The terms before it have been differentiated away, and the terms after it still vanish at $a$. So $c_n = f^{(n)}(a)/n!$, and the polynomial built this way is the [[taylor-series]] of $f$ about $a$:

$$f(x) = f(a) + f'(a)\,(x-a) + \frac{f''(a)}{2!}\,(x-a)^2 + \frac{f'''(a)}{3!}\,(x-a)^3 + \dots$$

Each term is there to get one more derivative right at $a$, and the $n!$ underneath it undoes the $n!$ that $n$ differentiations produce. For the functions in this course (powers, exponentials, sines, logarithms) the series really does converge to $f$ near $a$, so the equals sign is earned. In practice, though, we almost always stop after a few terms.

Stop after the slope term and you're back at the linearization, which in this setting is called a [[first-order-approximation]], first order because the highest power of the step is the first. Stop after the curvature term and you have a second-order approximation, a parabola in place of a line.

## The error is the first term left out

What I find most useful about the series isn't the series itself. It's what it tells you about the error when you cut it short. If we stop after some term, the error is exactly the sum of all the terms we dropped. That sounds like infinitely much work, but close to $a$ it isn't, because each term carries one more factor of the small step $(x-a)$ than the one before. If the step is a tenth of the distance over which $f$ changes appreciably, each term is roughly a tenth of the one before it, and the sum of everything dropped is dominated by the first of them.

For the linearization there's an exact version of this, Taylor's theorem with the remainder in the form Lagrange gave it: the error is exactly $\tfrac12 f''(\xi)\,(x-a)^2$ for some $\xi$ between $a$ and $x$. We don't know where $\xi$ is, but for a small step it hardly matters, because $f''(\xi)$ is then almost the same as $f''(a)$.

:::key[The error is about the first term left out]
For small steps, the error of a truncated Taylor series is approximately the first term it omits. For a linearization that term is

$$\text{error} \approx \tfrac12 f''(a)\,(x-a)^2$$

The error grows with the **square** of the distance from the operating point, so halving the distance divides the error by four. It's also proportional to the curvature $f''(a)$: a nearly straight function is well approximated over a wide range, a sharply curved one only over a narrow range.
:::

We can test this on the gravity line, because we've already compared that against the truth. The line was $g \approx g_\text{surface}\,(1 - 2h/R)$, which came from the slope $g'(h) = -2\mu/(R+h)^3$. Differentiate once more, bringing the $-3$ down:

$$g''(h) = \frac{6\mu}{(R+h)^4} \qquad\Longrightarrow\qquad g''(0) = \frac{6\mu}{R^4} = \frac{6g_\text{surface}}{R^2}$$

So the predicted error of the straight line is

$$\tfrac12 \cdot \frac{6g_\text{surface}}{R^2} \cdot h^2 = 3g_\text{surface}\left(\frac{h}{R}\right)^2$$

At 400 km, $h/R = 0.063$, and $3 \times 0.063^2$ is about $0.012$, so the line should be low by about $0.012\,g_\text{surface}$. In the table the exact value was 0.8853 and the line gave 0.8744, a gap of $0.011\,g_\text{surface}$. We predicted that from one extra derivative, without ever working out the exact value. The small bit left over is the next term of the series, smaller again by a factor of about $h/R$.

Even the sign comes out right. $g''$ is positive, so the inverse-square curve bends upward and lies above its tangent everywhere, and that's why every error in the table is negative.

## A few series worth knowing

A handful of series about $x = 0$ come up so often that it pays to know them on sight:

| Function | Series about $x = 0$ |
|---|---|
| $e^x$ | $1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + \dots$ |
| $\sin x$ | $x - \dfrac{x^3}{6} + \dfrac{x^5}{120} - \dots$ |
| $\cos x$ | $1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} - \dots$ |
| $\ln(1+x)$ | $x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \dots$ |
| $(1+x)^n$ | $1 + nx + \dfrac{n(n-1)}{2}\,x^2 + \dots$ |

None of these needs to be taken on trust. Each falls out of the general formula in a few lines, and the sine is worth doing yourself, because it's where the control engineer's 0.13% comes from.

:::think
Build the series for $\sin x$ about $x = 0$ from the general formula, up to the $x^3$ term. Which power of $x$ is missing, and what does its absence tell you about how accurate $\sin x \approx x$ is?

---

The derivatives of $\sin x$ go around in a cycle, $\sin x,\ \cos x,\ -\sin x,\ -\cos x$, and then back to $\sin x$. At $x = 0$ they're $0,\ 1,\ 0,\ -1$. The general formula about $a = 0$ is

$$f(x) = f(0) + f'(0)\,x + \frac{f''(0)}{2!}\,x^2 + \frac{f'''(0)}{3!}\,x^3 + \dots$$

and putting those four numbers into it,

$$\sin x \approx 0 + 1\cdot x + \frac{0}{2!}\,x^2 + \frac{-1}{3!}\,x^3 = x - \frac{x^3}{6}$$

There's no $x^2$ term, because its coefficient is $-\sin 0$, which is zero. So the first thing $\sin x \approx x$ leaves out isn't a square at all but $x^3/6$, and as a fraction of the $x$ we kept, that's a *relative* error of only $x^2/6$. At $5^\circ = 0.0873\,\text{rad}$ it's $0.0873^2/6 = 0.0013$, the 0.13% from the start of the lesson. The small-angle approximation is better than a first-order approximation usually has any right to be, because the second-order term happens to vanish.
:::

In the figure below you can pick a function and an operating point, then step away from it and watch the tangent line and the parabola peel off the curve, with the error read out as you go.

::widget{name="taylor-approximation"}

```problem
id: taylor-small-burn
type: expression
level: 2
vars: {ve: [2000, 4500], x: [0.01, 0.3]}
prompt: |
  A rocket burn that uses up a fraction $x$ of the vehicle's mass changes its velocity by $-v_e \ln(1 - x)$, where $v_e$ is the exhaust velocity. (This comes from [the rocket equation lesson](lesson:rocket-equation).)

  Write the Taylor approximation of this expression to **second order** in $x$, in terms of `ve` and `x`.
answer: ve * (x + x^2 / 2)
answerTex: v_e\left(x + \frac{x^2}{2}\right)
hints:
  - Start from the table, $\ln(1+u) \approx u - u^2/2$.
  - Substitute $u = -x$, keeping track of the signs, then multiply by $-v_e$.
solution: |
  Start from the table, $\ln(1+u) \approx u - \tfrac12 u^2$, and put $u = -x$. The square doesn't care about the sign, so

  $$\ln(1-x) \approx -x - \frac{x^2}{2}$$

  Now multiply by $-v_e$, which flips both signs:

  $$-v_e\ln(1-x) \approx v_e\left(x + \frac{x^2}{2}\right)$$

  To first order the velocity change is $v_e x$, the exhaust velocity times the fraction of the mass thrown away. The second-order term says the true value is a little bigger than that, by a relative amount $x/2$.
```

```problem
id: small-angle-limit
level: 2
params:
  p: {choice: [0.1, 0.2, 0.5, 1, 2]}
derived:
  trad: sqrt(6 * p / 100)
  ang: deg(trad)
prompt: |
  We're willing to accept an error of ${{p}}\,\%$ in $\sin\theta \approx \theta$. Using the first neglected term of the series, up to what angle (in degrees) can the approximation be used?
answer: ang
unit: "°"
hints:
  - The series is $\sin\theta = \theta - \theta^3/6 + \dots$, so keeping only $\theta$ makes a relative error of about $\theta^2/6$.
  - Solve $\theta^2/6 = {{p}}/100$ for $\theta$ in radians, then convert to degrees.
solution: |
  Keeping only the first term of $\sin\theta = \theta - \theta^3/6 + \dots$ leaves out $\theta^3/6$, which is a fraction $\theta^2/6$ of the $\theta$ we kept. Set that fraction equal to the error we're willing to accept and solve for $\theta$:

  $$\frac{\theta^2}{6} = \frac{ {{p}} }{100} \qquad\Longrightarrow\qquad \theta = \sqrt{\frac{6 \times {{p}} }{100}} = {{trad:4}}\,\text{rad}$$

  In degrees, $\theta = {{trad:4}} \times 180^\circ/\pi \approx {{ang:3}}^\circ$.

  Because of the square root, tightening the tolerance tenfold shrinks the usable angle only by a factor of about three.
```

## Standard small-quantity approximations

Most of the time we don't build a series from scratch. We reach for one of a few standard results, each good when its small quantity, $\theta$ or $x$, is much less than 1. The last column is what each one throws away, and since the error is about the first term left out, that's also roughly its error.

| Exact | Approximation | First neglected term |
|---|:--:|:--:|
| $\sin\theta$ | $\theta$ | $-\theta^3/6$ |
| $\tan\theta$ | $\theta$ | $+\theta^3/3$ |
| $\cos\theta$ | $1 - \theta^2/2$ | $+\theta^4/24$ |
| $(1+x)^n$ | $1 + nx$ | $\tfrac12 n(n-1)\,x^2$ |
| $e^x$ | $1 + x$ | $+x^2/2$ |
| $\ln(1+x)$ | $x$ | $-x^2/2$ |

The first three rows are the [[small-angle-approximation]], and you can see why they work on a circle of radius 1. An angle $\theta$ in radians is, by definition, the length of the arc it cuts from that circle. $\sin\theta$ is how high the end of the arc sits above the horizontal radius, and $\cos\theta$ is how far the foot of that height is from the center. The arc leaves the horizontal radius at a right angle, heading straight up. So when the angle is small, the arc is short, nearly straight and nearly vertical, and its height is almost its length: $\sin\theta \approx \theta$. Its foot is almost at the end of the radius, so $\cos\theta \approx 1$. What's left over, $1 - \cos\theta$, is the thin sliver at the bottom of the figure. It's second order, $\theta^2/2$, for the same reason: an arc that starts out going straight up hardly moves sideways at first.

::figure[A small angle on a circle of radius 1. The arc has length $\theta$ and the vertical drop $\sin\theta$ is barely shorter. The sliver $1-\cos\theta$ at the bottom is of second order and shrinks much faster than the other two as the angle closes.]{src="figures/approximations-small-angle.svg" alt="A sector of a circle of radius 1 with a small angle theta at its center. The arc subtended by the angle has length theta; the vertical drop from the arc's end to the horizontal radius is sine theta and is only slightly shorter than the arc; the small gap between the foot of that drop and the end of the radius is one minus cosine theta, about theta squared over two."}

The fourth row is the [[binomial-approximation]], and it holds for any exponent $n$, negative and fractional ones included. That makes it the tool for roots and reciprocals:

$$\frac{1}{1+x} \approx 1 - x \qquad\quad \sqrt{1+x} \approx 1 + \frac{x}{2} \qquad\quad \frac{1}{(1+x)^2} \approx 1 - 2x$$

To use it you first **factor out the big part**, so that what's left is 1 plus something small. Take gravity once more. In $(R+h)^{-2}$ the big part is $R$, so pull it out of the bracket, $(R+h)^{-2} = R^{-2}\,(1 + h/R)^{-2}$, and now the binomial with $n = -2$ and $x = h/R$ gives $(R+h)^{-2} \approx R^{-2}\,(1 - 2h/R)$. That's the same straight line we got from the tangent, and this time we didn't differentiate anything.

:::warning[Radians only]
$\sin\theta \approx \theta$ holds only when $\theta$ is in radians. Five degrees is $5 \times \pi/180 = 0.0873$, not 5. Forgetting to convert is the commonest way to misuse the approximation, and it puts the answer out by a factor of 57.
:::

Now back to the gimbal. Tilt the engine by $\delta$ and its thrust splits in two. The sideways part, $F\sin\delta \approx F\delta$, steers the vehicle. The axial part, $F\cos\delta \approx F\,(1 - \delta^2/2)$, keeps pushing it along. At $5^\circ$, which is $0.0873\,\text{rad}$, the steering force is 8.7% of the thrust, and the axial part has lost only $\delta^2/2$, or 0.4%.

:::intuition[Cosine losses are second order]
Sine leaves zero with a slope of 1, and cosine leaves it with a slope of zero. So a small angle buys a sideways force of first order at the price of a loss of forward thrust of second order. That's why steering with small gimbal angles costs very little, and why the penalties for pointing errors that turn up later in the course all carry a factor $\theta^2$.
:::

:::example[One kilometer higher]
A satellite is in a circular orbit 400 km up. The orbit's radius is $a = 6{,}371 + 400 = 6{,}771\,\text{km}$ and its period about $T = 5{,}545\,\text{s}$ (92.4 minutes). The period depends on the radius as $T = 2\pi\sqrt{a^3/\mu}$.

By how much does the period change if the orbit is raised by 1 km? Find it without evaluating the square root a second time.

---

You could work out $T$ again for 6,772 km and subtract. But the change is going to be tiny next to $T$ itself, and subtracting two nearly equal numbers is the quickest way to lose all your digits. This is just what the percentage rule is for.

Everything in the formula except $a$ is a constant, so $T \propto a^{3/2}$, a power law with $n = 3/2$. The rule says the fractional change in $T$ is $3/2$ times the fractional change in $a$:

$$\frac{\Delta T}{T} \approx \frac32\,\frac{\Delta a}{a} = \frac32 \times \frac{1}{6{,}771} = 2.22\times10^{-4}$$

To turn that fraction into seconds, multiply by the period:

$$\Delta T \approx 2.22\times10^{-4} \times 5{,}545\,\text{s} = 1.23\,\text{s}$$

How much did the approximation cost us? The small quantity is $\Delta a/a = 1.5\times10^{-4}$, and the neglected term is of the order of its square, about $10^{-8}$, far below anything that matters. Had we computed $T$ twice and subtracted, we'd have needed seven-digit arithmetic to find the same 1.23 s.

That second and a quarter has a use. A spacecraft 1 km below another finishes each orbit 1.2 s sooner, and so it gains about 9 km on the other one every lap. [Rendezvous](lesson:rendezvous) is built on this.
:::

```problem
id: gimbal-side-force
level: 1
quick: true
params:
  F: {range: [14, 30], step: 2}
  d: {range: [1, 8], step: 0.5}
derived:
  drad: d * pi / 180
  side: F * drad
  exact: F * sind(d)
  err: 100 * (side - exact) / exact
prompts:
  - |
    A small rocket's engine produces ${{F}}\,\text{kN}$ of thrust and is gimbaled ${{d}}^\circ$ away from the vehicle's axis. Using the small-angle approximation, find the sideways component of the thrust.
  - |
    An engine with ${{F}}\,\text{kN}$ of thrust is swiveled by ${{d}}^\circ$. Estimate the steering (sideways) force with the small-angle approximation.
answer: side
unit: kN
hint: The approximation $\sin\delta \approx \delta$ needs $\delta$ in radians.
solution: |
  The approximation only works in radians, so convert the angle first:

  $$\delta = {{d}}^\circ \times \frac{\pi}{180^\circ} = {{drad:4}}\,\text{rad}$$

  Now the sideways force is $F\sin\delta \approx F\delta$:

  $$F_\text{side} \approx {{F}} \times \frac{ {{d}} \times \pi}{180} = {{side:4}}\,\text{kN}$$

  The exact value, $F\sin\delta$, is ${{exact:4}}\,\text{kN}$, so the approximation is high by only ${{err:2}}\,\%$.
```

```problem
id: period-change
level: 2
params:
  a: {range: [6700, 7400], step: 50}
  da: {range: [2, 20], step: 1}
derived:
  T: 2 * pi * sqrt((a * 1000)^3 / mu_earth)
  frac: 1.5 * da / a
  dT: frac * T
prompt: |
  A satellite's circular orbit has radius ${{a}}\,\text{km}$ and period ${{T:4}}\,\text{s}$. Orbital period scales as $T \propto a^{3/2}$. If the orbit is raised by ${{da}}\,\text{km}$, by roughly how many seconds does the period increase?
answer: dT
unit: s
hints:
  - For a power law, $\Delta T/T \approx n\,\Delta a/a$, here with $n = 3/2$.
solution: |
  The period goes as $a^{3/2}$, so a small fractional change in the radius makes $1.5$ times that fractional change in the period:

  $$\frac{\Delta T}{T} \approx \frac32 \times \frac{ {{da}} }{ {{a}} } = {{frac}}$$

  Multiply that fraction by the period to get seconds:

  $$\Delta T \approx {{frac}} \times {{T:4}}\,\text{s} \approx {{dT:3}}\,\text{s}$$

  That's between 1.2 and 1.4 s for every kilometer, anywhere in low Earth orbit.
```

```problem
id: steering-is-cheap
type: self
level: 2
prompts:
  - |
    A colleague is worried that gimbaling the engine by $6^\circ$ to steer "throws away thrust". Using the first terms of the series for $\sin\delta$ and $\cos\delta$, explain in a few sentences, with rough numbers, why steering at small angles costs almost nothing.
  - |
    At a gimbal angle of $6^\circ$, roughly what fraction of the thrust acts sideways, and roughly what fraction of the axial thrust is lost? Explain, using the series for sine and cosine, why the two numbers are so different.
rubric:
  - The sideways force is first order in the angle, $F\sin\delta \approx F\delta$, about 10% of $F$ at $6^\circ \approx 0.105\,\text{rad}$
  - The axial loss is second order, $F(1-\cos\delta) \approx F\delta^2/2$, about 0.5% of $F$
  - The reason is that cosine has zero slope at $\delta = 0$ while sine has slope 1
solution: |
  First the angle in radians: $6^\circ = 0.105$. The steering force is $F\sin\delta \approx F\delta = 0.105\,F$, about 10% of the thrust. The axial thrust is $F\cos\delta \approx F\,(1 - \delta^2/2)$, so what's lost is $\delta^2/2 = 0.0055$, about half a percent.

  The two numbers are of different orders. Sine leaves zero with slope 1, so the side force grows in proportion to the angle. Cosine has zero slope at zero, so its first-order term vanishes and the loss only shows up at second order, as the square of a number that was already small. So a small gimbal angle gives a useful steering force for a negligible loss of forward thrust.
```

## When an approximation can be trusted

An approximation is a tool with a tolerance, and before you lean on one there are three things to ask of it.

The first is how big the first neglected term is, compared with what you kept. A first-order approximation in a small quantity $\varepsilon$ is typically off by something of the order of $\varepsilon^2$. That's about 1% when $\varepsilon = 0.1$, and about 10% when $\varepsilon = 0.3$.

The second is how well you know everything else. If the thrust is known to ±1% and the mass to ±2%, an approximation that costs 0.1% makes no visible difference to the answer. Insisting on removing it would be like quoting eight [[significant-figures|significant figures]] in a Fermi estimate.

The third is whether the system will stay near the operating point. A linear model of a rocket's attitude is excellent for tilts within ±5°. Apply the same model at 60° and it no longer describes the rocket.

When a first-order approximation does fail, it's nearly always in one of three ways. The commonest is going too far from the operating point, as in the 2,000 km row of the gravity table. The fix is a new operating point closer to where you're working, or more terms of the series.

The second is a slope of zero. Linearize $\cos\theta$ about $\theta = 0$ and you get the constant 1, and the approximation tells you nothing changes at all. When the first-order term vanishes like that, the second-order term carries the whole answer, and you have to keep it.

The third is a kink or a limit in the function: a gimbal that hits its stop at ±8°, a valve that's already fully open, a landing leg that lifts off the ground. A corner has no tangent line, and no series can represent it.

:::think
We linearized $g(h)$ about the surface, and the table showed an error of 1.2% at 400 km. The error of a linearization is about the first term left out, $\tfrac12 f''(a)\,(x-a)^2$. Use that to predict the error at 200 km before computing it.

---

The error grows as the square of the distance from the operating point, and nothing else in that term changes. Half the distance should give a quarter of the error, about 0.3%.

Now check it directly. At 200 km the exact ratio $g/g_\text{surface}$ is 0.9401 and the straight line gives 0.9372, which is low by 0.3%.
:::

Engineers put up with these errors because linear problems can be solved. Solutions of linear equations can be added together, scaled, and taken apart into simple pieces, and the lessons that follow, on [differential equations](lesson:first-order-odes), [eigenvalues](lesson:eigenvalues) and later transfer functions, are the methods for doing that. So the usual routine runs like this: linearize about an operating point, design with the linear tools, and then test the design against the full nonlinear model in a [simulation](lesson:numerical-integration), to make sure nothing was lost in the swap. We'll do exactly that to a whole rocket in [Linearizing Nonlinear Systems](lesson:nonlinear-linearization).

:::recap
- Linearization replaces a function by its tangent at an operating point: $f(x) \approx f(a) + f'(a)\,(x-a)$.
- The slope is a sensitivity. For $y \propto x^n$, a 1% change in $x$ gives an $n$% change in $y$.
- A Taylor series adds higher-order terms. The error of a truncated series is roughly the first term left out, so the error of a linearization grows as the square of the distance from the operating point.
- The standard approximations, with angles in radians: $\sin\theta \approx \theta$, $\cos\theta \approx 1 - \theta^2/2$, $(1+x)^n \approx 1 + nx$, $e^x \approx 1 + x$, $\ln(1+x) \approx x$.
- A first-order approximation can be trusted when its neglected term is small compared with the other uncertainties. It fails far from the operating point, where the slope is zero, and at kinks and limits.
:::

```problem
id: small-burn-error
level: 3
params:
  dv: {range: [50, 400], step: 25}
  ve: {range: [2200, 3400], step: 100}
derived:
  x: dv / ve
  half: x / 2
  pct: 50 * x
  exact: 100 * (x / (1 - exp(-x)) - 1)
prompt: |
  A burn of $\Delta v = {{dv}}\,\text{m/s}$ with exhaust velocity $v_e = {{ve}}\,\text{m/s}$ uses a fraction $1 - e^{-x}$ of the vehicle's mass as propellant, where $x = \Delta v/v_e$. Mission planners often use the first-order estimate instead, a fraction $x$.

  By what percentage does the first-order estimate overstate the propellant needed? Work it out from the first neglected term of the series for $e^{-x}$, not by evaluating the exponential.
answer: pct
unit: "%"
tolerance: 0.05
hints:
  - |
    Expand $e^{-x} \approx 1 - x + x^2/2$. The exact fraction is then about $x - x^2/2$.
  - |
    The ratio of the estimate to the exact value is $x/(x - x^2/2) = 1/(1 - x/2)$. Apply the binomial approximation to that.
solution: |
  Here $x = {{dv}}/{{ve}} = {{x:3}}$. Expand the exponential to second order, $e^{-x} \approx 1 - x + \tfrac12 x^2$, and the exact propellant fraction becomes

  $$1 - e^{-x} \approx x - \frac{x^2}{2} = x\left(1 - \frac{x}{2}\right)$$

  So the first-order estimate $x$ is too big by the factor $1/(1 - x/2)$. That's $(1 - x/2)^{-1}$, and the binomial approximation with $n = -1$ turns it into $1 + x/2$. The estimate therefore overstates the propellant by a fraction

  $$\frac{x}{2} = \frac{ {{dv}} }{2 \times {{ve}} } = {{half:3}} = {{pct:3}}\,\%$$

  Evaluating the exponential directly gives ${{exact:3}}\,\%$. For small burns the first-order estimate is safe to use, and when it's wrong it errs on the side of loading a little too much propellant.
```
