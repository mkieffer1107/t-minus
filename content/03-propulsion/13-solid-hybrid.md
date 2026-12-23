---
id: solid-hybrid
title: Solid and Hybrid Motors
summary: How the shape of a solid motor's propellant grain sets its thrust history, through the burn-rate law
  and the chamber pressure the motor settles at, and how solids, liquids and hybrids compare.
minutes: 90
prereqs:
  - nozzle-performance
  - rocket-equation
exercises:
  - nozzle-performance
  - momentum-impulse
  - rocket-equation
objectives:
  - Derive the equilibrium chamber pressure from the burn-rate law r = a pⁿ, and size a throat with it
  - Explain why the pressure exponent n must be less than 1, and what a large one costs
  - Predict progressive, neutral and regressive thrust curves from the grain geometry
  - Choose a motor from its code (total-impulse class and average thrust)
  - Say what a solid motor gains and gives up against a liquid or a hybrid, and put a number on it
practice:
  - finish-the-throat
  - tube-progressivity
  - squeeze-the-throat
  - pick-from-the-catalog
  - fast-batch-or-extra-surface
  - no-way-to-stop-it
  - the-faster-propellant
terms:
  - solid-rocket-motor
  - burn-rate-law
  - grain-geometry
  - thrust-curve
  - hybrid-rocket
  - motor-classification
notes: "p_c equilibrium from mdot_generated = mdot_nozzle; why n < 1 is required. Motor classes (A…O
  doubling). Widget solid-grain-burn: pick grain (end burner, tube, BATES, star) → burning area and thrust vs
  time, with n slider. Relevant to amateur rocketry."
---

A liquid engine has valves, pumps, a computer, and a controller that trims its thrust many times a second. A solid rocket motor has none of that. It's a tube of rubbery propellant with a hole down the middle and a nozzle at one end, and once it's lit, nobody can throttle it or turn it off.

And yet a solid motor's thrust can follow a plan. About a minute into every flight, the Space Shuttle's boosters eased off their thrust on purpose, through the period of peak aerodynamic load, and no command told them to. The dip had been cast into the propellant long before launch, in the shape of the hole.

So how do you program a machine that has no moving parts? It takes less than you'd think: one measured law for how fast the propellant burns, one mass balance, and some geometry. And none of it cares about size. The same three things run a model-rocket motor with a total impulse of 10 newton-seconds and a booster pushing with more than 10 meganewtons.

## The burn-rate law

A [[solid-rocket-motor]] carries its fuel and its oxidizer already mixed together, in a solid block called the *grain*. A modern composite propellant is mostly ammonium perchlorate, which is the oxidizer, and aluminum powder, held together in a synthetic rubber binder. Its density is about $1{,}750\,\text{kg/m}^3$.

With the oxidizer sitting right there in the block, you might expect the whole thing to go up at once. It doesn't. The grain burns only on its exposed surfaces, and the flame front works its way *into* the propellant, everywhere perpendicular to the surface, at a speed $r$ that we call the burn rate.

What sets it? Experiment says it's mainly the chamber pressure. A higher pressure pushes the flame zone closer to the surface and heats the surface faster, so the propellant burns faster. When people plot the measured burn rate against the pressure, the points fall close to a power law, and that fit is the [[burn-rate-law]] (you'll also see it called Saint-Robert's law or Vieille's law):

$$r = a\,p_c^{\,n}$$

The coefficient $a$ and the pressure exponent $n$ are measured for each propellant. Typical composite propellants burn at 5 to 15 mm/s when the chamber is at 5 to 10 MPa, and their $n$ lies between about 0.2 and 0.5. Since $n$ is less than 1, the burn rate grows more slowly than the pressure does: with $n = 0.35$, doubling the pressure multiplies $r$ by $2^{0.35} \approx 1.27$, not by 2. Keep an eye on that exponent, because it's going to decide whether we have a motor at all.

I should be honest about what kind of law this is. Nobody derived the power law from the chemistry of the flame. It's a curve fitted to measurements, and a given pair of $a$ and $n$ is only good over the range of pressure where the measurements were taken. That's enough for design, because a motor runs over a fairly narrow range of pressure.

```problem
id: burn-rate
level: 1
quick: true
params:
  a: {range: [3, 5], step: 0.5}
  n: {range: [0.25, 0.5], step: 0.05}
  p: {range: [3, 10], step: 0.5}
derived:
  r: a * p ^ n
prompts:
  - |
    A propellant obeys $r = {{a}}\,p_c^{\,{{n}}}$, with $r$ in mm/s and $p_c$ in MPa. How fast does it burn at ${{p}}\,\text{MPa}$?
  - |
    A composite propellant has the burn-rate law $r = a p_c^n$ with $a = {{a}}$ (mm/s, MPa) and $n = {{n}}$. Find its burn rate in a chamber at ${{p}}\,\text{MPa}$.
answer: r
unit: mm/s
solution: |
  The law is written for a pressure in MPa and gives the rate in mm/s, so the numbers go straight in:

  $$r = a\,p_c^{\,n} = {{a}} \times {{p}}^{ {{n}} } = {{r:3}}\,\text{mm/s}$$
```

## The equilibrium pressure

The burn rate depends on the chamber pressure. But what sets the chamber pressure? In a liquid engine the pumps do, and here there aren't any. The only thing that can pressurize the chamber is the gas the grain itself makes, piling up behind a small throat. So let's count the gas going in and the gas going out.

Start with what goes in. Say the burning surface has an area $A_b$. Every second the flame eats a layer $r$ deep off that whole surface, so a volume $A_b\,r$ of solid propellant turns into gas, and its mass is that volume times the propellant's density $\rho_p$. Gas is *generated* at the rate

$$\dot m_{\text{gen}} = \rho_p A_b\,r = \rho_p A_b\,a\,p_c^{\,n}$$

where the second form just puts the burn-rate law in for $r$.

The gas *leaves* through the throat, and we already know how fast, because the throat is [[choked-flow|choked]]. In [nozzle performance](lesson:nozzle-performance) we found that a choked throat of area $A_t$ passes

$$\dot m_{\text{noz}} = \frac{p_c A_t}{c^*}$$

where $c^*$ is the [[characteristic-velocity]] of the hot gas, around 1,500 m/s for these propellants. Notice that the outflow is proportional to $p_c$. A throat with twice the pressure behind it passes twice the mass.

Now suppose the grain is making more gas than the throat is passing. The extra gas piles up in the chamber and the pressure rises, and as it rises the throat passes more. So the pressure moves until the two rates are equal, and that's where the motor sits. The drawing shows the two ends of the balance: the whole burning surface on one side and the small throat on the other.

::figure[The mass balance of a solid motor. Gas is made over the whole burning surface and can leave only through the throat, so the chamber pressure rises or falls until the two rates match.]{src="figures/solid-hybrid-mass-balance.svg" alt="A solid motor cut along its length: a case filled with a propellant grain that has a cylindrical port down its center, and a nozzle at the aft end. Gas is generated all along the burning surface of the port, at a rate equal to the propellant's density times the burning area times the burn rate, while the surface recedes into the propellant at the burn rate r. The gas leaves through the throat, at a rate equal to the chamber pressure times the throat area, divided by the characteristic velocity c-star. The chamber pressure settles where the two rates are equal."}

:::think
Set $\dot m_{\text{gen}} = \dot m_{\text{noz}}$ and solve for $p_c$. The two areas only ever appear as a ratio, so write $K = A_b/A_t$ for it.

```formula
lhs: p_c
answer: (rho * a * cs * K) ^ (1 / (1 - n))
vars: [rho, a, cs, K, n]
symbols: {rho: \rho_p, cs: c^*}
catch:
  - answer: rho * a * cs * K
    say: That's what you get for the pressure to the power 1 − n. There's one more step to get the pressure alone.
  - answer: (rho * a * cs * K) ^ (1 - n)
    say: You have the right pieces. To undo a power, which power do you raise it to?
  - answer: (rho * a * cs * K) ^ (1 / (n - 1))
    say: With this one, a motor with more burning surface would settle at a lower pressure. Check the sign of the exponent.
```

---

Write the two rates side by side:

$$\rho_p A_b\,a\,p_c^{\,n} = \frac{p_c A_t}{c^*}$$

The pressure is on both sides, as $p_c^{\,n}$ on the left and $p_c$ on the right, so let's collect it. Divide both sides by $p_c^{\,n}$, which leaves $p_c^{\,1-n}$ on the right, and then multiply both sides by $c^*/A_t$ to move everything else to the left:

$$p_c^{\,1-n} = \rho_p\,a\,c^*\,\frac{A_b}{A_t} = \rho_p\,a\,c^*\,K$$

To get $p_c$ alone, raise both sides to the power $1/(1-n)$:

$$p_c = \big(\rho_p\,a\,c^*\,K\big)^{1/(1-n)}$$
:::

So the pressure a solid motor settles at is

$$p_c = \big(\rho_p\,a\,c^*\,K\big)^{1/(1-n)}, \qquad K = \frac{A_b}{A_t}$$

Look at what's in it. Four of the numbers, $\rho_p$, $a$, $c^*$ and $n$, belong to the propellant. Once you've chosen the propellant, the only thing left that you control is one ratio of areas, $K$. Amateur motor builders call it "Kn" and design around values of a few hundred. More burning area or a smaller throat gives a higher pressure, which is what you'd expect from making more gas or giving it a smaller way out.

We can check the formula on a case we already know. Put $n = 0$, so that the burn rate doesn't depend on the pressure at all. Then the grain makes gas at a fixed rate $\dot m = \rho_p A_b\,a$, and the formula becomes $p_c = \rho_p\,a\,c^*\,K = \dot m\,c^*/A_t$. That's exactly the relation for a liquid engine with a fixed flow from its pumps, which is as it should be.

:::example[Equilibrium pressure of a composite motor]
A motor uses propellant with $\rho_p = 1{,}750\,\text{kg/m}^3$ and $c^* = 1{,}500\,\text{m/s}$, and burn rate $r = 5\,p_c^{\,0.35}$ with $r$ in mm/s and $p_c$ in MPa. Its burning area is 250 times its throat area. Find the chamber pressure and the burn rate.

---

We know the propellant and the ratio of the areas, and we want a pressure. What ties those together is the balance between the gas made and the gas let out, so that's what we solve. The only real trap is the units. The burn-rate law is stated the way propellant makers state it, in mm/s and MPa, and the mass balance wants SI. So I'll write the pressure as $p_{\text{MPa}}$, a plain number of megapascals, and convert around it. The coefficient becomes $a = 5\times10^{-3}\,\text{m/s}$ per MPa$^{0.35}$, so that $a\,p_{\text{MPa}}^{\,0.35}$ comes out in m/s. And the $p_c$ that the throat sees has to be in pascals, which is $10^6\,p_{\text{MPa}}$.

Now the balance. It's the first line of the derivation multiplied through by $c^*/A_t$, which reads $p_c = \rho_p\,a\,c^*\,K\,p_c^{\,n}$, with the pascals on the left:

$$10^6\,p_{\text{MPa}} = \rho_p\,a\,c^*\,K\,p_{\text{MPa}}^{\,0.35} \quad\Longrightarrow\quad p_{\text{MPa}}^{\,0.65} = \frac{1{,}750 \times 0.005 \times 1{,}500 \times 250}{10^6} = 3.281$$

Raise both sides to the power $1/0.65$ and we have the pressure: $p_c = 3.281^{1/0.65} = 6.22\,\text{MPa}$, about 62 bar.

The burn rate comes from putting that pressure back into the law, in the law's own units: $r = 5 \times 6.22^{0.35} = 9.5\,\text{mm/s}$.

Is that reasonable? A flame front moving at about 10 mm/s through, say, 25 mm of propellant gives a burn lasting a few seconds, which is the right order for a motor of that size.
:::

```problem
id: equilibrium-pressure
level: 2
params:
  a: {range: [4, 7], step: 0.5}
  n: {range: [0.3, 0.5], step: 0.05}
  cs: {range: [1400, 1600], step: 50}
  K: {range: [150, 350], step: 25}
  rho: 1750
derived:
  C: rho * (a / 1000) * cs * K / 1e6
  p: C ^ (1 / (1 - n))
require: p > 2 && p < 15
prompt: |
  A motor's propellant has a density of ${{rho}}\,\text{kg/m}^3$, $c^* = {{cs}}\,\text{m/s}$, and the burn-rate law $r = {{a}}\,p_c^{\,{{n}}}$ ($r$ in mm/s, $p_c$ in MPa). The burning area is ${{K}}$ times the throat area. At what chamber pressure does the motor settle, in MPa?
answer: p
unit: MPa
hints:
  - Set the gas generation $\rho_p A_b a p_c^n$ equal to the nozzle outflow $p_c A_t/c^*$.
  - Watch the units. Convert $a$ to m/s, and remember that the $p_c$ on the outflow side is in pascals.
solution: |
  Setting the generation equal to the outflow and collecting the pressure gives $p_c^{\,1-n} = \rho_p\,a\,c^*\,K$. The law is in mm/s and MPa, so convert $a$ to m/s with a factor of $10^{-3}$, and divide by $10^6$ because the pressure on the outflow side was in pascals. With $p_c$ counted in MPa:

  $$p_{\text{MPa}}^{\,1-{{n}}} = \frac{ {{rho}} \times {{a}}\times10^{-3} \times {{cs}} \times {{K}} }{10^6} = {{C:4}}$$

  Then raise both sides to the power $1/(1-n)$:

  $$p_c = {{C:4}}^{1/(1-{{n}})} \approx {{p:3}}\,\text{MPa}$$
```

```problem
id: finish-the-throat
level: 1
params:
  a: {range: [4, 6], step: 0.5}
  n: {range: [0.3, 0.45], step: 0.05}
  p: {range: [4, 8], step: 0.5}
  Ab: {range: [200, 600], step: 20}
  cs: {range: [1450, 1550], step: 50}
derived:
  r: a * p ^ n
  Am: Ab / 10000
  md: sig(1750 * Am * sig(r, 4) / 1000, 4)
  At: md * cs / (p * 1e6)
  D: 1000 * sqrt(4 * At / pi)
  K: Am / At
require: K > 180
prompt: |
  This one is half done, and you finish it.

  A grain has been cast, and its burning area stays close to ${{Ab}}\,\text{cm}^2$ all through the burn. We'd like the motor to run at ${{p}}\,\text{MPa}$, and the only thing left to decide is the throat. The propellant burns at $r = {{a}}\,p_c^{\,{{n}}}$ ($r$ in mm/s, $p_c$ in MPa), its density is $1{,}750\,\text{kg/m}^3$ and its $c^*$ is ${{cs}}\,\text{m/s}$.

  **First,** we've decided the pressure, so the burn rate follows from it:

  $$r = {{a}} \times {{p}}^{ {{n}} } = {{r}}\,\text{mm/s}$$

  **Second,** that says how much gas the grain makes:

  $$\dot m = \rho_p A_b\,r = 1{,}750 \times {{Am}} \times {{r}}\times10^{-3} = {{md}}\,\text{kg/s}$$

  **Third,** the throat has to let out exactly that much when the chamber is at ${{p}}\,\text{MPa}$. What throat diameter would you have drilled?
answer: D
unit: mm
hints:
  - A choked throat passes $p_c A_t/c^*$, with the pressure in pascals.
solution: |
  The pressure will stay at ${{p}}\,\text{MPa}$ if the throat passes at that pressure just what the grain makes, $p_c A_t/c^* = \dot m$. Turn that around for the area:

  $$A_t = \frac{\dot m\,c^*}{p_c} = \frac{ {{md}} \times {{cs}} }{ {{p}}\times10^6 } \approx {{At:e2}}\,\text{m}^2$$

  A circle of that area has a diameter of $\sqrt{4A_t/\pi} \approx {{D:3}}\,\text{mm}$.

  Compare it with the grain. The burning surface is about ${{K:3}}$ times the area of the throat, which is in the range of a few hundred that motor builders expect.
```

```problem
id: pressure-exponent-form
type: expression
level: 1
vars: {C: [0.005, 0.02], K: [100, 400], n: [0.2, 0.6]}
lhs: p_c
prompt: |
  For a given propellant the mass balance reduces to $p_c^{\,1-n} = C\,K$, where $K = A_b/A_t$ and $C$ collects $\rho_p a c^*$. Write $p_c$ in terms of $C$, $K$ and $n$.
answer: (C * K) ^ (1 / (1 - n))
catch:
  - {answer: (C * K) ^ (1 - n), say: "That raises it to the power it already had. Which power undoes it?"}
answerTex: (C K)^{1/(1-n)}
solution: |
  The pressure appears to the power $1-n$, so raise both sides to the power $1/(1-n)$ to undo it:

  $$p_c = (C K)^{1/(1-n)}$$

  The exponent $1/(1-n)$ says how strongly the pressure answers a change in $K$. It's bigger than 1 for any $0 < n < 1$, and it diverges as $n \to 1$.
```

## Why n has to stay below 1

There's something odd in that result. The pressure doesn't go as $K$. It goes as $K$ to the power $1/(1-n)$, and for any $n$ between 0 and 1 that power is bigger than 1. Why should the pressure respond more strongly than the area that causes it?

Because the pressure feeds on itself. Add a little burning area and the grain makes a little more gas, so the pressure goes up. But a higher pressure makes the propellant burn faster, which makes still more gas, which raises the pressure again. The loop converges, since each round is weaker than the one before, and the exponent $1/(1-n)$ is the total after all the rounds.

Take $n = 0.4$. Then $p_c \propto K^{1/0.6} = K^{1.67}$, and a 10% increase in burning area multiplies the pressure by $1.1^{1.67} = 1.17$, a rise of 17%. Here's how that grows with $n$:

| $n$ | Exponent $1/(1-n)$ | Pressure rise for 10% more area |
|:--:|:--:|:--:|
| 0.2 | 1.25 | 13% |
| 0.4 | 1.67 | 17% |
| 0.6 | 2.5 | 27% |
| 0.8 | 5 | 61% |
| 0.9 | 10 | 159% |

As $n \to 1$ the exponent grows without limit. Something is clearly going wrong there, and it has to do with a step I slid past earlier. I said the pressure moves until the two rates match. Does it? And once it's there, does it stay?

:::think
Sketch both mass flows against $p_c$: the generation, proportional to $p_c^{\,n}$, and the nozzle outflow, proportional to $p_c$. Suppose the pressure rises a little above the point where they cross. For $n < 1$, which flow is larger, and what happens next? What happens if $n > 1$?

---

The outflow is a straight line through the origin. For $n < 1$ the generation curve is concave: it rises steeply at first and then bends over, so it starts above the line and crosses down through it. Above the crossing the outflow is the larger of the two. The chamber is losing gas faster than the grain makes it, so it empties a little and the pressure falls back. Below the crossing the generation is larger, and the pressure climbs back. Either way the motor returns to the crossing point, so the equilibrium is stable.

For $n > 1$ the generation curve bends upward and the two cross the other way. Now a small rise in pressure makes the grain produce more gas than the nozzle can pass, which raises the pressure, which raises the generation further. The motor runs away until the case bursts, or, if the disturbance was downward, it sputters out.

So a usable propellant must have $n < 1$. And designers want $n$ well below 1, not just below it, because the burning area and the burn rate always vary a little from motor to motor, and the table shows how hard a large $n$ amplifies that.
:::

So $n = 1$ is the boundary between a motor and a bomb, and the propellants people use, with $n$ of 0.2 to 0.5, sit well on the safe side of it.

```problem
id: area-sensitivity
level: 2
params:
  x: {range: [5, 30], step: 5}
  n: {range: [0.3, 0.7], step: 0.05}
derived:
  ratio: (1 + x / 100) ^ (1 / (1 - n))
  rise: 100 * (ratio - 1)
prompt: |
  A crack in a grain with pressure exponent $n = {{n}}$ exposes extra propellant and raises the burning area by ${{x}}\%$. By what percentage does the chamber pressure rise?
answer: rise
unit: "%"
hint: At a fixed throat area, $p_c \propto A_b^{1/(1-n)}$.
solution: |
  The throat hasn't changed, so $K$ rises by the same factor as the burning area, and the pressure goes as that factor to the power $1/(1-n)$:

  $$\frac{p_{\text{new}}}{p_{\text{old}}} = \left(1 + \frac{ {{x}} }{100}\right)^{1/(1-{{n}})} = {{ratio:4}}$$

  So the pressure rises by about ${{rise:.1f}}\%$, more than the area did. That's why cracks and debonds (places where the propellant has come away from the case) are a serious failure mode in solid motors, and why large grains are X-rayed before flight.
```

```problem
id: fast-batch-or-extra-surface
level: 3
cases:
  - {area: 1, verdict: "So propellant was burning that nobody had meant to burn, and I'd look at the coating on the ends of the grain. The batch itself is fine."}
  - {area: 0, verdict: "So the surface was what it should have been, to within the accuracy of the readings, and the coating held. The propellant itself burns faster than its data sheet says, and the rest of the batch will do the same."}
params:
  p0: {range: [4.5, 6.5], step: 0.5}
  n: {range: [0.3, 0.45], step: 0.05}
  a: {range: [4, 6], step: 0.5}
  web: {range: [30, 60], step: 5}
  x: {range: [8, 18], step: 1}
derived:
  up: 1 + x / 100
  r0: a * p0 ^ n
  t0: round(web / r0, 2)
  p: round(p0 * up ^ (1 / (1 - n)), 2)
  fa: if(area == 1, 1, up)
  t: round(web / (fa * a * p ^ n), 2)
  rd: web / t0
  rr: web / t
  law: a * p ^ n
  pr: p / p0
  rrat: rr / rd
  ratio: pr / rrat
  extra: 100 * (ratio - 1)
  shown: round(extra, 1) + 0
prompt: |
  A motor with a star grain, designed for a flat thrust curve, has been fired on the test stand. The pressure was flat, as it should have been, but it was too high all the way through.

  | | Design | Test |
  |:--|:--:|:--:|
  | Chamber pressure | ${{p0:.1f}}\,\text{MPa}$ | ${{p:.2f}}\,\text{MPa}$ |
  | Thickness of propellant burned through | ${{web}}\,\text{mm}$ | ${{web}}\,\text{mm}$ |
  | Burn time | ${{t0:.2f}}\,\text{s}$ | ${{t:.2f}}\,\text{s}$ |
  | Throat diameter | $24.0\,\text{mm}$ | $24.0\,\text{mm}$, before and after |

  The data sheet gives the propellant's burn rate as $r = {{a}}\,p_c^{\,{{n}}}$ (mm/s, MPa).

  One engineer thinks this batch of propellant burns faster than its data sheet says. Another thinks the coating that keeps the ends of the grain from burning came off, so that more surface was alight than planned. By what percentage did the burning surface exceed the design? (If it was as designed, that's 0.)
answer: extra
unit: "%"
abs: 1.5
hints:
  - Either story raises the pressure, so the pressure can't settle it alone. What does the burn time tell you?
  - The gas leaving through the throat has to equal the gas being made, $\rho_p A_b\,r = p_c A_t/c^*$. Which of those have you got for both columns?
solution: |
  Both stories end in a high pressure, so we need a second reading, and the burn time is one. The flame went through ${{web}}\,\text{mm}$ in ${{t:.2f}}\,\text{s}$, so it moved at ${{rr}}\,\text{mm/s}$, against ${{rd}}\,\text{mm/s}$ in the design.

  Now the mass balance, $\rho_p A_b\,r = p_c A_t/c^*$. The propellant and the throat are the same in both columns, so the burning area goes as $p_c/r$:

  $$\frac{A_b}{A_{b,\text{design}}} = \frac{ {{p:.2f}}/{{p0:.1f}} }{ {{rr}}/{{rd}} } \approx {{ratio:3}}$$

  Take 1 away and the surface differs from the design by ${{shown:.1f}}\%$. {{verdict}}

  The data sheet agrees. At ${{p:.2f}}\,\text{MPa}$ it promises ${{law}}\,\text{mm/s}$, and you can hold that against the ${{rr}}\,\text{mm/s}$ we measured.
```

```problem
id: the-faster-propellant
type: self
level: 2
prompt: |
  Your motor runs at $6\,\text{MPa}$ on a propellant with $n = 0.35$. A supplier offers another one that burns half again as fast at $6\,\text{MPa}$. Its data sheet says $n = 1.1$ between 4 and 8 MPa.

  A colleague writes: "Let's take it. We open up the throat until the two flows balance at 6 MPa, as they do now, and we get half as much thrust again out of the same case."

  Write the reply you'd send. Follow what happens after the chamber pressure is nudged up by 2%, with numbers, for this propellant and for the one you have. Then say what you'd ask the supplier for instead.
rubric:
  - Agrees that the flows can be made to balance at 6 MPa, and says that the balance isn't stable
  - Puts numbers on the 2% nudge. The throat passes 2% more, the new grain makes about 2.2% more and the old one only about 0.7% more
  - Says how it ends, with the pressure running away until the case bursts, or with the motor going out if the nudge was downward
  - Asks for the same speed from a larger coefficient $a$, with $n$ no higher than about 0.5
solution: |
  You're right that we could make the two flows balance at 6 MPa, and right about the thrust if they stayed there. They won't.

  Say something nudges the pressure up by 2%. The throat now passes 2% more gas. The new propellant burns faster by a factor of $1.02^{1.1} = 1.022$, so the grain makes 2.2% more. More is coming in than going out, so the pressure climbs further, and the gap grows as it climbs. It ends when the case bursts. If the nudge is downward the grain falls behind the throat instead, and the motor goes out.

  With the propellant we have, the same nudge raises the gas made by $1.02^{0.35} = 1.007$, only 0.7%, against 2% more going out. The chamber loses gas and the pressure comes back.

  So a higher burn rate is fine, but it has to come from the coefficient $a$ and not from the exponent. I'd ask the supplier for something with half again our $a$ and an $n$ below about 0.5, and for the burn-rate measurements themselves, over a wider range of pressure than we mean to use.
```

## Grain geometry sets the thrust curve

Now we can answer the question we started with. In [nozzle performance](lesson:nozzle-performance) the thrust came out as

$$F = C_F\,p_c\,A_t$$

where $C_F$ is the [[thrust-coefficient]] of the nozzle, which we'll treat as constant through the burn. The throat area is fixed too. So the thrust follows the chamber pressure, the chamber pressure follows the burning area $A_b$, and the burning area changes as the flame front eats into the grain. If you know how $A_b$ changes with the distance burned, you know the motor's whole thrust history.

The thickness of propellant the flame has to get through is called the *web*, and the distance it has burned so far, the web burned, is $w$. The shape of the propellant is its [[grain-geometry]]. The plot of thrust against time that comes out of it is the motor's [[thrust-curve]], and it has one of three characters. If the area grows as the grain burns, the thrust rises, and the curve is called **progressive**. If the area stays roughly constant, the thrust is flat, and it's **neutral**. If the area shrinks, the thrust falls, and it's **regressive**.

Let's try some shapes. The simplest is a plain tube whose ends are inhibited (coated so that they don't burn), which burns outward from the hole down its middle, called the *core* or the *port*. When the core started at radius $r_0$ and has burned a web $w$, its circumference is $2\pi(r_0 + w)$. That grows steadily, so the tube is progressive, and the thrust climbs all the way to burnout.

What about the opposite, a solid cylinder with no hole, which burns only on its aft face? That's an end burner, and it's exactly neutral, because the face stays the same size as it moves up the case. The trouble is that the face is small, so you get a low thrust for a long time.

```problem
id: tube-progressivity
level: 3
params:
  r0: {range: [10, 25], step: 1}
  R: {range: [35, 60], step: 5}
  n: {range: [0.3, 0.5], step: 0.05}
derived:
  ar: R / r0
  fr: ar ^ (1 / (1 - n))
require: R > 1.6 * r0
prompt: |
  A tubular grain with inhibited ends has a core radius of ${{r0}}\,\text{mm}$ and burns out to the case at ${{R}}\,\text{mm}$. Its propellant has $n = {{n}}$. Treating $C_F$ as constant, what is the ratio of the thrust just before burnout to the thrust just after ignition?
answer: fr
hints:
  - The burning area of an inhibited tube is $2\pi(r_0 + w)L$, proportional to the current radius of the core, $r_0 + w$.
  - The thrust is $C_F p_c A_t$ with $A_t$ fixed, and $p_c \propto A_b^{1/(1-n)}$.
solution: |
  The tube burns only on the wall of its core, whose area is $2\pi(r_0 + w)L$ for a grain of length $L$ that has burned a web $w$. So the area grows in proportion to the radius of the core, and $A_{b,\text{end}}/A_{b,\text{start}} = {{R}}/{{r0}} = {{ar:3}}$.

  The pressure goes as $A_b^{1/(1-n)}$, and with $C_F$ and $A_t$ constant the thrust $C_F\,p_c\,A_t$ goes the same way:

  $$\frac{F_{\text{end}}}{F_{\text{start}}} = \left(\frac{ {{R}} }{ {{r0}} }\right)^{1/(1-{{n}})} = {{fr:3}}$$

  That's a strongly progressive curve. The case has to hold the pressure at the end of the burn, which is a lot more than the motor needs for most of it, and that's why a plain tube is rarely used on its own.
```

```problem
id: squeeze-the-throat
level: 3
params:
  p: {range: [4, 6], step: 0.5}
  up: {range: [1.5, 3], step: 0.5}
  n: {range: [0.25, 0.4], step: 0.05}
derived:
  lim: p + up
  P: lim / p
  Fr: P ^ n
  gain: 100 * (Fr - 1)
  xt: P ^ (n - 1)
  cut: 100 * (1 - xt)
  need: 1.2 ^ (1 / n)
  pneed: p * need
require: Fr < 1.18
prompt: |
  A customer likes your motor and would like more thrust from it. The grain is already cast, so the one thing you can still change is the throat. Let's find out what that can do. The thrust is $F = C_F\,p_c A_t$, and you can take $C_F$ as constant.
steps:
  - ask: |
      The throat area is multiplied by a factor $x$ ($x$ below 1 is a smaller throat). The propellant and the burning area stay the same. By what factor is the chamber pressure multiplied?
    lhs: \frac{p_{\text{new}}}{p_{\text{old}}}
    answer: x ^ (-1 / (1 - n))
    vars: {x: [0.5, 1.5], n: [0.2, 0.6]}
    catch:
      - {answer: x ^ (1 / (1 - n)), say: "With x below 1 this gives a lower pressure. Is that what a smaller throat does?"}
      - {answer: 1 / x, say: "That would be right if the grain made gas at a fixed rate. When the pressure goes up, what does the burn rate do?"}
    hints:
      - The equilibrium pressure goes as $K^{1/(1-n)}$, and $K = A_b/A_t$.
    solution: |
      The equilibrium pressure goes as $K^{1/(1-n)}$. The throat area is underneath in $K = A_b/A_t$, so multiplying it by $x$ divides $K$ by $x$:

      $$\frac{p_{\text{new}}}{p_{\text{old}}} = \left(\frac1x\right)^{1/(1-n)} = x^{-1/(1-n)}$$
  - ask: |
      And by what factor is the thrust multiplied?
    lhs: \frac{F_{\text{new}}}{F_{\text{old}}}
    answer: x ^ (-n / (1 - n))
    vars: {x: [0.5, 1.5], n: [0.2, 0.6]}
    catch:
      - {answer: x ^ (-1 / (1 - n)), say: "That's the pressure again. The thrust has the throat area in it too, and that changed."}
      - {answer: x ^ (n / (1 - n)), say: "Check the sign. With a smaller throat, which wins, the higher pressure or the smaller area?"}
    hints:
      - The thrust is proportional to $p_c A_t$, and both of them changed.
    solution: |
      The thrust goes as $p_c A_t$. The pressure went up by $x^{-1/(1-n)}$ and the area by $x$, so multiply the two and add the exponents:

      $$\frac{F_{\text{new}}}{F_{\text{old}}} = x^{\,1 - \frac{1}{1-n}} = x^{-n/(1-n)}$$

      Compare the two results and you'll see that the thrust factor is just the pressure factor to the power $n$. That makes sense. The grain's area hasn't changed, so the only way to throw out more gas is to burn faster, and the burn rate goes as $p_c^{\,n}$.
  - ask: |
      The motor runs at ${{p}}\,\text{MPa}$ now, its propellant has $n = {{n}}$, and you aren't willing to run the case above ${{lim}}\,\text{MPa}$. What's the most extra thrust you can offer the customer by changing the throat, in percent?
    answer: gain
    unit: "%"
    tolerance: 0.04
    hints:
      - You know the largest factor the pressure may go up by. How are the thrust factor and the pressure factor related?
    solution: |
      The pressure can go up by a factor of ${{lim}}/{{p}} = {{P}}$, and the thrust goes up by that to the power $n$:

      $$\frac{F_{\text{new}}}{F_{\text{old}}} = {{P}}^{ {{n}} } \approx {{Fr}}$$

      So the offer is ${{gain:3}}\%$ more thrust, from a throat with ${{cut:3}}\%$ less area.

      It's a poor bargain. If the customer wanted 20% more, the pressure would have to go up by a factor of $1.2^{1/{{n}}} = {{need:3}}$, to ${{pneed:3}}\,\text{MPa}$. I'd cast a longer grain instead, with 20% more burning area, and open the throat by the same 20%. Then $K$ is what it was, the pressure is what it was, and the thrust is up by 20%.
```

## Grains that hold their thrust

To get a large area that also stays constant takes some cunning. One way is a core shaped like a star, which starts with a large perimeter. As it burns, the star's points lengthen while the ridges between them are consumed, and the two effects can be made to cancel.

The drawing follows an eight-pointed star through the first part of its burn. Each frame is the port after the flame front has moved a further 12 mm into the propellant, everywhere perpendicular to the surface. The sharp points round off and grow outward and the ridges between them thin, and the perimeter stays within 1% of its starting value. For a grain of a given length the perimeter is what sets the burning area, so that's a neutral burn.

::figure[A star grain burning back, in cross-section. The perimeter of the port, and with it the thrust, stays almost constant until the points reach the case. After that the thin slivers left between them burn out with falling thrust.]{src="figures/solid-hybrid-star-grain.svg" alt="Three cross-sections of a motor with an eight-pointed star-shaped port, as the grain burns back. At the start the port is a sharp star; after 12 mm have burned the star's points are rounded and its ridges thinner; after 24 mm the points almost touch the case. The burning perimeter stays close to 700 mm throughout: 701, 703 and 705 mm."}

Another way, popular in amateur rocketry, is the "BATES" grain: a stack of short cored segments that also burn on their ends. The area of each core grows while the area of the ends shrinks, and we'd like to know whether the sum holds steady.

:::think
Take one segment, with outer radius $R$, a core that starts at radius $r_0$, and length $L$. The outside is stuck to the case and doesn't burn. The core burns, and so do both flat ends. Write the burning area once the flame has eaten a distance $w$ into every burning surface.

```formula
lhs: A_b
answer: 2 * pi * (r0 + w) * (L - 2 * w) + 2 * pi * (R ^ 2 - (r0 + w) ^ 2)
vars: [r0, w, L, R]
symbols: {r0: r_0}
catch:
  - answer: 2 * pi * (r0 + w) * L + 2 * pi * (R ^ 2 - (r0 + w) ^ 2)
    say: The core gets wider as it burns, and you have that. What's happening to its length?
  - answer: 2 * pi * (r0 + w) * (L - w) + 2 * pi * (R ^ 2 - (r0 + w) ^ 2)
    say: The segment is burning at both ends, so how much shorter has it become?
  - answer: 2 * pi * (r0 + w) * (L - 2 * w) + pi * (R ^ 2 - (r0 + w) ^ 2)
    say: Count the flat faces. How many are burning?
  - answer: 2 * pi * (r0 + w) * (L - 2 * w)
    say: That's the core. The two ends are burning as well.
```

---

The core has grown to radius $r_0 + w$. Both ends have burned back by $w$, so the core is only $L - 2w$ long. Each end is a ring, a disk of radius $R$ with a hole of radius $r_0 + w$ in it, and there are two of them:

$$A_b = 2\pi(r_0 + w)(L - 2w) + 2\pi\left[R^2 - (r_0 + w)^2\right]$$

Does it hold steady? At the start $w = 0$. At the end the flame reaches the case, $w = R - r_0$, and the ring has no width left, so only the core counts. Ask for the same area at both moments:

$$r_0 L + R^2 - r_0^2 = R\left[L - 2(R - r_0)\right]$$

Collect the $L$ on one side, divide by $R - r_0$, and it comes out as $L = 3R + r_0$. That's the rule amateur builders use, usually quoted as one and a half outer diameters plus half a core diameter. In between, the area rises a little and comes back. For a core two-fifths as wide as the grain the bulge is about 12%.
:::

In the figure below you can pick a grain and watch its burning area and its thrust, and you can change $n$.

::widget{name="solid-grain-burn"}

:::think
In the figure, choose the tube grain and compare $n = 0.3$ with $n = 0.7$. The burning-area curve does not change at all. Why, then, does the thrust curve change so much? And why does the burn become *longer* at high $n$, although the motor burns the same propellant?

---

The area curve is pure geometry, so $n$ can't touch it. The ratio of the final area to the initial area is about $754/283 \approx 2.7$ here, whatever the propellant. But the pressure follows $A_b^{1/(1-n)}$, and that exponent is $1/0.7 = 1.43$ at $n = 0.3$ and $1/0.3 = 3.3$ at $n = 0.7$. So the ratio of the final pressure to the initial pressure is $2.7^{1.43} \approx 4$ in the first case and $2.7^{3.3} \approx 26$ in the second. The same modest growth in area becomes a steep climb in thrust.

The longer burn comes from how the figure sets things up: it sizes the throat so that the grain's average burning area gives the same pressure, 5 MPa, in both cases. At high $n$ the pressure swings much further to either side of that, so the early part of the burn runs at a much lower pressure. A lower pressure means a lower burn rate, and the flame front takes longer to get through the web. The total impulse hardly changes, though. It's roughly $m_p\,c^*C_F$, and that's fixed by the amount of propellant.
:::

:::rule[Designing a grain]
Begin with the thrust curve the vehicle needs, and choose a shape whose $A_b(w)$ matches it. Size the throat so that the *peak* pressure, not the average, is what the case can hold with a margin. Boosters often need high thrust at liftoff and less near the point of maximum dynamic pressure, so large motors combine several port shapes along their length.
:::

## Reading a motor code

If you buy a motor for a model rocket, it comes with a code printed on it, such as "C6-5". The code is a [[motor-classification]], and it has three parts: a letter for the [[total-impulse]] class, a number for the average thrust in newtons, and, on model motors, the delay in seconds before the ejection charge fires. So an Estes C6-5 is a class C motor with an average thrust of about 6 N and a delay of 5 seconds.

The letters work by doubling. Each one has twice the upper limit of the one before it, up to class O at 40,960 N·s:

| Class | Total impulse (N·s) | Class | Total impulse (N·s) |
|:--:|:--:|:--:|:--:|
| A | 1.26–2.50 | H | 160.01–320 |
| B | 2.51–5.00 | I | 320.01–640 |
| C | 5.01–10 | J | 640.01–1,280 |
| D | 10.01–20 | K | 1,280.01–2,560 |
| E | 20.01–40 | L | 2,560.01–5,120 |
| F | 40.01–80 | M | 5,120.01–10,240 |
| G | 80.01–160 | N | 10,240.01–20,480 |

You can get more out of the code than it says outright. The total impulse is the average thrust multiplied by the burn time, $I_t = \bar F\,t_b$, so the letter and the number together tell you roughly how long the motor burns. A C6 with about 10 N·s burns for about $10/6 \approx 1.7\,\text{s}$.

The letter also tells you how much propellant is inside. [Specific impulse](lesson:specific-impulse) is the thrust per unit weight of propellant burned each second, so $F = \dot m\,I_{sp}\,g_0$, and adding that up over the whole burn turns $\dot m$ into the propellant mass $m_p$:

$$I_t = m_p\,I_{sp}\,g_0$$

Try it on the top of class H, 320 N·s, with an $I_{sp}$ of 200 s: $m_p = 320/(200 \times 9.807) = 0.163\,\text{kg}$, about 160 grams. One letter up doubles that.

:::warning
Commercially certified motors are the safe way into this hobby. Mixing and casting propellant at home brings oxidizers and fuels into intimate contact, and people are injured doing it. In many countries high-power motors (class H and above) also require a certification and, in some, a license.
:::

```problem
id: burn-time-from-code
level: 1
cases:
  - {L: D, top: 20, F: 12}
  - {L: E, top: 40, F: 15}
  - {L: F, top: 80, F: 32}
  - {L: G, top: 160, F: 64}
  - {L: H, top: 320, F: 128}
  - {L: J, top: 1280, F: 350}
params:
  f: {range: [0.6, 0.95], step: 0.05}
derived:
  I: top * f
  tb: I / F
prompts:
  - |
    A motor marked {{L}}{{F}} has a measured total impulse of ${{I}}\,\text{N·s}$. Roughly how long does it burn?
  - |
    A motor's code is {{L}}{{F}}, and its data sheet gives $I_t = {{I}}\,\text{N·s}$. Estimate the burn time.
answer: tb
unit: s
hint: The number after the letter is the average thrust in newtons.
solution: |
  The number in the code is the average thrust, ${{F}}\,\text{N}$. The total impulse is the average thrust multiplied by the burn time, so dividing one by the other gives the time:

  $$t_b \approx \frac{I_t}{\bar F} = \frac{ {{I}} }{ {{F}} } = {{tb:3}}\,\text{s}$$

  As a check on the letter, ${{I}}\,\text{N·s}$ is below the class-{{L}} ceiling of ${{top}}\,\text{N·s}$, as it should be.
```

```problem
id: propellant-for-class
level: 2
cases:
  - {L: H, top: 320}
  - {L: J, top: 1280}
  - {L: K, top: 2560}
  - {L: L, top: 5120}
  - {L: M, top: 10240}
params:
  isp: {range: [170, 230], step: 10}
derived:
  mp: top / (isp * g0)
  mpg: 1000 * mp
prompt: |
  A motor is to sit at the very top of class {{L}}. Its propellant delivers $I_{sp} = {{isp}}\,\text{s}$ in this motor. How much propellant must it contain, in kilograms?
answer: mp
unit: kg
solution: |
  The top of class {{L}} is ${{top}}\,\text{N·s}$. The total impulse is $I_t = m_p I_{sp} g_0$, so divide it by $I_{sp}\,g_0$ to get the propellant mass:

  $$m_p = \frac{I_t}{I_{sp}\,g_0} = \frac{ {{top}} }{ {{isp}} \times 9.807 } = {{mp:3}}\,\text{kg}$$

  Each letter up doubles the propellant, which gives you a quick check on the mass of any motor.
```

```problem
id: pick-from-the-catalog
level: 2
cases:
  - {mlo: 0.5, mhi: 0.7, code: F50, top: 80, F: 50, why: "The F50 passes both tests. Every bigger motor on the shelf takes this light rocket past 150 m/s."}
  - {mlo: 0.95, mhi: 1.4, code: G80, top: 160, F: 80, why: "The G80 passes both tests. The F50 has half the total impulse, so we'd pass it over even where it pushes hard enough. The G40 has the impulse and is too gentle to leave the rod with, and neither H motor passes both tests."}
  - {mlo: 1.8, mhi: 2.3, code: H120, top: 320, F: 120, why: "Only the H120 pushes hard enough to get this heavy a rocket off the rod safely, and the rocket is heavy enough that it stays under 150 m/s."}
params:
  u: {range: [0, 1], step: 0.1}
  f: {choice: [85, 90, 95]}
derived:
  m: round(mlo + u * (mhi - mlo), 2)
  need: 5 * m * 9.81
  I: top * f / 100
  tb: I / F
  up: I / m
  loss: 9.81 * tb
  v: up - loss
prompt: |
  You're choosing a motor for a model rocket. With a motor in it, and half the propellant gone, it has a mass of ${{m}}\,\text{kg}$, and you can use that figure throughout. The shop has an F50, a G40, a G80, an H60 and an H120, and each of them delivers about ${{f}}\%$ of the most that its letter allows.

  There are two limits. The thrust has to be at least five times the weight, or a gust can tip the rocket over as it leaves the launch rod. And the fins have only been tested to $150\,\text{m/s}$. Within those, you'd like the most total impulse you can have.

  Pick the motor, and answer with the speed the rocket should have when it burns out, going straight up. Leave out the air, and take $g = 9.81\,\text{m/s}^2$.
answer: v
unit: m/s
tolerance: 0.03
hints:
  - The number in the code settles one limit straight away. Which motors are left?
  - The letter gives the total impulse. Impulse is change of momentum, and gravity takes a share for as long as the motor burns.
solution: |
  Take the limits one at a time. Five times the weight is $5 \times {{m}} \times 9.81 = {{need:3}}\,\text{N}$, and the number in each code is its average thrust, so that strikes some motors off the list.

  For the rest we need the speed. The motor hands over its total impulse, which is $m\,\Delta v$, and gravity takes back $g$ for every second of the burn, so $v = I_t/m - g\,t_b$ with $t_b = I_t/\bar F$. Work it out for the motors that are left and the choice is the {{code}}. {{why}}

  Its total impulse is ${{f}}\%$ of ${{top}}$, or ${{I}}\,\text{N·s}$, and it burns for ${{I}}/{{F}} = {{tb:3}}\,\text{s}$:

  $$v = \frac{ {{I}} }{ {{m}} } - 9.81 \times {{tb:3}} \approx {{v:3}}\,\text{m/s}$$

  With drag it would come out slower, so on the fins we've erred on the safe side.
```

## Solid, liquid or hybrid?

The worst thing about a solid is that you can't stop it, and the reason is that the fuel and the oxidizer are already together. A [[hybrid-rocket]] keeps them apart. It burns a solid fuel (rubber, paraffin wax, even plastic) with a liquid or gaseous oxidizer, usually nitrous oxide or liquid oxygen, that flows down the port of the fuel grain. The fuel surface still recedes as it burns, but how fast is set mainly by the mass flux of oxidizer passing over it and not by the chamber pressure. So if you close the oxidizer valve, the burn stops. SpaceShipOne flew to space in 2004 on a hybrid motor burning nitrous oxide and rubber.

Here are the three kinds side by side.

| | Solid | Liquid (pump-fed) | Hybrid |
|---|---|---|---|
| $I_{sp}$, vacuum | ≈ 265–295 s | ≈ 310–465 s | ≈ 260–320 s |
| Throttle, shut down | no (shape is fixed) | yes | yes, via the oxidizer valve |
| Bulk density | high | low (hydrogen) to medium | medium to high |
| Storage, readiness | years; launch in minutes | cryogens boil off | storable fuel |
| Failure mode | crack, then overpressure | many valves and pumps | slow, uneven fuel regression |

Solids win where you need a great deal of thrust from a small, simple package that can sit in storage: strap-on boosters such as those of the Space Shuttle and Ariane 5, missiles, kick stages and model rockets. Liquids win where you need efficiency, control, restarts and reuse.

Hybrids are safer to store and handle, since the fuel and the oxidizer don't meet until the valve opens. What holds them back is the slow regression of the fuel, and the drift in mixture ratio that comes with it as the port widens during the burn. So far that has confined them mostly to sounding rockets and research.

```problem
id: no-way-to-stop-it
level: 3
params:
  mp: {range: [1000, 2000], step: 100}
  mi: {range: [80, 130], step: 10}
  ms: {range: [700, 1800], step: 100}
  isp: {range: [284, 292], step: 2}
  x: {range: [0.5, 1], step: 0.1}
derived:
  ve: isp * 9.807
  m0: mp + mi + ms
  mf: mi + ms
  dv: ve * ln(m0 / mf)
  err: dv * x / 100
  vh: 225 * 9.807
  mh: ms * (1 - exp(-err / vh))
prompt: |
  A solid motor gives a Mars probe its last push away from the Earth, and then the empty motor is dropped. The probe is ${{ms}}\,\text{kg}$, which includes its own small supply of hydrazine. The motor holds ${{mp}}\,\text{kg}$ of propellant, and its empty case is ${{mi}}\,\text{kg}$.

  The maker has weighed the propellant exactly, but can't promise the motor's specific impulse any closer than ${{isp}}\,\text{s}$, give or take ${{x}}\%$. The probe has to end up at the right speed all the same, and it can put things right afterward with its own thrusters ($I_{sp} = 225\,\text{s}$), which can push it forward or backward.

  How much hydrazine would you set aside for that, in kilograms?
answer: mh
unit: kg
tolerance: 0.04
hints:
  - How far off could the speed be when the motor burns out? Find what the burn is worth first.
  - The probe corrects the error after the empty motor has gone.
solution: |
  Nobody can cut a solid motor off when the speed is right, so whatever error it makes, the probe has to fix. The first job is to find how big the error can be, as a speed. The burn is worth

  $$\Delta v = {{isp}} \times 9.807 \times \ln\frac{ {{ms}} + {{mp}} + {{mi}} }{ {{ms}} + {{mi}} } \approx {{dv}}\,\text{m/s}$$

  The masses are known and $\Delta v$ is proportional to the specific impulse, so an error of ${{x}}\%$ in one is an error of ${{x}}\%$ in the other, ${{err:4}}\,\text{m/s}$ either way.

  Now it's the probe's turn, on its own, with an exhaust velocity of $225 \times 9.807 \approx {{vh:4}}\,\text{m/s}$. The [rocket equation](lesson:rocket-equation), solved for the propellant, gives

  $$m_p = {{ms}} \times \left(1 - e^{-{{err:4}}/{{vh:4}} }\right) \approx {{mh:3}}\,\text{kg}$$

  That's the same whichever way the error goes, and you only have to fix one of them. It's part of the price of a motor with no valve. A liquid stage would stop its engine when the computer saw the right speed, and wouldn't need this. It would need tanks, valves and an engine instead, which is why the solid is often still the better buy.
```

```problem
id: choose-propulsion
type: self
level: 2
prompts:
  - |
    A university team wants its first rocket to reach 10 km. It is to be built and flown on campus with a small budget, and it must be possible to abort the burn on the pad. Would you choose a solid, a liquid or a hybrid motor? Give two or three reasons, and the main drawback of your choice.
  - |
    Why do many launch vehicles strap solid boosters onto a liquid core instead of adding more liquid engines? Give two or three reasons and one disadvantage.
rubric:
  - Names a choice and ties it to the requirement (shutdown or abort, thrust, simplicity, storability)
  - Uses at least one quantitative comparison, such as $I_{sp}$, density, or thrust per unit size
  - Names a real drawback (no shutdown for solids; complexity for liquids; slow regression and shifting O/F for hybrids)
solution: |
  There are two versions of this question, and here's a model answer to each.

  **University rocket:** I'd choose a hybrid. Closing the oxidizer valve ends the burn, and that meets the abort requirement. The fuel and oxidizer are stored apart, which makes handling on campus far safer than with a solid of the same size, and the motor is much simpler than a pump-fed liquid engine. What you pay is a modest $I_{sp}$ (260 to 320 s in vacuum, against 310 s or more from a pump-fed liquid) and a regression rate that is slow and shifts the mixture ratio during the burn.

  **Strap-on solids:** they deliver very high thrust from a dense, compact, storable package at a low cost per newton, and that's what the first minute of flight needs, when the gravity losses are greatest. A single Space Shuttle booster pushed with more than 10 MN, more than five of the Shuttle's main engines could together. The efficient liquid engines of the core carry on afterward. The disadvantage is that the boosters can't be shut down once they're lit, so any abort has to cope with them still burning.
```

:::recap
- Solid propellant burns at $r = a\,p_c^{\,n}$, and the generation $\rho_p A_b r$ must equal the nozzle outflow $p_c A_t/c^*$.
- The equilibrium pressure is $p_c = (\rho_p\,a\,c^*\,K)^{1/(1-n)}$, with $K = A_b/A_t$. It is stable only for $n < 1$, and a small $n$ keeps errors in area from being amplified much.
- The grain shape sets $A_b(w)$, and with it a progressive, neutral or regressive thrust curve, fixed when the motor is made.
- In a motor code, the letter is the total-impulse class (each doubling the last) and the number is the average thrust; $I_t = m_p I_{sp} g_0$.
- Solids are dense, simple and storable, and cannot be shut down. Liquids are efficient and controllable. Hybrids keep fuel and oxidizer separate and can be shut down, but regress slowly.
:::
