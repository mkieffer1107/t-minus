---
id: falcon9-case-study
title: "Case Study: Falcon 9 by the Numbers"
summary: We rebuild the performance of a flown, partly reusable launch vehicle from a dozen public figures, and
  find where the simple model and the published numbers disagree.
minutes: 42
prereqs:
  - booster-recovery
  - vehicle-loads
exercises:
  - staging
  - rocket-equation
  - booster-recovery
  - delta-v-budgets
objectives:
  - Compute each stage's Δv and the vehicle's payload capability from mass and $I_{sp}$ data
  - Compute thrust-to-weight, burn times and acceleration limits
  - Estimate the payload cost of recovery and compare it with published numbers
  - Identify which assumptions drive the result, and how sensitive the payload is to each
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

The same reasoning prices the first stage's $I_{sp}$, and that one's easier, because $I_{sp}$ sits out in front of everything:

$$\Delta v_1 = I_{sp}\,g_0 \ln\frac{570.9}{159.9}$$

Each second of average $I_{sp}$ is worth $9.807 \times 1.273 = 12.5\,\text{m/s}$, and at 115 m/s per metric ton that's about 0.11 t of payload. Now remember that 300 s was my judgment, not a measurement. Shift the average to 295 s, which is just as easy to defend, and the predicted payload drops by more than half a metric ton. Five seconds is under 2% of the $I_{sp}$. But the payload is a small difference between large numbers, and so it moves with every small error in them.

```problem
id: payload-from-ratio
type: expression
level: 2
vars: {mp: [50, 2000], md: [2, 200], R: [3, 8]}
prompt: |
  An upper stage with propellant mass `mp` and dry mass `md` must reach a mass ratio `R` (fixed by the $\Delta v$ it has to deliver). Write the largest payload it can carry.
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

:::recap
- Work from the top: the upper stage's mass ratio sets its Δv, and the whole loaded upper stage is the booster's payload. With the reference figures Falcon 9 has about $9.2\,\text{km/s}$ of ideal Δv at 22.8 t.
- Calibrate on one published point and use the model for differences. Here 100 m/s is worth about 0.85 t of payload and a second of stage-1 $I_{sp}$ about 0.11 t; a metric ton kept at staging costs about 0.13 to 0.16 t, less per metric ton the more is kept.
- Liftoff thrust-to-weight is about 1.4; stage 1 burns for about 150 s and can reach about 5 g; the upper stage starts at a thrust-to-weight of 0.74 and burns for about six minutes.
- A forward estimate of recovery at sea explains only 2 to 3 t of the published 5.3 t. Staging conditions, margins, hardware and unreconciled public data make up the rest.
:::
