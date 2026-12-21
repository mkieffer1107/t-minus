---
id: systems-engineering
title: "Systems Engineering: Budgets, Margins and Reliability"
summary: How thousands of parts and people are made into one vehicle that works, through requirements, budgets with margins, the arithmetic of reliability and redundancy, and testing.
minutes: 36
prereqs:
  - probability-noise
  - vehicle-loads
  - flight-computers
exercises:
  - probability-noise
objectives:
  - Build mass, power and Δv budgets with explicit margins
  - Compute the reliability of series and parallel (redundant) systems
  - Explain FMEA and fault-tree analysis, and read a technology readiness level
  - Distinguish qualification from acceptance testing, and compare qualification-heavy and iterate-and-test development
terms:
  - systems-engineering
  - design-margin
  - reliability
  - failure-modes-and-effects-analysis
  - hardware-redundancy
  - technology-readiness-level
  - requirements-flowdown
  - qualification-test
  - fault-tree-analysis
  - acceptance-test
notes: R_series = Π R_i; parallel = 1 − Π(1 − R_i). 100,000 parts at five nines each. Mass growth allowance.
  "Test like you fly". Contrast Saturn V all-up testing, Shuttle, and Starship's hardware-rich iteration,
  fairly. Two drawings (reliability block diagrams, a fault tree). Added terms fault-tree-analysis and acceptance-test.
---

Here's a vehicle with 100,000 parts, and the mission needs every one of them to work. Each part is 99.999% reliable, which engineers call "five nines", a standard most products never come near. What's the chance that the whole vehicle works? Have a guess before you read on.

It's about 37%. Real launch vehicles do much better than that, and it isn't because their parts are better than five nines. It's because of a discipline called [[systems-engineering]], whose job is to decide what each part has to do, how much spare capability it carries, what happens when it fails, and how anyone would find out before flight rather than during it.

Not everything that goes wrong is a part that breaks, either. In September 1999 NASA lost the Mars Climate Orbiter without anything on it failing. One team's software reported the impulse of the thruster firings in pound-force seconds, and another team's navigation software read the numbers as newton-seconds, which are 4.45 times smaller. Every firing pushed the spacecraft harder than the navigators believed, and it reached Mars far too low and was lost. Every component worked. What failed was the joint between two teams, and joints like that are what systems engineering is there to look after.

## Requirements, budgets and margins

Systems engineering starts from the mission and works down. "Put 5 t into a 500 km Sun-synchronous orbit" turns into a $\Delta v$, then a mass for each stage, an engine thrust, a tank pressure, and so on down until someone is choosing the wall thickness of one bracket. This chain is called [[requirements-flowdown]]. It gives every team a number it owns, and behind each number a parent, the requirement one level up that the number is there to serve. The parent is what settles arguments. If two teams both want the same few kilograms, you go up a level and ask which use of them does more for the requirement they both serve.

Some quantities every team draws on: mass, power, $\Delta v$, data rate, pointing, the radio link. Each of these is kept as a budget, with an allocation for every subsystem. The trouble is that every number in a budget is an estimate, and the early estimates are optimistic. Masses in particular seem only ever to grow, as the drawings fill in with brackets, cables and fasteners that nobody put in the first sketch. So a budget carries [[design-margin]], and it carries it in two layers.

The first layer sits on each item. It's a growth allowance, a percentage added to the current estimate, and its size depends on how mature the item is. A new design that exists only as a sketch typically gets 20–30%, and the allowance comes down as the part is analyzed and built, to a few percent once it has actually been weighed.

The second layer belongs to the whole system. Add up the estimates, each with its growth allowance on top, and compare the total with the allocation. The gap between them is the system margin, and the systems engineer holds on to it for the surprises nobody has thought of yet.

:::example[A small satellite's mass budget]
A satellite has a launch allocation of 300 kg. The current best estimates, with growth allowances according to maturity, are:

| Item | Estimate (kg) | Maturity | Allowance |
|:--|:--:|:--|:--:|
| Structure | 60 | analyzed | 15% |
| Power | 55 | off-the-shelf, modified | 10% |
| Propulsion (dry) | 30 | new design | 25% |
| Payload | 70 | new design | 25% |
| Other subsystems | 35 | off-the-shelf | 5% |
| Propellant | 25 | from Δv budget | n/a |

What is the system margin?

---

Look at the bare estimates first. They add up to 275 kg against an allocation of 300, so there seem to be 25 kg to spare. Now put the allowances on, item by item: $60 \times 1.15 = 69.0$, $55 \times 1.10 = 60.5$, $30 \times 1.25 = 37.5$, $70 \times 1.25 = 87.5$ and $35 \times 1.05 = 36.75$. The propellant stays at 25 with no allowance of its own, because it's recomputed from the dry mass whenever that changes.

The total is $69.0 + 60.5 + 37.5 + 87.5 + 36.75 + 25 = 316.25\,\text{kg}$, so the margin is $300 - 316.25 = -16.25\,\text{kg}$. It's negative. Once we count the growth we know is coming, this design has to lose mass, and the time to do it is now, while that's still cheap. Finding this out at the first review rather than at the final weighing is what the method is for.
:::

The other budgets work the same way. A power budget sets the loads in each operating mode against what [the array and battery](lesson:space-power) supply. A [link budget](lesson:link-budget) ends in a margin of several decibels: the signal is planned to arrive that much stronger than the receiver needs.

A [Δv budget](lesson:delta-v-budgets) carries a few percent extra, and that costs more propellant than the percentage suggests. The reason is in the [[rocket-equation|rocket equation]], derived in [its own lesson](lesson:rocket-equation), where the mass ratio is an exponential of $\Delta v$:

$$\Delta v = v_e \ln\frac{m_0}{m_f} \qquad\Longleftrightarrow\qquad \frac{m_0}{m_f} = e^{\Delta v/v_e}$$

Take a stage whose $\Delta v$ is three times its exhaust velocity. Its mass ratio is $e^{3} \approx 20.1$, so it burns 19.1 kg of propellant for each kilogram left at burnout. Add 5% to the $\Delta v$ and the ratio becomes $e^{3.15} \approx 23.3$, or 22.3 kg of propellant per kilogram: 17% more propellant for 5% more $\Delta v$.

Don't confuse a budget margin with a [[factor-of-safety]], from [vehicle loads](lesson:vehicle-loads). That one covers uncertainty in the load and in the material's strength at the moment something might break. A budget margin covers uncertainty in the design itself, while it's still being worked out.

How big should the reserve be? One way to size it is from how uncertain the estimates are. If the subsystems' uncertainties are independent, it's their variances that add, as we found in [the probability lesson](lesson:probability-noise), so they combine as the [[root-sum-square]],

$$\sigma_\text{total} = \sqrt{\sigma_1^2 + \sigma_2^2 + \sigma_3^2 + \dots}$$

and a project can hold a reserve of two or three times that. It's less than the sum of everyone's worst case, and one of this lesson's practice problems shows by how much, and when it can't be trusted.

```problem
id: mass-margin
level: 1
quick: true
params:
  alloc: {range: [500, 2000], step: 100}
  frac: {range: [0.6, 0.8], step: 0.02}
  g: {choice: [10, 15, 20, 25]}
derived:
  cbe: round(alloc * frac, 0)
  grown: cbe * (1 + g / 100)
  margin: alloc - grown
  pct: 100 * margin / alloc
  growth: cbe * g / 100
prompts:
  - |
    A spacecraft's current best estimate of its mass is ${{cbe}}\,\text{kg}$, and the project puts a ${{g}}\%$ growth allowance on it. The launch allocation is ${{alloc}}\,\text{kg}$. How much system margin is left, in kilograms?
  - |
    The launch vehicle can carry ${{alloc}}\,\text{kg}$. The design's estimates add up to ${{cbe}}\,\text{kg}$, and at this stage of maturity the project carries a ${{g}}\%$ growth allowance on mass. How many kilograms of system margin are left?
answer: margin
unit: kg
abs: 1
solution: |
  First grow the estimate by the allowance, because that's about what we expect the spacecraft to weigh by the time it's built. The allowance adds ${{cbe}} \times {{g}}/100 = {{growth}}\,\text{kg}$.

  The margin is what's left of the allocation after the estimate and its growth: ${{alloc}} - {{cbe}} - {{growth}} = {{margin}}\,\text{kg}$, or ${{pct}}\%$ of the allocation. If it comes out negative, the design doesn't close yet, and something has to lose mass.
```

```problem
id: rss-reserve
level: 2
params:
  s1: {range: [4, 20], step: 1}
  s2: {range: [4, 20], step: 1}
  s3: {range: [4, 20], step: 1}
  k: {choice: [2, 3]}
derived:
  rss: sqrt(s1^2 + s2^2 + s3^2)
  reserve: k * rss
  worst: k * (s1 + s2 + s3)
prompt: |
  The mass estimates of three subsystems have independent uncertainties of ${{s1}}$, ${{s2}}$ and ${{s3}}\,\text{kg}$ ($1\sigma$). The project holds a reserve equal to ${{k}}\sigma$ of the combined uncertainty. How many kilograms of reserve is that?
answer: reserve
unit: kg
hints:
  - Independent uncertainties add in quadrature, by the root-sum-square, as in [the probability lesson](lesson:probability-noise).
solution: |
  The three uncertainties are independent, so it's their variances that add. Square each, add, and take the root to get the combined $1\sigma$:

  $$\sigma = \sqrt{ {{s1}}^2 + {{s2}}^2 + {{s3}}^2 } = {{rss}}\,\text{kg}$$

  The reserve is ${{k}}$ of those: ${{k}} \times {{rss}} \approx {{reserve:3}}\,\text{kg}$.

  Adding up the worst cases instead, ${{k}}\sigma$ for each subsystem on its own, would demand ${{worst}}\,\text{kg}$. The statistical reserve is smaller because three independent overruns rarely all happen at once. But that's only true if they really are independent. If every team used the same optimistic guess for the mass of its cables, the three overruns share a cause and will tend to arrive together, and the root-sum-square no longer holds.
```

## Reliability arithmetic

Now for the 37% from the start. The [[reliability]] of an item is the probability that it does its job for the required time under the stated conditions, and almost all the arithmetic we need comes from one fact: for independent events, the chance that both happen is the product of their chances. That gives two rules.

If the system works only when every part works, the parts are in series, like the chain at the top of the drawing below. Two independent parts that work with probabilities $R_1$ and $R_2$ both work with probability $R_1R_2$, and each further part multiplies in its own factor, so

$$R_\text{series} = \prod_i R_i$$

Every factor is less than one, so each part you add makes the chain less reliable, however good that part is.

If instead several units do the same job, and the system works as long as any one of them does, the units are in parallel. Counting the ways at least one of them can work gets messy, so count the failures instead. The system fails only if every unit fails. Unit $i$ fails with probability $1 - R_i$, so all of them fail with probability $\prod_i (1 - R_i)$, and the system works the rest of the time:

$$R_\text{parallel} = 1 - \prod_i (1 - R_i)$$

::figure[Reliability block diagrams. Picture a signal that has to get from left to right through blocks that work: in series every block must work, in parallel any one will do, and in a two-of-three vote any two must work and agree.]{src="figures/systems-engineering-blocks.svg" alt="Three reliability block diagrams. Series: three blocks in a chain, reliability R1 times R2 times R3. Parallel: two blocks side by side between the same two points, reliability one minus the product of their failure probabilities. Two-of-three voting: three identical units feeding a voter, reliability 3R squared minus 2R cubed."}

:::think
Back to the vehicle we started with: 100,000 parts in series, each with $R = 0.99999$. Work out the chance that they all work. If you write $R = 1 - \epsilon$ and use $\ln(1 - \epsilon) \approx -\epsilon$ for small $\epsilon$, it's one line.

---

Every part has to work, so we raise $R$ to the power 100,000. Writing the power as an exponential, $x^N = e^{N\ln x}$, lets the approximation go to work on the logarithm, with $\epsilon = 10^{-5}$:

$$R_\text{sys} = (1 - 10^{-5})^{100{,}000} = e^{100{,}000 \ln(1 - 10^{-5})} \approx e^{-100{,}000 \times 10^{-5}} = e^{-1} = 0.37$$
:::

Nothing in that was special to these numbers. For $N$ parts in series, each failing with some small probability $\epsilon$, the same steps give $\ln R_\text{sys} = N\ln(1-\epsilon) \approx -N\epsilon$, so

$$R_\text{sys} \approx e^{-N\epsilon}$$

The exponent means something. $N\epsilon$ is the number of failures you'd expect among the $N$ parts, and the system is reliable only while that number is small beside one. And since $N$ and $\epsilon$ appear only as a product, halving the number of parts whose failure ends the mission does as much as halving the failure rate of every one of them.

What would it take to make a series chain good enough? For a system reliability of 99% we need $N\epsilon \approx 0.01$, and with 100,000 parts that's $\epsilon \approx 10^{-7}$ each, which nobody can demonstrate for something as ordinary as a valve. So real vehicles don't depend on it. Most of their parts aren't critical to the mission, the critical ones are made redundant, and margins make the rest very unlikely to fail.

Redundancy changes the arithmetic a great deal. Put two independent units with $R = 0.95$ in parallel. Both fail together only $0.05^2 = 0.0025$ of the time, so $R = 1 - 0.05^2 = 0.9975$, and failures go from one in 20 to one in 400, twenty times fewer.

The flight computers of [flight computer architecture](lesson:flight-computers) go a step further, with three units and a vote: any two of the three must agree.

:::think
Each of the three units works with probability $R$, independently of the others. What's the probability that at least two of them work, so that the vote succeeds? Try it with $R = 0.95$.

---

There are two ways to get at least two. All three can work, with probability $R^3$. Or exactly two work, and any one of the three may be the failed unit, so that happens in three ways, each with probability $R^2(1-R)$. The two cases can't both happen, so we add them and multiply out the bracket:

$$R_\text{vote} = R^3 + 3R^2(1-R) = R^3 + 3R^2 - 3R^3 = 3R^2 - 2R^3$$

For $R = 0.95$ that's $3 \times 0.9025 - 2 \times 0.857375 = 0.993$, a little below the 0.9975 of two units in parallel. So why vote? Because a vote also catches a unit that gives a wrong answer rather than none. Two units that disagree tell you something has gone wrong, but not which one to believe.
:::

This is [[hardware-redundancy]], and it has three limits. It costs mass and power, and more parts mean more ways for one failure to harm the others. Some things can't be duplicated: a vehicle has one primary structure, and one tank for each propellant. And it helps only against independent failures, which every multiplication above quietly assumed. Two identical computers running identical software share every software bug, and two engines fed from the same contaminated tank fail together. Common-cause failures like these usually dominate the risk of a well-designed redundant system, and that's why designers diversify, with different suppliers, different algorithms and physical separation.

```problem
id: series-reliability
level: 1
quick: true
params:
  n: {int: [5, 40]}
  R: {choice: [0.99, 0.995, 0.998, 0.999]}
derived:
  Rs: R ^ n
  pct: 100 * Rs
prompts:
  - |
    A stage has ${{n}}$ engines, and the mission fails if any one of them fails. Each engine has reliability ${{R}}$ for the flight. What's the probability, in percent, that all of them work?
  - |
    ${{n}}$ components in series each have reliability ${{R}}$. What is the reliability of the chain, in percent?
answer: pct
unit: "%"
tolerance: 0.005
solution: |
  Every one of them has to work, so the reliabilities multiply:

  $$R = {{R}}^{ {{n}} } = {{Rs:4}} \quad ({{pct:4}}\%)$$

  For a stage of engines, engine-out capability, the ability to finish the mission with one engine shut down, turns a series system like this into a partly redundant one, and that's a large part of the reason multi-engine first stages are designed for it.
```

```problem
id: parallel-expression
type: expression
level: 1
vars: {R: [0.5, 0.99], n: [1, 5]}
prompt: |
  A system has `n` identical, independent units in parallel, each of reliability `R`, and it works as long as at least one unit works. Write the system's reliability.
answer: 1 - (1 - R)^n
answerTex: 1 - (1 - R)^n
solution: |
  It's easier to count the failures. The system fails only if every unit fails. Each one fails independently with probability $1 - R$, so all $n$ of them fail with probability $(1-R)^n$, and the system works the rest of the time:

  $$R_\text{sys} = 1 - (1 - R)^n$$
```

```problem
id: units-needed
level: 2
cases:
  - {target: 0.999, tshow: "0.999"}
  - {target: 0.9999, tshow: "0.9999"}
  - {target: 0.99999, tshow: "0.99999"}
params:
  R: {choice: [0.8, 0.85, 0.9, 0.95]}
derived:
  q: 1 - R
  nexact: ln(1 - target) / ln(q)
  n: ceil(round(nexact, 6))
  Rn: 1 - q ^ n
prompt: |
  A heater has reliability ${{R}}$ over the mission. How many identical, independent heaters must be installed in parallel for the probability that at least one works to reach ${{tshow}}$?
answer: n
abs: 0.5
hints:
  - Set up $1 - (1 - R)^n \ge R_\text{target}$, solve it for $n$, and round up.
solution: |
  We need the chance that every heater fails to be small enough: $(1 - R)^n \le 1 - R_\text{target}$, that is, ${{q}}^n \le 1 - {{tshow}}$. Take logarithms of both sides, which gives $n \ln {{q}} \le \ln(1 - {{tshow}})$. Both logarithms are negative, since both numbers are less than one, so when we divide by $\ln {{q}}$ the inequality turns around:

  $$n \ge \frac{\ln(1 - {{tshow}})}{\ln {{q}}} = {{nexact:3}}$$

  You can't install part of a heater, so $n$ is the first whole number that's at least that, $n = {{n}}$ units, which gives $R = 1 - {{q}}^{ {{n}} } = {{Rn:6}}$. In practice what limits this is common-cause failure. If all the heaters hang off one power line, adding more of them stops helping.
```

## Finding failures before flight

All that arithmetic needs a list of what can fail, and making the list is most of the work. Two analyses make it, from opposite ends, and every serious design runs both.

The first starts at the bottom, with the parts. A [[failure-modes-and-effects-analysis]], or FMEA, takes each component in turn and asks how it can fail: stuck open, stuck shut, leaking, shorted, drifting. For each way of failing it asks what happens next, locally, then to the subsystem, then to the mission. How likely is it, and how bad? Would anyone notice? Every row ends in a decision: redesign, add redundancy, add a sensor, or accept the risk. It's tedious, and deliberately so, because it makes somebody think about the ordinary valve as carefully as about the engine.

The second starts at the top, with an outcome that must not happen, such as "loss of vehicle" or "propellant leak in the cabin". A [[fault-tree-analysis]] asks what combinations of events could cause it, then what could cause each of those, and draws the answer as a tree of logic gates. There are two kinds of gate, and you've met both already.

An OR gate means that any one of its inputs is enough. The output is avoided only if none of the inputs happens, so for independent inputs it's the series formula seen from the failure side, and for small probabilities it's nearly a plain sum. With two inputs, $(1 - p_1)(1 - p_2) = 1 - p_1 - p_2 + p_1p_2$, so $P = p_1 + p_2 - p_1p_2$, and the product of two small probabilities is tiny beside either of them:

$$P_\text{OR} = 1 - \prod_i (1 - p_i) \approx \sum_i p_i$$

An AND gate needs all of its inputs to happen. For independent inputs that's a straight product, the parallel system seen from the failure side:

$$P_\text{AND} = \prod_i p_i$$

Once the tree is drawn you can read the weak spots straight off it. Wherever one failure can climb to the top through OR gates alone, it's a single point of failure. Wherever redundancy has been added, there's an AND gate in the way. The drawing shows a small tree for an engine start, the same one you'll work in this lesson's practice.

::figure[A fault tree for an engine that fails to start. The main valve and the controller each reach the top event through the OR gate alone, so each is a single point of failure. The two igniters must both fail, so they sit under an AND gate.]{src="figures/systems-engineering-fault-tree.svg" alt="A fault tree. The top event, no thrust at ignition, sits above an OR gate with three inputs: main valve fails to open; engine controller fails; and an AND gate whose two inputs are igniter A fails and igniter B fails."}

Before any of this can be estimated, though, the hardware has to exist, and early in a program much of it doesn't yet. The [[technology-readiness-level]] scale runs from 1 to 9 and records how far a technology has come. The levels you'll hear quoted most are these:

| TRL | What has been shown |
|:--:|:--|
| 1 | a basic principle observed and reported |
| 4 | a component working on a bench |
| 6 | a prototype tested in a relevant environment |
| 9 | a system proven in flight |

Programs that build on low-TRL technology are the ones that tend to overrun, so reviewers ask about it early.

```problem
id: fault-tree
level: 2
params:
  pa: {choice: [0.001, 0.002, 0.005]}
  pb: {choice: [0.01, 0.02, 0.05]}
  pc: {choice: [0.0005, 0.001, 0.002]}
derived:
  pand: pb ^ 2
  top: 1 - (1 - pa) * (1 - pand) * (1 - pc)
  top_e4: top * 1e4
prompt: |
  The top event "no thrust at ignition" occurs if **any** of the following happens: the main valve fails to open (probability ${{pa}}$); **both** of two independent igniters fail (each with probability ${{pb}}$); or the engine controller fails (${{pc}}$). What is the probability of the top event? Give the answer in units of $10^{-4}$.
answer: top_e4
unit: × 10⁻⁴
tolerance: 0.02
hints:
  - The two igniters go under an AND gate, and its output meets the other two events at an OR gate.
solution: |
  Start at the bottom of the tree. The AND gate needs both igniters to fail: ${{pb}}^2 = {{pand:e2}}$.

  Then the OR gate, over three independent events. The top event is avoided only if none of them happens, so

  $$P = 1 - (1 - {{pa}})(1 - {{pand:e2}})(1 - {{pc}}) = {{top:e3}}$$

  that is, ${{top_e4:3}}\times10^{-4}$. Look at where it comes from. One igniter on its own would have put ${{pb}}$ into that branch, and the second igniter brought it down to ${{pand:e2}}$. The valve and the controller have no such protection: each reaches the top event alone. Those are the single points of failure, and pointing at them is what a fault tree is for.
```

## Testing, and two ways to develop a rocket

Analysis predicts, and testing checks the prediction. Spacecraft programs run two kinds of test, and they prove different things.

A [[qualification-test]] proves the design. A unit is built just for testing, and it's shaken, heated, cooled and cycled at levels beyond anything the flight should produce: commonly a few decibels more vibration than the predicted maximum, temperatures some ten kelvin past the predicted extremes, and for longer than the flight lasts. The unit is allowed to be used up, and it doesn't fly.

An [[acceptance-test]] proves each unit as it was built. Every flight article goes through one, at flight levels. That's enough to shake out workmanship faults, such as a cracked solder joint or a loose connector, without using up much of the unit's life. The design is already proven by then; this checks that each copy of it was built right.

Over both sits one rule, *test like you fly*. Test the real configuration, with the flight software, the flight cables and the flight procedures, in the order things will happen in flight. Many failures in flight trace back to something that was tested, but not in the way it was flown.

:::think
Once qualification is over, the qualification unit has passed every test at levels above those of flight. Why not fly it, and save building another?

---

Because the tests that proved the design also used up part of the unit's life. Fatigue, thermal cycling and vibration all accumulate damage, so the unit that survived has less margin left than a fresh one would. Some programs do fly a unit tested to reduced "protoflight" levels, as a deliberate compromise when they can afford only one.
:::

Where programs differ most is in how much they analyze and test before they fly.

For the Saturn V, NASA chose all-up testing. Instead of flying each stage on its own first, it flew the first Saturn V, in 1967, with all three stages live. That was a gamble, and what backed it was exhaustive ground testing of each stage. The second flight had [[pogo-oscillation|pogo oscillations]] and engines that shut down early. Those were fixed, and the third Saturn V carried the crew of Apollo 8 around the Moon.

The Space Shuttle carried a crew on its very first orbital flight, in 1981, with no uncrewed test before it, so everything rested on qualification and analysis. It flew 135 times and was lost twice. Both losses came from anomalies that were already known, eroding O-rings and shedding foam, and that had come to be accepted because earlier flights had survived them.

The Starship program goes the other way. It builds many vehicles and flies them without a crew, expecting to lose some. Several early flights ended with the vehicle lost, and each loss fed changes into the next one built. Reliability is meant to be shown by the number of flights, which is the route the Falcon 9 took, over several hundred of them.

I don't think any one of these is right in every case. Iteration is efficient when vehicles are cheap compared with the program, can be built quickly and carry no crew, and inefficient when every article is unique or one failure is a catastrophe. Qualification is essential when people ride on the first flight, but it can only test for the failures someone has imagined. And both depend on the same habit, taking every anomaly seriously, including the ones the last flight happened to survive.

```problem
id: demonstration-flights
level: 3
params:
  R: {choice: [0.9, 0.95, 0.98, 0.99]}
  C: {choice: [0.8, 0.9, 0.95]}
derived:
  n: ln(1 - C) / ln(R)
  nint: ceil(n)
prompt: |
  You want to show, at ${{C}}$ confidence, that a vehicle's reliability is at least ${{R}}$, using only successful flights (no failures allowed). If the true reliability were exactly ${{R}}$, a run of $n$ successes would happen with probability ${{R}}^n$. How many successes in a row are needed before that probability falls to $1 - {{C}}$?
answer: n
tolerance: 0.05
hints:
  - Set ${{R}}^n = 1 - {{C}}$ and take logarithms.
solution: |
  Set the probability of the run equal to $1 - {{C}}$ and take logarithms of both sides, which brings $n$ down from the exponent:

  $$ {{R}}^n = 1 - {{C}} \qquad\Longrightarrow\qquad n = \frac{\ln(1 - {{C}})}{\ln {{R}}} = {{n:3}}$$

  So it takes about ${{nint}}$ successful flights in a row, with no failure among them. Push the numbers up and it gets out of hand: showing 0.999 at 95% confidence takes about 3,000. Demonstrating high reliability by flying alone takes hundreds of flights or more, which no expendable program could afford. That's why expendable vehicles rest on analysis and qualification, and only reusable vehicles flying at a high rate can hope to show their reliability by flight.
```

```problem
id: development-philosophy
type: self
level: 2
prompts:
  - |
    You're in charge of two programs: a one-off flagship space telescope, and a reusable upper stage of which you expect to build fifty. For each, would you lean toward qualification-heavy development or toward hardware-rich iterative testing? Justify each choice in two or three sentences.
  - |
    One critic says that Starship's lost prototypes prove its approach is reckless. Another says that the Shuttle's two losses prove careful qualification doesn't work. Write a short reply to both.
rubric:
  - Iteration suits cheap, quickly built, uncrewed articles where failures cost a vehicle rather than the program; qualification suits unique, expensive or crewed articles where the first flight must work
  - (For the two critics) Notes that a failed uncrewed test is information bought deliberately, not necessarily a program failure
  - (For the two critics) Notes that the Shuttle's losses came from accepted anomalies, not untested designs, and that qualification only covers failures someone anticipated
  - Mentions that demonstrating high reliability by flight needs many flights, which only high-rate or reusable programs can achieve
solution: |
  First the two programs, a one-off telescope and a reusable stage. The telescope is unique and can't be replaced, so its first flight is its only flight, and it has to work. That calls for qualification-heavy development: a dedicated qualification model, protoflight or acceptance testing of the flight unit, and careful test-like-you-fly campaigns. The reusable stage is a different case. It will be built many times, the early units are cheap compared with the whole program, and every flight teaches something, so a hardware-rich approach that flies early and fixes things quickly reaches high reliability sooner, as long as nobody rides on the early flights.

  Now the two critics, one of Starship and one of the Shuttle. To the first: losing an uncrewed prototype is a trade made on purpose. Each loss is a test result, bought faster and more cheaply than analysis could have supplied it, and that holds as long as the vehicles are cheap and nobody is aboard. To the second: the Shuttle's losses don't show that qualification fails. Both came from anomalies that were already known, O-ring erosion and foam strikes, and that had been accepted because earlier flights survived them. Each approach works when its assumptions hold, and neither survives a culture that treats anomalies as normal.
```

:::recap
- Systems engineering flows the mission's requirements down to numbers that each team owns, and tracks shared resources such as mass, power, Δv and link performance in budgets.
- Budgets carry growth allowances according to maturity, plus a system margin. Independent uncertainties combine by root-sum-square.
- Series reliabilities multiply, $R = \prod R_i \approx e^{-N\epsilon}$. Parallel redundancy gives $1 - \prod(1 - R_i)$, limited in practice by common-cause failures.
- FMEA works from the bottom up, from each part's failure modes. Fault trees work from the top down, from a hazard through AND and OR gates, and expose single points of failure.
- Qualification tests prove the design at levels beyond flight; acceptance tests prove each flight unit at flight levels. Test like you fly.
- Qualification-heavy and iterate-and-test development each suit different costs, production rates and risks to crew.
:::
