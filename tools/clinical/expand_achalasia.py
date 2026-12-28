"""Expand the Achalasia & esophageal motility topic: clinical picture and Eckardt score,
Chicago Classification v4.0 criteria, the randomized trials, follow-up after treatment and
special situations. Numbers are taken from the cited abstracts (and the CCv4.0 full text).
Idempotent (sections that exist are skipped)."""
import re
from topiclib import INDEX, table, cards, callout, p, add_section

T = 'achal'

# 1. Clinical picture ------------------------------------------------------------------
hx = (
    p('Achalasia most often presents with <b>dysphagia to solids and liquids</b>, <b>regurgitation</b> and occasional '
      '<b>chest pain</b>, with or without weight loss (ACG 2020). Diagnosis is often delayed because regurgitation and '
      'chest discomfort are taken for reflux.')
    + table(['Clue', 'Think of', 'Next step'], [
        ['!Dysphagia to solids <i>and</i> liquids from the start; regurgitation of undigested food; weight loss', 'Achalasia', 'EGD, then high-resolution manometry (HRM) and timed barium esophagram'],
        ['"Heartburn" or regurgitation that does not respond to a PPI; no acid taste; food in the regurgitant', 'Achalasia mistaken for GERD', 'HRM before any antireflux surgery; see <a href="#topic-gerd">GERD</a>'],
        ['Night-time cough, choking when lying down, aspiration pneumonia', 'Retained food and fluid in a dilated esophagus', 'Upright sleeping and liquid diet until treated'],
        ['Chest pain with dysphagia, younger patient', 'Type III (spastic) achalasia or distal esophageal spasm', 'HRM (Chicago v4.0, below)'],
        ['!Older age, short history, rapid weight loss', 'Pseudoachalasia: cancer at the cardia or infiltrating the EGJ', 'Careful retroflexed EGD with biopsy; EUS or CT'],
        ['Chronic opioid use', 'Opioid-induced esophageal dysfunction (can look like type III achalasia or EGJ outflow obstruction)', 'Repeat HRM off opioids if possible; see <a href="#dys-special">dysphagia</a>'],
        ['Grew up in rural Latin America; megacolon or cardiomyopathy', 'Chagas disease', 'Trypanosoma cruzi serology'],
    ])
    + cards([
        ('Eckardt score', [
            'Adds four symptoms: <b>weight loss, dysphagia, retrosternal pain and regurgitation</b>',
            'Total <b>0–12</b>; higher means worse symptoms',
            'An Eckardt score of <b>3 or less</b> defined treatment success in the major trials (Boeckxstaens 2011, Werner 2019, Ponds 2019)',
            'Use it at baseline and after treatment to judge response',
        ]),
        ('Clues on tests', [
            '<b>EGD</b>: retained saliva or food, and puckering of the gastroesophageal junction (ACG 2020)',
            '<b>Barium esophagram</b>: dilated esophagus with a "bird beak" at the EGJ (ACG 2020)',
            'A normal-looking EGD does not exclude early achalasia: if dysphagia persists, do HRM',
            'Manometry figure: <a href="physiology.html#pf-hrm">HRM, normal vs achalasia</a>',
        ]),
    ])
)

# 2. Chicago Classification v4.0 ------------------------------------------------------
cc = (
    p('Achalasia needs an abnormal median integrated relaxation pressure (<b>IRP</b>) with <b>100% absent peristalsis</b> '
      '(every swallow failed or premature). Peristalsis that is still present points to another diagnosis. Criteria below are from the Chicago Classification v4.0 (Yadlapati 2021).')
    + table(['Diagnosis', 'HRM criteria (CCv4.0)', 'Clinical notes'], [
        ['!Type I achalasia', 'Abnormal median IRP and 100% failed peristalsis', 'Classic achalasia; responds to dilation, Heller or POEM'],
        ['!Type II achalasia', 'Abnormal median IRP, 100% failed peristalsis and panesophageal pressurization in ≥ 20% of swallows', 'Best response to any treatment (Pandolfino 2008, Rohof 2013)'],
        ['!Type III achalasia', 'Abnormal median IRP and premature (spastic) contractions in ≥ 20% of swallows, with no peristalsis', 'Least responsive to pneumatic dilation; a long myotomy (POEM) is favored'],
        ['EGJ outflow obstruction', 'Abnormal median IRP supine <i>and</i> upright, elevated intrabolus pressure in ≥ 20% of supine swallows, not meeting achalasia criteria', 'Clinically relevant only with symptoms plus a supportive test (timed barium with tablet, or FLIP); look for opioids, hernia, stricture or infiltration'],
        ['Absent contractility', 'Normal median IRP and 100% failed peristalsis', 'Systemic sclerosis; a borderline IRP may be type I achalasia, so get supportive testing'],
        ['Distal esophageal spasm', 'Normal median IRP and premature contractions in ≥ 20% of swallows', 'Needs dysphagia or chest pain to be clinically relevant'],
        ['Hypercontractile esophagus', 'Normal median IRP and hypercontractile swallows (DCI &gt; 8,000 mmHg·s·cm) in ≥ 20%', 'Exclude obstruction at the EGJ first'],
        ['Ineffective esophageal motility', 'Normal median IRP with &gt; 70% ineffective swallows or ≥ 50% failed peristalsis', 'Usually linked to reflux'],
    ])
    + cards([
        ('Thresholds and terms', [
            'Upper limit of median IRP (Medtronic): <b>15 mmHg supine</b>, <b>12 mmHg upright</b>; Laborie/Diversatek supine 22 mmHg, upright 15 mmHg',
            '<b>Failed</b> swallow: DCI &lt; 100 mmHg·s·cm; <b>weak</b>: 100 to &lt; 450',
            '<b>Premature</b> contraction: distal latency &lt; 4.5 s with DCI ≥ 450',
            'Normal contraction vigor: DCI 450 to 8,000',
        ]),
        ('When the result is inconclusive', [
            'Get a timed barium esophagram (preferably with a tablet) and/or FLIP to confirm or exclude EGJ obstruction',
            'Study patients off opioids if possible',
            'Match the manometry to symptoms before treating: a number alone is not a diagnosis',
        ]),
    ])
)

# 3. The trials -------------------------------------------------------------------------
trials = (
    table(['Trial', 'Comparison', 'Main results'], [
        ['European Achalasia Trial (Boeckxstaens, NEJM 2011), 201 patients', 'Pneumatic dilation vs laparoscopic Heller myotomy (LHM) with Dor', 'Success at 2 years <b>86% vs 90%</b> (no significant difference). Perforation in 4% with dilation; mucosal tears in 12% during LHM'],
        ['Subtype analysis of the same trial (Rohof, Gastroenterology 2013), 176 patients', 'Outcome by Chicago subtype', 'Success: <b>type II 96%</b>, type I 81%, type III 66%. Type II: dilation 100% vs LHM 93%. Type III: LHM 86% vs dilation 40% (small numbers, not significant)'],
        ['POEM vs LHM + Dor (Werner, NEJM 2019), 221 patients', 'Endoscopic vs surgical myotomy', 'Success at 2 years <b>83.0% vs 81.7%</b> (POEM noninferior). Serious adverse events 2.7% vs 7.3%. Reflux esophagitis at 2 years 44% vs 29%'],
        ['Same trial at 5 years (Hugova, Lancet Gastroenterol Hepatol 2025)', 'Long-term follow-up', 'Success <b>75.0% vs 70.8%</b>. Reflux esophagitis 41% vs 31%; LA grade B–D 14% vs 7%; abnormal acid exposure 62% vs 31%'],
        ['POEM vs pneumatic dilation (Ponds, JAMA 2019), 133 treatment-naive patients', 'POEM vs 30- and 35-mm balloon dilation', 'Success at 2 years <b>92% vs 54%</b>. Reflux esophagitis 41% vs 7%. Two serious adverse events (one perforation) after dilation, none after POEM'],
    ])
    + cards([
        ('What this means', [
            'Dilation, Heller myotomy and POEM all work well for types I and II; choose by local expertise, patient preference and reflux risk',
            'Type III: if expertise is available, consider POEM as primary therapy (AGA 2017)',
            'POEM is an option comparable with Heller myotomy for any subtype where expertise exists (AGA 2017)',
            'Young age predicted a poorer result with dilation in an early cohort (Eckardt 1992)',
        ]),
        ('The reflux trade-off', [
            'POEM leaves no antireflux wrap, and reflux esophagitis is more common afterwards',
            'Before POEM, explain that indefinite PPI therapy and/or surveillance endoscopy may be needed (AGA 2017)',
            'Heller myotomy is paired with a partial fundoplication (Dor or Toupet) to limit reflux',
        ]),
    ])
)

# 4. Before and after treatment ---------------------------------------------------------
after = (
    cards([
        ('Before the procedure', [
            'EGD to exclude pseudoachalasia; baseline timed barium esophagram and Eckardt score',
            'Liquid diet beforehand: retained food raises aspiration risk at sedation, so tell the anesthesia team',
            'Discuss reflux after POEM, perforation risk with dilation, and the option of a partial fundoplication with Heller',
        ]),
        ('Judging the response', [
            'Eckardt score ≤ 3 = success',
            'Timed barium esophagram: barium column height shows how well the esophagus empties',
            'Lower LES pressure after dilation predicted a longer remission (Eckardt 1992)',
        ]),
        ('If symptoms persist or return', [
            'Recheck with EGD, timed barium and HRM: incomplete myotomy, reflux stricture, a fundoplication that is too tight, or progression',
            'Options: repeat dilation, POEM after a failed Heller, or redo surgery',
            'End-stage, massively dilated esophagus not responding to treatment: esophagectomy',
        ]),
    ], 'grid3')
    + cards([
        ('Reflux after treatment', [
            'Abnormal acid exposure after 2 years: 15% after dilation vs 23% after LHM (Boeckxstaens 2011)',
            'After POEM: esophagitis in about 4 of 10 patients at 2 and 5 years (Werner 2019, Hugova 2025)',
            'Treat with a PPI; endoscopy if symptoms persist',
        ]),
        ('Long-term risks and surveillance', [
            'Stasis causes inflammation: 40% of patients developed chronic active or ulcerating esophagitis after dilation in a 331-patient cohort (Leeuwenburgh 2006)',
            'In a Rotterdam cohort of 234 patients (median follow-up 13 years), 10% developed esophageal cancer; esophageal <i>Candida</i> infection, older age at diagnosis and male sex were linked to higher risk (Guo 2025)',
            'The best surveillance strategy is still debated; consider endoscopic follow-up in long-standing disease, persistent stasis or recurrent <i>Candida</i>',
        ]),
    ])
)

# 5. Special situations -----------------------------------------------------------------
special = cards([
    ('Pseudoachalasia', [
        'Cancer at the cardia (or infiltration of the EGJ) can reproduce achalasia on manometry',
        'Suspect it with older age, a short history and rapid weight loss',
        'Careful retroflexed EGD with biopsy; EUS or CT before treating',
    ]),
    ('Chagas disease', [
        '<i>Trypanosoma cruzi</i> destroys the myenteric neurons, giving an achalasia-like megaesophagus',
        'Look for megacolon and cardiomyopathy in people from endemic areas of Latin America',
        'Esophageal disease is managed like idiopathic achalasia',
    ]),
    ('Opioids', [
        'Opioids can produce a type III achalasia or EGJ outflow obstruction pattern on HRM',
        'Repeat manometry off opioids where possible before an irreversible myotomy (CCv4.0)',
    ]),
    ('Dilated or sigmoid esophagus', [
        'Pre-treatment dilatation predicted a poorer response to treatment (Pandolfino 2008)',
        'Myotomy can still help in expert centers; esophagectomy is reserved for failure',
    ]),
    ('Frail or older patients', [
        'Botulinum toxin is the least invasive option; the effect fades over months',
        'Dilation or POEM if fit for the procedure',
    ]),
    ('Treatment choice by subtype', [
        '<b>Type I / II</b>: dilation, Heller with partial fundoplication, or POEM',
        '<b>Type III</b>: POEM with a long myotomy covering the spastic segment',
        'Figures: <a href="anatomy.html#anat-achalasia">Heller and POEM anatomy</a>',
    ]),
], 'grid3')

add_section(T, 'ach-dx', 'ach-hx', 'Clinical picture', 'Presentation, Eckardt score and mimics', hx)
add_section(T, 'ach-tx', 'ach-cc', 'Manometry', 'Chicago Classification v4.0: achalasia subtypes and other motility disorders', cc)
add_section(T, 'ach-sources', 'ach-trials', 'Evidence', 'What the trials show: dilation, Heller myotomy and POEM', trials)
add_section(T, 'ach-sources', 'ach-after', 'Follow-up', 'Before and after treatment: response, failure, reflux and cancer risk', after)
add_section(T, 'ach-sources', 'ach-special', 'Special situations', 'Pseudoachalasia, Chagas disease, opioids and end-stage disease', special)

# Sources, hero text, summary ----------------------------------------------------------
s = open(INDEX).read()
SRC = [
    ('Yadlapati R, Kahrilas PJ, et al. Esophageal motility disorders on high-resolution manometry: Chicago classification version 4.0. Neurogastroenterol Motil 2021;33:e14058', '10.1111/nmo.14058'),
    ('Oude Nijhuis RAB, et al. European guidelines on achalasia: UEG and ESNM recommendations. United European Gastroenterol J 2020;8:13-33', '10.1177/2050640620903213'),
    ('Kahrilas PJ, Katzka D, Richter JE. Clinical practice update: the use of per-oral endoscopic myotomy in achalasia (AGA Institute). Gastroenterology 2017;153:1205-1211', '10.1053/j.gastro.2017.10.001'),
    ('Boeckxstaens GE, et al. Pneumatic dilation versus laparoscopic Heller\'s myotomy for idiopathic achalasia. N Engl J Med 2011;364:1807-16', '10.1056/NEJMoa1010502'),
    ('Rohof WO, et al. Outcomes of treatment for achalasia depend on manometric subtype. Gastroenterology 2013;144:718-25', '10.1053/j.gastro.2012.12.027'),
    ('Pandolfino JE, et al. Achalasia: a new clinically relevant classification by high-resolution manometry. Gastroenterology 2008;135:1526-33', '10.1053/j.gastro.2008.07.022'),
    ('Werner YB, et al. Endoscopic or surgical myotomy in patients with idiopathic achalasia. N Engl J Med 2019;381:2219-2229', '10.1056/NEJMoa1905380'),
    ('Hugova K, et al. POEM versus laparoscopic Heller\'s myotomy plus Dor fundoplication: 5-year follow-up of a randomised trial. Lancet Gastroenterol Hepatol 2025;10:431-441', '10.1016/S2468-1253(25)00012-3'),
    ('Ponds FA, et al. Effect of peroral endoscopic myotomy vs pneumatic dilation on symptom severity and treatment outcomes in treatment-naive achalasia. JAMA 2019;322:134-144', '10.1001/jama.2019.8859'),
    ('Eckardt VF, Aignherr C, Bernhard G. Predictors of outcome in patients with achalasia treated by pneumatic dilation. Gastroenterology 1992;103:1732-8', '10.1016/0016-5085(92)91428-7'),
    ('Leeuwenburgh I, et al. Oesophagitis is common in patients with achalasia after pneumatic dilatation. Aliment Pharmacol Ther 2006;23:1197-203', '10.1111/j.1365-2036.2006.02871.x'),
    ('Guo X, et al. Esophageal Candida infection and esophageal cancer risk in patients with achalasia. JAMA Netw Open 2025;8:e2454685', '10.1001/jamanetworkopen.2024.54685'),
]
m = re.search(r'(<section class="section searchable" id="ach-sources">.*?)(</ol></div></section>)', s, re.S)
block = m.group(1)
add = ''.join('<li><a href="https://doi.org/%s" rel="noopener" target="_blank">%s</a></li>\n' % (d, t) for t, d in SRC if d not in block)
s = s[:m.end(1)] + add + s[m.end(1):]
old_intro = 'Point-of-care reference for diagnosing achalasia (EGD, manometry, barium), Chicago Classification subtypes, choosing pneumatic dilation, Heller myotomy or POEM, and other motility disorders.'
new_intro = ('Point-of-care reference for achalasia: presentation, the Eckardt score and mimics, diagnosis with EGD, manometry and barium, '
             'Chicago Classification v4.0 criteria for achalasia subtypes and other motility disorders, the randomized trials of pneumatic dilation, Heller myotomy and POEM, '
             'follow-up after treatment (failure, reflux, cancer risk) and special situations such as pseudoachalasia, Chagas disease and opioids.')
assert old_intro in s
s = s.replace(old_intro, new_intro, 1)
s = s.replace('<span class="chip">Chicago Classification v4.0</span>', '<span class="chip">Chicago Classification v4.0</span><span class="chip">UEG/ESNM 2020</span><span class="chip">AGA POEM update 2017</span>', 1)
old_sum = '<span class="topic-sum">EGD, HRM, barium; pneumatic dilation vs Heller vs POEM by subtype</span>'
assert old_sum in s
s = s.replace(old_sum, '<span class="topic-sum">Presentation and Eckardt score, Chicago v4.0 criteria, pneumatic dilation vs Heller vs POEM by subtype and trial data, follow-up, reflux and cancer risk, pseudoachalasia and other special situations</span>', 1)
open(INDEX, 'w').write(s)
print('sources added:', add.count('<li>'))
