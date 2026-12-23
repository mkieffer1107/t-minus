---
id: first-order-odes
title: First-Order Differential Equations
summary: The exponential approach to equilibrium, the solution engineers reuse more than any other, worked out step by step from a part cooling in air.
minutes: 100
prereqs:
  - approximations
  - momentum-impulse
exercises:
  - momentum-impulse
objectives:
  - Solve separable and linear first-order ODEs by hand, and use the solution to size something
  - Read the time constant and the steady state straight off the equation
  - Sketch the response, with numbers on it, without solving the equation in full
  - Model a physical system as a first-order ODE, by finding its store and its leak
  - Work out how far a lagging sensor trails a changing input, and allow for it
practice:
  - finish-the-rise-time
  - read-from-ode
  - battery-warm-up
  - when-is-it-empty
  - early-shutdown
  - room-for-a-trip
  - predict-the-thrust-trace
terms:
  - differential-equation
  - time-constant
  - steady-state
  - separable-equation
  - integrating-factor
  - initial-condition
  - exponential-decay
notes: "One equation in many physical systems: RC charging, terminal velocity, a cooling engine part, tank blowdown,
  first-order actuator lag. The \"63% after one tau, ~5 tau to settle\" rule. Widget: first-order response
  with tau and forcing sliders. Every step of the solution is written out, for readers whose ODEs are rusty."
---

Say the nozzle of a small rocket engine is commanded to tilt by $4^\circ$. The actuator that swings it can't get it there instantly. The nozzle sets off briskly, then slows down as it gets close, so it covers most of the distance quickly and the last bit slowly, and if you take the mathematics literally it never quite arrives.

Plot its angle against time and you get a curve you've seen before. It's the voltage on a capacitor charging through a resistor, and the temperature of a cup of coffee cooling on the desk. It's very nearly the speed of a parachutist settling toward terminal velocity, and the reading of a thermometer catching up with a temperature that just changed.

All of them obey one equation, so solving it once solves every one of them. I think it's the most useful thing to take away from a course on differential equations. It comes back in [thermal circuits](lesson:thermal-circuits), in the [atmosphere](lesson:atmosphere), and in every control loop in the book. Differential equations fade quickly when you don't use them, so we'll do every step.

## Rate proportional to the gap

Take a hot engine part and set it down in cool air. We'd like to know its temperature an hour from now.

We don't have a law that gives us the temperature directly. What we do have is a law about how fast heat leaks out, and it's a simple one: the leak is proportional to how much hotter the part is than the air. Twice the temperature difference, twice the leak. That's Newton's law of cooling, and I should say right away that it's only approximately true, but it's true enough for us.

Notice what kind of statement that is. It doesn't say what the temperature is. It says how quickly the temperature is changing, given what it is now. An equation like that is called a [[differential-equation|differential equation]], and you can already tell how its solution has to behave without solving anything. When the part is very hot it loses heat quickly, so it cools quickly. But then it's less hot, so it cools less quickly, and a little later less quickly still. The closer it gets to the air temperature the more it dawdles, and strictly speaking it never arrives.

Now let's put symbols on it. Call the part's temperature $T$ and the air's $T_a$. The heat leaving each second is $hA\,(T - T_a)$, where $A$ is the part's surface area and $h$ is a number that says how good the air is at carrying heat away ([finding $h$ is a subject of its own](lesson:heat-transfer-modes), and we'll take it as given). Losing heat lowers the temperature, and by how much depends on the part: one of mass $m$ and specific heat $c$ has to lose $mc$ joules to drop one degree. So

$$mc\,\frac{dT}{dt} = -hA\,(T - T_a)$$

The minus sign is there because a part hotter than the air is cooling down. Divide both sides by $mc$ and all the constants collect into one number with the units of time,

$$\frac{dT}{dt} = -\frac{T - T_a}{\tau}, \qquad \tau = \frac{mc}{hA}$$

and that number, $\tau$, is the only thing about the part that the equation still knows. A heavy part has a large $\tau$ and a part with a lot of surface has a small one, which is as it should be: big things cool slowly and thin things cool fast.

Look at what the equation says once the heat is taken out of it. The temperature changes at a rate proportional to the gap between where it is and where it's going to end up, which for the part is the air temperature. Nothing in that sentence is special to heat, so let's write it for any quantity $x$ that is heading for a final value $x_{ss}$. Flip the sign inside the bracket, $-(T - T_a) = T_a - T$, and rename $T$ as $x$ and $T_a$ as $x_{ss}$:

$$\frac{dx}{dt} = \frac{x_{ss} - x}{\tau}$$

This is called a *first-order* equation, because the highest derivative in it is the first. The [next lesson](lesson:second-order-odes) brings in the second derivative, and that's where oscillations come from.

:::think
The cooling part always started above the air. What does the general equation do if $x$ starts *below* $x_{ss}$, and what if it starts exactly *at* $x_{ss}$? Could $x$ ever overshoot and come back?

---

Look at the sign of the right-hand side. If $x < x_{ss}$ it's positive, so $x$ rises, toward $x_{ss}$ again, just as the hot part fell toward the air. If $x = x_{ss}$ the derivative is zero and nothing changes at all, so that value is an equilibrium, the [[steady-state|steady state]]. Either way $x$ moves toward $x_{ss}$, and the closer it gets the slower it goes.

It can't overshoot. To get past $x_{ss}$ it would first have to reach it, and at $x_{ss}$ the rate is exactly zero, so there's nothing to carry it through. The curve rises or falls smoothly and levels off.
:::

## Solving for the gap

We want the function $T(t)$, and what we have is its slope. The trouble is that the slope depends on $T$ itself, the very thing we're looking for, so we can't just integrate the right-hand side. Two small moves get us out of this.

First, the air temperature is only an offset, so let's measure from it. Write $y = T - T_a$ for how much hotter the part is than the air. $T_a$ doesn't change, so $y$ and $T$ change at the same rate, and the equation becomes

$$\frac{dy}{dt} = -\frac{y}{\tau}$$

which is something we could have said in words at the start: the excess temperature dies away at a rate proportional to itself.

Second, get everything about $y$ on one side and everything about $t$ on the other (an equation that lets you do this is called [[separable-equation|separable]]). Divide both sides by $y$ and multiply by $dt$:

$$\frac{dy}{y} = -\frac{dt}{\tau}$$

If moving $dy$ and $dt$ around like ordinary numbers bothers you, it should, a little. It's shorthand for the chain rule, and at the end we'll check that the answer really does satisfy the equation, which is all that matters. Now each side can be integrated on its own. The left is the integral of $1/y$, which is $\ln y$ (the part is hotter than the air, so $y$ is positive and the logarithm is safe). The right is $-t/\tau$. And there's a constant of integration, which I'll call $C$:

$$\ln y = -\frac{t}{\tau} + C$$

The calculus is over. What's left is to get $T$ out of there and to find out what $C$ is, and for that we need one more fact, which is that the part was at $T_0$ when we set it down at $t = 0$.

:::think
Finish it. Undo the logarithm, use the starting temperature to settle the constant, and go back from $y$ to the temperature of the part.

```formula
lhs: T(t)
answer: Ta + (T0 - Ta) * exp(-t / tau)
vars: [Ta, T0, t, tau]
symbols: {Ta: T_a, T0: T_0}
catch:
  - answer: (T0 - Ta) * exp(-t / tau)
    say: That's y, how much hotter the part is than the air. The question is the temperature of the part itself.
  - answer: T0 * exp(-t / tau)
    say: Wait a long time and this part cools to zero degrees. Where should it end up? Look again at what y stands for.
  - answer: Ta + T0 * exp(-t / tau)
    say: Put t = 0 into this. It has to give the starting temperature.
```

---

Take the exponential of both sides to undo the logarithm: $y = e^{C}\,e^{-t/\tau}$. What is $e^C$? Set $t = 0$. The exponential is 1, so $e^C$ is just the value of $y$ at the start, $y_0$. That is the [[initial-condition|initial condition]] doing its job. So

$$y = y_0\,e^{-t/\tau}, \qquad\text{and in temperatures,}\qquad T(t) = T_a + (T_0 - T_a)\,e^{-t/\tau}$$
:::

Is this the curve we expected before we started? At $t = 0$ the exponential is 1 and $T = T_0$. Good. As $t$ gets large the exponential goes to zero and $T$ settles toward $T_a$ without ever quite reaching it. And in between, put $t = \tau$: the gap has shrunk to $e^{-1}$, about 37 percent of what it was. After another $\tau$ it's 37 percent of that. So $\tau$ is the time it takes to close about two thirds of whatever gap is left, and I'd remember that rather than the formula.

The equation on its own knows nothing about where we started. Every starting temperature gives a different curve, all of them obeying it, and the value at $t = 0$ is the one extra fact that picks out ours.

Nothing in the derivation used anything about heat, so it carries straight over to the general equation. The gap is now $y = x - x_{ss}$, and one thing needs a little care: if $x$ starts below $x_{ss}$, then $y$ is negative and we should have written $\ln|y|$. Follow that through and the sign simply rides along inside $y_0$, which is negative too, so the answer comes out the same:

:::key[First-order response]
$$x(t) = x_{ss} + (x_0 - x_{ss})\,e^{-t/\tau}$$

The response starts at $x_0$, ends at $x_{ss}$, and closes the gap between them by [[exponential-decay]]. The [[time-constant]] $\tau$, which has units of time, sets the pace.
:::

I promised we'd check that this really satisfies the equation, since we got it by shuffling $dy$ and $dt$ about. Differentiate it. The $x_{ss}$ is a constant and drops out, and the derivative of $e^{-t/\tau}$ is $-\tfrac1\tau e^{-t/\tau}$, so

$$\frac{dx}{dt} = -\frac{x_0 - x_{ss}}{\tau}\,e^{-t/\tau}$$

Now work out the right-hand side of the equation from the same solution. Subtracting $x$ from $x_{ss}$ leaves only the exponential term, with its sign flipped:

$$x_{ss} - x = -(x_0 - x_{ss})\,e^{-t/\tau}$$

Divide that by $\tau$ and you have exactly the derivative above, so the shorthand didn't mislead us.

In the figure below you can set the start, the steady state and $\tau$ yourself. Change $\tau$ and the same curve stretches or squeezes in time. Move the start or the steady state and it only slides and rescales.

::widget{name="ode-first-order-response"}

```problem
id: actuator-step
level: 1
quick: true
params:
  cmd: {range: [2, 8], step: 0.5}
  tau: {range: [0.05, 0.3], step: 0.05}
  k: {range: [0.5, 3], step: 0.5}
derived:
  t: k * tau
  ang: cmd * (1 - exp(-k))
prompts:
  - |
    A gimbal actuator behaves as $\tau\dot\theta = \theta_c - \theta$ with $\tau = {{tau}}\,\text{s}$. At $t = 0$ the nozzle is at $0^\circ$ and a step command of ${{cmd}}^\circ$ arrives. What is the nozzle angle at $t = {{t}}\,\text{s}$?
  - |
    A nozzle sits at $0^\circ$ and is commanded to ${{cmd}}^\circ$. Its actuator lags behind the command with a time constant of ${{tau}}\,\text{s}$. What is the angle ${{t}}\,\text{s}$ later?
answer: ang
unit: °
hints:
  - Use $x = x_{ss} + (x_0 - x_{ss})e^{-t/\tau}$. The nozzle is heading for the commanded angle, so that's $x_{ss}$.
solution: |
  The nozzle is heading for the commanded angle, so the steady state is ${{cmd}}^\circ$, and it starts from $0$. With $x_0 = 0$ the solution becomes $x_{ss}(1 - e^{-t/\tau})$:

  $$\theta = {{cmd}}\left(1 - e^{-t/\tau}\right) = {{cmd}}\left(1 - e^{-{{t}}/{{tau}}}\right) = {{cmd}}\,(1 - e^{-{{k}}}) = {{ang:4}}^\circ$$

  Notice that $t/\tau$ is exactly ${{k}}$, so the nozzle has covered a fraction $1 - e^{-{{k}}}$ of the way.
```

```problem
id: first-order-solution
type: expression
level: 2
vars: {xs: [1, 10], x0: [0, 10], t: [0, 5], tau: [0.5, 3]}
prompt: |
  Write the solution $x(t)$ of $\tau\dot x = x_{ss} - x$ with $x(0) = x_0$.
lhs: x(t)
symbols: {xs: "x_{ss}", x0: x_0}
answer: xs + (x0 - xs) * exp(-t / tau)
catch:
  - {answer: (x0 - xs) * exp(-t / tau), say: "That's the gap that's left. Where is x itself?"}
  - {answer: xs + (xs - x0) * exp(-t / tau), say: "Try t = 0. Does it give x0?"}
answerTex: x_{ss} + (x_0 - x_{ss})e^{-t/\tau}
solution: |
  Measure from the steady state: with $y = x - x_{ss}$, and $x_{ss}$ constant, the equation becomes $\tau\dot y = -y$. Separate and integrate to get $y = y_0e^{-t/\tau}$, with $y_0 = x_0 - x_{ss}$ from the initial condition. Then add $x_{ss}$ back:

  $$x = x_{ss} + (x_0 - x_{ss})e^{-t/\tau}$$

  Check the ends: at $t = 0$ it gives $x_0$, and as $t \to \infty$ it goes to $x_{ss}$.
```

## Reading the response

Everything about that curve comes from three numbers: where it starts, where it ends, and $\tau$. Once you can read those off an equation, you can draw the response without solving anything.

We've seen that one time constant leaves $e^{-1}$, about 37%, of the gap, so 63% of it has been covered. Each further $\tau$ multiplies whatever is left by another 0.368:

| Time | Gap remaining | Gap covered |
|:--:|:--:|:--:|
| $\tau$ | 36.8% | 63.2% |
| $2\tau$ | 13.5% | 86.5% |
| $3\tau$ | 5.0% | 95.0% |
| $4\tau$ | 1.8% | 98.2% |
| $5\tau$ | 0.67% | 99.3% |

The time constant can also be seen on the graph, at the very start. Put $x = x_0$ into the equation $\dot x = (x_{ss} - x)/\tau$ and you get the initial slope, $(x_{ss} - x_0)/\tau$. Suppose the system kept going at that first rate in a straight line. To cross the whole gap $x_{ss} - x_0$ at a rate of $(x_{ss} - x_0)/\tau$ takes exactly one $\tau$. So the tangent at the start points at the steady state and would get there in one time constant. The real curve doesn't keep that pace, because it slows as the gap closes, and that's why it has only covered 63% when the straight line would have arrived. (The line is the dashed one in the interactive figure of the last section.)

Often we want the question the other way around: how long until a fraction $f$ of the gap is covered? You could read a rough answer off the table, but a formula is better, because a test plan will ask for some odd percentage that isn't in it.

:::think
Find the time $t_f$ at which a fraction $f$ of the gap has been covered.

```formula
lhs: t_f
answer: -tau * ln(1 - f)
vars: [tau, f]
catch:
  - answer: -tau * ln(f)
    say: That's the time until a fraction f is left. You want the time until a fraction f is covered.
  - answer: tau * ln(1 - f)
    say: The logarithm of a number below 1 is negative, so this is a negative time.
```

---

The fraction covered is $1 - e^{-t/\tau}$, so we set that equal to $f$ and solve for $t$. Move things around so the exponential is alone, $e^{-t/\tau} = 1 - f$, which says the fraction still remaining is $1 - f$. Take the natural logarithm of both sides, $-t/\tau = \ln(1 - f)$, and multiply by $-\tau$:

$$t_f = -\tau\ln(1 - f)$$

Since $1 - f$ is less than 1, its logarithm is negative and $t_f$ comes out positive, as it should.
:::

A few values:

| Fraction covered, $f$ | Time, $t_f$ | |
|:--:|:--:|---|
| 0.5 | $0.693\tau$ | the half-life |
| 0.95 | $3.0\tau$ | |
| 0.99 | $4.6\tau$ | |

:::rule[Sketching the response without solving]
1. **Steady state.** Set the derivative to zero and solve for $x$. That's where the curve ends.
2. **Time constant.** Rearrange the equation into the form $\tau\dot x + x = x_{ss}$, so that $x$ has a coefficient of 1. Whatever then multiplies $\dot x$ is $\tau$.
3. **The curve.** Draw a smooth curve from $x_0$ toward $x_{ss}$ that is 63% of the way there at $\tau$ and about 95% at $3\tau$, and call it settled after about $4\tau$ to $5\tau$.
:::

:::example[When can a nozzle extension be handled?]
A nozzle extension comes off a test stand at $600\,^\circ\text{C}$ into air at $20\,^\circ\text{C}$. After $120\,\text{s}$ it reads $300\,^\circ\text{C}$. Assuming Newton cooling, when will it reach $60\,^\circ\text{C}$?

---

The question names a cooling law, a start and an end, and that's a gap closing at a rate proportional to itself, so we know the curve before we know any of the constants. We don't know $h$, or the part's mass, or its specific heat, and we don't need them, because they only enter through $\tau$, and the measurement will give us $\tau$. The model is

$$T = T_a + (T_0 - T_a)\,e^{-t/\tau}$$

with $T_a = 20$ and $T_0 = 600$, so the gap to the air starts at $580$ degrees.

Let's guess first. In the first 120 s the gap went from 580 to $300 - 20 = 280$, a bit better than halving. To reach $60\,^\circ\text{C}$ the gap has to come down to $60 - 20 = 40$, and $580 \to 290 \to 145 \to 72 \to 36$ is about four halvings. So something under four times 120 s, maybe 450 s.

Now the time constant, from the measurement. At $t = 120\,\text{s}$ the fraction of the gap remaining is $280/580$, and that has to equal $e^{-120/\tau}$. Take logarithms, $\ln(280/580) = -120/\tau$, and flip the fraction to get rid of the minus sign:

$$\frac{280}{580} = e^{-120/\tau} \quad\Rightarrow\quad \tau = \frac{120}{\ln(580/280)} = \frac{120}{0.728} = 165\,\text{s}$$

Then the time required. We want the gap to fall from $580$ to $40$, so $40/580 = e^{-t/\tau}$, and solving for $t$ the same way,

$$t = \tau\ln\frac{580}{40} = 165\times2.674 = 441\,\text{s} \approx 7.4\,\text{min}$$

That's close to the guess. Besides the two end temperatures, the whole calculation took one measurement, because we knew the *shape* of the curve before we started. That's what recognizing the form of the equation is good for.
:::

```problem
id: read-from-ode
level: 1
params:
  c: {choice: [1, 2, 4, 5, 10]}
  k: {choice: [0.5, 1, 2, 4]}
  F: {int: [4, 20]}
  t: {range: [1, 12], step: 1}
require:
  - t >= 0.3 * c / k
  - t <= 2.5 * c / k
derived:
  tau: c / k
  xss: F / k
  x: xss * (1 - exp(-t / tau))
prompt: |
  A system obeys $c\,\dot x + k\,x = F$ with $c = {{c}}$, $k = {{k}}$ and $F = {{F}}$, time in seconds, and starts from $x(0) = 0$. What is $x$ at $t = {{t}}\,\text{s}$?
answer: x
hints:
  - Divide through by the coefficient of $x$, so the equation reads $\tau\dot x + x = x_{ss}$, and read off $\tau$ and $x_{ss}$.
solution: |
  First get the equation into the standard form, by dividing through by $k$ so that $x$ has a coefficient of 1:

  $$\frac ck\,\dot x + x = \frac Fk$$

  Now $\tau$ is whatever multiplies $\dot x$, ${{c}}/{{k}} = {{tau}}\,\text{s}$, and the steady state is the right-hand side, $x_{ss} = {{F}}/{{k}} = {{xss}}$. Starting from zero,

  $$x(t) = x_{ss}\left(1 - e^{-t/\tau}\right) = {{xss}}\left(1 - e^{-{{t}}/{{tau}}}\right) = {{x:4}}$$
```

```problem
id: settling-time
level: 2
params:
  tau: {range: [0.2, 12], step: 0.2}
  p: {choice: [90, 95, 98, 99]}
derived:
  q: 1 - p / 100
  tt: -tau * ln(q)
  ntau: -ln(q)
prompt: |
  A first-order system with time constant $\tau = {{tau}}\,\text{s}$ responds to a step. How long does it take to cover ${{p}}\%$ of the way to its final value?
answer: tt
unit: s
hints:
  - Solve $1 - e^{-t/\tau} = {{p}}/100$ for $t$.
solution: |
  The fraction covered is $1 - e^{-t/\tau}$, and we want it to be ${{p}}/100$. So the fraction remaining is $e^{-t/\tau} = 1 - {{p}}/100$. Taking logarithms and multiplying by $-\tau$,

  $$t = -\tau\ln\!\left(1 - \frac{ {{p}} }{100}\right) = -{{tau}}\times\ln({{q}}) = {{tt:4}}\,\text{s}$$

  In time constants that's $-\ln({{q}}) = {{ntau:3}}$, which you can compare with the table.
```

```problem
id: finish-the-rise-time
level: 1
params:
  tr: {range: [4, 40], step: 2}
  p: {choice: [0.5, 1, 2]}
derived:
  tau: tr / ln(9)
  n: ln(100 / p)
  t: tau * n
prompt: |
  This one is half done, and you finish it.

  The data sheet of a pressure transducer doesn't give a time constant. It says "rise time, 10% to 90%: ${{tr}}\,\text{ms}$", meaning that after a sudden jump in pressure the output takes that long to go from 10% to 90% of the way. You'd like to know how long after a sudden jump you must wait before the output is within ${{p}}\%$ of the jump. Assume a first-order lag.

  **First,** the output is 10% of the way there when 90% of the gap is left, so $e^{-t_{10}/\tau} = 0.9$, which gives $t_{10} = -\tau\ln 0.9$.

  **Second,** it's 90% of the way there when 10% of the gap is left, so $t_{90} = -\tau\ln 0.1$.

  **Third,** the data sheet gives you the difference between those two times. Get $\tau$ from it, and then answer the question.
answer: t
unit: ms
tolerance: 0.03
hints:
  - Subtract the two times. A difference of logarithms is the logarithm of a ratio, $\ln(0.9/0.1) = \ln 9$.
  - Being within ${{p}}\%$ means that ${{p}}\%$ of the gap is left.
solution: |
  Subtract the two times and the difference of logarithms collapses into one:

  $$t_{90} - t_{10} = \tau\,(\ln 0.9 - \ln 0.1) = \tau\ln 9 \qquad\Longrightarrow\qquad \tau = \frac{ {{tr}} }{\ln 9} \approx {{tau:4}}\,\text{ms}$$

  To be within ${{p}}\%$, the gap has to fall to ${{p}}/100$ of its first size, and that takes

  $$t = \tau\ln\frac{100}{ {{p}} } \approx {{tau:4}} \times {{n:4}} \approx {{t:3}}\,\text{ms}$$

  A rise time sounds like the time the sensor needs, and it isn't. It's $2.2\tau$, and you've waited ${{n:2}}\tau$.
```

```problem
id: early-shutdown
level: 3
params:
  F: {range: [80, 180], step: 10}
  m: {range: [5, 9], step: 0.5}
  td: {range: [60, 160], step: 20}
  th: {range: [60, 160], step: 20}
  v: {range: [7600, 7800], step: 10}
derived:
  tau: th / ln(2)
  a: F / m
  tot: td + tau
  dv: F * tot / m / 1000
prompt: |
  An upper stage is nearly in orbit. Its engine gives ${{F}}\,\text{kN}$, the stage and its payload come to ${{m}}\,\text{t}$ by now, and the target speed is ${{v}}\,\text{m/s}$.

  The thrust doesn't stop when the computer sends the shutdown command. Records from earlier flights show that for ${{td}}\,\text{ms}$ nothing happens at all, because the valves haven't moved yet. After that the thrust dies away smoothly, and every ${{th}}\,\text{ms}$ it's half of what it was.

  How many meters per second short of the target should the computer send the command? The mass hardly changes in that time, and gravity is already accounted for.
answer: dv
unit: m/s
tolerance: 0.03
hints:
  - What the vehicle gains after the command depends on the area under the thrust curve. [Momentum and impulse](lesson:momentum-impulse) has the argument.
  - Losing half in every equal stretch of time is an exponential. What's its time constant?
  - The integral of $e^{-t/\tau}$ from 0 to a very late time is $\tau$.
solution: |
  The vehicle keeps gaining speed after the command, so the command has to go out early by just that much. A gain of speed is an impulse divided by a mass, so what we need is the area under the thrust curve from the command onward, and it comes in two pieces.

  The first is a rectangle, the full thrust for ${{td}}\,\text{ms}$. The second is an exponential tail. It halves every ${{th}}\,\text{ms}$, so $e^{-{{th}}/\tau} = \tfrac12$ and

  $$\tau = \frac{ {{th}} }{\ln 2} = {{tau:4}}\,\text{ms}$$

  The area under $F e^{-t/\tau}$, out to where nothing is left, is $F\tau$. So the tail is worth as much as ${{tau:4}}\,\text{ms}$ more at full thrust, and altogether

  $$\Delta v = \frac{F\,(t_d + \tau)}{m} = \frac{ {{F}} \times ({{td}} + {{tau:4}}) }{ {{m}} } \times 10^{-3} \approx {{dv:3}}\,\text{m/s}$$

  (Kilonewtons over metric tons are meters per second squared, and the $10^{-3}$ is for the milliseconds.) In a low orbit each meter per second too many raises the far side by about 3.5 km, so this correction is made on every flight. What can't be corrected is the scatter in it from one shutdown to the next.
```

```problem
id: predict-the-thrust-trace
type: self
level: 2
prompt: |
  Tomorrow an engine on the test stand will be throttled down in one step, from $400\,\text{kN}$ to $240\,\text{kN}$. Its makers say the thrust follows the command as a first-order lag with $\tau = 0.25\,\text{s}$, and that it's settled when it stays within $5\,\text{kN}$ of the new value.

  Before the test, write down what you expect to see on the thrust trace: the points you'd mark on a sketch, with numbers, including the slope at the start and the moment it counts as settled. Then name two things that, if you saw them in the record, would tell you it isn't a first-order lag.
rubric:
  - Starts at 400 kN and levels off at 240 kN, passing about 299 kN at 0.25 s and about 248 kN at 0.75 s
  - The first slope is about −640 kN/s, a line that would reach 240 kN in 0.25 s
  - Settled after about 0.87 s, because the 160 kN gap has to shrink to 5 kN, which takes 3.5 time constants
  - Two signs of something else, such as a flat start, an undershoot below 240 kN, or a time constant that depends on the size of the step
solution: |
  The gap is $400 - 240 = 160\,\text{kN}$ and it closes from above. The trace starts at $400$ and drops at once, at $160/0.25 = 640\,\text{kN/s}$. If it kept that up it would be at $240$ after $0.25\,\text{s}$, but by then only 63% of the gap is gone, so it passes through $240 + 0.368 \times 160 \approx 299\,\text{kN}$. At three time constants, $0.75\,\text{s}$, it has 5% of the gap left and reads about $248\,\text{kN}$.

  It counts as settled when the gap is down to $5\,\text{kN}$, at

  $$t = \tau\ln\frac{160}{5} = 0.25 \times 3.47 \approx 0.87\,\text{s}$$

  As for what would make me doubt the model: a first-order lag drops fastest at the very first instant, so a trace that stays flat for a while and then bends over has something else in it, a delay or a second store. It can't go past its final value, so a dip below $240$ means the same. And $\tau$ mustn't depend on how big the step is. If a step half as big covered 63% of its gap in half the time, I'd suspect a valve that can only move so fast.
```

```problem
id: cooling-part
level: 2
params:
  T0: {range: [400, 800], step: 50}
  tau: {range: [100, 600], step: 50}
  t1: {range: [60, 300], step: 30}
  T2: {choice: [60, 80, 100]}
derived:
  g0: T0 - 20
  T1: 20 + g0 * exp(-t1 / tau)
  g1: T1 - 20
  g2: T2 - 20
  t2: tau * ln((T0 - 20) / (T2 - 20))
require:
  - T1 > T2 + 20
prompt: |
  A part leaves a furnace at ${{T0}}\,^\circ\text{C}$ into $20\,^\circ\text{C}$ air and cools according to Newton's law. After ${{t1}}\,\text{s}$ it reads ${{T1:.1f}}\,^\circ\text{C}$. How many seconds after leaving the furnace does it reach ${{T2}}\,^\circ\text{C}$?
answer: t2
unit: s
hints:
  - Work with how much hotter the part is than the air, $T - 20$, and use the measurement to find $\tau$.
solution: |
  Work with the excess over the air, since that's what decays as $e^{-t/\tau}$. It starts at ${{g0}}\,\text{K}$, and after ${{t1}}\,\text{s}$ it's ${{g1:.1f}}\,\text{K}$. Setting the ratio of the two equal to $e^{-t_1/\tau}$ and solving for $\tau$,

  $$\tau = \frac{t_1}{\ln\big[(T_0 - 20)/(T_1 - 20)\big]} = \frac{ {{t1}} }{\ln({{g0}}/{{g1:.1f}})} \approx {{tau:3}}\,\text{s}$$

  A temperature of ${{T2}}\,^\circ\text{C}$ is an excess of ${{g2}}\,\text{K}$. The excess gets there when $e^{-t_2/\tau} = {{g2}}/{{g0}}$, so

  $$t_2 = \tau\ln\frac{ {{g0}} }{ {{g2}} } = {{t2:4}}\,\text{s}$$
```

```problem
id: five-tau
type: self
level: 2
prompts:
  - |
    A first-order system never quite reaches its steady state, yet engineers say that it has settled after about $4\tau$ to $5\tau$. In a few sentences, explain what this means and what would lead you to choose $3\tau$ or $7\tau$ instead.
  - |
    A heater is said to take "about five time constants" to warm a tank. Explain what fraction of the temperature rise has happened by then, and how you would judge whether that's enough.
rubric:
  - The gap shrinks by a factor $e$ per $\tau$, so 63% is covered by $\tau$, 95% by $3\tau$ and 99.3% by $5\tau$
  - Settling means coming within a tolerance chosen by the application (5%, 2%, 1%), not a mathematical property
  - A tighter tolerance needs more time constants, since $t = -\tau\ln(\text{tolerance})$
solution: |
  Mathematically the exponential never gets there, but in practice the gap that's left soon becomes smaller than anything we care about. After $5\tau$ it's $e^{-5} = 0.67\%$ of what it was at the start.

  How many time constants count as "settled" depends on how close is close enough, since the time to get within a tolerance is $t = -\tau\ln(\text{tolerance})$. A 5% band needs $3\tau$, 2% needs $3.9\tau$, and 0.1% needs $6.9\tau$. So the choice comes from the application: how close to its final temperature a test article has to be, for instance, before the test can start.
```

## The same equation in different systems

The equation $\tau\dot x + x = x_{ss}$ turns up whenever something leaks out of a store at a rate proportional to how much is in it, or more exactly, to how far the store is from equilibrium. Most of the skill is in noticing that, and it's always done the same way. First decide what accumulates: heat in the part, charge on the capacitor, momentum in the falling body. That's the *state*. Then write down that its rate of change is the inflow minus the outflow. Then look at the outflow and ask whether it's proportional to the state's distance from equilibrium. If it is, you have a first-order system, and you already know its whole behavior.

| System | Equation | $\tau$ | Steady state |
|---|---|:--:|:--:|
| Cooling part | $mc\,\dot T = -hA(T - T_a)$ | $mc/hA$ | $T_a$ |
| RC circuit charging | $RC\,\dot V = V_s - V$ | $RC$ | $V_s$ |
| Mass with linear drag | $m\dot v = mg - bv$ | $m/b$ | $v = mg/b$ |
| Actuator or sensor lag | $\tau\dot x = u - x$ | $\tau$ | $u$ |

Look down the $\tau$ column. In every row it's the size of the store divided by how easily the store leaks. A big heat capacity, a big capacitor or a heavy body makes a system sluggish, and a better heat path, a smaller resistance or more drag makes it quick. The units agree. A heat capacity in J/K divided by a conductance in W/K is J/W, which is seconds. Farads times ohms is seconds too. And a mass divided by a drag coefficient in newton-seconds per meter is $\text{kg}\cdot\text{m}/(\text{N}\cdot\text{s})$, and since a newton is a $\text{kg}\cdot\text{m/s}^2$, that's seconds again.

::figure[Three stores with a leak. In each the store fills or empties through a leak whose flow is proportional to the gap from equilibrium, and the time constant is the size of the store divided by the conductance of the leak.]{src="figures/first-order-odes-stores.svg" alt="Three systems that obey the same first-order equation, side by side. A hot part loses heat to the air around it; a capacitor charges from a source through a resistor; a body falls against a drag force proportional to its speed. Under each, the store (heat capacity, capacitance, mass), the leak (heat-transfer conductance, electrical conductance, drag coefficient) and the time constant, store divided by leak."}

The drag row is the model behind terminal velocity. You don't need to solve anything to get the terminal speed: set $\dot v = 0$, so that $mg = bv$, and it's $v_{ss} = mg/b$. That row hides an approximation, though. At the speeds a rocket flies, drag grows as $v^2$ and not as $v$, so a linear drag law is only right near one particular speed. [Linearizing](lesson:approximations) the drag about that speed puts the problem back into this form, and the time constant you get belongs to small changes around it.

```problem
id: battery-warm-up
level: 2
params:
  C: {range: [36, 60], step: 4}
  K: {range: [2, 3], step: 0.25}
  Ta: {choice: [-20, -15, -10, -5]}
  Tn: {choice: [10, 15]}
  h: {range: [2.5, 6], step: 0.5}
derived:
  dT: Tn - Ta
  x: K * h * 3600 / (C * 1000)
  tau: C * 1000 / K / 3600
  cov: 1 - exp(-x)
  P: K * dT / cov
  Pss: K * dT
  rise: P / K
  Tend: Ta + rise
  room: 40 - Tend
require: [abs(room) > 2, x > 0.45, x < 2]
prompt: |
  The batteries of a launch vehicle sit in an insulated box on the pad. The night is cold, and they've cooled all the way down to the temperature of the air, $T_a$. A heater of power $P$ is switched on inside the box. It takes $C$ joules to warm the batteries by one degree, and for each degree that the box is warmer than the air, $K$ watts leak out through the insulation.
steps:
  - ask: |
      Find the temperature of the batteries a time $t$ after the heater goes on.
    lhs: T(t)
    answer: Ta + P / K * (1 - exp(-K * t / C))
    vars: {Ta: [1, 20], P: [50, 200], K: [1, 4], C: [20, 60], t: [5, 40]}
    symbols: {Ta: T_a}
    catch:
      - {answer: Ta + P * t / C, say: "That's a box that doesn't leak. What does the loss do as the batteries warm up?"}
      - {answer: P / K * (1 - exp(-K * t / C)), say: "That's how much warmer than the air they are. The question is the temperature."}
      - {answer: Ta + P / K, say: "That's where they end up if you wait long enough. How do they get there?"}
    hints:
      - The heat stored goes up by what comes in, less what leaks out. Write that as an equation for $dT/dt$.
      - Put it into the form $\tau\dot T = T_{ss} - T$ and read off $\tau$ and $T_{ss}$.
    solution: |
      The store is heat in the batteries, $P$ flows in, and $K(T - T_a)$ leaks out:

      $$C\,\dot T = P - K\,(T - T_a)$$

      Set $\dot T = 0$ and you have where it's heading, $T_{ss} = T_a + P/K$. Divide by $K$ and $\dot T$ is left with the factor $C/K$, so that's $\tau$, the store over the leak. It starts at $T_a$, so

      $$T(t) = T_a + \frac PK\left(1 - e^{-Kt/C}\right)$$
  - ask: |
      The air is at ${{Ta}}\,^\circ\text{C}$, and the batteries must be at ${{Tn}}\,^\circ\text{C}$ or above when they're switched on, ${{h}}$ hours from now. With $C = {{C}}\,\text{kJ/K}$ and $K = {{K}}\,\text{W/K}$, what's the smallest heater that will do it?
    answer: P
    unit: W
    tolerance: 0.03
    hints:
      - How large a rise do you need, and what fraction of its final rise will the box have made by then?
    solution: |
      The time constant is $C/K = {{C}} \times 1{,}000/{{K}}$ seconds, which is ${{tau:4}}$ hours. After ${{h}}$ hours the batteries have made $1 - e^{-{{h}}/{{tau:4}}} \approx {{cov:4}}$ of whatever rise they're heading for. We need that to be the ${{dT}}$ degrees from ${{Ta}}$ to ${{Tn}}\,^\circ\text{C}$, so

      $$\frac PK \times {{cov:4}} = {{dT}} \qquad\Longrightarrow\qquad P \approx \frac{ {{K}} \times {{dT}} }{ {{cov:4}} } \approx {{P:3}}\,\text{W}$$

      Just holding them at ${{Tn}}\,^\circ\text{C}$ would take only ${{Pss:3}}\,\text{W}$. The rest is for being in a hurry.
  - ask: |
      A thermostat is supposed to switch the heater off. Suppose you fit a heater of exactly that size and the thermostat sticks on, with nobody there all night. The cells mustn't go above $40\,^\circ\text{C}$. How many degrees below that do they settle? Make it negative if they go above it.
    answer: room
    unit: K
    abs: 1.5
    hints:
      - Where does the temperature stop climbing? The time you had no longer matters.
    solution: |
      With the heater always on, the batteries head for $T_a + P/K$:

      $${{Ta}} + \frac{ {{P:4}} }{ {{K}} } \approx {{Tend:.1f}}\,^\circ\text{C}$$

      Against the $40\,^\circ\text{C}$ limit that leaves ${{room:.1f}}\,\text{K}$. If it's positive, one stuck switch can't hurt the batteries. If it's negative you need a second, independent cutoff, or a smaller heater switched on earlier. The less time you allow for warming up, the bigger the heater and the worse this gets.
```

```problem
id: thrust-buildup
level: 2
params:
  F0: {range: [10, 15], step: 1}
  Fc: {range: [24, 30], step: 1}
  tau: {range: [0.2, 0.8], step: 0.1}
  t: {range: [0.2, 1.5], step: 0.1}
derived:
  F: Fc + (F0 - Fc) * exp(-t / tau)
prompt: |
  The thrust of a throttleable engine is modeled as a first-order lag, $\tau\dot F = F_c - F$, with $\tau = {{tau}}\,\text{s}$. The engine is producing ${{F0}}\,\text{kN}$ when the throttle is stepped to command ${{Fc}}\,\text{kN}$. What is the thrust ${{t}}\,\text{s}$ later?
answer: F
unit: kN
hints:
  - This time it doesn't start from zero. Use the full $x_{ss} + (x_0 - x_{ss})e^{-t/\tau}$.
solution: |
  The thrust is heading for the commanded ${{Fc}}\,\text{kN}$ and starts from ${{F0}}\,\text{kN}$, so

  $$F = F_c + (F_0 - F_c)e^{-t/\tau} = {{Fc}} + ({{F0}} - {{Fc}})\,e^{-{{t}}/{{tau}}} = {{F:4}}\,\text{kN}$$

  The bracket is negative because the engine starts below its target, and the exponential term shrinks it away. By now the thrust has covered a fraction $1 - e^{-{{t}}/{{tau}}}$ of the gap between ${{F0}}$ and ${{Fc}}\,\text{kN}$.
```

## Separable equations beyond the exponential

The method we used on the cooling part, separating the variables and integrating each side, isn't tied to the exponential. It works whenever all the pieces of the unknown can be moved to one side and all the pieces of time to the other. Here are two more, and the second one gives a curve of a different kind.

The first is the [[rocket-equation|rocket equation]], which we'll derive properly in [its own lesson](lesson:rocket-equation). Conservation of momentum tells us that when a rocket of mass $m$ throws out a little mass $-dm$ at the exhaust velocity $v_e$, it speeds up by $dv$, with

$$m\,dv = -v_e\,dm$$

The minus sign is there because the rocket's mass goes down, so $dm$ is negative while $dv$ is positive. Divide both sides by $m$ and the variables are separated already, velocity on the left and mass on the right:

$$dv = -v_e\,\frac{dm}{m}$$

What's left is an integral on each side, and the one on the right gives a logarithm. We'll stop there, because in that lesson you'll do it yourself and get the most famous result in rocketry out of it.

The second is a tank draining. Water leaves a tank of cross-section $A$ through a small hole of area $a$, a depth $h$ below the surface, as in the drawing. How fast does it come out? A parcel of water that goes from the surface down to the hole loses potential energy $gh$ per kilogram, and if we ignore friction all of that becomes kinetic energy, $\tfrac12 v^2$. So it leaves at $v = \sqrt{2gh}$, which is Torricelli's law. The volume leaving each second is $av$. That water comes out of the whole width of the tank, so the level drops at a rate $\dot h$ with $A\,\dot h$ equal to minus the outflow:

$$A\,\dot h = -a\sqrt{2gh}$$

::figure[A tank draining through a small hole. The water leaves at the speed it would gain falling through the depth $h$, so the outflow falls as $\sqrt h$ and not in proportion to $h$.]{src="figures/first-order-odes-tank.svg" alt="Cross-section of an open tank of cross-sectional area A, filled with water to a height h above a small hole of area a near the bottom of its side wall. A jet leaves the hole horizontally at speed root 2 g h and curves down to the ground, while the water level falls."}

The square root makes this equation nonlinear, so the exponential won't do. A substitution makes it easy. Let $u = \sqrt h$, so $h = u^2$ and, by the chain rule, $\dot h = 2u\,\dot u$. Put those in and $\sqrt{2gh}$ becomes $\sqrt{2g}\,u$:

$$2Au\,\dot u = -a\sqrt{2g}\,u$$

Now there's a $u$ on both sides, and it cancels. What's left says that $\sqrt h$ falls at a constant rate,

$$\dot u = -\frac{a}{2A}\sqrt{2g} = -\frac{a}{A}\sqrt{\frac g2}$$

where the last step uses $\sqrt{2g}/2 = \sqrt{g/2}$. So $\sqrt h$ comes down in a straight line, and a straight line that's coming down gets to zero.

:::think
How long does the tank take to empty, starting from a depth $h_0$?

```formula
lhs: t_{\text{empty}}
answer: (A / a) * sqrt(2 * h0 / g)
vars: [A, a, h0, g]
symbols: {h0: h_0}
catch:
  - answer: A * h0 / (a * sqrt(2 * g * h0))
    say: That's how long it would take if the water kept leaving as fast as it did at the start. The jet weakens as the level drops.
  - answer: (A / a) * h0 * sqrt(2 / g)
    say: Check the units, which should come to seconds. The quantity that starts the straight line is the square root of the depth.
```

---

A constant rate integrates to a straight line, starting from $\sqrt{h_0}$:

$$\sqrt{h} = \sqrt{h_0} - \frac{a}{A}\sqrt{\frac g2}\;t$$

Set $\sqrt h = 0$ and solve for $t$: $t_\text{empty} = \sqrt{h_0}\,\big/\,\big[(a/A)\sqrt{g/2}\big] = (A/a)\sqrt{2h_0/g}$. That's exactly twice as long as it would have taken if the water had kept leaving at its first speed.
:::

So the tank empties in a finite time. The exponential never quite arrives, and the difference is all in the outflow. It goes as $\sqrt h$, so near the bottom, where $h$ is small, it doesn't fall off as fast as $h$ does, and the tank finishes. An outflow proportional to $h$ itself would have given an exponential, the level dawdling toward zero forever.

:::think
A pressurized propellant tank leaks gas through a fine crack in a seal. In a passage that narrow the flow is slow and viscous, and it's roughly proportional to the pressure excess $p - p_a$. The gas volume of the tank acts as the store. How will the pressure excess change with time, and how could you double its time constant?

---

An outflow proportional to the excess is exactly our case, so $p - p_a$ dies away as $e^{-t/\tau}$. The time constant is the store over the leak: it goes up in proportion to the tank's volume and down in proportion to how easily gas flows through the crack. So doubling the volume would double $\tau$, and so would halving the crack's flow capacity.

This only holds for a fine leak and a small excess. Through an open hole the gas would leave as the water did, at a rate that goes as $\sqrt{p - p_a}$, and the excess would be gone in a finite time.
:::

```problem
id: when-is-it-empty
level: 2
params:
  D: {range: [3, 6], step: 0.5}
  h0: {range: [5, 9], step: 0.5}
  k: {choice: [0.5, 0.55, 0.6, 0.65, 0.7]}
  t1: {range: [10, 30], step: 2}
derived:
  h1: round(h0 * k, 1)
  s0: sqrt(h0)
  s1: sqrt(h1)
  ds: s0 - s1
  T: t1 * s0 / ds
  more: T - t1
  lin: t1 * h1 / (h0 - h1)
prompt: |
  A water tank ${{D}}\,\text{m}$ across, open to the air at the top, was used for a flow test and is now being drained through a valve in its floor. The valve was opened fully at noon, when the water stood ${{h0:.1f}}\,\text{m}$ above it. At ${{t1}}$ minutes past noon it stands ${{h1:.1f}}\,\text{m}$ above it.

  A crew is waiting to climb in. How many more minutes will it be before the tank is empty?
answer: more
unit: min
tolerance: 0.04
hints:
  - What pushes the water out, and what happens to it as the level drops? Is this an exponential?
  - You don't need the size of the valve. The two readings tell you how fast $\sqrt h$ is falling.
solution: |
  The water is pushed out by its own depth, so the outflow goes as $\sqrt h$, and we found that $\sqrt h$ then comes down in a straight line. That's all we need. The tank's diameter and the size of the valve only set the slope, and the two readings give us that:

  $$\sqrt{ {{h0:.1f}} } = {{s0:4}}, \qquad \sqrt{ {{h1:.1f}} } = {{s1:4}}$$

  So $\sqrt h$ fell by about ${{ds:3}}$ in ${{t1}}$ minutes and has ${{s1:4}}$ still to go:

  $$t = {{t1}} \times \frac{ \sqrt{ {{h1:.1f}} } }{ \sqrt{ {{h0:.1f}} } - \sqrt{ {{h1:.1f}} } } \approx {{more:3}}\,\text{min}$$

  Draw a straight line through the levels themselves and you'd promise the crew ${{lin:2}}$ minutes. Fit an exponential and you'd tell them never.
```

## Inputs that change with time

So far the place $x$ was heading for stayed put. Real inputs move. A sensor might be reading a gas that is heating up, or an actuator might be chasing a command $u(t)$ that changes all the time. The equation then has a forcing term that depends on time, and it's tidiest to write it as

$$\dot x + a\,x = f(t) \qquad (a = 1/\tau)$$

We can't separate this anymore, because $f(t)$ sits there mixing time in with $x$. But there's a trick that always works for it, the [[integrating-factor|integrating factor]]. The idea is to multiply both sides by something that turns the left side into the derivative of a single thing. That something is $\mu = e^{at}$:

$$e^{at}\dot x + a\,e^{at}x = e^{at}f(t)$$

Why that? Look at what the product rule gives for the derivative of $e^{at}x$. Differentiate the first factor and keep the second, then keep the first and differentiate the second:

$$\frac{d}{dt}\!\left(e^{at}x\right) = a\,e^{at}x + e^{at}\dot x$$

which is exactly our left side. So the equation says

$$\frac{d}{dt}\!\left(e^{at}x\right) = e^{at}f(t)$$

and now there's nothing in the way of integrating it. Integrate both sides from $0$ to $t$. On the left that's the value of $e^{at}x$ at time $t$ minus its value at time $0$, which is $e^{at}x(t) - x_0$. On the right we need a name for the time inside the integral, so that it doesn't get confused with the $t$ at the upper limit; call it $s$:

$$e^{at}x(t) - x_0 = \int_0^t e^{as}f(s)\,ds$$

Add $x_0$ to both sides and multiply through by $e^{-at}$:

$$x(t) = e^{-at}\left[x_0 + \int_0^t e^{as}f(s)\,ds\right]$$

That's the general answer, and the only work left in any particular problem is the integral.

## A sensor chasing a ramp

Here's an input where you can get most of the answer without doing the integral at all. A thermocouple obeys $\tau\dot x + x = u$, and the gas around it is heating up steadily, so $u = rt$, where $r$ is so many kelvin per second. The sensor chases a target that keeps moving away from it, and it's reasonable to guess that after a while it settles down to trailing the gas by some fixed amount, $x = rt - b$.

:::think
Try $x = rt - b$ in the equation. What does the fixed amount $b$ have to be?

```formula
lhs: b
answer: r * tau
vars: [r, tau]
catch:
  - answer: -r * tau
    say: Check the sign. The reading is the gas temperature less b, and the sensor is behind.
  - answer: r / tau
    say: Check the units. b is a temperature, r is in kelvin per second and tau is in seconds.
```

---

If $x = rt - b$ with $b$ constant, then $\dot x = r$: once it's settled, the reading climbs as fast as the gas does. Put both into $\tau\dot x + x = rt$:

$$\tau r + rt - b = rt \qquad\Longrightarrow\qquad b = r\tau$$

The $rt$ cancels, so a constant $b$ really does work at every moment. If it hadn't, the guess would have been wrong.
:::

What the guess can't tell us is how the sensor gets there, because it doesn't start out $r\tau$ behind. That takes the integral after all.

:::example[A sensor following a ramp]
The thermocouple starts at $x(0) = 0$, with $\tau\dot x + x = u$ and $u = rt$. Find the reading at every moment, including the start.

---

The input changes with time, so the variables won't separate and it's a job for the integrating factor. Divide by $\tau$ to get the standard form, $\dot x + x/\tau = rt/\tau$. So $a = 1/\tau$ and $f = rt/\tau$, and multiplying by $e^{t/\tau}$ turns the left side into one derivative:

$$\frac{d}{dt}\!\left(e^{t/\tau}x\right) = \frac{r}{\tau}\,t\,e^{t/\tau}$$

The right side needs integrating by parts. Take $t$ as the part to differentiate and $e^{t/\tau}$ as the part to integrate, which gives $\tau e^{t/\tau}$. Then $\int te^{t/\tau}dt = t\cdot\tau e^{t/\tau} - \int \tau e^{t/\tau}\,dt = \tau t\,e^{t/\tau} - \tau^2e^{t/\tau}$. Multiply by $r/\tau$, which gives $r(t - \tau)e^{t/\tau}$, and add a constant:

$$e^{t/\tau}x = r\,(t - \tau)\,e^{t/\tau} + C \quad\Rightarrow\quad x = r(t - \tau) + Ce^{-t/\tau}$$

where the second form comes from dividing by $e^{t/\tau}$. At $t = 0$ the reading is zero, so $0 = -r\tau + C$ and $C = r\tau$:

$$x(t) = r(t - \tau) + r\tau\,e^{-t/\tau}$$

Let's check it against the equation. Differentiating gives $\dot x = r - re^{-t/\tau}$, and dividing the solution by $\tau$ gives $x/\tau = r(t - \tau)/\tau + re^{-t/\tau}$. Add them:

$$\dot x + \frac{x}{\tau} = r - re^{-t/\tau} + \frac{r(t-\tau)}{\tau} + re^{-t/\tau} = \frac{rt}{\tau}$$

as required: the exponentials cancel, and so do the two lone $r$'s.

Now look at it. After a few $\tau$ the exponential has died away and the reading is $x \approx r(t - \tau)$. That's the ramp exactly, with the same slope, but **delayed by exactly $\tau$**, so it reads low by the $r\tau$ we found before. The new part is the exponential, which says that the error grows from zero to its full size and is within 5% of it after $3\tau$.
:::

I'd remember the $r\tau$. Against an input that keeps changing, a first-order lag leaves a permanent *tracking error* equal to the rate of change times $\tau$. A sensor with $\tau = 2\,\text{s}$ in a gas heating at $50\,\text{K/s}$ reads $100\,\text{K}$ too low however long you wait. In the same way, an altitude filter with a long time constant tells you where the rocket *was*. Control engineers have to allow for it.

For a sinusoidal input there's a shorter route than the integral. [Phasors](lesson:complex-numbers) show that once the start-up transient is gone, the output swings with the input's frequency $\omega$ but with its amplitude cut by the factor $1/\sqrt{1 + (\omega\tau)^2}$. And when the equation picks up a second derivative, as it will in [the next lesson](lesson:second-order-odes), the single exponential becomes a pair of them, and the pair can combine into an oscillation.

```problem
id: ramp-lag-error
level: 3
params:
  r: {range: [2, 30], step: 2}
  tau: {range: [0.4, 3], step: 0.2}
  k: {choice: [1, 2, 3]}
derived:
  t: k * tau
  rt: r * tau
  err: r * tau * (1 - exp(-k))
prompt: |
  A sensor with $\tau = {{tau}}\,\text{s}$ reads $0$ at $t = 0$ in a gas whose temperature is $u = rt$ with $r = {{r}}\,\text{K/s}$. At $t = {{t}}\,\text{s}$, by how many kelvin is the reading below the true gas temperature?
answer: err
unit: K
hints:
  - The sensor hasn't had long to settle, so $r\tau$ alone won't do. The full reading is $x(t) = r(t - \tau) + r\tau e^{-t/\tau}$.
  - The error is $u - x$.
solution: |
  The error is the true temperature minus the reading. Subtract, and the $rt$ terms cancel:

  $$u - x = rt - r(t - \tau) - r\tau e^{-t/\tau} = r\tau\left(1 - e^{-t/\tau}\right)$$

  At $t = {{t}}\,\text{s}$ we have $t/\tau = {{k}}$, so the exponential is $e^{-{{k}}}$. The limiting error is $r\tau = {{r}}\times{{tau}} = {{rt}}\,\text{K}$, and multiplying by $(1 - e^{-{{k}}})$ gives ${{err:4}}\,\text{K}$.

  So the error starts at zero and grows toward $r\tau$ as the transient dies away.
```

```problem
id: room-for-a-trip
level: 3
params:
  Tn: {range: [880, 960], step: 10}
  gap: {range: [80, 140], step: 10}
  r: {range: [50, 120], step: 10}
  tau: {range: [0.4, 1.2], step: 0.1}
  td: {range: [0.1, 0.3], step: 0.05}
derived:
  Tm: Tn + gap
  lag: r * tau
  cl: r * td
  trip: Tm - lag - cl
  room: trip - Tn
  tmax: gap / r - td
require: abs(room) > 4
prompt: |
  The turbine of an engine on the test stand is safe up to a gas temperature of ${{Tm}}\,\text{K}$. In a good run the gas never goes above ${{Tn}}\,\text{K}$. When the propellant mixture goes wrong, though, the temperature starts to climb, and past failures climbed at about ${{r}}\,\text{K/s}$.

  A thermocouple in a protective sheath watches the gas, and it responds with a time constant of ${{tau:.1f}}\,\text{s}$. When its reading gets to a value that you choose, the computer shuts the engine down, and the gas stops heating ${{td}}\,\text{s}$ after that.

  The gas must never pass its limit, however long the climb has been going on, and the engine mustn't be shut down in a good run. How much room is there between the highest trip value that protects the turbine and the ${{Tn}}\,\text{K}$ of a good run? Make it negative if there's none.
answer: room
unit: K
abs: 1.5
hints:
  - When the gas is at its limit, what does the thermocouple say?
  - The worst case is a probe that has fallen as far behind as it ever will. And the gas goes on heating after the trip.
solution: |
  The computer never sees the gas. It sees a probe that's behind, and a probe that has been following a steady climb for a while is behind by the rate times its time constant:

  $$r\,\tau = {{r}} \times {{tau:.1f}} = {{lag}}\,\text{K}$$

  A climb that's only just begun has a smaller error, so allowing for the whole of it is the safe choice. After the trip the gas goes on climbing for ${{td}}\,\text{s}$, which is another ${{r}} \times {{td}} = {{cl}}\,\text{K}$. So the highest trip value is

  $${{Tm}} - {{lag}} - {{cl}} = {{trip}}\,\text{K}$$

  and that's ${{room}}\,\text{K}$ above the hottest good run. If the number is negative, this probe would have to shut down healthy engines in order to protect the turbine, and choosing a different trip value won't help. You'd want a thinner sheath with a smaller $\tau$, or something else to watch that moves sooner, such as the pressure or the mixture itself.
```

:::recap
- A first-order system obeys $\tau\dot x = x_{ss} - x$: it changes at a rate proportional to the gap that's left.
- Separating the variables, and checking by substitution, gives $x = x_{ss} + (x_0 - x_{ss})e^{-t/\tau}$. The initial condition fixes $x_0$.
- In one $\tau$ the system covers 63% of the gap, in $3\tau$ 95%, and in $5\tau$ about 99%. The initial slope points at the steady state and would reach it in one $\tau$.
- To sketch the response without solving, find the steady state from $\dot x = 0$, find $\tau$ as the coefficient of $\dot x$ once $x$ has coefficient 1, and pass through 63% at $\tau$.
- Cooling parts, RC circuits, bodies with linear drag and lagging actuators all obey this equation, and in each $\tau$ is the size of the store divided by how easily it leaks. An outflow that goes as $\sqrt h$ instead, as in a draining tank, empties in a finite time.
- For an input that changes with time, the integrating factor gives the solution. A first-order lag follows a ramp delayed by exactly $\tau$, and so reads low by $r\tau$.
:::
