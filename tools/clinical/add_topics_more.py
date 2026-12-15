"""Second round of gap-filling clinical content.
New topics: surgery in cirrhosis, prescribing in liver disease, small-bowel tumors & enteroscopy,
indeterminate biliary strictures, intestinal failure & home parenteral nutrition.
New sections: IBD (perianal Crohn's, dysplasia surveillance, pre-biologic screening, transition of care),
HHT/LVAD bleeding (ida), hemobilia & hemosuccus (gib), amebiasis & HIV cholangiopathy (immuno),
FMT in practice (cdi), AUD treatment details (ah), lactose intolerance & low-FODMAP (cdiar),
breastfeeding (preg).
Idempotent: run `python3 tools/clinical/add_topics_more.py` from the repo root."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from topiclib import table, cards, callout, p, add_topics, add_section
from add_topics_gaps import add_source, sources_id

# ---------------------------------------------------------------- new topics
CIRSURG = dict(
    id='cirsurg', spec='liver', before='asc', title='Surgery &amp; procedures in cirrhosis',
    sum='Estimating risk (VOCAL-Penn, Mayo risk score, MELD, Child-Pugh), when to avoid elective surgery, optimizing before an operation, bleeding risk and procedures',
    intro='Point-of-care reference for a patient with cirrhosis who needs an operation or invasive procedure. Use with <a href="#topic-cirr">cirrhosis</a>, <a href="#topic-asc">ascites</a> and <a href="#topic-livdrug">prescribing in liver disease</a>. The VOCAL-Penn calculator is in this topic\'s risk section.',
    chips=['AGA expert review 2019 (Northup)', 'VOCAL-Penn 2021'],
    sections=[
        ('csx-risk', 'Estimate risk', 'Who is at risk and how much',
         p('Surgical risk in cirrhosis comes from <b>liver function</b> (bilirubin, albumin, INR), <b>portal hypertension</b> (ascites, varices, low platelets), the <b>type of operation</b>, whether it is an <b>emergency</b>, and general fitness (ASA class, frailty, sarcopenia). Open abdominal and cardiothoracic operations carry the most risk; hernia repair, laparoscopic and superficial procedures much less.') +
         table(['Tool', 'Inputs', 'Use'], [
             ['!<b>VOCAL-Penn</b> (2021)', 'Age, ASA class, surgery category, emergency, NAFLD/MASLD etiology, albumin, platelets, bilirubin, BMI &ge; 30', 'Best-calibrated model for 30-, 90- and 180-day mortality; includes the type of surgery. Official calculator: vocalpennscore.com'],
             ['<b>Mayo risk score</b> (2007)', 'Age, ASA class, INR, bilirubin, creatinine, etiology', 'Widely used, but overestimates mortality in modern cohorts'],
             ['<b>MELD / MELD-Na</b>', 'Bilirubin, INR, creatinine, sodium', 'Mortality rises roughly 1–2% per MELD point above about 8; MELD &lt; 10 usually acceptable for elective surgery, 10–15 caution, &gt; 15 avoid elective surgery'],
             ['<b>Child-Pugh</b>', 'Bilirubin, albumin, INR, ascites, encephalopathy', 'Older series of abdominal surgery: about 10% (A), 30% (B), 80% (C) mortality; modern figures are lower but the gradient holds'],
         ]) +
         callout('Scores do not capture frailty, sarcopenia, cardiopulmonary disease or the centre\'s experience. Use them to start a shared decision, not to replace it.')),
        ('csx-decide', 'Decide', 'When to operate, delay or avoid',
         table(['Situation', 'Advice'], [
             ['!<b>Avoid elective surgery</b>', 'Acute liver failure, acute alcohol-associated hepatitis, acute viral hepatitis, Child-Pugh C, MELD &gt; 15–20 without a transplant plan, uncontrolled ascites or encephalopathy, severe coagulopathy with active bleeding'],
             ['Delay and optimize', 'Recent decompensation, active alcohol use, AKI, hyponatremia, malnutrition; reassess after treatment'],
             ['Proceed with care', 'Compensated Child-Pugh A, MELD &lt; 10, low-risk operation; plan at a centre with hepatology support'],
             ['Transplant candidate', 'Discuss with the transplant centre first: transplant may come before, with, or instead of the operation; avoid adhesions in the right upper quadrant where possible'],
             ['Umbilical hernia with ascites', 'Control ascites first (diuretics, large-volume paracentesis or TIPS), then elective repair: emergency repair after rupture or incarceration carries much higher mortality'],
             ['Cholecystectomy', 'Laparoscopic in Child-Pugh A–B; for high-risk patients with cholecystitis, percutaneous or EUS-guided gallbladder drainage'],
         ])),
        ('csx-prep', 'Before &amp; after', 'Preparing the patient',
         cards([
             ('Before surgery', ['Control ascites; consider pre-operative TIPS for selected patients facing abdominal surgery with significant portal hypertension (evidence limited)',
                                 'Treat encephalopathy (lactulose, rifaximin); correct hypokalemia and hyponatremia slowly',
                                 'Nutrition: protein 1.2–1.5 g/kg/day, late-evening snack; avoid long fasts',
                                 'Stop alcohol; screen for withdrawal risk',
                                 'Varices: band or continue non-selective beta-blocker as indicated',
                                 'Echocardiogram if cardiac surgery or suspected portopulmonary hypertension']),
             ('Coagulation', ['INR does not measure bleeding risk in cirrhosis (rebalanced hemostasis); do not give plasma to "correct" INR before procedures',
                              'Consider platelets if &lt; 50,000/µL for high-risk procedures, fibrinogen if &lt; 120 mg/dL; viscoelastic tests (TEG/ROTEM) guide transfusion',
                              'Thrombopoietin receptor agonists (avatrombopag, lusutrombopag) can raise platelets before a scheduled procedure',
                              'Patients with cirrhosis also clot: give VTE prophylaxis after surgery']),
             ('After surgery', ['Watch for ascites leak, AKI, encephalopathy, infection and liver decompensation',
                                'Albumin with large-volume paracentesis; avoid NSAIDs and nephrotoxins',
                                'Pain: acetaminophen up to 2 g/day, cautious short-acting opioids, avoid benzodiazepines',
                                'Early mobilization and enteral feeding']),
             ('Procedure bleeding risk', ['Low risk: paracentesis, thoracentesis, diagnostic EGD, banding, colonoscopy without polypectomy',
                                          'High risk: liver biopsy, polypectomy &gt; 1 cm, ERCP sphincterotomy, PEG, major surgery',
                                          'Paracentesis is safe without routine plasma or platelets']),
         ])),
    ],
    sources=[
        ('Northup PG et al. AGA clinical practice update on surgical risk assessment and perioperative management in cirrhosis. Clin Gastroenterol Hepatol 2019', '10.1016/j.cgh.2018.09.043'),
        ('Mahmud N et al. Risk prediction models for post-operative mortality in patients with cirrhosis (VOCAL-Penn). Hepatology 2021', '10.1002/hep.31558'),
    ])

LIVDRUG = dict(
    id='livdrug', spec='liver', before='dili', title='Prescribing in liver disease',
    sum='Acetaminophen, NSAIDs, opioids, sedatives and sleep aids, statins, anticoagulants, antibiotics and other common drugs in cirrhosis',
    intro='Point-of-care reference for choosing and dosing drugs in chronic liver disease, especially cirrhosis. Liver injury caused by a drug is in <a href="#topic-dili">drug-induced liver injury</a>; surgery and procedures in <a href="#topic-cirrsurg">surgery in cirrhosis</a>.'.replace('topic-cirrsurg', 'topic-cirsurg'),
    chips=['Lewis &amp; Stine 2013', 'AASLD cirrhosis guidance'],
    sections=[
        ('ldr-rules', 'Principles', 'How cirrhosis changes drugs',
         cards([
             ('What changes', ['<b>Less first-pass metabolism</b> (shunting): more oral drug reaches the circulation (e.g. opioids, beta-blockers)',
                               '<b>Low albumin</b>: more free drug for highly protein-bound medicines',
                               '<b>Reduced CYP450 activity</b>: longer half-life; glucuronidation is relatively preserved',
                               '<b>Kidney function overestimated</b> by creatinine (low muscle mass)',
                               'Greater brain sensitivity: sedatives and opioids precipitate encephalopathy']),
             ('Practical rules', ['Start low, go slow; lengthen dosing intervals',
                                  'Use Child-Pugh class for label dose adjustments',
                                  'Avoid drugs that cause kidney injury, GI bleeding, infection or confusion',
                                  'Most hepatotoxic drugs are not more toxic just because cirrhosis is present, but a liver injury is tolerated less well',
                                  'Re-check medicines at every decompensation']),
         ])),
        ('ldr-table', 'Drug by drug', 'Common drugs in cirrhosis',
         table(['Drug / class', 'Advice in cirrhosis'], [
             ['!<b>Acetaminophen</b>', 'First choice for pain. Up to <b>2 g/day</b> in cirrhosis (many use 2–3 g/day short term when not drinking); lower if active alcohol use or malnutrition'],
             ['!<b>NSAIDs</b>', '<b>Avoid</b> with ascites or decompensation: kidney injury, diuretic resistance, hepatorenal syndrome, GI bleeding. Topical diclofenac acceptable for local pain'],
             ['<b>Opioids</b>', 'Use lowest dose, short course, with laxatives. Prefer hydromorphone or fentanyl at reduced doses; oxycodone at low dose with longer intervals. <b>Avoid</b> codeine and tramadol (unpredictable, seizures), morphine (accumulates, especially with kidney injury), meperidine'],
             ['<b>Benzodiazepines</b>', 'Avoid outside alcohol withdrawal; if needed use lorazepam or oxazepam (glucuronidated, no active metabolites)'],
             ['<b>Sleep</b>', 'Avoid zolpidem and sedating antihistamines; melatonin or low-dose trazodone with care; hydroxyzine studied in small trials'],
             ['<b>Statins</b>', 'Safe and probably beneficial in compensated cirrhosis; avoid or use low dose in decompensated Child-Pugh C (myopathy)'],
             ['<b>Anticoagulants</b>', 'Child-Pugh A: DOACs or warfarin. Child-Pugh B: apixaban, dabigatran or edoxaban with caution; avoid rivaroxaban. Child-Pugh C: avoid DOACs; low-molecular-weight heparin or warfarin. INR is unreliable for warfarin dosing if baseline INR is raised'],
             ['<b>Antiplatelets</b>', 'Use when clearly indicated (e.g. coronary stent); weigh variceal bleeding risk'],
             ['<b>PPIs</b>', 'Use only for a clear indication: long-term use is linked to SBP and encephalopathy'],
             ['<b>Antibiotics</b>', 'Avoid aminoglycosides (kidney injury); caution with amoxicillin-clavulanate (cholestatic DILI) and nitrofurantoin; fluoroquinolones prolong QT'],
             ['<b>Diabetes drugs</b>', 'Metformin in compensated cirrhosis with normal kidney function; insulin in decompensated disease; GLP-1 agonists useful in MASLD'],
             ['<b>ACE inhibitors / ARBs</b>', 'Avoid with ascites (hypotension, kidney injury)'],
             ['<b>Gabapentinoids, antidepressants</b>', 'Reduce gabapentin by kidney function; sertraline or escitalopram at lower doses; avoid duloxetine in significant liver disease'],
         ]) +
         callout('Check a specific drug in LiverTox and the product label; this table gives the usual approach, not every exception.')),
    ],
    sources=[
        ('Lewis JH, Stine JG. Review article: prescribing medications in patients with cirrhosis - a practical guide. Aliment Pharmacol Ther 2013', '10.1111/apt.12324'),
        ('LiverTox (NIH): clinical and research information on drug-induced liver injury', 'https://www.ncbi.nlm.nih.gov/books/NBK547852/'),
    ])

SBT = dict(
    id='sbt', spec='lower', before='crc', title='Small-bowel tumors &amp; enteroscopy',
    sum='Adenocarcinoma, neuroendocrine tumors, lymphoma, GIST and polyposis; capsule endoscopy vs balloon or spiral enteroscopy, CT/MR enterography',
    intro='Point-of-care reference for small-bowel tumors and for choosing how to look at the small bowel. Occult bleeding work-up is in <a href="#topic-ida">iron deficiency anemia</a> and <a href="#topic-gib">GI bleed</a>; polyposis syndromes in <a href="#topic-hered">hereditary GI cancer</a>.',
    chips=['ESGE small-bowel guideline 2022'],
    sections=[
        ('sbt-types', 'Tumor types', 'Small-bowel tumors at a glance',
         table(['Tumor', 'Typical site &amp; clues', 'Diagnosis', 'Treatment'], [
             ['!<b>Neuroendocrine tumor</b> (most common)', 'Distal ileum; often multiple; mesenteric mass with desmoplasia; carcinoid syndrome only with liver metastases (flushing, diarrhea, right heart valve disease)', 'CT/MR enterography, <sup>68</sup>Ga-DOTATATE PET, chromogranin A, urine 5-HIAA', 'Resection with mesenteric lymphadenectomy; somatostatin analogs for metastatic or functional disease'],
             ['<b>Adenocarcinoma</b>', 'Duodenum and jejunum; risk with Crohn\'s, celiac disease, FAP, Lynch, Peutz-Jeghers', 'Endoscopy with biopsy; CT staging', 'Segmental resection or Whipple; chemotherapy as for colon cancer'],
             ['<b>Lymphoma</b>', 'Ileum (B-cell); jejunum in celiac disease (enteropathy-associated T-cell lymphoma); immunodeficiency', 'Biopsy with flow cytometry; PET-CT', 'Chemotherapy; surgery for perforation or obstruction'],
             ['<b>GIST</b>', 'Jejunum or ileum; submucosal; bleeding (ulcerated); KIT or PDGFRA mutation', 'CT; EUS-guided biopsy when reachable', 'Resection; imatinib for high-risk or metastatic disease'],
             ['<b>Metastases</b>', 'Melanoma (most common), lung, breast, kidney', 'History, PET-CT', 'Palliative resection for bleeding or obstruction'],
             ['Benign: hamartoma, adenoma, lipoma', 'Peutz-Jeghers polyps (intussusception), FAP duodenal adenomas', 'Enteroscopy, capsule', 'Endoscopic removal; surveillance'],
         ]) +
         callout('Small-bowel tumors often present late with intermittent obstruction, intussusception in adults, occult bleeding or weight loss. An adult intussusception needs a cause found.')),
        ('sbt-tools', 'Choose the test', 'Capsule, enteroscopy or imaging',
         table(['Test', 'Strengths', 'Limits'], [
             ['!<b>Capsule endoscopy</b>', 'First test for suspected small-bowel bleeding (ideally within 48 h of overt bleeding) and iron deficiency anemia; views the whole small bowel; non-invasive', 'No biopsy or treatment; misses some submucosal tumors; <b>retention</b> risk with strictures (use a patency capsule in Crohn\'s or obstruction symptoms)'],
             ['<b>Device-assisted enteroscopy</b> (single- or double-balloon, spiral)', 'Biopsy, tattoo, argon plasma coagulation, polypectomy, dilation, foreign body removal, ERCP in altered anatomy', 'Long procedure, sedation; antegrade (by mouth) or retrograde (through the colon) chosen from capsule transit time'],
             ['<b>Push enteroscopy</b>', 'Proximal jejunum (about 60 cm beyond the ligament of Treitz)', 'Limited depth'],
             ['<b>CT or MR enterography</b>', 'Masses, wall thickening, strictures, extra-luminal disease; before capsule if obstruction suspected; tumors missed by capsule', 'Misses flat vascular lesions'],
             ['<b>CT angiography</b>', 'Active overt bleeding (&ge; about 0.3 mL/min); guides embolization', 'Contrast load'],
             ['Intraoperative enteroscopy', 'Last resort for obscure bleeding', 'Invasive'],
         ]) +
         cards([
             ('Typical pathway (suspected small-bowel bleeding)', ['Repeat EGD and colonoscopy if first ones were incomplete',
                                                                   'Capsule endoscopy (CT enterography first if obstruction risk)',
                                                                   'Positive: device-assisted enteroscopy to treat or biopsy',
                                                                   'Negative and stable: iron and observe; repeat if rebleeding']),
             ('Clues on capsule that suggest a tumor', ['Mass or bulge with mucosal break', 'Delayed transit at one site', 'Bleeding from a submucosal-looking lesion', 'Capsule retention (itself a reason to operate or retrieve)']),
         ])),
    ],
    sources=[
        ('Pennazio M et al. Small-bowel capsule endoscopy and device-assisted enteroscopy: ESGE guideline update 2022. Endoscopy 2023', '10.1055/a-1973-3796'),
    ])

BSTRICT = dict(
    id='bstrict', spec='panc', before='aip', title='Indeterminate biliary strictures',
    sum='Extrahepatic vs perihilar strictures, ERCP brushings, FISH, cholangioscopy with biopsy, EUS-FNB; telling cholangiocarcinoma from PSC and IgG4 disease',
    intro='Point-of-care reference for a bile duct narrowing without a clear cause. Related: <a href="#topic-cbd">bile duct stones &amp; cholangitis</a>, <a href="#topic-psc">PSC</a>, <a href="#topic-aip">autoimmune pancreatitis &amp; IgG4 disease</a>, <a href="#topic-onc">GI oncology</a>.',
    chips=['ACG biliary strictures guideline 2023'],
    sections=[
        ('bst-causes', 'Causes', 'What a stricture can be',
         table(['Malignant', 'Benign'], [
             ['Cholangiocarcinoma (perihilar or distal)', 'Post-operative (cholecystectomy injury, liver transplant anastomosis)'],
             ['Pancreatic adenocarcinoma (distal CBD)', 'Chronic pancreatitis (distal CBD, smooth tapering)'],
             ['Gallbladder cancer, ampullary cancer', 'PSC (dominant stricture)'],
             ['Hepatocellular carcinoma, metastases, lymphoma (nodes at the hilum)', 'IgG4-related sclerosing cholangitis'],
             ['', 'Ischemic, stones (Mirizzi), infection (recurrent pyogenic, HIV, parasites), radiation'],
         ]) +
         callout('<b>Most strictures without a mass are still malignant</b>, especially in older adults with painless jaundice and weight loss. Keep suspicion high until proven otherwise.', 'warn')),
        ('bst-work', 'Work-up', 'Step-by-step diagnosis',
         table(['Step', 'Details'], [
             ['1. Imaging before ERCP', '<b>MRCP</b> plus contrast CT or MRI (pancreas protocol): level of stricture, mass, vascular invasion, nodes. Image before stenting (stents cause artifact and inflammation)'],
             ['2. Labs', 'LFTs, CA 19-9 (raised by cholestasis and cholangitis; repeat after drainage), IgG4 (a raised level supports but does not prove IgG4 disease)'],
             ['!3. Tissue: distal (extrahepatic) stricture', '<b>EUS with fine-needle biopsy</b> first: high accuracy, also stages and samples a pancreatic mass'],
             ['!3. Tissue: perihilar stricture', 'ERCP with <b>brush cytology</b> plus <b>FISH</b> (polysomy raises sensitivity) and intraductal biopsy; <b>cholangioscopy</b> with targeted biopsy if still indeterminate. Avoid EUS-FNA of a perihilar mass in transplant candidates (seeding risk)'],
             ['4. Drainage', 'Plastic or fully covered metal stent for distal strictures; drain the liver segments that matter for hilar strictures (avoid contrast into undrained ducts)'],
             ['5. Still unclear', 'Repeat sampling, cholangioscopy, multidisciplinary review; surgery in fit patients when suspicion is high'],
         ]) +
         cards([
             ('Yield of sampling', ['Brush cytology: sensitivity about 45%, specificity near 100%', 'Adding FISH raises sensitivity to about 60–70%',
                                    'Cholangioscopy-guided biopsy: sensitivity about 70–75%', 'Combining methods gives the best yield']),
             ('Cholangioscopy features of cancer', ['Tortuous, dilated "tumor vessels"', 'Irregular nodules or papillary projections', 'Infiltrative ulcerated stricture', 'Friable tissue']),
         ])),
        ('bst-diff', 'Tell them apart', 'Cholangiocarcinoma vs PSC vs IgG4 cholangitis',
         table(['Feature', 'Cholangiocarcinoma', 'PSC', 'IgG4-related sclerosing cholangitis'], [
             ['Patient', 'Older; PSC is a risk', 'Younger man with IBD (UC)', 'Older man; often autoimmune pancreatitis or other organ involvement'],
             ['Cholangiogram', 'Single irregular stricture, shouldering, upstream dilation', 'Multifocal short strictures with beading, "pruned tree"', 'Long smooth strictures, distal CBD and hilum; segmental with prestenotic dilation'],
             ['Serum', 'CA 19-9 often high (not specific)', 'IgG4 normal or mildly raised', 'IgG4 often &gt; 2× normal'],
             ['Tissue', 'Adenocarcinoma', 'Periductal "onion-skin" fibrosis', 'IgG4-positive plasma cells, storiform fibrosis, obliterative phlebitis'],
             ['!Steroid response', 'None', 'None', '<b>Rapid</b> improvement (2–4 weeks); confirms diagnosis'],
         ]) +
         callout('A new dominant stricture or rising CA 19-9 in PSC is cholangiocarcinoma until proven otherwise: ERCP with brushings and FISH. Never give a steroid trial for "IgG4 disease" before malignancy has been looked for properly.')),
    ],
    sources=[
        ('Elmunzer BJ et al. ACG clinical guideline: diagnosis and management of biliary strictures. Am J Gastroenterol 2023', '10.14309/ajg.0000000000002190'),
    ])

IFAIL = dict(
    id='ifail', spec='proc', before='obes', title='Intestinal failure &amp; home parenteral nutrition',
    sum='Types I–III intestinal failure, short bowel anatomy, home PN, catheter infections, intestinal failure-associated liver disease (IFALD), teduglutide, intestinal transplant',
    intro='Point-of-care reference for chronic intestinal failure: the gut can no longer absorb enough fluid or nutrients without IV support. Medical care of short bowel is in <a href="#mal-sbs">malabsorption: short bowel</a>; PN prescribing basics in <a href="#nut-pn">nutrition: parenteral nutrition</a>.',
    chips=['ESPEN chronic intestinal failure 2023'],
    sections=[
        ('ifl-def', 'Define', 'Types and causes',
         table(['Type', 'Time course', 'Example'], [
             ['Type I', 'Acute, short, self-limiting', 'Post-operative ileus'],
             ['Type II', 'Prolonged acute, weeks to months, often septic or metabolic', 'Anastomotic leak, fistulas, abdominal catastrophe'],
             ['!Type III', '<b>Chronic</b>: months to years, needs home PN', 'Short bowel syndrome (&lt; 200 cm small bowel), dysmotility (CIPO), extensive mucosal disease, radiation enteritis'],
         ]) +
         cards([
             ('Short bowel anatomy and need for PN', ['End jejunostomy &lt; 100 cm: usually needs long-term PN (large fluid and sodium losses)',
                                                      'Jejunum-colon anastomosis &lt; 60 cm: usually needs PN',
                                                      'Jejunum-ileum-colon &lt; 35 cm: usually needs PN',
                                                      'Colon in continuity improves absorption (salvages energy from fatty acids, slows transit)']),
             ('Most common causes in adults', ['Crohn\'s disease (multiple resections)', 'Mesenteric ischemia', 'Surgical complications', 'Radiation enteritis', 'Volvulus, trauma']),
         ])),
        ('ifl-hpn', 'Home PN', 'Running home parenteral nutrition',
         cards([
             ('Set-up', ['Manage in a specialist intestinal failure centre with a multidisciplinary team',
                         'Tunneled central catheter (Hickman, Broviac) or port; avoid PICCs for long-term use when possible',
                         'Cycle PN overnight (10–14 h) to free daytime',
                         'Train patient or carer in aseptic catheter care']),
             ('Monitor', ['Weight, urine output (&gt; 1 L/day), sodium in urine (&gt; 20 mmol/L means adequate replacement)',
                          'Electrolytes, magnesium, glucose, LFTs, triglycerides',
                          'Trace elements and vitamins every 6–12 months (zinc, copper, selenium, manganese, vitamins A, D, E, B12)',
                          'Bone density (metabolic bone disease is common)']),
         ]) +
         table(['Complication', 'Key points'], [
             ['!<b>Catheter-related bloodstream infection</b>', 'Fever or rigors during infusion; paired blood cultures (catheter and peripheral); try to save the catheter with antibiotics and lock therapy unless <i>S. aureus</i>, <i>Pseudomonas</i>, fungi or tunnel infection. Prevent with taurolidine or ethanol locks'],
             ['Catheter occlusion or thrombosis', 'Alteplase for occlusion; anticoagulate for vein thrombosis; protect venous access (it is limited)'],
             ['Dehydration, kidney stones', 'Oxalate stones with colon in continuity (low-oxalate, low-fat diet, calcium with meals)'],
             ['D-lactic acidosis', 'Confusion and ataxia after carbohydrate loads with colon in continuity; restrict simple sugars, give antibiotics'],
         ])),
        ('ifl-ifald', 'Liver', 'Intestinal failure-associated liver disease (IFALD)',
         p('IFALD ranges from steatosis and cholestasis to fibrosis and cirrhosis. It is more common with very short bowel, sepsis, overfeeding and soybean lipid emulsions, and is worse in children.') +
         table(['Step', 'Action'], [
             ['Look for other causes', 'Biliary obstruction, gallstones (common with PN), drugs, viral hepatitis'],
             ['!Treat sepsis', 'Catheter infections drive cholestasis'],
             ['Adjust PN', 'Avoid overfeeding (glucose &lt; 4–5 mg/kg/min); cycle PN; limit soybean lipid to &lt; 1 g/kg/day; switch to mixed (SMOF) or fish-oil emulsions'],
             ['Use the gut', 'Keep or restart oral or enteral feeding to stimulate bile flow; restore continuity (reconnect stoma) where possible'],
             ['Refer', 'Progressive cholestasis (bilirubin &gt; 3 mg/dL persistently) or portal hypertension: intestinal (or combined liver-intestine) transplant assessment'],
         ])),
        ('ifl-adapt', 'Reduce PN', 'Adaptation, GLP-2 and transplant',
         cards([
             ('Promote adaptation', ['Intestine adapts over 1–2 years after resection', 'Oral rehydration solution (sodium about 90 mmol/L); limit hypotonic and hypertonic drinks',
                                     'High-dose PPI early (gastric hypersecretion); loperamide, codeine to slow transit', 'Treat SIBO and bile acid diarrhea']),
             ('Teduglutide (GLP-2 analog)', ['For adults with SBS stable on PN', 'Increases villus height and absorption; many reduce PN volume and some stop it',
                                             'Colonoscopy before starting and during use (polyps); avoid with active GI cancer', 'Watch for obstruction and fluid overload']),
             ('Surgery', ['Restore continuity; lengthening (STEP, Bianchi) in dilated bowel', 'Intestinal transplant for life-threatening PN complications: loss of central venous access, IFALD, recurrent severe line sepsis']),
         ])),
    ],
    sources=[
        ('Pironi L et al. ESPEN guideline on chronic intestinal failure in adults - update 2023. Clin Nutr 2023', '10.1016/j.clnu.2023.07.019'),
    ])

# ---------------------------------------------------------------- new sections in existing topics
PERI = (cards([
    ('Classify the fistula', ['<b>Simple</b>: low (superficial or low intersphincteric or trans-sphincteric), one external opening, no abscess, no rectovaginal fistula, no anorectal stricture',
                              '<b>Complex</b>: high, multiple openings, abscess, rectovaginal, stricture, or active proctitis',
                              'Pelvic MRI (with EUA when complex) maps tracts and abscesses']),
    ('Combined approach', ['<b>Drain sepsis first</b>: examination under anesthesia, abscess drainage, loose (non-cutting) seton',
                           'Then start medical therapy; remove seton once fistula drainage stops on therapy (often after induction)',
                           'Antibiotics (ciprofloxacin, metronidazole) for symptoms and as an adjunct, not alone']),
]) + table(['Therapy', 'Role'], [
    ['!<b>Infliximab</b>', 'Best evidence for fistula closure (ACCENT II). Higher trough levels (often &gt; 10–20 µg/mL) linked to healing; combine with a thiopurine'],
    ['Adalimumab', 'Alternative anti-TNF; consider dose escalation'],
    ['Ustekinumab, vedolizumab, risankizumab, upadacitinib', 'Evidence from trial subgroups; options after anti-TNF failure'],
    ['Surgery', 'Fistulotomy for simple low fistulas without proctitis; advancement flap, LIFT for selected complex fistulas once proctitis controlled'],
    ['Refractory', 'Fecal diversion; proctectomy for severe refractory disease. Darvadstrocel (stem cells) availability varies'],
]) + callout('Rectovaginal fistula and anorectal stricture are hard to treat: plan with a colorectal surgeon experienced in IBD. Persistent perianal disease raises the risk of anal and fistula-associated cancer.'))

DYSP = (table(['Item', 'Practice'], [
    ['Who', 'UC beyond the rectum, or Crohn\'s colitis involving &ge; 1/3 of the colon'],
    ['When to start', '8 years after symptom onset; at diagnosis (then yearly) with PSC'],
    ['!Intervals', '<b>Yearly</b>: PSC, prior dysplasia, stricture, extensive active inflammation, first-degree relative with CRC under 50. <b>Every 2–3 years</b>: mild inflammation, post-inflammatory polyps, family history over 50. <b>Every 5 years</b>: sustained remission with no risk factors (some societies use 3–5 years)'],
    ['Technique', 'High-definition colonoscopy in remission with good bowel prep; <b>dye spray</b> (methylene blue or indigo carmine) or <b>virtual chromoendoscopy</b> with targeted biopsies; random biopsies (4 every 10 cm) still advised with PSC, prior dysplasia, tubular colon or limited visibility'],
]) + table(['Finding', 'Management'], [
    ['!<b>Visible dysplasia, endoscopically resectable</b>, clear margins', 'Complete endoscopic resection (EMR or ESD) and biopsies around the site; surveillance in 3–6 months, then yearly'],
    ['Visible lesion not resectable, or with invasive cancer', 'Colectomy'],
    ['<b>Invisible dysplasia</b> (random biopsy)', 'Confirm with a GI pathologist; repeat chromoendoscopy by an experienced endoscopist in 3–6 months. Multifocal or high-grade invisible dysplasia: colectomy'],
    ['Indefinite for dysplasia', 'Treat inflammation and repeat within 3–12 months'],
    ['Stricture in UC', 'Assume cancer until proven otherwise: multiple biopsies, imaging, surgical review'],
]) + callout('Use the SCENIC descriptors (polypoid, non-polypoid, distinct or indistinct borders) to report lesions.'))

PREBIO = (table(['Screen', 'Test', 'If positive'], [
    ['!<b>Latent TB</b>', 'IGRA (preferred) or tuberculin skin test before anti-TNF, JAK inhibitor and most biologics; chest x-ray if positive or high risk. Re-test yearly if exposure risk continues', 'Start TB treatment (isoniazid 9 months, rifampin 4 months or isoniazid-rifapentine 3 months) and begin the biologic after at least 1 month (many wait until completion)'],
    ['!<b>Hepatitis B</b>', 'HBsAg, anti-HBc, anti-HBs', 'HBsAg+: antiviral prophylaxis (entecavir or tenofovir) before and for 6–12 months after therapy. HBsAg-, anti-HBc+: monitor HBV DNA every 1–3 months or give prophylaxis (especially with high-dose steroids or B-cell depleting drugs)'],
    ['Hepatitis C, HIV', 'Anti-HCV, HIV test', 'Treat HCV; coordinate with infectious diseases'],
    ['Varicella, measles', 'Serology if no clear history or vaccination', 'Give live vaccines &ge; 4 weeks before immunosuppression'],
    ['TPMT / NUDT15', 'Genotype or enzyme activity before thiopurines', 'Reduce dose or avoid if low activity'],
    ['Pregnancy, malignancy history', 'Pregnancy test before methotrexate, JAK and S1P drugs; review recent cancer', 'Choose therapy accordingly'],
    ['Baseline labs', 'CBC, CMP, lipids (JAK inhibitors), ECG (S1P modulators), eye exam if diabetic or uveitis history (S1P)', ''],
]) + cards([
    ('Vaccines (inactivated, any time)', ['Influenza yearly', 'Pneumococcal (PCV20 or PCV21)', 'Recombinant zoster (Shingrix) &ge; 19 years if on or starting immunosuppression',
                                          'Hepatitis A and B if non-immune', 'HPV through age 26 (up to 45 shared decision)', 'COVID-19, RSV per current schedule']),
    ('Live vaccines', ['MMR, varicella, yellow fever, live typhoid: avoid on immunosuppression',
                       'Give &ge; 4 weeks before starting; wait about 3 months after stopping biologics (1 month after steroids)']),
]))

TRANS = (p('Moving from pediatric to adult IBD care is a high-risk period for missed visits, non-adherence and flares. Plan a gradual, structured transition starting in early adolescence.') +
         cards([
             ('Readiness skills', ['Name diagnosis, extent and medicines with doses', 'Book appointments, order refills, call the team', 'Understand insurance and consent', 'Talk alone with the clinician for part of each visit']),
             ('Process', ['Start discussing at about age 12–14; transfer typically at 18–21', 'Use a readiness checklist (e.g. TRAQ)', 'Written transfer summary: phenotype, surgeries, drug history and failures, TDM levels, growth, vaccines, psychosocial issues',
                          'Joint clinic or overlapping visit with pediatric and adult teams if possible', 'Confirm the first adult visit happened']),
             ('Adult team priorities', ['Fertility, pregnancy and contraception counseling', 'Mental health, alcohol, smoking and drug use', 'Bone health and growth catch-up', 'Cancer surveillance start dates', 'Work, college and travel planning']),
         ]))

HHT = (table(['Condition', 'Key features', 'Management'], [
    ['!<b>Hereditary hemorrhagic telangiectasia</b> (HHT)', 'Autosomal dominant (ENG, ACVRL1, SMAD4 with juvenile polyposis). Curaçao criteria: nosebleeds, skin/mucosal telangiectasias, visceral AVMs (lung, liver, brain, GI), first-degree relative. GI bleeding mostly from stomach and small bowel, after age 50', 'Iron (often IV) and transfusion to target; EGD (and capsule if anemia out of proportion) when anemic; APC for bleeding lesions (avoid excessive repeat ablation). <b>Systemic therapy</b> for moderate-severe bleeding: <b>bevacizumab</b> IV, or tranexamic acid, pomalidomide or thalidomide, octreotide. Screen for lung and brain AVMs'],
    ['!<b>LVAD bleeding</b>', 'Up to about 1 in 4 patients; acquired von Willebrand syndrome (shear stress), low pulsatility causing angioectasias, plus anticoagulation and antiplatelets; mostly upper GI and small bowel', 'Coordinate with cardiology: hold or reduce antithrombotics as safe; EGD, colonoscopy, then capsule/enteroscopy; APC for angioectasias. Prevent recurrence: <b>octreotide</b>, thalidomide, or digoxin (small studies); review pump speed'],
    ['Heyde syndrome', 'Aortic stenosis with angioectasia bleeding (acquired von Willebrand)', 'Aortic valve replacement (TAVR) often stops bleeding'],
    ['Chronic kidney disease, von Willebrand disease', 'Angioectasias with platelet dysfunction', 'Optimize dialysis, desmopressin; treat lesions'],
]) + callout('In HHT, avoid liver biopsy if liver AVMs are possible, and give antibiotic prophylaxis before procedures if lung AVMs are present (paradoxical embolism).'))

HEMOB = (table(['', 'Hemobilia', 'Hemosuccus pancreaticus'], [
    ['Definition', 'Bleeding into the bile ducts', 'Bleeding into the pancreatic duct, out through the ampulla'],
    ['!Causes', '<b>Iatrogenic</b> most common: liver biopsy, percutaneous biliary drainage, TIPS, cholecystectomy, ERCP with stent or sphincterotomy; trauma; tumors; hepatic artery aneurysm; gallstones', 'Splenic artery (or gastroduodenal) <b>pseudoaneurysm</b> from chronic or acute pancreatitis or pseudocyst; pancreatic tumor; after pancreatic procedures'],
    ['Presentation', 'Quincke triad: GI bleed (melena), right upper quadrant pain (biliary colic), jaundice; may occur days to weeks after the procedure', 'Intermittent GI bleeding with epigastric pain in a patient with pancreatitis; endoscopy may be normal between bleeds'],
    ['Diagnosis', 'Side-viewing duodenoscope shows blood from the papilla; CT angiography; clots in the bile duct (cholangitis, pancreatitis)', 'CT angiography (pseudoaneurysm); blood from the papilla on side-viewing duodenoscopy'],
    ['!Treatment', '<b>Transarterial embolization</b> first line for arterial bleeding; ERCP to clear clots and stent; surgery if embolization fails', '<b>Angiographic embolization</b> (coils, stent graft) first line; surgery (distal pancreatectomy) if it fails or patient unstable'],
]) + callout('Massive upper GI bleed with a "normal" EGD in a patient with pancreatitis or recent liver intervention: use a side-viewing scope to look at the papilla and get a CT angiogram.'))

AMEBA = (table(['', 'Amebiasis (<i>Entamoeba histolytica</i>)', 'HIV cholangiopathy'], [
    ['Who', 'Travel or residence in endemic areas (Mexico, India, Africa, Central and South America), men who have sex with men, institutional settings', 'Advanced HIV with CD4 &lt; 100/µL; now rare with antiretroviral therapy'],
    ['!Presentation', '<b>Colitis</b>: bloody diarrhea, abdominal pain, can mimic IBD (avoid steroids); ameboma (mass); toxic megacolon. <b>Liver abscess</b>: fever, right upper quadrant pain, single right-lobe abscess, often months after travel, many without diarrhea', 'Right upper quadrant pain, raised ALP, fever; jaundice uncommon. Pathogens: <i>Cryptosporidium</i>, CMV, microsporidia, <i>Cyclospora</i>, MAC'],
    ['Diagnosis', 'Stool antigen or PCR (microscopy cannot separate <i>E. histolytica</i> from <i>E. dispar</i>); serology for liver abscess (positive in most); colonoscopy: flask-shaped ulcers', 'Ultrasound or MRCP; ERCP: papillary stenosis, sclerosing cholangitis-like strictures, or long extrahepatic stricture; biopsies and bile for pathogens'],
    ['!Treatment', '<b>Metronidazole</b> (or tinidazole) <b>then</b> a luminal agent (<b>paromomycin</b>) to clear cysts. Aspirate liver abscess only if large (&gt; 5–10 cm), left lobe, no response in 3–5 days, or diagnosis unclear', 'Antiretroviral therapy; treat specific infections; ERCP sphincterotomy for papillary stenosis with pain; stent dominant strictures'],
]) + callout('Before starting steroids for "new IBD" in someone from an endemic area, test stool for <i>E. histolytica</i>: steroids can cause fulminant amebic colitis.'))

FMT = (table(['Product / route', 'Use', 'Notes'], [
    ['!<b>Conventional FMT</b> (colonoscopy, sigmoidoscopy, enema, capsules)', 'Prevent recurrence after the 2nd or later CDI episode (after finishing antibiotics); also for severe or fulminant CDI not responding to antibiotics (AGA)', 'Screened donor stool from a stool bank; colonoscopy delivery highest single-dose cure; can repeat if it fails'],
    ['<b>Fecal microbiota, live-jslm</b> (rectal suspension)', 'Prevent recurrence in adults after antibiotic treatment of recurrent CDI', 'Single rectal dose 24–72 h after antibiotics finish'],
    ['<b>Fecal microbiota spores, live-brpk</b> (oral capsules)', 'Same indication', '4 capsules daily for 3 days after antibiotics and a bowel-cleansing dose of magnesium citrate'],
]) + cards([
    ('Practical points', ['Confirm recurrence with testing and symptoms (not colonization)', 'Finish CDI antibiotics (vancomycin or fidaxomicin) and stop 24–72 h before', 'Bowel prep before colonoscopic FMT',
                          'Mildly or moderately immunocompromised: conventional FMT acceptable; <b>severely immunocompromised</b>: AGA suggests against microbiota therapies', 'Not recommended for IBD or IBS outside trials']),
    ('Safety', ['Short-term: bloating, cramps, diarrhea, low-grade fever', 'Rare transmission of resistant organisms: donor screening is essential', 'IBD flare can occur after FMT in IBD patients',
                'Use caution in neutropenia and severe immune compromise']),
]))

AUDRX = (table(['Drug', 'Dose', 'Liver &amp; kidney', 'Notes'], [
    ['!<b>Acamprosate</b>', '666 mg three times daily (333 mg if CrCl 30–50; avoid &lt; 30)', 'Not metabolized by the liver: safe in cirrhosis', 'Start after withdrawal; helps maintain abstinence'],
    ['!<b>Baclofen</b>', '5 mg three times daily, titrate to 10–20 mg three times daily', 'Studied in cirrhosis; renally cleared (reduce in kidney injury)', 'Sedation, confusion: caution with encephalopathy; do not stop abruptly'],
    ['<b>Naltrexone</b>', '50 mg daily or 380 mg IM monthly', 'Hepatic metabolism; avoid in decompensated cirrhosis or acute AH', 'Blocks opioids: not with opioid treatment'],
    ['<b>Gabapentin</b>', '300 mg three times daily up to 600 mg three times daily', 'Renally cleared', 'Also helps withdrawal, sleep and pain; misuse potential'],
    ['<b>Topiramate</b>', '25 mg daily, titrate to 75–150 mg twice daily', 'Some liver metabolism', 'Cognitive slowing, kidney stones, acidosis'],
    ['<b>Disulfiram</b>', '—', '<b>Avoid</b>: hepatotoxic', ''],
]) + cards([
    ('Screening and monitoring', ['AUDIT-C at every visit', '<b>PEth</b> (phosphatidylethanol) detects drinking over the last 2–4 weeks; urine ethyl glucuronide over 2–5 days',
                                  'Do not use GGT or MCV alone to judge abstinence', 'Combine with counseling: motivational interviewing, CBT, mutual-help groups']),
    ('Withdrawal in liver disease', ['Symptom-triggered treatment with CIWA-Ar', 'Lorazepam or oxazepam (no active metabolites) rather than diazepam or chlordiazepoxide in cirrhosis',
                                     'Phenobarbital protocols are an alternative in some centres', 'Thiamine before glucose; replace magnesium, phosphate and potassium']),
]))

DIET = (table(['', 'Lactose intolerance', 'Low-FODMAP diet'], [
    ['What it is', 'Low lactase in the small bowel: lactose reaches the colon and is fermented (bloating, gas, diarrhea). Primary (adult-type, common in Asian, African, Hispanic and Indigenous ancestry) or secondary (celiac disease, gastroenteritis, Crohn\'s, SIBO)', 'Restricts fermentable short-chain carbohydrates: fructans, galacto-oligosaccharides, lactose, excess fructose, polyols'],
    ['!Diagnosis or indication', 'Hydrogen breath test after a lactose load, or a 2-week lactose-free trial; check celiac serology if secondary cause suspected', 'IBS with meal-related bloating, pain or diarrhea, in a motivated patient; best with a GI dietitian'],
    ['How', 'Most tolerate about 12 g lactose (one cup of milk) with meals; hard cheeses and yogurt are low in lactose; lactase enzyme tablets; lactose-free milk', '<b>3 phases</b>: restriction for 2–6 weeks, then reintroduction of one group at a time, then a personalized long-term diet'],
    ['Watch for', 'Calcium and vitamin D intake', 'Do not stay on full restriction: it lowers fiber, changes the microbiome and can worsen nutrition; avoid in eating disorders or malnutrition'],
]) + cards([
    ('High-FODMAP foods (examples)', ['Fructans: wheat, rye, onion, garlic', 'GOS: beans, lentils, chickpeas', 'Lactose: milk, soft cheese, ice cream', 'Excess fructose: apples, pears, honey, high-fructose corn syrup',
                                      'Polyols: stone fruits, mushrooms, cauliflower, sorbitol and mannitol sweeteners']),
    ('Other diet options in IBS', ['Soluble fiber (psyllium) helps global IBS symptoms', 'Traditional NICE-style healthy eating: regular meals, less fat, caffeine, alcohol and spicy food',
                                   'Gluten-free diet: mixed trial results', 'Refer to a dietitian rather than handing out long avoidance lists']),
]))

LACT = (table(['Drug or group', 'Breastfeeding'], [
    ['!<b>Compatible</b>', 'Mesalamine and sulfasalazine (watch infant diarrhea); prednisone (wait 4 h after doses &gt; 20 mg if possible); budesonide; azathioprine and 6-MP (very low milk levels); anti-TNF (infliximab, adalimumab, certolizumab), vedolizumab, ustekinumab (minimal transfer, not absorbed orally); PPIs; H2 blockers; ondansetron; metoclopramide; loperamide; lactulose, PEG; most antibiotics (amoxicillin, cephalosporins, metronidazole single doses)'],
    ['Probably compatible, limited data', 'Risankizumab, guselkumab, mirikizumab; cyclosporine and tacrolimus (monitor infant levels); ciprofloxacin short course; ursodiol; entecavir and tenofovir (HBV)'],
    ['!<b>Avoid</b>', 'Methotrexate; JAK inhibitors (tofacitinib, upadacitinib, filgotinib); S1P modulators (ozanimod, etrasimod); thalidomide; mycophenolate (limited data); codeine and tramadol (infant opioid toxicity)'],
    ['Endoscopy and sedation', 'No need to discard milk after propofol, midazolam or fentanyl in usual doses; breastfeed when the mother is alert'],
    ['Imaging contrast', 'Iodinated and gadolinium contrast: breastfeeding can continue without interruption'],
]) + callout('Check LactMed (NIH) for any specific drug. For infants exposed to biologics in utero, follow current guidance on live vaccines (for example, BCG is delayed); exposure through breast milk alone does not change the vaccine schedule.'))

SECTIONS = [
    ('ibd', 'ibd-tdm', 'ibd-prebio', 'Before starting', 'Pre-biologic screening checklist', PREBIO),
    ('ibd', 'ibd-surg', 'ibd-peri', 'Crohn\'s', 'Perianal Crohn\'s disease', PERI),
    ('ibd', 'ibd-surg', 'ibd-dysp', 'Surveillance', 'Dysplasia surveillance &amp; management', DYSP),
    ('ibd', 'ibd-sources', 'ibd-trans', 'Transition', 'Pediatric to adult care', TRANS),
    ('ida', 'ida-sources', 'ida-hht', 'Special causes', 'HHT, LVAD &amp; other angioectasia bleeding', HHT),
    ('gib', 'gib-phg', 'gib-hemob', 'Rare sources', 'Hemobilia &amp; hemosuccus pancreaticus', HEMOB),
    ('immuno', 'imm-sources', 'imm-ameba', 'Travel &amp; HIV', 'Amebiasis &amp; HIV cholangiopathy', AMEBA),
    ('cdi', 'cdi-sources', 'cdi-fmt', 'Microbiome therapy', 'FMT &amp; live microbiota products in practice', FMT),
    ('ah', 'ah-sources', 'ah-audrx', 'Long-term', 'AUD medicines, withdrawal &amp; monitoring', AUDRX),
    ('cdiar', 'cdr-allergy', 'cdr-diet', 'Diet', 'Lactose intolerance &amp; low-FODMAP diet', DIET),
    ('preg', 'prg-sources', 'prg-lact', 'After delivery', 'Medicines in breastfeeding', LACT),
]

EXTRA_SOURCES = [
    ('ibd', 'Murthy SK et al. AGA clinical practice update on endoscopic surveillance and management of colorectal dysplasia in IBD. Gastroenterology 2021', '10.1053/j.gastro.2021.05.063'),
    ('ibd', 'Farraye FA et al. ACG clinical guideline: preventive care in inflammatory bowel disease. Am J Gastroenterol 2017', '10.1038/ajg.2016.537'),
    ('ida', 'Faughnan ME et al. Second international guidelines for the diagnosis and management of HHT. Ann Intern Med 2020', '10.7326/M20-1443'),
    ('cdi', 'Peery AF et al. AGA clinical practice guideline on fecal microbiota-based therapies for select GI diseases. Gastroenterology 2024', '10.1053/j.gastro.2024.01.008'),
    ('cdiar', 'Chey WD et al. AGA clinical practice update on the role of diet in IBS. Gastroenterology 2022', '10.1053/j.gastro.2021.12.248'),
    ('preg', 'Mahadevan U et al. IBD in pregnancy clinical care pathway: AGA IBD Parenthood Project. Am J Obstet Gynecol 2019', '10.1016/j.ajog.2019.02.027'),
]

if __name__ == '__main__':
    add_topics([CIRSURG, LIVDRUG, SBT, BSTRICT, IFAIL])
    for topic, before, sid, label, h2, body in SECTIONS:
        add_section(topic, before, sid, label, h2, body)
    for topic, text, doi in EXTRA_SOURCES:
        add_source(sources_id(topic)[:-len('-sources')], text, doi)
