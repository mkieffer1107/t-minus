---
id: mechanisms
title: Separation Systems, Legs and Fins
summary: The few parts of a launch vehicle that move (the separation system, the landing legs and the grid fins), each worked out with momentum, energy or aerodynamic force.
tier: deep
minutes: 90
prereqs:
  - vehicle-loads
  - delta-v-budgets
exercises:
  - momentum-impulse
  - work-energy
  - rocket-equation
  - delta-v-budgets
  - atmosphere
objectives:
  - Choose between pyrotechnic and pneumatic separation, and put numbers on what hot staging gains and costs
  - Size a separation pusher from momentum and energy, and decide how long after cutoff the stages may let go
  - Choose the crush force and stroke of a landing leg, and tell from a crushed leg how the stage came down
  - Find the force a grid fin gives, and where in the descent it's enough to steer with
practice:
  - finish-the-pusher
  - let-go-when
  - worth-hot-staging
  - one-crush-force
  - how-high-when-it-quit
  - fins-or-jets
  - mech-self
terms:
  - stage-separation
  - hot-staging
  - grid-fin
  - landing-leg
  - pyrotechnic-device
  - crush-core
notes: "Momentum/energy problems: pusher impulse for a separation velocity; leg crush core stroke for 6 m/s
  touchdown. Falcon 9 pneumatic separation; Starship hot-staging ring. Short lesson."
---

A rocket is mostly structure that just sits there and carries load, and yet a good many of its failures start in the few parts that move. The stages have to let go of each other at the right instant and get clear without touching. On a reusable booster the legs lie folded against the body all the way up, and then have to take the landing of a 28 t stage. And four lattice fins have to steer that stage down through air that goes from supersonic flow to nearly still.

None of this needs new theory. Releasing a stage is a momentum problem, stopping one on its legs is an energy problem, and steering one with fins is the aerodynamic force you've already met, each applied to a particular job. So this lesson is mostly a matter of putting numbers on hardware.

## Stage separation

What we want from [[stage-separation]] is modest: two bodies drifting apart at a walking pace, with nothing damaged and no contact after they let go. Getting there takes two separate things. Something has to cut or unlatch the joint, which is the release, and something has to shove the stages apart, which is the push.

Take the release first. The classic way to do it is with a [[pyrotechnic-device]]: an explosive bolt, or a frangible joint (a charge that cuts the structure along a scored line), or a pyrotechnic valve. You can see why designers like them. They're small, fast and light, and there are no moving parts to jam.

The trouble starts when you ask how you know one will work. Each device fires once, so the unit that flies is one you've never fired, and all you can do is fire others from the same lot. And when it does fire it makes shock, a sharp transient at kilohertz frequencies that can reach thousands of $g$ near the joint, which is enough to damage electronics mounted close by.

The other way is pneumatic. A latch is released and stored gas does the pushing, and the whole thing can be cycled on the ground as often as you like. According to public descriptions the Falcon 9 uses pneumatic pushers for both stage and fairing separation, which suits a vehicle that's meant to be reused and tested.

## The push

How hard do the pushers have to push? I'd treat the separation as an explosion in slow motion. While the pushers act, nothing outside the two stages pushes on them (I'm ignoring drag and whatever thrust is left in the engines, and I'll come back to those). Gravity does pull on them, but it accelerates both alike, so it drops out if we watch from a frame that falls along with the stack. In that frame the total momentum is zero just before release, and it has to stay zero.

Call the masses $m_1$ and $m_2$. Afterward they move in opposite directions at speeds $v_1$ and $v_2$, and what the designer specifies is how fast the gap opens, the separation speed $v_{\text{sep}}$. That gives us two statements. The momenta have to cancel, and the two speeds add up to the rate the gap opens:

$$m_1 v_1 = m_2 v_2,\qquad v_1 + v_2 = v_{\text{sep}}$$

:::think
Two statements and two unknowns. Solve them for $v_2$.

```formula
lhs: v_2
answer: m1 / (m1 + m2) * v
vars: [m1, m2, v]
symbols: {m1: m_1, m2: m_2, v: "v_{\\text{sep}}"}
catch:
  - answer: m2 / (m1 + m2) * v
    say: Test it on a case. Make body 2 enormous. How fast should it move?
  - answer: m1 / m2 * v
    say: That would be right if body 1 moved at the full separation speed. It only has part of it.
```

---

Put $v_1 = v_{\text{sep}} - v_2$ from the second into the first. That's $m_1(v_{\text{sep}} - v_2) = m_2 v_2$, so $m_1 v_{\text{sep}} = (m_1 + m_2)\,v_2$, and

$$v_2 = \frac{m_1}{m_1+m_2}\,v_{\text{sep}}$$
:::

The same steps with the labels swapped give $v_1 = m_2 v_{\text{sep}}/(m_1+m_2)$. Look at which mass sits on top of each fraction. Each body's speed carries the *other* body's mass, so the speeds are in the inverse ratio of the masses and the lighter body does most of the moving. That's the third frame of the figure.

::figure[Stage separation in three frames: latched at the interstage, then released and pushed apart over the short stroke of the pushers, then coasting apart with speeds in inverse proportion to the masses.]{src="figures/mechanisms-separation.svg" alt="Stage separation in three frames. First, the upper stage sits latched on the interstage at the top of the spent first stage, with its engine nozzle inside the interstage. Second, the latches release and pneumatic pushers extend over a short stroke, pushing the stages apart. Third, the two coast apart, the light spent stage moving away faster than the heavy upper stage, in the ratio of their masses."}

Now the energy. In our frame both bodies start at rest, so whatever kinetic energy they have afterward the pushers must have supplied.

:::think
How much is that? Add up the two kinetic energies and tidy the result until $v_{\text{sep}}$ and each mass are in it as few times as you can manage.

```formula
lhs: E
answer: m1 * m2 / (m1 + m2) * v^2 / 2
vars: [m1, m2, v]
symbols: {m1: m_1, m2: m_2, v: "v_{\\text{sep}}"}
catch:
  - answer: (m1 + m2) * v^2 / 2
    say: That's both of them moving at the full separation speed. Each of them only gets its share.
  - answer: m1 * v^2 / 2
    say: That has body 2 standing still. It moves too, and that changes both speeds.
```

---

Put in the speeds we just found:

$$E = \tfrac12 m_1 v_1^2 + \tfrac12 m_2 v_2^2 = \tfrac12 m_1\frac{m_2^2\,v_{\text{sep}}^2}{(m_1+m_2)^2} + \tfrac12 m_2\frac{m_1^2\,v_{\text{sep}}^2}{(m_1+m_2)^2}$$

Both terms contain $m_1 m_2/(m_1+m_2)^2$. Take that out and what's left in the bracket is $m_2 + m_1$, which cancels one of the two factors underneath:

$$E = \tfrac12\,\frac{m_1 m_2\,(m_2 + m_1)}{(m_1+m_2)^2}\,v_{\text{sep}}^2 = \tfrac12\,\frac{m_1 m_2}{m_1+m_2}\,v_{\text{sep}}^2$$
:::

That combination of masses has a name, the reduced mass, and it's written $\mu$. (It isn't the gravitational parameter $\mu = GM$. The two only share a letter.) With it the result is short:

$$E = \tfrac12\,\mu\,v_{\text{sep}}^2,\qquad \mu = \frac{m_1 m_2}{m_1 + m_2}$$

It says that pushing two masses apart to a relative speed $v_{\text{sep}}$ costs exactly what it would cost to push a single mass $\mu$ away from a wall to that speed. You can check it on a case where the answer is obvious. Make $m_2$ enormous, so that it is the wall, and $\mu$ becomes $m_1$, as it should.

The last step is from energy to force. A pusher that presses with a constant force $F$ while it extends through a stroke $s$ does work $F s$, and that work is the energy it supplies. So $E = F s$, and $F = E/s$.

:::example[Separating a stack the size of a Falcon 9]
Take a flight on which the first stage is thrown away, so it burns nearly all its propellant. At cutoff it's down to $28\,\text{t}$, and it separates from a $130\,\text{t}$ upper stage with $v_{\text{sep}} = 1.5\,\text{m/s}$ (an illustrative value; real ones are of the order of a meter per second). Four pushers each act over a $0.15\,\text{m}$ stroke. What force does each deliver?

---

We're told a speed and a stroke and asked for a force. The energy connects them: the speed says how much the pushers have to supply, and the stroke says how much force that takes. So start with the reduced mass, $\mu = 28\times130/158 = 23.0\,\text{t}$. Notice it's less than the lighter of the two, which it always is. The energy the pushers need to supply is then $E = \tfrac12(23{,}000)(1.5)^2 \approx 25{,}900\,\text{J} = 25.9\,\text{kJ}$.

That energy goes in over the stroke, so the total force is $E/s = 25.9\,\text{kJ}/0.15\,\text{m} = 173\,\text{kN}$, and each of the four pushers delivers about $43\,\text{kN}$. The whole push is over in about $0.2\,\text{s}$, because the gap opens at an average of half of $1.5\,\text{m/s}$ and has $0.15\,\text{m}$ to cover.

How is the speed shared? In the center-of-mass frame the upper stage ends up with $v_2 = 28/158 \times 1.5 = 0.27\,\text{m/s}$, and the spent stage goes the other way at $1.2\,\text{m/s}$. So the heavy upper stage hardly notices, and the empty booster does nearly all the backing away.

Here's where I come back to what I ignored. In practice the booster's engines don't cut off cleanly. Their thrust tails off instead of stopping dead, and while it lasts it pushes the spent stage after the upper one and closes the gap, which is one reason the stages usually wait a few seconds after cutoff before they let go. Drag works the other way, since it slows the light, empty booster more than the heavy upper stage. The clearance between the stages is designed with both in mind.
:::

```problem
id: sep-velocity
level: 1
quick: true
params:
  m1: {range: [15, 60], step: 5}
  m2: {range: [60, 200], step: 10}
  v: {range: [0.5, 3.0], step: 0.25}
derived:
  v2: m1 / (m1 + m2) * v
require: m2 > m1
prompt: |
  A spent stage of ${{m1}}\,\text{t}$ is pushed off an upper stage of ${{m2}}\,\text{t}$, and the two end up separating at ${{v}}\,\text{m/s}$ relative to each other. No external forces act. How fast is the upper stage moving relative to the center of mass of the pair, in m/s?
answer: v2
unit: m/s
tolerance: 0.03
hints:
  - Momentum is conserved, so $m_1v_1 = m_2v_2$, and the two speeds add up to the separation speed, $v_1+v_2 = v_{\text{sep}}$.
solution: |
  The upper stage is body 2, and its share of the separation speed is the other body's share of the total mass:

  $$v_2 = \frac{m_1}{m_1+m_2}\,v_{\text{sep}} = \frac{ {{m1}} }{ {{m1}} + {{m2}} }\times{{v}} = {{v2:3}}\ \text{m/s}$$

  It's the heavier of the two, so it gets the smaller share of the speed.
```

```problem
id: pusher-force
level: 2
params:
  m1: {range: [15, 60], step: 5}
  m2: {range: [60, 200], step: 10}
  v: {range: [0.5, 3.0], step: 0.25}
  s: {range: [0.1, 0.4], step: 0.05}
  n: {choice: [2, 3, 4, 6]}
derived:
  mu: m1 * m2 / (m1 + m2)
  muk: mu * 1000
  E: 0.5 * mu * 1000 * v^2 / 1000
  Ft: E / s
  F: Ft / n
prompt: |
  Two stages of ${{m1}}\,\text{t}$ and ${{m2}}\,\text{t}$ have to come apart at a relative speed of ${{v}}\,\text{m/s}$. They're pushed by ${{n}}$ identical pushers, each giving a constant force over a stroke of ${{s}}\,\text{m}$. What force does each pusher have to deliver, in kN?
answer: F
unit: kN
tolerance: 0.03
hints:
  - The pushers have to supply the energy $\tfrac12\mu v^2$, with $\mu = m_1m_2/(m_1+m_2)$.
  - A constant force over a stroke does work $Fs$, so the total force is $E/s$. Then share it among the pushers.
solution: |
  Start with the reduced mass, and from it the energy the pushers have to supply. With the mass in kilograms the energy comes out in joules:

  $$\mu = \frac{ {{m1}}\times{{m2}} }{ {{m1}} + {{m2}} }\times10^3 = {{muk:int}}\ \text{kg}$$

  $$E = \tfrac12({{muk:int}})({{v}})^2 \approx {{E:4}}\times10^3\ \text{J} = {{E:4}}\ \text{kJ}$$

  That energy is delivered as a force acting over the stroke, so dividing by the stroke gives the total force, and dividing that by ${{n}}$ gives each pusher's part:

  $$F_{\text{total}} = \frac{E}{s} = \frac{ {{E:4}} }{ {{s}} } \approx {{Ft:3}}\ \text{kN}$$

  $$F_{\text{each}} = \frac{E}{s\,n} = \frac{ {{E:4}} }{ {{s}}\times{{n}} } \approx {{F:3}}\ \text{kN}$$
```

```problem
id: pusher-energy-expr
type: expression
level: 2
vars: {m1: [10, 60], m2: [60, 200], v: [0.3, 3]}
symbols: {m1: m_1, m2: m_2}
lhs: E
prompt: |
  Write the kinetic energy a separation pusher has to supply to give two bodies of masses $m_1$ and $m_2$ a relative speed $v$, when no external forces act.
answer: 0.5 * m1 * m2 / (m1 + m2) * v^2
catch:
  - {answer: 0.5 * (m1 + m2) * v^2, say: "That's both bodies moving at the full relative speed. Each of them only gets its share."}
answerTex: \tfrac12\,\frac{m_1 m_2}{m_1+m_2}\,v^2
solution: |
  Momentum conservation splits the relative speed in inverse proportion to the masses, $v_1 = m_2 v/(m_1+m_2)$ and $v_2 = m_1 v/(m_1+m_2)$. Add the two kinetic energies and the common factor $m_1m_2/(m_1+m_2)^2$ comes out, multiplied by $m_2 + m_1$:

  $$E = \tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12\,\frac{m_1m_2}{m_1+m_2}\,v^2$$
```

```problem
id: finish-the-pusher
level: 2
params:
  m1: {range: [20, 40], step: 2}
  m2: {range: [90, 150], step: 10}
  v: {range: [1, 2], step: 0.25}
  s: {range: [0.15, 0.3], step: 0.05}
  n: {choice: [4, 6]}
  bore: {range: [80, 120], step: 10}
derived:
  mu: m1 * m2 / (m1 + m2)
  E: 0.5 * mu * v^2
  Ft: E / s
  F: Ft / n
  A: pi * (bore / 1000)^2 / 4
  pb: F * 1000 / A / 1e5
prompt: |
  This one is half done, and you finish it.

  A spent stage of ${{m1}}\,\text{t}$ has to be pushed off an upper stage of ${{m2}}\,\text{t}$ so that the gap opens at ${{v}}\,\text{m/s}$. The job is given to ${{n}}$ pneumatic pushers. Each is a cylinder with a bore (its inside diameter) of ${{bore}}\,\text{mm}$, with a piston that travels ${{s}}\,\text{m}$, and a regulator keeps the gas behind the piston at a steady pressure for the whole stroke. What pressure do you set?

  **First,** the reduced mass is

  $$\mu = \frac{ {{m1}} \times {{m2}} }{ {{m1}} + {{m2}} } \approx {{mu:4}}\,\text{t}$$

  **Second,** the pushers together have to supply $E = \tfrac12\mu v_{\text{sep}}^2 \approx {{E:4}}\,\text{kJ}$. (Metric tons times m²/s² come out in kilojoules.)

  **Third,** get from that energy to the force on one piston, and from the force to the pressure behind it.
answer: pb
unit: bar
tolerance: 0.03
hints:
  - A constant force delivers its energy over the stroke, $E = Fs$. That's the force of all the pushers together.
  - The gas pushes on the face of the piston, a circle as wide as the bore.
solution: |
  The energy goes in over a stroke of ${{s}}\,\text{m}$, so the pushers together press with ${{E:4}}/{{s}} \approx {{Ft:4}}\,\text{kN}$, and each of the ${{n}}$ with ${{F:4}}\,\text{kN}$.

  The piston's face is a circle ${{bore}}\,\text{mm}$ across, with an area of $\pi d^2/4 \approx {{A:4}}\,\text{m}^2$. So

  $$p = \frac{F}{A} = \frac{ {{F:4}}\times10^3 }{ {{A:4}} }\,\text{Pa} \approx {{pb:3}}\,\text{bar}$$

  That's the pressure above whatever is around the pusher, which at the altitude where stages separate is next to nothing. Look at what a longer stroke would do for you: twice the stroke, half the pressure.
```

```problem
id: let-go-when
level: 3
params:
  F0: {range: [3000, 7000], step: 500}
  tau: {range: [0.3, 0.6], step: 0.05}
  m1: {range: [24, 32], step: 1}
  v: {range: [1, 2], step: 0.25}
derived:
  tot: F0 * tau / m1
  lim: v / 4
  q: tot / lim
  tw: tau * ln(q)
  q2: q / sqrt(2)
  tp: tau * ln(q2)
  tau2: 0.75 * tau
  q3: 0.75 * q
  tv: tau2 * ln(q3)
  gain: tp - tv
prompt: |
  When a first stage is shut down, its thrust doesn't stop at once. The propellant that's already past the valves goes on burning for a moment, and the thrust dies away as $F_0\,e^{-t/\tau}$. If the stages let go too soon, what's left of that thrust sends the spent stage after the upper one and closes the gap. You have to decide how long to wait. Treat the shove from the pushers as over in an instant.
steps:
  - ask: |
      The stages let go at a time $t$ after shutdown. How much speed will the engines still give the spent stage, which has a mass $m_1$, from then on?
    lhs: \Delta v_1
    answer: F0 * tau / m1 * exp(-t / tau)
    vars: {F0: [1, 5], tau: [0.3, 0.8], m1: [1, 4], t: [0.5, 2]}
    symbols: {F0: F_0, tau: \tau, m1: m_1}
    catch:
      - {answer: F0 * tau * exp(-t / tau), say: "That's the impulse still to come. What does it do to a stage of this mass?"}
      - {answer: F0 * tau / m1 * (1 - exp(-t / tau)), say: "That's what the engines gave before you let go, while the stages were still latched together."}
      - {answer: F0 / m1 * exp(-t / tau), say: "That's the acceleration at the moment you let go. Add it up over everything that comes after."}
    hints:
      - A force adds up over time to an impulse. Which stretch of time counts here?
    solution: |
      What counts is the impulse that's still to come, so integrate the thrust from the moment of letting go until it has died out:

      $$\int_t^\infty F_0\,e^{-t'/\tau}\,dt' = F_0\,\tau\,e^{-t/\tau}$$

      An impulse changes the momentum by that much, so divide by the mass it's pushing. The upper stage has already gone, and only the spent stage is left:

      $$\Delta v_1 = \frac{F_0\,\tau}{m_1}\,e^{-t/\tau}$$
  - ask: |
      The spent stage is ${{m1}}\,\text{t}$, its thrust at shutdown is $F_0 = {{F0}}\,\text{kN}$ and $\tau = {{tau}}\,\text{s}$. The pushers open the gap at ${{v}}\,\text{m/s}$, and you've decided that the dying engines may take back a quarter of that and no more. How long after shutdown may the stages let go?
    answer: tw
    unit: s
    tolerance: 0.03
    hints:
      - You know how much speed you can afford to lose. Your formula says how it depends on $t$, so turn it around.
    solution: |
      Let go at once and the engines would still have ${{F0}} \times {{tau}}/{{m1}} \approx {{tot:4}}\,\text{m/s}$ to give, which is far more than the pushers can supply. We can afford ${{lim}}\,\text{m/s}$. So the exponential has to bring it down by a factor of ${{q:4}}$, and

      $$t = \tau\ln({{q:4}}) = {{tau}} \times \ln({{q:4}}) \approx {{tw:3}}\,\text{s}$$
  - ask: |
      Those seconds are spent coasting, and gravity takes speed all the while. Two suggestions come in for shortening the wait. One is to give the pushers twice the energy. The other is a set of faster valves, which would bring $\tau$ down by 25% and leave $F_0$ as it is. The rule about a quarter of the separation speed still holds. How much sooner could the stages let go with the valves than with the stronger pushers?
    answer: gain
    unit: s
    tolerance: 0.05
    hints:
      - What does twice the energy do to the separation speed? It isn't twice the speed.
      - Find the new waiting time for each suggestion separately. In the formula $\tau$ is in two places.
    solution: |
      The energy goes as the square of the speed, so twice the energy opens the gap only $\sqrt2$ times as fast. That's a little more speed we can afford to lose, and it's inside a logarithm:

      $$t = {{tau}} \times \ln\frac{ {{q:4}} }{\sqrt2} \approx {{tp:4}}\,\text{s}$$

      The faster valves make $\tau = {{tau2:4}}\,\text{s}$. There's less impulse left over to begin with, and what there is dies faster:

      $$t = {{tau2:4}} \times \ln(0.75 \times {{q:4}}) \approx {{tv:4}}\,\text{s}$$

      The valves are ahead by ${{gain:3}}\,\text{s}$. The strength of the pushers only gets into the answer through a logarithm, and $\tau$ stands in front of it, so $\tau$ is the thing to work on.
```

## Hot staging

An ordinary separation leaves a problem behind once the push is over. With the booster's engines off, the upper stage is in free fall, or close to it, and its propellant is floating loose in the tanks. The engine can't be lit until the liquid has settled over the pump inlets. That takes a small settling acceleration, supplied by what's called an ullage burn (the ullage is the gas space in the tank), and a wait while it does its work, and all that time the stage is coasting and losing speed to gravity.

[[hot-staging|Hot staging]], which Starship uses, gets around this by lighting the upper stage's engines before separation, while the stage is still attached. Their own thrust keeps the propellant settled, so there's no coast and none of the gravity loss that goes with one.

What it costs is that the top of the booster now has to survive a rocket exhaust pointed straight at it. Super Heavy carries a vented "hot-staging ring" on top, and its openings let the plume escape sideways so that it doesn't press on the booster's tank. Starship's hardware changes from one version to the next, so take this as the idea and not the specification.

```problem
id: worth-hot-staging
level: 3
params:
  m0: {range: [500, 600], step: 10}
  mf: {range: [150, 175], step: 5}
  ve: {range: [2900, 3050], step: 50}
  r: {range: [0.5, 4], step: 0.5}
  tc: {range: [4, 8], step: 1}
  gam: {choice: [25, 30, 35]}
derived:
  grav: 9.6 * sind(gam) * tc
  dv0: ve * ln(m0 / mf)
  m0r: m0 + r
  mfr: mf + r
  dv1: ve * ln(m0r / mfr)
  lost: dv0 - dv1
  gain: grav - lost
  win: abs(gain)
require: win > 6
prompt: |
  A two-stage rocket coasts for ${{tc}}\,\text{s}$ between shutting down its first stage and getting the second stage up to full thrust. It's climbing at ${{gam}}^\circ$ above the horizontal at the time. A proposal has come in to go over to hot staging, which would do away with the coast.

  The first stage would then need a vented ring on top and a shield under it, ${{r}}\,\text{t}$ in all, that stay with it until it falls away. As things are, the rocket weighs ${{m0}}\,\text{t}$ at liftoff and ${{mf}}\,\text{t}$ when the first stage shuts down, with the second stage still on top, and the exhaust velocity averages ${{ve}}\,\text{m/s}$ over the burn. The propellant load wouldn't change.

  Would you go ahead? Answer with the speed the vehicle gains by hot staging, and make it negative if it loses. Take $g = 9.6\,\text{m/s}^2$ at that altitude, and leave out everything but the coast and the ring.
answer: gain
unit: m/s
abs: 2
hints:
  - One side of the trade is measured in seconds and the other in metric tons. What could you turn both of them into?
  - The coast is a [gravity loss](lesson:delta-v-budgets), and only the part of gravity along the flight path counts. The ring changes both masses in the rocket equation. Those two logarithms come out nearly equal, so keep at least five figures.
solution: |
  Seconds of coasting and tons of ring can't be compared until both are in meters per second.

  While it coasts, the vehicle loses speed to the part of gravity that points back along its path, $g\sin\gamma$ ([gravity loss](lesson:delta-v-budgets)). Hot staging saves that:

  $$9.6 \times \sin {{gam}}^\circ \times {{tc}} \approx {{grav:.1f}}\,\text{m/s}$$

  The ring rides along for the whole first-stage burn, so it's in both masses of [the rocket equation](lesson:rocket-equation). Without it the burn gives

  $${{ve}} \times \ln\frac{ {{m0}} }{ {{mf}} } \approx {{dv0:.1f}}\,\text{m/s}$$

  and with it

  $${{ve}} \times \ln\frac{ {{m0r}} }{ {{mfr}} } \approx {{dv1:.1f}}\,\text{m/s}$$

  So the ring costs ${{lost:.1f}}\,\text{m/s}$, and hot staging changes the total by ${{gain:.1f}}\,\text{m/s}$. If that's positive I'd go ahead, and otherwise I'd ask whether the ring could be made lighter. Either way it's a matter of tens of meters per second out of more than nine thousand, so I'd want to be sure of the mass of the ring before anyone signed.
```

## Landing legs: absorbing the energy

A booster that touches down at speed $v$ arrives with kinetic energy $\tfrac12 m v^2$, and the legs have to get rid of it. The first thing you'd think of is a spring. But a perfect spring doesn't get rid of anything. It stores the energy and then hands it back, so the stage would bounce, and a tall stage that bounces can tip over.

What's wanted is something that takes the energy and keeps it, and that's a [[crush-core]]: a block of aluminum honeycomb, or something like it, that collapses as it's squeezed. The useful thing about honeycomb is that it collapses at an almost constant stress, so the leg pushes back with nearly the same force from the start of the stroke to the end, and no part of the stroke is wasted pushing gently. It's cheap, too. But a crushed core stays crushed, so it works once and then has to be replaced. (The Falcon 9's legs are reported to contain crushable honeycomb dampers. They're built from carbon fiber and aluminum and fold against the body until they're deployed.)

So how big a force, over how long a stroke?

:::think
A stage of mass $m$ touches down at speed $v$ with its engines off. The core pushes back with a constant force $F$, and the stage has come to rest by the time it has crushed through a stroke $s$. Follow the energy from the first moment to the last. How big is $F$?

```formula
lhs: F
answer: m * (v^2 / (2 * s) + g)
vars: [m, v, s, g]
catch:
  - answer: m * v^2 / (2 * s)
    say: That takes care of the energy the stage arrives with. Does it get any more while the core is crushing?
  - answer: m * (v^2 / (2 * s) - g)
    say: Look at the sign of the second term. Is gravity helping the legs here, or loading them?
```

---

A force $F$ acting through a stroke $s$ absorbs energy $F s$. That has to cover the kinetic energy the stage came in with, and one more thing that's easy to forget. The stage is still sinking while the core crushes, through the same distance $s$, and gravity does work $m g s$ on it on the way down. So

$$F\,s = \tfrac12 m v^2 + m g s$$

Divide both sides by $s$ and take the $m$ outside:

$$F = m\left(\frac{v^2}{2s} + g\right)$$
:::

The bracket in $F = m\left(v^2/2s + g\right)$ is a force per unit mass, an acceleration, and it has two parts. The $g$ is just holding the stage up. The $v^2/2s$ is the net deceleration of the stage, and you may recognize it as $v^2 = 2as$ from constant-acceleration kinematics, solved for $a$. That net deceleration is what the structure and the payload feel on top of their ordinary weight, so it's the number a designer watches, and it shows that a longer stroke makes a gentler stop.

The figure shows where this force goes. The stage's weight and momentum come down through the body, into the struts and out through the legs to the ground, and the crush core sits in the strut, which is the member that shortens by the stroke. (I've taken the core to be upright. In a slanted strut it crushes by less than the stage sinks, and has to push that much harder.)

::figure[A landing leg in three frames: folded flat for the climb, swung down and braced before landing, and at touchdown, where the crush core in the strut collapses by the stroke s and the body sinks as the stage stops.]{src="figures/mechanisms-landing-leg.svg" alt="A landing leg in three frames. Stowed, the legs lie folded flat against the booster's body through the climb. Deployed, each leg swings down about a hinge at the base of the body and is braced by a strut to a point higher on the body. At touchdown, the crush core inside the strut collapses at a nearly constant force, the strut shortens by the stroke s, and the body sinks as the stage comes to rest."}

:::think
A leg is to be designed for a touchdown speed of 6 m/s, and the stage's structure allows a net deceleration of 2 g. Which quantity is set by the requirement, and what stroke is needed?

---

The requirement fixes the net deceleration, $a = 2g = 19.6\,\text{m/s}^2$. Solve $a = v^2/2s$ for the stroke and put the numbers in:

$$s = \frac{v^2}{2a} = \frac{36}{2\times19.6} = 0.92\,\text{m}$$

Look at what isn't in that formula. The mass never appears, so the stroke depends only on $v$ and the deceleration you're allowed. The mass comes in afterward, when it sets the force, and so how strong the leg has to be.

You might wonder about the 6 m/s. An orbital booster normally touches down far more slowly than that, at around 1 to 2 m/s. But the legs have to cope with the landings that don't go to plan, with dispersions, a tilted touchdown or an engine that cuts off late, so the design value is set much higher than the nominal one.
:::

```problem
id: leg-force
level: 2
params:
  m: {range: [20, 40], step: 2}
  v: {range: [2, 6], step: 0.5}
  s: {range: [0.3, 0.9], step: 0.1}
derived:
  an: v^2 / (2 * s)
  F: m * (an + g0)
  a: an / g0
prompt: |
  A ${{m}}\,\text{t}$ booster touches down at ${{v}}\,\text{m/s}$ with its engines off. The crush cores in its legs push back with a constant total force over a stroke of ${{s}}\,\text{m}$. What is that total force, in kN? (Include gravity, with $g_0 = 9.807\,\text{m/s}^2$.)
answer: F
unit: kN
tolerance: 0.03
hints:
  - The force is constant, so the stage slows down uniformly and its net deceleration is $a = v^2/(2s)$. The legs also have to hold up the weight while they do it, so $F = m(a + g)$.
solution: |
  First the net deceleration, which is what it takes to bring ${{v}}\,\text{m/s}$ to zero in ${{s}}\,\text{m}$:

  $$a = \frac{v^2}{2s} = \frac{ {{v}}^2 }{2\times{{s}}} = {{an:4}}\ \text{m/s}^2 \approx {{a:3}}\,g$$

  The legs supply that and carry the weight as well. With the mass in kilograms the force is in newtons:

  $$F = m(a+g) = ({{m}}\times10^3)({{an:4}} + 9.807) \approx {{F:3}}\times10^3\ \text{N} = {{F:3}}\ \text{kN}$$
```

```problem
id: leg-stroke
level: 2
params:
  v: {range: [2, 7], step: 0.5}
  ag: {range: [1.5, 5], step: 0.5}
derived:
  s: v^2 / (2 * ag * g0)
prompt: |
  A lander may touch down at up to ${{v}}\,\text{m/s}$, and its structure can take a net deceleration of ${{ag}}\,g$ while the core crushes. With a constant crush force, what's the smallest stroke the crush core can have, in m?
answer: s
unit: m
tolerance: 0.03
hints:
  - A constant deceleration $a$ over a distance $s$ brings a speed $v$ to zero when $v^2 = 2as$.
solution: |
  Solve $v^2 = 2as$ for the stroke, with the allowed deceleration turned from $g$ into $\text{m/s}^2$:

  $$s = \frac{v^2}{2a} = \frac{ {{v}}^2 }{2\times({{ag}}\times9.807)} = {{s:3}}\ \text{m}$$

  The mass never came into it. The stroke is set by $v$ and the allowed deceleration alone.
```

```problem
id: one-crush-force
level: 3
params:
  ml: {range: [23, 27], step: 1}
  ex: {range: [5, 9], step: 1}
  ag: {range: [3, 5], step: 0.5}
  s: {range: [0.4, 0.9], step: 0.1}
derived:
  mh: ml + ex
  F: ml * (ag + 1) * 9.81
  tot: F / mh
  an: tot - 9.81
  v: sqrt(2 * an * s)
  vl: sqrt(2 * ag * 9.81 * s)
prompt: |
  The crush cores in a booster's legs push back with one force, and it's fixed on the day the honeycomb is made. What they have to catch isn't fixed. Depending on how much propellant is left over, the stage comes down with a mass of anything from ${{ml}}\,\text{t}$ to ${{mh}}\,\text{t}$.

  The equipment on board can stand a net deceleration of ${{ag}}\,g$ and no more. The legs can shorten by ${{s}}\,\text{m}$ and no more. The force of the cores is yours to choose.

  What's the highest touchdown speed, with the engines off, that you can promise will be safe on every landing? Take $g = 9.81\,\text{m/s}^2$.
answer: v
unit: m/s
tolerance: 0.015
hints:
  - The same force acts on a light stage and on a heavy one. Which of the two is harder on the equipment, and which needs more stroke?
  - Make the force as large as one of them allows. Then see how fast the other can come in.
solution: |
  Two limits have to hold, and they're set by different landings. The same force stops a light stage harder than a heavy one, so the light stage is the one that threatens the equipment. The heavy one is slowed down less, so it's the one that runs out of stroke.

  We'd like the cores as stiff as we can have them, and the light stage says how stiff that is. For it to be slowed at ${{ag}}\,g$ while its weight is held up as well,

  $$F = m(a + g) = {{ml}} \times ({{ag}} + 1) \times 9.81 \approx {{F:4}}\,\text{kN}$$

  Now put the heavy stage on those cores. The force gives it ${{F:4}}/{{mh}} \approx {{tot:4}}\,\text{m/s}^2$, of which $9.81$ goes to holding it up, so its net deceleration is only ${{an:4}}\,\text{m/s}^2$. Over the stroke we have, that stops

  $$v = \sqrt{2as} \approx \sqrt{2 \times {{an:4}} \times {{s}}} \approx {{v:3}}\,\text{m/s}$$

  If the mass were always ${{ml}}\,\text{t}$ we could have promised ${{vl:3}}\,\text{m/s}$. The difference is what the uncertain propellant costs.
```

```problem
id: how-high-when-it-quit
level: 3
cases:
  - {early: 1, verdict: "So the engine quit while the stage was still in the air, and the log is wrong about when. I'd look at the propellant that was left and at whatever sensor told the computer that the legs had touched."}
  - {early: 0, verdict: "That's zero, to within the accuracy of the measurements, so the log is right and the engine did as it was told. The landing was an ordinary one, and the crushed cores are what an ordinary landing looks like."}
params:
  m: {range: [26, 30], step: 1}
  v0: {range: [2, 3], step: 0.25}
  F: {range: [900, 1200], step: 50}
  h: {range: [0.4, 1.4], step: 0.1}
derived:
  vt2: v0^2 + 2 * 9.81 * h * early
  acc: F / m
  net: acc - 9.81
  mm: round(1000 * vt2 / (2 * net))
  sm: mm / 1000
  v2: 2 * net * sm
  vt: sqrt(v2)
  v02: v0^2
  hraw: (v2 - v02) / (2 * 9.81)
  hs: abs(hraw)
  hh: early * hraw
prompt: |
  A booster is standing on its pad after a landing that some people thought looked hard. The crush cores in its legs have been measured, and they've shortened by ${{mm}}\,\text{mm}$. From tests of the honeycomb we know that the legs together push back with a steady ${{F}}\,\text{kN}$ while the cores are crushing. The stage weighs ${{m}}\,\text{t}$.

  The flight computer's log says that the stage let itself down at a steady ${{v0}}\,\text{m/s}$ and that the engine shut off when the legs touched. One of the engineers doesn't believe it, and thinks the engine quit a little before that. If so, how far above the pad were the legs when it did? Answer 0 if the log is right. Take the cores as upright and $g = 9.81\,\text{m/s}^2$.
answer: hh
unit: m
abs: 0.03
hints:
  - The cores kept a record of how fast the stage was really going when it touched.
  - Compare that speed with the one in the log. What would it take to get from one to the other?
solution: |
  The cores measured the touchdown for us. They pushed with ${{F}}\,\text{kN}$ on ${{m}}\,\text{t}$, which is ${{F}}/{{m}} \approx {{acc:4}}\,\text{m/s}^2$, and $9.81$ of that only held the stage up. The net deceleration was ${{net:4}}\,\text{m/s}^2$, and it took ${{sm}}\,\text{m}$ to bring the stage to rest:

  $$v^2 = 2as \approx 2 \times {{net:4}} \times {{sm}} \approx {{v2:3}}\,\text{m}^2/\text{s}^2, \qquad v \approx {{vt:3}}\,\text{m/s}$$

  The log says ${{v0}}\,\text{m/s}$, whose square is ${{v02:3}}$. If the engine quit early, the stage fell freely from there, and a fall through a height $h$ adds $2gh$ to the square of the speed:

  $$h = \frac{v^2 - v_0^2}{2g} \approx \frac{ {{v2:4}} - {{v02:4}} }{2 \times 9.81} \approx {{hs:.2f}}\,\text{m}$$

  {{verdict}}
```

```problem
id: mech-self
type: self
level: 2
prompts:
  - |
    You're designing a booster that's meant to fly twenty times, and two suppliers have written to you. One offers explosive bolts for the stage separation, in place of the pneumatic latches you had in mind. The other offers landing legs with steel springs in place of crush cores, so that nothing needs replacing after a landing. Write what you'd tell each of them. Give the bolts their due (two things in their favor and two against) before you decide. For the legs, say how high the stage would bounce on perfect springs if it came down at 6 m/s, and what sets the stroke that your own legs need.
  - |
    A colleague on a reusable booster wants to make two changes to save mass and work: explosive bolts for the stage separation in place of pneumatic latches, and steel springs in the landing legs in place of crush cores. Write your reply. On the bolts, give two things in their favor and two against, and say what you'd do. On the springs, say how high the stage would bounce if they were perfect and it came down at 6 m/s, and what sets the stroke a crush core needs.
rubric:
  - Pyro advantages include light weight, compactness, speed and few moving parts to fail
  - Pyro disadvantages include one-shot use, shock transmitted into the structure and electronics, and the inability to test the flight unit
  - Reuse favors devices that can be tested and recycled; pneumatic ones can be
  - A crush core dissipates the energy, so the stage does not rebound (on perfect springs, 6 m/s would send it 1.8 m back up), and its stroke is set by the touchdown speed and the allowed deceleration
solution: |
  Pyrotechnic devices are small, light, fast and mechanically simple. But each one works once, it sends a shock of thousands of $g$ through the structure and electronics near it, and the unit that flies can't be fired in a test beforehand. On a reusable vehicle, where the idea is to test and inspect everything, a pneumatic release that can be cycled again and again is attractive, and it costs some mass and complexity.

  A spring gives the energy back. A perfect one would throw the stage up again at the 6 m/s it came down with, and that's a height of $v^2/2g = 36/19.6 \approx 1.8\,\text{m}$, after which it has to land a second time with nothing steering it, and may tip over. A crush core turns the kinetic energy into permanent deformation, at a nearly constant force. The stroke is $s = v^2/(2a)$, so it's set by the touchdown speed and the deceleration the structure can take, and the mass sets the force.
```

## Grid fins

A booster falling back through the atmosphere has to steer itself, with its engines off, to a landing site a few tens of meters across. At supersonic speed its own body makes a poor wing. So boosters steer with [[grid-fin]]s, which are small lattices (a frame filled with thin walls, like an egg crate) hinged near the top of the stage.

The force one of them makes has the form every aerodynamic force is written in, a pressure times an area times a dimensionless coefficient:

$$F = q\,A\,C_N,\qquad C_N \approx C_{N\alpha}\,\alpha$$

Here $q$ is the [[dynamic-pressure]], $q = \tfrac12\rho v^2$ (from [aerodynamic forces](lesson:aero-forces)), $A$ is the frontal area of the fin, and $\alpha$ is the angle the fin makes with the flow, which is what the actuator sets. The coefficient grows in proportion to that angle, and $C_{N\alpha}$ says how fast. For a lattice it's of the order of a few per radian, referred to the frontal area. That's a rough figure, and it depends on the Mach number and the geometry. With four fins you get control in pitch, yaw and roll, and the moment each one gives about the center of mass is its force times its lever arm.

Why a lattice, and not an ordinary flat fin? There are three reasons, and one drawback.

The first reason is the hinge moment, the torque the actuator has to hold. The air going through each cell sees only a short chord, the depth of the lattice. So the center of pressure barely moves as the angle and the speed change, and the torque about the hinge stays small. A solid fin of the same area would have a long chord and would need much bigger actuators.

The second is that a lattice goes on working at high angles of attack. A flat plate stalls at a modest angle. In a grid fin the cells guide the flow, so it keeps producing force at large deflections.

The third is that it's compact. On the Falcon 9 the fins fold flat against the body on the way up and are deployed before entry.

The drawback is near Mach 1. A grid fin does well supersonically, but in the transonic range the flow inside the cells can choke, and the drag goes up sharply. A booster passes through that range quickly, so designers accept it.

The fins sit out in the hot, fast flow of entry, so they have to stay strong at high temperature. The Falcon 9's are titanium, and the [materials](lesson:materials) lesson has the number that explains the choice: titanium keeps about half its strength at 500 °C. Starship's Super Heavy booster carries grid fins as well, though how many and how big has changed between versions.

```problem
id: grid-fin-moment
level: 2
params:
  q: {range: [2, 30], step: 2}
  A: {range: [0.8, 2.5], step: 0.1}
  d: {range: [5, 20], step: 1}
  lev: {range: [15, 35], step: 5}
derived:
  CN: 3 * rad(d)
  F: q * A * CN
  Mt: 2 * F * lev
prompt: |
  Two opposite grid fins, each with a frontal area of ${{A}}\,\text{m}^2$, are turned ${{d}}^\circ$ in the same sense to pitch a booster, at a dynamic pressure of ${{q}}\,\text{kPa}$. Take $C_N = 3\alpha$ (with $\alpha$ in radians, a rough figure for illustration) and a lever arm of ${{lev}}\,\text{m}$ from the fins to the center of mass. What pitching moment does the pair produce, in kN·m?
answer: Mt
unit: kN·m
tolerance: 0.03
hints:
  - Each fin gives $F = qA\,C_N$, with $C_N = 3\alpha$ and $\alpha$ in radians, so turn the degrees into radians first. The two fins together give $2F$.
solution: |
  Turn the angle into radians to get the coefficient, then multiply by $q$ and the area. With $q$ in kPa and the area in $\text{m}^2$ the force is in kN:

  $$C_N = 3\alpha = 3\times{{d}}\times\frac{\pi}{180} = {{CN:5}}$$

  $$F = qAC_N = ({{q}})({{A}})({{CN:5}}) \approx {{F:4}}\ \text{kN per fin}$$

  There are two fins, both acting at the same lever arm:

  $$M = 2F\times{{lev}} = 2\times{{F:4}}\times{{lev}} \approx {{Mt:3}}\ \text{kN·m}$$

  The force goes in proportion to $q$, so the fins do very little at high altitude and take over as the air thickens, and that's when the engines are off and nothing else is steering.
```

```problem
id: fins-or-jets
level: 3
params:
  A: {range: [1.6, 2.2], step: 0.1}
  d: {range: [14, 20], step: 1}
  T: {range: [1, 4], step: 0.5}
  v: {range: [1200, 1800], step: 100}
  lev: {range: [25, 32], step: 1}
derived:
  CN: 3 * rad(d)
  AC: 2 * A * CN
  q: 1000 * T / AC
  rho: 2 * q / v^2
  ratio: 1.225 / rho
  h: 7.2 * ln(ratio)
prompt: |
  A spent booster is falling back toward its landing site at ${{v}}\,\text{m/s}$, still above nearly all of the air. It has two ways to pitch itself over. One is a pair of nitrogen jets, which push with ${{T}}\,\text{kN}$ between them. The other is a pair of grid fins, each with a frontal area of ${{A}}\,\text{m}^2$, that can be turned to ${{d}}^\circ$ and no further. Jets and fins sit at the same station, ${{lev}}\,\text{m}$ from the center of mass.

  There isn't much nitrogen, so the jets should be switched off as soon as the fins can do as much as they do. At what altitude is that?

  Take $C_N = 3\alpha$ for the fins, with $\alpha$ in radians, and $\rho = 1.225\,e^{-h/7.2}$ for the density of the air in $\text{kg/m}^3$, with $h$ in kilometers. The speed hardly changes until the booster is well below that height.
answer: h
unit: km
tolerance: 0.015
hints:
  - The fins can match the jets once the air pushes hard enough on them. What dynamic pressure does that take?
  - From the dynamic pressure and the speed you get the density, and the density tells you the altitude.
solution: |
  The jets push equally hard at any altitude. The fins depend on the air, and the changeover is where the two forces are equal. (They act at the same lever arm, so equal forces mean equal moments, and the ${{lev}}\,\text{m}$ isn't needed.)

  At full deflection $C_N = 3 \times {{d}} \times \pi/180 \approx {{CN:4}}$, so the two fins give $2qAC_N$, and they match the jets at

  $$q = \frac{ {{T}}\times10^3 }{2 \times {{A}} \times {{CN:4}}} \approx {{q:4}}\,\text{Pa}$$

  At ${{v}}\,\text{m/s}$ it takes only a trace of air to do that. Since $q = \tfrac12\rho v^2$,

  $$\rho = \frac{2 \times {{q:4}} }{ {{v}}^2 } \approx {{rho:4}}\,\text{kg/m}^3$$

  and [the exponential atmosphere](lesson:atmosphere), turned around, says where that is:

  $$h = 7.2 \times \ln\frac{1.225}{\rho} = 7.2 \times \ln({{ratio:5}}) \approx {{h:3}}\,\text{km}$$

  It isn't very sensitive to the figures that went in, which is a comfort, since the coefficient 3 is a rough one. If the fins were only half as good as we think, the changeover would come 5 km lower.
```

:::recap
- Separation is an internal impulse. Momentum is conserved, so the lighter stage takes more of the speed, and the energy supplied is $\tfrac12\mu v_{\text{sep}}^2$ with $\mu = m_1m_2/(m_1+m_2)$. A pusher supplies $E = Fs$.
- Pyrotechnic release is light and compact, but it works only once, sends shock through the structure, and can't be tested on the flight article. Pneumatic release can be tested and reused. Hot staging lights the upper stage before separation, which settles the propellant without a coast.
- A crush core absorbs landing energy at a constant force, $F = m(v^2/2s + g)$, and the stroke for a given deceleration is $s = v^2/2a$, whatever the mass.
- Grid fins produce a force $F = qAC_N$ with small hinge moments and good behavior at high angles, and they pay for it in transonic drag. They're most useful when the air is thick and the engines are off.
:::
