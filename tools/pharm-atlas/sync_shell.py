"""
Keep the Visual GI Pharmacology Atlas wired into the site shell.

    python3 tools/pharm-atlas/sync_shell.py

1. Adds the "Pharmacology atlas" link to the page tabs and sidebar tabs of every
   other page (idempotent) and teaches each page's global search about the new
   page (PAGES / PL / LBL tables).
2. Refreshes the SHELL regions of pharmacology.html (site CSS, page tabs, global
   search bar, global search + theme-toggle JS) from physiology.html.
3. Appends (or refreshes) the atlas entries in search-index.js between
   /* PHARM:START */ and /* PHARM:END */ (one per drug, system and structure).
Run it again after editing assets/js/pharm-data.js or after the site shell changes.
"""
import json, os, re, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PAGES = ["index.html", "physiology.html", "anatomy.html", "visual.html", "patient-diagrams.html"]
NEW = "pharmacology.html"
LINK = f'<a href="{NEW}">Pharmacology atlas</a>'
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
    html = html.replace("patient:'patient-diagrams.html'};", "patient:'patient-diagrams.html',pharm:'pharmacology.html'};")
    html = html.replace("patient:'Patient education · '};", "patient:'Patient education · ',pharm:'Pharmacology atlas · '};")
    html = html.replace("diagram:'Diagram'};", "diagram:'Diagram',drug:'Drug'};")
    return html


def region(html, name, content, js=False):
    a, b = (f"/* SHELL:{name}:START */", f"/* SHELL:{name}:END */") if js else (f"<!-- SHELL:{name}:START -->", f"<!-- SHELL:{name}:END -->")
    i, j = html.index(a) + len(a), html.index(b)
    return html[:i] + content + html[j:]


START, END = "/* PHARM:START */", "/* PHARM:END */"


def sync_search_index():
    js = ("global.window={};require(process.argv[1]);const P=window.PHARM;"
          "console.log(JSON.stringify({m:P.modules,c:P.classes,d:P.drugs,s:P.structures}))")
    P = json.loads(subprocess.check_output(["node", "-e", js, os.path.join(ROOT, "assets/js/pharm-data.js")]))
    docs = []
    for did, d in P["d"].items():
        c = P["c"][d["cls"]]
        docs.append({"kind": "drug", "title": d["name"], "crumb": "Pharmacology atlas › " + c["name"],
                     "body": " ".join([c["target"], c["mech"], c["phys"], " ".join(c["uses"]), c["pearl"], d.get("note", ""), " ".join(c["chain"])]),
                     "id": "pa-drug-" + did, "w": 3, "page": "pharm"})
    for m in P["m"]:
        docs.append({"kind": "section", "title": m["title"] + " (mechanism map)", "crumb": "Pharmacology atlas › Mechanism atlas",
                     "body": m["intro"] + " " + " ".join(P["c"][c]["name"] for c in m["classes"]), "id": "pa-mod-" + m["id"], "w": 2, "page": "pharm"})
    for sid, s in P["s"].items():
        docs.append({"kind": "section", "title": s["name"] + " (drug targets)", "crumb": "Pharmacology atlas › Anatomy explorer › " + s["region"],
                     "body": s["anat"] + " " + " ".join(s["targets"]), "id": "pa-s-" + sid, "w": 1, "page": "pharm"})
    f = os.path.join(ROOT, "search-index.js")
    src = open(f).read()
    if START in src:
        src = src[:src.index(START)].rstrip("\n") + src[src.index(END) + len(END):]
    src = src.rstrip("\n") + "\n" + START + "window.GI_SEARCH=(window.GI_SEARCH||[]).concat(" + json.dumps(docs, ensure_ascii=False) + ");" + END + "\n"
    open(f, "w").write(src)
    print("search index:", len(docs), "atlas entries")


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
    s = region(s, "JS", "\n" + js + "\n", js=True)
    open(f, "w").write(s)
    print("refreshed shell in", NEW)


if __name__ == "__main__":
    main()
