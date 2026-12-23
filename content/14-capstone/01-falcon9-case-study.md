---
id: falcon9-case-study
title: "Case Study: Falcon 9 by the Numbers"
summary: We rebuild the performance of a flown, partly reusable launch vehicle from a dozen public figures, and
  find where the simple model and the published numbers disagree.
minutes: 100
prereqs:
  - booster-recovery
  - vehicle-loads
  - probability-noise
exercises:
  - staging
  - rocket-equation
  - booster-recovery
  - delta-v-budgets
  - probability-noise
objectives:
  - Compute each stage's Δv from mass and $I_{sp}$ data, and find the payload the vehicle can take to an orbit it wasn't calibrated on
  - Compute thrust-to-weight, burn times and acceleration limits, and say what a limit costs in payload
  - Estimate the payload cost of recovery, and work out how much of the published difference is still unexplained
  - Price a change to either stage in metric tons of payload, and decide what to promise when the inputs are uncertain
practice:
  - finish-the-harder-orbit
  - payload-from-ratio
  - one-upgrade-only
  - gentle-ride
  - second-engine-upstairs
  - close-the-books
  - what-to-promise
terms:
  - expendable-launch
  - reusable-launch
  - payload-to-orbit
  - performance-margin
notes: "Uses the course's Falcon 9 reference numbers (AUTHORING.md §9) throughout. The booster-recovery lesson
  already back-solves the implied reserve (~40 t) from the published payloads; this lesson goes forward instead
  (reserve from recovery Δv gives ~2–3 t of payload) and makes the gap with the published 5.3 t the teaching point.
  Widget falcon9-dv-workbook (built for this lesson). Calibration line: ideal Δv 9,244 m/s from the 22.8 t
  expendable figure with stage-1 average Isp 300 s. Sensitivities: ≈ 0.85 t payload per 100 m/s; ≈ 0.11 t per
  second of stage-1 Isp; ≈ 0.13 to 0.16 t per metric ton at staging (the average falls as the reserve grows). The text derives the first two from the derivative
  of the rocket equation (0.87 t and 0.11 t at the calibration point)."
---

A launch vehicle's payload user's guide runs to a hundred pages, but most of what decides how much the vehicle can lift fits in a table this size. Here's Falcon 9:

| | Stage 1 | Stage 2 |
|---|:--:|:--:|
| Propellant (t) | 411 | 107.5 |
| Dry mass (t) | 25.6 | 4.0 |
| Thrust (kN) | 7,607 sea level / 8,226 vacuum | 981 |
| $I_{sp}$ (s) | 282 sea level / 311 vacuum | 348 |

That's ten numbers: two loads of propellant, two dry masses, the thrusts and the specific impulses. Put them into the [[rocket-equation|rocket equation]] and how much of the rocket's real performance comes out? I'd guess most of it, and here we can actually check, because two answers have been published. With its first stage thrown away, as an [[expendable-launch]], Falcon 9 puts about 22.8 t into low orbit. With the first stage coming back to land on a ship at sea, as a [[reusable-launch]], it puts about 17.5 t.

I should warn you of two things before we start. All of the figures in the table are approximate public ones, and we'll find that they don't quite agree with each other. And one of our answers is going to come out at less than half of what the published payloads say it should be. Working out why is the last part of the lesson, and I think the most useful part.

## The Δv stack

A rocket's [[payload-to-orbit]] is whatever mass can still ride on top once the rocket equation has been satisfied for both stages at once. Each stage has to deliver its share of the speed while carrying everything above it, so the place to start is the top, where there's least above. The upper stage carries the payload through the whole of its burn, so its mass ratio is what settles how much payload it can take. Then we do what we did in [staging](lesson:staging), and treat the whole loaded upper stage, propellant, structure and payload together, as the payload of stage 1.

Each stage obeys the [[rocket-equation|rocket equation]], which we derived in [its own lesson](lesson:rocket-equation), with the exhaust velocity taken from the specific impulse as in [specific impulse](lesson:specific-impulse):

$$\Delta v = v_e \ln\frac{m_0}{m_f}, \qquad v_e = I_{sp}\,g_0$$

Here $m_0$ is the stage's mass when it lights and $m_f$ its mass when it burns out. Add up the [[delta-v]] of the two stages and you have the ideal Δv of the whole rocket, "ideal" because the equation knows nothing about gravity or air.

There's one choice to make before the numbers go in. The upper stage runs only in near vacuum, so its 348 s is the figure to use. The first stage is awkward, because it lights at sea level, where its engines give $I_{sp} = 282\,\text{s}$, and climbs into near vacuum, where they give $311\,\text{s}$, and the rocket equation wants one number. The air thins quickly as the rocket climbs, so most of the burn happens high up, where the engines are close to their vacuum figure. I'll take a single time-averaged $I_{sp} \approx 300\,\text{s}$, which is $v_e = 2{,}942\,\text{m/s}$, as a fair compromise. It's an assumption, though, and we'll see that the answer is uncomfortably sensitive to it.

The figure draws the masses at the start and end of each burn, to scale.

::figure[Falcon 9 with a 22.8 t payload, heights proportional to mass. The same payload is a small part of the first stage's burnout mass and nearly all of the second stage's, which is why it weighs so differently on the two stages.]{src="figures/falcon9-case-study-mass-stack.svg" alt="Four bars with heights proportional to mass. Stage 1 at ignition, 570.9 t: 25.6 t dry, 411 t propellant, the 111.5 t second stage and the 22.8 t payload. Stage 1 at burnout, 159.9 t, in which the payload is 14 percent. Stage 2 at ignition, 134.3 t. Stage 2 at burnout, 26.8 t, in which the payload is 85 percent. The mass ratios are 3.57 and 5.01, giving about 3,744 and 5,500 m/s."}

:::example[Falcon 9, expendable, 22.8 t]
Find the ideal Δv of each stage with a 22.8 t payload. Use $v_e = 348 \times 9.807 = 3{,}413\,\text{m/s}$ for stage 2 and $2{,}942\,\text{m/s}$ for stage 1.

---

Start at the top. When it lights, stage 2 carries its propellant, its own dry mass and the payload, and when it burns out only the last two are left:

$$m_0 = 107.5 + 4.0 + 22.8 = 134.3\,\text{t}, \qquad m_f = 4.0 + 22.8 = 26.8\,\text{t}$$

That's a mass ratio of almost exactly 5, and the logarithm of 5 is about 1.6:

$$\Delta v_2 = 3{,}413 \ln\frac{134.3}{26.8} = 3{,}413 \times 1.6117 \approx 5{,}500\,\text{m/s}$$

Now stage 1. Its payload is the whole 134.3 t upper stage, fueled and carrying the satellite, so that goes into both of its masses:

$$m_0 = 411 + 25.6 + 134.3 = 570.9\,\text{t}, \qquad m_f = 25.6 + 134.3 = 159.9\,\text{t}$$

$$\Delta v_1 = 2{,}942 \ln\frac{570.9}{159.9} = 2{,}942 \times 1.2727 = 3{,}744\,\text{m/s}$$

Together that's $9{,}244\,\text{m/s}$ of ideal Δv. How does it compare with what an orbit really costs? The [Δv budgets](lesson:delta-v-budgets) lesson put a 400 km orbit at about $9.4\,\text{km/s}$, losses included, and payload figures are usually quoted for a somewhat lower reference orbit, which costs a little less. So the two agree to within about 2%.
:::

That's encouraging, but it's partly luck. We can't predict Falcon 9's payload from first principles to better than a few metric tons, because we don't know its gravity and drag losses to better than a couple of hundred m/s. What we can do is **calibrate**. We accept $9{,}244\,\text{m/s}$ as what this orbit costs this rocket, whatever the losses inside it are, and then ask how the payload changes when something else changes. That's how performance engineers use a model of this kind, and it's how we'll use it for the rest of the lesson. The workbook below does the bookkeeping, with the 9,244 m/s drawn as a line.

::widget{name="falcon9-dv-workbook"}

:::think
In the workbook, drop the payload from 22.8 t to 17.5 t. Which stage's Δv goes up more, and why? Guess before you move the slider.

---

Stage 2's, by far. It rises from 5,500 to about 6,115 m/s, while stage 1's rises only from 3,744 to about 3,816 m/s. The payload is 85% of what the upper stage has left at burnout, but only 14% of what the first stage has left, because the whole loaded upper stage is sitting in that $m_f$ too. So payload mass is expensive on the upper stage and cheap on the booster, which is the same lopsidedness that made recovery affordable in [booster recovery](lesson:booster-recovery).
:::

```problem
id: stage2-dv
level: 1
quick: true
params:
  P: {range: [5, 25], step: 0.5}
derived:
  m0: 107.5 + 4 + P
  mf: 4 + P
  ratio: m0 / mf
  lnr: ln(ratio)
  dv: 3413 * ln(ratio)
prompts:
  - |
    Falcon 9's second stage carries $107.5\,\text{t}$ of propellant and has a dry mass of $4.0\,\text{t}$. Its vacuum exhaust velocity is $3{,}413\,\text{m/s}$. What ideal $\Delta v$ does it give a payload of ${{P}}\,\text{t}$?
  - |
    With a payload of ${{P}}\,\text{t}$ on top, what $\Delta v$ can the Falcon 9 upper stage deliver? (Propellant $107.5\,\text{t}$, dry mass $4.0\,\text{t}$, $v_e = 3{,}413\,\text{m/s}$.)
answer: dv
unit: m/s
hint: The payload rides along for the whole burn, so it's in both $m_0$ and $m_f$.
solution: |
  The payload rides along for the whole burn, so it's in the mass at ignition and the mass at burnout alike: $m_0 = 107.5 + 4.0 + {{P}} = {{m0}}\,\text{t}$ and $m_f = 4.0 + {{P}} = {{mf}}\,\text{t}$. Then the rocket equation gives

  $$\Delta v_2 = 3{,}413 \ln\frac{ {{m0}} }{ {{mf}} } = 3{,}413 \times {{lnr:5}} \approx {{dv}}\,\text{m/s}$$

  Set that beside the 5,500 m/s the stage gives the 22.8 t expendable payload. The payload is most of what this stage has left at burnout, so its Δv swings a long way with the payload, and a lighter one lets the stage do much more.
```

```problem
id: stage1-dv
level: 2
params:
  P: {range: [10, 24], step: 0.5}
  isp: {range: [290, 310], step: 2}
derived:
  m2: 111.5 + P
  m0: 411 + 25.6 + m2
  mf: 25.6 + m2
  ve: isp * g0
  dv: ve * ln(m0 / mf)
prompt: |
  Falcon 9's first stage holds $411\,\text{t}$ of propellant and has a dry mass of $25.6\,\text{t}$. Above it sits the second stage ($107.5\,\text{t}$ propellant, $4.0\,\text{t}$ dry) with a payload of ${{P}}\,\text{t}$. Taking an average first-stage $I_{sp}$ of ${{isp}}\,\text{s}$ and no recovery reserve, what ideal $\Delta v$ does the first stage deliver?
answer: dv
unit: m/s
hints:
  - The first stage's payload is the whole loaded upper stage, $111.5\,\text{t}$ plus the payload.
  - $v_e = I_{sp}\,g_0$.
solution: |
  The first stage's payload is everything above it, the upper stage with its own payload: $111.5 + {{P}} = {{m2}}\,\text{t}$.

  That rides in both of the first stage's masses, $m_0 = 411 + 25.6 + {{m2}} = {{m0}}\,\text{t}$ at liftoff and $m_f = 25.6 + {{m2}} = {{mf}}\,\text{t}$ at burnout. Turn the $I_{sp}$ into an exhaust velocity and use the rocket equation:

  $$\Delta v_1 = {{isp}} \times 9.807 \times \ln\frac{ {{m0}} }{ {{mf}} } \approx {{ve:5}} \times \ln\frac{ {{m0}} }{ {{mf}} } \approx {{dv}}\,\text{m/s}$$

  Notice that the booster supplies less than half of the ideal Δv, although it burns almost four times as much propellant as the upper stage.
```

## What a metric ton is worth

Payload is expensive on the upper stage and cheap on the booster, and we can say exactly how expensive, straight from the rocket equation. Suppose we add a small payload mass $\delta P$. It rides through both burns, so for each stage it's added to $m_0$ and to $m_f$ alike, and the stage's Δv changes by the new value minus the old:

$$\delta(\Delta v) = v_e\left[\ln(m_0 + \delta P) - \ln(m_f + \delta P)\right] - v_e\left[\ln m_0 - \ln m_f\right]$$

Pair each new logarithm with the old one it came from, so that each difference becomes the logarithm of a ratio:

$$\delta(\Delta v) = v_e\left[\ln\frac{m_0 + \delta P}{m_0} - \ln\frac{m_f + \delta P}{m_f}\right] = v_e\left[\ln\!\left(1 + \frac{\delta P}{m_0}\right) - \ln\!\left(1 + \frac{\delta P}{m_f}\right)\right]$$

Both are logarithms of something just above one, and for small $x$, $\ln(1 + x) \approx x$:

$$\delta(\Delta v) \approx v_e\left(\frac{\delta P}{m_0} - \frac{\delta P}{m_f}\right) = -v_e\,\delta P\left(\frac{1}{m_f} - \frac{1}{m_0}\right)$$

The minus sign says that payload costs Δv, as it should. And $m_f$ is the smaller mass, so $1/m_f$ is the bigger term: the burnout mass dominates, and a kilogram of payload costs most on the stage where it's the largest share of what's left at the end.

Now the numbers from the example. With the masses in metric tons, each bracket gives the Δv lost per metric ton of payload:

$$
\begin{aligned}
\text{stage 2:}\quad & 3{,}413\left(\frac{1}{26.8} - \frac{1}{134.3}\right) = 102\,\text{m/s} \\[4pt]
\text{stage 1:}\quad & 2{,}942\left(\frac{1}{159.9} - \frac{1}{570.9}\right) = 13\,\text{m/s}
\end{aligned}
$$

So a metric ton of payload costs about 115 m/s of ideal Δv, almost all of it on the upper stage. Turn that around and 100 m/s of ideal Δv is worth about $100/115 = 0.87\,\text{t}$ of payload. The workbook solves the full equations instead of the linear approximation, and there you gain 100 m/s of margin by taking 0.85 t off the payload, so the approximation is a good one.

We'll need the price of a metric ton again and again, so let's call it $k$. It's 115 m/s here, and it lets us put a price in payload on anything at all, as long as we can say what the change does to the Δv. Take the number I was least sure of, the first stage's average $I_{sp}$.

:::think
The first stage burns from $m_0$ down to $m_f$, and a metric ton of payload costs $k$ meters per second. How much payload is one more second of first-stage $I_{sp}$ worth?

```formula
lhs: \text{payload per second}
answer: g0 * ln(m0 / mf) / k
vars: [g0, m0, mf, k]
symbols: {mf: m_f}
catch:
  - answer: g0 * ln(m0 / mf)
    say: That's what the second is worth in meters per second. What does that buy, in payload?
  - answer: k * g0 * ln(m0 / mf)
    say: Check the units. You have meters per second to spend, and k is the price of a ton in meters per second.
  - answer: g0 / k
    say: One second more adds g₀ to the exhaust velocity. What does the stage do with a higher exhaust velocity?
```

---

The $I_{sp}$ sits out in front of everything in the stage's Δv,

$$\Delta v_1 = I_{sp}\,g_0 \ln\frac{m_0}{m_f}$$

so one more second adds $g_0\ln(m_0/m_f)$. Every $k$ of that pays for a metric ton:

$$\text{payload per second} = \frac{g_0}{k}\ln\frac{m_0}{m_f}$$

With our numbers a second is worth $9.807 \times \ln(570.9/159.9) = 9.807 \times 1.273 = 12.5\,\text{m/s}$, and at 115 m/s per metric ton that's about 0.11 t of payload.
:::

Now remember that 300 s was my judgment, not a measurement. Shift the average to 295 s, which is just as easy to defend, and the predicted payload drops by more than half a metric ton. Five seconds is under 2% of the $I_{sp}$. But the payload is a small difference between large numbers, and so it moves with every small error in them.

```problem
id: payload-from-ratio
type: expression
level: 2
vars: {mp: [50, 2000], md: [2, 200], R: [3, 8]}
prompt: |
  An upper stage has a propellant load $m_p$ and a dry mass $m_d$. The $\Delta v$ it has to deliver fixes the mass ratio $R$ it must reach, from ignition to burnout. What's the largest payload $P$ it can carry?
lhs: P
symbols: {mp: m_p, md: m_d}
catch:
  - {answer: mp / (R - 1), say: "That's everything left at burnout. Part of it is the stage."}
  - {answer: mp / R - md, say: "The mass ratio compares the whole mass at ignition with the mass at burnout. The propellant is the difference between those two."}
  - {answer: mp / (R - 1) + md, say: "Check the sign of the dry mass. Does a heavier stage carry more?"}
answer: mp / (R - 1) - md
answerTex: \frac{m_p}{R - 1} - m_d
hint: Write $R = (m_p + m_d + P)/(m_d + P)$ and solve for $P$.
solution: |
  Start from what the mass ratio is: the mass at ignition, propellant plus dry mass plus payload, over the mass at burnout, dry mass plus payload. Multiply both sides by $(m_d + P)$. The right-hand side is then $m_p$ plus that same $(m_d + P)$, so move it across to the left:

  $$R = \frac{m_p + m_d + P}{m_d + P} \;\Rightarrow\; R\,(m_d + P) = m_p + (m_d + P) \;\Rightarrow\; (R - 1)(m_d + P) = m_p$$

  Divide by $(R - 1)$ and take away $m_d$:

  $$P = \frac{m_p}{R - 1} - m_d$$

  Two things can be read straight off this. The payload falls one for one with dry mass, so a kilogram of upper-stage structure is a kilogram of payload. And as $R$ climbs, $m_p/(R-1)$ shrinks quickly, so a demanding Δv squeezes the payload toward zero. Both come back in [the Starship architecture](lesson:starship-architecture).
```

```problem
id: finish-the-harder-orbit
level: 2
params:
  x: {range: [850, 1250], step: 25}
derived:
  need: 9244 + x
  g1: round(22.8 - x / 115, 1)
  a1: 3413 * ln((111.5 + g1) / (4 + g1))
  b1: 2942 * ln((548.1 + g1) / (137.1 + g1))
  t1: a1 + b1
  over: t1 - need
  mf2: 4 + g1
  m02: 111.5 + g1
  mf1: 137.1 + g1
  m01: 548.1 + g1
  k: 3413 * (1 / mf2 - 1 / m02) + 2942 * (1 / mf1 - 1 / m01)
  more: over / k
  g2: g1 + more
  g3: g2 + (3413 * ln((111.5 + g2) / (4 + g2)) + 2942 * ln((548.1 + g2) / (137.1 + g2)) - need) / (3413 * (1 / (4 + g2) - 1 / (111.5 + g2)) + 2942 * (1 / (137.1 + g2) - 1 / (548.1 + g2)))
  g4: g3 + (3413 * ln((111.5 + g3) / (4 + g3)) + 2942 * ln((548.1 + g3) / (137.1 + g3)) - need) / (3413 * (1 / (4 + g3) - 1 / (111.5 + g3)) + 2942 * (1 / (137.1 + g3) - 1 / (548.1 + g3)))
prompt: |
  This one is half done, and you finish it.

  A customer wants a higher orbit, one that costs ${{x}}\,\text{m/s}$ more ideal Δv than the $9{,}244\,\text{m/s}$ we calibrated on. What's the heaviest payload an expendable Falcon 9 can take there? The payload is inside both logarithms, so there's no formula for it. We guess, look, and correct.

  (The second stage holds $107.5\,\text{t}$ of propellant and weighs $4.0\,\text{t}$ empty, with $v_e = 3{,}413\,\text{m/s}$. The first holds $411\,\text{t}$ and weighs $25.6\,\text{t}$ empty, with an average $v_e$ of $2{,}942\,\text{m/s}$.)

  **First,** a guess. At 22.8 t a metric ton of payload costs $115\,\text{m/s}$, so take off ${{x}}/115$ metric tons and try ${{g1}}\,\text{t}$.

  **Second,** put the guess into the full equations. The second stage gives ${{a1}}\,\text{m/s}$ and the first ${{b1}}\,\text{m/s}$, which makes ${{t1:5}}\,\text{m/s}$ against the ${{need}}\,\text{m/s}$ we need. So we took off too much.

  **Third,** put some of it back. What payload would you quote?
answer: g4
unit: t
tolerance: 0.015
hints:
  - There's some Δv left over. What does a metric ton cost now?
  - The price of a ton was worked out for masses that go with 22.8 t. Work it out again for the payload in the guess, $v_e(1/m_f - 1/m_0)$ for each stage.
solution: |
  There are ${{t1:5}} - {{need}} \approx {{over:3}}\,\text{m/s}$ to spare, and we want to turn them into payload. At the old price of 115 m/s that would be too generous, because the upper stage now ends its burn lighter, and a ton is a larger share of what's left. So get the price again, at the guess:

  $$3{,}413\left(\frac{1}{ {{mf2}} } - \frac{1}{ {{m02}} }\right) + 2{,}942\left(\frac{1}{ {{mf1}} } - \frac{1}{ {{m01}} }\right) \approx {{k:3}}\,\text{m/s per metric ton}$$

  That buys back ${{over:3}}/{{k:3}} \approx {{more:.2f}}\,\text{t}$, for a payload of about ${{g2:.2f}}\,\text{t}$. Going around once more moves it only to ${{g4:.2f}}\,\text{t}$, and our inputs aren't good enough to care about that.

  This is Newton's method, done by hand. The first guess alone would have left ${{more:.1f}}\,\text{t}$ of somebody's satellite on the ground.
```

```problem
id: one-upgrade-only
level: 3
params:
  s: {range: [3, 9], step: 1}
  y: {range: [100, 400], step: 20}
  z: {range: [14, 30], step: 1}
  w: {range: [0.6, 1.8], step: 0.1}
  L: {range: [10, 40], step: 5}
derived:
  k: 3413 * (1 / 26.8 - 1 / 134.3) + 2942 * (1 / 159.9 - 1 / 570.9)
  va: s * g0 * ln(134.3 / 26.8)
  ya: y / 1000
  pa: va / k - ya
  pav: va / k
  m0: 570.9 + z + w
  mf: 159.9 + w
  d1: 2942 * ln(m0 / mf)
  up: d1 - 2942 * ln(570.9 / 159.9)
  vb: up - L
  pb: vb / k
  gain: pb - pa
require: abs(gain) > 0.12
prompt: |
  There's money for one improvement to the expendable Falcon 9 of this lesson, and two have been proposed.

  - **A longer nozzle on the upper stage.** It adds ${{s}}\,\text{s}$ to that stage's $I_{sp}$, and the nozzle weighs ${{y}}\,\text{kg}$ more.
  - **Longer tanks on the first stage.** They hold ${{z}}\,\text{t}$ more propellant and add ${{w}}\,\text{t}$ to the stage's dry mass. The engines stay as they are, so the rocket leaves the pad more slowly, and the trajectory group says it'll lose another ${{L}}\,\text{m/s}$ to gravity.

  As it is now, the upper stage holds $107.5\,\text{t}$ of propellant and weighs $4.0\,\text{t}$ empty, with $v_e = 3{,}413\,\text{m/s}$. The first stage holds $411\,\text{t}$ and weighs $25.6\,\text{t}$ empty, with an average $v_e$ of $2{,}942\,\text{m/s}$.

  The job is the 22.8 t one, to the same orbit. Which would you pay for? Answer with the payload you gain by choosing the tanks over the nozzle, in metric tons, and make it negative if the nozzle is the better buy.
answer: gain
unit: t
abs: 0.05
hints:
  - The two changes do quite different things to the rocket. What could you turn both of them into, so that they can be compared?
  - Find what each does to the Δv first. The lesson has the price of a metric ton of payload.
  - Mass added to the upper stage's structure comes straight off the payload.
solution: |
  One change is in seconds and the other in tons of propellant, so we need a common currency. Turn each into Δv, and then into payload at about $115\,\text{m/s}$ per metric ton.

  **The nozzle.** The upper stage's mass ratio is $134.3/26.8$, so ${{s}}$ more seconds give ${{s}} \times 9.807 \times \ln(134.3/26.8) \approx {{va:3}}\,\text{m/s}$, worth ${{pav:.2f}}\,\text{t}$. The nozzle rides all the way to orbit, so its ${{ya}}\,\text{t}$ come straight off the payload, and ${{pa:.2f}}\,\text{t}$ is left.

  **The tanks.** The new propellant is there at ignition and gone at burnout. The new tank wall is there at both. So the first stage now gives

  $$2{,}942 \ln\frac{570.9 + {{z}} + {{w}} }{159.9 + {{w}} } = 2{,}942 \ln\frac{ {{m0}} }{ {{mf}} } \approx {{d1:4}}\,\text{m/s}$$

  against $3{,}744$ before. That's ${{up:3}}\,\text{m/s}$ more, and gravity takes ${{L}}$ of them back, which leaves ${{vb:3}}\,\text{m/s}$, or ${{pb:.2f}}\,\text{t}$.

  The tanks beat the nozzle by ${{gain:.2f}}\,\text{t}$, and if that's negative you'd buy the nozzle. Either way the difference is a few percent of the payload at most, so the next question is what each of them costs to build.
```

## Thrust, time and g

The rocket equation, $\Delta v = v_e \ln(m_0/m_f)$, has no time in it anywhere. It would give the same Δv for a burn lasting a second or a year. But the structure, the engines and the payload all care a great deal about time, because the same Δv delivered faster means a harder push, so now we bring in the thrust.

Start on the pad. With the 22.8 t payload the stack is about 571 t (plus a fairing of roughly 2 t, which I'll leave out), so its [[thrust-to-weight-ratio|thrust-to-weight ratio]] is

$$\frac{F}{mg} = \frac{7{,}607\,\text{kN}}{570.9\,\text{t} \times 9.807} = 1.36$$

Here's the first place the public numbers fail to add up. The published liftoff mass, 549 t, would give 1.41. But that figure can't include a full payload, because the four stage masses alone come to $411 + 25.6 + 107.5 + 4.0 = 548.1\,\text{t}$, which leaves less than a metric ton for the payload, the fairing and everything else. Published figures get rounded, they're quoted for different configurations, and they're sometimes years apart. So treat them as estimates, and add them up before you trust a third significant figure.

For the burn times, recall from [thrust](lesson:thrust) that an engine's thrust is its mass flow times its effective exhaust velocity, $F = \dot m\,v_e$. Turned around, the mass flow is $\dot m = F/v_e$, and at full thrust a load of propellant $m_p$ lasts $t = m_p/\dot m$. For the first stage we can do this twice, with its sea-level figures and with its vacuum ones:

| | Thrust (kN) | $v_e = I_{sp}\,g_0$ (m/s) | $\dot m = F/v_e$ (kg/s) | Burn time $m_p/\dot m$ (s) |
|---|:--:|:--:|:--:|:--:|
| Stage 1, sea-level figures | 7,607 | 282 × 9.807 = 2,766 | 2,750 | 149 |
| Stage 1, vacuum figures | 8,226 | 311 × 9.807 = 3,050 | 2,697 | 152 |
| Stage 2 | 981 | 3,413 | 287.4 | 374 |

The two rows for stage 1 ought to give the same flow, because it's the same nine engines and the air changes their thrust, not how fast propellant goes through them. They're 2% apart, which is rounding showing through again. Either way, 411 t lasts about **150 s**, close to the two and a half minutes to first-stage cutoff you'll see on a typical launch broadcast. The upper stage burns its 107.5 t for about **374 s**, a little over six minutes.

The acceleration is highest near the end of the first-stage burn, when the propellant is nearly gone and the engines are still pushing. Just before cutoff the engines give their vacuum thrust, 8,226 kN, on only 159.9 t:

$$a = \frac{F}{m} = \frac{8{,}226\,\text{kN}}{159.9\,\text{t}} = 51.4\,\text{m/s}^2$$

That's **5.2 g** if nothing throttles back, and every structure in the vehicle feels it as a load. To find the load on the interstage, the section that joins the two stages, cut the vehicle just above it and look at the upper part on its own. The upper stage's engine isn't running yet and we neglect drag, so the only thing pushing the 134.3 t upper stage forward is the interstage below it. (Gravity pulls on every part of the vehicle in proportion to its mass, so it accelerates the two halves alike and puts no load on the joint between them.) Newton's second law for the upper part alone gives the force:

$$N = m_2\,a = 134.3\,\text{t} \times 51.4\,\text{m/s}^2 \approx 6{,}900\,\text{kN} = 6.9\,\text{MN}$$

of compression. That's the kind of [[equivalent-axial-load]] the [vehicle loads](lesson:vehicle-loads) lesson sizes structure for. The engines can throttle, though, so in a real flight the peak is set by the flight plan and by what the payload can stand, not by the engines.

:::think
At ignition the upper stage and its payload weigh $134.3 \times 9.807 = 1{,}317\,\text{kN}$, and the engine gives 981 kN. That's a thrust-to-weight of **0.74**, so the stage can't lift itself. How does it get to orbit?

---

It doesn't have to lift itself, because it isn't starting from rest. At staging the vehicle is already moving at about 2 km/s, on a shallow path that's still rising. In [Δv budgets](lesson:delta-v-budgets) we found that only the part of gravity along the path, $g\sin\gamma$ (with $\gamma$ the angle of the path above the horizontal), takes speed away, so the [[gravity-loss]] adds up as

$$\Delta v_\text{gravity} = \int g \sin\gamma\;dt$$

On a shallow path $\sin\gamma$ is small. Gravity mostly bends the path downward instead of slowing the stage, while the engine keeps adding horizontal speed. And the faster the stage goes sideways, the less it has to hold itself up, because the curve of its path does more of that work for it, until near orbital speed the curvature has taken over from thrust completely.

So a low-thrust upper stage is a deliberate trade. A smaller engine weighs less, and every kilogram on the upper stage is a kilogram of payload. What it costs is a long burn and some extra gravity loss, and that's one reason the conditions at staging matter, as we'll see at the end of the lesson.
:::

```problem
id: burn-time
level: 1
params:
  mp: {range: [80, 450], step: 10}
  F: {range: [900, 8000], step: 100}
  isp: {range: [280, 350], step: 5}
derived:
  mdot: F * 1000 / (isp * g0)
  t: mp * 1000 / mdot
  Fn: F * 1000
  mkg: mp * 1000
require: t > 60 && t < 600
prompts:
  - |
    A stage has ${{mp}}\,\text{t}$ of propellant and engines producing ${{F}}\,\text{kN}$ at an $I_{sp}$ of ${{isp}}\,\text{s}$. At full thrust, how long does the propellant last?
  - |
    How many seconds can engines giving ${{F}}\,\text{kN}$ at $I_{sp} = {{isp}}\,\text{s}$ run on ${{mp}}\,\text{t}$ of propellant?
answer: t
unit: s
hint: The mass flow is $\dot m = F/(I_{sp}\,g_0)$.
solution: |
  Thrust is mass flow times exhaust velocity, and the exhaust velocity is $I_{sp}\,g_0$, so the mass flow is the thrust, in newtons, divided by that:

  $$\dot m = \frac{F}{I_{sp}\,g_0} = \frac{ {{Fn}} }{ {{isp}} \times 9.807 } \approx {{mdot:4}}\,\text{kg/s}$$

  The propellant, in kilograms, lasts its mass divided by the flow:

  $$t = \frac{m_p}{\dot m} = \frac{ {{mkg}} }{ {{mdot:4}} } \approx {{t:3}}\,\text{s}$$
```

```problem
id: meco-interstage-load
level: 2
params:
  P: {range: [5, 24], step: 0.5}
derived:
  m2: 111.5 + P
  mf: 25.6 + m2
  a: 8226 / mf
  ag: a / g0
  N: m2 * a / 1000
  NkN: m2 * a
prompt: |
  Just before first-stage cutoff, Falcon 9's nine engines give $8{,}226\,\text{kN}$ in near vacuum. The stage has $25.6\,\text{t}$ of dry mass and is still carrying the upper stage ($107.5\,\text{t}$ propellant, $4.0\,\text{t}$ dry) and a payload of ${{P}}\,\text{t}$. Neglect drag and any leftover first-stage propellant. What compressive force, in MN, does the interstage carry at this moment?
answer: N
unit: MN
hints:
  - Find the acceleration of the whole vehicle first.
  - The interstage must push the upper stage and payload with that acceleration.
solution: |
  First the acceleration of the whole vehicle. What's left of it is the first stage's dry mass, the upper stage and the payload, $25.6 + 111.5 + {{P}} = {{mf}}\,\text{t}$, so

  $$a = \frac{8{,}226\,\text{kN}}{ {{mf}}\,\text{t} } = {{a:4}}\,\text{m/s}^2 = {{ag:3}}\,g$$

  The interstage is what pushes everything above it, ${{m2}}\,\text{t}$, along at that acceleration:

  $$N = {{m2}}\,\text{t} \times {{a:4}}\,\text{m/s}^2 \approx {{NkN:3}}\,\text{kN} = {{N:3}}\,\text{MN}$$

  A lighter payload raises the acceleration but lowers the mass being pushed, and the two nearly cancel, so the force barely changes. The payload itself feels more g, though, which is why payload guides quote acceleration limits.
```

```problem
id: gentle-ride
level: 3
params:
  P: {range: [10, 18], step: 0.5}
  n: {range: [3.4, 4.2], step: 0.1}
  gam: {range: [20, 32], step: 1}
derived:
  m2: 111.5 + P
  mf: 25.6 + m2
  m0: 548.1 + P
  m1: 8226 / (n * g0)
  rat: m1 / mf
  a: n * g0
  t: 3050 / a * ln(rat)
  tf: (m1 - mf) * 1000 / 2697
  extra: t - tf
  k0: 3413 * (1 / (4 + P) - 1 / m2) + 2942 * (1 / mf - 1 / m0)
  k: round(k0, -1)
  lost: extra * 9.6 * sind(gam)
  kg: 1000 * lost / k
prompt: |
  A satellite's makers don't want it to feel more than $n$ times $g_0$, so late in the first-stage burn the engines have to be throttled. Somebody asks what this costs. We'll find out, first with symbols and then for an expendable Falcon 9.
steps:
  - ask: |
      The limit is reached when the vehicle's mass is $m_1$. From then on the thrust is turned down steadily, so that thrust over mass stays at $n g_0$ until the propellant is gone and the mass is $m_f$. The exhaust velocity is $v_e$ all the while. How long does this part of the burn last?
    lhs: t
    answer: ve / (n * g0) * ln(m1 / mf)
    vars: {ve: [2500, 3500], n: [3, 6], g0: [9.7, 9.9], m1: [180, 260], mf: [130, 170]}
    symbols: {ve: v_e, mf: m_f}
    catch:
      - {answer: ve * ln(m1 / mf), say: "That's the speed the engines add. How fast are they adding it?"}
      - {answer: ve * (m1 - mf) / (n * g0 * m1), say: "That's right if the flow stays as it was at the start. The flow has to come down along with the mass."}
      - {answer: ve / (n * g0) * ln(mf / m1), say: "This comes out negative. Which mass is the larger?"}
    hints:
      - The engines add speed at a steady rate, and you know how much speed they add between two masses.
    solution: |
      The engines add $n g_0$ of speed every second, by design. And between $m_1$ and $m_f$ they add $v_e\ln(m_1/m_f)$ in all, because the rocket equation doesn't care how the thrust varies. Divide the one by the other:

      $$t = \frac{v_e}{n\,g_0}\ln\frac{m_1}{m_f}$$

      You can also get it from $m\,n g_0 = v_e\,\dot m$, which says that the mass falls exponentially.
  - ask: |
      The satellite weighs ${{P}}\,\text{t}$ and the limit is ${{n}}\,g_0$. At full thrust the engines give $8{,}226\,\text{kN}$ and use $2{,}697\,\text{kg/s}$, with $v_e = 3{,}050\,\text{m/s}$. The first stage weighs $25.6\,\text{t}$ empty, and the upper stage weighs $4.0\,\text{t}$ empty and holds $107.5\,\text{t}$ of propellant. How many seconds later does the first stage finish than it would at full thrust?
    answer: extra
    unit: s
    abs: 0.25
    hints:
      - "What does the whole vehicle weigh when full thrust first gives the limit? And what does it weigh when the first stage is empty?"
      - The propellant between those two masses takes one time at full thrust and a longer one when throttled.
    solution: |
      The limit is reached when $8{,}226\,\text{kN}$ over the mass comes to ${{n}} \times 9.807 \approx {{a:4}}\,\text{m/s}^2$, so $m_1 = {{m1:4}}\,\text{t}$. The empty first stage and everything on top of it weigh $25.6 + 111.5 + {{P}} = {{mf}}\,\text{t}$. So the throttled part lasts

      $$t = \frac{3{,}050}{ {{a:4}} } \times \ln\frac{ {{m1:4}} }{ {{mf}} } \approx {{t:.1f}}\,\text{s}$$

      At full thrust the same propellant would be gone in $({{m1:4}} - {{mf}}) \times 1{,}000/2{,}697 \approx {{tf:.1f}}\,\text{s}$, so the first stage finishes ${{extra:.1f}}\,\text{s}$ late.
  - ask: |
      During the extra seconds the rocket is still climbing at about ${{gam}}°$, where $g \approx 9.6\,\text{m/s}^2$. Everything else about the flight stays the same. With this satellite aboard, a metric ton of payload costs about ${{k}}\,\text{m/s}$. How many kilograms of payload does the limit cost?
    answer: kg
    unit: kg
    tolerance: 0.1
    hints:
      - The same propellant gives the same ideal Δv. What does a longer burn lose?
    solution: |
      The propellant and the masses are the same, so the ideal Δv is too. What a longer burn costs is gravity loss, $g\sin\gamma$ for each second:

      $$9.6 \times \sin {{gam}}° \times {{extra:.1f}} \approx {{lost:.1f}}\,\text{m/s}$$

      and at ${{k}}\,\text{m/s}$ to the metric ton that's about ${{kg:2}}\,\text{kg}$. That's somewhere around 1% of the satellite. A satellite that never has to stand more than ${{n}}\,g$ can be built lighter, and its makers may well save more than that.
```

```problem
id: second-engine-upstairs
type: self
level: 3
prompt: |
  A colleague writes: "The upper stage lights with a thrust-to-weight of only 0.74. That's below one! Let's put a second engine on it. The burn would take half as long, we'd stop losing speed to gravity, and the payload goes up."

  Suppose the second engine, with its mountings and plumbing, adds $0.7\,\text{t}$. The first is a $981\,\text{kN}$ engine on a stage with $107.5\,\text{t}$ of propellant and $4.0\,\text{t}$ of dry mass, carrying 22.8 t.

  Write your reply. Say what the second engine costs, how much gravity loss it would have to save to be worth having, and what else it changes that your colleague hasn't mentioned. Put numbers on all three.
rubric:
  - The 0.7 t comes straight off the payload, because it rides to orbit just as the payload does
  - It has to save about 80 m/s of gravity loss to break even (0.7 t at 115 m/s per metric ton)
  - "The acceleration at burnout doubles, from about 3.7 g to a little over 7 g, unless the engines are throttled or one is shut down"
  - A thrust-to-weight below 1 is no fault on a stage that's already moving fast on a shallow path; only a trajectory calculation can say how much the gravity loss would fall
solution: |
  A thrust-to-weight below one would be a disaster on the pad. Up there it isn't, because the stage starts at about 2 km/s on a shallow path and only loses $g\sin\gamma$ each second.

  Here's what the engine costs. Its $0.7\,\text{t}$ goes all the way to orbit, so it comes straight off the payload. A metric ton is worth about $115\,\text{m/s}$, so the second engine has to save at least $0.7 \times 115 \approx 80\,\text{m/s}$ of gravity loss before we gain anything. It would cut the burn from about 374 s to 187 s. If that halved the stage's gravity loss, the loss would have to be over $160\,\text{m/s}$ today for the engine to pay. That's possible for a heavy payload to a low orbit, and I'd want the trajectory group to run it before deciding.

  And there's the other end of the burn. With one engine the stage finishes at $981/26.8 = 36.6\,\text{m/s}^2$, which is 3.7 $g$. With two it would be $1{,}962/27.5 = 71.3\,\text{m/s}^2$, or 7.3 $g$, and few satellites are built for that. So we'd have to throttle or shut one down, and give back part of the time we'd saved.

  Real upper stages have gone both ways. Centaur flew with two engines for its first forty years or so. On the more powerful Atlas V one is enough for satellites, and the second came back for Boeing's crew capsule, which has to fly a flatter path so that it can abort safely at any point.
```

## The price of coming home

In [booster recovery](lesson:booster-recovery) we worked backward. We took the published 22.8 t and 17.5 t as given and asked what extra mass at separation would explain the difference, and the answer was that about 40 t more must still be aboard stage 1. Now let's go forward instead, and ask how much propellant the physics of the landing says the booster has to keep.

The drawing shows the two ways a first stage can come home. A stage that returns to the launch site makes three burns: a [[boostback-burn|boostback burn]] that reverses its horizontal velocity and sends it back, an entry burn as it falls into the dense lower air, and a landing burn. A stage that lands at sea comes down on an uncrewed ship stationed downrange, near where it would fall anyway, so it needs no boostback at all. That's the case quoted at 17.5 t, so it's the one we'll price.

::figure[The two recovery profiles of a first stage. Returning to the launch site takes three burns; landing on a ship downrange takes only the entry and landing burns, which is why it costs less payload.]{src="figures/falcon9-case-study-return-paths.svg" alt="A side view, not to scale. The ascent rises from the launch site to the staging point. One dotted path, returning to the launch site, turns back with a boostback burn, passes over the top, makes an entry burn on the way down and a landing burn at a landing zone beside the launch site. A second dotted path continues downrange on its ballistic arc and makes only an entry burn and a landing burn, onto a ship at sea."}

For a landing at sea, then, the stage needs an entry burn, which is a few hundred m/s and can be up to about 1 km/s, and a landing burn of about 0.5 km/s, including gravity loss. We'll call the total 1.0 to 1.5 km/s. How much propellant is that?

The easy way to see it is to run the rocket equation backward from the end. We know where the stage finishes: it touches down at its landing mass, $m_{\text{land}} \approx 28\,\text{t}$, nearly empty. Take $\Delta v = v_e \ln(m_0/m_f)$, divide both sides by $v_e$ and exponentiate, and the two burns together need a mass ratio

$$\frac{m_0}{m_f} = e^{\Delta v_{\text{rec}}/v_e}$$

So the stage has to begin them with a mass of $m_{\text{land}}\,e^{\Delta v_{\text{rec}}/v_e}$, and everything above the 28 t is propellant it must save for them, the reserve:

$$m_r = m_{\text{land}}\left(e^{\Delta v_{\text{rec}}/v_e} - 1\right) = 28 \left(e^{1{,}300/2{,}942} - 1\right) \approx 15.6\,\text{t}$$

for a middle value of 1.3 km/s. (The exponent is 0.442, and $e^{0.442} = 1.556$.)

Is that the right shape? Try it on a small Δv. For small $x$, $e^x - 1 \approx x$, and the reserve becomes $m_{\text{land}}\,\Delta v_{\text{rec}}/v_e$: the mass to be slowed, times the fraction of an exhaust velocity it has to lose. That's just momentum. To take $\Delta v$ off a 28 t stage by throwing propellant out at $v_e$, you have to throw $28\,\Delta v/v_e$ metric tons of it, and here that's $28 \times 0.442 = 12.4\,\text{t}$. The exponential adds the other 3 t or so, and that's the cost of carrying the propellant for the later part of the braking through the earlier part, where it has to be slowed down too.

Now put 15.6 t into the workbook's reserve slider, with the stage-1 $I_{sp}$ at 300 s, and set the payload so that the stack just reaches the line. It's about 20.5 t, so by this reckoning recovery costs about **2.3 t** of payload.

You can check that by hand with the result from [booster recovery](lesson:booster-recovery). A reserve $m_r$ still aboard at separation raises the first stage's burnout mass from $m_f$ to $m_f + m_r$, and costs it

$$\Delta v_{\text{lost}} = v_{e1}\ln\left(1 + \frac{m_r}{m_f}\right) = 2{,}942\,\ln\left(1 + \frac{15.6}{159.9}\right) = 274\,\text{m/s}$$

At about 0.85 t of payload per 100 m/s, that's 2.3 t again. But the published figures differ by 5.3 t, and our forward estimate accounts for less than half of it.

Before we go looking for the rest, let's get the price of the reserve ton by ton, because it'll settle any argument about how much to carry.

:::think
A metric ton of payload costs $k$ meters per second, as before. The first stage's exhaust velocity is $v_{e1}$ and its burnout mass is $m_f$. How much payload does the first metric ton of reserve cost?

```formula
lhs: \text{payload lost per ton}
answer: ve / (k * mf)
vars: [ve, k, mf, m0]
symbols: {ve: "v_{e1}", mf: m_f}
catch:
  - answer: ve * (1 / mf - 1 / m0) / k
    say: That's a ton added to the stage on the pad. The reserve is part of the propellant that was loaded anyway, so what happens to the mass at liftoff?
  - answer: ve * ln(1 + 1 / mf) / k
    say: That's right, and it's the exact form. One metric ton is tiny beside the burnout mass, so what does the logarithm come to?
  - answer: ve / mf
    say: That's the speed it costs. How much payload is that?
  - answer: k * ve / mf
    say: Check the units. k is what a ton of payload costs, in meters per second.
```

---

For a small reserve, $\ln(1 + m_r/m_f) \approx m_r/m_f$, so a metric ton of it costs the first stage $v_{e1}/m_f$ in speed. (Only the burnout mass changes. The tanks were full at liftoff either way.) Every $k$ of that costs a metric ton of payload, so

$$\text{payload lost per ton} = \frac{v_{e1}}{k\,m_f} = \frac{2{,}942}{115 \times 159.9} = 0.16$$

The tons after it cost a little less, for two reasons. The reserve itself makes $m_f$ larger, and as the payload shrinks $k$ goes up. Averaged over a reserve of 40 t it comes to the 0.13 we found in booster recovery.
:::

```problem
id: forward-recovery-cost
level: 3
params:
  dvr: {range: [900, 1700], step: 100}
derived:
  ve: 2942
  mr: 28 * (exp(dvr / ve) - 1)
  dvl: ve * ln(1 + mr / 159.9)
  dv2e: 3413 * ln(134.3 / 26.8)
  R: exp((dv2e + dvl) / 3413)
  P: (111.5 - 4 * R) / (R - 1)
  loss: 22.8 - P
  per: loss / mr
prompt: |
  A Falcon 9 booster landing on a ship at sea needs about ${{dvr}}\,\text{m/s}$ for its entry and landing burns. It finishes them at a mass of about $28\,\text{t}$, and its engines have $v_e = 2{,}942\,\text{m/s}$. Estimate how many metric tons of payload this costs, compared with the 22.8 t expendable flight. Treat the total ideal Δv as fixed and keep stage 1 at its expendable masses: use the expendable stage-1 burnout mass of $159.9\,\text{t}$ and the expendable stage-2 Δv, $3{,}413 \ln(134.3/26.8)$. (This comes out a little above the workbook's figure, because the workbook lets stage 1 get lighter along with the payload.)
answer: loss
unit: t
tolerance: 0.04
hints:
  - The reserve comes from the rocket equation run backward from the landing mass, $m_r = m_{\text{land}}(e^{\Delta v/v_e} - 1)$.
  - Stage 1 then loses $v_e \ln(1 + m_r/159.9)$. Stage 2 has to supply that too, which fixes its mass ratio $R$.
  - With $R = (111.5 + P)/(4 + P)$, solve for $P$.
solution: |
  Start with the reserve, from the rocket equation run backward from the 28 t landing mass: $m_r = 28\,(e^{ {{dvr}}/2{,}942 } - 1) = {{mr}}\,\text{t}$.

  That propellant is still aboard at separation, so it raises the stage-1 burnout mass from 159.9 t to $159.9 + {{mr}}$ t, and stage 1 loses

  $$\Delta v_{\text{lost}} = 2{,}942 \ln\!\left(1 + \frac{ {{mr}} }{159.9}\right) \approx {{dvl:3}}\,\text{m/s}$$

  The total is fixed, so stage 2 has to make this up. It now has to deliver ${{dv2e:4}} + {{dvl:3}}$ m/s, which sets its mass ratio, and the mass ratio sets the payload:

  $$R = e^{({{dv2e:4}} + {{dvl:3}})/3{,}413} = {{R:3}}, \qquad P = \frac{111.5 - 4R}{R - 1} \approx {{P:3}}\,\text{t}$$

  So the payload lost is $22.8 - {{P:3}} = {{loss:2}}\,\text{t}$, or ${{per:2}}$ t for every metric ton of reserve. That's a little more than the workbook gives, because here stage 1 keeps its expendable masses while the payload shrinks. It's also more than the 0.13 t of booster recovery, which is an average over a reserve of about 40 t, and the first metric tons cost the most. The published difference is 5.3 t, more than this for every reasonable recovery Δv.
```

```problem
id: close-the-books
level: 3
params:
  mr: {range: [12, 26], step: 1}
  h: {range: [2, 4], step: 0.25}
derived:
  e0: 570.9 - h
  ef: 159.9 - h
  de1: 2942 * ln(e0 / ef)
  de2: 3413 * ln(134.3 / 26.8)
  te: de1 + de2
  rf: 154.6 + mr
  dr1: 2942 * ln(565.6 / rf)
  dr2: 3413 * ln(129 / 21.5)
  tr: dr1 + dr2
  gap: tr - te
  naive: tr - 9244
prompt: |
  You've been asked to explain the published payloads of Falcon 9 in full: 22.8 t with the first stage thrown away, 17.5 t with a landing at sea. You already have two pieces of the explanation.

  - The landing group says a stage that's coming home separates with ${{mr}}\,\text{t}$ of propellant still aboard.
  - The lesson's $25.6\,\text{t}$ of first-stage dry mass includes landing legs and grid fins. Suppose they weigh ${{h}}\,\text{t}$, and that flights whose stage is thrown away leave them off.

  Everything else is as in the lesson: propellant loads of 411 and 107.5 t, an upper stage of 4.0 t, and exhaust velocities of $2{,}942$ and $3{,}413\,\text{m/s}$. If both published payloads are right, how many more meters per second must the flight with the landing need than the other one? That's what's left for you to explain.
answer: gap
unit: m/s
tolerance: 0.04
hints:
  - The lesson took the Δv that the orbit needs to be the same for both flights. Here you don't have to, because both payloads are given.
  - Work out the ideal Δv that each rocket really had. They didn't have the same first stage.
solution: |
  The lesson assumed one Δv for both flights and asked for the payload. Now both payloads are given, so turn it around: find the ideal Δv each rocket had, and compare.

  **Stage thrown away, 22.8 t.** Without the legs and fins the first stage goes from $570.9 - {{h}} = {{e0:5}}$ to $159.9 - {{h}} = {{ef:5}}\,\text{t}$:

  $$2{,}942 \ln\frac{ {{e0:5}} }{ {{ef:5}} } + 3{,}413 \ln\frac{134.3}{26.8} \approx {{de1:4}} + {{de2:4}} \approx {{te:4}}\,\text{m/s}$$

  **Stage landed, 17.5 t.** The rocket weighs $565.6\,\text{t}$ at liftoff. The first stage lets go when it's down to $154.6 + {{mr}} = {{rf}}\,\text{t}$:

  $$2{,}942 \ln\frac{565.6}{ {{rf}} } + 3{,}413 \ln\frac{129.0}{21.5} \approx {{dr1:4}} + {{dr2:4}} \approx {{tr:4}}\,\text{m/s}$$

  The second rocket had about ${{gap:3}}\,\text{m/s}$ more, and still got to orbit with nothing to spare, if the published figures mean what they say. That's too much for me to put down to rounding. Some of it will be gravity loss, since the upper stage is let go lower and slower with a thrust-to-weight below one. The rest may be propellant held back as margin, or two payloads that weren't quoted for the same orbit. I'd ask about the orbit first, because that's the cheapest question.
```

## Where the model falls short

A forward estimate that explains less than half of a published difference is telling us something. Either the physics we left out is large, or the published figures aren't what we take them to be, or both.

:::think
Before reading on, make a list of what the forward estimate leaves out. Which of those things would make recovery look *more* expensive?

---

Here's my list, roughly in order of how much each might matter.

The biggest is probably that the staging point moves. A booster that's going to be recovered cuts off earlier and slower. The upper stage, with its thrust-to-weight of 0.74, then spends longer climbing and loses more to gravity. In our model the line is fixed at 9,244 m/s, but for the recovery mission it really moves to the right, and bookkeeping in ideal Δv can't see that.

Then there are margins. A [landing burn timed to reach zero speed exactly at the ground](lesson:powered-descent) can't be tried twice, so the booster carries extra propellant to absorb whatever dispersions the entry left it with, plus residuals that it can never burn, and both make the reserve larger than the bare Δv suggests.

Then hardware. Landing legs and grid fins weigh a few metric tons, and an expended booster can fly without them, which flatters the expendable figure.

And last, the published numbers themselves. The two payloads may assume different orbits, different margins or different versions of the vehicle, and we've already seen that the stage masses don't even add up to the liftoff mass.
:::

That last item deserves more weight than it might seem to. Every number in this lesson is a public approximation, and an error of 2% in an $I_{sp}$, or of 1% in the Δv the orbit needs, moves the answer by most of a metric ton. The model is still worth a great deal. Before any calibration it came within 2% of what a low orbit costs, it gets the burn times right, and it tells us which inputs are worth arguing about. A real performance analysis would also put a [[performance-margin]] on top of everything here: a reserve of propellant or Δv held back for things that don't go to plan, commonly somewhere between a fraction of a percent and about one percent of the Δv.

The same accounting applies to any launch vehicle. An expendable one such as Atlas V or Ariane 5 keeps nothing back for coming home and is quoted at its full capability. The Space Shuttle recovered its solid boosters by parachute and flew its orbiter home, and so on every flight it carried the orbiter's roughly 78 t of dry mass all the way to orbit. Every way of getting hardware back has a price, and you work it out the same way each time: from how much mass it keeps aboard, and from where in the stack that mass sits. A metric ton that rides all the way to orbit costs a metric ton of payload, while a metric ton left in Falcon 9's booster at staging costs only 0.13 to 0.16 t.

:::rule[A performance engineer's habits]
- Calibrate a simple model on one published point, then use it for *differences*.
- Quote sensitivities along with answers: metric tons per 100 m/s, per second of $I_{sp}$, per metric ton kept at staging.
- Check that the published inputs add up before trusting the third significant figure.
:::


```problem
id: diagnose-the-gap
type: self
level: 2
prompts:
  - |
    Your forward estimate says a landing at sea costs Falcon 9 about 2 to 3 t of payload, but the published figures (22.8 t expendable, about 17.5 t recovered) differ by 5.3 t. In five or six sentences, explain which assumptions in the estimate are most likely responsible, and which way each one pushes.
  - |
    A colleague concludes from a quick rocket-equation estimate that Falcon 9 "loses only 2 t" to booster recovery and that the published figures are wrong. Write a short reply explaining what the quick estimate leaves out.
rubric:
  - The recovered booster stages earlier and slower, so the low-thrust upper stage (thrust-to-weight ≈ 0.74) suffers more gravity loss; a fixed ideal-Δv line cannot capture this
  - Landing margins and residuals make the reserve larger than the bare Δv implies; legs and fins add dry mass the expendable vehicle can leave off
  - The published masses do not reconcile exactly, and the two payloads may assume different orbits, margins or versions
  - Payload is a small difference of large numbers, so ~1–2% input errors move it by metric tons
solution: |
  The estimate treats the ideal Δv the orbit needs as the same for both missions, and it isn't. A recovered booster cuts off earlier and slower, so the upper stage, which starts with a thrust-to-weight of only about 0.74, burns longer while it's still climbing and loses more Δv to gravity. That raises the requirement and lowers the payload. The reserve is also bigger than the bare entry and landing Δv, because it has to cover margins for dispersions and residuals that can't be burned. And the recovery hardware, the legs and grid fins, is a few metric tons that an expended booster can leave behind, which flatters the expendable figure.

  Finally, the inputs are rounded public numbers that don't add up exactly (the four stage masses already come to 548.1 t against a quoted 549 t liftoff mass), and the two payload figures may refer to different orbits or margin policies. Since 100 m/s of Δv is worth about 0.85 t, small errors in the inputs easily move the answer by a couple of metric tons. The published figures aren't wrong. The quick model is just too coarse to resolve a difference of 3 t.
```

```problem
id: what-to-promise
level: 3
params:
  P0: {range: [22, 23.4], step: 0.1}
  a: {range: [2, 5], step: 1}
  b: {range: [30, 65], step: 5}
  c: {range: [260, 420], step: 20}
  nk: {choice: [2, 3]}
  S: {range: [19.5, 22.5], step: 0.1}
derived:
  k: 3413 * (1 / 26.8 - 1 / 134.3) + 2942 * (1 / 159.9 - 1 / 570.9)
  s1: a * g0 * ln(570.9 / 159.9) / k
  s2: b / k
  s3: c / 1000
  sd: sqrt(s1^2 + s2^2 + s3^2)
  hold: nk * sd
  safe: P0 - hold
  left: safe - S
  lin: P0 - nk * (s1 + s2 + s3) - S
require: abs(left) > 0.2
prompt: |
  Your model of an expendable Falcon 9 says it can take ${{P0}}\,\text{t}$ to the orbit a customer wants. Their satellite weighs ${{S}}\,\text{t}$, and the contract makes you pay if the rocket falls short.

  You know your inputs only so well. These are the standard deviations, and the three have nothing to do with one another.

  | Input | Uncertainty |
  |:--|:--:|
  | Average $I_{sp}$ of the first stage | ${{a}}\,\text{s}$ |
  | Ideal Δv the orbit needs | ${{b}}\,\text{m/s}$ |
  | Dry mass of the upper stage | ${{c}}\,\text{kg}$ |

  Company policy is to sign only for what you can lift with ${{nk}}$ standard deviations in hand. How many metric tons do you have to spare on this contract? Make it negative if you shouldn't sign. You can use the prices that go with 22.8 t: a metric ton of payload costs about $115\,\text{m/s}$, and the first stage burns from $570.9\,\text{t}$ down to $159.9\,\text{t}$.
answer: left
unit: t
abs: 0.07
hints:
  - The three uncertainties are in seconds, meters per second and kilograms. What would each of them do to the payload?
  - They're independent, so it would be bad luck for all three to go against you at once. How do independent errors combine?
solution: |
  The contract is about payload, so turn each uncertainty into payload first, with the prices from the lesson. A second of first-stage $I_{sp}$ is worth $9.807 \times \ln(570.9/159.9) \approx 12.5\,\text{m/s}$, and a metric ton of payload costs 115 m/s. Dry mass on the upper stage comes off the payload ton for ton.

  - The $I_{sp}$: ${{a}} \times 12.5/115 \approx {{s1:.2f}}\,\text{t}$
  - The Δv: ${{b}}/115 \approx {{s2:.2f}}\,\text{t}$
  - The dry mass: ${{s3:.2f}}\,\text{t}$

  They're independent, so they add [as squares](lesson:probability-noise):

  $$\sigma = \sqrt{ {{s1:.2f}}^2 + {{s2:.2f}}^2 + {{s3:.2f}}^2 } \approx {{sd:.2f}}\,\text{t}$$

  Holding back ${{nk}}$ of those leaves ${{P0}} - {{hold:.2f}} \approx {{safe:.2f}}\,\text{t}$ that you can promise, against a satellite of ${{S}}\,\text{t}$. So you have ${{left:.2f}}\,\text{t}$ to spare. If that's negative, don't sign yet. Look at which of the three is the biggest and go and measure it better, because in a sum of squares the biggest one does nearly all the damage.
```

:::recap
- Work from the top: the upper stage's mass ratio sets its Δv, and the whole loaded upper stage is the booster's payload. With the reference figures Falcon 9 has about $9.2\,\text{km/s}$ of ideal Δv at 22.8 t.
- Calibrate on one published point and use the model for differences. Here 100 m/s is worth about 0.85 t of payload and a second of stage-1 $I_{sp}$ about 0.11 t; a metric ton kept at staging costs about 0.13 to 0.16 t, less per metric ton the more is kept.
- Liftoff thrust-to-weight is about 1.4; stage 1 burns for about 150 s and can reach about 5 g; the upper stage starts at a thrust-to-weight of 0.74 and burns for about six minutes.
- A forward estimate of recovery at sea explains only 2 to 3 t of the published 5.3 t. Staging conditions, margins, hardware and unreconciled public data make up the rest.
:::
