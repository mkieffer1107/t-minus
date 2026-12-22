---
id: staging
title: Staging
summary: Why a rocket throws away its empty tanks on the way up, how much payload that buys, and how to split the Δv between the stages.
minutes: 40
prereqs:
  - delta-v-budgets
  - optimization
exercises:
  - rocket-equation
  - optimization
  - specific-impulse
objectives:
  - Show why a single stage to orbit is marginal with chemical propellants
  - Compute the Δv of a multi-stage vehicle from structural coefficients and payload ratios
  - Find the best division of Δv between stages with given $I_{sp}$ and structure
  - Compare serial and parallel staging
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
Take a stage with structural coefficient $\varepsilon$ and give it no payload at all. What's the largest $\Delta v$ it can deliver? Put numbers in for $\varepsilon = 0.08$ and $I_{sp} = 340\,\text{s}$ (a generous figure for a kerosene engine, averaged over the climb).

---

With no payload, the stage starts as structure plus propellant, $m_0 = m_s + m_p$, and ends as bare structure, $m_f = m_s$. So its mass ratio is $(m_s + m_p)/m_s$, and that's just $\varepsilon$ turned upside down, $1/\varepsilon$. The exhaust velocity is $v_e = I_{sp}\,g_0 = 340 \times 9.807 = 3{,}334\,\text{m/s}$, and the rocket equation gives

$$\Delta v_\text{max} = v_e \ln\frac{1}{\varepsilon} = 340 \times 9.807 \times \ln 12.5 \approx 3{,}334 \times 2.53 \approx 8{,}400\,\text{m/s}$$

That's $8.4\,\text{km/s}$, a kilometer per second short of the $9.4$ we need, before a single kilogram of payload has gone on board. Payload can only make it worse, because it's more mass left at burnout.
:::

So $v_e \ln(1/\varepsilon)$ is a ceiling, set by how the stage is built and by nothing else. For $\varepsilon = 0.08$ the mass ratio can't pass 12.5, and with a kerosene engine that's $8.4\,\text{km/s}$. This is the case against a [[single-stage-to-orbit]] vehicle, and I should be careful about what the case is. It isn't that such a vehicle is impossible. Build the stage lighter, with $\varepsilon$ down at 0.05, and get $I_{sp}$ up to 350 s, and the empty stage can reach about $10.3\,\text{km/s}$, which clears orbit. But the room that leaves for payload is a percent or two of the liftoff mass, and structural mass always grows during development. Designers allow for 20 to 30% growth in a new design, and a structure that comes out about 30% heavier than planned has eaten the whole payload. Several single-stage designs have been studied seriously, and none has flown to orbit.

To see why the room is so small, let's put the payload back and find the mass ratio. With payload, the stage lifts off at $m_0 = m_L + m_s + m_p$ and burns out at $m_f = m_L + m_s$. Divide the top and the bottom of $m_0/m_f$ by $m_s + m_p$. On top, $m_L/(m_s + m_p)$ is $\lambda$ and the rest is 1. On the bottom, $m_L/(m_s+m_p)$ is $\lambda$ again and $m_s/(m_s + m_p)$ is $\varepsilon$:

$$\frac{m_0}{m_f} = \frac{m_L + (m_s + m_p)}{m_L + m_s} = \frac{1 + \lambda}{\varepsilon + \lambda}$$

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

## How much of the rocket is payload

The number a customer cares about is the overall [[payload-fraction]], $\pi = m_L/m_0$, the share of what stood on the pad that ends up in orbit. We'd like it in terms of the two things we know about a stage, its mass ratio and its $\varepsilon$.

Take one stage. Everything that isn't payload is the stage itself, so $m_s + m_p = m_0 - m_L$, and the structure is $\varepsilon$ of that: $m_s = \varepsilon\,(m_0 - m_L)$. The burnout mass is payload plus structure, $m_f = m_L + m_s$. Divide it by $m_0$, writing $\pi$ wherever $m_L/m_0$ turns up:

$$\frac{m_f}{m_0} = \frac{m_L + \varepsilon\,(m_0 - m_L)}{m_0} = \pi + \varepsilon(1 - \pi)$$

The left side is one over the mass ratio, which the rocket equation gives us. To get $\pi$ alone, multiply out the bracket, $\pi + \varepsilon - \varepsilon\pi$, move the bare $\varepsilon$ to the left, and divide by $1 - \varepsilon$:

$$\frac{m_f}{m_0} - \varepsilon = \pi\,(1 - \varepsilon) \qquad\Longrightarrow\qquad \pi = \frac{m_f/m_0 - \varepsilon}{1 - \varepsilon}$$

Try it on the Falcon 9 second stage, where we can count the answer directly. Its mass ratio was 6.66, so $m_f/m_0 = 0.1502$, and its $\varepsilon$ is 0.0359. The formula gives $(0.1502 - 0.0359)/(1 - 0.0359) \approx 0.119$, and 15 t of payload on a 126.5 t stack is $15/126.5 \approx 0.119$. Good.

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
  A single stage has mass ratio `R` $= m_0/m_f$ and structural coefficient `eps`. Write its payload fraction $m_L/m_0$.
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

## Serial and parallel staging

So far the stages have been stacked one on another and fired in turn, which is serial staging. There's another way to arrange them. In [[parallel-staging]], boosters are attached to the side of a core stage and everything burns from liftoff. The boosters are smaller or burn faster, so they run dry first and fall away, and the core carries on alone.

A lot of rockets work this way. The Soyuz lights its core and its four boosters together on the pad. The Space Shuttle did the same with its two solid boosters, which gave most of its liftoff thrust. The Atlas V and Ariane 6 have solid boosters too, and the Falcon Heavy is three Falcon 9 cores side by side. The figure shows the two arrangements in flight.

::figure[The two ways of stacking stages. In serial staging each stage lights only when the one below has been dropped. In parallel staging the core and the boosters all light on the pad, and the boosters fall away when they're empty.]{src="figures/staging-serial-parallel.svg" alt="Serial and parallel staging, each in two frames. Serial: the first stage burns at liftoff; then it drops away and the second stage lights in flight. Parallel: the core and two side boosters all burn from liftoff; then the empty boosters fall away and the core burns on."}

How do we put the rocket equation, $\Delta v = v_e \ln(m_0/m_f)$, to work on a vehicle with two different kinds of engine burning at once? It wants one exhaust velocity, and we have two. But while the boosters and the core burn together, the vehicle doesn't know which nozzle its thrust is coming from. It feels the total thrust and loses mass at the total rate. So the combination behaves like a single engine whose exhaust velocity is the total thrust divided by the total mass flow:

$$v_{e,\text{eff}} = \frac{F_\text{core} + F_\text{boosters}}{\dot m_\text{core} + \dot m_\text{boosters}}$$

Each thrust is its own $\dot m\,v_e$, so the top is $\dot m_\text{core}\,v_{e,\text{core}} + \dot m_\text{boosters}\,v_{e,\text{boosters}}$, and the whole thing is the average of the two exhaust velocities weighted by mass flow. Whichever engines pour out more mass count for more. We use the [[rocket-equation|rocket equation]] with that $v_{e,\text{eff}}$ for the phase when everything burns, take the empty boosters off the mass, and use it again with the core's own $v_e$ for the rest of the core's burn.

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

:::recap
- The structural coefficient $\varepsilon = m_s/(m_s + m_p)$ limits a single stage to $\Delta v = v_e\ln(1/\varepsilon)$, about 8 to 10 km/s, which leaves too little margin for orbit.
- A stage's mass ratio is $R = (1 + \lambda)/(\varepsilon + \lambda)$ and its payload fraction is $(1/R - \varepsilon)/(1 - \varepsilon)$. In a stack the fractions multiply.
- Two stages make orbit routine instead of marginal, and a third adds little.
- Identical stages should divide the $\Delta v$ equally. Otherwise a higher $v_e$ or a lower $\varepsilon$ earns a stage a larger share, and it's usually the upper stage that takes more.
- Parallel staging lights the core and the boosters together on the ground and drops the boosters when they're empty. While core and boosters burn together, the mass-flow-weighted $v_e$ applies.
:::
