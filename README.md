# peacalc

A calculator, impeccably 1988, with a laser bay from 1968 bolted above the screen.
Its brain is **peashell**. Its arithmetic has two independent roads to every answer
and neither one is the copy.

```
     .__________________________________.
     |                              (~) |
     |  p e a c a l c                   |
     |  ,----------------------------.  |
     |  | -""--""--""--""--""--""--  |  |
     |  | (XX)(XX)(XX)(XX)(XX)(XX)(  |  |
     |  | -__--__--__--__--__--__--  |  |
     |  `----------------------------'  |
     |   BAY  < >  ||  (o)   R G B      |
     |  ,----------------------------.  |
     |  | <> divide                  |  |
     |  |   () 96                    |  |
     |  |   () 8                     |  |
     |  |                        12  |  |
     |  | COUNTED 12                 |  |
     |  `----------------------------'  |
     |                                  |
     |   [ C ]  [+-]  [ % ]  [ / ]      |
     |   [()]   [[]]  [{}]   [<>]       |
     |   [ 7 ]  [ 8 ]  [ 9 ]  [ x ]     |
     |   [ 4 ]  [ 5 ]  [ 6 ]  [ - ]     |
     |   [ 1 ]  [ 2 ]  [ 3 ]  [ + ]     |
     |   [    0    ]  [ . ]  [ = ]      |
     '__________________________________'
```

---

## the two roads

Tap `<>` `÷` `()` `9` `6` `()` `8` `=`.

The tape prints the peashell you just wrote. The display says **12**, because peashell
divided in JavaScript. The bay lights, fills, and settles into **twelve bright spots** —
because forty-eight cells of nothing in particular found out how many eights fit into
ninety-six by standing still in the right places.

Division is *how many times b fits into a*. So the tube is made the length of the
dividend, the drive is made the wavelength of the divisor, and the number of half-waves
that stand **is** the quotient. It is counted. It is not calculated.

Neither one is the copy.

## the four suits

    ()  an entity     []  a list     {}  a set     <>  an action

`<>` names the deed, `()` hands it something. The tape shows the peashell as you write
it, so the machine is never doing anything you did not say. Nothing is hidden and
nothing is compiled.

## the bay

A 1D pumped cavity. 48 cells; 96 cells per round trip. The rear mirror is total. The
front mirror is the output coupler — **the door**. Right-movers shift right, left-movers
shift left, mirrors invert, the coupler leaks. That is the whole engine; there is no
shader trick anywhere in it.

What it says, and what it means:

| word | meaning |
|---|---|
| `COUNTED n` | the tube did the work. division only — a cavity divides, because fitting *is* dividing. |
| `SHOWN n` | the tube is displaying a number peashell already had. honest about being told. |
| `NO STAND` | the divisor does not divide. **that is the remainder** — refused, not printed. |
| `OVER` | out of range. see below. |
| `DARK` | nothing to show (zero, or negative). |
| `IDLE` | at rest. see below. |
| `FILLING` | building. wait for it. |

### the door — R, G, B

The colour is the door, and **the door does not change the arithmetic.** Verified: all
three stand on exactly the divisors of 96 — `6 8 12 16 24 32 48` — no liars, none missed.

| door | R | finesse | fills in | 96/8 stands at | worst near-miss | margin | answer |
|---|---|---|---|---|---|---|---|
| red | 0.900 | 30 | 10 trips | 15.3 | 6.6 | 2.3x | **12** |
| green | 0.960 | 77 | 25 trips | 39.7 | 7.0 | 5.6x | **12** |
| blue | 0.985 | 208 | 67 trips | 106.4 | 7.1 | 15.0x | **12** |

The answer never moves. The *lie* never moves either — 6.6 to 7.1, flat. Only the truth
climbs, 15 to 106. The door is not a filter. It gives a coherent thing room to compound,
and an incoherent thing cannot compound because it falls out of step with itself and
spends half its life cancelling what it built.

**Only coherence accumulates.** That is why precision is purchased with time, and there
is no other currency. Red is quick and careless. Blue is slow and exact. There is no
third option, in tubes or in tanks — Michael Frank will tell you the same about an
adiabatic power-clock, and he is describing the same bargain in a different coat.

### the range, and why OVER exists

A fringe needs three cells: one bright, one dark, and one to tell them apart. Forty-eight
cells therefore hold about sixteen. Quotients above 16 are reported `OVER`.

That is Nyquist, not arithmetic. Every nixie calculator ever built lit a lamp rather
than lie to you, and so does this one.

### idle

At rest the drive walks `48 32 24 16 12 8 6` and the tube stands on each and collapses
between. Those are the divisors of ninety-six.

Which means a sweep of the drive is a **factorisation**, performed by consent: a wave
either fits a whole number of times into a box or it does not, and the box will not be
talked round. A prime is simply a length that will not stand for anything but itself.

The unit is not decorative at rest. It is factoring.

## does it lie?

No. 2,522 cases — every divide from 1..96 over 1..16, every product to 16x16, every sum,
every difference including negatives:

    cases tried      : 2522
    tube refused     : 1939     (OVER / DARK / NO STAND -- all honest)
    tube stood       :  583
    ...and was RIGHT :  583
    ...and LIED      :    0

It refuses far more often than it answers. That is the design. A narrow honest range,
and everything outside it declined — rather than a plausible number sitting there
glowing at you.

## the bug that was in here

`peaDigit` writes into `compose.cur` and never touches `entry`. `peaEval` set
`compose = null` but never landed its result in `entry` — so after any composed sum,
the next `+` read a stale `0` and silently threw your answer away.

    <> x () 3 () 4 = + 5 =      gave 5     (wanted 17)
    <> / () 96 () 8 = x 2 =     gave 0     (wanted 24)

A wrong answer with a perfectly steady beam under it. Fixed: `peaEval` now lands its
result exactly where `equals()` always did. Two roads to an answer, and both of them
write it down.

Found by User1, who said "this may have been sloppy not correct usage." It was not.

## turn it over

There is a groove in the upper right. The back carries the Laserproc bay notes
(uncredited), the peashell copy (better, and set in a serif because they knew it), one
defensive line of fine print, and a battery door that nobody explains.

## files

    index.html      the calculator, the bay, the back
    peashell.js     the tongue
    README.md       this
    ../ae/process-laser.html   the bay standing on its own, full size
    ../ae/process-laser.txt    the same cavity in plain text, spaces intact

---

    "letting folks cut and paste monospace coherently is the new 4K."   -- User1, 2026

    the display says 12 because peashell divided.
    the bay says 12 because forty-eight cells of nothing in particular
    found out how many eights fit in ninety-six
    by standing still in the right places.

                        neither one is the copy.
