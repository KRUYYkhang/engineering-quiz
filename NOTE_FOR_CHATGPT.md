# Note for ChatGPT: what this project is and how to continue it

Read this first, then `README.md` (format of the content, figure commands, tests) and the end of `SOURCES.md` (open questions).
You are helping the leader of the STJ (Senior Teaching Junior) physics team at the Institute of Technology of Cambodia (ITC).

## The goal

A website where first-year engineering students practise the STJ physics exercises as a quiz, like Kahoot or Duolingo, on a phone or a laptop.
The exercises are hard. We do not make them easier: we cut each one into a continuous chain of small multiple-choice steps, and each step is a real piece of reasoning.

## What is done (28 December 2026)

- 228 exercises, 1225 steps: Chapter 1 (26), Chapter 2 (37), Chapter 3 with relative motion (117), Chapter 4 (34), Midterm preparation (14).
- Every question has four answers, the reason, a remark on each wrong answer, and at least one line to write on paper.
- Every exercise has a figure; most figures move, and grow with the solution.
- Quark the duck: 23 faces, 13 hats, jokes that follow the subject of the exercise.
- Exercises button (list and search), random button, filter by chapter and level, points, series, ranks, result card, offline use.

## Files

| File | What it is |
|---|---|
| `content/*.txt` | statements, figures and questions. **Change the quiz here.** |
| `src/app.html` | page design and quiz logic |
| `src/figure.js` | the figure engine: materials, vehicles, people, vectors, 3D, label placement |
| `src/parts.js` | machine parts, objects, grounds and scenery of the flat figures |
| `src/solid.js` | the solid 3D machines (crane, excavator, helicopter, robot...) |
| `src/fun.js` | Quark, his lines and hats, confetti, ranks, result card |
| `build.py` | checks the content and builds `index.html` |
| `index.html` | the finished site. Never edit it by hand |
| `SOURCES.md` | where each exercise comes from, open questions |
| `tests/` | see README |

After any change: `python3 build.py`, `python3 tests/equalities.py`, then `python3 tests/play.py` (0 problems at the three sizes).

## Rules from the team leader

**Physics**
- Use only exercises of the ITC sheets, the STJ handouts and the reference books of the repository ITC-STJ-Physics. Do not invent exercises, data or sources. If a source looks wrong, say so in `SOURCES.md`.
- First principles before formulas: system, frame, basis, definition or theorem with its conditions, projection, symbols, numbers, check.
- Each step follows from the previous one. Wrong answers are believable mistakes, and each one gets its own remark.
- Recalculate every number. Check every symbolic result in another way (limits, units, numerical simulation).
- A figure must never show an answer before the step that finds it.

**Notation**
- Vectors have arrows, never bold. Unit vectors with $\vec u$. Cross product $\wedge$. "Anticlockwise".
- The name in a velocity is the name of the thing studied: point $A$ gives $\vec V_{A/\mathcal R}$; a boat or a person gives $\vec V_a$, $\vec V_r$ with the frames named. Not everything is a point $M$.
- Colours: absolute red, relative blue, entrainment green, accelerations and weight purple, basis vectors orange, dimensions teal.

**Design**
- Clear, simple English: many students are not comfortable in French.
- Gentle light colours: warm skin colour (`#f6e2cf`), chosen on 28 December 2026. No pure white. Difficulty is written with asterisks (*).
- No chapter or exercise numbers on the page. No notation button.
- Quark is an original character: cute, funny, an innocent idiot, no scarf. No copyrighted characters.
- Wrong answers get a funny insult. Right answers get praise, half-hearted praise, or a refusal to admit it ("tsk tsk").

## What could come next

- The chapters of the second half of the semester, when the official material exists: a new file in `content/` and its short name in `SHORT` in `build.py`.
- Automatic checks of the symbolic results of the older exercises, as in `tests/dynamics.py`.
