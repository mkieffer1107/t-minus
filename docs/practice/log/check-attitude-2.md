# check-attitude-2

Lessons: `eulers-equations`, `rocket-6dof`, `attitude-actuators`. All three were solved blind with `--n 2` before any lesson file or the author's log was opened, then read. After the changes each has 0 errors and 0 warnings, `try.ts` has nothing to fix, voice 0 flags, spelling clean, and `arith.ts` clean on the new numeric problems.

## Blind results

| Lesson | Agreed | Differed |
|:--|:--:|:--:|
| eulers-equations | 23 | 0 |
| rocket-6dof | 16 | 0 |
| attitude-actuators | 25 | 0 |

No answer key was wrong. (Written problems aren't in the count.) After the edits `lopsided-cargo/3` has new masses, and its two new answers agree with mine scaled to them.

## eulers-equations

- `leaky-valve` (written): the rubric and solution said a leak makes |L| change steadily. That's wrong. The valve turns with the tumbling satellite. I integrated a 0.01 N·m leak fixed in the body: about axis 1, |L| climbs from 18.0 to 27 N·m·s in 25 minutes, but about axis 2 or 3 it only wanders up and down by a few percent. Both now say that |L| changes from reading to reading, and needn't change steadily.
- Same solution: "every couple of minutes" is now "a little under three minutes" (162 s in the integration). The table's three rows match the integration.
- `bearing-load`: axis 3 "tilted toward its axis 1" makes ω₁ negative, and the worked line has it positive. The prompt now says that the shaft is off axis 3 toward axis 1. The answer is unchanged.
- `read-the-wobble/4`: 0° in 48%.

## rocket-6dof

- `fastest-safe-climb`: a reader who adds the wind to the airspeed gets about 4% less, outside the 3% tolerance. The prompt now says to take the dynamic pressure from the climb speed alone, as `trim-gimbal` does.
- `lopsided-cargo`: the touchdown mass could be less than the dry rocket (1,200 kg, AUTHORING §9) plus its cargo. It's now the dry mass, the cargo and 20 to 100 kg of propellant. Also, legs that can take only 0.6° of lean aren't believable, so that angle is now the cargo's share of what the legs can stand.
- `test-it-in-hover`: a dangling "Let go from rest" in the solution, reworded.
- Signs: `where-is-the-cp` negative in about half.

## attitude-actuators

- `finish-the-wheel`: the solution said the satellite's moment is "tens of thousands of times" the rotor's. It can be as little as about 7,000. Now "many thousands".
- `a-slow-leak`: the author's 600 to 750 m/s for seeping gas was from memory. The course's cold gas thruster has about 70 s, or 690 m/s, so it's sound.
- Signs: `which-wheel` negative in 47%. `flying-blind` is 0 in 31%, so the shortcuts fail in most variants.

## Doubts

- Glossary links in the text show formulas that some stops ask for. The link to Euler's equations in the introduction of `eulers-equations` is one: its entry has the first line of the three. The links are older than the stops, and this affects the whole course, so I left it.
- `roll-budget` says the test rocket's turbine exhaust causes its roll. I found nothing in the course that says how its engine is fed, so nothing contradicts it.
- `strongest-crosswind`: adding the wind to the airspeed isn't always within tolerance, but the prompt gives the dynamic pressure, so I left it.
- Stated minutes are 5 above `minutes.ts` in all three. Left as they are.
