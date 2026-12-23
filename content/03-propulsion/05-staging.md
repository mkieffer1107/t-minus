---
id: staging
title: Staging
summary: Why a rocket throws away its empty tanks on the way up, how much payload that buys, and how to split the Δv between the stages.
minutes: 95
prereqs:
  - delta-v-budgets
  - optimization
  - specific-impulse
exercises:
  - rocket-equation
  - specific-impulse
  - thrust
  - approximations
objectives:
  - Show why a single stage to orbit is marginal with chemical propellants, and how much growth it could stand
  - Size a multi-stage vehicle from its structural coefficients, and work out its Δv and what a heavier stage costs in payload
  - Judge a division of Δv between stages with given $I_{sp}$ and structure
  - Compare serial and parallel staging, with numbers
practice:
  - finish-the-stack
  - room-for-growth
  - kilogram-by-stage
  - one-versus-two
  - ask-less-of-the-booster
  - light-the-core-late
  - why-not-four
terms:
  - staging
  - structural-coefficient
  - payload-ratio
  - payload-fraction
  - serial-staging
  - parallel-staging
  - single-stage-to-orbit
notes: "Define ε = m_s/(m_s+m_p), λ = m_L/(m_s+m_p), π = m_L/m_0. Worked: Falcon 9 two stages from reference
  numbers with the exemplar's 15 t payload (≈ 10.3 km/s ideal; ≈ 9.2 km/s at the 22.8 t expendable payload).
  Lagrange result for equal stages (equal Δv) in the body; general unequal-stage result in a derivation
  block. Widget staging-payload (1/2/3 equal stages, ε and Isp sliders)."
---

The [[rocket-equation|rocket equation]] left us in an awkward spot [at the end of its lesson](lesson:rocket-equation). Here it is again:

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Getting to orbit costs about $9.4\,\text{km/s}$, which we added up item by item in [the last lesson](lesson:delta-v-budgets). A kerosene engine's exhaust leaves at a little over 3 km/s, so the logarithm has to be about 3, and that makes $m_0/m_f$ about 20. The rocket on the pad has to be around 95% propellant. The 5% that's left has to hold the tanks, the engines, the structure *and* whatever we wanted to put in orbit in the first place.

The way out is one of the oldest ideas in rocketry, and it's almost embarrassingly simple: when a tank is empty, stop carrying it. Nearly every launch vehicle that has ever reached orbit does this, from the three-stage Saturn V to the two-stage Atlas V and Falcon 9. What isn't obvious is how much it buys. If dropping one empty tank helps, why do most rockets stop at two stages, when they could have five?

## The limit of a single stage

Take a rocket built in one piece and split its mass into three parts. There's the propellant, $m_p$. There's the structure, $m_s$, which is the tanks, the engines, the plumbing and everything else that's still there when the propellant is gone. And there's the payload, $m_L$, the thing it carries.

Two ratios describe a stage, and both compare something with the stage itself, structure plus propellant. The first says how lightly the stage is built. It's the share of the stage that is structure, and it's called the [[structural-coefficient]]:

$$\varepsilon = \frac{m_s}{m_s + m_p}$$

The second says how heavily the stage is loaded, the payload as a fraction of the stage that carries it. This is the [[payload-ratio]]:

$$\lambda = \frac{m_L}{m_s + m_p}$$

Real stages reach $\varepsilon \approx 0.04$ to $0.10$. Here are the two stages of the Falcon 9, from its published masses:

| Stage | Structure $m_s$ (t) | Propellant $m_p$ (t) | $\varepsilon$ |
|---|:--:|:--:|:--:|
| Falcon 9 first stage, landing legs included | 25.6 | 411 | $25.6/(25.6 + 411) \approx 0.059$ |
| Falcon 9 second stage | 4 | 107.5 | $4/(4 + 107.5) \approx 0.036$ |

Those are both light. Hydrogen stages, with their large insulated tanks, sit toward the heavy end of the range.

:::think
Take a stage with structural coefficient $\varepsilon$ and exhaust velocity $v_e$, and give it no payload at all. What's the largest $\Delta v$ it can deliver?

```formula
lhs: \Delta v_{\max}
answer: ve * ln(1 / eps)
vars: [ve, eps]
symbols: {ve: v_e, eps: \varepsilon}
catch:
  - answer: ve * ln(eps)
    say: This comes out negative, because the structure is a small share of the stage. Which way up does the mass ratio go?
  - answer: ve * ln((1 + eps) / eps)
    say: You've put the structure on top of the whole stage. The structural coefficient already counts it as part of the whole.
  - answer: ve * ln(1 / (1 - eps))
    say: That's a stage that burns its structure and keeps its propellant. What's left at burnout?
```

---

With no payload, the stage starts as structure plus propellant, $m_0 = m_s + m_p$, and ends as bare structure, $m_f = m_s$. So its mass ratio is $(m_s + m_p)/m_s$, and that's just $\varepsilon$ turned upside down:

$$\Delta v_{\max} = v_e \ln\frac{1}{\varepsilon}$$

Try it with $\varepsilon = 0.08$ and $I_{sp} = 340\,\text{s}$ (a generous figure for a kerosene engine, averaged over the climb). The exhaust velocity is $v_e = I_{sp}\,g_0 = 340 \times 9.807 = 3{,}334\,\text{m/s}$, and

$$\Delta v_{\max} = 3{,}334 \times \ln 12.5 \approx 3{,}334 \times 2.53 \approx 8{,}400\,\text{m/s}$$

That's $8.4\,\text{km/s}$, a kilometer per second short of the $9.4$ we need, before a single kilogram of payload has gone on board. Payload can only make it worse, because it's more mass left at burnout.
:::

So $v_e \ln(1/\varepsilon)$ is a ceiling, set by how the stage is built and by nothing else. For $\varepsilon = 0.08$ the mass ratio can't pass 12.5, and with a kerosene engine that's $8.4\,\text{km/s}$. This is the case against a [[single-stage-to-orbit]] vehicle, and I should be careful about what the case is. It isn't that such a vehicle is impossible. Build the stage lighter, with $\varepsilon$ down at 0.05, and get $I_{sp}$ up to 350 s, and the empty stage can reach about $10.3\,\text{km/s}$, which clears orbit. But the room that leaves for payload is a percent or two of the liftoff mass, and structural mass always grows during development. Designers allow for 20 to 30% growth in a new design, and a structure that comes out about 30% heavier than planned has eaten the whole payload. Several single-stage designs have been studied seriously, and none has flown to orbit.

To see why the room is so small, let's put the payload back on top.

:::think
Find the mass ratio of a stage with a payload, using nothing but $\varepsilon$ and $\lambda$.

```formula
lhs: \frac{m_0}{m_f}
answer: (1 + lambda) / (eps + lambda)
vars: [eps, lambda]
symbols: {eps: \varepsilon, lambda: \lambda}
catch:
  - answer: (1 + lambda) / eps
    say: What's left at burnout? The structure is, and so is something else.
  - answer: 1 / (eps + lambda)
    say: The payload is there at the start as well.
  - answer: (eps + lambda) / (1 + lambda)
    say: That's upside down. The mass ratio is the starting mass over the final one.
```

---

With payload, the stage lifts off at $m_0 = m_L + m_s + m_p$ and burns out at $m_f = m_L + m_s$. Divide the top and the bottom of $m_0/m_f$ by $m_s + m_p$. On top, $m_L/(m_s + m_p)$ is $\lambda$ and the rest is 1. On the bottom, $m_L/(m_s+m_p)$ is $\lambda$ again and $m_s/(m_s + m_p)$ is $\varepsilon$:

$$\frac{m_0}{m_f} = \frac{m_L + (m_s + m_p)}{m_L + m_s} = \frac{1 + \lambda}{\varepsilon + \lambda}$$
:::

Set $\lambda = 0$ and we're back at $1/\varepsilon$, the ceiling. Any payload at all pulls the ratio down from there toward 1. And look at where $\varepsilon$ and $\lambda$ sit in the bottom of the fraction. They're added together, on equal terms. As far as the rocket equation is concerned, structure and payload are the same thing, mass that has to be hauled all the way to burnout, and every kilogram of tank is a kilogram we could have delivered.

```problem
id: structural-coefficient
level: 1
quick: true
params:
  mp: {range: [20, 450], step: 5}
  pct: {range: [3, 12], step: 0.5}
derived:
  ms: round(mp * pct / (100 - pct), 1)
  eps: ms / (ms + mp)
prompts:
  - |
    A stage holds ${{mp}}\,\text{t}$ of propellant and has a dry mass of ${{ms}}\,\text{t}$. What's its structural coefficient?
  - |
    Find $\varepsilon$ for a stage with ${{ms}}\,\text{t}$ of structure and ${{mp}}\,\text{t}$ of propellant.
answer: eps
tolerance: 0.01
hint: Divide the structure by the structure plus the propellant. The payload doesn't come into it.
solution: |
  The structural coefficient is the share of the stage (structure plus propellant, no payload) that is structure:

  $$\varepsilon = \frac{m_s}{m_s + m_p} = \frac{ {{ms}} }{ {{ms}} + {{mp}} } = {{eps:3}}$$
```

```problem
id: ssto-limit
level: 1
params:
  eps: {range: [0.04, 0.12], step: 0.005}
  isp: {range: [300, 450], step: 5}
derived:
  ve: isp * g0
  dv: ve * ln(1 / eps) / 1000
  dv_ms: round(1000 * dv, 0)
prompt: |
  A single stage has structural coefficient ${{eps}}$ and $I_{sp} = {{isp}}\,\text{s}$. What's the largest $\Delta v$ it could deliver, with no payload at all?
answer: dv
unit: km/s
hint: With no payload the burnout mass is the structure alone, so the mass ratio is $1/\varepsilon$.
solution: |
  With nothing on top, the stage burns down from structure plus propellant to bare structure, so its mass ratio is $1/\varepsilon$. The exhaust velocity is $v_e = I_{sp}\,g_0$, and the rocket equation gives

  $$\Delta v_\text{max} = v_e \ln\frac{1}{\varepsilon} = {{isp}} \times 9.80665 \times \ln\frac{1}{ {{eps}} } = {{dv_ms}}\,\text{m/s}$$

  or about ${{dv:3}}\,\text{km/s}$. Set that beside the $9.4\,\text{km/s}$ it takes to reach low Earth orbit, and remember that any payload brings it down.
```

```problem
id: room-for-growth
level: 2
cases:
  - {lo: 12, hi: 18, verdict: "New designs are usually given room to grow by 20 to 30%, and this one hasn't got it. I wouldn't expect it to carry anything."}
  - {lo: 34, hi: 50, verdict: "New designs are usually given room to grow by 20 to 30%, so this one might survive its own development. It would arrive with a good part of its payload already eaten."}
params:
  u: {range: [0, 1], step: 0.05}
  mp: {range: [300, 900], step: 20}
  isp: {range: [345, 365], step: 5}
  dv: {range: [9200, 9400], step: 50}
derived:
  g1: lo + (hi - lo) * u
  ve: isp * g0
  R: exp(dv / ve)
  Rm: R - 1
  mf: mp / Rm
  ms: round(mf / (1 + g1 / 100), 1)
  room: mf - ms
  pct: 100 * room / ms
prompt: |
  A company proposes a rocket that goes to orbit in one piece, and you've been asked whether to believe in it. It will hold ${{mp}}\,\text{t}$ of propellant, its engines will average $I_{sp} = {{isp}}\,\text{s}$ over the climb, and it needs $\Delta v = {{dv}}\,\text{m/s}$. Tanks, engines and everything else that isn't propellant or payload are meant to weigh ${{ms}}\,\text{t}$. None of it has been built yet.

  Structure nearly always comes out heavier than planned. By what percentage could theirs grow before there's nothing left for a payload?
answer: pct
unit: "%"
abs: 0.8
hints:
  - The propellant and the $\Delta v$ are fixed. What do they allow the rocket to weigh when the tanks are empty?
  - Whatever isn't structure in that is payload.
solution: |
  Structure and payload both ride to burnout, so the question is how much the rocket may weigh there. With $v_e = {{isp}} \times 9.80665 \approx {{ve}}\,\text{m/s}$ the mass ratio has to be

  $$\frac{m_0}{m_f} = e^{ {{dv}}/{{ve}} } \approx {{R}}$$

  and since the propellant is $m_f\,(m_0/m_f - 1)$, that allows $m_f = {{mp}}/({{R}} - 1) \approx {{mf}}\,\text{t}$ at burnout.

  They plan ${{ms}}\,\text{t}$ of structure, which leaves ${{room:3}}\,\text{t}$ for payload. If the structure takes all of that, it has grown by

  $$\frac{ {{room:3}} }{ {{ms}} } \approx {{pct:3}}\,\%$$

  {{verdict}}
```

## Two stages

Now stack two stages, one on top of the other. The lower one burns first. From where it sits, its "payload" is everything above it, which is the whole second stage, full of propellant, plus the real payload. When the lower stage runs dry it drops off, and the second stage lights and starts its own burn as a much smaller rocket that no longer has those big empty tanks to push.

Each burn is an ordinary rocket burn with its own start and end mass, so each gets its own $v_e\ln(m_0/m_f)$, and the speed gained in the second is added to the speed gained in the first:

$$\Delta v = v_{e1}\ln\frac{m_{01}}{m_{f1}} + v_{e2}\ln\frac{m_{02}}{m_{f2}}$$

That's [[staging]]. Stages fired one after another like this are said to be in [[serial-staging|series]]. The only thing to be careful about in using the formula is the bookkeeping: $m_{f1}$ is the mass just *before* the empty first stage is dropped, and $m_{02}$ is the mass just after.

:::example[Falcon 9 from the numbers]
Here are the reference figures for the two stages, with the same $15\,\text{t}$ payload as in the rocket-equation example.

| | Propellant (t) | Dry mass (t) | $v_e$ (m/s) |
|---|:--:|:--:|:--:|
| Stage 1 | 411 | 25.6 | about 2,900 |
| Stage 2 | 107.5 | 4.0 | 3,413 |

The second stage's $v_{e2} = 3{,}413\,\text{m/s}$ is its vacuum figure ($348\,\text{s}$). The first stage climbs from sea level into near vacuum and its exhaust velocity rises as it goes, so $v_{e1} \approx 2{,}900\,\text{m/s}$ (about 296 s) is an average over the burn. What's the total $\Delta v$?

---

A guess first. The second stage on its own gave about 6.5 km/s in the earlier example. The first stage will have a mass ratio of around 4, and $\ln 4$ is about 1.4, so it should add something like 4 km/s. We expect a total near 10 km/s.

Start at the top, because the second stage's mass is needed for the first stage's sum.

**Stage 2** is the rocket-equation example over again. It starts at $m_{02} = 107.5 + 4 + 15 = 126.5\,\text{t}$ and burns out at $m_{f2} = 4 + 15 = 19\,\text{t}$. That's a mass ratio of 6.66, and $\Delta v_2 = 3{,}413 \times \ln 6.66 \approx 6{,}470\,\text{m/s}$.

**Stage 1** carries all of that, the full 126.5 t, as its payload. (These rounded stage masses with a 15 t payload add up to 563 t on the pad. The 549 t you've seen in earlier lessons is the published liftoff figure, and the difference is in the rounding and the payload. Nothing below depends on it.) So it lifts off with its own propellant and structure plus 126.5 t, and burns out with its structure plus 126.5 t:

$$m_{01} = 411 + 25.6 + 126.5 = 563.1\,\text{t}, \qquad m_{f1} = 25.6 + 126.5 = 152.1\,\text{t}$$

$$\Delta v_1 = 2{,}900 \times \ln\frac{563.1}{152.1} = 2{,}900 \times 1.309 \approx 3{,}800\,\text{m/s}$$

Add the two and we get about $10.3\,\text{km/s}$, close to the guess and comfortably above $9.4$.

That surplus is real, and it gets used. Part of it pays for the propellant the first stage holds back to fly itself home and land, and the rest is room for heavier payloads. Do the sum again with the expendable maximum of $22.8\,\text{t}$ and it comes to about $9.2\,\text{km/s}$, which is as close to the budget as these rounded public figures will let us get.

Look at how the work was shared, too. The second stage, with its better $I_{sp}$ and lighter structure, did nearly two-thirds of it.
:::

::figure[The Falcon 9 example drawn with heights in proportion to mass. Dropping 25.6 t of empty first stage lets the second stage start at 126.5 t and burn down to 19 t, a mass ratio of 6.66. With those tanks still attached it would be 3.41.]{src="figures/staging-mass-stack.svg" alt="The masses of a two-stage rocket drawn to scale as columns, using the Falcon 9 figures of the example. At liftoff 563 metric tons: 411 tons of stage 1 propellant, 25.6 tons of stage 1 structure, 107.5 tons of stage 2 propellant, 4 tons of stage 2 structure and 15 tons of payload. When stage 1 is empty, 152 tons remain; after it is dropped, 126.5 tons; in orbit, 19 tons. Stage 1 burns through a mass ratio of 3.70 and stage 2 through 6.66."}

The drawing shows where the gain comes from. Think of the whole thing as one vehicle for a moment. It goes from 563 t on the pad to 19 t in orbit, a mass ratio of nearly 30, and we've just seen that no single stage carrying a payload gets anywhere near that. Split in two, neither stage has to do anything out of the ordinary. The first manages a ratio of 3.70 and the second 6.66. The trick is in the step between the second column and the third, where 25.6 t of empty stage is thrown away and no more propellant is spent on it. The second burn starts over with a lighter rocket, the two logarithms add, $\ln 3.70 + \ln 6.66$, and two modest mass ratios do the job of one impossible one.

```problem
id: two-stage-dv
level: 2
params:
  mp1: {range: [100, 400], step: 10}
  e1: {range: [0.05, 0.09], step: 0.005}
  mp2: {range: [20, 90], step: 5}
  ms2: {range: [2, 6], step: 0.5}
  ml: {range: [2, 15], step: 1}
  isp1: {range: [280, 320], step: 5}
  isp2: {range: [330, 460], step: 5}
derived:
  ms1: round(mp1 * e1 / (1 - e1), 1)
  m02: mp2 + ms2 + ml
  mf2: ms2 + ml
  m01: mp1 + ms1 + m02
  mf1: ms1 + m02
  dv1: isp1 * g0 * ln(m01 / mf1)
  dv2: isp2 * g0 * ln(m02 / mf2)
  dv: (dv1 + dv2) / 1000
prompt: |
  A two-stage rocket carries a payload of ${{ml}}\,\text{t}$. Stage 1 has ${{mp1}}\,\text{t}$ of propellant, ${{ms1}}\,\text{t}$ of dry mass and an average $I_{sp}$ of ${{isp1}}\,\text{s}$. Stage 2 has ${{mp2}}\,\text{t}$ of propellant, ${{ms2}}\,\text{t}$ of dry mass and $I_{sp} = {{isp2}}\,\text{s}$. What's the total ideal $\Delta v$?
answer: dv
unit: km/s
hints:
  - Do stage 2 first. Its burnout mass is its dry mass plus the payload.
  - For stage 1, the whole of stage 2 (propellant and all) plus the payload counts as payload.
solution: |
  Start at the top, because stage 1 needs to know how much it's carrying.

  **Stage 2** starts at $m_{02} = {{mp2}} + {{ms2}} + {{ml}} = {{m02}}\,\text{t}$ and burns out at its dry mass plus the payload, $m_{f2} = {{mf2}}\,\text{t}$:

  $$\Delta v_2 = {{isp2}} \times 9.80665 \times \ln\frac{ {{m02}} }{ {{mf2}} } = {{dv2}}\,\text{m/s}$$

  **Stage 1** carries all of that as its payload. It lifts off at $m_{01} = {{mp1}} + {{ms1}} + {{m02}} = {{m01}}\,\text{t}$ and burns out, still holding the full second stage, at $m_{f1} = {{ms1}} + {{m02}} = {{mf1}}\,\text{t}$:

  $$\Delta v_1 = {{isp1}} \times 9.80665 \times \ln\frac{ {{m01}} }{ {{mf1}} } = {{dv1}}\,\text{m/s}$$

  The two add, for a total of ${{dv:3}}\,\text{km/s}$.
```

```problem
id: kilogram-by-stage
level: 3
params:
  mp1: {range: [250, 450], step: 10}
  ms1: {range: [16, 28], step: 1}
  mp2: {range: [70, 120], step: 5}
  ms2: {range: [4, 7], step: 0.5}
  ml: {range: [10, 18], step: 1}
  v1: {range: [2850, 2950], step: 10}
  v2: {range: [3350, 3450], step: 10}
  x: {range: [0.4, 1.2], step: 0.1}
derived:
  xk: 1000 * x
  mf2: ms2 + ml
  m02: mp2 + mf2
  mf1: ms1 + m02
  m01: mp1 + mf1
  k1: 1000 * v1 * (1 / (1000 * mf1) - 1 / (1000 * m01))
  k2: 1000 * v2 * (1 / (1000 * mf2) - 1 / (1000 * m02))
  k: k1 + k2
  lost: k1 * x
  off: 1000 * lost / k
  per: xk / off
prompt: |
  Halfway through a design the weights start to creep up, and somebody has to say what each added kilogram costs. Here's the rocket so far.

  | | Mass at ignition | Mass at burnout | Exhaust velocity |
  |:--|:--:|:--:|:--:|
  | First-stage burn | ${{m01}}\,\text{t}$ | ${{mf1}}\,\text{t}$ | ${{v1}}\,\text{m/s}$ |
  | Second-stage burn | ${{m02}}\,\text{t}$ | ${{mf2}}\,\text{t}$ | ${{v2}}\,\text{m/s}$ |

  These are the masses of the whole rocket at the time, payload and all.
steps:
  - ask: |
      Take any one burn, from $m_0$ to $m_f$ at $v_e$. A small mass $\delta$ is added that rides along from start to finish. How much $\Delta v$ is lost for each unit of $\delta$?
    lhs: \frac{\text{loss}}{\delta}
    answer: ve * (1 / mf - 1 / m0)
    vars: [ve, m0, mf]
    symbols: {ve: v_e, m0: m_0, mf: m_f}
    catch:
      - {answer: ve / mf, say: "That's the larger part of it. The extra mass is there at ignition as well."}
      - {answer: ve * (1 / m0 - 1 / mf), say: "That's the change, which is negative. The loss is the size of it."}
      - {answer: ve * ln(m0 / mf), say: "That's the whole burn. You want how much it changes when both masses go up a little."}
    hints:
      - Write the logarithm of the ratio as a difference of two logarithms. Both masses go up by the same small amount.
      - A small addition $\delta$ to $m$ changes $\ln m$ by $\delta/m$.
    solution: |
      Write $\Delta v = v_e\,(\ln m_0 - \ln m_f)$. Both masses go up by $\delta$, and a small addition changes $\ln m$ by $\delta/m$ ([the tangent line again](lesson:approximations)). So $\Delta v$ changes by $v_e\,(\delta/m_0 - \delta/m_f)$. The burnout mass is the smaller, so that's a loss, and for each unit of $\delta$ it's

      $$v_e\left(\frac{1}{m_f} - \frac{1}{m_0}\right)$$
  - ask: |
      The landing legs of the first stage come out ${{xk}}\,\text{kg}$ too heavy. How much $\Delta v$ does the rocket lose?
    answer: lost
    unit: m/s
    tolerance: 0.03
    hints:
      - Which of the two burns do the legs ride along for?
    solution: |
      The legs drop away with the first stage, so only the first burn feels them. In metric tons,

      $${{v1}} \times \left(\frac{1}{ {{mf1}} } - \frac{1}{ {{m01}} }\right) \approx {{k1:3}}\,\text{m/s for each ton}$$

      and ${{x}}\,\text{t}$ of legs costs about ${{lost:3}}\,\text{m/s}$.
  - ask: |
      The rocket has to give the same $\Delta v$ as before, and the only thing left to cut is payload. How many kilograms of payload must come off?
    answer: off
    unit: kg
    tolerance: 0.05
    hints:
      - Which burns does the payload ride along for?
    solution: |
      The payload rides through both burns, so taking a ton off it helps twice. The first burn gives back ${{k1:3}}\,\text{m/s}$, and the second

      $${{v2}} \times \left(\frac{1}{ {{mf2}} } - \frac{1}{ {{m02}} }\right) \approx {{k2:4}}\,\text{m/s}$$

      Together that's ${{k:4}}\,\text{m/s}$ for each ton, and we need ${{lost:3}}$, so ${{off:3}}\,\text{kg}$ has to go.

      About ${{per:2}}$ kilograms on the first stage cost one kilogram of payload. On the second stage it would have been one for one, because that structure rides exactly as far as the payload does. So when weight has to be saved, look at the upper stage first.
```

## How much of the rocket is payload

The number a customer cares about is the overall [[payload-fraction]], $\pi = m_L/m_0$, the share of what stood on the pad that ends up in orbit. We'd like it in terms of the two things we know about a stage, its mass ratio and its $\varepsilon$.

Take one stage. Everything that isn't payload is the stage itself, and the structure is $\varepsilon$ of that.

:::think
The rocket equation will tell us the mass ratio $R = m_0/m_f$ that the stage has to have. Find its payload fraction $\pi$ from $R$ and $\varepsilon$.

```formula
lhs: \pi
answer: (1/R - eps) / (1 - eps)
vars: [R, eps]
symbols: {eps: \varepsilon}
catch:
  - answer: 1/R - eps
    say: That takes the structure as a share of everything on the pad. It's a share of the stage alone, without the payload.
  - answer: 1/R
    say: That's all that's left at burnout. Part of it is structure.
```

---

The stage's own mass is $m_s + m_p = m_0 - m_L$, so the structure is $m_s = \varepsilon\,(m_0 - m_L)$. The burnout mass is payload plus structure, $m_f = m_L + m_s$. Divide it by $m_0$, writing $\pi$ wherever $m_L/m_0$ turns up:

$$\frac{m_f}{m_0} = \frac{m_L + \varepsilon\,(m_0 - m_L)}{m_0} = \pi + \varepsilon(1 - \pi)$$

The left side is $1/R$. To get $\pi$ alone, multiply out the bracket, $\pi + \varepsilon - \varepsilon\pi$, move the bare $\varepsilon$ to the left, and divide by $1 - \varepsilon$:

$$\frac1R - \varepsilon = \pi\,(1 - \varepsilon) \qquad\Longrightarrow\qquad \pi = \frac{1/R - \varepsilon}{1 - \varepsilon}$$
:::

Try it on the Falcon 9 second stage, where we can count the answer directly. Its mass ratio was 6.66, so $1/R = 0.1502$, and its $\varepsilon$ is 0.0359. The formula gives $(0.1502 - 0.0359)/(1 - 0.0359) \approx 0.119$, and 15 t of payload on a 126.5 t stack is $15/126.5 \approx 0.119$. Good.

What about a stack? Each stage, with everything on top of it, is the payload of the one below, so the fractions multiply, $\pi = \pi_1\,\pi_2 \cdots$. With two stages you can see it by writing the overall fraction and slipping $m_{02}$, the mass of the second stage and payload at separation, into the top and the bottom:

$$\frac{m_L}{m_{01}} = \frac{m_L}{m_{02}} \times \frac{m_{02}}{m_{01}}$$

The first factor is the second stage's payload fraction and the second is the first stage's, since $m_{02}$ is what the first stage carries.

Now we can ask how the payload depends on the number of stages. In the figure below every stage has the same $\varepsilon$ and $I_{sp}$, and the stages share the total $\Delta v$ equally (we'll see in the next section why equally).

::widget{name="staging-payload"}

With $\varepsilon = 0.08$ and $I_{sp} = 340\,\text{s}$, the stage from our first calculation, the three cases come out like this at $9.4\,\text{km/s}$:

| Stages | Payload, as a share of liftoff mass |
|:--:|:--:|
| 1 | can't reach orbit at all |
| 2 | about 3.2% |
| 3 | about 3.9% |

That answers the question we started with. The second stage takes the mission from impossible to routine. The third adds a little more payload, and what it costs is another set of engines, another separation and more things that can fail. So most launch vehicles have two stages, sometimes with boosters attached to the first.

```problem
id: payload-fraction-symbolic
type: expression
level: 2
vars: {R: [2, 15], eps: [0.03, 0.12]}
prompt: |
  A single stage has mass ratio $R = m_0/m_f$ and structural coefficient $\varepsilon$. Write its payload fraction $m_L/m_0$.
lhs: \frac{m_L}{m_0}
symbols: {eps: \varepsilon}
catch:
  - answer: 1/R - eps
    say: That takes the structure as a share of the whole starting mass. It's a share of the stage without its payload.
answer: (1/R - eps) / (1 - eps)
answerTex: \frac{1/R - \varepsilon}{1 - \varepsilon}
hints:
  - The burnout mass is payload plus structure, and the structure is $\varepsilon$ times everything that isn't payload.
solution: |
  Write $\pi = m_L/m_0$. Everything that isn't payload is the stage, and the structure is $\varepsilon$ of the stage, so $m_s = \varepsilon(m_0 - m_L)$. The burnout mass is payload plus structure, and as a fraction of $m_0$ it is one over the mass ratio:

  $$\frac{m_f}{m_0} = \frac{m_L + m_s}{m_0} = \pi + \varepsilon(1 - \pi) = \frac1R$$

  Collect the terms in $\pi$ and solve:

  $$\pi = \frac{1/R - \varepsilon}{1 - \varepsilon}$$

  It's positive only if $1/R > \varepsilon$, which is the single-stage ceiling again: no stage can reach a mass ratio beyond $1/\varepsilon$.
```

```problem
id: finish-the-stack
level: 1
params:
  ml: {range: [2, 12], step: 0.5}
  d2: {range: [5200, 6000], step: 100}
  e2: {range: [0.04, 0.06], step: 0.005}
  e1: {range: [0.05, 0.08], step: 0.005}
derived:
  d1: 9400 - d2
  x2: exp(-d2 / 3400)
  p2: (x2 - e2) / (1 - e2)
  m02: ml / p2
  x1: exp(-d1 / 2900)
  p1: (x1 - e1) / (1 - e1)
  m01: m02 / p1
  frac: 100 * ml / m01
prompt: |
  This one is half done, and you finish it.

  A customer wants ${{ml}}\,\text{t}$ in low orbit, which takes $9{,}400\,\text{m/s}$. You've decided on two stages. The second will give ${{d2}}\,\text{m/s}$ and the first the rest.

  | | Exhaust velocity | Structural coefficient |
  |:--|:--:|:--:|
  | First stage | $2{,}900\,\text{m/s}$ | ${{e1}}$ |
  | Second stage | $3{,}400\,\text{m/s}$ | ${{e2}}$ |

  How heavy will the rocket be on the pad?

  **First,** start at the top. The second stage's burn leaves this much of what it started with:

  $$\frac1R = e^{-{{d2}}/3{,}400} \approx {{x2}}$$

  **Second,** take out its structure, and what remains is its payload fraction:

  $$\pi_2 = \frac{ {{x2}} - {{e2}} }{1 - {{e2}} } \approx {{p2}}$$

  **Third,** so the second stage, with its propellant and the payload, weighs ${{ml}}/{{p2}} \approx {{m02}}\,\text{t}$. Now the first stage.
answer: m01
unit: t
tolerance: 0.03
hints:
  - What does the first stage have to carry?
  - Do the same two steps again with the first stage's numbers.
solution: |
  The first stage's payload is everything above it, the whole ${{m02}}\,\text{t}$. It has to give $9{,}400 - {{d2}} = {{d1}}\,\text{m/s}$:

  $$\frac1R = e^{-{{d1}}/2{,}900} \approx {{x1}}, \qquad \pi_1 = \frac{ {{x1}} - {{e1}} }{1 - {{e1}} } \approx {{p1}}$$

  $$m_{01} = \frac{ {{m02}} }{ {{p1}} } \approx {{m01}}\,\text{t}$$

  So ${{frac:2}}\%$ of what stands on the pad is payload, which is about what two-stage kerosene rockets manage.
```

```problem
id: why-not-four
type: self
level: 2
prompt: |
  Your team is designing a small launcher, and somebody points at the table above. "One stage carries nothing, two carry 3.2%, three carry 3.9%. Every stage we add is more payload. Let's build it with four."

  Work out what a fourth stage would add with the same technology ($\varepsilon = 0.08$, $I_{sp} = 340\,\text{s}$, $9.4\,\text{km/s}$ shared equally). Then say what you'd recommend, and why the real fourth stage would do worse than your number.
rubric:
  - Finds about 4.1% for four stages, so the fourth adds only about a quarter of a percent of the liftoff mass where the second added more than 3
  - Points out that $\varepsilon$ wouldn't stay at 0.08, because engines, joints and electronics don't shrink with the stage, so small stages are relatively heavier
  - Counts the cost, another engine to start in flight and another separation, each with its own chance of failing
  - Recommends two stages, or three with a reason
solution: |
  With four equal stages each gives $2{,}350\,\text{m/s}$, so $1/R = e^{-2{,}350/3{,}334} \approx 0.494$ and each stage's payload fraction is $(0.494 - 0.08)/0.92 \approx 0.450$. The four multiply to $0.450^4 \approx 0.041$.

  So the second stage took us from nothing to 3.2%, the third added 0.7 and the fourth would add about 0.25. On a launcher of $15\,\text{t}$ that last step is about $40\,\text{kg}$.

  I don't think we'd get even that. A stage a few hundred kilograms in size still needs an engine, valves, a computer and a joint that lets go, and those don't shrink in proportion. If $\varepsilon$ rose only to 0.10 in all four stages, the payload would be 3.7%, less than three stages at 0.08. And we'd have one more engine to light in flight and one more separation to get right. I'd build two stages, and look at a third only for missions beyond low orbit.
```

## Dividing the work

Say we've settled on the total $\Delta v$ and the number of stages. How much of the $\Delta v$ should each stage provide, if we want the most payload? We're maximizing one thing, the payload fraction, while holding another fixed, the total $\Delta v$, and that's the kind of problem we solved with [[lagrange-multiplier|Lagrange multipliers]] in [optimization](lesson:optimization). The condition we found there, for maximizing $f$ subject to $g = 0$, was

$$\nabla f = \nu\,\nabla g$$

with the multiplier written $\nu$ here, because $\lambda$ is already taken by the payload ratio.

Two small moves make the problem easy to feed into that. First, describe each stage by the logarithm of its mass ratio, $x_i = \ln R_i$. Then stage $i$'s $\Delta v$ is just $v_e x_i$, and since $1/R_i = e^{-x_i}$, the payload fraction we found in the last section becomes

$$\pi_i = \frac{e^{-x_i} - \varepsilon}{1 - \varepsilon}$$

Second, the overall payload fraction is a product, $\pi_1 \pi_2 \cdots$, and products are miserable to differentiate. But whatever makes the product as big as possible also makes its logarithm as big as possible, and the logarithm of a product is a sum, $\sum_i \ln \pi_i$. We'll maximize that.

:::think
Take $N$ identical stages, all with the same $\varepsilon$ and $v_e$. Maximize $\sum_i \ln \pi_i(x_i)$ subject to $\sum_i x_i = \Delta v/v_e$. What does the Lagrange condition say about the $x_i$?

---

Every term in the sum is the same function with a different $x_i$ in it,

$$f(x) = \ln \pi(x) = \ln(e^{-x} - \varepsilon) - \ln(1 - \varepsilon)$$

The condition is one equation per stage: the derivative of the sum with respect to $x_i$ equals $\nu$ times the derivative of the constraint with respect to $x_i$. Only one term of the sum has $x_i$ in it, so the left side is $f'(x_i)$. The constraint is $\sum_i x_i - \Delta v/v_e = 0$, and its derivative with respect to any $x_i$ is 1. So the condition is just $f'(x_i) = \nu$.

Now differentiate $f$. The second logarithm is a constant. The first gives one over its argument times the argument's derivative, which is $-e^{-x}$. Then multiply top and bottom by $e^{x}$ to tidy up:

$$f'(x_i) = \frac{-e^{-x_i}}{e^{-x_i} - \varepsilon} = -\frac{1}{1 - \varepsilon\,e^{x_i}} = \nu \quad\text{for every } i$$

So $f'$ has to take the same value, $\nu$, at every stage. Can two different $x$'s give the same $f'$? As $x$ grows, $\varepsilon e^{x}$ grows, the bottom of the fraction shrinks, and $f'$ gets steadily more negative. It never comes back to a value it has had before ($f$ is concave). So equal values of $f'$ mean equal $x_i$, and equal $x_i$ mean equal $\Delta v$. **Identical stages should share the $\Delta v$ equally.**
:::

You can get to the same place without any calculus, and I think this way shows better why it's true. Suppose one stage has been given a bit more of the $\Delta v$ than another. Take a few meters per second away from the overworked stage and hand them to the other. The overworked stage's payload fraction goes up and the other's goes down. But the stages are identical, and each one gets worse faster the more is asked of it, which is what the steadily falling $f'$ was telling us. So the stage we relieved gains more than the other loses, and the payload goes up. That stays true for as long as the shares are unequal. Only equal shares leave nothing to gain.

With each of $N$ stages providing $\Delta v/N$, every stage has $x = \Delta v/(N v_e)$, and the overall payload fraction is $N$ equal factors multiplied together:

$$\pi_\text{total} = \left(\frac{e^{-\Delta v/(N v_e)} - \varepsilon}{1 - \varepsilon}\right)^{N}$$

This is the formula the figure in the last section was drawing. Check it on the two-stage number from there: $\Delta v = 9{,}400\,\text{m/s}$, $v_e = 3{,}334\,\text{m/s}$ and $N = 2$ make the exponent $-1.41$, and $e^{-1.41} = 0.244$. Then $(0.244 - 0.08)/(1 - 0.08) = 0.178$ for each stage, and $0.178^2 \approx 0.032$. That's the 3.2%.

```problem
id: equal-stages
level: 2
params:
  n: {choice: [2, 3]}
  dv: {range: [8000, 11000], step: 250}
  isp: {range: [320, 450], step: 5}
  eps: {range: [0.05, 0.1], step: 0.005}
derived:
  ve: isp * g0
  inv: exp(-dv / (n * ve))
  per: (inv - eps) / (1 - eps)
  pi: 100 * per ^ n
require: per > 0.05
prompt: |
  A rocket has ${{n}}$ identical stages, each with structural coefficient ${{eps}}$ and $I_{sp} = {{isp}}\,\text{s}$. They share a total $\Delta v$ of ${{dv}}\,\text{m/s}$ in the best possible way. What percentage of the liftoff mass is payload?
answer: pi
unit: "%"
hints:
  - Identical stages share the $\Delta v$ equally. Find each stage's mass ratio.
  - Each stage's payload fraction is $(1/R - \varepsilon)/(1 - \varepsilon)$, and the overall fraction is their product.
solution: |
  Identical stages do best when they split the $\Delta v$ equally, so each one gives ${{dv}}/{{n}}$ m/s. The exhaust velocity is $v_e = I_{sp}\,g_0$, and turning the rocket equation around gives one over each stage's mass ratio:

  $$\frac{1}{R} = e^{-\Delta v/(N v_e)} = e^{-{{dv}}/({{n}} \times {{isp}} \times 9.80665)} = {{inv:5}}$$

  From that and $\varepsilon$ we get each stage's payload fraction:

  $$\pi_i = \frac{ {{inv:5}} - {{eps}} }{1 - {{eps}} } \approx {{per}}$$

  Each stage, with everything on top of it, is the payload of the one below, so the fractions multiply, and overall $\pi_\text{total} = {{per}}^{ {{n}} } \approx {{pi:3}}\,\%$.
```

```problem
id: one-versus-two
level: 3
params:
  dv: {range: [8500, 10000], step: 250}
  isp: {range: [380, 460], step: 5}
  eps: {range: [0.04, 0.07], step: 0.005}
derived:
  ve: isp * g0
  p1: (exp(-dv / ve) - eps) / (1 - eps)
  p2: ((exp(-dv / (2 * ve)) - eps) / (1 - eps)) ^ 2
  gain: p2 / p1
require: p1 > 0.003
prompt: |
  A mission needs $\Delta v = {{dv}}\,\text{m/s}$. The available technology gives stages with $\varepsilon = {{eps}}$ and $I_{sp} = {{isp}}\,\text{s}$. By what factor does the payload grow, for the same liftoff mass, if the vehicle is built as two identical stages and not one?
answer: gain
tolerance: 0.03
hints:
  - For one stage, the payload fraction is $(e^{-\Delta v/v_e} - \varepsilon)/(1 - \varepsilon)$.
  - For two equal stages, use the same formula with $\Delta v/2$ and square the result.
solution: |
  The liftoff mass is the same either way, so the payloads compare as the payload fractions do. Both come from $\pi = (1/R - \varepsilon)/(1 - \varepsilon)$ with $1/R = e^{-\Delta v/v_e}$ and $v_e = I_{sp}\,g_0$.

  **One stage** has to supply all of the $\Delta v$: $\pi_\text{one} = \dfrac{e^{-{{dv}}/({{isp}} \times 9.80665)} - {{eps}}}{1 - {{eps}}} = {{p1}}$

  **Two stages** supply half each, and their fractions multiply: $\pi_\text{two} = \left(\dfrac{e^{-{{dv}}/(2 \times {{isp}} \times 9.80665)} - {{eps}}}{1 - {{eps}}}\right)^2 = {{p2}}$

  The ratio is ${{p2}} / {{p1}} \approx {{gain:3}}$.

  So even with technology good enough for a single stage to make it, cutting the vehicle in two multiplies the payload. That's why single-stage-to-orbit vehicles have stayed on paper.
```

## When the stages aren't alike

Real stages aren't identical, though, and for them an equal split isn't the best one. The same Lagrange argument tells us what is, with a little more algebra.

:::derivation[Unequal stages]
Let stage $i$ have its own $\varepsilon_i$ and $v_{ei}$. The thing we're maximizing is still $\sum_i \ln\pi_i(x_i)$, and the derivative of term $i$ is what it was before, with $\varepsilon_i$ in place of $\varepsilon$ and $e^{x_i}$ written as the mass ratio $R_i$:

$$f_i'(x_i) = -\frac{1}{1 - \varepsilon_i R_i}$$

What's changed is the constraint. Each stage now contributes $v_{ei}\,x_i$, so the constraint is $\sum_i v_{ei}\,x_i = \Delta v$, and its derivative with respect to $x_i$ is $v_{ei}$, where before it was 1. The Lagrange condition becomes

$$-\frac{1}{1 - \varepsilon_i R_i} = \nu\,v_{ei}$$

The left side is negative (the mass ratio is below $1/\varepsilon_i$, so the bottom is positive), which means $\nu$ is negative. It's tidier to work with a positive number, so write $k = -\nu > 0$. Then $1 - \varepsilon_i R_i = 1/(k\,v_{ei})$, so $\varepsilon_i R_i = 1 - 1/(k\,v_{ei}) = (k\,v_{ei} - 1)/(k\,v_{ei})$, and dividing by $\varepsilon_i$,

$$R_i = \frac{k\,v_{ei} - 1}{k\,v_{ei}\,\varepsilon_i}$$

That's every stage's mass ratio in terms of one unknown number, $k$, and $k$ is fixed by making the stages add up to the right total, $\sum_i v_{ei}\ln R_i = \Delta v$. Nobody solves that by hand. In practice it's done numerically, trying values of $k$ until the sum comes out right.

If the stages are identical, every $R_i$ comes out the same and we're back at the equal split.
:::

Here's what the result says. The best mass ratio for stage $i$ is

$$R_i = \frac{k\,v_{ei} - 1}{k\,v_{ei}\,\varepsilon_i}$$

where $k$ is one positive number shared by all the stages. A smaller $\varepsilon_i$ on the bottom makes $R_i$ bigger. So does a larger $v_{ei}$, which you can see by writing the same thing as $(1 - 1/(k\,v_{ei}))/\varepsilon_i$. So the stage with the lighter structure or the faster exhaust gets the *larger* mass ratio, and a larger share of the $\Delta v$ with it.

Upper stages have the faster exhaust, because their engines only ever run in vacuum and can have large nozzles. The Falcon 9's second stage has the lighter structure as well, and that's why it provided about 6.5 of the rocket's 10 km/s. The result also fits with where hydrogen is used. Its high $I_{sp}$ pays off most in the stage where the $\Delta v$ is concentrated, and it turns up on upper stages again and again: the J-2 on the Saturn V's second and third stages, the RL10 on Centaur.

:::rule[Staging in practice]
- Two stages is the usual choice for Earth orbit, and three for heavy or high-energy missions. The Saturn V, sending Apollo to the Moon, had three.
- The upper stage typically provides more than half of the $\Delta v$.
- The optimum is flat: moving a few hundred m/s from one stage to another costs little payload. Engineers spend that freedom on other things, such as a slower first stage that's easier to recover.
:::

```problem
id: who-gets-more
type: self
level: 2
prompts:
  - |
    A two-stage rocket has a kerosene first stage ($I_{sp} \approx 300\,\text{s}$ averaged over the climb, $\varepsilon = 0.07$) and a hydrogen upper stage ($I_{sp} = 450\,\text{s}$, $\varepsilon = 0.10$). Without calculating, argue which stage the optimal division favors, and say why the answer isn't obvious.
  - |
    Explain, using the optimal-staging result, why upper stages usually deliver more than half of a launch vehicle's $\Delta v$.
rubric:
  - The optimum gives a larger mass ratio (and share of the Δv) to the stage with the higher exhaust velocity and to the stage with the lower structural coefficient
  - For the general question, upper stages have engines designed for vacuum, with large nozzles and so a faster exhaust, and that earns them the larger share (a lighter structure, where they have one, adds to it)
  - For the kerosene-and-hydrogen question, the two effects conflict (better $I_{sp}$, heavier structure); the 50% advantage in $I_{sp}$ is large, so the upper stage still takes the larger share
  - (Bonus) The optimum is flat, so modest departures from it cost little
solution: |
  The optimal mass ratio is $R_i = (k v_{ei} - 1)/(k v_{ei}\varepsilon_i)$, with the same $k$ for every stage. So a stage gets a larger mass ratio if its exhaust velocity is higher or its structural coefficient is lower. Upper stages win on the first count, since their engines run only in vacuum and can have large nozzles, and so they usually take more than half of the $\Delta v$. The Falcon 9's second stage wins on the second count too, with an $\varepsilon$ of 0.036 against the first stage's 0.059.

  Put a hydrogen upper stage on a kerosene first stage and the two effects pull in opposite directions, which is why that case isn't obvious. The hydrogen stage has 50% more exhaust velocity (450 s against about 300 s) but a heavier structure ($\varepsilon$ of 0.10 against 0.07). The advantage in exhaust velocity is much the larger of the two, so the optimum still gives the upper stage the larger share. This is the classic design with a hydrogen upper stage, as on the Saturn V, the Ariane rockets and the Atlas V with its Centaur.
```

```problem
id: ask-less-of-the-booster
level: 3
cases:
  - {fuel: kerosene, v2: 3400, e0: 0.035}
  - {fuel: kerosene, v2: 3400, e0: 0.095}
  - {fuel: hydrogen, v2: 4350, e0: 0.075}
  - {fuel: hydrogen, v2: 4350, e0: 0.145}
params:
  de: {range: [0, 0.015], step: 0.005}
  e1: {range: [0.05, 0.07], step: 0.005}
  M: {range: [500, 900], step: 20}
  da: {range: [3900, 4300], step: 50}
  db: {range: [2900, 3100], step: 50}
derived:
  e2: round(e0 + de, 3)
  a2: 9400 - da
  b2: 9400 - db
  pa1: (exp(-da / 2900) - e1) / (1 - e1)
  pa2: (exp(-a2 / v2) - e2) / (1 - e2)
  pb1: (exp(-db / 2900) - e1) / (1 - e1)
  pb2: (exp(-b2 / v2) - e2) / (1 - e2)
  la: M * pa1 * pa2
  lb: M * pb1 * pb2
  change: lb - la
require: abs(change) > 1.2
prompt: |
  A two-stage rocket is being drawn up with a mass of ${{M}}\,\text{t}$ on the pad and $9{,}400\,\text{m/s}$ of $\Delta v$ to find. In the first plan the first stage gives ${{da}}\,\text{m/s}$ of that.

  The people who have to bring the first stage home would like it to let go earlier, after only ${{db}}\,\text{m/s}$, because a slower stage is easier to turn around and land. The second stage would be made larger and take over the rest. The mass on the pad stays the same.

  | | Exhaust velocity | Structural coefficient |
  |:--|:--:|:--:|
  | First stage | $2{,}900\,\text{m/s}$ | ${{e1}}$ |
  | Second stage ({{fuel}}) | ${{v2}}\,\text{m/s}$ | ${{e2}}$ |

  Assume each stage can be built just as lightly at its new size. What does the change do to the payload? Give the difference in metric tons, negative if payload is lost.
answer: change
unit: t
abs: 0.15
hints:
  - Each plan has its own payload. What share of the ${{M}}\,\text{t}$ gets through both stages?
  - For one stage the share is $(1/R - \varepsilon)/(1 - \varepsilon)$, and $1/R$ comes from the $\Delta v$ it has to give.
  - Keep four figures. You're after the difference between two numbers of similar size.
solution: |
  The mass on the pad is fixed, so the payload goes with the payload fraction, and we need that for both plans. Each stage's share is $(e^{-\Delta v/v_e} - \varepsilon)/(1 - \varepsilon)$, and the two shares multiply.

  | | First stage's share | Second stage's share | Payload |
  |:--|:--:|:--:|:--:|
  | First plan, ${{da}}$ and ${{a2}}\,\text{m/s}$ | ${{pa1}}$ | ${{pa2}}$ | ${{la}}\,\text{t}$ |
  | Early release, ${{db}}$ and ${{b2}}\,\text{m/s}$ | ${{pb1}}$ | ${{pb2}}$ | ${{lb}}\,\text{t}$ |

  So the change is worth ${{change:.1f}}\,\text{t}$ of payload.

  You can see which way it will go from the second stage. If it's light and has a fast exhaust, the best division gives it more of the work anyway, and letting the first stage off early gains payload. If it's heavy for its size, it runs into its own ceiling, $v_e\ln(1/\varepsilon)$, and every bit of work we hand it costs more than the last.
```

## Serial and parallel staging

So far the stages have been stacked one on another and fired in turn, which is serial staging. There's another way to arrange them. In [[parallel-staging]], boosters are attached to the side of a core stage and everything burns from liftoff. The boosters are smaller or burn faster, so they run dry first and fall away, and the core carries on alone.

A lot of rockets work this way. The Soyuz lights its core and its four boosters together on the pad. The Space Shuttle did the same with its two solid boosters, which gave most of its liftoff thrust. The Atlas V and Ariane 6 have solid boosters too, and the Falcon Heavy is three Falcon 9 cores side by side. The figure shows the two arrangements in flight.

::figure[The two ways of stacking stages. In serial staging each stage lights only when the one below has been dropped. In parallel staging the core and the boosters all light on the pad, and the boosters fall away when they're empty.]{src="figures/staging-serial-parallel.svg" alt="Serial and parallel staging, each in two frames. Serial: the first stage burns at liftoff; then it drops away and the second stage lights in flight. Parallel: the core and two side boosters all burn from liftoff; then the empty boosters fall away and the core burns on."}

How do we put the rocket equation, $\Delta v = v_e \ln(m_0/m_f)$, to work on a vehicle with two different kinds of engine burning at once? It wants one exhaust velocity, and we have two. But while the boosters and the core burn together, the vehicle doesn't know which nozzle its thrust is coming from. It feels the total thrust and loses mass at the total rate. So the combination behaves like a single engine with an exhaust velocity of its own.

:::think
What is it? Say the core burns $\dot m_c$ kilograms a second at $v_c$ and the boosters together burn $\dot m_b$ at $v_b$.

```formula
lhs: v_{e,\text{eff}}
answer: (mc * vc + mb * vb) / (mc + mb)
vars: [mc, vc, mb, vb]
symbols: {mc: \dot m_c, vc: v_c, mb: \dot m_b, vb: v_b}
catch:
  - answer: (vc + vb) / 2
    say: That's right if the two burn propellant equally fast. Boosters usually burn far more of it.
  - answer: mc * vc + mb * vb
    say: That's the total thrust. What do you divide a thrust by to get an exhaust velocity?
  - answer: vc + vb
    say: Exhaust velocities don't add. Two identical engines side by side have the same one as either alone.
```

---

An exhaust velocity is a thrust divided by a mass flow, $v_e = F/\dot m$, so take the total of each:

$$v_{e,\text{eff}} = \frac{F_\text{core} + F_\text{boosters}}{\dot m_\text{core} + \dot m_\text{boosters}} = \frac{\dot m_c\,v_c + \dot m_b\,v_b}{\dot m_c + \dot m_b}$$

It's the average of the two exhaust velocities weighted by mass flow. Whichever engines pour out more mass count for more.
:::

We use the [[rocket-equation|rocket equation]] with that $v_{e,\text{eff}}$ for the phase when everything burns, take the empty boosters off the mass, and use it again with the core's own $v_e$ for the rest of the core's burn.

| | Serial | Parallel |
|---|---|---|
| Engines lit | one stage at a time; upper stage starts in flight | all at liftoff, checked on the pad |
| Vehicle shape | tall and slender | short and wide |
| Efficiency | each stage's engines suit its altitude | core engines spend the booster phase at low altitude, partly lifting the boosters |
| Typical use | almost every launch vehicle's upper stage | adding liftoff thrust to an existing core |

The first row is the big attraction of parallel staging. Whether an engine will start in flight is an expensive thing to be unsure about, and here the question is answered on the ground, with the vehicle still held down. The other attraction is that one core design can fly with no boosters, or two, or four, depending on how heavy the payload is. What you pay is in the third row: some of the core's propellant goes into lifting the boosters.

```problem
id: parallel-ve
level: 2
params:
  Fc: {range: [800, 2500], step: 50}
  ic: {range: [300, 440], step: 5}
  Fb: {range: [1500, 12000], step: 100}
  ib: {range: [240, 290], step: 5}
derived:
  mc: 1000 * Fc / (ic * g0)
  mb: 1000 * Fb / (ib * g0)
  ve: 1000 * (Fc + Fb) / (mc + mb)
  isp: ve / g0
require: mb > 1.5 * mc
prompt: |
  A core stage (${{Fc}}\,\text{kN}$, $I_{sp} = {{ic}}\,\text{s}$) lifts off together with boosters (${{Fb}}\,\text{kN}$ in total, $I_{sp} = {{ib}}\,\text{s}$). What effective exhaust velocity should go into the rocket equation while they burn together?
answer: ve
unit: m/s
hints:
  - Find each mass flow from $\dot m = F/(I_{sp}\,g_0)$.
  - The combination's $v_e$ is the total thrust divided by the total mass flow.
solution: |
  We need the total thrust and the total mass flow. The thrusts are given, and each mass flow comes from $\dot m = F/(I_{sp}\,g_0)$, with the thrust converted to newtons. For the core that's ${{Fc}} \times 1{,}000 / ({{ic}} \times 9.80665) = {{mc:5}}\,\text{kg/s}$, and the same sum for the boosters gives ${{mb:5}}\,\text{kg/s}$. Then

  $$v_{e,\text{eff}} = \frac{ ({{Fc}} + {{Fb}}) \times 1{,}000 }{ {{mc:5}} + {{mb:5}} } \approx {{ve}}\,\text{m/s}$$

  That's ${{isp:3}}\,\text{s}$, closer to the boosters' figure than the core's, because the boosters supply most of the mass flow.
```

```problem
id: light-the-core-late
level: 3
params:
  pb: {range: [440, 500], step: 10}
  sb: {range: [70, 80], step: 2}
  pc: {range: [150, 180], step: 5}
  sc: {range: [13, 17], step: 1}
  top: {range: [25, 40], step: 1}
  vb: {range: [2600, 2700], step: 50}
  vc: {range: [3900, 4100], step: 50}
  tb: {range: [120, 135], step: 5}
  fl: {range: [300, 340], step: 10}
derived:
  cp: fl * tb / 1000
  m0: pb + sb + pc + sc + top
  gone: pb + cp
  mA: m0 - gone
  veff: (pb * vb + cp * vc) / gone
  dA: veff * ln(m0 / mA)
  mB: mA - sb
  mC: sc + top
  dB: vc * ln(mB / mC)
  par: dA + dB
  mD: m0 - pb
  dD: vb * ln(m0 / mD)
  mE: mD - sb
  dE: vc * ln(mE / mC)
  ser: dD + dE
  more: ser - par
  Fb: pb * vb / tb
  W: m0 * 9.81
  tw: Fb / W
  Fc: fl * vc / 1000
  WE: mE * 9.81
require: [tw > 1.22, tw < 1.45]
prompt: |
  A heavy launcher has two solid boosters strapped to a hydrogen core, and everything lights on the pad.

  | | Boosters, together | Core |
  |:--|:--:|:--:|
  | Propellant | ${{pb}}\,\text{t}$ | ${{pc}}\,\text{t}$ |
  | Empty mass | ${{sb}}\,\text{t}$ | ${{sc}}\,\text{t}$ |
  | Exhaust velocity, average | ${{vb}}\,\text{m/s}$ | ${{vc}}\,\text{m/s}$ |
  | How it burns | all of it in ${{tb}}\,\text{s}$ | ${{fl}}\,\text{kg/s}$ until it runs out |

  The core carries ${{top}}\,\text{t}$ on top of it. The boosters drop off the moment they're empty.
steps:
  - ask: |
      Leaving gravity and the air aside, what $\Delta v$ has the rocket gained by the time the core runs dry?
    answer: par
    unit: m/s
    tolerance: 0.01
    hints:
      - There are two burns to add up, one with everything lit and one with the core alone. What does the rocket weigh at each end of both?
      - How much of the core's propellant has gone by the time the boosters are empty?
    solution: |
      While everything burns, the core gets through ${{fl}} \times {{tb}}/1{,}000 = {{cp}}\,\text{t}$ and the boosters through all of theirs, so the mass falls from ${{m0}}$ to ${{mA}}\,\text{t}$. The exhaust velocity for that phase is the average of the two, weighted by how much of each goes out:

      $$v_{e,\text{eff}} = \frac{ {{pb}} \times {{vb}} + {{cp}} \times {{vc}} }{ {{pb}} + {{cp}} } \approx {{veff}}\,\text{m/s}$$

      That gives ${{veff}} \times \ln({{m0}}/{{mA}}) \approx {{dA}}\,\text{m/s}$. Then the empty boosters go, and the core burns alone from ${{mB}}$ down to ${{mC}}\,\text{t}$, for another ${{vc}} \times \ln({{mB}}/{{mC}}) \approx {{dB}}\,\text{m/s}$. The total is about ${{par}}\,\text{m/s}$.
  - ask: |
      Somebody suggests lighting the core only when the boosters have dropped away. How much more $\Delta v$ would that give?
    answer: more
    unit: m/s
    abs: 25
    hints:
      - Now the boosters carry the core with full tanks.
    solution: |
      Now the boosters burn by themselves, from ${{m0}}$ to ${{mD}}\,\text{t}$, and give ${{dD}}\,\text{m/s}$. The core starts full, with the boosters gone, and burns from ${{mE}}$ to ${{mC}}\,\text{t}$ for ${{dE}}\,\text{m/s}$. That's about ${{ser}}\,\text{m/s}$, or ${{more:3}}\,\text{m/s}$ more.

      It has to be more, because none of the core's propellant is spent on moving the boosters.
  - ask: |
      Before anybody gets excited, check that the rocket still leaves the ground. What would its thrust-to-weight ratio be at liftoff with the core not lit? (Take $g = 9.81\,\text{m/s}^2$, and the boosters' thrust as steady.)
    answer: tw
    tolerance: 0.03
    hints:
      - You know how much propellant the boosters burn, in what time, and at what exhaust velocity.
    solution: |
      The boosters burn ${{pb}}\,\text{t}$ in ${{tb}}\,\text{s}$, so their thrust is

      $$F = \dot m\,v_e = \frac{ {{pb}} }{ {{tb}} } \times {{vb}} \approx {{Fb}}\,\text{kN}$$

      against a weight of ${{m0}} \times 9.81 \approx {{W}}\,\text{kN}$. That's ${{tw:3}}$, inside the usual 1.2 to 1.5.

      So it would fly, and on paper it gains. What it gives up is the reason the core is lit on the pad in the first place: if a hydrogen engine is going to refuse to start, you'd like to find out while the rocket is still bolted down. Some of the gain would go back to gravity, too. Alone, the core pushes with ${{Fc}}\,\text{kN}$ on a rocket that still weighs ${{WE}}\,\text{kN}$ when the boosters leave, and the later it starts, the longer that lasts.
```

:::recap
- The structural coefficient $\varepsilon = m_s/(m_s + m_p)$ limits a single stage to $\Delta v = v_e\ln(1/\varepsilon)$, about 8 to 10 km/s, which leaves too little margin for orbit.
- A stage's mass ratio is $R = (1 + \lambda)/(\varepsilon + \lambda)$ and its payload fraction is $(1/R - \varepsilon)/(1 - \varepsilon)$. In a stack the fractions multiply.
- Two stages make orbit routine instead of marginal, and a third adds little.
- Identical stages should divide the $\Delta v$ equally. Otherwise a higher $v_e$ or a lower $\varepsilon$ earns a stage a larger share, and it's usually the upper stage that takes more.
- Parallel staging lights the core and the boosters together on the ground and drops the boosters when they're empty. While core and boosters burn together, the mass-flow-weighted $v_e$ applies.
:::
