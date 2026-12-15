#!/usr/bin/env python3
"""Add 8 visual pathophysiology modules to visual.html (overlay JS from new_modules.js).
Run from the repo root. Idempotent: skips if the marker is already present."""
import json, re, copy, html, os

PATH = 'visual.html'
JS = os.path.join(os.path.dirname(__file__), 'new_modules.js')
MARK = '/* ---------- NEW MODULES (anorectal'
STAGE_TITLES = ['Normal anatomy', 'Normal physiology', 'Disease initiation', 'Pathophysiology cascade',
                'Clinical manifestations', 'Laboratory correlation', 'Imaging correlation', 'Treatment mechanism']
KEYS = ['anat', 'phys', 'init', 'casc', 'clin', 'labs', 'img', 'tx']


def steps_s(items):
    return [{'t': t, 's': s} for t, s in items]


def clin(items):
    return [{'t': f'<b>{n}</b> — {d}', 'hl': hl, 'co': n, 'short': n} for n, d, hl in items]


def labs(items):
    return [{'t': f'<b>{n}</b> {"↑" if d == "up" else "↓"} — {x}', 'hl': hl, 'lab': {'n': n, 'd': d}, 'co': None, 'short': n}
            for n, d, x, hl in items]


def imgs(items):
    return [{'t': f'<b>{m}</b>: {x}', 'img': k, 'mod': m, 'short': m} for m, x, k in items]


def txs(base, items):
    out = []
    for n, d, s in items:
        st = dict(s)
        if 'txb' not in st:
            full_t = f'{n}: {d}'
            if len(full_t) > 88:
                full_t = full_t[:86].rsplit(' ', 1)[0].rstrip(',;:(') + '…'
            st['txb'] = full_t
        out.append({'t': f'<b>{n}</b> — {d}', 's': st, 'tn': n, 'short': n})
    return out


def build(m, sib, full, init, casc, cl, lb, im, wo, tx):
    st = [copy.deepcopy(sib['stages'][0]), copy.deepcopy(sib['stages'][1])]
    st.append({'k': 'init', 'title': STAGE_TITLES[2], 's': {}, 'steps': steps_s(init)})
    st.append({'k': 'casc', 'title': STAGE_TITLES[3], 's': {}, 'steps': steps_s(casc)})
    st.append({'k': 'clin', 'title': STAGE_TITLES[4], 's': full, 'steps': clin(cl)})
    st.append({'k': 'labs', 'title': STAGE_TITLES[5], 's': full, 'steps': labs(lb)})
    st.append({'k': 'img', 'title': STAGE_TITLES[6], 's': full, 'steps': imgs(im)})
    st.append({'k': 'tx', 'title': STAGE_TITLES[7], 's': full, 'wo': wo, 'steps': txs(full, tx)})
    m.update({'sec': 'disease', 'scene': sib['scene'], 'base': sib['base'], 'norm': sib['norm'], 'full': full,
              'stages': st, 'normText': None, 'short': m['title']})
    m['kicker'] = 'Section 2 · ' + m['grp']
    return m


def strip_tags(t):
    return re.sub(r'<[^>]+>', '', t)


def static_html(m):
    e = html.escape
    o = [f'<section class="section searchable vp-mod" id="vp-{m["id"]}"><div class="vp-mod-head"><div><div class="kicker">{e(m["kicker"])}</div><h2>{e(m["title"])}</h2></div><button class="btn primary" type="button" data-go="{m["id"]}:0">▶ Open visual module</button></div>']
    o.append('<div class="vp-obj"><b>Learning objectives</b><ul>' + ''.join(f'<li>{e(x)}</li>' for x in m['obj']) + '</ul></div>')
    o.append('<div class="vp-road-static" aria-label="Jump to stage">' + ''.join(
        f'<button type="button" data-go="{m["id"]}:{i}">{i+1} · {t}</button>' for i, t in enumerate(STAGE_TITLES)) + '</div>')
    o.append(f'<div class="vp-slot" data-mod="{m["id"]}"></div><div class="vp-text"><details><summary>Read all stages as text</summary>')
    for i, stg in enumerate(m['stages']):
        o.append(f'<h4>{i+1}. {stg["title"]}</h4>')
        if stg.get('wo'):
            o.append(f'<p><b>Without therapy:</b> {stg["wo"]}</p>')
        o.append('<ul>' + ''.join(f'<li>{s["t"]}</li>' for s in stg['steps']) + '</ul>')
    b = m['board']
    o.append(f'<h4>Board review</h4><ul><li><b>Pearl:</b> {b["pearl"]}</li><li><b>Mechanism:</b> {b["mech"]}</li><li><b>Board relevance:</b> {b["rel"]}</li></ul>')
    o.append('<h4>Fellowship depth</h4><ul>' + ''.join(f'<li>{x}</li>' for x in m['adv']) + '</ul></details>')
    o.append('<div class="vp-links" style="margin-top:8px">' + ''.join(f'<a href="{h}">{e(l)}</a>' for l, h in m['links']) + '</div></div></section>')
    return ''.join(o)


def modules(M):
    out = []
    # 1 ---------------------------------------------------------------- anorectal
    out.append(('finc', build({
        'id': 'anorect', 'title': 'Hemorrhoids, fissure & fistula', 'grp': 'Motility & pelvic floor',
        'obj': ['Relate dentate-line anatomy to painful vs painless anorectal disease.',
                'Explain why posterior fissures fail to heal (sphincter spasm → ischemia).',
                'Trace crypt-gland infection → abscess → fistula and the Parks classification.'],
        'board': {'pearl': 'A fissure off the midline (lateral, multiple, painless) → think Crohn disease, TB, HIV, syphilis or cancer.',
                  'mech': 'Internal sphincter hypertonia lowers anodermal blood flow at the posterior midline → ischemic, non-healing ulcer.',
                  'rel': 'Painless bright red blood = internal hemorrhoid (visceral, above dentate); pain = fissure or thrombosed external hemorrhoid (somatic, below dentate).'},
        'adv': ['Thrombosed external hemorrhoid: excision within ~72 h of onset relieves pain faster; later, treat conservatively.',
                'Crohn perianal fistula: drain sepsis, loose seton, then anti-TNF; avoid fistulotomy of complex tracts.',
                'Goodsall rule: posterior external openings curve to the posterior midline; anterior openings within ~3 cm run radially.'],
        'links': [['Clinical topic: anorectal disorders', 'index.html#topic-anor'], ['Clinical topic: Crohn perianal disease', 'index.html#ibd-peri']]},
        M['finc'], {'nhem': 'prol', 'nfiss': 'chronic', 'nfist': 'tract', 'pf': 'rest', 'stool': 'formed'},
        [('<b>Anal cushions</b> (vascular sinusoids anchored by Treitz muscle) slide down with straining, hard stool, low fiber and pregnancy → engorged <b>internal hemorrhoids</b>, above the dentate line (visceral nerves → painless).', {'nhem': 'int'}),
         ('<b>Hard stool tears the anoderm</b> below the dentate line (somatic nerves → very painful), usually in the posterior midline.', {'nhem': 0, 'nfiss': 'acute'}),
         ('<b>Obstructed anal crypt gland</b> at the dentate line (cryptoglandular infection) → perianal abscess.', {'nfiss': 0, 'nfist': 'abs'})],
        [('<b>Prolapse grades (Goligher):</b> I bleed only; II prolapse and reduce spontaneously; III need manual reduction; IV irreducible.', {'nhem': 'prol'}),
         ('<b>External hemorrhoid thrombosis</b> → acutely painful, bluish perianal lump.', {'nhem': 'thr'}),
         ('<b>Fissure cycle:</b> pain → internal sphincter spasm ↑ resting pressure → least-perfused posterior midline → ischemia → chronic fissure (>6–8 wk, sentinel tag, hypertrophied papilla, exposed sphincter fibers).', {'nhem': 0, 'nfiss': 'chronic'}),
         ('<b>Abscess drains</b> (or is drained) → epithelialized tract = fistula-in-ano in about a third. Parks: intersphincteric (most), transsphincteric, suprasphincteric, extrasphincteric.', {'nfiss': 0, 'nfist': 'tract'})],
        [('Painless bright red bleeding', 'blood on paper or coating stool; prolapse, mucus, itch — internal hemorrhoids.', 'ias'),
         ('Tearing pain with defecation', 'lasting minutes to hours, with streaks of blood — fissure.', 'eas'),
         ('Perianal pain, fever, fluctuant mass', 'abscess; persistent drainage afterwards suggests a fistula.', 'eas'),
         ('Atypical fissure or complex fistula', 'lateral, multiple, painless or recurrent → evaluate for Crohn, infection, cancer.', 'rectum')],
        [('Hemoglobin / ferritin', 'down', 'Iron deficiency should not be blamed on hemorrhoids without examining the colon.', 'rectum'),
         ('WBC', 'up', 'Abscess; diabetes or immunosuppression raise the risk of necrotizing infection.', 'eas'),
         ('Fecal calprotectin', 'up', 'Raised with fistulas or atypical fissures → consider Crohn disease.', 'rectum')],
        [('Anoscopy', 'Internal hemorrhoids above the dentate line; fissure seen by gentle eversion (avoid anoscopy if very painful).', 'anoscopy'),
         ('Pelvic MRI', 'Maps complex or Crohn fistulas and hidden abscesses relative to the sphincters.', 'mri-fist'),
         ('Colonoscopy', 'If age-appropriate screening is due, iron deficiency, or bleeding atypical for hemorrhoids.', 'colo-normal')],
        'Recurrent bleeding and prolapse, chronic non-healing fissure, recurrent abscess and persistent fistula.',
        [('Fiber + fluids', '25–35 g/day fiber, avoid straining and prolonged toilet sitting; sitz baths.', {'nhem': 'int', 'nfiss': 'acute', 'nfist': 0}),
         ('Rubber band ligation', 'Office treatment for grade I–III internal hemorrhoids; banded cushion sloughs in 5–10 days.', {'nhem': 'band', 'nfiss': 0, 'nfist': 0}),
         ('Fissure therapy', 'Topical nitroglycerin or diltiazem (chemical sphincterotomy) → botulinum toxin → lateral internal sphincterotomy (most effective; small incontinence risk).', {'nhem': 0, 'nfiss': 'healed', 'nfist': 0}),
         ('Abscess / fistula surgery', 'Incision and drainage; fistulotomy for simple low tracts; seton, LIFT or advancement flap when sphincter is involved.', {'nhem': 0, 'nfiss': 0, 'nfist': 'seton'}),
         ('Hemorrhoidectomy', 'Excision for grade III–IV, mixed, or band-refractory hemorrhoids.', {'nhem': 0, 'nfiss': 0, 'nfist': 0})])))
    # 2 ---------------------------------------------------------------- Correa
    out.append(('pud', build({
        'id': 'correa', 'title': 'H. pylori → Correa cascade → gastric cancer', 'grp': 'Stomach',
        'obj': ['Describe the Correa sequence from gastritis to intestinal-type adenocarcinoma.',
                'Explain why eradication helps most before atrophy and metaplasia.',
                'Know who needs surveillance for gastric intestinal metaplasia.'],
        'board': {'pearl': 'Treating H. pylori lowers gastric cancer risk — most when done before atrophy and metaplasia.',
                  'mech': 'Chronic inflammation → gland loss (atrophy) → hypochlorhydria and bacterial overgrowth → intestinal metaplasia → dysplasia → cancer.',
                  'rel': 'Diffuse-type (signet-ring) cancer bypasses the Correa sequence; germline CDH1 → prophylactic gastrectomy.'},
        'adv': ['Incomplete (colonic-type) and extensive (corpus-involving) metaplasia carry the highest risk; OLGA/OLGIM stage III–IV.',
                'Autoimmune atrophic gastritis: corpus-restricted, B12 deficiency, gastrin ↑ → ECL hyperplasia and type 1 gastric NETs.',
                'Test and treat first-degree relatives of people with gastric cancer.'],
        'links': [['Clinical topic: H. pylori', 'index.html#topic-hp'], ['Clinical topic: gastric premalignant lesions', 'index.html#topic-gpre'], ['Clinical topic: GI cancers', 'index.html#topic-onc']]},
        M['pud'], {'hp': 1, 'ncorr': 5},
        [('<b>H. pylori colonizes antral mucus</b>: urease makes ammonia to buffer acid; flagella and adhesins (BabA) anchor it to epithelium.', {'hp': 1, 'ncorr': 1}),
         ('<b>Risk amplifiers</b>: CagA (injected oncoprotein) and VacA strains, host IL-1β polymorphisms, high salt, smoking, low fruit and vegetable intake.', {'hp': 1, 'ncorr': 1, 'nstx': 'CagA+ strains, salt and smoking speed progression'})],
        [('<b>Chronic active gastritis</b> (non-atrophic): neutrophils and lymphocytes in the lamina propria.', {'hp': 1, 'ncorr': 1}),
         ('<b>Multifocal atrophic gastritis</b>: glands are lost, spreading from antrum to body → acid ↓.', {'hp': 1, 'ncorr': 2}),
         ('<b>Intestinal metaplasia</b>: goblet cells replace gastric glands; H. pylori may disappear as the niche changes.', {'hp': 0, 'ncorr': 3}),
         ('<b>Dysplasia</b>, low- then high-grade.', {'hp': 0, 'ncorr': 4}),
         ('<b>Intestinal-type adenocarcinoma</b> (Laurén). Diffuse type (signet ring, E-cadherin loss) arises without this sequence.', {'hp': 0, 'ncorr': 5})],
        [('Usually silent until advanced', 'dyspepsia and early satiety are non-specific.', 'stomach'),
         ('Alarm features', 'weight loss, iron deficiency, GI bleeding, persistent vomiting (outlet obstruction).', 'antrum'),
         ('Metastatic signs', 'Virchow node, Sister Mary Joseph nodule, Krukenberg tumor, Blumer shelf, malignant ascites.', 'stomach'),
         ('MALT lymphoma', 'another H. pylori-driven tumor; early low-grade disease regresses after eradication.', 'fundus')],
        [('Pepsinogen I (I:II ratio)', 'down', 'Corpus gland loss = atrophy.', 'stomach'),
         ('Gastrin', 'up', 'Hypochlorhydria removes acid feedback on G cells.', 'gastrin'),
         ('Hemoglobin / ferritin / B12', 'down', 'Blood loss, reduced iron absorption without acid, B12 ↓ in corpus atrophy.', 'stomach'),
         ('H. pylori stool antigen / urea breath test', 'up', 'Positive = active infection; stop PPI 2 wk and bismuth/antibiotics 4 wk before testing.', 'antrum')],
        [('EGD with NBI', 'Atrophy and metaplasia; updated Sydney biopsies (antrum, incisura, body) in separate jars.', 'egd-gim'),
         ('EGD', 'Ulcerated mass with heaped edges; take multiple biopsies from the rim.', 'egd-gca'),
         ('CT', 'An antral tumor can cause outlet obstruction; staging CT looks for nodes, liver and peritoneal disease (EUS for T stage, laparoscopy before surgery).', 'ct-goo')],
        'Persistent infection → progressive atrophy and metaplasia; lifetime gastric cancer risk ~1–3% in infected people; MALT lymphoma.',
        [('Eradicate H. pylori', 'Bismuth quadruple 14 days (or rifabutin- or vonoprazan-based); always confirm cure.', {'hp': 0, 'ncorr': 2, 'tx': 'erad', 'txb': 'Eradicate H. pylori, then confirm cure'}),
         ('Surveillance EGD', 'About every 3 years for high-risk metaplasia (incomplete, extensive, family history).', {'hp': 0, 'ncorr': 3, 'nstx': 'Surveillance: find dysplasia/early cancer endoscopically', 'txb': 'Surveillance EGD ~every 3 y (high-risk IM)'}),
         ('Endoscopic submucosal dissection', 'En bloc resection for dysplasia and early (T1a) cancer.', {'hp': 0, 'ncorr': 4, 'nstx': 'ESD: curative for early lesions', 'txb': 'ESD for dysplasia / early cancer'}),
         ('Gastrectomy + D2 nodes', 'Perioperative FLOT chemotherapy for locally advanced cancer; add immunotherapy/HER2 therapy by biomarker.', {'hp': 0, 'ncorr': 5, 'nstx': 'Surgery + perioperative chemotherapy', 'txb': 'Gastrectomy + perioperative FLOT'})])))
    # 3 ---------------------------------------------------------------- esophageal cancer
    out.append(('gerd', build({
        'id': 'ecanc', 'title': 'Esophageal cancer', 'grp': 'GI tumors',
        'obj': ['Contrast squamous cell carcinoma and adenocarcinoma by site and risk factors.',
                'Explain why the esophagus spreads tumor early (no serosa, submucosal lymphatics).',
                'Match T stage to endoscopic resection vs neoadjuvant therapy + surgery.'],
        'board': {'pearl': 'Upper/mid esophagus = squamous cell (smoking, alcohol); distal/GEJ = adenocarcinoma (GERD, Barrett, obesity).',
                  'mech': 'No serosa and a dense submucosal lymphatic network → early local invasion and nodal spread.',
                  'rel': 'Achalasia and caustic injury raise squamous cancer risk; tylosis is the classic inherited cause.'},
        'adv': ['Siewert I–III classifies GEJ tumors by the epicenter relative to the Z-line.',
                'Lugol chromoendoscopy (unstained areas) finds early squamous cancer in head-and-neck cancer patients.',
                'After esophagectomy: anastomotic leak, conduit ischemia, chylothorax, recurrent laryngeal nerve palsy.'],
        'links': [['Clinical topic: GI cancers', 'index.html#topic-onc'], ['Visual module: Barrett esophagus', '#vp-barrett'], ['Clinical topic: dysphagia', 'index.html#topic-dys']]},
        M['gerd'], {'neca': 'ad', 'nadv': 2, 'les': 'low', 'reflux': 'high'},
        [('<b>Squamous cell carcinoma</b>: mid/upper esophagus; smoking + alcohol (synergistic), very hot drinks, achalasia, caustic injury, tylosis. Most common worldwide.', {'neca': 'scc'}),
         ('<b>Adenocarcinoma</b>: distal esophagus/GEJ; GERD → Barrett → dysplasia; obesity, male sex, white race. Most common in the US.', {'neca': 'ad', 'les': 'low', 'reflux': 'high', 'barrett': 'dys'})],
        [('<b>T1a</b> (mucosa) → <b>T1b</b> (submucosa): node risk jumps from ~2% to ~20% or more.', {'neca': 'ad', 'les': 'low', 'reflux': 'high', 'barrett': 'dys'}),
         ('<b>Circumferential growth</b> (T2–T3) → progressive dysphagia, solids then liquids, once the lumen is ~13 mm or less.', {'neca': 'ad', 'nadv': 1, 'les': 'low', 'reflux': 'high'}),
         ('<b>No serosa</b> + longitudinal lymphatics → skip lesions, early invasion of airway, aorta and recurrent laryngeal nerve.', {'neca': 'ad', 'nadv': 2, 'les': 'low', 'reflux': 'high'}),
         ('<b>Squamous cancer</b> in the mid esophagus can erode into the trachea → tracheoesophageal fistula.', {'neca': 'scc', 'nadv': 2})],
        [('Progressive solid-food dysphagia', 'with weight loss; patients point to the neck even with distal tumors.', 'body'),
         ('Odynophagia, occult bleeding', 'iron deficiency anemia.', 'les'),
         ('Cough with swallowing, pneumonia', 'tracheoesophageal fistula.', 'trachea'),
         ('Hoarseness', 'recurrent laryngeal nerve invasion.', 'ues')],
        [('Hemoglobin', 'down', 'Chronic blood loss (iron deficiency).', 'les'),
         ('Albumin', 'down', 'Malnutrition from dysphagia; worse surgical risk.', 'body'),
         ('Calcium', 'up', 'Squamous cell cancer can secrete PTHrP.', 'body'),
         ('HER2 / PD-L1 / MMR', 'up', 'Biomarkers guide therapy (HER2 in ~15–20% of adenocarcinomas → trastuzumab; PD-L1 → checkpoint inhibitors).', 'les')],
        [('EGD + biopsy', 'Friable ulcerated mass; biopsy also for HER2, PD-L1 and MMR.', 'egd-eca'),
         ('EUS', 'T and N staging; separates T1a/T1b (endoscopic resection) from deeper tumors.', 'eus-eca'),
         ('Barium swallow', 'Irregular shouldered narrowing (not needed for diagnosis).', 'ba-eca')],
        'Overall 5-year survival ~20%; median survival under a year when metastatic.',
        [('Endoscopic resection', 'EMR/ESD for T1a (selected low-risk T1b), then ablate remaining Barrett.', {'neca': 'ad', 'nadv': 0, 'barrett': 0}),
         ('Neoadjuvant therapy + esophagectomy', 'Chemoradiation (CROSS) or perioperative FLOT, then surgery; adjuvant nivolumab for residual disease.', {'neca': 'ad', 'nadv': 1, 'barrett': 0}),
         ('Definitive chemoradiation', 'An option for squamous cell cancer (high complete response rate), especially cervical tumors.', {'neca': 'scc', 'nadv': 1, 'barrett': 0}),
         ('Palliation', 'Self-expanding metal stent for dysphagia; chemo-immunotherapy (HER2 → trastuzumab, PD-L1 → nivolumab/pembrolizumab).', {'neca': 'ad', 'nadv': 2, 'nstent': 1, 'barrett': 0})])))
    # 4 ---------------------------------------------------------------- angioectasia
    out.append(('lgib', build({
        'id': 'angio', 'title': 'Small-bowel angioectasia', 'grp': 'GI bleeding',
        'obj': ['Explain how angioectasias form and why they bleed.',
                'Link aortic stenosis and LVADs to acquired von Willebrand syndrome (Heyde).',
                'Plan the small-bowel bleeding workup and treatment.'],
        'board': {'pearl': 'Aortic stenosis + GI bleeding from angioectasia = Heyde syndrome; valve replacement often stops it.',
                  'mech': 'High shear unfolds large von Willebrand multimers → ADAMTS13 cleaves them → poor platelet adhesion at fragile ectatic vessels.',
                  'rel': 'Angioectasia is the most common cause of small-bowel bleeding in older adults.'},
        'adv': ['Second-look EGD or colonoscopy finds many "small-bowel" sources still within reach of standard scopes.',
                'HHT: epistaxis, telangiectasias and AVMs; bevacizumab for refractory bleeding.',
                'GAVE is different: antral "watermelon" stripes, linked to systemic sclerosis and cirrhosis.'],
        'links': [['Clinical topic: GI bleeding', 'index.html#topic-gib'], ['Clinical topic: iron deficiency', 'index.html#topic-ida'], ['Clinical topic: small-bowel tumors', 'index.html#topic-sbt']]},
        M['lgib'], {'nangio': 2, 'nheyde': 1, 'chyme': 1},
        [('<b>Degenerative ectasia</b>: repeated low-grade obstruction of submucosal veins where they cross the muscle layer → dilated venules and capillaries → small arteriovenous communications. Increases with age.', {'nangio': 1}),
         ('<b>Associations</b>: chronic kidney disease, aortic stenosis, LVAD, von Willebrand disease, cirrhosis.', {'nangio': 1})],
        [('<b>Acquired von Willebrand syndrome</b>: shear (aortic stenosis, LVAD) unfolds high-molecular-weight vWF → ADAMTS13 cleavage → bleeding (Heyde syndrome).', {'nangio': 2, 'nheyde': 1}),
         ('<b>More lesions form</b>: vWF normally restrains angiogenesis; angiopoietin-2 ↑ and low pulsatility (LVAD) add to it.', {'nangio': 2, 'nheyde': 1}),
         ('<b>Antithrombotics</b> (anticoagulants, antiplatelets) unmask bleeding from fragile lesions.', {'nangio': 2})],
        [('Occult bleeding → iron deficiency', 'positive stool blood, fatigue, transfusion need.', 'sb'),
         ('Overt bleeding', 'melena or maroon stool from the small bowel.', 'sb'),
         ('Also in cecum/right colon and stomach', 'look there first at second-look endoscopy.', 'cecum')],
        [('Hemoglobin', 'down', 'Often microcytic from chronic loss.', 'sb'),
         ('Ferritin', 'down', 'Iron deficiency; IV iron if oral fails.', 'sb'),
         ('vWF high-molecular-weight multimers', 'down', 'Acquired vWD in aortic stenosis or LVAD.', 'sb'),
         ('Creatinine', 'up', 'CKD association (uremic platelet dysfunction).', 'sb')],
        [('Video capsule endoscopy', 'Flat, cherry-red, fern-like lesions; first test once EGD and colonoscopy are negative.', 'vce-angio'),
         ('CT angiography', 'If active overt bleeding with unstable vitals: localize, then embolize.', 'cta-bleed'),
         ('Device-assisted enteroscopy', 'Reaches lesions found on capsule so they can be treated.', 'dbe-apc')],
        'Recurrent bleeding (~40–50%) with repeated transfusions and iron infusions.',
        [('Iron ± transfusion', 'IV iron when oral iron fails or loss is ongoing.', {'nangio': 2, 'nheyde': 0}),
         ('Argon plasma coagulation', 'Ablation via push or device-assisted enteroscopy.', {'nangio': 'apc', 'nheyde': 0}),
         ('Octreotide', 'Somatostatin analog reduces rebleeding (thalidomide second line).', {'nangio': 'apc', 'nheyde': 0}),
         ('Treat the driver', 'Aortic valve replacement (Heyde) restores vWF multimers; adjust LVAD speed and antithrombotics.', {'nangio': 'apc', 'nheyde': 1})])))
    # 5 ---------------------------------------------------------------- AIP / IgG4
    out.append(('cpanc', build({
        'id': 'aipigg4', 'title': 'Autoimmune pancreatitis & IgG4 cholangiopathy', 'grp': 'Biliary & pancreas',
        'obj': ['Distinguish type 1 (IgG4-related) from type 2 autoimmune pancreatitis.',
                'Recognize the imaging and histology of IgG4-related disease.',
                'Rule out cancer before relying on the steroid response.'],
        'board': {'pearl': 'A steroid-responsive "pancreatic mass" with painless jaundice → think type 1 AIP, but exclude cancer first.',
                  'mech': 'IgG4+ plasma cells, storiform fibrosis and obliterative phlebitis swell the gland and narrow ducts.',
                  'rel': 'IgG4 cholangitis vs PSC: older age, distal CBD stricture, pancreatic involvement and steroid response favor IgG4.'},
        'adv': ['ICDC criteria combine parenchymal and ductal imaging, serology, other organ involvement, histology and steroid response (HISORt).',
                'Type 2 AIP: normal IgG4, IBD in ~20–30%, rarely relapses.',
                'Serum IgG4 is raised in ~10% of pancreatic cancers — never rely on it alone.'],
        'links': [['Clinical topic: autoimmune pancreatitis', 'index.html#topic-aip'], ['Clinical topic: biliary strictures', 'index.html#topic-bstrict']]},
        M['cpanc'], {'naip': 1, 'nigg4': 1, 'cbdDil': 1},
        [('<b>Type 1 AIP</b> = the pancreatic form of IgG4-related disease (older men). <b>Type 2</b> = duct-centric with granulocytic epithelial lesions, often with IBD (younger).', {'naip': 1}),
         ('<b>Th2/regulatory-T-cell response</b> drives IgG4+ plasma cells, storiform fibrosis and obliterative phlebitis.', {'naip': 1})],
        [('<b>Diffuse infiltration</b> → "sausage" gland, capsule-like rim, narrowed irregular main duct without upstream dilation.', {'naip': 1}),
         ('<b>Intrapancreatic CBD stricture</b> (± hilar/intrahepatic = IgG4 sclerosing cholangitis) → obstructive jaundice.', {'naip': 1, 'nigg4': 1, 'cbdDil': 1}),
         ('<b>Other organs</b>: salivary and lacrimal glands (Mikulicz), retroperitoneal fibrosis, kidney (tubulointerstitial nephritis), aorta.', {'naip': 1, 'nigg4': 1, 'cbdDil': 1})],
        [('Painless obstructive jaundice', 'mimics pancreatic cancer.', 'cbd'),
         ('Mild discomfort, weight loss', 'pain is usually mild.', 'panc'),
         ('New diabetes; late exocrine insufficiency', 'from gland inflammation and atrophy.', 'panc'),
         ('Extrapancreatic disease', 'submandibular swelling, retroperitoneal fibrosis, kidney lesions.', 'duod')],
        [('Serum IgG4', 'up', '>2× ULN strongly supportive; normal in ~⅓ of type 1 and in type 2.', 'panc'),
         ('Bilirubin / ALP', 'up', 'Biliary obstruction.', 'cbd'),
         ('CA 19-9', 'up', 'May rise mildly with cholestasis; very high favors cancer.', 'panc')],
        [('CT/MRI', 'Diffuse enlargement, loss of lobulation, low-density rim; no upstream duct dilation.', 'ct-aip'),
         ('EUS-guided core biopsy', 'IgG4+ plasma cells (>10/hpf), storiform fibrosis, obliterative phlebitis; excludes cancer.', 'bx-igg4'),
         ('ERCP', 'Distal CBD stricture; brushings for cytology; stent if needed.', 'ercp')],
        'Persistent strictures, pancreatic atrophy and insufficiency, secondary biliary cirrhosis.',
        [('Exclude cancer', 'EUS biopsy, CA 19-9 and expert imaging review before starting steroids.', {'naip': 1, 'nigg4': 1, 'cbdDil': 1}),
         ('Biliary stent', 'For severe jaundice or cholangitis while treatment starts.', {'naip': 1, 'nigg4': 1, 'cbdDil': 0, 'tx': 'stent'}),
         ('Prednisone', '~0.6 mg/kg/day (≈40 mg) for 2–4 wk, then taper over ~3 months; rapid response supports the diagnosis.', {'naip': 'resp', 'nigg4': 0, 'cbdDil': 0}),
         ('Prevent relapse', 'Type 1 relapses in ~30–50%: low-dose steroid, azathioprine or rituximab.', {'naip': 'resp', 'nigg4': 0, 'cbdDil': 0})])))
    # 6 ---------------------------------------------------------------- HBV / HCV
    out.append(('wilson', build({
        'id': 'hbvhcv', 'title': 'Hepatitis B & C life cycles', 'grp': 'Liver & portal circulation',
        'obj': ['Trace the HBV and HCV life cycles inside the hepatocyte.',
                'Explain why HBV is controlled but HCV is cured.',
                'Map each antiviral class to its step.'],
        'board': {'pearl': 'cccDNA in the nucleus is why HBV is controlled, not cured; HCV has no nuclear form, so DAAs cure it.',
                  'mech': 'Liver damage comes from the immune attack on infected hepatocytes — neither virus kills cells directly.',
                  'rel': 'Anti-HBc positive before rituximab → antiviral prophylaxis (high reactivation risk).'},
        'adv': ['HBV DNA integration and HBx drive HCC even without cirrhosis; surveillance thresholds depend on age, sex, ancestry and family history.',
                'HBV can reactivate during HCV DAA therapy — check HBsAg and anti-HBc first.',
                'HDV needs the HBsAg envelope; screen every HBsAg-positive patient for HDV.'],
        'links': [['Clinical topic: viral hepatitis', 'index.html#topic-vhep'], ['Pharmacology: antivirals', 'pharmacology.html']]},
        M['wilson'], {'nlc': 'hbv', 'nhep': 1, 'fibb': 'bridge'},
        [('<b>HBV</b> (partly double-stranded DNA) enters through the bile-acid transporter <b>NTCP</b>.', {'nlc': 'hbv', 'nlcs': 1}),
         ('Relaxed-circular DNA moves to the nucleus and is repaired into <b>cccDNA</b> — a stable minichromosome. Some DNA integrates into host genome.', {'nlc': 'hbv', 'nlcs': 2}),
         ('<b>pgRNA is reverse-transcribed</b> inside the capsid by the viral polymerase → new virions; HBsAg is secreted in vast excess.', {'nlc': 'hbv', 'nlcs': 3}),
         ('<b>HCV</b> (+RNA): entry → polyprotein → <b>NS3/4A protease</b> cleavage → <b>NS5B polymerase + NS5A</b> replication in the cytoplasm. No nuclear reservoir.', {'nlc': 'hcv', 'nlcs': 0})],
        [('<b>Immune-mediated injury</b>: cytotoxic T cells kill infected hepatocytes → interface hepatitis, ALT ↑.', {'nlc': 'hbv', 'nhep': 1}),
         ('<b>HBV phases</b>: immune-tolerant → HBeAg+ immune-active → inactive carrier → HBeAg-negative hepatitis.', {'nlc': 'hbv', 'nhep': 1, 'nlcs': 4}),
         ('<b>HCV persists</b> in ~75–85% (quasispecies escape immune control).', {'nlc': 'hcv', 'nhep': 1}),
         ('<b>Chronic necroinflammation</b> → stellate cell activation → bridging fibrosis → cirrhosis and HCC.', {'nlc': 'hcv', 'nhep': 1, 'fibb': 'bridge'})],
        [('Acute hepatitis', 'often silent; jaundice in some (adults with HBV more than children).', 'hepat'),
         ('Chronic infection', 'usually silent until cirrhosis or HCC.', 'hepat'),
         ('Extrahepatic disease', 'HBV: polyarteritis nodosa, membranous GN; HCV: cryoglobulinemia, MPGN, porphyria cutanea tarda.', 'sinus'),
         ('HCC', 'HBV can cause HCC without cirrhosis.', 'triad')],
        [('HBsAg', 'up', 'Infection; >6 months = chronic.', 'hepat'),
         ('Anti-HBc IgM', 'up', 'Acute HBV (or a severe flare).', 'hepat'),
         ('HBV DNA', 'up', 'With ALT and fibrosis stage, decides treatment.', 'hepat'),
         ('HCV RNA', 'up', 'Antibody shows exposure; RNA shows active infection.', 'hepat')],
        [('Elastography', 'Stage fibrosis non-invasively.', 'vcte'),
         ('HCC surveillance', 'Ultrasound ± AFP every 6 months in cirrhosis and high-risk HBV carriers; a nodule needs CT/MRI (arterial enhancement + washout).', 'ct-hcc-a')],
        'Cirrhosis, decompensation and HCC; HBV reactivation with immunosuppression.',
        [('Entecavir / tenofovir', 'Nucleos(t)ide analogs block reverse transcription; suppress HBV but rarely clear cccDNA (HBsAg loss ~1%/yr).', {'nlc': 'hbv', 'nlcs': 3, 'nhep': 0}),
         ('Peg-interferon / bulevirtide', 'Interferon gives finite immune therapy; bulevirtide blocks NTCP entry for HDV.', {'nlc': 'hbv', 'nlcs': 1, 'nhep': 0}),
         ('HCV DAAs', 'Sofosbuvir/velpatasvir 12 wk or glecaprevir/pibrentasvir 8 wk → SVR >95% = cure.', {'nlc': 'hcv', 'nlcs': 0, 'nhep': 0, 'fibb': 0}),
         ('Prevention', 'HBV vaccine; HBIG + vaccine at birth; screen HBsAg/anti-HBc before immunosuppression.', {'nlc': 'hbv', 'nlcs': 0, 'nhep': 0, 'fibb': 0})])))
    # 7 ---------------------------------------------------------------- DILI
    out.append(('wilson', build({
        'id': 'dili', 'title': 'Drug-induced liver injury', 'grp': 'Liver & portal circulation',
        'obj': ['Separate intrinsic from idiosyncratic DILI.',
                'Classify the pattern with the R ratio.',
                'Recognize Hy’s law and when to refer.'],
        'board': {'pearl': 'Amoxicillin-clavulanate is the most common cause of idiosyncratic DILI — often cholestatic, and it can start after the course ends.',
                  'mech': 'R = (ALT/ULN) ÷ (ALP/ULN): ≥5 hepatocellular, ≤2 cholestatic, in between mixed.',
                  'rel': 'Hy’s law (hepatocellular injury + jaundice) predicts ~10% death or transplant.'},
        'adv': ['Checkpoint-inhibitor hepatitis: hold the drug; steroids for grade ≥2–3; mycophenolate if refractory (avoid infliximab).',
                'Herbal and dietary supplements cause ~20% of US DILI (green tea extract, anabolic steroids, turmeric).',
                'Do not rechallenge after severe hepatocellular DILI.'],
        'links': [['Clinical topic: DILI', 'index.html#topic-dili'], ['Clinical topic: drugs in liver disease', 'index.html#topic-livdrug'], ['Visual module: acute liver failure', '#vp-alf']]},
        M['wilson'], {'ndili': 'hep', 'nec': 'zone'},
        [('<b>Intrinsic</b> (dose-dependent, predictable): acetaminophen → CYP2E1 → NAPQI; glutathione depletion → zone 3 necrosis.', {'apap': 'od', 'gsh': 'low', 'zones': 0}),
         ('<b>Idiosyncratic</b> (rare, not dose-related, latency days–months): HLA-linked immune attack or mitochondrial injury.', {'apap': 0, 'ndili': 'idio'})],
        [('<b>Hepatocellular</b> (R ≥5): necrosis, ALT ↑↑.', {'ndili': 'hep', 'nec': 'zone'}),
         ('<b>Cholestatic</b> (R ≤2): bile salt export pump inhibition or duct injury → bile plugs, ALP ↑.', {'ndili': 'chol', 'chol': 1}),
         ('<b>Mixed</b> (R 2–5).', {'ndili': 'mix', 'chol': 1, 'nec': 'zone'}),
         ('<b>Hy’s law</b>: hepatocellular injury + bilirubin >2× ULN → ~10% die or need transplant.', {'ndili': 'hep', 'nec': 'massive'})],
        [('Asymptomatic enzyme rise to ALF', 'fatigue, nausea, RUQ pain, jaundice.', 'hepat'),
         ('Cholestasis', 'jaundice and itch; can persist for months.', 'canal'),
         ('Hypersensitivity', 'rash, fever, eosinophilia (DRESS).', 'sinus')],
        [('ALT', 'up', 'Use the first abnormal values to calculate R.', 'hepat'),
         ('ALP', 'up', 'Dominant in cholestatic DILI.', 'canal'),
         ('Bilirubin', 'up', 'Plus ALT >3× ULN = Hy’s law.', 'canal'),
         ('INR', 'up', 'With encephalopathy = acute liver failure.', 'hepat')],
        [('Ultrasound with Doppler', 'Exclude obstruction and vascular causes — DILI is a diagnosis of exclusion.', 'us-dili'),
         ('Rumack–Matthew nomogram', 'Single acute acetaminophen ingestion with a known time.', 'apap-nomo')],
        'Most recover once the drug stops; Hy’s law cases ~10% mortality; chronic DILI in ~10–20%.',
        [('Stop the suspect drug', 'Dechallenge; assess causality (RUCAM, LiverTox).', {'ndili': 'hep', 'nec': 0}),
         ('N-acetylcysteine', 'Restores glutathione in acetaminophen overdose (best within 8–10 h, still useful later).', {'apap': 'od', 'gsh': 'nac', 'ndili': 0, 'nec': 0}),
         ('Targeted therapy', 'Steroids for immune-mediated DILI; cholestyramine washout for leflunomide; L-carnitine for valproate.', {'ndili': 'mix', 'nec': 0, 'chol': 0}),
         ('Acute liver failure', 'Transfer early to a transplant center.', {'ndili': 'hep', 'nec': 'massive'})])))
    # 8 ---------------------------------------------------------------- A1AT
    out.append(('wilson', build({
        'id': 'a1at', 'title': 'Alpha-1 antitrypsin deficiency', 'grp': 'Liver & portal circulation',
        'obj': ['Explain the gain-of-function liver injury and loss-of-function lung disease.',
                'Interpret AAT level, phenotype and biopsy findings.',
                'Know which therapies help the lung versus the liver.'],
        'board': {'pearl': 'PAS-positive, diastase-resistant periportal globules = alpha-1 antitrypsin deficiency.',
                  'mech': 'Liver disease = toxic gain (Z-protein polymers retained in the ER); lung disease = loss of function (unopposed elastase).',
                  'rel': 'Augmentation therapy helps the lungs, not the liver; transplant cures the liver disease and normalizes AAT levels.'},
        'adv': ['PiMZ heterozygotes have more fibrosis with MASLD or alcohol.',
                'AAT is an acute-phase reactant — inflammation can mask deficiency; phenotype or genotype confirms.',
                'Fazirsiran (GalNAc siRNA) lowered liver Z-AAT and globule burden in phase 2.'],
        'links': [['Clinical topic: other liver diseases', 'index.html#topic-ohep'], ['Clinical topic: liver transplant', 'index.html#topic-lt']]},
        M['wilson'], {'na1at': 2, 'fibb': 'bridge'},
        [('<b>SERPINA1 PiZ mutation</b> (Glu342Lys), codominant; PiZZ in ~1 in 2,000–3,500 people of European ancestry.', {'na1at': 1}),
         ('<b>Z-AAT misfolds and polymerizes</b> in the hepatocyte ER → PAS-D-positive globules, mostly periportal.', {'na1at': 1})],
        [('<b>Retained polymers</b> → ER stress, failed autophagy, apoptosis → fibrosis, cirrhosis, HCC.', {'na1at': 2, 'fibb': 'bridge'}),
         ('<b>Low serum AAT</b> → unopposed neutrophil elastase → lower-lobe panacinar emphysema (smoking accelerates it).', {'na1at': 2, 'fibb': 'bridge'}),
         ('<b>Null alleles</b> make no protein → lung disease but no liver disease (nothing to polymerize).', {'na1at': 0, 'fibb': 0})],
        [('Neonatal cholestasis', 'prolonged jaundice; a leading genetic reason for pediatric liver transplant.', 'hepat'),
         ('Adult liver disease', 'raised enzymes, cirrhosis, HCC.', 'hepat'),
         ('Early emphysema', 'under 45, lower lobes, often with smoking.', 'sinus'),
         ('Other', 'panniculitis, ANCA vasculitis.', 'sinus')],
        [('Serum AAT', 'down', 'Below ~11 µM (~57 mg/dL) raises lung risk.', 'sinus'),
         ('ALT / GGT', 'up', 'Hepatocyte injury.', 'hepat'),
         ('Bilirubin (infants)', 'up', 'Neonatal cholestasis.', 'canal')],
        [('Liver biopsy (PAS-D)', 'Magenta globules that resist diastase, periportal.', 'bx-a1at'),
         ('Elastography', 'Fibrosis staging in PiZZ adults.', 'vcte'),
         ('CT chest', 'Lower-lobe panacinar emphysema.', 'ct-emph')],
        'Significant fibrosis in about a third of PiZZ adults; emphysema; HCC.',
        [('Protect the liver', 'No approved liver drug yet: avoid alcohol and obesity, vaccinate, monitor fibrosis and HCC.', {'na1at': 2, 'fibb': 'bridge'}),
         ('IV AAT augmentation', 'For emphysema; does nothing for the liver (problem is retention).', {'na1at': 2, 'fibb': 'bridge'}),
         ('Investigational siRNA', 'Fazirsiran silences Z-AAT production → fewer globules.', {'na1at': 1, 'fibb': 'bridge'}),
         ('Liver transplant', 'For decompensation; donor liver makes normal M protein — curative.', {'na1at': 0, 'fibb': 0})])))
    return out


GROUP_TOPIC = {'Motility & pelvic floor': 'topic-vp-pelvic', 'Stomach': 'topic-vp-eso', 'GI tumors': 'topic-vp-tumor',
               'GI bleeding': 'topic-vp-gib', 'Biliary & pancreas': 'topic-vp-bili', 'Liver & portal circulation': 'topic-vp-liver'}
AFTER = {'anorect': 'finc', 'correa': 'pud', 'ecanc': 'net', 'angio': 'lgib', 'aipigg4': 'cpanc', 'hbvhcv': 'wilson', 'dili': 'hbvhcv', 'a1at': 'dili'}


def main():
    h = open(PATH, encoding='utf-8').read()
    if MARK in h:
        print('already added'); return
    m = re.search(r'(<script type="application/json" id="vp-data">)(.*?)(</script>)', h, re.S)
    data = json.loads(m.group(2))
    M = {x['id']: x for x in data['modules']}
    new = [mod for _, mod in modules(M)]
    for mod in new:
        ids = [x['id'] for x in data['modules']]
        data['modules'].insert(ids.index(AFTER[mod['id']]) + 1, mod)
        M[mod['id']] = mod
    js = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    h = h[:m.start(2)] + js + h[m.end(2):]
    # overlay JS before the scene registry
    i = h.index('const SC=Object.assign')
    h = h[:i] + open(JS, encoding='utf-8').read() + '\n' + h[i:]
    for mod in new:
        a, mid = AFTER[mod['id']], mod['id']
        # static section after the anchor module's section
        s = h.index(f'id="vp-{a}"'); e = h.index('</section>', s) + len('</section>')
        h = h[:e] + static_html(mod) + h[e:]
        # launch row link
        pat = f'<a href="#vp-{a}" data-go="{a}:0">'
        s = h.index(pat); e = h.index('</a>', s) + 4
        h = h[:e] + f'<a href="#vp-{mid}" data-go="{mid}:0">{html.escape(mod["title"])}</a>' + h[e:]
        # nav subnav link (no data-go)
        pat = f'<a href="#vp-{a}">'
        s = h.index(pat); e = h.index('</a>', s) + 4
        h = h[:e] + f'<a href="#vp-{mid}">{html.escape(mod["title"])}</a>' + h[e:]
        # topic count
        t = GROUP_TOPIC[mod['grp']]
        s = h.index(f'aria-controls="body-{t}"')
        cm = re.compile(r'topic-count">(\d+) modules').search(h, s)
        h = h[:cm.start(1)] + str(int(cm.group(1)) + 1) + h[cm.end(1):]
    open(PATH, 'w', encoding='utf-8').write(h)
    print('added', [x['id'] for x in new])


if __name__ == '__main__':
    main()
