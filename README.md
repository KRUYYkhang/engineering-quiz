# engineering-quiz

An interactive web-based learning platform featuring engineering quizzes, conceptual challenges, and exam-style practice with instant feedback and detailed explanations.

The first quiz is **STJ Physics Quiz**, for first-year engineering students: https://kruyykhang.github.io/engineering-quiz/

228 exercises, 1226 steps: Chapter 1 units and vectors (26), Chapter 2 straight-line motion (37), Chapter 3 motion in space and relative motion (117),
Chapter 4 Newton's laws (34), Midterm preparation (14). The source of each one is in [SOURCES.md](SOURCES.md).

Each exercise is a chain of small multiple-choice steps, from the first idea to the final answer:

- **Reason first, formula last.** System, frame, basis, definition or theorem with its conditions, projection, symbols, then numbers, then a check (units, limits, signs).
- **The figure grows with the solution.** An arrow or an angle appears only after the step that finds it, so the figure never gives an answer away.
- **Every answer teaches.** A right answer says why. A wrong one says what is wrong with *this* choice.
- **On your paper.** After each step the page shows the line to write. At the end the lines make the whole solution.
- **Quark the duck** encourages, half-heartedly agrees, refuses to admit that you are right, and roasts wrong answers. His hat and jokes follow the subject of the exercise.
- Points, series, ranks, and a result card made for a screenshot.

## Use it

- **On a computer or phone:** open `index.html`. It is one file with everything inside, so it also works offline and can be sent on Telegram.
- **As a website:** Settings > Pages > Deploy from a branch > `main` / root. After the first visit it also opens offline.
- **Link to one exercise:** add its number, for example `#2.7`, `#3.51` or `#R25`.
- **Keyboard:** 1 to 4 to answer, Enter for the next step, P to pause or play the figure; with the figure selected, + and − zoom and the arrow keys turn or move it.
- **The figure:** zoom with the wheel, two fingers or the + and − buttons; drag to turn a 3D figure (or to move a zoomed one). Pause freezes the motion where it is. Reposition brings back the original figure of the statement, with its given lengths and angles.

The Exercises button opens any exercise from a list with a search box; the round arrow draws another one at random. The Filter button chooses chapters and difficulty levels. A finished exercise is not asked again; a skipped one comes back at the end.
When a selection is finished, it can be played again, and Reset progress erases the points and finished exercises.
Progress is saved only in the browser that is used.

## Change the questions

Edit the text files in `content/`, then run `python3 build.py`. It checks the format and rebuilds `index.html`. Never edit `index.html` by hand.
Files are read in alphabetical order. Two files whose first line has the same short name make one chapter. The short names are listed in `SHORT` in `build.py`.

```
@ Chapter 2 | Straight-line motion          short name | title of the chapter
# 2.1 | 1 | Title                           number (used in links, not shown) | stars 1 to 5 | title
S Statement, with $LaTeX$.
F l 0 0 5 0;p A 0 0;@2+ v 0 0 3 0 $\vec v$   figure, see below
Q Question? ;; right answer | wrong | wrong | wrong ;; why the right answer is right
X remark on the 1st wrong answer | on the 2nd | on the 3rd
D $v=\dfrac{dx}{dt}$                         line to write on paper; several D lines are allowed
```

The right answer is always written first; the page shuffles the four. ` | ` separates the answers, so do not use it inside a formula.
In a figure, `;` separates the commands.

### Notation

- Vectors have arrows. Basis vectors `\ux \uy \uz \ur \uth`, cross product `\wedge`, frames `\R` (fixed) and `\Rp` (moving), rotation vector `\Om`.
- **The name in a velocity is the name of the thing studied.** A point $A$: `\VA{A}` and `\VR{A}` print $\vec V_{A/\mathcal R}$ and $\vec V_{A/\mathcal R'}$ (`\aA`, `\aR` for accelerations). A boat, a raindrop or a person without a letter: $\vec V_a$, $\vec V_r$, with the frames named in the statement. Entrainment $\vec V_e$, $\vec a_e$, Coriolis $\vec a_c$.
- A derivative of a vector names its frame: `\dd{\vv{OM}}{\Rp}`.

### Figures

Every exercise has an `F` line: drawing commands separated by `;`.

| Command | Draws |
|---|---|
| `p NAME x y` | point (`p • x y` for a moving point without a name) |
| `z NAME x y` | place on the ground: a ring painted under whatever passes over it. A point that belongs to a moving object is a `p` with moving numbers |
| `l`, `d`, `b`, `B` + `x1 y1 x2 y2` or two point names | line, dashed line, link of a mechanism, slotted link |
| `L x y angle` / `o NAME` | sliding collar / fixed pivot under a point |
| `h x1 y x2` | hatched ground (a ceiling when `x2 < x1`) |
| `y x y x y...`, `Y t0 t1 x(t) , y(t)` | surface with soil below it: ramp, hill |
| `r x y w h MATERIAL angle` | rectangle: water, river, canal (`angle` = direction of the flow), rock, building, wall, crate, cabin, screen, walkway, window, rain, tree, tower |
| `R x1 y1 x2 y2`, `A x y r from to`, `K x y r` | road seen from above: straight, arc, ring |
| `S x y x y ...`, `s x y x y ...` | filled polygon (repeat the first point to close it), broken line |
| `c x y r angle`, `g x y r angle teeth`, `f x y r`, `C x y r` | disc with spokes, gear, fixed ring, dashed circle |
| `a x y r from to`, `e x y from to label` | arc, marked angle (degrees) |
| `v vb vg va vo vk` + `x y dx dy label` | arrow: absolute (red), relative (blue), entrainment (green), acceleration (purple), basis vector (orange), axis (black) |
| `m x1 y1 x2 y2 label` / `n P Q label` / `t x y text` | dimension / length beside a segment / text |
| `w x y cw/ccw label` | rotation arrow |
| `i NAME x y angle mirror` | drawing; the names are the keys of `ICON` in `src/figure.js` (`mirror` = -1: facing left) |
| `P NAME x y angle numbers` | object with a size (truck, rocket, trebuchet frame, igloo...): the keys of `PROP` in `src/parts.js` |
| `M NAME numbers` (after `3`) | solid 3D machine (crane, excavator, helicopter, robot...): the keys of `MODEL` in `src/solid.js` |
| `c x y r angle 0 NAME` | round part: earth, sun, sphere, iron, clock, platform, spool, tyre, ferris, star... (`PART` in `src/parts.js`) |
| `b x y x y NAME` | bar of steel, bronze, green, wood, iron..., or lattice, ram, arm, boom, spring |
| `h x y x NAME`, `y points NAME` | kind of ground: road, rail, grass, ice, floor or plain for `h`; earth, road, table, roof, sand for `y`. Without a name, `h` takes it from what stands on it |
| `X x0 x1 x`, `k x label` | x axis with its scale, a mark on it |
| `u t0 t1 x(t) , y(t)` / `q ...` / `q:bird ...` | curve / path with a ball / with a drawing running along it |
| `T NAME` | path of a moving point or drawing |
| `*8 command` | the command 8 times, with `J` = 0 to 7 |
| `g x,y;x,y ` + `| x label | y label`, `G t0 t1 f(t) ` + `| ... | ...` | graph from points, from a formula |

In 3D, put `3` before the command and give three coordinates (`3p`, `3l`, `3b`, `3v`, `3m`, `3i`...). Also: `3x L` axes,
`3c x y z r nx ny nz angle thickness` disc of normal n, `3w x y z r nx ny nz ccw label` rotation about n,
`3e x y z r` + two directions + `label` angle, `3E x y z length radius nx ny nz` egg-shaped body, `U` and `Q` for curves.

A label starting with `~` goes to the other side of its arrow; labels then move by themselves to a free place. A command starting with `?`
is drawn only in the original figure, and a label `A||B` shows A there and B while moving.
**Stages.** `@2 command` draws from the question 2 on, `@2+ command` only once the question 2 is answered, `@2..4 command` from 2 to 4, `@2..4+` until 4 is answered.
The stage comes first: `@2+ ?v ...`, `@2+ *3 v ...`. Whatever answers a question must have a stage.

To make a figure move, add `Z seconds` (negative for an endless loop; `Z 6 192` stores 192 moments instead of 48, for a fast motion) and write moving numbers in braces, where `T` goes from 0 to 1:
`F Z 4;h 0 0 10;i car {10*T*T} 0`. Braces need a `Z`. `O 0.4` says that the original figure is the one at T = 0.4 (otherwise T = 0); `O 0 near` also draws it larger; A shared value is defined first with `=name formula`; `cd` and `sd` are cosine and sine in degrees.

## Quark

`src/fun.js`: the drawings (`duck`, 23 faces, and `HAT`), the lines (`SAY`) and the subjects (`THEMES`: the words that show a subject, his lines for it, what runs over the answer).
To add a joke, add a string to a list.

## Tests

All need Python 3 only, except `answers.py` (numpy) and `play.py` (playwright and Chrome).

- `python3 tests/equalities.py` recalculates every numeric equality written in the content.
- `python3 tests/kinematics.py` and `python3 tests/dynamics.py` check the symbolic results of the exercises added from the reference books and of Chapter 4: numerical derivatives, Runge-Kutta integration of Newton's second law, linear systems, search of a minimum.
- `python3 tests/answers.py` recomputes, from the data, the numerical results of the first exercises of Chapters 2 and 3 and of relative motion, to be compared with the content.
- `python3 tests/play.py` plays every exercise and every figure in a browser at 1366, 820 and 375 pixels, and checks that nothing overflows, that every staged figure grows, and that the buttons work.

## Publish

GitHub Pages serves the root of the branch `main`. A push updates the site in a minute or two. `sw.js` keeps the page for offline use and takes the new version at the next visit.

## Limits

- Progress is saved in one browser only, and there is no account.
- The symbolic results of the older exercises were derived again by hand, not by a program.
- Open questions about the sources are at the end of [SOURCES.md](SOURCES.md).

## Credits

Exercises: see [SOURCES.md](SOURCES.md). Statements are shortened, translated and redrawn for the quiz.
Text and formulas are set in Computer Modern, the typeface of the handouts, with Latin Modern (GUST Font License) for a few signs. Formulas are displayed with [KaTeX](https://katex.org) (MIT licence, `vendor/KATEX-LICENSE`).
