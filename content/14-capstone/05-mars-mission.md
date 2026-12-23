---
id: mars-mission
title: Mission to Mars
summary: The departure window, the transit, entry and landing at Mars, and the propellant plant that would make
  the return possible.
minutes: 120
prereqs:
  - orbital-refilling
  - interplanetary
  - space-power
exercises:
  - rocket-equation
  - interplanetary
objectives:
  - Build the Δv and timeline budget for an Earth–Mars–Earth mission, and find which limit sets how fast a ship can cross
  - Show with numbers why entry, descent and landing at Mars gets harder as the vehicle gets heavier
  - Compute the power, the mass flows and the landed mass of a plant that makes methane and oxygen on Mars
  - Identify the items that set the schedule (life support, power, entry, reliability) and say what has to be shown first
practice:
  - finish-the-methane
  - shortest-crossing
  - last-of-the-fall
  - thirsty-plant
  - plant-pays-for-itself
  - storm-before-the-window
  - long-poles
terms:
  - entry-descent-and-landing
  - supersonic-retropropulsion
  - in-situ-resource-utilization
  - sabatier-reaction
  - aerocapture
  - conjunction-class-mission
notes: "Reuse the interplanetary numbers (TMI ≈ 3.6 km/s, 259-day Hohmann, 26-month windows; faster
  transits cost more, computed for tangent-departure ellipses, a simple non-optimal family). Mars atmosphere
  column ≈ 165 kg/m² vs Earth ≈ 10,300 (ρ0 ≈ 0.015 kg/m³, H ≈ 11 km). Sabatier + electrolysis: net CO2 + 2H2O →
  CH4 + 2O2; ideal electrolysis 4 × 285.8 kJ per mol CH4; 1,000 t at O/F 3.6 over 780 days ≈ 230 kW ideal.
  No new widget."
---

A refilled ship leaving low Earth orbit has about 6.7 km/s in its tanks. That was the result of [the last lesson](lesson:orbital-refilling). The burn that sends it to Mars, trans-Mars injection (TMI), spends 3.6 km/s of it. Then nothing happens for eight and a half months.

After that, a great deal happens in a short time. The ship meets Mars at about 5.6 km/s, and it has a matter of minutes to come to rest on the ground, through an atmosphere that's too thin to slow it down properly and still thick enough to make it glow. And when the crew are ready to come home, there's no propellant for the trip. It has to be made on Mars, out of the air and the ice in the ground, with power from a plant that has to be built there too.

So the trip has three hard parts in it: when to go, how to land, and where the propellant for the way back comes from. I'll work through all of them with the refilled Starship of the last lesson, and its numbers are as rough here as they were there. Nothing in the reasoning is special to that ship, though. Any heavy crewed lander runs into the same three problems, and NASA's design studies for crewed Mars missions have had to face each of them.

## The budget, out and back

The outbound leg we've done already, in [the interplanetary lesson](lesson:interplanetary). A Hohmann transfer to Mars leaves the Earth with a [[hyperbolic-excess-velocity|hyperbolic excess speed]] of $v_\infty \approx 2.94\,\text{km/s}$, the speed that's left over once the ship has climbed out of the Earth's gravity. From a 400 km parking orbit, getting onto that hyperbola takes a [[trans-mars-injection]] burn of about 3.6 km/s. Then the ship coasts for 259 days and comes up to Mars with $v_\infty \approx 2.65\,\text{km/s}$ relative to the planet. It can't go whenever it likes, either, because the Earth and Mars come back into the right arrangement only once per [[synodic-period]], every 26 months.

Here's the whole trip, leg by leg, with what each leg costs and what pays for it.

| Leg | $\Delta v$ (km/s) | How it is paid |
|:--|:--:|:--|
| Trans-Mars injection from 400 km | ≈ 3.6 | engines (refilled in orbit) |
| Course corrections | ≈ 0.1 | engines |
| Mars entry from ≈ 5.6 km/s | none | the atmosphere, and a heat shield |
| Mars landing burn | ≈ 0.7–1 (estimate) | engines |
| Ascent to Earth-bound trajectory | ≈ 6 (with losses) | propellant made on Mars |
| Earth entry from ≈ 11.5 km/s | none | the atmosphere |

The drawing lays the same budget out as a chain, with each burn drawn to scale. Notice that the legs take turns. The engines pay for some of them and the atmosphere pays for the others. And the biggest burn in the whole chain, the climb home off the surface of Mars, has to be paid for with propellant that doesn't exist yet on the day the ship lands.

::figure[The mission as a chain of legs. Bars are burns, drawn in proportion to their Δv, and the dashed legs are entries, paid for by the atmosphere. The largest burn, the climb home, uses propellant made on Mars.]{src="figures/mars-mission-dv-chain.svg" alt="Two rows. Outbound: from low Earth orbit a bar for trans-Mars injection, 3.6 km/s; a dotted cruise of 259 days with about 0.1 km/s of corrections; a dashed entry at Mars from 5.6 km/s; a short bar for the landing burn, 0.7 to 1 km/s; Mars surface. A thin line down to the second row reads about 454 days on the surface, making propellant. Return: a long bar for ascent and departure, about 6 km/s, colored as propellant made on Mars; a dotted cruise of 259 days; a dashed entry at Earth from 11.5 km/s; Earth."}

Two of the numbers in that table need explaining: the 5.6 km/s at which the ship hits the Martian air, and the 6 km/s it takes to leave. They come from the same energy argument. Close to Mars the ship is on a hyperbola, and along it the energy per kilogram, kinetic plus potential, doesn't change:

$$\tfrac12 v^2 - \frac{\mu}{r} = \text{constant}$$

Far from Mars the potential term $\mu/r$ has dropped to nothing and the speed is $v_\infty$, so the constant has to be $\tfrac12 v_\infty^2$. Set the two equal and multiply through by 2:

$$v^2 = v_\infty^2 + \frac{2\mu}{r}$$

That's the [[vis-viva-equation|vis-viva equation]] for a hyperbola, from [the vis-viva lesson](lesson:vis-viva). The second term is the square of the [[escape-velocity|escape speed]] at radius $r$, $\sqrt{2\mu/r}$, so the speed near the planet is the speed far away and the escape speed added in quadrature, like the two short sides of a right triangle. You'll use it for the arrival in the problem below.

For the ascent we run it backward. A ship leaving for home wants the same $v_\infty = 2.65\,\text{km/s}$ relative to Mars, because the Hohmann transfer back is the outbound one run in reverse. At the surface $r = 3{,}390\,\text{km}$, and the escape speed there is

$$\sqrt{\frac{2\mu}{r}} = \sqrt{\frac{2 \times 42{,}830\,\text{km}^3/\text{s}^2}{3{,}390\,\text{km}}} = 5.03\,\text{km/s}$$

so the ship needs

$$v = \sqrt{2.65^2 + 5.03^2} = 5.7\,\text{km/s}$$

That's an ideal figure, the speed it would need if it could get it all at once, standing on the surface. A real ascent loses some to gravity and to steering on the way up, which brings it to about 6 km/s.

How much propellant does that climb take? Recall the [[rocket-equation|rocket equation]], [derived here](lesson:rocket-equation):

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

With methane engines $v_e$ is about 3.6 km/s, so 6 km/s needs a mass ratio of $m_0/m_f = e^{6/3.6} \approx 5$. The ship has to leave the ground carrying about four tons of propellant for every ton of ship, crew and cargo. A problem in the lesson's practice puts real masses on that, and the answer comes to hundreds of metric tons.

The two entries cost no propellant at all. What they cost is a great deal of heat shielding, and a great deal of risk.

```problem
id: mars-entry-speed
level: 1
quick: true
params:
  vinf: {range: [2.6, 5.0], step: 0.1}
  z: {range: [100, 150], step: 10}
derived:
  r: 3390 + z
  v: sqrt(vinf ^ 2 + 2 * 42830 / r)
prompts:
  - |
    A ship arrives at Mars with $v_\infty = {{vinf}}\,\text{km/s}$. How fast is it going when it reaches the top of the atmosphere, ${{z}}\,\text{km}$ above the surface? For Mars, $R = 3{,}390\,\text{km}$ and $\mu = 42{,}830\,\text{km}^3/\text{s}^2$.
  - |
    A ship approaches Mars with a hyperbolic excess speed of ${{vinf}}\,\text{km/s}$. What is its entry speed, in km/s, at ${{z}}\,\text{km}$ altitude? Take $R = 3{,}390\,\text{km}$ and $\mu = 42{,}830\,\text{km}^3/\text{s}^2$.
answer: v
unit: km/s
hint: |
  The energy along the hyperbola gives $v^2 = v_\infty^2 + 2\mu/r$, with $r$ measured from the center of Mars.
solution: |
  Measure $r$ from the center of Mars, not from the surface: $r = 3{,}390 + {{z}} = {{r}}\,\text{km}$. Then the energy along the hyperbola gives

  $$v = \sqrt{ {{vinf}}^2 + \frac{2 \times 42{,}830}{ {{r}} } } = {{v:3}}\,\text{km/s}$$

  Look at the two terms under the root. The $2\mu/r$ term is about $24\,\text{km}^2/\text{s}^2$, the square of Mars's escape speed, and for a slow arrival it's the bigger of the two. For a fast arrival the $v_\infty^2$ term takes over.
```

```problem
id: return-propellant
level: 2
params:
  dv: {range: [5.6, 6.6], step: 0.1}
  mf: {range: [130, 180], step: 10}
  isp: {range: [360, 380], step: 5}
derived:
  ve: isp * g0 / 1000
  ratio: exp(dv / ve)
  mp: mf * (ratio - 1)
  dvm: 1000 * dv
prompt: |
  A ship sitting on Mars needs $\Delta v = {{dv}}\,\text{km/s}$ to climb onto its trajectory home. Its dry mass, with crew and cargo, is ${{mf}}\,\text{t}$, and its engines give $I_{sp} = {{isp}}\,\text{s}$. How many metric tons of propellant does the plant on Mars have to make?
answer: mp
unit: t
hint: |
  Turn the rocket equation around: $m_p = m_f\,(e^{\Delta v/v_e} - 1)$.
solution: |
  First the exhaust velocity, in km/s to match the $\Delta v$: $v_e = I_{sp}\,g_0 = {{isp}} \times 9.807\,\text{m/s}$, which is about ${{ve:4}}\,\text{km/s}$. The mass ratio is then $m_0/m_f = e^{\Delta v/v_e} = e^{ {{dvm}}/({{isp}} \times 9.807)} \approx {{ratio:4}}$, and the propellant is everything above the final mass:

  $$m_p = {{mf}} \times ({{ratio:4}} - 1) \approx {{mp:3}}\,\text{t}$$

  Hundreds of metric tons, all of it made from air and ice, which is the job of the plant later in this lesson. Planning for a full load of around 1,000 t gives some margin.
```

```problem
id: finish-the-methane
level: 2
params:
  vinf: {range: [2.7, 4.0], step: 0.1}
  loss: {range: [300, 500], step: 50}
  mf: {range: [120, 180], step: 10}
  ve: {range: [3550, 3750], step: 50}
derived:
  vs: 1000 * sqrt(vinf^2 + 2 * 42830 / 3390)
  dv: round(vs + loss, -1)
  R: exp(dv / ve)
  Rm: R - 1
  mp: mf * Rm
  ch4: mp / 4.6
prompt: |
  This one is half done, and you finish it.

  Making methane on Mars takes water, and water has to be found and dug up. Oxygen can be made from the air alone. So somebody proposes a simpler plant that makes only the oxygen, with the methane for the trip home brought from the Earth. You'd like to know what that asks of the landers.

  The crew's ship has a mass of ${{mf}}\,\text{t}$ when its tanks are empty. Its engines have $v_e = {{ve}}\,\text{m/s}$ and burn methane and oxygen at O/F 3.6. To get home a little sooner than on the slowest path, it has to leave Mars with $v_\infty = {{vinf:.1f}}\,\text{km/s}$.

  **First,** the speed it would need at the surface, where the escape speed is $5.03\,\text{km/s}$: $\sqrt{ {{vinf:.1f}}^2 + 5.03^2 }\,\text{km/s}$, or about ${{vs:.0f}}\,\text{m/s}$.

  **Second,** gravity and steering cost about ${{loss}}\,\text{m/s}$ on the way up, so the ship needs $\Delta v = {{dv}}\,\text{m/s}$.

  **Third,** that takes a mass ratio of $e^{ {{dv}}/{{ve}} } \approx {{R}}$.

  How many metric tons of methane would have to be landed?
answer: ch4
unit: t
tolerance: 0.03
hints:
  - The mass ratio compares the full ship with the empty one. How much propellant is the difference?
  - At O/F 3.6 there are 3.6 kg of oxygen with every kilogram of methane.
solution: |
  The full ship is ${{R}}$ times as heavy as the empty one, and the difference is propellant:

  $$m_p = {{mf}} \times ({{R}} - 1) \approx {{mp}}\,\text{t}$$

  Every 4.6 kg of that is 1 kg of methane and 3.6 kg of oxygen, so the methane is ${{mp}}/4.6 \approx {{ch4:3}}\,\text{t}$.

  So the oxygen-only plant still saves most of the mass, because most of the propellant is oxygen. But at a hundred tons or so of cargo to a ship, the methane is one to three more landings that have to go right, and that's the price of not having to dig.
```

## How long the trip takes

Now the calendar. When the ship gets to Mars, the Earth isn't where it needs to be for the trip home. In the 259 days of the crossing the ship went half way around the Sun, 180°, and the Earth went 255°. So on landing day the Earth is 75° ahead of Mars, and since it goes around the Sun faster, it's pulling away.

For the trip home we need the opposite. The ship sweeps another 180° in 259 days, the Earth sweeps another 255° in the same time, and at the end of it they have to be in the same place. So on the day the crew leave, the Earth has to be 75° *behind* Mars. Until it is, they wait.

:::think
How long is that? Call the angle $\phi$: the Earth is $\phi$ ahead of Mars when the crew land, and it has to be $\phi$ behind when they leave. The Earth goes around the Sun at a rate $n_E$, and Mars at the slower rate $n_M$, both in radians a day. ([The interplanetary lesson](lesson:interplanetary) got the number. See if you can get the formula without looking.)

```formula
lhs: t_\text{wait}
answer: (2*pi - 2*phi) / (nE - nM)
vars: [phi, nE, nM]
symbols: {phi: \phi, nE: n_E, nM: n_M}
catch:
  - answer: 2*phi / (nE - nM)
    say: The Earth is the faster of the two, so its lead can only grow. How does a runner who keeps pulling ahead come to be behind?
  - answer: -2*phi / (nE - nM)
    say: That's a negative time. The Earth's lead can only grow, so how does it come to be behind?
  - answer: (2*pi - phi) / (nE - nM)
    say: By then the Earth has come all the way around and is level with Mars. It has to stop short of that.
```

---

The Earth can't drop back, because it's the faster planet. It gets behind Mars the way a fast runner gets behind a slow one on a circular track, by nearly lapping it. So its lead has to grow from $\phi$ to a full turn less $\phi$, which is a gain of $2\pi - 2\phi$, and it gains at the rate $n_E - n_M$:

$$t_\text{wait} = \frac{2\pi - 2\phi}{n_E - n_M}$$

In degrees that's a gain of $360° - 2 \times 75° = 210°$, at the $0.46°$ a day by which the Earth outruns Mars. Keep a few more digits than I've printed and it comes to about 454 days.
:::

Add it up: 259 days out, 454 on the surface and 259 home, roughly 2.7 years in all. A long-stay plan like this is called a [[conjunction-class-mission]]. The alternative, a short-stay opposition-class trip, needs considerably more $\Delta v$ and has long, hot or fast legs of its own, and most architectures assume the conjunction class.

:::think
The refilled ship has $\Delta v$ to spare, and one thing it could buy is a shorter trip. Here is a simple family of trajectories that all leave tangent to the Earth's orbit. They aren't the best trajectories there are, but they show the trend correctly. For each transit time the table gives the injection burn and the speeds at Mars. Where does the cost of going faster show up?

| Transit | TMI from 400 km | $v_\infty$ at Mars | Entry speed at Mars |
|:--:|:--:|:--:|:--:|
| 259 d | 3.57 km/s | 2.65 km/s | 5.6 km/s |
| 200 d | 3.64 km/s | 3.96 km/s | 6.3 km/s |
| 180 d | 3.71 km/s | 4.96 km/s | 7.0 km/s |
| 150 d | 3.94 km/s | 7.00 km/s | 8.6 km/s |

---

Hardly at all at the Earth end. Cutting 80 days off the trip raises the injection burn by only about 0.15 km/s, and the reason is the energy equation from the last section, $v^2 = v_\infty^2 + 2\mu/r$, applied at the Earth this time. The burn is made deep in the Earth's gravity well, where the escape speed $\sqrt{2\mu/r}$ is nearly 11 km/s, and $v_\infty$ is added to it in quadrature. Lengthen the short side of a right triangle whose long side is 11 and the hypotenuse barely grows. That's the [Oberth effect](lesson:oberth-plane-changes) again.

The bill comes due at Mars. A faster ellipse doesn't arrive tangent to Mars's orbit the way the Hohmann one does. It cuts across it at an angle, so Mars meets the ship with a much larger $v_\infty$: 7 km/s on the 150-day trip, against 2.65 on the slow one. A ship that braked with its engines would need several km/s more to stop. A ship that brakes in the air gets a faster, hotter, harder entry instead. So how quickly you can get to Mars is limited by the heat shield about as much as by the tanks.
:::

```problem
id: shortest-crossing
level: 3
params:
  md: {range: [200, 260], step: 10}
  goal: {range: [3.61, 4.1], step: 0.01}
  res: {choice: [0.9, 1.0, 1.1]}
  vt: {range: [6.6, 9.7], step: 0.1}
  tight: {choice: [0, 1]}
derived:
  mp: round(md * (exp((goal + res) / 3.58) - 1), -1)
  m0: md + mp
  have: 3.58 * ln(m0 / md)
  tmi: have - res
  e1: sqrt(2.65^2 + 85660 / 3515)
  e2: sqrt(3.23^2 + 85660 / 3515)
  e3: sqrt(3.96^2 + 85660 / 3515)
  e4: sqrt(4.96^2 + 85660 / 3515)
  e5: sqrt(6.24^2 + 85660 / 3515)
  e6: sqrt(7.87^2 + 85660 / 3515)
  ta: if(tmi > 4.07, 140, if(tmi > 3.85, 160, if(tmi > 3.71, 180, if(tmi > 3.64, 200, if(tmi > 3.60, 220, 259)))))
  tb: if(vt > e6, 140, if(vt > e5, 160, if(vt > e4, 180, if(vt > e3, 200, if(vt > e2, 220, 259)))))
  days: max(ta, tb)
require:
  - tmi > 3.585
  - abs(tmi - 3.60) > 0.012 && abs(tmi - 3.64) > 0.012 && abs(tmi - 3.71) > 0.012 && abs(tmi - 3.85) > 0.012 && abs(tmi - 4.07) > 0.012
  - abs(vt - e2) > 0.03 && abs(vt - e3) > 0.03 && abs(vt - e4) > 0.03 && abs(vt - e5) > 0.03 && abs(vt - e6) > 0.03
  - if(tight > 0.5, ta > tb, tb > ta)
prompt: |
  The flight surgeons want the crew out of deep space as soon as possible, and they've asked you for the shortest crossing the ship can make. It's waiting in a 400 km orbit around the Earth with ${{mp}}\,\text{t}$ of propellant. Without it the ship, crew and cargo come to ${{md}}\,\text{t}$. The exhaust velocity is $3.58\,\text{km/s}$, and ${{res:.1f}}\,\text{km/s}$ has to be kept for corrections and the landing. The ship's heat shield has been qualified for entry at up to ${{vt:.1f}}\,\text{km/s}$, which is taken $125\,\text{km}$ above the surface of Mars.

  These are the crossings on offer.

  | Days | Injection burn (km/s) | $v_\infty$ at Mars (km/s) |
  |:--:|:--:|:--:|
  | 259 | 3.57 | 2.65 |
  | 220 | 3.60 | 3.23 |
  | 200 | 3.64 | 3.96 |
  | 180 | 3.71 | 4.96 |
  | 160 | 3.85 | 6.24 |
  | 140 | 4.07 | 7.87 |

  Which one do you tell them? Answer with its length in days. ($R = 3{,}390\,\text{km}$ and $\mu = 42{,}830\,\text{km}^3/\text{s}^2$ for Mars.)
answer: days
unit: days
abs: 0.5
hints:
  - Two things on the ship limit how fast it can go. Which column of the table does each of them belong to?
  - The heat shield is rated for the speed at the top of the atmosphere, and the table gives the speed far from Mars.
solution: |
  Two things can stop the ship: its tanks, which have to pay for the injection burn, and its heat shield, which has to survive the arrival. So work out what each of them allows and take the more careful answer.

  The tanks first. The [rocket equation](lesson:rocket-equation) gives what the ship has,

  $$\Delta v = 3.58 \times \ln\frac{ {{m0}} }{ {{md}} } \approx {{have:.2f}}\,\text{km/s}$$

  and after the ${{res:.1f}}\,\text{km/s}$ set aside, ${{tmi:.2f}}\,\text{km/s}$ is left for the injection burn. By that column the shortest crossing is ${{ta}}$ days.

  The shield is rated for the speed at the top of the atmosphere, and the ship picks up speed as it falls in. At $r = 3{,}515\,\text{km}$ the entry speed is $\sqrt{v_\infty^2 + 24.37}$, which for the six rows comes to ${{e1:.2f}}$, ${{e2:.2f}}$, ${{e3:.2f}}$, ${{e4:.2f}}$, ${{e5:.2f}}$ and ${{e6:.2f}}\,\text{km/s}$. The shortest crossing that stays under ${{vt:.1f}}$ is ${{tb}}$ days.

  Both have to hold, so the answer is the longer of the two, ${{days}}$ days. It tells you what to work on, too. If the tanks set it, another tanker flight buys days. If the shield does, more propellant buys nothing.
```

## Entry, descent and landing

[[entry-descent-and-landing|Entry, descent and landing]] (EDL) at Mars is the hardest part of the trip for a heavy vehicle, and what makes it hard is simply how little air Mars has.

What slows an entering body down is the air it has to shove out of the way, so the number we want is the mass of air above the ground. The surface pressure hands it to us. The pressure at the bottom of a column of air is the weight of all the air resting on each square meter, $p = m_{\text{col}}\,g$, where $m_{\text{col}}$ is the mass of air over each square meter, and so $m_{\text{col}} = p/g$. For the Earth that's $101{,}325/9.81 \approx 10{,}300\,\text{kg}$ over every square meter. Mars has a surface pressure of about 610 Pa and $g = 3.71\,\text{m/s}^2$, which gives

$$m_{\text{col}} = \frac{610\,\text{Pa}}{3.71\,\text{m/s}^2} \approx 165\,\text{kg/m}^2$$

That's less than 2% of the Earth's column. The surface pressure itself is under 1% of the Earth's; the column comes out a little better than that because Mars's weaker gravity lets the same pressure hold up more air.

[The reentry lesson](lesson:reentry) turned this into an equation. Take a ballistic body, one with no lift, with [[ballistic-coefficient]] $\beta = m/(C_D A)$, which is its mass per square meter of effective frontal area. It enters at speed $v_E$ on a path slanting $\gamma$ below the horizontal, into an atmosphere whose density falls off exponentially with height, with [[scale-height|scale height]] $H$. Then at the height where the density is $\rho$, its speed is

$$v = v_E \exp\!\left(-\frac{\rho H}{2\beta\sin\gamma}\right)$$

It's worth recalling where that shape comes from, because the whole trouble with Mars is in it. Drag slows the body at $\tfrac12\rho v^2 C_D A/m$, which with $\beta$ is $\rho v^2/(2\beta)$. The body covers one meter of its path in $1/v$ seconds, so over that meter its speed drops by

$$\frac{\rho v^2}{2\beta}\times\frac{1}{v} = \frac{\rho v}{2\beta}$$

Now notice that $\rho$ times one meter is the mass of air the body has pushed through in that meter, per square meter of its front. So for every kilogram of air it meets per square meter, the body loses the same fraction, $1/(2\beta)$, of whatever speed it has, however fast it's going and however thick the air is. Anything that loses a fixed fraction of itself at every step dies away exponentially, and that's where the exponential comes from. What's left is to count the air. On a straight path slanting down at $\gamma$, by the time the body is down to height $h$ it has swept through $\rho(h)\,H/\sin\gamma$ kilograms of it per square meter (the derivation below does that integral). So the speed falls by a factor of $e$ for every $2\beta$ of air swept per square meter.

At the surface, $\rho H$ becomes $\rho_0 H$, the mass of the whole column, the 165 kg/m² we just found. You can check that another way: the density at the Martian surface is about $0.015\,\text{kg/m}^3$ and the scale height about 11 km, and $0.015 \times 11{,}000 = 165$. So the question at Mars comes down to how that column compares with $\beta$.

:::derivation[The ballistic entry from the drag equation]
Leave gravity out, and the only force on the body is drag: $m\,dv/dt = -\tfrac12\rho v^2 C_D A$, or with $\beta$, $dv/dt = -\rho v^2/(2\beta)$. We want speed against distance, not against time, so use $ds = v\,dt$ to trade one for the other, and then divide by $v$:

$$\frac{dv}{ds} = -\frac{\rho v}{2\beta} \quad\Longrightarrow\quad \frac{d(\ln v)}{ds} = -\frac{\rho}{2\beta}$$

On a straight descent at angle $\gamma$, each meter of path loses $\sin\gamma$ meters of height, so $ds = -dh/\sin\gamma$. And in an exponential atmosphere, $\rho = \rho_0 e^{-h/H}$, the air above any height adds up to $\int_h^\infty \rho\,dh' = \rho(h)\,H$. Now integrate from the top of the atmosphere, where $v = v_E$, down to height $h$:

$$\ln\frac{v}{v_E} = -\frac{1}{2\beta\sin\gamma}\int_h^\infty \rho\,dh' = -\frac{\rho(h)\,H}{2\beta\sin\gamma}$$

That's the result above. I've left out gravity and the curving of the path, so treat it as a trend and not as a trajectory.
:::

On the Earth the exponent at the ground is very large for any vehicle at all, and everything has slowed to its terminal speed long before it gets there. At Mars, with only $\rho_0 H \approx 165\,\text{kg/m}^2$ to work with, everything depends on $\beta$. Take a light body, $\beta \approx 100\,\text{kg/m}^2$, coming in at $\gamma = 15^\circ$. The exponent at the surface is $165/(2 \times 100 \times \sin 15^\circ) = 3.2$, and $e^{-3.2}$ is about 0.04, so the body reaches the surface at 4% of its entry speed. Now make it heavy, $\beta = 1{,}000\,\text{kg/m}^2$. The exponent is ten times smaller, 0.32, and the body reaches the surface at 73% of its entry speed, still moving at kilometers per second.

```problem
id: ballistic-surface-speed
level: 2
params:
  beta: {range: [100, 2000], step: 100}
  gam: {range: [10, 25], step: 1}
  vE: {range: [5.5, 7.0], step: 0.1}
derived:
  x: 165 / (2 * beta * sind(gam))
  v: vE * exp(-x)
prompt: |
  A ballistic body with $\beta = {{beta}}\,\text{kg/m}^2$ enters the Martian atmosphere at ${{vE}}\,\text{km/s}$, on a path ${{gam}}^\circ$ below the horizontal. Take the column of air above the surface as $\rho_0 H = 165\,\text{kg/m}^2$ and use the straight-line ballistic model. How fast is the body still going when it reaches the surface, in km/s?
answer: v
unit: km/s
hint: |
  Evaluate $v = v_E \exp\big(-\rho H/(2\beta\sin\gamma)\big)$ at the surface, where $\rho H$ is the full column mass.
solution: |
  At the surface the body has swept through the whole column, so the exponent is

  $$\frac{\rho_0 H}{2\beta\sin\gamma} = \frac{165}{2 \times {{beta}} \times \sin {{gam}}^\circ} = {{x:4}}$$

  and $v = {{vE}} \times e^{-{{x:4}}} \approx {{v:3}}\,\text{km/s}$. The model leaves out gravity and the curving of the path, so read it as a trend: the more mass a body carries per square meter of drag area, the less Mars's air can do for it.
```

## Heavy landers at Mars

Robotic landers get around this by staying light. They keep $\beta$ under about $150\,\text{kg/m}^2$, with a wide aeroshell around a light payload, and once the air has taken off most of their speed they open a parachute while still flying faster than sound.

:::think
Why can't a 100 t ship do the same? Take a lander with $\beta = m/(C_D A)$ that works, and make it $k$ times as long, with the same shape and the same average density. What's its ballistic coefficient now?

```formula
lhs: \beta_\text{new}
answer: k * beta
vars: [k, beta]
symbols: {beta: \beta}
catch:
  - answer: k^3 * beta
    say: That's what the mass does. The face it turns to the air has grown too.
  - answer: beta / k
    say: Which grows faster with size, the volume or the area?
  - answer: beta
    say: Same shape and same density, but the mass and the frontal area don't grow at the same rate.
```

---

The mass goes with the volume, so it's $k^3$ times as much. The frontal area goes with the square of the length, so it's $k^2$ times as much, and $C_D$ belongs to the shape and doesn't change. That leaves

$$\beta_\text{new} = \frac{k^3 m}{C_D\,k^2 A} = k\,\beta$$

So a big vehicle has a high $\beta$ just by being big. A ship the size of Starship falling belly first, with a couple of hundred metric tons spread over roughly $450\,\text{m}^2$, has a $\beta$ of several hundred kg/m², even with the broadest face it can be given.

A parachute doesn't rescue it either. Near the ground a falling body stops speeding up when drag balances its weight:

$$\tfrac12\rho v_t^2 C_D A = m g \quad\Longrightarrow\quad v_t = \sqrt{\frac{2\beta g}{\rho}}$$

So doubling the length raises the terminal speed by $\sqrt2$, and at Mars the terminal speed starts out far higher than at home. Compare the same $\beta$ on both planets. Mars has $g = 3.71\,\text{m/s}^2$ and, near the ground, $\rho \approx 0.015\,\text{kg/m}^3$, against $9.81$ and $1.225$ for the Earth, so

$$\frac{v_{t,\text{Mars}}}{v_{t,\text{Earth}}} = \sqrt{\frac{3.71/0.015}{9.81/1.225}} \approx 5.6$$

For a $\beta$ of several hundred kg/m², that's hundreds of meters per second near the ground, which is faster than sound. A parachute that could hold tens of metric tons at Mach 2 would be far beyond anything ever flown, and the largest Mars landings so far have put about one metric ton on the surface.
:::

So Mars is too thin to stop a heavy vehicle, which comes down into the low atmosphere still supersonic. Yet it's thick enough to heat it. At 5.6 km/s each kilogram of ship arrives with $\tfrac12 v^2 \approx 16\,\text{MJ}$ of kinetic energy, and most of that is shed as heat into the air ahead of it, so a [[heat-shield]] is still needed.

With drag and parachutes both falling short, heavy landers put three things together. The first is lift. A vehicle flying at an angle of attack has some [[lift-to-drag-ratio]], and it can use the lift to hold itself up longer in the thin upper air, where it sheds speed gently, instead of plunging into the thicker air below while it's still fast. The second is a very large drag face, which is why the ship comes in belly first. The third is [[supersonic-retropropulsion]]: lighting the engines while still supersonic and taking off the last several hundred meters per second on thrust, with the exhaust pushing forward through the shock layer in front of the vehicle. That last one has been done, though not at Mars. Falcon 9 first stages do exactly this on their entry burns, and their flight data has been studied as an analog for Mars. Starship is planned to enter belly first and finish with a landing burn, much as it does at the Earth, and nobody has flown that approach at Mars yet.

An orbiter has one more option, [[aerocapture]]. Instead of making a [[capture-burn]] with its engines, it makes a single deep pass through the atmosphere, sheds just enough speed to be caught into orbit, and climbs back out. That saves most of the $\Delta v$ of capture, but the ship has to hit a narrow corridor: too shallow and it doesn't slow down enough, too deep and it loses too much speed to climb back out. Aerocapture has been studied extensively, and as of late 2026 it hasn't been flown at any planet.

```problem
id: mars-terminal-velocity
level: 2
params:
  beta: {range: [100, 1500], step: 50}
  rho: {range: [0.012, 0.020], step: 0.001}
derived:
  vm: sqrt(2 * beta * 3.71 / rho)
  ve: sqrt(2 * beta * 9.81 / 1.225)
  ratio: vm / ve
prompt: |
  A vehicle with ballistic coefficient $\beta = {{beta}}\,\text{kg/m}^2$ is falling near the Martian surface, where $\rho = {{rho}}\,\text{kg/m}^3$ and $g = 3.71\,\text{m/s}^2$. What is its terminal speed, in m/s?
answer: vm
unit: m/s
hints:
  - At terminal speed drag balances weight. With $\beta = m/(C_D A)$ that gives $v_t = \sqrt{2\beta g/\rho}$.
solution: |
  Drag balances weight, and with the ballistic coefficient that gives

  $$v_t = \sqrt{\frac{2\beta g}{\rho}} = \sqrt{\frac{2 \times {{beta}} \times 3.71}{ {{rho}} }} = {{vm:3}}\,\text{m/s}$$

  The same body falling at sea level on the Earth would reach only ${{ve:3}}\,\text{m/s}$, so at Mars it falls ${{ratio:3}}$ times faster. The speed of sound on Mars is about 240 m/s, so a vehicle with $\beta$ much above $100\,\text{kg/m}^2$ is still supersonic near the ground, and the last of the braking has to be done with engines.
```

```problem
id: last-of-the-fall
level: 3
params:
  m: {range: [200, 260], step: 10}
  CA: {range: [600, 750], step: 50}
  a: {range: [6, 12], step: 1}
  ve: {choice: [3300, 3400, 3500]}
  g3: {choice: [30, 40, 50]}
derived:
  beta: 1000 * m / CA
  vt: sqrt(2 * beta * 3.71 / 0.015)
  dv: vt * (1 + 3.71 / a)
  mp: m * (1 - exp(-dv / ve))
  m2: m * (1 + g3 / 100)
  k: sqrt(1 + g3 / 100)
  dv2: dv * k
  mp2: m2 * (1 - exp(-dv2 / ve))
  more: mp2 - mp
  up: 100 * more / mp
prompt: |
  A heavy ship comes down through the Martian air belly first. Suppose that by the time it's near the ground it has settled to its terminal speed. Then it swings its tail down and lights its engines, and the propellant for that has to be on board, all the way from the Earth. We'll find how much it is.
steps:
  - ask: |
      The ship is falling straight down at $v_t$. The engines take its speed off at a steady rate $a$ until it's standing still at the ground. Tail down, it's a much narrower ship, so count on no help from the drag. How much $\Delta v$ have the engines used, in terms of $v_t$, $a$ and Mars's $g$?
    lhs: \Delta v
    answer: vt * (1 + g / a)
    vars: [vt, a, g]
    symbols: {vt: v_t}
    catch:
      - {answer: vt, say: "That's the speed they took off. What else were the engines doing for as long as the burn lasted?"}
      - {answer: vt * (1 - g / a), say: "That has gravity helping. Which way does it pull on a ship that's trying to stop?"}
      - {answer: g * vt / a, say: "That's the part that holds the ship up. It also has to stop."}
    hints:
      - To slow the ship at the rate $a$, how hard do the engines have to push on each kilogram?
      - The burn lasts a time $v_t/a$.
    solution: |
      Gravity is pulling the ship down at $g$ all the while, so to slow it at the rate $a$ the engines have to give it an acceleration $a + g$. The burn lasts until the speed is gone, a time $v_t/a$. So

      $$\Delta v = (a + g)\,\frac{v_t}{a} = v_t\left(1 + \frac{g}{a}\right)$$

      A hard stop costs less than a gentle one, as it does for [any landing](lesson:powered-descent).
  - ask: |
      The ship has a mass of ${{m}}\,\text{t}$ when the engines light, and its belly has $C_D A = {{CA}}\,\text{m}^2$. Near the ground $\rho = 0.015\,\text{kg/m}^3$ and $g = 3.71\,\text{m/s}^2$. It slows at $a = {{a}}\,\text{m/s}^2$, and its engines have $v_e = {{ve}}\,\text{m/s}$. How much propellant does the landing burn use?
    answer: mp
    unit: t
    tolerance: 0.03
    hints:
      - The terminal speed isn't given, but the mass and the drag area are.
      - With the $\Delta v$ in hand, what fraction of the ship is left at the end of the burn?
    solution: |
      The ballistic coefficient is ${{m}}\times10^3/{{CA}} \approx {{beta:.0f}}\,\text{kg/m}^2$, so the ship is falling at

      $$v_t = \sqrt{\frac{2\beta g}{\rho}} = \sqrt{\frac{2 \times {{beta:.0f}} \times 3.71}{0.015}} \approx {{vt:.0f}}\,\text{m/s}$$

      which is well above the speed of sound there. The burn takes $\Delta v = {{vt:.0f}} \times (1 + 3.71/{{a}}) \approx {{dv:.0f}}\,\text{m/s}$. The ship starts it at ${{m}}\,\text{t}$ and what's gone at the end is

      $$m_p = {{m}} \times \left(1 - e^{-{{dv:.0f}}/{{ve}} }\right) \approx {{mp:3}}\,\text{t}$$
  - ask: |
      The next version will weigh ${{g3}}\%$ more when its engines light, with the same belly and the same engines, slowing at the same rate. By how many metric tons does the landing propellant have to go up?
    answer: more
    unit: t
    tolerance: 0.06
    hints:
      - It isn't ${{g3}}\%$ more. What does the extra weight do to the speed the ship is falling at?
    solution: |
      There's ${{g3}}\%$ more ship to stop, and it's falling faster as well, because $v_t$ goes as $\sqrt{\beta}$. The $\Delta v$ goes up by a factor of $\sqrt{1.{{g3}} } \approx {{k:4}}$ to ${{dv2:.0f}}\,\text{m/s}$, and

      $$m_p = {{m2:.0f}} \times \left(1 - e^{-{{dv2:.0f}}/{{ve}} }\right) \approx {{mp2:3}}\,\text{t}$$

      That's ${{more:3}}\,\text{t}$ more, or ${{up:.0f}}\%$ more propellant for ${{g3}}\%$ more ship. On the Earth the same ship would be falling at less than a fifth of the speed, and the burn would be a small matter. At Mars it's a good part of what the ship could have carried as cargo. And this is the kind end of the range, since a ship this heavy may not have settled to its terminal speed by the time it has to light its engines.
```

## Making propellant on Mars

Why not just bring the propellant for the trip home? Because it's hundreds of metric tons, and every one of them would have to be landed on Mars, which is the very thing the last two sections were about. So the plan instead is [[in-situ-resource-utilization]]: making methane and oxygen on Mars, out of what's there. In fact methane and oxygen were chosen partly *because* they can be made there. The Martian air is 95% carbon dioxide, and there's water ice in the ground at many latitudes. NASA's MOXIE experiment, on the Perseverance rover, has already made small amounts of oxygen from Martian carbon dioxide. Making methane as well needs hydrogen, and that has to come from the water.

Two reactions do it. The [[sabatier-reaction]] combines carbon dioxide with hydrogen, over a nickel or ruthenium catalyst, to make methane and water. Electrolysis splits water, which supplies the hydrogen, and the oxygen with it:

$$\mathrm{CO_2 + 4H_2 \rightarrow CH_4 + 2H_2O}, \qquad \mathrm{2H_2O \rightarrow 2H_2 + O_2}$$

Count the molecules. Each methane needs four molecules of hydrogen, and they come from electrolyzing four molecules of water. But the Sabatier step gives two of those waters back, and they go around again, so the plant only has to dig up two new waters for each methane. The drawing shows the loop.

::figure[A propellant plant on Mars, for 1,000 t of methane and oxygen. Hydrogen goes round and round between electrolysis and the Sabatier reactor. What comes in is carbon dioxide, water and electric power, and what goes out is methane, oxygen and heat.]{src="figures/mars-mission-propellant-plant.svg" alt="A flow diagram. Carbon dioxide from the atmosphere, about 600 tons, flows into a Sabatier reactor. Water from ground ice, about 490 tons, flows into electrolysis, which is driven by electric power of about 230 kilowatts with no losses. Hydrogen flows up from electrolysis to the reactor and water flows back down from the reactor to electrolysis. The reactor releases heat and delivers about 217 tons of methane; electrolysis delivers about 870 tons of oxygen, of which about 783 tons are used."}

:::think
Add the two reactions so that the hydrogen cancels (you'll need the electrolysis twice). What's the net reaction, and what O/F does it make? And what's the *least* energy the plant could possibly need for each mole of methane?

---

Take one Sabatier step and two electrolyses, $\mathrm{CO_2 + 4H_2 \to CH_4 + 2H_2O}$ plus $2\times(\mathrm{2H_2O \to 2H_2 + O_2})$. The four hydrogens the Sabatier step uses are the four the electrolysis makes, so they cancel, and the two waters the Sabatier step makes cancel two of the four the electrolysis uses. What's left is

$$\mathrm{CO_2 + 2H_2O \rightarrow CH_4 + 2O_2}$$

and you may recognize it: it's methane burning, run backward. It makes two oxygen molecules, 64 g, for every 16 g of methane, an [[mixture-ratio|O/F]] of 4.0. A Raptor burns at 3.6, so there's a little oxygen to spare, and the surplus is breathable.

That backward combustion also sets the floor on the energy. The plant starts with carbon dioxide and water and ends with methane and oxygen, which are exactly the products and the reactants of burning methane, swapped. Energy is conserved between the same two states whatever route you take between them, so whatever burning the methane will give out later, the plant has to have put in first. That's methane's heat of combustion, about $890\,\text{kJ/mol}$, and it's the least the plant can possibly use.
:::

The real plant needs more than that, and it's worth seeing where the extra goes. The plant buys its energy at the electrolyzer, as electricity. Splitting a mole of liquid water takes 286 kJ of energy in all (285.8, to be exact). An ideal cell could take about 49 kJ of that as heat and only 237 kJ as electricity, but a practical cell supplies all of it electrically, and there are four moles of water to split for each mole of methane, so that's $4 \times 285.8 = 1{,}143\,\text{kJ}$. The Sabatier reactor then gives about 250 kJ per mole of methane back, but as heat, and the plant can't use that to drive the electrolysis. So the books balance, $1{,}143 - 250 \approx 890$, as they have to, and the plant pays 1,143 kJ of electricity for every mole of methane it makes.

```problem
id: thirsty-plant
level: 3
cases:
  - {leak: 1, verdict: "So the first group is right, and I'd be looking for a hydrogen leak today, because hydrogen and oxygen in the same plant are a fire waiting to start."}
  - {leak: 0, verdict: "So no hydrogen is getting out between the electrolyzer and the reactor. All of it arrives and is used, and the water that's missing went missing afterward, on its way back. I'd look at the condenser and its drain, and if the lost water has been freezing somewhere, there should be ice to find."}
params:
  ch: {range: [30, 60], step: 1}
  y: {range: [8, 18], step: 1}
  z: {range: [15, 40], step: 1}
derived:
  h2u: ch * 8.064 / 16.04
  h2m: if(leak > 0.5, h2u / (1 - y / 100), h2u)
  ox: round(h2m * 32 / 4.032, 1)
  back: ch * 36.03 / 16.04
  ret: if(leak > 0.5, back, back * (1 - z / 100))
  wat: round(h2m * 18.015 / 2.016 - ret, 1)
  plan: ch * 36.03 / 16.04
  pw: round(h2m * 1000 / 2.016 * 0.2858 / 0.7 / 86.4)
  h2calc: ox * 4.032 / 32
  lost: leak * (h2calc - h2u)
prompt: |
  A pilot plant is running on Mars. In it the electrolyzer splits water, the hydrogen goes to the Sabatier reactor, and the water the reactor makes is condensed and sent back to the electrolyzer. It's using more ice than it should. This is the record for one day.

  | Reading | One day |
  |:--|:--:|
  | Methane made | ${{ch}}\,\text{kg}$ |
  | Oxygen made | ${{ox:.1f}}\,\text{kg}$ |
  | Fresh water taken in | ${{wat:.1f}}\,\text{kg}$ |
  | Electrolyzer power | ${{pw}}\,\text{kW}$ |

  For that much methane the plant should have needed ${{plan:.0f}}\,\text{kg}$ of fresh water. One group thinks hydrogen is leaking out before it gets to the reactor. The other thinks the water from the reactor isn't all coming back. How many kilograms of hydrogen a day is the plant losing? Answer 0 if it isn't losing any. (Molar masses in g/mol: hydrogen 2.016, oxygen 32.00, water 18.02, methane 16.04. The reactor turns no hydrogen into anything but methane and water.)
answer: lost
unit: kg
abs: 0.35
hints:
  - Both faults make the plant thirsty, so the water can't tell them apart. Which reading would be different in the two cases?
  - The oxygen tells you how much hydrogen was made, and the methane tells you how much was used.
solution: |
  Lost hydrogen and lost water both have to be made up with fresh water, so the water meter can't settle it. The oxygen can. It's made in the same place as the hydrogen and at the same moment, one molecule for every two, so it's a record of how much hydrogen the electrolyzer made:

  $${{ox:.1f}} \times \frac{2 \times 2.016}{32.00} \approx {{h2calc:4}}\,\text{kg of hydrogen made}$$

  The methane is a record of how much hydrogen the reactor used, four molecules for each one of methane:

  $${{ch}} \times \frac{4 \times 2.016}{16.04} \approx {{h2u:4}}\,\text{kg of hydrogen used}$$

  The difference is ${{lost:.1f}}\,\text{kg}$ a day, to within the rounding of the readings. {{verdict}}

  There's a shorter way to see it. A healthy plant makes about 4 kg of oxygen for each kilogram of methane, whatever happens to its water, and only lost hydrogen can push that up.
```

## Power for the plant

Once we know the energy per mole, the power follows from two choices: how much propellant to make, and how long the plant has to make it.

:::example[Power for a return load]
Make 1,000 t of methane and oxygen at O/F 3.6 in one [[synodic-period]], 780 days, so that the plant can run from one launch window to the next. Count only the electrolysis, at the 1,143 kJ of electricity per mole of methane we just found, with no other losses. What average electrical power does the plant need, and how much carbon dioxide and water go in?

---

Power is energy over time and we have the time, so what we're after is the energy. The cost we worked out is for a mole of methane, so the job is to find how many moles of methane there are in the load.

First split the propellant. At O/F 3.6 there are 3.6 kg of oxygen for every kilogram of methane, so the methane is a fraction $1/(1 + 3.6)$ of the total: $1{,}000/4.6 = 217\,\text{t}$, and the other $783\,\text{t}$ is oxygen to be used.

The energy is counted per mole, so turn the methane into moles. Its molar mass is 16.04 g/mol, so $217{,}400\,\text{kg}/0.01604\,\text{kg/mol} = 1.355\times10^7\,\text{mol}$ of methane.

Each mole costs 1.143 MJ of electricity, so the energy is $1.355\times10^7 \times 1.143\,\text{MJ} = 1.55\times10^7\,\text{MJ} = 1.55\times10^{13}\,\text{J}$.

The plant has $780 \times 86{,}400 = 6.74\times10^7\,\text{s}$ to deliver it, so the average power is

$$P = \frac{1.55\times10^{13}\,\text{J}}{6.74\times10^7\,\text{s}} \approx 2.3\times10^5\,\text{W} = 230\,\text{kW}$$

Now the feedstock. Each mole of methane takes one $\mathrm{CO_2}$ (44 g) and, net, two $\mathrm{H_2O}$ (36 g). Multiply by the $1.355\times10^7$ moles and that's about $600\,\text{t}$ of carbon dioxide pulled out of the air and $490\,\text{t}$ of water mined from the ice. The oxygen made, two $\mathrm{O_2}$ per mole, comes to $870\,\text{t}$, so about $85\,\text{t}$ is left over after the 783 t the ship needs.

That's with no losses at all, and the real plant does worse in two ways. Electrolyzers are perhaps 60 to 80% efficient. And the plant has other work to do: it has to capture and compress the carbon dioxide, dig and melt the ice, and liquefy everything it makes and keep it cold. A realistic total is roughly half a megawatt to a megawatt of continuous power.
:::

That power is what sets the schedule for the propellant plant, and it isn't easy to come by. Sunlight weakens with the square of the distance from the Sun, so at Mars, 1.524 AU out, it's $1{,}361/1.524^2 \approx 590\,\text{W/m}^2$ ([space power](lesson:space-power)). A flat array lying on the ground doesn't get that all day, though. It collects in proportion to the cosine of the Sun's angle from overhead, and for an array at the equator, with the Sun passing straight overhead at noon, that angle swings steadily from $-90^\circ$ at sunrise to $+90^\circ$ at sunset.

:::think
So how much light does it get on average, over the whole day and night, if the sunlight arriving from overhead is $S$?

```formula
lhs: \bar S
answer: S / pi
vars: [S]
catch:
  - answer: 2 * S / pi
    say: That's the average while the Sun is up. The plant runs at night too.
  - answer: S / 2
    say: That would be a panel that turned to face the Sun all day. This one lies flat.
```

---

While the Sun is up, the angle runs evenly over half a turn, so the average of the cosine is

$$\frac{1}{\pi}\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta = \frac{2}{\pi}$$

and the Sun is up for half the time. At night the array gets nothing, so over the whole day the average is half of that, $\bar S = S/\pi$.
:::

That makes about 190 W/m² out of the 590. Some is lost in the dusty air, leaving perhaps 140 W/m² at the panels, and cells of 25% efficiency turn that into about 35 W of electricity per square meter. Half a megawatt then needs some 14,000 m² of array, a square about 120 m on a side, plus storage for the night. And global dust storms can cut the light for weeks. Fission reactors of tens of kilowatts each are in development as the alternative.

```problem
id: isru-power
level: 2
params:
  M: {range: [500, 1500], step: 100}
  days: {range: [400, 780], step: 20}
  eta: {range: [0.6, 0.8], step: 0.05}
derived:
  ch4: M * 1000 / 4.6
  mol: ch4 / 0.01604
  E: mol * 1.143e6 / eta
  P: E / (days * 86400) / 1000
  cht: M / 4.6
  Mkg: 1000 * M
  PW: 1000 * P
prompt: |
  A plant on Mars has to make ${{M}}\,\text{t}$ of methane and oxygen at O/F 3.6 in ${{days}}$ days. An electrolyzer with no losses, supplying all of the energy as electricity, needs $1.143\,\text{MJ}$ for each mole of methane made, and the real ones have an efficiency of ${{eta}}$. Ignoring every other load, what average electrical power does the plant need, in kW?
answer: P
unit: kW
hints:
  - Methane is $1/(1 + \text{O/F})$ of the propellant by mass, and its molar mass is $16.04\,\text{g/mol}$.
  - Divide the no-loss energy by the efficiency to get the real energy, then divide by the time in seconds.
solution: |
  First the methane: ${{M}}\,\text{t}/4.6 = {{cht:4}}\,\text{t}$, which in moles is ${{Mkg}}/(4.6 \times 0.01604) = {{mol:5}}\,\text{mol}$.

  The real electrolyzers have an efficiency of only ${{eta}}$, so the energy is ${{mol:5}} \times 1.143\times10^6\,\text{J}/{{eta}} \approx {{E:4}}\,\text{J}$.

  Spread that over the time in seconds:

  $$P = \frac{ {{E:4}} }{ {{days}} \times 86{,}400 } \approx {{PW:3}}\,\text{W} = {{P:3}}\,\text{kW}$$
```

```problem
id: isru-water
level: 2
params:
  M: {range: [400, 1400], step: 100}
  of: {range: [3.4, 3.8], step: 0.1}
derived:
  ch4: M / (1 + of)
  water: ch4 * 36.03 / 16.04
  co2: ch4 * 44.01 / 16.04
prompt: |
  To fill a ship with ${{M}}\,\text{t}$ of methane and oxygen at O/F ${{of}}$, how many metric tons of water ice have to be mined, net? (The net reaction is $\mathrm{CO_2 + 2H_2O \rightarrow CH_4 + 2O_2}$; the molar masses are $\mathrm{CH_4}$ 16.04 and $\mathrm{H_2O}$ 18.015 g/mol.)
answer: water
unit: t
hint: |
  Find the mass of methane first. Each mole of methane needs two moles of water.
solution: |
  The methane is ${{M}}/(1 + {{of}}) = {{ch4:4}}\,\text{t}$. Each mole of it (16.04 g) needs two moles of water (36.03 g), so the water is that mass scaled up by the ratio of the two:

  $$m_{\mathrm{H_2O}} = {{ch4:4}} \times \frac{36.03}{16.04} \approx {{water:3}}\,\text{t}$$

  The plant also takes ${{co2:3}}\,\text{t}$ of carbon dioxide out of the air. Of the two, the water is the hard part, because it has to be found, dug up and melted.
```

```problem
id: isru-array-area
level: 3
params:
  P: {range: [300, 1000], step: 50}
  eta: {range: [0.2, 0.3], step: 0.01}
  tau: {range: [0.6, 0.85], step: 0.05}
derived:
  S: 1361 / 1.524 ^ 2
  mean: S * tau / pi
  per: mean * eta
  A: P * 1000 / per
prompt: |
  A propellant plant on Mars needs ${{P}}\,\text{kW}$ on average. Flat solar arrays near the equator collect, averaged over a day, $1/\pi$ of the overhead sunlight, and the dusty atmosphere lets through a fraction ${{tau}}$ of it. With cells of efficiency ${{eta}}$, how many square meters of array does the plant need? (Mars is at 1.524 AU. Ignore the losses in storing energy for the night.)
answer: A
unit: m²
hints:
  - Sunlight at Mars is $1{,}361/1.524^2\,\text{W/m}^2$.
  - The average electrical output of a square meter is $S \times \tau/\pi \times \eta$.
solution: |
  Sunlight at Mars is weaker than at the Earth by the square of the distance, $S = 1{,}361/1.524^2 = {{S:3}}\,\text{W/m}^2$. Averaged over a day and through the air, that's

  $${{S:3}} \times \frac{ {{tau}} }{\pi} \approx {{mean:4}}\,\text{W/m}^2$$

  of light, which the cells turn into ${{per:4}}\,\text{W/m}^2$ of electricity. The area is then

  $$A = \frac{ {{P}}\times10^3 }{ {{per:4}} } \approx {{A:3}}\,\text{m}^2$$

  Thousands to tens of thousands of square meters, all of which has to be landed, unrolled and kept free of dust. That's one reason fission power keeps being studied for Mars.
```

```problem
id: plant-pays-for-itself
level: 3
params:
  al: {range: [100, 160], step: 10}
  q: {range: [35, 55], step: 5}
  M: {range: [800, 1200], step: 50}
  T: {range: [400, 500], step: 10}
derived:
  tp: al * q * 1000 / 86400
  secs: al * q / 1000
  mpl: M * tp / T
  T2: T + 780
  mpl2: M * tp / T2
  save: mpl - mpl2
  ratio: M / mpl
prompt: |
  A propellant plant has to be landed too, and so does whatever powers it. We can ask how long it takes to earn its passage.
steps:
  - ask: |
      The plant and its power supply together have a mass of $\alpha$ kilograms for each watt of power, and making one kilogram of propellant takes $q$ joules. How long must the plant run before it has made its own mass in propellant?
    lhs: t
    answer: alpha * q
    vars: {alpha: [0.05, 0.2], q: [2e7, 6e7]}
    symbols: {alpha: \alpha}
    catch:
      - {answer: q / alpha, say: "Try the units. Kilograms per watt and joules per kilogram have to combine into seconds."}
      - {answer: alpha / q, say: "Try the units. Kilograms per watt and joules per kilogram have to combine into seconds."}
    hints:
      - Suppose the plant runs on a power $P$. What does it weigh, and how many kilograms a second does it make?
    solution: |
      Give the plant a power $P$. It weighs $\alpha P$, and it makes $P/q$ kilograms of propellant a second. The time to make its own mass is one divided by the other, and the power cancels:

      $$t = \frac{\alpha P}{P/q} = \alpha\,q$$

      So a big plant and a small one pay for themselves equally fast.
  - ask: |
      Take $\alpha = {{al}}\,\text{kg}$ for each kilowatt and $q = {{q}}\,\text{MJ}$ for each kilogram, which covers the digging, the electrolysis and the liquefying. How many days is that?
    answer: tp
    unit: days
    solution: |
      A kilowatt is a thousand watts, so $\alpha = {{al}}/1{,}000\,\text{kg/W}$ and

      $$t = \frac{ {{al}} }{1{,}000} \times {{q}}\times10^6 = {{secs}}\times10^6\,\text{s}$$

      At $86{,}400$ seconds a day that's about ${{tp:3}}$ days.
  - ask: |
      The ship home needs ${{M}}\,\text{t}$ of propellant. The plant arrives with the crew and has ${{T}}$ days to make it. What's the smallest mass of plant and power supply that will do, in metric tons?
    answer: mpl
    unit: t
    tolerance: 0.03
    hints:
      - In ${{T}}$ days, how many times its own mass does the plant make?
    solution: |
      In ${{T}}$ days it makes its own mass ${{T}}/{{tp:3}}$ times over. So it has to weigh

      $${{M}} \times \frac{ {{tp:4}} }{ {{T}} } \approx {{mpl:3}}\,\text{t}$$

      Landing the propellant instead would have meant ${{M}}\,\text{t}$, which is ${{ratio:2}}$ times as much.
  - ask: |
      Suppose the plant is sent one launch window earlier, 780 days before the crew, lands without anybody aboard and starts work by itself. How many metric tons less would have to be landed?
    answer: save
    unit: t
    tolerance: 0.04
    hints:
      - The load is the same and the time isn't.
    solution: |
      Now it has ${{T}} + 780 = {{T2}}$ days for the same load, so it can be smaller:

      $${{M}} \times \frac{ {{tp:4}} }{ {{T2}} } \approx {{mpl2:3}}\,\text{t}$$

      That's ${{save:3}}\,\text{t}$ less to land. I'd want to send it early even if it saved nothing, because it will have been making propellant for well over a year by the day the crew have to decide whether to leave the Earth. What it costs is a window, and a plant that has to run for two years with nobody there to fix it.
```

## What sets the schedule

Engineers call the item that sets a program's schedule its "long pole": the thing that will take longest to make ready, however hard everyone works on everything else. For a crewed Mars mission most lists have the same few items on them.

The first is life support, for about 2.7 years. Once trans-Mars injection is done there's no resupply and no early return, because the next way home is the next window. So the air and the water have to be recycled almost completely, and the machines that do it have to keep working for years, with spares the crew can fit themselves.

Then there's radiation. The Curiosity rover carried an instrument that measured the dose during its cruise to Mars and on the surface, and those measurements suggest that a conjunction-class trip would give a dose of order one sievert. That's comparable to, or above, the career limits that space agencies use. Shielding against galactic cosmic rays is heavy and only partly effective.

Two more have to be proven before any crew sets out. One is power on the surface, at the scale of the propellant plant above, landed and running. The other is EDL at tens of metric tons, with supersonic retropropulsion, onto unprepared ground that the engines will blast apart on the way down.

And the last is reliability, over a long chain of events. Each ship needs a campaign of tanker flights to fill it ([the last lesson](lesson:orbital-refilling)), then a landing, a stay on the surface, and a launch on propellant made on the spot. Every step has to work, and many of them have no backup.

Plans for when ships, and then crews, might go have moved repeatedly, so I'd read any date you see as a goal rather than a forecast.

```problem
id: storm-before-the-window
level: 3
params:
  A: {range: [700, 900], step: 50}
  H: {range: [80, 120], step: 10}
  f: {choice: [4, 5, 6, 7, 8]}
  s: {range: [40, 90], step: 5}
  D: {range: [200, 260], step: 10}
  M0: {range: [700, 920], step: 10}
  q: {range: [36, 48], step: 2}
derived:
  net: A - H
  rate: net * 86.4 / (q * 1000)
  dim: A * f / 100
  short: H - dim
  burn: short * 86.4 / (4.5 * 1000)
  after: D - s
  made: rate * after
  used: burn * s
  end: M0 + made - used
  ans: end - 1000
  naive: M0 + rate * D - 1000
require: abs(ans) > 20 && short > 10
prompt: |
  The crew leave Mars in ${{D}}$ days, and the ship must have $1{,}000\,\text{t}$ of methane and oxygen aboard. The tanks hold ${{M0}}\,\text{t}$ this morning. The solar arrays average ${{A}}\,\text{kW}$ over a clear day. The base uses ${{H}}\,\text{kW}$ of it, day and night, and everything else goes to the propellant plant, which needs ${{q}}\,\text{MJ}$ for each kilogram.

  A dust storm has just closed in. The forecast is that it'll last ${{s}}$ days and that the arrays will give ${{f}}\%$ of their clear-sky power until it's over. The plant will be shut down. If the base runs short it can burn propellant from the ship's tanks in a generator, which gives $4.5\,\text{MJ}$ of electricity for each kilogram.

  How will the ship stand on departure day? Give the number of metric tons above the load it needs, negative if it's short.
answer: ans
unit: t
abs: 6
hints:
  - The storm costs propellant in two ways.
  - During the storm, how much power is the base missing, and how many kilograms a day does the generator burn to supply it?
solution: |
  Take the storm first. The arrays give ${{f}}\%$ of ${{A}}$, or ${{dim}}\,\text{kW}$, and the base wants ${{H}}$, so the generator has to supply ${{short}}\,\text{kW}$. In a day that's ${{short}} \times 86.4\,\text{MJ}$, which burns

  $$\frac{ {{short}} \times 86.4 }{4.5 \times 1{,}000} \approx {{burn:3}}\,\text{t a day}$$

  and in ${{s}}$ days about ${{used:3}}\,\text{t}$ goes out of the tanks.

  When the sky clears, the plant gets ${{A}} - {{H}} = {{net}}\,\text{kW}$ again and makes

  $$\frac{ {{net}} \times 86.4 }{ {{q}} \times 1{,}000 } \approx {{rate:4}}\,\text{t a day}$$

  for the ${{after}}$ days that are left, about ${{made:3}}\,\text{t}$. On departure day the tanks hold ${{M0}} - {{used:3}} + {{made:3}} \approx {{end:.0f}}\,\text{t}$. Take off the $1{,}000\,\text{t}$ the ship needs and that's ${{ans:.0f}}\,\text{t}$.

  Without the storm it would have been ${{naive:.0f}}$. If the number you got is negative, the crew would want to know today, while there's still something to turn off, because the next chance to leave is 26 months away.
```

```problem
id: long-poles
type: self
level: 3
prompt: |
  You're reviewing a plan for a crewed Mars mission that uses refilled ships, direct entry and propellant made on Mars. The plan has the crew going at the very next launch window. Pick the two long poles you think will be hardest to deal with. For each one say what would have to be demonstrated and at what size (give a number), and whether that can be done without a crew. Then say how many windows you'd want before a crew goes.
rubric:
  - Names two credible long poles (e.g. surface power and the propellant plant, heavy EDL, life support, radiation, refilling)
  - For each, proposes a concrete demonstration (e.g. uncrewed landings at a window, a pilot plant producing propellant, long-duration life-support tests)
  - Recognizes which can be settled by uncrewed precursors (EDL, the propellant plant, power) and which need human data (life support over years, radiation health effects)
  - Gives each demonstration a size, such as tens of metric tons landed, or hundreds of kilowatts running for a year
  - Ties the schedule to the 26-month window cadence, and comes out with a number of windows
solution: |
  A strong answer might pick **surface power and propellant production** and **heavy EDL**. Both can be demonstrated without a crew. Uncrewed ships landed at an early window prove entry and supersonic retropropulsion at full scale, which means something like 100 t on the ground, when about one metric ton is the most anyone has landed so far. They can carry down a pilot plant and its power system. That plant then has to make propellant at a meaningful rate, a ton or two a day on several hundred kilowatts, before any crew commits to depending on it.

  The other natural pick is **life support and crew health over 2.7 years**. Part of that can be settled on the Earth and in low orbit, where closed-loop systems have run for years on a space station. But radiation and the effects of a long mission on the body need human data, or else a risk that's knowingly accepted.

  Then the windows set the pace. They come every 26 months, so each demonstration costs a window, and a plan that needs three uncrewed successes in a row before a crew flies is at least six years long. That's the main reason Mars schedules slip.
```

:::recap
- Outbound: TMI ≈ 3.6 km/s, 259 days, windows every 26 months. A conjunction-class trip waits ≈ 454 days on Mars and takes ≈ 2.7 years. Arrival and ascent speeds both come from $v^2 = v_\infty^2 + 2\mu/r$.
- A faster transit costs little at departure (the Oberth effect) but raises the arrival speed sharply, so it's paid for at entry.
- Mars's air column, $p/g$, is under 2% of Earth's, and a ballistic body's speed falls by a factor $e$ for every $2\beta$ of air swept per square meter. Heavy vehicles ($\beta \propto$ size) reach the low atmosphere supersonic, so they need lift, a large drag face and supersonic retropropulsion.
- The return propellant is made on Mars: net $\mathrm{CO_2 + 2H_2O \to CH_4 + 2O_2}$, which needs at least the methane's heat of combustion. For 1,000 t in one synodic period that's ≈ 230 kW with no losses, more like 0.5 to 1 MW in practice.
- The long poles are power, EDL at scale, life support and radiation, and the reliability of a long chain of critical events.
:::
