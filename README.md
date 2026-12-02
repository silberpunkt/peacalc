# peacalc

A calculator, impeccably 1988, with a laser bay from 1968 bolted above the screen. Its language is **peashell**. Every division is answered twice, by two roads, and neither one is the copy.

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

[![peacalc, given ninety-six divided by eight: the display reads 12, and twelve bright places stand in the bay above it](media/peacalc-front.png)](https://silberpunkt.github.io/peacalc/)

**Open it:** [silberpunkt.github.io/peacalc](https://silberpunkt.github.io/peacalc/). One page, nothing to install, and it fetches nothing from anywhere else.

The two keys at the upper right of the page, `-` and `+`, make the calculator smaller or larger, from 75% to 300%, so it can be picked up and looked at closely. The size is kept in your browser.

The slim key at the foot carries out the sum it shows, then shows the next; the space bar presses it too. `copy: number` copies the answer with the peashell that made it, and `copy: wave` copies the bay's three rows as text, spaces intact.

## The two roads

Tap `<>` `÷` `()` `9` `6` `()` `8` `=`.

The tape prints the peashell you wrote. The display reads **12**, because peashell divided in JavaScript. The bay fills and settles into **twelve bright places**, because a tube 96 cells long, pumped at a period of 16, holds a standing wave with an antinode every 8 cells. Nothing was divided there. The bright places were counted.

Division is how many times b fits into a. So the tube is laid out a cells long and the pump is clocked at twice b. When b divides a, the wave stands, and its antinodes number a/b. When it does not, the wave will not stand.

Only division goes by the tube. For any other sum the bay draws the number peashell already had, and says SHOWN.

## The four suits

    ()  an entity     []  a list     {}  a set     <>  an action

`<>` names the deed and `()` hands it something. The tape shows the peashell as you write it, so the machine never does anything you did not say.

## The bay

[![the back of peacalc: the Laserproc bay's label and the peashell notes](media/peacalc-back.png)](https://silberpunkt.github.io/peacalc/)

*Turned over: the bay's own label. On the calculator it scrolls within the shell; here it is unrolled to its full length.*

A one-dimensional cavity of up to 96 cells, drawn two to a character. The rear mirror is total. The front mirror leaks, and is called the door. Waves moving right shift right, waves moving left shift left, and each mirror turns them back inverted. That is the whole engine.

| word | meaning |
|---|---|
| `COUNTED n` | The tube stood, and n antinodes were counted. Division only. |
| `SHOWN n` | The tube is drawing a number peashell already had. |
| `NO STAND` | The divisor does not divide. That is the remainder. |
| `OVER` | Outside the tube's range, below. |
| `DARK` | Nothing to show: zero, or negative. |
| `IDLE` | At rest, below. |
| `FILLING` | Building. Wait for it. |

### The door: R, G, B

The colour chooses the door. The door does not change the answer; it changes how long the tube takes to be sure.

| door | R | finesse | fills in | stands above | weakest true stand | strongest near miss |
|---|---|---|---|---|---|---|
| red | 0.900 | 30 | 10 round trips | 10 | 11.7 | 5.7 |
| green | 0.960 | 77 | 25 round trips | 25 | 27.4 | 6.8 |
| blue | 0.985 | 208 | 67 round trips | 67 | 72.6 | 6.7 |

The last two columns are measured over every division in range, at the door's fill time and three times after it. The bay gives no count before its fill time: while the wave builds, its shape can show peaks that are not yet the answer.

Only coherence accumulates.

A wave that fits the tube adds to itself on every round trip. One that does not falls out of step and cancels what it built. A tighter door gives the true wave longer to grow, so precision is bought with time.

### Range

The dividend is 96 at most, the length of the tube. The divisor is 3 at least, so that antinodes stand three cells apart: one bright, one dark and one to tell them apart. Sampling theory (Nyquist and Shannon) asks only for more than two cells to each wavelength, which any divisor above 1 would give; the tube asks three to each fringe so that a fringe can be seen. The divisor is 16 at most: beyond it a near miss lies so close to resonance that the quick red door could not refuse it. Outside this range the bay says OVER.

### Idle

At rest the full tube is clocked at each divisor of 96 in turn: 48, 32, 24, 16, 12, 8 and 6. It stands on each and collapses between. A sweep of the drive is a factorisation: a wave either fits the box a whole number of times or it does not.

## Tested

Every division a/b with a from 1 to 96 and b from 3 to 16, 1,344 in all, on each of the three doors, read at the door's fill time and three times after it. On every door the tube stood on all 176 that divide, counting each rightly and the same at every reading, and refused all 1,168 that do not.

## Turn it over

There is a groove at the upper right. The back carries the bay's label, the peashell notes in a serif, one line of fine print, and a battery door.

## Files

    index.html          the calculator, the bay, the back
    peashell.js         the language
    process-laser.html  the cavity on its own, full size
    process-laser.txt   the same cavity in plain text, spaces intact
    media/              the two pictures above
    LICENSE             MIT
    README.md           this

---

    "letting folks cut and paste monospace coherently is the new 4K."  - User1, for Hugo Ball.
