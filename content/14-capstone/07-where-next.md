---
id: where-next
title: Where to Go from Here
summary: Real hardware, the organizations that fly it and the books worth owning, and how to carry on safely and
  within the law.
minutes: 20
prereqs:
  - capstone-design
objectives:
  - Choose a first hands-on project that matches your goals
  - Describe the certification path and safety codes of hobby rocketry
  - Pick the next textbook or tool for each subject in this course
terms:
  - high-power-rocketry
  - range-safety
notes: "Short. Amateur path: certified commercial motors via the national associations (NAR/Tripoli in the US,
  UKRA, CAR…) with L1–L3, safety codes and local aviation rules; do NOT mix or make propellants. Thrust-vectored
  model rockets as a control project. Books by subject; tools OpenRocket, RocketPy, GMAT, KSP. Four self-graded
  reflection prompts, no numeric problems (by design). The motor-class figure uses the impulse ranges already in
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

## Build a controlled rocket

If the part of the course you liked best was control, there's a project that uses nearly all of it: a model rocket steered by its own motor. A small commercial motor sits in a two-axis [[engine-gimbal|gimbal]], so it can tilt in pitch and in yaw, and hobby servos do the tilting. Inside the body an [[inertial-measurement-unit|IMU]] measures the attitude, and a microcontroller reads it and tells the servos where to point the motor, running the attitude loop you designed in [thrust vector control](lesson:tvc-control). The drawing shows the rocket and its loop.

::figure[A thrust-vectored model rocket and its loop. The IMU measures the attitude, the microcontroller commands the servos, the servos tilt the motor, and the tilted thrust turns the rocket.]{src="figures/where-next-tvc-model.svg" alt="Left: a model rocket in section, not to scale, with a nose cone, a body tube, an IMU and a microcontroller inside, and at the tail a solid motor held in a two-axis gimbal and tilted by a servo. Right: a loop of four blocks. The IMU feeds the microcontroller, which sends a command to the servos and gimbal, whose tilted thrust changes the rocket's attitude, which the IMU measures. Notes mark noise at the IMU, delay in the loop and saturation at the gimbal limit; the plant is an inverted pendulum with a control effectiveness equal to F times l over I."}

Everything from that lesson carries over. Tilt the motor by a small angle $\delta$ and its thrust $F$ pushes sideways with a force of about $F\delta$, on a lever arm $l$ from the gimbal to the center of gravity. That's a torque $Fl\,\delta$, and dividing by the moment of inertia $I$ gives the angular acceleration. Add the aerodynamic moment and you have the pitch equation of that lesson,

$$\ddot\theta = \mu_c\,\delta + \mu_\alpha\,\alpha, \qquad \mu_c = \frac{F\,l}{I}$$

with $\theta$ the pitch and $\alpha$ the angle of attack. The control effectiveness $\mu_c$ is the angular acceleration per radian of gimbal. With the center of pressure ahead of the center of gravity, the usual case for a rocket without fins, $\mu_\alpha$ is positive and the plant is the same inverted pendulum: left alone, it falls over. The other troubles come along too. The gimbal saturates at its limit, the IMU is noisy, and there's a delay between a reading and the servos' answer to it.

So don't start by flying it. Start in simulation ([the thrust-vector-control lab](lesson:lab-tvc-hopper)) and on the bench, with the motor replaced by a fan or by nothing at all, and fly only when the loop has become reliably uneventful.

Two more things shape the project. A solid motor can't be throttled, or stopped once it's lit, so the rocket can't hover or make a throttled landing like the test rocket of the control lessons. What you're building is attitude control, holding it pointed while the motor burns. And an actively controlled rocket may need extra review under your association's rules, while in some countries a detailed guidance design can fall under export-control law, so read up on both before publishing a design.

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
  Look back at your capstone vehicle. Which assumption in it would you now most like to replace with something real, and which part of the course (or which book or tool from this lesson) would you use to do it?
rubric:
  - Identifies a specific simplification (tank-mass factor, average Isp, 9.4 km/s losses, rod inertia, no aerodynamics in the TVC check)
  - Explains why it matters to the result
  - Names a concrete way to improve it (a trajectory simulation in RocketPy for losses, Sutton for engine performance, a structural analysis of buckling, a control model with $\mu_\alpha$ at Max-Q)
solution: |
  For example: "The 9.4 km/s including losses is a guess for my vehicle. Its gravity and drag losses really depend on its thrust-to-weight and its size. I'd simulate the ascent in RocketPy, or reuse the course's ascent lab with my own masses and thrust, and replace the budget figure with the losses I compute. That would also give me the Max-Q condition I need for a real check of TVC authority."
```

:::recap
- Fly first: join a national rocketry association, follow its safety code and the local aviation rules, and earn certification levels one witnessed flight at a time. Each motor letter doubles the total impulse.
- Use certified commercial motors only. Never mix, make or modify propellants.
- A thrust-vectored model rocket is an excellent control project: work on the bench and in simulation first, and check the association's rules for active control.
- Next books: Sutton (propulsion), Curtis or Bate, Mueller and White (orbits), Åström and Murray (feedback), Horowitz and Hill (electronics), Anderson (aerodynamics). Tools: OpenRocket, RocketPy, GMAT, Kerbal Space Program.
:::
