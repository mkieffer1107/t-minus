---
id: where-next
title: Where to Go from Here
summary: Real hardware, the organizations that fly it and the books worth owning, and how to carry on safely and
  within the law.
minutes: 65
prereqs:
  - capstone-design
exercises:
  - momentum-impulse
  - work-energy
  - tvc-control
objectives:
  - Work out which certification level a flight needs, and judge whether a rocket is fit to launch on the day
  - Find what a gimbaled motor has to do to hold a rocket whose weight is a little off-center
  - Choose a first hands-on project, and say what could go wrong with it
  - Pick the book or tool that would settle a question the course left open
practice:
  - finish-the-rail
  - up-the-ladder
  - off-center
  - two-parachutes
  - first-project
  - course-reflection
terms:
  - high-power-rocketry
  - range-safety
notes: "Short. Amateur path: certified commercial motors via the national associations (NAR/Tripoli in the US,
  UKRA, CAR…) with L1–L3, safety codes and local aviation rules; do NOT mix or make propellants. Thrust-vectored
  model rockets as a control project. Books by subject; tools OpenRocket, RocketPy, GMAT, KSP. Four self-graded
  prompts (two of them in the practice) and four small numeric problems about flying a rocket of your own. No stop in
  the first section, because it would hide the propellant warning. The motor-class figure uses the impulse ranges already in
  the high-power-rocketry glossary entry."
---

We began this course by asking how a rocket works at all, and we've ended it by sizing one. Along the way you've derived the [[rocket-equation|rocket equation]], closed a two-stage design, sized a tank wall, tuned a gimbal loop, planned a transfer to Mars and counted the tankers it takes. That's a real foundation in engineering, but it isn't experience yet.

Engineers get good by building things and watching them fail in ways no calculation warned them about, and then working out why. So the question now is where to get that experience without hurting anyone, and what to read while you do.

## Fly real hardware, safely

The best next step is to fly something, and you won't be working out how on your own. Hobby rocketry is organized through national associations: in the United States the National Association of Rocketry (NAR) and the Tripoli Rocketry Association, in the United Kingdom the UK Rocketry Association, in Canada the Canadian Association of Rocketry, and similar bodies elsewhere. They run the launch sites, insure their members, test and certify the commercial motors you'll buy, and publish the safety codes that everyone at a launch flies under.

What you're allowed to fly depends on how big the motor is, and motors are graded by a letter. The letter tells you the motor's [[total-impulse|total impulse]], the thrust added up over the whole burn,

$$I_t = \int F\,dt$$

in newton-seconds. The letters start at A, a little motor with at most 2.5 N·s, and each letter after it doubles the ceiling. Seven letters on, at H, the ceiling has reached $2.5 \times 2^7 = 320$ N·s: 160 newtons for two seconds, say, or 80 for four.

Small model rockets on commercially made motors need no certification in most places. H is where [[high-power-rocketry]] begins, and from there on you fly only what your certification level allows. You earn each level by building a rocket and flying it successfully in front of witnesses, and in the NAR and Tripoli system the higher levels ask for more:

| Level | Motors | Besides the witnessed flight |
|:--:|:--|:--|
| 1 | H and I | nothing more |
| 2 | J to L | a written test |
| 3 | M and above | a design review by experienced members |

The ladder is steeper than it looks. M is five letters past H, so its impulse has doubled five times, and $2^5 = 32$: an M motor can deliver thirty-two times the impulse of an H. The drawing shows the classes to scale, and the M bar alone is a little longer than the five above it put together ($320 + 640 + 1{,}280 + 2{,}560 + 5{,}120 = 9{,}920$, against 10,240). Other countries use similar ladders, and your own association's rules are the ones that apply.

::figure[Motor classes H to M, with each bar's length proportional to the largest total impulse in its class. Each letter doubles the impulse, so each certification level is a big step up from the last.]{src="figures/where-next-motor-classes.svg" alt="Six horizontal bars for motor classes H, I, J, K, L and M, each twice as long as the one above, ending at 320, 640, 1,280, 2,560, 5,120 and 10,240 newton-seconds. Brackets group H and I as Level 1, J to L as Level 2, and M as Level 3."}

The launch itself happens at an organized site under [[range-safety]] rules, which are there so that a rocket doing something unexpected doesn't do it to a person. A range safety officer checks each rocket, and the pad stands a minimum distance from the crowd. Ignition is electrical, from a safe distance, so nobody is near a motor when it lights. Launches stop when the wind is over the limit. And every rocket carries a recovery system to bring it down slowly.

A rocket also shares the sky with aircraft, so flights fall under each country's aviation law. In the United States the Federal Aviation Administration's rules for amateur rockets apply, and high-power flights need airspace permission, which clubs arrange for their launch sites. In the United Kingdom the Civil Aviation Authority plays that role.

:::warning[Do not mix or make propellants]
Buy certified commercial motors and use them exactly as their makers specify. Don't mix, cast or modify propellants, and don't build your own motors. Rocket propellants are energetic materials. Homemade ones injure and kill people every year, often while they're being mixed rather than while they're flying, and in many countries making or storing them without permits is illegal. Nothing in this course prepares you to do it safely. We've worked out what a propellant does once it's burning in a chamber, and that tells you nothing about how to mix one without getting hurt.
:::

:::think
Why do the associations certify *people* by having them fly bigger and bigger rockets, and not just by testing what they know?

---

Because the failures that matter are practical ones. A recovery charge sized wrongly, a fin that flutters, a motor that isn't properly held in, a parachute that tangles: none of these is hard to understand, and all of them are easy to get wrong with the parts in your hands. So each level makes you build, fly and recover a rocket at a size where mistakes are survivable before you move to one where they aren't. It's the reasoning behind [[qualification-test|qualification testing]] in [systems engineering](lesson:systems-engineering), applied to a person: demonstrate it, then step up.
:::

```problem
id: certification-path
type: self
level: 2
prompt: |
  A friend tells you they want to "build a big rocket". Explain to them how hobby rocketry is organized: who certifies what, how the levels work, and which rules apply to a launch.
rubric:
  - National associations certify motors and people, run launches and publish safety codes
  - Levels (L1, L2, L3) step up by motor class, each earned by a successful witnessed flight (with a test or design review at higher levels)
  - Launches follow range safety rules and local aviation law (airspace permission for high-power flights)
  - Use certified commercial motors only; never mix or make propellants
solution: |
  Start with who's in charge. Hobby rocketry runs through national associations: NAR and Tripoli in the US, UKRA in the UK, CAR in Canada. They certify the commercial motors, and they certify flyers in levels by motor size: Level 1 for H and I, Level 2 for J to L with a written test, and Level 3 for M and up with a design review. They also run the launches, under a safety code, with a range safety officer. The bigger flights need airspace permission under aviation law, and the clubs arrange that for their sites. So the way to a big rocket is up the ladder, one successful flight at a time, on certified motors only. Making your own propellant isn't a shortcut. It's dangerous, and often illegal.
```

```problem
id: finish-the-rail
level: 2
params:
  It: {range: [180, 320], step: 10}
  tb: {range: [1.2, 2.2], step: 0.1}
  m: {range: [1.4, 3.2], step: 0.1}
  L: {range: [1.2, 2.4], step: 0.2}
derived:
  F: round(It / tb, 0)
  W: m * 9.81
  net: F - W
  a: net / m
  v: sqrt(2 * a * L)
require: [abs(v - 15) > 0.6, v > 9, v < 24]
prompt: |
  This one is half done, and you finish it.

  Your rocket has a mass of ${{m:.1f}}\,\text{kg}$ with its motor in it. The motor gives a total impulse of ${{It}}\,\text{N·s}$ in ${{tb:.1f}}\,\text{s}$, at a fairly steady thrust. The fins can't steer until there's air moving over them, so for the first ${{L:.1f}}\,\text{m}$ a vertical rail holds the rocket straight. The range safety officer wants to see at least 15 m/s at the end of the rail.

  **First,** the thrust. It's the impulse spread over the burn, ${{It}}/{{tb:.1f}} \approx {{F}}\,\text{N}$.

  **Second,** the weight, ${{m:.1f}} \times 9.81 \approx {{W:3}}\,\text{N}$.

  **Third,** what's left to accelerate it, ${{F}} - {{W:3}} \approx {{net:3}}\,\text{N}$.

  How fast is it going when it leaves the rail? Friction and drag are small here, and so is the change in its mass.
answer: v
unit: m/s
tolerance: 0.03
hints:
  - You have a force, a mass and a distance.
  - The work done by the net force along the rail becomes kinetic energy ([work and energy](lesson:work-energy)).
solution: |
  The net force acts along the whole rail, and its work becomes kinetic energy, $F_\text{net}L = \tfrac12 mv^2$:

  $$v = \sqrt{\frac{2 \times {{net:3}} \times {{L:.1f}} }{ {{m:.1f}} }} \approx {{v:3}}\,\text{m/s}$$

  Compare that with the 15 m/s. If it's short, the cures are a longer rail, a lighter rocket or a motor that burns harder and shorter, and until you have one of them the rocket doesn't fly.
```

```problem
id: up-the-ladder
level: 3
cases:
  - {lev: 1, i0: 260, i1: 580, m0: 2, m1: 5, top: 640, what: "An I motor goes up to 640 N·s, so level 1 could be enough."}
  - {lev: 2, i0: 760, i1: 4500, m0: 5, m1: 17, top: 5120, what: "That's more than the 640 N·s that an I motor may have, and under the 5,120 of an L. So it takes level 2 at the least."}
  - {lev: 3, i0: 5700, i1: 9600, m0: 15, m1: 32, top: 10240, what: "That's more than the 5,120 N·s that an L motor may have, so nothing below an M can do it, and that means level 3."}
params:
  u: {range: [0, 1], step: 0.05}
  w: {range: [0, 1], step: 0.05}
derived:
  M: round(m0 + (m1 - m0) * u, 0)
  h: round(((i0 + (i1 - i0) * w) / M) ^ 2 / (2 * 9.81) / 50) * 50
  v: sqrt(2 * 9.81 * h)
  I: M * v
require: [h > 350, h < 7000, abs(I - 640) > 60, abs(I - 5120) > 300, I < 9900]
prompt: |
  You've drawn a rocket with a mass of ${{M}}\,\text{kg}$, averaged over the burn, and you'd like it to reach ${{h}}\,\text{m}$. Before you order any parts you want to know which certification you'd need to fly it on a single motor.

  What's the lowest level whose motors could possibly send it that high? Answer 1, 2 or 3.
answer: lev
abs: 0.1
hints:
  - You're after the least that could do it, so give the motor every advantage. No air, for one.
  - How fast must the rocket be going to coast up to that height, and what does it take to get it going that fast?
solution: |
  Motors are sorted by impulse, so we need the smallest impulse that could do it. Leave out the air, and let the motor burn so fast that gravity takes nothing during the burn. Then the rocket only has to reach the speed from which it coasts up to ${{h}}\,\text{m}$,

  $$v = \sqrt{2gh} = \sqrt{2 \times 9.81 \times {{h}} } \approx {{v:3}}\,\text{m/s}$$

  and the impulse is the momentum it has then:

  $$I_t = mv = {{M}} \times {{v:3}} \approx {{I:3}}\,\text{N·s}$$

  {{what}}

  A real flight needs more than this, since the air and the burn time both take their share. So we've found out which levels certainly won't do, and a simulation in OpenRocket has to say whether this one will.
```

```problem
id: two-parachutes
level: 3
params:
  go: {choice: [0, 1]}
  H: {range: [900, 2400], step: 50}
  w: {range: [3, 8], step: 0.5}
  v1: {range: [18, 28], step: 1}
  v2: {range: [5, 7], step: 0.5}
  z: {range: [0, 1], step: 0.1}
derived:
  goal: if(go > 0.5, 200 + 300 * z, -40 + 150 * z)
  D: round(w * (H / v1 + goal * (1 / v2 - 1 / v1)) / 10) * 10
  t: D / w
  t1: H / v1
  spare: t - t1
  per: 1 / v2 - 1 / v1
  hm: spare / per
  ans: if(hm > 150, hm, 0)
  low: w * ((H - 150) / v1 + 150 / v2)
  verdict: if(hm > 150, 1, 0)
require: [abs(hm - 150) > 25, D > 150, t > 0]
prompt: |
  A club rocket goes straight up to ${{H}}\,\text{m}$. There a small parachute opens and brings it down at ${{v1}}\,\text{m/s}$. Lower down a big one opens, and it comes the rest of the way at ${{v2:.1f}}\,\text{m/s}$. The altimeter that opens the big one can be set to any height you like, except that the club wants it open by 150 m at the latest, so that there's time for it to fill.

  Today the wind blows at a steady ${{w:.1f}}\,\text{m/s}$ toward a road ${{D}}\,\text{m}$ from the pad, and the rocket mustn't come down beyond it.

  To what height would you set the altimeter? Give the highest setting that keeps the rocket on this side of the road, or 0 if you'd wait for a calmer day.
answer: ans
unit: m
abs: 14
hints:
  - The rocket drifts at the speed of the wind the whole way down. How long may it be in the air?
  - Bring it all the way down on the small parachute first. Then see how much time each meter under the big one adds.
solution: |
  The wind covers the ${{D}}\,\text{m}$ in ${{D}}/{{w:.1f}} \approx {{t:4}}\,\text{s}$, and that's all the time the rocket has to come down.

  On the small parachute alone it would take ${{H}}/{{v1}} \approx {{t1:4}}\,\text{s}$, which leaves ${{spare:3}}\,\text{s}$. Each meter under the big parachute instead of the small one costs an extra

  $$\frac{1}{ {{v2:.1f}} } - \frac{1}{ {{v1}} } \approx {{per:4}}\,\text{s}$$

  so the big one may open at ${{spare:3}}/{{per:4}} \approx {{hm:.0f}}\,\text{m}$ and no higher.

  Set beside the club's 150 m, that settles it. If it's above, set the altimeter there or a bit lower. If it's below, there's no setting that satisfies both, because even at 150 m the rocket would drift ${{low:.0f}}\,\text{m}$, and the answer is 0. You go home and come back on a calmer day.
```

## Build a controlled rocket

If the part of the course you liked best was control, there's a project that uses nearly all of it: a model rocket steered by its own motor. A small commercial motor sits in a two-axis [[engine-gimbal|gimbal]], so it can tilt in pitch and in yaw, and hobby servos do the tilting. Inside the body an [[inertial-measurement-unit|IMU]] measures the attitude, and a microcontroller reads it and tells the servos where to point the motor, running the attitude loop you designed in [thrust vector control](lesson:tvc-control). The drawing shows the rocket and its loop.

::figure[A thrust-vectored model rocket and its loop. The IMU measures the attitude, the microcontroller commands the servos, the servos tilt the motor, and the tilted thrust turns the rocket.]{src="figures/where-next-tvc-model.svg" alt="Left: a model rocket in section, not to scale, with a nose cone, a body tube, an IMU and a microcontroller inside, and at the tail a solid motor held in a two-axis gimbal and tilted by a servo. Right: a loop of four blocks. The IMU feeds the microcontroller, which sends a command to the servos and gimbal, whose tilted thrust changes the rocket's attitude, which the IMU measures. Notes mark noise at the IMU, delay in the loop and saturation at the gimbal limit; the plant is an inverted pendulum with a control effectiveness equal to F times l over I."}

Everything from that lesson carries over. Tilt the motor by a small angle $\delta$ and its thrust $F$ pushes sideways with a force of about $F\delta$, on a lever arm $l$ from the gimbal to the center of gravity. That's a torque $Fl\,\delta$, and dividing by the moment of inertia $I$ gives the angular acceleration. Add the aerodynamic moment and you have the pitch equation of that lesson,

$$\ddot\theta = \mu_c\,\delta + \mu_\alpha\,\alpha, \qquad \mu_c = \frac{F\,l}{I}$$

with $\theta$ the pitch and $\alpha$ the angle of attack. The control effectiveness $\mu_c$ is the angular acceleration per radian of gimbal. With the center of pressure ahead of the center of gravity, the usual case for a rocket without fins, $\mu_\alpha$ is positive and the plant is the same inverted pendulum: left alone, it falls over. The other troubles come along too. The gimbal saturates at its limit, the IMU is noisy, and there's a delay between a reading and the servos' answer to it.

Your own rocket will bring one trouble that the drawings leave out. It won't be perfectly balanced. The battery sits to one side, say, and the center of gravity ends up a small distance $e$ off the centerline.

:::think
With the motor pointing straight along the centerline, its thrust now misses the center of gravity by $e$ and turns the rocket. Leave the air out of it. At what small gimbal angle does the turning stop, if the gimbal is a distance $l$ below the center of gravity?

```formula
lhs: \delta
answer: e / l
vars: [F, I, e, l]
catch:
  - answer: F * e / I
    say: That's how fast it turns with the motor straight. What angle of the motor cancels it?
  - answer: F * e / l
    say: Compare two torques. The thrust is in both of them.
  - answer: l / e
    say: Upside down. A rocket that's better balanced should need less.
```

---

Pointing straight, the thrust makes a torque $Fe$ about the center of gravity. Tilted by $\delta$, it makes a torque $Fl\,\delta$, and we want that to cancel the first:

$$F\,l\,\delta = F\,e \qquad\Longrightarrow\qquad \delta = \frac{e}{l}$$

The thrust is gone. You can see why if you draw it: at that angle the thrust points straight through the center of gravity, and then it can't turn the rocket however hard it pushes. With $l = 0.4\,\text{m}$, an offset of 7 mm takes $0.007/0.4 = 0.0175\,\text{rad}$, which is 1°. If the gimbal only goes to 5°, a fifth of it has been spent before the wind has done anything.
:::

It's cheaper to move the battery than to let the gimbal do it, so balance the rocket on the bench first, sideways as well as lengthwise.

And don't start by flying it. Start in simulation ([the thrust-vector-control lab](lesson:lab-tvc-hopper)) and on the bench, with the motor replaced by a fan or by nothing at all, and fly only when the loop has become reliably uneventful.

Two more things shape the project. A solid motor can't be throttled, or stopped once it's lit, so the rocket can't hover or make a throttled landing like the test rocket of the control lessons. What you're building is attitude control, holding it pointed while the motor burns. And an actively controlled rocket may need extra review under your association's rules, while in some countries a detailed guidance design can fall under export-control law, so read up on both before publishing a design.

```problem
id: off-center
level: 3
params:
  F: {range: [14, 30], step: 1}
  l: {range: [0.32, 0.5], step: 0.02}
  I: {range: [0.03, 0.08], step: 0.005}
  dm: {choice: [5, 6, 7]}
  e: {range: [4, 14], step: 1}
  N: {range: [0.4, 1.2], step: 0.1}
  s: {range: [0.2, 0.35], step: 0.05}
derived:
  dr: dm * pi / 180
  reach: l * dr
  acc: F / I * (l * dr - e / 1000)
  full: F / I * l * dr
  gust: N * s
  emax: 1000 * (l * dr - N * s / F)
require: [emax > 6, emax < 40, acc > 2, abs(emax - e) > 1.5]
prompt: |
  You've built the steered model. The motor's thrust is $F$, the gimbal is a distance $l$ below the center of gravity, and it tilts by $\delta_\text{max}$ either way and no further. The rocket's moment of inertia is $I$. You balance it on a knife edge and find the center of gravity a distance $e$ to one side of the centerline.
steps:
  - ask: |
      The gimbal can turn the rocket faster one way than the other. What's the largest angular acceleration it can give toward the *weak* side? The angles are small and in radians, and there's no wind.
    lhs: \alpha
    answer: F * (l * dmax - e) / I
    vars: {F: [14, 30], l: [0.3, 0.5], dmax: [0.08, 0.13], e: [0.002, 0.015], I: [0.03, 0.08]}
    symbols:
      dmax: \delta_\text{max}
    catch:
      - {answer: F * (l * dmax + e) / I, say: "That's the strong side, where the offset helps."}
      - {answer: F * l * dmax / I, say: "That's a balanced rocket. What does the thrust do here when the motor points straight?"}
    hints:
      - Add up the torques about the center of gravity.
      - With the motor straight there's already a torque of $Fe$. On the weak side the gimbal has to beat that first.
    solution: |
      Full tilt gives a torque $Fl\,\delta_\text{max}$, and the offset gives $Fe$ the other way. What's left turns the rocket:

      $$\alpha = \frac{F\,(l\,\delta_\text{max} - e)}{I}$$
  - ask: |
      The numbers are $F = {{F}}\,\text{N}$, $l = {{l}}\,\text{m}$, $I = {{I}}\,\text{kg·m}^2$, $\delta_\text{max} = {{dm}}°$ and $e = {{e}}\,\text{mm}$. How much is that?
    answer: acc
    unit: rad/s²
    tolerance: 0.03
    hints:
      - Degrees to radians, and millimeters to meters.
    solution: |
      The limit is ${{dm}}° = {{dr}}\,\text{rad}$, so

      $$\alpha = \frac{ {{F}} \times ({{l}} \times {{dr}} - {{e}}\times10^{-3})}{ {{I}} } \approx {{acc:3}}\,\text{rad/s}^2$$

      A balanced rocket would get ${{full:3}}$ on both sides.
  - ask: |
      Now the wind. The worst gust you mean to fly in pushes sideways on the rocket with ${{N:.1f}}\,\text{N}$, at a point ${{s}}\,\text{m}$ above the center of gravity, and it may come from the bad side. If the gimbal has to be able to hold the rocket against that, how far off-center may the center of gravity be?
    answer: emax
    unit: mm
    tolerance: 0.04
    hints:
      - To hold it, the torques have to add up to zero with the gimbal at its limit.
      - Three torques, and the moment of inertia isn't in any of them.
    solution: |
      Holding means that nothing turns, so $I$ drops out. At the limit, full tilt just balances the gust and the offset together:

      $$F\,l\,\delta_\text{max} = N s + F e \qquad\Longrightarrow\qquad e = l\,\delta_\text{max} - \frac{Ns}{F}$$

      $$e = {{l}} \times {{dr}} - \frac{ {{N:.1f}} \times {{s}} }{ {{F}} } \approx {{emax:3}}\times10^{-3}\,\text{m}$$

      which is ${{emax:3}}\,\text{mm}$, and yours is at ${{e}}$. This is only enough to hold on. To bring the rocket back you need something left over, so you'd want the center of gravity a good deal closer in than the limit.
```

```problem
id: first-project
type: self
level: 1
prompt: |
  Choose your first hands-on project after this course: a certification flight, a thrust-vectored model, a simulation study or something else. In a few sentences, say what you want to learn from it, what you'll need, and what could go wrong.
rubric:
  - Names a specific, achievable project and what it would teach
  - Lists concrete needs (association membership, certified motors, a club launch site, tools, parts)
  - Identifies the main hazards or failure modes and how the safety code or a bench test addresses them
solution: |
  Here's one good answer: "I'll join my national association and earn Level 1. What I want to learn is how real rockets fail: stability, recovery, motor retention. I'll need a kit or a design of my own in OpenRocket, a certified H motor, and a club launch with airspace permission. The failures I think are likeliest are the recovery deploying at the wrong moment and an unstable flight from a mistake in the CG and CP. So I'll check the stability margin in OpenRocket, ground-test the ejection, and follow the safety code on distances and wind."
```

## Books and tools

Each part of this course is the first chapter of a bigger subject with a classic textbook of its own. These are the ones I'd read next.

| Subject | Read next |
|:--|:--|
| Propulsion | Sutton & Biblarz, *Rocket Propulsion Elements* |
| Orbits | Curtis, *Orbital Mechanics for Engineering Students*; or Bate, Mueller & White, *Fundamentals of Astrodynamics* (inexpensive and classic) |
| Control | Åström & Murray, *Feedback Systems* (free online from the authors) |
| Electronics | Horowitz & Hill, *The Art of Electronics* |
| Aerodynamics | Anderson, *Fundamentals of Aerodynamics* (or his gentler *Introduction to Flight*) |

Reading only gets you so far, and there are tools for trying things out. OpenRocket is a free simulator for model and high-power rockets: draw the rocket, choose a motor, and it gives you the [[static-margin|stability margin]], the altitude and the descent on the recovery system. Use it for every rocket you fly. RocketPy is a Python library for detailed trajectory simulation, with wind, parachutes and [[monte-carlo-method|Monte Carlo]] dispersion, which flies the rocket many times with the uncertain inputs varied to show where it might land. GMAT, NASA's open-source General Mission Analysis Tool, is used for real orbit and mission design.

And Kerbal Space Program is a game, with a planet much smaller than the Earth, so don't carry its numbers over. But it builds an intuition for $\Delta v$, staging, rendezvous and the [[oberth-effect|Oberth effect]] that I don't think a textbook alone gives you, because in the game you meet each of them by getting it wrong.

```problem
id: next-book
type: self
level: 2
prompt: |
  Which part of this course do you most want to go deeper in? Name the book or tool you'd start with, and one question from the course that you couldn't fully answer and hope it will.
rubric:
  - Names a subject and a matching book or tool from the lesson (or a defensible alternative)
  - States a specific open question rooted in a lesson of the course
  - Describes a way to practice, not just read (problems, simulation, a project)
solution: |
  For example: "Orbits, starting with Curtis. The [Lambert lesson](lesson:lamberts-porkchop) only outlined how to find the orbit that joins two planets on two given dates, and I want to follow the whole derivation and write the solver myself. I'll work the chapter problems, then reproduce an Earth–Mars porkchop plot and check a few points of it in GMAT."
```

```problem
id: course-reflection
type: self
level: 3
prompt: |
  Look back at the vehicle you designed for the 25 t. Which assumption in it would you now most like to replace with something real, how much could it change the vehicle, and which book or tool from this lesson (or which part of the course) would you use to do it?
rubric:
  - Identifies a specific simplification in their own vehicle (tank-mass factor, average Isp, the losses inside the 9.75 km/s, rod inertia, no aerodynamics in the TVC check)
  - Says how it would move the result (up or down, a little or a lot), from the workbook or from an estimate
  - Names a concrete way to improve it (a trajectory simulation in RocketPy for losses, Sutton for engine performance, a structural analysis of buckling, a control model with $\mu_\alpha$ at Max-Q)
solution: |
  For example: "The 9.75 km/s including losses is a guess for my vehicle. Its gravity and drag losses really depend on its thrust-to-weight and its size. If they're 200 m/s worse than I assumed, that's a fifth of my margin gone, or almost 3 t of the payload it could carry. I'd simulate the ascent in RocketPy, or reuse the course's ascent lab with my own masses and thrust, and replace the budget figure with the losses I compute. That would also give me the Max-Q condition I need for a real check of TVC authority."
```

:::recap
- Fly first: join a national rocketry association, follow its safety code and the local aviation rules, and earn certification levels one witnessed flight at a time. Each motor letter doubles the total impulse.
- Use certified commercial motors only. Never mix, make or modify propellants.
- A thrust-vectored model rocket is an excellent control project. A center of gravity a distance $e$ off the centerline takes a steady gimbal angle of $e/l$ to hold, so balance the rocket first. Work on the bench and in simulation first, and check the association's rules for active control.
- Next books: Sutton (propulsion), Curtis or Bate, Mueller and White (orbits), Åström and Murray (feedback), Horowitz and Hill (electronics), Anderson (aerodynamics). Tools: OpenRocket, RocketPy, GMAT, Kerbal Space Program.
:::
