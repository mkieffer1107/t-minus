---
id: inductors-rlc
title: Inductors, RL and RLC Circuits
summary: The inductor as electrical inertia, the voltage spike a coil makes when you switch it off, and the series RLC circuit as a mass on a spring.
minutes: 110
prereqs:
  - capacitors-rc
  - second-order-odes
  - forced-response
exercises:
  - first-order-odes
  - second-order-odes
  - forced-response
objectives:
  - Use $v = L\,di/dt$ and explain why an inductor's current can't jump
  - Work out an RL transient, and predict the inductive kick when a switch opens
  - Map a series RLC circuit onto the mass–spring–damper equation
  - Compute the resonant frequency, the damping ratio and the quality factor
practice:
  - finish-the-coil
  - kick-voltage
  - valve-release
  - ringing-node
  - bench-double
  - hot-plug
  - spark-at-the-connector
terms:
  - inductor
  - inductance
  - rl-circuit
  - rlc-circuit
  - quality-factor
  - inductive-kick
  - resonant-frequency
notes: "Analogy table L↔m, R↔c, 1/C↔k. Inductive kick when switching solenoid valves and motors (sets up
  flyback diodes). circuit-lab presets: rl-kick and rlc-ring (both shipped)."
---

The propellant valve on a test stand is often a solenoid, a coil of wire that pulls an iron plunger when current flows through it. Suppose a student team drives one from a 12 V supply through a transistor switch. They command it open, and it clicks open. They command it closed, and it closes, but afterward the transistor is dead, with a hole burned through it.

Nothing in the last lesson predicts this. You'd think a coil that's been switched off would just stop, quietly, and 12 V can't have done the damage, because the transistor sat on 12 V the whole time the valve was shut.

The explanation is the capacitor's rule turned around. A capacitor's *voltage* can't jump, and we're about to see that a coil's *current* can't jump either. Try to stop the current suddenly and the coil raises whatever voltage it takes to keep that current flowing for a moment longer, and a moment is all it takes to kill a transistor.

## Electrical inertia

An [[inductor]] is a coil of wire, and everything it does comes from its magnetic field. Current through the coil makes a field. If the current changes, the field changes with it, and Faraday's law says a changing magnetic flux through a loop of wire induces a voltage around that loop, in the direction that opposes the change. So a coil pushes back against any attempt to change its current. What we want is the size of that push, written in terms of the current.

Start with the field. It's proportional to the current that makes it, because the Biot–Savart law is linear in the current: twice the current, twice the field everywhere. So the flux $\Phi$ through each turn of the coil is proportional to the current too. The coil has $N$ turns in series and each one has the flux through it, so what Faraday's law cares about is the total, $N\Phi$, which is called the flux linkage, and that's also proportional to the current. Let's call the constant of proportionality $L$:

$$N\Phi = L\,i$$

Faraday's law says the voltage across the coil is the rate of change of the flux linkage, and $L$ is a fixed property of the coil, so

$$v = \frac{d(N\Phi)}{dt} = L\,\frac{di}{dt}$$

For one shape of coil we can write $L$ down. Take a long solenoid of $N$ turns, length $\ell$ and cross-section $A$. The field inside it is $B = \mu_0 N i/\ell$, each turn links a flux $BA$, and there are $N$ turns, so $N\Phi = \mu_0 N^2 A\,i/\ell$ and

$$L = \frac{\mu_0 N^2 A}{\ell}$$

The $N$ is squared because each turn does two jobs: it helps make the field, and it feels the field. Put in some numbers. A coil of 1,000 turns, 5 cm long and 1 cm² in cross-section, with nothing but air inside, has

$$L = \frac{(4\pi\times10^{-7}\,\text{H/m})(1{,}000)^2(10^{-4}\,\text{m}^2)}{0.05\,\text{m}} \approx 2.5\,\text{mH}$$

The iron in a real solenoid valve raises that many times over, which is why the coils later in this lesson are around 100 mH.

So for an ideal coil the voltage is proportional to how fast the current is changing, and to nothing else:

:::key[The inductor law]
$$v = L\,\frac{di}{dt}$$

The constant $L$ is the [[inductance]], in henries (H). A steady current needs no voltage at all, so at DC an ideal inductor is a short circuit (a real coil has the resistance of its winding).
:::

Look at what this says about a jump. For the current to change by a finite amount in no time at all, $di/dt$ would have to be infinite, and so would the voltage. No real circuit supplies an infinite voltage, so the current through an inductor is always continuous.

You've seen a law of this shape before. The capacitor's was $i = C\,dv/dt$, and if you swap $v$ with $i$ and $C$ with $L$ you get the inductor's. The swap works all the way down the list:

| | Capacitor | Inductor |
|---|---|---|
| Law | $i = C\,dv/dt$ | $v = L\,di/dt$ |
| Cannot jump | voltage | current |
| At DC | open circuit | short circuit |
| Stored energy | $\tfrac12 CV^2$ (electric field) | ? (magnetic field) |

The last entry is missing because it's yours to find.

:::think
The power flowing into any component is $p = vi$. Bring an inductor's current up from 0 to $I$, and add up the power that goes in on the way. How much energy does the coil hold at the end?

```formula
lhs: E
answer: L * I^2 / 2
vars: [L, I]
catch:
  - answer: L * I^2
    say: That would be right if the current had been I the whole way up. It started from zero.
  - answer: L * I
    say: That's the flux linkage. Check the units of an energy, and don't forget that the power has a current in it too.
```

---

Put the inductor law in for $v$, and the power flowing into the coil is $p = vi = L\,\dfrac{di}{dt}\,i$. The energy is that power added up over the time the current takes to rise, and since $\dfrac{di}{dt}\,dt = di$, the integral over time turns into an integral over current:

$$E = \int_0^{I} L\,i\,di = \tfrac12 L I^2$$

That has the same form as the kinetic energy $\tfrac12 mv^2$, and for the same reason. $L$ is in the place of the mass and the current is in the place of the velocity. A coil carrying current behaves like a moving mass: it takes work to get it going, and once it's going it keeps going until something takes its energy away. That's what I mean by calling an inductor electrical inertia.
:::

Inductance also turns up where nobody put a coil. Every wire and every trace on a circuit board has some, very roughly a nanohenry per millimeter, and at high speed that's enough to matter. Say a chip suddenly draws 100 mA more, with the current rising in 1 ns, through 10 nH of trace (about a centimeter). The trace needs

$$L\,\frac{di}{dt} = 10^{-8}\,\text{H} \times \frac{0.1\,\text{A}}{10^{-9}\,\text{s}} = 1\,\text{V}$$

across it to pass that spike, and a volt is nearly a third of a 3.3 V supply. That's why the [decoupling capacitors](lesson:capacitors-rc) of the last lesson have to sit right at the pin. The chip takes its sudden current from the capacitor beside it, and the long inductive path back to the supply only has to refill the capacitor slowly.

```problem
id: inductor-voltage-ramp
level: 1
quick: true
params:
  L: {choice: [1, 2.2, 4.7, 10, 22, 47, 100]}
  I: {range: [0.1, 2], step: 0.1}
  t: {range: [1, 20], step: 1}
derived:
  rate: I / t
  v: L * I / t
prompts:
  - |
    The current through a ${{L}}\,\text{mH}$ inductor is ramped steadily from $0$ to ${{I}}\,\text{A}$ over ${{t}}\,\text{ms}$. What voltage appears across it during the ramp?
  - |
    The current in a motor winding of ${{L}}\,\text{mH}$ rises uniformly by ${{I}}\,\text{A}$ in ${{t}}\,\text{ms}$. What voltage does the winding's inductance develop while that's happening?
answer: v
unit: V
hint: Use $v = L\,di/dt$. Millihenries times amperes per millisecond gives volts, because the two factors of a thousandth cancel.
solution: |
  The ramp is steady, so $di/dt$ is just the change in current over the time it takes:

  $$\frac{di}{dt} = \frac{ {{I}}\,\text{A} }{ {{t}}\,\text{ms} } = {{rate}}\,\text{A/ms}$$

  Multiply by the inductance. The milli in mH and the milli in ms cancel, so the answer comes out in volts:

  $$v = L\,\frac{di}{dt} = {{L}}\,\text{mH} \times {{rate}}\,\text{A/ms} \approx {{v:3}}\,\text{V}$$
```

## Switching a coil on

Now let's switch a voltage $V$ onto a coil. The loop has some total series resistance $R$ in it, which is the coil's own winding plus anything else in the way, and a coil with a resistance in series is called an [[rl-circuit]].

Before any algebra, what should happen? The current starts at zero and can't jump, so at the first instant there's no voltage across the resistor and the whole of $V$ is across the inductance, which makes the current rise at $V/L$ amperes per second. As it rises, the resistor takes a bigger share of the voltage, less is left for the inductance, and the rise slows. It stops when the resistor has all of $V$, at $i = V/R$.

[[kirchhoffs-voltage-law|Kirchhoff's voltage law]] around the loop says the source voltage is shared between the inductance and the resistance:

$$L\,\frac{di}{dt} + R\,i = V$$

You've solved this one already, with other letters in it. In [first-order ODEs](lesson:first-order-odes) we had

$$\frac{dx}{dt} = \frac{x_{ss} - x}{\tau} \quad\Longrightarrow\quad x = x_{ss} + (x_0 - x_{ss})\,e^{-t/\tau}$$

:::think
Put the loop equation into that form and read off the steady state and the time constant. Then write down the current of a coil that's switched on at $t = 0$ with no current in it.

```formula
lhs: i
answer: V / R * (1 - exp(-t * R / L))
vars: [V, R, L, t]
catch:
  - answer: V / R * (1 - exp(-t * L / R))
    say: Check the exponent. It has to be a pure number, and seconds times henries over ohms isn't one.
  - answer: V / R * exp(-t * R / L)
    say: That one is largest at the start and dies away. What is the current at t = 0?
  - answer: V * (1 - exp(-t * R / L))
    say: That settles at V, which is a voltage. What did we say the current stops at?
```

---

Move $Ri$ to the right, which gives $L\,di/dt = V - Ri$, and then divide both sides by $L$ and take a factor of $R$ out of the top:

$$L\,\frac{di}{dt} + R\,i = V \quad\Longrightarrow\quad \frac{di}{dt} = \frac{V/R - i}{L/R}$$

It's the same equation, now for the current. Reading it off, the [[steady-state|steady state]] is $V/R$ and the [[time-constant|time constant]] is $\tau = L/R$. The current starts from $i(0) = 0$, so the general solution becomes

$$i(t) = \frac{V}{R}\left(1 - e^{-tR/L}\right)$$
:::

So the current climbs toward its Ohm's-law value along the capacitor's curve, 63% of the way after one $\tau$ and as good as there after $5\tau$, with $\tau = L/R$. A larger $L$ means more inertia and a slower climb. A larger $R$ does two things at once: the final current is smaller, and it's reached sooner.

Try it on a coil of 100 mH with 100 Ω of winding, on 12 V. The time constant is $L/R = 0.1\,\text{H}/100\,\Omega = 1\,\text{ms}$ and the final current is $12\,\text{V}/100\,\Omega = 120\,\text{mA}$, so the current is at about 76 mA after a millisecond and has settled after five. A valve's plunger doesn't move until the current is big enough to pull it, so this lag is part of every opening.

```problem
id: rl-current-after-t
level: 2
params:
  V: {choice: [12, 24, 28]}
  R: {range: [20, 80], step: 5}
  L: {choice: [50, 100, 150, 220]}
  k: {range: [0.5, 3], step: 0.25}
derived:
  tau: L / R
  t: k * tau
  ifin: 1000 * V / R
  i: ifin * (1 - exp(-k))
prompt: |
  A solenoid valve coil has $L = {{L}}\,\text{mH}$ and a winding resistance of ${{R}}\,\Omega$. It is switched onto ${{V}}\,\text{V}$ at $t = 0$. What is the coil current, in milliamps, at $t = {{t:3}}\,\text{ms}$?
answer: i
unit: mA
hints:
  - The time constant of an RL circuit is $L/R$. Millihenries over ohms gives milliseconds.
  - The current is heading for $V/R$, and it starts from zero.
solution: |
  First find the time constant, and how many of them have gone by:

  $$\tau = \frac{L}{R} = \frac{ {{L}}\,\text{mH} }{ {{R}}\,\Omega } = {{tau:3}}\,\text{ms}, \qquad \frac{t}{\tau} = {{k}}$$

  The current is heading for $V/R = {{V}}\,\text{V}/{{R}}\,\Omega = {{ifin:4}}\,\text{mA}$, and it starts from zero, so

  $$i = \frac{V}{R}\left(1 - e^{-t/\tau}\right) = {{ifin:4}}\,\text{mA} \times \left(1 - e^{-{{k}}}\right) \approx {{i:3}}\,\text{mA}$$

  A valve doesn't open until its current reaches the pull-in level, so this lag is part of the valve's opening time.
```

```problem
id: finish-the-coil
level: 2
params:
  V: {choice: [24, 28]}
  L0: {choice: [80, 100, 120, 150, 180]}
  R0: {range: [32, 60], step: 2}
  Vb: {range: [19, 23], step: 0.5}
  k: {range: [0.45, 0.78], step: 0.03}
derived:
  slope: round(1000 * V / L0)
  iss: round(1000 * V / R0)
  Ip: round(k * 1000 * Vb / R0, -1)
  L: V / slope
  Lm: 1000 * L
  R: 1000 * V / iss
  ib: 1000 * Vb / R
  f: Ip / ib
  tau: Lm / R
  t: tau * ln(1 / (1 - f))
  tn: tau * ln(1 / (1 - Ip / iss))
require: [f > 0.4, f < 0.8, abs(f - 0.632) > 0.03]
prompt: |
  This one is half done, and you finish it.

  A solenoid valve has come without a datasheet, so you've put it on a ${{V}}\,\text{V}$ bench supply and recorded its current. At switch-on the current set off at ${{slope}}\,\text{A/s}$, and in the end it leveled out at ${{iss}}\,\text{mA}$. By turning the supply up slowly from zero you've also found that the plunger moves when the current reaches ${{Ip}}\,\text{mA}$.

  On the vehicle the battery may be down to ${{Vb}}\,\text{V}$. How long after switch-on does the plunger start to move then?

  **First,** the inductance. At the instant of switch-on there's no current yet, so the winding's resistance has no voltage across it and the inductance has all of it:

  $$L = \frac{V}{di/dt} = \frac{ {{V}} }{ {{slope}} } \approx {{L:4}}\,\text{H}$$

  **Second,** the resistance. Once the current has leveled out the inductance has no voltage, and the resistance has all of it:

  $$R = \frac{ {{V}}\,\text{V} }{ {{iss}}\,\text{mA} } \approx {{R:4}}\,\Omega$$

  **Third,** take that coil to the vehicle.
answer: t
unit: ms
tolerance: 0.03
hints:
  - The coil is the same, but the current is heading for a different value now.
  - What fraction of the way to that value is the current at which the plunger moves?
solution: |
  $L$ and $R$ belong to the coil, so they come along, and the time constant with them: $\tau = L/R = {{L:4}}/{{R:4}}\,\text{s} \approx {{tau:4}}\,\text{ms}$. What changes is where the current is heading. On the weak battery that's

  $$\frac{ {{Vb}}\,\text{V} }{ {{R:4}}\,\Omega } \approx {{ib:4}}\,\text{mA}$$

  The plunger moves at ${{Ip}}\,\text{mA}$, which is a fraction ${{f:3}}$ of the way there. Set $1 - e^{-t/\tau}$ equal to that and solve for the time:

  $$t = \tau\ln\frac{1}{1 - {{f:3}}} \approx {{t:3}}\,\text{ms}$$

  On the bench supply it was ${{tn:3}}\,\text{ms}$, so the valve opens later on a tired battery, and by more than the voltage alone would suggest.
```

## The inductive kick

Now open the switch, and we're back with the dead transistor.

The coil is carrying a current $I$, and that current can't stop instantly. But the switch has just taken away the path it was flowing in. So for a moment the current has to go *somewhere* else: through the insulation of the open switch, through the transistor that was doing the switching and is now supposed to be off, through a meter someone left connected. None of these is a good conductor, and the coil doesn't care. Whatever path is left, with whatever resistance $R_\text{path}$, the coil drives its full current $I$ through it, and by Ohm's law the voltage across that path is

$$V_\text{kick} \approx I\,R_\text{path}$$

The supply voltage isn't in that formula at all. A modest current through a poor conductor is a large voltage, and for a path of kilohms or more it comes to hundreds or thousands of volts. This is the [[inductive-kick]]. It doesn't last, because the current now decays with the new time constant $L/R_\text{path}$, which is very short. But in that short time the coil's whole store of energy, $\tfrac12 LI^2$, is dumped into whatever is in the path. A transistor rated for 30 V meets a kilovolt and breaks down. A relay contact draws an arc and comes away pitted.

::widget{name="circuit-lab" circuit="rl-kick"}

Here's the coil from a moment ago. L1 is 100 mH, with R1 = 100 Ω of winding resistance, and it's carrying $12\,\text{V}/100\,\Omega = 120\,\text{mA}$. R2 = 10 kΩ stands for the leakage path across the switch. Before you touch anything, what should the kick be? The 120 mA has to go through R2, so the switch node should jump to $0.12\,\text{A} \times 10{,}000\,\Omega = 1.2\,\text{kV}$.

Click S1 to open it, and watch the **Peak voltage** readout and the scope. The peak reads 1.20 kV, and the readout holds it for about four seconds. The spike itself is over almost at once, because it dies with $\tau = L/(R_1 + R_2) \approx 10\,\mu\text{s}$. (The switch-node readout settles within about 100 µs at 11.9 V, which is the supply shared between R2 and the coil's 100 Ω.)

The cure is to give the current somewhere harmless to go, and the part that does it is a diode connected across the coil.

:::think
Before closing S2, predict which way the diode must point, and why it does nothing while S1 is closed.

---

While S1 is closed, the bottom of the coil is near 0 V and the top is at +12 V. The diode has to stay out of the way then, so it must be reverse biased: anode on the bottom node, cathode on +12 V. Pointed like that it carries nothing while the valve is on.

When S1 opens, the coil goes on pushing current *down* into the bottom node, and the voltage there shoots up. As soon as it's about 0.7 V above the supply the diode is forward biased and conducts, and the coil's current loops back around through the diode instead of forcing its way through R2. So the stripe on the diode (the cathode) goes to the positive supply.
:::

Now try it. Close S1 again, close S2 to put diode D1 across the coil, and open S1. This time the peak stops at about 12.8 V, one diode drop above the supply. The coil's current circulates through D1 and the winding and dies away over a couple of milliseconds, since the only resistance left in its loop is R1 and $L/R_1 = 1\,\text{ms}$.

:::rule[Every coil gets a flyback diode]
Any relay, solenoid valve or brushed motor switched by a transistor needs a [[flyback-diode]] across it, with the cathode to the positive supply and the anode to the transistor side. The diode carries the coil's current after switch-off, the spike is clamped to about $V_\text{supply} + 0.7\,\text{V}$, and the energy is spent in the coil's own resistance. The price is that the current decays slowly, with time constant $L/R$, so a valve closes a little later. Where the release time matters, a Zener diode or a resistor in series with the diode allows a higher clamp voltage and a faster decay. The [MOSFET lesson](lesson:transistors-mosfet) builds this into a drive circuit.
:::

```problem
id: kick-voltage
level: 2
params:
  V: {choice: [12, 24, 28]}
  Rc: {range: [20, 100], step: 5}
  Rp: {choice: [1, 2.2, 4.7, 10, 22]}
  L: {choice: [50, 100, 200]}
derived:
  I: V / Rc
  vk: I * Rp * 1000
  E: 0.5 * L * I^2
  vcl: V + 0.7
prompt: |
  A ${{V}}\,\text{V}$ solenoid with a ${{Rc}}\,\Omega$ winding and ${{L}}\,\text{mH}$ of inductance has been on long enough to reach steady current. The switch in series with it then opens, and the only remaining path for the current is a ${{Rp}}\,\text{k}\Omega$ resistance across the switch. Roughly what voltage appears across the switch at that instant?
answer: vk
unit: V
hints:
  - Just after the switch opens, the coil current is still what it was just before.
  - That current now flows through the ${{Rp}}\,\text{k}\Omega$ path.
solution: |
  Before the switch opens, the current has settled at its Ohm's-law value, $I = V/R_c = {{V}}/{{Rc}} = {{I:4}}\,\text{A}$.

  The coil's current can't jump, so for an instant all of it flows through the path resistance:

  $$V_\text{kick} \approx I\,R_\text{path} = {{I:4}}\,\text{A} \times {{Rp}}\,\text{k}\Omega = {{vk:3}}\,\text{V}$$

  With the switch on the ground side of the coil, as is usual, that's the voltage of the switch node above ground. The coil holds $\tfrac12 LI^2 = {{E:3}}\,\text{mJ}$, and nearly all of it is delivered to whatever is in that path within a fraction of a millisecond. A flyback diode would have clamped this to about ${{vcl}}\,\text{V}$.
```

```problem
id: valve-release
level: 3
params:
  V: {choice: [24, 28]}
  R: {range: [30, 60], step: 5}
  L: {choice: [80, 100, 120, 150]}
  Ih: {choice: [60, 80, 100, 120]}
  Vr: {choice: [60, 100]}
derived:
  tau: L / R
  I0: V / R
  I0m: 1000 * I0
  IhA: Ih / 1000
  Vh: IhA * R
  a1: V + 0.7
  b1: Vh + 0.7
  t1: tau * ln(a1 / b1)
  Vs: 0.8 * Vr
  Vc: Vs - V
  b2: Vh + Vc
  t2: tau * ln(Vs / b2)
prompt: |
  A solenoid valve doesn't close at the moment you switch it off. It closes when the coil's current has died down so far that the spring can pull the plunger back.

  At switch-off the current goes on flowing through a clamp connected across the coil. For as long as the clamp conducts it has a steady voltage $V_c$ across it, which opposes the current. A plain diode is a clamp with $V_c \approx 0.7\,\text{V}$, and a Zener diode in series with it makes $V_c$ larger. The coil has an inductance $L$ and a winding resistance $R$.
steps:
  - ask: |
      Some time after switch-off the current is $i$, flowing around the loop of coil and clamp. How fast is it changing?
    lhs: \frac{di}{dt}
    answer: -(R * i + Vc) / L
    vars: [R, i, Vc, L]
    symbols: {Vc: V_c}
    catch:
      - {answer: (R * i + Vc) / L, say: "Check the sign. There's no source in this loop, so is the current growing or dying?"}
      - {answer: -R * i / L, say: "That's what the winding does by itself. What else in the loop has a voltage across it?"}
      - {answer: -(R * i - Vc) / L, say: "The winding and the clamp both oppose the current, so they work together."}
    hints:
      - Go around the loop. The voltages across the inductance, the winding's resistance and the clamp add up to zero.
    solution: |
      Go around the loop with the current. There's no source in it, so the three voltages add up to zero, $L\,di/dt + Ri + V_c = 0$, and

      $$\frac{di}{dt} = -\frac{Ri + V_c}{L}$$
  - ask: |
      At switch-off the current is $I_0$, and the plunger lets go when it has fallen to $I_h$. How long does that take?
    lhs: t
    answer: L / R * ln((R * I0 + Vc) / (R * Ih + Vc))
    vars: {L: [0.05, 0.2], R: [20, 60], I0: [0.5, 1], Ih: [0.05, 0.2], Vc: [0.5, 40]}
    symbols: {Vc: V_c, I0: I_0, Ih: I_h}
    catch:
      - {answer: L / R * ln(I0 / Ih), say: "That's right for a loop with nothing but resistance in it. The clamp speeds things up, so its voltage has to appear."}
      - {answer: L / R * ln((R * Ih + Vc) / (R * I0 + Vc)), say: "This comes out negative. Which way up does the ratio go?"}
    hints:
      - It's the first-order equation again. What steady value is the current heading for, even though it never gets there?
      - The steady value is $-V_c/R$, so the gap to it starts at $I_0 + V_c/R$. How big is the gap when the plunger lets go?
    solution: |
      Write the equation as $di/dt = (-V_c/R - i)/(L/R)$ and it's the first-order equation, with a time constant $L/R$ and a steady value of $-V_c/R$. (The clamp stops conducting when the current reaches zero, so it never gets there, but it doesn't know that on the way.) The gap to the steady value starts at $I_0 + V_c/R$, ends at $I_h + V_c/R$, and shrinks as $e^{-tR/L}$. Take the logarithm of the ratio and multiply top and bottom of the fraction by $R$:

      $$t = \frac{L}{R}\ln\frac{R I_0 + V_c}{R I_h + V_c}$$

      With $V_c = 0$ it's the plain decay through a resistance, as it should be.
  - ask: |
      The coil has ${{L}}\,\text{mH}$ and ${{R}}\,\Omega$ and has been on a ${{V}}\,\text{V}$ supply for a long time. The plunger lets go at ${{Ih}}\,\text{mA}$. How long does that take with a plain diode, $V_c = 0.7\,\text{V}$?
    answer: t1
    unit: ms
    tolerance: 0.03
    solution: |
      The coil's current had settled at $I_0 = {{V}}/{{R}}\,\text{A}$, so $R I_0$ is just the supply voltage, ${{V}}\,\text{V}$. At release $R I_h = {{R}} \times {{IhA}} = {{Vh}}\,\text{V}$. With $L/R = {{tau:4}}\,\text{ms}$,

      $$t = {{tau:4}} \times \ln\frac{ {{V}} + 0.7 }{ {{Vh}} + 0.7 } \approx {{t1:3}}\,\text{ms}$$
  - ask: |
      That's too slow for the job. The transistor on the ground side of the coil is rated for ${{Vr}}\,\text{V}$, and the house rule is that it must never see more than 80% of its rating. Choose the clamp that closes the valve soonest within that rule. How long does the plunger take to let go now?
    answer: t2
    unit: ms
    tolerance: 0.03
    hints:
      - A larger clamp voltage is faster. What voltage does the transistor see while the clamp conducts?
    solution: |
      The larger $V_c$ is, the faster the current dies, so we want the largest the transistor allows. The clamp sits between the supply and the transistor, so the transistor sees $V + V_c$, and the rule says that can't be more than $0.8 \times {{Vr}} = {{Vs}}\,\text{V}$. That leaves $V_c = {{Vs}} - {{V}} = {{Vc}}\,\text{V}$ for the clamp:

      $$t = {{tau:4}} \times \ln\frac{ {{V}} + {{Vc}} }{ {{Vh}} + {{Vc}} } \approx {{t2:3}}\,\text{ms}$$

      against ${{t1:3}}\,\text{ms}$ with the plain diode. A transistor with a higher rating would buy more speed, but the time falls more and more slowly as $V_c$ grows.
```

```problem
id: spark-at-the-connector
type: self
level: 2
prompt: |
  On a test stand, a solenoid valve is being held open. Its coil has $35\,\Omega$ and $150\,\text{mH}$ and runs from $28\,\text{V}$. The driver board is five meters of cable away, and it has a flyback diode across its output, where the cable leaves.

  Somebody pulls the connector at the valve with the power on. There's a blue spark, and the pins are pitted. "It can't have been the electricity," they say. "I've pulled the plug on the heater next to it, which draws four times the current from the same supply, and nothing like that ever happened. Besides, the board has a diode."

  Write the reply you'd send. Explain why the valve sparks when the heater hardly does, with a number in it. Say what the diode did for them here, and what you'd change.
rubric:
  - The coil's current can't stop at once, because that would need an infinite voltage ($v = L\,di/dt$), so it drives itself across the opening gap; the heater's current just stops
  - The energy behind the spark is $\tfrac12 LI^2 \approx 48\,\text{mJ}$, from $I = 0.8\,\text{A}$, and more current in a heater stores next to none
  - The diode did nothing, because the gap opened between it and the coil
  - "A real change: a diode at the valve, on the coil's side of the connector, and a rule to switch the valve off before unplugging it"
solution: |
  The valve was carrying $28/35 = 0.8\,\text{A}$, and a coil's current can't stop at once. Its voltage is $v = L\,di/dt$, so stopping it in no time would take an infinite voltage. As the pins came apart the coil raised whatever voltage it needed to push that $0.8\,\text{A}$ across the gap, and that's the spark. What fed it was the energy in the coil's field, $\tfrac12 LI^2 = \tfrac12 \times 0.15 \times 0.8^2 = 0.048\,\text{J}$, about $48\,\text{mJ}$, dumped onto the tips of two pins. The heater draws four times the current, but a resistance stores nothing, so when the path opens the current stops and there's very little behind it.

  The diode couldn't help. It's on the board, and the gap opened between the board and the coil, so the coil's current had no way to reach it. It protects the board's transistor when the board switches the valve off, and nothing more.

  I'd put a diode at the valve, across the coil and on the coil's side of the connector, so that it stays with the coil whatever comes unplugged. And I'd have a rule that the valve is switched off before anybody touches the plug, all the more on a stand with fuel around.
```

```problem
id: flyback-explain
type: self
level: 1
prompts:
  - |
    A relay coil is switched by a transistor, with no diode. In three or four sentences, explain what happens to the transistor when it turns off, and what a flyback diode does about it (including which way it points).
  - |
    Why does an inductive load need a flyback diode when a resistive load (a heater) doesn't? Which way around does the diode go?
rubric:
  - An inductor's current can't change instantly, so at switch-off it forces current through whatever path is left
  - That makes a voltage spike (about $I \times R_\text{path}$, often hundreds of volts) across the transistor, which can destroy it
  - The diode across the coil, cathode to the positive supply, gives the current a loop to decay in and clamps the spike near the supply voltage
  - (For the heater) A resistor stores no energy, so its current stops at once
solution: |
  The coil stores energy $\tfrac12 LI^2$ in its field, and its current can't change instantly. When the transistor that switches it turns off, the coil keeps pushing current into the transistor's node, and the voltage there rises until something conducts. That's often far beyond the transistor's rating, and the transistor breaks down.

  A diode across the coil, cathode to the positive supply and anode to the transistor side, is reverse biased in normal operation and does nothing. At switch-off it conducts, the current circulates around the coil and the diode and decays with time constant $L/R$, and the transistor sees only about the supply plus a diode drop. A resistive load such as a heater stores no energy, so its current just stops when it's switched off, and there's no spike to clamp.
```

## The RLC circuit as a mass on a spring

Let's put all three components in one loop, a resistor, an inductor and a capacitor in series, driven by a source $v_{\text{in}}(t)$. This is the series [[rlc-circuit]]. Kirchhoff's voltage law says the three voltages add up to the source, and we have a law for each of them: $L\,di/dt$ across the inductor, $Ri$ across the resistor, and $q/C$ across the capacitor, where $q$ is the charge on it. The same current flows through all three, and it's the rate at which charge arrives on the capacitor, $i = \dot q$. So we can write everything in terms of $q$, with $di/dt = \ddot q$:

$$L\ddot q + R\dot q + \frac{q}{C} = v_{\text{in}}(t)$$

:::think
Compare this with the forced mass–spring–damper of [oscillations](lesson:oscillations), $m\ddot x + c\dot x + kx = F(t)$. What plays the role of the mass, the damper, the spring and the displacement? Which energy is "kinetic" and which is "potential"?

---

Match the two equations term by term. The inductance multiplies the second derivative of $q$, as the mass multiplies the acceleration. The resistance multiplies the first derivative, as the damper does. And $1/C$ multiplies $q$ itself, as the stiffness multiplies the displacement.

| Mechanical | Electrical |
|---|---|
| displacement $x$ | charge $q$ |
| velocity $\dot x$ | current $i$ |
| mass $m$ | inductance $L$ |
| damping $c$ | resistance $R$ |
| stiffness $k$ | $1/C$ |
| force $F$ | voltage $v_{\text{in}}$ |
| kinetic energy $\tfrac12 m\dot x^2$ | $\tfrac12 Li^2$ in the inductor |
| spring energy $\tfrac12 kx^2$ | $q^2/2C$ in the capacitor |

So the circuit is a mass on a spring with the letters changed, and it oscillates for the same reason the mass does. Energy passes back and forth between the inductor's field and the capacitor's field, and the resistor takes a little of it away each cycle.
:::

We'll collect what the mass on a spring has to give us in the next section. First I'd like you to see the circuit oscillate in the simplest case, with no resistance and no source.

Charge a capacitor and connect it across an inductor. The capacitor's voltage pushes current into the coil, but the coil's current can't jump, so it builds up gradually while the capacitor drains. By the time the capacitor is empty there's nothing left pushing, and the current is at its largest. Now the coil, like a moving mass, keeps the current flowing, and that current piles charge onto the capacitor the other way around, until the capacitor is full again with its polarity reversed and the current has stopped. Then the whole thing runs backward.

::figure[One cycle of an LC circuit with no resistance. The energy starts in the capacitor's electric field, is all in the inductor's magnetic field a quarter cycle later, returns to the capacitor with the polarity reversed, and comes back.]{src="figures/inductors-rlc-lc-cycle.svg" alt="Four frames of the same loop of a capacitor and a coil. At t equals 0 the top plate is positive and no current flows. At a quarter period the capacitor is empty and the current is largest, with a magnetic field in the coil. At half a period the bottom plate is positive and no current flows. At three quarters of a period the current is largest in the opposite direction."}

How fast does it go? Guess first. A larger inductance has more inertia, so it should be slower. A larger capacitance should be slower too, because more charge has to be moved through the coil before the capacitor's voltage changes much. Now the equation. With $R = 0$ and no source it's

$$L\ddot q + \frac{q}{C} = 0$$

:::think
At what angular frequency does the charge swing back and forth?

```formula
lhs: \omega
answer: 1 / sqrt(L * C)
vars: [L, C]
catch:
  - answer: sqrt(L * C)
    say: That gets larger with L and C, and we expected the circuit to get slower. Check the units as well.
  - answer: 1 / (L * C)
    say: That's the square of what you want.
  - answer: sqrt(L / C)
    say: That comes out in ohms. Which of the two parts goes with q itself, and which with its second derivative?
```

---

Get $\ddot q$ alone:

$$\ddot q = -\frac{1}{LC}\,q$$

That's simple harmonic motion, and its solution is $q = Q_0\cos\omega t$ with $\omega^2 = 1/LC$, so

$$\omega = \frac{1}{\sqrt{LC}}$$

The frequency falls with both $L$ and $C$, as we guessed.
:::

Two quick checks. One is units: a henry times a farad is $(\text{V s/A})(\text{A s/V}) = \text{s}^2$, so $1/\sqrt{LC}$ is a frequency, and apart from a pure number it's the only one you can make out of $L$ and $C$. The other is energy. The current is $i = \dot q = -\omega Q_0\sin\omega t$, so its peak is $\omega Q_0$, and the peak magnetic energy is $\tfrac12 L\omega^2 Q_0^2$. With no resistor that has to equal the peak electric energy $Q_0^2/2C$, since it's the same energy a quarter cycle later. Set them equal, cancel $Q_0^2/2$, and you get $L\omega^2 = 1/C$, which is $\omega^2 = 1/LC$ again.

In hertz the circuit resonates at $f_0 = 1/(2\pi\sqrt{LC})$. For 10 mH and 1 µF that's 1.59 kHz, and it's the ringing we'll meet in the simulator below.

```problem
id: resonant-frequency-lc
level: 1
params:
  L: {choice: [1, 2.2, 4.7, 10, 22, 47, 100]}
  C: {choice: [0.1, 0.22, 0.47, 1, 2.2, 4.7]}
derived:
  w: 1 / sqrt(L * 1e-3 * C * 1e-6)
  f: w / (2 * pi) / 1000
prompts:
  - |
    At what frequency, in kHz, does a series circuit of ${{L}}\,\text{mH}$ and ${{C}}\,\mu\text{F}$ resonate?
  - |
    An LC filter uses a ${{L}}\,\text{mH}$ inductor and a ${{C}}\,\mu\text{F}$ capacitor. What is its resonant frequency in kHz?
answer: f
unit: kHz
hint: $f_0 = 1/(2\pi\sqrt{LC})$, with $L$ in henries and $C$ in farads.
solution: |
  With $L$ in henries and $C$ in farads, the angular frequency comes out in rad/s:

  $$\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{ {{L}}\times10^{-3} \times {{C}}\times10^{-6} }} = {{w:4}}\,\text{rad/s}$$

  Divide by $2\pi$ for hertz, and by a thousand for kilohertz:

  $$f_0 = \frac{\omega_0}{2\pi} = {{f:3}}\,\text{kHz}$$
```

```problem
id: ringing-node
level: 3
params:
  L0: {range: [15, 80], step: 1}
  C0: {range: [120, 400], step: 10}
  Ca: {choice: [220, 470, 1000]}
derived:
  f1: sig(1e3 / (2 * pi * sqrt(L0 * C0 * 1e-3) ), 3)
  f2: sig(1e3 / (2 * pi * sqrt(L0 * (C0 + Ca) * 1e-3) ), 3)
  q: (f1 / f2)^2
  C: Ca / (q - 1)
  L: 1e6 / ((2 * pi * f1)^2 * C)
  Ln: 1000 * L
require: [Ca > 0.9 * C0, Ca < 5 * C0]
prompt: |
  A valve driver works, but every time its transistor switches, the voltage on the switch node rings at ${{f1}}\,\text{MHz}$ for many cycles, and the noise gets into a pressure reading. Something on the board is resonating. The capacitance must be the transistor's own and the inductance must be a loop of wiring, and neither of them is on the schematic.

  You solder a ${{Ca}}\,\text{pF}$ capacitor from the switch node to ground, right across the transistor, so that it adds to the capacitance already there. The ringing drops to ${{f2}}\,\text{MHz}$.

  Wiring has very roughly $1\,\text{nH}$ of inductance for each millimeter. About how long a loop, in millimeters, should you be looking for?
answer: Ln
unit: mm
tolerance: 0.04
hints:
  - You don't know $L$ and you don't know $C$. How many measurements do you have?
  - Divide one frequency by the other, and the inductance cancels.
solution: |
  There are two unknowns, the loop's $L$ and the transistor's $C$, and two measurements, so that's enough. The frequency goes as $1/\sqrt{LC}$ and the loop hasn't changed, so in the ratio of the two frequencies $L$ cancels:

  $$\left(\frac{f_1}{f_2}\right)^2 = \frac{C + C_\text{added}}{C} = \left(\frac{ {{f1}} }{ {{f2}} }\right)^2 \approx {{q:4}} \quad\Longrightarrow\quad C = \frac{ {{Ca}} }{ {{q:4}} - 1 } \approx {{C:3}}\,\text{pF}$$

  Now either frequency gives the inductance. From the first, $\omega = 1/\sqrt{LC}$ turned around is

  $$L = \frac{1}{(2\pi f_1)^2\,C} \approx {{Ln:3}}\,\text{nH}$$

  so you're looking for something like ${{Ln:2}}\,\text{mm}$ of wiring, there and back. That's enough to tell a trace on the board from the cable to the valve, which would be many times longer. Shortening the loop is the real cure. An added capacitor only moves the ringing to another frequency.
```

## Damping and the quality factor

Now put the resistance back. It's the damper, and to find out how much damping it gives we don't have to solve anything, because [second-order ODEs](lesson:second-order-odes) solved it already for the standard form

$$\ddot x + 2\zeta\omega_n\dot x + \omega_n^2 x = 0$$

where $\omega_n$ is the [[undamped-natural-frequency|natural frequency]] and $\zeta$ the [[damping-ratio|damping ratio]]. All we need is to get our equation into that shape and read off the two numbers. Divide the circuit equation by $L$, so that $\ddot q$ stands alone:

$$\ddot q + \frac{R}{L}\,\dot q + \frac{1}{LC}\,q = \frac{v_{\text{in}}}{L}$$

Match the last terms on the left and $\omega_n^2 = 1/LC$, which we knew.

:::think
Now match the middle terms. What's the damping ratio, in terms of $R$, $L$ and $C$ alone?

```formula
lhs: \zeta
answer: R / 2 * sqrt(C / L)
vars: [R, L, C]
catch:
  - answer: R * sqrt(C / L)
    say: Look at the middle term of the standard form again. There's a 2 in it.
  - answer: R / (2 * L)
    say: That still has the units of a frequency, and a damping ratio is a pure number. What else is in the middle term?
  - answer: R / 2 * sqrt(L / C)
    say: Check the units. The square root is in ohms already, so this is ohms squared.
```

---

The middle terms give $2\zeta\omega_n = R/L$. Divide by $2\omega_n$ and put in $1/\omega_n = \sqrt{LC}$:

$$\zeta = \frac{R}{2L\omega_n} = \frac{R}{2L}\sqrt{LC} = \frac{R}{2}\sqrt{\frac{C}{L}}$$
:::

The natural frequency and the damping ratio are the mechanical $\omega_n = \sqrt{k/m}$ and $\zeta = c/(2\sqrt{km})$ with $m$, $c$, $k$ replaced by $L$, $R$, $1/C$, as the table said they'd be.

:::key[Series RLC]
$$\begin{aligned} \omega_n &= \frac{1}{\sqrt{LC}} \\[6pt] \zeta &= \frac{R}{2}\sqrt{\frac{C}{L}} \\[6pt] Q &= \frac{1}{2\zeta} = \frac{1}{R}\sqrt{\frac{L}{C}} \end{aligned}$$

The [[resonant-frequency]] is $f_0 = \omega_n/2\pi$. Critical damping ($\zeta = 1$) needs $R = 2\sqrt{L/C}$; with less resistance the circuit rings.
:::

There's a third number in the box. Electrical engineers usually talk about damping the other way up, with the [[quality-factor]] $Q = 1/(2\zeta)$, which is large when the damping is small. It carries the same information as $\zeta$, but you can count it on a scope. A ringing circuit's oscillation shrinks inside the envelope $e^{-\zeta\omega_n t}$, which falls by a factor of $e$ in a time $1/(\zeta\omega_n)$. One cycle of lightly damped ringing takes about $2\pi/\omega_n$. Divide the first time by the second and the ringing lasts about

$$\frac{1/(\zeta\omega_n)}{2\pi/\omega_n} = \frac{1}{2\pi\zeta} = \frac{Q}{\pi}$$

cycles before it's down by a factor of $e$. $Q$ shows up again when the circuit is driven: at resonance the response is about $Q$ times larger than it is at low frequency, which is the [[resonance]] peak of the [forced-response lesson](lesson:forced-response).

Whether you want $Q$ high or low depends on the job. A radio tuner wants it high, so that it responds to one station and not its neighbors. A power circuit usually wants it low, because an LC filter on a power rail that rings after every change in load is a nuisance, and such filters are damped on purpose.

::widget{name="circuit-lab" circuit="rlc-ring"}

V1 is a 0–5 V square wave at 50 Hz, so each edge is a step for the RLC circuit. With R1 = 20 Ω, L1 = 10 mH and C1 = 1 µF, watch $V_C$ on the scope overshoot and ring. Drag R1 up until the overshoot just disappears (the goal is checked off within 10% of critical). Then lower R1 again, drag L1 or C1, and watch the ringing frequency change. The critical resistance moves too, so find it again.

:::example[Predicting the ringing]
For the simulator's starting values, $R = 20\,\Omega$, $L = 10\,\text{mH}$, $C = 1\,\mu\text{F}$, predict the ringing frequency, the damping ratio, $Q$, the overshoot on a 0 → 5 V step, and the resistance for critical damping.

---

Everything we're asked for follows from two numbers, $\omega_n$ and $\zeta$, so we get those first. Start with the natural frequency, $\omega_n = 1/\sqrt{LC}$. The product is $LC = 10^{-2} \times 10^{-6} = 10^{-8}\,\text{s}^2$, so $\omega_n = 10^4\,\text{rad/s}$ and $f_0 = (10^4\,\text{rad/s})/2\pi \approx 1.59\,\text{kHz}$.

For the damping we need $\zeta = \tfrac{R}{2}\sqrt{C/L}$. The square root is $\sqrt{10^{-6}/10^{-2}} = 0.01\,\text{S}$, so $\zeta = \tfrac{20}{2} \times 0.01 = 0.1$ and $Q = 1/(2\zeta) = 5$. A damping ratio that small promises a big overshoot.

How big? From the step response of a second-order system in [the forced-response lesson](lesson:forced-response), the first peak overshoots by a fraction $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ of the step. Here that's $e^{-0.316} \approx 0.73$, so $V_C$ peaks near $5 + 0.73 \times 5 \approx 8.6\,\text{V}$. A capacitor rated for 6.3 V in a "5 V" circuit would be overstressed by its own ringing.

Critical damping needs $R = 2\sqrt{L/C} = 2 \times 100 = 200\,\Omega$, ten times what's there.

The simulator agrees. It shows a peak of 8.64 V, rising crossings of 5 V every 0.63 ms (1.58 kHz, just under $f_0$, because the damping slows the ringing a little), and no overshoot at 200 Ω.
:::

```problem
id: q-factor
level: 2
params:
  L: {choice: [1, 2.2, 4.7, 10, 22, 47]}
  C: {choice: [0.1, 0.22, 0.47, 1, 2.2]}
  R: {range: [2, 60], step: 1}
derived:
  root: sqrt(L * 1e-3 / (C * 1e-6))
  Q: root / R
  zeta: 1 / (2 * Q)
require:
  - Q > 0.8
  - Q < 40
prompts:
  - |
    A series RLC circuit has $R = {{R}}\,\Omega$, $L = {{L}}\,\text{mH}$ and $C = {{C}}\,\mu\text{F}$. What is its quality factor $Q$?
  - |
    Find the $Q$ of a series circuit with ${{R}}\,\Omega$, ${{L}}\,\text{mH}$ and ${{C}}\,\mu\text{F}$.
answer: Q
hint: $Q = \dfrac1R\sqrt{L/C}$.
solution: |
  Work out $\sqrt{L/C}$ first, which comes out in ohms:

  $$\sqrt{\frac LC} = \sqrt{\frac{ {{L}}\times10^{-3} }{ {{C}}\times10^{-6} }} = {{root:4}}\,\Omega$$

  $Q$ is that divided by the resistance:

  $$Q = \frac{1}{R}\sqrt{\frac LC} = \frac{ {{root:4}} }{ {{R}} } \approx {{Q:3}}$$

  The damping ratio is $\zeta = 1/(2Q) \approx {{zeta:2}}$.
```

```problem
id: critical-resistance
type: expression
level: 2
vars: {L: [0.001, 0.1], C: [0.0000001, 0.00001]}
prompt: |
  What series resistance makes an RLC circuit with inductance $L$ and capacitance $C$ exactly critically damped?
lhs: R
answer: 2 * sqrt(L / C)
catch:
  - {answer: sqrt(L / C), say: "Look at the damping ratio again. There's a 2 in it."}
  - {answer: 2 * sqrt(C / L), say: "Check the units. This one is in siemens, and you want ohms."}
  - {answer: sqrt(L / C) / 2, say: "The 2 has ended up on the wrong side."}
answerTex: 2\sqrt{L/C}
solution: |
  Critical damping means $\zeta = 1$. Put that into $\zeta = \frac R2\sqrt{C/L}$ and solve for $R$:

  $$1 = \frac R2\sqrt{\frac CL} \quad\Longrightarrow\quad R = 2\sqrt{\frac LC}$$

  This is the electrical counterpart of $c_\text{crit} = 2\sqrt{km}$: with $m \to L$ and $k \to 1/C$, $\sqrt{km} \to \sqrt{L/C}$.
```

```problem
id: bench-double
level: 3
params:
  f: {range: [20, 60], step: 2}
  Q: {range: [8, 25], step: 1}
  L: {choice: [47, 100, 150, 220]}
  Rw: {range: [12, 40], step: 1}
derived:
  w: 2 * pi * f
  R: w * L / 1000 / Q
  N: Rw / R
  zeta: 1 / (2 * Q)
  fc: N * f
  C: 1e9 / ((N * w)^2 * L)
require: [N > 4, N < 40]
prompt: |
  Engineers used to study a shaking structure by building a circuit that obeys the same equation, and it's still a cheap way to get a signal that rings like the real thing. You'd like one that stands in for an avionics box on its bracket. The box is a mass $m$ on a spring $k$ with a damper $c$, and the circuit is a coil $L$, a resistor $R$ and a capacitor $C$ in series.
steps:
  - ask: |
      You already have the coil. You'll pick the capacitor so that the circuit has the same natural frequency as the bracket. What resistance does it then need, to have the same damping ratio too? Use $c$, $m$ and $L$.
    lhs: R
    answer: c * L / m
    vars: [c, L, m]
    catch:
      - {answer: c, say: "R stands where c does, but the numbers only match if L is the same as m. What has to match is each equation after you've divided it by its first coefficient."}
      - {answer: c * m / L, say: "Upside down. A coil with more inductance needs more resistance to damp it."}
    hints:
      - Divide each equation by whatever multiplies its second derivative. The middle terms have to agree.
    solution: |
      Divide the bracket's equation by $m$ and the circuit's by $L$. The middle terms are then $c/m$ and $R/L$, and both of them stand for $2\zeta\omega_n$. If the two systems have the same $\zeta$ and the same $\omega_n$ those must be equal:

      $$\frac{R}{L} = \frac{c}{m} \quad\Longrightarrow\quad R = \frac{cL}{m}$$
  - ask: |
      Nobody can tell you $m$ or $c$, but a tap test says that the bracket rings at ${{f}}\,\text{Hz}$ with a quality factor of ${{Q}}$. Your coil has ${{L}}\,\text{mH}$. What resistance do you need?
    answer: R
    unit: Ω
    tolerance: 0.03
    hints:
      - The first part found that $R/L$ equals $c/m$, which is $2\zeta\omega_n$. What's that in terms of $Q$?
    solution: |
      $c/m$ is $2\zeta\omega_n$, and since $Q = 1/(2\zeta)$ that's $\omega_n/Q$. So we don't need $m$ and $c$ separately:

      $$R = \frac{\omega_n L}{Q} = \frac{2\pi \times {{f}} \times {{L}}\times10^{-3} }{ {{Q}} } \approx {{R:3}}\,\Omega$$
  - ask: |
      You put a meter on the coil, and its winding alone has ${{Rw}}\,\Omega$, which is too much. So let the circuit ring faster than the bracket does, and slow the recording down afterward. How many times faster must it ring, for the winding alone to give the right $Q$?
    answer: N
    tolerance: 0.03
    hints:
      - The $Q$ stays at ${{Q}}$ and $L$ is what it is. How does the resistance you need depend on the frequency?
    solution: |
      The resistance needed is $\omega_n L/Q$, and it goes up in proportion to the frequency. The winding has ${{Rw}}\,\Omega$, so the frequency has to go up until that's what's needed:

      $$\frac{ {{Rw}} }{ {{R:4}} } \approx {{N:3}}$$

      That's a ringing at about ${{fc:3}}\,\text{Hz}$, and a capacitor of $1/(\omega^2L) \approx {{C:2}}\,\mu\text{F}$ sets it. Running faster also saves you from needing an enormous capacitor.
```

```problem
id: ring-cycles
level: 3
params:
  L: {choice: [1, 2.2, 4.7, 10, 22, 47]}
  C: {choice: [0.1, 0.22, 0.47, 1, 2.2]}
  R: {range: [1, 20], step: 1}
derived:
  wn: 1 / sqrt(L * 1e-3 * C * 1e-6)
  zeta: R / 2 * sqrt(C * 1e-6 / (L * 1e-3))
  wd: wn * sqrt(1 - zeta^2)
  fd: wd / (2 * pi)
  Te: 2 * L * 1e-3 / R
  Tems: Te * 1000
  N: fd * Te
  Q: 1 / (2 * zeta)
  Qpi: Q / pi
require:
  - zeta < 0.15
  - zeta > 0.01
prompt: |
  A series RLC circuit with $R = {{R}}\,\Omega$, $L = {{L}}\,\text{mH}$ and $C = {{C}}\,\mu\text{F}$ is kicked by a step and rings. How many cycles of ringing occur before the amplitude of the ringing has fallen to $1/e$ of its starting value?
answer: N
tolerance: 0.03
hints:
  - The envelope of the ringing decays as $e^{-\zeta\omega_n t}$, and $\zeta\omega_n = R/2L$.
  - The ringing itself is at the damped frequency $\omega_d = \omega_n\sqrt{1-\zeta^2}$. Count how many of its periods fit in the decay time.
solution: |
  The envelope is $e^{-\zeta\omega_n t}$ with $\zeta\omega_n = \dfrac{R}{2L}$, so it falls to $1/e$ after

  $$t_e = \frac{2L}{R} = \frac{2 \times {{L}}\times10^{-3}\,\text{H}}{ {{R}}\,\Omega } = {{Tems:4}}\,\text{ms}$$

  For the ringing frequency, $\omega_n = 1/\sqrt{LC} = {{wn:5}}\,\text{rad/s}$ and $\zeta = {{zeta:4}}$, so $f_d = \omega_n\sqrt{1-\zeta^2}/2\pi \approx {{fd:4}}\,\text{Hz}$. The number of cycles is the frequency times the time:

  $$N = f_d\,t_e = {{fd:4}}\,\text{Hz} \times {{Tems:4}}\,\text{ms} \approx {{N:3}}\ \text{cycles}$$

  Compare the rule of thumb $Q/\pi = {{Qpi:3}}$. For light damping it works the other way too: count the cycles of ringing on a scope trace, multiply by $\pi$, and you've measured $Q$.
```

```problem
id: hot-plug
level: 3
cases:
  - {V: 12, Vmax: 20}
  - {V: 24, Vmax: 36}
  - {V: 24, Vmax: 40}
  - {V: 28, Vmax: 40}
  - {V: 28, Vmax: 45}
params:
  L: {range: [0.6, 2], step: 0.2}
  C: {choice: [4.7, 10, 22]}
  Rh: {range: [40, 160], step: 10}
derived:
  M: Vmax / V - 1
  lnM: ln(M)
  zr: -lnM / sqrt(pi^2 + lnM^2)
  Z: sqrt(L / C)
  z: Rh / 2000 / Z
  Mh: if(z < 1, exp(-pi * z / sqrt(1 - min(z, 0.99)^2)), 0)
  pk: V * (1 + Mh)
  Rt: 2000 * zr * Z
  Ro: Rt / 1000
  add: max(Rt - Rh, 0)
  verdict: Rt - Rh
require: [z < 0.6, abs(verdict) > 25]
prompt: |
  A flight computer's power input has a ${{C}}\,\mu\text{F}$ ceramic capacitor across it, and right behind that is a voltage regulator that's destroyed by anything over ${{Vmax}}\,\text{V}$. On the pad, a ${{V}}\,\text{V}$ battery is plugged into it with a snap. The battery cable has ${{L}}\,\mu\text{H}$ of inductance. The cable, the contacts, the battery and the capacitor have ${{Rh}}\,\text{m}\Omega$ of resistance between them.

  Two boards have died this way on other vehicles. How much resistance, in milliohms, would you have to add in the supply lead to be sure that this one doesn't? Answer 0 if it's safe as it is. (The computer itself draws too little current to matter here, and you can take the capacitor as empty at the start.)
answer: add
unit: mΩ
abs: 6
hints:
  - A battery, a cable and a capacitor. Which circuit from the lesson is that, and what does its capacitor's voltage do after a sudden step?
  - The overshoot is $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ of the step, from [the forced-response lesson](lesson:forced-response). How much overshoot can the regulator stand, and what $\zeta$ gives that much?
solution: |
  A cable has inductance, so plugging in a battery puts a step of ${{V}}\,\text{V}$ on a series RLC circuit, and the capacitor's voltage overshoots. The regulator allows a peak of ${{Vmax}}\,\text{V}$, which is an overshoot of

  $$M_p = \frac{ {{Vmax}} }{ {{V}} } - 1 \approx {{M:3}}$$

  What damping keeps it to that? The overshoot is $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$. Take the logarithm of both sides, square, and solve for $\zeta$, as in [the forced-response lesson](lesson:forced-response):

  $$\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + (\ln M_p)^2}} \approx {{zr:3}}$$

  Now turn that into a resistance, with $\zeta = \tfrac R2\sqrt{C/L}$:

  $$R = 2\zeta\sqrt{\frac LC} = 2 \times {{zr:3}} \times \sqrt{\frac{ {{L}} }{ {{C}} }} \approx {{Ro:3}}\,\Omega$$

  That's ${{Rt:3}}\,\text{m}\Omega$. The circuit already has ${{Rh}}\,\text{m}\Omega$, and with that alone the peak is about ${{pk:3}}\,\text{V}$. So the resistance to add is ${{add:3}}\,\text{m}\Omega$, where 0 means it has enough already.

  On a real board I'd want a good deal more margin than this, because a ceramic capacitor loses capacitance as its voltage rises. The usual cure is an electrolytic capacitor across the ceramic one, whose own resistance does the damping and doesn't have the supply current flowing through it all day.
```

:::recap
- An inductor obeys $v = L\,di/dt$. Its current can't jump, it's a short circuit at DC, and it stores $\tfrac12 LI^2$. It behaves as electrical inertia.
- RL circuits follow the first-order law with $\tau = L/R$.
- Interrupting a coil's current makes an inductive kick of about $I \times R_\text{path}$. Every switched coil needs a flyback diode, cathode to the supply.
- A series RLC circuit is a mass–spring–damper with $L \leftrightarrow m$, $R \leftrightarrow c$, $1/C \leftrightarrow k$: $\omega_n = 1/\sqrt{LC}$, $\zeta = \frac R2\sqrt{C/L}$, $Q = 1/2\zeta$, critical at $R = 2\sqrt{L/C}$.
:::
