"""
Keep the site's shared "shell" consistent across pages.

    python3 tools/patient-diagrams/sync_shell.py

1. Adds the "Patient Education Diagrams" link to the top page tabs and the
   sidebar tabs of every existing page (idempotent), and teaches each page's
   global search about the new page (PAGES / PL / LBL tables).
2. Refreshes the SHELL regions of patient-diagrams.html (site CSS, sidebar page
   tabs, global search bar, global search + theme-toggle JS) from physiology.html,
   so the new page always matches the rest of the site.
"""
import os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PAGES = ["index.html", "physiology.html", "anatomy.html", "visual.html"]
NEW = "patient-diagrams.html"
LINK = f'<a href="{NEW}">Patient Education Diagrams</a>'
VIDEOS = '<a href="https://claude.ai/artifact/7FQ9hkm2vigmvJEdRLE1rM"'


def add_link(html, current=False):
    def fix(m):
        nav = m.group(0)
        if NEW not in nav:
            nav = nav.replace(VIDEOS, LINK + VIDEOS, 1)
        if current:
            nav = nav.replace(' aria-current="page"', "")
            nav = nav.replace(f'<a href="{NEW}">', f'<a href="{NEW}" aria-current="page">')
        return nav
    return re.sub(r'<nav class="(?:pagetabs|sidetabs)"[^>]*>.*?</nav>', fix, html, flags=re.S)


def patch_search(html):
    html = html.replace("visual:'visual.html'};", "visual:'visual.html',patient:'patient-diagrams.html'};")
    html = html.replace("visual:'Visual page · '};", "visual:'Visual page · ',patient:'Patient education · '};")
    html = html.replace("anat:'Anatomy'};", "anat:'Anatomy',diagram:'Diagram'};")
    return html


def region(html, name, content, css_comment=False):
    a, b = (f"/* SHELL:{name}:START */", f"/* SHELL:{name}:END */") if css_comment else (f"<!-- SHELL:{name}:START -->", f"<!-- SHELL:{name}:END -->")
    i, j = html.index(a) + len(a), html.index(b)
    return html[:i] + content + html[j:]


SEARCH_START, SEARCH_END = "/* PATIENT-DIAGRAMS:START */", "/* PATIENT-DIAGRAMS:END */"


def sync_search_index():
    """Append (or refresh) one global-search entry per diagram in search-index.js."""
    import json, subprocess
    data = os.path.join(ROOT, "assets/patient-diagrams/metadata/patient-diagrams-data.js")
    items = json.loads(subprocess.check_output(
        ["node", "-e", "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.patientDiagrams))", data]))
    docs = [{"kind": "diagram", "title": it["title"], "crumb": "Patient Education Diagrams › " + it["category"],
             "body": it["description"] + " " + " ".join(it.get("tags", [])) + " printable PDF patient education template",
             "id": "pd-" + it["id"], "w": 2, "page": "patient"} for it in items]
    f = os.path.join(ROOT, "search-index.js")
    s = open(f).read()
    if SEARCH_START in s:  # remove only our own block; other blocks (e.g. PHARM) stay
        s = s[:s.index(SEARCH_START)].rstrip("\n") + s[s.index(SEARCH_END) + len(SEARCH_END):]
    s = s.rstrip("\n") + "\n" + SEARCH_START + "window.GI_SEARCH=(window.GI_SEARCH||[]).concat(" + json.dumps(docs, ensure_ascii=False) + ");" + SEARCH_END + "\n"
    open(f, "w").write(s)
    print("search index:", len(docs), "diagram entries")


def main():
    sync_search_index()
    for p in PAGES:
        f = os.path.join(ROOT, p)
        s = open(f).read()
        s2 = patch_search(add_link(s))
        if s2 != s:
            open(f, "w").write(s2)
            print("updated", p)
    src = open(os.path.join(ROOT, "physiology.html")).read()
    css = src[src.index("<style>"): src.index("</style>") + len("</style>")]
    m = re.search(r'<nav class="sidetabs".*?</nav>', src, re.S)
    side = m.group(0) if m else ''  # page links now live only in the top tabs
    gs = src[src.index("<!-- GS:START -->"): src.index("<!-- GS:END -->") + len("<!-- GS:END -->")]
    js = src[src.index("// GS JS START"): src.index("// GS JS END") + len("// GS JS END")] + "\n" + \
         src[src.index("// UX JS START"): src.index("// UX JS END") + len("// UX JS END")]
    f = os.path.join(ROOT, NEW)
    s = open(f).read()
    s = region(s, "CSS", css)
    s = region(s, "SIDETABS", add_link(side, current=True) if side else "")
    s = region(s, "GS", add_link(gs, current=True))
    s = region(s, "JS", "\n" + js + "\n", css_comment=True)
    open(f, "w").write(s)
    print("refreshed shell in", NEW)


if __name__ == "__main__":
    main()
