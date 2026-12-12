"""Clinical topic: hyperbilirubinemia, cholestasis & pruritus.
Idempotent: run `python3 tools/clinical/add_topic_bili.py` from the repo root."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from topiclib import table, cards, callout, p, add_topics

BILI = dict(
    id='bili', spec='liver', before='dili', title='Hyperbilirubinemia, cholestasis &amp; pruritus',
    sum='Unconjugated vs conjugated, jaundice work-up, inpatient causes, red flags, cholestatic itch ladder (resins, rifampin, naltrexone, sertraline, fibrates, IBAT inhibitors)',
    intro='Point-of-care reference for a raised bilirubin or jaundice and for the itch of cholestatic liver disease. The broader liver-test approach is in <a href="#topic-lft">abnormal liver tests</a>; drug causes in <a href="#topic-dili">DILI</a>; PBC in <a href="#topic-autoliv">autoimmune liver disease</a>; PSC in <a href="#topic-psc">PSC</a>; cholestasis of pregnancy in <a href="#topic-pliv">liver disease in pregnancy</a>.',
    chips=['AGA/AASLD PBC 2026', 'BSG/UK-PBC 2018', 'ACG liver chemistries 2017', 'FITCH', 'GLISTEN'],
    sections=[
        ('bili-approach', 'First step', 'Fractionate the bilirubin',
         p('Order a <b>fractionated bilirubin</b> (direct and indirect) with ALT, AST, ALP, GGT, albumin, INR and a CBC. Conjugated (direct) bilirubin is &gt; 20–30% of the total, or above the lab\'s limit, in liver or biliary disease; a mostly unconjugated rise with normal enzymes is a production or uptake problem.') +
         table(['Pattern', 'Mechanism', 'Next step'], [
             ['<b>Unconjugated</b>, enzymes normal', 'Too much made (hemolysis, hematoma) or too little conjugated (Gilbert)', 'CBC, reticulocytes, LDH, haptoglobin, smear; repeat fasting if Gilbert likely'],
             ['!<b>Conjugated</b>, ALP/GGT high', 'Cholestasis: blocked ducts or failing bile secretion', 'Right upper quadrant <b>ultrasound</b> first'],
             ['<b>Conjugated</b>, ALT/AST high', 'Hepatocellular injury (hepatitis, ischemia, drugs)', 'Hepatocellular work-up; check INR and mental status'],
             ['<b>Conjugated</b>, enzymes normal', 'Dubin-Johnson or Rotor syndrome (rare, benign)', 'Reassure once other causes excluded'],
         ]) +
         cards([
             ('Useful clues', ['Dark urine means <b>conjugated</b> bilirubin (only conjugated bilirubin enters urine); pale stools mean obstruction',
                               '<b>Delta bilirubin</b> (bound to albumin) clears slowly, so jaundice can lag 2–3 weeks behind relief of obstruction',
                               'Painless jaundice with weight loss in an older adult: pancreatic or biliary cancer until proven otherwise',
                               'Fever, right upper quadrant pain and jaundice: <b>cholangitis</b> (see <a href="#topic-cbd">bile duct stones &amp; cholangitis</a>)']),
             ('Bilirubin and prognosis', ['Bilirubin is part of MELD, Child-Pugh and Maddrey scores (see <a href="#topic-cirr">cirrhosis</a>, <a href="#topic-ah">alcohol-associated hepatitis</a>)',
                                          '<b>Hy\'s law</b>: ALT &gt; 3× ULN with bilirubin &gt; 2× ULN in drug injury → about 10% risk of death or transplant',
                                          'In PBC, a raised bilirubin on treatment marks high-risk disease']),
         ]) +
         callout('<b>Same-day action:</b> jaundice with INR ≥ 1.5 and any confusion (acute liver failure, see <a href="#topic-alf">ALF</a>); jaundice with fever or rigors (cholangitis); bilirubin rising quickly with a new drug.', 'danger')),
        ('bili-unconj', 'Unconjugated', 'Unconjugated hyperbilirubinemia',
         table(['Cause', 'Features', 'What to do'], [
             ['!<b>Gilbert syndrome</b>', 'Common (about 5–10%); bilirubin usually &lt; 4 mg/dL (&lt; 70 µmol/L), rises with fasting, illness, exertion; normal CBC and enzymes', 'Diagnosis of exclusion; repeat to confirm; no follow-up needed. UGT1A1 variant raises irinotecan toxicity'],
             ['<b>Hemolysis</b>', 'Anemia, high reticulocytes and LDH, low haptoglobin; bilirubin rarely &gt; 5 mg/dL unless the liver is also impaired', 'Smear, direct antiglobulin test; hematology'],
             ['<b>Ineffective erythropoiesis</b>', 'B12 or folate deficiency, thalassemia, sideroblastic anemia', 'MCV, B12, folate, hemoglobin electrophoresis'],
             ['<b>Large hematoma or transfusion</b>', 'Resorbing blood (retroperitoneal bleed, trauma), multiple transfusions', 'Self-limited'],
             ['<b>Drugs</b>', 'Atazanavir, indinavir (UGT1A1 inhibition); rifampin, probenecid (uptake)', 'Benign if enzymes normal; no need to stop'],
             ['<b>Crigler-Najjar</b> type 1 / 2', 'Rare; type 2 bilirubin 6–20 mg/dL, falls with phenobarbital', 'Genetics and hepatology'],
         ])),
        ('bili-conj', 'Conjugated', 'Jaundice and cholestasis work-up',
         '<div class="flow">\n'
         '<div class="step"><div class="smallcaps">1. Ultrasound</div><b>Are the ducts dilated?</b><p>Also look for stones, masses, cirrhosis, hepatic vein flow.</p></div><div class="arrow">→</div>\n'
         '<div class="step"><div class="smallcaps">2a. Dilated</div><b>Extrahepatic obstruction</b><p>MRCP or EUS to define the level; ERCP when therapy is likely (stone, stricture, stent). CT pancreas protocol if a mass is suspected.</p></div><div class="arrow">→</div>\n'
         '<div class="step"><div class="smallcaps">2b. Not dilated</div><b>Intrahepatic cholestasis</b><p>Drug review, AMA (PBC), MRCP (PSC), sepsis, TPN, infiltration; biopsy if unexplained.</p></div>\n'
         '</div>\n' +
         table(['Setting', 'Common causes'], [
             ['<b>Extrahepatic</b>', 'Choledocholithiasis, pancreatic head or ampullary cancer, cholangiocarcinoma, benign stricture (post-surgical, chronic pancreatitis), PSC dominant stricture, Mirizzi syndrome'],
             ['<b>Intrahepatic, outpatient</b>', 'PBC, PSC, drugs (amoxicillin-clavulanate, anabolic steroids, estrogens, TMP-SMX), infiltrative disease (sarcoidosis, amyloidosis, lymphoma, metastases), alcohol-associated hepatitis'],
             ['!<b>Hospitalized patient</b>', '<b>Sepsis</b> (cholestasis of sepsis), <b>TPN</b>, drugs, ischemic hepatitis, congestive hepatopathy, hemolysis after transfusion, resorbing hematoma, post-operative cholestasis, secondary sclerosing cholangitis after ICU stay'],
             ['<b>Pregnancy</b>', 'Intrahepatic cholestasis of pregnancy (itch, bile acids ≥ 10 µmol/L), HELLP, acute fatty liver (see <a href="#topic-pliv">liver disease in pregnancy</a>)'],
             ['<b>Rare / genetic</b>', 'Benign recurrent intrahepatic cholestasis, PFIC (ATP8B1, ABCB11, ABCB4), Alagille, Dubin-Johnson, Rotor'],
         ]) +
         cards([
             ('Labs to add for intrahepatic cholestasis', ['<b>AMA</b> (and PBC-specific ANA: sp100, gp210 if AMA negative)',
                                                           'IgG4 (IgG4-related sclerosing cholangitis), IgG, ANA',
                                                           'Ferritin, ACE or chest imaging if sarcoidosis is likely',
                                                           'Blood cultures and source search in the unwell inpatient']),
             ('Consequences of long-standing cholestasis', ['Fat-soluble vitamin deficiency (A, D, E, K): check levels and INR; vitamin K corrects INR when it is from malabsorption',
                                                           'Osteoporosis: DEXA at diagnosis and every 2–3 years',
                                                           'Hyperlipidemia (lipoprotein X) without increased cardiovascular risk',
                                                           'Very high bilirubin (&gt; 20 mg/dL) can cause bile cast nephropathy']),
         ])),
        ('bili-itch', 'Pruritus', 'Assessing cholestatic itch',
         cards([
             ('Typical features', ['Starts on palms and soles, then generalized; worse in the evening and at night',
                                   'Often no primary rash: only scratch marks, prurigo nodules or lichenification',
                                   'Does <b>not</b> track bilirubin or disease severity; can be the first symptom of PBC or cholestasis of pregnancy',
                                   'Mediators are uncertain: bile salts, lysophosphatidic acid (autotaxin), endogenous opioids and MRGPRX4 signaling are implicated; histamine is not, so non-sedating antihistamines do not help']),
             ('Measure and look for other causes', ['Score severity at each visit: worst-itch numeric rating scale (0–10) or 5-D itch; ask about sleep and mood',
                                                    'Exclude dry skin, scabies, drug reactions, iron deficiency, thyroid disease, chronic kidney disease, polycythemia vera and lymphoma',
                                                    'Ask about new drugs: second-line PBC agents can change itch',
                                                    'A <b>sudden worsening</b> in PSC or after biliary surgery suggests a new stricture or stone: image the ducts']),
         ]) +
         callout('<b>Treat the cause first:</b> relieving obstruction (stone extraction, stent) usually ends the itch within days. In PBC, optimizing disease therapy (adequate UDCA dose, second-line PPAR agonist) also helps.')),
        ('bili-itch-tx', 'Treatment', 'Cholestatic pruritus ladder',
         table(['Step', 'Drug and dose', 'Notes'], [
             ['<b>All patients</b>', 'Emollients, cool showers, short nails, cotton clothing, a cool bedroom', 'Sedating antihistamines only for sleep; avoid in advanced cirrhosis (encephalopathy)'],
             ['!<b>1st line</b>', '<b>Cholestyramine</b> 4 g before and after breakfast, up to 16 g/day', 'Take other drugs (including UDCA) at least 4 hours apart; bloating, constipation; tastes poor, so mix with juice. Colesevelam did not beat placebo'],
             ['<b>1st or 2nd line</b>', '<b>Bezafibrate</b> 400 mg daily (where available)', 'FITCH trial: ≥ 50% itch reduction in 45% vs 11% with placebo in PBC and PSC; watch creatinine and myalgia'],
             ['<b>PBC: linerixibat</b>', 'IBAT inhibitor, 40 mg twice daily', 'Recommended by the 2026 AGA/AASLD guideline for moderate to severe PBC itch; GLISTEN: modest benefit, diarrhea in 61%'],
             ['<b>PBC: PPAR agonists</b>', '<b>Seladelpar</b> 10 mg daily, <b>elafibranor</b> 80 mg daily', 'Second-line PBC therapy for inadequate UDCA response; seladelpar also reduced itch in trials'],
             ['<b>2nd line</b>', '<b>Rifampin</b> 150 mg once or twice daily, up to 600 mg/day', 'Check liver tests at 2, 6 and 12 weeks: drug hepatitis in about 5–10%; orange body fluids; many drug interactions'],
             ['<b>3rd line</b>', '<b>Naltrexone</b> start 12.5 mg, build to 50 mg daily', 'Opioid withdrawal-like reaction early: start low; not with opioid analgesics; caution in decompensated cirrhosis'],
             ['<b>4th line</b>', '<b>Sertraline</b> 75–100 mg daily', 'Modest benefit; useful when mood is also affected'],
             ['<b>Children: PFIC, Alagille</b>', '<b>Odevixibat</b> or <b>maralixibat</b> (IBAT inhibitors)', 'Specialist use'],
             ['<b>Refractory</b>', 'Nasobiliary drainage, albumin dialysis (MARS), plasmapheresis, UV-B phototherapy', 'Intractable itch can be an indication for liver transplant even with preserved function'],
         ]) +
         callout('<b>Avoid or use with care:</b> obeticholic acid worsened itch and has been withdrawn from the market; fibrates are contraindicated in decompensated cirrhosis; check drug interactions before rifampin.', 'warn')),
    ],
    sources=[
        ('Levy C, et al. AGA/AASLD clinical practice guideline on management of primary biliary cholangitis. Gastroenterology 2026;171:817-839', '10.1053/j.gastro.2026.08.025'),
        ('Associazione Italiana per lo Studio del Fegato (AISF). AISF practice guidance on the treatment of primary biliary cholangitis: a 2026 update. Dig Liver Dis 2026;58:1124-1138', '10.1016/j.dld.2026.06.019'),
        ('Hirschfield GM, et al. The British Society of Gastroenterology/UK-PBC primary biliary cholangitis treatment and management guidelines. Gut 2018;67:1568-1594', '10.1136/gutjnl-2017-315259'),
        ('Kwo PY, et al. ACG clinical guideline: evaluation of abnormal liver chemistries. Am J Gastroenterol 2017;112:18-35', '10.1038/ajg.2016.517'),
        ('de Vries E, et al. Fibrates for itch (FITCH) in fibrosing cholangiopathies: a double-blind, randomized, placebo-controlled trial. Gastroenterology 2021;160:734-743', '10.1053/j.gastro.2020.10.001'),
        ('Hirschfield GM, et al. Linerixibat in patients with primary biliary cholangitis and cholestatic pruritus (GLISTEN): a randomised, double-blind, placebo-controlled, phase 3 trial. Lancet Gastroenterol Hepatol 2026;11:22-33', '10.1016/S2468-1253(25)00192-X'),
    ])

if __name__ == '__main__':
    add_topics([BILI])
