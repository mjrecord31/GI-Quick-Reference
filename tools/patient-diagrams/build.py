"""
Build the Patient Education Diagram files from diagrams.py.

    python3 tools/patient-diagrams/build.py               # SVG + PDF + PNG for every drawn diagram
    python3 tools/patient-diagrams/build.py colon-anatomy # just one
    python3 tools/patient-diagrams/build.py --write-data  # also (re)write the website data file
    python3 tools/patient-diagrams/build.py --surgeries   # only the anatomy-after-surgery set (surgeries.py)

Output (relative to the repo root):
    assets/patient-diagrams/svg/<id>.svg          line drawing (also the base layer for the future Draw Online canvas)
    assets/patient-diagrams/pdf/<id>.pdf          one printable US Letter page
    assets/patient-diagrams/thumbnails/<id>.png   640 x 480 card preview
    assets/patient-diagrams/metadata/manifest.json

The website reads assets/patient-diagrams/metadata/patient-diagrams-data.js.
That file is meant to be edited by hand (add one object per diagram), so this
script only rewrites it when you pass --write-data.

Rendering uses the Playwright + Chromium that the build machine already has
(node render.js). Nothing here is needed at runtime.
"""
import json, os, subprocess, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "assets", "patient-diagrams")
sys.path.insert(0, HERE)
from diagrams import DIAGRAMS as _ANATOMY, render_diagram, BLANK_VIEWBOX  # noqa: E402
from devices import DEVICES  # noqa: E402
from surgeries import SURGERIES  # noqa: E402

DIAGRAMS = _ANATOMY + DEVICES + SURGERIES   # anatomy templates, lines/drains/tubes and ostomies, then anatomy after surgery

FONT = "Helvetica, Arial, 'Liberation Sans', 'DejaVu Sans', sans-serif"


def svg_doc(body, title, viewbox=(0, 0, 800, 600)):
    x, y, w, h = viewbox
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" '
            f'font-family="{FONT}" role="img" aria-label="{html.escape(title)}">'
            f'<title>{html.escape(title)}</title><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fff"/>{body}</svg>')


def pdf_html(svg, title, category):
    """One landscape Letter page: a slim title line, then the drawing as large as the page allows."""
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@page{{size:Letter landscape;margin:0.35in}}
*{{box-sizing:border-box}}
html,body{{margin:0;height:100%}}
body{{font-family:{FONT};color:#111;display:flex;flex-direction:column;height:7.8in}}
.top{{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #111;padding-bottom:3px}}
.top b{{font-size:14pt}}
.top span{{font-size:9pt;color:#555}}
.fig{{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding-top:4px}}
.fig svg{{width:100%;height:100%;display:block}}
</style></head><body>
<div class="top"><b>{html.escape(title)}</b><span>{html.escape(category)} · GI Quick Reference · simplified illustration, not to scale</span></div>
<div class="fig">{svg}</div>
</body></html>"""


def main(argv):
    write_data = "--write-data" in argv
    only = [a for a in argv if not a.startswith("--")]
    if "--surgeries" in argv:
        only += [row[0] for row in SURGERIES]
    for sub in ("svg", "pdf", "thumbnails", "metadata"):
        os.makedirs(os.path.join(OUT, sub), exist_ok=True)
    jobs, manifest = [], []
    tmp = os.path.join(OUT, "metadata", ".render")
    os.makedirs(tmp, exist_ok=True)
    for (did, title, cat, desc, fn, extra) in DIAGRAMS:
        manifest.append({"id": did, "title": title, "category": cat, "description": desc,
                         "svg": f"assets/patient-diagrams/svg/{did}.svg",
                         "pdf": f"assets/patient-diagrams/pdf/{did}.pdf",
                         "thumbnail": f"assets/patient-diagrams/thumbnails/{did}.png",
                         "pdfBlank": f"assets/patient-diagrams/pdf/{did}-blank.pdf",
                         "thumbnailBlank": f"assets/patient-diagrams/thumbnails/{did}-blank.png"})
        if only and did not in only:
            continue
        # two versions of every diagram: labeled, and a blank template (labels off, cropped to the drawing)
        for suffix, labels, vb in (("", True, (0, 0, 800, 600)), ("-blank", False, BLANK_VIEWBOX)):
            name = did + suffix
            svg = svg_doc(render_diagram(fn, labels=labels), title + ("" if labels else " (blank)"), vb)
            with open(os.path.join(OUT, "svg", name + ".svg"), "w") as f:
                f.write(svg)
            page = os.path.join(tmp, name + ".html")
            with open(page, "w") as f:
                f.write(pdf_html(svg, title, cat))
            jobs.append({"id": name, "page": page, "svg": os.path.join(OUT, "svg", name + ".svg"),
                         "pdf": os.path.join(OUT, "pdf", name + ".pdf"),
                         "png": os.path.join(OUT, "thumbnails", name + ".png")})
    jf = os.path.join(tmp, "jobs.json")
    with open(jf, "w") as f:
        json.dump(jobs, f)
    subprocess.run(["node", os.path.join(HERE, "render.js"), jf], check=True)
    for j in jobs:
        os.remove(j["page"])
    os.remove(jf)
    os.rmdir(tmp)
    with open(os.path.join(OUT, "metadata", "manifest.json"), "w") as f:
        json.dump({"generatedBy": "tools/patient-diagrams/build.py", "diagrams": manifest}, f, indent=2)
    if write_data:
        write_data_file(manifest)
    print(f"built {len(jobs)} diagram(s)")


def write_data_file(manifest):
    rows = []
    for m in manifest:
        m = dict(m, thumbnail=m["svg"], thumbnailBlank=m["svg"].replace(".svg", "-blank.svg"))   # cards preview the SVG itself
        rows.append("  {\n" + ",\n".join(
            f"    {k}: {json.dumps(m[k])}" for k in ("id", "title", "category", "description", "thumbnail", "pdf", "thumbnailBlank", "pdfBlank", "svg"))
            + ",\n    tags: [],\n    status: \"ready\"\n  }")
    with open(os.path.join(OUT, "metadata", "patient-diagrams-data.js"), "w") as f:
        f.write(DATA_HEADER + "const patientDiagrams = [\n" + ",\n".join(rows) + "\n];\n\nwindow.patientDiagrams = patientDiagrams;\n")


DATA_HEADER = """/*
 * Patient Education Diagrams: catalog data
 * ========================================
 * The diagram gallery on patient-diagrams.html is built entirely from this list.
 *
 * TO ADD A DIAGRAM
 *   1. Put the PDF in       assets/patient-diagrams/pdf/
 *   2. Put a thumbnail in   assets/patient-diagrams/thumbnails/   (PNG/JPG/SVG, about 4:3; 640 x 480 works well)
 *   3. Add one object below. That is all: cards, search, filters, favorites and
 *      "recently used" pick it up automatically.
 *
 * FIELDS
 *   id           unique, lowercase-with-dashes; also the card's #anchor and the localStorage key for favorites
 *   title        card title
 *   category     must match a category in CATEGORIES (patient-library.js) to get its own filter button;
 *                new categories can be added there
 *   description  one or two sentences shown on the card and searched
 *   thumbnail    path to the preview image; leave "" to show a placeholder
 *   pdf          path to the printable PDF; leave "" while the PDF is not ready (buttons are disabled)
 *   pdfBlank     optional: the same diagram with labels off (blank template). When present the card
 *                shows a "Labels" switch and Open / Download / Print use whichever version is chosen
 *   thumbnailBlank optional: preview of the blank version
 *   svg          optional: line drawing used as the base layer by the planned "Draw Online" canvas
 *   tags         optional: extra search words (e.g. ["GERD", "heartburn"])
 *   status       "ready" or "placeholder"
 *
 * Drawn diagrams can be regenerated with tools/patient-diagrams/build.py.
 */
"""

if __name__ == "__main__":
    main(sys.argv[1:])
