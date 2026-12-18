"""Expand the Dysphagia & EoE topic: history clues, test choice, strictures and dilation,
special situations and EoE treatment detail. Idempotent (sections that exist are skipped)."""
import re
from topiclib import INDEX, table, cards, callout, p, add_section

T = 'dys'

# 1. History clues and red flags -------------------------------------------------------
hx = (
    p('The history localizes the problem in most patients. Ask four questions: <b>where</b> does food stick (neck vs chest), '
      '<b>what</b> sticks (solids, liquids or both), <b>how</b> it has changed (intermittent vs progressive) and <b>what else</b> '
      'is present (heartburn, weight loss, pain on swallowing, regurgitation, atopy, neurologic signs).')
    + table(['Clue in the history', 'Think of', 'Next step'], [
        ['Trouble starting the swallow; cough or choke within a second; nasal regurgitation; wet voice', 'Oropharyngeal dysphagia: stroke, Parkinson disease, ALS, myasthenia, head and neck cancer or radiation', 'Swallow study with speech pathology'],
        ['Regurgitation of undigested food hours later, halitosis, gurgling in the neck', 'Zenker diverticulum', 'Barium swallow; see <a href="#hh-zenker">Zenker</a>'],
        ['!Solids, then liquids, getting worse over weeks to months; weight loss; older age, smoking, alcohol', 'Esophageal cancer or malignant stricture', 'Prompt EGD with biopsy'],
        ['Long-standing heartburn, now slowly progressive solid-food dysphagia', 'Peptic stricture (or adenocarcinoma)', 'EGD, biopsy, dilate, long-term PPI'],
        ['Intermittent, non-progressive solid-food dysphagia; food impaction; atopy', 'Eosinophilic esophagitis; Schatzki ring', 'EGD with ≥ 6 biopsies from two levels'],
        ['Solids <i>and</i> liquids from the start; regurgitation; weight loss; chest pain', 'Achalasia', 'HRM, timed barium esophagram; see <a href="#topic-achal">achalasia</a>'],
        ['Intermittent chest pain with dysphagia', 'Spastic disorders (distal esophageal spasm, hypercontractile esophagus)', 'HRM'],
        ['Raynaud phenomenon, sclerodactyly, severe heartburn', 'Systemic sclerosis: absent contractility and severe reflux', 'HRM; see <a href="#topic-sys">systemic disease</a>'],
        ['Chronic opioid use', 'Opioid-induced esophageal dysfunction (outflow obstruction, spasm)', 'Repeat HRM off opioids if possible'],
        ['Pain on swallowing (odynophagia)', 'Pill injury, infection (Candida, HSV, CMV), radiation, caustic injury', 'EGD; see <a href="#topic-esoph">esophagitis</a>'],
        ['Lump in the throat between meals, eased by eating, no true dysphagia', 'Globus (functional)', 'Exclude red flags; reassure'],
        ['Iron deficiency with a proximal web', 'Plummer-Vinson (Paterson-Kelly) syndrome', 'Dilate the web; replace iron'],
        ['Prior chest or neck radiation or surgery; neck mass; vascular anomaly', 'Extrinsic compression or post-treatment stricture', 'CT neck and chest; barium study'],
    ])
    + cards([
        ('Red flags: urgent EGD', [
            'Progressive dysphagia, or weight loss',
            'GI bleeding or iron deficiency anemia',
            'Odynophagia, or persistent vomiting',
            'Food impaction or inability to swallow saliva (urgent; see the work-up above)',
            'Palpable neck mass or lymph nodes, hoarseness',
            'Recurrent aspiration pneumonia',
        ]),
        ('Medicines to review', [
            '<b>Pill injury</b>: doxycycline and tetracyclines, bisphosphonates, potassium chloride, NSAIDs, iron, quinidine; take with a full glass of water and stay upright for 30 minutes',
            '<b>Motility and outflow</b>: opioids',
            '<b>Dry mouth</b>: anticholinergics, antihistamines, tricyclics',
            '<b>Oropharyngeal</b>: sedatives and antipsychotics (extrapyramidal effects)',
            '<b>Infection risk</b>: inhaled or systemic steroids, immunosuppressants',
        ]),
    ])
    + callout('<b>EAT-10:</b> a 10-item, self-completed swallowing questionnaire (each item 0–4, total 0–40). A score of <b>3 or more</b> is abnormal; it documents severity and tracks response to treatment (Belafsky 2008).', 'info')
)

# 2. Choosing the test -----------------------------------------------------------------
tests = (
    table(['Test', 'Best for', 'Practical points'], [
        ['!EGD with biopsies', 'First test for esophageal dysphagia: rings, strictures, EoE, cancer, esophagitis', 'Take ≥ 6 biopsies from the proximal and distal esophagus even if the mucosa looks normal; treat at the same time (dilation, food removal)'],
        ['Barium esophagram (with a 13-mm tablet)', 'Subtle rings and narrowing, long or complex strictures, post-surgical anatomy, Zenker diverticulum', 'A map before dilating a complex stricture; the tablet unmasks mild narrowing'],
        ['Timed barium esophagram', 'Esophageal emptying in achalasia', 'Barium column height at 1, 2 and 5 minutes; also used to judge response to treatment'],
        ['High-resolution manometry (HRM)', 'Dysphagia with a normal EGD and biopsies; before antireflux surgery or POEM', 'Reported with the Chicago Classification v4.0 (below)'],
        ['Functional lumen imaging probe (FLIP)', 'EGJ opening during sedated EGD', 'Supports an achalasia or outflow-obstruction diagnosis when HRM is inconclusive; also measures narrowing in EoE'],
        ['Video fluoroscopic swallow study or FEES', 'Oropharyngeal dysphagia and aspiration', 'Done with speech pathology; guides diet texture and swallow strategies'],
        ['CT neck and chest', 'Extrinsic compression, vascular anomaly, cancer staging', 'Not a first-line test for dysphagia'],
        ['pH-impedance monitoring', 'Reflux-related dysphagia when EGD is not diagnostic', 'Before antireflux surgery; see <a href="#topic-gerd">GERD</a>'],
    ])
    + cards([
        ('Chicago Classification v4.0 (HRM)', [
            'Standard protocol in supine <b>and</b> upright positions, with provocative tests (multiple rapid swallows, rapid drink challenge, solid swallows)',
            '<b>Disorders of EGJ outflow</b>: achalasia types I, II, III; EGJ outflow obstruction',
            '<b>Disorders of peristalsis</b>: absent contractility, distal esophageal spasm, hypercontractile esophagus, ineffective esophageal motility',
            'Stricter criteria for ineffective motility and a refined definition of EGJ outflow obstruction',
            'A diagnosis is <b>conclusive</b> or <b>inconclusive</b>; inconclusive findings need symptoms plus supportive testing (barium with tablet or FLIP) before acting on them',
        ]),
        ('Before ordering manometry', [
            'Exclude a mechanical cause with EGD and biopsies first',
            '<b>Opioids</b> taken within 24 hours of HRM were linked to more EGJ outflow obstruction (27% vs 7%) and higher relaxation pressures (Ratuapli 2015): study off opioids when safe',
            'Stop drugs that alter motility if possible (calcium-channel blockers, nitrates, anticholinergics) or note them on the request',
            'Do not treat isolated EGJ outflow obstruction invasively without supportive testing and matching symptoms',
        ]),
    ])
)

# 3. Rings, webs, strictures and dilation ---------------------------------------------
strict = (
    cards([
        ('Schatzki ring', [
            'Thin ring at the squamocolumnar junction above a hiatal hernia',
            'Intermittent solid-food dysphagia or impaction ("steakhouse" syndrome)',
            'Single large-diameter bougie or balloon dilation to disrupt the ring',
            'PPI after dilation; rings can recur and need repeat dilation',
            'Biopsy for EoE if there are other rings or furrows',
        ]),
        ('Webs', [
            'Thin, eccentric membranes, usually in the proximal esophagus',
            'Plummer-Vinson syndrome: web plus iron deficiency anemia; treat the iron deficiency',
            'Gentle dilation (or the endoscope alone) usually disrupts the web',
        ]),
        ('Peptic stricture', [
            'Smooth, short, distal narrowing after long-standing reflux',
            'Biopsy to exclude cancer and EoE',
            'Dilate, then <b>long-term PPI</b> to reduce recurrence',
            'Reassess reflux control if the stricture keeps coming back',
        ]),
    ], 'grid3')
    + table(['Feature', 'Simple stricture', 'Complex stricture'], [
        ['Length', 'Short (&lt; 2 cm)', 'Long (≥ 2 cm)'],
        ['Shape', 'Symmetric, straight', 'Angulated, irregular'],
        ['Diameter', 'Endoscope passes', 'Endoscope does not pass'],
        ['Typical causes', 'Schatzki ring, web, peptic stricture', 'Caustic, radiation, anastomotic, post-ablation or post-resection (EMR/ESD), EoE narrow-caliber esophagus'],
        ['Approach', 'Bougie or balloon at endoscopy', 'Barium map first; wire or fluoroscopic guidance; more sessions'],
    ])
    + cards([
        ('Doing the dilation', [
            '<b>Bougie</b> (wire-guided polyvinyl, e.g. Savary-Gilliard) or <b>through-the-scope balloon</b>: both work; choose by stricture type and experience',
            'Increase gradually; the traditional "rule of three" limits progression to about three 1-mm steps per session once resistance is felt',
            'Aim for a diameter that relieves symptoms (often 15–18 mm); complex strictures need several sessions',
            'Dilation is a <b>high bleeding-risk</b> procedure: plan antithrombotics (see <a href="#endo-at">endoscopy logistics</a>)',
        ]),
        ('Refractory or recurrent stricture', [
            '<b>Kochman definition</b>: refractory = cannot reach 14 mm in 5 sessions at 2-week intervals; recurrent = cannot keep 14 mm for 4 weeks once reached',
            'Look again for active cause: reflux, EoE, cancer, ongoing pill injury',
            'Options: intralesional steroid injection, incisional therapy (anastomotic strictures), temporary stent, self-dilation',
            '<b>Stents</b>: ESGE recommends <b>against</b> stents as first-line treatment of benign strictures, but suggests a temporary stent for refractory ones, preferring a fully covered metal stent',
        ]),
    ])
    + callout('<b>After dilation:</b> new chest pain, fever, tachycardia, crepitus or pain on swallowing suggests <b>perforation</b>. Get a CT with oral contrast and surgical input; see <a href="#abd-esoperf">esophageal perforation</a>.', 'danger')
)

# 4. Special situations ----------------------------------------------------------------
special = (
    cards([
        ('Malignant dysphagia', [
            'ESGE recommends partly or fully covered <b>self-expanding metal stents</b> for palliation (strong, high-quality evidence)',
            '<b>Brachytherapy</b> is an alternative, alone or with a stent, when life expectancy is longer',
            'Stents are <b>not</b> recommended as a bridge to surgery or before preoperative chemoradiotherapy; use a feeding tube instead',
            'Staging and treatment: see <a href="#onc-esoph">esophageal cancer</a>',
        ]),
        ('Opioid-induced esophageal dysfunction', [
            'Opioids can mimic achalasia type III or EGJ outflow obstruction on HRM',
            'Repeat testing off opioids (at least 24 hours) where safe before POEM, myotomy or dilation',
            'Taper opioids where possible; symptoms may improve',
        ]),
        ('Globus', [
            'Rome IV functional esophageal disorder: a persistent lump or tightness in the throat, without true dysphagia or odynophagia',
            'Typically between meals and eased by eating',
            'Rule out red flags (pain, hoarseness, weight loss, true dysphagia, neck mass); ENT examination when present',
            'Reassurance first; treat reflux if present; neuromodulators for persistent symptoms',
        ]),
        ('After fundoplication or bariatric surgery', [
            'Early dysphagia after antireflux surgery is common and usually settles over weeks',
            'Persistent or new dysphagia: tight or slipped wrap, herniation, or a missed motility disorder',
            'Work-up: barium esophagram, EGD, HRM; dilation or revision',
            'After gastric bypass or sleeve: anastomotic stricture; see <a href="#topic-bari">bariatric complications</a>',
        ]),
        ('Extrinsic compression', [
            'Aberrant right subclavian artery (dysphagia lusoria), aortic aneurysm, enlarged left atrium',
            'Mediastinal nodes or tumor, goiter, cervical osteophytes (DISH)',
            'Suspect when EGD shows pulsatile or smooth extrinsic narrowing; CT confirms',
        ]),
        ('Neurologic disease and older adults', [
            'Screen for aspiration: cough with drinking, wet voice, recurrent chest infections, weight loss',
            'Speech pathology assessment; texture-modified diet and swallow strategies (e.g. chin tuck)',
            'Review sedating and anticholinergic drugs; good oral care reduces aspiration pneumonia',
            'Feeding tubes need a goals-of-care discussion; see <a href="#topic-nut">nutrition</a>',
        ]),
    ], 'grid3')
)

# 5. EoE treatment detail --------------------------------------------------------------
eoetx = (
    table(['Treatment', 'Regimen in trials', 'Key results and points'], [
        ['Proton pump inhibitor', 'Twice-daily PPI for 8–12 weeks', 'Cheap, first choice for many adults; check response with biopsies'],
        ['Budesonide orodispersible tablet', '1 mg twice daily (6 weeks, extended to 12)', 'Complete remission 58% vs 0% at 6 weeks; 85% in remission by 12 weeks; mild oral candidiasis 5% (Lucendo 2019)'],
        ['Budesonide oral suspension', '2 mg twice daily for 12 weeks (ages 11–55)', 'Histologic response 53% vs 1%; symptom response 53% vs 39% (Hirano 2022)'],
        ['Swallowed fluticasone', 'Puffed into the mouth from an inhaler and swallowed', 'Off-label; nothing to eat or drink for 30 minutes after'],
        ['Dupilumab', '300 mg subcutaneously <b>weekly</b> (age ≥ 12)', 'Histologic remission 60% vs 5%; weekly dosing improved dysphagia scores, every-2-week dosing did not (Dellon 2022)'],
        ['Dietary elimination', 'Milk-only (1-food), 2-food or 6-food elimination, then reintroduction', 'Avoids drugs; needs dietitian support and repeat endoscopies to find the trigger'],
        ['Dilation', 'Bougie or balloon for strictures or narrow-caliber esophagus', 'Relieves dysphagia but does not treat inflammation; combine with anti-inflammatory therapy'],
    ])
    + cards([
        ('Judge severity (I-SEE)', [
            'The Index of Severity for EoE combines symptoms and complications with inflammatory and fibrostenotic features at endoscopy and histology',
            'Points: <b>0–6 mild</b>, <b>7–14 moderate</b>, <b>≥ 15 severe</b> (Dellon 2022 consensus)',
            'Fibrostenotic disease (strictures, narrow caliber, food impactions) favors dilation plus anti-inflammatory therapy',
        ]),
        ('Follow-up', [
            'Repeat EGD with biopsies 8–12 weeks after starting or changing treatment; symptoms alone do not reflect inflammation',
            'Trials define deep histologic remission as ≤ 6 eosinophils/hpf; &lt; 15/hpf is the usual response threshold',
            'EoE is chronic: continue effective maintenance therapy; stopping usually leads to relapse',
            'Monitor for strictures and food impaction; co-manage atopy with allergy',
        ]),
        ('Practical tips', [
            'Topical steroids: no food or drink for 30 minutes afterwards; watch for oral or esophageal candidiasis',
            'Dupilumab may also help coexisting asthma or atopic dermatitis',
            'Children: feeding therapy is an adjunct when feeding dysfunction is present (ACG 2025)',
            'Food impaction at presentation: biopsy at the index EGD when safe',
        ]),
    ], 'grid3')
)

add_section(T, 'dys-eoe', 'dys-hx', 'History', 'History clues and red flags', hx)
add_section(T, 'dys-eoe', 'dys-tests', 'Testing', 'Choosing the right test', tests)
add_section(T, 'dys-eoe', 'dys-strict', 'Structural causes', 'Rings, webs, strictures and dilation', strict)
add_section(T, 'dys-eoe', 'dys-special', 'Special situations', 'Malignant, drug-related, functional and post-surgical dysphagia', special)
add_section(T, 'dys-egid', 'dys-eoetx', 'EoE in practice', 'EoE treatment choices, severity and follow-up', eoetx)

# Sources, hero text, summary ----------------------------------------------------------
s = open(INDEX).read()
SRC = [
    ('ASGE Standards of Practice Committee, Pasha SF, et al. The role of endoscopy in the evaluation and management of dysphagia. Gastrointest Endosc 2014;79:191-201', '10.1016/j.gie.2013.07.042'),
    ('Yadlapati R, Kahrilas PJ, et al. Esophageal motility disorders on high-resolution manometry: Chicago classification version 4.0. Neurogastroenterol Motil 2021;33:e14058', '10.1111/nmo.14058'),
    ('Spaander MCW, et al. Esophageal stenting for benign and malignant disease: ESGE Guideline - Update 2021. Endoscopy 2021;53:751-762', '10.1055/a-1475-0063'),
    ('Aziz Q, Fass R, et al. Functional esophageal disorders (Rome IV). Gastroenterology 2016', '10.1053/j.gastro.2016.02.012'),
    ('Ratuapli SK, Crowell MD, et al. Opioid-induced esophageal dysfunction (OIED) in patients on chronic opioids. Am J Gastroenterol 2015;110:979-84', '10.1038/ajg.2015.154'),
    ('Belafsky PC, et al. Validity and reliability of the Eating Assessment Tool (EAT-10). Ann Otol Rhinol Laryngol 2008;117:919-24', '10.1177/000348940811701210'),
    ('Dellon ES, et al. A clinical severity index for eosinophilic esophagitis (I-SEE). Gastroenterology 2022;163:59-76', '10.1053/j.gastro.2022.03.025'),
    ('Lucendo AJ, et al. Budesonide orodispersible tablets as induction therapy for eosinophilic esophagitis. Gastroenterology 2019;157:74-86', '10.1053/j.gastro.2019.03.025'),
    ('Hirano I, et al. Budesonide oral suspension improves outcomes in eosinophilic esophagitis: phase 3 trial. Clin Gastroenterol Hepatol 2022;20:525-534', '10.1016/j.cgh.2021.04.022'),
    ('Dellon ES, et al. Dupilumab in adults and adolescents with eosinophilic esophagitis. N Engl J Med 2022;387:2317-2330', '10.1056/NEJMoa2205982'),
]
m = re.search(r'(<section class="section searchable" id="dys-sources">.*?)(</ol></div></section>)', s, re.S)
block = m.group(1)
add = ''.join('<li><a href="https://doi.org/%s" rel="noopener" target="_blank">%s</a></li>\n' % (d, t) for t, d in SRC if d not in block)
s = s[:m.end(1)] + add + s[m.end(1):]
old_intro = 'Point-of-care reference for the dysphagia work-up (oropharyngeal vs esophageal, mechanical vs motility), food impaction, and eosinophilic esophagitis diagnosis and treatment.'
new_intro = ('Point-of-care reference for the dysphagia work-up: history clues and red flags, oropharyngeal vs esophageal and mechanical vs motility, '
             'choosing between EGD, barium, manometry (Chicago v4.0) and FLIP, rings, webs and strictures with dilation, malignant, opioid-related, functional and post-surgical dysphagia, '
             'food impaction, and eosinophilic esophagitis diagnosis, treatment, severity and follow-up.')
s = s.replace(old_intro, new_intro, 1)
s = s.replace('<span class="chip">ASGE foreign body 2011</span>', '<span class="chip">ASGE foreign body 2011</span><span class="chip">ASGE dysphagia 2014</span><span class="chip">Chicago v4.0</span><span class="chip">ESGE stents 2021</span>', 1)
s = s.replace('<span class="topic-sum">Oropharyngeal vs esophageal, food impaction, EoE diagnosis and treatment; eosinophilic gastritis, enteritis and colitis</span>',
              '<span class="topic-sum">History clues, test choice (EGD, barium, HRM, FLIP), strictures and dilation, special situations, food impaction, EoE diagnosis, treatment and follow-up; eosinophilic gastritis, enteritis and colitis</span>', 1)
open(INDEX, 'w').write(s)
print('sources added:', add.count('<li>'))
