"""
Patient Education Diagrams: source drawings.

Every diagram is a black-and-white line drawing in a 600 x 600 SVG viewBox,
built from a few helpers so the style stays consistent:

  tubes(...)   hollow tubes (esophagus, bowel, ducts). All tubes passed in one
               call share one outline pass and one fill pass, so where tubes
               meet, their lumens merge cleanly.
  lab(...)     a label with a leader line and a dot on the structure.
  tp(...)      moves/scales a path string, so one drawing (the stomach, the
               colon) can be reused at another size in another diagram.

To add a diagram: write a function that returns SVG markup, then add it to
DIAGRAMS at the bottom with its metadata. build.py turns each entry into
  assets/patient-diagrams/svg/<id>.svg
  assets/patient-diagrams/pdf/<id>.pdf
  assets/patient-diagrams/thumbnails/<id>.png
and rewrites the data file the website reads.
"""
import re

INK = "#111"
SOFT = "#9a9a9a"   # context structures drawn faintly
W = 2.6            # standard line weight


# ---------------------------------------------------------------- helpers
def tp(d, ox=0, oy=0, s=1.0):
    """Scale a path by s, then shift it by (ox, oy). Paths use absolute
    M/L/C/Q/Z commands only, so every number pair is an x,y point."""
    nums = iter(re.findall(r"-?\d+(?:\.\d+)?", d))
    out, toks = [], re.findall(r"[MLCQZ]|-?\d+(?:\.\d+)?", d)
    i = 0
    while i < len(toks):
        t = toks[i]
        if t in "MLCQZ":
            out.append(t); i += 1
        else:
            x, y = float(toks[i]), float(toks[i + 1])
            out.append(f"{x*s+ox:.1f},{y*s+oy:.1f}"); i += 2
    return " ".join(out)


def tubes(items, color=INK, fill="#fff", edge=W):
    """items: list of (path, width[, cap]). Outline pass then fill pass."""
    a, b = [], []
    for it in items:
        d, w = it[0], it[1]
        cap = it[2] if len(it) > 2 else "round"
        a.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w+2*edge:.1f}" stroke-linecap="{cap}" stroke-linejoin="round"/>')
        b.append(f'<path d="{d}" fill="none" stroke="{fill}" stroke-width="{w:.1f}" stroke-linecap="{cap}" stroke-linejoin="round"/>')
    return "".join(a) + "".join(b)


def shape(d, fill="#fff", stroke=INK, sw=W, extra=""):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" {extra}/>'


def line(d, stroke=INK, sw=W, dash=None, extra=""):
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<path d="{d}" fill="none" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"{da} {extra}/>'


SHOW = {"labels": True}   # render_diagram(fn, labels=False) turns label text off


def text(x, y, s, anchor="start", size=15, weight=400, fill="#222", italic=False, keep=False):
    if not SHOW["labels"] and not keep:
        return ""
    st = ' font-style="italic"' if italic else ""
    lines = s.split("\n")
    out = []
    for k, ln in enumerate(lines):
        out.append(f'<text x="{x}" y="{y + k*(size+3)}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{fill}"{st} '
                   f'paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round">{ln}</text>')
    if keep:
        return "".join(out)
    # free-standing label text: tagged so the web viewer can hide it
    return f'<g class="pd-label" data-label="{s.replace(chr(10), " ")}">' + "".join(out) + "</g>"


# Labels are laid out as callouts in two columns beside the drawing, so they
# never run off the page or collide. lab() only records the label; the side is
# the column nearest the dot (tx, ty are kept only for readability of old calls).
LABELS = []


def lab(px, py, tx, ty, s, anchor=None, size=None):
    side = "L" if px < 300 else "R"          # nearest column; pass anchor="L"/"R" to force
    if anchor in ("L", "R"):
        side = anchor
    LABELS.append((px, py, side, s))
    return ""


# drawing group transform: the 600 x 600 drawing is shrunk into the middle of an
# 800 x 600 canvas, leaving label columns on both sides
G_S, G_X, G_Y = 0.86, 100 + 42, 42
COL_L, COL_R, LH = 150, 650, 17
BLANK_VIEWBOX = (132, 32, 536, 536)   # the drawing area only (square)


def _layout(col, items):
    """items: list of (y_wanted, n_lines, ...). Spread so blocks do not overlap."""
    items.sort(key=lambda it: it[0])
    ys, prev = [], 14
    for it in items:
        y = max(it[0], prev)
        ys.append(y)
        prev = y + it[1] * LH + 10
    over = prev - 10 - 592
    if over > 0:                       # push back up from the bottom
        nxt = 592
        for k in range(len(items) - 1, -1, -1):
            top = nxt - items[k][1] * LH
            ys[k] = min(ys[k], top)
            nxt = ys[k] - 10
    return ys


def render_diagram(fn, labels=True):
    """Call a diagram function and return the SVG body (800 x 600 canvas).
    labels=False gives the blank template: no callouts and no label text;
    pair it with BLANK_VIEWBOX, which crops to the drawing."""
    LABELS.clear()
    SHOW["labels"] = labels
    try:
        body = fn()
    finally:
        SHOW["labels"] = True
    out = [f'<g transform="translate({G_X},{G_Y}) scale({G_S})">{body}</g>']
    if not labels:
        return "".join(out)
    for side, colx, anchor in (("L", COL_L - 8, "end"), ("R", COL_R + 8, "start")):
        items = []
        for (px, py, sd, s) in LABELS:
            if sd != side:
                continue
            X, Y = px * G_S + G_X, py * G_S + G_Y
            n = s.count("\n") + 1
            items.append([Y - 6, n, X, Y, s])
        ys = _layout(side, items)
        for it, ty in zip(items, ys):
            _, n, X, Y, s = it
            lx = colx + (4 if side == "L" else -4)
            # each callout (leader, dot, text) is one group, so the web viewer can toggle it
            out.append(f'<g class="pd-label" data-label="{s.replace(chr(10), " ")}">'
                       f'<line x1="{X:.1f}" y1="{Y:.1f}" x2="{lx:.1f}" y2="{ty + 6:.1f}" stroke="#555" stroke-width="1.1"/>'
                       f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="3" fill="#555"/>'
                       + text(colx, round(ty + 11, 1), s, anchor, 14, keep=True) + '</g>')
    return "".join(out)


def arrow_defs():
    return ('<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            '<path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker></defs>')


# ---------------------------------------------------------------- reusable organs
# Stomach in its own coordinates (esophagus enters top-left, pylorus at 138,444).
ST_BODY = ("M270,150 C280,110 340,80 390,90 C460,105 490,170 480,240 C470,330 440,420 380,470 "
           "C330,510 250,520 190,500 C165,492 148,480 138,468 L138,420 C175,425 225,430 250,400 "
           "C275,365 235,250 230,150")
ST_RUGAE = ["M300,190 C340,250 380,300 400,400", "M340,170 C390,230 420,300 420,380",
            "M270,250 C300,320 330,380 320,450", "M220,470 C260,460 300,440 330,420"]


DUO_STUB = "M138,444 C110,444 90,452 82,475 L78,580"


def stomach(ox=0, oy=0, s=1.0, esophagus=True, duodenum=True, rugae=False, eso_top=20, duo=DUO_STUB):
    """duo: duodenum path in stomach coordinates (pass a longer one to show the jejunum)."""
    out = []
    if duodenum:
        out.append(tubes([(tp(duo, ox, oy, s), 40 * s)]))
    out.append(shape(tp(ST_BODY, ox, oy, s)))
    if duodenum:
        # open the pylorus into the duodenum, then mark the sphincter
        x, y = 138 * s + ox, 444 * s + oy
        out.append(f'<rect x="{x-9*s:.1f}" y="{y-18*s:.1f}" width="{20*s:.1f}" height="{36*s:.1f}" fill="#fff"/>')
        out.append(line(tp("M138,419 L138,431", ox, oy, s), sw=6 * s + 1))
        out.append(line(tp("M138,457 L138,469", ox, oy, s), sw=6 * s + 1))
    if rugae:
        for r in ST_RUGAE:
            out.append(line(tp(r, ox, oy, s), stroke="#b5b5b5", sw=1.4))
    if esophagus:
        out.append(tubes([(tp(f"M250,{eso_top} L250,152", ox, oy, s), 40 * s, "butt")]))
    return "".join(out)


COLON = ("M150,480 L150,170 C150,120 180,105 220,115 C290,135 330,150 390,125 C430,108 455,100 455,150 "
         "L455,380 C455,450 405,470 365,445 C330,425 300,440 300,480 L300,560")
ILEUM = "M40,400 C90,410 115,430 150,435"


def colon(color=INK, extra_tubes=(), ileum=True):
    """Colon frame: cecum (bottom-left on the page = patient's right) around to the anus."""
    items = ([(ILEUM, 30)] if ileum else []) + [(COLON, 52), ("M140,505 C132,530 120,545 104,556", 11)] + list(extra_tubes)
    out = tubes(items, color=color)
    # haustral folds (small notches) along the colon
    folds = []
    for y in range(195, 470, 45):
        folds += [f"M124,{y} L132,{y}", f"M176,{y} L168,{y}"]
    for x in (235, 285, 335, 385):
        folds += [f"M{x},{(110 if x < 300 else 100)+ (x-235)*0.0} L{x},{(118 if x<300 else 108)}"]
    for y in range(180, 380, 45):
        folds += [f"M429,{y} L437,{y}", f"M481,{y} L473,{y}"]
    for f in folds:
        out += line(f, stroke=color, sw=1.6)
    # anal sphincter marks
    out += line("M268,552 L276,552", stroke=color, sw=6) + line("M324,552 L332,552", stroke=color, sw=6)
    return out


LIVER = ("M70,200 C80,120 200,90 330,100 C430,108 520,120 545,150 C560,170 540,190 500,210 "
         "C430,250 360,300 300,340 C260,365 200,380 150,360 C100,340 65,280 70,200 Z")

PANCREAS = ("M200,190 C230,170 290,175 320,190 C380,210 430,175 480,150 C520,130 560,120 575,135 "
            "C585,150 560,175 520,190 C470,210 400,250 345,270 C320,280 310,300 300,330 "
            "C300,360 330,400 300,420 C260,440 200,430 190,400 C180,350 185,250 200,190 Z")
DUO_C = "M290,150 C200,148 150,165 150,220 L150,400 C150,455 195,478 280,470 L400,452 C430,446 445,430 450,410"
DUO_D = "M215,150 C170,150 150,170 150,220 L150,400 C150,455 195,478 280,470 L420,450"


# ---------------------------------------------------------------- diagrams
ES_S, ES_X, ES_Y = 0.62, 300 - 250 * 0.62, 350 - 152 * 0.62   # small stomach under a long esophagus


def eso_base(les_open=False):
    o = [line("M40,385 Q300,315 560,385") + line("M40,401 Q300,331 560,401")]      # diaphragm
    o.append(stomach(ES_X, ES_Y, ES_S, esophagus=False))
    o.append(tubes([("M300,84 L300,351", 25, "butt")]))
    if les_open:
        o.append(line("M286,340 L291,340", sw=5) + line("M309,340 L314,340", sw=5))
    else:
        o.append(line("M286,340 L314,340", sw=5))
    return o


def d_esophagus():
    o = eso_base()
    o.append(shape("M262,40 C262,20 338,20 338,40 L318,88 L282,88 Z"))
    o.append(line("M286,104 L314,104", sw=5))
    o += [lab(300, 32, 120, 40, "Throat (pharynx)"),
          lab(313, 104, 430, 100, "Upper esophageal\nsphincter"),
          lab(312, 220, 430, 225, "Esophagus\n(food tube, ~25 cm)"),
          lab(287, 340, 120, 330, "Lower esophageal\nsphincter (LES)"),
          lab(80, 378, 60, 470, "Diaphragm"),
          lab(400, 470, 470, 560, "Stomach")]
    return "".join(o)

def d_stomach():
    o = [stomach()]
    o += [lab(250, 70, 120, 60, "Esophagus"),
          lab(390, 120, 520, 60, "Fundus"),
          lab(420, 280, 540, 270, "Body"),
          lab(260, 480, 330, 570, "Antrum", "R"),
          lab(138, 432, 40, 370, "Pylorus\n(valve)"),
          lab(84, 520, 40, 560, "Duodenum", "start"),
          lab(250, 330, 120, 290, "Lesser\ncurvature"),
          lab(466, 360, 540, 420, "Greater\ncurvature"),
          lab(272, 148, 380, 30, "Cardia (where the\nesophagus joins)", "R")]
    return "".join(o)


def d_gerd():
    o = eso_base(les_open=True)
    o.append(line("M318,400 C335,392 352,408 369,400 C386,392 403,408 420,400", stroke="#555", sw=1.6))
    o.append(arrow_defs())
    for x, top in ((296, 160), (304, 220)):
        o.append(f'<path d="M{x},330 C{x-6},290 {x+6},250 {x},{top}" fill="none" stroke="#333" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#ah)"/>')
    o += [lab(300, 100, 140, 60, "Esophagus"),
          lab(306, 250, 430, 200, "Stomach acid flows\nback up (reflux)"),
          lab(287, 340, 120, 330, "Weak or relaxed lower\nesophageal sphincter"),
          lab(80, 378, 60, 470, "Diaphragm"),
          lab(380, 402, 470, 500, "Stomach acid"),
          lab(410, 500, 470, 565, "Stomach")]
    return "".join(o)

def d_hiatal():
    o = []
    # order matters: neck -> stomach -> pouch -> esophagus -> diaphragm
    # sliding hernia: one continuous stomach, pinched (not a thin tube) where it passes the hiatus
    o.append(tubes([("M300,318 L300,388", 40, "butt")]))                      # stomach waist through the hiatus
    o.append(stomach(300 - 250 * 0.5, 318, 0.5, esophagus=False))              # rest of the stomach, just below
    o.append(shape("M283,336 C215,322 205,215 288,200 L312,200 C395,215 385,322 317,336"))   # herniated pouch
    o.append(tubes([("M300,40 L300,203", 25, "butt")]))
    o.append(line("M30,352 Q140,326 279,338") + line("M30,368 Q140,342 279,354") + line("M279,338 L279,354"))
    o.append(line("M321,338 Q460,326 570,352") + line("M321,354 Q460,342 570,368") + line("M321,338 L321,354"))
    o.append(line("M40,328 L560,328", stroke="#888", sw=1.2, dash="4 5"))
    o += [lab(300, 90, 150, 60, "Esophagus"),
          lab(350, 250, 470, 120, "Part of the stomach\npushed up into the\nchest (hiatal hernia)"),
          lab(90, 352, 70, 390, "Diaphragm"),
          lab(279, 346, 170, 250, "Widened opening\n(hiatus)"),
          lab(400, 470, 480, 520, "Rest of the stomach\n(below diaphragm)"),
          text(560, 320, "Chest", "end", 13, 600, "#555"),
          text(560, 386, "Abdomen", "end", 13, 600, "#555")]
    return "".join(o)

def d_egd():
    o = [stomach(120, 170, 0.75, eso_top=-110)]
    o.append(shape("M262,40 C262,18 338,18 338,40 L318,80 L282,80 Z"))
    o.append(tubes([("M307.5,76 L307.5,90", 30, "butt")]))
    o.append(arrow_defs())
    o.append('<path d="M300,30 L304,120 L307,260 C330,300 420,340 360,440 C330,480 260,500 220,505 L190,510 L182,560" '
             'fill="none" stroke="#333" stroke-width="3" stroke-dasharray="9 6" marker-end="url(#ah)"/>')
    o += [lab(300, 28, 150, 30, "Mouth and throat"),
          lab(310, 160, 440, 150, "Esophagus"),
          lab(420, 300, 520, 240, "Stomach"),
          lab(225, 503, 120, 450, "Pylorus"),
          lab(182, 545, 80, 575, "Duodenum (first part\nof the small intestine)", "start"),
          lab(380, 400, 470, 470, "Endoscope path\n(dashed line)", "start")]
    return "".join(o)


def liver_base():
    o = [tubes([("M300,40 L300,130", 26, "butt")], color="#444")]
    o.append(line("M300,450 C300,400 295,350 280,300", stroke="#555", sw=9))
    o.append(line("M300,450 C300,400 295,350 280,300", stroke="#fff", sw=4.5))      # portal vein (behind)
    o.append(shape("M210,330 C198,380 205,425 232,432 C260,438 270,400 258,330 Z"))  # gallbladder peeks below
    o.append(shape(LIVER))
    o.append(line("M380,108 C370,170 355,240 340,300", sw=2))                         # falciform ligament
    for d in ("M300,120 C260,140 220,160 170,170", "M300,120 C300,150 300,170 300,190", "M300,120 C340,135 380,150 430,150"):
        o.append(line(d, stroke="#777", sw=1.6, dash="6 5"))                             # hepatic veins
    return o


def d_liver():
    o = liver_base()
    o += [lab(170, 250, 60, 470, "Right lobe"),
          lab(470, 165, 520, 250, "Left lobe"),
          lab(358, 240, 450, 330, "Falciform ligament"),
          lab(235, 415, 150, 470, "Gallbladder"),
          lab(300, 60, 170, 50, "Inferior vena cava"),
          lab(240, 155, 140, 110, "Hepatic veins"),
          lab(299, 430, 380, 470, "Portal vein (blood\nfrom the intestines)")]
    return "".join(o)

# Biliary base. The common bile duct passes BEHIND the first part of the
# duodenum (the bulb, drawn dashed there), runs through the head of the
# pancreas, joins the pancreatic duct and opens at the major papilla on the
# inner wall of the SECOND (descending) part. It never drains into the bulb.
DUO_BIL = "M398,372 C330,368 270,372 258,410 L256,540 C258,575 300,585 360,580 L520,572"
CBD_HIDDEN = "M300,334 C301,360 302,390 303,416"


def biliary_core(scope=False):
    o = [shape(tp(LIVER, 40, -40, 0.85), fill="none", stroke=SOFT, sw=1.8)]
    o.append(shape("M300,418 C330,410 360,438 420,436 C490,432 540,424 560,434 C575,451 560,466 520,471 "
                   "C450,481 380,498 345,533 C325,554 295,554 290,528 Z", fill="none", stroke=SOFT, sw=1.8, extra='stroke-dasharray="6 5"'))
    o.append(shape("M240,312 C215,315 160,350 150,400 C143,440 180,455 205,430 C230,405 250,345 252,325 Z"))
    items = [(DUO_BIL, 50),
             ("M300,200 C270,190 230,170 190,160", 12), ("M190,160 L150,130", 7), ("M190,160 L165,195", 7),
             ("M300,200 C330,190 380,170 420,155", 12), ("M420,155 L460,128", 7), ("M420,155 L440,190", 7),
             ("M300,200 L300,300", 15), ("M300,300 C285,302 262,310 246,322", 8),
             ("M300,300 L300,334", 15, "butt"),                                       # CBD above the bulb
             ("M303,416 C304,440 303,462 298,474 C295,482 292,486 290,488", 15, "butt"),  # CBD in the pancreatic head
             ("M540,455 C470,462 380,475 330,484 C314,487 302,488 290,488", 8),      # pancreatic duct
             ("M296,488 L270,489", 11, "butt")]                                         # common channel into the duodenum
    o.append(tubes(items))
    ant = "C430,372 468,352 498,312"                                  # stomach (antrum), faint; covers the bulb's end
    o.append(f'<path d="M383,372 {ant}" fill="none" stroke="{SOFT}" stroke-width="65.6" stroke-linecap="butt"/>')
    o.append(f'<path d="M378,372 L383,372 {ant}" fill="none" stroke="#fff" stroke-width="62" stroke-linecap="butt"/>')   # stomach (antrum), faint, covers the bulb end
    o.append(text(470, 300, "Stomach", "start", 13, 400, "#777", True))
    for dx in (-8.8, 8.8):                                                            # CBD behind the bulb
        o.append(line(tp(CBD_HIDDEN, dx, 0), sw=1.8, dash="5 4"))
    o.append(line("M383,343 L383,349 M383,395 L383,401", stroke=SOFT, sw=1.8))        # pylorus marks
    if scope:
        sc = "M492,318 C460,352 425,370 380,372 C320,374 270,378 262,418 L262,476"
        o.append(line(sc, stroke="#222", sw=14))
        o.append(line(sc, stroke="#fff", sw=7))
        o.append(arrow_defs())
        o.append('<path d="M266,484 C284,488 296,484 300,468 C306,440 304,400 301,318" fill="none" stroke="#222" stroke-width="2.4" stroke-dasharray="5 4" marker-end="url(#ah)"/>')
    return o


def d_biliary():
    o = biliary_core()
    o += [lab(215,170,120,110,"Right hepatic duct"), lab(380,170,470,100,"Left hepatic duct","start"),
          lab(300,250,400,250,"Common hepatic duct","start"), lab(268,308,170,280,"Cystic duct"),
          lab(185,410,80,470,"Gallbladder","start"), lab(303,445,430,400,"Common bile duct\n(behind the bulb)","start"),
          lab(345,371,440,330,"Duodenal bulb\n(1st part)","start"),
          lab(470,463,500,520,"Pancreatic duct","start"), lab(276,489,150,520,"Ampulla (papilla) on\nthe 2nd part"),
          lab(380,580,430,600-10,"Duodenum","start"), text(560, 60, "Liver (outline)", "end", 13, 400, "#777", True)]
    return "".join(o)


def d_gallbladder():
    o = [tubes([("M330,30 L330,250", 26), ("M330,250 L330,560", 28), ("M330,250 C300,260 280,250 262,236", 16)])]
    o.append(shape("M255,215 C230,190 180,210 140,260 C90,320 70,400 100,440 C130,480 190,460 225,400 "
                   "C250,350 270,280 268,240 Z"))
    for k in range(4):                                         # spiral valve folds in the cystic duct
        x = 270 + k * 13
        o.append(line(f"M{x},{238+k*4} L{x+3},{252+k*4}", sw=1.6))
    o.append(line("M120,330 C150,320 190,330 230,320", stroke="#bbb", sw=1.2, dash="3 5"))
    o += [lab(110,430,60,520,"Fundus","start"), lab(170,320,60,250,"Body"),
          lab(245,230,170,150,"Neck"), lab(290,247,420,200,"Cystic duct","start"),
          lab(330,90,430,70,"Common hepatic duct\n(bile from the liver)","start"),
          lab(330,430,430,430,"Common bile duct\n(to the intestine)","start")]
    return "".join(o)


def d_ercp():
    o = biliary_core(scope=True)
    o += [lab(450,355,500,250,"Endoscope (via\nthe stomach)","start"),
          lab(276,489,150,520,"Papilla (ampulla)"), lab(303,440,420,400,"Catheter / dye\ninto the bile duct","start"),
          lab(185,410,80,470,"Gallbladder","start"), lab(470,463,500,520,"Pancreatic duct","start"),
          lab(380,580,430,590,"Duodenum","start"), lab(215,170,120,110,"Bile ducts in the liver")]
    return "".join(o)


def d_pancreas():
    # SMA/SMV run behind the pancreatic neck but IN FRONT of the 3rd part of the duodenum
    o = [tubes([(DUO_C, 44)])]
    o.append(tubes([("M325,230 L325,500", 12), ("M350,230 L350,500", 14)], color="#555"))
    o.append(shape("M540,62 C600,45 625,110 592,150 C575,128 560,100 540,62 Z"))
    o.append(shape(PANCREAS, fill="#f1f1f1"))
    o += [lab(230,320,60,330,"Head"), lab(315,215,300,120+0,"Neck","middle"),
          lab(420,200,430,110,"Body","middle"), lab(545,150,540,230,"Tail","start"),
          lab(265,420,230,520,"Uncinate process"), lab(152,250,40,200,"Duodenum","start"),
          lab(590,100,560,30,"Spleen","middle"), lab(350,470,450,520,"Blood vessels\n(SMA and SMV)","start")]
    return "".join(o)


def d_pancduct():
    items = [(DUO_D, 44),
             ("M560,142 C500,160 430,200 360,240 C320,265 290,300 255,330 C230,350 205,368 165,374", 10),
             ("M290,298 C260,280 220,268 165,262", 6),
             ("M262,40 C262,150 250,300 220,352 C208,370 190,376 165,377", 12)]
    # pancreas first, then ducts + duodenum in one tube pass (lumens merge at the
    # papillae), then the pancreas border again so it reads over the duodenum
    o = [shape(PANCREAS, fill="#f1f1f1"), tubes(items), shape(PANCREAS, fill="none")]
    o += [lab(420,212,450,300,"Main pancreatic duct","start"), lab(230,272,250,200,"Accessory duct","start"),
          lab(262,100,120,100,"Common bile duct"), lab(168,375,60,440,"Major papilla\n(ampulla)","start"),
          lab(168,262,40,230,"Minor\npapilla","start"), lab(400,456,450,540,"Duodenum","start"),
          text(530, 175, "Tail", "start", 13, 600, "#555"), text(225, 410, "Head", "middle", 13, 600, "#555")]
    return "".join(o)


def d_smallbowel():
    o = [colon(color=SOFT, ileum=False)]
    o.append(stomach(225, 4, 0.42, esophagus=True, duodenum=False, rugae=False, eso_top=-10))
    sb = ("M283,190 C255,192 240,215 250,238 C262,258 320,258 345,245 "
          "C400,240 405,268 365,270 L230,270 C195,272 195,303 230,305 L365,305 C400,307 400,338 365,340 "
          "L230,340 C195,342 195,373 230,375 L365,375 C400,377 400,408 365,410 L168,412")
    o.append(tubes([(sb, 22)]))
    o += [lab(400,90,520,60,"Stomach"), lab(246,225,120,200,"Duodenum"),
          lab(390,290,520,280,"Jejunum"), lab(300,410,520,420,"Ileum"),
          lab(172,412,90,480,"Ileocecal valve"), lab(455,180,530,160,"Large intestine\n(colon)"),
          lab(150,520,90,540,"Cecum")]
    return "".join(o)

def villi(x0, x1, base, flat=False):
    pts = [f"M{x0},{base+60}", f"L{x0},{base}"]
    x = x0
    while x + 40 <= x1:
        if flat:
            pts.append(f"C{x+6},{base-14} {x+30},{base-14} {x+34},{base} L{x+36},{base+70} L{x+40},{base}")
        else:
            pts.append(f"L{x+4},{base-190} C{x+6},{base-212} {x+30},{base-212} {x+32},{base-190} L{x+36},{base} L{x+37},{base+32} L{x+40},{base}")
        x += 40
    pts.append(f"L{x1},{base} L{x1},{base+60} Z")
    return shape(" ".join(pts))


def d_celiac():
    o = [villi(30, 270, 380), villi(330, 570, 380, flat=True)]
    import random
    rnd = random.Random(4)
    for _ in range(26):
        o.append(f'<circle cx="{rnd.randint(340,560)}" cy="{rnd.randint(392,430)}" r="3.4" fill="none" stroke="#333" stroke-width="1.4"/>')
    o += [text(150, 60, "Healthy small intestine", "middle", 17, 700, keep=True),
          text(450, 60, "Celiac disease", "middle", 17, 700, keep=True),
          lab(110,240,90,130,"Villi (finger-like\nfolds that absorb food)","middle"),
          lab(65,405,60,500,"Intestinal wall","start"),
          lab(392,372,420,300,"Flattened villi","middle"),
          lab(414,442,380,520,"Deeper crypts","start"),
          lab(500,410,520,480,"Inflammation","start")]
    return "".join(o)


def bowel_seg(y, sx0, sx1, pinch=None):
    """Horizontal loop drawn as two walls; optional stricture (x0, x1)."""
    top, bot = y - 36, y + 36
    if pinch:
        a, b = pinch
        m = (a + b) / 2
        tw = f"M{sx0},{top} L{a},{top} C{a+15},{top} {m-12},{top+24} {m},{top+24} C{m+12},{top+24} {b-15},{top} {b},{top} L{sx1},{top}"
        bw = f"M{sx0},{bot} L{a},{bot} C{a+15},{bot} {m-12},{bot-24} {m},{bot-24} C{m+12},{bot-24} {b-15},{bot} {b},{bot} L{sx1},{bot}"
    else:
        tw, bw = f"M{sx0},{top} L{sx1},{top}", f"M{sx0},{bot} L{sx1},{bot}"
    return line(tw) + line(bw)


def cobble(x0, x1, y):
    o = []
    for i, x in enumerate(range(x0 + 8, x1 - 8, 18)):
        for j, dy in enumerate((-22, -4, 14)):
            o.append(f'<ellipse cx="{x + (9 if j % 2 else 0)}" cy="{y+dy}" rx="7" ry="5" fill="none" stroke="#666" stroke-width="1.2"/>')
    return "".join(o)


def d_crohn():
    o = [bowel_seg(190, 30, 570, pinch=(300, 380)), bowel_seg(430, 30, 570)]
    o.append(line("M570,154 C620,190 620,430 570,466", stroke="#999", sw=1.6, dash="5 5"))
    o.append(line("M570,226 C590,260 590,360 570,394", stroke="#999", sw=1.6, dash="5 5"))
    o.append(cobble(110, 220, 190) + cobble(380, 470, 430))
    o.append(line("M110,148 L110,232", stroke="#555", sw=1.2, dash="3 4") + line("M220,148 L220,232", stroke="#555", sw=1.2, dash="3 4"))
    o.append(line("M165,226 C165,300 175,330 180,394", sw=7) + line("M165,226 C165,300 175,330 180,394", stroke="#fff", sw=2.5))
    o += [lab(60,190,40,110,"Healthy bowel","start"), lab(165,170,150,100,"Inflamed area\n(cobblestone lining)","start"),
          lab(340,212,340,290,"Stricture\n(narrowing)","middle"), lab(255,190,260,120,"Normal 'skip' area","start"),
          lab(172,320,60,330,"Fistula (abnormal\ntunnel)","end"), lab(430,430,450,520,"Another inflamed\nsegment","start")]
    return "".join(o)


def d_colon():
    o = [colon()]
    o += [lab(150,470,60,520,"Cecum"), lab(108,553,40,585,"Appendix","start"),
          lab(130,300,40,300,"Ascending\ncolon","end"), lab(170,128,100,60,"Hepatic flexure"),
          lab(300,140,300,60,"Transverse colon","middle"), lab(445,115,520,60,"Splenic flexure","start"),
          lab(478,280,520,290,"Descending\ncolon","start"), lab(400,456,480,500,"Sigmoid colon","start"),
          lab(300,500,380,530,"Rectum","start"), lab(300,560,380,580,"Anus","start"),
          lab(70,407,40,360,"End of small\nintestine (ileum)","start")]
    return "".join(o)


def d_diverticula():
    pouch = [(f"M{x},{y} L{x+0.1},{y}", 15) for x, y in
             ((485,200),(487,265),(485,330),(425,240),(427,320),(460,445),(420,467),(340,425),(325,458))]
    o = [colon(extra_tubes=pouch)]
    o += [lab(489,265,540,250,"Diverticula (small\npouches in the wall)","start"),
          lab(340,425,330,370,"Most common in\nthe sigmoid colon","middle"),
          lab(150,300,40,300,"Ascending\ncolon","end"), lab(300,500,380,530,"Rectum","start"),
          lab(300,135,300,60,"Transverse colon","middle")]
    return "".join(o)


def d_polypmap():
    o = [colon()]
    for k, (x, y) in enumerate(((150,450),(150,300),(150,190),(300,140),(455,200),(455,340),(395,457),(300,520))):
        o.append(f'<circle cx="{x}" cy="{y}" r="11" fill="#fff" stroke="#333" stroke-width="1.6"/>'
                 + text(x, y + 5, str(k + 1), "middle", 12, 700, keep=True))
    o += [lab(140,492,60,520,"Cecum (~150 cm)"), lab(128,340,40,300,"Ascending colon"),
          lab(360,148,300,60,"Transverse colon\n(~60–110 cm)","middle"), lab(477,270,520,200,"Descending colon\n(~40–60 cm)"),
          lab(430,445,520,330,"Sigmoid colon\n(~15–40 cm)"), lab(322,495,380,530,"Rectum (0–15 cm)"),
          text(300,598,"Approximate lengths along the colon from the anus; scope readings are shorter once loops are straightened","middle",13,400,"#555",True)]
    return "".join(o)


def d_colonoscopy():
    o = [colon(), arrow_defs()]
    o.append('<path d="' + "M300,598 L300,480 C300,440 330,425 365,445 C405,470 455,450 455,380 L455,150 "
             "C455,100 430,108 390,125 C330,150 290,135 220,115 C180,105 150,120 150,170 L150,470" +
             '" fill="none" stroke="#333" stroke-width="3" stroke-dasharray="9 6" marker-end="url(#ah)"/>')
    o += [lab(300,585,380,590,"Scope enters here","start"), lab(150,470,60,520,"Cecum (end point)"),
          lab(70,407,40,360,"Terminal ileum\n(may be checked)","start"), lab(455,300,520,300,"Descending","start"),
          lab(300,140,300,60,"Transverse colon","middle"), lab(395,457,470,520,"Sigmoid","start"),
          lab(150,300,40,300,"Ascending","end")]
    return "".join(o)


def anal_canal(ox=0, s=1.0):
    p = lambda d: tp(d, ox, 0, s)
    o = [line(p("M220,30 C215,120 160,200 170,300 C175,360 240,400 270,430 L276,560")),
         line(p("M380,30 C385,120 440,200 430,300 C425,360 360,400 330,430 L324,560"))]
    o.append(line(p("M60,330 C140,360 200,400 262,432"), sw=5) + line(p("M540,330 C460,360 400,400 338,432"), sw=5))
    o.append(shape(p("M250,440 L266,440 L270,545 L254,545 Z"), fill="#ddd") + shape(p("M350,440 L334,440 L330,545 L346,545 Z"), fill="#ddd"))
    o.append(shape(p("M222,450 L244,452 L248,568 L226,568 Z"), fill="#fff") + shape(p("M378,450 L356,452 L352,568 L374,568 Z"), fill="#fff"))
    o.append(line(p("M276,495 L324,495"), sw=1.8, dash="4 4"))
    for d in ("M182,200 C210,200 225,215 230,225", "M418,260 C390,262 378,275 372,285", "M185,330 C210,330 222,345 225,352"):
        o.append(line(p(d), sw=2))
    return o


def d_rectum():
    o = anal_canal()
    o += [lab(300,120,420,90,"Rectum","start"), lab(372,285,470,240,"Rectal folds","start"),
          lab(324,495,440,470,"Dentate line","start"), lab(258,500,120,470,"Internal sphincter\n(automatic)"),
          lab(236,540,120,540,"External sphincter\n(voluntary)"), lab(460,360,520,410,"Pelvic floor\nmuscle","start"),
          lab(300,555,380,590,"Anus","start"), lab(300,465,420,430,"Anal canal","start")]
    return "".join(o)


def d_hemorrhoid():
    o = anal_canal(ox=-40, s=0.72)
    o.append(shape(tp("M276,450 C292,455 292,480 276,488 Z", -40, 0, .72)) + shape(tp("M324,450 C308,455 308,480 324,488 Z", -40, 0, .72)))
    o.append(shape(tp("M248,520 C230,530 230,560 252,565 Z", -40, 0, .72)))
    cx, cy, r = 470, 300, 92
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="{W}"/>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="26" fill="#fff" stroke="{INK}" stroke-width="1.8"/>')
    import math
    for h in range(12):
        a = math.radians(h * 30 - 90)
        o.append(line(f"M{cx+math.cos(a)*(r-12):.1f},{cy+math.sin(a)*(r-12):.1f} L{cx+math.cos(a)*r:.1f},{cy+math.sin(a)*r:.1f}", sw=1.6))
        o.append(text(round(cx + math.cos(a) * (r + 18), 1), round(cy + math.sin(a) * (r + 18) + 5, 1), str(12 if h == 0 else h), "middle", 13, 600, keep=True))
    o += [text(175, 40, "Side view", "middle", 16, 700, keep=True), text(470, 160, "Map (lying on back)", "middle", 16, 700, keep=True),
          text(470, 440, "12 = front (genital side)", "middle", 13, 400, "#444", keep=True),
          text(470, 458, "6 = back (tailbone side)", "middle", 13, 400, "#444", keep=True),
          lab(160,335,50,270,"Internal hemorrhoid\n(above dentate line)","start"),
          lab(130,395,30,470,"External hemorrhoid\n(below, under skin)","start"),
          lab(185,356,50,330,"Dentate line")]
    return "".join(o)


def d_pelvicfloor():
    o = []
    o.append(shape("M470,60 C520,140 540,260 520,360 C510,400 495,425 480,440 L466,430 C480,400 495,360 500,320 "
                   "C510,240 495,150 450,70 Z", fill="#eee"))
    o.append(shape("M110,350 C120,320 170,320 180,350 C190,390 160,420 130,410 C105,400 100,380 110,350 Z", fill="#eee"))
    o.append(shape("M160,220 C170,160 280,150 300,210 C315,260 290,320 230,320 C180,320 152,280 160,220 Z"))
    o.append(tubes([("M450,80 C430,150 430,260 410,330 C395,380 380,410 380,430 L420,520", 54)]))
    o.append(line("M180,390 C250,440 330,470 400,450 C430,440 440,425 435,400", sw=6))
    o.append(line("M180,415 C260,470 380,500 470,445", sw=4) + line("M470,445 L480,440", sw=4))
    o.append(line("M400,385 L380,430 L420,470", stroke="#555", sw=1.6, dash="4 4"))
    o += [text(40, 300, "Front", "start", 14, 700, "#555", keep=True), text(570, 300, "Back", "end", 14, 700, "#555", keep=True),
          lab(230,240,120,150,"Bladder"), lab(430,200,330,120,"Rectum","end"),
          lab(140,380,60,470,"Pubic bone","start"), lab(510,330,560,250,"Tailbone\n(sacrum/coccyx)","end"),
          lab(300,455,240,540,"Puborectalis muscle\n(sling)","end"), lab(400,480,470,560,"Pelvic floor muscles","start"),
          lab(410,510,520,520,"Anal canal","start"), lab(392,430,330,370,"Anorectal angle","end")]
    return "".join(o)


# ---------------------------------------------------------------- catalog
# Each entry becomes one card on patient-diagrams.html.
# status: "ready" = drawn here; set "placeholder" for entries whose PDF and
# thumbnail you will upload by hand (the page shows a placeholder thumbnail).
DIAGRAMS = [
    # id, title, category, description, drawing function, extra PDF block
    ("esophagus-anatomy", "Esophagus Anatomy", "Upper GI", "Throat to stomach: upper and lower sphincters and where the esophagus passes through the diaphragm.", d_esophagus, None),
    ("stomach-anatomy", "Stomach Anatomy", "Upper GI", "Fundus, body, antrum and pylorus, with the lesser and greater curvatures and the start of the duodenum.", d_stomach, None),
    ("gerd-anatomy", "GERD Anatomy", "Upper GI", "How a weak lower esophageal sphincter lets stomach acid flow back up into the esophagus.", d_gerd, None),
    ("hiatal-hernia", "Hiatal Hernia", "Upper GI", "Part of the stomach pushed up through a widened opening in the diaphragm into the chest.", d_hiatal, None),
    ("upper-endoscopy", "Upper Endoscopy Anatomy", "Upper GI", "Path of the scope during an EGD: mouth, esophagus, stomach and duodenum.", d_egd, "findings"),
    ("liver-anatomy", "Liver Anatomy", "Hepatobiliary", "Right and left lobes, falciform ligament, gallbladder, portal vein, hepatic veins and IVC.", d_liver, None),
    ("biliary-tree", "Biliary Tree", "Hepatobiliary", "Hepatic ducts, cystic duct, gallbladder and common bile duct, which passes behind the duodenal bulb and joins the pancreatic duct at the ampulla in the 2nd part of the duodenum.", d_biliary, None),
    ("gallbladder", "Gallbladder", "Hepatobiliary", "Fundus, body and neck of the gallbladder with the cystic, common hepatic and common bile ducts.", d_gallbladder, None),
    ("ercp-anatomy", "ERCP Anatomy", "Hepatobiliary", "Duodenoscope at the papilla with a catheter passed into the bile duct; shows the pancreatic duct.", d_ercp, "findings"),
    ("pancreatic-anatomy", "Pancreatic Anatomy", "Pancreas", "Head, neck, body, tail and uncinate process, cradled by the duodenum, with the spleen and SMA/SMV.", d_pancreas, None),
    ("pancreatic-duct", "Pancreatic Duct Anatomy", "Pancreas", "Main and accessory pancreatic ducts, common bile duct, and the major and minor papillae.", d_pancduct, None),
    ("small-intestine", "Small Intestine Anatomy", "Small Bowel", "Duodenum, jejunum and ileum from the stomach to the ileocecal valve, framed by the colon.", d_smallbowel, None),
    ("celiac-disease", "Celiac Disease Template", "Small Bowel", "Healthy villi beside the flattened villi, deeper crypts and inflammation of celiac disease.", d_celiac, None),
    ("crohn-small-bowel", "Crohn Disease Small Bowel Template", "Small Bowel", "Inflamed segments with skip areas, a stricture and a fistula between loops.", d_crohn, None),
    ("colon-anatomy", "Colon Anatomy", "Colon", "Cecum and appendix through the ascending, transverse, descending and sigmoid colon to the rectum.", d_colon, None),
    ("diverticulosis", "Diverticulosis Template", "Colon", "Small pouches in the colon wall, most often in the sigmoid colon.", d_diverticula, None),
    ("colon-polyp-map", "Colon Polyp Location Map", "Colon", "Numbered colon segments with approximate distances from the anal opening, to mark where polyps were found.", d_polypmap, "polyps"),
    ("colonoscopy-anatomy", "Colonoscopy Anatomy", "Colon", "Path of the colonoscope from the anus around to the cecum and terminal ileum.", d_colonoscopy, "findings"),
    ("rectum-anus", "Rectum and Anus", "Rectum and Pelvic Floor", "Rectum, anal canal, dentate line, internal and external sphincters and pelvic floor muscle.", d_rectum, None),
    ("hemorrhoids", "Hemorrhoid Template", "Rectum and Pelvic Floor", "Internal and external hemorrhoids on a side view, plus a clock-face map to mark locations.", d_hemorrhoid, None),
    ("pelvic-floor", "Pelvic Floor Anatomy", "Rectum and Pelvic Floor", "Side view of the bladder, rectum, puborectalis sling, anorectal angle and pelvic floor muscles.", d_pelvicfloor, None),
]
