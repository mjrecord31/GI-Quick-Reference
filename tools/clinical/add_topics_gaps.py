"""Clinical topics that filled gaps: chronic abdominal pain, care after liver transplant,
radiation enteritis/proctitis, obesity management, pancreatic cancer screening, older adults,
plus new sections in existing topics (functional esophageal disorders, anal cancer screening,
polycystic liver disease, SMA syndrome/MALS, PHG vs GAVE, esophageal perforation,
alpha-gal, sclerosing mesenteritis/Menetrier).
Idempotent: run `python3 tools/clinical/add_topics_gaps.py` from the repo root."""
import sys, os, re
sys.path.insert(0, os.path.dirname(__file__))
from topiclib import table, cards, callout, p, add_topics, add_section, build, INDEX

# ---------------------------------------------------------------- new topics
CAP = dict(
    id='cap', spec='lower', before='malab', title='Chronic abdominal pain',
    sum='Work-up approach and red flags, abdominal wall pain (Carnett\'s sign, trigger-point injection), centrally mediated abdominal pain syndrome, narcotic bowel',
    intro='Point-of-care reference for abdominal pain lasting more than about 3 months. IBS (pain linked to bowel habit) is in <a href="#topic-cdiar">chronic diarrhea &amp; IBS</a>; meal-related pain from ischemia or vascular compression in <a href="#topic-isch">mesenteric ischemia</a>; biliary-type pain in <a href="#topic-gstone">gallstones &amp; biliary pain</a>; dyspepsia in <a href="#topic-gp">gastroparesis &amp; functional dyspepsia</a>; acute pain in <a href="#topic-abd">acute abdomen</a>.',
    chips=['Rome IV', 'Keefer 2016 (centrally mediated pain)', 'Glissen Brown 2016 (abdominal wall pain)'],
    sections=[
        ('cap-appr', 'First visit', 'Work-up approach',
         p('Take a pain history that sorts the pain by what changes it: <b>meals</b>, <b>bowel movements</b>, <b>posture or movement</b>, <b>menses</b>, or <b>nothing</b>. Examine the abdominal wall (Carnett\'s test) before ordering tests. Test once, well, and avoid repeating normal imaging.') +
         table(['Pain pattern', 'Think of', 'Next step'], [
             ['!<b>Red flags</b>: age &gt; 50 with new pain, weight loss, bleeding, anemia, fever, night waking, progressive pain, mass, family history of GI cancer or IBD', 'Structural disease, cancer, IBD', 'CBC, CMP, CRP, lipase; CT abdomen/pelvis; endoscopy as directed'],
             ['Linked to <b>bowel habit</b>, relieved or worsened by defecation', 'IBS (Rome IV)', 'Celiac serology, CBC, CRP, fecal calprotectin if diarrhea'],
             ['After <b>meals</b>', 'Peptic ulcer, biliary pain, gastroparesis, chronic mesenteric ischemia, SMA syndrome, MALS', 'EGD; ultrasound; CT angiography if weight loss and vascular risk'],
             ['Focal, worse with <b>movement or posture</b>, positive Carnett\'s sign', 'Abdominal wall pain (nerve entrapment, hernia, rib tip)', 'Trigger-point injection (diagnostic and therapeutic)'],
             ['Band-like, dermatomal, burning', 'Thoracic radiculopathy (diabetes, zoster, spine)', 'Neuro exam; spine imaging if indicated'],
             ['<b>Constant</b>, not linked to eating or bowel movements, function impaired', 'Centrally mediated abdominal pain syndrome', 'Limited testing; neuromodulator; psychological therapy'],
             ['Worse as opioid dose wears off, escalating doses', 'Narcotic bowel syndrome', 'Supervised opioid taper'],
         ]) +
         cards([
             ('Baseline tests (most patients)', ['CBC, CMP, lipase, CRP; pregnancy test where relevant',
                                                 'Celiac serology (tTG-IgA with total IgA)',
                                                 'Fecal calprotectin if diarrhea; colonoscopy per age and symptoms',
                                                 'One cross-sectional scan if red flags or not yet imaged']),
             ('Do not miss', ['Chronic mesenteric ischemia (food fear, weight loss, vascular disease)', 'Acute intermittent porphyria (attacks with hyponatremia, dark urine)',
                              'Lead poisoning, familial Mediterranean fever, hereditary angioedema', 'Endometriosis; adrenal insufficiency; diabetic ketoacidosis',
                              'Abdominal migraine and cannabinoid hyperemesis (see <a href="#topic-nv">nausea &amp; vomiting</a>)']),
         ])),
        ('cap-wall', 'Often missed', 'Abdominal wall pain',
         p('Abdominal wall pain is common in referred chronic abdominal pain and is often missed after many normal tests. Most cases are <b>anterior cutaneous nerve entrapment syndrome (ACNES)</b>, where an intercostal nerve branch is pinched as it passes through the rectus sheath.') +
         cards([
             ('Carnett\'s sign', ['Find the tender spot: usually small (fingertip-sized), fixed, often at the lateral edge of the rectus',
                                  'Ask the patient to tense the abdominal wall (lift head and shoulders, or both legs) while you press the same spot',
                                  '<b>Positive</b>: tenderness stays the same or gets worse, which points to the abdominal wall',
                                  'Pain that eases suggests a visceral cause (the tensed muscle shields the organs)']),
             ('Causes', ['ACNES (most common)', 'Hernia: incisional, Spigelian, umbilical, epigastric', 'Painful scar, neuroma or suture granuloma after surgery or port sites',
                         'Slipping rib syndrome (hooking maneuver reproduces pain)', 'Rectus sheath hematoma (on anticoagulants)', 'Thoracic radiculopathy, zoster (before or after rash), endometriosis in a scar']),
         ]) +
         table(['Step', 'Treatment'], [
             ['!<b>Trigger-point injection</b>', 'Local anesthetic (e.g. 1% lidocaine or bupivacaine), with or without a corticosteroid, into the tender point; fast relief confirms the diagnosis and many patients have lasting benefit'],
             ['Repeat or ultrasound-guided', 'Repeat injections; ultrasound-guided rectus sheath or transversus abdominis plane block'],
             ['Refractory', 'Pulsed radiofrequency; surgical anterior neurectomy for ACNES; hernia repair if found'],
             ['Supportive', 'Avoid tight belts; neuropathic agents (gabapentin, TCA) as adjuncts'],
         ]) +
         callout('A positive Carnett\'s sign does not rule out visceral disease in every case. Hernias can incarcerate, so examine standing and with Valsalva and use ultrasound if a defect is suspected.')),
        ('cap-caps', 'Rome IV', 'Centrally mediated abdominal pain syndrome &amp; narcotic bowel',
         table(['Feature', 'Centrally mediated abdominal pain syndrome', 'Narcotic bowel (opioid-induced GI hyperalgesia)'], [
             ['Definition', 'Continuous or nearly continuous pain, not or only occasionally tied to eating, defecation or menses; limits daily life; not feigned; not explained by another disorder', 'Chronic or recurrent pain treated with high-dose or chronic opioids; pain worsens or does not resolve with continued or rising doses'],
             ['Time frame', 'Symptoms for 6 months, criteria met for the last 3 months', 'Pain rebounds as each dose wears off ("soar and crash") and improves when the opioid is given again'],
             ['Clues', 'Often other pain syndromes, anxiety or depression, past trauma, many prior operations', 'Escalating doses, frequent ED visits, constipation, nausea, bloating'],
             ['!Treatment', 'Explain the brain-gut mechanism, set goals around function; <b>neuromodulators</b>: TCA (amitriptyline or nortriptyline 10–25 mg at night, titrate) or SNRI (duloxetine 30–60 mg); augment with low-dose atypical antipsychotic (e.g. quetiapine) if partial; psychological therapy (CBT, gut-directed hypnotherapy)', 'Start a neuromodulator first, then a <b>supervised opioid taper</b> on a written schedule (inpatient or close outpatient follow-up); clonidine for withdrawal; laxatives; psychological support'],
         ]) +
         cards([
             ('Things to avoid', ['Opioids for chronic non-cancer abdominal pain', 'Repeated imaging, endoscopy or surgery for unchanged pain',
                                  'Telling the patient the pain is "not real"; validate and explain central sensitization']),
             ('When to refer', ['Multidisciplinary pain or neurogastroenterology clinic', 'Psychology or psychiatry for comorbid mood disorder, trauma or opioid use disorder',
                                'Addiction medicine if opioid use disorder is present (buprenorphine may be appropriate)']),
         ])),
    ],
    sources=[
        ('Keefer L et al. Centrally mediated disorders of gastrointestinal pain (Rome IV). Gastroenterology 2016', '10.1053/j.gastro.2016.02.034'),
        ('Glissen Brown JR et al. Chronic abdominal wall pain: an under-recognized diagnosis leading to unnecessary testing. J Clin Gastroenterol 2016', '10.1097/MCG.0000000000000636'),
    ])

RAD = dict(
    id='rad', spec='lower', before='anor', title='Radiation enteritis &amp; proctitis',
    sum='Acute vs chronic radiation injury, small-bowel complications (bile acid diarrhea, SIBO, strictures), bleeding from radiation proctitis: APC, formalin, sucralfate, hyperbaric oxygen',
    intro='Point-of-care reference for GI injury after pelvic or abdominal radiotherapy (prostate, cervix, rectal, bladder cancers). Related topics: <a href="#topic-gib">GI bleed</a>, <a href="#topic-malab">malabsorption &amp; SIBO</a>, <a href="#topic-obs">bowel obstruction</a>, <a href="#topic-anor">anorectal disorders</a>.',
    chips=['ASCRS chronic radiation proctitis 2018'],
    sections=[
        ('rad-types', 'Classify', 'Acute vs chronic radiation injury',
         table(['', 'Acute', 'Chronic (late)'], [
             ['Timing', 'During radiotherapy and up to 3 months after', 'More than 3 months later; can appear years after'],
             ['Mechanism', 'Mucosal inflammation and crypt loss; heals', 'Obliterative endarteritis, ischemia and fibrosis; progressive'],
             ['Rectum (proctitis)', 'Urgency, tenesmus, mucus, frequent small stools', '<b>Bleeding</b> from telangiectasias, ulcers, stricture, fistula, incontinence'],
             ['Small bowel (enteritis)', 'Diarrhea, cramps, nausea', 'Bile acid diarrhea, SIBO, lactose intolerance, strictures, obstruction, fistula, malnutrition'],
             ['!Treatment', 'Loperamide, fluids, low-lactose and lower-fat diet; usually settles after treatment ends', 'Treat each mechanism; endoscopic therapy for bleeding; avoid surgery where possible (poor healing)'],
         ]) +
         cards([
             ('Chronic diarrhea after pelvic radiation', ['<b>Bile acid diarrhea</b> (terminal ileum damage): trial of cholestyramine or colesevelam',
                                                          '<b>SIBO</b> (strictures, slowed transit): breath test or empirical antibiotic course',
                                                          'Lactose intolerance; pancreatic insufficiency after upper-abdominal fields',
                                                          'Recurrent cancer, <i>C. difficile</i>, microscopic colitis']),
             ('Obstruction', ['Adhesions or radiation strictures; CT or MR enterography',
                              'Conservative care first; endoscopic dilation for short accessible strictures',
                              'Surgery only when needed: high leak and fistula rates in irradiated bowel']),
         ])),
        ('rad-bleed', 'Bleeding', 'Bleeding from chronic radiation proctitis',
         p('Confirm with flexible sigmoidoscopy or colonoscopy: typical <b>telangiectasias</b> in the irradiated field. Exclude recurrent or new cancer. Avoid deep biopsies of the anterior rectal wall after prostate radiation (fistula risk). Replace iron.') +
         table(['Option', 'Use', 'Notes'], [
             ['!<b>Argon plasma coagulation (APC)</b>', 'First-line endoscopic therapy for bleeding telangiectasias', 'Low power, short pulses; often 1–3 sessions weeks apart; risks: ulceration, pain, stricture, rarely fistula'],
             ['<b>Topical formalin (4%)</b>', 'Effective for refractory bleeding', 'Applied with soaked gauze or instilled under direct view; protect the anal canal; risks: pain, colitis'],
             ['<b>Sucralfate enemas</b>', 'Mild bleeding', 'Inexpensive, low risk; modest evidence'],
             ['<b>Hyperbaric oxygen</b>', 'Refractory bleeding, non-healing ulcers or fistula', 'Promotes new blood vessels; many sessions (often 30–60); limited availability'],
             ['Radiofrequency ablation, cryotherapy', 'Alternatives to APC for diffuse disease', 'Centre-dependent'],
             ['Fecal diversion or resection', 'Last resort for severe bleeding, fistula, stricture', 'High complication rate'],
         ]) +
         callout('Rectal bleeding after pelvic radiation is not always radiation proctitis: hemorrhoids, cancer recurrence and new colorectal cancer are all possible. Endoscopy before treatment.', 'danger')),
    ],
    sources=[
        ('Paquette IM et al. ASCRS clinical practice guideline for the treatment of chronic radiation proctitis. Dis Colon Rectum 2018', '10.1097/DCR.0000000000001209'),
    ])

LTPOST = dict(
    id='ltpost', spec='liver', before='gstone', title='Care after liver transplant',
    sum='Immunosuppression and drug interactions, tacrolimus kidney injury, rejection, biliary strictures, infections by time after transplant, PTLD, recurrent disease',
    intro='Point-of-care reference for patients who have had a liver transplant. Always involve the transplant centre for any change in immunosuppression. Evaluation and listing are in <a href="#topic-lt">liver transplant evaluation</a>; infections in <a href="#topic-immuno">GI infections in the immunocompromised</a>; ERCP risks in <a href="#topic-endocx">endoscopy complications</a>.',
    chips=['AASLD/AST long-term management 2013'],
    sections=[
        ('ltp-immuno', 'Drugs', 'Immunosuppression &amp; drug interactions',
         table(['Drug', 'Role', 'Main toxicities'], [
             ['!<b>Tacrolimus</b> (calcineurin inhibitor)', 'Backbone; trough-guided (targets are centre-specific and fall after the first year)', 'Kidney injury, hyperkalemia, low magnesium, tremor, headache, new diabetes, hypertension, PRES'],
             ['Cyclosporine', 'Alternative CNI', 'Kidney injury, hypertension, gum hyperplasia, hirsutism, hyperlipidemia'],
             ['<b>Mycophenolate</b>', 'Adjunct; lets the CNI dose come down', 'Diarrhea, low white count, teratogenic'],
             ['<b>Everolimus / sirolimus</b> (mTOR)', 'Kidney-sparing; sometimes after HCC', 'Mouth ulcers, proteinuria, high lipids, pneumonitis, poor wound healing; avoid early sirolimus (hepatic artery thrombosis)'],
             ['Corticosteroids', 'Induction and rejection; often stopped by 3–6 months (kept longer in autoimmune disease)', 'Diabetes, bone loss, infection'],
         ]) +
         cards([
             ('Raise tacrolimus levels (CYP3A4 / P-gp inhibitors)', ['Azole antifungals (fluconazole, voriconazole, posaconazole)', 'Clarithromycin, erythromycin (azithromycin is safer)',
                                                                    'Diltiazem, verapamil, amiodarone', '<b>Nirmatrelvir-ritonavir</b>: very large rise; hold or adjust with the transplant team',
                                                                    'Grapefruit; <b>diarrhea</b> itself raises levels']),
             ('Lower tacrolimus levels (inducers)', ['Rifampin, rifabutin', 'Carbamazepine, phenytoin, phenobarbital', 'St John\'s wort',
                                                     'Recheck a trough 3–5 days after starting or stopping any interacting drug']),
         ]) +
         callout('Avoid NSAIDs (kidney injury with CNIs). No live vaccines. Check every new prescription for interactions.')),
        ('ltp-cx', 'Complications', 'Complications by time after transplant',
         table(['Problem', 'Timing', 'Clues', 'Management'], [
             ['!<b>Hepatic artery thrombosis</b>', 'Mostly first month', 'Rising enzymes, bile leak, biloma, sepsis', 'Urgent Doppler ultrasound; revascularization or retransplant'],
             ['<b>Acute cellular rejection</b>', 'Mostly first 3 months; later if levels low or nonadherence', 'Often silent rise in ALT, ALP or bilirubin', 'Check trough, exclude vascular and biliary causes, <b>biopsy</b>; pulse steroids'],
             ['Chronic (ductopenic) rejection', 'Months to years', 'Progressive cholestasis, loss of bile ducts', 'Raise immunosuppression; may need retransplant'],
             ['<b>Bile leak</b>', 'Early', 'Pain, fever, bilious drain output', 'ERCP with stent, drain collections'],
             ['<b>Anastomotic biliary stricture</b>', 'Usually within the first year', 'Cholestatic enzymes, cholangitis', 'ERCP: balloon dilation plus multiple plastic stents or a fully covered metal stent; PTC if Roux-en-Y'],
             ['Non-anastomotic (ischemic-type) strictures', 'Months', 'Multiple hilar or intrahepatic strictures; after HAT or donation after circulatory death', 'Harder to treat; repeated ERCP; retransplant in some'],
             ['Recurrent disease', 'Months to years', 'HCV, HBV, PSC (~20%), PBC, AIH, MASLD, alcohol', 'DAAs for HCV; lifelong HBV prophylaxis; treat cause'],
         ])),
        ('ltp-inf', 'Infection', 'Infections, PTLD &amp; kidney injury',
         table(['Period', 'Typical infections'], [
             ['First month', 'Hospital-acquired: surgical site, line, pneumonia, cholangitis, <i>C. difficile</i>'],
             ['!1–6 months (peak immunosuppression)', 'Opportunistic: <b>CMV</b> (hepatitis, colitis, ulcers, bleeding), PJP, fungi, EBV, Nocardia, Toxoplasma'],
             ['After 6 months', 'Mostly community infections; late CMV after prophylaxis stops'],
         ]) +
         cards([
             ('Prophylaxis', ['TMP-SMX for PJP (commonly 6–12 months)', 'CMV: valganciclovir prophylaxis or pre-emptive monitoring (highest risk: donor positive, recipient negative)',
                              'Antifungal prophylaxis in high-risk recipients', 'Inactivated vaccines; none live']),
             ('PTLD', ['EBV-driven lymphoproliferation; highest risk in the first year and in EBV-negative recipients of EBV-positive grafts (children)',
                       'Fever, nodes, weight loss; GI disease (bleeding, perforation, mass, diarrhea) or graft involvement',
                       'Diagnose by <b>biopsy</b>; treat by reducing immunosuppression, rituximab, chemotherapy']),
             ('Kidney injury from tacrolimus', ['Acute: dose-related vasoconstriction, reversible', 'Chronic: tubulointerstitial fibrosis; chronic kidney disease is common in long-term survivors',
                                                'Lower the CNI with mycophenolate or switch to everolimus-based regimen (with the centre)', 'Control BP and diabetes; avoid NSAIDs and contrast where possible']),
             ('Long-term health', ['Diabetes, hypertension, dyslipidemia, weight gain, bone loss', 'Yearly skin check (high skin-cancer risk)', 'Cancer screening; yearly colonoscopy if PSC with IBD',
                                   'Alcohol relapse support if alcohol-related disease']),
         ])),
    ],
    sources=[
        ('Lucey MR et al. Long-term management of the successful adult liver transplant: AASLD/AST practice guideline. Liver Transpl 2013', '10.1002/lt.23566'),
    ])

PCS = dict(
    id='pcscreen', spec='panc', before='cyst', title='Pancreatic cancer screening in high-risk people',
    sum='Who qualifies (familial pancreatic cancer, CDKN2A, STK11, BRCA2, PALB2, ATM, Lynch, PRSS1), starting ages, EUS/MRI intervals, what triggers closer follow-up',
    intro='Point-of-care reference for surveillance of people at high inherited risk of pancreatic cancer. Incidental cysts are in <a href="#topic-cyst">pancreatic cysts</a>; pancreatic cancer care in <a href="#topic-onc">GI oncology</a>; other syndromes in <a href="#topic-hered">hereditary colorectal cancer syndromes</a>.',
    chips=['CAPS consortium 2020', 'AGA clinical practice update 2020'],
    sections=[
        ('pcs-who', 'Who', 'Who qualifies and when to start',
         table(['Group', 'Start surveillance'], [
             ['!<b>Familial pancreatic cancer</b>: at least 2 affected relatives on the same side, at least one a first-degree relative, no known gene variant', 'Age 50 (AGA) to 55 (CAPS), or 10 years younger than the youngest affected relative'],
             ['<b>STK11</b> (Peutz-Jeghers syndrome)', 'Age 35 (AGA) to 40 (CAPS)'],
             ['<b>CDKN2A</b> (familial atypical multiple mole melanoma)', 'Age 40'],
             ['<b>BRCA2, BRCA1, PALB2, ATM, Lynch (MLH1, MSH2, MSH6)</b> carriers with at least one affected first- or second-degree relative', 'Age 45–50, or 10 years younger than the youngest affected relative'],
             ['<b>PRSS1</b> hereditary pancreatitis', 'Age 40, or 20 years after the first attack of pancreatitis (AGA)'],
         ]) +
         cards([
             ('Before surveillance', ['Offer <b>germline genetic testing</b> to anyone with familial pancreatic cancer', 'Surveillance only for people fit and willing to have pancreatic surgery',
                                      'Explain harms: false positives, surgery for low-risk lesions, anxiety, cost', 'Best done in an experienced, multidisciplinary centre']),
             ('Not eligible', ['One affected relative only and no gene variant', 'Gene carriers without a family history are debated (CAPS gave no consensus for some genes)']),
         ])),
        ('pcs-how', 'How', 'Tests and intervals',
         table(['Finding', 'Interval'], [
             ['!Normal pancreas, or small low-risk cysts', '<b>EUS and/or MRI/MRCP every 12 months</b> (many centres alternate the two)'],
             ['Indeterminate lesion, cyst with worrisome features, new main-duct stricture', 'Repeat in 3–6 months (EUS with FNA/FNB if a solid lesion)'],
             ['Solid mass, high-risk stigmata, positive cytology', 'Multidisciplinary review for surgery'],
         ]) +
         cards([
             ('Extras', ['Fasting glucose or HbA1c yearly: new-onset diabetes can be an early sign', 'CA 19-9 only when imaging is concerning, not for routine screening',
                         'Stop smoking, limit alcohol, keep a healthy weight']),
             ('When to stop', ['When the person is no longer fit for pancreatic surgery', 'Shared decision-making with age and comorbidity']),
         ])),
    ],
    sources=[
        ('Goggins M et al. Management of patients with increased risk for familial pancreatic cancer: updated recommendations from the International CAPS Consortium. Gut 2020', '10.1136/gutjnl-2019-319352'),
        ('Aslanian HR et al. AGA clinical practice update on pancreas cancer screening in high-risk individuals. Gastroenterology 2020', '10.1053/j.gastro.2020.03.088'),
    ])

OBES = dict(
    id='obes', spec='proc', before='bari', title='Obesity management for GI clinicians',
    sum='Who to treat, GLP-1 and GIP/GLP-1 drugs and other anti-obesity medicines, GI side effects and endoscopy, intragastric balloons, endoscopic sleeve gastroplasty, referral for surgery',
    intro='Point-of-care reference for treating obesity in GI and hepatology practice. Complications after surgery are in <a href="#topic-bari">bariatric surgery complications</a>; fatty liver in <a href="#topic-masld">MASLD</a>; endoscopy planning in <a href="#topic-endo">endoscopy logistics</a>.',
    chips=['AGA obesity pharmacotherapy 2022', 'ASMBS/IFSO 2022', 'STEP 1', 'SURMOUNT-1', 'MERIT'],
    sections=[
        ('obe-who', 'Who', 'Who to treat',
         table(['BMI (kg/m²)', 'Options'], [
             ['25–29.9 with weight-related disease', 'Lifestyle; medicine if BMI ≥ 27 with a complication (diabetes, hypertension, MASLD, sleep apnea, etc.)'],
             ['!≥ 30', 'Lifestyle <b>plus</b> anti-obesity medicine; endoscopic therapy an option'],
             ['30–34.9 with metabolic disease', 'Consider metabolic and bariatric surgery'],
             ['≥ 35', 'Surgery recommended regardless of other disease'],
         ]) +
         p('Use lower thresholds for people of Asian ancestry (obesity from BMI ≥ 27.5; consider surgery from BMI ≥ 27.5). Lifestyle advice: calorie deficit of about 500–750 kcal/day and at least 150 minutes of activity a week; protein and resistance exercise to limit muscle loss on medicines.')),
        ('obe-drugs', 'Medicines', 'Anti-obesity medicines',
         table(['Drug', 'Dosing', 'Mean weight loss in trials', 'Notes'], [
             ['!<b>Tirzepatide</b> (GIP/GLP-1)', '2.5 mg weekly, up to 5, 10 or 15 mg', 'About 15–21% at 72 weeks (SURMOUNT-1)', 'Largest effect of approved drugs'],
             ['!<b>Semaglutide</b> 2.4 mg (GLP-1)', 'Weekly, titrated over 16 weeks', 'About 15% at 68 weeks (STEP 1)', 'Reduces cardiovascular events; used in MASH with fibrosis'],
             ['Liraglutide 3 mg', 'Daily injection', 'About 5–8%', ''],
             ['Phentermine-topiramate ER', 'Daily oral', 'About 8–10%', 'Avoid in pregnancy, glaucoma, uncontrolled hypertension'],
             ['Naltrexone-bupropion ER', 'Daily oral', 'About 5%', 'Avoid with opioids, seizures, uncontrolled hypertension'],
             ['Orlistat', 'With meals', 'About 3%', 'Oily stools, fat-soluble vitamin loss; AGA suggests against'],
         ]) +
         cards([
             ('GI side effects of GLP-1 and GIP drugs', ['Nausea, vomiting, constipation, diarrhea, mostly during dose escalation; slow the titration',
                                                        'Gallstones and cholecystitis (rapid weight loss)', 'Pancreatitis reported; stop if suspected',
                                                        'Do not use with personal or family history of medullary thyroid cancer or MEN2',
                                                        'Most weight comes back after stopping; plan long-term use']),
             ('Endoscopy and sedation', ['Delayed gastric emptying can leave <b>food in the stomach</b> despite fasting',
                                         'Common approach: <b>clear liquids for 24 hours</b> before sedated endoscopy; consider holding the dose if GI symptoms or still escalating',
                                         'If food is found: protect the airway or stop and reschedule', 'Follow local anesthesia and multisociety guidance']),
         ])),
        ('obe-endo', 'Endoscopic', 'Endoscopic bariatric therapy',
         table(['Procedure', 'Who', 'Effect', 'Risks'], [
             ['<b>Intragastric balloon</b>', 'BMI about 30–40; short-term or bridge to surgery', 'About 10–12% total weight loss; removed at 6 months (some 12)', 'Early nausea and vomiting (often severe for days), ulcers, rarely migration, obstruction, pancreatitis'],
             ['!<b>Endoscopic sleeve gastroplasty</b> (ESG)', 'Class 1–2 obesity', 'About 14% total weight loss at 1 year (MERIT), largely kept at 2 years', 'Serious events about 2% (bleeding, leak, collection)'],
             ['Transoral outlet reduction (TORe)', 'Weight regain or dumping after gastric bypass with a dilated outlet', 'Modest loss; can be repeated', 'Stenosis, ulcer'],
         ]) +
         p('Medicines can be combined with endoscopic therapy to improve and maintain weight loss.')),
        ('obe-surg', 'Surgery', 'When to refer for surgery',
         cards([
             ('Refer', ['BMI ≥ 35, or BMI 30–34.9 with type 2 diabetes or other metabolic disease not controlled otherwise', 'Weight regain or poor response to medicines and endoscopic therapy',
                        'Cirrhosis: only in experienced centres, compensated disease (sleeve preferred)']),
             ('Choosing the operation', ['<b>Roux-en-Y gastric bypass</b> for severe GERD or Barrett\'s', 'Sleeve gastrectomy can worsen or cause GERD; consider EGD before',
                                         'Expected total weight loss about 25–30%', 'Lifelong vitamin and mineral supplements (see <a href="#topic-bari">bariatric complications</a>)']),
         ])),
    ],
    sources=[
        ('Grunvald E et al. AGA clinical practice guideline on pharmacological interventions for adults with obesity. Gastroenterology 2022', '10.1053/j.gastro.2022.08.045'),
        ('Wilding JPH et al. Once-weekly semaglutide in adults with overweight or obesity (STEP 1). N Engl J Med 2021', '10.1056/NEJMoa2032183'),
        ('Jastreboff AM et al. Tirzepatide once weekly for the treatment of obesity (SURMOUNT-1). N Engl J Med 2022', '10.1056/NEJMoa2206038'),
        ('Abu Dayyeh BK et al. Endoscopic sleeve gastroplasty for class 1 and 2 obesity (MERIT). Lancet 2022', '10.1016/S0140-6736(22)01280-6'),
        ('Eisenberg D et al. 2022 ASMBS and IFSO indications for metabolic and bariatric surgery. Obes Surg 2023', '10.1007/s11695-022-06332-1'),
    ])

OLDER = dict(
    id='older', spec='proc', before='preg', title='GI problems in older adults',
    sum='Atypical acute presentations, common GI problems with age, medicines to review or stop, when to stop screening and surveillance, feeding in advanced dementia',
    intro='Point-of-care reference for GI care in older and frail adults. Related topics: <a href="#topic-const">constipation</a>, <a href="#topic-sterc">fecal impaction &amp; stercoral colitis</a>, <a href="#topic-dys">dysphagia</a>, <a href="#topic-crc">CRC screening</a>, <a href="#topic-cyst">pancreatic cysts</a>, <a href="#topic-hcc">HCC</a>, <a href="#topic-tubes">feeding tubes</a>.',
    chips=['USPSTF CRC 2021', 'AGA older-adult surveillance CPU 2026'],
    sections=[
        ('old-present', 'Presentations', 'Atypical presentations &amp; common problems',
         callout('Older adults with serious abdominal disease often have little pain, no fever and a normal white count. Perforated ulcer, appendicitis, cholecystitis and mesenteric ischemia can present as confusion, falls or "not themselves". Image early.', 'danger') +
         table(['Problem', 'Points specific to older adults'], [
             ['Dysphagia', 'Oropharyngeal (stroke, Parkinson disease, dementia, sarcopenia) more common; speech and swallow assessment; pill esophagitis'],
             ['Constipation &amp; impaction', 'Drugs, immobility, dehydration; overflow diarrhea from impaction; PEG first line'],
             ['Fecal incontinence', 'Common and under-reported; ask directly; treat impaction and loose stools first'],
             ['Lower GI bleeding', 'Diverticular bleeding and angioectasia; often on antithrombotics'],
             ['Mesenteric ischemia &amp; ischemic colitis', 'Atrial fibrillation, vascular disease, low-flow states'],
             ['<i>C. difficile</i>', 'Higher risk of severe disease and recurrence; nursing homes'],
             ['Sigmoid volvulus', 'Institutionalized, chronic constipation, neurologic disease'],
             ['Iron deficiency anemia', 'Always investigate: GI cancer most important cause'],
         ])),
        ('old-meds', 'Medicines', 'Medicines to review',
         table(['Drug', 'Problem', 'Action'], [
             ['NSAIDs', 'Ulcer bleeding, kidney injury', 'Avoid; if essential, add a PPI'],
             ['Long-term PPI', 'Often no current indication', 'Review; deprescribe (taper) if no ongoing reason such as Barrett\'s, severe esophagitis or ulcer prophylaxis'],
             ['Metoclopramide', 'Tardive dyskinesia, parkinsonism', 'Avoid except in gastroparesis, shortest course'],
             ['Anticholinergic antispasmodics and antiemetics (dicyclomine, hyoscyamine, promethazine, prochlorperazine)', 'Delirium, urinary retention, constipation', 'Avoid'],
             ['Opioids', 'Constipation, delirium, falls', 'Lowest dose; prescribe a laxative with them'],
             ['Mineral oil by mouth', 'Lipid aspiration pneumonia', 'Avoid'],
             ['Sodium phosphate preparations and enemas', 'Acute kidney injury, electrolyte disturbance', 'Avoid; use PEG-based preparations'],
         ])),
        ('old-screen', 'Decisions', 'Screening, surveillance &amp; procedures',
         table(['Situation', 'Advice'], [
             ['!CRC screening age 76–85', 'Selective: depends on health, prior screening and preference (USPSTF); generally not after 85'],
             ['Polyp surveillance', 'Weigh life expectancy and procedure risk; often stop when life expectancy is under about 10 years'],
             ['Pancreatic cysts', 'Significant comorbidity: advise against routine surveillance. Over 65 with cyst ≤ 15 mm stable for 5 years, or over 75 with cyst &lt; 30 mm stable for 5 years, and no worrisome features: consider stopping (AGA 2026)'],
             ['HCC surveillance', 'Keep for older adults with cirrhosis unless life expectancy is under 1–2 years or there is decompensation (e.g. Child-Pugh C) without a transplant option (AGA 2026)'],
             ['Bowel preparation', 'Risks: dehydration, hyponatremia, falls at night; split dose, help at home'],
             ['Sedation', 'Lower and slower doses; higher aspiration and hypotension risk'],
         ]) +
         callout('<b>Feeding tubes in advanced dementia</b> do not prolong life, prevent aspiration or heal pressure ulcers. Careful hand feeding is preferred; discuss goals of care before placing a PEG (see <a href="#topic-tubes">tubes</a>).')),
    ],
    sources=[
        ('US Preventive Services Task Force. Screening for colorectal cancer: recommendation statement. JAMA 2021', '10.1001/jama.2021.6238'),
        ('Das KK et al. AGA clinical practice update on surveillance of pancreatic cystic lesions and HCC in older adults. Clin Gastroenterol Hepatol 2026', '10.1016/j.cgh.2026.08.005'),
    ])


# ---------------------------------------------------------------- new sections in existing topics
def add_source(topic_id, text, doi):
    s = open(INDEX).read()
    url = 'https://doi.org/' + doi
    a = '<section class="section searchable" id="%s-sources">' % topic_id
    i = s.find(a)
    assert i >= 0, topic_id
    j = s.find('</ol>', i)
    if url in s[i:j]:
        return
    s = s[:j] + '<li><a href="%s" rel="noopener" target="_blank">%s</a></li>\n' % (url, text) + s[j:]
    open(INDEX, 'w').write(s)


def sources_id(topic_id):
    s = open(INDEX).read()
    m = re.search(r'<div class="topic" id="topic-%s".*?<section class="section searchable" id="([\w-]+sources)">' % topic_id, s, re.S)
    return m.group(1)


FUNC = table(['Disorder (Rome IV)', 'Key features', 'Testing', 'Treatment'], [
    ['<b>Reflux hypersensitivity</b>', 'Heartburn or chest pain; normal acid exposure; symptoms <b>linked</b> to reflux events', 'pH-impedance off PPI: acid exposure time &lt; 4%, positive symptom association', 'PPI may help partly; neuromodulator (TCA, SSRI); fundoplication selectively'],
    ['!<b>Functional heartburn</b>', 'Retrosternal burning; normal endoscopy and acid exposure; <b>no</b> link to reflux; no PPI response', 'EGD with biopsies (exclude EoE), manometry (exclude major motility disorder), pH-impedance off PPI', 'Stop ineffective PPI; neuromodulator; CBT, hypnotherapy'],
    ['<b>Functional chest pain</b>', 'Recurrent retrosternal pain, not burning; cardiac cause excluded', 'Cardiac work-up first; PPI trial, then pH study and manometry', 'TCA, SSRI, trazodone; psychological therapy'],
    ['<b>Globus</b>', 'Lump or tightness in the throat between meals; no dysphagia or pain on swallowing', 'Neck exam, laryngoscopy (ENT); EGD only if other symptoms', 'Reassurance; speech therapy; neuromodulator; PPI only if reflux evidence'],
    ['<b>Functional dysphagia</b>', 'Food sticking with normal structure, mucosa and motility', 'EGD with biopsies, manometry, barium swallow', 'Reassurance, eat slowly; neuromodulator'],
]) + cards([
    ('Belching disorders', ['<b>Supragastric belching</b>: air sucked into the esophagus and expelled at once, very frequent, stops during sleep and talking; treat with speech therapy or diaphragmatic breathing, CBT',
                            '<b>Excessive gastric belching</b>: swallowed air from the stomach; reduce aerophagia (eat slowly, no gum or fizzy drinks)',
                            'Impedance monitoring separates the two if unclear', 'Consider <b>rumination</b> if food comes back up effortlessly after meals']),
    ('Lyon 2.0 reflux thresholds', ['<b>Conclusive GERD</b>: LA grade B or worse esophagitis, Barrett\'s, peptic stricture, or acid exposure time &gt; 6%',
                                    '<b>Normal</b>: acid exposure time &lt; 4%', '4–6%: borderline; use supporting evidence',
                                    'Test off PPI to diagnose; on PPI to judge refractory GERD']),
]) + callout('Non-cardiac chest pain: rule out cardiac disease first. Then a twice-daily PPI for 8 weeks; if no response, pH-impedance off PPI and high-resolution manometry (spasm, hypercontractile esophagus, achalasia: see <a href="#topic-achal">achalasia &amp; motility</a>).')

ANAL = p('Anal cancer is caused by HPV and develops from high-grade squamous intraepithelial lesions (HSIL). In people with HIV, treating HSIL lowered progression to cancer by 57% (ANCHOR trial).') + table(['Group', 'Start screening'], [
    ['!Men who have sex with men and transgender women <b>with HIV</b>', 'Age 35'],
    ['Other people with HIV (including women)', 'Age 45'],
    ['Men who have sex with men and transgender women <b>without HIV</b>', 'Age 45'],
    ['Solid organ transplant recipients', 'From 10 years after transplant'],
    ['History of vulvar HSIL or vulvar cancer', 'Within 1 year of diagnosis'],
]) + cards([
    ('How to screen', ['Anal cytology, high-risk HPV testing, or both', 'Digital anal rectal exam (DARE) yearly: finds palpable cancers',
                       'Abnormal result → <b>high-resolution anoscopy</b> (HRA) and biopsy', 'Where HRA is not available, DARE alone']),
    ('After HSIL', ['Ablation (e.g. electrocautery, infrared coagulation) or topical therapy', 'Close follow-up with HRA; recurrence is common',
                    'Any anal mass, ulcer, bleeding or pain in a high-risk person: biopsy']),
])

PLD = p('Polycystic liver disease (PLD) means more than 10 liver cysts. Causes: <b>ADPKD</b> (PKD1, PKD2; kidneys also affected) and isolated autosomal dominant PLD (PRKCSH, SEC63 and others). Liver function is usually normal.') + cards([
    ('Symptoms &amp; complications', ['Mass effect: fullness, early satiety, reflux, shortness of breath, back pain, malnutrition', '<b>Cyst infection</b>: fever, right upper quadrant pain; MRI or PET-CT; long antibiotic course (fluoroquinolone), drainage if large',
                                      'Cyst bleeding or rupture', 'Compression of hepatic veins, IVC or bile ducts', 'CA 19-9 can be raised without cancer']),
    ('Treatment', ['Most need none', '<b>Somatostatin analogues</b> (lanreotide, octreotide) for symptomatic large livers: modest volume reduction',
                   'Avoid estrogen-containing contraceptives and hormone therapy (cysts grow)', 'Aspiration-sclerotherapy for one dominant cyst; fenestration or resection for selected anatomy',
                   'Liver transplant (sometimes with kidney) for severe, disabling disease']),
])

SMA = table(['', 'SMA syndrome', 'Median arcuate ligament syndrome (MALS)'], [
    ['Mechanism', 'Third part of the duodenum squeezed between the aorta and the superior mesenteric artery after loss of mesenteric fat', 'Celiac artery (and nearby celiac plexus) compressed by the median arcuate ligament'],
    ['Settings', 'Rapid weight loss: eating disorders, cancer, burns, after bariatric or scoliosis surgery, long bed rest', 'Often young, thin women; compression is common in people without symptoms'],
    ['Symptoms', 'After-meal epigastric pain, early fullness, <b>bilious vomiting</b>; better lying prone or on the left side', 'After-meal pain, weight loss, nausea; sometimes pain with exercise; epigastric bruit'],
    ['Diagnosis', 'CT angiography: aortomesenteric angle about &lt; 22–25° and distance about &lt; 8–10 mm, with a dilated proximal duodenum', 'Duplex ultrasound (high celiac velocity in expiration); CT angiography: hooked narrowing worse in expiration. Diagnosis of exclusion'],
    ['!Treatment', 'Restore weight: nasojejunal feeding beyond the obstruction or parenteral nutrition; small meals, positioning. Surgery (duodenojejunostomy) if this fails', 'Laparoscopic or robotic division of the ligament with celiac ganglion neurolysis; stenting alone fails (external compression). Celiac plexus block may predict response'],
]) + callout('SMA syndrome can cause malnutrition, which worsens the compression; feed early. In MALS, look for other causes of pain first because imaging compression alone is common.')

PHG = table(['', 'Portal hypertensive gastropathy (PHG)', 'Gastric antral vascular ectasia (GAVE)'], [
    ['Where', 'Fundus and body', 'Antrum'],
    ['Look', 'Mosaic or "snake-skin" pattern, with red spots when severe', 'Red stripes ("watermelon stomach") or diffuse honeycomb'],
    ['Cause', 'Portal hypertension', 'Not caused by portal pressure; cirrhosis, systemic sclerosis, kidney disease, autoimmune disease'],
    ['Bleeding', 'Mostly slow loss and iron deficiency; acute bleeding uncommon', 'Chronic loss, transfusion dependence'],
    ['!Treatment', '<b>Nonselective beta-blocker</b> (propranolol or carvedilol), iron; acute: vasoactive drug; endoscopic APC or hemostatic powder for focal oozing; TIPS if transfusion-dependent despite beta-blocker', '<b>Endoscopic therapy</b>: APC, radiofrequency ablation, band ligation; iron. Beta-blockers and TIPS do not help'],
]) + p('When unsure, biopsy: GAVE shows dilated capillaries with fibrin thrombi and spindle-cell proliferation.')

ESO = table(['', 'Details'], [
    ['Causes', '<b>Iatrogenic</b> (most: dilation, EUS, stent, TEE), <b>Boerhaave</b> (forceful vomiting; usually left lower posterior wall), foreign body, trauma'],
    ['Symptoms', 'Chest or upper abdominal pain after vomiting or a procedure, fever, shortness of breath, subcutaneous emphysema (Mackler triad: vomiting, chest pain, subcutaneous emphysema; all three in a minority)'],
    ['!Diagnosis', '<b>CT chest with oral water-soluble contrast</b> (or a water-soluble contrast swallow); pleural fluid may contain food, low pH, high amylase'],
    ['Initial care', 'Nil by mouth, IV fluids, broad-spectrum antibiotics plus antifungal, PPI, early surgical and endoscopy input, nutrition (feeding tube beyond the leak or parenteral)'],
    ['Endoscopic options', 'Small, early, contained, often iatrogenic: clips, over-the-scope clip, covered stent, endoscopic vacuum therapy; drain any collection'],
    ['Surgery', 'Uncontained leak with sepsis or large defect: primary repair (best within 24 hours), drainage, rarely esophagectomy'],
]) + callout('Delay beyond 24 hours sharply raises mortality. Suspect perforation in anyone with chest pain after vomiting or an endoscopic procedure.', 'danger')

ALPHA = cards([
    ('Alpha-gal syndrome', ['IgE to galactose-α-1,3-galactose after <b>tick bites</b> (lone star tick in the US southeast, mid-Atlantic and midwest)',
                            'Reactions 2–6 hours after <b>mammalian meat</b> (beef, pork, lamb, venison) or dairy and gelatin',
                            'Can be <b>GI-only</b>: abdominal pain, diarrhea, nausea, vomiting; often labelled IBS',
                            'Test <b>alpha-gal specific IgE</b> in unexplained GI symptoms in endemic areas',
                            'Treat: avoid mammalian meat (trial of at least 1 month), sometimes dairy and gelatin; allergist; epinephrine if systemic reactions; avoid more tick bites']),
    ('Other food reactions to consider', ['IgE food allergy: minutes to 2 hours, hives, swelling, vomiting', 'Adult food protein-induced enterocolitis (e.g. shellfish): repeated vomiting hours later',
                                          'EoE and eosinophilic GI diseases (see <a href="#topic-dys">dysphagia &amp; EoE</a>)', 'Lactose or fructose malabsorption, FODMAP sensitivity, celiac disease',
                                          'IgG food panels are not useful']),
])

RARE = cards([
    ('Sclerosing mesenteritis', ['Fat necrosis, inflammation and fibrosis of the small-bowel mesentery; usually an <b>incidental "misty mesentery"</b> on CT',
                                 'CT clues: fat-ring sign around vessels, pseudocapsule, small nodes',
                                 'Look for associated cancer, especially lymphoma, if nodes are large or growing',
                                 'Most need no treatment; symptoms (pain, obstruction, chylous ascites): <b>corticosteroids plus tamoxifen</b>; surgery for persistent obstruction']),
    ('Ménétrier disease', ['Giant gastric folds in the fundus and body, sparing the antrum; protein-losing gastropathy (low albumin, edema), low acid',
                           'Children: often after CMV, self-limited. Adults: chronic',
                           'Diagnose with deep (snare) biopsy: foveolar hyperplasia; exclude lymphoma, cancer, Zollinger-Ellison (gastrin), H. pylori',
                           'Treat H. pylori if present; PPI, high-protein diet; cetuximab (anti-EGFR) for severe disease; gastrectomy if refractory; raised gastric cancer risk']),
])

SECTIONS = [
    ('gerd', 'bar-screen', 'gerd-func', 'Functional', 'Functional esophageal disorders &amp; belching', FUNC),
    ('anor', 'ano-sources', 'ano-cancer', 'Screening', 'Anal cancer screening', ANAL),
    ('lesion', 'lsn-sources', 'lsn-pld', 'Cystic', 'Polycystic liver disease', PLD),
    ('isch', 'isc-sources', 'isc-compress', 'Compression', 'SMA syndrome &amp; median arcuate ligament syndrome', SMA),
    ('gib', 'gib-discharge', 'gib-phg', 'Gastric vascular', 'Portal hypertensive gastropathy vs GAVE', PHG),
    ('abd', 'abd-dontmiss', 'abd-esoperf', 'Chest pain', 'Esophageal perforation &amp; Boerhaave', ESO),
    ('cdiar', 'cdr-sources', 'cdr-allergy', 'Food reactions', 'Alpha-gal syndrome &amp; food allergy', ALPHA),
    ('sys', 'sys-sources', 'sys-rare', 'Rare', 'Sclerosing mesenteritis &amp; Ménétrier disease', RARE),
]

EXTRA_SOURCES = [
    ('gerd', 'Aziz Q et al. Functional esophageal disorders (Rome IV). Gastroenterology 2016', '10.1053/j.gastro.2016.02.012'),
    ('gerd', 'Gyawali CP et al. Updates to the modern diagnosis of GERD: Lyon consensus 2.0. Gut 2024', '10.1136/gutjnl-2023-330616'),
    ('anor', 'Stier EA et al. International Anal Neoplasia Society consensus guidelines for anal cancer screening. Int J Cancer 2024', '10.1002/ijc.34850'),
    ('anor', 'Palefsky JM et al. Treatment of anal high-grade squamous intraepithelial lesions to prevent anal cancer (ANCHOR). N Engl J Med 2022', '10.1056/NEJMoa2201048'),
    ('lesion', 'EASL clinical practice guidelines on the management of cystic liver diseases. J Hepatol 2022', '10.1016/j.jhep.2022.06.002'),
    ('isch', 'Lu A et al. Median arcuate ligament syndrome: a review. J Clin Med 2024', '10.3390/jcm13092598'),
    ('abd', 'Chirica M et al. Esophageal emergencies: WSES guidelines. World J Emerg Surg 2019', '10.1186/s13017-019-0245-2'),
    ('cdiar', 'McGill SK et al. AGA clinical practice update on alpha-gal syndrome for the GI clinician. Clin Gastroenterol Hepatol 2023', '10.1016/j.cgh.2022.12.035'),
    ('sys', 'Danford CJ et al. Sclerosing mesenteritis. Am J Gastroenterol 2019', '10.14309/ajg.0000000000000167'),
    ('sys', 'Barros AR et al. Ménétrier disease: a clinical review. World J Gastroenterol 2025', '10.3748/wjg.v31.i32.108401'),
]


def add_ltpost():
    """Insert at the end of the liver group (after topic-lt), not before gstone which opens the pancreas group."""
    s = open(INDEX).read()
    tid, body, nav = build(LTPOST)
    if 'id="%s"' % tid in s:
        print('skip (exists)', tid)
        return
    a = '</section>\n<section class="spec" id="grp-panc">'
    assert s.count(a) == 1
    s = s.replace(a, body + a)
    n = '<div class="navgroup">Pancreas &amp; biliary</div>'
    assert s.count(n) == 1
    s = s.replace(n, nav + n)
    lt = re.search(r'<a href="#topic-lt">[^<]*</a>', s).group(0)
    s = s.replace(lt, lt + '<a href="#%s">%s</a>' % (tid, LTPOST['title']), 1)
    open(INDEX, 'w').write(s)
    print('added', tid)


if __name__ == '__main__':
    add_topics([CAP, RAD, PCS, OBES, OLDER])
    add_ltpost()
    for topic, before, sid, label, h2, body in SECTIONS:
        add_section(topic, before, sid, label, h2, body)
    for topic, text, doi in EXTRA_SOURCES:
        add_source(sources_id(topic)[:-len('-sources')], text, doi)
