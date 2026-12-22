---
id: ascent-guidance
title: Ascent Guidance
summary: From a pitch schedule written down before launch to closed-loop steering that works out the path to orbit again every cycle.
minutes: 45
prereqs:
  - gnc-architecture
  - vis-viva
  - optimization
exercises:
  - ascent-trajectories
  - vis-viva
  - rocket-equation
objectives:
  - Explain why guidance is open-loop in the atmosphere and closed-loop above it
  - Derive the linear-tangent steering law from the flat-Earth optimal-control problem
  - Describe what powered explicit guidance computes each cycle, including the time to go from the rocket equation
  - State the orbit-insertion conditions guidance must hit at cutoff and estimate the cost of missing them
terms:
  - linear-tangent-steering
  - powered-explicit-guidance
  - open-loop-guidance
  - closed-loop-guidance
  - orbit-insertion
  - velocity-to-go
notes: "tan θ = a − b t for max horizontal velocity at fixed altitude (sketch with Lagrange
  multipliers/costates at intuition level). Cutoff targets: radius, speed, flight-path angle, plane.
  After an engine out, guidance solves again. Widget upper-stage-guidance (built for this lesson): round-Earth
  vacuum upper stage with linear-tangent steering, thrust loss at a chosen time, open vs closed loop. Chose
  open-vs-closed-loop over constant-pitch-vs-linear-tangent because it makes the practical point; constant
  pitch is handled in the text."
---

On 11 April 1970, about five and a half minutes into the flight of Apollo 13, the center engine of the Saturn V's second stage shut down, roughly two minutes early. Nobody steered the rocket around the failure, not the crew and not the ground. The guidance computer noticed that the vehicle was gaining speed more slowly than it should, burned the four remaining engines longer, then burned the third stage longer as well, and put the spacecraft into its parking orbit.

The computer held no path worked out in advance for a center engine lost at 330 seconds, and it needed none. It was solving the whole problem again every couple of seconds, starting from wherever the vehicle actually was, so a weaker stage simply gave it a different answer.

And yet for the first few minutes of that same flight, the computer had deliberately not been working this way at all. It had been flying a list of angles written down before launch, and if the rocket had strayed from the planned path it would have made no attempt to bring it back.

## Open loop in the air, closed loop above it

Low down, the first stage's main job is to get through the air without breaking. In [ascent trajectories](lesson:ascent-trajectories) we flew a [[gravity-turn]]: a small pitch-over just after liftoff, and from then on the nose held along the velocity while gravity slowly bent the path over toward the horizontal. That's an efficient way to climb, but in the dense lower atmosphere it matters for a more urgent reason. The sideways load on the vehicle grows with $q\alpha$, the [[dynamic-pressure|dynamic pressure]] times the [[angle-of-attack|angle of attack]], and near [Max-Q](lesson:max-q) a few degrees of $\alpha$ is enough to bend the rocket beyond what its structure can carry. With the nose along the velocity, $\alpha$ stays near zero and so does the load.

So the first-stage guidance is [[open-loop-guidance|open loop]]. It's a [[pitch-program]], a schedule of pitch angle against time, worked out before launch so that a vehicle following it flies at close to zero angle of attack. The autopilot steers the rocket to follow the schedule and damps out the gusts, but nothing looks at where the rocket has actually got to and tries to correct its path. The schedule isn't always settled weeks ahead, though. Launch providers commonly update it on launch day from measurements of the winds aloft; how they do it varies, and the details are generally not public.

:::think
You can argue with this arrangement from both sides. Once the vehicle is out of the thick air, why not keep flying the pre-planned schedule? And why not run closed-loop guidance from liftoff, correcting every error the moment it appears?

---

The schedule was worked out for a nominal rocket on a nominal day. The real thrust, $I_{sp}$, mass and winds all differ a little from the plan, so the real rocket drifts away from it, and a program that takes no notice of the drift delivers the vehicle to the wrong orbit, or after an engine failure to no orbit at all. That's why it can't be flown the whole way up.

Closing the loop from liftoff has the opposite problem. A guidance law corrects a trajectory error by pointing the thrust a little away from the velocity, and in the air, pointing away from the velocity means flying at an angle of attack. Down where $q$ is large, a small correction to the path turns into a large bending load. And there's nothing to gain by it, because an error picked up at 30 km can be put right later, once the air is thin, for very little propellant.
:::

Above the dense atmosphere, then (for many launchers, from about staging onward), guidance switches to [[closed-loop-guidance|closed loop]]. Every cycle it takes the state that navigation reports and works out, from scratch, the best path from there to the target orbit. That's what got Apollo 13 into orbit, and the figure further down lets you switch it off and see what happens without it.

```problem
id: why-two-modes
type: self
level: 1
prompt: |
  A colleague proposes running the orbit-targeting guidance from liftoff, "so dispersions get corrected as early as possible". Give two reasons this is a bad idea in the lower atmosphere.
rubric:
  - Correcting the trajectory means pointing the thrust away from the velocity, that is, flying at an angle of attack
  - In dense air, angle of attack times dynamic pressure produces bending loads, and near Max-Q the structure cannot take much
  - Errors made low down can be corrected cheaply later, once the air is thin, so there is little to gain
  - Above the atmosphere, closed loop is needed to absorb dispersions in thrust, Isp and mass, and engine failures
solution: |
  To correct a trajectory error, guidance has to thrust at an angle to the velocity, and in the air that's an angle of attack. The bending load goes as $q\alpha$, and near Max-Q the structure can't afford much of it.

  There's also no need to try. A dispersion picked up at 30 km costs very little to correct once the air is thin, so closed-loop guidance can wait and absorb all the errors that have built up together, later in the flight.
```

## The optimal steering law

Once we're above the air, the question is which way to point. The stage has a certain amount of propellant left, every second of the burn we can aim the thrust wherever we like, and we'd like the schedule of directions that gets us into orbit with the most to spare.

I'm going to pose the smallest version of this problem that still has the answer in it. There's no air. The Earth is flat, with gravity $g$ pointing straight down and the same at every height. And the engine's thrust acceleration, $a(t) = F/m(t)$, isn't ours to change: it grows as the propellant burns off, on a schedule the engine sets, and all we control is its direction, the pitch angle $\theta$ above the horizontal. Call the horizontal speed $u$, the vertical speed $w$ and the altitude $y$. The thrust acceleration splits into $a\cos\theta$ along the horizontal and $a\sin\theta$ along the vertical, gravity pulls only on the vertical, and the altitude grows at the vertical speed, so

$$\dot u = a\cos\theta, \qquad \dot w = a\sin\theta - g, \qquad \dot y = w$$

What we want at the end is to arrive at a target altitude with no vertical speed left, which is what an orbit looks like in a flat world, and to have as much horizontal speed as possible when the propellant runs out. Where along the ground all this happens we don't mind, so the downrange distance is left free.

The idea that cracks it is to put a price on each quantity at cutoff. In [optimization](lesson:optimization) a [[lagrange-multiplier|Lagrange multiplier]] turned out to be the price of a constraint, the rate at which the best you can do changes when the constraint is moved by one unit. Do the same here. One more meter per second of horizontal speed at cutoff is worth $\lambda_u$ to us, one more meter per second of vertical speed is worth $\nu_w$, and one more meter of altitude is worth $\nu_y$. We don't know these numbers. They're whatever values make the burn end on target, and finding them is guidance's job. But to get the shape of the steering we only need them to exist.

Horizontal speed is the easy one. A little horizontal speed added at any moment of the burn is still there at cutoff, untouched, because gravity doesn't act sideways and nothing else in the three equations depends on $u$. So it's worth the same $\lambda_u$ whenever you buy it.

:::think
Vertical speed is less simple. Suppose the engine adds a small vertical speed $\delta w$ at time $t$, and the burn ends at $t_f$. What is that $\delta w$ worth by cutoff, per unit?

---

It pays off in two ways. It's still there at cutoff as vertical speed, which is worth $\nu_w\,\delta w$. And all the time from $t$ to $t_f$ it has been lifting the vehicle, $\delta w$ meters every second, so at cutoff the vehicle is $\delta w\,(t_f - t)$ higher than it would have been, which is worth $\nu_y\,\delta w\,(t_f - t)$. Per unit of vertical speed, then,

$$\lambda_w(t) = \nu_w + \nu_y\,(t_f - t)$$

and this price falls in a straight line as the burn goes on. Vertical speed bought early is worth more, because it has longer to turn into altitude.
:::

## Which way to point

We now have two prices: $\lambda_u$ for horizontal speed, which stays put, and $\lambda_w(t) = \nu_w + \nu_y\,(t_f - t)$ for vertical speed, which slides steadily down as the burn goes on. With those in hand, choosing the direction is a small calculus problem. Over a short time $dt$ the engine adds a velocity $a\,dt$ along whatever direction we point it, $a\,dt\cos\theta$ of it horizontal and $a\,dt\sin\theta$ vertical, and at the current prices that's worth

$$a\,dt\,\big(\lambda_u\cos\theta + \lambda_w\sin\theta\big)$$

We want the most worth for the $dt$ we're spending. The factor $a\,dt$ is the same whichever way we point, so it can't move the maximum; differentiate the bracket with respect to $\theta$ and set it to zero:

$$-\lambda_u\sin\theta + \lambda_w\cos\theta = 0 \qquad\Longrightarrow\qquad \tan\theta = \frac{\lambda_w(t)}{\lambda_u}$$

You can see the same thing without calculus. The bracket is the dot product of the unit vector $(\cos\theta, \sin\theta)$ with the price vector $(\lambda_u, \lambda_w)$, which is the component of the price vector along the thrust. A component is largest when you take it along the vector itself, so the thrust should point along the price vector.

Now put in the price of vertical speed. The numerator is linear in time and the denominator is a constant, so split the fraction into a constant part and a part proportional to $t$:

$$\tan\theta = \frac{\nu_w + \nu_y\,(t_f - t)}{\lambda_u} = \underbrace{\frac{\nu_w + \nu_y t_f}{\lambda_u}}_{A} \;-\; \underbrace{\frac{\nu_y}{\lambda_u}}_{B}\,t$$

That's $\tan\theta = A - Bt$, with $A = (\nu_w + \nu_y t_f)/\lambda_u$ and $B = \nu_y/\lambda_u$.

Notice that it's the tangent of the angle that changes at a steady rate, not the angle. The drawing shows why. The thrust follows a vector whose horizontal part, $\lambda_u$, never changes, while its tip slides steadily down a vertical line. Equal steps down that line are equal steps in $\tan\theta$, but the angle itself swings fastest when the tip passes closest to the horizontal.

::figure[The geometry of linear-tangent steering. The price of horizontal speed stays the same, the price of vertical speed falls by equal steps in equal times, and the thrust points along the vector the two make.]{src="figures/ascent-guidance-price-vector.svg" alt="From a point representing the vehicle, five arrows reach a vertical dashed line at equally spaced points labeled t zero to t four, from high above the horizontal to slightly below it. The horizontal distance to the line is lambda u, the constant worth of horizontal speed; the height of each tip is lambda w, the falling worth of vertical speed. The thrust points along the arrow, so tan theta equals lambda w over lambda u, which is A minus B t."}

I should be honest about how much this argument has proved. The prices are what optimal control calls costates, and the claim that the best thrust points along them at every instant is Pontryagin's maximum principle, which this book uses without proving it. The derivation box in the next section says the same thing in that language. What the argument does show is where the form comes from: a horizontal price that's fixed, a vertical price that falls linearly because altitude piles up vertical speed linearly in time, and a thrust that follows their ratio.

:::key[Linear-tangent steering]
For a vacuum burn over a flat Earth, the optimal pitch satisfies

$$\tan\theta = A - B\,t.$$

The thrust history $a(t)$ has dropped out, because it multiplies the worth of every direction alike, and so has gravity, because it pulls the same whichever way we point. Two constants are left, and guidance chooses them so that the burn ends at the target altitude with zero vertical speed.
:::

## Reading the steering law

Early in the burn the nose is high, because vertical speed bought then has a long time to turn into altitude. As the burn goes on the nose tips toward the horizontal, and on a lofted trajectory it can dip below the horizontal near the end, taking off vertical speed just as cutoff arrives.

Compare that with flying at one constant pitch. A constant pitch puts the same fraction of the thrust into vertical speed all the way through, and since $a(t)$ grows as the propellant burns off, it actually adds vertical speed fastest near the end of the burn, which is just when vertical speed is worth least. That's why no well-designed upper stage flies one.

We can check the law on cases where we already know the answer. Suppose we didn't care what altitude the burn ended at. Then altitude would carry no price, $\nu_y = 0$, which makes $B = 0$, and the best pitch is constant. That's right, because with altitude free, vertical speed is worth the same whenever it's bought, and there's no reason to change the angle. Now suppose we didn't care about the vertical speed either. Then $\nu_w = 0$ too, so $A = 0$, and the stage thrusts horizontally the whole way, which is plainly how to collect the most horizontal speed. One more case: the price of vertical speed falls by $\nu_y$ every second and ends the burn at $\nu_w$, so over a burn much shorter than $\nu_w/\nu_y$ it hardly changes, and neither does the pitch. The law matters most for long burns, like a second stage that runs for several minutes.

::figure[Steering along an ascent. In the dense air the vehicle flies a gravity turn with its nose along the velocity; above it, closed-loop guidance points the nose by the linear-tangent law, above the path at first and slightly below the horizontal at cutoff.]{src="figures/ascent-guidance-steering.svg" alt="A dotted ascent path rising from the pad and bending over toward the horizontal. Two vehicles low on the path point along it, in the dense air below a dashed boundary, flying a pitch program open loop. Five vehicles above the boundary, at equal intervals of time, point at 40, 31, 21, 8 and minus 5 degrees above the horizontal, the angle measured from a horizontal reference; the last points slightly below the horizontal just before cutoff at the target altitude."}

I've been working with a flat Earth, and [[linear-tangent-steering|linear-tangent steering]] is exact only there. On the real, round Earth, gravity points toward the center and so turns as the vehicle travels downrange, and the centrifugal relief that grows as the vehicle approaches orbital speed takes away more and more of its pull. Both bend the true optimum a little. But the linear-tangent form stays close enough that it, or a small refinement of it, is at the center of most real ascent guidance.

:::derivation[The same result with a Hamiltonian]
In the language of optimal control, we build a Hamiltonian from the costates (our prices) and the right-hand sides of the equations of motion, $\dot y = w$, $\dot u = a\cos\theta$ and $\dot w = a\sin\theta - g$:

$$H = \lambda_y w + \lambda_u a\cos\theta + \lambda_w (a\sin\theta - g)$$

Each costate changes at the rate $-\partial H/\partial(\text{its state})$. $H$ doesn't contain $u$ or $y$ at all, and $w$ appears only in the first term, so

$$\dot\lambda_u = -\frac{\partial H}{\partial u} = 0, \qquad \dot\lambda_y = -\frac{\partial H}{\partial y} = 0, \qquad \dot\lambda_w = -\frac{\partial H}{\partial w} = -\lambda_y$$

So $\lambda_u$ and $\lambda_y$ are constants, and $\lambda_w$ falls linearly in time at the rate $\lambda_y$, which is the $\nu_y$ of the price argument. Pontryagin's principle says the control maximizes $H$ at every instant. Only two terms contain $\theta$, so

$$\frac{\partial H}{\partial\theta} = a\,(-\lambda_u\sin\theta + \lambda_w\cos\theta) = 0$$

which gives $\tan\theta = \lambda_w/\lambda_u$, linear in $t$, as before.

If the final downrange position were also fixed, there would be a fourth state, the downrange distance $x$, with $\dot x = u$ and its own constant costate $\lambda_x$. Then $\dot\lambda_u = -\lambda_x$, so $\lambda_u$ would be linear in time as well, and the law would become the bilinear tangent law,

$$\tan\theta = \frac{A - Bt}{C - Dt}$$
:::

```problem
id: pitch-midway
level: 2
quick: true
params:
  th0: {range: [30, 50], step: 2}
  th1: {range: [-8, 12], step: 2}
  T: {range: [200, 400], step: 20}
  f: {choice: [0.25, 0.5, 0.75]}
derived:
  A: tand(th0)
  B: (tand(th0) - tand(th1)) / T
  tm: f * T
  thm: atand(A - B * tm)
  naive: th0 + f * (th1 - th0)
prompt: |
  An upper stage flies linear-tangent steering. Its pitch above the horizontal is ${{th0}}^\circ$ at the start of the burn and ${{th1}}^\circ$ at $t = {{T}}\,\text{s}$. What is its pitch, in degrees, at $t = {{tm}}\,\text{s}$?
answer: thm
unit: °
hint: It's the *tangent* of the pitch that changes linearly, not the pitch itself. Find $A$ and $B$ from the two points you know.
solution: |
  The tangent is what follows a straight line, so find that line from the two points we have. At $t = 0$ it equals the tangent of the starting pitch, $A = \tan {{th0}}^\circ = {{A:5}}$, and it drops from $\tan {{th0}}^\circ$ to $\tan({{th1}}^\circ)$ over ${{T}}$ seconds, so its slope is $B = \big(\tan({{th0}}^\circ) - \tan({{th1}}^\circ)\big)/{{T}} = {{B:5}}\,\text{s}^{-1}$.

  Now read the line at the time we want and take the arctangent:

  $$\tan\theta = {{A:5}} - {{B:5}} \times {{tm}} \qquad\Longrightarrow\qquad \theta \approx {{thm:3}}^\circ$$

  A straight line through the angles themselves would have given ${{naive:3}}^\circ$. The difference is real: the law is linear in the tangent, so the pitch history is curved.
```

## What closed-loop guidance computes every cycle

A steering law with two unknown constants isn't yet something a computer can fly. Real ascent guidance wraps it in an algorithm that runs every second or two. The classic example is [[powered-explicit-guidance|powered explicit guidance]], or PEG, which flew the Space Shuttle, and the Saturn V's iterative guidance mode worked on the same principle.

Each cycle starts by asking navigation where the vehicle is: its position, its velocity and its mass, and, from the accelerometers, the thrust acceleration the engines are really delivering right now. From those it estimates the [[velocity-to-go]], $v_{go}$, the velocity the vehicle still has to gain to reach the target. That's the gap between the velocity it wants at cutoff and the one it has, plus an allowance for what gravity will take away during the rest of the burn.

Next it needs to know how long the rest of the burn will last, because the steering constants have to bring everything onto target at a particular moment. This is a job for the [[rocket-equation|rocket equation]], and I'll do it step by step. From [the rocket equation lesson](lesson:rocket-equation), a burn that takes a vehicle from mass $m_0$ down to $m_f$ gives it

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Here the rest of the burn starts from the present mass $m$, and the engines use $\dot m$ kilograms of propellant every second, so after $t_{go}$ seconds the mass is down to $m - \dot m\,t_{go}$. The $\Delta v$ we need is $v_{go}$, which gives

$$v_{go} = v_e \ln\frac{m}{m - \dot m\,t_{go}}$$

The thing we want, $t_{go}$, is stuck inside the logarithm. Divide both sides by $v_e$ and take the exponential to get it out:

$$e^{v_{go}/v_e} = \frac{m}{m - \dot m\,t_{go}}$$

Turn both sides upside down and multiply by $m$, and the mass at cutoff is $m - \dot m\,t_{go} = m\,e^{-v_{go}/v_e}$. The propellant burned is whatever is missing, $\dot m\,t_{go} = m\,(1 - e^{-v_{go}/v_e})$, and dividing by $\dot m$ gives

$$t_{go} = \tau\left(1 - e^{-v_{go}/v_e}\right), \qquad \tau = \frac{m}{\dot m} = \frac{v_e}{a}.$$

The time $\tau$ has a plain meaning: it's how long the engines would take to burn the vehicle's entire present mass at the present rate. Its second form comes from $F = \dot m v_e$: the thrust acceleration is $a = F/m = \dot m v_e/m$, and turning that over gives $m/\dot m = v_e/a$.

With $t_{go}$ known, guidance solves for the steering constants $A$ and $B$ that bring the altitude, the vertical speed and the horizontal speed to their targets after exactly $t_{go}$ seconds. It sends the resulting pitch to the autopilot, along with a yaw angle that steers the orbital plane, and then the next cycle begins, with better numbers.

Before we lean on the time-to-go formula, let's try it at its two ends. When $v_{go}$ is small compared with $v_e$, the exponential is close to $1 - v_{go}/v_e$ (from $e^{-x} \approx 1 - x$), and

$$t_{go} \approx \tau\,\frac{v_{go}}{v_e} = \frac{v_e}{a}\cdot\frac{v_{go}}{v_e} = \frac{v_{go}}{a}$$

which is the speed still to gain divided by the present acceleration, just what you'd get if the acceleration stayed constant. Over a short remaining burn it nearly does, so that's right. At the other end, a very large $v_{go}$ makes the exponential vanish, and $t_{go}$ approaches $\tau$, the time to burn the whole vehicle, structure included, which no stage can reach. In between, the formula always comes out shorter than $v_{go}/a$, because the stage gets lighter as it burns and its acceleration keeps climbing.

```problem
id: time-to-go
level: 1
params:
  m: {range: [40, 110], step: 5}
  vgo: {range: [1000, 5000], step: 250}
  F: {range: [800, 1000], step: 20}
  ve: {range: [3300, 3500], step: 20}
derived:
  mdot: F * 1000 / ve
  tau: m * 1000 / mdot
  tgo: tau * (1 - exp(-vgo / ve))
require: tgo < tau * 0.95
prompts:
  - |
    An upper stage of mass ${{m}}\,\text{t}$ has a thrust of ${{F}}\,\text{kN}$ and an exhaust velocity of ${{ve}}\,\text{m/s}$. Its guidance works out a velocity to go of ${{vgo}}\,\text{m/s}$. What is the time to go, in seconds?
  - |
    Guidance needs to add ${{vgo}}\,\text{m/s}$ more. The stage has a mass of ${{m}}\,\text{t}$, a thrust of ${{F}}\,\text{kN}$ and $v_e = {{ve}}\,\text{m/s}$. How many seconds are left until cutoff?
answer: tgo
unit: s
hint: Find $\dot m = F/v_e$ and $\tau = m/\dot m$, then $t_{go} = \tau(1 - e^{-v_{go}/v_e})$.
solution: |
  First the mass flow, from the thrust in newtons and the exhaust velocity: $\dot m = {{F:int}}{,}000/{{ve}} = {{mdot:5}}\,\text{kg/s}$. At that rate the whole stage would be gone in $\tau = {{m}}{,}000/{{mdot:5}} \approx {{tau:4}}\,\text{s}$.

  The time to go is that time multiplied by the fraction of the mass the burn actually uses:

  $$t_{go} = {{tau:4}} \times \big(1 - e^{-{{vgo}}/{{ve}}}\big) \approx {{tgo:3}}\,\text{s}$$
```

```problem
id: insertion-burn-time
level: 3
params:
  zp: {range: [180, 250], step: 10}
  za: {range: [400, 2000], step: 100}
  v0: {range: [6000, 7200], step: 100}
  m: {range: [40, 80], step: 5}
derived:
  rp: (6371 + zp) * 1000
  ra: (6371 + za) * 1000
  a: (rp + ra) / 2
  vp: sqrt(mu_earth * (2 / rp - 1 / a))
  vgo: vp - v0
  mdot: 981000 / 3413
  tgo: (m * 1000 / mdot) * (1 - exp(-vgo / 3413))
prompt: |
  A Falcon 9 second stage ($F = 981\,\text{kN}$, $v_e = 3{,}413\,\text{m/s}$, current mass ${{m}}\,\text{t}$) is flying horizontally at ${{zp}}\,\text{km}$ altitude at ${{v0}}\,\text{m/s}$. It is to insert, at this point, into the perigee of a ${{zp}} \times {{za}}\,\text{km}$ orbit. Treating the rest of the burn as horizontal and ignoring gravity loss, how many seconds remain until cutoff?
answer: tgo
unit: s
hints:
  - Use vis-viva for the perigee speed of the target orbit, with its semi-major axis $a = (r_p + r_a)/2$ (not the thrust acceleration $a$).
  - The velocity to go is the difference. Turn it into a time with $t_{go} = \tau(1 - e^{-v_{go}/v_e})$.
solution: |
  First we need the speed the stage is aiming for. The radii are measured from the Earth's center, $r_p = {{rp:5}}\,\text{m}$ and $r_a = {{ra:5}}\,\text{m}$, and the semi-major axis is their average, $a = {{a:5}}\,\text{m}$. Vis-viva at perigee gives

  $$v_p = \sqrt{\mu\left(\frac{2}{r_p} - \frac{1}{a}\right)} = {{vp:.1f}}\,\text{m/s}$$

  The stage is going ${{v0}}\,\text{m/s}$, so the velocity to go is $v_{go} = {{vp:.1f}} - {{v0}} = {{vgo:.1f}}\,\text{m/s}$.

  Now turn that into a time. The mass flow is $\dot m = 981{,}000/3{,}413 = {{mdot:5}}\,\text{kg/s}$ and $\tau = {{m}}{,}000/{{mdot:5}}$, so

  $$t_{go} = \frac{ {{m}}{,}000}{ {{mdot:5}} }\left(1 - e^{-{{vgo:.1f}}/3{,}413}\right) \approx {{tgo:3}}\,\text{s}$$

  The guidance computer makes this calculation, with gravity and steering included, every cycle, and if all is going well the answer shrinks by about one second every second.
```

## When the engine falls short

Each cycle starts from where the vehicle really is, so it doesn't matter how it got there. A weak engine, a heavy payload, a gusty ride on the first stage: none of them had to be predicted, because the next cycle simply starts from the result. An engine failure changes $\dot m$ and $a$, which changes $\tau$ and $t_{go}$, and the next solution asks for a longer burn. That's what the Saturn V's computer did on Apollo 13.

Something does go wrong right at the end. As $t_{go}$ shrinks toward zero the solution becomes ill-conditioned: correcting even a small leftover error in so little time would take enormous steering constants. So in the last few seconds the constants are frozen, and the stage flies them out to cutoff.

:::example[Time to go for a Falcon 9 second stage]
Partway through its burn a Falcon 9 second stage has a mass of $70\,\text{t}$ and needs $v_{go} = 3{,}000\,\text{m/s}$ more. Its Merlin Vacuum engine gives $981\,\text{kN}$ at $v_e = 3{,}413\,\text{m/s}$. How long is it until cutoff? And how long would it be if the engine were suddenly running at 80% thrust, with the same $v_e$?

---

A rough guess first. Right now the stage accelerates at $a = F/m = 981{,}000/70{,}000 = 14.0\,\text{m/s}^2$, and at that rate 3,000 m/s would take $3{,}000/14.0 = 214\,\text{s}$. The stage gets lighter as it burns and accelerates harder, so the real answer should be shorter.

The mass flow comes from the thrust and the exhaust velocity, $\dot m = F/v_e = 981{,}000/3{,}413 = 287.43\,\text{kg/s}$.

The characteristic time, how long that flow would take to burn the entire vehicle, is $\tau = m/\dot m = 70{,}000/287.43 = 243.5\,\text{s}$.

So the time to go is

$$t_{go} = 243.5\,\big(1 - e^{-3{,}000/3{,}413}\big) = 243.5 \times (1 - 0.415) = 142\,\text{s}$$

That's well short of the 214 s guess, as it should be.

Now the weak engine. With the same $v_e$, 80% of the thrust means 80% of the flow, so $\dot m$ drops to $229.94\,\text{kg/s}$ and $\tau$ grows to $70{,}000/229.94 = 304.4\,\text{s}$. The bracket hasn't changed, because $v_{go}$ and $v_e$ are the same as before, so $t_{go} = 304.4 \times 0.585 = 178\,\text{s}$, about 36 seconds longer. The propellant needed is exactly what it was, since it's the same $\Delta v$ from the same mass; it just comes out of the engine more slowly. In reality the longer burn also costs a little extra gravity loss, which the next cycle's $v_{go}$ would pick up.
:::

::widget{name="upper-stage-guidance"}

The figure starts with a 20% thrust loss at 100 s. Switch closed-loop guidance off, and the stage keeps flying the steering it was given before launch: it reaches orbital speed late and on the wrong path, with a perigee deep inside the Earth, so it falls back into the atmosphere. Switch it back on and the stage solves again. It pitches up to make up for the weaker thrust against gravity, burns about a minute longer, and arrives in the target orbit. Only when the loss is large and early does it run out of propellant.

```problem
id: engine-out-tgo
level: 2
params:
  n: {choice: [4, 5]}
  m: {range: [250, 450], step: 10}
  F1: {range: [950, 1050], step: 10}
  ve: {range: [4000, 4200], step: 50}
  vgo: {range: [2000, 4000], step: 100}
derived:
  mdot_all: n * F1 * 1000 / ve
  mdot_out: (n - 1) * F1 * 1000 / ve
  t_all: (m * 1000 / mdot_all) * (1 - exp(-vgo / ve))
  t_out: (m * 1000 / mdot_out) * (1 - exp(-vgo / ve))
  extra: t_out - t_all
  left: n - 1
prompt: |
  A ${{m}}\,\text{t}$ hydrogen-fueled second stage has ${{n}}$ engines of ${{F1}}\,\text{kN}$ each (the Saturn V's had five), with $v_e = {{ve}}\,\text{m/s}$. It still needs $v_{go} = {{vgo}}\,\text{m/s}$ when one engine fails. Ignoring the extra gravity loss, by how many seconds does closed-loop guidance extend the burn?
answer: extra
unit: s
hints:
  - The mass and $v_{go}$ haven't changed. Only $\dot m$ has, and with it $\tau$.
  - Because $t_{go} \propto 1/\dot m$, the burn stretches by the factor ${{n}}/({{n}} - 1)$.
solution: |
  With all the engines running, $\dot m = {{n}} \times {{F1:int}}{,}000/{{ve}} = {{mdot_all:5}}\,\text{kg/s}$, and $t_{go} = \tau(1 - e^{-v_{go}/v_e})$ with $\tau = m/\dot m$ gives $t_{go} = {{t_all:.2f}}\,\text{s}$.

  With one out, $\dot m = {{left}} \times {{F1:int}}{,}000/{{ve}} = {{mdot_out:5}}\,\text{kg/s}$, so $\tau$ is longer in the same proportion and $t_{go} = {{t_out:.2f}}\,\text{s}$.

  The burn grows by ${{extra:3}}\,\text{s}$. The propellant it needs hasn't changed, since it's the same $\Delta v$ from the same mass, and that's why an engine failure like this can be survived, as long as the reserve covers the extra gravity loss of the longer burn.
```

## Hitting the orbit

What exactly is guidance aiming at, at the moment the engine stops? An orbit is fixed by six numbers, and at cutoff the vehicle's position and velocity, three numbers each, are six numbers. So whatever the vehicle has at cutoff *is* its orbit, and [[orbit-insertion]] means getting the right six, or at least the ones we care about.

There are four things to get right. The first is the radius of the insertion point, its altitude. The second is the speed there, which for a circular orbit is $\sqrt{\mu/r}$ and in general comes from the [[vis-viva-equation|vis-viva equation]] of [the vis-viva lesson](lesson:vis-viva). The third is the [[flight-path-angle|flight-path angle]] $\gamma$, the angle of the velocity above the local horizontal, which has to be zero for a circular orbit or for an insertion at perigee. The fourth is the orbital plane, meaning its inclination and the longitude of its node, and guidance controls that with yaw steering. Where along the orbit the vehicle happens to be at cutoff usually doesn't matter, and that's the "downrange free" assumption that made the steering come out linear-tangent.

How accurately does each have to be hit? Take the speed first. Say the vehicle arrives at the right radius $r$ with $\gamma = 0$, but a little too fast, by $\delta v$. The orbit can't be circular anymore: the insertion point becomes the perigee, and the far side of the orbit rises. To find out by how much, start from vis-viva, which ties the speed at a given radius to the [[semi-major-axis|semi-major axis]] $a$ (from here on $a$ is the orbit's size, not the thrust acceleration):

$$v^2 = \mu\left(\frac{2}{r} - \frac{1}{a}\right)$$

Hold $r$ fixed and make a small change. The left side changes by $2v\,\delta v$. On the right only the $-1/a$ term moves, and it moves by $+\delta a/a^2$, so

$$2v\,\delta v = \frac{\mu\,\delta a}{a^2} \qquad\Longrightarrow\qquad \delta a = \frac{2a^2 v\,\delta v}{\mu}$$

We're close to circular, where $v^2 = \mu/a$, so we can swap $\mu$ for $v^2 a$, and this tidies up to

$$\delta a = \frac{2a\,\delta v}{v}$$

:::think
The semi-major axis has grown by $\delta a$, so the major axis, the full distance from perigee to apogee, has grown by $2\,\delta a$. Where does that growth show up? And how big is it for a $1\,\text{m/s}$ error at 200 km?

---

It can't show up at the insertion point, because the vehicle is there, at radius $r$, and that point is now the perigee. So the whole of it appears on the far side. With $a \approx r$,

$$\delta r_{\text{far}} = 2\,\delta a \approx \frac{4\,r\,\delta v}{v}.$$

At 200 km, $r = 6{,}571\,\text{km}$ and $v = 7{,}788\,\text{m/s}$, so a 1 m/s error moves the far side by $4 \times 6{,}571\,\text{km} \times 1/7{,}788 = 3.4\,\text{km}$.
:::

So the far side moves by $\delta r_{\text{far}} \approx 4r\,\delta v/v$, about 3.4 km for every meter per second at 200 km. Put another way, the fractional error in speed gets multiplied by four on its way to the fractional error in the far-side radius: two from the square in the energy, and two because one end of the major axis can't move.

So the moment of cutoff has to be timed finely. At 7.8 km/s, one meter per second is $1/7{,}800$ of the speed, and a stage accelerating at $40\,\text{m/s}^2$ gains it in 25 milliseconds.

```problem
id: speed-error-far-side
level: 2
params:
  z: {range: [180, 600], step: 20}
  dv: {range: [0.5, 5], step: 0.5}
derived:
  r: R_earth + z * 1000
  rk: r / 1000
  v: sqrt(mu_earth / r)
  dr: 4 * r * dv / v / 1000
prompts:
  - |
    Guidance targets a circular orbit at ${{z}}\,\text{km}$. Cutoff happens at the right altitude and flight-path angle, but ${{dv}}\,\text{m/s}$ too fast. By roughly how many kilometers is the far side of the orbit higher than intended?
  - |
    An upper stage overshoots its cutoff speed by ${{dv}}\,\text{m/s}$ while inserting into a ${{z}}\,\text{km}$ circular orbit (horizontal velocity, correct altitude). Estimate the apogee error, in km.
answer: dr
unit: km
tolerance: 0.03
hint: Use $\delta r_{\text{far}} \approx 4r\,\delta v/v$ with $v = \sqrt{\mu/r}$, and measure $r$ from the Earth's center.
solution: |
  Measured from the center, $r = 6{,}371\,\text{km} + {{z}}\,\text{km} = {{rk}}\,\text{km}$, and the circular speed there is $v = \sqrt{\mu/r} = {{v:5}}\,\text{m/s}$. Then

  $$\delta r_{\text{far}} \approx \frac{4\,r\,\delta v}{v} = \frac{4 \times {{rk}}\,\text{km} \times {{dv}}\,\text{m/s}}{ {{v:5}}\,\text{m/s} } = {{dr:3}}\,\text{km}$$

  The ratio $\delta v/v$ is tiny, but it gets multiplied by four times the radius of the orbit.
```

## Errors in direction

A flight-path-angle error does something different. Suppose the vehicle cuts off at the right radius and at exactly circular speed, but with its velocity tilted up by a small angle $\delta\gamma$. Put the circular speed, $v^2 = \mu/r$, into vis-viva and you get $1/a = 1/r$, whichever way the velocity points, so the semi-major axis is still $r$. The size of the orbit is right. What's wrong is its shape. A tilted velocity has a component along the radius, $v\sin\delta\gamma \approx v\,\delta\gamma$, so the vehicle is moving outward, and on a circular orbit nothing ever moves outward. The orbit has to be an ellipse, and the question is how eccentric.

On a near-circular orbit the radius swings in and out once per revolution. To first order in the [[eccentricity]] $e$, with $t$ measured from perigee,

$$r \approx a\,(1 - e\cos nt)$$

where $n = v/a$ is the mean motion, the rate at which the vehicle goes around. Differentiate to get the radial speed:

$$\dot r = a\,e\,n\,\sin nt$$

Its largest value is $aen = ev$, and it comes halfway from perigee to apogee, at $nt = 90^\circ$, where $\cos nt = 0$ and so $r = a$. That's exactly where our vehicle is: at $r = a$ (inserting at circular speed saw to that), moving outward at $v\,\delta\gamma$. Match the two radial speeds:

$$e\,v = v\,\delta\gamma \qquad\Longrightarrow\qquad e = \delta\gamma$$

with $\delta\gamma$ in radians. The perigee and apogee radii are $a(1 \mp e) = r \mp r\,\delta\gamma$, so the orbit dips $r\,\delta\gamma$ below the insertion altitude on one side and rises the same amount above it on the other. Put in numbers for 200 km: $r = 6{,}571\,\text{km}$ and $0.1^\circ = 1.75\times10^{-3}$ rad, so $r\,\delta\gamma = 11.5\,\text{km}$. Every tenth of a degree of tilt costs about 11 km each way.

:::rule[Insertion accuracy]
In low Earth orbit, a speed error of 1 m/s at cutoff moves the far side of the orbit by about 3.5 km, and a flight-path-angle error of 0.1° makes the orbit eccentric by about 11 km each way. Launcher user guides typically promise insertion to within about ten kilometers in altitude and a tenth of a degree in inclination, and flights often do much better. Ten kilometers is only about 3 m/s of speed, so the final seconds of guidance get a great deal of care, and so does the engine's shutdown transient: the thrust doesn't stop the instant the engine is commanded off, and the speed it adds as it tails away has to be allowed for.
:::

:::recap
- In the dense air guidance is open loop, a pitch program flown at near-zero angle of attack, because loads come first and errors are cheap to correct later.
- Above the air it's closed loop: every cycle it solves the path to orbit again from the navigated state, so dispersions and engine failures are absorbed automatically.
- For a vacuum burn over a flat Earth the optimal steering is linear tangent, $\tan\theta = A - Bt$, and the thrust history drops out.
- Guidance of the PEG type estimates $v_{go}$, converts it to $t_{go} = \tau(1 - e^{-v_{go}/v_e})$, solves for $A$ and $B$, and freezes them near cutoff.
- The cutoff targets are radius, speed, flight-path angle and plane. In LEO, 1 m/s of speed error moves the far side of the orbit by about 3.5 km.
:::

```problem
id: gamma-error
level: 2
params:
  z: {range: [180, 500], step: 20}
  dg: {range: [0.02, 0.3], step: 0.02}
derived:
  r: (6371 + z)
  dz: r * rad(dg)
  zp: z - dz
  za: z + dz
prompt: |
  An upper stage cuts off at exactly circular speed for ${{z}}\,\text{km}$ altitude, but its flight-path angle is ${{dg}}^\circ$ instead of zero. Roughly what perigee altitude does the resulting orbit have, in km?
answer: zp
unit: km
tolerance: 0.03
hint: The eccentricity is about $\delta\gamma$ in radians and the semi-major axis hasn't changed, so the perigee and apogee radii are about $r(1 \mp \delta\gamma)$.
solution: |
  Cutting off at circular speed leaves the semi-major axis where it was, $a \approx r = {{r}}\,\text{km}$, and the tilt gives the orbit an eccentricity $e \approx \delta\gamma$, with the angle in radians. So the orbit dips below the insertion radius by $r\,\delta\gamma = {{r}}\,\text{km} \times {{dg}}^\circ \times \pi/180 = {{dz:3}}\,\text{km}$, and the perigee radius is

  $$r_p \approx r(1 - e) = {{r}} - {{dz:3}}\,\text{km}$$

  That makes the perigee altitude about ${{zp:4}}\,\text{km}$, and the apogee about ${{za:4}}\,\text{km}$. The vehicle was inserted at the right altitude and the right speed, and the orbit still swings ${{dz:3}}\,\text{km}$ above and below it.
```
