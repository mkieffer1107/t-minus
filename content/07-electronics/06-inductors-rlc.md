---
id: inductors-rlc
title: Inductors, RL and RLC Circuits
summary: The inductor as electrical inertia, the voltage spike a coil makes when you switch it off, and the series RLC circuit as a mass on a spring.
minutes: 36
prereqs:
  - capacitors-rc
  - second-order-odes
exercises:
  - second-order-odes
  - capacitors-rc
objectives:
  - Use $v = L\,di/dt$ and explain why an inductor's current can't jump
  - Work out an RL transient, and predict the inductive kick when a switch opens
  - Map a series RLC circuit onto the mass–spring–damper equation
  - Compute the resonant frequency, the damping ratio and the quality factor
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
| Stored energy | $\tfrac12 CV^2$ (electric field) | $\tfrac12 LI^2$ (magnetic field) |

I haven't shown you the last row yet. It's yours to do.

:::think
Take the capacitor's energy derivation as a template. The power into any component is $p = vi$. Show that bringing an inductor's current from 0 to $I$ stores $\tfrac12 LI^2$.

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

To compare this with the first-order equation of [first-order ODEs](lesson:first-order-odes), $\dfrac{dx}{dt} = \dfrac{x_{ss} - x}{\tau}$, move $Ri$ to the right, which gives $L\,di/dt = V - Ri$, and then divide both sides by $L$ and take a factor of $R$ out of the top:

$$L\,\frac{di}{dt} + R\,i = V \quad\Longrightarrow\quad \frac{di}{dt} = \frac{V/R - i}{L/R}$$

It's the same equation, now for the current. Reading it off, the [[steady-state|steady state]] is $V/R$ and the [[time-constant|time constant]] is $\tau = L/R$. The general solution was $x = x_{ss} + (x_0 - x_{ss})\,e^{-t/\tau}$, and with the current starting from $i(0) = 0$ that becomes

$$i(t) = \frac{V}{R}\left(1 - e^{-tR/L}\right)$$

So the current climbs toward its Ohm's-law value along the capacitor's curve, 63% of the way after one $\tau$ and as good as there after $5\tau$. A larger $L$ means more inertia and a slower climb. A larger $R$ does two things at once: the final current is smaller, and it's reached sooner.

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

How fast does it go? Guess first. A larger inductance has more inertia, so it should be slower. A larger capacitance should be slower too, because more charge has to be moved through the coil before the capacitor's voltage changes much. Now the equation. With $R = 0$ and no source it's $L\ddot q + q/C = 0$, or

$$\ddot q = -\frac{1}{LC}\,q$$

That's simple harmonic motion, and its solution is $q = Q_0\cos\omega t$ with $\omega^2 = 1/LC$. So the frequency falls with both $L$ and $C$, as we guessed.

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

## Damping and the quality factor

Now put the resistance back. It's the damper, and to find out how much damping it gives we don't have to solve anything, because [second-order ODEs](lesson:second-order-odes) solved it already for the standard form

$$\ddot x + 2\zeta\omega_n\dot x + \omega_n^2 x = 0$$

where $\omega_n$ is the [[undamped-natural-frequency|natural frequency]] and $\zeta$ the [[damping-ratio|damping ratio]]. All we need is to get our equation into that shape and read off the two numbers. Divide the circuit equation by $L$, so that $\ddot q$ stands alone:

$$\ddot q + \frac{R}{L}\,\dot q + \frac{1}{LC}\,q = \frac{v_{\text{in}}}{L}$$

Match the last terms on the left and $\omega_n^2 = 1/LC$, which we knew. Match the middle ones and $2\zeta\omega_n = R/L$, so

$$\zeta = \frac{R}{2L\omega_n} = \frac{R}{2L}\sqrt{LC} = \frac{R}{2}\sqrt{\frac{C}{L}}$$

These are the mechanical $\omega_n = \sqrt{k/m}$ and $\zeta = c/(2\sqrt{km})$ with $m$, $c$, $k$ replaced by $L$, $R$, $1/C$, as the table said they'd be.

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

Start with the natural frequency, $\omega_n = 1/\sqrt{LC}$. The product is $LC = 10^{-2} \times 10^{-6} = 10^{-8}\,\text{s}^2$, so $\omega_n = 10^4\,\text{rad/s}$ and $f_0 = (10^4\,\text{rad/s})/2\pi \approx 1.59\,\text{kHz}$.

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
  What series resistance makes an RLC circuit with inductance `L` and capacitance `C` exactly critically damped?
answer: 2 * sqrt(L / C)
answerTex: 2\sqrt{L/C}
solution: |
  Critical damping means $\zeta = 1$. Put that into $\zeta = \frac R2\sqrt{C/L}$ and solve for $R$:

  $$1 = \frac R2\sqrt{\frac CL} \quad\Longrightarrow\quad R = 2\sqrt{\frac LC}$$

  This is the electrical counterpart of $c_\text{crit} = 2\sqrt{km}$: with $m \to L$ and $k \to 1/C$, $\sqrt{km} \to \sqrt{L/C}$.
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

:::recap
- An inductor obeys $v = L\,di/dt$. Its current can't jump, it's a short circuit at DC, and it stores $\tfrac12 LI^2$. It behaves as electrical inertia.
- RL circuits follow the first-order law with $\tau = L/R$.
- Interrupting a coil's current makes an inductive kick of about $I \times R_\text{path}$. Every switched coil needs a flyback diode, cathode to the supply.
- A series RLC circuit is a mass–spring–damper with $L \leftrightarrow m$, $R \leftrightarrow c$, $1/C \leftrightarrow k$: $\omega_n = 1/\sqrt{LC}$, $\zeta = \frac R2\sqrt{C/L}$, $Q = 1/2\zeta$, critical at $R = 2\sqrt{L/C}$.
:::
