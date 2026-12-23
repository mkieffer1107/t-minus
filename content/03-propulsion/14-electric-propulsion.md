---
id: electric-propulsion
title: "In-Space Propulsion: Thrusters and Ion Engines"
summary: Small thrusters from cold gas to Hall and ion engines, and why an engine that runs on electrical power has to
  pay for a fast exhaust with a feeble thrust.
minutes: 95
prereqs:
  - specific-impulse
  - gravitation
exercises:
  - rocket-equation
  - specific-impulse
  - gravitation
objectives:
  - Choose between cold-gas, monopropellant, bipropellant and electric thrusters for a given job
  - Derive the exhaust velocity of an ion thruster from its accelerating voltage
  - Derive the relation between thrust, power and $I_{sp}$, and find the $I_{sp}$ that makes a vehicle lightest
  - Explain how a low-thrust spiral differs from impulsive burns, and work out what it costs
practice:
  - finish-the-array
  - cold-gas-or-hydrazine
  - count-the-ions
  - optimal-isp
  - hold-it-down-low
  - days-to-spare
  - twice-the-isp
terms:
  - ion-thruster
  - hall-thruster
  - monopropellant
  - cold-gas-thruster
  - reaction-control-system
  - power-limited-propulsion
  - thrust-to-power
notes: "qV = 1/2 m v^2; F = 2 η P / v_e. Starlink Hall thrusters (krypton, later argon); Dawn, Psyche.
  Problems: thrust from power, burn duration for a Δv, propellant saving vs chemical, optimal Isp, spiral Δv.
  No figure."
---

NASA's Dawn spacecraft left the Earth in 2007 with a launch mass of about 1,200 kg. Over the next eleven years it changed its own velocity by roughly 11 km/s, which is more than a launch vehicle needs to reach orbit. It went into orbit around the asteroid Vesta, left again, and went into orbit around the dwarf planet Ceres, and it did all of that on about 400 kg of xenon.

With the engines we've met so far that can't be done. Ask the [[rocket-equation|rocket equation]], which we [derived a few lessons back](lesson:rocket-equation), what a change of 11 km/s costs:

$$\Delta v = v_e \ln\frac{m_0}{m_f} \qquad\text{so}\qquad \frac{m_0}{m_f} = e^{\Delta v/v_e}$$

A good chemical engine has $v_e \approx 3.1\,\text{km/s}$, and then the mass ratio comes to $e^{11/3.1} \approx 35$. A spacecraft like that is 97% propellant before it carries a single instrument. Dawn's mass ratio was about 1.5.

The only way to shrink that exponent is a faster exhaust, and Dawn's was about ten times faster than that chemical engine's. What it gave up was thrust. Its engine pushed with about 90 millinewtons, which is roughly the weight of two sheets of paper. Keep that number in mind, because by the end of the lesson we'll see that you can't have the fast exhaust without it. Out in space the trade is often a good one, since there's time to wait for a small push to add up and every kilogram counts.

## Small thrusters

Nearly every engine in this part of the book so far has been a big one. A spacecraft needs small ones too, and so does an upper stage. They point the vehicle, they trim its orbit, and they push the propellant down onto the tank outlets before the main engine starts. A set of them placed around the vehicle so that they can twist it about any axis is called a [[reaction-control-system]] (RCS).

Here are the kinds that fly, simplest first. The middle column is the [[specific-impulse|specific impulse]], which is the exhaust velocity divided by $g_0$. So $v_e = I_{sp}\,g_0$, and 100 s is very nearly 1 km/s.

| Type | How it works | $I_{sp}$ (vacuum) | Typical thrust | Example uses |
|---|---|---|---|---|
| [Cold gas](term:cold-gas-thruster) | stored nitrogen through a valve and nozzle | ≈ 70 s | mN to tens of N | fine pointing, propellant settling |
| [Monopropellant](term:monopropellant) | hydrazine decomposed on a catalyst | ≈ 200–235 s | 1 N to a few kN | satellite RCS, station-keeping |
| Bipropellant | hypergolic MMH + N₂O₄ | ≈ 310–330 s | 10 N to several kN | orbit insertion, capsule thrusters |
| [Hall](term:hall-thruster) | plasma accelerated by crossed E and B fields | ≈ 1,500–2,500 s | 0.05–0.5 N | Starlink, Psyche, GEO satellites |
| Gridded [ion](term:ion-thruster) | ions accelerated between charged grids | ≈ 3,000–4,000 s | 0.02–0.25 N | Dawn, BepiColombo |

Read down the $I_{sp}$ column and you'll see it doesn't climb evenly. There are two big jumps in it, and each one is a change in where the exhaust gets its energy.

Start at the top. A cold-gas thruster lets pressurized gas out through a nozzle at about room temperature, with no reaction of any kind, so the only energy it can give the exhaust is the heat the gas already holds. That's not much, and the exhaust comes out at something like the thermal speed of the molecules, $v_e \sim \sqrt{RT}$. We can put a number on it the way we did in the [specific impulse lesson](lesson:specific-impulse). A kilogram of gas at temperature $T$ holds about $c_pT$ joules of heat, and the most a nozzle can do is turn all of it into kinetic energy:

$$\tfrac12 v_e^2 \le c_p T \qquad\Longrightarrow\qquad v_e \le \sqrt{2 c_p T}$$

For nitrogen at 300 K, with $c_p \approx 1{,}040\,\text{J/(kg·K)}$, that's $\sqrt{2 \times 1{,}040 \times 300} \approx 790\,\text{m/s}$, or about 80 s of $I_{sp}$. A real thruster can't expand the gas all the way, and gets about 70. So cold gas is a poor performer, but it's clean and simple, and it can deliver tiny pulses that come out the same every time.

The first jump is chemistry. Decompose hydrazine or burn two propellants together and the gas is at 1,000 to 3,500 K instead of 300 K, which raises the $I_{sp}$ by a factor of three to five. The second jump, another factor of five to ten, doesn't come from chemistry at all. An electric thruster takes its energy from the spacecraft's solar panels, and the propellant is there only as mass to be thrown.

:::think
A nitrogen cold-gas thruster gets $I_{sp} \approx 70\,\text{s}$ and a hydrazine thruster about 230 s. The hydrazine system is hardly more complicated: it has one tank and one valve, the same as the cold-gas system. Why would anyone still fly cold gas?

---

Because $I_{sp}$ isn't the only thing you care about. Nitrogen is inert and non-toxic. It can't explode, it doesn't leave a residue on the optics, and there's nothing hot in the thruster to fail.

And think about how much the better $I_{sp}$ would save. If the job is fine pointing, or a few meters per second of maneuvering, the total impulse is small, so the whole propellant load is small, and cutting a small load to a third saves very little. Simple and safe matter more. It's the same reason many launch-vehicle upper stages use cold-gas thrusters for attitude control and for settling their propellant.
:::

```problem
id: propellant-saving
level: 2
params:
  m0: {range: [500, 3000], step: 100}
  dv: {range: [300, 2000], step: 100}
  isp: {range: [1500, 2500], step: 100}
  ichem: 225
derived:
  mpe: m0 * (1 - exp(-dv / (isp * g0)))
  mpc: m0 * (1 - exp(-dv / (ichem * g0)))
  saved: mpc - mpe
prompt: |
  A satellite of ${{m0}}\,\text{kg}$ needs ${{dv}}\,\text{m/s}$ of $\Delta v$ over its life. How much propellant does a Hall thruster with $I_{sp} = {{isp}}\,\text{s}$ save, compared with a hydrazine monopropellant system with $I_{sp} = {{ichem}}\,\text{s}$?
answer: saved
unit: kg
solution: |
  Work out the propellant each system needs and subtract. From the rocket equation the propellant for a given $\Delta v$ is $m_p = m_0(1 - e^{-\Delta v/v_e})$, and the two systems differ only in $v_e$:

  - Hydrazine, $v_e = {{ichem}} \times 9.807$: $m_p = {{mpc:.1f}}\,\text{kg}$
  - Hall thruster, $v_e = {{isp}} \times 9.807$: $m_p = {{mpe:.1f}}\,\text{kg}$

  The saving is ${{mpc:.1f}} - {{mpe:.1f}} \approx {{saved:.0f}}\,\text{kg}$. That's mass the satellite can give to payload instead, or to extra years of life.
```

```problem
id: cold-gas-or-hydrazine
level: 2
params:
  m0: {range: [100, 400], step: 20}
  dv: {range: [4, 36], step: 2}
  hw: {range: [12, 16], step: 1}
derived:
  vc: 70 * 9.807
  vh: 225 * 9.807
  mc: m0 * (1 - exp(-dv / vc))
  mh: m0 * (1 - exp(-dv / vh))
  tc: 1.2 * mc
  th: 0.2 * mh
  Mc: mc + tc + 4
  Mh: mh + th + hw
  gain: Mc - Mh
  win: abs(gain)
  start: hw - 4
require: win > 1
prompt: |
  A small satellite will have a mass of ${{m0}}\,\text{kg}$ in orbit, everything included, and over its life it has to be able to change its speed by a total of ${{dv}}\,\text{m/s}$. Two thruster systems are on offer.

  | | $I_{sp}$ | Valves, lines, thrusters | Tank |
  |:--|:--:|:--:|:--:|
  | Cold nitrogen | 70 s | 4 kg | 1.2 kg per kg of gas |
  | Hydrazine | 225 s | ${{hw}}$ kg | 0.2 kg per kg of propellant |

  (The nitrogen is stored at a few hundred bar, so its tank weighs more than the gas in it. The hydrazine system needs catalyst beds and heaters.)

  Which one leaves more of the satellite for its instruments? Answer with the kilograms you gain by choosing hydrazine, and make it negative if the nitrogen system is the lighter one.
answer: gain
unit: kg
abs: 0.4
hints:
  - The specific impulse gives you the propellant. What else does each system weigh?
solution: |
  The propellant alone would favor hydrazine every time. What counts is the whole system: propellant, tank and hardware. The [rocket equation](lesson:rocket-equation) gives the propellant, $m_p = m_0(1 - e^{-\Delta v/v_e})$ with $v_e = I_{sp}\,g_0$.

  Nitrogen has $v_e = {{vc:4}}\,\text{m/s}$, so it takes ${{mc:.2f}}\,\text{kg}$ of gas, ${{tc:.2f}}\,\text{kg}$ of tank and $4\,\text{kg}$ of hardware, ${{Mc:.1f}}\,\text{kg}$ in all.

  Hydrazine has $v_e = {{vh:4}}\,\text{m/s}$, so it takes ${{mh:.2f}}\,\text{kg}$ of propellant, ${{th:.2f}}\,\text{kg}$ of tank and ${{hw}}\,\text{kg}$ of hardware, ${{Mh:.1f}}\,\text{kg}$ in all.

  Choosing hydrazine gains ${{gain:.1f}}\,\text{kg}$, and if that's negative you'd fly the nitrogen. The hydrazine system starts out ${{start}}\,\text{kg}$ behind and earns it back with every meter per second, so the more the satellite has to move, the better it looks.
```

## Accelerating ions

How do you get an exhaust of 30 km/s? No flame will do it, as the table shows. But there's another way to push on an atom, which is to give it an electric charge and put it in an electric field.

A gridded ion thruster does exactly that. It knocks an electron off each atom of a heavy gas, usually xenon, and the positive ions that are left fall through a voltage $V$ between two perforated metal grids. The drawing below shows the arrangement, and beneath it the electric potential along the ion's path: high in the chamber, dropping steeply across the grids, and close to zero in the beam.

The speed comes straight from conservation of energy. An ion of charge $q$ that falls through $V$ volts has had $qV$ joules of work done on it by the field. It started nearly at rest, so all of that work is now its kinetic energy.

:::think
Say the ion's mass is $m$. How fast is it going when it leaves?

```formula
lhs: v
answer: sqrt(2 * q * V / m)
vars: [q, V, m]
catch:
  - answer: 2 * q * V / m
    say: That's the square of the speed.
  - answer: sqrt(q * V / m)
    say: Close. Look at the kinetic energy again, there's a factor in front of it.
```

---

Set the work equal to the kinetic energy, multiply both sides by 2, divide by $m$ and take the square root:

$$qV = \tfrac12 m v^2 \qquad\Longrightarrow\qquad v = \sqrt{\frac{2qV}{m}}$$
:::

So a higher voltage gives a faster ion and a heavier ion comes out slower, but in both cases only as the square root. To double the speed you need four times the voltage.

One more thing is needed. The beam carries positive charge away and the stripped electrons stay behind, so left alone the spacecraft would charge up negative. A small electron source, the neutralizer, feeds electrons into the beam downstream of the grids to prevent that.

::figure[A gridded ion thruster and the potential its ions fall through. The accelerating grid is held slightly negative so that electrons from the beam can't run back into the chamber. What sets the ion's speed is the net drop of about 1,100 V from chamber to beam.]{src="figures/electric-propulsion-ion-grids.svg" alt="A gridded ion thruster in section, with the electric potential drawn beneath it on the same horizontal scale. Xenon enters a discharge chamber, where it is ionized; the plasma there sits at about plus 1,100 volts, the potential of the screen grid. The ions pass through the holes of the screen grid and of the accelerating grid, which is held a little below zero, and leave as a beam near zero volts, where electrons from a neutralizer join them. Each ion falls through about 1,100 volts and gains the kinetic energy q V."}

:::example[Dawn's thruster]
Dawn's NSTAR thrusters accelerated singly charged xenon ions ($m = 131.3\,\text{u} = 2.18\times10^{-25}\,\text{kg}$) through about $1{,}100\,\text{V}$. What exhaust velocity does conservation of energy predict, and how does it compare with the measured $I_{sp} \approx 3{,}100\,\text{s}$?

---

A singly charged ion carries one elementary charge, $q = e = 1.602\times10^{-19}\,\text{C}$. Put the numbers into $v = \sqrt{2qV/m}$:

$$v = \sqrt{\frac{2 \times 1.602\times10^{-19} \times 1{,}100}{2.18\times10^{-25}}} = \sqrt{1.62\times10^{9}} \approx 4.0\times10^4\,\text{m/s} = 40\,\text{km/s}$$

Dividing by $g_0$ turns that into a specific impulse, $I_{sp} = v/g_0 \approx 4{,}100\,\text{s}$.

That's well above the delivered $I_{sp}$ of about 3,100 s, which is $v_e \approx 30\,\text{km/s}$. Our formula gives the speed of one ion, and $v_e$ is an average over everything that leaves the thruster. Not all of the xenon gets ionized, and the neutral atoms that drift out through the grid holes carry mass away with almost no momentum, which drags the average down. The beam also spreads a little, so some of each ion's momentum points sideways. Losses of this size are typical. A real thruster delivers roughly 70 to 80% of the ideal ion speed as effective exhaust velocity.
:::

The other common electric thruster is the [[hall-thruster]]. It accelerates ions through a potential difference in much the same way, but it has no grids. Instead, a radial magnetic field traps electrons in a current that circulates around the channel, and that one current does both jobs: it ionizes the gas, and it sets up the electric field that accelerates the ions. With no grids there are none to erode. A Hall thruster typically runs at a few hundred volts, so its exhaust is slower than a gridded engine's, and its thrust per kilowatt is higher, for a reason we'll get to in the next section. SpaceX's Starlink satellites use Hall thrusters that ran first on krypton and in the later ones on argon. Both gases are far cheaper than xenon. The price is a lighter ion, which comes out faster and so gives less thrust per kilowatt.

```problem
id: ion-exhaust-velocity
level: 1
quick: true
cases:
  - {gas: xenon, A: 131.3}
  - {gas: krypton, A: 83.8}
  - {gas: argon, A: 39.95}
params:
  V: {range: [300, 1500], step: 100}
derived:
  u: 1.66054e-27
  m: A * u
  v: sqrt(2 * q_e * V / m)
  vk: v / 1000
prompts:
  - |
    Singly charged {{gas}} ions (mass ${{A}}\,\text{u}$) start from rest and are accelerated through ${{V}}\,\text{V}$. How fast are they going when they leave, in km/s?
  - |
    An electric thruster accelerates {{gas}} ions ($m = {{A}}\,\text{u}$, charge $+e$) through a potential difference of ${{V}}\,\text{V}$. What is the ideal exhaust speed, in km/s?
answer: vk
unit: km/s
hint: $1\,\text{u} = 1.6605\times10^{-27}\,\text{kg}$ and $e = 1.602\times10^{-19}\,\text{C}$.
solution: |
  First we need the ion's mass in kilograms, $m = {{A}} \times 1.6605\times10^{-27} \approx {{m:e3}}\,\text{kg}$. It carries a single charge, so $q = e$. The field does work $qV$ on the ion and all of it becomes kinetic energy, $qV = \tfrac12 m v^2$, so

  $$v = \sqrt{\frac{2qV}{m}} = \sqrt{\frac{2 \times 1.602\times10^{-19} \times {{V}} }{ {{m:e3}} }} = {{v:3}}\,\text{m/s} = {{vk:3}}\,\text{km/s}$$

  That's the ideal speed of the ions in the beam. The effective exhaust velocity the thruster actually delivers is lower.
```

```problem
id: count-the-ions
level: 2
params:
  I: {range: [0.6, 1.8], step: 0.1}
  V: {range: [900, 1300], step: 100}
  util: {range: [0.8, 0.92], step: 0.01}
derived:
  m: 2.180e-25
  q: 1.602e-19
  F: I * sqrt(2 * m * V / q)
  FmN: 1000 * F
  mi: 1e6 * I * m / q
  md: round(mi / util, 2)
  un: 100 * (1 - mi / md)
  ve: F / (md / 1e6)
  isp: ve / g0
prompt: |
  An ion thruster is running in a vacuum chamber, and there are two instruments on its power supply. One reads the voltage $V$ that the ions fall through. The other reads the current $I$ that the ions carry away in the beam. You'd like to know what the thruster is doing from those two alone, without a thrust balance.
steps:
  - ask: |
      Each ion has a charge $q$ and a mass $m$. Write the thrust in terms of the current and the voltage.
    lhs: F
    answer: I * sqrt(2 * m * V / q)
    vars: [I, V, m, q]
    catch:
      - {answer: I * sqrt(2 * q * V / m), say: "That's the current times the speed. You want kilograms per second times the speed, and a current is coulombs per second."}
      - {answer: I * m / q, say: "That's the mass leaving each second. Now, how fast is it going?"}
    hints:
      - A current is a charge per second, so how many ions leave each second? How many kilograms is that?
      - Thrust is the mass flow times the speed.
    solution: |
      The beam carries $I$ coulombs a second and each ion has $q$ of them, so $I/q$ ions leave every second, and their mass is $\dot m = Im/q$. Each one leaves at $v = \sqrt{2qV/m}$. The thrust is the flow times the speed:

      $$F = \frac{Im}{q}\sqrt{\frac{2qV}{m}} = I\sqrt{\frac{2mV}{q}}$$

      The heavier the ion, the more thrust you get for each ampere. That's one of the reasons for using xenon.
  - ask: |
      The gas is xenon ($m = 2.18\times10^{-25}\,\text{kg}$, and $q = 1.602\times10^{-19}\,\text{C}$). The meters read ${{I:.1f}}\,\text{A}$ and ${{V}}\,\text{V}$. What's the thrust, in millinewtons?
    answer: FmN
    unit: mN
    solution: |
      $$F = {{I:.1f}} \times \sqrt{\frac{2 \times 2.18\times10^{-25} \times {{V}} }{1.602\times10^{-19}}} \approx {{F:3}}\,\text{N} = {{FmN:3}}\,\text{mN}$$
  - ask: |
      A flow meter on the xenon line reads ${{md:.2f}}\,\text{mg/s}$. What percentage of the xenon is leaving without ever having been ionized?
    answer: un
    unit: "%"
    abs: 0.8
    hints:
      - The ion current tells you how many milligrams a second leave as ions.
    solution: |
      The beam accounts for

      $$\frac{Im}{q} = \frac{ {{I:.1f}} \times 2.18\times10^{-25} }{1.602\times10^{-19}} \approx {{mi:.3f}}\times10^{-6}\,\text{kg/s} = {{mi:.3f}}\,\text{mg/s}$$

      and ${{md:.2f}}\,\text{mg/s}$ went in. The difference, ${{un:.1f}}\%$ of it, drifted out as neutral atoms and gave next to no push. Those atoms still count as propellant used, so the exhaust velocity the mission sees is $F/\dot m \approx {{ve:3}}\,\text{m/s}$, an $I_{sp}$ of about ${{isp:3}}\,\text{s}$.
```

```problem
id: ion-velocity-form
type: expression
level: 1
vars: {q: [1.6e-19, 3.2e-19], V: [200, 2000], m: [6e-26, 2.2e-25]}
lhs: v
prompt: |
  An ion of charge $q$ and mass $m$ starts at rest and falls through a potential difference $V$. Write its final speed.
answer: sqrt(2 * q * V / m)
catch:
  - {answer: sqrt(q * V / m), say: "There's a factor in the kinetic energy that hasn't made it into this."}
answerTex: \sqrt{2qV/m}
solution: |
  The electric field does work $qV$ on the ion. It started at rest, so all of that work is now kinetic energy, and we solve for the speed:

  $$qV = \tfrac12 m v^2 \qquad\Longrightarrow\qquad v = \sqrt{\frac{2qV}{m}}$$
```

## The power limit

A chemical rocket carries its energy in its propellant, so the propellant itself puts a ceiling on $v_e$. An electric thruster has no such ceiling. Its energy comes from a separate supply, and if we want faster ions we turn up the voltage. So in principle $v_e$ can be almost anything.

What's short is power. Every watt that ends up in the exhaust has to come off a solar panel first, and a spacecraft has only so many square meters of panel. Propulsion of this kind is called [[power-limited-propulsion]], and the question to ask about it is how much thrust a watt will buy.

Two things leave the thruster with the exhaust every second, and we want to compare them. One is momentum. If $\dot m$ kilograms go out each second at speed $v_e$, they carry off $\dot m\,v_e$ of momentum each second, and that's the [[thrust]], $F = \dot m\,v_e$. The other is kinetic energy. The same $\dot m$ kilograms carry off $\tfrac12 \dot m\,v_e^2$ joules each second, and joules per second are watts, so this is the power in the jet, $P_\text{jet} = \tfrac12 \dot m\,v_e^2$.

:::think
The exhaust carries off kinetic energy at the rate $P_\text{jet} = \tfrac12 \dot m\,v_e^2$, and the thrust is $F = \dot m\,v_e$. Get rid of $\dot m$ between the two, to find the thrust that a given jet power can produce. Then write $P_\text{jet} = \eta P$, where $P$ is the electrical power going into the thruster and $\eta$ its efficiency.

```formula
lhs: F
answer: 2 * eta * P / ve
vars: [eta, P, ve]
symbols: {eta: \eta, ve: v_e}
catch:
  - answer: eta * P / ve
    say: You're off by a factor of two. What happened to the half in the kinetic energy?
  - answer: 2 * P / ve
    say: That would be right if all the electrical power reached the jet.
  - answer: 2 * eta * P / ve ^ 2
    say: That's the mass flow. The thrust is the flow times something.
```

---

The thrust equation gives the mass flow, $\dot m = F/v_e$. Put that into the power:

$$P_\text{jet} = \tfrac12 \frac{F}{v_e} v_e^2 = \tfrac12 F v_e$$

Now set $P_\text{jet} = \eta P$ and solve for the thrust. Multiply by 2 and divide by $v_e$:

$$\tfrac12 F v_e = \eta P \qquad\Longrightarrow\qquad F = \frac{2\eta P}{v_e}$$

So at a fixed power the thrust goes as one over the exhaust velocity. Double the $I_{sp}$ and you get half the thrust.

It's worth seeing why without the algebra. Momentum goes as $v$ and kinetic energy goes as $v^2$. Throw a kilogram out twice as fast and it gives you twice the push, but it costs four times the energy, so each newton has become twice as expensive in watts.
:::

So Dawn's 90 mN came with its fast exhaust, and the only way to more thrust at that $v_e$ would have been more power.

:::key[Thrust from power]
$$F = \frac{2\eta P}{v_e}, \qquad \frac{F}{P} = \frac{2\eta}{v_e}$$

This is the [[thrust-to-power]]. With $\eta \approx 0.5$ to $0.65$ it is about 50 to 65 mN/kW at 2,000 s and 35 to 45 mN/kW at 3,000 s.
:::

Let's try it on Dawn. The thruster took $P \approx 2.3\,\text{kW}$ at full power, and with $\eta \approx 0.6$ and $v_e \approx 30.4\,\text{km/s}$ the formula gives

$$F \approx \frac{2 \times 0.6 \times 2{,}300}{30{,}400} \approx 0.09\,\text{N}$$

The measured maximum was about 90 mN, just what the formula gives. We can also run it backward. A thruster on a Starlink V2 Mini satellite gives, by SpaceX's published figures, about 170 mN at 2,500 s from 4.2 kW. Solving the same equation for the efficiency, $\eta = F v_e / 2P$, and using $v_e = 2{,}500 \times 9.807 \approx 24{,}500\,\text{m/s}$, we get $\eta \approx 0.5$.

```problem
id: thrust-from-power
level: 1
params:
  P: {range: [1, 10], step: 0.5}
  eta: {range: [0.45, 0.7], step: 0.05}
  isp: {range: [1500, 4000], step: 100}
derived:
  ve: isp * g0
  F: 2 * eta * P * 1000 / ve
  FmN: 1000 * F
prompts:
  - |
    An electric thruster runs on ${{P}}\,\text{kW}$ of electrical power with an overall efficiency of ${{eta}}$ and an $I_{sp}$ of ${{isp}}\,\text{s}$. What thrust does it produce, in millinewtons?
  - |
    A thruster takes ${{P}}\,\text{kW}$, has efficiency $\eta = {{eta}}$ and delivers $I_{sp} = {{isp}}\,\text{s}$. What is its thrust, in mN?
answer: FmN
unit: mN
solution: |
  The formula wants the exhaust velocity, so first turn the specific impulse into one: $v_e = I_{sp} g_0 = {{isp}} \times 9.8067 = {{ve:5}}\,\text{m/s}$.

  Then, with the power in watts,

  $$F = \frac{2\eta P}{v_e} = \frac{2 \times {{eta}} \times {{P}}\times10^3}{ {{ve:5}} } = {{F:3}}\,\text{N} = {{FmN:3}}\,\text{mN}$$
```

```problem
id: finish-the-array
level: 1
params:
  m0: {range: [800, 2400], step: 100}
  dv: {range: [1500, 4000], step: 250}
  isp: {range: [1600, 2400], step: 100}
  days: {range: [120, 240], step: 10}
  eta: {range: [0.5, 0.6], step: 0.05}
derived:
  ve: isp * 9.807
  mp: m0 * (1 - exp(-dv / ve))
  ts: days * 86400
  md: 1e6 * mp / ts
  Pj: 0.5 * md / 1e6 * ve ^ 2
  Pjk: Pj / 1000
  P: Pjk / eta
prompt: |
  This one is half done, and you finish it.

  A spacecraft of ${{m0}}\,\text{kg}$ has to gain ${{dv}}\,\text{m/s}$, and the mission allows ${{days}}$ days for it. It has a Hall thruster with $I_{sp} = {{isp}}\,\text{s}$ (so $v_e = {{ve:5}}\,\text{m/s}$) and an efficiency of ${{eta:.2f}}$. How much electrical power does the thruster have to be given?

  **First,** the rocket equation says how much propellant that takes:

  $$m_p = m_0\left(1 - e^{-\Delta v/v_e}\right) \approx {{mp}}\,\text{kg}$$

  **Second,** it has to go out over the whole ${{days}}$ days, which is ${{ts:4}}\,\text{s}$, so the flow is

  $$\dot m \approx {{md:.2f}}\times10^{-6}\,\text{kg/s}$$

  **Third,** every one of those kilograms leaves at $v_e$. Work out the power that takes, and then what the thruster has to be fed, in kilowatts.
answer: P
unit: kW
tolerance: 0.03
hints:
  - The jet carries off $\tfrac12\dot m\,v_e^2$ joules every second.
  - Only a fraction ${{eta:.2f}}$ of what the thruster is fed ends up in the jet.
solution: |
  The jet's power is the kinetic energy leaving each second:

  $$P_\text{jet} = \tfrac12\dot m\,v_e^2 = \tfrac12 \times {{md:.2f}}\times10^{-6} \times {{ve:5}}^2 \approx {{Pj:3}}\,\text{W}$$

  That's only ${{eta:.2f}}$ of what goes in, so the thruster needs ${{Pjk:3}}/{{eta:.2f}} \approx {{P:3}}\,\text{kW}$ from the solar panels. If the mission could wait twice as long, half of that would do.
```

```problem
id: hold-it-down-low
level: 3
cases:
  - {k: 0.65, holds: 1}
  - {k: 0.8, holds: 1}
  - {k: 1.25, holds: 0}
  - {k: 1.4, holds: 0}
params:
  DmN: {range: [12, 20], step: 1}
  P: {range: [300, 450], step: 10}
  eta: {range: [0.45, 0.55], step: 0.05}
  mp: {range: [30, 50], step: 2}
derived:
  D: DmN / 1000
  t: 2 * eta * P * mp / D ^ 2
  yr: t / 3.156e7
  vb: 2 * eta * P / D
  isb: vb / 9.807
  isp: round(isb * k, -2)
  ve: isp * 9.807
  Pn: D * ve / (2 * eta)
  y2: mp * ve / D / 3.156e7
  ans: holds * y2
require: isp >= 1500 && isp <= 4500
prompt: |
  A satellite that maps the Earth's gravity wants to fly as low as it can, and that low there's still a little air. Europe's GOCE did this from 2009, some 250 km up, with an ion thruster that pushed just hard enough to cancel the drag. You're planning another one. It has an electrical power $P$ for its thruster, whose efficiency is $\eta$, and a mass $m_p$ of xenon. The drag is $D$, all the time.
steps:
  - ask: |
      Suppose you can have the thruster built for any exhaust velocity you like. Write the longest time $t$ the satellite can stay up.
    lhs: t
    answer: 2 * eta * P * mp / D ^ 2
    vars: [eta, P, mp, D]
    symbols: {eta: \eta, mp: m_p}
    catch:
      - {answer: 2 * eta * P * mp / D, say: "Check the units. This isn't a time."}
      - {answer: eta * P * mp / D ^ 2, say: "Very close. Look again at how much thrust a watt buys."}
      - {answer: 2 * eta * P / D, say: "That's the fastest exhaust the power can support at this thrust. How long does the xenon last with it?"}
    hints:
      - The thrust has to equal the drag. The faster the exhaust, the less xenon that takes, so what stops you from making it as fast as you like?
      - The xenon lasts a time $m_p/\dot m$, and $D = \dot m\,v_e$.
    solution: |
      The thrust has to be $D$, and $D = \dot m\,v_e$, so the xenon lasts $t = m_p/\dot m = m_p v_e/D$. That wants the fastest exhaust we can get. The power sets the limit, because a thrust of $D$ at $v_e$ takes $P = D v_e/(2\eta)$, so the fastest is $v_e = 2\eta P/D$. Put that in:

      $$t = \frac{m_p}{D} \times \frac{2\eta P}{D} = \frac{2\eta P\,m_p}{D^2}$$

      The drag counts twice. Twice the drag needs twice the momentum every second, and at a fixed power it also has to be thrown out at half the speed. So twice the air gives a quarter of the life.
  - ask: |
      The drag is ${{DmN}}\,\text{mN}$, the thruster gets ${{P}}\,\text{W}$ at an efficiency of ${{eta:.2f}}$, and there are ${{mp}}\,\text{kg}$ of xenon. How many years is that? (A year is $3.156\times10^7\,\text{s}$.)
    answer: yr
    unit: years
    solution: |
      $$t = \frac{2 \times {{eta:.2f}} \times {{P}} \times {{mp}} }{ {{D}}^2 } \approx {{t:3}}\,\text{s}$$

      Divide by $3.156\times10^7\,\text{s}$ and it's ${{yr:3}}$ years.
  - ask: |
      Nobody will build you a thruster to order. The one you can buy has the same efficiency and a fixed $I_{sp}$ of ${{isp}}\,\text{s}$. How many years will it keep this satellite up? If it can't balance the drag on the power you have, answer 0.
    answer: ans
    unit: years
    abs: 0.05
    hints:
      - Find the power this thruster needs to make a thrust equal to the drag.
    solution: |
      First see whether it can do the job at all. Its exhaust velocity is ${{isp}} \times 9.807 \approx {{ve:4}}\,\text{m/s}$, and holding ${{DmN}}\,\text{mN}$ takes

      $$P = \frac{D v_e}{2\eta} = \frac{ {{D}} \times {{ve:4}} }{2 \times {{eta:.2f}} } \approx {{Pn:3}}\,\text{W}$$

      against the ${{P}}\,\text{W}$ you have. If that's more than you have, the satellite sinks however much xenon is aboard, and the answer is 0.

      If it's less, the xenon lasts $m_p v_e/D$, which here would be ${{y2:3}}$ years. For this satellite the answer is ${{ans:3}}$. A thruster with a lower $I_{sp}$ than the best one costs some life, and one with a higher $I_{sp}$ costs the mission.
```

## The best exhaust velocity

If a higher $I_{sp}$ saves propellant, why not keep raising it? Suppose we need a certain thrust and won't let it fall. Then $F = 2\eta P/v_e$ says a higher $v_e$ needs more power, and power has mass. It's in the solar panels, in the electronics that condition the power, and in the radiators that get rid of the waste heat, and the vehicle has to carry all of it.

Let's count both masses. Say the power system weighs $\alpha$ kilograms for every watt it delivers. That's its specific mass, which is the [[specific-power|specific power]] in W/kg turned upside down (the systems lessons use $\alpha$ for the specific power itself; here it is the inverse). And say the mission needs a thrust $F$ kept up for a time $t$.

The propellant first. The thruster uses $\dot m = F/v_e$ kilograms each second, so over the time $t$ it uses $F t/v_e$. The power system next. The electrical power needed is $P = F v_e/(2\eta)$, which is the thrust equation solved for $P$, so the power system weighs $\alpha P = \alpha F v_e/(2\eta)$. Together,

$$m_p + m_\text{power} = \frac{F t}{v_e} + \frac{\alpha F v_e}{2\eta}$$

Look at how each term depends on $v_e$. The first falls as $v_e$ goes up and the second rises, so somewhere in between the sum has a minimum.

:::think
Find the exhaust velocity $v_e^*$ that makes the sum smallest.

```formula
lhs: v_e^{*}
answer: sqrt(2 * eta * t / alpha)
vars: [eta, t, alpha]
symbols: {eta: \eta, alpha: \alpha}
catch:
  - answer: sqrt(alpha / (2 * eta * t))
    say: This is upside down. A longer mission burns more propellant, so which way should the best exhaust velocity move?
  - answer: 2 * eta * t / alpha
    say: That's the square of it.
  - answer: sqrt(eta * t / alpha)
    say: The 2 under the second mass got lost on the way.
```

---

Differentiate with respect to $v_e$ and set the result to zero. The derivative of $1/v_e$ is $-1/v_e^2$, and the second term is just proportional to $v_e$:

$$-\frac{F t}{v_e^2} + \frac{\alpha F}{2\eta} = 0$$

The thrust $F$ is in both terms and divides out. Move the first term to the other side, solve for $v_e^2$, and take the square root:

$$\frac{t}{v_e^2} = \frac{\alpha}{2\eta} \qquad\Longrightarrow\qquad v_e^{*} = \sqrt{\frac{2\eta\,t}{\alpha}}$$
:::

Two checks before we use it. Put $v_e^*$ back into the two masses and they come out equal, each $F\sqrt{\alpha t/(2\eta)}$, so at the optimum the vehicle carries as much power system as propellant. And the units work: $t/\alpha$ is seconds divided by kilograms per watt, which is joules per kilogram, and that's the square of a speed.

Now some numbers. Take a year of thrusting, $t = 3.2\times10^7\,\text{s}$, a power system of $20\,\text{kg/kW}$ (so $\alpha = 0.02\,\text{kg/W}$), and $\eta = 0.6$:

$$v_e^* = \sqrt{\frac{2 \times 0.6 \times 3.2\times10^7}{0.02}} \approx 4.4\times10^4\,\text{m/s} = 44\,\text{km/s}$$

That's an $I_{sp}$ of about 4,500 s, just past the top of gridded-ion-engine territory. The formula also says which way things move. A long mission (large $t$) or a light power system (small $\alpha$) pushes the best $I_{sp}$ up, and a shorter mission pulls it down, toward Hall thrusters and away from gridded ion engines.

:::note
I've used the simplest version of this argument. It assumes the propellant is a small fraction of the vehicle, and that the thrust and the burn time are fixed in advance. Real mission design also weighs the trip time against everything else. But the conclusion survives all of that: each mission has a best $I_{sp}$, and a higher one isn't always better.
:::

```problem
id: optimal-isp
level: 3
params:
  days: {range: [100, 1000], step: 50}
  alpha: {range: [8, 30], step: 2}
  eta: {range: [0.5, 0.65], step: 0.05}
derived:
  t: days * 86400
  a: alpha / 1000
  v: sqrt(2 * eta * t / a)
  isp: v / g0
prompt: |
  A mission needs the same thrust for ${{days}}$ days without a break. Its power system will weigh ${{alpha}}\,\text{kg}$ for every kilowatt it supplies, and the thruster turns a fraction ${{eta}}$ of its electrical power into jet power. The propellant and the power system together should weigh as little as possible. What $I_{sp}$ would you ask the thruster's designers for, in seconds?
answer: isp
unit: s
hints:
  - One of the two masses falls as the exhaust gets faster and the other grows. Where is their sum smallest?
  - Put $\alpha$ in kg/W and $t$ in seconds.
solution: |
  Get everything into SI units first: $t = {{days}} \times 86{,}400 = {{t:4}}\,\text{s}$ and $\alpha = {{a}}\,\text{kg/W}$.

  The sum of the two masses is smallest at

  $$v_e^* = \sqrt{\frac{2\eta t}{\alpha}} = \sqrt{\frac{2 \times {{eta}} \times {{t:4}} }{ {{a}} }} = {{v:4}}\,\text{m/s}$$

  and dividing by $g_0$ gives the specific impulse,

  $$I_{sp}^* = \frac{v_e^*}{g_0} = {{isp:3}}\,\text{s}$$

  At this point the power system and the propellant have the same mass. A longer mission or a lighter power system would move the optimum up.
```

```problem
id: twice-the-isp
type: self
level: 3
prompt: |
  A probe's thruster has to push with $90\,\text{mN}$ for 300 days. The design has an $I_{sp}$ of $3{,}000\,\text{s}$, an efficiency of 0.6 and a power system that weighs $25\,\text{kg}$ for every kilowatt.

  A colleague writes: "There's a new thruster with an $I_{sp}$ of $6{,}000\,\text{s}$ and the same efficiency. It halves our xenon. We should switch."

  Write the reply you'd send. Give the numbers for both thrusters, and say what $I_{sp}$ you'd ask for. Then say what would happen if we switched and left the power system as it is.
rubric:
  - Agrees about the xenon, which goes from about 79 kg to about 40 kg
  - Finds that the power doubles, so the power system goes from about 55 kg to about 110 kg and the total gets worse, from about 134 kg to about 150 kg
  - Puts the best $I_{sp}$ at about 3,600 s, and notices that the present design is already within a few kilograms of it
  - Says that with the power left alone the thrust falls to half, so the same total push takes about 600 days
solution: |
  You're right about the xenon. The thruster has to deliver $0.09 \times 300 \times 86{,}400 \approx 2.33\times10^6\,\text{N·s}$, and at $v_e = 29{,}420\,\text{m/s}$ that takes $79\,\text{kg}$. At twice the exhaust velocity it takes $40\,\text{kg}$.

  But the same thrust from a faster exhaust needs more power, $P = F v_e/(2\eta)$. Now it's $0.09 \times 29{,}420/1.2 \approx 2{,}210\,\text{W}$, which weighs $55\,\text{kg}$. With the new thruster it's $4{,}410\,\text{W}$ and $110\,\text{kg}$. So we go from $79 + 55 = 134\,\text{kg}$ to $40 + 110 = 150\,\text{kg}$, and we've made the probe heavier.

  The lightest combination is at

  $$v_e^* = \sqrt{\frac{2\eta t}{\alpha}} = \sqrt{\frac{2 \times 0.6 \times 2.592\times10^7}{0.025}} \approx 35{,}300\,\text{m/s}$$

  an $I_{sp}$ of about $3{,}600\,\text{s}$, and there the total is about $132\,\text{kg}$. We're within a couple of kilograms of that already, so I'd leave the design alone.

  We could also keep the power system we have and fit the new thruster to it. Then the thrust drops to $45\,\text{mN}$, and the 300 days become 600. If the mission can wait that long, it saves the $40\,\text{kg}$ of xenon, and that's a conversation worth having with whoever owns the schedule.
```

## Low thrust and spiral orbits

The acceleration an electric thruster gives is tiny. Put a 100 mN thruster on a 1,000 kg spacecraft and you get $10^{-4}\,\text{m/s}^2$, about $10^{-5}\,g$, and it takes about a day to add 9 m/s. So electric propulsion only works where nothing is pushing back. It can never lift anything off a planet, and its burns go on for months.

The orbits look different too. A chemical transfer is a pair of short burns at chosen points, short enough that we call them *impulsive* and treat each as an instant change of velocity. A low-thrust spacecraft can't do that. It thrusts along its velocity all the time and winds slowly outward, through a long succession of orbits that are each very nearly a circle.

What does a spiral like that cost in [[delta-v|$\Delta v$]]? We can work it out from energy, and we need one fact about circular orbits to do it. The energy per kilogram of anything in orbit is $E = v^2/2 - \mu/r$, kinetic plus potential, as in the [gravitation lesson](lesson:gravitation), where it was written $\varepsilon$. On a circular orbit the speed is the [[circular-velocity|circular velocity]], $v^2 = \mu/r$, so the potential term is exactly $-v^2$ and

$$E = \frac{v^2}{2} - v^2 = -\tfrac12 v^2 = -\frac{\mu}{2r}$$

:::think
For a circular orbit the specific energy is $E = -\mu/(2r) = -\tfrac12 v^2$, and a slow spiral stays nearly circular the whole way. If the thruster pushes forward with acceleration $a$, the energy rises at the rate $dE/dt = a\,v$. How much $\Delta v$ (that is, $\int a\,dt$) does it cost to spiral from speed $v_1$ to speed $v_2$?

```formula
lhs: \Delta v
answer: v1 - v2
vars: [v1, v2]
symbols: {v1: v_1, v2: v_2}
catch:
  - answer: v2 - v1
    say: That's negative on the way out, because the higher orbit is the slower one. Check the sign in front of the energy.
  - answer: (v1 ^ 2 - v2 ^ 2) / 2
    say: That's the energy gained per kilogram. How much of a push did it take?
```

---

Do the bookkeeping on the energy in two ways and compare. From the orbit's side, $E = -\tfrac12 v^2$, so a small change in speed $dv$ changes the energy by

$$dE = -v\,dv$$

From the thruster's side, a force along the velocity does work at the rate force times speed. Per kilogram that's $a\,v$, so in a short time $dt$ the thruster adds $dE = a\,v\,dt$. Set the two equal and the $v$ divides out:

$$a\,v\,dt = -v\,dv \qquad\Longrightarrow\qquad a\,dt = -dv$$

Every meter per second of $\Delta v$ we apply takes a meter per second *off* the orbital speed. Add it up over the whole spiral:

$$\Delta v = \int a\,dt = v_1 - v_2$$

The spiral costs exactly the difference between the two circular speeds. It looks backward: the spacecraft pushes *forward* the whole time and ends up going *more slowly*. But a higher orbit is a slower orbit, so that's as it should be.
:::

Now try it on a real transfer, from a 400 km orbit, where the circular speed is 7.67 km/s, up to [[geostationary-orbit|geostationary orbit]], where it's 3.07 km/s. The spiral costs $7.67 - 3.07 \approx 4.6\,\text{km/s}$. A two-burn [[hohmann-transfer|Hohmann transfer]] between the same orbits costs about 3.9 km/s.

So the spiral is the more expensive route in $\Delta v$, and $dE = a\,v\,dt$ shows why. The energy a push adds is proportional to the speed the spacecraft has when it gets the push. The Hohmann transfer does its largest burn down low where the spacecraft is fast, while the spiral spends much of its thrust high in the gravity well, where the spacecraft is slow and each meter per second changes the orbit's energy less.

It still wins on propellant, and by a lot, because what the rocket equation cares about is $\Delta v/v_e$, and the spiral has five to ten times the exhaust velocity to set against its 20% more $\Delta v$. Many communication satellites that carry only electric propulsion now raise themselves to geostationary orbit this way, and accept a transfer that takes several months. The drawing shows the two routes at their true scale.

::figure[From a 400 km orbit to geostationary orbit. The Hohmann transfer spends its $\Delta v$ in two short burns at the ends of half an ellipse. The low-thrust spiral spends about 20% more, a little at a time, but with five to ten times the exhaust velocity it uses far less propellant.]{src="figures/electric-propulsion-spiral.svg" alt="Two ways from a 400 km orbit to geostationary orbit, drawn to scale around the Earth. Left: a Hohmann transfer, half an ellipse with one short burn at each end, 2.4 and 1.5 km/s, about 3.9 km/s in all. Right: a low-thrust spiral, the thruster pushing along the velocity the whole way, costing about 4.6 km/s; five turns are drawn where a real spiral makes a thousand or more."}

```problem
id: burn-duration
level: 2
params:
  m0: {range: [200, 2000], step: 100}
  dv: {range: [500, 5000], step: 250}
  isp: {range: [1500, 3000], step: 100}
  FmN: {range: [50, 300], step: 10}
derived:
  ve: isp * g0
  mp: m0 * (1 - exp(-dv / ve))
  t: mp * ve / (FmN / 1000)
  d: t / 86400
prompt: |
  A spacecraft of ${{m0}}\,\text{kg}$ has to make a $\Delta v$ of ${{dv}}\,\text{m/s}$ with a thruster that delivers ${{FmN}}\,\text{mN}$ at $I_{sp} = {{isp}}\,\text{s}$. How many days of continuous thrusting does that take?
answer: d
unit: days
hints:
  - Use the rocket equation to find how much propellant the maneuver takes.
  - A constant thrust means a constant mass flow, $\dot m = F/v_e$.
solution: |
  The thruster runs until it has used the propellant the maneuver needs, so we find that mass and divide it by the rate at which it's used.

  The exhaust velocity is $v_e = {{isp}} \times 9.8067 = {{ve:5}}\,\text{m/s}$. The rocket equation, $\Delta v = v_e \ln(m_0/m_f)$, gives the final mass as $m_f = m_0 e^{-\Delta v/v_e}$, and the propellant is the difference between the two:

  $$m_p = m_0\left(1 - e^{-\Delta v/v_e}\right) = {{m0}}\left(1 - e^{- {{dv}} / {{ve:5}} }\right) \approx {{mp:4}}\,\text{kg}$$

  The thrust is constant, so the mass flow is too, $\dot m = F/v_e$, and the burn time is the propellant divided by it:

  $$t = \frac{m_p}{\dot m} = \frac{m_p v_e}{F} = \frac{ {{mp:4}} \times {{ve:5}} }{ {{FmN}}\times10^{-3} } \approx {{t:3}}\,\text{s} \approx {{d:3}}\,\text{days}$$
```

```problem
id: spiral-dv
level: 2
params:
  h1: {range: [300, 1000], step: 50}
  h2: {range: [2000, 36000], step: 1000}
derived:
  v1: sqrt(mu_earth / ((6371 + h1) * 1000))
  v2: sqrt(mu_earth / ((6371 + h2) * 1000))
  dv: (v1 - v2) / 1000
prompt: |
  A satellite spirals out under low continuous thrust from a circular orbit at ${{h1}}\,\text{km}$ to a circular orbit at ${{h2}}\,\text{km}$. Estimate the $\Delta v$, in km/s. (Earth: $\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$.)
answer: dv
unit: km/s
hint: For a slow spiral the $\Delta v$ is the difference between the two circular-orbit speeds.
solution: |
  A slow spiral costs the difference between the two circular speeds, so we need those. The circular speed at radius $r$ is $v = \sqrt{\mu/r}$, with $r$ measured from the Earth's center:

  $$v_1 = \sqrt{\frac{3.986\times10^{14}}{({{h1}} + 6{,}371)\times10^3}} = {{v1:4}}\,\text{m/s}, \qquad v_2 = {{v2:4}}\,\text{m/s}$$

  $$\Delta v \approx v_1 - v_2 \approx {{dv:3}}\,\text{km/s}$$

  A Hohmann transfer between the same two orbits would cost somewhat less $\Delta v$, but it needs a high thrust for its short burns.
```

```problem
id: days-to-spare
level: 3
params:
  m0: {range: [1800, 3200], step: 100}
  P: {range: [9, 15], step: 0.5}
  isp: {range: [1600, 2000], step: 100}
  h1: {range: [500, 900], step: 50}
  dl: {range: [110, 230], step: 10}
derived:
  ve: isp * 9.807
  r1: 6371 + h1
  v1: sqrt(3.986e14 / (r1 * 1000))
  v2: sqrt(3.986e14 / 4.2164e7)
  dv: v1 - v2
  mp: m0 * (1 - exp(-dv / ve))
  F: 2 * 0.55 * P * 1000 / ve
  t: mp * ve / F
  d: t / 86400
  spare: dl - d
  far: abs(spare)
require: far > 10 && far < 90
prompt: |
  A communications satellite of ${{m0}}\,\text{kg}$ has been let go in a circular orbit over the equator, ${{h1}}\,\text{km}$ up. It has no chemical engine. It will raise itself to geostationary orbit, $42{,}164\,\text{km}$ from the Earth's center, with Hall thrusters that run on xenon and have an $I_{sp}$ of ${{isp}}\,\text{s}$ and an efficiency of 0.55. Its solar panels supply ${{P}}\,\text{kW}$, all of which can go to the thrusters on the way up. Once it's there, its transmitters will need $8\,\text{kW}$.

  The contract says the satellite must be on station ${{dl}}$ days after release. How many days will it have to spare? Make the answer negative if it'll be late. (Suppose the thrusters never have to stop. For the Earth, $\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$ and the radius is $6{,}371\,\text{km}$.)
answer: spare
unit: days
abs: 4
hints:
  - What does the climb cost, in meters per second? What does that cost in xenon?
  - The solar panels decide how fast the xenon can be used.
solution: |
  We want a time, and the thrusters stop when they've used the xenon that the climb needs. So we need that much xenon, and the rate at which it goes out.

  The climb is a slow spiral, so it costs the difference between the two circular speeds, $v = \sqrt{\mu/r}$:

  $$\Delta v = {{v1:4}} - {{v2:4}} \approx {{dv:4}}\,\text{m/s}$$

  The exhaust velocity is ${{isp}} \times 9.807 \approx {{ve:5}}\,\text{m/s}$, so the [rocket equation](lesson:rocket-equation) asks for

  $$m_p = {{m0}} \times \left(1 - e^{-{{dv:4}}/{{ve:5}} }\right) \approx {{mp:4}}\,\text{kg}$$

  The power gives the thrust, $F = 2\eta P/v_e = 2 \times 0.55 \times {{P}}\times10^3/{{ve:5}} \approx {{F:4}}\,\text{N}$, and the flow is $\dot m = F/v_e$. So

  $$t = \frac{m_p v_e}{F} = \frac{ {{mp:4}} \times {{ve:5}} }{ {{F:4}} } \approx {{t:3}}\,\text{s} \approx {{d:3}}\,\text{days}$$

  Against the contract's ${{dl}}$ days, that leaves ${{spare:.0f}}$. In truth the satellite passes through the Earth's shadow on many of its early orbits and has to stop thrusting there, so the real climb takes some days longer than this. The $8\,\text{kW}$ only matters once it has arrived.
```

```problem
id: why-not-launch-electric
type: self
level: 2
prompts:
  - |
    A friend proposes launching a satellite from the ground with ion engines, "because they are ten times more efficient". In three or four sentences, explain with numbers why this can't work.
  - |
    Electric thrusters have five to ten times the $I_{sp}$ of chemical engines. Why are they used only in space, and only for long missions? Answer in three or four sentences, with an estimate.
rubric:
  - Thrust is tiny compared with weight (tens to hundreds of mN against kN to MN of weight); the thrust-to-weight ratio is around $10^{-5}$
  - The underlying cause is power; $F = 2\eta P/v_e$, so a high $v_e$ at a realistic power means a low thrust
  - In space nothing opposes the thrust, so a small force acting for months still adds up to a large $\Delta v$
solution: |
  To leave the ground the thrust has to be bigger than the weight. A 100 mN thruster could barely lift 10 grams, and a satellite weighs kilonewtons, so the thrust-to-weight ratio is around $10^{-5}$. The cause is power. Since $F = 2\eta P/v_e$, making a meganewton at $v_e = 30\,\text{km/s}$ would take about $2.5\times10^{10}\,\text{W}$ of electrical power on board, which is the output of tens of large power stations. In orbit nothing opposes the thrust, so a small force acting for months still adds up to a large $\Delta v$, and there the high $I_{sp}$ pays off in propellant saved.
```

:::recap
- Small thrusters range from cold gas (≈ 70 s) through monopropellant (≈ 230 s) and bipropellant (≈ 320 s) to electric thrusters (1,500 to 4,000 s). Where the total impulse needed is small, the cheap and simple options are preferred.
- Ions falling through a voltage $V$ leave at $v = \sqrt{2qV/m}$. Real thrusters deliver roughly 70 to 80% of this as $v_e$.
- Electric thrust is limited by power, $F = 2\eta P/v_e$, so a higher $I_{sp}$ means less thrust per kilowatt.
- The mass of the power system leads to an optimal exhaust velocity, roughly $\sqrt{2\eta t/\alpha}$, where the power system and the propellant weigh the same.
- Low thrust means spirals lasting months, costing $\Delta v \approx v_1 - v_2$. That's more than a Hohmann transfer, but it takes far less propellant.
:::
