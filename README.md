# engineering-quiz

An interactive web-based learning platform featuring engineering quizzes, conceptual challenges, and exam-style practice with instant feedback and detailed explanations.

The first quiz is **STJ Physics Quiz**: step-by-step quizzes for first-year engineering students, from straight-line kinematics to relative motion.
Open the page and the first question is there. Each handout exercise is a chain of small multiple-choice steps, from the first idea
to the final answer, with a moving figure drawn like the lecture slides. Exercises come in random order inside each level, from (\*) to (\*\*\*\*\*).

153 exercises, 823 steps: Chapter 2 (35), Chapter 3 (60), Relative motion (44), Midterm preparation sheets (14).

## Use it

- **On a computer or phone:** open `index.html`. It is one file with everything inside, so it also works offline and can be sent on Telegram.
- **As a website:** Settings > Pages > Deploy from a branch > `main` / root. After the first visit it also opens offline.
- **Link to one exercise:** add its number, for example `#2.7`, `#3.51` or `#R25`.
- **Keyboard:** 1 to 4 to answer, Enter for the next step, P to pause or play the figure; with the figure selected, + and − zoom and the arrow keys turn or move it.
- **The figure:** zoom with the wheel, two fingers or the + and − buttons; drag to turn a 3D figure (or to move a zoomed one). Pause freezes the motion where it is. Reposition brings back the original figure of the statement, with its given lengths and angles.

The Filter button chooses chapters and difficulty levels. A finished exercise is not asked again; a skipped one comes back at the end.
When a selection is finished, it can be played again, and Reset progress erases the points and finished exercises.
Progress is saved only in the browser that is used.

## Change the questions

Edit the text files in `content/`, then run `python3 build.py`. It checks the format and rebuilds `index.html`.

```
# 2.1 | 1 | Title               number | stars | title
S Statement, with $LaTeX$.
F l 0 0 5 0;p A 0 0            optional sketch
Q Question? ;; right answer | wrong | wrong | wrong ;; short explanation
```

The right answer is always written first; the page shuffles the options.

### Figures

Every exercise has an `F` line: drawing commands separated by `;`.

| Command | Draws |
|---|---|
| `p NAME x y` | point (`p • x y` for a moving point without a name) |
| `l`, `d`, `b`, `B` + `x1 y1 x2 y2` or two point names | line, dashed line, link of a mechanism, slotted link |
| `L x y angle` / `o NAME` | sliding collar / fixed pivot under a point |
| `h x1 y x2` | hatched ground (a ceiling when `x2 < x1`) |
| `y x y x y...`, `Y t0 t1 x(t) , y(t)` | surface with soil below it: ramp, hill |
| `r x y w h MATERIAL angle` | rectangle: water, river, canal (`angle` = direction of the flow), rock, building, wall, crate, cabin, screen, walkway, window, rain, tree, tower |
| `R x1 y1 x2 y2`, `A x y r from to`, `K x y r` | road seen from above: straight, arc, ring |
| `c x y r angle`, `g x y r angle teeth`, `f x y r`, `C x y r` | disc with spokes, gear, fixed ring, dashed circle |
| `a x y r from to`, `e x y from to label` | arc, marked angle (degrees) |
| `v vb vg va vo vk` + `x y dx dy label` | arrow: absolute (red), relative (blue), entrainment (green), acceleration (purple), basis vector (orange), axis (black) |
| `m x1 y1 x2 y2 label` / `n P Q label` / `t x y text` | dimension / length beside a segment / text |
| `w x y cw/ccw label` | rotation arrow |
| `i NAME x y angle mirror` | drawing; the names are the keys of `ICON` in `src/figure.js` (`mirror` = -1: facing left) |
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
To make a figure move, add `Z seconds` (negative for an endless loop) and write moving numbers in braces, where `T` goes from 0 to 1:
`F Z 4;h 0 0 10;i car {10*T*T} 0`. `O 0.4` says that the original figure is the one at T = 0.4 (otherwise T = 0); `O 0 near` also draws it larger; A shared value is defined first with `=name formula`; `cd` and `sd` are cosine and sine in degrees.

## Tests

- `python3 tests/answers.py` recomputes the numerical results (needs numpy).
- `python3 tests/play.py` plays every exercise and every figure in a browser at laptop and phone sizes (needs playwright and Chrome).

## Sources

The exercises come from the ITC-STJ Physics handouts, which name the source of each one (ITC lectures, tutorials and homework;
Young & Freedman; Hibbeler; H Prépa; Dunod; Précis; Badel). Statements are shortened and sketches redrawn for the quiz; the data are unchanged.
Text and formulas are set in Computer Modern, the typeface of the handouts, with Latin Modern (GUST Font License) for a few signs. Formulas are displayed with [KaTeX](https://katex.org) (MIT licence, `vendor/KATEX-LICENSE`).
