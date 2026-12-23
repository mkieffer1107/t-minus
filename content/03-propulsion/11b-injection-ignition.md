---
id: injection-ignition
title: "Inside the Chamber: Injection, Mixing and Ignition"
summary: How liquid propellants are broken up, evaporated, mixed and burned in the millisecond or two the gas spends in the chamber, why the burning can lock onto a sound wave, how an engine is lit, and what a green flame means.
minutes: 125
tier: core
prereqs:
  - combustion
  - turbopumps-feed
exercises:
  - turbopumps-feed
  - nozzle-performance
  - combustion
objectives:
  - Work out how long gas stays in a chamber from its characteristic length, and size a chamber from it
  - Describe the main kinds of injector element and balance the jets of an unlike doublet
  - Estimate the largest drop a gas stream leaves whole and how long a drop takes to evaporate
  - Measure an injector by its c* and say what the missing part was lost to
  - Explain how combustion instability feeds itself, and what is done to stop it
  - Describe how engines are lit, estimate the pressure spike of a hard start, and say what a green flame means
practice:
  - finish-the-chamber
  - leaning-spray
  - cold-flow-rig
  - streaks-or-drops
  - two-limits-on-a-drop
  - slow-the-valve
  - green-flame
terms:
  - characteristic-length
  - stay-time
  - atomization
  - weber-number
  - d-squared-law
  - impinging-injector
  - coaxial-injector
  - combustion-efficiency
  - rayleigh-criterion
  - injector-baffle
  - torch-igniter
  - tea-teb
  - hard-start
notes: "The Merlin-like chamber of nozzle-performance throughout (R = 378, T_c = 3,500 K, gamma = 1.2, Gamma = 0.649,
  c* = 1,770 m/s, 0.26 m throat). Stay time t_s = L*/(Gamma^2 c*), about 1.5 ms, then the four jobs that must fit in it:
  injector elements (unlike-doublet momentum balance), breakup (Weber number), evaporation (d-squared law, with the
  blowing correction in a collapsed derivation; working K = 2 mm^2/s), mixing (c* efficiency, r_core = r/(1-f)).
  Instability by the Rayleigh criterion and the F-1 (NASA history page). Ignition and the hard start, dp/p_c = x tau/t_s.
  Ends on the green flame: TEA-TEB at start; copper late in a burn (SN8 2020; Starship Flight 15, 13 Nov 2026, Musk's
  post of 14 Nov as one person's account). Sources and open questions: docs/handoff/lesson-injection-ignition.md."
---

Liquid oxygen and kerosene come through the injector of a Merlin-sized engine at about 300 kilograms a second, and the gas they turn into leaves through the throat roughly a millisecond and a half later. In that millisecond and a half, four things have to happen to every kilogram. The liquid has to be broken into drops, because a solid jet of kerosene a millimeter thick would take far too long to burn. The drops have to evaporate, because the burning happens in the gas. The two vapors have to mix, molecule with molecule, in the right proportion. And then they have to burn. Whatever isn't finished when the gas reaches the throat stays unfinished, because past the throat the gas is expanding and cooling, and the chance is gone.

That's a tight schedule, and when it slips, it slips in ways that are quick and violent. The burning can fall into step with a sound wave bouncing around the chamber and feed it until the wall burns through. The flame can come late at the start, after the chamber has filled with unburned propellant. Or the balance of fuel and oxygen can drift. On 13 November 2026 a Super Heavy booster, hovering over the Gulf of Mexico at the end of its flight, shut down its engines with a plume that had turned briefly green. Green isn't a color a methane flame should have, and by the end of this lesson we'll be able to say what it meant.

## A millisecond and a half

Start with the time we have, since everything else has to fit into it. Where does a millisecond and a half come from?

The chamber is a can with propellant pouring in at one end and gas leaving through a hole, the throat, at the other. At any moment it holds some mass $m$ of hot gas, and in steady running the same $\dot m$ kilograms a second come in as go out. So a kilogram of gas, on average, stays for

$$t_s = \frac{m}{\dot m}$$

and we have both pieces. The mass is the density of the gas times the volume of the chamber, $V_c$. For an ideal gas the density is $\rho = p_c/(RT_c)$, where $R$ is the gas constant per kilogram of exhaust (378 J/(kg·K) for our kerosene chamber), so $m = p_c V_c/(RT_c)$. The flow out is fixed by the throat. In [nozzle performance](lesson:nozzle-performance) we defined the [[characteristic-velocity|characteristic velocity]] as $c^* = p_c A_t/\dot m$, with $A_t$ the area of the throat.

:::think
Put the two together. How long does the gas stay, in terms of the chamber, its throat and the gas in it?

```formula
lhs: t_s
answer: Vc * cs / (At * R * Tc)
vars: [Vc, At, cs, R, Tc, pc]
symbols: {Vc: V_c, At: A_t, cs: c^*, Tc: T_c, pc: p_c}
catch:
  - answer: pc * Vc / (R * Tc)
    say: That's the mass of gas in the chamber. Now divide it by the flow.
  - answer: At * R * Tc / (Vc * cs)
    say: Upside down. In this one a bigger chamber empties faster.
  - answer: pc^2 * Vc * At / (R * Tc * cs)
    say: Look again at how you got the flow out of the definition of c*. The flow should grow with the pressure.
```

---

Turn the definition of $c^*$ around and the flow is $\dot m = p_c A_t/c^*$. Divide the mass by it:

$$t_s = \frac{p_c V_c/(R T_c)}{p_c A_t/c^*} = \frac{V_c}{A_t}\,\frac{c^*}{R T_c}$$
:::

The chamber pressure has canceled, which I wouldn't have guessed. Double the pressure and the chamber holds twice as much gas, but it also pushes twice as much out through the same throat, so each kilogram stays just as long.

The size of the chamber comes in only through $V_c/A_t$, its volume divided by the area of the throat. That ratio is a length, and it's called the [[characteristic-length|characteristic length]], $L^*$ ("L-star"). If you squeezed all of the chamber's volume into a straight pipe as narrow as the throat, $L^*$ is how long the pipe would be. The kind of gas comes in through $c^*/(RT_c)$, and we can tidy that. The nozzle lesson also gave the ideal value, $c^* = \sqrt{RT_c}/\Gamma$, with $\Gamma = 0.649$ for $\gamma = 1.2$. Square it and turn it around, $RT_c = \Gamma^2 c^{*2}$, and put that in the denominator. One $c^*$ cancels:

:::key[Stay time]
$$t_s = \frac{L^*}{\Gamma^2\,c^*}, \qquad L^* = \frac{V_c}{A_t}$$

$t_s$ is the [[stay-time]], the average time the gas spends between the injector and the throat.
:::

Now numbers. For our kerosene chamber $\Gamma^2 c^* = 0.421 \times 1{,}770 = 745\,\text{m/s}$, and kerosene engines are built with $L^*$ around 1.1 m, so

$$t_s = \frac{1.1\,\text{m}}{745\,\text{m/s}} = 1.5\times10^{-3}\,\text{s} = 1.5\,\text{ms}$$

That's where the opening's figure came from. A hydrogen engine, with $c^* \approx 2{,}300\,\text{m/s}$ and $L^* \approx 0.8\,\text{m}$, gives $0.8/(0.421 \times 2{,}300) = 8.3\times10^{-4}\,\text{s}$, or 0.83 ms. Hydrogen engines get by with about half the time, and we'll see why when we come to the drops.

The $L^*$ an engine needs isn't something anyone derives. The ranges in the books come from experience with engines that worked:

| Propellants | $L^*$ (m) |
|---|:--:|
| Liquid oxygen and kerosene | 1.0 to 1.3 |
| Liquid oxygen and liquid hydrogen | 0.75 to 1.0 |
| Nitrogen tetroxide and a hydrazine fuel | 0.75 to 0.9 |

These are the usual textbook figures, and they're a place to start. Why not make every chamber long and be safe? Because every centimeter of chamber costs something. A longer one weighs more and has more hot wall to cool, so a designer picks an $L^*$ near the short end and finds out on the test stand whether it was enough.

:::example[Sizing a chamber]
Our engine burns $\dot m = 300\,\text{kg/s}$ at $p_c = 97\,\text{bar}$ with $c^* = 1{,}770\,\text{m/s}$, and we want $L^* = 1.1\,\text{m}$ in a cylindrical chamber $0.45\,\text{m}$ across. How long is the cylinder? Ignore the volume of the converging part.

---

The throat comes first, since $L^*$ is measured against it. From $c^* = p_c A_t/\dot m$, with the pressure in pascals,

$$A_t = \frac{\dot m\,c^*}{p_c} = \frac{300 \times 1{,}770}{97\times10^5} = 0.0547\,\text{m}^2$$

which is a throat $\sqrt{4 \times 0.0547/\pi} = 0.264\,\text{m}$ across, the one in the nozzle lesson. The chamber volume is $L^*$ times that area, $V_c = 1.1 \times 0.0547 = 0.0602\,\text{m}^3$, about 60 liters. A cylinder $0.45\,\text{m}$ across has a cross-section $\pi \times 0.45^2/4 = 0.159\,\text{m}^2$, so its length is

$$\ell = \frac{0.0602}{0.159} = 0.38\,\text{m}$$

So the cylinder is a little shorter than it is wide. And for all the 300 kg a second passing through it, it holds very little. The gas density is $\rho = p_c/(RT_c) = 97\times10^5/(378 \times 3{,}500) = 7.33\,\text{kg/m}^3$, so the chamber holds $\rho V_c = 7.33 \times 0.0602 = 0.44\,\text{kg}$ of gas, which is $\dot m\,t_s = 300 \times 0.00148$, as it should be.
:::

:::think
The chamber is 0.38 m long, and the speed of sound in the hot gas is $a = \sqrt{\gamma RT_c} = \sqrt{1.2 \times 378 \times 3{,}500} = 1{,}260\,\text{m/s}$. A natural guess for the time the gas spends inside is the length divided by that speed, $0.38/1{,}260 = 3\times10^{-4}\,\text{s}$ or 0.3 ms, five times shorter than the stay time. What's wrong with the guess?

---

The gas doesn't move at the speed of sound in the chamber. It only gets to Mach 1 at the throat, and the chamber is much wider than that. The same mass flows through every cross-section, $\dot m = \rho u A$, so in the chamber

$$u = \frac{\dot m}{\rho A_c} = \frac{300}{7.33 \times 0.159} = 257\,\text{m/s}$$

about Mach 0.2. At that speed 0.38 m takes $0.38/257 = 1.5\times10^{-3}\,\text{s}$, the stay time again. The gas ambles down the chamber and only hurries through the last few centimeters before the throat.
:::

```problem
id: stay-time
level: 1
quick: true
cases:
  - {prop: kerosene and liquid oxygen, cs: 1770}
  - {prop: methane and liquid oxygen, cs: 1850}
  - {prop: hydrogen and liquid oxygen, cs: 2300}
params:
  Ls: {range: [0.6, 1.3], step: 0.05}
derived:
  G2: 0.649^2
  den: G2 * cs
  ts: 1000 * Ls / den
  tsec: Ls / den
prompts:
  - |
    A chamber burning {{prop}} has a characteristic length $L^* = {{Ls}}\,\text{m}$ and a characteristic velocity $c^* = {{cs}}\,\text{m/s}$. Taking $\Gamma = 0.649$ ($\gamma = 1.2$), how long does the gas stay in the chamber, in milliseconds?
  - |
    An engine burns {{prop}} with $c^* = {{cs}}\,\text{m/s}$, and its chamber volume is ${{Ls}}\,\text{m}$ times its throat area. With $\Gamma = 0.649$, what is the stay time of the gas, in ms?
answer: ts
unit: ms
hints:
  - $t_s = L^*/(\Gamma^2 c^*)$, and $V_c/A_t$ is $L^*$.
solution: |
  The stay time is the characteristic length divided by $\Gamma^2 c^*$:

  $$t_s = \frac{L^*}{\Gamma^2 c^*} = \frac{ {{Ls}} }{ 0.4212 \times {{cs}} } = \frac{ {{Ls}} }{ {{den:4}} } \approx {{tsec:e2}}\,\text{s} = {{ts:3}}\,\text{ms}$$

  A millisecond or so, whatever the propellant: everything the injector starts has to be finished in that time.
```

```problem
id: chamber-length
level: 2
params:
  mdot: {range: [100, 700], step: 10}
  pc: {range: [60, 250], step: 5}
  Ls: {range: [0.9, 1.3], step: 0.05}
  Dc: {range: [0.3, 1.0], step: 0.05}
derived:
  At: mdot * 1770 / (pc * 1e5)
  V: Ls * At
  Ac: pi * Dc^2 / 4
  len: V / Ac
  cr: Ac / At
require: cr > 2.2 && cr < 6
prompt: |
  A kerosene engine ($c^* = 1{,}770\,\text{m/s}$) burns ${{mdot}}\,\text{kg/s}$ at a chamber pressure of ${{pc}}\,\text{bar}$. Its chamber is a cylinder ${{Dc}}\,\text{m}$ across, and the designers want $L^* = {{Ls}}\,\text{m}$. Ignoring the volume of the converging section, how long must the cylinder be, in meters?
answer: len
unit: m
hints:
  - Find the throat area from $c^* = p_c A_t/\dot m$, with $p_c$ in pascals.
  - The chamber volume is $L^* A_t$; divide it by the chamber's cross-section.
solution: |
  The throat first, from the definition of $c^*$:

  $$A_t = \frac{\dot m\,c^*}{p_c} = \frac{ {{mdot}} \times 1{,}770 }{ {{pc}} \times 10^5 } = {{At:5}}\,\text{m}^2$$

  The chamber volume is $V_c = L^* A_t = {{Ls}} \times {{At:5}} \approx {{V:4}}\,\text{m}^3$. The cylinder's cross-section is $\pi \times {{Dc}}^2/4 = {{Ac:4}}\,\text{m}^2$, so its length is

  $$\ell = \frac{V_c}{A_c} = \frac{ {{V:4}} }{ {{Ac:4}} } \approx {{len:3}}\,\text{m}$$

  The chamber's cross-section is about ${{cr:3}}$ times the area of the throat. A real chamber would be a little shorter, because the converging section holds some of the volume.
```

## Injector elements

What the chamber can do in that time depends on the state the propellants arrive in, and that's set by the [[injector]], the plate at the head of the chamber with hundreds or thousands of small holes in it. We met it in [turbopumps and feed systems](lesson:turbopumps-feed), and worked out there how fast liquid leaves a hole. The pressure falls by $\Delta p_{\text{inj}}$ from the manifold behind the face to the chamber, and Bernoulli's equation turns that drop into speed:

$$v = \sqrt{\frac{2\,\Delta p_{\text{inj}}}{\rho}}, \qquad \dot m = C_d A\sqrt{2\rho\,\Delta p_{\text{inj}}}$$

where $A$ is the area of the hole and $C_d$, between about 0.6 and 0.9, accounts for the jet not quite filling it. With $\Delta p_{\text{inj}} = 15\,\text{bar}$, kerosene (810 kg/m³) leaves at $\sqrt{2 \times 1.5\times10^6/810} = 61\,\text{m/s}$ and liquid oxygen (1,141 kg/m³) at 51 m/s. So the propellants come in as jets moving at a few tens of meters a second, and the question is how to arrange the holes so that the jets break up and mix. A small group of holes that works together is called an element, and the drawing shows the main kinds.

The simplest arrangement is holes drilled straight through, so that fuel and oxidizer come in as parallel jets side by side. That's a showerhead, and its trouble is that two parallel jets hardly touch each other. They break up slowly and mix only as the turbulence downstream stirs them together. Early engines used it.

The cure is to aim the jets at each other. Two jets that meet at an angle flatten each other into a thin fan, and the fan tears into drops within a short distance. If both jets of the pair carry the same propellant, it's a like doublet, fuel on fuel and oxidizer on oxidizer, and each pair makes its own fan of one propellant. The mixing then happens where the neighboring fans overlap. The F-1 of the Saturn V was built this way: its flat injector face was drilled in rings, each ring carrying one propellant. If the pair is one fuel jet and one oxidizer jet, it's an unlike doublet, and mixing starts right at the point of impact, though the two jets have to be aimed with some care, as we'll see. Either way, an injector that works by crashing jets together is an [[impinging-injector]].

Impinging jets are for two liquids. When one of the propellants reaches the injector as a gas, there's a better trick, which is to use the gas's speed. In a shear coaxial element the liquid oxygen comes slowly down a hollow post in the middle, and the fuel gas rushes through the ring around it, many times faster, and strips the liquid away into drops. The J-2 of the Saturn V's upper stages burned hydrogen that had warmed to a gas in its cooling jacket, and the RS-25 of the Space Shuttle burned hydrogen-rich gas from its preburners, and both used shear coaxial elements, about 600 of them in each injector. In a swirl coaxial element a liquid is fed into its passage off-center so that it spins, and it leaves as a thin cone-shaped sheet, which breaks up far more easily than a solid jet. The RD-170 and RD-180 use swirl elements with hot oxygen-rich gas from the turbine coming down the center and kerosene swirling in the ring around it. Shear and swirl elements are both kinds of [[coaxial-injector]].

The [[pintle-injector]] has just one element, a post in the middle of the face. One propellant comes down the post and leaves it sideways, through slots near its tip, and the other flows down the outside of the post as a sheet, so the sideways spray cuts through the sheet. It flew on the Apollo lunar module's descent engine, which throttled by moving a sleeve that changed the openings for both propellants together, and it's used on Merlin. Which propellant goes down the post differs from engine to engine. And Raptor, a full-flow staged-combustion engine, sends every kilogram of both propellants through a preburner first, so both arrive at its injector as gas and there's no liquid left to break up at all. SpaceX hasn't published how its elements are built.

::figure[Six kinds of injector element in section, with fuel drawn in orange and oxidizer in blue. Impinging jets suit two liquids; coaxial elements use a fast gas or a thin swirling sheet. In the pintle the oxidizer is drawn in the post; engines differ in which propellant goes where.]{src="figures/injection-ignition-elements.svg" alt="Six injector elements in section, each with the injector plate across the top. Showerhead: parallel fuel and oxidizer jets that barely mix. Like doublet: two fuel jets meet, and two oxidizer jets meet, each pair making a fan of drops (F-1). Unlike doublet: a fuel jet meets an oxidizer jet. Shear coaxial: fast fuel gas around a slow core of liquid oxygen (J-2, RS-25). Swirl coaxial: liquid fuel leaves as a swirling cone around oxidizer gas in the center (RD-170, RD-180). Pintle: a central post sprays oxidizer sideways through a sheet of fuel flowing down its outside (lunar module descent engine, Merlin)."}

## Aiming an unlike doublet

An unlike doublet has a catch. Its fuel jet and its oxidizer jet don't carry the same momentum, so if they're simply aimed at each other at equal angles, the spray heads off sideways, toward the wall. Two jets meet and leave as one spray, and the spray carries away the total momentum they brought in. We want that total to point straight down the chamber, so the sideways parts have to cancel. Say the fuel jet carries $\dot m_f$ at speed $v_f$ and comes in at an angle $\alpha_f$ to the chamber's axis, and the oxidizer jet carries $\dot m_o$ at $v_o$ at an angle $\alpha_o$ from the other side. The sideways momentum flows must balance:

$$\dot m_f\,v_f \sin\alpha_f = \dot m_o\,v_o \sin\alpha_o$$

The element has to deliver the engine's mixture ratio, so $\dot m_o = r\,\dot m_f$ (the [[mixture-ratio]], oxidizer over fuel). And say both jets get the same pressure drop, so that each leaves at its own $v = \sqrt{2\Delta p_{\text{inj}}/\rho}$.

:::think
How do the two angles have to be related? Find the ratio of their sines from the mixture ratio and the two densities.

```formula
lhs: \frac{\sin\alpha_o}{\sin\alpha_f}
answer: sqrt(ro / rf) / r
vars: [r, ro, rf]
symbols: {ro: \rho_o, rf: \rho_f}
catch:
  - answer: 1 / r
    say: That's right for the mass flows. Are the two jets equally fast?
  - answer: sqrt(rf / ro) / r
    say: Which liquid comes out faster at the same pressure drop, the light one or the heavy one?
  - answer: r * sqrt(rf / ro)
    say: That's the other way up. The jet with more momentum should come in closer to the axis.
```

---

The speeds are in the ratio $v_f/v_o = \sqrt{\rho_o/\rho_f}$, with the $\Delta p_{\text{inj}}$ canceling, so the lighter liquid is the faster one. Divide the balance by $\dot m_o v_o$ and put these in:

$$\sin\alpha_o = \frac{\dot m_f}{\dot m_o}\,\frac{v_f}{v_o}\,\sin\alpha_f = \frac{1}{r}\sqrt{\frac{\rho_o}{\rho_f}}\;\sin\alpha_f$$
:::

For kerosene and oxygen at $r = 2.36$, $\sqrt{1{,}141/810} = 1.187$, so the factor is $1.187/2.36 = 0.503$. Aim the fuel jet at $30^\circ$ and the oxidizer jet must come in at $\sin^{-1}(0.503 \times 0.5) = 14.6^\circ$, much closer to the axis, because it carries about twice the momentum. The same equation for the flow, $\dot m = C_d A\sqrt{2\rho\,\Delta p_{\text{inj}}}$, sizes the holes: at equal $C_d$ and $\Delta p_{\text{inj}}$ the areas are in the ratio $A_o/A_f = r\sqrt{\rho_f/\rho_o} = 2.36 \times 0.84 = 2.0$, so the oxidizer hole has twice the area of the fuel hole.

```problem
id: doublet-angle
level: 2
cases:
  - {prop: kerosene and liquid oxygen, r: 2.36, rho_o: 1141, rho_f: 810}
  - {prop: monomethylhydrazine and nitrogen tetroxide, r: 1.65, rho_o: 1440, rho_f: 880}
params:
  af: {range: [20, 40], step: 5}
derived:
  sq: sqrt(rho_o / rho_f)
  k: sq / r
  sf: sind(af)
  so: k * sf
  ao: asind(so)
prompt: |
  An unlike doublet for {{prop}} must deliver a mixture ratio of $r = {{r}}$, with the same pressure drop across both orifices. The densities are ${{rho_o}}\,\text{kg/m}^3$ for the oxidizer and ${{rho_f}}\,\text{kg/m}^3$ for the fuel. The fuel jet is aimed at ${{af}}^\circ$ to the chamber axis. At what angle to the axis must the oxidizer jet come in, from the other side, for the combined spray to travel straight down the chamber?
answer: ao
unit: °
hints:
  - The sideways momentum flows must cancel, $\dot m_f v_f\sin\alpha_f = \dot m_o v_o\sin\alpha_o$, with $\dot m_o = r\,\dot m_f$.
  - At equal pressure drop $v = \sqrt{2\Delta p/\rho}$, so $v_f/v_o = \sqrt{\rho_o/\rho_f}$.
solution: |
  The sideways momentum must cancel, so $\sin\alpha_o = (\dot m_f v_f)/(\dot m_o v_o)\,\sin\alpha_f$. The mass flows are in the ratio $1/r$ and, at equal pressure drop, the speeds in the ratio $\sqrt{\rho_o/\rho_f} = \sqrt{ {{rho_o}}/{{rho_f}} } = {{sq:4}}$. So

  $$\sin\alpha_o = \frac{ {{sq:4}} }{ {{r}} }\,\sin {{af}}^\circ \approx {{k:4}} \times {{sf:4}} \approx {{so:4}}, \qquad \alpha_o = {{ao:3}}^\circ$$

  The oxidizer jet carries more momentum, so it has to come in closer to the axis than the fuel jet.
```

```problem
id: leaning-spray
level: 3
params:
  af: {choice: [25, 30, 35]}
  mf: {range: [40, 80], step: 5}
  dpf: {range: [12, 25], step: 1}
  dpo: {range: [12, 25], step: 1}
derived:
  mo: round(2.36 * mf)
  ao: round(asind(sind(af) * sqrt(1141 / 810) / 2.36), 1)
  vf: sqrt(2 * dpf * 1e5 / 810)
  vo: sqrt(2 * dpo * 1e5 / 1141)
  mft: mf * sqrt(dpf / 15)
  mot: mo * sqrt(dpo / 15)
  Pf: round(mft * vf / 1000, 3)
  Po: round(mot * vo / 1000, 3)
  sidef: Pf * sind(af)
  sideo: Po * sind(ao)
  side: sidef - sideo
  ax: Pf * cosd(af) + Po * cosd(ao)
  ang: atand(side / ax)
require: abs(ang) > 1.2
prompt: |
  After its first firing, a kerosene engine has a row of scorched stripes down its chamber wall. The injector is made of unlike doublets. Each was drawn for a pressure drop of $15\,\text{bar}$ on both sides, at which it passes ${{mf}}\,\text{g/s}$ of kerosene ($810\,\text{kg/m}^3$) and ${{mo}}\,\text{g/s}$ of oxygen ($1{,}141\,\text{kg/m}^3$). The kerosene jet is aimed ${{af}}^\circ$ from the chamber's axis and the oxygen jet ${{ao}}^\circ$ from the other side.

  The record of the firing shows a drop of ${{dpf}}\,\text{bar}$ across the kerosene holes and ${{dpo}}\,\text{bar}$ across the oxygen holes. At what angle to the axis did the spray leave the elements? Call it positive if it leaned the way the kerosene jet was heading, and negative if it leaned the other way.
answer: ang
unit: °
abs: 0.3
hints:
  - A changed pressure drop changes a jet twice over, in its flow and in its speed.
  - The spray leaves with all the momentum the two jets brought in. Add it up along the axis and across it.
solution: |
  Two jets meet and leave as one spray, so the spray goes wherever their total momentum points. We need what each jet carried on the day.

  Both the flow and the speed of a jet go as the square root of its pressure drop. The kerosene passed ${{mf}} \times \sqrt{ {{dpf}}/15} \approx {{mft:4}}\,\text{g/s}$ at $\sqrt{2\Delta p_{\text{inj}}/\rho} \approx {{vf:4}}\,\text{m/s}$, which is a momentum flow of ${{Pf}}\,\text{N}$. The oxygen passed ${{mot:4}}\,\text{g/s}$ at ${{vo:4}}\,\text{m/s}$, or ${{Po}}\,\text{N}$.

  Across the axis they pull against each other, and along it they add:

  $${{Pf}}\sin {{af}}^\circ - {{Po}}\sin {{ao}}^\circ \approx {{side:3}}\,\text{N}, \qquad {{Pf}}\cos {{af}}^\circ + {{Po}}\cos {{ao}}^\circ \approx {{ax:4}}\,\text{N}$$

  The spray leans by the angle whose tangent is the ratio of the two, ${{ang:.1f}}^\circ$. The shortcut is to notice that a jet's momentum goes simply as its pressure drop, so the balance the designer drew holds at any pressure as long as both sides have the same one. A few degrees is enough to matter, because every element leans the same way. Before moving any holes I'd find out why the two manifolds weren't at the same pressure.
```

## Breaking the liquid up

Follow one blob of kerosene, freshly torn off a jet, sitting in hot gas that streams past it at a speed $u$ relative to it. What decides whether it stays whole or comes apart?

Two pressures are at work on it. The gas pushes on the blob's front face with a pressure of the order of its dynamic pressure, $\tfrac12\rho_g u^2$, where $\rho_g$ is the density of the gas, and that tries to flatten it. Surface tension holds it together. The pressure inside a round drop of diameter $d$ is higher than outside by $4\sigma/d$, where $\sigma$ is the surface tension (that's the Laplace pressure, $2\sigma/(d/2) = 4\sigma/d$), and that pressure is what keeps it round. If the push of the gas is small next to the Laplace pressure, the drop wobbles and stays whole. If it's comparable, the drop flattens, blows out into a thin bag and bursts into smaller drops. So the number that matters is the ratio of the two,

$$\frac{\tfrac12\rho_g u^2}{4\sigma/d} = \frac{\rho_g u^2 d}{8\sigma}$$

By convention the 8 is dropped, and what's left is the [[weber-number]]:

$$\text{We} = \frac{\rho_g u^2 d}{\sigma}$$

Experiments with single drops blown on by a sudden stream of gas find that they break up once We is above about 12 (the exact figure moves a little with the liquid's viscosity and with how suddenly the drop meets the stream). At We = 12 our ratio of pressures is $12/8 = 1.5$, so the drop gives way when the two are about equal, as you'd expect.

Turn it around and we have the largest drop the stream will leave whole:

$$d_{\max} = \frac{\text{We}_c\,\sigma}{\rho_g u^2}, \qquad \text{We}_c \approx 12$$

The $u^2$ underneath is why the shear coaxial element drives fast gas past slow liquid: double the relative speed and the surviving drops are a quarter the size. The $\rho_g$ is the reason a chamber at high pressure is a good place to break up drops. Put numbers in. Gas at 100 bar and 2,500 K, with a molar mass of 22 g/mol, has a density

$$\rho_g = \frac{p\,\mathcal{M}}{R_u T} = \frac{10^7 \times 0.022}{8.314 \times 2{,}500} = 10.6\,\text{kg/m}^3$$

about nine times that of air at sea level, hot as it is. Take $\sigma = 0.02\,\text{N/m}$ for hot kerosene (at room temperature it's about 0.026) and a relative speed of 40 m/s:

$$d_{\max} = \frac{12 \times 0.02}{10.6 \times 40^2} = 1.4\times10^{-5}\,\text{m} = 14\,\mu\text{m}$$

In sea-level air at the same speed, $\rho_g = 1.2\,\text{kg/m}^3$, the same sum gives 125 µm.

I should say what this number is and isn't. It's the size above which the stream will keep tearing a drop apart. It isn't the size of the drops in a real spray, which come in a wide spread of sizes, partly because a drop that has just been made speeds up toward the speed of the gas around it, so its $u$ falls and the tearing stops. What the Weber number gives us is the scale, from a few micrometers to a few tens, and the way it moves with speed, density and surface tension. Breaking a liquid into drops this way is called [[atomization]], and it's the first of the four things that have to happen in the chamber.

```problem
id: breakup-size
level: 2
params:
  p: {range: [50, 200], step: 10}
  T: {range: [1500, 3000], step: 100}
  M: {int: [20, 26]}
  sg: {choice: [0.015, 0.02, 0.025]}
  u: {range: [20, 80], step: 5}
derived:
  rho: p * 1e5 * M / 1000 / (Ru * T)
  q: rho * u^2
  dmax: 1e6 * 12 * sg / q
  dm: 12 * sg / q
require: dmax > 3 && dmax < 100
prompt: |
  Near an injector face the gas is at ${{p}}\,\text{bar}$ and ${{T}}\,\text{K}$, with a molar mass of ${{M}}\,\text{g/mol}$. Fuel drops with a surface tension of ${{sg}}\,\text{N/m}$ move through it at ${{u}}\,\text{m/s}$ relative to the gas. Taking a critical Weber number of 12, what is the largest drop that survives, in micrometers?
answer: dmax
unit: µm
hints:
  - The gas density is $\rho_g = p\mathcal{M}/(R_u T)$, with $p$ in pascals and $\mathcal{M}$ in kg/mol.
  - Then $d_{\max} = 12\,\sigma/(\rho_g u^2)$.
solution: |
  First the density of the gas, with the pressure in pascals and the molar mass in kg/mol:

  $$\rho_g = \frac{p\mathcal{M}}{R_u T} = \frac{ {{p}}\times10^5 \times {{M}}\times10^{-3} }{8.314 \times {{T}} } \approx {{rho:4}}\,\text{kg/m}^3$$

  Then set the Weber number to its critical value and solve for $d$:

  $$d_{\max} = \frac{12\,\sigma}{\rho_g u^2} = \frac{12 \times {{sg}} }{ {{rho:4}} \times {{u}}^2 } \approx {{dm:e2}}\,\text{m} = {{dmax:3}}\,\mu\text{m}$$

  Faster gas or denser gas makes this smaller; a liquid with a higher surface tension holds together in bigger drops.
```

## How long a drop lasts

A drop of kerosene some tens of micrometers across is now sitting in gas at 3,000 K or more. Heat flows into it, the liquid at its surface boils off, and the drop shrinks. How long does it take to disappear?

Start with how fast heat gets in. Say the gas far from the drop is hotter than the drop's surface by $\Delta T$, and for now let the gas sit still around the drop, so the heat arrives by conduction alone. In steady state the same heat flow $Q$ passes through every spherical shell around the drop, from far away in to its surface. Through a shell of radius $r$ (a radius here, not the mixture ratio), Fourier's law says $Q = 4\pi r^2\,k\,dT/dr$, where $k$ is the [[thermal-conductivity|thermal conductivity]] of the gas. So $dT/dr = Q/(4\pi k r^2)$, and integrating from the surface, $r_s = d/2$, out to infinity, where the temperature has risen by $\Delta T$,

$$\Delta T = \frac{Q}{4\pi k}\int_{r_s}^{\infty}\frac{dr}{r^2} = \frac{Q}{4\pi k\,r_s} \qquad\Longrightarrow\qquad Q = 4\pi k\,r_s\,\Delta T = 2\pi k\,d\,\Delta T$$

Look at that: the heat flow goes as the drop's diameter, not its surface area. A small drop has less surface, but the temperature changes by $\Delta T$ within a distance of about its own radius, so the gradient at its surface is steeper, and the two effects leave $Q \propto d$.

Each kilogram that evaporates takes the [[latent-heat|latent heat]] $h_{fg}$ with it, so the drop loses mass at $Q/h_{fg}$. Its mass is $\rho_l\,\pi d^3/6$, with $\rho_l$ the density of the liquid. That's enough to say how fast it shrinks, and the neatest thing to follow is the square of its diameter.

:::think
At what rate does $d^2$ fall?

```formula
lhs: -\frac{d(d^2)}{dt}
answer: 8 * k * dT / (rl * h)
vars: [k, dT, rl, h, d]
symbols: {dT: \Delta T, rl: \rho_l, h: 'h_{fg}'}
catch:
  - answer: 4 * k * dT / (rl * h * d)
    say: That's how fast the diameter itself shrinks. One more step takes you to its square.
  - answer: 4 * k * dT / (rl * h)
    say: That's the diameter times its own rate. The derivative of the square has a 2 in it.
  - answer: -8 * k * dT / (rl * h)
    say: The size is right. We've asked how fast it falls, so the minus sign is already on the left.
```

---

The rate of change of the drop's mass is $\rho_l\,(\pi/2)\,d^2\,\dot d$. Set the loss equal to $Q/h_{fg}$:

$$\rho_l\,\frac{\pi}{2}\,d^2\,\frac{dd}{dt} = -\frac{2\pi k\,d\,\Delta T}{h_{fg}}$$

Divide both sides by $\rho_l\,\pi d/2$ and one power of $d$ stays on the left, $d\,\dot d = -4k\Delta T/(\rho_l h_{fg})$. That left side is half the derivative of $d^2$, so

$$\frac{d(d^2)}{dt} = -\frac{8k\,\Delta T}{\rho_l h_{fg}}$$
:::

Look at the right-hand side. It doesn't depend on $d$ at all, so it's a constant, and we'll call its size $K$. The square of the diameter falls at a steady rate, which is the [[d-squared-law]]:

:::key[The d² law]
$$d^2 = d_0^2 - K t, \qquad t_\text{life} = \frac{d_0^2}{K}$$

A drop's lifetime goes as the square of its starting diameter.
:::

Now put in kerosene. The gas around the drop conducts at about $k = 0.15\,\text{W/(m·K)}$, roughly six times air at room temperature, because it's hot. Take $\Delta T = 3{,}000\,\text{K}$, $\rho_l = 800\,\text{kg/m}^3$ and $h_{fg} = 0.3\,\text{MJ/kg}$:

$$K = \frac{8 \times 0.15 \times 3{,}000}{800 \times 3\times10^5} = 1.5\times10^{-5}\,\text{m}^2/\text{s} = 15\,\text{mm}^2/\text{s}$$

That's too big, and I can say why. The vapor leaving the drop flows outward, and it carries heat back out with it, against the conduction coming in, so only part of the heat that sets off toward the drop arrives. Doing the conduction with that outward flow included (the derivation is below) multiplies $K$ by $\ln(1 + B)/B$, where $B = c_p\Delta T/h_{fg}$ compares the heat needed to warm the vapor with the heat needed to make it. With $c_p \approx 2{,}000\,\text{J/(kg·K)}$, $B = 2{,}000 \times 3{,}000/(3\times10^5) = 20$, and $\ln(1 + B)/B = 3.04/20 = 0.15$, which brings $K$ down to about $2\,\text{mm}^2/\text{s}$. I've also left out the time it takes to warm a cold drop up to its boiling point before any of this starts. For comparison, burning drops of kerosene-like fuels in air at atmospheric pressure measure about $1\,\text{mm}^2/\text{s}$. I'll use $K \approx 2\,\text{mm}^2/\text{s}$ as a working figure for a chamber, and I wouldn't trust it to better than a factor of two either way.

:::derivation[Where the factor ln(1 + B)/B comes from]
Let the vapor leave the drop at a mass flow $\dot m_v$, the same through every shell. Across a shell the conducted heat now has two jobs: it warms the outflowing vapor, and what reaches the surface evaporates more liquid. Measuring the vapor's heat from the surface temperature $T_s$, the heat conducted inward through radius $r$ must equal what the vapor carries out plus what the surface uses:

$$4\pi r^2 k\,\frac{dT}{dr} = \dot m_v\left[c_p(T - T_s) + h_{fg}\right]$$

At the surface, $T = T_s$, this says all the conducted heat goes into evaporation, as before. Separate the variables:

$$\frac{dT}{c_p(T - T_s) + h_{fg}} = \frac{\dot m_v}{4\pi k}\,\frac{dr}{r^2}$$

and integrate from the surface, where $T = T_s$, to far away, where $T = T_s + \Delta T$. The left side gives $\frac{1}{c_p}\ln\dfrac{c_p\Delta T + h_{fg}}{h_{fg}} = \frac{1}{c_p}\ln(1 + B)$ and the right side gives $\dot m_v/(4\pi k\,r_s)$. So

$$\dot m_v = \frac{4\pi k\,r_s}{c_p}\ln(1+B) = \frac{2\pi k\,d}{c_p}\ln(1+B)$$

where before we had $2\pi k\,d\,\Delta T/h_{fg} = (2\pi k\,d/c_p)\,B$. The same steps as above then give $K = \dfrac{8k}{\rho_l c_p}\ln(1 + B)$, and when $B$ is small, $\ln(1 + B) \approx B$ and we're back to $8k\Delta T/(\rho_l h_{fg})$.
:::

## Drops against the clock

What does $K \approx 2\,\text{mm}^2/\text{s}$ mean for our millisecond and a half? A 30 µm drop has $d_0^2 = 900\,\mu\text{m}^2 = 9\times10^{-4}\,\text{mm}^2$, and lasts $9\times10^{-4}/2 = 4.5\times10^{-4}\,\text{s}$, or 0.45 ms. A 50 µm drop lasts 1.25 ms, which is most of the stay time. A 100 µm drop lasts 5 ms, and would still be liquid long after the gas around it had left the nozzle. So the injector has to get the drops down to a few tens of micrometers, and the Weber number said that's the scale a fast, dense stream can manage. The drawing puts the whole schedule together.

::figure[The four jobs between the injector face and the throat, and the time they have. The zones are drawn one after another, but in a real chamber they overlap. Below, against the same 1.5 ms, the lifetimes of three drops from the d² law with $K = 2\,\text{mm}^2/\text{s}$.]{src="figures/injection-ignition-chamber.svg" alt="A thrust chamber in section from the injector face to the throat. Jets break up next to the face, the drops shrink as they evaporate, the vapors mix and burn, and the burned gas speeds up toward the throat. A dotted fuel-rich layer runs along the wall. Below, a time scale from 0 to 1.5 milliseconds, when the gas reaches the throat; a 30 micrometer drop lasts about 0.45 ms, a 50 micrometer drop about 1.25 ms, and a 100 micrometer drop about 5 ms, off the scale."}

:::think
A drop starts at $d_0$ and obeys the d² law. When its diameter has fallen to half, what fraction of its lifetime has gone, and what fraction of its mass?

---

Put $d = d_0/2$ into $d^2 = d_0^2 - Kt$: then $Kt = d_0^2 - d_0^2/4 = \tfrac34 d_0^2$, so $t = \tfrac34\,d_0^2/K$, three quarters of its life. The mass goes as $d^3$, so one eighth of it is left, and seven eighths has evaporated. A drop looks big for most of its life and then vanishes quickly at the end, while its mass goes away much more evenly.
:::

Hydrogen makes life easier here, and it's the reason those engines get by with a smaller $L^*$. In most hydrogen engines the hydrogen has been through the cooling jacket or a preburner and arrives at the injector as a gas, so there are no hydrogen drops at all, only the oxygen to evaporate. I should also own up to a bigger simplification. A chamber at 100 bar is above the critical pressure of oxygen (50 bar) and well above that of kerosene (roughly 20 bar). Above its critical pressure a liquid that warms up never boils. It has no sharp surface and no latent heat, and a "drop" becomes a dense, cold blob that diffuses into the gas around it. So the d² law describes a chamber only roughly. What it gets right is the scale, and the way the time goes as the square of the size.

```problem
id: droplet-lifetime
level: 1
quick: true
params:
  d0: {range: [10, 120], step: 5}
  K: {choice: [1, 1.5, 2, 3]}
derived:
  t: d0^2 / (1000 * K)
  tsec: t / 1000
prompts:
  - |
    A fuel drop ${{d0}}\,\mu\text{m}$ across evaporates following the d² law with $K = {{K}}\,\text{mm}^2/\text{s}$. How long does it last, in milliseconds?
  - |
    How long, in ms, does a ${{d0}}\,\mu\text{m}$ drop take to evaporate completely if $d^2 = d_0^2 - Kt$ with $K = {{K}}\,\text{mm}^2/\text{s}$?
answer: t
unit: ms
hints:
  - The lifetime is $d_0^2/K$. Put $d_0$ in millimeters so the units cancel.
solution: |
  In millimeters, to match $K$, the drop is $d_0 = {{d0}}\times10^{-3}\,\text{mm}$ across, so

  $$t = \frac{d_0^2}{K} = \frac{({{d0}}\times10^{-3})^2}{ {{K}} } = {{tsec:e3}}\,\text{s} \approx {{t:3}}\,\text{ms}$$

  Compare it with a stay time of about 1.5 ms in a kerosene chamber: a drop has to be gone well before the gas reaches the throat.
```

```problem
id: finish-the-chamber
level: 1
params:
  d0: {range: [41, 47], step: 1}
  At: {range: [0.04, 0.07], step: 0.005}
  Dc: {range: [0.38, 0.5], step: 0.02}
derived:
  tl: round(d0^2 / 2000, 3)
  ts: round(tl / 0.6, 2)
  Ls: 0.4212 * 1770 * ts / 1000
  V: Ls * At
  Ac: pi * Dc^2 / 4
  len: V / Ac
  cr: Ac / At
require: cr > 2.2 && cr < 4
prompt: |
  This one is half done, and you finish it.

  A new injector for a kerosene engine ($c^* = 1{,}770\,\text{m/s}$, $\Gamma = 0.649$) has been photographed at work, and the largest drops it makes are ${{d0}}\,\mu\text{m}$ across. The throat has an area of ${{At}}\,\text{m}^2$ and the chamber is a cylinder ${{Dc}}\,\text{m}$ across. How long does the chamber have to be?

  **First,** the largest drops last the longest. With $K = 2\,\text{mm}^2/\text{s}$ they're gone after

  $$\frac{d_0^2}{K} = \frac{({{d0}}\times10^{-3})^2}{2}\,\text{s} \approx {{tl}}\,\text{ms}$$

  **Second,** their vapor still has to mix and burn, so we'd like them gone by the time 60% of the stay time is up. That makes the stay time ${{tl}}/0.6 \approx {{ts}}\,\text{ms}$.

  **Third,** find the cylinder that holds the gas for that long. (Ignore the volume of the converging part.)
answer: len
unit: m
tolerance: 0.03
hints:
  - The stay time fixes the characteristic length, $L^*$, and that's a volume divided by an area you know.
solution: |
  Turn $t_s = L^*/(\Gamma^2 c^*)$ around, with the time in seconds:

  $$L^* = \Gamma^2 c^*\,t_s = 0.4212 \times 1{,}770 \times {{ts}}\times10^{-3} \approx {{Ls:4}}\,\text{m}$$

  The chamber's volume is that times the throat area, and its length is the volume divided by its own cross-section, $\pi \times {{Dc}}^2/4 \approx {{Ac:4}}\,\text{m}^2$:

  $$\ell = \frac{L^* A_t}{A_c} = \frac{ {{Ls:4}} \times {{At}} }{ {{Ac:4}} } \approx {{len:3}}\,\text{m}$$

  Look at how hard the drop size drives this. The lifetime goes as its square, so an injector that made drops 10% larger would want a chamber 21% longer. Kerosene engines are built with $L^*$ of roughly 1.0 to 1.3 m, so yours is where it ought to be. Still, $K$ is only good to a factor of two, and I'd remember that before I cut the metal.
```

```problem
id: cold-flow-rig
level: 3
params:
  uc: {range: [35, 60], step: 5}
  k: {choice: [0.6, 0.65, 0.7, 0.75, 1.3, 1.35, 1.4, 1.45]}
  rg: {range: [8, 12], step: 0.5}
  ue: {range: [16, 28], step: 1}
derived:
  dc: round(k * 12 * 0.072 / (1.2 * uc^2) * 1e6, -1)
  WeR: 1.2 * uc^2 / 0.072
  WeN: round(WeR * dc * 1e-6, 2)
  de: round(WeN * 0.02 / (rg * ue^2) * 1e6, 1)
  life: de^2 / 2000
  left: 1.5 - life
require: life < 3.2 && abs(left) > 0.12
prompt: |
  Before an injector sees fire it's run on water in the open air, where it can be photographed. In this test the water ($\sigma = 0.072\,\text{N/m}$) met air of density $1.2\,\text{kg/m}^3$ at ${{uc}}\,\text{m/s}$, and the largest drops in the pictures were ${{dc}}\,\mu\text{m}$ across.

  In the engine the liquid will be hot kerosene ($\sigma = 0.02\,\text{N/m}$) and the gas around it will have a density of ${{rg}}\,\text{kg/m}^3$ and move past the drops at ${{ue}}\,\text{m/s}$. The gas stays in the chamber for $1.5\,\text{ms}$, and drops there evaporate with $K = 2\,\text{mm}^2/\text{s}$. How much of that time is left when the largest drops have gone? Give it in milliseconds, and make it negative if they outlast the stay.
answer: left
unit: ms
abs: 0.06
hints:
  - The water drops and the kerosene drops are different sizes. What number is the same for the largest survivor in both?
  - Use the Weber number the pictures give you, and not the textbook's 12.
solution: |
  The pictures don't show the drops the engine will have. They show how hard a drop of this injector's spray can be blown on before it breaks, and that's a Weber number, which carries over from one liquid and gas to another. In the rig the largest survivors were at

  $$\text{We} = \frac{\rho_g u^2 d}{\sigma} = \frac{1.2 \times {{uc}}^2 \times {{dc}}\times10^{-6}}{0.072} \approx {{WeN}}$$

  The same number in the engine gives

  $$d = \frac{\text{We}\,\sigma}{\rho_g u^2} = \frac{ {{WeN}} \times 0.02}{ {{rg}} \times {{ue}}^2}\,\text{m} \approx {{de}}\,\mu\text{m}$$

  A drop of that size lasts $d^2/K = ({{de}}\times10^{-3})^2/2$ seconds, or about ${{life:3}}\,\text{ms}$. Out of 1.5 that leaves ${{left:.2f}}\,\text{ms}$. If it's negative, liquid is reaching the throat, and the first thing I'd ask for is a faster stream, because the lifetime goes as the fourth power of the speed. If it's a little above zero I still wouldn't sleep well, with $K$ known only to a factor of two.
```

## Mixing, and what poor mixing costs

Once both propellants are vapor, they still have to meet. The elements put fuel and oxidizer side by side on the scale of the spacing between holes, millimeters to centimeters, and turbulence in the chamber has to stir them together the rest of the way, down to the scale of molecules. Mixing is never perfect. The gas reaching the throat is streaky, some of it richer in fuel than the design mixture and some leaner.

That costs performance, whichever way a streak is off. The [[characteristic-velocity|characteristic velocity]], $c^*$, depends on the mixture ratio along a curve that rises to a peak and falls beyond it, bending downward over the range engines use. Picture two streaks, one a little richer than the design mixture and one a little leaner, each going out through its share of the throat. Roughly, the engine gets the average of their two values of $c^*$, and on a curve that bends downward the average of two points lies below the curve at the average mixture. So the streaky engine gets less $c^*$ than the same propellants would give mixed evenly, and it runs as if they were a little worse than they are.

The grade for this is the [[combustion-efficiency|c* efficiency]], the measured $c^*$ over the ideal one for the same propellants at the same overall mixture ratio,

$$\eta_{c^*} = \frac{c^*_\text{meas}}{c^*_\text{ideal}} = \frac{p_c A_t/\dot m}{c^*_\text{ideal}}$$

and it's the standard check on an injector because everything in it can be measured on the stand. If our chamber, with $A_t = 0.0547\,\text{m}^2$ and $300\,\text{kg/s}$ flowing, reached only 94 bar instead of 97, its $c^*$ would be $94\times10^5 \times 0.0547/300 = 1{,}714\,\text{m/s}$, an efficiency of $1{,}714/1{,}770 = 97\%$. Good engines reach 95 to 99%. The loss comes from drops that didn't finish, from streaks of the wrong mixture, and from heat lost to the walls.

Some of the streakiness is put there on purpose. The wall is usually copper, and it survives the gas only because of the cooling behind it and a thin layer of cooler gas against it ([engine cooling](lesson:engine-cooling)). So injectors run the outer ring of elements [[fuel-rich]], or squirt extra fuel along the wall as [[film-cooling|film cooling]], and the gas touching the metal is cooler and short of oxygen. That fuel has to come out of the engine's total, and that shifts the core. Say the engine as a whole runs at mixture ratio $r = \dot m_o/\dot m_f$, and a fraction $f$ of the fuel goes into the layer at the wall. Then the core gets all of the oxidizer, $r\dot m_f$, and only $(1 - f)\dot m_f$ of the fuel, so its mixture ratio is

$$r_\text{core} = \frac{r\,\dot m_f}{(1 - f)\,\dot m_f} = \frac{r}{1 - f}$$

Try a methane engine at $r = 3.6$, and take a generous case where a tenth of the fuel goes to the wall: $r_\text{core} = 3.6/0.9 = 4.0$. The [[stoichiometric-ratio]] for methane, where every atom of fuel is burned and no oxygen is left over, is 3.99. So the core of that engine is running at stoichiometric, while the engine's overall figure says it's comfortably fuel-rich.

:::rule[Rules of thumb for an injector]
- Pressure drop across the injector 15 to 20% of $p_c$: fast jets, and a feed system that can't push the chamber around ([turbopumps and feed systems](lesson:turbopumps-feed)).
- $L^*$ by propellant: about 1.0 to 1.3 m for kerosene, 0.75 to 1.0 m for hydrogen.
- Drops of a few tens of micrometers at most, since their lifetime goes as $d_0^2$.
- The jets of each element balanced, so its spray goes down the chamber and not into the wall.
- A fuel-rich outer ring or a fuel film for the wall, paid for with a percent or two of $I_{sp}$.
- Proven stable on the test stand, with bombs, before it flies (the next two sections).
:::

```problem
id: film-core-ratio
level: 2
cases:
  - {fuel: methane, r: 3.6, st: 3.99}
  - {fuel: kerosene, r: 2.36, st: 3.42}
  - {fuel: hydrogen, r: 6.0, st: 7.94}
params:
  f: {range: [0.03, 0.15], step: 0.01}
derived:
  pct: 100 * f
  rc: r / (1 - f)
prompt: |
  An engine burning {{fuel}} with liquid oxygen runs at an overall mixture ratio of ${{r}}$. ${{pct:int}}\%$ of its fuel is injected along the wall as a film and stays out of the core. What mixture ratio does the core of the chamber run at? (The stoichiometric ratio for {{fuel}} is ${{st}}$.)
answer: rc
hints:
  - The core gets all of the oxidizer and only the fraction $1 - f$ of the fuel.
solution: |
  The core gets all of the oxidizer, $r\dot m_f$, and the fuel that's left after the film, $(1 - f)\dot m_f$. So

  $$r_\text{core} = \frac{r}{1 - f} = \frac{ {{r}} }{ 1 - {{f}} } = {{rc:3}}$$

  Set that against the stoichiometric ${{st}}$: the core always runs leaner than the engine's overall figure, and a generous film pushes it toward the point where no fuel is left over, or past it.
```

```problem
id: streaks-or-drops
level: 3
cases:
  - {r1: 1.6, r2: 2.6, c1: 1679, c2: 1807, ph: 19}
  - {r1: 1.6, r2: 3.0, c1: 1679, c2: 1782, ph: 35}
  - {r1: 1.8, r2: 2.6, c1: 1745, c2: 1807, ph: 25}
  - {r1: 2.2, r2: 3.2, c1: 1805, c2: 1765, ph: 80}
params:
  mdot: {range: [250, 350], step: 10}
  At: {range: [0.05, 0.06], step: 0.001}
  x: {range: [10, 50], step: 2}
derived:
  pr: 100 - ph
  cst: ph / 100 * c1 + (1 - ph / 100) * c2
  lst: 1811 - cst
  pc: round(mdot * (cst - x) / At / 1e5, 1)
  cm: pc * 1e5 * At / mdot
  un: cst - cm
  tot: 1811 - cm
  eff: 100 * cm / 1811
prompt: |
  A kerosene engine on the stand burns ${{mdot}}\,\text{kg/s}$ at an overall O/F of 2.36, through a throat of ${{At}}\,\text{m}^2$, and the chamber pressure settles at ${{pc}}\,\text{bar}$. That's less than it should be. One camp says the injector mixes badly. The other says some of the kerosene is leaving as liquid.

  A probe in the plume finds two kinds of streak: about ${{ph}}\%$ of the flow is at O/F ${{r1:.1f}}$ and the other ${{pr}}\%$ at O/F ${{r2:.1f}}$. For the ideal $c^*$ of kerosene and oxygen you have

  | O/F | 1.6 | 1.8 | 2.2 | 2.36 | 2.6 | 3.0 | 3.2 |
  |:--|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
  | $c^*$ (m/s) | 1,679 | 1,745 | 1,805 | 1,811 | 1,807 | 1,782 | 1,765 |

  How many meters per second of $c^*$ are missing that the streaks don't account for?
answer: un
unit: m/s
abs: 4
hints:
  - What $c^*$ did the engine really reach? The stand measured everything you need.
  - Two streaks that each burned perfectly would share the throat, and the engine would get the average of their two values, weighted by flow.
solution: |
  Start with what the engine got. Everything in $c^* = p_c A_t/\dot m$ was measured:

  $$c^* = \frac{ {{pc}}\times10^5 \times {{At}} }{ {{mdot}} } \approx {{cm:4}}\,\text{m/s}$$

  against the 1,811 that an even mixture would give, an efficiency of ${{eff:3}}\%$ with ${{tot:.0f}}\,\text{m/s}$ gone.

  Now ask what the streaks would cost if every drop had burned. Each streak goes out through its share of the throat at its own $c^*$, so the engine would get the average, weighted by flow:

  $$ {{ph}}\% \times {{c1}} + {{pr}}\% \times {{c2}} \approx {{cst:.0f}}\,\text{m/s}$$

  That's ${{lst:.0f}}\,\text{m/s}$ of the loss, and it's the mixing camp's share. The other ${{un:.0f}}\,\text{m/s}$ has to come from something else, liquid that didn't finish or heat that went into the wall. The two cures differ, so it's worth knowing which share is bigger before you spend money. Finer drops or a longer chamber help the second kind, and a longer chamber does much less for streaks that are centimeters wide.
```

## When the burning feeds a wave

A chamber is a closed can of hot gas, and a closed can rings. Tap it, in effect, and pressure waves bounce around inside at the [[speed-of-sound|speed of sound]], at the chamber's own acoustic frequencies. Usually the ringing dies away, because the gas leaving through the throat and rubbing on the walls carries the energy off. But the gas isn't just sitting there. It's burning, releasing heat at an enormous rate, and if some of that heat finds its way into the wave, the wave can grow until it wrecks the engine. That's high-frequency [[combustion-instability|combustion instability]].

How can heat feed a wave? Follow a small parcel of gas as the wave passes. The pressure on it rises and falls, so it's squeezed and then let go. On its own that does no net work: the wave puts energy in squeezing the parcel and gets it back as the parcel expands. Now let the parcel release some heat while this goes on, which makes it expand. If the heat goes in while the pressure is high, the parcel expands against a high pressure and pushes back on the wave harder than it was pushed, so over a cycle it does net work on the wave. It's the same reason a car engine gives out work: its fuel burns near the top of the compression, when the pressure is highest. If the heat goes in while the pressure is low, the parcel takes energy out of the wave instead. Lord Rayleigh worked this out in the 1870s, for flames that make tubes sing, and it's called the [[rayleigh-criterion|Rayleigh criterion]].

To put it in symbols, let the pressure swing as $\delta p = P\cos\omega t$ and the extra heat release follow it with a delay $\tau$, $\delta\dot q = Q\cos\omega(t - \tau)$. The wave gains energy when the product $\delta p\,\delta\dot q$ is positive on average over a cycle. Multiply the two and use $\cos A\cos B = \tfrac12[\cos(A - B) + \cos(A + B)]$. The second term swings at $2\omega$ and averages to zero, and the first doesn't depend on time at all:

$$\overline{\delta p\,\delta\dot q} = \tfrac12\,P Q\cos\omega\tau$$

So the heat drives the wave when $\cos\omega\tau > 0$, that is, when the delay is within a quarter of a period of zero, or of one whole period, or two, and it damps the wave in between. Whether the wave actually grows depends on whether the driving beats the losses.

What frequencies are we talking about? The tangential mode, a pressure crest swinging around the chamber, we met in [turbopumps and feed systems](lesson:turbopumps-feed): $f_T \approx 1.84\,a/(\pi D)$. There's also a longitudinal mode, a wave running between the injector face and the throat. The face is a wall, and the throat, choked, reflects a wave nearly as a wall would, so half a wavelength fits between them, $\lambda = 2\ell$, and $f_L = a/\lambda = a/(2\ell)$. In our chamber the speed of sound is $a = \sqrt{\gamma R T_c} = 1{,}260\,\text{m/s}$, the diameter is 0.45 m and the distance from face to throat is about half a meter:

$$f_T \approx \frac{1.84 \times 1{,}260}{\pi \times 0.45} = 1{,}640\,\text{Hz}, \qquad f_L \approx \frac{1{,}260}{2 \times 0.5} = 1{,}260\,\text{Hz}$$

:::think
The tangential mode of our chamber has a period of $1/1{,}640\,\text{Hz} = 0.61\,\text{ms}$. Set that beside the times we've worked out for the processes that release the heat. What does it suggest about which engines will be unstable?

---

A 30 µm drop lasts about 0.45 ms, a 50 µm drop over a millisecond, and the gas stays 1.5 ms. The processes that turn liquid into burned gas take from a fraction of a period to a few periods. A passing pressure peak changes how fast they run, since it compresses and heats the gas around the drops, and the change in heat release comes out a delay later that's comparable to the period. So nothing makes the delay safely small, or safely half a period. Whether an engine sings depends on its drop sizes, its jet speeds and where along the chamber the heat comes out, which is to say on the details of its injector.
:::

The same kind of loop, with slower parts, gives the low-frequency instability called chugging, where the feed lines and the chamber push on each other through the injector, and [[pogo-oscillation|pogo]], where the whole vehicle joins in ([oscillations](lesson:oscillations)). Each is a feedback loop with a delay in it, and each grows when what comes back around arrives in step.

```problem
id: two-limits-on-a-drop
level: 3
params:
  D: {range: [0.5, 1.1], step: 0.05}
  Ls: {range: [0.9, 1.3], step: 0.05}
derived:
  f: 1.84 * 1260 / (pi * D)
  T: round(1000 / f, 3)
  t1: 0.75 * T
  ts: 1000 * Ls / (0.4212 * 1770)
  t2: 0.6 * ts
  tm: min(t1, t2)
  d: 1000 * sqrt(2 * tm / 1000)
  d1: 1000 * sqrt(2 * t1 / 1000)
  d2: 1000 * sqrt(2 * t2 / 1000)
require: abs(t1 / t2 - 1) > 0.12
prompt: |
  The injector of a kerosene engine is hard to make, and the shop would like bigger holes, which means bigger drops. The chamber is ${{D}}\,\text{m}$ across with $L^* = {{Ls}}\,\text{m}$, $c^* = 1{,}770\,\text{m/s}$ and $\Gamma = 0.649$, and the speed of sound in it is $1{,}260\,\text{m/s}$. Take $K = 2\,\text{mm}^2/\text{s}$.

  You set two conditions. The drops must be gone within 60% of the stay time, so that their vapor can mix and burn. And the burning mustn't feed the first tangential mode. For that you take the delay between a pressure peak and the extra heat it causes to be the lifetime of a drop. Today that's a little over a quarter of the mode's period, which is safe, and it has to stay within that same safe stretch.

  What's the largest drop you can allow, in micrometers?
answer: d
unit: µm
tolerance: 0.025
hints:
  - The heat damps the wave while $\cos\omega\tau$ is negative. At what fraction of a period does that end?
  - Each condition is a longest lifetime. Find both, and see which one bites.
solution: |
  Both conditions limit a drop's lifetime, so turn each into a time.

  The heat damps the wave as long as $\cos\omega\tau < 0$, which runs from a quarter of a period to three quarters. The mode is at $f_T \approx 1.84\,a/(\pi D) = 1.84 \times 1{,}260/(\pi \times {{D}}) \approx {{f:4}}\,\text{Hz}$, a period of ${{T}}\,\text{ms}$, so the lifetime may go up to $0.75 \times {{T}} \approx {{t1:3}}\,\text{ms}$.

  The stay time is $t_s = L^*/(\Gamma^2 c^*) \approx {{ts:3}}\,\text{ms}$, and 60% of that is ${{t2:3}}\,\text{ms}$.

  The shorter one decides, ${{tm:3}}\,\text{ms}$, and $d_0 = \sqrt{K t}$ turns it into a size:

  $$d_0 = \sqrt{2 \times {{tm:3}}\times10^{-3}}\,\text{mm} \approx {{d:3}}\,\mu\text{m}$$

  The mode by itself would have allowed ${{d1:3}}\,\mu\text{m}$, and the stay time by itself ${{d2:3}}$. A wide chamber has a slow mode and leaves you more room. The delay in a real chamber is a rougher thing than one drop's lifetime, so a number like this tells you which way to be nervous. It takes a bomb test to say that the engine is stable.
```

## Keeping a chamber quiet

High-frequency instability does its damage at the wall. In [engine cooling](lesson:engine-cooling) we'll find that most of the temperature drop from flame to coolant happens across a thin layer of slow gas against the wall, 84% of it in that lesson's example. A strong wave drives gas back and forth along the wall and scrapes that layer thin, and the heat flux into the wall goes up by a large factor. The F-1's program manager described instability burning through the chamber in milliseconds.

So what can be done? For chugging, the answer from the turbopump lesson is a stiff injector. The manifold pressure is held by the pumps, so a rise $\delta p_c$ in the chamber changes the flow by

$$\frac{\delta\dot m}{\dot m} = -\frac{\delta p_c}{2\,\Delta p_{\text{inj}}}$$

and a large injector drop makes the flow deaf to the chamber. For the acoustic modes there are three other tools. One is the [[injector-baffle|baffle]]: walls standing out from the injector face that divide it into compartments, so that a wave can't swing around the chamber in the region near the face where most of the heat is released. Another is the acoustic cavity, a small volume of gas behind a narrow neck in the chamber wall, like the bottle that hums when you blow across it. It's tuned to the frequency of the troublesome mode, so that it soaks up energy at that frequency. The third is to change the injector itself, moving where and when the heat comes out. And since nobody trusts a prediction, an engine is proven by kicking it: a small explosive charge is set off inside the chamber during a firing. A stable engine shakes the disturbance off. An unstable one locks onto it.

The F-1 is the case everyone tells. Five of them lifted the Saturn V, and the instability problem took a team of combustion experts more than three years to solve, in a test program whose number of full-scale firings is usually quoted at about two thousand. The injector plate was flat, and by the time the problem was understood it was too late to reshape it. So copper baffles were added between the injector holes, dividing the face into compartments, and small bombs were set off in the chamber as the engine lit, to show that the baffles would bring it back. They did. From 1967 to 1973, 65 F-1 engines flew on 13 Saturn Vs, and none had a combustion instability problem.

## Lighting it

Now go back to the beginning, to before there's any flame at all. The chamber is cold, and propellant is about to pour into it at full rate within a fraction of a second. Something has to be burning when it arrives.

The easiest case is propellants that light themselves. A [[hypergolic-propellant|hypergolic]] pair, such as nitrogen tetroxide with a hydrazine fuel, ignites the instant the two liquids touch, so there's no igniter to fail. Spacecraft that must fire reliably after years in space use such pairs, which also stay liquid at room temperature.

Kerosene and oxygen don't light themselves, and one answer is to give them something that does. [[tea-teb|TEA-TEB]] is a mixture of triethylaluminum and triethylborane, and it bursts into flame on contact with oxygen. A small slug of it is pushed into the chamber ahead of the fuel, it burns with the oxygen, and the kerosene arriving behind it catches from that flame. The boron in it burns green, which is the green flash you can see in the first instant of a Merlin's start. The F-1 was lit the same way, from a cartridge of the fluid in its fuel line. The limit is that each start uses up a charge, so the number of starts an engine can make is set by how many it carries ([throttling and gimbaling](lesson:throttling-gimbaling)).

The other common answer is a [[torch-igniter|torch igniter]]: a small combustion chamber built into the injector, fed a little of each propellant and lit by a spark plug, whose flame shoots into the main chamber. It needs only electricity and a little propellant, so the engine can start as many times as it likes, which is what an [[engine-restart|engine restart]] in flight wants. The J-2 was lit by a spark-lit torch, and so are the RS-25, the RL10 and, according to SpaceX, Raptor. Soyuz does something older and simpler: before launch, pyrotechnic igniters are put up through the nozzles, one into each chamber, and fired at the start.

Whichever way the flame is made, the timing is what matters. The flame has to be there and burning steadily when the main propellants arrive, so a start runs as a sequence. The pumps and lines are chilled first, so the cryogenic propellants don't boil on warm metal. Then the flame is started, either by lighting a torch and confirming that it's burning or by sending a slug of TEA-TEB in ahead of the fuel, and the main flows are brought up only as fast as the flame can take them. Which propellant leads, and by how much, is chosen engine by engine.

## What a late flame does

Suppose the main valves open and propellant starts to come in at a fraction $x$ of its full flow $\dot m$, but the flame doesn't take hold until a time $\tau$ later. In that time a mass $x\dot m\,\tau$ collects in the chamber unburned, as liquid and mist. Then it lights.

Compare that mass with what the chamber normally holds. At full flow it holds $\dot m\,t_s$ of hot gas, which was the definition of the stay time, and that gas makes the design pressure $p_c$. At a given temperature and volume the pressure of a gas is in proportion to its mass, $p = mRT/V$. Suppose the collected propellant burns to the same hot gas, and burns so quickly that little of it gets out through the throat first.

:::think
What pressure does it make, as a multiple of the design pressure?

```formula
lhs: \frac{\Delta p}{p_c}
answer: x * tau / ts
vars: [x, tau, ts, mdot]
symbols: {tau: \tau, ts: t_s, mdot: \dot m}
catch:
  - answer: tau / ts
    say: That's for the valves wide open. Only a fraction x of the full flow was coming in.
  - answer: x * mdot * tau
    say: That's the mass that collected. Set it beside the mass the chamber holds when it's running.
  - answer: ts / (x * tau)
    say: Turn it over. A later flame should make a bigger spike.
```

---

The pressures are in the ratio of the masses, what collected to what the chamber normally holds:

$$\frac{\Delta p}{p_c} \approx \frac{x\dot m\,\tau}{\dot m\,t_s} = \frac{x\,\tau}{t_s}$$
:::

The flow has canceled, and what's left compares two times: how late the flame was, and how long gas stays in the chamber. The stay time is a millisecond and a half, so a delay of a few hundredths of a second is twenty or thirty stay times, and only a trickle of propellant has to come in during it to make a large number. That's a [[hard-start|hard start]]. The drawing after the example sets one beside a clean start.

:::example[A late flame]
Our kerosene chamber has $L^* = 1.1\,\text{m}$ and $c^* = 1{,}770\,\text{m/s}$. During a start, propellant comes in at 10% of its full flow for 30 ms before the flame takes hold. Roughly what pressure does the collected propellant make when it lights?

---

The stay time, from the first section, is $t_s = L^*/(\Gamma^2 c^*) = 1.1/(0.421 \times 1{,}770) = 1.48\times10^{-3}\,\text{s} = 1.48\,\text{ms}$. Then

$$\frac{\Delta p}{p_c} \approx \frac{x\tau}{t_s} = \frac{0.10 \times 30}{1.48} = 2.0$$

so about twice the design chamber pressure, before counting the flow still coming in, which adds about another 10%. I've been rough in both directions. If the collected propellant burns more slowly than a stay time, much of it escapes through the throat while it burns and the spike is smaller. If it has mixed as liquid or as a fine mist, it can detonate instead of burning, and then the local pressure is far higher than this, arriving as a shock against the injector face and the walls. Even the gentler figure, twice the design pressure, is more than a chamber is usually built to take, and hard starts are one of the classic ways of breaking engines on the test stand.
:::

::figure[Chamber pressure through two starts. In a clean start the igniter is burning before the main valves open, so the propellant burns as it arrives. In a hard start the flame comes late, and the shaded wedge stands for unburned propellant collecting (it isn't a pressure), until it lights all at once.]{src="figures/injection-ignition-start.svg" alt="Two traces of chamber pressure against time. Above, a clean start: the igniter is lit, then the main valves open, and the pressure rises smoothly to the design chamber pressure. Below, a hard start: the main valves open but the flame takes hold late, unburned propellant collects in the meantime, and when it lights the pressure spikes to about twice the design value, dips, and settles."}

```problem
id: hard-start-spike
level: 3
cases:
  - {prop: kerosene and liquid oxygen, cs: 1770}
  - {prop: methane and liquid oxygen, cs: 1850}
  - {prop: hydrogen and liquid oxygen, cs: 2300}
params:
  Ls: {range: [0.8, 1.3], step: 0.05}
  f: {range: [0.05, 0.2], step: 0.01}
  tau: {range: [10, 60], step: 5}
derived:
  pct: 100 * f
  ts: 1000 * Ls / (0.649^2 * cs)
  tsec: ts / 1000
  ratio: f * tau / ts
require: ratio > 0.8 && ratio < 6
prompt: |
  An engine burning {{prop}} has $L^* = {{Ls}}\,\text{m}$ and $c^* = {{cs}}\,\text{m/s}$ (take $\Gamma = 0.649$). During a start, propellant comes into the chamber at ${{pct:int}}\%$ of its full flow for ${{tau}}\,\text{ms}$ before the flame takes hold. If the collected propellant then burns almost at once, estimate the pressure it makes, as a multiple of the design chamber pressure.
answer: ratio
hints:
  - The chamber normally holds $\dot m\,t_s$ of gas at $p_c$, and pressure is in proportion to the mass of gas at a fixed temperature.
  - Find $t_s = L^*/(\Gamma^2 c^*)$ first.
solution: |
  First the stay time, which says how much gas the chamber normally holds:

  $$t_s = \frac{L^*}{\Gamma^2 c^*} = \frac{ {{Ls}} }{0.4212 \times {{cs}} } \approx {{tsec:e3}}\,\text{s} = {{ts:4}}\,\text{ms}$$

  The collected propellant is $x\dot m\tau$, with $x$ the fraction of full flow, and the chamber at $p_c$ holds $\dot m\,t_s$. Pressure goes with mass, so

  $$\frac{\Delta p}{p_c} \approx \frac{x\tau}{t_s} = \frac{ {{f}} \times {{tau}} }{ {{ts:4}} } \approx {{ratio:3}}$$

  The flow that is still coming in adds about ${{f}}\,p_c$ more. Slower burning would vent some of it through the throat and lower the peak; a detonation of pooled liquid could raise it far above this estimate.
```

```problem
id: slow-the-valve
level: 3
params:
  Tr: {range: [150, 300], step: 25}
  tau: {range: [30, 60], step: 5}
  Ls: {range: [0.9, 1.3], step: 0.05}
derived:
  ts: 1000 * Ls / (0.4212 * 1770)
  ratio: tau^2 / (2 * Tr * ts)
  Tn: tau^2 / (2 * ts)
require: ratio > 1.3
prompt: |
  Main valves don't snap open. Suppose the flow into the chamber climbs in a straight line from zero to its full value $\dot m$ over a time $T$, and the flame takes hold at a time $\tau$ after the valves begin to move, before they're all the way open. Whatever has come in by then burns at once.
steps:
  - ask: |
      What pressure does it make, as a multiple of the design chamber pressure? The gas stays in the chamber for $t_s$ in steady running.
    lhs: \frac{\Delta p}{p_c}
    answer: tau^2 / (2 * T * ts)
    vars: [tau, T, ts]
    symbols: {tau: \tau, ts: t_s}
    catch:
      - {answer: tau^2 / (T * ts), say: "That takes the flow at the last moment and uses it for the whole delay. It was smaller before that."}
      - {answer: tau / ts, say: "That's for valves that open at once."}
      - {answer: tau / (2 * ts), say: "That would be right if the valves were just reaching full flow when the flame came. How far open are they?"}
    hints:
      - Find the mass that has come in by the time $\tau$. The flow at a time $t$ is $\dot m\,t/T$.
    solution: |
      At a time $t$ the flow is $\dot m\,t/T$. Add it up until the flame arrives:

      $$\int_0^{\tau} \dot m\,\frac{t}{T}\,dt = \frac{\dot m\,\tau^2}{2T}$$

      In steady running the chamber holds $\dot m\,t_s$ of gas at the design pressure, and pressure goes with mass, so

      $$\frac{\Delta p}{p_c} \approx \frac{\tau^2}{2\,T\,t_s}$$

      The delay is squared now, because a later flame gets both a longer wait and a wider valve.
  - ask: |
      A kerosene engine has $L^* = {{Ls}}\,\text{m}$, $c^* = 1{,}770\,\text{m/s}$ and $\Gamma = 0.649$. Its valves take ${{Tr}}\,\text{ms}$ to open and the flame has been taking hold after ${{tau}}\,\text{ms}$. How big is the spike, as a multiple of the design pressure?
    answer: ratio
    tolerance: 0.03
    hints:
      - You need the stay time first, $t_s = L^*/(\Gamma^2 c^*)$.
    solution: |
      The stay time is $t_s = {{Ls}}/(0.4212 \times 1{,}770)$ seconds, or ${{ts:4}}\,\text{ms}$. With every time in milliseconds,

      $$\frac{\Delta p}{p_c} \approx \frac{ {{tau}}^2}{2 \times {{Tr}} \times {{ts:4}} } \approx {{ratio:3}}$$
  - ask: |
      You can't promise that the flame will come any sooner. What you can change is the valves. How long should they take to open, if the spike is to be no higher than the design pressure itself? Answer in milliseconds.
    answer: Tn
    unit: ms
    tolerance: 0.03
    solution: |
      Set the ratio to 1 and solve for the opening time:

      $$T = \frac{\tau^2}{2\,t_s} = \frac{ {{tau}}^2}{2 \times {{ts:4}} } \approx {{Tn:3}}\,\text{ms}$$

      It's a cheap fix with a cost of its own: the engine spends longer at low flow, where the injector is soft. The better fix, if you can get it, is a flame that's burning before the valves move, with a sensor that refuses to open them until it is.
```

## What a green flame means

There are two times you might see a rocket engine's flame turn green, and they mean nearly opposite things.

The first is at ignition. The boron in TEA-TEB burns green, so a kerosene engine lit that way shows a green flash in its first instant. That's the igniter doing its job, and it's over almost at once.

The second is in the middle of a burn or near its end, and it means copper is burning. Most [[regenerative-cooling|regeneratively cooled]] chambers are lined with copper alloys, because copper conducts heat so well ([engine cooling](lesson:engine-cooling)), and copper colors a flame green, which you may have seen in a flame test in a chemistry lab. Green in the exhaust late in a burn usually means metal from the engine, most likely the chamber wall, is going out of the nozzle.

How does an engine get there? Follow the fuel. In a regeneratively cooled engine the fuel, on its way to the injector, runs through channels in the chamber wall and carries away the heat coming through it. Now suppose the fuel supply starts to fail, with a tank running nearly dry or the pressure that pushes fuel into the pumps falling away, while the oxygen keeps coming. Three things go wrong at once, and all of them land on the wall. Less fuel flows through the cooling channels, so the same heat flux has less coolant to carry it, and the copper gets hotter. The mixture ratio climbs: with the oxygen flow held, a 10% fall in fuel takes a methane engine from $r = 3.6$ to $3.6/0.9 = 4.0$ overall, stoichiometric, and the core, which runs at $r/(1 - f)$ and so already leaner than the overall figure, goes past stoichiometric into oxygen-rich gas. And the fuel-rich layer at the wall thins out and goes, since there's no fuel to spare for it.

You might expect the main problem to be a hotter flame. It isn't, at least not in the core. The equilibrium figures we used in the [combustion](lesson:combustion) lesson give methane and oxygen a flame temperature of about 3,678 K at a mixture ratio of 3.6 and 3,675 K at 4.0, the same to within the accuracy of the calculation, because dissociation flattens the peak. What changes is the gas next to the wall. It's normally far on the fuel-rich side, much cooler than the core and short of oxygen. As the fuel goes, it heads toward the temperature of the stoichiometric core, and it carries free oxygen to a hotter copper wall with less cooling behind it. The combustion lesson's rule was that a copper wall exposed to hot oxygen will burn, and this is that rule happening.

```problem
id: green-flame
type: self
level: 2
prompts:
  - |
    Late in a landing burn, just as its fuel runs low, a methane engine's plume turns green. In a few sentences, explain what is probably happening in the chamber, and why the wall is in danger even though the flame in the core gets hardly any hotter.
  - |
    Two videos show green in a rocket engine's exhaust: one in the first instant of a kerosene engine's ignition, the other late in a methane engine's landing burn as its fuel runs low. Explain what each probably means, and why only one of them is a sign of trouble.
rubric:
  - Green late in a burn means copper from the chamber liner is burning (unlike the brief, normal green flash of TEA-TEB's boron at ignition)
  - With the fuel flow falling and the oxygen still coming, the mixture ratio rises toward and past stoichiometric, the regenerative channels get less coolant, and the fuel-rich layer at the wall disappears
  - The core temperature hardly changes near stoichiometric; the danger is a hotter, oxidizing gas at a less-cooled copper wall, and copper burns in hot oxygen
solution: |
  Green late in a burn is copper. The fuel cools the copper liner on its way to the injector, so when the fuel supply falters while the oxygen keeps coming, the channels get less coolant and the wall heats up. The mixture ratio rises, a methane engine going from 3.6 toward and past its stoichiometric 4.0, and the fuel-rich layer that normally protects the wall disappears. The core flame is hardly hotter, since the flame temperature is nearly flat around stoichiometric. But the gas at the wall changes from cool and fuel-rich to hot and oxidizing, it reaches copper that is less well cooled than before, and copper burns in hot oxygen. The green is the wall going out of the nozzle, and it's a sign of serious trouble.

  Green in the first instant of a start means something else entirely. In a kerosene engine lit with TEA-TEB it's the igniter: TEA-TEB ignites on contact with oxygen, and its boron burns green. That's normal, and it's over at once.
```

## Two green flames on Starship

Starship's development has given two public examples. On 9 December 2020 the prototype SN8 flew to about 12.5 km and came back down for a landing. Elon Musk said afterward that the pressure in the fuel header tank, a small tank that feeds the engines for landing, had been too low during the landing burn, so the vehicle touched down too fast and was destroyed. Video of the landing burn showed green in the exhaust. Commentators put that down to the engines running oxygen-rich and eating their own hardware; I haven't found SpaceX saying so about SN8.

The second is the case from the start of the lesson. On 13 November 2026, on Starship's fifteenth flight, the Super Heavy booster's engines had slightly underperformed, and it was left with too little propellant to be caught by the launch tower. Its onboard checks called off the catch and sent it to splash down in the Gulf of Mexico instead. It lit its engines for the landing burn, hovered over the water and shut down, its plume briefly green, and its flight termination system destroyed it just above the surface. The next day Musk explained the color on X: burning copper, from fuel running low in the regenerative cooling circuit and the engines going oxygen-rich in the main chamber, "closer to stoichiometric temperature". The fix he gave was better and more consistent engine performance, which he said was under way with Raptor V3.2, and ending the booster's main burn about a second earlier, to leave enough propellant for the [[boostback-burn|boostback]] and landing.

That's one person's account, in a post written the day after, not a published investigation, so I'd hold it loosely. But it's the account of the head of the company that builds the engine, and each piece of it is something we've worked out: the fuel running short in the cooling channels, the mixture going oxygen-rich, and copper that burns when hot oxygen reaches it. Reading "closer to stoichiometric temperature" as the gas at the wall heating up, when the core hardly changes, is my interpretation and not something the post says.

:::recap
- The gas stays in the chamber for $t_s = L^*/(\Gamma^2 c^*)$, with $L^* = V_c/A_t$: about 1.5 ms for kerosene ($L^* \approx 1.0$ to 1.3 m) and under a millisecond for hydrogen. Breakup, evaporation, mixing and burning all have to fit in that time.
- Injector elements: like and unlike doublets crash liquid jets together, shear coaxial elements strip slow liquid with fast gas, swirl coaxial elements make thin sheets, and a pintle sprays one propellant through a sheet of the other. An unlike doublet's spray goes down the axis when $\sin\alpha_o = \sin\alpha_f\sqrt{\rho_o/\rho_f}/r$ (equal pressure drops).
- A drop breaks up above $\text{We} = \rho_g u^2 d/\sigma \approx 12$, so $d_{\max} \approx 12\sigma/(\rho_g u^2)$. It evaporates by the d² law, $d^2 = d_0^2 - Kt$ with $K$ of 1 to a few mm²/s, so the drops must be a few tens of micrometers.
- The c* efficiency, $c^*_\text{meas}/c^*_\text{ideal}$, grades the injector: 95 to 99% in good engines. Fuel spent on the wall leaves the core at $r/(1 - f)$.
- Heat released in step with the pressure feeds a chamber's acoustic modes (the Rayleigh criterion), at around a kilohertz. Baffles, acoustic cavities and changes to the injector cure it, and bomb tests prove the cure.
- Engines are lit by hypergolic contact, TEA-TEB, spark-lit torches or pyrotechnics. A late flame, with a fraction $x$ of the flow arriving for a delay $\tau$, gives $\Delta p/p_c \approx x\tau/t_s$. Green at ignition is boron; green late in a burn is copper burning.
:::
