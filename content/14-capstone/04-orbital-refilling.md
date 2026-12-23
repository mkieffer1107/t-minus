---
id: orbital-refilling
title: Orbital Refilling and Depots
summary: Refilling a ship's tanks in orbit starts the rocket equation over, and the logistics of doing it
  (how many tankers, how much boils away, how to pour a liquid that weighs nothing) decide what missions to
  the Moon and Mars cost.
minutes: 100
prereqs:
  - starship-architecture
  - cryogenics
  - rendezvous
  - systems-engineering
exercises:
  - rocket-equation
  - cryogenics
  - systems-engineering
objectives:
  - Compute the Δv of a refilled ship leaving low Earth orbit, and the cargo it can take with the propellant it has
  - Estimate the number of tanker flights, including boil-off and transfer losses, and say how often they have to fly
  - Explain the physics of moving cryogenic propellant in microgravity, and size the push that settles it
  - Choose between a depot and direct transfer, and decide how many spare tankers a campaign needs
practice:
  - finish-the-timetable
  - cargo-with-what-you-have
  - longest-gap
  - read-the-depot-log
  - how-hard-to-push
  - spare-tankers
  - depot-or-direct
terms:
  - orbital-refilling
  - propellant-depot
  - tanker-flight
  - propellant-transfer
  - settling-acceleration
  - bond-number
notes: "A ship with ~1,200+ t of propellant and ~100+ t dry + payload has ≈ 6+ km/s from LEO. Tanker count =
  propellant needed / delivered per flight, inflated by boil-off and transfer losses. Widget: tanker-campaign
  (payload per tanker, boil-off %/day, cadence, target → flights, days, boil-off ceiling). Added term
  bond-number. The settling-thrust solution's range was corrected: the parameter ranges give about 0.6 to 140 kg
  of equivalent weight, not up to a few tens of kilograms."
---

A Starship upper stage that reaches low Earth orbit has done something hard, and for the moment it can't do much else. The climb used up almost all of the propellant it left the pad with. So there it is in orbit, with perhaps a hundred metric tons of cargo and its tanks close to empty, and about all it has enough left for is coming home.

Now suppose its tanks are filled again, right there in orbit. The same ship, with the same engines and the same structure, then has more [[delta-v]] than its own engines spent getting it to orbit, enough to set off for Mars. Nothing about the vehicle has changed except where its propellant came from. That sounds like getting something for nothing. It isn't, but the cost has moved somewhere you might not think to look.

None of this is special to Starship. Refilling in orbit has been studied for decades as a way to send heavy payloads beyond low orbit without building ever bigger rockets, and NASA's plans for landing on the Moon have used it with more than one lander design. The arithmetic is short. The hard part is the plumbing: pouring a liquid from one spacecraft into another, when nothing in either of them weighs anything, is much harder than it sounds.

## Resetting the rocket equation

The [[rocket-equation|rocket equation]] doesn't care where a vehicle is or how it got there. We derived it in [its own lesson](lesson:rocket-equation), and all it looks at is the exhaust velocity $v_e$ and the [[mass-ratio]] at the start of the burn we're asking about, the mass $m_0$ when the engines light over the mass $m_f$ when they stop:

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Nothing in it remembers earlier burns.

So follow the ship. On the way up, the ship and its booster spend their propellant on 9.4 km/s or so of climb (the architecture lesson allowed 9.5, with margin), and the ship reaches orbit nearly empty, which leaves it a mass ratio only a little above 1 for whatever it does next. Fill its tanks in orbit and the next burn starts from a fresh, large $m_0$. The exponential gets paid again from the beginning, instead of being stacked on top of the one that was paid for the launch. That's [[orbital-refilling]]: one impossibly large rocket is replaced by several possible launches, each of which needs only a mass ratio that a real vehicle can reach.

:::think
Imagine instead one rocket that carries a 100 t payload from the ground onto a path to Mars in a single flight. That's 9.4 km/s to reach orbit plus 3.6 km/s for the burn that sends it toward Mars (the trans-Mars injection), 13 km/s in all. With methane and oxygen, $v_e \approx 3.6\,\text{km/s}$. What overall mass ratio would that rocket need? And how does refilling get around it?

---

Turn the rocket equation around to get the mass ratio, $m_0/m_f = e^{\Delta v/v_e}$. The rocket has to cover $13.0/3.6 = 3.6$ exhaust velocities, so $m_0/m_f = e^{3.6} \approx 37$. Even split into stages, a rocket like that comes out at thousands of metric tons for a modest payload, and almost all of it is thrown away on the way.

Refilling cuts the 13 km/s into two pieces. The 9.4 km/s launch is paid for by the booster and the ship, as usual. The 3.6 km/s burn is paid for with propellant that came up on *other* launches. Each piece needs only its own modest mass ratio. What the mission costs now is a number of launches instead of an enormous mass ratio, and once the vehicles are reusable, a launch is the cheaper thing to spend.
:::

Why should cutting the Δv in two help that much? It's the shape of the exponential. When Δv adds, mass ratios multiply:

$$e^{(9.4 + 3.6)/3.6} = e^{9.4/3.6} \times e^{3.6/3.6} \approx 13.6 \times 2.7$$

In a single vehicle the factor of 2.7 for leaving orbit multiplies the factor of 13.6 for getting there, because every kilogram of propellant for the departure burn has to be lifted from the ground first. Refilling lifts the departure propellant on separate launches, and the two factors never meet inside one vehicle.

To put in real numbers we need a ship. All the Starship figures here are approximate and still changing (see [the architecture lesson](lesson:starship-architecture)), so read them as a fair picture and not as a datasheet:

| | Roughly |
|---|:--:|
| Propellant a ship holds, depending on the version | 1,200 to 1,600 t |
| Dry mass of a ship | 100 to 130 t |
| $I_{sp}$ of a sea-level Raptor, in vacuum | about 350 s |
| $I_{sp}$ of a vacuum Raptor | about 380 s |

The ship carries three engines of each kind, so for burns in space we'll take a blended $I_{sp} \approx 365\,\text{s}$, halfway between the two, as in the architecture lesson.

:::example[A refilled ship leaving low Earth orbit]
A ship with a dry mass of 120 t carries 100 t of cargo. It's refilled in orbit to 1,200 t of propellant. With $I_{sp} = 365\,\text{s}$, how much $\Delta v$ does it have? How does that compare with the same ship as it arrived in orbit, with 30 t of propellant left?

---

A rough guess first. Full, the ship is about 1,400 t, and empty about 200 t, a mass ratio of about 7. The logarithm of 7 is a little under 2, so I'd expect a little under two exhaust velocities, something near 7 km/s.

The exhaust velocity comes from the specific impulse, $v_e = I_{sp}\,g_0 = 365 \times 9.807 \approx 3{,}579\,\text{m/s}$.

Refilled, the ship starts the burn with its propellant, its structure and its cargo, $m_0 = 1{,}200 + 120 + 100 = 1{,}420\,\text{t}$, and when the propellant is gone it's left with $m_f = 220\,\text{t}$:

$$\Delta v = 3{,}579 \ln\frac{1{,}420}{220} \approx 3{,}579 \times 1.865 = 6{,}675\,\text{m/s}$$

Not refilled, it starts with only the 30 t it had left (the architecture lesson's 15 t of landing propellant, plus the 15 t saved by carrying 100 t of cargo instead of 115 t), so $m_0 = 250\,\text{t}$ and $\Delta v = 3{,}579 \ln(250/220) = 458\,\text{m/s}$.

So refilling multiplies what the ship can do from orbit by about fifteen. 6.7 km/s covers trans-Mars injection (3.6 km/s) and leaves more than 3 km/s for a faster trip and the landing burn at Mars, which is the budget of [the next lesson](lesson:mars-mission).

As a check against the climb: 6.7 km/s is a little more than the ship's own engines gave it on the way up (about 6.3 km/s in the architecture lesson), but less than the 9.5 km/s that lesson budgeted for reaching orbit, as it must be. The ship alone, a single stage with a heavy dry mass, could never reach orbit from the ground, and it's the booster that pays for the first part of the climb.
:::

```problem
id: refilled-ship-dv
level: 1
quick: true
params:
  mp: {range: [1000, 1500], step: 50}
  dry: {range: [100, 130], step: 5}
  pl: {range: [0, 150], step: 10}
  isp: {range: [360, 380], step: 5}
derived:
  ve: isp * g0
  m0: mp + dry + pl
  mf: dry + pl
  dv: ve * ln(m0 / mf) / 1000
  dvm: 1000 * dv
prompts:
  - |
    A ship with a dry mass of ${{dry}}\,\text{t}$ and ${{pl}}\,\text{t}$ of cargo is refilled in low Earth orbit to ${{mp}}\,\text{t}$ of propellant. Its engines give $I_{sp} = {{isp}}\,\text{s}$. What $\Delta v$ does it have, in km/s?
  - |
    After refilling, a ship holds ${{mp}}\,\text{t}$ of methane and oxygen. Its dry mass is ${{dry}}\,\text{t}$, it carries ${{pl}}\,\text{t}$ of cargo, and $I_{sp} = {{isp}}\,\text{s}$. Find its $\Delta v$ in km/s.
answer: dv
unit: km/s
hint: The cargo and the dry structure are aboard at both ends of the burn, so they go into $m_0$ and into $m_f$.
solution: |
  Start with the exhaust velocity, $v_e = I_{sp}\,g_0 = {{isp}} \times 9.807 \approx {{ve:4}}\,\text{m/s}$. At ignition the ship holds its propellant, its structure and its cargo, $m_0 = {{mp}} + {{dry}} + {{pl}} = {{m0}}\,\text{t}$, and at burnout only the structure and cargo are left, $m_f = {{mf}}\,\text{t}$. The rocket equation then gives

  $$\Delta v = {{ve:4}} \ln\frac{ {{m0}} }{ {{mf}} } \approx {{dvm:3}}\,\text{m/s} = {{dv:3}}\,\text{km/s}$$
```

```problem
id: cargo-with-what-you-have
level: 2
params:
  S: {range: [700, 1000], step: 10}
  bp: {range: [0.2, 0.8], step: 0.1}
  D: {range: [10, 40], step: 1}
  dv: {range: [5400, 6200], step: 50}
  md: {range: [115, 130], step: 5}
  C: {range: [20, 90], step: 5}
derived:
  b1: 1 - bp / 100
  Sd: S * b1^D
  ve: 365 * g0
  R: exp(dv / ve)
  R1: R - 1
  mf: Sd / R1
  most: mf - md
  left: most - C
  naive: S / R1 - md - C
require: [abs(left) > 5, most > 5]
prompt: |
  A ship is waiting in low orbit for its window to Mars when the news comes that the last tankers won't fly. It has ${{S}}\,\text{t}$ of propellant aboard now, and it loses ${{bp}}\%$ of what's left every day. The window opens in ${{D}}$ days.

  From here the ship needs ${{dv}}\,\text{m/s}$ in all, landing included, at $I_{sp} = 365\,\text{s}$. Its dry mass is ${{md}}\,\text{t}$ and it's carrying ${{C}}\,\text{t}$ of cargo. How many metric tons of cargo does it have to spare? Make it negative if some has to be left behind, and say how much.
answer: left
unit: t
abs: 1.2
hints:
  - How much propellant will there be on the day it leaves?
  - You know the propellant and the Δv. What's the most that can be left when the propellant is gone?
solution: |
  The propellant is what's fixed here, so let it tell us how much ship and cargo it can move. By the day of departure ${{S}} \times {{b1}}^{ {{D}} } \approx {{Sd:4}}\,\text{t}$ of it is left.

  The burns need a mass ratio of $e^{\Delta v/v_e} = e^{ {{dv}}/(365 \times 9.807)} \approx {{R:4}}$. The propellant is $R - 1$ times the mass at burnout, so the mass at burnout can be at most

  $$m_f = \frac{ {{Sd:4}} }{ {{R1:4}} } \approx {{mf:4}}\,\text{t}$$

  The ship itself is ${{md}}\,\text{t}$ of that, so it can carry ${{most:3}}\,\text{t}$. It has ${{C}}\,\text{t}$ aboard, which leaves ${{left:.1f}}\,\text{t}$ to spare, and if that's negative, that much has to come off.

  Each metric ton of cargo needs ${{R1:3}}$ tons of propellant to move it. That's why one tanker that doesn't fly can take a couple of dozen tons of cargo with it.
```

## Counting tankers

A [[tanker-flight]] is a launch whose only cargo is propellant for some other vehicle. How many does one refill take? The first guess is a division:

$$N \approx \frac{\text{propellant needed in orbit}}{\text{propellant delivered per tanker}}$$

The top of that fraction comes from the rocket equation, turned around. A burn of $\Delta v$ needs a mass ratio $m_0/m_f = e^{\Delta v/v_e}$, and the propellant is the difference between the full mass and the empty one:

$$m_p = m_0 - m_f = m_f\left(e^{\Delta v/v_e} - 1\right)$$

where $m_f$ is what's left when the burn is over, the dry ship and its cargo.

The bottom of the fraction is roughly what a ship can lift to orbit, because a tanker is just a ship whose payload *is* propellant. It's often quoted as 100 to 150 t, depending on how much the tanker keeps back for its own deorbit burn and landing. Filling 1,200 t at 100 t a flight takes 12 tankers.

Twelve is too few, and for two reasons. Each [[propellant-transfer]] loses a little on the way: the lines have to be chilled before liquid will flow through them, vapor gets vented, and some propellant is always left behind in the tanker. And everything that's already been delivered is slowly boiling away. In [the cryogenics lesson](lesson:cryogenics) the heat $\dot Q_\text{leak}$ that leaks into a tank boiled propellant at a rate set by the [[latent-heat]] $h_{fg}$,

$$\dot m_\text{boil} = \frac{\dot Q_\text{leak}}{h_{fg}}$$

and in orbit that [[boil-off]] runs the whole time the ship sits waiting for its next tanker.

Let's build the simplest model that has both losses in it. Each tanker carries a load $P$, and a fraction $f$ of it is lost in the transfer, so it delivers $d = P(1-f)$. Tankers arrive $T_c$ days apart, and between them a fraction $b$ of the stored propellant boils away each day. After one day the store has been multiplied by $1 - b$, after two days by $(1-b)^2$, and over the whole gap between tankers by

$$r = (1-b)^{T_c}$$

a number a little less than 1.

You may have noticed that I've changed the model. The cryogenics lesson gave boil-off in kilograms per second, set by the heat leak, and I'm taking a fixed *fraction* of the store per day, mainly because it keeps the arithmetic tidy. It does change one conclusion, so keep it in mind: a loss proportional to the store puts a ceiling on how much a depot can ever hold, and a fixed heat leak doesn't. With a fixed leak the loss is so many kilograms a day whatever the tank holds, and what you get is a slower fill, not a ceiling.

:::think
Call $S_n$ the mass stored just after the $n$th tanker has docked and delivered. The tank was empty before the first one. Write $S_n$ in terms of $S_{n-1}$, or follow each delivery on its own through the gaps it has to wait. Then find $S_n$ from $d$, $r$ and $n$ alone, with no sum left in it.

```formula
lhs: S_n
answer: d * (1 - r^n) / (1 - r)
vars: {d: [80, 150], r: [0.8, 0.97], n: [2, 12]}
catch:
  - answer: d / (1 - r)
    say: That's the sum when it never ends. Here it stops after n deliveries.
  - answer: r * d * (1 - r^n) / (1 - r)
    say: Every delivery in this one has lost something, even the last. We're counting just after the last tanker has docked.
  - answer: d * (1 - r^(n - 1)) / (1 - r)
    say: One delivery is missing. How many terms are there after n dockings?
```

---

Between one docking and the next the store is multiplied by $r$, and then the new tanker adds $d$:

$$S_n = r\,S_{n-1} + d, \qquad S_0 = 0$$

To solve it, follow each delivery on its own. By the time of the $n$th docking, the first delivery has sat through $n-1$ gaps, so only $r^{n-1}$ of it is left. The second has sat through $n-2$ gaps and keeps $r^{n-2}$ of itself, and so on down to the latest, which hasn't lost anything yet. Add them up and you get a geometric series:

$$S_n = d\,(1 + r + r^2 + \dots + r^{n-1}) = d\,\frac{1 - r^n}{1 - r}$$

If that sum has slipped your mind, multiply $1 + r + \dots + r^{n-1}$ by $1 - r$ and write out both halves. Each power of $r$ turns up once with a plus sign and once with a minus, except the $1$ at the start and the $-r^n$ at the end, so the product is $1 - r^n$.
:::

Now watch what happens as the tankers keep coming. Since $r$ is less than 1, $r^n$ shrinks toward zero as $n$ grows, and the store doesn't grow without limit. It levels off at a **ceiling**:

$$S_\infty = \frac{d}{1 - r}$$

You can see why it has to level off without any algebra. The more there is in the tank, the more boils away between dockings, $(1 - r)S$ of it. At some point that loss is exactly one delivery, and from then on each new tanker only replaces what boiled off since the last one. Set $(1 - r)S = d$ and you get the ceiling again.

For a small daily loss the ceiling takes a simpler form. Expand $(1-b)^{T_c}$ by the binomial theorem and keep only the first-order term: when $bT_c$ is small, $(1-b)^{T_c} \approx 1 - bT_c$, so $1 - r \approx bT_c$ and

$$S_\infty \approx \frac{d}{b\,T_c}$$

That's the delivery per tanker divided by the fraction lost between tankers. And it has an uncomfortable consequence. If the ceiling is below what the ship needs, no number of tankers will ever fill it.

```problem
id: tankers-no-losses
level: 1
params:
  dv: {range: [3500, 6000], step: 250}
  mf: {range: [150, 250], step: 10}
  P: {range: [100, 150], step: 10}
derived:
  ve: 365 * g0
  ratio: exp(dv / ve)
  mp: mf * (ratio - 1)
  n: ceil(mp / P)
require: abs(mp / P - round(mp / P)) > 0.03
prompt: |
  A ship must make a ${{dv}}\,\text{m/s}$ burn from low Earth orbit. Its burnout mass (dry plus cargo) is ${{mf}}\,\text{t}$ and $I_{sp} = 365\,\text{s}$. It arrives in orbit empty. Ignoring boil-off and transfer losses, how many tankers of ${{P}}\,\text{t}$ each does it take to fill it?
answer: n
abs: 0.5
hints:
  - Turn the rocket equation around for the propellant, $m_p = m_f\,(e^{\Delta v/v_e} - 1)$.
  - Nobody can launch part of a tanker, so round up.
solution: |
  First the exhaust velocity, $v_e = 365 \times 9.807 \approx {{ve:4}}\,\text{m/s}$. The burn needs a mass ratio $m_0/m_f = e^{\Delta v/v_e} = e^{ {{dv}}/(365 \times 9.807)} \approx {{ratio:4}}$, and the propellant is the difference between the full mass and the empty one:

  $$m_p = {{mf}} \times ({{ratio:4}} - 1) \approx {{mp:int}}\,\text{t}$$

  Each tanker brings ${{P}}\,\text{t}$, and a fraction of a tanker can't fly, so round the division up: $N = \lceil {{mp:int}}/{{P}} \rceil = {{n}}$ tankers.
```

```problem
id: boiloff-ceiling
type: expression
level: 3
vars: {d: [50, 150], b: [0.001, 0.02], T: [1, 20]}
prompt: |
  Each tanker adds a mass $d$ to a depot, tankers arrive every $T_c$ days, and stored propellant loses a fraction $b$ per day. What is the most propellant the depot can ever hold, however many tankers fly?
lhs: S_\infty
symbols: {T: T_c}
catch:
  - {answer: d / (b * T), say: "That's the short form for a small loss. Write the exact one."}
  - {answer: d / (1 - b)^T, say: "That's bigger than one delivery by a little. At the ceiling, what does each delivery replace?"}
  - {answer: d / (1 - b * T), say: "Which part of the store is lost between dockings, and which part survives?"}
answer: d / (1 - (1 - b)^T)
answerTex: \frac{d}{1 - (1-b)^{T_c}}
hints:
  - Write the store after each docking as $S_n = r S_{n-1} + d$, with $r = (1-b)^{T_c}$.
  - At the ceiling, a docking adds exactly what was lost since the last one, so $S = rS + d$.
solution: |
  At the ceiling nothing changes from one docking to the next: the store just after each docking is the same every time. So it satisfies $S = rS + d$, with $r = (1-b)^{T_c}$ the fraction that survives the gap between tankers. Collect the $S$ terms on one side, $S(1 - r) = d$, and divide:

  $$S_\infty = \frac{d}{1 - (1 - b)^{T_c}} \approx \frac{d}{b\,T_c}\quad\text{for small } b\,T_c$$

  The ceiling grows with the size of the tanker and shrinks with both the boil-off and the gap between launches. So how often tankers fly is part of the design of a refilling architecture, and not only a matter of convenience.
```

```problem
id: longest-gap
level: 3
params:
  M: {range: [1000, 1500], step: 50}
  d: {range: [95, 140], step: 5}
  bp: {range: [0.4, 1], step: 0.05}
  k: {range: [1.3, 2.2], step: 0.1}
derived:
  b: bp / 100
  b1: 1 - b
  x: 1 - d / M
  Tm: ln(x) / ln(b1)
  T: round(Tm * k)
  bmax: 100 * (1 - x^(1 / T))
  root: x^(1 / T)
require: [Tm > 6, T > Tm + 2]
prompt: |
  Tankers can only fly so often, and somebody has to tell the launch site how often is enough.
steps:
  - ask: |
      A ship needs $M$ metric tons in its tanks. Each tanker delivers $d$, and the stored propellant loses a fraction $b$ a day. What's the longest gap $T$ between tankers, in days, at which the ship could still be filled, however many of them it took?
    lhs: T
    answer: ln(1 - d / M) / ln(1 - b)
    vars: {d: [80, 150], M: [500, 1500], b: [0.004, 0.02]}
    catch:
      - {answer: d / (b * M), say: "That's close, for a small loss. This time keep the power, and solve for the exponent."}
      - {answer: ln(d / M) / ln(1 - b), say: "At the ceiling, d is the part that's lost in a gap. The power gives the part that survives."}
      - {answer: ln(1 - d / M) / (1 - b), say: "Nearly. What does T multiply once you've taken the logarithm?"}
    hints:
      - Filling stops at the ceiling. Where does the ceiling have to be?
    solution: |
      The ceiling, $d/(1 - (1-b)^T)$, has to be at least $M$. At the longest gap it's equal to $M$, and then

      $$(1-b)^T = 1 - \frac{d}{M} \qquad\Longrightarrow\qquad T = \frac{\ln(1 - d/M)}{\ln(1-b)}$$
  - ask: |
      The ship needs ${{M}}\,\text{t}$, a tanker delivers ${{d}}\,\text{t}$, and ${{bp}}\%$ boils away each day. How long is that gap?
    answer: Tm
    unit: days
    tolerance: 0.03
    solution: |
      $$T = \frac{\ln(1 - {{d}}/{{M}})}{\ln {{b1}} } \approx {{Tm:3}}\,\text{days}$$

      And that's the edge, where it would take forever. In practice you'd want to fly at least twice as often.
  - ask: |
      The launch site says that one tanker every ${{T}}$ days is the best it can do. So the tanks will have to be better insulated. What's the largest daily loss, in percent, at which the ship could be filled at that pace?
    answer: bmax
    unit: "%"
    tolerance: 0.03
    hints:
      - It's the same condition. This time you know the gap and want the loss.
    solution: |
      The condition is the same, $(1-b)^T = 1 - d/M$, with the gap given and the loss to be found. Take the root instead of the logarithm:

      $$b = 1 - \left(1 - \frac{ {{d}} }{ {{M}} }\right)^{1/{{T}} } \approx {{bmax:3}}\%$$

      So the insulation has to let through less than ${{bmax:3}}\%$ a day, against ${{bp}}\%$ now. That again is the edge, so I'd ask the thermal group for half of it.
```

```problem
id: read-the-depot-log
level: 3
params:
  A: {range: [4, 24], step: 1}
  B: {range: [0.045, 0.085], step: 0.0025}
  S1: {range: [240, 340], step: 10}
  S2: {range: [640, 800], step: 10}
  T: {choice: [10, 12, 14]}
  d: {choice: [98, 105, 110, 118]}
derived:
  L1: round(A + B * S1, 1)
  L2: round(A + B * S2, 1)
  E1: S1 - L1
  E2: S2 - L2
  dS: S2 - S1
  dL: L2 - L1
  B1: dL / dS
  A1: L1 - B1 * S1
  top: (d - A1) / B1
  left: top - 1200
  prop: d * S2 / L2
  propleft: prop - 1200
require: [abs(left) > 50, top > 850, top < 1800]
prompt: |
  A depot is being filled, one tanker every ${{T}}$ days. Its gauges were read just after two of the dockings, and again just before the tanker that came next.

  | | Just after docking | Just before the next tanker |
  |:--|:--:|:--:|
  | Early in the campaign | ${{S1}}\,\text{t}$ | ${{E1:.1f}}\,\text{t}$ |
  | Later | ${{S2}}\,\text{t}$ | ${{E2:.1f}}\,\text{t}$ |

  Part of the heat gets in through struts and pipes, and doesn't care how full the tanks are. The rest goes with the amount of propellant stored. Each tanker delivers ${{d}}\,\text{t}$, and $1{,}200\,\text{t}$ have been promised to a customer.

  If the campaign goes on like this for as long as it takes, how far above the promised amount will the depot get? Make it negative if it never gets there.
answer: left
unit: t
abs: 20
hints:
  - The lesson's model has a loss proportional to the store. Do these two readings fit it?
  - With a steady part and a part that grows with the store, the loss in one gap is a straight line in what's stored. You have two points on it.
  - The filling stops when a gap loses as much as a tanker brings.
solution: |
  In one gap the depot lost ${{L1}}\,\text{t}$ out of ${{S1}}$, and later ${{L2}}\,\text{t}$ out of ${{S2}}$. If the loss went purely with the store the two would be in the same proportion, and they aren't. So take a steady part $A$ and a part $BS$, and fit them to the two readings:

  $$B = \frac{ {{L2}} - {{L1}} }{ {{S2}} - {{S1}} } \approx {{B1:4}}, \qquad A = {{L1}} - {{B1:4}} \times {{S1}} \approx {{A1:3}}\,\text{t}$$

  The store stops growing when a gap loses what a tanker brings, $A + BS = d$:

  $$S = \frac{ {{d}} - {{A1:3}} }{ {{B1:4}} } \approx {{top:.0f}}\,\text{t}$$

  That's ${{left:.0f}}\,\text{t}$ above the $1{,}200\,\text{t}$ promised (short of it, if it's negative). The later reading alone, taken as a proportion, would have put the ceiling at ${{prop:.0f}}\,\text{t}$.

  Getting close to a ceiling takes a great many tankers, so if there's only a little room above 1,200 t I'd still go looking for a way to fly more often. And the readings say where the insulation should go: the steady part comes in along the struts and pipes.
```

## How many flights it really takes

We know what's in the tank after $n$ tankers, $S_n = d\,(1 - r^n)/(1 - r)$. What we'd like to know is the other way around: how many tankers does it take to reach a target $M$?

:::think
Set $S_N = M$ and solve for $N$. Don't worry yet that it won't come out whole.

```formula
lhs: N
answer: ln(1 - M * (1 - r) / d) / ln(r)
vars: {M: [300, 700], d: [90, 130], r: [0.9, 0.98]}
catch:
  - answer: M / d
    say: That's the count with nothing lost. It's a good check on your answer when r is close to 1.
  - answer: ln(1 - M * (1 - r) / d)
    say: That's the logarithm of a power of r. How does N come down from the exponent?
  - answer: ln(1 - M * (1 - r) / d) / r
    say: Nearly. Taking the logarithm turns the power into N times what?
```

---

Multiplying both sides by $(1-r)/d$ gives

$$1 - r^N = \frac{M(1-r)}{d}$$

Now get the power by itself, $r^N = 1 - M(1-r)/d$, and take the logarithm of both sides, which brings $N$ down as a factor: $N \ln r = \ln\big(1 - M(1-r)/d\big)$. Divide by $\ln r$:

$$N = \frac{\ln\big(1 - M(1-r)/d\big)}{\ln r}$$
:::

A launch is a whole thing, so round up:

:::key[Tanker count with boil-off]
$$N = \left\lceil \frac{\ln\!\big(1 - M(1-r)/d\big)}{\ln r} \right\rceil, \qquad r = (1-b)^{T_c}, \quad d = P(1-f)$$

It has a solution only if $M < d/(1-r)$, the ceiling. Launch cadence matters as much as tanker size: launch slowly and the tank boils down between deliveries.
:::

Before trusting it, check the sign and two limits. Both logarithms are negative (each is the logarithm of a number between 0 and 1), so $N$ comes out positive. Now take away the boil-off, so that $r \to 1$ and both logarithms get small. For small $x$, $\ln(1 - x) \approx -x$. On the bottom that makes $\ln r \approx -(1 - r)$, and on top it makes the logarithm about $-M(1-r)/d$. The factors of $1 - r$ cancel, and $N \to M/d$, the plain division we started from. Then push the target up toward the ceiling instead. The quantity inside the top logarithm, $1 - M(1-r)/d$, goes to zero, its logarithm runs off to minus infinity, and $N$ grows without bound.

:::example[Sixteen tankers, not twelve]
Fill $M = 1{,}200\,\text{t}$ with $P = 100\,\text{t}$ tankers, $f = 2\%$, boil-off $b = 0.5\%$ per day, and one tanker a week.

---

The plain division said twelve. Losing 2% a transfer and half a percent a day doesn't sound like much, so I'd guess a few more than twelve.

Each tanker delivers $d = 100 \times 0.98 = 98\,\text{t}$. Over a week the store keeps $r = 0.995^7 = 0.9655$ of itself, so $1 - r = 0.0345$, and the ceiling is $98/0.0345 = 2{,}840\,\text{t}$. That's comfortably above 1,200 t, so the job can be done. Now the count:

$$N = \left\lceil \frac{\ln(1 - 1{,}200 \times 0.0345/98)}{\ln 0.9655} \right\rceil = \left\lceil \frac{\ln 0.578}{-0.0351} \right\rceil = \lceil 15.6 \rceil = 16$$

Sixteen tankers, over $15 \times 7 = 105$ days (the first docks on day 0, the sixteenth fifteen weeks later). That's a third more than the 12 the division gave, and most of the extra is boil-off: the 2% transfer loss alone would only make it $\lceil 1{,}200/98 \rceil = 13$.

Now make things a little worse. Launch only one tanker every two weeks, and double the boil-off to 1% per day. Then $r = 0.99^{14} = 0.869$, the ceiling falls to about 750 t, and the ship can never be filled at all.
:::

I should be honest about those boil-off rates: they're illustrative. How fast a large, sunlit steel tank in low orbit loses methane and oxygen isn't public, and it depends on the insulation, on which way the vehicle points, and on whether a depot shades itself. Public estimates of how many launches it takes to fill one lunar-landing ship have ranged from under ten to about twenty, which is roughly the spread you get by moving the sliders below.

::widget{name="tanker-campaign"}

```problem
id: tankers-with-boiloff
level: 2
params:
  M: {range: [800, 1400], step: 100}
  P: {range: [100, 150], step: 10}
  bp: {range: [0.1, 0.6], step: 0.1}
  T: {range: [3, 10], step: 1}
derived:
  b: bp / 100
  d: 0.98 * P
  r: (1 - b) ^ T
  cap: d / (1 - r)
  x: 1 - M * (1 - r) / d
  n: ceil(ln(x) / ln(r) - 1e-9)
  nraw: ln(x) / ln(r)
  ideal: ceil(M / P - 1e-9)
require: cap > 1.1 * M && abs(nraw - round(nraw)) > 0.03
prompt: |
  A ship in orbit needs ${{M}}\,\text{t}$ of propellant. Tankers carry ${{P}}\,\text{t}$ each and lose $2\%$ in each transfer. One launches every ${{T}}$ days, and stored propellant boils off at ${{bp}}\%$ per day. How many tanker flights are needed?
answer: n
abs: 0.5
hints:
  - Each docking adds $d = 0.98\,P$, and between dockings the store is multiplied by $r = (1-b)^{T_c}$.
  - After $N$ dockings the store is $d\,(1 - r^N)/(1 - r)$. Set it equal to the target, solve for $N$, and round up.
solution: |
  Each docking delivers $d = 0.98 \times {{P}} = {{d:4}}\,\text{t}$, and over the ${{T}}$ days between dockings the store keeps $r = (1 - {{b}})^{ {{T}} } = {{r:5}}$ of itself. Before counting, check that the job can be done at all: the ceiling is $d/(1-r) \approx {{cap:3}}\,\text{t}$, which is above the target, so it can.

  Now set the store after $N$ dockings equal to the target and solve for $N$:

  $$N = \frac{\ln\big(1 - {{M}}(1 - {{r:5}})/{{d:4}}\big)}{\ln {{r:5}}} \approx {{nraw:4}} \;\Rightarrow\; {{n}}\ \text{flights}$$

  rounding up, because part of a flight won't do. Without any losses it would have been $\lceil {{M}}/{{P}} \rceil = {{ideal}}$.
```

```problem
id: finish-the-timetable
level: 2
params:
  mf: {range: [180, 240], step: 10}
  dv: {range: [4800, 5800], step: 100}
  P: {range: [100, 140], step: 10}
  bp: {range: [0.3, 0.7], step: 0.1}
  T: {range: [5, 12], step: 1}
  W: {range: [10, 35], step: 1}
derived:
  R: exp(dv / (365 * g0))
  mp: mf * (R - 1)
  b1: 1 - bp / 100
  M: mp / b1^W
  d: 0.98 * P
  r: b1^T
  x: 1 - M * (1 - r) / d
  nraw: ln(x) / ln(r)
  n: ceil(nraw)
  noloss: ceil(ln(1 - M * (1 - r) / P) / ln(r))
  plain: ceil(M / d)
  gaps: n - 1
  days: gaps * T + W
require: [x > 0.2, abs(nraw - round(nraw)) > 0.06, M < 1500, n > plain, n > noloss]
prompt: |
  This one is half done, and you finish it.

  A ship has to leave for Mars on a fixed day, and the last tanker must be gone ${{W}}$ days before that, to leave time for checks and for bad luck. How many days before departure must the first tanker dock?

  A tanker carries ${{P}}\,\text{t}$ and loses 2% in the transfer. They dock ${{T}}$ days apart, and ${{bp}}\%$ of the stored propellant boils away each day. The ship arrives empty.

  **First,** the propellant on the day of departure. The burns take ${{dv}}\,\text{m/s}$ at $I_{sp} = 365\,\text{s}$, and ${{mf}}\,\text{t}$ has to be left at the end, so the ship needs ${{mf}} \times ({{R:4}} - 1) \approx {{mp:4}}\,\text{t}$.

  **Second,** the tanks lose some of that during the ${{W}}$ days of waiting. So they must hold ${{mp:4}}/{{b1}}^{ {{W}} } \approx {{M:4}}\,\text{t}$ when the last tanker has delivered.

  **Third,** count the tankers, and work out the date.
answer: days
unit: days
abs: 0.6
hints:
  - Each docking adds $0.98 \times {{P}}\,\text{t}$. What fraction of the store survives from one docking to the next?
  - "Between $N$ dockings there are $N - 1$ gaps. Then comes the wait."
solution: |
  A docking adds $d = 0.98 \times {{P}} = {{d:4}}\,\text{t}$, and $r = {{b1}}^{ {{T}} } \approx {{r:4}}$ of the store survives to the next one. So

  $$N = \frac{\ln\big(1 - {{M:4}} \times (1 - {{r:4}})/{{d:4}}\big)}{\ln {{r:4}} } \approx {{nraw:3}}$$

  which means ${{n}}$ tankers. From the first docking to the last there are ${{gaps}}$ gaps of ${{T}}$ days, and then the wait:

  $$ {{gaps}} \times {{T}} + {{W}} = {{days}}\,\text{days}$$

  before departure. Work it out this way around, from the window backward, because the window is the one date nobody can move. The first tanker is only the start of it, too. The ship has to be up there before that.
```

## Moving propellant without gravity

On the ground, refueling is plumbing. The liquid sits at the bottom of the tank, the outlet is at the bottom, and a pump or some gas pressure pushes it down a hose. In orbit none of that holds, because the propellant weighs nothing. Where it sits in the tank is decided by surface tension and by whatever the last thruster firing did, and the outlet may well be surrounded by vapor. The receiving tank has a problem of its own. The liquid coming in displaces the gas that was there, so that gas has to be vented, and the tank must vent *only* gas, which it can't promise if it doesn't know where its liquid is.

The fix is the one used before an engine restarts in orbit, [[propellant-settling]]: a small, steady [[settling-acceleration]]. Push the docked pair gently and the liquid in each tank collects at one end.

How gentle can the push be? Two pressures compete in the liquid. The acceleration sets up a hydrostatic pressure across the tank, the way gravity does in a glass of water. It's the $\rho g h$ of [the fluids lesson](lesson:fluids) with the acceleration $a$ in place of $g$, so $\rho a L$ across a depth of liquid $L$, and it tries to lay the liquid flat. Surface tension $\sigma$ pushes back wherever the liquid's surface is curved. A spherical drop of radius $L$, for instance, has a pressure inside it higher than outside by $2\sigma/L$, and in general a surface curved on a scale $L$ pushes with a pressure of order $\sigma/L$. That pressure tries to hold the liquid in blobs, and in films on the walls. The ratio of the two is the [[bond-number]]:

$$\text{Bo} = \frac{\rho\,a\,L}{\sigma/L} = \frac{\rho\,a\,L^2}{\sigma}$$

with $L$ taken as the tank radius. When Bo is well below 1, surface tension decides where the liquid goes. When it's well above 1, the acceleration does, and the liquid lies flat at the "bottom". The drawing shows the three regimes. Designers like a Bo of tens or more. On the ground, with $a = g$, a rocket tank has a Bond number in the millions, which is why nobody ever has to think about it there.

::figure[One tank at three Bond numbers. With no acceleration the liquid wets the walls and a vapor bubble can sit over the outlet; at Bo near 1 the liquid gathers under a curved surface; at large Bo it lies flat over the outlet.]{src="figures/orbital-refilling-bond-number.svg" alt="Three identical rounded tanks with an outlet at the bottom. Left, Bo much less than one: liquid fills the tank around a vapor bubble that sits over the outlet. Middle, Bo about one, with a small acceleration arrow: the liquid is at the bottom under a strongly curved surface. Right, Bo much greater than one, with a longer acceleration arrow: the liquid lies flat over the outlet."}

So how small an acceleration is that, for a real tank? Take liquid oxygen, with $\rho = 1{,}141\,\text{kg/m}^3$ and $\sigma \approx 0.013\,\text{N/m}$, in a tank of 4.5 m radius, and ask for $\text{Bo} = 10$. Solve the Bond number for the acceleration:

$$a = \frac{\text{Bo}\,\sigma}{\rho L^2} = \frac{10 \times 0.013}{1{,}141 \times 4.5^2} \approx 6\times10^{-6}\,\text{m/s}^2$$

That's less than a millionth of $g$, far less than I'd have guessed. The difficulty is time. Liquid that starts from rest under a steady acceleration covers a distance $s = \tfrac12 a t^2$, so to cross a distance $s$ it needs

$$t = \sqrt{\frac{2s}{a}}$$

Across a 9 m tank at $10^{-4}\,\text{m/s}^2$ that's $\sqrt{2 \times 9/10^{-4}} \approx 420\,\text{s}$, some 7 minutes, and at $10^{-5}$ it's over 20 minutes. So practical settling is gentle but sustained, and keeping it up costs a little propellant and a good deal of attitude control.

```problem
id: settling-thrust
level: 2
cases:
  - {liq: liquid oxygen, rho: 1141, st: 0.013}
  - {liq: liquid methane, rho: 422, st: 0.013}
params:
  R: {range: [2, 4.5], step: 0.5}
  Bo: {choice: [10, 30, 100]}
  m: {range: [1000, 1800], step: 100}
derived:
  a: Bo * st / (rho * R ^ 2)
  F: m * 1000 * a
prompt: |
  A docked pair of ships with a total mass of ${{m}}\,\text{t}$ must settle {{liq}} ($\rho = {{rho}}\,\text{kg/m}^3$, $\sigma = {{st}}\,\text{N/m}$) in tanks of radius ${{R}}\,\text{m}$ to a Bond number of ${{Bo}}$. What steady thrust is needed, in newtons?
answer: F
unit: N
hints:
  - Solve $\text{Bo} = \rho a L^2/\sigma$ for the acceleration $a$, with $L$ the tank radius.
  - The thrust has to accelerate the whole docked stack, so it's the stack's mass times $a$.
solution: |
  First solve the Bond number for the acceleration it calls for:

  $$a = \frac{\text{Bo}\,\sigma}{\rho L^2} = \frac{ {{Bo}} \times {{st}} }{ {{rho}} \times {{R}}^2 } = {{a:4}}\,\text{m/s}^2$$

  The thrust has to give that acceleration to the whole stack, with its mass in kilograms: $F = m a = {{m}}\times10^3 \times {{a:4}} \approx {{F:3}}\,\text{N}$. Across the range of this problem that's, on Earth, the weight of somewhere between about half a kilogram and about 140 kg, pushing steadily on more than a thousand metric tons.
```

```problem
id: how-hard-to-push
level: 3
params:
  m: {range: [1000, 1800], step: 50}
  Bo: {range: [15, 50], step: 5}
  s: {range: [7, 14], step: 1}
  tm: {range: [8, 14], step: 1}
  X: {range: [90, 140], step: 10}
  w: {range: [60, 160], step: 10}
derived:
  ab: Bo * 0.013 / (422 * 4.5^2)
  ts: 60 * tm
  at: 2 * s / ts^2
  a: max(ab, at)
  abox: Bo * 0.013 / (1141 * 4.5^2)
  tx: 1000 * X / w
  tt: ts + tx
  F: m * 1000 * a
  mp: F * tt / 2500
  gap: abs(ab / at - 1)
require: gap > 0.1
prompt: |
  A tanker and a ship are docked, ${{m}}\,\text{t}$ together, and you're planning the burn that settles their propellant while it's moved across. Every kilogram the thrusters use is a kilogram that isn't delivered, so you want the gentlest push that works.

  - Both the liquid oxygen and the liquid methane have to lie flat over their outlets, with a Bond number of at least ${{Bo}}$, taken with the tank's radius. All the tanks have a radius of $4.5\,\text{m}$.
  - The liquid may have drifted as far as ${{s}}\,\text{m}$ from the outlets. The timetable gives it ${{tm}}$ minutes to get there, and then the transfer starts.
  - Then ${{X}}\,\text{t}$ is moved at ${{w}}\,\text{kg/s}$, with the push kept up until it's done. The thrusters have only one setting, so it's the same push from the first minute to the last.

  The thrusters' exhaust leaves at $2{,}500\,\text{m/s}$. Take $\sigma = 0.013\,\text{N/m}$ for both liquids, and densities of $1{,}141\,\text{kg/m}^3$ for the oxygen and $422\,\text{kg/m}^3$ for the methane. How much propellant do the thrusters use?
answer: mp
unit: kg
tolerance: 0.03
hints:
  - There are two reasons to push harder. What acceleration does each of them ask for?
  - Which of the two liquids is harder to hold flat?
solution: |
  Two demands set the push, so work out the acceleration each one needs and take the larger.

  **Lying flat.** From $\text{Bo} = \rho a L^2/\sigma$, the lighter liquid needs the harder push, so methane decides:

  $$a = \frac{ {{Bo}} \times 0.013}{422 \times 4.5^2} \approx {{ab:3}}\,\text{m/s}^2$$

  **Getting there in time.** Covering ${{s}}\,\text{m}$ from rest in ${{ts}}\,\text{s}$ takes

  $$a = \frac{2s}{t^2} = \frac{2 \times {{s}} }{ {{ts}}^2 } \approx {{at:3}}\,\text{m/s}^2$$

  The larger is ${{a:3}}\,\text{m/s}^2$, and on ${{m}}\,\text{t}$ that's a thrust of ${{F:3}}\,\text{N}$. It has to last for the ${{ts}}\,\text{s}$ of settling and the ${{X}} \times 1{,}000/{{w}} \approx {{tx:4}}\,\text{s}$ of transfer, ${{tt:4}}\,\text{s}$ together. The flow is thrust over exhaust velocity, so

  $$\frac{ {{F:3}} \times {{tt:4}} }{2{,}500} \approx {{mp:3}}\,\text{kg}$$

  That's next to nothing beside ${{X}}\,\text{t}$. If the settling looks shaky I'd push several times harder and not think twice about the propellant.
```

## Pouring from one ship into another

Once the liquid is settled, the question is which way to push. Get it right and the transfer runs downhill.

:::intuition[Downhill in orbit]
SpaceX's early illustrations showed the two ships docked tail to tail, and that's the easiest arrangement to picture. Push the pair gently in the direction the tanker's nose points. Inside both ships the pseudo-gravity then points the other way, from the tanker toward the receiver. The tanker's liquid settles against its aft end, right over its outlets at the docking interface, and the receiver lies "downhill" of it. The transfer becomes a gentle pour, helped along by a pressure difference. (The ships flying in 2026 carry their docking hardware on their sides, so a real pair would mate side by side. A push along their length then settles the liquid at the aft end of both, and the pressure difference has to do all the moving.)
:::

::figure[Two ships docked tail to tail. Accelerating the pair toward the tanker's nose makes the pseudo-gravity point into the receiver, so the tanker's liquid sits over its outlet and the receiver can vent gas from its aft end, away from its liquid.]{src="figures/orbital-refilling-transfer.svg" alt="A tanker on the left with its nose pointing left, and a receiver on the right with its nose pointing right, joined at their tails by a docking interface. An arrow above shows the acceleration of the pair to the left; an arrow below shows the pseudo-gravity to the right. Liquid in the tanker has settled against its aft end, at the interface. A transfer line runs from the tanker's aft end into the receiver, and liquid flows toward the receiver's nose, where its liquid has collected. A vent at the receiver's aft end releases gas only."}

The flow itself is pressure-fed, as in [the feed-systems lesson](lesson:turbopumps-feed). Raise the pressure of the gas in the donor's [[ullage]], or lower the receiver's by venting, and the pressure difference drives liquid through the line. How fast? [[bernoulli-equation|Bernoulli's equation]] gives a first estimate, and here it's quick to see where it comes from. A pressure difference $\Delta p$ does work $\Delta p$ on each cubic meter of liquid that it pushes through (a pascal is a newton per square meter, which is the same thing as a joule per cubic meter). If we ignore friction, all that work becomes kinetic energy, and the kinetic energy of a cubic meter of liquid is $\tfrac12\rho v^2$. Set the two equal and solve for $v$:

$$v = \sqrt{\frac{2\,\Delta p}{\rho}}$$

The speed grows only as the square root of the pressure difference, so it takes four times the push to double it, and a dense liquid moves more slowly for the same push. Try half a bar, $5\times10^4\,\text{Pa}$, on oxygen: $v = \sqrt{2 \times 5\times10^4/1{,}141} \approx 9.4\,\text{m/s}$. A line 15 cm across has an area of $\pi(0.15)^2/4 = 0.0177\,\text{m}^2$, so the mass flow is $\rho A v \approx 1{,}141 \times 0.0177 \times 9.4$, roughly 190 kg/s, and at that rate 100 t moves in under ten minutes.

Real transfers are slower. The first propellant into warm lines and a warm tank flashes to vapor (that's [[chilldown]] again), the flow is a mix of liquid and gas until things have cooled, and the receiver can only vent as fast as it can keep liquid away from its vents.

:::warning[What this lesson can't tell you]
As of December 2026, large-scale transfer of cryogenic propellant from one ship to another is still a planned demonstration, not a routine operation. Transfers between tanks *inside* one vehicle have been flown. Every number in this section is an estimate from physics, so check the current status before you quote any of them.
:::

```problem
id: transfer-time
level: 2
params:
  dp: {range: [0.3, 1.5], step: 0.1}
  D: {range: [10, 25], step: 1}
  mt: {range: [50, 150], step: 10}
derived:
  v: sqrt(2 * dp * 1e5 / 1141)
  A: pi * (D / 100) ^ 2 / 4
  mdot: 1141 * A * v
  tmin: mt * 1000 / mdot / 60
prompt: |
  Liquid oxygen ($\rho = 1{,}141\,\text{kg/m}^3$) is pushed from a tanker to a ship through a ${{D}}\,\text{cm}$ line by a pressure difference of ${{dp}}\,\text{bar}$. Using Bernoulli's equation and ignoring friction and chill-down, how many minutes does it take to move ${{mt}}\,\text{t}$?
answer: tmin
unit: min
hints:
  - The speed in the line is $v = \sqrt{2\Delta p/\rho}$, with $\Delta p$ in pascals.
  - The mass flow is $\rho A v$.
solution: |
  Bernoulli gives the speed in the line, once the pressure is in pascals: $v = \sqrt{2 \times {{dp}}\times10^5/1{,}141} = {{v:5}}\,\text{m/s}$. The line's area is $\pi ({{D}}/100)^2/4 = {{A:5}}\,\text{m}^2$, so the mass flowing each second is

  $$\dot m = \rho A v = 1{,}141 \times {{A:5}} \times {{v:5}} \approx {{mdot:4}}\,\text{kg/s}$$

  The time is the mass to move divided by that rate, $t = {{mt}}\times10^3/{{mdot:4}}$ seconds, which is ${{tmin:3}}\,\text{min}$. Treat it as a lower bound: friction, two-phase flow during chill-down and the receiver's venting all slow a real transfer down.
```

## Depots and their risks

There are two ways to organize all this. The tankers can pump straight into the ship that will fly the mission, or into a [[propellant-depot]], a long-lived tank farm in orbit that tankers top up and that mission ships draw from. A depot can be designed for storage and nothing else: shaded, well insulated, perhaps fitted with cryocoolers for [[zero-boil-off]]. It also separates the two schedules, so tankers fly when they're ready and the mission ship leaves when it's ready. Direct transfer needs no extra vehicle, but it leaves an expensive ship waiting in orbit through the whole campaign.

Either way, the campaign is as much a problem of operations as of physics, and the first problem is getting there. Every tanker has to reach the depot's orbital plane, and because the Earth turns underneath that plane, the launch site passes through it only about twice a day. Then the tanker has to [phase and rendezvous](lesson:rendezvous) with the depot. The spacing between launches pulls two ways at once: weeks between them means boil-off, and days between them means something close to a launch factory.

Then there's the number of things that have to go right. Each tanker is a launch, a rendezvous, a docking, a transfer and an undocking, all next to a vehicle full of propellant. If each of $N$ independent events succeeds with probability $p$, all of them succeed with probability $p^N$. That's the rule for parts in series from [systems engineering](lesson:systems-engineering), where it's tracked as [[reliability]].

There's the clock, too. Boil-off never stops, and for Mars the departure window comes around only every 26 months, so delays are expensive. A failed tanker costs its own load, and it also costs the propellant that boils away while a replacement is made ready.

And there's contamination and debris. Vented gas, the contact of docking, and a large target that stays for a long time in a busy orbit all have to be managed.

:::think
The mission needs 16 dockings. If each succeeds with probability 0.99, what's the chance that all of them succeed? What two kinds of design response does that number suggest?

---

$0.99^{16} = 0.85$. So about one campaign in seven would see at least one failed docking, even though each docking on its own fails only once in a hundred tries.

One response is to design so that a failure *isn't fatal*. Carry spare tankers and leave margin below the ceiling, so that a lost tanker means a delay and not a canceled mission, and build docking hardware that fails safe, aborting and backing away instead of damaging the ship. The other is to push up the reliability of each event, and that's where flight experience at a high launch rate helps most.
:::

```problem
id: campaign-reliability
level: 2
params:
  p: {range: [0.97, 0.995], step: 0.005}
  n: {range: [8, 20], step: 1}
derived:
  all: 100 * p ^ n
prompt: |
  A refilling campaign needs ${{n}}$ dockings, each of which succeeds independently with probability ${{p}}$. What is the probability, in percent, that every one of them succeeds?
answer: all
unit: "%"
solution: |
  The dockings are independent, so the probability that all of them work is the product of their separate probabilities:

  $$p^N = {{p}}^{ {{n}} } = {{all:3}}\,\%$$

  Each docking on its own is very likely to work, and yet over a long campaign the small risks compound into a large one. That's the argument for designing so that one failure costs time and not the mission.
```

```problem
id: depot-or-direct
type: self
level: 3
prompt: |
  You are planning a crewed lunar landing that needs a ship refilled in low Earth orbit. Argue for either direct ship-to-ship transfer or a dedicated depot. Name the two biggest risks of your choice and how you would reduce them.
rubric:
  - States a choice and a reason tied to boil-off, cadence or the cost of a ship waiting in orbit
  - Identifies boil-off and the number of critical dockings and transfers as risks, with the ceiling or $p^N$ argument
  - Proposes concrete mitigations (spare tankers, faster cadence, shading and insulation or cryocoolers, fail-safe docking)
  - Notes that the numbers are uncertain until large-scale transfer has been demonstrated
solution: |
  Here's one reasonable case for a depot. It can be built for storage (shaded, insulated and eventually actively cooled), so its boil-off rate, and with it its ceiling, can be far better than a ship's. It lets tankers fly whenever they're ready. And the crewed ship docks once, near the end, instead of waiting in orbit through the whole campaign.

  Its biggest risks are boil-off over a long campaign and the many dockings. Boil-off is reduced by cadence and thermal design, and by planning the campaign with the ceiling well above the target. The dockings are made safer by spare tankers, by docking systems that abort safely, and by flying the uncrewed tanker dockings long before a crew depends on them.

  The case for direct transfer is simplicity: there's no extra vehicle to develop. Either answer is fine if it's argued from these trade-offs. Neither can be settled with confidence until full-scale transfer has been demonstrated and the boil-off measured.
```

```problem
id: spare-tankers
level: 3
params:
  n: {range: [8, 15], step: 1}
  pp: {choice: [90, 92, 94, 95, 96, 97, 98]}
  Qp: {choice: [90, 95, 99]}
derived:
  p: pp / 100
  q: 1 - p
  c0: p^n
  t1: c0 * n * q
  t2: c0 * n * (n + 1) / 2 * q^2
  t3: c0 * n * (n + 1) * (n + 2) / 6 * q^3
  t4: c0 * n * (n + 1) * (n + 2) * (n + 3) / 24 * q^4
  t5: c0 * n * (n + 1) * (n + 2) * (n + 3) * (n + 4) / 120 * q^5
  c1: c0 + t1
  c2: c1 + t2
  c3: c2 + t3
  c4: c3 + t4
  c5: c4 + t5
  Q: Qp / 100
  k: if(c0 >= Q, 0, if(c1 >= Q, 1, if(c2 >= Q, 2, if(c3 >= Q, 3, if(c4 >= Q, 4, 5)))))
  pc0: 100 * c0
  pc1: 100 * c1
  pc2: 100 * c2
  pc3: 100 * c3
  pc4: 100 * c4
  expect: ceil(n / p - 1e-9) - n
require: [abs(c0 - Q) > 0.004, abs(c1 - Q) > 0.004, abs(c2 - Q) > 0.004, abs(c3 - Q) > 0.0015, c4 > Q, k > 0]
prompt: |
  A ship needs ${{n}}$ full tankers before it can leave. From launch to undocking, a tanker flight works out with probability ${{p}}$, and a flight that fails delivers nothing but does no harm to the ship. Take the flights to be independent, and leave the extra boil-off out of it.

  The customer wants to be at least ${{Qp}}\%$ sure that the ship gets its propellant. How many spare tankers should be standing by, over and above the ${{n}}$?
answer: k
abs: 0.5
hints:
  - With one spare, the campaign works if no flight fails, or if exactly one does and the spare makes up for it.
  - "Suppose the delivery that fills the ship comes on flight ${{n}} + j$. Then the other $j$ failures can be anywhere among the flights before it."
solution: |
  Start with no spares. All ${{n}}$ flights have to work, and that happens with probability ${{p}}^{ {{n}} } \approx {{pc0:3}}\%$.

  Now add spares one at a time. With one, we also succeed when exactly one of the first ${{n}}$ flights fails and the spare works. That can happen in ${{n}}$ ways, so it adds ${{n}} \times {{q}} \times {{p}}^{ {{n}} }$. With a second, two failures among the first ${{n}} + 1$ flights are allowed as well, and so on. Adding them up:

  | Spares | Chance of a full ship |
  |:--:|:--:|
  | 0 | ${{pc0:.1f}}\%$ |
  | 1 | ${{pc1:.1f}}\%$ |
  | 2 | ${{pc2:.1f}}\%$ |
  | 3 | ${{pc3:.1f}}\%$ |
  | 4 | ${{pc4:.1f}}\%$ |

  The first line that reaches ${{Qp}}\%$ has ${{k}}$. On average you'd lose only about ${{n}} \times {{q}}$ flights, but planning for the average leaves the customer waiting far too often.

  All this rests on the failures being independent. If one failure grounds the whole fleet while people look for the reason, spares on the ground don't help, and what you need is time before the window.
```

:::recap
- The [[rocket-equation|rocket equation]] $\Delta v = v_e \ln(m_0/m_f)$ restarts with each fill: a refilled ship with about 1,200 t of propellant and about 220 t of dry mass plus cargo has about 6.7 km/s from low orbit (approximate Starship numbers). Splitting the Δv between launches stops the mass ratios from multiplying within one vehicle.
- The tanker count is the propellant needed divided by the propellant delivered per flight, inflated by transfer losses and boil-off. The store after $N$ dockings is a geometric sum, $S_N = d(1 - r^N)/(1-r)$.
- Boil-off sets a ceiling, $d/(1-r) \approx d/(bT_c)$, at which each delivery only replaces what boiled away; cadence is a design requirement.
- In orbit, liquid must be settled by a small sustained acceleration (Bond number $\rho a L^2/\sigma \gg 1$) before it can be moved and before a tank can vent only gas; the transfer is pressure-fed, at about $\sqrt{2\Delta p/\rho}$.
- A campaign has many critical events ($p^N$), so it should be designed for a failed tanker to cost time, not the mission.
:::
