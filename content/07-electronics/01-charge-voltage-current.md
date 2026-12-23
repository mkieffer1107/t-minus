---
id: charge-voltage-current
title: Voltage, Current, Resistance and Power
summary: The four quantities every circuit is described in, and the law that ties them together in a resistor.
minutes: 95
prereqs:
  - work-energy
exercises:
  - {id: work-energy, w: 0.25}
objectives:
  - Use voltage as energy per charge and current as charge per second, and say where the water analogy fails
  - Apply Ohm's law to a resistor and to a length of wire, and recognize a part it doesn't describe
  - Work out the heat in a part, and choose a resistor's value and power rating so that it lasts
  - Say what a quoted voltage is measured against, and work out the error when two "grounds" aren't at the same voltage
practice:
  - finish-the-heater
  - copper-for-the-harness
  - battery-runtime
  - winch-needs-a-rest
  - false-pressure
  - one-resistor-two-limits
  - lamp-and-loose-wire
terms:
  - voltage
  - electric-current
  - resistance
  - ohms-law
  - electrical-power
  - ground-reference
  - resistor
  - e-series
notes: "Rebuilds V, I, R, P from the physics, then makes them engineering: Ohm's law as a part property, power ratings,
  prefixes, E-series, ground. Circuit-lab preset battery-resistor (goal one-milliamp). Shorted-LiPo numbers assume a
  small cell of ~20 mΩ internal resistance plus ~5 mΩ of wrench; hedged in the text. Drift velocity computed for 1 A in
  1 mm² copper, n = 8.5e28 m^-3."
---

A single lithium-polymer (LiPo) cell, the kind that runs the flight computer of a model rocket, sits at only 3.7 volts. You can put your fingers across its terminals and feel nothing at all. Now lay a steel wrench across the same two terminals. Sparks snap where it touches, the wrench gets too hot to hold, the cell swells, and there may be a fire.

It's the same cell and the same 3.7 V both times, so the voltage on its own can't be what decides whether a thing is dangerous. What differs is how much *current* flows, and that's decided by the *resistance* of whatever you've connected across the cell. Those two words, with voltage and power, are the whole vocabulary of this part of the book. You met them once in a physics course. We'll rebuild them quickly here, and then put them to the questions an engineer asks of a circuit: how much current will flow, how hot will each part get, and which part do I buy? Before the lesson is over we'll have put numbers on the wrench.

## Voltage and current, from the physics we know

Start with a wire that has charge moving along it, and pick a spot. The [[electric-current|current]] is how much charge goes past that spot each second, $I = dq/dt$. One ampere is one coulomb per second, and since an electron carries so little charge, that's about $6.24\times10^{18}$ electrons every second.

One thing about current is worth settling right away. Along a single path with no branches, the current is the *same* everywhere. Charge doesn't pile up anywhere in a wire, so whatever goes in at one end each second has to come out at the other. It isn't used up on the way around, either. What does get used up is energy, and that's the job of the second quantity.

[[voltage|Voltage]] is energy per unit of charge. To move a charge $q$ from a point B to a point A against a potential difference $V_{AB}$ you have to do [work](lesson:work-energy) $qV_{AB}$ on it, and if it goes the other way you get that much back. So one volt is one joule per coulomb. A 9 V battery hands 9 J to every coulomb that passes through it, and the circuit takes those 9 J back out, as heat or light or motion, before the coulomb gets home.

:::think
A bird sits on a single bare power line at 10,000 V and nothing happens to it. A person on a ladder who touched the same line would be killed. Why the difference?

---

Notice that the definition of voltage had two points in it, A and B. A voltage is always a difference between two places. The bird has both feet on the same wire, so the voltage between its feet is essentially zero, and almost no current goes through the bird. The person on the ladder has a hand at 10,000 V and feet at the potential of the earth, so the whole 10,000 V is *across the body*.

So "the wire is at 10,000 V" is shorthand. It means 10,000 V relative to some agreed reference point, and engineers call that reference ground.
:::

In a circuit we do the same thing on purpose. We pick one node (a point where wires join), call it 0 V, and quote every other voltage relative to it. That node is the [[ground-reference]], drawn as ⏚. In a battery circuit it's usually the negative terminal. On a rocket it's the common return conductor that every avionics box shares, which may or may not be tied to the vehicle's structure, and it doesn't have to be connected to the earth at all. So when a schematic says a node is "at 5 V", read it as $V_{\text{node}} - V_{\text{ground}} = 5\,\text{V}$.

Now, what is the voltage actually pushing on? You might picture the battery shoving electrons out of one terminal and down the wire to the lamp, and that isn't what happens. The battery's chemistry piles a little extra charge on one terminal and takes some away from the other. That charge, along with a thin layer of surface charge that spreads along the wires the moment they're connected, sets up an electric field inside every conductor in the loop, and the field pushes on the free electrons that are already sitting there. No electron has to make the trip from the battery to the lamp for the lamp to light. The electrons in the filament are pushed by the field in the filament. And the voltage between two points is the work that field does on each coulomb it carries from one point to the other.

::figure[A pump driving water around a loop of pipe, beside a battery driving current around a circuit. The pressure difference across the pump stands in for the voltage, the volume flow for the current, and the narrow pipe for the resistor.]{src="figures/charge-voltage-current-water.svg" alt="A pump driving water around a pipe loop with a narrow section, gauges showing the pressure drop across it, beside a battery driving current through a resistor with the potential drop V across it."}

:::intuition[The water analogy and its limits]
Voltage is like a pressure difference, current is like a volume flow, and a resistor is like a narrow stretch of pipe. That's what the figure draws, and for one battery and a few resistors it's a good guide.

It misleads in two ways, and you should know both. First, the energy doesn't travel *with* the electrons. In a 1 mm² copper wire carrying 1 A the electrons drift along at about 0.07 mm/s (we'll work that out in a few pages), and yet the lamp lights the moment you close the switch, because the field that pushes them is set up at nearly the speed of light. Second, an open circuit doesn't leak. Cut a wire and the current stops everywhere at once. Nothing spills out of the end.
:::

```problem
id: ground-confusion
type: self
level: 2
prompts:
  - |
    You clip a multimeter's black lead to the flight computer's ground and touch its red lead to the igniter wire. The igniter runs from a separate battery, and that battery's negative terminal isn't connected to the flight computer at all. The reading wanders about and means nothing. In two or three sentences, explain why, and say what has to be true before "the voltage on the igniter wire" means anything.
  - |
    A teammate tells you "this wire is at 12 volts". What has to be true for that statement to mean anything, and what would you check before you believed it?
rubric:
  - A voltage is only defined between two points; "the voltage of a wire" means relative to a reference node (ground)
  - Two circuits with no connection between them have no common reference, so nothing fixes the voltage between them (it floats)
  - The fix is a shared reference (the two grounds connected), or a measurement between two points of the same circuit
solution: |
  A voltage is a difference between two points. "The voltage on this wire" means the voltage relative to the circuit's chosen reference, its ground. If two circuits aren't connected anywhere, as with an igniter battery whose negative isn't tied to the flight computer's ground, they have no point in common, so nothing fixes the voltage between a node in one and a node in the other. It floats, set by whatever stray leakage there happens to be, and a meter across the two reads noise.

  For a voltage on a wire to mean something, both points have to belong to one connected circuit with an agreed reference, so the first thing to check is what it was measured against. Then either measure between the wire and its own circuit's ground (for the igniter, the igniter battery's own negative), or tie the two grounds together. A flight computer that has to *sense* the igniter circuit must do the second.
```

## Resistance and Ohm's law

Put a voltage across a piece of material and a current flows through it. How much current you get for your voltage depends on the piece, and the number that says so is its [[resistance]], the ratio of the two:

$$R = \frac{V}{I}$$

It's measured in ohms ($\Omega$), which are volts per ampere. A piece with a large $R$ needs a lot of volts for each ampere you want through it.

As it stands that's only a definition, and it doesn't promise that $R$ is the same number at every current. A [[resistor]] is a part made so that it is. Its ratio stays put: the same $R$ at 1 mA and at 100 mA, at 0 °C and at 40 °C, to within its tolerance. For a part like that,

:::key[Ohm's law]
$$V = IR$$

The voltage across a resistor is proportional to the current through it. Doubling the current doubles the voltage.
:::

Turned around, $I = V/R$, it answers the engineer's first question. You know the voltage, you know the resistor, and it tells you the current that flows.

::widget{name="circuit-lab" circuit="battery-resistor"}

The simulator opens with a 9 V battery, B1, across a 1 kΩ resistor, R1. The readouts show 9 V across R1 and 9 mA through it, which is $9/1{,}000$ of an ampere as it should be, and the moving dots stand for the current. Drag the **Resistance** slider and watch the dots slow down as $R$ goes up. If you hover over R1, or tap it on a phone, you'll see its voltage, current and power together. Then try to make exactly 1 mA flow. You can keep the 9 V and hunt for the resistance, or you can change the battery.

```problem
id: ohms-current
level: 1
quick: true
params:
  V: {choice: [3.3, 5, 9, 12, 24]}
  R: {choice: [220, 330, 470, 680, 1000, 1500, 2200, 4700]}
derived:
  I: V / R
  ImA: 1000 * I
prompts:
  - |
    A ${{R}}\,\Omega$ resistor is connected directly across a ${{V}}\,\text{V}$ supply. What current flows through it, in milliamps?
  - |
    A ${{R}}\,\Omega$ resistor has ${{V}}\,\text{V}$ across it. How many milliamps does it carry?
answer: ImA
unit: mA
hint: Ohm's law gives the current as $I = V/R$, in amperes. Multiply by 1,000 to get milliamps.
solution: |
  We know the voltage and the resistance, so Ohm's law gives the current directly:

  $$I = \frac{V}{R} = \frac{ {{V}}\,\text{V} }{ {{R}}\,\Omega } = {{I:3}}\,\text{A} = {{ImA:3}}\,\text{mA}$$

  There's a shortcut here that you'll use all the time. Volts divided by kilohms gives milliamps directly.
```

```problem
id: resistor-for-current
level: 1
params:
  V: {choice: [3.3, 5, 9, 12]}
  ImA: {choice: [0.5, 1, 2, 5, 10, 20]}
derived:
  R: V / (ImA / 1000)
prompt: |
  A sensor has to draw a steady ${{ImA}}\,\text{mA}$ from a ${{V}}\,\text{V}$ supply through a single resistor (the sensor's own resistance is negligible). What resistance do you need, in ohms?
answer: R
unit: Ω
hint: Convert the current to amperes first, then use $R = V/I$.
solution: |
  This time the current is what we're given and the resistance is what we want, so we use the definition $R = V/I$, with the current in amperes:

  $$R = \frac{V}{I} = \frac{ {{V}} }{ {{ImA}} \times 10^{-3} } = {{R}}\,\Omega$$

  In practice you'd buy the nearest standard value, and the last section of this lesson is about how those are chosen.
```

## Why a metal has a fixed resistance

Why should any material have a fixed ratio of voltage to current at all? It isn't obvious that it should. A force on a free particle makes it accelerate, so you might expect the electrons in a wire to go faster and faster for as long as the voltage is on, and the current to keep climbing. It doesn't, and to see why we have to look at what goes on inside the metal.

A wire is full of free electrons, about $n = 8.5\times10^{28}$ of them in every cubic meter of copper, flying about at random at high speed. Put a voltage $V$ across a length $\ell$ of the wire and you set up a field $E = V/\ell$ along it. The field does accelerate each electron, but only for a moment, because the electron soon runs into the vibrating lattice of atoms and comes away in some random direction, and then it has to start over. So between one collision and the next it picks up only a little extra velocity along the field. Average over all the electrons and what's left is a slow *drift velocity*, proportional to the field:

$$v_d = \mu E$$

The constant $\mu$ is called the mobility, and it's set by how often the electrons collide. The more often they're stopped, the less speed they gather in between, and the smaller $\mu$ is.

Now we count the charge going by. Take a cross-section of the wire, of area $A$, and wait a short time $dt$. Every electron within a distance $v_d\,dt$ upstream of the cross-section gets through it in that time, and each one carries a charge $q$ (for an electron, $1.6\times10^{-19}$ coulombs). That's enough to find the resistance.

:::think
How many electrons get through in the time $dt$, and so how big is the current? Put in the drift velocity, $v_d = \mu E$ with $E = V/\ell$, and form the ratio $R = V/I$.

```formula
lhs: R
answer: l / (n * q * mu * A)
vars: [l, n, q, mu, A]
symbols: {l: \ell, mu: \mu}
catch:
  - answer: n * q * mu * A / l
    say: That's the current you get for each volt. A resistance is the other way up.
  - answer: 1 / (n * q * mu * A)
    say: The length of the wire has gone missing. The field is the voltage spread over that length.
```

---

The electrons that get through fill a slab of volume $A\,v_d\,dt$, so there are $nA\,v_d\,dt$ of them, and together they carry a charge $nqA\,v_d\,dt$. Divide by $dt$ and we have the current, $I = nqA\,v_d$. Then put in $v_d = \mu E = \mu V/\ell$, and form the ratio:

$$I = nqA\,v_d = nq\mu A\,\frac{V}{\ell} \qquad\Longrightarrow\qquad R = \frac{V}{I} = \frac{\ell}{nq\mu\,A}$$
:::

Everything about the material is in the product $nq\mu$. One over that product is called the material's resistivity, $\rho$, and with it the result is shorter:

$$R = \rho\,\frac{\ell}{A}, \qquad \rho = \frac{1}{nq\mu}$$

Look at what happened to the voltage. It dropped out of the ratio, and that is Ohm's law. As long as the number of carriers $n$ and the collision rate behind $\mu$ don't depend on the current, the current is proportional to the push. What's left in $R$ reads just like the pipes of the water analogy: a longer conductor resists more, a thicker one resists less, and the material comes in only through $\rho$.

Let's put copper in. Its resistivity is about $1.7\times10^{-8}\,\Omega\,\text{m}$, so a meter of wire $1\,\text{mm}^2$ in cross-section, which is $10^{-6}\,\text{m}^2$, has $R = 1.7\times10^{-8} \times 1/10^{-6} = 0.017\,\Omega$. That's very little, which is why we usually get away with pretending wires have none. The same count of charge also gives us the drift speed I quoted in the analogy. Solve $I = nqA\,v_d$ for $v_d$, with 1 A in that wire:

$$v_d = \frac{I}{nqA} = \frac{1}{8.5\times10^{28} \times 1.6\times10^{-19} \times 10^{-6}} \approx 7\times10^{-5}\,\text{m/s}$$

Seven hundredths of a millimeter per second. An electron in that wire would take about four hours to travel a meter.

::figure[Inside a metal-film resistor, and a magnified piece of its film. The helical cut turns the film into a long, narrow track, which is how a small part reaches a large $R = \rho\ell/A$. Inside the track the field pushes the electrons into a slow drift between collisions.]{src="figures/charge-voltage-current-resistor.svg" alt="A metal-film resistor cut away to show a helical track in the film on a ceramic rod, and a magnified block of film of length l and area A in which electrons zigzag between collisions and drift against the field."}

A real resistor is built around $R = \rho\ell/A$. In the metal-film type in the figure, a thin film of alloy coats a ceramic rod, and a groove is cut around it until the track that's left is long and narrow enough to give the value that's wanted. The alloy is chosen so that its resistivity hardly changes with temperature.

That last choice tells you something about the status of [[ohms-law]]. Conservation of charge is a law of nature, and nothing gets around it. Ohm's law isn't like that. It's a *property that some parts have*, and others don't. A metal-film resistor obeys it very closely, because it was made to. A light-bulb filament doesn't: its resistance rises roughly tenfold as it heats up. An LED, which we'll light in [the bench lab](lesson:lab-bench-basics), doesn't obey it at all, since its voltage hardly changes while its current changes a hundredfold.

The drift picture says why each of them fails. We needed $n$ and $\mu$ to stay constant. In a hot filament the lattice vibrates harder and the collisions come more often, so $\mu$ falls as the current rises. In an LED the number of carriers able to cross the junction is itself set by the voltage, so $n$ isn't a constant. Engineers still write $R = V/I$ for parts like these at one operating point, but the number holds only there and it changes as soon as anything else does.

If you worked through [the thermal circuits lesson](lesson:thermal-circuits), you've used this mathematics already. There it was $\Delta T = \dot Q R_{th}$, with the temperature difference playing the voltage and the heat flow playing the current.

```problem
id: copper-for-the-harness
level: 2
params:
  P: {range: [120, 480], step: 20}
  L: {range: [10, 30], step: 5}
  pct: {choice: [3, 4, 5]}
derived:
  I: P / 28
  dV: 28 * pct / 100
  A: 2 * 0.017 * L * I / dV
  mass: 8900 * 2 * L * A / 1000000
  saved: 0.75 * mass
prompt: |
  The battery is at one end of a long vehicle and the load is at the other, and you have to choose the copper between them. A thin wire is light and wastes voltage. A thick one is heavy.
steps:
  - ask: |
      The load is a distance $\ell$ from the battery and draws a current $I$. One wire takes the current out and a second, just like it, brings it back. Each has a cross-section $A$ and is made of metal of resistivity $\rho$. How much of the battery's voltage never reaches the load?
    lhs: \Delta V
    answer: 2 * rho * l * I / A
    vars: [rho, l, I, A]
    symbols: {rho: \rho, l: \ell}
    catch:
      - {answer: rho * l * I / A, say: "That's the wire going out. How does the current get home?"}
      - {answer: 2 * rho * l / A, say: "That's the resistance of the two wires. How many volts does the current drop across it?"}
    hints:
      - What's the resistance of one wire, and how many of them does the current go through?
    solution: |
      The current goes through ${2\ell}$ of wire, out and back, so the wiring has a resistance $R = \rho\,2\ell/A$. By Ohm's law it takes

      $$\Delta V = IR = \frac{2\rho\,\ell\,I}{A}$$
  - ask: |
      The bus is at $28\,\text{V}$ and the load takes ${{P}}\,\text{W}$, ${{L}}\,\text{m}$ away. At most ${{pct}}\,\%$ of the 28 V may be lost in the wiring. What cross-section must each copper wire have, in square millimeters? (Take $\rho = 1.7\times10^{-8}\,\Omega\,\text{m}$, and work out the current as if the load got the full 28 V.)
    answer: A
    unit: mm²
    hints:
      - The current isn't given, but a power and a voltage are.
    solution: |
      The load's current is $I = P/V = {{P}}/28 = {{I}}\,\text{A}$, and the wiring may take ${{pct}}\,\%$ of 28 V, which is ${{dV}}\,\text{V}$. Turn the formula around for the area:

      $$A = \frac{2\rho\,\ell\,I}{\Delta V} = \frac{2 \times 1.7\times10^{-8} \times {{L}} \times {{I}} }{ {{dV}} } \approx {{A:3}}\times10^{-6}\,\text{m}^2$$

      and that's ${{A:3}}\,\text{mm}^2$.
  - ask: |
      Someone proposes a $56\,\text{V}$ bus instead. The load takes the same power, and the wiring may waste the same *percentage* of the bus voltage as before. How many kilograms of copper would that save? (Copper is $8{,}900\,\text{kg/m}^3$, and leave out the insulation.)
    answer: saved
    unit: kg
    tolerance: 0.03
    hints:
      - Two things in your formula change. What happens to the current, and what happens to the volts you're allowed to lose?
    solution: |
      Twice the voltage gives the same power with half the current, and the same percentage of 56 V is twice as many volts. Look at the formula: $I$ has halved on the top and $\Delta V$ has doubled on the bottom, so the area drops to a quarter, and three quarters of the copper goes.

      The 28 V wiring is ${{L}}\,\text{m}$ out and ${{L}}\,\text{m}$ back:

      $$8{,}900 \times 2 \times {{L}} \times {{A:4}}\times10^{-6} \approx {{mass:3}}\,\text{kg}$$

      and three quarters of that is ${{saved:3}}\,\text{kg}$. That's why big spacecraft run their main bus at 100 V or more, and put up with the harder switching and insulation that come with it.
```

```problem
id: false-pressure
level: 3
params:
  Pfs: {choice: [40, 60, 100, 160]}
  L: {range: [6, 14], step: 1}
  A: {choice: [0.5, 0.75, 1]}
  Iv: {range: [0.6, 2], step: 0.2}
derived:
  R: 0.017 * L / A
  V: Iv * R
  bpv: Pfs / 4
  err: V * bpv
prompt: |
  A pressure sensor sits beside a valve at the tail of a rocket, ${{L}}\,\text{m}$ of wire away from the flight computer and its battery. The sensor puts out $0.5\,\text{V}$ at zero pressure and $4.5\,\text{V}$ at ${{Pfs}}\,\text{bar}$, in a straight line, and those voltages are between its signal terminal and its own ground terminal.

  To save weight, one ground wire serves both the sensor and the valve. It's copper ($\rho = 1.7\times10^{-8}\,\Omega\,\text{m}$), ${{A}}\,\text{mm}^2$ in cross-section. The computer measures the signal against the ground at its own end.

  With the valve shut the reading is right. The valve opens, takes ${{Iv}}\,\text{A}$, and at that moment the pressure on the screen jumps. The pressure in the pipe hasn't changed at all. By how many bar is the reading wrong now? Make it positive if it's too high. (The sensor's own current is a few milliamps, and you can leave it out.)
answer: err
unit: bar
tolerance: 0.03
hints:
  - The sensor and the computer each measure from "ground". Are the two grounds at the same voltage?
  - The valve's current goes home along the shared wire, from the tail to the computer.
solution: |
  The sensor is doing its job. Its signal is right against its own ground terminal, and the computer is measuring against a different point, the other end of the ground wire. So the question is how far apart those two points are.

  The valve's current returns along that wire, and the wire has a resistance:

  $$R = \rho\,\frac{\ell}{A} = \frac{1.7\times10^{-8} \times {{L}} }{ {{A}}\times10^{-6} } \approx {{R:3}}\,\Omega, \qquad V = IR = {{Iv}} \times {{R:3}} \approx {{V:3}}\,\text{V}$$

  The current runs from the tail to the computer, and current in a resistor runs downhill, so the sensor's ground is the higher end. Everything the sensor puts out is lifted by ${{V:3}}\,\text{V}$, and the reading is too high.

  In bar, the 4 V between empty and full scale stand for ${{Pfs}}\,\text{bar}$, so each volt is ${{bpv}}\,\text{bar}$:

  $${{V:3}} \times {{bpv}} \approx {{err:3}}\,\text{bar}$$

  The cure is a separate return wire for the valve, so that the sensor's ground wire carries only the sensor's few milliamps.
```

```problem
id: lamp-and-loose-wire
type: self
level: 2
prompt: |
  A colleague is rewiring a $28\,\text{V}$ equipment bay and sends you two notes.

  "One. The filament lamp in the bay measures $1.4\,\Omega$ on my meter. On 28 V that's 20 A, so I'm ordering heavy cable and a 25 A fuse for it."

  "Two. The old heater has been taken out, and its two wires just stop in midair, still connected to the battery. Current must be leaking out of the ends all day. Let's find them before the battery runs flat."

  Write back. Say what current you'd expect the lamp to settle at and how you'd check it, and say what, if anything, is wrong with leaving the two wires as they are.
rubric:
  - The 1.4 Ω was measured on a cold filament. Lit, its resistance is roughly ten times as high, so expect about 2 A, after a brief surge when it's switched on
  - Checks it by measuring the voltage and the current with the lamp lit, because a filament has no single resistance for Ohm's law to use
  - Nothing leaks from an open end. With no closed path there's no current, which is where the picture of water in a pipe misleads
  - There are still 28 V between the two ends, so if they touch each other they short the battery. Disconnect them or insulate them
solution: |
  "On the lamp: your meter pushed a tiny current through a cold filament. A filament isn't an ohmic part. White hot, it has about ten times the resistance it has cold, so I'd expect something like $14\,\Omega$ and $2\,\text{A}$, or about 56 W. To be sure, light it and measure the voltage across it and the current through it at the same time. You're right about the 20 A for the first few milliseconds, while the filament is still cold, so pick a fuse that can stand a short surge. But the cable only has to carry 2 A.

  "On the wires: no current is leaving them, and the battery won't notice them. An open end isn't an open pipe. Without a closed path nothing flows anywhere in the wire. What worries me is that the full 28 V is still there between the two ends. If they swing together, or one touches metal that's connected to the other side of the battery, it's a dead short through thin wire. So disconnect them at the battery end, and until then tape each one up separately."
```

## Power and heat

We've got how much current flows. Next is how hot things get, and it takes one line. Voltage is joules per coulomb and current is coulombs per second, so multiply them and the coulombs cancel:

$$P = V\,I \qquad \left[\frac{\text{J}}{\text{C}}\cdot\frac{\text{C}}{\text{s}} = \frac{\text{J}}{\text{s}} = \text{W}\right]$$

That's joules per second, the [[electrical-power]] delivered to a part. We never said what kind of part, so it holds for *any* part, a resistor or a motor or an LED. For a resistor we can go further, because Ohm's law ties $V$ to $I$. Put $V = IR$ into $P = VI$ and the voltage goes, leaving $P = (IR)I = I^2R$.

:::think
With a battery it's the voltage you know, and the current is whatever the resistor lets through. So get rid of the current instead.

```formula
lhs: P
answer: V^2 / R
vars: [V, R]
catch:
  - answer: V^2 * R
    say: Check the units. An ohm is a volt per ampere, and volts times amperes is what you want left.
```

---

Put $I = V/R$ into $P = VI$ and the current goes, leaving $P = V(V/R) = V^2/R$.
:::

:::key[Power in a resistor]
$$P = VI = I^2 R = \frac{V^2}{R}$$
:::

You use whichever form has in it what you know. But read them back and they seem to disagree. $I^2R$ says more resistance means more heat, and $V^2/R$ says *less* resistance means more heat.

:::think
Which of the two would you believe for a wrench across a battery? And when is the other one right?

---

Both are true, because they're about different situations. If something holds the current fixed, a bigger resistor has more voltage across it and so takes more power. If something holds the voltage fixed, as a battery does, a smaller resistor lets more current through and takes more power. A wrench across a battery is the fixed-voltage case pushed as far as it goes.
:::

In a resistor every one of those watts becomes heat, and heat is what destroys components. So a resistor comes with a **power rating**, the dissipation it can survive continuously at a stated ambient temperature. The common through-hole resistors in a kit are $\tfrac14\,\text{W}$ parts. Small surface-mount ones are often $0.1\,\text{W}$ or less, and the datasheet says which.

:::rule[Derate by half]
Choose a resistor whose rating is at least **twice** the power you expect it to dissipate. A resistor run at its full rating gets hot enough to discolor a circuit board, and its value drifts. Inside an enclosure or in vacuum, where there's less to cool it, derate further.
:::

Now we can go back to the wrench.

:::example[Why a shorted LiPo is dangerous]
A 3.7 V LiPo cell has an internal resistance of roughly $20\,\text{m}\Omega$ (small cells have a few tens of milliohms, large packs a few). A wrench across its terminals adds about $5\,\text{m}\Omega$. How much current flows, and how much power is released?

---

Before calculating, what should we expect? The only thing limiting the current is the resistance of the loop, and that's a few hundredths of an ohm, so the answer is going to be big. The cell's internal resistance and the wrench are in the same loop, one after the other, so the 3.7 V has to push the current through both of them:

$$I = \frac{V}{R} = \frac{3.7}{0.020 + 0.005} = 148\,\text{A}$$

The power is $P = VI = 3.7 \times 148 \approx 550\,\text{W}$. That's the output of a small electric heater, and it's being released in a wrench and a pouch the size of a matchbox.

Where does it go? The same current runs through both resistances, so by $P = I^2R$ the power divides between them in proportion to their resistance. The cell gets $148^2 \times 0.020 \approx 440\,\text{W}$ and the wrench gets the other $110\,\text{W}$. So most of the heat isn't in the wrench at all. The cell is heating itself from the inside, where you can't get at it. People keep LiPo packs in fire-resistant bags for that reason, and every battery lead on a vehicle has a fuse as close to the cell as it can be put.

And your fingers? Skin has a resistance of many thousands of ohms, so the same 3.7 V drives almost no current through it.
:::

A LiPo pack has one more number printed on it, its capacity in milliamp-hours (mAh). A current multiplied by a time is a charge, so the capacity is the charge the pack can deliver from full to empty: $1\,\text{mAh} = 10^{-3}\,\text{A} \times 3{,}600\,\text{s} = 3.6\,\text{C}$. Divide it by the current a load draws and you have how long the pack can run that load.

```problem
id: power-forms
type: expression
level: 1
vars: {I: [0.001, 2], R: [1, 10000]}
prompt: |
  A resistor $R$ carries a current $I$. Starting from $P = VI$ and Ohm's law, write the power it dissipates in terms of $I$ and $R$ only.
lhs: P
answer: I^2 * R
catch:
  - {answer: I * R, say: "That's the voltage across it. How many joules a second does the current make of it?"}
answerTex: I^2 R
solution: |
  The voltage is the thing we want to get rid of, and Ohm's law tells us what it is for a resistor, $V = IR$. Put that into $P = VI$:

  $$P = (IR)\,I = I^2 R$$

  So at a fixed current, the power grows in direct proportion to the resistance.
```

```problem
id: resistor-rating
level: 2
params:
  V: {choice: [3.3, 5, 9, 12]}
  R: {choice: [47, 68, 100, 150, 220, 330, 470, 1000]}
derived:
  P: V^2 / R
  PmW: 1000 * P
  P2mW: 2000 * P
  rating: if(2 * P <= 0.125, 0.125, if(2 * P <= 0.25, 0.25, if(2 * P <= 0.5, 0.5, if(2 * P <= 1, 1, if(2 * P <= 2, 2, 5)))))
require: 2 * P <= 5
prompt: |
  A ${{R}}\,\Omega$ resistor sits directly across a ${{V}}\,\text{V}$ supply. Resistors come in ratings of $\tfrac18$, $\tfrac14$, $\tfrac12$, 1, 2 and 5 W. Following the rule of derating by half, what's the smallest rating you should buy? Give it in watts (for example `0.25`).
answer: rating
abs: 0.001
hints:
  - You know both $V$ and $R$, so the form to use is $P = V^2/R$.
  - The rating has to be at least twice the dissipation.
solution: |
  We know the voltage and the resistance, so the dissipation is

  $$P = \frac{V^2}{R} = \frac{ ({{V}}\,\text{V})^2 }{ {{R}}\,\Omega } = {{PmW:3}}\,\text{mW}$$

  The rule asks for a rating of at least twice that, which is about ${{P2mW:3}}\,\text{mW}$. The smallest standard rating that covers it is **${{rating}}\,\text{W}$**.
```

```problem
id: short-circuit-current
level: 2
params:
  cells: {choice: [1, 2, 3, 4]}
  rc: {range: [5, 30], step: 1}
  rw: {range: [2, 10], step: 1}
derived:
  V: 3.7 * cells
  Rm: cells * rc + rw
  Rt: Rm / 1000
  I: V / Rt
  P: V * I
prompt: |
  A ${{cells}}\text{S}$ LiPo pack (the number says how many 3.7 V cells it has in series) has an internal resistance of ${{rc}}\,\text{m}\Omega$ per cell. A dropped tool shorts its terminals with ${{rw}}\,\text{m}\Omega$. Estimate the current, in amps.
answer: I
unit: A
hints:
  - Cells in series add their voltages *and* their internal resistances.
  - Convert milliohms to ohms before you divide.
solution: |
  Cells in series add their voltages, so the pack is at ${{cells}} \times 3.7 = {{V}}\,\text{V}$. Their internal resistances add too, and the tool is in the same loop, so the total resistance is ${{cells}} \times {{rc}} + {{rw}} = {{Rm}}\,\text{m}\Omega = {{Rt:3}}\,\Omega$. Then Ohm's law gives the current:

  $$I = \frac{ {{V}} }{ {{Rt:3}} } = {{I:3}}\,\text{A}$$

  That's $P = VI \approx {{P:2}}\,\text{W}$, and the share that falls on the cells' own resistance is heat inside the pack. A real pack would deliver somewhat less, because the cell voltage collapses at currents like these, but it doesn't change the conclusion. The pack needs a fuse.
```

```problem
id: battery-runtime
level: 3
params:
  cells: {choice: [2, 3]}
  cap: {choice: [1000, 1500, 2200, 3000]}
  R: {choice: [10, 15, 22, 33, 47]}
derived:
  V: 3.7 * cells
  I: V / R
  Q: 3.6 * cap
  P: V * I
  t: cap / 1000 / I * 60
prompt: |
  A ${{cells}}\text{S}$ LiPo pack (${{cells}}$ cells in series, ${{V}}\,\text{V}$ nominal) rated at ${{cap}}\,\text{mAh}$ powers a ${{R}}\,\Omega$ heater that keeps a battery bay warm on the pad. Treating the pack voltage as constant, for how many minutes can it run the heater?
answer: t
unit: min
hints:
  - A milliamp-hour is a quantity of *charge*. How many coulombs is ${{cap}}\,\text{mAh}$?
  - The time is the charge divided by the current.
solution: |
  Start with the current the heater draws, $I = V/R = {{V}}/{{R}} = {{I:4}}\,\text{A}$. While it's on, the heater dissipates $P = V^2/R = {{P:3}}\,\text{W}$.

  Now the capacity. A milliamp-hour is a current multiplied by a time, so it's a charge: ${{cap}}\,\text{mAh} = {{cap}} \times 10^{-3}\,\text{A} \times 3{,}600\,\text{s} = {{Q}}\,\text{C}$.

  The heater takes ${{I:4}}$ of those coulombs every second, so the pack lasts

  $$t = \frac{Q}{I} = \frac{ {{Q}}\,\text{C} }{ {{I:4}}\,\text{A} }$$

  The coulombs cancel against the coulombs per second and leave seconds. Divide by 60 to turn them into minutes, and the pack runs the heater for about ${{t:3}}\,\text{min}$.

  In practice the pack voltage falls as it discharges, and a LiPo should be stopped well before it's empty, so the time you can really use is noticeably shorter.
```

```problem
id: finish-the-heater
level: 1
cases:
  - {Vf: 8.4, Ve: 6.6}
  - {Vf: 12.6, Ve: 9.9}
  - {Vf: 16.8, Ve: 13.2}
params:
  Pn: {range: [4, 12], step: 0.5}
derived:
  R: Ve^2 / Pn
  I: Vf / R
  Pf: Vf * I
  rate: 2 * Pf
prompt: |
  This one is half done, and you finish it.

  The heater in a battery bay is a single resistor straight across the pack. It has to give at least ${{Pn}}\,\text{W}$ for as long as there's anything left in the pack, which is at ${{Vf}}\,\text{V}$ when it's full and ${{Ve}}\,\text{V}$ when it's flat.

  **First,** the resistance. The battery sets the voltage, so the power is $V^2/R$, and it's smallest when the pack is flat. That's when the ${{Pn}}\,\text{W}$ are hardest to get:

  $$R = \frac{ {{Ve}}^2 }{ {{Pn}} } \approx {{R}}\,\Omega$$

  **Second,** the current when the pack is full, through that same resistor:

  $$I = \frac{ {{Vf}} }{ {{R}} } \approx {{I}}\,\text{A}$$

  **Third,** you're about to order the resistor. What's the smallest power rating you'd accept, in watts, if it must never run at more than half of its rating?
answer: rate
unit: W
hints:
  - At which end of the pack's range does the resistor run hottest?
solution: |
  The ${{Pn}}\,\text{W}$ is what the heater gives with a flat pack. The resistor has to survive a full one, and then it dissipates

  $$P = VI = {{Vf}} \times {{I}} \approx {{Pf}}\,\text{W}$$

  Twice that is ${{rate:3}}\,\text{W}$. Work from the ${{Pn}}\,\text{W}$ in the requirement and you'd order a part that runs well over half its rating every time the pack is fresh.
```

```problem
id: winch-needs-a-rest
level: 3
params:
  m: {range: [150, 300], step: 10}
  vc: {range: [8, 15], step: 1}
  ef: {range: [0.45, 0.6], step: 0.05}
  Q: {range: [16, 40], step: 2}
  h: {range: [8, 16], step: 1}
derived:
  v: vc / 100
  mech: 9.81 * m * v
  I: round(mech / (ef * 24), 1)
  Pin: 24 * I
  heat: Pin - mech
  t: 1000 * Q / heat
  H: v * t
  spare: H - h
require: abs(spare) > 1.5
prompt: |
  An electric winch raises a small rocket on its launch rail. It lifts ${{m}}\,\text{kg}$ at a steady ${{v}}\,\text{m/s}$, and while it does, it draws ${{I:.1f}}\,\text{A}$ from a $24\,\text{V}$ battery. Whatever the winch wastes warms its motor. The motor can take in ${{Q}}\,\text{kJ}$ before it has to be left to cool, and it loses next to nothing in the time a lift takes.

  The rocket has to go up ${{h}}\,\text{m}$. Will it get there in one go? Answer with the height to spare, in meters, and make it negative if the winch has to stop on the way. Take $g = 9.81\,\text{m/s}^2$.
answer: spare
unit: m
abs: 0.3
hints:
  - Every second, so many joules leave the battery and so many go into lifting. Where are the rest?
  - The rate at which a force does work is $Fv$, from [Work, Energy and Power](lesson:work-energy).
solution: |
  What limits the winch is heat, so we need the heat it makes each second, and that's what goes in less what comes out as lifting.

  Going in, volts times amperes: $P = VI = 24 \times {{I:.1f}} = {{Pin}}\,\text{W}$.

  Coming out, the winch pulls with a force $mg$ and moves the load at $v$, and [the rate of work](lesson:work-energy) is force times speed:

  $$mgv = {{m}} \times 9.81 \times {{v}} \approx {{mech}}\,\text{W}$$

  The motor soaks up the difference, ${{Pin}} - {{mech}} \approx {{heat}}\,\text{W}$. So it reaches its limit after

  $$t = \frac{ {{Q}} \times 1{,}000 }{ {{heat}} } \approx {{t}}\,\text{s}$$

  and by then it has lifted the rocket ${{v}} \times {{t}} \approx {{H:3}}\,\text{m}$. Against the ${{h}}\,\text{m}$ it needs, that leaves ${{spare:.1f}}\,\text{m}$.
```

## Buying a resistor

The last of the engineer's questions is which part to buy, and two bits of notation come first. The quantities in a circuit run over many powers of ten, from megohms to milliamps, so the prefixes do a lot of the work:

| Prefix | k | M | m | μ | n |
|:--|:--:|:--:|:--:|:--:|:--:|
| Factor | $10^3$ | $10^6$ | $10^{-3}$ | $10^{-6}$ | $10^{-9}$ |

Schematics often put the prefix where the decimal point would go, or an R if there's no prefix, so `4k7` means $4.7\,\text{k}\Omega$ and `R47` means $0.47\,\Omega$.

Now suppose your calculation says you need $1{,}234\,\Omega$. You can't buy that. Resistors are made in a fixed list of values called the [[e-series]], which divide each decade into equal steps on a *logarithmic* scale, so that the gap between one value and the next is always the same percentage. The E12 series has twelve values per decade, and was originally made at 10% tolerance:

$$10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82$$

Each one is about $10^{1/12} \approx 1.21$ times the one before, and the list repeats in every decade: 100, 120, 150 and so on. E24 adds a value between each pair (11, 13, 16, 20, …) for 5% parts. A kit usually holds E12 or E24 values from $10\,\Omega$ to $1\,\text{M}\Omega$.

:::think
Why are the values spaced logarithmically, and not in equal steps of, say, $100\,\Omega$?

---

Because what matters is the *relative* error. Equal steps of 100 Ω would be uselessly coarse down at 47 Ω and needlessly fine up at 470 kΩ. With equal ratios, the nearest standard value is never more than about 10% away from what you wanted (E12) or 5% away (E24), whichever decade you're in.

The step and the tolerance are matched to each other, too. With E12 parts at ±10%, the tolerance bands of neighboring values just about touch, so any resistance you might need lies inside the band of some part. Making the steps any finer would be pointless when the parts themselves are only good to 10%.
:::

Through-hole resistors show their value as colored bands: two or three digits, then a multiplier, then a band for the tolerance. Brown-black-red reads 1, 0, ×100, which is $1\,\text{k}\Omega$. I wouldn't bother memorizing the colors, because a meter reads the value directly, and we'll use one in [the bench lab](lesson:lab-bench-basics).

```problem
id: pick-e12
level: 2
params:
  V: {choice: [3.3, 5, 9, 12, 24]}
  ImA: {range: [0.3, 40], step: 0.1}
derived:
  Rmin: V / (ImA / 1000)
  d: floor(log10(Rmin))
  m: Rmin / 10^d * 0.9999
  k: if(m <= 1, 1, if(m <= 1.2, 1.2, if(m <= 1.5, 1.5, if(m <= 1.8, 1.8, if(m <= 2.2, 2.2, if(m <= 2.7, 2.7, if(m <= 3.3, 3.3, if(m <= 3.9, 3.9, if(m <= 4.7, 4.7, if(m <= 5.6, 5.6, if(m <= 6.8, 6.8, if(m <= 8.2, 8.2, 10))))))))))))
  Rbuy: k * 10^d
  Iact: 1000 * V / Rbuy
require: abs(Rmin / 10^d - 1.2) > 0.01 && abs(Rmin / 10^d - 1.5) > 0.01 && abs(Rmin / 10^d - 2.2) > 0.01 && abs(Rmin / 10^d - 3.3) > 0.01 && abs(Rmin / 10^d - 4.7) > 0.01 && abs(Rmin / 10^d - 6.8) > 0.01 && abs(Rmin / 10^d - 1) > 0.01 && abs(Rmin / 10^d - 1.8) > 0.01 && abs(Rmin / 10^d - 2.7) > 0.01 && abs(Rmin / 10^d - 3.9) > 0.01 && abs(Rmin / 10^d - 5.6) > 0.01 && abs(Rmin / 10^d - 8.2) > 0.01 && Rmin / 10^d < 9.99
prompt: |
  A part fed from ${{V}}\,\text{V}$ through a single resistor must never draw more than ${{ImA}}\,\text{mA}$. Your kit has the E12 values only (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 in every decade). Which resistor do you use? Give its value in ohms.
answer: Rbuy
unit: Ω
tolerance: 0.005
hints:
  - The minimum resistance is $V/I_{\max}$. A smaller resistor would let more current flow.
  - Go *up* to the next E12 value, not to the nearest one.
solution: |
  A smaller resistor lets more current through, so the current limit sets a smallest allowed resistance:

  $$R_{\min} = \frac{V}{I_{\max}} = \frac{ {{V}} }{ {{ImA}} \times 10^{-3} } = {{Rmin:4}}\,\Omega$$

  You can't buy that value. Rounding *down* would let the current go over the limit, so we take the next E12 value up, which is **${{Rbuy}}\,\Omega$**. The current is then ${{V}}\,\text{V}/{{Rbuy}}\,\Omega = {{Iact:4}}\,\text{mA}$, which is under the ${{ImA}}\,\text{mA}$ limit.
```

```problem
id: one-resistor-two-limits
level: 3
cases:
  - {Vlo: 24, Vhi: 29, Ia: 2, st: 0.25}
  - {Vlo: 10, Vhi: 12.6, Ia: 4.5, st: 0.5}
  - {Vlo: 11, Vhi: 14, Ia: 4.5, st: 0.5}
params:
  j: {int: [0, 9]}
derived:
  Imin: Ia + j * st
  Rtop: 1000 * Vlo / Imin
  Rbot: Vhi^2 / 0.125
  d: floor(log10(Rtop))
  m: Rtop / 10^d
  k: if(m >= 8.2, 8.2, if(m >= 6.8, 6.8, if(m >= 5.6, 5.6, if(m >= 4.7, 4.7, if(m >= 3.9, 3.9, if(m >= 3.3, 3.3, if(m >= 2.7, 2.7, if(m >= 2.2, 2.2, if(m >= 1.8, 1.8, if(m >= 1.5, 1.5, if(m >= 1.2, 1.2, 1)))))))))))
  kn: if(m >= 8.2, 10, if(m >= 6.8, 8.2, if(m >= 5.6, 6.8, if(m >= 4.7, 5.6, if(m >= 3.9, 4.7, if(m >= 3.3, 3.9, if(m >= 2.7, 3.3, if(m >= 2.2, 2.7, if(m >= 1.8, 2.2, if(m >= 1.5, 1.8, if(m >= 1.2, 1.5, 1.2)))))))))))
  Re: round(k * 10^d)
  buy: if(Re >= Rbot, Re, 0)
require: [m / k > 1.01, kn / m > 1.01, abs(Re / Rbot - 1) > 0.03]
prompt: |
  A limit switch on the launch tower tells the control room that an arm has swung clear. Its contacts slowly grow a film of oxide, and what keeps them clean is the current through them: the maker asks for at least ${{Imin}}\,\text{mA}$ whenever the switch is closed. One resistor in series with the switch sets that current. The supply isn't steady. It's anywhere between ${{Vlo}}$ and ${{Vhi}}\,\text{V}$.

  Your kit has quarter-watt resistors in the E12 values (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 in every decade), and nothing is to run at more than half its rating. The supply is a battery, so you'd like the largest resistor that will do. Which one do you fit, in ohms? If none of them will do, answer 0.
answer: buy
unit: Ω
abs: 1
hints:
  - There are two requirements, and the supply does its worst for each of them at a different end of its range.
  - The current is smallest at the lowest voltage, and the heat is largest at the highest.
solution: |
  Two things can go wrong, and they pull opposite ways. Too much resistance and the contacts don't get their current. Too little and the resistor runs hot. So we want a largest and a smallest resistance, each worked out at the end of the supply's range where it's hardest to meet.

  The current is smallest when the voltage is, so that end sets the largest resistance:

  $$R_{\max} = \frac{ {{Vlo}}\,\text{V} }{ {{Imin}}\,\text{mA} } \approx {{Rtop}}\,\Omega$$

  The heat is $V^2/R$, which is largest at ${{Vhi}}\,\text{V}$, and it mustn't pass half of $0.25\,\text{W}$:

  $$R_{\min} = \frac{ {{Vhi}}^2 }{0.125} \approx {{Rbot}}\,\Omega$$

  The largest E12 value under the first limit is ${{Re}}\,\Omega$. If it's above the second limit, that's the one to fit. If it's below, no quarter-watt resistor meets both, and that makes the answer here ${{buy}}$.

  When nothing fits, the thing to change is the rating. A half-watt part may turn twice the heat out, so its smallest resistance is half as big, and the gap opens up again.
```

:::recap
- Current is charge per second ($1\,\text{A} = 1\,\text{C/s}$). Voltage is energy per charge ($1\,\text{V} = 1\,\text{J/C}$) and is always measured between two points. Ground is the node we agree to call 0 V.
- A resistor obeys $V = IR$. Ohm's law is a property of that kind of part, and filaments and LEDs don't obey it.
- The power into any part is $P = VI$. For a resistor it's also $I^2R$ and $V^2/R$, and all of it becomes heat.
- Resistors are bought from the E-series, with a power rating at least twice the expected dissipation.
- A short circuit is limited only by very small resistances, so its current and heat are very large. Every battery needs a fuse.
:::
