---
id: vectors-kinematics
title: Vectors and Kinematics
summary: Position, velocity and acceleration as vectors, motion under constant acceleration, projectile motion, and how fast something has to go sideways to fall without landing.
minutes: 85
prereqs:
  - units-estimation
exercises:
  - units-estimation
objectives:
  - Resolve vectors into components and add them
  - Use the constant-acceleration equations in one and two dimensions
  - Analyze projectile motion as two independent one-dimensional problems
  - Compute relative velocity between frames, and say what a turning Earth gives a launch and what it doesn't
practice:
  - target-velocity
  - tower-camera
  - light-the-landing-burn
  - coast-range
  - straight-up-quote
  - clear-to-light
  - over-the-poles
terms:
  - vector
  - displacement
  - velocity
  - acceleration
  - projectile-motion
  - relative-velocity
notes: "Widget projectile-coast (existing). Opening: a rocket's velocity vector tilting from vertical to horizontal. Widget: projectile with
  draggable launch angle/speed showing vx constant, vy changing (and how \"orbit\" is falling and missing,
  anticipated). Keep calculus-based."
---

Follow the velocity of any orbital launch vehicle through its ascent, a Saturn V or an Atlas V, it makes no difference which, and you'll see its direction swing around. At liftoff the velocity points straight up. At engine cutoff in orbit it points almost exactly sideways, and its magnitude is about 7.8 km/s. The rocket doesn't climb to space and then speed up. It climbs only as high as it has to, and it spends nearly all of its effort going sideways.

It does that because height is cheap and speed is expensive. A circular orbit 400 km up is only 6% of the Earth's radius above the ground, and yet anything in it is moving at 7.67 km/s. Why that much? Hold on to the question. By the end of the lesson we'll have a number very close to it, from a right triangle and the way a stone falls.

To think about a path like this we have to keep track of how fast and in which direction, separately, and that's what vectors are for. You've used them for years, so I'll go quickly through the basics and spend the time on using them in rocket problems.

## Vectors: size and direction

A [[vector]] is a magnitude with a direction. In two dimensions the practical way to write one is by its components, its shadows on two axes at right angles. Take a rocket moving at speed $v$ along a path tilted up at an angle $\gamma$ from the horizontal. That angle is the flight-path angle, and the course calls it $\gamma$ everywhere. Its [[velocity]] is

$$\mathbf{v} = (v_x,\, v_y) = (v\cos\gamma,\; v\sin\gamma)$$

with $x$ horizontal, along the ground track (downrange), and $y$ vertical. Going the other way, from components back to speed and angle, is Pythagoras and a tangent:

$$v = |\mathbf{v}| = \sqrt{v_x^2 + v_y^2}, \qquad \gamma = \arctan\frac{v_y}{v_x}$$

The figure shows the triangle these come from, at three moments of an ascent. At liftoff $\gamma = 90^\circ$, so $v_x = 0$ and all of the speed is vertical. Partway up, the velocity has some of each. At cutoff $\gamma$ is close to zero, and $v_y$ is only a small fraction of $v$.

::figure[The velocity along an ascent. Partway up, the velocity $v$ at flight-path angle $\gamma$ is the hypotenuse of a right triangle whose sides are its horizontal and vertical components.]{src="figures/vectors-kinematics-ascent-velocity.svg" alt="An ascent path that starts vertical and ends almost horizontal, with the velocity vector drawn at three points: straight up at liftoff, at 45 degrees partway up with its horizontal and vertical components v cos gamma and v sin gamma, and nearly horizontal at engine cutoff."}

Vectors add component by component, and that's all we mean when we say the forces on a rocket add up. Thrust, weight and drag each have an $x$ part and a $y$ part. Add the $x$ parts and you have the $x$ component of the net force, and the same for $y$. One more tool we'll want: the **dot product**, $\mathbf{a}\cdot\mathbf{b} = ab\cos\theta$. When $\mathbf{b}$ has length 1, it gives the component of $\mathbf{a}$ along $\mathbf{b}$. We'll use it to ask how much of the rocket's weight acts along its flight path, which is the part that slows it down.

:::note
Write your direction conventions down and stick to them. Up can be positive or negative, and either works, but if you mix the two in one solution you'll get a sign wrong. Mixed conventions are where most sign errors come from. In this course $y$ is up, $x$ is downrange, and angles are measured from the horizontal unless I say otherwise.
:::

```problem
id: velocity-components
level: 1
quick: true
params:
  v: {range: [400, 2500], step: 50}
  gam: {range: [10, 80], step: 5}
derived:
  vy: v * sind(gam)
  vx: v * cosd(gam)
prompts:
  - |
    A booster is moving at ${{v}}\,\text{m/s}$ on a path ${{gam}}^\circ$ above the horizontal. What is its vertical velocity component?
  - |
    At engine cutoff a stage has a speed of ${{v}}\,\text{m/s}$ and a flight-path angle of ${{gam}}^\circ$ above the horizon. Find the vertical component $v_y$.
answer: vy
unit: m/s
hint: With the angle measured from the horizontal, the vertical component is the side opposite it, $v\sin\gamma$.
solution: |
  The vertical component is the side of the triangle opposite the angle, so it takes the sine:

  $$v_y = v\sin\gamma = {{v}} \times \sin({{gam}}^\circ) = {{vy:4}}\,\text{m/s}$$

  The horizontal component is $v\cos\gamma = {{vx:4}}\,\text{m/s}$. You can check the pair: $v_x^2 + v_y^2$ should come back to $v^2$.
```

```problem
id: target-velocity
level: 1
params:
  v: {range: [7540, 7600], step: 10}
  gam: {range: [0.6, 2], step: 0.1}
derived:
  vx: v * cosd(gam)
  vy: v * sind(gam)
  dx: 7670 - vx
  dv: hypot(dx, vy)
  short: 7670 - v
prompt: |
  This one is half done, and you finish it.

  An upper stage was meant to shut down moving exactly horizontally at $7{,}670\,\text{m/s}$. It has shut down at ${{v}}\,\text{m/s}$, on a path ${{gam}}^\circ$ above the horizontal. Its small thrusters will put that right. How large a change of velocity do they have to supply?

  **First,** split the velocity it has into components:

  $$v_x = {{v}}\cos {{gam}}^\circ = {{vx:.1f}}\,\text{m/s}, \qquad v_y = {{v}}\sin {{gam}}^\circ = {{vy:.1f}}\,\text{m/s}$$

  **Second,** write down the components it ought to have, and see what's missing from each. The rest is yours.
answer: dv
unit: m/s
hints:
  - It should have $(7{,}670,\ 0)$. The change is what you want minus what you've got, one component at a time.
  - You have the two components of the change. The thrusters have to supply the length of that vector.
solution: |
  What it should have is $(7{,}670,\ 0)\,\text{m/s}$. Subtract what it does have, one component at a time:

  $$\Delta\mathbf{v} = (7{,}670 - {{vx:.1f}},\ 0 - {{vy:.1f}}) = ({{dx:.1f}},\ -{{vy:.1f}})\,\text{m/s}$$

  and the thrusters have to supply the length of that:

  $$|\Delta\mathbf{v}| = \sqrt{ {{dx:.1f}}^2 + {{vy:.1f}}^2 } \approx {{dv:.0f}}\,\text{m/s}$$

  Compare the speeds alone and you'd have said ${{short}}\,\text{m/s}$, and come up short. At orbital speed even a degree in the wrong direction is more than a hundred meters per second.
```

## Position, velocity, acceleration

The position $\mathbf{r}(t)$ says where something is. The velocity is how fast the position changes, and the [[acceleration]] is how fast the velocity changes:

$$\mathbf{v} = \frac{d\mathbf{r}}{dt}, \qquad \mathbf{a} = \frac{d\mathbf{v}}{dt}$$

In engineering we nearly always go the other way. We know the acceleration, because we know the forces, and we want the trajectory, so we integrate. If $\mathbf{a}$ is constant, it's easy. Integrate once and the velocity grows linearly from wherever it started. Integrate again and the position picks up a term in $t^2$. These hold for each component separately:

$$v = v_0 + at, \qquad x = x_0 + v_0 t + \tfrac12 a t^2, \qquad v^2 = v_0^2 + 2a\,(x - x_0)$$

The third one is the first two with the time taken out, and it's worth seeing how. From the first, the time is $t = (v - v_0)/a$. The velocity grows linearly, so its average over that time is just halfway between the ends, $(v_0 + v)/2$. Distance is average velocity times time:

$$x - x_0 = \frac{v_0 + v}{2}\cdot\frac{v - v_0}{a} = \frac{v^2 - v_0^2}{2a}$$

Multiply through by $2a$ and you have the third equation. What it says is that under constant acceleration the square of the speed grows in proportion to the distance covered. Starting from rest, go four times as far and you're going twice as fast.

:::example[The first seconds of a Falcon 9]
At liftoff the thrust is 7,607 kN and the mass 549 t, so the net upward acceleration is $a = F/m - g \approx 13.86 - 9.81 \approx 4.05\,\text{m/s}^2$ (the next lesson justifies this step). Treat the acceleration as constant. How long does the rocket take to rise 100 m, and how fast is it moving then?

---

Before calculating, guess. Four meters per second squared is less than half of $g$, so this is a leisurely start, and I'd expect it to take several seconds to clear even a hundred meters.

We know a distance and an acceleration and we want a time, and the one equation with just those three in it is the one for position. The rocket starts from rest, so $v_0 = 0$ and $y = \tfrac12 a t^2$. Solve for the time:

$$t = \sqrt{\frac{2y}{a}} = \sqrt{\frac{2 \times 100}{4.05}} \approx 7.0\,\text{s}$$

and the speed then is $v = at = 4.05 \times 7.0 \approx 28\,\text{m/s}$, about highway speed for a car.

Does that match what you see? Watch a launch video and the rocket does seem to hang there for the first several seconds, so yes. But I've cheated a little. The engines burn about 2.8 t of propellant every second, so the vehicle gets lighter as it goes and $a$ creeps up, by roughly 10% over these seven seconds. The real rocket is a little ahead of our model.
:::

That cheat can't last. A rocket's acceleration isn't constant, because it's throwing its mass away. So let's do it properly, for the simplest case. Say the thrust $F$ is steady, propellant leaves at a rate $\dot m$ so that the mass is $m_0 - \dot m t$, and the rocket flies straight up above the atmosphere with gravity $g$ pulling down. The acceleration is the net force, thrust minus weight, divided by the mass the rocket has at that moment ([the next lesson](lesson:newtons-laws) sets this out), so

$$a(t) = \frac{F}{m_0 - \dot m t} - g$$

:::think
Integrate $a(t)$ from $t = 0$ to get $v(t)$ for a rocket starting from rest. (The integral you need is $\int dt/(m_0 - \dot m t)$.) Do you recognize the answer?

```formula
lhs: v(t)
answer: F / mdot * ln(m0 / (m0 - mdot * t)) - g * t
vars: [F, mdot, m0, t, g]
symbols: {mdot: \dot m}
catch:
  - answer: F / mdot * ln(m0 / (m0 - mdot * t))
    say: That's the engine's half of it. Gravity has been pulling the whole time.
  - answer: F / mdot * ln((m0 - mdot * t) / m0) - g * t
    say: Try it a moment after ignition. This rocket is being pushed backward. Did a minus sign go missing when you substituted?
  - answer: F * t / m0 - g * t
    say: That holds the mass at its starting value. The rocket gets lighter as it goes.
```

---

The gravity term is easy: $-g$ integrates to $-gt$. For the thrust term, substitute $u = m_0 - \dot m t$, so $du = -\dot m\,dt$, and the integral of $F\,dt/u$ becomes $-(F/\dot m)\ln u$. Evaluate it between $u = m_0$ at the start and $u = m_0 - \dot m t$ now:

$$v(t) = -\frac{F}{\dot m}\,\ln\!\left(1 - \frac{\dot m t}{m_0}\right) - g\,t = \frac{F}{\dot m}\ln\frac{m_0}{m(t)} - g\,t$$

The logarithm is there because the same thrust is acting on less and less mass. The thrust term in $a(t)$ goes as $1/m$, and integrating one over a linear function of time always gives a logarithm.

Now look at $F/\dot m$. It's a force divided by a mass per second, so it has the units of a speed, and it's the exhaust speed $v_e$ from the last lesson, since $F = \dot m v_e$. So the first term is $v_e \ln(m_0/m)$: the [rocket equation](lesson:rocket-equation). The second, $-gt$, is the speed gravity takes away, 9.8 m/s for every second the burn goes on. We got both just by integrating an acceleration. The rocket equation comes out more cleanly from momentum in a later lesson, and the gravity term gets a lesson of its own, [Δv budgets, gravity loss and drag loss](lesson:delta-v-budgets).
:::

```problem
id: tower-camera
level: 2
cases:
  - {s: 1}
  - {s: -1}
params:
  ht: {range: [30, 60], step: 5}
  T: {range: [4.4, 8], step: 0.2}
  err: {range: [7, 20], step: 1}
derived:
  half: T / 2
  rise: 0.5 * 9.81 * half^2
  h: ht + rise
  ft: round((h + s * err) / 0.3048)
  alt: ft * 0.3048
  ans: alt - h
prompt: |
  A model rocket's engine has burned out, and the rocket is still going straight up when it passes a camera on a tower, ${{ht}}\,\text{m}$ above the ground. It passes the same camera again, falling, ${{T}}\,\text{s}$ later, before its parachute opens. The rocket is heavy for its size, so you can leave out the air. Take $g = 9.81\,\text{m/s}^2$.

  The altimeter it carried says that the highest point of the flight was ${{ft}}\,\text{ft}$ above the ground. You suspect the altimeter. How many meters too high is its reading? Make the answer negative if it reads too low.
answer: ans
unit: m
abs: 1
hints:
  - Nobody measured the speed. What do you know about the rocket's speed at the moment halfway between the two passes?
  - Work out the second half of the arc, from the top down to the camera.
solution: |
  The camera gives a time and no speed, but it's enough. Going up and coming down take equally long, because the acceleration is the same all the way. So the top was halfway between the two passes, ${{half}}\,\text{s}$ after the first. At the top the vertical speed is zero, and from there the rocket just falls back to the camera's height:

  $$\tfrac12 g t^2 = \tfrac12 \times 9.81 \times {{half}}^2 \approx {{rise}}\,\text{m}$$

  The camera stands ${{ht}}\,\text{m}$ up, so the top of the flight was at ${{h}}\,\text{m}$. The altimeter's ${{ft}}\,\text{ft}$ [is](lesson:units-estimation) ${{ft}} \times 0.3048 \approx {{alt}}\,\text{m}$, so its reading is off by

  $${{alt}} - {{h}} \approx {{ans:.1f}}\,\text{m}$$

  A stopwatch and a camera are a good check on an instrument, because they can hardly go wrong in the same way it does.
```

```problem
id: light-the-landing-burn
level: 3
params:
  v: {range: [260, 320], step: 10}
  a: {range: [9, 13], step: 0.5}
  late: {range: [0.2, 0.6], step: 0.1}
derived:
  h: v^2 / (2 * a)
  lost: v * late
  left: h - lost
  vsq: 2 * a * lost
  hit: sqrt(vsq)
  a2: v^2 / (2 * left)
  more: 100 * (h / left - 1)
prompt: |
  A spent booster is falling tail first, straight down, at a speed $v$, and it has to light its engine in time to stop at the deck of the ship. While the engine runs, the booster's acceleration is upward and steady. Call it $a$. (That's the net value, with gravity already taken off.)
steps:
  - ask: |
      At what height above the deck must the engine light?
    lhs: h
    answer: v^2 / (2 * a)
    vars: {v: [200, 350], a: [12, 20], g: [9, 10]}
    catch:
      - {answer: v^2 / a, say: "It doesn't keep its full speed all the way down. What's its average speed over the burn?"}
      - {answer: v^2 / (2 * (a - g)), say: "You've taken gravity off twice. It's already in a."}
    hints:
      - It ends with no speed at the deck. Which of the constant-acceleration equations has no time in it?
    solution: |
      We know both speeds and the acceleration, and we want a distance. Nobody has mentioned a time, so use the equation that hasn't got one, $v^2 = v_0^2 + 2a\,(x - x_0)$. The booster goes from $v$ to zero over the height $h$, slowing all the way, so $0 = v^2 - 2ah$ and

      $$h = \frac{v^2}{2a}$$
  - ask: |
      It's falling at ${{v}}\,\text{m/s}$, and with the engine running it slows by ${{a}}\,\text{m/s}$ every second. How high up is that?
    answer: h
    unit: m
    solution: |
      $$h = \frac{ {{v}}^2 }{2 \times {{a}} } = {{h:4}}\,\text{m}$$
  - ask: |
      The engine is told to light at exactly that height, and it comes up ${{late}}\,\text{s}$ late. Until it does, the booster goes on falling at ${{v}}\,\text{m/s}$. After that it slows just as planned. How fast is it going when it meets the deck?
    answer: hit
    unit: m/s
    tolerance: 0.04
    hints:
      - How much height went by before the engine lit?
      - Use $v^2$ again. Each meter of the burn takes the same amount off it.
    solution: |
      The delay costs ${{v}} \times {{late}} = {{lost}}\,\text{m}$ of height. Every meter of the burn takes $2a$ off the square of the speed, so the missing meters leave that much of it over:

      $$v_{\text{hit}} = \sqrt{2 \times {{a}} \times {{lost}} } \approx {{hit:3}}\,\text{m/s}$$

      You might have guessed a few meters per second. But the last stretch of a burn is covered slowly, and those are the meters that went missing.
  - ask: |
      The computer notices that the engine is late, and it can throttle up. By what percentage must it raise the deceleration above the planned ${{a}}\,\text{m/s}^2$, as soon as the engine is running, to stop at the deck after all?
    answer: more
    unit: "%"
    tolerance: 0.05
    hints:
      - The speed is the same as before and the height is less. What does $a = v^2/(2h)$ do?
    solution: |
      The formula turned around says $a = v^2/(2h)$. The speed is unchanged, so $a$ goes up as the height goes down:

      $$\frac{a'}{a} = \frac{h}{h - {{lost}} } = \frac{ {{h:4}} }{ {{left:4}} } \approx {{a2:4}}/{{a}}$$

      That's ${{more:2}}\,\%$ more. So the same delay that would wreck the booster if nobody reacted costs very little if the engine has some thrust in reserve, and that's a reason not to plan a landing burn at full throttle.
```

## Two independent problems

Now switch the engine off. If gravity is the only force, the acceleration is constant and points straight down, and something very convenient happens: the motion splits in two.

$$x = x_0 + v_x t \qquad\text{(no acceleration sideways)}$$

$$y = y_0 + v_{y0}\,t - \tfrac12 g t^2 \qquad\text{(constant acceleration }{-g}\text{)}$$

That's [[projectile-motion]]. The two components don't affect each other at all. Gravity has no sideways part, so it can't touch $v_x$, and the horizontal motion has no say in how fast the thing falls. The only thing they share is the clock.

So we can do the vertical problem on its own. The vertical velocity is $v_y = v_{y0} - gt$, and the highest point, the apogee, is where that reaches zero, at $t = v_{y0}/g$. For the height, use the third constant-acceleration equation with $a = -g$ and a final vertical speed of zero: the rise is $v_{y0}^2/(2g)$, so the apogee is at $y_0 + v_{y0}^2/(2g)$. The flight ends when $y$ comes back to zero, and that's a quadratic in $t$.

After the first stage of a launch vehicle shuts down, it coasts, and if there were no air it would be exactly this kind of projectile. In the figure, set the velocity at cutoff, press **Coast**, and watch what each component does.

::widget{name="projectile-coast"}

:::think
At the very top of its arc, what is the booster's velocity? Is it zero? And what's its acceleration there?

---

It isn't zero. At apogee $v_y = 0$, but $v_x$ hasn't changed, so the booster is still moving sideways at whatever $v_x$ it had at cutoff. The blue arrow in the figure never shrinks. So the speed at the top is the *smallest* speed of the whole flight, and it isn't zero. The acceleration is $g$, straight down, just as it is at every other moment. At the top the booster is still in free fall. It has only stopped rising.
:::

The dashed line in the figure is where the sea really is. Our model has a flat Earth, and over a few hundred kilometers the real surface curves away below the flat one. The faster the projectile, the more that matters, and we're about to see just how much.

First we need to know how fast the ground falls away. Stand on the surface and look out along the horizontal. The line you're looking along is straight and the ground isn't, so the farther out you go, the farther below the line the ground is. Call the distance out along the line $x$ and the gap down to the ground $h$. There's a right triangle in this: the radius $R$ up to your feet, the horizontal line of length $x$, and the line from the Earth's center to the far end of it.

:::think
Find $h$ from that triangle. You'll get a square root, exact and not very friendly. Then use the fact that $x$ is much less than $R$ to turn it into something simpler. (For small $\epsilon$, $\sqrt{1 + \epsilon} \approx 1 + \epsilon/2$.)

```formula
lhs: h
answer: x^2 / (2 * R)
vars: [x, R]
catch:
  - answer: sqrt(R^2 + x^2) - R
    say: That's exact. Now pull the R out of the square root and expand what's left inside.
  - answer: x^2 / R
    say: Nearly. Look at the expansion again. There's a half in it.
```

---

The radius and the horizontal meet at a right angle, so by Pythagoras the far end of the line is $\sqrt{R^2 + x^2}$ from the Earth's center. The ground there is $R$ from the center, so the gap is $h = \sqrt{R^2 + x^2} - R$. That's exact. When $x$ is much less than $R$, pull out the $R$ and expand the square root to first order:

$$\sqrt{R^2 + x^2} = R\sqrt{1 + \frac{x^2}{R^2}} \approx R + \frac{x^2}{2R}$$

Subtract $R$ and we have the drop:

$$h \approx \frac{x^2}{2R}$$
:::

The ground falls away below the horizontal as the square of the distance. Over 1 km the drop is about 8 cm. Over 8 km it's about 5 m.

::figure[The right triangle behind the curvature of the Earth, drawn with the Earth shrunk so that the drop $h$ is visible. The hypotenuse exceeds the radius by $h$.]{src="figures/vectors-kinematics-curvature.svg" alt="The geometry of the Earth's curvature. From a point on the surface, a horizontal line of length x, the radius R to the center, and the line from the center to the end of the horizontal form a right triangle. The hypotenuse is R plus h, where h is how far the ground has dropped below the horizontal line, and for small x it is about x squared over 2R."}

Five meters over eight kilometers. Hold that next to the fact that anything dropped falls about five meters in its first second, and you might already see where this is going.

:::think
Fire a projectile horizontally at speed $v$. After a time $t$ it has fallen $\tfrac12 g t^2$, and it has gone some distance sideways. How fast must it be going for the ground to have curved away by exactly as much as it fell?

```formula
lhs: v
answer: sqrt(g * R)
vars: [g, R, t]
catch:
  - answer: g * R
    say: Check the units. That's the square of a speed.
  - answer: sqrt(2 * g * R)
    say: There's a 2 too many. The fall and the curve of the ground each have a half in them.
```

---

After a time $t$ the projectile is $x = vt$ out, and the ground there has dropped by $x^2/(2R)$. Set that equal to the fall:

$$\frac{(vt)^2}{2R} = \tfrac12 g t^2 \qquad\Longrightarrow\qquad v = \sqrt{gR}$$

Look at what happened to the time. It canceled. The projectile falls as the square of the time. At a steady sideways speed the distance grows in proportion to time, so the ground's drop, which goes as the square of the distance, also goes as the square of the time. Two things that both grow as $t^2$ and agree after one second agree after every second, and the projectile keeps its height above the ground for as long as you like.

With $R = 6{,}371\,\text{km}$ the speed is $\sqrt{9.81 \times 6.371\times10^6} \approx 7{,}900\,\text{m/s}$, or $7.9\,\text{km/s}$. Fired at that speed, the projectile falls 4.9 m in its first second, and the ground under it drops away by 4.9 m too. It's falling around the Earth. That's what an orbit is: a projectile going sideways fast enough that it never lands.

And there's the answer to the question we started with. It's close to the 7.67 km/s of the opening. The small difference comes from the extra height of a real orbit. We'll derive it properly in [circular motion](lesson:circular-motion) and [universal gravitation](lesson:gravitation).
:::

```problem
id: apogee-expression
type: expression
level: 2
vars: {h0: [1000, 100000], vy: [100, 2000], g: [1, 10]}
prompt: |
  A projectile leaves height $h_0$ with upward vertical speed $v_y$ in a uniform gravitational field $g$. Write its maximum height.
answer: h0 + vy^2 / (2 * g)
answerTex: h_0 + \frac{v_y^2}{2g}
symbols: {h0: h_0, vy: v_y}
lhs: h_{\max}
catch:
  - {answer: vy^2 / (2 * g), say: "That's how far it rises. Where did it start from?"}
  - {answer: h0 + vy^2 / g, say: "Check the factor in front. It doesn't keep its starting speed all the way up."}
hint: At the top the vertical speed is zero. Use $v^2 = v_0^2 + 2a\,\Delta y$ with $a = -g$.
solution: |
  At the top the vertical speed has fallen to zero. Put that, and $a = -g$, into $v^2 = v_0^2 + 2a\,\Delta y$: $0 = v_y^2 - 2g\,(h - h_0)$. Solve for $h$:

  $$h = h_0 + \frac{v_y^2}{2g}$$
```

```problem
id: coast-range
level: 2
params:
  v: {range: [700, 2200], step: 100}
  ang: {range: [20, 60], step: 5}
derived:
  vx: v * cosd(ang)
  vy: v * sind(ang)
  disc: sqrt(vy^2 + 2 * 9.81 * 70000)
  tf: (vy + disc) / 9.81
  rng: vx * tf / 1000
  rngm: vx * tf
prompt: |
  A booster cuts off at an altitude of $70\,\text{km}$ moving at ${{v}}\,\text{m/s}$, ${{ang}}^\circ$ above the horizontal. Treating the Earth as flat, with constant $g = 9.81\,\text{m/s}^2$ and no air, how far downrange (in km) does it land?
answer: rng
unit: km
hints:
  - Split the velocity into components. The vertical motion decides how long the flight lasts, and the horizontal motion decides how far the booster gets in that time.
  - Solve $0 = 70{,}000 + v_y t - \tfrac12 g t^2$ for the positive root.
solution: |
  Split the velocity first: $v_x = {{v}}\cos({{ang}}^\circ) = {{vx:5}}\,\text{m/s}$ and $v_y = {{v}}\sin({{ang}}^\circ) = {{vy:5}}\,\text{m/s}$.

  The vertical motion sets the flight time. The booster lands when its height is zero, $0 = 70{,}000 + v_y t - 4.905\,t^2$. That's a quadratic, and the root we want is the positive one:

  $$t = \frac{v_y + \sqrt{v_y^2 + 2(9.81)(70{,}000)}}{9.81} = \frac{ {{vy:5}} + {{disc:5}} }{9.81} \approx {{tf:5}}\,\text{s}$$

  The horizontal motion then just runs at constant speed for that long: $x = v_x t = {{vx:5}} \times {{tf:5}} \approx {{rngm:4}}\,\text{m}$, which is ${{rng:4}}\,\text{km}$.

  This is the flat-Earth answer, from the same model the figure uses. A real trajectory this long is bent by the Earth's curvature and by gravity weakening with height, which is one reason the ascent simulations in later lessons are done numerically.
```

```problem
id: falling-orbit
level: 3
cases:
  - {body: Earth, g: 9.81, R: 6371}
  - {body: the Moon, g: 1.62, R: 1737}
  - {body: Mars, g: 3.71, R: 3390}
derived:
  v: sqrt(g * R * 1000) / 1000
  vm: v * 1000
prompt: |
  A projectile is fired horizontally from the surface of {{body}} (surface gravity ${{g}}\,\text{m/s}^2$, radius ${{R}}\,\text{km}$). Ignore any atmosphere. The ground curves away by $x^2/(2R)$ over a horizontal distance $x$. Use this and the fall $\tfrac12 g t^2$ to find the speed, in km/s, at which the projectile never lands.
answer: v
unit: km/s
tolerance: 0.02
hints:
  - After a time $t$ the projectile has moved $x = vt$ sideways and fallen $\tfrac12 g t^2$.
  - It never lands if it falls exactly as far as the ground curves away, so set $\tfrac12 g t^2 = x^2/(2R)$.
solution: |
  After a time $t$ the projectile is $x = vt$ downrange, so the ground has dropped $\dfrac{v^2 t^2}{2R}$. Set that equal to its fall, $\tfrac12 g t^2$. The time cancels, so if the two match at one moment they match at every moment:

  $$v = \sqrt{gR} = \sqrt{ {{g}}\,\text{m/s}^2 \times {{R}}\times10^3\,\text{m} } = {{vm:4}}\,\text{m/s} = {{v:3}}\,\text{km/s}$$

  That's the speed of a circular orbit skimming the surface of {{body}}. The same reasoning works at any altitude, and you can see from the formula that a bigger planet or stronger gravity asks for more speed.
```

```problem
id: projectile-explain
type: self
level: 2
prompt: |
  Someone says: "A rocket that cuts off with horizontal speed $v_x$ and no vertical speed must come straight down, because gravity pulls down." Using the independence of the horizontal and vertical motions, explain what is wrong, and say what would have to be true for the rocket never to land.
rubric:
  - Gravity changes only the vertical velocity. The horizontal speed is unchanged, so the rocket keeps moving sideways while it falls.
  - The path is a curve (a parabola in the flat model), not a straight drop.
  - It never lands if the ground curves away as fast as it falls, which needs a horizontal speed of about $\sqrt{gR}\approx 7.9\,\text{km/s}$ at Earth's surface.
solution: |
  Gravity pulls only along the vertical, so it changes $v_y$ and leaves $v_x$ alone. The rocket goes on moving sideways at $v_x$ the whole time it's falling, so its path is a curve, a parabola in the flat-Earth model, and not a straight drop. The bigger $v_x$ is, the farther away it hits the ground.

  Make $v_x$ big enough that the Earth curves away beneath the rocket as fast as it falls, and it never lands at all. It's in orbit. At the surface that takes $v_x = \sqrt{gR} \approx 7.9\,\text{km/s}$.
```

```problem
id: straight-up-quote
type: self
level: 2
prompt: |
  A company sells a small rocket that carries $200\,\text{kg}$ of instruments straight up to $400\,\text{km}$ and lets them fall back. A customer writes: "You already get my instruments to 400 km, and the Space Station is at 400 km. What would you charge me extra to leave them up there?"

  Write the reply. Say what their rocket does now, what leaving something up there would take, and put a number on each.
rubric:
  - Straight up to 400 km takes about $\sqrt{2gh} \approx 2.8$ km/s at burnout (a little less, since gravity weakens on the way up)
  - At the top the instruments have no speed at all, and they're back on the ground within ten minutes or so; nothing at that height holds them up
  - Staying up takes about 7.7 km/s sideways, on top of getting there, so it's nearly three times the speed and a different and much larger rocket
solution: |
  Something like this. "Our rocket is moving at about 2.8 km/s when its engine stops, and that's enough to coast up to 400 km. At the top it has used all of that speed up, and it stops and falls back. The whole trip takes between nine and ten minutes. There's nothing at 400 km that would hold your instruments there, and gravity is nearly as strong as it is on the ground.

  The Space Station falls all the time too. It stays up because it's also going sideways at 7.67 km/s, fast enough that the ground curves away beneath it as quickly as it falls. To leave your instruments there we'd have to give them that sideways speed as well, nearly three times what our rocket reaches now. That isn't an extra. It's a different rocket, and a far bigger one."

  The numbers come from $v^2 = v_0^2 + 2a\,(x - x_0)$ with no speed at the top, $v = \sqrt{2 \times 9.81 \times 400{,}000} \approx 2{,}800\,\text{m/s}$, and from the time to climb, $v/g \approx 286\,\text{s}$, which you double. I've kept $g$ constant and left out the air. Gravity is weaker higher up, so the true speed is a little lower, about 2.7 km/s, and it doesn't change the answer to the customer.
```

## Relative velocity: whose frame?

Ask how fast something is going and the honest answer is always "relative to what?" If A moves at $\mathbf{v}_A$ and B at $\mathbf{v}_B$, both measured in the same frame, then A as seen from B moves at

$$\mathbf{v}_{A/B} = \mathbf{v}_A - \mathbf{v}_B$$

That's [[relative-velocity]], and in rocketry it comes up twice right away.

The first is the launch pad. The Earth turns once every 23 h 56 min, so a point on the equator is carried east at $\omega R = 7.292\times10^{-5}\,\text{rad/s} \times 6.378\times10^{6}\,\text{m} \approx 465\,\text{m/s}$. At latitude $\phi$ the ground goes around a smaller circle, of radius $R\cos\phi$, and its speed is $\omega R\cos\phi$. Orbits are described in a frame that doesn't rotate with the Earth, and in that frame a rocket sitting on the pad is already moving at this speed. Launch it eastward and it keeps all of it. At Cape Canaveral, at $\phi = 28.5^\circ$, that's $465 \times \cos 28.5^\circ \approx 409\,\text{m/s}$, around 4% of the roughly 9.4 km/s it takes to reach orbit, losses to gravity and drag included. It's free, which is why launch sites are put as close to the equator as is practical and why most launches head east.

The second is the exhaust. The $v_e$ in the rocket equation is the exhaust speed relative to the rocket. In the ground frame the gas moves at $v - v_e$. At liftoff the rocket is at rest, so the gas leaves at $-v_e$, straight back. But no chemical rocket has an exhaust as fast as 7.8 km/s, so by the time the rocket is near orbital speed $v - v_e$ is positive, and the exhaust is moving forward over the ground, following the rocket. When you meet the [sled figure](lesson:momentum-impulse) in the momentum lesson, this is why some of the pieces turn amber late in the burn. The rocket is still pushing the gas backward, but only relative to itself, and that's the only velocity the thrust cares about.

```problem
id: earth-rotation
level: 2
cases:
  - {site: Kourou, lat: 5.2}
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Starbase, lat: 26.0}
  - {site: Wallops Island, lat: 37.9}
  - {site: Baikonur, lat: 45.9}
derived:
  vrot: 7.2921e-5 * 6378137 * cosd(lat)
prompt: |
  What eastward speed does the launch pad at {{site}} (latitude ${{lat}}^\circ$ N) have because of the Earth's rotation? Use an equatorial radius of $6{,}378\,\text{km}$ and a rotation rate $\omega = 7.292\times10^{-5}\,\text{rad/s}$ (one turn per sidereal day).
answer: vrot
unit: m/s
hint: The pad moves on a circle of radius $R\cos\phi$.
solution: |
  The pad goes around a circle of radius $R\cos\phi$ once per sidereal day, so its speed is

  $$v = \omega R\cos\phi = 7.292\times10^{-5} \times 6.378\times10^{6} \times \cos({{lat}}^\circ) = {{vrot:4}}\,\text{m/s}$$

  At the equator it would be 465 m/s, so the nearer a site is to the equator, the more of an orbit's speed it starts with. A launch due east keeps all of it.
```

```problem
id: exhaust-ground-frame
level: 2
params:
  v: {range: [500, 2500], step: 100}
  ve: {range: [3000, 4000], step: 100}
derived:
  vg: v - ve
prompt: |
  A rocket is climbing vertically at ${{v}}\,\text{m/s}$ relative to the ground, and its exhaust leaves at ${{ve}}\,\text{m/s}$ relative to the rocket. Take upward as positive. What is the velocity of the exhaust relative to the ground?
answer: vg
unit: m/s
hint: $\mathbf{v}_{\text{gas/ground}} = \mathbf{v}_{\text{rocket/ground}} + \mathbf{v}_{\text{gas/rocket}}$, and the exhaust leaves *backward*.
solution: |
  In the rocket's frame the gas moves at $-{{ve}}\,\text{m/s}$, downward. To get its velocity over the ground, add the rocket's own velocity:

  $$v_{\text{gas}} = {{v}} + (-{{ve}}) = {{vg}}\,\text{m/s}$$

  The exhaust is still going down, but more slowly than ${{ve}}\,\text{m/s}$. If the rocket ever reached $v = v_e$, the exhaust would hang still in the ground frame, and beyond that speed it would follow the rocket up.
```

```problem
id: clear-to-light
level: 3
params:
  gam: {range: [20, 40], step: 5}
  B: {range: [15, 35], step: 5}
  D: {range: [10, 20], step: 1}
derived:
  along: 9.81 * sind(gam)
  t: B / along
  u: D / t
require: u > 1
prompt: |
  A first stage has just shut down, $70\,\text{km}$ up and moving at $2{,}200\,\text{m/s}$ on a path ${{gam}}^\circ$ above the horizontal. Pushers will now shove the two stages apart, and both of them coast until the upper stage lights its engine.

  The engine group won't light it until the gap between the stages is at least ${{D}}\,\text{m}$. The trajectory group is watching the upper stage lose speed along its path while it coasts, and they'll accept a loss of ${{B}}\,\text{m/s}$ and no more. What's the smallest speed, one stage relative to the other, that the pushers have to give? There's no air to speak of up there. Use $g = 9.81\,\text{m/s}^2$, and take the path as straight over so short a time.
answer: u
unit: m/s
tolerance: 0.03
hints:
  - The trajectory group has set a time limit, though they've stated it as a speed. How fast does the coasting stage lose speed along its path?
  - Gravity pulls on both stages alike. What does it do to the gap between them?
solution: |
  One group has set a distance and the other has set a time, once you see it. While the upper stage coasts, the only thing slowing it is the part of gravity that points back along its path. The path is tilted up at ${{gam}}^\circ$, so that part is

  $$g\sin\gamma = 9.81 \times \sin {{gam}}^\circ \approx {{along}}\,\text{m/s}^2$$

  and ${{B}}\,\text{m/s}$ is gone after ${{B}}/{{along}} \approx {{t}}\,\text{s}$. That's the longest it may coast.

  Now the gap. Both stages fall with the same acceleration, so gravity drops out of the difference between them, and seen from one stage the other just drifts away at a steady speed. It has to cover ${{D}}\,\text{m}$ in that time:

  $$u = \frac{ {{D}} }{ {{t}} } \approx {{u:3}}\,\text{m/s}$$

  The $70\,\text{km}$ and the $2{,}200\,\text{m/s}$ don't come into it.
```

```problem
id: over-the-poles
level: 3
params:
  lat: {range: [5, 45], step: 0.5}
derived:
  vg: 465.1 * cosd(lat)
  east: 7670 - vg
  north: hypot(7670, vg)
  ans: north - east
  west: atand(vg / 7670)
prompt: |
  A satellite in a low orbit moves at $7{,}670\,\text{m/s}$, measured in the frame that doesn't turn with the Earth. Your rocket has been sending satellites into orbit due east, from a pad at latitude ${{lat}}^\circ$. Now a customer wants one that passes over both poles, so it has to end up moving due north instead, at the same speed.

  Leave out the losses to gravity and drag, which are about the same for both. How much more speed does the rocket itself have to supply for the new orbit than for the old one? The difference is small beside the speeds, so carry five figures.
answer: ans
unit: m/s
tolerance: 0.012
hints:
  - Before the engines light, the rocket is already moving in that frame. Which way, and how fast?
  - What the rocket supplies is the velocity it must end with minus the velocity it starts with, and those are vectors.
solution: |
  What the rocket has to supply is the final velocity minus the one it starts with, and on the pad it's already being carried east at $465.1 \times \cos {{lat}}^\circ \approx {{vg:.0f}}\,\text{m/s}$.

  Going east, the two are in line, and the rocket supplies $7{,}670 - {{vg:.0f}} \approx {{east:.0f}}\,\text{m/s}$.

  Going north, they're at right angles. The rocket has to build up all of the northward speed and also get rid of the eastward speed it was given, so it supplies the vector $(-{{vg:.0f}},\ 7{,}670)$, whose length is

  $$\sqrt{7{,}670^2 + {{vg:.0f}}^2} \approx {{north:.0f}}\,\text{m/s}$$

  The difference is about ${{ans:3}}\,\text{m/s}$. Most of it is the free push you no longer get, and the rest is the price of canceling it: the rocket has to aim about ${{west:2}}^\circ$ west of north. With a rocket that was only just big enough for the eastward orbit, you'd have to offer this customer a smaller satellite.
```

:::recap
- A vector has a magnitude and a direction. We work in components: $v_x = v\cos\gamma$ and $v_y = v\sin\gamma$, with $\gamma$ measured from the horizontal.
- Velocity and acceleration are derivatives of position. For constant $a$: $v = v_0 + at$, $x = x_0 + v_0 t + \tfrac12 at^2$, $v^2 = v_0^2 + 2a\,\Delta x$. A rocket's acceleration isn't constant, and integrating it gives the rocket equation plus a gravity loss.
- Projectile motion is two independent one-dimensional problems. $v_x$ never changes, and the apogee is where $v_y = 0$, at height $y_0 + v_{y0}^2/2g$.
- An orbit is a projectile going fast enough that the ground curves away as fast as it falls, which at Earth's surface means $\sqrt{gR}\approx 7.9\,\text{km/s}$.
- Velocity is relative: $\mathbf{v}_{A/B} = \mathbf{v}_A - \mathbf{v}_B$. The Earth's rotation gives a launch site $465\cos\phi$ m/s eastward for free, and the exhaust speed $v_e$ is measured relative to the rocket.
:::
