---
id: booster-recovery
title: "Booster Recovery: Boostback, Entry and Landing"
summary: The burns and maneuvers that bring a first stage back for reuse, and what carrying the propellant for them costs in payload.
minutes: 36
prereqs:
  - powered-descent
  - reentry
  - staging
exercises:
  - staging
  - reentry
  - powered-descent
objectives:
  - Describe what the boostback, entry and landing burns are for, and their rough Δv
  - Explain why the entry burn exists, using the way heating and dynamic pressure scale with speed
  - Explain how grid fins and body lift steer a stage with its engines off
  - Compute the payload penalty of reserving propellant for recovery
  - Compare return-to-launch-site, downrange ship and tower-catch recovery
terms:
  - boostback-burn
  - entry-burn
  - landing-burn
  - return-to-launch-site
  - droneship-landing
  - recovery-propellant-reserve
  - tower-catch
notes: "Why the entry burn (cut speed before dense air: heating ∝ v³). Propellant reserved at staging has a
  mass ratio effect on stage 1 Δv, hence payload loss (about 30-40% for RTLS, 15-30% for a ship landing). Widget recovery-timeline (built for
  this lesson): simulated F9-like booster, RTLS/ship landing, entry burn on/off. Its starting states are rough
  reconstructions from webcast figures; all recovery numbers in the text are hedged as approximate."
---

A Falcon 9 can put about 22.8 metric tons into low Earth orbit if its first stage is thrown away after use. Land that stage on a ship at sea instead, and the figure drops to about 17.5 metric tons. So bringing the booster home costs nearly a quarter of the payload, and the operator accepts that, because the booster is most of what the rocket costs, and some boosters have now flown more than thirty times.

Where do those five metric tons go? You might guess the landing burn, the dramatic part at the very end, which we worked out in [powered descent](lesson:powered-descent). But that turns out to be the cheap part. The expensive maneuvers happen earlier, 40 to 100 kilometers up, and every one of them follows from physics we already have.

## The sequence of maneuvers

Picture the booster at the moment the second stage leaves it. It's roughly 65–70 km up and moving at something like 1.6–2.3 km/s, and most of that motion is carrying it away from the launch site, because that's the way the rocket was going. Its engines point backward along its path, which is the wrong way around for slowing down. So the first thing it does is flip: small cold-gas thrusters turn the whole stage around until the engines face the direction of travel.

What comes next depends on where it's going to land. If it's going back to the launch site, it has to undo all of that downrange motion and then some, so it lights three engines for a [[boostback-burn|boostback burn]], which cancels the downrange velocity and sends the stage back the way it came. (A stage headed for a ship sometimes flies a partial boostback too.) Then the engines go quiet. The stage is still rising, and it coasts up over an apogee of very roughly 100–140 km with its grid fins deployed, and starts to fall.

On the way down it meets the atmosphere again. Somewhere between 70 and 40 km, where the air is beginning to thicken, three engines fire once more, and because the stage is now falling engines-first, their thrust pushes straight back against its motion. That's the [[entry-burn|entry burn]], and the next section is about why it's needed. After it the engines shut down, and the stage drops through the lower atmosphere, steered by its grid fins, while drag slows it toward its terminal speed. Last comes the [[landing-burn|landing burn]], on one engine (on some flights three, cut back to one before touchdown), [[hoverslam|timed to reach zero speed exactly at the ground]], while guidance of the kind in [landing guidance](lesson:landing-guidance) takes out whatever position error is left.

The drawing traces both kinds of recovery along their paths, with the burns in color.

::figure[The burns of a returning booster along its path. Going back to the launch site takes a boostback burn to reverse the stage, a coast over apogee, an entry burn, an unpowered fall through the air and a landing burn. A stage landing on a ship downrange skips the boostback.]{src="figures/booster-recovery-profile.svg" alt="A side view, not to scale. The ascent rises from the launch site to stage separation, where the second stage continues toward orbit. For a return to the launch site the booster flips, fires a short boostback burn that reverses it, coasts back over a high apogee with its grid fins out, fires an entry burn on the way down, falls through an aerodynamic descent and fires a landing burn just above a landing zone near the launch site. For a ship landing the booster coasts on downrange without a boostback, then fires an entry burn and a landing burn above a ship at sea."}

Which of the two gets flown is decided mission by mission. In [[return-to-launch-site]] (RTLS) recovery the stage flies all the way back to a pad near where it took off. In a [[droneship-landing|landing at sea]], an uncrewed ship waits near where the stage would come down anyway, several hundred kilometers downrange, and the stage only has to aim for it.

::widget{name="recovery-timeline"}

This figure is a simulation of a point-mass booster over a round Earth, with drag, a 25.6 t dry mass and engines like the Merlin. I should say plainly that its starting states are rough reconstructions from figures shown on public launch webcasts, so its numbers are approximately right and no more; they aren't flight data. The pattern in them holds up anyway, and the biggest piece of it is something you can predict yourself.

:::think
Run the RTLS case. In the simulation the boostback alone burns more propellant than the entry and landing burns put together, about 29 t against 10 t. Let's see whether we should have expected that. At separation the RTLS stage is moving at 1.65 km/s, climbing at 40° above the horizontal. What's the *least* Δv a boostback could possibly need? And why does the real one need more?

---

What carries the stage away from the site is the horizontal part of its velocity, $1.65 \cos 40° \approx 1.26\,\text{km/s}$, and just stopping that costs 1.26 km/s. The vertical part can be left alone, since gravity will turn it around during the coast.

But a stopped stage, 60–100 km downrange, would simply fall straight down into the sea where it is. So the burn also has to send it back, fast enough to cover that distance in the few minutes it spends coasting over apogee. Covering 80 km in four minutes, for instance, takes $80{,}000\,\text{m}/240\,\text{s} \approx 330\,\text{m/s}$. Add the two together and the boostback needs something like 1.5–2 km/s, far more than anything else in the recovery.
:::

Here's what the simulation gets for each burn. The boostback comes out where the estimate put it, 1.26 plus a few hundred meters per second:

| Burn | Engines | Purpose | Rough Δv (simulated) |
|---|:--:|---|:--:|
| Boostback (RTLS) | 3 | reverse ≈ 1.3 km/s of downrange velocity and come back | ≈ 1.6–1.7 km/s |
| Entry | 3 | cut speed before the dense air | ≈ 0.25 (RTLS) – 1 km/s (ship) |
| Landing | 1 | stop from near-terminal speed, plus gravity loss | ≈ 0.5 km/s |

(A real stage coming back to the launch site spends more on its entry burn than this simulated one, nearer 0.5 km/s.)

The landing line is the burn of [powered descent](lesson:powered-descent), whose Δv was

$$\Delta v_{\text{burn}} = v + g\,t_b$$

the descent speed $v$ it has to cancel, plus the gravity loss $g\,t_b$ it pays for holding the stage up through the $t_b$ seconds of the burn. Half a kilometer per second is small next to the boostback, which is what I meant at the start by the cheap part.

```problem
id: boostback-propellant
level: 2
params:
  v: {range: [1400, 1900], step: 50}
  gam: {range: [30, 45], step: 5}
  vret: {range: [250, 500], step: 50}
  m0: {range: [65, 80], step: 1}
derived:
  vh: v * cosd(gam)
  dv: vh + vret
  ve: 2950
  ratio: exp(dv / ve)
  mf: m0 / ratio
  mp: m0 - mf
prompt: |
  At separation a booster of mass ${{m0}}\,\text{t}$ is moving at ${{v}}\,\text{m/s}$, ${{gam}}°$ above the horizontal, away from the launch site. Its boostback burn has to cancel the horizontal velocity and then add ${{vret}}\,\text{m/s}$ back toward the site. With $v_e = 2{,}950\,\text{m/s}$, and ignoring the effect of gravity during a horizontal burn, how many metric tons of propellant does the boostback burn?
answer: mp
unit: t
hints:
  - Only the horizontal part of the velocity, $v\cos\gamma$, has to be canceled.
  - Then the rocket equation gives the final mass, $m_f = m_0 e^{-\Delta v/v_e}$.
solution: |
  Only the horizontal part of the velocity is carrying the stage away, so that's what the burn has to cancel: ${{v}}\cos {{gam}}° = {{vh:4}}\,\text{m/s}$. On top of it goes the return velocity, so the whole burn is

  $$\Delta v = {{vh:4}} + {{vret}} = {{dv:4}}\,\text{m/s}$$

  The rocket equation turns that into a mass ratio, the mass ratio gives the mass left after the burn, and the propellant is whatever is missing:

  $$\frac{m_0}{m_f} = e^{ {{dv:4}}/2{,}950 } \approx {{ratio:4}} \quad\Longrightarrow\quad m_f = {{mf:3}}\,\text{t}, \qquad m_p = {{mp:3}}\,\text{t}$$

  Set that next to a booster that weighs about 26 t empty. It's a big load, and every kilogram of it has to be carried all the way up to separation first.
```

## Why an entry burn?

A stage landing on a ship needs no boostback at all. It just carries on along its arc and comes down near the ship. So why light three engines on the way down?

Because of how fast heating and loads grow with speed. We met both in [reentry](lesson:reentry). The heating rate at the nose, the [[stagnation-point-heating]], goes roughly as

$$\dot q \propto \sqrt{\frac{\rho}{r_n}}\;v^3$$

where $\rho$ is the density of the air and $r_n$ is the radius of the nose. That's the Sutton–Graves correlation, an engineering fit for air, and the [reentry lesson](lesson:reentry) traced its factors to the thin, hot layer of gas at the nose, through which only a small share of the oncoming energy reaches the wall. For us only one thing about it matters, which is that it climbs with the cube of the speed. The aerodynamic load is the [[dynamic-pressure]], $q = \tfrac12\rho v^2$, which goes as the square.

Now follow a booster down from a 140 km apogee. It reaches the upper atmosphere at well over 2 km/s, heading down at about 30° into air that gets denser exponentially as it falls. Left alone, it would arrive in the dense air at close to full speed.

The cube is what makes the burn worth its propellant. Take 40% off the speed, and at the same density what's left of the heating rate is $0.6^3 \approx 22\%$. And the slowing down now happens high up, in the burn itself, where the air is thin, so the stage never meets the dense air at high speed at all. The two effects together are large. In the simulated ship landing, switching the entry burn off raises the peak dynamic pressure about threefold and the peak heating index four- to fivefold. The stage doesn't even land then: it's still doing about 1.7 km/s when the landing burn lights, and it hits the surface at about 180 m/s.

The heating matters a great deal, because a first stage has nothing like a capsule's heat shield. What leads the way down is the engine end, nozzles and plumbing, and that has to come through intact if the stage is going to fly again. The entry burn has a second use there, because its plume sits out in front of the stage, between the engines and the oncoming air, and helps to shield them.

:::think
The propellant is aboard either way. So why not skip the entry burn and just make the landing burn bigger?

---

Because by the time the landing burn could start, the harm is done. Peak heating and peak dynamic pressure come ten to twenty kilometers up, during the unpowered fall, and the landing burn lights only in the last four or five. A burn that's going to protect the stage has to come before the dense air.

Splitting the braking in two has a bonus as well. Between the two burns the air does most of the slowing down, at no cost in propellant: in the simulation the speed drops from about 1.4 km/s to about 0.4 km/s with the engines off. (The simulation holds the drag coefficient fixed. A real booster has more drag at supersonic speeds, and it's down to about 0.3 km/s when its landing burn lights.)
:::

```problem
id: heating-cut
level: 1
quick: true
params:
  v1: {range: [1800, 2600], step: 100}
  dv: {range: [400, 1100], step: 50}
derived:
  v2: v1 - dv
  pct: 100 * (v2 / v1)^3
prompts:
  - |
    A booster's entry burn takes ${{dv}}\,\text{m/s}$ off a speed of ${{v1}}\,\text{m/s}$. At the same air density, what percentage of the original stagnation heating rate is left? (The heating rate is proportional to $v^3$.)
  - |
    Stagnation heating goes as $v^3$ at a fixed density. If an entry burn removes ${{dv}}\,\text{m/s}$ from a speed of ${{v1}}\,\text{m/s}$, what percentage of the heating rate is left?
answer: pct
unit: "%"
hint: Find the new speed, then cube the ratio of the new speed to the old one.
solution: |
  After the burn the speed is ${{v1}} - {{dv}} = {{v2}}\,\text{m/s}$. The density is the same before and after, so everything in the heating law except the speed cancels in the ratio, and we're left with the cube of the speeds:

  $$\frac{\dot q_2}{\dot q_1} = \left(\frac{ {{v2}} }{ {{v1}} }\right)^3 = {{pct:3}}\,\%$$

  A modest cut in speed makes a much bigger cut in heating, and that's what the propellant spent on the way down is buying.
```

## Steering without engines: grid fins and body lift

Between the entry and landing burns the engines are off for about a minute, and the stage still has to steer. The ship or the pad is small, and winds and the errors left over from the earlier burns keep pushing the stage off course. With no engine running, whatever steering it does has to come from the air.

The hardware for it is four [[grid-fin|grid fins]], lattice paddles mounted near the top of the stage. On the way down the top is the trailing end, which is where you want them, because fins at the back keep a body pointing forward, the way the feathers on an arrow do. So they hold the stage steady engines-first, and when they're deflected they tilt it. Why a lattice and not an ordinary flat fin? A lattice of small cells keeps working at supersonic and hypersonic speeds, and it gives a large control force from a compact part that folds flat against the body during the ascent. On the later Falcon 9s the fins are titanium, so that they survive the heating without ablating.

The fins are small, though, and they aren't what moves the stage sideways. The stage's own body does that. A long cylinder flying at an [[angle-of-attack|angle of attack]], tilted a little away from its own velocity, makes a sideways force, so by tilting the stage a few degrees the fins turn it into a crude lifting body.

::figure[Body lift on a stage falling engines-first. Tilted a few degrees from its velocity, the long cylinder makes a small sideways lift; near terminal speed the drag about equals the weight, so the sideways push is about L/D times the weight. Right: a grid fin, the hardware that sets the tilt.]{src="figures/booster-recovery-body-lift.svg" alt="Left: a booster stage falling engines-first, its body tilted by a small angle of attack alpha from the vertical velocity v. Grid fins stick out at the trailing upper end. From the center, drag D points up, weight mg points down, and lift L points sideways. Near terminal speed D is about mg, so the sideways push is about L over D times mg. Right: a grid fin face-on, a rectangular frame filled with a lattice of small cells, on a hinge that rotates it to steer and folds it flat against the body for ascent."}

How big a push can a tilted cylinder give? Look at the forces in the drawing. The stage is falling, so its velocity points down and the drag $D$ points straight up, and near terminal speed the drag nearly balances the weight, $D \approx mg$. Lift is the part of the aerodynamic force at right angles to the velocity, which here makes it horizontal, and its size is the [[lift-to-drag-ratio]] times the drag:

$$L = \frac{L}{D}\,D \approx \frac{L}{D}\,mg$$

Divide by the mass and the sideways acceleration is $(L/D)\,g$. For a cylinder at a small tilt $L/D$ is small, perhaps 0.1–0.3, so the push is gentle: with $L/D = 0.2$ it's $0.2 \times 9.81 \approx 2\,\text{m/s}^2$. But it can be kept up for the whole fall. Held for a minute, starting with no sideways speed, it moves the stage

$$s = \tfrac12 a t^2 = \tfrac12 \times 2 \times 60^2 = 3{,}600\,\text{m} = 3.6\,\text{km}$$

sideways, without spending any propellant.

```problem
id: body-lift-divert
level: 2
params:
  ld: {range: [0.08, 0.3], step: 0.02}
  t: {range: [30, 70], step: 5}
derived:
  a: ld * 9.81
  s: 0.5 * a * t^2
  skm: s / 1000
prompt: |
  During its unpowered descent a booster falls near terminal speed, so drag ≈ weight, and it tilts to get a lift-to-drag ratio of ${{ld}}$, with the lift pointing horizontally. It starts with no sideways velocity. Roughly how far sideways, in km, does it move in ${{t}}\,\text{s}$? ($g = 9.81\,\text{m/s}^2$)
answer: skm
unit: km
hints:
  - At terminal speed $D \approx mg$, so the lift is $L = (L/D)\,mg$.
  - For a constant sideways acceleration starting from rest, $s = \tfrac12 a t^2$.
solution: |
  Near terminal speed the drag is about the weight, so the lift is $(L/D)\,mg$, and dividing by the mass gives the sideways acceleration: $a = (L/D)\,g = {{ld}} \times 9.81 = {{a:4}}\,\text{m/s}^2$.

  That acceleration is steady and the stage starts with no sideways speed, so the distance is the usual one for constant acceleration from rest:

  $$s = \tfrac12 a t^2 = \tfrac12 \times {{a:4}} \times {{t}}^2 \approx {{s:3}}\,\text{m} = {{skm:3}}\,\text{km}$$

  That's steering for no propellant at all, and it's what cleans up the errors left by the boostback and entry burns, so that the landing burn has only a small divert to make.
```

## The payload price of coming home

Now we can go back to the question we started with. Every kilogram of propellant set aside for recovery, the [[recovery-propellant-reserve]], is still in the first stage's tanks when it separates. As far as the climb to orbit is concerned it's dead weight. It adds to the stage's burnout mass, which lowers the stage's [mass ratio](lesson:rocket-equation), so the stage reaches separation going more slowly. The second stage has to make up the missing speed, and the only way it can is by carrying a lighter payload.

To put numbers on that we need the [[rocket-equation|rocket equation]], from [its own lesson](lesson:rocket-equation):

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Apply it to the first stage, with exhaust velocity $v_{e1}$, starting mass $m_0$ and burnout mass $m_f$. Here $m_f$ is everything still there when the first stage's engines cut off: the stage's own dry mass plus the whole loaded upper stage and its payload sitting on top. Now hold back a reserve $m_r$. The starting mass doesn't change, because the reserve was loaded on the pad like the rest of the propellant; it just doesn't get burned. So the burnout mass becomes $m_f + m_r$, and the Δv we lose is the difference between the two cases:

$$\Delta v_{\text{lost}} = v_{e1}\ln\frac{m_0}{m_f} - v_{e1}\ln\frac{m_0}{m_f + m_r} = v_{e1}\ln\left(1 + \frac{m_r}{m_f}\right)$$

The second step uses the rule that a difference of two logarithms is the logarithm of a ratio. Both fractions have $m_0$ on top, so in their ratio $m_0$ cancels, leaving $(m_f + m_r)/m_f$, which is $1 + m_r/m_f$. The starting mass has dropped out completely, and the loss depends only on the reserve as a fraction of the burnout mass.

When the reserve is small next to $m_f$ there's a simpler form still. For small $x$, $\ln(1 + x) \approx x$, so $\Delta v_{\text{lost}} \approx v_{e1}\,m_r/m_f$, and the loss is just proportional to the reserve. Now look at what the reserve is being compared with. It's the burnout mass, which includes the entire loaded upper stage, well over a hundred metric tons on a Falcon 9, and that's why a reserve of tens of metric tons costs only a few metric tons of payload.

```problem
id: reserve-dv-loss
type: expression
level: 1
vars: {ve: [2500, 3200], mf: [100, 200], mr: [5, 60]}
prompt: |
  When it is expended, a first stage burns out with mass `mf` (the dry stage plus everything above it). Recovery leaves an extra mass `mr` unburned. With exhaust velocity `ve`, write the $\Delta v$ that stage 1 loses.
answer: ve * ln(1 + mr / mf)
answerTex: v_e \ln\!\left(1 + \frac{m_r}{m_f}\right)
solution: |
  The starting mass is the same in both cases, so take the difference of the two rocket equations and combine the logarithms into one:

  $$\Delta v_{\text{lost}} = v_e\ln\frac{m_0}{m_f} - v_e\ln\frac{m_0}{m_f + m_r} = v_e \ln\frac{m_f + m_r}{m_f} = v_e\ln\!\left(1 + \frac{m_r}{m_f}\right)$$

  When $m_r \ll m_f$ this is about $v_e\,m_r/m_f$. It's proportional to the reserve, and small, because $m_f$ includes the loaded upper stage.
```

## What the published payloads imply

We can run this backward. The two published payloads, 22.8 t and 17.5 t, should tell us roughly how big Falcon 9's reserve for a ship landing is.

:::example[What reserve do the published payloads imply?]
Use the Falcon 9 reference numbers, with an average exhaust velocity for the first stage (whose $I_{sp}$ runs from its sea-level value to its vacuum value during the climb):

| | Propellant | Dry mass | Average $v_e$ |
|---|:--:|:--:|:--:|
| Stage 1 | 411 t | 25.6 t | $300 \times 9.807 = 2{,}942\,\text{m/s}$ |
| Stage 2 | 107.5 t | 4.0 t | $3{,}413\,\text{m/s}$ |

Assume both missions need the same total ideal $\Delta v$, and that recovery adds an unburned mass $m_r$ to stage 1 at separation. What $m_r$ turns 22.8 t of payload into 17.5 t?

---

Here's the plan. Both missions need the same total Δv, so we work out that total from the expendable case. Then, with the lighter payload, the second stage can do more, and whatever is left of the total is all the first stage has to supply. That fixes the first stage's burnout mass, and the excess over its normal burnout mass is the reserve.

Start with the expendable case, 22.8 t of payload. The second stage starts with its propellant, its dry mass and the payload, $107.5 + 4 + 22.8 = 134.3\,\text{t}$, and burns down to $26.8\,\text{t}$:

$$\Delta v_2 = 3{,}413 \ln(134.3/26.8) \approx 5{,}500\,\text{m/s}$$

The first stage starts with everything, $411 + 25.6 + 134.3 = 570.9\,\text{t}$, and burns its 411 t of propellant to get down to $570.9 - 411 = 159.9\,\text{t}$:

$$\Delta v_1 = 2{,}942 \ln(570.9/159.9) = 3{,}744\,\text{m/s}$$

So the total is $9{,}244\,\text{m/s}$. That's the ideal $\Delta v$, what the rocket equation gives with no losses at all, and it comes out a little short of the 9.4 km/s to orbit, losses included, that we use elsewhere. A gap like that is about what you'd expect from round public figures and one average exhaust velocity per stage. It doesn't matter here, because all we're going to do is compare two cases, and the same rough model sits on both sides.

Now the ship landing, with 17.5 t. The second stage runs from $129.0$ to $21.5\,\text{t}$, a mass ratio of 6.0, which is up from 5.0 because a lighter payload lets the same stage do more:

$$\Delta v_2 = 3{,}413 \ln 6.0 = 6{,}115\,\text{m/s}$$

That leaves the first stage only $9{,}244 - 6{,}115 = 3{,}129\,\text{m/s}$ to supply. To turn that back into masses, divide by $v_e$ and take the exponential, which gives the mass ratio. The first stage now starts at $411 + 25.6 + 129.0 = 565.6\,\text{t}$, so

$$\frac{m_0}{m_f} = e^{3{,}129/2{,}942} = 2.897 \quad\Longrightarrow\quad m_f = \frac{565.6}{2.897} = 195.2\,\text{t}$$

If the first stage had burned all of its propellant, it would have burned out at its dry mass plus the second stage, $25.6 + 129.0 = 154.6\,\text{t}$. The difference is what it was still carrying at separation:

$$m_r \approx 195.2 - 154.6 \approx 41\,\text{t}$$

So about 40 t of extra mass at separation costs 5.3 t of payload, roughly **0.13 t of payload per metric ton kept in stage 1**. I wouldn't lean too hard on the 41 t itself. Some of the 5.3 t isn't the reserve's doing at all, because the expendable flights behind the 22.8 t leave off the legs and grid fins, a few metric tons that our 25.6 t includes; the recovery trajectory isn't the same as the expendable one; and a two-stage model with a single average $I_{sp}$ per stage is crude. For comparison, the simulated ship recovery in the figure burns about 20 t in its entry and landing burns.
:::

:::rule[Recovery bookkeeping]
- On Falcon 9, a metric ton carried to staging costs roughly 1/6 to 1/8 of a metric ton of payload, the first few metric tons the most. Mass in stage 1 is cheap; mass in the upper stage is not.
- Recovery on a ship costs roughly a quarter of the expendable payload. RTLS costs more, commonly estimated at a third or more, which is why it's flown for light payloads; a light payload also lets the stage separate earlier and more slowly.
:::

```problem
id: payload-for-reserve
level: 3
params:
  mr: {range: [10, 60], step: 5}
derived:
  ve1: 300 * 9.80665
  ve2: 348 * 9.80665
  mfe: 25.6 + 111.5 + 22.8
  dvl: ve1 * ln(1 + mr / mfe)
  dv2: ve2 * ln(134.3 / 26.8)
  R: exp((dv2 + dvl) / ve2)
  P: (107.5 + 4 * (1 - R)) / (R - 1)
  loss: 22.8 - P
  pert: loss / mr
  dv2s: 3413 * ln(134.3 / 26.8)
prompt: |
  Falcon 9 (stage 1: 411 t propellant, 25.6 t dry, average $v_e = 2{,}942\,\text{m/s}$; stage 2: 107.5 t propellant, 4.0 t dry, $v_e = 3{,}413\,\text{m/s}$) carries 22.8 t when its first stage is expended. A recovery mode leaves ${{mr}}\,\text{t}$ unburned in stage 1 at separation. Estimate the new payload in two steps: find the $\Delta v$ that stage 1 loses (using the expendable burnout mass), then find the payload for which stage 2 makes it up. Neglect the small change in stage 1's starting mass when the payload changes.
answer: P
unit: t
tolerance: 0.03
hints:
  - The expendable stage 1 burnout mass is $25.6 + 107.5 + 4 + 22.8 = 159.9\,\text{t}$.
  - Stage 2 now has to deliver its expendable $\Delta v$ (from $134.3$ down to $26.8\,\text{t}$) plus the loss. Turn that total into a mass ratio $R$.
  - Then solve $(107.5 + 4 + P) = R\,(4 + P)$ for $P$.
solution: |
  First, what stage 1 loses. Its expendable burnout mass is 159.9 t, so

  $$\Delta v_{\text{lost}} = 2{,}942\,\ln\!\left(1 + \frac{ {{mr}} }{159.9}\right) = {{dvl:4}}\,\text{m/s}$$

  Stage 2 has to make that up on top of its own expendable $3{,}413\ln(134.3/26.8) = {{dv2s:5}}\,\text{m/s}$, so its mass ratio has to rise to

  $$R = e^{({{dv2s:5}} + {{dvl:4}})/3{,}413} \approx {{R:4}}$$

  Now find the payload that gives stage 2 that mass ratio. It starts at $111.5 + P$ (propellant and dry mass, plus the payload) and burns out at $4 + P$, so $(111.5 + P) = R(4 + P)$. Multiply out the right side and gather the terms in $P$ on one side, which gives $111.5 - 4R = P\,(R - 1)$. Then write $111.5$ as $107.5 + 4$ and divide by $R - 1$:

  $$P = \frac{107.5 + 4(1 - R)}{R - 1} = {{P:4}}\,\text{t}$$

  That's ${{loss:3}}\,\text{t}$ less than the expendable payload, so each metric ton kept in stage 1 cost about ${{loss:3}}/{{mr}} = {{pert:2}}\,\text{t}$ of payload.
```

## Three ways home

Three kinds of recovery are flown today, and each trades payload against something else:

| | Return to launch site | Ship at sea | Tower catch (Super Heavy) |
|---|---|---|---|
| Boostback | full | none or partial | full |
| Reserve, payload cost | largest | moderate | large, but no legs to carry |
| Turnaround | fast: lands near the hangar | days at sea, then transport | fastest: back on the launch mount |
| Risk if it goes wrong | debris near the site | loses a stage at sea | can damage the launch tower |

The last column, the [[tower-catch]], is the newest. First done with the Super Heavy booster in October 2024, it gets rid of the landing legs altogether. On a booster that large the legs would be a lot of mass to carry up and bring back, all of it paid for in payload, and catching the stage puts it straight back where it gets refueled. What it costs is precision: the booster has to come to a stop between the tower's two arms, to within about a meter. As it's been publicly described, the booster comes down offshore unless the flight director gives a go before the boostback burn ends, and if an automatic check fails after that, it diverts back out to sea. That's exactly the kind of divert that [convex guidance](lesson:convex-landing) is designed for.

```problem
id: choose-recovery
type: self
level: 2
prompts:
  - |
    A customer's satellite needs 16 t to LEO on a vehicle of the Falcon 9 class (22.8 t expendable, about 17.5 t with a ship landing). Which recovery modes are realistic, and why? Say what drives the payload cost of each.
  - |
    Explain why return-to-launch-site recovery costs much more payload than a landing on a ship at sea, why that rules it out for a 16 t payload on a vehicle of the Falcon 9 class (22.8 t expendable, about 17.5 t with a ship landing), and why it's still attractive for light payloads.
rubric:
  - RTLS requires a boostback burn of order 1.5–2 km/s, so the reserve (and the payload penalty) is much larger than for a ship landing
  - The penalty comes through the rocket equation; the reserve raises the stage 1 burnout mass and lowers its Δv, which stage 2 must make up with less payload
  - A 16 t payload is close to the ship-landing limit, so RTLS is ruled out; a ship landing or expending the booster are the options
  - RTLS has logistical advantages (fast turnaround, no ship), so it is chosen when the payload allows
solution: |
  Going back to the launch site needs a boostback burn that cancels well over a kilometer per second of downrange velocity and then adds a return velocity, of order 1.5–2 km/s in all, on top of the entry and landing burns. All of that propellant is still aboard at staging. It lowers the first stage's mass ratio, and stage 2 can make up the lost $\Delta v$ only by carrying less payload. A ship landing needs no boostback, so its reserve is much smaller.

  At 16 t the payload is close to the ship-landing limit of about 17.5 t, so RTLS, with its much larger penalty, is out. The realistic choices are a ship landing or, if there's no margin left, expending the booster. For light payloads, though, RTLS is attractive anyway: the stage lands next to its hangar, there's no ship to send out, and the turnaround is the quickest.
```

:::recap
- Recovery is a sequence of burns, boostback (RTLS, about 1.5–2 km/s), entry (a few hundred m/s to about 1 km/s) and landing (about 0.5 km/s including gravity loss), with long unpowered coasts between them.
- The entry burn exists because heating scales as $v^3$ and load as $v^2$, so the speed must be cut before the dense air.
- Grid fins steer and stabilize the stage as it falls engines-first; tilting it produces body lift, which gives kilometers of cross-range without propellant.
- A reserve $m_r$ costs $v_{e1}\ln(1 + m_r/m_f)$ of stage 1 $\Delta v$. On Falcon 9 that is roughly 0.13 t of payload per metric ton at staging, and about 40 t of extra mass explains the drop from 22.8 t to 17.5 t.
- RTLS costs the most and is reserved for light payloads, landings at sea cost less, and tower catches do away with the legs but demand precision to about a meter.
:::
