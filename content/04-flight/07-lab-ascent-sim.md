---
id: lab-ascent-sim
title: "Lab: Fly to Orbit"
summary: Fly a two-stage rocket from the pad to a stable orbit, then measure where its Δv went.
kind: lab
minutes: 55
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

The second stage cuts off ([[seco]]) at the moment the orbit's [[semi-major-axis]] equals that of a 400 km circular orbit. Notice that this fixes the size of the orbit and says nothing about its shape, so the shape is left to the climb. If the rocket arrives level at 400 km, the orbit is a circle. If it arrives lower, or still climbing, the orbit is an ellipse with the same semi-major axis. The lab counts the result as an orbit if the perigee is at least 150 km.

:::note
The model leaves out a great deal: the Earth's rotation (worth about 0.4 km/s for an eastward launch), the fairing, guidance that corrects itself, winds, and all rotational motion of the vehicle. The steering law is open-loop, which means it takes no account of where the rocket actually is. Nothing downstream fixes a bad setting for you, so your settings matter a great deal.
:::

## Where every meter per second goes

The lab keeps a ledger of the $\Delta v$, and the ledger isn't an estimate. It's exact, and it's worth a few minutes to see why, because then you'll know what each row of it means.

Start from how the speed changes along the flight path, which we worked out in [the ascent lesson](lesson:ascent-trajectories). There the thrust always pointed along the velocity. Here the second stage steers, so I've let the thrust point off the velocity by an angle $\alpha$:

$$\dot v = \frac{F}{m}\cos\alpha - \frac{D}{m} - g\sin\gamma, \qquad F = F_{\text{vac}} - p\,A_e,$$

where $D$ is the drag and $\gamma$ is the [[flight-path-angle]]. Only the part of the thrust that lies along the velocity adds speed, and that part is $F\cos\alpha$.

Now we'd like to compare what the engine actually gives with the best it could possibly give, which is its full vacuum thrust pointed straight ahead. So let's write the useful thrust as that ideal amount less whatever is lost. Pointing off the velocity loses a piece: $F\cos\alpha = F - F(1-\cos\alpha)$. And the air pressing on the nozzle has already lost a piece, because $F = F_{\text{vac}} - pA_e$. Replace the first $F$ on the right of $F - F(1-\cos\alpha)$ with $F_{\text{vac}} - pA_e$ and divide by the mass, and we get $\tfrac{F}{m}\cos\alpha = \tfrac{F_{\text{vac}}}{m} - \tfrac{pA_e}{m} - \tfrac{F}{m}(1-\cos\alpha)$. The equation for the speed is then one gain and four losses:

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

::::step[Cut the losses]{auto="low-losses"}
Bring the total losses below **1,600 m/s** while still reaching orbit with a payload of at least 15 t.

Change one control at a time, so you can see what each one does. Start with a slightly larger kick, around $3°$. The perigee drops below the ground, so that alone won't do. You have to recover the height with the upper stage, by making it hold its nose up for longer. Either lengthen the level-off time to about 400 s and leave $\theta_2$ near $28°$, or lengthen it to about 350 s and raise $\theta_2$ to between $31°$ and $35°$. The window is narrow either way: at 400 s a $\theta_2$ of about $30°$ or more overshoots, and the perigee drops again. Raising $\theta_2$ on its own does recover the perigee, but it doesn't quite bring the losses under 1,600 m/s. As you go, watch the gravity loss fall and the steering loss rise.

Try the Max-Q throttle-down as well. It lowers the peak dynamic pressure by 2 to 5 kPa, depending on the design, but the first stage then burns for longer. Guess which way the gravity loss will go, and then see whether it does. It will probably also cost your design its orbit, so switch it off again before you go on.
::::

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
