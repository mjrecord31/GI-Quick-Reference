"""
Patient Education Diagrams: anatomy after surgery and procedures.

One patient diagram for every operation in the Surgical anatomy section
(anatomy.html). The geometry is NOT redrawn by hand: it is read from the
same data the clinician page uses (<script id="gi-anatomy-data"> in
anatomy.html), so the two always match. This file only

  * restyles it as a black-and-white line drawing (same look as diagrams.py:
    hollow tubes, removed parts as faint dashed outlines, devices dark),
  * swaps the clinical callouts for plain-language ones (surgery_text.py), and
  * gives each operation a patient title, category and description.

Build:  python3 tools/patient-diagrams/build.py surg-whipple   (or no id for all)
"""
import json, os, re, html, textwrap
from diagrams import INK, SOFT, W, lab, LIVER
from surgery_text import LABELS, PROCS, CATEGORY, SKIP, TEXTS
from diagrams import text as _text

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))

ROUX_FILL = "#fff"        # re-routed bowel: drawn like any other bowel, as in the rest of the set
DEVICE = "#1b1b1b"


def load_data():
    s = open(os.path.join(ROOT, "anatomy.html"), encoding="utf-8").read()
    tag = '<script type="application/json" id="gi-anatomy-data">'
    i = s.index(tag) + len(tag)
    return json.loads(s[i:s.index("</script>", i)])


DATA = load_data()
BASE = DATA["base"]
VIEWS = {v["id"]: v for v in DATA["views"]}

# ---- stomach outline and clips, copied from the anatomy.html renderer ----
GASTRIC = {"stomach", "antrum", "gastricRemnant", "b1Remnant", "pouch", "excludedStomach"}
STOMACH = ("M333 92 C335 128 354 164 384 182 C364 196 344 210 324 219 L322 233 C346 243 378 248 404 246 "
           "C440 244 466 222 468 188 C470 150 458 108 434 88 C414 72 376 68 360 78 C352 83 348 88 347 92 Z")
POUCH = "M333 92 C330 114 338 130 357 132 C374 133 383 120 378 106 C373 95 360 90 347 92 Z"
B1TAIL = "M436 200 C432 214 418 224 400 226 C370 230 342 230 320 226"


def cut_y(x):
    return 168 + 0.3507 * (x - 352)


GCLIP = {
    "gastricRemnant": [(280, 0), (620, 0), (620, cut_y(620)), (280, cut_y(280))],
    "b1Remnant": [(280, 0), (620, 0), (620, cut_y(620)), (280, cut_y(280))],
    "antrum": [(280, cut_y(280) + 3), (620, cut_y(620) + 3), (620, 420), (280, 420)],
    "excludedStomach": [(388, 20), (620, 20), (620, 420), (280, 420), (280, 141), (366, 141), (390, 122)],
    "oagbExcluded": [(373, 20), (620, 20), (620, 420), (280, 420), (280, 214), (373, 214)],
}


# ---------------------------------------------------------------- geometry helpers
def _nums(d):
    v = [float(n) for n in re.findall(r"-?\d+(?:\.\d+)?", d)]
    return list(zip(v[0::2], v[1::2]))


def layer_points(L):
    b = BASE[L["base"]]
    t = b.get("type", "path")
    if L["base"] in GASTRIC and L["kind"] in ("native", "ghost"):
        return _nums(POUCH if L["base"] == "pouch" else STOMACH)
    if t == "rect":
        return [(b["x"], b["y"]), (b["x"] + b["w"], b["y"] + b["h"])]
    if t == "point":
        return [(b["x"], b["y"])]
    if t == "circle":
        r = b["r"] + b.get("w", 0)
        return [(b["x"] - r, b["y"] - r), (b["x"] + r, b["y"] + r)]
    if t == "dots":
        return [tuple(p) for p in b["pts"]]
    if t == "lams":
        return [(b["x1"], b["y1"]), (b["x2"], b["y2"])]
    pts = _nums(b["d"])
    w = b.get("w", 0) / 2
    return [(x - w, y - w) for x, y in pts] + [(x + w, y + w) for x, y in pts]


def fit_path(d, x, y, w, h):
    """Stretch an absolute M/L/C/Q/Z path so its bounding box fills the box (x, y, w, h)."""
    pts = _nums(d)
    x0, x1 = min(p[0] for p in pts), max(p[0] for p in pts)
    y0, y1 = min(p[1] for p in pts), max(p[1] for p in pts)
    sx, sy = w / (x1 - x0), h / (y1 - y0)
    out, toks, i = [], re.findall(r"[MLCQZ]|-?\d+(?:\.\d+)?", d), 0
    while i < len(toks):
        t = toks[i]
        if t in "MLCQZ":
            out.append(t); i += 1
        else:
            out.append(f"{x + (float(t) - x0) * sx:.1f},{y + (float(toks[i + 1]) - y0) * sy:.1f}"); i += 2
    return " ".join(out)


# ---------------------------------------------------------------- drawing (anatomy coordinates)
class Pen:
    """Collects SVG in anatomy.html coordinates; `k` is the scale the group is drawn at,
    so outline weights can be divided by it and come out at the standard W on paper."""

    def __init__(self, k, pid):
        self.k, self.pid, self.out, self.defs, self.batch, self.liver = k, pid, [], [], [], None

    def ew(self, w):            # a line weight that is w on paper
        return w / self.k

    # consecutive solid tubes share one outline pass and one fill pass, so lumens merge where they meet
    def flush(self):
        if not self.batch:
            return
        e = self.ew(W)
        a = "".join(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w + 2 * e:.2f}" stroke-linecap="{cap}" stroke-linejoin="round"/>'
                    for d, w, fill, cap in self.batch)
        b = "".join(f'<path d="{d}" fill="none" stroke="{fill}" stroke-width="{w:.2f}" stroke-linecap="{cap}" stroke-linejoin="round"/>'
                    for d, w, fill, cap in self.batch)
        self.out.append(a + b)
        self.batch = []

    def put(self, s):
        self.flush()
        self.out.append(s)

    def clip(self, key):
        if key not in GCLIP:
            return None
        cid = f"{self.pid}-clip-{key}"
        if not any(cid in d for d in self.defs):
            pts = " ".join(f"{x:.1f},{y:.1f}" for x, y in GCLIP[key])
            self.defs.append(f'<clipPath id="{cid}"><polygon points="{pts}"/></clipPath>')
        return cid

    def gastric(self, L):
        base, kind = L["base"], L["kind"]
        d = POUCH if base == "pouch" else STOMACH
        cid = self.clip(L.get("clip") or base)
        open_, close = (f'<g clip-path="url(#{cid})">', "</g>") if cid else ("", "")
        if kind == "ghost":
            self.put(open_ + f'<path d="{d}" fill="none" stroke="{SOFT}" stroke-width="{self.ew(1.8):.2f}" stroke-dasharray="{self.ew(6):.1f} {self.ew(5):.1f}" stroke-linecap="butt"/>' + close)
            return
        self.put(open_ + f'<path d="{d}" fill="#fff" stroke="{INK}" stroke-width="{self.ew(W):.2f}" stroke-linejoin="round"/>' + close)
        if cid:   # close the cut edge: the clip polygon's outline, kept only where it crosses the stomach
            sid = f"{self.pid}-shape-{base}"
            if not any(sid in x for x in self.defs):
                self.defs.append(f'<clipPath id="{sid}"><path d="{d}"/></clipPath>')
            key = L.get("clip") or base
            pts = " ".join(f"{x:.1f},{y:.1f}" for x, y in GCLIP[key])
            self.put(f'<g clip-path="url(#{sid})"><polygon points="{pts}" fill="none" stroke="{INK}" stroke-width="{self.ew(2 * W):.2f}" stroke-linejoin="round"/></g>')
        if base == "b1Remnant":
            self.batch.append((B1TAIL, 18, "#fff", "round"))

    def layer(self, L):
        base, k = L["base"], L["kind"]
        b = BASE[base]
        t = b.get("type", "path")
        if base in GASTRIC and k in ("native", "ghost"):
            return self.gastric(L)
        ghost_attrs = f'fill="none" stroke="{SOFT}" stroke-width="{self.ew(1.8):.2f}" stroke-dasharray="{self.ew(6):.1f} {self.ew(5):.1f}" stroke-linecap="butt"'
        if t == "rect" and k != "ghostOutline":
            self.liver = (b["x"], b["y"], b["w"], b["h"])
        if t == "rect":
            if k == "ghostOutline":
                return self.put(f'<path d="{fit_path(LIVER, b["x"], b["y"], b["w"], b["h"])}" {ghost_attrs}/>')
            return self.put(f'<path d="{fit_path(LIVER, b["x"], b["y"], b["w"], b["h"])}" fill="#fff" stroke="{INK}" stroke-width="{self.ew(W):.2f}" stroke-linejoin="round"/>')
        if t == "point":
            return self.put(f'<circle cx="{b["x"]}" cy="{b["y"]}" r="4" fill="#fff" stroke="{INK}" stroke-width="{self.ew(2):.2f}"/>')
        if t == "staple":
            return self.put(f'<path d="{b["d"]}" fill="none" stroke="{INK}" stroke-width="{self.ew(2.4):.2f}" stroke-dasharray="{self.ew(1.5):.1f} {self.ew(2.5):.1f}" stroke-linecap="butt"/>')
        if t == "dots":
            fill = "#777" if k in ("mass", "device") else "#fff"
            return self.put("".join(f'<circle cx="{p[0]}" cy="{p[1]}" r="{b["r"]}" fill="{fill}" stroke="{INK}" stroke-width="{self.ew(1.4):.2f}"/>' for p in b["pts"]))
        if t == "lams":
            dx, dy = b["x2"] - b["x1"], b["y2"] - b["y1"]
            ln = (dx * dx + dy * dy) ** .5
            nx, ny = -dy / ln * 9, dx / ln * 9
            s = f'<line x1="{b["x1"]}" y1="{b["y1"]}" x2="{b["x2"]}" y2="{b["y2"]}" stroke="{DEVICE}" stroke-width="9"/>'
            s += f'<line x1="{b["x1"]}" y1="{b["y1"]}" x2="{b["x2"]}" y2="{b["y2"]}" stroke="#fff" stroke-width="3"/>'
            for x, y in ((b["x1"], b["y1"]), (b["x2"], b["y2"])):
                s += f'<line x1="{x - nx:.1f}" y1="{y - ny:.1f}" x2="{x + nx:.1f}" y2="{y + ny:.1f}" stroke="{DEVICE}" stroke-width="4" stroke-linecap="round"/>'
            return self.put(s)
        if t == "circle":
            if b.get("w"):
                col = DEVICE if k in ("device", "stent") else INK
                return self.put(f'<circle cx="{b["x"]}" cy="{b["y"]}" r="{b["r"]}" fill="none" stroke="{col}" stroke-width="{b["w"]}"/>'
                                + (f'<circle cx="{b["x"]}" cy="{b["y"]}" r="{b["r"]}" fill="none" stroke="#fff" stroke-width="{max(b["w"] - self.ew(2 * W), 0.6):.2f}"/>' if k not in ("device", "stent") else ""))
            fill = {"device": "#555", "mass": "#9a9a9a", "collection": "#e6e6e6"}.get(k, "#fff")
            return self.put(f'<circle cx="{b["x"]}" cy="{b["y"]}" r="{b["r"]}" fill="{fill}" stroke="{INK}" stroke-width="{self.ew(2):.2f}"/>')
        if t == "area":
            if k == "ghostOutline":
                return self.put(f'<path d="{b["d"]}" {ghost_attrs}/>')
            fill = {"mass": "#9a9a9a", "collection": "#e6e6e6", "rouxArea": ROUX_FILL, "organ": "#f3f3f3", "device": "#555"}.get(k, "#fff")
            return self.put(f'<path d="{b["d"]}" fill="{fill}" stroke="{INK}" stroke-width="{self.ew(W):.2f}" stroke-linejoin="round"/>')
        # ---- a tube (bowel, duct, vessel, catheter) ----
        w = b.get("w") or 14
        d = b["d"]
        if self.liver and w <= 8:
            m = re.match(r"M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)", d)
            lx, ly, lw, lh = self.liver
            if m and lx < float(m.group(1)) < lx + lw and abs(float(m.group(2)) - (ly + lh)) < 6:
                x, y = float(m.group(1)), float(m.group(2))
                d = f"M{x} {y - lh * 0.45:.1f} L{x} {y}" + d[m.end():].replace("M", "L", 0)
        if k == "ghost":
            e = self.ew(1.8)
            return self.put(f'<path d="{d}" fill="none" stroke="{SOFT}" stroke-width="{w + 2 * e:.2f}" stroke-dasharray="{self.ew(6):.1f} {self.ew(5):.1f}" stroke-linecap="butt" stroke-linejoin="round"/>'
                            f'<path d="{d}" fill="none" stroke="#fff" stroke-width="{w:.2f}" stroke-linecap="butt" stroke-linejoin="round"/>')
        if k in ("device",):
            return self.put(f'<path d="{d}" fill="none" stroke="{DEVICE}" stroke-width="{max(w, 5)}" stroke-linecap="round" stroke-linejoin="round"/>'
                            f'<path d="{d}" fill="none" stroke="#fff" stroke-width="{max(w - 3.6, 1.2):.1f}" stroke-linecap="round" stroke-linejoin="round"/>')
        if k == "stent":
            return self.put(f'<path d="{d}" fill="none" stroke="{DEVICE}" stroke-width="{w}" stroke-linejoin="round"/>'
                            f'<path d="{d}" fill="none" stroke="#fff" stroke-width="{max(w - 3, 1):.1f}" stroke-dasharray="3 2" stroke-linejoin="round"/>')
        if k == "cut":
            return self.put(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{self.ew(2.2):.2f}" stroke-dasharray="{self.ew(6):.1f} {self.ew(4):.1f}"/>')
        if k == "wall":
            return self.put(f'<path d="{d}" fill="none" stroke="#8a8a8a" stroke-width="{max(w, self.ew(2)):.2f}" stroke-linecap="round"/>')
        if L.get("over"):               # passes in front: a white gap so the crossing reads
            self.flush()
            self.out.append(f'<path d="{d}" fill="none" stroke="#fff" stroke-width="{w + self.ew(2 * W) + 6:.2f}" stroke-linecap="butt" stroke-linejoin="round"/>')
        self.batch.append((d, w, ROUX_FILL if k == "roux" else "#fff", "round"))


def bbox(v):
    pts = []
    for L in v.get("svgLayers", []):
        pts += layer_points(L)
    for a in v.get("anastomoses", []):
        pts.append((a["x"], a["y"]))
    for t in v.get("texts", []):
        if TEXTS.get(t["text"], t["text"]):
            pts += [(t["x"] - 40, t["y"] - 12), (t["x"] + 40, t["y"] + 6)]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    return min(xs), min(ys), max(xs), max(ys)


def make(pid):
    """Returns the diagram function for build.py (600 x 600 drawing + lab() callouts)."""
    v = VIEWS[pid]

    def fn():
        x0, y0, x1, y1 = bbox(v)
        pad = 16
        x0, y0, x1, y1 = x0 - pad, y0 - pad, x1 + pad, y1 + pad
        k = min(580 / (x1 - x0), 580 / (y1 - y0), 1.9)
        ox = 300 - (x0 + x1) / 2 * k
        oy = 300 - (y0 + y1) / 2 * k
        pen = Pen(k, "s-" + pid)
        for L in v.get("svgLayers", []):
            pen.layer(L)
        pen.flush()
        # joins between two pieces of bowel or duct: a small ring
        for a in v.get("anastomoses", []):
            pen.out.append(f'<circle cx="{a["x"]}" cy="{a["y"]}" r="{5.5 / k * 1.25:.2f}" fill="#fff" stroke="{INK}" stroke-width="{pen.ew(2.2):.2f}"/>')
        seen = set()
        for l in v.get("labels", []):
            txt = LABELS.get(pid + ":" + l["text"], LABELS.get(l["text"], l["text"]))
            if not txt or txt in seen:
                continue
            seen.add(txt)
            # same column width as the rest of the set: about 19 characters a line at 14 px
            txt = "\n".join(textwrap.wrap(txt.replace("\n", " "), 19, break_on_hyphens=False))
            lab(l["x"] * k + ox, l["y"] * k + oy, 0, 0, txt, anchor=l.get("side"))
        caps = []
        for t in v.get("texts", []):
            cap = TEXTS.get(t["text"], t["text"])
            if cap:   # panel titles stay on the blank template too (keep=True)
                caps.append(_text(round(t["x"] * k + ox, 1), round(t["y"] * k + oy + 4, 1), cap, "middle", 13, 700, "#333", keep=True))
        defs = f'<defs>{"".join(pen.defs)}</defs>' if pen.defs else ""
        return defs + f'<g transform="translate({ox:.1f},{oy:.1f}) scale({k:.4f})">{"".join(pen.out)}</g>' + "".join(caps)

    return fn


def surgeries():
    """DIAGRAMS rows: (id, title, category, description, fn, extra)."""
    rows = []
    for v in DATA["views"]:
        pid = v["id"]
        if v["category"] == "reference" or pid in SKIP or pid not in PROCS:
            continue
        title, desc, tags = PROCS[pid]
        rows.append(("surg-" + pid, title, CATEGORY[v["category"]], desc, make(pid), None))
    return rows


def tags_for(did):
    return PROCS[did[5:]][2]


SURGERIES = surgeries()
