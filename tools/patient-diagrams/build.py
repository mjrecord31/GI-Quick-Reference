"""
Build the Patient Education Diagram files from diagrams.py.

    python3 tools/patient-diagrams/build.py               # SVG + PDF + PNG for every drawn diagram
    python3 tools/patient-diagrams/build.py colon-anatomy # just one
    python3 tools/patient-diagrams/build.py --write-data  # also (re)write the website data file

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
from diagrams import DIAGRAMS, render_diagram  # noqa: E402

FONT = "Helvetica, Arial, 'Liberation Sans', 'DejaVu Sans', sans-serif"


def svg_doc(body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" '
            f'font-family="{FONT}" role="img" aria-label="{html.escape(title)}">'
            f'<title>{html.escape(title)}</title><rect width="800" height="600" fill="#fff"/>{body}</svg>')


EXTRA = {
    "findings": ('<h2>Findings</h2><div class="rule"></div><div class="rule"></div><div class="rule"></div>', 7.2),
    "polyps": ('<h2>Polyps</h2><table><thead><tr><th style="width:6%">#</th><th style="width:30%">Location</th>'
               '<th style="width:14%">Size</th><th style="width:16%">Removed?</th><th>Notes</th></tr></thead><tbody>'
               + "".join(f"<tr><td>{i}</td><td></td><td></td><td></td><td></td></tr>" for i in range(1, 6))
               + "</tbody></table>", 6.8),
}


def pdf_html(svg, title, category, extra):
    block, size = EXTRA.get(extra, ("", 7.4))
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@page{{size:Letter;margin:0.45in 0.55in}}
*{{box-sizing:border-box}}
body{{margin:0;font-family:{FONT};color:#111}}
.top{{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid #111;padding-bottom:4px}}
.brand{{font-size:10pt;letter-spacing:.04em;text-transform:uppercase;color:#444}}
.cat{{font-size:10pt;color:#444}}
h1{{font-size:20pt;margin:10px 0 2px}}
.fig{{display:flex;justify-content:center;margin:4px 0}}
.fig svg{{width:{size}in;height:{size*0.75:.2f}in}}
h2{{font-size:11pt;margin:8px 0 2px;text-transform:uppercase;letter-spacing:.04em;color:#333}}
.rule{{border-bottom:1px solid #999;height:24px}}
table{{width:100%;border-collapse:collapse;font-size:10pt}}
th,td{{border:1px solid #777;padding:3px 6px;height:22px;text-align:left}}
th{{background:#f0f0f0}}
.who{{display:flex;gap:24px;margin-top:12px;font-size:10.5pt}}
.who span{{flex:1;border-bottom:1px solid #111;padding-bottom:2px}}
.disc{{margin-top:8px;font-size:8.2pt;color:#555;line-height:1.35}}
</style></head><body>
<div class="top"><span class="brand">GI Quick Reference · Patient Education</span><span class="cat">{html.escape(category)}</span></div>
<h1>{html.escape(title)}</h1>
<div class="fig">{svg}</div>
{block}
<h2>Notes</h2><div class="rule"></div><div class="rule"></div><div class="rule"></div>
<div class="who"><span>Patient</span><span>Clinician</span><span style="flex:.6">Date</span></div>
<div class="disc">Simplified anatomical illustration for education and patient communication. Not to scale. It does not replace formal
medical imaging, procedure reports or advice from your care team.</div>
</body></html>"""


def main(argv):
    write_data = "--write-data" in argv
    only = [a for a in argv if not a.startswith("--")]
    for sub in ("svg", "pdf", "thumbnails", "metadata"):
        os.makedirs(os.path.join(OUT, sub), exist_ok=True)
    jobs, manifest = [], []
    tmp = os.path.join(OUT, "metadata", ".render")
    os.makedirs(tmp, exist_ok=True)
    for (did, title, cat, desc, fn, extra) in DIAGRAMS:
        manifest.append({"id": did, "title": title, "category": cat, "description": desc,
                         "svg": f"assets/patient-diagrams/svg/{did}.svg",
                         "pdf": f"assets/patient-diagrams/pdf/{did}.pdf",
                         "thumbnail": f"assets/patient-diagrams/thumbnails/{did}.png"})
        if only and did not in only:
            continue
        svg = svg_doc(render_diagram(fn), title)
        with open(os.path.join(OUT, "svg", did + ".svg"), "w") as f:
            f.write(svg)
        page = os.path.join(tmp, did + ".html")
        with open(page, "w") as f:
            f.write(pdf_html(svg, title, cat, extra))
        jobs.append({"id": did, "page": page, "svg": os.path.join(OUT, "svg", did + ".svg"),
                     "pdf": os.path.join(OUT, "pdf", did + ".pdf"),
                     "png": os.path.join(OUT, "thumbnails", did + ".png")})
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
        rows.append("  {\n" + ",\n".join(
            f"    {k}: {json.dumps(m[k])}" for k in ("id", "title", "category", "description", "thumbnail", "pdf", "svg"))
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
 *   svg          optional: line drawing used as the base layer by the planned "Draw Online" canvas
 *   tags         optional: extra search words (e.g. ["GERD", "heartburn"])
 *   status       "ready" or "placeholder"
 *
 * Drawn diagrams can be regenerated with tools/patient-diagrams/build.py.
 */
"""

if __name__ == "__main__":
    main(sys.argv[1:])
