# Note for ChatGPT: what this project is and how to continue it

Read this first, then `README.md`. You are helping the leader of the STJ (Senior Teaching Junior) physics team at the
Institute of Technology of Cambodia (ITC).

## The goal

A website where first-year engineering students practise the STJ physics handouts as a quiz, like Kahoot, on a phone or a laptop.
The handout exercises are hard. We do not make them easier: we cut each one into a continuous chain of small multiple-choice steps,
each of which can be done in the head, until the final answer is found.

## What is done (27 December 2026)

- 153 exercises, 823 steps: Chapter 2 straight-line motion (35), Chapter 3 motion in 2D and 3D (60), Relative motion (44), Midterm sheets (14).
- One page. The first question shows at once. Random order inside each level, from (*) to (*****).
- Filter by chapter and difficulty, points, skipped exercises come back, Reset progress, "Play this selection again".
- A figure for every exercise, all of them moving, in the style of the team's lecture slides: cars, boats, roads, rivers,
  mechanisms, gears, and real 3D scenes that can be turned by dragging.
- Zoom (wheel, two fingers, + and −). Pause freezes the motion. Reposition brings back the original figure with its given values.
- Works offline: `index.html` holds everything (fonts, formulas, data).

## Files

| File | What it is |
|---|---|
| `content/*.txt` | statements, figures and questions. **Change the quiz here.** |
| `src/app.html` | page design and quiz logic |
| `src/figure.js` | the figure engine: materials, vehicles, people, vectors, 3D, label placement |
| `build.py` | checks the content and builds `index.html` |
| `index.html` | the finished site. Never edit it by hand, it is rebuilt |
| `tests/answers.py`, `tests/play.py` | recompute the results; play every exercise in a browser |

After any change: `python3 build.py`, then `python3 tests/play.py` (it must say 0 problems at both sizes).

## How a question is written

```
# 2.5 | 1 | Coin from the Leaning Tower
S A coin falls freely from rest. Up is positive and $y=0$ at the release point.
F (figure commands, see README)
Q Which pair is right? ;; $v_y=-gt,\; y=-\frac12gt^2$ | $v_y=gt,\; y=-\frac12gt^2$ | $v_y=-gt,\; y=-gt^2$ | $v_y=-g,\; y=-gt$ ;; Up is positive, so $a_y=-g$; start from rest at the origin.
```

The right answer is always the first option; the page shuffles them. Every question has exactly 4 options and a short reason.

## Rules from the team leader

**Physics**
- Use only the exercises of the handouts. Do not invent exercises, data or sources. Keep the original values and situation.
- Each step must follow from the previous one and lead to the final answer. Wrong options must be believable mistakes.
- Recalculate every number before writing it.
- A figure must never show information that the statement does not give.

**Notation**
- Vectors have arrows, never bold: $\vec r,\vec v,\vec a$. Unit vectors $\vec u_x,\vec u_y,\vec u_z,\vec u_r,\vec u_\theta$. Cross product $\wedge$.
- Relative motion: absolute = relative + entrainment (+ Coriolis for accelerations).
- Colours: absolute red, relative blue, entrainment green, Coriolis and accelerations purple, basis vectors orange, dimensions teal.

**Design**
- Clear, simple English: many students are not comfortable in French.
- Gentle light colours that do not tire the eyes. No pure white.
- Difficulty is written with asterisks (*), not with star drawings.
- Everything on one page, no separate chapter pages. Every exercise has a figure. Every animation has a Pause button.
- Figures must look like the lecture slides: detailed, clean, labelled in the same typeface as the formulas.

## Known limits

- The Chapter 3 results were compared with the team's solutions PDF and only partly recalculated by the script.
- Relative motion, exercise 12 of the handout: the data give a rotation of 18 turns per second, which is not realistic. It is probably 18 turns
  per minute. The leader should check the handout.
- The handouts cover only the first half of Engineering Physics I. The chapters of the second half will come later: add them as a new
  `content/5-....txt` file and add its short name to `SHORT` in `build.py`. Do not write them before the official material exists.
