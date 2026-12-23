---
id: convex-landing
title: Fuel-Optimal Landing and Convex Optimization
summary: How a landing trajectory that uses the least propellant, and is guaranteed to respect the vehicle's limits, can be computed on board in milliseconds.
minutes: 100
prereqs:
  - landing-guidance
  - optimization
exercises:
  - optimization
  - powered-descent
objectives:
  - Write a powered descent as a cost, unknowns and limits, and say which of the limits are convex
  - Compute a one-dimensional min–max landing, and say from the gravity loss why it beats a gentler one
  - Explain how lossless convexification deals with the lowest throttle setting, and check a solver's answer for it
  - Say what convexity gives flight software (above all a known worst case), and what successive convexification does without it
practice:
  - finish-the-throttle-up
  - annulus-midpoint
  - can-this-be-flown
  - shut-it-off
  - the-flat-floor
  - is-the-solver-fast-enough
  - a-lander-beside-a-habitat
terms:
  - convex-optimization
  - lossless-convexification
  - bang-bang-control
  - second-order-cone-program
  - successive-convexification
  - model-predictive-control
notes: 'Intuition first; readers are comfortable with math, but this must stay digestible. Non-convex: thrust lower bound
  (annulus), relaxed with slack Γ ≥ ‖T‖ (Açıkmeşe & Ploen/Blackmore; "G-FOLD"). Why convex matters: no bad
  local minima, guaranteed convergence, hence certifiable for flight. Widget bang-bang-landing (built for this lesson):
  test rocket 1-D fuel-optimal min→max vs polynomial guidance. Note: in 1-D the optimum has one switch (min→max);
  max–min–max needs a horizontal component, said explicitly in the text.'
---

In the summer of 2013 a small rocket called Xombie, built by Masten Space Systems, flew a series of test hops in the Mojave Desert. On one of them it climbed, and started down toward a landing point that was deliberately wrong. Then its flight computer was switched over to a new algorithm. In a fraction of a second the algorithm worked out a fuel-optimal path to the real target, about 750 meters away, one that kept within every limit on the engine's thrust and pointing, and the rocket flew that path to a soft landing.

The algorithm was G-FOLD, developed at JPL for landing on Mars. Its central idea was published by Behçet Açıkmeşe and Scott Ploen in 2007, and when you first hear it, it sounds as if it can't work. You take an optimization problem that's hard to solve reliably, swap it for an easier one, and then prove that the easier one has exactly the same answer.

Lars Blackmore, a co-author in that line of work, went on to lead the Falcon 9 landing effort, and he has written publicly that the boosters' landing guidance solves [[convex-optimization|convex optimization]] problems on board. The details of the flight software aren't public. The ideas are, though, and they fit in one lesson.

## Landing as an optimization problem

[Polynomial guidance](lesson:landing-guidance) picked a time to go, worked out the acceleration that would bring the vehicle to the pad at rest in exactly that time, and only then checked whether the engine could produce it. Let's turn the question around and ask which of all the trajectories the vehicle can really fly uses the least propellant.

The propellant is the cost, and an engine burns it at a rate set by its thrust. The [[effective-exhaust-velocity|exhaust velocity]] is defined so that thrust is mass flow times exhaust velocity, $F = \dot m\,v_e$. In this lesson I'll write the thrust vector as $\mathbf T$, the way the papers on this method do, so its size $\lVert\mathbf T\rVert$ is the $F$ of the other lessons. A thrust of $\lVert\mathbf T\rVert$ newtons uses up $\lVert\mathbf T\rVert/v_e$ kilograms a second, and the whole landing uses $\int\lVert\mathbf T\rVert/v_e\,dt$. Since $v_e$ is a constant of the engine, dividing by it can't change which trajectory is cheapest, so we drop it and minimize $\int\lVert\mathbf T\rVert\,dt$.

The vehicle obeys Newton's second law with gravity, $\ddot{\mathbf r} = \mathbf T/m + \mathbf g$, and its mass goes down at the rate we just found, $\dot m = -\lVert\mathbf T\rVert/v_e$.

The limits are the list from the end of [the last lesson](lesson:landing-guidance), written now as conditions on the thrust vector and on the path. The engine's [[throttle-range|throttle range]] keeps the size of the thrust between a minimum $\rho_1$ and a maximum $\rho_2$. The thrust mustn't tilt more than $\theta_{\max}$ from vertical. Its upward component is $\hat{\mathbf z}\cdot\mathbf T = \lVert\mathbf T\rVert\cos\theta$, with $\hat{\mathbf z}$ the unit vector pointing up, so requiring that to be at least $\lVert\mathbf T\rVert\cos\theta_{\max}$ is the same as requiring $\theta \le \theta_{\max}$. The vehicle must stay inside the [[glideslope-constraint|glideslope]] cone, its altitude at least $\tan\gamma_{gs}$ times its horizontal distance from the pad. And at the final time $t_f$ it must be at the pad, which we put at the origin, with zero velocity. All together:

$$
\begin{aligned}
\text{minimize}\quad & \int_0^{t_f} \lVert\mathbf{T}\rVert\,dt \qquad \text{(propellant used is } \textstyle\int \lVert\mathbf{T}\rVert/v_e\,dt\text{)} \\
\text{subject to}\quad & \ddot{\mathbf{r}} = \mathbf{T}/m + \mathbf{g}, \qquad \dot m = -\lVert\mathbf{T}\rVert/v_e \\
& \rho_1 \le \lVert\mathbf{T}\rVert \le \rho_2 \qquad \text{(throttle range)} \\
& \hat{\mathbf{z}}\cdot\mathbf{T} \ge \lVert\mathbf{T}\rVert\cos\theta_{\max} \qquad \text{(tilt limit)} \\
& \text{glideslope cone}, \qquad \mathbf{r}(t_f) = \mathbf{0},\ \mathbf{v}(t_f) = \mathbf{0}
\end{aligned}
$$

What we're solving for is a whole function, the thrust history $\mathbf T(t)$ from now to touchdown, and choosing a function to make a cost as small as possible is an [[optimal-control]] problem. A computer can't search over every function, so we chop the burn into $N$ short intervals, typically a few dozen to a hundred, and make the thrust in each one a separate unknown. Three components of thrust per interval comes to a few hundred unknowns, an ordinary [[constraint|constrained]] optimization of the kind in [the optimization lesson](lesson:optimization), only bigger. The final time $t_f$ is handled by a search from outside: solve for several values of $t_f$ and keep the cheapest.

The real difference from polynomial guidance is that the limits are part of the problem from the start, so whatever the solver hands back already satisfies them, and nothing needs clipping afterward.

## Why the optimum is bang-bang

Before using any machinery, let's guess the answer in the simplest case: a vertical landing with the engine already lit.

For [the landing burn](lesson:powered-descent) we worked out what a vertical burn costs. A vehicle falling at $v_0$ that burns for a time $t$ and ends at rest needs

$$\Delta v = v_0 + g\,t$$

The $v_0$ is the speed to be killed, and there's no avoiding it. The $g\,t$ is the price of holding the vehicle up against gravity for $t$ seconds, the [[gravity-loss]], about 9.8 m/s of [[delta-v|Δv]] for every second the engine fires.

Now hold the mass constant, which is nearly true over a short landing. The propellant, $\int\lVert\mathbf T\rVert\,dt/v_e$, can then be written $(m/v_e)\int(\lVert\mathbf T\rVert/m)\,dt$, and that integral is the $\Delta v$. So the propellant is $m\,\Delta v/v_e$, and with $v_0$ fixed, the only thing in it we can change is $t$. The cheapest landing is the quickest one. That isn't what the word "fuel" suggests at all. It suggests throttling back and coming down gently, which is the expensive way to land.

:::think
Suppose the engine can't throttle below some minimum, and that minimum is less than the thrust needed to hover, so on minimum thrust the vehicle keeps speeding up as it falls. What thrust profile would you guess is fuel-optimal now?

---

Stay at minimum thrust for as long as you can, letting gravity build up speed while you spend as little as possible, then go to full thrust and brake as late and as hard as you can. Minimum, then maximum, with one switch and no value in between.

It may seem odd that falling faster is cheaper. The extra speed does cost $\Delta v$ to remove, but the shorter flight saves more than that in gravity loss.
:::

Why nothing in between? On minimum thrust the vehicle gains speed toward the ground as fast as the engine allows, and on maximum thrust it sheds that speed in the fewest seconds. Any thrust between them either falls more slowly early on or brakes more gently at the end, so the flight takes longer, at another $g$ of $\Delta v$ for each extra second.

A control that only ever sits at one of its limits is called [[bang-bang-control|bang-bang]], and the landing isn't a special case. When the cost and the dynamics are both linear in the thrust magnitude, the optimizer is doing the same small thing at every instant: choosing a number between $\rho_1$ and $\rho_2$ to make a straight-line function of it as small as possible. A straight line on an interval is lowest at one end. Which end can change as the flight goes on, and that's a switch. Pontryagin's principle, the central result of optimal control, makes this precise and lets us count the switches.

:::derivation[Where max–min–max comes from]
I'll hold the mass constant to keep the algebra short. Pontryagin's principle works much like the [[lagrange-multiplier|Lagrange multipliers]] of the optimization lesson, except that the constraints are now equations of motion that hold at every instant, so each gets a multiplier that varies with time, a costate, like the prices in [ascent guidance](lesson:ascent-guidance): $\boldsymbol\lambda_r(t)$ for $\dot{\mathbf r} = \mathbf v$ and $\boldsymbol\lambda_v(t)$ for $\dot{\mathbf v} = \mathbf T/m + \mathbf g$. The rate at which cost piles up, plus each costate times the rate of change of its state, makes the Hamiltonian,

$$H = \lVert\mathbf{T}\rVert + \boldsymbol\lambda_r\cdot\mathbf{v} + \boldsymbol\lambda_v\cdot(\mathbf{T}/m + \mathbf{g})$$

and the principle says two things: the optimal $\mathbf{T}$ minimizes $H$ at each instant (in the ascent it maximized $H$, because there we counted worth and here we count cost), and each costate changes at minus the derivative of $H$ with respect to its own state.

The costates come first. $H$ doesn't contain $\mathbf r$, so $\dot{\boldsymbol\lambda}_r = -\partial H/\partial\mathbf{r} = 0$ and $\boldsymbol\lambda_r$ is constant. $H$ contains $\mathbf v$ only in $\boldsymbol\lambda_r\cdot\mathbf v$, so $\dot{\boldsymbol\lambda}_v = -\partial H/\partial\mathbf{v} = -\boldsymbol\lambda_r$, also constant, which makes $\boldsymbol\lambda_v(t) = \boldsymbol\lambda_v(0) - \boldsymbol\lambda_r\,t$ a **linear function of time**.

Now minimize $H$ over the thrust, split into its magnitude $\lVert\mathbf{T}\rVert$ and a direction. The direction appears only in $\boldsymbol\lambda_v\cdot\mathbf T$, which for a given length is most negative when $\mathbf T$ points opposite to $\boldsymbol\lambda_v$ (that direction is Lawden's primer vector). Then $\boldsymbol\lambda_v\cdot\mathbf T = -\lVert\mathbf{T}\rVert\,\lVert\boldsymbol\lambda_v\rVert$, and

$$H = \lVert\mathbf{T}\rVert\left(1 - \frac{\lVert\boldsymbol\lambda_v(t)\rVert}{m}\right) + \ldots$$

where the dots are terms without $\lVert\mathbf{T}\rVert$. That's linear in $\lVert\mathbf{T}\rVert$, the straight line from before: we use $\rho_2$ when the bracket is negative, $\lVert\boldsymbol\lambda_v\rVert > m$, and $\rho_1$ when it's positive, $\lVert\boldsymbol\lambda_v\rVert < m$.

So everything turns on when the length of $\boldsymbol\lambda_v$ is above $m$. The length of a vector that varies linearly in time is the square root of a quadratic in $t$, and that's a convex function: its graph is a single valley. A single valley can dip below a horizontal line over at most one stretch of time. The thrust is at minimum during that stretch and at maximum on either side of it, so the profile is **max, then min, then max**, where any of the arcs may have zero length.

In one dimension, with the thrust pointing only up, there's no direction to choose and $\lambda_v$ is a single number changing linearly in time, so the bracket, now $1 + \lambda_v/m$, is a straight line in $t$ and crosses zero at most once. Only one switch survives, and for a landing it goes from min to max. The opening max arc appears when there is horizontal velocity to remove or a divert to begin.
:::

```problem
id: landing-dv-gravity
type: expression
level: 1
quick: true
prompts:
  - |
    A vertical landing burn starts at descent speed $v_0$ and lasts a time $t$, ending at rest. Ignoring drag, how much $\Delta v$ (the integral of thrust over mass, $\int \lVert\mathbf T\rVert/m\,dt$) does the engine deliver? Use $g$ for gravity.
  - |
    Write the $\Delta v$ an engine must deliver to stop a vehicle falling at $v_0$ if the burn lasts a time $t$ (vertical, no drag, gravity $g$).
vars: {v0: [10, 300], t: [5, 40], g: [1, 10]}
lhs: \Delta v
catch:
  - answer: v0
    say: That's the speed to get rid of. What does gravity do while the burn lasts?
  - answer: v0 - g * t
    say: Which way does gravity pull while the engine is slowing the vehicle down?
answer: v0 + g*t
answerTex: v_0 + g\,t
solution: |
  Take up as positive, so the vehicle starts at velocity $-v_0$ and ends at $0$. Along the vertical, with the thrust $\lVert\mathbf T\rVert$ pointing up, $\dot v = \lVert\mathbf T\rVert/m - g$. Integrate both sides over the burn: the left gives the change in velocity, and the right gives what the engine delivered minus what gravity took away in the time $t$,

  $$0 - (-v_0) = \int \lVert\mathbf T\rVert/m\,dt - g\,t \quad\Longrightarrow\quad \Delta v = v_0 + g\,t$$

  You can't avoid the first term, since that speed has to go somewhere. The second is the gravity loss, and it's the reason fuel-optimal landings are short and hard.
```

## The test rocket, flown both ways

The figure flies the test rocket both ways: the one-dimensional optimum, solved exactly with its one switch found numerically, and polynomial guidance with your choice of $t_{go}$.

::widget{name="bang-bang-landing"}

At the default descent speed, even the best $t_{go}$ that keeps polynomial guidance inside the throttle range costs about 17% more propellant than the optimum, and a comfortable-looking 20 s costs nearly 50% more.

Where does the optimum make its switch? Call the height now $h$ and the falling speed now $v_0$, and hold the mass constant. On minimum thrust the vehicle still speeds up on its way down, at some steady rate $a_1$ (less than $g$, because the engine is carrying part of the weight). On full thrust it slows down at a steady rate $a_2$. It should go to full thrust at the last height from which full thrust can still stop it, which is the [ignition altitude](lesson:powered-descent) over again. What's new is that we don't know how fast it'll be falling when it gets there, because that depends on how far it has come.

:::think
Find the height $h_1$ at which the vehicle should switch from minimum to full thrust.

```formula
lhs: h_1
answer: (v0^2 + 2 * a1 * h) / (2 * (a1 + a2))
vars: [h, v0, a1, a2]
catch:
  - answer: v0^2 / (2 * a2)
    say: That would be right if it were still falling at the speed it has now. It has been speeding up in the meantime.
  - answer: (v0^2 + 2 * a1 * h) / (2 * a2)
    say: This lets it speed up all the way to the ground. Over what distance does it really speed up?
  - answer: (v0^2 + 2 * a1 * h) / (2 * (a2 - a1))
    say: Nearly. Check the sign when you gather the two terms that have the switch height in them.
```

---

Write the speed at the switch, $v_1$, twice. On the way from $h$ down to $h_1$ the vehicle gains speed at $a_1$, and from $h_1$ to the ground it has to lose all of it at $a_2$:

$$v_1^2 = v_0^2 + 2a_1(h - h_1), \qquad v_1^2 = 2a_2h_1$$

Set the two equal and gather the $h_1$ terms on one side, $2(a_1 + a_2)\,h_1 = v_0^2 + 2a_1h$, so

$$h_1 = \frac{v_0^2 + 2a_1h}{2(a_1 + a_2)}$$

Try it on a case we know. If the vehicle is already at the last possible height, $h = v_0^2/(2a_2)$, the formula gives $h_1 = h$, and it says to switch now.
:::

:::example[Min–max versus constant deceleration]
The test rocket, the small single-engine vehicle that takes off and lands vertically and serves as the example vehicle of the control lessons, is 400 m up, descending at 30 m/s, with its engine lit. Take its mass as a constant $1{,}700\,\text{kg}$, its thrust as lying between $\rho_1 = 12\,\text{kN}$ and $\rho_2 = 30\,\text{kN}$, and $v_e = 250 \times 9.81 \approx 2{,}452\,\text{m/s}$. Find the fuel-optimal switch time and propellant, and compare them with a landing at constant deceleration.

---

The figure starts from this height and speed, though it lets the mass fall as propellant burns, so its readouts differ a little. The gentle landing takes far longer, so we expect it to cost more. Let's see how much. We're after propellant, and an engine at a steady thrust uses it in proportion to the time it runs, so it's the length of each arc we need. That's why I'll look for the switch as a time here, and not as a height.

Each arc of the optimum has a constant acceleration. On minimum thrust the engine holds up less than the weight, so the vehicle still speeds up downward, at $a_1 = 9.81 - 12{,}000/1{,}700 = 2.75\,\text{m/s}^2$. On maximum thrust it slows at $a_2 = 30{,}000/1{,}700 - 9.81 = 7.84\,\text{m/s}^2$.

Say the switch comes after $t_1$ seconds. By then the vehicle is falling at $v_1 = 30 + 2.75\,t_1$, at a height $h_1 = 400 - 30\,t_1 - 1.375\,t_1^2$ (half of 2.75 is 1.375). Full thrust stops it in a distance $v_1^2/(2a_2)$, and that has to be exactly the height left, so $v_1^2 = 2a_2h_1$:

$$(30 + 2.75\,t_1)^2 = 2 \times 7.84 \times (400 - 30\,t_1 - 1.375\,t_1^2)$$

Multiplied out, that's $900 + 165\,t_1 + 7.56\,t_1^2 = 6{,}272 - 470\,t_1 - 21.56\,t_1^2$. Gathering everything on one side gives, to three figures, the quadratic $29.1\,t_1^2 + 635\,t_1 - 5{,}370 = 0$, and its positive root is the one that makes sense for a time:

$$t_1 = \frac{-635 + \sqrt{635^2 + 4 \times 29.1 \times 5{,}370}}{2 \times 29.1} = 6.51\,\text{s}$$

From that come the speed at the switch and the braking time at full thrust:

$$v_1 = 30 + 2.75 \times 6.51 = 47.9\,\text{m/s}, \qquad t_2 = v_1/a_2 = 47.9/7.84 = 6.11\,\text{s}$$

(As a check, our formula puts the switch at a height of $(30^2 + 2 \times 2.75 \times 400)/(2 \times 10.59) \approx 146\,\text{m}$, and stopping from $47.9\,\text{m/s}$ at $7.84\,\text{m/s}^2$ takes $47.9^2/(2 \times 7.84) \approx 146\,\text{m}$.)

Thrust times time is impulse, and dividing it by $v_e$ gives kilograms, so the propellant is $(12{,}000 \times 6.51 + 30{,}000 \times 6.11)/2{,}452 \approx 107\,\text{kg}$.

The gentle landing decelerates at $v^2/(2h) = 1.125\,\text{m/s}^2$, the zero-jerk case of polynomial guidance. Its average speed is half of 30 m/s, so it takes $2h/v = 26.7\,\text{s}$, at a thrust of $1{,}700 \times (9.81 + 1.125) = 18{,}590\,\text{N}$ to supply the deceleration and hold up the weight. That uses $18{,}590 \times 26.7/2{,}452 \approx 202\,\text{kg}$.

So the gentle landing uses almost twice the propellant. Both landings remove the same 30 m/s, but the optimum flies for 12.6 s and pays about 124 m/s of gravity loss, while the gentle landing flies for 26.7 s and pays 262 m/s.
:::

```problem
id: finish-the-throttle-up
level: 1
params:
  m: {range: [27, 30], step: 0.5}
  v: {range: [230, 270], step: 10}
  h: {range: [1900, 2800], step: 100}
derived:
  lo: 338 / m - 9.81
  hi: 845 / m - 9.81
  h1: (v^2 - 2 * lo * h) / (2 * (hi - lo))
require: [h1 < h - 300, h1 > 400]
prompt: |
  This one is half done, and you finish it.

  A booster of ${{m}}\,\text{t}$ is ${{h}}\,\text{m}$ up, falling at ${{v}}\,\text{m/s}$, and its engine is already running at its lowest setting, $338\,\text{kN}$. It can't be shut down and lit again. For the cheapest landing it should stay at that setting for as long as it can and then go to its full $845\,\text{kN}$. At what altitude should it go to full thrust? Treat the mass as constant, leave out drag, and use $g = 9.81\,\text{m/s}^2$.

  **First,** the two thrust settings. This engine is too strong to let the booster speed up even at its lowest, so the booster loses speed on both arcs, at

  $$b_1 = \frac{338}{ {{m}} } - 9.81 = {{lo:4}}\,\text{m/s}^2, \qquad a_2 = \frac{845}{ {{m}} } - 9.81 = {{hi:4}}\,\text{m/s}^2$$

  **Second,** by the time it has come down to the altitude $h_1$ its speed is given by

  $$v_1^2 = {{v}}^2 - 2 \times {{lo:4}} \times ({{h}} - h_1)$$

  **Third,** say what $v_1$ has to be for full thrust to finish the job from there, and find $h_1$.
answer: h1
unit: m
hints:
  - From $h_1$ down, the booster loses all of $v_1$ at the rate $a_2$, and it has a distance $h_1$ to do it in.
solution: |
  From $h_1$ full thrust has to take away everything that's left, so $v_1^2 = 2a_2h_1$. Put that next to the second line:

  $$2 \times {{hi:4}}\,h_1 = {{v}}^2 - 2 \times {{lo:4}} \times ({{h}} - h_1)$$

  and gather the $h_1$ terms:

  $$h_1 = \frac{ {{v}}^2 - 2 \times {{lo:4}} \times {{h}} }{2 \times ({{hi:4}} - {{lo:4}})} \approx {{h1:3}}\,\text{m}$$

  It's the formula from the lesson with $a_1 = -b_1$, because here the first arc is a slow braking and not a fall. The reason for waiting is the same as before. The longer the booster stays fast, the sooner it's down, and the less it pays gravity.
```

```problem
id: switch-time
level: 2
params:
  h: {range: [250, 600], step: 50}
  vd: {range: [15, 45], step: 5}
  m: {range: [1300, 1800], step: 100}
derived:
  a1: 9.81 - 12000 / m
  a2: 30000 / m - 9.81
  v1: sqrt(vd^2 - a1 * (vd^2 - 2 * a2 * h) / (a1 + a2))
  t1: (v1 - vd) / a1
  t2: v1 / a2
prompt: |
  The test rocket (constant mass ${{m}}\,\text{kg}$, thrust between $12\,\text{kN}$ and $30\,\text{kN}$, $g = 9.81\,\text{m/s}^2$) is ${{h}}\,\text{m}$ up and descending at ${{vd}}\,\text{m/s}$, with its engine lit. On the fuel-optimal min→max profile, how long does it stay at minimum thrust before switching to full thrust?
answer: t1
unit: s
hints:
  - Work out the net downward acceleration on minimum thrust, $a_1$, and the net deceleration on full thrust, $a_2$.
  - At the switch, the speed $v_1$ and the height $h_1$ have to satisfy $v_1^2 = 2a_2h_1$. Write both in terms of $t_1$ and solve the quadratic.
solution: |
  First the two accelerations. On minimum thrust, $a_1 = 9.81 - 12{,}000/{{m}} = {{a1}}\,\text{m/s}^2$, so the vehicle is still speeding up. On full thrust it slows at $a_2 = 30{,}000/{{m}} - 9.81 = {{a2}}\,\text{m/s}^2$.

  At the switch, $v_1 = v_d + a_1t_1$ and $h_1 = h - v_dt_1 - \tfrac12 a_1t_1^2$. You could put these into $v_1^2 = 2a_2h_1$ and solve the quadratic for $t_1$, as in the worked example, but there's a shorter road to the speed. Eliminating $t_1$ between the two expressions gives the constant-acceleration relation $v_1^2 = v_d^2 + 2a_1(h - h_1)$, and the switch condition says $h_1 = v_1^2/(2a_2)$. Substitute that, collect the $v_1^2$ terms, and rearrange:

  $$v_1^2 = \frac{a_2(v_d^2 + 2a_1h)}{a_1 + a_2} = v_d^2 - \frac{a_1(v_d^2 - 2a_2h)}{a_1 + a_2} \quad\Longrightarrow\quad v_1 = {{v1:5}}\,\text{m/s}$$

  (I've kept five figures, because the next step subtracts, and a subtraction uses some of them up.) The vehicle gained that speed at $a_1$, starting from $v_d$, so the time it took is

  $$t_1 = \frac{v_1 - v_d}{a_1} = \frac{ {{v1:5}} - {{vd}} }{ {{a1}} } \approx {{t1:3}}\,\text{s}$$

  The full-thrust arc then lasts $v_1/a_2 = {{t2:3}}\,\text{s}$.
```

```problem
id: optimal-vs-gentle
level: 3
params:
  h: {range: [250, 600], step: 50}
  vd: {range: [15, 45], step: 5}
  m: {range: [1300, 1800], step: 100}
derived:
  ve: 250 * 9.80665
  a1: 9.81 - 12000 / m
  a2: 30000 / m - 9.81
  v1: sqrt(vd^2 - a1 * (vd^2 - 2 * a2 * h) / (a1 + a2))
  t1: (v1 - vd) / a1
  t2: v1 / a2
  popt: (12000 * t1 + 30000 * t2) / ve
  tcd: 2 * h / vd
  Fcd: m * (9.81 + vd^2 / (2 * h))
  pcd: Fcd * tcd / ve
  extra: pcd - popt
require: Fcd < 30000
prompt: |
  The test rocket (constant mass ${{m}}\,\text{kg}$, thrust $12$–$30\,\text{kN}$, $I_{sp} = 250\,\text{s}$, $g = 9.81\,\text{m/s}^2$) is ${{h}}\,\text{m}$ up and descending at ${{vd}}\,\text{m/s}$. How many kilograms **more** propellant does a constant-deceleration landing (polynomial guidance with zero jerk) use than the fuel-optimal min→max profile?
answer: extra
unit: kg
tolerance: 0.04
hints:
  - For the optimum, find the time on minimum thrust, $t_1$, and the time on full thrust, $t_2$, as in the worked example. The propellant is $(\rho_1t_1 + \rho_2t_2)/v_e$.
  - The constant deceleration is $v_d^2/(2h)$, held for a time $2h/v_d$, with a thrust of $m\big(g + v_d^2/(2h)\big)$.
solution: |
  The optimum first. The accelerations are $a_1 = {{a1}}$ and $a_2 = {{a2}}\,\text{m/s}^2$, the speed at the switch is $v_1 = {{v1:4}}\,\text{m/s}$, and so the two arcs last $t_1 = {{t1:4}}\,\text{s}$ and $t_2 = {{t2:4}}\,\text{s}$. The impulse of each arc divided by $v_e = 250 \times 9.807 = {{ve:4}}\,\text{m/s}$ gives the propellant:

  $$m_{p,\text{opt}} = \frac{12{,}000 \times {{t1:4}} + 30{,}000 \times {{t2:4}}}{ {{ve:4}} } \approx {{popt:3}}\,\text{kg}$$

  Now the constant deceleration. The engine has to hold up the weight and supply the deceleration, a thrust of ${{m}}\,(9.81 + {{vd}}^2/(2 \times {{h}})) = {{Fcd:4}}\,\text{N}$, and it keeps that up for $2h/v_d = {{tcd}}\,\text{s}$:

  $$m_{p,cd} = \frac{ {{Fcd:4}} \times {{tcd}} }{ {{ve:4}} } \approx {{pcd:3}}\,\text{kg}$$

  With more figures kept in each, the gentle landing costs ${{pcd:.2f}} - {{popt:.2f}} = {{extra:3}}\,\text{kg}$ more, and all of it is gravity loss from flying longer.
```

```problem
id: shut-it-off
level: 3
params:
  h: {range: [300, 600], step: 50}
  v0: {range: [15, 40], step: 5}
  m: {range: [1400, 1800], step: 100}
  f: {choice: [0.4, 0.5, 0.6, 0.7, 1.3, 1.4, 1.5, 1.6]}
derived:
  a2: 30000 / m - 9.81
  a1: 9.81 - 12000 / m
  h1: (v0^2 + 2 * a1 * h) / (2 * (a1 + a2))
  v1: sqrt(2 * a2 * h1)
  t1: (v1 - v0) / a1
  t2: v1 / a2
  pa: (12000 * t1 + 30000 * t2) / 2452
  h1c: (v0^2 + 2 * 9.81 * h) / (2 * (9.81 + a2))
  v1c: sqrt(2 * a2 * h1c)
  t2c: v1c / a2
  pb: 30000 * t2c / 2452
  save: pa - pb
  R: round(2 * save * f) / 2
  gain: save - R
require: abs(gain) > 2
prompt: |
  The test rocket is ${{h}}\,\text{m}$ above its pad, coming down at ${{v0}}\,\text{m/s}$ with its engine at the lowest setting. It has a mass of ${{m}}\,\text{kg}$. The engine gives $12$ to $30\,\text{kN}$, with $v_e = 2{,}452\,\text{m/s}$.

  So far these landings have been flown the cheapest way they can be with the engine lit all the time. Someone points out that the engine burns propellant for nothing while the rocket is only falling. Why not shut it off now, and light it again for the braking? Lighting it again uses ${{R:.1f}}\,\text{kg}$ of propellant that gives no thrust.

  How many kilograms does shutting it off save over the whole landing? Make it negative if it's better to leave the engine running. Treat the mass as constant, assume the engine lights at full thrust when it's told to, leave out drag, and use $g = 9.81\,\text{m/s}^2$.
answer: gain
unit: kg
abs: 1
hints:
  - There are two landings to work out. How do they differ? Only in how the first part is flown.
  - With the engine off, the rocket speeds up at $g$ itself. That moves the switch.
solution: |
  Both landings are a fall followed by a braking at full thrust, at $a_2 = 30{,}000/{{m}} - 9.81 = {{a2:4}}\,\text{m/s}^2$. They differ in the fall.

  With the engine left on, the rocket speeds up at $a_1 = 9.81 - 12{,}000/{{m}} = {{a1:4}}\,\text{m/s}^2$. The switch comes at $h_1 = (v_0^2 + 2a_1h)/\big(2(a_1 + a_2)\big) = {{h1:4}}\,\text{m}$, where it's falling at $v_1 = \sqrt{2a_2h_1} = {{v1:4}}\,\text{m/s}$. The two arcs last $(v_1 - v_0)/a_1 = {{t1:4}}\,\text{s}$ and $v_1/a_2 = {{t2:4}}\,\text{s}$, and the propellant is

  $$\frac{12{,}000 \times {{t1:4}} + 30{,}000 \times {{t2:4}} }{2{,}452} \approx {{pa:4}}\,\text{kg}$$

  With the engine off, $a_1$ is $9.81$. The same formulas give $h_1 = {{h1c:4}}\,\text{m}$ and $v_1 = {{v1c:4}}\,\text{m/s}$, and only the braking burns anything, for ${{t2c:4}}\,\text{s}$:

  $$\frac{30{,}000 \times {{t2c:4}} }{2{,}452} \approx {{pb:4}}\,\text{kg}$$

  That's ${{save:.1f}}\,\text{kg}$ less, and lighting the engine again takes back ${{R:.1f}}$. The balance is ${{gain:.1f}}\,\text{kg}$. The saving comes from being on the ground sooner. The propellant burned during the fall isn't wasted, because it takes away speed that would have to be removed later. Its fault is that it makes the flight longer.

  Even with a few kilograms to be had, I'd want to know how often this engine fails to light before I staked the rocket on it.
```

## The obstacle: a ring of allowed thrust

The problem as we've written it has a flaw that matters a great deal to flight software: it isn't convex.

Remember the picture from [the optimization lesson](lesson:optimization). A [[convex-function|convex]] function has a single valley: the straight line between any two points on its graph never passes below the graph. A convex problem, a convex cost over a convex region of allowed points, has only that one valley, so every path that keeps going downhill ends at the same bottom. A non-convex problem can have several, and a solver that starts in the wrong one may report a "minimum" that isn't the best, or wander and never converge at all. On a booster falling at 200 m/s, a solver that hasn't converged hasn't given an answer anyone can use.

The culprit is the lower bound on thrust. Draw all the allowed thrust vectors in two dimensions, every $\mathbf T$ with $\rho_1 \le \lVert\mathbf{T}\rVert \le \rho_2$. The upper bound alone would give a filled disk, which is convex. The lower bound punches a hole in the middle, leaving an **annulus**, a ring. (In three dimensions it's a thick spherical shell, with the same trouble.)

:::think
A set is convex if the straight line between any two of its points stays inside it. Find two allowed thrust vectors whose midpoint is *not* allowed. Then consider: if the thrust could only point straight up (one dimension), would the set be convex?

---

Take $\mathbf{T}$ and $-\mathbf{T}$, both of magnitude $\rho_2$. Their midpoint is $\mathbf{0}$, right in the hole. You don't need anything so extreme, though: any two vectors of magnitude $\rho_1$ pointing different ways have a midpoint shorter than $\rho_1$. The ring isn't convex.

In one dimension, with the thrust pointing only up, the allowed set is the interval $[\rho_1, \rho_2]$, which has no hole and is convex. The difficulty appears only once the thrust can point in more than one direction, which is exactly when the vehicle needs to steer.
:::

The other limits cause no trouble. The tilt limit is a cone, which is convex, and so is the glideslope. Of all the limits, only the hole spoils the convexity, and it's there for a plain physical reason: the engine can't run below its [[minimum-throttle|minimum throttle]]. The left half of the drawing in the next section shows the ring, with a chord whose midpoint falls in the hole.

```problem
id: annulus-midpoint
level: 2
params:
  r1: {range: [30, 60], step: 5}
  rho: {range: [50, 90], step: 5}
require: rho >= r1 + 10
derived:
  ang: acosd(r1 / rho)
  ang2: 2 * ang
prompt: |
  An engine can throttle between ${{r1}}\%$ and $100\%$. Two thrust commands, each at ${{rho}}\%$ throttle, point at $+\theta$ and $-\theta$ from vertical. Their average (the midpoint, which a convex set would have to contain) points straight up. Above what angle $\theta$, in degrees, is the midpoint below minimum throttle, and so outside the allowed set?
answer: ang
unit: °
tolerance: 0.02
hint: The midpoint of two vectors of equal length at $\pm\theta$ has a length equal to their length times $\cos\theta$.
solution: |
  Average the two vectors. Their horizontal parts are equal and opposite, so they cancel, and their vertical parts are both ${{rho}}\%\times\cos\theta$, so the midpoint points straight up with that length. It drops below ${{r1}}\%$ when

  $$\cos\theta < \frac{ {{r1}} }{ {{rho}} } \quad\Longrightarrow\quad \theta > \arccos\frac{ {{r1}} }{ {{rho}} } = {{ang:3}}°$$

  So any two legal thrust vectors at this throttle that are more than ${{ang2:3}}°$ apart have an illegal midpoint, and the closer the throttle is to its minimum, the smaller that angle gets. The allowed set has a hole in it, so it isn't convex.
```

## Lossless convexification

The fix is to add one new variable at each time step, a number $\Gamma$ called a **slack**, and rewrite the thrust constraints and the cost in terms of it:

$$\lVert\mathbf{T}\rVert \le \Gamma, \quad\; \rho_1 \le \Gamma \le \rho_2, \quad\; \text{cost} = \int\Gamma\,dt$$

I think of $\Gamma$ as the thrust we pay for and $\mathbf T$ as the thrust we get. The throttle limits and the propellant bill both apply to what we pay for, and the one link between the two is that we can't get more than we paid for.

Why does that help? Look at the allowed set in the space of $(\mathbf{T}, \Gamma)$, with $\Gamma$ as an extra axis. The condition $\lVert\mathbf{T}\rVert \le \Gamma$ puts the point inside a solid cone standing on its tip at the origin and opening upward along the $\Gamma$ axis, and $\rho_1 \le \Gamma \le \rho_2$ keeps the slice of it between two heights. The cone is convex, the slab between two planes is convex, and so is their overlap, since a chord between two points that lie in both stays inside each. The hole has gone.

Not for free, though.

:::think
What did we let in when we got rid of the hole? Find a pair $(\mathbf T, \Gamma)$ that the new rules allow and the engine can't do.

---

Put $\Gamma = \rho_1$ and $\mathbf{T} = \mathbf{0}$. All the new rules are satisfied, and we're paying for minimum thrust and producing none, which is exactly the point in the hole that the lower bound was there to forbid. Any other $\mathbf T$ shorter than $\rho_1$ will do as well.
:::

So the new problem contains every thrust history the engine can fly, and some it can't. A larger problem like this, easier to solve than the original, is called a relaxation.

The drawing shows the idea. Stack a copy of the thrust plane at every height $\Gamma$. The engine's real options, a thrust of exactly the size paid for, form the surface of a cone, $\lVert\mathbf{T}\rVert = \Gamma$, between the heights $\rho_1$ and $\rho_2$, and that surface has the ring's trouble: a chord between two points on it passes through the inside. The relaxation fills the cone in, so the chord lies inside the set and every midpoint is allowed. The price is that the interior points, thrust paid for but not produced, have become legal too.

::figure[Making the thrust constraint convex. Left: the allowed thrusts form a ring, and the midpoint of two allowed thrusts can fall in the hole. Right: with the slack Γ as a third axis, the real engine lies on the surface of a cone; filling the cone in gives a convex set, and the optimum turns out to lie on the surface anyway.]{src="figures/convex-landing-ring-cone.svg" alt="Left: a shaded ring between radii rho one and rho two in the plane of thrust vectors. Two allowed thrust vectors near the outer edge are joined by a dashed chord whose midpoint lies in the central hole, so the set is not convex. Right: a cone with its apex at zero thrust and its axis the slack Gamma, cut between the heights Gamma equals rho one and Gamma equals rho two. Its slanted surface, where the magnitude of T equals Gamma, is what the engine can do; the solid between the two heights is shaded, and a chord between two surface points has its midpoint inside the solid, which is convex."}

So it looks as if the solver might now hand back a thrust history the engine can't fly. For the landing problem, it doesn't.

:::intuition[Why the relaxation is never exploited]
Paying for $\Gamma$ while using a shorter $\mathbf{T}$ amounts to buying thrust and throwing it away, and an optimizer only does that if it has nothing better to do with the propellant. Açıkmeşe and Ploen proved that for the landing problem, under mild conditions that hold in practice, the optimum never does it: at the solution, $\lVert\mathbf{T}\rVert = \Gamma$ everywhere. So the relaxed answer is a legal thrust history, and it's also optimal for the original problem. Nothing is lost in the relaxation, which is where the name [[lossless-convexification]] comes from.
:::

The proof uses Pontryagin's principle, as the max–min–max derivation did, along with some conditions on the problem that have to be checked, and it's beyond this book. That derivation does give a hint of it. With the cost charged on $\Gamma$, the thrust vector enters the Hamiltonian only through $\boldsymbol\lambda_v\cdot\mathbf T$, and for a given amount paid for, that's most negative with $\mathbf T$ pointing along $-\boldsymbol\lambda_v$ at its full length $\Gamma$, on the surface of the cone. A shorter thrust could only do as well where $\boldsymbol\lambda_v$ is zero, and that's the case the proof's conditions have to deal with. When they hold, the optimum of the filled cone lies on its surface, and a solver working on that convex problem hands back an answer the real engine can fly.

```problem
id: why-lossless
type: self
level: 2
prompts:
  - |
    In two or three sentences, explain why relaxing $\rho_1 \le \lVert\mathbf{T}\rVert$ to $\lVert\mathbf{T}\rVert \le \Gamma,\ \rho_1 \le \Gamma$ makes the problem convex, and why the relaxed solution still obeys the real engine's limits.
  - |
    A colleague objects that the slack-variable relaxation "lets the engine produce less than its minimum thrust". Explain what the relaxation is for, and why that does not happen at the optimum.
rubric:
  - The annulus (a hole in the middle) is non-convex; in (T, Γ) space the cone ‖T‖ ≤ Γ between two heights is convex
  - The relaxation admits points with ‖T‖ < Γ, which pay for thrust that is not produced
  - Fuel is charged on Γ, so wasting it is never optimal; the theorem of Açıkmeşe and Ploen shows ‖T‖ = Γ at the optimum, so ρ₁ ≤ ‖T‖ holds
solution: |
  The lower bound on thrust makes the allowed set a ring with a hole in it, and a ring isn't convex, because the midpoint of two allowed thrusts can land in the hole. Bring in $\Gamma$ and require $\lVert\mathbf{T}\rVert \le \Gamma$ with $\rho_1 \le \Gamma \le \rho_2$, and in the space of $(\mathbf T, \Gamma)$ the allowed set becomes a solid cone cut off between two heights, which is convex.

  The relaxation does allow $\lVert\mathbf{T}\rVert < \Gamma$, which would mean paying for thrust and not using it. But the cost is charged on $\Gamma$, so an optimum has no reason to waste any, and Açıkmeşe and Ploen proved that at the solution $\lVert\mathbf{T}\rVert = \Gamma$. The thrust therefore also satisfies $\rho_1 \le \lVert\mathbf{T}\rVert \le \rho_2$, and the relaxed answer is the true optimum.
```

```problem
id: can-this-be-flown
level: 2
cases:
  - {q: 12, qc: 30, bad: 0, verdict: "Every arrow is as long as the thrust paid for. The relaxation is tight, and the engine can fly every line."}
  - {q: 0, qc: 30, bad: 1, verdict: "On the fourth line the solver has paid for $12\\,\\text{kN}$ and used less, and the engine can't run that low. Somewhere the conditions behind the lossless result don't hold in this problem, and I'd find out where before I trusted the next answer."}
  - {q: 0, qc: 25, bad: 1, verdict: "On the fourth line the solver has paid for $12\\,\\text{kN}$ and used less, and the engine can't run that low. The second line is shorter than what was paid for as well, but $25\\,\\text{kN}$ is a thrust the engine can give, so that one wastes propellant in the plan and could still be flown."}
  - {q: 12, qc: 26, bad: 0, verdict: "On the second line the thrust is shorter than what was paid for, so the relaxation isn't tight there and the propellant bill is too high. But $26\\,\\text{kN}$ is a thrust the engine can give, so the line can be flown."}
params:
  low: {range: [7.5, 10.5], step: 0.5}
  a: {range: [14, 21], step: 1}
  b: {range: [5, 11], step: 1}
  c: {range: [10, 22], step: 1}
  dt: {choice: [1.5, 2, 2.5]}
derived:
  mg: if(bad == 1, low, q)
  x1: round(30 * sind(a), 1)
  z1: round(30 * cosd(a), 1)
  x2: round(qc * sind(b), 1)
  z2: round(qc * cosd(b), 1)
  x3: round(12 * sind(b - 3), 1)
  z3: round(12 * cosd(b - 3), 1)
  x4: 0 - round(mg * sind(c), 1)
  z4: round(mg * cosd(c), 1)
  x5: 0 - round(30 * sind(b), 1)
  z5: round(30 * cosd(b), 1)
  t2: dt
  t3: 2 * dt
  t4: 3 * dt
  t5: 4 * dt
  n1: hypot(x1, z1)
  n2: hypot(x2, z2)
  n3: hypot(x3, z3)
  n4: hypot(x4, z4)
  n5: hypot(x5, z5)
  miss: bad * (12 - n4)
prompt: |
  A landing program for the test rocket solves the relaxed problem, with the slack $\Gamma$. It has just reported "optimal" for a sideways divert, and it prints this plan:

  | Time (s) | $\Gamma$ (kN) | $T_x$ (kN) | $T_z$ (kN) |
  |:--:|:--:|:--:|:--:|
  | 0 | 30.0 | ${{x1:.1f}}$ | ${{z1:.1f}}$ |
  | ${{t2}}$ | 30.0 | ${{x2:.1f}}$ | ${{z2:.1f}}$ |
  | ${{t3}}$ | 12.0 | ${{x3:.1f}}$ | ${{z3:.1f}}$ |
  | ${{t4}}$ | 12.0 | ${{x4:.1f}}$ | ${{z4:.1f}}$ |
  | ${{t5}}$ | 30.0 | ${{x5:.1f}}$ | ${{z5:.1f}}$ |

  ($T_z$ is the upward part of the thrust.) The engine can give anything from $12$ to $30\,\text{kN}$, up to $25°$ from vertical. Your job is to pass the plan on to the flight computer or send it back.

  By how many kilonewtons does the worst line miss what the engine can do? Answer 0 if it can fly them all.
answer: miss
unit: kN
abs: 0.3
hints:
  - The throttle limits were put on $\Gamma$. What is it that the engine really has to produce?
solution: |
  $\Gamma$ keeps to the limits on every line, and it would whatever the thrust did, because the limits were imposed on $\Gamma$. The engine has to produce $\mathbf T$, so work out its size, $\sqrt{T_x^2 + T_z^2}$, line by line:

  | $\Gamma$ (kN) | $\lVert\mathbf T\rVert$ (kN) |
  |:--:|:--:|
  | 30.0 | ${{n1:.1f}}$ |
  | 30.0 | ${{n2:.1f}}$ |
  | 12.0 | ${{n3:.1f}}$ |
  | 12.0 | ${{n4:.1f}}$ |
  | 30.0 | ${{n5:.1f}}$ |

  {{verdict}} The answer is ${{miss:.1f}}\,\text{kN}$. (The leans are all under $25°$.)

  "Optimal" is a statement about the relaxed problem. That its answer is also good for the engine is a theorem with conditions, and it takes one line of code to check.
```

```problem
id: the-flat-floor
level: 3
params:
  m: {range: [27, 30], step: 0.5}
  th: {range: [20, 30], step: 1}
  t: {range: [5, 12], step: 1}
derived:
  Fl: 338 / cosd(th)
  ex: Fl - 338
  more: 1000 * ex * t / 2766
  W: m * 9.81
  lean: acosd(W / 338)
prompt: |
  A team wants its landing problem convex, and nobody has read about slack variables. Somebody finds a shortcut: "Drop $\lVert\mathbf T\rVert \ge \rho_1$, and ask that the *upward* part of the thrust be at least $\rho_1$. That's a flat floor under the allowed thrusts and there's no hole in it. And whatever it allows, the engine can do."

  All of that is true. We'd like to know what it costs.
steps:
  - ask: |
      The engine is pointed at an angle $\theta$ from vertical. What's the smallest thrust the shortcut allows?
    lhs: \lVert\mathbf T\rVert
    answer: rho1 / cos(theta)
    vars: {rho1: [10, 400], theta: [0.1, 0.8]}
    symbols: {rho1: \rho_1, theta: \theta}
    catch:
      - {answer: rho1, say: "That's what the engine itself allows. The shortcut puts the limit on the upward part of the thrust only."}
      - {answer: rho1 * cos(theta), say: "That's the upward part of a thrust that is as small as the engine allows. Here the upward part is what's given."}
    solution: |
      The upward part of a thrust at an angle $\theta$ is $\lVert\mathbf T\rVert\cos\theta$. That has to be at least $\rho_1$, so

      $$\lVert\mathbf T\rVert \ge \frac{\rho_1}{\cos\theta}$$

      The engine by itself would go down to $\rho_1$ at any angle.
  - ask: |
      In the middle of a divert a booster flies at the lowest thrust it's allowed, for ${{t}}\,\text{s}$, leaning ${{th}}°$ from vertical. Its engine goes down to $\rho_1 = 338\,\text{kN}$ and has $v_e = 2{,}766\,\text{m/s}$. How much more propellant does it burn in that time with the shortcut than with the engine's real limit?
    answer: more
    unit: kg
    tolerance: 0.04
    hints:
      - A thrust uses $\lVert\mathbf T\rVert/v_e$ kilograms a second.
    solution: |
      With the shortcut the thrust can't go below $338/\cos {{th}}° = {{Fl:4}}\,\text{kN}$, which is ${{ex:4}}\,\text{kN}$ more than the engine needs. Over ${{t}}\,\text{s}$ that's

      $$\frac{ {{ex:4}} \times 1{,}000 \times {{t}} }{2{,}766} \approx {{more:3}}\,\text{kg}$$
  - ask: |
      The booster has a mass of ${{m}}\,\text{t}$. Upright, even its lowest thrust is more than its weight, so it can't come down at a steady speed. The engine's real limits leave it a way to do that, and the shortcut forbids it at any angle. How far from vertical does the booster have to lean, at the least? ($g = 9.81\,\text{m/s}^2$)
    answer: lean
    unit: °
    abs: 0.6
    hints:
      - At a steady speed the upward part of the thrust equals the weight.
    solution: |
      At its lowest thrust and leaning, the booster is held up only by $338\cos\theta$. For a steady descent that has to equal the weight, ${{m}} \times 9.81 = {{W:4}}\,\text{kN}$:

      $$\cos\theta = \frac{ {{W:4}} }{338} \quad\Longrightarrow\quad \theta \approx {{lean:3}}°$$

      It would be pushed sideways hard the whole time, so nobody would fly it for long, but swinging from one side to the other is a real way to lose thrust you don't want. The shortcut says the upward part may never be less than $338\,\text{kN}$, and that rules it out. The slack variable gives a convex problem as well, and it doesn't throw any of this away, which is the "lossless" in its name.
```

## From the relaxation to flight software

Two more technical steps finish the formulation. The first deals with the mass, which shrinks as propellant burns and sits in the denominator of $\mathbf T/m$, making the equations of motion nonlinear. A change of variables cures it: use the thrust and the slack per unit mass, $\mathbf u = \mathbf T/m$ and $\sigma = \Gamma/m$, and the logarithm of the mass, $z = \ln m$. The equation of motion becomes $\ddot{\mathbf r} = \mathbf u + \mathbf g$, which is linear. The mass now goes down as $\dot m = -\Gamma/v_e$, since the propellant is charged on the slack, and that has to be turned into an equation for $z$.

:::think
How fast does $z = \ln m$ change? Write it with $\sigma$, so that no mass is left in it.

```formula
lhs: \dot z
answer: -sigma / ve
vars: [sigma, ve]
symbols: {sigma: \sigma, ve: v_e}
catch:
  - answer: sigma / ve
    say: Check the sign. The mass goes down, so what does its logarithm do?
  - answer: -sigma * ve
    say: Check the units. The left side is one over a time.
```

---

The derivative of $\ln m$ is $\dot m/m$. Put in $\dot m = -\Gamma/v_e$, and the mass that's left over underneath goes with $\Gamma$ to make $\sigma$:

$$\dot z = \frac{\dot m}{m} = -\frac{\Gamma}{m\,v_e} = -\frac{\sigma}{v_e}$$

That's linear in the unknowns, which $\mathbf T/m$ never was.
:::

The relaxed limit becomes $\lVert\mathbf u\rVert \le \sigma$, still a cone. Only the throttle range suffers, turning into $\rho_1 e^{-z} \le \sigma \le \rho_2 e^{-z}$, and those bounds are approximated conservatively by expressions of the right form.

The second step we've met already: chop time into intervals. Out comes a [[second-order-cone-program]] (SOCP), a problem with a linear cost and constraints that each say the length of some vector is at most a linear function of the unknowns $\mathbf x$:

$$\lVert A\mathbf{x} + \mathbf{b}\rVert \le \mathbf{c}^\top\mathbf{x} + d$$

The relaxed thrust limit $\lVert\mathbf u\rVert \le \sigma$ already has that form, and so do the tilt cones and the glideslope.

:::rule[Why convexity matters to flight software]
- No bad valleys. Any local minimum of a convex problem is the global one, so the solver can't be led astray by its starting guess.
- Bounded run time. Interior-point methods solve an SOCP to a set accuracy in a predictable number of iterations, typically a few dozen, so the worst-case time can be measured before flight.
- A reliable refusal. If no landing is possible from the current state, the solver proves it with a certificate of infeasibility instead of failing silently, and guidance can then abort or retarget at once.
- Speed. Custom solvers generated for one fixed problem structure solve landing problems with a few hundred variables in milliseconds on a flight computer. Blackmore has described the Falcon 9 as using solver code generated by the CVXGEN tool.
:::

```problem
id: convex-for-flight
type: self
level: 1
prompts:
  - |
    You are reviewing two landing-guidance designs. One uses a general nonlinear optimizer on the original problem; the other uses lossless convexification and an SOCP solver. Give three reasons a flight-software team would prefer the second.
  - |
    Why does it matter, for software that must run unattended on a falling rocket, that the landing problem is convex? Give three concrete reasons.
rubric:
  - There are no spurious local minima, so the solution found is the global optimum whatever the initial guess
  - Convergence takes a bounded, predictable number of iterations, so the worst-case timing can be verified
  - Infeasibility is detected and certified, allowing a safe abort or retarget
  - (Bonus) The constraints are satisfied by construction, unlike clipping a polynomial-guidance command
solution: |
  Start with what can go wrong without convexity. A general nonlinear optimizer on a non-convex problem can settle into a poor local minimum, give different answers from different starting guesses, or fail to converge at all, and there's no bound on how long it will take. In a loop that has to deliver an answer every cycle, each of those is unacceptable.

  The convex version has a single global optimum, so the starting point doesn't matter. Interior-point methods reach it in a predictable number of iterations, so the worst-case timing can be tested before flight. If no feasible landing exists, the solver says so with a certificate, and the vehicle can abort or choose a new target at once. And every constraint (thrust bounds, tilt, glideslope) holds by construction, instead of by clipping afterward.
```

```problem
id: is-the-solver-fast-enough
level: 3
params:
  m: {range: [27, 30], step: 0.5}
  v: {range: [220, 280], step: 10}
  p: {choice: [70, 75, 80, 85]}
  avg: {choice: [0.1, 0.15, 0.2, 0.25]}
  f: {choice: [0.6, 0.7, 0.8, 1.2, 1.3, 1.4, 1.5]}
derived:
  ap: 8.45 * p / m - 9.81
  af: 845 / m - 9.81
  hp: v^2 / (2 * ap)
  hf: v^2 / (2 * af)
  can: (hp - hf) / v
  worst: round(f * can, 1)
  spare: can - worst
require: abs(spare) > 0.25
prompt: |
  A booster is falling at a steady ${{v}}\,\text{m/s}$ with a mass of ${{m}}\,\text{t}$. When it passes the altitude from which a burn at ${{p}}\%$ of full thrust would stop it exactly at the deck, its flight computer starts working out the landing. The engine can't light until there's an answer. From then on it can use up to its full $845\,\text{kN}$.

  The computer runs a general nonlinear optimizer. In 10,000 practice landings it took ${{avg:.2f}}\,\text{s}$ on average, and the slowest run took ${{worst:.1f}}\,\text{s}$. "So we've got seconds to spare," says the team.

  You have to sign for it. How many seconds are there to spare on a day when the solver is as slow as it's ever been? Make it negative if that's too late. Treat the mass as constant during the burn, leave out drag, and use $g = 9.81\,\text{m/s}^2$.
answer: spare
unit: s
abs: 0.12
hints:
  - What happens to the booster while the computer is thinking?
  - A late answer is a late ignition, and [powered descent](lesson:powered-descent) has how late an ignition can be.
solution: |
  While the computer thinks, the booster falls, so a slow answer is a late ignition. The latest that still works is at the altitude from which full thrust can stop it. At ${{p}}\%$ and at full thrust the decelerations are ${{ap:.3f}}$ and ${{af:.3f}}\,\text{m/s}^2$, so the two altitudes are

  $$\frac{ {{v}}^2}{2 \times {{ap:.3f}} } \approx {{hp:4}}\,\text{m}, \qquad \frac{ {{v}}^2}{2 \times {{af:.3f}} } \approx {{hf:4}}\,\text{m}$$

  At ${{v}}\,\text{m/s}$ the booster falls from one to the other in ${{can:.2f}}\,\text{s}$. The slowest run takes ${{worst:.1f}}\,\text{s}$ of that, which leaves ${{spare:.2f}}\,\text{s}$.

  The average doesn't matter here, because the booster has only one landing to make. And even the slowest of 10,000 runs is only the slowest so far. A general optimizer comes with no limit on how long the next one might take. That's what a convex solver changes: the number of steps it needs hardly varies, so its slowest run is close to its average and can be planned for.
```

## Beyond point masses: successive convexification

Everything so far treats the vehicle as a point with a thrust vector we can aim at will. A real booster is a long body that has to be rotated to aim its engine, it has grid fins, and the air pushes on it differently depending on which way it faces. Starship's landing flip, from belly-first to upright in a few seconds, is almost entirely an attitude maneuver. These six-degree-of-freedom problems are full of products and rotations, and no known transformation makes them exactly convex.

What's done instead is [[successive-convexification]]. Guess a trajectory, and replace the dynamics by their linear approximation around it, which is convex. Solve that convex problem, but only let the answer move a limited distance from the guess, inside a trust region, because the linear approximation is only good near the trajectory it was made around. Take the answer as the new guess and repeat. Each pass is a fast SOCP, and in practice a handful of passes converges. The guarantees are weaker than for a single convex problem, which is one reason this is still an active area of research. Work by Açıkmeşe's group from about 2016 onward showed it to be fast enough for real-time use.

Whichever solver is used, it runs as [[model-predictive-control]]: every cycle, or every few seconds, it solves again from wherever the vehicle actually is, flies the start of the new plan, and repeats. That's the replan-and-fly-the-beginning structure of polynomial guidance, which reran its formula every cycle, now with the constraints built in. Between replans, a fast tracking controller, often of the [[linear-quadratic-regulator|LQR]] type, holds the vehicle on the planned path.

In [the landing lab](lesson:lab-landing) we'll optimize a landing ourselves, with automatic differentiation standing in for a cone solver.

```problem
id: a-lander-beside-a-habitat
type: self
level: 3
prompt: |
  A cargo lander is going to set down on the Moon, on a pad beside a habitat with people in it. You're asked to set up its landing as an optimization problem, and this is what you're given:

  - The engine runs at 20 to 100% of full thrust and mustn't lean more than 30° from vertical.
  - A camera has to keep the pad in view, so seen from the pad the lander must always be at least 15° above the horizon.
  - The radar only works below 90 m/s.
  - The lander must never come within 200 m of the habitat, which stands 300 m from the pad.
  - It has to arrive on the pad at rest, with as much propellant left as possible.

  Say what the unknowns are and what the cost is. Then go through the limits and decide which ones are convex, using the test with two allowed points and their midpoint. For each one that isn't, say what you'd do about it, and what you can still promise about the answer.
rubric:
  - The unknowns are the thrust vectors in a few dozen time steps (with the final time searched from outside), and the cost is the sum of the thrust sizes, which is the propellant
  - The lean, the camera cone, the speed limit and the end conditions are convex
  - The lowest throttle setting isn't, and a slack variable takes care of it without losing anything
  - The keep-out zone isn't either, because two allowed points on opposite sides of the habitat have a midpoint inside it, and it needs successive convexification, which promises only the best path near the first guess
solution: |
  The unknowns are the three components of thrust in each of, say, 50 time steps. The motion follows from them. The cost is $\int\lVert\mathbf T\rVert\,dt$, which is the propellant times $v_e$, and I'd solve it for several flight times and keep the cheapest.

  Most of the list is convex. The lean limit and the camera limit are both cones. The speed limit is a ball: the average of two velocities under 90 m/s is itself under 90 m/s. Arriving at the pad at rest is a set of linear equations.

  Two limits fail the test. The lowest throttle setting leaves a hole in the allowed thrusts, and that one we know how to deal with. Charge the propellant to a slack $\Gamma$ with $\lVert\mathbf T\rVert \le \Gamma$, solve, and check afterward that the two came out equal.

  The habitat is the hard one. Take a point on each side of it, both 250 m away. Both are allowed, and their midpoint is inside the habitat. No slack variable helps here. What I'd do is take a first guess at the path. For each time step, put a flat wall between the habitat and the place where the guess has the lander, touching the 200 m sphere at the point nearest that place, and ask the lander to stay on its own side of the wall during that step. That's convex. Solve, move the walls to suit the new path, and repeat until nothing changes, which is successive convexification.

  The answer will respect every limit. But it's only the best path on the side of the habitat where I made my first guess, so I'd start once on each side and compare.
```

:::recap
- Fuel-optimal landing is an optimal-control problem: minimize $\int\lVert\mathbf{T}\rVert\,dt$ subject to the dynamics, thrust bounds, tilt, glideslope and touchdown conditions, chopped into intervals to give a few hundred variables.
- The optimal thrust magnitude is bang-bang, max–min–max, because the cost is linear in thrust and the length of the primer vector is convex in time. In one dimension it reduces to min→max. With the mass constant the cheapest landing is the quickest, so short, hard burns minimize gravity loss.
- The lower bound on thrust makes the allowed set an annulus, which is non-convex. The slack $\Gamma \ge \lVert\mathbf{T}\rVert$, $\rho_1 \le \Gamma \le \rho_2$ relaxes it to a cone, and at the optimum $\lVert\mathbf{T}\rVert = \Gamma$. This is lossless convexification, the basis of G-FOLD.
- Convexity gives a global optimum, a bounded solve time and certified infeasibility, which are the properties flight software needs.
- Full six-degree-of-freedom landings use successive convexification, solved again and again in a model-predictive loop.
:::
