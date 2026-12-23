---
id: how-this-works
title: How T-Minus Works
summary: How lessons, practice, reviews and the target date fit together, with one example of each kind of problem.
minutes: 50
prereqs: []
objectives:
  - Explain why the course asks for an answer before it gives one
  - Enter numeric, symbolic and self-graded answers
  - Work out what a practice scored and when a lesson comes back for review
practice:
  - last-two-problems
  - burn-then-coast
  - two-ways-to-spend-an-hour
  - reviews-on-one-day
terms:
  - retrieval-practice
  - spaced-repetition
  - mastery-learning
  - knowledge-graph
notes: Orientation. Written by the platform author. Keep in step with the app's actual behavior (src/core/engine).
---

You've probably had this happen. You follow a derivation line by line, every step makes sense, and you close the book satisfied. The next morning you sit down with a blank sheet to do it yourself and can't get past the second line.

Nothing went wrong with your reading. Following an argument and producing one are two different skills, and reading only trains the first. The trouble is that it's the second one you need, every time you actually want the result. Most textbooks quietly assume that a page you've read is a page you've learned, and I think most readers know from experience that it isn't so.

So this course assumes the opposite. Nothing counts until you've used it, and then used it again a few days later, after you've had time to forget it. The rest of this page is how the course arranges that. Along the way you'll meet one of each kind of problem, so that the answer boxes are familiar before the physics starts.

## Read, stop, think

A lesson is a few short sections. The first time through you don't get them all at once: you read one, press **Continue**, and the next one opens. That's there to make you stop at the end of an idea, because on a long page it's very easy to scroll straight past the place where you should have paused.

Three things will interrupt the text as you go. The first is a dotted underline, which marks a glossary term, like [[retrieval-practice|retrieval practice]]. Hover over one, or tap it, and you get a one-line definition, with a link to the full entry if you want more. Every law, theorem and named equation in the course has an entry, so when a later lesson mentions one in passing you can always see what it says without leaving the page.

The second is a stop-and-think box, which asks you something before the text answers it. Here's one, and it happens to be about why the boxes exist.

:::think
Say you're about to study a derivation and you want to still have it a week from now. Which is the better use of your time: reading it twice, carefully, or reading it once and then trying to reproduce the main step on a blank page, even if you get stuck?

---

Trying to reproduce it, and by a wide margin. This is one of the best-replicated results in the study of learning: pulling something out of memory strengthens it much more than reading it again does. The odd part is that an attempt that fails still helps. It shows you exactly where the gap is, just before the answer arrives to fill it.

That's why the course asks first and explains afterward. But the boxes only work if you take them seriously. Pause, commit to an answer (the **Write my answer first** button gives you somewhere to put it), and only then reveal.
:::

Some of these boxes ask you to derive something, and those are headed **Work it out**. You'll meet them where the next step of a derivation is one you could do yourself in a minute or two with a pencil, and on a first reading the section waits there until you've found the step or asked to see it. Your answer goes into a field that sets it the way you'd write it on paper: type `/` to make a fraction and `^` to make an exponent, and use the right arrow to step out of either one. The keys under the field have the symbols. You can check as often as you like and nothing is scored. Here's one from school physics to try it on.

:::think
A small rocket runs out of propellant while it's going straight up at speed $v$. Leave the air out of it. How much higher does it climb before it stops and starts to fall?

```formula
lhs: h
answer: v^2 / (2 * g)
vars: [v, g]
catch:
  - answer: v^2 / g
    say: That's twice too much. The rocket is slowing down all the way up, so what's its average speed?
  - answer: v / g
    say: That's how long it takes to stop. Check the units, because you want a length.
```

---

Gravity takes $g$ off the speed every second, so the rocket comes to a stop after a time $v/g$. On the way its speed falls steadily from $v$ to zero, which makes the average $v/2$, and the height is the average speed times the time:

$$h = \frac{v}{2} \times \frac{v}{g} = \frac{v^2}{2g}$$

If the engine quits at $100\,\text{m/s}$, that's another $510\,\text{m}$ of climb. Double the speed and it's four times as much. (In real air it would be a good deal less, and there's a problem about that in the practice.)
:::

The third is a quick check: a single problem placed right after an idea, which tells you at once whether the idea landed. It doesn't count toward mastering the lesson. Try the one below, and while you're there, notice that the answer box is also a calculator.

```problem
id: weight-expression
level: 1
quick: true
params:
  m: {range: [12, 95], step: 1}
derived:
  w: m * 9.81
prompt: |
  What is the weight, in newtons, of a mass of ${{m}}\,\text{kg}$ at Earth's surface? Take $g = 9.81\,\text{m/s}^2$.

  *You can type the number, or you can type the calculation itself and let the box work it out (for a 2 kg mass, `2*9.81` would do).*
answer: w
unit: N
solution: |
  Weight is mass times $g$, so $W = mg = {{m}} \times 9.81 = {{w}}\,\text{N}$.

  A numeric box takes expressions, not only numbers. You can use `+ - * / ^`, parentheses, `sqrt()`, `ln()`, `exp()`, `sin()`, `pi`, and scientific notation such as `3.2e5`. The line under the box shows how your input was read, so you can see what the app thinks you typed. Anything within about 2% of the answer is accepted, which means you can round the intermediate steps the way you normally would.
```

```problem
id: why-answer-first
type: self
level: 1
prompt: |
  The third kind of question has no single right answer, so you grade yourself against a model answer and a short checklist.

  In two or three sentences, explain why this course asks questions *before* it explains the answer.
rubric:
  - Recalling or generating an answer strengthens memory more than re-reading
  - Even a wrong attempt helps, because it exposes the gap the explanation then fills
solution: |
  Pulling an answer out of memory, or working one out, strengthens that memory far more than reading does. Even an attempt that fails is useful, because it shows you exactly what you don't yet know, and then the explanation that follows has something to attach to.
```

```problem
id: burn-then-coast
level: 2
params:
  a: {range: [30, 50], step: 2}
  T: {range: [1.4, 2.2], step: 0.1}
  p: {range: [22, 42], step: 1}
derived:
  v: a * T
  hb: a * T^2 / 2
  hc: v^2 / (2 * 9.81)
  h: hb + hc
  rec: round(h * (1 - p / 100))
  gone: h - rec
  lost: 100 * gone / h
require: v <= 90
prompt: |
  You're about to fly a small rocket straight up and you'd like to know how high to look for it. Its engine gives it a steady upward acceleration $a$ from the pad (that's what is left after gravity) for a time $T$, and then the propellant is gone. Leave the air out of it for now.
steps:
  - ask: |
      Write the height above the pad at the top of the flight.
    lhs: h
    answer: a * T^2 / 2 + (a * T)^2 / (2 * g)
    vars: {a: [10, 60], T: [1, 4], g: [5, 15]}
    catch:
      - {answer: a^2 * T^2 / (2 * g), say: "That's the coast. How high was the rocket when its engine quit?"}
      - {answer: a * T^2 / 2, say: "That's where the engine quits. How fast is the rocket going then?"}
    hints:
      - The flight has two stretches, with a different acceleration in each. What does the first one hand over to the second?
      - You worked out how far something coasts upward in the section on reading.
    solution: |
      There are two stretches. While the engine runs, the rocket climbs $\tfrac12 aT^2$ and reaches a speed $v = aT$. Then it coasts, and we know how far a rocket coasts from a speed $v$: another $v^2/2g$. Add the two:

      $$h = \frac{aT^2}{2} + \frac{(aT)^2}{2g}$$
  - ask: |
      The engine gives $a = {{a}}\,\text{m/s}^2$ for $T = {{T}}\,\text{s}$. How high does the rocket go? Take $g = 9.81\,\text{m/s}^2$.
    answer: h
    unit: m
    solution: |
      The engine quits at ${{hb}}\,\text{m}$, with the rocket doing ${{a}} \times {{T}} = {{v}}\,\text{m/s}$. The coast adds

      $$\frac{ {{v}}^2 }{2 \times 9.81} \approx {{hc}}\,\text{m}$$

      which makes about ${{h}}\,\text{m}$ in all. Most of the climb comes after the engine has stopped.
  - ask: |
      You fly it, and the altimeter aboard says ${{rec}}\,\text{m}$ at the top. What percentage of the height you calculated did the air take?
    answer: lost
    unit: "%"
    abs: 1
    solution: |
      The rocket came up about ${{gone:3}}\,\text{m}$ short of the calculation. As a share of the calculated height that's

      $$\frac{ {{h}} - {{rec}} }{ {{h}} } \approx {{lost:3}}\,\%$$

      A small, light rocket loses that much easily. A big one loses far less, because it has much more mass behind each square meter of its nose.
```

```problem
id: two-ways-to-spend-an-hour
type: self
level: 2
prompt: |
  This is the third kind of question. It has no single right answer, so you write yours and then grade it yourself, against a model answer and a short checklist.

  Two people each have an hour for the same derivation. One reads it four times, slowly. The other reads it once, puts it away, and spends the rest of the hour trying to write it out from memory, getting stuck twice and looking up the missing step each time. Both are asked to reproduce it that same evening, and again two weeks later.

  Predict how the two compare on each of the two tests, and say why. Then say what the first person could do the next morning, in five minutes, that would help more than reading it a fifth time.
rubric:
  - Two weeks later the second person does clearly better, because recalling something strengthens the memory more than reading it again
  - That same evening the two may be close, or the reader may even be ahead, so doing well right after studying is a poor guide to what will last
  - Next morning, write the derivation (or its main step) from memory first, and only then look
solution: |
  Two weeks later I'd bet on the second person, and not by a little. They've already pulled the derivation out of memory several times, and each time makes the next one easier. Getting stuck didn't spoil it, because it showed them which two steps they didn't have, and then they went and got them.

  That evening is a different matter. Four readings leave everything fresh, and the reader may do as well or even slightly better. That's what happened when psychologists tried this on students with short texts: five minutes afterward the rereaders were a little ahead, and a week later they were well behind. So feeling sure of something right after reading it tells you very little.

  Next morning the reader should take a blank page and try to get the main step down before opening the book. Five minutes is enough to find out where it breaks.
```

## Practice until it sticks

Getting to the end of the reading doesn't finish a lesson. Every lesson closes with a short **practice**: usually seven problems, drawn from all of its sections. The first is often half done already and you finish it. After that you get less and less help, and the later ones only describe a situation and ask what you'd want to know about it, without saying how to go about it, because at work nobody will tell you that either. The numbers are different every time you see a problem, so there's no point memorizing an answer. The only thing you can carry from one attempt to the next is the method, which is the thing we wanted you to carry.

You get two tries at each problem, and the credit goes like this.

| What happened | Credit |
|:--|:--:|
| Right on the first try | 1 |
| Right on the second try | ½ |
| Missed twice, or asked for the solution | 0 |

Some problems come in steps. Usually you derive a result first, then put numbers into it, then use it to decide something. Each step has its own two tries and counts for an equal share of the problem, and if you miss one you're shown how it goes, so the next step always starts from the right result.

If the app can't read what you typed, because of a slip of the finger or a stray unit, that never costs you a try. And once a problem is done, a fully worked solution is there to read whether you got it right or not.

Score **80%** on the problems as you first meet them and the lesson is mastered. The idea that you don't move on until you've shown you can do the thing has a name, [[mastery-learning|mastery learning]], and what it buys us is practical. A later lesson can lean on an earlier one without re-teaching it, because you didn't just read the earlier one, you showed that you can do it.

The practice bends a little to how you're doing. Miss a problem, or need your second try for it, and it comes back a couple of problems later with new numbers, for a second look. Those repeats are there to teach, and they don't count toward the score either way. And if you get the first three right on the first try, the practice skips any warm-up problems that are left (though it never goes below four problems in all) and goes on to the harder ones.

What if you score under 80%? Nothing is taken away. The lesson rests while you do a couple of other things (or for eight hours, if that comes first), and then it comes back with new numbers. I've made it wait on purpose. Try again straight away and you'd mostly be testing your short-term memory of the last ten minutes, but a retry after a break can only go well if you learned the method.

It works the other way too. If you already know a topic, you can skip the reading with **Test out** at the top of the lesson, and if you pass the practice the lesson is mastered. With a physics degree you should expect to do exactly that for most of the mechanics refresher, which is meant to be tested out of.

There are three kinds of answer: a number, an expression in symbols, or a few sentences that you grade yourself. You've used the box for numbers and the field for symbols. Here's the field once more, this time in a problem, and the third kind is waiting in this lesson's practice, along with a problem on the scoring itself.

```problem
id: kinetic-energy-expression
type: expression
level: 1
quick: true
vars: {m: [1, 50], v: [1, 80]}
lhs: E_k
catch:
  - answer: m * v^2
    say: The units are right, so what's missing is a plain number.
  - answer: 0.5 * m * v
    say: Check the units. A mass times a speed is a momentum.
prompt: |
  Some answers are formulas, not numbers. Write the kinetic energy of a mass $m$ moving at speed $v$.

  *The app checks a formula by trying it on random values of the symbols, so any form that's equivalent to the answer is accepted.*
answer: 0.5 * m * v^2
answerTex: \tfrac12 m v^2
solution: |
  $E_k = \tfrac12 m v^2$. You could put the ½ in front, write it as $\frac{m v^2}{2}$, or use any other form that comes to the same thing.
```

```problem
id: practice-score
level: 1
params:
  n: {choice: [5, 6, 7]}
  first: {int: [2, 5]}
  second: {int: [0, 2]}
require: first + second <= n
derived:
  score: 100 * (first + 0.5 * second) / n
  missed: n - first - second
prompt: |
  A practice has ${{n}}$ problems. You get ${{first}}$ right on the first try, ${{second}}$ right on the second try, and miss any that are left. What is your score, in percent?
answer: score
unit: "%"
abs: 0.6
solution: |
  Each first-try answer is worth 1, each second-try answer is worth ½ and each miss is worth 0. Add up the credit and divide by the number of problems:

  $$\text{score} = \frac{ {{first}} \times 1 + {{second}} \times \tfrac12 + {{missed}} \times 0 }{ {{n}} } = {{score:3}}\,\%$$

  Compare that with the 80% that mastery needs.
```

```problem
id: last-two-problems
level: 1
params:
  f: {int: [1, 4]}
  s: {int: [1, 4]}
derived:
  m: 5 - f - s
  credit: f + 0.5 * s
  total: credit + 2
  best: 100 * total / 7
require: [f + s <= 5, credit >= 2.5]
prompt: |
  This one is half done, and you finish it.

  You're five problems into a practice of seven. You got ${{f}}$ of them right on the first try and ${{s}}$ on the second, and you missed ${{m}}$. Can you still master the lesson today?

  **First,** count the credit you have so far:

  $$ {{f}} \times 1 + {{s}} \times \tfrac12 + {{m}} \times 0 = {{credit}}$$

  **Second,** the score is the credit from all seven problems, divided by 7. Two of the seven are still to come.

  **Third,** find the best score you could still finish with, in percent, and hold it against what mastery needs.
answer: best
unit: "%"
abs: 0.6
hints:
  - What's the most credit that two problems can bring?
solution: |
  The most the last two can bring is a credit of 1 each. So the best you can finish with is

  $$\frac{ {{credit}} + 2 }{7} \approx {{best:3}}\,\%$$

  Mastery needs 80%, which is 5.6 credits out of 7, so you have to have at least 3.6 after five problems. Credit comes in halves here, so that means 4, and you have ${{credit}}$. If it's out of reach, finish anyway. The two that are left will still teach you something, and the lesson comes back with new numbers after a rest.
```

```problem
id: read-the-record
level: 2
params:
  a: {int: [3, 6]}
  b: {int: [0, 3]}
  p: {int: [1, 4]}
  q: {int: [0, 3]}
derived:
  x: 6 - a - b
  z: 4 - p - q
  part: (p + 0.5 * q) / 4
  credit: a + 0.5 * b + part
  score: 100 * credit / 7
  margin: score - 80
  r: min(4, b + x + if(part < 1, 1, 0))
require: [a + b <= 6, p + q <= 4, x <= 2, r >= 1, abs(margin) > 1.5]
prompt: |
  Here's the record of somebody's practice. It had seven problems, and one of the seven came in four steps.

  | What happened | How many |
  |:--|:--:|
  | Right on the first try | {{a}} |
  | Right on the second try | {{b}} |
  | Missed | {{x}} |
  | The one in four steps: {{p}} right on the first try, {{q}} on the second, {{z}} missed | 1 |
  | Repeats that the practice put in, with new numbers, all of them right | {{r}} |

  Does the lesson count as mastered, or does it have to rest? Answer with the number of percentage points by which the score is above what's needed, and make it negative if it falls short.
answer: margin
unit: points
abs: 0.7
hints:
  - Which rows of the table count toward the score?
  - The problem in steps is worth one credit in all, a quarter for each step.
solution: |
  Start with what counts. The repeats are there to teach and don't enter the score either way, so there are seven problems to add up.

  The one in steps is worth 1 at most, shared equally among its four steps:

  $$\frac{ {{p}} \times 1 + {{q}} \times \tfrac12 }{4} = {{part}}$$

  With the other six,

  $$ {{a}} \times 1 + {{b}} \times \tfrac12 + {{part}} = {{credit}}$$

  Out of 7 that's a score of about ${{score:.1f}}\,\%$, which is ${{margin:.1f}}$ points from the 80% line. Above the line the lesson is mastered. Below it, the lesson rests until two other things are done or eight hours have passed.
```

## Reviews

Suppose you master a lesson today. Will you still have it in three weeks? Not necessarily. Memory fades, and it fades fastest in the first days after you've learned something.

The remedy is called [[spaced-repetition|spaced repetition]], and the idea is to review each thing at about the time you were going to forget it. The useful fact is that every successful review makes the memory last longer than it did before. So the gaps can grow: about a day at first, then three days, then a week, then a couple of weeks and more. The figure draws the first month of such a schedule to scale, and you can see how quickly the reviews thin out: four short ones are enough to carry a lesson through nearly a month.

::figure[The reviews after a lesson is mastered, on a time axis drawn to scale. Each gap is longer than the one before, so the reviews thin out quickly.]{src="figures/how-this-works-review-intervals.svg" alt="A timeline of the first month after a lesson is mastered. Four reviews follow, separated by intervals of 1 day, 3 days, 7 days and 16 days, so each gap is longer than the one before."}

In this course a review is small: one fresh problem from a lesson you've mastered. Get it right and that lesson's next review comes after a longer gap than the last one did. Get it wrong and the next one comes sooner. The **Review** page lists whatever is due today.

That would still add up to a lot of reviewing if every lesson had to be reviewed on its own, and it doesn't, because the lessons depend on one another. They form a [[knowledge-graph|knowledge graph]], in which each lesson lists the lessons it builds on. Think about what a problem in an advanced lesson asks of you. You can't solve it without also using the lessons underneath, so when you do solve it, the course gives those lessons partial review credit and pushes their own reviews back. If you keep working on new material, a good part of your reviewing gets done along the way, and you'll have fewer old lessons to go back over than you'd expect.

:::key[What is counted]
Progress is counted in lessons mastered and in hours of material completed, where each lesson's length is the time its reading and practice are expected to take. When every core lesson of a part has been mastered, the part ends with a **part review**: a mixed quiz with one problem from each lesson (from twelve of them, picked at random, if the part has more than twelve), whose misses go straight into your reviews.
:::

```problem
id: review-day
level: 2
params:
  k: {choice: [2, 3, 4]}
derived:
  day: if(k == 2, 4, if(k == 3, 11, 27))
prompt: |
  Suppose review intervals grow as 1 day, then 3 days, then 7 days, then 16 days, each counted from the previous review. You master a lesson on day 0 and do every review on the day it comes due. On which day do you do review number ${{k}}$?
answer: day
unit: day
abs: 0.5
hint: Each interval starts on the day of the review before it, so you have to add the intervals up.
solution: |
  Each interval is counted from the review before it, so we add them up as we go. The first review is on day $1$, the second on day $1 + 3 = 4$, the third on day $4 + 7 = 11$, and the fourth on day $11 + 16 = 27$.

  Review number ${{k}}$ is on day ${{day}}$. So four short reviews carry a lesson through nearly a month, and the interval after that is longer still.
```

```problem
id: reviews-on-one-day
level: 3
params:
  L: {choice: [2, 3]}
  d: {choice: [9, 10, 18, 22, 25, 40]}
  t: {int: [3, 6]}
derived:
  d1: d - 1
  n: 1 + if(d >= 5, 1, 0) + if(d >= 12, 1, 0) + if(d >= 28, 1, 0)
  count: n * L
  total: count * t
prompt: |
  You're going to master ${{L}}$ new lessons every day for the next seven weeks, starting on day 1. Each lesson comes up for review 1 day after you master it, then 3 days after that review, then 7 days after that one, then 16. The gap that follows is longer than a month. You do every review on the day it's due, and each takes you about ${{t}}$ minutes.

  You want to know whether the reviews will end up crowding out the new lessons. How many minutes of reviewing will there be on day ${{d}}$? (Leave out the credit that new lessons give to old ones, which makes it less.)
answer: total
unit: min
abs: 0.5
hints:
  - Work backward from that day. The lessons that are due then were mastered on which earlier days?
  - Count each gap from the day the lesson was mastered, and leave out any day before day 1.
solution: |
  Turn the question around: which lessons fall due on day ${{d}}$? The gaps add up, so a lesson is reviewed 1, 4, 11 and 27 days after the day it was mastered. So the lessons due today were mastered 1, 4, 11 or 27 days ago, as long as that isn't before day 1, which was ${{d1}}$ days ago.

  Of those four, ${{n}}$ fit, and ${{L}}$ lessons were mastered on each of those days:

  $$ {{n}} \times {{L}} \times {{t}} = {{total}}\,\text{min}$$

  Notice how slowly this grows. The first review adds its share on day 2, the second on day 5, the third on day 12 and the fourth on day 28, and after that nothing is added for five weeks. The reviews don't crowd out the new lessons, because the gaps widen.
```

## Finding your way around

That's how the course teaches. The rest is where things are in the app.

**Home** is a picture: the Earth filling the window, a spacecraft drawn in ink in front of it, the name, and two buttons. One of the buttons takes you to the next thing to do, which is the reviews if any are due and otherwise the next lesson. The other opens **Contents**, which lists every part and every lesson, each marked with how far you've gotten, and tells you how you stand against your target date.

**Map** shows the same lessons as a graph: every lesson is a mark, and lines run up from it to the lessons that build on it. You don't have to go in order. Any lesson that's unlocked is yours to take, and I'd encourage you to move between parts now and then, because it keeps the material fresh.

**Practice** makes up a mixed session of ten questions from everything you've read so far, mastered or not. Most are problems with new numbers, and a few are multiple-choice questions on the vocabulary, which is the only multiple choice in the course. It changes neither what's mastered nor when your reviews come due.

**Labs** holds the hands-on sessions. Some are experiments that you run in a simulator and then build on a real bench, others stay in the simulator, and in the coding lab you write a function, run it, and the app checks it before the step is ticked off. The two design projects are there as well. **Figures** shows every drawing and interactive figure in the book on one page, and clicking one takes you to it in its lesson. **Glossary** has every term in full, **Progress** is your record of work, and **Settings** holds your preferences. Two shortcuts are handy: ⌘K (Ctrl+K on Windows and Linux) searches the whole course, and ⌘B (Ctrl+B) hides the sidebar.

You can set a **target date** on the Contents page. Once you have, the page works out how many minutes of new material a day will keep you on schedule.

**Notes and questions** can be attached to any lesson. Questions are saved along with your progress, and that's where a tutor, or an AI agent you ask for help, can find them and answer them.

And **your progress** itself is stored in your browser, and also in a local database if you run the course with its small server. You can export it and import it from the Progress page whenever you like.

```problem
id: daily-pace
level: 2
params:
  hours: {range: [40, 75], step: 5}
  days: {range: [14, 35], step: 1}
derived:
  minutes: hours * 60 / days
prompt: |
  You have ${{hours}}$ hours of lessons left and ${{days}}$ days until your target date. How many minutes of new material per day keep you on schedule?
answer: minutes
unit: min/day
solution: |
  Turn the hours into minutes, then spread them evenly over the days that are left:

  $$\frac{ {{hours}} \times 60\,\text{min} }{ {{days}}\,\text{days} } = {{minutes:3}}\,\text{min/day}$$

  This is the figure the Contents page works out each day once you've set a target date. Reviews come on top of it, but they're short.
```

```problem
id: replan-the-date
level: 3
params:
  H: {range: [60, 120], step: 5}
  D: {range: [40, 80], step: 5}
  s: {range: [1.2, 1.8], step: 0.1}
  x: {range: [75, 180], step: 15}
derived:
  m: 60 * s * H / D
  work: 60 * s * H
  need: work / x
  late: need - D
require: [m >= 60, m <= 240, abs(late) > 3, abs(late) < 40]
prompt: |
  You've set a target date, and before you promise it to anybody you'd like to know whether it's honest.
steps:
  - ask: |
      By the times stated on the lessons there are $H$ hours of material left, and there are $D$ days to do it in. But you've kept a record, and lessons take you $s$ times as long as they say. Write the number of minutes you'll need each day.
    lhs: \text{minutes a day}
    answer: 60 * s * H / D
    vars: {s: [1.1, 2], H: [20, 150], D: [20, 90]}
    catch:
      - {answer: s * H / D, say: "That's in hours a day."}
      - {answer: 60 * H / D, say: "That trusts the stated times. What does your record say about them?"}
      - {answer: 60 * H / (s * D), say: "If lessons take you longer than they say, should the daily load go up or down?"}
    hints:
      - How many hours will the material really take you?
    solution: |
      The material will really take $sH$ hours, which is $60\,sH$ minutes. Spread that over the $D$ days:

      $$\text{minutes a day} = \frac{60\,s\,H}{D}$$
  - ask: |
      You have ${{H}}$ hours of material left, ${{D}}$ days, and lessons take you ${{s}}$ times as long as they say. How many minutes a day is that?
    answer: m
    unit: min/day
    solution: |
      $$\frac{60 \times {{s}} \times {{H}} }{ {{D}} } \approx {{m:3}}\,\text{min/day}$$
  - ask: |
      Looking at your week, you can find ${{x}}$ minutes a day and no more. How many days after the target date will you finish? Make it negative if you'll be done early.
    answer: late
    unit: days
    abs: 1
    hints:
      - How many days does the whole job take at that rate?
    solution: |
      The whole job is $60 \times {{s}} \times {{H}} = {{work}}$ minutes. At ${{x}}$ minutes a day that takes

      $$\frac{ {{work}} }{ {{x}} } \approx {{need:.1f}}\,\text{days}$$

      and you have ${{D}}$, so you finish ${{late:.1f}}$ days from the target, late if that's positive and early if it's negative. If it's late, move the date now, while it's only a number on the Contents page.
```

:::recap
- Answering before you read the answer is what makes an idea stay: retrieval strengthens memory more than re-reading.
- A lesson is mastered by scoring 80% in its practice (a second try earns half, the steps of a problem share its credit, and repeats don't count); below that, it rests and returns later with new numbers.
- Mastered lessons come back as short reviews at widening intervals, and advanced lessons give partial review credit to the ones beneath them.
- Progress is counted in lessons mastered and hours of material; a part ends with a part review, and a target date sets the daily pace.
:::
