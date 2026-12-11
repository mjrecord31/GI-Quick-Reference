"""High-priority clinical topics: DILI, iron deficiency anemia & small-bowel bleeding, malabsorption/SIBO/short bowel,
gallstones & gallbladder polyps, hereditary colorectal cancer syndromes, bariatric surgery complications.
Idempotent: run `python3 tools/clinical/add_topics_high.py` from the repo root."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from topiclib import table, cards, callout, p, add_topics

DILI = dict(
    id='dili', spec='liver', before='vhep', title='Drug-induced liver injury (DILI)',
    sum='Patterns (R factor), common culprits, Hy\'s law, work-up, causality and when to stop or treat',
    intro='Point-of-care reference for suspected idiosyncratic drug-induced liver injury, including herbal and dietary supplements. Acetaminophen toxicity is covered under <a href="#topic-alf">acute liver failure</a> and checkpoint-inhibitor hepatitis under <a href="#topic-ici">immune checkpoint inhibitor colitis &amp; hepatitis</a>.',
    chips=['ACG DILI 2021', 'EASL DILI 2019', 'RUCAM', 'LiverTox'],
    sections=[
        ('dili-pattern', 'First step', 'Pattern of injury and usual culprits',
         p('Calculate the <b>R ratio</b> = (ALT ÷ ALT ULN) ÷ (ALP ÷ ALP ULN) from the first abnormal labs. Use the <a href="#rfac">R factor calculator</a>.') +
         table(['Pattern', 'R ratio', 'Typical drugs', 'Notes'], [
             ['!<b>Hepatocellular</b>', '≥ 5', 'Isoniazid, nitrofurantoin, minocycline, diclofenac and other NSAIDs, ketoconazole, valproate, checkpoint inhibitors, green tea extract, ashwagandha, turmeric', 'Worst prognosis when jaundiced (Hy\'s law)'],
             ['<b>Mixed</b>', '2–5', 'Amoxicillin-clavulanate, sulfonamides, phenytoin, carbamazepine, azathioprine', 'Often with rash, fever or eosinophilia (hypersensitivity)'],
             ['<b>Cholestatic</b>', '≤ 2', 'Amoxicillin-clavulanate, anabolic steroids, estrogens, TMP-SMX, terbinafine, chlorpromazine', 'Slower to resolve; can take months; may leave vanishing bile duct syndrome'],
         ]) +
         cards([
             ('Clues that point to a drug', ['Onset usually 5–90 days after starting the drug (amoxicillin-clavulanate and some antibiotics can appear up to weeks <b>after</b> stopping)',
                                             'Improvement after stopping (dechallenge): ALT halves within ~8 days in hepatocellular injury',
                                             'Rash, fever, eosinophilia, lymphadenopathy (DRESS) or autoimmune features (nitrofurantoin, minocycline, hydralazine, methyldopa, TNF inhibitors)',
                                             'Ask specifically about supplements, bodybuilding products, weight-loss teas and over-the-counter drugs: herbal and dietary supplements cause about 20% of US cases']),
             ('Hy\'s law and severity', ['<b>Hy\'s law:</b> ALT &gt; 3× ULN <b>and</b> bilirubin &gt; 2× ULN with ALP not markedly raised → about 10% risk of death or transplant',
                                         '<b>Acute liver failure:</b> INR ≥ 1.5 with any encephalopathy → contact a transplant center (see <a href="#topic-alf">acute liver failure</a>)',
                                         'Higher risk: older age (cholestatic), women (hepatocellular), pre-existing liver disease, HIV, alcohol use']),
         ])),
        ('dili-workup', 'Diagnosis', 'Exclude other causes and judge causality',
         table(['Check', 'Why'], [
             ['HAV IgM, HBsAg and anti-HBc IgM, HCV RNA, <b>HEV IgM and RNA</b>', 'Acute viral hepatitis mimics DILI; hepatitis E is often missed'],
             ['ANA, anti-smooth muscle antibody, IgG', 'Autoimmune hepatitis vs drug-induced autoimmune-like hepatitis'],
             ['Ultrasound with Doppler', 'Biliary obstruction, Budd-Chiari, infiltration, cirrhosis'],
             ['History of hypotension, heart failure, sepsis', 'Ischemic or congestive hepatitis (see <a href="#topic-vasc">vascular liver disease</a>)'],
             ['Alcohol history, ceruloplasmin if &lt; 40 years, CK', 'Alcohol-associated hepatitis, Wilson disease, muscle source of AST/ALT'],
             ['MRCP if cholestatic', 'Stones, PSC, malignancy'],
         ]) +
         cards([
             ('Causality tools', ['<b>RUCAM</b> (updated 2016): ≥ 9 highly probable, 6–8 probable, 3–5 possible, 1–2 unlikely, ≤ 0 excluded',
                                  '<b>LiverTox</b> (NIH) lists the known injury pattern, latency and likelihood score for each drug',
                                  'Expert opinion remains the reference standard (DILIN)']),
             ('When to biopsy', ['Autoimmune hepatitis cannot be excluded, or immunosuppression is being considered',
                                 'No improvement after stopping the drug (ALT not falling by ≥ 50% by about 30–60 days in hepatocellular, or ALP by 180 days in cholestatic injury)',
                                 'Ongoing need for the suspected drug']),
         ])),
        ('dili-manage', 'Management', 'Stop the drug, treat, follow up',
         cards([
             ('Core steps', ['<b>Stop the suspected drug</b> (and any non-essential supplements): the single most important step',
                             'Labs (ALT, ALP, bilirubin, INR) once or twice weekly until clearly improving',
                             '<b>N-acetylcysteine</b>: all acetaminophen injury; consider in non-acetaminophen acute liver failure with early (grade 1–2) encephalopathy',
                             '<b>Corticosteroids</b>: DRESS, or drug-induced autoimmune-like hepatitis (nitrofurantoin, minocycline, checkpoint inhibitors); usually tapered over months without relapse',
                             'Cholestatic itch: cholestyramine; ursodiol is often used but evidence is weak',
                             'Record the reaction as an allergy and report it (FDA MedWatch or national system)']),
             ('Stopping rules while monitoring a drug', ['ALT &gt; 8× ULN',
                                                         'ALT &gt; 5× ULN for 2 weeks',
                                                         'ALT &gt; 3× ULN <b>with</b> bilirubin &gt; 2× ULN or INR &gt; 1.5',
                                                         'ALT &gt; 3× ULN with fatigue, nausea, right upper quadrant pain, fever, rash or eosinophilia',
                                                         'ALP &gt; 2× ULN (cholestatic) with symptoms or rising bilirubin']),
         ]) +
         table(['Situation', 'Practical approach'], [
             ['<b>TB treatment</b> (isoniazid, rifampin, pyrazinamide)', 'Stop all hepatotoxic TB drugs if ALT &gt; 3× ULN with symptoms or &gt; 5× without; reintroduce one at a time (rifampin first, then isoniazid) once ALT &lt; 2× ULN, under infectious diseases guidance'],
             ['<b>Statins</b>', 'Mild ALT rises (&lt; 3× ULN) are common and benign; statins are safe in MASLD and compensated cirrhosis'],
             ['<b>Methotrexate</b>', 'Monitor LFTs; fibrosis risk higher with obesity, diabetes, alcohol; elastography rather than routine biopsy'],
             ['<b>Rechallenge</b>', 'Avoid after hepatocellular injury with jaundice or a hypersensitivity reaction: second episodes are often faster and more severe'],
             ['<b>Chronic DILI</b>', 'Abnormal tests persisting beyond about 6 months (about 1 in 5 patients): reassess for another liver disease and consider biopsy'],
         ]) +
         callout('<b>Refer urgently</b> when bilirubin is rising with ALT &gt; 3× ULN, INR ≥ 1.5, any confusion, or in pregnancy.', 'danger')),
    ],
    sources=[
        ('Chalasani NP, et al. ACG clinical guideline: diagnosis and management of idiosyncratic drug-induced liver injury. Am J Gastroenterol 2021;116:878-898', '10.14309/ajg.0000000000001259'),
        ('European Association for the Study of the Liver. EASL clinical practice guidelines: drug-induced liver injury. J Hepatol 2019;70:1222-1261', '10.1016/j.jhep.2019.02.014'),
        ('Danan G, Teschke R. RUCAM in drug and herb induced liver injury: the update. Int J Mol Sci 2016;17:14', '10.3390/ijms17010014'),
        ('LiverTox: clinical and research information on drug-induced liver injury. NIDDK', 'https://www.ncbi.nlm.nih.gov/books/NBK547852/'),
    ])

IDA = dict(
    id='ida', spec='upper', before='gerd', title='Iron deficiency anemia &amp; small-bowel bleeding',
    sum='Confirming iron deficiency, bidirectional endoscopy, capsule and enteroscopy, angioectasia, oral vs IV iron',
    intro='Point-of-care reference for the GI work-up of iron deficiency anemia and for suspected small-bowel bleeding (formerly "obscure GI bleeding"). Acute upper and lower bleeding are in <a href="#topic-gib">GI bleed</a>.',
    chips=['AGA IDA 2020', 'BSG IDA 2021', 'ACG small-bowel bleeding 2015'],
    sections=[
        ('ida-confirm', 'First step', 'Confirm iron deficiency',
         table(['Test', 'Interpretation'], [
             ['!<b>Ferritin</b>', '&lt; 45 ng/mL: iron deficiency (AGA 2020 cutoff, better sensitivity than &lt; 15)'],
             ['Ferritin 45–100 with inflammation, CKD or heart failure', 'Iron deficiency still likely if <b>transferrin saturation &lt; 20%</b>'],
             ['MCV, reticulocyte count', 'Microcytosis supports it; normal MCV does not exclude it (mixed B12/folate deficiency, early disease)'],
             ['Response to iron', 'Hemoglobin rises by ≥ 1 g/dL in 2–4 weeks if iron deficiency is the cause and absorption is adequate'],
         ]) +
         cards([
             ('Non-invasive tests for everyone', ['<b>Celiac serology</b> (tTG-IgA with total IgA)', '<b>H. pylori</b> testing (stool antigen or breath test)', 'Urinalysis for hematuria', 'Menstrual and dietary history, blood donation, NSAID and anticoagulant use']),
             ('Who needs endoscopy', ['<b>Men and postmenopausal women:</b> bidirectional endoscopy (EGD + colonoscopy), same session', '<b>Premenopausal women:</b> bidirectional endoscopy if ≥ 45–50 years, GI symptoms, family history of CRC, positive celiac serology, or anemia that recurs despite treating menstrual loss', 'Do not stop at a "cause" found on EGD (esophagitis, small hernia) in older patients: still do the colonoscopy']),
         ])),
        ('ida-endo', 'Work-up', 'Bidirectional endoscopy, then the small bowel',
         cards([
             ('At EGD', ['Biopsy the <b>duodenum</b> (celiac) unless serology is negative with normal IgA', 'Gastric body and antrum biopsies for <b>H. pylori and autoimmune atrophic gastritis</b>', 'Look for Cameron lesions in a hiatal hernia, GAVE, angioectasia, Dieulafoy']),
             ('At colonoscopy', ['Right colon cancer and large polyps are the key causes', 'Angioectasia (cecum, ascending colon)', 'Terminal ileum intubation and biopsies if Crohn\'s is possible']),
         ]) +
         '<div class="flow">\n<div class="step"><div class="smallcaps">Step 1</div><b>EGD + colonoscopy negative</b><p>If anemia responds to iron and does not recur, monitor. Repeat EGD/colonoscopy only if the first exam was poor quality or lesions are likely missed.</p></div><div class="arrow">→</div>\n'
         '<div class="step"><div class="smallcaps">Step 2</div><b>Capsule endoscopy</b><p>First test for suspected small-bowel bleeding. Use a patency capsule or CT enterography first if stricture is possible (Crohn\'s, NSAIDs, prior surgery or radiation).</p></div><div class="arrow">→</div>\n'
         '<div class="step"><div class="smallcaps">Step 3</div><b>Device-assisted enteroscopy</b><p>Push, single or double-balloon, or spiral enteroscopy to treat or biopsy what capsule found. Route (oral or anal) is chosen from the capsule transit time.</p></div></div>\n' +
         table(['Overt small-bowel bleeding', 'Approach'], [
             ['Hemodynamically unstable', 'Resuscitate; <b>CT angiography</b> then catheter angiography and embolization'],
             ['Stable, ongoing melena or maroon stool', '<b>Capsule within 48–72 h</b> (diagnostic yield falls with delay) or CT enterography; then targeted enteroscopy'],
             ['Young patient (&lt; 40–50 years)', 'Tumors and Meckel\'s diverticulum are more likely: CT enterography; Meckel scan (technetium-99m pertechnetate) in children and young adults'],
         ])),
        ('ida-causes', 'Causes', 'Small-bowel bleeding causes by age',
         table(['Age', 'Most likely causes'], [
             ['&lt; 40 years', 'Crohn\'s disease, NSAID enteropathy, Meckel\'s diverticulum, small-bowel tumors (GIST, neuroendocrine, adenocarcinoma, lymphoma), Dieulafoy, polyposis syndromes'],
             ['!&gt; 40 years', '<b>Angioectasia</b> (most common), NSAID ulcers, small-bowel tumors, Dieulafoy, Cameron lesions and GAVE missed at EGD'],
             ['Any age', 'Celiac disease (malabsorption more than bleeding), hookworm in endemic areas, hemobilia, hemosuccus pancreaticus, aorto-enteric fistula after aortic graft'],
         ]) +
         callout('<b>Angioectasia associations:</b> aortic stenosis (Heyde syndrome, acquired von Willebrand factor deficiency; often improves after valve replacement), chronic kidney disease, LVAD, von Willebrand disease, hereditary hemorrhagic telangiectasia.', 'info')),
        ('ida-treat', 'Treatment', 'Iron replacement and treating the source',
         cards([
             ('Oral iron', ['Ferrous sulfate 325 mg (65 mg elemental) <b>once daily or on alternate days</b>: absorption is better and side effects fewer than with several doses a day (hepcidin)', 'Take on an empty stomach, or with food if not tolerated; separate from PPIs, calcium, tea and coffee where possible', 'Continue ~3 months after hemoglobin normalizes to refill stores', 'Check hemoglobin at 2–4 weeks']),
             ('IV iron instead', ['Oral intolerance or no response', 'Malabsorption: celiac disease, atrophic gastritis, post-bariatric surgery, active IBD', 'Ongoing blood loss, CKD, heart failure, 2nd–3rd trimester of pregnancy, need for rapid repletion', 'Options: ferric carboxymaltose (can cause <b>hypophosphatemia</b>), ferric derisomaltose, iron sucrose, ferumoxytol, low-molecular-weight iron dextran']),
             ('Angioectasia', ['Argon plasma coagulation at endoscopy; rebleeding is common', 'Recurrent bleeding: <b>octreotide</b> (long-acting) has the best evidence; thalidomide in selected patients', 'Review antiplatelet and anticoagulant need with cardiology']),
             ('Transfusion', ['Restrictive: hemoglobin &lt; 7 g/dL (&lt; 8 g/dL with cardiovascular disease)', 'Transfuse for symptoms or instability, not for a number alone in chronic anemia']),
         ])),
    ],
    sources=[
        ('Ko CW, et al. AGA clinical practice guidelines on the gastrointestinal evaluation of iron deficiency anemia. Gastroenterology 2020;159:1085-1094', '10.1053/j.gastro.2020.06.046'),
        ('Snook J, et al. British Society of Gastroenterology guidelines for the management of iron deficiency anaemia in adults. Gut 2021;70:2030-2051', '10.1136/gutjnl-2021-325210'),
        ('Gerson LB, et al. ACG clinical guideline: diagnosis and management of small bowel bleeding. Am J Gastroenterol 2015;110:1265-1287', '10.1038/ajg.2015.246'),
    ])

MALAB = dict(
    id='malab', spec='lower', before='idiar', title='Malabsorption, SIBO &amp; short bowel syndrome',
    sum='Approach to malabsorption, SIBO and methane overgrowth, bile acid diarrhea, short bowel and intestinal failure, Whipple disease',
    intro='Point-of-care reference for suspected malabsorption and its common causes beyond celiac disease. Celiac disease, microscopic colitis and exocrine pancreatic insufficiency have their own topics: <a href="#topic-cel">celiac disease</a>, <a href="#topic-cdiar">chronic diarrhea &amp; IBS</a>, <a href="#topic-cpanc">chronic pancreatitis</a>.',
    chips=['ACG SIBO 2020', 'North American breath-testing consensus 2017', 'BSG chronic diarrhoea 2018', 'AGA short bowel 2022'],
    sections=[
        ('mal-approach', 'First step', 'Approach to suspected malabsorption',
         p('Clues: weight loss, bulky or oily stools, and deficiencies of iron, folate, B12, fat-soluble vitamins (A, D, E, K → prolonged INR), zinc or magnesium.') +
         table(['Level', 'Causes', 'Key tests'], [
             ['<b>Luminal</b> (digestion)', 'Exocrine pancreatic insufficiency, bile acid deficiency (ileal disease, cholestasis), <b>SIBO</b>, gastric surgery, Zollinger-Ellison', 'Fecal elastase (&lt; 100 µg/g severe; falsely low in watery stool), breath test, gastrin'],
             ['!<b>Mucosal</b> (absorption)', 'Celiac disease, Crohn\'s, giardiasis, tropical sprue, <b>Whipple disease</b>, common variable immunodeficiency, autoimmune enteropathy, olmesartan enteropathy, radiation', 'tTG-IgA + total IgA, EGD with ≥ 4–6 duodenal biopsies, stool Giardia antigen, immunoglobulins'],
             ['<b>Post-mucosal</b> (transport)', 'Intestinal lymphangiectasia, lymphoma, constrictive pericarditis, right heart failure', 'Albumin, lymphocyte count, stool alpha-1 antitrypsin clearance, CT/MR enterography'],
             ['<b>Loss of surface</b>', 'Short bowel syndrome, fistulas', 'Operative notes, small-bowel follow-through, CT'],
         ])),
        ('mal-sibo', 'SIBO', 'Small intestinal bacterial overgrowth (SIBO) and methane overgrowth (IMO)',
         cards([
             ('Who is at risk', ['Altered anatomy: blind loops, Roux-en-Y, strictures, diverticula, resected ileocecal valve', 'Dysmotility: scleroderma, diabetes, opioids, pseudo-obstruction, radiation', 'Low acid: atrophic gastritis (PPIs: weak association)', 'Common variable immunodeficiency, cirrhosis, CKD, older age']),
             ('Diagnosis', ['<b>Glucose or lactulose breath test</b> after a 1-day restricted diet and 8–12 h fast', 'Positive SIBO: hydrogen rise ≥ 20 ppm above baseline within 90 min', '<b>Methane ≥ 10 ppm</b> at any time = intestinal methanogen overgrowth (IMO), linked to constipation', 'Small-bowel aspirate &gt; 10³ CFU/mL is the reference standard but rarely used', 'Test only when it will change management; do not use for IBS alone without a reason']),
             ('Treatment', ['<b>Rifaximin</b> 550 mg three times daily for 14 days (best evidence)', 'Alternatives: amoxicillin-clavulanate, ciprofloxacin, doxycycline, metronidazole, TMP-SMX (7–14 days)', 'IMO: rifaximin plus neomycin (or metronidazole)', 'Fix the cause where possible (stop opioids, treat strictures, prokinetic for dysmotility)', 'Recurrence is common: rotating courses for refractory cases; correct B12 and fat-soluble vitamins']),
         ], 'grid3')),
        ('mal-bad', 'Bile acid diarrhea', 'Bile acid diarrhea',
         table(['Type', 'Cause'], [
             ['Type 1', 'Ileal resection or disease (Crohn\'s), radiation'],
             ['!Type 2 (primary)', 'Idiopathic overproduction (low FGF19); found in about 25–30% of people labelled IBS-D or functional diarrhea'],
             ['Type 3', 'Post-cholecystectomy, SIBO, celiac disease, chronic pancreatitis, microscopic colitis, metformin'],
         ]) +
         cards([
             ('Diagnosis', ['SeHCAT retention &lt; 15% (Europe)', 'Serum 7α-hydroxy-4-cholesten-3-one (<b>C4</b>) raised, or FGF19 low', '48-hour fecal bile acids', 'Where testing is not available, a <b>therapeutic trial</b> of a sequestrant is reasonable (AGA 2019)']),
             ('Treatment', ['Cholestyramine 4 g once to four times daily, colestipol, or <b>colesevelam</b> 625 mg tablets (best tolerated)', 'Separate other drugs by ≥ 4 hours (absorption is reduced)', 'Ileal resection &gt; 100 cm: bile acid pool is depleted, causing fat malabsorption; sequestrants worsen this, so use a low-fat diet and medium-chain triglycerides instead']),
         ])),
        ('mal-sbs', 'Short bowel', 'Short bowel syndrome and intestinal failure',
         p('<b>Short bowel syndrome:</b> generally &lt; 200 cm of functioning small bowel. <b>Intestinal failure:</b> absorption so reduced that IV fluids or parenteral nutrition are needed. The remaining anatomy predicts outcome.') +
         table(['Anatomy', 'What to expect'], [
             ['!<b>End jejunostomy</b>', 'High stoma output, sodium and magnesium loss, dehydration; most often needs parenteral support if &lt; 100–115 cm'],
             ['<b>Jejunocolic</b> (colon in continuity)', 'Colon absorbs fluid and salvages energy from carbohydrate; risk of <b>oxalate kidney stones</b> and D-lactic acidosis'],
             ['<b>Jejunoileal with intact colon</b>', 'Best adaptation; ileum preserved means fewer B12 and bile acid problems'],
         ]) +
         cards([
             ('Fluid and stoma output', ['High-dose PPI early (gastric hypersecretion in the first months)', '<b>Oral rehydration solution</b> with sodium ≥ 90 mmol/L; limit plain water, tea and sugary drinks (they increase output)', 'Loperamide before meals, up to high doses (it is lost in a short gut), then codeine', 'Octreotide only for very high output', 'Monitor weight, urine output (&gt; 1 L/day), sodium, magnesium, creatinine']),
             ('Diet and growth factor', ['Colon present: complex carbohydrate, moderate fat, <b>low oxalate</b>, calcium with meals', 'No colon: more fat is acceptable; extra salt', '<b>Teduglutide</b> (GLP-2 analogue) can reduce or stop parenteral support; needs colonoscopy before and polyp surveillance', 'Refer to an intestinal rehabilitation center']),
             ('Complications to watch', ['Catheter infection and thrombosis', 'Intestinal failure-associated liver disease', 'B12 deficiency (&gt; 60 cm ileum removed), bone disease', 'Gallstones, oxalate stones, D-lactic acidosis (confusion, ataxia after carbohydrate loads)']),
         ], 'grid3')),
        ('mal-rare', 'Less common causes', 'Whipple disease and other rare causes',
         table(['Condition', 'Clues', 'Diagnosis and treatment'], [
             ['<b>Whipple disease</b> (<i>Tropheryma whipplei</i>)', 'Middle-aged man; arthralgia for years before diarrhea and weight loss; fever, lymphadenopathy; CNS signs (oculomasticatory myorhythmia)', 'Duodenal biopsy: PAS-positive foamy macrophages; PCR. Ceftriaxone 2 weeks then TMP-SMX for 12 months'],
             ['<b>Tropical sprue</b>', 'Residence in or travel to the tropics; folate and B12 deficiency', 'Villous atrophy with negative celiac serology; tetracycline plus folic acid'],
             ['<b>Common variable immunodeficiency</b>', 'Recurrent sinopulmonary infections, giardiasis, nodular lymphoid hyperplasia', 'Low IgG, IgA; celiac serology falsely negative; immunoglobulin replacement'],
             ['<b>Olmesartan enteropathy</b>', 'Severe diarrhea, weight loss on an angiotensin receptor blocker', 'Villous atrophy, negative serology; improves after stopping'],
             ['<b>Intestinal lymphangiectasia</b>', 'Edema, low albumin and lymphocytes, chylous ascites', 'Dilated lacteals on biopsy; low-fat diet with medium-chain triglycerides'],
         ])),
    ],
    sources=[
        ('Pimentel M, et al. ACG clinical guideline: small intestinal bacterial overgrowth. Am J Gastroenterol 2020;115:165-178', '10.14309/ajg.0000000000000501'),
        ('Rezaie A, et al. Hydrogen and methane-based breath testing in gastrointestinal disorders: the North American consensus. Am J Gastroenterol 2017;112:775-784', '10.1038/ajg.2017.46'),
        ('Arasaradnam RP, et al. Guidelines for the investigation of chronic diarrhoea in adults: BSG, 3rd edition. Gut 2018;67:1380-1399', '10.1136/gutjnl-2017-315909'),
        ('Smalley W, et al. AGA clinical practice guidelines on the laboratory evaluation of functional diarrhea and diarrhea-predominant IBS in adults. Gastroenterology 2019;157:851-854', '10.1053/j.gastro.2019.07.004'),
        ('Iyer K, et al. AGA clinical practice update on management of short bowel syndrome: expert review. Clin Gastroenterol Hepatol 2022;20:2185-2194', '10.1016/j.cgh.2022.05.032'),
        ('Pironi L, et al. ESPEN guideline on chronic intestinal failure in adults: update 2023. Clin Nutr 2023;42:1940-2021', '10.1016/j.clnu.2023.07.019'),
    ])

GSTONE = dict(
    id='gstone', spec='panc', before='chole', title='Gallstones, gallbladder polyps &amp; biliary pain',
    sum='Asymptomatic vs symptomatic stones, biliary colic, gallbladder polyp follow-up, functional gallbladder and sphincter disorders',
    intro='Point-of-care reference for gallstone disease outside the acute setting, gallbladder polyps found on imaging, and biliary-type pain without stones. Acute disease is in <a href="#topic-chole">acute cholecystitis</a> and <a href="#topic-cbd">choledocholithiasis &amp; cholangitis</a>.',
    chips=['EASL gallstones 2016', 'ESGAR/EAES/EFISDS/ESGE polyps 2022', 'SRU polyps 2022', 'Rome IV'],
    sections=[
        ('gs-stones', 'First step', 'Asymptomatic and symptomatic gallstones',
         cards([
             ('Is the pain biliary?', ['Steady epigastric or right upper quadrant pain lasting <b>≥ 30 minutes</b>, building to a plateau', 'May radiate to the back or right shoulder blade, can wake from sleep, often after a meal', 'Not relieved by bowel movements, position change or antacids', 'Bloating, belching and dyspepsia alone are <b>not</b> gallstone symptoms and usually persist after cholecystectomy']),
             ('Asymptomatic stones', ['Most never cause symptoms (about 1–2% per year develop complications)', '<b>No routine cholecystectomy</b>', 'Consider surgery: porcelain gallbladder, stones &gt; 3 cm, polyp ≥ 10 mm with stones, sickle cell disease, very high gallbladder cancer risk populations', 'Before or during bariatric surgery: not routinely; ursodiol 500–600 mg/day for 6 months after surgery lowers stone formation']),
             ('Symptomatic stones', ['<b>Elective laparoscopic cholecystectomy</b>', 'Ursodiol dissolution only for small, radiolucent cholesterol stones in a functioning gallbladder when surgery is not possible (months, recurrence ~50%)', 'Gallstone pancreatitis: cholecystectomy during the same admission for mild disease']),
         ], 'grid3') +
         table(['Complication', 'Clue', 'Where'], [
             ['Acute cholecystitis', 'Pain &gt; 6 h, fever, Murphy sign, wall thickening', '<a href="#topic-chole">Acute cholecystitis</a>'],
             ['Choledocholithiasis, cholangitis', 'Jaundice, raised ALP and bilirubin, dilated duct', '<a href="#topic-cbd">Choledocholithiasis &amp; cholangitis</a>'],
             ['Gallstone pancreatitis', 'Lipase ≥ 3× ULN, ALT &gt; 150 U/L', '<a href="#topic-panc">Acute pancreatitis</a>'],
             ['Mirizzi syndrome', 'Stone in the cystic duct or Hartmann pouch compressing the common hepatic duct', 'MRCP; surgery'],
             ['Gallstone ileus', 'Elderly; small-bowel obstruction + pneumobilia + ectopic stone (Rigler triad)', 'Surgery (enterolithotomy)'],
         ])),
        ('gs-polyps', 'Gallbladder polyps', 'Gallbladder polyp follow-up',
         p('Most polyps on ultrasound are cholesterol polyps (pseudopolyps) with no malignant potential. Risk factors for malignancy (ESGAR 2022): <b>age &gt; 60</b>, <b>PSC</b>, <b>Asian ethnicity</b>, <b>sessile polyp</b> including focal wall thickening &gt; 4 mm.') +
         table(['Polyp size', 'With a risk factor', 'Without a risk factor'], [
             ['!<b>≥ 10 mm</b>', 'Cholecystectomy if fit', 'Cholecystectomy if fit'],
             ['<b>6–9 mm</b>', 'Cholecystectomy if fit', 'Ultrasound at 6 months, 1 year and 2 years'],
             ['<b>≤ 5 mm</b>', 'Ultrasound at 6 months, 1 year and 2 years', 'No follow-up'],
         ]) +
         cards([
             ('During surveillance', ['Growth of <b>≥ 2 mm</b> within 2 years: discuss in a multidisciplinary meeting and consider surgery', 'Reaches 10 mm: cholecystectomy', 'Polyp disappears: it was likely sludge or a pseudopolyp; stop', 'Stable at 2 years: stop surveillance']),
             ('Special situations', ['<b>PSC:</b> cholecystectomy for polyps ≥ 8 mm (higher cancer risk)', 'Biliary-type pain with a polyp: cholecystectomy can be considered', 'The SRU 2022 consensus uses polyp shape and allows less follow-up for small pedunculated ("ball-on-the-wall") polyps', 'Suspected cancer (wall invasion, &gt; 15–20 mm, rapid growth): CT/MRI and hepatobiliary surgical referral']),
         ])),
        ('gs-functional', 'Pain without stones', 'Functional gallbladder and sphincter of Oddi disorders (Rome IV)',
         table(['Disorder', 'Criteria', 'Management'], [
             ['<b>Functional gallbladder disorder</b>', 'Biliary pain, no stones or sludge, normal liver tests and lipase; low gallbladder ejection fraction (&lt; 40%) on CCK-HIDA supports it', 'Evidence for cholecystectomy is weak; consider only for typical, recurrent biliary pain after excluding other causes (including functional dyspepsia)'],
             ['<b>Functional biliary sphincter disorder</b>', 'Biliary pain with raised liver tests <b>or</b> a dilated bile duct (not both), no stones or other cause', 'Sphincter of Oddi manometry and sphincterotomy at expert centers only'],
             ['!<b>Pain only</b> (former type III)', 'Biliary-type pain with normal tests and a normal duct', '<b>No ERCP:</b> sphincterotomy was no better than sham in the EPISOD trial and carries pancreatitis risk; treat as a functional pain disorder'],
             ['Functional pancreatic sphincter disorder', 'Recurrent idiopathic pancreatitis after full work-up (EUS)', 'Pancreatic sphincterotomy is controversial'],
         ])),
        ('gs-postchole', 'After surgery', 'Problems after cholecystectomy',
         cards([
             ('Early', ['<b>Bile leak</b> (cystic duct stump, ducts of Luschka): pain, fever, collection → ERCP with sphincterotomy and/or stent', '<b>Bile duct injury</b>: jaundice, rising ALP; MRCP and hepatobiliary surgery referral', 'Retained common duct stone: ERCP']),
             ('Late', ['Recurrent duct stones', 'Post-cholecystectomy diarrhea: bile acid diarrhea responds to sequestrants (<a href="#mal-bad">bile acid diarrhea</a>)', 'Persistent pain: often functional dyspepsia or IBS; avoid repeated ERCP for pain alone']),
         ])),
    ],
    sources=[
        ('European Association for the Study of the Liver. EASL clinical practice guidelines on the prevention, diagnosis and treatment of gallstones. J Hepatol 2016;65:146-181', '10.1016/j.jhep.2016.03.005'),
        ('Foley KG, et al. Management and follow-up of gallbladder polyps: updated joint guidelines between the ESGAR, EAES, EFISDS and ESGE. Eur Radiol 2022;32:3358-3368', '10.1007/s00330-021-08384-w'),
        ('Kamaya A, et al. Management of incidentally detected gallbladder polyps: Society of Radiologists in Ultrasound consensus conference recommendations. Radiology 2022;305:277-289', '10.1148/radiol.213079'),
        ('Cotton PB, et al. Gallbladder and sphincter of Oddi disorders. Gastroenterology 2016;150:1420-1429', '10.1053/j.gastro.2016.02.033'),
        ('Cotton PB, et al. Effect of endoscopic sphincterotomy for suspected sphincter of Oddi dysfunction on pain-related disability (EPISOD). JAMA 2014;311:2101-2109', '10.1001/jama.2014.5220'),
    ])

HERED = dict(
    id='hered', spec='lower', before='anor', title='Hereditary colorectal cancer syndromes',
    sum='Who to test, Lynch syndrome by gene, FAP and attenuated FAP, MUTYH, serrated polyposis, hamartomatous syndromes',
    intro='Point-of-care reference for recognizing inherited colorectal cancer risk and the endoscopic surveillance each syndrome needs. Average-risk and family-history screening is in <a href="#topic-crc">CRC screening &amp; surveillance</a>.',
    chips=['ACG hereditary GI cancer 2015', 'USMSTF Lynch 2014', 'NCCN (genetic/familial high-risk: colorectal)'],
    sections=[
        ('her-who', 'First step', 'Who should have genetic evaluation',
         cards([
             ('Refer for genetic counseling and germline testing', ['<b>Every colorectal (and endometrial) cancer</b> should have tumor testing for mismatch repair deficiency (IHC or MSI)', 'Mismatch repair-deficient tumor without MLH1 promoter hypermethylation or BRAF V600E', 'Colorectal cancer at &lt; 50 years', '<b>≥ 10 cumulative adenomas</b>', 'Hamartomatous polyps (≥ 2), or features of Peutz-Jeghers or juvenile polyposis', 'Known pathogenic variant in the family', 'Strong family history (first-degree relative with a Lynch cancer &lt; 50 years, or ≥ 2 relatives with Lynch cancers); PREMM5 risk ≥ 2.5%']),
             ('Practical points', ['Multigene panel testing is now standard', 'Test an affected relative first when possible', 'A negative test in someone from a family with a known variant is a <b>true negative</b>; otherwise it may be uninformative', 'Variants of uncertain significance: manage by personal and family history', 'Lynch cancers: colorectal, endometrial, ovarian, gastric, small bowel, urothelial, biliary, pancreatic, sebaceous skin tumors']),
         ])),
        ('her-lynch', 'Lynch syndrome', 'Lynch syndrome surveillance by gene',
         table(['Gene', 'Colonoscopy start', 'Interval', 'Comment'], [
             ['!<b>MLH1, MSH2, EPCAM</b>', 'Age 20–25 (or 2–5 years before the earliest CRC in the family if &lt; 25)', 'Every 1–2 years', 'Highest colorectal risk'],
             ['<b>MSH6</b>', 'Age 30–35', 'Every 1–3 years', 'Lower CRC risk; endometrial risk remains high'],
             ['<b>PMS2</b>', 'Age 30–35', 'Every 1–3 years', 'Lowest risk'],
         ]) +
         cards([
             ('Other measures', ['Upper endoscopy from about age 30–40, every 2–4 years, with <b>H. pylori</b> testing and treatment', 'Gynecology: discuss risk-reducing hysterectomy and salpingo-oophorectomy after childbearing', 'Aspirin reduces colorectal cancer risk (CAPP2); discuss dose and bleeding risk', 'High-quality colonoscopy: excellent prep, chromoendoscopy optional']),
             ('If cancer develops', ['Colon cancer in Lynch: discuss extended colectomy (lower metachronous cancer risk) versus segmental resection with surveillance', 'Mismatch repair-deficient tumors respond well to immune checkpoint inhibitors']),
         ])),
        ('her-polyposis', 'Polyposis', 'Adenomatous and serrated polyposis',
         table(['Syndrome', 'Genetics', 'Colorectal surveillance', 'Beyond the colon'], [
             ['!<b>Classic FAP</b> (≥ 100 adenomas)', 'APC, dominant', 'Colonoscopy or sigmoidoscopy yearly from <b>age 10–12</b>; colectomy usually in late teens to 20s; then pouch or rectum every 6–12 months', '<b>Duodenal and ampullary adenomas</b> (side-viewing duodenoscope from 20–25; interval by Spigelman stage), desmoid tumors, thyroid cancer (ultrasound), fundic gland polyps'],
             ['<b>Attenuated FAP</b> (10–99 adenomas)', 'APC', 'Colonoscopy every 1–2 years from late teens; colectomy if polyps cannot be controlled', 'Upper GI surveillance as for FAP'],
             ['<b>MUTYH-associated polyposis</b>', 'Biallelic MUTYH, <b>recessive</b> (siblings at risk, parents usually not)', 'Colonoscopy every 1–2 years from age 25–30', 'Duodenal surveillance from 30–35'],
             ['<b>Serrated polyposis syndrome</b>', 'Mostly not inherited', 'Colonoscopy every 1–2 years, removing all serrated lesions ≥ 5 mm; surgery if not controllable', 'First-degree relatives: colonoscopy from 40 or 10 years before the index diagnosis'],
         ]) +
         callout('<b>WHO 2019 serrated polyposis criteria:</b> (1) ≥ 5 serrated lesions proximal to the rectum, all ≥ 5 mm, with ≥ 2 that are ≥ 10 mm; or (2) &gt; 20 serrated lesions of any size throughout the colon, with ≥ 5 proximal to the rectum. Counts are cumulative over colonoscopies.', 'info')),
        ('her-hamart', 'Hamartomatous', 'Hamartomatous polyposis syndromes',
         table(['Syndrome', 'Gene', 'Clues', 'Surveillance outline'], [
             ['<b>Peutz-Jeghers</b>', 'STK11', 'Mucocutaneous pigmentation (lips, buccal mucosa), small-bowel intussusception', 'EGD, colonoscopy and small-bowel imaging (capsule or MR enterography) from about age 8; breast, pancreas, gonadal cancer screening'],
             ['<b>Juvenile polyposis</b>', 'SMAD4, BMPR1A', '≥ 5 juvenile polyps; SMAD4 overlaps with hereditary hemorrhagic telangiectasia', 'Colonoscopy and EGD from about age 12–15, every 1–3 years'],
             ['<b>PTEN hamartoma (Cowden)</b>', 'PTEN', 'Macrocephaly, trichilemmomas, breast and thyroid cancer', 'Colonoscopy from 35, every 5 years or more often'],
         ])),
    ],
    sources=[
        ('Syngal S, et al. ACG clinical guideline: genetic testing and management of hereditary gastrointestinal cancer syndromes. Am J Gastroenterol 2015;110:223-262', '10.1038/ajg.2014.435'),
        ('Giardiello FM, et al. Guidelines on genetic evaluation and management of Lynch syndrome: a consensus statement by the US Multi-Society Task Force on Colorectal Cancer. Gastroenterology 2014;147:502-526', '10.1053/j.gastro.2014.04.001'),
        ('NCCN Guidelines: Genetic/Familial High-Risk Assessment: Colorectal, Endometrial, and Gastric (current version)', 'https://www.nccn.org/guidelines/category_2'),
    ])

BARI = dict(
    id='bari', spec='proc', before='tubes', title='Bariatric surgery complications',
    sum='Sleeve vs bypass problems, leaks, marginal ulcer, strictures, internal hernia, dumping, nutritional deficiencies',
    intro='Point-of-care reference for GI problems after metabolic and bariatric surgery. Use the <a href="anatomy.html">surgical anatomy explorer</a> to see the anatomy of each operation and how ERCP is done after Roux-en-Y gastric bypass.',
    chips=['ASGE bariatric endoscopy 2015', 'ASMBS nutrition 2019', 'Dumping syndrome consensus 2020'],
    sections=[
        ('bari-ops', 'First step', 'Know the operation',
         table(['Operation', 'How common', 'Problems to think of first'], [
             ['!<b>Sleeve gastrectomy</b>', 'Most common (about 6 in 10 US operations)', 'New or worse <b>GERD</b> and Barrett\'s esophagus, staple-line leak near the angle of His, stricture or twist of the sleeve'],
             ['!<b>Roux-en-Y gastric bypass</b>', 'About 1 in 4', '<b>Marginal ulcer</b>, gastrojejunal stricture, <b>internal hernia</b>, dumping and post-bypass hypoglycemia, deficiencies, no standard access to the papilla'],
             ['<b>Biliopancreatic diversion with duodenal switch, SADI-S</b>', 'Uncommon', 'Severe protein and fat-soluble vitamin deficiencies, diarrhea'],
             ['<b>Adjustable gastric band</b>', 'Now rare', 'Slippage, erosion, port problems, esophageal dilation'],
         ])),
        ('bari-acute', 'Urgent problems', 'Leaks, obstruction and internal hernia',
         cards([
             ('Anastomotic or staple-line leak', ['Usually within days to weeks', '<b>Tachycardia &gt; 120/min</b> can be the first sign; fever, pain, left shoulder pain', 'CT with oral contrast; low threshold for return to theatre', 'Endoscopic options: covered stents, internal drainage (double pigtail), clips, vacuum therapy']),
             ('Internal hernia after bypass', ['Intermittent postprandial or colicky pain, often months to years after surgery with weight loss', 'CT: mesenteric <b>swirl sign</b>, but CT can be normal between episodes', '<b>Low threshold for diagnostic laparoscopy</b>: strangulation risk', 'Do not attribute recurrent pain to "adhesions" without excluding this']),
             ('Other urgent causes', ['Perforated marginal ulcer (smokers, NSAIDs)', 'Acute gastric remnant distension (biliopancreatic limb obstruction): hiccups, pain, may perforate; needs decompression', 'Intussusception at the jejunojejunostomy', 'Pulmonary embolism is a leading cause of early death']),
         ], 'grid3')),
        ('bari-late', 'Later problems', 'Ulcers, strictures, reflux and stones',
         table(['Problem', 'Features', 'Management'], [
             ['!<b>Marginal ulcer</b> (bypass)', 'Epigastric pain, bleeding, stricture; risk: smoking, NSAIDs, diabetes, steroids', 'PPI as <b>opened capsule or orally disintegrating/suspension</b> (absorption is better), sucralfate, stop smoking and NSAIDs; endoscopy for persistent symptoms'],
             ['<b>Gastrojejunal stricture</b>', 'Progressive dysphagia and vomiting, usually 1–3 months after surgery', 'Endoscopic balloon dilation (to about 15 mm), repeated as needed'],
             ['<b>GERD after sleeve</b>', 'Heartburn, regurgitation; Barrett\'s can develop', 'PPI; EGD for symptoms and consider surveillance EGD; conversion to bypass for refractory reflux'],
             ['<b>Gallstones</b>', 'Rapid weight loss; up to about 1 in 3', 'Ursodiol prophylaxis for 6 months; after bypass, bile duct stones need laparoscopy-assisted ERCP, EUS-directed transgastric ERCP (EDGE) or enteroscopy-assisted ERCP'],
             ['<b>Weight regain</b>', 'Dilated gastrojejunal anastomosis or pouch', 'Lifestyle, anti-obesity medicines, endoscopic revision (transoral outlet reduction), surgical revision'],
             ['<b>Alcohol use disorder</b>', 'More common after bypass (faster, higher peak levels)', 'Screen and counsel'],
             ['<b>Oxalate kidney stones</b>', 'Fat malabsorption binds calcium, freeing oxalate', 'Calcium with meals, fluids, low-oxalate diet'],
         ])),
        ('bari-dumping', 'Dumping', 'Dumping syndrome and post-bariatric hypoglycemia',
         table(['Type', 'Timing', 'Symptoms', 'Management'], [
             ['<b>Early dumping</b>', 'Within ~1 hour of eating', 'Abdominal pain, cramping, diarrhea, bloating, flushing, palpitations, faintness (fluid shifts into the gut)', 'Small frequent meals; avoid simple sugars; protein and fiber; separate liquids from solids by ≥ 30 min; lie down after meals; octreotide if refractory'],
             ['!<b>Late dumping (hypoglycemia)</b>', '1–3 hours after eating', 'Sweating, tremor, confusion, loss of consciousness from insulin overshoot', 'Diet as above; <b>acarbose</b>; then octreotide, diazoxide or GLP-1 receptor antagonists in trials; feeding into the remnant stomach or reversal for severe cases'],
         ]) +
         p('Diagnosis: typical symptoms; Sigstad score; modified oral glucose tolerance test (hypoglycemia &lt; 50 mg/dL in the late phase, or heart rate rise ≥ 10/min in the first hour); continuous glucose monitoring.')),
        ('bari-nutr', 'Nutrition', 'Nutritional deficiencies and supplements',
         table(['Nutrient', 'Clinical picture', 'Routine supplement (ASMBS)'], [
             ['!<b>Thiamine (B1)</b>', 'Persistent vomiting → <b>Wernicke encephalopathy</b>, neuropathy; give thiamine <b>before</b> glucose', '≥ 12 mg/day in the multivitamin; IV 100–500 mg if vomiting or suspected deficiency'],
             ['<b>Iron</b>', 'Microcytic anemia (duodenum bypassed)', '45–60 mg elemental iron daily (menstruating women and bypass patients); IV iron often needed'],
             ['<b>Vitamin B12</b>', 'Macrocytic anemia, neuropathy (less intrinsic factor and acid)', '350–1000 µg oral daily, or 1000 µg IM monthly'],
             ['<b>Calcium and vitamin D</b>', 'Secondary hyperparathyroidism, bone loss', 'Calcium citrate 1200–1500 mg/day (1800–2400 after duodenal switch); vitamin D 3000 IU/day titrated to 25-OH D &gt; 30 ng/mL'],
             ['<b>Copper</b>', 'Anemia, neutropenia, myeloneuropathy that mimics B12 deficiency', 'In the multivitamin; check if neuropathy or cytopenias'],
             ['<b>Folate, zinc, vitamins A, E, K</b>', 'Night blindness (A), bleeding (K), rash and poor healing (zinc)', 'Multivitamin with minerals; higher doses after duodenal switch'],
         ]) +
         callout('Check nutritional labs every 3–6 months in the first year, then yearly. Avoid NSAIDs after bypass. Extended-release medicines may be absorbed unpredictably. Before endoscopy in patients on GLP-1 receptor agonists, see <a href="#endo-glp">GLP-1 receptor agonists and endoscopy</a>.', 'info')),
    ],
    sources=[
        ('ASGE Standards of Practice Committee; Evans JA, et al. The role of endoscopy in the bariatric surgery patient. Gastrointest Endosc 2015;81:1063-1072', '10.1016/j.gie.2014.09.044'),
        ('Mechanick JI, et al. Clinical practice guidelines for the perioperative nutrition, metabolic, and nonsurgical support of patients undergoing bariatric procedures: 2019 update. Surg Obes Relat Dis 2020;16:175-247', '10.1016/j.soard.2019.10.025'),
        ('Scarpellini E, et al. International consensus on the diagnosis and management of dumping syndrome. Nat Rev Endocrinol 2020;16:448-466', '10.1038/s41574-020-0357-5'),
    ])

if __name__ == '__main__':
    add_topics([DILI, IDA, MALAB, GSTONE, HERED, BARI])
