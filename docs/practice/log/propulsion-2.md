# propulsion-2: compressible-flow, nozzle-flow, nozzle-performance, combustion

All four pass `check` (0 errors, 0 warnings), `try.ts` with my own solutions in spec files, `arith.ts` on the new problems and `spelling.ts`. `voice-lint.ts` gives 0 flags except one in compressible-flow, in the opening, which was there before. I didn't look at the pages in a browser, so nobody has yet seen the keys drawn as fractions (`dv/v`, `p_e/p_c`).

"Half done" means the first steps are worked. L1 to L3 are the levels.

## compressible-flow (38 → 90 minutes)

**Stops**
1. The speed of sound from $p = K\rho^\gamma$. Catches Newton's isothermal answer. I took the glossary link off "speed of sound" before the stop, because its hover shows the formula, and put it after.
2. $T_0/T$ in terms of $M$ and $\gamma$.
3. $\rho_0/\rho - 1$ for small $M$ (new; the text used to do it).
4. $d\rho/\rho$ in terms of $dv/v$ and $M$, with the old question about the mass flux.

**Practice**
1. `finish-the-airspeed` (half done, L1): airspeed in a tunnel from two pressures and a thermometer that reads the stagnation temperature.
2. `chamber-tone` (method not named, uses thermo-gases, L2): gas temperature from the frequency of a chamber's hum. A third of variants are healthy, the rest 14% or 20% cold.
3. `maximum-exhaust-speed` (existing, L3).
4. `airspeed-by-bernoulli` (3 steps): $\tfrac12\rho v^2 = \tfrac12\gamma p M^2$; the pressure difference; how far off a Bernoulli instrument reads.
5. `tunnel-heater` (sizing, method not named, uses thermo-gases and fluids, L3): heater power for a hypersonic tunnel. The bottle pressure isn't needed.
6. `hot-gas-duct` (diagnosis, L3): is a fall in static pressure a real loss? Stagnation pressure lost, 0 in a third of variants.
7. `pressure-tap` (written): when a wall tap can stand in for $p_0$.

**Objectives** the fourth now asks for the size of the incompressible error. `exercises`: fluids added.

## nozzle-flow (40 → 95 minutes)

**Stops**
1. $dA/A$ from continuity.
2. The critical pressure ratio.
3. The choked mass flow, by multiplying out $\rho^* a^* A_t$. The collapsed derivation box is gone and all of it is in the text and the answer. The guess at its form comes first, as before.
4. The power of $M$ by which $A/A_t$ grows at high Mach number. I didn't ask for the area–Mach relation itself, since it's a page of bookkeeping; its derivation box is unchanged.

**Practice**
1. `finish-the-exit-mach` (half done, L2): solve the area–Mach relation by trial from two measured diameters.
2. `carbon-on-the-wall` (L2): which way, and by how much, a coat on the wall changes the gas speed. Subsonic in 2 cases of 5.
3. `leaking-bottle` (3 steps, uses first-order-odes and thermo-gases): the time constant; the hole's diameter from two readings; pressure in hand after a launch slip (negative in about half).
4. `sagging-chamber` (diagnosis, L2): throat diameter at the end of a run, when flow, throat or both have changed.
5. `stuck-regulator` (engineering call, L3): margin of a tank with its regulator jammed open. Negative in about a third.
6. `chamber-pressure-and-exit` (existing, L3).
7. `flow-with-altitude` (written, uses thrust): a colleague raises the flow by 8% for the upper part of the flight.

`exercises`: first-order-odes, thermo-gases and thrust added.

## nozzle-performance (42 → 95 minutes)

**Stops**
1. The ideal exhaust velocity. The reader derived this in thermo-processes too, so here it's recall.
2. The ideal $c^*$ from the choked flow (new).
3. $dF$ for one more ring of bell.

I left the $C_F$ formula in the text. It has six symbols, and its steps are substitutions.

**Practice**
1. `suppliers-claim` (half done, L2): a brochure's $I_{sp}$ as a percentage of the ideal. Half the variants claim more than 100%.
2. `max-sea-level-expansion` (existing, L3): largest $\varepsilon$ before separation.
3. `two-bells` (3 steps): outside pressure at which two bells tie; the altitude; the thrust the longer one costs at liftoff.
4. `injector-or-bell` (engineering call from a test record, L3): seconds gained by one repair over the other, signs about even.
5. `lightest-hover` (method not named, two constraints, uses thrust, L3): lightest stage that can hover with the flow attached. The $I_{sp}$ isn't needed.
6. `bigger-bell-or-not` (engineering call, uses rocket-equation, L3): Δv gained by a heavier bell. Positive in a bit over a third.
7. `test-the-vacuum-engine` (written, L3): how to test a vacuum engine on a sea-level stand.

**Objectives** the last two sharpened. `exercises`: compressible-flow and rocket-equation added.

## combustion (36 → 95 minutes)

**Stops**
1. The stoichiometric O/F of $\text{C}_n\text{H}_m$ (new; the text used to give it).
2. $V_f/V_{ox}$ (new).
3. The bulk density (new). Catches the average by mass.

The methane balance and the 2% comparison stay ordinary thinks.

**Practice**
1. `finish-the-alcohol` (half done, L2): oxygen for watered ethanol.
2. `cold-oxygen` (diagnosis, L2): the true mixture when the meters count liters and the stored densities are wrong.
3. `fuel-on-the-wall` (method not named, two constraints, L3): film fuel to spare, negative in just under half.
4. `lopsided-load` (3 steps, uses rocket-equation): oxygen left when the engine burns rich; its cost in Δv; hydrogen left when it burns lean.
5. `fixed-volume-dv` (existing, L3).
6. `coast-before-the-burn` (engineering call, uses rocket-equation and specific-impulse, L3): hydrogen with boil-off against a storable pair. Negative in over a third.
7. `predict-the-lean-step` (written, uses nozzle-performance): predict the chamber pressure before a test at O/F 3.4.

**Objectives** the last one now includes what's left in the tanks. `exercises`: specific-impulse added.

## In all four

- The expression problems have `symbols`, `lhs` and a `catch`, and no longer say "write it `x`".
- The worked examples in compressible-flow, nozzle-flow and combustion got one sentence on how you know where to start.

## Unsure

- Numbers I supplied from memory: liquid oxygen at 70, 75 and 80 K (1,237, 1,214 and 1,190 kg/m³), chilled kerosene (826 to 834 kg/m³), and the V-2's load (25% water, about 1.3 kg of oxygen per kilogram of fuel). They're right to about a percent as far as I know, and I haven't looked them up. The densities are given in the prompt, so no answer depends on their being exact.
- The boil-off (20 to 35 kg a day), the bell weights and the film flows are plausible figures and not anybody's data.
- `predict-the-lean-step` holds $\gamma$ fixed. The solution says the true fall is probably 3 to 5%.
- `lopsided-load`, third part: a difference of two big numbers. The prompt says to carry five figures; with three, about half the answers would be refused.
- `chamber-tone` treats the nozzle end as a flat wall. The solution says so.

Nothing elsewhere needs changing.
