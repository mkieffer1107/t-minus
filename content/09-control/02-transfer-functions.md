---
id: transfer-functions
title: Transfer Functions and Block Diagrams
summary: The algebra of feedback, which closes any linear loop into a single fraction whose poles and zeros describe its behavior.
minutes: 105
prereqs:
  - feedback
  - laplace-transform
exercises:
  - laplace-transform
  - feedback
  - second-order-odes
objectives:
  - Derive a transfer function from a differential equation
  - Reduce boxes in series, in parallel and in a feedback loop to one fraction
  - Find a closed loop's DC gain and characteristic equation, and choose or check its gains from them
  - Use the final value theorem to find the error a loop leaves after a step, a ramp or a steady push
practice:
  - finish-the-regulator
  - expected-throttle
  - weak-rate-path
  - one-knob
  - shim-or-gain
  - gimbal-chase
  - two-integrators
terms:
  - closed-loop-transfer-function
  - loop-gain
  - dc-gain
  - final-value-theorem
  - sensitivity-function
  - unity-feedback
notes: "Notation fixed for the rest of the part: plant G(s), controller C(s), loop L = CG, closed loop T =
  L/(1+L), sensitivity S = 1/(1+L). Delay is T_d (never bare T). Examples: first-order actuator,
  mass-spring-damper, DC motor (problem), test rocket pitch μ_c/s² with PD (μ_c = 10, ω_n = 3, ζ = 0.7, the same
  design the Bode figure uses). Reuses figures/feedback-block-diagram.svg; no widget."
---

Follow one command around the pitch loop of the test rocket, the small single-engine vehicle that takes off and lands vertically, which we fly all through the control lessons. The flight computer asks for a gimbal angle. The actuator that swings the engine is a first-order lag, so the engine gets there, but a few tens of milliseconds late. The tilted thrust gives the vehicle an angular acceleration, which integrates once into a pitch rate and again into a pitch angle. A gyro measures the pitch and hands it back to the computer, which compares it with the pitch it wanted and asks for a new gimbal angle, and around it goes.

The actuator and the rocket are each a [[differential-equation|differential equation]], the controller may well be one too, and they're joined in a ring, so whatever comes out at the end goes straight back in at the start. In [the feedback lesson](lesson:feedback) we untangled a ring like this by putting the controller into the plant's differential equation and solving. That took a paragraph for one first-order plant, and the actuator and the rocket together are already third order. The [Laplace transform](lesson:laplace-transform) has shown us a better way, where each box becomes a fraction in $s$. Closing a ring takes one more line of algebra, and then the whole pitch loop is a single fraction.

That fraction will settle a question the feedback lesson left open. There, a car under proportional cruise control stopped short of the speed it was asked for, because its controller only pushes while there's an error to push on: ask for 100 km/h and it settled at about 89. The rocket's controller acts on the error too. Will the rocket also come to rest a little short of the pitch it was asked for?

## Every box is a fraction

One rule from the Laplace lesson does nearly all the work here. A derivative transforms as $\mathcal{L}\{\dot x\} = sX(s) - x(0)$, and if the system starts at rest, with every initial condition zero, the last term goes away and differentiating in time is just multiplying by $s$:

$$\frac{d}{dt} \;\to\; s$$

Do that to each term of a linear differential equation between an input $u$ and an output $y$, and the calculus is gone. What's left says that one polynomial in $s$ times $Y(s)$ equals another polynomial times $U(s)$, so the ratio $Y(s)/U(s)$ is a fraction of two polynomials. That ratio is the [[transfer-function]]. Nothing in it depends on the input; it belongs to the box.

Three boxes will keep coming up:

| System | ODE | Transfer function |
|---|---|---|
| Actuator (first-order lag) | $\tau_a\dot\delta + \delta = \delta_{\text{cmd}}$ | $\dfrac{1}{\tau_a s + 1}$ |
| Mass, spring and damper (force in, position out) | $m\ddot x + c\dot x + kx = F$ | $\dfrac{1}{ms^2 + cs + k}$ |
| Rocket pitch in vacuum (gimbal in, pitch out) | $\ddot\theta = \mu_c\,\delta$ | $\dfrac{\mu_c}{s^2}$ |

The first two you've met in [first-order](lesson:first-order-odes) and [second-order differential equations](lesson:second-order-odes). The rocket's comes from [rotational dynamics](lesson:rotational-dynamics). Swing the engine on its gimbal through a small angle $\delta$ and the thrust $F$ swings with it. The part along the vehicle still points through the center of mass and turns nothing. The sideways part, $F\sin\delta$, which is very nearly $F\delta$ for the few degrees an engine gimbals, pushes on the tail at a distance $l_{cg}$ behind the center of mass, and that makes a torque $Fl_{cg}\,\delta$. In vacuum there's no air to add a torque of its own, so dividing this one by the moment of inertia $I$ gives the angular acceleration:

$$\ddot\theta = \frac{F\,l_{cg}}{I}\,\delta = \mu_c\,\delta$$

The constant $\mu_c = Fl_{cg}/I$ is called the control effectiveness. It's the angular acceleration per radian of gimbal, and newton-meters over kilogram-meters squared leave it in $\text{s}^{-2}$. The test rocket at full thrust has 30 kN acting on a lever arm of 3.0 m, against a pitch moment of inertia of about 9,000 kg·m², so $\mu_c = 30{,}000 \times 3.0 / 9{,}000 = 10\,\text{s}^{-2}$.

The actuator's time constant comes from how fast it can follow. A first-order lag keeps up with an input that swings back and forth up to an angular frequency of about $1/\tau_a$, and falls behind above it. The test rocket's actuator has a bandwidth of about 10 Hz, which is $2\pi \times 10 \approx 63$ radians per second, so $\tau_a \approx 1/(2\pi \times 10) \approx 0.016\,\text{s}$, or 16 ms.

Each box also has one number for its steady behavior. Hold the input constant and wait until everything settles. Then every derivative is zero, and since each derivative became a factor of $s$, that's the same as putting $s = 0$. The steady output per unit of constant input is just $G(0)$, the box's [[dc-gain]] (the name comes from electronics, where a steady signal is direct current). The actuator's DC gain is 1: hold a command and the engine ends up exactly where it was told. The spring's is $1/k$, because a steady force $F$ stretches it by $F/k$.

:::think
What is the DC gain of the rocket's pitch dynamics, $\mu_c/s^2$? What does it say about a rocket whose engine is stuck at a small, constant gimbal angle?

---

Put $s = 0$ and you're dividing $\mu_c$ by zero, so the DC gain is infinite: there is no steady state. A constant gimbal angle $\delta$ gives a constant angular acceleration $\mu_c\delta$, so the pitch rate climbs steadily and the pitch grows as $\tfrac12\mu_c\delta\,t^2$, without limit.

A factor of $1/s$ is an integrator, since dividing by $s$ undoes what multiplying by $s$ did, and $1/s^2$ is two integrators in a row. Integrators have infinite DC gain. In a plant that's a nuisance, since the plant never settles by itself, but at the end of the lesson we'll see that the same property is what makes an integrator worth having *inside* a controller.
:::

```problem
id: tf-from-ode
type: expression
level: 1
quick: true
vars: {s: [0.5, 5], a: [0.5, 4], b: [1, 10], c: [0.2, 3]}
lhs: \frac{Y(s)}{U(s)}
catch:
  - {answer: (s^2 + a*s + b) / c, say: "That's the input over the output. Turn it over."}
  - {answer: c / (s^2 + a + b), say: "The middle term is a derivative too, so it brings a factor of s with it."}
prompts:
  - |
    A system obeys $\ddot y + a\,\dot y + b\,y = c\,u$. With zero initial conditions, write its transfer function $Y(s)/U(s)$ in terms of $s$, $a$, $b$ and $c$.
  - |
    Take the Laplace transform of $\ddot y + a\dot y + by = cu$, with zero initial conditions, and write $G(s) = Y(s)/U(s)$ using $s$, $a$, $b$ and $c$.
answer: c / (s^2 + a*s + b)
answerTex: \frac{c}{s^2 + as + b}
solution: |
  With zero initial conditions each derivative becomes one factor of $s$, so $\ddot y \to s^2Y$ and $\dot y \to sY$, and the equation becomes $(s^2 + as + b)\,Y(s) = c\,U(s)$. Divide through by the polynomial and by $U(s)$:

  $$G(s) = \frac{Y(s)}{U(s)} = \frac{c}{s^2 + as + b}$$

  Its DC gain is $G(0) = c/b$, so a constant input $u$ eventually gives $y = cu/b$. That's also what you get straight from the differential equation by setting both derivatives to zero, which makes a good check.
```

## Connecting boxes

A box does one thing: it multiplies the transform of its input by its transfer function. So however we wire boxes together, multiplying and adding fractions is all the algebra we'll need, and there are three ways to wire them.

In series, the output of one box is the input of the next. The second multiplication acts on the result of the first, so the transfer functions multiply, and the actuator followed by the rocket is $\dfrac{1}{\tau_a s + 1}\cdot\dfrac{\mu_c}{s^2}$, the product the Laplace lesson found for this pair.

In parallel, two boxes see the same input and their outputs are added. Since $G_1U + G_2U = (G_1 + G_2)\,U$, the transfer functions add. The rocket's controller will be built this way: one path multiplies the error by a gain $K_p$, as in the feedback lesson, and the other multiplies the error's rate of change by a gain $K_d$. Taking a rate is multiplying by $s$, so the two paths together give $K_p + K_d s$, a proportional-derivative, or PD, controller. ([PID control](lesson:pid-control) shows why the second path is worth having.)

The third way is feedback, where a signal comes back around to where it started, and that takes a short calculation.

::figure[The standard loop. From here on the controller is $C(s)$ and the plant $G(s)$.]{src="figures/feedback-block-diagram.svg" alt="A block diagram in one row: the setpoint r enters a summing junction, the controller C turns the error e into a command u, a second junction adds the disturbance d coming in from above, and the plant G turns the result into the output y, which runs back along the bottom through a sensor to the first junction, where it is subtracted."}

The product of the controller and the plant,

$$L(s) = C(s)\,G(s)$$

is the [[loop-gain]], also called the loop transfer function. It's what a signal meets on one trip around the loop: the controller multiplies it by $C$, the plant by $G$, and it arrives back where it started multiplied by $L$. In the feedback lesson the loop gain was a single number, $L_0 = KK_p$, and now it's a function of $s$. For now I'll take the sensor to be perfect, a gain of 1 with no dynamics, so what comes back is exactly the output. A loop like that has [[unity-feedback]].

Now follow a signal around it, leaving out the disturbance for now. At the summing junction the measurement is taken away from the request, and what's left is the error, $E = R - Y$. The controller turns the error into a command, $U = CE$, and the plant turns the command into the output, $Y = GU$. Chain those two and the output is the loop gain times the error:

$$Y = CG\,E = L\,E$$

And there's the tangle: we want $Y$, $Y$ depends on $E$, and $E$ was made from $Y$. Written in time, that would be a differential equation. Written in $s$, it's two linear equations in two unknowns, which you can untangle in a line.

:::think
Use $E = R - Y$ and $Y = L\,E$ to eliminate $E$, and find $Y/R$. Then find $E/R$ the same way.

```formula
lhs: \frac{Y}{R}
answer: L / (1 + L)
vars: [L]
catch:
  - answer: L / (1 - L)
    say: Check the sign when you bring the LY across. This is what you'd get if the measurement were added at the junction and not subtracted.
  - answer: 1 / (1 + L)
    say: That's the other one, the error over the request. Which signal comes out of the plant?
```

---

Put the first equation into the second, $Y = L(R - Y)$. Bring the $LY$ over to the left, $Y + LY = LR$, and take out the common factor:

$$Y(1 + L) = LR \qquad\Longrightarrow\qquad \frac{Y}{R} = \frac{L}{1 + L}$$

For the error, put $Y = LE$ into the first equation instead. That gives $E = R - LE$, so $E(1 + L) = R$ and

$$\frac{E}{R} = \frac{1}{1 + L}$$

Both have one plus the loop gain underneath. On top is the path from the request to the signal you asked about: the whole forward path $L$ for the output, and a plain 1 for the error.
:::

Those two rules, boxes in series multiply and a loop closes into $L/(1 + L)$, are all it takes to bring the pitch loop from the opening down to one fraction.

::figure[The pitch loop reduced in two steps. The three boxes in series multiply into the loop gain $L$, and closing the loop around $L$ leaves one fraction from request to output.]{src="figures/transfer-functions-reduction.svg" alt="Three rows show the test rocket's pitch loop being reduced. Row 1: the setpoint enters a summing junction, then three boxes in series: the PD controller, the proportional gain plus the derivative gain times s; the actuator, 1 over the sum of its time constant times s and 1; and the rocket, the control effectiveness over s squared. The output is fed back to the junction and subtracted. Row 2: the three boxes have been multiplied into one box, the loop gain L of s, still inside the feedback loop. Row 3: the loop has been closed, leaving a single box, L over 1 plus L, from setpoint to output."}

:::key[The closed loop]
$$T(s) = \frac{Y}{R} = \frac{L}{1 + L}, \qquad S(s) = \frac{E}{R} = \frac{1}{1 + L}, \qquad L = CG$$

$T$ is the [[closed-loop-transfer-function]] and $S$ the [[sensitivity-function]]. They add up to $(1 + L)/(1 + L) = 1$: whatever part of the request the output fails to follow is the error. The closed-loop poles are the roots of the [[characteristic-equation|characteristic equation]] $1 + L(s) = 0$.
:::

Does that behave as it should? Where $|L|$ is large, the 1 in $1 + L$ hardly counts, so $T \approx 1$ and $S \approx 0$: the output follows the request and almost no error is left. Where $|L|$ is small, $T \approx L$ and $S \approx 1$, just as if there were no loop at all. And the characteristic equation comes straight out of the form of $T$: a pole is where a transfer function becomes infinite, and $L/(1 + L)$ does that wherever $1 + L = 0$.

```problem
id: closed-loop-symbolic
type: expression
level: 1
vars: {s: [0.5, 5], K: [0.5, 20], a: [0.5, 5]}
lhs: T(s)
catch:
  - {answer: K / (s^2 + a*s), say: "That's the loop still open. What does closing it do to the denominator?"}
  - {answer: K / (s^2 + a*s + 1), say: "Multiply the 1 and the L by the same thing. What happens to the K in L?"}
prompt: |
  A unity-feedback loop has the loop transfer function $L(s) = \dfrac{K}{s(s + a)}$. Write the closed-loop transfer function $T(s)$ as a single fraction, using $s$, $K$ and $a$.
answer: K / (s^2 + a*s + K)
answerTex: \frac{K}{s^2 + as + K}
solution: |
  Start from $T = L/(1 + L)$, and clear the fraction inside $L$ by multiplying the top and the bottom by $s(s + a)$:

  $$T(s) = \frac{K}{s(s+a) + K} = \frac{K}{s^2 + as + K}$$

  So the characteristic equation is $s^2 + as + K = 0$. Set it beside the standard form $s^2 + 2\zeta\omega_n s + \omega_n^2$: raising the gain $K$ raises $\omega_n = \sqrt K$, while $2\zeta\omega_n = a$ stays fixed, so the damping falls.
```

```problem
id: expected-throttle
level: 2
params:
  K: {range: [0.4, 1.2], step: 0.1}
  Kp: {range: [4, 14], step: 1}
  p: {range: [10, 30], step: 5}
derived:
  L0: K * Kp
  F: 1 / K
  Lw: L0 * (1 - p / 100)
  den: 1 + Lw
  Kw: K * (1 - p / 100)
  yr: (Kp + F) * Kw / den
  short: 100 * (1 - yr)
require: [L0 > 3, L0 < 12, abs(K - 1) > 0.05]
prompt: |
  A loop holds the fuel flow to a burner. With proportional control alone the flow stops short of the request, as the car did. So you add a second path: a box $F$ that takes the request $R$ straight to the valve, without waiting for an error, and is added to what the controller $C$ asks for. The valve receives

  $$U = C\,(R - Y) + F\,R$$

  and the flow is $Y = G\,U$.
steps:
  - ask: |
      Close the loop. What's the transfer function from the request to the flow?
    lhs: \frac{Y}{R}
    answer: (C + F) * G / (1 + C * G)
    vars: [C, F, G]
    catch:
      - {answer: (C + F) * G / (1 + (C + F) * G), say: "Does F's path ever see the flow? Only what goes around the loop belongs underneath."}
      - {answer: (C * G + F) / (1 + C * G), say: "Follow F's path to the end. It reaches the valve, and then it still has to go through a box."}
      - {answer: C * G / (1 + C * G), say: "That's the loop without the new path."}
    hints:
      - Put $U$ into $Y = GU$ and gather the terms in $Y$ on the left.
    solution: |
      Put $U$ into $Y = GU$ and gather the terms in $Y$:

      $$Y = CG\,R - CG\,Y + FG\,R \qquad\Longrightarrow\qquad \frac{Y}{R} = \frac{(C + F)\,G}{1 + CG}$$

      The two paths from the request are in parallel, so they add on top. Underneath there's only the loop, because nothing that comes back goes through $F$.
  - ask: |
      Once it has settled, the flow is ${{K}}\,\text{kg/s}$ for each volt on the valve, and the controller is a plain gain of ${{Kp}}$ volts per kg/s. What constant $F$ makes the settled flow equal to the request?
    answer: F
    unit: V/(kg/s)
    hints:
      - You want the DC gain of your fraction to be 1.
    solution: |
      The DC gain has to be 1, so $(C + F)\,G(0) = 1 + C\,G(0)$. The $C\,G(0)$ is on both sides and drops out, which leaves $F\,G(0) = 1$:

      $$F = \frac{1}{ {{K}} } \approx {{F:3}}\ \text{volts per kg/s}$$

      That's the voltage the valve needs anyway, and the controller's gain doesn't come into it.
  - ask: |
      A year later the valve has worn, and passes ${{p}}\%$ less at any voltage. Nobody changes $C$ or $F$. By what percentage does the flow now fall short of the request?
    answer: short
    unit: "%"
    tolerance: 0.04
    hints:
      - Put the worn valve's gain into your fraction, and keep the $F$ you chose for the new one.
    solution: |
      The valve's gain is now ${{K}} \times (1 - {{p}}/100) = {{Kw}}$, so $C\,G(0) = {{Kp}} \times {{Kw}} = {{Lw}}$ and

      $$\frac{Y}{R} = \frac{({{Kp}} + {{F}}) \times {{Kw}} }{1 + {{Lw}} } \approx {{yr}}$$

      The flow is ${{short:3}}\%$ short. With $F$ alone it would be short by the full ${{p}}\%$, and the loop has taken care of the rest. Valves are often run like this, with a good guess doing most of the work and the feedback cleaning up after it.
```

## Sensitivity and disturbances

Everything the feedback lesson found should be inside $T$ and $S$, so let's look. There we put proportional control, a constant $K_p$, around the first-order plant $\tau\dot y + y = Ku$, whose transfer function is $K/(\tau s + 1)$. So $L = KK_p/(\tau s + 1)$, and multiplying the top and bottom of $L/(1 + L)$ by $\tau s + 1$ closes the loop:

$$T = \frac{KK_p}{\tau s + 1 + KK_p}$$

Its one pole, at $s = -(1 + KK_p)/\tau$, is a decay with time constant $\tau/(1 + KK_p)$, and its DC gain is $T(0) = KK_p/(1 + KK_p)$. Those are the feedback lesson's $\tau_{\text{cl}} = \tau/(1 + L_0)$ and $y_\infty = \frac{L_0}{1 + L_0}\,r$, with $L_0 = KK_p$, and a paragraph of differential equations has become one line.

The rest belongs to $S = 1/(1 + L)$, the factor $1/(1 + L_0)$ that kept turning up there in our favor, now as a function of $s$. A steady disturbance $d$ was cut down to $d/(1 + L_0)$, and a small fractional error $\delta K/K$ in the plant's gain reached the output divided by $1 + L_0$. Redo that second calculation with $L(s)$ in place of $L_0$ and you get $\delta T/T = S\,\delta G/G$. That's where the sensitivity gets its name: it says how much the loop cares that the plant isn't quite the one we designed for. A disturbance $D$ added straight to the output is cut down the same way, since then $Y = LE + D$, and the elimination we did for $T$ gives $Y = TR + SD$.

In the standard loop, though, the disturbance comes in at the plant's input, added to the controller's command. That's where a crooked engine or a gust acts on a rocket, adding a torque alongside the one the gimbal makes. Ask for nothing, $R = 0$, so the disturbance alone drives the loop, and the error is then $-Y$.

:::think
What does the controller command, and what does the plant receive? Go around the loop once and find how much of the disturbance gets through to the output.

```formula
lhs: \frac{Y}{D}
answer: G / (1 + C * G)
vars: [G, C]
catch:
  - answer: 1 / (1 + C * G)
    say: That's for a disturbance added at the output. This one has to go through a box first.
  - answer: C * G / (1 + C * G)
    say: The disturbance comes in after the controller. Which boxes lie between it and the output?
  - answer: G / (1 - C * G)
    say: Check the sign of the controller's command. The error is minus the output here.
```

---

The controller commands $U = -CY$, and the plant receives $U + D$. Collect the terms in $Y$:

$$Y = G\,(D - CY) \quad\Longrightarrow\quad Y(1 + CG) = G\,D \quad\Longrightarrow\quad Y = \frac{G}{1 + L}\,D = G\,S\,D$$
:::

So a disturbance at the plant input reaches the output through $GS$: the plant's own response to the push, cut down by the sensitivity.

Last, the sensor. If it has a transfer function $H(s)$ of its own, what comes back is $HY$, the error is $E = R - HY$, and the same algebra gives

$$\frac{Y}{R} = \frac{CG}{1 + CGH}$$

On top is still the forward path. Underneath, the loop gain is the product of everything a signal meets on its way around, sensor included, however many boxes the loop has.

```problem
id: finish-the-regulator
level: 1
params:
  K: {range: [1.5, 4], step: 0.5}
  Kp: {range: [2, 6], step: 1}
  H: {choice: [0.2, 0.25, 0.4, 0.5]}
  P: {range: [3, 12], step: 1}
  tau: {range: [2, 8], step: 1}
derived:
  A: K * Kp
  L0: A * H
  one: 1 + L0
  ratio: A / one
  V: P / ratio
  naive: P * H
require: [V < 9.5, V > 1, L0 < 8]
prompt: |
  This one is half done, and you finish it.

  A loop keeps the gas pressure in a propellant tank. The valve and the tank together turn a voltage into a pressure as $\dfrac{ {{K}} }{ {{tau}}s + 1}$, in bar per volt. A transducer on the tank gives ${{H}}$ volts for every bar. The controller takes the request, which is also a voltage, subtracts the transducer's voltage, and multiplies the difference by ${{Kp}}$.

  **First,** the path from the request to the pressure. Boxes in series multiply:

  $$CG = {{Kp}} \times \frac{ {{K}} }{ {{tau}}s + 1} = \frac{ {{A}} }{ {{tau}}s + 1}$$

  **Second,** one trip around the loop goes through the transducer as well:

  $$CGH = \frac{ {{L0}} }{ {{tau}}s + 1}$$

  **Third,** close the loop and let everything settle. What request, in volts, holds the tank at ${{P}}\,\text{bar}$?
answer: V
unit: V
hints:
  - With a sensor in the loop, $Y/R = CG/(1 + CGH)$.
  - Settled means $s = 0$.
solution: |
  With a sensor on the return path the closed loop is $CG/(1 + CGH)$, and once everything has settled we only need it at $s = 0$, where the lag has dropped out:

  $$\frac{Y}{R} = \frac{ {{A}} }{1 + {{L0}} } \approx {{ratio}}\,\text{bar per volt}$$

  For ${{P}}\,\text{bar}$ that takes ${{P}}/{{ratio}} \approx {{V:3}}\,\text{V}$.

  If you'd asked for the voltage the transducer gives at ${{P}}\,\text{bar}$, which is ${{naive}}\,\text{V}$, the pressure would have settled low. That's the error a proportional loop always leaves, and here the extra voltage makes up for it.
```

## Closing the pitch loop

Now we can do the loop the lesson opened with, though to begin with I'll leave out the actuator.

:::example[Closing the test rocket's pitch loop]
The test rocket in vacuum has $G = \mu_c/s^2$ with $\mu_c = 10\,\text{s}^{-2}$. The controller is PD, $C = K_p + K_d s$, with $K_p = 0.9$ and $K_d = 0.42\,\text{s}$ (gimbal radians per radian of pitch error, and per rad/s of pitch rate). Find $T(s)$ and the closed-loop poles, ignoring the actuator.

---

Ignoring the actuator means pretending the engine goes where it's told the instant it's told. Its time constant is 16 ms, and the pitch response we're about to find takes a second or two to settle, so that's a fair first cut. [The next lesson](lesson:stability-poles) puts the lag back and finds out what it costs.

We want one fraction for a ring of boxes, so the order of work is always the same: multiply the boxes into the loop gain, and then close it. The loop gain is the controller times the plant:

$$L = CG = \frac{\mu_c(K_d s + K_p)}{s^2}$$

To close the loop, put that into $L/(1 + L)$ and clear the fractions by multiplying the top and bottom by $s^2$:

$$T(s) = \frac{\mu_c(K_d s + K_p)}{s^2 + \mu_c K_d\, s + \mu_c K_p} = \frac{4.2\,s + 9}{s^2 + 4.2\,s + 9}$$

with $\mu_c K_d = 10 \times 0.42 = 4.2$ and $\mu_c K_p = 10 \times 0.9 = 9$.

The denominator has the form of the standard second-order system from [second-order differential equations](lesson:second-order-odes), $s^2 + 2\zeta\omega_n s + \omega_n^2$. Matching the constant terms gives $\omega_n^2 = 9$, so $\omega_n = 3\,\text{rad/s}$, and matching the terms in $s$ gives $2\zeta\omega_n = 4.2$, so the [[damping-ratio]] is $\zeta = 4.2/(2 \times 3) = 0.7$. That's a well-damped response. The poles themselves come from the quadratic formula:

$$s = \frac{-4.2 \pm \sqrt{4.2^2 - 4 \times 9}}{2} = -2.1 \pm j\,\frac{\sqrt{18.36}}{2} = -2.1 \pm 2.14j$$

So a pitch disturbance dies away as $e^{-2.1t}$ while it swings at 2.14 rad/s.

The DC gain is $T(0) = 9/9 = 1$. A constant pitch command is followed exactly, which is not what the car did, and the next section shows why.

The numerator has a [[zero]], at $s = -9/4.2 \approx -2.1$. It comes from the controller's $K_d s + K_p$, and because it sits so close to the poles it adds a good deal of overshoot: a unit step overshoots by about 21%, against the 5% that $\zeta = 0.7$ alone would give.

Notice that the gains only ever appear multiplied by $\mu_c$, as $\mu_c K_p$ and $\mu_c K_d$. So if $\mu_c$ changes, the poles move, and $\mu_c = Fl_{cg}/I$ does change: the moment of inertia falls as the vehicle burns propellant, and the thrust falls whenever the engine throttles down. That's the broom that gets lighter while you balance it, and [PID control](lesson:pid-control) takes it up.
:::

```problem
id: pd-pitch-poles
level: 2
params:
  muc: {choice: [6, 8, 10, 12]}
  wn: {range: [2, 5], step: 0.5}
  zeta: {range: [0.5, 0.9], step: 0.1}
derived:
  Kp: wn^2 / muc
  Kd: 2 * zeta * wn / muc
  wnchk: sqrt(muc * Kp)
prompts:
  - |
    A rocket's pitch obeys $G(s) = \mu_c/s^2$ with $\mu_c = {{muc}}\,\text{s}^{-2}$, under PD control $C = K_p + K_d s$ with $K_p = {{Kp:3}}$ and $K_d = {{Kd:3}}\,\text{s}$. What is the closed-loop damping ratio $\zeta$?
answer: zeta
tolerance: 0.03
hints:
  - The closed-loop poles are the roots of $1 + L = 0$. Multiply it through by $s^2$.
  - Match $s^2 + \mu_c K_d s + \mu_c K_p$ to $s^2 + 2\zeta\omega_n s + \omega_n^2$.
solution: |
  The closed-loop poles are the roots of $1 + L = 0$, with $L = \mu_c(K_p + K_d s)/s^2$. Multiplying through by $s^2$ clears the fraction:

  $$s^2 + \mu_c K_d\, s + \mu_c K_p = 0$$

  Now match it to the standard form $s^2 + 2\zeta\omega_n s + \omega_n^2$, one coefficient at a time. The constant terms give $\omega_n^2 = \mu_c K_p = {{muc}} \times {{Kp:3}}$, so $\omega_n = {{wnchk:2}}\,\text{rad/s}$. The terms in $s$ give $2\zeta\omega_n = \mu_c K_d = {{muc}} \times {{Kd:3}}$, and dividing by $2\omega_n$,

  $$\zeta = \frac{\mu_c K_d}{2\omega_n} = {{zeta:2}}$$
```

```problem
id: weak-rate-path
level: 3
cases:
  - {kf: 1, ok: 1, muc: 5, verdict: "So all of it is there, to within the accuracy of the record. The rate path is healthy, and it's the thrust that's low."}
  - {kf: 1, ok: 1, muc: 6, verdict: "So all of it is there, to within the accuracy of the record. The rate path is healthy, and it's the thrust that's low."}
  - {kf: 0.55, ok: 0, muc: 9, verdict: "The thrust can't explain that. I'd look for a wrong scale factor on the rate gyro."}
  - {kf: 0.65, ok: 0, muc: 11, verdict: "The thrust can't explain that. I'd look for a wrong scale factor on the rate gyro."}
  - {kf: 0.5, ok: 0, muc: 8, verdict: "The thrust can't explain that. I'd look for a wrong scale factor on the rate gyro."}
params:
  Kp: {range: [0.8, 1.2], step: 0.05}
  Kd: {range: [0.32, 0.44], step: 0.02}
  A1: {range: [4, 7], step: 0.5}
derived:
  sg0: muc * Kd * kf / 2
  wd0: sqrt(muc * Kp - sg0^2)
  th: round(pi / wd0, 2)
  A2: round(A1 * exp(-sg0 * pi / wd0), 2)
  lr: ln(A1 / A2)
  sg: lr / th
  wd: pi / th
  wn2: sg^2 + wd^2
  mu: wn2 / Kp
  Kdr: 2 * sg / mu
  raw: 100 * Kdr / Kd
  pc: if(ok == 1, 100, raw)
prompt: |
  A small rocket's pitch obeys $\ddot\theta = \mu_c\,\delta$, and a PD controller sets the gimbal angle, $\delta = -K_p\theta - K_d\dot\theta$, with $K_p = {{Kp}}$ and $K_d = {{Kd}}\,\text{s}$. The actuator is quick enough to ignore.

  On a hover test a gust knocked it, and once the gust had passed it rang more than anyone expected. The record shows a peak of ${{A1:.2f}}^\circ$ to one side, and ${{th:.2f}}\,\text{s}$ later a peak of ${{A2:.2f}}^\circ$ to the other.

  Two explanations are going around. The engine may have been giving less thrust than planned, which makes $\mu_c$ smaller. Or the rate gyro's signal is being scaled wrongly, so that only part of $K_d$ is at work. The $K_p$ path has been checked. What percentage of $K_d$ was really there? (If it was all there, answer 100.)
answer: pc
unit: "%"
abs: 4
hints:
  - You don't know $\mu_c$ either. How many numbers does the record give you?
  - The time between the peaks gives the frequency of the ringing, and the ratio of the peaks gives the rate of decay. Together they fix both coefficients of the characteristic equation.
solution: |
  Both faults would make the rocket ring more, so the ringing by itself settles nothing. There are two unknowns, $\mu_c$ and the $K_d$ really at work. The characteristic equation has two coefficients, and the record gives us both:

  $$s^2 + \mu_c K_d\,s + \mu_c K_p = 0, \qquad s = -\sigma \pm j\omega_d$$

  The two peaks are half a period apart, so $\omega_d = \pi/{{th:.2f}} \approx {{wd}}\,\text{rad/s}$. In that time the envelope $e^{-\sigma t}$ took the swing from ${{A1:.2f}}$ to ${{A2:.2f}}$ degrees, so

  $$\sigma = \frac{\ln({{A1:.2f}}/{{A2:.2f}})}{ {{th:.2f}} } \approx {{sg}}\,\text{s}^{-1}$$

  The constant term is the product of the roots, $\sigma^2 + \omega_d^2 \approx {{wn2}}\,\text{s}^{-2}$, and it has only $K_p$ in it, which we trust. So $\mu_c = {{wn2}}/{{Kp}} \approx {{mu}}\,\text{s}^{-2}$.

  The term in $s$ is $2\sigma = \mu_c K_d$, and that gives the $K_d$ at work:

  $$K_d = \frac{2 \times {{sg}} }{ {{mu}} } \approx {{Kdr:3}}\,\text{s}$$

  against the ${{Kd}}\,\text{s}$ in the software, which is ${{raw:3}}\%$ of it. {{verdict}}
```

```problem
id: one-knob
level: 3
params:
  tau: {range: [20, 100], step: 5}
  f: {range: [0.6, 1.5], step: 0.05}
  K: {range: [2, 6], step: 0.5}
derived:
  best: 2 * tau * ln(20)
  tr: round(best * f, -1)
  spare: tr - best
  dt: 2 * tau
require: abs(spare) > 0.13 * best
prompt: |
  A supplier offers a heater controller with a single knob on it. It adds up the error, $u = K_i\int e\,dt$, and the knob sets $K_i$. "It leaves no steady error," the brochure says, and that's true.

  Your thermal test plate obeys $\tau\dot y + y = Ku$, with $\tau = {{tau}}\,\text{s}$ and $K = {{K}}\,^\circ\text{C}$ per unit of $u$. After any upset, the transient has to be down to 5% within ${{tr:int}}\,\text{s}$. Go by the envelope of the slowest part, $e^{-\sigma t}$, where $-\sigma$ is the real part of the pole nearest the imaginary axis.

  You can turn the knob wherever you like. How many seconds do you have to spare at its best setting? Make it negative if there's no setting that does it.
answer: spare
unit: s
tolerance: 0.04
hints:
  - Close the loop with $C = K_i/s$ and look at the characteristic equation. Which of its coefficients does the knob change?
  - What happens to the real part of the roots once they've become a complex pair?
solution: |
  How fast a transient dies is up to the closed loop's poles, so close the loop. The controller is $K_i/s$ and the plate is $K/(\tau s + 1)$, and $1 + CG = 0$ becomes

  $$\tau s^2 + s + K K_i = 0 \qquad\Longrightarrow\qquad s = \frac{-1 \pm \sqrt{1 - 4\tau K K_i}}{2\tau}$$

  The knob is only in the constant term. Turned low, it gives two real roots, and the slower one lies close to zero. Turn it up and they move together until they meet at $-1/(2\tau)$. Turn it further and they become a pair whose real part *stays* at $-1/(2\tau)$, and all the extra gain does is make it swing faster. So the best the knob can do is $\sigma = 1/(2\tau)$, whatever $K$ is, and the envelope gets down to 5% in

  $$t = \frac{\ln 20}{\sigma} = 2 \times {{tau}} \times \ln 20 \approx {{best:4}}\,\text{s}$$

  You're allowed ${{tr:int}}\,\text{s}$, so there's ${{spare:3}}\,\text{s}$ to spare. If that's negative, no amount of turning will help, and you need a controller with a proportional term beside the integral. That one adds to the coefficient of $s$, which is where the decay comes from.
```

## Steady state without solving: the final value theorem

Often all we want is where the output ends up. We could find $y(t)$ in full and let $t$ run off to infinity, but most of that work would go into the parts of the response that die away. The [[final-value-theorem]] goes straight to the end:

$$\lim_{t\to\infty} y(t) = \lim_{s \to 0} s\,Y(s) \qquad \text{provided } y \text{ actually settles.}$$

It comes out of the derivative rule. Write the transform of $\dot y$ two ways, as the integral that defines it and as the rule gives it:

$$\int_0^\infty \dot y\,e^{-st}\,dt = sY(s) - y(0)$$

Now let $s$ go to zero on both sides. On the left the factor $e^{-st}$ goes to 1, so what's left is the integral of a derivative, which is just the total change, $y(\infty) - y(0)$. On the right we get whatever $sY(s)$ goes to, minus the same $y(0)$:

$$y(\infty) - y(0) = \lim_{s\to 0} sY(s) - y(0)$$

The $y(0)$ cancels, and what's left is the theorem. I've slipped something past you, though: letting $s$ go to zero inside the integral only makes sense if there's a $y(\infty)$ to arrive at. That's what the proviso is for, and the warning below shows what happens without it.

For a unit step command the request is $R = 1/s$, the transform of a step from [the Laplace table](lesson:laplace-transform). The error is the sensitivity times the request, $E = S\,R$.

:::think
Put that into the theorem, $e_\infty = \lim_{s\to0} s\,E(s)$. How much of the step is still missing once the loop has settled?

```formula
lhs: e_\infty
answer: 1 / (1 + L0)
vars: [L0]
symbols: {L0: L(0)}
catch:
  - answer: L0 / (1 + L0)
    say: That's how far the output gets. We want what's missing.
  - answer: 1 / L0
    say: That's close when the loop gain is large, but the 1 underneath counts too.
```

---

$$e_\infty = \lim_{s\to 0} s \cdot \frac{1}{1 + L(s)} \cdot \frac1s = \frac{1}{1 + L(0)}$$

The two factors of $s$ cancel, and what's left is the sensitivity at $s = 0$.
:::

This is the error the car was left with in the feedback lesson, $r/(1 + L_0)$ for a step of size $r$, and now we can see what $L_0$ was all along: the DC gain of the loop, $L(0)$.

:::think
Now the question from the start. The rocket's PD loop has $L = \mu_c(K_d s + K_p)/s^2$. What step error does it leave? And the car stopped short because its controller only pushes while there's an error. Why doesn't that argument work for the rocket?

---

At $s = 0$ the $s^2$ underneath makes $L(0)$ infinite, so $e_\infty = 1/(1 + \infty) = 0$. The rocket doesn't stop short: it holds the commanded pitch exactly, the $T(0) = 1$ of the worked example.

The argument breaks because the two plants need different things to stay put. The car needs throttle to hold its speed against drag, and a proportional controller gives throttle only while there's an error, so some error has to remain. The rocket, once it's at the right pitch and has stopped turning, needs no gimbal at all, because nothing in vacuum turns it any further. So the controller can rest at zero command with zero error, and it's the rocket's own double integrator, the $1/s^2$, that allows it.
:::

None of that was special to the rocket. Any integrator in the loop gain makes $L(0)$ infinite and the step error zero, whether it sits in the plant, as here, or in the controller, where it's called [[integral-action|integral action]]. For a push the rocket didn't ask for, though, it matters where the integrator sits, as one of the problems in this lesson's practice shows.

:::warning[Check stability first]
The theorem assumes the limit exists, and it will hand you a number whether it does or not. Take $Y = \dfrac{1}{s(s - 2)}$. Then $sY = 1/(s - 2)$, which is $-\tfrac12$ at $s = 0$, yet partial fractions give $y(t) = \tfrac12(e^{2t} - 1)$, which grows without bound. Use the theorem only when every pole of $sY(s)$ lies in the left half-plane, and how to check that is the subject of [the next lesson](lesson:stability-poles).
:::

```problem
id: step-error-fvt
level: 2
params:
  K: {range: [2, 40], step: 1}
  z: {range: [1, 5], step: 0.5}
  p1: {range: [1, 4], step: 0.5}
  p2: {range: [5, 12], step: 1}
derived:
  L0: K * z / (p1 * p2)
  ess: 1 / (1 + L0)
  pct: 100 * ess
prompt: |
  A unity-feedback loop has $L(s) = \dfrac{ {{K}}\,(s + {{z}})}{(s + {{p1}})(s + {{p2}})}$, and the closed loop is stable. It is commanded with a unit step. What steady-state error remains, as a percentage of the step?
answer: pct
unit: "%"
hints:
  - The error is $E = R/(1 + L)$ with $R = 1/s$. Apply the final value theorem.
solution: |
  The error is $E = R/(1 + L)$ with $R = 1/s$, and the loop is stable, so the final value theorem applies and gives $e_\infty = 1/(1 + L(0))$. All we need is the loop's DC gain, which means putting $s = 0$:

  $$L(0) = \frac{ {{K}} \times {{z}} }{ {{p1}} \times {{p2}} } = {{L0}}$$

  $$e_\infty = \frac{1}{1 + {{L0}} } \approx {{ess:3}} = {{pct:3}}\,\%$$

  The loop has no integrator, so $L(0)$ is finite and some error is left. Integral action would remove it.
```

```problem
id: misalignment-offset
level: 3
params:
  dd: {range: [0.2, 1], step: 0.1}
  Kp: {range: [0.5, 2.5], step: 0.1}
  Kd: {range: [0.2, 0.8], step: 0.05}
derived:
  th: dd / Kp
prompt: |
  The test rocket's engine is mounted slightly crooked: its thrust acts as if the gimbal were deflected an extra ${{dd}}^\circ$, a constant disturbance $d$ at the plant input. The pitch obeys $\Theta = \dfrac{\mu_c}{s^2}(\Delta + D)$ with $\mu_c = 10\,\text{s}^{-2}$, and the PD controller $\Delta = -(K_p + K_d s)\,\Theta$ holds a pitch command of zero, with $K_p = {{Kp}}$ and $K_d = {{Kd}}\,\text{s}$. Where does the pitch settle, in degrees?
answer: th
unit: °
hints:
  - Find $\Theta/D$ by eliminating $\Delta$. It comes out as $\dfrac{\mu_c}{s^2 + \mu_c K_d s + \mu_c K_p}$.
  - A constant disturbance is $D = d/s$. Then apply the final value theorem, which is safe here because all the coefficients of that quadratic are positive, so the loop is stable.
solution: |
  First eliminate $\Delta$. Put the controller into the plant and multiply both sides by $s^2$, which gives $s^2\Theta = \mu_c\big(D - (K_p + K_d s)\Theta\big)$. Gather the terms in $\Theta$ on the left and divide:

  $$\frac{\Theta}{D} = \frac{\mu_c}{s^2 + \mu_c K_d s + \mu_c K_p}$$

  A constant disturbance is a step of size $d$, so $D = d/s$, and the final value theorem gives

  $$\theta_\infty = \lim_{s \to 0} s \cdot \frac{\mu_c}{s^2 + \mu_c K_d s + \mu_c K_p} \cdot \frac{d}{s} = \frac{d}{K_p} = \frac{ {{dd}} }{ {{Kp}} } = {{th:3}}^\circ$$

  So the rocket leans, and it settles where the proportional term of the controller exactly cancels the misalignment, $K_p\theta = d$. ($K_d$ has dropped out, because the derivative term only acts while the pitch is changing.) Here's why this loop, which follows a pitch command exactly, can't shake off a push. To hold still the rocket needs zero net input, so the gimbal has to sit at $-d$, and a PD controller only holds the gimbal away from zero while there's a pitch error to hold it there. The double integrator doesn't help, because it lies in the plant, *after* the point where the disturbance comes in. Only an integrator in the controller would.
```

```problem
id: fvt-misuse
type: self
level: 2
prompt: |
  A colleague computes the step response of a loop as $Y(s) = \dfrac{6}{s\,(s^2 - s + 6)}$, applies the final value theorem and reports that the output settles at 1. Is that right? Explain in two or three sentences.
rubric:
  - The final value theorem is valid only if $y(t)$ settles, i.e. every pole of $sY(s)$ is in the left half-plane
  - Here $s^2 - s + 6$ has roots with real part $+\tfrac12$, so the response is a growing oscillation
  - The "1" is meaningless; the loop is unstable
solution: |
  No. The theorem only holds when the output has a limit to settle to, and that needs every pole of $sY(s) = 6/(s^2 - s + 6)$ in the left half-plane. The quadratic formula puts those poles at $s = \tfrac12 \pm j\tfrac{\sqrt{23}}{2}$, with a positive real part, so they're in the right half-plane, and the output is an oscillation inside an envelope that grows as $e^{t/2}$. The formula hands back 1 regardless, which is exactly why stability has to be checked first.
```

```problem
id: shim-or-gain
level: 3
cases:
  - {need: 1, verdict: "So the gain can't do it alone, and the mechanics have to shim the engine mount until no more than that much crookedness is left."}
  - {need: 0, verdict: "So the gain can do it, and the engine can stay as it is."}
params:
  muc: {choice: [8, 9, 10, 11, 12]}
  Kd: {range: [0.3, 0.44], step: 0.02}
  X: {choice: [0.2, 0.25, 0.3, 0.4, 0.5]}
  dd: {range: [0.2, 0.8], step: 0.05}
derived:
  Kpm: muc * Kd^2
  Kneed: dd / X
  can: X * Kpm
  raw: dd - can
  left: need * raw
require: [raw * (2 * need - 1) > 0.05, Kneed > 0.9]
prompt: |
  A rocket's pitch obeys $\ddot\theta = \mu_c\,(\delta + d)$ with $\mu_c = {{muc}}\,\text{s}^{-2}$. Here $\delta$ is the gimbal angle and $d$ is a steady offset, because the engine has been mounted ${{dd}}^\circ$ crooked. A PD controller holds the vehicle upright. Its derivative gain is ${{Kd}}\,\text{s}$, and it can't go any higher because the rate signal is noisy.

  The customer allows a steady lean of at most ${{X}}^\circ$, and you won't fly with a damping ratio under 0.5. The programmer says to raise $K_p$ until the lean is small enough. The mechanics say the engine mount will have to be shimmed. How many degrees of the misalignment do the mechanics have to take out? (Answer 0 if the gain can do it alone.)
answer: left
unit: °
abs: 0.02
hints:
  - Work out how the steady lean depends on $K_p$. Then ask what else $K_p$ changes.
  - The characteristic equation gives $\zeta$ in terms of $K_p$ and $K_d$, and so the largest $K_p$ you can use.
solution: |
  Raising $K_p$ helps the lean and hurts the damping, so there are two limits on it, and the question is whether they leave any room.

  The lean first. The disturbance reaches the pitch through $\dfrac{\mu_c}{s^2 + \mu_c K_d s + \mu_c K_p}$, and at $s = 0$ that's $1/K_p$. So a crookedness $d$ leaves a lean of $d/K_p$, and to hold ${{X}}^\circ$ with the engine as it is you'd need

  $$K_p \ge \frac{ {{dd}} }{ {{X}} } = {{Kneed:3}}$$

  Now the damping. From the same denominator $\omega_n^2 = \mu_c K_p$ and $2\zeta\omega_n = \mu_c K_d$. With $\zeta = 0.5$ the second one says $\omega_n = \mu_c K_d$, and putting that into the first,

  $$K_p = \mu_c K_d^2 = {{muc}} \times {{Kd}}^2 \approx {{Kpm:3}}$$

  is the most you can have. With that much, the loop can hold ${{X}}^\circ$ against a crookedness of ${{X}} \times {{Kpm:3}} \approx {{can:3}}^\circ$, and the engine is off by ${{dd}}^\circ$. The part left for the mechanics is ${{left:.2f}}^\circ$. {{verdict}}

  An integrator in the controller would take the lean out whatever $K_p$ is, and that's in [PID control](lesson:pid-control).
```

```problem
id: gimbal-chase
level: 3
params:
  w: {range: [8, 20], step: 1}
  X: {range: [0.2, 0.8], step: 0.05}
  z: {choice: [0.6, 0.7, 0.8]}
derived:
  Kmin: w / X
  tm: 1 / (4 * z^2 * Kmin)
  tms: 1000 * tm
prompt: |
  An electric motor swings a rocket engine on its gimbal. Given a voltage $V$, it moves the engine as

  $$\tau\,\ddot\delta + \dot\delta = k V$$

  so with a steady voltage it settles at a steady *rate*, after a time of about $\tau$. A drive amplifier compares the angle with the command and applies $V = K_a(\delta_{\text{cmd}} - \delta)$. Write $K$ for the product $kK_a$.
steps:
  - ask: |
      Starting from rest, what's the transfer function from the command to the angle?
    lhs: \frac{\delta}{\delta_{\text{cmd}}}
    answer: K / (tau * s^2 + s + K)
    vars: [K, tau, s]
    symbols: {tau: \tau}
    catch:
      - {answer: K / (tau * s^2 + s), say: "That's with the loop open. The amplifier also subtracts the angle it measures."}
      - {answer: K / (tau * s^2 + K), say: "The rate term of the motor's equation has gone missing."}
      - {answer: K / (tau * s + 1 + K), say: "Look at the motor's equation again. Its lowest term is a rate, and not the angle itself."}
    hints:
      - Transform the motor's equation, put in the amplifier's voltage, and gather the terms in $\delta$.
    solution: |
      From rest, each derivative is a factor of $s$, so the motor obeys $(\tau s^2 + s)\,\delta = kV$. Put in the voltage, $(\tau s^2 + s)\,\delta = K(\delta_{\text{cmd}} - \delta)$, and gather the terms in $\delta$:

      $$\frac{\delta}{\delta_{\text{cmd}}} = \frac{K}{\tau s^2 + s + K}$$

      At $s = 0$ that's 1, so the engine ends up exactly where it's told.
  - ask: |
      It ends up there if the command holds still. During a maneuver the command moves steadily, $\delta_{\text{cmd}} = w\,t$. How far behind it does the engine settle?
    lhs: \delta_{\text{cmd}} - \delta
    answer: w / K
    vars: [w, K]
    catch:
      - {answer: w / (1 + K), say: "That's the rule for a step into a loop with a finite DC gain. This command is a ramp, and the motor has an integrator in it."}
      - {answer: K / w, say: "Try it: a faster sweep should leave the engine further behind."}
    hints:
      - The transform of a ramp $wt$ is $w/s^2$. Find the error's transform and use the final value theorem.
    solution: |
      The error is the command times $1 - \dfrac{K}{\tau s^2 + s + K} = \dfrac{\tau s^2 + s}{\tau s^2 + s + K}$, and a ramp transforms to $w/s^2$. The final value theorem gives

      $$\lim_{s\to0}\, s \cdot \frac{s(\tau s + 1)}{\tau s^2 + s + K}\cdot\frac{w}{s^2} = \frac{w}{K}$$

      That can be seen without any transform. To move at the rate $w$ the motor needs a voltage, and the amplifier only gives one while the engine is behind.
  - ask: |
      The guidance team sweeps the engine at up to ${{w}}^\circ/\text{s}$ and wants it never to settle more than ${{X}}^\circ$ behind. You want a damping ratio of at least ${{z}}$ from this loop. What's the longest motor time constant $\tau$ you can accept, in milliseconds?
    answer: tms
    unit: ms
    tolerance: 0.03
    hints:
      - The lag sets the smallest $K$ you can use.
      - Divide the characteristic equation by $\tau$ and compare it with $s^2 + 2\zeta\omega_n s + \omega_n^2$.
    solution: |
      The lag sets a floor under the gain, $K \ge {{w}}/{{X}} = {{Kmin}}\,\text{s}^{-1}$. The damping sets a ceiling on it. Divide the characteristic equation by $\tau$ and compare it with the standard form:

      $$s^2 + \frac{s}{\tau} + \frac{K}{\tau} = 0 \qquad\Longrightarrow\qquad \omega_n^2 = \frac{K}{\tau}, \quad 2\zeta\omega_n = \frac1\tau$$

      Square the second and put in the first, and $4\zeta^2 K\tau = 1$. The motor has to be quick enough for the ceiling to clear the floor:

      $$\tau \le \frac{1}{4\zeta^2 K} = \frac{1}{4 \times {{z}}^2 \times {{Kmin}} } \approx {{tm:3}}\,\text{s} = {{tms:3}}\,\text{ms}$$

      That's a number you can put in the order for the motor.
```

```problem
id: two-integrators
type: self
level: 3
prompt: |
  The test rocket holds its pitch with PD control, $K_p = 0.9$ and $K_d = 0.42\,\text{s}$, and the plant is $\mu_c/s^2$. Before a flight the inspectors report two small faults. The engine is mounted $0.5^\circ$ crooked, and the pitch sensor reads $0.3^\circ$ too high.

  A colleague writes: "Neither one matters. There are two integrators in the loop, so $L(0)$ is infinite, and the steady-state error is $1/(1 + L(0)) = 0$."

  Write your reply. Say what each fault does to the pitch the rocket settles at, with numbers, and what you'd do about each.
rubric:
  - The zero is right for a step in the pitch command, and it's the gap between the command and the reading, so it says nothing about a push on the engine or about a reading that's wrong
  - The crooked engine pushes at the plant's input, ahead of both integrators, and leaves a lean of 0.5/0.9, about 0.56°
  - The sensor's 0.3° goes straight into the pitch, because the loop makes the reading right, and no choice of gains changes that
  - A sensible remedy for each, such as shims or an integral term for the engine, and calibration or a better sensor for the reading
solution: |
  Your zero is right for a step in the pitch *command*, and it's the gap between the command and the *reading*. A push on the engine isn't a command, and a loop can't tell that its reading is wrong.

  The crooked engine pushes at the input of the plant. A push there reaches the pitch through $G/(1 + CG) = \mu_c/(s^2 + \mu_cK_ds + \mu_cK_p)$, which is $1/K_p$ at $s = 0$. So we'd settle $0.5/0.9 \approx 0.56^\circ$ off. The two integrators don't help, because they come after the place where the push gets in. To hold still, the gimbal has to stay at $-0.5^\circ$, and a PD controller only keeps it there while there's an error.

  The sensor is worse in one way. The loop brings the *reading* to zero, and it does that very well, so the rocket itself settles $0.3^\circ$ low. No gain changes that. Depending on their directions the two faults add up to about $0.86^\circ$ or partly cancel to about $0.26^\circ$, and I wouldn't count on the second.

  For the engine I'd shim the mount, or put an integral term in the controller, since an integrator ahead of the push does take it out. For the sensor there's nothing to be done inside the loop. I'd calibrate it against a level on the pad and subtract the offset.
```

:::recap
- With zero initial conditions, $d/dt \to s$ turns each linear differential equation into a transfer function. The DC gain $G(0)$ is the steady output per unit of constant input; an integrator $1/s$ has infinite DC gain.
- Boxes in series multiply, boxes in parallel add, and a unity-feedback loop with loop gain $L = CG$ closes into $T = L/(1+L)$. The error is $S\,R$, with $S = 1/(1+L)$.
- The closed-loop poles are the roots of $1 + L(s) = 0$. For PD control of $\mu_c/s^2$ the equation is $s^2 + \mu_c K_d s + \mu_c K_p = 0$.
- Final value theorem: $y(\infty) = \lim_{s\to0} sY(s)$, valid only for a response that settles. The step error is $1/(1 + L(0))$, which is zero if the loop contains an integrator.
:::
