---
id: transfer-functions
title: Transfer Functions and Block Diagrams
summary: The algebra of feedback, which closes any linear loop into a single fraction whose poles and zeros describe its behavior.
minutes: 36
prereqs:
  - feedback
  - laplace-transform
exercises:
  - laplace-transform
  - feedback
objectives:
  - Derive a transfer function from a differential equation
  - Reduce series, parallel and feedback connections
  - Compute closed-loop transfer functions, characteristic equations and DC gain
  - Use the final value theorem for steady-state error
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
prompts:
  - |
    A system obeys $\ddot y + a\,\dot y + b\,y = c\,u$. With zero initial conditions, write its transfer function $Y(s)/U(s)$ in terms of `s`, `a`, `b` and `c`.
  - |
    Take the Laplace transform of $\ddot y + a\dot y + by = cu$, with zero initial conditions, and write $G(s) = Y(s)/U(s)$ using `s`, `a`, `b` and `c`.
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
prompt: |
  A unity-feedback loop has the loop transfer function $L(s) = \dfrac{K}{s(s + a)}$. Write the closed-loop transfer function $T(s)$ as a single fraction, using `s`, `K` and `a`.
answer: K / (s^2 + a*s + K)
answerTex: \frac{K}{s^2 + as + K}
solution: |
  Start from $T = L/(1 + L)$, and clear the fraction inside $L$ by multiplying the top and the bottom by $s(s + a)$:

  $$T(s) = \frac{K}{s(s+a) + K} = \frac{K}{s^2 + as + K}$$

  So the characteristic equation is $s^2 + as + K = 0$. Set it beside the standard form $s^2 + 2\zeta\omega_n s + \omega_n^2$: raising the gain $K$ raises $\omega_n = \sqrt K$, while $2\zeta\omega_n = a$ stays fixed, so the damping falls.
```

## Sensitivity and disturbances

Everything the feedback lesson found should be inside $T$ and $S$, so let's look. There we put proportional control, a constant $K_p$, around the first-order plant $\tau\dot y + y = Ku$, whose transfer function is $K/(\tau s + 1)$. So $L = KK_p/(\tau s + 1)$, and multiplying the top and bottom of $L/(1 + L)$ by $\tau s + 1$ closes the loop:

$$T = \frac{KK_p}{\tau s + 1 + KK_p}$$

Its one pole, at $s = -(1 + KK_p)/\tau$, is a decay with time constant $\tau/(1 + KK_p)$, and its DC gain is $T(0) = KK_p/(1 + KK_p)$. Those are the feedback lesson's $\tau_{\text{cl}} = \tau/(1 + L_0)$ and $y_\infty = \frac{L_0}{1 + L_0}\,r$, with $L_0 = KK_p$, and a paragraph of differential equations has become one line.

The rest belongs to $S = 1/(1 + L)$, the factor $1/(1 + L_0)$ that kept turning up there in our favor, now as a function of $s$. A steady disturbance $d$ was cut down to $d/(1 + L_0)$, and a small fractional error $\delta K/K$ in the plant's gain reached the output divided by $1 + L_0$. Redo that second calculation with $L(s)$ in place of $L_0$ and you get $\delta T/T = S\,\delta G/G$. That's where the sensitivity gets its name: it says how much the loop cares that the plant isn't quite the one we designed for. A disturbance $D$ added straight to the output is cut down the same way, since then $Y = LE + D$, and the elimination we did for $T$ gives $Y = TR + SD$.

In the standard loop, though, the disturbance comes in at the plant's input, added to the controller's command. That's where a crooked engine or a gust acts on a rocket, adding a torque alongside the one the gimbal makes. Ask for nothing, $R = 0$, so the disturbance alone drives the loop. The error is then $-Y$, the controller commands $U = -CY$, and the plant receives $U + D$. Collect the terms in $Y$:

$$Y = G\,(D - CY) \quad\Longrightarrow\quad Y(1 + CG) = G\,D \quad\Longrightarrow\quad Y = \frac{G}{1 + L}\,D = G\,S\,D$$

So a disturbance at the plant input reaches the output through $GS$: the plant's own response to the push, cut down by the sensitivity.

Last, the sensor. If it has a transfer function $H(s)$ of its own, what comes back is $HY$, the error is $E = R - HY$, and the same algebra gives

$$\frac{Y}{R} = \frac{CG}{1 + CGH}$$

On top is still the forward path. Underneath, the loop gain is the product of everything a signal meets on its way around, sensor included, however many boxes the loop has.

## Closing the pitch loop

Now we can do the loop the lesson opened with, though to begin with I'll leave out the actuator.

:::example[Closing the test rocket's pitch loop]
The test rocket in vacuum has $G = \mu_c/s^2$ with $\mu_c = 10\,\text{s}^{-2}$. The controller is PD, $C = K_p + K_d s$, with $K_p = 0.9$ and $K_d = 0.42\,\text{s}$ (gimbal radians per radian of pitch error, and per rad/s of pitch rate). Find $T(s)$ and the closed-loop poles, ignoring the actuator.

---

Ignoring the actuator means pretending the engine goes where it's told the instant it's told. Its time constant is 16 ms, and the pitch response we're about to find takes a second or two to settle, so that's a fair first cut. [The next lesson](lesson:stability-poles) puts the lag back and finds out what it costs.

The loop gain is the controller times the plant:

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

## Steady state without solving: the final value theorem

Often all we want is where the output ends up. We could find $y(t)$ in full and let $t$ run off to infinity, but most of that work would go into the parts of the response that die away. The [[final-value-theorem]] goes straight to the end:

$$\lim_{t\to\infty} y(t) = \lim_{s \to 0} s\,Y(s) \qquad \text{provided } y \text{ actually settles.}$$

It comes out of the derivative rule. Write the transform of $\dot y$ two ways, as the integral that defines it and as the rule gives it:

$$\int_0^\infty \dot y\,e^{-st}\,dt = sY(s) - y(0)$$

Now let $s$ go to zero on both sides. On the left the factor $e^{-st}$ goes to 1, so what's left is the integral of a derivative, which is just the total change, $y(\infty) - y(0)$. On the right we get whatever $sY(s)$ goes to, minus the same $y(0)$:

$$y(\infty) - y(0) = \lim_{s\to 0} sY(s) - y(0)$$

The $y(0)$ cancels, and what's left is the theorem. I've slipped something past you, though: letting $s$ go to zero inside the integral only makes sense if there's a $y(\infty)$ to arrive at. That's what the proviso is for, and the warning below shows what happens without it.

For a unit step command the request is $R = 1/s$, the transform of a step from [the Laplace table](lesson:laplace-transform). The error is $E = S\,R$, so the theorem gives

$$e_\infty = \lim_{s\to 0} s \cdot \frac{1}{1 + L(s)} \cdot \frac1s = \frac{1}{1 + L(0)}$$

The two factors of $s$ cancel, and what's left is the sensitivity at $s = 0$. This is the error the car was left with in the feedback lesson, $r/(1 + L_0)$ for a step of size $r$, and now we can see what $L_0$ was all along: the DC gain of the loop, $L(0)$.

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

:::recap
- With zero initial conditions, $d/dt \to s$ turns each linear differential equation into a transfer function. The DC gain $G(0)$ is the steady output per unit of constant input; an integrator $1/s$ has infinite DC gain.
- Boxes in series multiply, boxes in parallel add, and a unity-feedback loop with loop gain $L = CG$ closes into $T = L/(1+L)$. The error is $S\,R$, with $S = 1/(1+L)$.
- The closed-loop poles are the roots of $1 + L(s) = 0$. For PD control of $\mu_c/s^2$ the equation is $s^2 + \mu_c K_d s + \mu_c K_p = 0$.
- Final value theorem: $y(\infty) = \lim_{s\to0} sY(s)$, valid only for a response that settles. The step error is $1/(1 + L(0))$, which is zero if the loop contains an integrator.
:::
