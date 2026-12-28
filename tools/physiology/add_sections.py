#!/usr/bin/env python3
"""Add 'Gut immunity & microbiome' and 'Iron & B12 absorption' sections to physiology.html.
Run from the repo root. Idempotent."""
import json, html

PATH = 'physiology.html'


def markers(p):
    cols = {'k': 'var(--arrow)', 'acid': 'var(--c-acid)', 'base': 'var(--c-base)', 'horm': 'var(--c-horm)', 'art': 'var(--c-art)', 'bile': 'var(--c-bile)'}
    return '<defs>' + ''.join(
        f'<marker id="{p}-{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:{c}"/></marker>'
        for k, c in cols.items()) + '</defs>'


def A(p, d, cls='k', mk='k', s='', extra=''):
    ds = f' data-s="{s}"' if s else ''
    return f'<path d="{d}" class="ln {cls}" marker-end="url(#{p}-{mk})" style="fill:none"{ds} {extra}/>'


def T(x, y, t, c='ss', s='', a=''):
    ds = f' data-s="{s}"' if s else ''
    return f'<text x="{x}" y="{y}" class="{c}"{ds} {a}>{t}</text>'


def ovbox(key, x, y, w, h, lines):
    return (f'<g data-ov="{key}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" class="ovfill"/>'
            + ''.join(T(x + 8, y + 16 + i * 14, l, 'sl' if i == 0 else 'ss') for i, l in enumerate(lines)) + '</g>')


def xm(x, y, key):
    return f'<g data-ov="{key}"><path d="M{x-9},{y-9} L{x+9},{y+9} M{x+9},{y-9} L{x-9},{y+9}" class="xmark"/></g>'


def fig(fid, title, tag, vb, aria, desc, svg, steps, ovs, cap):
    ctrl = ('<div class="pfig-ctrl"><button type="button" data-act="prev">◀ Back</button><button type="button" data-act="play" aria-pressed="false">▶ Play</button>'
            '<button type="button" data-act="next">Next ▶</button><button type="button" data-act="reset">Overview</button><span class="pstep-n pfig-tag"></span><span class="pdots" aria-hidden="true"></span></div>')
    ov = ('<div class="povl" role="group" aria-label="Disease and drug overlays"><span class="lab">Overlay</span><button type="button" data-ov="" aria-pressed="true">Normal</button>'
          + ''.join(f'<button type="button" data-ov="{k}" aria-pressed="false" data-cap="{html.escape(c)}">{n}</button>' for k, n, c in ovs) + '</div>')
    return (f'<div class="pfig" id="{fid}"><div class="pfig-head"><span class="pfig-title">{title}</span><span class="pfig-tag">{tag}</span></div>'
            f'<div class="pfig-svgwrap"><svg viewBox="{vb}" role="img" aria-label="{aria}"><title>{aria}</title><desc>{desc}</desc>{svg}</svg></div>'
            f'{ctrl}{ov}<div class="pcap" aria-live="polite">{cap}</div><script type="application/json" class="psteps">{json.dumps(steps, ensure_ascii=False)}</script></div>')


# ------------------------------------------------------------------ figure 1: mucosal immunity
def fig_mucosa():
    p = 'fm'
    o = [markers(p)]
    o.append('<rect x="0" y="0" width="700" height="112" class="lum"/>' + T(12, 18, 'Lumen (microbiota)', 'sh'))
    bac = [(40, 36), (96, 48), (150, 30), (230, 44), (300, 30), (380, 46), (470, 32), (520, 22), (610, 36), (664, 20)]
    o.append('<g data-s="5">' + ''.join(f'<rect x="{x}" y="{y}" width="18" height="8" rx="4" style="fill:#5f9e57"/>' for x, y in bac) + '</g>')
    o.append('<g data-s="1"><rect x="0" y="66" width="700" height="24" style="fill:#bcd8ee;opacity:.55"/><rect x="0" y="90" width="700" height="22" style="fill:#8fbde3;opacity:.7"/>'
             + T(260, 82, 'outer mucus: bacteria live here') + T(260, 105, 'inner mucus: dense, sterile (MUC2)') + '</g>')
    # epithelium
    cells = ''
    for i, x in enumerate(range(12, 690, 44)):
        if x in (100, 408):
            continue
        cells += f'<rect x="{x}" y="112" width="42" height="58" rx="4" class="tis"/>'
    o.append(cells)
    o.append(''.join(f'<rect x="{x-2}" y="112" width="4" height="8" style="fill:var(--c-ink)"/>' for x in range(54, 690, 44)))
    o.append(T(14, 186, 'tight junctions (claudins, occludin)', 'ss'))
    # goblet
    o.append('<g data-s="1"><rect x="100" y="112" width="42" height="58" rx="4" class="tis"/><ellipse cx="121" cy="128" rx="15" ry="13" style="fill:#d7e8f6;stroke:#6b93b8"/>'
             + T(92, 206, 'goblet cell → mucus', 'ss') + '</g>')
    # crypt + Paneth
    o.append('<g data-s="1"><path d="M232,170 L232,250 Q252,270 272,250 L272,170" class="tis"/>'
             + ''.join(f'<circle cx="{x}" cy="{y}" r="3" style="fill:#c0392b"/>' for x, y in [(244, 248), (252, 254), (260, 248), (248, 240), (258, 240)])
             + T(226, 236, 'Paneth cells:', 'ss', a='text-anchor="end"') + T(226, 250, 'defensins, lysozyme', 'ss', a='text-anchor="end"') + '</g>')
    # M cell + Peyer patch + DC
    o.append('<g data-s="2"><path d="M408,112 L450,112 L450,170 Q429,150 408,170Z" class="tis"/>' + T(410, 130, 'M cell', 'sl')
             + '<ellipse cx="430" cy="236" rx="78" ry="44" style="fill:#e7defa;stroke:#8e7cc3"/>'
             + ''.join(f'<circle cx="{x}" cy="{y}" r="4.5" style="fill:#8e7cc3"/>' for x, y in [(396, 230), (416, 246), (440, 226), (462, 244), (430, 260), (452, 212), (408, 212)])
             + T(356, 296, 'Peyer patch: IgA class switch', 'ss') + A(p, 'M429,156 L429,194', 'k', 'k') + '</g>')
    o.append('<g data-s="2 4"><path d="M330,206 l8,-12 l8,12 l12,2 l-10,8 l4,12 l-14,-6 l-14,6 l4,-12 l-10,-8z" style="fill:#f0a35e;stroke:#b06a28"/>'
             + '<path d="M338,196 L362,112 L364,96" style="fill:none;stroke:#b06a28;stroke-width:2"/>' + T(290, 246, 'dendritic cell', 'ss') + '</g>')
    # plasma cell → pIgR → SIgA
    o.append('<g data-s="3"><ellipse cx="590" cy="262" rx="22" ry="15" style="fill:#c9b3e6;stroke:#7d5ba6"/><circle cx="600" cy="262" r="6" style="fill:#7d5ba6"/>'
             + T(528, 292, 'plasma cell → dimeric IgA', 'ss') + A(p, 'M604,246 L630,176', 'horm', 'horm')
             + A(p, 'M634,166 L634,72', 'horm', 'horm') + T(560, 60, 'secretory IgA (pIgR)', 'sl') + '</g>')
    # tolerance cells
    o.append('<g data-s="4"><circle cx="150" cy="282" r="13" style="fill:#7fbf7f;stroke:#3d7d3d"/>' + T(136, 286, 'Treg', 'ss')
             + '<circle cx="214" cy="300" r="13" style="fill:#f4a6a6;stroke:#a33"/>' + T(200, 304, 'Th17', 'ss')
             + T(110, 324, 'IL-10, TGF-β: oral tolerance', 'ss') + '</g>')
    # SCFA
    o.append('<g data-s="5">' + A(p, 'M48,46 L48,108', 'bile', 'bile') + T(56, 62, 'fiber → SCFA (butyrate):', 'sl') + T(56, 76, 'colonocyte fuel, Treg ↑', 'ss')
             + T(232, 62, '· secondary bile acids resist C. difficile', 'ss') + '</g>')
    o.append('<rect x="0" y="330" width="700" height="1" style="fill:var(--c-tisln)"/>' + T(12, 348, 'Lamina propria → mesenteric lymph nodes → gut-homing (α4β7) lymphocytes return to the mucosa', 'ss'))
    # overlays
    o.append(ovbox('cel', 20, 196, 210, 60, ['Celiac disease', 'gliadin → tTG deamidation → HLA-DQ2/8', 'CD4 T cells; intraepithelial lymphocytes ↑'])
             + '<g data-ov="cel">' + ''.join(f'<circle cx="{x}" cy="160" r="3.5" style="fill:#c0392b"/>' for x in range(30, 690, 26)) + '</g>')
    o.append(ovbox('ibd', 20, 196, 220, 60, ['IBD', 'barrier breaks; bacteria reach lamina', 'NOD2/Paneth defect, Th1/Th17 ↑, dysbiosis'])
             + '<g data-ov="ibd"><path d="M300,90 L300,170" class="xmark"/><rect x="306" y="126" width="18" height="8" rx="4" style="fill:#5f9e57"/></g>')
    o.append(ovbox('cdi', 150, 6, 260, 46, ['C. difficile after antibiotics', 'commensals + secondary bile acids lost → spores germinate'])
             + xm(240, 48, 'cdi') + xm(390, 50, 'cdi'))
    o.append(ovbox('igad', 470, 300, 220, 46, ['Selective IgA deficiency', 'giardiasis; tTG-IgA falsely negative']) + xm(590, 262, 'igad'))
    steps = [
        {'t': '1 · Mucus and antimicrobial peptides', 'd': 'Goblet cells build a two-layer mucus barrier: the inner layer stays almost sterile, the outer layer holds the microbiota. Paneth cells at crypt bases release defensins and lysozyme; tight junctions seal the gaps between cells.'},
        {'t': '2 · Sampling', 'd': 'M cells over Peyer patches ferry luminal antigens to underlying immune cells, and dendritic cells reach between enterocytes. Antigen is presented in Peyer patches and mesenteric nodes.'},
        {'t': '3 · Secretory IgA', 'd': 'B cells switch to IgA (TGF-β, APRIL). Plasma cells make dimeric IgA, which the polymeric Ig receptor (pIgR) carries across enterocytes. Secretory IgA coats bacteria and toxins without causing inflammation.'},
        {'t': '4 · Tolerance vs defense', 'd': 'CD103⁺ dendritic cells use retinoic acid and TGF-β to induce regulatory T cells (oral tolerance to food and commensals). Th17 cells and ILC3s (IL-22) defend against pathogens. Imbalance favors IBD and celiac disease.'},
        {'t': '5 · What the microbiota does', 'd': 'Bacteria ferment fiber to short-chain fatty acids (butyrate fuels colonocytes and induces Tregs), convert primary to secondary bile acids (colonization resistance against C. difficile), make vitamin K and B vitamins, and train the immune system.'}]
    ovs = [('cel', 'Celiac disease', 'Tissue transglutaminase deamidates gliadin, which binds HLA-DQ2/DQ8 and drives CD4 T cells; IL-15 activates intraepithelial lymphocytes that kill enterocytes → villous atrophy.'),
           ('ibd', 'IBD', 'Genetic barrier and sensing defects (NOD2, ATG16L1 in Paneth cells), dysbiosis and an excess Th1/Th17 response let commensal bacteria trigger chronic inflammation.'),
           ('cdi', 'C. difficile', 'Antibiotics wipe out commensals that make secondary bile acids and compete for nutrients. Primary bile acids (taurocholate) trigger spore germination; FMT restores colonization resistance.'),
           ('igad', 'IgA deficiency', 'Most common primary immunodeficiency: recurrent giardiasis, higher celiac risk, and falsely negative tTG-IgA (check total IgA or use deamidated gliadin IgG).')]
    return fig('pf-mucosa', 'Mucosal immunity: barrier, IgA and tolerance', 'Stepwise · overlays', '0 0 700 360',
               'Gut mucosal immune system', 'Lumen with microbiota over mucus layers, epithelium with goblet, Paneth and M cells, and lamina propria immune cells.',
               ''.join(o), steps, ovs,
               '<b>A barrier that tolerates trillions of bacteria.</b> Step through mucus, sampling, IgA, tolerance and microbial metabolites, or overlay celiac disease, IBD, C. difficile or IgA deficiency.')


# ------------------------------------------------------------------ figure 2: iron
def fig_iron():
    p = 'fi'
    o = [markers(p)]
    o.append('<rect x="0" y="0" width="700" height="76" class="lum"/>' + T(12, 18, 'Duodenal lumen', 'sh'))
    o.append('<rect x="40" y="76" width="470" height="190" rx="10" class="tis"/>' + T(52, 96, 'Duodenal enterocyte', 'sl'))
    o.append('<rect x="0" y="282" width="540" height="40" style="fill:var(--c-art);opacity:.13"/>' + T(12, 300, 'Portal blood', 'sl'))
    # step 1 non-heme
    o.append('<g data-s="1">' + T(70, 40, 'Fe³⁺ (non-heme)', 'ion', a='style="fill:var(--c-acid)"') + A(p, 'M110,46 L136,72', 'acid', 'acid')
             + '<rect x="122" y="70" width="40" height="12" rx="4" style="fill:#f3c96b;stroke:#a77c16"/>' + T(116, 112, 'Dcytb: Fe³⁺→Fe²⁺', 'ss')
             + '<rect x="182" y="70" width="28" height="14" rx="4" style="fill:#7fb7e6;stroke:#2f6aa0"/>' + T(176, 130, 'DMT1 (+H⁺)', 'ss')
             + A(p, 'M196,84 L238,170', 'acid', 'acid') + T(170, 60, 'acid + vitamin C help; PPIs, tea, Ca²⁺, phytates hurt', 'ss') + '</g>')
    # step 2 heme
    o.append('<g data-s="2">' + T(330, 40, 'Heme (meat)', 'ion', a='style="fill:var(--c-art)"') + '<rect x="336" y="70" width="28" height="14" rx="4" style="fill:#e39aa0;stroke:#a33"/>'
             + T(372, 82, 'HCP1', 'ss') + A(p, 'M350,84 L332,150', 'art', 'art') + T(300, 166, 'heme oxygenase → Fe²⁺', 'ss')
             + A(p, 'M310,172 L270,184', 'acid', 'acid') + '</g>')
    # step 3 storage vs export
    o.append('<g data-s="3"><circle cx="248" cy="196" r="20" style="fill:#d9b26b;stroke:#8a6a2a"/>' + T(226, 232, 'ferritin', 'sl') + T(160, 248, 'shed with cell in 2–3 days', 'ss')
             + A(p, 'M270,200 L420,250', 'acid', 'acid')
             + '<rect x="410" y="254" width="34" height="20" rx="4" style="fill:#9ad1a3;stroke:#2f7d3d"/>' + T(450, 262, 'ferroportin', 'sl') + T(450, 276, '+ hephaestin (Fe²⁺→Fe³⁺)', 'ss')
             + A(p, 'M428,276 L470,306', 'acid', 'acid') + T(330, 316, 'Fe³⁺–transferrin → marrow', 'sl') + '</g>')
    # step 4 hepcidin
    o.append('<g data-s="4"><rect x="520" y="96" width="176" height="150" rx="10" class="box"/>' + T(530, 116, 'Liver: hepcidin', 'sh')
             + T(530, 136, '↑ iron stores (BMP6, HFE)', 'ss') + T(530, 150, '↑ inflammation (IL-6)', 'ss')
             + T(530, 174, '↓ erythroferrone (EPO)', 'ss') + T(530, 188, '↓ hypoxia, iron deficiency', 'ss')
             + '<path d="M520,214 Q490,236 448,258" class="inh"/>' + T(452, 226, 'degrades', 'ss', a='style="fill:var(--c-acid)"')
             + T(530, 226, 'also blocks macrophage', 'ss') + T(530, 240, 'recycling (20–25 mg/day)', 'ss') + '</g>')
    o.append(T(12, 346, 'Daily absorption only ~1–2 mg (up to ~4 mg when deficient): there is no regulated excretion, so absorption is the control point.', 'ss'))
    o.append(ovbox('ida', 190, 140, 200, 46, ['Iron deficiency', 'hepcidin ↓ → ferroportin open, DMT1 ↑']))
    o.append(ovbox('acd', 190, 140, 230, 46, ['Inflammation (anemia of chronic disease)', 'IL-6 → hepcidin ↑ → iron trapped']) + xm(427, 264, 'acd'))
    o.append(ovbox('hh', 190, 140, 250, 46, ['Hemochromatosis (HFE C282Y)', 'hepcidin inappropriately low → overload'])
             + '<g data-ov="hh"><circle cx="427" cy="264" r="20" style="fill:none;stroke:var(--c-acid);stroke-width:3"/></g>')
    o.append(ovbox('ppi', 190, 140, 250, 46, ['PPI / achlorhydria / gastric bypass', 'less reduction; bypass skips the duodenum']) + xm(142, 76, 'ppi'))
    steps = [
        {'t': '1 · Non-heme iron', 'd': 'Dietary Fe³⁺ is reduced to Fe²⁺ by duodenal cytochrome b (helped by acid and vitamin C) and enters through DMT1 with a proton. This happens mainly in the duodenum and proximal jejunum.'},
        {'t': '2 · Heme iron', 'd': 'Heme from meat is absorbed more efficiently (HCP1); heme oxygenase releases Fe²⁺ inside the cell. Heme absorption is less affected by acid and inhibitors.'},
        {'t': '3 · Store or export', 'd': 'Iron is either stored in ferritin (and lost when the enterocyte sheds) or exported by ferroportin; hephaestin oxidizes it to Fe³⁺ for transferrin.'},
        {'t': '4 · Hepcidin is the master switch', 'd': 'The liver makes hepcidin, which binds ferroportin and causes its degradation on enterocytes and macrophages. Iron stores and IL-6 raise hepcidin; erythropoiesis (erythroferrone), hypoxia and iron deficiency lower it.'}]
    ovs = [('ida', 'Iron deficiency', 'Low stores lower hepcidin: ferroportin stays on the membrane and absorption rises. Ferritin <30 ng/mL (or <100 with inflammation), TSAT <20%.'),
           ('acd', 'Inflammation', 'IL-6 raises hepcidin: ferroportin is degraded, so iron is trapped in enterocytes and macrophages. Low serum iron and TSAT with normal or high ferritin; oral iron works poorly → IV iron.'),
           ('hh', 'Hemochromatosis', 'HFE (C282Y) and other mutations blunt hepcidin: ferroportin is overactive, absorption is excessive → TSAT >45% first, then ferritin ↑ and organ overload. Treat with phlebotomy.'),
           ('ppi', 'PPI / bypass', 'Less acid means less Fe³⁺ reduction; Roux-en-Y bypass skips the duodenum. Expect iron deficiency; IV iron if oral fails.')]
    return fig('pf-iron', 'Iron absorption and hepcidin', 'Stepwise · overlays', '0 0 700 356', 'Iron absorption in the duodenal enterocyte',
               'Enterocyte with Dcytb, DMT1, HCP1, ferritin, ferroportin and hephaestin, and hepcidin from the liver blocking ferroportin.',
               ''.join(o), steps, ovs,
               '<b>Absorption is the only control point.</b> Step through non-heme and heme uptake, storage vs export and hepcidin, or overlay iron deficiency, inflammation, hemochromatosis or PPIs/bypass.')


# ------------------------------------------------------------------ figure 3: B12
def fig_b12():
    p = 'fv'
    o = [markers(p)]
    boxes = [('Mouth / stomach', ['acid + pepsin free B12', 'from food protein;', 'binds haptocorrin', '(R protein, saliva)'], 1),
             ('Stomach', ['parietal cells secrete', 'intrinsic factor (IF)', 'with acid'], 2),
             ('Duodenum', ['pancreatic proteases', 'digest haptocorrin', '→ B12 binds IF'], 3),
             ('Terminal ileum', ['B12–IF taken up by', 'cubilin–amnionless', '(needs Ca²⁺, pH)'], 4),
             ('Blood → liver', ['transcobalamin carries', 'B12 to tissues; liver', 'stores 2–5 mg', '(lasts years)'], 5)]
    x = 8
    for i, (t, lines, s) in enumerate(boxes):
        o.append(f'<g data-s="{s}"><rect x="{x}" y="40" width="128" height="120" rx="10" class="box"/>' + T(x + 8, 60, t, 'sl')
                 + ''.join(T(x + 8, 82 + j * 15, l, 'ss') for j, l in enumerate(lines)) + '</g>')
        if i < 4:
            o.append(A(p, f'M{x+128},100 L{x+140},100'))
        x += 140
    o.append(T(8, 24, 'Vitamin B12 (cobalamin) pathway', 'sh'))
    o.append('<rect x="8" y="186" width="684" height="74" rx="10" class="box"/>' + T(18, 206, 'Why it matters', 'sl')
             + T(18, 224, 'B12 is a cofactor for methionine synthase (homocysteine → methionine) and methylmalonyl-CoA mutase.', 'ss')
             + T(18, 240, 'B12 deficiency: MMA ↑ and homocysteine ↑; folate deficiency: homocysteine ↑ with normal MMA.', 'ss')
             + T(18, 256, 'Stores last 3–5 years, so deficiency appears long after the cause starts (e.g. after gastrectomy).', 'ss'))
    o.append(xm(220, 120, 'pa') + ovbox('pa', 150, 270, 300, 30, ['Pernicious anemia: anti-IF and anti-parietal antibodies']))
    o.append(xm(360, 120, 'pi') + ovbox('pi', 220, 270, 300, 30, ['Pancreatic insufficiency: B12 stays on haptocorrin']))
    o.append(xm(500, 120, 'ile') + ovbox('ile', 300, 270, 340, 30, ['Ileal Crohn disease / resection (>60 cm): no cubilin uptake']))
    o.append(xm(360, 140, 'sibo') + ovbox('sibo', 220, 270, 330, 30, ['SIBO / blind loop: bacteria consume B12 (folate ↑)']))
    o.append(xm(80, 120, 'drug') + xm(500, 140, 'drug') + ovbox('drug', 60, 270, 560, 30, ['PPIs/H2RAs: less release from food · metformin: impairs ileal uptake · nitrous oxide inactivates B12']))
    steps = [
        {'t': '1 · Release and haptocorrin', 'd': 'Acid and pepsin free B12 from dietary protein; it immediately binds haptocorrin (R protein) from saliva, which protects it from acid.'},
        {'t': '2 · Intrinsic factor', 'd': 'Parietal cells in the gastric body and fundus secrete intrinsic factor along with acid. IF cannot bind B12 until haptocorrin is removed.'},
        {'t': '3 · Handoff in the duodenum', 'd': 'Pancreatic proteases digest haptocorrin in the alkaline duodenum, releasing B12 to bind intrinsic factor.'},
        {'t': '4 · Ileal uptake', 'd': 'The B12–IF complex binds cubilin–amnionless receptors in the terminal ileum. About 1% of a large oral dose is absorbed passively without IF — why high-dose oral B12 works even in pernicious anemia.'},
        {'t': '5 · Transport and storage', 'd': 'Transcobalamin II delivers B12 to tissues; the liver holds years of supply. Deficiency causes megaloblastic anemia and neurologic disease (subacute combined degeneration) that can occur without anemia.'}]
    ovs = [('pa', 'Pernicious anemia', 'Autoimmune atrophic gastritis of the body/fundus: anti-IF (specific) and anti-parietal cell (sensitive) antibodies, achlorhydria, gastrin ↑, risk of gastric NETs and cancer.'),
           ('pi', 'Pancreatic insufficiency', 'Without proteases, haptocorrin is not degraded and B12 cannot transfer to IF. Clinically significant deficiency is uncommon.'),
           ('ile', 'Ileal disease', 'Crohn disease or resection of the terminal ileum removes the cubilin receptor; >60 cm resected usually requires lifelong parenteral (or high-dose oral) B12.'),
           ('sibo', 'SIBO', 'Bacteria take up B12 before the ileum and synthesize folate: low B12 with normal or high folate.'),
           ('drug', 'Drugs', 'Long-term PPIs and H2RAs reduce release from food; metformin impairs calcium-dependent ileal uptake; nitrous oxide oxidizes cobalamin and can precipitate acute neurologic deficiency.')]
    return fig('pf-b12', 'Vitamin B12 absorption: five handoffs', 'Stepwise · overlays', '0 0 700 310', 'Vitamin B12 absorption pathway',
               'Five steps from stomach to liver: haptocorrin, intrinsic factor, duodenal transfer, ileal cubilin uptake and transcobalamin transport.',
               ''.join(o), steps, ovs,
               '<b>Every handoff is a failure point.</b> Step through the pathway or overlay pernicious anemia, pancreatic insufficiency, ileal disease, SIBO or drugs.')


def table(head, rows, cls=''):
    return (f'<div class="tablewrap"><table class="{cls}"><thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>'
            + ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table></div>')


def quiz(title, qs):
    # collapsed by default: the reader opens a quiz only if they want it
    o = ('<details class="pquiz"><summary class="pquiz-sum"><span class="pq-chev" aria-hidden="true"></span>'
         f'<span class="pq-ttl"><h3>{title}</h3><span class="pq-meta">Optional · {len(qs)} questions</span></span>'
         '<span class="pq-open" aria-hidden="true"><span class="pq-o">Show quiz</span><span class="pq-c">Hide quiz</span></span></summary>'
         '<div class="pquiz-h"><span>Score: <span class="score"></span> <button type="button" class="pq-reset">Reset</button></span></div>')
    for stem, opts, ans, exp in qs:
        o += (f'<div class="pq" data-ans="{ans}"><p class="stem">{stem}</p><div class="opts">'
              + ''.join(f'<button type="button" data-k="{k}">{k.upper()}. {t}</button>' for k, t in zip('abcd', opts))
              + f'</div><div class="exp" hidden><b class="v"></b>{exp}</div></div>')
    return o + '</details>'


def boxes(pearl, pit, hy):
    li = lambda xs: '<ul>' + ''.join(f'<li>{x}</li>' for x in xs) + '</ul>'
    return (f'<div class="pgrid"><div class="pbox pearl"><b class="pk">Board Pearl</b>{li(pearl)}</div>'
            f'<div class="pbox pit"><b class="pk">Common Pitfall</b>{li(pit)}</div>'
            f'<div class="pbox hy"><b class="pk">High-Yield Clinical Correlation</b>{li(hy)}</div></div>')


def t30(items):
    return '<details class="t30"><summary>Need to know in 30 seconds</summary><div><ol>' + ''.join(f'<li>{x}</li>' for x in items) + '</ol></div></details>'


def case(title, stem, qa):
    return (f'<details class="pcase"><summary>🩺 Clinical case: {title}</summary><div><p>{stem}</p>'
            + ''.join(f'<details class="reveal"><summary><b>{q}</b></summary><p>{a}</p></details>' for q, a in qa) + '</div></details>')


def section_immune():
    s = ['<section class="section searchable" id="phys-immune">', '<div class="clinical-label">System 1</div>', '<h2>Gut immunity &amp; the microbiome</h2>']
    s.append(t30(['The gut holds most of the body\'s lymphocytes and ~10¹³ bacteria; the default response to food and commensals is tolerance.',
                  'Barrier = mucus (goblet cells) + tight junctions + antimicrobial peptides (Paneth cells) + secretory IgA.',
                  'IgA is made by lamina propria plasma cells and carried across the epithelium by pIgR.',
                  'M cells over Peyer patches and dendritic cells sample the lumen; Tregs maintain oral tolerance.',
                  'Microbiota ferment fiber to SCFAs (butyrate feeds colonocytes) and make secondary bile acids that resist C. difficile.',
                  'Selective IgA deficiency: giardiasis and falsely negative tTG-IgA.']))
    s.append('<div class="grid2"><div class="card"><h4>Barrier layers</h4><ul><li>Mucus: two layers in the colon (inner sterile, outer colonized); thinner, patchy layer in the small bowel</li>'
             '<li>Epithelium renews every 3–5 days from Lgr5⁺ crypt stem cells</li><li>Tight junctions (claudins, occludin, ZO-1) set paracellular permeability</li>'
             '<li>Antimicrobial peptides: α-defensins, lysozyme, REG3γ</li><li>Secretory IgA: neutralizes without inflammation (does not fix complement)</li></ul></div>'
             '<div class="card"><h4>Key cells</h4>' + table(['Cell', 'Role', 'Board link'], [
                 ['Goblet', 'Mucus (MUC2)', 'Loss of goblet cells in active UC'],
                 ['Paneth', 'Defensins, lysozyme', 'NOD2/ATG16L1 defects in ileal Crohn'],
                 ['M cell', 'Antigen transport to Peyer patches', 'Entry route for Salmonella, Yersinia, Shigella'],
                 ['Intraepithelial lymphocyte', 'Cytotoxic surveillance', '↑ in celiac disease (Marsh 1)'],
                 ['CD103⁺ dendritic cell', 'Induces Tregs and gut homing (α4β7)', 'Vedolizumab blocks α4β7'],
                 ['Th17 / ILC3', 'IL-17, IL-22: antibacterial defense', 'IL-23 blockers in IBD']]) + '</div></div>')
    s.append(fig_mucosa())
    s.append('<h3>What the microbiome does</h3>' + table(['Function', 'Mechanism', 'Clinical link'], [
        ['Energy harvest', 'Ferments fiber to acetate, propionate, butyrate', 'Diversion colitis when fecal stream is removed; butyrate is colonocyte fuel'],
        ['Bile acid metabolism', '7α-dehydroxylation → deoxycholic and lithocholic acid', 'Colonization resistance to C. difficile; SIBO deconjugates bile acids → steatorrhea'],
        ['Vitamin synthesis', 'Vitamin K₂, folate, biotin', 'Antibiotics + poor intake → vitamin K deficiency, INR ↑'],
        ['Nitrogen metabolism', 'Urease makes ammonia', 'Hepatic encephalopathy: lactulose and rifaximin act here'],
        ['Immune education', 'SCFAs and polysaccharide A induce Tregs', 'Dysbiosis associated with IBD, allergy'],
        ['Drug metabolism', 'Deconjugation and activation', 'Sulfasalazine needs colonic bacteria to release 5-ASA']]))
    s.append('<h3>When it goes wrong</h3>' + table(['Normal physiology', 'Failure state', 'Pathophysiology', 'Clinical &amp; labs', 'Board pearl'], [
        ['Tolerance to gluten', 'Celiac disease', 'tTG + HLA-DQ2/8 → CD4 T cells, IEL killing', 'IDA, diarrhea, tTG-IgA', 'Check total IgA'],
        ['Balanced Th17/Treg', 'IBD', 'Barrier/sensing defect + dysbiosis', 'Calprotectin ↑', 'NOD2 → ileal stricturing Crohn'],
        ['Commensals resist pathogens', 'C. difficile infection', 'Antibiotics remove secondary bile acids', 'Toxin-positive diarrhea', 'FMT for recurrence'],
        ['IgA neutralizes microbes', 'Selective IgA deficiency', 'Absent IgA', 'Giardia, celiac', 'Anaphylaxis risk with IgA-containing blood'],
        ['MMC + acid keep small bowel sparse', 'SIBO', 'Stasis, achlorhydria, blind loop', 'Bloating, low B12, high folate', 'Breath test; rifaximin']], 'pwrong'))
    s.append(boxes(['Vedolizumab is gut-selective because α4β7 integrin binds MAdCAM-1 only on gut endothelium.', 'Sulfasalazine and balsalazide need colonic bacterial azoreductase to release 5-ASA.'],
                   ['A negative tTG-IgA does not exclude celiac disease if total IgA is low.', 'Probiotics have little evidence for preventing C. difficile recurrence; FMT does.'],
                   ['Broad-spectrum antibiotics are the strongest risk factor for C. difficile — stewardship is prevention.', 'Diversion colitis after an ostomy responds to restoring continuity (or SCFA enemas).']))
    s.append(case('Diarrhea after antibiotics', 'A 70-year-old woman finishing clindamycin for cellulitis has 8 watery stools a day, WBC 18,000. C. difficile toxin PCR and EIA are positive.',
                  [('What is the physiology?', 'Antibiotics deplete the commensals that convert primary to secondary bile acids and compete for nutrients; primary bile acids trigger spore germination and toxins A/B damage colonocytes.'),
                   ('Why does it recur?', 'The microbiome stays disrupted after treatment; spores persist. Fidaxomicin (narrow spectrum) spares commensals and lowers recurrence.'),
                   ('Treatment based on physiology?', 'Stop the inciting antibiotic, oral fidaxomicin or vancomycin; bezlotoxumab or FMT/live biotherapeutics for recurrent disease restore colonization resistance.')]))
    s.append(quiz('Gut immunity quiz', [
        ('Which receptor carries dimeric IgA across intestinal epithelium?', ['FcRn', 'Polymeric Ig receptor (pIgR)', 'Cubilin', 'MAdCAM-1'], 'b', 'pIgR binds the J chain of dimeric IgA; its cleaved fragment stays on as secretory component.'),
        ('Loss of which microbial function most directly permits C. difficile spores to germinate?', ['Vitamin K synthesis', 'Conversion of primary to secondary bile acids', 'Urease activity', 'Lactose fermentation'], 'b', 'Secondary bile acids inhibit C. difficile; primary bile acids (taurocholate) promote germination.'),
        ('A patient with recurrent giardiasis has a negative tTG-IgA but iron deficiency and villous atrophy. Next step?', ['Repeat tTG-IgA', 'Check total IgA and deamidated gliadin IgG', 'Start a gluten-free diet without testing', 'Order HLA typing only'], 'b', 'Selective IgA deficiency causes false-negative IgA-based celiac tests and predisposes to Giardia.')]))
    s.append('</section>')
    return '\n'.join(s)


def section_iron():
    s = ['<section class="section searchable" id="phys-ironb12">', '<div class="clinical-label">System 2</div>', '<h2>Iron &amp; B12 absorption</h2>']
    s.append(t30(['Iron: duodenum; Fe³⁺ reduced to Fe²⁺ (Dcytb), enters via DMT1, leaves via ferroportin.',
                  'Hepcidin (liver) degrades ferroportin: high in inflammation (iron trapped), low in deficiency and hemochromatosis.',
                  'Acid and vitamin C help non-heme iron; PPIs, tea, calcium and phytates hurt. Alternate-day oral dosing works around the hepcidin surge.',
                  'B12: acid frees it → haptocorrin → pancreatic proteases → intrinsic factor → cubilin in terminal ileum.',
                  'B12 deficiency raises MMA and homocysteine; folate deficiency raises only homocysteine.',
                  'Neurologic B12 damage can occur without anemia; stores last years.']))
    s.append('<div class="grid2"><div class="card"><h4>Iron in numbers</h4><ul><li>Body iron ~3–4 g, mostly in hemoglobin</li><li>Absorb ~1–2 mg/day to replace losses (menses add ~0.5–1 mg/day)</li>'
             '<li>Macrophages recycle ~20–25 mg/day from old red cells</li><li>No regulated excretion — absorption is the only control</li></ul></div>'
             '<div class="card"><h4>B12 in numbers</h4><ul><li>Requirement ~2.4 µg/day; liver stores 2–5 mg</li><li>Only animal foods contain B12 (vegans need supplements)</li>'
             '<li>Enterohepatic circulation conserves B12 — dietary deficiency takes years</li><li>~1% of an oral dose is absorbed by diffusion without intrinsic factor</li></ul></div></div>')
    s.append(fig_iron())
    s.append(fig_b12())
    s.append('<h3>Lab patterns</h3>' + table(['State', 'Ferritin', 'TSAT / iron', 'TIBC', 'Other'], [
        ['Iron deficiency', '↓ (<30; <100 with inflammation)', '↓', '↑', 'RDW ↑, microcytosis; sTfR ↑'],
        ['Anemia of inflammation', 'Normal / ↑', '↓', '↓ / normal', 'Hepcidin ↑; CRP ↑'],
        ['Hemochromatosis', '↑ (later)', '↑ (>45%, earliest)', '↓', 'HFE C282Y homozygous'],
        ['B12 deficiency', '—', '—', '—', 'MCV ↑, MMA ↑, homocysteine ↑, LDH ↑, hypersegmented neutrophils'],
        ['Folate deficiency', '—', '—', '—', 'MCV ↑, homocysteine ↑, MMA normal']]))
    s.append('<h3>When it goes wrong</h3>' + table(['Normal physiology', 'Failure state', 'Pathophysiology', 'Clinical &amp; labs', 'Board pearl'], [
        ['Duodenal iron uptake', 'Celiac disease / bypass', 'Mucosal loss or bypassed duodenum', 'Oral-iron-refractory IDA', 'Test for celiac in unexplained IDA'],
        ['Hepcidin tracks stores', 'Hemochromatosis', 'Hepcidin too low', 'TSAT >45%, ferritin ↑', 'Phlebotomy to ferritin 50–100'],
        ['Hepcidin rises with IL-6', 'Anemia of inflammation', 'Ferroportin degraded', 'Low iron, ferritin normal/high', 'IV iron if deficient (IBD, CKD)'],
        ['IF from parietal cells', 'Pernicious anemia', 'Autoimmune atrophic gastritis', 'B12 ↓, gastrin ↑, anti-IF', 'Gastric NET and cancer risk'],
        ['Ileal B12 uptake', 'Ileal Crohn / resection', 'No cubilin receptor', 'B12 ↓, bile-acid diarrhea', '>60 cm resected → lifelong B12']], 'pwrong'))
    s.append(boxes(['Unexplained iron deficiency in a man or postmenopausal woman = bidirectional endoscopy (plus celiac serology).', 'Anti-intrinsic factor antibodies are specific; anti-parietal cell antibodies are sensitive.'],
                   ['Ferritin is an acute-phase reactant: use <100 ng/mL (or TSAT <20%) to call iron deficiency with inflammation.', 'Folate given alone can correct megaloblastic anemia while B12 neuropathy progresses.'],
                   ['Oral iron once daily or every other day is absorbed better than divided doses (less hepcidin rise).', 'After gastric bypass: lifelong iron, B12, calcium/vitamin D and multivitamin with monitoring.']))
    s.append(case('Tingling feet and macrocytosis', 'A 62-year-old man on metformin and a PPI for 8 years has numb feet, unsteady gait and MCV 108. Hb 11.2, B12 210 pg/mL (borderline).',
                  [('What test clarifies the B12 status?', 'Methylmalonic acid (and homocysteine): MMA is raised in true tissue B12 deficiency even when serum B12 is borderline.'),
                   ('Which steps of absorption are affected?', 'PPIs reduce acid-pepsin release of food B12; metformin impairs calcium-dependent cubilin uptake in the ileum. Also check anti-IF antibodies for pernicious anemia.'),
                   ('Treatment based on physiology?', 'IM B12 when neurologic signs are present (then maintenance IM or high-dose oral 1,000–2,000 µg daily, which works by passive diffusion); reassess PPI need.')]))
    s.append(quiz('Iron & B12 quiz', [
        ('A patient with active Crohn disease has low serum iron, TSAT 9% and ferritin 140 ng/mL. Why does oral iron work poorly?', ['Dcytb is inhibited by mesalamine', 'IL-6 raises hepcidin, degrading ferroportin', 'DMT1 is absent in the ileum', 'Transferrin is saturated'], 'b', 'Inflammation-driven hepcidin traps iron in enterocytes; IV iron bypasses the block.'),
        ('Which step of B12 absorption requires pancreatic enzymes?', ['Release from food protein', 'Secretion of intrinsic factor', 'Degradation of haptocorrin to free B12 for IF', 'Binding to transcobalamin'], 'c', 'Pancreatic proteases digest haptocorrin in the duodenum so B12 can bind intrinsic factor.'),
        ('Which lab pattern best separates B12 from folate deficiency?', ['MCV', 'Homocysteine', 'Methylmalonic acid', 'LDH'], 'c', 'MMA rises only in B12 deficiency; homocysteine rises in both.')]))
    s.append('</section>')
    return '\n'.join(s)


SOURCES = ['<li><a href="https://doi.org/10.1016/j.cell.2014.03.011" rel="noopener" target="_blank">Belkaid Y, Hand TW. Role of the microbiota in immunity and inflammation. Cell 2014;157:121-141</a></li>',
           '<li><a href="https://doi.org/10.1056/NEJMra1401038" rel="noopener" target="_blank">Camaschella C. Iron-deficiency anemia. N Engl J Med 2015;372:1832-1843</a></li>',
           '<li><a href="https://doi.org/10.1056/NEJMcp1113996" rel="noopener" target="_blank">Stabler SP. Vitamin B12 deficiency. N Engl J Med 2013;368:149-160</a></li>']


def main():
    h = open(PATH, encoding='utf-8').read()
    if 'id="phys-immune"' in h:
        print('already added'); return
    anchor = '<section class="section searchable" id="phys-50">'
    i = h.index(anchor)
    h = h[:i] + section_immune() + '\n' + section_iron() + '\n' + h[i:]
    nav = '<a href="#phys-mot">Enteric nervous system, motility &amp; hormones</a>'
    assert nav in h
    h = h.replace(nav, nav + '<a href="#phys-immune">Gut immunity &amp; the microbiome</a><a href="#phys-ironb12">Iron &amp; B12 absorption</a>', 1)
    k = h.index('id="phys-sources"'); k = h.index('<li>Standard physiology', k)
    h = h[:k] + '\n'.join(SOURCES) + '\n' + h[k:]
    open(PATH, 'w', encoding='utf-8').write(h)
    print('added phys-immune, phys-ironb12')


if __name__ == '__main__':
    main()
