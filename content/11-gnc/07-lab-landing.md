---
id: lab-landing
title: "Lab: Landing a Booster"
summary: Land a booster by hand, by an ignition rule, by a guidance law, and finally by letting gradient descent through a differentiable simulator find the fuel-optimal divert.
kind: lab
minutes: 145
prereqs:
  - landing-guidance
  - lab-tvc-hopper
  - probability-noise
exercises:
  - powered-descent
  - landing-guidance
  - probability-noise
objectives:
  - Land a simulated booster by hand, then with an ignition rule, and correct the rule for mass depletion
  - Fly polynomial guidance for a divert and find where throttle and tilt limits make it fail
  - Optimize a thrust profile by gradient descent with gradients from automatic differentiation, and explain each term of the loss
  - Explain why the fuel-optimal throttle is bang-bang and why the propellant is saved by shortening the time of flight
  - Quantify landing dispersion with a Monte Carlo batch and compare closed-loop with open-loop guidance
practice:
  - finish-the-correction
  - jammed-throttle
  - farthest-divert
  - tighten-the-scale
  - why-bang-bang
  - fix-one-thing
  - fly-the-optimum
terms:
  - penalty-method
  - dispersion-ellipse
notes: SIM LAB (built by the simulation team). Widgets landing-by-hand, landing-by-rule (Falcon 9 stage, 1-D),
  landing-by-guidance, landing-optimizer (jax-js valueAndGrad + Adam, 50 knots + free t_f), landing-dispersion
  (jax-js jit(vmap(step)), 300 landings) on the test rocket in 2-D/3-D. Physics in src/widgets/labs/_landing-*.ts,
  tested in tests/landing-lab.test.ts.
---

The first time anyone tried to land a Falcon 9 first stage on an uncrewed ship at sea, in January 2015, the stage hit the deck too hard. The second try, in April, got it onto the deck, and then it toppled over. The first landing that worked was on land, in December 2015, and the first one at sea came in April 2016. The people doing this were very good engineers with years of test flights behind them, and it still took them several attempts, because landing a rocket on its tail is hard.

We're going to find out why by doing it ourselves, four times over. First you'll land a falling booster by hand. Then we'll hand the job to a rule, then to the guidance law from [landing guidance](lesson:landing-guidance), and last we'll write down what a good landing is and let an optimizer search for one, with gradients taken straight through the simulation. Each of the first three runs into trouble somewhere, and the trouble is what the next one is built to fix.

:::note[The vehicles]
Stages 1 and 2 use a **Falcon 9 first stage** on its landing burn. It weighs 30 t when the engine lights, 25.6 t of dry stage and 4.4 t of propellant, and it has one Merlin 1D giving $845\,\text{kN}$, which can throttle down to 40%. Even at 40% its thrust-to-weight ratio is about 1.15, so it can't hover. It has to reach zero speed exactly at the ground, which is the kind of landing informally called a [[hoverslam]].

Stages 3 to 5 use the course's **test rocket**, the small single-engine vehicle of the control lessons, which takes off and lands vertically. At the start of the divert it weighs 1,900 kg. Its engine gives $30\,\text{kN}$ and throttles anywhere from 40 to 100%, with $I_{sp} = 250\,\text{s}$, and here the thrust may point at most $30°$ from vertical. (In the [control lab](lesson:lab-tvc-hopper) the position loop never asked for a lean of more than $15°$, but the pad there was 20 m away, and here it's 200 m.) Its minimum thrust, 12 kN, is less than its weight, 18.6 kN, so it can slow down and stretch out its flight. A booster that can't hover has a much narrower range of flight times that work from a given start, which would leave a guidance law or an optimizer little to choose.

I've kept the physics plain. There's no air (except for the wind in stage 5), the ground is flat, gravity is a uniform $g = 9.81\,\text{m/s}^2$, and the vehicle is a point whose thrust points wherever the attitude loop puts it.
:::

## By hand and by rule

The booster is 2,500 m up and falling at 200 m/s with its engine off. Before you touch anything, think about what that engine can do. At full thrust it pushes with 845 kN on 30 t, which is $28\,\text{m/s}^2$, and gravity takes $9.81$ of that back, so it slows the booster by about $18\,\text{m/s}^2$. Even at its lowest setting it pushes harder than the booster weighs. So once it's lit, the booster is slowing down, and the only questions are when to light it and how hard to burn.

::::step[Land it by hand]{auto="landed-by-hand"}
Press **Drop**, then hold **Fire** (or the space bar) to light the engine, and use the ↑ and ↓ keys to change the throttle in flight. You're aiming to touch down at under 4 m/s. Here's how I'd go about it: brake at full throttle, and when the booster has nearly stopped, drop to about 60% and feather the last few meters with short bursts. Half speed is allowed, and so are as many relights as you like (a real Merlin gets only a few). After each crash the figure tells you what went wrong.

:::sim[Stage 1]
::widget{name="landing-by-hand"}
:::

First attempts usually end in one of three ways. You light the engine late, and the booster hits hard. Or you light it early, and the booster stops in midair, climbs, runs dry and falls. Or you chase the speed with bursts until the tanks are empty.
::::

A flight computer doesn't feel its way down like that. It works out in advance where to light the engine. We found that point for the simplest case in [powered descent](lesson:powered-descent). If the thrust is constant and the mass doesn't change, the net deceleration $F/m - g$ is constant too, and a booster falling at speed $v$ needs a distance

$$h_{\text{ign}} = \frac{v^2}{2\,(F/m - g)}$$

to stop. That's the [[ignition-altitude]]: light the engine that high and the speed reaches zero just as the height does.

There's a wrinkle, though. The formula wants the speed at the moment of ignition, and our booster will keep speeding up until the engine lights.

:::think
The booster starts at $z_0 = 2{,}500\,\text{m}$, falling at $v_0 = 200\,\text{m/s}$, and coasts until it lights. At what altitude should it light, at full throttle? You could work out the coast first and then use the formula, but there's a shorter way: think about energy instead of kinematics.

---

Follow the energy over the whole fall, from $z_0$ to the ground. The booster starts with kinetic energy $\tfrac12 m v_0^2$, and on the way down gravity does work $m g z_0$ on it. At touchdown it has to have no kinetic energy left, so the engine has to take all of that away. The engine pushes only over the last $h_{\text{ign}}$ meters, and at constant thrust the work it does there is $F h_{\text{ign}}$. Set the two equal and divide by $m$:

$$F h_{\text{ign}} = \tfrac12 m v_0^2 + m g z_0 \quad\Rightarrow\quad h_{\text{ign}} = \frac{v_0^2 + 2 g z_0}{2F/m}.$$

Now the numbers. Kilonewtons over metric tons come out in meters per second squared, so $F/m = 845/30 = 28.17\,\text{m/s}^2$, and $h_{\text{ign}} = (40{,}000 + 49{,}050)/56.33 = 1{,}581\,\text{m}$.

Check it the long way. Coasting down to 1,581 m, the booster falls 919 m, so it's moving at $\sqrt{v_0^2 + 2g(z_0 - h_{\text{ign}})} = 241\,\text{m/s}$. The net deceleration is $28.17 - 9.81 = 18.36\,\text{m/s}^2$, and the first formula gives $241^2/(2 \times 18.36) = 1{,}582\,\text{m}$, the same height but for the rounding.
:::

Look at what happened to gravity in that answer. In the first formula it's subtracted from the engine's deceleration, $F/m - g$, and in the energy form the bottom of the fraction has only $F/m$. It hasn't gone anywhere: its work over the whole fall, burn included, is in the $2gz_0$ on top. That's what makes the energy route handy. We never had to work out the coast, and from any starting height and speed the ignition altitude is

$$h_{\text{ign}} = \frac{v_0^2 + 2gz_0}{2F/m}.$$

And the two formulas are really one. Start the booster at the ignition point itself, so that $z_0 = h_{\text{ign}}$ and $v_0$ is the speed $v$ it has there. Take the $mgh_{\text{ign}}$ over to the left, divide by $m$ and then by $F/m - g$, and out comes the first formula:

$$F h_{\text{ign}} = \tfrac12 m v^2 + m g h_{\text{ign}} \quad\Rightarrow\quad h_{\text{ign}}\left(\frac{F}{m} - g\right) = \tfrac12 v^2 \quad\Rightarrow\quad h_{\text{ign}} = \frac{v^2}{2\,(F/m - g)}$$

::::step[Check the formula]
Now let the computer do it. In the stage 2 simulator, leave **Mass depletion** off and press **Use formula**, which lights the engine at the height we just worked out, $(v_0^2 + 2gz_0)/(2F/m)$. The burn should follow the dashed constant-deceleration parabola in the phase plot exactly into the origin and touch down at 0 m/s.

Then change the throttle to 70% and press **Use formula** again. The booster lights higher, burns longer, and runs out of propellant before it stops. At a low throttle the net deceleration is small, so the burn drags on, and more of it is spent simply holding the booster up against gravity.

:::sim[Stage 2]
::widget{name="landing-by-rule"}
:::
::::

```problem
id: ignition-altitude
level: 1
quick: true
params:
  v: {range: [150, 300], step: 10}
  thr: {range: [60, 100], step: 5}
  m: {range: [26, 32], step: 0.5}
derived:
  F: 845 * thr / 100
  fm: F / m
  a: fm - 9.81
  h: v^2 / (2 * a)
prompts:
  - |
    A ${{m}}\,\text{t}$ Falcon 9 stage is falling straight down at ${{v}}\,\text{m/s}$. Its single Merlin will burn at ${{thr}}\%$ of $845\,\text{kN}$. Treating the mass as constant and ignoring drag, at what altitude must it light the engine to stop exactly at the ground? Use $g = 9.81\,\text{m/s}^2$.
  - |
    A ${{m}}\,\text{t}$ booster is falling at ${{v}}\,\text{m/s}$, and its engine gives ${{F}}\,\text{kN}$. At what altitude should it light the engine to reach zero speed at touchdown? Assume constant mass, no drag and $g = 9.81\,\text{m/s}^2$.
answer: h
unit: m
hints:
  - Kilonewtons divided by metric tons come out in meters per second squared, so $F/m$ needs no conversion.
solution: |
  First the deceleration. The engine gives ${{F}}\,\text{kN}$, which is ${{thr}}\%$ of a Merlin's $845\,\text{kN}$. On ${{m}}\,\text{t}$ that's $F/m = {{thr}}\% \times 845/{{m}} = {{fm:.3f}}\,\text{m/s}^2$, and gravity takes $9.81$ of it back, so the net deceleration is $F/m - g = {{a:.3f}}\,\text{m/s}^2$. The ignition altitude is the distance it takes to stop at that rate:

  $$h_{\text{ign}} = \frac{v^2}{2(F/m - g)} = \frac{ {{v}}^2 }{2 \times {{a:.3f}} } \approx {{h}}\,\text{m}$$
```

```problem
id: ignition-from-start
type: expression
level: 2
vars: {v0: [50, 250], z0: [1000, 4000], F: [400000, 900000], m: [20000, 32000], g: [9, 10]}
prompt: |
  A booster of constant mass $m$ is at altitude $z_0$, falling at speed $v_0$. It coasts, then lights an engine of thrust $F$ and burns at that constant thrust until it comes to rest on the ground. Ignoring drag, write the ignition altitude.
answer: (v0^2 + 2 * g * z0) / (2 * F / m)
answerTex: \frac{v_0^2 + 2 g z_0}{2F/m}
lhs: h_{\text{ign}}
symbols: {v0: v_0, z0: z_0}
catch:
  - {answer: (v0^2 + 2 * g * z0) / (2 * (F / m - g)), say: "Gravity has been counted twice. Its work over the whole fall is on top already."}
  - {answer: v0^2 / (2 * (F / m - g)), say: "That's for an engine that lights now. The booster speeds up while it coasts."}
hints:
  - The engine has to take away all the kinetic energy the booster starts with, plus all the energy gravity gives it on the way down.
solution: |
  Use energy over the whole fall. The engine pushes only over the last $h_{\text{ign}}$ meters, so it does work $F h_{\text{ign}}$, and that has to cancel both the kinetic energy the booster starts with and the work gravity does on it all the way down from $z_0$:

  $$F h_{\text{ign}} = \tfrac12 m v_0^2 + m g z_0 \quad\Rightarrow\quad h_{\text{ign}} = \frac{v_0^2 + 2 g z_0}{2F/m}.$$

  You can get the same thing the long way. The free-fall speed at the height $h_{\text{ign}}$ is given by $v^2 = v_0^2 + 2g(z_0 - h_{\text{ign}})$. Put that into $h_{\text{ign}} = v^2/\big(2(F/m - g)\big)$ and multiply out:

  $$2h_{\text{ign}}\,(F/m - g) = v_0^2 + 2g z_0 - 2g h_{\text{ign}}$$

  The $-2gh_{\text{ign}}$ appears on both sides and cancels, leaving $2h_{\text{ign}}\,F/m = v_0^2 + 2gz_0$, which is the same result.
```

```problem
id: burn-time-propellant
level: 2
params:
  v: {range: [180, 280], step: 10}
  thr: {range: [70, 100], step: 5}
  m: {range: [27, 32], step: 0.5}
derived:
  F: 845 * thr / 100
  a: F / m - 9.81
  tb: v / a
  mdot: F * 1000 / (282 * g0)
  mp: mdot * tb
  gl: 9.81 * tb
  Fn: 8450 * thr
prompt: |
  A ${{m}}\,\text{t}$ booster lights its Merlin at ${{thr}}\%$ of $845\,\text{kN}$ ($I_{sp} = 282\,\text{s}$) while falling at ${{v}}\,\text{m/s}$, at exactly the right altitude to stop at the ground. Treating the mass as constant during the burn, how much propellant does the landing burn use?
answer: mp
unit: kg
hints:
  - The burn lasts as long as the net deceleration $F/m - g$ takes to remove the speed, so divide one by the other.
  - The mass flow is $\dot m = F / (I_{sp} g_0)$.
solution: |
  We need two things, how long the burn lasts and how fast it eats propellant. The thrust is ${{thr}}\%$ of $845\,\text{kN}$, so the net deceleration is $F/m - g = {{thr}}\% \times 845/{{m}} - 9.81 = {{a:.3f}}\,\text{m/s}^2$. It has to remove ${{v}}\,\text{m/s}$, so the burn lasts $t_b = {{v}}/{{a:.3f}} \approx {{tb:4}}\,\text{s}$.

  The engine burns $\dot m = F/(I_{sp}\,g_0)$ every second, with the thrust in newtons: $\dot m = \dfrac{ {{Fn}} }{282 \times 9.8067} = {{mdot:4}}\,\text{kg/s}$. So

  $$m_p = \dot m\,t_b = {{mdot:4}} \times {{tb:4}} \approx {{mp:3}}\,\text{kg}.$$

  Look at where the engine's $\Delta v$ went. ${{v}}\,\text{m/s}$ of it stopped the booster, and the other $g\,t_b = {{gl:3}}\,\text{m/s}$ went into holding it up while it did, which is [[gravity-loss]]. Turn the throttle down and the burn gets longer, so that second piece grows.
```

```problem
id: jammed-throttle
level: 3
params:
  m: {range: [28, 32], step: 0.5}
  v0: {range: [180, 220], step: 10}
  z0: {range: [2000, 3000], step: 100}
  mp0: {range: [3.9, 5.2], step: 0.1}
  p: {range: [65, 90], step: 1}
derived:
  F: round(845 * p / 100, 0)
  S: v0^2 + 2 * 9.81 * z0
  x: 1 - m * 9.81 / F
  v: sqrt(S * x)
  h: S * m / (2 * F)
  a: F / m - 9.81
  tb: v / a
  mdot: F / 2765
  mp: mdot * tb
  left: mp0 - mp
  far: abs(left)
  y: S * (m / (2765 * mp0))^2
  Fmin: m * 9.81 / (1 - y)
  pmin: 100 * Fmin / 845
  hmin: S * m / (2 * Fmin)
require: [h < 0.95 * z0, far > 0.15, pmin > 55, pmin < 96, hmin < 0.96 * z0]
prompt: |
  A booster is coming down with its engine off, and a fault message says that the throttle has jammed. The engine will light once and it will run, but only at the setting it's stuck at. Somebody has to say whether there's enough propellant left to land.

  Hold the mass constant, as the simple ignition rule does, and leave out the air. Take $g = 9.81\,\text{m/s}^2$.
steps:
  - ask: |
      The booster has mass $m$ and is at altitude $z_0$, falling at $v_0$. It coasts, lights an engine of thrust $F$ at just the right altitude, and comes to rest at the ground. How fast is it falling when the engine lights?
    lhs: v
    answer: sqrt((v0^2 + 2 * g * z0) * (1 - m * g / F))
    vars: {v0: [150, 250], z0: [2000, 4000], m: [25000, 32000], F: [500000, 900000], g: [9.7, 9.9]}
    symbols: {v0: v_0, z0: z_0}
    catch:
      - {answer: sqrt(v0^2 + 2 * g * z0), say: "That's how fast it would hit the ground if the engine never lit. It lights some way up."}
    hints:
      - Find the ignition altitude first, from the energy the engine has to take away.
      - Between $z_0$ and the ignition altitude it's in free fall.
    solution: |
      The engine has to take away the kinetic energy the booster has now and everything gravity adds on the way down, and that fixes the ignition altitude, $h_{\text{ign}} = (v_0^2 + 2gz_0)/(2F/m)$. Down to there it's in free fall:

      $$v^2 = v_0^2 + 2g(z_0 - h_{\text{ign}}) = (v_0^2 + 2gz_0) - \frac{mg}{F}\,(v_0^2 + 2gz_0)$$

      The same bracket comes out of both terms, so

      $$v = \sqrt{(v_0^2 + 2gz_0)\left(1 - \frac{mg}{F}\right)}$$

      A weaker engine has to light sooner, so it meets the booster at a lower speed.
  - ask: |
      The booster is ${{m}}\,\text{t}$, at ${{z0}}\,\text{m}$, falling at ${{v0}}\,\text{m/s}$, with ${{mp0}}\,\text{t}$ of propellant aboard. The throttle is stuck where the engine gives ${{F}}\,\text{kN}$, and the exhaust velocity is $2{,}765\,\text{m/s}$. How much propellant is left when it stops at the ground? If it runs out before then, answer with the amount it's short, as a negative number.
    answer: left
    unit: t
    abs: 0.08
    hints:
      - How long does the burn last, and how fast does it use propellant?
    solution: |
      At ignition the booster is falling at

      $$v = \sqrt{({{v0}}^2 + 2 \times 9.81 \times {{z0}})\left(1 - \frac{ {{m}} \times 9.81}{ {{F}} }\right)} \approx {{v:4}}\,\text{m/s}$$

      The net deceleration is ${{F}}/{{m}} - 9.81 \approx {{a:4}}\,\text{m/s}^2$, so the burn lasts ${{tb:4}}\,\text{s}$. The engine uses ${{F}}/2{,}765 \approx {{mdot:4}}$ metric tons a second, which comes to ${{mp:3}}\,\text{t}$ in all, and

      $$ {{mp0}} - {{mp:3}} \approx {{left:.2f}}\,\text{t}$$

      Holding the mass constant makes this a little pessimistic. A booster that gets lighter stops sooner and uses several percent less, which is worth knowing if the answer is just below zero.
  - ask: |
      What's the lowest setting, as a percentage of the full $845\,\text{kN}$, at which the throttle could have jammed and still left enough propellant for this landing?
    answer: pmin
    unit: "%"
    abs: 1
    hints:
      - Write the propellant used as one formula in $F$. The burn time is $v/(F/m - g)$ and the flow is $F/v_e$.
      - Most of it cancels, and $F$ is left in one place only.
    solution: |
      Put the burn time and the flow together. The burn time is $v/(F/m - g) = \dfrac{mv}{F(1 - mg/F)}$, and when it's multiplied by $F/v_e$ the $F$ in front cancels:

      $$m_p = \frac{m}{v_e}\,\frac{v}{1 - mg/F} = \frac{m}{v_e}\sqrt{\frac{v_0^2 + 2gz_0}{1 - mg/F}}$$

      So the bill depends on the thrust only through $1 - mg/F$, the share of the thrust that isn't busy holding the booster up. Set $m_p$ equal to the ${{mp0}}\,\text{t}$ aboard and solve for that share:

      $$1 - \frac{mg}{F} = (v_0^2 + 2gz_0)\left(\frac{m}{v_e\,m_p}\right)^2 \approx {{y:4}}$$

      which gives $F = {{m}} \times 9.81/(1 - {{y:4}}) \approx {{Fmin:4}}\,\text{kN}$, or ${{pmin:3}}\,\%$ of full thrust. Below that the engine spends too much of its thrust on standing still.

      One more thing has to be checked. A weak engine lights early, and it can't light above where the booster is now. At this setting the ignition altitude is $(v_0^2 + 2gz_0)/(2F/m) \approx {{hmin:4}}\,\text{m}$, and the booster is at ${{z0}}\,\text{m}$, so there's still time.
```

## A booster that gets lighter

The ignition altitude $h_{\text{ign}} = (v_0^2 + 2gz_0)/(2F/m)$ quietly assumes that the booster weighs the same at the end of the burn as at the start. It doesn't. The Merlin burns about 300 kg of propellant a second, and over a burn of a dozen seconds or so that adds up to several metric tons out of thirty.

:::think
Say we go back to 100% throttle in the stage 2 simulator, press **Use formula**, and then switch **Mass depletion** on. Will the booster stop above the ground or hit it, and roughly how high or how hard?

---

It stops high. As the engine burns, $m$ falls from 30 t toward 26 t. The thrust doesn't change, so $F/m$ goes up, and by the end of the burn the deceleration is about 20% bigger than the formula assumed. The booster sheds its speed in less distance than planned and gets to zero velocity about 100 m up. Then the engine cuts, and the booster falls the rest of the way and hits at $\sqrt{2 \times 9.81 \times 100} \approx 44\,\text{m/s}$. Notice which way the error goes: the formula lights the engine too early. At a fixed throttle that's no safer than lighting it too late, because for a vehicle that can't hover the only way down from a stop in midair is to fall.
:::

::::step[Correct the rule]{auto="landed-by-rule"}
Put the throttle back at 100% and switch mass depletion on. Then find the ignition altitude that lands the booster at under 4 m/s. Get close with the slider, then use the ±1 m buttons. You should end up about 67 m below the formula's answer, near 1,514 m. Then compare the propellant with the constant-mass burn's: about 3.7 t instead of 4.0 t, because the lighter booster finishes the job sooner.

Real vehicles don't try to hit the altitude to the meter. They light with some throttle in reserve and trim on the way down, closing the loop on the state they measure.
::::

You found that altitude by hunting for it. Can we work it out? What we'd like is one mass that stands for the whole burn, so that the old rule can be used again. The mass at ignition is too heavy and the mass at touchdown is too light, so it's somewhere in between, and the question is where.

Look at the net deceleration, $F/m - g$. It starts at some value $a_0$ and climbs as the booster gets lighter, and over a burn this short it climbs in very nearly a straight line, $a_0 + jt$, from ignition at $t = 0$ to touchdown at $t = T$, when the booster is at rest.

:::think
How far does the booster travel during that burn? You aren't given its speed at ignition, but you know how it ends.

```formula
lhs: h
answer: a0 * T^2 / 2 + j * T^3 / 3
vars: [a0, j, T]
symbols: {a0: a_0}
catch:
  - answer: a0 * T^2 / 2 + j * T^3 / 6
    say: That's how far something would go if it started from rest with this acceleration. The booster ends at rest. How fast was it going when the engine lit?
  - answer: a0 * T^2 / 2
    say: That's with the deceleration stuck at its first value. The rest of it does something too.
  - answer: a0 * T + j * T^2 / 2
    say: That's the speed the burn takes away. It's worth having, and you need one more integration to get the distance.
```

---

First the speed at ignition. The burn has to take all of it away, so it's the integral of the deceleration, $v = a_0T + \tfrac12 jT^2$. On the way down the booster covers what it would have covered at that speed, less what the braking saves:

$$h = vT - \tfrac12 a_0T^2 - \tfrac16 jT^3 = \left(a_0T^2 + \tfrac12 jT^3\right) - \tfrac12 a_0T^2 - \tfrac16 jT^3 = \tfrac12 a_0T^2 + \tfrac13 jT^3$$
:::

Our rule says that a steady deceleration $a$ stops the booster in $h = v^2/(2a)$, so the steady value that would do the same job as the real burn is $v^2/(2h)$. Put in the two results, and treat $jT$, the amount by which the deceleration grows, as small next to $a_0$:

$$\frac{v^2}{2h} = \frac{a_0^2T^2\left(1 + \dfrac{jT}{2a_0}\right)^2}{a_0T^2\left(1 + \dfrac{2jT}{3a_0}\right)} \approx a_0\left(1 + \frac{jT}{a_0} - \frac{2jT}{3a_0}\right) = a_0 + \tfrac13 jT$$

That's the deceleration a third of the way through the burn. So the mass to put in the rule is the one the booster has when a third of its landing propellant is gone. (It's nearer the start than the end because the booster is moving fastest then, and covers most of the distance.)

Try it on the burn you just flew. The constant-mass burn uses 4.0 t, a third of that is 1.34 t, and with $30 - 1.34 = 28.66\,\text{t}$ in the rule, $F/m = 845/28.66 = 29.48\,\text{m/s}^2$ and $h_{\text{ign}} = 89{,}050/(2 \times 29.48) \approx 1{,}510\,\text{m}$. Hunting for it gave about 1,514.

```problem
id: finish-the-correction
level: 2
params:
  m0: {range: [28, 34], step: 0.5}
  thr: {range: [85, 100], step: 5}
  z0: {range: [2000, 3500], step: 100}
  v0: {range: [180, 240], step: 10}
derived:
  F: 845 * thr / 100
  fm: F / m0
  E: v0^2 + 2 * 9.81 * z0
  h1: E / (2 * fm)
  v: sqrt(v0^2 + 2 * 9.81 * (z0 - h1))
  tb: v / (fm - 9.81)
  mdot: F / 2765
  mp: mdot * tb
  third: mp / 3
  me: m0 - third
  fe: F / me
  h: E / (2 * fe)
  low: h1 - h
require: h1 < 0.85 * z0
prompt: |
  This one is half done, and you finish it.

  A booster of ${{m0}}\,\text{t}$ is ${{z0}}\,\text{m}$ up and falling at ${{v0}}\,\text{m/s}$ with its engine off. The engine gives a steady ${{F}}\,\text{kN}$, with an exhaust velocity of $2{,}765\,\text{m/s}$. There's no air. At what altitude should it light, if we allow for the propellant it burns on the way down?

  **First,** the constant-mass rule. With $F/m = {{F}}/{{m0}} \approx {{fm:4}}\,\text{m/s}^2$ it says

  $$h_{\text{ign}} = \frac{v_0^2 + 2gz_0}{2F/m} = {{h1:4}}\,\text{m}$$

  **Second,** the burn it plans. The booster would be falling at ${{v:4}}\,\text{m/s}$ by then, and the burn would last ${{tb:4}}\,\text{s}$ and use ${{mdot:4}} \times {{tb:4}} \approx {{mp:3}}\,\text{t}$ of propellant.

  **Third,** that propellant leaves during the burn. Correct the altitude for it.
answer: h
unit: m
tolerance: 0.01
hints:
  - One mass can stand for the whole burn. How far into the burn does the booster have it?
  - Take a third of the propellant off the starting mass, and use the rule again.
solution: |
  The rule still works if we give it the right mass, the one the booster has a third of the way through the burn. A third of ${{mp:3}}\,\text{t}$ is ${{third:3}}\,\text{t}$, so

  $$m = {{m0}} - {{third:3}} = {{me:4}}\,\text{t}, \qquad \frac{F}{m} = \frac{ {{F}} }{ {{me:4}} } \approx {{fe:4}}\,\text{m/s}^2$$

  $$h_{\text{ign}} \approx \frac{ {{v0}}^2 + 2 \times 9.81 \times {{z0}} }{2 \times {{fe:4}} } \approx {{h:4}}\,\text{m}$$

  That's about ${{low:2}}\,\text{m}$ lower than the first answer. A simulation that follows the mass all the way down agrees with this to within several meters, which a real booster would take out with its throttle.
```

```problem
id: depletion-propellant
level: 3
params:
  v: {range: [180, 280], step: 10}
  F: {range: [700, 845], step: 5}
  m0: {range: [28, 32], step: 0.5}
derived:
  ve: 282 * g0
  mdot: F * 1000 / ve
  M: m0 * 1000
  t0: v / (F / m0 - 9.81)
  t1: (M / mdot) * (1 - exp(-(v + 9.81 * t0) / ve))
  t2: (M / mdot) * (1 - exp(-(v + 9.81 * t1) / ve))
  t3: (M / mdot) * (1 - exp(-(v + 9.81 * t2) / ve))
  t4: (M / mdot) * (1 - exp(-(v + 9.81 * t3) / ve))
  t5: (M / mdot) * (1 - exp(-(v + 9.81 * t4) / ve))
  mp: mdot * t5
  mp0: mdot * t0
  saved: mp0 - mp
prompt: |
  A booster of ${{m0}}\,\text{t}$ falling at ${{v}}\,\text{m/s}$ burns at a constant ${{F}}\,\text{kN}$ ($I_{sp} = 282\,\text{s}$) until it stops, getting lighter as it burns. How much propellant does the burn use? (The ignition altitude has been chosen so that it stops at the ground.)
answer: mp
unit: kg
hints:
  - With a gravity loss, the rocket equation says the burn must satisfy $v_e \ln\dfrac{m_0}{m_0 - \dot m t_b} = v + g\,t_b$.
  - There's no neat way to solve that for $t_b$, but you can iterate it, $t_b \leftarrow \dfrac{m_0}{\dot m}\left(1 - e^{-(v + g t_b)/v_e}\right)$, starting from the constant-mass burn time. Four or five rounds are enough.
solution: |
  First the engine's numbers: $v_e = 282 \times 9.8067 = {{ve:5}}\,\text{m/s}$ and $\dot m = {{F}} \times 10^3 / {{ve:5}} = {{mdot:4}}\,\text{kg/s}$.

  Now the condition the burn has to meet. The [[rocket-equation|rocket equation]] gives the engine's $\Delta v$ as $v_e\ln(m_0/m)$, and that has to cover the ${{v}}\,\text{m/s}$ of falling speed plus the gravity loss $g\,t_b$. After a burn of $t_b$ seconds the mass is $m_0 - \dot m t_b$, so

  $$v_e \ln\frac{m_0}{m_0 - \dot m t_b} = v + g\,t_b$$

  To get $t_b$ out, divide by $v_e$, take the exponential of both sides and turn both fractions upside down, which gives $1 - \dot m t_b/m_0 = e^{-(v + g t_b)/v_e}$. Then solve for the $t_b$ on the left:

  $$t_b = \frac{m_0}{\dot m}\left(1 - e^{-(v+gt_b)/v_e}\right)$$

  There's still a $t_b$ on the right, which is awkward, but it suggests its own way out: guess $t_b$, put the guess into the right-hand side, and get a better one. We start from the constant-mass burn time, $t_b = v/(F/m_0 - g) = {{t0:4}}\,\text{s}$, and repeat:

  $${{t0:4}} \to {{t1:4}} \to {{t2:4}} \to {{t3:4}} \to {{t4:4}} \to {{t5:4}}\,\text{s}.$$

  It settles quickly. So $m_p = \dot m\,t_b = {{mdot:4}} \times {{t5:4}} \approx {{mp:3}}\,\text{kg}$, about ${{saved:2}}\,\text{kg}$ less than the constant-mass estimate. The shorter burn is also why the formula's altitude stops the booster high: the booster gets lighter as it goes, sheds its speed sooner, and finishes before it reaches the ground.
```

## By guidance

The trouble with a rule is that it acts once. It picks the moment to light the engine, and after that it has no way to notice that the booster is lighter than it assumed, or off to one side, or falling faster than planned. What we'd like is something that keeps looking. That's what the [[polynomial-guidance]] law from [landing guidance](lesson:landing-guidance) does. At every step it takes where the vehicle is now and how fast it's moving, and works out the acceleration that would bring it to the target position and velocity in the remaining [[time-to-go]]:

$$\mathbf a_{\text{cmd}} = \frac{6(\mathbf r_t - \mathbf r)}{t_{go}^2} - \frac{4\mathbf v + 2\mathbf v_t}{t_{go}} - \mathbf g.$$

A moment later it does the same again, from wherever the vehicle has gotten to.

Here the target is the pad, at rest, so $\mathbf r_t = 0$ and $\mathbf v_t = 0$, and the law comes down to $\mathbf a_{\text{cmd}} = -6\mathbf r/t_{go}^2 - 4\mathbf v/t_{go} - \mathbf g$. Gravity $\mathbf g$ points down, so $-\mathbf g$ is an upward $9.81\,\text{m/s}^2$: before the engine does anything else, it has to hold the vehicle up.

The law knows nothing about the engine. It asks for an acceleration and leaves the engine to deliver it, and the test rocket, which we'll fly from here on, can give only 40 to 100% of $30\,\text{kN}$, within $30°$ of vertical. Anything outside those limits is clipped, and the next step's command starts from whatever actually happened. One more detail shows up in the plots. The gains $6/t_{go}^2$ and $4/t_{go}$ grow without limit as $t_{go}$ runs out, so in the final 0.3 s they stop growing, and at $t_{go} = 0$ the engine shuts down wherever the vehicle happens to be.

::::step[Find the $t_{go}$ window]{auto="landed-by-guidance"}
The test rocket starts 200 m short of the pad and 400 m up, drifting away from it at 15 m/s and descending at 25 m/s. Start with $t_{go} = 15\,\text{s}$, which is too short. The law asks for more than full thrust and more than $30°$ of tilt (dashed in the plots), the red segments show where the engine is clipped, and the vehicle hits hard. Lengthen $t_{go}$ until it lands within 3 m at under 2 m/s.

:::sim[Stage 3]
::widget{name="landing-by-guidance"}
:::

Note the propellant used at the shortest $t_{go}$ that lands, about 17 s and roughly 152 kg, and again at 30 s. Then try **Late divert**. There a long $t_{go}$ fails too, for a different reason: the polynomial path sags down to ground level well short of the pad, and the vehicle touches down there. Watch the throttle plot as you go. The law always asks for a smooth profile, and when the engine can't follow it, you pay for it either with a miss or with a longer, more expensive flight.
::::

```problem
id: guidance-command
level: 2
quick: true
params:
  x: {range: [-300, -100], step: 10}
  z: {range: [200, 450], step: 10}
  vx: {range: [-20, 0], step: 1}
  vz: {range: [-30, -15], step: 1}
  tgo: {range: [14, 24], step: 1}
derived:
  dx: -x
  ax: -6 * x / tgo^2 - 4 * vx / tgo
  az: -6 * z / tgo^2 - 4 * vz / tgo + 9.81
  a: hypot(ax, az)
  thr: 100 * a * 1900 / 30000
  tilt: atand(ax / az)
require: az > 3
prompt: |
  A 1,900 kg test rocket is at $x = {{x}}\,\text{m}$ (the pad is at $x = 0$) and $z = {{z}}\,\text{m}$, moving with $v_x = {{vx}}\,\text{m/s}$ and $v_z = {{vz}}\,\text{m/s}$. Polynomial guidance with $t_{go} = {{tgo}}\,\text{s}$ is steering it to the pad, to arrive at rest. What magnitude of thrust acceleration does it command? Use $g = 9.81\,\text{m/s}^2$.
answer: a
unit: m/s²
hints:
  - Take one axis at a time. Horizontally, $a_x = 6(0 - x)/t_{go}^2 - 4v_x/t_{go}$.
  - Vertically it's the same, plus $9.81$ to hold the rocket up against gravity. Then combine the two components by Pythagoras.
solution: |
  With the pad at the origin and the target velocity zero, the law on each axis is $-6r/t_{go}^2 - 4v/t_{go}$, and the vertical one also gets $+9.81$ because the engine has to hold the rocket up. Horizontally,

  $$a_x = \frac{6 \times {{dx}} }{ {{tgo}}^2 } - \frac{4 \times ({{vx}})}{ {{tgo}} } = {{ax:3}}\,\text{m/s}^2$$

  and vertically,

  $$a_z = \frac{-6 \times {{z}} }{ {{tgo}}^2 } - \frac{4 \times ({{vz}})}{ {{tgo}} } + 9.81 = {{az:3}}\,\text{m/s}^2.$$

  The two are at right angles, so the magnitude is $a = \sqrt{a_x^2 + a_z^2} = {{a:3}}\,\text{m/s}^2$.

  Can the engine actually do that? On 1,900 kg it's ${{thr:3}}\%$ of the test rocket's $30\,\text{kN}$, tilted $\arctan(a_x/a_z) = {{tilt:3}}°$ from vertical, and the engine can deliver it only if the throttle is between 40% and 100% and the tilt is under $30°$.
```

```problem
id: farthest-divert
level: 3
params:
  z: {range: [250, 500], step: 10}
  vd: {range: [35, 65], step: 1}
  vx: {range: [2, 10], step: 1}
  T: {range: [12, 20], step: 1}
derived:
  az: -6 * z / T^2 + 4 * vd / T + 9.81
  amax: 30000 / 1900
  tiltside: az * tand(30)
  engside: sqrt(max(amax^2 - az^2, 0.01))
  side: min(tiltside, engside)
  d: (side - 4 * vx / T) * T^2 / 6
  dt: (tiltside - 4 * vx / T) * T^2 / 6
  de: (engside - 4 * vx / T) * T^2 / 6
  gap: abs(dt - de) / d
  aend: 6 * z / T^2 - 2 * vd / T + 9.81
  a: hypot(side, az)
  thr: 100 * a / amax
require: [az > 12.5, az < 15.2, d > 40, gap > 0.12, aend < 16, T * vd < 3 * z]
prompt: |
  The test rocket weighs $1{,}900\,\text{kg}$. Its engine gives between 12 and $30\,\text{kN}$, and the thrust mustn't lean more than $30°$ from vertical. It's flown by the polynomial law of this lesson, aimed at the pad and at rest there.

  You're choosing where the flight may hand over to that law. At the handover the rocket will be ${{z}}\,\text{m}$ up, descending at ${{vd}}\,\text{m/s}$ and drifting away from the pad at ${{vx}}\,\text{m/s}$, and $t_{go}$ will be set to ${{T}}\,\text{s}$. How far from the pad, measured along the ground, may the handover happen if the very first command is to be one the engine can carry out? Use $g = 9.81\,\text{m/s}^2$.
answer: d
unit: m
tolerance: 0.03
hints:
  - The vertical part of the command doesn't depend on the distance. Work it out first.
  - Two things limit the sideways part that can go with it. Find what each allows.
solution: |
  The distance to the pad only affects the sideways part of the command, so settle the vertical part first:

  $$a_z = -\frac{6 \times {{z}} }{ {{T}}^2 } + \frac{4 \times {{vd}} }{ {{T}} } + 9.81 \approx {{az:4}}\,\text{m/s}^2$$

  How much sideways acceleration can go with that? The lean allows $a_z\tan 30° \approx {{tiltside:4}}\,\text{m/s}^2$. The engine can give at most $30{,}000/1{,}900 = {{amax:4}}\,\text{m/s}^2$ altogether, which leaves $\sqrt{ {{amax:4}}^2 - {{az:4}}^2 } \approx {{engside:4}}\,\text{m/s}^2$. Both have to be respected, so the smaller one counts, ${{side:4}}\,\text{m/s}^2$.

  The law asks for $6d/t_{go}^2$ to cover the distance and $4v_x/t_{go}$ to stop the drift. Set the sum equal to what's available and solve for $d$:

  $$d = \frac{t_{go}^2}{6}\left( {{side:4}} - \frac{4 \times {{vx}} }{ {{T}} }\right) \approx {{d:3}}\,\text{m}$$

  At that distance the throttle is at ${{thr:3}}\,\%$, well above its lower limit. This only looks after the first command. The hardest braking may come at the end, so I'd fly the whole path in the simulator before putting the number in a flight rule.
```

## By optimization

The rule and the guidance law are both equations somebody derived, with the shape of the answer built in: the polynomial law can only ever ask for a smooth cubic path. The alternative, as in the [last lesson](lesson:convex-landing), is to say what we want and let a computer find it.

First we decide what the computer may choose. We'll describe the thrust by a throttle setting $u_k$ and a tilt $\theta_k$ at 50 knots, points spread evenly through the flight, each held for $t_f/50$ seconds, and let it pick the time of flight $t_f$ as well. That's 101 numbers, and any set of them is a flight plan the simulator can fly.

Then we need to say how good the flight was, as a single number the computer can try to make smaller. That number is a [[cost-function]] (here we'll call it the loss), and this is the one the lab uses:

$$\begin{aligned} L ={}& \underbrace{\frac{|\mathbf r_N|^2}{(1\,\text{m})^2} + \frac{|\mathbf v_N|^2}{(0.5\,\text{m/s})^2}}_{\text{land on the pad, at rest}} + \underbrace{w_{\text{fuel}}\,\frac{m_p}{100\,\text{kg}}}_{\text{use little propellant}} \\[1ex] &+ \underbrace{\sum_k \Big[\tfrac{\text{relu}(u_k - 1)^2 + \text{relu}(0.4 - u_k)^2}{(0.01)^2} + \tfrac{\text{relu}(|\theta_k| - 30°)^2}{(1°)^2} + \tfrac{\text{relu}(-z_k)^2}{(1\,\text{m})^2}\Big]}_{\text{stay inside the throttle range and tilt cone, above the ground}} \end{aligned}$$

with $\text{relu}(s) = \max(s, 0)$. Read it from the left. $\mathbf r_N$ and $\mathbf v_N$ are the position and velocity at the end of the flight, measured from the pad, so the first two terms are zero only for a landing on the pad at rest, and the 1 m and 0.5 m/s set the scale: a meter off the pad costs as much as half a meter per second of leftover speed. The next term charges for the propellant $m_p$, counted in hundreds of kilograms, with a weight $w_{\text{fuel}}$ that says how much we care about propellant compared with accuracy.

The last group, under the sum, is the interesting one. Take $\text{relu}(u_k - 1)^2$. While the throttle is at or below 100%, $u_k - 1$ is zero or negative, the relu turns it into zero, and the term costs nothing. Push the throttle past 100% and the term wakes up, growing as the square of how far over it is. The minimum-throttle, tilt and ground terms work the same way. That's a [[penalty-method]]: instead of forbidding the optimizer to break a limit, we charge it for breaking one. The charge is zero inside the limits and grows quadratically outside them, which keeps it smooth enough to differentiate, and dividing by small scales (1% of throttle, $1°$ of tilt, 1 m of height) makes even small violations expensive.

Expensive isn't the same as forbidden, though, and it's worth finding out how much cheating we've let in. Look at one knot whose throttle would like to be above 100%, because a little more thrust there would save propellant. Push it over by $s$ and the rest of the loss goes down by $\kappa s$, a straight line as long as $s$ is small. The penalty goes up by $s^2/\epsilon^2$, where $\epsilon$ is the scale we divide by.

:::think
How far over the limit does the optimizer leave that knot?

```formula
lhs: s
answer: kappa * eps^2 / 2
vars: [kappa, eps]
symbols: {kappa: \kappa, eps: \epsilon}
catch:
  - answer: kappa * eps^2
    say: That's where the penalty has eaten up the whole saving. The optimizer looks for the lowest loss, and it gets there sooner.
  - answer: kappa / (2 * eps^2)
    say: Check it against a very small scale. That should make the violation smaller.
```

---

The loss changes by $-\kappa s + s^2/\epsilon^2$, and it's lowest where the slope is zero:

$$-\kappa + \frac{2s}{\epsilon^2} = 0 \quad\Rightarrow\quad s = \frac{\kappa\epsilon^2}{2}$$

That's never quite zero. At the limit itself the penalty has no slope at all, so any saving, however small, pulls the knot a little way over. What we control is how far, and since the scale comes in squared, a scale of 1% makes it tiny. In the solution you'll see on the screen, with the lab's usual fuel weight of 10, the throttle goes over 100% by about 0.002% of full thrust. Raise the fuel weight a hundredfold and $\kappa$ goes up with it, and the excess grows to nearly 0.2%.
:::

Now the computer has a number to make small, and it does it by [[gradient-descent]]: work out which way each of the 101 numbers should move to bring $L$ down, move them all a little that way, fly again, and repeat. We use the Adam variant, which scales each parameter's step by a running estimate of the size of its gradient, so that every parameter moves at a sensible rate whether its gradient is large or small.

```problem
id: tighten-the-scale
level: 2
params:
  d1: {range: [0.6, 1.4], step: 0.05}
  d2: {range: [0.1, 0.3], step: 0.05}
  w: {choice: [800, 1000, 1200, 1500]}
derived:
  eps: sqrt(d2 / d1)
  ratio: d2 / d1
  fold: 1 / ratio
prompt: |
  A team runs an optimizer with this lesson's loss. They care a lot about propellant, so they've set the fuel weight to ${{w}}$. The landing it finds is ${{d1}}\,\text{m}$ short of the pad, every time, however long they let it run. The pad's owner will accept ${{d2}}\,\text{m}$.

  They'd like to keep the fuel weight. In the position term, $|\mathbf r_N|^2/(1\,\text{m})^2$, they can change the $1\,\text{m}$ to something else. What should it be?
answer: eps
unit: m
tolerance: 0.03
hints:
  - Why does the optimizer leave the vehicle short of the pad at all? What does it gain by it?
  - Landing short by $d$ saves propellant in proportion to $d$ and costs $d^2/\epsilon^2$.
solution: |
  Running it longer doesn't help, so this is where the loss is lowest. The optimizer is stopping short on purpose, because each meter it doesn't fly saves a little propellant. The saving goes as $d$, say $\kappa d$, and the position term charges $d^2/\epsilon^2$ for it. The loss is lowest where the two slopes match:

  $$\kappa = \frac{2d}{\epsilon^2} \quad\Rightarrow\quad d = \frac{\kappa\epsilon^2}{2}$$

  We don't know $\kappa$, but it belongs to the fuel weight and the rocket, and neither of those is changing. So the miss goes as $\epsilon^2$. It has to come down by a factor of ${{d1}}/{{d2}} \approx {{fold:3}}$, and

  $$\epsilon = 1\,\text{m} \times \sqrt{\frac{ {{d2}} }{ {{d1}} }} \approx {{eps:3}}\,\text{m}$$

  I'd look at the touchdown speed in the same run. It's being traded for propellant in just the same way, and its scale may need tightening too.
```

```problem
id: loss-terms
type: self
level: 2
prompt: |
  The optimizer's loss has five kinds of term: terminal position and velocity error, propellant, throttle bounds, tilt limit and ground clearance. For each one, say what it does and what the optimizer would produce without it. Then say why the bounds are written as squared ReLU penalties and not, say, as absolute values or hard if-statements.
rubric:
  - The terminal terms make it land on the pad at rest; without them the cheapest "landing" does nothing useful
  - The fuel term trades accuracy for propellant; without it any feasible profile will do and nothing pushes it toward bang-bang, while too large a weight makes it miss
  - The throttle and tilt penalties keep the profile physically flyable; without them it would demand negative or above-100% thrust, or thrust far from vertical
  - Ground clearance stops the path from dipping below the surface on the way in
  - Squared ReLU is zero inside the limits and has a continuous first derivative, so gradient descent gets a useful, smooth push back; the small scale makes violations small at the optimum
solution: |
  - The terminal position and velocity terms are what success means, landing on the pad at rest. Without them the cheapest thing to do is burn nothing at all.
  - The propellant term is the thing we're actually trying to make small. Without it any landing is as good as any other, and nothing drives the throttle to its bounds. Give it a very large weight and the optimizer starts accepting a few meters, or meters per second, of error to save kilograms.
  - The throttle terms keep $0.4 \le u \le 1$. Without them the optimum would switch the engine off or run it at 150%.
  - The tilt term keeps the thrust within $30°$ of vertical. Without it the vehicle would lie on its side to divert.
  - The ground term charges for any knot below $z = 0$. Without it the path could tunnel through the ground and come up at the pad.

  Why squared ReLU? Gradient descent steers by derivatives, so a penalty is only any use if its derivative points somewhere. $\text{relu}(s)^2$ is exactly zero inside the allowed region and has a continuous slope at the boundary, so the further a knot strays, the harder the gradient pushes it back, smoothly. An absolute value has a kink, so its push doesn't ease off as the violation shrinks, and an if-statement has zero gradient almost everywhere, so it gives no push at all. Dividing by a small scale (1%, $1°$, 1 m) then makes violations expensive enough that they end up tiny.
```

## Gradients through a simulation

Gradient descent needs the slope of $L$ with respect to every one of the 101 numbers: $\partial L/\partial u_k$, $\partial L/\partial \theta_k$ and $\partial L/\partial t_f$. And $L$ isn't a formula we can differentiate on paper. It comes out of the end of a simulation.

The obvious way is finite differences: nudge one number, fly again, and divide the change in $L$ by the nudge. For all 101 numbers, plus the unnudged flight, that's 102 simulations for a single step downhill. It isn't accurate either, because the simulation runs in float32, which keeps only about seven significant figures, and subtracting two nearly equal losses throws most of them away.

[[automatic-differentiation|Automatic differentiation]] gets all 101 derivatives exactly, for the cost of about two or three simulations. There's nothing in it but the chain rule, applied mechanically. However long the simulation is, it's a chain of elementary operations (multiply, add, sine, divide), and each of those has a local derivative we know. Reverse mode records the chain as the simulation runs forward. Then it walks back along it, starting from $L$ and multiplying local derivatives as it goes, so that every intermediate quantity ends up holding $\partial L/\partial(\text{itself})$, and the 101 inputs are among them.

Here's why one walk back is enough, on something tiny. Say $y = ab$ and $L = \sin y$. Going forward we work out $y$, then $L$, and keep both. Going back, $\partial L/\partial y = \cos y$, and one more link, multiplying by the local derivative of $ab$, takes us to each input: $\partial L/\partial a = b\cos y$ and $\partial L/\partial b = a\cos y$. One pass back gave the derivative with respect to both inputs, and it would give all 101 just the same, so the cost doesn't grow with the number of inputs. If you've met the adjoint method, or back-propagation in neural networks, it's the same procedure.

There's no approximation in this beyond floating-point rounding. The derivative is the exact derivative of the simulation as written, time steps and all. The library here is jax-js: `valueAndGrad(loss)` returns the loss and its gradient together, and `jit` compiles that once into WebAssembly. And with the thrust held constant over each interval, the dynamics are linear in the accelerations (each velocity is a running sum of the accelerations before it, each position a running sum of the velocities), so the whole flight reduces to a few prefix sums, matrix products with a triangular matrix. The lab's tests check that against an ordinary step-by-step integrator. One gradient evaluation takes well under a millisecond.

What do these derivatives look like? Some of them we can get by hand. Take the last part of the flight, when the engine points nearly straight up, and ask how the final height $z_N$ answers to the throttle at one knot. That knot comes at time $t_k$ and lasts for a short $\delta t$, and the vehicle has mass $m$ and full thrust $F$.

:::think
Raise the throttle $u_k$ at that knot a little and leave the others alone. How fast does the final height change with $u_k$? Treat the extra push as a kick at the time $t_k$, and leave out the small change in mass.

```formula
lhs: \frac{\partial z_N}{\partial u_k}
answer: F * dt * (tf - tk) / m
vars: [F, m, dt, tf, tk]
symbols: {dt: \delta t, tf: t_f, tk: t_k}
catch:
  - answer: F * dt / m
    say: That's what the kick does to the speed. How long does the vehicle carry the extra speed?
  - answer: F * dt * tk / m
    say: The time before the kick doesn't matter. How much of the flight is left after it?
  - answer: F * dt^2 / (2 * m)
    say: That's how far the vehicle has moved by the end of the knot. The extra speed goes on after that.
```

---

Raising the throttle by $\delta u$ adds $F\,\delta u/m$ to the acceleration for a time $\delta t$, so the vehicle comes out of the knot faster by $F\,\delta u\,\delta t/m$. It keeps that extra speed until the end of the flight, $t_f - t_k$ seconds later:

$$\frac{\partial z_N}{\partial u_k} = \frac{F\,\delta t}{m}\,(t_f - t_k)$$

Early knots have the longest lever. In the lab's flight of about 15.5 s a knot lasts 0.31 s, so 1% more throttle on 1,900 kg gives $30{,}000 \times 0.01 \times 0.31/1{,}900 \approx 0.05\,\text{m/s}$. With 14 s still to go, that moves the end of the flight by 0.7 m.
:::

The final speed is another matter. It changes by $F\,\delta t/m$ whichever knot we touch, early or late. So the optimizer can shift the landing point without spoiling the touchdown speed, by giving a little more throttle early and the same amount less later on, or the other way around.

## What the optimizer finds

:::think
Before you press **Run**, guess the shape of the best throttle profile, with $t_f$ free and a fuel weight of 10. Will it be constant, a smooth curve like the one the polynomial law asks for, or something else? Think back to [fuel-optimal landing](lesson:convex-landing).

---

It'll be [[bang-bang-control|bang-bang]], or close to it. The engine burns propellant at $\dot m = F/v_e$, so the propellant used over the flight is

$$m_p = \int \frac{F}{v_e}\,dt,$$

which is linear in the throttle. A linear cost is cheapest at an edge, so at every instant the best choice lies on one of the bounds, minimum or maximum, never in between.

Which bound, and when? Take a vertical landing first. The engine has to cancel the descent speed and also $g$ for every second the flight lasts, so the $\Delta v$ it delivers is $v_0 + g\,t_f$, and every second spent descending slowly costs another $g$ of it in gravity loss. So the cheapest flight is the shortest one: minimum thrust first, spending as little as possible, then full thrust as late as possible to take the speed off. That's the late, full-thrust landing burn again. With a divert there can also be a high-thrust phase at the start, to turn the sideways velocity around, which gives max–min–max.
:::

::::step[Watch the optimizer land it]{auto="optimiser-converged"}
Press **Run**. The first guess holds the starting weight with the engine upright, so the orange track drifts on away from the pad and runs into the ground. Now watch it bend. Within a few hundred iterations it reaches the ground near the pad. A little after 2,000 (a few seconds) it lands within a meter and the track turns green, and from about 3,000 on it lands within centimeters, at a few centimeters per second. The throttle settles into a low phase followed by full thrust, and the tilt into a lean toward the pad and then a lean away from it to brake.

:::sim[Stage 4]
::widget{name="landing-optimiser"}
:::

Look closely at the throttle, because it isn't quite the textbook answer. The low phase sits near 60%, not at the 40% minimum, and it rises smoothly into full thrust instead of jumping. The textbook is still right, though. Worked out with an exact solver, the best profile for this start is max–min–max: 100% for two seconds, 40% for six, and then 100% to the ground. It uses only about 0.6 kg less than the one on the screen, and that's why the optimizer never finds it. Through the low phase the tilt is pinned at its $30°$ limit, and with the direction fixed, all that counts is how much thrust the phase delivers in total and roughly when, so a steady 60% does almost as well as a burst at 100% followed by 40%. Near its lowest point the loss is almost flat, and gradient descent stops making progress before it gets there. Now switch the start to **Gentle**, which needs little sideways work. There the throttle is very nearly the textbook switch: it sits at 40%, climbs to 100% in about three seconds, and stays there.
::::

::::step[Beat the guidance law]{auto="optimiser-beats-guidance"}
With the default start (**Divert**), compare the optimizer's propellant with the cheapest stage 3 landing, which the readouts show: about 146 kg against 152 kg. Where do those few kilograms come from? Untick **Let the optimizer choose $t_f$**, set $t_f = 17\,\text{s}$ (the best guidance value) and run again. The saving disappears.

At a fixed time of flight, holding the vehicle up costs about $g\,t_f$ of $\Delta v$ however the thrust is shaped. The optimizer gains by flying faster, about 15.5 s here, with a throttle profile that a smooth polynomial can't follow.

Then try **Late divert**. The optimizer's throttle goes high, low, high this time (about 92%, 61%, then 100%), the max–min–max shape with its corners rounded off, but its margin over guidance almost vanishes, about 142.6 kg against 143.0, because guidance at its best $t_{go}$ already flies something close to that shape. (The exact answer is 140.9 kg.)

Finally, set the fuel weight to 0, and then to 1,000. At 0 the answer hardly changes: the landing terms and the limits bring the optimizer to much the same place by themselves, and a weight of 10 only moves it a few hundred grams further. At 1,000 it saves about 3 kg more by touching down nearly a meter off and at close to 2 m/s, too fast to count as converged. That's what the weights are for: they say how many meters of miss we'll accept to save a kilogram.
::::

```problem
id: why-bang-bang
type: self
level: 3
prompt: |
  Explain why the fuel-optimal throttle profile for a landing burn sits at its bounds, minimum or maximum, instead of at values in between. Then explain why, with the time of flight free, the burn starts at minimum and ends at maximum in a vertical landing. Use the lab's results where they help.
rubric:
  - The propellant used is proportional to the integral of thrust, which is linear in the throttle, so the optimum of a linear cost over a box lies on the bounds (the bang-bang argument)
  - Each second spent in the air costs about g of Δv in gravity loss, so the cheapest landing spends as little time as possible decelerating, which means braking at full thrust as late as possible
  - Before the final burn the vehicle should waste as little as possible, which means minimum throttle; a divert can add an initial full-thrust phase (max–min–max)
  - (Bonus) The lab's optimizer stops a little short of this. In the divert its low phase sits near 60%, because with the tilt pinned at its limit a steady 60% costs almost the same as 100% and then 40%. The Gentle start, with little divert, shows the switch from min to max
solution: |
  Start with what's being minimized. The propellant burned is $\int F\,dt / v_e$, which is linear in the throttle. The landing conditions fix how much velocity change is needed, and when a linear cost is minimized under constraints like those, the optimum is pushed to the edges of the allowed box: at each instant the throttle is either as low or as high as the engine allows. That's the bang-bang result from [fuel-optimal landing](lesson:convex-landing).

  Why minimum first and maximum last? The engine has to cancel the descent speed, and also $g$ for every second of flight. Braking at full thrust makes the braking phase as short as it can be, so the gravity loss is as small as it can be, and before that phase any propellant burned is wasted, so the throttle sits at its minimum. The lab shows it. Freeing $t_f$ cut the time of flight from 17 s to about 15.5 s and saved about 6 kg, and fixing $t_f$ at 17 s took the saving away again. A divert can also need an early full-thrust phase to turn the horizontal velocity around, which gives max–min–max.
```

```problem
id: fly-the-optimum
type: self
level: 3
prompt: |
  The best landing an optimizer can find for the test rocket ends with a burn at full thrust, $30\,\text{kN}$, which starts $147\,\text{m}$ up at $48\,\text{m/s}$ and brings $1{,}700\,\text{kg}$ to rest exactly at the ground.

  A colleague writes: "That's the cheapest landing there is, so let's store its throttle history in the flight computer and play it back. The engine is good to 1%, so the worst that can happen is that we're 1% out."

  Write your reply. Work out what an engine that's 1% weak would really do in that last burn, say why the cheapest plan is in such a bad position to put it right, and say what you'd fly instead.
rubric:
  - "A number for the touchdown speed with 1% less thrust, about 7 m/s"
  - The cheapest profile ends at full throttle, so there's nothing left to add when the vehicle finds itself low or fast
  - Recommends planning the last burn below full thrust, for example at 85 to 90%, and accepting that it costs a few kilograms more
  - Recommends closing the loop, so that the command is worked out again from the measured position and speed, and doesn't come from a stored history
solution: |
  A thrust that's 1% low doesn't give a landing that's 1% out. At full thrust the net deceleration is $30{,}000/1{,}700 - 9.81 = 7.84\,\text{m/s}^2$, and in $147\,\text{m}$ that takes off all of the $48\,\text{m/s}$. With $29.7\,\text{kN}$ it's $7.66\,\text{m/s}^2$, because the whole loss comes out of the part of the thrust that does the braking. Over the same height,

  $$v = \sqrt{48^2 - 2 \times 7.66 \times 147} \approx 7\,\text{m/s}$$

  so it would hit the ground at about $7\,\text{m/s}$, which is several times what the legs are meant to take. The square root is what does it. The burn removes nearly 98% of the kinetic energy, and the 2% that's left is still 15% of the speed.

  And there's nothing to be done about it on the way down. The cheapest landing waits as long as possible and then brakes as hard as possible, which is why it's cheap, so by the time the shortfall shows the throttle is already wide open.

  I'd plan the last burn at 85 or 90% of full thrust. It has to start a little higher and it costs some kilograms more in gravity loss, and in return there's thrust in hand. And I wouldn't play back a stored history at all. Let the guidance work out the command from the measured height and speed many times a second, using the optimizer's landing as the path to aim for. A stored history can't notice that the engine is weak.
```

## Three hundred landings

One good landing doesn't prove much, because the next one starts from a slightly different place, in a different wind, with an engine that pushes a little harder or softer. So guidance is checked by a [[monte-carlo-method|Monte Carlo]] campaign: thousands of simulated landings, every uncertainty drawn at random, and the touchdown points summarized by a [[dispersion-ellipse]] computed from their [[covariance]].

The batch in stage 5 flies 300 landings of the test rocket at once, in three dimensions, each with its own start error, wind, thrust error and navigation bias, and all on the stage 3 law with $t_{go} = 20\,\text{s}$. In jax-js we write the step for a single landing, `vmap` turns it into a step for all of them, `jit` compiles that once, and a plain loop calls it 800 times.

:::think
Predict the size of the 1-σ ellipse with closed-loop guidance and 6 m/s of wind. Then predict it with **open loop**, where every vehicle replays the nominal thrust history without looking at where it is.

---

With closed loop it'll be well under a meter. The law measures each vehicle's own position and velocity at every step and steers the error out, so the start errors, the wind and the thrust error hardly show. What's left is mostly the navigation bias, because each vehicle lands where it believes the pad is, plus the abrupt cutoff at $t_{go} = 0$.

With open loop it'll be tens of meters, and the center won't even be on the pad, which is why the landing burn is flown closed-loop. Drag, which the nominal plan never modeled, pushes every landing the same way, and every other error grows with nothing to correct it.
:::

::::step[Fly three hundred]{auto="dispersion-run"}
Press **Fly 300 landings** with closed-loop guidance, then switch to open loop and fly again. Compare the ellipses (the view rescales) and the fraction of landings within 3 m at under 2 m/s. Then raise the wind to 15 m/s, with closed loop, and see what changes.

:::sim[Stage 5]
::widget{name="landing-dispersion"}
:::

You should see a 1-σ ellipse of about $0.6 \times 0.5\,\text{m}$ with closed loop, against roughly $70 \times 55\,\text{m}$ with open loop, centered some 70 m short of the pad. Even closed loop isn't perfect. About one landing in eight still comes down faster than 2 m/s, because the engine cuts at $t_{go} = 0$ with the vehicle a little above the ground. Real systems don't end like that. They finish with a [[terminal-descent]], coming down the last stretch at a constant slow speed.

At 15 m/s of wind only about six landings in ten succeed. Most of the failures reach the pad but come down too fast. The rest are carried off, a few of them by hundreds of meters, and that swells the ellipse to tens of meters. The 15 m/s is a standard deviation, so some vehicles meet 30 m/s or more, and in a wind like that a $30°$ lean often can't give enough sideways push to make the divert.
::::

```problem
id: fix-one-thing
level: 3
params:
  T: {range: [6, 12], step: 1}
  p: {range: [1, 4], step: 0.25}
  u: {range: [0.2, 0.6], step: 0.05}
  th: {range: [0.2, 0.8], step: 0.05}
derived:
  b: u * T
  acc: 9.81 * tand(th)
  c: 0.5 * acc * T^2
  now: sqrt(p^2 + b^2 + c^2)
  w1: sqrt((p / 4)^2 + b^2 + c^2)
  w2: sqrt(p^2 + (b / 4)^2 + c^2)
  w3: sqrt(p^2 + b^2 + (c / 4)^2)
  best: min(w1, w2, w3)
  second: w1 + w2 + w3 - best - max(w1, w2, w3)
  gap: second / best
require: gap > 1.12
prompt: |
  A small lander has a bad habit. Dust kicked up by its engine blinds the radar for the last ${{T}}\,\text{s}$ before touchdown, and for that long it can only play back the thrust it had planned. The engine is holding up about the lander's whole weight all the while, in the Earth's gravity.

  When the radar goes blind these are the errors along one horizontal direction, each as one standard deviation and independent of the others:

  | | 1σ |
  |:--|:--:|
  | Position | ${{p}}\,\text{m}$ |
  | Sideways speed | ${{u}}\,\text{m/s}$ |
  | Direction of the thrust, a steady tilt | ${{th}}°$ |

  There's money to improve one of the three, and whichever you choose will come down to a quarter of what it is now. Choose the one that helps the landing most. What will the 1σ error of the landing point be then?
answer: best
unit: m
tolerance: 0.03
hints:
  - Turn each error into meters at touchdown before you compare them.
  - Independent errors add as the root of the sum of their squares, from [probability and noise](lesson:probability-noise).
solution: |
  The three are in different units, so first ask what each does to the landing point by the time the lander is down.

  The position error just stays, ${{p}}\,\text{m}$. The speed error is carried for ${{T}}\,\text{s}$, which makes ${{u}} \times {{T}} = {{b:3}}\,\text{m}$. And a thrust that carries the weight but leans by ${{th}}°$ pushes sideways at $9.81 \times \tan {{th}}° \approx {{acc:3}}\,\text{m/s}^2$, which makes $\tfrac12 \times {{acc:3}} \times {{T}}^2 \approx {{c:3}}\,\text{m}$.

  They're independent, so they combine as the root of the sum of the squares ([probability and noise](lesson:probability-noise)). That's ${{now:3}}\,\text{m}$ today. In that sum the largest one dominates, so it's the one to spend the money on. Cut it to a quarter and what's left is

  $$\sigma \approx {{best:3}}\,\text{m}$$

  The next best choice would have left ${{second:3}}\,\text{m}$. Notice how the three grow with the time spent blind: not at all, as $T$ and as $T^2$. So before buying anything, I'd ask how long the radar has to be blind.
```

:::recap
- With constant thrust and constant mass the ignition altitude is $h_{\text{ign}} = v^2/\big(2(F/m - g)\big)$, or $(v_0^2 + 2gz_0)/(2F/m)$ from any earlier point. Burning propellant raises $F/m$, so the uncorrected rule stops the booster high; a vehicle that can't hover needs the corrected altitude or, better, closed-loop throttle control.
- Polynomial guidance recomputes a smooth acceleration plan at every step. When the plan needs more thrust or tilt than the engine has, it's clipped. Too short a $t_{go}$ misses, and too long a $t_{go}$ can dive below the ground and costs gravity loss.
- An optimizer needs only a loss: terminal error, fuel, and smooth penalties for the limits. Automatic differentiation gives the exact gradient through the whole simulation for the price of a few simulations.
- The fuel-optimal throttle is bang-bang (min→max, or max–min–max with a divert). Most of the saving comes from a shorter time of flight, because gravity loss is paid every second.
- Closed-loop guidance shrinks the touchdown dispersion from tens of meters to under a meter, and Monte Carlo batches (`vmap`) are how that is shown.
:::
