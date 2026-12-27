"""Recomputes every numeric equality written in content/ (such as "27.0^2/12.4 = 58.8 m") and reports the ones that are false.
Only sides without letters can be evaluated; the count at the end says how many equalities were checked."""
import math, pathlib, re, sys

FUN = dict(sin=math.sin, cos=math.cos, tan=math.tan, arcsin=math.asin, arccos=math.acos, arctan=math.atan, ln=math.log)  # in radians; "°" multiplies by pi/180
UNIT = r"(?:km/h|mi/h²?|m/s²|m/s|mm/s²|mm/s|ft/s²|ft/s|in\./s²|in\./s|rad/s²|rad/s|m³/s|m²/s|m/min|km|cm|mm|kg|min|mi|ft|in\.|lb|rad|Hz|m⁻¹|m|s|h|N|g)"


def tokens(s):
    out = []
    while s := s.lstrip():
        for kind, rx in (("n", r"\d+(?:\\,\d{3})*(?:\.\d+)?"), ("f", r"\\(arcsin|arccos|arctan|sin|cos|tan|ln)"), ("c", r"\\(?:[dt]?frac|sqrt|times|cdot|pi|circ|left|right|tfrac)"), ("o", r"[-+/()^{}\[\]°]")):
            if m := re.match(rx, s):
                out.append((kind, m[1] if kind == "f" else m[0].replace("\\,", ""))); s = s[m.end():]
                break
        else:
            if m := re.match(r"\\[,;! ]|~", s):
                s = s[m.end():]
            else:
                raise ValueError(s[:12])
    return [t for t in out if t[1] not in (r"\left", r"\right")]


def value(src):
    t, i = tokens(src), 0

    def peek():
        return t[i] if i < len(t) else ("", "")

    def take(want=None):
        nonlocal i
        if want and peek()[1] != want:
            raise ValueError(want)
        i += 1
        return t[i - 1]

    def group():  # {...} or a single digit, as in \frac12
        if peek()[1] == "{":
            take(); v = total(); take("}")
            return v
        kind, s = take()
        if kind != "n":
            raise ValueError(s)
        if len(s) > 1 and "." not in s:
            t[i - 1] = ("n", s[1:]); back(); return float(s[0])
        return float(s)

    def back():
        nonlocal i
        i -= 1

    def atom():
        kind, s = take()
        if kind == "n":
            v = float(s)
        elif s in "([":
            v = total(); take({"(": ")", "[": "]"}[s])
        elif s == "{":
            v = total(); take("}")
        elif "frac" in s:
            a = group(); v = a / group()
        elif s == r"\sqrt":
            v = math.sqrt(group())
        elif s == r"\pi":
            v = math.pi
        else:
            raise ValueError(s)
        while peek()[1] in ("^", "°"):
            v = v ** group() if take()[1] == "^" else math.radians(v)
        return v

    def factor():
        if peek()[0] == "f":
            f = FUN[take()[1]]
            power = 1
            if peek()[1] == "^":
                take(); power = group()
            return f(factor() if peek()[0] == "f" else atom()) ** power
        return atom()

    def product():
        v = factor()
        while True:
            s = peek()[1]
            if s in (r"\times", r"\cdot"):
                take(); v *= -factor() if peek()[1] == "-" and take() else factor()
            elif s == "/":
                take(); v /= factor()
            elif peek()[0] in "nf" and s or s in ("(", "[") or s.startswith("\\"):
                v *= factor()
            else:
                return v

    def total():
        sign = -1 if peek()[1] == "-" and take() else 1
        if peek()[1] == "+":
            take()
        v = sign * product()
        while peek()[1] in ("+", "-"):
            v += product() if take()[1] == "+" else -product()
        return v
    v = total()
    if i != len(t):
        raise ValueError("rest")
    return v


def sides(math_):
    """Split a formula at = and at implications, quads and commas; drop the units."""
    math_ = re.sub(r"(?:\\ )?\\text\{ ?(?:or|and) [^{}]*\}|\\ \\text\{or\}", ";", math_)
    units = set(re.findall(r"\\text\{([^{}]*)\}", math_))
    if len(units) > 1:  # a change of units, such as km/h into m/s
        return
    math_ = re.sub(r"\\text\{[^{}]*\}(?:\^(?:\{[^{}]*\}|\d))?", " ", math_)
    for piece in re.split(r"\\quad|\\qquad|\\Rightarrow|\\Leftrightarrow|\\ge|\\le(?!ft)|[<>:;]|(?<!\\),(?!\d)|\\to", math_):
        yield [s for s in re.split(r"\\approx|=", piece)]


def close(a, b, sa, sb):
    """Equal within the rounding of the shorter number (one unit of its last digit, with a little room for rounded inputs)."""
    def step(s):
        m = re.fullmatch(r"\s*[-+]?\s*(\d+(?:\\,\d{3})*)(?:\.(\d+))?\s*(?:\\times10\^\{?(-?\d+)\}?)?\s*", re.sub(r"\\[,;! ]", "", s))
        return 10.0 ** (int(m[3] or 0) - len(m[2] or "")) if m else math.radians(1) if "°" in s else 0
    return abs(a - b) <= max(1.5 * max(step(sa), step(sb)), 0.012 * max(abs(a), abs(b)), 1e-9)


checked = bad = 0
for path in sorted((pathlib.Path(__file__).parent.parent / "content").glob("*.txt")):
    ex = ""
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            ex = line[2:].split(" | ")[0]
        if line[:2] not in ("Q ", "D ", "S "):
            continue
        if line[0] == "Q":  # the question, the right answer and the reason; wrong answers are wrong on purpose
            a, b, c = line[2:].split(" ;; ")
            line = "Q " + a + " ; " + b.split(" | ")[0] + " ; " + c
        for m in re.finditer(r"\$([^$]*)\$(\s*(?:%s)?)" % UNIT, line):
            for chain in sides(m[1]):
                known = []
                for s in chain:
                    try:
                        known.append((value(s), s))
                    except (ValueError, IndexError, ZeroDivisionError, KeyError, OverflowError):
                        known.append(None)
                for p, q in zip(known, known[1:]):
                    if p and q and p[1].strip(" \\") != "1":  # "1 in = 2.54 cm" is a change of units
                        checked += 1
                        if not close(p[0], q[0], p[1], q[1]):
                            bad += 1
                            print(f"{ex}: {p[1].strip()} = {p[0]:.5g}, but written {q[1].strip()}   in {m[1][:90]}")
print(checked, "numeric equalities checked,", bad, "to look at")
sys.exit(bad > 0)
