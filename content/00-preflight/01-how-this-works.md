---
id: how-this-works
title: How T-Minus Works
summary: How lessons, practice, reviews and the target date fit together, with one example of each kind of problem.
minutes: 14
prereqs: []
objectives:
  - Explain why the course asks for an answer before it gives one
  - Enter numeric, symbolic and self-graded answers
  - Describe how a lesson is mastered and how reviews are scheduled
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

## Practice until it sticks

Getting to the end of the reading doesn't finish a lesson. Every lesson closes with a short **practice**: usually five to seven problems, drawn from all of its sections and given in the order the sections came, with the easier problems of each section first. The numbers are different every time you see a problem, so there's no point memorizing an answer. The only thing you can carry from one attempt to the next is the method, which is the thing we wanted you to carry.

You get two tries at each problem, and the credit goes like this.

| What happened | Credit |
|:--|:--:|
| Right on the first try | 1 |
| Right on the second try | ½ |
| Missed twice, or asked for the solution | 0 |

If the app can't read what you typed, because of a slip of the finger or a stray unit, that never costs you a try. And once a problem is done, a fully worked solution is there to read whether you got it right or not.

Score **80%** on the problems as you first meet them and the lesson is mastered. The idea that you don't move on until you've shown you can do the thing has a name, [[mastery-learning|mastery learning]], and what it buys us is practical. A later lesson can lean on an earlier one without re-teaching it, because you didn't just read the earlier one, you showed that you can do it.

The practice bends a little to how you're doing. Miss a problem, or need your second try for it, and it comes back a couple of problems later with new numbers, for a second look. Those repeats are there to teach, and they don't count toward the score either way. And if you get the first three right on the first try, the practice skips the warm-up problems that are left (though it never goes below four problems in all) and goes on to the harder ones.

What if you score under 80%? Nothing is taken away. The lesson rests while you do a couple of other things (or for eight hours, if that comes first), and then it comes back with new numbers. I've made it wait on purpose. Try again straight away and you'd mostly be testing your short-term memory of the last ten minutes, but a retry after a break can only go well if you learned the method.

It works the other way too. If you already know a topic, you can skip the reading with **Test out** at the top of the lesson, and if you pass the practice the lesson is mastered. With a physics degree you should expect to do exactly that for most of the mechanics refresher, which is meant to be tested out of.

There are three kinds of answer box. You've used the numeric one. Here's the second, and the third is waiting in this lesson's practice, along with a problem on the scoring itself.

```problem
id: kinetic-energy-expression
type: expression
level: 1
quick: true
vars: {m: [1, 50], v: [1, 80]}
prompt: |
  Some answers are formulas, not numbers. Write the kinetic energy of a mass `m` moving at speed `v`.

  *Put `*` or a space between symbols and use `^` for powers, as in `m*v^2`. The app checks a formula by trying it on random values of the symbols, so any form that's equivalent to the answer is accepted.*
answer: 0.5 * m * v^2
answerTex: \tfrac12 m v^2
solution: |
  $E_k = \tfrac12 m v^2$. You could type that as `0.5*m*v^2`, as `m v^2 / 2`, or in any other form that comes to the same thing.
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

## Finding your way around

That's how the course teaches. The rest is where things are in the app.

**Home** is a picture: the Earth filling the window, a spacecraft drawn in ink in front of it, the name, and two buttons. One of the buttons takes you to the next thing to do, which is the reviews if any are due and otherwise the next lesson. The other opens **Contents**, which lists every part and every lesson, each marked with how far you've gotten, and tells you how you stand against your target date.

**Map** shows the same lessons as a graph: every lesson is a mark, and lines run up from it to the lessons that build on it. You don't have to go in order. Any lesson that's unlocked is yours to take, and I'd encourage you to move between parts now and then, because it keeps the material fresh.

**Practice** makes up a mixed session of ten questions from everything you've read so far, mastered or not. Most are problems with new numbers, and a few are multiple-choice questions on the vocabulary, which is the only multiple choice in the course. It changes neither what's mastered nor when your reviews come due.

**Labs** holds the hands-on sessions. Some are experiments that you run in a simulator and then build on a real bench, others stay in the simulator, and in the coding lab you write a function, run it, and the app checks it before the step is ticked off. The two design projects are there as well. **Figures** shows every drawing and interactive figure in the book on one page, and clicking one takes you to it in its lesson. **Glossary** has every term in full, **Progress** is your record of work, and **Settings** holds your preferences. Two shortcuts are handy: ⌘K (Ctrl+K on Windows and Linux) searches the whole course, and ⌘B (Ctrl+B) hides the sidebar.

You can set a **target date** on the Contents page. Once you have, the page works out how many minutes of new material a day will keep you on schedule, and there's a problem in this lesson's practice on how it does that.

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

:::recap
- Answering before you read the answer is what makes an idea stay: retrieval strengthens memory more than re-reading.
- A lesson is mastered by scoring 80% in its practice (a second try earns half, and repeats don't count); below that, it rests and returns later with new numbers.
- Mastered lessons come back as short reviews at widening intervals, and advanced lessons give partial review credit to the ones beneath them.
- Progress is counted in lessons mastered and hours of material; a part ends with a part review, and a target date sets the daily pace.
:::
