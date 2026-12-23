---
id: lab-ascent-sim
title: "Lab: Fly to Orbit"
summary: Fly a two-stage rocket from the pad to a stable orbit, then measure where its Δv went.
kind: lab
minutes: 115
prereqs:
  - ascent-trajectories
  - staging
exercises:
  - ascent-trajectories
  - staging
  - delta-v-budgets
objectives:
  - Shape a gravity turn and an upper-stage pitch program that reach a target orbit
  - Measure gravity, drag, steering and back-pressure losses from simulation output and close the Δv ledger
  - See how pitch-over timing, trajectory shape and payload change the losses
  - Read a map of the whole design space and judge what an optimizer's answer is worth
practice:
  - close-the-ledger
  - vertical-gravity-loss
  - hold-it-up
  - a-ton-of-payload
  - engine-out
  - choose-the-kick
  - trim-the-steering
terms: []
notes: SIM LAB. Widget ascent-lab (src/widgets/labs/ascent-lab.tsx, model in _ascent-model.ts, jax-js sweep in _ascent-jax.ts). Planar point mass, round non-rotating Earth, tabulated 1976 standard atmosphere, Falcon-9-like stages from AUTHORING §9, thrust F = F_vac − p·A_e. Cutoff when the semi-major axis reaches that of a 400 km circular orbit; orbit means perigee ≥ 150 km. Default design 352 × 448 km, ideal Δv ≈ 9.79 km/s, losses ≈ 2.06 km/s; optimizer reaches ≈ 1.48 km/s losses at 15 t payload (151 × 649 km); it never returns a design worse than its start; low-losses goal is < 1.6 km/s with payload ≥ 15 t. The optimizer is Nelder-Mead (derivative-free), not gradient-based. The button in the widget is labeled "Optimize from here".
---

Put a 15-metric-ton payload on a Falcon 9 and ask the [[rocket-equation|rocket equation]] what the two stages can do with their engines' vacuum $I_{sp}$, and it says about 10.5 km/s of $\Delta v$ (10.3 with the first-stage average that [the staging lesson](lesson:staging) used). A low orbit needs a speed of 7.7 km/s. So on paper there are almost 3 km/s to spare, and yet in practice most of that is gone by the time the rocket gets there.

The missing kilometers per second don't all go to one place. Gravity takes some during every second of the climb, the air takes a little, pointing the engine away from the direction of motion takes some, and the nozzle loses thrust to the atmosphere pressing on it. In [the Δv-budget lesson](lesson:delta-v-budgets) we estimated these losses with rules of thumb. In this lab you'll fly the rocket yourself and measure each of them to the meter per second.

## The simulator

The rocket in the lab is a two-stage vehicle modeled on the Falcon 9, with the course's reference figures for its masses and engines. I've kept the physics as small as I could while still getting the losses right. The rocket is a point mass moving in a vertical plane, over a round Earth that doesn't rotate. The air is the standard atmosphere of [the atmosphere lesson](lesson:atmosphere), and the drag coefficient rises through Mach 1 and falls again, as a real one does.

The engines feel the air too. The first stage's thrust is its vacuum thrust less the [[pressure-thrust]] deficit, $F = F_{\text{vac}} - p\,A_e$, where $p$ is the air pressure outside and $A_e$ is the nozzle's exit area. So the thrust grows as the rocket climbs out of the atmosphere, as we saw for a single Merlin (845 kN to 914 kN) in [the thrust lesson](lesson:thrust). For the nine engines together it goes from 7.6 MN on the pad to 8.2 MN in vacuum.

You don't fly the rocket by hand. What you do is design a steering program, a handful of numbers that say where the rocket points and when, and the whole flight is recomputed every time you change one of them. These are the controls:

- **Vertical rise** is the number of seconds the rocket flies straight up, to clear the tower, before it does anything else.
- **Pitch kick** is the small tilt that starts the [[gravity-turn]]. After the kick, stage 1 keeps its thrust along its velocity, so it's gravity that does the turning.
- **Upper-stage pitch** $\theta_2$ and **level-off time** together set a [[linear-tangent-steering]] law for the second stage. At ignition the stage points $\theta_2$ above the horizon. From then on the tangent of that angle falls linearly, and it reaches zero, which means the stage is pointing level, at the level-off time.
- **Payload** is the mass you're carrying, and there's an optional **throttle-down** through [[max-q]].

The second stage cuts off ([[seco]]) at the moment the orbit's [[semi-major-axis]] equals that of a 400 km circular orbit. Notice that this fixes the size of the orbit and says nothing about its shape, so the shape is left to the climb. If the rocket arrives level at 400 km, the orbit is a circle. If it arrives lower, or still climbing, the orbit is an ellipse with the same semi-major axis.

:::think
The semi-major axis is half the long diameter of the ellipse, so it's the average of the closest and the farthest distance from the center of the Earth. Say a flight ends with its perigee at an altitude $h_p$. How high is the apogee? Write $h_0$ for the altitude of the circular orbit with the same semi-major axis, and $R$ for the Earth's radius, if you need it.

```formula
lhs: h_a
answer: 2 * h0 - hp
vars: [h0, hp, R]
symbols: {h0: h_0, hp: h_p}
catch:
  - answer: 2 * (R + h0) - hp
    say: One of these is measured from the center of the Earth and another from the ground. Put them all on the same footing.
  - answer: 2 * h0 + hp
    say: Try it on the circle, where the perigee is at the same height as everything else.
```

---

Measured from the center of the Earth, the perigee is at $R + h_p$, the apogee at $R + h_a$, and their average has to be $R + h_0$:

$$\frac{(R + h_p) + (R + h_a)}{2} = R + h_0 \qquad\Longrightarrow\qquad h_a = 2h_0 - h_p$$

The Earth's radius has dropped out. In the lab $h_0$ is 400 km, so the two altitudes always add up to 800 km, and every kilometer the perigee is short turns up as an extra kilometer at the other end.
:::

The lab counts the result as an orbit if the perigee is at least 150 km.

:::note
The model leaves out a great deal: the Earth's rotation (worth about 0.4 km/s for an eastward launch), the fairing, guidance that corrects itself, winds, and all rotational motion of the vehicle. The steering law is open-loop, which means it takes no account of where the rocket actually is. Nothing downstream fixes a bad setting for you, so your settings matter a great deal.
:::

## Where every meter per second goes

The lab keeps a ledger of the $\Delta v$, and the ledger isn't an estimate. It's exact, and it's worth a few minutes to see why, because then you'll know what each row of it means.

Start from how the speed changes along the flight path, which we worked out in [the ascent lesson](lesson:ascent-trajectories). There the thrust always pointed along the velocity. Here the second stage steers, so I've let the thrust point off the velocity by an angle $\alpha$:

$$\dot v = \frac{F}{m}\cos\alpha - \frac{D}{m} - g\sin\gamma, \qquad F = F_{\text{vac}} - p\,A_e,$$

where $D$ is the drag and $\gamma$ is the [[flight-path-angle]]. Only the part of the thrust that lies along the velocity adds speed, and that part is $F\cos\alpha$.

Now we'd like to compare what the engine actually gives with the best it could possibly give, which is its full vacuum thrust pointed straight ahead. That would add speed at the rate $F_{\text{vac}}/m$. What we get is $F\cos\alpha/m$.

:::think
How much is missing? Write the difference between those two as a sum of losses, so that each piece has one culprit: a piece that would be zero in a vacuum, and a piece that would be zero if the engine pointed straight along the velocity. $F_{\text{vac}}$ shouldn't appear in it, but $F$ may.

```formula
lhs: \frac{F_{\text{vac}} - F\cos\alpha}{m}
answer: (p * Ae + F * (1 - cos(alpha))) / m
vars: [p, Ae, F, alpha, m]
symbols: {Ae: A_e, alpha: \alpha}
catch:
  - answer: F * (1 - cos(alpha)) / m
    say: That's what the pointing costs. The air has taken something from the engine too.
  - answer: p * Ae / m
    say: That's what the air costs. What if the engine isn't pointing along the velocity?
  - answer: p * Ae + F * (1 - cos(alpha))
    say: That's the missing force. We're after the missing acceleration.
```

---

Pointing off the velocity loses a piece: $F\cos\alpha = F - F(1-\cos\alpha)$. And the air pressing on the nozzle has already lost a piece, because $F = F_{\text{vac}} - pA_e$. Replace the first $F$ on the right of $F - F(1-\cos\alpha)$ with $F_{\text{vac}} - pA_e$ and divide by the mass:

$$\frac{F}{m}\cos\alpha = \frac{F_{\text{vac}}}{m} - \frac{pA_e}{m} - \frac{F}{m}(1-\cos\alpha)$$

So the missing part is $\big[pA_e + F(1-\cos\alpha)\big]/m$, one term for the air and one for the pointing.
:::

Put that back, and $\dot v$ is one gain less four losses:

$$\dot v = \frac{F_{\text{vac}}}{m} - \frac{pA_e}{m} - \frac{F}{m}(1-\cos\alpha) - \frac{D}{m} - g\sin\gamma$$

Integrate this over the flight, one term at a time. The first term is the interesting one. The vacuum thrust is the propellant flow times the vacuum exhaust velocity $v_e$, and the propellant flow is the rate at which the rocket's mass goes down, $-dm/dt$. So $\tfrac{F_{\text{vac}}}{m}\,dt = -v_e\,\tfrac{dm}{m}$, and integrating that from the starting mass $m_0$ to the final mass $m_f$ gives exactly the $v_e \ln(m_0/m_f)$ of [the rocket equation](lesson:rocket-equation). The steering never came into it. However you fly, the engines supply what the rocket equation says, stage by stage.

Each of the other four terms integrates to a speed that the rocket never receives. The lab's rocket starts from rest, so the left side integrates to the final speed $v_f$, and we have

$$v_e \ln\frac{m_0}{m_f} = v_f + \int\!\frac{pA_e}{m}\,dt + \int\!\frac{F}{m}(1-\cos\alpha)\,dt + \int\!\frac{D}{m}\,dt + \int\! g\sin\gamma\,dt$$

with the left side summed over the two stages. In order, the integrals are the back-pressure loss, the [[steering-loss]], the [[drag-loss]] and the [[gravity-loss]]. That's the ledger. What the engines supplied equals the final speed plus the four losses, with nothing left over, and the simulator adds up each integral as it flies.

::widget{name="ascent-lab" kick=0}

## Fly it

:::think
The lab opens with a pitch kick of $0°$, so the first stage goes straight up for its whole burn. Before you press Replay, predict: does the rocket reach space (100 km)? Does it reach orbit? And roughly how large is the first stage's gravity loss, given that it burns for about 152 s?

---

It reaches space easily. The first stage alone takes it past 100 km, and the trajectory peaks at around 640 km. But it doesn't reach orbit. A vertical climb builds no sideways speed at all, so when the second stage finally turns sideways it has to swing its velocity through almost 90°. It runs out of propellant before it has done that, and the rocket falls back.

For the gravity loss, look at the last integral in the ledger, $\int g\sin\gamma\,dt$. Going straight up, $\sin\gamma = 1$ the whole way, so the loss is just gravity times the burn time, close to $g_0 t_b \approx 9.8 \times 152 \approx 1{,}490\,\text{m/s}$. The lab shows about 1,480 m/s. That's slightly less, since $g$ decreases with height.
:::

::::step[Go straight up]{auto="reached-space"}
Press **Replay** with the pitch kick at $0°$ and watch the whole flight. Then switch the trajectory view to **Whole orbit**, so you can see where the rocket comes down.

Now read the ledger table. Two entries are worth noting. The total gravity loss is about 3.4 km/s, a third of everything the engines produced. And the second stage's steering loss is about 0.7 km/s, which is what it costs to turn sideways far too late. This step is checked off when your flight passes 100 km.
::::

```problem
id: vertical-gravity-loss
level: 2
params:
  mp: {range: [300, 450], step: 10}
  F: {range: [6000, 9000], step: 100}
  isp: {range: [280, 320], step: 1}
derived:
  mdot: F * 1000 / (isp * g0)
  tb: mp * 1000 / mdot
  loss: g0 * tb
prompt: |
  A first stage carries ${{mp}}\,\text{t}$ of propellant, and its engines give ${{F}}\,\text{kN}$ of vacuum thrust at $I_{sp} = {{isp}}\,\text{s}$, at full throttle throughout. Predict its gravity loss if it flew straight up for the whole burn, taking $g = g_0$. (For the lab's rocket, you can check the method against the ledger's stage-1 gravity loss with the pitch kick at 0°.)
answer: loss
unit: m/s
hints:
  - On a vertical climb the gravity loss is $g\,t_b$, so you need the burn time.
  - The mass flow is $\dot m = F / (I_{sp} g_0)$, and then $t_b = m_p / \dot m$.
solution: |
  On a vertical climb the loss is $g_0$ times the burn time, so what we need is how long the propellant lasts. That takes the mass flow first, which is the thrust divided by the exhaust velocity $I_{sp} g_0$:

  $$\dot m = \dfrac{F}{I_{sp} g_0} = \dfrac{ {{F}} \times 10^3}{ {{isp}} \times 9.80665} = {{mdot:5}}\,\text{kg/s}$$

  At that rate the propellant is gone after $t_b = \dfrac{ {{mp}} \times 10^3}{ {{mdot:5}} } \approx {{tb:.1f}}\,\text{s}$.

  With $\sin\gamma = 1$ throughout, the gravity loss is $g_0 t_b = 9.80665 \times {{tb:.1f}} \approx {{loss:int}}\,\text{m/s}$.

  For the lab's stage (411 t, 8,226 kN, 311 s) this gives about 1,494 m/s. The simulator shows about 1,480 m/s, because gravity is a little weaker at 100 km. Notice what the loss depends on. It's the burn time, and for a given propellant load and specific impulse the burn time is set by the thrust, so a stronger engine burns the propellant faster and loses less to gravity.
```

:::think
Now set the pitch kick to $4°$ and leave everything else alone. Predict before you look. A larger kick turns the rocket over sooner, so it should build sideways speed sooner. Is that good?

---

No, the flight fails. The gravity turn amplifies the kick, so the first stage is nearly horizontal while it's still deep in the atmosphere. Stage 1 ends at about 43 km, flying almost level, and the second stage then has to push through dense air. Drag takes more than 4 km/s and the rocket comes down. Look at the dynamic-pressure history too: it climbs far beyond anything the vehicle could survive. So the kick is a small number with a very large effect.
:::

::::step[Pitch over too hard]
Set the kick to $4°$ and replay. Look at the trajectory, at the dynamic-pressure history, and at the drag row of the ledger. Then try $3°$ and $3.5°$, and see how quickly things go wrong between them. Check off this step when you can say in one sentence why a small change in the kick makes such a large difference.
::::

::::step[Reach orbit]{auto="orbit-reached"}
You've now seen a kick that's too small and one that's too large. Find one between those two extremes that reaches orbit, which means a perigee of at least 150 km. With the upper-stage pitch at $28°$ and the level-off at 300 s, a kick near $2°$ works, and it gives roughly a $350 \times 450\,\text{km}$ orbit.

When you have an orbit, switch the view to **Time histories**, move the mission time to the MECO line and read off the [[meco]] altitude, speed and flight-path angle (the note under the ledger table repeats them). This is the state the first stage hands to the second. A healthy design hands over at roughly 65 to 90 km, at 2.7 to 2.9 km/s, and 18 to 35° above the horizon. The 2° design sits at the high, steep end of that range. (All of these speeds are higher than the 2 to 2.5 km/s of a real Falcon 9 in [the last lesson](lesson:ascent-trajectories), because the lab's first stage burns all of its 411 t, while a real one keeps tens of metric tons back to fly itself home.)
::::

## Audit the Δv

::::step[Read the ledger]
With your orbit-reaching design on screen, read the ledger. It draws the two sides of our balance as two bars.

- The **supplied** bar is the [[rocket-equation|rocket equation]], $v_e\ln(m_0/m_f)$, stage by stage, for the propellant actually burned. Its faint end is upper-stage propellant that was still in the tank at cutoff.
- The **spent on** bar is as long as the first one without its faint end. Its last segment is your final speed, about 7.7 km/s, and everything before that is loss.

Now compare your total with the course figure of about 9.4 km/s to low orbit. Your first orbit probably spent nearly 9.8 km/s. Most of the difference is that this Earth doesn't rotate. The course figure is for an orbit like the Space Station's, which gets about 0.3 km/s from the rotation for nothing (a launch due east from Florida would get 0.4). The rest is in how the losses divide up: a lofted trajectory like your first one pays more in gravity loss than a well-shaped ascent does.

::measure{id="ideal-dv" label="Ideal Δv spent (total)" unit="m/s"}
::measure{id="gravity-loss" label="Gravity loss (total)" unit="m/s"}
::::

```problem
id: close-the-ledger
level: 1
params:
  ml: {range: [12, 18], step: 1}
  left: {range: [3, 7], step: 0.5}
  v: {range: [7700, 7950], step: 10}
  drag: {range: [20, 40], step: 1}
  bp: {range: [60, 65], step: 1}
  st: {range: [60, 260], step: 10}
derived:
  a1: 548.1 + ml
  b1: a1 - 411
  one: round(311 * g0 * ln(a1 / b1))
  a2: 111.5 + ml
  mc: 4 + ml + left
  rawtwo: 348 * g0 * ln(a2 / mc)
  grav: round(one + rawtwo) - v - drag - bp - st
  two: 348 * g0 * ln(a2 / mc)
  sup: one + two
  known: grav + drag + bp
  steer: sup - v - known
require: [grav > 1300, grav < 2000]
prompt: |
  This one is half done, and you finish it.

  A rocket with the lab's two stages has flown to orbit with ${{ml}}\,\text{t}$ of payload. Its engineers have worked out these figures from the flight record, and the telemetry says that ${{left}}\,\text{t}$ of propellant was still in the second stage at cutoff.

  | | m/s |
  |:--|:--:|
  | Gravity loss | {{grav}} |
  | Drag loss | {{drag}} |
  | Back-pressure loss | {{bp}} |
  | Speed at cutoff | {{v}} |

  Nobody recorded which way the engine was pointing, so the steering loss is missing. What was it?

  **First,** the first stage starts at ${{a1}}\,\text{t}$ and burns 411 t at $I_{sp} = 311\,\text{s}$, so it supplied

  $$311 \times 9.80665 \times \ln\frac{ {{a1}} }{ {{b1}} } \approx {{one}}\,\text{m/s}$$

  **Second,** the second stage lights at $107.5 + 4 + {{ml}} = {{a2}}\,\text{t}$, with $I_{sp} = 348\,\text{s}$.

  **Third,** find what the second stage supplied, and balance the ledger. Keep every figure to the nearest meter per second, because you'll be taking one large number from another.
answer: steer
unit: m/s
abs: 12
hints:
  - What did the second stage weigh at cutoff? It hadn't burned everything.
  - What the engines supplied is the speed at cutoff plus the four losses, with nothing left over.
solution: |
  At cutoff the second stage still had its 4 t of structure, the payload and the ${{left}}\,\text{t}$ it hadn't burned, ${{mc}}\,\text{t}$ in all. So it supplied

  $$348 \times 9.80665 \times \ln\frac{ {{a2}} }{ {{mc}} } \approx {{two:int}}\,\text{m/s}$$

  and the two stages together ${{one}} + {{two:int}} \approx {{sup:int}}\,\text{m/s}$. On the other side of the ledger are the ${{v}}\,\text{m/s}$ the rocket kept and the three losses we know, ${{grav}} + {{drag}} + {{bp}} = {{known}}\,\text{m/s}$. Whatever is left over is the steering loss:

  $$ {{sup:int}} - {{v}} - {{known}} \approx {{steer:int}}\,\text{m/s}$$

  A loss found this way inherits the errors of everything else in the ledger. If the residual propellant were wrong by a tenth of a ton, this figure would move by about 15 m/s, and I'd want to know how good the tank gauge was before I built an argument on it.
```

```problem
id: stage1-ideal-dv
level: 1
quick: true
params:
  ml: {choice: [5, 10, 15, 20, 25]}
derived:
  m0: 411 + 25.6 + 107.5 + 4 + ml
  mf: m0 - 411
  ratio: m0 / mf
  dv: 311 * g0 * ln(ratio)
prompts:
  - |
    Predict the first stage's ideal $\Delta v$ in the lab with a ${{ml}}\,\text{t}$ payload. Stage 1: 411 t propellant, 25.6 t dry, $I_{sp,vac} = 311\,\text{s}$. Stage 2: 107.5 t propellant, 4 t dry. Then set that payload and check the ledger.
  - |
    With ${{ml}}\,\text{t}$ of payload, what ideal (vacuum) $\Delta v$ does the lab's first stage deliver? It burns 411 t of propellant at $I_{sp} = 311\,\text{s}$. Its dry mass is 25.6 t, and it carries a second stage of 107.5 t propellant and 4 t dry mass.
answer: dv
unit: m/s
hint: The whole second stage and the payload ride on the first stage, so they belong in both $m_0$ and $m_f$.
solution: |
  We need the mass at liftoff and the mass at MECO. At liftoff everything is on board, so $m_0 = 411 + 25.6 + 107.5 + 4 + {{ml}} = {{m0}}\,\text{t}$. At MECO the 411 t of first-stage propellant is gone and nothing else is, so $m_f = {{mf}}\,\text{t}$. The exhaust velocity is $I_{sp}\,g_0 = 311 \times 9.80665 = 3{,}049.9\,\text{m/s}$, and the rocket equation gives

  $$\Delta v_1 = 311 \times 9.80665 \times \ln\frac{ {{m0}} }{ {{mf}} } = 3{,}049.9 \times \ln({{ratio:5}}) = {{dv}}\,\text{m/s}$$

  The ledger's stage-1 "ideal" entry shows this same number whatever the steering. Steering changes where the Δv goes. It never changes how much the rocket equation supplies.
```

:::think
Your first orbit lost about 2 km/s, and nearly all of it went to gravity. Drag and back-pressure together came to less than 100 m/s. Which part of the flight would you change to bring the gravity loss down, and what would that cost you elsewhere?

---

The gravity loss is $\int g\sin\gamma\,dt$, so it piles up during every second of steep climbing. A lower, flatter trajectory cuts it, and the way to get one is a slightly larger kick, so that stage 1 hands over lower and flatter.

That isn't free. The rocket spends more time in denser air, which means a little more drag and a higher Max-Q. And the upper stage is now too low and too slow to stay up on its own, so it has to hold the vehicle up while it accelerates, by pointing above its velocity, and that costs steering loss. The best design gives up a large amount of gravity loss in exchange for a small amount of the others.
:::

```problem
id: hold-it-up
level: 3
cases:
  - {t: 120, v0: 3700}
  - {t: 150, v0: 4000}
  - {t: 180, v0: 4350}
  - {t: 210, v0: 4750}
  - {t: 240, v0: 5200}
  - {t: 270, v0: 5750}
params:
  ml: {range: [10, 18], step: 1}
  dv: {range: [-50, 50], step: 25}
derived:
  m0: 111.5 + ml
  acc0: 981 / m0
  vmin: sqrt(6.45e6 * (9.6 - 981 / m0))
  v: v0 + dv
  burned: 0.2875 * t
  m: m0 - 0.2875 * t
  cent: v^2 / 6.53e6
  net: 9.35 - v^2 / 6.53e6
  sn: m * net / 981
  th: asind(sn)
  acc: 981 / m
  cost: acc * (1 - cosd(th))
prompt: |
  The lab makes you find the upper-stage pitch by trial. Let's work out what it's for.

  The second stage is above the air and flying level, at a speed $v$ and a distance $r$ from the center of the Earth. Its engine gives a thrust $F$ and its mass at this moment is $m$. If the engine points straight ahead, the path will start to bend toward the ground.
steps:
  - ask: |
      The engine is tilted up by an angle $\theta$ above the horizon, just enough to keep the path level. Write the sine of that angle.
    lhs: \sin\theta
    answer: m * (g - v^2 / r) / F
    vars: {m: [20, 130], g: [9, 9.8], v: [2, 7], r: [6, 7], F: [900, 1000]}
    catch:
      - {answer: m * g / F, say: "That would hold up a stage that's standing still. This one is going around a round Earth."}
      - {answer: m * (g + v^2 / r) / F, say: "Does going faster make the stage easier to hold up, or harder?"}
      - {answer: F / (m * (g - v^2 / r)), say: "That's upside down. A stronger engine shouldn't have to point as high."}
      - {answer: (g - v^2 / r) / F, say: "That's an acceleration over a force. Something is missing."}
    hints:
      - A level path on a round Earth is a circle, so it needs some acceleration toward the center. How much?
      - What gravity supplies beyond that is what the upward part of the thrust has to cancel.
    solution: |
      Staying level on a round Earth means going around a circle of radius $r$, and that takes an acceleration $v^2/r$ toward the center. Gravity supplies $g$, which is too much, so the upward part of the thrust has to cancel the difference:

      $$F\sin\theta = m\left(g - \frac{v^2}{r}\right) \qquad\Longrightarrow\qquad \sin\theta = \frac{m\,(g - v^2/r)}{F}$$
  - ask: |
      At ignition the stage has a mass of ${{m0}}\,\text{t}$ and its engine gives $981\,\text{kN}$. Take $r = 6{,}450\,\text{km}$ and $g = 9.6\,\text{m/s}^2$. What's the slowest it could be flying and still be able to hold a level path, whichever way it points its engine?
    answer: vmin
    unit: m/s
    hints:
      - The most the engine can do is point straight up.
    solution: |
      The most the engine can do is point straight up, so put $\sin\theta = 1$ and solve for the speed:

      $$v = \sqrt{r\left(g - \frac{F}{m}\right)} = \sqrt{6.45\times10^6 \times \left(9.6 - \frac{981}{ {{m0}} }\right)} \approx {{vmin:4}}\,\text{m/s}$$

      In the lab the first stage hands over at 2.7 to 2.9 km/s, which isn't enough. So at first the second stage can't hold itself up at all, and it has to be handed a path that's still climbing, so that it has some height and some upward speed to use up while it gets lighter and faster. That's why a good handover is 18° or more above the horizon.
  - ask: |
      Now it's ${{t}}\,\text{s}$ later. The engine has been burning $287.5\,\text{kg/s}$, and the climb is over: the stage is flying level at ${{v}}\,\text{m/s}$, with $r = 6{,}530\,\text{km}$ and $g = 9.35\,\text{m/s}^2$. How far above the horizon must the engine point to keep it level?
    answer: th
    unit: degrees
    tolerance: 0.03
    hints:
      - What does the stage weigh by now?
    solution: |
      The stage has burned $0.2875 \times {{t}} = {{burned:4}}\,\text{t}$, so its mass is down to ${{m:4}}\,\text{t}$. Of the $9.35\,\text{m/s}^2$ of gravity, going around the Earth uses up $v^2/r = {{cent:4}}$, and the engine has to deal with the other ${{net:4}}$:

      $$\sin\theta = \frac{ {{m:4}} \times {{net:4}} }{981} \approx {{sn:4}} \qquad\Longrightarrow\qquad \theta \approx {{th:3}}^\circ$$

      This is what $\theta_2$ and the level-off time are for. The angle has to start high and come down as the stage gets lighter and faster, and at orbital speed it's zero. Holding the nose up isn't free. At this moment the steering loss is growing by $\tfrac{F}{m}(1 - \cos\theta) \approx {{cost:2}}\,\text{m/s}$ every second.
```

::::step[Cut the losses]{auto="low-losses"}
Bring the total losses below **1,600 m/s** while still reaching orbit with a payload of at least 15 t.

Change one control at a time, so you can see what each one does. Start with a slightly larger kick, around $3°$. The perigee drops below the ground, so that alone won't do. You have to recover the height with the upper stage, by making it hold its nose up for longer. Either lengthen the level-off time to about 400 s and leave $\theta_2$ near $28°$, or lengthen it to about 350 s and raise $\theta_2$ to between $31°$ and $35°$. The window is narrow either way: at 400 s a $\theta_2$ of about $30°$ or more overshoots, and the perigee drops again. Raising $\theta_2$ on its own does recover the perigee, but it doesn't quite bring the losses under 1,600 m/s. As you go, watch the gravity loss fall and the steering loss rise.

Try the Max-Q throttle-down as well. It lowers the peak dynamic pressure by 2 to 5 kPa, depending on the design, but the first stage then burns for longer. Guess which way the gravity loss will go, and then see whether it does. It will probably also cost your design its orbit, so switch it off again before you go on.
::::

```problem
id: engine-out
level: 3
cases:
  - {t1: 20, gam: 60}
  - {t1: 40, gam: 55}
  - {t1: 60, gam: 50}
  - {t1: 80, gam: 45}
  - {t1: 100, gam: 42}
params:
  spare: {range: [30, 200], step: 10}
  ml: {range: [12, 17], step: 1}
derived:
  rem: 411 - 2.7 * t1
  tn: rem / 2.7
  te: rem / 2.4
  extra: te - tn
  loss: 9.7 * sind(gam) * extra
  left: spare - loss
  far: abs(left)
require: far > 8
prompt: |
  A first stage has nine engines and carries $411\,\text{t}$ of propellant. Each engine burns $300\,\text{kg/s}$ and gives $914\,\text{kN}$ in vacuum. Today it's carrying ${{ml}}\,\text{t}$ of payload. If the flight goes to plan, the second stage will reach orbit with ${{spare}}\,\text{m/s}$ of $\Delta v$ to spare.

  At ${{t1}}\,\text{s}$ after liftoff one engine shuts down. The other eight keep running at full thrust, with the same exhaust velocity, until the first stage's propellant is gone. From that moment until the stage burns out the flight path averages ${{gam}}^\circ$ above the horizon, as it would have with nine engines, and gravity averages $9.7\,\text{m/s}^2$. Take every other loss as unchanged, the second stage's included.

  Does the payload still get there? Answer with the $\Delta v$ the second stage has to spare now, negative if it falls short.
answer: left
unit: m/s
abs: 4
hints:
  - The same propellant is burned at the same exhaust velocity. What does the rocket equation say has changed?
  - What does the rest of the burn take now that it wouldn't have taken with nine engines?
solution: |
  The first thought is that a ninth of the thrust is gone, so a ninth of the $\Delta v$ is gone with it, and then the flight would be lost. But the [[rocket-equation|rocket equation]] doesn't contain the thrust. The eight engines burn all the propellant the nine would have burned, at the same exhaust velocity, so the first stage supplies exactly what it was going to. What has changed is how long it takes, and time is what [gravity loss](lesson:delta-v-budgets) is made of.

  When the engine quits, $2.7 \times {{t1}}\,\text{t}$ has been burned and ${{rem}}\,\text{t}$ is left. Nine engines would have needed $ {{rem}}/2.7 \approx {{tn:.2f}}\,\text{s}$ for it. Eight need $ {{rem}}/2.4 \approx {{te:.2f}}\,\text{s}$. So the burn is about ${{extra:.2f}}\,\text{s}$ longer, and in each of those seconds gravity takes $g\sin\gamma$:

  $$9.7 \times \sin {{gam}}^\circ \times {{extra:4}} \approx {{loss:3}}\,\text{m/s}$$

  That comes out of the second stage's reserve and leaves $ {{spare}} - {{loss:3}} \approx {{left:3}}\,\text{m/s}$. If that's negative, the payload doesn't reach its orbit.

  An early failure costs more, because there's more propellant still to burn slowly and the rocket is climbing more steeply. This has really happened. In October 2012 a Falcon 9 lost one of its nine engines about 80 seconds into a flight to the Space Station. The others burned for longer, and the cargo ship got there.
```

```problem
id: trim-the-steering
type: self
level: 3
prompt: |
  A low-loss design has the following losses with 15 t of payload.

  | Loss | m/s |
  |:--|:--:|
  | Gravity | 1,310 |
  | Steering | 102 |
  | Back-pressure | 63 |
  | Drag | 25 |

  Its first stage hands over at an altitude of 65 km, at 2,865 m/s and 18° above the horizon. The second stage then weighs 126.5 t, and its 981 kN engine burns for another 350 s or so.

  A colleague writes: "The steering loss is the one we can get rid of. Point the second stage along its velocity all the way up, as the first stage does, and we get 102 m/s back for nothing."

  Write your reply before you try it in the simulator. Say what will happen to the flight, support it with a rough calculation of your own, and say what the 102 m/s is paying for.
rubric:
  - "The steering loss would indeed go to zero, but the flight fails: the path bends below the horizontal well before the stage has orbital speed, and it falls back into the air"
  - "A number backs this up, such as the 885 m/s of upward speed lasting about 100 to 140 s of a 350 s burn, or the path bending at about 0.16° a second at the start"
  - The thrust held above the velocity is what carries the stage's weight until it's fast enough for the Earth's curvature to do it
  - (Bonus) The losses trade against each other, so what matters is their total for a flight that reaches orbit; the alternative way to stay up is a steeper handover, which costs more in gravity loss than 102 m/s
solution: |
  You'd get the 102 m/s, and you'd lose the rocket.

  With the engine along the velocity, nothing opposes the part of gravity that lies across the path. At handover gravity is about $9.6\,\text{m/s}^2$ and going around the Earth uses up $v^2/r = 2{,}865^2/(6.436\times10^6) \approx 1.3$ of it. The other $8.3\,\text{m/s}^2$ bends the path down. The stage arrives with an upward speed of $2{,}865 \times \sin 18^\circ \approx 885\,\text{m/s}$, and at $8.3\,\text{m/s}^2$ that would last about $107\,\text{s}$. The engine is still pushing partly upward while the path climbs, so it's really a bit longer, a little over two minutes. But the burn takes 350 s. When the climb runs out the stage is doing about 3.9 km/s, half of what it needs, and from there on it flies downhill, back into the atmosphere, with its engine helping it along.

  So the 102 m/s is the price of holding the stage up during the minutes when it's too slow to stay up by itself. You could avoid paying it by having the first stage hand over higher and steeper, but that's paid for in gravity loss. Going from the 2° kick to the 3° kick saved over 600 m/s of gravity loss for about 95 m/s of steering.

  To try it, set $\theta_2$ to 18° and the level-off to 150 s, which is roughly along the velocity. The steering loss falls to about 10 m/s, and the flight ends in the ground.
```

```problem
id: upper-stage-gravity-loss
level: 2
params:
  h: {range: [150, 300], step: 10}
  t: {range: [300, 380], step: 10}
  gam: {range: [3, 8], step: 0.5}
derived:
  g: mu_earth / (R_earth + h * 1000)^2
  loss: g * t * sind(gam)
prompt: |
  In a low-loss design the second stage burns for ${{t}}\,\text{s}$ at an average altitude of about ${{h}}\,\text{km}$, with an average flight-path angle of ${{gam}}°$. Estimate its gravity loss.
answer: loss
unit: m/s
tolerance: 0.03
hints:
  - The gravity loss is $\int g \sin\gamma\,dt$. With averages, that's $g\,t\sin\bar\gamma$.
  - At altitude, $g = \mu / (R + h)^2$.
solution: |
  The gravity loss is $\int g\sin\gamma\,dt$, and with average values for $g$ and $\gamma$ that's just $g\,t\sin\bar\gamma$. Gravity at this altitude is a bit weaker than on the ground, so work it out first: $g = \dfrac{\mu}{(R+h)^2} = \dfrac{3.986\times10^{14}}{(6.371\times10^6 + {{h}}\times10^3)^2} = {{g:4}}\,\text{m/s}^2$. Then

  $$\Delta v_{\text{grav}} \approx g\,t \sin\bar\gamma = {{g:4}} \times {{t}} \times \sin {{gam}}° = {{loss:3}}\,\text{m/s}$$

  Compare that with the first stage's loss of roughly 1 km/s. The upper stage burns about twice as long or more, but it's flying nearly level, so it pays far less. This is why a good ascent does most of its climbing early, while the speed is still low.
```

## Look at every design at once

::::step[Read the sweep map]
So far you've tried designs one at a time. Below the ledger, the lab flies all 399 combinations of pitch kick ($0.5$ to $5°$) and upper-stage pitch ($-10$ to $50°$) at once, holding your other settings fixed, and colors each one by its final perigee. (The sweep runs in a numerical engine that loads after the page. If it can't load on your device, the map is hidden.)

First find the green band of orbits. It's a narrow diagonal, and you already know why from the last step: a larger kick needs a steeper upper stage to recover the height it didn't gain. Then switch the coloring to **Losses** and find the cheapest corner of the band.

Now change the payload to 5 t and then to 20 t, and watch the band move and shrink. With the level-off at 300 s, only a handful of cells still reach orbit at 20 t, and by 22 t none do. That's this rocket's capacity to this orbit without help from the Earth's rotation. Notice also that a design tuned for one payload misses orbit with another, which is one reason real rockets use closed-loop guidance ([ascent guidance](lesson:ascent-guidance)).

Click a cell to fly that design. Check off this step when you've found the low-loss edge of the band.
::::

```problem
id: a-ton-of-payload
level: 3
params:
  ml: {range: [12, 18], step: 1}
  x: {range: [600, 1600], step: 100}
  y: {range: [50, 130], step: 10}
derived:
  b1: 137.1 + ml
  a1: b1 + 411
  b2: 4 + ml
  a2: b2 + 107.5
  s1: 311 * g0 * (1 / b1 - 1 / a1)
  s2: 348 * g0 * (1 / b2 - 1 / a2)
  tot: s1 + s2
  won: x * s1 / 1000
  lost: y * tot / 1000
  gain: won - lost
  size: abs(gain)
  even: tot / s1
require: size > 1.5
prompt: |
  Every design review comes down to somebody wanting to add mass somewhere. It helps to know in advance what a ton costs, and where on the rocket it costs the most.

  Take one stage. It burns a mass $m_p$ of propellant with exhaust velocity $v_e$, and when it has finished, a mass $m$ is left: the empty stage and everything it carries. So it supplies $\Delta v = v_e \ln\dfrac{m_p + m}{m}$.
steps:
  - ask: |
      The propellant stays the same and $m$ grows a little. At what rate does the stage's $\Delta v$ change with $m$?
    lhs: \frac{d(\Delta v)}{dm}
    answer: ve * (1 / (mp + m) - 1 / m)
    vars: [ve, mp, m]
    symbols: {ve: v_e, mp: m_p}
    catch:
      - {answer: -ve / m, say: "That's the burnout mass doing its part. The extra mass was aboard at ignition as well."}
      - {answer: ve * (1 / m - 1 / (mp + m)), say: "The size is right. Does a heavier stage gain speed or lose it?"}
      - {answer: ve * m / (mp + m), say: "You've differentiated the logarithm. Now the fraction inside it."}
    hints:
      - Split the logarithm first, into $\ln(m_p + m) - \ln m$.
    solution: |
      Split the logarithm into $\ln(m_p + m) - \ln m$ and differentiate each piece:

      $$\frac{d(\Delta v)}{dm} = v_e\left(\frac{1}{m_p + m} - \frac{1}{m}\right)$$

      The second fraction is the bigger one, so this is negative. And it's the mass at burnout that does most of the damage, because it's the small one.
  - ask: |
      The lab's rocket is carrying ${{ml}}\,\text{t}$ of payload.

      | | Propellant | Dry mass | $I_{sp}$ |
      |:--|:--:|:--:|:--:|
      | Stage 1 | 411 t | 25.6 t | 311 s |
      | Stage 2 | 107.5 t | 4 t | 348 s |

      Use your formula to find how much ideal $\Delta v$ the whole rocket loses for each ton of payload added. Give it as a positive number.
    answer: tot
    unit: m/s per t
    tolerance: 0.04
    hints:
      - The payload rides on both stages. For each of them, what is $m$?
    solution: |
      The payload rides on both stages, so it costs something in each. For the second stage $m = 4 + {{ml}} = {{b2}}\,\text{t}$ at burnout and ${{a2}}\,\text{t}$ at ignition. The first stage carries the whole second stage, propellant and all, so for it $m = {{b1}}\,\text{t}$ at burnout and ${{a1}}\,\text{t}$ at ignition.

      $$\text{stage 2:}\quad 348 \times 9.80665 \times \left(\frac{1}{ {{b2}} } - \frac{1}{ {{a2}} }\right) \approx {{s2:4}}\,\text{m/s per ton}$$

      $$\text{stage 1:}\quad 311 \times 9.80665 \times \left(\frac{1}{ {{b1}} } - \frac{1}{ {{a1}} }\right) \approx {{s1:4}}\,\text{m/s per ton}$$

      Together that's about ${{tot:4}}\,\text{m/s}$ for each ton, nearly all of it in the second stage. You can check it in the lab by adding a ton.
  - ask: |
      A supplier offers a new way of joining the stages. It would take ${{x}}\,\text{kg}$ off the empty first stage, but it adds ${{y}}\,\text{kg}$ to the empty second stage. Propellant and payload stay as they are. Would you take it? Answer with the change in the rocket's ideal $\Delta v$, negative if the rocket gets worse.
    answer: gain
    unit: m/s
    abs: 0.6
    hints:
      - A kilogram on the first stage is felt by one stage only. A kilogram on the second is felt by both.
    solution: |
      A kilogram of dry first stage is only carried by the first stage, so it costs ${{s1:4}}$ m/s per ton. A kilogram on the second stage is carried by both, just as the payload is, so it costs ${{tot:4}}$. The saving is worth $ {{x}}/1{,}000 \times {{s1:4}} \approx {{won:.1f}}\,\text{m/s}$ and the extra mass costs $ {{y}}/1{,}000 \times {{tot:4}} \approx {{lost:.1f}}\,\text{m/s}$:

      $$\text{change} \approx {{won:.1f}} - {{lost:.1f}} \approx {{gain:.1f}}\,\text{m/s}$$

      If that's positive you'd take the offer, and if it's negative you wouldn't, however good the headline saving looks. One kilogram on the second stage is worth about ${{even:2}}$ kilograms on the first, and that's the number to have in your head when somebody proposes a trade like this.
```

```problem
id: choose-the-kick
level: 3
cases:
  - {ml: 15, k1: 2.5, scat: 0.1, qlim: 38.0, best: 2.9, opt: 3.0, lo: 2.8, hi: 3.0, nx: 3.0, pb: 167, plo: 168, phi: 157, qhi: 37.3, lb: 1553, lopt: 1500, nxh: 3.1, bad: "a perigee of only 137 km", p1: 109, l1: 1789, q1: 34.9, p2: 137, l2: 1727, q2: 35.3, p3: 157, l3: 1667, q3: 35.7, p4: 168, l4: 1609, q4: 36.2, p5: 167, l5: 1553, q5: 36.7, p6: 157, l6: 1500, q6: 37.3, p7: 137, l7: 1448, q7: 37.8, p8: 111, l8: 1398, q8: 38.5}
  - {ml: 15, k1: 2.5, scat: 0.1, qlim: 36.8, best: 2.8, opt: 3.0, lo: 2.7, hi: 2.9, nx: 2.9, pb: 168, plo: 157, phi: 167, qhi: 36.7, lb: 1609, lopt: 1500, nxh: 3.0, bad: "37.3 kPa", p1: 109, l1: 1789, q1: 34.9, p2: 137, l2: 1727, q2: 35.3, p3: 157, l3: 1667, q3: 35.7, p4: 168, l4: 1609, q4: 36.2, p5: 167, l5: 1553, q5: 36.7, p6: 157, l6: 1500, q6: 37.3, p7: 137, l7: 1448, q7: 37.8, p8: 111, l8: 1398, q8: 38.5}
  - {ml: 17, k1: 2.3, scat: 0.1, qlim: 38.0, best: 2.7, opt: 2.8, lo: 2.6, hi: 2.8, nx: 2.8, pb: 180, plo: 189, phi: 160, qhi: 36.6, lb: 1575, lopt: 1517, nxh: 2.9, bad: "a perigee of only 132 km", p1: 145, l1: 1831, q1: 34.3, p2: 170, l2: 1763, q2: 34.7, p3: 186, l3: 1698, q3: 35.1, p4: 189, l4: 1635, q4: 35.6, p5: 180, l5: 1575, q5: 36.1, p6: 160, l6: 1517, q6: 36.6, p7: 132, l7: 1462, q7: 37.2, p8: 98, l8: 1408, q8: 37.8}
  - {ml: 17, k1: 2.3, scat: 0.2, qlim: 38.0, best: 2.6, opt: 2.8, lo: 2.4, hi: 2.8, nx: 2.7, pb: 189, plo: 170, phi: 160, qhi: 36.6, lb: 1635, lopt: 1517, nxh: 2.9, bad: "a perigee of only 132 km", p1: 145, l1: 1831, q1: 34.3, p2: 170, l2: 1763, q2: 34.7, p3: 186, l3: 1698, q3: 35.1, p4: 189, l4: 1635, q4: 35.6, p5: 180, l5: 1575, q5: 36.1, p6: 160, l6: 1517, q6: 36.6, p7: 132, l7: 1462, q7: 37.2, p8: 98, l8: 1408, q8: 37.8}
  - {ml: 17, k1: 2.3, scat: 0.1, qlim: 36.3, best: 2.6, opt: 2.8, lo: 2.5, hi: 2.7, nx: 2.7, pb: 189, plo: 186, phi: 180, qhi: 36.1, lb: 1635, lopt: 1517, nxh: 2.8, bad: "36.6 kPa", p1: 145, l1: 1831, q1: 34.3, p2: 170, l2: 1763, q2: 34.7, p3: 186, l3: 1698, q3: 35.1, p4: 189, l4: 1635, q4: 35.6, p5: 180, l5: 1575, q5: 36.1, p6: 160, l6: 1517, q6: 36.6, p7: 132, l7: 1462, q7: 37.2, p8: 98, l8: 1408, q8: 37.8}
  - {ml: 15, k1: 2.3, scat: 0.1, qlim: 38.0, best: 2.8, opt: 2.9, lo: 2.7, hi: 2.9, nx: 2.9, pb: 182, plo: 197, phi: 158, qhi: 36.7, lb: 1552, lopt: 1496, nxh: 3.0, bad: "a perigee of only 127 km", p1: 143, l1: 1869, q1: 34.1, p2: 171, l2: 1801, q2: 34.5, p3: 191, l3: 1735, q3: 34.9, p4: 200, l4: 1672, q4: 35.3, p5: 197, l5: 1611, q5: 35.7, p6: 182, l6: 1552, q6: 36.2, p7: 158, l7: 1496, q7: 36.7, p8: 127, l8: 1441, q8: 37.3}
  - {ml: 15, k1: 2.3, scat: 0.2, qlim: 36.4, best: 2.6, opt: 2.9, lo: 2.4, hi: 2.8, nx: 2.7, pb: 200, plo: 171, phi: 182, qhi: 36.2, lb: 1672, lopt: 1496, nxh: 2.9, bad: "36.7 kPa", p1: 143, l1: 1869, q1: 34.1, p2: 171, l2: 1801, q2: 34.5, p3: 191, l3: 1735, q3: 34.9, p4: 200, l4: 1672, q4: 35.3, p5: 197, l5: 1611, q5: 35.7, p6: 182, l6: 1552, q6: 36.2, p7: 158, l7: 1496, q7: 36.7, p8: 127, l8: 1441, q8: 37.3}
  - {ml: 15, k1: 2.3, scat: 0.1, qlim: 36.4, best: 2.7, opt: 2.9, lo: 2.6, hi: 2.8, nx: 2.8, pb: 197, plo: 200, phi: 182, qhi: 36.2, lb: 1611, lopt: 1496, nxh: 2.9, bad: "36.7 kPa", p1: 143, l1: 1869, q1: 34.1, p2: 171, l2: 1801, q2: 34.5, p3: 191, l3: 1735, q3: 34.9, p4: 200, l4: 1672, q4: 35.3, p5: 197, l5: 1611, q5: 35.7, p6: 182, l6: 1552, q6: 36.2, p7: 158, l7: 1496, q7: 36.7, p8: 127, l8: 1441, q8: 37.3}
  - {ml: 12, k1: 2.7, scat: 0.1, qlim: 39.0, best: 3.2, opt: 3.3, lo: 3.1, hi: 3.3, nx: 3.3, pb: 179, plo: 188, phi: 161, qhi: 38.1, lb: 1521, lopt: 1472, nxh: 3.4, bad: "a perigee of only 137 km", p1: 130, l1: 1792, q1: 35.3, p2: 156, l2: 1734, q2: 35.7, p3: 176, l3: 1678, q3: 36.2, p4: 187, l4: 1624, q4: 36.6, p5: 188, l5: 1571, q5: 37.1, p6: 179, l6: 1521, q6: 37.6, p7: 161, l7: 1472, q7: 38.1, p8: 137, l8: 1425, q8: 38.7}
  - {ml: 12, k1: 2.7, scat: 0.2, qlim: 37.8, best: 3.0, opt: 3.3, lo: 2.8, hi: 3.2, nx: 3.1, pb: 187, plo: 156, phi: 179, qhi: 37.6, lb: 1624, lopt: 1472, nxh: 3.3, bad: "38.1 kPa", p1: 130, l1: 1792, q1: 35.3, p2: 156, l2: 1734, q2: 35.7, p3: 176, l3: 1678, q3: 36.2, p4: 187, l4: 1624, q4: 36.6, p5: 188, l5: 1571, q5: 37.1, p6: 179, l6: 1521, q6: 37.6, p7: 161, l7: 1472, q7: 38.1, p8: 137, l8: 1425, q8: 38.7}
  - {ml: 12, k1: 2.7, scat: 0.1, qlim: 37.3, best: 3.0, opt: 3.3, lo: 2.9, hi: 3.1, nx: 3.1, pb: 187, plo: 176, phi: 188, qhi: 37.1, lb: 1624, lopt: 1472, nxh: 3.2, bad: "37.6 kPa", p1: 130, l1: 1792, q1: 35.3, p2: 156, l2: 1734, q2: 35.7, p3: 176, l3: 1678, q3: 36.2, p4: 187, l4: 1624, q4: 36.6, p5: 188, l5: 1571, q5: 37.1, p6: 179, l6: 1521, q6: 37.6, p7: 161, l7: 1472, q7: 38.1, p8: 137, l8: 1425, q8: 38.7}
  - {ml: 14, k1: 2.4, scat: 0.1, qlim: 38.0, best: 2.9, opt: 3.0, lo: 2.8, hi: 3.0, nx: 3.0, pb: 186, plo: 211, phi: 155, qhi: 37.0, lb: 1552, lopt: 1497, nxh: 3.1, bad: "a perigee of only 119 km", p1: 198, l1: 1858, q1: 34.4, p2: 219, l2: 1792, q2: 34.8, p3: 229, l3: 1729, q3: 35.2, p4: 226, l4: 1668, q4: 35.6, p5: 211, l5: 1608, q5: 36.0, p6: 186, l6: 1552, q6: 36.5, p7: 155, l7: 1497, q7: 37.0, p8: 119, l8: 1444, q8: 37.6}
  - {ml: 14, k1: 2.4, scat: 0.2, qlim: 36.2, best: 2.6, opt: 3.0, lo: 2.4, hi: 2.8, nx: 2.7, pb: 229, plo: 198, phi: 211, qhi: 36.0, lb: 1729, lopt: 1497, nxh: 2.9, bad: "36.5 kPa", p1: 198, l1: 1858, q1: 34.4, p2: 219, l2: 1792, q2: 34.8, p3: 229, l3: 1729, q3: 35.2, p4: 226, l4: 1668, q4: 35.6, p5: 211, l5: 1608, q5: 36.0, p6: 186, l6: 1552, q6: 36.5, p7: 155, l7: 1497, q7: 37.0, p8: 119, l8: 1444, q8: 37.6}
  - {ml: 14, k1: 2.4, scat: 0.1, qlim: 36.2, best: 2.7, opt: 3.0, lo: 2.6, hi: 2.8, nx: 2.8, pb: 226, plo: 229, phi: 211, qhi: 36.0, lb: 1668, lopt: 1497, nxh: 2.9, bad: "36.5 kPa", p1: 198, l1: 1858, q1: 34.4, p2: 219, l2: 1792, q2: 34.8, p3: 229, l3: 1729, q3: 35.2, p4: 226, l4: 1668, q4: 35.6, p5: 211, l5: 1608, q5: 36.0, p6: 186, l6: 1552, q6: 36.5, p7: 155, l7: 1497, q7: 37.0, p8: 119, l8: 1444, q8: 37.6}
derived:
  k2: k1 + 0.1
  k3: k1 + 0.2
  k4: k1 + 0.3
  k5: k1 + 0.4
  k6: k1 + 0.5
  k7: k1 + 0.6
  k8: k1 + 0.7
  price: lb - lopt
  thick: round(10 * scat)
prompt: |
  You've flown the lab's rocket with ${{ml}}\,\text{t}$ of payload at eight pitch kicks, with everything else held fixed.

  | Kick (°) | Perigee (km) | Losses (m/s) | Max-Q (kPa) |
  |:--:|:--:|:--:|:--:|
  | {{k1:.1f}} | {{p1}} | {{l1}} | {{q1:.1f}} |
  | {{k2:.1f}} | {{p2}} | {{l2}} | {{q2:.1f}} |
  | {{k3:.1f}} | {{p3}} | {{l3}} | {{q3:.1f}} |
  | {{k4:.1f}} | {{p4}} | {{l4}} | {{q4:.1f}} |
  | {{k5:.1f}} | {{p5}} | {{l5}} | {{q5:.1f}} |
  | {{k6:.1f}} | {{p6}} | {{l6}} | {{q6:.1f}} |
  | {{k7:.1f}} | {{p7}} | {{l7}} | {{q7:.1f}} |
  | {{k8:.1f}} | {{p8}} | {{l8}} | {{q8:.1f}} |

  The optimizer has looked at the same rocket and recommends a kick of ${{opt:.1f}}^\circ$. The simulator flies exactly what you tell it to, but the real rocket won't. On the day, winds and small differences in thrust act like an error in the kick of up to ${{scat}}^\circ$ either way. The perigee mustn't be below 150 km, and the structure is cleared for a peak dynamic pressure of ${{qlim:.1f}}\,\text{kPa}$. Within those two limits you want the losses as low as you can get them, because they come off the payload.

  Which kick from the table would you load into the flight computer?
answer: best
unit: degrees
abs: 0.04
hints:
  - Take the optimizer's kick and let the day go against you. Where do you end up?
  - For each kick you might choose, look at the rows an error could carry you to, in both directions. All of them have to be flights you'd accept.
solution: |
  The optimizer's ${{opt:.1f}}^\circ$ is a perfectly good orbit, but it's the last row that is. With the error going the wrong way the flight lands in a row with a perigee below 150 km. An optimizer that's asked only for the lowest losses will always walk up to the edge like that, because the losses go down all the way to it. And nobody told it about the pressure limit.

  So don't judge a row by itself. Judge it by the worst it can turn into. With an error of up to ${{scat}}^\circ$, a kick of ${{best:.1f}}^\circ$ becomes anything from ${{lo:.1f}}^\circ$, where the perigee is ${{plo}}\,\text{km}$, to ${{hi:.1f}}^\circ$, where it's ${{phi}}\,\text{km}$ and the pressure peaks at ${{qhi:.1f}}\,\text{kPa}$. All of that is acceptable. The next kick up could drift to ${{nxh:.1f}}^\circ$, and that means {{bad}}. Smaller kicks are safe too, for a while, but they lose more. So I'd load ${{best:.1f}}^\circ$.

  The caution costs ${{lb}} - {{lopt}} = {{price}}\,\text{m/s}$ of extra losses compared with the optimizer's design. That comes off the payload, and it's still better than losing all of it.
```

```problem
id: payload-trade
level: 3
params:
  ml: {choice: [5, 10, 15]}
  dm: {choice: [2, 4, 5]}
derived:
  a1: 411 + 25.6 + 107.5 + 4 + ml
  b1: a1 - 411
  a2: 107.5 + 4 + ml
  b2: 4 + ml
  dvA: 311 * g0 * ln(a1 / b1) + 348 * g0 * ln(a2 / b2)
  a1n: a1 + dm
  b1n: b1 + dm
  a2n: a2 + dm
  b2n: b2 + dm
  dvB: 311 * g0 * ln(a1n / b1n) + 348 * g0 * ln(a2n / b2n)
  lost: dvA - dvB
prompt: |
  The lab's rocket carries ${{ml}}\,\text{t}$ of payload. By how much does its total ideal $\Delta v$ (both stages burned to depletion) fall if ${{dm}}\,\text{t}$ more is added? Stage 1: 411 t propellant, 25.6 t dry, 311 s. Stage 2: 107.5 t propellant, 4 t dry, 348 s. (In the lab this total is the whole of the ledger's "supplied" bar, faint end included. In numbers, it's the Total of the table's "Ideal Δv" row plus the "m/s more" that the note under the table gives for the unused upper-stage propellant.)
answer: lost
unit: m/s
hints:
  - Work out the full-tank $\Delta v$ of each stage before and after. The payload appears in every mass.
  - Most of the change comes from stage 2, whose burnout mass is mostly payload.
solution: |
  The total is the rocket equation applied to each stage and added up, $\Delta v = v_{e1}\ln(m_0/m_f)_1 + v_{e2}\ln(m_0/m_f)_2$, with exhaust velocities $311 \times 9.80665 = 3{,}049.9\,\text{m/s}$ and $348 \times 9.80665 = 3{,}412.7\,\text{m/s}$. Before the change, stage 1 runs from ${{a1}}$ to ${{b1}}\,\text{t}$ and stage 2 from ${{a2}}$ to ${{b2}}\,\text{t}$:

  $$\Delta v = 3{,}049.9\ln\frac{ {{a1}} }{ {{b1}} } + 3{,}412.7\ln\frac{ {{a2}} }{ {{b2}} } = {{dvA:int}}\,\text{m/s}$$

  The extra payload rides the whole way, so it adds ${{dm}}\,\text{t}$ to every one of those four masses:

  $$\Delta v' = 3{,}049.9\ln\frac{ {{a1n}} }{ {{b1n}} } + 3{,}412.7\ln\frac{ {{a2n}} }{ {{b2n}} } = {{dvB:int}}\,\text{m/s}$$

  The rocket loses about ${{lost:int}}\,\text{m/s}$. Look at where it loses it. A metric ton added at the top costs far more Δv than a metric ton added to the first stage would, because it sits in the small burnout mass of the upper stage, where it changes the mass ratio a lot. This is the leverage that [staging](lesson:staging) provides, working in reverse for payload.
```

::::step[Let the optimizer try]{auto="optimised"}
Start from your best design and press **Optimize from here**. The optimizer is a Nelder–Mead search. It flies a few hundred variations of your four steering controls (it leaves the payload and the throttle alone), always moving toward lower total losses while keeping the perigee above 150 km. It never computes a derivative. All it does is compare one flight with another.

Compare its answer with yours. For a 15 t payload it finds total losses of about 1.48 km/s and a total ideal Δv of about 9.44 km/s, which looks very close to the course figure. Remember, though, that the course's 9.4 km/s already has the Earth's rotation taken off and this one doesn't, so like for like the optimizer is doing about 0.25 km/s better than the budget. (If your design already sits at that minimum, it says so and leaves the design unchanged.) Before you take its answer, though, look closely at the orbit it ends in.
::::

```problem
id: optimiser-orbit
type: self
level: 2
prompt: |
  The optimizer's best design ends in an orbit of roughly $150 \times 650\,\text{km}$, with a perigee just above the 150 km limit, instead of a near-circular orbit at 400 km. Explain why minimizing the losses pushes it there, say what a real mission would do next, and say whether the saving survives that step.
rubric:
  - Lower, flatter flight means less time climbing, so less gravity loss; the cheapest trajectory reaches cutoff as low as allowed
  - The cutoff fixes the semi-major axis (the energy), so a low perigee forces a high apogee
  - A real mission would circularize with a small burn at apogee (about 0.14 km/s here), which is still less than the Δv that the low trajectory saved (about 0.35 km/s)
  - (Bonus) The optimizer optimizes only what it is told to; the objective, not the algorithm, decides what "best" means
solution: |
  Gravity loss piles up during every second spent climbing. The optimizer cuts it by flying lower and flatter, so it reaches cutoff as low as the 150 km perigee rule lets it. But cutoff happens at a fixed orbital energy, which is to say at a fixed semi-major axis of $R + 400\,\text{km}$. The perigee and apogee altitudes have to average to 400 km, so if the perigee is near 150 km, the apogee must be near $2 \times 400 - 150 = 650\,\text{km}$.

  A real mission would coast up to apogee and circularize there. How big is that burn? The [[vis-viva-equation|vis-viva equation]], $v^2 = \mu\,(2/r - 1/a)$, gives the speed at 650 km on this ellipse as about 7.39 km/s, and the circular speed there, $\sqrt{\mu/r}$, is about 7.53 km/s, so the burn is about 0.14 km/s. Set that against what the low trajectory saved. Its losses are about 0.58 km/s smaller than those of a first, lofted design. But it also cuts off lower down, where the same orbital energy means more speed, so it ends up about 0.23 km/s faster. In Δv spent, then, it saved about 0.35 km/s (9.44 against 9.79), and about 0.2 km/s of that is left after the burn.

  All the same, the optimizer did exactly what it was told and no more. Nobody told it we wanted a circular orbit at 400 km, so it didn't give us one. Choosing the objective is the real engineering decision, and running the optimizer is the easy part.
```

:::recap
- The [[rocket-equation|rocket equation]] fixes how much Δv is available, and the steering decides where it goes. An exact ledger divides it into gravity, drag, steering and back-pressure losses plus the speed that's kept.
- Going straight up reaches space easily and never reaches orbit, because orbit needs sideways speed and every second of steep climbing costs $g\sin\gamma$.
- The pitch kick is a small number with a large effect, because the gravity turn amplifies it. Too small a kick lofts the trajectory and wastes Δv to gravity. Too large a kick takes the rocket into dense air.
- For a large rocket the gravity loss dominates (1 to 2 km/s). Drag and back-pressure are tens of meters per second each, and steering loss is the price of flattening the climb.
- A map of every design shows that the orbits lie on a narrow band that moves with the payload. An optimizer finds the cheapest edge of whatever goal it's given.
:::
