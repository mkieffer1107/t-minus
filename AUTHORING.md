# Authoring guide

How to write and change T-Minus content: lessons, problems, glossary entries, interactive figures and labs. Everything here is enforced by `bun run check`, so if the check passes, the content will load.

- [1. Where things live](#1-where-things-live)
- [2. What a lesson is](#2-what-a-lesson-is)
- [3. Voice and teaching rules](#3-voice-and-teaching-rules)
- [4. Lesson Markdown](#4-lesson-markdown)
- [5. Problems](#5-problems)
- [6. Glossary](#6-glossary)
- [7. Interactive figures (widgets)](#7-interactive-figures-widgets)
- [8. Labs and projects](#8-labs-and-projects)
- [9. Notation and reference data](#9-notation-and-reference-data)
- [10. Checking your work](#10-checking-your-work)
- [11. Working as a contributing author](#11-working-as-a-contributing-author)

The reference lesson is [content/03-propulsion/02-rocket-equation.md](content/03-propulsion/02-rocket-equation.md) with its figure [src/widgets/propulsion/rocket-equation.tsx](src/widgets/propulsion/rocket-equation.tsx). Read both before writing anything.

---

## 1. Where things live

```
content/
  course.yaml                 parts (order, titles, short names, hues)
  NN-part/
    NN-lesson-id.md           one lesson: YAML frontmatter + Markdown body
    glossary.yaml             glossary entries this part owns
    figures/*.svg             optional static figures
src/widgets/
  lib/                        the figure toolkit (do not add widgets here)
  <part-id>/<widget-name>.tsx one interactive figure per file; the file name is the widget name
```

Lesson order inside a part is the file-name order. The lesson `id` in the frontmatter is what everything else refers to; it never changes once learners have progress on it.

## 2. What a lesson is

A lesson is 20–40 minutes of work: reading, thinking, then practice. It teaches a small number of related skills, each in its own section.

```markdown
---
id: rocket-equation
title: The Tsiolkovsky Rocket Equation
summary: Why going faster costs exponentially more propellant, and the one equation that says how much.
minutes: 30
prereqs: [thrust, first-order-odes]        # lessons that must be mastered first
exercises: [momentum-impulse]               # earlier lessons this lesson's problems genuinely re-practise
objectives:                                 # 3–5, each completes "After this lesson you can …"
  - Derive the rocket equation from conservation of momentum
terms: [rocket-equation, delta-v]           # glossary terms this lesson introduces (and defines in glossary.yaml)
notes: Author-facing design intent. Not shown to learners.
---

Opening hook: two or three short paragraphs. A concrete situation, a surprising number, a question.
No heading — this becomes the first section, "The big picture".

## First skill          ← each ## heading starts a new section (a "page")

Explanation, a :::think block, a worked :::example, a figure, then the problems for this skill.

## Second skill

...

:::recap
- The three to five things to remember.
:::
```

Frontmatter fields: `id`, `title`, `summary` (one sentence), `minutes`, `prereqs`, `exercises`, `objectives`, `terms`, `notes`, and optionally `kind: lab | project` and `tier: deep` (optional enrichment, not needed to finish the course). Every lesson also lists `practice`: up to seven of its problem ids, served in that order in place of the automatic pick (the rest still come up in reviews and free practice). A half-done problem comes first and the help fades. What the list should hold is in `docs/practice/BRIEF.md`. Stubs already contain all of these — **keep `id`, `prereqs` and `terms` as given** unless you have a strong reason; other lessons depend on them. You may add terms and refine objectives, summary and minutes.

**Shape of a good lesson**

| Element | How many |
|---|---|
| Sections (`##`) | 2–5, each under ~450 words of prose |
| `:::think` stop-and-think prompts | 2–4 |
| Worked `:::example` | 1–2 |
| Problem templates | 5–8, spread across the sections, levels 1 → 3 |
| One of those marked `quick: true` | 1–2 (appear inline as a "quick check") |
| Interactive figure | 0–1 (only where moving something builds intuition) |
| `:::recap` at the end | exactly 1 |

## 3. Voice and teaching rules

The reader has a physics degree, is comfortable with mathematics, is rusty on differential equations, and has **no engineering training**. Write for that person as an equal.

The voice is **a lecture, written down**. Its models are Feynman's *Lectures on Physics* and Andrej Karpathy's lectures and long posts: one person thinking aloud with the reader, in plain words, picture before formula, building the smallest version first, with real numbers, honest about what is approximate. The owner's own description of what to aim for: "a down to earth Socratic walk up to a topic", used "throughout, through everything, even through derivations", and never so chatty that "we don't do any math at all".

Earlier drafts of this book were correct, careful and complete, and read like a committee report: no person in them, not one contraction, every paragraph the same size and shape, a tidy moral at the end of each. The facts were fine. Nobody was talking. This section exists so that does not happen again. `bun scripts/voice-lint.ts <lesson-id>` counts the habits listed below; it shows where to look and cannot tell good writing from bad.

### The whole brief

One person who knows rockets well and enjoys explaining them is sitting across a table from one other person, with a pad of paper between them, and is in no hurry. The listener has a physics degree, is good at mathematics, is rusty on differential equations and has never taken an engineering course. Someone wrote down what was said and tidied it a little.

Write that. Everything below is commentary.

Three things to hold on to. *Down to earth*: plain words and things you can picture. *A Socratic walk up*: we get to each idea by questions, the ones the listener would ask and the ones the lecturer puts to them, and the listener takes some of the steps. *The walk leads to the mathematics, and the mathematics is all there*: the talk is how we arrive at an equation, never a substitute for it. Every derivation is done in full, every algebraic step a rusty reader would have to reconstruct is on the page, every result is tried on real numbers. A lesson that has become a pleasant chat with the equations thinned out has failed as badly as one that throws equations at the reader. The first sample below ("Take a hot engine part…") is the calibration: that much warmth, that much talk before the symbols, and then the symbols.

### How that person talks

1. **As a person.** "We" when we are working something out together. "I" when it is the speaker's own choice, opinion, warning or admission: "I'm going to ignore drag for now and put it back later", "I think this is the most useful equation in the course", "I don't know a short way to see this, so we'll do the algebra". "You" for the listener: what you would guess, what you can try, where you will trip. The "I" has opinions and makes choices. It never has a biography: no invented anecdotes, no "when I worked on", no "my students".

2. **In the words people say.** Contractions where speech has them: let's, don't, it's, we'll, that's, isn't, can't. The short word: about, so, but, use, get, need, show, big, enough, a lot. Sentences may begin with So, Now, But, And. If you would not say a sentence across a table, do not write it.

3. **By thinking aloud.** Start from what we want. Make the natural first guess, even when it is wrong, and find out what is wrong with it. Say what you expect before you calculate, then look at whether you got it. Stop and notice things: "Look at what happened to the mass. It dropped out. That's odd, and it's worth a minute." When something is strange or ugly or a historical accident, say so.

4. **By asking the listener's question when the listener has it.** A real one, in their words: "Seconds? Why would anybody measure an engine in seconds?" Then answer it properly, over a paragraph. (The tic to avoid is different: the one-word question with a slogan for an answer, "The result? Chaos.") Socratic means the listener does some of the thinking. It does not mean that every section, or every paragraph, opens with a question: if most of your sections start with one, it has become a formula. Open some with a thing, a number, a statement, something that happened.

5. **Picture first, then numbers, then symbols.** Something you can see or hold, then the same thing with real numbers, then letters. An equation should arrive as shorthand for something the listener already believes. Once it has arrived, say it back in words and try it on a case where the answer is known. Never drop an equation on the page and explain it afterwards.

6. **Honestly.** "This is only roughly true." "I'm cheating here; we'll fix it in the nozzle chapter." "Nobody does this by hand; here is what the program does." "Published figures differ; take this one as about right." Say what is ignored, how big the error is, and what real engineers do instead.

7. **Unevenly.** A lecturer lingers on the hard step and hurries through the easy one. Three paragraphs for the idea that matters, a clause for the one that doesn't. Paragraphs of very different lengths, including an occasional short one when a short one is what you would say. No template that every section follows.

8. **With real things.** A particular engine, a number with its unit, a date, what was actually measured or what actually broke. True stories only. If you are not sure of a fact, hedge it or leave it out.

9. **With the mathematics done properly.** Feynman's lectures and Karpathy's are full of real calculation; the talk is what makes the calculation followable. Do every derivation, and do not skip the algebra a rusty reader would have to rebuild: "divide by $v_e$, then take the exponential of both sides" is not padding. Say why each step is taken. Then put numbers in.

10. **Warmly, as one adult to another.** No cheerleading, no reassurance, no exclamation marks. Humor only when the subject hands it to you, and dry. No slang, no memes, no filler: this is someone speaking well, not someone performing casualness.

### Some life in it

The owner, after reading a lesson that was plain, accurate and complete: "it just tells you everything without any flair… this is a little too terse. You can add just a little bit more to make the writing a little bit more creative, but don't go off the hinge. I don't like excessive similes, metaphors, or anything." And of one sentence in it, "Hold the engine at a steady setting, read the force and the two flows, add the flows, divide": "what does that mean?"

Plain is not the same as flat. Flat prose is an inventory: what the thing has, what each part does, one declarative after another. Told by a person, the same facts are a small chain of difficulties and what was done about them, each sentence made necessary by the one before it.

> *Flat:* For the flow, each feed line has its own meter, usually a turbine flow meter, a small rotor that spins at a rate proportional to the liquid passing through. That's a volume flow, so it's multiplied by the density, and for liquid oxygen or hydrogen the density shifts noticeably with temperature, so it's worked out from the temperature and pressure measured next to the meter. Hold the engine at a steady setting, read the force and the two flows, add the flows, divide.
>
> *Told:* The flow is harder to get at, because it's inside a pipe. Each of the two feed lines, one for the fuel and one for the oxidizer, has a meter in it, and the usual kind is a turbine flow meter: a small rotor sitting in the stream, which the liquid spins as it goes by, faster the more of it passes. What the rotor's speed tells us is how many liters go by each second, and that isn't quite what we want, because the engine cares about kilograms. So the volume has to be multiplied by the liquid's density, and here the cryogenic propellants make trouble. Liquid oxygen and liquid hydrogen get noticeably denser or thinner as their temperature drifts by a few degrees, so the stand measures the temperature and the pressure right beside each meter and works the density out from those.
>
> Now we have everything. With the engine running steadily at one throttle setting, we read the thrust from the load cell and the two mass flows from the meters, add the two flows to get the total $\dot m$, and divide the thrust by $\dot m\,g_0$. That quotient is the specific impulse, measured.

What changed, and what to do everywhere:

- **Each sentence is prompted by the last.** A difficulty, what we do about it, the new difficulty that creates. If the sentences of a paragraph could be shuffled without loss, it is an inventory.
- **Let a sentence run when the thought runs,** joined the way speech joins things: and, so, but, because, which. Short sentences are for the moments that want one. A whole paragraph of them reads as chopped.
- **Say every step and what it is for.** Never squeeze a procedure into a row of commands. "Divide" by what, and why?
- **React to the material.** Say what is awkward, what is neat, what you would not have guessed, what makes trouble.
- **Pick the verb with some life in it.** The part "dawdles" toward the air temperature. The kilogram is "gone" after a quarter of a second. The propellants "make trouble".
- **And stop there.** No similes or metaphors for decoration, no jokes, no scenery. One plain image where it really helps the reader see the thing, and no more.

### Equations and numbers in sight

The reader should never have to remember, or guess, which equation was meant.

- **Show every equation you lean on.** If a step uses an equation, or a piece of one ("since $v_e$ multiplies the logarithm"), and that equation is not on the page within the last few paragraphs, write it out again: in the line if it is as short as $F = ma$, displayed if it has fractions, with a link to the lesson that derives it. This matters most for equations from other lessons. A very long equation may be put in words instead, with the link.
- **When you only name an equation or a law in passing, link its glossary entry,** `[[rocket-equation|rocket equation]]`. Hovering a glossary link shows the formula; a `lesson:` link shows nothing until it is clicked. Use both when both help.
- **Nothing is used before the reader has it.** Do not say an engine "scores higher" before the reader knows that higher is better. Do not quote a value the reader has not been given without saying where it comes from ("we'll see in a moment how these follow from the table").
- **Say the units when a quantity appears mid-argument.** "The kilogram lasts $1/\dot m$ seconds" leaves the reader to work out that $\dot m$ is in kilograms per second. Say that, or show the units canceling.
- **Three or more numbers of the same kind go in a small table or a figure,** not in a sentence: four engines and their specific impulses, the masses of the stages.

### What gives a machine away

These are the habits that made earlier drafts of this book read as generated. The examples are from those drafts.

- **Sentences nobody would say.** "Because differential equations are easily forgotten when they are not in daily use, we write out every step below." A person says: "If it's been a few years since you solved one of these, good. We'll do every step."
- **Written-English stiffness:** shall, hence, thus, whereas, moreover, furthermore, therefore (at the head of every conclusion), in order to, it should be noted, one may, we proceed, we obtain, evidently, consider. Say so, but, and, to, note that, we get, look at.
- **Abstract nouns doing a verb's work.** "The resemblance has a reason." "The advantage of this choice is that…" Put a subject and a verb back: "These all look alike because they all obey the same equation."
- **The moral at the end of the paragraph.** A last sentence that restates the paragraph as a saying: "Efficiency is paid for in power." "That argument is made afresh for every new stage." Stop when the thought is finished. Saying an equation back in words is a different thing and is wanted: a read-back tells the listener what the symbols say and tries them on a case ("double the exhaust velocity and the same power gives half the thrust"), where a moral adds nothing but a tone of wisdom ("efficiency always has its price").
- **Announcing.** "In this lesson we introduce…", "We proceed in five steps.", "Read as a sentence, the equation says that…", "As we shall see", "It is worth noting". Do the thing.
- **Evenness.** Paragraph after paragraph of four tidy sentences. Every section in the same order (question, expectation, steps, read-back). Vary it; a real explanation has a shape of its own each time.
- **Frames and rhythms:** "It is not X, it is Y." Lists of three for the sound of it. A colon before a reveal. Stacked short sentences for drama.
- **Praise and drama words:** elegant, beautiful, powerful, remarkable, crucial, key insight, magic, brutal, tyranny, unforgiving, journey.
- **Imitation speech:** "Okay, so", "Alright", "Let's dive in", "super", "pretty cool", "kind of", "basically", "stuff", "here's the thing". Also "it turns out" more than once in a lesson.
- **Saying it twice.** A `:::think` block that works something out, followed by a paragraph that works it out again. Keep one.
- **Too much talk,** which is the opposite failure: paragraphs of throat-clearing before the subject, asides that teach nothing, a point made and then made again more slowly, and, worst, mathematics dropped or waved at because the chat was going so well. A little warmth is welcome. But the reader came to learn to calculate, so the derivations, the algebra and the worked numbers stay in full.
- **Compression,** the failure on the other side of that one: sentences packed with three clauses, a colon and a parenthesis to save words; a paragraph that is really a list of facts with the connecting thought squeezed out; a section that ends the moment its last fact is stated. Speech takes a little more room than a terse textbook, and that is fine. Give each idea the sentences it needs and then stop.
- **Bold run-in labels on paragraphs** ("**The solution.**", "**Reading the result.**") and prose chopped into bullets. A label is fine where a worked example or a solution has parallel cases (engine A and engine B, kerosene and hydrogen), and in `:::recap`. Steps that follow one another are prose: "first split the mass, then…".
- **The inventory.** A paragraph that lists what a thing has and what each part does, one flat declarative after another, and a procedure squeezed into a row of commands. See "Some life in it" above.
- **Em dashes.** None. Use a comma, parentheses, a colon or two sentences.

### How to write a section

1. Decide what the listener should be able to do at the end of it that they could not do before.
2. Put the source away and explain it, in your head, out loud, to that person across the table. Write down what you said, in the order you said it.
3. Now edit. Check every fact and number against the source and the reference data (§9). Put back the precision that speech loses. Cut filler. Keep the spoken order of the ideas and the spoken words.
4. Read it aloud. Rewrite any sentence you would not say. Delete any sentence the listener would not miss.

The teaching devices of the book stay, in this voice. A `:::think` block is the lecturer stopping to ask the listener something, and its answer is the lecturer answering; put the step a lecturer would pause on there and do not repeat it underneath. `:::rule` is what an engineer does with the idea. `:::warning` is where people get hurt. `:::recap` is a terse list. Glossary links, lesson links, figures and problems work as before.

### Samples

Written for this guide, to show the register. Do not copy their sentences into lessons, and do not treat their shape as a template.

**Thinking toward an equation** (an earlier draft of this passage began "A differential equation relates an unknown function to its own derivatives, and solving it means finding the function."):

> Take a hot engine part and set it down in cool air. We'd like to know its temperature an hour from now.
>
> We don't have a law that gives us the temperature directly. What we do have is a law about how fast heat leaks out, and it's a simple one: the leak is proportional to how much hotter the part is than the air. Twice the temperature difference, twice the leak. That's Newton's law of cooling, and I should say right away that it's only approximately true, but it's true enough for us.
>
> Notice what kind of statement that is. It doesn't say what the temperature is. It says how quickly the temperature is changing, given what it is now. An equation like that is called a differential equation, and you can already tell how its solution has to behave without solving anything. When the part is very hot it loses heat quickly, so it cools quickly. But then it's less hot, so it cools less quickly, and a little later less quickly still. The closer it gets to the air temperature the more it dawdles, and strictly speaking it never arrives.
>
> Now let's put symbols on it. Call the part's temperature $T$ and the air's $T_a$. The heat leaving each second is $hA\,(T - T_a)$, where $A$ is the part's surface area and $h$ is a number that says how good the air is at carrying heat away (finding $h$ is a subject of its own, and we'll take it as given). Losing heat lowers the temperature, and by how much depends on the part: one of mass $m$ and specific heat $c$ has to lose $mc$ joules to drop one degree. So
>
> $$mc\,\frac{dT}{dt} = -hA\,(T - T_a)$$
>
> The minus sign is there because a part hotter than the air is cooling down. Divide both sides by $mc$ and all the constants collect into one number with the units of time,
>
> $$\frac{dT}{dt} = -\frac{T - T_a}{\tau}, \qquad \tau = \frac{mc}{hA}$$
>
> and that number, $\tau$, is the only thing about the part that the equation still knows. A heavy part has a large $\tau$ and a part with a lot of surface has a small one, which is as it should be: big things cool slowly and thin things cool fast.

**The same lesson, carried through the derivation.** The voice does not stop when the algebra starts. It is used throughout, through everything, and above all through the derivations: the reader is walked through an equation in the same manner.

> We want the function $T(t)$, and what we have is its slope. The trouble is that the slope depends on $T$ itself, the very thing we're looking for, so we can't just integrate the right-hand side. Two small moves get us out of this.
>
> First, the air temperature is only an offset, so let's measure from it. Write $y = T - T_a$ for how much hotter the part is than the air. $T_a$ doesn't change, so $y$ and $T$ change at the same rate, and the equation becomes
>
> $$\frac{dy}{dt} = -\frac{y}{\tau}$$
>
> which is something we could have said in words at the start: the excess temperature dies away at a rate proportional to itself.
>
> Second, get everything about $y$ on one side and everything about $t$ on the other. Divide both sides by $y$ and multiply by $dt$:
>
> $$\frac{dy}{y} = -\frac{dt}{\tau}$$
>
> If moving $dy$ and $dt$ around like ordinary numbers bothers you, it should, a little. It's shorthand for the chain rule, and at the end we'll check that the answer really does satisfy the equation, which is all that matters. Now each side can be integrated on its own. The left is the integral of $1/y$, which is $\ln y$ (the part is hotter than the air, so $y$ is positive and the logarithm is safe). The right is $-t/\tau$. And there's a constant of integration, which I'll call $C$:
>
> $$\ln y = -\frac{t}{\tau} + C$$
>
> Take the exponential of both sides to undo the logarithm: $y = e^{C}\,e^{-t/\tau}$. What is $e^C$? Set $t = 0$. The exponential is 1, so $e^C$ is just the value of $y$ at the start, $y_0$. That is the initial condition doing its job. So
>
> $$y = y_0\,e^{-t/\tau}, \qquad\text{and in temperatures,}\qquad T(t) = T_a + (T_0 - T_a)\,e^{-t/\tau}$$
>
> Is this the curve we expected before we started? At $t = 0$ the exponential is 1 and $T = T_0$. Good. As $t$ gets large the exponential goes to zero and $T$ settles toward $T_a$ without ever quite reaching it. And in between, put $t = \tau$: the gap has shrunk to $e^{-1}$, about 37 percent of what it was. After another $\tau$ it's 37 percent of that. So $\tau$ is the time it takes to close about two thirds of whatever gap is left, and I'd remember that rather than the formula.

Worked examples and the solutions to problems are derivations too, and are written the same way: say what we expect, do each step and say why, look at the answer.

**An engineering argument:**

> Suppose we want a chamber pressure of 100 bar, which is ordinary for a booster engine. The propellant has to get into that chamber somehow, and it will only flow from somewhere at a higher pressure. The easiest thing is to make the tanks that somewhere: pump them up to 120 bar or so with helium and open the valves. Small engines really are built this way, and they are very reliable, because there is almost nothing in them to go wrong.
>
> Now think about the tank. A tank is a balloon made of metal, and the amount of metal it needs goes up in proportion to the pressure inside. A first-stage tank normally holds a few bar. Ask it to hold 120 and its walls have to be thirty or forty times thicker, and a stage that used to be 5 percent structure isn't going anywhere. So we're stuck. We want high pressure in the chamber and low pressure in the tanks, and the propellant has to get from one to the other, uphill.
>
> A machine that pushes a liquid uphill in pressure is a pump.

**Code:**

> Let's write the dumbest integrator that could possibly work. We know the velocity right now, so for a short time `dt` we pretend it doesn't change, and move. Then we do the same for the velocity, using the acceleration right now. That's Euler's method, and it's four lines.
>
> Run it on a satellite in a circular orbit and print the energy once per orbit. It goes up, every time, and the satellite spirals slowly away from an Earth that is doing nothing to push it. Our four lines are making energy out of nothing. Before we fix that, I want to find exactly where the extra energy comes from, because once you've seen it you'll recognize it in other people's simulations.

**Before and after, one sentence at a time:**

| An earlier draft | As it should sound |
|---|---|
| "The resemblance has a reason. All of these obey the same differential equation, and one short solution covers them all." | "They look alike because they obey the same equation, and once we've solved it for one we've solved it for all of them." |
| "Hence $x$ always moves toward $x_{ss}$, and more slowly as the gap shrinks." | "So $x$ always heads for $x_{ss}$, and it slows down as it gets close." |
| "We proceed in five steps." | (delete, and do the steps) |
| "Because the equation prescribes only the rate of change, it cannot say where the function starts, and so we also supply an initial condition." | "The equation only tells us how fast things change. It has no idea where we started, so we have to tell it, and that extra fact is called the initial condition." |

### The other rules

11. **Real hardware, from across rocketry.** Choose the example that shows the point best: Saturn V, the Space Shuttle, Atlas V and Centaur, Ariane 5, Soyuz, Delta IV, Electron, Falcon 9, Vulcan, Starship; the F-1, J-2, RS-25, RD-180, RL10, Vulcain, Merlin, Raptor, BE-4 and Rutherford engines (§9). Do not default to one company's vehicles. Use the standard engineering term and define it on first use; avoid company or fan vocabulary. Say when a figure is approximate or changing.
12. **Level.** Move quickly through physics the reader knows and spend the time on the engineering view. Build engineering they have never seen (stress, circuits, control) from the ground up, without talking down.
13. **American spelling,** as in the sources a reader will meet next (NASA reports, the standard textbooks): center, meter, kilometer, maneuver, aluminum, color, vapor, fiber, behavior, modeling, traveled, program, analog, gray, liftoff, toward, math; -ize and -yze. Ids are not prose: never respell a lesson, problem or glossary `id`, whatever it uses. `bun scripts/spelling.ts` lists (and with `--write` fixes) British spellings in the content.
14. **Connect.** Link back to where an idea came from and forward to where it is used (`[staging](lesson:staging)`). The course is one book.

Physical accuracy matters more than anything else here. If you are unsure of a number or a claim, hedge it or leave it out. Use SI units; mention other units only where practitioners really use them (psi, lbf, nautical miles), with the conversion.

## 4. Lesson Markdown

Standard Markdown (paragraphs, `**bold**`, `*italic*`, lists, tables, `> quotes`, fenced code) plus the extensions below. Raw HTML, footnotes and `#`/`##`-inside-blocks are rejected.

### Math

KaTeX. Inline `$v_e$`, display on its own line(s):

```markdown
$$\Delta v = v_e \ln\frac{m_0}{m_f}$$
```

- Units in math: `$3{,}413\,\text{m/s}$`. A literal dollar sign is `\$`.
- A subscript that is a word, or short for one, is upright: `T_{\min}`, `q_{\max}`, `V_{\text{in}}`, `p_{\text{inj}}`. The two-letter labels of the trade stay italic: `I_{sp}`, `t_{go}`, `x_{cg}`.
- Multi-line: `\begin{aligned} a &= b \\ &= c \end{aligned}`.
- **A formula that spans several lines must have `$$` on lines of their own** (`$$`, the formula, `$$`). If text follows the opening `$$` on the same line and the formula continues below, the parser treats the rest of the lesson as math. The check reports this.
- **Don't split a formula for a phone.** Write it as you would on paper. Where it's too wide for the screen, the page sets it on several lines by itself, one for each statement or each `=`, and shrinks it a little if it has to (`src/app/content/formula.ts`). It knows where a statement ends by `\quad`, `\Rightarrow` or `\Longrightarrow`, so put one of those between two equations on a line.
- **Don't add no-break spaces either.** The page keeps a number with its unit, `≈` with the number after it, a bracket with its formula, and names such as X-band and RS-25 in one piece (`src/app/content/typeset.tsx`). It does the same in the caption of an interactive figure.
- Every formula is compiled during the check; a LaTeX error fails the build with the offending source.

### Code

A fence with `cpp` holds an Arduino sketch, one with `text` pseudocode. Keep every line to 80 characters (72 inside a box such as `:::bench`), or it's cut off even on a desktop. On a phone the box scrolls sideways and says so.

### Glossary terms

`[[specific-impulse]]` shows the term's own name with a hover definition. `[[specific-impulse|Isp]]` shows custom text. Inside tables use the link form `[Isp](term:specific-impulse)` (a `|` would split the cell). Mark a term the first time it matters in a lesson, not every time.

You may reference any term that some lesson lists in its `terms:` (run `grep -rn "<term-id>" content/*/[0-9]*.md` to find the owner). Terms you introduce must be defined in your part's `glossary.yaml` (§6).

### Links

`[text](lesson:lesson-id)` to another lesson, `[text](https://…)` for the rare external reference.

### Blocks

Blocks open with `:::name` and close with `:::` on their own lines. An optional title goes in square brackets.

````markdown
:::think
The question. Make the learner predict, derive one step, or spot the flaw.

---

The answer. The `---` line separates question from answer and is required.
:::

:::example[A Falcon 9 second stage]
The problem statement, with the numbers.

---

The worked solution, step by step. With the `---`, the solution is hidden behind
"Show the worked solution" so the learner can try first. Without it, everything shows.
:::

:::key[Optional title]
The one result to remember. Use once or twice per lesson, for the headline equation or idea.
:::

:::intuition[Optional title]
An analogy or mental picture.
:::

:::rule[Optional title]
An engineering rule of thumb, typical value, or design practice.
:::

:::warning[Optional title]
A common mistake or a real hazard.
:::

:::note
A clarification or caveat.
:::

:::aside[Optional title]
History or a tangent. Short. At most one per lesson.
:::

:::derivation[Where the shock relations come from]
A longer derivation, collapsed by default, for readers who want it.
:::

:::recap
- Bullet summary. Last thing in the lesson before any remaining problems.
:::
````

Blocks do not nest inside each other (except lab blocks, §8). Leave a blank line before and after each block.

### Figures

Interactive: `::widget{name="rocket-equation"}`. Extra attributes become props: `::widget{name="hohmann" r1=6778 r2=42164}`.

Static: put an SVG in the part's `figures/` folder and write `::figure[Caption, one or two sentences.]{src="figures/<lesson-id>-<name>.svg" alt="What the drawing shows"}` on its own line. Draw it with the house classes described under "Static illustrations" in §7, so that every drawing in the book is inked the same way and follows both themes.

### Tables

GitHub-style pipe tables. Keep them small (≤ 6 columns). Put units in the header, and keep the header short: on a phone it wraps. Braces hold a short equation in a header together: `$T_0/T$ (${\gamma = 1.4}$)`.

## 5. Problems

Problems are YAML inside a fenced block tagged `problem`. Put each problem **in the section that teaches its skill** — when a learner misses it, the app sends them back to that section.

````markdown
```problem
id: propellant-for-dv            # unique within the lesson, kebab-case
level: 2                         # 1 direct application · 2 multi-step · 3 stretch/synthesis
params:
  dv: {range: [1500, 6000], step: 250}
  ve: {range: [2800, 4400], step: 100}
  mf: {range: [2, 30], step: 1}
derived:
  ratio: exp(dv / ve)
  m0: mf * ratio
  mp: m0 - mf
prompt: |
  A spacecraft must end a manoeuvre with a mass of ${{mf}}\,\text{t}$. The manoeuvre needs
  $\Delta v = {{dv}}\,\text{m/s}$ and the exhaust velocity is ${{ve}}\,\text{m/s}$. How much propellant must it burn?
answer: mp
unit: t
hints:
  - Find the mass ratio first, from $m_0/m_f = e^{\Delta v/v_e}$.
solution: |
  $$\frac{m_0}{m_f} = e^{ {{dv}} / {{ve}} } = {{ratio}}$$

  so $m_0 = {{ratio}} \times {{mf}} = {{m0}}\,\text{t}$ and $m_p = m_0 - m_f = {{mp}}\,\text{t}$.
```
````

Every attempt gets new numbers, so a learner can retry a skill without memorising an answer. **No authored problem is multiple choice, by design.** (The only multiple choice in the course is the vocabulary questions of the Practice page, which are made from the glossary and are not authored.)

### Four types

| `type` | Learner does | You provide |
|---|---|---|
| `numeric` (default when `answer` is given) | types a number *or an expression* such as `3413*ln(6.66)` | `answer` (expression), `unit`, optional `tolerance` (relative, default `0.02`) or `abs` |
| `expression` | types a formula, e.g. `sqrt(2*g*h)`; checked numerically at random points | `answer` (expression in the symbols), `vars` (the allowed symbols with sampling ranges), optional `answerTex` |
| `steps` | derives a formula and then uses it: two or more parts, each checked, each opening when the one before is settled | `steps`: a list of `{ask, answer, solution, …}`, see below |
| `self` | writes a short answer, then compares with a model answer and rates themselves | `solution` (the model answer), `rubric` (2–4 key points) |

Use `numeric` for most problems, `expression` when the *form* of the result is the point (derivations, scaling laws), and `self` for explanations, estimates and design judgement. A good lesson has at least one `self` problem and, where it fits, one `expression` problem.

### Deriving: `steps`, `formula` and the equation field

Formulas are written in an equation field, where `/` makes a fraction and `^` an exponent. Three optional keys help it, on `expression` problems, on the parts of `steps`, and in a `formula` block:

- `symbols: {ve: v_e, dv: \Delta v}` draws a name the way the lesson does
- `lhs: \Delta v` sets "Δv =" before the field
- `catch: [{answer: ve * ln(mf / m0), say: "The minus sign went missing."}]` answers a mistake you can foresee with a word about it. `say` is plain text.

**A problem in steps** has `params`, `cases`, `derived` and `prompt` like any other, and its parts share the numbers. A part has `ask`, `answer`, `solution`, and what its kind needs (`vars` makes it a formula; `unit`, `tolerance`; `hints`). A missed part shows its solution and the next one opens anyway, so write each `ask` so that it can start from the right result. The usual shape is a formula, then its numbers, then a decision or a "what if" that the formula answers. See `climb-against-gravity` in the exemplar.

**In the text**, don't hand over a result the reader could reach. Set the step up, and put a `formula` block in the question of a `:::think`. The reader enters the result and has it checked, as often as they like, and nothing is scored:

````markdown
:::think
Do the integral on the right and tidy it until there's one logarithm left.

```formula
lhs: \Delta v
answer: ve * ln(m0 / mf)
vars: [ve, m0, mf]
symbols: {ve: v_e, mf: m_f}
```

---

The integral of $1/m$ is $\ln m$, …
:::
````

`vars` and `catch` work as they do in an `expression` problem, ranges included.

On a first reading the section stops there, and goes on once the reader has the result or asks to see it, so the lines after it may use the result freely. Someone who came by a link, chose to show the whole lesson, or has read the section before sees all of it. Ask for a step that takes a minute or two with a pencil, and keep the count low: it's the results the lesson is about that are worth deriving, not every line of algebra.

### Fields

| Field | Meaning |
|---|---|
| `id` | required |
| `level` | 1, 2 or 3 (default 1). Include at least one level 1 and one level ≥ 2 per lesson. |
| `quick: true` | also show this problem inline, right where it is defined, as a quick check |
| `params` | name → `{range: [lo, hi], step: s}` · `{int: [lo, hi]}` · `{log: [lo, hi], sig: 2}` (log-uniform, rounded) · `{choice: [a, b, c]}` · a fixed number |
| `cases` | a list of rows; one row is picked and its keys become variables. Use for scenario data: `- {body: Mars, g: 3.71, R: 3390}`. Text values can be used in prompts, hints, solutions and rubrics, and may hold formulas between dollar signs (`"the gain $K_p$"`; in double quotes YAML wants each backslash doubled). No other markup works in a value. |
| `derived` | name → expression, evaluated top to bottom |
| `require` | constraint expression(s); parameters are re-drawn until all hold, e.g. `require: m0 > mf` |
| `prompt` | Markdown. Or `prompts:` — a list of alternative wordings; one is picked at random. Reword at least your level-1 problems this way. |
| `hints` | list of Markdown hints, revealed one at a time |
| `solution` | Markdown worked solution. Required. Show the steps with the actual numbers. |
| `answer`, `unit`, `tolerance`, `abs` | numeric problems |
| `vars`, `answerTex` | expression problems: `vars: {g: [1, 20], h: [1, 50]}` or `vars: [g, h]` |
| `rubric` | self-graded problems |

### Placeholders

`{{name}}` inserts a variable, in text or in math. Format with a suffix:

| Write | Get |
|---|---|
| `{{x}}` | 4 significant figures; integers exact; a comma for the thousands from 1,000 up, as in prose (every spec below does this); scientific notation when very large or small |
| `{{x:3}}` | 3 significant figures |
| `{{x:.2f}}` | fixed, 2 decimals |
| `{{x:e2}}` | scientific, 2 decimals |
| `{{x:int}}` | rounded to an integer |

Inside LaTeX, put spaces around a placeholder that sits directly inside braces: `e^{ {{dv}} / {{ve}} }`, `\frac{ {{a}} }{ {{b}} }`. (`{{{a}}}` cannot be parsed.) Every name must be defined in `cases`, `params` or `derived` — define intermediate results in `derived` so the solution can show them. A placeholder holds **a name and an optional format, never an expression**: `{{k * h / R:4}}` or `{{10*log10(x)}}` is not filled in (the check reports it) — add `arg: k * h / R` to `derived` and write `{{arg:4}}`.

### Expressions

`+ - * / ^`, parentheses, comparisons (`< > <= >= == !=`), `&&`, `||`, `cond ? a : b`.

Functions: `sqrt cbrt abs exp ln log(=ln) log10 log2 sin cos tan asin acos atan atan2 sinh cosh tanh` · degree versions `sind cosd tand asind acosd atand` · `deg(x)` rad→deg, `rad(x)` deg→rad · `min max hypot pow mod floor ceil round(x, n) sig(x, n) clamp(x, lo, hi) if(c, a, b)`.

Constants (SI): `pi e g0 c G kB h_planck q_e eps0 mu0 N_A sigma_sb Ru atm mu_earth R_earth M_earth mu_sun M_sun AU mu_moon R_moon M_moon d_moon mu_mars R_mars S_sun`. A variable you define with the same name wins. The checker warns if you use `e`, `c` or `G` without defining them, because that is usually a typo.

### Writing good problems

- **Choose parameter ranges that keep the physics sensible** and the answer comfortably away from zero or sign changes. Use `step` so numbers look human (`250`, not `243.71`).
- **State the unit you want** in the prompt or via `unit`, and make the expected unit the natural one (km/s for orbits, kN for engines).
- **Tolerance.** The default 2% lets learners round intermediate steps. Use `abs` when the answer can be near zero or must be an integer (`abs: 0.5`).
- **Levels.** L1: plug into the formula just taught. L2: two or three steps, or inverting the formula. L3: combine with an earlier lesson, or reach an insight (see `half-dv-propellant` in the exemplar).
- **Solutions teach.** Name the principle, show the substitution with the numbers, end with a one-line sanity check or insight when there is one.
- **YAML and backslashes.** Write Markdown fields as block scalars (`prompt: |`) or plain text. **Never use double quotes around LaTeX** — `"\frac"` becomes a form-feed character. The checker catches this.
- **Colons.** A plain one-line value containing `: ` must be a block scalar or it will not parse. In `derived`, write conditionals as `if(cond, a, b)` rather than `cond ? a : b` for the same reason.

## 6. Glossary

Each part owns its glossary: one or more files named `glossary*.yaml` in the part folder (`glossary.yaml`, `glossary-orbits-a.yaml`, …), each a list of entries. Add one entry for every id in your lessons' `terms:`. If you are one of several authors working in a part at the same time, write your entries to your own `glossary-<your-batch>.yaml` so you never edit the same file as someone else.

```yaml
- id: specific-impulse            # kebab-case, must match the id used in [[...]]
  term: specific impulse          # as it reads mid-sentence (capitalise only proper nouns)
  aka: [Isp, "I_sp"]              # optional synonyms, searchable
  kind: term                      # term | law | theorem | equation | unit | method | device
  formula: 'I_{sp} = \frac{F}{\dot m\,g_0}'   # optional: TeX for one display equation, or `none`
  short: |
    One or two sentences, under ~45 words, that stand alone. This is the hover tooltip.
  long: |
    Optional fuller entry for the glossary page: the equation, what each symbol means, where
    it comes from, typical values, common confusions. Markdown and math allowed.
  see: [exhaust-velocity, rocket-equation]   # optional related terms
```

- `short` is required and must make sense with no context.
- Give a `long` to every law, theorem and equation, and to any term a learner will want to look up again.
- `[[other-term]]` works inside `short` and `long`.
- **Formula on hover.** The popover and the top of the glossary entry show `formula:` (TeX for one display equation, in single quotes so backslashes survive; a wide one scrolls sideways) on its own line above `short`. With no `formula:` and no math in `short`, the build uses the display equation that `long` *starts* with, so opening `long` with the defining `$$…$$` is usually enough. Every `law`, `theorem` and `equation` must show a formula one of these ways or say `formula: none`, or `bun run check` warns.

## 7. Interactive figures (widgets)

A widget is a React component in `src/widgets/<part-id>/<name>.tsx` with a default export. Its file name is its name in `::widget{name="…"}`. Use one only when dragging or animating something teaches more than a sentence could.

```tsx
import { useMemo, useState } from "react";
import { Figure, M, Plot, Readout, Slider, G0, sample } from "../lib";

export default function RocketEquation({ isp: isp0 = 350 }: { isp?: number }) {
  const [isp, setIsp] = useState(isp0);
  const [ratio, setRatio] = useState(8);
  const dv = isp * G0 * Math.log(ratio);
  const curve = useMemo(() => sample((r) => isp * G0 * Math.log(r), 1, 30, 160), [isp]);
  return (
    <Figure
      title="The rocket equation"
      caption={<>What to try, and what to notice. One or two sentences.</>}
      readouts={<Readout label={<M>{"\\Delta v"}</M>} value={dv} unit="m/s" tone="accent" />}
      controls={
        <>
          <Slider label={<M>{"I_{sp}"}</M>} value={isp} onChange={setIsp} min={200} max={470} step={5} unit="s" />
          <Slider label="Mass ratio" value={ratio} onChange={setRatio} min={1.2} max={30} log />
        </>
      }
    >
      <Plot x={{ label: "Mass ratio" }} y={{ label: "Δv (m/s)" }} series={[{ points: curve, fill: true }]}
            markers={[{ x: ratio, y: dv, label: `${Math.round(dv)} m/s` }]} />
    </Figure>
  );
}
```

### Toolkit (`import … from "../lib"`)

| Export | Use |
|---|---|
| `Figure` | the frame: `title`, `caption`, `controls`, `readouts`, children = the drawing. Always the root element. |
| `Slider` | `label value onChange min max step unit log format` |
| `Toggle`, `Segmented`, `Select`, `Button`, `StepButton`, `ControlRow` | other controls. Prefer `Segmented` to `Select` for ≤ 5 options. A `StepButton` ("+" or "−" beside a slider) repeats while it is held. |
| `Readout` | a labelled number: `label value unit sig tone` (`tone`: default · accent · good · warn · bad). Labels are shown as written (use `M` for symbols). Give `sig` to keep trailing zeros ("2.40") so the value does not change width as it moves. |
| `M` | inline KaTeX for labels: `<M>{"v_e"}</M>` |
| `Plot` | line/scatter plot. `series: [{points: [x, y][], label, color, dashed, fill, scatter}]`, `x`/`y`: `{label, domain, log, format}`, `markers`, `lines` (`{x}` or `{y}` reference lines with `label` and `labelAt: "start" | "end"`), `bands` (shaded `{x0,x1,y0,y1,label,labelAt}`; choose `labelAt` so the label is clear of the curves), `height`, `overlay` |
| `Svg` | responsive drawing surface: `<Svg width={640} height={360}>…</Svg>`; draw in those coordinates, it scales to fit. Add `interactive` when something in the drawing can be dragged (touches then go to the figure; otherwise a finger on the drawing scrolls the page). |
| `Arrow`, `Label`, `GridLines`, `pathFrom`, `arcPath` | SVG helpers: vectors with heads, text, grids, paths |
| `labelSize(n)` | Font size for a raw `<text>` inside an `Svg`: `n` drawing units, but never under 7.6 px on screen. `Label` and `Arrow` already use it. A drawing 640 units wide is shown at half size on a phone, so leave room for lettering about a quarter larger than you drew it, and check the figure at 390 px wide. |
| `C` | theme colours for SVG attributes: `C.fg C.muted C.faint C.grid C.accent C.accent2 C.good C.warn C.bad C.s1…C.s6 C.surface C.surface2` |
| `usePlayback`, `PlayControls` | a clock for animations (play / pause / reset) |
| `useAnimationFrame`, `useCanvas`, `useThemeColors`, `useSvgDrag`, `useElementSize` | lower-level hooks |
| `useLab` | report an achievement to a lab step (§8) |
| maths | `sample linspace logspace clamp lerp rk4 euler integrate atmosphere visViva circularSpeed escapeSpeed orbitalPeriod keplerE trueFromEccentric conicRadius orbitPoints orbitPosition hohmann rocketDv` and constants `G0 MU_EARTH R_EARTH MU_SUN MU_MOON MU_MARS R_MARS R_MOON AU C_LIGHT K_BOLTZMANN SIGMA_SB R_GAS DEG` |
| `formatNumber`, `compact`, `roundSig` | number formatting |

Read [src/widgets/lib/index.ts](src/widgets/lib/index.ts) and the files it re-exports for exact signatures.

### Rules

1. **Default props must render.** `<Widget />` with no props is rendered in a test (`bun test tests/widgets.test.tsx`); it must not throw or print `NaN`/`undefined`.
2. **No new dependencies, no CSS files, no global styles.** Use the toolkit and inline styles. Colours come from `C` or `seriesColor` so both themes work — never hard-code a hex colour for content.
3. **Pure function of state.** Compute what you draw from React state in the render (use `useMemo` for heavy work). Keep simulations small enough to run in the render or a `useMemo`; for animation, drive from `usePlayback().t`.
4. **Text in SVG is plain text.** Use unicode for symbols (`Δv`, `θ`, `ω`, `v₀`, `m₀`, `°`). KaTeX works only in HTML (`M`), i.e. in labels, readouts and captions.
5. **One idea per figure.** Two or three controls, two to four readouts. If it needs a manual, split it.
6. **Say what to do.** The caption tells the learner what to try and what to look for.
7. **Accessible.** Controls are real inputs (the toolkit does this). Give `Svg` a `label`.
8. **Keep it bounded.** Clamp inputs, guard divisions, cap loop counts. No `setInterval`; no work when off-screen beyond what React does.
9. **Say so when a state is impossible.** A crashed flight, separated flow or singular geometry gets words ("none: thrust below weight"), not a number computed from a formula that no longer applies.
10. **Both themes, and a phone.** Never describe a colour scale as "darker" or "lighter" (it flips between themes: say "stronger"). Keep accent orange away from error red (use `C.s2`, blue, for the "good" series). A drawing's text shrinks with it on a narrow screen: if labels become unreadable at 375 px, give the figure a narrow layout (`useElementSize`, stack the panels, shorten the labels).
11. Helper code shared by several widgets in a part goes in a file starting with `_` (e.g. `_orbit.ts`); those are not registered as widgets.
12. **Text in a figure follows §3** like any other text: plain, no em dashes as punctuation (an em dash alone still stands for a missing value in a read-out), American spelling. A plain figure is numbered automatically within its lesson (`FIG 4.2.1`), so the lesson can refer to it by position but should not hard-code a number.

### Static illustrations

Most of the book's pictures are plain inked drawings: the geometry a derivation rests on, a labeled cross-section, a strip of frames showing a process, a schematic. Use one wherever a picture carries the idea better than a paragraph (about two per lesson), have the text refer to it, and say in the caption what to see. They are not charts.

- **File.** `content/<part>/figures/<lesson-id>-<name>.svg`, with `viewBox="0 0 680 H"` (H between 160 and 440), a `<title>`, and no `width`/`height`, inline `style`, `<style>`, script, external reference, raster image or `font-family`. Write the file before you add the `::figure` line: a lesson that points at a missing file breaks the build.
- **Classes** (defined in `src/app/styles/prose.css`, under `.figure-svg`): lines `ink` (main outlines), `thin` (secondary, dimension and leader lines), `faint` (construction lines), with `dash` or `dot` added; fills `paper`, `tone1`, `tone2`, `solid` (ink, so white in the dark theme), and `black` and `shade` for what must stay dark in both themes (soot, black paint, the inside of a crack; shadow); series colors `c1`…`c6` for strokes and `f1`…`f6` for fills (add `wash` for a pale tint); text is 11.5 px sans by default, with `strong`, `quiet`, `t1`…`t3`, `num` (mono), `sym` (italic serif, for symbols) and `tag` (small uppercase), all of which also work on a `<tspan>`. A line class leaves a shape unfilled unless it also has a fill class or its own `fill="url(#…)"`.
- **Ids.** The files are inlined into one page, so every `id` (markers, patterns, clip paths) must be unique across the whole book: prefix each with a tag of its own drawing (`fbd-ah`, not `ah`). `grep -oh 'id="[^"]*"' content/*/figures/*.svg | sort | uniq -d` must print nothing.
- **Style.** Clean line drawings with true proportions where the lesson gives dimensions (otherwise a `quiet` "not to scale"), at most two series colors and each with a meaning, labels on the drawing and no legend, leader lines short and uncrossed, labels at least 10.5 px. No gradients, shadows or decoration.
- **Look at it.** `node <anatomy skill>/scripts/capture.mjs "http://localhost:5173/?scratch#/lesson/<id>?all=1" --select 'figure[data-figure="<file-name-without-.svg>"]' --width 1100 --theme light --out shot.png`, and again with `--theme dark`. (`?all=1` shows every section of a lesson.) On a phone a drawing keeps a readable size and scrolls sideways inside its frame.
- Figures, static and interactive, are numbered through each lesson by the app (`FIG 4.2.1`); do not write numbers into captions.

### Isometric figures

A few figures show a real object that the reader can open, pull apart or turn: a launch vehicle on its transporter, a thrust chamber on a bench. They are drawn with the isometric kit in `src/widgets/lib/iso/` (inked solids in a fixed camera, shaded by facing and painted back to front; `import { … } from "../lib/iso"`), inside the ordinary `Figure` frame. Use one only when the object itself is the explanation, and build it as a real thing made of real parts, with every number it shows coming from the same small model that moves it. The kit's own guide (the *anatomy* skill: `SKILL.md` and `references/`) is the reference for how such a figure is designed and checked; `theme.css` in that folder ties its tones to the course's two themes, with the selected part inked in the first series colour.

`logspace(a, b, n)` and `sample(f, a, b, n, true)` take the end **values** (`1e3, 1e10`), not exponents.

Heavy numerics (differentiable simulation, Monte-Carlo, optimisation) use [jax-js](https://github.com/ekzhang/jax-js) through `src/widgets/lib/jax.ts`; see the lab widgets under `src/widgets/labs/` for the pattern. Ordinary figures should not need it.

## 8. Labs and projects

`kind: lab` (hands-on, in the simulator and/or on the bench) and `kind: project` (a guided design task) are lessons built from steps. A lab is complete when every step is ticked (and its practice, if it has problems, is passed).

````markdown
::::step[Wire the divider]
What to do, in order.

:::sim[Simulate it]
Instructions for the built-in simulator.

::widget{name="circuit-lab" circuit="voltage-divider"}
:::

:::bench[Build it]
Instructions for real hardware: parts, wiring, what to measure, what to expect.

::measure{id="vout" label="Measured V_out" unit="V"}
:::
::::

::::step[Reach a stable orbit]{auto="orbit-reached"}
This step ticks itself when the simulator reports the achievement `orbit-reached`.
::::
````

- `::::step[Title]` — a numbered, tickable step. Steps cannot contain other steps.
- `:::sim[Title]` / `:::bench[Title]` — "in the simulator" / "on the bench" cards, usually inside a step.
- `::measure{id label unit}` — a field where the learner records a measurement; it is saved to their log and visible to a tutor.
- `{auto="key"}` on a step — a widget calls `useLab().report("key")` when the learner has demonstrably done it, and the step ticks itself.

> **Nesting rule.** A block closes at the first fence that is at least as long as its opening fence. So an **outer** block must use **more** colons than anything inside it: always write steps with four colons (`::::step[…]` … `::::`) and the blocks inside them with three. This is the only place blocks nest.

Bench instructions assume a generic kit: solderless breadboard, jumper wires, resistor and capacitor assortments, LEDs, small-signal diodes and transistors (2N3904/2N2222, a logic-level MOSFET), an LM358-class op-amp, a 5 V supply, a digital multimeter, and an Arduino-class microcontroller. Later labs add an I²C IMU breakout and a hobby servo. Name alternatives where it matters, state voltages and polarities explicitly, and put anything that can hurt a person or a part in a `:::warning`.

Labs still need `:::think` prompts and a few problems (predict-then-measure works well: ask for the predicted value as a numeric problem, then have them measure it).

### Coding labs

A coding lab is an ordinary lab (`kind: lab`) whose steps ask the reader to write Python: implement this function, then the next one, and check each by running it. The reader is assumed to know how to program; there is no Python tutorial. Use one where writing the method fixes it in memory (the differential-equation and simulation material), not everywhere. The exemplar is [content/02-math/09b-lab-code-integrators.md](content/02-math/09b-lab-code-integrators.md).

The code runs in the reader's browser in MicroPython (a small Python 3 compiled to WebAssembly, about 450 KB, fetched on the first Run). It has floats (double precision), integers, lists, dicts, tuples, classes, closures, f-strings and `%` formatting, `math`, `json` and the usual built-ins. It has no NumPy, so states are lists of floats. For scale: one orbit of 555 RK4 steps on a four-element state takes about 30 ms. The default time limit is 8 s per Run or Check.

Put one fenced `code-step` block inside a step:

````markdown
::::step[One Euler step]
Write `euler_step(f, t, x, dt)`, which advances $\dot x = f(t, x)$ by one step and returns the new $x$.

```code-step
id: euler-step                       # stable key: the reader's code is saved against it; never rename
starter: |                           # what the editor starts with: signature, docstring, a stub
  def euler_step(f, t, x, dt):
      """Advance dx/dt = f(t, x) by one forward-Euler step of size dt."""
      return x  # replace this line
solution: |                          # the reference solution, shown only on request
  def euler_step(f, t, x, dt):
      return x + dt * f(t, x)
checks:                              # hidden tests, run one by one after the reader's code
  - name: One step of $\dot x = -x$ from $x = 1$ with $\Delta t = 0.1$ gives 0.9   # shown (Markdown)
    code: |                                                                          # hidden
      _r = euler_step(lambda t, x: -x, 0.0, 1.0, 0.1)
      assert abs(_r - 0.9) < 1e-12, "got %r, expected 0.9 = 1 + 0.1 * (-1)" % (_r,)
hints:                               # optional, Markdown, revealed one at a time
  - "`x + dt * f(t, x)`"
timeout: 15                          # optional, seconds (default 8, at most 30)
```
::::
````

| Field | Meaning |
|---|---|
| `id` | required, kebab-case, unique in the lesson |
| `starter` | required. The code the reader starts from. Put the scaffolding the step needs (a demo script that prints or plots) below the function stubs, so that **Run** shows something even before the stub is filled in; make sure the untouched starter runs without crashing |
| `solution` | required. Starter plus a working body. "Put it in the editor" copies it in, so keep the demo script in it too |
| `checks` | required list of `{name, code}`. `name` (inline Markdown) is listed under the editor; `code` stays hidden |
| `hints` | optional list of Markdown strings |
| `timeout` | optional time limit in seconds |

**How a step runs.** **Run** (⌘/Ctrl+Enter) runs the reader's code and shows what it prints, any traceback (with the line marked in the editor) and its plots. **Check** (⇧⌘/Ctrl+Shift+Enter) does the same and then runs each check in the same namespace, one at a time, and lists which passed and, for each failure, its message. When every check passes, the enclosing step ticks itself (the parser gives the step `auto="code-<id>"`, or uses the step's own `auto` key if it has one) and that version of the code is saved as the reader's passed version. One code step per step; a code step must sit inside a step.

**Steps build on each other.** A step automatically gets the *functions and classes* (top-level `def` and `class`) of earlier code steps that its starter, solution or checks mention, and, transitively, whatever those need. Earlier code is run first with its output hidden: the reader's passed version if there is one, otherwise the reference solution, and the editor says which ("Uses your `euler_step` (step 1)"). Top-level variables are not carried over by name, so give a later step its own constants, and do not reuse an earlier function's name for something else. Keep heavy work in an earlier step's demo script modest, because it reruns (silently) whenever a later step uses that step.

**Writing checks.**

- One property per check, from simple to demanding: the plain case, then the detail people get wrong (the time at which a rate is sampled, mutating a list in place, a hard-coded method instead of the argument), then a number from the lesson.
- Fail with `assert condition, "message"`. The message is all the reader sees, so say what was expected, what came back, and if you can, the likely cause: `"got %r; two steps that each multiply by 0.5 give 0.25" % (x,)`. A bare `assert` shows only "This check failed."
- An exception raised inside the reader's function is reported with its type and the reader's line.
- Checks share the reader's namespace: start check-local names with an underscore (`_r`, `_calls`) and import modules under a private name (`import math as _m`).
- Compare floats with a tolerance chosen from the physics, not `==`.
- Counting calls (wrap `f` in a function that appends to a list) and passing in a fake method are good ways to test how a function is built, not only what it returns.

**Plotting.** The reader's code (and the starter) can call `plot(xs, ys, label="…")`, once per curve (at most 8 curves, 2,000 points each are drawn), and `plot_axes(xlabel=…, ylabel=…, logx=False, logy=False)`. The plot uses the course's `Plot` and appears under the output. Plots from earlier steps and from checks are not shown.

**Testing a coding lab.** `bun run check --lesson <id>` runs every step's `solution` against its own checks in the same MicroPython the site ships (each in a worker with the step's time limit), and reports an **error** when a solution raises, times out or fails a check, or when the starter does not parse, and a **warning** when the untouched starter already passes every check or the solution uses more than half its time limit. Then work through the lab as a reader in a scratch tab (`/?scratch#/lesson/<id>?all=1`; code typed there is kept in memory only): run each starter, try a typical wrong answer to see that the check's message helps, and check the plots in both themes and at phone width.

## 9. Notation and reference data

Use these everywhere so the course reads as one book.

**Symbols**

| Quantity | Symbol | Notes |
|---|---|---|
| Thrust | $F$ | not $T$ (temperature, period) |
| Effective exhaust velocity, specific impulse | $v_e$, $I_{sp}$ | $v_e = I_{sp} g_0$ |
| Standard gravity | $g_0 = 9.80665\,\text{m/s}^2$ | local gravity is $g$ |
| Initial / final mass, propellant, mass flow | $m_0$, $m_f$, $m_p$, $\dot m$ | mass ratio is always $m_0/m_f > 1$ |
| Velocity change | $\Delta v$ | |
| Gravitational parameter | $\mu = GM$ | |
| Radius from the center / altitude | $r$ / $h$ | in the Orbits part altitude is $z$ because $h$ is specific angular momentum; a vertical coordinate in a 2-D frame (the labs) may also be $z$ |
| Latitude | $\phi$ | not $\varphi$, which is a phase or a bank angle |
| Dynamic pressure, density, pressure | $q$, $\rho$, $p$ | |
| Mach number, heat-capacity ratio | $M$, $\gamma$ | flight-path angle is also $\gamma$; say which |
| Molar mass | $\mathcal{M}$ | $M$ is the Mach number; only the Mechanics part, before Mach appears, writes $M$ |
| Structural coefficient, nozzle expansion ratio | $\varepsilon$ | two standard uses of one letter, in different lessons; emissivity, strain and specific orbital energy are also $\varepsilon$ in their own parts |
| Launch azimuth | $A_z$ (Flight), $\beta$ (Orbits) | in the Flight part $\beta$ is the ballistic coefficient |
| System noise temperature, Boltzmann's constant | $T_{\text{sys}}$, $k_B$ | the Comms part writes $k$, as link engineers do |
| Pitch, angle of attack, gimbal angle | $\theta$, $\alpha$, $\delta$ | |
| Angular velocity, moment of inertia | $\omega$, $I$ | |
| Imaginary unit | $j$ | engineering convention; $i$ is current |
| Laplace variable, frequency | $s$, $\omega$ (rad/s), $f$ (Hz) | |
| Plant, controller, loop transfer function | $G(s)$, $C(s)$, $L(s) = C G$ | |
| Vectors | $\mathbf{v}$, unit vectors $\hat{\mathbf{r}}$ | time derivatives with dots |

**Numbers to reuse**

- Δv to low Earth orbit: **≈ 9.4 km/s** including losses. LEO reference orbit: 400 km circular, 7.67 km/s, 92.6 min (with the equatorial radius 6,378 km; the mean radius 6,371 km gives 92.4 min; Orbits lessons 01 to 05 and 15 and the sandbox lab use the mean radius, 06 to 14 use 6,378 km, where orbital-maneuvers says so, and the vis-viva lesson explains the difference). GEO radius 42,164 km.
- Earth: $\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$, $R = 6371\,\text{km}$ (mean; equatorial 6378 km). Mars: $\mu = 4.283\times10^{13}$, $R = 3390\,\text{km}$, surface $g = 3.71$. Moon: $\mu = 4.903\times10^{12}$, $R = 1737\,\text{km}$.
- Earth→Mars Hohmann: $v_\infty \approx 2.94\,\text{km/s}$ at Earth, trans-Mars injection from 400 km LEO ≈ 3.6 km/s, transit ≈ 259 days, windows every 26 months.

**Other vehicles and engines, for variety** — widely quoted round figures, good to a few percent; say "about", and check a primary source before building an argument on any one of them.

| Vehicle | Lift-off mass | Lift-off thrust | Payload | Notes |
|---|---|---|---|---|
| Saturn V | ≈ 2,970 t | ≈ 34 MN (5 × F-1) | ≈ 118 t to LEO, ≈ 45 t to the Moon | three stages; S-IC kerosene, S-II and S-IVB hydrogen |
| Space Shuttle | ≈ 2,030 t | ≈ 30 MN (2 solid boosters ≈ 12.5 MN each + 3 × RS-25) | ≈ 24 t to LEO | orbiter ≈ 78 t dry; boosters gave most of the lift-off thrust |
| Atlas V 401 | ≈ 334 t | ≈ 3.8 MN (1 × RD-180) | ≈ 9.8 t to LEO, ≈ 4.7 t to GTO | Centaur upper stage with one RL10 |
| Ariane 5 ECA | ≈ 780 t | ≈ 14 MN (2 solid boosters + Vulcain 2) | ≈ 10 t to GTO | hydrogen core, cryogenic upper stage |
| Soyuz 2 | ≈ 312 t | ≈ 4.1 MN (4 boosters + core) | ≈ 7 t to LEO | kerosene; the core and boosters all light on the pad |
| Electron | ≈ 13 t | ≈ 0.19 MN (9 × Rutherford; 0.22 MN at its peak) | ≈ 0.3 t to LEO | carbon-composite structure, electric pumps |

| Engine | Propellants, cycle | Thrust | $I_{sp}$ |
|---|---|---|---|
| F-1 (Saturn V first stage) | kerosene / oxygen, gas generator | ≈ 6.8 MN at sea level | ≈ 263 s sea level |
| J-2 (Saturn V upper stages) | hydrogen / oxygen, gas generator | ≈ 1.0 MN vacuum | ≈ 421 s vacuum |
| RS-25 (Shuttle main engine) | hydrogen / oxygen, fuel-rich staged combustion, ≈ 200 bar | ≈ 1.9 MN sea level, ≈ 2.3 MN vacuum | ≈ 366 s / 452 s |
| RD-180 (Atlas V) | kerosene / oxygen, oxygen-rich staged combustion, ≈ 260 bar | ≈ 3.8 MN sea level | ≈ 311 s / 338 s |
| RL10 (Centaur) | hydrogen / oxygen, expander | ≈ 0.1 MN vacuum | ≈ 450 s vacuum |
| Vulcain 2 (Ariane 5) | hydrogen / oxygen, gas generator | ≈ 1.4 MN vacuum | ≈ 430 s vacuum |
| Rutherford (Electron) | kerosene / oxygen, electric pump-fed | ≈ 25 kN | ≈ 311 s sea level |
| BE-4 (Vulcan) | methane / oxygen, oxygen-rich staged combustion | ≈ 2.4 MN sea level | not published precisely |

**Falcon 9 (Block 5), approximate public figures**

| | Stage 1 | Stage 2 |
|---|---|---|
| Propellant | 411,000 kg | 107,500 kg |
| Dry mass | 25,600 kg | 4,000 kg |
| Engines | 9 × Merlin 1D | 1 × Merlin Vacuum |
| Thrust | 7,607 kN (sea level) | 981 kN |
| $I_{sp}$ | 282 s sea level / 311 s vacuum | 348 s |

Liftoff mass ≈ 549 t, height 70 m, diameter 3.66 m. Payload to LEO ≈ 22.8 t expendable, ≈ 17.5 t with a droneship landing. Merlin 1D: 845 kN sea level, 914 kN vacuum, throttles to ≈ 40%. A landing first stage is ≈ 28 t.

**Starship, approximate and still changing** — say so whenever you use it. Super Heavy: ≈ 3,400 t propellant, ≈ 200–275 t dry, 33 Raptors at ≈ 2,300 kN each (≈ 75,000 kN). Ship: ≈ 1,200–1,500 t propellant (1,200 t on the first version, 1,500 t on the second, flown in 2025), ≈ 100–130 t dry, 3 sea-level + 3 vacuum Raptors. Stack ≈ 5,000 t, ≈ 121 m tall, 9 m diameter. (These are the course's working figures, close to the first version of 2023–24; the third version, flown from May 2026, is ≈ 124 m tall with ≈ 3,650 t and ≈ 1,600 t of propellant. Say which you mean.) Raptor $I_{sp}$ ≈ 327 s sea level, ≈ 350 s vacuum (≈ 380 s for the vacuum variant); chamber pressure ≈ 300 bar; methane/oxygen at O/F ≈ 3.6.

**The test rocket: the book's fictional example vehicle** for control, landing and attitude problems. Single gimbaled engine. Readers see only "the test rocket": the older name "Hopper H-1" survives in ids, file names and code, which never change, and must not appear in anything a reader sees.

| | |
|---|---|
| Wet / dry mass | 2,000 kg / 1,200 kg |
| Max thrust, throttle range | 30 kN, 40–100% |
| $I_{sp}$ | 250 s |
| Length, diameter | 8 m, 1.2 m |
| Pitch moment of inertia | ≈ 9,000 kg·m² (mid-flight) |
| Gimbal-to-CG lever arm | 3.0 m |
| Gimbal limit, actuator bandwidth | ±8°, ≈ 10 Hz |
| Control loop | 100 Hz; 15 ms of delay in the lessons (the TVC lab's simulator uses 20 ms, one 50 Hz sample, and says so) |

## 10. Checking your work

```bash
bun run check --part propulsion        # validate one part (errors + style warnings)
bun run check --lesson rocket-equation # validate one lesson
bun run check                          # everything
WIDGETS=propulsion bun test tests/widgets.test.tsx   # render-test the widgets in one folder
bun run typecheck                      # TypeScript, whole project
bun scripts/typecheck-scope.ts src/widgets/propulsion   # TypeScript, reporting only that folder
bun scripts/content.ts graph           # print the course outline with prerequisites
bun scripts/content.ts sample rocket-equation --n 2      # print concrete variants of every problem
bun scripts/spelling.ts content/03-propulsion            # list British spellings in the prose (--write fixes them)
bun scripts/voice-lint.ts rocket-equation                # count the machine habits of §3 in a lesson's prose (--part <folder>, --all)
bun scripts/voice-check.ts <old-content-dir> <lesson-id>  # after a rewrite: nothing but wording changed (--grow if sections were added)
bun run dev                            # http://localhost:5173: read your lesson as a learner would
```

**Read it as a learner, without leaving a trace.** Open the app as `http://localhost:5173/?scratch#/lesson/<id>`: a scratch tab keeps its progress in memory only, so nothing you click reaches the learner's record, and it does not reload under you while content is being edited.

**Look at every figure.** The render test only proves a figure does not throw. With the dev server running, the gallery shows figures at lesson width without touching anyone's progress:

| URL | Shows |
|---|---|
| `#/widgets` | every figure |
| `#/widgets/<folder>` | the figures of one part |
| `#/widgets/<folder>?only=<name>&<prop>=<value>` | one figure, with props (a bare `&sandbox` is `true`) |
| add `&theme=paper` or `&theme=night` | that theme, in this tab only |

A green "reported: <key>" chip appears beside a figure's name when it reports a lab achievement. Check each figure at its defaults and with every control at its extremes, in both themes and at phone width; then do what the lesson tells the learner to do with it. The dev server reloads only the tabs showing a figure you edited.

The check:

- parses every lesson, compiles every formula with KaTeX,
- generates 24 variants of every problem and verifies the reference answer passes its own grader,
- verifies every `[[term]]`, `lesson:` link, widget name, placeholder and expression,
- warns about lessons that are too thin (few problems, no think block, over-long sections).

**Before you call a lesson done**

- [ ] `bun run check --lesson <id>` reports 0 errors and no warnings you cannot justify
- [ ] every `terms:` id is defined in `glossary.yaml`
- [ ] 5–8 problems across sections, with levels 1–3, at least one `self`, one or two `quick: true`
- [ ] every numeric problem has `params` (or `cases`) and a worked `solution` that uses the numbers
- [ ] you printed variants with `bun scripts/content.ts sample <id>` and checked by hand that the answers and worked solutions are right
- [ ] 2–4 `:::think` blocks, 1–2 worked examples, one `:::recap`
- [ ] you read it aloud against §3: a person is talking, every derivation is there in full, and none of the habits that give a machine away is in it (`bun scripts/voice-lint.ts <id>` shows where to look)
- [ ] the opening would make a tired reader want to continue
- [ ] links back and forward to related lessons

## 11. Working as a contributing author

For anyone (human or agent) assigned a batch of lessons. The aim is finished, checked lessons with as little wasted effort as possible.

**Before writing.** Read this guide once, the exemplar lesson once, and `src/widgets/lib/index.ts`. Open the other toolkit files (`controls.tsx`, `Plot.tsx`, `svg.tsx`, `hooks.ts`, `math.ts`) only when you are about to build a figure. Run `bun scripts/content.ts graph` once for the outline. Your lesson stubs' `objectives`, `terms` and `notes` are the brief.

**Length.** Aim for 2,600–3,400 words per lesson file *including* problems (the exemplar is about 2,900). Prose under ~1,400 words. If a lesson is running long, cut — the learner asked for digestible.

**Figures.** Look in your part's widget folder first: figures already built for your lessons are listed in your assignment — embed and reuse them (read one before embedding it so the lesson text matches what it shows). Build a new figure only when a stub's notes call for one and nothing existing fits; at most one new figure per two lessons. Shared helpers go in `_`-prefixed files.

**One lesson at a time, in few steps.** Write the whole lesson body in a single write, then verify it with one command, then fix with targeted edits:

```bash
bun run check --lesson <id> && bun scripts/content.ts sample <id> --n 2
```

Read the sampled prompts, answers and solutions and recompute at least one variant of each numeric problem independently. Finish and verify a lesson before starting the next, so that work is never left half-done. Do not re-read files you have just written.

**Glossary.** Put your entries in a new file `glossary-<your-batch>.yaml` in the part folder. If the check says a term is already defined elsewhere, delete yours and use the existing one.

**Boundaries.** Touch only the files named in your assignment. Do not edit other lessons, `src/widgets/lib`, `src/app`, `src/core`, `src/build`, `scripts`, `tests` (unless assigned), `package.json` or this guide. No new dependencies, no git commands. Do not start a dev server and do not use browser tools — `WIDGETS=<folder> bun test tests/widgets.test.tsx` and `bun scripts/typecheck-scope.ts src/widgets/<folder>` are the verification for figures. Others are working in parallel: ignore errors in files you do not own, and warnings that a `[[term]]` "is planned … but not defined yet" for terms owned by lessons outside your batch.

**Done means** every lesson in your batch passes `bun run check --lesson <id>` with 0 errors and no avoidable warnings, your figures pass the smoke test and type check, and you have reported briefly: per lesson — sections, problems, figures used or built; anything physically or numerically uncertain that deserves a second look; any deviation from the stubs.
