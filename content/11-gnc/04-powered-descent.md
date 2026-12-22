---
id: powered-descent
title: "Powered Descent: Timing the Landing Burn"
summary: How a vehicle that can't throttle low enough to hover has to time its landing burn, and what that burn costs in propellant.
minutes: 38
prereqs:
  - delta-v-budgets
  - throttling-gimbaling
  - feedback
exercises:
  - vectors-kinematics
  - delta-v-budgets
  - rocket-equation
objectives:
  - Compute the ignition altitude for a constant-thrust landing burn
  - Explain why a thrust-to-weight ratio above one at minimum throttle forces a burn that ends exactly at the ground
  - Compute landing-burn propellant and its gravity loss, and refine the burn for mass depletion
  - Explain how throttle range and ignition timing provide margin
terms:
  - suicide-burn
  - powered-descent
  - ignition-altitude
  - hoverslam
  - landing-burn-propellant
  - terminal-descent
notes: "h_ign = v² / (2 (F/m − g)); higher thrust gives later ignition and less gravity loss. Falcon 9 first stage:
  about 28 t at landing, one Merlin at about 40% is still T/W > 1. Then include mass loss (rocket equation) as a
  refinement. Widget suicide-burn-lander (built for this lesson): 1-D lander; choose ignition altitude and
  throttle, watch the outcome (crash, stopped too high, hover out of fuel, or soft touchdown), ideal altitude
  marked; Falcon 9 booster and the test rocket presets."
---

A returning Falcon 9 first stage falls through the lower atmosphere at two or three hundred meters per second. By the time it lands it's mostly empty tanks, about 28 metric tons in all, and to land it relights one of its nine Merlin engines.

We left it in an awkward spot at the start of [throttling and gimbaling](lesson:throttling-gimbaling). A single Merlin makes about $845\,\text{kN}$ at sea level, and the furthest it can be turned down is roughly 40% of that, $338\,\text{kN}$ (nearer 300 kN at sea level, as that lesson went on to show; we'll use the round figure). The stage weighs $28{,}000 \times 9.81 \approx 275{,}000\,\text{N}$, or $275\,\text{kN}$. So even at its lowest setting the engine pushes harder than the stage weighs, and the booster can't hover. Suppose the engine brought the stage to a stop ten meters above the deck. It wouldn't stay there. It would start to climb, and the only way back down would be to shut the engine off and drop.

So there's exactly one right moment to light the engine: the one that brings the speed to zero just as the altitude reaches zero. A landing burn timed like that is known informally as a [[suicide-burn|suicide burn]], a name popularized by players of the game *Kerbal Space Program*, or as a [[hoverslam]].

It sounds like a stunt forced on the booster by an engine that's too big for it. Surely a gentle landing, slowing early and settling slowly onto the deck, would be better if only the engine allowed it? It wouldn't, and the propellant bill will show why. But first we need to know when the burn starts.

## The stopping distance

Let's make the simplest version of the problem we can. The stage falls straight down at speed $v$. At some altitude, which we'll call $h_{\text{ign}}$, the engine lights and pushes up with a constant thrust $F$. I'm going to hold the mass $m$ fixed, though really the stage burns a few tons of propellant on the way down (we'll put that back at the end), and I'll ignore drag once the engine is running.

Before any algebra, what should the answer look like? A faster stage needs more room to stop, but how much more? Stopping means getting rid of kinetic energy, which goes as $v^2$, so I'd expect the room to grow as the square of the speed. A harder push should need less room. But not all of the thrust is available for braking. Part of it has to hold the stage up, and only what's left over, $F - mg$, does any stopping. So the answer should depend on $F - mg$, and blow up when the thrust is only just enough to hold the stage up, because then there's almost nothing left to brake with.

:::think
With thrust acting up and gravity down, what's the stage's deceleration? It doesn't change during the burn, so the constant-acceleration kinematics of [vectors and kinematics](lesson:vectors-kinematics) applies. How far does the stage fall before it stops?

---

Take upward as positive. Newton's second law, with the thrust pushing up and the weight pulling down, is $m\,\dot v = F - mg$, so the velocity changes at the rate

$$a_{\text{net}} = \frac{F}{m} - g$$

upward. The stage is moving down, so this eats away at its speed, and with $F$ and $m$ fixed it's constant.

For constant acceleration the speed and the distance are tied together by $v_f^2 = v_0^2 + 2a\,\Delta x$, the relation behind a car's braking distance. Apply it to the downward speed, which starts at $v$ and is cut to zero at the rate $a_{\text{net}}$ over the height $h$ the stage falls: $0 = v^2 - 2\,a_{\text{net}}\,h$. Solve for $h$:

$$h = \frac{v^2}{2\,a_{\text{net}}} = \frac{v^2}{2\,(F/m - g)}$$
:::

So the guess holds: the speed comes in squared, with $F/m - g$ underneath. Energy gives the same answer by a second road, and shows where the square comes from. Over the burn the stage falls a height $h$ with the thrust $F$ pushing up and the weight $mg$ pulling down, as on the left of the drawing below. The net upward force $F - mg$ acts while the stage moves down, so it does negative work, $-(F - mg)\,h$, and that work has to take away all of the stage's kinetic energy:

$$(F - mg)\,h = \tfrac12 m v^2$$

Divide by $m$ and you have $(F/m - g)\,h = \tfrac12 v^2$, the same thing as before.

The time is easier still. The speed falls at the steady rate $F/m - g$, so many meters per second in every second, starting from $v$, and it reaches zero after $v/(F/m - g)$ seconds.

::figure[A landing burn every three seconds and at touchdown, with the heights to scale. The deceleration is constant, so the speed falls by the same 61 m/s in every three seconds, but the height covered shrinks: the stage drops through three quarters of the burn height while losing only half its speed.]{src="figures/powered-descent-strip.svg" alt="Left: a free-body diagram of the stage, thrust F up and weight mg down, with net upward force F minus mg and deceleration F over m minus g. Right: five frames of the stage during the burn, every three seconds and at touchdown, at heights drawn to scale. At 0 seconds it is at 1,530 meters moving down at 250 meters per second; at 3 seconds 880 meters and 189 meters per second; at 6 seconds 400 meters and 128; at 9 seconds 110 meters and 67; at 12.3 seconds it stands on the ground at zero speed."}

:::key[Ignition altitude for a landing burn]
$$h_{\text{ign}} = \frac{v^2}{2\left(F/m - g\right)}, \qquad t_b = \frac{v}{F/m - g}$$

If the engine lights at $h_{\text{ign}}$, the stage stops exactly at the ground after a burn of $t_b$ seconds.
:::

The units work out: meters per second, squared, over meters per second squared, leaves meters. Now say it back in words. The [[ignition-altitude]] grows with the square of the speed, so a stage arriving twice as fast has to light its engine four times as high. It shrinks as the thrust grows. And the drawing shows the square at work: the speed drops by the same amount every second, but the stage covers the most ground while it's still fast, so it uses up three quarters of the height shedding the first half of its speed. (At half speed the distance still needed is $(v/2)^2/(2a_{\text{net}})$, a quarter of the whole.)

The last thing the formula says is the one I'd watch. As $F/m$ comes down toward $g$ the denominator goes to zero and the height runs off to infinity. A vehicle whose thrust is barely more than its weight decelerates so gently that it needs an enormous height to stop. That's one reason to fly the burn hard, and we'll find a better one when we count the propellant.

Now the Falcon 9, with $v = 250\,\text{m/s}$, one Merlin at full thrust and $m \approx 28\,\text{t}$. The thrust per kilogram is $845{,}000/28{,}000 = 30.2\,\text{m/s}^2$, gravity takes $9.81$ of that, and the deceleration left is $20.4\,\text{m/s}^2$, about $2g$. So

$$h_{\text{ign}} = \frac{250^2}{2 \times 20.4} \approx 1{,}530\,\text{m}, \qquad t_b = \frac{250}{20.4} \approx 12\,\text{s}.$$

The whole burn takes about twelve seconds and starts about a kilometer and a half up, which is what the drawing shows. A real landing burn starts higher: going by the speeds and heights shown on launch webcasts, it lights four or five kilometers up, at about 300 m/s. The stage is falling faster than ours to begin with, and the burn isn't flown at full thrust, for a reason we'll come to once we've counted the propellant.

```problem
id: ignition-altitude
level: 1
quick: true
cases:
  - {veh: a Falcon 9 first stage on one Merlin, F: 845, m: 28, vlo: 180, vhi: 300}
  - {veh: a Falcon 9 first stage on one Merlin at 80% throttle, F: 676, m: 28, vlo: 180, vhi: 300}
  - {veh: the test rocket at full thrust, F: 30, m: 1.4, vlo: 20, vhi: 50}
params:
  u: {range: [0, 1], step: 0.05}
derived:
  v: round(vlo + u * (vhi - vlo), 0)
  anet: F / m - 9.81
  h: v^2 / (2 * anet)
prompts:
  - |
    Take {{veh}}, falling straight down at ${{v}}\,\text{m/s}$. The thrust is ${{F}}\,\text{kN}$ and the mass ${{m}}\,\text{t}$; treat both as constant and ignore drag. At what altitude, in meters, does it have to light the engine to stop exactly at the ground? Use $g = 9.81\,\text{m/s}^2$.
  - |
    For a landing burn by {{veh}} (thrust ${{F}}\,\text{kN}$, mass ${{m}}\,\text{t}$, descending at ${{v}}\,\text{m/s}$) timed to stop exactly at the ground, find the ignition altitude in meters. Assume constant mass and no drag, with $g = 9.81\,\text{m/s}^2$.
answer: h
unit: m
hint: Kilonewtons divided by metric tons comes out directly in m/s², because the two factors of a thousand cancel.
solution: |
  First the deceleration, which is the thrust per unit mass less what gravity takes: $a_{\text{net}} = F/m - g = {{F}}/{{m}} - 9.81 = {{anet:5}}\,\text{m/s}^2$.

  The stage sheds all its speed at that steady rate, so the height it needs is

  $$h_{\text{ign}} = \frac{v^2}{2\,a_{\text{net}}} = \frac{ {{v}}^2}{2 \times {{anet:5}}} \approx {{h:4}}\,\text{m}$$
```

```problem
id: ignition-expression
type: expression
level: 1
vars: {v: [20, 300], F: [400000, 900000], m: [10000, 30000], g: [1.6, 9.81]}
prompt: |
  A vehicle of constant mass `m` falls straight down at speed `v` and lights an engine of thrust `F` in gravity `g`. Ignoring drag, write the altitude at which it has to ignite to stop exactly at the surface.
answer: v^2 / (2 * (F / m - g))
answerTex: \frac{v^2}{2\,(F/m - g)}
solution: |
  Thrust up and weight down leave a constant deceleration $a_{\text{net}} = F/m - g$. A speed $v$ shed at a constant deceleration over a height $h$ obeys $v^2 = 2 a_{\text{net}} h$, so

  $$h_{\text{ign}} = \frac{v^2}{2\,(F/m - g)}.$$
```

## Why the stage cannot hover

To hover, a vehicle has to make its thrust exactly equal to its weight. For a landing vehicle, making enough thrust is never the trouble. Making little enough is. So the condition is that its minimum thrust is no more than its weight, $F_{\min} \le mg$. And that gets harder as the landing goes on, because the weight falls as the propellant burns while the minimum thrust stays put. Sooner or later even the lowest throttle setting is too much.

:::think
Using the numbers from the opening, work out the Falcon 9 stage's thrust-to-weight ratio at minimum throttle. Then do the same for the test rocket, the small single-engine vehicle that takes off and lands vertically and serves as the example vehicle of the control lessons (minimum thrust 40% of $30\,\text{kN}$), at its wet mass of $2{,}000\,\text{kg}$ and at its dry mass of $1{,}200\,\text{kg}$. Which can hover?

---

For the Falcon 9 stage it's $338/275 = 1.23$. It can't hover at any point of the landing, and since the stage only gets lighter as it burns, the ratio only goes up.

The test rocket's minimum thrust is 40% of 30 kN, which is 12 kN. Full, at $2{,}000\,\text{kg}$, the ratio is $12{,}000/(2{,}000 \times 9.81) = 0.61$, and empty, at $1{,}200\,\text{kg}$, it's $12{,}000/11{,}770 = 1.02$. So the test rocket can hover through almost its whole flight. It loses the ability only below $12{,}000/9.81 \approx 1{,}223\,\text{kg}$, in the last twenty-odd kilograms of its 800 kg of propellant.

Why such a difference? It comes from how the two vehicles were designed, and no tuning would remove it. One Merlin is sized to help lift a 550-metric-ton rocket off the pad. That's far too big an engine for a 28-metric-ton empty stage, and engines can't be throttled as deep as we'd like ([throttling](lesson:throttling-gimbaling) went through the reasons). A vehicle designed to land can hover: the descent engine of the Apollo lunar module throttled to about 10%. A booster that's part of a launcher usually can't.
:::

So the Falcon 9 stage flies a burn that never pauses. That's where its risk comes from, and, as we'll see when we add up the propellant, where its economy comes from too. Try it in the figure: choose the vehicle, the ignition altitude and the throttle.

::widget{name="suicide-burn-lander"}

There are three ways to get it wrong. Light the engine too late and the stage reaches the ground still moving fast. Light the Falcon 9 too early and it stops in mid-air with no way to hover, so it has to shut down and fall the rest of the way. The test rocket, lit too early, can hover, which looks like a way out. But hovering burns propellant at the rate needed to hold its whole weight up, and if the tanks run dry before it gets down, it falls as well.

```problem
id: tw-at-min-throttle
level: 1
cases:
  - {veh: A Falcon 9 first stage on one Merlin, F: 845, pmin: 0.4, lo: 26, hi: 32, u: t}
  - {veh: A Falcon 9 first stage on three Merlins, F: 2535, pmin: 0.4, lo: 28, hi: 36, u: t}
  - {veh: The test rocket, F: 30, pmin: 0.4, lo: 1.2, hi: 2.0, u: t}
params:
  k: {range: [0, 1], step: 0.1}
derived:
  m: round(lo + k * (hi - lo), 2)
  tw: pmin * F / (m * 9.81)
prompt: |
  {{veh}} has a full thrust of ${{F}}\,\text{kN}$ and can throttle down to ${{pmin}}$ of it (40%). Its mass is ${{m}}\,{{u}}$. What's its thrust-to-weight ratio at minimum throttle? (Use $g = 9.81\,\text{m/s}^2$.) Could it hover?
answer: tw
tolerance: 0.01
solution: |
  At the lowest setting the thrust is ${{pmin}}$ of full, and the weight is the mass times $g$. With kilonewtons over metric tons the factors of a thousand cancel:

  $$\frac{F_{\min}}{mg} = \frac{ {{pmin}} \times {{F}} }{ {{m}} \times 9.81} = {{tw:3}}$$

  If this is above 1 the vehicle can't hover: even at its lowest setting the engine pushes it upward harder than gravity pulls it down, so the burn has to end exactly at the ground.
```

```problem
id: hopper-hover-mass
level: 2
params:
  pmin: {choice: [0.35, 0.4, 0.45, 0.5]}
derived:
  mlim: pmin * 30000 / 9.81
  prop: 2000 - mlim
prompt: |
  Suppose the test rocket's engine ($30\,\text{kN}$ full thrust) were requalified with a minimum throttle of ${{pmin}}$ of full thrust. Below what vehicle mass, in kg, can it no longer hover? (Use $g = 9.81\,\text{m/s}^2$.)
answer: mlim
unit: kg
hint: Hovering needs $F_{\min} \le mg$.
solution: |
  Hovering needs the weight to be at least the minimum thrust, $mg \ge F_{\min}$. Divide by $g$:

  $$m \ge \frac{F_{\min}}{g} = \frac{ {{pmin}} \times 30{,}000}{9.81} = {{mlim:4}}\,\text{kg}$$

  Below ${{mlim:4}}\,\text{kg}$ the minimum thrust is more than the weight. Compare that with the dry mass of $1{,}200\,\text{kg}$. If the limit is above the dry mass, a flight that comes down lighter than the limit has to end in a burn that stops exactly at the ground; if it's below, the test rocket can hover all the way to empty.
```

## Paying for the landing

Every bit of $\Delta v$ costs propellant, and the [[rocket-equation|rocket equation]], from [its own lesson](lesson:rocket-equation), says how much:

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

So to price the landing we need its $\Delta v$. The obvious guess is just $v$: the stage is falling at 250 m/s and has to end at zero. But for every second the burn lasts, the engine also has to hold the stage up against gravity, and that costs propellant too.

Let's count it with momentum. The engine pushes with $F$ for $t_b$ seconds, so it delivers an impulse $F\,t_b$, and that impulse has two jobs. It has to remove the stage's downward momentum, $mv$. And all the while gravity delivers an impulse $mg\,t_b$ downward, which the engine has to cancel as well:

$$F\,t_b = m v + m g\,t_b$$

The rocket equation charges for the velocity the engine alone would give, which is this impulse per unit mass, $F t_b/m$. Divide by $m$:

$$\Delta v_{\text{burn}} = v + g\,t_b.$$

With constant thrust and no drag, that's exact. It may look familiar. In [Δv budgets](lesson:delta-v-budgets) a rocket climbing straight up got $\Delta v = v_e\ln(m_0/m_f) - g\,t_b$, the ideal $\Delta v$ less what gravity takes back. Here we read that equation from the other side: the speed change we need is $v$, so the logarithm has to supply $v + g\,t_b$.

The $g\,t_b$ is a [[gravity-loss]], paid this time on the way down. Now look at the burn time, $t_b = v/(F/m - g)$. It's short when the thrust is high, so a high thrust keeps the gravity loss small, and that's the better reason to fly the burn hard.

:::rule[Land hard and late]
A landing burn at higher thrust starts later, lasts a shorter time and loses less to gravity. The landing that uses the least propellant is flown at full thrust and lit at the last possible moment. Every second of hovering or gentle descent costs propellant at the rate needed to hold up the whole weight. (The fully optimal profile, with throttle limits and steering, is the subject of [fuel-optimal landing](lesson:convex-landing).)
:::

:::example[One Merlin, full throttle versus minimum]
A $28\,\text{t}$ Falcon 9 stage falls at $250\,\text{m/s}$. Its Merlin has $v_e = 282 \times 9.81 = 2{,}766\,\text{m/s}$ at sea level. Treating the mass as constant for the timing, compare the ignition altitude, burn time and [[landing-burn-propellant]] at full thrust ($845\,\text{kN}$) and at 40% ($338\,\text{kN}$).

---

I'd expect the gentle burn to cost more, since it lasts longer and gravity charges by the second. But how much more? For each setting we find the deceleration, then the ignition altitude and burn time, then $\Delta v = v + g\,t_b$. For the propellant, turn the rocket equation around: $m_0/m_f = e^{\Delta v/v_e}$, and what's burned is $m_p = m_0 - m_f = m_f\,(e^{\Delta v/v_e} - 1)$, with the 28 t as the final mass.

**Full thrust.** $a_{\text{net}} = 30.2 - 9.81 = 20.4\,\text{m/s}^2$, so $h_{\text{ign}} = 1{,}530\,\text{m}$ and $t_b = 12.3\,\text{s}$, as we found above. Then

$$\Delta v = 250 + 9.81 \times 12.3 = 371\,\text{m/s}, \qquad m_p = 28 \times \big(e^{371/2{,}766} - 1\big) = 4.0\,\text{t}$$

**40% thrust.** Now $F/m = 338/28 = 12.07\,\text{m/s}^2$, barely more than gravity, and $a_{\text{net}} = 12.07 - 9.81 = 2.26\,\text{m/s}^2$. So $h_{\text{ign}} = 250^2/(2 \times 2.26) \approx 13{,}800\,\text{m}$, or 13.8 km, and $t_b = 250/2.26 \approx 110\,\text{s}$. Then

$$\Delta v = 250 + 9.81 \times 110 = 1{,}330\,\text{m/s}, \qquad m_p = 28 \times \big(e^{1{,}330/2{,}766} - 1\big) = 17\,\text{t}$$

The same landing costs four times the propellant, and it's easy to see where it went: of the gentle burn's 1,330 m/s, about 1,080, or 80%, is spent holding the stage up. And I've been kind to the gentle burn. Both estimates use $28\,\text{t}$ as the touchdown mass and treat the mass as constant for the timing. But a stage carrying 17 t of extra propellant would weigh about 440 kN at ignition, more than the engine's 338 kN, so it wouldn't even begin to slow down. Count the mass loss, and without drag to help there's no amount of propellant that makes this landing at 40%.
:::

So the guess from the opening was wrong. The hoverslam isn't a price the booster pays for having too big an engine: even a vehicle that could hover would land most cheaply by flying the same hard, late burn. What it gives up is margin.

The cheapest burn, at full thrust and lit at the last possible moment, has no margin at all. Light it a fraction of a second late and the stage arrives moving fast, and nothing can be done about it, because the engine was already giving everything it had. So real landing guidance gets its margin from the throttle. It plans the burn at a middle setting, which leaves room to throttle up if it finds the stage low or fast, and down if it's high or slow. In principle any ignition altitude above the full-throttle value, up to a limit set by the minimum throttle and the propellant, can be flown to a stop at the ground, as long as guidance keeps adjusting the throttle from the measured state, closing the loop as in [landing guidance](lesson:landing-guidance). Planning below full throttle gives up a little to gravity loss, and in return the stage can survive a late start. One of this lesson's practice problems asks how late.

```problem
id: landing-propellant
level: 2
params:
  v: {range: [150, 300], step: 10}
  p: {choice: [0.6, 0.7, 0.8, 0.9, 1.0]}
  mf: {range: [26, 30], step: 0.5}
derived:
  F: 845 * p
  anet: F / mf - 9.81
  tb: v / anet
  dv: v + 9.81 * tb
  mp: mf * (exp(dv / 2766) - 1)
  gl: 9.81 * tb
prompt: |
  A Falcon 9 stage with a touchdown mass of ${{mf}}\,\text{t}$ lands on one Merlin at ${{F}}\,\text{kN}$ ($v_e = 2{,}766\,\text{m/s}$), starting from a descent speed of ${{v}}\,\text{m/s}$. Treating the mass as ${{mf}}\,\text{t}$ throughout for the timing and ignoring drag, how many metric tons of propellant does the landing burn use?
answer: mp
unit: t
tolerance: 0.03
hints:
  - Find the burn time from $t_b = v/(F/m - g)$.
  - The burn's $\Delta v$ is $v + g t_b$. Then use the rocket equation with $m_f$ as the final mass.
solution: |
  Start with how long the burn lasts. The deceleration is $a_{\text{net}} = {{F}}/{{mf}} - 9.81 = {{anet:5}}\,\text{m/s}^2$, so $t_b = {{v}}/{{anet:5}} \approx {{tb:4}}\,\text{s}$.

  The burn has to remove the descent speed and pay gravity for every one of those seconds: $\Delta v = {{v}} + 9.81 \times {{tb:4}} \approx {{dv:4}}\,\text{m/s}$, of which ${{gl:3}}\,\text{m/s}$ is gravity loss.

  The rocket equation turned around gives the propellant, with the touchdown mass as the final mass:

  $$m_p = m_f\left(e^{\Delta v/v_e} - 1\right) = {{mf}} \times \left(e^{ {{dv:4}}/2{,}766} - 1\right) \approx {{mp:3}}\,\text{t}$$
```

```problem
id: ignition-delay-margin
level: 3
params:
  v: {range: [200, 280], step: 10}
  p: {choice: [0.6, 0.65, 0.7, 0.75, 0.8]}
  m: {range: [27, 30], step: 0.5}
derived:
  aplan: 845 * p / m - 9.81
  afull: 845 / m - 9.81
  hplan: v^2 / (2 * aplan)
  hfull: v^2 / (2 * afull)
  delay: (hplan - hfull) / v
prompt: |
  A ${{m}}\,\text{t}$ Falcon 9 stage descends at a steady ${{v}}\,\text{m/s}$. Its guidance plans the landing burn on one Merlin at ${{p}}$ of full thrust ($845\,\text{kN}$), lighting at the altitude from which that thrust stops it exactly at the ground. The engine starts late. What's the longest ignition delay, in seconds, from which full throttle can still recover? Assume constant mass and no drag, with $g = 9.81\,\text{m/s}^2$.
answer: delay
unit: s
hints:
  - During the delay the stage keeps falling at ${{v}}\,\text{m/s}$.
  - The latest possible ignition altitude is the full-throttle stopping distance.
solution: |
  The plan first. At the planned throttle the deceleration is $a = 845 \times {{p}}/{{m}} - 9.81 = {{aplan:5}}\,\text{m/s}^2$, so the burn is planned to start at $h_{\text{plan}} = {{v}}^2/(2 \times {{aplan:5}}) \approx {{hplan:4}}\,\text{m}$.

  Now the last resort. Full throttle gives $a = 845/{{m}} - 9.81 = {{afull:5}}\,\text{m/s}^2$, and that stops the stage in $h_{\text{full}} = {{hfull:4}}\,\text{m}$. Below that height nothing can save it.

  So the stage can afford to fall ${{hplan:4}} - {{hfull:4}}$ meters past the planned ignition point. At ${{v}}\,\text{m/s}$ that takes

  $$\Delta t_{\max} = \frac{ {{hplan:4}} - {{hfull:4}} }{ {{v}} } \approx {{delay:3}}\,\text{s}$$

  That's what planning below full throttle buys, and the price is a little extra gravity loss.
```

```problem
id: hoverslam-judgement
type: self
level: 2
prompts:
  - |
    The Apollo lunar module could hover; a Falcon 9 booster can't. Explain why, and what that means for how each one's landing burn is flown and how much margin each has.
  - |
    A friend says: "Lighting the landing burn at the last possible moment is reckless. A sensible vehicle would slow down early and hover down gently." Give the case for and against, with reference to gravity loss and throttle range.
rubric:
  - Hovering requires minimum thrust ≤ weight; the lunar module's descent engine throttled deep (to roughly 10%), while the Falcon 9's Merlin throttles only to about 40% and is oversized for an empty stage
  - A vehicle that cannot hover must reach zero speed exactly at the ground, so ignition timing and closed-loop throttle control carry all the margin
  - Slowing early and hovering costs gravity loss, g × (extra time), so the hard, late burn uses the least propellant
  - Margin comes from planning below full throttle and from accurate navigation (radar, GPS), not from hovering
solution: |
  A vehicle can hover only if its minimum thrust is no more than its weight. The Apollo lunar module's descent engine was built for landing and throttled to about a tenth of full thrust, so the crew could slow down, hover and pick a spot. A Falcon 9 booster lands on an engine sized to help lift a whole rocket. At its minimum of about 40% its thrust is still more than the weight of the empty stage, so the burn has to end exactly at the ground.

  The late, hard burn is also the cheapest way to land, because every second spent decelerating gently or hovering costs $g$ of $\Delta v$ just to stay up. The price is that all the margin has to come from somewhere else: from planning the burn below full throttle so that guidance can throttle up or down, from precise navigation near the ground, and from fast closed-loop control. The lunar module bought its margin with hover time and propellant. The Falcon 9 buys it with throttle authority and software.
```

## Mass loss, drag and the end of the burn

The formula we've been using, $h_{\text{ign}} = v^2/\big(2(F/m - g)\big)$, is a first answer, and three things move the true answer away from it.

The first is mass loss. Burning several metric tons makes the stage lighter as it goes, so with the thrust fixed, $F/m$ grows and the deceleration grows with it. Which mass belongs in the formula, then? Neither end is right. The ignition mass, the heaviest the stage will be, gives the weakest deceleration and an ignition altitude that's too high; the landing mass gives one that's too low. The interactive figure makes a good test. Its Falcon 9 lights at 32 t and burns about 4 t. The formula with 32 t gives $250^2/\big(2 \times (845{,}000/32{,}000 - 9.81)\big) = 1{,}880\,\text{m}$, with 28 t it gives the 1,530 m we found before, and the simulated ideal, which follows the mass down as it burns, comes out at about 1,750 m, between the two.

The second is drag. Before ignition a falling booster is near its [[terminal-velocity]], the speed at which drag equals weight, and drag goes on helping to slow it during the burn. That lowers the ignition altitude by an amount that's hard to predict, because once the engine lights, its plume pushes the air aside ahead of the stage. So the vacuum formula errs on the safe side, and the throttle takes up the difference.

The third is how the landing ends. Vehicles that can hover usually don't brake all the way to touchdown. They finish with a short, slow descent at a constant rate, a [[terminal-descent|terminal descent]], so that the legs meet the ground at a gentle speed that's known in advance. Falcon 9 can't do this, and has to time the end of its burn exactly. Its landing algorithm hasn't been published, and the stage has reportedly lit three engines for part of some high-energy landing burns.

:::derivation[The burn with mass depletion]
Let the mass change. The thrust $F$ is constant, so the mass flow $\dot m = F/v_e$ is too, and the mass falls in a straight line from the ignition mass $m_i$, as $m(t) = m_i - \dot m\,t$, down to the final mass $m_f = m_i - \dot m\,t_b$.

Call the downward speed $u$. Gravity adds to it at the rate $g$, and the thrust takes it away at the rate $F/m(t)$, which grows as the stage gets lighter:

$$\frac{du}{dt} = g - \frac{F}{m(t)} = g - \frac{\dot m\,v_e}{m_i - \dot m\,t}$$

The thrust term integrates to a logarithm, the same one that gives the rocket equation: over the first $t$ seconds it removes $\int_0^t \frac{\dot m\,v_e}{m_i - \dot m s}\,ds = v_e\ln\frac{m_i}{m(t)}$ of speed. So, starting from $u = v_0$ at ignition,

$$u(t) = v_0 + g\,t - v_e\ln\frac{m_i}{m(t)}$$

We want $u = 0$ at $t = t_b$, and that fixes the speed the burn can cancel:

$$v_0 = v_e\ln\frac{m_i}{m_f} - g\,t_b.$$

That's $\Delta v_{\text{burn}} = v + g\,t_b$ again, now with nothing about the mass approximated.

The ignition altitude is the distance fallen during the burn, which is the integral of $u$:

$$h_{\text{ign}} = \int_0^{t_b} u\,dt = v_0\,t_b + \tfrac12 g\,t_b^2 - v_e\int_0^{t_b}\ln\frac{m_i}{m_i - \dot m s}\,ds$$

The last integral is

$$\int_0^{t}\ln\frac{m_i}{m_i - \dot m s}\,ds = t + \frac{m(t)}{\dot m}\ln\frac{m(t)}{m_i}$$

which you can get by substituting $w = m_i - \dot m s$ and using $\int\ln w\,dw = w\ln w - w$. Checking it is quicker. At $t = 0$ the right side is $0 + (m_i/\dot m)\ln 1 = 0$, as it should be. Differentiate it, remembering that $dm/dt = -\dot m$: the $t$ gives 1, and the second term gives $-\ln\frac{m}{m_i} - 1$, so the total is $-\ln\frac{m}{m_i} = \ln\frac{m_i}{m}$, which is the integrand. Put it in at $t = t_b$, where $m = m_f$:

$$h_{\text{ign}} = v_0\,t_b + \tfrac12 g\,t_b^2 - v_e\left[t_b + \frac{m_f}{\dot m}\ln\frac{m_f}{m_i}\right].$$

Does this go back to the constant-mass answer for a short burn? Write $x = \dot m\,s/m_i$ for the fraction of the mass burned by time $s$, which stays small. Then $\ln\frac{m_i}{m_i - \dot m s} = -\ln(1 - x) \approx x$, and the integral is about $\int_0^{t_b}\frac{\dot m\,s}{m_i}\,ds = \frac{\dot m\,t_b^2}{2m_i}$. With $\dot m = F/v_e$, the bracket is approximately $\tfrac12 (F/m_i)\,t_b^2/v_e$, and the expression reduces to

$$h_{\text{ign}} \approx v_0 t_b + \tfrac12 g\,t_b^2 - \tfrac12\frac{F}{m}\,t_b^2 = v_0 t_b - \tfrac12(F/m - g)\,t_b^2$$

the constant-mass result: put in $t_b = v_0/(F/m - g)$ and it becomes $v_0^2/\big(2(F/m - g)\big)$. In flight it's $t_b$ that's unknown, and guidance solves these equations for it numerically.
:::

:::recap
- At constant thrust and mass, $h_{\text{ign}} = v^2/\big(2(F/m - g)\big)$ and $t_b = v/(F/m - g)$: the speed squared over twice the net deceleration.
- If the minimum thrust exceeds the weight, $F_{\min} > mg$, the vehicle can't hover and has to reach zero speed exactly at the ground. A 28 t Falcon 9 stage on one Merlin at 40% has $F/W \approx 1.2$.
- The landing $\Delta v$ is $v + g\,t_b$, and the gravity loss makes hard, late burns the cheapest. One Merlin at full thrust needs about 4 t of propellant to land the stage; the same estimate at 40% comes to 17 t.
- Real burns are planned at mid-throttle for margin, closed-loop on the measured state, and corrected for mass loss and drag.
- [The landing lab](lesson:lab-landing) lets you fly one.
:::

```problem
id: exact-ignition-altitude
level: 3
params:
  mi: {range: [30, 34], step: 0.5}
  p: {choice: [0.8, 0.9, 1.0]}
  tb: {range: [11, 16], step: 0.5}
derived:
  Fk: 845 * p
  F: Fk * 1000
  ve: 282 * 9.81
  mdot: F / ve
  m0: mi * 1000
  mf: m0 - mdot * tb
  v0: ve * ln(m0 / mf) - 9.81 * tb
  h: v0 * tb + 0.5 * 9.81 * tb^2 - ve * (tb + (mf / mdot) * ln(mf / m0))
  hcm: v0^2 / (2 * (F / m0 - 9.81))
  br: tb + (mf / mdot) * ln(mf / m0)
require: v0 > 150 && v0 < 330
prompt: |
  A Falcon 9 stage lights one Merlin at ${{Fk}}\,\text{kN}$ ($I_{sp} = 282\,\text{s}$, so $v_e = 2{,}766\,\text{m/s}$) at an ignition mass of ${{mi}}\,\text{t}$. Its guidance has worked out that a burn of exactly ${{tb}}\,\text{s}$ will bring it to rest at the ground. Including the mass loss but no drag, at what altitude, in meters, does it have to ignite? Use $g = 9.81\,\text{m/s}^2$.
answer: h
unit: m
hints:
  - Find $\dot m = F/v_e$ and the final mass $m_f = m_i - \dot m t_b$.
  - The descent speed it can cancel is $v_0 = v_e\ln(m_i/m_f) - g t_b$.
  - Then use $h_{\text{ign}} = v_0 t_b + \tfrac12 g t_b^2 - v_e\left[t_b + \frac{m_f}{\dot m}\ln\frac{m_f}{m_i}\right]$. Don't round $m_f$ or $\dot m$ on the way, because the bracket is a small difference between two nearly equal times.
solution: |
  First the mass. With the exhaust velocity to one more figure, $v_e = 282 \times 9.81 = 2{,}766.4\,\text{m/s}$, the engine burns $\dot m = F/v_e = {{F}}/2{,}766.4 \approx {{mdot:5}}\,\text{kg/s}$, so after ${{tb}}\,\text{s}$ the stage is down to $m_f = {{m0}} - {{mdot:5}} \times {{tb}} = {{mf:5}}\,\text{kg}$.

  Next, the descent speed this burn can cancel, from the rocket equation with gravity: $v_0 = 2{,}766.4 \ln({{m0}}/{{mf:5}}) - 9.81 \times {{tb}} \approx {{v0:4}}\,\text{m/s}$.

  Now the bracket in the formula for the ignition altitude. It's a small difference between two nearly equal times, so it has to be worked out from unrounded masses, and it comes to

  $$t_b + \frac{m_f}{\dot m}\ln\frac{m_f}{m_i} = {{br:4}}\,\text{s}$$

  Then everything goes in:

  $$h_{\text{ign}} = {{v0:4}} \times {{tb}} + \tfrac12 \times 9.81 \times {{tb}}^2 - 2{,}766.4 \times {{br:4}} \approx {{h:3}}\,\text{m}$$

  The constant-mass formula with the ignition mass would have given ${{hcm:3}}\,\text{m}$. That's too high, because the stage decelerates harder as it gets lighter, and the formula assumed it never did.
```
