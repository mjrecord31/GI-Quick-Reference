"""Insert new no-artwork classes into assets/js/pharm-data.js (idempotent)."""
F = '/home/user/gi-quick-reference/assets/js/pharm-data.js'
s = open(F).read()
if 'N.ironpo' in s:
    print('exists'); raise SystemExit

CLASSES = r"""
  /* ===== no module: iron, endoscopy, Wilson, HDV, esophagitis anti-infectives, transplant ===== */
  N.ironpo = { name: 'Oral iron', short: 'Fe PO', sys: 'blood', scene: null, hook: null, hl: [],
    loc: 'duodenum', chain: ['Ferrous sulfate, gluconate or fumarate; ferric maltol', 'Duodenal enterocyte', 'DMT1 (Fe²⁺ uptake), then ferroportin export', 'Iron joins transferrin and reaches the marrow', 'Iron deficiency anemia; restores stores'],
    target: 'DMT1 / ferroportin (absorption pathway)',
    mech: 'Ferrous (Fe²⁺) iron is taken up by DMT1 on duodenal enterocytes and exported by ferroportin into plasma. Each dose raises hepcidin for about 24 hours, which blocks ferroportin, so alternate-day dosing absorbs a larger fraction.',
    phys: 'Hemoglobin rises about 1–2 g/dL over 3–4 weeks; continue 3 months after correction to refill stores.',
    uses: ['Iron deficiency with or without anemia', 'Pregnancy (with folate)', 'After bleeding when the gut absorbs normally'],
    pearl: 'One tablet daily or every other day works as well as three times daily and causes fewer GI side effects. Take on an empty stomach with vitamin C; avoid PPIs, tea, calcium and dairy at the same time.',
    board: 'A reticulocyte rise within 7–10 days and hemoglobin rise of ≥ 1 g/dL in 2–4 weeks confirms response; failure suggests ongoing loss, malabsorption (celiac, H. pylori, atrophic gastritis, bariatric surgery) or non-adherence.',
    ae: ['Nausea, epigastric pain, constipation or diarrhea', 'Black stools (not melena: guaiac can be negative)', 'Pill esophagitis', 'Accidental overdose dangerous in children'],
    q: { q: 'Why can alternate-day oral iron absorb better than daily dosing?', a: 'Each dose raises hepcidin for about a day, which blocks ferroportin; skipping a day lets hepcidin fall so more of the next dose is absorbed.' },
    pitfall: 'Inflammatory bowel disease, CKD and heart failure raise hepcidin: oral iron often fails, so use IV iron.',
    drugs: [] };
  N.ironiv = { name: 'IV iron', short: 'Fe IV', sys: 'blood', scene: null, hook: null, hl: [],
    loc: 'blood', chain: ['Iron-carbohydrate complex (ferric carboxymaltose, derisomaltose, sucrose, ferumoxytol, LMW dextran)', 'Plasma → macrophages', 'Macrophage processing releases iron to transferrin', 'Bypasses gut absorption and hepcidin block at the enterocyte', 'Faster, larger repletion in 1–2 infusions'],
    target: 'Macrophage iron release to transferrin',
    mech: 'The carbohydrate shell carries iron to macrophages of the reticuloendothelial system, which release it to transferrin over days. Stable complexes allow large single doses.',
    phys: 'Replaces the whole deficit in one or two visits; hemoglobin rises over 2–4 weeks.',
    uses: ['Oral intolerance or failure', 'IBD (active disease or Hb < 10 g/dL)', 'Malabsorption, bariatric surgery, celiac disease', 'Ongoing GI blood loss (angioectasia, HHT)', 'CKD, heart failure, late pregnancy (2nd–3rd trimester)'],
    pearl: 'Use the Ganzoni formula or a simplified 1,000–1,500 mg dose. Ferric carboxymaltose causes hypophosphatemia (FGF23 effect), which can lead to osteomalacia with repeated doses; ferric derisomaltose causes it less often.',
    board: 'True anaphylaxis is rare with modern products; most reactions are self-limited infusion (Fishbane) reactions: stop, wait, and restart slowly. Avoid premedicating with diphenhydramine (it causes hypotension that mimics a reaction).',
    ae: ['Infusion reactions (rarely anaphylaxis)', 'Hypophosphatemia (ferric carboxymaltose)', 'Skin staining if extravasated', 'Ferumoxytol interferes with MRI for months'],
    q: { q: 'Which IV iron most often causes symptomatic hypophosphatemia?', a: 'Ferric carboxymaltose (raises intact FGF23, causing renal phosphate wasting).' },
    pitfall: 'Avoid in the first trimester and during active bacteremia. Check ferritin and TSAT no sooner than 4 weeks after a dose (falsely high early).',
    drugs: [] };
  N.prep = { name: 'Bowel preparation', short: 'Prep', sys: 'endo', scene: null, hook: null, hl: [],
    loc: 'colon', chain: ['PEG-electrolyte, sodium sulfate, sodium picosulfate–magnesium citrate', 'Small bowel and colon lumen', 'Non-absorbed solute (osmotic) ± stimulant (picosulfate)', 'Large-volume watery diarrhea clears stool', 'Clean colon for colonoscopy (BBPS ≥ 2 in every segment)'],
    target: 'Osmotic load (± colonic stimulant)',
    mech: 'Poorly absorbed PEG or sulfate salts hold water in the lumen; picosulfate is converted by colonic bacteria into an active stimulant laxative. Electrolytes in the solution limit net fluid and salt shifts.',
    phys: 'Liquid stool within 1–3 hours; the second half of a split dose taken 4–6 hours before the procedure gives the cleanest right colon.',
    uses: ['Colonoscopy and flexible sigmoidoscopy', 'Capsule endoscopy (small-volume PEG)', 'Before some colorectal surgery (with oral antibiotics)'],
    pearl: 'Split dosing beats evening-before dosing in every trial. Finish the last dose at least 2 hours before sedation. Low-residue diet the day before is enough for most.',
    board: 'Sodium phosphate preps are avoided: acute phosphate nephropathy. Use PEG (iso-osmotic) for kidney disease, heart failure, cirrhosis with ascites, and the elderly on diuretics.',
    ae: ['Nausea, vomiting, bloating', 'Hyponatremia (rare; high water intake, SIADH drugs)', 'Hypokalemia, hypermagnesemia (magnesium preps in CKD)', 'Aspiration if vomiting with low consciousness'],
    q: { q: 'Which prep is safest in advanced CKD?', a: 'PEG-electrolyte lavage solution (iso-osmotic, no phosphate or magnesium load).' },
    pitfall: 'Inadequate prep (BBPS < 2 in any segment) means repeating colonoscopy within a year. Reinforce instructions for prior poor prep, diabetes, opioids, constipation and cirrhosis.',
    drugs: [] };
  N.benzo = { name: 'Benzodiazepine (procedural sedation)', short: 'BZD', sys: 'endo', scene: null, hook: null, hl: [],
    loc: 'cns', chain: ['Midazolam', 'Brain (GABA-A receptor)', 'Benzodiazepine site: more frequent chloride-channel opening', 'Sedation, anxiolysis, anterograde amnesia', 'Moderate ("conscious") sedation for endoscopy'],
    target: 'GABA-A receptor (benzodiazepine site)',
    mech: 'Positive allosteric modulator of the GABA-A receptor: increases the frequency of chloride-channel opening when GABA binds.',
    phys: 'Onset 1–3 minutes IV; peak about 5 minutes; amnesia is a useful effect.',
    uses: ['Moderate sedation with an opioid for EGD and colonoscopy', 'Alcohol withdrawal (other benzodiazepines)', 'Seizures'],
    pearl: 'Give 1–2 mg, wait 2–3 minutes before more; elderly, cirrhosis and COPD need less. Effects add to opioids (respiratory depression).',
    board: 'In cirrhosis, midazolam can precipitate encephalopathy; propofol (short half-life) is often preferred.',
    ae: ['Respiratory depression (with opioids)', 'Paradoxical agitation', 'Hypotension', 'Prolonged effect in liver disease, elderly, CYP3A4 inhibitors'],
    q: { q: 'What reverses midazolam, and what is the risk?', a: 'Flumazenil; it can provoke seizures in long-term benzodiazepine users, and sedation can return when it wears off.' },
    pitfall: 'Patients on chronic benzodiazepines, opioids or cannabis often need more; plan anesthesia support.',
    drugs: [] };
  N.sedopi = { name: 'Opioid (procedural analgesia)', short: 'Opioid', sys: 'endo', scene: null, hook: null, hl: [],
    loc: 'cns', chain: ['Fentanyl (meperidine less often)', 'Brain and spinal cord', 'Mu-opioid receptor agonist', 'Analgesia, cough suppression, mild sedation', 'Pain relief during colonoscopy, combined with midazolam'],
    target: 'Mu-opioid receptor',
    mech: 'Mu-receptor agonist: opens potassium channels and closes calcium channels in nociceptive neurons.',
    phys: 'Fentanyl acts in 1–2 minutes and lasts 30–60 minutes; 50–100 µg in divided doses.',
    uses: ['Moderate sedation with midazolam', 'Post-procedure pain'],
    pearl: 'Respiratory depression peaks after the procedure stimulus stops: watch patients in recovery. Capnography detects hypoventilation earlier than pulse oximetry.',
    board: 'Meperidine is avoided with MAO inhibitors (serotonin syndrome) and in kidney failure (normeperidine seizures).',
    ae: ['Respiratory depression, apnea', 'Chest wall rigidity (rapid high-dose fentanyl)', 'Nausea, pruritus', 'Hypotension'],
    q: { q: 'Which drug reverses opioid sedation, and how long does it last?', a: 'Naloxone; it lasts 30–90 minutes, which can be shorter than the opioid, so observe for re-sedation.' },
    pitfall: 'Avoid in combination with other sedatives at full doses in elderly or frail patients.',
    drugs: [] };
  N.propofol = { name: 'Propofol (deep sedation)', short: 'Propofol', sys: 'endo', scene: null, hook: null, hl: [],
    loc: 'cns', chain: ['Propofol', 'Brain (GABA-A receptor)', 'Direct GABA-A activation (prolongs channel opening)', 'Rapid deep sedation with fast recovery', 'Deep sedation for ERCP, EUS, advanced endoscopy and many colonoscopies'],
    target: 'GABA-A receptor',
    mech: 'Potentiates and directly activates GABA-A receptors; highly lipid-soluble, so it acts within 30–60 seconds and redistributes quickly.',
    phys: 'Recovery in about 10 minutes; antiemetic; no analgesia and no reversal agent.',
    uses: ['Deep sedation for ERCP, EUS, ESD, long or difficult procedures', 'Patients with tolerance to benzodiazepines or opioids', 'Cirrhosis (shorter recovery than benzodiazepines)'],
    pearl: 'The therapeutic window is narrow: patients can slide into general anesthesia. Personnel trained in airway rescue must give and monitor it.',
    board: 'No reversal agent exists; support the airway until it wears off. Egg and soy allergy are not contraindications.',
    ae: ['Apnea, airway obstruction', 'Hypotension (vasodilation)', 'Pain on injection', 'Propofol infusion syndrome (long, high-dose ICU infusions)'],
    q: { q: 'Why is propofol preferred to midazolam in cirrhosis?', a: 'Its short context-sensitive half-life gives fast recovery and is less likely to precipitate encephalopathy.' },
    pitfall: 'Aspiration risk is higher with deep sedation; consider intubation for upper GI bleeding or food impaction with retained contents.',
    drugs: [] };
  N.reversal = { name: 'Sedation reversal agent', short: 'Reversal', sys: 'endo', scene: null, hook: null, hl: [],
    loc: 'cns', chain: ['Naloxone; flumazenil', 'Brain', 'Competitive antagonist at mu-opioid (naloxone) or GABA-A benzodiazepine site (flumazenil)', 'Displaces the sedative', 'Reverses oversedation and respiratory depression'],
    target: 'Mu-opioid receptor / benzodiazepine site',
    mech: 'Competitive antagonists that displace the agonist from its receptor.',
    phys: 'Act in 1–2 minutes; shorter duration than many agonists, so sedation can return.',
    uses: ['Opioid-induced respiratory depression (naloxone)', 'Benzodiazepine oversedation (flumazenil)'],
    pearl: 'Support the airway and ventilation first (jaw thrust, bag-mask). Titrate naloxone 40–80 µg IV in small steps to breathing, not to full alertness, to avoid pain and withdrawal.',
    board: 'Flumazenil can trigger seizures in chronic benzodiazepine users or after tricyclic overdose; observe at least 2 hours after either reversal agent.',
    ae: ['Acute opioid withdrawal, pulmonary edema (naloxone)', 'Seizures, agitation (flumazenil)', 'Re-sedation when the antagonist wears off'],
    q: { q: 'Why observe a patient after naloxone at the end of an endoscopy?', a: 'Naloxone can wear off before the opioid, so respiratory depression can return.' },
    pitfall: 'Propofol has no reversal agent.',
    drugs: [] };
  N.glucagon = { name: 'Glucagon (smooth muscle relaxant)', short: 'Glucagon', sys: 'endo', scene: null, hook: null, hl: [],
    loc: 'muscle', chain: ['Glucagon', 'GI smooth muscle', 'Glucagon receptor → cAMP rise', 'Relaxes the lower esophageal sphincter and gut wall; reduces peristalsis', 'Food bolus impaction (limited success), hypotonic imaging, endoscopy'],
    target: 'Glucagon receptor (Gs, cAMP)',
    mech: 'Raises cAMP in smooth muscle, relaxing the LES and reducing GI motility; also raises glucose through hepatic glycogenolysis.',
    phys: 'Acts within 1 minute IV; lasts 10–20 minutes.',
    uses: ['Esophageal food bolus impaction while waiting for endoscopy (often fails)', 'Hypotonic duodenography, CT or MR enterography', 'Reduces peristalsis during ERCP or polypectomy', 'Hypoglycemia; beta-blocker or calcium-channel blocker overdose'],
    pearl: 'Give 0.5–1 mg IV slowly; vomiting is common, so be ready to suction. Do not delay endoscopy for a complete obstruction (patient cannot swallow saliva).',
    board: 'Food bolus impaction in a young man is eosinophilic esophagitis until proven otherwise: take biopsies at the time of endoscopy.',
    ae: ['Nausea and vomiting', 'Hyperglycemia', 'Pheochromocytoma crisis, insulinoma hypoglycemia (contraindications)'],
    q: { q: 'How does glucagon help a food bolus pass?', a: 'It relaxes the lower esophageal sphincter by raising cAMP in smooth muscle.' },
    pitfall: 'Hyoscine butylbromide is an anticholinergic alternative where available.',
    drugs: [] };
  N.chelator = { name: 'Copper chelator', short: 'Chelator', sys: 'liverrx', scene: null, hook: null, hl: [],
    loc: 'blood', chain: ['Penicillamine, trientine', 'Plasma and tissues', 'Binds free copper', 'Copper excreted in urine', 'Wilson disease: initial treatment of symptomatic liver or neurologic disease'],
    target: 'Free copper (chelation)',
    mech: 'Thiol (penicillamine) or polyamine (trientine) chelators bind copper, mobilizing it from tissues for renal excretion.',
    phys: '24-hour urine copper rises sharply on treatment; target 200–500 µg/day during maintenance.',
    uses: ['Wilson disease (hepatic or neurologic)', 'Penicillamine also for cystinuria and rheumatoid arthritis (historical)'],
    pearl: 'Start low and increase slowly: neurologic symptoms can worsen early (copper mobilization), especially with penicillamine. Take on an empty stomach; give pyridoxine with penicillamine.',
    board: 'Trientine is better tolerated than penicillamine and is increasingly first line. Acute liver failure from Wilson disease (Coombs-negative hemolysis, ALP/bilirubin ratio < 4, AST/ALT > 2.2) needs urgent transplant evaluation.',
    ae: ['Penicillamine: rash, fever, proteinuria, cytopenias, lupus-like syndrome, myasthenia, elastosis perforans', 'Trientine: sideroblastic anemia, lupus-like reactions (rare)', 'Early neurologic worsening'],
    q: { q: 'Why can neurologic Wilson disease worsen after starting penicillamine?', a: 'Rapid copper mobilization can raise free copper in the brain; start low and titrate.' },
    pitfall: 'Do not stop therapy (including in pregnancy, where doses are reduced): stopping can cause acute liver failure.',
    drugs: [] };
  N.zinc = { name: 'Zinc (enterocyte copper block)', short: 'Zinc', sys: 'liverrx', scene: null, hook: null, hl: [],
    loc: 'duodenum', chain: ['Zinc acetate or gluconate', 'Small-bowel enterocyte', 'Induces metallothionein, which binds dietary copper', 'Copper trapped in enterocytes is shed in stool', 'Wilson disease maintenance and presymptomatic patients'],
    target: 'Metallothionein induction',
    mech: 'Zinc induces enterocyte metallothionein, which has a higher affinity for copper than zinc; copper is held in the cell and lost when the enterocyte sloughs.',
    phys: 'Slow: negative copper balance over months. Monitor 24-hour urine copper (falls, < 75 µg/day) and non-ceruloplasmin copper.',
    uses: ['Maintenance after chelation in Wilson disease', 'Presymptomatic siblings', 'Pregnancy and children (well tolerated)', 'Some neurologic patients as first line'],
    pearl: '50 mg elemental zinc three times daily, 1 hour before or 2 hours after meals. Never take with a chelator at the same time (the chelator binds zinc): separate doses.',
    board: 'Zinc is too slow for decompensated liver disease from Wilson disease; use a chelator first.',
    ae: ['Gastric irritation (acetate better tolerated)', 'Raised amylase and lipase without pancreatitis', 'Copper deficiency with overtreatment (anemia, neutropenia, myelopathy)'],
    q: { q: 'How does zinc treat Wilson disease?', a: 'It induces enterocyte metallothionein, trapping dietary copper so it is shed in stool.' },
    pitfall: 'Excess zinc supplements in other patients cause copper deficiency myelopathy.',
    drugs: [] };
  N.ntcp = { name: 'HDV entry inhibitor (NTCP blocker)', short: 'Entry inhibitor', sys: 'liverrx', scene: null, hook: null, hl: [],
    loc: 'hepatocyte', chain: ['Bulevirtide', 'Hepatocyte membrane', 'NTCP (sodium taurocholate cotransporting polypeptide), the HBV/HDV entry receptor', 'Virus cannot enter new hepatocytes', 'Lower HDV RNA and ALT in chronic hepatitis D'],
    target: 'NTCP (bile acid transporter, HBV/HDV receptor)',
    mech: 'A myristoylated peptide copying the pre-S1 domain of HBV large surface protein; it binds NTCP and blocks HBV and HDV entry into hepatocytes.',
    phys: 'HDV RNA falls over months; bile acids rise in plasma because NTCP also carries bile acids into the hepatocyte.',
    uses: ['Chronic hepatitis D with compensated liver disease (approved in Europe; check US status)', 'Given with an HBV nucleos(t)ide analog'],
    pearl: '2 mg SC once daily, often long term. HDV needs HBsAg to make virions, so test all HBsAg-positive patients for anti-HDV and then HDV RNA.',
    board: 'Hepatitis D is the most aggressive viral hepatitis (fastest progression to cirrhosis and HCC). Pegylated interferon-α was the only option before bulevirtide; nucleos(t)ide analogs alone do not suppress HDV.',
    ae: ['Asymptomatic rise in bile acids', 'Injection-site reactions', 'Eosinophilia', 'Possible ALT flare on stopping'],
    q: { q: 'Why does bulevirtide raise serum bile acids?', a: 'It blocks NTCP, the main sinusoidal transporter that takes conjugated bile acids into hepatocytes.' },
    pitfall: 'Lonafarnib (prenylation inhibitor) is investigational; check trial access for patients not responding.',
    drugs: [] };
  N.azole = { name: 'Azole antifungal', short: 'Azole', sys: 'infect', scene: null, hook: null, hl: [],
    loc: 'esophagus', chain: ['Fluconazole (itraconazole, posaconazole, voriconazole for resistant cases)', 'Candida in the esophageal mucosa', 'Fungal lanosterol 14α-demethylase (CYP51)', 'No ergosterol, so fungal membranes fail', 'Candida esophagitis cured in about 2–3 weeks'],
    target: 'Fungal CYP51 (ergosterol synthesis)',
    mech: 'Azoles inhibit fungal cytochrome P450 14α-demethylase, blocking ergosterol synthesis.',
    phys: 'Symptom relief in days; treat 14–21 days.',
    uses: ['Candida esophagitis: fluconazole 200–400 mg (3–6 mg/kg) daily for 14–21 days', 'Oropharyngeal candidiasis', 'Refractory or C. glabrata/krusei: echinocandin, posaconazole, voriconazole or amphotericin'],
    pearl: 'Systemic therapy is needed for esophageal candidiasis (topical nystatin or clotrimazole is not enough). Empiric fluconazole is reasonable in HIV with thrush and odynophagia; endoscopy if no response in 3–5 days.',
    board: 'Risk factors: HIV (CD4 < 200), inhaled or systemic steroids, PPIs, diabetes, eosinophilic esophagitis treated with topical steroids.',
    ae: ['QT prolongation', 'Hepatotoxicity', 'Strong CYP3A4/2C9 interactions (tacrolimus, warfarin, statins)'],
    q: { q: 'Why does fluconazole raise tacrolimus levels?', a: 'It inhibits CYP3A4, which metabolizes tacrolimus.' },
    pitfall: 'Fluconazole is teratogenic at high doses in the first trimester.',
    drugs: [] };
  N.herpav = { name: 'Antiviral (HSV/CMV nucleoside analog)', short: 'Antiviral', sys: 'infect', scene: null, hook: null, hl: [],
    loc: 'esophagus', chain: ['Acyclovir, valacyclovir (HSV); ganciclovir, valganciclovir, foscarnet (CMV)', 'Infected epithelial or endothelial cells', 'Viral DNA polymerase (after phosphorylation by viral kinase)', 'Viral DNA chain termination', 'Heals HSV and CMV esophagitis and CMV colitis'],
    target: 'Viral DNA polymerase',
    mech: 'Acyclovir is phosphorylated by HSV thymidine kinase and ganciclovir by CMV UL97 kinase, so they are activated mainly in infected cells and then terminate viral DNA. Foscarnet binds the polymerase directly (no activation needed).',
    phys: 'HSV esophagitis heals in 1–2 weeks; CMV disease needs 3–6 weeks.',
    uses: ['HSV esophagitis: acyclovir 400 mg orally five times daily (or IV 5 mg/kg every 8 h if unable to swallow) for 14–21 days; valacyclovir 1 g three times daily', 'CMV esophagitis or colitis: ganciclovir 5 mg/kg IV every 12 h, then valganciclovir 900 mg twice daily, 3–6 weeks', 'CMV in steroid-refractory UC with high-grade tissue CMV', 'Foscarnet for ganciclovir-resistant CMV'],
    pearl: 'Biopsy patterns: HSV causes small "volcano" ulcers in the upper esophagus (biopsy the edge: multinucleated cells); CMV causes large, deep linear ulcers (biopsy the base: inclusions in endothelial cells).',
    board: 'All renally cleared: adjust doses for kidney function. Ganciclovir causes bone marrow suppression; foscarnet causes nephrotoxicity and electrolyte loss (calcium, magnesium, potassium).',
    ae: ['Acyclovir: crystal nephropathy (hydrate), neurotoxicity', 'Ganciclovir/valganciclovir: neutropenia, thrombocytopenia', 'Foscarnet: kidney injury, hypocalcemia, hypomagnesemia, seizures'],
    q: { q: 'Where should you biopsy a suspected CMV esophageal ulcer?', a: 'The ulcer base (CMV infects endothelial and stromal cells); HSV is found at the ulcer edge in squamous cells.' },
    pitfall: 'Reduce immunosuppression where possible; in IBD, CMV detected only by blood PCR is not the same as tissue disease.',
    drugs: [] };
  N.mpa = { name: 'Antimetabolite (IMPDH inhibitor)', short: 'MPA', sys: 'tx', scene: null, hook: null, hl: [],
    loc: 'lamina', chain: ['Mycophenolate mofetil, mycophenolic acid', 'Activated T and B lymphocytes', 'Inosine monophosphate dehydrogenase (IMPDH)', 'No guanine nucleotides for lymphocyte proliferation', 'Prevents transplant rejection; steroid- or CNI-sparing'],
    target: 'IMPDH (de novo purine synthesis)',
    mech: 'Mycophenolic acid inhibits IMPDH; lymphocytes depend on the de novo purine pathway, so they stop proliferating while other cells use salvage pathways.',
    phys: 'Allows lower calcineurin-inhibitor doses after liver transplant, protecting the kidneys.',
    uses: ['Liver transplant immunosuppression (with tacrolimus ± steroids)', 'Autoimmune hepatitis second line (azathioprine intolerance)', 'Lupus nephritis and other autoimmune disease'],
    pearl: 'Diarrhea is common and can mimic infection or rejection; colon biopsies may show a GVHD- or IBD-like pattern ("mycophenolate colitis").',
    board: 'Strongly teratogenic (REMS program): two forms of contraception; stop at least 6 weeks before conception.',
    ae: ['Diarrhea, nausea, colitis', 'Leukopenia, anemia', 'Infections (CMV), skin cancer', 'Teratogenicity'],
    q: { q: 'A liver transplant patient on mycophenolate has chronic diarrhea with apoptotic crypts on colon biopsy. What is the likely cause?', a: 'Mycophenolate-induced colitis (after excluding CMV and C. difficile); reduce dose or switch.' },
    pitfall: 'Proton pump inhibitors reduce absorption of mycophenolate mofetil (not the delayed-release sodium form).',
    drugs: [] };
  N.mtor = { name: 'mTOR inhibitor', short: 'mTORi', sys: 'tx', scene: null, hook: null, hl: [],
    loc: 'lamina', chain: ['Everolimus, sirolimus', 'T lymphocytes (and tumor cells)', 'FKBP12–mTOR complex 1', 'Blocks IL-2–driven cell-cycle progression (G1 → S)', 'Transplant immunosuppression with less kidney toxicity; antiproliferative'],
    target: 'mTORC1 (via FKBP12)',
    mech: 'Binds FKBP12 like tacrolimus, but the complex inhibits mTOR instead of calcineurin, blocking the response to IL-2 rather than its production.',
    phys: 'Allows tacrolimus reduction or withdrawal to protect kidney function; antiproliferative effect may lower HCC recurrence risk (data mixed).',
    uses: ['Liver transplant with kidney dysfunction (CNI-sparing)', 'After transplant for HCC (selected)', 'Neuroendocrine tumors (everolimus)'],
    pearl: 'Not started in the first 30 days after liver transplant: hepatic artery thrombosis (sirolimus warning) and poor wound healing.',
    board: 'Side effects differ from calcineurin inhibitors: hyperlipidemia, mouth ulcers, proteinuria and pneumonitis rather than nephrotoxicity and neurotoxicity.',
    ae: ['Hyperlipidemia, hyperglycemia', 'Mouth ulcers, edema, poor wound healing', 'Proteinuria', 'Interstitial pneumonitis', 'Cytopenias'],
    q: { q: 'How do mTOR inhibitors differ from tacrolimus despite both binding FKBP12?', a: 'The tacrolimus–FKBP12 complex inhibits calcineurin (stops IL-2 production); the sirolimus/everolimus–FKBP12 complex inhibits mTOR (blocks the cell response to IL-2).' },
    pitfall: 'Trough monitoring and CYP3A4 interactions (azoles, rifampin, grapefruit), as with tacrolimus.',
    drugs: [] };
"""

DRUGS = r"""
  addDrugs('ironpo', [
    ['ferrous-sulfate', 'Ferrous sulfate', '325 mg tablet = 65 mg elemental iron; one tablet daily or every other day.'],
    ['ferrous-gluconate', 'Ferrous gluconate', '324 mg = 38 mg elemental iron; sometimes better tolerated.'],
    ['ferric-maltol', 'Ferric maltol', '30 mg twice daily; ferric complex studied in IBD with fewer GI effects.']]);
  addDrugs('ironiv', [
    ['ferric-carboxymaltose', 'Ferric carboxymaltose', '750 mg × 2 one week apart (US) or 1,000 mg single dose (EU, ≤ 20 mg/kg); hypophosphatemia.'],
    ['ferric-derisomaltose', 'Ferric derisomaltose', '1,000 mg single dose (20 mg/kg) over ≥ 20 minutes; less hypophosphatemia.'],
    ['iron-sucrose', 'Iron sucrose', '200 mg per dose, repeated (e.g. 5 doses for 1,000 mg); widely used in dialysis.'],
    ['ferumoxytol', 'Ferumoxytol', '510 mg × 2 three to eight days apart, or 1,020 mg once; alters MRI for up to 3 months.'],
    ['iron-dextran', 'Low-molecular-weight iron dextran', 'Total dose infusion possible; test dose required; higher reaction rate than newer products.']]);
  addDrugs('prep', [
    ['peg-els', 'PEG-electrolyte solution (4 L)', 'Split dose 2 L + 2 L; iso-osmotic; safest in kidney, heart and liver disease.'],
    ['peg-asc', 'Low-volume PEG with ascorbate (2 L)', 'Split dose 1 L + 1 L with extra clear fluids; avoid in G6PD deficiency and phenylketonuria (some products).'],
    ['oss', 'Oral sodium sulfate solution', 'Two 6-oz bottles diluted, split dose; avoid in advanced CKD and heart failure.'],
    ['sulfate-tabs', 'Sodium, magnesium and potassium sulfate tablets', '12 tablets each evening and morning with water; similar efficacy to PEG.'],
    ['picosulfate', 'Sodium picosulfate, magnesium oxide, citric acid', 'Stimulant plus osmotic, low volume; magnesium load in CKD.']]);
  addDrugs('benzo', [['midazolam', 'Midazolam', '1–2 mg IV, then 0.5–1 mg every 2–3 min to effect (usually ≤ 5 mg; less in elderly).']]);
  addDrugs('sedopi', [
    ['fentanyl', 'Fentanyl', '25–50 µg IV, then 25 µg every 2–5 min (usually ≤ 100–200 µg).'],
    ['meperidine', 'Meperidine', '25–50 mg IV; now rarely used (normeperidine seizures, MAOI interaction).']]);
  addDrugs('propofol', [['propofol', 'Propofol', 'Bolus 0.5–1 mg/kg then small boluses or infusion; anesthesia-directed or nurse-administered with strict protocols.']]);
  addDrugs('reversal', [
    ['naloxone', 'Naloxone', '0.04–0.08 mg IV every 1–2 min titrated to breathing (0.4 mg in emergencies); repeat or infuse if re-sedation.'],
    ['flumazenil', 'Flumazenil', '0.2 mg IV over 15 s, repeat every minute to 1 mg; avoid in chronic benzodiazepine users.']]);
  addDrugs('glucagon', [['glucagon', 'Glucagon', '0.5–1 mg IV slowly (food bolus); 0.25–1 mg IV for hypotonic imaging or endoscopy.']]);
  addDrugs('chelator', [
    ['penicillamine', 'D-penicillamine', 'Start 250–500 mg/day, increase to 1,000–1,500 mg/day in divided doses on an empty stomach; with pyridoxine 25–50 mg.'],
    ['trientine', 'Trientine', '900–2,700 mg/day (salt-dependent) divided, before meals; maintenance 900–1,500 mg/day. Tetrahydrochloride form is stable at room temperature.']]);
  addDrugs('zinc', [['zinc-acetate', 'Zinc acetate', '50 mg elemental zinc three times daily (25 mg in children < 50 kg) away from food and chelators.']]);
  addDrugs('ntcp', [['bulevirtide', 'Bulevirtide', '2 mg SC once daily with an HBV nucleos(t)ide analog; EU approval 2020 (conditional), full 2023.']]);
  addDrugs('azole', [['fluconazole', 'Fluconazole', '400 mg loading dose, then 200–400 mg daily for 14–21 days (esophageal candidiasis).']]);
  addDrugs('herpav', [
    ['acyclovir', 'Acyclovir', '400 mg orally five times daily or 5 mg/kg IV every 8 h; 14–21 days for HSV esophagitis.'],
    ['valacyclovir', 'Valacyclovir', '1 g orally three times daily; better bioavailability than acyclovir.'],
    ['ganciclovir', 'Ganciclovir', '5 mg/kg IV every 12 h (renal dosing) for CMV esophagitis or colitis.'],
    ['valganciclovir', 'Valganciclovir', '900 mg orally twice daily (induction), 900 mg daily (maintenance or prophylaxis).'],
    ['foscarnet', 'Foscarnet', '90 mg/kg IV every 12 h for ganciclovir-resistant CMV; hydrate and replace electrolytes.']]);
  addDrugs('mpa', [
    ['mycophenolate', 'Mycophenolate mofetil', '500–1,000 mg twice daily after liver transplant; 1–2 g/day in autoimmune hepatitis.'],
    ['mycophenolic-acid', 'Mycophenolic acid (delayed release)', '720 mg twice daily (equivalent to MMF 1 g twice daily); fewer upper GI effects.']]);
  addDrugs('mtor', [
    ['everolimus', 'Everolimus', '1 mg twice daily (trough 3–8 ng/mL) from 30 days after liver transplant with reduced-dose tacrolimus.'],
    ['sirolimus', 'Sirolimus', '2 mg daily (trough 5–10 ng/mL); boxed warning for hepatic artery thrombosis early after liver transplant.']]);
"""

a = "  Object.keys(N).forEach(function (k) { C[k] = N[k]; });"
assert s.count(a) == 1
s = s.replace(a, CLASSES.lstrip('\n') + a)
b = "  addDrugs('antifib', [['tranexamic', 'Tranexamic acid', 'Not recommended in GI bleeding (HALT-IT).']]);\n"
assert s.count(b) == 1
s = s.replace(b, b + DRUGS.lstrip('\n'))
open(F, 'w').write(s)
print('ok')
