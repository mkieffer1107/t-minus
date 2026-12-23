---
id: nozzle-performance
title: "Nozzle Performance: c*, the Thrust Coefficient and Expansion"
summary: How fast the gas leaves, worked out from the chamber temperature and the pressures, how an engine's performance splits into a number for the chamber and a number for the nozzle, and why sea-level and vacuum engines look so different.
minutes: 95
prereqs:
  - nozzle-flow
  - thrust
  - specific-impulse
exercises:
  - nozzle-flow
  - compressible-flow
  - thrust
  - rocket-equation
  - specific-impulse
objectives:
  - Compute the ideal exhaust velocity from chamber temperature, molar mass, $\gamma$ and pressure ratio
  - Use the characteristic velocity $c^*$ and thrust coefficient $C_F$ to separate chamber and nozzle performance
  - Tell whether a nozzle is underexpanded, overexpanded or ideally expanded, and what that does to its thrust
  - Use the limit set by flow separation, and explain why vacuum nozzles are so large
practice:
  - suppliers-claim
  - diagnose-plume
  - two-bells
  - injector-or-bell
  - lightest-hover
  - bigger-bell-or-not
  - test-the-vacuum-engine
terms:
  - characteristic-velocity
  - thrust-coefficient
  - expansion-ratio
  - overexpanded-nozzle
  - underexpanded-nozzle
  - chamber-pressure
  - flow-separation
notes: "v_e ∝ sqrt(T_c / M) is the headline: hot and light. Isp = c* C_F / g0. Merlin 1D (ε≈16) vs MVac
  (ε≈165). Ideal-gas, frozen γ = 1.2 model of a Merlin-like chamber (97 bar, 3,500 K, 22 g/mol) gives
  c* ≈ 1,770 m/s, ideal Isp 325 s vac / 295 s SL at ε = 16 and 359 s at ε = 165; real engines reach about
  96–97% of these. Separation criterion stated as an empirical range (p_e below ~25–40% of p_a); widget uses
  0.35. Widget expansion-altitude (new): ε and altitude sliders, C_F vs altitude, schematic plume."
---

The Falcon 9 flies two versions of one engine. Nine Merlin 1Ds push the first stage, and a single Merlin Vacuum pushes the second. The two share essentially the same combustion chamber, the same turbopump and the same propellants. Yet if you run both in a vacuum, the first-stage engine has a [[specific-impulse]] of $311\,\text{s}$ and the vacuum engine has $348\,\text{s}$.

You can see where the difference comes from just by looking at them. The vacuum engine's nozzle bell is taller than a person and dwarfs the rest of the engine. With the same chamber feeding both, the extra 37 seconds must come almost entirely from that bell.

So why not put the big bell on the first-stage engines as well? Because at sea level it wouldn't work. The flow would break away from the wall partway down the bell, and it could tear the nozzle apart.

Both facts are hiding in the thrust equation, $F = \dot m\,v_\text{exit} + (p_e - p_a)\,A_e$. When we wrote it down in [where thrust comes from](lesson:thrust) we had to take the exit speed $v_\text{exit}$ and the exit pressure $p_e$ as given. Now we can calculate them.

## The exhaust velocity

In [compressible flow](lesson:compressible-flow) we followed a kilogram of gas through a nozzle and watched it trade temperature for speed. With no heat added and no work done, the total $c_pT + v^2/2$ stays fixed along the way, so gas that starts at rest at temperature $T_0$ and has cooled to $T$ is moving at

$$v = \sqrt{2c_p(T_0 - T)}$$

For an engine, the gas starts in the chamber at $T_c$, and the speed we care about is the one at the exit, where it has cooled to $T_e$. Square the equation and pull $T_c$ out in front:

$$v_\text{exit}^2 = 2c_p(T_c - T_e) = 2c_pT_c\left(1 - \frac{T_e}{T_c}\right)$$

I've written it that way because the two pieces belong to two different parts of the engine. $2c_pT_c$ is the most the gas could ever give, if it cooled all the way to absolute zero, and it's fixed in the chamber. The bracket is the fraction of that which the gas really hands over, and it depends on how far the gas cools on its way out.

That's a true statement and not yet a useful one, because nobody specifies a nozzle by its exit temperature. What a nozzle sets is pressure. The gas goes in at the [[chamber-pressure]] $p_c$, and the shape of the bell decides what pressure $p_e$ it has fallen to by the exit. So we want the bracket in terms of pressures, and while we're at it we want $c_p$ in terms of things we know about the gas.

:::think
Write $c_p = \dfrac{\gamma}{\gamma-1}R$, where $R = R_u/\mathcal{M}$ belongs to this exhaust, and use the isentropic relation $T/T_0 = (p/p_0)^{(\gamma-1)/\gamma}$. What's the exit speed in terms of the chamber temperature, $R$, $\gamma$ and the two pressures?

```formula
lhs: v_\text{exit}
answer: sqrt(2 * g / (g - 1) * R * Tc * (1 - (pe / pc)^((g - 1) / g)))
vars: [g, R, Tc, pe, pc]
symbols: {g: \gamma, Tc: T_c, pe: p_e, pc: p_c}
catch:
  - answer: sqrt(2 * g / (g - 1) * R * Tc * (1 - pe / pc))
    say: You've put the pressure ratio where the temperature ratio goes. The temperature falls much less than the pressure does.
  - answer: 2 * g / (g - 1) * R * Tc * (1 - (pe / pc)^((g - 1) / g))
    say: That's the square of the speed.
  - answer: sqrt(g / (g - 1) * R * Tc * (1 - (pe / pc)^((g - 1) / g)))
    say: A factor of 2 went missing. The kinetic energy is half of v squared.
```

---

The gas in the chamber is nearly at rest, so the chamber values are the stagnation values: $T_0 = T_c$ and $p_0 = p_c$. The expansion through an ideal nozzle is isentropic, and in an isentropic expansion the [temperature follows the pressure](lesson:thermo-processes), which at the exit says $T_e/T_c = (p_e/p_c)^{(\gamma-1)/\gamma}$. Put that into the bracket, put the expression for $c_p$ in front with $R$ written out as $R_u/\mathcal{M}$, and take the square root:

$$v_\text{exit} = \sqrt{2c_p T_c\left(1 - \frac{T_e}{T_c}\right)} = \sqrt{\frac{2\gamma}{\gamma - 1}\,\frac{R_u T_c}{\mathcal{M}}\left[1 - \left(\frac{p_e}{p_c}\right)^{\frac{\gamma-1}{\gamma}}\right]}$$
:::

:::key[Ideal exhaust velocity]
$$v_\text{exit} = \sqrt{\frac{2\gamma}{\gamma - 1}\,\frac{R_u T_c}{\mathcal{M}}\left[1 - \left(\frac{p_e}{p_c}\right)^{\frac{\gamma-1}{\gamma}}\right]}$$
:::

Let's try it on the kerosene chamber we've been carrying along since the compressible-flow lesson.

| Chamber pressure $p_c$ | Chamber temperature $T_c$ | Molar mass $\mathcal{M}$ | $\gamma$ | Exit pressure $p_e$ |
|:--:|:--:|:--:|:--:|:--:|
| 97 bar | 3,500 K | 22 g/mol | 1.2 | 0.66 bar |

The exit pressure is the one we found there for gas leaving at Mach 3.6, which takes an exit 16 times the area of the throat. With $\gamma = 1.2$ the factor $2\gamma/(\gamma-1)$ is 12 and the exponent $(\gamma-1)/\gamma$ is $1/6$. The specific gas constant is $R = R_u/\mathcal{M} = 8{,}314.5/22 = 378\,\text{J/(kg·K)}$. The pressure ratio is $0.66/97 = 0.0068$, and its sixth root is 0.4353, so the bracket is $1 - 0.4353 = 0.5647$. Then

$$v_\text{exit} = \sqrt{12 \times 378 \times 3{,}500 \times 0.5647} \approx 2{,}990\,\text{m/s}$$

which is the 2,990 m/s we got in that lesson by going through the Mach number. This time it came straight from a temperature, a molar mass and two pressures.

There are three things in that square root worth knowing about engines, and I'll take them one factor at a time.

The first is $\sqrt{T_c/\mathcal{M}}$, and it's the main result of the lesson: the exhaust is fastest when the gas is **hot and light**. There isn't much room to make it hotter, because the combustion temperature is limited by chemistry. The molar mass is where the room is, and it's where hydrogen has its advantage. The exhaust of a hydrogen and oxygen engine, rich in $\text{H}_2$ and $\text{H}_2\text{O}$, has $\mathcal{M} \approx 12$ to $14\,\text{g/mol}$, against about 22 for kerosene and oxygen. At similar temperatures that's worth roughly 30% more exhaust velocity, and it accounts for most of the gap in $I_{sp}$ in [the propellant table](lesson:specific-impulse), between the RS-25 or RL10 and the kerosene engines.

The second is the bracket, which is the nozzle's contribution. It gets closer to 1 as $p_e/p_c$ goes to zero, which is to say as the nozzle expands the gas further. But it gets there slowly. With $\gamma = 1.2$ the exponent is only $1/6$, so even a pressure ratio of 1,000 leaves the bracket at 0.68. Our nozzle, with a ratio near 150, had 0.565.

The third is what the chamber pressure does, and it's less than you might guess. $p_c$ appears only inside the *ratio* $p_e/p_c$. A chamber at higher pressure doesn't by itself make the gas any faster. What it does is let a nozzle of practical size reach a bigger pressure ratio, and we'll see at the end of the lesson how much that matters at sea level.

```problem
id: ideal-exhaust-velocity
level: 2
cases:
  - {prop: kerolox, Tc: 3500, mm: 22}
  - {prop: methalox, Tc: 3650, mm: 22}
  - {prop: hydrolox, Tc: 3300, mm: 13}
params:
  pc: {range: [60, 300], step: 10}
  pe: {range: [5, 100], step: 5}
derived:
  R: 8314.5 / mm
  pr: pe / (100 * pc)
  br: 1 - pr ^ (1/6)
  v: sqrt(12 * R * Tc * br)
prompt: |
  A {{prop}} engine has $T_c = {{Tc}}\,\text{K}$ and exhaust molar mass ${{mm}}\,\text{g/mol}$, with $\gamma = 1.2$. Its chamber pressure is ${{pc}}\,\text{bar}$ and the nozzle expands the gas to ${{pe}}\,\text{kPa}$. What is the ideal exit velocity?
answer: v
unit: m/s
hints:
  - With $\gamma = 1.2$, $2\gamma/(\gamma - 1) = 12$ and $(\gamma - 1)/\gamma = 1/6$.
  - The two pressures are in different units. Put them in the same one before you take the ratio ($1\,\text{bar} = 100\,\text{kPa}$).
solution: |
  Start with the pressure ratio, with both pressures in kilopascals: $p_e/p_c = {{pe}}/({{pc}} \times 100) = {{pr}}$. The exponent is $1/6$, so the bracket is $1 - ({{pr}})^{1/6} \approx {{br:4}}$.

  Next we need the specific gas constant of this exhaust, $R = 8{,}314.5/{{mm}} = {{R:4}}\,\text{J/(kg·K)}$.

  With $2\gamma/(\gamma-1) = 12$, everything goes under the square root:

  $$v_\text{exit} = \sqrt{12 \times {{R:4}} \times {{Tc}} \times {{br:4}}} \approx {{v:4}}\,\text{m/s}$$
```

```problem
id: exhaust-velocity-symbolic
type: expression
level: 1
vars: {g: [1.15, 1.4], R: [250, 700], T: [2500, 3700], pr: [0.001, 0.05]}
symbols: {g: \gamma, T: T_c, pr: '\frac{p_e}{p_c}'}
lhs: v_\text{exit}
prompt: |
  Write the ideal exit velocity of a nozzle in terms of $\gamma$, the specific gas constant $R$, the chamber temperature $T_c$ and the pressure ratio $p_e/p_c$.
catch:
  - {answer: sqrt(2 * g / (g - 1) * R * T * (1 - pr)), say: "That's the pressure ratio where the temperature ratio should be."}
answer: sqrt(2 * g / (g - 1) * R * T * (1 - pr^((g - 1) / g)))
answerTex: \sqrt{\frac{2\gamma}{\gamma-1} R T_c \left[1 - (p_e/p_c)^{(\gamma-1)/\gamma}\right]}
solution: |
  The energy equation says the gas's speed comes from its cooling, $v^2/2 = c_p(T_c - T_e)$, and for an ideal gas $c_p = \gamma R/(\gamma-1)$. The isentropic relation turns the temperature ratio into a pressure ratio, $T_e/T_c = (p_e/p_c)^{(\gamma-1)/\gamma}$. Put the two together and we get

  $$v_\text{exit} = \sqrt{\frac{2\gamma}{\gamma-1} R T_c\left[1 - \left(\frac{p_e}{p_c}\right)^{\frac{\gamma-1}{\gamma}}\right]}$$
```

```problem
id: suppliers-claim
level: 2
cases:
  - {k: 0.93, verdict: "That's believable, and a little modest. A good engine gets about 96%."}
  - {k: 0.965, verdict: "That's about what the best engines manage, so it's a strong claim and a possible one. I'd ask to see the test data."}
  - {k: 1.03, verdict: "Nobody can have that. It asks for more than the gas has to give through this nozzle, so either the claim or one of the other numbers in the brochure is wrong."}
  - {k: 1.06, verdict: "Nobody can have that. It asks for more than the gas has to give through this nozzle, so either the claim or one of the other numbers in the brochure is wrong."}
params:
  gas: {choice: [1, 2, 3]}
  pc: {range: [80, 250], step: 10}
derived:
  Tc: if(gas == 1, 3500, if(gas == 2, 3600, 3300))
  mm: if(gas == 1, 22, if(gas == 2, 21.5, 13))
  R: 8314.5 / mm
  pr: 101.3 / (100 * pc)
  six: pr ^ (1/6)
  br: 1 - six
  v: sqrt(12 * R * Tc * br)
  claim: round(k * v / g0)
  vc: claim * g0
  pct: 100 * vc / v
prompt: |
  This one is half done, and you finish it.

  A brochure offers you an engine with a chamber at ${{pc}}\,\text{bar}$. The gas in it is at ${{Tc}}\,\text{K}$, with a molar mass of ${{mm}}\,\text{g/mol}$ and $\gamma = 1.2$. The nozzle is sized so that the exhaust leaves at exactly sea-level pressure, $101.3\,\text{kPa}$, and the brochure promises a specific impulse of ${{claim}}\,\text{s}$ at sea level.

  **First,** turn the promise into a speed. With $p_e = p_a$ the pressure term in $F = \dot m\,v_\text{exit} + (p_e - p_a)A_e$ is zero, so here $I_{sp}\,g_0$ is the speed of the gas itself:

  $${{claim}} \times 9.807 \approx {{vc}}\,\text{m/s}$$

  **Second,** get the gas ready. $R = 8{,}314.5/{{mm}} = {{R}}\,\text{J/(kg·K)}$, and the pressure ratio is $p_e/p_c = 101.3/({{pc}} \times 100) = {{pr:4}}$.

  **Third,** find what a perfect nozzle would give this gas. What percentage of that is the brochure promising?
answer: pct
unit: "%"
tolerance: 0.01
hints:
  - With $\gamma = 1.2$ the exponent $(\gamma-1)/\gamma$ is $1/6$ and $2\gamma/(\gamma-1)$ is 12.
solution: |
  The sixth root of the pressure ratio is ${{pr:4}}^{1/6} \approx {{six:4}}$, so the bracket is ${{br:4}}$, and the ideal exit speed is

  $$v_\text{exit} = \sqrt{12 \times {{R}} \times {{Tc}} \times {{br:4}}} \approx {{v}}\,\text{m/s}$$

  The promise comes to

  $$\frac{ {{vc}} }{ {{v}} } \approx {{pct:3}}\,\%$$

  of that. {{verdict}}
```

## A number for the chamber: c*

Suppose an engine on the test stand comes in a few percent under the specific impulse it was designed for. Something is wrong, but where? The injector might be mixing the propellants badly, so that some of them leave unburned. Or the chamber might be fine and the nozzle might be wasting what it's given. The specific impulse on its own can't say, because it lumps the whole engine into one figure.

So engineers split it into two numbers, one that only the chamber can change and one that only the nozzle can. Each is built from quantities the stand measures directly.

Start with the chamber, and think about what it does as seen from outside. Propellant goes in at $\dot m$ kilograms per second, and the hot gas it turns into has to get out through a throat of area $A_t$. To push that flow through that hole takes pressure, and the hotter and lighter the gas, the more pressure it takes. So the pressure a chamber holds for each kilogram per second it's fed tells us how good the gas is that it's making. Multiply by the throat area, so that the answer doesn't depend on how big the engine is, and we have the [[characteristic-velocity]]:

$$c^* = \frac{p_c A_t}{\dot m}$$

Its units are $\text{Pa·m}^2/(\text{kg/s}) = \text{N·s/kg} = \text{m/s}$, the units of a speed, and that's where the name comes from. It isn't the speed of the gas at the throat or at the exit, though.

What should it come out to? In [the de Laval nozzle](lesson:nozzle-flow) we found how much gas a [[choked-flow|choked]] throat passes,

$$\dot m = \Gamma\,\frac{p_c A_t}{\sqrt{R\,T_c}}, \qquad \Gamma = \sqrt{\gamma}\left(\frac{2}{\gamma+1}\right)^{\frac{\gamma+1}{2(\gamma-1)}}$$

where $\Gamma$ is a number that depends only on $\gamma$ (0.649 for $\gamma = 1.2$).

:::think
Use that to find what $c^*$ ought to be for a chamber where everything burns as it should. When you have it, look for anything in it that belongs to the nozzle.

```formula
lhs: c^*
answer: sqrt(R * Tc) / Gam
vars: [R, Tc, Gam]
symbols: {Tc: T_c, Gam: \Gamma}
catch:
  - answer: Gam / sqrt(R * Tc)
    say: That's one over it. Check the units, since it should be a speed.
  - answer: Gam * sqrt(R * Tc)
    say: Look again at which side the Γ ends up on when you divide by the mass flow.
```

---

Rearrange the choked flow for $p_c A_t/\dot m$, which is exactly our definition, and the ideal value is

$$c^* = \frac{\sqrt{R T_c}}{\Gamma}$$
:::

Look at what's in it: the temperature of the hot gas, its molar mass (inside $R$) and its $\gamma$. Nothing downstream of the throat appears at all. You could saw the bell off and $c^*$ wouldn't change, which is what we wanted from a number that's meant to grade the chamber alone.

For our kerosene chamber, $\sqrt{RT_c} = \sqrt{378 \times 3{,}500} = 1{,}150\,\text{m/s}$, and dividing by 0.649 gives $c^* \approx 1{,}770\,\text{m/s}$. Typical values are about $1{,}800\,\text{m/s}$ for kerosene and oxygen and $2{,}200$ to $2{,}400\,\text{m/s}$ for hydrogen and oxygen.

```problem
id: cstar-test-stand
level: 1
params:
  pc: {range: [40, 250], step: 5}
  Dt: {range: [0.08, 0.4], step: 0.01}
  cs: {range: [1650, 2300], step: 10}
derived:
  At: pi * Dt^2 / 4
  mdot: round(pc * 1e5 * At / cs)
  csm: pc * 1e5 * At / mdot
prompt: |
  On a test stand an engine with a ${{Dt}}\,\text{m}$ throat runs at a chamber pressure of ${{pc}}\,\text{bar}$ while its flow meters read ${{mdot}}\,\text{kg/s}$. What characteristic velocity does it achieve?
answer: csm
unit: m/s
hint: $c^* = p_c A_t/\dot m$, with the pressure in pascals.
solution: |
  We need the throat area first, from its diameter:

  $$A_t = \frac{\pi \times {{Dt}}^2}{4} = {{At:5}}\,\text{m}^2$$

  Then $c^*$ is the chamber pressure times that area, divided by the flow. The pressure has to be in pascals, and $1\,\text{bar} = 10^5\,\text{Pa}$:

  $$c^* = \frac{p_c A_t}{\dot m} = \frac{ {{pc}} \times 10^5 \times {{At:5}} }{ {{mdot}} } \approx {{csm:4}}\,\text{m/s}$$

  Set this beside the theoretical $c^*$ for the propellants and you can see how complete the combustion is.
```

## A number for the nozzle: $C_F$

Now the nozzle. The chamber hands it gas at pressure $p_c$ through a throat of area $A_t$, and the product $p_c A_t$ is a force: the chamber pressure pushing on a patch the size of the throat. That's the natural yardstick for the thrust. The [[thrust-coefficient]] is how many times that force the engine really delivers:

$$C_F = \frac{F}{p_c A_t}$$

To see what it depends on, take the thrust equation, $F = \dot m\,v_\text{exit} + (p_e - p_a)A_e$, and divide every term by $p_c A_t$:

$$C_F = \frac{\dot m}{p_c A_t}\,v_\text{exit} + \frac{(p_e - p_a)}{p_c}\,\frac{A_e}{A_t}$$

In the first term, $\dot m/(p_c A_t)$ is just $1/c^*$, straight from the definition of $c^*$. In the second, $A_e/A_t$ is how many times bigger the exit is than the throat. That ratio is called the [[expansion-ratio]] and written $\varepsilon$. So

$$C_F = \frac{v_\text{exit}}{c^*} + \frac{(p_e - p_a)}{p_c}\,\varepsilon$$

Now put in the ideal values of both speeds. We have $v_\text{exit}$ from the first section, where $R_u T_c/\mathcal{M}$ is $RT_c$, and $c^* = \sqrt{RT_c}/\Gamma$ from the last one. Divide one by the other and the $\sqrt{RT_c}$ in each cancels, leaving a $\Gamma$ out in front:

$$C_F = \frac{v_\text{exit}}{c^*} + \frac{(p_e - p_a)}{p_c}\,\varepsilon = \Gamma\sqrt{\frac{2\gamma}{\gamma-1}\left[1 - \left(\frac{p_e}{p_c}\right)^{\frac{\gamma-1}{\gamma}}\right]} + \left(\frac{p_e}{p_c} - \frac{p_a}{p_c}\right)\varepsilon$$

With $\sqrt{RT_c}$ went every trace of the chamber temperature and the propellant. What's left on the right is set by $\gamma$, by the expansion ratio $\varepsilon$ and by the outside pressure as a fraction of the chamber's, $p_a/p_c$. (The ratio $p_e/p_c$ isn't a separate choice. The [[area-mach-relation|area–Mach relation]] fixes the exit Mach number once you've picked $\varepsilon$, and the Mach number fixes $p_e/p_c$.) So $C_F$ grades the nozzle and its surroundings, and doesn't care what was burned upstream.

Try it on our nozzle with $\varepsilon = 16$. The bracket was 0.565, so the first term is $0.649 \times \sqrt{12 \times 0.565} = 0.649 \times 2.60 = 1.69$. In vacuum $p_a = 0$, and the pressure term is $0.0068 \times 16 = 0.11$, for a total of $C_F \approx 1.80$. At sea level we have to take off $(p_a/p_c)\,\varepsilon = (1.013/97) \times 16 = 0.17$, which leaves 1.63. Across real engines $C_F$ runs from about 1.3 to 2.0.

One limiting case shows what the bell is for. Cut the nozzle off at the throat, so that $\varepsilon = 1$ and the gas leaves at Mach 1 and 56% of the chamber pressure. For $\gamma = 1.2$ in vacuum the formula gives $C_F \approx 1.24$. That's a little surprising: even a bare hole delivers more than $p_c A_t$. The reason is in the converging section just ahead of the throat. Its walls face forward, toward the chamber, and the gas pushes on them the wrong way, but by the time the gas reaches them it has sped up and its pressure has already fallen below $p_c$. So those walls cancel less of the push on the chamber's forward end than they would at full pressure.

The diverging bell then raises $C_F$ from 1.24 to about 1.80 at $\varepsilon = 16$ and 1.98 at $\varepsilon = 165$. It does that by letting the gas go on expanding and speeding up while it's still pressing on a wall that can take the push.

```problem
id: cf-at-altitude
level: 2
params:
  cfv: {range: [1.75, 1.95], step: 0.01}
  eps: {range: [10, 40], step: 1}
  pc: {range: [70, 250], step: 10}
  pa: {range: [10, 101], step: 1}
derived:
  cf: cfv - eps * pa / (100 * pc)
  loss: 100 * (cfv - cf) / cfv
prompt: |
  A nozzle with expansion ratio ${{eps}}$ has a vacuum thrust coefficient of ${{cfv}}$ at a chamber pressure of ${{pc}}\,\text{bar}$. What is its thrust coefficient where the ambient pressure is ${{pa}}\,\text{kPa}$ (assuming the nozzle still flows full)?
answer: cf
tolerance: 0.01
hints:
  - Ambient pressure enters $C_F$ only through the term $-(p_a/p_c)\,\varepsilon$.
  - Convert $p_c$ to kPa ($1\,\text{bar} = 100\,\text{kPa}$).
solution: |
  The gas inside the nozzle doesn't know what the pressure outside is, so the only thing that changes is the ambient term. Take it off the vacuum value, with both pressures in kilopascals:

  $$C_F = C_{F,\text{vac}} - \frac{p_a}{p_c}\,\varepsilon = {{cfv}} - \frac{ {{pa}} }{ {{pc}} \times 100} \times {{eps}} = {{cf:4}}$$

  That's about ${{loss:.1f}}\,\%$ below the vacuum value. It's the thrust lesson's $F = F_\text{vac} - p_a A_e$ again, written per unit of $p_c A_t$.
```

## Putting the two together

We now have a number for each half of the engine, and they combine into the exhaust velocity in one line. In the thrust lesson we defined the [[effective-exhaust-velocity]] $v_e$ as the thrust per unit of mass flow, so that $F = \dot m\,v_e$. The definition of $C_F$ says $F = C_F\,p_c A_t$, and the definition of $c^*$ says $p_c A_t = c^*\,\dot m$, so the thrust is also $F = C_F\,c^*\,\dot m$. Set the two expressions for $F$ equal and cancel $\dot m$, and we get $v_e = c^*C_F$.

:::key[Dividing an engine in two]
$$F = C_F\,p_c A_t, \qquad v_e = c^*\,C_F, \qquad I_{sp} = \frac{c^*\,C_F}{g_0}$$

$c^*$ measures the chamber (propellants and combustion), and $C_F$ measures the nozzle (expansion and ambient pressure).
:::

:::example[Merlin and Merlin Vacuum]
Our ideal Merlin-like chamber has $c^* = \sqrt{378 \times 3{,}500}/0.649 \approx 1{,}770\,\text{m/s}$. With $\gamma = 1.2$, the ideal thrust coefficients are about 1.80 in vacuum and 1.63 at sea level for $\varepsilon = 16$, and 1.98 in vacuum for $\varepsilon = 165$. Find the ideal specific impulses and compare them with the published 311 s (vacuum) and 282 s (sea level) for the Merlin 1D and 348 s for the Merlin Vacuum.

---

Before calculating, what should we expect? Our model has perfect combustion and a perfect nozzle, and a real engine has neither, so the ideal figures ought to come out a few percent above the published ones. Each one is $I_{sp} = c^*C_F/g_0$. Rounding the numbers above to three figures moves the last digit of the answers, so I'll carry one more in each: $c^* = 1{,}773\,\text{m/s}$, and $C_F = 1.797$, $1.630$ and $1.983$.

**Merlin 1D, vacuum.** $I_{sp} = 1{,}773 \times 1.797/9.807 \approx 325\,\text{s}$. The published figure, $311\,\text{s}$, is about 96% of that.

**Merlin 1D, sea level.** $1{,}773 \times 1.630/9.807 \approx 295\,\text{s}$. The published 282 s is again about 96%.

**Merlin Vacuum.** $1{,}773 \times 1.983/9.807 \approx 359\,\text{s}$. The published 348 s is about 97%.

So the real engines fall 3 to 4% short of the ideal figures, about as we expected, and that gap is the loss of a real engine. Incomplete combustion lowers $c^*$. Friction, heat loss and the changing chemistry of the gas as it cools lower $C_F$.

What the model gets right is the *difference* between the engines, and that's the opening puzzle answered. The larger bell adds about 34 s in the ideal model and 37 s in reality, and all of it comes through $C_F$, with $c^*$ unchanged. The drawing below puts the two nozzles side by side at the same scale. (I should say that the chamber values here are illustrative, and the published engine figures are themselves approximate.)
:::

::figure[One chamber, two nozzles, drawn at the same scale for the illustrative kerosene chamber with a 0.26 m throat. The chamber fixes $c^*$ for both, and the larger bell raises only $C_F$.]{src="figures/nozzle-performance-bells.svg" alt="Two engines drawn to the same scale with the same combustion chamber and a 0.26 meter throat. The upper one has an expansion ratio of 16 and an exit about 1 meter across; the lower one has an expansion ratio of 165 and an exit about 3.3 meters across. The chamber sets the characteristic velocity, about 1,770 m/s, for both; the nozzle sets the thrust coefficient, 1.80 against 1.98 in vacuum in the ideal model."}

:::rule[$c^*$ and $C_F$ on the test stand]
- The **$c^*$ efficiency** is the measured $p_c A_t/\dot m$ divided by the theoretical value. It's the standard check on injectors and combustion, and good engines reach about 95 to 99%.
- **$C_F$** is checked against theory for the nozzle, and the losses are usually a few percent.
- To raise $I_{sp}$ there are two routes. Better chemistry raises $c^*$, and a larger expansion ratio raises $C_F$ where the surrounding air permits it.
:::

```problem
id: isp-from-cstar
level: 1
quick: true
params:
  cs: {range: [1500, 2400], step: 10}
  cf: {range: [1.4, 2.0], step: 0.01}
derived:
  ve: cs * cf
  isp: ve / g0
prompts:
  - |
    An engine has a characteristic velocity of ${{cs}}\,\text{m/s}$ and a thrust coefficient of ${{cf}}$. What is its specific impulse?
  - |
    Find $I_{sp}$ for $c^* = {{cs}}\,\text{m/s}$ and $C_F = {{cf}}$.
answer: isp
unit: s
hint: $v_e = c^* C_F$, and then you divide by $g_0$.
solution: |
  The product $c^*C_F$ is the effective exhaust velocity, and dividing it by $g_0$ turns it into seconds:

  $$I_{sp} = \frac{c^* C_F}{g_0} = \frac{ {{cs}} \times {{cf}} }{9.80665} = {{isp:4}}\,\text{s}$$
```

```problem
id: injector-or-bell
level: 3
params:
  csp: {range: [1740, 1800], step: 10}
  cfp: {range: [1.58, 1.66], step: 0.01}
  ec: {choice: [0.93, 0.95, 0.97, 0.99]}
  ef: {choice: [0.93, 0.95, 0.97, 0.99]}
  pc: {range: [80, 120], step: 5}
  Dt: {range: [0.2, 0.28], step: 0.01}
require: abs(ec - ef) > 0.015
derived:
  At: pi * Dt^2 / 4
  pA: pc * 100 * At
  md: round(pc * 1e5 * At / (csp * ec), 1)
  F: round(cfp * ef * pA, 1)
  csm: pc * 1e5 * At / md
  cfm: F / pA
  im: 1000 * F / (md * g0)
  ip: csp * cfp / g0
  i1: csp * cfm / g0
  i2: csm * cfp / g0
  diff: i1 - i2
prompt: |
  A new engine has been run at sea level, and its specific impulse came in low.

  | | Predicted | Measured |
  |:--|:--:|:--:|
  | Specific impulse | ${{ip:.1f}}\,\text{s}$ | ${{im:.1f}}\,\text{s}$ |
  | Characteristic velocity | ${{csp}}\,\text{m/s}$ | |
  | Thrust coefficient | ${{cfp:.2f}}$ | |
  | Chamber pressure | | ${{pc}}\,\text{bar}$ |
  | Throat diameter | | ${{Dt:.2f}}\,\text{m}$ |
  | Propellant flow | | ${{md:.1f}}\,\text{kg/s}$ |
  | Thrust | | ${{F:.1f}}\,\text{kN}$ |

  The predictions are what this design gives when everything is made properly. There's money for one repair, a new injector or a new bell, and either would bring its own part of the engine up to the prediction. Afterward the engine would run at the same chamber pressure as now.

  Which would you buy? Answer with how many more seconds of specific impulse the injector would leave you with than the bell would, negative if the bell is the better buy.
answer: diff
unit: s
abs: 1.4
hints:
  - The readings are enough to give the engine as built a number for its chamber and a number for its nozzle.
  - A new injector raises one of the two numbers and leaves the other where it is.
solution: |
  The specific impulse is $c^*C_F/g_0$, and the injector can only change the first factor while the bell can only change the second. So find out what each one is now. The throat area is $\pi \times {{Dt:.2f}}^2/4 = {{At:4}}\,\text{m}^2$, and

  $$c^* = \frac{p_c A_t}{\dot m} = \frac{ {{pc}} \times 10^5 \times {{At:4}} }{ {{md:.1f}} } \approx {{csm:4}}\,\text{m/s}, \qquad C_F = \frac{F}{p_c A_t} = \frac{ {{F:.1f}} \times 1{,}000 }{ {{pc}} \times 10^5 \times {{At:4}} } \approx {{cfm:4}}$$

  A new injector brings $c^*$ up to ${{csp}}$ and leaves the nozzle as it is:

  $$I_{sp} = \frac{ {{csp}} \times {{cfm:4}} }{9.807} \approx {{i1:.1f}}\,\text{s}$$

  A new bell brings $C_F$ up to ${{cfp:.2f}}$ and leaves the chamber as it is:

  $$I_{sp} = \frac{ {{csm:4}} \times {{cfp:.2f}} }{9.807} \approx {{i2:.1f}}\,\text{s}$$

  The difference is ${{diff:.1f}}\,\text{s}$, so with a plus sign I'd buy the injector and with a minus sign the bell. Without the chamber pressure and the throat you couldn't have said. The thrust and the flow alone only tell you that the engine is low.
```

## Matching the nozzle to the air

"Where the surrounding air permits it" needs explaining. How big should the exit be?

Let's find out by making the bell slightly longer and seeing what happens to the thrust. The added length is a thin slice of nozzle that widens the exit by $dA_e$. The gas expands a little further in it, so $v_\text{exit}$ goes up by some $dv_\text{exit}$ and $p_e$ changes by some $dp_e$, which is negative. Those two changes aren't independent, and we know the connection from the compressible-flow lesson. It's Euler's equation along a streamline,

$$\rho\,v\,dv = -dp$$

which says that a drop in pressure is what pushes the gas faster. Multiply both sides by the area of the nozzle at the exit, $A_e$. On the left, $\rho v A_e$ is the mass flow $\dot m$, so for our slice

$$\dot m\,dv_\text{exit} = -A_e\,dp_e$$

:::think
Use this momentum balance on the slice, $\dot m\,dv_\text{exit} = -A_e\,dp_e$, to find $dF$ from $F = \dot m v_\text{exit} + (p_e - p_a)A_e$. Then say when extending the nozzle stops helping.

```formula
lhs: dF
answer: (pe - pa) * dAe
vars: [pe, pa, dAe]
symbols: {pe: p_e, pa: p_a, dAe: dA_e}
catch:
  - answer: pe * dAe
    say: That's right in a vacuum. What pushes on the other side of the new ring of wall?
```

---

The throat is choked, so $\dot m$ doesn't change when we add to the bell, and neither does the pressure of the air outside, $p_a$. Three things in the thrust equation do change: $v_\text{exit}$, $p_e$ and $A_e$. Taking the small change of each term, with the product rule on $(p_e - p_a)A_e$,

$$dF = \dot m\,dv_\text{exit} + A_e\,dp_e + (p_e - p_a)\,dA_e = (p_e - p_a)\,dA_e$$

The first two terms cancel, by the slice's momentum balance. What the momentum thrust gains from the faster gas is exactly what the pressure on the old exit area loses.

What survives is the new ring of wall, of area $dA_e$. The gas presses on it with $p_e$ from the inside and the air presses on it with $p_a$ from the outside. While $p_e > p_a$ the ring is pushed forward on balance and extending the nozzle adds thrust. Once $p_e < p_a$ the air wins, and each further ring takes thrust away. So the thrust is greatest when the exhaust leaves at exactly the ambient pressure, $p_e = p_a$.
:::

That optimum divides the way a nozzle can run into three regimes. The drawing shows one nozzle in all three.

::figure[The same nozzle in three surroundings. Below ambient pressure the air squeezes the jet into a chain of shock diamonds. At ambient pressure the jet leaves as a straight column. Above it the jet goes on expanding after it leaves.]{src="figures/nozzle-performance-plumes.svg" alt="The same nozzle in three conditions. Overexpanded, with exit pressure below ambient, near the ground: the surrounding air squeezes the jet, which narrows and re-expands in a chain of bright shock diamonds. Ideally expanded, with exit pressure equal to ambient: the jet leaves as a straight column. Underexpanded, with exit pressure above ambient, high up or in vacuum: the jet keeps expanding after it leaves and the plume spreads wide."}

- **Ideally expanded**, $p_e = p_a$. The thrust is the most this engine can make at this ambient pressure, and the plume leaves as a straight column.
- **[[underexpanded-nozzle|Underexpanded]]**, $p_e > p_a$. The nozzle is too short for its surroundings. The gas still has expanding to do when it leaves, so it does it outside, and the plume spreads outward. Every engine is underexpanded in vacuum, which is why a launch seen at dusk shows a very wide, glowing plume once the rocket is high up.
- **[[overexpanded-nozzle|Overexpanded]]**, $p_e < p_a$. The nozzle is too long. The surrounding air squeezes the jet, which narrows and re-expands through a chain of shocks. Those are the bright "shock diamonds" you see behind an engine near the ground. The thrust is lower than ideal, but only modestly, and that's why the Merlin 1D accepts a 0.66 bar exit pressure at sea level. It gets the loss back as it climbs.

A nozzle is a fixed shape and the air thins all the way up, so an engine can be ideally expanded at one altitude only. In the figure below you can set the expansion ratio and the altitude and watch what happens to $C_F$ and to the plume.

::widget{name="expansion-altitude"}

```problem
id: two-bells
level: 3
params:
  pc: {range: [105, 150], step: 5}
  M1: {range: [3.4, 3.6], step: 0.1}
  M2: {range: [3.9, 4.1], step: 0.1}
  Dt: {range: [0.22, 0.3], step: 0.01}
derived:
  x1: 1 + 0.1 * M1^2
  x2: 1 + 0.1 * M2^2
  a1: (x1 / 1.1)^5.5 / M1
  a2: (x2 / 1.1)^5.5 / M2
  G: 0.64853
  c1: round(G * sqrt(12 * (1 - 1 / x1)) + a1 / x1^6, 3)
  c2: round(G * sqrt(12 * (1 - 1 / x2)) + a2 / x2^6, 3)
  e1: round(a1, 1)
  e2: round(a2, 1)
  pek: 100 * pc / x2^6
  dc: c2 - c1
  de: e2 - e1
  pkPa: 100 * pc * dc / de
  h: 5.5 * ln(101.3 / pkPa) / ln(2)
  At: pi * Dt^2 / 4
  under: 101.3 - pkPa
  loss: under * de * At
require: pek > 36
prompt: |
  A first stage can have either of two bells on the same chamber. The longer one gives more thrust in vacuum and less on the ground, so somewhere on the way up it catches the shorter one. Write $C_1$ and $C_2$ for the two vacuum thrust coefficients, and $\varepsilon_1$ and $\varepsilon_2$ for the two expansion ratios.
steps:
  - ask: |
      At what outside pressure do the two bells give the same thrust? Find it in terms of the chamber pressure, the two thrust coefficients and the two expansion ratios.
    lhs: p_a
    answer: pc * (C2 - C1) / (e2 - e1)
    vars: {pc: [80, 200], C1: [1.6, 1.8], C2: [1.81, 1.99], e1: [10, 20], e2: [25, 60]}
    symbols: {pc: p_c, C1: C_1, C2: C_2, e1: \varepsilon_1, e2: \varepsilon_2}
    catch:
      - {answer: (C2 - C1) / (e2 - e1), say: "That has no units. It's the outside pressure as a fraction of something."}
      - {answer: pc * (e2 - e1) / (C2 - C1), say: "That comes out far above the chamber pressure. Which way up should it be?"}
    hints:
      - Outside pressure $p_a$ takes $(p_a/p_c)\,\varepsilon$ off a nozzle's vacuum thrust coefficient.
      - Same chamber and same throat, so equal thrust means equal $C_F$.
    solution: |
      The chamber and the throat are the same, so equal thrust means equal $C_F$, and each $C_F$ is its vacuum value less $(p_a/p_c)\,\varepsilon$:

      $$C_1 - \frac{p_a}{p_c}\,\varepsilon_1 = C_2 - \frac{p_a}{p_c}\,\varepsilon_2$$

      Collect the pressure terms on one side and solve:

      $$p_a = p_c\,\frac{C_2 - C_1}{\varepsilon_2 - \varepsilon_1}$$
  - ask: |
      The chamber runs at ${{pc}}\,\text{bar}$. The short bell has $\varepsilon_1 = {{e1}}$ and $C_1 = {{c1}}$, and the long one $\varepsilon_2 = {{e2}}$ and $C_2 = {{c2}}$. The air is at $101.3\,\text{kPa}$ on the ground, and its pressure halves with every $5.5\,\text{km}$ of climb. At what altitude does the long bell draw level?
    answer: h
    unit: km
    abs: 0.35
    hints:
      - Find the pressure first, in kilopascals.
      - How many halvings is it from $101.3\,\text{kPa}$ down to that?
    solution: |
      The pressure first, with $p_c = {{pc}} \times 100\,\text{kPa}$:

      $$p_a = {{pc}} \times 100 \times \frac{ {{c2}} - {{c1}} }{ {{e2}} - {{e1}} } \approx {{pkPa}}\,\text{kPa}$$

      The number of halvings from the ground is $\log_2(101.3/{{pkPa}})$, at $5.5\,\text{km}$ each:

      $$h = 5.5 \times \frac{\ln(101.3/{{pkPa}})}{\ln 2} \approx {{h:3}}\,\text{km}$$
  - ask: |
      The throat is ${{Dt:.2f}}\,\text{m}$ across, and with either bell the flow stays attached on the ground. How much thrust does the long bell cost at liftoff?
    answer: loss
    unit: kN
    tolerance: 0.04
    hints:
      - Work out the difference between the two values of $C_F$ at $101.3\,\text{kPa}$. The thrust is $C_F\,p_c A_t$.
    solution: |
      Take the difference in $C_F$ on the ground and multiply it by $p_c A_t$. The chamber pressure cancels out of the ambient term, and what's left is

      $$\Delta F = \left[101.3 \times ({{e2}} - {{e1}}) - {{pc}} \times 100 \times ({{c2}} - {{c1}})\right] A_t$$

      With $A_t = \pi \times {{Dt:.2f}}^2/4 = {{At:4}}\,\text{m}^2$ that's about ${{loss:3}}\,\text{kN}$ for each engine.

      So the long bell loses a little for the first ${{h:2}}\,\text{km}$, which a rocket gets through in its first minute or so, and gains for the rest of the burn. That makes it look like an easy choice. But liftoff is where a rocket has the least thrust to spare, and the longer bell is also heavier and closer to separating.
```

## Flow separation and the size of nozzles

If overexpansion only costs a little thrust at liftoff and pays it back higher up, why stop at 0.66 bar? Why not fit a much bigger bell and accept a worse start?

Because overexpansion has a limit, and beyond it the nozzle stops behaving like a nozzle. Think about the gas right next to the wall. It's in the boundary layer, held back by friction, and moving much more slowly than the main flow. Near the exit of an overexpanded nozzle the pressure has to rise from $p_e$ to the higher $p_a$ outside, so that slow gas is being asked to push forward into rising pressure. If $p_e$ is only a little below $p_a$ it manages. As $p_e$ falls further it can't, and the flow lets go of the wall somewhere inside the bell. This is [[flow-separation]].

There's no clean formula for when it happens. The empirical rule is that separation begins once $p_e$ falls below roughly 25 to 40% of $p_a$, depending on the shape of the nozzle. And it isn't a gentle failure. Separation is often asymmetric and unsteady, with the flow letting go on one side and then another, and the large sideways forces that produces can crack a nozzle or break its actuators.

:::rule[Why engines have the nozzles they have]
- **Sea-level engines** are limited by separation at liftoff. With a chamber near 100 bar this allows $\varepsilon$ up to roughly 25 to 35, and a higher chamber pressure allows more: the Space Shuttle's RS-25, at about 200 bar, used about 69. That's further than our rule of thumb allows, since its average exit pressure is less than a quarter of an atmosphere. It got away with it because the bell was shaped to turn the flow in again near the exit, which raises the pressure at the wall there above the average. The rule of thumb is for the pressure at the wall.
- **Vacuum engines** operate at $p_a = 0$, so a larger bell always helps, though with diminishing returns. In the ideal model, going from $\varepsilon = 16$ to 165 raises the vacuum $C_F$ by 10%, and going on to 285 adds only another 1.5%. The limit is set by the mass and length of the bell and by the interstage structure that has to enclose it. The Merlin Vacuum uses about 165, and the RL10B-2 deploys a nozzle extension in flight to reach about 285.
- **Altitude compensation**, by extendable nozzles or aerospikes, tries to get both. Most engines that have flown accept a compromise suited to the stage they serve.
:::

So the first-stage Merlin has a bell that stays clear of separation near the ground, with room to spare at full thrust, where its 0.66 bar at the exit is well above the limit. The room gets used when the engine throttles. At 40% of full chamber pressure the exit pressure is down to about 0.26 bar, which is right at the edge of the rule of thumb. The Merlin Vacuum, which never sees any air, has about the biggest bell the stage can afford to carry.

```problem
id: diagnose-plume
type: self
level: 2
prompts:
  - |
    Photographs of a Falcon 9 launch show bright, regularly spaced diamond shapes in the exhaust just after liftoff, and a plume that spreads into a very wide glowing cone two minutes later. Explain both in terms of the exit and ambient pressures, and estimate the altitude at which the engines (Merlin 1Ds, with an exit pressure of about 0.66 bar) were ideally expanded.
  - |
    An engineer proposes fitting the Merlin Vacuum's large nozzle ($\varepsilon \approx 165$) to the first-stage engines to gain 37 s of $I_{sp}$. Explain what would happen at liftoff, and why the second stage can use that nozzle safely.
rubric:
  - Near the ground $p_e < p_a$ (overexpanded), so the air compresses the jet, which narrows and forms repeated shock cells, the shock diamonds
  - At high altitude $p_e > p_a$ (underexpanded), so the jet keeps expanding after leaving the nozzle and the plume spreads
  - Ideal expansion occurs where $p_a = p_e$, which a fixed nozzle meets at one altitude only (a few kilometers up for a Merlin 1D's exit pressure of about 0.66 bar)
  - Once $p_e$ falls below roughly 25–40% of $p_a$ the flow separates, with violent, asymmetric side loads, and a vacuum bell exhausting at a few kPa would be far past that at sea level; in vacuum $p_a = 0$ and the large expansion only helps
solution: |
  Everything here comes down to comparing the pressure of the gas at the exit, $p_e$, with the pressure of the air around it, $p_a$.

  A Merlin 1D's exit pressure is about 0.66 bar, so just after liftoff, in 1 bar of air, the engine is overexpanded. The surrounding air pushes the jet inward. The jet overshoots, re-expands and gets squeezed again, and the result is a train of shocks that heat the gas until it glows. Those are the shock diamonds. As the rocket climbs the air thins, and where the ambient pressure has fallen to 0.66 bar (roughly 3 to 4 km up) the nozzle is ideally expanded. Above that the exit pressure is higher than the ambient pressure, and two minutes into the flight it's far higher. The jet is underexpanded, and it goes on expanding outside the nozzle into a wide plume.

  Overexpansion has a limit, though. Once $p_e$ falls below roughly 25 to 40% of $p_a$, the flow separates from the wall. The Merlin Vacuum's bell ($\varepsilon \approx 165$) takes the exit pressure down to a few kilopascals, a small fraction of sea-level pressure and far past that limit, so at liftoff its flow would separate. The separation would be unsteady and asymmetric, with side loads that could destroy the nozzle. On the second stage there's next to no ambient pressure, so the nozzle is never overexpanded, and the larger expansion simply turns more of the gas's enthalpy into speed.
```

```problem
id: lightest-hover
level: 3
params:
  pc: {range: [90, 115], step: 5}
  Me: {range: [3.4, 3.6], step: 0.05}
  Dt: {range: [0.22, 0.28], step: 0.01}
  k: {choice: [0.25, 0.3, 0.35]}
derived:
  tr: 1 + 0.1 * Me^2
  pr: tr ^ 6
  ar: (tr / 1.1)^5.5 / Me
  De: round(Dt * sqrt(ar), 2)
  Ae: pi * De^2 / 4
  cf: 0.64853 * sqrt(12 * (1 - 1 / tr)) + ar / pr
  Fv: round(0.97 * cf * pc * 100 * pi * Dt^2 / 4)
  pe: 100 * pc / pr
  pmin: k * 101.3
  f: pmin / pe
  fpc: 100 * f
  Fvt: f * Fv
  back: 101.3 * Ae
  F: Fvt - back
  m: F / g0
prompt: |
  You'd like to hover a returning booster stage a few meters above the ground at sea level, on one engine, with the thrust just holding up the weight. The stage is nearly empty and light, so the engine has to be throttled a long way down. Its data sheet, at full throttle, says:

  | | |
  |:--|:--:|
  | Vacuum thrust | ${{Fv}}\,\text{kN}$ |
  | Vacuum $I_{sp}$ | $311\,\text{s}$ |
  | Chamber pressure | ${{pc}}\,\text{bar}$ |
  | Exit diameter | ${{De:.2f}}\,\text{m}$ |
  | Exit Mach number ($\gamma = 1.2$) | ${{Me}}$ |

  Tests on this nozzle show that the flow comes off the wall when the exit pressure drops below ${{k}}$ of the pressure outside, which is $101.3\,\text{kPa}$. What's the lightest the stage can be, in metric tons, and still hover with the flow attached?
answer: m
unit: t
tolerance: 0.03
hints:
  - Throttling lowers the chamber pressure. What happens to the exit Mach number, and so to the exit pressure?
  - How far down can the chamber pressure go before the exit pressure hits the limit?
  - "The vacuum thrust goes down in step with the chamber pressure. The air's push on the exit doesn't change at all: $F = F_\\text{vac} - p_a A_e$."
solution: |
  Two things have to be satisfied at once. To hover, the thrust must come down to the weight, and to keep the flow on the wall it mustn't come down too far. So find the lowest thrust the nozzle allows, and that's the lightest weight.

  At full throttle the exit pressure follows from the chamber pressure and the exit Mach number:

  $$p_e = \frac{ {{pc}} \times 100}{(1 + 0.1 \times {{Me}}^2)^6} \approx {{pe:4}}\,\text{kPa}$$

  The exit Mach number belongs to the shape of the nozzle, so as the chamber pressure drops the exit pressure drops in step. It may go down to ${{k}} \times 101.3 = {{pmin:4}}\,\text{kPa}$, which is ${{fpc:3}}\,\%$ of full throttle.

  The vacuum thrust goes with the chamber pressure too, but the air's push on the exit area, $\pi \times {{De:.2f}}^2/4 = {{Ae:3}}\,\text{m}^2$, stays what it was:

  $$F = {{f:4}} \times {{Fv}} - 101.3 \times {{Ae:4}} \approx {{F:4}}\,\text{kN}$$

  Divide by $g_0$ and that holds up ${{m:3}}\,\text{t}$. For comparison, a Falcon 9 first stage comes home at around 28 t. A stage lighter than the answer can't hover on this engine at all. It has to arrive with some speed and time its braking so that it stops just as it touches the ground.
```

```problem
id: bigger-bell-or-not
level: 3
params:
  cs: {range: [2240, 2320], step: 10}
  c1: {range: [1.88, 1.92], step: 0.01}
  up: {choice: [0.02, 0.025, 0.03, 0.035, 0.04]}
  x: {range: [30, 120], step: 10}
  mf: {range: [1400, 3000], step: 100}
  r: {range: [3, 5], step: 0.5}
derived:
  c2: c1 + up
  mp: round(mf * (r - 1), -2)
  m0: mf + mp
  v1: cs * c1
  v2: cs * c2
  m0b: m0 + x
  mfb: mf + x
  dv1: v1 * ln(m0 / mf)
  dv2: v2 * ln(m0b / mfb)
  diff: dv2 - dv1
require: [abs(diff) > 20]
prompt: |
  A small hydrogen upper stage weighs ${{m0}}\,\text{kg}$ when its engine lights in space, payload included, and it burns ${{mp}}\,\text{kg}$ of propellant. On the test stand its chamber has shown $c^* = {{cs}}\,\text{m/s}$.

  Two bells are on offer. The short one has $\varepsilon = 85$ and a vacuum thrust coefficient of ${{c1:.3f}}$, and that's the one in the weight above. The long one has $\varepsilon = 200$ and a thrust coefficient of ${{c2:.3f}}$, and it weighs ${{x}}\,\text{kg}$ more. The propellant load stays the same.

  Would you fit the long bell? Answer with the $\Delta v$ the stage gains by it, negative if it's better off without. (It's a small difference between two big numbers, so carry five figures.)
answer: diff
unit: m/s
abs: 6
hints:
  - What does each bell do to the exhaust velocity?
  - "The extra mass rides along for the whole burn, so it's in the mass at both ends. [The rocket equation](lesson:rocket-equation) takes it from there."
solution: |
  The bell does two things. It makes the exhaust faster and it makes the stage heavier, and those pull the $\Delta v$ in opposite directions, so the rocket equation has to settle it.

  The exhaust velocity is $v_e = c^*C_F$. That's ${{cs}} \times {{c1:.3f}} = {{v1:5}}\,\text{m/s}$ with the short bell and ${{cs}} \times {{c2:.3f}} = {{v2:5}}\,\text{m/s}$ with the long one.

  With the short bell the stage burns down from ${{m0}}$ to ${{mf}}\,\text{kg}$:

  $$\Delta v = {{v1:5}} \times \ln\frac{ {{m0}} }{ {{mf}} } \approx {{dv1:5}}\,\text{m/s}$$

  With the long one there are ${{x}}\,\text{kg}$ more at both ends:

  $$\Delta v = {{v2:5}} \times \ln\frac{ {{m0b}} }{ {{mfb}} } \approx {{dv2:5}}\,\text{m/s}$$

  The long bell changes the $\Delta v$ by about ${{diff:3}}\,\text{m/s}$. In vacuum a bigger bell always gives a faster exhaust, so what stops it from growing is its weight, and that counts for most on a small stage. The room it takes up inside the rocket on the way there isn't in this sum, and it might decide the matter.
```

```problem
id: test-the-vacuum-engine
type: self
level: 3
prompt: |
  A new engine for an upper stage has a chamber at $97\,\text{bar}$, gas with $\gamma = 1.2$, a throat of $0.053\,\text{m}^2$ and a bell with $\varepsilon = 165$. In vacuum the gas leaves it at Mach 5.26, and the calculated thrust is about $1{,}020\,\text{kN}$. It has to be tested before it flies, and the only stand you have is outdoors, at sea level.

  A colleague suggests: "Bolt the whole engine down, run it, and add $p_a A_e$ to whatever thrust we read. That's all the thrust equation says the air does."

  Write your reply. Say, with numbers, what would happen and why the correction can't be trusted, and then say how you'd get at the vacuum specific impulse with the stand you have.
rubric:
  - The exit pressure would be about 3 kPa, a few percent of the air's pressure and far below the 25 to 40% at which the flow separates, so it would come off the wall with violent side loads
  - "The correction $p_a A_e$ is nearly 900 kN, almost the whole thrust, and it assumes a nozzle that flows full, which this one wouldn't"
  - Run the engine without the big bell, or with a short one that flows full at sea level, and measure $c^*$ from chamber pressure, throat area and flow
  - Combine the measured $c^*$ with the calculated vacuum $C_F$ of the full bell (less a few percent), and say that the bell itself still hasn't been tested
solution: |
  Please don't. At Mach 5.26 the pressure has fallen by a factor of $(1 + 0.1 \times 5.26^2)^6 \approx 2{,}860$, so the gas would reach the exit at about $3.4\,\text{kPa}$. The air is at 101. Flow comes off the wall somewhere around 25 to 40% of the outside pressure, and we'd be at 3%. It would separate deep inside the bell, unevenly, and the side loads could wreck the nozzle.

  The correction wouldn't work even if the bell survived. The exit area is $165 \times 0.053 \approx 8.7\,\text{m}^2$, so $p_a A_e$ is about $890\,\text{kN}$, nearly the whole thrust of the engine. And $F = F_\text{vac} - p_a A_e$ is only true for a nozzle that flows full. With the flow separated, the air is inside the bell as well as outside it.

  What we can do is split the engine in two. Everything upstream of the throat works the same with or without the big bell, because the throat is choked. So I'd take the bell off, fit a short one with $\varepsilon$ of 16 or so that flows full on the ground, and measure $p_c$, $A_t$ and $\dot m$. That gives a real $c^*$, and whether the combustion is steady, which is most of what can go wrong. The thrust with the short bell checks our way of calculating $C_F$.

  Then multiply the measured $c^*$ by the calculated vacuum $C_F$ of the long bell, about 1.98, less the few percent that real nozzles lose, and divide by $g_0$. I'd write in the report that the long bell itself hasn't been tested. For that we'd need a stand with a vacuum chamber around the nozzle, or the first flight.
```

:::recap
- The ideal exhaust velocity is $v_\text{exit} = \sqrt{\tfrac{2\gamma}{\gamma-1}\tfrac{R_u T_c}{\mathcal{M}}\left[1 - (p_e/p_c)^{(\gamma-1)/\gamma}\right]}$. A hot, light gas gives the fastest exhaust, and the nozzle determines the bracket.
- $c^* = p_c A_t/\dot m = \sqrt{R T_c}/\Gamma$ measures the chamber, $C_F = F/(p_c A_t)$ measures the nozzle, and $I_{sp} = c^* C_F/g_0$.
- Thrust is greatest at $p_e = p_a$. A nozzle with its exit below ambient pressure is overexpanded (shock diamonds), and one above it is underexpanded (a spreading plume).
- Sea-level nozzles are limited by flow separation, which begins once $p_e$ falls below roughly a quarter to two-fifths of $p_a$.
- Vacuum nozzles have no ambient pressure to contend with, so they grow large until the extra mass and length no longer pay for themselves.
:::

```problem
id: max-sea-level-expansion
level: 3
params:
  pc: {range: [60, 300], step: 10}
  k: {choice: [0.3, 0.35, 0.4]}
derived:
  pe: k * 101.325
  ratio: 100 * pc / pe
  tr: ratio ^ (1/6)
  Me: sqrt(10 * (tr - 1))
  base: (2 / 2.2) * tr
  eps: base ^ 5.5 / Me
prompt: |
  A sea-level engine burns propellants giving $\gamma = 1.2$, at a chamber pressure of ${{pc}}\,\text{bar}$. To avoid flow separation at liftoff, the exit pressure must be at least ${{k}}$ of sea-level pressure ($101.325\,\text{kPa}$). What is the largest expansion ratio that can be used?
answer: eps
tolerance: 0.03
hints:
  - Find the allowed exit pressure, then the pressure ratio $p_c/p_e$.
  - From the pressure ratio, find the exit Mach number using $p_c/p_e = (1 + 0.1M^2)^6$.
  - Then use the area–Mach relation with $\gamma = 1.2$, for which the bracket is $\tfrac{2}{2.2}(1 + 0.1M^2)$ and the exponent is 5.5.
solution: |
  The biggest nozzle is the one that takes the exit pressure right down to the limit, so start there. The lowest exit pressure allowed is $p_e = {{k}} \times 101.325 = {{pe:4}}\,\text{kPa}$, and with the chamber pressure in the same unit, $p_c/p_e = {{pc}} \times 100/({{k}} \times 101.325) = {{ratio:5}}$.

  That pressure ratio fixes the exit Mach number, through the isentropic relation $p_c/p_e = (1 + 0.1M_e^2)^6$. Take the sixth root of both sides: $1 + 0.1M_e^2 = {{ratio:5}}^{1/6} = {{tr:5}}$, so $M_e = \sqrt{10 \times ({{tr:5}} - 1)} \approx {{Me:4}}$.

  And the Mach number fixes the area through the area–Mach relation, in which we already have the value of $1 + 0.1M_e^2$:

  $$\varepsilon = \frac{1}{M_e}\left[\frac{2}{2.2} \times {{tr:5}}\right]^{5.5} \approx \frac{ {{base:5}}^{5.5} }{ {{Me:4}} } \approx {{eps:3}}$$

  A higher $p_c$ permits a larger nozzle at sea level, which is one reason engine designers go after high chamber pressure. Keep in mind that the separation criterion is only a rule of thumb, and real designs are checked by test.
```
