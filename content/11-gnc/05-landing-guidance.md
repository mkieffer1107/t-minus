---
id: landing-guidance
title: Landing Guidance Laws
summary: How the requirement to arrive at a point, at zero velocity, upright, becomes an acceleration command, through Apollo's polynomial guidance and its descendants.
minutes: 105
prereqs:
  - powered-descent
  - state-feedback
exercises:
  - powered-descent
  - rocket-equation
  - second-order-odes
objectives:
  - Derive a polynomial guidance law that meets position and velocity targets at a chosen time-to-go
  - Read the law as state feedback with gains that grow as time-to-go shrinks, and say when to stop updating it
  - Convert an acceleration command into thrust magnitude, throttle and tilt
  - Choose a time-to-go that the engine can fly, and check a landing against its limits (thrust bounds, pointing, glideslope)
practice:
  - finish-at-the-gate
  - as-long-as-you-dare
  - still-reach-the-ship
  - when-to-stop-listening
  - shortest-tgo
  - whose-clock-is-wrong
  - gains-that-stay-gentle
terms:
  - polynomial-guidance
  - time-to-go
  - glideslope-constraint
  - divert-maneuver
  - acceleration-command
  - terminal-constraints
notes: "a_cmd = 6 (r_t − r)/t_go² − (4 v + 2 v_t)/t_go − g (constant-jerk E-guidance form; derive in 1-D then
  state vector form). It is feedback on position and velocity with time-varying gains (callback). Widget
  polynomial-divert (built for this lesson): booster 1.5 km up at 200 m/s, divert and t_go sliders, planned
  vs. limit-enforced track."
---

When a Falcon 9 first stage lights its landing burn, it's four or five kilometers up, falling at about 300 m/s, and aiming for a deck roughly the size of a football field. It's never exactly where the plan said it would be. The wind has pushed it around on the way down, no engine performs exactly to its specification, and the navigation has errors of its own, so when the burn starts the stage may be tens of meters off to one side, sometimes more.

[The previous lesson](lesson:powered-descent) worked out when to light the engine for a straight vertical drop, and it never had to steer. Now we do. Again and again on the way down, the flight computer has to answer a sharper question: given where the vehicle is and how fast it's moving, which way should the engine push, and how hard, so that the vehicle arrives **at the pad, at zero velocity, at a chosen time**?

Apollo's lunar modules were guided down to the Moon by a version of the answer, and the simplest version fits on one line; we can derive it ourselves in about ten minutes. It leaves one number for us to choose, though, and gives no help in choosing it: how long the landing should take. That choice decides whether the engine can actually fly what the answer asks of it.

## Boundary conditions in, acceleration out

Let's start in one dimension, straight up and down, and add the other two afterward. The vehicle is at height $r$ with vertical velocity $v$, and it has to be at a target height $r_t$ with velocity $v_t$ in exactly $T$ seconds. That's four facts the path has to satisfy. Two are about now, and we can't change them. The other two are about the end, and they're what we want; they're called the [[terminal-constraints]].

What should the acceleration do in between? The obvious first try is to hold it constant at some value $a$. Then the velocity at the end is $v + aT$, and making that equal to $v_t$ settles the acceleration completely: $a = (v_t - v)/T$. But we still have to arrive at the right height, and there's nothing left to adjust. With that $a$, the height at the end comes out as $r + vT + \tfrac12 aT^2 = r + \tfrac12(v + v_t)\,T$, and it lands on $r_t$ only by luck. One free number can't meet two demands.

So let's give the acceleration two free numbers. The simplest way is to let it change at a steady rate, a straight line in time, with a constant jerk $j$ (jerk is the rate of change of acceleration):

$$a(\tau) = a_0 + j\,\tau, \qquad 0 \le \tau \le T$$

Here $\tau$ is time measured from now, so $a_0$ is the acceleration to apply at this moment, and $j$ says how it should change afterward. To get the position at the end we integrate twice. Each integration brings in a constant, and those are just the velocity and the position we have right now:

$$v(\tau) = v + a_0\tau + \tfrac12 j\tau^2, \qquad r(\tau) = r + v\tau + \tfrac12 a_0\tau^2 + \tfrac16 j\tau^3$$

:::think
Set $\tau = T$ in both and require $v(T) = v_t$ and $r(T) = r_t$. That gives two linear equations in two unknowns, $a_0$ and $j$. Eliminate $j$ and find $a_0$. (The jerk is easier to get out of the velocity equation than out of the other one.)

```formula
lhs: a_0
answer: 6 * (rt - r) / T^2 - (4 * v + 2 * vt) / T
vars: [r, v, rt, vt, T]
symbols: {rt: r_t, vt: v_t}
catch:
  - answer: (vt - v) / T
    say: That's the constant acceleration we tried first. It gets the speed right and leaves the position to luck.
  - answer: 2 * (rt - r - v * T) / T^2
    say: That's a constant acceleration that gets the position right. The velocity at the end has to come out right as well.
  - answer: 6 * (rt - r) / T^2 - (4 * v - 2 * vt) / T
    say: Nearly. Check the sign of the target velocity when you collect the terms.
  - answer: 6 * (rt - r) / T^2 - (8 * v - 2 * vt) / T
    say: Nearly. Check the sign when the velocity term crosses to the other side.
```

---

The velocity equation is the simpler one, so use it to get rid of the jerk. It says $v_t = v + a_0T + \tfrac12 jT^2$, or

$$\tfrac12 jT^2 = v_t - v - a_0T$$

In the position equation the jerk turns up as $\tfrac16 jT^3$, which is $T/3$ times the quantity we just found. Swap it in, and $a_0$ is the only unknown left:

$$r_t - r - vT = \tfrac12 a_0 T^2 + \tfrac{T}{3}(v_t - v - a_0T) = \tfrac12 a_0T^2 - \tfrac13 a_0T^2 + \tfrac{T}{3}(v_t - v)$$

The two $a_0$ terms combine, since $\tfrac12 - \tfrac13 = \tfrac16$:

$$r_t - r - vT = \tfrac16 a_0 T^2 + \tfrac{T}{3}(v_t - v)$$

Now multiply through by $6/T^2$ to get $a_0$ on its own. The left side becomes $6(r_t - r)/T^2 - 6v/T$, the velocity term on the right becomes $2(v_t - v)/T$, and moving that across,

$$a_0 = \frac{6(r_t - r)}{T^2} - \frac{6v}{T} - \frac{2(v_t - v)}{T} = \frac{6(r_t - r)}{T^2} - \frac{4v + 2v_t}{T}$$

The last step only collects the velocities: $-6v + 2v - 2v_t = -4v - 2v_t$.
:::

So the acceleration to apply right now is

$$a_0 = \frac{6(r_t - r)}{T^2} - \frac{4v + 2v_t}{T}$$

built out of how far we still have to go and how fast we're going. Both terms are accelerations, as they should be: meters over seconds squared, and meters per second over seconds.

We'll want the jerk as well, in a moment. Go back to $\tfrac12 jT^2 = v_t - v - a_0T$ and put in $a_0 T = 6(r_t - r)/T - 4v - 2v_t$. The velocities collect into $3v + 3v_t$, and multiplying by $2/T^2$ gives $j$:

$$\tfrac12 jT^2 = 3v + 3v_t - \frac{6(r_t - r)}{T} \qquad\Longrightarrow\qquad j = -\frac{12(r_t - r)}{T^3} + \frac{6(v + v_t)}{T^2}$$

Before trusting any of this, let's try it on two cases where we already know what ought to happen.

First, suppose the vehicle is already coasting along a line that will bring it to the target at the right speed. It's moving at $v = v_t$, and it's exactly $vT$ short of the target, so $r_t - r = vT$. Nothing needs doing, and the formula agrees: $a_0 = 6vT/T^2 - 6v/T = 0$.

Second, a sideways hop: start at rest and finish at rest a distance $d$ away. Now $r_t - r = d$ and both velocities are zero, so $a_0 = 6d/T^2$ and $j = -12d/T^3$. By the end, the acceleration has fallen to $a_0 + jT = 6d/T^2 - 12d/T^2 = -6d/T^2$. So it runs in a straight line from $+6d/T^2$ down to $-6d/T^2$, passing through zero exactly halfway. The vehicle pushes toward the target for the first half of the trip and brakes for the second half, which is what you'd do yourself.

::figure[A rest-to-rest sideways divert flown by the polynomial law, at five equally spaced moments. The commanded acceleration (orange) falls in a straight line through zero at the halfway point; the speed (blue) builds and then dies away.]{src="figures/landing-guidance-rest-to-rest.svg" alt="Five rows, a quarter of the time T apart, showing a vehicle moving sideways from a start line to a target line a distance d away, both at rest. Its acceleration arrow points toward the target at the start, shrinks to nothing halfway, and points back at the end; its velocity arrow grows from zero to a maximum of 1.5 d over T halfway and shrinks to zero at the target. The vehicle leans toward the target at first and away from it at the end."}

Where does the 6 come from? You can see it without the algebra. The acceleration in the hop is a straight line through zero at the halfway point, the same size on either side, so whatever speed the vehicle gains in the first half it loses again in the second. It must be going fastest exactly halfway, with half the distance covered. In between, its speed is

$$v(\tau) = a_0\tau + \tfrac12 j\tau^2 = a_0\,\tau\left(1 - \frac{\tau}{T}\right)$$

an arch that starts and ends at zero. It has to cover $d$ in time $T$, so its average must be $d/T$. The arch is a parabola, and a parabola that starts and ends at zero averages two thirds of its peak, so the peak must be $1.5\,d/T$. Now look at the first half alone. The vehicle gets up to that peak speed in time $T/2$, under an acceleration that falls in a straight line from $a_0$ to zero and so averages $a_0/2$. Speed gained is average acceleration times time, so

$$\frac{a_0}{2}\cdot\frac{T}{2} = 1.5\,\frac{d}{T} \qquad\Longrightarrow\qquad a_0 = \frac{6d}{T^2}$$

and there's the 6.

```problem
id: derive-a0
type: expression
level: 2
vars: {r: [0, 500], v: [-60, 10], rt: [0, 50], vt: [-5, 0], T: [5, 40]}
symbols: {rt: r_t, vt: v_t}
lhs: a_0
catch:
  - answer: (vt - v) / T
    say: That gets the speed right at the end. The position has to come out right as well.
prompt: |
  In one dimension, a vehicle at position $r$ with velocity $v$ has to reach position $r_t$ with velocity $v_t$ after a time $T$, and its acceleration may vary linearly in time. What acceleration must it have right now? (Give the total kinematic acceleration, before taking gravity out.)
answer: 6*(rt - r)/T^2 - (4*v + 2*vt)/T
answerTex: \frac{6(r_t - r)}{T^2} - \frac{4v + 2v_t}{T}
solution: |
  Let the acceleration be a straight line in time, $a = a_0 + j\tau$, and integrate it twice, starting from the present velocity and position. Then set $\tau = T$ and demand the target values:

  $$v_t = v + a_0T + \tfrac12 jT^2, \qquad r_t = r + vT + \tfrac12 a_0T^2 + \tfrac16 jT^3$$

  The first equation gives $\tfrac12 jT^2 = v_t - v - a_0T$. The jerk term in the second is $T/3$ times that, so substitute it, and the two $a_0$ terms combine as $\tfrac12 - \tfrac13 = \tfrac16$. That leaves $r_t - r - vT = \tfrac16 a_0T^2 + \tfrac13 (v_t - v)T$. Multiply by $6/T^2$ and collect the velocities:

  $$a_0 = \frac{6(r_t - r)}{T^2} - \frac{4v + 2v_t}{T}$$
```

## From one axis to three

So far $a_0$ is the total acceleration the vehicle needs, the result of everything acting on it. Gravity is one of those things, and it supplies its share for nothing; the engine only has to make up the rest. Write $\mathbf{g}$ for the gravity vector, pointing down. The vehicle's acceleration is the thrust divided by the mass, plus $\mathbf{g}$, so the thrust divided by the mass has to be $\mathbf{a}_0 - \mathbf{g}$. Since $\mathbf{g}$ points down, subtracting it adds $9.81\,\text{m/s}^2$ upward, the part of the engine's effort that does nothing but hold the vehicle up.

Going from one dimension to three costs nothing. Each component of the position depends only on the same component of the acceleration, so the three axes don't know about each other, and each one obeys the one-dimensional result on its own. The same formula steers sideways and brakes vertically. (One engine has to supply all three components, so its limits do tie the axes together. We'll come back to that.) Write the result as vectors, and rename $T$ as $t_{go}$, the [[time-to-go]], since that's what it is at every moment of the descent:

:::key[Polynomial landing guidance]
$$\mathbf{a}_{\text{cmd}} = \frac{6(\mathbf{r}_t - \mathbf{r})}{t_{go}^2} - \frac{4\mathbf{v} + 2\mathbf{v}_t}{t_{go}} - \mathbf{g}$$

Here $\mathbf{a}_{\text{cmd}}$ is the [[acceleration-command]], the acceleration the engine has to produce, which is thrust divided by mass. It applies to each axis separately.
:::

This is [[polynomial-guidance]], named for the path it plans: integrate a straight-line acceleration twice and the position is a cubic polynomial in time. The constant-jerk form we've derived is often called E-guidance, after work by George Cherry in the 1960s. Apollo's lunar descent guidance used the same idea with one more term. It also targeted the final acceleration, which takes a third free number, so its planned acceleration was quadratic in time instead of linear.

```problem
id: one-d-command
level: 1
quick: true
params:
  h: {range: [200, 800], step: 50}
  vd: {range: [20, 60], step: 5}
  T: {range: [12, 30], step: 1}
derived:
  akin: -6 * h / T^2 + 4 * vd / T
  acmd: akin + 9.81
require:
  - acmd > 2
  - T <= 3 * h / vd
prompts:
  - |
    A lander is ${{h}}\,\text{m}$ above its pad, descending at ${{vd}}\,\text{m/s}$, and has to arrive at rest in $t_{go} = {{T}}\,\text{s}$. Under polynomial guidance, with $g = 9.81\,\text{m/s}^2$, what upward thrust acceleration does it command right now?
  - |
    Use polynomial guidance on the vertical axis alone. The vehicle is ${{h}}\,\text{m}$ above the target and descending at ${{vd}}\,\text{m/s}$; the target velocity is zero and the time to go is ${{T}}\,\text{s}$. Taking $g = 9.81\,\text{m/s}^2$, what thrust acceleration does the law command?
answer: acmd
unit: m/s²
hints:
  - Take up as positive, so $r - r_t = {{h}}$ (the target is below you) and $v = -{{vd}}$ (you're moving down).
  - The law gives the total acceleration. The engine supplies that minus the gravity vector, which means adding $9.81$ upward.
solution: |
  Take up as positive. The pad is below, so $r_t - r = -{{h}}\,\text{m}$; the vehicle is moving down, so $v = -{{vd}}\,\text{m/s}$; and it should arrive at rest, so $v_t = 0$. Put those into the law:

  $$a_0 = \frac{6(-{{h}})}{ {{T}}^2 } - \frac{4(-{{vd}})}{ {{T}} } = {{akin:3}}\,\text{m/s}^2$$

  That's the total acceleration the vehicle needs. Gravity is pulling it down the whole time, so the engine has to supply $9.81$ on top of that, upward:

  $$a_{\text{cmd}} = a_0 + g = {{akin:3}} + 9.81 = {{acmd:3}}\,\text{m/s}^2 \text{ upward.}$$
```

## Reading the law as feedback that tightens

Put the target at the origin and ask the vehicle to arrive there at rest, so $r_t = 0$ and $v_t = 0$. The one-dimensional law shrinks to

$$a_0 = -\frac{6}{t_{go}^2}\,r - \frac{4}{t_{go}}\,v$$

and you may recognize the shape. It's a number times the position plus a number times the velocity, both with minus signs in front, and that's [[state-feedback]], $u = -K\mathbf{x}$, on the state $(r, v)$, with gains

$$K_r = \frac{6}{t_{go}^2}, \qquad K_v = \frac{4}{t_{go}}$$

We met the same structure when we [placed poles](lesson:state-feedback) to hold up the inverted pendulum, where the control was $u = -K_\theta\,\theta - K_\omega\,\dot\theta$. Here we never set out to design a controller at all, only to plan a path, and a controller fell out anyway. There's one big difference from the pendulum. Its gains were constants. These depend on $t_{go}$, which is counting down, so both of them grow as the landing approaches, and they grow without bound.

What does a loop with growing gains do? Here's a trick that gives a good feel for it. Freeze the gains at their values for one moment, as if $t_{go}$ stood still, and look at the loop they'd make. The vehicle's acceleration is $\ddot r = a_0$, so

$$\ddot r + K_v\,\dot r + K_r\,r = 0$$

which is the standard second-order equation of [the second-order ODEs lesson](lesson:second-order-odes), $\ddot r + 2\zeta\omega_n\dot r + \omega_n^2 r = 0$, with a [[natural-frequency]] $\omega_n$ and a [[damping-ratio]] $\zeta$.

:::think
Match the coefficients. What natural frequency does the loop have when there are $t_{go}$ seconds left? Then work out the damping ratio too, and look at what it does as the landing gets closer.

```formula
lhs: \omega_n
answer: sqrt(6) / tgo
vars: [tgo]
symbols: {tgo: 't_{go}'}
catch:
  - answer: 6 / tgo^2
    say: That's the coefficient of r. Which power of the natural frequency sits there?
  - answer: 4 / tgo
    say: That's the coefficient of the velocity, and it has the damping ratio in it. Look at the other one.
```

---

The coefficient of $r$ gives $\omega_n^2 = K_r = 6/t_{go}^2$, and the coefficient of $\dot r$ gives $2\zeta\omega_n = K_v = 4/t_{go}$. So

$$\omega_n = \frac{\sqrt6}{t_{go}}, \qquad \zeta = \frac{K_v}{2\omega_n} = \frac{4/t_{go}}{2\sqrt6/t_{go}} = \frac{2}{\sqrt6} \approx 0.82$$

The frequency grows as the landing gets closer. The damping ratio doesn't do anything.
:::

In the damping ratio the $t_{go}$ canceled. So at every moment of the descent the loop has the same well-damped shape, with $\zeta \approx 0.82$ and hardly any overshoot, and the only thing that changes is how fast it responds, which goes as $1/t_{go}$. Put in numbers. Twenty seconds out, $\omega_n = 2.45/20 = 0.12\,\text{rad/s}$, so the loop's natural time scale, $1/\omega_n$, is about 8 seconds. Two seconds out, $\omega_n$ is ten times bigger and the time scale is under a second. Far from the ground there's time, and the law corrects gently. Near the ground there isn't, and it corrects hard, which is just the behavior a landing needs.

I should admit that freezing the gains of a system whose gains are changing isn't a real analysis, only a heuristic. Here it happens to give the right picture.

:::think
The flight computer runs the law again every cycle, with the current state and the current $t_{go} = T - t$. Suppose nothing disturbs the vehicle. Does recomputing every cycle change the plan, or does the vehicle fly the same cubic it planned at the start?

---

It flies the same cubic. Follow the vehicle along its planned path: at any later time its position and velocity are exactly what the plan said they'd be. From that state the law looks for a constant-jerk path that reaches the target in the time remaining. There's only one, since four conditions pin down both free numbers, and the rest of the original plan is such a path, so the law hands back the plan it already had. Solving again changes nothing unless something has gone wrong.

When something has gone wrong (a gust, a shortfall in thrust, a jump in the navigation estimate), the vehicle is no longer on the old path. The new solution starts from where it really is and spreads the correction over the time that's left. That's the whole point of [[closed-loop-guidance|closed-loop guidance]], as opposed to flying a stored [open-loop](lesson:gnc-architecture) profile, which would carry on as though nothing had happened.
:::

The growing gains have a price, and you can see it coming. The position gain is $6/t_{go}^2$. With one second to go, a centimeter of position error asks for $6 \times 0.01/1^2 = 0.06\,\text{m/s}^2$, which is nothing. With a tenth of a second to go, the same centimeter asks for $6\,\text{m/s}^2$, and as $t_{go} \to 0$ the demand goes to infinity. No engine can follow that, and a law that tried would be chasing every flicker of noise in the navigation. So real implementations stop updating the command a second or two before the end, or hand over to a simpler final phase, usually a slow vertical descent at a constant rate, the [[terminal-descent]] of the last lesson. On Apollo the crew took over in that final phase: Neil Armstrong flew much of the last part of Apollo 11's descent by hand, using a rate-of-descent mode.

```problem
id: frozen-gain-frequency
level: 2
params:
  T: {range: [3, 25], step: 1}
derived:
  wn: sqrt(6) / T
  Kr: 6 / T^2
  Kv: 4 / T
prompt: |
  Take the polynomial law with the target at rest. At $t_{go} = {{T}}\,\text{s}$, freeze its gains and treat it as the second-order loop $\ddot r + K_v\dot r + K_r r = 0$. What is the natural frequency of that loop, in rad/s?
answer: wn
unit: rad/s
hint: Match $K_r$ with $\omega_n^2$.
solution: |
  At this moment the gains are $K_r = 6/t_{go}^2 = {{Kr:3}}\,\text{s}^{-2}$ and $K_v = 4/t_{go} = {{Kv:3}}\,\text{s}^{-1}$. The position gain plays the part of $\omega_n^2$, so

  $$\omega_n = \sqrt{K_r} = \frac{\sqrt6}{ {{T}} } = {{wn:3}}\,\text{rad/s}$$

  The damping ratio, $K_v/(2\omega_n) = 2/\sqrt6 \approx 0.82$, comes out the same whatever $t_{go}$ is. Only the speed of the response changes as the landing gets closer.
```

```problem
id: when-to-stop-listening
level: 3
params:
  m: {range: [27, 30], step: 0.5}
  F: {range: [500, 640], step: 10}
  cap: {choice: [70, 80, 85]}
  er: {choice: [0.1, 0.2, 0.3, 0.4, 0.5]}
  ev: {choice: [0.05, 0.1, 0.15, 0.2]}
derived:
  Fc: 8.45 * cap
  dF: Fc - F
  n: dF / m
  t: (4 * ev + sqrt(16 * ev^2 + 24 * n * er)) / (2 * n)
require: [dF > 40, dF < F - 350, t > 0.5, t < 4]
prompt: |
  In the last seconds of a landing the booster's guidance is still running the polynomial law. For the vertical axis its computer relies on a radar altimeter, and in tests the height it gave jumped by up to ${{er}}\,\text{m}$ from one cycle to the next, and the falling speed by up to ${{ev}}\,\text{m/s}$. Both can jump at once, and either one can go either way.

  The booster has a mass of ${{m}}\,\text{t}$. The plan calls for a steady ${{F}}\,\text{kN}$ over those last seconds. The engine can give $845\,\text{kN}$, but the flight rules don't let guidance ask for more than ${{cap}}\%$ of that so close to the deck.

  How many seconds before touchdown should the law stop updating its command, so that a jump in the readings can never ask for more than the rules allow?
answer: t
unit: s
tolerance: 0.03
hints:
  - How much acceleration is there to spare, between the plan and the limit?
  - Each error reaches the command through a gain, and both gains depend on $t_{go}$.
solution: |
  Guidance doesn't know that a jump isn't real, so it answers it with thrust. The room for that is the difference between the plan and the limit, $845 \times {{cap}}\% - {{F}} = {{dF:4}}\,\text{kN}$, or

  $$\frac{ {{dF:4}} }{ {{m}} } \approx {{n:4}}\,\text{m/s}^2$$

  on this booster. An error in height gets into the command through the gain $6/t_{go}^2$ and an error in speed through $4/t_{go}$, so in the worst case, with the height reading too low and the falling speed too high, the two together ask for

  $$\frac{6 \times {{er}} }{t_{go}^2} + \frac{4 \times {{ev}} }{t_{go}} = {{n:4}}$$

  Multiply by $t_{go}^2$ and it's a quadratic equation, with the positive root $t_{go} \approx {{t:3}}\,\text{s}$. Any closer to the deck than that and the gains are too big for this altimeter.

  After that moment the booster flies the last command it was given, so whatever error it has then it keeps. A better altimeter lets it go on listening for longer.
```

```problem
id: gains-that-stay-gentle
type: self
level: 3
prompt: |
  In simulations the polynomial law shakes the throttle in the last second or two of a landing, because its gains get so large. A colleague has a cure: "Let's hold $t_{go}$ at 10 seconds the whole way down. Then the gains never grow, and the rest of the law stays as it is."

  Say the vehicle is 300 m up and coming down at 30 m/s when this is switched on. What has the guidance law turned into? Roughly how high is the vehicle when the 10 seconds are up? What can the law no longer promise? Then say what you'd do about the shaking.
rubric:
  - With $t_{go}$ fixed the gains are constant, so it's an ordinary damped second-order loop, with $\omega_n \approx 0.245$ rad/s and $\zeta \approx 0.82$
  - After 10 seconds the vehicle is still some tens of meters up, because the height dies away only about as $e^{-0.2t}$
  - The law no longer arrives at a chosen time or at zero speed, since at every moment it plans to land 10 seconds from then
  - Let $t_{go}$ count down, and freeze the command, or hand over to a slow steady descent, for the last second or two
solution: |
  With $t_{go}$ stuck at 10 s the gains are the constants $6/10^2 = 0.06$ and $4/10 = 0.4$, and the height obeys

  $$\ddot r + 0.4\,\dot r + 0.06\,r = 0$$

  That's a damped oscillator with $\omega_n = \sqrt{0.06} \approx 0.245\,\text{rad/s}$ and $\zeta \approx 0.82$, and it dies away as $e^{-\zeta\omega_n t} = e^{-0.2t}$. In 10 seconds that's a factor of $e^{-2} = 0.14$, so I'd guess the vehicle is about 40 m up when it should have landed. (Solve the equation with this start and you get 35 m, still coming down at 12 m/s.)

  The law plans, at every moment, to arrive at rest 10 seconds from now, and a moment later it plans the same thing again. So it has lost both of its promises. It arrives when it arrives, here after about 15 s, and with whatever speed the oscillator has left. From this start that's a little over 2 m/s, which legs can take. Start it 1,500 m up at 200 m/s and it reaches the pad at about 14 m/s.

  It's the countdown that brings the speed to zero at the pad, so I'd keep it and deal with the shaking where it happens. Freeze the command for the last second or two, or aim the law at a point some meters above the pad and finish with a slow steady descent, if the vehicle is one that can fly it.
```

## From acceleration to thrust

The law hands us a vector, $\mathbf{a}_{\text{cmd}}$. An engine doesn't take vectors. It takes two settings, how hard to push and which way to point, and both come out of Newton's second law, $\mathbf{F} = m\,\mathbf{a}_{\text{cmd}}$:

$$F = m\,\lVert\mathbf{a}_{\text{cmd}}\rVert, \qquad \text{throttle} = \frac{F}{F_{\max}}, \qquad \theta_{\text{tilt}} = \arctan\frac{\lVert\mathbf{a}_{\text{cmd},\,\text{horiz}}\rVert}{a_{\text{cmd},\,up}}$$

The first is the second law applied to the thrust alone. That's all it has to be, because the guidance law has already taken gravity out of the command, so $\mathbf{a}_{\text{cmd}}$ is exactly the part of the acceleration that only the engine can supply. The throttle is that thrust as a fraction of the most the engine can give. And the tilt is the angle of a right triangle whose legs are the horizontal and upward parts of the command. We drew the same triangle in [the GNC overview](lesson:gnc-architecture), for a hovering vehicle asked to accelerate sideways at $a$. There the upward leg was just $g$, and the tilt came out as $\tan\theta = a/g$. Here the upward leg is $g$ plus whatever vertical acceleration the law wants, and that's the only change.

The thrust direction then becomes the attitude command for the inner loop. The [thrust-vector controller](lesson:tvc-control) gimbals the engine to swing the whole vehicle around until its axis lies along $\mathbf{a}_{\text{cmd}}$. So the work is split in two: guidance decides where the thrust should point, and attitude control makes the vehicle point there, running many times faster than guidance updates. The mass $m$ comes from navigation, or from keeping count of the propellant burned by integrating the measured flow.

:::example[A divert by the test rocket]
The test rocket, the small single-engine vehicle that takes off and lands vertically and serves as the example vehicle of the control lessons (30 kN maximum thrust, 40–100% throttle), has a mass of $1{,}500\,\text{kg}$. It's $200\,\text{m}$ up and $60\,\text{m}$ short of its pad horizontally, with no horizontal velocity, and it's descending at $15\,\text{m/s}$. Guidance sets $t_{go} = 20\,\text{s}$ and targets the pad at rest. Find the thrust, the throttle and the tilt.

---

First a guess. Sixty meters in twenty seconds is a gentle sideways shuffle, so I'd expect a small tilt and hardly any extra thrust. All three things we're asked for are properties of one arrow, $\mathbf{a}_{\text{cmd}}$, so the job is to find its two components, and the law gives those one axis at a time.

Horizontally the pad is 60 m ahead, so $r_t - r = +60\,\text{m}$, and the vehicle isn't moving sideways yet, so $v = 0$ and only the position term is left:

$$a_x = \frac{6 \times 60}{20^2} - 0 = 0.90\,\text{m/s}^2$$

Vertically, with up positive, the pad is 200 m below, $r_t - r = -200\,\text{m}$, and the vehicle is moving down, $v = -15\,\text{m/s}$:

$$a_z = \frac{6 \times (-200)}{400} - \frac{4 \times (-15)}{20} = -3.0 + 3.0 = 0$$

The two terms cancel exactly. The position term wants the vehicle to speed up toward the ground, the velocity term wants it to slow down, and at this moment they balance, so it needs no net vertical acceleration at all. The engine only has to cancel gravity, and the upward part of the command is $0 + 9.81 = 9.81\,\text{m/s}^2$.

Now put the two parts together. The length of the command vector is $\lVert\mathbf{a}_{\text{cmd}}\rVert = \sqrt{0.90^2 + 9.81^2} = 9.85\,\text{m/s}^2$, and multiplying by the mass, then dividing by the engine's maximum,

$$F = 1{,}500 \times 9.85 \approx 14{,}800\,\text{N} = 14.8\,\text{kN}, \qquad \text{throttle} = 14.8/30 = 49\%$$

The tilt comes from the same two legs: $\theta = \arctan(0.90/9.81) = 5.2°$ from vertical, leaning toward the pad.

Both are well inside the test rocket's limits: 49% is above its 40% minimum throttle, and 5° is a gentle lean. The guess held up, too. The divert costs very little thrust because the sideways part adds to the vertical one in quadrature, as the square root of a sum of squares, and a small number squared is very small. A sideways need of a tenth of $g$ tilts the thrust by only a few degrees and raises it by less than half a percent. The drawing shows the situation and the command to scale.
:::

::figure[The divert of the worked example, to scale. Left: the test rocket 200 m up and 60 m short of the pad, with the planned cubic path. Right: the commanded acceleration, almost entirely the upward share that cancels gravity, tilted 5.2° toward the pad.]{src="figures/landing-guidance-divert.svg" alt="Left: the test rocket 200 meters above the ground and 60 meters short of the pad horizontally, descending at 15 meters per second, with a dotted planned path curving down to the pad. Right: a vector triangle drawn to scale, with an upward leg of 9.81 meters per second squared, a horizontal leg of 0.90 toward the pad, and the commanded acceleration of 9.85 meters per second squared tilted 5.2 degrees from vertical; thrust 1,500 kilograms times 9.85, or 14.8 kilonewtons, 49 percent throttle."}

The next figure flies the same law for a booster like the Falcon 9 first stage on one engine. It starts 1.5 km up, falling at 200 m/s, which is partway down a real landing burn. Its minimum throttle gives it a thrust-to-weight ratio above one, so it can't hover, and that's going to matter.

::widget{name="polynomial-divert"}

Three things are worth trying. Shorten $t_{go}$, and the law puts the braking late: the throttle it asks for at the end climbs past 100%, and if $t_{go}$ is short enough, the start of the burn asks for the thrust to point down. Lengthen $t_{go}$, and the braking comes early instead, so near the end the demand sags below the 40% floor; lengthen it further, and the planned path even dips below the pad before climbing back up to it. Then look at the divert. The figure starts with one of 300 m; slide it down to zero and back. It changes the throttle by only a few percent, and it's paid for almost entirely in tilt.

```problem
id: divert-thrust
level: 2
params:
  m: {range: [1300, 1900], step: 100}
  dx: {range: [20, 120], step: 10}
  h: {range: [150, 400], step: 25}
  vd: {range: [8, 25], step: 1}
  T: {range: [15, 30], step: 1}
derived:
  ax: 6 * dx / T^2
  az: -6 * h / T^2 + 4 * vd / T + 9.81
  amag: sqrt(ax^2 + az^2)
  F: m * amag / 1000
  FN: m * amag
  thr: 100 * F / 30
require:
  - az > 3
  - thr > 40
  - thr < 100
  - T <= 3 * h / vd
prompts:
  - |
    The test rocket ($m = {{m}}\,\text{kg}$, $F_{\max} = 30\,\text{kN}$) is ${{h}}\,\text{m}$ up and ${{dx}}\,\text{m}$ short of its pad horizontally, with no horizontal velocity, and it's descending at ${{vd}}\,\text{m/s}$. Polynomial guidance targets the pad at rest with $t_{go} = {{T}}\,\text{s}$ ($g = 9.81\,\text{m/s}^2$). What thrust does it command, in kN?
  - |
    A ${{m}}\,\text{kg}$ test rocket is flying polynomial guidance. It's ${{dx}}\,\text{m}$ from the pad horizontally (with no horizontal velocity), ${{h}}\,\text{m}$ up, and descending at ${{vd}}\,\text{m/s}$; $t_{go} = {{T}}\,\text{s}$, the target is at rest, and $g = 9.81\,\text{m/s}^2$. Find the magnitude of the commanded thrust in kN.
answer: F
unit: kN
hints:
  - Work out each axis on its own, then add gravity's share to the vertical one.
  - The thrust is the mass times the length of the commanded acceleration vector.
solution: |
  Horizontally the pad is ${{dx}}\,\text{m}$ away and there's no sideways velocity yet, so only the position term counts: $a_x = 6 \times {{dx}}/{{T}}^2 = {{ax}}\,\text{m/s}^2$.

  Vertically, with up positive, the pad is ${{h}}\,\text{m}$ below and the vehicle is moving down at ${{vd}}\,\text{m/s}$. Add the $+9.81$ that cancels gravity:

  $$a_z = \frac{6(-{{h}})}{ {{T}}^2 } + \frac{4 \times {{vd}}}{ {{T}} } + 9.81 = {{az}}\,\text{m/s}^2$$

  The thrust is the mass times the length of the command vector:

  $$F = m\sqrt{a_x^2 + a_z^2} = {{m}} \times {{amag}} \approx {{FN:3}}\,\text{N}$$

  That's ${{F:3}}\,\text{kN}$, or ${{thr:2}}\%$ of the test rocket's $30\,\text{kN}$, inside its 40–100% throttle range, so the engine can fly it.
```

```problem
id: divert-tilt
level: 2
params:
  dx: {range: [100, 600], step: 50}
  h: {range: [800, 2000], step: 100}
  vd: {range: [100, 250], step: 10}
  T: {range: [10, 20], step: 1}
derived:
  ax: 6 * dx / T^2
  az: -6 * h / T^2 + 4 * vd / T + 9.81
  tilt: atand(ax / az)
require:
  - az > 5
  - T <= 3 * h / vd
prompt: |
  A booster is ${{h}}\,\text{m}$ up, descending at ${{vd}}\,\text{m/s}$ with no horizontal velocity. It has to divert ${{dx}}\,\text{m}$ sideways and arrive at rest in $t_{go} = {{T}}\,\text{s}$ ($g = 9.81\,\text{m/s}^2$). How far from vertical, in degrees, must its thrust point right now?
answer: tilt
unit: °
tolerance: 0.03
hint: The tilt is $\arctan(a_{\text{horiz}}/a_{\text{up}})$, and $a_{\text{up}}$ includes the $+g$ that cancels gravity.
solution: |
  Work out the two parts of the command. Sideways, only the position term counts; upward, add $g$ to what the law asks for:

  $$a_x = \frac{6 \times {{dx}}}{ {{T}}^2 } = {{ax}}\,\text{m/s}^2, \qquad a_z = -\frac{6 \times {{h}}}{ {{T}}^2 } + \frac{4 \times {{vd}}}{ {{T}} } + 9.81 = {{az}}\,\text{m/s}^2$$

  The tilt is the angle whose tangent is the sideways part over the upward part:

  $$\theta = \arctan\frac{ {{ax}} }{ {{az}} } \approx {{tilt:3}}°$$

  That lean doesn't last. The horizontal command runs in a straight line from $+6\Delta x/t_{go}^2$ to $-6\Delta x/t_{go}^2$, changing sign halfway, so the booster leans toward the pad first and then away from it, to stop the sideways drift it built up.
```

```problem
id: finish-at-the-gate
level: 2
params:
  m: {range: [1400, 1700], step: 50}
  h: {range: [150, 300], step: 25}
  hg: {choice: [20, 25, 30]}
  vd: {range: [16, 28], step: 1}
  vg: {choice: [2, 3]}
  x: {range: [30, 90], step: 10}
  vx: {range: [2, 5], step: 1}
  T: {range: [14, 22], step: 1}
derived:
  dz: h - hg
  ax: 6 * x / T^2 - 4 * vx / T
  kz: -6 * dz / T^2 + (4 * vd + 2 * vg) / T
  az: kz + 9.81
  amag: hypot(ax, az)
  FN: m * amag
  F: FN / 1000
  thr: 100 * F / 30
  tilt: atand(ax / az)
require: [thr > 43, thr < 95, ax > 0.25, dz < 1.5 * vd * T, dz > 0.4 * vd * T]
prompt: |
  This one is half done, and you finish it.

  The test rocket ($m = {{m}}\,\text{kg}$, $F_{\max} = 30\,\text{kN}$) doesn't fly its guidance law all the way to the ground. It aims for a point ${{hg}}\,\text{m}$ above the pad, where it should arrive coming straight down at ${{vg}}\,\text{m/s}$, and a slow steady descent takes over from there. At the moment it's ${{h}}\,\text{m}$ above the pad and coming down at ${{vd}}\,\text{m/s}$. The pad is ${{x}}\,\text{m}$ ahead of it, and it's already drifting toward the pad at ${{vx}}\,\text{m/s}$. The time to go is ${{T}}\,\text{s}$.

  **First,** the sideways part. Take the direction to the pad as positive. The target velocity is zero along this axis, so

  $$a_x = \frac{6 \times {{x}} }{ {{T}}^2} - \frac{4 \times {{vx}} }{ {{T}} } \approx {{ax:3}}\,\text{m/s}^2$$

  **Second,** do the same for the vertical axis, with up as positive. Watch what the target is this time.

  **Third,** turn the two into a throttle setting, in percent. ($g = 9.81\,\text{m/s}^2$)
answer: thr
unit: "%"
tolerance: 0.015
hints:
  - The rocket is above its target by ${{dz}}\,\text{m}$, and the target velocity isn't zero. Which way does it point?
  - The law gives the acceleration the rocket should have. The engine has to supply that, and hold the rocket up as well.
solution: |
  With up positive, the target is ${{dz}}\,\text{m}$ below, so $r_t - r = -{{dz}}$, and both velocities point down: $v = -{{vd}}$ and $v_t = -{{vg}}$. The law asks for

  $$a_0 = \frac{6 \times (-{{dz}})}{ {{T}}^2} - \frac{4 \times (-{{vd}}) + 2 \times (-{{vg}})}{ {{T}} } \approx {{kz:.3f}}\,\text{m/s}^2$$

  and the engine has to supply $9.81$ on top of that, which makes ${{az:.3f}}\,\text{m/s}^2$ upward.

  The thrust is the mass times the length of the arrow with those two components:

  $$F = {{m}} \times \sqrt{ {{ax:3}}^2 + {{az:.3f}}^2 } \approx {{FN:3}}\,\text{N}$$

  That's ${{F:3}}\,\text{kN}$ out of $30$, or ${{thr:3}}\%$. The rocket leans ${{tilt:2}}°$ toward the pad to do it, and the sideways part adds almost nothing to the thrust.
```

```problem
id: whose-clock-is-wrong
level: 3
cases:
  - {off: 0, verdict: "That's the timer's own value to within the accuracy of the readings, so guidance did its sums with the right clock, and I'd look for the trouble in what happened to the command afterward."}
  - {off: 1, verdict: "So the computer was planning to arrive later than the timer said, and whatever went by the timer, the engine shutdown for one, came too early for it. I'd compare where the two of them start counting."}
params:
  m: {range: [1400, 1800], step: 50}
  T0: {range: [9, 14], step: 1}
  k: {range: [2, 5], step: 1}
  x: {range: [40, 120], step: 5}
  h: {range: [120, 260], step: 10}
  vd: {range: [24, 38], step: 1}
derived:
  T: T0 + off * k
  ax: 6 * x / T^2
  az: -6 * h / T^2 + 4 * vd / T + 9.81
  F: round(m * hypot(ax, az) / 1000, 2)
  tilt: round(atand(ax / az), 1)
  axr: 1000 * F * sind(tilt) / m
  Tr: sqrt(6 * x / axr)
  raw: Tr - T0
  ans: off * raw
require: [abs(az - 9.81) > 2, F > 12.5, F < 28, tilt > 4, tilt < 25, "h < 1.4 * vd * T0", "h < 1.4 * vd * T", "h > 0.4 * vd * T"]
prompt: |
  The test rocket missed its pad and came down hard. It was flying the polynomial law toward the pad, to arrive at rest. You have one line of the flight record, from a moment when it had no sideways speed:

  | | |
  |:--|:--:|
  | Mass | ${{m}}\,\text{kg}$ |
  | Height above the pad | ${{h}}\,\text{m}$ |
  | Falling speed | ${{vd}}\,\text{m/s}$ |
  | Pad, off to one side | ${{x}}\,\text{m}$ |
  | Thrust commanded | ${{F:.2f}}\,\text{kN}$ |
  | Lean commanded, from vertical | ${{tilt:.1f}}°$ |
  | Time to touchdown, on the flight timer | ${{T0}}\,\text{s}$ |

  Somebody suspects that the guidance computer wasn't working with the same time to go as the timer. By how many seconds was the computer's $t_{go}$ longer than the timer's? If the two agreed, answer 0.
answer: ans
unit: s
abs: 0.5
hints:
  - The command is what the law made out of the height, the speed, the distance and one number that isn't in the table.
  - The thrust and the lean give you both components of the acceleration command. Along which axis is the law simpler here?
solution: |
  The law has one input we can't see, the $t_{go}$ the computer used, and the command tells us what it was. The sideways axis is the easy one, because there's no sideways speed and only the position term is left.

  The sideways part of the command is

  $$a_x = \frac{F\sin\theta}{m} = \frac{ {{F:.2f}} \times 1{,}000 \times \sin {{tilt:.1f}}°}{ {{m}} } \approx {{axr:.3f}}\,\text{m/s}^2$$

  and the law says it's $6d/t_{go}^2$. So

  $$t_{go} = \sqrt{\frac{6 \times {{x}} }{ {{axr:.3f}} }} \approx {{Tr:.1f}}\,\text{s}$$

  against ${{T0}}\,\text{s}$ on the timer. {{verdict}}

  The vertical axis has to give the same answer, and it's worth the extra minute to check that it does.
```

## Choosing time-to-go, and the constraints

Everything so far has treated $t_{go}$ as given, and nobody gives it to us. It's the one free parameter in the law, and the last figure showed how much it matters: the same booster, starting from the same place, and depending on $t_{go}$ the law asks for something the engine can fly or something it can't. A guidance designer has three common ways to set it.

The simplest is to fix the end time at ignition and count down, $t_{go} = T - t$. That fits neatly with what we found about solving again every cycle: if nothing disturbs the vehicle, every new solution is the old plan.

The second is to choose $t_{go}$ to give the profile a shape you want, picking the value that makes some quantity meet a target. The simplest target is no jerk at all, so that the braking is the same all the way down.

:::think
A vehicle is at a height $h$ above the pad, coming down at a speed $v_d$, and it should arrive at rest. For which $t_{go}$ does the law ask for a steady deceleration? We have the jerk from the start of the lesson:

$$j = -\frac{12(r_t - r)}{T^3} + \frac{6(v + v_t)}{T^2}$$

```formula
lhs: t_{go}
answer: 2 * h / vd
vars: [h, vd]
symbols: {vd: v_d}
catch:
  - answer: -2 * h / vd
    say: A time can't be negative. With up as positive, what are the signs of the distance to go and of the velocity?
  - answer: h / vd
    say: That's how long it would take without slowing down.
```

---

Take up as positive. The pad is below, so $r_t - r = -h$, the vehicle is moving down, so $v = -v_d$, and $v_t = 0$. Set the jerk to zero:

$$\frac{12h}{T^3} - \frac{6v_d}{T^2} = 0 \qquad\Longrightarrow\qquad T = \frac{2h}{v_d}$$

You could have seen it coming. Under a steady deceleration the average speed is half the speed at the start, and $h$ at an average of $v_d/2$ takes $2h/v_d$.
:::

A designer might also aim for a planned throttle level, or for a chosen value of one component of the jerk. Apollo's descent guidance did the last of these, which meant solving a cubic equation for $t_{go}$ every couple of seconds.

The third is to search: try a few values of $t_{go}$ and keep the cheapest one that respects every limit. That's a small optimization problem, and it's the road to the [next lesson](lesson:convex-landing).

"Every limit" needs spelling out, because a real landing has four kinds.

:::rule[The constraints a landing must respect]
- Thrust bounds, $F_{\min} \le \lVert\mathbf{F}\rVert \le F_{\max}$ (the next lesson writes the thrust as $\mathbf{T}$ and these bounds as $\rho_1$ and $\rho_2$). For boosters it's the lower bound that makes trouble. The Falcon 9's single Merlin at about 40% throttle, roughly 338 kN, still pushes harder than the 275 kN the empty stage weighs (we worked these out in [powered descent](lesson:powered-descent)), so the stage can't hover.
- Pointing: the thrust has to stay within some angle of vertical, typically a few tens of degrees. Tilt too far and there's too little vertical thrust left, the legs get loaded sideways, and the landing sensors can end up aimed the wrong way.
- [[glideslope-constraint|Glideslope]]: the vehicle stays inside an upward-opening cone over the pad, $\text{altitude} \ge \tan\gamma_{gs} \times \text{horizontal distance}$, where $\gamma_{gs}$ is the smallest angle above the horizontal, seen from the pad, at which the vehicle is allowed to be. That keeps the vehicle clear of terrain and stops the trajectory from skimming in sideways or dipping below the pad.
- Touchdown: a small vertical speed (a few m/s at most), nearly zero sideways speed, and the vehicle upright.
:::

Polynomial guidance aims for the right speed at touchdown and knows none of the other limits. It's fast, smooth and robust, but a limit only gets checked afterward, once the command has been computed. When the command falls outside, the usual remedy is to clip it, generally giving up the horizontal part first so that the braking is never compromised. The dashed track in the figure uses a cruder clip: it keeps the command's direction (never letting the thrust point down) and only squeezes its size into the throttle range. Clipping works when the violation is small and brief. When it isn't, the vehicle misses the pad or lands hard, and the only way to do better is a guidance law that treats the constraints as part of the problem from the start. A [[divert-maneuver]] large enough to matter is exactly that kind of case.

So the question we started with has a two-part answer. Which way to push and how hard comes out of one line of algebra. How long to take is a choice the algebra leaves to us, and the engine's limits are something it can't see at all. We'll fly this law, and watch it fail, in [the landing lab](lesson:lab-landing).

```problem
id: constant-decel-tgo
type: expression
level: 2
vars: {h: [50, 2000], vd: [10, 300]}
symbols: {vd: v_d}
lhs: t_{go}
catch:
  - answer: h / vd
    say: That's how long it would take without slowing down.
prompt: |
  A vehicle is at height $h$ above the pad, descending at speed $v_d$, and has to arrive at rest. For which time to go is the jerk of the polynomial law zero, so that the deceleration stays constant?
answer: 2*h/vd
answerTex: t_{go} = \frac{2h}{v_d}
hints:
  - The jerk is $j = -12(r_t - r)/T^3 + 6(v + v_t)/T^2$. With up positive, put in $r_t - r = -h$, $v = -v_d$ and $v_t = 0$.
solution: |
  With up positive, the pad is below ($r_t - r = -h$), the vehicle is moving down ($v = -v_d$), and it should stop ($v_t = 0$). Put those into the jerk and set it to zero:

  $$j = \frac{12h}{T^3} - \frac{6v_d}{T^2} = 0 \quad\Longrightarrow\quad T = \frac{2h}{v_d}$$

  The last step multiplies through by $T^3/6$, which leaves $2h - v_d T = 0$.

  What deceleration does that give? Put $T = 2h/v_d$ into $a_0 = -6h/T^2 + 4v_d/T$ and you get $-\tfrac32 v_d^2/h + 2v_d^2/h = v_d^2/(2h)$, and with no jerk it stays at that value all the way down. That's the constant-deceleration [landing burn](lesson:powered-descent) of the previous lesson, so the polynomial law contains that burn as its special case of zero jerk. A shorter $t_{go}$ saves the braking for the end; a longer one brakes harder at the start.
```

```problem
id: shortest-tgo
level: 3
params:
  h: {range: [300, 600], step: 50}
  vd: {range: [20, 40], step: 5}
  m: {range: [1400, 1800], step: 100}
derived:
  amax: 30000 / m
  net: amax - 9.81
  Tmin: (-2 * vd + sqrt(4 * vd^2 + 24 * h * net)) / (2 * net)
  Tcd: 2 * h / vd
  a0: -6 * h / Tmin^2 + 4 * vd / Tmin + 9.81
  thr0: 100 * m * a0 / 30000
require: Tmin < Tcd
prompt: |
  The test rocket ($m = {{m}}\,\text{kg}$, which you may treat as constant; $F_{\max} = 30\,\text{kN}$) is ${{h}}\,\text{m}$ above the pad, descending at ${{vd}}\,\text{m/s}$, and flies polynomial guidance to rest at the pad. A short $t_{go}$ saves the hardest braking for the very end. What is the shortest $t_{go}$ for which the thrust demanded at the end doesn't exceed $F_{\max}$? ($g = 9.81\,\text{m/s}^2$)
answer: Tmin
unit: s
hints:
  - The kinematic acceleration at the end is $a(T) = a_0 + jT$. With $r_t - r = -h$ and $v = -v_d$ it simplifies to $6h/T^2 - 2v_d/T$.
  - Require $a(T) + g \le F_{\max}/m$, multiply through by $T^2$, and solve the quadratic in $T$.
solution: |
  The hardest braking comes at the end of the burn, so that's where to check. With up positive, $r_t - r = -h$ and $v = -v_d$, the acceleration at the end is $a_0$ plus everything the jerk adds over the burn:

  $$a(T) = a_0 + jT = \left(-\frac{6h}{T^2} + \frac{4v_d}{T}\right) + \left(\frac{12h}{T^2} - \frac{6v_d}{T}\right) = \frac{6h}{T^2} - \frac{2v_d}{T}$$

  The engine can supply at most $F_{\max}/m = {{amax:.2f}}\,\text{m/s}^2$. Of that, $9.81$ goes to holding the vehicle up against gravity, which leaves ${{net:.2f}}\,\text{m/s}^2$ for braking. So we need $6h/T^2 - 2v_d/T \le {{net:.2f}}$. Multiply through by $T^2$, which is positive and so leaves the inequality pointing the same way, and gather everything on one side. That's a quadratic in $T$, and its positive root is the shortest $t_{go}$ allowed:

  $${{net:.2f}}\,T^2 + 2({{vd}})\,T - 6({{h}}) \ge 0 \quad\Longrightarrow\quad T \ge \frac{-2v_d + \sqrt{4v_d^2 + 24h \times {{net:.2f}} }}{2 \times {{net:.2f}} } \approx {{Tmin:4}}\,\text{s}$$

  Compare the constant-deceleration value, $2h/v_d = {{Tcd:3}}\,\text{s}$. We should check the start of this burn as well. It commands $a_0 + g \approx {{a0:3}}\,\text{m/s}^2$, which is ${{thr0:2}}\%$ throttle, and if that's below the 40% floor, this fastest profile breaks the other bound instead. With only one free parameter, polynomial guidance can do no more than trade one limit against the other.
```

```problem
id: constraint-list
type: self
level: 2
prompts:
  - |
    A colleague proposes landing a booster with polynomial guidance alone, with $t_{go}$ fixed at ignition. In three or four sentences, name the constraints this ignores, and say which one is most dangerous for a vehicle that can't hover.
  - |
    Explain why the *lower* thrust bound is a bigger problem than the upper one for a Falcon 9 booster's landing, and what polynomial guidance does when its command falls outside the throttle range.
rubric:
  - Names the thrust bounds (upper and lower), tilt or pointing, and glideslope (and the touchdown conditions)
  - The lower bound matters because the minimum thrust exceeds the weight, so the vehicle cannot hover or reduce its braking below a floor
  - Polynomial guidance does not know the limits; the command is clipped afterward, which works only for small, brief violations
  - Too long a $t_{go}$ leads to commands below minimum throttle (and can plan a path that dips below the pad); too short a $t_{go}$ leads to commands above maximum
solution: |
  Polynomial guidance only knows about the end of the trajectory: the position and velocity it has to arrive with. It ignores the thrust bounds, the tilt limit and the glideslope cone, so it can ask for something that breaks any of them, and the command then has to be clipped afterward.

  For a booster whose minimum throttle still pushes harder than its weight, the lower bound is the dangerous one. If $t_{go}$ is too long, the law asks for gentler braking near the end than the engine can go down to. The booster then stops above the pad, starts to climb, and has no good options left. If $t_{go}$ is too short, the law asks for more than full thrust at the end, and the booster lands hard.

  Choosing $t_{go}$ well helps, but only a law that includes the constraints can guarantee a landing the engine can actually fly.
```

```problem
id: as-long-as-you-dare
level: 3
params:
  h: {range: [1000, 1800], step: 50}
  vd: {range: [150, 230], step: 10}
  m: {range: [27, 30], step: 0.5}
derived:
  lo: 338 / m - 9.81
  hi: 845 / m - 9.81
  Tcd: 2 * h / vd
  Tl: (-vd + sqrt(vd^2 + 6 * h * lo)) / lo
  a0: -6 * h / Tl^2 + 4 * vd / Tl
  a0g: a0 + 9.81
  af: a0g * m
  dT: Tl - Tcd
  dv1: vd + 9.81 * Tcd
  dv2: vd + 9.81 * Tl
  p1: 1000 * m * (exp(dv1 / 2766) - 1)
  p2: 1000 * m * (exp(dv2 / 2766) - 1)
  more: p2 - p1
  dc: vd^2 / (2 * h)
require: [a0 < hi - 1, dc > lo + 3, dc < hi - 2]
prompt: |
  A booster is coming straight down on its pad under the polynomial law, and its engine has a lowest throttle setting that still pushes harder than the booster weighs. We found that a long $t_{go}$ puts the braking early and asks for very little at the end. We'd like to know how long is too long. Take the mass as constant and leave out drag.
steps:
  - ask: |
      The booster is at height $h$, coming down at speed $v_d$, and should arrive at rest after a time $T$. What acceleration does the law plan for the very end, at the moment of touchdown? Take up as positive, and leave gravity out of it for now.
    lhs: a(T)
    answer: 6 * h / T^2 - 2 * vd / T
    vars: {h: [500, 2000], vd: [50, 250], T: [8, 30]}
    symbols: {vd: v_d}
    catch:
      - {answer: -6 * h / T^2 + 4 * vd / T, say: "That's the acceleration at the start. How much does the jerk add over the whole burn?"}
      - {answer: 6 * h / T^2 + 2 * vd / T, say: "Check the sign of the velocity. The booster is going down."}
      - {answer: 18 * h / T^2 - 10 * vd / T, say: "Look at the sign between the acceleration at the start and what the jerk adds to it."}
    hints:
      - The planned acceleration is a straight line in time, $a_0 + j\tau$. You need its value at $\tau = T$.
      - "With up positive, $r_t - r = -h$ and $v = -v_d$. The jerk is $j = -12(r_t - r)/T^3 + 6(v + v_t)/T^2$."
    solution: |
      With $r_t - r = -h$, $v = -v_d$ and $v_t = 0$, the law starts at $a_0 = -6h/T^2 + 4v_d/T$, and the jerk is $j = 12h/T^3 - 6v_d/T^2$. At the end

      $$a(T) = a_0 + jT = -\frac{6h}{T^2} + \frac{4v_d}{T} + \frac{12h}{T^2} - \frac{6v_d}{T} = \frac{6h}{T^2} - \frac{2v_d}{T}$$
  - ask: |
      The booster is ${{h}}\,\text{m}$ up, coming down at ${{vd}}\,\text{m/s}$, with a mass of ${{m}}\,\text{t}$. Its engine gives anything from $338$ to $845\,\text{kN}$. What's the longest $t_{go}$ the engine can fly to touchdown? ($g = 9.81\,\text{m/s}^2$)
    answer: Tl
    unit: s
    hints:
      - The engine has to supply the planned acceleration plus $g$. What's the least it can supply?
      - Setting the end of the burn at the lowest throttle gives a quadratic equation for $T$.
    solution: |
      The least the engine can do is $338/{{m}}$, and $9.81$ of that holds the booster up, so its gentlest braking is $338/{{m}} - 9.81 = {{lo:4}}\,\text{m/s}^2$. As $T$ gets longer the plan asks for less and less at the end, and the longest $T$ is the one that asks for exactly this much:

      $$\frac{6h}{T^2} - \frac{2v_d}{T} = {{lo:4}} \quad\Longrightarrow\quad {{lo:4}}\,T^2 + 2 \times {{vd}}\,T - 6 \times {{h}} = 0$$

      The positive root is $T = {{Tl:3}}\,\text{s}$. The start of the burn has to be possible too. It asks for ${{af:3}}\,\text{kN}$, which the engine has.
  - ask: |
      Somebody in operations would like to fly that longest $t_{go}$, because it leaves the most time to move sideways. How much more propellant does the landing use than with the $t_{go}$ that keeps the braking steady? The burn uses tons of propellant, so this time don't leave out the change in mass: take the mass above as the mass at touchdown, and $v_e = 2{,}766\,\text{m/s}$.
    answer: more
    unit: kg
    tolerance: 0.06
    hints:
      - What does each second of a landing burn cost? [Powered descent](lesson:powered-descent) has the $\Delta v$ of a burn that lasts a given time.
      - The steady braking takes $2h/v_d$.
    solution: |
      Whatever shape the braking has, the engine must take away the ${{vd}}\,\text{m/s}$ and hold the booster up while it does, so $\Delta v = v_d + g\,t_{go}$, as in [powered descent](lesson:powered-descent). With steady braking $t_{go} = 2h/v_d = {{Tcd:4}}\,\text{s}$, and

      $$\Delta v = {{vd}} + 9.81 \times {{Tcd:4}} \approx {{dv1:4}}\,\text{m/s}, \qquad m_p = {{m}} \times \left(e^{ {{dv1:4}}/2{,}766} - 1\right) \times 1{,}000 \approx {{p1:4}}\,\text{kg}$$

      With the longest one $\Delta v = {{dv2:4}}\,\text{m/s}$ and $m_p = {{p2:4}}\,\text{kg}$. The difference is about ${{more:3}}\,\text{kg}$ for ${{dT:2}}$ more seconds. And the engine would touch down with no room left to throttle down any further, so I'd ask for less than the longest.
```

```problem
id: still-reach-the-ship
level: 3
params:
  h: {range: [1000, 1600], step: 50}
  vd: {range: [190, 240], step: 10}
  m: {range: [27, 30], step: 0.5}
  th: {choice: [25, 30]}
  f: {range: [0.6, 1.4], step: 0.05}
derived:
  T: 2 * h / vd
  dc: vd^2 / (2 * h)
  up: dc + 9.81
  amax: 760 / m
  at: up * tand(th)
  af: sqrt(max(amax^2 - up^2, 0.01))
  ax: min(at, af)
  reach: ax * T^2 / 6
  d: round(f * reach, -1)
  spare: reach - d
require: [abs(at - af) > 0.6, up < amax - 1.5, abs(spare) > 30, reach < 700, dc > 3.5]
prompt: |
  A booster is ${{h}}\,\text{m}$ above the sea, coming down at ${{vd}}\,\text{m/s}$, when it gets its first good look at the ship it's supposed to land on. The ship is ${{d}}\,\text{m}$ off to one side, and the booster has no sideways speed. Its guidance uses the polynomial law, with the time to go that keeps the vertical deceleration steady.

  The booster has a mass of ${{m}}\,\text{t}$. Its engine gives between $338$ and $845\,\text{kN}$, but guidance may not plan on more than $760$, so that there's something left for surprises. And the vehicle isn't allowed to lean more than ${{th}}°$ from vertical. If it can't make it, it should give up now and come down in the open sea.

  How many meters of sideways reach does it have to spare? Make it negative if the ship is out of reach. Treat the mass as constant, leave out drag, and use $g = 9.81\,\text{m/s}^2$.
answer: spare
unit: m
abs: 12
hints:
  - Work out the vertical command first. It doesn't depend on the ship at all.
  - Two different things could stop it from pushing sideways any harder. Which one does it run into first?
  - The largest sideways command comes at the start, and again at the end.
solution: |
  The vertical part is settled before we think about the ship. Steady deceleration means $t_{go} = 2h/v_d = {{T:4}}\,\text{s}$, at $v_d^2/(2h) = {{dc:.3f}}\,\text{m/s}^2$, so the upward part of the command is ${{dc:.3f}} + 9.81 = {{up:.3f}}\,\text{m/s}^2$ all the way down.

  What's left for going sideways? The lean allows

  $$a_x \le {{up:.3f}} \times \tan {{th}}° \approx {{at:.2f}}\,\text{m/s}^2$$

  and the thrust, which may come to $760/{{m}} = {{amax:.3f}}\,\text{m/s}^2$ altogether, allows

  $$a_x \le \sqrt{ {{amax:.3f}}^2 - {{up:.3f}}^2} \approx {{af:.2f}}\,\text{m/s}^2$$

  The smaller one counts, ${{ax:.2f}}\,\text{m/s}^2$. The law's sideways command is largest at the two ends, where it's $6d/t_{go}^2$, so the farthest ship the booster can reach is at

  $$d = \frac{a_x\,t_{go}^2}{6} = \frac{ {{ax:.2f}} \times {{T:4}}^2}{6} \approx {{reach:3}}\,\text{m}$$

  Take off the ${{d}}\,\text{m}$ it needs and ${{spare:.0f}}\,\text{m}$ is left. If that's negative, the booster should turn away while it still has the height to do it.
```

:::recap
- Four boundary conditions (now and at $t_{go}$) fix a constant-jerk trajectory: $\mathbf{a}_{\text{cmd}} = 6(\mathbf{r}_t - \mathbf{r})/t_{go}^2 - (4\mathbf{v} + 2\mathbf{v}_t)/t_{go} - \mathbf{g}$.
- The law is state feedback with gains $6/t_{go}^2$ and $4/t_{go}$: the damping ratio stays at about 0.82 and the speed of response grows as $1/t_{go}$. The command is frozen in the last second or two.
- The thrust is $m\lVert\mathbf{a}_{\text{cmd}}\rVert$, the throttle is that divided by $F_{\max}$, and the tilt is $\arctan(a_{\text{horiz}}/a_{\text{up}})$. Attitude control points the vehicle along $\mathbf{a}_{\text{cmd}}$.
- $t_{go} = 2h/|v|$ gives zero jerk, the constant-deceleration landing burn. A shorter $t_{go}$ puts the braking late, a longer one puts it early.
- Real landings must respect thrust bounds, tilt and glideslope. Polynomial guidance ignores them, which is why newer landing guidance is built on optimization.
:::
