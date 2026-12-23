---
id: error-correction
title: Error-Correcting Codes
summary: How structured redundancy lets a receiver repair the errors that noise causes, and how close practical codes come to the Shannon limit.
minutes: 105
prereqs:
  - channel-capacity
exercises:
  - channel-capacity
  - em-waves
objectives:
  - Encode a Hamming(7,4) word, and find and correct a single flipped bit in this code or a longer one built the same way
  - Say from a code's minimum distance what it can detect and what it can correct, and what becomes of the errors it can't
  - Turn code rate and coding gain into data rate, bandwidth, power or distance
  - Say what convolutional, Reed–Solomon, turbo and LDPC codes are each good at, and size a Reed–Solomon scheme for a burst of errors
  - Choose between retransmission and forward error correction, with numbers
practice:
  - finish-the-fifteen
  - hamming-encode
  - scrub-the-memory
  - old-probe-new-code
  - code-or-ask-again
  - ride-out-the-dropout
  - turn-the-code-off
terms:
  - error-correcting-code
  - hamming-code
  - code-rate
  - coding-gain
  - forward-error-correction
  - low-density-parity-check-code
  - reed-solomon-code
  - parity-bit
  - hamming-distance
  - syndrome
  - convolutional-code
  - turbo-code
notes: "Hamming(7,4) fully worked, with a widget in which the reader flips a bit and watches the syndrome locate
  it. Voyager: convolutional + Reed–Solomon. Light-time makes retransmission impractical in deep space, hence FEC.
  Widget hamming-syndrome (comms)."
---

Voyager 1 is more than 160 AU from the Earth, and by the time its radio signal reaches one of the big dishes here it has a power of a few times $10^{-19}\,\text{W}$, which is weaker than the hiss of thermal noise in the receiver itself. So a good many of the bits that come out of the receiver are wrong, and for this link that's normal.

The data come out clean all the same. Nobody asks Voyager to repeat itself, either, because the request and the reply would take the better part of two days. What the spacecraft does is send *more* bits than the message needs, arranged so that the receiver can work out for itself which ones the noise has flipped.

That ought to sound suspicious. The extra bits cross the same noise as the message bits and get hit just as often. How can adding bits that might be wrong help you repair the ones that are? One small code, small enough to do entirely by hand, shows how.

## Redundancy that can be used

In [the lesson on channel capacity](lesson:channel-capacity) the Shannon–Hartley theorem made us a strange promise. A channel of bandwidth $B$ and signal-to-noise ratio $S/N$ has a capacity

$$C = B\log_2\!\left(1 + \frac{S}{N}\right)$$

and at any rate below $C$ the error rate can be made as small as we like, even though the noise is still there, flipping bits. The theorem doesn't say how. That part is done by an [[error-correcting-code|error-correcting code]]. Instead of sending the message bits on their own, the transmitter appends extra bits computed from them, and the receiver checks whether the whole word is consistent with itself.

The crudest code there is says everything three times. Send $000$ for a 0 and $111$ for a 1, and let the receiver take a majority vote, so that one flipped bit is outvoted by the other two. It works, and it's expensive, since we send three bits for every bit of message. That cost is the [[code-rate]],

$$r = \frac{k}{n}$$

where $k$ message bits go in and $n$ code bits come out. Repetition has $r = 1/3$. We'd like a better rate that still corrects errors, and for that we need to see what it is about $000$ and $111$ that makes the vote work.

It's how far apart they are. The [[hamming-distance]] between two strings of bits of the same length is the number of places where they differ, so $000$ and $111$ are a distance 3 apart, and $000$ and $010$ a distance 1. A code is a list of *allowed* words, the codewords, and its minimum distance $d_{\min}$ is the smallest distance between any two of them. For repetition, $d_{\min} = 3$.

:::think
Two codewords are $d_{\min} = 3$ apart, and one bit flips on the way. How can the receiver tell which codeword was sent? And what goes wrong if two bits flip?

---

With one flip, the word that arrives is a distance 1 from the codeword that was sent. It must be at least 2 from every other codeword, because if it were 1 from another, those two codewords would be no more than 2 apart, and they're 3 apart. So the receiver picks the nearest codeword, and that's the right one.

With two flips the received word is 2 from the true codeword, and it may now be only 1 from a *different* one. The decoder still picks the nearest codeword, so it picks the wrong one, and nothing in the result tells it so.
:::

In the smallest case we can see it all at once. Put the eight 3-bit words at the corners of a cube, joining two corners by an edge when their words differ in one bit. The Hamming distance between two words is then the number of edges on the shortest path between them. The codewords $000$ and $111$ sit at opposite corners, three edges apart, and a decoder that picks the nearest codeword splits the cube into two groups, each codeword with the three corners next to it. One flip moves the received word along one edge and leaves it in the right group. Two flips carry it into the other group, and the decoder "corrects" it, confidently, to the wrong codeword.

::figure[The eight 3-bit words as the corners of a cube; neighbors differ in one bit. Each codeword of the repetition code, with the three words one flip from it, forms a group, and the two groups don't overlap.]{src="figures/error-correction-cube.svg" alt="All eight 3-bit words drawn as the corners of a cube, with an edge joining any two words that differ in one bit. The two codewords of the repetition code, 000 and 111, sit at opposite corners, three edges apart. The three words one flip from 000 are shaded with it, and the three words one flip from 111 are shaded with that codeword. The two groups do not overlap and together cover every corner, so a single flip is always decoded correctly, while two flips land in the other codeword's group."}

## How many errors a code can fix

The cube works for any code, though we can't draw it past three bits. Around each codeword, imagine a ball holding every word within $t$ flips of it. If no two balls overlap, a word with $t$ or fewer errors is still inside the ball of the codeword that was sent, and a decoder that picks the nearest codeword can't go wrong. So how big can $t$ be? A word inside two balls at once would be within $t$ of two codewords, and those two would then be no more than $2t$ apart. But no two codewords are closer than $d_{\min}$.

:::think
Take $d_{\min}$ to be odd, as it is for the repetition code. What's the largest number of flips $t$ that is certain to be corrected?

```formula
lhs: t
answer: (dmin - 1) / 2
vars: [dmin]
symbols:
  dmin: 'd_{\min}'
catch:
  - answer: dmin / 2
    say: That's where two balls just touch, and with an odd distance it isn't a whole number of flips. What's the largest whole number below it?
  - answer: dmin - 1
    say: With that many flips the receiver can still see that something is wrong. Is the word still nearest to the codeword that was sent?
```

---

The balls stay separate as long as $2t < d_{\min}$. With $d_{\min}$ odd, the largest whole number that satisfies that is $(d_{\min}-1)/2$.

If $d_{\min}$ is even, $(d_{\min}-1)/2$ ends in a half, and since flips come whole we have to round down. The brackets $\lfloor\;\rfloor$ mean "round down", and with them one formula does for both:

$$t = \left\lfloor \frac{d_{\min}-1}{2} \right\rfloor$$
:::

For the repetition code, $d_{\min} = 3$ gives $t = 1$, the single flip we watched it fix.

Detecting an error asks for less. The receiver only has to notice that what arrived isn't a codeword, and it takes at least $d_{\min}$ flips to turn one codeword into another, so any $d_{\min}-1$ or fewer flips get noticed. A code with minimum distance $d_{\min}$ therefore **detects** up to $d_{\min}-1$ errors but **corrects** only $\lfloor (d_{\min}-1)/2 \rfloor$. Run as a detector, the repetition code notices one or two flips; run as a corrector, it fixes one.

```problem
id: hamming-distance-t
level: 1
quick: true
params:
  dmin: {choice: [3, 5, 7, 9, 11]}
derived:
  t: floor((dmin - 1) / 2)
  det: dmin - 1
prompt: |
  A block code has minimum Hamming distance $d_{\min} = {{dmin}}$. What is the largest number of bit errors per codeword that it is *guaranteed* to correct?
answer: t
abs: 0.5
solution: |
  The balls of radius $t$ around the codewords mustn't overlap, which needs $2t < d_{\min}$, so

  $$t = \left\lfloor \frac{d_{\min}-1}{2} \right\rfloor = \left\lfloor \frac{ {{det}} }{2} \right\rfloor = {{t}}$$

  As a detector, the same code would notice up to $d_{\min}-1 = {{det}}$ errors.
```

The cheapest code of all adds a single [[parity-bit]], one extra bit chosen so that the number of 1s in the word is even. Change any one bit and the count goes odd, so two codewords must differ in at least two places, and $d_{\min} = 2$. By our rule it detects one error and corrects none, and that's just how it behaves: it tells you something is wrong but not *where*.

Finding where takes more checks, arranged with some care. Richard Hamming, at Bell Labs, came to the problem out of frustration. He'd leave long jobs running on the computers over the weekend, and a single bad bit would make one fail. If a machine could notice a bad bit, he reasoned, it ought to be able to work out which one, and in 1950 he published the neatest arrangement of checks for doing it.

## Hamming(7,4): the syndrome locates the error

The [[hamming-code]] we'll use takes $k = 4$ data bits, $d_1 d_2 d_3 d_4$, and adds three parity bits to make a word of $n = 7$. Everything clever about it is in where the bits go. Number the positions 1 to 7 and write each number in binary:

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| Binary | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
| Holds | $p_1$ | $p_2$ | $d_1$ | $p_4$ | $d_2$ | $d_3$ | $d_4$ |

The parity bits go in the positions that are powers of two, 1, 2 and 4, whose binary numbers have a single 1. Each one checks the positions whose binary number has a 1 in the same place as its own:

- $p_1$ checks positions 1, 3, 5, 7 (the binary number ends in 1)
- $p_2$ checks positions 2, 3, 6, 7 (the middle bit is 1)
- $p_4$ checks positions 4, 5, 6, 7 (the leading bit is 1)

No two positions have the same binary number, so no two are watched by the same set of checks. That's the whole design, and the decoder will lean on it.

To encode, we choose each parity bit so that its group has an even number of 1s. Take $p_1$. Its group is positions 1, 3, 5 and 7, which apart from $p_1$ itself hold $d_1$, $d_2$ and $d_4$. If those three contain an odd number of 1s, $p_1$ has to be 1 to make the count even, and if they contain an even number, $p_1$ is 0. That's addition modulo 2, written $\oplus$, which on single bits is the exclusive-or, XOR: $0 \oplus 0 = 0$, $0 \oplus 1 = 1 \oplus 0 = 1$, and $1 \oplus 1 = 0$. Reading the other two groups off the table the same way,

$$p_1 = d_1 \oplus d_2 \oplus d_4, \qquad p_2 = d_1 \oplus d_3 \oplus d_4, \qquad p_4 = d_2 \oplus d_3 \oplus d_4$$

You don't need to memorize these. They come straight off the table whenever you want them.

To decode, the receiver does the same three sums on whatever arrived, parity bits included. For each group it writes down 0 if the group comes out even, as it should, and 1 if it comes out odd, which means something in that group is wrong. Read as a binary number $s_4 s_2 s_1$, the three results are the [[syndrome]].

:::think
Suppose exactly one bit flips, at position 5 (binary 101). Which of the three checks will fail, and what will the syndrome be?

---

Position 5 is in the groups of $p_1$ and $p_4$ and not in the group of $p_2$, so those two checks fail and the third passes: $s_1 = 1$, $s_2 = 0$, $s_4 = 1$. The syndrome is $s_4 s_2 s_1 = 101$, which is 5 in binary. It's **the position of the error**.

Is that luck? Try position 6, binary 110. It's in the groups of $p_2$ and $p_4$ only, so the syndrome is $110$, which is 6. The same happens at every position, and the reason lies in how the groups were chosen.
:::

:::example[Encode, corrupt, repair]
We send the data $d_1 d_2 d_3 d_4 = 1\,0\,1\,1$. Find the codeword, flip position 5, and decode.

---

Encoding comes first. Each parity bit is the XOR of the three data bits in its group: $p_1 = 1 \oplus 0 \oplus 1 = 0$, $p_2 = 1 \oplus 1 \oplus 1 = 1$, $p_4 = 0 \oplus 1 \oplus 1 = 0$. Putting the seven bits in the order $p_1 p_2 d_1 p_4 d_2 d_3 d_4$ gives the codeword

$$0\,1\,1\,0\,0\,1\,1$$

Now the noise flips position 5 from 0 to 1, and the receiver gets $0\,1\,1\,0\,\mathbf{1}\,1\,1$. It doesn't know which bit was hit. All it can do is recompute the three groups on the word it has:

- positions 1, 3, 5, 7: $0 \oplus 1 \oplus 1 \oplus 1 = 1$, so $s_1 = 1$
- positions 2, 3, 6, 7: $1 \oplus 1 \oplus 1 \oplus 1 = 0$, so $s_2 = 0$
- positions 4, 5, 6, 7: $0 \oplus 1 \oplus 1 \oplus 1 = 1$, so $s_4 = 1$

The syndrome is $s_4 s_2 s_1 = 101$, and it points at position 5.

The receiver flips position 5 back and has $0\,1\,1\,0\,0\,1\,1$ again. Read the data out of positions 3, 5, 6 and 7 and you get $1\,0\,1\,1$, which is what we sent. Had the syndrome come out $000$, every check would have passed and there'd have been nothing to fix.
:::

```problem
id: hamming-locate
level: 1
quick: true
params:
  r1: {int: [0, 1]}
  r2: {int: [0, 1]}
  r3: {int: [0, 1]}
  r4: {int: [0, 1]}
  r5: {int: [0, 1]}
  r6: {int: [0, 1]}
  r7: {int: [0, 1]}
derived:
  s1: mod(r1 + r3 + r5 + r7, 2)
  s2: mod(r2 + r3 + r6 + r7, 2)
  s4: mod(r4 + r5 + r6 + r7, 2)
  pos: s1 + 2 * s2 + 4 * s4
prompt: |
  A Hamming(7,4) receiver gets the word $r_1 r_2 r_3 r_4 r_5 r_6 r_7 = {{r1}}\,{{r2}}\,{{r3}}\,{{r4}}\,{{r5}}\,{{r6}}\,{{r7}}$ (parity bits at positions 1, 2 and 4, even parity). Assuming at most one bit was flipped, which position was it? Enter 0 if the word is already a valid codeword.
answer: pos
abs: 0.5
hints:
  - Work out the three group parities. $s_1$ uses positions 1, 3, 5, 7; $s_2$ uses 2, 3, 6, 7; $s_4$ uses 4, 5, 6, 7. Then read $s_4 s_2 s_1$ as a binary number.
solution: |
  Add up each group modulo 2. A 1 means the group has an odd number of 1s, so its check fails:

  $s_1 = {{r1}} \oplus {{r3}} \oplus {{r5}} \oplus {{r7}} = {{s1}}$

  $s_2 = {{r2}} \oplus {{r3}} \oplus {{r6}} \oplus {{r7}} = {{s2}}$

  $s_4 = {{r4}} \oplus {{r5}} \oplus {{r6}} \oplus {{r7}} = {{s4}}$

  Read as a binary number, the syndrome $s_4 s_2 s_1 = {{s4}}{{s2}}{{s1}}$ is ${{pos}}$. That's the position of the flipped bit, and 0 means that no bit was flipped.
```

```problem
id: hamming-encode
level: 2
params:
  d1: {int: [0, 1]}
  d2: {int: [0, 1]}
  d3: {int: [0, 1]}
  d4: {int: [0, 1]}
derived:
  p1: mod(d1 + d2 + d4, 2)
  p2: mod(d1 + d3 + d4, 2)
  p4: mod(d2 + d3 + d4, 2)
  word: p1 * 64 + p2 * 32 + d1 * 16 + p4 * 8 + d2 * 4 + d3 * 2 + d4
prompt: |
  Encode the data bits $d_1 d_2 d_3 d_4 = {{d1}}\,{{d2}}\,{{d3}}\,{{d4}}$ with Hamming(7,4), even parity, in the order $p_1 p_2 d_1 p_4 d_2 d_3 d_4$. Give the 7-bit codeword *as a decimal number*, reading it as binary with position 1 as the most significant bit. (For example, $0110011$ is 51.)
answer: word
abs: 0.5
hints:
  - $p_1$ covers $d_1, d_2, d_4$; $p_2$ covers $d_1, d_3, d_4$; $p_4$ covers $d_2, d_3, d_4$.
solution: |
  Each parity bit is the XOR of the three data bits it covers: $p_1 = {{d1}} \oplus {{d2}} \oplus {{d4}} = {{p1}}$, $\;p_2 = {{d1}} \oplus {{d3}} \oplus {{d4}} = {{p2}}$, $\;p_4 = {{d2}} \oplus {{d3}} \oplus {{d4}} = {{p4}}$.

  In the order $p_1 p_2 d_1 p_4 d_2 d_3 d_4$ the codeword is ${{p1}}\,{{p2}}\,{{d1}}\,{{p4}}\,{{d2}}\,{{d3}}\,{{d4}}$, which as a binary number is ${{word}}$.
```

## Why the syndrome is an address

Draw each parity group as a circle. Three overlapping circles enclose seven regions, and the groups put the seven positions one to a region, because a position is inside the circle of $p_1$, $p_2$ or $p_4$ exactly when its binary number has that bit set. Position 7, binary 111, is inside all three circles; positions 3, 5 and 6 are where two overlap; the parity bits at 1, 2 and 4 each sit alone in their own.

::figure[The three parity groups as overlapping circles, with the received word of the example filled in. The two circles holding an odd number of 1s fail; the only position inside both of them and outside the passing circle is position 5.]{src="figures/error-correction-venn.svg" alt="The Hamming(7,4) code as three overlapping circles, one for each parity check. Each of the seven regions holds one position: positions 1, 2 and 4, the parity bits, lie in one circle each; positions 3, 5 and 6 lie where two circles overlap; position 7 lies in all three. The received word of the example, 0 1 1 0 1 1 1, is filled in. The circles of checks p1 and p4 contain an odd number of 1s and fail; p2's circle is even. The only position inside both failing circles and outside the passing one is position 5, the flipped bit."}

Now flip one bit. Every circle that contains it goes odd and fails, and every other circle stays even. So the failed checks say which region the bad bit is in, and the region's binary label is its position. This works for a parity bit too: a flip at position 2 fails only the check of $p_2$, and the syndrome $010$ sends the decoder to repair the parity bit itself.

Two flips are another matter. A check fails when exactly one of the two flipped bits is in its circle, so the syndrome comes out as the two positions' binary numbers XORed together. For two different positions that's never zero and never either of them, so it points at a third bit that was perfectly fine, and the decoder flips that one too. Try both cases below.

::widget{name="hamming-syndrome"}

How far apart are the codewords? Hamming(7,4) corrects every single flip, so $t = \lfloor (d_{\min}-1)/2 \rfloor$ is at least 1, and its $d_{\min}$ must be at least 3. It's no more than 3, either: the data $1000$ encode to $1110000$ ($p_1 = p_2 = 1$, $p_4 = 0$), which is three bits from the $0000000$ that $0000$ encodes to. So $d_{\min} = 3$, and the code corrects one error and no more. Its rate is $4/7 \approx 0.57$, much better than the $1/3$ of repetition.

It also wastes nothing. There are $2^4 = 16$ codewords, each with 7 neighbors one flip away, so each codeword's ball of radius 1 holds $1 + 7 = 8$ words. And $16 \times 8 = 128 = 2^7$, which is every 7-bit word there is. Whatever arrives is either a codeword or one flip from exactly one codeword. A code whose balls fill the space like this, with no gaps and no overlaps, is called *perfect*, and very few codes manage it.

Nothing in the design is special to three checks. Take $m$ of them, number the positions in binary as before, and put the parity bits at 1, 2, 4, 8 and so on. Every single flip, wherever it is, has to make its own pattern of passes and failures.

:::think
With $m$ checks, what's the longest word that will work?

```formula
lhs: n
answer: 2 ^ m - 1
vars: [m]
catch:
  - answer: 2 ^ m
    say: That's how many patterns there are. Is there one that no flip may use?
  - answer: 2 ^ m - 1 - m
    say: That counts the data bits. A parity bit can be flipped too, and it needs a pattern of its own.
```

---

Each check either passes or fails, so $m$ of them can come out in $2^m$ ways. One of those, all of them passing, has to mean that nothing is wrong, and the rest can each stand for one position:

$$n = 2^m - 1$$

Three checks give the 7 we have. Four give 15, of which 11 carry data, and ten give 1,023. The number of checks grows only as the logarithm of the length, so for a long word they cost next to nothing. But a long word is also more likely to be hit twice, and this code can't stand that.
:::

```problem
id: hamming-family-rate
level: 1
params:
  m: {int: [3, 8]}
derived:
  n: 2 ^ m - 1
  k: 2 ^ m - 1 - m
  rate: k / n
prompt: |
  The Hamming family has block length $n = 2^m - 1$ and $m$ parity bits, so $k = n - m$. For $m = {{m}}$, what is the code rate $k/n$?
answer: rate
tolerance: 0.01
solution: |
  The block length is $n = 2^{ {{m}} } - 1 = {{n}}$, and taking away the ${{m}}$ parity bits leaves $k = {{n}} - {{m}} = {{k}}$, so $r = {{k}}/{{n}} = {{rate:3}}$.

  Longer Hamming codes have better rates, since the parity bits grow only as the logarithm of the length. But they still correct only one error per block, so they're used in memory chips and for short words, and not for deep space.
```

```problem
id: finish-the-fifteen
level: 1
params:
  a1: {int: [0, 1]}
  a2: {int: [0, 1]}
  a3: {int: [0, 1]}
  a4: {int: [0, 1]}
  a5: {int: [0, 1]}
  a6: {int: [0, 1]}
  a7: {int: [0, 1]}
  a8: {int: [0, 1]}
  a9: {int: [0, 1]}
  a10: {int: [0, 1]}
  a11: {int: [0, 1]}
  a12: {int: [0, 1]}
  a13: {int: [0, 1]}
  a14: {int: [0, 1]}
  a15: {int: [0, 1]}
derived:
  c1: a1 + a3 + a5 + a7 + a9 + a11 + a13 + a15
  c2: a2 + a3 + a6 + a7 + a10 + a11 + a14 + a15
  c4: a4 + a5 + a6 + a7 + a12 + a13 + a14 + a15
  c8: a8 + a9 + a10 + a11 + a12 + a13 + a14 + a15
  s1: mod(c1, 2)
  s2: mod(c2, 2)
  s4: mod(c4, 2)
  s8: mod(c8, 2)
  pos: s1 + 2 * s2 + 4 * s4 + 8 * s8
require: s4 + s8 > 0
prompt: |
  This one is half done, and you finish it.

  A flight computer guards its memory with a longer Hamming code. It has 15 positions, numbered in binary from 0001 to 1111, with parity bits at 1, 2, 4 and 8. Each parity bit checks the positions whose binary number has a 1 in the same place as its own, and makes the number of 1s among them even. This word has just been read back, and at most one of its bits has flipped:

  | Position | 1 to 5 | 6 to 10 | 11 to 15 |
  |:--|:--:|:--:|:--:|
  | Bits | ${{a1}}\;{{a2}}\;{{a3}}\;{{a4}}\;{{a5}}$ | ${{a6}}\;{{a7}}\;{{a8}}\;{{a9}}\;{{a10}}$ | ${{a11}}\;{{a12}}\;{{a13}}\;{{a14}}\;{{a15}}$ |

  **First,** the check at position 1 covers the odd positions: 1, 3, 5, 7, 9, 11, 13, 15. They hold ${{c1}}$ ones, so $s_1 = {{s1}}$.

  **Second,** the check at position 2 covers 2, 3, 6, 7, 10, 11, 14, 15. They hold ${{c2}}$ ones, so $s_2 = {{s2}}$.

  **Third,** work out which positions the other two checks cover, do the same with them, and say which position has to be flipped back.
answer: pos
abs: 0.4
hints:
  - The check at position 4, binary 0100, covers every number with a 1 in that place, starting with 4, 5, 6 and 7. Which four more are there up to 15?
  - Read $s_8 s_4 s_2 s_1$ as a binary number.
solution: |
  The check at 4 (0100) covers the numbers with a 4 in their binary make-up: 4, 5, 6, 7, 12, 13, 14, 15. They hold ${{c4}}$ ones, so $s_4 = {{s4}}$.

  The check at 8 (1000) covers 8 to 15. They hold ${{c8}}$ ones, so $s_8 = {{s8}}$.

  The syndrome is $s_8 s_4 s_2 s_1 = {{s8}}{{s4}}{{s2}}{{s1}}$, and its 1s stand for 8, 4, 2 and 1 from left to right, so it reads ${{pos}}$. That's the position to flip back.

  Twice the length took one more check, and nothing else about the decoder changed.
```

```problem
id: scrub-the-memory
level: 3
params:
  W: {choice: [8, 16, 32]}
  ui: {choice: [5, 10, 20]}
  Y: {choice: [2, 3, 5]}
derived:
  u: ui * 1e-7
  lost: 741 * u ^ 2
  day: W * 1e6 * lost
  year: day * 365
  mission: year * Y
  hrs: 24 / mission
require: [hrs > 0.2, hrs < 20]
prompt: |
  In orbit, energetic particles now and then flip a bit in a computer's memory. This one stores each 32-bit word in 39 bits: a Hamming code with one more parity bit, which brings its minimum distance to 4. Flips pile up if nobody looks, so a small circuit goes through the whole memory at regular intervals, reads every word, corrects what it can and writes it back. That's called scrubbing.
steps:
  - ask: |
      Between one scrub and the next, each bit flips with a small probability $p$, independently of the others. What's the probability that a word of $n$ bits has collected just enough flips that the code can no longer put it right? With $p$ this small you can leave out the chance that the other bits stayed as they were, since that's as good as 1, and the chance of still more flips, which is tiny.
    lhs: P_{\text{lost}}
    answer: n * (n - 1) / 2 * p ^ 2
    vars: {n: [10, 100], p: [0.0001, 0.01]}
    catch:
      - {answer: n * p, say: "That's the chance of a single flip. What does a code with a minimum distance of 4 do with one of those?"}
      - {answer: n * (n - 1) * (n - 2) / 6 * p ^ 3, say: "That's three flips. How many does a minimum distance of 4 let the code correct for certain?"}
      - {answer: p ^ 2, say: "That's the chance for one particular pair of bits. How many pairs are there in the word?"}
      - {answer: n * (n - 1) * p ^ 2, say: "That counts every pair twice, once in each order."}
      - {answer: n ^ 2 * p ^ 2, say: "A bit can't pair up with itself, and each pair should count once."}
      - {answer: n * (n - 1) / 2 * p ^ 2 * (1 - p) ^ (n - 2), say: "That's exact. Now drop the last factor, which is as good as 1 for the tiny p we have here."}
    hints:
      - With $d_{\min} = 4$, how many flips is the code certain to correct? One more than that and the word is lost.
      - Two particular bits both flip with probability $p^2$. In how many ways can you choose the two?
    solution: |
      With $d_{\min} = 4$ the code corrects $\lfloor (4-1)/2 \rfloor = 1$ flip. It notices two but can't tell which two they were, so the second flip is the one that loses the word.

      Two particular bits both flip with probability $p^2$. There are $n$ ways to choose the first and $n - 1$ to choose the second, and that counts every pair twice, so there are $n(n-1)/2$ pairs:

      $$P_{\text{lost}} \approx \frac{n(n-1)}{2}\,p^2$$
  - ask: |
      The memory holds ${{W}}$ million words of 39 bits, and in this orbit a given bit flips with a probability of ${{u}}$ a day. It's scrubbed once a day. How many words does it lose in a year of 365 days, on average?
    answer: year
    unit: words
    hints:
      - Find the chance for one word in one day first, with $n = 39$. Then count words and days.
    solution: |
      For one word on one day, with $39 \times 38/2 = 741$ pairs,

      $$P_{\text{lost}} = 741 \times ({{u}})^2 = {{lost}}$$

      There are ${{W}}$ million words and 365 days, so the memory loses ${{lost}} \times {{W}}\times10^6 \times 365 \approx {{year:3}}$ words a year.
  - ask: |
      The mission lasts ${{Y}}$ years, and its designers will accept one lost word in all that time, on average. What's the longest they can leave between scrubs, in hours?
    answer: hrs
    unit: h
    tolerance: 0.03
    hints:
      - Scrub twice as often and $p$ halves. What happens to $P_{\text{lost}}$, and how many more scrubs are there in a year?
    solution: |
      At one scrub a day the mission would lose ${{year:4}} \times {{Y}} \approx {{mission:4}}$ words, and we want 1. So how does the loss depend on the interval? Make it ten times shorter, and $p$ is ten times smaller, so each scrub finds a hundred times fewer double flips. But there are ten times as many scrubs. All in all the loss falls by ten, in proportion to the interval:

      $$\frac{24\,\text{h}}{ {{mission:4}} } \approx {{hrs:3}}\,\text{h}$$

      The code hasn't changed at all here. It can stand one flip in each word, and scrubbing sees to it that the second one seldom arrives before the first has been cleaned up.
```

## What a code gains: rate, gain and the limit

Redundancy isn't free. A code of rate $r$ sends $1/r$ code bits for every message bit, so either the link signals $1/r$ times faster, which takes $1/r$ times the bandwidth, or, at fixed bandwidth, the message gets through only $r$ times as fast.

There's a less obvious cost in energy. Hold the transmitter power fixed, and say the receiver collects $P$ watts of it. At a message rate of $R_b$ bits per second, each message bit gets an energy $E_b = P/R_b$. The code bits have to share the same power.

:::think
How much energy does each *code* bit get, in terms of $E_b$ and the code rate $r$?

```formula
lhs: E_s
answer: r * Eb
vars: [r, Eb]
symbols: {Eb: E_b}
catch:
  - answer: Eb / r
    say: That makes a code bit stronger than an uncoded one. Are there more bits to feed now, or fewer?
```

---

They go out $1/r$ times faster, at $R_b/r$ of them a second, so each one gets

$$E_s = \frac{P}{R_b/r} = r\,\frac{P}{R_b} = r\,E_b$$
:::

So a rate-½ code is decoded from bits half as strong as the uncoded bits would have been. If you stopped there you'd expect coding to lose, since the demodulator now makes *more* mistakes than it would without the code, and the code has to repair all of them before it shows any profit.

It does show a profit, and a big one, because the decoder never judges a bit on its own; it uses the structure of the code, every bit cross-checked against others. To measure how big, we plot the error rate against [[eb-n0|$E_b/N_0$]] $= P/(N_0 R_b)$, the energy per *message* bit over the noise density, from [the capacity lesson](lesson:channel-capacity). That's the fair measure, because it charges the code for its overhead. A good code's curve lies far to the left of the uncoded one, and the horizontal gap between them at a chosen error rate is the [[coding-gain]]:

$$G_{\text{coding}} = \left(\frac{E_b}{N_0}\right)_{\text{uncoded}} - \left(\frac{E_b}{N_0}\right)_{\text{coded}} \quad [\text{dB}]$$

Since $E_b/N_0 = P/(N_0R_b)$, we can spend that gain, at the same error rate, on less transmitter power, on a smaller antenna collecting less of it, or on a higher $R_b$, which gets the same data down in less time.

How much is there to gain? The [modulation lesson](lesson:modulation) found that uncoded [[binary-phase-shift-keying|BPSK]] has a [[bit-error-rate]] of $Q(\sqrt{2E_b/N_0})$, where $Q$ is the Gaussian tail probability. For an error rate of $10^{-5}$ the argument has to be about 4.26, so $E_b/N_0 \approx 4.26^2/2 \approx 9.1$, which is about $9.6\,\text{dB}$. At the other end sits the [[shannon-limit|Shannon limit]] for unlimited bandwidth: nothing works reliably below $E_b/N_0 = \ln 2 \approx 0.693$, or $-1.59\,\text{dB}$. The room between them is $9.6 + 1.59 = 11.2\,\text{dB}$, a power ratio of $10^{1.12} \approx 13$, and that's what coding can recover. I'm being slightly generous with that 11 dB. All of it would take a code of vanishingly low rate, because $-1.59\,\text{dB}$ is the limit as the spectral efficiency goes to zero, and at rate ½ the floor is a little higher.

Here's how much of that room real codes have taken.

:::rule[A comparison of space codes]
Approximate $E_b/N_0$ needed for a bit-error rate of $10^{-5}$ with binary phase modulation, from published performance curves (exact values depend on block length, decoder and definitions):

| Scheme | $E_b/N_0$ (dB) | Gain over uncoded |
|---|:--:|:--:|
| Uncoded BPSK | 9.6 | 0 |
| Convolutional, $r=\tfrac12$, constraint length 7, soft decisions | ≈ 4.4 | ≈ 5 dB |
| That plus Reed–Solomon (255,223) outer code | ≈ 2.5 | ≈ 7 dB |
| Turbo code, $r=\tfrac12$, long blocks | ≈ 0.7 | ≈ 9 dB |
| LDPC, $r=\tfrac12$, long blocks | within about 1 dB of the limit for that rate | ≈ 9 dB |
:::

```problem
id: coding-gain-power
level: 2
params:
  coded: {choice: [4.4, 2.5, 1.5, 0.7]}
derived:
  gain: 9.6 - coded
  factor: 10 ^ (gain / 10)
prompt: |
  An uncoded BPSK link needs $E_b/N_0 = 9.6\,\text{dB}$ for a bit-error rate of $10^{-5}$. Adding a code lets the same link reach that error rate at $E_b/N_0 = {{coded}}\,\text{dB}$. By what factor can the transmitter power be reduced, with the data rate and everything else unchanged?
answer: factor
unit: ×
hints:
  - The coding gain in dB is the difference between the two requirements. Convert it to a power ratio with $10^{G/10}$.
solution: |
  The coding gain is the difference between the two requirements, $G = 9.6 - {{coded}} = {{gain}}\,\text{dB}$.

  Decibels are ten times the logarithm of a power ratio, so to get the ratio back, divide by ten and raise 10 to that power: $10^{G/10} = 10^{ {{gain}}/10 } = {{factor}}$. Everything else is unchanged, so the transmitter can be {{factor:3}} times weaker, or the dish that much smaller in area.
```

```problem
id: coded-symbol-snr
level: 3
params:
  ebn0: {choice: [0.7, 1.0, 1.5, 2.0, 2.5]}
  r: {choice: [0.5, 0.333, 0.25]}
derived:
  esn0: ebn0 + 10 * log10(r)
prompt: |
  A deep-space receiver operates at $E_b/N_0 = {{ebn0}}\,\text{dB}$ (energy per *message* bit) using a code of rate $r = {{r}}$. What is the energy per *coded* bit relative to the noise, $E_s/N_0$, at the input to the demodulator, in dB?
answer: esn0
unit: dB
abs: 0.15
hints:
  - Each message bit is spread over $1/r$ coded bits that share its energy, so $E_s = r\,E_b$.
solution: |
  Each message bit's energy is shared among $1/r$ coded bits, so $E_s/N_0 = r\,E_b/N_0$. In decibels the multiplication becomes an addition:

  $$\frac{E_s}{N_0} = {{ebn0}} + 10\log_{10}({{r}}) = {{esn0:3}}\,\text{dB}$$

  With a strong code, the demodulator decides each coded bit at a signal-to-noise ratio that is *negative* in decibels. It's often wrong about individual bits, and the decoder rebuilds the message from the structure of the code. That's also why soft decisions matter so much: the demodulator should pass on how confident it is about each bit, not just a hard 0 or 1.
```

```problem
id: old-probe-new-code
level: 2
cases:
  - {need: 2.5, name: "the same code with a Reed–Solomon code wrapped around it"}
  - {need: 1.5, name: "a short turbo code"}
  - {need: 0.7, name: "a long turbo code"}
params:
  D: {range: [20, 60], step: 2}
  v: {range: [2.8, 3.6], step: 0.1}
derived:
  g: 4.4 - need
  ratio: 10 ^ (g / 20)
  D2: D * ratio
  more: D2 - D
  yrs: more / v
prompt: |
  An old probe is leaving the solar system at ${{v}}\,\text{AU}$ a year. Its transmitter puts out $20\,\text{W}$ and its data are protected by a convolutional code that needs $E_b/N_0 = 4.4\,\text{dB}$. At this data rate the ground will no longer be able to read it once it's ${{D}}\,\text{AU}$ away.

  Before that happens, new software can be sent up that uses {{name}}, which needs only ${{need}}\,\text{dB}$. How many more years of data does that buy, at the same data rate and with the same antennas?
answer: yrs
unit: years
tolerance: 0.03
hints:
  - What happens to $E_b$ as the probe moves away, if nothing else changes?
  - The received power falls as the square of the distance, as in [the lesson on radio waves](lesson:em-waves). How much farther does it take to lose the decibels the new code saves?
solution: |
  With the rate and the antennas fixed, only the distance changes $E_b/N_0$. The new code can live with $4.4 - {{need}} = {{g:.1f}}\,\text{dB}$ less, and the question is how much farther away that is.

  Received power falls as $1/d^2$ ([radio waves](lesson:em-waves)), so moving from $d_1$ to $d_2$ costs $20\log_{10}(d_2/d_1)$ decibels. Set that equal to the gain:

  $$\frac{d_2}{d_1} = 10^{ {{g:.1f}}/20 } \approx {{ratio}}$$

  So the probe can be read out to ${{D}} \times {{ratio}} \approx {{D2}}\,\text{AU}$, which is ${{more:3}}\,\text{AU}$ farther, and at ${{v}}\,\text{AU}$ a year that takes ${{yrs:3}}$ years.

  The $20\,\text{W}$ doesn't come into it. It's already inside the ${{D}}\,\text{AU}$.
```

```problem
id: turn-the-code-off
type: self
level: 2
prompt: |
  A deep-space link runs at $20\,\text{kbit/s}$ of user data with a rate-½ convolutional code that needs $E_b/N_0 = 4.4\,\text{dB}$, and it has no margin to speak of. Uncoded, the same error rate would take $9.6\,\text{dB}$. The bandwidth isn't limited.

  A manager looks at the budget and writes: "Half of what we transmit is check bits. Turn the code off and we'll get twice the data for the same power."

  Write the reply. Say what user data rate the link could really carry without the code, at the same power and the same error rate, and explain where the manager's reasoning goes wrong. Then say in what kind of link they'd have a point.
rubric:
  - The rate would fall, by 5.2 dB or a factor of about 3.3, to about 6 kbit/s
  - What's fixed is the power, so what counts is the energy each user bit needs, $E_b = P/R_b$. The check bits don't take capacity away from the data here
  - The code costs bandwidth, so in a link that's short of bandwidth and has power to spare, a weaker code or none can carry more
solution: |
  Turning the code off would cost us more than two thirds of the data. Each user bit gets $E_b = P/R_b$, and $P$ is all we have. With the code a bit can be read at $4.4\,\text{dB}$. Without it, it takes $9.6\,\text{dB}$, which is $5.2\,\text{dB}$ or $10^{0.52} \approx 3.3$ times the energy. The only way to give each bit 3.3 times the energy from the same transmitter is to send them 3.3 times more slowly, so we'd be at about $20/3.3 \approx 6\,\text{kbit/s}$.

  The reasoning would be right if the link could only pass a fixed number of bits a second, whatever they were. That isn't our limit. We're short of power and have bandwidth to spare, and the check bits are paid for in bandwidth.

  In a link with plenty of signal and a narrow channel it's the other way around. There every check bit does take the place of a data bit, and the sensible thing is a code with a high rate, just strong enough for the errors that occur.
```

## The families used in space

I won't take any of these codes apart. What matters for us is what each is good at, and why two of them ended up working together.

[[convolutional-code|Convolutional codes]] don't cut the data into blocks; they work on a continuous stream. A short shift register holds the last few input bits, a few XOR gates combine them, and each input bit comes out as two or more output bits that depend on the last few inputs as well (seven in all for the code in the table: that number is its *constraint length*). So every message bit is smeared across several output bits, and the receiver can use the neighbors to work out what it must have been. The standard decoder, due to Viterbi, finds the most likely path through the states of the register, and it handles soft decisions well, using the demodulator's confidence in each bit and not just a bare 0 or 1. Voyager's telemetry used a convolutional code.

The trouble with a Viterbi decoder is the way it fails. When it goes wrong, it follows a wrong path for a while before it finds the right one again, so its errors come in bursts. [[reed-solomon-code|Reed–Solomon codes]] handle bursts well, because they work on *symbols* (bytes) instead of bits. RS(255,223) adds 32 parity bytes to 223 data bytes and corrects up to 16 wrong bytes anywhere in the block, and a byte with eight bad bits counts as one wrong byte, the same as a byte with one. That makes Reed–Solomon the natural **outer** code wrapped around a convolutional **inner** code, cleaning up the bursts the inner decoder leaves. It was reportedly first used in this role at the Voyager 2 encounter with Uranus in 1986.

[[turbo-code|Turbo codes]], published by Berrou, Glavieux and Thitimajshima in 1993, surprised the field by coming within about a decibel of the Shannon limit for their rate. Two simple convolutional encoders see the same message in different orders (an interleaver scrambles it between them), and on the ground their two decoders pass estimates of how confident they are about each bit back and forth over several iterations.

[[low-density-parity-check-code|LDPC codes]] take Hamming's idea and scale it up. They're defined by a very sparse parity-check matrix: many bits and many checks, with each check involving only a few bits. Iterative decoding by message passing brings them within a fraction of a decibel of capacity. Gallager invented them in 1960, but computers couldn't afford to decode them until the 1990s, and they're now used in Wi-Fi, 5G, DVB-S2 satellite television and the CCSDS standards that space agencies share for their links.

```problem
id: ride-out-the-dropout
level: 3
params:
  R: {choice: [128, 256, 512]}
  t: {range: [6, 20], step: 0.5}
  lim: {range: [100, 360], step: 10}
derived:
  bits: R * t
  bytes: bits / 8
  x: bytes / 16
  I: ceil(x)
  fb: I * 255
  wait: fb * 8 / R
  spare: lim - wait
  frac: x - floor(x)
require: [frac > 0.15, frac < 0.88, abs(spare) > 12, abs(spare) < 110]
prompt: |
  A sounding rocket rolls slowly on its way up, and each time a fin passes in front of its antenna the link goes dead for up to ${{t}}\,\text{ms}$. The bits go out at ${{R}}\,\text{kbit/s}$, protected by the RS(255,223) code, which can put right any 16 bytes in a block of 255. The dropouts are far enough apart that a frame never meets two.

  One dropout is much too long for one block. So the transmitter spreads the damage: it takes several blocks at once and sends the first byte of each, then the second byte of each, and so on to the last. The ground collects the whole frame of blocks and puts the bytes back in order before it decodes anything.

  The people on the ground who would have to end the flight if it strays are watching these data, and they won't accept a wait of more than ${{lim}}\,\text{ms}$ while a frame comes in. Use as few blocks in a frame as will do. How many milliseconds are left over? Make it negative if the wait is too long.
answer: spare
unit: ms
abs: 3
hints:
  - How many bytes does one dropout wipe out?
  - If the frame has $I$ blocks, neighboring bytes in the stream belong to different blocks. How many of the lost bytes land in any one block?
solution: |
  The dropout wipes out ${{R}} \times {{t}} = {{bits}}$ bits, since a kilobit a second is a bit a millisecond. In bytes that's ${{bits}}/8 = {{bytes}}$, all in a row. (One more if it starts in the middle of a byte, which changes nothing below.)

  With $I$ blocks in the frame, the lost bytes are dealt out to the blocks in turn, so each loses about ${{bytes}}/I$. The code can mend 16 in each, so we need $I \ge {{bytes}}/16 \approx {{x}}$, which means ${{I}}$ blocks.

  Now the wait. The frame is ${{I}} \times 255 = {{fb}}$ bytes long, and it takes

  $$\frac{ {{fb}} \times 8 }{ {{R}} } \approx {{wait:.1f}}\,\text{ms}$$

  to come in, against the ${{lim}}\,\text{ms}$ allowed. That leaves ${{lim}} - {{wait:.1f}} \approx {{spare:.1f}}\,\text{ms}$. If it's negative, no number of blocks will do: fewer won't ride out the dropout, and more take longer still.

  The wait comes to about $255/16 \approx 16$ times the dropout, whatever the bit rate. To do better you'd want a code that can mend a larger share of its block, or a second antenna on the other side of the rocket.
```

## Why not ask again?

There's an obvious alternative. Don't correct errors at the receiver; just detect them, which a few check bits do cheaply, and ask for a fresh copy. That's **automatic repeat request**, or ARQ, and much of the internet works this way: a computer checks each packet it receives, and if the check fails, the sender sends the packet again. On a clean link this is very efficient, because the cost of redundancy is paid only when something is actually lost.

Deep space can't use it as its main defense, for two reasons. The first is time. A resend needs a channel back to the spacecraft, and one lost frame costs three trips: the frame goes out, the "negative acknowledgment" comes back, and the repeat goes out again. That's three one-way [[light-time|light times]]. Mars is between about 3 and 22 light-minutes from the Earth, so there it comes to between roughly 9 and 66 minutes ([the Deep Space Network lesson](lesson:deep-space-network) derives the delays), and at the distance of Voyager 1 it's days.

The second is that errors aren't rare. A link run at the edge of what it can support gets a large fraction of its raw bits wrong as a matter of course; that's its *normal* operating condition. ARQ needs whole frames to arrive without a single wrong bit, so let's see how often that happens.

:::think
Each raw bit has a probability $p$ of arriving wrong, independently of the others. What's the chance that a frame of $n$ bits gets through untouched?

```formula
lhs: P_{\text{clean}}
answer: (1 - p) ^ n
vars: [p, n]
catch:
  - answer: 1 - n * p
    say: That's good while n times p is small. Try it with n times p equal to 2.
  - answer: 1 - p ^ n
    say: That's the chance that they aren't all wrong. You want every one of them right.
  - answer: p ^ n
    say: That's the chance that every bit is wrong.
```

---

One bit is right with probability $1 - p$, and all $n$ have to be, so the probabilities multiply:

$$P_{\text{clean}} = (1-p)^n$$
:::

Say one raw bit in a hundred is wrong, and a frame is 2,000 bits long. Then the chance is $0.99^{2{,}000} \approx 2\times10^{-9}$, so ARQ would be asking again for practically every frame.

So deep-space links use **[[forward-error-correction]]**, sending enough structured redundancy that the receiver can repair the damage by itself, with no feedback. The price is a fixed overhead, always paid, even on frames that would have come through clean, and a decoder that can still fail on a very bad frame, which operators cover with a small margin.

Retransmission doesn't vanish altogether. Where losing a whole *file* matters, modern missions also resend at a higher level, a file at a time, with the delays built into the protocol; that's the idea behind [delay-tolerant networking](lesson:satellite-networks). Later in this part, [the link budget](lesson:link-budget) works out how much $E_b/N_0$ is actually left once the signal has crossed the solar system, and the Deep Space Network lesson shows the equipment that receives it.

```problem
id: arq-delay
level: 2
params:
  dist: {choice: [0.5, 1.5, 2.5, 5, 9.5, 30]}
  clight: 299792458
derived:
  tau: dist * AU / clight
  t3: 3 * tau / 60
prompt: |
  A spacecraft ${{dist}}\,\text{AU}$ from Earth sends a frame that arrives corrupted. Under a retransmission scheme, and neglecting processing time, how long, in **minutes**, after the frame was first *sent* does a good copy finally arrive? (The frame is sent, a negative acknowledgment comes back, and the frame is sent again.)
answer: t3
unit: min
hints:
  - The light time for 1 AU is about $499\,\text{s}$. How many one-way trips are involved?
solution: |
  The one-way light time is the distance over the speed of light, with $1\,\text{AU} = 1.496\times10^{11}\,\text{m}$:

  $$\tau = \frac{d}{c} = \frac{ {{dist}} \times 1.496\times10^{11} }{2.998\times10^{8}} \approx {{tau:4}}\,\text{s}$$

  The good copy needs three one-way trips (out, back, out again), so it arrives after $3\tau$, which is $3\times{{tau:4}}/60 \approx {{t3:3}}\,\text{min}$. With forward error correction it would have arrived after one trip, in ${{tau:4}}\,\text{s}$, with nobody waiting for a reply.
```

```problem
id: code-or-ask-again
level: 3
cases:
  - {rt: "1/2", r: 0.5}
  - {rt: "3/4", r: 0.75}
  - {rt: "7/8", r: 0.875}
params:
  R: {choice: [128, 256, 512]}
  L: {choice: [4000, 8000]}
  N: {choice: [10000, 20000, 50000]}
derived:
  clean: (1 - 1 / N) ^ L
  viaarq: R * clean
  viacode: R * r
  gain: viacode - viaarq
require: abs(r - clean) > 0.06
prompt: |
  A lander on the Moon sends ${{R}}\,\text{kbit/s}$ to a relay satellite, and one bit in ${{N}}$ arrives wrong. The transmitter and the rate at which bits leave it are fixed. Two schemes are on the table.

  - **Ask again.** Send frames of ${{L}}$ bits with a few check bits, too few to matter. The satellite reports every frame that arrives damaged, and the lander sends it again, as often as it takes. It keeps other frames going while it waits for the reports, so no time is lost.
  - **Code.** Protect everything with a code of rate {{rt}}. At this error rate practically every frame then comes out clean.

  How much more user data, in kbit/s, gets through with the code? Make it negative if asking again delivers more.
answer: gain
unit: kbit/s
tolerance: 0.03
hints:
  - What fraction of what the lander sends is of use to the satellite, in each scheme?
  - A frame that arrives with even one wrong bit was sent for nothing.
solution: |
  Both schemes push the same ${{R}}\,\text{kbit/s}$ through the transmitter, so compare how much of it is useful.

  With the code it's simply the rate: ${{R}} \times {{r}} = {{viacode}}\,\text{kbit/s}$.

  When we ask again, only frames that arrive without a single wrong bit count. A frame does that with probability

  $$\left(1 - \frac{1}{ {{N}} }\right)^{ {{L}} } \approx {{clean}}$$

  and the rest of the transmissions, repeats included, are wasted. So ${{R}} \times {{clean}} \approx {{viaarq}}\,\text{kbit/s}$ gets through.

  The code delivers ${{viacode}} - {{viaarq}} \approx {{gain:3}}\,\text{kbit/s}$ more, and if that's negative, I'd ask again. The code charges the same for every frame, damaged or not, and asking again charges only for the damaged ones.
```

```problem
id: arq-or-fec
type: self
level: 2
prompts:
  - |
    Choose between retransmission (ARQ) and forward error correction in each case, and justify each choice in a sentence: (a) a Mars orbiter returning images; (b) a fiber-optic backbone with a bit-error rate of $10^{-12}$; (c) a phone talking to a LEO satellite 550 km away, where the link quality varies as the satellite moves.
  - |
    A designer proposes saving the overhead of a code on a Mars relay link by "just asking for any bad packets again". Explain what is wrong with the plan, and where retransmission would still be a sensible tool.
rubric:
  - FEC is preferred when the round trip is long or the raw error rate is high (Mars, and anywhere near the capacity limit); it needs no return channel
  - (For the three links) ARQ is efficient when errors are rare and the round trip is short, since redundancy is paid for only on a loss (fiber)
  - (For the three links) Practical links combine the two (hybrid ARQ, a code plus retransmission), especially when the link quality varies, as for LEO
  - (For the Mars relay plan) Retransmission can still be used at the level of whole files over long delays, but not as the primary error control
solution: |
  **If you were asked about the three links.** (a) The Mars orbiter: FEC. The round trip is 6 to 44 minutes, so waiting for a repeat stalls the link, and the signal is weak enough that errors are routine. (b) The fiber backbone: ARQ, or at most a light code. Errors are so rare that redundancy paid on every bit would mostly be wasted. (c) The phone and the LEO satellite: both. The round trip is only a few milliseconds, so a retransmission is cheap, but a code keeps the average error rate down and can be adjusted as the link quality changes.

  **If you were asked about the Mars relay plan.** A plan to "just ask again" on a Mars relay fails for two reasons: each loss costs three light times, and at the link's operating point errors aren't exceptional, so it would be asking again constantly. Retransmission is still useful one layer up, for whole files, where the delay can be tolerated.
```

:::recap
- A code adds redundancy so that the allowed words lie far apart. With minimum Hamming distance $d_{\min}$ it detects $d_{\min}-1$ errors and corrects $\lfloor (d_{\min}-1)/2 \rfloor$.
- In Hamming(7,4) the parity bits sit at positions 1, 2 and 4, and each checks the positions whose binary address contains that bit. The syndrome formed by the failed checks *is* the position of a single error.
- The code rate $r = k/n$ is the cost. The coding gain, the reduction in required $E_b/N_0$ at the same error rate, is the return: about 5 dB for a convolutional code, 7 dB with Reed–Solomon added, and 9 dB or more for turbo and LDPC codes, which come within about a decibel of the Shannon limit for their rate.
- Convolutional codes suit streams, Reed–Solomon codes suit bursts of errors, and turbo and LDPC codes approach capacity.
- Deep space uses forward error correction, because a retransmission costs three light times and the link normally runs where raw errors are common.
:::
