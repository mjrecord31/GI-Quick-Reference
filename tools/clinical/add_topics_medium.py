"""Medium-priority clinical topics and sections: vascular liver disease; hepatitis A/D/E and liver abscess;
alpha-1 antitrypsin deficiency (section in the hemochromatosis topic); GI manifestations of systemic disease;
eosinophilic gastritis/enteritis (section in the dysphagia & EoE topic); hiatal hernia & Zenker's; endoscopy complications.
Idempotent: run `python3 tools/clinical/add_topics_medium.py` from the repo root."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from topiclib import table, cards, callout, p, add_topics, add_section, INDEX

VASC = dict(
    id='vasc', spec='liver', before='hcc', title='Vascular liver disease',
    sum='Budd-Chiari, sinusoidal obstruction syndrome, ischemic and congestive hepatopathy, porto-sinusoidal vascular disorder',
    intro='Point-of-care reference for liver disease caused by problems with hepatic blood flow in or out. Portal vein thrombosis has its own topic: <a href="#topic-pvt">portal vein thrombosis</a>.',
    chips=['AASLD vascular liver disorders 2021', 'EASL vascular diseases 2016'],
    sections=[
        ('vasc-overview', 'First step', 'Where is the block?',
         table(['Level', 'Disease', 'Typical labs and clues'], [
             ['Inflow (portal vein)', 'Portal vein thrombosis; porto-sinusoidal vascular disorder', 'Varices, splenomegaly with normal or near-normal liver tests'],
             ['!Sinusoids', '<b>Sinusoidal obstruction syndrome</b> (veno-occlusive disease)', 'After stem cell transplant or oxaliplatin; weight gain, tender liver, rising bilirubin'],
             ['!Hepatic veins and IVC', '<b>Budd-Chiari syndrome</b>', 'Pain, ascites (protein ≥ 2.5 g/dL, SAAG ≥ 1.1), hepatomegaly, caudate lobe enlargement'],
             ['Heart', '<b>Congestive hepatopathy</b> (right heart failure, constrictive pericarditis, Fontan circulation)', 'Mild cholestasis, raised JVP, high-protein ascites'],
             ['Hepatic artery or global hypoperfusion', '<b>Ischemic (hypoxic) hepatitis</b>; hepatic artery thrombosis after transplant', 'AST/ALT in the thousands with very high LDH'],
         ])),
        ('vasc-bc', 'Budd-Chiari', 'Budd-Chiari syndrome',
         cards([
             ('Causes (often more than one)', ['<b>Myeloproliferative neoplasm</b> (about 40%): test JAK2 V617F, then CALR and MPL; can be present with normal blood counts', 'Antiphospholipid syndrome, paroxysmal nocturnal hemoglobinuria, factor V Leiden, prothrombin variant, protein C/S or antithrombin deficiency', 'Oral contraceptives, pregnancy, Behçet disease', 'Tumor invasion (HCC, renal cell carcinoma), IVC webs']),
             ('Diagnosis', ['<b>Doppler ultrasound</b> first: absent or reversed hepatic vein flow, intrahepatic collaterals', 'CT or MRI to map the veins and IVC', 'Ascites: high protein with SAAG ≥ 1.1', 'Liver biopsy rarely needed']),
             ('Stepwise treatment', ['<b>Anticoagulation</b> for everyone without contraindication (LMWH then warfarin; DOAC data limited, avoid in Child C)', 'Treat the cause with hematology', '<b>Angioplasty or stenting</b> of short venous or IVC stenoses', '<b>TIPS</b> if not improving on anticoagulation', 'Liver transplant for failure of TIPS or acute liver failure', 'Nodules are common and mostly benign, but HCC occurs: surveillance']),
         ], 'grid3')),
        ('vasc-sos', 'Sinusoidal obstruction', 'Sinusoidal obstruction syndrome (veno-occlusive disease)',
         cards([
             ('Who and when', ['Within 21 days of myeloablative stem cell transplant (busulfan, cyclophosphamide, total body irradiation); later onset possible', 'Oxaliplatin (often subclinical, splenomegaly, "blue liver"), azathioprine, 6-thioguanine, inotuzumab and gemtuzumab ozogamicin', 'Pyrrolizidine alkaloids in herbal teas ("bush tea")']),
             ('Diagnosis and treatment', ['Bilirubin ≥ 2 mg/dL, tender hepatomegaly, ascites, weight gain &gt; 2–5% (modified Seattle/Baltimore criteria)', 'Doppler: reversed or reduced portal flow, high hepatic artery resistance', '<b>Defibrotide</b> for severe disease; diuretics and fluid balance', 'Ursodiol prophylaxis during transplant']),
         ])),
        ('vasc-isch', 'Hypoperfusion and congestion', 'Ischemic hepatitis and congestive hepatopathy',
         table(['Feature', 'Ischemic (hypoxic) hepatitis', 'Congestive hepatopathy'], [
             ['Setting', 'Shock, cardiac arrest, severe hypoxemia, sepsis (hypotension may not be documented)', 'Chronic right heart failure, tricuspid regurgitation, constrictive pericarditis, Fontan circulation'],
             ['Labs', '<b>AST/ALT often &gt; 20× ULN</b> within 1–3 days; <b>LDH very high</b> (ALT/LDH ratio &lt; 1.5); creatinine often rises', 'Mild rises in bilirubin and ALP; GGT high; ALT normal or mildly raised'],
             ['Course', 'Aminotransferases fall by about half within 72 h once perfusion is restored; bilirubin may rise later', 'Fibrosis over years ("cardiac cirrhosis"); ascites protein &gt; 2.5 g/dL'],
             ['Management', 'Treat the cause; prognosis is that of the underlying illness', 'Treat the heart; elastography is falsely high when congested; <b>Fontan:</b> regular liver imaging and HCC surveillance'],
         ])),
        ('vasc-psvd', 'Other', 'Porto-sinusoidal vascular disorder and other vascular disease',
         cards([
             ('Porto-sinusoidal vascular disorder', ['Formerly idiopathic non-cirrhotic portal hypertension or nodular regenerative hyperplasia', 'Varices, splenomegaly, preserved liver function; elastography often lower than expected', 'Associations: immunodeficiency, HIV (didanosine), azathioprine, oxaliplatin, celiac disease, autoimmune disease', 'Needs <b>liver biopsy</b> to exclude cirrhosis', 'Manage portal hypertension as in cirrhosis; watch for portal vein thrombosis']),
             ('Others', ['<b>Hereditary hemorrhagic telangiectasia:</b> liver vascular malformations, high-output heart failure, biliary ischemia; avoid liver biopsy', '<b>Hepatic artery thrombosis</b> after liver transplant: biliary strictures, graft failure; Doppler screening', 'Peliosis hepatis (anabolic steroids, Bartonella in HIV)']),
         ])),
    ],
    sources=[
        ('Northup PG, et al. Vascular liver disorders, portal vein thrombosis, and procedural bleeding in patients with liver disease: 2020 practice guidance by the AASLD. Hepatology 2021;73:366-413', '10.1002/hep.31646'),
        ('European Association for the Study of the Liver. EASL clinical practice guidelines: vascular diseases of the liver. J Hepatol 2016;64:179-202', '10.1016/j.jhep.2015.07.040'),
    ])

OHEP = dict(
    id='ohep', spec='liver', before='masld', title='Hepatitis A, D &amp; E and liver abscess',
    sum='Hepatitis A, delta and E serology and management, post-exposure prophylaxis, pyogenic, amebic and hydatid liver abscess',
    intro='Point-of-care reference for viral hepatitis other than B and C, and for liver abscesses. Hepatitis B and C are in <a href="#topic-vhep">viral hepatitis B &amp; C</a>.',
    chips=['ACIP hepatitis A 2020', 'EASL hepatitis E 2018', 'EASL hepatitis D 2023'],
    sections=[
        ('ohep-compare', 'First step', 'Hepatitis A, D and E at a glance',
         table(['', 'Hepatitis A', 'Hepatitis D (delta)', 'Hepatitis E'], [
             ['Spread', 'Fecal-oral; outbreaks among people experiencing homelessness, people who use drugs, men who have sex with men, travelers', 'Blood and sex; <b>needs hepatitis B (HBsAg)</b>', 'Genotypes 1–2: contaminated water (Asia, Africa). Genotypes 3–4: undercooked pork, game, shellfish (Europe, US)'],
             ['Test', 'IgM anti-HAV', 'Anti-HDV antibody, then <b>HDV RNA</b> if positive', 'IgM anti-HEV <b>and HEV RNA</b> (RNA essential if immunosuppressed)'],
             ['Chronic?', 'No', 'Yes: superinfection of a hepatitis B carrier becomes chronic in about 90%', 'Only in immunosuppressed (solid organ transplant, chemotherapy, HIV)'],
             ['Severe disease', 'Acute liver failure (rare; higher risk over 50 or with chronic liver disease)', 'Fastest progression to cirrhosis and HCC of all viral hepatitis', 'Pregnancy (genotype 1: acute liver failure); decompensation in pre-existing cirrhosis'],
             ['Prevention', 'Vaccine (2 doses)', 'Hepatitis B vaccination', 'Food and water hygiene (vaccine only in China)'],
         ])),
        ('ohep-hav', 'Hepatitis A', 'Hepatitis A: management and prophylaxis',
         cards([
             ('Management', ['Supportive; usually resolves in weeks (cholestatic or relapsing courses occur)', 'Admit if INR is rising, encephalopathy, unable to drink', 'Notify public health; exclude from food handling until non-infectious']),
             ('Post-exposure prophylaxis (within 2 weeks)', ['Healthy, age ≥ 12 months: <b>hepatitis A vaccine</b>', 'Over 40: vaccine; immune globulin may be added depending on risk', 'Immunocompromised or chronic liver disease: <b>immune globulin plus vaccine</b>', 'Infants &lt; 12 months: immune globulin']),
             ('Who to vaccinate', ['All children', 'Chronic liver disease, HIV, people who use drugs, people experiencing homelessness, men who have sex with men, travelers, occupational risk', 'Check immunity before vaccinating only if likely already immune']),
         ], 'grid3')),
        ('ohep-hdv', 'Hepatitis D', 'Hepatitis D (delta)',
         cards([
             ('Who to test', ['EASL 2023: test <b>every HBsAg-positive person</b> at least once', 'Repeat if risk continues or liver disease worsens unexpectedly', 'Suspect when hepatitis B is active despite low HBV DNA']),
             ('Treatment', ['<b>Bulevirtide</b> (entry inhibitor, daily injection): approved in Europe; availability varies by country', 'Peginterferon alfa for 48 weeks in suitable patients (low sustained response)', 'Nucleos(t)ide analogues treat hepatitis B but not delta', 'Cirrhosis: HCC surveillance; refer for transplant evaluation when decompensated']),
         ])),
        ('ohep-hev', 'Hepatitis E', 'Hepatitis E',
         cards([
             ('When to think of it', ['Any acute hepatitis, including suspected drug-induced liver injury', 'Older men in high-income countries (genotype 3)', 'Raised ALT in a transplant recipient', 'Extrahepatic: Guillain-Barré syndrome, neuralgic amyotrophy, glomerulonephritis']),
             ('Management', ['Acute infection: supportive', '<b>Chronic hepatitis E</b> (RNA &gt; 3 months): reduce immunosuppression first', 'Then <b>ribavirin</b> for 12 weeks', 'Pregnancy with acute liver failure: transfer to a specialist center']),
         ])),
        ('ohep-abscess', 'Liver abscess', 'Liver abscess',
         table(['Type', 'Who and clues', 'Diagnosis', 'Treatment'], [
             ['!<b>Pyogenic</b>', 'Biliary disease (most common source), diverticulitis or appendicitis (portal), bacteremia, recent biliary procedure; diabetes. <b>Klebsiella pneumoniae</b> (hypervirulent, East Asian patients: watch for endophthalmitis and meningitis), <b>Streptococcus anginosus</b> group, E. coli, anaerobes', 'CT or ultrasound; blood cultures (positive in about half); aspirate culture', '<b>Drainage</b> (percutaneous aspiration or catheter) for abscesses &gt; 3–5 cm; antibiotics such as ceftriaxone + metronidazole or piperacillin-tazobactam for 4–6 weeks (IV then oral). Look for the source: colonoscopy is reasonable after Klebsiella or S. anginosus abscess with no other source'],
             ['<b>Amebic</b> (<i>Entamoeba histolytica</i>)', 'Young men, travel to or origin from endemic areas; often a single right-lobe abscess; diarrhea often absent', 'Amebic serology (antigen or antibody)', '<b>Metronidazole</b> 7–10 days, then a luminal agent (paromomycin); drainage rarely needed'],
             ['<b>Hydatid cyst</b> (<i>Echinococcus</i>)', 'Sheep or dog contact; cyst with daughter cysts, calcified wall', 'Imaging, serology', 'Albendazole plus PAIR or surgery at an expert center; <b>avoid blind aspiration</b> (anaphylaxis, spread)'],
         ])),
    ],
    sources=[
        ('Nelson NP, et al. Prevention of hepatitis A virus infection in the United States: recommendations of the ACIP, 2020. MMWR Recomm Rep 2020;69(5):1-38', '10.15585/mmwr.rr6905a1'),
        ('European Association for the Study of the Liver. EASL clinical practice guidelines on hepatitis E virus infection. J Hepatol 2018;68:1256-1271', '10.1016/j.jhep.2018.03.005'),
        ('European Association for the Study of the Liver. EASL clinical practice guidelines on hepatitis delta virus. J Hepatol 2023;79:433-460', '10.1016/j.jhep.2023.05.001'),
    ])

SYS = dict(
    id='sys', spec='proc', before='preg', title='GI manifestations of systemic disease',
    sum='Scleroderma, amyloidosis, sickle cell disease, sarcoidosis, graft-versus-host disease and other systemic conditions',
    intro='Point-of-care reference for gut and liver involvement in multisystem disease. Infections in immunocompromised patients and checkpoint inhibitor toxicity have their own topics: <a href="#topic-immuno">GI infections in the immunocompromised</a> and <a href="#topic-ici">immune checkpoint inhibitor colitis &amp; hepatitis</a>.',
    chips=['EBMT GVHD 2020', 'Reviews: systemic sclerosis, amyloidosis, sickle hepatopathy'],
    sections=[
        ('sys-ssc', 'Systemic sclerosis', 'Systemic sclerosis (scleroderma)',
         table(['Site', 'What happens', 'Management'], [
             ['!<b>Esophagus</b> (up to 90%)', 'Absent peristalsis and a weak LES: severe reflux, strictures, Barrett\'s; dysphagia', 'High-dose PPI; avoid fundoplication (aperistalsis); dilate strictures'],
             ['<b>Stomach</b>', 'Gastroparesis; <b>GAVE</b> ("watermelon stomach") causing iron deficiency', 'Prokinetics; argon plasma coagulation or band ligation for GAVE'],
             ['<b>Small bowel</b>', 'Dysmotility, <b>SIBO</b>, pseudo-obstruction, pneumatosis, malabsorption', 'Cyclic antibiotics for SIBO; prucalopride or low-dose octreotide; nutrition support, sometimes parenteral'],
             ['<b>Colon and anorectum</b>', 'Constipation, wide-mouthed diverticula, fecal incontinence (internal sphincter atrophy)', 'Laxatives; biofeedback; sacral nerve stimulation'],
             ['<b>Liver</b>', 'Primary biliary cholangitis (anti-centromere antibodies)', 'Ursodiol'],
         ])),
        ('sys-amyl', 'Amyloidosis', 'Amyloidosis',
         cards([
             ('GI and liver features', ['Macroglossia (AL type)', 'Dysmotility, pseudo-obstruction, early satiety', 'Diarrhea, malabsorption, protein-losing enteropathy', 'GI bleeding from fragile vessels', 'Hepatomegaly with a <b>raised ALP</b> out of proportion; jaundice is a poor sign']),
             ('Diagnosis', ['Biopsy with <b>Congo red</b> (apple-green birefringence): fat pad, rectum, duodenum or stomach', 'Type the amyloid (mass spectrometry): AL, ATTR, AA', 'Serum free light chains, immunofixation; cardiac work-up', 'Liver biopsy carries a higher bleeding risk']),
             ('Management', ['AL: hematology (chemotherapy, stem cell transplant)', 'ATTR: tafamidis, gene silencers', 'AA: treat the inflammatory cause', 'Symptomatic: small meals, prokinetics, antidiarrheals, nutrition']),
         ], 'grid3')),
        ('sys-sickle', 'Sickle cell disease', 'Sickle cell disease',
         table(['Problem', 'Features', 'Management'], [
             ['<b>Pigment gallstones</b>', 'Common from childhood (hemolysis)', 'Cholecystectomy for symptomatic stones (often also offered for asymptomatic stones)'],
             ['!<b>Acute sickle hepatic crisis</b>', 'Fever, right upper quadrant pain, tender liver, jaundice, ALT usually &lt; 300', 'Fluids, analgesia, oxygen; exclude cholecystitis and duct stones'],
             ['<b>Hepatic sequestration</b>', 'Enlarging liver with a falling hemoglobin', 'Careful transfusion (risk of overshoot when cells are released)'],
             ['<b>Sickle cell intrahepatic cholestasis</b>', 'Very high bilirubin, coagulopathy, encephalopathy, renal failure', '<b>Exchange transfusion</b>; can mimic acute liver failure'],
             ['Chronic', 'Transfusional iron overload, viral hepatitis, sickle cholangiopathy', 'Iron chelation; MRI for liver iron'],
             ['<b>Abdominal crisis</b>', 'Vaso-occlusive pain, ileus ("girdle syndrome")', 'Supportive; exclude surgical causes'],
         ])),
        ('sys-sarc', 'Sarcoidosis', 'Sarcoidosis',
         cards([
             ('Liver', ['Granulomas in most patients on biopsy; usually silent', 'Cholestatic pattern (raised ALP and GGT)', 'Rarely: chronic cholestasis resembling PBC or PSC, presinusoidal portal hypertension, cirrhosis', 'Treatment for symptoms, progressive cholestasis or portal hypertension: corticosteroids; ursodiol for cholestasis']),
             ('Gut', ['Stomach is the most often involved luminal organ: antral ulcers, thickened folds, outlet narrowing', 'Rare small-bowel and colonic disease can mimic Crohn\'s (non-caseating granulomas)', 'Exclude TB, fungal infection and Crohn\'s before diagnosing GI sarcoid']),
         ])),
        ('sys-gvhd', 'GVHD', 'Graft-versus-host disease of the gut and liver',
         cards([
             ('Acute GI GVHD', ['After allogeneic stem cell transplant: large-volume secretory diarrhea, cramping, bleeding; upper GI: anorexia, nausea', 'Stage by stool volume: 1 = 500–999 mL/day; 2 = 1000–1500; 3 = &gt; 1500; 4 = severe pain, ileus or bloody stool', '<b>Exclude infection</b> (C. difficile, CMV, adenovirus, norovirus) and drug causes (mycophenolate, magnesium)', 'Flexible sigmoidoscopy and EGD biopsies: crypt cell apoptosis']),
             ('Treatment', ['Systemic steroids (methylprednisolone 2 mg/kg; 1 mg/kg can be enough for grade 2 with isolated upper GI or skin disease)', 'Add non-absorbable budesonide or beclomethasone', 'Steroid-refractory: <b>ruxolitinib</b>', 'Nutrition, octreotide for volume, infection prophylaxis']),
             ('Liver and chronic GVHD', ['Liver GVHD: cholestatic jaundice; differential includes sinusoidal obstruction syndrome, drugs, viral infection, iron overload', 'Chronic GVHD: esophageal webs and strictures, exocrine pancreatic insufficiency, weight loss']),
         ], 'grid3')),
        ('sys-other', 'Other conditions', 'Other systemic diseases with GI features',
         table(['Condition', 'GI and liver features'], [
             ['Diabetes', 'Gastroparesis, diarrhea (autonomic, metformin, SIBO), constipation, MASLD, pancreatic insufficiency'],
             ['Thyroid', 'Hyperthyroidism: rapid transit, diarrhea, raised ALP. Hypothyroidism: constipation, pseudo-obstruction, ascites'],
             ['Adrenal insufficiency', 'Nausea, vomiting, abdominal pain, weight loss (can mimic an acute abdomen)'],
             ['Hypercalcemia', 'Constipation, peptic ulcer, pancreatitis'],
             ['Lupus and vasculitis', 'Lupus enteritis and mesenteric vasculitis, protein-losing enteropathy; PAN: mesenteric ischemia; IgA vasculitis: intussusception, bleeding; EGPA: eosinophilic gut involvement'],
             ['Behçet disease', 'Deep ileocecal ulcers that mimic Crohn\'s, oral and genital ulcers'],
             ['Systemic mastocytosis', 'Diarrhea, ulcers, hepatosplenomegaly, flushing; serum tryptase'],
             ['Ehlers-Danlos (hypermobile)', 'Functional GI symptoms, dysmotility, rectal prolapse'],
             ['Chronic kidney disease', 'Angioectasia, uremic gastritis, constipation'],
             ['Heart failure', 'Congestive hepatopathy (see <a href="#topic-vasc">vascular liver disease</a>), ischemic colitis, poor absorption of oral diuretics'],
         ])),
    ],
    sources=[
        ('Volkmann ER, McMahan Z. Gastrointestinal involvement in systemic sclerosis: pathogenesis, assessment and treatment. Curr Opin Rheumatol 2022;34:328-336', '10.1097/BOR.0000000000000899'),
        ('Bansal R, et al. Small bowel amyloidosis. Curr Gastroenterol Rep 2018;20:11', '10.1007/s11894-018-0616-y'),
        ('Praharaj DL, Anand AC. Sickle hepatopathy. J Clin Exp Hepatol 2021;11:82-96', '10.1016/j.jceh.2020.08.003'),
        ('Penack O, et al. Prophylaxis and management of graft versus host disease after stem-cell transplantation: updated consensus recommendations of the EBMT. Lancet Haematol 2020;7:e157-e167', '10.1016/S2352-3026(19)30256-X'),
    ])

HH = dict(
    id='hh', spec='upper', before='gp', title='Hiatal hernia &amp; Zenker\'s diverticulum',
    sum='Sliding vs paraesophageal hernia, Cameron lesions, gastric volvulus, Zenker\'s and other esophageal diverticula',
    intro='Point-of-care reference for structural problems of the esophagogastric junction and the pharyngoesophageal segment. Reflux management is in <a href="#topic-gerd">GERD &amp; Barrett\'s</a>; the operations are drawn in the <a href="anatomy.html">surgical anatomy explorer</a>.',
    chips=['SAGES hiatal hernia 2013', 'ESGE motility disorders part 2, 2020'],
    sections=[
        ('hh-types', 'First step', 'Types of hiatal hernia',
         table(['Type', 'Anatomy', 'Clinical picture'], [
             ['!<b>I: sliding</b> (about 95%)', 'GE junction moves up into the chest', 'Reflux; usually treated medically'],
             ['<b>II: paraesophageal</b>', 'GE junction stays in place; fundus herniates beside the esophagus', 'Postprandial pain, early satiety, dysphagia, anemia'],
             ['<b>III: mixed</b>', 'GE junction and fundus both above the diaphragm (most paraesophageal hernias)', 'As type II; volvulus risk'],
             ['<b>IV</b>', 'Another organ (colon, spleen, small bowel) in the sac', 'Obstruction, ischemia'],
         ]) +
         cards([
             ('Diagnosis', ['<b>Barium esophagram</b>: best map of the anatomy and any volvulus', 'EGD: hernia size (≥ 2 cm axial length), Hill grade of the flap valve, Cameron lesions, esophagitis', 'CT for large or complex hernias and in the acute setting', '<b>High-resolution manometry</b> before surgery (exclude achalasia and absent contractility)']),
             ('Complications', ['<b>Cameron lesions</b>: linear erosions at the diaphragmatic pinch → iron deficiency anemia; treat with PPI and iron, surgery if refractory', 'Respiratory symptoms, aspiration', '<b>Acute gastric volvulus</b>: emergency']),
         ])),
        ('hh-manage', 'Management', 'When to repair',
         table(['Situation', 'Approach'], [
             ['Sliding hernia with GERD', 'Treat reflux; anti-reflux surgery with hernia repair for refractory or complicated reflux'],
             ['!Symptomatic paraesophageal hernia', '<b>Elective laparoscopic repair</b> (hernia reduction, sac excision, crural closure, usually a fundoplication); mesh use is debated'],
             ['Asymptomatic paraesophageal hernia', 'Watchful waiting is reasonable, especially in older or frail patients; repair can be considered in fit, younger patients'],
             ['Acute gastric volvulus', 'Borchardt triad: severe epigastric pain, unproductive retching, inability to pass an NG tube. Decompress (NG or endoscopic), urgent surgery; strangulation and perforation risk'],
         ])),
        ('hh-zenker', 'Zenker\'s', 'Zenker\'s diverticulum',
         cards([
             ('Recognize', ['Pulsion diverticulum through <b>Killian\'s triangle</b>, above the cricopharyngeus, from upper esophageal sphincter dysfunction', 'Older adults: dysphagia, regurgitation of undigested food hours later, halitosis, gurgling, cough, aspiration, weight loss', '<b>Barium swallow</b> confirms it', 'Care at endoscopy: the scope can enter the pouch and perforate it']),
             ('Treat (symptomatic patients)', ['<b>Flexible endoscopic septotomy</b> (cricopharyngeal myotomy) including Z-POEM: ESGE preferred option for most', 'Rigid endoscopic stapling (ENT)', 'Open diverticulectomy with cricopharyngeal myotomy for large pouches or failed endoscopic therapy', 'Small, asymptomatic: observe']),
         ]) +
         table(['Other esophageal diverticula', 'Mechanism', 'Note'], [
             ['Mid-esophageal', 'Traction (mediastinal lymph nodes, TB, histoplasmosis) or motility disorder', 'Usually asymptomatic'],
             ['Epiphrenic', 'Pulsion above the LES, associated with achalasia and spastic motility disorders', 'Manometry; treat the motility disorder (myotomy ± diverticulectomy)'],
             ['Killian-Jamieson', 'Below the cricopharyngeus, lateral', 'Rare; surgical'],
         ])),
    ],
    sources=[
        ('Kohn GP, et al. Guidelines for the management of hiatal hernia (SAGES). Surg Endosc 2013;27:4409-4428', '10.1007/s00464-013-3173-3'),
        ('Weusten BLAM, et al. Endoscopic management of gastrointestinal motility disorders - part 2: ESGE guideline. Endoscopy 2020;52:600-614', '10.1055/a-1171-3174'),
    ])

ENDOCX = dict(
    id='endocx', spec='proc', before='nut', title='Endoscopy complications',
    sum='Perforation recognition and closure, post-polypectomy bleeding, post-ERCP pancreatitis, coagulation syndrome, sedation and other adverse events',
    intro='Point-of-care reference for recognizing and managing adverse events after GI endoscopy. Bowel preparation, antithrombotic management and ERCP-specific complications are also covered in <a href="#topic-endo">endoscopy logistics</a>.',
    chips=['ESGE iatrogenic perforation 2020', 'ESGE polypectomy and EMR 2024', 'ASGE post-ERCP pancreatitis 2023'],
    sections=[
        ('ecx-perf', 'Perforation', 'Iatrogenic perforation',
         cards([
             ('Recognize', ['During the procedure: visible defect, fat or organs seen, "target sign" on a resected specimen, rapid loss of insufflation', 'Afterwards: pain out of proportion, distension, fever, tachycardia, subcutaneous emphysema, peritonitis', '<b>CT with contrast</b>; small amounts of free air after EMR/ESD or PEG can be benign if the patient is well', 'Esophagus: water-soluble contrast study or CT; chest pain, crepitus, pleural effusion']),
             ('Manage', ['<b>Close it at the time if possible</b>: through-the-scope clips (small defects), over-the-scope clip (larger), endoloop with clips; covered stent for esophageal defects', 'Switch to <b>CO₂</b>; needle decompression for tension pneumoperitoneum', 'NPO, IV fluids, <b>broad-spectrum IV antibiotics</b>, early surgical review', '<b>Surgery</b>: delayed recognition with peritonitis, large defects, failed closure, or clinical deterioration']),
             ('After ERCP (Stapfer types)', ['I: duodenal wall (scope-induced): surgery or over-the-scope clip', 'II: periampullary (sphincterotomy): usually conservative ± biliary/duodenal stent', 'III: duct injury from a guidewire or basket: drainage, conservative', 'IV: retroperitoneal air only: no treatment']),
         ], 'grid3')),
        ('ecx-bleed', 'Bleeding', 'Post-polypectomy and post-resection bleeding',
         cards([
             ('Risk and prevention', ['Higher risk: polyp ≥ 20 mm, right colon, pedunculated with a thick stalk, anticoagulation, hot snare, older age', '<b>Cold snare</b> for polyps &lt; 10 mm (ESGE 2024)', '<b>Prophylactic clip closure</b> after EMR of large (≥ 20 mm) non-pedunculated right-colon lesions', 'Detachable loop or clips on the stalk of large pedunculated polyps', 'Plan antithrombotics in advance (<a href="#endo-at">antithrombotics before endoscopy</a>)']),
             ('Delayed bleeding (up to ~30 days, most within 7)', ['Many stop spontaneously', 'Resuscitate; hold anticoagulants and assess reversal', 'Repeat colonoscopy if ongoing hematochezia or instability (rapid prep), then clips or thermal therapy', 'CT angiography and embolization if endoscopy fails']),
         ])),
        ('ecx-other', 'Other adverse events', 'Other adverse events',
         table(['Event', 'Features', 'Management'], [
             ['!<b>Post-ERCP pancreatitis</b>', 'New pain with lipase ≥ 3× ULN after ERCP', 'Prevention: rectal indomethacin 100 mg, periprocedural lactated Ringer\'s, pancreatic stent in high-risk cases. See <a href="#endo-ercp">ERCP complications</a>'],
             ['<b>Post-polypectomy coagulation syndrome</b>', 'Pain, fever, leukocytosis and localized tenderness 1–5 days after hot resection, <b>without</b> free air', 'Antibiotics, bowel rest, analgesia; CT to exclude perforation'],
             ['<b>Sedation events</b>', 'Hypoxia, hypotension, aspiration (higher with retained gastric contents, e.g. GLP-1 receptor agonists)', 'Airway support, reversal agents; see <a href="#endo-glp">GLP-1 receptor agonists and endoscopy</a>'],
             ['<b>Infection</b>', 'Cholangitis after incomplete biliary drainage; PEG site infection', 'Antibiotic prophylaxis: PEG placement, cirrhosis with GI bleeding, ERCP when drainage may be incomplete; not for endocarditis prevention alone'],
             ['<b>Splenic injury</b>', 'Left upper quadrant or left shoulder pain and falling hemoglobin after colonoscopy', 'CT; often embolization or splenectomy'],
             ['<b>Capsule retention</b>', 'Capsule still present ≥ 2 weeks', 'Often asymptomatic; retrieve with enteroscopy or surgery if obstructing'],
             ['<b>PEG complications</b>', 'Buried bumper, leakage, dislodgement', 'See <a href="#topic-tubes">tubes &amp; drains</a>'],
         ])),
    ],
    sources=[
        ('Paspatis GA, et al. Diagnosis and management of iatrogenic endoscopic perforations: ESGE position statement, update 2020. Endoscopy 2020;52:792-810', '10.1055/a-1222-3191'),
        ('Ferlitsch M, et al. Colorectal polypectomy and endoscopic mucosal resection: ESGE guideline, update 2024. Endoscopy 2024;56:516-545', '10.1055/a-2304-3219'),
        ('Buxbaum JL, et al. ASGE guideline on post-ERCP pancreatitis prevention strategies. Gastrointest Endosc 2023;97:153-162', '10.1016/j.gie.2022.10.005'),
    ])

AATD_BODY = (cards([
    ('Why the liver is injured', ['The <b>Z variant</b> misfolds and polymerizes inside hepatocytes (gain of toxic function); the lung is injured by too little circulating protein',
                                  '<b>PiZZ:</b> neonatal cholestasis; in adults fibrosis, cirrhosis and HCC (risk rises with age, obesity, alcohol)',
                                  '<b>PiMZ</b> (heterozygotes): a disease modifier with more fibrosis when combined with MASLD or alcohol',
                                  'Biopsy: PAS-positive, diastase-resistant globules']),
    ('Testing', ['<b>Serum AAT level plus phenotype or genotype</b>', 'Test in unexplained chronic liver disease or cirrhosis, emphysema before 45, unexplained bronchiectasis, panniculitis, and first-degree relatives', 'Low levels occur in ZZ, SZ and null variants; inflammation can raise a borderline level']),
    ('Management', ['No alcohol, no smoking, weight control, hepatitis A and B vaccination', 'Fibrosis staging with elastography; HCC surveillance once cirrhotic', 'IV augmentation therapy helps the lungs, <b>not</b> the liver', '<b>Liver transplant</b> cures the liver disease (the new liver makes normal AAT)', 'RNA-interference therapies that block Z-protein production are in trials']),
], 'grid3'))

EGID_BODY = (p('<b>Naming (2022 international consensus):</b> eosinophilic GI disease (EGID) is the umbrella term; non-EoE disease is named by site: eosinophilic gastritis (EoG), enteritis (EoN; duodenitis EoD) and colitis (EoC). "Eosinophilic gastroenteritis" is no longer preferred.') +
             cards([
                 ('Presentation by layer', ['<b>Mucosal</b> (most common): pain, nausea, vomiting, early satiety, diarrhea, iron deficiency, protein-losing enteropathy', '<b>Muscular</b>: wall thickening, gastric outlet or small-bowel obstruction', '<b>Serosal</b>: eosinophilic ascites', 'Peripheral eosinophilia in many but not all; atopy common; EoE often coexists']),
                 ('Diagnosis', ['Take <b>multiple biopsies</b> from stomach and duodenum even if the mucosa looks normal (and the esophagus)', 'Proposed thresholds: stomach ≥ 30 eosinophils/hpf in ≥ 5 hpf; duodenum ≥ 30/hpf in ≥ 3 hpf', '<b>Exclude secondary causes</b>: parasites (test <b>Strongyloides</b> before steroids), drugs, IBD, celiac disease, H. pylori, EGPA, hypereosinophilic syndrome (eosinophils &gt; 1500/µL with organ damage), lymphoma, mastocytosis']),
                 ('Treatment', ['No approved drug; refer to a specialist center', '<b>Diet</b>: empiric elimination or elemental diet', '<b>Corticosteroids</b>: prednisone short course, or budesonide (open capsule or slurry for stomach and duodenum; enteric-coated for ileum and colon)', 'PPIs help some patients', 'Biologics under study; dilation for strictures']),
             ], 'grid3'))


def rename_hemo():
    s = open(INDEX).read()
    old, new = 'Hemochromatosis &amp; Wilson disease', 'Hemochromatosis, Wilson &amp; AATD'
    if new in s:
        return
    n = s.count(old) + s.count('Hemochromatosis &amp; Wilson Disease')
    s = s.replace(old, new).replace('<h1>Hemochromatosis &amp; Wilson Disease</h1>', '<h1>Hemochromatosis, Wilson Disease &amp; AATD</h1>')
    open(INDEX, 'w').write(s)
    print('renamed hemochromatosis topic in', n, 'places')


def add_source(sec_id, text, doi):
    s = open(INDEX).read()
    if doi in s.split('id="%s"' % sec_id, 1)[1].split('</section>', 1)[0]:
        return
    i = s.index('id="%s"' % sec_id)
    j = s.index('</ol>', i) if s.find('</ol>', i) != -1 and s.find('</ol>', i) < s.index('</section>', i) else s.index('</ul>', i)
    s = s[:j] + '<li><a href="https://doi.org/%s" rel="noopener" target="_blank">%s</a></li>\n' % (doi, text) + s[j:]
    open(INDEX, 'w').write(s)
    print('source added to', sec_id)


if __name__ == '__main__':
    add_topics([VASC, OHEP, SYS, HH, ENDOCX])
    add_section('hemo', 'hw-sources', 'hw-aatd', 'Alpha-1 antitrypsin', 'Alpha-1 antitrypsin deficiency (AATD)', AATD_BODY)
    rename_hemo()
    add_section('dys', 'dys-sources', 'dys-egid', 'Beyond the esophagus', 'Eosinophilic gastritis, enteritis and colitis', EGID_BODY)
    add_source('hw-sources', 'Strnad P, McElvaney NG, Lomas DA. Alpha1-antitrypsin deficiency. N Engl J Med 2020;382:1443-1455', '10.1056/NEJMra1910234')
    add_source('dys-sources', 'Dellon ES, et al. International consensus recommendations for eosinophilic gastrointestinal disease nomenclature. Clin Gastroenterol Hepatol 2022;20:2474-2484', '10.1016/j.cgh.2022.02.017')
