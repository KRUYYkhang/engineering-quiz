"""Check content/*.txt and build the single-file site index.html.  Usage: python3 build.py"""
import base64, json, math, pathlib, re, sys

ROOT = pathlib.Path(__file__).parent
SHORT = ["Chapter 1", "Chapter 2", "Chapter 3", "Chapter 4", "Midterm prep"]


def numbers(points):
    return " ".join(f"{v:.4g}" for p in points for v in p)


def dog(T, d=6, v0=1, v=1.5):
    """Pursuit curve of Euler's dog at the fraction T of the chase: dog x, dog y, walker x."""
    x, y, n = 0.0, -d, 4000
    dt = v * d / (v * v - v0 * v0) / n
    for i in range(int(T * n * .97)):
        a = v0 * i * dt
        r = math.hypot(a - x, y)
        x, y = x + v * dt * (a - x) / r, y - v * dt * y / r
    return x, y, v0 * T * n * .97 * dt


ENV = {k: getattr(math, k) for k in ("sin", "cos", "exp", "log", "sqrt", "hypot", "pi")}
ENV |= dict(abs=abs, min=min, max=max, dog=dog, cd=lambda a: math.cos(math.radians(a)), sd=lambda a: math.sin(math.radians(a)),
            at=lambda y, x: math.degrees(math.atan2(y, x)), acosd=lambda x: math.degrees(math.acos(x)))
FRAMES = 48
STAGE = r"(?:@[\d+.]+ )?"  # "@2 " from question 2, "@2+ " once it is answered, "@2..4 " until question 4 is answered


def animate(src):
    """Return the figure with moving numbers written #0, #1..., their values over time, the duration, and the fraction at which the figure is the one of the statement."""
    # "*8 command" repeats a command with J = 0 to 7; a stage "@2 " in front stays in front of each copy
    src = re.sub(rf"(?<![^;])({STAGE})\*(\d+) ([^;]*)", lambda m: ";".join(m[1] + re.sub(r"\bJ\b", str(j), m[3]) for j in range(int(m[2]))), src)
    parts = src.split(";")
    defs = [c[1:].split(" ", 1) for c in parts if c[0] == "="]
    dur, *more = next((c[2:].split() for c in parts if c.startswith("Z ")), ["0"])  # "Z 6" or "Z 6 192": 192 stored moments for a fast motion
    dur, count = float(dur), int(more[0]) if more else FRAMES
    still = next((c[2:] for c in parts if c.startswith("O ")), "0")
    body = ";".join(c for c in parts if c[0] != "=" and c[:2] not in ("Z ", "O "))
    if not dur:
        return figure(body, dict(ENV, T=0)), [], 0, still
    frames = []
    for i in range(count + 1):
        env = dict(ENV, T=i / count)
        for name, e in defs:
            env[name] = eval(e, {"__builtins__": {}}, env)
        now = re.sub(r"(?<= )\{([^{}]*)\}(?= |;|$)", lambda m: f"{eval(m[1], {'__builtins__': {}}, env):.4f}", body)
        frames.append(figure(now, env))

    def trail(m):  # "T name 2": path of the second point or object of that name
        nth = int(m[3] or 1) - 1
        found = [re.findall(rf"(?:^|;){STAGE}(3?)[pi] {re.escape(m[2])} ([^;]*)", f)[nth] for f in frames]
        dim = 3 if found[0][0] else 2
        return m[1] + found[0][0] + "j " + numbers([float(v) for v in f[1].split(" ")[:dim]] for f in found)
    names = {m[0]: trail(m) for m in re.finditer(rf"(?<![^;])({STAGE})T (\S+?)(?: (\d))?(?=;|$)", body)}
    frames = [re.split("([; ])", ";".join(names.get(c, c) for c in f.split(";"))) for f in frames]
    assert len({len(f) for f in frames}) == 1
    out, tracks, seen = [], [], {}
    for values in zip(*frames):
        if len(set(values)) == 1:
            out.append(values[0])
            continue
        tr = tuple(float(f"{float(v):.4g}") for v in values)
        if tr not in seen:
            seen[tr] = len(tracks)
            tracks.append(tr)
        out.append(f"#{seen[tr]}")
    return "".join(out), tracks, dur, still


def figure(src, env):
    """Expand the formula commands into lists of points; capital letters are the 3D ones."""
    env = dict(env)

    def sample(a, b, exprs, n=60):  # expressions come from this repository's own content files
        for i in range(n + 1):
            env["t"] = float(a) + (float(b) - float(a)) * i / n
            yield [eval(e, {"__builtins__": {}}, env) for e in exprs]
    if src.startswith("G "):
        head, xl, yl = src[2:].split(" | ")
        a, b, f = head.split(" ", 2)
        return "G " + ";".join(f"{x:.3g},{y:.3g}" for x, y in sample(a, b, ["t", f])) + f" | {xl} | {yl}"
    if src.startswith("g "):
        return src
    out = []
    for cmd in src.split(";"):
        stage = re.match(STAGE, cmd)[0]
        k, *a = cmd[len(stage):].split(" ")
        kind, _, rider = k.partition(":")
        if kind not in ("u", "U", "q", "Q", "Y"):
            out.append(cmd)
            continue
        d, ex = stage + ("3" if kind in "UQ" else ""), " ".join(a[2:]).split(" , ")
        out.append(f"{d}{dict(u='s', q='j', y='y')[kind.lower()]} {numbers(sample(a[0], a[1], ex))}")
        if kind in "qQ":  # a ball, or the object named after the colon, runs along the curve
            now = float(a[0]) + (float(a[1]) - float(a[0])) * env["T"]
            at = " ".join(f"{v:.4f}" for v in next(sample(now, now, ex)))
            out.append(f"{d}i {rider} {at}" if rider else f"{d}p • {at}")
    return ";".join(out)


def parse(path):
    chapter, ex = None, None
    for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        def need(ok, why):
            if not ok:
                sys.exit(f"{path.name}:{n}: {why}\n  {line}")
        if not line.strip():
            continue
        tag, body = line[0], line[2:]
        need(line.count("$") % 2 == 0, "odd number of $")
        if tag == "@":
            short, title = body.split(" | ")
            chapter = dict(short=short, title=title, ex=[])
        elif tag == "#":
            id_, stars, title = body.split(" | ")
            need(1 <= int(stars) <= 5, "stars must be 1 to 5")
            ex = dict(id=id_, stars=int(stars), title=title, s="", q=[])
            chapter["ex"].append(ex)
        elif tag == "S":
            ex["s"] = body
        elif tag == "F":
            try:
                ex["f"], ex["k"], ex["d"], ex["o"] = animate(body)
            except Exception as err:
                need(False, f"figure: {err!r}")
        elif tag == "Q":
            parts = body.split(" ;; ")
            need(len(parts) == 3, "a question needs: text ;; options ;; why")
            opts = [o.strip() for o in parts[1].split(" | ")]
            need(len(opts) == 4, f"{len(opts)} options instead of 4")
            need(len(set(opts)) == 4, "two identical options")
            ex["q"].append(dict(t=parts[0], o=opts, w=parts[2]))
        elif tag == "X":
            ex["q"][-1]["x"] = [x.strip() for x in body.split(" | ")]
            need(len(ex["q"][-1]["x"]) == 3, "X needs one remark for each of the 3 wrong options")
        elif tag == "D":
            ex["q"][-1].setdefault("d", []).append(body)
        else:
            need(False, "unknown line type")
    for e in chapter["ex"]:
        if not e["s"] or not e.get("f") or len(e["q"]) < 3:
            sys.exit(f"{path.name}: {e['id']} needs a statement, a figure and at least 3 steps")
        late = [m for m in re.findall(r"@(\d+)|\.\.(\d+)", e["f"]) if not 1 <= int(m[0] or m[1]) <= len(e["q"])]
        if late:
            sys.exit(f"{path.name}: the figure of {e['id']} names a question that does not exist: {late}")
    return chapter


def main():
    data = []
    for c in (parse(p) for p in sorted((ROOT / "content").glob("*.txt"))):
        if data and data[-1]["short"] == c["short"]:  # a chapter may be written in several files
            data[-1]["ex"] += c["ex"]
        else:
            data.append(c)
    assert [c["short"] for c in data] == SHORT
    ids = [e["id"] for c in data for e in c["ex"]]
    assert len(ids) == len(set(ids)), "duplicate exercise id"
    v = ROOT / "vendor"
    fonts = {p.name: base64.b64encode(p.read_bytes()).decode() for p in (v / "fonts").glob("*.woff2")}

    def face(m):
        name = re.search(r"fonts/([\w-]+\.woff2)", m[0])[1]
        if name not in fonts:
            return ""
        return re.sub(r"src:[^}]*", f"src:url(data:font/woff2;base64,{fonts[name]}) format('woff2')", m[0])
    css = re.sub(r"@font-face\{[^}]*\}", face, (v / "katex.min.css").read_text())
    for n, (style, weight) in {"regular": ("normal", 400), "italic": ("italic", 400), "bold": ("normal", 700)}.items():
        b = base64.b64encode((v / f"fonts/LM-{n}.woff").read_bytes()).decode()
        css += f"@font-face{{font-family:LM;font-style:{style};font-weight:{weight};src:url(data:font/woff;base64,{b}) format('woff')}}"
    page = (ROOT / "src/app.html").read_text(encoding="utf-8")
    for name in ("figure", "parts", "solid", "fun"):
        page = page.replace(f"/*{name.upper()}*/", (ROOT / f"src/{name}.js").read_text(encoding="utf-8"))
    for key, val in {
        "/*KATEX_CSS*/": css,
        "/*KATEX_JS*/": (v / "katex.min.js").read_text().replace("</script", "<\\/script"),
        "/*DATA*/": json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/"),
    }.items():
        page = page.replace(key, val)
    (ROOT / "index.html").write_text(page, encoding="utf-8")
    print(f"index.html: {len(ids)} exercises, {sum(len(e['q']) for c in data for e in c['ex'])} steps, {len(page)//1024} kB")


main()
