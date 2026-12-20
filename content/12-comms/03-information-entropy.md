---
id: information-entropy
title: "Information: Bits and Entropy"
summary: Shannon's measure of information as surprise, and the limit it places on how far data can be compressed.
minutes: 35
prereqs:
  - probability-noise
exercises:
  - probability-noise
objectives:
  - Define the information content of an event, and the bit
  - Compute the Shannon entropy of a source
  - State the source-coding limit and explain what redundancy is
  - Estimate the data rate a telemetry stream needs
terms:
  - bit
  - shannon-entropy
  - information-theory
  - source-coding
  - data-rate
  - redundancy
  - self-information
notes: "Framed by the game of twenty questions. Connect to thermodynamic entropy briefly (physics background) but do not
  over-claim. Example: compressing telemetry where most samples barely change. Widget: probability sliders for
  a 4-symbol source, showing an entropy bar and an optimal code."
---

In the game of twenty questions one player thinks of something, and the other has twenty yes-or-no questions to find out what it is. A good opening is "is it bigger than a breadbox?" Either answer is about as likely as the other, so whichever comes back, roughly half of the possibilities are gone. A bad opening is "is it Abraham Lincoln?" The answer is nearly always "no", and a "no" you could have predicted tells you almost nothing. An answer is worth more the less you could have guessed it, and if each one halves what's left, twenty of them can single out one thing among $2^{20} \approx 1{,}000{,}000$.

Made exact, that observation is the foundation of every data link. A probe at the edge of the solar system may send only of the order of a hundred bits per second, and every one of those bits spent telling the ground something it already knew is wasted.

## Information as surprise

Claude Shannon's idea, in the 1948 paper that started [[information-theory|information theory]], was to measure information by how surprising it is. If you were sure something would happen, hearing that it did tells you nothing. If it was a long shot, hearing that it came off tells you a lot. So the measure has to be a function of the event's probability $p$ that gets smaller as $p$ gets bigger.

A second requirement pins the function down. Suppose a coin lands heads and, independently, a die comes up six. Learning both ought to tell you as much as learning one and then the other, so the surprises should add. But the probability of both is the product, $\tfrac12\times\tfrac16 = \tfrac1{12}$. So we need a function that turns products into sums, $f(p_1p_2) = f(p_1) + f(p_2)$, and the only well-behaved function that does that is a logarithm, to some base and with some sign in front.

The game settles the base and the sign. With $N$ equally likely possibilities, each good question halves the list, so it takes $\log_2 N$ questions to get down to one: 8 possibilities take 3, a million take 20. An event of probability $p$ is like one possibility among $1/p$ equally likely ones (a probability of $\tfrac18$ is one chance in 8), so learning that it happened should be worth $\log_2(1/p)$ answers. That's a logarithm, as additivity demanded, and it grows as $p$ shrinks, as a surprise should. Written as $-\log_2 p$, it's the [[self-information]] of the event $x$:

$$I(x) = -\log_2 p(x) \quad\text{bits}$$

The unit is the **[[bit]]**, what you learn from one fair yes-or-no answer: $p = \tfrac12$ gives $-\log_2\tfrac12 = 1$. Each halving of the probability adds one bit, so an event with probability $\tfrac14$ is worth 2 bits (two fair coin tosses' worth), one with $\tfrac18$ is worth 3, and a one-in-a-million event, about twenty halvings down, is worth 20.

:::think
The forecast for a desert town tomorrow is "sunny" with probability 0.95 and "rain" with probability 0.05. Which weather message would carry more information, and roughly how many bits does each carry?

---

"Rain" is the surprise: $-\log_2 0.05 = 4.32$ bits. "Sunny" is what everyone expected, at $-\log_2 0.95 = 0.074$ bits, which is almost nothing.

A good telemetry system is built around this. Most of the time the message is "nothing happened", which is cheap, and the system should make that common case cost almost no bits at all.
:::

Two things about words. The bit of information theory is a unit of information, and it isn't quite the same as a binary digit, a 0 or 1 on a wire. A binary digit carries *at most* one bit of information, and less if you could have predicted it. And the base 2 is only a convention, chosen to match yes-or-no answers. Another base just changes the unit: natural logarithms give "nats", and one nat is $1/\ln 2 \approx 1.44$ bits.

```problem
id: self-information
level: 1
quick: true
params:
  p: {choice: [0.5, 0.25, 0.1, 0.05, 0.01, 0.001]}
derived:
  I: -log2(p)
prompts:
  - |
    An event has probability ${{p}}$. How many bits of information do you get from learning that it happened?
  - |
    A sensor reports a condition that occurs ${{p}}$ of the time. How many bits does one report of that condition carry?
answer: I
unit: bits
hint: The information is $I = -\log_2 p$. If your calculator only has $\ln$, use $\log_2 x = \ln x/\ln 2$.
solution: |
  The information is the surprise, minus the base-2 logarithm of the probability:

  $$I = -\log_2({{p}}) = {{I:4}}\,\text{bits}$$

  As a check on the scale, a probability of 0.5 would give exactly 1 bit, and every halving of the probability below that adds one more.
```

```problem
id: bits-to-select
type: expression
level: 1
vars: {N: [2, 1024]}
prompt: |
  One of `N` equally likely possibilities is picked. Write the information, in bits, that you gain on learning which one it was (use `log2`).
answer: log2(N)
answerTex: \log_2 N
solution: |
  Each possibility has probability $p = 1/N$, so the surprise of the one that turned up is $I = -\log_2(1/N) = \log_2 N$. With $N = 2^{20}$ that's 20 bits, the twenty questions of the game.
```

## Entropy: the average surprise

A data link isn't one event. It's a source that keeps sending symbols, one after another, and before each arrives we don't know which it will be. So the useful question is how much a symbol tells us *on average*.

Say symbol $i$ turns up with probability $p_i$. Each time it does, it brings its surprise, $\log_2(1/p_i)$ bits, and over a long run a fraction $p_i$ of all the symbols are symbol $i$. So the average surprise per symbol is each surprise weighted by how often it happens, all added up. That average, the expected value of the surprise, is the [[shannon-entropy]]:

$$H = \sum_i p_i\log_2\frac{1}{p_i} = -\sum_i p_i \log_2 p_i \quad\text{bits per symbol}$$

Try it on coins. A fair coin has two outcomes of probability $\tfrac12$, each worth 1 bit, so $H = 1$ bit per toss. A coin that always lands heads has $H = 0$, since there's nothing to learn (the tails term, with $p = 0$, adds nothing, because $p\log_2 p$ goes to zero as $p$ does). In between, a coin that lands heads nine times in ten, $p = 0.9$, has

$$H = -0.9\log_2 0.9 - 0.1\log_2 0.1 = 0.137 + 0.332 = 0.469\ \text{bits}$$

The rare tails is worth 3.3 bits but comes only one time in ten, and the common heads is worth only 0.15 bits. A toss is mostly predictable, so on average it tells you under half a bit. The entropy is largest when the next symbol is hardest to guess: among sources with $N$ symbols, the most it can be is $H = \log_2 N$, when all of them are equally likely, and I'll prove that at the end of this section.

In terms of the game, the entropy is the number of yes-or-no questions you need, on average, to find out the next symbol, if you ask them as cleverly as possible. A skewed source has a low entropy because a clever questioner asks about the likely symbols first.

The drawing shows that questioner at work on four symbols, A, B, C and D, with probabilities $\tfrac12, \tfrac14, \tfrac18, \tfrac18$. Half the time it's A, so the first question is "is it A?", and that settles half of all cases at once. If not, B is now half of what's left, so ask about B. If not again, C and D are equally likely, and one more question splits them. So A takes 1 question, B takes 2, and C and D take 3, and each count is $\log_2(1/p_i)$, the symbol's surprise. Weighting each count by how often it's needed gives the average,

$$\tfrac12(1) + \tfrac14(2) + \tfrac18(3) + \tfrac18(3) = 1.75$$

and since each term is $p_i\log_2(1/p_i)$, that's exactly $H$ for this source. This is where the form $\sum_i p_i\log_2(1/p_i)$ comes from: the questions each symbol needs, times how often it comes up.

I picked a friendly source, though. Every probability is a power of $\tfrac12$, so every question splits the remaining probability exactly in half and the counts come out whole. For other sources whole questions can only approach $H$, and the next section shows how close they get.

::figure[The cleverest questioner for a source with probabilities ½, ¼, ⅛, ⅛. Each symbol is reached after as many questions as its surprise in bits, and the recorded answers are its codeword.]{src="figures/information-entropy-questions.svg" alt="A question tree for a source whose four symbols A, B, C and D have probabilities one half, one quarter, one eighth and one eighth. The first question is whether it is A; if not, whether it is B; if not, whether it is C. A is identified after one question, B after two, C and D after three. Each symbol needs as many questions as its surprise in bits, and recording the answers, yes as 0 and no as 1, gives the codewords 0, 10, 110 and 111."}

Now the largest entropy, as promised. It takes one line, because the logarithm is concave: its graph bends downward, so the average of the logarithms of some numbers is never more than the logarithm of their average (Jensen's inequality). Average the numbers $1/p_i$ with the weights $p_i$:

$$H = \sum_i p_i\log_2\frac{1}{p_i} \;\le\; \log_2\Big(\sum_i p_i\cdot\frac{1}{p_i}\Big) = \log_2 N$$

The sum inside adds 1 once for each of the $N$ symbols, which is why it comes to $N$. The two sides are equal only when the numbers being averaged are all the same, every $1/p_i$ equal, which means all the symbols equally likely.

:::aside[Why "entropy"?]
You'll have recognized the form. It's the Gibbs entropy of statistical mechanics, $S = -k_B \sum p_i \ln p_i$, and the likeness goes deeper than the notation: the physical connection is real, and it's behind the resolution of Maxwell's demon and the energy it costs to erase a bit. Here, though, entropy has a narrower and more practical meaning, how uncertain we are about what a *message source* will send next, measured in bits.
:::

```problem
id: binary-entropy
level: 1
quick: true
params:
  p: {choice: [0.5, 0.2, 0.1, 0.05, 0.02, 0.01]}
derived:
  H: -p * log2(p) - (1 - p) * log2(1 - p)
prompt: |
  A binary source sends a 1 with probability ${{p}}$ and a 0 otherwise. What is its entropy, in bits per symbol?
answer: H
unit: bit/symbol
abs: 0.005
solution: |
  There are two outcomes, with probabilities ${{p}}$ and $1 - {{p}}$, and each contributes its probability times its surprise:

  $$H = -{{p}}\log_2({{p}}) - (1-{{p}})\log_2(1-{{p}}) = {{H:4}}\,\text{bit/symbol}$$

  The nearer $p$ is to 0 or 1, the more predictable the source and the lower its entropy. At $p = 0.5$ it reaches its largest value, 1 bit.
```

```problem
id: entropy-four-symbols
level: 2
cases:
  - {p1: 0.5, p2: 0.25, p3: 0.125, p4: 0.125}
  - {p1: 0.7, p2: 0.15, p3: 0.1, p4: 0.05}
  - {p1: 0.6, p2: 0.2, p3: 0.1, p4: 0.1}
  - {p1: 0.4, p2: 0.3, p3: 0.2, p4: 0.1}
  - {p1: 0.9, p2: 0.05, p3: 0.03, p4: 0.02}
derived:
  h1: -p1 * log2(p1)
  h2: -p2 * log2(p2)
  h3: -p3 * log2(p3)
  h4: -p4 * log2(p4)
  H: h1 + h2 + h3 + h4
prompt: |
  A source sends one of four symbols, with probabilities ${{p1}}$, ${{p2}}$, ${{p3}}$ and ${{p4}}$. What is its entropy, in bits per symbol?
answer: H
unit: bit/symbol
abs: 0.01
solution: |
  Each symbol contributes its probability times its surprise, $-p\log_2 p$. Adding the four contributions,

  $${{h1:3}} + {{h2:3}} + {{h3:3}} + {{h4:3}} = {{H:4}}\,\text{bit/symbol}$$

  To compare, the most four symbols can carry is $\log_2 4 = 2$ bits, and only when all four are equally likely. The more lopsided the probabilities, the further below 2 the entropy comes out.
```

## The source-coding limit

So far entropy is a number we can work out. An engineer cares about it because it says how far a stream of data can be compressed without losing anything. Shannon's [[source-coding|source-coding theorem]] says two things. No lossless code can use fewer than $H$ bits per symbol on average. And codes exist that come within one bit of $H$, and as close as you like if you code long blocks of symbols together instead of one symbol at a time.

We've already built one of those codes without meaning to. Go back to the questioner and write down the answers, 0 for yes and 1 for no. The string of answers that leads to each symbol is its *codeword*:

| Symbol | Probability | Codeword | Length |
|:--:|:--:|:--:|:--:|
| A | 1/2 | 0 | 1 |
| B | 1/4 | 10 | 2 |
| C | 1/8 | 110 | 3 |
| D | 1/8 | 111 | 3 |

The likely symbol gets a short codeword and the rare ones get long ones, which is what you'd want. The tree also hands us a property we need. On a link the codewords arrive back to back, with no commas or gaps, so the receiver has to be able to tell where each one ends. That works if no codeword is the beginning of another, and a code like that is called *prefix-free*. Try reading 0110100. The first 0 is a whole codeword, A. Then 1 isn't a codeword, and neither is 11, but 110 is: C. Then 10 is B, and the last 0 is A. The message was A, C, B, A, and at no point was there any doubt.

Weight each length by how often it's sent and the average length is

$$L = \tfrac12\cdot1 + \tfrac14\cdot2 + \tfrac18\cdot3 + \tfrac18\cdot3 = 1.75\ \text{bits}$$

which is *exactly* the entropy. The obvious code, two bits for every symbol (00, 01, 10, 11), would use 2. And look at the lengths: each one equals its symbol's surprise, $-\log_2 p$. That can only happen because these probabilities are powers of $\tfrac12$, which makes every surprise a whole number.

Why can no code get under $H$, and why can we always get within a bit of it? Both halves of the theorem, $L \ge H$ for every prefix-free code and $L < H + 1$ for a good one, come from one counting fact: a short codeword uses up a big share of all the possible strings, so the codewords can't all be short.

:::derivation[Why $H$ is the floor, and $H + 1$ is within reach]
Think of all the long binary strings a receiver might see. A codeword of length $\ell$ is the beginning of a fraction $2^{-\ell}$ of them: 0 begins half of all strings, 10 a quarter, 110 an eighth. In a prefix-free code no codeword begins another, so no string starts with two different codewords, and these fractions don't overlap. Together they can't add up to more than the whole:

$$\sum_i 2^{-\ell_i} \le 1$$

That's the Kraft inequality. It also works the other way: any lengths that satisfy it belong to some prefix-free code, so to show a code exists we only have to show its lengths obey the inequality. On the table above, $\tfrac12 + \tfrac14 + \tfrac18 + \tfrac18 = 1$, which uses up every string exactly.

*Within one bit.* Round each surprise up to a whole number, $\ell_i = \lceil \log_2(1/p_i)\rceil$. Rounding up makes $\ell_i \ge \log_2(1/p_i)$, so $2^{-\ell_i} \le p_i$, and adding over the symbols gives $\sum_i 2^{-\ell_i} \le \sum_i p_i = 1$. The lengths obey the inequality, so a code with them exists. Rounding up also adds less than one, so each $\ell_i < \log_2(1/p_i) + 1$, and averaging with the weights $p_i$ gives $L < H + 1$.

*Never below $H$.* Take any prefix-free code. Its average length and the entropy are both averages with the weights $p_i$, so subtract them term by term:

$$L - H = \sum_i p_i\Big(\ell_i - \log_2\frac{1}{p_i}\Big)$$

Write $\ell_i$ as $-\log_2 2^{-\ell_i}$. The bracket becomes $-\log_2 2^{-\ell_i} - \log_2(1/p_i)$, and the two logarithms combine into $-\log_2\big(2^{-\ell_i}/p_i\big)$, so

$$L - H = -\sum_i p_i \log_2\frac{2^{-\ell_i}}{p_i}$$

That sum is a weighted average of logarithms, and concavity comes in again, as it did for the largest entropy: the average of the logarithms is at most the logarithm of the average,

$$\sum_i p_i\log_2\frac{2^{-\ell_i}}{p_i} \;\le\; \log_2\sum_i p_i\,\frac{2^{-\ell_i}}{p_i} = \log_2\sum_i 2^{-\ell_i} \;\le\; \log_2 1 = 0$$

where the last step is the Kraft inequality. So the sum is never positive, and with the minus sign in front, $L \ge H$. Equality needs both steps to be equalities, every ratio $2^{-\ell_i}/p_i$ the same and the Kraft sum exactly 1, and together those mean $2^{-\ell_i} = p_i$ for every symbol: each length equal to its surprise, as in the table.
:::

```problem
id: code-average-length
level: 2
cases:
  - {p1: 0.5, p2: 0.25, p3: 0.125, p4: 0.125, l1: 1, l2: 2, l3: 3, l4: 3}
  - {p1: 0.7, p2: 0.15, p3: 0.1, p4: 0.05, l1: 1, l2: 2, l3: 3, l4: 3}
  - {p1: 0.6, p2: 0.2, p3: 0.1, p4: 0.1, l1: 1, l2: 2, l3: 3, l4: 3}
  - {p1: 0.4, p2: 0.3, p3: 0.2, p4: 0.1, l1: 1, l2: 2, l3: 3, l4: 3}
  - {p1: 0.9, p2: 0.05, p3: 0.03, p4: 0.02, l1: 1, l2: 2, l3: 3, l4: 3}
derived:
  L: p1 * l1 + p2 * l2 + p3 * l3 + p4 * l4
  H: -(p1 * log2(p1) + p2 * log2(p2) + p3 * log2(p3) + p4 * log2(p4))
  save: 100 * (1 - L / 2)
prompt: |
  A prefix-free code for four symbols with probabilities ${{p1}}$, ${{p2}}$, ${{p3}}$ and ${{p4}}$ gives them codewords of ${{l1}}$, ${{l2}}$, ${{l3}}$ and ${{l4}}$ bits respectively. What is its average codeword length, in bits per symbol?
answer: L
unit: bit/symbol
abs: 0.01
solution: |
  Each symbol spends its codeword's length every time it's sent, and it's sent with its probability, so weight each length by its probability and add:

  $$L = {{p1}}({{l1}}) + {{p2}}({{l2}}) + {{p3}}({{l3}}) + {{p4}}({{l4}}) = {{L:4}}\,\text{bit/symbol}$$

  The entropy of this source is $H = {{H:4}}$ bits, and no lossless code can average less than that. Against a fixed 2-bit code, this one saves {{save:3}}%.
```

## Huffman's code

Most sources aren't as friendly as that one. A symbol with probability 0.15 has a surprise of 2.74 bits, and there's no such thing as a codeword 2.74 bits long. So we need whole-number lengths that come as close to the surprises as they can, and David Huffman found how to choose them in 1952. No code that handles one symbol at a time does better.

:::think
Huffman's method is to take the two least likely items on the list and merge them into one, whose probability is the sum of theirs, then do the same to the shorter list, and so on until one item is left. The merges build a tree, and reading down the tree gives the code. Try it on $p = (0.7, 0.15, 0.1, 0.05)$. What codeword lengths come out, and how does the average length compare with the entropy, $H = 1.319$ bits?

---

The two least likely are 0.1 and 0.05, so they merge first: $0.05 + 0.1 = 0.15$. That leaves $0.7, 0.15, 0.15$, and now the two least likely are the two 0.15s, the original symbol and the pair we just made. They merge into $0.3$, which leaves $0.7$ and $0.3$ to merge last.

Reading back down the tree, the symbol of probability 0.7 hangs one step below the top, so it gets a 1-bit codeword. The symbol of 0.15 is two steps down and gets 2 bits. The symbols of 0.1 and 0.05, merged first, are deepest, with 3 bits each. The average length is

$$L = 0.7(1) + 0.15(2) + 0.1(3) + 0.05(3) = 1.45\,\text{bits}$$

That's above $H = 1.319$, as the theorem says it has to be, but well below the 2 bits of a fixed-length code, a saving of 27.5%. The difference, $L - H = 0.13$ bits, is the cost of making every codeword a whole number of bits long.
:::

::figure[Huffman's construction for $p = (0.7, 0.15, 0.1, 0.05)$, built from the bottom up by merging the two least likely items. Read from the root down, the branch labels give each symbol its codeword.]{src="figures/information-entropy-huffman.svg" alt="The Huffman tree for four symbols with probabilities 0.7, 0.15, 0.1 and 0.05. First the two least likely, 0.1 and 0.05, merge into a node of 0.15. Then that node and the symbol of 0.15 merge into 0.3. Finally 0.3 and 0.7 merge into the root. Labeling each left branch 0 and each right branch 1 and reading down from the root gives the codewords 0, 10, 110 and 111, of lengths 1, 2, 3 and 3."}

Merging the least likely items first is what pushes the rarest symbols to the bottom of the tree, where the codewords are longest. Put the lengths beside the surprises and you can see how close they stay, given that they must be whole numbers:

| Probability | Surprise, $\log_2(1/p)$ | Codeword length |
|:--:|:--:|:--:|
| 0.7 | 0.51 bits | 1 bit |
| 0.15 | 2.7 bits | 2 bits |
| 0.1 | 3.3 bits | 3 bits |
| 0.05 | 4.3 bits | 3 bits |

The waste is in the first row. The common symbol turns up 70% of the time and spends a whole bit each time, where about half a bit would do. The rarer symbols get codewords a little shorter than their surprises, but they come up too seldom to make up the difference.

## Closing the gap

Whole bits are the trouble, and they hurt most when one symbol dominates. Take the biased coin again, heads with $p = 0.9$, whose entropy we found to be 0.47 bits per toss. A code for one toss at a time needs at least a 1-bit codeword for each, so it can't get below 1 bit per toss, more than twice the entropy.

The fix is to stop coding the tosses one at a time. Take them in pairs, and the four possible pairs have probabilities $0.81$, $0.09$, $0.09$ and $0.01$, divided much more finely than $0.9$ and $0.1$ were. A Huffman code for the pairs gets well under 1 bit per toss (a problem in this lesson's practice works out how far under), and blocks of three or ten tosses come closer still. The other fix is arithmetic coding, which codes a whole message as one long binary fraction and so, in effect, spends fractions of a bit on each symbol. Zip for files, FLAC for audio and the lossless image compression flown on spacecraft are all ways of getting close to $H$, each for the data it was built for.

What a code sends beyond what the source needs is called [[redundancy]]. Measured against the plain fixed-length code, which spends $\log_2 N$ bits on each of $N$ symbols, it's the fraction of those bits that weren't needed, $1 - H/\log_2 N$. For the four-symbol source of the first table that's $1 - 1.75/2 = 0.125$: an eighth of the fixed-length code's bits go on things the receiver could have predicted.

Natural data contain a great deal of redundancy, and it isn't always waste, because it's also what lets a receiver *detect and correct* errors. If every string of bits were a valid and equally likely message, a bit flipped by noise would just turn one message into another, and nobody could tell. The [error-correction lesson](lesson:error-correction) puts redundancy back on purpose, in a form designed for a noisy channel. So the order matters: first compress, to strip out the redundancy that serves no purpose, and then add back the kind that does.

```problem
id: entropy-explain
type: self
level: 2
prompts:
  - |
    Why can't a typical file of random coin-toss bits (each 0 or 1 with equal probability, independently) be compressed, when a file of text can? Answer in terms of entropy.
  - |
    A mission engineer says "compress the telemetry *before* you add the error-correcting code, not after". Explain why, in terms of redundancy.
rubric:
  - Compression removes redundancy (predictability) and brings the stream close to its entropy
  - (For random bits and text) The entropy of a fair-coin bit stream is 1 bit per bit, already the maximum, so there is no redundancy to remove (text is predictable and has an entropy well below its raw bits)
  - (For compressing before coding) Error-correcting codes deliberately add structured redundancy, so adding it first and compressing afterward would remove it again (and compressed data without error correction is fragile)
solution: |
  **If you were asked about random bits and text.** Fair, independent coin-toss bits have an entropy of 1 bit per bit. Each one is a full bit of surprise, the most a binary digit can carry, so there's nothing predictable to squeeze out, and no code can average fewer bits. Text is very predictable (after a "q" nearly always comes a "u"), so its entropy per character is far below the number of bits used to store each character, and a compressor recovers the difference.

  **If you were asked about compressing before coding.** In telemetry, compression strips out the redundancy the source naturally has and leaves a stream that's close to maximally surprising. The error-correcting code then adds back a *designed* amount of redundancy, and that's what protects the data against errors in the channel. Do it the other way round and the compressor sees the designed redundancy as just more predictability and squeezes it out, undoing the protection.
```

```problem
id: block-coding
level: 3
params:
  p: {range: [0.7, 0.95], step: 0.05}
derived:
  H: -p * log2(p) - (1 - p) * log2(1 - p)
  P2: p * p
  P3: p * (1 - p)
  P4: (1 - p) * (1 - p)
  L2: P2 * 1 + P3 * 2 + P3 * 3 + P4 * 3
  perSym: L2 / 2
prompt: |
  A binary source sends a 1 with probability ${{p}}$, independently each time. A code that handles one symbol at a time can't use fewer than 1 bit per symbol. So instead, group the symbols into pairs and give the four possible pairs a Huffman code: the most probable pair (11) gets a 1-bit codeword, one of the two mixed pairs (10) gets 2 bits, and the other mixed pair (01) and the least probable pair (00) get 3 bits each. What average number of bits per original symbol does the pair code use?
answer: perSym
unit: bit/symbol
tolerance: 0.01
hints:
  - The pairs have probabilities $p^2$, $p(1-p)$, $p(1-p)$ and $(1-p)^2$, and the most probable pair gets the shortest codeword.
  - Find the average length per pair, then divide by 2, since each pair is two symbols.
solution: |
  The symbols are independent, so their probabilities multiply. The pair $11$ has probability ${{P2:4}}$, each of $10$ and $01$ has ${{P3:4}}$, and $00$ has ${{P4:4}}$. With lengths 1, 2, 3 and 3 in that order, the average per pair is

  $$L_2 = {{P2:4}}(1) + {{P3:4}}(2) + {{P3:4}}(3) + {{P4:4}}(3) = {{L2:4}}\,\text{bits per pair}$$

  Each pair carries two of the original symbols, so per symbol that's ${{perSym:4}}$ bits. That's down from 1, and closer to the entropy, $H = {{H:4}}$ bits. Longer blocks would come closer still.
```

## What a telemetry stream costs

Now the engineering. The [[data-rate|data rate]] of a stream, in bits per second, is the number of symbols it sends each second times the information each one carries. For a raw sensor stream, where every sample takes as many bits as the converter produces, that's the number of channels times the sample rate times the bits per sample. Compression goes after the last factor, bringing it down toward the entropy.

:::example[An inertial measurement unit]
An inertial measurement unit (IMU) on a launch vehicle has three accelerometer channels and three gyroscope channels, each sampled at 400 Hz with 16-bit samples. What data rate does the raw stream need, and how much could compression save?

---

The raw rate is six channels times 400 samples a second times 16 bits:

$$R = 6 \times 400 \times 16 = 38{,}400\,\text{bit/s}$$

That's before any framing or headers are added.

What compression can do depends on how the numbers behave. During a quiet coast not much is happening, and each sample is nearly the same as the one before, so instead of the sample we send the *difference* from the previous one, which is almost always tiny. Suppose the difference is 0 nine times in ten, $\pm1$ count with probability 0.04 each, and $\pm2$ counts with probability 0.01 each. (I've made these numbers up to show the idea; a real sensor's would differ.) Its entropy is

$$H = -0.9\log_2 0.9 - 2(0.04)\log_2 0.04 - 2(0.01)\log_2 0.01 = 0.64\,\text{bits per sample}$$

with 0.14 bits coming from the zeros, 0.37 from the $\pm1$s and 0.13 from the $\pm2$s. Against 16 raw bits that's a ratio of about 25 to 1 in the quiet phases.

The quiet doesn't last. In a violent phase of flight, such as the passage through maximum dynamic pressure (max-q) during ascent, the differences are large and the entropy climbs back up. So the compression ratio changes through the flight, and the telemetry system needs buffers and framing that can carry a variable rate.
:::

All of this is lossless: the ground gets back exactly the samples that went in. A mission can also choose *lossy* compression, which throws away detail that people or algorithms downstream don't need, as JPEG-style image codecs do. The theory of how many bits a given distortion needs is called rate-distortion theory, and it's beyond this lesson. Either way, the bits that cross the link should be the surprising ones.

```problem
id: telemetry-entropy
level: 2
params:
  fs: {range: [20, 200], step: 10}
  p0: {range: [0.8, 0.98], step: 0.02}
derived:
  raw: 12 * fs
  q: (1 - p0) / 4
  H: -p0 * log2(p0) - 4 * q * log2(q)
  Rmin: fs * H
  ratio: raw / Rmin
prompt: |
  A temperature sensor is sampled at ${{fs}}\,\text{Hz}$ by a 12-bit converter. Each reading differs from the one before by a small step: the difference is 0 with probability ${{p0}}$, and otherwise it takes one of four other values, all equally likely. If you send the differences with an ideal code, what is the lowest average bit rate, in bit/s, at which the stream can be sent losslessly?
answer: Rmin
unit: bit/s
tolerance: 0.03
hints:
  - Find the entropy of the difference first. One value has probability $p_0$, and the other four have probability $(1-p_0)/4$ each.
  - Multiply the entropy, in bits per sample, by the number of samples per second.
solution: |
  The four nonzero differences share what's left of the probability equally, so each has $q = (1 - {{p0}})/4 = {{q:4}}$. The entropy of the difference is then

  $$H = -{{p0}}\log_2({{p0}}) - 4\,q\log_2 q = {{H:4}}\,\text{bit/sample}$$

  An ideal code averages that many bits per sample, and there are ${{fs}}$ samples every second:

  $$R_{\min} = {{fs}}\times{{H:4}} = {{Rmin:4}}\,\text{bit/s}$$

  The raw 12-bit stream would need ${{raw}}\,\text{bit/s}$, so ideal coding compresses it by about {{ratio:3}} to 1.
```

:::recap
- The information in an event is its surprise, $-\log_2 p$ bits. One bit is what one fair yes-or-no answer tells you.
- The entropy $H = -\sum p_i\log_2 p_i$ is the average surprise per symbol. It's at most $\log_2 N$, reached when all $N$ symbols are equally likely, and it's low for a skewed source.
- No lossless code averages fewer than $H$ bits per symbol. Huffman codes come within one bit, and coding longer blocks comes closer.
- Redundancy is predictability. Compression removes the natural kind, and error-correcting codes add a designed kind back: compress first, then protect.
- A raw telemetry stream costs channels × sample rate × bits per sample, and good coding sends only the surprising bits.
- The next lesson asks [how many bits per second](lesson:channel-capacity) a noisy channel can carry.
:::
