---
id: delta-v-budgets
title: Δv Budgets, Gravity Loss and Drag Loss
summary: Why a rocket needs about 9.4 km/s of Δv to reach an orbit where things move at 7.67 km/s, and where the other 1.7 km/s is spent.
minutes: 90
prereqs:
  - rocket-equation
  - gravitation
  - specific-impulse
exercises:
  - rocket-equation
  - gravitation
  - specific-impulse
  - first-order-odes
  - newtons-laws
objectives:
  - Derive the gravity loss for a vertical burn, and work out what more thrust saves and costs
  - Estimate drag and steering losses and the gain from the Earth's rotation, and tell from a flight record which loss has grown
  - Build a Δv budget for reaching low Earth orbit
  - Read a Δv map of the solar system and use it to compare two ways of flying a mission
practice:
  - finish-the-westward-budget
  - hover-time
  - straight-in-lander
  - heat-shield-worth
  - move-the-pad
  - slow-at-staging
  - fly-it-flat
terms:
  - delta-v-budget
  - gravity-loss
  - drag-loss
  - steering-loss
  - burn-time
  - delta-v-map
notes: 'Vertical ascent: Δv_net = v_e ln(MR) - g t_b. LEO budget built to sum to the course-wide 9.4 km/s
  (400 km, ISS-like 51.6° orbit from Florida: 7.67 + 1.6 + 0.15 + 0.25 - 0.28). No widget: the planned
  budget-stack widget was dropped in favor of the staging figure (batch limit of three figures); a static
  table does the job. Loss ranges hedged as "published estimates for vehicles from Saturn V to the Shuttle".'
---

A satellite in a circular orbit 400 km up moves at $7.67\,\text{km/s}$. We got that number from $v_\text{circ} = \sqrt{\mu/r}$ in [gravitation](lesson:gravitation). So you'd think a rocket able to change its own speed by 7.67 km/s could put a satellite there, and it can't. Every launch vehicle that flies to that orbit is built to deliver about $9.4\,\text{km/s}$ of $\Delta v$.

The extra 1.7 km/s isn't a safety margin. It's spent, on every flight, on the way up, and it's expensive. The [rocket equation](lesson:rocket-equation) says what any $\Delta v$ costs in mass:

$$\Delta v = v_e \ln\frac{m_0}{m_f} \qquad\Longleftrightarrow\qquad \frac{m_0}{m_f} = e^{\Delta v/v_e}$$

With $v_e \approx 3\,\text{km/s}$, another 1.7 km/s multiplies the mass ratio by $e^{1.7/3} \approx 1.8$, which is most of a doubling, for speed the satellite never ends up with.

The equation can't tell us where that speed goes. It has no thrust in it and no burn time, and in empty space that was right: a small thruster running for a week and a big engine running for a minute give the same $\Delta v$. Near a planet they don't.

## Gravity loss

The [[rocket-equation|rocket equation]] was derived for a vehicle with nothing acting on it but its own exhaust. Let's stand the rocket on a launch pad, pointing straight up, and switch gravity on. I'm going to leave the air out for now and put it back later.

We can guess the answer before doing any algebra. The engine doesn't know there's a planet underneath, so the thrust does exactly what it did in empty space. Meanwhile the weight $mg$ pulls down, and a weight $mg$ on a mass $m$ is an acceleration $g$ whatever the mass happens to be at that moment. So for every second the engine runs, gravity takes $g$ meters per second of upward speed away, about 10 m/s gone each second. My guess is the ideal $\Delta v$, minus $g$ times however long the burn lasts.

:::think
Check the guess. A rocket of mass $m$ climbs vertically with thrust $F = \dot m\,v_e$, where $\dot m = -dm/dt$ is the rate at which it burns propellant. Gravity $g$ pulls it down. Write Newton's second law, rewrite the thrust using $dm$, and integrate over a burn that lasts a time $t_b$ and takes the mass from $m_0$ to $m_f$. What's the change in speed? (If you did the climb in the rocket equation's practice, you've met this sum. See whether it comes again without looking.)

---

Take upward as positive. There are two forces, the thrust up and the weight down:

$$m\frac{dv}{dt} = -v_e\frac{dm}{dt} - m g$$

The thrust term has a minus sign in front because $dm/dt$ is itself negative (the rocket is getting lighter), so the term comes out positive, as a thrust should. Now divide by $m$ and multiply by $dt$:

$$dv = -v_e\,\frac{dm}{m} - g\,dt$$

The first term is what we had in empty space, the step that integrates to $v_e\ln(m_0/m_f)$. The second is new. Notice that the mass has dropped out of it, which is what we said in words a moment ago.

Integrate each term over the burn, the mass running from $m_0$ to $m_f$ and the time from $0$ to $t_b$. I'll hold $g$ constant, which is fair for a burn that ends a few tens of kilometers up:

$$\Delta v = -v_e\int_{m_0}^{m_f}\frac{dm}{m} - g\int_0^{t_b}dt = -v_e\ln\frac{m_f}{m_0} - g\,t_b$$

Turning the fraction inside the logarithm upside down changes its sign, so

$$\Delta v = v_e \ln\frac{m_0}{m_f} - g\,t_b$$
:::

So the guess was right. The rocket still gets its whole ideal $\Delta v$ from the logarithm, and then gravity takes back $g$ meters per second for every second of the burn. The piece that's subtracted, $g\,t_b$, is called the [[gravity-loss]].

It's a strange loss, because nothing is dissipated the way friction would dissipate it. Every kilogram of propellant delivered its full push. But some of that push went into holding the rocket up while it worked, and only the rest went into speeding it up. A rocket hovering just off the pad burns propellant at a great rate and gains no speed at all.

```problem
id: vertical-burn
level: 1
quick: true
params:
  isp: {range: [240, 340], step: 5}
  ratio: {range: [2, 4.5], step: 0.1}
  tb: {range: [60, 200], step: 5}
derived:
  ve: isp * g0
  ideal: ve * ln(ratio)
  loss: 9.81 * tb
  net: ideal - loss
  psi: isp * (1 - 1 / ratio) / tb
  ideal_whole: round(ideal, 0)
  loss_whole: round(loss, 0)
  net_whole: round(net, 0)
require: psi > 1.2
prompts:
  - |
    A sounding rocket with $I_{sp} = {{isp}}\,\text{s}$ and mass ratio ${{ratio}}$ burns for ${{tb}}\,\text{s}$ straight up. Leaving out drag, how fast is it going at burnout? (Take $g = 9.81\,\text{m/s}^2$ for the whole burn.)
  - |
    A stage with mass ratio ${{ratio}}$ and $I_{sp} = {{isp}}\,\text{s}$ fires straight up from rest for ${{tb}}\,\text{s}$. Leaving out the air, what's its velocity at burnout?
answer: net
unit: m/s
hints:
  - Start with the ideal $\Delta v$ from the rocket equation, $v_e\ln(m_0/m_f)$, with $v_e = I_{sp}\,g_0$.
  - Gravity takes $g\,t_b$ off that.
solution: |
  First the ideal $\Delta v$, as if there were no gravity. The exhaust velocity is $v_e = I_{sp}\,g_0$, so the rocket equation gives $v_e \ln(m_0/m_f) = {{isp}} \times 9.80665 \times \ln({{ratio}}) = {{ideal_whole}}\,\text{m/s}$.

  Then what gravity takes during the burn, $g\,t_b = 9.81 \times {{tb}} \approx {{loss_whole}}\,\text{m/s}$.

  The rocket started from rest, so its speed at burnout is the difference:

  $$v_\text{burnout} = {{ideal_whole}} - {{loss_whole}} \approx {{net_whole}}\,\text{m/s}$$
```

```problem
id: hover-time
level: 3
cases:
  - {where: on Earth, g: 9.81}
  - {where: on the Moon, g: 1.62}
  - {where: on Mars, g: 3.71}
params:
  extra: {range: [50, 300], step: 50}
derived:
  m0: 2000 + extra
  mf: 1200 + extra
  ve: 250 * g0
  t: ve * ln(m0 / mf) / g
prompt: |
  A small test rocket that takes off and lands vertically has a wet mass of $2{,}000\,\text{kg}$, a dry mass of $1{,}200\,\text{kg}$ and $I_{sp} = 250\,\text{s}$. Carrying an extra ${{extra}}\,\text{kg}$ of instruments, it hovers motionless {{where}} ($g = {{g}}\,\text{m/s}^2$), throttling down as it gets lighter so that its thrust always equals its weight. (Ignore any lower limit on its throttle.) How long can it hover before the tanks are empty?
answer: t
unit: s
hints:
  - While it hovers, $\dot m\,v_e = m g$, so $dm/dt = -m g / v_e$. What function decays at a rate proportional to itself?
  - Solve for the time at which $m$ reaches the burnout mass.
solution: |
  Hovering means the thrust equals the weight at every instant. The thrust is $\dot m\,v_e$ with $\dot m = -dm/dt$, so

  $$-\frac{dm}{dt}\,v_e = m g \qquad\Longrightarrow\qquad m(t) = m_0\,e^{-g t / v_e}$$

  The step between the two is the one from first-order equations: the mass falls at a rate proportional to itself, $dm/dt = -m/\tau$ with $\tau = v_e/g$, and that's an exponential decay from $m_0$.

  The tanks are empty when $m = m_f$. Set $m_f = m_0\,e^{-gt/v_e}$, take the logarithm of both sides and solve for $t$:

  $$t = \frac{v_e}{g}\ln\frac{m_0}{m_f} = \frac{250 \times 9.80665}{ {{g}} } \ln\frac{ {{m0}} }{ {{mf}} } = {{t:4}}\,\text{s}$$

  This is gravity loss and nothing else. The whole ideal $\Delta v$, $v_e\ln(m_0/m_f)$, is spent standing still. On Earth, where $g = g_0$, the hover time is $I_{sp}\ln(m_0/m_f)$ in seconds, which is the reading of specific impulse as a time, made literal.
```

## Thrust and the burn time

The loss is $g\,t_b$, in proportion to the [[burn-time]], and this is where thrust gets into the story, because thrust sets the burn time. The rocket has a certain mass of propellant to get through, $m_0 - m_f$, and the engine gets through it at $\dot m$ kilograms per second, which we know from the thrust, $F = \dot m\,v_e$.

I'd like the burn time in terms of ratios, so that it doesn't depend on how big the rocket is. There are two that describe it. One is the mass ratio, $R = m_0/m_f$. The other is the thrust divided by the weight at liftoff, the [[thrust-to-weight-ratio]], which we'll write $\psi = F/(m_0 g_0)$. That one has to be more than 1 or the rocket just sits on the pad.

:::think
Find the burn time from $v_e$, $g_0$ and those two ratios.

```formula
lhs: t_b
answer: ve * (1 - 1/R) / (psi * g0)
vars: [ve, g0, R, psi]
symbols: {ve: v_e, g0: g_0, psi: \psi}
catch:
  - answer: ve / (psi * g0)
    say: That burns up the whole rocket. How much of the starting mass is propellant?
  - answer: ve * (R - 1) / (psi * g0)
    say: That's the propellant as a multiple of the final mass. The thrust-to-weight ratio is built on the starting mass.
  - answer: ve * (1 - 1/R) / psi
    say: Check the units. This is a speed, and you want a time.
```

---

The burn time is the propellant divided by the flow, and $F = \dot m\,v_e$ gives the flow, $\dot m = F/v_e$:

$$t_b = \frac{m_0 - m_f}{\dot m} = \frac{(m_0 - m_f)\,v_e}{F}$$

Divide the top and the bottom by the liftoff weight $m_0 g_0$ and the size of the rocket drops out:

$$t_b = \frac{v_e}{g_0}\cdot\frac{1 - m_f/m_0}{F/(m_0 g_0)} = \frac{v_e}{g_0}\cdot\frac{1 - 1/R}{\psi}$$

The first piece, $v_e/g_0$, is the [specific impulse](lesson:specific-impulse) in seconds. The top of the fraction is the share of the liftoff mass that is propellant, and the bottom is the thrust-to-weight ratio.
:::

Now we can see what thrust does. Double it, and the same propellant is gone in half the time, so gravity has half as long to work and the gravity loss is halved.

:::example[A Falcon 9 first stage, straight up]
Take the first stage with the second stage and a $15\,\text{t}$ payload on top of it.

| Quantity | Value |
|---|:--:|
| Mass at liftoff, $m_0$ | about 563 t |
| Mass at first-stage burnout, $m_f$ | about 152 t |
| Mass ratio, $m_0/m_f$ | 3.70 |
| Average exhaust velocity, $v_e$ | about 2,900 m/s |
| Liftoff thrust-to-weight ratio, $\psi$ | about 1.4 |

Suppose it flew straight up for its whole burn. How much of its $\Delta v$ would it keep?

---

What it keeps is the ideal $\Delta v$ less $g\,t_b$, so there are two things to work out. Start with what it would get in empty space, from $v_e \ln(m_0/m_f)$:

$$2{,}900 \times \ln 3.70 = 2{,}900 \times 1.31 \approx 3{,}800\,\text{m/s}$$

Now the burn time, from the formula we just built. The stage's $v_e/g_0$ is $2{,}900/9.81 = 296\,\text{s}$, and the propellant share is $1 - 1/3.70 = 0.730$, so

$$t_b = \frac{2{,}900}{9.81}\cdot\frac{1 - 1/3.70}{1.4} = 296 \times \frac{0.730}{1.4} \approx 154\,\text{s}$$

The real stage shuts down about two and a half minutes after liftoff, so the model is giving us a sensible figure.

Gravity takes $g$ for each of those seconds, $g\,t_b \approx 9.81 \times 154 \approx 1{,}510\,\text{m/s}$.

That leaves about $2{,}300\,\text{m/s}$ of the $3{,}800$. Flown straight up, the stage would hand 40% of its ideal $\Delta v$ to gravity.
:::

If thrust is the cure, why not fit enough engines for $\psi = 5$ and be done in under a minute? There are three things against it. Engines have mass, and every kilogram of engine takes something off the payload. A lot of thrust also means a lot of speed while the rocket is still low in the atmosphere, which is where drag and the aerodynamic loads on the structure are at their worst. And the structure and the payload have to survive the acceleration. Launch vehicles settle on a liftoff thrust-to-weight ratio of about 1.2 to 1.5.

```problem
id: gravity-loss-symbolic
type: expression
level: 2
vars: {ve: [2500, 4500], R: [1.5, 10], psi: [1.1, 4]}
prompt: |
  A rocket burns straight up at constant thrust. Write its gravity loss (taking $g = g_0$ for the whole burn) in terms of the exhaust velocity $v_e$, the mass ratio $R$ and the liftoff thrust-to-weight ratio $\psi$.
lhs: \Delta v_\text{gravity}
symbols: {ve: v_e, psi: \psi}
catch:
  - answer: ve / psi
    say: That's the loss if the whole rocket were propellant. Some of the starting mass is still there at the end.
answer: ve * (1 - 1/R) / psi
answerTex: \frac{v_e\,(1 - 1/R)}{\psi}
hints:
  - The gravity loss is $g_0 t_b$. Get $t_b$ as the propellant mass divided by the mass flow, with $\dot m = F/v_e$.
  - Write $F = \psi\,m_0 g_0$ and $m_f = m_0/R$.
solution: |
  The burn lasts as long as the propellant does, so the burn time is the propellant mass $m_0 - m_f$ divided by the mass flow $\dot m = F/v_e$. Put in $m_f = m_0/R$ and $F = \psi\,m_0 g_0$, and $m_0$ cancels:

  $$t_b = \frac{m_0 - m_f}{F/v_e} = \frac{m_0 (1 - 1/R)\,v_e}{\psi\,m_0 g_0} = \frac{v_e(1 - 1/R)}{\psi\,g_0}$$

  Gravity takes $g_0$ for each second of that, and the $g_0$ cancels too:

  $$g_0\,t_b = \frac{v_e\,(1 - 1/R)}{\psi}$$

  At $\psi = 1$ and a large mass ratio the loss is nearly $v_e$ itself, and it falls off as $1/\psi$.
```

```problem
id: why-not-high-twr
type: self
level: 2
prompts:
  - |
    Gravity loss falls as the thrust-to-weight ratio rises. Give three reasons why launch vehicles still leave the pad with a thrust-to-weight ratio of only about 1.2 to 1.5.
  - |
    A student wants to halve a launch vehicle's gravity loss by doubling the number of first-stage engines. In three or four sentences, say what that would cost.
rubric:
  - Engines have mass, and extra dry mass on the first stage comes out of the payload
  - Higher thrust means higher speed low in the atmosphere, hence more drag loss and higher aerodynamic loads (Max-Q)
  - Higher acceleration loads the structure and payload, which then need to be stronger and heavier
  - (Bonus) The gravity saving shrinks as the trajectory flattens; most of the loss happens early, and the thrust-to-weight ratio rises anyway as propellant burns off
solution: |
  More engines would shorten the first stage's burn, and with it the stage's share of the gravity loss: doubling them roughly halves both. But engines are heavy, and every extra metric ton of dry mass on the first stage lowers its mass ratio and comes out of the payload.

  More thrust also drives the vehicle faster through the thick air low down, which raises the drag loss and the peak aerodynamic loads the structure has to carry. And more acceleration needs a stronger, heavier structure and gives the payload a rougher ride.

  There's one more thing on the side of modest thrust. The thrust-to-weight ratio goes up on its own as the propellant burns off, because the same engines are pushing a vehicle that keeps getting lighter. So a liftoff value of 1.2 to 1.5 is the usual best compromise.
```

```problem
id: straight-in-lander
level: 3
params:
  v: {range: [2500, 2650], step: 10}
  a: {range: [8, 12], step: 0.5}
  M: {range: [1000, 3000], step: 100}
  ve: {range: [3000, 3200], step: 50}
  f: {range: [0.012, 0.055], step: 0.001}
derived:
  a2: 2 * a
  x: round(f * M)
  net: a - 1.62
  tb: v / net
  dv: a * v / net
  lost: dv - v
  dv2: a2 * v / (a2 - 1.62)
  k1: exp(-dv / ve)
  k2: exp(-dv2 / ve)
  land1: M * k1
  land2: M * k2
  more: land2 - land1
  gain: more - x
require: abs(gain) > 0.005 * M + 4
prompt: |
  An uncrewed lander falls straight at the Moon without stopping in orbit first, as the Surveyor landers did in the 1960s. It lights its engine while it's falling at a speed $v$, and it should reach the surface with no speed left. The engine throttles down as the lander gets lighter, so that its push alone would always give the same acceleration $a$. Take the Moon's gravity as a steady $g$ all the way down, which overstates it somewhat, because the burn starts hundreds of kilometers up.
steps:
  - ask: |
      How much $\Delta v$ does the engine have to supply?
    lhs: \Delta v
    answer: a * v / (a - g)
    vars: [a, v, g]
    catch:
      - {answer: v, say: "That would do in empty space. Here gravity goes on pulling the lander down for as long as the burn lasts."}
      - {answer: a * v / (a + g), say: "Which way does gravity act while the engine is slowing the lander?"}
      - {answer: v / (a - g), say: "That's how long the burn lasts. How much does the engine supply in that time?"}
      - {answer: g * v / (a - g), say: "That's what gravity adds during the burn. The speed it came in with has to go as well."}
    hints:
      - At what rate does the lander actually lose speed?
      - That rate gives the length of the burn. The engine supplies $a$ for all of it.
    solution: |
      The engine slows the lander at $a$ and gravity speeds it up at $g$, so it loses speed at $a - g$ and the burn lasts $v/(a - g)$. The engine supplies $a$ for every second of that:

      $$\Delta v = a\,\frac{v}{a - g} = \frac{a\,v}{a - g}$$

      As the engine gets stronger this comes down toward $v$, and as $a$ comes down toward $g$ it grows without limit, because an engine that only just holds the lander up never stops it.
  - ask: |
      The lander is falling at ${{v}}\,\text{m/s}$ when it lights, the engine gives it $a = {{a}}\,\text{m/s}^2$, and the Moon's gravity is $1.62\,\text{m/s}^2$. What $\Delta v$ is that?
    answer: dv
    unit: m/s
    solution: |
      $$\Delta v = \frac{ {{a}} \times {{v}} }{ {{a}} - 1.62 } \approx {{dv}}\,\text{m/s}$$

      So gravity costs about ${{lost:3}}\,\text{m/s}$ on top of the speed the lander arrived with.
  - ask: |
      The lander has a mass of ${{M}}\,\text{kg}$ when it lights, and $v_e = {{ve}}\,\text{m/s}$. An engine that gives twice the acceleration, with the same exhaust velocity, is ${{x}}\,\text{kg}$ heavier. The mass at ignition can't change. How much more could the lander set down on the Moon, apart from the engine itself? Make it negative if the bigger engine isn't worth it.
    answer: gain
    unit: kg
    abs: 4
    hints:
      - Find the new $\Delta v$ from your formula. How much of the lander is left after each burn?
      - Part of what's left is the extra engine.
    solution: |
      With $a = {{a2}}\,\text{m/s}^2$ the burn is shorter and the $\Delta v$ drops to ${{dv2}}\,\text{m/s}$. What's left after a burn is $M\,e^{-\Delta v/v_e}$:

      $$ {{M}} \times e^{-{{dv}}/{{ve}} } \approx {{land1}}\,\text{kg}, \qquad {{M}} \times e^{-{{dv2}}/{{ve}} } \approx {{land2}}\,\text{kg}$$

      So the bigger engine gets about ${{more:3}}\,\text{kg}$ more to the ground, and ${{x}}\,\text{kg}$ of that is the engine. The difference is ${{gain:.0f}}\,\text{kg}$, and that's the number to choose by. There's little to be had from going further, because the gravity loss was only ${{lost:3}}\,\text{m/s}$ to begin with and we've already saved more than half of it.
```

## Tipping over

Real rockets do much better than the 40% of that example, and they do it by not flying straight up for long.

Gravity always pulls straight down, but once the rocket's path is tilted, only part of that pull works against its speed. Call the angle of the path above the local horizontal $\gamma$. It's the [[flight-path-angle]].

:::think
How much speed does gravity take from the rocket in each second, when the path is tilted at $\gamma$?

```formula
lhs: \text{loss per second}
answer: g * sin(gamma)
vars: [g, gamma]
symbols: {gamma: \gamma}
catch:
  - answer: g * cos(gamma)
    say: That's the other piece. Try it on a rocket flying level, where the angle is zero. Should gravity be slowing it down?
  - answer: g
    say: That's right for a rocket going straight up. Now the path leans, and part of the pull is across it.
```

---

Split $g$ into two pieces. The piece along the flight path is $g\sin\gamma$. It points backward along the path and slows the rocket down.

The piece across the path is $g\cos\gamma$. It bends the path over toward the horizontal, but a push at right angles to the velocity doesn't add speed or take it away.
:::

::figure[Gravity split into a piece along the flight path and a piece across it. Only the piece along the path, $g\sin\gamma$, takes speed away. The piece across it turns the path over.]{src="figures/delta-v-budgets-gravity-component.svg" alt="A rocket climbing along a curved flight path at a flight-path angle gamma above the local horizontal. Its thrust acceleration points along the path. The gravitational acceleration g points straight down and is resolved into g sin gamma, along the path and opposing the motion, and g cos gamma, across the path."}

So only the piece along the path is a loss, and adding it up over the burn gives the general form:

$$\Delta v_\text{gravity} = \int_0^{t_b} g \sin\gamma\;dt$$

Check it on the case we know. Straight up, $\gamma = 90°$ and $\sin\gamma = 1$ for the whole burn, and the integral is $g\,t_b$ again. Flying level, $\sin\gamma = 0$ and gravity costs nothing, however long the engine runs.

That tells a rocket what to do. It has to start out steeply, to get clear of the thick air near the ground, but then it tips over, and by the time the upper stage is burning the path is nearly horizontal and $\sin\gamma$ is small. The maneuver is called the [[gravity-turn]], and it's the subject of [ascent trajectories](lesson:ascent-trajectories).

:::rule[Gravity loss on the way to orbit]
Published estimates for launch vehicles from the Saturn V to the Space Shuttle put the total gravity loss at roughly **1.2 to 1.6 km/s**, which makes it by far the largest of the losses. It's smallest for high thrust and for short trajectories that flatten out early. For burns made in orbit it falls to nearly zero, because there the flight path is horizontal and the burn is short.
:::

## Drag and steering

Gravity accounts for most of the 1.7 km/s. Two smaller losses go with it, and the first is the air. A drag force $D$ on a vehicle of mass $m$ slows it down at $D/m$, and that deceleration, added up over the flight, is the drag loss, $\int D/m\;dt$. I'd have guessed this was a big item, since the rocket goes supersonic while it's still in the atmosphere. It's the smallest of the three, typically **0.05 to 0.15 km/s**.

:::think
A large launch vehicle passes through its greatest dynamic pressure, called [[max-q]], at roughly $q \approx 30\,\text{kPa}$. Take a drag coefficient of 0.5 and a frontal area of $10.5\,\text{m}^2$ (that's the 3.66 m diameter of a Falcon 9), and estimate the drag force and the deceleration it gives a vehicle of about 400 t at that moment. Why is the drag loss so small?

---

The drag force is the dynamic pressure times the drag coefficient times the frontal area ([drag, lift and dynamic pressure](lesson:aero-forces) explains why):

$$D = q\,C_D A \approx 30{,}000 \times 0.5 \times 10.5 \approx 160{,}000\,\text{N} = 160\,\text{kN}$$

But it's pushing on 400 t, and $160\,\text{kN}$ divided by $400{,}000\,\text{kg}$ is about $0.4\,\text{m/s}^2$, a twenty-fifth of gravity. And this is the worst moment of the flight. Even two whole minutes at that deceleration would cost only about 50 m/s, the low end of the range I gave.

Two things keep it small. A launch vehicle is big, dense and slender, so it has a lot of mass behind each square meter of frontal area, which is what a high [[ballistic-coefficient]] means. (A smaller rocket has less, and loses more.) And it climbs out of the thick air before it's going really fast.
:::

The second small loss comes from pointing the engine. Suppose the thrust $F$ makes an angle $\alpha$ with the velocity.

:::think
How much less speed does the vehicle gain in each second than it would with the thrust lined up? Its mass is $m$.

```formula
lhs: \text{loss per second}
answer: F / m * (1 - cos(alpha))
vars: [F, m, alpha]
symbols: {alpha: \alpha}
catch:
  - answer: F / m * cos(alpha)
    say: That's what it does gain. How far short is that of the thrust lined up?
  - answer: F / m * sin(alpha)
    say: That's the part of the thrust that pushes sideways. Compare the part along the velocity with the whole thrust.
```

---

The thrust gives the vehicle an acceleration $F/m$, but only the part of it that lies along the velocity, $(F/m)\cos\alpha$, makes the vehicle go faster. The rest pushes sideways and turns the path. Lined up, all of $F/m$ would have gone into speed, so the shortfall is

$$\frac{F}{m} - \frac{F}{m}\cos\alpha = \frac{F}{m}\,(1 - \cos\alpha)$$
:::

That shortfall, added up over the flight, is the [[steering-loss]]:

$$\Delta v_\text{steering} = \int \frac{F}{m}\,(1 - \cos\alpha)\;dt$$

How bad is it? For a small angle, $1 - \cos\alpha \approx \alpha^2/2$ with $\alpha$ in radians. At $5°$, which is 0.087 rad, that's 0.004, so a few degrees of steering costs a fraction of a percent of the thrust. It isn't something a designer can get rid of, though, because the guidance system swings the thrust away from the velocity on purpose, to shape the trajectory. Over a whole ascent the cost runs from tens of m/s to a few hundred.

```problem
id: slow-at-staging
level: 3
cases:
  - {gx: 1, verdict: "So the engine did its job, and gravity had more of the climb to work on than it should have. The rocket flew too steeply for too long, and I'd look at the program that tips it over."}
  - {gx: 0, verdict: "So the path was as planned. The accelerometer never felt the speed that's missing, which means the push was short. The air is the only other thing it feels, and the drag would have had to more than double, so I'd start with the engine."}
  - {gx: 0.4, verdict: "So both groups have a point. The accelerometer missed part of the speed itself, which means the push came up short, and gravity took the rest of what's missing. I'd look at the engine and at the steepness of the path."}
params:
  ideal: {range: [3700, 4000], step: 20}
  Gp: {range: [900, 1150], step: 10}
  Dp: {range: [80, 120], step: 5}
  s: {range: [130, 260], step: 10}
derived:
  Vp: ideal - Gp - Dp
  Ap: ideal - Dp
  A: Ap - (1 - gx) * s
  V: Vp - s
  G: A - V
  extra: G - Gp
prompt: |
  A first stage reached cutoff ${{s}}\,\text{m/s}$ slower than planned. Its burn lasted as long as it should have, and the thrust was kept along the flight path the whole way. This is what the plan said and what came back.

  | | Planned | Recorded |
  |:--|:--:|:--:|
  | Ideal $\Delta v$ of the burn | ${{ideal}}\,\text{m/s}$ | not measured |
  | Gravity loss | ${{Gp}}\,\text{m/s}$ | not measured |
  | Drag loss | ${{Dp}}\,\text{m/s}$ | not measured |
  | Accelerometer reading along the path, added up over the burn | | ${{A}}\,\text{m/s}$ |
  | Speed at cutoff | ${{Vp}}\,\text{m/s}$ | ${{V}}\,\text{m/s}$ |

  One group blames the engine and another says the rocket was flown too steeply. How much more speed than planned did gravity take? Answer 0 if gravity took what it was supposed to.
answer: extra
unit: m/s
abs: 10
hints:
  - What does an accelerometer feel, and what doesn't it feel?
  - The rocket's speed and the accelerometer's total differ by one thing. Which?
solution: |
  Two of the forces on the rocket press on it, the thrust and the drag, and an accelerometer feels both. Gravity pulls on the instrument and the rocket alike, so [it doesn't feel that](lesson:newtons-laws). Added up over the burn it shows the speed the rocket would have had without gravity, and the real speed is lower by the gravity loss:

  $$\Delta v_\text{gravity} = {{A}} - {{V}} = {{G}}\,\text{m/s}$$

  The plan had ${{Gp}}\,\text{m/s}$, so gravity took ${{extra}}\,\text{m/s}$ more than it was supposed to.

  Now the other half. The accelerometer should have shown ${{ideal}} - {{Dp}} = {{Ap}}\,\text{m/s}$, and it shows ${{A}}$. {{verdict}}
```

```problem
id: fly-it-flat
type: self
level: 2
prompt: |
  "Gravity loss is $\int g\sin\gamma\,dt$," a colleague writes, "and it's the biggest item on the list. So let's tip the rocket over as soon as it's clear of the tower and fly level from there. $\sin\gamma$ is zero, and we save a kilometer and a half per second."

  The rocket has $7{,}600\,\text{kN}$ of thrust and weighs $5{,}400\,\text{kN}$. Its frontal area is $10.5\,\text{m}^2$, its drag coefficient about 0.5, and the air near the ground has a density of about $1.2\,\text{kg/m}^3$.

  Write the reply you'd send, with at least two numbers in it that show what would happen.
rubric:
  - To fly level the rocket still has to hold itself up, so the thrust must point well above the path, and the loss comes back as steering loss
  - Puts a number on that, such as 5,350 kN left along the path, or about 30% of the thrust lost
  - Puts a number on the air, such as a dynamic pressure near 150 kPa at 500 m/s, about five times what a launch vehicle normally meets
  - (Bonus) Says what is done instead, which is to climb out of the thick air first and tip over gradually
solution: |
  The integral is right, but something has to keep the rocket up. If it's flying level and not falling, the thrust has to have an upward part equal to the weight, $5{,}400\,\text{kN}$ of its $7{,}600$. That leaves

  $$\sqrt{7{,}600^2 - 5{,}400^2} \approx 5{,}350\,\text{kN}$$

  to speed it up, so 30% of the thrust is gone. It has moved from the gravity line of the budget to the steering line. It would shrink as the rocket got lighter, but we'd be pointing some 45° away from the direction of flight to begin with.

  And we'd be doing it at the bottom of the atmosphere. At only $500\,\text{m/s}$ the dynamic pressure would be $\tfrac12 \times 1.2 \times 500^2 = 150{,}000\,\text{Pa}$, five times the 30 kPa a launch vehicle usually meets at its worst. The drag would be $150 \times 0.5 \times 10.5 \approx 790\,\text{kN}$ and climbing with the square of the speed, and a rocket held at a large angle to that wind would very likely break.

  So climb first and tip over gradually, so that the path is nearly level by the time the air is thin and the speed is high enough to help hold the rocket up.
```

## The Earth's rotation and the budget

Now the gain. The launch pad is already moving, because the Earth carries it around, once every sidereal day of 86,164 s. A point on the equator goes once around the Earth's circumference in that time, so it's moving east at

$$v_\text{rot} = \frac{2\pi \times 6{,}378\,\text{km}}{86{,}164\,\text{s}} = 0.465\,\text{km/s} = 465\,\text{m/s}$$

A site at latitude $\phi$ goes around a smaller circle, of radius $R\cos\phi$, in the same time, so it moves at $465\cos\phi\,\text{m/s}$. A rocket launched due east has that speed before its engines light. From Cape Canaveral, at $28.5°$, it's $465 \times \cos 28.5° = 409\,\text{m/s}$, for nothing.

It only helps if you're going east. A launch into a polar orbit heads north or south and gets nothing out of the rotation. A launch to the west, into a retrograde orbit, is worse off still: it first has to cancel the eastward speed it started with and then build up the whole orbital speed in the other direction.

We now have every item, and adding them to the orbital speed gives a [[delta-v-budget]]. The middle column is the range across vehicles and orbits, and the last is one particular case.

| Item | Typical range (km/s) | 400 km, 51.6° orbit from Florida (km/s) |
|---|:--:|:--:|
| Orbital speed | ≈ 7.7 | 7.67 |
| [Gravity loss](term:gravity-loss) | 1.2–1.6 | 1.60 |
| [Drag loss](term:drag-loss) | 0.05–0.15 | 0.15 |
| [Steering loss](term:steering-loss) | 0.05–0.35 | 0.25 |
| Earth rotation | 0 to −0.46 | −0.28 |
| **Total** | **≈ 8.5–9.8** | **≈ 9.4** |

The orbit in the last column is roughly the International Space Station's. Why does it get only 0.28 km/s from the rotation when Florida has 0.41 to offer? Because an orbit tilted at 51.6° can't be reached by flying due east from there. The launch heads north-east, and only part of the pad's eastward speed lies along that direction.

Don't read the entries as measurements. They're representative, and two vehicles flying to the same orbit can differ by a few hundred m/s. This course takes $9.4\,\text{km/s}$ to low Earth orbit as its standard figure, the 7.67 and the 1.7 we started with.

:::rule[Why launch sites are where they are]
The best sites are at low latitude with open ocean to the east.

| Site | Latitude | Gain from rotation |
|---|:--:|:--:|
| Kourou, French Guiana | 5° N | 463 m/s |
| Cape Canaveral, Florida | 28.5° N | 409 m/s |
| Baikonur, Kazakhstan | 45.9° N | 324 m/s |

Kourou can also reach nearly any inclination. An orbit with an inclination below the site's latitude needs an expensive change of plane, which is why sites near the equator are valued for geostationary launches.
:::

```problem
id: rotation-gain
level: 1
cases:
  - {site: Kourou (French Guiana), lat: 5.2}
  - {site: Cape Canaveral (Florida), lat: 28.5}
  - {site: Starbase (Texas), lat: 26.0}
  - {site: Tanegashima (Japan), lat: 30.4}
  - {site: Baikonur (Kazakhstan), lat: 45.9}
  - {site: Plesetsk (Russia), lat: 62.9}
derived:
  v: 465.1 * cosd(lat)
prompts:
  - |
    How much eastward speed does the Earth's rotation give a rocket launched due east from {{site}}, at latitude ${{lat}}°$? (The equator moves at $465.1\,\text{m/s}$.)
  - |
    A launch site at {{site}} is at latitude ${{lat}}°$. How much $\Delta v$ does the Earth's rotation save on a launch due east? Take the speed of the surface at the equator as $465.1\,\text{m/s}$.
answer: v
unit: m/s
hint: The site goes around a circle of radius $R\cos\phi$ once per sidereal day.
solution: |
  The site goes around the Earth's axis on a circle of radius $R\cos\phi$, in the same time a point on the equator takes to go around a circle of radius $R$. So its speed is the equator's speed times $\cos\phi$:

  $$v = 465.1 \times \cos({{lat}}°) = {{v:4}}\,\text{m/s}$$
```

```problem
id: leo-budget
level: 2
params:
  z: {range: [200, 800], step: 50}
  grav: {range: [1200, 1600], step: 50}
  drag: {range: [50, 150], step: 10}
  steer: {range: [50, 300], step: 25}
  lat: {choice: [5.2, 28.5, 34.6, 45.9]}
derived:
  vorb: sqrt(mu_earth / ((6371 + z) * 1000))
  rot: 465.1 * cosd(lat)
  total: (vorb + grav + drag + steer - rot) / 1000
prompt: |
  Build the $\Delta v$ budget for a launch due east from latitude ${{lat}}°$ into a circular orbit at an altitude of ${{z}}\,\text{km}$ ($R_\oplus = 6{,}371\,\text{km}$, $\mu = 3.986 \times 10^{14}\,\text{m}^3/\text{s}^2$). Take a gravity loss of ${{grav}}\,\text{m/s}$, a drag loss of ${{drag}}\,\text{m/s}$ and a steering loss of ${{steer}}\,\text{m/s}$. What total $\Delta v$ does the vehicle have to provide?
answer: total
unit: km/s
hints:
  - The orbital speed is $\sqrt{\mu/r}$, with $r = R_\oplus + h$ in meters, $h$ the altitude.
  - The Earth's rotation gives $465.1\cos\phi$ m/s, and that comes off the total.
solution: |
  Start with the speed the orbit needs, $v_\text{circ} = \sqrt{\mu/r}$. The radius is measured from the Earth's center, $r = (6{,}371 + {{z}})\,\text{km}$, and it goes in as meters:

  $$v = \sqrt{\frac{3.986\times10^{14}}{ ({{z}} + 6{,}371) \times 10^3 }} = {{vorb:4}}\,\text{m/s}$$

  Next, what the rotation gives a launch due east from this latitude, $465.1\cos({{lat}}°) = {{rot:3}}\,\text{m/s}$.

  The three losses add to the orbital speed and the rotation comes off:

  $$\Delta v = ({{vorb:4}} + {{grav}} + {{drag}} + {{steer}} - {{rot:3}})\,\text{m/s} = {{total:3}}\,\text{km/s}$$
```

```problem
id: finish-the-westward-budget
level: 1
params:
  z: {range: [300, 600], step: 50}
  grav: {range: [1200, 1500], step: 50}
  drag: {range: [100, 150], step: 10}
  steer: {range: [50, 250], step: 25}
  m: {range: [-300, 300], step: 10}
derived:
  loss: grav + drag + steer
  rot: 465.1 * cosd(31.9)
  vorb: sqrt(3.986e14 / ((6371 + z) * 1000))
  need: vorb + loss + rot
  have: round(need + m, -1)
  margin: have - need
require: abs(margin) > 50
prompt: |
  This one is half done, and you finish it.

  Israel launches its satellites to the west, out over the Mediterranean, so that nothing falls on its neighbors. Take a small launcher flying due west from its site at latitude $31.9°$, into a circular orbit at ${{z}}\,\text{km}$. Its stages are good for ${{have}}\,\text{m/s}$ of $\Delta v$ altogether.

  **First,** the losses. For this flight they're put at ${{grav}}\,\text{m/s}$ for gravity, ${{drag}}$ for drag and ${{steer}}$ for steering, which makes ${{loss}}\,\text{m/s}$.

  **Second,** the ground under the pad moves east at $465.1 \times \cos 31.9° = {{rot:3}}\,\text{m/s}$.

  **Third,** find the speed the orbit needs, put the budget together, and say how much $\Delta v$ is left over. Make it negative if the launcher falls short. ($R_\oplus = 6{,}371\,\text{km}$, $\mu = 3.986 \times 10^{14}\,\text{m}^3/\text{s}^2$.)
answer: margin
unit: m/s
abs: 15
hints:
  - The speed of a circular orbit is $\sqrt{\mu/r}$, with $r$ measured from the center of the Earth.
  - The launcher starts out moving east. Is that a help here?
solution: |
  The orbit needs

  $$v = \sqrt{\frac{\mu}{r}} = \sqrt{\frac{3.986\times10^{14}}{ (6{,}371 + {{z}}) \times 10^3 }} \approx {{vorb}}\,\text{m/s}$$

  toward the west. The launcher stands on ground that's carrying it east, so before it gains any speed in the right direction it has to cancel ${{rot:3}}\,\text{m/s}$ in the wrong one. This time the rotation is a cost:

  $${{vorb}} + {{loss}} + {{rot:3}} \approx {{need}}\,\text{m/s}$$

  With ${{have}}\,\text{m/s}$ on board, that leaves about ${{margin:.0f}}\,\text{m/s}$. Launched to the east, the same rocket would have been better off by twice the ground's speed, nearly $800\,\text{m/s}$.
```

```problem
id: move-the-pad
level: 3
cases:
  - {from: Baikonur in Kazakhstan, la: 45.9, to: Kourou in French Guiana, lb: 5.2}
  - {from: Plesetsk in Russia, la: 62.9, to: Baikonur in Kazakhstan, lb: 45.9}
  - {from: Plesetsk in Russia, la: 62.9, to: Kourou in French Guiana, lb: 5.2}
  - {from: Baikonur in Kazakhstan, la: 45.9, to: Cape Canaveral in Florida, lb: 28.5}
params:
  mp: {range: [20, 60], step: 2}
  ms: {range: [2, 4], step: 0.5}
  rl: {range: [0.12, 0.25], step: 0.01}
  ve: {range: [3300, 3600], step: 50}
derived:
  ml: round(rl * mp, 1)
  va: 465.1 * cosd(la)
  vb: 465.1 * cosd(lb)
  gain: vb - va
  mf: ms + ml
  m0: mp + mf
  R: m0 / mf
  dv: ve * ln(R)
  dvn: dv - gain
  Rn: exp(dvn / ve)
  Rn1: Rn - 1
  mfn: mp / Rn1
  extra: 1000 * (mfn - mf)
prompt: |
  A rocket that has always flown from {{from}} (latitude ${{la}}°$) may move to {{to}} (${{lb}}°$). It launches due east, and the customers only want to be in low orbit and don't mind how the orbit is tilted.

  From the old site it carries ${{ml}}\,\text{t}$. Its upper stage holds ${{mp}}\,\text{t}$ of propellant, weighs ${{ms}}\,\text{t}$ empty and has an exhaust velocity of ${{ve}}\,\text{m/s}$. The stage is filled up on every flight. Assume the lower stage does the same job from either place, and that the ground at the equator moves at $465.1\,\text{m/s}$.

  How many kilograms could it add to its payload by moving?
answer: extra
unit: kg
tolerance: 0.07
hints:
  - What does the move change, in meters per second? Which stage gets the benefit?
  - The upper stage now has to supply a little less than it did. With the same propellant, how heavy may it be at burnout?
  - Keep four figures, because the answer is a small difference.
solution: |
  Moving south gives the rocket more speed before it starts: $465.1\cos{{lb}}° - 465.1\cos{{la}}° \approx {{gain:3}}\,\text{m/s}$. Customers pay for kilograms, so we have to turn meters per second into payload, and the upper stage does that.

  From the old site the stage goes from ${{m0}}\,\text{t}$ to ${{mf}}\,\text{t}$, which is worth

  $$\Delta v = {{ve}} \times \ln\frac{ {{m0}} }{ {{mf}} } \approx {{dv}}\,\text{m/s}$$

  From the new site it only has to give ${{dvn}}\,\text{m/s}$, so its mass ratio can come down to $e^{ {{dvn}}/{{ve}} } \approx {{Rn}}$. The propellant is the same ${{mp}}\,\text{t}$, and since $m_p = m_f\,(m_0/m_f - 1)$, the mass at burnout can be

  $$m_f = \frac{ {{mp}} }{ {{Rn}} - 1 } \approx {{mfn}}\,\text{t}$$

  The empty stage hasn't changed, so all of the difference from ${{mf}}\,\text{t}$ is payload, about ${{extra:3}}\,\text{kg}$. The real gain is a little smaller, because the lower stage has that much more to lift.
```

## The Δv map

Above low orbit the accounting gets much simpler. There's no air, and the burns are short compared with the time it takes to go around an orbit, so the losses nearly vanish and each maneuver has one well-defined cost. Write those costs in a table and you have a [[delta-v-map]]. Each row is one leg of a trip, and the cost of a route is the sum of its legs.

| Leg | Δv (km/s, approximate) |
|---|:--:|
| Earth's surface → low Earth orbit (400 km) | 9.4 |
| LEO → geostationary transfer orbit (GTO) | 2.4 |
| GTO → geostationary orbit (from a 28.5° launch) | 1.8 |
| LEO → trans-lunar injection | 3.1 |
| Lunar arrival → low lunar orbit | 0.8–0.9 |
| Low lunar orbit → lunar surface | 1.8–2.0 |
| LEO → trans-Mars injection | 3.6 |
| Mars arrival → low Mars orbit (by engine) | 2.1 |

::figure[The same costs drawn as a map. The climb to low orbit is shown as its budget, and three lines branch off from LEO. The cost of a trip is the horizontal length of its route.]{src="figures/delta-v-budgets-map.svg" alt="A delta-v map drawn like a transit map, with horizontal length in proportion to delta-v. The climb from the Earth's surface to low Earth orbit costs 9.4 kilometers per second: 7.67 of orbital speed plus 1.6 of gravity loss and 0.4 of drag and steering, less 0.28 from the Earth's rotation. From low orbit, three lines branch off: to geostationary transfer orbit, 2.4, then geostationary orbit, 1.8; to the Moon, 3.1, lunar orbit, about 0.85, and the lunar surface, about 1.9; and to Mars, 3.6, then low Mars orbit by engine, 2.1."}

Look at the lengths in the drawing. The first 9.4 km/s, from the ground to an orbit only 400 km overhead, is longer than any of the routes that go on from there, the one to the surface of the Moon included. I'm quoting the figures for space without deriving them. They come from the orbital mechanics of [impulsive maneuvers](lesson:orbital-maneuvers) and [interplanetary transfers](lesson:interplanetary), and they shift with the exact orbits and the dates.

There are three things to know when you read a map like this. The first is that costs add along the path. From LEO to the lunar surface is $3.1 + 0.85 + 1.9 \approx 5.9\,\text{km/s}$.

The second is that a leg with no air on it costs about the same in either direction. Leaving the Moon's surface for lunar orbit takes about as much as landing did, so a round trip pays for that leg twice.

The third is that an atmosphere breaks that symmetry. Going *up* through air costs extra, as we've seen. Coming *down* through air can cost almost nothing, because drag does the braking. A Mars lander gets rid of almost all of its arrival speed that way, and its heat shield does the job that would otherwise take propellant.

:::intuition[Why GEO costs more than the Moon]
Geostationary orbit is about 36,000 km up, a tenth of the way to the Moon. And yet going from LEO to GEO costs $2.4 + 1.8 = 4.2\,\text{km/s}$, which is more than the $3.1 + 0.85 \approx 4.0$ it takes to go from LEO into orbit around the Moon. The reason is what has to happen at the far end. To stay in GEO a spacecraft has to *stop* there, in a circular orbit, and if it was launched from Florida it also has to turn its orbital plane through 28.5°. On a Δv map, distance tells you very little about cost.
:::

```problem
id: map-to-propellant
level: 2
cases:
  - {route: from LEO to geostationary orbit (via GTO; 2.4 + 1.8 km/s), dv: 4200}
  - {route: from LEO onto a trans-lunar trajectory (3.1 km/s), dv: 3100}
  - {route: from LEO onto a trans-Mars trajectory (3.6 km/s), dv: 3600}
  - {route: from LEO into low lunar orbit (3.1 + 0.85 km/s), dv: 3950}
params:
  isp: {range: [310, 460], step: 5}
derived:
  ve: isp * g0
  ratio: exp(dv / ve)
  frac: 100 * (1 - 1 / ratio)
prompt: |
  A spacecraft goes {{route}}. Its engine has $I_{sp} = {{isp}}\,\text{s}$. What percentage of its starting mass in LEO has to be propellant?
answer: frac
unit: "%"
hints:
  - The total $\Delta v$ is given with the route.
  - The propellant fraction is $1 - m_f/m_0 = 1 - e^{-\Delta v/v_e}$.
solution: |
  The exhaust velocity is $v_e = I_{sp}\,g_0$. The rocket equation, $\Delta v = v_e\ln(m_0/m_f)$, turned around to give the mass ratio, is

  $$\frac{m_0}{m_f} = e^{\Delta v/v_e} = e^{ {{dv}}/({{isp}} \times 9.80665) } = {{ratio}}$$

  The spacecraft ends with $1/{{ratio}}$ of the mass it started with, and everything else was propellant, so the propellant is $1 - 1/{{ratio}} \approx {{frac:3}}\,\%$ of the mass in LEO. That's on top of the 9.4 km/s already spent getting to LEO.
```

```problem
id: heat-shield-worth
level: 2
params:
  C: {range: [5, 10], step: 0.5}
  isp: {range: [310, 450], step: 10}
derived:
  ve: isp * g0
  R: exp(3100 / ve)
  before: C * R
  H: C * (R - 1)
prompt: |
  A crew capsule will go from low Earth orbit into a low orbit around the Moon, stay a while, and come home. It weighs ${{C}}\,\text{t}$ without a heat shield, and one engine with $I_{sp} = {{isp}}\,\text{s}$ makes every burn. Use the costs on the map: 3.1 km/s to set off for the Moon and 0.85 to get into orbit around it. Coming home the engine would have to pay the same two again, 0.85 to leave and 3.1 to stop in low Earth orbit.

  There are two plans for the end of the trip. In one the engine brakes the capsule back into low Earth orbit. In the other the capsule carries a heat shield all the way to the Moon and back, and the atmosphere does the braking.

  A heavy enough shield would make the second plan no better than the first. How heavy is that? (Leave out the mass of the propellant tanks.)
answer: H
unit: t
tolerance: 0.03
hints:
  - Follow the capsule backward from the end. What does each plan have to weigh just after it leaves the Moon for home?
  - From there back to the start, the two plans make the same burns.
solution: |
  Both plans make the same burns until the capsule is on its way home, so they cost the same if they weigh the same at that moment. We only need to compare them there.

  In the first plan the capsule still has the whole braking burn ahead of it, $3{,}100\,\text{m/s}$, so it's carrying the propellant for that. With $v_e = {{isp}} \times 9.80665 \approx {{ve}}\,\text{m/s}$ it weighs

  $$ {{C}} \times e^{3{,}100/{{ve}} } = {{C}} \times {{R}} \approx {{before}}\,\text{t}$$

  In the second it weighs the capsule and the shield. So the shield would have to weigh ${{before}} - {{C}} \approx {{H:3}}\,\text{t}$ before the engine was the better way to stop.

  The other burns never came into it. A real heat shield for a capsule this size weighs something like a ton, so the air wins easily, and that's why every crew that has gone to the Moon came home through the atmosphere without stopping in orbit.
```

:::recap
- Near a planet, $\Delta v = v_e\ln(m_0/m_f) - \int g\sin\gamma\,dt$. Gravity takes its share for every second spent climbing, and for a vertical burn the loss is $g\,t_b$.
- The burn time is $t_b = v_e(1 - m_f/m_0)/(\psi g_0)$, so a higher thrust-to-weight ratio cuts the gravity loss, at a cost in engine mass, drag and loads. At liftoff $\psi \approx 1.2$ to $1.5$.
- A budget to LEO: orbital speed 7.67 + gravity ≈ 1.2–1.6 + drag ≈ 0.1 + steering ≈ 0.05–0.35 − rotation up to 0.46 ≈ **9.4 km/s**.
- Launching east from a low latitude collects up to 465 m/s from the Earth's rotation.
- A Δv map gives the cost of each leg. Costs add along the path, and an atmosphere helps on the way down.
:::
