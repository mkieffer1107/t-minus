---
id: capstone-design
title: "Capstone: Design a Launch Vehicle"
summary: Given a payload and an orbit, size the stages, the engines, the tanks and the control system of a
  two-stage rocket, and justify every number.
kind: project
minutes: 100
prereqs:
  - falcon9-case-study
  - systems-engineering
  - tvc-control
  - design-an-engine
exercises:
  - staging
  - delta-v-budgets
  - pressure-vessels
  - tvc-control
  - design-an-engine
objectives:
  - Turn a mission requirement into a Δv budget with margins
  - Size two stages, their engines and their tanks so that the design closes
  - Check thrust-to-weight, structural mass and control authority
  - Write down the assumptions, the margins and the biggest risks, and defend them
terms:
  - design-closure
  - design-iteration
notes: "Guided project with ::::step blocks and the vehicle-workbook widget (tabs: mission, split, engines,
  tanks, control; values persist). Model: m_s = a m_p + b with a = 3·2pρ_w/(σρ_prop) + 0.03 and b = engines at
  T/W 120, giving the closed form m_p = (R−1)(m_L+b)/(1−a(R−1)). Auto steps: stages-close, liftoff-tw-ok,
  design-closes (both close, T/W ≥ 1.2, upper T/W ≥ 0.5, plausible Isp), tvc-authority-ok (μ_c = 6F/(mL) ≥ 0.5).
  Reference design (workbook defaults): 10 t, 9.4 km/s + 5%, split 42%, kerolox 300/345 s, 6 × 850 kN + 1 × 950
  kN, Al–Li at 3 bar, 3.7 m → 359 t, T/W 1.45, μ_c 1.67."
---

Every launch vehicle starts life as one sentence, something like *put this much mass into that orbit*. The Saturn V, Ariane 5, Falcon 9 and every small launcher began as a sentence of that kind with different numbers in it. What turns the sentence into a rocket is a few hundred decisions, nearly all made with relations from this course, and none of them holds still. Change one and the others move.

In this project you write your own sentence and make those decisions for a two-stage rocket, from the $\Delta v$ budget down to the tank walls and back up to whether the engines can steer the thing. A workbook carries your numbers from step to step and tells you when they stop agreeing with each other.

There's no single right answer. There are a great many wrong ones, and most of them go wrong the same way, with numbers that don't agree: propellant sized for tanks lighter than the ones that were drawn, or engines too weak to lift what was sized.

## The design chain

Here's what makes rocket design awkward. To size a stage's propellant we need to know what the stage weighs empty, since the propellant has to push that too. But what it weighs empty depends on its tanks, and how big the tanks are depends on how much propellant they hold. So neither number can be worked out first.

When every number agrees with every other, so that the propellant fits the tanks, the tanks' mass was counted when the propellant was sized, and the engines can lift the lot, the design *closes*. That's [[design-closure]]. On a real program you get there by going around in a loop: guess the dry mass, size the propellant, work out the dry mass again with the tanks you now need, and repeat until the numbers stop changing. That loop is [[design-iteration]]. I'm going to use a model of the structure simple enough to solve in one step, so that you can see what the loop is doing instead of watching it turn.

The chain starts with the budget. Reaching low orbit takes about $9.4\,\text{km/s}$, counting the losses to gravity and drag ([Δv budgets](lesson:delta-v-budgets)). We size for more than that, because early estimates are optimistic. Dry masses grow as the drawings fill in, and engines come in a little short. So we add a [[design-margin]] ([systems engineering](lesson:systems-engineering)):

$$\Delta v_\text{design} = \Delta v_\text{req}\,(1 + \text{margin})$$

Then the dry mass, which is where the thinking goes. We want it as a function of the propellant the stage carries, because that's what the [[rocket-equation|rocket equation]] will need. It has three parts: the tank walls, the engines and everything else.

The walls come from [pressure vessels](lesson:pressure-vessels), and the cut is worth doing again, because something falls out of it that the whole model leans on. Take a cylindrical tank of radius $r$ and length $L$ at a pressure $p$, and cut it in half along a diameter, as in the drawing. The pressure pushes the half outward with $p$ times the area of the cut, a rectangle $2r$ by $L$, so $p \cdot 2rL$. Holding it on are the wall's two cut edges, each a strip $t$ thick and $L$ long, and if the metal carries a stress $\sigma$, each pulls back with $\sigma tL$. Balance them:

$$2\sigma t L = 2 p r L \qquad\Longrightarrow\qquad t = \frac{p\,r}{\sigma}$$

That's the [[hoop-stress]] turned around. Set $\sigma$ to the most we'll let the metal carry, $\sigma_\text{allow}$ (its strength with a factor of safety taken off), and it gives the thickness the wall needs. Now weigh the wall. Its area is $2\pi rL$, its thickness $t$ and its density $\rho_w$, so

$$m_\text{wall} = 2\pi r L \cdot t \cdot \rho_w = 2\pi r L \cdot \frac{p\,r}{\sigma}\cdot \rho_w = \frac{2\pi r^2 L\,p\,\rho_w}{\sigma}$$

and $\pi r^2 L$ is the tank's volume $V$:

$$m_\text{wall} = \frac{2\,pV\rho_w}{\sigma_\text{allow}}$$

::figure[The mass of a tank wall sized for pressure. Cutting the tank in half shows that the wall's thickness must grow with pressure and radius; multiplying by the wall's area turns it into a mass proportional to the tank's volume.]{src="figures/capstone-design-tank-wall.svg" alt="Left: half of a cylindrical tank wall, hatched, cut along a diameter of length 2r. Pressure arrows p push outward on the inside. At each cut a force sigma t L pulls downward. The balance reads p times 2rL equals 2 sigma t L, so t equals p r over sigma. Right: the whole cylindrical tank, of length L and diameter 2r, with volume V equal to pi r squared L; its wall mass is 2 pi r L times t times the metal's density, which equals 2 p V times that density over sigma."}

Look at what happened to the radius. It's gone. Keep the volume fixed and make the tank fatter. The wall has to be thicker, but the fatter tank is shorter and has less wall, and the two effects cancel exactly. So at a given pressure the wall's mass depends only on what the tank holds. Propellant of [[bulk-density]] $\rho_\text{bulk}$ fills $V = m_p/\rho_\text{bulk}$, which makes the wall a fixed fraction of the propellant mass, whatever size the stage turns out to be:

$$\frac{m_\text{wall}}{m_p} = \frac{2\,p\,\rho_w}{\sigma_\text{allow}\,\rho_\text{bulk}}$$

Real walls come out about three times thicker than this, because they also carry the engines' thrust, take bending loads and have to resist buckling, so the model triples the wall. Everything else (the thrust structure, the interstage, the plumbing, the avionics) we'll take as 3% of the propellant, which is crude and a little generous.

The engines are the odd ones out. Their mass follows the thrust, not the propellant, and if we take each engine's thrust as 120 times its own weight, $N$ engines of thrust $F$ weigh $NF/(120\,g_0)$. Put the two pieces that grow with the propellant into one slope $a$, and call the engines a fixed lump $b$:

$$m_s = a\,m_p + b, \qquad a = 3\cdot\frac{2\,p\,\rho_w}{\sigma_\text{allow}\,\rho_\text{bulk}} + 0.03, \qquad b = \frac{N F}{120\,g_0}$$

So $a$ is the metric tons of structure that come with each metric ton of propellant, and $b$ is the engines. The dry mass is a straight line in the propellant, and a straight line we can put into the rocket equation and solve exactly. (One detail for when you check the workbook by hand: the thrust you enter for the first stage is its sea-level thrust, and the workbook weighs those engines by their vacuum thrust, about 1.1 times as much, so its first-stage $b$ is 10% larger than this formula gives.)

```problem
id: design-dv
level: 1
quick: true
params:
  dv: {range: [9.2, 10.2], step: 0.1}
  m: {range: [3, 12], step: 1}
derived:
  dd: dv * (1 + m / 100)
prompts:
  - |
    A mission needs ${{dv}}\,\text{km/s}$ to reach orbit, losses included, and you're carrying a margin of ${{m}}\%$. What design $\Delta v$ should the vehicle be sized for, in km/s?
  - |
    Your $\Delta v$ budget to orbit is ${{dv}}\,\text{km/s}$, and the program requires a margin of ${{m}}\%$ on top of it. What's the design $\Delta v$, in km/s?
answer: dd
unit: km/s
solution: |
  The margin goes on top of the requirement, so multiply by one plus the margin written as a fraction:

  $$\Delta v_\text{design} = {{dv}} \times (1 + {{m}}/100) = {{dd:4}}\,\text{km/s}$$

  That margin is there for what every program runs into: dry mass that grows during development, and engines that come in a little short of their promised performance.
```

```problem
id: structural-slope
level: 2
cases:
  - {mat: Al–Li 2195, rw: 2700, sa: 421}
  - {mat: cold-rolled 301 stainless steel, rw: 7900, sa: 772}
params:
  p: {range: [2, 6], step: 0.5}
  rp: {choice: [360, 830, 1020]}
derived:
  tank: 3 * 2 * p * 1e5 * rw / (sa * 1e6 * rp)
  a: tank + 0.03
prompt: |
  Tanks of {{mat}} ($\rho_w = {{rw}}\,\text{kg/m}^3$, allowable stress ${{sa}}\,\text{MPa}$) run at ${{p}}\,\text{bar}$ and hold propellant with a bulk density of ${{rp}}\,\text{kg/m}^3$. Using the workbook's model, with walls three times the pressure-sized mass plus 3% of the propellant for everything else, what is the structural slope $a$, in metric tons of dry mass per metric ton of propellant, not counting the engines?
answer: a
tolerance: 0.02
hints:
  - A cylindrical wall sized for pressure weighs $2\,pV\rho_w/\sigma$, and the tank holds $V = m_p/\rho_\text{bulk}$.
  - So for each unit of propellant mass the wall is $2p\rho_w/(\sigma\rho_\text{bulk})$. Multiply that by 3 and add 0.03.
solution: |
  Divide the wall's mass by the propellant's and the volume cancels, which leaves the pressure-sized wall per unit of propellant mass. Triple it, with the pressure and the stress both in pascals:

  $$3 \times \frac{2 \times {{p}}\times10^5 \times {{rw}}}{ {{sa}}\times10^6 \times {{rp}} } = {{tank:3}}$$

  Then add the 3% for everything else, and $a = {{a:3}}$. The tank term goes up with a high pressure and with a low-density propellant (hydrogen and oxygen come to about 360 kg/m³ in bulk).
```

## Sizing one stage

We size the stages from the top down, because each one is the payload of the one below it. Stage 1 carries the payload and all of stage 2, fueled, so we can't start on it until we know what stage 2 weighs.

For any one stage, the [[rocket-equation|rocket equation]] from [its own lesson](lesson:rocket-equation),

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

gives the [[mass-ratio]] the stage needs: divide by $v_e$ and take the exponential, and $R = m_0/m_f = e^{\Delta v/v_e}$. The masses are easy to write down. A stage carrying a payload $m_L$ starts as payload, structure and propellant, and burns down to payload and structure:

$$R = \frac{m_L + m_s + m_p}{m_L + m_s}$$

We know $R$ and $m_L$, and $m_s$ is our straight line in $m_p$, so the propellant is the only unknown.

:::think
Put $m_s = a\,m_p + b$ into that and solve for $m_p$. Is there any mass ratio for which there's no answer?

---

Multiply both sides by $m_L + m_s$ to clear the fraction,

$$m_L + m_s + m_p = R\,(m_L + m_s)$$

and take $m_L + m_s$ away from both sides, which leaves $m_p = (R - 1)(m_L + m_s)$. If the structure were a fixed mass we'd be done. It isn't, so substitute the straight line:

$$m_p = (R-1)(m_L + b) + (R-1)\,a\,m_p$$

Now $m_p$ is on both sides. Bring the two $m_p$ terms together on the left, $m_p\,[1 - a(R-1)] = (R-1)(m_L + b)$, and divide:

$$m_p = \frac{(R-1)(m_L + b)}{1 - a(R-1)}$$

And yes, there's a mass ratio where this breaks. If $a(R-1)$ reaches 1 the denominator is zero, and past that it's negative, which would mean negative propellant. So once $a(R - 1) \geq 1$ there's no stage, of any size, that delivers this $\Delta v$.
:::

There's a picture behind that denominator, drawn in the figure. The payload and engines alone would need $(R-1)(m_L + b)$ of propellant. That propellant needs tanks, $a$ times its own mass, and accelerating the tanks takes $(R-1)$ times their mass in more propellant, which needs tanks of its own, and so on around the loop. Each pass multiplies the extra by the same loop gain, $g = a(R-1)$, so the total is a geometric series:

$$m_p = (R-1)(m_L + b)\left(1 + g + g^2 + \dots\right) = \frac{(R-1)(m_L + b)}{1 - g}$$

That's the closed form again, reached the other way, and now the breakdown has a physical meaning. A geometric series adds up to something finite only if $g < 1$. At $g = 1$ every pass around the loop adds as much propellant as the pass before, forever, and no finite stage closes.

::figure[The sizing of one stage as a feedback loop. Propellant needs structure, which needs more propellant; each pass multiplies by the loop gain $a(R-1)$, so the stage closes only if the gain is below 1.]{src="figures/capstone-design-closure-loop.svg" alt="A block diagram. The payload plus the engines enter a summing point, pass through a block multiplying by R minus 1, and come out as the propellant. A branch of the propellant passes through a block multiplying by a, giving the structure, a times the propellant, which is fed back into the summing point. A note says each pass around the loop multiplies by a times R minus 1; in the reference upper stage R minus 1 is 4.43, a is 0.041 and the loop gain is 0.18."}

So what's the most a stage built this way can give, however large we make it? Setting $a(R - 1) = 1$ gives $R = 1 + 1/a$, and the rocket equation turns that into

$$\Delta v_\text{max} = v_e \ln\left(1 + \frac{1}{a}\right)$$

We've met this ceiling before. [Staging](lesson:staging) showed that a stage with [[structural-coefficient]] $\varepsilon = m_s/(m_s + m_p)$ (staging's $\varepsilon$, not the nozzle's) can't beat $v_e \ln(1/\varepsilon)$, and this is the same limit. In an enormous stage the engines weigh next to nothing, so $m_s = a\,m_p$ and $\varepsilon = a\,m_p/(a\,m_p + m_p) = a/(1 + a)$. Turned upside down, that's $1/\varepsilon = 1 + 1/a$.

Here's the upper stage of the design the workbook starts from, sized by hand.

:::example[Sizing the reference upper stage]
The workbook's starting design carries $10\,\text{t}$, with $\Delta v_\text{req} = 9.4\,\text{km/s}$ and a 5% margin, and gives 58% of the design $\Delta v$ to stage 2. It burns kerosene and oxygen ($\rho_\text{bulk} \approx 1{,}020\,\text{kg/m}^3$) from aluminum-lithium tanks ($\rho_w = 2{,}700\,\text{kg/m}^3$, $\sigma_\text{allow} = 421\,\text{MPa}$) at 3 bar. Stage 2 has one 950 kN engine with $I_{sp} = 345\,\text{s}$. How much propellant does stage 2 need, and what does it weigh empty?

---

A guess first. Falcon 9's second stage carries about 107 t of propellant and lifts a little over twice our payload, so I'd expect something like half of that.

The budget is $\Delta v_\text{design} = 9{,}400 \times 1.05 = 9{,}870\,\text{m/s}$, and stage 2 gets $0.58 \times 9{,}870 = 5{,}725\,\text{m/s}$ of it. The exhaust velocity is $v_e = 345 \times 9.807 = 3{,}383\,\text{m/s}$, so the mass ratio is $R = e^{5{,}725/3{,}383} = e^{1.692} = 5.43$.

For the structure, put the pressure and the stress in pascals: $a = 3 \times \dfrac{2 \times 3\times10^5 \times 2{,}700}{421\times10^6 \times 1{,}020} + 0.03 = 0.0113 + 0.030 = 0.0413$. The walls, even tripled, are only about 1% of the propellant, and the 3% for everything else is most of the structure. The engine is $b = 950{,}000/(120 \times 9.807) = 807\,\text{kg}$.

The loop gain is $a(R-1) = 0.0413 \times 4.43 = 0.183 < 1$, so the stage closes comfortably, and the feedback only adds about 22% ($1/0.817$) to what the payload and engine alone would need:

$$m_p = \frac{4.43 \times (10 + 0.81)}{1 - 0.183} = \frac{47.9}{0.817} = 58.6\,\text{t}$$

The dry mass is then $m_s = 0.0413 \times 58.6 + 0.81 = 3.23\,\text{t}$, a [[structural-coefficient]] of $3.23/61.8 = 0.052$, and the whole upper stack weighs $10 + 3.2 + 58.6 = 71.8\,\text{t}$. That's the payload stage 1 has to carry.

And 58.6 t is a little over half of Falcon 9's 107 t, near the guess. Falcon 9's second stage has $\varepsilon \approx 0.036$, so ours is heavier for each metric ton of propellant, which is no surprise with a generous 3% for everything else.
:::

```problem
id: stage-propellant
level: 2
params:
  mL: {range: [5, 30], step: 1}
  dv: {range: [4000, 6500], step: 250}
  isp: {range: [330, 380], step: 5}
  a: {range: [0.035, 0.06], step: 0.005}
  b: {range: [0.5, 2], step: 0.1}
derived:
  ve: isp * g0
  R: exp(dv / ve)
  den: 1 - a * (R - 1)
  mp: (R - 1) * (mL + b) / den
  ms: a * mp + b
  eps: ms / (ms + mp)
require: den > 0.3
prompt: |
  An upper stage has to give $\Delta v = {{dv}}\,\text{m/s}$ to a payload of ${{mL}}\,\text{t}$, with $I_{sp} = {{isp}}\,\text{s}$. Its dry mass is $m_s = {{a}}\,m_p + {{b}}\,\text{t}$. How much propellant does it need?
answer: mp
unit: t
hints:
  - $R = e^{\Delta v/v_e}$.
  - $m_p = (R-1)(m_L + b)/(1 - a(R-1))$.
solution: |
  Start with the mass ratio. The exhaust velocity is $v_e = {{isp}} \times 9.807 \approx {{ve:4}}\,\text{m/s}$, so $R = e^{\Delta v/v_e} = e^{ {{dv}}/({{isp}} \times 9.807)} \approx {{R:4}}$. Then work out the denominator of the closed form, which also tells us whether the stage closes at all: $1 - a(R-1) = 1 - {{a}} \times ({{R:4}} - 1) \approx {{den:4}}$. It's positive, so

  $$m_p = \frac{({{R:4}} - 1)({{mL}} + {{b}})}{ {{den:4}} } \approx {{mp:3}}\,\text{t}$$

  Its dry mass comes to ${{ms:3}}\,\text{t}$, a structural coefficient of ${{eps:3}}$.
```

```problem
id: closure-limit
level: 3
params:
  a: {range: [0.03, 0.12], step: 0.005}
  isp: {range: [300, 450], step: 10}
derived:
  ve: isp * g0
  dvmax: ve * ln(1 + 1 / a) / 1000
  dvm: 1000 * dvmax
  epsl: a / (1 + a)
prompt: |
  A stage's dry mass grows as $m_s = {{a}}\,m_p + b$. With $I_{sp} = {{isp}}\,\text{s}$, what's the largest $\Delta v$ it could ever give any payload, however big it's built, in km/s?
answer: dvmax
unit: km/s
hints:
  - The stage closes only while $a(R - 1) < 1$.
  - At the limit, $R = 1 + 1/a$.
solution: |
  The closed form $m_p = (R-1)(m_L+b)/(1 - a(R-1))$ grows without bound as $a(R-1)$ approaches 1, so the largest mass ratio a stage like this can reach is $R = 1 + 1/a = 1 + 1/{{a}}$. The rocket equation turns that into a $\Delta v$:

  $$\Delta v_\text{max} = v_e \ln\!\left(1 + \frac{1}{a}\right) = {{isp}} \times 9.807 \times \ln\!\left(1 + \frac{1}{ {{a}} }\right) \approx {{dvm:3}}\,\text{m/s} = {{dvmax:3}}\,\text{km/s}$$

  This is the [staging](lesson:staging) lesson's ceiling, $v_e\ln(1/\varepsilon)$, for a stage built infinitely large. Its engines become negligible and its structural coefficient tends to $a/(1+a) = {{epsl:3}}$. Set the answer beside the 9.4 km/s it takes to reach orbit. Where the ceiling falls short of that, no single stage of this kind gets there at any size; and even where it doesn't, a stage working close to its ceiling has $1 - a(R-1)$ near zero and comes out enormous for what it carries.
```

## Can it lift off, and can it steer?

A design that closes still has two checks to pass. The first is the liftoff [[thrust-to-weight-ratio]], $F/(m_0 g_0)$. It should be at least 1.2, so that the vehicle gets away from the pad briskly and can still climb if it loses an engine.

The second is whether the engines can steer it. In [thrust vector control](lesson:tvc-control) we saw that an engine gimbaled through a small angle $\delta$, with its thrust $F$ acting at a lever arm $l$ below the center of gravity, turns the vehicle with an angular acceleration $\mu_c\,\delta$, where

$$\mu_c = \frac{F\,l}{I}$$

is the control effectiveness, the angular acceleration per radian of gimbal. Early in a design nobody knows the moment of inertia $I$ in any detail, so let's take the crudest model with the right shape. Treat the stack as a uniform rod of mass $m$ and length $L$, gimbaled at its base, with its center of gravity at mid-length. The lever arm is $l = L/2$, and a uniform rod turning about its middle has the [[moment-of-inertia]] $I = mL^2/12$ ([rotational dynamics](lesson:rotational-dynamics)). Then

$$\mu_c = \frac{F\,L/2}{mL^2/12} = \frac{6F}{mL} = \frac{6\,(F/W)\,g_0}{L}$$

where the last step writes $F/m$ as $(F/W)\,g_0$, since the weight is $W = m g_0$.

The mass has canceled. Control authority depends on just the thrust-to-weight and the length, and $g_0/L$ has units of $\text{s}^{-2}$, an angular acceleration per radian, as it should be. Length hurts. Make a vehicle twice as long at the same mass and the lever arm doubles, but the moment of inertia goes as $L^2$ and quadruples, so it turns half as briskly, and long, thin vehicles are sluggish to steer. The reference design, about 51 m long at a thrust-to-weight of 1.45, comes to about $1.7\,\text{s}^{-2}$.

```problem
id: liftoff-engines
level: 1
params:
  m0: {range: [150, 800], step: 25}
  F: {range: [400, 2300], step: 100}
  tw: {choice: [1.3, 1.4, 1.5]}
derived:
  nraw: tw * m0 * 1000 * g0 / (F * 1000)
  n: ceil(nraw - 1e-9)
  twa: n * F * 1000 / (m0 * 1000 * g0)
require: abs(nraw - round(nraw)) > 0.02
prompt: |
  A vehicle has a liftoff mass of ${{m0}}\,\text{t}$, and each of its first-stage engines gives ${{F}}\,\text{kN}$ at sea level. What's the smallest number of engines that gives a liftoff thrust-to-weight of at least ${{tw}}$?
answer: n
abs: 0.5
hint: All the engines together have to give at least $(F/W)\,m_0 g_0$.
solution: |
  Together the engines have to give $(F/W)\,m_0 g_0$, so divide that by what one engine gives, with the mass in kilograms and the thrust in newtons:

  $$N = \frac{ {{tw}} \times {{m0}}\times10^3 \times 9.807}{ {{F}}\times10^3 } \approx {{nraw:4}}\ \text{engines}$$

  There's no such thing as part of an engine, so round up: ${{n}}$ engines, which give $F/W = {{twa:3}}$.

  (Each engine you add brings its own mass, and the workbook counts it. At an engine thrust-to-weight of 120 that changes $m_0$ by under 1% per engine for most designs.)
```

```problem
id: tvc-rod
type: expression
level: 2
vars: {F: [1e6, 8e7], m: [1e5, 5e6], L: [30, 120]}
prompt: |
  Model a vehicle as a uniform rod of mass `m` and length `L`, with its engine gimbaled at the base and its center of gravity at mid-length. Write its control effectiveness $\mu_c = F\,l/I$ for a thrust `F`.
answer: 6 * F / (m * L)
answerTex: \frac{6F}{mL}
hints:
  - A uniform rod turning about its center has $I = mL^2/12$.
  - The lever arm from the gimbal up to the center of gravity is $L/2$.
solution: |
  The lever arm from the gimbal to the center of gravity is half the length, and the rod's moment of inertia about its center is $mL^2/12$, so

  $$\mu_c = \frac{F\,(L/2)}{mL^2/12} = \frac{6F}{mL}$$

  Since $F/m = (F/W)\,g_0$, this is also $6\,(F/W)\,g_0/L$. The mass drops out, so the control authority depends only on the thrust-to-weight and the length, and long vehicles have less of it.
```

```problem
id: tvc-authority-number
level: 1
params:
  m0: {range: [200, 1500], step: 50}
  tw: {range: [1.2, 1.6], step: 0.05}
  L: {range: [40, 120], step: 5}
derived:
  F: tw * m0 * 1000 * g0
  muc: 6 * F / (m0 * 1000 * L)
prompt: |
  A vehicle of ${{m0}}\,\text{t}$, ${{L}}\,\text{m}$ long, lifts off at a thrust-to-weight of ${{tw}}$. Treating it as a uniform rod gimbaled at its base, what's its control effectiveness $\mu_c$, in $\text{s}^{-2}$?
answer: muc
unit: 1/s²
hint: $\mu_c = 6F/(mL)$, and $F/m = (F/W)\,g_0$.
solution: |
  Write the thrust per unit mass as $F/m = (F/W)\,g_0$, and the uniform-rod result needs only the thrust-to-weight and the length:

  $$\mu_c = \frac{6\,(F/W)\,g_0}{L} = \frac{6 \times {{tw}} \times 9.807}{ {{L}} } \approx {{muc:3}}\,\text{s}^{-2}$$

  The mass canceled, so the ${{m0}}\,\text{t}$ never came into it. Compare the answer with the workbook's threshold of 0.5 and with the figure of about 1.2 for a vehicle like Falcon 9.
```

## Your vehicle

The default mission is **10 t to a 400 km orbit**. You can change it (1 t for a small launcher, 25 t for a vehicle in Falcon 9's class), but write down what you chose. The workbook opens on the reference design we've just worked through, and every page keeps your values.

::widget{name="vehicle-workbook"}

::::step[Write the requirement and the budget]
On the **Mission** page, set your payload and the $\Delta v$ you need. The 9.4 km/s we've been using is for an orbit like the Space Station's, flown north-east from Florida, where the Earth's rotation gives a head start of about 0.3 km/s ([Δv budgets](lesson:delta-v-budgets)). A polar orbit gets none of it, and a sun-synchronous one even pays about 0.07 km/s to fly slightly against the rotation ([launch windows](lesson:launch-windows)), so add 0.3 to 0.4 km/s back. Then choose a margin. Early in a real program 5 to 10% on $\Delta v$ is common, because dry mass grows and engines fall short.

::measure{id="payload" label="Payload" unit="t"}
::measure{id="dv-design" label="Design Δv including margin" unit="km/s"}
::::

::::step[Split the Δv between the stages]
On the **Split** page, sweep stage 1's share of the $\Delta v$ from 25% to 60% and watch the liftoff mass. Find the share that makes it smallest, then decide whether you want it. With different $I_{sp}$ in the two stages the best split *isn't* an even one ([staging](lesson:staging)), and a real booster is often given less $\Delta v$ than the optimum, so that it separates lower and slower and is easier to bring back ([booster recovery](lesson:booster-recovery)). Pick your propellant here too. It sets typical $I_{sp}$ values for both stages, which you can adjust on the **Engines** page.

::measure{id="split" label="Stage-1 share of Δv" unit="%"}
::measure{id="dv-stages" label="Stage 1 / stage 2 Δv" unit="km/s"}
::::

:::think
In the reference design the liftoff mass is smallest when stage 1 provides only about a third of the $\Delta v$. Why should the stage with the lower $I_{sp}$ do *less* of the work?

---

Two things pull against each other. Every kilogram the upper stage burns has to be lifted by the lower stage first, so mass up top is expensive, which argues for a small upper stage. But a meter per second costs less propellant in an engine with a higher $v_e$, which argues for giving the work to the better engine. The optimum balances the two, and the stage with the better exhaust velocity takes more of the $\Delta v$. Here the upper stage's vacuum engine, at $345\,\text{s}$, beats the booster's $300\,\text{s}$ averaged over the climb, so the upper stage takes the larger share.

The curve is also flat near its minimum. In the reference design anything from 30% to 40% gives a liftoff mass within about a percent of the best, and that leaves designers room to move the split toward what reuse wants.
:::

::::step[Choose the engines]
On the **Engines** page choose the specific impulse and the engines for each stage. Stage 1's $I_{sp}$ is an average over the climb, between its sea-level and vacuum values. If you did [the engine project](lesson:design-an-engine), use your own engine's thrust and $I_{sp}$, taking a few percent off the ideal $I_{sp}$ for what real engines lose.

Then choose the number of stage-1 engines for a liftoff thrust-to-weight of roughly 1.3 to 1.5, and here there's no settled answer. Many smaller engines let the vehicle survive losing one, and a line building many copies of one engine is cheaper. A few large ones mean fewer things to fail and less plumbing. The workbook warns you if an $I_{sp}$ is more than your propellant can deliver, and if the upper stage's thrust-to-weight at ignition is below 0.5, because a stage that weak spends too long fighting gravity.

::measure{id="isp" label="Isp stage 1 (average) / stage 2 (vacuum)" unit="s"}
::measure{id="engines-1" label="Stage-1 engines: number × sea-level thrust" unit="kN"}
::measure{id="engines-2" label="Stage-2 engines: number × vacuum thrust" unit="kN"}
::::

::::step[Size the propellant and the tanks]{auto="stages-close"}
On the **Tanks** page choose the material, the tank pressure and the diameter. The workbook sizes both stages and reports the propellant, the [[structural-coefficient]] of each stage and the wall thickness the pressure calls for. This step is checked off when both stages close.

Then push on it and watch what moves. Raise the pressure, and the wall and $\varepsilon$ both grow, the penalty of pressure feeding from [pressure vessels](lesson:pressure-vessels). Switch to steel, and the wall gets heavier at the same pressure, since its mass goes as $\rho_w/\sigma_\text{allow}$ and that ratio is about 1.6 times larger for the workbook's steel than for the aluminum-lithium; but steel is tough, cheap and strong when cold ([materials](lesson:materials)). Switch to hydrogen and oxygen on the **Split** page (it resets both $I_{sp}$ values to typical ones for hydrogen), and the $I_{sp}$ rises but the tanks swell, because hydrogen and oxygen in bulk are about a third as dense as kerosene and oxygen. Then check one stage by hand with the problems in this lesson's practice.

::measure{id="propellant" label="Propellant, stage 1 / stage 2" unit="t"}
::measure{id="eps" label="Structural coefficient, stage 1 / stage 2" unit=""}
::measure{id="wall" label="Pressure-sized tank wall" unit="mm"}
::::

::::step[Check the liftoff thrust-to-weight]{auto="liftoff-tw-ok"}
The workbook flags a liftoff thrust-to-weight below 1.2, and here's why the line is there. The net force on the vehicle is the thrust minus the weight, and at $F/W = 1.2$ the weight is $F/1.2$, so the net force is $F - F/1.2 = F/6$. Only a sixth of the thrust accelerates the vehicle. The other five sixths hold it up, and every second spent climbing that slowly is [[gravity-loss]]. And engines fail. Lose one of seven at 1.2 and you're left with $1.2 \times 6/7 = 1.03$, barely above the weight. If you're below 1.2, add engines or thrust, and watch the liftoff mass creep up as the engines add their own mass. This step is checked off when the design closes with $F/W \geq 1.2$.

::measure{id="tw" label="Liftoff thrust-to-weight" unit=""}
::::

::::step[Does the payload close?]{auto="design-closes"}
Now look at the design as a whole. It *closes* when both stages close, the liftoff thrust-to-weight is at least 1.2, the upper stage's is at least 0.5, and both $I_{sp}$ values are ones your propellant can deliver. The **Mission** page also shows the payload this hardware could carry if you spent the whole margin, and the difference from your payload is your payload margin.

Then set your [[payload-fraction|payload fraction]], the payload over the liftoff mass, beside some real ones (Falcon 9's are from [the Falcon 9 case study](lesson:falcon9-case-study)):

| Vehicle | Payload to low orbit | Liftoff mass | Payload fraction |
|---|---|---|---|
| Falcon 9, expendable | 22.8 t | about 571 t | about 4% |
| Saturn V | about 118 t | about 2,970 t | about 4% |
| the reference design | 10 t | 359 t | about 2.8% |

Yours should come out lower than the real vehicles, as the reference design does, because the model is conservative about structure, and Falcon 9's nine engines and its upper-stage $\varepsilon$ of 0.036 are the product of years of refinement.

::measure{id="gross" label="Liftoff mass" unit="t"}
::measure{id="capacity" label="Payload capacity with no margin" unit="t"}
::::

::::step[Check the control authority]{auto="tvc-authority-ok"}
On the **Control** page, read $\mu_c = 6F/(mL)$ at liftoff and the pitch acceleration at full gimbal. The workbook flags $\mu_c < 0.5\,\text{s}^{-2}$ as low authority. For scale, [the TVC lesson](lesson:tvc-control) estimated about 1.2 for a vehicle like Falcon 9 at Max-Q, and 10 for the test rocket, the small single-engine example vehicle of the control lessons. A low $\mu_c$ means larger gimbal angles to hold attitude in a gust, and a slower control loop, pushed down toward the frequencies of propellant slosh and of the vehicle's bending, which have to be kept out of it.

To see the flag, make the vehicle long and thin (hydrogen and oxygen at a 2 m diameter), then lower the stage-1 engine thrust until the liftoff $F/W$ is 1.3 or a little less. The cures are more thrust or a shorter vehicle (a larger diameter). A larger gimbal range won't clear the flag: it raises the pitch acceleration at full gimbal, but $\mu_c$ is the acceleration per radian of gimbal and doesn't change. I should say that this isn't the real check. That one, from the same lesson, is the largest angle of attack the vehicle can hold at Max-Q with the engine at its gimbal limit $\delta_\text{max}$,

$$\alpha_\text{max} = \delta_\text{max}\,\frac{\mu_c}{\mu_\alpha}$$

where $\mu_\alpha$ measures how hard the air tries to turn the vehicle, and it needs aerodynamics that this workbook doesn't model.

::measure{id="muc" label="Control effectiveness μc at liftoff" unit="1/s²"}
::measure{id="gimbal" label="Gimbal limit" unit="°"}
::::

::::step[Defend your design]
Write a one-page design summary, as if for a review board. Give the numbers: payload, design $\Delta v$ and margin, split, propellant, engines, liftoff mass, $\varepsilon$ for each stage, liftoff $F/W$ and $\mu_c$. Then list the three assumptions you lean on hardest and your three biggest risks, and compare what you wrote with the model answer to the review-board problem in this lesson's practice.
::::

```problem
id: design-review
type: self
level: 3
prompt: |
  Summarize your vehicle in a few lines of numbers. Then answer the review board's three questions. (1) Which assumption would hurt most if it turned out to be wrong, and by how much? (2) Where is your margin, and is it enough? (3) What would you test first?
rubric:
  - States a closed design with consistent numbers (Δv split, propellant, ε, liftoff mass, F/W ≥ 1.2, $\mu_c$)
  - Names a high-leverage assumption (upper-stage dry mass, Isp, the 9.4 km/s losses) and estimates its effect, e.g. by moving it in the workbook
  - Locates the margin (Δv margin, payload capacity versus requirement, F/W) and judges it against expected growth
  - Proposes early tests aimed at the biggest risks (engine firing for Isp and thrust, tank proof and buckling tests, structural mass audit)
solution: |
  Here's a sound answer for the reference design. It carries 10 t to 400 km, sized for a design $\Delta v$ of 9.87 km/s (a 5% margin) and split 42/58 between the stages. (That gives stage 1 more than the 34% that makes the liftoff mass smallest, and costs about 2% in liftoff mass.) It burns kerosene and oxygen, with 6 × 850 kN (sea level) averaging 300 s on stage 1 and 1 × 950 kN at 345 s on stage 2. Its liftoff mass is ≈ 359 t, with $\varepsilon_1 \approx 0.056$ and $\varepsilon_2 \approx 0.052$; $F/W = 1.45$; $\mu_c \approx 1.7\,\text{s}^{-2}$; and its payload capacity with no margin is ≈ 12.2 t.

  (1) The upper stage's dry mass hurts most. Every metric ton added there costs a metric ton of payload, one for one, because it rides all the way to orbit, whereas a metric ton added to the booster costs only about 0.1 t. A 30% growth in stage-2 structure (about 1 t) costs about a metric ton of payload. The upper stage's $I_{sp}$ comes next: 5 s less costs about 0.08 km/s, which is about 0.4 t of payload.

  (2) The margin is the 5% on $\Delta v$, and it's worth about 2 t of payload. For a new vehicle that's thin. Dry mass commonly grows by 10 to 20% during development, so 10% would be more comfortable, or else the advertised payload could come down.

  (3) Test first whatever the model assumes most boldly. Fire the engines to measure $I_{sp}$ and thrust. Proof-test a tank section and load it until it buckles, to check the assumption that the walls come to three times the pressure-sized mass. And keep a running audit of the upper stage's mass. A better split for a reusable booster, and the trade between 6 and 9 engines for surviving an engine failure, are good questions for a second round.
```

:::recap
- A design closes when the Δv budget, the propellant, the structure and the engines all agree with one another; getting there is normally a matter of iteration.
- A wall sized for pressure has mass $2pV\rho_w/\sigma$, proportional to the volume it encloses, so dry mass is close to linear in propellant, $m_s = a\,m_p + b$.
- Each stage then solves exactly: $m_p = (R-1)(m_L + b)/(1 - a(R-1))$, a geometric series in the loop gain $a(R-1)$, which fails to close once $a(R-1) \geq 1$.
- Size from the top down, give more of the Δv to the stage with the higher $I_{sp}$, and remember that the curve is flat near the optimum.
- Check liftoff $F/W \geq 1.2$ (gravity loss, engine failure) and the control effectiveness $\mu_c = 6F/(mL) = 6(F/W)g_0/L$.
- Defend the design with numbers: assumptions, margins and the tests that would settle the biggest risks.
:::
