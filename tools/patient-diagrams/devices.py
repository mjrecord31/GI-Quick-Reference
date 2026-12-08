"""
Patient Education Diagrams: lines, drains, tubes and ostomies.

Same conventions as diagrams.py (600 x 600 drawing, lab() callouts, tubes()).
Devices are drawn as a dark hollow catheter (device()) so they stand out from
the organ outlines. Many drawings sit inside a simple front-view body outline
(body()), with organs placed in that body's coordinates.
"""
from diagrams import (INK, SOFT, W, tp, tubes, shape, line, text, lab, arrow_defs, stomach,
                      biliary_core, anal_canal, liver_base, COLON)


# ---------------------------------------------------------------- helpers
def ellipse_path(cx, cy, rx, ry):
    k = 0.5523
    return (f"M{cx-rx},{cy} C{cx-rx},{cy-ry*k} {cx-rx*k},{cy-ry} {cx},{cy-ry} "
            f"C{cx+rx*k},{cy-ry} {cx+rx},{cy-ry*k} {cx+rx},{cy} "
            f"C{cx+rx},{cy+ry*k} {cx+rx*k},{cy+ry} {cx},{cy+ry} "
            f"C{cx-rx*k},{cy+ry} {cx-rx},{cy+ry*k} {cx-rx},{cy} Z")


# Front-view body outline (patient facing you: patient's right is on the LEFT of the page).
BODY = [ellipse_path(300, 62, 40, 50),
        "M282,108 L278,140", "M318,108 L322,140",
        "M278,140 C220,145 150,150 125,185 C100,220 85,330 75,560",
        "M322,140 C380,145 450,150 475,185 C500,220 515,330 525,560",
        "M108,560 C112,430 125,330 140,280", "M492,560 C488,430 475,330 460,280",
        "M140,280 C150,380 150,480 150,600", "M460,280 C450,380 450,480 450,600"]


def body(ox=0, oy=0, s=1.0, color="#8a8a8a"):
    return "".join(line(tp(d, ox, oy, s), stroke=color, sw=2) for d in BODY)


def device(d, w=5.5, color="#1b1b1b"):
    """A catheter/tube: dark wall with a thin light core so it reads as hollow."""
    return line(d, stroke=color, sw=w) + line(d, stroke="#fff", sw=max(w - 3.6, 1.2))


def disk(cx, cy, rx, ry, fill="#d9d9d9"):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{INK}" stroke-width="2"/>'


def stoma(cx, cy):
    return (f'<circle cx="{cx}" cy="{cy}" r="17" fill="#e4e4e4" stroke="{INK}" stroke-width="2.2"/>'
            f'<circle cx="{cx}" cy="{cy}" r="5" fill="#fff" stroke="{INK}" stroke-width="1.6"/>'
            + shape(f"M{cx-34},{cy-30} C{cx-34},{cy-44} {cx+34},{cy-44} {cx+34},{cy-30} L{cx+38},{cy+70} "
                    f"C{cx+38},{cy+92} {cx-38},{cy+92} {cx-38},{cy+70} Z", fill="none", stroke="#555", sw=1.6,
                    extra='stroke-dasharray="6 5"'))


def wall_layers(x0, x1, y_skin=170):
    """Cross-section of the belly wall (outside at the top) over the stomach wall."""
    o = [f'<rect x="{x0}" y="{y_skin}" width="{x1-x0}" height="34" fill="#f1f1f1"/>',          # fat
         f'<rect x="{x0}" y="{y_skin+34}" width="{x1-x0}" height="44" fill="#dcdcdc"/>',       # muscle
         f'<rect x="{x0}" y="{y_skin+112}" width="{x1-x0}" height="34" fill="#e9e9e9"/>']      # stomach wall
    for y in (y_skin, y_skin + 34, y_skin + 78, y_skin + 112, y_skin + 146):
        o.append(line(f"M{x0},{y} L{x1},{y}", sw=1.6 if y != y_skin else 2.6))
    for x in range(x0 + 10, x1, 22):                                                           # muscle fibres
        o.append(line(f"M{x},{y_skin+40} L{x+12},{y_skin+72}", stroke="#999", sw=1))
    return "".join(o)


# Stomach placed inside BODY: stomach coords -> body coords
SX, SY, SS = 205, 250, 0.45
GE = (SX + 250 * SS, SY + 152 * SS)                       # gastro-esophageal junction
DUO_LONG = "M138,444 C110,444 90,452 82,475 L78,580 C78,650 140,665 240,652 L420,630"


def body_stomach(duo=None, eso_from=125):
    return stomach(SX, SY, SS, eso_top=(eso_from - SY) / SS, duo=duo or DUO_LONG)


# ---------------------------------------------------------------- feeding / drainage tubes
def d_ng():
    o = [body(), body_stomach()]
    path = f"M300,84 C302,100 {GE[0]},112 {GE[0]},132 L{GE[0]},{GE[1]} " + tp("C260,250 330,300 365,370", SX, SY, SS)
    o.append(device(path))
    o.append(device("M300,84 C318,88 340,92 352,104 C380,130 470,140 540,150"))
    o.append(f'<rect x="306" y="80" width="22" height="12" rx="3" fill="#cfcfcf" stroke="{INK}" stroke-width="1.4" transform="rotate(14 317 86)"/>')
    o.append(shape("M540,140 L566,140 L566,162 L540,162 Z", fill="#cfcfcf"))
    tip = tp("M365,370", SX, SY, SS).split()[1].split(",")
    o += [lab(300, 84, 150, 60, "Tube goes in through\nthe nose"), lab(317, 86, 420, 60, "Tape holds the tube"),
          lab(GE[0], 220, 450, 230, "Esophagus"), lab(380, 360, 520, 380, "Stomach"),
          lab(float(tip[0]), float(tip[1]), 450, 470, "Tube tip in the\nstomach"),
          lab(553, 151, 560, 200, "Connects to suction\nor feeding")]
    return "".join(o)


def d_nasoenteric():
    o = [body(), body_stomach()]
    path = (f"M300,84 C302,100 {GE[0]},112 {GE[0]},132 L{GE[0]},{GE[1]} "
            + tp("C255,250 262,380 220,425 C190,445 160,444 138,444 C110,444 90,452 82,475 L78,580 "
                 "C78,650 140,665 240,652 L360,637", SX, SY, SS))
    o.append(device(path, w=4.6))
    o.append(device("M300,84 C318,88 340,92 352,104 C380,130 470,140 540,150", w=4.6))
    o.append(f'<rect x="306" y="80" width="22" height="12" rx="3" fill="#cfcfcf" stroke="{INK}" stroke-width="1.4" transform="rotate(14 317 86)"/>')
    tip = [float(v) for v in tp("M360,637", SX, SY, SS).split()[1].split(",")]
    o += [lab(300, 84, 150, 60, "Thin tube placed\nthrough the nose"), lab(GE[0], 220, 450, 230, "Esophagus"),
          lab(380, 360, 520, 380, "Stomach"), lab(267, 450, 150, 430, "Passes the pylorus"),
          lab(240, 500, 150, 520, "Duodenum"), lab(tip[0], tip[1], 450, 560, "Tip in the small intestine\n(duodenum or jejunum)"),
          lab(540, 150, 560, 200, "Feeding connection")]
    return "".join(o)


def d_peg_front(ox=0, oy=0, s=1.0, gj=False):
    """Body + stomach with a gastrostomy tube coming out through the belly wall."""
    o = [body(ox, oy, s), stomach(ox + SX * s, oy + SY * s, SS * s, eso_top=(125 - SY) / SS, duo=DUO_LONG)]
    site = (ox + 392 * s, oy + 380 * s)
    if gj:
        jpath = tp("M392,380 C360,410 300,440 267,450", ox, oy, s) + " " + tp(
            "C110,444 90,452 82,475 L78,580 C78,650 140,665 240,652 L380,632", ox + SX * s, oy + SY * s, SS * s).replace("C", "C", 1)
        o.append(device(jpath, w=3.6))
    o.append(device(f"M{site[0]},{site[1]} C{site[0]+40*s},{site[1]+10*s} {site[0]+90*s},{site[1]+30*s} {site[0]+150*s},{site[1]+80*s}", w=6))
    o.append(disk(site[0], site[1], 15 * s, 15 * s))
    o.append(f'<circle cx="{site[0]}" cy="{site[1]}" r="{5*s}" fill="#fff" stroke="{INK}" stroke-width="1.5"/>')
    return o, site


def d_peg():
    o, site = d_peg_front(-30, 40, 0.55)
    # cross-section panel on the right
    x0, x1, cx = 330, 590, 460
    o.append(wall_layers(x0, x1, 200))
    o.append(device(f"M{cx},40 L{cx},330", w=14))
    o.append(shape(f"M{cx-58},355 C{cx-58},318 {cx+58},318 {cx+58},355 C{cx+30},345 {cx-30},345 {cx-58},355 Z", fill="#cfcfcf"))   # internal bumper
    o.append(f'<rect x="{cx-48}" y="186" width="96" height="14" rx="5" fill="#cfcfcf" stroke="{INK}" stroke-width="2"/>')          # external bolster
    o.append(shape(f"M{cx-10},40 L{cx-10},18 L{cx+10},18 L{cx+10},40 Z", fill="#bbb") + device(f"M{cx+6},60 C{cx+30},56 {cx+50},44 {cx+56},26", w=8))
    o.append(text(x0, 420, "Inside the stomach", "start", 13, 600, "#555"))
    o += [lab(site[0], site[1], 200, 450, "Tube site on the\nupper belly"),
          lab(cx, 22, 560, 20, "Feeding port"), lab(cx + 48, 193, 560, 120, "Outer bolster\n(on the skin)"),
          lab(x1 - 20, 200, 560, 210, "Skin"), lab(x1 - 20, 255, 560, 260, "Belly wall\nmuscle"),
          lab(x1 - 20, 330, 560, 330, "Stomach wall"), lab(cx + 50, 350, 560, 400, "Inner bumper holds\nthe tube in place")]
    return "".join(o)


def d_button():
    x0, x1, cx = 60, 540, 300
    o = [wall_layers(x0, x1, 230)]
    o.append(f'<rect x="{cx-16}" y="210" width="32" height="150" fill="#fff" stroke="{INK}" stroke-width="2.4"/>')            # stem
    o.append(f'<ellipse cx="{cx}" cy="400" rx="78" ry="46" fill="#e8e8e8" stroke="{INK}" stroke-width="2.4"/>')               # balloon
    o.append(f'<rect x="{cx-16}" y="355" width="32" height="40" fill="#fff" stroke="{INK}" stroke-width="2"/>')
    o.append(shape(f"M{cx-70},230 C{cx-70},196 {cx+70},196 {cx+70},230 Z", fill="#d4d4d4"))                                     # button head
    o.append(shape(f"M{cx-38},204 L{cx-18},204 L{cx-18},196 L{cx-38},196 Z", fill="#999"))                                      # balloon port
    o.append(shape(f"M{cx+4},203 L{cx+30},203 L{cx+30},193 L{cx+4},193 Z", fill="#bbb"))                                        # feeding port
    o.append(device(f"M{cx+17},193 C{cx+30},140 {cx+90},100 {cx+190},80", w=8))                                                 # extension set
    o.append(shape(f"M{cx+190},68 L{cx+232},68 L{cx+232},92 L{cx+190},92 Z", fill="#cfcfcf"))
    o.append(text(x0 + 6, 470, "Inside the stomach", "start", 13, 600, "#555"))
    o.append(text(x0 + 6, 120, "Outside the body", "start", 13, 600, "#555"))
    o += [lab(cx - 60, 214, 120, 150, "Button sits flat\non the skin"), lab(cx + 17, 198, 420, 180, "Feeding port"),
          lab(cx - 28, 200, 120, 100, "Balloon port\n(check water volume)"), lab(cx + 150, 90, 480, 60, "Extension set\n(attach for feeds)"),
          lab(x1 - 10, 230, 480, 250, "Skin"), lab(x1 - 10, 290, 480, 290, "Belly wall"),
          lab(x1 - 10, 360, 480, 360, "Stomach wall"), lab(cx + 60, 410, 480, 430, "Water-filled balloon\nholds it in place"),
          lab(cx - 16, 300, 120, 300, "Short stem through\nthe tract")]
    return "".join(o)


def d_gj():
    o, site = d_peg_front(0, 0, 1.0, gj=True)
    tip = [float(v) for v in tp("M380,632", SX, SY, SS).split()[1].split(",")]
    end = (site[0] + 150, site[1] + 80)
    o.append(shape(f"M{end[0]-6},{end[1]-10} L{end[0]+30},{end[1]-30} L{end[0]+36},{end[1]-20} L{end[0]+6},{end[1]+4} Z", fill="#cfcfcf"))
    o.append(shape(f"M{end[0]-2},{end[1]+2} L{end[0]+34},{end[1]+20} L{end[0]+28},{end[1]+30} L{end[0]-8},{end[1]+12} Z", fill="#cfcfcf"))
    o += [lab(site[0], site[1], 450, 330, "Tube enters the\nstomach here"), lab(end[0] + 30, end[1] - 24, 560, 380, "G port: drains\nthe stomach"),
          lab(end[0] + 32, end[1] + 24, 560, 500, "J port: feeds into\nthe small intestine"),
          lab(267, 450, 150, 430, "Inner tube passes\nthe pylorus"), lab(tip[0], tip[1], 450, 560, "Tip in the jejunum"),
          lab(300, 330, 150, 300, "Stomach")]
    return "".join(o)


def d_esostent():
    ox, oy, s = 100, 150, 0.75
    x = ox + 250 * s                                    # esophagus centre line
    o = [stomach(ox, oy, s, eso_top=-180)]
    for side in (-1, 1):                                 # tumor / stricture narrowing the lumen
        xx = x + side * 15
        o.append(shape(f"M{xx},150 C{xx - side*14},165 {xx - side*16},215 {xx},235 Z", fill="#bdbdbd"))
    top, bot, r = 105, 285, 17
    o.append(shape(f"M{x-r-5},{top} L{x+r+5},{top} L{x+r},{top+16} L{x+r},{bot-16} L{x+r+5},{bot} L{x-r-5},{bot} L{x-r},{bot-16} L{x-r},{top+16} Z",
                   fill="none", sw=2.2))
    for k in range(9):                                   # metal mesh
        y = top + k * 20
        o.append(line(f"M{x-r},{y} L{x+r},{y+20} M{x+r},{y} L{x-r},{y+20}", stroke="#444", sw=1.1))
    o += [lab(x, 60, 150, 50, "Esophagus"), lab(x - 14, 190, 150, 190, "Narrowing (tumor\nor stricture)"),
          lab(x + r, 160, 470, 150, "Stent: a metal mesh\ntube that holds it open"),
          lab(x + r + 5, top, 470, 80, "Flared end keeps\nit from moving"),
          lab(x + r, bot - 5, 470, 280, "Lower end often sits\nacross into the stomach"), lab(420, 380, 520, 420, "Stomach")]
    return "".join(o)


# ---------------------------------------------------------------- biliary / liver
def skin_left(x=40):
    return line(f"M{x},60 L{x},560", stroke="#777", sw=2, dash="10 6") + text(x - 6, 52, "Skin (right side)", "start", 12, 600, "#666")


def d_bilstent():
    o = biliary_core()
    o.append(device("M303,420 C304,444 303,462 298,474 C294,484 286,489 262,491", w=9, color="#333"))     # plastic biliary stent
    o.append(line("M298,432 L309,428 M292,472 L284,466", stroke="#333", sw=2.4))            # flaps
    o.append(device("M336,483 C316,488 300,493 266,499", w=6, color="#666"))               # pancreatic stent
    o += [lab(304, 445, 420, 380, "Bile duct stent\n(plastic or metal)"),
          lab(264, 492, 150, 545, "End sits in the 2nd part\nof the duodenum"),
          lab(322, 487, 470, 470, "Pancreatic stent\n(sometimes)"),
          lab(215, 170, 120, 110, "Bile ducts"), lab(185, 410, 80, 470, "Gallbladder"), lab(380, 580, 430, 590, "Duodenum")]
    return "".join(o)


def d_ptbd():
    o = biliary_core() + [skin_left()]
    path = "M-20,250 L40,240 C100,225 160,195 215,170 C250,180 280,190 300,205 L300,334"
    o.append(device(path, w=5))
    o.append(line("M300,334 C301,360 302,390 303,416", stroke="#1b1b1b", sw=2.4, dash="6 4"))   # behind the bulb
    o.append(device("M303,416 C304,440 303,462 298,474 C295,484 288,489 266,492 L258,505", w=5))
    o.append(f'<circle cx="254" cy="519" r="13" fill="none" stroke="#1b1b1b" stroke-width="5"/>')   # pigtail in the duodenum
    o.append(line("M258,505 L256,506", stroke="#1b1b1b", sw=5))
    o.append(f'<rect x="28" y="228" width="24" height="26" rx="4" fill="#e3e3e3" stroke="{INK}" stroke-width="1.5"/>')
    o += [lab(-15, 250, 60, 300, "Drain to a bag outside"), lab(40, 241, 60, 180, "Exits the skin\n(dressing here)"),
          lab(120, 214, 120, 120, "Passes through\nthe liver"), lab(300, 260, 420, 250, "Inside the bile ducts"),
          lab(254, 519, 150, 570, "Curled tip in the\nintestine (internal-\nexternal drain)"),
          lab(185, 410, 80, 470, "Gallbladder")]
    return "".join(o)


def d_chole():
    o = biliary_core() + [skin_left()]
    o.append(device("M-20,360 L40,356 C80,352 130,365 172,392", w=5))
    o.append(f'<circle cx="186" cy="402" r="13" fill="none" stroke="#1b1b1b" stroke-width="5"/>')
    o.append(f'<rect x="28" y="343" width="24" height="26" rx="4" fill="#e3e3e3" stroke="{INK}" stroke-width="1.5"/>')
    o += [lab(-15, 360, 60, 420, "Drains bile to a\nbag outside"), lab(40, 356, 60, 300, "Exits the skin"),
          lab(110, 357, 120, 260, "Path through the\nliver edge"), lab(186, 402, 120, 470, "Curled tip inside\nthe gallbladder"),
          lab(300, 260, 420, 250, "Bile ducts"), lab(380, 580, 430, 590, "Duodenum")]
    return "".join(o)


def d_tips():
    o = liver_base()
    path = "M284,318 C272,260 280,190 300,132"
    o.append(line(path, stroke="#1b1b1b", sw=16) + line(path, stroke="#fff", sw=11))
    for k in range(8):
        y = 318 - k * 24
        o.append(line(f"M{276 + k*2},{y} L{294 + k*1.5},{y-22} M{294 + k*1.5},{y} L{276 + k*2},{y-22}", stroke="#555", sw=1))
    o.append(arrow_defs())
    o.append('<path d="M330,430 C320,380 310,340 300,300" fill="none" stroke="#333" stroke-width="2.4" marker-end="url(#ah)"/>')
    o.append('<path d="M320,150 C318,110 316,80 314,50" fill="none" stroke="#333" stroke-width="2.4" marker-end="url(#ah)"/>')
    o += [lab(286, 240, 140, 240, "TIPS stent: a channel\nthrough the liver"), lab(299, 430, 380, 470, "Portal vein (high\npressure in cirrhosis)"),
          lab(300, 60, 170, 50, "Inferior vena cava\n(back to the heart)"), lab(325, 390, 460, 420, "Blood flow"),
          lab(300, 125, 450, 110, "Hepatic vein"), lab(470, 165, 520, 250, "Liver")]
    return "".join(o)


# ---------------------------------------------------------------- belly / rectum / veins
def d_peritoneal():
    o = [body()]
    o.append('<path d="M152,400 C200,392 250,408 300,400 C350,392 400,408 449,400 L450,600 L150,600 Z" fill="#ececec" stroke="none"/>')
    o.append(line("M152,400 C200,392 250,408 300,400 C350,392 400,408 449,400", stroke="#666", sw=1.8))
    o.append(line("M360,330 C380,370 395,410 400,445", stroke="#1b1b1b", sw=5, dash="7 5"))          # tunnel under the skin
    o.append(device("M400,445 C410,500 380,540 330,560 C290,575 250,560 240,540"))
    o.append(f'<rect x="363" y="346" width="18" height="12" fill="#bbb" stroke="{INK}" stroke-width="1.3"/>')   # cuff sits in the tunnel near the exit site
    o.append(device("M360,330 C370,300 400,285 440,280"))
    o.append(shape("M440,272 L470,272 L470,290 L440,290 Z", fill="#cfcfcf"))
    o.append(line("M412,505 L432,525 M432,505 L412,525", sw=3))                   # left lower quadrant (page right)
    o += [lab(300, 480, 150, 470, "Fluid in the belly\n(ascites)"), lab(360, 330, 450, 330, "Catheter exits\nthe skin"),
          lab(388, 405, 520, 420, "Tunnel under\nthe skin"), lab(381, 352, 520, 470, "Cuff in the tunnel (anchors\nthe catheter)"),
          lab(300, 568, 450, 570, "Catheter tip in\nthe fluid"), lab(470, 281, 560, 240, "Valve: connects to\na drainage bottle"),
          lab(422, 515, 520, 540, "Usual paracentesis site\n(left lower belly)")]
    return "".join(o)


def d_rectaltube():
    o = anal_canal()
    o.append(f'<ellipse cx="300" cy="350" rx="80" ry="52" fill="#e9e9e9" stroke="{INK}" stroke-width="2.4"/>')   # retention balloon
    o.append(device("M300,600 L300,360", w=22))
    o.append(device("M300,600 L300,385", w=6, color="#555"))
    o.append(f'<circle cx="300" cy="300" r="7" fill="#fff" stroke="{INK}" stroke-width="2"/>')
    o += [lab(300, 220, 420, 150, "Rectum"), lab(370, 340, 460, 320, "Soft balloon holds\nthe tube in place"),
          lab(311, 520, 440, 520, "Soft catheter through\nthe anal canal"), lab(258, 500, 130, 470, "Anal sphincters"),
          lab(300, 590, 440, 590, "To a collection bag")]
    return "".join(o)


VEIN = "#9c9c9c"


def heart():
    return shape("M285,252 C258,262 252,322 290,348 C332,374 386,334 378,292 C372,256 332,242 300,250 Z", fill="#f2f2f2")


def d_picc():
    o = [body()]
    vein = "M98,540 C104,440 118,350 140,260 C170,205 230,182 285,186 L285,255"
    o.append(line(vein, stroke=VEIN, sw=12) + line(vein, stroke="#fff", sw=8))
    o.append(heart())
    o.append(device("M101,470 C110,400 120,340 140,262 C170,206 230,184 285,188 L285,250", w=4.4))
    o.append(f'<rect x="84" y="460" width="34" height="30" rx="5" fill="none" stroke="#666" stroke-width="1.6" stroke-dasharray="4 3"/>')
    o.append(device("M100,478 C95,500 86,520 74,540", w=6))
    o.append(device("M100,478 C100,505 98,525 96,548", w=6))
    o += [lab(101, 470, 40, 420, "Inserted into a vein\nin the upper arm"), lab(84, 475, 40, 500, "Dressing"),
          lab(74, 540, 40, 570, "Caps / lumens for\nIV nutrition and meds"),
          lab(200, 192, 150, 120, "Catheter runs inside\nthe vein to the chest"),
          lab(285, 245, 420, 200, "Tip near the heart\n(superior vena cava)"), lab(340, 300, 450, 300, "Heart")]
    return "".join(o)


def d_cvc():
    o = [body()]
    for v in ("M288,112 L288,186 L285,255", "M300,180 C340,175 380,180 420,188"):
        o.append(line(v, stroke=VEIN, sw=12) + line(v, stroke="#fff", sw=8))
    o.append(heart())
    # tunneled line on the patient's right (page left): enters the jugular vein, tunnels to a chest exit
    o.append(device("M288,150 L286,248", w=4.4))
    o.append(line("M288,150 C270,170 250,200 232,236", stroke="#1b1b1b", sw=4.4, dash="6 5"))
    o.append(f'<rect x="234" y="216" width="14" height="10" fill="#bbb" stroke="{INK}" stroke-width="1.2"/>')
    o.append(device("M232,236 C225,260 218,280 210,300", w=5) + device("M232,236 C236,262 238,284 236,306", w=5))
    # implanted port on the patient's left (page right)
    o.append(device("M400,232 C380,215 360,195 330,185 C310,182 300,184 296,192 L294,232", w=4))
    o.append(f'<ellipse cx="408" cy="240" rx="20" ry="16" fill="#d9d9d9" stroke="{INK}" stroke-width="2"/>'
             f'<ellipse cx="408" cy="236" rx="9" ry="7" fill="#fff" stroke="{INK}" stroke-width="1.5"/>')
    o += [lab(288, 150, 150, 120, "Line enters the neck\nvein (jugular)"), lab(240, 205, 150, 200, "Tunnel under the skin\n(with cuff)"),
          lab(218, 290, 150, 300, "Exit site and lumens\n(tunneled line)"), lab(286, 245, 450, 160, "Tip near the heart"),
          lab(408, 240, 450, 250, "Implanted port under\nthe skin (accessed\nwith a needle)"), lab(340, 330, 450, 340, "Heart")]
    return "".join(o)


# ---------------------------------------------------------------- ostomies
CX, CY, CS = 150, 230, 0.6                 # colon placed inside BODY


def d_colostomy():
    o = [body()]
    end = "M150,480 L150,170 C150,120 180,105 220,115 C290,135 330,150 390,125 C430,108 455,100 455,150 L455,330 C455,380 440,420 420,440"
    o.append(tubes([(tp(end, CX, CY, CS), 52 * CS), (tp("M140,505 C132,530 120,545 104,556", CX, CY, CS), 11 * CS),
                    (tp("M300,520 L300,560", CX, CY, CS), 52 * CS, "butt")]))
    sx, sy = [float(v) for v in tp("M420,440", CX, CY, CS).split()[1].split(",")]
    rx, ry = [float(v) for v in tp("M300,518", CX, CY, CS).split()[1].split(",")]
    o.append(line(f"M{rx-16},{ry} L{rx+16},{ry}", sw=3) + "".join(line(f"M{rx-12+k*6},{ry-4} L{rx-12+k*6},{ry+4}", sw=1.4) for k in range(5)))
    o.append(stoma(sx + 22, sy + 18))
    o += [lab(240, 320, 150, 300, "Large intestine\n(colon)"), lab(sx + 22, sy + 18, 470, 450, "Stoma: the end of the\ncolon opens on the belly"),
          lab(sx + 50, sy + 70, 470, 540, "Pouch (bag) collects\nstool"), lab(rx, ry, 150, 520, "Rectum left in place\nand closed (or removed)"),
          lab(240, 360, 150, 380, "Ascending colon")]
    return "".join(o)


def d_ileostomy():
    o = [body()]
    o.append(tubes([(tp(COLON, CX, CY, CS), 52 * CS)], color="#c3c3c3"))
    sb = ("M300,250 C250,255 240,290 290,295 L360,298 C400,300 400,330 360,332 L250,334 C210,336 210,366 250,368 "
          "L360,370 C400,372 400,404 360,406 L270,408 C240,410 230,440 225,470")
    o.append(tubes([(sb, 20)]))
    o.append(stoma(222, 492))
    o += [lab(330, 296, 470, 280, "Small intestine"), lab(226, 455, 150, 440, "End of the small\nintestine (ileum)"),
          lab(222, 492, 150, 520, "Stoma on the lower\nright belly"), lab(250, 560, 150, 580, "Pouch collects\nliquid stool"),
          lab(420, 360, 470, 400, "Large intestine\n(removed or resting)")]
    return "".join(o)


CAT = "Lines, Drains and Tubes"
DEVICES = [
    ("ng-tube", "Nasogastric (NG) Tube", CAT, "Tube through the nose and esophagus into the stomach, for suction (drainage) or feeding.", d_ng, None),
    ("nasoenteric-tube", "Nasoenteric Feeding Tube (NJ / Dobhoff)", CAT, "Thin feeding tube through the nose and stomach, past the pylorus, with its tip in the small intestine.", d_nasoenteric, None),
    ("peg-tube", "PEG Tube (Gastrostomy)", CAT, "Feeding tube through the belly wall into the stomach: where it sits, plus a cross-section of the bumper and bolster.", d_peg, None),
    ("gastrostomy-button", "Low-Profile Gastrostomy Button", CAT, "Balloon button in cross-section: feeding and balloon ports, extension set, and the water-filled balloon.", d_button, None),
    ("gj-tube", "Gastrojejunostomy (GJ) Tube", CAT, "One tube with two ports: G port drains the stomach, J port feeds through an inner tube into the jejunum.", d_gj, None),
    ("esophageal-stent", "Esophageal Stent", CAT, "Self-expanding metal mesh stent holding open a narrowed esophagus, with flared ends.", d_esostent, None),
    ("biliary-stent", "Biliary and Pancreatic Stents", CAT, "ERCP stents in the common bile duct and pancreatic duct, ending in the duodenum.", d_bilstent, None),
    ("biliary-drain", "Percutaneous Biliary Drain (PTBD)", CAT, "Drain through the skin and liver into the bile ducts, curled tip in the intestine, draining to a bag.", d_ptbd, None),
    ("cholecystostomy-tube", "Cholecystostomy Tube", CAT, "Drain through the skin and liver edge into the gallbladder, with a curled tip.", d_chole, None),
    ("tips", "TIPS (Liver Shunt)", CAT, "Stent through the liver connecting the portal vein to a hepatic vein to lower portal pressure.", d_tips, None),
    ("peritoneal-catheter", "Paracentesis and Tunneled Peritoneal Drain", CAT, "Ascites with the usual paracentesis site and a tunneled drain: exit site, tunnel, cuff and valve.", d_peritoneal, None),
    ("rectal-tube", "Rectal Tube / Fecal Management System", CAT, "Soft catheter through the anal canal held by a balloon in the rectum, draining to a bag.", d_rectaltube, None),
    ("picc-line", "PICC Line (IV Nutrition)", CAT, "Catheter from an upper-arm vein to the large vein near the heart, used for TPN and IV medicines.", d_picc, None),
    ("central-line-port", "Tunneled Central Line and Implanted Port", CAT, "Tunneled line entering the neck vein with a chest exit site, and a port implanted under the skin.", d_cvc, None),
    ("colostomy", "Colostomy", "Ostomies", "End of the colon brought out through the belly as a stoma with a pouch; the rectum is closed or removed.", d_colostomy, None),
    ("ileostomy", "Ileostomy", "Ostomies", "End of the small intestine (ileum) brought out on the lower right belly as a stoma with a pouch.", d_ileostomy, None),
]
