---
id: mechanisms
title: Separation Systems, Legs and Fins
summary: The few parts of a launch vehicle that move (the separation system, the landing legs and the grid fins), each worked out with momentum, energy or aerodynamic force.
tier: deep
minutes: 28
prereqs:
  - vehicle-loads
objectives:
  - Compare pyrotechnic, pneumatic and hot-staging separation
  - Size a separation pusher from momentum and energy
  - Estimate the energy a landing leg must absorb for a given touchdown speed
  - Explain how grid fins generate control force and why they suit supersonic flight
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

To find $v_2$, put $v_1 = v_{\text{sep}} - v_2$ from the second into the first. That's $m_1(v_{\text{sep}} - v_2) = m_2 v_2$, so $m_1 v_{\text{sep}} = (m_1 + m_2)\,v_2$, and

$$v_2 = \frac{m_1}{m_1+m_2}\,v_{\text{sep}}$$

The same steps with the labels swapped give $v_1 = m_2 v_{\text{sep}}/(m_1+m_2)$. Look at which mass sits on top of each fraction. Each body's speed carries the *other* body's mass, so the speeds are in the inverse ratio of the masses and the lighter body does most of the moving. That's the third frame of the figure.

::figure[Stage separation in three frames: latched at the interstage, then released and pushed apart over the short stroke of the pushers, then coasting apart with speeds in inverse proportion to the masses.]{src="figures/mechanisms-separation.svg" alt="Stage separation in three frames. First, the upper stage sits latched on the interstage at the top of the spent first stage, with its engine nozzle inside the interstage. Second, the latches release and pneumatic pushers extend over a short stroke, pushing the stages apart. Third, the two coast apart, the light spent stage moving away faster than the heavy upper stage, in the ratio of their masses."}

Now the energy. In our frame both bodies start at rest, so whatever kinetic energy they have afterward the pushers must have supplied. Add the two up with the speeds we just found:

$$E = \tfrac12 m_1 v_1^2 + \tfrac12 m_2 v_2^2 = \tfrac12 m_1\frac{m_2^2\,v_{\text{sep}}^2}{(m_1+m_2)^2} + \tfrac12 m_2\frac{m_1^2\,v_{\text{sep}}^2}{(m_1+m_2)^2}$$

Both terms contain $m_1 m_2/(m_1+m_2)^2$. Take that out and what's left in the bracket is $m_2 + m_1$, which cancels one of the two factors underneath:

$$E = \tfrac12\,\frac{m_1 m_2\,(m_2 + m_1)}{(m_1+m_2)^2}\,v_{\text{sep}}^2 = \tfrac12\,\frac{m_1 m_2}{m_1+m_2}\,v_{\text{sep}}^2$$

That combination of masses has a name, the reduced mass, and it's written $\mu$. (It isn't the gravitational parameter $\mu = GM$. The two only share a letter.) With it the result is short:

$$E = \tfrac12\,\mu\,v_{\text{sep}}^2,\qquad \mu = \frac{m_1 m_2}{m_1 + m_2}$$

It says that pushing two masses apart to a relative speed $v_{\text{sep}}$ costs exactly what it would cost to push a single mass $\mu$ away from a wall to that speed. You can check it on a case where the answer is obvious. Make $m_2$ enormous, so that it is the wall, and $\mu$ becomes $m_1$, as it should.

The last step is from energy to force. A pusher that presses with a constant force $F$ while it extends through a stroke $s$ does work $F s$, and that work is the energy it supplies. So $E = F s$, and $F = E/s$.

:::example[Separating a stack the size of a Falcon 9]
Take a flight on which the first stage is thrown away, so it burns nearly all its propellant. At cutoff it's down to $28\,\text{t}$, and it separates from a $130\,\text{t}$ upper stage with $v_{\text{sep}} = 1.5\,\text{m/s}$ (an illustrative value; real ones are of the order of a meter per second). Four pushers each act over a $0.15\,\text{m}$ stroke. What force does each deliver?

---

Start with the reduced mass, $\mu = 28\times130/158 = 23.0\,\text{t}$. Notice it's less than the lighter of the two, which it always is. The energy the pushers need to supply is then $E = \tfrac12(23{,}000)(1.5)^2 \approx 25{,}900\,\text{J} = 25.9\,\text{kJ}$.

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
prompt: |
  Write the kinetic energy a separation pusher has to supply to give two bodies of masses `m1` and `m2` a relative speed `v`, when no external forces act.
answer: 0.5 * m1 * m2 / (m1 + m2) * v^2
answerTex: \tfrac12\,\frac{m_1 m_2}{m_1+m_2}\,v^2
solution: |
  Momentum conservation splits the relative speed in inverse proportion to the masses, $v_1 = m_2 v/(m_1+m_2)$ and $v_2 = m_1 v/(m_1+m_2)$. Add the two kinetic energies and the common factor $m_1m_2/(m_1+m_2)^2$ comes out, multiplied by $m_2 + m_1$:

  $$E = \tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12\,\frac{m_1m_2}{m_1+m_2}\,v^2$$
```

## Hot staging

An ordinary separation leaves a problem behind once the push is over. With the booster's engines off, the upper stage is in free fall, or close to it, and its propellant is floating loose in the tanks. The engine can't be lit until the liquid has settled over the pump inlets. That takes a small settling acceleration, supplied by what's called an ullage burn (the ullage is the gas space in the tank), and a wait while it does its work, and all that time the stage is coasting and losing speed to gravity.

[[hot-staging|Hot staging]], which Starship uses, gets around this by lighting the upper stage's engines before separation, while the stage is still attached. Their own thrust keeps the propellant settled, so there's no coast and none of the gravity loss that goes with one.

What it costs is that the top of the booster now has to survive a rocket exhaust pointed straight at it. Super Heavy carries a vented "hot-staging ring" on top, and its openings let the plume escape sideways so that it doesn't press on the booster's tank. Starship's hardware changes from one version to the next, so take this as the idea and not the specification.

## Landing legs: absorbing the energy

A booster that touches down at speed $v$ arrives with kinetic energy $\tfrac12 m v^2$, and the legs have to get rid of it. The first thing you'd think of is a spring. But a perfect spring doesn't get rid of anything. It stores the energy and then hands it back, so the stage would bounce, and a tall stage that bounces can tip over.

What's wanted is something that takes the energy and keeps it, and that's a [[crush-core]]: a block of aluminum honeycomb, or something like it, that collapses as it's squeezed. The useful thing about honeycomb is that it collapses at an almost constant stress, so the leg pushes back with nearly the same force from the start of the stroke to the end, and no part of the stroke is wasted pushing gently. It's cheap, too. But a crushed core stays crushed, so it works once and then has to be replaced. (The Falcon 9's legs are reported to contain crushable honeycomb dampers. They're built from carbon fiber and aluminum and fold against the body until they're deployed.)

So how big a force, over how long a stroke? A force $F$ acting through a stroke $s$ absorbs energy $F s$. That has to cover the kinetic energy the stage came in with, and one more thing that's easy to forget. The stage is still sinking while the core crushes, through the same distance $s$, and gravity does work $m g s$ on it on the way down. So

$$F\,s = \tfrac12 m v^2 + m g s$$

Divide both sides by $s$ and take the $m$ outside:

$$F = m\left(\frac{v^2}{2s} + g\right)$$

The bracket is a force per unit mass, an acceleration, and it has two parts. The $g$ is just holding the stage up. The $v^2/2s$ is the net deceleration of the stage, and you may recognize it as $v^2 = 2as$ from constant-acceleration kinematics, solved for $a$. That net deceleration is what the structure and the payload feel on top of their ordinary weight, so it's the number a designer watches, and it shows that a longer stroke makes a gentler stop.

The figure shows where this force goes. The stage's weight and momentum come down through the body, into the struts and out through the legs to the ground, and the crush core sits in the strut, which is the member that shortens by the stroke. (The formula takes the core to be upright. In a slanted strut it crushes by less than the stage sinks, and has to push that much harder.)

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
id: mech-self
type: self
level: 2
prompts:
  - |
    The Falcon 9 separates its stages with pneumatic pushers, and many other vehicles use explosive bolts. Give two advantages and two disadvantages of pyrotechnic separation, and explain why the designer of a reusable vehicle might stay away from it. Then explain why a landing leg absorbs the landing with a crush core and not a spring, and what sets the stroke the core needs.
  - |
    Explain why a crush-core landing leg is preferred to a spring for absorbing the energy of a landing, and say what sets the stroke it needs. Then give two advantages and two disadvantages of pyrotechnic stage separation, and say why the designer of a reusable vehicle might use pneumatic pushers instead.
rubric:
  - Pyro advantages include light weight, compactness, speed and few moving parts to fail
  - Pyro disadvantages include one-shot use, shock transmitted into the structure and electronics, and the inability to test the flight unit
  - Reuse favors devices that can be tested and recycled; pneumatic ones can be
  - A crush core dissipates the energy, so the stage does not rebound, and its stroke is set by the touchdown speed and the allowed deceleration
solution: |
  Pyrotechnic devices are small, light, fast and mechanically simple. But each one works once, it sends a shock of thousands of $g$ through the structure and electronics near it, and the unit that flies can't be fired in a test beforehand. On a reusable vehicle, where the idea is to test and inspect everything, a pneumatic release that can be cycled again and again is attractive, and it costs some mass and complexity.

  A spring gives the energy back, so the stage can bounce or tip over. A crush core turns the kinetic energy into permanent deformation, at a nearly constant force. The stroke is $s = v^2/(2a)$, so it's set by the touchdown speed and the deceleration the structure can take, and the mass sets the force.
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

:::recap
- Separation is an internal impulse. Momentum is conserved, so the lighter stage takes more of the speed, and the energy supplied is $\tfrac12\mu v_{\text{sep}}^2$ with $\mu = m_1m_2/(m_1+m_2)$. A pusher supplies $E = Fs$.
- Pyrotechnic release is light and compact, but it works only once, sends shock through the structure, and can't be tested on the flight article. Pneumatic release can be tested and reused. Hot staging lights the upper stage before separation, which settles the propellant without a coast.
- A crush core absorbs landing energy at a constant force, $F = m(v^2/2s + g)$, and the stroke for a given deceleration is $s = v^2/2a$, whatever the mass.
- Grid fins produce a force $F = qAC_N$ with small hinge moments and good behavior at high angles, and they pay for it in transonic drag. They're most useful when the air is thick and the engines are off.
:::
