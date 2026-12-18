/*
  Research & Evidence: content
  ============================
  Pure data, no behavior. Rendered by assets/js/research.js on research.html.
  Topic taxonomy (names, groups, descriptions) comes from assets/js/research-topics.js,
  which tools/research/build.py generates from the clinical topics in index.html.

  ACCURACY RULES FOR EDITORS
  - Add a study or guideline only after checking it against its PubMed record
    (title, journal, year, volume/pages, PMID, DOI). Never type a DOI or PMID from memory.
  - Findings must come from the abstract or full text. Mark each finding as primary or secondary.
  - If something cannot be verified, set verification.status to "unverified" and say what is missing.
    The page labels such items; do not fill gaps with plausible-looking text.
  - "practiceChanging" needs a named guideline recommendation in "pcBasis".

  STUDY FIELDS
    id, topic (clinical topic key, e.g. "gib"), theme (timeline lane id), year, title, acronym, short,
    authors, journal, citation, pmid, doi, design (key of RESEARCH.designs), landmark, practiceChanging,
    pcBasis, question, population, n, intervention, comparator,
    findings [{text, endpoint: "primary"|"secondary"|"other"}], significance, impact, limitations,
    keywords, related [{id, rel}], verification {status, date, source, note}
  GUIDELINE FIELDS
    id, topic, title, org, region, year, lastUpdate, status ("current"|"partial"|"superseded"),
    supersededBy, scope, grading, recommendations [{text, strength, quality}], recNote,
    citation, pmid, doi, lastVerified, verification {status, note}
*/
window.RESEARCH = {
  verifiedOn: "2026-12-17",

  designs: {
    rct:       { label: "Randomized controlled trial", short: "RCT" },
    meta:      { label: "Meta-analysis", short: "Meta-analysis" },
    sr:        { label: "Systematic review", short: "Systematic review" },
    cohort:    { label: "Prospective cohort / validation study", short: "Prospective cohort" },
    retro:     { label: "Retrospective study", short: "Retrospective" },
    obs:       { label: "Observational / classification or score development", short: "Observational" },
    consensus: { label: "Consensus statement", short: "Consensus" }
  },

  topics: {
    gib: {
      intro: "How the evidence for acute upper GI bleeding management was built: from endoscopic stigmata and risk scores, through acid suppression and endoscopic hemostasis, to transfusion strategy, endoscopy timing and adjuncts.",
      themes: [
        { id: "risk",   label: "Risk stratification" },
        { id: "endo",   label: "Endoscopic diagnosis, therapy & timing" },
        { id: "acid",   label: "Acid suppression" },
        { id: "resus",  label: "Resuscitation & adjuncts" },
        { id: "anti",   label: "Antithrombotics" },
        { id: "varix",  label: "Variceal bleeding" }
      ],
      evolution: [
        {
          title: "Who can go home? From post-endoscopy scoring to pre-endoscopy discharge",
          studies: ["rockall-1996", "blatchford-2000", "stanley-2009", "stanley-2017"],
          text: "The Rockall score (1996) needed endoscopic findings for its full version. The Glasgow-Blatchford score (2000) used only pre-endoscopy data. Stanley 2009 showed that patients with a score of 0 could be managed as outpatients, and Stanley 2017 (3012 patients) found a cut-off of ≤1 had 98.6% sensitivity for intervention or death. Current guidelines (ACG 2021, ESGE 2021, International Consensus 2019) use GBS 0–1 or ≤1 to identify patients who may not need admission."
        },
        {
          title: "Acid suppression: dose, route and timing",
          studies: ["lau-2000", "lau-2007", "sachar-2014"],
          text: "High-dose IV omeprazole after endoscopic hemostasis cut 30-day rebleeding (Lau 2000). Giving it before endoscopy reduced the need for endoscopic therapy, but not rebleeding, surgery or death (Lau 2007). A 2014 meta-analysis found intermittent high-dose PPI noninferior to bolus plus infusion. ACG 2021 accordingly allows continuous or intermittent dosing. ESGE 2026 says pre-endoscopy PPI may be considered but should not delay endoscopy."
        },
        {
          title: "Endoscopic therapy: from describing stigmata to choosing devices",
          studies: ["forrest-1974", "cook-1992", "lau-2020"],
          text: "Forrest's 1974 description of bleeding stigmata gave endoscopists a common language. Cook's 1992 meta-analysis showed that endoscopic therapy reduced rebleeding, surgery and mortality, with benefit limited to active bleeding and nonbleeding visible vessels. Lau 2020 showed that endoscopy within 6 hours did not lower 30-day mortality compared with 6–24 hours, even in high-risk patients (GBS ≥12). ESGE 2026 now suggests over-the-scope clips as a first-line alternative for high-risk stigmata."
        },
        {
          title: "Less can be more: transfusion and tranexamic acid",
          studies: ["villanueva-2013", "haltit-2020"],
          text: "A restrictive transfusion threshold (Hb <7 g/dL) improved 6-week survival over a liberal one (Hb <9 g/dL) in Villanueva 2013; ACG 2021 suggests a threshold of 7 g/dL. HALT-IT (12,009 patients) found that tranexamic acid did not reduce death from bleeding and was associated with more venous thromboembolism."
        }
      ],
      future: [
        {
          id: "otsc", status: "entering", title: "Over-the-scope clips as first-line therapy",
          summary: "Over-the-scope (OTS) clips were developed as rescue therapy for bleeding that failed standard treatment. Trials now test them first, at the index endoscopy.",
          evidence: [
            { text: "TOP study (RCT, 112 patients with Forrest Ia–IIb ulcers): initial hemostasis 98.4% with OTS clips vs 78.4% with through-the-scope clips (P=0.001). 30-day rebleeding was low in both arms (1.6% vs 3.9%, P=0.46).", cite: "Endoscopy 2024;56(9):665–673", pmid: "38599622", doi: "10.1055/a-2303-4824" },
            { text: "Meta-analysis of 14 studies (5 RCTs) in nonvariceal bleeding: lower 30-day rebleeding (RR 0.44, 95% CI 0.32–0.61) and 30-day mortality (RR 0.47, 95% CI 0.33–0.67) with first-line OTS clips.", cite: "J Gastroenterol Hepatol 2025", pmid: "40734529", doi: "10.1111/jgh.70022" },
            { text: "Meta-analysis restricted to peptic ulcers (6 studies, 454 patients): higher clinical success (RR 1.16, 95% CI 1.06–1.27), but no significant difference in rebleeding or mortality, probably because the studies were small.", cite: "Ann Transl Med 2026", pmid: "42164033", doi: "10.21037/atm-2026-1-0011" }
          ],
          guideline: "ESGE 2026 now suggests OTS clip monotherapy as an alternative first-line option for FIa/FIb ulcers.",
          open: ["Whether first-line OTS clips lower rebleeding and mortality in peptic ulcers specifically, not just improve initial hemostasis: larger trials are needed.", "Which patients benefit most, given the device's cost and the training it requires."]
        },
        {
          id: "pcab", status: "open", title: "Potassium-competitive acid blockers after hemostasis",
          summary: "Vonoprazan and other potassium-competitive acid blockers (P-CABs) suppress acid faster and more consistently than PPIs. Could an oral P-CAB replace a high-dose IV PPI infusion after endoscopic hemostasis?",
          evidence: [
            { text: "Multicenter noninferiority RCT (194 patients with high-risk ulcers after hemostasis): 30-day rebleeding 7.1% with oral vonoprazan vs 10.4% with IV pantoprazole infusion then oral omeprazole (risk difference −3.3%, 95% CI −11.2 to 4.7). Vonoprazan was noninferior within a 10% margin, and secondary outcomes were similar.", cite: "Gastroenterology 2024", pmid: "38582271", doi: "10.1053/j.gastro.2024.03.036" }
          ],
          guideline: "ESGE 2026 could not reach a consensus for or against routine P-CAB use after endoscopic hemostasis.",
          open: ["Whether the result holds outside the trial setting, where it was run in 6 centers.", "Whether a 10% noninferiority margin is narrow enough for rebleeding, an outcome that can be fatal."]
        },
        {
          id: "doppler", status: "open", title: "Doppler-guided hemostasis",
          summary: "Endoscopists judge rebleeding risk by the ulcer's appearance. A Doppler endoscopic probe detects arterial blood flow under the stigmata directly, which could show whether treatment has actually closed the vessel.",
          evidence: [
            { text: "RCT at 2 referral centers (148 patients with severe nonvariceal bleeding): 30-day rebleeding 11.1% with Doppler-guided hemostasis vs 26.3% with visually guided hemostasis (P=0.0214; number needed to treat 7).", cite: "Gastroenterology 2017;152(6):1310–1318", pmid: "28167214", doi: "10.1053/j.gastro.2017.01.042" },
            { text: "RCT of Doppler-guided second-look endoscopy (62 patients): rebleeding 3% vs 13%, not significant (P=0.20).", cite: "J Clin Med 2023", pmid: "37959188", doi: "10.3390/jcm12216722" }
          ],
          guideline: "ESGE 2026 could not reach a consensus for or against routine Doppler probe use.",
          open: ["Whether the benefit holds outside expert referral centers; both trials were small.", "Whether Doppler probes are widely available, and how much training they require."]
        },
        {
          id: "ptips", status: "debate", title: "Pre-emptive TIPS: who, when and for which varices",
          summary: "Since García-Pagán 2010, pre-emptive TIPS within 72 h has been used in high-risk variceal bleeding. Newer work is widening it to gastric varices and testing how robust the survival benefit is.",
          evidence: [
            { text: "Updated individual patient data meta-analysis (8 studies, 1389 patients): pre-emptive TIPS reduced mortality (HR 0.43, 95% CI 0.32–0.60) in Child-Pugh B with active bleeding and in Child-Pugh C below 14 points.", cite: "Hepatology 2024;79(3):624–635", pmid: "37782566", doi: "10.1097/HEP.0000000000000613" },
            { text: "GAVAPROSEC RCT (fundal gastric varices, 101 patients): 1-year probability of being free from death or rebleeding 77% with pre-emptive TIPS vs 37% with glue plus beta-blocker (HR 0.25, 95% CI 0.12–0.51). Hepatic encephalopathy rates were similar.", cite: "Lancet Gastroenterol Hepatol 2025;10(8):726–733", pmid: "40517780", doi: "10.1016/S2468-1253(25)00156-6" },
            { text: "Two 2026 meta-analyses of the same 6 RCTs (424 patients) disagree on survival. One found lower all-cause mortality (RR 0.54, 95% CI 0.39–0.76); the other found no significant survival difference at 1 year (RR 1.22, 95% CI 0.98–1.51). Both found less rebleeding.", cite: "Int J Hepatol 2026; J Clin Exp Hepatol 2026", pmid: "42694533", doi: "10.1155/ijh/3244544", pmid2: "41767699", doi2: "10.1016/j.jceh.2026.103491" }
          ],
          guideline: "Baveno VIII (2026) refines guidance on the timing of pre-emptive TIPS and the treatment of gastric varices (recommendation text not reproduced here).",
          open: ["Whether pre-emptive TIPS improves survival or mainly prevents rebleeding: the pooled RCT results disagree.", "Optimal patient selection, particularly for gastric varices, which the 2026 meta-analysis calls for larger RCTs to define."]
        },
        {
          id: "ml", status: "early", title: "Machine-learning risk prediction",
          summary: "No existing score predicts rebleeding well, and scores predict death only moderately (Stanley 2017). Machine-learning models built on routine clinical data are being tested to close that gap.",
          evidence: [
            { text: "Single-center retrospective study (1233 patients with nonvariceal bleeding): the best model achieved AUROC above 0.80 for 30-day mortality vs 0.743 for the best traditional score (Rockall). The authors caution these are apparent, likely optimistic estimates.", cite: "J Clin Med 2025", pmid: "41156294", doi: "10.3390/jcm14207425" },
            { text: "Review of risk scores: GBS 0–1 performs best for identifying very-low-risk patients, while no score consistently identifies high-risk patients. Machine-learning models appear promising for dynamic risk assessment.", cite: "J Clin Med 2023", pmid: "37297873", doi: "10.3390/jcm12113678" }
          ],
          guideline: "No guideline recommends machine-learning tools yet. GBS remains the recommended score.",
          open: ["External, multicenter, prospective validation before clinical use (stated by the authors).", "Whether any model changes management or outcomes, rather than just discriminating better."]
        }
      ]
    },
    ibd: {
      intro: "How the evidence for inflammatory bowel disease treatment was built: from the first steroid trial in ulcerative colitis, through anti-TNF therapy and newer mechanisms, to head-to-head trials, early aggressive treatment and treating to objective targets.",
      themes: [
        { id: "asuc",  label: "Acute severe UC" },
        { id: "tnf",   label: "Anti-TNF foundations" },
        { id: "mech",  label: "New mechanisms" },
        { id: "pos",   label: "Combination & head-to-head" },
        { id: "t2t",   label: "Treat-to-target & early therapy" },
        { id: "surg",  label: "Surgery vs medicine" }
      ],
      evolution: [
        {
          title: "From steroids to anti-TNF therapy",
          studies: ["truelove-1955", "targan-1997", "accent1-2002", "act-2005"],
          text: "Truelove and Witts's 1955 cortisone trial is the origin of the Truelove-Witts severity criteria, which are still used to define acute severe colitis. Four decades later, a single infliximab infusion produced a 4-week response in 81% of patients on 5 mg/kg vs 17% on placebo in Crohn's disease (Targan 1997). ACCENT I (2002) showed that scheduled infliximab maintained remission, and ACT 1 and 2 (2005) extended the benefit to ulcerative colitis."
        },
        {
          title: "Beyond TNF: gut-selective and new pathways",
          studies: ["gemini1-2013", "uniti-2016", "octave-2017"],
          text: "Vedolizumab blocks lymphocyte trafficking to the gut, and GEMINI 1 (2013) showed 52-week remission of 41.8–44.8% vs 15.9% with placebo in UC. Ustekinumab (IL-12/23) worked in Crohn's disease, including after anti-TNF failure (UNITI, 2016). The oral JAK inhibitor tofacitinib worked in UC (OCTAVE, 2017), but its trials also flagged more infections, herpes zoster and raised lipids."
        },
        {
          title: "Choosing between drugs: combination therapy and head-to-head trials",
          studies: ["sonic-2010", "varsity-2019", "seavue-2022", "sequence-2024"],
          text: "SONIC (2010) found infliximab plus azathioprine better than either drug alone for steroid-free remission. Head-to-head trials came later. Vedolizumab beat adalimumab for clinical remission in UC (VARSITY 2019). Ustekinumab and adalimumab were similar in biologic-naive Crohn's disease (SEAVUE 2022). Risankizumab was superior to ustekinumab for endoscopic remission after anti-TNF failure (SEQUENCE 2024). AGA living guidelines (2024 UC, 2025 CD) now rank drugs by efficacy tier, separately for naive and previously exposed patients."
        },
        {
          title: "Treating to objective targets, and treating early",
          studies: ["calm-2017", "stride2-2021", "profile-2024"],
          text: "CALM (2017) showed that escalating therapy on calprotectin and CRP, not just symptoms, improved mucosal healing in Crohn's disease (46% vs 30%). STRIDE-II (2021) set consensus targets: symptomatic relief and normal biomarkers in the short term, endoscopic healing and normal quality of life in the long term. PROFILE (2024) found that starting infliximab plus an immunomodulator at diagnosis gave 79% sustained steroid- and surgery-free remission vs 15% with accelerated step-up. The 2024–2025 AGA guidelines now suggest early advanced therapy over step-up."
        },
        {
          title: "When medicine competes with surgery",
          studies: ["cysif-2012", "lirc-2017"],
          text: "In acute severe UC refractory to IV steroids, ciclosporin and infliximab had similar treatment failure rates (CYSIF 2012). In limited ileocecal Crohn's disease, laparoscopic resection gave quality of life similar to infliximab at 12 months (LIR!C 2017), and over a median of 4 years 37% of the infliximab group still needed resection. Resection is therefore a reasonable option to discuss with selected patients."
        }
      ],
      future: [
        {
          id: "combo", status: "early", title: "Combining two advanced therapies",
          summary: "Single advanced therapies reach a ceiling, and most patients do not achieve remission on any one drug. Combining two biologics with different targets is the next strategy being tested.",
          evidence: [
            { text: "VEGA (phase 2 proof-of-concept RCT, 214 patients with UC): week-12 clinical response 83% with guselkumab plus golimumab vs 61% with golimumab alone (adjusted difference 22.1%, nominal p=0.0032) and 75% with guselkumab alone (difference 8.5%, nominal p=0.2155). No deaths, malignancies or tuberculosis occurred during combination induction.", cite: "Lancet Gastroenterol Hepatol 2023;8(4):307–320", pmid: "36738762", doi: "10.1016/S2468-1253(22)00427-7" }
          ],
          guideline: "No guideline recommends combining two advanced therapies. AGA 2024 makes no recommendation for or against non-TNF biologics combined with an immunomodulator.",
          open: ["Confirmation in larger trials (stated by the VEGA authors).", "Long-term infection and malignancy risk from combining two advanced therapies."]
        },
        {
          id: "histo", status: "debate", title: "Histologic remission as a treatment target",
          summary: "Treat-to-target aims for endoscopic healing. A deeper target, histologic remission, may predict fewer relapses, but STRIDE-II did not adopt it as a formal target.",
          evidence: [
            { text: "Meta-analysis of 17 studies (2608 patients with UC in clinical remission): Mayo endoscopic subscore 0 vs 1 cut relapse risk by 52% (RR 0.48, 95% CI 0.37–0.62). Among patients already in endoscopic remission, histologic remission cut it by a further 63% (RR 0.37, 95% CI 0.24–0.56); the estimated annual relapse risk was 5.0%.", cite: "Gastroenterology 2020;159(4):1262–1275", pmid: "32585306", doi: "10.1053/j.gastro.2020.06.043" }
          ],
          guideline: "STRIDE-II (2021) does not make histologic healing a formal target in UC.",
          open: ["Whether escalating therapy to reach histologic remission improves outcomes; the meta-analysis was of cohort studies, not treat-to-target trials.", "Which histologic index to use, and how often to biopsy."]
        },
        {
          id: "ius", status: "entering", title: "Intestinal ultrasound for monitoring",
          summary: "Colonoscopy is invasive and cannot be repeated often. Intestinal ultrasound measures bowel-wall thickness and blood flow at the bedside, and can show transmural response within weeks.",
          evidence: [
            { text: "STARDUST intestinal ultrasound substudy (77 patients with Crohn's disease on ustekinumab): ultrasound response was detectable at week 4. At week 48, ultrasound response was 46.3% and transmural remission 24.1%. No ultrasound response at week 4 was associated with no endoscopic response at week 48 (negative predictive value 73%).", cite: "Clin Gastroenterol Hepatol 2023;21(1):153–163", pmid: "35842121", doi: "10.1016/j.cgh.2022.05.055" },
            { text: "Review of treat-to-target in Crohn's disease: intestinal ultrasound and transmural healing are described as promising, emerging targets alongside fecal calprotectin.", cite: "World J Gastroenterol 2024;30(1):50–69", pmid: "38293329", doi: "10.3748/wjg.v30.i1.50" }
          ],
          guideline: "STRIDE-II (2021) does not make transmural healing a formal target in Crohn's disease.",
          open: ["Whether ultrasound-guided treatment decisions improve long-term outcomes.", "Training and access: point-of-care ultrasound depends on operator skill."]
        },
        {
          id: "topdown", status: "entering", title: "Top-down therapy at diagnosis",
          summary: "For decades, Crohn's disease therapy was escalated step by step. PROFILE tested starting combination therapy at diagnosis, and also tested whether a blood biomarker could select who needs it.",
          evidence: [
            { text: "PROFILE (RCT, 386 patients newly diagnosed with Crohn's disease): sustained steroid- and surgery-free remission to week 48 was 79% with top-down infliximab plus immunomodulator vs 15% with accelerated step-up (difference 64 percentage points, 95% CI 57–72). Fewer patients needed abdominal surgery (1 vs 10). The T-cell biomarker had no treatment interaction and showed no clinical utility.", cite: "Lancet Gastroenterol Hepatol 2024;9(5):415–427", pmid: "38402895", doi: "10.1016/S2468-1253(24)00034-7" }
          ],
          guideline: "AGA 2025 suggests initial advanced therapy over step therapy with corticosteroids and/or immunomodulators in moderate-to-severe Crohn's disease.",
          open: ["Who could safely skip top-down therapy: the biomarker tested in PROFILE did not identify them.", "Whether the benefit holds for advanced therapies other than infliximab."]
        }
      ]
    },
    cirr: {
      intro: "How the evidence for managing cirrhosis was built: from prognostic scores (Child-Pugh, MELD, MELD-Na), through preventing decompensation, encephalopathy, infection and kidney failure, to defining acute-on-chronic liver failure. Variceal bleeding trials are under GI bleeding. No study here is flagged as practice-changing, because none of the cirrhosis guidelines' recommendation texts could be verified from PubMed.",
      themes: [
        { id: "prog",  label: "Staging & prognosis" },
        { id: "csph",  label: "Preventing decompensation" },
        { id: "he",    label: "Hepatic encephalopathy" },
        { id: "inf",   label: "Infection & albumin" },
        { id: "aclf",  label: "ACLF & hepatorenal syndrome" }
      ],
      evolution: [
        {
          title: "Measuring severity: from Child-Pugh to MELD-Na",
          studies: ["pugh-1973", "kamath-2001", "damico-2006", "kim-2008"],
          text: "Pugh's 1973 paper on oesophageal transection is the origin of the Child-Pugh classification. MELD (bilirubin, creatinine, INR and etiology) was first built to predict survival after TIPS; Kamath 2001 showed it predicted 3-month mortality across 4 independent cohorts (c-statistic 0.78–0.87). D'Amico's 2006 systematic review of 118 studies collected the natural history and prognostic indicators of survival (PubMed has no abstract, so its findings are not summarized here). Kim 2008 added serum sodium: in 2006 data, MELD-Na was considerably higher than MELD alone in 7% of waiting-list deaths."
        },
        {
          title: "Preventing the first decompensation",
          studies: ["groszmann-2005", "predesci-2019"],
          text: "In unselected patients with portal hypertension, timolol did not prevent varices (39% vs 40%) and caused more serious adverse events (Groszmann 2005); varices developed less often when HVPG was below 10 mm Hg. PREDESCI (2019) targeted patients with clinically significant portal hypertension (HVPG ≥10 mm Hg) and found that beta-blockers reduced decompensation or death (16% vs 27%), mainly by preventing ascites."
        },
        {
          title: "Preventing hepatic encephalopathy from coming back",
          studies: ["sharma-2009", "bass-2010"],
          text: "After an episode of overt HE, lactulose cut recurrence from 46.8% to 19.6% (Sharma 2009). Rifaximin, given with lactulose in more than 90% of patients, then halved breakthrough episodes (22.1% vs 45.9%) and reduced HE hospitalizations (Bass 2010)."
        },
        {
          title: "Infection, kidney failure and the albumin question",
          studies: ["sort-1999", "fernandez-2007", "answer-2018", "attire-2021"],
          text: "Adding IV albumin to cefotaxime in SBP reduced renal impairment (10% vs 33%) and in-hospital death (10% vs 29%) (Sort 1999). In advanced cirrhosis with low ascitic protein, norfloxacin prophylaxis reduced SBP and hepatorenal syndrome and improved 3-month survival (Fernández 2007). Longer-term albumin has given mixed results: weekly outpatient albumin improved 18-month survival in ANSWER (2018), but targeted daily albumin in hospitalized patients did not reduce infection, kidney dysfunction or death in ATTIRE (2021)."
        },
        {
          title: "Organ failure: defining ACLF and treating HRS",
          studies: ["moreau-2013", "confirm-2021"],
          text: "CANONIC (2013) defined acute-on-chronic liver failure as a distinct syndrome: 28-day mortality was 33.9% with ACLF at enrollment vs 1.9% without. For hepatorenal syndrome type 1, terlipressin plus albumin doubled verified HRS reversal (32% vs 17%), but caused more respiratory failure (CONFIRM 2021)."
        }
      ],
      future: [
        {
          id: "carv", status: "entering", title: "Carvedilol to prevent decompensation",
          summary: "After PREDESCI, the question shifted from whether beta-blockers help in compensated cirrhosis to which drug and which patients. Carvedilol also lowers hepatic vascular resistance, so it may be the better choice.",
          evidence: [
            { text: "Individual patient data meta-analysis (4 RCTs, 352 patients with compensated cirrhosis and CSPH): carvedilol reduced decompensation (SHR 0.506, 95% CI 0.289–0.887), mainly ascites, and death (SHR 0.417, 95% CI 0.194–0.896) vs controls.", cite: "J Hepatol 2022;77(4):1014–1025", pmid: "35661713", doi: "10.1016/j.jhep.2022.05.021" }
          ],
          guideline: "Baveno VII/VIII address beta-blockers in compensated cirrhosis; their recommendation text is not reproduced on this site.",
          open: ["How to identify clinically significant portal hypertension without measuring HVPG (the authors suggest screening compensated patients for CSPH).", "Long-term safety in patients who later decompensate."]
        },
        {
          id: "albumin", status: "debate", title: "Long-term albumin: who benefits?",
          summary: "Albumin works in SBP and large-volume paracentesis. Whether it should be given regularly to change the course of decompensated cirrhosis is unresolved.",
          evidence: [
            { text: "ANSWER (open-label RCT, 431 outpatients with uncomplicated ascites on diuretics): 18-month survival 77% with weekly albumin vs 66% with standard care (HR 0.62, 95% CI 0.40–0.95).", cite: "Lancet 2018;391(10138):2417–2429", pmid: "29861076", doi: "10.1016/S0140-6736(18)30840-7" },
            { text: "ATTIRE (open-label RCT, 777 hospitalized patients with albumin <30 g/L): targeted daily albumin did not reduce new infection, kidney dysfunction or death (29.7% vs 30.2%; OR 0.98) and caused more severe adverse events.", cite: "N Engl J Med 2021;384(9):808–817", pmid: "33657293", doi: "10.1056/NEJMoa2022166" }
          ],
          guideline: "Guideline positions on long-term albumin were not verified for this site.",
          open: ["Whether the difference reflects the setting (stable outpatients vs hospitalized patients), the dose or the duration.", "Cost and access for weekly infusions."]
        },
        {
          id: "statin", status: "debate", title: "Statins and other disease-modifying drugs",
          summary: "Statins improve vascular and inflammatory pathways in preclinical models of cirrhosis. Combining one with rifaximin was tested as a way to prevent organ failure.",
          evidence: [
            { text: "LIVERHOPE (double-blind phase 3 RCT, 237 patients with decompensated cirrhosis): simvastatin 20 mg plus rifaximin for 12 months did not reduce ACLF (17.9% vs 14.2%; HR 1.23, 95% CI 0.65–2.34), transplant or death, or complications. 3 treated patients (2.6%) developed rhabdomyolysis.", cite: "JAMA 2025;333(10):864–874", pmid: "39908052", doi: "10.1001/jama.2024.27441" }
          ],
          guideline: "No guideline recommends statins to prevent complications of cirrhosis on the basis of this evidence.",
          open: ["Whether statins help earlier, in compensated cirrhosis, rather than after decompensation.", "Safe dosing: rhabdomyolysis occurred even at 20 mg/day."]
        },
        {
          id: "fmt", status: "early", title: "Fecal microbiota transplant for encephalopathy",
          summary: "Recurrent HE is linked to gut dysbiosis. FMT aims to restore a healthier microbiome in patients who relapse despite lactulose and rifaximin.",
          evidence: [
            { text: "Open-label RCT (20 men with recurrent HE): no FMT participant developed further HE vs 5 on standard care (P=0.03); serious adverse events 20% vs 80%.", cite: "Hepatology 2017;66(6):1727–1738", pmid: "28586116", doi: "10.1002/hep.29306" },
            { text: "THEMATIC (phase 2 double-blind RCT, 60 patients on lactulose and rifaximin): no FMT-related adverse events. On post hoc analysis, HE recurrence was 40% with placebo only vs 9% with any FMT (OR 0.15, 95% CI 0.04–0.64), regardless of capsule or enema route.", cite: "J Hepatol 2025;83(1):81–91", pmid: "39800192", doi: "10.1016/j.jhep.2024.12.047" }
          ],
          guideline: "No guideline recommends FMT for hepatic encephalopathy.",
          open: ["A phase 3 trial with HE recurrence as the primary endpoint; current evidence is small and the efficacy signal is post hoc.", "Donor selection and standardized products."]
        },
        {
          id: "aclfdef", status: "entering", title: "One global definition of ACLF",
          summary: "European, North American and Asian groups defined ACLF differently, which made trials hard to compare. A multisociety effort now aims for one framework.",
          evidence: [
            { text: "EASL, AASLD, APASL, ALEH and SOLDA published a global consensus on ACLF definitions, diagnosis and grading, with standardized endpoints for future phase II/III trials.", cite: "J Hepatol 2027;86(1):149–175 (online October 2026)", pmid: "42962929", doi: "10.1016/j.jhep.2026.09.005" }
          ],
          guideline: "The global consensus is listed under Current Guidelines. Its specific criteria are not reproduced on this site.",
          open: ["Validating the harmonized definition prospectively across regions.", "Whether a common definition speeds up effective ACLF treatments."]
        }
      ]
    },
    panc: {
      intro: "How the evidence for managing acute pancreatitis was built: from early severity scores to the revised Atlanta classification, through trials that overturned routine practice (aggressive fluids, prophylactic antibiotics, probiotics, early tube feeding, open necrosectomy), to the step-up approach for infected necrosis and better care for gallstone pancreatitis. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.",
      themes: [
        { id: "sev",   label: "Severity & classification" },
        { id: "fluid", label: "Fluids & nutrition" },
        { id: "inf",   label: "Preventing infection" },
        { id: "nec",   label: "Necrotizing pancreatitis" },
        { id: "bil",   label: "Gallstones & post-ERCP pancreatitis" }
      ],
      evolution: [
        {
          title: "Predicting and classifying severity",
          studies: ["ranson-1974", "wu-2008", "banks-2013"],
          text: "Ranson's 1974 paper introduced prognostic signs for acute pancreatitis (PubMed has no abstract, so its criteria are not reproduced here). BISAP (Wu 2008) used 5 bedside variables from the first 24 hours and predicted in-hospital mortality about as well as APACHE II (AUC 0.82 vs 0.83) in more than 18,000 validation cases. The 2012 revision of the Atlanta classification (Banks 2013) defined mild, moderately severe and severe disease, with severe meaning organ failure lasting more than 48 hours, and standardized the names of local collections."
        },
        {
          title: "Fluids and feeding: less is often more",
          studies: ["wu-2011", "bakker-2014", "demadaria-2022"],
          text: "In a 40-patient trial, lactated Ringer's reduced SIRS and CRP at 24 hours compared with saline (Wu 2011). PYTHON (2014) found that early nasoenteric tube feeding was no better than starting an oral diet at 72 hours (major infection or death 30% vs 27%), and 69% of the on-demand group never needed a tube. WATERFALL (2022) stopped early: aggressive fluids did not reduce moderately severe or severe pancreatitis but caused more fluid overload (20.5% vs 6.3%)."
        },
        {
          title: "Preventing infection: two prophylactic strategies fail",
          studies: ["dellinger-2007", "besselink-2008"],
          text: "Early meropenem in necrotizing pancreatitis did not reduce pancreatic infection (18% vs 12% with placebo), death or surgery (Dellinger 2007). PROPATRIA (2008) tested probiotics in predicted severe disease: infections were not reduced, and mortality was higher (16% vs 6%), with bowel ischaemia in 9 patients on probiotics. An expression of concern was later published about PROPATRIA."
        },
        {
          title: "Infected necrosis: step up, go endoscopic, and wait",
          studies: ["vansantvoort-2010", "vanbrunschot-2018", "boxhoorn-2021"],
          text: "PANTER (2010) replaced primary open necrosectomy with a step-up approach (drainage first, then minimally invasive necrosectomy if needed), reducing major complications or death from 69% to 40%; 35% needed drainage only. TENSION (2018) found an endoscopic step-up approach was not superior to a surgical one for the same endpoint (43% vs 45%) but had fewer pancreatic fistulas and shorter stays. POINTER (2021) showed no benefit from draining immediately rather than waiting for walled-off necrosis, and 39% of the postponed group recovered with antibiotics alone."
        },
        {
          title: "Gallstone pancreatitis and post-ERCP pancreatitis",
          studies: ["elmunzer-2012", "dacosta-2015", "schepers-2020"],
          text: "A single dose of rectal indomethacin after ERCP nearly halved post-ERCP pancreatitis in high-risk patients (9.2% vs 16.9%; Elmunzer 2012). After mild gallstone pancreatitis, cholecystectomy during the same admission cut readmissions for gallstone complications from 17% to 5% (PONCHO 2015). In predicted severe gallstone pancreatitis without cholangitis, urgent ERCP did not reduce major complications or death (38% vs 44%), though it reduced cholangitis (APEC 2020)."
        }
      ],
      future: [
        {
          id: "antiinfl", status: "early", title: "A drug that treats the disease itself",
          summary: "There is still no proven disease-specific therapy for acute pancreatitis. The 2025 IAP guidelines name targeted therapies that control systemic inflammation and limit organ dysfunction as a main area for future research.",
          evidence: [
            { text: "Double-blind RCT in China (348 patients, APACHE II ≥7 or modified Marshall ≥2): parecoxib followed by imrecoxib (COX-2 inhibitors) reduced progression to severe acute pancreatitis (61.5% vs 77.6%, p=0.001), shortened persistent organ failure by 2 days, and lowered local complications (33.7% vs 49.1%) and 30-day mortality (3.4% vs 8.6%). Adverse events were similar.", cite: "Gut 2025;74(9):1467–1475", pmid: "40301118", doi: "10.1136/gutjnl-2024-334038" },
            { text: "IAP 2025 guidelines: future research is mainly targeted therapies for controlling systemic inflammation and mitigating organ dysfunction.", cite: "Pancreatology 2025;25(6):770–814", pmid: "40651900", doi: "10.1016/j.pan.2025.04.020" }
          ],
          guideline: "No guideline recommendation for an anti-inflammatory disease-modifying drug was verified for this site.",
          open: ["Replication outside a single country and with other agents.", "Timing: the benefit was larger when treatment started within 48 hours of symptom onset."]
        },
        {
          id: "fluids", status: "entering", title: "Moderate, goal-directed fluids",
          summary: "After WATERFALL, the debate moved from how much fluid to give to how to individualize it and avoid fluid overload.",
          evidence: [
            { text: "WATERFALL (RCT, 249 patients at interim analysis): aggressive lactated Ringer's (20 mL/kg bolus then 3 mL/kg/h) did not reduce moderately severe or severe pancreatitis (22.1% vs 17.3%) and caused more fluid overload (20.5% vs 6.3%; adjusted RR 2.85) than moderate resuscitation.", cite: "N Engl J Med 2022;387(11):989–1000", pmid: "36103415", doi: "10.1056/NEJMoa2202884" }
          ],
          guideline: "ESGE 2018 (before WATERFALL) recommended goal-directed Ringer's lactate, e.g. 5–10 mL/kg/h. IAP 2025 covers fluid therapy, but its recommendation text is not reproduced on this site.",
          open: ["Whether patients with clear hypovolemia need a different strategy.", "Which bedside targets best guide fluid adjustments."]
        },
        {
          id: "feeding", status: "debate", title: "How much to feed, and how fast",
          summary: "Early oral feeding is now standard, but how much energy to give in the first days is uncertain.",
          evidence: [
            { text: "GOULASH (double-blind RCT, stopped early after 636 patients): full energy (30 kcal/kg/day) from the start did not reduce death or severe pancreatitis vs a gradual increase over 4 days (9.0% vs 5.7%, not significant). Organ failure and pain relapse were more common with full energy before, but not after, correction for multiple testing.", cite: "Gut 2026;75(5):995–1002", pmid: "41786585", doi: "10.1136/gutjnl-2025-335970" }
          ],
          guideline: "AGA 2020 best practice advice favors an immediate trial of oral nutrition in pancreatic necrosis when there is no nausea, vomiting or severe ileus; it does not set an energy target.",
          open: ["Whether a gradual start truly lowers organ failure (a signal only before correction).", "Optimal composition of early feeds."]
        },
        {
          id: "hypertg", status: "entering", title: "Preventing pancreatitis from very high triglycerides",
          summary: "Severe hypertriglyceridemia causes recurrent, often severe pancreatitis. Drugs that silence apolipoprotein C-III lower triglycerides far more than standard treatment.",
          evidence: [
            { text: "Balance (phase 3 RCT, 66 patients with familial chylomicronemia syndrome): olezarsen 80 mg every 4 weeks lowered triglycerides by 43.5 percentage points vs placebo at 6 months. Over 53 weeks there were 11 episodes of acute pancreatitis with placebo vs 1 in each olezarsen group (rate ratio 0.12, 95% CI 0.02–0.66).", cite: "N Engl J Med 2024;390(19):1781–1792", pmid: "38587247", doi: "10.1056/NEJMoa2400201" }
          ],
          guideline: "Pancreatitis guideline recommendations on apoC-III therapy were not verified for this site.",
          open: ["Whether the benefit extends to the much larger group with multifactorial severe hypertriglyceridemia.", "Pancreatitis was a secondary endpoint in a small trial."]
        },
        {
          id: "divisum", status: "debate", title: "Pancreas divisum: is minor papillotomy worth it?",
          summary: "ERCP with minor papillotomy has been widely used for recurrent pancreatitis with pancreas divisum, based on observational data. The first sham-controlled trial did not support it.",
          evidence: [
            { text: "Sham-controlled double-blind RCT (21 US and Canadian centers, 148 adults with ≥2 attacks and pancreas divisum, median follow-up 34 months): acute pancreatitis recurred in 34.7% after minor papillotomy vs 43.8% after sham (adjusted HR 0.83, 95% CI 0.49–1.41). Pancreatitis within 30 days was more frequent after papillotomy (14.7% vs 8.2%).", cite: "JAMA 2026;335(8):682–692", pmid: "41533371", doi: "10.1001/jama.2025.23988" }
          ],
          guideline: "Guideline positions after this trial were not verified for this site.",
          open: ["Whether any subgroup (for example a dilated dorsal duct) benefits.", "What to offer instead for unexplained recurrent pancreatitis."]
        }
      ]
    },
    cdi: {
      intro: "How the evidence for C. difficile infection was built: from the epidemic NAP1 strain and the national burden, through diagnostic testing, to replacing metronidazole with vancomycin and fidaxomicin, and finally restoring the gut microbiome to prevent recurrence with fecal transplant, an anti-toxin antibody and approved microbiota products. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.",
      themes: [
        { id: "epi", label: "Epidemiology & diagnosis" },
        { id: "tx",  label: "Treating the infection" },
        { id: "fmt", label: "Fecal microbiota transplant" },
        { id: "rec", label: "Preventing recurrence" }
      ],
      evolution: [
        {
          title: "An epidemic strain, a national burden and overdiagnosis",
          studies: ["mcdonald-2005", "loo-2005", "lessa-2015", "polage-2015"],
          text: "In 2005, two NEJM papers described a previously uncommon, fluoroquinolone-resistant strain (BI/NAP1) with binary toxin and a tcdC deletion causing outbreaks in US facilities (McDonald) and in 12 Quebec hospitals, where 30-day attributable mortality was 6.9% (Loo). US surveillance in 2011 estimated about 453,000 infections and 29,300 deaths (Lessa 2015). As molecular tests spread, Polage 2015 showed that hospitalized patients who were PCR-positive but toxin-negative had outcomes similar to patients without C. difficile, with no CDI-related complications."
        },
        {
          title: "Retiring metronidazole",
          studies: ["zar-2007", "johnson-2014"],
          text: "In a double-blind trial stratified by severity, vancomycin and metronidazole cured mild disease similarly (98% vs 90%), but vancomycin was better in severe disease (97% vs 76%; Zar 2007). Two larger multinational trials then showed metronidazole was inferior to vancomycin overall (clinical success 72.7% vs 81.1%; Johnson 2014). Current guidance no longer uses metronidazole for non-fulminant infection."
        },
        {
          title: "Fidaxomicin and fewer recurrences",
          studies: ["louie-2011", "cornely-2012", "guery-2018"],
          text: "Two phase 3 trials showed fidaxomicin was non-inferior to vancomycin for clinical cure (mITT 88.2% vs 85.8% and 87.7% vs 86.8%). In the first, recurrence was lower with fidaxomicin (15.4% vs 25.3%; Louie 2011). An extended-pulsed fidaxomicin regimen in hospitalized patients aged 60 and over then gave more sustained cures than standard vancomycin (70% vs 59%; EXTEND 2018)."
        },
        {
          title: "Restoring the microbiome",
          studies: ["vannood-2013", "kelly-2016", "wilcox-2017", "feuerstadt-2022", "khanna-2022"],
          text: "Donor feces by nasoduodenal tube resolved recurrent infection in 81% after one infusion vs 31% with vancomycin (van Nood 2013), and a double-blind trial confirmed donor FMT beat the patient's own stool (90.9% vs 62.5%; Kelly 2016). A toxin B antibody, bezlotoxumab, lowered recurrence by about 10 percentage points in two trials (MODIFY 2017). Standardized microbiome products followed: oral purified Firmicutes spores (SER-109) cut recurrence from 40% to 12%, and a stool-derived enema (RBX2660) raised treatment success from about 58% to 71% on a Bayesian analysis."
        }
      ],
      future: [
        {
          id: "earlier", status: "entering", title: "Microbiome therapy earlier in the course",
          summary: "Microbiota-based therapy has been reserved for multiple recurrences. Newer guidance allows it earlier for patients at high risk.",
          evidence: [
            { text: "PUNCH CD3 (phase 3 RCT, adults with ≥1 recurrence): a single RBX2660 enema after antibiotics gave model-estimated treatment success of 70.6% vs 57.5% with placebo (posterior probability of superiority 0.991).", cite: "Drugs 2022;82(15):1527–1538", pmid: "36287379", doi: "10.1007/s40265-022-01797-x" },
            { text: "AGA 2026 adult update: microbiota restoration may be considered after an initial infection or first recurrence in patients at high risk of further recurrence. AGA 2026 IBD update: offer microbiome-based therapies to patients with IBD after at least 1 recurrence.", cite: "Clin Gastroenterol Hepatol 2026;24(9):2359–2369", pmid: "42383946", doi: "10.1016/j.cgh.2026.05.007" }
          ],
          guideline: "AGA 2026 best practice advice 8 (adults) and 10 (IBD).",
          open: ["How to define 'high risk' consistently.", "Cost and access compared with antibiotics alone."]
        },
        {
          id: "consortia", status: "early", title: "Defined bacterial consortia",
          summary: "Instead of whole stool, defined mixtures of a few commensal strains could give a standardized, donor-free product.",
          evidence: [
            { text: "Phase 2 dose-ranging RCT (79 adults at high risk of recurrence): high-dose VE303, 8 commensal Clostridia strains, reduced recurrence at 8 weeks to 13.8% vs 45.5% with placebo (P=.006). Low dose: 37.0%.", cite: "JAMA 2023;329(16):1356–1366", pmid: "37060545", doi: "10.1001/jama.2023.4314" }
          ],
          guideline: "No guideline recommendation for defined consortia; the authors state a phase 3 trial is needed.",
          open: ["Phase 3 confirmation.", "Whether defined consortia work as well as donor-derived products."]
        },
        {
          id: "vaccine", status: "open", title: "A vaccine to prevent the first episode",
          summary: "A toxoid vaccine could protect older adults at increased risk before they ever get infected.",
          evidence: [
            { text: "CLOVER (phase 3, 17,535 adults ≥50 at increased risk): the primary endpoint was not met (vaccine efficacy 31.0%, 96.4% CI −38.7% to 66.6%). Among those infected, none of the vaccine group vs 11 placebo recipients needed CDI-related medical attention (post hoc).", cite: "Clin Infect Dis 2024;79(6):1503–1511", pmid: "39180325", doi: "10.1093/cid/ciae410" },
            { text: "Phase 1 trial of a different, adjuvanted toxin A/B candidate: immunogenicity was substantially higher with the AS01 adjuvant, with an acceptable safety profile.", cite: "J Infect Dis 2025;231(3):e511–e520", pmid: "39447053", doi: "10.1093/infdis/jiae466" }
          ],
          guideline: "No guideline recommends a C. difficile vaccine.",
          open: ["Whether preventing severe disease rather than any infection is the right goal.", "Which populations have enough risk to benefit."]
        },
        {
          id: "protect", status: "early", title: "Protecting the microbiome during antibiotics",
          summary: "Rather than treating C. difficile after the microbiome is damaged, an oral enzyme could inactivate antibiotic in the gut before it does harm.",
          evidence: [
            { text: "Phase 2b RCT (413 patients on IV ceftriaxone): ribaxamase, an oral β-lactamase, reduced C. difficile infection (1.0% vs 3.4%; one-sided p=0.045). More deaths occurred with ribaxamase (11 vs 5), mostly cardiac; the authors attributed this to underlying health.", cite: "Lancet Infect Dis 2019;19(5):487–496", pmid: "30885591", doi: "10.1016/S1473-3099(18)30731-X" }
          ],
          guideline: "Guidelines advise against oral vancomycin prophylaxis during systemic antibiotics in general (AGA 2026); ribaxamase is not addressed.",
          open: ["The death imbalance needs explanation in larger trials.", "Whether it works with antibiotics other than ceftriaxone."]
        }
      ]
    },
    gerd: {
      intro: "How the evidence for reflux disease and Barrett's esophagus was built: from shared definitions and an endoscopic grading system, through objective reflux testing, to choosing between acid suppression, surgery and endoscopic procedures, and to finding and treating Barrett's esophagus before it becomes cancer. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.",
      themes: [
        { id: "dx",   label: "Definition & diagnosis" },
        { id: "med",  label: "Acid suppression" },
        { id: "proc", label: "Surgery & endoscopic therapy" },
        { id: "be",   label: "Barrett's esophagus & cancer" }
      ],
      evolution: [
        {
          title: "Agreeing on what GERD is and how to prove it",
          studies: ["lundell-1999", "vakil-2006", "gyawali-2018", "gyawali-2024"],
          text: "The Los Angeles classification graded esophagitis by whether mucosal breaks extend between the tops of folds, which observers could agree on, and its grades tracked acid exposure, heartburn severity and response to omeprazole (Lundell 1999). The Montreal consensus defined GERD by troublesome symptoms and/or complications, independent of endoscopy, and recognized extraesophageal syndromes (Vakil 2006). The Lyon Consensus set conclusive evidence for GERD (LA grade C/D esophagitis, long-segment Barrett's, peptic stricture or acid exposure time >6%), and Lyon 2.0 added LA grade B as conclusive and separated testing for unproven GERD (off acid suppression) from proven GERD with persisting symptoms (on therapy)."
        },
        {
          title: "Acid suppression: safety and stronger agents",
          studies: ["moayyedi-2019", "laine-2023"],
          text: "Observational studies linked long-term PPIs to many harms. In COMPASS, 17,598 patients were randomized to pantoprazole or placebo for a median of 3 years, and the only significant difference was more enteric infections (1.4% vs 1.0%; Moayyedi 2019). The potassium-competitive acid blocker vonoprazan was then compared with lansoprazole for erosive esophagitis: it was noninferior, and superior on exploratory analysis of healing (92.9% vs 84.6%), with the benefit mainly in LA grade C/D disease (Laine 2023)."
        },
        {
          title: "Surgery, devices and endoscopic fundoplication",
          studies: ["grant-2008", "galmiche-2011", "ganz-2013", "hunter-2015", "spechler-2019"],
          text: "In the UK REFLUX trial, laparoscopic fundoplication improved reflux-specific quality of life over continued medical management at 12 months (Grant 2008). In LOTUS, optimized esomeprazole and laparoscopic antireflux surgery both kept most patients in remission at 5 years (92% vs 85%), with more dysphagia, bloating and flatulence after surgery (Galmiche 2011). A magnetic sphincter device normalized or halved acid exposure in 64% (Ganz 2013), and transoral fundoplication eliminated troublesome regurgitation more often than omeprazole after sham (67% vs 45%; Hunter 2015). In VA patients with PPI-refractory heartburn, only 78 of 366 had reflux-related heartburn after a full workup, and in them Nissen fundoplication beat medical therapy (67% vs 28% success; Spechler 2019)."
        },
        {
          title: "Barrett's esophagus: risk, screening and eradication",
          studies: ["lagergren-1999", "shaheen-2009", "hvidjensen-2011", "phoa-2014", "jankowski-2018", "fitzgerald-2020"],
          text: "Recurrent reflux symptoms carried an odds ratio of 7.7 for esophageal adenocarcinoma, rising to 43.5 with long-standing, severe symptoms (Lagergren 1999). A Danish cohort of 11,028 patients put the annual cancer risk in Barrett's at 0.12%, far lower than the assumed 0.5% (Hvid-Jensen 2011). Radiofrequency ablation eradicated dysplasia in a sham-controlled trial (Shaheen 2009) and cut progression in confirmed low-grade dysplasia from 26.5% to 1.5% (Phoa 2014). High-dose esomeprazole improved a composite of death, cancer or high-grade dysplasia compared with low-dose (AspECT; Jankowski 2018), and offering a swallowed Cytosponge-TFF3 test in primary care raised Barrett's diagnoses about tenfold (BEST3; Fitzgerald 2020)."
        }
      ],
      future: [
        {
          id: "pcab", status: "debate", title: "Potassium-competitive acid blockers beyond severe esophagitis",
          summary: "Vonoprazan acts faster and suppresses acid more strongly than PPIs. Trials now test it in non-erosive reflux and on demand, but cost and long-term data hold back first-line use.",
          evidence: [
            { text: "RCT in 772 US adults with non-erosive reflux disease: 24-hour heartburn-free days were 44.8% (10 mg) and 44.4% (20 mg) with vonoprazan vs 27.7% with placebo over 4 weeks; benefit appeared from day 1.", cite: "Clin Gastroenterol Hepatol 2024;22(11):2211–2220", pmid: "38750866", doi: "10.1016/j.cgh.2024.05.004" },
            { text: "On-demand RCT in NERD: complete, sustained relief of 56.0–70.0% of heartburn episodes with vonoprazan 10–40 mg vs 27.3% with placebo.", cite: "Aliment Pharmacol Ther 2023;58(10):1016–1027", pmid: "37750406", doi: "10.1111/apt.17728" }
          ],
          guideline: "AGA 2024 CPU: generally not first line for uninvestigated heartburn, NERD or LA A/B esophagitis; may be used for LA C/D esophagitis or documented acid reflux failing twice-daily PPI; on-demand use has insufficient evidence so far.",
          open: ["Head-to-head comparison with double-dose PPIs.", "Long-term safety and cost-effectiveness."]
        },
        {
          id: "screen", status: "entering", title: "Swallowed devices to screen for Barrett's",
          summary: "Most esophageal adenocarcinomas appear in people never screened. Non-endoscopic cell collection with a biomarker test could widen screening beyond endoscopy.",
          evidence: [
            { text: "BEST3 (13,514 patients on acid suppressants in 109 English practices): offering Cytosponge-TFF3 increased Barrett's diagnoses (140 vs 13; adjusted rate ratio 10.6) and found 9 dysplasias or stage I cancers vs none with usual care.", cite: "Lancet 2020;396(10247):333–344", pmid: "32738955", doi: "10.1016/S0140-6736(20)31099-0" },
            { text: "EsoCheck balloon plus EsoGuard methylated DNA assay in an intended-use population: sensitivity 87.5%, specificity 81.2%, negative predictive value 98.6% for Barrett's on endoscopy.", cite: "Am J Gastroenterol 2025;120(7):1511–1520", pmid: "39588974", doi: "10.14309/ajg.0000000000003238" },
            { text: "In 120 people with ≥3 risk factors but no chronic GERD symptoms, the assay was positive in 34; positive predictive value 33%, negative predictive value 100% (22 negatives had endoscopy).", cite: "Am J Gastroenterol 2026;121(1):258–261", pmid: "40748349", doi: "10.14309/ajg.0000000000003669" }
          ],
          guideline: "AGA 2022 CPU: nonendoscopic cell-collection devices may be considered to screen for Barrett's. ACG 2022 broadened acceptable screening to nonendoscopic methods.",
          open: ["Whether screening lowers cancer deaths.", "Screening people without reflux symptoms.", "Follow-up of false-positive tests."]
        },
        {
          id: "biomarkers", status: "open", title: "Biomarkers to stratify Barrett's risk",
          summary: "Because most patients with Barrett's never progress, tissue biomarkers could target surveillance at the few who will.",
          evidence: [
            { text: "AGA 2025 Barrett's surveillance guideline: no recommendation on biomarkers such as p53 and TissueCypher, or on wide-area transepithelial sampling, to predict progression.", cite: "Gastroenterology 2025;169(6):1184–1231", pmid: "41125322", doi: "10.1053/j.gastro.2025.09.012" },
            { text: "AGA 2022 CPU: a tissue systems pathology-based prediction assay may be used to risk-stratify nondysplastic Barrett's.", cite: "Clin Gastroenterol Hepatol 2022;20(12):2696–2706", pmid: "35788412", doi: "10.1016/j.cgh.2022.06.003" }
          ],
          guideline: "Positions differ: the 2025 AGA guideline makes no recommendation; the 2022 AGA practice update allows use. ACG 2022 could not recommend biomarkers for routine practice.",
          open: ["Prospective trials showing that biomarker-guided intervals improve outcomes."]
        },
        {
          id: "endo", status: "debate", title: "Endoscopic antireflux procedures",
          summary: "Transoral fundoplication, combined hiatal hernia repair with TIF, and newer mucosal techniques aim to sit between lifelong medication and surgery.",
          evidence: [
            { text: "Sham-controlled RCT (hiatal hernia ≤2 cm): transoral fundoplication eliminated troublesome regurgitation in 67% vs 45% on omeprazole after sham surgery.", cite: "Gastroenterology 2015;148(2):324–333", pmid: "25448925", doi: "10.1053/j.gastro.2014.10.009" }
          ],
          guideline: "ASGE 2025 suggests TIF for confirmed GERD with hernia ≤2 cm and Hill grade I–II, and cTIF or surgery for larger hernias. The Italian 2025 consensus voted against MUSE, Stretta and anti-reflux mucosectomy outside clinical trials.",
          open: ["Durability beyond several years.", "Head-to-head trials against laparoscopic fundoplication and magnetic sphincter augmentation."]
        },
        {
          id: "chemo", status: "open", title: "Chemoprevention in Barrett's",
          summary: "Acid suppression and aspirin might slow progression, but evidence for routine chemoprevention is limited.",
          evidence: [
            { text: "AspECT (2557 patients, median 8.9 years): high-dose esomeprazole was superior to low-dose for a composite of death, adenocarcinoma or high-grade dysplasia (time ratio 1.27); aspirin was not significantly better than no aspirin (time ratio 1.24, p=0.068).", cite: "Lancet 2018;392(10145):400–408", pmid: "30057104", doi: "10.1016/S0140-6736(18)31388-6" }
          ],
          guideline: "AGA 2025: conditional recommendation for daily PPI therapy (vs none, and vs antireflux surgery) to prevent progression. ACG 2022 could not recommend chemoprevention because of insufficient data.",
          open: ["Whether aspirin's benefit outweighs bleeding risk.", "Optimal PPI dose for chemoprevention."]
        }
      ]
    },
    "ida": {"intro": "How the evidence for iron deficiency anemia and small-bowel bleeding was built: from ferritin as the key test, through smarter oral and intravenous iron dosing, to capsule endoscopy and balloon enteroscopy for finding the bleeding source. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "dx", "label": "Diagnosing iron deficiency"}, {"id": "tx", "label": "Iron replacement"}, {"id": "sb", "label": "Small-bowel bleeding"}], "evolution": [{"title": "Ferritin as the test that matters", "studies": ["guyatt-1992"], "text": "A systematic overview of studies comparing blood tests against bone marrow iron found serum ferritin was by far the most powerful test for iron deficiency anemia (area under the curve 0.95), with interpretation adjusted for inflammatory, liver or neoplastic disease (Guyatt 1992)."}, {"title": "Giving iron more effectively", "studies": ["stoffel-2017", "evstatiev-2011"], "text": "In iron-depleted women, giving oral iron on alternate days raised fractional absorption compared with consecutive days (21.8% vs 16.3%), because daily doses raise hepcidin (Stoffel 2017). In IBD, ferric carboxymaltose given in a simple fixed regimen achieved hemoglobin response more often than Ganzoni-calculated iron sucrose (65.8% vs 53.6%; FERGIcor 2011)."}, {"title": "Seeing the whole small bowel", "studies": ["pennazio-2004", "yamamoto-2001", "chen-2023"], "text": "Capsule endoscopy found a source in 92.3% of patients with ongoing overt obscure bleeding, far more than after bleeding had stopped (Pennazio 2004). The double-balloon method made the deep small bowel reachable for treatment (Yamamoto 2001). For recurrent bleeding from small-intestinal angiodysplasia, thalidomide 100 mg produced an effective response in 68.6% vs 16.0% with placebo (Chen 2023)."}], "future": [{"id": "angio", "status": "debate", "title": "Drugs for bleeding angioectasias", "summary": "When endoscopic therapy and iron are not enough, drugs such as thalidomide or somatostatin analogues might reduce rebleeding, at the cost of side effects.", "evidence": [{"text": "Placebo-controlled RCT (150 patients): thalidomide 100 mg gave an effective response in 68.6% vs 16.0% with placebo, with more adverse events.", "cite": "N Engl J Med 2023;389(18):1649–1659", "pmid": "37913505", "doi": "10.1056/NEJMoa2303706"}], "guideline": "AGA 2024 CPU: reserve medical therapy for compassionate use in refractory cases.", "open": ["Trials outside China and longer follow-up.", "Which patients justify drug toxicity."]}, {"id": "dosing", "status": "entering", "title": "Less frequent oral iron dosing", "summary": "Alternate-day dosing works with hepcidin rather than against it and may reduce side effects.", "evidence": [{"text": "Absorption RCT: alternate-day iron raised cumulative fractional absorption (21.8% vs 16.3%).", "cite": "Lancet Haematol 2017;4(11):e524–e533", "pmid": "29032957", "doi": "10.1016/S2352-3026(17)30182-5"}], "guideline": "AGA 2024 CPU: once daily at most; every other day may be better tolerated.", "open": ["Hemoglobin and adherence outcomes in larger trials."]}]},
    "dys": {"intro": "How the evidence for eosinophilic esophagitis and related eosinophilic disorders was built: from diet elimination in children, through redefining the diagnosis without a PPI trial, to swallowed steroids designed for the esophagus and biologics that target type 2 inflammation. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "dx", "label": "Diagnosis"}, {"id": "diet", "label": "Diet therapy"}, {"id": "drug", "label": "Drug therapy"}, {"id": "egid", "label": "Beyond the esophagus"}], "evolution": [{"title": "Diet as treatment", "studies": ["kagalwalla-2006"], "text": "Removing six common food groups improved esophageal inflammation in 74% of children, close to the 88% with an elemental formula but easier to accept (Kagalwalla 2006)."}, {"title": "A diagnosis without a PPI trial", "studies": ["dellon-2018"], "text": "The AGREE conference removed the PPI-trial requirement: EoE is diagnosed with symptoms of esophageal dysfunction, at least 15 eosinophils per high-power field and exclusion of other causes, and PPIs became a treatment option (Dellon 2018)."}, {"title": "Drugs designed for EoE", "studies": ["lucendo-2019", "dellon-2022"], "text": "An orodispersible budesonide tablet induced complete remission in 58% vs 0% with placebo at 6 weeks (Lucendo 2019). Dupilumab, blocking IL-4 and IL-13 signaling, gave histologic remission in about 60% vs 5–6% with placebo in adults and adolescents (Dellon 2022)."}, {"title": "Eosinophilic gastritis", "studies": ["kliewer-2023"], "text": "Depleting eosinophils with benralizumab produced histologic remission of eosinophilic gastritis in 77% vs 8% with placebo, but symptoms did not differ in this small phase 2 trial (Kliewer 2023)."}], "future": [{"id": "biologics", "status": "entering", "title": "Biologics beyond dupilumab", "summary": "Targeting other parts of type 2 inflammation could help EoE and eosinophilic disease of the stomach and bowel.", "evidence": [{"text": "Phase 2 RCT in eosinophilic gastritis: benralizumab histologic remission 77% vs 8% with placebo.", "cite": "Lancet Gastroenterol Hepatol 2023;8(9):803–815", "pmid": "37336228", "doi": "10.1016/S2468-1253(23)00145-0"}], "guideline": "ACG 2025 includes \"a biologic\" among recommended EoE treatments; no guideline yet recommends biologics for eosinophilic gastritis.", "open": ["Symptom benefit, not just histology.", "Long-term remission and cost."]}]},
    "achal": {"intro": "How the evidence for achalasia was built: from botulinum toxin and balloon dilation, through manometry subtypes that predict response, to head-to-head trials of pneumatic dilation, laparoscopic Heller myotomy and peroral endoscopic myotomy (POEM). Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "dx", "label": "Diagnosis & subtypes"}, {"id": "tx", "label": "Dilation, toxin & surgery"}, {"id": "poem", "label": "POEM"}], "evolution": [{"title": "Early non-surgical options", "studies": ["pasricha-1995"], "text": "Botulinum toxin injected into the lower esophageal sphincter improved symptoms more than placebo at 1 week (score fall 5.4 vs 0.5), and 14 of 21 were still in remission at 6 months (Pasricha 1995)."}, {"title": "Three subtypes on manometry", "studies": ["pandolfino-2008"], "text": "High-resolution manometry divided achalasia into types I, II and III; type II responded best to any therapy and type III worst (29% overall), changing how treatment is chosen (Pandolfino 2008)."}, {"title": "Dilation versus surgery", "studies": ["boeckxstaens-2011"], "text": "In a European trial, pneumatic dilation and laparoscopic Heller myotomy had similar 2-year success (86% vs 90%; Boeckxstaens 2011)."}, {"title": "Endoscopic myotomy", "studies": ["inoue-2010", "ponds-2019", "werner-2019"], "text": "POEM cut sphincter pressure and dysphagia scores in its first series (Inoue 2010). It then beat pneumatic dilation at 2 years (92% vs 54% success; Ponds 2019) and was noninferior to Heller myotomy with Dor fundoplication (83.0% vs 81.7%), with more reflux esophagitis (Werner 2019)."}], "future": [{"id": "reflux", "status": "open", "title": "Reflux after POEM", "summary": "POEM works as well as surgery, but because no fundoplication is added, reflux esophagitis is more common. How to prevent or manage it is open.", "evidence": [{"text": "POEM vs Heller with Dor: equal 2-year success (83.0% vs 81.7%), with more reflux esophagitis after POEM.", "cite": "N Engl J Med 2019;381(23):2219–2229", "pmid": "31800987", "doi": "10.1056/NEJMoa1905380"}], "guideline": "SAGES 2024 frames the choice as POEM with appropriate PPI use vs Heller with fundoplication.", "open": ["Long-term consequences of post-POEM reflux.", "Whether endoscopic fundoplication after POEM helps."]}]},
    "hh": {"intro": "How the evidence for hiatal and paraesophageal hernia was built: from Cameron lesions as a cause of anemia, through the case for watchful waiting in minimally symptomatic paraesophageal hernias, to trials of mesh reinforcement at repair. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "clin", "label": "Clinical consequences"}, {"id": "surg", "label": "Repair"}], "evolution": [{"title": "Large hernias and blood loss", "studies": ["cameron-1986"], "text": "In 109 patients with large hernias, linear erosions on the gastric folds at the diaphragm were found more often in those with anemia (23 vs 13), describing what are now called Cameron lesions (Cameron 1986)."}, {"title": "Operate or observe?", "studies": ["stylopoulos-2002"], "text": "A decision analysis using national data found emergency repair mortality was much lower than older series suggested (5.4% vs 17%), with a 1.1% yearly chance of needing emergency surgery, so watchful waiting was best for most asymptomatic or minimally symptomatic paraesophageal hernias (Stylopoulos 2002)."}, {"title": "Does mesh prevent recurrence?", "studies": ["oelschlager-2006", "oelschlager-2011"], "text": "Biologic mesh reduced radiologic recurrence at 6 months (9% vs 24%; Oelschlager 2006), but by a median of 58 months recurrence was similar (54% vs 59%), with similar symptoms and quality of life (Oelschlager 2011)."}], "future": [{"id": "mesh", "status": "open", "title": "Mesh at hiatal repair", "summary": "Early recurrence fell with biologic mesh, but the advantage faded by 5 years. Whether any mesh type improves durable outcomes is unresolved.", "evidence": [{"text": "Long-term follow-up: recurrence 54% with biologic mesh vs 59% without at a median of 58 months.", "cite": "J Am Coll Surg 2011;213(4):461–8", "pmid": "21715189", "doi": "10.1016/j.jamcollsurg.2011.05.017"}], "guideline": "SAGES 2024 made no recommendation on routine mesh.", "open": ["Synthetic vs biologic vs no mesh in large trials.", "Clinically meaningful (symptomatic) recurrence as the outcome."]}]},
    "gp": {"intro": "How the evidence for gastroparesis and functional dyspepsia was built: from a standardized 4-hour gastric emptying test, through diet and drug trials (including negative ones), to devices and endoscopic pyloromyotomy for refractory symptoms. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "dx", "label": "Measuring gastric emptying"}, {"id": "tx", "label": "Diet & drugs"}, {"id": "proc", "label": "Devices & pylorus"}, {"id": "fd", "label": "Functional dyspepsia"}], "evolution": [{"title": "A standard test", "studies": ["tougas-2000", "abell-2008"], "text": "A multicenter study in healthy people set normal values for a low-fat egg meal, with >10% retention at 4 hours indicating delay (Tougas 2000). A joint society consensus then adopted this 4-hour protocol as the standard (Abell 2008)."}, {"title": "Diet and drugs", "studies": ["olausson-2014", "parkman-2013"], "text": "A small-particle diet reduced nausea, vomiting, fullness and bloating in diabetic gastroparesis (Olausson 2014). Nortriptyline did not improve idiopathic gastroparesis more than placebo (23% vs 21%; NORIG 2013)."}, {"title": "When drugs fail", "studies": ["ducrotte-2020", "martinek-2022"], "text": "Gastric electrical stimulation reduced vomiting frequency in a crossover trial without speeding emptying or improving quality of life (Ducrotte 2020). Endoscopic pyloromyotomy (G-POEM) succeeded in 71% vs 22% after sham in severe refractory gastroparesis (Martinek 2022)."}, {"title": "Functional dyspepsia", "studies": ["talley-2015"], "text": "Amitriptyline, but not escitalopram, gave adequate relief more often than placebo in functional dyspepsia (53% vs 40%), mainly in the painful subtype (Talley 2015)."}], "future": [{"id": "pylorus", "status": "debate", "title": "Targeting the pylorus", "summary": "Endoscopic pyloromyotomy looked effective in a small sham-controlled trial, but guidelines reserve it for refractory cases pending larger studies.", "evidence": [{"text": "Sham-controlled RCT (41 patients): G-POEM success 71% vs 22%.", "cite": "Gut 2022;71(11):2170–2178", "pmid": "35470243", "doi": "10.1136/gutjnl-2022-326904"}], "guideline": "AGA 2025: against routine initial G-POEM; reserve for select refractory patients.", "open": ["Which patients benefit (pyloric dysfunction testing such as FLIP).", "Durability beyond 1 year."]}]},
    "pud": {"intro": "How peptic ulcer care moved from acid alone to infection and drug injury: the discovery of H. pylori, then trials that defined how to protect people who need NSAIDs or antiplatelet drugs. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "hp", "label": "H. pylori discovery"}, {"id": "nsaid", "label": "NSAID ulcer prevention"}, {"id": "anti", "label": "Antiplatelet therapy"}], "evolution": [{"title": "A bacterial cause", "studies": ["marshall-1984"], "text": "Curved bacilli were found in antral biopsies of 58 of 100 patients and in almost all with active gastritis, duodenal ulcer or gastric ulcer (Marshall & Warren 1984)."}, {"title": "Protecting NSAID users", "studies": ["silverstein-1995", "hawkey-1998"], "text": "Misoprostol cut serious NSAID complications by 40% but caused diarrhea (MUCOSA 1995). Omeprazole healed NSAID ulcers at least as well as misoprostol and was better tolerated (OMNIUM 1998)."}, {"title": "COX-2 or PPI?", "studies": ["chan-2002", "chan-2010"], "text": "After ulcer bleeding, celecoxib alone and diclofenac plus omeprazole had similar rebleeding (4.9% vs 6.4%; Chan 2002). Across the whole GI tract, celecoxib had fewer clinical events than diclofenac plus omeprazole (0.9% vs 3.8%; CONDOR 2010)."}, {"title": "Dual antiplatelet therapy", "studies": ["bhatt-2010"], "text": "Omeprazole reduced GI events in patients on clopidogrel and aspirin (1.1% vs 2.9%) without a clear increase in cardiovascular events (COGENT 2010)."}], "future": [{"id": "pcab-ulcer", "status": "debate", "title": "Potassium-competitive acid blockers for ulcer prevention", "summary": "Japanese guidance already suggests vonoprazan to prevent NSAID and aspirin ulcer recurrence, while AGA advice keeps P-CABs off first line for peptic ulcer outside H. pylori regimens.", "evidence": [{"text": "JSGE 2020 suggests vonoprazan for prevention of ulcer recurrence on NSAIDs.", "cite": "J Gastroenterol 2021;56(4):303–322", "pmid": "33620586", "doi": "10.1007/s00535-021-01769-0"}, {"text": "AGA 2024 practice update: not first line for treating or preventing peptic ulcer disease.", "cite": "Gastroenterology 2024;167(6):1228–1238", "pmid": "39269391", "doi": "10.1053/j.gastro.2024.06.038"}], "guideline": "Positions differ by region (see the table below).", "open": ["Head-to-head outcome trials against PPIs outside Asia.", "Long-term safety and cost."]}]},
    "hp": {"intro": "How H. pylori treatment adapted to rising clarithromycin resistance, from triple therapy to bismuth quadruple and acid-blocker dual regimens, and how trials showed that eradication lowers gastric cancer risk. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "tx", "label": "Eradication regimens"}, {"id": "ca", "label": "Gastric cancer prevention"}], "evolution": [{"title": "Beyond triple therapy", "studies": ["malfertheiner-2011", "liou-2013"], "text": "A three-in-one bismuth capsule with omeprazole eradicated 80% vs 55% with clarithromycin triple therapy (Malfertheiner 2011). In Taiwan, 14-day sequential therapy beat 14-day triple therapy (90.7% vs 82.3%; Liou 2013)."}, {"title": "Stronger acid suppression", "studies": ["chey-2022"], "text": "Vonoprazan triple and dual therapy were noninferior to lansoprazole triple therapy and superior in clarithromycin-resistant strains (Chey 2022)."}, {"title": "Preventing gastric cancer", "studies": ["wong-2004", "li-2019", "choi-2018", "choi-2020"], "text": "Population trials in China found benefit mainly in people without precancerous lesions (Wong 2004) and a protective effect that lasted 22 years (Shandong; Li 2019). In Korea, eradication halved metachronous cancer after endoscopic resection (Choi 2018) and cancer in first-degree relatives of patients (Choi 2020)."}], "future": [{"id": "pcab-dual", "status": "emerging", "title": "Acid-blocker dual therapy and susceptibility-guided treatment", "summary": "Potassium-competitive acid blockers allow simpler two-drug regimens, while molecular resistance testing may let clinicians pick regimens instead of guessing.", "evidence": [{"text": "Vonoprazan dual therapy was noninferior overall and superior in clarithromycin-resistant strains.", "cite": "Gastroenterology 2022;163(3):608–619", "pmid": "35679950", "doi": "10.1053/j.gastro.2022.05.055"}, {"text": "ACG 2024 lists P-CAB dual therapy as an empiric alternative.", "cite": "Am J Gastroenterol 2024;119(9):1730–1753", "pmid": "39626064", "doi": "10.14309/ajg.0000000000002968"}], "guideline": "ACG 2024: empiric alternative without penicillin allergy.", "open": ["Eradication rates above 90% in Western populations.", "Whether susceptibility testing should be routine before first-line therapy."]}, {"id": "family-screen", "status": "emerging", "title": "Test-and-treat to prevent gastric cancer", "summary": "Trials in high-incidence regions show eradication lowers gastric cancer; who to test in lower-incidence countries is still being defined.", "evidence": [{"text": "Eradication halved gastric cancer in first-degree relatives.", "cite": "N Engl J Med 2020;382(5):427–436", "pmid": "31995688", "doi": "10.1056/NEJMoa1909666"}, {"text": "Protective effect persisted 22 years after a single course.", "cite": "BMJ 2019;366:l5016", "pmid": "31511230", "doi": "10.1136/bmj.l5016"}], "guideline": "ESPGHAN/NASPGHAN 2023: non-invasive screening may be used in children with a first-degree relative with gastric cancer.", "open": ["Population screening in North America and Europe.", "Benefit in older adults with established metaplasia."]}]},
    "gpre": {"intro": "How the stepwise model of gastric cancer (gastritis, atrophy, intestinal metaplasia, dysplasia) became the basis for staging, surveillance and screening. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "path", "label": "The cascade and its staging"}, {"id": "risk", "label": "Cancer risk by lesion"}, {"id": "screen", "label": "Screening"}], "evolution": [{"title": "A stepwise model", "studies": ["correa-1992", "uemura-2001"], "text": "Correa described sequential stages from chronic gastritis to atrophy, intestinal metaplasia and dysplasia (1992). In a Japanese cohort, gastric cancer developed in 2.9% of H. pylori-infected patients and none of the uninfected (Uemura 2001)."}, {"title": "Staging the stomach", "studies": ["rugge-2007", "capelle-2010"], "text": "OLGA staging placed all neoplastic lesions in stages III–IV (Rugge 2007). Replacing atrophy with intestinal metaplasia (OLGIM) improved agreement between pathologists (Capelle 2010)."}, {"title": "Measuring risk", "studies": ["devries-2008", "song-2015"], "text": "In nationwide Dutch and Swedish cohorts, cancer risk rose steadily with lesion severity, from about 0.1% a year for atrophy to 6% a year for severe dysplasia (de Vries 2008; Song 2015)."}, {"title": "Screening works where risk is high", "studies": ["jun-2017"], "text": "In Korea's national program, endoscopic screening was linked to 47% lower gastric cancer mortality, while barium series were not (Jun 2017)."}], "future": [{"id": "us-screen", "status": "debate", "title": "Targeted gastric cancer screening in the United States", "summary": "US guidance is moving toward screening identifiable high-risk groups such as first-generation immigrants from high-incidence regions, but formal evidence in US populations is still lacking.", "evidence": [{"text": "AGA 2025: consider screening identifiable high-risk groups.", "cite": "Gastroenterology 2025;168(2):405–416.e1", "pmid": "39718517", "doi": "10.1053/j.gastro.2024.11.001"}, {"text": "ACG 2025: insufficient evidence to recommend screening in US high-risk populations.", "cite": "Am J Gastroenterol 2025;120(4):709–737", "pmid": "40072510", "doi": "10.14309/ajg.0000000000003350"}], "guideline": "Positions differ (see the table below).", "open": ["Cost-effectiveness in US subgroups.", "Who to screen and at what age."]}, {"id": "iee", "status": "entering", "title": "Image-enhanced endoscopy for staging", "summary": "Virtual chromoendoscopy is now recommended to detect and stage atrophy and metaplasia and to target biopsies.", "evidence": [{"text": "MAPS III recommends virtual chromoendoscopy after proper training.", "cite": "Endoscopy 2025;57(5):504–554", "pmid": "40112834", "doi": "10.1055/a-2529-5025"}], "guideline": "MAPS III 2025 and BSG 2019 favour image-enhanced endoscopy.", "open": ["Whether endoscopic grading can replace biopsy staging.", "Training and quality metrics outside expert centres."]}]},
    "esoph": {"intro": "Evidence behind treating infectious and pill esophagitis: head-to-head antifungal trials in Candida esophagitis, mostly in people with HIV, and early case series that defined pill injury. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed; the IDSA candidiasis guideline abstract does not list recommendations, so none are flagged here.", "themes": [{"id": "cand", "label": "Candida esophagitis"}, {"id": "pill", "label": "Pill esophagitis"}], "evolution": [{"title": "Fluconazole as the benchmark", "studies": ["barbaro-1996"], "text": "In 2213 patients with AIDS, fluconazole gave higher 2-week endoscopic cure than itraconazole (81.2% vs 65.6%), with similar 1-year results (Barbaro 1996)."}, {"title": "Alternatives for azole failure", "studies": ["ally-2001", "krause-2004", "dewet-2004"], "text": "Voriconazole, anidulafungin and micafungin each matched fluconazole in randomized trials, giving options for intolerance or resistance (2001–2004)."}, {"title": "Pills that stick", "studies": ["kikendall-1983"], "text": "A review of 221 published cases from 26 drugs described pill injury and advised taking pills upright with plenty of fluid (Kikendall 1983)."}], "future": [{"id": "azole-resist", "status": "open", "title": "Azole-refractory esophageal candidiasis", "summary": "Echinocandins and newer azoles match fluconazole in trials, but evidence for patients whose infection fails fluconazole remains limited.", "evidence": [{"text": "Anidulafungin noninferior to fluconazole.", "cite": "Clin Infect Dis 2004;39(6):770–5", "pmid": "15472806", "doi": "10.1086/423378"}, {"text": "Voriconazole at least as effective as fluconazole.", "cite": "Clin Infect Dis 2001;33(9):1447–54", "pmid": "11577374", "doi": "10.1086/322653"}], "guideline": "IDSA 2016 covers esophageal candidiasis; specific recommendations are not in the abstract.", "open": ["Trials in fluconazole-refractory disease.", "Evidence outside HIV (e.g. steroid or transplant patients)."]}]},
    "nv": {"intro": "Evidence for treating nausea and vomiting across settings: emergency department antiemetics, pregnancy, cannabinoid hyperemesis and cyclic vomiting, and chemotherapy prophylaxis. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "ed", "label": "Acute nausea"}, {"id": "chs", "label": "Cannabinoid hyperemesis"}, {"id": "cinv", "label": "Chemotherapy-induced"}], "evolution": [{"title": "Do antiemetics beat placebo?", "studies": ["egertonwarburton-2014", "abas-2014"], "text": "In undifferentiated ED nausea, ondansetron, metoclopramide and placebo reduced nausea similarly (Egerton-Warburton 2014). In hyperemesis gravidarum, ondansetron matched metoclopramide with less drowsiness and dry mouth (Abas 2014)."}, {"title": "A cannabis syndrome", "studies": ["allen-2004", "ruberto-2021"], "text": "A case series linked chronic cannabis use to cyclical vomiting relieved by stopping cannabis, with compulsive hot bathing (Allen 2004). In a small trial, haloperidol beat ondansetron for cannabinoid hyperemesis (HaVOC 2021)."}, {"title": "Preventing chemotherapy nausea", "studies": ["hesketh-2003", "navari-2016"], "text": "Adding aprepitant raised complete response with cisplatin from 52.3% to 72.7% (Hesketh 2003). Adding olanzapine to triple therapy improved nausea prevention further (74% vs 45% in the first 24 h; Navari 2016)."}], "future": [{"id": "chs-tx", "status": "emerging", "title": "Better acute treatment for cannabinoid hyperemesis", "summary": "Dopamine antagonists and topical capsaicin are suggested on very low certainty evidence; larger trials are needed as cannabis use grows.", "evidence": [{"text": "HaVOC: haloperidol beat ondansetron in 30 patients.", "cite": "Ann Emerg Med 2021;77(6):613–619", "pmid": "33160719", "doi": "10.1016/j.annemergmed.2020.08.021"}, {"text": "GRACE-4 suggests haloperidol/droperidol and capsaicin.", "cite": "Acad Emerg Med 2024;31(5):425–455", "pmid": "38747203", "doi": "10.1111/acem.14911"}], "guideline": "GRACE-4 2024 (very low certainty).", "open": ["Larger trials of haloperidol, droperidol and capsaicin.", "Interventions that sustain cannabis cessation."]}]},
    "fb": {"intro": "How the urgency of foreign body and caustic care was defined: button battery surveillance data, predictors of complications, endoscopic grading of caustic burns, and newer CT and mitigation research. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "bat", "label": "Button batteries"}, {"id": "fb", "label": "Esophageal foreign bodies"}, {"id": "caus", "label": "Caustic ingestion"}], "evolution": [{"title": "Time is tissue", "studies": ["loh-2000", "litovitz-2010"], "text": "Longer impaction and a raised white cell count predicted major complications of esophageal foreign bodies (Loh 2000). Button battery injuries worsened as 20-mm lithium cells spread, with severe burns in 2–2.5 hours (Litovitz 2010)."}, {"title": "Buying time before removal", "studies": ["anfang-2019"], "text": "In animal models, honey and sucralfate neutralized tissue pH and limited battery injury depth (Anfang 2019)."}, {"title": "Grading caustic injury", "studies": ["zargar-1991", "chirica-2016"], "text": "Zargar's endoscopic grades (with 2a/2b and 3a/3b) predicted strictures and deaths (1991). CT-based decisions matched or beat endoscopy for predicting transmural necrosis (Chirica 2016)."}], "future": [{"id": "bb-mitigation", "status": "emerging", "title": "Mitigating battery injury before removal", "summary": "Honey and sucralfate reduced battery injury in animal models; human outcome data are still limited.", "evidence": [{"text": "Honey and sucralfate neutralized tissue pH and reduced injury depth in piglets.", "cite": "Laryngoscope 2019;129(1):49–57", "pmid": "29889306", "doi": "10.1002/lary.27312"}, {"text": "Severe burns occur within 2–2.5 hours of lodgment.", "cite": "Pediatrics 2010;125(6):1168–77", "pmid": "20498173", "doi": "10.1542/peds.2009-3037"}], "guideline": "Not addressed in the ESGE 2016 abstract (adult guideline).", "open": ["Human outcome studies.", "Safety in children under 1 year and with suspected perforation."]}, {"id": "ct-caustic", "status": "debate", "title": "CT or endoscopy first after caustic ingestion", "summary": "A referral-centre study favoured CT for surgical decisions, while the 2025 Indian guideline keeps endoscopy first and reserves CT for specific situations.", "evidence": [{"text": "CT-based decisions would have avoided unnecessary esophagectomies.", "cite": "Ann Surg 2016;264(1):107–13", "pmid": "27123808", "doi": "10.1097/SLA.0000000000001459"}, {"text": "Indian guideline: endoscopy preferred; CT for specific situations.", "cite": "Indian J Gastroenterol 2025;44(5):646–674", "pmid": "39982600", "doi": "10.1007/s12664-024-01692-1"}], "guideline": "Indian Society of Gastroenterology 2025: endoscopy first.", "open": ["Multicentre validation of CT criteria.", "Which patients need both tests."]}]},
    "cel": {"intro": "How celiac disease went from a rare childhood illness to a common, serology-driven diagnosis: prevalence studies, shared definitions, prevention trials of gluten timing, and the move toward diagnosis without biopsy. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "epi", "label": "Prevalence & definitions"}, {"id": "dx", "label": "Diagnosis without biopsy"}, {"id": "prev", "label": "Prevention & diet"}], "evolution": [{"title": "More common than thought", "studies": ["fasano-2003", "ludvigsson-2013"], "text": "US screening found celiac disease in 1 in 133 people without risk factors and 1 in 22 first-degree relatives (Fasano 2003). The Oslo definitions standardized terms such as classical, non-classical and potential celiac disease (2013)."}, {"title": "Can gluten timing prevent it?", "studies": ["lionetti-2014", "vriezinga-2014"], "text": "Two NEJM trials in at-risk infants found that neither delaying gluten to 12 months nor giving small amounts early changed celiac disease rates by age 3–5 (2014)."}, {"title": "Serology instead of biopsy", "studies": ["werkstetter-2017", "penny-2021"], "text": "In 707 children, tTG-IgA ≥10× ULN plus positive EMA had a positive predictive value near 100% (ProCeDE; Werkstetter 2017). Adult cohorts showed a similar high positive predictive value for tTG ≥10× ULN (Penny 2021)."}, {"title": "Gluten is not harmful for everyone", "studies": ["lebwohl-2017"], "text": "In over 110,000 adults without celiac disease, long-term gluten intake was not linked to coronary heart disease (Lebwohl 2017)."}], "future": [{"id": "adult-nobiopsy", "status": "debate", "title": "Diagnosing adults without biopsy", "summary": "High tTG titres predict villous atrophy in adults, but sensitivity is low and US and European guidance still expects biopsy in most adults.", "evidence": [{"text": "PPV 95–100% for tTG ≥10× ULN in three adult cohorts.", "cite": "Gut 2021;70(5):876–883", "pmid": "33139268", "doi": "10.1136/gutjnl-2020-320913"}, {"text": "ACG 2023: biopsy needed in most patients.", "cite": "Am J Gastroenterol 2023;118(1):59–76", "pmid": "36602836", "doi": "10.14309/ajg.0000000000002075"}], "guideline": "ACG 2023 and ESsCD 2019 reserve no-biopsy diagnosis for selected children.", "open": ["Assay standardization across labs.", "Which adults can safely skip endoscopy."]}, {"id": "cel-drugs", "status": "open", "title": "Treatments beyond the gluten-free diet", "summary": "Refractory and nonresponsive disease remain hard to treat, and no drug therapy is yet in guidelines.", "evidence": [{"text": "AGA 2022 CPU outlines evaluation and potential therapeutic options for refractory celiac disease.", "cite": "Gastroenterology 2022;163(5):1461–1469", "pmid": "36137844", "doi": "10.1053/j.gastro.2022.07.086"}], "guideline": "No drug therapy is recommended as a substitute for a gluten-free diet.", "open": ["Trials of gluten-degrading enzymes and immune therapies.", "Outcome measures accepted by regulators."]}]},
    "cdiar": {"intro": "Evidence behind the work-up and treatment of chronic diarrhea and IBS: diet and drug trials in IBS, budesonide for microscopic colitis, and how often bile acid diarrhea hides behind IBS-D. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "ibs", "label": "Irritable bowel syndrome"}, {"id": "mc", "label": "Microscopic colitis"}, {"id": "bad", "label": "Bile acid diarrhea"}], "evolution": [{"title": "Diet as therapy", "studies": ["halmos-2014"], "text": "In a controlled crossover feeding study, a low-FODMAP diet roughly halved overall IBS symptom scores compared with a typical diet (Halmos 2014)."}, {"title": "Drugs for IBS-D", "studies": ["pimentel-2011", "lembo-2016"], "text": "Two weeks of rifaximin gave adequate relief in 40.7% vs 31.7% (TARGET 1 and 2; 2011). Eluxadoline improved pain and stool consistency together, with rare pancreatitis (2016)."}, {"title": "Budesonide for microscopic colitis", "studies": ["miehlke-2002", "miehlke-2008", "miehlke-2009"], "text": "Budesonide induced remission in collagenous colitis (77% vs 12% ITT), maintained it (relapse 26% vs 65%) and worked in lymphocytic colitis (86% vs 48%) (2002–2009)."}, {"title": "A hidden cause", "studies": ["wedlake-2009"], "text": "About a third of IBS-D patients had bile acid malabsorption on SeHCAT, and response to colestyramine tracked severity (Wedlake 2009)."}], "future": [{"id": "bad-test", "status": "open", "title": "Accessible testing for bile acid diarrhea", "summary": "SeHCAT shows bile acid diarrhea is common in IBS-D, but the test is not available everywhere, so many clinicians rely on empiric binder trials.", "evidence": [{"text": "About a third of IBS-D patients had moderate malabsorption on SeHCAT.", "cite": "Aliment Pharmacol Ther 2009;30(7):707–17", "pmid": "19570102", "doi": "10.1111/j.1365-2036.2009.04081.x"}], "guideline": "BSG 2018 and AGA 2019 address testing; specific statements are not in the abstracts.", "open": ["Validated serum or stool bile acid tests.", "Better-tolerated bile acid binders."]}]},
    "cap": {"intro": "Evidence on causes of chronic abdominal pain that are easy to miss: abdominal wall nerve entrapment, centrally mediated pain and opioid-induced hyperalgesia, and acute hepatic porphyria. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "wall", "label": "Abdominal wall pain"}, {"id": "central", "label": "Centrally mediated pain"}, {"id": "ahp", "label": "Acute hepatic porphyria"}], "evolution": [{"title": "Pain from the abdominal wall", "studies": ["boelens-2013", "have-2024"], "text": "In a sham-controlled trial, neurectomy relieved ACNES pain in 16 of 22 vs 4 of 22 (Boelens 2013). Long-term follow-up found about two-thirds pain-free after surgery and one in five after pulsed radiofrequency (2024)."}, {"title": "Pain from the brain–gut axis", "studies": ["keefer-2016"], "text": "Rome IV defined centrally mediated abdominal pain syndrome and narcotic bowel syndrome, where pain worsens with escalating opioids (Keefer 2016)."}, {"title": "A rare metabolic cause", "studies": ["balwani-2020"], "text": "In acute hepatic porphyria, givosiran cut attack rates by 74% (ENVISION 2020)."}], "future": [{"id": "acnes", "status": "open", "title": "Recognizing abdominal wall pain", "summary": "ACNES responds well to targeted treatment, but it is rarely considered and guidance from GI societies is limited.", "evidence": [{"text": "Neurectomy beat sham in a blinded trial.", "cite": "Ann Surg 2013;257(5):845–9", "pmid": "23470571", "doi": "10.1097/SLA.0b013e318285f930"}, {"text": "About two-thirds remained pain-free 6 years after surgery.", "cite": "Pain Pract 2024;24(2):288–295", "pmid": "37823480", "doi": "10.1111/papr.13305"}], "guideline": "No GI society guideline in PubMed addresses ACNES specifically.", "open": ["How often it is missed in GI clinics.", "Best non-surgical treatments."]}]},
    "malab": {"intro": "Evidence behind testing and treating malabsorption: standardized breath tests and rifaximin for SIBO, pancreatic enzyme replacement for exocrine insufficiency, and GLP-2 therapy to reduce parenteral support in short bowel syndrome. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "sibo", "label": "SIBO"}, {"id": "epi", "label": "Pancreatic insufficiency"}, {"id": "sbs", "label": "Short bowel syndrome"}], "evolution": [{"title": "Treating SIBO", "studies": ["gatta-2017"], "text": "Across 32 studies, rifaximin eradicated SIBO in about 71% of patients, with few side effects (Gatta 2017)."}, {"title": "Replacing enzymes", "studies": ["whitcomb-2010"], "text": "Pancrelipase raised fat absorption by 32 points vs 9 with placebo in pancreatic insufficiency from chronic pancreatitis or surgery (Whitcomb 2010)."}, {"title": "Growing the gut", "studies": ["jeppesen-2012"], "text": "Teduglutide reduced parenteral support by more than 20% in 63% vs 30% of patients with short bowel intestinal failure (STEPS 2012)."}], "future": [{"id": "sibo-dx", "status": "debate", "title": "Better tests for SIBO", "summary": "Breath tests are standardized but indirect; culture of small-bowel aspirate is invasive. Better diagnostics would reduce overdiagnosis and antibiotic use.", "evidence": [{"text": "North American consensus standardized breath-test cut-offs.", "cite": "Am J Gastroenterol 2017;112(5):775–784", "pmid": "28323273", "doi": "10.1038/ajg.2017.46"}], "guideline": "ACG 2020 addresses diagnostic testing; specific statements are not in the abstract.", "open": ["Accuracy of breath tests against culture.", "Who should be retreated after recurrence."]}]},
    "idiar": {"intro": "Evidence behind acute infectious diarrhea care: the danger of antibiotics in STEC, ondansetron to make oral rehydration work, a negative probiotic trial, and single-dose antibiotics for travelers' diarrhea. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "stec", "label": "When not to give antibiotics"}, {"id": "peds", "label": "Children"}, {"id": "td", "label": "Travelers' diarrhea"}], "evolution": [{"title": "A harmful antibiotic", "studies": ["wong-2000"], "text": "Children with E. coli O157:H7 who received antibiotics were far more likely to develop hemolytic-uremic syndrome (adjusted RR 17.3; Wong 2000)."}, {"title": "Helping children drink", "studies": ["freedman-2006", "schnadower-2018"], "text": "Oral ondansetron cut vomiting during oral rehydration (14% vs 35%) and IV fluid use (Freedman 2006). Lactobacillus rhamnosus GG did not reduce moderate-to-severe gastroenteritis (Schnadower 2018)."}, {"title": "One dose for travelers", "studies": ["riddle-2017"], "text": "Single-dose azithromycin, levofloxacin or rifaximin plus loperamide cured most travelers' diarrhea within 24–72 hours (TrEAT TD 2017)."}], "future": [{"id": "mdr-travel", "status": "open", "title": "Antibiotics, resistance and the traveler", "summary": "Single-dose antibiotics work well, but travel and treatment can lead to colonization with multidrug-resistant bacteria.", "evidence": [{"text": "Expert panel addressed multidrug-resistant colonization after travel.", "cite": "J Travel Med 2017;24(suppl_1):S57–S74", "pmid": "28521004", "doi": "10.1093/jtm/tax026"}, {"text": "Single-dose regimens cured most cases within 72 h.", "cite": "Clin Infect Dis 2017;65(12):2008–2017", "pmid": "29029033", "doi": "10.1093/cid/cix693"}], "guideline": "Travelers' diarrhea guideline 2017.", "open": ["Who truly needs antibiotics.", "Non-antibiotic prevention."]}]},
    "const": {"intro": "How chronic constipation treatment moved beyond fiber and laxatives: prokinetic and secretagogue trials, and peripheral opioid antagonists for opioid-induced constipation. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "cic", "label": "Chronic idiopathic constipation"}, {"id": "oic", "label": "Opioid-induced constipation"}], "evolution": [{"title": "New drug classes", "studies": ["camilleri-2008", "lembo-2011"], "text": "Prucalopride, a selective 5-HT4 agonist, gave ≥3 complete bowel movements a week in about 30% vs 12% (2008). Linaclotide, a guanylate cyclase-C agonist, worked in two large trials (2011)."}, {"title": "Blocking opioids in the gut", "studies": ["thomas-2008", "chey-2014"], "text": "Subcutaneous methylnaltrexone produced laxation within 4 hours in 48% vs 15% in advanced illness (2008). Oral naloxegol helped noncancer pain patients, including those failing laxatives (2014)."}], "future": [{"id": "oic-next", "status": "open", "title": "Next steps for opioid-induced constipation", "summary": "Peripheral opioid antagonists help, but many patients still struggle; newer agents are in development.", "evidence": [{"text": "Naloxegol responses 40–44% vs 29% with placebo.", "cite": "N Engl J Med 2014;370(25):2387–96", "pmid": "24896818", "doi": "10.1056/NEJMoa1310246"}], "guideline": "AGA-ACG 2023 covers chronic idiopathic constipation, not opioid-induced constipation.", "open": ["Head-to-head comparisons of PAMORAs.", "Earlier use versus laxatives."]}]},
    "pfd": {"intro": "Evidence behind testing and treating pelvic floor disorders: biofeedback for dyssynergic defecation, injectable bulking for fecal incontinence, and a standard way to read anorectal manometry. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "dys", "label": "Dyssynergic defecation"}, {"id": "fi", "label": "Fecal incontinence"}, {"id": "test", "label": "Testing"}], "evolution": [{"title": "Retraining the pelvic floor", "studies": ["chiarioni-2006", "rao-2007"], "text": "Biofeedback beat laxatives (80% vs 22% major improvement; Chiarioni 2006) and beat sham feedback and standard care (Rao 2007) for dyssynergic defecation."}, {"title": "Bulking the anal canal", "studies": ["graf-2011"], "text": "Injected dextranomer in hyaluronic acid halved incontinence episodes in 52% vs 31% with sham (Graf 2011)."}, {"title": "A common language for testing", "studies": ["carrington-2020"], "text": "The London classification standardized anorectal manometry protocols and findings (2020)."}], "future": [{"id": "home-bf", "status": "emerging", "title": "Wider access to biofeedback", "summary": "Biofeedback works but needs trained therapists; home-based and remote programs could widen access.", "evidence": [{"text": "Biofeedback beat laxatives with lasting benefit to 24 months.", "cite": "Gastroenterology 2006;130(3):657–64", "pmid": "16530506", "doi": "10.1053/j.gastro.2005.11.014"}], "guideline": "ACG 2021 covers defecation disorders; specific statements are not in the abstract.", "open": ["Home or app-based biofeedback trials.", "Which patients need specialist therapy."]}]},
    "sterc": {"intro": "Stercoral colitis has almost no trial evidence. The best available summary is a systematic review of published cases; no society guideline specific to it was found in PubMed.", "themes": [{"id": "case", "label": "Case-based evidence"}], "evolution": [{"title": "What the case literature shows", "studies": ["stirrat-2026"], "text": "Across 58 published patients, CT showed fecaloma with wall thickening in most; perforation occurred in 29% and ischemic colitis in 45% (Stirrat 2026)."}], "future": [{"id": "sterc-evidence", "status": "open", "title": "Building evidence for stercoral colitis", "summary": "Management is based on case reports; prospective data on CT signs and outcomes are needed.", "evidence": [{"text": "Perforation in 29% of published cases.", "cite": "Am J Med Sci 2026;371(3):267–273", "pmid": "41389908", "doi": "10.1016/j.amjms.2025.12.003"}], "guideline": "No specific guideline found in PubMed.", "open": ["CT features that predict perforation.", "When to operate versus disimpact."]}]},
    "div": {"intro": "How diverticulitis care became less aggressive: trials that dropped routine antibiotics and admission for mild disease, myths about nuts and seeds, negative mesalamine trials, and surgery decisions based on quality of life rather than episode counts. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "abx", "label": "Antibiotics & outpatient care"}, {"id": "prev", "label": "Preventing recurrence"}, {"id": "surg", "label": "Surgery"}], "evolution": [{"title": "Do we need antibiotics?", "studies": ["chabok-2012", "vandijk-2018", "moralopez-2021"], "text": "AVOD (2012) and DIABOLO (long-term 2018) found no benefit from antibiotics in uncomplicated diverticulitis. DINAMO (2021) showed outpatient care without antibiotics was safe for mild disease."}, {"title": "Diet and drugs to prevent recurrence", "studies": ["strate-2008", "raskin-2014"], "text": "Nuts and popcorn did not raise diverticulitis risk (Strate 2008). Mesalamine did not prevent recurrence in two phase 3 trials (PREVENT 2014)."}, {"title": "Choosing surgery", "studies": ["schultz-2015", "vandewall-2017"], "text": "Laparoscopic lavage for perforated diverticulitis needed more reoperations than resection (SCANDIV 2015). For recurrent or ongoing symptoms, elective sigmoidectomy improved quality of life (DIRECT 2017)."}], "future": [{"id": "div-prev", "status": "open", "title": "Preventing recurrence", "summary": "Mesalamine failed; lifestyle factors and genetics shape risk. Effective preventive therapy is still lacking.", "evidence": [{"text": "Mesalamine did not prevent recurrence.", "cite": "Gastroenterology 2014;147(4):793–802", "pmid": "25038431", "doi": "10.1053/j.gastro.2014.07.004"}, {"text": "AGA 2021 lists lifestyle measures to reduce recurrence.", "cite": "Gastroenterology 2021;160(3):906–911.e1", "pmid": "33279517", "doi": "10.1053/j.gastro.2020.09.059"}], "guideline": "AGA 2021: lifestyle measures.", "open": ["Trials of diet or microbiome-based prevention.", "Better prediction of complicated disease."]}]},
    "isch": {"intro": "Intestinal ischemia has few randomized trials, so care rests on guidelines and observational data. This page lists the main guidelines and one recent multicentre study comparing endovascular and open treatment.", "themes": [{"id": "ami", "label": "Acute mesenteric ischemia"}], "evolution": [{"title": "Endovascular or open surgery", "studies": ["kase-2025"], "text": "In a multicentre study, mortality was 2.9% when endovascular treatment alone worked, but 41% when it was not enough; surgery itself was not an independent risk (Kase 2025)."}], "future": [{"id": "ami-centres", "status": "emerging", "title": "Intestinal stroke centres", "summary": "Specialized multidisciplinary units aim to diagnose acute mesenteric ischemia earlier, much as stroke units do for the brain.", "evidence": [{"text": "A stroke-centre review notes over half of patients are imaged without AMI being suspected.", "cite": "Br J Radiol 2023;96(1151):20230232", "pmid": "37493183", "doi": "10.1259/bjr.20230232"}], "guideline": "Not directly addressed in guideline abstracts.", "open": ["Biomarkers for early diagnosis.", "Outcomes of centralized care."]}]},
    "obs": {"intro": "Evidence behind managing bowel obstruction and pseudo-obstruction: neostigmine for Ogilvie syndrome, water-soluble contrast in adhesive obstruction, and stents as a bridge to surgery. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "pseudo", "label": "Colonic pseudo-obstruction"}, {"id": "asbo", "label": "Adhesive small-bowel obstruction"}, {"id": "malig", "label": "Malignant obstruction"}], "evolution": [{"title": "A drug for Ogilvie syndrome", "studies": ["ponec-1999"], "text": "IV neostigmine decompressed 10 of 11 patients within minutes vs none with placebo (Ponec 1999)."}, {"title": "Contrast for adhesions", "studies": ["koh-2020"], "text": "Water-soluble contrast shortened hospital stay slightly in adhesive obstruction (Koh 2020)."}, {"title": "Stents before surgery", "studies": ["huang-2014"], "text": "In 7 trials, stenting before surgery for left-sided cancer obstruction lowered permanent stoma rates (Huang 2014)."}], "future": [{"id": "lap-asbo", "status": "entering", "title": "Laparoscopy for adhesive obstruction", "summary": "The Bologna guideline was awaiting results of a randomized trial of laparoscopic vs open surgery.", "evidence": [{"text": "Guideline notes the awaited trial.", "cite": "World J Emerg Surg 2018;13:24", "pmid": "29946347", "doi": "10.1186/s13017-018-0185-2"}], "guideline": "Bologna 2017.", "open": ["Which patients benefit from laparoscopy."]}]},
    "sbt": {"intro": "How the small bowel became reachable: capsule endoscopy to see it and balloon enteroscopy to treat it. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "dx", "label": "Seeing the small bowel"}, {"id": "tx", "label": "Reaching it"}], "evolution": [{"title": "Capsule endoscopy", "studies": ["triester-2005"], "text": "Capsule endoscopy found lesions in 63% vs 28% with push enteroscopy in obscure bleeding (Triester 2005)."}, {"title": "Deep enteroscopy", "studies": ["yamamoto-dbe-2001"], "text": "The double-balloon method allowed endoscopes to reach deep into the small bowel without surgery (Yamamoto 2001)."}], "future": [{"id": "ai-capsule", "status": "emerging", "title": "AI reading of capsule videos", "summary": "Capsule studies produce long videos; computer-aided reading aims to cut reading time and missed lesions.", "evidence": [{"text": "ESGE 2025 updated performance measures for small-bowel endoscopy.", "cite": "Endoscopy 2025;57(4):366–389", "pmid": "39909070", "doi": "10.1055/a-2522-1995"}], "guideline": "ESGE 2025.", "open": ["Validation in routine practice."]}]},
    "crc": {"intro": "Evidence behind colorectal cancer screening: the first stool-test trial, the colonoscopy trial that tempered expectations, and proof that colonoscopist quality matters. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "screen", "label": "Screening trials"}, {"id": "quality", "label": "Colonoscopy quality"}], "evolution": [{"title": "Stool testing saves lives", "studies": ["mandel-1993"], "text": "Annual fecal occult blood testing lowered 13-year colorectal cancer mortality from 8.83 to 5.88 per 1000 (Minnesota 1993)."}, {"title": "Who performs the colonoscopy matters", "studies": ["kaminski-2010"], "text": "Endoscopists with adenoma detection rates under 20% had about 10-fold higher interval-cancer risk (Kaminski 2010)."}, {"title": "Testing colonoscopy in a trial", "studies": ["bretthauer-2022"], "text": "Being invited to colonoscopy reduced 10-year cancer risk by 18%, but only 42% took part (NordICC 2022)."}], "future": [{"id": "crc-uptake", "status": "open", "title": "Getting more people screened", "summary": "NordICC showed that colonoscopy only helps those who attend. Organized programmes, stool tests and blood-based tests aim to raise uptake.", "evidence": [{"text": "Only 42% of those invited had colonoscopy.", "cite": "N Engl J Med 2022;387(17):1547–1556", "pmid": "36214590", "doi": "10.1056/NEJMoa2208375"}], "guideline": "USPSTF 2021.", "open": ["Long-term NordICC mortality results.", "Role of blood-based screening tests."]}]},
    "polyp": {"intro": "Evidence behind polyp removal: proof that polypectomy prevents cancer deaths, and trials that made cold snaring and clip closure standard. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "prevent", "label": "Polypectomy prevents cancer"}, {"id": "tech", "label": "Resection technique"}], "evolution": [{"title": "Removing adenomas saves lives", "studies": ["zauber-2012"], "text": "After adenoma removal, colorectal cancer deaths were 53% lower than expected (National Polyp Study 2012)."}, {"title": "Safer removal", "studies": ["chang-2023", "pohl-2019"], "text": "Cold snaring cut delayed bleeding for small polyps (0.4% vs 1.5%; 2023). Clip closure after large proximal polyp removal cut bleeding from 9.6% to 3.3% (Pohl 2019)."}], "future": [{"id": "cold-large", "status": "emerging", "title": "Cold resection for larger polyps", "summary": "Cold techniques are already recommended for serrated lesions of all sizes; their role in large adenomas is being studied.", "evidence": [{"text": "ESGE 2024 recommends cold snare or cold EMR for serrated lesions of all sizes without dysplasia.", "cite": "Endoscopy 2024;56(7):516–545", "pmid": "38670139", "doi": "10.1055/a-2304-3219"}], "guideline": "ESGE 2024.", "open": ["Recurrence after cold EMR of large adenomas."]}]},
    "hered": {"intro": "Evidence behind hereditary colorectal cancer care: frequent colonoscopy in Lynch syndrome families and aspirin for cancer prevention. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "lynch", "label": "Lynch syndrome"}], "evolution": [{"title": "Surveillance works", "studies": ["jarvinen-2000"], "text": "Colonoscopy every 3 years in Lynch families cut colorectal cancer by 62% and prevented cancer deaths (Järvinen 2000)."}, {"title": "Aspirin prevention", "studies": ["burn-2020"], "text": "Aspirin lowered colorectal cancer risk in Lynch syndrome (HR 0.65) over 10 years (CAPP2 2020)."}], "future": [{"id": "lynch-aspirin", "status": "open", "title": "Aspirin dose in Lynch syndrome", "summary": "CAPP2 used 600 mg daily; whether lower doses work as well is being tested.", "evidence": [{"text": "Aspirin 600 mg reduced CRC (HR 0.65).", "cite": "Lancet 2020;395(10240):1855–1863", "pmid": "32534647", "doi": "10.1016/S0140-6736(20)30366-4"}], "guideline": "Not covered in guideline abstracts.", "open": ["Lowest effective dose.", "Who benefits most."]}]},
    "rad": {"intro": "Radiation bowel injury has few trials. The most rigorous, a sham-controlled trial of hyperbaric oxygen, was negative. No gastroenterology society guideline specific to radiation proctitis was found in PubMed for this page.", "themes": [{"id": "tx", "label": "Treatment"}], "evolution": [{"title": "A negative sham-controlled trial", "studies": ["glover-2016"], "text": "Hyperbaric oxygen did not improve bowel symptoms or rectal bleeding at 12 months compared with sham (HOT2 2016)."}], "future": [{"id": "rad-evidence", "status": "open", "title": "Better trials for radiation proctitis", "summary": "Endoscopic therapies such as argon plasma coagulation are widely used, but controlled trials are scarce.", "evidence": [{"text": "Hyperbaric oxygen failed in a sham-controlled trial.", "cite": "Lancet Oncol 2016;17(2):224–233", "pmid": "26703894", "doi": "10.1016/S1470-2045(15)00461-1"}], "guideline": "No specific guideline found in PubMed.", "open": ["Comparative trials of endoscopic therapies."]}]},
    "anor": {"intro": "Evidence behind common anorectal procedures: large UK trials comparing hemorrhoid operations, and meta-analyses of sphincterotomy vs botulinum toxin for fissure. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "hem", "label": "Hemorrhoids"}, {"id": "fis", "label": "Anal fissure"}], "evolution": [{"title": "Hemorrhoid operations compared", "studies": ["brown-2016", "watson-2016"], "text": "Rubber band ligation needed more repeat procedures than artery ligation (HubBLe 2016). Excisional surgery gave better quality of life over 2 years than stapled hemorrhoidopexy (eTHoS 2016)."}, {"title": "Fissure: surgery vs toxin", "studies": ["bonyad-2024"], "text": "Lateral internal sphincterotomy healed more chronic fissures than botulinum toxin across 18 trials (2024)."}], "future": [{"id": "anor-pro", "status": "open", "title": "Patient-centred outcomes in anorectal surgery", "summary": "Trials increasingly use quality of life and repeat-procedure rates rather than surgeon-assessed outcomes.", "evidence": [{"text": "eTHoS used quality of life as its primary outcome.", "cite": "Lancet 2016;388(10058):2375–2385", "pmid": "27726951", "doi": "10.1016/S0140-6736(16)31803-7"}], "guideline": "ACG 2021 benign anorectal guideline (see pelvic floor).", "open": ["Long-term continence after sphincterotomy."]}]},
    "masld": {"intro": "How MASLD care moved from weight-loss advice alone to the first approved liver-directed drugs. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "life", "label": "Lifestyle"}, {"id": "drug", "label": "Drug therapy"}], "evolution": [{"title": "Weight loss works", "studies": ["vilargomez-2015"], "text": "Losing at least 5% of body weight resolved steatohepatitis in 58% of patients who achieved it (Vilar-Gomez 2015)."}, {"title": "The first MASH drugs", "studies": ["harrison-2024", "sanyal-2025"], "text": "Resmetirom improved steatohepatitis and fibrosis (MAESTRO-NASH 2024); semaglutide did too in a phase 3 trial (ESSENCE 2025)."}], "future": [{"id": "masld-outcomes", "status": "entering", "title": "From histology to outcomes", "summary": "Resmetirom and semaglutide were approved on biopsy end points; outcome results will show whether they prevent cirrhosis and death.", "evidence": [{"text": "Resmetirom improved fibrosis at 52 weeks.", "cite": "N Engl J Med 2024;390(6):497–509", "pmid": "38324483", "doi": "10.1056/NEJMoa2309000"}, {"text": "Semaglutide improved MASH at 72 weeks.", "cite": "N Engl J Med 2025;392(21):2089–2099", "pmid": "40305708", "doi": "10.1056/NEJMoa2413258"}], "guideline": "EASL-EASD-EASO 2024.", "open": ["Combination therapy.", "Treatment in cirrhosis."]}]},
    "ah": {"intro": "Evidence behind treating severe alcohol-associated hepatitis: the largest steroid trial and the study that opened early transplantation. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "med", "label": "Medical therapy"}, {"id": "lt", "label": "Transplantation"}], "evolution": [{"title": "Steroids, but no pentoxifylline", "studies": ["thursz-2015"], "text": "Prednisolone gave a borderline 28-day benefit and pentoxifylline none (STOPAH 2015)."}, {"title": "Early transplant", "studies": ["mathurin-2011"], "text": "Selected non-responders who received early transplant had 77% vs 23% 6-month survival (Mathurin 2011)."}], "future": [{"id": "ah-new", "status": "open", "title": "Beyond steroids", "summary": "Steroids help only in the short term; new targets and earlier treatment of alcohol use disorder are being studied.", "evidence": [{"text": "No mortality benefit beyond 28 days in STOPAH.", "cite": "N Engl J Med 2015;372(17):1619–28", "pmid": "25901427", "doi": "10.1056/NEJMoa1412278"}], "guideline": "ACG 2024.", "open": ["Therapies that improve 90-day survival."]}]},
    "autoliv": {"intro": "Evidence behind treating autoimmune hepatitis and primary biliary cholangitis: budesonide as a gentler steroid and the new second-line PBC drugs. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "aih", "label": "Autoimmune hepatitis"}, {"id": "pbc", "label": "Primary biliary cholangitis"}], "evolution": [{"title": "A gentler steroid for AIH", "studies": ["manns-2010"], "text": "Budesonide with azathioprine achieved remission without steroid side effects in 47% vs 18% with prednisone (Manns 2010)."}, {"title": "Second-line PBC therapy", "studies": ["nevens-2016", "kowdley-2024", "hirschfield-2024"], "text": "Obeticholic acid (POISE 2016), then the PPAR agonists elafibranor and seladelpar (2024), improved biochemical response when ursodiol was not enough."}], "future": [{"id": "pbc-outcomes", "status": "entering", "title": "Do new PBC drugs change outcomes?", "summary": "Second-line PBC drugs were approved on biochemical response; confirmatory outcome trials will test effects on transplant and death.", "evidence": [{"text": "Elafibranor response 51% vs 4%.", "cite": "N Engl J Med 2024;390(9):795–805", "pmid": "37962077", "doi": "10.1056/NEJMoa2306185"}, {"text": "Seladelpar response 62% vs 20%.", "cite": "N Engl J Med 2024;390(9):783–794", "pmid": "38381664", "doi": "10.1056/NEJMoa2312100"}], "guideline": "No PBC guideline abstract with these drugs found in PubMed for this page.", "open": ["Outcome benefit.", "Head-to-head comparisons."]}]},
    "psc": {"intro": "PSC still has no proven disease-modifying drug. The key trial showed high-dose ursodiol can harm; a later trial found bezafibrate eases itch. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "tx", "label": "Treatment"}], "evolution": [{"title": "High-dose ursodiol harms", "studies": ["lindor-2009"], "text": "Ursodiol 28–30 mg/kg/day raised the risk of serious outcomes 2.3-fold (Lindor 2009)."}, {"title": "Treating the itch", "studies": ["devries-2021"], "text": "Bezafibrate halved severe itch in 45% vs 11% (FITCH 2021)."}], "future": [{"id": "psc-drugs", "status": "open", "title": "A disease-modifying drug for PSC", "summary": "No therapy has been shown to change PSC outcomes; trials target bile acids, fibrosis and the gut–liver axis.", "evidence": [{"text": "High-dose ursodiol harmed.", "cite": "Hepatology 2009;50(3):808–14", "pmid": "19585548", "doi": "10.1002/hep.23082"}], "guideline": "EASL 2022; AASLD 2023.", "open": ["Valid surrogate end points."]}]},
    "alf": {"intro": "Evidence behind acute liver failure care: the criteria that still guide transplant referral, and N-acetylcysteine beyond paracetamol poisoning. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "prog", "label": "Prognosis"}, {"id": "tx", "label": "Treatment"}], "evolution": [{"title": "King's College criteria", "studies": ["ogrady-1989"], "text": "Arterial pH, prothrombin time and creatinine predicted death in paracetamol-induced failure (O'Grady 1989)."}, {"title": "NAC beyond paracetamol", "studies": ["lee-2009"], "text": "IV N-acetylcysteine improved transplant-free survival in early-coma non-paracetamol failure (Lee 2009)."}], "future": [{"id": "alf-support", "status": "open", "title": "Supporting the liver while it recovers", "summary": "Plasma exchange and extracorporeal support aim to bridge patients to recovery or transplant.", "evidence": [{"text": "King's criteria remain central to selection.", "cite": "Gastroenterology 1989;97(2):439–45", "pmid": "2490426", "doi": "10.1016/0016-5085(89)90081-4"}], "guideline": "EASL 2017.", "open": ["Better prognostic models."]}]},
    "vhep": {"intro": "How hepatitis B and C care changed: viral load as a cancer risk, fibrosis regression on tenofovir, and near-universal cure of hepatitis C. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "hbv", "label": "Hepatitis B"}, {"id": "hcv", "label": "Hepatitis C"}], "evolution": [{"title": "Viral load drives cancer", "studies": ["chen-2006"], "text": "HCC risk rose with HBV DNA, from 1.3% to 14.9% cumulative incidence (REVEAL 2006)."}, {"title": "Suppression reverses fibrosis", "studies": ["marcellin-2013"], "text": "74% of patients with cirrhosis no longer had it after 5 years of tenofovir (2013)."}, {"title": "Cure for hepatitis C", "studies": ["afdhal-2014", "feld-2015"], "text": "All-oral regimens cured about 99% of patients (ION-1 2014; ASTRAL-1 2015)."}], "future": [{"id": "hbv-cure", "status": "emerging", "title": "Functional cure for hepatitis B", "summary": "Nucleos(t)ides suppress but rarely clear HBV; new agents aim for HBsAg loss.", "evidence": [{"text": "Long-term suppression reverses fibrosis.", "cite": "Lancet 2013;381(9865):468–75", "pmid": "23234725", "doi": "10.1016/S0140-6736(12)61425-1"}], "guideline": "AASLD 2018.", "open": ["Finite therapy."]}]},
    "ohep": {"intro": "Evidence for the less common viral hepatitides: the first approved hepatitis D drug and ribavirin for chronic hepatitis E. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "hdv", "label": "Hepatitis D"}, {"id": "hev", "label": "Hepatitis E"}], "evolution": [{"title": "Treating hepatitis D", "studies": ["wedemeyer-2023"], "text": "Bulevirtide gave combined response in 45–48% vs 2% (MYR301 2023)."}, {"title": "Clearing chronic hepatitis E", "studies": ["kamar-2014"], "text": "Ribavirin cleared HEV in 78% of transplant recipients (Kamar 2014)."}], "future": [{"id": "hdv-next", "status": "emerging", "title": "Finite therapy for hepatitis D", "summary": "Bulevirtide suppresses HDV; combinations aim for lasting control.", "evidence": [{"text": "HDV RNA undetectable in 12–20% at 48 weeks.", "cite": "N Engl J Med 2023;389(1):22–32", "pmid": "37345876", "doi": "10.1056/NEJMoa2213429"}], "guideline": "Not in guideline abstracts.", "open": ["Optimal duration."]}]},
    "dili": {"intro": "Evidence on drug-induced liver injury comes mostly from registries. The US DILIN network defined outcomes; the ACG guideline sets out diagnosis and referral. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "reg", "label": "Registry evidence"}], "evolution": [{"title": "What happens after DILI", "studies": ["chalasani-2015"], "text": "10% died or needed transplant and 17% developed chronic injury (DILIN 2015)."}], "future": [{"id": "dili-biomarkers", "status": "open", "title": "Biomarkers for DILI", "summary": "Diagnosis still relies on exclusion; biomarkers and genetic markers aim to make it faster.", "evidence": [{"text": "Mortality 10% in DILIN.", "cite": "Gastroenterology 2015;148(7):1340–52.e7", "pmid": "25754159", "doi": "10.1053/j.gastro.2015.03.006"}], "guideline": "ACG 2021.", "open": ["Validated causality biomarkers."]}]},
    "lft": {"intro": "Evidence on what counts as an abnormal liver test: the study that lowered the healthy ALT range, and the ACG guideline built on it. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "alt", "label": "Normal ranges"}], "evolution": [{"title": "Lowering the normal ALT", "studies": ["prati-2002"], "text": "Healthy upper limits of 30 U/L (men) and 19 U/L (women) caught more HCV viremia (Prati 2002)."}], "future": [{"id": "lft-ranges", "status": "debate", "title": "Who sets the normal range?", "summary": "Many laboratories still use older, higher ALT limits.", "evidence": [{"text": "Lower limits improved sensitivity.", "cite": "Ann Intern Med 2002;137(1):1–10", "pmid": "12093239", "doi": "10.7326/0003-4819-137-1-200207020-00006"}], "guideline": "ACG 2017.", "open": ["Harmonized laboratory limits."]}]},
    "hemo": {"intro": "Evidence on how often the HFE C282Y genotype causes disease, and the EASL guideline for diagnosing and treating haemochromatosis. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "pen", "label": "Penetrance"}], "evolution": [{"title": "Genotype is not destiny", "studies": ["allen-2008"], "text": "Iron-overload disease occurred in 28% of male but 1% of female C282Y homozygotes (Allen 2008)."}], "future": [{"id": "hemo-hepcidin", "status": "emerging", "title": "Beyond phlebotomy", "summary": "Hepcidin-targeted drugs may one day replace or reduce phlebotomy.", "evidence": [{"text": "Penetrance varies widely by sex.", "cite": "N Engl J Med 2008;358(3):221–30", "pmid": "18199861", "doi": "10.1056/NEJMoa073286"}], "guideline": "EASL 2022.", "open": ["Hepcidin mimetic trials."]}]},
    "hcc": {"intro": "How HCC treatment advanced: the Milan criteria for transplant, the first effective systemic drug, and immunotherapy that replaced it. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "lt", "label": "Transplantation"}, {"id": "sys", "label": "Systemic therapy"}], "evolution": [{"title": "Milan criteria", "studies": ["mazzaferro-1996"], "text": "Transplant for small HCC gave 75% 4-year survival, 85% within the criteria (Mazzaferro 1996)."}, {"title": "Systemic therapy", "studies": ["llovet-2008", "finn-2020"], "text": "Sorafenib extended survival by about 3 months (SHARP 2008); atezolizumab-bevacizumab then beat sorafenib (IMbrave150 2020)."}], "future": [{"id": "hcc-earlier", "status": "entering", "title": "Immunotherapy in earlier-stage HCC", "summary": "Immunotherapy is moving into intermediate-stage disease, after resection or ablation, and as a bridge to transplant.", "evidence": [{"text": "Atezolizumab-bevacizumab improved survival in advanced HCC.", "cite": "N Engl J Med 2020;382(20):1894–1905", "pmid": "32402160", "doi": "10.1056/NEJMoa1915745"}], "guideline": "AASLD 2023.", "open": ["Immunotherapy before transplant."]}]},
    "pliv": {"intro": "Evidence behind liver disease in pregnancy: bile acid thresholds for stillbirth risk in cholestasis of pregnancy, a negative ursodiol trial, and tenofovir to prevent hepatitis B transmission. Studies are flagged as practice-changing only when a current guideline recommendation that matches the finding could be verified from PubMed.", "themes": [{"id": "icp", "label": "Cholestasis of pregnancy"}, {"id": "hbv", "label": "Hepatitis B"}], "evolution": [{"title": "Bile acids predict stillbirth", "studies": ["ovadia-2019"], "text": "Stillbirth risk rose sharply only when bile acids reached ≥100 µmol/L (Ovadia 2019)."}, {"title": "Ursodiol questioned", "studies": ["chappell-2019"], "text": "Ursodiol did not reduce adverse perinatal outcomes (PITCHES 2019)."}, {"title": "Stopping HBV transmission", "studies": ["pan-2016"], "text": "Tenofovir in late pregnancy cut transmission from 18% to 5% (Pan 2016)."}], "future": [{"id": "icp-tx", "status": "debate", "title": "Treating cholestasis of pregnancy", "summary": "After PITCHES, the role of ursodiol is debated; delivery timing is guided by bile acids.", "evidence": [{"text": "PITCHES negative.", "cite": "Lancet 2019;394(10201):849–860", "pmid": "31378395", "doi": "10.1016/S0140-6736(19)31270-X"}, {"text": "Risk mostly at ≥100 µmol/L.", "cite": "Lancet 2019;393(10174):899–909", "pmid": "30773280", "doi": "10.1016/S0140-6736(18)31877-4"}], "guideline": "EASL 2023.", "open": ["Who benefits from ursodiol."]}]},
    "lt": {"intro": "How transplant allocation was refined: MELD 3.0 added sex and albumin to correct inequities. Earlier MELD studies are on the cirrhosis page.", "themes": [{"id": "alloc", "label": "Allocation"}], "evolution": [{"title": "MELD 3.0", "studies": ["kim-2021"], "text": "Adding female sex and albumin improved discrimination and reclassified 8.8% of decedents to higher tiers (2021)."}], "future": [{"id": "lt-equity", "status": "open", "title": "Fairer allocation", "summary": "MELD 3.0 narrowed but did not remove gaps; continuous distribution models are being studied.", "evidence": [{"text": "MELD 3.0 reclassified 8.8% of decedents.", "cite": "Gastroenterology 2021;161(6):1887–1895.e4", "pmid": "34481845", "doi": "10.1053/j.gastro.2021.08.050"}], "guideline": "—", "open": ["Continuous distribution."]}]},
    "ltpost": {"intro": "Evidence relevant after liver transplantation: machine perfusion to improve graft quality, and the AASLD-AST guideline on long-term care.", "themes": [{"id": "graft", "label": "Graft preservation"}], "evolution": [{"title": "Machine perfusion", "studies": ["nasralla-2018"], "text": "Normothermic perfusion halved graft injury and organ discard vs cold storage (2018)."}], "future": [{"id": "ltpost-io", "status": "emerging", "title": "Immunosuppression minimization", "summary": "Tolerance and lower-intensity regimens aim to cut kidney injury and cancer risk.", "evidence": [{"text": "Perfusion improved grafts.", "cite": "Nature 2018;557(7703):50–56", "pmid": "29670285", "doi": "10.1038/s41586-018-0047-9"}], "guideline": "AASLD-AST 2013.", "open": ["Who can stop immunosuppression."]}]},
    "lesion": {"intro": "Evidence on incidental liver lesions: the risk that hepatocellular adenoma becomes cancer, and current ACG and EASL guidance.", "themes": [{"id": "hca", "label": "Hepatocellular adenoma"}], "evolution": [{"title": "Size matters", "studies": ["stoot-2010"], "text": "Malignant change occurred in 4.2% of adenomas, rarely below 5 cm (Stoot 2010)."}], "future": [{"id": "hca-subtypes", "status": "emerging", "title": "Molecular subtypes of adenoma", "summary": "Subtyping adenomas may predict cancer and bleeding risk better than size.", "evidence": [{"text": "Risk concentrated in larger adenomas.", "cite": "HPB (Oxford) 2010;12(8):509–22", "pmid": "20887318", "doi": "10.1111/j.1477-2574.2010.00222.x"}], "guideline": "ACG 2024.", "open": ["Subtype-based follow-up."]}]},
    "vasc": {"intro": "Vascular liver disorders have few trials. This page lists defibrotide data for sinusoidal obstruction syndrome and the EASL guideline; portal vein thrombosis has its own page.", "themes": [{"id": "sos", "label": "Sinusoidal obstruction syndrome"}], "evolution": [{"title": "Defibrotide", "studies": ["kernan-2018"], "text": "Day +100 survival was 58.9% in 1000 patients treated with defibrotide after stem cell transplant (2018)."}], "future": [{"id": "vasc-prev", "status": "open", "title": "Preventing SOS", "summary": "Prophylaxis strategies for high-risk transplant patients remain under study.", "evidence": [{"text": "Day +100 survival 58.9%.", "cite": "Br J Haematol 2018;181(6):816–827", "pmid": "29767845", "doi": "10.1111/bjh.15267"}], "guideline": "EASL 2016.", "open": ["Prophylaxis trials."]}]},
    "pvt": {"intro": "Evidence on preventing portal vein thrombosis in cirrhosis: a randomized trial of enoxaparin that also reduced decompensation.", "themes": [{"id": "prev", "label": "Prevention"}], "evolution": [{"title": "Anticoagulation in cirrhosis", "studies": ["villa-2012"], "text": "Enoxaparin prevented portal vein thrombosis and reduced decompensation (Villa 2012)."}], "future": [{"id": "pvt-doac", "status": "entering", "title": "Anticoagulants in cirrhosis", "summary": "Larger trials are testing whether anticoagulation prevents decompensation.", "evidence": [{"text": "Enoxaparin cut decompensation.", "cite": "Gastroenterology 2012;143(5):1253–1260.e4", "pmid": "22819864", "doi": "10.1053/j.gastro.2012.07.018"}], "guideline": "EASL 2016 vascular guideline.", "open": ["DOAC safety in Child-Pugh B."]}]},
    "asc": {"intro": "Evidence for TIPS in refractory ascites. Albumin, SBP and hepatorenal trials are on the cirrhosis page; the AASLD 2021 and EASL 2018 guidelines are linked here.", "themes": [{"id": "tips", "label": "TIPS"}], "evolution": [{"title": "TIPS vs paracentesis", "studies": ["salerno-2007"], "text": "TIPS lowered recurrence of tense ascites (42% vs 89%) and improved transplant-free survival (Salerno 2007)."}], "future": [{"id": "tips-early", "status": "open", "title": "Earlier TIPS", "summary": "Covered stents and earlier placement may improve results.", "evidence": [{"text": "TIPS improved transplant-free survival.", "cite": "Gastroenterology 2007;133(3):825–34", "pmid": "17678653", "doi": "10.1053/j.gastro.2007.06.020"}], "guideline": "AASLD 2021.", "open": ["Who benefits most."]}]},
    "cirsurg": {"intro": "Evidence on predicting surgical risk in cirrhosis: the VOCAL-Penn models and the AGA practice update.", "themes": [{"id": "risk", "label": "Risk prediction"}], "evolution": [{"title": "Better risk scores", "studies": ["mahmud-2021"], "text": "VOCAL-Penn predicted 30-day mortality better than MELD, CTP and Mayo (2021)."}], "future": [{"id": "cirsurg-prehab", "status": "open", "title": "Optimizing patients before surgery", "summary": "TIPS before surgery and prehabilitation are being studied.", "evidence": [{"text": "VOCAL-Penn improves risk prediction.", "cite": "Hepatology 2021;73(1):204–218", "pmid": "32939786", "doi": "10.1002/hep.31558"}], "guideline": "AGA 2019.", "open": ["Preoperative TIPS trials."]}]},
    "livdrug": {"intro": "Prescribing in liver disease has few trials. The best example is a randomized trial showing simvastatin was safe in compensated cirrhosis and linked to lower mortality.", "themes": [{"id": "stat", "label": "Statins"}], "evolution": [{"title": "Statins in cirrhosis", "studies": ["abraldes-2016"], "text": "Simvastatin did not reduce rebleeding but was associated with lower mortality, except in Child-Pugh C (BLEPS 2016)."}], "future": [{"id": "livdrug-statins", "status": "entering", "title": "Statins to prevent decompensation", "summary": "Larger trials test whether statins prevent decompensation.", "evidence": [{"text": "Mortality lower with simvastatin.", "cite": "Gastroenterology 2016;150(5):1160–1170.e3", "pmid": "26774179", "doi": "10.1053/j.gastro.2016.01.004"}], "guideline": "—", "open": ["Safety in Child-Pugh C."]}]},
    "bili": {"intro": "Evidence for treating cholestatic itch. The bezafibrate trial (FITCH) is listed on the PSC page; this page covers the linerixibat trial and links the guidelines that cover cholestasis and pruritus.", "themes": [{"id": "itch", "label": "Pruritus"}], "evolution": [{"title": "IBAT inhibition for PBC itch", "studies": ["hirschfield-2025"], "text": "Linerixibat, an ileal bile acid transporter inhibitor, reduced itch vs placebo in PBC over 24 weeks, with more diarrhoea (GLISTEN 2026)."}], "future": [{"id": "bili-itch", "status": "emerging", "title": "New drugs for cholestatic itch", "summary": "Fibrates and IBAT inhibitors offer new options for cholestatic pruritus.", "evidence": [{"text": "Bezafibrate reduced severe itch in 45% vs 11%.", "cite": "Gastroenterology 2021;160(3):734–743.e6", "pmid": "33031833", "doi": "10.1053/j.gastro.2020.10.001"}, {"text": "Linerixibat reduced itch vs placebo in PBC.", "cite": "Lancet Gastroenterol Hepatol 2026;11(1):22–33", "pmid": "41173016", "doi": "10.1016/S2468-1253(25)00192-X"}], "guideline": "EASL 2022 sclerosing cholangitis guideline.", "open": ["Long-term efficacy."]}]}
  },

  studies: [
    {
      id: "forrest-1974", topic: "gib", theme: "endo", year: 1974,
      title: "Endoscopy in gastrointestinal bleeding",
      acronym: "", short: "Forrest", authors: "Forrest JA, Finlayson ND, Shearman DJ",
      journal: "Lancet", citation: "Lancet 1974;2(7877):394–7",
      pmid: "4136718", doi: "10.1016/s0140-6736(74)91770-x",
      design: "obs", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Can the endoscopic appearance of a bleeding lesion be described in a standard way that relates to the risk of further bleeding?",
      population: "Patients with gastrointestinal bleeding undergoing endoscopy (details not available in the PubMed record).",
      n: "Not stated in the PubMed record", intervention: "Endoscopic description of bleeding stigmata", comparator: "None",
      findings: [
        { text: "This paper is the origin of the Forrest classification of ulcer stigmata (active bleeding, signs of recent bleeding, no stigmata). PubMed has no abstract, so this site does not reproduce numerical results.", endpoint: "other" }
      ],
      significance: "Gave clinicians a shared vocabulary for endoscopic stigmata. Later trials and guidelines use Forrest classes to decide who needs endoscopic therapy.",
      impact: "Forrest classes remain the basis of endoscopic treatment decisions in ACG 2021 and ESGE guidelines (for example, therapy for FIa/FIb and FIIa lesions).",
      limitations: "No abstract in PubMed; study design and sample size were not verified for this site. The classification has been modified since 1974.",
      keywords: "Forrest classification stigmata of recent hemorrhage visible vessel adherent clot endoscopy peptic ulcer",
      related: [{ id: "cook-1992", rel: "Stigmata guide who benefits from endoscopic therapy" }],
      verification: { status: "partial", date: "2026-12-17", source: "PubMed record (citation, PMID, DOI)", note: "Bibliographic details verified. No abstract available, so no numbers are shown." }
    },
    {
      id: "cook-1992", topic: "gib", theme: "endo", year: 1992,
      title: "Endoscopic therapy for acute nonvariceal upper gastrointestinal hemorrhage: a meta-analysis",
      acronym: "", short: "Cook meta-analysis", authors: "Cook DJ, Guyatt GH, Salena BJ, Laine LA",
      journal: "Gastroenterology", citation: "Gastroenterology 1992;102(1):139–48",
      pmid: "1530782", doi: "10.1016/0016-5085(92)91793-4",
      design: "meta", landmark: true, practiceChanging: true,
      pcBasis: "ACG 2021 recommends endoscopic therapy for active spurting/oozing and nonbleeding visible vessels.",
      question: "Does endoscopic hemostatic therapy improve outcomes in acute nonvariceal upper GI bleeding?",
      population: "Randomized trials of endoscopic hemostatic therapy in acute nonvariceal upper GI hemorrhage.",
      n: "30 randomized controlled trials", intervention: "Endoscopic hemostatic therapy", comparator: "No endoscopic therapy",
      findings: [
        { text: "Further bleeding: OR 0.38 (95% CI 0.32–0.45).", endpoint: "primary" },
        { text: "Emergency surgery: OR 0.36 (95% CI 0.28–0.45).", endpoint: "secondary" },
        { text: "Mortality: OR 0.55 (95% CI 0.40–0.76).", endpoint: "secondary" },
        { text: "Benefit was seen in patients with active bleeding or a nonbleeding visible vessel. No reduction was found for flat spots or adherent clots.", endpoint: "other" }
      ],
      significance: "Established that endoscopic hemostasis reduces rebleeding, surgery and death, and that its benefit depends on the stigmata.",
      impact: "Endoscopic therapy for high-risk stigmata became standard care.",
      limitations: "Pooled trials used different techniques and definitions. Pre-dates modern clips, thermal devices and PPI co-therapy.",
      keywords: "endoscopic hemostasis injection thermal coagulation visible vessel rebleeding surgery mortality",
      related: [{ id: "lau-2000", rel: "Adjunctive PPI after endoscopic hemostasis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "rockall-1996", topic: "gib", theme: "risk", year: 1996,
      title: "Risk assessment after acute upper gastrointestinal haemorrhage",
      acronym: "", short: "Rockall score", authors: "Rockall TA, Logan RF, Devlin HB, Northfield TC",
      journal: "Gut", citation: "Gut 1996;38(3):316–21",
      pmid: "8675081", doi: "10.1136/gut.38.3.316",
      design: "cohort", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Which factors independently predict death after acute upper GI hemorrhage, and can they form a simple risk score?",
      population: "Prospective, multicentre, population-based study of acute upper GI hemorrhage.",
      n: "4185 cases (1993, derivation) and 1625 cases (1994, validation)", intervention: "Risk score derived from clinical and endoscopic variables", comparator: "None",
      findings: [
        { text: "Independent predictors of mortality: age, shock, comorbidity, diagnosis, major stigmata of recent hemorrhage and rebleeding.", endpoint: "primary" },
        { text: "The score identified 15% of patients as low risk at presentation and 26% after endoscopy.", endpoint: "secondary" }
      ],
      significance: "One of the first widely used, validated risk scores for upper GI bleeding.",
      impact: "The Rockall score is still reported in studies. For early discharge decisions, guidelines now prefer the pre-endoscopy Glasgow-Blatchford score.",
      limitations: "The full score requires endoscopy. It was designed to predict death, not the need for intervention.",
      keywords: "Rockall score mortality prediction risk stratification",
      related: [{ id: "blatchford-2000", rel: "Pre-endoscopy alternative" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "blatchford-2000", topic: "gib", theme: "risk", year: 2000,
      title: "A risk score to predict need for treatment for upper-gastrointestinal haemorrhage",
      acronym: "GBS", short: "Glasgow-Blatchford", authors: "Blatchford O, Murray WR, Blatchford M",
      journal: "Lancet", citation: "Lancet 2000;356(9238):1318–21",
      pmid: "11073021", doi: "10.1016/S0140-6736(00)02816-6",
      design: "obs", landmark: true, practiceChanging: true,
      pcBasis: "ACG 2021 suggests GBS 0–1 for outpatient management; ESGE 2021 recommends GBS ≤1 (strong, moderate).",
      question: "Can a score based only on clinical and laboratory data at presentation predict which patients need treatment (transfusion, endoscopic therapy or surgery)?",
      population: "Patients with upper GI hemorrhage.",
      n: "1748 (derivation); 197 (validation)", intervention: "Glasgow-Blatchford score", comparator: "None",
      findings: [
        { text: "Area under the ROC curve 0.92 (95% CI 0.88–0.95) for predicting need for treatment.", endpoint: "primary" },
        { text: "Calibration was good (p=0.84).", endpoint: "secondary" }
      ],
      significance: "A score usable before endoscopy, aimed at the need for intervention rather than death.",
      impact: "Became the score guidelines use to select very-low-risk patients for outpatient care.",
      limitations: "The authors noted it needed external validation.",
      keywords: "Glasgow Blatchford score GBS pre-endoscopy risk outpatient management",
      related: [{ id: "stanley-2009", rel: "Validated and tested in practice" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "lau-2000", topic: "gib", theme: "acid", year: 2000,
      title: "Effect of intravenous omeprazole on recurrent bleeding after endoscopic treatment of bleeding peptic ulcers",
      acronym: "", short: "Lau IV omeprazole", authors: "Lau JY, Sung JJ, Lee KK, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2000;343(5):310–6",
      pmid: "10922420", doi: "10.1056/NEJM200008033430501",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2021 recommends high-dose PPI for 72 h after endoscopic hemostasis (strong, high); ACG 2021 recommends high-dose PPI for 3 days.",
      question: "After endoscopic hemostasis of a bleeding peptic ulcer, does high-dose IV omeprazole reduce recurrent bleeding?",
      population: "Patients with bleeding peptic ulcers after successful endoscopic hemostasis (epinephrine injection plus thermocoagulation).",
      n: "240", intervention: "IV omeprazole 80 mg bolus, then 8 mg/h for 72 h", comparator: "Placebo",
      findings: [
        { text: "Recurrent bleeding within 30 days: 6.7% vs 22.5% (hazard ratio 3.9 for placebo, 95% CI 1.7–9.0).", endpoint: "primary" },
        { text: "Surgery: 3 vs 9 patients (P=0.14, not significant).", endpoint: "secondary" },
        { text: "Death within 30 days: 4.2% vs 10% (P=0.13, not significant).", endpoint: "secondary" }
      ],
      significance: "Showed that intensive acid suppression after hemostasis lowers rebleeding.",
      impact: "High-dose PPI for about 3 days after endoscopic therapy became standard.",
      limitations: "Not powered for surgery or mortality; those differences were not significant.",
      keywords: "proton pump inhibitor PPI omeprazole infusion rebleeding peptic ulcer",
      related: [{ id: "lau-2007", rel: "Moved PPI before endoscopy" }, { id: "sachar-2014", rel: "Tested intermittent vs continuous dosing" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "frossard-2002", topic: "gib", theme: "resus", year: 2002,
      title: "Erythromycin intravenous bolus infusion in acute upper gastrointestinal bleeding: a randomized, controlled, double-blind trial",
      acronym: "", short: "Frossard erythromycin", authors: "Frossard JL, Spahr L, Queneau PE, et al.",
      journal: "Gastroenterology", citation: "Gastroenterology 2002;123(1):17–23",
      pmid: "12105828", doi: "10.1053/gast.2002.34230",
      design: "rct", landmark: false, practiceChanging: true,
      pcBasis: "ACG 2021 suggests erythromycin infusion before endoscopy.",
      question: "Does IV erythromycin before endoscopy clear the stomach and improve the endoscopic examination?",
      population: "Patients with acute upper GI bleeding.",
      n: "105 (51 erythromycin, 54 control)", intervention: "Erythromycin 250 mg IV, 20 minutes before endoscopy", comparator: "Placebo (double-blind)",
      findings: [
        { text: "Empty stomach at endoscopy: 82% vs 33% (P<0.001).", endpoint: "primary" },
        { text: "Shorter endoscopy: 13.7 vs 16.4 minutes (P=0.036).", endpoint: "secondary" },
        { text: "Fewer second-look endoscopies: 6 vs 17 (P=0.018).", endpoint: "secondary" },
        { text: "No difference in length of stay or transfusion.", endpoint: "secondary" }
      ],
      significance: "A prokinetic given before endoscopy improves visibility and reduces the need for repeat endoscopy.",
      impact: "Pre-endoscopy erythromycin is now part of guideline care.",
      limitations: "Small trial. Endpoints relate to the procedure rather than survival. A published correction exists.",
      keywords: "erythromycin prokinetic gastric emptying visualization second-look endoscopy",
      related: [],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "A correction to this article is listed in PubMed." }
    },
    {
      id: "lau-2007", topic: "gib", theme: "acid", year: 2007,
      title: "Omeprazole before endoscopy in patients with gastrointestinal bleeding",
      acronym: "", short: "Lau pre-endoscopy PPI", authors: "Lau JY, Leung WK, Wu JC, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2007;356(16):1631–40",
      pmid: "17442905", doi: "10.1056/NEJMoa065703",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does high-dose IV omeprazole started before endoscopy reduce the need for endoscopic therapy?",
      population: "Consecutive patients with upper GI bleeding awaiting endoscopy.",
      n: "638", intervention: "High-dose IV omeprazole infusion before endoscopy", comparator: "Placebo",
      findings: [
        { text: "Need for endoscopic therapy: 19.1% vs 28.4% (P=0.007).", endpoint: "primary" },
        { text: "Fewer actively bleeding ulcers (12/187 vs 28/190) and more clean-based ulcers (120 vs 90).", endpoint: "secondary" },
        { text: "Hospital stay under 3 days: 60.5% vs 49.2%.", endpoint: "secondary" },
        { text: "No difference in transfusion, rebleeding (11 vs 8), surgery or 30-day death (8 vs 7).", endpoint: "secondary" }
      ],
      significance: "Pre-endoscopy PPI downstages lesions but does not change hard clinical outcomes.",
      impact: "Supports optional pre-endoscopy PPI. ESGE 2026 suggests it may be considered but must not delay endoscopy.",
      limitations: "Not powered for rebleeding or mortality.",
      keywords: "pre-endoscopic proton pump inhibitor omeprazole downstaging",
      related: [],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "stanley-2009", topic: "gib", theme: "risk", year: 2009,
      title: "Outpatient management of patients with low-risk upper-gastrointestinal haemorrhage: multicentre validation and prospective evaluation",
      acronym: "", short: "Stanley GBS 0", authors: "Stanley AJ, Ashley D, Dalton HR, et al.",
      journal: "Lancet", citation: "Lancet 2009;373(9657):42–7",
      pmid: "19091393", doi: "10.1016/S0140-6736(08)61769-9",
      design: "cohort", landmark: true, practiceChanging: true,
      pcBasis: "Guidelines (ACG 2021, ESGE 2021, International Consensus 2019) endorse outpatient care for very low GBS.",
      question: "Can patients with a Glasgow-Blatchford score of 0 be safely managed without admission?",
      population: "Patients with upper GI hemorrhage in several hospitals, then prospective use of the score in routine practice.",
      n: "676 (validation)", intervention: "Outpatient management when GBS = 0", comparator: "Rockall scores (admission and full)",
      findings: [
        { text: "AUROC for need for intervention or death: GBS 0.90 (95% CI 0.88–0.93), full Rockall 0.81, admission Rockall 0.70.", endpoint: "primary" },
        { text: "16% of patients had a score of 0.", endpoint: "secondary" },
        { text: "In practice, 123 patients (22%) were low risk; 84 (68% of them) were managed as outpatients without adverse events. Admissions fell from 96% to 71% (p<0.00001).", endpoint: "secondary" }
      ],
      significance: "First prospective evidence that pre-endoscopy scoring can safely keep very-low-risk patients out of hospital.",
      impact: "The basis for outpatient management in later guidelines.",
      limitations: "The GBS 0 group was a minority of patients; later work examined higher thresholds.",
      keywords: "Glasgow Blatchford score outpatient discharge low risk validation",
      related: [{ id: "stanley-2017", rel: "International comparison of scores" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "sung-2010", topic: "gib", theme: "anti", year: 2010,
      title: "Continuation of low-dose aspirin therapy in peptic ulcer bleeding: a randomized trial",
      acronym: "", short: "Sung aspirin", authors: "Sung JJ, Lau JY, Ching JY, et al.",
      journal: "Ann Intern Med", citation: "Ann Intern Med 2010;152(1):1–9",
      pmid: "19949136", doi: "10.7326/0003-4819-152-1-201001050-00179",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2021 recommends not interrupting low-dose aspirin for secondary prevention (strong, moderate); ACG-CAG 2022 suggests against holding cardiac aspirin.",
      question: "In aspirin users with peptic ulcer bleeding, is continuing low-dose aspirin after endoscopic hemostasis noninferior to stopping it?",
      population: "Low-dose aspirin users with peptic ulcer bleeding after endoscopic hemostasis; all received a PPI (pantoprazole).",
      n: "156 (78 aspirin, 78 placebo)", intervention: "Aspirin 80 mg daily", comparator: "Placebo",
      findings: [
        { text: "Recurrent bleeding within 30 days: 10.3% vs 5.4% (difference 4.9 percentage points, 95% CI −3.6 to 13.4).", endpoint: "primary" },
        { text: "All-cause mortality: 1.3% vs 12.9% (difference 11.6 points, 95% CI 3.7–19.5).", endpoint: "secondary" }
      ],
      significance: "Stopping aspirin may cost lives through cardiovascular events, while continuing it may slightly increase rebleeding.",
      impact: "Guidelines now advise against interrupting low-dose aspirin for secondary prevention, or resuming it early.",
      limitations: "Small sample. The mortality difference was a secondary endpoint, so it should be interpreted with caution.",
      keywords: "aspirin antiplatelet continuation secondary prevention cardiovascular peptic ulcer bleeding",
      related: [],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "garciapagan-2010", topic: "gib", theme: "varix", year: 2010,
      title: "Early use of TIPS in patients with cirrhosis and variceal bleeding",
      acronym: "Early TIPS", short: "Early TIPS", authors: "García-Pagán JC, Caca K, Bureau C, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2010;362(25):2370–9",
      pmid: "20573925", doi: "10.1056/NEJMoa0910102",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "In high-risk cirrhosis with acute variceal bleeding, does early TIPS improve outcomes compared with standard therapy?",
      population: "Cirrhosis, Child-Pugh C (10–13 points) or Child-Pugh B with active bleeding at endoscopy, after initial drug and endoscopic therapy.",
      n: "63 (32 early TIPS, 31 standard therapy)", intervention: "PTFE-covered TIPS within 72 h", comparator: "Vasoactive drugs plus endoscopic band ligation",
      findings: [
        { text: "Rebleeding or failure to control bleeding: 1 vs 14 patients (P=0.001); 1-year probability of remaining free of this endpoint 97% vs 50%.", endpoint: "primary" },
        { text: "Deaths: 4 vs 12 (P=0.01); 1-year survival 86% vs 61% (P<0.001).", endpoint: "secondary" }
      ],
      significance: "Defined a high-risk group in whom early (pre-emptive) TIPS reduces treatment failure and improves survival.",
      impact: "Introduced pre-emptive TIPS. This site has not checked the exact guideline wording, so it is not tagged practice-changing here.",
      limitations: "Small trial in a selected high-risk group; results apply to patients who meet those criteria.",
      keywords: "TIPS transjugular intrahepatic portosystemic shunt variceal bleeding cirrhosis Child-Pugh pre-emptive",
      related: [],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "villanueva-2013", topic: "gib", theme: "resus", year: 2013,
      title: "Transfusion strategies for acute upper gastrointestinal bleeding",
      acronym: "", short: "Villanueva transfusion", authors: "Villanueva C, Colomo A, Bosch A, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2013;368(1):11–21",
      pmid: "23281973", doi: "10.1056/NEJMoa1211801",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ACG 2021 suggests a hemoglobin transfusion threshold of 7 g/dL.",
      question: "Is a restrictive red-cell transfusion strategy better than a liberal one in acute upper GI bleeding?",
      population: "Patients with severe acute upper GI bleeding, including patients with cirrhosis.",
      n: "921", intervention: "Restrictive: transfuse when Hb <7 g/dL", comparator: "Liberal: transfuse when Hb <9 g/dL",
      findings: [
        { text: "6-week survival: 95% vs 91% (hazard ratio for death 0.55, 95% CI 0.33–0.92; P=0.02).", endpoint: "primary" },
        { text: "Further bleeding: 10% vs 16%. Adverse events: 40% vs 48%.", endpoint: "secondary" },
        { text: "Cirrhosis, Child-Pugh A/B: HR 0.30 (95% CI 0.11–0.85). Child-Pugh C: HR 1.04 (95% CI 0.45–2.37). Peptic ulcer bleeding: HR 0.70.", endpoint: "other" }
      ],
      significance: "A restrictive threshold improved survival and reduced further bleeding.",
      impact: "Restrictive transfusion became guideline standard for most patients.",
      limitations: "Patients with massive exsanguinating bleeding were excluded. Subgroup results are exploratory. A correction is listed in PubMed.",
      keywords: "transfusion restrictive liberal hemoglobin threshold red cells",
      related: [],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "A correction to this article is listed in PubMed." }
    },
    {
      id: "sachar-2014", topic: "gib", theme: "acid", year: 2014,
      title: "Intermittent vs continuous proton pump inhibitor therapy for high-risk bleeding ulcers: a systematic review and meta-analysis",
      acronym: "", short: "Sachar intermittent PPI", authors: "Sachar H, Vaidya K, Laine L",
      journal: "JAMA Intern Med", citation: "JAMA Intern Med 2014;174(11):1755–62",
      pmid: "25201154", doi: "10.1001/jamainternmed.2014.4056",
      design: "meta", landmark: false, practiceChanging: true,
      pcBasis: "ACG 2021 recommends high-dose PPI given continuously or intermittently for 3 days.",
      question: "After endoscopic therapy, is intermittent PPI dosing noninferior to bolus plus continuous infusion?",
      population: "Randomized trials of patients with high-risk bleeding ulcers after endoscopic therapy.",
      n: "Randomized trials (see article)", intervention: "Intermittent PPI dosing", comparator: "Bolus plus continuous PPI infusion",
      findings: [
        { text: "7-day recurrent bleeding: risk ratio 0.72 (upper bound of 1-sided 95% CI 0.97).", endpoint: "primary" },
        { text: "Absolute risk difference −2.64% (upper bound −0.28%), within the prespecified 3% noninferiority margin.", endpoint: "primary" }
      ],
      significance: "Intermittent dosing is noninferior to continuous infusion.",
      impact: "Lets hospitals avoid continuous infusions; reflected in ACG 2021.",
      limitations: "Trials varied in dose, route and endpoint definitions.",
      keywords: "intermittent proton pump inhibitor continuous infusion noninferiority",
      related: [],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "stanley-2017", topic: "gib", theme: "risk", year: 2017,
      title: "Comparison of risk scoring systems for patients presenting with upper gastrointestinal bleeding: international multicentre prospective study",
      acronym: "", short: "Stanley score comparison", authors: "Stanley AJ, Laine L, Dalton HR, et al.",
      journal: "BMJ", citation: "BMJ 2017;356:i6432",
      pmid: "28053181", doi: "10.1136/bmj.i6432",
      design: "cohort", landmark: true, practiceChanging: true,
      pcBasis: "Supports the GBS ≤1 threshold used by ESGE 2021, International Consensus 2019 and ACG 2021 (GBS 0–1).",
      question: "Which risk score best predicts the need for intervention, death and rebleeding in upper GI bleeding?",
      population: "Consecutive patients with upper GI bleeding at international hospitals.",
      n: "3012", intervention: "Comparison of five scores (GBS, admission and full Rockall, AIMS65, PNED)", comparator: "Each other",
      findings: [
        { text: "Intervention or death: GBS AUROC 0.86; full Rockall 0.70; PNED 0.69; AIMS65 0.68; admission Rockall 0.66.", endpoint: "primary" },
        { text: "GBS ≤1 identified low-risk patients with 98.6% sensitivity and 34.6% specificity.", endpoint: "primary" },
        { text: "Mortality: PNED and AIMS65 performed best (AUROC 0.77).", endpoint: "secondary" },
        { text: "No score predicted rebleeding well.", endpoint: "secondary" },
        { text: "GBS ≥7 for predicting endoscopic treatment: sensitivity 80%, specificity 57%.", endpoint: "secondary" }
      ],
      significance: "Confirmed GBS as the best tool to identify patients who can avoid admission, using a threshold of ≤1.",
      impact: "Underpins the GBS ≤1 threshold for outpatient management.",
      limitations: "Scores performed poorly for rebleeding. The study does not test a management strategy.",
      keywords: "risk score comparison Glasgow Blatchford AIMS65 Rockall PNED",
      related: [{ id: "lau-2020", rel: "GBS used to select high-risk patients" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "haltit-2020", topic: "gib", theme: "resus", year: 2020,
      title: "Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial",
      acronym: "HALT-IT", short: "HALT-IT", authors: "HALT-IT Trial Collaborators",
      journal: "Lancet", citation: "Lancet 2020;395(10241):1927–36",
      pmid: "32563378", doi: "10.1016/S0140-6736(20)30848-5",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does tranexamic acid reduce death from bleeding in acute GI bleeding?",
      population: "Patients with significant upper or lower GI bleeding (international trial).",
      n: "12,009", intervention: "Tranexamic acid 1 g IV loading dose, then 3 g over 24 h", comparator: "Placebo",
      findings: [
        { text: "Death from bleeding within 5 days: 4% vs 4% (RR 0.99, 95% CI 0.82–1.18).", endpoint: "primary" },
        { text: "Venous thromboembolic events: 0.8% vs 0.4% (RR 1.85, 95% CI 1.15–2.98).", endpoint: "secondary" },
        { text: "Arterial thromboembolic events: no significant difference (RR 0.92).", endpoint: "secondary" }
      ],
      significance: "A large, definitive negative trial: high-dose tranexamic acid does not reduce death from GI bleeding and increases venous thromboembolism.",
      impact: "Does not support routine high-dose IV tranexamic acid in acute GI bleeding.",
      limitations: "Tested a high-dose 24-hour IV regimen only; other doses and routes were not studied.",
      keywords: "tranexamic acid TXA antifibrinolytic thromboembolism",
      related: [],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "lau-2020", topic: "gib", theme: "endo", year: 2020,
      title: "Timing of endoscopy for acute upper gastrointestinal bleeding",
      acronym: "", short: "Lau endoscopy timing", authors: "Lau JYW, Yu Y, Tang RSY, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2020;382(14):1299–308",
      pmid: "32242355", doi: "10.1056/NEJMoa1912484",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2021 recommends against urgent (≤12 h) endoscopy (strong, high); ESGE 2026 does not recommend ≤6 h or ≤12 h endoscopy unless the patient stays unstable despite resuscitation.",
      question: "In high-risk patients, does urgent endoscopy (within 6 h) lower mortality compared with early endoscopy (6–24 h)?",
      population: "Patients with acute upper GI bleeding and a high risk of further bleeding or death (GBS ≥12).",
      n: "516", intervention: "Urgent endoscopy within 6 h", comparator: "Early endoscopy at 6–24 h",
      findings: [
        { text: "30-day mortality: 8.9% vs 6.6% (difference 2.3 points, 95% CI −2.3 to 6.9; not significant).", endpoint: "primary" },
        { text: "Further bleeding within 30 days: 10.9% vs 7.8%.", endpoint: "secondary" }
      ],
      significance: "Endoscopy within 6 h did not improve survival, even in high-risk patients.",
      impact: "Supports endoscopy within 24 h after resuscitation rather than a rush to endoscopy.",
      limitations: "Patients were selected by GBS ≥12, so results may not apply to unstable patients who cannot be resuscitated. Not powered to detect small mortality differences.",
      keywords: "endoscopy timing urgent early 6 hours 24 hours Glasgow Blatchford high risk",
      related: [],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "truelove-1955", topic: "ibd", theme: "asuc", year: 1955,
      title: "Cortisone in ulcerative colitis; final report on a therapeutic trial",
      acronym: "", short: "Truelove & Witts", authors: "Truelove SC, Witts LJ",
      journal: "Br Med J", citation: "Br Med J 1955;2(4947):1041–8",
      pmid: "13260656", doi: "10.1136/bmj.2.4947.1041",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does cortisone help patients with ulcerative colitis?",
      population: "Patients with ulcerative colitis (details not available in the PubMed record).",
      n: "Not stated in the PubMed record", intervention: "Cortisone", comparator: "Not stated in the PubMed record",
      findings: [
        { text: "This trial is the origin of the Truelove-Witts criteria for grading ulcerative colitis severity. PubMed has no abstract, so this site does not reproduce numerical results.", endpoint: "other" }
      ],
      significance: "An early therapeutic trial of corticosteroids in ulcerative colitis, remembered for the severity classification still used to define acute severe UC.",
      impact: "Truelove-Witts criteria are still used to identify acute severe ulcerative colitis needing hospital treatment.",
      limitations: "No abstract in PubMed. The title describes a therapeutic trial; randomization, sample size and results were not verified for this site.",
      keywords: "Truelove Witts severity criteria cortisone corticosteroids acute severe ulcerative colitis ASUC",
      related: [{ id: "cysif-2012", rel: "Rescue therapy when IV steroids fail" }],
      verification: { status: "partial", date: "2026-12-17", source: "PubMed record (citation, PMID, DOI)", note: "Bibliographic details verified. No abstract available, so no numbers are shown." }
    },
    {
      id: "targan-1997", topic: "ibd", theme: "tnf", year: 1997,
      title: "A short-term study of chimeric monoclonal antibody cA2 to tumor necrosis factor alpha for Crohn's disease",
      acronym: "", short: "Targan (cA2)", authors: "Targan SR, Hanauer SB, van Deventer SJ, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 1997;337(15):1029–35",
      pmid: "9321530", doi: "10.1056/NEJM199710093371502",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2025 recommends infliximab over no treatment for moderate-to-severe Crohn's disease.",
      question: "Does a single infusion of an anti-TNF antibody (cA2, later infliximab) induce response in moderate-to-severe Crohn's disease?",
      population: "Moderate-to-severe, treatment-resistant Crohn's disease (CDAI 220–400). 12-week, double-blind, multicenter trial.",
      n: "108", intervention: "Single infusion of cA2 5, 10 or 20 mg/kg", comparator: "Placebo",
      findings: [
        { text: "Clinical response at 4 weeks: 81% (22/27) with 5 mg/kg, 50% with 10 mg/kg and 64% with 20 mg/kg vs 17% (4/24) with placebo (P<0.001).", endpoint: "primary" },
        { text: "Clinical remission at 4 weeks: 33% with cA2 vs 4% with placebo (P=0.005).", endpoint: "secondary" },
        { text: "Response at 12 weeks: 41% with cA2 vs 12% with placebo (P=0.008).", endpoint: "secondary" }
      ],
      significance: "First controlled proof that blocking TNF works in Crohn's disease. It started the biologic era in IBD.",
      impact: "Infliximab became the first biologic for IBD. Maintenance dosing was established in ACCENT I.",
      limitations: "Single-infusion, short-term study; small arms. Did not test maintenance therapy.",
      keywords: "infliximab cA2 anti-TNF tumor necrosis factor Crohn's disease biologic induction",
      related: [{ id: "accent1-2002", rel: "Maintenance therapy" }, { id: "act-2005", rel: "Infliximab in ulcerative colitis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "accent1-2002", topic: "ibd", theme: "tnf", year: 2002,
      title: "Maintenance infliximab for Crohn's disease: the ACCENT I randomised trial",
      acronym: "ACCENT I", short: "ACCENT I", authors: "Hanauer SB, Feagan BG, Lichtenstein GR, et al.",
      journal: "Lancet", citation: "Lancet 2002;359(9317):1541–9",
      pmid: "12047962", doi: "10.1016/S0140-6736(02)08512-4",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2025 recommends infliximab over no treatment for moderate-to-severe Crohn's disease.",
      question: "Does scheduled infliximab maintain response and remission in patients with Crohn's disease who respond to a first infusion?",
      population: "Active Crohn's disease; responders to a single 5 mg/kg infliximab infusion were randomized.",
      n: "573 enrolled; 335 (58%) responded at week 2", intervention: "Infliximab 5 or 10 mg/kg every 8 weeks", comparator: "Placebo every 8 weeks",
      findings: [
        { text: "Remission at week 30 among week-2 responders: 39% (5 mg/kg; p=0.003) and 45% (10 mg/kg; p=0.0002) vs 21% (23/110) with placebo. OR for remission 2.7 (95% CI 1.6–4.6).", endpoint: "primary" },
        { text: "Median time to loss of response: 38 weeks (5 mg/kg) and more than 54 weeks (10 mg/kg) vs 19 weeks with placebo.", endpoint: "secondary" }
      ],
      significance: "Showed that scheduled infliximab maintains benefit, making anti-TNF a long-term therapy rather than a one-off rescue.",
      impact: "Scheduled maintenance dosing every 8 weeks became standard.",
      limitations: "Only initial responders (58%) were randomized, so results apply to responders.",
      keywords: "infliximab maintenance ACCENT Crohn's disease anti-TNF remission loss of response",
      related: [{ id: "targan-1997", rel: "Induction study" }, { id: "sonic-2010", rel: "Adding azathioprine" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "act-2005", topic: "ibd", theme: "tnf", year: 2005,
      title: "Infliximab for induction and maintenance therapy for ulcerative colitis",
      acronym: "ACT 1 & 2", short: "ACT 1 & 2", authors: "Rutgeerts P, Sandborn WJ, Feagan BG, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2005;353(23):2462–76",
      pmid: "16339095", doi: "10.1056/NEJMoa050516",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2024 recommends infliximab over no treatment for moderate-to-severe ulcerative colitis.",
      question: "Is infliximab effective for induction and maintenance in moderate-to-severe ulcerative colitis?",
      population: "Moderate-to-severe active ulcerative colitis despite conventional therapy, in two trials.",
      n: "364 in each trial", intervention: "Infliximab 5 or 10 mg/kg", comparator: "Placebo",
      findings: [
        { text: "Clinical response at week 8: ACT 1 69% (5 mg/kg) and 61% (10 mg/kg) vs 37% with placebo; ACT 2 64% and 69% vs 29% (P<0.001 for all).", endpoint: "primary" },
        { text: "ACT 1, clinical response at week 54: 45% and 44% vs 20% with placebo.", endpoint: "secondary" }
      ],
      significance: "Extended anti-TNF therapy from Crohn's disease to ulcerative colitis.",
      impact: "Infliximab became an established option for moderate-to-severe UC.",
      limitations: "Placebo comparator only. A correction to the article was published (N Engl J Med 2006;354(20):2200).",
      keywords: "infliximab ulcerative colitis ACT anti-TNF induction maintenance",
      related: [{ id: "targan-1997", rel: "First infliximab trial (Crohn's)" }, { id: "cysif-2012", rel: "Infliximab as rescue in acute severe UC" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "sonic-2010", topic: "ibd", theme: "pos", year: 2010,
      title: "Infliximab, azathioprine, or combination therapy for Crohn's disease",
      acronym: "SONIC", short: "SONIC", authors: "Colombel JF, Sandborn WJ, Reinisch W, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2010;362(15):1383–95",
      pmid: "20393175", doi: "10.1056/NEJMoa0904492",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2025 suggests infliximab plus a thiopurine over infliximab monotherapy, particularly in thiopurine-naive patients.",
      question: "In Crohn's disease not previously treated with immunosuppressants or biologics, is infliximab plus azathioprine better than either alone?",
      population: "Moderate-to-severe Crohn's disease, naive to immunosuppressants and biologics.",
      n: "508", intervention: "Infliximab plus azathioprine", comparator: "Infliximab alone; azathioprine alone",
      findings: [
        { text: "Corticosteroid-free clinical remission at week 26: 56.8% with combination vs 44.4% with infliximab alone (P=0.02) vs 30.0% with azathioprine alone.", endpoint: "primary" },
        { text: "Mucosal healing at week 26: 43.9% with combination vs 30.1% with infliximab alone (P=0.06) vs 16.5% with azathioprine alone.", endpoint: "secondary" },
        { text: "Serious infections: 3.9% (combination), 4.9% (infliximab), 5.6% (azathioprine).", endpoint: "other" }
      ],
      significance: "Established combination therapy with an immunomodulator as a way to improve anti-TNF outcomes.",
      impact: "Infliximab plus thiopurine became a preferred strategy, especially early in disease.",
      limitations: "26-week primary endpoint; long-term malignancy risk of combination therapy not addressed.",
      keywords: "SONIC combination therapy infliximab azathioprine thiopurine immunomodulator Crohn's disease",
      related: [{ id: "accent1-2002", rel: "Infliximab maintenance" }, { id: "profile-2024", rel: "Combination therapy started at diagnosis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "cysif-2012", topic: "ibd", theme: "asuc", year: 2012,
      title: "Ciclosporin versus infliximab in patients with severe ulcerative colitis refractory to intravenous steroids: a parallel, open-label randomised controlled trial",
      acronym: "CYSIF", short: "CYSIF", authors: "Laharie D, Bourreille A, Branche J, et al.",
      journal: "Lancet", citation: "Lancet 2012;380(9857):1909–15",
      pmid: "23063316", doi: "10.1016/S0140-6736(12)61084-8",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "In acute severe ulcerative colitis refractory to IV steroids, is ciclosporin or infliximab the better rescue therapy?",
      population: "Acute severe ulcerative colitis not responding to IV corticosteroids.",
      n: "115 (58 ciclosporin, 57 infliximab)", intervention: "Ciclosporin", comparator: "Infliximab",
      findings: [
        { text: "Treatment failure: 60% with ciclosporin vs 54% with infliximab (absolute risk difference 6%, 95% CI −7 to 19; p=0.52).", endpoint: "primary" },
        { text: "Severe adverse events: 16% with ciclosporin vs 25% with infliximab.", endpoint: "secondary" }
      ],
      significance: "Showed that the two rescue drugs perform similarly, so the choice can rest on experience, monitoring needs and later maintenance plans.",
      impact: "Both ciclosporin and infliximab remain accepted rescue options in steroid-refractory acute severe UC.",
      limitations: "Open-label; modest sample size.",
      keywords: "acute severe ulcerative colitis ASUC ciclosporin cyclosporine infliximab rescue steroid-refractory colectomy",
      related: [{ id: "truelove-1955", rel: "Defined severe colitis" }, { id: "act-2005", rel: "Infliximab in UC" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "gemini1-2013", topic: "ibd", theme: "mech", year: 2013,
      title: "Vedolizumab as induction and maintenance therapy for ulcerative colitis",
      acronym: "GEMINI 1", short: "GEMINI 1", authors: "Feagan BG, Rutgeerts P, Sands BE, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2013;369(8):699–710",
      pmid: "23964932", doi: "10.1056/NEJMoa1215734",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2024 recommends vedolizumab over no treatment for moderate-to-severe ulcerative colitis.",
      question: "Is gut-selective blockade of lymphocyte trafficking with vedolizumab effective for ulcerative colitis?",
      population: "Active ulcerative colitis.",
      n: "374 (blinded induction cohort) plus 521 (open-label cohort)", intervention: "Vedolizumab 300 mg IV", comparator: "Placebo",
      findings: [
        { text: "Response at week 6: 47.1% vs 25.5% with placebo (difference 21.7 percentage points, 95% CI 11.6–31.7; P<0.001).", endpoint: "primary" },
        { text: "Clinical remission at week 52: 41.8% (every 8 weeks) and 44.8% (every 4 weeks) vs 15.9% after switching to placebo (P<0.001).", endpoint: "primary" },
        { text: "Adverse events were similar with vedolizumab and placebo.", endpoint: "other" }
      ],
      significance: "First gut-selective biologic for UC, offering a mechanism different from TNF blockade.",
      impact: "Vedolizumab became a standard advanced therapy for UC.",
      limitations: "Placebo comparator. Maintenance analysis included only week-6 responders.",
      keywords: "vedolizumab integrin alpha4beta7 gut-selective ulcerative colitis GEMINI",
      related: [{ id: "varsity-2019", rel: "Head-to-head vs adalimumab" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "uniti-2016", topic: "ibd", theme: "mech", year: 2016,
      title: "Ustekinumab as induction and maintenance therapy for Crohn's disease",
      acronym: "UNITI / IM-UNITI", short: "UNITI", authors: "Feagan BG, Sandborn WJ, Gasink C, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2016;375(20):1946–1960",
      pmid: "27959607", doi: "10.1056/NEJMoa1602773",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2025 recommends ustekinumab over no treatment for moderate-to-severe Crohn's disease.",
      question: "Is ustekinumab (anti-IL-12/23) effective for induction and maintenance in Crohn's disease, including after anti-TNF failure?",
      population: "Moderate-to-severe Crohn's disease. UNITI-1: prior TNF antagonist failure. UNITI-2: conventional therapy failure.",
      n: "UNITI-1 741; UNITI-2 628; IM-UNITI 397", intervention: "Ustekinumab IV induction, then subcutaneous maintenance", comparator: "Placebo",
      findings: [
        { text: "Clinical response at week 6, UNITI-1: 34.3% and 33.7% (two doses) vs 21.5% with placebo.", endpoint: "primary" },
        { text: "Clinical response at week 6, UNITI-2: 51.7% and 55.5% vs 28.7% with placebo.", endpoint: "primary" },
        { text: "IM-UNITI remission at week 44: 53.1% (every 8 weeks) and 48.8% (every 12 weeks) vs 35.9% with placebo.", endpoint: "primary" }
      ],
      significance: "Brought IL-12/23 blockade to Crohn's disease, including patients who had failed anti-TNF therapy.",
      impact: "Ustekinumab became a standard advanced therapy for Crohn's disease.",
      limitations: "Placebo comparator; lower response in the TNF-failure population.",
      keywords: "ustekinumab IL-12 IL-23 Crohn's disease UNITI IM-UNITI anti-TNF failure",
      related: [{ id: "seavue-2022", rel: "Head-to-head vs adalimumab" }, { id: "sequence-2024", rel: "Head-to-head vs risankizumab" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "octave-2017", topic: "ibd", theme: "mech", year: 2017,
      title: "Tofacitinib as induction and maintenance therapy for ulcerative colitis",
      acronym: "OCTAVE", short: "OCTAVE", authors: "Sandborn WJ, Su C, Sands BE, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2017;376(18):1723–1736",
      pmid: "28467869", doi: "10.1056/NEJMoa1606910",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2024 recommends tofacitinib over no treatment for moderate-to-severe ulcerative colitis.",
      question: "Is the oral JAK inhibitor tofacitinib effective for induction and maintenance in ulcerative colitis?",
      population: "Moderate-to-severe ulcerative colitis.",
      n: "Induction 1: 598; Induction 2: 541; Sustain: 593", intervention: "Tofacitinib 10 mg twice daily (induction); 5 or 10 mg twice daily (maintenance)", comparator: "Placebo",
      findings: [
        { text: "Remission at week 8: 18.5% vs 8.2% with placebo in OCTAVE Induction 1 (P=0.007) and 16.6% vs 3.6% in Induction 2.", endpoint: "primary" },
        { text: "Remission at week 52 (OCTAVE Sustain): 34.3% (5 mg) and 40.6% (10 mg) vs 11.1% with placebo.", endpoint: "primary" },
        { text: "More infections and herpes zoster with tofacitinib. Nonmelanoma skin cancer 5 vs 1 and cardiovascular events 5 vs 0; lipid levels increased.", endpoint: "other" }
      ],
      significance: "Phase 3 evidence for an oral small-molecule JAK inhibitor in UC, with early signals of the safety issues that now shape JAK inhibitor use.",
      impact: "Opened the class of oral advanced therapies (JAK inhibitors, later S1P modulators) for UC.",
      limitations: "Placebo comparator. A correction to the article was published (PMID 28767341).",
      keywords: "tofacitinib JAK inhibitor small molecule oral ulcerative colitis OCTAVE herpes zoster",
      related: [{ id: "gemini1-2013", rel: "Another non-TNF option in UC" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Correction noted: PMID 28767341, DOI 10.1056/NEJMc1707500." }
    },
    {
      id: "calm-2017", topic: "ibd", theme: "t2t", year: 2017,
      title: "Effect of tight control management on Crohn's disease (CALM): a multicentre, randomised, controlled phase 3 trial",
      acronym: "CALM", short: "CALM", authors: "Colombel JF, Panaccione R, Bossuyt P, et al.",
      journal: "Lancet", citation: "Lancet 2017;390(10114):2779–2789",
      pmid: "29096949", doi: "10.1016/S0140-6736(17)32641-7",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does escalating therapy based on biomarkers (calprotectin, CRP) plus symptoms improve outcomes compared with symptom-based management?",
      population: "Moderate-to-severe active Crohn's disease.",
      n: "244", intervention: "Tight control: escalation guided by fecal calprotectin, CRP and symptoms", comparator: "Clinical management guided by symptoms",
      findings: [
        { text: "Mucosal healing (CDEIS <4, no deep ulcers) at week 48: 46% with tight control vs 30% with clinical management (risk difference 16.1%, 95% CI 3.9–28.3; p=0.010).", endpoint: "primary" }
      ],
      significance: "The first RCT showing that treating to objective inflammatory markers, rather than symptoms alone, improves endoscopic outcomes in Crohn's disease.",
      impact: "Underpins the treat-to-target approach formalized in STRIDE-II.",
      limitations: "Open-label strategy trial; 48-week follow-up. A correction was published (Lancet 2018;390(10114):2768).",
      keywords: "CALM tight control treat to target calprotectin CRP biomarkers mucosal healing Crohn's disease",
      related: [{ id: "stride2-2021", rel: "Consensus treatment targets" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "lirc-2017", topic: "ibd", theme: "surg", year: 2017,
      title: "Laparoscopic ileocaecal resection versus infliximab for terminal ileitis in Crohn's disease: a randomised controlled, open-label, multicentre trial",
      acronym: "LIR!C", short: "LIR!C", authors: "Ponsioen CY, de Groof EJ, Eshuis EJ, et al.",
      journal: "Lancet Gastroenterol Hepatol", citation: "Lancet Gastroenterol Hepatol 2017;2(11):785–792",
      pmid: "28838644", doi: "10.1016/S2468-1253(17)30248-0",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "In limited ileocecal Crohn's disease, is laparoscopic resection a reasonable alternative to infliximab?",
      population: "Ileocecal Crohn's disease not responding to conventional therapy; terminal ileum affected <40 cm, non-stricturing.",
      n: "143 (73 resection, 70 infliximab)", intervention: "Laparoscopic ileocecal resection", comparator: "Infliximab",
      findings: [
        { text: "IBDQ quality-of-life score at 12 months: 178.1 with resection vs 172.0 with infliximab (difference 6.1, 95% CI −4.2 to 16.4; p=0.25).", endpoint: "primary" },
        { text: "Sick leave: 3.4 vs 1.4 days.", endpoint: "secondary" },
        { text: "Over a median of 4 years, 37% of the infliximab group had a resection, and 26% of the resection group received anti-TNF therapy.", endpoint: "other" }
      ],
      significance: "Showed that early surgery is a reasonable alternative to biologics in limited ileocecal disease.",
      impact: "Brought surgery into first-line discussions for selected patients with limited ileal disease.",
      limitations: "Open-label; selected population (limited, non-stricturing ileal disease). A correction was published (Lancet Gastroenterol Hepatol 2017;2(11):e7).",
      keywords: "LIR!C ileocecal resection surgery infliximab terminal ileitis Crohn's disease quality of life",
      related: [{ id: "accent1-2002", rel: "Infliximab maintenance" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "varsity-2019", topic: "ibd", theme: "pos", year: 2019,
      title: "Vedolizumab versus adalimumab for moderate-to-severe ulcerative colitis",
      acronym: "VARSITY", short: "VARSITY", authors: "Sands BE, Peyrin-Biroulet L, Loftus EV Jr, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2019;381(13):1215–1226",
      pmid: "31553834", doi: "10.1056/NEJMoa1905725",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2024 classes vedolizumab as higher efficacy and adalimumab as lower efficacy for patients naive to advanced therapy.",
      question: "In moderate-to-severe UC, is vedolizumab superior to adalimumab?",
      population: "Moderate-to-severe ulcerative colitis.",
      n: "769", intervention: "Vedolizumab", comparator: "Adalimumab",
      findings: [
        { text: "Clinical remission at week 52: 31.3% with vedolizumab vs 22.5% with adalimumab (difference 8.8 percentage points, 95% CI 2.5–15.0; P=0.006).", endpoint: "primary" },
        { text: "Endoscopic improvement: 39.7% vs 27.7%.", endpoint: "secondary" },
        { text: "Corticosteroid-free remission: 12.6% vs 21.8% (vedolizumab not superior).", endpoint: "secondary" }
      ],
      significance: "First head-to-head trial of two biologics in IBD.",
      impact: "Informs drug positioning in UC; reflected in the AGA efficacy tiers.",
      limitations: "Corticosteroid-free remission did not favor vedolizumab. One adalimumab comparator in UC only.",
      keywords: "VARSITY head-to-head vedolizumab adalimumab ulcerative colitis positioning",
      related: [{ id: "gemini1-2013", rel: "Vedolizumab vs placebo" }, { id: "seavue-2022", rel: "Head-to-head in Crohn's disease" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "stride2-2021", topic: "ibd", theme: "t2t", year: 2021,
      title: "STRIDE-II: An Update on the Selecting Therapeutic Targets in Inflammatory Bowel Disease (STRIDE) Initiative of the International Organization for the Study of IBD (IOIBD): Determining Therapeutic Goals for Treat-to-Target strategies in IBD",
      acronym: "STRIDE-II", short: "STRIDE-II", authors: "Turner D, Ricciuto A, Lewis A, et al.",
      journal: "Gastroenterology", citation: "Gastroenterology 2021;160(5):1570–1583",
      pmid: "33359090", doi: "10.1053/j.gastro.2020.12.031",
      design: "consensus", landmark: true, practiceChanging: false, pcBasis: "",
      question: "What treatment targets should guide treat-to-target strategies in IBD?",
      population: "Systematic review (435 of 11,278 manuscripts included) and surveys of IOIBD members; covers adults and children.",
      n: "89 IOIBD members", intervention: "Two surveys and two voting rounds (consensus at ≥75% scoring 7–10)", comparator: "None",
      findings: [
        { text: "13 of 15 recommendations were endorsed.", endpoint: "primary" },
        { text: "Long-term targets: clinical remission and endoscopic healing (confirmed from STRIDE-I), plus absence of disability, restoration of quality of life and, in children, normal growth.", endpoint: "other" },
        { text: "Short-term targets: symptomatic relief and normalization of CRP and calprotectin.", endpoint: "other" },
        { text: "Transmural healing (Crohn's disease) and histologic healing (UC) are not formal targets, but should be assessed as measures of the depth of remission.", endpoint: "other" }
      ],
      significance: "The reference framework for treat-to-target in IBD.",
      impact: "Widely used to set and time treatment goals in practice and trials.",
      limitations: "Consensus, not trial evidence. Some targets rest on limited outcome data.",
      keywords: "STRIDE-II treat to target IOIBD endoscopic healing calprotectin CRP transmural histologic",
      related: [{ id: "calm-2017", rel: "Trial evidence for tight control" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "seavue-2022", topic: "ibd", theme: "pos", year: 2022,
      title: "Ustekinumab versus adalimumab for induction and maintenance therapy in biologic-naive patients with moderately to severely active Crohn's disease: a multicentre, randomised, double-blind, parallel-group, phase 3b trial",
      acronym: "SEAVUE", short: "SEAVUE", authors: "Sands BE, Irving PM, Hoops T, et al.",
      journal: "Lancet", citation: "Lancet 2022;399(10342):2200–2211",
      pmid: "35691323", doi: "10.1016/S0140-6736(22)00688-2",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "In biologic-naive Crohn's disease, is ustekinumab superior to adalimumab?",
      population: "Biologic-naive, moderate-to-severe Crohn's disease.",
      n: "386", intervention: "Ustekinumab", comparator: "Adalimumab",
      findings: [
        { text: "Clinical remission at week 52: 65% (124/191) with ustekinumab vs 61% (119/195) with adalimumab (difference 4%, 95% CI −6 to 14; p=0.42).", endpoint: "primary" },
        { text: "Discontinued treatment before week 52: 15% vs 24%. Serious infections 2% vs 3%.", endpoint: "other" }
      ],
      significance: "Both drugs performed similarly as first advanced therapy, so choice can rest on other factors.",
      impact: "AGA 2025 places both adalimumab and ustekinumab in the higher-efficacy tier for advanced-therapy-naive Crohn's disease.",
      limitations: "Biologic-naive patients only. Both drugs were given as monotherapy without dose modification. Industry-funded.",
      keywords: "SEAVUE head-to-head ustekinumab adalimumab Crohn's disease biologic-naive",
      related: [{ id: "uniti-2016", rel: "Ustekinumab vs placebo" }, { id: "varsity-2019", rel: "Head-to-head in UC" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "profile-2024", topic: "ibd", theme: "t2t", year: 2024,
      title: "A biomarker-stratified comparison of top-down versus accelerated step-up treatment strategies for patients with newly diagnosed Crohn's disease (PROFILE): a multicentre, open-label randomised controlled trial",
      acronym: "PROFILE", short: "PROFILE", authors: "Noor NM, Lee JC, Bond S, et al.",
      journal: "Lancet Gastroenterol Hepatol", citation: "Lancet Gastroenterol Hepatol 2024;9(5):415–427",
      pmid: "38402895", doi: "10.1016/S2468-1253(24)00034-7",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2025 suggests initial advanced therapy over step therapy with corticosteroids and/or immunomodulators.",
      question: "In newly diagnosed Crohn's disease, is top-down infliximab plus immunomodulator better than accelerated step-up, and can a T-cell biomarker select who benefits?",
      population: "Adults with newly diagnosed active Crohn's disease (HBI ≥7, raised CRP and/or calprotectin, endoscopic inflammation); median 12 days from diagnosis.",
      n: "386", intervention: "Top-down: infliximab plus immunomodulator from the start", comparator: "Accelerated step-up (conventional)",
      findings: [
        { text: "No biomarker–treatment interaction (absolute difference 1 percentage point, 95% CI −15 to 15; p=0.944).", endpoint: "primary" },
        { text: "Sustained steroid-free and surgery-free remission to week 48: 79% (149/189) top-down vs 15% (29/190) step-up (difference 64 percentage points, 95% CI 57–72; p<0.0001).", endpoint: "primary" },
        { text: "Fewer adverse events (168 vs 315) and serious adverse events (15 vs 42); abdominal surgery 1 vs 10; serious infections 3 vs 8.", endpoint: "secondary" }
      ],
      significance: "Strong evidence that early combination therapy works better than step-up. The biomarker showed no clinical utility.",
      impact: "The authors conclude top-down treatment should be considered standard of care for newly diagnosed active Crohn's disease.",
      limitations: "Open-label. Remission defined by symptoms and biomarkers, not endoscopy. A correction was published (PMID 40651481).",
      keywords: "PROFILE top-down step-up early combination therapy infliximab immunomodulator newly diagnosed Crohn's disease biomarker",
      related: [{ id: "sonic-2010", rel: "Combination therapy" }, { id: "calm-2017", rel: "Early objective treatment strategy" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Correction noted: PMID 40651481." }
    },
    {
      id: "sequence-2024", topic: "ibd", theme: "pos", year: 2024,
      title: "Risankizumab versus ustekinumab for moderate-to-severe Crohn's disease",
      acronym: "SEQUENCE", short: "SEQUENCE", authors: "Peyrin-Biroulet L, Chapman JC, Colombel JF, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2024;391(3):213–223",
      pmid: "39018531", doi: "10.1056/NEJMoa2314585",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2025 classes risankizumab as higher efficacy and ustekinumab as intermediate efficacy after prior advanced therapy.",
      question: "After anti-TNF failure in Crohn's disease, how does risankizumab (anti-IL-23 p19) compare with ustekinumab?",
      population: "Moderate-to-severe Crohn's disease with inadequate response or intolerance to anti-TNF therapy.",
      n: "520 (255 risankizumab, 265 ustekinumab)", intervention: "Risankizumab", comparator: "Ustekinumab",
      findings: [
        { text: "Clinical remission at week 24 (first 50% of patients): 58.6% vs 39.5% (difference 18.4 percentage points, 95% CI 6.6–30.3), meeting noninferiority.", endpoint: "primary" },
        { text: "Endoscopic remission at week 48: 31.8% vs 16.2% (difference 15.6 percentage points, 95% CI 8.4–22.9; P<0.001), showing superiority.", endpoint: "primary" },
        { text: "Adverse event incidence appeared similar.", endpoint: "other" }
      ],
      significance: "First head-to-head trial between two IL-23 pathway drugs. Selective IL-23 blockade outperformed IL-12/23 blockade on endoscopic remission.",
      impact: "Informs sequencing after anti-TNF failure.",
      limitations: "Open-label (blinded endpoint assessment). Anti-TNF-experienced patients only.",
      keywords: "SEQUENCE risankizumab ustekinumab IL-23 head-to-head anti-TNF failure Crohn's disease",
      related: [{ id: "uniti-2016", rel: "Ustekinumab vs placebo" }, { id: "seavue-2022", rel: "Ustekinumab vs adalimumab" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "pugh-1973", topic: "cirr", theme: "prog", year: 1973,
      title: "Transection of the oesophagus for bleeding oesophageal varices",
      acronym: "", short: "Pugh (Child-Pugh)", authors: "Pugh RN, Murray-Lyon IM, Dawson JL, Pietroni MC, Williams R",
      journal: "Br J Surg", citation: "Br J Surg 1973;60(8):646–9",
      pmid: "4541913", doi: "10.1002/bjs.1800600817",
      design: "obs", landmark: true, practiceChanging: false, pcBasis: "",
      question: "How can liver function be graded to predict outcome in patients undergoing oesophageal transection for bleeding varices?",
      population: "Patients with bleeding oesophageal varices undergoing oesophageal transection (details not available in the PubMed record).",
      n: "Not stated in the PubMed record", intervention: "Oesophageal transection", comparator: "None stated",
      findings: [
        { text: "This paper is the origin of the Child-Pugh (Child-Turcotte-Pugh) classification of liver disease severity. PubMed has no abstract, so this site does not reproduce numerical results.", endpoint: "other" }
      ],
      significance: "Gave clinicians a bedside grade of cirrhosis severity that is still used for prognosis, drug dosing and procedure risk.",
      impact: "Child-Pugh class remains a core prognostic and selection tool, for example in trials and guidance on pre-emptive TIPS.",
      limitations: "No abstract in PubMed; design and sample size not verified for this site. Child-Pugh includes subjective items (ascites, encephalopathy).",
      keywords: "Child-Pugh Child-Turcotte-Pugh classification cirrhosis severity score bilirubin albumin ascites encephalopathy prothrombin",
      related: [{ id: "kamath-2001", rel: "MELD as an objective alternative" }],
      verification: { status: "partial", date: "2026-12-17", source: "PubMed record (citation, PMID, DOI)", note: "Bibliographic details verified. No abstract available, so no numbers are shown." }
    },
    {
      id: "sort-1999", topic: "cirr", theme: "inf", year: 1999,
      title: "Effect of intravenous albumin on renal impairment and mortality in patients with cirrhosis and spontaneous bacterial peritonitis",
      acronym: "", short: "Sort albumin in SBP", authors: "Sort P, Navasa M, Arroyo V, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 1999;341(6):403–9",
      pmid: "10432325", doi: "10.1056/NEJM199908053410603",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does plasma volume expansion with IV albumin prevent renal impairment and death in SBP?",
      population: "Cirrhosis with spontaneous bacterial peritonitis.",
      n: "126 (63 per arm)", intervention: "Cefotaxime plus IV albumin (1.5 g/kg at diagnosis, 1 g/kg on day 3)", comparator: "Cefotaxime alone",
      findings: [
        { text: "Renal impairment: 10% with albumin vs 33% without (P=0.002).", endpoint: "primary" },
        { text: "In-hospital mortality: 10% vs 29% (P=0.01). Three-month mortality: 22% vs 41% (P=0.03).", endpoint: "secondary" },
        { text: "Infection resolved in 98% vs 94% (P=0.36).", endpoint: "other" }
      ],
      significance: "Showed that the danger in SBP is circulatory and renal, not just infectious, and that albumin can prevent it.",
      impact: "Albumin with antibiotics became standard treatment for SBP.",
      limitations: "Open design details not stated in the abstract; single dosing regimen; did not identify which patients benefit most.",
      keywords: "spontaneous bacterial peritonitis SBP albumin cefotaxime renal impairment hepatorenal syndrome mortality",
      related: [{ id: "fernandez-2007", rel: "Preventing SBP" }, { id: "answer-2018", rel: "Long-term albumin" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "kamath-2001", topic: "cirr", theme: "prog", year: 2001,
      title: "A model to predict survival in patients with end-stage liver disease",
      acronym: "MELD", short: "MELD (Kamath)", authors: "Kamath PS, Wiesner RH, Malinchoc M, et al.",
      journal: "Hepatology", citation: "Hepatology 2001;33(2):464–70",
      pmid: "11172350", doi: "10.1053/jhep.2001.22172",
      design: "obs", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does the MELD model, created for TIPS patients, predict mortality across the range of liver disease severity and etiology?",
      population: "Four independent cohorts: hospitalized decompensated patients, ambulatory noncholestatic cirrhosis, primary biliary cirrhosis, and unselected historical cirrhosis patients.",
      n: "4 independent data sets (sizes not given in the abstract)", intervention: "MELD: bilirubin, creatinine, INR and etiology", comparator: "None",
      findings: [
        { text: "C-statistic for 3-month mortality: 0.87 (hospitalized), 0.80 (ambulatory noncholestatic), 0.87 (PBC), 0.78 (historical cohort).", endpoint: "primary" },
        { text: "Adding complications of portal hypertension barely improved prediction (c-statistic gain <0.01 for SBP and variceal bleeding; 0.01–0.03 for ascites).", endpoint: "secondary" }
      ],
      significance: "Established an objective, laboratory-based severity score suitable for organ allocation.",
      impact: "MELD became the basis for liver transplant allocation and is widely used for prognosis.",
      limitations: "Developed in TIPS patients; does not capture sodium, sarcopenia or frailty.",
      keywords: "MELD model for end-stage liver disease bilirubin creatinine INR transplant allocation prognosis c-statistic",
      related: [{ id: "pugh-1973", rel: "Earlier severity score" }, { id: "kim-2008", rel: "Adding sodium (MELD-Na)" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "groszmann-2005", topic: "cirr", theme: "csph", year: 2005,
      title: "Beta-blockers to prevent gastroesophageal varices in patients with cirrhosis",
      acronym: "", short: "Groszmann timolol", authors: "Groszmann RJ, Garcia-Tsao G, Bosch J, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2005;353(21):2254–61",
      pmid: "16306522", doi: "10.1056/NEJMoa044456",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Do nonselective beta-blockers prevent the development of varices in cirrhosis with portal hypertension?",
      population: "Cirrhosis with portal hypertension (HVPG ≥6 mm Hg) and no varices.",
      n: "213 (108 timolol, 105 placebo)", intervention: "Timolol", comparator: "Placebo",
      findings: [
        { text: "Varices or variceal hemorrhage over a median 54.9 months: 39% with timolol vs 40% with placebo (P=0.89).", endpoint: "primary" },
        { text: "No significant differences in ascites, encephalopathy, transplantation or death. Serious adverse events: 18% vs 6% (P=0.006).", endpoint: "secondary" },
        { text: "Varices developed less often with baseline HVPG <10 mm Hg or an HVPG fall of >10% at one year.", endpoint: "other" }
      ],
      significance: "A negative trial that pointed to HVPG ≥10 mm Hg (clinically significant portal hypertension) as the threshold that matters.",
      impact: "Beta-blockers were not adopted to prevent varices in unselected patients; later trials targeted CSPH.",
      limitations: "Unselected population including patients without CSPH; timolol only.",
      keywords: "timolol nonselective beta-blocker pre-primary prophylaxis varices HVPG portal hypertension",
      related: [{ id: "predesci-2019", rel: "Beta-blockers in CSPH" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "damico-2006", topic: "cirr", theme: "prog", year: 2006,
      title: "Natural history and prognostic indicators of survival in cirrhosis: a systematic review of 118 studies",
      acronym: "", short: "D'Amico natural history", authors: "D'Amico G, Garcia-Tsao G, Pagliaro L",
      journal: "J Hepatol", citation: "J Hepatol 2006;44(1):217–31",
      pmid: "16298014", doi: "10.1016/j.jhep.2005.10.013",
      design: "sr", landmark: true, practiceChanging: false, pcBasis: "",
      question: "What is the natural history of cirrhosis, and which factors predict survival?",
      population: "118 published studies of cirrhosis prognosis.",
      n: "118 studies", intervention: "Systematic review", comparator: "None",
      findings: [
        { text: "PubMed has no abstract for this review, so this site does not reproduce its findings.", endpoint: "other" }
      ],
      significance: "A widely cited synthesis of how cirrhosis progresses and which factors predict death.",
      impact: "Frequently cited as the basis for staging cirrhosis by clinical events.",
      limitations: "No abstract in PubMed; findings not verified for this site.",
      keywords: "natural history cirrhosis prognosis survival compensated decompensated stages systematic review",
      related: [{ id: "kamath-2001", rel: "Prognostic scoring" }],
      verification: { status: "partial", date: "2026-12-17", source: "PubMed record (citation, PMID, DOI)", note: "Bibliographic details verified. No abstract available, so no findings are shown." }
    },
    {
      id: "fernandez-2007", topic: "cirr", theme: "inf", year: 2007,
      title: "Primary prophylaxis of spontaneous bacterial peritonitis delays hepatorenal syndrome and improves survival in cirrhosis",
      acronym: "", short: "Fernández norfloxacin", authors: "Fernández J, Navasa M, Planas R, et al.",
      journal: "Gastroenterology", citation: "Gastroenterology 2007;133(3):818–24",
      pmid: "17854593", doi: "10.1053/j.gastro.2007.06.065",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does norfloxacin primary prophylaxis improve survival in high-risk cirrhosis without prior SBP?",
      population: "Cirrhosis with ascitic protein <15 g/L plus advanced liver failure (Child-Pugh ≥9 with bilirubin ≥3 mg/dL) or impaired renal function/hyponatremia.",
      n: "68 (35 norfloxacin, 33 placebo)", intervention: "Norfloxacin", comparator: "Placebo",
      findings: [
        { text: "Survival at 3 months: 94% vs 62% (P=0.003); at 1 year: 60% vs 48% (P=0.05).", endpoint: "primary" },
        { text: "1-year SBP: 7% vs 61% (P<0.001). 1-year hepatorenal syndrome: 28% vs 41% (P=0.02).", endpoint: "secondary" }
      ],
      significance: "Defined a high-risk group in whom antibiotic prophylaxis before a first SBP improves survival.",
      impact: "Its entry criteria became a widely used definition of high risk for primary SBP prophylaxis.",
      limitations: "Small trial; antibiotic resistance not addressed in the abstract.",
      keywords: "norfloxacin primary prophylaxis spontaneous bacterial peritonitis low ascitic protein hepatorenal syndrome survival",
      related: [{ id: "sort-1999", rel: "Treating SBP" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "kim-2008", topic: "cirr", theme: "prog", year: 2008,
      title: "Hyponatremia and mortality among patients on the liver-transplant waiting list",
      acronym: "MELD-Na", short: "MELD-Na (Kim)", authors: "Kim WR, Biggins SW, Kremers WK, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2008;359(10):1018–26",
      pmid: "18768945", doi: "10.1056/NEJMoa0801209",
      design: "cohort", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does adding serum sodium to MELD better predict waiting-list mortality?",
      population: "All adult candidates for primary liver transplantation registered with the US Organ Procurement and Transplantation Network in 2005 (development) and 2006 (validation).",
      n: "6769 registrants in 2005", intervention: "MELD plus serum sodium", comparator: "MELD alone",
      findings: [
        { text: "Both predicted 90-day mortality: HR 1.21 per MELD point and 1.05 per 1 mmol/L fall in sodium (125–140 mmol/L), both P<0.001.", endpoint: "primary" },
        { text: "Sodium mattered more at low MELD scores (significant interaction).", endpoint: "secondary" },
        { text: "In 2006, MELD-Na was considerably higher than MELD alone in 32 of 477 waiting-list deaths (7%).", endpoint: "other" }
      ],
      significance: "Showed that hyponatremia adds independent mortality risk, especially when MELD is low.",
      impact: "Led to sodium being incorporated into MELD for transplant prioritization.",
      limitations: "Registry data; retrospective model development.",
      keywords: "MELD-Na hyponatremia serum sodium waiting list mortality liver transplant allocation",
      related: [{ id: "kamath-2001", rel: "Original MELD" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "sharma-2009", topic: "cirr", theme: "he", year: 2009,
      title: "Secondary prophylaxis of hepatic encephalopathy: an open-label randomized controlled trial of lactulose versus placebo",
      acronym: "", short: "Sharma lactulose", authors: "Sharma BC, Sharma P, Agrawal A, Sarin SK",
      journal: "Gastroenterology", citation: "Gastroenterology 2009;137(3):885–91",
      pmid: "19501587", doi: "10.1053/j.gastro.2009.05.056",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does lactulose prevent recurrence of overt hepatic encephalopathy?",
      population: "Patients with cirrhosis who had recovered from an episode of HE.",
      n: "140 included; 125 analyzed (61 lactulose, 64 placebo)", intervention: "Lactulose", comparator: "Placebo (open-label)",
      findings: [
        { text: "Overt HE recurrence over a median 14 months: 19.6% (12/61) with lactulose vs 46.8% (30/64) without (P=0.001).", endpoint: "primary" },
        { text: "Deaths 5 vs 11 (P=0.18); readmissions for other causes similar.", endpoint: "secondary" },
        { text: "Recurrence was associated with 2 or more abnormal psychometric tests after recovery.", endpoint: "other" }
      ],
      significance: "First RCT evidence for lactulose as secondary prophylaxis after overt HE.",
      impact: "Lactulose became first-line secondary prophylaxis after an episode of overt HE.",
      limitations: "Open-label, single center; not powered for mortality.",
      keywords: "lactulose secondary prophylaxis hepatic encephalopathy recurrence psychometric tests",
      related: [{ id: "bass-2010", rel: "Adding rifaximin" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "bass-2010", topic: "cirr", theme: "he", year: 2010,
      title: "Rifaximin treatment in hepatic encephalopathy",
      acronym: "", short: "Bass rifaximin", authors: "Bass NM, Mullen KD, Sanyal A, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2010;362(12):1071–81",
      pmid: "20335583", doi: "10.1056/NEJMoa0907893",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does rifaximin maintain remission from recurrent hepatic encephalopathy?",
      population: "Patients in remission from recurrent HE due to chronic liver disease.",
      n: "299 (140 rifaximin, 159 placebo)", intervention: "Rifaximin 550 mg twice daily for 6 months", comparator: "Placebo",
      findings: [
        { text: "Breakthrough HE: 22.1% vs 45.9% (HR 0.42, 95% CI 0.28–0.64; P<0.001).", endpoint: "primary" },
        { text: "HE-related hospitalization: 13.6% vs 22.6% (HR 0.50, 95% CI 0.29–0.87; P=0.01).", endpoint: "secondary" },
        { text: "More than 90% of patients also took lactulose. Adverse events were similar.", endpoint: "other" }
      ],
      significance: "Established rifaximin as add-on therapy to prevent recurrent HE.",
      impact: "Rifaximin added to lactulose became standard after recurrent HE.",
      limitations: "6-month follow-up; industry-funded; nearly all patients on lactulose, so rifaximin monotherapy was not tested.",
      keywords: "rifaximin hepatic encephalopathy recurrence breakthrough lactulose hospitalization",
      related: [{ id: "sharma-2009", rel: "Lactulose prophylaxis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "moreau-2013", topic: "cirr", theme: "aclf", year: 2013,
      title: "Acute-on-chronic liver failure is a distinct syndrome that develops in patients with acute decompensation of cirrhosis",
      acronym: "CANONIC", short: "CANONIC (ACLF)", authors: "Moreau R, Jalan R, Gines P, et al.",
      journal: "Gastroenterology", citation: "Gastroenterology 2013;144(7):1426–37",
      pmid: "23474284", doi: "10.1053/j.gastro.2013.02.042",
      design: "cohort", landmark: true, practiceChanging: false, pcBasis: "",
      question: "What are the diagnostic criteria for acute-on-chronic liver failure, and how does it differ from acute decompensation?",
      population: "Hospitalized patients with cirrhosis and acute decompensation at 29 liver units in 8 European countries (2011).",
      n: "1343", intervention: "Prospective observation; organ failure defined by CLIF-SOFA", comparator: "Acute decompensation without ACLF",
      findings: [
        { text: "28-day mortality: 33.9% with ACLF at enrollment, 29.7% in those who developed ACLF, 1.9% without ACLF.", endpoint: "primary" },
        { text: "ACLF patients were younger, more often alcohol-related, had more bacterial infections and higher leukocyte counts and CRP (P<0.001).", endpoint: "secondary" },
        { text: "ACLF was more severe in patients without a prior history of acute decompensation.", endpoint: "other" }
      ],
      significance: "Gave ACLF its first evidence-based definition and grading.",
      impact: "The EASL-CLIF definition underpins the 2023 EASL ACLF guidelines and later harmonization efforts.",
      limitations: "European cohort; definitions differ from other regions (later harmonized by a 2026 global consensus).",
      keywords: "ACLF acute-on-chronic liver failure CANONIC CLIF-SOFA organ failure acute decompensation systemic inflammation",
      related: [{ id: "confirm-2021", rel: "Treating kidney failure (HRS)" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "answer-2018", topic: "cirr", theme: "inf", year: 2018,
      title: "Long-term albumin administration in decompensated cirrhosis (ANSWER): an open-label randomised trial",
      acronym: "ANSWER", short: "ANSWER", authors: "Caraceni P, Riggio O, Angeli P, et al.",
      journal: "Lancet", citation: "Lancet 2018;391(10138):2417–2429",
      pmid: "29861076", doi: "10.1016/S0140-6736(18)30840-7",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does long-term weekly albumin improve survival in decompensated cirrhosis with ascites?",
      population: "Cirrhosis with uncomplicated ascites on spironolactone ≥200 mg/day and furosemide ≥25 mg/day, at 33 Italian hospitals.",
      n: "440 randomized; 431 analyzed", intervention: "Standard care plus albumin 40 g twice weekly for 2 weeks, then 40 g weekly, up to 18 months", comparator: "Standard medical treatment",
      findings: [
        { text: "18-month survival: 77% with albumin vs 66% (p=0.028); HR 0.62 (95% CI 0.40–0.95).", endpoint: "primary" },
        { text: "Grade 3–4 non-liver adverse events: 22% in both groups.", endpoint: "other" }
      ],
      significance: "First large trial suggesting long-term albumin may modify the course of decompensated cirrhosis.",
      impact: "Started the debate on long-term albumin as disease-modifying therapy.",
      limitations: "Open-label, pragmatic, Italian centers only. A correction was published (PMID 30102172).",
      keywords: "ANSWER long-term albumin decompensated cirrhosis ascites survival disease-modifying",
      related: [{ id: "attire-2021", rel: "Albumin in hospitalized patients" }, { id: "sort-1999", rel: "Albumin in SBP" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Correction noted: PMID 30102172." }
    },
    {
      id: "predesci-2019", topic: "cirr", theme: "csph", year: 2019,
      title: "β blockers to prevent decompensation of cirrhosis in patients with clinically significant portal hypertension (PREDESCI): a randomised, double-blind, placebo-controlled, multicentre trial",
      acronym: "PREDESCI", short: "PREDESCI", authors: "Villanueva C, Albillos A, Genescà J, et al.",
      journal: "Lancet", citation: "Lancet 2019;393(10181):1597–1608",
      pmid: "30910320", doi: "10.1016/S0140-6736(18)31875-0",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Do beta-blockers prevent decompensation or death in compensated cirrhosis with clinically significant portal hypertension?",
      population: "Compensated cirrhosis with CSPH (HVPG ≥10 mm Hg) without high-risk varices, at 8 Spanish hospitals.",
      n: "201 (100 beta-blocker: 67 propranolol, 33 carvedilol; 101 placebo)", intervention: "Propranolol (acute HVPG responders) or carvedilol (non-responders)", comparator: "Placebo",
      findings: [
        { text: "Decompensation (ascites, bleeding or overt HE) or death: 16% vs 27% (HR 0.51, 95% CI 0.26–0.97; p=0.041).", endpoint: "primary" },
        { text: "The difference was driven by less ascites (HR 0.44, 95% CI 0.20–0.97).", endpoint: "secondary" },
        { text: "Adverse events were similar overall.", endpoint: "other" }
      ],
      significance: "Shifted the goal of beta-blockers in compensated cirrhosis from preventing bleeding to preventing decompensation.",
      impact: "Underpins Baveno VII/VIII consensus on treating CSPH (recommendation text not reproduced here).",
      limitations: "Required HVPG measurement; modest sample size. A correction was published (PMID 31232370).",
      keywords: "PREDESCI beta-blockers propranolol carvedilol clinically significant portal hypertension CSPH HVPG decompensation ascites",
      related: [{ id: "groszmann-2005", rel: "Earlier negative trial" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Correction noted: PMID 31232370." }
    },
    {
      id: "attire-2021", topic: "cirr", theme: "inf", year: 2021,
      title: "A randomized trial of albumin infusions in hospitalized patients with cirrhosis",
      acronym: "ATTIRE", short: "ATTIRE", authors: "China L, Freemantle N, Forrest E, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2021;384(9):808–817",
      pmid: "33657293", doi: "10.1056/NEJMoa2022166",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "In hospitalized decompensated cirrhosis, does targeting serum albumin ≥30 g/L reduce infection, kidney dysfunction or death?",
      population: "Hospitalized decompensated cirrhosis with serum albumin <30 g/L (UK; alcohol was the cause in most).",
      n: "777", intervention: "Targeted 20% albumin for up to 14 days or discharge (median 200 g)", comparator: "Standard care (median 20 g)",
      findings: [
        { text: "New infection, kidney dysfunction or death (days 3–15): 29.7% vs 30.2% (adjusted OR 0.98, 95% CI 0.71–1.33; P=0.87).", endpoint: "primary" },
        { text: "More severe or life-threatening serious adverse events with albumin.", endpoint: "other" }
      ],
      significance: "A large negative trial: raising albumin levels in hospitalized patients did not help and caused harm.",
      impact: "Argues against routine targeted albumin infusions in hospitalized patients.",
      limitations: "Open-label; short treatment window; mostly alcohol-related cirrhosis; compared with UK standard care.",
      keywords: "ATTIRE albumin infusion hospitalized decompensated cirrhosis infection kidney dysfunction pulmonary edema",
      related: [{ id: "answer-2018", rel: "Long-term outpatient albumin" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "confirm-2021", topic: "cirr", theme: "aclf", year: 2021,
      title: "Terlipressin plus albumin for the treatment of type 1 hepatorenal syndrome",
      acronym: "CONFIRM", short: "CONFIRM", authors: "Wong F, Pappas SC, Curry MP, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2021;384(9):818–828",
      pmid: "33657294", doi: "10.1056/NEJMoa2008290",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Is terlipressin plus albumin effective and safe for type 1 hepatorenal syndrome?",
      population: "Adults with cirrhosis and HRS type 1.",
      n: "300 (199 terlipressin, 101 placebo; 2:1)", intervention: "Terlipressin up to 14 days, with albumin strongly recommended", comparator: "Placebo with albumin strongly recommended",
      findings: [
        { text: "Verified HRS reversal: 32% vs 17% (P=0.006).", endpoint: "primary" },
        { text: "Any HRS reversal: 39% vs 18% (P<0.001); reversal without renal-replacement therapy by day 30: 34% vs 17% (P=0.001).", endpoint: "secondary" },
        { text: "Death by day 90: 51% vs 45%. Death from respiratory disorders within 90 days: 11% vs 2%.", endpoint: "other" }
      ],
      significance: "Confirmed that terlipressin improves kidney function in HRS but revealed a serious respiratory safety signal.",
      impact: "Terlipressin use now requires careful patient selection and monitoring for respiratory failure.",
      limitations: "No mortality benefit; industry-funded.",
      keywords: "CONFIRM terlipressin albumin hepatorenal syndrome HRS-AKI type 1 respiratory failure vasoconstrictor",
      related: [{ id: "sort-1999", rel: "Albumin prevents renal impairment in SBP" }, { id: "moreau-2013", rel: "Organ failure in ACLF" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "ranson-1974", topic: "panc", theme: "sev", year: 1974,
      title: "Prognostic signs and the role of operative management in acute pancreatitis",
      acronym: "", short: "Ranson criteria", authors: "Ranson JH, Rifkind KM, Roses DF, et al.",
      journal: "Surg Gynecol Obstet", citation: "Surg Gynecol Obstet 1974;139(1):69–81",
      pmid: "4834279", doi: "",
      design: "obs", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Which early signs predict a severe course in acute pancreatitis, and what is the role of surgery?",
      population: "Patients with acute pancreatitis (details not available in the PubMed record).",
      n: "Not stated in the PubMed record", intervention: "Prognostic signs; operative management", comparator: "Not stated in the PubMed record",
      findings: [
        { text: "This paper is the origin of the Ranson criteria. PubMed has no abstract, so this site does not reproduce the criteria or results.", endpoint: "other" }
      ],
      significance: "One of the first structured prognostic scores for acute pancreatitis.",
      impact: "Ranson criteria became a classic teaching tool, later joined by APACHE II and simpler scores such as BISAP.",
      limitations: "No abstract or DOI in PubMed; criteria not verified for this site. Several criteria need 48 hours to complete.",
      keywords: "Ranson criteria prognostic signs severity score acute pancreatitis operative management",
      related: [{ id: "wu-2008", rel: "Simpler bedside score (BISAP)" }],
      verification: { status: "partial", date: "2026-12-17", source: "PubMed record (citation, PMID)", note: "Bibliographic details verified. No abstract or DOI in PubMed, so no criteria or numbers are shown." }
    },
    {
      id: "dellinger-2007", topic: "panc", theme: "inf", year: 2007,
      title: "Early antibiotic treatment for severe acute necrotizing pancreatitis: a randomized, double-blind, placebo-controlled study",
      acronym: "", short: "Dellinger meropenem", authors: "Dellinger EP, Tellado JM, Soto NE, et al.",
      journal: "Ann Surg", citation: "Ann Surg 2007;245(5):674–83",
      pmid: "17457158", doi: "10.1097/01.sla.0000250414.09255.84",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2018 recommends against antibiotic prophylaxis in acute necrotizing pancreatitis (strong, high quality); AGA 2020 advises against routine prophylactic antibiotics for sterile necrosis.",
      question: "Does early prophylactic meropenem prevent pancreatic infection in severe necrotizing pancreatitis?",
      population: "Clinically severe, confirmed necrotizing pancreatitis at 32 centers in North America and Europe.",
      n: "100 (50 per arm)", intervention: "Meropenem 1 g IV every 8 hours, started within 5 days of onset, for 7–21 days", comparator: "Placebo",
      findings: [
        { text: "Pancreatic or peripancreatic infection within 42 days: 18% (9/50) with meropenem vs 12% (6/50) with placebo (P=0.401).", endpoint: "primary" },
        { text: "Mortality 20% vs 18% (P=0.799); surgery needed in 26% vs 20% (P=0.476).", endpoint: "secondary" }
      ],
      significance: "A double-blind trial that did not support the common practice of early prophylactic carbapenems.",
      impact: "Routine antibiotic prophylaxis in necrotizing pancreatitis was abandoned; antibiotics are reserved for suspected or proven infection.",
      limitations: "100 patients; the trial was small for detecting differences in infection or death.",
      keywords: "meropenem carbapenem prophylactic antibiotics necrotizing pancreatitis infected necrosis",
      related: [{ id: "besselink-2008", rel: "Probiotic prophylaxis" }, { id: "vansantvoort-2010", rel: "Treating infected necrosis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "besselink-2008", topic: "panc", theme: "inf", year: 2008,
      title: "Probiotic prophylaxis in predicted severe acute pancreatitis: a randomised, double-blind, placebo-controlled trial",
      acronym: "PROPATRIA", short: "PROPATRIA", authors: "Besselink MG, van Santvoort HC, Buskens E, et al.",
      journal: "Lancet", citation: "Lancet 2008;371(9613):651–659",
      pmid: "18279948", doi: "10.1016/S0140-6736(08)60207-X",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2018 recommends against probiotic prophylaxis of infectious complications in acute necrotizing pancreatitis (strong, high quality).",
      question: "Does enteral probiotic prophylaxis prevent infections in predicted severe acute pancreatitis?",
      population: "Predicted severe acute pancreatitis (APACHE II ≥8, Imrie ≥3 or CRP >150 mg/L), randomized within 72 hours of onset.",
      n: "298 randomized; 296 analyzed (152 probiotics, 144 placebo)", intervention: "Multispecies probiotic, enterally twice daily for 28 days", comparator: "Placebo",
      findings: [
        { text: "Infectious complications: 30% with probiotics vs 28% with placebo (RR 1.06, 95% CI 0.75–1.51).", endpoint: "primary" },
        { text: "Death: 16% vs 6% (RR 2.53, 95% CI 1.22–5.25).", endpoint: "secondary" },
        { text: "Bowel ischaemia in 9 probiotic patients (8 fatal) vs none with placebo (p=0.004).", endpoint: "other" }
      ],
      significance: "Showed that probiotics did not prevent infection and were associated with higher mortality in predicted severe pancreatitis.",
      impact: "ESGE recommends against probiotic prophylaxis in necrotizing pancreatitis.",
      limitations: "One multispecies combination only. PubMed lists an expression of concern (PMID 20226971) and a correction.",
      keywords: "PROPATRIA probiotics prophylaxis predicted severe acute pancreatitis infection mortality bowel ischaemia",
      related: [{ id: "dellinger-2007", rel: "Antibiotic prophylaxis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "PubMed lists an expression of concern (PMID 20226971) and a correction." }
    },
    {
      id: "wu-2008", topic: "panc", theme: "sev", year: 2008,
      title: "The early prediction of mortality in acute pancreatitis: a large population-based study",
      acronym: "BISAP", short: "BISAP", authors: "Wu BU, Johannes RS, Sun X, et al.",
      journal: "Gut", citation: "Gut 2008;57(12):1698–703",
      pmid: "18519429", doi: "10.1136/gut.2008.152702",
      design: "retro", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Can a simple score from the first 24 hours predict in-hospital mortality in acute pancreatitis?",
      population: "Acute pancreatitis cases from 212 hospitals (2000–2001, derivation) and 177 hospitals (2004–2005, validation).",
      n: "17,992 derivation; 18,256 validation", intervention: "BISAP: BUN >25 mg/dL, impaired mental status, SIRS, age >60, pleural effusion", comparator: "APACHE II",
      findings: [
        { text: "Mortality ranged from <1% in the lowest-risk group to >20% in the highest-risk group.", endpoint: "primary" },
        { text: "Validation AUC for mortality: BISAP 0.82 (95% CI 0.79–0.84) vs APACHE II 0.83 (0.80–0.85).", endpoint: "secondary" }
      ],
      significance: "A 5-item score available within 24 hours that performs about as well as the far more complex APACHE II.",
      impact: "BISAP is widely used for early risk stratification.",
      limitations: "Derived from administrative and clinical data across many hospitals; predicts mortality, which is uncommon, rather than other outcomes.",
      keywords: "BISAP bedside index severity BUN mental status SIRS age pleural effusion mortality prediction APACHE II",
      related: [{ id: "ranson-1974", rel: "Earlier score" }, { id: "banks-2013", rel: "Severity definitions" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "vansantvoort-2010", topic: "panc", theme: "nec", year: 2010,
      title: "A step-up approach or open necrosectomy for necrotizing pancreatitis",
      acronym: "PANTER", short: "PANTER", authors: "van Santvoort HC, Besselink MG, Bakker OJ, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2010;362(16):1491–502",
      pmid: "20410514", doi: "10.1056/NEJMoa0908821",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2018 recommends endoscopic or percutaneous drainage as the first intervention for infected walled-off necrosis and suggests necrosectomy or minimally invasive surgery over open surgery as the next step; AGA 2020 prefers minimally invasive approaches to open necrosectomy.",
      question: "Is a minimally invasive step-up approach better than primary open necrosectomy for infected necrotizing pancreatitis?",
      population: "Necrotizing pancreatitis with suspected or confirmed infected necrosis (Dutch multicenter trial).",
      n: "88 (45 open necrosectomy, 43 step-up)", intervention: "Percutaneous drainage, then minimally invasive retroperitoneal necrosectomy if needed", comparator: "Primary open necrosectomy",
      findings: [
        { text: "Major complications or death: 40% with step-up vs 69% with open necrosectomy (RR 0.57, 95% CI 0.38–0.87; P=0.006).", endpoint: "primary" },
        { text: "New multiple-organ failure 12% vs 40% (P=0.002). Death 19% vs 16% (P=0.70).", endpoint: "secondary" },
        { text: "35% of the step-up group needed drainage only. Incisional hernia 7% vs 24%; new diabetes 16% vs 38%.", endpoint: "other" }
      ],
      significance: "Established the step-up approach and showed that a third of patients need only drainage.",
      impact: "The step-up approach replaced primary open necrosectomy as standard care.",
      limitations: "88 patients; not powered for mortality.",
      keywords: "PANTER step-up approach necrosectomy infected necrosis percutaneous drainage VARD minimally invasive",
      related: [{ id: "vanbrunschot-2018", rel: "Endoscopic step-up" }, { id: "boxhoorn-2021", rel: "Timing of drainage" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "wu-2011", topic: "panc", theme: "fluid", year: 2011,
      title: "Lactated Ringer's solution reduces systemic inflammation compared with saline in patients with acute pancreatitis",
      acronym: "", short: "Wu Ringer's vs saline", authors: "Wu BU, Hwang JQ, Gardner TH, et al.",
      journal: "Clin Gastroenterol Hepatol", citation: "Clin Gastroenterol Hepatol 2011;9(8):710–717.e1",
      pmid: "21645639", doi: "10.1016/j.cgh.2011.04.026",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2018 recommends initial goal-directed IV fluid therapy with Ringer's lactate (strong, moderate quality).",
      question: "Do goal-directed resuscitation or lactated Ringer's (vs saline) reduce systemic inflammation in acute pancreatitis?",
      population: "Acute pancreatitis at 3 New England hospitals (2009–2010).",
      n: "40", intervention: "Goal-directed or standard resuscitation with lactated Ringer's", comparator: "Goal-directed or standard resuscitation with normal saline",
      findings: [
        { text: "SIRS at 24 hours fell by 84% with lactated Ringer's vs 0% with saline (P=.035).", endpoint: "primary" },
        { text: "CRP at 24 hours: 51.5 vs 104 mg/dL with Ringer's vs saline (P=.02).", endpoint: "secondary" },
        { text: "Goal-directed resuscitation did not reduce SIRS compared with standard resuscitation (11.8% vs 13.0%).", endpoint: "other" }
      ],
      significance: "First randomized evidence favoring lactated Ringer's over saline in acute pancreatitis.",
      impact: "Lactated Ringer's became the preferred resuscitation fluid.",
      limitations: "Very small trial with surrogate inflammatory endpoints, not clinical outcomes.",
      keywords: "lactated Ringer's normal saline fluid resuscitation SIRS CRP goal-directed acute pancreatitis",
      related: [{ id: "demadaria-2022", rel: "How much fluid" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "elmunzer-2012", topic: "panc", theme: "bil", year: 2012,
      title: "A randomized trial of rectal indomethacin to prevent post-ERCP pancreatitis",
      acronym: "", short: "Elmunzer indomethacin", authors: "Elmunzer BJ, Scheiman JM, Lehman GA, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2012;366(15):1414–22",
      pmid: "22494121", doi: "10.1056/NEJMoa1111103",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2020 recommends routine rectal diclofenac or indomethacin 100 mg immediately before ERCP in all patients without contraindications (strong, moderate quality).",
      question: "Does rectal indomethacin prevent pancreatitis after ERCP in high-risk patients?",
      population: "Patients at elevated risk of post-ERCP pancreatitis (82% with suspected sphincter of Oddi dysfunction).",
      n: "602", intervention: "Single dose of rectal indomethacin immediately after ERCP", comparator: "Placebo",
      findings: [
        { text: "Post-ERCP pancreatitis: 9.2% (27/295) with indomethacin vs 16.9% (52/307) with placebo (P=0.005).", endpoint: "primary" },
        { text: "Moderate-to-severe pancreatitis: 4.4% vs 8.8% (P=0.03).", endpoint: "secondary" }
      ],
      significance: "A cheap single dose nearly halved post-ERCP pancreatitis in high-risk patients.",
      impact: "Rectal NSAIDs became routine prophylaxis around ERCP.",
      limitations: "Mostly patients with suspected sphincter of Oddi dysfunction; given after, not before, ERCP.",
      keywords: "rectal indomethacin NSAID diclofenac post-ERCP pancreatitis prophylaxis ERCP",
      related: [{ id: "schepers-2020", rel: "ERCP in gallstone pancreatitis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "banks-2013", topic: "panc", theme: "sev", year: 2013,
      title: "Classification of acute pancreatitis—2012: revision of the Atlanta classification and definitions by international consensus",
      acronym: "Revised Atlanta", short: "Revised Atlanta", authors: "Banks PA, Bollen TL, Dervenis C, et al.",
      journal: "Gut", citation: "Gut 2013;62(1):102–11",
      pmid: "23100216", doi: "10.1136/gutjnl-2012-302779",
      design: "consensus", landmark: true, practiceChanging: false, pcBasis: "",
      question: "How should acute pancreatitis and its complications be defined and classified?",
      population: "International web-based consultation of pancreatologists, with 11 national and international pancreatic associations.",
      n: "Consensus (repeated web-based consultation)", intervention: "Revised classification", comparator: "1992 Atlanta classification",
      findings: [
        { text: "Two phases (early and late) and three severity grades: mild (no organ failure or complications), moderately severe (transient organ failure, local complications or worsened comorbidity), and severe (organ failure >48 h).", endpoint: "primary" },
        { text: "Local complications defined: peripancreatic fluid collections, pancreatic and peripancreatic necrosis (sterile or infected), pseudocyst and walled-off necrosis. A standardized CT reporting template is provided.", endpoint: "other" }
      ],
      significance: "Gave clinicians and researchers a shared language for severity and local collections.",
      impact: "Used as the standard severity definitions in later trials (for example GOULASH).",
      limitations: "Consensus based; severity is assigned partly in retrospect (organ failure duration).",
      keywords: "revised Atlanta classification severity mild moderately severe severe organ failure walled-off necrosis pseudocyst",
      related: [{ id: "wu-2008", rel: "Early risk prediction" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "bakker-2014", topic: "panc", theme: "fluid", year: 2014,
      title: "Early versus on-demand nasoenteric tube feeding in acute pancreatitis",
      acronym: "PYTHON", short: "PYTHON", authors: "Bakker OJ, van Brunschot S, van Santvoort HC, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2014;371(21):1983–93",
      pmid: "25409371", doi: "10.1056/NEJMoa1404393",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does early nasoenteric tube feeding reduce infection or death compared with an oral diet at 72 hours?",
      population: "Acute pancreatitis at high risk of complications (APACHE II ≥8, Imrie or modified Glasgow ≥3, or CRP >150 mg/L) at 19 Dutch hospitals.",
      n: "208 enrolled; 205 analyzed", intervention: "Nasoenteric tube feeding within 24 hours of randomization", comparator: "Oral diet from 72 hours, tube feeding only if not tolerated",
      findings: [
        { text: "Major infection or death within 6 months: 30% early vs 27% on-demand (RR 1.07, 95% CI 0.79–1.44; P=0.76).", endpoint: "primary" },
        { text: "Major infection 25% vs 26%; death 11% vs 7% (not significant).", endpoint: "secondary" },
        { text: "69% of the on-demand group tolerated oral diet and never needed tube feeding.", endpoint: "other" }
      ],
      significance: "Showed that early tube feeding is not needed for most high-risk patients.",
      impact: "Supports starting an oral diet when tolerated rather than routine early tube feeding.",
      limitations: "Dutch centers; compared timing of tube feeding, not enteral vs parenteral nutrition.",
      keywords: "PYTHON nasoenteric tube feeding early enteral nutrition oral diet on-demand acute pancreatitis",
      related: [{ id: "demadaria-2022", rel: "Fluids" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "dacosta-2015", topic: "panc", theme: "bil", year: 2015,
      title: "Same-admission versus interval cholecystectomy for mild gallstone pancreatitis (PONCHO): a multicentre randomised controlled trial",
      acronym: "PONCHO", short: "PONCHO", authors: "da Costa DW, Bouwense SA, Schepers NJ, et al.",
      journal: "Lancet", citation: "Lancet 2015;386(10000):1261–1268",
      pmid: "26460661", doi: "10.1016/S0140-6736(15)00274-3",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Should cholecystectomy for mild gallstone pancreatitis be done during the same admission or after an interval?",
      population: "Inpatients recovering from mild gallstone pancreatitis at 23 Dutch hospitals (CRP <100 mg/L, no opioids, tolerating diet).",
      n: "266 randomized; 264 analyzed", intervention: "Cholecystectomy within 3 days (same admission)", comparator: "Cholecystectomy 25–30 days after discharge",
      findings: [
        { text: "Readmission for gallstone complications or death within 6 months: 5% same-admission vs 17% interval (RR 0.28, 95% CI 0.12–0.66; p=0.002).", endpoint: "primary" },
        { text: "Safety: one bile duct leak and one postoperative bleed in each group; no deaths.", endpoint: "other" }
      ],
      significance: "Waiting for interval cholecystectomy exposed patients to avoidable recurrent gallstone events.",
      impact: "Supports same-admission cholecystectomy after mild gallstone pancreatitis.",
      limitations: "Mild pancreatitis only; excluded older ASA III and all ASA IV patients.",
      keywords: "PONCHO same-admission cholecystectomy interval cholecystectomy mild gallstone biliary pancreatitis recurrence",
      related: [{ id: "schepers-2020", rel: "Urgent ERCP in severe gallstone pancreatitis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "vanbrunschot-2018", topic: "panc", theme: "nec", year: 2018,
      title: "Endoscopic or surgical step-up approach for infected necrotising pancreatitis: a multicentre randomised trial",
      acronym: "TENSION", short: "TENSION", authors: "van Brunschot S, van Grinsven J, van Santvoort HC, et al.",
      journal: "Lancet", citation: "Lancet 2018;391(10115):51–58",
      pmid: "29108721", doi: "10.1016/S0140-6736(17)32404-2",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2020 best practice advice: percutaneous and endoscopic transmural drainage are both appropriate first-line approaches for walled-off necrosis, and endoscopic drainage may be preferred because it avoids pancreatocutaneous fistula.",
      question: "Is an endoscopic step-up approach superior to a surgical step-up approach for infected necrotizing pancreatitis?",
      population: "Infected necrotizing pancreatitis needing intervention, at 19 Dutch hospitals (2011–2015).",
      n: "98 (51 endoscopic, 47 surgical)", intervention: "EUS-guided transluminal drainage, then endoscopic necrosectomy if needed", comparator: "Percutaneous drainage, then video-assisted retroperitoneal debridement if needed",
      findings: [
        { text: "Major complications or death at 6 months: 43% endoscopic vs 45% surgical (RR 0.97, 95% CI 0.62–1.51; p=0.88).", endpoint: "primary" },
        { text: "Mortality 18% vs 13% (RR 1.38, 95% CI 0.53–3.59; p=0.50).", endpoint: "secondary" },
        { text: "Pancreatic fistulas and length of stay were lower with the endoscopic approach.", endpoint: "other" }
      ],
      significance: "Endoscopy was not superior for the primary endpoint but had fewer fistulas and shorter stays.",
      impact: "Shifted preference toward the endoscopic step-up approach where expertise exists.",
      limitations: "Superiority design; expert Dutch centers.",
      keywords: "TENSION endoscopic step-up surgical step-up infected necrosis EUS transluminal drainage necrosectomy fistula",
      related: [{ id: "vansantvoort-2010", rel: "Surgical step-up (PANTER)" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "schepers-2020", topic: "panc", theme: "bil", year: 2020,
      title: "Urgent endoscopic retrograde cholangiopancreatography with sphincterotomy versus conservative treatment in predicted severe acute gallstone pancreatitis (APEC): a multicentre randomised controlled trial",
      acronym: "APEC", short: "APEC", authors: "Schepers NJ, Hallensleben NDL, Besselink MG, et al.",
      journal: "Lancet", citation: "Lancet 2020;396(10245):167–176",
      pmid: "32682482", doi: "10.1016/S0140-6736(20)30539-0",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does urgent ERCP with sphincterotomy improve outcomes in predicted severe gallstone pancreatitis without cholangitis?",
      population: "Predicted severe gallstone pancreatitis without cholangitis at 26 Dutch hospitals.",
      n: "232 randomized; 230 analyzed", intervention: "Urgent ERCP with sphincterotomy within 24 hours", comparator: "Conservative treatment",
      findings: [
        { text: "Death or major complications within 6 months: 38% urgent ERCP vs 44% conservative (RR 0.87, 95% CI 0.64–1.18; p=0.37).", endpoint: "primary" },
        { text: "Cholangitis: 2% vs 10% (RR 0.18, 95% CI 0.04–0.78; p=0.010). Other components did not differ.", endpoint: "secondary" }
      ],
      significance: "Supports reserving ERCP for cholangitis or persistent cholestasis rather than routine urgent ERCP.",
      impact: "Conservative management became the default in gallstone pancreatitis without cholangitis.",
      limitations: "Predicted severity by APACHE II, Imrie or CRP; patients with cholangitis excluded.",
      keywords: "APEC urgent ERCP sphincterotomy gallstone biliary pancreatitis cholangitis conservative",
      related: [{ id: "dacosta-2015", rel: "Timing of cholecystectomy" }, { id: "elmunzer-2012", rel: "Preventing post-ERCP pancreatitis" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "boxhoorn-2021", topic: "panc", theme: "nec", year: 2021,
      title: "Immediate versus postponed intervention for infected necrotizing pancreatitis",
      acronym: "POINTER", short: "POINTER", authors: "Boxhoorn L, van Dijk SM, van Grinsven J, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2021;385(15):1372–1381",
      pmid: "34614330", doi: "10.1056/NEJMoa2100826",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does draining infected necrosis immediately improve outcomes compared with waiting for walled-off necrosis?",
      population: "Infected necrotizing pancreatitis.",
      n: "104 (55 immediate, 49 postponed)", intervention: "Catheter drainage within 24 hours of diagnosing infected necrosis", comparator: "Drainage postponed until walled-off necrosis",
      findings: [
        { text: "Comprehensive Complication Index: mean 57 vs 58 (difference −1, 95% CI −12 to 10; P=0.90).", endpoint: "primary" },
        { text: "Mortality 13% vs 10% (RR 1.25, 95% CI 0.42–3.68). Mean interventions 4.4 vs 2.6.", endpoint: "secondary" },
        { text: "39% of the postponed group were treated with antibiotics alone and never drained; 17 of these 19 survived.", endpoint: "other" }
      ],
      significance: "Waiting for encapsulation was as safe as immediate drainage and needed fewer procedures.",
      impact: "Supports antibiotics and postponed drainage for infected necrosis when the patient is stable.",
      limitations: "104 patients; too small to show a difference in mortality.",
      keywords: "POINTER immediate postponed drainage infected necrosis walled-off necrosis antibiotics timing",
      related: [{ id: "vansantvoort-2010", rel: "Step-up approach" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "demadaria-2022", topic: "panc", theme: "fluid", year: 2022,
      title: "Aggressive or moderate fluid resuscitation in acute pancreatitis",
      acronym: "WATERFALL", short: "WATERFALL", authors: "de-Madaria E, Buxbaum JL, Maisonneuve P, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2022;387(11):989–1000",
      pmid: "36103415", doi: "10.1056/NEJMoa2202884",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does early aggressive fluid resuscitation reduce progression to moderately severe or severe pancreatitis?",
      population: "Acute pancreatitis at 18 centers.",
      n: "249 at interim analysis (planned 744)", intervention: "Aggressive lactated Ringer's: 20 mL/kg bolus, then 3 mL/kg/h", comparator: "Moderate: 10 mL/kg bolus only if hypovolemic, then 1.5 mL/kg/h",
      findings: [
        { text: "Moderately severe or severe pancreatitis: 22.1% aggressive vs 17.3% moderate (adjusted RR 1.30, 95% CI 0.78–2.18; P=0.32).", endpoint: "primary" },
        { text: "Fluid overload: 20.5% vs 6.3% (adjusted RR 2.85, 95% CI 1.36–5.94; P=0.004). The trial was stopped for safety.", endpoint: "secondary" },
        { text: "Median hospital stay 6 vs 5 days.", endpoint: "other" }
      ],
      significance: "Overturned the long-standing advice to give aggressive early fluids.",
      impact: "Moderate, goal-directed resuscitation is now favored.",
      limitations: "Stopped early at the first interim analysis (249 of a planned 744 patients), so the efficacy estimate is imprecise.",
      keywords: "WATERFALL aggressive moderate fluid resuscitation lactated Ringer's fluid overload acute pancreatitis",
      related: [{ id: "wu-2011", rel: "Which fluid" }, { id: "bakker-2014", rel: "Feeding" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "mcdonald-2005", topic: "cdi", theme: "epi", year: 2005,
      title: "An epidemic, toxin gene-variant strain of Clostridium difficile",
      acronym: "", short: "NAP1 strain (McDonald)", authors: "McDonald LC, Killgore GE, Thompson A, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2005;353(23):2433–41",
      pmid: "16322603", doi: "10.1056/NEJMoa051590",
      design: "obs", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Is a new, more virulent or resistant strain behind rising C. difficile disease in the US?",
      population: "187 isolates from 8 US healthcare facilities in 6 states with outbreaks (2000–2003), compared with >6000 historic isolates.",
      n: "187 isolates", intervention: "Molecular typing (REA, PFGE, toxinotyping), binary toxin and tcdC testing", comparator: "Historic isolate database",
      findings: [
        { text: "One strain (REA group BI, PFGE type NAP1) was found at all 8 facilities and made up at least half the isolates at 5.", endpoint: "primary" },
        { text: "BI/NAP1 isolates carried binary toxin CDT and an 18-bp tcdC deletion. All current, but no historic, BI/NAP1 isolates were resistant to gatifloxacin and moxifloxacin.", endpoint: "secondary" }
      ],
      significance: "Identified the BI/NAP1/027 strain behind geographically dispersed outbreaks.",
      impact: "Shaped surveillance, infection control and the link between fluoroquinolone use and C. difficile.",
      limitations: "Isolates from outbreak facilities only; laboratory study without clinical outcomes.",
      keywords: "NAP1 BI 027 ribotype epidemic strain binary toxin tcdC fluoroquinolone resistance outbreak",
      related: [{ id: "loo-2005", rel: "Quebec outbreak" }, { id: "lessa-2015", rel: "National burden" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "loo-2005", topic: "cdi", theme: "epi", year: 2005,
      title: "A predominantly clonal multi-institutional outbreak of Clostridium difficile-associated diarrhea with high morbidity and mortality",
      acronym: "", short: "Quebec outbreak (Loo)", authors: "Loo VG, Poirier L, Miller MA, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2005;353(23):2442–9",
      pmid: "16322602", doi: "10.1056/NEJMoa051639",
      design: "cohort", landmark: true, practiceChanging: false, pcBasis: "",
      question: "How common and how deadly was the 2004 Quebec C. difficile outbreak, and what drove it?",
      population: "Nosocomial C. difficile diarrhea at 12 Quebec hospitals in 2004, with a case-control study of risk factors.",
      n: "1703 patients (1719 episodes)", intervention: "Prospective surveillance; strain typing", comparator: "Matched controls",
      findings: [
        { text: "Incidence 22.5 per 1000 admissions; 30-day attributable mortality 6.9%.", endpoint: "primary" },
        { text: "Risk factors: fluoroquinolones (OR 3.9) and cephalosporins (OR 3.8).", endpoint: "secondary" },
        { text: "A fluoroquinolone-resistant strain with binary toxin and tcdC deletion made up 82.2% of typed isolates.", endpoint: "other" }
      ],
      significance: "Showed the clinical toll of the new strain and tied it to fluoroquinolone and cephalosporin use.",
      impact: "Reinforced antibiotic stewardship as C. difficile prevention.",
      limitations: "Single province during an outbreak. A correction was published.",
      keywords: "Quebec outbreak nosocomial attributable mortality fluoroquinolones cephalosporins NAP1 binary toxin",
      related: [{ id: "mcdonald-2005", rel: "Strain characterization" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "A correction was published (NEJM 2006;354(20):2200)." }
    },
    {
      id: "zar-2007", topic: "cdi", theme: "tx", year: 2007,
      title: "A comparison of vancomycin and metronidazole for the treatment of Clostridium difficile-associated diarrhea, stratified by disease severity",
      acronym: "", short: "Zar vanc vs metro", authors: "Zar FA, Bakkanagari SR, Moorthi KM, et al.",
      journal: "Clin Infect Dis", citation: "Clin Infect Dis 2007;45(3):302–7",
      pmid: "17599306", doi: "10.1086/519265",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2026: vancomycin (or preferably fidaxomicin) for non-fulminant infection; metronidazole should not be used outside fulminant disease.",
      question: "Is vancomycin or metronidazole better for mild or severe C. difficile diarrhea?",
      population: "Patients with C. difficile-associated diarrhea, stratified as mild or severe (1994–2002).",
      n: "172 enrolled; 150 completed", intervention: "Oral vancomycin 125 mg four times daily for 10 days", comparator: "Oral metronidazole 250 mg four times daily for 10 days",
      findings: [
        { text: "Mild disease: cure 98% with vancomycin vs 90% with metronidazole (P=.36).", endpoint: "primary" },
        { text: "Severe disease: cure 97% vs 76% (P=.02).", endpoint: "primary" },
        { text: "Recurrence 14% with vancomycin vs 15% with metronidazole.", endpoint: "secondary" }
      ],
      significance: "First double-blind, placebo-controlled comparison; vancomycin was superior in severe disease.",
      impact: "Vancomycin became standard for severe disease, a step toward abandoning metronidazole.",
      limitations: "Single center over 8 years; 22 of 172 did not complete the trial.",
      keywords: "vancomycin metronidazole severity mild severe CDAD randomized double-blind",
      related: [{ id: "johnson-2014", rel: "Larger trials" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "louie-2011", topic: "cdi", theme: "tx", year: 2011,
      title: "Fidaxomicin versus vancomycin for Clostridium difficile infection",
      acronym: "", short: "Louie fidaxomicin", authors: "Louie TJ, Miller MA, Mullane KM, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2011;364(5):422–31",
      pmid: "21288078", doi: "10.1056/NEJMoa0910812",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2026 favors fidaxomicin as first-line therapy for non-fulminant infection given lower recurrence rates; ESCMID 2021 prefers fidaxomicin for initial infection when available.",
      question: "Is fidaxomicin as effective and safe as vancomycin?",
      population: "Adults with acute toxin-positive C. difficile infection.",
      n: "629 enrolled; 548 per protocol", intervention: "Fidaxomicin 200 mg twice daily for 10 days", comparator: "Vancomycin 125 mg four times daily for 10 days",
      findings: [
        { text: "Clinical cure non-inferior: 88.2% vs 85.8% (mITT); 92.1% vs 89.8% (per protocol).", endpoint: "primary" },
        { text: "Recurrence: 15.4% vs 25.3% (mITT, P=0.005).", endpoint: "secondary" },
        { text: "The lower recurrence rate was seen with non-NAP1 strains. Adverse events were similar.", endpoint: "other" }
      ],
      significance: "Fidaxomicin matched vancomycin for cure and reduced recurrence.",
      impact: "Fidaxomicin is now favored for first-line treatment where available.",
      limitations: "Industry-funded; no recurrence benefit with NAP1 strains.",
      keywords: "fidaxomicin vancomycin recurrence clinical cure phase 3 NAP1",
      related: [{ id: "cornely-2012", rel: "Second phase 3 trial" }, { id: "guery-2018", rel: "Extended-pulsed regimen" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "cornely-2012", topic: "cdi", theme: "tx", year: 2012,
      title: "Fidaxomicin versus vancomycin for infection with Clostridium difficile in Europe, Canada, and the USA: a double-blind, non-inferiority, randomised controlled trial",
      acronym: "", short: "Cornely fidaxomicin", authors: "Cornely OA, Crook DW, Esposito R, et al.",
      journal: "Lancet Infect Dis", citation: "Lancet Infect Dis 2012;12(4):281–9",
      pmid: "22321770", doi: "10.1016/S1473-3099(11)70374-7",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2026 favors fidaxomicin as first-line therapy for non-fulminant infection; ESCMID 2021 prefers fidaxomicin for initial infection when available.",
      question: "Is fidaxomicin non-inferior to vancomycin in Europe, Canada and the USA?",
      population: "Patients ≥16 years with acute toxin-positive infection at 86 sites.",
      n: "535 enrolled; 509 mITT", intervention: "Fidaxomicin 200 mg every 12 h for 10 days", comparator: "Vancomycin 125 mg every 6 h for 10 days",
      findings: [
        { text: "Clinical cure (per protocol): 91.7% vs 90.6%, meeting non-inferiority; mITT 87.7% vs 86.8%.", endpoint: "primary" },
        { text: "With concomitant antibiotics for other infections, cure was higher with fidaxomicin (90.2% vs 73.3%; p=0.031).", endpoint: "secondary" },
        { text: "Adverse events did not differ; deaths 7.6% vs 6.5%.", endpoint: "other" }
      ],
      significance: "Confirmed the first phase 3 trial in a second, largely European population.",
      impact: "Together with Louie 2011, supported fidaxomicin approval and guideline adoption.",
      limitations: "Industry-funded; recurrence results are not in the abstract.",
      keywords: "fidaxomicin vancomycin non-inferiority Europe Canada concomitant antibiotics",
      related: [{ id: "louie-2011", rel: "First phase 3 trial" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "vannood-2013", topic: "cdi", theme: "fmt", year: 2013,
      title: "Duodenal infusion of donor feces for recurrent Clostridium difficile",
      acronym: "", short: "van Nood FMT", authors: "van Nood E, Vrieze A, Nieuwdorp M, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2013;368(5):407–15",
      pmid: "23323867", doi: "10.1056/NEJMoa1205037",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2026 advises offering fecal microbiota-based therapies, including conventional FMT, after treatment of a second recurrence; AGA 2024 suggests select use after standard antibiotics in immunocompetent adults.",
      question: "Is donor feces infusion better than vancomycin for recurrent C. difficile?",
      population: "Patients with recurrent C. difficile infection.",
      n: "42 (16 FMT, 13 vancomycin, 13 vancomycin with bowel lavage); stopped at interim analysis", intervention: "Short vancomycin course, bowel lavage, then donor feces by nasoduodenal tube", comparator: "Standard vancomycin, with or without bowel lavage",
      findings: [
        { text: "Resolution without relapse at 10 weeks: 81% (13/16) after one infusion vs 31% with vancomycin and 23% with vancomycin plus lavage (P<0.001).", endpoint: "primary" },
        { text: "2 of the 3 remaining patients resolved after a second infusion from another donor.", endpoint: "secondary" },
        { text: "Fecal bacterial diversity increased to resemble healthy donors.", endpoint: "other" }
      ],
      significance: "First randomized trial of FMT; stopped early because it worked so much better.",
      impact: "Moved FMT from case series into mainstream care for recurrent infection.",
      limitations: "Small, open-label and stopped early.",
      keywords: "fecal microbiota transplantation FMT donor feces nasoduodenal recurrent C difficile vancomycin",
      related: [{ id: "kelly-2016", rel: "Double-blind FMT trial" }, { id: "feuerstadt-2022", rel: "Standardized spore product" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "johnson-2014", topic: "cdi", theme: "tx", year: 2014,
      title: "Vancomycin, metronidazole, or tolevamer for Clostridium difficile infection: results from two multinational, randomized, controlled trials",
      acronym: "", short: "Johnson vanc vs metro", authors: "Johnson S, Louie TJ, Gerding DN, et al.",
      journal: "Clin Infect Dis", citation: "Clin Infect Dis 2014;59(3):345–54",
      pmid: "24799326", doi: "10.1093/cid/ciu313",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2026: metronidazole should not be used outside fulminant disease; ESCMID 2021 no longer recommends metronidazole when fidaxomicin or vancomycin are available.",
      question: "How do tolevamer, vancomycin and metronidazole compare?",
      population: "Patients with C. difficile infection in two multinational trials (pooled).",
      n: "1118 (563 tolevamer, 289 metronidazole, 266 vancomycin)", intervention: "Vancomycin 125 mg every 6 h for 10 days", comparator: "Metronidazole 375 mg every 6 h; tolevamer (toxin-binding polymer)",
      findings: [
        { text: "Clinical success: vancomycin 81.1%, metronidazole 72.7% (metronidazole inferior, P=.02), tolevamer 44.2% (inferior to both, P<.001).", endpoint: "primary" },
        { text: "Severe infection: 78.5% with vancomycin vs 66.3% with metronidazole (P=.059).", endpoint: "secondary" }
      ],
      significance: "The largest randomized evidence that metronidazole is inferior to vancomycin.",
      impact: "Contributed to removing metronidazole as first-line treatment.",
      limitations: "Designed to test tolevamer; vancomycin vs metronidazole was a secondary comparison.",
      keywords: "vancomycin metronidazole tolevamer clinical success multinational pooled",
      related: [{ id: "zar-2007", rel: "Earlier trial by severity" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "lessa-2015", topic: "cdi", theme: "epi", year: 2015,
      title: "Burden of Clostridium difficile infection in the United States",
      acronym: "", short: "US burden (Lessa)", authors: "Lessa FC, Mu Y, Bamberg WM, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2015;372(9):825–34",
      pmid: "25714160", doi: "10.1056/NEJMoa1408913",
      design: "obs", landmark: true, practiceChanging: false, pcBasis: "",
      question: "How many C. difficile infections, recurrences and deaths occur in the US?",
      population: "Active population- and laboratory-based surveillance in 10 US areas in 2011.",
      n: "15,461 cases", intervention: "Surveillance with national modeling", comparator: "None",
      findings: [
        { text: "Estimated 453,000 infections (95% CI 397,100–508,500), 83,000 first recurrences and 29,300 deaths within 30 days in 2011.", endpoint: "primary" },
        { text: "65.8% were health care-associated, but only 24.2% began in hospital. Incidence was higher in people ≥65 (rate ratio 8.65).", endpoint: "secondary" },
        { text: "NAP1 was more common in health care-associated than community-associated cases (30.7% vs 18.8%).", endpoint: "other" }
      ],
      significance: "Quantified C. difficile as a major national health burden, much of it outside hospitals.",
      impact: "Underpins prevention targets and stewardship programs.",
      limitations: "Cases defined by toxin or molecular tests, which may include colonization.",
      keywords: "burden incidence United States surveillance recurrence deaths community-associated health care-associated",
      related: [{ id: "polage-2015", rel: "Overdiagnosis with molecular tests" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "polage-2015", topic: "cdi", theme: "epi", year: 2015,
      title: "Overdiagnosis of Clostridium difficile infection in the molecular test era",
      acronym: "", short: "Polage toxin vs PCR", authors: "Polage CR, Gyorke CE, Kennedy MA, et al.",
      journal: "JAMA Intern Med", citation: "JAMA Intern Med 2015;175(11):1792–801",
      pmid: "26348734", doi: "10.1001/jamainternmed.2015.4114",
      design: "cohort", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2026 prefers multistep testing for the best diagnostic accuracy; AGA 2026 IBD update recommends a multistep toxin-based assay.",
      question: "Do PCR-positive, toxin-negative patients need treatment?",
      population: "Hospitalized adults tested ≥72 hours after admission at one academic center (2010–2012).",
      n: "1416", intervention: "Toxin immunoassay and PCR (PCR not reported clinically)", comparator: "Toxin-positive and test-negative groups",
      findings: [
        { text: "21% were PCR-positive, but only 44.7% of these had detectable toxin.", endpoint: "primary" },
        { text: "No CDI complications in toxin-negative/PCR-positive patients vs 7.6% in toxin-positive patients (P<.001); CDI-related deaths 0.6% vs 8.4%.", endpoint: "secondary" },
        { text: "Diarrhea lasted a median 2 days in toxin-negative/PCR-positive patients, similar to PCR-negative patients.", endpoint: "other" }
      ],
      significance: "Showed that PCR alone overdiagnoses infection by detecting colonization.",
      impact: "Supports multistep, toxin-based testing.",
      limitations: "Single center; hospital-onset testing only.",
      keywords: "overdiagnosis PCR toxin immunoassay molecular testing colonization multistep testing",
      related: [{ id: "lessa-2015", rel: "Burden estimates" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "kelly-2016", topic: "cdi", theme: "fmt", year: 2016,
      title: "Effect of fecal microbiota transplantation on recurrence in multiply recurrent Clostridium difficile infection: a randomized trial",
      acronym: "", short: "Kelly donor vs autologous FMT", authors: "Kelly CR, Khoruts A, Staley C, et al.",
      journal: "Ann Intern Med", citation: "Ann Intern Med 2016;165(9):609–616",
      pmid: "27547925", doi: "10.7326/M16-0271",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2026 advises offering fecal microbiota-based therapies, including conventional FMT, after treatment of a second recurrence.",
      question: "Is donor FMT better than the patient's own stool in a double-blind trial?",
      population: "Patients with ≥3 recurrences after a full vancomycin course, at 2 academic centers.",
      n: "46 (22 donor, 24 autologous)", intervention: "Donor FMT by colonoscopy", comparator: "Autologous (own stool) FMT",
      findings: [
        { text: "Clinical cure at 8 weeks: 90.9% donor vs 62.5% autologous (P=0.042).", endpoint: "primary" },
        { text: "All 9 patients who recurred after autologous FMT were cured by later donor FMT. No serious adverse events related to FMT.", endpoint: "secondary" }
      ],
      significance: "A double-blind randomized trial of FMT, using the patient's own stool as the control; earlier evidence was case series and open-label trials.",
      impact: "Strengthened the evidence base for FMT in multiply recurrent infection.",
      limitations: "Excluded immunocompromised patients and those aged 75 or older; autologous cure varied by site.",
      keywords: "FMT donor autologous colonoscopy multiply recurrent double-blind",
      related: [{ id: "vannood-2013", rel: "First FMT RCT" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "wilcox-2017", topic: "cdi", theme: "rec", year: 2017,
      title: "Bezlotoxumab for prevention of recurrent Clostridium difficile infection",
      acronym: "MODIFY I/II", short: "MODIFY", authors: "Wilcox MH, Gerding DN, Poxton IR, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2017;376(4):305–317",
      pmid: "28121498", doi: "10.1056/NEJMoa1602615",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESCMID 2021 prefers FMT or bezlotoxumab with standard antibiotics for a second or further recurrence, and recommends bezlotoxumab for a first recurrence when fidaxomicin treated the initial episode.",
      question: "Do monoclonal antibodies against C. difficile toxins prevent recurrence?",
      population: "Adults on standard antibiotics for primary or recurrent infection.",
      n: "2655 (two trials)", intervention: "Bezlotoxumab 10 mg/kg (anti-toxin B), alone or with actoxumab", comparator: "Placebo infusion",
      findings: [
        { text: "Recurrence within 12 weeks: 17% vs 28% (MODIFY I) and 16% vs 26% (MODIFY II) with bezlotoxumab vs placebo (both P<0.001).", endpoint: "primary" },
        { text: "Sustained cure 64% with bezlotoxumab vs 54% with placebo. Adding actoxumab did not improve efficacy.", endpoint: "secondary" },
        { text: "Adverse event rates similar to placebo.", endpoint: "other" }
      ],
      significance: "First non-antibiotic, non-microbiome therapy shown to prevent recurrence.",
      impact: "Bezlotoxumab entered ESCMID 2021 guidance; the IDSA/SHEA 2021 focused update also addressed it.",
      limitations: "Industry-funded; did not improve initial cure. Not addressed in the AGA 2026 abstract.",
      keywords: "bezlotoxumab actoxumab monoclonal antibody toxin B recurrence MODIFY",
      related: [{ id: "feuerstadt-2022", rel: "Microbiome product" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "guery-2018", topic: "cdi", theme: "tx", year: 2018,
      title: "Extended-pulsed fidaxomicin versus vancomycin for Clostridium difficile infection in patients 60 years and older (EXTEND): a randomised, controlled, open-label, phase 3b/4 trial",
      acronym: "EXTEND", short: "EXTEND", authors: "Guery B, Menichetti F, Anttila VJ, et al.",
      journal: "Lancet Infect Dis", citation: "Lancet Infect Dis 2018;18(3):296–307",
      pmid: "29273269", doi: "10.1016/S1473-3099(17)30751-X",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Does extended-pulsed fidaxomicin give more sustained cures than standard vancomycin in older inpatients?",
      population: "Hospitalized adults ≥60 years at 86 European hospitals.",
      n: "364 randomized; 356 analyzed", intervention: "Fidaxomicin 200 mg twice daily days 1–5, then once on alternate days to day 25", comparator: "Vancomycin 125 mg four times daily for 10 days",
      findings: [
        { text: "Sustained cure 30 days after treatment: 70% vs 59% (difference 11%, 95% CI 1.0–20.7; p=0.030).", endpoint: "primary" },
        { text: "Treatment-emergent adverse events 67% vs 71%.", endpoint: "other" }
      ],
      significance: "An extended-pulsed regimen improved sustained cure in a high-risk older population.",
      impact: "Introduced extended-pulsed dosing as an option to reduce recurrence.",
      limitations: "Open-label; different follow-up timing for the two arms (day 55 vs day 40).",
      keywords: "EXTEND extended-pulsed fidaxomicin vancomycin older adults sustained cure",
      related: [{ id: "louie-2011", rel: "Standard fidaxomicin" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "feuerstadt-2022", topic: "cdi", theme: "rec", year: 2022,
      title: "SER-109, an oral microbiome therapy for recurrent Clostridioides difficile infection",
      acronym: "ECOSPOR III", short: "ECOSPOR III (SER-109)", authors: "Feuerstadt P, Louie TJ, Lashner B, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2022;386(3):220–229",
      pmid: "35045228", doi: "10.1056/NEJMoa2106516",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2024 suggests select use of fecal microbiota-based therapies after standard antibiotics to prevent recurrence in immunocompetent adults; AGA 2026 advises offering them after a second recurrence.",
      question: "Does an oral capsule of purified Firmicutes spores prevent recurrence?",
      population: "Patients with ≥3 episodes (including the qualifying one) whose symptoms resolved on standard antibiotics.",
      n: "182", intervention: "SER-109, 4 capsules daily for 3 days", comparator: "Placebo",
      findings: [
        { text: "Recurrence up to 8 weeks: 12% vs 40% (RR 0.32, 95% CI 0.18–0.58; P<0.001).", endpoint: "primary" },
        { text: "Benefit held across age strata and after vancomycin (RR 0.41) or fidaxomicin (RR 0.09).", endpoint: "secondary" },
        { text: "Adverse events, mostly mild gastrointestinal, were similar to placebo.", endpoint: "other" }
      ],
      significance: "Showed that a purified, oral spore product can work like FMT without whole stool.",
      impact: "Part of the shift to standardized, regulated microbiome therapeutics.",
      limitations: "Industry-funded; 8-week primary endpoint.",
      keywords: "SER-109 Firmicutes spores oral microbiome therapy ECOSPOR recurrence capsules",
      related: [{ id: "khanna-2022", rel: "Stool-derived enema product" }, { id: "vannood-2013", rel: "Conventional FMT" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "khanna-2022", topic: "cdi", theme: "rec", year: 2022,
      title: "Efficacy and safety of RBX2660 in PUNCH CD3, a phase III, randomized, double-blind, placebo-controlled trial with a Bayesian primary analysis for the prevention of recurrent Clostridioides difficile infection",
      acronym: "PUNCH CD3", short: "PUNCH CD3 (RBX2660)", authors: "Khanna S, Assi M, Lee C, et al.",
      journal: "Drugs", citation: "Drugs 2022;82(15):1527–1538",
      pmid: "36287379", doi: "10.1007/s40265-022-01797-x",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2024 suggests select use of fecal microbiota-based therapies after standard antibiotics to prevent recurrence in immunocompetent adults.",
      question: "Does a single enema of a stool-derived microbial consortium prevent recurrence?",
      population: "Adults with ≥1 recurrence treated with standard antibiotics.",
      n: "289 randomized; 267 treated (180 RBX2660, 87 placebo)", intervention: "Single RBX2660 enema", comparator: "Placebo enema",
      findings: [
        { text: "Model-estimated treatment success at 8 weeks: 70.6% vs 57.5% (treatment effect 13.1%; posterior probability of superiority 0.991).", endpoint: "primary" },
        { text: "More than 90% of responders stayed free of recurrence through 6 months in both groups.", endpoint: "secondary" },
        { text: "More treatment-emergent adverse events with RBX2660, mostly mild gastrointestinal.", endpoint: "other" }
      ],
      significance: "Phase 3 evidence for a standardized stool-derived product given after the first recurrence.",
      impact: "Part of the move to regulated microbiota products earlier in the disease course.",
      limitations: "Bayesian analysis borrowing phase 2b data; high placebo response. A correction was published.",
      keywords: "RBX2660 PUNCH CD3 live biotherapeutic enema microbiota recurrence Bayesian",
      related: [{ id: "feuerstadt-2022", rel: "Oral spore product" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Correction: PMID 36342618." }
    },
    {
      id: "lundell-1999", topic: "gerd", theme: "dx", year: 1999,
      title: "Endoscopic assessment of oesophagitis: clinical and functional correlates and further validation of the Los Angeles classification",
      acronym: "", short: "Los Angeles classification", authors: "Lundell LR, Dent J, Bennett JR, et al.",
      journal: "Gut", citation: "Gut 1999;45(2):172–80",
      pmid: "10403727", doi: "10.1136/gut.45.2.172",
      design: "obs", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2022 CPU (best practice advice 7): erosive esophagitis should be graded according to the Los Angeles classification during endoscopic evaluation of GERD.",
      question: "Can endoscopists reliably grade reflux esophagitis, and do the Los Angeles grades mean anything clinically?",
      population: "46 endoscopists grading videos of 22 patients; grades correlated with 24-hour pH monitoring (178 patients) and omeprazole trials (277 patients).",
      n: "46 endoscopists; 178 + 277 patients", intervention: "Los Angeles grading (mucosal breaks relative to the tops of folds)", comparator: "Grading by percentage of circumference",
      findings: [
        { text: "Judging whether mucosal breaks extend between the tops of folds gave acceptable agreement (mean kappa 0.4); percentage-of-circumference grading did not (kappa 0–0.15 for most categories).", endpoint: "primary" },
        { text: "Acid exposure rose with grade (p<0.001). Grades A–C related to heartburn severity, response to omeprazole 10 mg and relapse off therapy over 6 months.", endpoint: "secondary" }
      ],
      significance: "Validated the Los Angeles system that is now the standard way to grade erosive esophagitis.",
      impact: "LA grades anchor later diagnostic consensus (Lyon) and treatment choices such as P-CABs for grade C/D.",
      limitations: "Agreement only moderate (kappa 0.4); video-based assessment.",
      keywords: "Los Angeles classification LA grade A B C D erosive esophagitis endoscopy interobserver agreement",
      related: [{ id: "gyawali-2018", rel: "Lyon uses LA grades" }, { id: "laine-2023", rel: "Benefit by LA grade" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "vakil-2006", topic: "gerd", theme: "dx", year: 2006,
      title: "The Montreal definition and classification of gastroesophageal reflux disease: a global evidence-based consensus",
      acronym: "Montreal", short: "Montreal definition", authors: "Vakil N, van Zanten SV, Kahrilas P, et al.",
      journal: "Am J Gastroenterol", citation: "Am J Gastroenterol 2006;101(8):1900–20",
      pmid: "16928254", doi: "10.1111/j.1572-0241.2006.00630.x",
      design: "consensus", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Can a global definition and classification of GERD be agreed?",
      population: "Modified Delphi process with 44 experts from 18 countries after a systematic literature review.",
      n: "44 experts", intervention: "Four rounds of voting on 51 statements", comparator: "—",
      findings: [
        { text: "GERD was defined as a condition that develops when reflux of stomach contents causes troublesome symptoms and/or complications.", endpoint: "primary" },
        { text: "Disease was subclassified into esophageal and extraesophageal syndromes; laryngitis, cough, asthma and dental erosions were recognized as possible GERD syndromes.", endpoint: "secondary" }
      ],
      significance: "Gave a patient-centered definition independent of endoscopic findings.",
      impact: "The 'troublesome symptoms' wording is used in trial entry criteria and later guidance.",
      limitations: "Expert consensus, not outcome data.",
      keywords: "Montreal definition classification troublesome symptoms extraesophageal syndromes consensus",
      related: [{ id: "gyawali-2018", rel: "Diagnostic criteria" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "gyawali-2018", topic: "gerd", theme: "dx", year: 2018,
      title: "Modern diagnosis of GERD: the Lyon Consensus",
      acronym: "Lyon", short: "Lyon Consensus", authors: "Gyawali CP, Kahrilas PJ, Savarino E, et al.",
      journal: "Gut", citation: "Gut 2018;67(7):1351–1362",
      pmid: "29437910", doi: "10.1136/gutjnl-2017-314722",
      design: "consensus", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2022 CPU (best practice advice 6): when symptoms fail a PPI trial, perform endoscopy and, without LA B or greater esophagitis or long-segment Barrett's, prolonged wireless pH monitoring off medication to confirm or rule out GERD.",
      question: "What test findings conclusively prove or refute GERD?",
      population: "International expert consensus on endoscopy, reflux monitoring, manometry and adjunctive metrics.",
      n: "—", intervention: "Consensus criteria", comparator: "—",
      findings: [
        { text: "Conclusive evidence for GERD: LA grade C/D esophagitis, long-segment Barrett's, peptic stricture, or distal acid exposure time >6%.", endpoint: "primary" },
        { text: "Acid exposure time <4% with <40 reflux episodes off PPI, with a normal endoscopy, is evidence against GERD. Symptoms and PPI response alone are insufficient for diagnosis.", endpoint: "secondary" }
      ],
      significance: "Shifted GERD diagnosis from symptoms and PPI response to objective thresholds.",
      impact: "Thresholds are used for candidacy for antireflux procedures and for de-escalation decisions.",
      limitations: "Expert consensus; borderline values (acid exposure 4–6%) remain inconclusive.",
      keywords: "Lyon consensus acid exposure time AET pH impedance reflux monitoring diagnosis criteria",
      related: [{ id: "gyawali-2024", rel: "Updated as Lyon 2.0" }, { id: "spechler-2019", rel: "Workup before surgery" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "gyawali-2024", topic: "gerd", theme: "dx", year: 2024,
      title: "Updates to the modern diagnosis of GERD: Lyon consensus 2.0",
      acronym: "Lyon 2.0", short: "Lyon Consensus 2.0", authors: "Gyawali CP, Yadlapati R, Fass R, et al.",
      journal: "Gut", citation: "Gut 2024;73(2):361–371",
      pmid: "37734911", doi: "10.1136/gutjnl-2023-330616",
      design: "consensus", landmark: true, practiceChanging: false, pcBasis: "",
      question: "How should the Lyon criteria change in light of newer evidence?",
      population: "International core and working group voting on updated statements.",
      n: "—", intervention: "Updated consensus criteria", comparator: "Original Lyon Consensus",
      findings: [
        { text: "LA grade B esophagitis was added as conclusive evidence of GERD; metrics and thresholds for prolonged wireless pH monitoring were described.", endpoint: "primary" },
        { text: "Unproven GERD is tested off acid suppression; proven GERD with persisting symptoms is tested with pH-impedance on optimized therapy. Poorly performing criteria were retired.", endpoint: "secondary" }
      ],
      significance: "Defined 'actionable GERD' and separated testing strategies for unproven vs proven disease.",
      impact: "Being incorporated into regional guidance (for example, the 2025 Seoul update).",
      limitations: "Expert consensus; validation of new thresholds is ongoing.",
      keywords: "Lyon 2.0 actionable GERD LA grade B wireless pH monitoring proven unproven GERD",
      related: [{ id: "gyawali-2018", rel: "Original consensus" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "moayyedi-2019", topic: "gerd", theme: "med", year: 2019,
      title: "Safety of proton pump inhibitors based on a large, multi-year, randomized trial of patients receiving rivaroxaban or aspirin",
      acronym: "COMPASS", short: "PPI safety (COMPASS)", authors: "Moayyedi P, Eikelboom JW, Bosch J, et al.",
      journal: "Gastroenterology", citation: "Gastroenterology 2019;157(3):682–691.e2",
      pmid: "31152740", doi: "10.1053/j.gastro.2019.05.056",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2022 CPU (best practice advice 3): emphasize the safety of PPIs for GERD. AGA 2022 de-prescribing update: stop PPIs only for lack of indication, not because of concern about adverse events.",
      question: "Are the harms linked to long-term PPIs in observational studies seen in a randomized trial?",
      population: "Patients with stable cardiovascular or peripheral artery disease in a 3 × 2 partial factorial trial.",
      n: "17,598", intervention: "Pantoprazole 40 mg daily", comparator: "Placebo",
      findings: [
        { text: "No significant difference in safety events over a median of 3.01 years (53,152 patient-years) except enteric infections (1.4% vs 1.0%; OR 1.33, 95% CI 1.01–1.75).", endpoint: "primary" },
        { text: "C. difficile infection was about twice as common with pantoprazole, but with only 13 events the difference was not significant.", endpoint: "secondary" }
      ],
      significance: "The largest randomized test of PPI safety did not confirm most observational associations.",
      impact: "Supports continuing PPIs when indicated rather than stopping for feared harms.",
      limitations: "Cardiovascular population; median 3 years may be too short for some outcomes (e.g., dementia, cancer).",
      keywords: "COMPASS pantoprazole PPI safety adverse events pneumonia dementia fracture kidney randomized",
      related: [{ id: "laine-2023", rel: "Acid suppression" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "laine-2023", topic: "gerd", theme: "med", year: 2023,
      title: "Vonoprazan versus lansoprazole for healing and maintenance of healing of erosive esophagitis: a randomized trial",
      acronym: "", short: "Vonoprazan for esophagitis", authors: "Laine L, DeVault K, Katz P, et al.",
      journal: "Gastroenterology", citation: "Gastroenterology 2023;164(1):61–71",
      pmid: "36228734", doi: "10.1053/j.gastro.2022.09.041",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2024 CPU (best practice advice 6): P-CABs may be used for healing and maintenance of healing in more severe (LA grade C/D) erosive esophagitis; advice 5: generally not first line for LA A/B.",
      question: "Is vonoprazan as good as or better than a PPI for erosive esophagitis?",
      population: "Adults with erosive esophagitis.",
      n: "1024 (healing); 878 (maintenance)", intervention: "Vonoprazan 20 mg daily (healing); 10 or 20 mg (maintenance)", comparator: "Lansoprazole 30 mg (healing); 15 mg (maintenance)",
      findings: [
        { text: "Healing by week 8: noninferior, and superior on exploratory analysis (92.9% vs 84.6%; difference 8.3%, 95% CI 4.5–12.2%).", endpoint: "primary" },
        { text: "Maintenance at 24 weeks: noninferior and superior on secondary analysis (20 mg: difference 8.7%; 10 mg: 7.2%).", endpoint: "primary" },
        { text: "Benefit was seen mainly in LA grade C/D esophagitis (healing at week 2: difference 17.6%).", endpoint: "secondary" }
      ],
      significance: "First large Western trial of a P-CAB for erosive esophagitis.",
      impact: "Led to a role for P-CABs in severe esophagitis, while cost limits first-line use in milder disease.",
      limitations: "Compared with standard-dose, not double-dose, PPI; sponsor-funded.",
      keywords: "vonoprazan potassium-competitive acid blocker P-CAB lansoprazole erosive esophagitis healing maintenance PHALCON",
      related: [{ id: "lundell-1999", rel: "LA grading" }, { id: "moayyedi-2019", rel: "PPI safety" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "grant-2008", topic: "gerd", theme: "proc", year: 2008,
      title: "Minimal access surgery compared with medical management for chronic gastro-oesophageal reflux disease: UK collaborative randomised trial",
      acronym: "REFLUX", short: "REFLUX trial (Grant)", authors: "Grant AM, Wileman SM, Ramsay CR, et al.",
      journal: "BMJ", citation: "BMJ 2008;337:a2664",
      pmid: "19074946", doi: "10.1136/bmj.a2664",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2022 CPU (best practice advice 12): in proven GERD, laparoscopic fundoplication is an effective surgical option.",
      question: "Is laparoscopic fundoplication better than long-term drug therapy for chronic GERD?",
      population: "Documented GERD with symptoms >12 months at 21 UK hospitals; randomized plus parallel preference groups.",
      n: "357 randomized (453 preference)", intervention: "Laparoscopic fundoplication", comparator: "Optimized medical management",
      findings: [
        { text: "REFLUX quality-of-life score favored the surgical group at 12 months (difference 14.0, 95% CI 9.6–18.4; P<0.001).", endpoint: "primary" },
        { text: "At 12 months, 38% randomized to surgery (14% of those who had fundoplication) took reflux medication vs 90% in the medical group. Conversion 0.6%, no deaths.", endpoint: "secondary" }
      ],
      significance: "Pragmatic evidence that surgery improves quality of life over continued medication.",
      impact: "Supports offering fundoplication to selected patients with proven GERD.",
      limitations: "Only 62% randomized to surgery had fundoplication; open label; 12-month primary follow-up.",
      keywords: "REFLUX trial laparoscopic fundoplication Nissen surgery versus PPI quality of life UK",
      related: [{ id: "galmiche-2011", rel: "5-year comparison" }, { id: "spechler-2019", rel: "Refractory heartburn" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "galmiche-2011", topic: "gerd", theme: "proc", year: 2011,
      title: "Laparoscopic antireflux surgery vs esomeprazole treatment for chronic GERD: the LOTUS randomized clinical trial",
      acronym: "LOTUS", short: "LOTUS", authors: "Galmiche JP, Hatlebakk J, Attwood S, et al.",
      journal: "JAMA", citation: "JAMA 2011;305(19):1969–77",
      pmid: "21586712", doi: "10.1001/jama.2011.626",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Over 5 years, does optimized esomeprazole or laparoscopic antireflux surgery keep more patients in remission?",
      population: "Chronic GERD responding to acid suppression, academic hospitals in 11 European countries.",
      n: "554", intervention: "Laparoscopic antireflux surgery", comparator: "Esomeprazole 20–40 mg daily, dose-adjusted",
      findings: [
        { text: "Estimated 5-year remission: 92% with esomeprazole vs 85% with surgery (log-rank P=.048); not significant after best-case modeling of dropout.", endpoint: "primary" },
        { text: "Acid regurgitation was less common after surgery (2% vs 13%), but dysphagia (11% vs 5%), bloating (40% vs 28%) and flatulence (57% vs 40%) were more common.", endpoint: "secondary" }
      ],
      significance: "Both strategies kept most patients in remission for 5 years.",
      impact: "Frames surgery vs medication as a choice based on symptom profile and preference.",
      limitations: "Open label; exploratory; selected PPI responders; dropout over 5 years.",
      keywords: "LOTUS laparoscopic antireflux surgery LARS esomeprazole 5-year remission regurgitation dysphagia bloating",
      related: [{ id: "grant-2008", rel: "UK pragmatic trial" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "ganz-2013", topic: "gerd", theme: "proc", year: 2013,
      title: "Esophageal sphincter device for gastroesophageal reflux disease",
      acronym: "LINX", short: "Magnetic sphincter augmentation", authors: "Ganz RA, Peters JH, Horgan S, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2013;368(8):719–27",
      pmid: "23425164", doi: "10.1056/NEJMoa1205544",
      design: "obs", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2022 CPU (best practice advice 12): in proven GERD, magnetic sphincter augmentation is an effective surgical option.",
      question: "Is a magnetic device that augments the lower esophageal sphincter safe and effective?",
      population: "GERD with partial response to PPIs; single-group study without concurrent control.",
      n: "100", intervention: "Magnetic sphincter augmentation", comparator: "Baseline (before-and-after)",
      findings: [
        { text: "Acid exposure normalized or fell by ≥50% at 1 year in 64% (95% CI 54–73).", endpoint: "primary" },
        { text: "PPI use fell by ≥50% in 93%, and quality-of-life scores improved by ≥50% in 92%.", endpoint: "secondary" },
        { text: "Dysphagia in 68% postoperatively, 11% at 1 year and 4% at 3 years; device removed in 6.", endpoint: "other" }
      ],
      significance: "Introduced a reversible alternative to fundoplication.",
      impact: "Magnetic sphincter augmentation entered practice as an option for proven GERD.",
      limitations: "No control group; industry-funded; 3-year interim report.",
      keywords: "LINX magnetic sphincter augmentation device lower esophageal sphincter surgery",
      related: [{ id: "grant-2008", rel: "Fundoplication" }, { id: "hunter-2015", rel: "Endoscopic option" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "hunter-2015", topic: "gerd", theme: "proc", year: 2015,
      title: "Efficacy of transoral fundoplication vs omeprazole for treatment of regurgitation in a randomized controlled trial",
      acronym: "RESPECT", short: "TIF (RESPECT)", authors: "Hunter JG, Kahrilas PJ, Bell RC, et al.",
      journal: "Gastroenterology", citation: "Gastroenterology 2015;148(2):324–333.e5",
      pmid: "25448925", doi: "10.1053/j.gastro.2014.10.009",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ASGE 2025: in confirmed GERD with hiatal hernia ≤2 cm and Hill grade I–II meeting specific criteria, suggests evaluation for TIF as an alternative to chronic medical management. AGA 2022 CPU (advice 12): TIF effective in carefully selected patients.",
      question: "Does transoral fundoplication control regurgitation better than PPIs?",
      population: "Troublesome regurgitation despite daily PPI, confirmed GERD, hiatal hernia ≤2 cm.",
      n: "129", intervention: "Transoral fundoplication then 6 months placebo", comparator: "Sham procedure then 6 months omeprazole",
      findings: [
        { text: "Troublesome regurgitation eliminated in 67% after TIF vs 45% with omeprazole (P=.023).", endpoint: "primary" },
        { text: "Acid exposure fell after TIF (9.3% to 6.3%; P<.001) but not after sham. Severe complications were rare (3 vs 1).", endpoint: "secondary" }
      ],
      significance: "Sham-controlled evidence for an incisionless endoscopic antireflux procedure.",
      impact: "TIF is an option for selected patients with small hernias.",
      limitations: "6-month follow-up; small hernias only; acid exposure often not normalized.",
      keywords: "RESPECT transoral incisionless fundoplication TIF EsophyX regurgitation sham endoscopic",
      related: [{ id: "ganz-2013", rel: "Device alternative" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Acronym from the trial's common name; not stated in the abstract." }
    },
    {
      id: "spechler-2019", topic: "gerd", theme: "proc", year: 2019,
      title: "Randomized trial of medical versus surgical treatment for refractory heartburn",
      acronym: "", short: "Refractory heartburn", authors: "Spechler SJ, Hunter JG, Jones KM, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2019;381(16):1513–1523",
      pmid: "31618539", doi: "10.1056/NEJMoa1811424",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2022 CPU (advice 12 and 14): laparoscopic fundoplication is effective in proven GERD, and candidacy for invasive antireflux procedures requires confirmatory evidence of pathologic GERD.",
      question: "For PPI-refractory heartburn, is surgery or medical therapy better?",
      population: "Veterans referred for PPI-refractory heartburn; randomized only if a full workup showed reflux-related heartburn.",
      n: "366 enrolled; 78 randomized", intervention: "Laparoscopic Nissen fundoplication", comparator: "Omeprazole + baclofen (± desipramine), or omeprazole + placebo",
      findings: [
        { text: "Treatment success at 1 year: surgery 67% vs active medical 28% (P=0.007) vs control medical 12% (P<0.001).", endpoint: "primary" },
        { text: "Of 366 enrolled, 99 had functional heartburn and 42 responded to 2 weeks of twice-daily omeprazole; only 78 had truly refractory reflux-related heartburn.", endpoint: "secondary" }
      ],
      significance: "Showed most 'refractory' heartburn is not reflux, and that surgery helps the minority who have proven reflux-related symptoms.",
      impact: "Reinforced systematic testing before antireflux surgery.",
      limitations: "Small randomized group; mostly men; VA setting.",
      keywords: "refractory heartburn PPI-refractory Nissen fundoplication baclofen desipramine functional heartburn VA",
      related: [{ id: "gyawali-2018", rel: "Objective testing" }, { id: "grant-2008", rel: "Surgery vs medication" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "lagergren-1999", topic: "gerd", theme: "be", year: 1999,
      title: "Symptomatic gastroesophageal reflux as a risk factor for esophageal adenocarcinoma",
      acronym: "", short: "Reflux and adenocarcinoma (Lagergren)", authors: "Lagergren J, Bergström R, Lindgren A, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 1999;340(11):825–31",
      pmid: "10080844", doi: "10.1056/NEJM199903183401101",
      design: "obs", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Is reflux a risk factor for adenocarcinoma of the esophagus and gastric cardia?",
      population: "Nationwide population-based case-control study in Sweden, 1995–1997.",
      n: "189 esophageal + 262 cardia adenocarcinomas; 820 controls", intervention: "Recurrent reflux symptoms", comparator: "No reflux symptoms",
      findings: [
        { text: "Recurrent reflux symptoms: odds ratio 7.7 (95% CI 5.3–11.4) for esophageal adenocarcinoma and 2.0 for cardia adenocarcinoma.", endpoint: "primary" },
        { text: "Long-standing, severe symptoms: odds ratio 43.5 for esophageal adenocarcinoma. Reflux was not associated with squamous-cell carcinoma.", endpoint: "secondary" }
      ],
      significance: "Established a strong, probably causal link between reflux and esophageal adenocarcinoma.",
      impact: "Underpins chronic GERD as a criterion for Barrett's screening.",
      limitations: "Case-control design with recalled symptoms.",
      keywords: "esophageal adenocarcinoma reflux risk factor case-control Sweden cardia",
      related: [{ id: "hvidjensen-2011", rel: "Cancer risk in Barrett's" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "shaheen-2009", topic: "gerd", theme: "be", year: 2009,
      title: "Radiofrequency ablation in Barrett's esophagus with dysplasia",
      acronym: "AIM Dysplasia", short: "RFA for dysplastic Barrett's", authors: "Shaheen NJ, Sharma P, Overholt BF, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2009;360(22):2277–88",
      pmid: "19474425", doi: "10.1056/NEJMoa0808145",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2024: strong recommendation for endoscopic eradication therapy in Barrett's with high-grade dysplasia; ESGE 2023: ablation for confirmed high-grade dysplasia without visible lesions (strong recommendation).",
      question: "Can radiofrequency ablation eradicate dysplastic Barrett's and reduce progression?",
      population: "Dysplastic Barrett's, randomized 2:1, stratified by dysplasia grade and length.",
      n: "127", intervention: "Radiofrequency ablation", comparator: "Sham procedure",
      findings: [
        { text: "Complete eradication of dysplasia at 12 months: low-grade 90.5% vs 22.7%; high-grade 81.0% vs 19.0% (both P<0.001).", endpoint: "primary" },
        { text: "Complete eradication of intestinal metaplasia 77.4% vs 2.3%. Less progression (3.6% vs 16.3%) and fewer cancers (1.2% vs 9.3%).", endpoint: "secondary" },
        { text: "Stricture in 6.0% after ablation; more chest pain than sham.", endpoint: "other" }
      ],
      significance: "First sham-controlled trial showing ablation eradicates dysplastic Barrett's.",
      impact: "Made endoscopic eradication standard for high-grade dysplasia.",
      limitations: "12-month primary endpoint; small numbers of cancer events.",
      keywords: "AIM dysplasia radiofrequency ablation RFA Barrett's high-grade low-grade dysplasia sham endoscopic eradication",
      related: [{ id: "phoa-2014", rel: "Low-grade dysplasia" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Acronym from the trial's common name; not stated in the abstract." }
    },
    {
      id: "hvidjensen-2011", topic: "gerd", theme: "be", year: 2011,
      title: "Incidence of adenocarcinoma among patients with Barrett's esophagus",
      acronym: "", short: "Danish Barrett's cohort", authors: "Hvid-Jensen F, Pedersen L, Drewes AM, et al.",
      journal: "N Engl J Med", citation: "N Engl J Med 2011;365(15):1375–83",
      pmid: "21995385", doi: "10.1056/NEJMoa1103042",
      design: "cohort", landmark: true, practiceChanging: false, pcBasis: "",
      question: "What is the true cancer risk in Barrett's esophagus?",
      population: "All patients with Barrett's in Denmark, 1992–2009 (pathology and cancer registries); median follow-up 5.2 years.",
      n: "11,028", intervention: "Barrett's esophagus", comparator: "General population",
      findings: [
        { text: "Annual risk of esophageal adenocarcinoma 0.12% (95% CI 0.09–0.15), or 1.2 per 1000 person-years after the first year; relative risk 11.3.", endpoint: "primary" },
        { text: "Low-grade dysplasia at index: 5.1 per 1000 person-years; no dysplasia: 1.0 per 1000 person-years.", endpoint: "secondary" }
      ],
      significance: "Showed the absolute risk is much lower than the assumed 0.5% that surveillance intervals were based on.",
      impact: "Fed into longer surveillance intervals and risk stratification for nondysplastic Barrett's.",
      limitations: "Registry data; Barrett's definition and biopsy practices varied.",
      keywords: "Barrett's esophagus cancer incidence annual risk 0.12% Denmark cohort surveillance",
      related: [{ id: "lagergren-1999", rel: "Reflux and cancer" }, { id: "phoa-2014", rel: "Dysplasia raises risk" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {
      id: "phoa-2014", topic: "gerd", theme: "be", year: 2014,
      title: "Radiofrequency ablation vs endoscopic surveillance for patients with Barrett esophagus and low-grade dysplasia: a randomized clinical trial",
      acronym: "SURF", short: "RFA for low-grade dysplasia", authors: "Phoa KN, van Vilsteren FG, Weusten BL, et al.",
      journal: "JAMA", citation: "JAMA 2014;311(12):1209–17",
      pmid: "24668102", doi: "10.1001/jama.2014.2511",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "ESGE 2023: offer ablation for low-grade dysplasia on at least two endoscopies confirmed by a second pathologist (strong recommendation, high-level evidence); AGA 2024: conditional recommendation for endoscopic eradication in low-grade dysplasia.",
      question: "Does ablation reduce progression in confirmed low-grade dysplasia?",
      population: "Barrett's with confirmed low-grade dysplasia at 9 European sites.",
      n: "136", intervention: "Radiofrequency ablation (up to 5 sessions)", comparator: "Endoscopic surveillance",
      findings: [
        { text: "Progression to high-grade dysplasia or cancer over 3 years: 1.5% vs 26.5% (risk reduction 25.0%, P<.001).", endpoint: "primary" },
        { text: "Progression to adenocarcinoma 1.5% vs 8.8% (P=.03). Complete eradication of dysplasia 92.6% vs 27.9%.", endpoint: "secondary" },
        { text: "Treatment-related adverse events 19.1%; stricture in 11.8%, all dilated. Stopped early for superiority.", endpoint: "other" }
      ],
      significance: "Showed ablation prevents progression in confirmed low-grade dysplasia.",
      impact: "Supports offering ablation, rather than surveillance alone, for confirmed low-grade dysplasia.",
      limitations: "Stopped early; expert centers and expert-confirmed pathology; progression rate in controls higher than in many cohorts.",
      keywords: "SURF radiofrequency ablation low-grade dysplasia Barrett's surveillance progression randomized",
      related: [{ id: "shaheen-2009", rel: "Dysplasia trial" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Acronym from the trial's common name; not stated in the abstract." }
    },
    {
      id: "jankowski-2018", topic: "gerd", theme: "be", year: 2018,
      title: "Esomeprazole and aspirin in Barrett's oesophagus (AspECT): a randomised factorial trial",
      acronym: "AspECT", short: "AspECT", authors: "Jankowski JAZ, de Caestecker J, Love SB, et al.",
      journal: "Lancet", citation: "Lancet 2018;392(10145):400–408",
      pmid: "30057104", doi: "10.1016/S0140-6736(18)31388-6",
      design: "rct", landmark: true, practiceChanging: false, pcBasis: "",
      question: "Do high-dose PPI and aspirin improve outcomes in Barrett's?",
      population: "Barrett's ≥1 cm at 84 UK centers and 1 in Canada; 2 × 2 factorial, unblinded.",
      n: "2557", intervention: "Esomeprazole 40 mg twice daily; aspirin 300–325 mg daily", comparator: "Esomeprazole 20 mg daily; no aspirin",
      findings: [
        { text: "High-dose PPI was superior to low-dose for the composite of death, adenocarcinoma or high-grade dysplasia (time ratio 1.27, 95% CI 1.01–1.58; p=0.038).", endpoint: "primary" },
        { text: "Aspirin was not significantly better than no aspirin (time ratio 1.24, p=0.068); high-dose PPI plus aspirin had the strongest effect (time ratio 1.59).", endpoint: "secondary" }
      ],
      significance: "Largest chemoprevention trial in Barrett's.",
      impact: "Daily PPI is recommended in Barrett's, but guidelines have not adopted high-dose PPI or aspirin for chemoprevention.",
      limitations: "Unblinded; composite endpoint driven partly by all-cause mortality. A correction was published (Lancet 2018;392:2552).",
      keywords: "AspECT esomeprazole aspirin chemoprevention Barrett's high-dose PPI factorial trial",
      related: [{ id: "hvidjensen-2011", rel: "Baseline risk" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "Correction: PMID 30563642." }
    },
    {
      id: "fitzgerald-2020", topic: "gerd", theme: "be", year: 2020,
      title: "Cytosponge-trefoil factor 3 versus usual care to identify Barrett's oesophagus in a primary care setting: a multicentre, pragmatic, randomised controlled trial",
      acronym: "BEST3", short: "Cytosponge screening (BEST3)", authors: "Fitzgerald RC, di Pietro M, O'Donovan M, et al.",
      journal: "Lancet", citation: "Lancet 2020;396(10247):333–344",
      pmid: "32738955", doi: "10.1016/S0140-6736(20)31099-0",
      design: "rct", landmark: true, practiceChanging: true,
      pcBasis: "AGA 2022 CPU (best practice advice 2): nonendoscopic cell-collection devices may be considered to screen for Barrett's. ACG 2022 broadened acceptable screening modalities to include nonendoscopic methods.",
      question: "Does offering a swallowed cell-collection test in primary care find more Barrett's?",
      population: "Adults ≥50 years on acid suppressants for reflux >6 months without endoscopy in 5 years, 109 English general practices.",
      n: "13,514", intervention: "Offer of Cytosponge-TFF3, endoscopy if positive", comparator: "Usual care",
      findings: [
        { text: "Barrett's diagnosed in 140 (2%) vs 13 (<1%) over about 12 months (absolute difference 18.3 per 1000 person-years; adjusted rate ratio 10.6).", endpoint: "primary" },
        { text: "Nine dysplastic Barrett's or stage I cancers in the intervention group vs none with usual care. Of 1654 who swallowed the device, 221 had endoscopy and 131 had Barrett's or cancer.", endpoint: "secondary" }
      ],
      significance: "First randomized evidence that nonendoscopic screening increases Barrett's detection.",
      impact: "Nonendoscopic devices entered guidance as a screening option.",
      limitations: "Only 39% of those offered expressed interest; no data on cancer mortality; generates extra endoscopies including false positives.",
      keywords: "BEST3 Cytosponge TFF3 nonendoscopic screening Barrett's primary care capsule sponge",
      related: [{ id: "lagergren-1999", rel: "Reflux and cancer" }],
      verification: { status: "verified", date: "2026-12-17", source: "PubMed record and abstract", note: "" }
    },
    {"id": "guyatt-1992", "topic": "ida", "theme": "dx", "year": 1992, "title": "Laboratory diagnosis of iron-deficiency anemia: an overview", "acronym": "", "short": "Ferritin overview (Guyatt)", "authors": "Guyatt GH, Oxman AD, Ali M, et al.", "journal": "J Gen Intern Med", "citation": "J Gen Intern Med 1992;7(2):145–53", "pmid": "1487761", "doi": "10.1007/BF02598003", "design": "meta", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Which laboratory test best diagnoses iron deficiency anemia?", "population": "Studies comparing laboratory tests with bone marrow iron in anemic patients.", "n": "Pooled studies", "intervention": "Ferritin, transferrin saturation, MCV, other indices", "comparator": "Bone marrow iron stores", "findings": [{"text": "Serum ferritin was by far the most powerful test (area under the ROC curve 0.95).", "endpoint": "primary"}, {"text": "Test properties differed in inflammatory, liver or neoplastic disease; likelihood-ratio lines were built for each population.", "endpoint": "secondary"}], "significance": "Established ferritin as the key test for iron deficiency.", "impact": "Ferritin thresholds anchor diagnostic pathways.", "limitations": "Older assays; pooled heterogeneous studies.", "keywords": "ferritin iron deficiency anemia diagnosis bone marrow likelihood ratio", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": "A correction notice is listed in PubMed. Correction: PMID None."}},
    {"id": "stoffel-2017", "topic": "ida", "theme": "tx", "year": 2017, "title": "Iron absorption from oral iron supplements given on consecutive versus alternate days and as single morning doses versus twice-daily split dosing in iron-depleted women: two open-label, randomised controlled trials", "acronym": "", "short": "Alternate-day oral iron", "authors": "Stoffel NU, Cercamondi CI, Brittenham G, et al.", "journal": "Lancet Haematol", "citation": "Lancet Haematol 2017;4(11):e524–e533", "pmid": "29032957", "doi": "10.1016/S2352-3026(17)30182-5", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2024 CPU (best practice advice 2): give oral iron once a day at most; every-other-day dosing may be better tolerated with similar or equal absorption.", "question": "Is iron absorbed better when given on alternate days or once rather than split doses?", "population": "Iron-depleted young women; two open-label RCTs with isotope-labeled iron.", "n": "40 + 20", "intervention": "Alternate-day iron; single morning dose", "comparator": "Consecutive-day iron; twice-daily split dosing", "findings": [{"text": "Cumulative fractional absorption 21.8% with alternate-day vs 16.3% with consecutive-day dosing (p=0.0013); total iron absorbed 175.3 vs 131.0 mg.", "endpoint": "primary"}, {"text": "Serum hepcidin was higher with consecutive-day dosing during the first 14 days. Twice-daily split dosing did not increase absorption over once daily.", "endpoint": "secondary"}], "significance": "Showed hepcidin limits absorption from daily iron.", "impact": "Supports once-daily or alternate-day dosing.", "limitations": "Small, short-term absorption studies in women; not hemoglobin outcomes.", "keywords": "oral iron alternate day dosing hepcidin absorption ferrous sulfate", "related": [{"id": "evstatiev-2011", "rel": "IV alternative"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "evstatiev-2011", "topic": "ida", "theme": "tx", "year": 2011, "title": "FERGIcor, a randomized controlled trial on ferric carboxymaltose for iron deficiency anemia in inflammatory bowel disease", "acronym": "FERGIcor", "short": "FERGIcor (IV iron in IBD)", "authors": "Evstatiev R, Marteau P, Iqbal T, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2011;141(3):846–853.e1–2", "pmid": "21699794", "doi": "10.1053/j.gastro.2011.06.005", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2024 CPU (advice 5 and 9): prefer IV formulations that replace the deficit in 1 or 2 infusions; give IV iron in IBD with active inflammation and compromised absorption.", "question": "Is a simple ferric carboxymaltose regimen better than Ganzoni-calculated iron sucrose in IBD?", "population": "IBD with iron deficiency anemia.", "n": "485 (475 analyzed)", "intervention": "Ferric carboxymaltose, fixed simplified dosing", "comparator": "Iron sucrose, Ganzoni-calculated dose", "findings": [{"text": "Hemoglobin response 65.8% vs 53.6% (difference 12.2%, P=.004); normalization 72.8% vs 61.8%.", "endpoint": "primary"}, {"text": "Both improved quality of life by week 12; dosing deviations were more frequent with iron sucrose.", "endpoint": "secondary"}], "significance": "Simpler high-dose IV iron worked better than calculated multi-dose regimens.", "impact": "Favors fewer, larger IV iron infusions.", "limitations": "Open label; industry funded.", "keywords": "FERGIcor ferric carboxymaltose iron sucrose IBD anemia Ganzoni intravenous iron", "related": [{"id": "stoffel-2017", "rel": "Oral dosing"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "pennazio-2004", "topic": "ida", "theme": "sb", "year": 2004, "title": "Outcome of patients with obscure gastrointestinal bleeding after capsule endoscopy: report of 100 consecutive cases", "acronym": "", "short": "Capsule endoscopy for obscure bleeding", "authors": "Pennazio M, Santucci R, Rondonotti E, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2004;126(3):643–53", "pmid": "14988816", "doi": "10.1053/j.gastro.2003.11.057", "design": "cohort", "landmark": true, "practiceChanging": true, "pcBasis": "ESGE 2023 (MR1–MR2): capsule endoscopy first line for suspected small-bowel bleeding, ideally within 48 hours of overt bleeding (strong recommendations).", "question": "What does capsule endoscopy find in obscure GI bleeding, and when is it most useful?", "population": "100 consecutive patients with obscure GI bleeding, grouped by bleeding pattern.", "n": "100", "intervention": "Capsule endoscopy", "comparator": "Final diagnosis on follow-up", "findings": [{"text": "Positive findings in 92.3% with ongoing overt bleeding vs 12.9% with previous overt bleeding and 44.2% with occult bleeding.", "endpoint": "primary"}, {"text": "Sensitivity 88.9%, specificity 95%. Capsule retention in 5 patients (surgery in 4).", "endpoint": "secondary"}], "significance": "Showed timing of capsule endoscopy drives its yield.", "impact": "Supports early capsule after overt bleeding.", "limitations": "Single series; outcomes partly from follow-up.", "keywords": "capsule endoscopy obscure gastrointestinal bleeding yield angiodysplasia timing", "related": [{"id": "yamamoto-2001", "rel": "Therapy after capsule"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "yamamoto-2001", "topic": "ida", "theme": "sb", "year": 2001, "title": "Total enteroscopy with a nonsurgical steerable double-balloon method", "acronym": "", "short": "Double-balloon enteroscopy", "authors": "Yamamoto H, Sekine Y, Sato Y, et al.", "journal": "Gastrointest Endosc", "citation": "Gastrointest Endosc 2001;53(2):216–20", "pmid": "11174299", "doi": "10.1067/mge.2001.112181", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Can a double-balloon method give endoscopic access to the whole small bowel?", "population": "First clinical use in 4 patients.", "n": "4", "intervention": "Double-balloon method", "comparator": "—", "findings": [{"text": "The endoscope reached 30–50 cm beyond the ligament of Treitz in 3 patients and beyond the ileocecal valve in the fourth.", "endpoint": "primary"}], "significance": "Introduced device-assisted enteroscopy.", "impact": "Deep enteroscopy is now used to confirm and treat capsule findings.", "limitations": "Technical report in 4 patients.", "keywords": "double-balloon enteroscopy device-assisted deep enteroscopy small bowel", "related": [{"id": "pennazio-2004", "rel": "Capsule first"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chen-2023", "topic": "ida", "theme": "sb", "year": 2023, "title": "Thalidomide for Recurrent Bleeding Due to Small-Intestinal Angiodysplasia", "acronym": "", "short": "Thalidomide for angiodysplasia bleeding", "authors": "Chen H, Wu S, Tang M, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2023;389(18):1649–1659", "pmid": "37913505", "doi": "10.1056/NEJMoa2303706", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does thalidomide reduce recurrent bleeding from small-intestinal angiodysplasia?", "population": "Recurrent bleeding from small-intestinal angiodysplasia; multicenter, placebo-controlled.", "n": "150", "intervention": "Thalidomide 100 mg or 50 mg daily", "comparator": "Placebo", "findings": [{"text": "Effective response 68.6% (100 mg) and 51.0% (50 mg) vs 16.0% with placebo (P<0.001).", "endpoint": "primary"}, {"text": "More adverse events with thalidomide: constipation, somnolence, limb numbness, edema, dizziness, raised liver enzymes.", "endpoint": "other"}], "significance": "First large placebo-controlled trial of a drug for angiodysplasia bleeding.", "impact": "Medical therapy is still reserved for refractory cases in US guidance.", "limitations": "Single country; adverse effects; durability after stopping uncertain.", "keywords": "thalidomide angiodysplasia angioectasia small bowel bleeding recurrent", "related": [{"id": "pennazio-2004", "rel": "Finding the lesion"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "kagalwalla-2006", "topic": "dys", "theme": "diet", "year": 2006, "title": "Effect of six-food elimination diet on clinical and histologic outcomes in eosinophilic esophagitis", "acronym": "", "short": "Six-food elimination diet", "authors": "Kagalwalla AF, Sentongo TA, Ritz S, et al.", "journal": "Clin Gastroenterol Hepatol", "citation": "Clin Gastroenterol Hepatol 2006;4(9):1097–102", "pmid": "16860614", "doi": "10.1016/j.cgh.2006.05.026", "design": "cohort", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2025: empiric diet elimination is a recommended treatment for EoE.", "question": "Does removing six common food groups control EoE in children?", "population": "Children with EoE; six-food elimination diet compared with historical elemental-diet patients.", "n": "35 SFED; 25 elemental", "intervention": "Six-food elimination diet", "comparator": "Elemental diet", "findings": [{"text": "Significant improvement (≤10 eosinophils/hpf) in 74% with six-food elimination vs 88% with elemental diet.", "endpoint": "primary"}, {"text": "Peak eosinophils fell from 80.2 to 13.6/hpf with six-food elimination.", "endpoint": "secondary"}], "significance": "Made empiric elimination diets a practical first-line option.", "impact": "Led to less restrictive step-up diets.", "limitations": "Observational, nonrandomized comparison; pediatric single center.", "keywords": "six-food elimination diet SFED EoE children elemental diet", "related": [{"id": "dellon-2018", "rel": "Diagnostic criteria"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "dellon-2018", "topic": "dys", "theme": "dx", "year": 2018, "title": "Updated International Consensus Diagnostic Criteria for Eosinophilic Esophagitis: Proceedings of the AGREE Conference", "acronym": "AGREE", "short": "AGREE diagnostic criteria", "authors": "Dellon ES, Liacouras CA, Molina-Infante J, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2018;155(4):1022–1033.e10", "pmid": "30009819", "doi": "10.1053/j.gastro.2018.07.009", "design": "consensus", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Should a PPI trial remain part of the diagnosis of EoE?", "population": "International consensus conference, 14 countries; gastroenterology, allergy and pathology.", "n": "—", "intervention": "Updated diagnostic algorithm", "comparator": "Prior criteria requiring a PPI trial", "findings": [{"text": "Removed the PPI-trial requirement; PPIs reclassified as a treatment.", "endpoint": "primary"}, {"text": "Diagnosis: symptoms of esophageal dysfunction, ≥15 eosinophils per high-power field (about 60/mm²) and assessment for other causes.", "endpoint": "secondary"}], "significance": "Unified diagnosis of EoE and PPI-responsive esophageal eosinophilia.", "impact": "Basis for current guideline definitions.", "limitations": "Expert consensus.", "keywords": "AGREE consensus EoE diagnosis 15 eosinophils PPI-responsive esophageal eosinophilia", "related": [{"id": "kagalwalla-2006", "rel": "Diet therapy"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "lucendo-2019", "topic": "dys", "theme": "drug", "year": 2019, "title": "Efficacy of Budesonide Orodispersible Tablets as Induction Therapy for Eosinophilic Esophagitis in a Randomized Placebo-Controlled Trial", "acronym": "", "short": "Budesonide orodispersible tablet", "authors": "Lucendo AJ, Miehlke S, Schlag C, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2019;157(1):74–86.e15", "pmid": "30922997", "doi": "10.1053/j.gastro.2019.03.025", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2025: topical steroids are a recommended treatment for EoE.", "question": "Does a budesonide tablet designed for the esophagus induce remission in EoE?", "population": "Adults with active EoE; double-blind, placebo-controlled.", "n": "88", "intervention": "Budesonide orodispersible tablet 1 mg twice daily", "comparator": "Placebo", "findings": [{"text": "Complete clinical and histologic remission at 6 weeks: 58% vs 0% (P<.0001).", "endpoint": "primary"}, {"text": "Histologic remission 93% vs 0%; 85% in remission after 12 weeks. Mild candidiasis in 5%.", "endpoint": "secondary"}], "significance": "First esophageal-targeted steroid formulation shown in a phase 3 trial.", "impact": "Approved in Europe as an EoE treatment.", "limitations": "6-week primary endpoint; adults only.", "keywords": "budesonide orodispersible tablet BOT topical steroid EoE remission", "related": [{"id": "dellon-2022", "rel": "Biologic option"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "dellon-2022", "topic": "dys", "theme": "drug", "year": 2022, "title": "Dupilumab in Adults and Adolescents with Eosinophilic Esophagitis", "acronym": "", "short": "Dupilumab for EoE", "authors": "Dellon ES, Rothenberg ME, Collins MH, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2022;387(25):2317–2330", "pmid": "36546624", "doi": "10.1056/NEJMoa2205982", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2025: a biologic is among the recommended treatments for EoE.", "question": "Does dupilumab improve histology and dysphagia in EoE?", "population": "Adults and adolescents with EoE; 3-part phase 3 trial.", "n": "81 (Part A); 240 (Part B)", "intervention": "Dupilumab 300 mg weekly or every 2 weeks", "comparator": "Placebo", "findings": [{"text": "Histologic remission: Part A 60% weekly vs 5% placebo; Part B 59% weekly and 60% every 2 weeks vs 6% placebo.", "endpoint": "primary"}, {"text": "Dysphagia symptom scores improved with weekly dosing compared with placebo.", "endpoint": "secondary"}], "significance": "First biologic proven for EoE.", "impact": "Dupilumab is now an approved EoE therapy.", "limitations": "Symptom benefit shown only for weekly dosing under hierarchical testing.", "keywords": "dupilumab IL-4 IL-13 biologic EoE LIBERTY", "related": [{"id": "lucendo-2019", "rel": "Topical steroids"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "kliewer-2023", "topic": "dys", "theme": "egid", "year": 2023, "title": "Benralizumab for eosinophilic gastritis: a single-site, randomised, double-blind, placebo-controlled, phase 2 trial", "acronym": "", "short": "Benralizumab for eosinophilic gastritis", "authors": "Kliewer KL, Murray-Petzold C, Collins MH, et al.", "journal": "Lancet Gastroenterol Hepatol", "citation": "Lancet Gastroenterol Hepatol 2023;8(9):803–815", "pmid": "37336228", "doi": "10.1016/S2468-1253(23)00145-0", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does eosinophil depletion with benralizumab treat eosinophilic gastritis?", "population": "Single-site phase 2 trial, mean age 19.5 years.", "n": "26", "intervention": "Benralizumab", "comparator": "Placebo", "findings": [{"text": "Histologic remission at week 12: 77% vs 8% (p=0.0010).", "endpoint": "primary"}, {"text": "Gastric eosinophil counts and histology scores improved more with benralizumab.", "endpoint": "secondary"}], "significance": "Showed eosinophils can be cleared from the stomach with an anti-IL-5 receptor antibody.", "impact": "Basis for larger trials in eosinophilic GI disease beyond the esophagus.", "limitations": "Small single-site phase 2 study.", "keywords": "benralizumab eosinophilic gastritis EGID IL-5 receptor biologic", "related": [{"id": "dellon-2022", "rel": "Biologics in EoE"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "pasricha-1995", "topic": "achal", "theme": "tx", "year": 1995, "title": "Intrasphincteric botulinum toxin for the treatment of achalasia", "acronym": "", "short": "Botulinum toxin for achalasia", "authors": "Pasricha PJ, Ravich WJ, Hendrix TR, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 1995;332(12):774–8", "pmid": "7862180", "doi": "10.1056/NEJM199503233321203", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does intrasphincteric botulinum toxin relieve achalasia?", "population": "Achalasia; double-blind, placebo-controlled.", "n": "21 toxin (plus placebo group)", "intervention": "Botulinum toxin injection into the LES", "comparator": "Saline placebo", "findings": [{"text": "Symptom score fell 5.4 points vs 0.5 with placebo at 1 week (P=0.001); LES pressure fell 33% vs rose 12%.", "endpoint": "primary"}, {"text": "19 of 21 improved initially; 14 still in remission at 6 months.", "endpoint": "secondary"}], "significance": "Introduced a simple low-risk option.", "impact": "Used for patients unfit for dilation or myotomy.", "limitations": "Small; effect wanes and often needs repeat injection.", "keywords": "botulinum toxin botox achalasia lower esophageal sphincter", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "pandolfino-2008", "topic": "achal", "theme": "dx", "year": 2008, "title": "Achalasia: a new clinically relevant classification by high-resolution manometry", "acronym": "", "short": "Achalasia subtypes (HRM)", "authors": "Pandolfino JE, Kwiatek MA, Nealis T, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2008;135(5):1526–33", "pmid": "18722376", "doi": "10.1053/j.gastro.2008.07.022", "design": "retro", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2024 CPU (best practice advice 2) and SAGES 2024 choose treatment by subtype: POEM preferred for type III achalasia.", "question": "Do manometric subtypes of achalasia predict treatment response?", "population": "Newly diagnosed achalasia on high-resolution manometry.", "n": "99 (83 with follow-up)", "intervention": "Classification into types I, II, III", "comparator": "—", "findings": [{"text": "Type II responded best to any therapy (botulinum 71%, dilation 91%, Heller 100%); type I 56% and type III 29% overall.", "endpoint": "primary"}, {"text": "Type III and pre-treatment esophageal dilatation predicted poor response.", "endpoint": "secondary"}], "significance": "Created the subtype classification used in the Chicago Classification.", "impact": "Treatment is now chosen partly by subtype.", "limitations": "Single center, retrospective treatment outcomes.", "keywords": "achalasia type I II III high-resolution manometry Chicago classification", "related": [{"id": "ponds-2019", "rel": "Treatment trials"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "boeckxstaens-2011", "topic": "achal", "theme": "tx", "year": 2011, "title": "Pneumatic dilation versus laparoscopic Heller's myotomy for idiopathic achalasia", "acronym": "", "short": "Dilation vs Heller (European trial)", "authors": "Boeckxstaens GE, Annese V, des Varannes SB, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2011;364(19):1807–16", "pmid": "21561346", "doi": "10.1056/NEJMoa1010502", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2024 CPU (best practice advice 2): POEM, laparoscopic Heller myotomy and pneumatic dilation are effective for type I and II achalasia, chosen by shared decision making.", "question": "Is pneumatic dilation as good as laparoscopic Heller myotomy?", "population": "Idiopathic achalasia; European multicenter.", "n": "201", "intervention": "Pneumatic dilation", "comparator": "Laparoscopic Heller myotomy with Dor fundoplication", "findings": [{"text": "Success at 2 years: 86% dilation vs 90% Heller (P=0.46).", "endpoint": "primary"}, {"text": "No difference in LES pressure, esophageal emptying or quality of life at 2 years.", "endpoint": "secondary"}], "significance": "Showed graded dilation and surgery perform similarly.", "impact": "Both remain first-line options.", "limitations": "Dilation protocol allowed repeat dilations.", "keywords": "pneumatic dilation Heller myotomy achalasia European trial", "related": [{"id": "werner-2019", "rel": "POEM vs Heller"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "inoue-2010", "topic": "achal", "theme": "poem", "year": 2010, "title": "Peroral endoscopic myotomy (POEM) for esophageal achalasia", "acronym": "POEM", "short": "First POEM series", "authors": "Inoue H, Minami H, Kobayashi Y, et al.", "journal": "Endoscopy", "citation": "Endoscopy 2010;42(4):265–71", "pmid": "20354937", "doi": "10.1055/s-0029-1244080", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is peroral endoscopic myotomy feasible and effective?", "population": "First patients treated with POEM.", "n": "17", "intervention": "POEM", "comparator": "Baseline", "findings": [{"text": "Dysphagia score fell from 10 to 1.3 and LES pressure from 52.4 to 19.9 mmHg.", "endpoint": "primary"}, {"text": "No serious complications; one patient had reflux esophagitis (LA B) controlled with PPI.", "endpoint": "other"}], "significance": "Introduced endoscopic myotomy.", "impact": "Led to randomized trials and wide adoption.", "limitations": "Small, short follow-up.", "keywords": "POEM peroral endoscopic myotomy first series Inoue", "related": [{"id": "ponds-2019", "rel": "vs dilation"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "ponds-2019", "topic": "achal", "theme": "poem", "year": 2019, "title": "Effect of Peroral Endoscopic Myotomy vs Pneumatic Dilation on Symptom Severity and Treatment Outcomes Among Treatment-Naive Patients With Achalasia: A Randomized Clinical Trial", "acronym": "", "short": "POEM vs pneumatic dilation", "authors": "Ponds FA, Fockens P, Lei A, et al.", "journal": "JAMA", "citation": "JAMA 2019;322(2):134–144", "pmid": "31287522", "doi": "10.1001/jama.2019.8859", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "SAGES 2024: conditional recommendation for POEM over pneumatic dilation.", "question": "Is POEM better than pneumatic dilation for treatment-naive achalasia?", "population": "Treatment-naive achalasia; multicenter.", "n": "133", "intervention": "POEM", "comparator": "Pneumatic dilation", "findings": [{"text": "Treatment success at 2 years: 92% vs 54% (difference 38%, P<.001).", "endpoint": "primary"}, {"text": "Reflux esophagitis was more common after POEM.", "endpoint": "other"}], "significance": "First RCT showing POEM beats dilation.", "impact": "POEM became a first-line choice.", "limitations": "Dilation protocol limited to 2 sessions; reflux trade-off.", "keywords": "POEM pneumatic dilation randomized achalasia", "related": [{"id": "werner-2019", "rel": "vs Heller"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "werner-2019", "topic": "achal", "theme": "poem", "year": 2019, "title": "Endoscopic or Surgical Myotomy in Patients with Idiopathic Achalasia", "acronym": "", "short": "POEM vs Heller myotomy", "authors": "Werner YB, Hakanson B, Martinek J, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2019;381(23):2219–2229", "pmid": "31800987", "doi": "10.1056/NEJMoa1905380", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2024 CPU (advice 2): POEM, Heller and dilation are effective for type I/II achalasia; SAGES 2024: either POEM with PPI or Heller with fundoplication.", "question": "Is POEM noninferior to laparoscopic Heller myotomy with Dor fundoplication?", "population": "Idiopathic achalasia; European multicenter.", "n": "221", "intervention": "POEM", "comparator": "Laparoscopic Heller myotomy plus Dor fundoplication", "findings": [{"text": "Clinical success at 2 years 83.0% vs 81.7% (noninferior).", "endpoint": "primary"}, {"text": "Serious adverse events 2.7% vs 7.3%; reflux esophagitis more frequent after POEM.", "endpoint": "secondary"}], "significance": "Established POEM as equivalent to surgery.", "impact": "Shared decision between POEM and Heller.", "limitations": "2-year outcomes; reflux trade-off.", "keywords": "POEM Heller myotomy Dor fundoplication noninferiority", "related": [{"id": "boeckxstaens-2011", "rel": "Dilation vs Heller"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "cameron-1986", "topic": "hh", "theme": "clin", "year": 1986, "title": "Linear gastric erosion. A lesion associated with large diaphragmatic hernia and chronic blood loss anemia", "acronym": "", "short": "Cameron lesions", "authors": "Cameron AJ, Higgins JA", "journal": "Gastroenterology", "citation": "Gastroenterology 1986;91(2):338–42", "pmid": "3487479", "doi": "", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "What mucosal lesions explain chronic blood loss anemia in large hiatal hernias?", "population": "Patients with at least one-third of the stomach above the diaphragm, with or without anemia; blinded gastroscopist.", "n": "109", "intervention": "Endoscopic assessment", "comparator": "Large hernia without anemia", "findings": [{"text": "Linear erosions on fold crests near the diaphragm in 23 of 55 anemic vs 13 of 54 non-anemic patients (p<0.05).", "endpoint": "primary"}, {"text": "Blood on the erosion surface in 14 vs 4 (p<0.05); esophagitis and peptic ulcer did not differ.", "endpoint": "secondary"}], "significance": "Described Cameron lesions as a cause of iron deficiency in large hernias.", "impact": "Large hernias are inspected for these lesions when investigating anemia.", "limitations": "No DOI; older endoscopy; single center.", "keywords": "Cameron lesion linear gastric erosion hiatal hernia iron deficiency anemia", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "stylopoulos-2002", "topic": "hh", "theme": "surg", "year": 2002, "title": "Paraesophageal hernias: operation or observation?", "acronym": "", "short": "Operate or observe (decision analysis)", "authors": "Stylopoulos N, Gazelle GS, Rattner DW", "journal": "Ann Surg", "citation": "Ann Surg 2002;236(4):492–500; discussion 500–1", "pmid": "12368678", "doi": "10.1097/00000658-200210000-00012", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Should asymptomatic or minimally symptomatic paraesophageal hernias be repaired electively?", "population": "Markov decision analysis using national inpatient data and published studies.", "n": "Model", "intervention": "Elective laparoscopic repair", "comparator": "Watchful waiting", "findings": [{"text": "Emergency surgery mortality 5.4% in national data vs 17% in published studies; elective repair mortality 1.4%; yearly risk of acute symptoms needing emergency surgery 1.1%.", "endpoint": "primary"}, {"text": "Watchful waiting was optimal in 83% of modeled patients.", "endpoint": "secondary"}], "significance": "Challenged routine repair of all paraesophageal hernias.", "impact": "Watchful waiting is accepted for selected minimally symptomatic patients.", "limitations": "Model-based; assumptions from older data.", "keywords": "paraesophageal hernia watchful waiting elective repair decision analysis", "related": [{"id": "oelschlager-2006", "rel": "Repair technique"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "oelschlager-2006", "topic": "hh", "theme": "surg", "year": 2006, "title": "Biologic prosthesis reduces recurrence after laparoscopic paraesophageal hernia repair: a multicenter, prospective, randomized trial", "acronym": "", "short": "Biologic mesh at 6 months", "authors": "Oelschlager BK, Pellegrini CA, Hunter J, et al.", "journal": "Ann Surg", "citation": "Ann Surg 2006;244(4):481–90", "pmid": "16998356", "doi": "10.1097/01.sla.0000237759.42831.03", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does biologic mesh reduce recurrence after laparoscopic paraesophageal hernia repair?", "population": "Laparoscopic paraesophageal hernia repair; multicenter.", "n": "108", "intervention": "Primary repair buttressed with small intestinal submucosa (SIS) mesh", "comparator": "Primary repair", "findings": [{"text": "Recurrence >2 cm at 6 months: 9% vs 24% (P=0.04).", "endpoint": "primary"}, {"text": "No mesh complications; symptoms improved in both groups.", "endpoint": "secondary"}], "significance": "Suggested mesh reduces early recurrence.", "impact": "Prompted long-term follow-up.", "limitations": "Radiologic recurrence; 6 months.", "keywords": "paraesophageal hernia mesh biologic SIS recurrence", "related": [{"id": "oelschlager-2011", "rel": "Long-term"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "oelschlager-2011", "topic": "hh", "theme": "surg", "year": 2011, "title": "Biologic prosthesis to prevent recurrence after laparoscopic paraesophageal hernia repair: long-term follow-up from a multicenter, prospective, randomized trial", "acronym": "", "short": "Biologic mesh long-term", "authors": "Oelschlager BK, Pellegrini CA, Hunter JG, et al.", "journal": "J Am Coll Surg", "citation": "J Am Coll Surg 2011;213(4):461–8", "pmid": "21715189", "doi": "10.1016/j.jamcollsurg.2011.05.017", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does the benefit of biologic mesh last?", "population": "Long-term follow-up of the mesh trial.", "n": "72 clinical; 60 with imaging", "intervention": "SIS mesh", "comparator": "Primary repair", "findings": [{"text": "At median 58 months, recurrence 54% with mesh vs 59% without (p=0.7).", "endpoint": "primary"}, {"text": "No difference in symptoms or quality of life; no mesh complications.", "endpoint": "secondary"}], "significance": "Showed the early advantage of mesh disappears.", "impact": "Routine mesh remains unsettled.", "limitations": "Substantial loss to follow-up.", "keywords": "mesh hiatal hernia long-term recurrence SIS", "related": [{"id": "oelschlager-2006", "rel": "Short-term"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "tougas-2000", "topic": "gp", "theme": "dx", "year": 2000, "title": "Assessment of gastric emptying using a low fat meal: establishment of international control values", "acronym": "", "short": "4-hour gastric emptying norms", "authors": "Tougas G, Eaker EY, Abell TL, et al.", "journal": "Am J Gastroenterol", "citation": "Am J Gastroenterol 2000;95(6):1456–62", "pmid": "10894578", "doi": "10.1111/j.1572-0241.2000.02076.x", "design": "cohort", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2025: conditional recommendation for 4-hour rather than 2-hour gastric emptying testing in suspected gastroparesis.", "question": "What are normal values for a standardized low-fat meal gastric emptying test?", "population": "Healthy volunteers at multiple international centers.", "n": "Healthy controls (multicenter)", "intervention": "Low-fat egg meal scintigraphy imaged at 0, 1, 2 and 4 h", "comparator": "—", "findings": [{"text": "Median (95th percentile) retention: 69% (90%) at 1 h, 24% (60%) at 2 h, 1.2% (10%) at 4 h.", "endpoint": "primary"}, {"text": "Retention >10% at 4 h indicates delayed emptying; 1, 2 and 4 h images gave curves similar to frequent imaging.", "endpoint": "secondary"}], "significance": "Defined the 4-hour threshold used worldwide.", "impact": "Basis of the standardized consensus protocol.", "limitations": "Healthy volunteers only.", "keywords": "gastric emptying scintigraphy 4-hour retention normal values low-fat meal", "related": [{"id": "abell-2008", "rel": "Consensus protocol"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "abell-2008", "topic": "gp", "theme": "dx", "year": 2008, "title": "Consensus recommendations for gastric emptying scintigraphy: a joint report of the American Neurogastroenterology and Motility Society and the Society of Nuclear Medicine", "acronym": "", "short": "ANMS/SNM scintigraphy consensus", "authors": "Abell TL, Camilleri M, Donohoe K, et al.", "journal": "Am J Gastroenterol", "citation": "Am J Gastroenterol 2008;103(3):753–63", "pmid": "18028513", "doi": "10.1111/j.1572-0241.2007.01636.x", "design": "consensus", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How should gastric emptying scintigraphy be standardized?", "population": "Joint consensus of the American Neurogastroenterology and Motility Society and Society of Nuclear Medicine.", "n": "—", "intervention": "Standard low-fat egg-white meal, imaging 0–4 h", "comparator": "Non-uniform local protocols", "findings": [{"text": "Recommended the low-fat egg-white meal with imaging at 0, 1, 2 and 4 h.", "endpoint": "primary"}], "significance": "Unified gastric emptying testing.", "impact": "Adopted by laboratories and guidelines.", "limitations": "Consensus statement.", "keywords": "gastric emptying scintigraphy consensus protocol egg white", "related": [{"id": "tougas-2000", "rel": "Normal values"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "olausson-2014", "topic": "gp", "theme": "tx", "year": 2014, "title": "A small particle size diet reduces upper gastrointestinal symptoms in patients with diabetic gastroparesis: a randomized controlled trial", "acronym": "", "short": "Small-particle diet", "authors": "Olausson EA, Störsrud S, Grundin H, et al.", "journal": "Am J Gastroenterol", "citation": "Am J Gastroenterol 2014;109(3):375–85", "pmid": "24419482", "doi": "10.1038/ajg.2013.453", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does a small-particle diet improve diabetic gastroparesis symptoms?", "population": "Diabetes with gastroparesis.", "n": "56", "intervention": "Small particle size diet", "comparator": "Control diet", "findings": [{"text": "Greater reduction in nausea/vomiting (P=0.01), postprandial fullness (P=0.02) and bloating (P=0.006).", "endpoint": "primary"}, {"text": "No difference in abdominal pain, body weight or HbA1c.", "endpoint": "secondary"}], "significance": "First RCT supporting a specific gastroparesis diet.", "impact": "Small-particle diet is part of first-line care.", "limitations": "Diabetic patients only; dietitian-intensive.", "keywords": "small particle diet gastroparesis diabetes dietary therapy", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "parkman-2013", "topic": "gp", "theme": "tx", "year": 2013, "title": "Effect of nortriptyline on symptoms of idiopathic gastroparesis: the NORIG randomized clinical trial", "acronym": "NORIG", "short": "NORIG (nortriptyline)", "authors": "Parkman HP, Van Natta ML, Abell TL, et al.", "journal": "JAMA", "citation": "JAMA 2013;310(24):2640–9", "pmid": "24368464", "doi": "10.1001/jama.2013.282833", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2025: conditional recommendation against nortriptyline as first-line therapy for gastroparesis.", "question": "Does nortriptyline improve idiopathic gastroparesis?", "population": "Idiopathic gastroparesis; NIH consortium.", "n": "130", "intervention": "Nortriptyline for 15 weeks", "comparator": "Placebo", "findings": [{"text": "Symptomatic improvement 23% vs 21% (P=.86).", "endpoint": "primary"}, {"text": "Treatment stopped more often with nortriptyline (29% vs 9%).", "endpoint": "secondary"}], "significance": "A negative trial that changed practice away from tricyclics for idiopathic gastroparesis.", "impact": "Tricyclics are not first-line for gastroparesis.", "limitations": "Idiopathic gastroparesis only.", "keywords": "NORIG nortriptyline idiopathic gastroparesis tricyclic negative trial", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "ducrotte-2020", "topic": "gp", "theme": "proc", "year": 2020, "title": "Gastric Electrical Stimulation Reduces Refractory Vomiting in a Randomized Crossover Trial", "acronym": "", "short": "Gastric electrical stimulation", "authors": "Ducrotte P, Coffin B, Bonaz B, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2020;158(3):506–514.e2", "pmid": "31647902", "doi": "10.1053/j.gastro.2019.10.018", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does gastric electrical stimulation reduce refractory vomiting?", "population": "Refractory vomiting with or without diabetes; randomized crossover (device ON vs OFF).", "n": "172 (149 crossed over)", "intervention": "Stimulation ON", "comparator": "Stimulation OFF", "findings": [{"text": "Vomiting scores were better with the device ON (median 2 vs 1, P<.001), in diabetic and nondiabetic patients.", "endpoint": "primary"}, {"text": "Gastric emptying did not speed up and quality of life did not improve.", "endpoint": "secondary"}], "significance": "Sham-controlled evidence that stimulation reduces vomiting frequency.", "impact": "Reserved for selected refractory patients.", "limitations": "Score-based endpoint; device implantation needed for both phases.", "keywords": "gastric electrical stimulation Enterra refractory vomiting gastroparesis crossover", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "martinek-2022", "topic": "gp", "theme": "proc", "year": 2022, "title": "Endoscopic pyloromyotomy for the treatment of severe and refractory gastroparesis: a pilot, randomised, sham-controlled trial", "acronym": "G-POEM", "short": "G-POEM vs sham", "authors": "Martinek J, Hustak R, Mares J, et al.", "journal": "Gut", "citation": "Gut 2022;71(11):2170–2178", "pmid": "35470243", "doi": "10.1136/gutjnl-2022-326904", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does endoscopic pyloromyotomy help severe refractory gastroparesis?", "population": "Severe refractory gastroparesis (diabetic, postsurgical, idiopathic).", "n": "41", "intervention": "Gastric peroral endoscopic myotomy", "comparator": "Sham", "findings": [{"text": "Treatment success at 6 months 71% vs 22% (p=0.005).", "endpoint": "primary"}, {"text": "4-hour retention fell from 22% to 12% after G-POEM; 9 of 12 sham patients who crossed over succeeded.", "endpoint": "secondary"}], "significance": "First sham-controlled trial of G-POEM.", "impact": "G-POEM is an option for selected refractory patients.", "limitations": "Stopped early after interim analysis; small.", "keywords": "G-POEM gastric peroral endoscopic myotomy pyloromyotomy sham refractory gastroparesis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "talley-2015", "topic": "gp", "theme": "fd", "year": 2015, "title": "Effect of Amitriptyline and Escitalopram on Functional Dyspepsia: A Multicenter, Randomized Controlled Study", "acronym": "", "short": "Amitriptyline for functional dyspepsia", "authors": "Talley NJ, Locke GR, Saito YA, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2015;149(2):340–9.e2", "pmid": "25921377", "doi": "10.1053/j.gastro.2015.04.020", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ACG/CAG 2017: tricyclic antidepressants for functional dyspepsia not responding to H. pylori eradication or PPI.", "question": "Do antidepressants relieve functional dyspepsia?", "population": "Functional dyspepsia; multicenter.", "n": "292", "intervention": "Amitriptyline 50 mg or escitalopram 10 mg", "comparator": "Placebo", "findings": [{"text": "Adequate relief: amitriptyline 53%, escitalopram 38%, placebo 40% (P=.05).", "endpoint": "primary"}, {"text": "Ulcer-like (painful) FD responded best to amitriptyline (OR 3.1); delayed emptying predicted less relief.", "endpoint": "secondary"}], "significance": "Supported low-dose tricyclics as neuromodulators in FD.", "impact": "TCAs follow PPI in the dyspepsia pathway.", "limitations": "Modest effect; 10-week treatment.", "keywords": "amitriptyline escitalopram functional dyspepsia neuromodulator tricyclic", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "marshall-1984", "topic": "pud", "theme": "hp", "year": 1984, "title": "Unidentified curved bacilli in the stomach of patients with gastritis and peptic ulceration", "acronym": "", "short": "Discovery of H. pylori", "authors": "Marshall BJ, Warren JR", "journal": "Lancet", "citation": "Lancet 1984;1(8390):1311–5", "pmid": "6145023", "doi": "10.1016/s0140-6736(84)91816-6", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Are curved bacilli in the stomach linked to gastritis and peptic ulcer?", "population": "100 consecutive patients undergoing gastroscopy.", "n": "100", "intervention": "Antral biopsy histology and culture", "comparator": "—", "findings": [{"text": "Spiral or curved bacilli in 58 of 100 patients; cultured organisms were a new Campylobacter-like species.", "endpoint": "primary"}, {"text": "Bacteria present in almost all patients with active chronic gastritis, duodenal ulcer or gastric ulcer.", "endpoint": "secondary"}], "significance": "Identified the organism later named Helicobacter pylori.", "impact": "Led to eradication therapy as ulcer treatment.", "limitations": "Observational; association, not proof of cause.", "keywords": "Helicobacter pylori discovery Marshall Warren curved bacilli gastritis peptic ulcer", "related": [{"id": "chan-2002", "rel": "H. pylori-negative NSAID ulcers"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "silverstein-1995", "topic": "pud", "theme": "nsaid", "year": 1995, "title": "Misoprostol reduces serious gastrointestinal complications in patients with rheumatoid arthritis receiving nonsteroidal anti-inflammatory drugs. A randomized, double-blind, placebo-controlled trial", "acronym": "MUCOSA", "short": "MUCOSA (misoprostol)", "authors": "Silverstein FE, Graham DY, Senior JR, et al.", "journal": "Ann Intern Med", "citation": "Ann Intern Med 1995;123(4):241–9", "pmid": "7611589", "doi": "10.7326/0003-4819-123-4-199508150-00001", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does misoprostol prevent serious GI complications in NSAID users?", "population": "Rheumatoid arthritis on continuous NSAIDs; mean age 68.", "n": "8843", "intervention": "Misoprostol 200 µg four times daily for 6 months", "comparator": "Placebo", "findings": [{"text": "Serious upper GI complications reduced by 40% (25/4404 vs 42/4439; OR 0.60, P=0.049).", "endpoint": "primary"}, {"text": "More withdrawals with misoprostol in month 1 (20% vs 15%), mainly diarrhea.", "endpoint": "secondary"}, {"text": "Risk rose with age, prior ulcer or bleeding, and cardiovascular disease.", "endpoint": "other"}], "significance": "First outcome trial showing NSAID complications can be prevented.", "impact": "Defined the risk factors used to select patients for gastroprotection.", "limitations": "Poor tolerability limits use.", "keywords": "MUCOSA misoprostol NSAID gastroprotection rheumatoid arthritis ulcer complications", "related": [{"id": "hawkey-1998", "rel": "PPI vs misoprostol"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "hawkey-1998", "topic": "pud", "theme": "nsaid", "year": 1998, "title": "Omeprazole compared with misoprostol for ulcers associated with nonsteroidal antiinflammatory drugs. Omeprazole versus Misoprostol for NSAID-induced Ulcer Management (OMNIUM) Study Group", "acronym": "OMNIUM", "short": "OMNIUM (omeprazole vs misoprostol)", "authors": "Hawkey CJ, Karrasch JA, Szczepañski L, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 1998;338(11):727–34", "pmid": "9494149", "doi": "10.1056/NEJM199803123381105", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "JSGE 2020: PPIs (with or without celecoxib) are recommended to prevent recurrence in patients with prior ulcer who take NSAIDs.", "question": "Is omeprazole better than misoprostol for NSAID-associated ulcers?", "population": "Continuous NSAID users with ulcers or >10 erosions.", "n": "935", "intervention": "Omeprazole 20 or 40 mg daily", "comparator": "Misoprostol 200 µg four times daily", "findings": [{"text": "Treatment success at 8 weeks: 76% (omeprazole 20 mg), 75% (40 mg), 71% (misoprostol).", "endpoint": "primary"}, {"text": "Duodenal ulcers healed better with omeprazole; erosions alone healed better with misoprostol.", "endpoint": "secondary"}], "significance": "Established PPIs as the main drug for NSAID ulcers.", "impact": "PPI co-therapy became standard gastroprotection.", "limitations": "Endoscopic endpoints, not clinical complications.", "keywords": "OMNIUM omeprazole misoprostol NSAID ulcer healing maintenance", "related": [{"id": "silverstein-1995", "rel": "Misoprostol outcome trial"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chan-2002", "topic": "pud", "theme": "nsaid", "year": 2002, "title": "Celecoxib versus diclofenac and omeprazole in reducing the risk of recurrent ulcer bleeding in patients with arthritis", "acronym": "", "short": "Celecoxib vs diclofenac + PPI after bleed", "authors": "Chan FK, Hung LC, Suen BY, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2002;347(26):2104–10", "pmid": "12501222", "doi": "10.1056/NEJMoa021907", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "JSGE 2020: PPIs with or without celecoxib are recommended for patients with prior ulcer who need NSAIDs.", "question": "After NSAID ulcer bleeding, is celecoxib as safe as diclofenac plus omeprazole?", "population": "Arthritis with healed NSAID ulcer bleeding; H. pylori negative.", "n": "287", "intervention": "Celecoxib 200 mg twice daily", "comparator": "Diclofenac 75 mg twice daily + omeprazole 20 mg", "findings": [{"text": "Recurrent bleeding at 6 months 4.9% vs 6.4% (difference −1.5 points, 95% CI −6.8 to 3.8).", "endpoint": "primary"}, {"text": "Renal adverse events 24.3% vs 30.8%.", "endpoint": "secondary"}], "significance": "Neither strategy alone removed rebleeding risk in high-risk patients.", "impact": "Led to trials combining COX-2 inhibitor and PPI.", "limitations": "Non-inferiority not formally shown; 6 months.", "keywords": "celecoxib diclofenac omeprazole recurrent ulcer bleeding NSAID COX-2", "related": [{"id": "chan-2010", "rel": "CONDOR"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chan-2010", "topic": "pud", "theme": "nsaid", "year": 2010, "title": "Celecoxib versus omeprazole and diclofenac in patients with osteoarthritis and rheumatoid arthritis (CONDOR): a randomised trial", "acronym": "CONDOR", "short": "CONDOR", "authors": "Chan FK, Lanas A, Scheiman J, et al.", "journal": "Lancet", "citation": "Lancet 2010;376(9736):173–9", "pmid": "20638563", "doi": "10.1016/S0140-6736(10)60673-3", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "JSGE 2020: PPIs with or without celecoxib are recommended for patients with prior ulcer who need NSAIDs.", "question": "Does celecoxib reduce GI events through the whole gut compared with diclofenac plus omeprazole?", "population": "Osteoarthritis or rheumatoid arthritis at increased GI risk; H. pylori negative; 196 centres.", "n": "4484", "intervention": "Celecoxib 200 mg twice daily", "comparator": "Diclofenac SR 75 mg twice daily + omeprazole 20 mg", "findings": [{"text": "Clinically significant upper or lower GI events 0.9% vs 3.8% (HR 4.3 favoring celecoxib, p<0.0001).", "endpoint": "primary"}, {"text": "Early withdrawal for GI adverse events 6% vs 8%.", "endpoint": "secondary"}], "significance": "Showed PPIs do not protect the lower GI tract from NSAIDs.", "impact": "Supports COX-2 selective drugs in high GI risk patients.", "limitations": "Industry funded; cardiovascular risk not the focus.", "keywords": "CONDOR celecoxib diclofenac omeprazole lower GI events NSAID", "related": [{"id": "chan-2002", "rel": "Earlier rebleeding trial"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "bhatt-2010", "topic": "pud", "theme": "anti", "year": 2010, "title": "Clopidogrel with or without omeprazole in coronary artery disease", "acronym": "COGENT", "short": "COGENT (PPI with clopidogrel)", "authors": "Bhatt DL, Cryer BL, Contant CF, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2010;363(20):1909–17", "pmid": "20925534", "doi": "10.1056/NEJMoa1007964", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does omeprazole prevent GI events in patients on clopidogrel and aspirin, and is it safe for the heart?", "population": "Patients needing dual antiplatelet therapy.", "n": "3873 (3761 analyzed)", "intervention": "Clopidogrel + omeprazole (with aspirin)", "comparator": "Clopidogrel + placebo (with aspirin)", "findings": [{"text": "GI events at 180 days 1.1% vs 2.9% (HR 0.34, 95% CI 0.18–0.63).", "endpoint": "primary"}, {"text": "Cardiovascular events 4.9% vs 5.7% (HR 0.99, 95% CI 0.68–1.44).", "endpoint": "primary"}, {"text": "Overt upper GI bleeding also reduced (HR 0.13).", "endpoint": "secondary"}], "significance": "Eased concern that PPIs blunt clopidogrel in clinical outcomes.", "impact": "Supports PPI co-therapy in DAPT patients at GI risk.", "limitations": "Stopped early when the sponsor lost funding; wide CIs for cardiovascular outcomes.", "keywords": "COGENT omeprazole clopidogrel dual antiplatelet therapy GI bleeding cardiovascular", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "malfertheiner-2011", "topic": "hp", "theme": "tx", "year": 2011, "title": "Helicobacter pylori eradication with a capsule containing bismuth subcitrate potassium, metronidazole, and tetracycline given with omeprazole versus clarithromycin-based triple therapy: a randomised, open-label, non-inferiority, phase 3 trial", "acronym": "", "short": "Bismuth quadruple capsule vs triple", "authors": "Malfertheiner P, Bazzoli F, Delchier JC, et al.", "journal": "Lancet", "citation": "Lancet 2011;377(9769):905–13", "pmid": "21345487", "doi": "10.1016/S0140-6736(11)60020-2", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2024: 14-day bismuth quadruple therapy is the preferred first-line regimen when susceptibility is unknown.", "question": "Is bismuth quadruple therapy better than clarithromycin triple therapy first line?", "population": "Adults with H. pylori at 39 European sites.", "n": "440", "intervention": "Omeprazole + bismuth/metronidazole/tetracycline capsule, 10 days", "comparator": "Omeprazole, amoxicillin, clarithromycin, 7 days", "findings": [{"text": "ITT eradication 80% vs 55% (p<0.0001).", "endpoint": "primary"}, {"text": "Similar safety profiles.", "endpoint": "secondary"}], "significance": "Moved bismuth quadruple therapy to first line as clarithromycin resistance rose.", "impact": "Bismuth quadruple is now the preferred empiric regimen in North America.", "limitations": "Open-label; 7-day comparator is shorter than current triple regimens.", "keywords": "bismuth quadruple therapy Pylera clarithromycin triple therapy first-line eradication", "related": [{"id": "liou-2013", "rel": "Sequential therapy"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "liou-2013", "topic": "hp", "theme": "tx", "year": 2013, "title": "Sequential versus triple therapy for the first-line treatment of Helicobacter pylori: a multicentre, open-label, randomised trial", "acronym": "", "short": "Sequential vs triple (Taiwan)", "authors": "Liou JM, Chen CC, Chen MJ, et al.", "journal": "Lancet", "citation": "Lancet 2013;381(9862):205–13", "pmid": "23158886", "doi": "10.1016/S0140-6736(12)61579-7", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is sequential therapy better than 14-day triple therapy first line?", "population": "Adults with H. pylori at six centres in Taiwan.", "n": "900", "intervention": "Sequential therapy for 10 or 14 days", "comparator": "Triple therapy for 14 days", "findings": [{"text": "Eradication 90.7% (14-day sequential), 87.0% (10-day sequential), 82.3% (14-day triple).", "endpoint": "primary"}, {"text": "14-day sequential beat 14-day triple (NNT 12, p=0.003); adverse effects similar.", "endpoint": "secondary"}], "significance": "Showed that regimen and duration matter where clarithromycin resistance exists.", "impact": "Part of the shift away from standard triple therapy.", "limitations": "Regional resistance patterns limit generalization; sequential therapy is no longer favored by ACG 2024.", "keywords": "sequential therapy triple therapy Helicobacter pylori Taiwan first-line", "related": [{"id": "malfertheiner-2011", "rel": "Bismuth quadruple"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "chey-2022", "topic": "hp", "theme": "tx", "year": 2022, "title": "Vonoprazan Triple and Dual Therapy for Helicobacter pylori Infection in the United States and Europe: Randomized Clinical Trial", "acronym": "", "short": "Vonoprazan dual and triple (US/Europe)", "authors": "Chey WD, Mégraud F, Laine L, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2022;163(3):608–619", "pmid": "35679950", "doi": "10.1053/j.gastro.2022.05.055", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2024: potassium-competitive acid blocker dual therapy for 14 days is a suitable empiric alternative in patients without penicillin allergy.", "question": "Are vonoprazan-based regimens as good as lansoprazole triple therapy in the US and Europe?", "population": "Treatment-naive adults with H. pylori.", "n": "1046", "intervention": "Vonoprazan dual (with amoxicillin) or vonoprazan triple, 14 days", "comparator": "Lansoprazole triple therapy", "findings": [{"text": "Non-resistant strains: 84.7% (vonoprazan triple), 78.5% (dual) vs 78.8%; both noninferior.", "endpoint": "primary"}, {"text": "Clarithromycin-resistant strains: 65.8% and 69.6% vs 31.9%; both superior.", "endpoint": "secondary"}, {"text": "All patients: 80.8% and 77.2% vs 68.5%; adverse events similar.", "endpoint": "secondary"}], "significance": "First Western phase 3 trial of a P-CAB regimen.", "impact": "Led to US approval and a place as an empiric alternative.", "limitations": "Dual therapy was open-label; eradication below 90% overall.", "keywords": "vonoprazan dual therapy triple therapy amoxicillin clarithromycin resistance P-CAB", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "wong-2004", "topic": "hp", "theme": "ca", "year": 2004, "title": "Helicobacter pylori eradication to prevent gastric cancer in a high-risk region of China: a randomized controlled trial", "acronym": "", "short": "Eradication to prevent cancer (Fujian)", "authors": "Wong BC, Lam SK, Wong WM, et al.", "journal": "JAMA", "citation": "JAMA 2004;291(2):187–94", "pmid": "14722144", "doi": "10.1001/jama.291.2.187", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does H. pylori eradication prevent gastric cancer in a high-risk region?", "population": "Healthy H. pylori carriers in Fujian, China; 988 had no precancerous lesions.", "n": "1630", "intervention": "2-week eradication therapy", "comparator": "Placebo", "findings": [{"text": "No overall reduction: 7 vs 11 gastric cancers over 7.5 years (P=.33).", "endpoint": "primary"}, {"text": "Without precancerous lesions at entry: 0 vs 6 cancers (P=.02).", "endpoint": "secondary"}], "significance": "Suggested eradication works best before atrophy and metaplasia develop.", "impact": "Supports early eradication.", "limitations": "Underpowered for the overall endpoint.", "keywords": "Helicobacter pylori eradication gastric cancer prevention Fujian China precancerous lesions", "related": [{"id": "li-2019", "rel": "Shandong follow-up"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "li-2019", "topic": "hp", "theme": "ca", "year": 2019, "title": "Effects of Helicobacter pylori treatment and vitamin and garlic supplementation on gastric cancer incidence and mortality: follow-up of a randomized intervention trial", "acronym": "", "short": "Shandong 22-year follow-up", "authors": "Li WQ, Zhang JY, Ma JL, et al.", "journal": "BMJ", "citation": "BMJ 2019;366:l5016", "pmid": "31511230", "doi": "10.1136/bmj.l5016", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Do H. pylori treatment, vitamins or garlic reduce gastric cancer over the long term?", "population": "Residents of Linqu County, Shandong; factorial design.", "n": "3365 (2258 H. pylori seropositive)", "intervention": "Amoxicillin + omeprazole for 2 weeks; vitamins; garlic", "comparator": "Placebos", "findings": [{"text": "H. pylori treatment lowered gastric cancer incidence 22 years later (OR 0.48, 95% CI 0.32–0.71).", "endpoint": "primary"}, {"text": "Gastric cancer mortality also lower with treatment (HR 0.62, 95% CI 0.39–0.99).", "endpoint": "secondary"}, {"text": "Vitamin supplementation also reduced incidence; garlic did not.", "endpoint": "other"}], "significance": "Showed a lasting effect of a single treatment course.", "impact": "Supports population test-and-treat in high-risk regions.", "limitations": "One high-incidence region; older regimen.", "keywords": "Shandong Linqu Helicobacter pylori treatment vitamin garlic gastric cancer long-term follow-up", "related": [{"id": "wong-2004", "rel": "Fujian trial"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "choi-2018", "topic": "hp", "theme": "ca", "year": 2018, "title": "Helicobacter pylori Therapy for the Prevention of Metachronous Gastric Cancer", "acronym": "", "short": "Eradication after early cancer resection", "authors": "Choi IJ, Kook MC, Kim YI, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2018;378(12):1085–1095", "pmid": "29562147", "doi": "10.1056/NEJMoa1708423", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does eradication prevent metachronous gastric cancer after endoscopic resection?", "population": "After endoscopic resection of early gastric cancer or high-grade adenoma, Korea.", "n": "470 (396 analyzed)", "intervention": "Eradication therapy", "comparator": "Placebo", "findings": [{"text": "Metachronous cancer 7.2% vs 13.4% over a median 5.9 years (HR 0.50, 95% CI 0.26–0.94).", "endpoint": "primary"}, {"text": "Corpus atrophy improved in 48.4% vs 15.0%.", "endpoint": "primary"}], "significance": "Placebo-controlled proof that eradication helps even after cancer has occurred.", "impact": "Eradication is standard after endoscopic resection.", "limitations": "Single country with high incidence.", "keywords": "metachronous gastric cancer endoscopic resection Helicobacter pylori eradication atrophy", "related": [{"id": "choi-2020", "rel": "Family members"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "choi-2020", "topic": "hp", "theme": "ca", "year": 2020, "title": "Family History of Gastric Cancer and Helicobacter pylori Treatment", "acronym": "", "short": "Eradication in first-degree relatives", "authors": "Choi IJ, Kim CG, Lee JY, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2020;382(5):427–436", "pmid": "31995688", "doi": "10.1056/NEJMoa1909666", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does eradication prevent gastric cancer in first-degree relatives of patients?", "population": "H. pylori-positive first-degree relatives of gastric cancer patients, Korea.", "n": "1838 (1676 analyzed)", "intervention": "Lansoprazole, amoxicillin, clarithromycin for 7 days", "comparator": "Placebo", "findings": [{"text": "Gastric cancer 1.2% vs 2.7% over a median 9.2 years (HR 0.45, 95% CI 0.21–0.94).", "endpoint": "primary"}, {"text": "Cancer in 0.8% after successful eradication vs 2.9% with persistent infection.", "endpoint": "secondary"}], "significance": "Defined a high-risk group that benefits from testing and treatment.", "impact": "Supports testing family members of gastric cancer patients.", "limitations": "Single centre in a high-incidence country.", "keywords": "family history gastric cancer first-degree relatives Helicobacter pylori eradication", "related": [{"id": "choi-2018", "rel": "After resection"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "correa-1992", "topic": "gpre", "theme": "path", "year": 1992, "title": "Human gastric carcinogenesis: a multistep and multifactorial process--First American Cancer Society Award Lecture on Cancer Epidemiology and Prevention", "acronym": "", "short": "Correa cascade", "authors": "Correa P", "journal": "Cancer Res", "citation": "Cancer Res 1992;52(24):6735–40", "pmid": "1458460", "doi": "", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "What sequence of changes leads to intestinal-type gastric cancer?", "population": "Synthesis of pathology and epidemiology studies (award lecture).", "n": "—", "intervention": "—", "comparator": "—", "findings": [{"text": "Proposed sequential stages: chronic gastritis, atrophy, intestinal metaplasia, dysplasia.", "endpoint": "primary"}, {"text": "Early stages linked to salt intake and H. pylori; later stages to diet-related nitrosation.", "endpoint": "secondary"}], "significance": "The conceptual model behind gastric precancer care.", "impact": "Frames staging, surveillance and eradication.", "limitations": "Narrative review, not a primary study.", "keywords": "Correa cascade gastric carcinogenesis atrophy intestinal metaplasia dysplasia multistep", "related": [{"id": "uemura-2001", "rel": "H. pylori required"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "uemura-2001", "topic": "gpre", "theme": "path", "year": 2001, "title": "Helicobacter pylori infection and the development of gastric cancer", "acronym": "", "short": "H. pylori and gastric cancer (Japan)", "authors": "Uemura N, Okamoto S, Yamamoto S, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2001;345(11):784–9", "pmid": "11556297", "doi": "10.1056/NEJMoa001999", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does gastric cancer develop in people without H. pylori?", "population": "Japanese patients with ulcers, hyperplasia or non-ulcer dyspepsia.", "n": "1526 (1246 infected)", "intervention": "H. pylori infected", "comparator": "Uninfected", "findings": [{"text": "Gastric cancer in 36 (2.9%) infected vs none of 280 uninfected over a mean 7.8 years.", "endpoint": "primary"}, {"text": "Severe atrophy, corpus-predominant gastritis and intestinal metaplasia marked higher risk.", "endpoint": "secondary"}, {"text": "No cancers in patients with duodenal ulcer.", "endpoint": "other"}], "significance": "Strong prospective link between infection and cancer.", "impact": "Supports eradication and risk stratification by histology.", "limitations": "Observational; single country.", "keywords": "Helicobacter pylori gastric cancer cohort Japan atrophy intestinal metaplasia", "related": [{"id": "correa-1992", "rel": "Cascade"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "rugge-2007", "topic": "gpre", "theme": "path", "year": 2007, "title": "Gastritis staging in clinical practice: the OLGA staging system", "acronym": "OLGA", "short": "OLGA staging", "authors": "Rugge M, Meggio A, Pennelli G, et al.", "journal": "Gut", "citation": "Gut 2007;56(5):631–6", "pmid": "17142647", "doi": "10.1136/gut.2006.106666", "design": "obs", "landmark": true, "practiceChanging": true, "pcBasis": "MAPS III 2025: individual gastric risk assessment and stratification of precancerous conditions is recommended at first-time gastroscopy.", "question": "Does histologic staging of gastritis identify patients at cancer risk?", "population": "Consecutive dyspeptic outpatients with standardized biopsies.", "n": "439", "intervention": "OLGA stage (0–IV) from antral and corpus atrophy", "comparator": "—", "findings": [{"text": "All neoplastic lesions clustered in stages III–IV; benign conditions in stages 0–II (p<0.001).", "endpoint": "primary"}], "significance": "Turned gastritis histology into a risk stage.", "impact": "Underlies biopsy protocols for risk stratification.", "limitations": "Cross-sectional; atrophy scoring is variable between pathologists.", "keywords": "OLGA gastritis staging atrophy risk stratification Sydney biopsy", "related": [{"id": "capelle-2010", "rel": "OLGIM"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "capelle-2010", "topic": "gpre", "theme": "path", "year": 2010, "title": "The staging of gastritis with the OLGA system by using intestinal metaplasia as an accurate alternative for atrophic gastritis", "acronym": "OLGIM", "short": "OLGIM staging", "authors": "Capelle LG, de Vries AC, Haringsma J, et al.", "journal": "Gastrointest Endosc", "citation": "Gastrointest Endosc 2010;71(7):1150–8", "pmid": "20381801", "doi": "10.1016/j.gie.2009.12.029", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is intestinal metaplasia a more reproducible basis for staging than atrophy?", "population": "Patients with known gastric intestinal metaplasia or dysplasia.", "n": "125", "intervention": "OLGIM (metaplasia-based)", "comparator": "OLGA (atrophy-based)", "findings": [{"text": "Interobserver agreement: metaplasia kappa 0.9 vs atrophy 0.6.", "endpoint": "primary"}, {"text": "Dysplasia clustered in stage III–IV in 86% with OLGIM vs 71% with OLGA.", "endpoint": "secondary"}], "significance": "Made staging more reproducible.", "impact": "OLGIM is widely used alongside OLGA.", "limitations": "Small; cancer risk by stage not tested prospectively.", "keywords": "OLGIM intestinal metaplasia staging interobserver agreement", "related": [{"id": "rugge-2007", "rel": "OLGA"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "devries-2008", "topic": "gpre", "theme": "risk", "year": 2008, "title": "Gastric cancer risk in patients with premalignant gastric lesions: a nationwide cohort study in the Netherlands", "acronym": "", "short": "Dutch nationwide cohort", "authors": "de Vries AC, van Grieken NC, Looman CW, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2008;134(4):945–52", "pmid": "18395075", "doi": "10.1053/j.gastro.2008.01.071", "design": "cohort", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2025: surveillance endoscopy, typically every 3 years, for people at high risk of progression.", "question": "How often do premalignant gastric lesions progress to cancer?", "population": "All first diagnoses in the Dutch pathology registry, 1991–2004.", "n": "92,250", "intervention": "Atrophy, metaplasia or dysplasia", "comparator": "Across lesion grades", "findings": [{"text": "Annual cancer incidence: 0.1% atrophy, 0.25% intestinal metaplasia, 0.6% mild–moderate dysplasia, 6% severe dysplasia.", "endpoint": "primary"}, {"text": "Older age and male sex also raised risk.", "endpoint": "secondary"}], "significance": "Quantified risk by lesion in a Western population.", "impact": "Basis for surveillance intervals.", "limitations": "Registry data; surveillance was inconsistent.", "keywords": "premalignant gastric lesions cohort Netherlands PALGA cancer incidence atrophy metaplasia dysplasia", "related": [{"id": "song-2015", "rel": "Swedish cohort"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "song-2015", "topic": "gpre", "theme": "risk", "year": 2015, "title": "Incidence of gastric cancer among patients with gastric precancerous lesions: observational cohort study in a low risk Western population", "acronym": "", "short": "Swedish nationwide cohort", "authors": "Song H, Ekheden IG, Zheng Z, et al.", "journal": "BMJ", "citation": "BMJ 2015;351:h3867", "pmid": "26215280", "doi": "10.1136/bmj.h3867", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "What is gastric cancer risk by biopsy finding in a low-risk Western population?", "population": "Swedish patients with non-malignant gastric biopsies, 1979–2011.", "n": "405,172", "intervention": "Mucosal changes on biopsy", "comparator": "Normal mucosa", "findings": [{"text": "Annual incidence per 100,000 rose from 20 (normal) to 100 (atrophy), 129 (metaplasia) and 263 (dysplasia).", "endpoint": "primary"}, {"text": "Dysplasia vs normal: HR 10.9 (95% CI 7.7–15.4).", "endpoint": "secondary"}], "significance": "Confirmed a monotonic risk gradient in a low-incidence country.", "impact": "Supports targeted rather than universal surveillance.", "limitations": "Registry data; extent of metaplasia not captured.", "keywords": "Sweden cohort gastric precancerous lesions cancer incidence low risk", "related": [{"id": "devries-2008", "rel": "Dutch cohort"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID 26223234."}},
    {"id": "jun-2017", "topic": "gpre", "theme": "screen", "year": 2017, "title": "Effectiveness of the Korean National Cancer Screening Program in Reducing Gastric Cancer Mortality", "acronym": "", "short": "Korean national screening", "authors": "Jun JK, Choi KS, Lee HY, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2017;152(6):1319–1328.e7", "pmid": "28147224", "doi": "10.1053/j.gastro.2017.01.029", "design": "retro", "landmark": true, "practiceChanging": true, "pcBasis": "MAPS III 2025: endoscopic screening suggested every 2–3 years in high-risk regions.", "question": "Does national gastric cancer screening reduce mortality?", "population": "Korean adults ≥40 in the national screening program; nested case-control.", "n": "54,418 cases; 217,672 controls", "intervention": "Endoscopic or barium screening", "comparator": "Never screened", "findings": [{"text": "Death from gastric cancer: OR 0.53 with endoscopy vs 0.98 with barium series.", "endpoint": "primary"}, {"text": "More endoscopies, lower risk: OR 0.60, 0.32 and 0.19 for 1, 2 and ≥3 screens.", "endpoint": "secondary"}], "significance": "Largest evidence that endoscopic screening saves lives where incidence is high.", "impact": "Supports endoscopic screening in high-risk regions.", "limitations": "Observational; high-incidence setting.", "keywords": "Korea national cancer screening program endoscopy gastric cancer mortality case-control", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "barbaro-1996", "topic": "esoph", "theme": "cand", "year": 1996, "title": "Fluconazole versus itraconazole for candida esophagitis in acquired immunodeficiency syndrome. Candida Esophagitis", "acronym": "", "short": "Fluconazole vs itraconazole in AIDS", "authors": "Barbaro G, Barbarini G, Calderon W, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 1996;111(5):1169–77", "pmid": "8898629", "doi": "10.1053/gast.1996.v111.pm8898629", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Which azole works better for first-episode Candida esophagitis in AIDS?", "population": "HIV-positive patients with endoscopically diagnosed esophageal candidiasis.", "n": "2213", "intervention": "Fluconazole", "comparator": "Itraconazole", "findings": [{"text": "Endoscopic cure at 2 weeks 81.2% vs 65.6% (P<0.001).", "endpoint": "primary"}, {"text": "Cure at 1 year similar (96% vs 95.6%); treatment failure 22.3% vs 26.6%.", "endpoint": "secondary"}], "significance": "Established fluconazole as the standard first choice.", "impact": "Oral fluconazole remains first line.", "limitations": "Itraconazole formulation of the time; HIV-only population.", "keywords": "fluconazole itraconazole Candida esophagitis AIDS HIV", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "ally-2001", "topic": "esoph", "theme": "cand", "year": 2001, "title": "A randomized, double-blind, double-dummy, multicenter trial of voriconazole and fluconazole in the treatment of esophageal candidiasis in immunocompromised patients", "acronym": "", "short": "Voriconazole vs fluconazole", "authors": "Ally R, Schürmann D, Kreisel W, et al.", "journal": "Clin Infect Dis", "citation": "Clin Infect Dis 2001;33(9):1447–54", "pmid": "11577374", "doi": "10.1086/322653", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is voriconazole as effective as fluconazole?", "population": "Immunocompromised patients with biopsy-proven esophageal candidiasis.", "n": "391 (256 in primary analysis)", "intervention": "Voriconazole 200 mg twice daily", "comparator": "Fluconazole", "findings": [{"text": "Success 98.3% vs 95.1% (95% CI for difference −1.0% to 7.5%).", "endpoint": "primary"}, {"text": "More discontinuations for lab abnormalities or adverse events with voriconazole; transient visual disturbance in 23%.", "endpoint": "secondary"}], "significance": "Showed an alternative azole for refractory cases.", "impact": "Option when fluconazole fails.", "limitations": "More side effects; drug interactions.", "keywords": "voriconazole fluconazole esophageal candidiasis immunocompromised", "related": [{"id": "barbaro-1996", "rel": "Fluconazole benchmark"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "krause-2004", "topic": "esoph", "theme": "cand", "year": 2004, "title": "A randomized, double-blind trial of anidulafungin versus fluconazole for the treatment of esophageal candidiasis", "acronym": "", "short": "Anidulafungin vs fluconazole", "authors": "Krause DS, Simjee AE, van Rensburg C, et al.", "journal": "Clin Infect Dis", "citation": "Clin Infect Dis 2004;39(6):770–5", "pmid": "15472806", "doi": "10.1086/423378", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is intravenous anidulafungin noninferior to oral fluconazole?", "population": "Endoscopically and microbiologically documented esophageal candidiasis.", "n": "601", "intervention": "Anidulafungin IV", "comparator": "Fluconazole oral", "findings": [{"text": "Endoscopic success at end of therapy 97.2% vs 98.8% (difference −1.6%, 95% CI −4.1 to 0.8); noninferior.", "endpoint": "primary"}, {"text": "Treatment-related adverse events 9.3% vs 12.0%.", "endpoint": "secondary"}], "significance": "Echinocandins became an intravenous option.", "impact": "Used when oral therapy is not possible or azoles fail.", "limitations": "Assessed at end of therapy only; intravenous.", "keywords": "anidulafungin echinocandin fluconazole esophageal candidiasis", "related": [{"id": "dewet-2004", "rel": "Micafungin"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "dewet-2004", "topic": "esoph", "theme": "cand", "year": 2004, "title": "A randomized, double-blind, parallel-group, dose-response study of micafungin compared with fluconazole for the treatment of esophageal candidiasis in HIV-positive patients", "acronym": "", "short": "Micafungin vs fluconazole", "authors": "de Wet N, Llanos-Cuentas A, Suleiman J, et al.", "journal": "Clin Infect Dis", "citation": "Clin Infect Dis 2004;39(6):842–9", "pmid": "15472817", "doi": "10.1086/423377", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "What micafungin dose matches fluconazole?", "population": "HIV-positive patients with esophageal candidiasis.", "n": "245", "intervention": "Micafungin 50, 100 or 150 mg/day IV", "comparator": "Fluconazole 200 mg/day IV", "findings": [{"text": "Endoscopic cure 68.8%, 77.4% and 89.8% by micafungin dose.", "endpoint": "primary"}, {"text": "Micafungin 100–150 mg 83.5% vs fluconazole 86.7% (95% CI −14.0% to 7.7%).", "endpoint": "secondary"}], "significance": "Defined the effective micafungin dose.", "impact": "Supports 150 mg/day micafungin as an alternative.", "limitations": "Small arms; HIV-only.", "keywords": "micafungin echinocandin fluconazole esophageal candidiasis HIV dose", "related": [{"id": "krause-2004", "rel": "Anidulafungin"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "kikendall-1983", "topic": "esoph", "theme": "pill", "year": 1983, "title": "Pill-induced esophageal injury. Case reports and review of the medical literature", "acronym": "", "short": "Pill-induced esophageal injury", "authors": "Kikendall JW, Friedman AC, Oyewole MA, et al.", "journal": "Dig Dis Sci", "citation": "Dig Dis Sci 1983;28(2):174–82", "pmid": "6825537", "doi": "10.1007/BF01315148", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Which drugs injure the esophagus and how?", "population": "Four new cases plus a literature review.", "n": "225 cases (4 new, 221 published)", "intervention": "26 different medications", "comparator": "—", "findings": [{"text": "Pills failing to transit the esophagus caused local esophagitis.", "endpoint": "primary"}, {"text": "Most cases self-limited; rare mediastinal penetration, bleeding and death.", "endpoint": "secondary"}], "significance": "Defined pill esophagitis as an entity.", "impact": "Advice to take pills upright with plenty of fluid, not just before bed.", "limitations": "Case reports and review.", "keywords": "pill esophagitis drug-induced esophageal injury tablets doxycycline", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "egertonwarburton-2014", "topic": "nv", "theme": "ed", "year": 2014, "title": "Antiemetic use for nausea and vomiting in adult emergency department patients: randomized controlled trial comparing ondansetron, metoclopramide, and placebo", "acronym": "", "short": "Ondansetron vs metoclopramide vs placebo in the ED", "authors": "Egerton-Warburton D, Meek R, Mee MJ, et al.", "journal": "Ann Emerg Med", "citation": "Ann Emerg Med 2014;64(5):526–532.e1", "pmid": "24818542", "doi": "10.1016/j.annemergmed.2014.03.017", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Do antiemetics reduce nausea more than placebo in adult ED patients?", "population": "Adults with nausea and vomiting at 2 Melbourne EDs.", "n": "270 (258 analyzed)", "intervention": "Ondansetron 4 mg IV or metoclopramide 20 mg IV", "comparator": "Saline placebo", "findings": [{"text": "Nausea VAS fell by 27 mm (ondansetron), 28 mm (metoclopramide) and 23 mm (placebo); no clear difference.", "endpoint": "primary"}, {"text": "Rescue medication: 34.5%, 17.9% and 36.3%.", "endpoint": "secondary"}], "significance": "Questioned routine antiemetics for mild undifferentiated nausea.", "impact": "Supports treating the cause and reassessing rather than reflexive antiemetics.", "limitations": "Mixed causes; single region.", "keywords": "ondansetron metoclopramide placebo emergency department nausea vomiting", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "abas-2014", "topic": "nv", "theme": "ed", "year": 2014, "title": "Ondansetron compared with metoclopramide for hyperemesis gravidarum: a randomized controlled trial", "acronym": "", "short": "Ondansetron vs metoclopramide in hyperemesis", "authors": "Abas MN, Tan PC, Azmi N, et al.", "journal": "Obstet Gynecol", "citation": "Obstet Gynecol 2014;123(6):1272–1279", "pmid": "24807340", "doi": "10.1097/AOG.0000000000000242", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is ondansetron better than metoclopramide for hyperemesis gravidarum?", "population": "Women admitted with hyperemesis gravidarum.", "n": "160", "intervention": "Ondansetron 4 mg IV every 8 h", "comparator": "Metoclopramide 10 mg IV every 8 h", "findings": [{"text": "Well-being, vomiting episodes and nausea scores similar.", "endpoint": "primary"}, {"text": "Less drowsiness (12.5% vs 30%), dry mouth (10% vs 23.8%) and persistent ketonuria with ondansetron.", "endpoint": "secondary"}], "significance": "Equal efficacy with a better side-effect profile for ondansetron.", "impact": "Either drug can be used; side effects guide choice.", "limitations": "24-hour follow-up only.", "keywords": "hyperemesis gravidarum ondansetron metoclopramide pregnancy nausea", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "allen-2004", "topic": "nv", "theme": "chs", "year": 2004, "title": "Cannabinoid hyperemesis: cyclical hyperemesis in association with chronic cannabis abuse", "acronym": "", "short": "First description of cannabinoid hyperemesis", "authors": "Allen JH, de Moore GM, Heddle R, et al.", "journal": "Gut", "citation": "Gut 2004;53(11):1566–70", "pmid": "15479672", "doi": "10.1136/gut.2003.036350", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is chronic cannabis use linked to cyclical vomiting?", "population": "Patients with chronic cannabis use and cyclical vomiting.", "n": "9 (of 19 identified)", "intervention": "Cannabis cessation", "comparator": "—", "findings": [{"text": "Cannabis use preceded vomiting in all; stopping cannabis ended vomiting in 7.", "endpoint": "primary"}, {"text": "Rechallenge brought symptoms back; 9 of 10 showed compulsive hot bathing.", "endpoint": "secondary"}], "significance": "Named cannabinoid hyperemesis syndrome.", "impact": "Cannabis cessation is the definitive treatment.", "limitations": "Small case series.", "keywords": "cannabinoid hyperemesis syndrome cannabis cyclical vomiting hot bathing", "related": [{"id": "ruberto-2021", "rel": "Acute treatment"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "ruberto-2021", "topic": "nv", "theme": "chs", "year": 2021, "title": "Intravenous Haloperidol Versus Ondansetron for Cannabis Hyperemesis Syndrome (HaVOC): A Randomized, Controlled Trial", "acronym": "HaVOC", "short": "HaVOC (haloperidol vs ondansetron)", "authors": "Ruberto AJ, Sivilotti MLA, Forrester S, et al.", "journal": "Ann Emerg Med", "citation": "Ann Emerg Med 2021;77(6):613–619", "pmid": "33160719", "doi": "10.1016/j.annemergmed.2020.08.021", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "GRACE-4 2024: haloperidol or droperidol suggested in addition to usual care for cannabinoid hyperemesis in the ED.", "question": "Is haloperidol better than ondansetron for cannabinoid hyperemesis?", "population": "Cannabis users with active vomiting in the ED.", "n": "33 (30 treated)", "intervention": "Haloperidol 0.05 or 0.1 mg/kg IV", "comparator": "Ondansetron 8 mg IV", "findings": [{"text": "Greater reduction in pain and nausea at 2 h (difference 2.3 cm, 95% CI 0.6–4.0).", "endpoint": "primary"}, {"text": "Less rescue antiemetic use (31% vs 59%) and shorter ED stay (3.1 vs 5.6 h).", "endpoint": "secondary"}, {"text": "Two returns with acute dystonia, both on the higher haloperidol dose.", "endpoint": "other"}], "significance": "First RCT of acute treatment for cannabinoid hyperemesis.", "impact": "Haloperidol is now suggested for ED management.", "limitations": "Very small; triple-blind but underpowered for safety.", "keywords": "HaVOC haloperidol ondansetron cannabinoid hyperemesis emergency department", "related": [{"id": "allen-2004", "rel": "Syndrome described"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "hesketh-2003", "topic": "nv", "theme": "cinv", "year": 2003, "title": "The oral neurokinin-1 antagonist aprepitant for the prevention of chemotherapy-induced nausea and vomiting: a multinational, randomized, double-blind, placebo-controlled trial in patients receiving high-dose cisplatin--the Aprepitant Protocol 052 Study Group", "acronym": "", "short": "Aprepitant with cisplatin", "authors": "Hesketh PJ, Grunberg SM, Gralla RJ, et al.", "journal": "J Clin Oncol", "citation": "J Clin Oncol 2003;21(22):4112–9", "pmid": "14559886", "doi": "10.1200/JCO.2003.01.095", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does adding aprepitant improve protection against cisplatin-induced vomiting?", "population": "First course of cisplatin ≥70 mg/m².", "n": "520", "intervention": "Aprepitant + ondansetron + dexamethasone", "comparator": "Ondansetron + dexamethasone", "findings": [{"text": "Complete response days 1–5: 72.7% vs 52.3% (P<.001).", "endpoint": "primary"}, {"text": "Benefit greatest in the delayed phase (days 2–5).", "endpoint": "secondary"}], "significance": "Established NK1 antagonists for highly emetogenic chemotherapy.", "impact": "Three-drug prophylaxis became standard.", "limitations": "Cisplatin regimens only.", "keywords": "aprepitant NK1 antagonist cisplatin chemotherapy-induced nausea vomiting", "related": [{"id": "navari-2016", "rel": "Adding olanzapine"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "navari-2016", "topic": "nv", "theme": "cinv", "year": 2016, "title": "Olanzapine for the Prevention of Chemotherapy-Induced Nausea and Vomiting", "acronym": "", "short": "Olanzapine for CINV", "authors": "Navari RM, Qin R, Ruddy KJ, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2016;375(2):134–42", "pmid": "27410922", "doi": "10.1056/NEJMoa1515725", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ASCO 2020: olanzapine is part of adult prophylactic regimens, with a 5-mg dose option.", "question": "Does olanzapine added to triple prophylaxis prevent nausea?", "population": "Chemotherapy-naive patients on cisplatin or cyclophosphamide-doxorubicin.", "n": "380", "intervention": "Olanzapine 10 mg days 1–4 + dexamethasone, NK1 antagonist and 5-HT3 antagonist", "comparator": "Placebo + same three drugs", "findings": [{"text": "No nausea in the first 24 h: 74% vs 45% (P=0.002); overall 120 h: 37% vs 22%.", "endpoint": "primary"}, {"text": "Complete response higher in all periods (e.g. 86% vs 65% first 24 h).", "endpoint": "secondary"}, {"text": "Severe sedation in 5% on day 2.", "endpoint": "other"}], "significance": "Added a fourth drug that targets nausea specifically.", "impact": "Four-drug prophylaxis for highly emetogenic chemotherapy.", "limitations": "Sedation; 10 mg dose used.", "keywords": "olanzapine chemotherapy-induced nausea vomiting prophylaxis cisplatin", "related": [{"id": "hesketh-2003", "rel": "Aprepitant"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "loh-2000", "topic": "fb", "theme": "fb", "year": 2000, "title": "Complications of foreign bodies in the esophagus", "acronym": "", "short": "Complications of esophageal foreign bodies", "authors": "Loh KS, Tan LK, Smith JD, et al.", "journal": "Otolaryngol Head Neck Surg", "citation": "Otolaryngol Head Neck Surg 2000;123(5):613–6", "pmid": "11077351", "doi": "10.1067/mhn.2000.110616", "design": "retro", "landmark": true, "practiceChanging": true, "pcBasis": "ESGE 2016: urgent (within 24 h) endoscopy for esophageal foreign bodies without complete obstruction; emergent for complete obstruction.", "question": "What predicts major complications of esophageal foreign bodies?", "population": "Patients with esophageal foreign bodies over 7 years; case-control.", "n": "273", "intervention": "Major complications (20)", "comparator": "No or minor complications (253)", "findings": [{"text": "Major complication rate 7.3%; 2 deaths.", "endpoint": "primary"}, {"text": "Only duration of impaction and white cell count were associated with major complications.", "endpoint": "secondary"}], "significance": "Linked delay to harm.", "impact": "Supports time-based targets for endoscopic removal.", "limitations": "Retrospective, single centre.", "keywords": "esophageal foreign body complications duration white cell count perforation", "related": [{"id": "litovitz-2010", "rel": "Battery timing"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "litovitz-2010", "topic": "fb", "theme": "bat", "year": 2010, "title": "Emerging battery-ingestion hazard: clinical implications", "acronym": "", "short": "Button battery hazard", "authors": "Litovitz T, Whitaker N, Clark L, et al.", "journal": "Pediatrics", "citation": "Pediatrics 2010;125(6):1168–77", "pmid": "20498173", "doi": "10.1542/peds.2009-3037", "design": "retro", "landmark": true, "practiceChanging": true, "pcBasis": "ESGE 2016: emergent endoscopy (preferably within 2 h, at the latest 6 h) for batteries in the esophagus.", "question": "Are button battery ingestion outcomes getting worse, and why?", "population": "US poison center and battery hotline data plus published severe cases.", "n": "56,535 poison center cases; 8648 hotline cases", "intervention": "Button battery ingestion", "comparator": "Over time and by cell type", "findings": [{"text": "6.7-fold rise in the share of ingestions with major or fatal outcomes, 1985–2009.", "endpoint": "primary"}, {"text": "20-mm lithium cells and age under 4 drove severe outcomes; serious burns within 2–2.5 h.", "endpoint": "secondary"}, {"text": "Most fatal cases (92%) were unwitnessed; at least 54% of deaths were first misdiagnosed.", "endpoint": "other"}], "significance": "Made esophageal batteries a true emergency.", "impact": "Emergent removal and prevention campaigns.", "limitations": "Surveillance data; reporting bias.", "keywords": "button battery ingestion lithium cell children esophageal burn emergency", "related": [{"id": "anfang-2019", "rel": "Honey and sucralfate"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "anfang-2019", "topic": "fb", "theme": "bat", "year": 2019, "title": "pH-neutralizing esophageal irrigations as a novel mitigation strategy for button battery injury", "acronym": "", "short": "Honey and sucralfate for battery injury", "authors": "Anfang RR, Jatana KR, Linn RL, et al.", "journal": "Laryngoscope", "citation": "Laryngoscope 2019;129(1):49–57", "pmid": "29889306", "doi": "10.1002/lary.27312", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Can household or clinical liquids limit button battery burns before removal?", "population": "Cadaveric and live piglet esophagus.", "n": "Animal model", "intervention": "Honey or sucralfate irrigation every 10 min", "comparator": "Saline", "findings": [{"text": "Honey and sucralfate neutralized the tissue pH rise.", "endpoint": "primary"}, {"text": "Shallower full-thickness injury and less spread into deep muscle (P<.05).", "endpoint": "secondary"}], "significance": "Introduced pre-removal mitigation.", "impact": "Honey at home and sucralfate in hospital are widely advised while arranging removal.", "limitations": "Animal data only; not a substitute for urgent removal.", "keywords": "button battery honey sucralfate mitigation pH esophageal injury piglet", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "zargar-1991", "topic": "fb", "theme": "caus", "year": 1991, "title": "The role of fiberoptic endoscopy in the management of corrosive ingestion and modified endoscopic classification of burns", "acronym": "", "short": "Zargar caustic burn grading", "authors": "Zargar SA, Kochhar R, Mehta S, et al.", "journal": "Gastrointest Endosc", "citation": "Gastrointest Endosc 1991;37(2):165–9", "pmid": "2032601", "doi": "10.1016/s0016-5107(91)70678-0", "design": "cohort", "landmark": true, "practiceChanging": true, "pcBasis": "Indian Society of Gastroenterology 2025: Zargar grade ≤2a can feed early and go home; grade ≥2b needs admission.", "question": "Does early endoscopy grade predict outcome after caustic ingestion?", "population": "Prospective series of corrosive ingestion.", "n": "81", "intervention": "Early endoscopy with modified grading (2a/2b, 3a/3b)", "comparator": "—", "findings": [{"text": "Grades 0, 1 and 2a recovered without sequelae.", "endpoint": "primary"}, {"text": "71.4% of grade 2b and all surviving grade 3 patients developed strictures; deaths only in grade 3.", "endpoint": "secondary"}, {"text": "Oropharyngeal injury did not predict GI injury; no endoscopy complications.", "endpoint": "other"}], "significance": "Created the grading system still used today.", "impact": "Guides admission, feeding and stricture follow-up.", "limitations": "Single centre; small.", "keywords": "Zargar classification caustic corrosive ingestion endoscopy grading stricture", "related": [{"id": "chirica-2016", "rel": "CT grading"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chirica-2016", "topic": "fb", "theme": "caus", "year": 2016, "title": "Computed Tomography Evaluation of Esophagogastric Necrosis After Caustic Ingestion", "acronym": "", "short": "CT for caustic necrosis", "authors": "Chirica M, Resche-Rigon M, Zagdanski AM, et al.", "journal": "Ann Surg", "citation": "Ann Surg 2016;264(1):107–13", "pmid": "27123808", "doi": "10.1097/SLA.0000000000001459", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Can CT replace endoscopy to decide surgery after caustic ingestion?", "population": "Adults after caustic ingestion at a French referral centre.", "n": "120", "intervention": "CT signs of transmural necrosis", "comparator": "Endoscopic grade 3b", "findings": [{"text": "CT alone or CT plus endoscopy would have avoided 19 unnecessary esophagectomies and 16 laparotomies vs endoscopy alone.", "endpoint": "primary"}, {"text": "Endoscopy never corrected a wrong CT decision.", "endpoint": "secondary"}], "significance": "Challenged endoscopy as the only triage tool.", "impact": "CT is used in some centres for surgical decisions.", "limitations": "Single expert centre; guidelines still differ.", "keywords": "CT computed tomography caustic ingestion necrosis esophagectomy endoscopy", "related": [{"id": "zargar-1991", "rel": "Endoscopic grading"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "fasano-2003", "topic": "cel", "theme": "epi", "year": 2003, "title": "Prevalence of celiac disease in at-risk and not-at-risk groups in the United States: a large multicenter study", "acronym": "", "short": "US prevalence study", "authors": "Fasano A, Berti I, Gerarduzzi T, et al.", "journal": "Arch Intern Med", "citation": "Arch Intern Med 2003;163(3):286–92", "pmid": "12578508", "doi": "10.1001/archinte.163.3.286", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How common is celiac disease in at-risk and not-at-risk groups in the US?", "population": "Relatives of patients, symptomatic patients and not-at-risk people screened serologically.", "n": "13,145", "intervention": "EMA screening with biopsy confirmation", "comparator": "Across risk groups", "findings": [{"text": "Prevalence 1:22 in first-degree relatives, 1:39 in second-degree relatives, 1:56 in symptomatic patients.", "endpoint": "primary"}, {"text": "1:133 in people without risk factors; all EMA-positive patients biopsied had celiac lesions.", "endpoint": "secondary"}], "significance": "Showed celiac disease is common in the US.", "impact": "Prompted case finding in relatives and associated conditions.", "limitations": "Not all EMA-positive people were biopsied.", "keywords": "celiac disease prevalence United States first-degree relatives endomysial antibody screening", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "ludvigsson-2013", "topic": "cel", "theme": "epi", "year": 2013, "title": "The Oslo definitions for coeliac disease and related terms", "acronym": "", "short": "Oslo definitions", "authors": "Ludvigsson JF, Leffler DA, Bai JC, et al.", "journal": "Gut", "citation": "Gut 2013;62(1):43–52", "pmid": "22345659", "doi": "10.1136/gutjnl-2011-301346", "design": "consensus", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How should celiac disease and gluten-related terms be defined?", "population": "Multidisciplinary task force of 16 physicians from 7 countries.", "n": "—", "intervention": "Literature review, survey and consensus", "comparator": "—", "findings": [{"text": "Defined celiac disease as a chronic immune-mediated small intestinal enteropathy triggered by gluten in genetically predisposed people.", "endpoint": "primary"}, {"text": "Recommended \"gluten-related disorders\" as the umbrella term and dropped \"gluten intolerance\".", "endpoint": "secondary"}], "significance": "Gave clinicians and researchers shared language.", "impact": "Terms such as classical and potential celiac disease are now standard.", "limitations": "Consensus.", "keywords": "Oslo definitions celiac disease terminology classical non-classical potential refractory", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "lionetti-2014", "topic": "cel", "theme": "prev", "year": 2014, "title": "Introduction of gluten, HLA status, and the risk of celiac disease in children", "acronym": "", "short": "Delayed gluten introduction (CELIPREV)", "authors": "Lionetti E, Castellaneta S, Francavilla R, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2014;371(14):1295–303", "pmid": "25271602", "doi": "10.1056/NEJMoa1400697", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does delaying gluten until 12 months prevent celiac disease in at-risk infants?", "population": "Newborns with a first-degree relative with celiac disease.", "n": "832", "intervention": "Gluten at 12 months", "comparator": "Gluten at 6 months", "findings": [{"text": "At 2 years, autoimmunity 16% vs 7% and overt disease 12% vs 5% with earlier gluten.", "endpoint": "secondary"}, {"text": "At 5 years, no difference: autoimmunity 21% vs 20%, overt disease 16% vs 16%.", "endpoint": "primary"}, {"text": "High-risk HLA doubled risk at 10 years (overt disease 26% vs 16%).", "endpoint": "other"}], "significance": "Delay postponed but did not prevent disease.", "impact": "No advice to delay gluten introduction.", "limitations": "At-risk families only.", "keywords": "gluten introduction timing infants celiac disease prevention HLA", "related": [{"id": "vriezinga-2014", "rel": "PreventCD"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "vriezinga-2014", "topic": "cel", "theme": "prev", "year": 2014, "title": "Randomized feeding intervention in infants at high risk for celiac disease", "acronym": "PreventCD", "short": "PreventCD (early small-dose gluten)", "authors": "Vriezinga SL, Auricchio R, Bravi E, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2014;371(14):1304–15", "pmid": "25271603", "doi": "10.1056/NEJMoa1404172", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does small-dose gluten at 16–24 weeks induce tolerance in high-risk infants?", "population": "HLA-DQ2/DQ8-positive infants with a first-degree relative with celiac disease.", "n": "944", "intervention": "100 mg gluten daily from 16 to 24 weeks", "comparator": "Placebo", "findings": [{"text": "Celiac disease by 3 years 5.9% vs 4.5% (HR 1.23, 95% CI 0.79–1.91).", "endpoint": "primary"}], "significance": "Early tolerance induction did not work.", "impact": "No specific timing of gluten introduction is recommended to prevent celiac disease.", "limitations": "High-risk European infants.", "keywords": "PreventCD gluten tolerance infants celiac disease prevention breastfeeding", "related": [{"id": "lionetti-2014", "rel": "Delayed gluten"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "werkstetter-2017", "topic": "cel", "theme": "dx", "year": 2017, "title": "Accuracy in Diagnosis of Celiac Disease Without Biopsies in Clinical Practice", "acronym": "ProCeDE", "short": "ProCeDE (no-biopsy diagnosis in children)", "authors": "Werkstetter KJ, Korponay-Szabó IR, Popp A, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2017;153(4):924–935", "pmid": "28624578", "doi": "10.1053/j.gastro.2017.06.002", "design": "cohort", "landmark": true, "practiceChanging": true, "pcBasis": "ESPGHAN 2020: with tTG-IgA ≥10× ULN and positive EMA on a second sample, children can be diagnosed without biopsy.", "question": "How accurate is the no-biopsy approach in children?", "population": "Children with positive tTG-IgA at 33 centres in 21 countries.", "n": "707", "intervention": "tTG-IgA ≥10× ULN + positive EMA + symptoms", "comparator": "Biopsy (central review)", "findings": [{"text": "Positive predictive value 99.75% with any symptom; 100% with malabsorption symptoms.", "endpoint": "primary"}, {"text": "Adding HLA testing did not improve accuracy.", "endpoint": "secondary"}], "significance": "Validated biopsy-free diagnosis in children.", "impact": "HLA testing and symptoms became optional in ESPGHAN 2020.", "limitations": "Children only; lab assays differ at lower titres.", "keywords": "ProCeDE no-biopsy celiac diagnosis children tissue transglutaminase 10x ULN EMA", "related": [{"id": "penny-2021", "rel": "Adults"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "penny-2021", "topic": "cel", "theme": "dx", "year": 2021, "title": "Accuracy of a no-biopsy approach for the diagnosis of coeliac disease across different adult cohorts", "acronym": "", "short": "No-biopsy approach in adults", "authors": "Penny HA, Raju SA, Lau MS, et al.", "journal": "Gut", "citation": "Gut 2021;70(5):876–883", "pmid": "33139268", "doi": "10.1136/gutjnl-2020-320913", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does tTG-IgA ≥10× ULN identify adults with celiac villous atrophy?", "population": "Three adult cohorts (UK specialist clinic, UK endoscopy referrals, international).", "n": "1417", "intervention": "tTG-IgA ≥10× ULN", "comparator": "Marsh 3 histology", "findings": [{"text": "Positive predictive value 98.7%, 100% and 95.2% across the three cohorts.", "endpoint": "primary"}, {"text": "Sensitivity only 30–54%, so many adults still need biopsy.", "endpoint": "secondary"}], "significance": "Extended the no-biopsy idea to adults.", "impact": "Adult no-biopsy diagnosis is debated across guidelines.", "limitations": "Sensitivity low; assays not standardized.", "keywords": "no-biopsy adult celiac diagnosis tissue transglutaminase 10x ULN Marsh 3", "related": [{"id": "werkstetter-2017", "rel": "Children"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "lebwohl-2017", "topic": "cel", "theme": "prev", "year": 2017, "title": "Long term gluten consumption in adults without celiac disease and risk of coronary heart disease: prospective cohort study", "acronym": "", "short": "Gluten intake and heart disease", "authors": "Lebwohl B, Cao Y, Zong G, et al.", "journal": "BMJ", "citation": "BMJ 2017;357:j1892", "pmid": "28465308", "doi": "10.1136/bmj.j1892", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is long-term gluten intake linked to coronary heart disease in people without celiac disease?", "population": "Nurses' Health Study and Health Professionals Follow-up Study.", "n": "110,017", "intervention": "Highest fifth of gluten intake", "comparator": "Lowest fifth", "findings": [{"text": "Adjusted HR for coronary heart disease 0.95 (95% CI 0.88–1.02).", "endpoint": "primary"}, {"text": "After adjusting for refined grains, gluten linked to whole grains was associated with lower risk.", "endpoint": "secondary"}], "significance": "No heart benefit from avoiding gluten without celiac disease.", "impact": "A gluten-free diet is not advised for people without a gluten-related disorder.", "limitations": "Food questionnaires; observational.", "keywords": "gluten intake coronary heart disease cohort gluten-free diet without celiac", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "halmos-2014", "topic": "cdiar", "theme": "ibs", "year": 2014, "title": "A diet low in FODMAPs reduces symptoms of irritable bowel syndrome", "acronym": "", "short": "Low-FODMAP diet", "authors": "Halmos EP, Power VA, Shepherd SJ, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2014;146(1):67–75.e5", "pmid": "24076059", "doi": "10.1053/j.gastro.2013.09.046", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2021: a limited trial of a low-FODMAP diet is recommended to improve global IBS symptoms.", "question": "Does a low-FODMAP diet reduce IBS symptoms?", "population": "IBS patients and healthy controls; almost all food provided.", "n": "30 IBS + 8 controls", "intervention": "Low-FODMAP diet for 21 days (crossover)", "comparator": "Typical Australian diet", "findings": [{"text": "Overall symptom score 22.8 vs 44.9 mm (P<.001).", "endpoint": "primary"}, {"text": "Less bloating, pain and wind; all subtypes more satisfied with stool consistency.", "endpoint": "secondary"}], "significance": "Tightly controlled evidence for the low-FODMAP approach.", "impact": "Dietitian-led low-FODMAP diet is part of first-line IBS care.", "limitations": "Small; short; food provided.", "keywords": "low FODMAP diet irritable bowel syndrome crossover feeding", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "pimentel-2011", "topic": "cdiar", "theme": "ibs", "year": 2011, "title": "Rifaximin therapy for patients with irritable bowel syndrome without constipation", "acronym": "TARGET", "short": "TARGET 1 and 2 (rifaximin)", "authors": "Pimentel M, Lembo A, Chey WD, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2011;364(1):22–32", "pmid": "21208106", "doi": "10.1056/NEJMoa1004409", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2021: rifaximin is recommended to treat global IBS-D symptoms.", "question": "Does a 2-week course of rifaximin relieve IBS without constipation?", "population": "IBS without constipation; two identical phase 3 trials.", "n": "Two trials (total not stated in abstract)", "intervention": "Rifaximin 550 mg three times daily for 2 weeks", "comparator": "Placebo", "findings": [{"text": "Adequate relief of global symptoms 40.7% vs 31.7% (P<0.001, combined).", "endpoint": "primary"}, {"text": "Adequate relief of bloating 40.2% vs 30.3%.", "endpoint": "secondary"}, {"text": "Adverse events similar.", "endpoint": "other"}], "significance": "First short-course antibiotic shown to help IBS.", "impact": "Rifaximin is a standard IBS-D option.", "limitations": "Modest effect; symptoms often recur.", "keywords": "TARGET rifaximin irritable bowel syndrome diarrhea bloating antibiotic", "related": [{"id": "lembo-2016", "rel": "Eluxadoline"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "lembo-2016", "topic": "cdiar", "theme": "ibs", "year": 2016, "title": "Eluxadoline for Irritable Bowel Syndrome with Diarrhea", "acronym": "", "short": "Eluxadoline phase 3 trials", "authors": "Lembo AJ, Lacy BE, Zuckerman MJ, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2016;374(3):242–53", "pmid": "26789872", "doi": "10.1056/NEJMoa1505180", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2022: conditional recommendation for eluxadoline in IBS-D (moderate certainty).", "question": "Does eluxadoline improve pain and stool consistency in IBS-D?", "population": "Adults with IBS-D; two phase 3 trials (26 and 52 weeks).", "n": "2427", "intervention": "Eluxadoline 75 or 100 mg twice daily", "comparator": "Placebo", "findings": [{"text": "Composite response weeks 1–12: 23.9–29.6% vs 16.2–17.1%.", "endpoint": "primary"}, {"text": "Weeks 1–26: 29.3–32.7% (100 mg) vs 19.0–20.2%.", "endpoint": "primary"}, {"text": "Pancreatitis in 0.3% of the safety population.", "endpoint": "other"}], "significance": "Added a mixed opioid receptor drug for IBS-D.", "impact": "Avoid without a gallbladder or with heavy alcohol use.", "limitations": "Modest absolute benefit; pancreatitis risk.", "keywords": "eluxadoline irritable bowel syndrome diarrhea opioid receptor pancreatitis", "related": [{"id": "pimentel-2011", "rel": "Rifaximin"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "miehlke-2002", "topic": "cdiar", "theme": "mc", "year": 2002, "title": "Budesonide treatment for collagenous colitis: a randomized, double-blind, placebo-controlled, multicenter trial", "acronym": "", "short": "Budesonide for collagenous colitis", "authors": "Miehlke S, Heymer P, Bethke B, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2002;123(4):978–84", "pmid": "12360457", "doi": "10.1053/gast.2002.36042", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does budesonide induce remission in collagenous colitis?", "population": "Histologically proven collagenous colitis with chronic diarrhea.", "n": "51", "intervention": "Budesonide 9 mg/day for 6 weeks", "comparator": "Placebo", "findings": [{"text": "Clinical remission 76.9% vs 12.0% (ITT; P<0.001).", "endpoint": "primary"}, {"text": "Histologic improvement 60.9% vs 4.5%.", "endpoint": "secondary"}], "significance": "Established budesonide as the main induction drug.", "impact": "Budesonide is first-line for microscopic colitis.", "limitations": "Small.", "keywords": "budesonide collagenous colitis microscopic colitis induction remission", "related": [{"id": "miehlke-2008", "rel": "Maintenance"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "miehlke-2008", "topic": "cdiar", "theme": "mc", "year": 2008, "title": "Oral budesonide for maintenance treatment of collagenous colitis: a randomized, double-blind, placebo-controlled trial", "acronym": "", "short": "Budesonide maintenance in collagenous colitis", "authors": "Miehlke S, Madisch A, Bethke B, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2008;135(5):1510–6", "pmid": "18926826", "doi": "10.1053/j.gastro.2008.07.081", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does low-dose budesonide prevent relapse of collagenous colitis?", "population": "Collagenous colitis in remission after open-label budesonide.", "n": "48 (46 randomized)", "intervention": "Budesonide 6 mg/day for 6 months", "comparator": "Placebo", "findings": [{"text": "Relapse 26% vs 65% (P=.022); most relapses within 2 months.", "endpoint": "primary"}], "significance": "Showed relapse is common and preventable.", "impact": "Low-dose maintenance for relapsing disease.", "limitations": "6 months only.", "keywords": "budesonide maintenance collagenous colitis relapse", "related": [{"id": "miehlke-2002", "rel": "Induction"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "miehlke-2009", "topic": "cdiar", "theme": "mc", "year": 2009, "title": "Budesonide is effective in treating lymphocytic colitis: a randomized double-blind placebo-controlled study", "acronym": "", "short": "Budesonide for lymphocytic colitis", "authors": "Miehlke S, Madisch A, Karimi D, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2009;136(7):2092–100", "pmid": "19303012", "doi": "10.1053/j.gastro.2009.02.078", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does budesonide work in lymphocytic colitis?", "population": "Lymphocytic colitis with chronic diarrhea.", "n": "42", "intervention": "Budesonide 9 mg/day for 6 weeks", "comparator": "Placebo", "findings": [{"text": "Clinical remission 86% vs 48% (P=.010).", "endpoint": "primary"}, {"text": "Histologic remission 73% vs 31%.", "endpoint": "secondary"}, {"text": "44% relapsed after a mean 14 months; most responded to retreatment.", "endpoint": "other"}], "significance": "Extended budesonide to lymphocytic colitis.", "impact": "Same approach for both subtypes.", "limitations": "Small.", "keywords": "budesonide lymphocytic colitis microscopic colitis remission", "related": [{"id": "miehlke-2002", "rel": "Collagenous colitis"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "wedlake-2009", "topic": "cdiar", "theme": "bad", "year": 2009, "title": "Systematic review: the prevalence of idiopathic bile acid malabsorption as diagnosed by SeHCAT scanning in patients with diarrhoea-predominant irritable bowel syndrome", "acronym": "", "short": "Bile acid malabsorption in IBS-D", "authors": "Wedlake L, A'Hern R, Russell D, et al.", "journal": "Aliment Pharmacol Ther", "citation": "Aliment Pharmacol Ther 2009;30(7):707–17", "pmid": "19570102", "doi": "10.1111/j.1365-2036.2009.04081.x", "design": "sr", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How often does bile acid malabsorption explain IBS-D symptoms?", "population": "IBS-D patients tested with SeHCAT; 18 studies.", "n": "1223", "intervention": "SeHCAT retention", "comparator": "—", "findings": [{"text": "Prevalence: 10% severe (<5%), 32% moderate (<10%), 26% mild (<15%).", "endpoint": "primary"}, {"text": "Colestyramine response 96%, 80% and 70% by severity.", "endpoint": "secondary"}], "significance": "Showed bile acid diarrhea is common in IBS-D.", "impact": "Bile acid testing or a binder trial is part of chronic diarrhea work-up.", "limitations": "Heterogeneous studies; SeHCAT unavailable in the US.", "keywords": "bile acid malabsorption SeHCAT IBS-D colestyramine bile acid diarrhea", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "boelens-2013", "topic": "cap", "theme": "wall", "year": 2013, "title": "A double-blind, randomized, controlled trial on surgery for chronic abdominal pain due to anterior cutaneous nerve entrapment syndrome", "acronym": "", "short": "Neurectomy vs sham for ACNES", "authors": "Boelens OB, van Assen T, Houterman S, et al.", "journal": "Ann Surg", "citation": "Ann Surg 2013;257(5):845–9", "pmid": "23470571", "doi": "10.1097/SLA.0b013e318285f930", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does neurectomy relieve anterior cutaneous nerve entrapment syndrome?", "population": "Adults with ACNES refractory to conservative treatment.", "n": "44", "intervention": "Neurectomy (open day-care surgery)", "comparator": "Sham surgery", "findings": [{"text": "Successful pain response 16/22 vs 4/22 (P=0.001).", "endpoint": "primary"}, {"text": "Complications: hematoma 5, infection 1, worsened pain 1.", "endpoint": "secondary"}], "significance": "First blinded evidence that ACNES is a real, treatable pain source.", "impact": "Carnett sign and abdominal wall injections belong in the chronic pain work-up.", "limitations": "Single centre; short follow-up.", "keywords": "anterior cutaneous nerve entrapment syndrome ACNES neurectomy abdominal wall pain Carnett", "related": [{"id": "have-2024", "rel": "Long-term results"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "have-2024", "topic": "cap", "theme": "wall", "year": 2024, "title": "Pulsed radiofrequency or surgery for anterior cutaneous nerve entrapment syndrome: Long-term results of a randomized controlled trial", "acronym": "", "short": "PULSE long-term (radiofrequency vs surgery)", "authors": "Have TT, Geffen STV, Zwaans WAR, et al.", "journal": "Pain Pract", "citation": "Pain Pract 2024;24(2):288–295", "pmid": "37823480", "doi": "10.1111/papr.13305", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How durable are pulsed radiofrequency and surgery for ACNES?", "population": "Patients from the PULSE trial.", "n": "44 of 60 analyzed", "intervention": "Pulsed radiofrequency", "comparator": "Neurectomy", "findings": [{"text": "Pain-free at a median 71.5 months: 61.9% after neurectomy vs 4.3% after one radiofrequency session (21.7% more with repeat sessions).", "endpoint": "primary"}, {"text": "All recurrences occurred within 2 years.", "endpoint": "secondary"}], "significance": "Showed surgery is durable for ACNES.", "impact": "Supports stepped care: injections, then surgery if needed.", "limitations": "Loss to follow-up; small.", "keywords": "ACNES pulsed radiofrequency neurectomy long-term PULSE", "related": [{"id": "boelens-2013", "rel": "Sham-controlled trial"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "keefer-2016", "topic": "cap", "theme": "central", "year": 2016, "title": "Centrally Mediated Disorders of Gastrointestinal Pain", "acronym": "", "short": "Rome IV: CAPS and narcotic bowel", "authors": "Keefer L, Drossman DA, Guthrie E, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2016", "pmid": "27144628", "doi": "10.1053/j.gastro.2016.02.034", "design": "consensus", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How should centrally mediated abdominal pain be defined?", "population": "Rome IV committee.", "n": "—", "intervention": "Consensus definitions", "comparator": "—", "findings": [{"text": "CAPS reflects central sensitization rather than peripheral or motility changes.", "endpoint": "primary"}, {"text": "Narcotic bowel syndrome: pain rises with continued or escalating opioids and improves only with withdrawal.", "endpoint": "secondary"}], "significance": "Named opioid-induced hyperalgesia in the gut.", "impact": "Opioid tapering and neuromodulators are central to care.", "limitations": "Consensus, not trial evidence.", "keywords": "centrally mediated abdominal pain syndrome CAPS narcotic bowel syndrome opioid-induced hyperalgesia Rome IV", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "balwani-2020", "topic": "cap", "theme": "ahp", "year": 2020, "title": "Phase 3 Trial of RNAi Therapeutic Givosiran for Acute Intermittent Porphyria", "acronym": "ENVISION", "short": "ENVISION (givosiran)", "authors": "Balwani M, Sardh E, Ventura P, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2020;382(24):2289–2301", "pmid": "32521132", "doi": "10.1056/NEJMoa1913147", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2023: patients with 4 or more attacks a year should be considered for prophylaxis with IV hemin or subcutaneous givosiran.", "question": "Does givosiran prevent attacks of acute hepatic porphyria?", "population": "Acute hepatic porphyria with recurrent attacks.", "n": "94", "intervention": "Givosiran (RNAi) monthly", "comparator": "Placebo", "findings": [{"text": "Annualized attack rate 3.2 vs 12.5 in acute intermittent porphyria (74% lower, P<0.001).", "endpoint": "primary"}, {"text": "Results were similar across all 94 patients with acute hepatic porphyria.", "endpoint": "secondary"}], "significance": "First prophylactic drug for recurrent porphyria attacks.", "impact": "Givosiran is an option for frequent attacks.", "limitations": "Hepatic and renal adverse events need monitoring.", "keywords": "givosiran ENVISION acute hepatic porphyria acute intermittent porphyria RNAi attacks", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "gatta-2017", "topic": "malab", "theme": "sibo", "year": 2017, "title": "Systematic review with meta-analysis: rifaximin is effective and safe for the treatment of small intestine bacterial overgrowth", "acronym": "", "short": "Rifaximin for SIBO (meta-analysis)", "authors": "Gatta L, Scarpignato C", "journal": "Aliment Pharmacol Ther", "citation": "Aliment Pharmacol Ther 2017;45(5):604–616", "pmid": "28078798", "doi": "10.1111/apt.13928", "design": "meta", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How well does rifaximin eradicate SIBO?", "population": "32 studies of SIBO treatment.", "n": "1331", "intervention": "Rifaximin", "comparator": "—", "findings": [{"text": "Eradication 70.8% (ITT, 95% CI 61.4–78.2).", "endpoint": "primary"}, {"text": "Adverse events 4.6%; symptoms improved in 67.7% after eradication.", "endpoint": "secondary"}], "significance": "Summarized rifaximin as the main SIBO antibiotic.", "impact": "Rifaximin is commonly used first.", "limitations": "High heterogeneity; mostly uncontrolled studies.", "keywords": "rifaximin small intestinal bacterial overgrowth SIBO meta-analysis eradication", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "whitcomb-2010", "topic": "malab", "theme": "epi", "year": 2010, "title": "Pancrelipase delayed-release capsules (CREON) for exocrine pancreatic insufficiency due to chronic pancreatitis or pancreatic surgery: A double-blind randomized trial", "acronym": "", "short": "Pancrelipase (CREON) RCT", "authors": "Whitcomb DC, Lehman GA, Vasileva G, et al.", "journal": "Am J Gastroenterol", "citation": "Am J Gastroenterol 2010;105(10):2276–86", "pmid": "20502447", "doi": "10.1038/ajg.2010.201", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does pancrelipase improve fat absorption in exocrine pancreatic insufficiency?", "population": "EPI from chronic pancreatitis or pancreatic surgery.", "n": "54", "intervention": "Pancrelipase delayed-release capsules", "comparator": "Placebo", "findings": [{"text": "Change in coefficient of fat absorption +31.9 vs +8.7 points (P<0.0001).", "endpoint": "primary"}, {"text": "Greater improvement in nitrogen absorption, stool frequency, stool consistency, abdominal pain and flatulence.", "endpoint": "secondary"}], "significance": "Placebo-controlled proof for modern enzyme capsules.", "impact": "Enzymes with meals are standard EPI care.", "limitations": "Short trial; small.", "keywords": "pancrelipase CREON exocrine pancreatic insufficiency chronic pancreatitis fat absorption", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "jeppesen-2012", "topic": "malab", "theme": "sbs", "year": 2012, "title": "Teduglutide reduces need for parenteral support among patients with short bowel syndrome with intestinal failure", "acronym": "STEPS", "short": "STEPS (teduglutide)", "authors": "Jeppesen PB, Pertkiewicz M, Messing B, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2012;143(6):1473–1481.e3", "pmid": "22982184", "doi": "10.1053/j.gastro.2012.09.007", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does teduglutide reduce parenteral support in short bowel syndrome?", "population": "Short bowel syndrome with intestinal failure.", "n": "86", "intervention": "Teduglutide 0.05 mg/kg/day for 24 weeks", "comparator": "Placebo", "findings": [{"text": "Responders (>20% less parenteral volume) 63% vs 30% (P=.002).", "endpoint": "primary"}, {"text": "Parenteral volume fell 4.4 vs 2.3 L/week; 54% vs 23% gained at least 1 day off per week.", "endpoint": "secondary"}], "significance": "First drug to reduce parenteral dependence.", "impact": "GLP-2 analogues are part of SBS rehabilitation.", "limitations": "24 weeks; cost; polyp surveillance needed.", "keywords": "teduglutide GLP-2 short bowel syndrome intestinal failure parenteral support STEPS", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "wong-2000", "topic": "idiar", "theme": "stec", "year": 2000, "title": "The risk of the hemolytic-uremic syndrome after antibiotic treatment of Escherichia coli O157:H7 infections", "acronym": "", "short": "Antibiotics and HUS in E. coli O157:H7", "authors": "Wong CS, Jelacic S, Habeeb RL, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2000;342(26):1930–6", "pmid": "10874060", "doi": "10.1056/NEJM200006293422601", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does antibiotic treatment raise the risk of hemolytic-uremic syndrome in E. coli O157:H7 infection?", "population": "Children under 10 with E. coli O157:H7 diarrhea.", "n": "71", "intervention": "Antibiotic treatment (9)", "comparator": "No antibiotics (62)", "findings": [{"text": "HUS in 10 children (14%); 5 had received antibiotics.", "endpoint": "primary"}, {"text": "Antibiotics remained a risk factor after adjustment (RR 17.3, 95% CI 2.2 to >100).", "endpoint": "secondary"}], "significance": "Made antibiotic avoidance in suspected STEC standard advice.", "impact": "Test for STEC before treating bloody diarrhea with antibiotics.", "limitations": "Small observational cohort; wide CI.", "keywords": "E. coli O157:H7 STEC hemolytic uremic syndrome antibiotics children", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "freedman-2006", "topic": "idiar", "theme": "peds", "year": 2006, "title": "Oral ondansetron for gastroenteritis in a pediatric emergency department", "acronym": "", "short": "Oral ondansetron in pediatric gastroenteritis", "authors": "Freedman SB, Adler M, Seshadri R, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2006;354(16):1698–705", "pmid": "16625009", "doi": "10.1056/NEJMoa055119", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does oral ondansetron help children with gastroenteritis tolerate oral rehydration?", "population": "Children 6 months–10 years with gastroenteritis and dehydration in a pediatric ED.", "n": "215", "intervention": "Orally disintegrating ondansetron", "comparator": "Placebo", "findings": [{"text": "Vomiting during oral rehydration 14% vs 35% (RR 0.40).", "endpoint": "primary"}, {"text": "IV rehydration 14% vs 31%; ED stay 12% shorter; hospitalization similar (4% vs 5%).", "endpoint": "secondary"}], "significance": "Made oral rehydration succeed more often.", "impact": "Single-dose ondansetron is widely used in pediatric EDs.", "limitations": "Single centre.", "keywords": "ondansetron oral rehydration gastroenteritis children emergency department vomiting", "related": [{"id": "schnadower-2018", "rel": "Probiotics"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "schnadower-2018", "topic": "idiar", "theme": "peds", "year": 2018, "title": "Lactobacillus rhamnosus GG versus Placebo for Acute Gastroenteritis in Children", "acronym": "", "short": "Lactobacillus rhamnosus GG in children", "authors": "Schnadower D, Tarr PI, Casper TC, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2018;379(21):2002–2014", "pmid": "30462938", "doi": "10.1056/NEJMoa1802598", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does LGG reduce the severity of acute gastroenteritis in young children?", "population": "Children 3 months–4 years at 10 US pediatric EDs.", "n": "971", "intervention": "L. rhamnosus GG for 5 days", "comparator": "Placebo", "findings": [{"text": "Moderate-to-severe gastroenteritis 11.8% vs 12.6% (RR 0.96, 95% CI 0.68–1.35).", "endpoint": "primary"}, {"text": "No difference in diarrhea duration (49.7 vs 50.9 h), vomiting or day-care absence.", "endpoint": "secondary"}], "significance": "A large negative trial of a widely used probiotic.", "impact": "Routine probiotics are not supported for pediatric gastroenteritis.", "limitations": "One strain studied.", "keywords": "Lactobacillus rhamnosus GG probiotic acute gastroenteritis children negative trial", "related": [{"id": "freedman-2006", "rel": "Ondansetron"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "riddle-2017", "topic": "idiar", "theme": "td", "year": 2017, "title": "Trial Evaluating Ambulatory Therapy of Travelers' Diarrhea (TrEAT TD) Study: A Randomized Controlled Trial Comparing 3 Single-Dose Antibiotic Regimens With Loperamide", "acronym": "TrEAT TD", "short": "TrEAT TD (single-dose antibiotics)", "authors": "Riddle MS, Connor P, Fraser J, et al.", "journal": "Clin Infect Dis", "citation": "Clin Infect Dis 2017;65(12):2008–2017", "pmid": "29029033", "doi": "10.1093/cid/cix693", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "Travelers' diarrhea guideline 2017: strong evidence supports antimicrobial therapy for most moderate to severe travelers' diarrhea.", "question": "Is single-dose azithromycin or rifaximin as good as levofloxacin for travelers' diarrhea?", "population": "US and UK service members with acute watery diarrhea in 4 countries.", "n": "324", "intervention": "Single-dose azithromycin 500 mg or rifaximin 1650 mg, with loperamide", "comparator": "Single-dose levofloxacin 500 mg with loperamide", "findings": [{"text": "Clinical cure at 24 h: 81.4% levofloxacin, 78.3% azithromycin (noninferior), 74.8% rifaximin (noninferiority not shown).", "endpoint": "primary"}, {"text": "About 91% cured at 48 h and 96% at 72 h in all arms; failures 2–4%.", "endpoint": "secondary"}], "significance": "Supports single-dose therapy with loperamide.", "impact": "Single-dose azithromycin is favored where fluoroquinolone resistance is common.", "limitations": "Military population; watery diarrhea only.", "keywords": "TrEAT TD travelers diarrhea single-dose azithromycin levofloxacin rifaximin loperamide", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "camilleri-2008", "topic": "const", "theme": "cic", "year": 2008, "title": "A placebo-controlled trial of prucalopride for severe chronic constipation", "acronym": "", "short": "Prucalopride phase 3", "authors": "Camilleri M, Kerstens R, Rykx A, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2008;358(22):2344–54", "pmid": "18509121", "doi": "10.1056/NEJMoa0800670", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA-ACG 2023: strong recommendation for prucalopride in chronic idiopathic constipation.", "question": "Does prucalopride help severe chronic constipation?", "population": "Severe chronic constipation (≤2 complete bowel movements/week).", "n": "620", "intervention": "Prucalopride 2 or 4 mg daily for 12 weeks", "comparator": "Placebo", "findings": [{"text": "≥3 spontaneous complete bowel movements/week: 30.9% (2 mg), 28.4% (4 mg) vs 12.0%.", "endpoint": "primary"}, {"text": "Increase of ≥1 per week: 47.3% and 46.6% vs 25.8%.", "endpoint": "secondary"}], "significance": "A selective 5-HT4 agonist without the cardiac problems of older drugs.", "impact": "Prucalopride is a strongly recommended option.", "limitations": "Headache and abdominal pain were the most frequent side effects.", "keywords": "prucalopride 5-HT4 agonist chronic constipation", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "lembo-2011", "topic": "const", "theme": "cic", "year": 2011, "title": "Two randomized trials of linaclotide for chronic constipation", "acronym": "", "short": "Linaclotide trials 303 and 01", "authors": "Lembo AJ, Schneier HA, Shiff SJ, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2011;365(6):527–36", "pmid": "21830967", "doi": "10.1056/NEJMoa1010863", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA-ACG 2023: strong recommendation for linaclotide in chronic idiopathic constipation.", "question": "Does linaclotide improve chronic constipation?", "population": "Chronic constipation; two 12-week trials.", "n": "1276", "intervention": "Linaclotide 145 or 290 µg daily", "comparator": "Placebo", "findings": [{"text": "Primary end point reached by 16.0–21.3% vs 3.3–6.0% (P<0.01).", "endpoint": "primary"}, {"text": "All secondary end points improved; diarrhea the main adverse event.", "endpoint": "secondary"}], "significance": "Introduced guanylate cyclase-C agonists.", "impact": "Linaclotide is strongly recommended for CIC and IBS-C.", "limitations": "Diarrhea; cost.", "keywords": "linaclotide guanylate cyclase chronic constipation trial", "related": [{"id": "camilleri-2008", "rel": "Prucalopride"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "thomas-2008", "topic": "const", "theme": "oic", "year": 2008, "title": "Methylnaltrexone for opioid-induced constipation in advanced illness", "acronym": "", "short": "Methylnaltrexone in advanced illness", "authors": "Thomas J, Karver S, Cooney GA, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2008;358(22):2332–43", "pmid": "18509120", "doi": "10.1056/NEJMoa0707377", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does methylnaltrexone relieve opioid-induced constipation in advanced illness?", "population": "Advanced illness on opioids ≥2 weeks with laxative-refractory constipation.", "n": "133", "intervention": "Subcutaneous methylnaltrexone every other day", "comparator": "Placebo", "findings": [{"text": "Laxation within 4 h of the first dose 48% vs 15%.", "endpoint": "primary"}, {"text": "Laxation without rescue after ≥2 of the first 4 doses 52% vs 8%.", "endpoint": "secondary"}], "significance": "First peripheral opioid antagonist for OIC.", "impact": "Option when laxatives fail in palliative care.", "limitations": "Advanced illness population.", "keywords": "methylnaltrexone opioid-induced constipation advanced illness palliative PAMORA", "related": [{"id": "chey-2014", "rel": "Naloxegol"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chey-2014", "topic": "const", "theme": "oic", "year": 2014, "title": "Naloxegol for opioid-induced constipation in patients with noncancer pain", "acronym": "", "short": "Naloxegol (KODIAC 04 and 05)", "authors": "Chey WD, Webster L, Sostek M, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2014;370(25):2387–96", "pmid": "24896818", "doi": "10.1056/NEJMoa1310246", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does oral naloxegol help opioid-induced constipation in noncancer pain?", "population": "Outpatients with noncancer pain and OIC; two phase 3 trials.", "n": "1352", "intervention": "Naloxegol 12.5 or 25 mg daily", "comparator": "Placebo", "findings": [{"text": "Response with 25 mg: 44.4% vs 29.4% and 39.7% vs 29.3%.", "endpoint": "primary"}, {"text": "Benefit also in patients with inadequate laxative response.", "endpoint": "secondary"}], "significance": "Oral PAMORA for chronic noncancer pain.", "impact": "Option after laxative failure.", "limitations": "Abdominal pain and diarrhea.", "keywords": "naloxegol opioid-induced constipation PAMORA noncancer pain", "related": [{"id": "thomas-2008", "rel": "Methylnaltrexone"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chiarioni-2006", "topic": "pfd", "theme": "dys", "year": 2006, "title": "Biofeedback is superior to laxatives for normal transit constipation due to pelvic floor dyssynergia", "acronym": "", "short": "Biofeedback vs laxatives", "authors": "Chiarioni G, Whitehead WE, Pezza V, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2006;130(3):657–64", "pmid": "16530506", "doi": "10.1053/j.gastro.2005.11.014", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is biofeedback better than laxatives for constipation from pelvic floor dyssynergia?", "population": "Normal-transit constipation with dyssynergia.", "n": "109", "intervention": "Five biofeedback sessions", "comparator": "Continuous polyethylene glycol", "findings": [{"text": "Major improvement at 6 months 80% vs 22% (P<.001); sustained to 24 months.", "endpoint": "primary"}, {"text": "Less straining, incomplete evacuation, blockage and enema use.", "endpoint": "secondary"}], "significance": "Showed dyssynergia needs retraining, not just laxatives.", "impact": "Biofeedback is first-line for dyssynergic defecation.", "limitations": "Expert centre.", "keywords": "biofeedback pelvic floor dyssynergia laxatives constipation", "related": [{"id": "rao-2007", "rel": "Sham-controlled trial"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "rao-2007", "topic": "pfd", "theme": "dys", "year": 2007, "title": "Randomized controlled trial of biofeedback, sham feedback, and standard therapy for dyssynergic defecation", "acronym": "", "short": "Biofeedback vs sham vs standard", "authors": "Rao SS, Seaton K, Miller M, et al.", "journal": "Clin Gastroenterol Hepatol", "citation": "Clin Gastroenterol Hepatol 2007;5(3):331–8", "pmid": "17368232", "doi": "10.1016/j.cgh.2006.12.023", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is biofeedback better than sham feedback for dyssynergic defecation?", "population": "Dyssynergic defecation.", "n": "77", "intervention": "Biofeedback", "comparator": "Sham feedback or standard therapy", "findings": [{"text": "Corrected dyssynergia and improved defecation index (P<.0001) and balloon expulsion (P=.02).", "endpoint": "primary"}, {"text": "More complete spontaneous bowel movements and higher satisfaction.", "endpoint": "secondary"}], "significance": "Sham-controlled confirmation of biofeedback.", "impact": "Supports referral for pelvic floor therapy.", "limitations": "Single centre.", "keywords": "biofeedback sham dyssynergic defecation randomized", "related": [{"id": "chiarioni-2006", "rel": "Biofeedback vs laxatives"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "graf-2011", "topic": "pfd", "theme": "fi", "year": 2011, "title": "Efficacy of dextranomer in stabilised hyaluronic acid for treatment of faecal incontinence: a randomised, sham-controlled trial", "acronym": "", "short": "Dextranomer (NASHA Dx) injection", "authors": "Graf W, Mellgren A, Matzel KE, et al.", "journal": "Lancet", "citation": "Lancet 2011;377(9770):997–1003", "pmid": "21420555", "doi": "10.1016/S0140-6736(10)62297-0", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Do anal bulking injections reduce fecal incontinence?", "population": "Adults with fecal incontinence.", "n": "206", "intervention": "NASHA Dx injection", "comparator": "Sham injection", "findings": [{"text": "≥50% fewer incontinence episodes 52% vs 31% (OR 2.36).", "endpoint": "primary"}, {"text": "Two serious adverse events (abscesses).", "endpoint": "secondary"}], "significance": "First sham-controlled trial of an anal bulking agent.", "impact": "Option after conservative therapy fails.", "limitations": "Modest effect; durability uncertain.", "keywords": "dextranomer hyaluronic acid NASHA Dx fecal incontinence injection sham", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "carrington-2020", "topic": "pfd", "theme": "test", "year": 2020, "title": "The international anorectal physiology working group (IAPWG) recommendations: Standardized testing protocol and the London classification for disorders of anorectal function", "acronym": "", "short": "London classification (IAPWG)", "authors": "Carrington EV, Heinrich H, Knowles CH, et al.", "journal": "Neurogastroenterol Motil", "citation": "Neurogastroenterol Motil 2020;32(1):e13679", "pmid": "31407463", "doi": "10.1111/nmo.13679", "design": "consensus", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How should anorectal function tests be performed and classified?", "population": "International Anorectal Physiology Working Group.", "n": "—", "intervention": "Standard protocol and classification", "comparator": "Variable local practice", "findings": [{"text": "Standard sequence of maneuvers for reflexes, tone, coordination and sensation.", "endpoint": "primary"}, {"text": "Major findings: rectoanal areflexia, anal hypotension and hypocontractility, rectal hypo- and hypersensitivity.", "endpoint": "secondary"}], "significance": "Harmonized anorectal manometry.", "impact": "Basis for reporting high-resolution anorectal manometry.", "limitations": "Consensus; normal values still being refined.", "keywords": "London classification anorectal manometry IAPWG balloon expulsion", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "stirrat-2026", "topic": "sterc", "theme": "case", "year": 2026, "title": "Stercoral colitis from constipation to complication: A systematic review", "acronym": "", "short": "Systematic review of stercoral colitis", "authors": "Stirrat T, Bejugam D, Kim S, et al.", "journal": "Am J Med Sci", "citation": "Am J Med Sci 2026;371(3):267–273", "pmid": "41389908", "doi": "10.1016/j.amjms.2025.12.003", "design": "sr", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How does stercoral colitis present and how is it managed?", "population": "53 published studies (case reports and series).", "n": "58 patients", "intervention": "—", "comparator": "—", "findings": [{"text": "Chronic constipation in 75.9% and opioid exposure in 13.8%; mean age 55.8.", "endpoint": "primary"}, {"text": "CT used in 86.2%; perforation in 29.3% and ischemic colitis in 44.8%.", "endpoint": "secondary"}], "significance": "Gathers the scattered case literature.", "impact": "Supports early CT and disimpaction, with surgery for perforation or ischemia.", "limitations": "Case reports only; publication bias.", "keywords": "stercoral colitis fecaloma perforation ischemic colitis constipation opioids CT", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chabok-2012", "topic": "div", "theme": "abx", "year": 2012, "title": "Randomized clinical trial of antibiotics in acute uncomplicated diverticulitis", "acronym": "AVOD", "short": "AVOD (antibiotics vs none)", "authors": "Chabok A, Påhlman L, Hjern F, et al.", "journal": "Br J Surg", "citation": "Br J Surg 2012;99(4):532–9", "pmid": "22290281", "doi": "10.1002/bjs.8688", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2021: antibiotics can be used selectively rather than routinely in immunocompetent patients with mild uncomplicated diverticulitis.", "question": "Do antibiotics help acute uncomplicated diverticulitis?", "population": "CT-verified uncomplicated left-sided diverticulitis; Sweden and Iceland.", "n": "623", "intervention": "No antibiotics", "comparator": "Antibiotics", "findings": [{"text": "Complications 1.9% vs 1.0% (P=0.302).", "endpoint": "primary"}, {"text": "Hospital stay 3 days in both; 1-year recurrence 16% in both.", "endpoint": "secondary"}], "significance": "First large RCT showing antibiotics may be unnecessary.", "impact": "Selective antibiotic use for mild disease.", "limitations": "Inpatients; open-label.", "keywords": "AVOD antibiotics uncomplicated diverticulitis randomized", "related": [{"id": "vandijk-2018", "rel": "DIABOLO"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "vandijk-2018", "topic": "div", "theme": "abx", "year": 2018, "title": "Long-Term Effects of Omitting Antibiotics in Uncomplicated Acute Diverticulitis", "acronym": "DIABOLO", "short": "DIABOLO long-term", "authors": "van Dijk ST, Daniels L, Ünlü Ç, et al.", "journal": "Am J Gastroenterol", "citation": "Am J Gastroenterol 2018;113(7):1045–1052", "pmid": "29700480", "doi": "10.1038/s41395-018-0030-y", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2021: antibiotics can be used selectively rather than routinely in immunocompetent patients with mild uncomplicated diverticulitis.", "question": "Does omitting antibiotics change long-term outcomes?", "population": "CT-proven first episode of uncomplicated left-sided diverticulitis.", "n": "528", "intervention": "Observation", "comparator": "Antibiotics", "findings": [{"text": "Recurrence 15.4% vs 14.9%; complicated diverticulitis 4.8% vs 3.3%.", "endpoint": "primary"}, {"text": "Sigmoid resection 9.0% vs 5.0% (P=0.085).", "endpoint": "secondary"}], "significance": "No long-term penalty for skipping antibiotics.", "impact": "Supports observation in selected patients.", "limitations": "Open-label.", "keywords": "DIABOLO observational treatment antibiotics diverticulitis long-term", "related": [{"id": "chabok-2012", "rel": "AVOD"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "moralopez-2021", "topic": "div", "theme": "abx", "year": 2021, "title": "Efficacy and Safety of Nonantibiotic Outpatient Treatment in Mild Acute Diverticulitis (DINAMO-study): A Multicentre, Randomised, Open-label, Noninferiority Trial", "acronym": "DINAMO", "short": "DINAMO (outpatient, no antibiotics)", "authors": "Mora-López L, Ruiz-Edo N, Estrada-Ferrer O, et al.", "journal": "Ann Surg", "citation": "Ann Surg 2021;274(5):e435–e442", "pmid": "34183510", "doi": "10.1097/SLA.0000000000005031", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is outpatient care without antibiotics safe for mild diverticulitis?", "population": "Mild acute uncomplicated diverticulitis; Spain.", "n": "480", "intervention": "Outpatient care without antibiotics", "comparator": "Outpatient care with antibiotics", "findings": [{"text": "Hospitalization 3.3% vs 5.8%; noninferiority confirmed.", "endpoint": "primary"}, {"text": "Revisits 7.0% vs 6.7%.", "endpoint": "secondary"}], "significance": "Combined outpatient care with no antibiotics.", "impact": "Many mild cases can be managed at home without antibiotics.", "limitations": "Mild disease only.", "keywords": "DINAMO outpatient nonantibiotic mild diverticulitis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "strate-2008", "topic": "div", "theme": "prev", "year": 2008, "title": "Nut, corn, and popcorn consumption and the incidence of diverticular disease", "acronym": "", "short": "Nuts, corn and popcorn", "authors": "Strate LL, Liu YL, Syngal S, et al.", "journal": "JAMA", "citation": "JAMA 2008;300(8):907–14", "pmid": "18728264", "doi": "10.1001/jama.300.8.907", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Do nuts, corn or popcorn raise diverticular complications?", "population": "Health Professionals Follow-up Study men.", "n": "47,228", "intervention": "Higher nut, corn and popcorn intake", "comparator": "Lower intake", "findings": [{"text": "Highest vs lowest intake: nuts HR 0.80, popcorn HR 0.72 for diverticulitis.", "endpoint": "primary"}, {"text": "No link with diverticular bleeding.", "endpoint": "secondary"}], "significance": "Debunked advice to avoid nuts and seeds.", "impact": "No need to avoid nuts, corn or popcorn.", "limitations": "Men only; observational.", "keywords": "nuts corn popcorn seeds diverticulitis diet cohort", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "raskin-2014", "topic": "div", "theme": "prev", "year": 2014, "title": "Mesalamine did not prevent recurrent diverticulitis in phase 3 controlled trials", "acronym": "PREVENT", "short": "PREVENT1 and 2 (mesalamine)", "authors": "Raskin JB, Kamm MA, Jamal MM, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2014;147(4):793–802", "pmid": "25038431", "doi": "10.1053/j.gastro.2014.07.004", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does mesalamine prevent recurrent diverticulitis?", "population": "Patients after an episode of diverticulitis; two phase 3 trials.", "n": "Two trials", "intervention": "Mesalamine (several doses)", "comparator": "Placebo", "findings": [{"text": "No reduction in recurrence at 104 weeks (recurrence-free 53–69% vs 65–68%).", "endpoint": "primary"}, {"text": "No effect on time to recurrence or surgery.", "endpoint": "secondary"}], "significance": "Closed the door on mesalamine for prevention.", "impact": "Mesalamine is not used to prevent recurrence.", "limitations": "—", "keywords": "mesalamine PREVENT recurrent diverticulitis negative trial", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "schultz-2015", "topic": "div", "theme": "surg", "year": 2015, "title": "Laparoscopic Lavage vs Primary Resection for Acute Perforated Diverticulitis: The SCANDIV Randomized Clinical Trial", "acronym": "SCANDIV", "short": "SCANDIV (lavage vs resection)", "authors": "Schultz JK, Yaqub S, Wallon C, et al.", "journal": "JAMA", "citation": "JAMA 2015;314(13):1364–75", "pmid": "26441181", "doi": "10.1001/jama.2015.12076", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is laparoscopic lavage as safe as resection for perforated diverticulitis?", "population": "Suspected perforated diverticulitis with purulent peritonitis.", "n": "197", "intervention": "Laparoscopic lavage", "comparator": "Primary resection", "findings": [{"text": "Severe complications 30.7% vs 26.0% (P=.53).", "endpoint": "primary"}, {"text": "Reoperation 20.3% vs 5.7% (P=.01).", "endpoint": "secondary"}], "significance": "Lavage did not reduce complications and caused more reoperations.", "impact": "Resection remains standard for most perforations.", "limitations": "Some missed cancers in the lavage group.", "keywords": "SCANDIV laparoscopic lavage resection perforated diverticulitis peritonitis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "vandewall-2017", "topic": "div", "theme": "surg", "year": 2017, "title": "Surgery versus conservative management for recurrent and ongoing left-sided diverticulitis (DIRECT trial): an open-label, multicentre, randomised controlled trial", "acronym": "DIRECT", "short": "DIRECT (elective sigmoidectomy)", "authors": "van de Wall BJM, Stam MAW, Draaisma WA, et al.", "journal": "Lancet Gastroenterol Hepatol", "citation": "Lancet Gastroenterol Hepatol 2017;2(1):13–22", "pmid": "28404008", "doi": "10.1016/S2468-1253(16)30109-1", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "AGA 2021: elective resection should be personalized to severity, preferences and risks, not the number of episodes.", "question": "Does elective sigmoidectomy improve quality of life for recurrent or ongoing diverticulitis?", "population": "Recurrent (≥3 in 2 years) or persistent complaints after diverticulitis.", "n": "109", "intervention": "Elective laparoscopic sigmoidectomy", "comparator": "Conservative management", "findings": [{"text": "GIQLI at 6 months 114.4 vs 100.4 (difference 14.2).", "endpoint": "primary"}, {"text": "Anastomotic leak 15%; 23% of conservative patients later had surgery.", "endpoint": "secondary"}], "significance": "Shifted surgery decisions to symptoms and quality of life.", "impact": "Shared decisions about elective resection.", "limitations": "Stopped early; open-label.", "keywords": "DIRECT elective sigmoidectomy recurrent diverticulitis quality of life", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "kase-2025", "topic": "isch", "theme": "ami", "year": 2025, "title": "Comparison between endovascular and surgical treatment of acute arterial occlusive mesenteric ischemia", "acronym": "", "short": "Endovascular vs surgical treatment of AMI", "authors": "Kase K, Blaser AR, Koitmäe M, et al.", "journal": "World J Emerg Surg", "citation": "World J Emerg Surg 2025;20(1):46", "pmid": "40452055", "doi": "10.1186/s13017-025-00616-4", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How do endovascular and surgical treatment compare in acute arterial occlusive mesenteric ischemia?", "population": "Multicentre observational cohort.", "n": "158", "intervention": "Endovascular treatment (51)", "comparator": "Surgery (107)", "findings": [{"text": "Mortality 2.9% when endovascular alone was effective, 41.2% when insufficient, 45.8% after surgery.", "endpoint": "primary"}, {"text": "Surgery was not an independent risk factor for in-hospital mortality; surgical patients were sicker at baseline.", "endpoint": "secondary"}], "significance": "Shows outcomes depend on selection and success of revascularization.", "impact": "Hybrid and endovascular-first approaches need careful selection.", "limitations": "Observational; confounding by severity.", "keywords": "acute mesenteric ischemia endovascular surgical revascularization mortality", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "ponec-1999", "topic": "obs", "theme": "pseudo", "year": 1999, "title": "Neostigmine for the treatment of acute colonic pseudo-obstruction", "acronym": "", "short": "Neostigmine for colonic pseudo-obstruction", "authors": "Ponec RJ, Saunders MD, Kimmey MB", "journal": "N Engl J Med", "citation": "N Engl J Med 1999;341(3):137–41", "pmid": "10403850", "doi": "10.1056/NEJM199907153410301", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does neostigmine decompress acute colonic pseudo-obstruction?", "population": "Acute colonic pseudo-obstruction.", "n": "21", "intervention": "IV neostigmine 2 mg", "comparator": "Saline placebo", "findings": [{"text": "Prompt decompression 10/11 vs 0/10 (P<0.001); median 4 minutes.", "endpoint": "primary"}, {"text": "Symptomatic bradycardia in 2 patients, treated with atropine.", "endpoint": "secondary"}], "significance": "Made neostigmine first-line drug therapy.", "impact": "Use with cardiac monitoring and atropine available.", "limitations": "Very small.", "keywords": "neostigmine acute colonic pseudo-obstruction Ogilvie syndrome", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "koh-2020", "topic": "obs", "theme": "asbo", "year": 2020, "title": "Therapeutic Role of Water-Soluble Contrast Media in Adhesive Small Bowel Obstruction: a Systematic Review and Meta-Analysis", "acronym": "", "short": "Water-soluble contrast in ASBO (meta-analysis)", "authors": "Koh A, Adiamah A, Chowdhury A, et al.", "journal": "J Gastrointest Surg", "citation": "J Gastrointest Surg 2020;24(2):473–483", "pmid": "31485900", "doi": "10.1007/s11605-019-04341-7", "design": "meta", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does oral water-soluble contrast treat adhesive small-bowel obstruction?", "population": "9 studies.", "n": "879", "intervention": "Oral water-soluble contrast", "comparator": "Standard care", "findings": [{"text": "Shorter hospital stay (weighted mean difference −0.15 days).", "endpoint": "primary"}, {"text": "Authors concluded contrast did not reduce the need for surgery; no difference in mortality.", "endpoint": "secondary"}], "significance": "Tempered claims that contrast avoids surgery.", "impact": "Contrast mainly predicts who will settle.", "limitations": "Varied outcome definitions.", "keywords": "water-soluble contrast Gastrografin adhesive small bowel obstruction meta-analysis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID 31768825."}},
    {"id": "huang-2014", "topic": "obs", "theme": "malig", "year": 2014, "title": "Preoperative colonic stents versus emergency surgery for acute left-sided malignant colonic obstruction: a meta-analysis", "acronym": "", "short": "Stent as bridge to surgery (meta-analysis)", "authors": "Huang X, Lv B, Zhang S, et al.", "journal": "J Gastrointest Surg", "citation": "J Gastrointest Surg 2014;18(3):584–91", "pmid": "24170606", "doi": "10.1007/s11605-013-2344-9", "design": "meta", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is stenting before surgery better than emergency surgery for left-sided cancer obstruction?", "population": "7 RCTs.", "n": "382", "intervention": "Self-expanding metal stent then surgery", "comparator": "Emergency surgery", "findings": [{"text": "Lower permanent stoma, more primary anastomosis, fewer wound infections and overall complications.", "endpoint": "primary"}, {"text": "No difference in anastomotic leak or mortality.", "endpoint": "secondary"}], "significance": "Supports stents as a bridge to surgery.", "impact": "Option in selected patients in experienced centres.", "limitations": "Small trials; oncologic outcomes uncertain.", "keywords": "colonic stent bridge to surgery malignant obstruction meta-analysis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "triester-2005", "topic": "sbt", "theme": "dx", "year": 2005, "title": "A meta-analysis of the yield of capsule endoscopy compared to other diagnostic modalities in patients with obscure gastrointestinal bleeding", "acronym": "", "short": "Capsule vs other tests for obscure bleeding (meta-analysis)", "authors": "Triester SL, Leighton JA, Leontiadis GI, et al.", "journal": "Am J Gastroenterol", "citation": "Am J Gastroenterol 2005;100(11):2407–18", "pmid": "16279893", "doi": "10.1111/j.1572-0241.2005.00274.x", "design": "meta", "landmark": true, "practiceChanging": true, "pcBasis": "ESGE 2023: capsule endoscopy is the first-line test for suspected small-bowel bleeding (strong, moderate quality).", "question": "How does capsule endoscopy compare with other tests for obscure GI bleeding?", "population": "14 studies vs push enteroscopy; 3 vs barium radiography.", "n": "396 (vs push enteroscopy)", "intervention": "Capsule endoscopy", "comparator": "Push enteroscopy or barium radiography", "findings": [{"text": "Yield 63% vs 28% vs push enteroscopy (incremental yield 35%).", "endpoint": "primary"}, {"text": "Yield 67% vs 8% vs barium radiography.", "endpoint": "secondary"}], "significance": "Established capsule endoscopy for small-bowel bleeding.", "impact": "Capsule first, then targeted enteroscopy.", "limitations": "Yield, not outcomes.", "keywords": "capsule endoscopy push enteroscopy obscure gastrointestinal bleeding meta-analysis yield", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "yamamoto-dbe-2001", "topic": "sbt", "theme": "tx", "year": 2001, "title": "Total enteroscopy with a nonsurgical steerable double-balloon method", "acronym": "", "short": "First double-balloon enteroscopy", "authors": "Yamamoto H, Sekine Y, Sato Y, et al.", "journal": "Gastrointest Endosc", "citation": "Gastrointest Endosc 2001;53(2):216–20", "pmid": "11174299", "doi": "10.1067/mge.2001.112181", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Can a double-balloon method give endoscopic access to the whole small bowel?", "population": "First patients.", "n": "4", "intervention": "Double-balloon method", "comparator": "—", "findings": [{"text": "Endoscope advanced 30–50 cm beyond the ligament of Treitz, and beyond the ileocecal valve in one patient.", "endpoint": "primary"}], "significance": "Introduced device-assisted enteroscopy.", "impact": "Enables biopsy and therapy deep in the small bowel.", "limitations": "Technical report of 4 patients.", "keywords": "double-balloon enteroscopy Yamamoto small bowel", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "mandel-1993", "topic": "crc", "theme": "screen", "year": 1993, "title": "Reducing mortality from colorectal cancer by screening for fecal occult blood. Minnesota Colon Cancer Control Study", "acronym": "", "short": "Minnesota FOBT trial", "authors": "Mandel JS, Bond JH, Church TR, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 1993;328(19):1365–71", "pmid": "8474513", "doi": "10.1056/NEJM199305133281901", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "USPSTF 2021: screening is recommended for all adults aged 50 to 75 (A) and 45 to 49 (B).", "question": "Does fecal occult blood screening reduce colorectal cancer deaths?", "population": "Adults 50–80 in Minnesota.", "n": "46,551", "intervention": "Annual or biennial FOBT (rehydrated)", "comparator": "Usual care", "findings": [{"text": "13-year colorectal cancer mortality per 1000: 5.88 annual vs 8.83 control (significant).", "endpoint": "primary"}, {"text": "Biennial screening (8.33) did not differ significantly from control.", "endpoint": "secondary"}], "significance": "First randomized proof that CRC screening reduces mortality.", "impact": "Foundation for stool-based screening programmes.", "limitations": "Rehydrated guaiac test; high colonoscopy rate.", "keywords": "fecal occult blood test FOBT Minnesota colorectal cancer screening mortality", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "kaminski-2010", "topic": "crc", "theme": "quality", "year": 2010, "title": "Quality indicators for colonoscopy and the risk of interval cancer", "acronym": "", "short": "Adenoma detection rate and interval cancer", "authors": "Kaminski MF, Regula J, Kraszewska E, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2010;362(19):1795–803", "pmid": "20463339", "doi": "10.1056/NEJMoa0907667", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Do colonoscopy quality indicators predict interval cancer?", "population": "Polish screening programme; 186 endoscopists.", "n": "45,026", "intervention": "Endoscopist ADR <20%", "comparator": "ADR ≥20%", "findings": [{"text": "ADR independently predicted interval cancer (HR about 11–12.5 for ADR <20%).", "endpoint": "primary"}, {"text": "Cecal intubation rate was not associated with interval cancer.", "endpoint": "secondary"}], "significance": "Made ADR the key quality metric.", "impact": "Endoscopists track and report ADR.", "limitations": "Few interval cancers (42); wide CIs.", "keywords": "adenoma detection rate ADR interval cancer colonoscopy quality", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "bretthauer-2022", "topic": "crc", "theme": "screen", "year": 2022, "title": "Effect of Colonoscopy Screening on Risks of Colorectal Cancer and Related Death", "acronym": "NordICC", "short": "NordICC (invitation to colonoscopy)", "authors": "Bretthauer M, Løberg M, Wieszczy P, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2022;387(17):1547–1556", "pmid": "36214590", "doi": "10.1056/NEJMoa2208375", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does inviting people to screening colonoscopy reduce colorectal cancer and death?", "population": "Adults 55–64 from population registries (follow-up data from Poland, Norway and Sweden).", "n": "84,585", "intervention": "Invitation to one colonoscopy (42% attended)", "comparator": "Usual care (no screening)", "findings": [{"text": "10-year CRC risk 0.98% vs 1.20% (RR 0.82, 95% CI 0.70–0.93).", "endpoint": "primary"}, {"text": "CRC death 0.28% vs 0.31% (RR 0.90, 95% CI 0.64–1.16).", "endpoint": "secondary"}], "significance": "First randomized trial of screening colonoscopy.", "impact": "Benefit depends on uptake; mortality effect not yet significant at 10 years.", "limitations": "Low participation; intention-to-screen analysis.", "keywords": "NordICC colonoscopy screening randomized trial colorectal cancer incidence mortality", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "zauber-2012", "topic": "polyp", "theme": "prevent", "year": 2012, "title": "Colonoscopic polypectomy and long-term prevention of colorectal-cancer deaths", "acronym": "", "short": "National Polyp Study long-term", "authors": "Zauber AG, Winawer SJ, O'Brien MJ, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2012;366(8):687–96", "pmid": "22356322", "doi": "10.1056/NEJMoa1100370", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does colonoscopic polypectomy prevent colorectal cancer deaths?", "population": "National Polyp Study patients with adenomas removed.", "n": "2602", "intervention": "Colonoscopic adenoma removal", "comparator": "Expected deaths in the general population", "findings": [{"text": "Standardized mortality ratio 0.47 (95% CI 0.26–0.80): 53% fewer CRC deaths; 12 observed vs 25.4 expected.", "endpoint": "primary"}, {"text": "Mortality similar to patients with nonadenomatous polyps for the first 10 years.", "endpoint": "secondary"}], "significance": "Linked polypectomy to fewer cancer deaths.", "impact": "Supports finding and removing adenomas.", "limitations": "No randomized control group.", "keywords": "National Polyp Study polypectomy adenoma colorectal cancer mortality", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chang-2023", "topic": "polyp", "theme": "tech", "year": 2023, "title": "Cold Versus Hot Snare Polypectomy for Small Colorectal Polyps : A Pragmatic Randomized Controlled Trial", "acronym": "", "short": "Cold vs hot snare for small polyps", "authors": "Chang LC, Chang CY, Chen CY, et al.", "journal": "Ann Intern Med", "citation": "Ann Intern Med 2023;176(3):311–319", "pmid": "36802753", "doi": "10.7326/M22-2189", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ESGE 2024: cold snare polypectomy is recommended for diminutive (≤5 mm) and small (6–9 mm) polyps (strong, high quality).", "question": "Is cold snare safer than hot snare for small polyps?", "population": "Patients with polyps 4–10 mm in Taiwan.", "n": "4270", "intervention": "Cold snare polypectomy", "comparator": "Hot snare polypectomy", "findings": [{"text": "Delayed bleeding 0.4% vs 1.5% (risk difference −1.1%).", "endpoint": "primary"}, {"text": "Shorter polypectomy time; similar complete resection.", "endpoint": "secondary"}], "significance": "Large pragmatic trial confirming cold snare safety.", "impact": "Cold snare is standard for small polyps.", "limitations": "Single country.", "keywords": "cold snare hot snare polypectomy small polyps delayed bleeding", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "pohl-2019", "topic": "polyp", "theme": "tech", "year": 2019, "title": "Clip Closure Prevents Bleeding After Endoscopic Resection of Large Colon Polyps in a Randomized Trial", "acronym": "", "short": "Clip closure after large polyp resection", "authors": "Pohl H, Grimm IS, Moyer MT, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2019;157(4):977–984.e3", "pmid": "30885778", "doi": "10.1053/j.gastro.2019.03.019", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "ESGE 2024: prophylactic clip closure after EMR of large nonpedunculated polyps in the right colon (strong, high quality).", "question": "Does clip closure prevent bleeding after resection of large polyps?", "population": "Patients with nonpedunculated polyps ≥20 mm.", "n": "919", "intervention": "Clip closure of the defect", "comparator": "No closure", "findings": [{"text": "Bleeding 3.5% vs 7.1% overall; 3.3% vs 9.6% for proximal polyps.", "endpoint": "primary"}, {"text": "No benefit for distal polyps; serious adverse events 4.8% vs 9.5%.", "endpoint": "secondary"}], "significance": "Defined where clip closure helps: the right colon.", "impact": "Close proximal large-polyp defects.", "limitations": "Clip cost; complete closure not always possible.", "keywords": "clip closure endoscopic mucosal resection large polyp bleeding proximal colon", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "jarvinen-2000", "topic": "hered", "theme": "lynch", "year": 2000, "title": "Controlled 15-year trial on screening for colorectal cancer in families with hereditary nonpolyposis colorectal cancer", "acronym": "", "short": "15-year Lynch surveillance trial", "authors": "Järvinen HJ, Aarnio M, Mustonen H, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2000;118(5):829–34", "pmid": "10784581", "doi": "10.1016/s0016-5085(00)70168-5", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does colonoscopic screening reduce CRC in Lynch (HNPCC) families?", "population": "At-risk members of 22 Finnish HNPCC families.", "n": "252 (133 screened, 119 controls)", "intervention": "Colonoscopy every 3 years", "comparator": "No screening", "findings": [{"text": "CRC in 6% vs 16% (62% reduction, P=0.014).", "endpoint": "primary"}, {"text": "No CRC deaths with screening vs 9 in controls; overall deaths 10 vs 26.", "endpoint": "secondary"}], "significance": "Basis for intensive colonoscopic surveillance in Lynch syndrome.", "impact": "Frequent colonoscopy for carriers.", "limitations": "Not randomized.", "keywords": "Lynch syndrome HNPCC colonoscopy surveillance Järvinen", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "burn-2020", "topic": "hered", "theme": "lynch", "year": 2020, "title": "Cancer prevention with aspirin in hereditary colorectal cancer (Lynch syndrome), 10-year follow-up and registry-based 20-year data in the CAPP2 study: a double-blind, randomised, placebo-controlled trial", "acronym": "CAPP2", "short": "CAPP2 (aspirin in Lynch syndrome)", "authors": "Burn J, Sheth H, Elliott F, et al.", "journal": "Lancet", "citation": "Lancet 2020;395(10240):1855–1863", "pmid": "32534647", "doi": "10.1016/S0140-6736(20)30366-4", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does aspirin prevent colorectal cancer in Lynch syndrome?", "population": "Lynch syndrome carriers.", "n": "861", "intervention": "Aspirin 600 mg daily", "comparator": "Placebo", "findings": [{"text": "CRC 9% vs 13% (HR 0.65, 95% CI 0.43–0.97) at 10 years.", "endpoint": "primary"}], "significance": "Largest chemoprevention trial in hereditary cancer.", "impact": "Aspirin is discussed with Lynch carriers.", "limitations": "High dose; effect delayed.", "keywords": "CAPP2 aspirin Lynch syndrome chemoprevention colorectal cancer", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "glover-2016", "topic": "rad", "theme": "tx", "year": 2016, "title": "Hyperbaric oxygen for patients with chronic bowel dysfunction after pelvic radiotherapy (HOT2): a randomised, double-blind, sham-controlled phase 3 trial", "acronym": "HOT2", "short": "HOT2 (hyperbaric oxygen)", "authors": "Glover M, Smerdon GR, Andreyev HJ, et al.", "journal": "Lancet Oncol", "citation": "Lancet Oncol 2016;17(2):224–233", "pmid": "26703894", "doi": "10.1016/S1470-2045(15)00461-1", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does hyperbaric oxygen improve chronic bowel symptoms after pelvic radiotherapy?", "population": "Chronic bowel dysfunction after pelvic radiotherapy.", "n": "84", "intervention": "Hyperbaric oxygen (40 sessions)", "comparator": "Sham", "findings": [{"text": "No difference in IBDQ bowel score change at 12 months (median 4 vs 4, P=0.50).", "endpoint": "primary"}, {"text": "No difference in rectal bleeding score (P=0.092).", "endpoint": "secondary"}], "significance": "Challenged routine hyperbaric oxygen for radiation bowel injury.", "impact": "Not supported as routine therapy.", "limitations": "Small; missing data.", "keywords": "hyperbaric oxygen radiation proctitis pelvic radiotherapy HOT2 sham", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "brown-2016", "topic": "anor", "theme": "hem", "year": 2016, "title": "Haemorrhoidal artery ligation versus rubber band ligation for the management of symptomatic second-degree and third-degree haemorrhoids (HubBLe): a multicentre, open-label, randomised controlled trial", "acronym": "HubBLe", "short": "HubBLe (artery ligation vs banding)", "authors": "Brown SR, Tiernan JP, Watson AJM, et al.", "journal": "Lancet", "citation": "Lancet 2016;388(10042):356–364", "pmid": "27236344", "doi": "10.1016/S0140-6736(16)30584-0", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is hemorrhoidal artery ligation better than rubber band ligation for grade II–III hemorrhoids?", "population": "Grade II–III hemorrhoids; 17 UK NHS trusts.", "n": "372", "intervention": "Hemorrhoidal artery ligation", "comparator": "Rubber band ligation (repeat allowed)", "findings": [{"text": "Recurrence at 1 year 30% HAL vs 49% RBL (aOR 2.23), mainly from extra banding procedures.", "endpoint": "primary"}], "significance": "Banding remains reasonable first-line despite more repeats.", "impact": "Repeat banding is an acceptable strategy.", "limitations": "Recurrence definition included repeat procedures.", "keywords": "HubBLe hemorrhoidal artery ligation rubber band ligation hemorrhoids", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID 27477166."}},
    {"id": "watson-2016", "topic": "anor", "theme": "hem", "year": 2016, "title": "Comparison of stapled haemorrhoidopexy with traditional excisional surgery for haemorrhoidal disease (eTHoS): a pragmatic, multicentre, randomised controlled trial", "acronym": "eTHoS", "short": "eTHoS (stapled vs excisional)", "authors": "Watson AJ, Hudson J, Wood J, et al.", "journal": "Lancet", "citation": "Lancet 2016;388(10058):2375–2385", "pmid": "27726951", "doi": "10.1016/S0140-6736(16)31803-7", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is stapled hemorrhoidopexy better than excisional surgery?", "population": "Adults referred for surgery for grade II–IV hemorrhoids.", "n": "777", "intervention": "Stapled hemorrhoidopexy", "comparator": "Traditional excisional surgery", "findings": [{"text": "Quality of life over 24 months better with excisional surgery (EQ-5D AUC difference −0.073).", "endpoint": "primary"}, {"text": "Stapled less painful early; similar complications.", "endpoint": "secondary"}], "significance": "Favored traditional excisional surgery.", "impact": "Excision remains a standard operation.", "limitations": "Pragmatic; surgeon variation.", "keywords": "eTHoS stapled haemorrhoidopexy excisional haemorrhoidectomy", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID 35395707."}},
    {"id": "bonyad-2024", "topic": "anor", "theme": "fis", "year": 2024, "title": "Botulinum toxin injection versus lateral internal sphincterotomy for chronic anal fissure: a meta-analysis of randomized control trials", "acronym": "", "short": "Sphincterotomy vs botulinum toxin (meta-analysis)", "authors": "Bonyad A, Zadeh RH, Asgari S, et al.", "journal": "Langenbecks Arch Surg", "citation": "Langenbecks Arch Surg 2024;409(1):355", "pmid": "39579232", "doi": "10.1007/s00423-024-03484-9", "design": "meta", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Which heals chronic anal fissure better: sphincterotomy or botulinum toxin?", "population": "18 trials.", "n": "1839", "intervention": "Lateral internal sphincterotomy", "comparator": "Botulinum toxin injection", "findings": [{"text": "Higher healing with sphincterotomy (pooled effect 0.77).", "endpoint": "primary"}], "significance": "Confirms surgery heals more fissures.", "impact": "Toxin remains an option where incontinence risk matters.", "limitations": "High heterogeneity (I² 91%).", "keywords": "anal fissure lateral internal sphincterotomy botulinum toxin meta-analysis", "related": [{"id": "chen-2014", "rel": "Earlier meta-analysis"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chen-2014", "topic": "anor", "theme": "fis", "year": 2014, "title": "Botulinum toxin injection versus lateral internal sphincterotomy for chronic anal fissure: a meta-analysis of randomized control trials", "acronym": "", "short": "Earlier sphincterotomy vs toxin meta-analysis", "authors": "Chen HL, Woo XB, Wang HS, et al.", "journal": "Tech Coloproctol", "citation": "Tech Coloproctol 2014;18(8):693–8", "pmid": "24500725", "doi": "10.1007/s10151-014-1121-4", "design": "meta", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How do sphincterotomy and botulinum toxin compare for chronic fissure?", "population": "7 trials.", "n": "489", "intervention": "Lateral internal sphincterotomy", "comparator": "Botulinum toxin", "findings": [{"text": "Sphincterotomy: higher healing and lower recurrence, but higher incontinence.", "endpoint": "primary"}, {"text": "No difference in total complications.", "endpoint": "secondary"}], "significance": "Highlighted the healing–incontinence trade-off.", "impact": "Shared decisions on fissure surgery.", "limitations": "Small trials.", "keywords": "anal fissure sphincterotomy botulinum toxin incontinence", "related": [{"id": "bonyad-2024", "rel": "Larger update"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "vilargomez-2015", "topic": "masld", "theme": "life", "year": 2015, "title": "Weight Loss Through Lifestyle Modification Significantly Reduces Features of Nonalcoholic Steatohepatitis", "acronym": "", "short": "Weight loss and NASH histology", "authors": "Vilar-Gomez E, Martinez-Perez Y, Calzadilla-Bertot L, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2015;149(2):367–78.e5; quiz e14–5", "pmid": "25865049", "doi": "10.1053/j.gastro.2015.04.005", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How much weight loss is needed to improve NASH on biopsy?", "population": "Adults with biopsy-proven NASH in a 52-week lifestyle programme.", "n": "293 (261 with paired biopsies)", "intervention": "Lifestyle modification", "comparator": "Degree of weight loss", "findings": [{"text": "NASH resolved in 25% overall and in 58% of those losing ≥5% of weight.", "endpoint": "primary"}, {"text": "Fibrosis regressed in 19%; weight loss was independently linked to all histologic improvements.", "endpoint": "secondary"}], "significance": "Quantified the weight-loss targets used in practice.", "impact": "Counsel at least 5–10% weight loss.", "limitations": "Only 30% reached ≥5% loss.", "keywords": "weight loss lifestyle NASH MASH resolution fibrosis regression", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "harrison-2024", "topic": "masld", "theme": "drug", "year": 2024, "title": "A Phase 3, Randomized, Controlled Trial of Resmetirom in NASH with Liver Fibrosis", "acronym": "MAESTRO-NASH", "short": "MAESTRO-NASH (resmetirom)", "authors": "Harrison SA, Bedossa P, Guy CD, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2024;390(6):497–509", "pmid": "38324483", "doi": "10.1056/NEJMoa2309000", "design": "rct", "landmark": true, "practiceChanging": true, "pcBasis": "EASL-EASD-EASO 2024: adults with non-cirrhotic MASH and fibrosis stage ≥2 should be considered for resmetirom, where approved.", "question": "Does resmetirom improve NASH with fibrosis?", "population": "Biopsy-proven NASH with stage F1B–F3 fibrosis.", "n": "966", "intervention": "Resmetirom 80 or 100 mg daily", "comparator": "Placebo", "findings": [{"text": "NASH resolution 25.9% and 29.9% vs 9.7%.", "endpoint": "primary"}, {"text": "Fibrosis improvement ≥1 stage 24.2% and 25.9% vs 14.2%.", "endpoint": "primary"}], "significance": "First drug approved for MASH.", "impact": "Option for non-cirrhotic MASH with significant fibrosis.", "limitations": "Week-52 histology; outcomes pending.", "keywords": "resmetirom MAESTRO-NASH THR-beta NASH MASH fibrosis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "sanyal-2025", "topic": "masld", "theme": "drug", "year": 2025, "title": "Phase 3 Trial of Semaglutide in Metabolic Dysfunction-Associated Steatohepatitis", "acronym": "ESSENCE", "short": "ESSENCE (semaglutide in MASH)", "authors": "Sanyal AJ, Newsome PN, Kliers I, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2025;392(21):2089–2099", "pmid": "40305708", "doi": "10.1056/NEJMoa2413258", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does semaglutide improve MASH with fibrosis?", "population": "MASH with stage F2–F3 fibrosis.", "n": "800 (interim analysis of 1197)", "intervention": "Semaglutide 2.4 mg weekly", "comparator": "Placebo", "findings": [{"text": "Steatohepatitis resolution 62.9% vs 34.3%.", "endpoint": "primary"}, {"text": "Fibrosis reduction 36.8% vs 22.4%.", "endpoint": "primary"}], "significance": "Showed incretin therapy improves liver histology.", "impact": "Supports GLP-1 agonists in MASH with obesity or diabetes.", "limitations": "Interim 72-week analysis.", "keywords": "semaglutide ESSENCE MASH GLP-1 fibrosis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "thursz-2015", "topic": "ah", "theme": "med", "year": 2015, "title": "Prednisolone or pentoxifylline for alcoholic hepatitis", "acronym": "STOPAH", "short": "STOPAH (prednisolone, pentoxifylline)", "authors": "Thursz MR, Richardson P, Allison M, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2015;372(17):1619–28", "pmid": "25901427", "doi": "10.1056/NEJMoa1412278", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Do prednisolone or pentoxifylline reduce mortality in severe alcoholic hepatitis?", "population": "Severe alcoholic hepatitis; 2×2 factorial.", "n": "1103 (1053 analyzed)", "intervention": "Prednisolone and/or pentoxifylline", "comparator": "Placebo", "findings": [{"text": "28-day mortality: prednisolone OR 0.72 (P=0.06); pentoxifylline OR 1.07 (P=0.69).", "endpoint": "primary"}, {"text": "No difference at 90 days or 1 year.", "endpoint": "secondary"}], "significance": "Ended routine pentoxifylline; showed steroid benefit is short-lived.", "impact": "Steroids for selected severe cases; reassess response early.", "limitations": "Primary end point narrowly missed for prednisolone.", "keywords": "STOPAH prednisolone pentoxifylline alcoholic hepatitis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "mathurin-2011", "topic": "ah", "theme": "lt", "year": 2011, "title": "Early liver transplantation for severe alcoholic hepatitis", "acronym": "", "short": "Early transplant for severe alcoholic hepatitis", "authors": "Mathurin P, Moreno C, Samuel D, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2011;365(19):1790–800", "pmid": "22070476", "doi": "10.1056/NEJMoa1105703", "design": "cohort", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2024: liver transplantation should be considered in selected patients with AH unresponsive to medical therapy and at low risk of relapse.", "question": "Does early transplantation help steroid non-responders?", "population": "Highly selected first-episode non-responders (median Lille 0.88).", "n": "26", "intervention": "Early liver transplantation", "comparator": "Matched non-transplanted patients", "findings": [{"text": "6-month survival 77% vs 23% (P<0.001), sustained at 2 years.", "endpoint": "primary"}, {"text": "Fewer than 2% of admitted patients were selected; 2.9% of grafts used.", "endpoint": "secondary"}], "significance": "Challenged the 6-month abstinence rule.", "impact": "Early transplant in carefully selected patients.", "limitations": "Small, non-randomized.", "keywords": "early liver transplantation severe alcoholic hepatitis Lille non-responders", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "manns-2010", "topic": "autoliv", "theme": "aih", "year": 2010, "title": "Budesonide induces remission more effectively than prednisone in a controlled trial of patients with autoimmune hepatitis", "acronym": "", "short": "Budesonide vs prednisone in AIH", "authors": "Manns MP, Woynarowski M, Kreisel W, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2010;139(4):1198–206", "pmid": "20600032", "doi": "10.1053/j.gastro.2010.06.046", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is budesonide better than prednisone for inducing AIH remission?", "population": "Non-cirrhotic autoimmune hepatitis.", "n": "203", "intervention": "Budesonide + azathioprine", "comparator": "Prednisone + azathioprine", "findings": [{"text": "Remission without steroid side effects 47% vs 18% (P<.001).", "endpoint": "primary"}, {"text": "Complete biochemical remission at 6 months 60% vs 39%.", "endpoint": "secondary"}], "significance": "Established budesonide as an alternative first-line steroid.", "impact": "Option in non-cirrhotic AIH.", "limitations": "Not for cirrhosis.", "keywords": "budesonide prednisone autoimmune hepatitis remission azathioprine", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "nevens-2016", "topic": "autoliv", "theme": "pbc", "year": 2016, "title": "A Placebo-Controlled Trial of Obeticholic Acid in Primary Biliary Cholangitis", "acronym": "POISE", "short": "POISE (obeticholic acid)", "authors": "Nevens F, Andreone P, Mazzella G, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2016;375(7):631–43", "pmid": "27532829", "doi": "10.1056/NEJMoa1509840", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does obeticholic acid help PBC with inadequate response to ursodiol?", "population": "PBC; 93% on ursodiol.", "n": "216", "intervention": "Obeticholic acid 5–10 or 10 mg", "comparator": "Placebo", "findings": [{"text": "Biochemical end point 46% and 47% vs 10%.", "endpoint": "primary"}, {"text": "Larger falls in alkaline phosphatase.", "endpoint": "secondary"}], "significance": "First second-line PBC drug.", "impact": "Pruritus is the main side effect.", "limitations": "Biochemical end point.", "keywords": "obeticholic acid POISE primary biliary cholangitis ursodiol", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "kowdley-2024", "topic": "autoliv", "theme": "pbc", "year": 2024, "title": "Efficacy and Safety of Elafibranor in Primary Biliary Cholangitis", "acronym": "ELATIVE", "short": "ELATIVE (elafibranor)", "authors": "Kowdley KV, Bowlus CL, Levy C, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2024;390(9):795–805", "pmid": "37962077", "doi": "10.1056/NEJMoa2306185", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does elafibranor improve PBC with inadequate ursodiol response?", "population": "PBC with inadequate response or intolerance to ursodiol.", "n": "161", "intervention": "Elafibranor 80 mg", "comparator": "Placebo", "findings": [{"text": "Biochemical response 51% vs 4%.", "endpoint": "primary"}, {"text": "ALP normalized in 15% vs 0%.", "endpoint": "secondary"}], "significance": "PPAR agonists became second-line options.", "impact": "Alternative to obeticholic acid.", "limitations": "Biochemical end points.", "keywords": "elafibranor ELATIVE PPAR primary biliary cholangitis", "related": [{"id": "hirschfield-2024", "rel": "Seladelpar"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "hirschfield-2024", "topic": "autoliv", "theme": "pbc", "year": 2024, "title": "A Phase 3 Trial of Seladelpar in Primary Biliary Cholangitis", "acronym": "RESPONSE", "short": "RESPONSE (seladelpar)", "authors": "Hirschfield GM, Bowlus CL, Mayo MJ, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2024;390(9):783–794", "pmid": "38381664", "doi": "10.1056/NEJMoa2312100", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does seladelpar improve PBC with inadequate ursodiol response?", "population": "PBC; 94% on ursodiol.", "n": "193", "intervention": "Seladelpar 10 mg", "comparator": "Placebo", "findings": [{"text": "Biochemical response 61.7% vs 20.0%.", "endpoint": "primary"}, {"text": "ALP normalized in 25.0% vs 0%.", "endpoint": "secondary"}], "significance": "Second PPAR agonist approved for PBC.", "impact": "Second-line option.", "limitations": "Biochemical end points.", "keywords": "seladelpar RESPONSE PPAR delta primary biliary cholangitis", "related": [{"id": "kowdley-2024", "rel": "Elafibranor"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "lindor-2009", "topic": "psc", "theme": "tx", "year": 2009, "title": "High-dose ursodeoxycholic acid for the treatment of primary sclerosing cholangitis", "acronym": "", "short": "High-dose ursodiol in PSC", "authors": "Lindor KD, Kowdley KV, Luketic VA, et al.", "journal": "Hepatology", "citation": "Hepatology 2009;50(3):808–14", "pmid": "19585548", "doi": "10.1002/hep.23082", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does high-dose ursodiol improve outcomes in PSC?", "population": "Adults with PSC.", "n": "150", "intervention": "Ursodiol 28–30 mg/kg/day", "comparator": "Placebo", "findings": [{"text": "Stopped for futility; risk of a primary end point 2.3 times higher with ursodiol.", "endpoint": "primary"}, {"text": "Liver enzymes improved despite worse outcomes.", "endpoint": "secondary"}], "significance": "Showed biochemical improvement need not mean benefit.", "impact": "High-dose ursodiol is avoided.", "limitations": "Single dose tested.", "keywords": "high-dose ursodeoxycholic acid primary sclerosing cholangitis harm", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "devries-2021", "topic": "psc", "theme": "tx", "year": 2021, "title": "Fibrates for Itch (FITCH) in Fibrosing Cholangiopathies: A Double-Blind, Randomized, Placebo-Controlled Trial", "acronym": "FITCH", "short": "FITCH (bezafibrate for itch)", "authors": "de Vries E, Bolier R, Goet J, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2021;160(3):734–743.e6", "pmid": "33031833", "doi": "10.1053/j.gastro.2020.10.001", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does bezafibrate relieve cholestatic itch?", "population": "PSC, PBC or secondary sclerosing cholangitis with moderate–severe itch.", "n": "74", "intervention": "Bezafibrate 400 mg daily", "comparator": "Placebo", "findings": [{"text": "≥50% itch reduction 45% vs 11% (P=.003).", "endpoint": "primary"}, {"text": "Lower ALP (−35%).", "endpoint": "secondary"}], "significance": "Evidence-based option for cholestatic itch.", "impact": "Considered for moderate–severe pruritus.", "limitations": "21 days; small.", "keywords": "bezafibrate FITCH cholestatic pruritus itch PSC PBC", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "ogrady-1989", "topic": "alf", "theme": "prog", "year": 1989, "title": "Early indicators of prognosis in fulminant hepatic failure", "acronym": "", "short": "King's College criteria", "authors": "O'Grady JG, Alexander GJ, Hayllar KM, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 1989;97(2):439–45", "pmid": "2490426", "doi": "10.1016/0016-5085(89)90081-4", "design": "retro", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Which early factors predict death in fulminant hepatic failure?", "population": "Medically managed acute liver failure, 1973–1985.", "n": "588", "intervention": "—", "comparator": "—", "findings": [{"text": "Paracetamol: poor survival with pH <7.30, prothrombin time >100 s and high creatinine.", "endpoint": "primary"}], "significance": "Created the King's College criteria.", "impact": "Still used to trigger transplant referral.", "limitations": "Era before modern intensive care.", "keywords": "King's College criteria acute liver failure prognosis paracetamol acetaminophen", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "lee-2009", "topic": "alf", "theme": "tx", "year": 2009, "title": "Intravenous N-acetylcysteine improves transplant-free survival in early stage non-acetaminophen acute liver failure", "acronym": "", "short": "IV NAC in non-paracetamol ALF", "authors": "Lee WM, Hynan LS, Rossaro L, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2009;137(3):856–64, 864.e1", "pmid": "19524577", "doi": "10.1053/j.gastro.2009.06.006", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does IV N-acetylcysteine help non-paracetamol acute liver failure?", "population": "Non-acetaminophen acute liver failure.", "n": "173", "intervention": "IV N-acetylcysteine for 72 h", "comparator": "Placebo", "findings": [{"text": "Overall 3-week survival 70% vs 66% (not significant).", "endpoint": "primary"}, {"text": "Transplant-free survival 40% vs 27%; benefit confined to coma grade I–II (52% vs 30%).", "endpoint": "secondary"}], "significance": "Extended NAC use to early non-paracetamol ALF.", "impact": "Give NAC early.", "limitations": "One-sided tests; subgroup benefit.", "keywords": "N-acetylcysteine non-acetaminophen acute liver failure transplant-free survival", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "chen-2006", "topic": "vhep", "theme": "hbv", "year": 2006, "title": "Risk of hepatocellular carcinoma across a biological gradient of serum hepatitis B virus DNA level", "acronym": "REVEAL", "short": "REVEAL (HBV DNA and HCC)", "authors": "Chen CJ, Yang HI, Su J, et al.", "journal": "JAMA", "citation": "JAMA 2006;295(1):65–73", "pmid": "16391218", "doi": "10.1001/jama.295.1.65", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does HBV viral load predict liver cancer?", "population": "HBsAg-positive adults 30–65 in Taiwan.", "n": "3653", "intervention": "Higher HBV DNA", "comparator": "HBV DNA <300 copies/mL", "findings": [{"text": "HCC incidence 108 to 1152 per 100,000 person-years across viral load levels.", "endpoint": "primary"}, {"text": "Cumulative incidence 1.3% to 14.9%.", "endpoint": "secondary"}], "significance": "Made viral load a treatment target.", "impact": "Basis for HBV DNA thresholds in treatment decisions.", "limitations": "Single population.", "keywords": "REVEAL HBV DNA viral load hepatocellular carcinoma risk", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "marcellin-2013", "topic": "vhep", "theme": "hbv", "year": 2013, "title": "Regression of cirrhosis during treatment with tenofovir disoproxil fumarate for chronic hepatitis B: a 5-year open-label follow-up study", "acronym": "", "short": "Tenofovir: regression of cirrhosis", "authors": "Marcellin P, Gane E, Buti M, et al.", "journal": "Lancet", "citation": "Lancet 2013;381(9865):468–75", "pmid": "23234725", "doi": "10.1016/S0140-6736(12)61425-1", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does long-term tenofovir reverse fibrosis?", "population": "Chronic hepatitis B in registration trials with paired biopsies.", "n": "348 with paired biopsies", "intervention": "Tenofovir for 5 years", "comparator": "Baseline biopsy", "findings": [{"text": "51% had fibrosis regression; 74% of those with cirrhosis no longer had it.", "endpoint": "primary"}], "significance": "Showed cirrhosis can regress with viral suppression.", "impact": "Supports long-term antiviral therapy.", "limitations": "Open-label extension.", "keywords": "tenofovir regression cirrhosis hepatitis B", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "afdhal-2014", "topic": "vhep", "theme": "hcv", "year": 2014, "title": "Ledipasvir and sofosbuvir for untreated HCV genotype 1 infection", "acronym": "ION-1", "short": "ION-1 (ledipasvir-sofosbuvir)", "authors": "Afdhal N, Zeuzem S, Kwo P, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2014;370(20):1889–98", "pmid": "24725239", "doi": "10.1056/NEJMoa1402454", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does ledipasvir-sofosbuvir cure untreated genotype 1 HCV?", "population": "Treatment-naive genotype 1; 16% cirrhosis.", "n": "865", "intervention": "Ledipasvir-sofosbuvir ± ribavirin, 12 or 24 weeks", "comparator": "Between arms", "findings": [{"text": "SVR 97–99% in all arms; 99% with 12 weeks alone.", "endpoint": "primary"}], "significance": "All-oral, interferon-free cure.", "impact": "12-week regimens became standard.", "limitations": "Genotype 1 only.", "keywords": "ledipasvir sofosbuvir ION-1 hepatitis C genotype 1", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "feld-2015", "topic": "vhep", "theme": "hcv", "year": 2015, "title": "Sofosbuvir and Velpatasvir for HCV Genotype 1, 2, 4, 5, and 6 Infection", "acronym": "ASTRAL-1", "short": "ASTRAL-1 (sofosbuvir-velpatasvir)", "authors": "Feld JJ, Jacobson IM, Hézode C, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2015;373(27):2599–607", "pmid": "26571066", "doi": "10.1056/NEJMoa1512610", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does pangenotypic sofosbuvir-velpatasvir cure HCV?", "population": "Genotypes 1, 2, 4, 5, 6; 19% cirrhosis.", "n": "740 (624 active, 116 placebo)", "intervention": "Sofosbuvir-velpatasvir 12 weeks", "comparator": "Placebo", "findings": [{"text": "SVR 99%; 0% with placebo.", "endpoint": "primary"}], "significance": "Pangenotypic cure simplified treatment.", "impact": "Genotyping often unnecessary.", "limitations": "Few genotype 5 patients.", "keywords": "sofosbuvir velpatasvir ASTRAL-1 pangenotypic hepatitis C", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "wedemeyer-2023", "topic": "ohep", "theme": "hdv", "year": 2023, "title": "A Phase 3, Randomized Trial of Bulevirtide in Chronic Hepatitis D", "acronym": "MYR301", "short": "MYR301 (bulevirtide)", "authors": "Wedemeyer H, Aleman S, Brunetto MR, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2023;389(1):22–32", "pmid": "37345876", "doi": "10.1056/NEJMoa2213429", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does bulevirtide treat chronic hepatitis D?", "population": "Chronic hepatitis D.", "n": "150", "intervention": "Bulevirtide 2 or 10 mg daily", "comparator": "Control group", "findings": [{"text": "Combined virologic and ALT response at 48 weeks 45% and 48% vs 2%.", "endpoint": "primary"}, {"text": "ALT normalized 51% (2 mg) vs 12%.", "endpoint": "secondary"}], "significance": "First targeted HDV therapy.", "impact": "First targeted treatment option for HDV.", "limitations": "HDV RNA undetectable in few.", "keywords": "bulevirtide MYR301 hepatitis D delta", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "kamar-2014", "topic": "ohep", "theme": "hev", "year": 2014, "title": "Ribavirin for chronic hepatitis E virus infection in transplant recipients", "acronym": "", "short": "Ribavirin for chronic hepatitis E", "authors": "Kamar N, Izopet J, Tripon S, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2014;370(12):1111–20", "pmid": "24645943", "doi": "10.1056/NEJMoa1215246", "design": "retro", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does ribavirin clear chronic HEV in transplant recipients?", "population": "Solid-organ transplant recipients with persistent HEV.", "n": "59", "intervention": "Ribavirin monotherapy", "comparator": "—", "findings": [{"text": "Sustained virologic response 78%.", "endpoint": "primary"}, {"text": "Relapse in 10 after stopping.", "endpoint": "secondary"}], "significance": "Established ribavirin for chronic HEV.", "impact": "Option for persistent HEV after transplant.", "limitations": "Retrospective.", "keywords": "ribavirin chronic hepatitis E transplant", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "chalasani-2015", "topic": "dili", "theme": "reg", "year": 2015, "title": "Features and Outcomes of 899 Patients With Drug-Induced Liver Injury: The DILIN Prospective Study", "acronym": "DILIN", "short": "DILIN prospective study", "authors": "Chalasani N, Bonkovsky HL, Fontana R, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2015;148(7):1340–52.e7", "pmid": "25754159", "doi": "10.1053/j.gastro.2015.03.006", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "What are the features and outcomes of DILI?", "population": "US DILIN prospective registry.", "n": "899", "intervention": "—", "comparator": "—", "findings": [{"text": "10% died or underwent transplant; 17% had chronic injury.", "endpoint": "primary"}, {"text": "Mortality higher with pre-existing liver disease (16% vs 5.2%).", "endpoint": "secondary"}], "significance": "Largest prospective DILI cohort.", "impact": "Refer progressive jaundice early.", "limitations": "Referral bias.", "keywords": "DILIN drug-induced liver injury outcomes registry", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "prati-2002", "topic": "lft", "theme": "alt", "year": 2002, "title": "Updated definitions of healthy ranges for serum alanine aminotransferase levels", "acronym": "", "short": "Healthy ALT ranges", "authors": "Prati D, Taioli E, Zanella A, et al.", "journal": "Ann Intern Med", "citation": "Ann Intern Med 2002;137(1):1–10", "pmid": "12093239", "doi": "10.7326/0003-4819-137-1-200207020-00006", "design": "retro", "landmark": true, "practiceChanging": true, "pcBasis": "ACG 2017: a true healthy ALT is 29–33 IU/L in men and 19–25 IU/L in women; higher values should be assessed.", "question": "What is a healthy ALT range?", "population": "First-time blood donors in Milan.", "n": "6835", "intervention": "Updated limits (30 U/L men, 19 U/L women)", "comparator": "Older limits (40 and 30 U/L)", "findings": [{"text": "Sensitivity for HCV viremia 76.3% vs 55%.", "endpoint": "primary"}, {"text": "Specificity 88.5% vs 97.4%.", "endpoint": "secondary"}], "significance": "Showed older limits included people with liver disease.", "impact": "Lower thresholds for evaluation.", "limitations": "Single-centre Italian donors.", "keywords": "ALT healthy range upper limit normal Prati", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "allen-2008", "topic": "hemo", "theme": "pen", "year": 2008, "title": "Iron-overload-related disease in HFE hereditary hemochromatosis", "acronym": "", "short": "Penetrance of HFE C282Y", "authors": "Allen KJ, Gurrin LC, Constantine CC, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2008;358(3):221–30", "pmid": "18199861", "doi": "10.1056/NEJMoa073286", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How often do C282Y homozygotes develop iron-overload disease?", "population": "Melbourne Collaborative Cohort; 203 C282Y homozygotes.", "n": "31,192 genotyped", "intervention": "C282Y homozygosity", "comparator": "Other genotypes", "findings": [{"text": "Iron-overload disease in 28.4% of men and 1.2% of women.", "endpoint": "primary"}, {"text": "Ferritin ≥1000 µg/L in men linked to fatigue, arthritis and liver disease.", "endpoint": "secondary"}], "significance": "Defined penetrance and sex difference.", "impact": "Ferritin guides who needs closer evaluation.", "limitations": "Northern European ancestry.", "keywords": "HFE C282Y hemochromatosis penetrance iron overload", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "mazzaferro-1996", "topic": "hcc", "theme": "lt", "year": 1996, "title": "Liver transplantation for the treatment of small hepatocellular carcinomas in patients with cirrhosis", "acronym": "", "short": "Milan criteria", "authors": "Mazzaferro V, Regalia E, Doci R, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 1996;334(11):693–9", "pmid": "8594428", "doi": "10.1056/NEJM199603143341104", "design": "cohort", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Can transplantation cure small HCC in cirrhosis?", "population": "Cirrhosis with small unresectable HCC.", "n": "48", "intervention": "Liver transplantation", "comparator": "—", "findings": [{"text": "4-year survival 75%, recurrence-free 83%.", "endpoint": "primary"}, {"text": "Within predefined criteria: 85% and 92%.", "endpoint": "secondary"}], "significance": "Defined the Milan criteria.", "impact": "Basis for HCC transplant selection worldwide.", "limitations": "Small cohort.", "keywords": "Milan criteria liver transplantation hepatocellular carcinoma Mazzaferro", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "llovet-2008", "topic": "hcc", "theme": "sys", "year": 2008, "title": "Sorafenib in advanced hepatocellular carcinoma", "acronym": "SHARP", "short": "SHARP (sorafenib)", "authors": "Llovet JM, Ricci S, Mazzaferro V, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2008;359(4):378–90", "pmid": "18650514", "doi": "10.1056/NEJMoa0708857", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does sorafenib prolong survival in advanced HCC?", "population": "Advanced HCC without prior systemic therapy.", "n": "602", "intervention": "Sorafenib 400 mg twice daily", "comparator": "Placebo", "findings": [{"text": "Median survival 10.7 vs 7.9 months (HR 0.69).", "endpoint": "primary"}, {"text": "Time to radiologic progression 5.5 vs 2.8 months.", "endpoint": "secondary"}], "significance": "First drug to extend survival in advanced HCC.", "impact": "Standard until immunotherapy.", "limitations": "Modest benefit.", "keywords": "sorafenib SHARP advanced hepatocellular carcinoma", "related": [{"id": "finn-2020", "rel": "Superseded by"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "finn-2020", "topic": "hcc", "theme": "sys", "year": 2020, "title": "Atezolizumab plus Bevacizumab in Unresectable Hepatocellular Carcinoma", "acronym": "IMbrave150", "short": "IMbrave150 (atezolizumab-bevacizumab)", "authors": "Finn RS, Qin S, Ikeda M, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2020;382(20):1894–1905", "pmid": "32402160", "doi": "10.1056/NEJMoa1915745", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Is atezolizumab-bevacizumab better than sorafenib?", "population": "Unresectable HCC, no prior systemic therapy.", "n": "501", "intervention": "Atezolizumab + bevacizumab", "comparator": "Sorafenib", "findings": [{"text": "Death HR 0.58; 12-month survival 67.2% vs 54.6%.", "endpoint": "primary"}, {"text": "Median PFS 6.8 vs 4.3 months.", "endpoint": "primary"}], "significance": "First regimen to beat sorafenib on survival.", "impact": "Became the first-line systemic regimen.", "limitations": "Open-label.", "keywords": "atezolizumab bevacizumab IMbrave150 hepatocellular carcinoma immunotherapy", "related": [{"id": "llovet-2008", "rel": "Comparator"}], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "ovadia-2019", "topic": "pliv", "theme": "icp", "year": 2019, "title": "Association of adverse perinatal outcomes of intrahepatic cholestasis of pregnancy with biochemical markers: results of aggregate and individual patient data meta-analyses", "acronym": "", "short": "Bile acids and stillbirth (IPD meta-analysis)", "authors": "Ovadia C, Seed PT, Sklavounos A, et al.", "journal": "Lancet", "citation": "Lancet 2019;393(10174):899–909", "pmid": "30773280", "doi": "10.1016/S0140-6736(18)31877-4", "design": "meta", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Which cholestasis of pregnancy cases carry stillbirth risk?", "population": "ICP cases from aggregate and individual patient data.", "n": "5557 cases (aggregate); 5269 (IPD)", "intervention": "Higher bile acids", "comparator": "Lower bile acids / controls", "findings": [{"text": "Stillbirth 3.44% with bile acids ≥100 µmol/L (HR 30.5).", "endpoint": "primary"}, {"text": "Most women below this threshold can probably be reassured.", "endpoint": "secondary"}], "significance": "Defined the bile acid threshold for risk.", "impact": "Guides delivery timing.", "limitations": "Observational.", "keywords": "intrahepatic cholestasis of pregnancy bile acids stillbirth meta-analysis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID 30894268."}},
    {"id": "chappell-2019", "topic": "pliv", "theme": "icp", "year": 2019, "title": "Ursodeoxycholic acid versus placebo in women with intrahepatic cholestasis of pregnancy (PITCHES): a randomised controlled trial", "acronym": "PITCHES", "short": "PITCHES (ursodiol)", "authors": "Chappell LC, Bell JL, Smith A, et al.", "journal": "Lancet", "citation": "Lancet 2019;394(10201):849–860", "pmid": "31378395", "doi": "10.1016/S0140-6736(19)31270-X", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does ursodiol reduce adverse perinatal outcomes in ICP?", "population": "Women with intrahepatic cholestasis of pregnancy.", "n": "605", "intervention": "Ursodeoxycholic acid", "comparator": "Placebo", "findings": [{"text": "Composite perinatal outcome 23% vs 27% (aRR 0.85, 95% CI 0.62–1.15).", "endpoint": "primary"}], "significance": "Questioned routine ursodiol.", "impact": "Ursodiol use is now debated.", "limitations": "Few severe cases.", "keywords": "ursodeoxycholic acid PITCHES intrahepatic cholestasis pregnancy", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "pan-2016", "topic": "pliv", "theme": "hbv", "year": 2016, "title": "Tenofovir to Prevent Hepatitis B Transmission in Mothers with High Viral Load", "acronym": "", "short": "Tenofovir to prevent HBV transmission", "authors": "Pan CQ, Duan Z, Dai E, et al.", "journal": "N Engl J Med", "citation": "N Engl J Med 2016;374(24):2324–34", "pmid": "27305192", "doi": "10.1056/NEJMoa1508660", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does tenofovir in pregnancy prevent HBV transmission?", "population": "HBeAg-positive mothers with high viral load.", "n": "200", "intervention": "Tenofovir from 30–32 weeks to postpartum week 4", "comparator": "Usual care", "findings": [{"text": "Transmission 5% vs 18% (ITT, P=0.007).", "endpoint": "primary"}, {"text": "Per-protocol: 0% vs 7%.", "endpoint": "secondary"}], "significance": "Established antiviral prophylaxis in pregnancy.", "impact": "Tenofovir for high viral load mothers.", "limitations": "Open-label.", "keywords": "tenofovir pregnancy mother-to-child transmission hepatitis B", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "kim-2021", "topic": "lt", "theme": "alloc", "year": 2021, "title": "MELD 3.0: The Model for End-Stage Liver Disease Updated for the Modern Era", "acronym": "", "short": "MELD 3.0", "authors": "Kim WR, Mannalithara A, Heimbach JK, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2021;161(6):1887–1895.e4", "pmid": "34481845", "doi": "10.1053/j.gastro.2021.08.050", "design": "retro", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Can MELD be updated to predict waitlist death better and fairly?", "population": "All US waitlist candidates, 2016–2018.", "n": "National registry (total not stated in abstract)", "intervention": "MELD 3.0", "comparator": "MELD-Na", "findings": [{"text": "C-statistic 0.869 vs 0.862.", "endpoint": "primary"}, {"text": "Net 8.8% of decedents moved to a higher tier, especially women.", "endpoint": "secondary"}], "significance": "Addressed sex disparity in allocation.", "impact": "Proposed to replace MELD-Na for allocation.", "limitations": "US data.", "keywords": "MELD 3.0 liver transplant allocation sex disparity albumin", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "nasralla-2018", "topic": "ltpost", "theme": "graft", "year": 2018, "title": "A randomized trial of normothermic preservation in liver transplantation", "acronym": "", "short": "Normothermic machine perfusion RCT", "authors": "Nasralla D, Coussios CC, Mergental H, et al.", "journal": "Nature", "citation": "Nature 2018;557(7703):50–56", "pmid": "29670285", "doi": "10.1038/s41586-018-0047-9", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does normothermic preservation improve liver grafts?", "population": "Adult liver transplants.", "n": "220 transplants", "intervention": "Normothermic machine perfusion", "comparator": "Static cold storage", "findings": [{"text": "50% lower graft injury (enzyme release).", "endpoint": "primary"}, {"text": "50% lower discard and 54% longer preservation.", "endpoint": "secondary"}], "significance": "Showed perfusion can expand donor use.", "impact": "Increasingly used for marginal grafts.", "limitations": "No significant difference in bile duct complications, graft or patient survival.", "keywords": "normothermic machine perfusion liver transplant preservation", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "stoot-2010", "topic": "lesion", "theme": "hca", "year": 2010, "title": "Malignant transformation of hepatocellular adenomas into hepatocellular carcinomas: a systematic review including more than 1600 adenoma cases", "acronym": "", "short": "Malignant transformation of adenoma", "authors": "Stoot JH, Coelen RJ, De Jong MC, et al.", "journal": "HPB (Oxford)", "citation": "HPB (Oxford) 2010;12(8):509–22", "pmid": "20887318", "doi": "10.1111/j.1477-2574.2010.00222.x", "design": "sr", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "How often do hepatocellular adenomas become HCC?", "population": "Published series and case reports.", "n": "1635 adenomas", "intervention": "—", "comparator": "—", "findings": [{"text": "Malignant transformation 4.2%.", "endpoint": "primary"}, {"text": "Only 4.4% of transformations were in tumours under 5 cm.", "endpoint": "secondary"}], "significance": "Underpins the 5 cm threshold.", "impact": "Larger adenomas considered for resection.", "limitations": "Publication bias.", "keywords": "hepatocellular adenoma malignant transformation 5 cm", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "kernan-2018", "topic": "vasc", "theme": "sos", "year": 2018, "title": "Final results from a defibrotide treatment-IND study for patients with hepatic veno-occlusive disease/sinusoidal obstruction syndrome", "acronym": "", "short": "Defibrotide expanded-access study", "authors": "Kernan NA, Grupp S, Smith AR, et al.", "journal": "Br J Haematol", "citation": "Br J Haematol 2018;181(6):816–827", "pmid": "29767845", "doi": "10.1111/bjh.15267", "design": "obs", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "What is survival with defibrotide for VOD/SOS?", "population": "Patients with VOD/SOS after haematopoietic stem cell transplant.", "n": "1000", "intervention": "Defibrotide", "comparator": "—", "findings": [{"text": "Day +100 survival 58.9% (95% CI 55.7–61.9%).", "endpoint": "primary"}], "significance": "Largest defibrotide dataset.", "impact": "Supports defibrotide for VOD/SOS.", "limitations": "No control group.", "keywords": "defibrotide veno-occlusive disease sinusoidal obstruction syndrome stem cell transplant", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "villa-2012", "topic": "pvt", "theme": "prev", "year": 2012, "title": "Enoxaparin prevents portal vein thrombosis and liver decompensation in patients with advanced cirrhosis", "acronym": "", "short": "Enoxaparin to prevent PVT", "authors": "Villa E, Cammà C, Marietta M, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2012;143(5):1253–1260.e4", "pmid": "22819864", "doi": "10.1053/j.gastro.2012.07.018", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does enoxaparin prevent PVT in advanced cirrhosis?", "population": "Child-Pugh B7–C10 with patent portal vein.", "n": "70", "intervention": "Enoxaparin", "comparator": "No treatment", "findings": [{"text": "PVT at 96 weeks 0% vs 27.7%; at end of follow-up 8.8% vs 27.7%.", "endpoint": "primary"}, {"text": "Decompensation 11.7% vs 59.4%.", "endpoint": "secondary"}], "significance": "Suggested anticoagulation may alter cirrhosis course.", "impact": "Prompted larger trials.", "limitations": "Single-centre, non-blinded.", "keywords": "enoxaparin portal vein thrombosis cirrhosis decompensation", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "salerno-2007", "topic": "asc", "theme": "tips", "year": 2007, "title": "Transjugular intrahepatic portosystemic shunt for refractory ascites: a meta-analysis of individual patient data", "acronym": "", "short": "TIPS for refractory ascites (IPD meta-analysis)", "authors": "Salerno F, Cammà C, Enea M, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2007;133(3):825–34", "pmid": "17678653", "doi": "10.1053/j.gastro.2007.06.020", "design": "meta", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does TIPS improve survival in refractory ascites?", "population": "4 RCTs.", "n": "305", "intervention": "TIPS", "comparator": "Large-volume paracentesis", "findings": [{"text": "Tense ascites recurred 42% vs 89%.", "endpoint": "primary"}, {"text": "Better transplant-free survival (P=.035).", "endpoint": "primary"}], "significance": "Established TIPS for refractory ascites.", "impact": "Consider TIPS in selected patients.", "limitations": "Four small trials.", "keywords": "TIPS refractory ascites paracentesis meta-analysis survival", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID None."}},
    {"id": "mahmud-2021", "topic": "cirsurg", "theme": "risk", "year": 2021, "title": "Risk Prediction Models for Post-Operative Mortality in Patients With Cirrhosis", "acronym": "", "short": "VOCAL-Penn score", "authors": "Mahmud N, Fricker Z, Hubbard RA, et al.", "journal": "Hepatology", "citation": "Hepatology 2021;73(1):204–218", "pmid": "32939786", "doi": "10.1002/hep.31558", "design": "retro", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Can postoperative mortality in cirrhosis be predicted better?", "population": "US Veterans with cirrhosis having surgery.", "n": "4712 procedures (3785 patients)", "intervention": "VOCAL-Penn models", "comparator": "MELD, MELD-Na, CTP, Mayo", "findings": [{"text": "30-day mortality C-statistic 0.859.", "endpoint": "primary"}, {"text": "Outperformed MELD, MELD-Na, CTP and Mayo.", "endpoint": "secondary"}], "significance": "Modern surgical risk score.", "impact": "Use for preoperative counselling.", "limitations": "Mostly male veterans.", "keywords": "VOCAL-Penn surgical risk cirrhosis postoperative mortality", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "abraldes-2016", "topic": "livdrug", "theme": "stat", "year": 2016, "title": "Addition of Simvastatin to Standard Therapy for the Prevention of Variceal Rebleeding Does Not Reduce Rebleeding but Increases Survival in Patients With Cirrhosis", "acronym": "BLEPS", "short": "BLEPS (simvastatin)", "authors": "Abraldes JG, Villanueva C, Aracil C, et al.", "journal": "Gastroenterology", "citation": "Gastroenterology 2016;150(5):1160–1170.e3", "pmid": "26774179", "doi": "10.1053/j.gastro.2016.01.004", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does simvastatin added to standard therapy prevent rebleeding or death?", "population": "Cirrhosis after variceal bleeding, on β-blocker and banding.", "n": "158", "intervention": "Simvastatin", "comparator": "Placebo", "findings": [{"text": "Composite rebleeding or death: no difference (P=.423).", "endpoint": "primary"}, {"text": "Death 9% vs 22% (HR 0.39); no benefit in Child-Pugh C.", "endpoint": "secondary"}], "significance": "Showed statins can be used in compensated cirrhosis.", "impact": "Do not withhold statins solely for cirrhosis.", "limitations": "Mortality was secondary.", "keywords": "simvastatin cirrhosis variceal rebleeding BLEPS statin safety", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": ""}},
    {"id": "hirschfield-2025", "topic": "bili", "theme": "itch", "year": 2026, "title": "Linerixibat in patients with primary biliary cholangitis and cholestatic pruritus (GLISTEN): a randomised, multicentre, double-blind, placebo-controlled, phase 3 trial", "acronym": "GLISTEN", "short": "GLISTEN (linerixibat)", "authors": "Hirschfield GM, Bowlus CL, Jones DEJ, et al.", "journal": "Lancet Gastroenterol Hepatol", "citation": "Lancet Gastroenterol Hepatol 2026;11(1):22–33", "pmid": "41173016", "doi": "10.1016/S2468-1253(25)00192-X", "design": "rct", "landmark": true, "practiceChanging": false, "pcBasis": "", "question": "Does linerixibat relieve cholestatic itch in PBC?", "population": "PBC with moderate-to-severe pruritus (WI-NRS 4 or more), 115 centres in 19 countries.", "n": "238", "intervention": "Linerixibat 40 mg twice daily", "comparator": "Placebo", "findings": [{"text": "Itch score change over 24 weeks -2.86 vs -2.15 (difference -0.72, p=0.0013).", "endpoint": "primary"}, {"text": "Diarrhoea 61% vs 18%; abdominal pain 18% vs 3%; serious adverse events 12% vs 3%.", "endpoint": "secondary"}], "significance": "Phase 3 evidence for a targeted antipruritic in PBC.", "impact": "Adds an IBAT inhibitor option for cholestatic itch; no current guideline recommendation verified.", "limitations": "Modest effect size; diarrhoea common; industry-funded (GSK).", "keywords": "linerixibat GLISTEN IBAT pruritus itch primary biliary cholangitis cholestasis", "related": [], "verification": {"status": "verified", "date": "2026-12-18", "source": "PubMed record and abstract", "note": " Correction: PMID 41831462."}}
  ],

  guidelines: [
    {
      id: "esge-2026", topic: "gib", alsoTopics: ["pud"],
      title: "Endoscopic diagnosis and management of peptic ulcer bleeding: ESGE Guideline – Update 2026",
      org: "European Society of Gastrointestinal Endoscopy (ESGE)", region: "Europe", year: 2026, lastUpdate: "August 2026",
      status: "current", supersededBy: "",
      scope: "Updates the 2021 ESGE nonvariceal upper GI hemorrhage guideline. Lists only new and revised recommendations.",
      grading: "Strength is given by wording: \"recommends\" (strong) or \"suggests\" (weak). Evidence quality is not stated in the abstract.",
      recommendations: [
        { text: "Does not recommend routine video capsule endoscopy or telemetric blood-sensing capsules for suspected upper GI hemorrhage.", strength: "Recommends (against)", quality: "Not stated in abstract" },
        { text: "If IV erythromycin is unavailable, pre-endoscopy IV metoclopramide in selected patients with clinically severe or ongoing active bleeding.", strength: "Suggests", quality: "Not stated in abstract" },
        { text: "Pre-endoscopy high-dose IV PPI may be considered, but should not delay early endoscopy.", strength: "Suggests", quality: "Not stated in abstract" },
        { text: "Does not recommend emergent (≤6 h) or urgent (≤12 h) endoscopy unless the patient remains hemodynamically unstable despite adequate resuscitation.", strength: "Recommends (against)", quality: "Not stated in abstract" },
        { text: "Adherent clot (Forrest IIb): endoscopic therapy with clot removal and hemostasis if indicated, when the endoscopist can do this safely.", strength: "Suggests", quality: "Not stated in abstract" },
        { text: "No consensus for or against routine Doppler endoscopic probe use.", strength: "No recommendation", quality: "Not stated in abstract" },
        { text: "Over-the-scope (OTS) clip monotherapy as an alternative to combination therapy as first-line treatment for FIa/FIb ulcers.", strength: "Suggests", quality: "Not stated in abstract" },
        { text: "Nonbleeding visible vessel (FIIa): thermal, mechanical (through-the-scope or OTS clip) or sclerosant therapy, alone or with epinephrine. OTS clips may be used as alternative monotherapy.", strength: "Recommends; suggests (OTS clip)", quality: "Not stated in abstract" },
        { text: "Hemostatic forceps with soft coagulation may be used as monotherapy for FIa, FIb and FIIa ulcers.", strength: "Suggests", quality: "Not stated in abstract" },
        { text: "Hemostatic agents (powders) should not be used as first-line monotherapy for high-risk stigmata.", strength: "Suggests (against)", quality: "Not stated in abstract" },
        { text: "Persistent bleeding refractory to standard modalities: consider a topical hemostatic agent or OTS clips. If all endoscopic modalities fail: transcatheter angiographic embolization (TAE), then surgery.", strength: "Suggests; recommends", quality: "Not stated in abstract" },
        { text: "Consider prophylactic TAE in selected high-risk cases (e.g. instability at presentation, posterior duodenal wall ulcer, ulcer >2 cm, uncertain hemostasis).", strength: "Suggests", quality: "Not stated in abstract" },
        { text: "No consensus for or against routine potassium-competitive acid blockers after endoscopic hemostasis.", strength: "No recommendation", quality: "Not stated in abstract" },
        { text: "Recurrent bleeding: consider an OTS clip; if that fails, TAE; surgery if TAE fails or is unavailable.", strength: "Recommends", quality: "Not stated in abstract" },
        { text: "Resume anticoagulation as soon as clinically indicated based on thromboembolic risk.", strength: "Recommends", quality: "Not stated in abstract" },
        { text: "Start iron before discharge when iron deficiency or anemia is present.", strength: "Suggests", quality: "Not stated in abstract" },
        { text: "Early oral nutrition within 24 h of endoscopic hemostasis when durable hemostasis is achieved.", strength: "Suggests", quality: "Not stated in abstract" }
      ],
      recNote: "All 19 new or revised recommendations from the abstract, paraphrased; closely related items share a row. Recommendations from 2021 that were not revised still apply.",
      citation: "Gralnek IM, et al. Endoscopy 2026;58(8):899–924",
      pmid: "42127996", doi: "10.1055/a-2863-8314", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract. Evidence quality grades are in the full text." }
    },
    {
      id: "acg-2021", topic: "gib", alsoTopics: ["pud"],
      title: "ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2021, lastUpdate: "2021 (correction published)",
      status: "current", supersededBy: "",
      scope: "Upper GI and ulcer bleeding, including risk assessment, transfusion, pre-endoscopic therapy, endoscopy and post-endoscopic management.",
      grading: "GRADE. \"Recommend\" = strong; \"suggest\" = conditional. Evidence quality for individual items is mostly not stated in the abstract.",
      recommendations: [
        { text: "Patients with a Glasgow-Blatchford score of 0–1 may be managed as outpatients.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Red-cell transfusion threshold of 7 g/dL.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Erythromycin infusion before endoscopy.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Endoscopy within 24 h of presentation.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Endoscopic therapy for active spurting or oozing and for nonbleeding visible vessels.", strength: "Strong (recommend)", quality: "Not stated in abstract" },
        { text: "Bipolar electrocoagulation, heater probe and absolute ethanol injection for high-risk ulcers.", strength: "Strong (recommend)", quality: "Not stated in abstract" },
        { text: "Clips, argon plasma coagulation and soft monopolar electrocoagulation are also supported.", strength: "See full text", quality: "Low to very low" },
        { text: "TC-325 hemostatic powder for actively bleeding ulcers.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Over-the-scope clips for recurrent ulcer bleeding.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "High-dose PPI continuously or intermittently for 3 days after endoscopic hemostasis, then twice-daily oral PPI for 2 weeks.", strength: "Strong (recommend)", quality: "Not stated in abstract" },
        { text: "Repeat endoscopy for recurrent bleeding; transcatheter embolization if endoscopic therapy fails.", strength: "Conditional (suggest)", quality: "Not stated in abstract" }
      ],
      recNote: "Paraphrased from the abstract. Read the full guideline for evidence grades and caveats.",
      citation: "Laine L, et al. Am J Gastroenterol 2021;116(5):899–917",
      pmid: "33929377", doi: "10.14309/ajg.0000000000001245", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract. A correction (doi:10.14309/ajg.0000000000001506) is listed in PubMed." }
    },
    {
      id: "intl-2019", topic: "gib",
      title: "Management of nonvariceal upper gastrointestinal bleeding: guideline recommendations from the International Consensus Group",
      org: "International Consensus Group", region: "International", year: 2019, lastUpdate: "2019 (updates the 2010 consensus)",
      status: "current", supersededBy: "",
      scope: "Nonvariceal upper GI bleeding: pre-endoscopic, endoscopic and post-endoscopic management, and secondary prophylaxis.",
      grading: "GRADE. \"Recommend\" = strong; \"suggest\" = conditional.",
      recommendations: [
        { text: "Patients with a Glasgow-Blatchford score ≤1 may not need hospitalization.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Hemoglobin transfusion threshold <80 g/L in patients without cardiovascular disease; a higher threshold if cardiovascular disease is present.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Endoscopy within 24 h of presentation.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Thermocoagulation and sclerosant injection for high-risk stigmata; clips are also suggested.", strength: "Strong (recommend); clips conditional", quality: "Not stated in abstract" },
        { text: "TC-325 as temporizing therapy only, not as sole definitive treatment.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "High-dose PPI as an IV bolus plus continuous infusion for 3 days after successful endoscopic therapy.", strength: "Strong (recommend)", quality: "Not stated in abstract" },
        { text: "Then twice-daily oral PPI through 14 days, and PPI for secondary prophylaxis.", strength: "Conditional (suggest)", quality: "Not stated in abstract" }
      ],
      recNote: "Paraphrased from the abstract.",
      citation: "Barkun AN, et al. Ann Intern Med 2019;171(11):805–822",
      pmid: "31634917", doi: "10.7326/M19-1795", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract. A PubMed search on 2026-12-17 found no later update from this group." }
    },
    {
      id: "acgcag-2022", topic: "gib",
      title: "ACG-CAG Clinical Practice Guideline: Management of Anticoagulants and Antiplatelets During Acute Gastrointestinal Bleeding and the Periendoscopic Period",
      org: "American College of Gastroenterology & Canadian Association of Gastroenterology", region: "United States / Canada", year: 2022, lastUpdate: "2022",
      status: "current", supersededBy: "",
      scope: "Anticoagulants and antiplatelet drugs in acute GI bleeding and around endoscopy.",
      grading: "GRADE. \"Suggest\" = conditional.",
      recommendations: [
        { text: "Warfarin users with GI bleeding: suggest against giving fresh frozen plasma or vitamin K. If reversal is needed, prothrombin complex concentrate (PCC) is suggested over FFP.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Evidence is insufficient to recommend PCC vs placebo in warfarin-associated bleeding.", strength: "No recommendation", quality: "Insufficient" },
        { text: "DOAC users: suggest against routine PCC; suggest against idarucizumab (dabigatran) and andexanet alfa (factor Xa inhibitors).", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Suggest against platelet transfusion in patients on antiplatelet drugs.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Suggest against holding aspirin taken for secondary cardiovascular prevention; if it was stopped, resume it on the day hemostasis is confirmed.", strength: "Conditional (suggest)", quality: "Not stated in abstract" }
      ],
      recNote: "Paraphrased from the abstract (acute GI bleeding recommendations only).",
      citation: "Abraham NS, et al. Am J Gastroenterol 2022;117(4):542–558",
      pmid: "35297395", doi: "10.14309/ajg.0000000000001627", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "cag-2025", topic: "gib",
      title: "CAG Clinical Practice Guideline for the Endoscopic Management of Nonvariceal Nonpeptic Ulcer Upper Gastrointestinal Bleeding",
      org: "Canadian Association of Gastroenterology (CAG)", region: "Canada / international", year: 2025, lastUpdate: "October 2025",
      status: "current", supersededBy: "",
      scope: "Bleeding from malignant tumors, Mallory-Weiss tears, Dieulafoy's lesions and gastric antral vascular ectasia (GAVE).",
      grading: "GRADE. All 19 recommendations are conditional.",
      recommendations: [
        { text: "Actively bleeding malignant tumors: topical hemostatic agents over conventional endoscopic hemostatic therapy, followed by oncologic therapy.", strength: "Conditional", quality: "Not stated in abstract" },
        { text: "Actively bleeding Mallory-Weiss tear: band ligation or through-the-scope clip over epinephrine injection alone. Nonbleeding tears (visible vessel, clot, flat spot, clean base): no endoscopic hemostatic therapy.", strength: "Conditional", quality: "Not stated in abstract" },
        { text: "Dieulafoy's lesion: band ligation, through-the-scope clip, contact thermocoagulation or sclerosant over epinephrine alone.", strength: "Conditional", quality: "Not stated in abstract" },
        { text: "GAVE: endoscopic band ligation over argon plasma coagulation.", strength: "Conditional", quality: "Not stated in abstract" }
      ],
      recNote: "Summarizes the abstract's conclusions; the full list of 19 recommendations is in the article.",
      citation: "Barkun AN, et al. Gastroenterology 2025;169(5):863–891",
      pmid: "40778886", doi: "10.1053/j.gastro.2025.04.041", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "asge-lgib-2026", topic: "gib",
      title: "ASGE guideline on the role of endoscopy in acute lower gastrointestinal bleeding",
      org: "American Society for Gastrointestinal Endoscopy (ASGE)", region: "United States", year: 2026, lastUpdate: "2026 (online August 2026)",
      status: "current", supersededBy: "",
      scope: "Colonoscopy vs CT ± angiography first, urgent vs nonurgent and prepped vs unprepped colonoscopy, and diverticular bleeding (band ligation vs clipping; direct vs indirect clipping).",
      grading: "GRADE.",
      recommendations: [],
      recNote: "The abstract lists the questions but not the recommendations (they are in Table 1 of the article). Not reproduced here: unverified on this site.",
      citation: "Forbes N, et al. Gastrointest Endosc 2026",
      pmid: "42667281", doi: "10.1016/j.gie.2026.06.046", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record verified in PubMed. Recommendations not verified on this site." }
    },
    {
      id: "acg-lgib-2023", topic: "gib",
      title: "ACG Clinical Guideline: Management of Acute Lower Gastrointestinal Bleeding",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2023, lastUpdate: "2023",
      status: "current", supersededBy: "",
      scope: "Acute lower GI bleeding: risk stratification, reversal of anticoagulation, imaging, colonoscopy timing and antithrombotic management.",
      grading: "GRADE.",
      recommendations: [
        { text: "Use risk-stratification tools to identify low-risk patients who may be suitable for early discharge.", strength: "See full text", quality: "Not stated in abstract" },
        { text: "Reversal agents are reserved for life-threatening bleeding.", strength: "See full text", quality: "Not stated in abstract" },
        { text: "CT angiography has a growing role, particularly in patients with ongoing hemodynamically significant bleeding.", strength: "See full text", quality: "Not stated in abstract" },
        { text: "Most hospitalized patients do not need urgent colonoscopy; urgent colonoscopy within 24 h did not improve rebleeding.", strength: "See full text", quality: "Not stated in abstract" },
        { text: "Updated guidance on when to resume antithrombotic drugs.", strength: "See full text", quality: "Not stated in abstract" }
      ],
      recNote: "Themes from the abstract; exact recommendation wording and grades are in the full text. Compare with the ASGE 2026 lower GI bleeding guideline.",
      citation: "Sengupta N, et al. Am J Gastroenterol 2023;118(2):208–231",
      pmid: "36735555", doi: "10.14309/ajg.0000000000002130", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified. Strength and quality not stated in the abstract." }
    },
    {
      id: "baveno-8", topic: "gib", alsoTopics: ["cirr", "pvt"],
      title: "Baveno VIII – Advancing consensus in portal hypertension",
      org: "Baveno VIII Faculty (Baveno Cooperation with VALDIG)", region: "International", year: 2026, lastUpdate: "2026 (conference March 2026; online August 2026)",
      status: "current", supersededBy: "",
      scope: "Advanced chronic liver disease, portal hypertension and vascular liver diseases, including management of portal hypertensive bleeding. 272 statements reached strong consensus (>80% faculty agreement).",
      grading: "Structured consensus with faculty voting; strong consensus = >80% agreement.",
      recommendations: [],
      recNote: "The abstract lists the topics covered, not the bleeding recommendations themselves. Not reproduced: unverified on this site. Baveno VII recommendations not specifically revised remain valid.",
      citation: "Baveno VIII Faculty. J Hepatol 2026;85(5):993–1018",
      pmid: "42624290", doi: "10.1016/j.jhep.2026.07.030", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "baveno-7", topic: "gib",
      title: "Baveno VII – Renewing consensus in portal hypertension",
      org: "Baveno VII Faculty", region: "International", year: 2022, lastUpdate: "2022 (correction published)",
      status: "partial", supersededBy: "baveno-8",
      scope: "Portal hypertension, including acute variceal bleeding and pre-emptive TIPS.",
      grading: "Consensus statements with evidence levels (see full text).",
      recommendations: [],
      recNote: "Updated by Baveno VIII (2026). Baveno VIII states that earlier recommendations it did not specifically revise remain valid. The abstract does not list bleeding recommendations, so none are reproduced here.",
      citation: "de Franchis R, et al. J Hepatol 2022;76(4):959–974",
      pmid: "35120736", doi: "10.1016/j.jhep.2021.12.022", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record verified in PubMed. A correction (doi:10.1016/j.jhep.2022.03.024) is listed." }
    },
    {
      id: "aasld-2024", topic: "gib", alsoTopics: ["cirr"],
      title: "AASLD Practice Guidance on risk stratification and management of portal hypertension and varices in cirrhosis",
      org: "American Association for the Study of Liver Diseases (AASLD)", region: "United States", year: 2024, lastUpdate: "2024",
      status: "current", supersededBy: "",
      scope: "Portal hypertension and varices in cirrhosis, including acute variceal hemorrhage.",
      grading: "Practice guidance (expert consensus statements).",
      recommendations: [],
      recNote: "PubMed has no abstract. Recommendations not reproduced: unverified on this site.",
      citation: "Kaplan DE, et al. Hepatology 2024;79(5):1180–1211",
      pmid: "37870298", doi: "10.1097/HEP.0000000000000647", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record verified in PubMed (no abstract)." }
    },
    {
      id: "asge-varices-2026", topic: "gib",
      title: "ASGE guideline on management of esophageal and gastric varices in patients with cirrhosis",
      org: "American Society for Gastrointestinal Endoscopy (ASGE)", region: "United States", year: 2026, lastUpdate: "2026 (online September 2026)",
      status: "current", supersededBy: "",
      scope: "Endoscopic management of esophageal and gastric varices in cirrhosis.",
      grading: "See full text.",
      recommendations: [],
      recNote: "PubMed has no abstract. Recommendations not reproduced: unverified on this site.",
      citation: "ASGE Standards of Practice Committee; Marya NB, et al. Gastrointest Endosc 2026",
      pmid: "42788918", doi: "10.1016/j.gie.2026.07.026", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record verified in PubMed (no abstract)." }
    },
    {
      id: "apasl-2025", topic: "gib",
      title: "Management of acute variceal bleeding: updated APASL guidelines",
      org: "Asian Pacific Association for the Study of the Liver (APASL)", region: "Asia-Pacific", year: 2025, lastUpdate: "October 2025",
      status: "current", supersededBy: "",
      scope: "Acute variceal bleeding in cirrhosis and non-cirrhotic portal hypertension: transport, timing, drugs, endoscopy, salvage TIPS and self-expanding metal stents.",
      grading: "See full text.",
      recommendations: [],
      recNote: "The abstract describes topics but not specific recommendations. Not reproduced: unverified on this site.",
      citation: "Lesmana CRA, et al. Hepatol Int 2025;19(5):1003–1031",
      pmid: "40886248", doi: "10.1007/s12072-025-10894-4", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "esge-2021", topic: "gib",
      title: "Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): ESGE Guideline – Update 2021",
      org: "European Society of Gastrointestinal Endoscopy (ESGE)", region: "Europe", year: 2021, lastUpdate: "2021",
      status: "partial", supersededBy: "esge-2026",
      scope: "Nonvariceal upper GI hemorrhage.",
      grading: "Explicit strength and evidence quality per recommendation.",
      recommendations: [
        { text: "Glasgow-Blatchford score ≤1: outpatient management.", strength: "Strong", quality: "Moderate" },
        { text: "Do not interrupt low-dose aspirin for secondary prevention; if stopped, restart within 3–5 days.", strength: "Strong", quality: "Moderate" },
        { text: "Endoscopy within 24 h.", strength: "Strong", quality: "High" },
        { text: "Against urgent endoscopy (≤12 h).", strength: "Strong", quality: "High" },
        { text: "FIa/FIb ulcers: epinephrine injection combined with a second hemostasis modality.", strength: "Strong", quality: "High" },
        { text: "FIIa (visible vessel): thermal, mechanical or sclerosant therapy, alone or with epinephrine.", strength: "Strong", quality: "High" },
        { text: "Persistent bleeding refractory to standard therapy: topical hemostatic powder or a cap-mounted clip.", strength: "Weak", quality: "Low" },
        { text: "Recurrent bleeding: cap-mounted clip; then transcatheter angiographic embolization; then surgery.", strength: "Strong", quality: "Moderate" },
        { text: "High-dose PPI for 72 h after endoscopic hemostasis (IV bolus plus infusion; intermittent IV or oral twice daily are alternatives).", strength: "Strong", quality: "High" },
        { text: "Resume anticoagulation, preferably within or soon after 7 days.", strength: "Strong", quality: "Low" }
      ],
      recNote: "Recommendations revised in the 2026 update (for example endoscopy timing, first-line OTS clips, anticoagulant resumption) are replaced by the 2026 text. Unrevised recommendations still apply.",
      citation: "Gralnek IM, et al. Endoscopy 2021;53(3):300–332",
      pmid: "33567467", doi: "10.1055/a-1369-5274", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "acg-2012", topic: "gib",
      title: "Management of patients with ulcer bleeding",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2012, lastUpdate: "2012",
      status: "superseded", supersededBy: "acg-2021",
      scope: "Ulcer bleeding.",
      grading: "See full text.",
      recommendations: [
        { text: "Continuous PPI infusion after endoscopic therapy for high-risk stigmata.", strength: "See full text", quality: "See full text" },
        { text: "Pre-endoscopic PPI may be considered.", strength: "See full text", quality: "See full text" }
      ],
      recNote: "Historical. Replaced by ACG 2021, which allows continuous or intermittent dosing.",
      citation: "Laine L, Jensen DM. Am J Gastroenterol 2012;107(3):345–60",
      pmid: "22310222", doi: "10.1038/ajg.2011.480", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "aga-uc-2024", topic: "ibd",
      title: "AGA Living Clinical Practice Guideline on Pharmacological Management of Moderate-to-Severe Ulcerative Colitis",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2024, lastUpdate: "December 2024 (living guideline)",
      status: "current", supersededBy: "",
      scope: "Pharmacological management of moderate-to-severe ulcerative colitis in adult outpatients. 14 recommendations.",
      grading: "GRADE. \"Recommends\" = strong; \"suggests\" = conditional. Evidence certainty for individual items is not stated in the abstract.",
      recommendations: [
        { text: "Infliximab, golimumab, vedolizumab, tofacitinib, upadacitinib, ustekinumab, ozanimod, etrasimod, risankizumab and guselkumab over no treatment.", strength: "Strong (recommend)", quality: "Not stated in abstract" },
        { text: "Adalimumab, filgotinib and mirikizumab over no treatment.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Naive to advanced therapy: a higher-efficacy drug (e.g. infliximab, vedolizumab, ozanimod, etrasimod, upadacitinib, risankizumab, guselkumab) or intermediate-efficacy drug (e.g. golimumab, ustekinumab, tofacitinib, filgotinib, mirikizumab) rather than a lower-efficacy drug (e.g. adalimumab).", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Prior advanced therapy (particularly anti-TNF): a higher-efficacy drug (e.g. tofacitinib, upadacitinib, ustekinumab) or intermediate-efficacy drug (e.g. filgotinib, mirikizumab, risankizumab, guselkumab) rather than a lower-efficacy drug (e.g. adalimumab, vedolizumab, ozanimod, etrasimod).", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Against thiopurine monotherapy for induction; thiopurine monotherapy over no treatment for maintenance of (typically corticosteroid-induced) remission.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Against methotrexate monotherapy for induction or maintenance.", strength: "Conditional (suggest against)", quality: "Not stated in abstract" },
        { text: "Infliximab, adalimumab or golimumab combined with an immunomodulator over the corresponding monotherapy. No recommendation for or against non-TNF biologics combined with an immunomodulator.", strength: "Conditional (suggest); no recommendation", quality: "Not stated in abstract" },
        { text: "In corticosteroid-free remission ≥6 months on anti-TNF plus immunomodulator: against withdrawing the anti-TNF. No recommendation on withdrawing the immunomodulator.", strength: "Conditional (suggest against); no recommendation", quality: "Not stated in abstract" },
        { text: "After 5-ASA failure and escalation to an immunomodulator or advanced therapy: stop 5-ASA.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Early use of advanced therapy and/or immunomodulator rather than gradual step-up after 5-ASA failure.", strength: "Conditional (suggest)", quality: "Not stated in abstract" }
      ],
      recNote: "Paraphrased from the abstract; related items share a row. Drug lists are the examples the abstract gives.",
      citation: "Singh S, Loftus EV, Limketkai BN, et al. Gastroenterology 2024;167(7):1307–1343",
      pmid: "39572132", doi: "10.1053/j.gastro.2024.10.001", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "aga-cd-2025", topic: "ibd",
      title: "AGA Living Clinical Practice Guideline on the Pharmacologic Management of Moderate-to-Severe Crohn's Disease",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2025, lastUpdate: "December 2025 (living guideline; correction 2026)",
      status: "current", supersededBy: "",
      scope: "Pharmacologic management of moderate-to-severely active Crohn's disease in adults. 16 recommendations: 1 strong, 9 conditional, 6 knowledge gaps.",
      grading: "GRADE. \"Recommends\" = strong; \"suggests\" = conditional. Evidence certainty for individual items is not stated in the abstract.",
      recommendations: [
        { text: "Infliximab, adalimumab, ustekinumab, risankizumab, mirikizumab, guselkumab or upadacitinib over no treatment.", strength: "Recommend", quality: "Not stated in abstract" },
        { text: "Certolizumab pegol or vedolizumab over no treatment.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Naive to advanced therapy: a higher-efficacy drug (infliximab, adalimumab, vedolizumab, ustekinumab, risankizumab, mirikizumab, guselkumab) rather than a lower-efficacy drug (certolizumab pegol, upadacitinib).", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Prior advanced therapy: a higher-efficacy drug (adalimumab, risankizumab, guselkumab, upadacitinib) or intermediate-efficacy drug (ustekinumab, mirikizumab) rather than a lower-efficacy drug (vedolizumab, certolizumab pegol).", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Against thiopurine monotherapy for induction; thiopurine monotherapy over no treatment for maintenance of (typically corticosteroid-induced) remission.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Subcutaneous methotrexate for induction and maintenance; against oral methotrexate.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Infliximab plus a thiopurine over infliximab monotherapy, particularly in thiopurine-naive patients.", strength: "Conditional (suggest)", quality: "Not stated in abstract" },
        { text: "Initial advanced therapy over step therapy with corticosteroids and/or immunomodulators.", strength: "Conditional (suggest)", quality: "Not stated in abstract" }
      ],
      recNote: "Paraphrased from the abstract. The abstract says 1 recommendation is strong but groups the drugs recommended over no treatment together, so this site does not assign the strong grade to a specific row; see the full text.",
      citation: "Scott FI, Ananthakrishnan AN, Click B, et al. Gastroenterology 2025;169(7):1397–1448",
      pmid: "41274746", doi: "10.1053/j.gastro.2025.09.038", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract. A correction was published (PMID 41405510, DOI 10.1053/j.gastro.2025.12.013)." }
    },
    {
      id: "acg-uc-2025", topic: "ibd",
      title: "ACG Clinical Guideline Update: Ulcerative Colitis in Adults",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2025, lastUpdate: "2025 (correction published)",
      status: "current", supersededBy: "",
      scope: "Ulcerative colitis in adults (an update of the 2019 ACG guideline).",
      grading: "GRADE (strong or conditional), plus key concept statements.",
      recommendations: [],
      recNote: "The PubMed abstract does not list individual recommendations.",
      citation: "Rubin DT, et al. Am J Gastroenterol 2025;120(6):1187–1224",
      pmid: "40701556", doi: "10.14309/ajg.0000000000003463", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic details and grading system verified. Recommendations not listed in the abstract. Correction: PMID 41384833, DOI 10.14309/ajg.0000000000003828." }
    },
    {
      id: "acg-cd-2025", topic: "ibd",
      title: "ACG Clinical Guideline: Management of Crohn's Disease in Adults",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2025, lastUpdate: "2025",
      status: "current", supersededBy: "",
      scope: "Management of Crohn's disease in adults.",
      grading: "GRADE.",
      recommendations: [],
      recNote: "The PubMed abstract does not list individual recommendations.",
      citation: "Lichtenstein GR, et al. Am J Gastroenterol 2025;120(6):1225–1264",
      pmid: "40701562", doi: "10.14309/ajg.0000000000003465", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic details and grading system verified. Recommendations not listed in the abstract." }
    },
    {
      id: "ecco-uc-2026", topic: "ibd",
      title: "ECCO Guidelines on Therapeutics in Ulcerative Colitis: Medical Treatment",
      org: "European Crohn's and Colitis Organisation (ECCO)", region: "Europe", year: 2026, lastUpdate: "July 2026",
      status: "current", supersededBy: "",
      scope: "Medical treatment of ulcerative colitis, including advanced therapies (biologics and small molecules).",
      grading: "Not stated in the PubMed record (no abstract).",
      recommendations: [],
      recNote: "PubMed has no abstract for this guideline.",
      citation: "Gisbert JP, Chaparro M, Verstockt B, et al. J Crohns Colitis 2026;20(7)",
      pmid: "42413123", doi: "10.1093/ecco-jcc/jjag066", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic details verified. No abstract in PubMed." }
    },
    {
      id: "ecco-cd-2024", topic: "ibd",
      title: "ECCO Guidelines on Therapeutics in Crohn's Disease: Medical Treatment",
      org: "European Crohn's and Colitis Organisation (ECCO)", region: "Europe", year: 2024, lastUpdate: "October 2024",
      status: "current", supersededBy: "",
      scope: "Medical treatment of Crohn's disease.",
      grading: "Not stated in the PubMed record (no abstract).",
      recommendations: [],
      recNote: "PubMed has no abstract for this guideline.",
      citation: "Gordon H, Minozzi S, Kopylov U, et al. J Crohns Colitis 2024;18(10):1531–1555",
      pmid: "38877997", doi: "10.1093/ecco-jcc/jjae091", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic details verified. No abstract in PubMed." }
    },
    {
      id: "ecco-uc-2022", topic: "ibd",
      title: "ECCO Guidelines on Therapeutics in Ulcerative Colitis: Medical Treatment",
      org: "European Crohn's and Colitis Organisation (ECCO)", region: "Europe", year: 2022, lastUpdate: "January 2022",
      status: "superseded", supersededBy: "ecco-uc-2026",
      scope: "Medical treatment of ulcerative colitis.",
      grading: "Not stated in the PubMed record (no abstract).",
      recommendations: [],
      recNote: "Historical. Replaced by the 2026 ECCO UC medical treatment guideline.",
      citation: "Raine T, Bonovas S, Burisch J, et al. J Crohns Colitis 2022;16(1):2–17",
      pmid: "34635919", doi: "10.1093/ecco-jcc/jjab178", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic details verified. No abstract in PubMed." }
    },
    {
      id: "aga-cd-2021", topic: "ibd",
      title: "AGA Clinical Practice Guidelines on the Medical Management of Moderate to Severe Luminal and Perianal Fistulizing Crohn's Disease",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2021, lastUpdate: "June 2021",
      status: "partial", supersededBy: "aga-cd-2025",
      scope: "Medical management of moderate-to-severe luminal and perianal fistulizing Crohn's disease.",
      grading: "Not stated in the PubMed record (no abstract).",
      recommendations: [],
      recNote: "The 2025 AGA living guideline covers pharmacologic management of luminal disease. Whether it replaces the 2021 perianal fistula guidance was not verified here.",
      citation: "Feuerstein JD, Ho EY, Shmidt E, et al. Gastroenterology 2021;160(7):2496–2508",
      pmid: "34051983", doi: "10.1053/j.gastro.2021.04.022", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic details verified. No abstract in PubMed." }
    },
    {
      id: "acg-uc-2019", topic: "ibd",
      title: "ACG Clinical Guideline: Ulcerative Colitis in Adults",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2019, lastUpdate: "2019",
      status: "superseded", supersededBy: "acg-uc-2025",
      scope: "Ulcerative colitis in adults.",
      grading: "Not verified here.",
      recommendations: [],
      recNote: "Historical. Replaced by the 2025 ACG UC update.",
      citation: "Rubin DT, et al. Am J Gastroenterol 2019;114(3):384–413",
      pmid: "30840605", doi: "10.14309/ajg.0000000000000152", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic details verified; content not reviewed for this site." }
    },
    {
      id: "acg-cd-2018", topic: "ibd",
      title: "ACG Clinical Guideline: Management of Crohn's Disease in Adults",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2018, lastUpdate: "2018 (correction published)",
      status: "superseded", supersededBy: "acg-cd-2025",
      scope: "Management of Crohn's disease in adults.",
      grading: "GRADE.",
      recommendations: [],
      recNote: "Historical. Replaced by the 2025 ACG Crohn's disease guideline.",
      citation: "Lichtenstein GR, Loftus EV, Isaacs KL, et al. Am J Gastroenterol 2018;113(4):481–517",
      pmid: "29610508", doi: "10.1038/ajg.2018.27", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic details and grading verified. Recommendations not listed in the abstract. Correction: PMID 29895986." }
    },
    {
      id: "aclf-global-2026", topic: "cirr",
      title: "Acute-on-chronic liver failure: a global multisociety consensus on definitions",
      org: "EASL, AASLD, APASL, ALEH and SOLDA", region: "International", year: 2026, lastUpdate: "Online October 2026 (J Hepatol January 2027 issue)",
      status: "current", supersededBy: "",
      scope: "A harmonized global framework for the definition, diagnosis, grading and management of ACLF, including organ failure assessment, critical care, liver transplantation and endpoints for future phase II/III trials.",
      grading: "Consensus process (Delphi panel listed among the keywords). Grading of individual statements is not stated in the abstract.",
      recommendations: [],
      recNote: "The abstract describes the framework but does not list the definitions or statements. Not reproduced: unverified on this site.",
      citation: "EASL, AASLD, APASL, ALEH, SOLDA. J Hepatol 2027;86(1):149–175",
      pmid: "42962929", doi: "10.1016/j.jhep.2026.09.005", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "easl-aclf-2023", topic: "cirr",
      title: "EASL Clinical Practice Guidelines on acute-on-chronic liver failure",
      org: "European Association for the Study of the Liver (EASL)", region: "Europe", year: 2023, lastUpdate: "2023 (correction published 2024)",
      status: "current", supersededBy: "",
      scope: "Recognizing ACLF, ICU triage, managing precipitants, organ support, criteria for futility of intensive care, and indications for liver transplantation.",
      grading: "Oxford Centre for Evidence-Based Medicine levels; recommendations categorized as weak or strong.",
      recommendations: [],
      recNote: "The abstract describes the scope but does not list recommendations. Not reproduced: unverified on this site. See also the 2026 global multisociety consensus on ACLF definitions.",
      citation: "EASL. J Hepatol 2023;79(2):461–491",
      pmid: "37364789", doi: "10.1016/j.jhep.2023.04.021", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed. Correction: PMID 38772794." }
    },
    {
      id: "easl-he-2022", topic: "cirr",
      title: "EASL Clinical Practice Guidelines on the management of hepatic encephalopathy",
      org: "European Association for the Study of the Liver (EASL)", region: "Europe", year: 2022, lastUpdate: "2022 (correction published 2023)",
      status: "current", supersededBy: "",
      scope: "Definition, diagnosis, differential diagnosis and treatment of hepatic encephalopathy. Does not cover pathophysiology or every treatment option.",
      grading: "Evidence-based answers to questions in PICO format where possible. Grading system not stated in the abstract.",
      recommendations: [],
      recNote: "The abstract does not list recommendations. Not reproduced: unverified on this site.",
      citation: "EASL. J Hepatol 2022;77(3):807–824",
      pmid: "35724930", doi: "10.1016/j.jhep.2022.06.001", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed. Correction: PMID 37758523." }
    },
    {
      id: "aasld-ascites-2021", topic: "cirr", alsoTopics: ["asc"],
      title: "Diagnosis, evaluation, and management of ascites, spontaneous bacterial peritonitis and hepatorenal syndrome: 2021 Practice Guidance by the AASLD",
      org: "American Association for the Study of Liver Diseases (AASLD)", region: "United States", year: 2021, lastUpdate: "2021 (correction published 2024)",
      status: "current", supersededBy: "",
      scope: "Ascites, spontaneous bacterial peritonitis and hepatorenal syndrome in cirrhosis.",
      grading: "Not stated in the PubMed record (no abstract).",
      recommendations: [],
      recNote: "PubMed has no abstract, so no recommendations are reproduced on this site.",
      citation: "Biggins SW, Angeli P, Garcia-Tsao G, et al. Hepatology 2021;74(2):1014–1048",
      pmid: "33942342", doi: "10.1002/hep.31884", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record verified in PubMed (no abstract). Correction: PMID 39436229." }
    },
    {
      id: "easl-decomp-2018", topic: "cirr", alsoTopics: ["asc"],
      title: "EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis",
      org: "European Association for the Study of the Liver (EASL)", region: "Europe", year: 2018, lastUpdate: "2018 (correction published)",
      status: "partial", supersededBy: "",
      scope: "Management of decompensated cirrhosis (PubMed indexes it under ascites-related topics, acute-on-chronic liver failure and prognosis).",
      grading: "Not stated in the PubMed record (no abstract).",
      recommendations: [],
      recNote: "PubMed has no abstract, so no recommendations are reproduced. Whether a newer EASL update replaces it was not verified; parts are covered by the 2022 HE and 2023 ACLF guidelines.",
      citation: "EASL. J Hepatol 2018;69(2):406–460",
      pmid: "29653741", doi: "10.1016/j.jhep.2018.03.024", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record verified in PubMed (no abstract). Correction: PMID 30172388." }
    },
    {
      id: "aasld-easl-he-2014", topic: "cirr",
      title: "Hepatic encephalopathy in chronic liver disease: 2014 Practice Guideline by the AASLD and the EASL",
      org: "AASLD and EASL", region: "United States and Europe", year: 2014, lastUpdate: "2014",
      status: "partial", supersededBy: "easl-he-2022",
      scope: "Hepatic encephalopathy in chronic liver disease.",
      grading: "Not stated in the PubMed record (no abstract).",
      recommendations: [],
      recNote: "PubMed has no abstract. For Europe it is updated by the 2022 EASL guideline; whether AASLD has published its own update was not verified.",
      citation: "Vilstrup H, Amodio P, Bajaj J, et al. Hepatology 2014;60(2):715–35",
      pmid: "25042402", doi: "10.1002/hep.27210", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record verified in PubMed (no abstract)." }
    },
    {
      id: "ueg-pain-2026", topic: "panc",
      title: "European interdisciplinary guidelines on pain management in acute pancreatitis",
      org: "UEG, EPC, EDS, ESDO, EAGEN, ESPGHAN, ESGAR and ESPCG", region: "Europe", year: 2026, lastUpdate: "June 2026",
      status: "current", supersededBy: "",
      scope: "Pain management in acute pancreatitis from admission to discharge, including epidural analgesia, acupuncture, children and pregnancy.",
      grading: "GRADE where appropriate; statements voted in three Delphi rounds.",
      recommendations: [
        { text: "Acute postoperative pain management guidelines are applicable to acute pain from acute pancreatitis.", strength: "Conclusion (strength not stated in abstract)", quality: "Not stated in abstract" },
        { text: "The numerical rating scale is preferred for pain assessment because of better compliance.", strength: "Conclusion (strength not stated in abstract)", quality: "Not stated in abstract" },
        { text: "Opioids are the cornerstone of severe pain management; potent opioids (e.g. buprenorphine, pentazocine) give better relief than non-opioids and reduce rescue analgesia.", strength: "Conclusion (strength not stated in abstract)", quality: "Not stated in abstract" },
        { text: "Current evidence does not consistently show harm from opioids in acute pancreatitis; with severe pain, safety concerns should not delay timely opioid use.", strength: "Conclusion (strength not stated in abstract)", quality: "Not stated in abstract" }
      ],
      recNote: "Paraphrased from the conclusions in the abstract. Specific statements on epidural analgesia, acupuncture, children and pregnancy are in the full text and not reproduced.",
      citation: "Pandanaboyana S, Knoph CS, Kuhlmann L, et al. United European Gastroenterol J 2026;14(5):e70230",
      pmid: "42299777", doi: "10.1002/ueg2.70230", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract. Strength and evidence grades are in the full text." }
    },
    {
      id: "ilatam-2026", topic: "panc",
      title: "Ibero-Latin American guidelines on acute pancreatitis (iLATAM-AP)",
      org: "AEG, AESPANC, OPGE, SIED and SPG", region: "Ibero-Latin America", year: 2026, lastUpdate: "June 2026",
      status: "current", supersededBy: "",
      scope: "20 recommendations on definitions, diagnosis, etiology, initial management, local complications, splanchnic vein thrombosis, abdominal compartment syndrome, ICU admission, antibiotics, early ERCP, timing of cholecystectomy, choledocholithiasis and pancreatic insufficiency.",
      grading: "GRADE, with expert-panel consensus.",
      recommendations: [],
      recNote: "The abstract lists topics but not the recommendation statements. Not reproduced: unverified on this site.",
      citation: "Cárdenas-Jaén K, Guilabert L, Martínez-Moneo E, et al. United European Gastroenterol J 2026;14(5):e70190",
      pmid: "42216617", doi: "10.1002/ueg2.70190", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "iap-2025", topic: "panc",
      title: "International Association of Pancreatology revised guidelines on acute pancreatitis 2025",
      org: "IAP, endorsed by APA, EPC, Indian Pancreas Club and Japan Pancreas Society", region: "International", year: 2025, lastUpdate: "2025",
      status: "current", supersededBy: "",
      scope: "18 domains and 96 questions: pain, fluids, stabilization, nutrition, conservative and interventional treatment of infected necrosis, complications, discharge, follow-up and preventing recurrence, plus pregnancy, trauma and metabolic causes.",
      grading: "GRADE, with good practice statements where direct evidence was lacking.",
      recommendations: [],
      recNote: "The abstract describes the scope but does not list recommendations. Not reproduced: unverified on this site.",
      citation: "IAP. Pancreatology 2025;25(6):770–814",
      pmid: "40651900", doi: "10.1016/j.pan.2025.04.020", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "acg-panc-2024", topic: "panc",
      title: "American College of Gastroenterology guidelines: management of acute pancreatitis",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2024, lastUpdate: "2024",
      status: "current", supersededBy: "",
      scope: "Early management, biliary pancreatitis (surgery to prevent recurrence; early ERCP if complicated by cholangitis) and nutrition, including the safety of early refeeding.",
      grading: "Not stated in the abstract.",
      recommendations: [],
      recNote: "The abstract summarizes themes but does not list recommendations. Not reproduced: unverified on this site.",
      citation: "Tenner S, Vege SS, Sheth SG, et al. Am J Gastroenterol 2024;119(3):419–437",
      pmid: "38857482", doi: "10.14309/ajg.0000000000002645", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-nec-2020", topic: "panc",
      title: "AGA Clinical Practice Update: management of pancreatic necrosis",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2020, lastUpdate: "2020",
      status: "current", supersededBy: "",
      scope: "Antibiotics, nutrition, indications and timing of drainage or debridement, endoscopic, percutaneous and surgical approaches, and disconnected pancreatic duct.",
      grading: "Expert review with 15 best practice advice statements (not formally graded).",
      recommendations: [
        { text: "Multidisciplinary care; consider transfer to a tertiary center when local expertise is limited.", strength: "Best practice advice 1", quality: "Expert review" },
        { text: "Antibiotics for culture-proven or strongly suspected infection; no routine prophylactic antibiotics for sterile necrosis. Favor broad-spectrum agents that penetrate necrosis; no routine antifungals; CT-guided FNA unnecessary in most cases.", strength: "Best practice advice 2–3", quality: "Expert review" },
        { text: "Start feeding early: immediate oral trial if no nausea, vomiting or severe ileus; otherwise nasogastric/duodenal or nasojejunal tube; parenteral nutrition only if enteral feeding is not feasible.", strength: "Best practice advice 4", quality: "Expert review" },
        { text: "Drainage and/or debridement for infected necrosis, or for sterile necrosis with persistent unwellness or complications.", strength: "Best practice advice 5", quality: "Expert review" },
        { text: "Avoid debridement in the first 2 weeks; optimally delay 4 weeks unless the collection is organized and there is a strong indication.", strength: "Best practice advice 6", quality: "Expert review" },
        { text: "Percutaneous and endoscopic transmural drainage are both appropriate first-line approaches for walled-off necrosis; endoscopic may be preferred because it avoids pancreatocutaneous fistula.", strength: "Best practice advice 7", quality: "Expert review" },
        { text: "Lumen-apposing metal stents appear superior to plastic stents for endoscopic transmural drainage of necrosis.", strength: "Best practice advice 9", quality: "Expert review" },
        { text: "Minimally invasive surgical debridement is preferred to open necrosectomy when possible; open surgery keeps a role when less invasive options are not feasible.", strength: "Best practice advice 11–13", quality: "Expert review" },
        { text: "Disconnected left pancreatic remnant: distal pancreatectomy in reasonable operative candidates; insufficient evidence for long-term transenteric stenting.", strength: "Best practice advice 14", quality: "Expert review" },
        { text: "A step-up approach (percutaneous or endoscopic drainage, then direct endoscopic necrosectomy, then surgery) is reasonable.", strength: "Best practice advice 15", quality: "Expert review" }
      ],
      recNote: "Paraphrased from the 15 best practice advice statements in the abstract; closely related items share a row. Advice 8 (percutaneous drainage early or as an adjunct) and 10 (when to use direct endoscopic necrosectomy) are summarized in the step-up row only.",
      citation: "Baron TH, DiMaio CJ, Wang AY, et al. Gastroenterology 2020;158(1):67–75.e1",
      pmid: "31479658", doi: "10.1053/j.gastro.2019.07.064", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "esge-ercp-2020", topic: "panc",
      title: "ERCP-related adverse events: European Society of Gastrointestinal Endoscopy (ESGE) Guideline",
      org: "European Society of Gastrointestinal Endoscopy (ESGE)", region: "Europe", year: 2020, lastUpdate: "2020",
      status: "current", supersededBy: "",
      scope: "Prevention and treatment of ERCP-related adverse events, including post-ERCP pancreatitis, bleeding and cholangitis. Only the pancreatitis items are shown here.",
      grading: "GRADE: strong or weak recommendation with evidence quality.",
      recommendations: [
        { text: "Routine rectal diclofenac or indomethacin 100 mg immediately before ERCP in all patients without contraindications to NSAIDs.", strength: "Strong", quality: "Moderate" },
        { text: "Prophylactic pancreatic stenting in selected patients at high risk of post-ERCP pancreatitis (inadvertent guidewire insertion or opacification of the pancreatic duct, double-guidewire cannulation).", strength: "Strong", quality: "Moderate" },
        { text: "Against salvage pancreatic stenting in patients with post-ERCP pancreatitis.", strength: "Weak (against)", quality: "Low" }
      ],
      recNote: "The 3 recommendations about post-ERCP pancreatitis, paraphrased from the abstract. The other 6 (sphincterotomy before stenting, antibiotics, coagulation tests, bleeding, cholangitis) are not shown.",
      citation: "Dumonceau JM, Kapral C, Aabakken L, et al. Endoscopy 2020;52(2):127–149",
      pmid: "31863440", doi: "10.1055/a-1075-4080", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "esge-nec-2018", topic: "panc",
      title: "Endoscopic management of acute necrotizing pancreatitis: ESGE evidence-based multidisciplinary guidelines",
      org: "European Society of Gastrointestinal Endoscopy (ESGE)", region: "Europe", year: 2018, lastUpdate: "2018",
      status: "current", supersededBy: "",
      scope: "Imaging, fluid therapy, prevention of infection, and indications, timing and methods of intervention in acute necrotizing pancreatitis.",
      grading: "GRADE: strong or weak recommendation with evidence quality.",
      recommendations: [
        { text: "Contrast-enhanced CT as first-line imaging when indicated, up to week 4; MRI if CT is contraindicated and after week 4 when intervention is considered.", strength: "Weak", quality: "Low" },
        { text: "Against routine percutaneous FNA of (peri)pancreatic collections; FNA only if infection is suspected and clinical or imaging signs are unclear.", strength: "Strong (against); weak (selective FNA)", quality: "Moderate; low" },
        { text: "Initial goal-directed IV fluids with Ringer's lactate (e.g. 5–10 mL/kg/h), tailored and reassessed frequently.", strength: "Strong", quality: "Moderate" },
        { text: "Against antibiotic or probiotic prophylaxis of infectious complications.", strength: "Strong (against)", quality: "High" },
        { text: "Invasive intervention for clinically suspected or proven infected necrosis; delay the first intervention for 4 weeks if tolerated.", strength: "Strong; weak (delay)", quality: "Low" },
        { text: "Endoscopic or percutaneous drainage of (suspected) infected walled-off necrosis as the first intervention, according to location and local expertise.", strength: "Strong", quality: "Moderate" },
        { text: "If transmural drainage does not help, endoscopic necrosectomy or minimally invasive surgery rather than open surgery.", strength: "Weak", quality: "Low" },
        { text: "Long-term transluminal plastic stents in disconnected pancreatic duct syndrome; retrieve lumen-apposing metal stents within 4 weeks.", strength: "Strong", quality: "Low" }
      ],
      recNote: "All 8 numbered recommendations from the abstract, paraphrased. A newer ESGE update on this topic was not found in PubMed.",
      citation: "Arvanitakis M, Dumonceau JM, Albert J, et al. Endoscopy 2018;50(5):524–546",
      pmid: "29631305", doi: "10.1055/a-0588-5365", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "aga-panc-2018", topic: "panc",
      title: "American Gastroenterological Association Institute guideline on initial management of acute pancreatitis",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2018, lastUpdate: "2018",
      status: "partial", supersededBy: "",
      scope: "Initial management of acute pancreatitis.",
      grading: "Not stated in the PubMed record (no abstract).",
      recommendations: [],
      recNote: "PubMed has no abstract, so no recommendations are reproduced. It predates WATERFALL (2022); whether AGA has updated it was not verified.",
      citation: "Crockett SD, Wani S, Gardner TB, et al. Gastroenterology 2018;154(4):1096–1101",
      pmid: "29409760", doi: "10.1053/j.gastro.2018.01.032", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record verified in PubMed (no abstract)." }
    },
    {
      id: "iap-apa-2013", topic: "panc",
      title: "IAP/APA evidence-based guidelines for the management of acute pancreatitis",
      org: "International Association of Pancreatology (IAP) and American Pancreatic Association (APA)", region: "International", year: 2013, lastUpdate: "2013",
      status: "superseded", supersededBy: "iap-2025",
      scope: "38 recommendations in 12 topics, from diagnosis and severity prediction to fluids, ICU care, infection prevention, nutrition, biliary management, necrosis intervention and timing of cholecystectomy.",
      grading: "GRADE: 21 of 38 recommendations (55%) rated strong; plenary voting showed strong agreement for 34 (89%).",
      recommendations: [],
      recNote: "Replaced by the IAP 2025 revised guidelines. The abstract lists topics but not recommendation text.",
      citation: "IAP/APA. Pancreatology 2013;13(4 Suppl 2):e1–15",
      pmid: "24054878", doi: "10.1016/j.pan.2013.07.063", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-cdi-2026", topic: "cdi",
      title: "AGA Clinical Practice Update on management of Clostridioides difficile infection in adults: expert review",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2026, lastUpdate: "2026",
      status: "current", supersededBy: "",
      scope: "Prevention, diagnosis, severity, first-line treatment, recurrence, microbiota-based therapy, fulminant infection, PPIs and antibiotic counseling in adults.",
      grading: "Expert review with 14 best practice advice statements; no formal evidence or strength ratings.",
      recommendations: [
        { text: "Prevent spread with barrier protection and EPA-approved sporicidal disinfection; counsel patients on handwashing and home disinfection.", strength: "Best practice advice 1", quality: "Expert review" },
        { text: "Diagnose on compatible symptoms plus testing; multistep testing preferred. Treat discordant results if clinical suspicion is high.", strength: "Best practice advice 2", quality: "Expert review" },
        { text: "Classify inpatients as nonsevere, severe (WBC >15,000/µL and/or creatinine >1.5× baseline) or fulminant (shock, ileus or megacolon).", strength: "Best practice advice 3", quality: "Expert review" },
        { text: "Fidaxomicin 200 mg twice daily for 10 days favored first line; oral vancomycin 125 mg four times daily for 10 days acceptable. No metronidazole outside fulminant disease.", strength: "Best practice advice 4", quality: "Expert review" },
        { text: "No bile acid binders as monotherapy or with vancomycin or fidaxomicin; no routine test of cure.", strength: "Best practice advice 5–6", quality: "Expert review" },
        { text: "First recurrence within 8 weeks: tapering vancomycin or fidaxomicin, with a recurrence risk assessment and consideration of microbiota restoration.", strength: "Best practice advice 7", quality: "Expert review" },
        { text: "Offer fecal microbiota-based therapy (approved products or conventional FMT) after a second recurrence; consider earlier if high risk or the episode was particularly severe.", strength: "Best practice advice 8", quality: "Expert review" },
        { text: "Low-dose suppressive vancomycin (125 mg daily) may be considered for multiple recurrences when microbiota-based therapy is not an option.", strength: "Best practice advice 9", quality: "Expert review" },
        { text: "Fulminant infection: multidisciplinary team; oral or enteral vancomycin 500 mg every 6 h plus IV metronidazole 500 mg every 8 h, adding rectal vancomycin if ileus. Consider multi-dose FMT by lower endoscopy.", strength: "Best practice advice 10–11", quality: "Expert review" },
        { text: "No prophylactic vancomycin during systemic antibiotics and no probiotics for prevention; continue PPIs only if there is a legitimate indication; avoid unnecessary antibiotics.", strength: "Best practice advice 12–14", quality: "Expert review" }
      ],
      recNote: "Paraphrased from the 14 best practice advice statements in the abstract; closely related items share a row.",
      citation: "Fischer M, Vaughn BP, Peery AF, et al. Clin Gastroenterol Hepatol 2026;24(9):2359–2369",
      pmid: "42383946", doi: "10.1016/j.cgh.2026.05.007", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "aga-cdi-ibd-2026", topic: "cdi", alsoTopics: ["ibd"],
      title: "AGA Clinical Practice Update on management of Clostridioides difficile infection in inflammatory bowel disease: expert review",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2026, lastUpdate: "2026",
      status: "current", supersededBy: "",
      scope: "Diagnosis and treatment of C. difficile in patients with IBD, including how to handle IBD therapy during infection.",
      grading: "Expert review with 12 best practice advice statements; no formal evidence or strength ratings.",
      recommendations: [
        { text: "Exclude C. difficile in IBD with new or worsening diarrhea (especially colonic disease), including after ileostomy or ileal pouch; use a multistep toxin-based assay; retest if diarrhea returns after treatment.", strength: "Best practice advice 1–3", quality: "Expert review" },
        { text: "First episode: fidaxomicin preferred, vancomycin if fidaxomicin is unavailable or cost-prohibitive; no metronidazole.", strength: "Best practice advice 4", quality: "Expert review" },
        { text: "Strongly consider admission for severe colitis or systemic toxicity.", strength: "Best practice advice 5", quality: "Expert review" },
        { text: "No IBD drug class carries a differential C. difficile risk; continue needed immunosuppression during infection, and steroids can be used if necessary.", strength: "Best practice advice 6–7", quality: "Expert review" },
        { text: "If symptoms persist 48–72 h after starting treatment, consider endoscopy to assess IBD activity and exclude cytomegalovirus.", strength: "Best practice advice 8", quality: "Expert review" },
        { text: "Offer microbiome-based therapies after at least 1 recurrence; no probiotics for prevention; oral vancomycin prophylaxis may be considered during systemic antibiotics in patients with prior infection.", strength: "Best practice advice 10–12", quality: "Expert review" }
      ],
      recNote: "Paraphrased from the 12 best practice advice statements in the abstract; advice 9 (loperamide once inflammation and infection are improving) is not shown.",
      citation: "Khanna S, Allegretti JR, Hashash JG, et al. Gastroenterology 2026;171(1):184–192",
      pmid: "42138670", doi: "10.1053/j.gastro.2026.03.008", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "asid-cdi-2025", topic: "cdi",
      title: "Australasian Society of Infectious Diseases updated guidelines for the management of Clostridioides difficile infection in adults and children in Australia and New Zealand",
      org: "Australasian Society of Infectious Diseases (ASID)", region: "Australia and New Zealand", year: 2025, lastUpdate: "March 2025",
      status: "current", supersededBy: "",
      scope: "Management of C. difficile infection in adults and children; updates the 2016 Australasian guidelines.",
      grading: "Not stated in the abstract.",
      recommendations: [
        { text: "Oral vancomycin replaces oral metronidazole for initial infection; fidaxomicin and fecal microbiota transplant have an emerging role.", strength: "Key change (strength not stated in abstract)", quality: "Not stated in abstract" }
      ],
      recNote: "Only the key change stated in the abstract is shown. Full recommendations are in the full text.",
      citation: "Longhitano A, Roder C, Blackmore T, et al. Intern Med J 2025;55(3):503–513",
      pmid: "40035163", doi: "10.1111/imj.16638", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed; only the headline change is reproduced." }
    },
    {
      id: "bsg-fmt-2024", topic: "cdi",
      title: "Faecal microbiota transplant for recurrent or refractory Clostridioides difficile infection and other potential indications: second edition of joint BSG and HIS guidelines",
      org: "British Society of Gastroenterology (BSG) and Healthcare Infection Society (HIS)", region: "United Kingdom", year: 2024, lastUpdate: "June 2024",
      status: "current", supersededBy: "",
      scope: "FMT for C. difficile (timing, encapsulated FMT, donor screening) and other indications, compassionate use and the wider microbiome-therapeutics landscape.",
      grading: "NICE-accredited methodology; recommendations, good practice points and recommendations against certain practices.",
      recommendations: [],
      recNote: "The abstract describes focus areas but not the recommendation text. Not reproduced: unverified on this site. Also published in J Hosp Infect (PMID 38609760).",
      citation: "Mullish BH, Merrick B, Quraishi MN, et al. Gut 2024;73(7):1052–1075",
      pmid: "38609165", doi: "10.1136/gutjnl-2023-331550", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-fmt-2024", topic: "cdi",
      title: "AGA Clinical Practice Guideline on fecal microbiota-based therapies for select gastrointestinal diseases",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2024, lastUpdate: "2024",
      status: "current", supersededBy: "",
      scope: "Conventional FMT and FDA-approved fecal microbiota products in recurrent and severe or fulminant C. difficile, IBD (including pouchitis) and IBS.",
      grading: "GRADE with the Evidence-to-Decision framework; 7 recommendations.",
      recommendations: [
        { text: "Immunocompetent adults with recurrent infection: select use of fecal microbiota-based therapies after standard antibiotics to prevent recurrence.", strength: "Suggests (conditional)", quality: "Not stated in abstract" },
        { text: "Mildly or moderately immunocompromised adults with recurrent infection: select use of conventional FMT.", strength: "Suggests (conditional)", quality: "Not stated in abstract" },
        { text: "Severely immunocompromised adults: against any fecal microbiota-based therapy to prevent recurrence.", strength: "Suggests against", quality: "Not stated in abstract" },
        { text: "Hospitalized adults with severe or fulminant infection not responding to standard antibiotics: select use of conventional FMT.", strength: "Suggests (conditional)", quality: "Not stated in abstract" },
        { text: "Against conventional FMT for IBD or IBS except in clinical trials.", strength: "Suggests against", quality: "Not stated in abstract" }
      ],
      recNote: "Paraphrased from the abstract, which summarizes 7 recommendations in 5 statements.",
      citation: "Peery AF, Kelly CR, Kao D, et al. Gastroenterology 2024;166(3):409–434",
      pmid: "38395525", doi: "10.1053/j.gastro.2024.01.008", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "escmid-cdi-2021", topic: "cdi",
      title: "European Society of Clinical Microbiology and Infectious Diseases: 2021 update on the treatment guidance document for Clostridioides difficile infection in adults",
      org: "European Society of Clinical Microbiology and Infectious Diseases (ESCMID)", region: "Europe", year: 2021, lastUpdate: "2021",
      status: "current", supersededBy: "",
      scope: "Treatment of initial, severe, severe-complicated, refractory, recurrent and multiple recurrent infection, treatment without oral therapy, prognostic factors and prophylaxis.",
      grading: "GRADE (strength of recommendation and quality of evidence).",
      recommendations: [
        { text: "Metronidazole is no longer recommended when fidaxomicin or vancomycin are available.", strength: "Key change (grade in full text)", quality: "Not stated in abstract" },
        { text: "Fidaxomicin is preferred for initial infection and the first recurrence, when available and feasible.", strength: "Key change (grade in full text)", quality: "Not stated in abstract" },
        { text: "FMT or bezlotoxumab with standard antibiotics preferred for a second or further recurrence.", strength: "Key change (grade in full text)", quality: "Not stated in abstract" },
        { text: "Bezlotoxumab with standard antibiotics for the first recurrence when fidaxomicin treated the initial episode; ancillary to vancomycin for high-risk episodes when fidaxomicin is unavailable.", strength: "Key change (grade in full text)", quality: "Not stated in abstract" },
        { text: "Recurrence risk, rather than disease severity, guides the treatment strategy.", strength: "Key change", quality: "Not stated in abstract" }
      ],
      recNote: "The important changes listed in the abstract, paraphrased. Individual GRADE ratings are in the full text.",
      citation: "van Prehn J, Reigadas E, Vogelzang EH, et al. Clin Microbiol Infect 2021;27 Suppl 2:S1–S21",
      pmid: "34678515", doi: "10.1016/j.cmi.2021.09.038", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Checked against the PubMed record and abstract." }
    },
    {
      id: "acg-cdi-2021", topic: "cdi",
      title: "ACG Clinical Guidelines: prevention, diagnosis, and treatment of Clostridioides difficile infections",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2021, lastUpdate: "2021 (correction published 2022)",
      status: "current", supersededBy: "",
      scope: "Prevention, diagnosis and treatment of C. difficile in adults.",
      grading: "GRADE, plus key concept statements by expert consensus where GRADE was not appropriate.",
      recommendations: [],
      recNote: "The abstract does not list recommendations. Not reproduced: unverified on this site.",
      citation: "Kelly CR, Fischer M, Allegretti JR, et al. Am J Gastroenterol 2021;116(6):1124–1147",
      pmid: "34003176", doi: "10.14309/ajg.0000000000001278", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed. Correction: PMID 34658366." }
    },
    {
      id: "idsa-cdi-2021", topic: "cdi",
      title: "IDSA/SHEA 2021 focused update guidelines on management of Clostridioides difficile infection in adults",
      org: "Infectious Diseases Society of America (IDSA) and Society for Healthcare Epidemiology of America (SHEA)", region: "United States", year: 2021, lastUpdate: "2021",
      status: "current", supersededBy: "",
      scope: "Focused update on fidaxomicin and bezlotoxumab for adults; other topics remain covered by the 2017 guideline.",
      grading: "GRADE.",
      recommendations: [],
      recNote: "The abstract does not list the recommendations. Not reproduced: unverified on this site.",
      citation: "Johnson S, Lavergne V, Skinner AM, et al. Clin Infect Dis 2021;73(5):e1029–e1044",
      pmid: "34164674", doi: "10.1093/cid/ciab549", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "idsa-cdi-2017", topic: "cdi",
      title: "Clinical practice guidelines for Clostridium difficile infection in adults and children: 2017 update by IDSA and SHEA",
      org: "Infectious Diseases Society of America (IDSA) and Society for Healthcare Epidemiology of America (SHEA)", region: "United States", year: 2017, lastUpdate: "Published 2018; treatment of adults partly updated in 2021",
      status: "partial", supersededBy: "",
      scope: "Epidemiology, diagnosis, treatment, infection prevention and environmental management in adults and children.",
      grading: "Not stated in the abstract.",
      recommendations: [],
      recNote: "The abstract does not list recommendations. The 2021 focused update revised fidaxomicin and bezlotoxumab use in adults.",
      citation: "McDonald LC, Gerding DN, Johnson S, et al. Clin Infect Dis 2018;66(7):e1–e48",
      pmid: "29462280", doi: "10.1093/cid/cix1085", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-be-surv-2025", topic: "gerd",
      title: "AGA Clinical Practice Guideline on Surveillance of Barrett's Esophagus",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2025, lastUpdate: "2025",
      status: "current", supersededBy: "",
      scope: "Endoscopic surveillance in Barrett's: overall role, columnar-lined esophagus <1 cm, imaging, adjunctive sampling, biomarkers, chemoprevention and antireflux procedures.",
      grading: "GRADE; 8 recommendations. Endorsed by the Canadian Association of Gastroenterology.",
      recommendations: [
        { text: "Surveillance for patients with nondysplastic Barrett's esophagus.", strength: "Conditional, in favor", quality: "See full text" },
        { text: "No endoscopic surveillance for columnar-lined esophagus <1 cm.", strength: "Conditional, against", quality: "See full text" },
        { text: "High-definition white light endoscopy combined with chromoendoscopy rather than white light endoscopy alone.", strength: "Strong", quality: "See full text" },
        { text: "No recommendation on enhanced sampling (e.g., wide-area transepithelial sampling) or biomarkers (p53, TissueCypher) to predict progression.", strength: "No recommendation", quality: "Evidence gap" },
        { text: "Daily PPI therapy to prevent progression, compared with no therapy and compared with antireflux surgery.", strength: "Conditional, in favor", quality: "See full text" }
      ],
      recNote: "Paraphrased from the results section of the abstract, which describes the recommendations without individual evidence ratings. Surveillance intervals are in the full text.",
      citation: "Wani S, Zhou MJ, Sawas T, et al. Gastroenterology 2025;169(6):1184–1231",
      pmid: "41125322", doi: "10.1053/j.gastro.2025.09.012", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "asge-gerd-2025", topic: "gerd",
      title: "American Society for Gastrointestinal Endoscopy guideline on the diagnosis and management of GERD: summary and recommendations",
      org: "American Society for Gastrointestinal Endoscopy (ASGE)", region: "United States", year: 2025, lastUpdate: "February 2025",
      status: "current", supersededBy: "",
      scope: "Indications for endoscopy (including after sleeve gastrectomy or POEM), evaluating the gastroesophageal junction, lifestyle, PPIs and endoscopic antireflux therapy (TIF, radiofrequency, cTIF). Updates the 2014 ASGE guideline.",
      grading: "GRADE.",
      recommendations: [
        { text: "Upper endoscopy for GERD with alarm symptoms, multiple risk factors for Barrett's, or a history of sleeve gastrectomy.", strength: "Suggests", quality: "See full text" },
        { text: "Careful endoscopic evaluation, reporting and photo-documentation of objective GERD findings and gastroesophageal junction integrity.", strength: "Recommends", quality: "See full text" },
        { text: "Lifestyle modifications for GERD symptoms.", strength: "Recommends", quality: "See full text" },
        { text: "Confirmed GERD with predominant heartburn: PPIs at the lowest dose for the shortest duration, while discussing long-term management options.", strength: "Recommends", quality: "See full text" },
        { text: "Confirmed GERD with hiatal hernia ≤2 cm and Hill grade I–II meeting specific criteria: evaluation for TIF as an alternative to chronic medical management.", strength: "Suggests", quality: "See full text" },
        { text: "Persistent GERD with hernia >2 cm and Hill grade III–IV: cTIF or surgery based on multidisciplinary review.", strength: "Suggests", quality: "See full text" }
      ],
      recNote: "Paraphrased from the abstract, which states recommend/suggest wording but not evidence ratings.",
      citation: "Desai M, Ruan W, et al. Gastrointest Endosc 2025;101(2):267–284",
      pmid: "39692638", doi: "10.1016/j.gie.2024.10.008", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "italian-gerd-2025", topic: "gerd",
      title: "Italian guidelines for the diagnosis and management of gastro-esophageal reflux disease: joint consensus from SIGE, SINGEM, AIGO, SIED and SIMG",
      org: "Five Italian societies (SIGE, SINGEM, AIGO, SIED, SIMG)", region: "Italy", year: 2025, lastUpdate: "August 2025",
      status: "current", supersededBy: "",
      scope: "Diagnosis (symptom-based strategy, endoscopy, reflux monitoring) and treatment (PPIs, add-on agents, P-CABs, surgery, endoscopic procedures) of GERD.",
      grading: "Delphi consensus on 27 statements with GRADE; consensus ≥80% agreement.",
      recommendations: [
        { text: "Endoscopy for alarm features or no response to PPIs.", strength: "Consensus statement", quality: "GRADE (see full text)" },
        { text: "pH-metry or impedance-pH for refractory symptoms, extraesophageal symptoms, before antireflux procedures, belching disorders, and to diagnose functional heartburn and reflux hypersensitivity.", strength: "Consensus statement", quality: "GRADE (see full text)" },
        { text: "Standard PPI course of 4–8 weeks for heartburn and regurgitation without alarm symptoms; 8 weeks for erosive esophagitis.", strength: "Strongly supported", quality: "GRADE (see full text)" },
        { text: "Twice-daily PPI only with concomitant Barrett's, laryngopharyngeal reflux, or no or incomplete response to once daily.", strength: "Consensus statement", quality: "GRADE (see full text)" },
        { text: "Bedtime H2RA add-on for persistent nocturnal symptoms; prokinetics for coexisting delayed gastric emptying.", strength: "Suggested", quality: "GRADE (see full text)" },
        { text: "P-CABs, antacids, alginates, neuromodulators and antireflux surgery for refractory GERD.", strength: "Voted in favor", quality: "GRADE (see full text)" },
        { text: "Against antireflux surgery for PPI-unresponsive extraesophageal symptoms, and against MUSE, Stretta and anti-reflux mucosectomy outside trials.", strength: "Voted against", quality: "GRADE (see full text)" }
      ],
      recNote: "Paraphrased from the abstract; individual GRADE ratings are in the full text.",
      citation: "Savarino EV, Barberio B, Scarpignato C, et al. Dig Liver Dis 2025;57(8):1550–1577",
      pmid: "40450492", doi: "10.1016/j.dld.2025.04.020", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "seoul-gerd-2025", topic: "gerd",
      title: "2025 Focused Update of the Seoul Consensus on Gastroesophageal Reflux Disease: evidence-based recommendations on acid suppressive therapy",
      org: "Seoul Consensus group", region: "South Korea", year: 2025, lastUpdate: "2025",
      status: "current", supersededBy: "",
      scope: "Definition and classification of GERD (aligned with Lyon 2.0) and acid-suppressive therapy, including P-CABs, by phenotype (NERD, mild and severe erosive esophagitis) and long-term dose optimization.",
      grading: "PICO-based questions informed by systematic reviews and meta-analyses; 6 key statements.",
      recommendations: [],
      recNote: "The abstract names the topics of the 6 statements but not their text. Not reproduced: unverified on this site.",
      citation: "Huh CW, Chang JW, Son NH, et al. J Neurogastroenterol Motil 2026;32(1):7–18",
      pmid: "41017123", doi: "10.5056/jnm25128", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed; statement text not in the abstract." }
    },
    {
      id: "aga-pcab-2024", topic: "gerd", alsoTopics: ["hp", "pud"],
      title: "AGA Clinical Practice Update on Integrating Potassium-Competitive Acid Blockers Into Clinical Practice: Expert Review",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2024, lastUpdate: "2024",
      status: "current", supersededBy: "",
      scope: "Use of P-CABs (vonoprazan) in GERD, erosive esophagitis, H. pylori eradication and peptic ulcer disease.",
      grading: "Expert review; 9 best practice advice statements without formal evidence or strength ratings.",
      recommendations: [
        { text: "Generally do not use P-CABs as initial therapy where clinical superiority has not been shown (cost, access, fewer long-term safety data); even modest superiority over double-dose PPIs may not be cost-effective first line.", strength: "Best practice advice 1–2", quality: "Expert review" },
        { text: "Not first line for uninvestigated heartburn or NERD; may use in documented acid-related reflux failing twice-daily PPI. Insufficient evidence for first-line on-demand use.", strength: "Best practice advice 3–4", quality: "Expert review" },
        { text: "Not first line for LA grade A/B esophagitis; may use for healing and maintenance in LA grade C/D esophagitis.", strength: "Best practice advice 5–6", quality: "Expert review" },
        { text: "Use P-CABs in place of PPIs in H. pylori eradication regimens for most patients.", strength: "Best practice advice 7", quality: "Expert review" },
        { text: "Not first line for treating or preventing peptic ulcer disease; insufficient evidence for bleeding ulcers with high-risk stigmata.", strength: "Best practice advice 8–9", quality: "Expert review" }
      ],
      recNote: "Paraphrased from the 9 best practice advice statements in the abstract; related items share a row.",
      citation: "Patel A, Laine L, Moayyedi P, et al. Gastroenterology 2024;167(6):1228–1238",
      pmid: "39269391", doi: "10.1053/j.gastro.2024.06.038", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-eet-be-2024", topic: "gerd",
      title: "AGA Clinical Practice Guideline on Endoscopic Eradication Therapy of Barrett's Esophagus and Related Neoplasia",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2024, lastUpdate: "2024",
      status: "current", supersededBy: "",
      scope: "Endoscopic eradication therapy for Barrett's with high-grade, low-grade or no dysplasia; stepwise vs focal EMR; ESD vs EMR.",
      grading: "GRADE; 5 recommendations.",
      recommendations: [
        { text: "Endoscopic eradication therapy for Barrett's with high-grade dysplasia.", strength: "Strong", quality: "See full text" },
        { text: "Endoscopic eradication therapy for low-grade dysplasia; patients who value potential harms more than uncertain benefits could reasonably choose surveillance.", strength: "Conditional, in favor", quality: "See full text" },
        { text: "No endoscopic eradication therapy for Barrett's without dysplasia.", strength: "Conditional, against", quality: "See full text" },
        { text: "Visible lesions: focal EMR plus ablation rather than stepwise EMR.", strength: "Conditional", quality: "See full text" },
        { text: "Resection of visible neoplastic lesions: EMR or ESD based on lesion characteristics.", strength: "Suggestion", quality: "See full text" }
      ],
      recNote: "Paraphrased from the results section of the abstract.",
      citation: "Rubenstein JH, Sawas T, Wani S, et al. Gastroenterology 2024;166(6):1020–1055",
      pmid: "38763697", doi: "10.1053/j.gastro.2024.03.019", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "esge-be-2023", topic: "gerd",
      title: "Diagnosis and management of Barrett esophagus: European Society of Gastrointestinal Endoscopy (ESGE) Guideline",
      org: "European Society of Gastrointestinal Endoscopy (ESGE)", region: "Europe", year: 2023, lastUpdate: "December 2023",
      status: "current", supersededBy: "",
      scope: "Surveillance standards and intervals, stopping surveillance, endoscopic eradication of dysplasia, endoscopic resection of early cancer, and follow-up after eradication.",
      grading: "GRADE; 11 main recommendations (MR1–MR11).",
      recommendations: [
        { text: "Surveillance standards: ≥1 minute inspection per cm, photo-documentation, Prague and Paris classifications, biopsies of visible abnormalities then four-quadrant biopsies every 2 cm.", strength: "Strong", quality: "Weak" },
        { text: "Surveillance every 5 years for 1–<3 cm and every 3 years for 3–<10 cm; refer ≥10 cm to an expert center. No routine biopsies or surveillance for irregular Z-line or <1 cm.", strength: "Weak", quality: "Low" },
        { text: "Consider stopping surveillance at age 75 at the last endoscopy and/or life expectancy <5 years.", strength: "Weak", quality: "Very low" },
        { text: "Offer ablation for low-grade dysplasia found on at least two endoscopies, both confirmed by a second experienced pathologist.", strength: "Strong", quality: "High" },
        { text: "Ablation for confirmed high-grade dysplasia without visible lesions.", strength: "Strong", quality: "High" },
        { text: "After resection of visible dysplasia or cancer, ablate all remaining Barrett's epithelium.", strength: "Strong", quality: "Moderate" },
        { text: "Endoscopic resection is curative for T1a cancer with well/moderate differentiation and no lymphovascular invasion; low-risk T1b (≤500 µm) may be resected in expert centers.", strength: "Strong (T1a); weak (T1b)", quality: "High (T1a); low (T1b)" },
        { text: "After successful eradication: first follow-up in an expert center; surveillance at 1, 2, 3, 4, 5, 7 and 10 years for baseline HGD/cancer, and at 1, 3 and 5 years for baseline LGD.", strength: "Strong", quality: "Very low to low" }
      ],
      recNote: "Paraphrased from MR1–MR11 in the abstract; MR9–MR10 are condensed.",
      citation: "Weusten BLAM, Bisschops R, Dinis-Ribeiro M, et al. Endoscopy 2023;55(12):1124–1146",
      pmid: "37813356", doi: "10.1055/a-2176-2440", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-eer-2023", topic: "gerd",
      title: "AGA Clinical Practice Update on the Diagnosis and Management of Extraesophageal Gastroesophageal Reflux Disease: Expert Review",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2023, lastUpdate: "2023",
      status: "current", supersededBy: "",
      scope: "Suspected extraesophageal reflux: laryngitis, chronic cough, asthma and dental erosions.",
      grading: "Expert review; 10 best practice advice statements without formal ratings.",
      recommendations: [
        { text: "Ask GERD patients about laryngitis, chronic cough, asthma and dental erosions; use a multidisciplinary approach.", strength: "Best practice advice 1–2", quality: "Expert review" },
        { text: "No single test proves reflux causes extraesophageal symptoms; judge from symptoms, treatment response, endoscopy and reflux testing.", strength: "Best practice advice 3", quality: "Expert review" },
        { text: "Consider reflux testing before PPIs when extraesophageal symptoms occur without typical GERD symptoms; a single-dose PPI trial is reasonable with typical symptoms.", strength: "Best practice advice 4", quality: "Expert review" },
        { text: "Symptom improvement on PPI does not confirm GERD. After one failed trial of up to 12 weeks, test objectively rather than try other PPIs.", strength: "Best practice advice 5–6", quality: "Expert review" },
        { text: "Alternatives to acid suppression (lifestyle, alginates, external upper esophageal sphincter compression, CBT, neuromodulators) may have a role.", strength: "Best practice advice 9", quality: "Expert review" },
        { text: "Lack of response to PPI predicts lack of response to antireflux surgery; use shared decision-making before referral.", strength: "Best practice advice 10", quality: "Expert review" }
      ],
      recNote: "Paraphrased from the 10 best practice advice statements in the abstract; advice 7–8 (choice of test, testing on therapy) are not shown.",
      citation: "Chen JW, Vela MF, Peterson KA, et al. Clin Gastroenterol Hepatol 2023;21(6):1414–1421.e3",
      pmid: "37061897", doi: "10.1016/j.cgh.2023.01.040", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-gerd-2022", topic: "gerd",
      title: "AGA Clinical Practice Update on the Personalized Approach to the Evaluation and Management of GERD: Expert Review",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2022, lastUpdate: "2022",
      status: "current", supersededBy: "",
      scope: "Personalized diagnosis and treatment of GERD symptoms: PPI trial, reflux testing, endoscopy, adjunctive therapy, behavioral therapy and antireflux procedures.",
      grading: "Expert review; 14 best practice advice statements without formal ratings.",
      recommendations: [
        { text: "Shared care plan, standardized education, and emphasis on PPI safety.", strength: "Best practice advice 1–3", quality: "Expert review" },
        { text: "Without alarm symptoms: 4–8 week single-dose PPI trial; escalate to twice daily or a more effective agent if inadequate; taper to the lowest effective dose if response.", strength: "Best practice advice 4", quality: "Expert review" },
        { text: "If PPI is continued in unproven GERD, reassess within 12 months and offer endoscopy with prolonged wireless reflux monitoring off PPI.", strength: "Best practice advice 5", quality: "Expert review" },
        { text: "No response or alarm symptoms: endoscopy; without LA B+ esophagitis or long-segment Barrett's, prolonged wireless pH monitoring off medication (96-hour preferred).", strength: "Best practice advice 6", quality: "Expert review" },
        { text: "Grade esophagitis by Los Angeles classification; assess hiatus (Hill grade), hernia length and Barrett's (Prague).", strength: "Best practice advice 7", quality: "Expert review" },
        { text: "Isolated extraesophageal symptoms: upfront reflux testing off medication rather than an empiric PPI trial.", strength: "Best practice advice 8", quality: "Expert review" },
        { text: "Personalize adjuncts (alginates, bedtime H2RA, baclofen, prokinetics); neuromodulation or behavioral therapy for functional heartburn or hypersensitivity.", strength: "Best practice advice 10–11", quality: "Expert review" },
        { text: "Proven GERD: laparoscopic fundoplication and magnetic sphincter augmentation are effective; TIF in carefully selected patients; Roux-en-Y bypass in obesity. Candidacy requires proven GERD, excluded achalasia and assessed peristalsis.", strength: "Best practice advice 12–14", quality: "Expert review" }
      ],
      recNote: "Paraphrased from the 14 best practice advice statements in the abstract; advice 9 (pH-impedance on PPI in proven GERD) is not shown. A correction was published (PMID 35820983).",
      citation: "Yadlapati R, Gyawali CP, Pandolfino JE, et al. Clin Gastroenterol Hepatol 2022;20(5):984–994.e1",
      pmid: "35123084", doi: "10.1016/j.cgh.2022.01.025", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-ppi-2022", topic: "gerd",
      title: "AGA Clinical Practice Update on De-Prescribing of Proton Pump Inhibitors: Expert Review",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2022, lastUpdate: "2022",
      status: "current", supersededBy: "",
      scope: "De-prescribing PPIs in ambulatory patients: documenting indications, choosing candidates and how to stop.",
      grading: "Expert review; 10 best practice advice statements without formal ratings.",
      recommendations: [
        { text: "Regularly review and document the indication for every PPI (primary care responsibility); trial de-prescribing when there is no definitive indication.", strength: "Best practice advice 1–2", quality: "Expert review" },
        { text: "Most patients on twice-daily PPI with a chronic indication should be considered for step-down to once daily.", strength: "Best practice advice 3", quality: "Expert review" },
        { text: "Generally do not stop PPIs in complicated GERD (severe erosive esophagitis, ulcer, peptic stricture), Barrett's, eosinophilic esophagitis or idiopathic pulmonary fibrosis.", strength: "Best practice advice 4–5", quality: "Expert review" },
        { text: "Assess upper GI bleeding risk first; do not de-prescribe in patients at high risk.", strength: "Best practice advice 6–7", quality: "Expert review" },
        { text: "Warn about transient rebound symptoms; tapering or abrupt discontinuation are both acceptable.", strength: "Best practice advice 8–9", quality: "Expert review" },
        { text: "Base the decision only on lack of indication, not on concern about PPI-associated adverse events.", strength: "Best practice advice 10", quality: "Expert review" }
      ],
      recNote: "Paraphrased from the 10 best practice advice statements in the abstract; related items share a row.",
      citation: "Targownik LE, Fisher DA, Saini SD, et al. Gastroenterology 2022;162(4):1334–1342",
      pmid: "35183361", doi: "10.1053/j.gastro.2021.12.247", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "aga-be-tech-2022", topic: "gerd",
      title: "AGA Clinical Practice Update on New Technology and Innovation for Surveillance and Screening in Barrett's Esophagus: Expert Review",
      org: "American Gastroenterological Association (AGA)", region: "United States", year: 2022, lastUpdate: "2022",
      status: "current", supersededBy: "",
      scope: "Screening criteria, nonendoscopic devices, imaging, sampling, risk stratification, pathology review, referral and PPI therapy in Barrett's.",
      grading: "Expert review; 15 best practice advice statements without formal ratings.",
      recommendations: [
        { text: "Screening endoscopy may be considered with ≥3 risk factors: male, non-Hispanic white, age >50, smoking, chronic GERD, obesity, or family history of Barrett's or esophageal adenocarcinoma.", strength: "Best practice advice 1", quality: "Expert review" },
        { text: "Nonendoscopic cell-collection devices may be considered to screen for Barrett's.", strength: "Best practice advice 2", quality: "Expert review" },
        { text: "Use high-definition white light and virtual chromoendoscopy with adequate inspection time; document extent by Prague classification; Seattle biopsy protocol.", strength: "Best practice advice 3–4, 6", quality: "Expert review" },
        { text: "Wide-area transepithelial sampling and a tissue systems pathology assay may be used as adjuncts.", strength: "Best practice advice 7, 9", quality: "Expert review" },
        { text: "Confirm neoplasia by expert pathology review and refer to endoscopists with expertise in imaging, resection and ablation.", strength: "Best practice advice 11–12", quality: "Expert review" },
        { text: "All patients with Barrett's should take at least daily PPI; nondysplastic Barrett's should have surveillance in 3 to 5 years.", strength: "Best practice advice 13–14", quality: "Expert review" }
      ],
      recNote: "Paraphrased from the 15 best practice advice statements in the abstract; advice 5, 8, 10 and 15 are not shown. Surveillance in nondysplastic Barrett's is now also addressed by the 2025 AGA guideline.",
      citation: "Muthusamy VR, Wani S, Gyawali CP, et al. Clin Gastroenterol Hepatol 2022;20(12):2696–2706.e1",
      pmid: "35788412", doi: "10.1016/j.cgh.2022.06.003", lastVerified: "2026-12-17",
      verification: { status: "verified", note: "Bibliographic record and abstract verified in PubMed." }
    },
    {
      id: "acg-be-2022", topic: "gerd",
      title: "Diagnosis and Management of Barrett's Esophagus: An Updated ACG Guideline",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2022, lastUpdate: "April 2022",
      status: "current", supersededBy: "",
      scope: "Definition and diagnosis, screening, surveillance, and medical and endoscopic treatment of Barrett's and early neoplasia.",
      grading: "GRADE.",
      recommendations: [
        { text: "Endoscopic eradication therapy for Barrett's with high-grade dysplasia and with low-grade dysplasia.", strength: "Recommendation", quality: "See full text" },
        { text: "Structured surveillance intervals after successful ablation based on the baseline degree of dysplasia.", strength: "Proposal", quality: "See full text" }
      ],
      recNote: "Only the recommendations stated in the abstract are shown. The abstract also notes nonendoscopic screening methods are now acceptable, short-segment surveillance intervals are liberalized, and no recommendation is made on chemoprevention or biomarkers.",
      citation: "Shaheen NJ, Falk GW, Iyer PG, et al. Am J Gastroenterol 2022;117(4):559–587",
      pmid: "35354777", doi: "10.14309/ajg.0000000000001680", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed; most recommendation text is in the full text only." }
    },
    {
      id: "acg-gerd-2022", topic: "gerd",
      title: "ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease",
      org: "American College of Gastroenterology (ACG)", region: "United States", year: 2022, lastUpdate: "January 2022",
      status: "current", supersededBy: "",
      scope: "Evaluation and pharmacologic, lifestyle, surgical and endoscopic management of GERD.",
      grading: "GRADE, plus ungraded key concepts.",
      recommendations: [],
      recNote: "The abstract does not list recommendations. Not reproduced: unverified on this site.",
      citation: "Katz PO, Dunbar KB, Schnoll-Sussman FH, et al. Am J Gastroenterol 2022;117(1):27–56",
      pmid: "34807007", doi: "10.14309/ajg.0000000000001538", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract." }
    },
    {
      id: "bsg-be-2014", topic: "gerd",
      title: "British Society of Gastroenterology guidelines on the diagnosis and management of Barrett's oesophagus",
      org: "British Society of Gastroenterology (BSG)", region: "United Kingdom", year: 2014, lastUpdate: "January 2014",
      status: "partial", supersededBy: "",
      scope: "Definition, screening and diagnosis, surveillance, dysplasia grading, management of dysplasia and early cancer, training.",
      grading: "AGREE II; SIGN checklist; >80% author agreement.",
      recommendations: [
        { text: "Endoscopic therapy for high-grade dysplasia and early cancer, performed in high-volume centers.", strength: "Advocated", quality: "See full text" }
      ],
      recNote: "Only the position stated in the abstract is shown. The abstract also introduces risk stratification and minimum reporting datasets. Older than the European (ESGE 2023) guidance; check for a UK update.",
      citation: "Fitzgerald RC, di Pietro M, Ragunath K, et al. Gut 2014;63(1):7–42",
      pmid: "24165758", doi: "10.1136/gutjnl-2013-305372", lastVerified: "2026-12-17",
      verification: { status: "partial", note: "Bibliographic record and abstract verified in PubMed; whether a newer BSG edition exists was not checked in PubMed." }
    },
    {"id": "aga-ida-cpu-2024", "topic": "ida", "title": "AGA Clinical Practice Update on Management of Iron Deficiency Anemia: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2024, "lastUpdate": "August 2024", "status": "current", "supersededBy": "", "scope": "Oral and IV iron, and IDA in bariatric surgery, IBD, portal hypertensive gastropathy, GAVE, celiac disease and small-bowel angioectasias.", "grading": "Expert review; 15 best practice advice statements without formal ratings.", "recommendations": [{"text": "No oral formulation is better than another; ferrous sulfate preferred as least expensive. Give at most once daily; every other day may be better tolerated. Add vitamin C.", "strength": "Best practice advice 1–3", "quality": "Expert review"}, {"text": "IV iron if oral iron is not tolerated, ferritin does not improve, or absorption is unlikely; prefer formulations needing 1–2 infusions. Most reactions are infusion reactions, not anaphylaxis.", "strength": "Best practice advice 4–6", "quality": "Expert review"}, {"text": "IV iron after bariatric procedures that disrupt duodenal absorption, and in IBD with active inflammation.", "strength": "Best practice advice 7–9", "quality": "Expert review"}, {"text": "Portal hypertensive gastropathy: oral iron first; consider nonselective beta-blockers. GAVE: band ligation or thermal therapy if iron is not enough. Celiac: gluten-free diet adherence.", "strength": "Best practice advice 10–13", "quality": "Expert review"}, {"text": "Small-bowel angioectasias: enteroscopy with a distal attachment, ablation or clips, plus iron. Medical therapy only for refractory cases.", "strength": "Best practice advice 14–15", "quality": "Expert review"}], "recNote": "Paraphrased from the 15 best practice advice statements in the abstract; related items share a row.", "citation": "DeLoughery TG, Jackson CS, Ko CW, et al. Clin Gastroenterol Hepatol 2024;22(8):1575–1583", "pmid": "38864796", "doi": "10.1016/j.cgh.2024.03.046", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "esge-sb-2022", "topic": "ida", "alsoTopics": ["sbt"], "title": "Small-bowel capsule endoscopy and device-assisted enteroscopy for diagnosis and treatment of small-bowel disorders: European Society of Gastrointestinal Endoscopy (ESGE) Guideline - Update 2022", "org": "European Society of Gastrointestinal Endoscopy (ESGE)", "region": "Europe", "year": 2023, "lastUpdate": "January 2023", "status": "current", "supersededBy": "", "scope": "Small-bowel capsule endoscopy and device-assisted enteroscopy for bleeding, iron deficiency anemia, Crohn’s disease, retained foreign bodies and ERCP in altered anatomy.", "grading": "GRADE; main recommendations MR1–MR11.", "recommendations": [{"text": "Capsule endoscopy first line for suspected small-bowel bleeding.", "strength": "Strong", "quality": "Moderate"}, {"text": "After overt suspected small-bowel bleeding, capsule as soon as possible, ideally within 48 hours.", "strength": "Strong", "quality": "High"}, {"text": "No routine second-look endoscopy before capsule.", "strength": "Strong", "quality": "Low"}, {"text": "Conservative management after a high-quality negative capsule.", "strength": "Strong", "quality": "Moderate"}, {"text": "Device-assisted enteroscopy to confirm and treat capsule findings.", "strength": "Strong", "quality": "High"}, {"text": "Capsule first line in iron deficiency anemia when small-bowel evaluation is indicated.", "strength": "Strong", "quality": "High"}], "recNote": "MR1–MR6 paraphrased from the abstract; MR7–MR11 (Crohn’s disease, foreign bodies, altered-anatomy ERCP) are not shown.", "citation": "Pennazio M, Rondonotti E, Despott EJ, et al. Endoscopy 2023;55(1):58–95", "pmid": "36423618", "doi": "10.1055/a-1973-3796", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "bsg-ida-2021", "topic": "ida", "title": "British Society of Gastroenterology guidelines for the management of iron deficiency anaemia in adults", "org": "British Society of Gastroenterology (BSG)", "region": "United Kingdom", "year": 2021, "lastUpdate": "November 2021", "status": "current", "supersededBy": "", "scope": "Diagnosis, investigation and iron replacement for iron deficiency anaemia in adults.", "grading": "Not stated in the abstract.", "recommendations": [{"text": "Combine iron replacement with investigation for the cause; unexplained IDA in at-risk individuals warrants fast-track referral.", "strength": "Stated in abstract", "quality": "See full text"}, {"text": "Bidirectional endoscopy is the standard approach; capsule endoscopy for recurrent or refractory IDA.", "strength": "Stated in abstract", "quality": "See full text"}], "recNote": "Positions summarized in the abstract only; graded recommendations are in the full text.", "citation": "Snook J, Bhala N, Beales ILP, et al. Gut 2021;70(11):2030–2051", "pmid": "34497146", "doi": "10.1136/gutjnl-2021-325210", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; the abstract summarizes positions but not the individual graded recommendations."}},
    {"id": "acg-sbb-2015", "topic": "ida", "alsoTopics": ["sbt"], "title": "ACG Clinical Guideline: Diagnosis and Management of Small Bowel Bleeding", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2015, "lastUpdate": "September 2015", "status": "partial", "supersededBy": "", "scope": "Diagnosis and management of small-bowel bleeding.", "grading": "Not stated in the abstract.", "recommendations": [{"text": "Use \"small bowel bleeding\" for bleeding after normal upper and lower endoscopy; reserve \"obscure\" for no source anywhere.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Capsule endoscopy first line for the small bowel, before deep enteroscopy if no contraindication.", "strength": "Recommendation", "quality": "See full text"}, {"text": "CT enterography if obstruction is suspected or after negative capsule; emergent angiography for unstable acute overt bleeding.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract. Published in 2015; check for a newer ACG edition.", "citation": "Gerson LB, Fidler JL, Cave DR, et al. Am J Gastroenterol 2015;110(9):1265–87; quiz 1288", "pmid": "26303132", "doi": "10.1038/ajg.2015.246", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-ida-2020", "topic": "ida", "title": "AGA Clinical Practice Guidelines on the Gastrointestinal Evaluation of Iron Deficiency Anemia", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2020, "lastUpdate": "September 2020", "status": "current", "supersededBy": "", "scope": "Gastrointestinal evaluation of iron deficiency anemia.", "grading": "GRADE (per title series).", "recommendations": [], "recNote": "No abstract is available in PubMed. Recommendations not reproduced: unverified on this site.", "citation": "Ko CW, Siddique SM, Patel A, et al. Gastroenterology 2020;159(3):1085–1094", "pmid": "32810434", "doi": "10.1053/j.gastro.2020.06.046", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record verified in PubMed; no abstract available."}},
    {"id": "acg-eoe-2025", "topic": "dys", "title": "ACG Clinical Guideline: Diagnosis and Management of Eosinophilic Esophagitis", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2025, "lastUpdate": "January 2025", "status": "current", "supersededBy": "", "scope": "Diagnosis, treatment, monitoring and pediatric considerations in EoE.", "grading": "GRADE.", "recommendations": [{"text": "PPIs, topical steroids, empiric diet elimination, a biologic and esophageal dilation are all recommended treatments; feeding therapy is adjunctive in children with feeding dysfunction.", "strength": "Recommended (summary)", "quality": "See full text"}, {"text": "Monitor with clinical, endoscopic and histologic assessment; consider both inflammatory and fibrostenotic disease.", "strength": "Recommended (summary)", "quality": "See full text"}], "recNote": "Summary statements from the abstract; individual recommendations and ratings are in the full text.", "citation": "Dellon ES, Muir AB, Katzka DA, et al. Am J Gastroenterol 2025;120(1):31–59", "pmid": "39745304", "doi": "10.14309/ajg.0000000000003194", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "bsg-eoe-2022", "topic": "dys", "title": "British Society of Gastroenterology (BSG) and British Society of Paediatric Gastroenterology, Hepatology and Nutrition (BSPGHAN) joint consensus guidelines on the diagnosis and management of eosinophilic oesophagitis in children and adults", "org": "British Society of Gastroenterology (BSG) and BSPGHAN", "region": "United Kingdom", "year": 2022, "lastUpdate": "August 2022", "status": "current", "supersededBy": "", "scope": "Presentation, diagnosis, investigation, management and complications of EoE in children and adults.", "grading": "GRADE; 57 statements with ≥80% agreement.", "recommendations": [], "recNote": "The abstract describes 57 statements but not their text. Not reproduced: unverified on this site.", "citation": "Dhar A, Haboubi HN, Attwood SE, et al. Gut 2022;71(8):1459–1487", "pmid": "35606089", "doi": "10.1136/gutjnl-2022-327326", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-eoe-2020", "topic": "dys", "title": "AGA Institute and the Joint Task Force on Allergy-Immunology Practice Parameters Clinical Guidelines for the Management of Eosinophilic Esophagitis", "org": "AGA Institute and Joint Task Force on Allergy-Immunology Practice Parameters", "region": "United States", "year": 2020, "lastUpdate": "May 2020", "status": "current", "supersededBy": "", "scope": "Management of EoE.", "grading": "Not stated in the abstract.", "recommendations": [], "recNote": "No abstract is available in PubMed. Recommendations not reproduced: unverified on this site.", "citation": "Hirano I, Chan ES, Rank MA, et al. Gastroenterology 2020;158(6):1776–1786", "pmid": "32359562", "doi": "10.1053/j.gastro.2020.02.038", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record verified in PubMed; no abstract available."}},
    {"id": "aga-poem-2024", "topic": "achal", "title": "AGA Clinical Practice Update on Advances in Per-Oral Endoscopic Myotomy (POEM) and Remaining Questions-What We Have Learned in the Past Decade: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2024, "lastUpdate": "December 2024", "status": "current", "supersededBy": "", "scope": "Workup before POEM, choice of therapy by subtype, spastic disorders, technique and aftercare.", "grading": "Expert review; best practice advice without formal ratings.", "recommendations": [{"text": "Workup: history, endoscopy, timed barium esophagram and high-resolution manometry; FLIP as an adjunct when equivocal.", "strength": "Best practice advice 1", "quality": "Expert review"}, {"text": "POEM, laparoscopic Heller myotomy and pneumatic dilation are effective for type I and II; choose by shared decision making. POEM preferred for type III.", "strength": "Best practice advice 2", "quality": "Expert review"}, {"text": "Outflow obstruction alone or non-achalasia spastic disorders: POEM only case by case after less invasive options.", "strength": "Best practice advice 3", "quality": "Expert review"}, {"text": "Single-dose antibiotic prophylaxis may suffice; anterior or posterior tunnel are comparable; same-day discharge in selected patients.", "strength": "Best practice advice 4–5, 8", "quality": "Expert review"}], "recNote": "Paraphrased from best practice advice 1–8 in the abstract; advice 6–7 (myotomy length, routine post-POEM imaging) are not shown.", "citation": "Yang D, Bechara R, Dunst CM, et al. Gastroenterology 2024;167(7):1483–1490", "pmid": "39425737", "doi": "10.1053/j.gastro.2024.08.038", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "sages-poem-2024", "topic": "achal", "title": "2024 Update to SAGES guidelines for the use of peroral endoscopic myotomy (POEM) in the treatment of achalasia", "org": "Society of American Gastrointestinal and Endoscopic Surgeons (SAGES)", "region": "United States", "year": 2025, "lastUpdate": "July 2025", "status": "current", "supersededBy": "", "scope": "Use of POEM in adults with achalasia; updates the 2021 SAGES guideline.", "grading": "GRADE; 3 recommendations.", "recommendations": [{"text": "POEM over pneumatic dilation.", "strength": "Conditional", "quality": "See full text"}, {"text": "Either POEM with appropriate PPI use or Heller myotomy with fundoplication for achalasia.", "strength": "Conditional", "quality": "See full text"}, {"text": "POEM favored over Heller myotomy with fundoplication for type III achalasia.", "strength": "Conditional", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Calabrese EC, Kindel T, Slater BJ, et al. Surg Endosc 2025;39(7):4027–4037", "pmid": "40399617", "doi": "10.1007/s00464-025-11789-z", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "ueg-achal-2020", "topic": "achal", "title": "European guidelines on achalasia: United European Gastroenterology and European Society of Neurogastroenterology and Motility recommendations", "org": "UEG and European Society of Neurogastroenterology and Motility (ESNM)", "region": "Europe", "year": 2020, "lastUpdate": "February 2020", "status": "current", "supersededBy": "", "scope": "Definition, treatment aims, diagnostic tests, medical, endoscopic and surgical therapy, treatment failure, follow-up and cancer risk.", "grading": "GRADE; AGREE II.", "recommendations": [], "recNote": "The abstract lists topics but not recommendations. Not reproduced: unverified on this site.", "citation": "Oude Nijhuis RAB, Zaninotto G, Roman S, et al. United European Gastroenterol J 2020;8(1):13–33", "pmid": "32213062", "doi": "10.1177/2050640620903213", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-achal-2020", "topic": "achal", "title": "ACG Clinical Guidelines: Diagnosis and Management of Achalasia", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2020, "lastUpdate": "September 2020", "status": "current", "supersededBy": "", "scope": "Diagnosis and treatment of achalasia.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Vaezi MF, Pandolfino JE, Yadlapati RH, et al. Am J Gastroenterol 2020;115(9):1393–1411", "pmid": "32773454", "doi": "10.14309/ajg.0000000000000731", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "asge-achal-2020", "topic": "achal", "title": "ASGE guideline on the management of achalasia", "org": "American Society for Gastrointestinal Endoscopy (ASGE)", "region": "United States", "year": 2020, "lastUpdate": "February 2020", "status": "current", "supersededBy": "", "scope": "Comparative effectiveness, adverse effects and cost of botulinum toxin, pneumatic dilation, Heller myotomy and POEM.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Khashab MA, Vela MF, Thosani N, et al. Gastrointest Endosc 2020;91(2):213–227.e6", "pmid": "31839408", "doi": "10.1016/j.gie.2019.04.231", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-poem-2017", "topic": "achal", "title": "Clinical Practice Update: The Use of Per-Oral Endoscopic Myotomy in Achalasia: Expert Review and Best Practice Advice From the AGA Institute", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2017, "lastUpdate": "November 2017", "status": "superseded", "supersededBy": "aga-poem-2024", "scope": "Place of POEM among achalasia treatments.", "grading": "Expert review.", "recommendations": [{"text": "Consider subtype, comorbidities and disease stage when choosing therapy.", "strength": "Recommendation 1", "quality": "Expert opinion"}, {"text": "POEM by experienced physicians in high-volume centers (20–40 procedures for competence).", "strength": "Recommendation 2", "quality": "Expert opinion"}, {"text": "With expertise, POEM as primary therapy for type III and comparable to Heller for any achalasia.", "strength": "Recommendation 3–4", "quality": "Expert opinion"}, {"text": "Counsel about high post-POEM reflux risk (possible indefinite PPI and/or surveillance).", "strength": "Recommendation 5", "quality": "Expert opinion"}], "recNote": "Paraphrased from the 5 recommendations in the abstract.", "citation": "Kahrilas PJ, Katzka D, Richter JE Gastroenterology 2017;153(5):1205–1211", "pmid": "28989059", "doi": "10.1053/j.gastro.2017.10.001", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "sages-hh-2024", "topic": "hh", "title": "SAGES guidelines for the surgical treatment of hiatal hernias", "org": "Society of American Gastrointestinal and Endoscopic Surgeons (SAGES)", "region": "United States", "year": 2024, "lastUpdate": "September 2024", "status": "current", "supersededBy": "", "scope": "Surgery vs surveillance for asymptomatic hernia, mesh, fundoplication, and Roux-en-Y bypass vs redo fundoplication for recurrence.", "grading": "GRADE; 1 conditional recommendation and 2 expert opinions.", "recommendations": [{"text": "Routinely perform a fundoplication when repairing hiatal hernia.", "strength": "Conditional", "quality": "Low"}, {"text": "Select asymptomatic patients may be offered surgical repair.", "strength": "Expert opinion", "quality": "Insufficient evidence"}, {"text": "Conversion to Roux-en-Y gastric bypass may be appropriate for certain patients with recurrent hernia.", "strength": "Expert opinion", "quality": "Insufficient evidence"}, {"text": "No recommendation on routine mesh (evidence equivocal).", "strength": "No recommendation", "quality": "Equivocal"}], "recNote": "Paraphrased from the abstract.", "citation": "Daly S, Kumar SS, Collings AT, et al. Surg Endosc 2024;38(9):4765–4775", "pmid": "39080063", "doi": "10.1007/s00464-024-11092-3", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "sages-hh-2013", "topic": "hh", "title": "Guidelines for the management of hiatal hernia", "org": "Society of American Gastrointestinal and Endoscopic Surgeons (SAGES)", "region": "United States", "year": 2013, "lastUpdate": "December 2013", "status": "superseded", "supersededBy": "sages-hh-2024", "scope": "Management of hiatal hernia.", "grading": "Not stated in the abstract.", "recommendations": [], "recNote": "No abstract is available in PubMed. Recommendations not reproduced.", "citation": "Kohn GP, Price RR, DeMeester SR, et al. Surg Endosc 2013;27(12):4409–28", "pmid": "24018762", "doi": "10.1007/s00464-013-3173-3", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record verified in PubMed; no abstract available."}},
    {"id": "aga-gp-2025", "topic": "gp", "title": "AGA Clinical Practice Guideline on Management of Gastroparesis", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2025, "lastUpdate": "October 2025", "status": "current", "supersededBy": "", "scope": "Diagnosis and treatment of idiopathic and diabetic gastroparesis.", "grading": "GRADE; 12 recommendations.", "recommendations": [{"text": "4-hour rather than 2-hour gastric emptying testing.", "strength": "Conditional", "quality": "See full text"}, {"text": "Metoclopramide or erythromycin for gastroparesis.", "strength": "Conditional", "quality": "See full text"}, {"text": "Against domperidone, prucalopride, aprepitant, nortriptyline, buspirone and cannabidiol as first-line therapies.", "strength": "Conditional, against", "quality": "See full text"}, {"text": "Against routine initial G-POEM or gastric electrical stimulation; reserve for select refractory patients.", "strength": "Conditional, against", "quality": "See full text"}, {"text": "No recommendation on surgical pyloromyotomy or pyloroplasty (knowledge gap).", "strength": "No recommendation", "quality": "Evidence gap"}], "recNote": "Paraphrased from the results section of the abstract.", "citation": "Staller K, Parkman HP, Greer KB, et al. Gastroenterology 2025;169(5):828–861", "pmid": "40976635", "doi": "10.1053/j.gastro.2025.08.004", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "acg-gp-2022", "topic": "gp", "title": "ACG Clinical Guideline: Gastroparesis", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2022, "lastUpdate": "August 2022", "status": "current", "supersededBy": "", "scope": "Risk factors, diagnosis and dietary, drug, device and pylorus-directed treatment of gastroparesis in adults.", "grading": "GRADE plus key concept statements.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Camilleri M, Kuo B, Nguyen L, et al. Am J Gastroenterol 2022;117(8):1197–1220", "pmid": "35926490", "doi": "10.14309/ajg.0000000000001874", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "bsg-fd-2022", "topic": "gp", "title": "British Society of Gastroenterology guidelines on the management of functional dyspepsia", "org": "British Society of Gastroenterology (BSG)", "region": "United Kingdom", "year": 2022, "lastUpdate": "September 2022", "status": "current", "supersededBy": "", "scope": "Diagnosis and treatment of functional dyspepsia, informed by updated network meta-analyses.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Black CJ, Paine PA, Agrawal A, et al. Gut 2022;71(9):1697–1723", "pmid": "35798375", "doi": "10.1136/gutjnl-2022-327737", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-cag-dys-2017", "topic": "gp", "alsoTopics": ["hp"], "title": "ACG and CAG Clinical Guideline: Management of Dyspepsia", "org": "American College of Gastroenterology (ACG) and Canadian Association of Gastroenterology (CAG)", "region": "North America", "year": 2017, "lastUpdate": "July 2017", "status": "current", "supersededBy": "", "scope": "Investigation and treatment of dyspepsia and functional dyspepsia.", "grading": "GRADE.", "recommendations": [{"text": "Endoscopy for dyspepsia at age ≥60 (younger if high cancer risk); alarm features alone should not automatically prompt endoscopy under 60.", "strength": "Conditional", "quality": "See full text"}, {"text": "Under 60: non-invasive H. pylori test and treat; then PPI trial; then TCA or prokinetic.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Functional dyspepsia: eradicate H. pylori if present; PPI, then TCA, then prokinetic.", "strength": "Recommendation", "quality": "See full text"}, {"text": "No routine motility testing.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract. A correction was published.", "citation": "Moayyedi P, Lacy BE, Andrews CN, et al. Am J Gastroenterol 2017;112(7):988–1013", "pmid": "28631728", "doi": "10.1038/ajg.2017.154", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed. Correction: PMID 28762378."}},
    {"id": "jsge-pud-2020", "topic": "pud", "title": "Evidence-based clinical practice guidelines for peptic ulcer disease 2020", "org": "Japanese Society of Gastroenterology (JSGE)", "region": "Japan", "year": 2021, "lastUpdate": "April 2021", "status": "current", "supersededBy": "", "scope": "Epidemiology, bleeding ulcers, H. pylori eradication, drug-induced and idiopathic ulcers, surgery and complications of peptic ulcer disease.", "grading": "Evidence-based; third edition revised 2020.", "recommendations": [{"text": "NSAID ulcer: stop the NSAID and give anti-ulcer therapy; if the NSAID must continue, treat with a PPI.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Vonoprazan with antibiotics as first-line H. pylori eradication; PPI or vonoprazan with antibiotics second line.", "strength": "Recommended", "quality": "See full text"}, {"text": "Prior ulcer and NSAID therapy: PPI with or without celecoxib to prevent recurrence; vonoprazan suggested.", "strength": "Recommended / suggested", "quality": "See full text"}, {"text": "Prior ulcer and low-dose aspirin: PPI or vonoprazan recommended; H2-receptor antagonist suggested.", "strength": "Recommended / suggested", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Kamada T, Satoh K, Itoh T, et al. J Gastroenterol 2021;56(4):303–322", "pmid": "33620586", "doi": "10.1007/s00535-021-01769-0", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "wses-pud-2020", "topic": "pud", "alsoTopics": ["gib"], "title": "Perforated and bleeding peptic ulcer: WSES guidelines", "org": "World Society of Emergency Surgery (WSES)", "region": "International", "year": 2020, "lastUpdate": "2020", "status": "current", "supersededBy": "", "scope": "Management of perforated and bleeding peptic ulcer in adults, from resuscitation to surgical and radiological treatment.", "grading": "GRADE; consensus at the 5th WSES Congress.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Tarasconi A, Coccolini F, Biffl WL, et al. World J Emerg Surg 2020;15:3", "pmid": "31921329", "doi": "10.1186/s13017-019-0283-9", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-hp-2024", "topic": "hp", "title": "ACG Clinical Guideline: Treatment of Helicobacter pylori Infection", "org": "American College of Gastroenterology (ACG)", "region": "North America", "year": 2024, "lastUpdate": "September 2024", "status": "current", "supersededBy": "", "scope": "Who to test, first-line and salvage treatment, test of cure and antibiotic susceptibility testing for H. pylori.", "grading": "GRADE (11 PICO questions) plus 6 key concepts.", "recommendations": [{"text": "Treatment-naive, susceptibility unknown: 14-day bismuth quadruple therapy preferred.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Empiric alternatives without penicillin allergy: rifabutin triple or P-CAB dual therapy for 14 days.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Treatment-experienced: optimized bismuth quadruple if not already used; otherwise rifabutin triple.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Clarithromycin- or levofloxacin-containing salvage only when susceptibility is confirmed.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Chey WD, Howden CW, Moss SF, et al. Am J Gastroenterol 2024;119(9):1730–1753", "pmid": "39626064", "doi": "10.14309/ajg.0000000000002968", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "maastricht-6", "topic": "hp", "title": "Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report", "org": "Maastricht VI/Florence consensus (European Helicobacter and Microbiota Study Group)", "region": "International", "year": 2022, "lastUpdate": "August 2022", "status": "current", "supersededBy": "", "scope": "Indications, diagnosis, treatment, gastric cancer prevention and the gut microbiota in H. pylori infection.", "grading": "Consensus of 41 experts from 29 countries.", "recommendations": [], "recNote": "The abstract states that all infected patients should in principle be treated but does not list individual statements. Not reproduced: unverified on this site.", "citation": "Malfertheiner P, Megraud F, Rokkas T, et al. Gut 2022;71(9):1724–1762", "pmid": "35944925", "doi": "10.1136/gutjnl-2022-327745", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-hp-refr-2021", "topic": "hp", "title": "AGA Clinical Practice Update on the Management of Refractory Helicobacter pylori Infection: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2021, "lastUpdate": "April 2021", "status": "current", "supersededBy": "", "scope": "Managing H. pylori after a failed eradication attempt: regimen choice and patient and system factors.", "grading": "Expert review; no formal evidence rating.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Shah SC, Iyer PG, Moss SF Gastroenterology 2021;160(5):1831–1841", "pmid": "33524402", "doi": "10.1053/j.gastro.2020.11.059", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "wgo-hp-2023", "topic": "hp", "title": "Helicobacter pylori World Gastroenterology Organization Global Guideline", "org": "World Gastroenterology Organisation (WGO)", "region": "Global", "year": 2023, "lastUpdate": "February 2023", "status": "current", "supersededBy": "", "scope": "Resource-sensitive \"cascades\" for diagnosis and treatment of H. pylori.", "grading": "Cascade approach based on local knowledge and resources.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Katelaris P, Hunt R, Bazzoli F, et al. J Clin Gastroenterol 2023;57(2):111–126", "pmid": "36598803", "doi": "10.1097/MCG.0000000000001719", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "china-hp-2022", "topic": "hp", "title": "2022 Chinese national clinical practice guideline on Helicobacter pylori eradication treatment", "org": "Chinese national guideline panel", "region": "China", "year": 2022, "lastUpdate": "December 2022", "status": "current", "supersededBy": "", "scope": "Drug treatment for H. pylori eradication.", "grading": "GRADE with Evidence-to-Decision framework; 12 recommendations.", "recommendations": [{"text": "Bismuth quadruple therapy preferred for initial and rescue treatment.", "strength": "Recommendation", "quality": "See full text"}, {"text": "High-dose dual therapy is as effective as bismuth quadruple therapy in empirical treatment.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract. A correction was published.", "citation": "Zhou L, Lu H, Song Z, et al. Chin Med J (Engl) 2022;135(24):2899–2910", "pmid": "36579940", "doi": "10.1097/CM9.0000000000002546", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed. Correction: PMID 38595150."}},
    {"id": "espghan-hp-2023", "topic": "hp", "title": "Updated joint ESPGHAN/NASPGHAN guidelines for management of Helicobacter pylori infection in children and adolescents (2023)", "org": "ESPGHAN and NASPGHAN", "region": "Europe / North America", "year": 2024, "lastUpdate": "September 2024", "status": "current", "supersededBy": "", "scope": "H. pylori infection in children and adolescents.", "grading": "GRADE.", "recommendations": [{"text": "Invasive testing with strain susceptibility testing to diagnose and select eradication therapy.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Non-invasive tests may screen children with a first-degree relative with gastric cancer.", "strength": "Recommendation", "quality": "See full text"}, {"text": "No H. pylori testing when investigating chronic immune thrombocytopenic purpura.", "strength": "Recommendation against", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Homan M, Jones NL, Bontems P, et al. J Pediatr Gastroenterol Nutr 2024;79(3):758–785", "pmid": "39148213", "doi": "10.1002/jpn3.12314", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "acg-hp-2017", "topic": "hp", "title": "ACG Clinical Guideline: Treatment of Helicobacter pylori Infection", "org": "American College of Gastroenterology (ACG)", "region": "North America", "year": 2017, "lastUpdate": "February 2017", "status": "superseded", "supersededBy": "acg-hp-2024", "scope": "Treatment of H. pylori infection.", "grading": "GRADE.", "recommendations": [{"text": "Clarithromycin triple therapy only where resistance is low and without prior macrolide exposure.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Most patients better served first line by bismuth quadruple or concomitant therapy.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Superseded by ACG 2024. A correction was published.", "citation": "Chey WD, Leontiadis GI, Howden CW, et al. Am J Gastroenterol 2017;112(2):212–239", "pmid": "28071659", "doi": "10.1038/ajg.2016.563", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed. Correction: PMID 29895984."}},
    {"id": "maps-3", "topic": "gpre", "alsoTopics": ["onc"], "title": "Management of epithelial precancerous conditions and early neoplasia of the stomach (MAPS III): European Society of Gastrointestinal Endoscopy (ESGE), European Helicobacter and Microbiota Study Group (EHMSG) and European Society of Pathology (ESP) Guideline update 2025", "org": "ESGE, EHMSG and ESP (MAPS III)", "region": "Europe", "year": 2025, "lastUpdate": "May 2025", "status": "current", "supersededBy": "", "scope": "Screening, diagnosis, surveillance and endoscopic treatment of gastric precancerous conditions and early neoplasia.", "grading": "GRADE.", "recommendations": [{"text": "Endoscopic screening in high-risk regions every 2–3 years; intermediate-risk regions every 5 years if cost-effective; not in low-risk regions.", "strength": "Suggests", "quality": "See full text"}, {"text": "Individual risk assessment and stratification of precancerous conditions at first-time gastroscopy.", "strength": "Recommends", "quality": "See full text"}, {"text": "Stop or do not start screening or surveillance in asymptomatic people over 80.", "strength": "Suggests", "quality": "See full text"}, {"text": "High-quality endoscopy with virtual chromoendoscopy to detect and stage atrophy and metaplasia and to guide biopsies.", "strength": "Recommends", "quality": "See full text"}, {"text": "ESD for differentiated dysplasia or intramucosal carcinoma meeting size criteria; EMR an alternative for small low-risk Paris 0-IIa lesions.", "strength": "Recommends", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Dinis-Ribeiro M, Libânio D, Uchima H, et al. Endoscopy 2025;57(5):504–554", "pmid": "40112834", "doi": "10.1055/a-2529-5025", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "acg-gpmc-2025", "topic": "gpre", "title": "ACG Clinical Guideline: Diagnosis and Management of Gastric Premalignant Conditions", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2025, "lastUpdate": "April 2025", "status": "current", "supersededBy": "", "scope": "Surveillance, endoscopy quality, histology, endoscopic treatment, H. pylori and polyps in gastric premalignant conditions.", "grading": "GRADE.", "recommendations": [{"text": "Insufficient evidence for or against upper endoscopic screening in US high-risk populations.", "strength": "No recommendation", "quality": "Insufficient"}, {"text": "Surveillance endoscopy for people at high risk of progression, typically every 3 years.", "strength": "Recommendation", "quality": "See full text"}, {"text": "H. pylori testing, treatment and confirmation of eradication in everyone with a premalignant condition.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Morgan DR, Corral JE, Li D, et al. Am J Gastroenterol 2025;120(4):709–737", "pmid": "40072510", "doi": "10.14309/ajg.0000000000003350", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-gcscreen-2025", "topic": "gpre", "title": "AGA Clinical Practice Update on Screening and Surveillance in Individuals at Increased Risk for Gastric Cancer in the United States: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2025, "lastUpdate": "February 2025", "status": "current", "supersededBy": "", "scope": "Screening and surveillance for gastric cancer in higher-risk people in the United States.", "grading": "Expert review; no formal evidence rating.", "recommendations": [{"text": "Consider screening first-generation immigrants from high-incidence regions, people with a first-degree relative with gastric cancer, and some hereditary syndromes.", "strength": "Best practice advice 1", "quality": "Expert review"}, {"text": "Endoscopy is the best test for screening or surveillance.", "strength": "Best practice advice 2", "quality": "Expert review"}, {"text": "High-quality endoscopy: high definition with image enhancement, mucosal cleansing, adequate inspection time and systematic biopsy.", "strength": "Best practice advice 3", "quality": "Expert review"}, {"text": "H. pylori eradication is essential; consider opportunistic and household (familial) testing.", "strength": "Best practice advice 4", "quality": "Expert review"}, {"text": "Systematic biopsy protocol (updated Sydney), at least 5 biopsies, antrum/incisura and corpus in separate jars.", "strength": "Best practice advice 5", "quality": "Expert review"}], "recNote": "Best practice advice 1–5 paraphrased from the abstract; later statements are not shown.", "citation": "Shah SC, Wang AY, Wallace MB, et al. Gastroenterology 2025;168(2):405–416.e1", "pmid": "39718517", "doi": "10.1053/j.gastro.2024.11.001", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-ag-2021", "topic": "gpre", "title": "AGA Clinical Practice Update on the Diagnosis and Management of Atrophic Gastritis: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2021, "lastUpdate": "October 2021", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of atrophic gastritis from H. pylori or autoimmunity.", "grading": "Expert review; no formal evidence rating.", "recommendations": [{"text": "Confirm atrophic gastritis histologically whatever the cause.", "strength": "Best practice advice 1", "quality": "Expert review"}, {"text": "Intestinal metaplasia on histology implies atrophic gastritis; pathologists should document extent and severity.", "strength": "Best practice advice 2", "quality": "Expert review"}, {"text": "Recognize endoscopic features and assess extent; biopsy body and antrum/incisura for staging.", "strength": "Best practice advice 3–4", "quality": "Expert review"}], "recNote": "Best practice advice 1–4 paraphrased from the abstract; later statements are not shown.", "citation": "Shah SC, Piazuelo MB, Kuipers EJ, et al. Gastroenterology 2021;161(4):1325–1332.e7", "pmid": "34454714", "doi": "10.1053/j.gastro.2021.06.078", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-gim-2020", "topic": "gpre", "title": "AGA Clinical Practice Guidelines on Management of Gastric Intestinal Metaplasia", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2020, "lastUpdate": "February 2020", "status": "current", "supersededBy": "", "scope": "Management of gastric intestinal metaplasia.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Gupta S, Li D, El Serag HB, et al. Gastroenterology 2020;158(3):693–702", "pmid": "31816298", "doi": "10.1053/j.gastro.2019.12.003", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-gpolyp-2026", "topic": "gpre", "title": "AGA Clinical Practice Update on Management of Gastric Polyps: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2026, "lastUpdate": "April 2026", "status": "current", "supersededBy": "", "scope": "Detection, classification, resection and surveillance of gastric polyps and the surrounding mucosa.", "grading": "Expert review.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Buchner AM, Huang RJ, Lauwers GY, et al. Clin Gastroenterol Hepatol 2026;24(4):893–905", "pmid": "41711625", "doi": "10.1016/j.cgh.2026.01.007", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "bsg-gc-2019", "topic": "gpre", "title": "British Society of Gastroenterology guidelines on the diagnosis and management of patients at risk of gastric adenocarcinoma", "org": "British Society of Gastroenterology (BSG)", "region": "United Kingdom", "year": 2019, "lastUpdate": "September 2019", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of people at risk of gastric adenocarcinoma.", "grading": "GRADE.", "recommendations": [{"text": "Insufficient evidence for biomarker-based population screening.", "strength": "Statement", "quality": "See full text"}, {"text": "Image-enhanced endoscopy plus Sydney protocol biopsies (antrum, incisura, lesser and greater curvature) to detect and stage atrophy and metaplasia.", "strength": "Recommendation", "quality": "See full text"}, {"text": "No screening in a low-risk population such as the UK; surveillance every 3 years for extensive atrophy or metaplasia.", "strength": "Recommendation", "quality": "See full text"}, {"text": "EMR or ESD for visible dysplasia and early cancer when quality criteria are met.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Banks M, Graham D, Jansen M, et al. Gut 2019;68(9):1545–1575", "pmid": "31278206", "doi": "10.1136/gutjnl-2018-318126", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "idsa-cand-2016", "topic": "esoph", "title": "Clinical Practice Guideline for the Management of Candidiasis: 2016 Update by the Infectious Diseases Society of America", "org": "Infectious Diseases Society of America (IDSA)", "region": "United States", "year": 2016, "lastUpdate": "February 2016", "status": "current", "supersededBy": "", "scope": "Management of candidiasis, including esophageal candidiasis.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Pappas PG, Kauffman CA, Andes DR, et al. Clin Infect Dis 2016;62(4):e1–50", "pmid": "26679628", "doi": "10.1093/cid/civ933", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "grace4-2024", "topic": "nv", "alsoTopics": ["ah"], "title": "Guidelines for Reasonable and Appropriate Care in the Emergency Department (GRACE-4): Alcohol use disorder and cannabinoid hyperemesis syndrome management in the emergency department", "org": "Society for Academic Emergency Medicine (SAEM) GRACE-4", "region": "United States", "year": 2024, "lastUpdate": "May 2024", "status": "current", "supersededBy": "", "scope": "ED management of alcohol withdrawal, alcohol use disorder and cannabinoid hyperemesis syndrome.", "grading": "GRADE.", "recommendations": [{"text": "Cannabinoid hyperemesis: haloperidol or droperidol in addition to usual care.", "strength": "Suggest", "quality": "Very low"}, {"text": "Cannabinoid hyperemesis: topical capsaicin in addition to usual care.", "strength": "Suggest", "quality": "Very low"}, {"text": "Moderate to severe alcohol withdrawal on admission: phenobarbital added to benzodiazepines.", "strength": "Suggest", "quality": "Low to very low"}, {"text": "Alcohol use disorder wishing to stop: an anticraving drug (naltrexone; acamprosate if naltrexone contraindicated).", "strength": "Suggest", "quality": "Low to very low"}], "recNote": "Paraphrased from the abstract; alcohol items are shown for completeness.", "citation": "Borgundvaag B, Bellolio F, Miles I, et al. Acad Emerg Med 2024;31(5):425–455", "pmid": "38747203", "doi": "10.1111/acem.14911", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "anms-cvs-2019", "topic": "nv", "title": "Guidelines on management of cyclic vomiting syndrome in adults by the American Neurogastroenterology and Motility Society and the Cyclic Vomiting Syndrome Association", "org": "American Neurogastroenterology and Motility Society (ANMS) and Cyclic Vomiting Syndrome Association", "region": "United States", "year": 2019, "lastUpdate": "June 2019", "status": "current", "supersededBy": "", "scope": "Prophylaxis, acute treatment, diagnosis and overall management of cyclic vomiting syndrome in adults.", "grading": "GRADE.", "recommendations": [{"text": "Moderate to severe CVS: tricyclic antidepressant (e.g. amitriptyline) as first-line prophylaxis; topiramate or aprepitant as alternatives.", "strength": "Strong", "quality": "See full text"}, {"text": "Zonisamide, levetiracetam or mitochondrial supplements as alternative prophylaxis.", "strength": "Conditional", "quality": "See full text"}, {"text": "Acute attacks: ondansetron and/or a triptan or aprepitant to abort symptoms.", "strength": "Conditional", "quality": "See full text"}, {"text": "Individualized ED protocol; screen and treat comorbid anxiety, depression, migraine and sleep disorders.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Venkatesan T, Levinthal DJ, Tarbell SE, et al. Neurogastroenterol Motil 2019;31 Suppl 2(Suppl 2):e13604", "pmid": "31241819", "doi": "10.1111/nmo.13604", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-chs-2024", "topic": "nv", "title": "AGA Clinical Practice Update on Diagnosis and Management of Cannabinoid Hyperemesis Syndrome: Commentary", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2024, "lastUpdate": "May 2024", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of cannabinoid hyperemesis syndrome.", "grading": "Expert commentary.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Rubio-Tapia A, McCallum R, Camilleri M Gastroenterology 2024;166(5):930–934.e1", "pmid": "38456869", "doi": "10.1053/j.gastro.2024.01.040", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-cvs-2024", "topic": "nv", "title": "AGA Clinical Practice Update on Diagnosis and Management of Cyclic Vomiting Syndrome: Commentary", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2024, "lastUpdate": "September 2024", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of cyclic vomiting syndrome.", "grading": "Expert commentary.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Levinthal DJ, Staller K, Venkatesan T Gastroenterology 2024;167(4):804–811.e1", "pmid": "39023502", "doi": "10.1053/j.gastro.2024.05.031", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "naspghan-cvs-tx-2025", "topic": "nv", "title": "North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition 2025 guidelines for management of cyclic vomiting syndrome in children", "org": "NASPGHAN", "region": "North America", "year": 2025, "lastUpdate": "June 2025", "status": "current", "supersededBy": "", "scope": "Treatment of cyclic vomiting syndrome in children.", "grading": "GRADE; 16 recommendations.", "recommendations": [{"text": "Anti-migraine agents to abort episodes with a personal or family history of migraine.", "strength": "Strong", "quality": "See full text"}, {"text": "Abortive: oral or IV 5-HT3 and NK1 antagonists; early presentation when IV treatment is needed.", "strength": "Conditional", "quality": "See full text"}, {"text": "Prophylaxis: beta-blockers, NK1 and 5-HT2A antagonists, tricyclics; non-drug measures such as trigger avoidance.", "strength": "Conditional", "quality": "See full text"}, {"text": "Anticonvulsants only in refractory CVS.", "strength": "Caution", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Karrento K, Rosen JM, Tarbell SE, et al. J Pediatr Gastroenterol Nutr 2025;80(6):1028–1061", "pmid": "40223700", "doi": "10.1002/jpn3.70020", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "naspghan-cvs-dx-2025", "topic": "nv", "title": "North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition 2025 guidelines on the diagnosis of cyclic vomiting syndrome in children", "org": "NASPGHAN", "region": "North America", "year": 2025, "lastUpdate": "November 2025", "status": "current", "supersededBy": "", "scope": "Diagnosis of cyclic vomiting syndrome in children, and an approach to cannabinoid hyperemesis.", "grading": "GRADE plus Delphi.", "recommendations": [{"text": "Screening serum and urine tests and an upper GI series for all children with suspected CVS.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Karrento K, Rosen JM, Gelfand AA, et al. J Pediatr Gastroenterol Nutr 2025;81(5):1346–1359", "pmid": "40836301", "doi": "10.1002/jpn3.70193", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "asco-antiemetic-2020", "topic": "nv", "alsoTopics": ["onc"], "title": "Antiemetics: ASCO Guideline Update", "org": "American Society of Clinical Oncology (ASCO)", "region": "United States", "year": 2020, "lastUpdate": "August 2020", "status": "current", "supersededBy": "", "scope": "Antiemetic prophylaxis for chemotherapy and radiation, including with checkpoint inhibitors.", "grading": "Systematic review of RCTs and meta-analyses.", "recommendations": [{"text": "Adult recommendations unchanged except adding olanzapine for hematopoietic stem cell transplantation.", "strength": "Update", "quality": "See full text"}, {"text": "Olanzapine 5-mg dose option; IV aprepitant and netupitant-palonosetron.", "strength": "Dosing", "quality": "See full text"}, {"text": "Do not omit dexamethasone from prophylaxis when checkpoint inhibitors are given.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract. Two corrections were published.", "citation": "Hesketh PJ, Kris MG, Basch E, et al. J Clin Oncol 2020;38(24):2782–2797", "pmid": "32658626", "doi": "10.1200/JCO.20.01296", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed. Correction: PMID 33152258. Correction: PMID 33356470."}},
    {"id": "esge-fb-2016", "topic": "fb", "title": "Removal of foreign bodies in the upper gastrointestinal tract in adults: European Society of Gastrointestinal Endoscopy (ESGE) Clinical Guideline", "org": "European Society of Gastrointestinal Endoscopy (ESGE)", "region": "Europe", "year": 2016, "lastUpdate": "May 2016", "status": "current", "supersededBy": "", "scope": "Removal of upper GI foreign bodies in adults.", "grading": "GRADE.", "recommendations": [{"text": "Plain radiography for suspected radiopaque objects; CT if perforation is suspected; no barium swallow.", "strength": "Strong", "quality": "Low"}, {"text": "Observe asymptomatic small blunt objects (not batteries or magnets); observe body packers and do not retrieve endoscopically.", "strength": "Strong", "quality": "Low"}, {"text": "Emergent endoscopy (ideally ≤2 h, at most 6 h) for complete esophageal obstruction, sharp objects or batteries in the esophagus; within 24 h for other esophageal foreign bodies.", "strength": "Strong", "quality": "Low"}, {"text": "Food bolus: gently push into the stomach, otherwise retrieve; medical therapy should not delay endoscopy; look for underlying disease with biopsies.", "strength": "Weak / strong", "quality": "Low"}, {"text": "Within 24 h for sharp objects, magnets, batteries and large objects in the stomach; within 72 h for medium blunt objects.", "strength": "Strong", "quality": "Low"}, {"text": "Use a protective device for sharp objects; consider intubation if aspiration risk is high.", "strength": "Strong", "quality": "Low"}], "recNote": "Recommendations 1–11 paraphrased from the abstract; later items are not shown.", "citation": "Birk M, Bauerfeind P, Deprez PH, et al. Endoscopy 2016;48(5):489–96", "pmid": "26862844", "doi": "10.1055/s-0042-100456", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "isg-caustic-2025", "topic": "fb", "title": "Short-term and long-term management of caustic-induced gastrointestinal injury: An evidence-based practice guidelines", "org": "Indian Society of Gastroenterology", "region": "India", "year": 2025, "lastUpdate": "October 2025", "status": "current", "supersededBy": "", "scope": "Short- and long-term management of caustic GI injury.", "grading": "Modified Delphi; 41 statements.", "recommendations": [{"text": "Upper endoscopy is the preferred first evaluation; contrast CT reserved for specific situations.", "strength": "Consensus", "quality": "See full text"}, {"text": "Zargar grade ≤2a: early oral feeding and discharge.", "strength": "Consensus", "quality": "See full text"}, {"text": "Zargar grade ≥2b: admit; higher risk of complications and strictures.", "strength": "Consensus", "quality": "See full text"}, {"text": "Strictures managed endoscopically or surgically; nutritional support until autonomy.", "strength": "Consensus", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Singh AK, Gunjan D, Dash NR, et al. Indian J Gastroenterol 2025;44(5):646–674", "pmid": "39982600", "doi": "10.1007/s12664-024-01692-1", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "asge-fb-2011", "topic": "fb", "title": "Management of ingested foreign bodies and food impactions", "org": "American Society for Gastrointestinal Endoscopy (ASGE)", "region": "United States", "year": 2011, "lastUpdate": "June 2011", "status": "current", "supersededBy": "", "scope": "Management of ingested foreign bodies and food impactions.", "grading": "ASGE standards of practice.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "ASGE Standards of Practice Committee, Ikenberry SO, Jue TL, et al. Gastrointest Endosc 2011;73(6):1085–91", "pmid": "21628009", "doi": "10.1016/j.gie.2010.11.010", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "espghan-esge-peds-2017", "topic": "fb", "title": "Paediatric Gastrointestinal Endoscopy: European Society for Paediatric Gastroenterology Hepatology and Nutrition and European Society of Gastrointestinal Endoscopy Guidelines", "org": "ESPGHAN and ESGE", "region": "Europe", "year": 2017, "lastUpdate": "January 2017", "status": "current", "supersededBy": "", "scope": "Pediatric endoscopy, including foreign body and corrosive ingestion.", "grading": "Joint guideline.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Thomson M, Tringali A, Dumonceau JM, et al. J Pediatr Gastroenterol Nutr 2017;64(1):133–153", "pmid": "27622898", "doi": "10.1097/MPG.0000000000001408", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract. Correction: PMID 39101265."}},
    {"id": "wses-esoph-2019", "topic": "fb", "title": "Esophageal emergencies: WSES guidelines", "org": "World Society of Emergency Surgery (WSES)", "region": "International", "year": 2019, "lastUpdate": "2019", "status": "current", "supersededBy": "", "scope": "Esophageal emergencies: foreign bodies, caustic ingestion, perforation and trauma.", "grading": "WSES guideline.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Chirica M, Kelly MD, Siboni S, et al. World J Emerg Surg 2019;14:26", "pmid": "31164915", "doi": "10.1186/s13017-019-0245-2", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "sigenp-fb-2020", "topic": "fb", "title": "Foreign body and caustic ingestions in children: A clinical practice guideline", "org": "Italian Society of Pediatric Gastroenterology, Hepatology and Nutrition (SIGENP), endorsed by AIGO", "region": "Italy", "year": 2020, "lastUpdate": "November 2020", "status": "current", "supersededBy": "", "scope": "Endoscopist-focused approach to foreign body and caustic ingestion in children.", "grading": "Expert panel.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Oliva S, Romano C, De Angelis P, et al. Dig Liver Dis 2020;52(11):1266–1281", "pmid": "32782094", "doi": "10.1016/j.dld.2020.07.016", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-cel-2023", "topic": "cel", "title": "American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2023, "lastUpdate": "January 2023", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of celiac disease, including nonresponsive and refractory disease.", "grading": "GRADE.", "recommendations": [{"text": "Celiac-specific serology (e.g. tTG) for initial screening when celiac disease is suspected.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Intestinal biopsy to confirm the diagnosis in most patients; a no-biopsy strategy is suggested in selected children.", "strength": "Recommendation / suggestion", "quality": "See full text"}, {"text": "Strict lifelong gluten-free diet with medical follow-up.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Nonresponsive disease needs a systematic work-up, especially for gluten contamination.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract. A correction was published.", "citation": "Rubio-Tapia A, Hill ID, Semrad C, et al. Am J Gastroenterol 2023;118(1):59–76", "pmid": "36602836", "doi": "10.14309/ajg.0000000000002075", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed. Correction: PMID 36862380."}},
    {"id": "espghan-cel-2020", "topic": "cel", "title": "European Society Paediatric Gastroenterology, Hepatology and Nutrition Guidelines for Diagnosing Coeliac Disease 2020", "org": "European Society for Paediatric Gastroenterology, Hepatology and Nutrition (ESPGHAN)", "region": "Europe", "year": 2020, "lastUpdate": "January 2020", "status": "current", "supersededBy": "", "scope": "Diagnosis of celiac disease in children.", "grading": "GRADE; QUADAS-2.", "recommendations": [{"text": "Test total IgA and tTG-IgA first; not deamidated gliadin antibodies; IgG-based tests only with low IgA.", "strength": "Recommendation", "quality": "See full text"}, {"text": "No-biopsy diagnosis if tTG-IgA ≥10× ULN and EMA-IgA positive on a second sample, with family agreement.", "strength": "Recommendation", "quality": "See full text"}, {"text": "HLA typing and symptoms are not required for the no-biopsy route.", "strength": "Recommendation", "quality": "See full text"}, {"text": "With tTG-IgA <10× ULN: at least 4 distal duodenal and 1 bulb biopsies.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Husby S, Koletzko S, Korponay-Szabó I, et al. J Pediatr Gastroenterol Nutr 2020;70(1):141–156", "pmid": "31568151", "doi": "10.1097/MPG.0000000000002497", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-cel-dx-2019", "topic": "cel", "title": "AGA Clinical Practice Update on Diagnosis and Monitoring of Celiac Disease-Changing Utility of Serology and Histologic Measures: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2019, "lastUpdate": "March 2019", "status": "current", "supersededBy": "", "scope": "Diagnosis and monitoring of celiac disease with serology and histology.", "grading": "Expert review.", "recommendations": [{"text": "tTG-IgA with total IgA is central to detection and diagnosis.", "strength": "Best practice advice 1", "quality": "Expert review"}, {"text": "tTG-IgA >10× ULN plus positive EMA on a second sample gives a PPV near 100%; in adults EGD may still be done for differential diagnosis.", "strength": "Best practice advice 2a", "quality": "Expert review"}, {"text": "In IgA deficiency, use IgG deamidated gliadin and tTG-IgG tests.", "strength": "Best practice advice 3", "quality": "Expert review"}, {"text": "Confirm biopsy-first diagnoses with serology before starting a gluten-free diet.", "strength": "Best practice advice 5", "quality": "Expert review"}], "recNote": "Selected best practice advice paraphrased from the abstract.", "citation": "Husby S, Murray JA, Katzka DA Gastroenterology 2019;156(4):885–889", "pmid": "30578783", "doi": "10.1053/j.gastro.2018.12.010", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-rcd-2022", "topic": "cel", "title": "AGA Clinical Practice Update on Management of Refractory Celiac Disease: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2022, "lastUpdate": "November 2022", "status": "current", "supersededBy": "", "scope": "Nonresponsive and refractory celiac disease.", "grading": "Expert review.", "recommendations": [{"text": "Persistent symptoms: first confirm the original diagnosis.", "strength": "Best practice advice 1", "quality": "Expert review"}, {"text": "Exclude ongoing gluten exposure (serology, dietitian review, gluten immunogenic peptides) and repeat biopsy.", "strength": "Best practice advice 2", "quality": "Expert review"}, {"text": "Then look for other causes: functional disorders, microscopic colitis, pancreatic insufficiency, IBD, sugar intolerance, SIBO.", "strength": "Best practice advice 3", "quality": "Expert review"}, {"text": "Use flow cytometry, immunohistochemistry and TCR studies to type refractory disease and exclude lymphoma.", "strength": "Best practice advice 4", "quality": "Expert review"}], "recNote": "Best practice advice 1–4 paraphrased from the abstract.", "citation": "Green PHR, Paski S, Ko CW, et al. Gastroenterology 2022;163(5):1461–1469", "pmid": "36137844", "doi": "10.1053/j.gastro.2022.07.086", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "esscd-2019", "topic": "cel", "title": "European Society for the Study of Coeliac Disease (ESsCD) guideline for coeliac disease and other gluten-related disorders", "org": "European Society for the Study of Coeliac Disease (ESsCD)", "region": "Europe", "year": 2019, "lastUpdate": "June 2019", "status": "current", "supersededBy": "", "scope": "Celiac disease and other gluten-related disorders in adults and children.", "grading": "Guideline.", "recommendations": [{"text": "Test with serology and biopsy while on a gluten-containing diet.", "strength": "Recommendation", "quality": "See full text"}, {"text": "No-biopsy diagnosis only in a group of children meeting strict criteria.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Persistent symptoms: review diagnosis, adherence (diet review and serology) and follow-up biopsy; exclude refractory disease or lymphoma.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Al-Toma A, Volta U, Auricchio R, et al. United European Gastroenterol J 2019;7(5):583–613", "pmid": "31210940", "doi": "10.1177/2050640619844125", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "bsg-cel-2014", "topic": "cel", "title": "Diagnosis and management of adult coeliac disease: guidelines from the British Society of Gastroenterology", "org": "British Society of Gastroenterology (BSG)", "region": "United Kingdom", "year": 2014, "lastUpdate": "August 2014", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of adult celiac disease.", "grading": "Multinational expert panel.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Ludvigsson JF, Bai JC, Biagi F, et al. Gut 2014;63(8):1210–28", "pmid": "24917550", "doi": "10.1136/gutjnl-2013-306578", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-ibs-2021", "topic": "cdiar", "title": "ACG Clinical Guideline: Management of Irritable Bowel Syndrome", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2021, "lastUpdate": "January 2021", "status": "current", "supersededBy": "", "scope": "Diagnosis and treatment of IBS.", "grading": "GRADE; 25 questions.", "recommendations": [{"text": "Positive diagnostic strategy rather than diagnosis of exclusion.", "strength": "Suggest", "quality": "See full text"}, {"text": "Celiac serology and fecal calprotectin in suspected IBS with diarrhea.", "strength": "Suggest", "quality": "See full text"}, {"text": "Limited trial of a low-FODMAP diet.", "strength": "Recommend", "quality": "See full text"}, {"text": "Chloride channel and guanylate cyclase activators for IBS-C.", "strength": "Recommend", "quality": "See full text"}, {"text": "Rifaximin for IBS-D.", "strength": "Recommend", "quality": "See full text"}, {"text": "Gut-directed psychotherapy for global symptoms.", "strength": "Suggest", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Lacy BE, Pimentel M, Brenner DM, et al. Am J Gastroenterol 2021;116(1):17–44", "pmid": "33315591", "doi": "10.14309/ajg.0000000000001036", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-ibsd-2022", "topic": "cdiar", "title": "AGA Clinical Practice Guideline on the Pharmacological Management of Irritable Bowel Syndrome With Diarrhea", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2022, "lastUpdate": "July 2022", "status": "current", "supersededBy": "", "scope": "Drug treatment of IBS with diarrhea.", "grading": "GRADE; 8 recommendations.", "recommendations": [{"text": "Eluxadoline, rifaximin, alosetron.", "strength": "Conditional", "quality": "Moderate"}, {"text": "Loperamide.", "strength": "Conditional", "quality": "Very low"}, {"text": "Tricyclic antidepressants and antispasmodics.", "strength": "Conditional", "quality": "Low"}, {"text": "Against SSRIs.", "strength": "Conditional, against", "quality": "Low"}], "recNote": "Paraphrased from the abstract.", "citation": "Lembo A, Sultan S, Chang L, et al. Gastroenterology 2022;163(1):137–151", "pmid": "35738725", "doi": "10.1053/j.gastro.2022.04.017", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-ibsc-2022", "topic": "cdiar", "alsoTopics": ["const"], "title": "AGA Clinical Practice Guideline on the Pharmacological Management of Irritable Bowel Syndrome With Constipation", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2022, "lastUpdate": "July 2022", "status": "current", "supersededBy": "", "scope": "Drug treatment of IBS with constipation.", "grading": "GRADE; 9 recommendations.", "recommendations": [{"text": "Linaclotide.", "strength": "Strong", "quality": "High"}, {"text": "Tenapanor, plecanatide, tegaserod, lubiprostone.", "strength": "Conditional", "quality": "Moderate"}, {"text": "PEG laxatives, tricyclics and antispasmodics.", "strength": "Conditional", "quality": "Low"}, {"text": "Against SSRIs.", "strength": "Conditional, against", "quality": "Low"}], "recNote": "Paraphrased from the abstract.", "citation": "Chang L, Sultan S, Lembo A, et al. Gastroenterology 2022;163(1):118–136", "pmid": "35738724", "doi": "10.1053/j.gastro.2022.04.016", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "bsg-ibs-2021", "topic": "cdiar", "title": "British Society of Gastroenterology guidelines on the management of irritable bowel syndrome", "org": "British Society of Gastroenterology (BSG)", "region": "United Kingdom", "year": 2021, "lastUpdate": "July 2021", "status": "current", "supersededBy": "", "scope": "Diagnosis, investigation and management of IBS.", "grading": "GRADE, informed by network meta-analyses.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Vasant DH, Paine PA, Black CJ, et al. Gut 2021;70(7):1214–1240", "pmid": "33903147", "doi": "10.1136/gutjnl-2021-324598", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "bsg-cdiar-2018", "topic": "cdiar", "title": "Guidelines for the investigation of chronic diarrhoea in adults: British Society of Gastroenterology, 3rd edition", "org": "British Society of Gastroenterology (BSG)", "region": "United Kingdom", "year": 2018, "lastUpdate": "August 2018", "status": "current", "supersededBy": "", "scope": "Investigation of chronic diarrhoea in adults.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Arasaradnam RP, Brown S, Forbes A, et al. Gut 2018;67(8):1380–1399", "pmid": "29653941", "doi": "10.1136/gutjnl-2017-315909", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-fdiar-2019", "topic": "cdiar", "title": "AGA Clinical Practice Guidelines on the Laboratory Evaluation of Functional Diarrhea and Diarrhea-Predominant Irritable Bowel Syndrome in Adults (IBS-D)", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2019, "lastUpdate": "September 2019", "status": "current", "supersededBy": "", "scope": "Laboratory evaluation of functional diarrhea and IBS-D.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Smalley W, Falck-Ytter C, Carrasco-Labra A, et al. Gastroenterology 2019;157(3):851–854", "pmid": "31302098", "doi": "10.1053/j.gastro.2019.07.004", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "ueg-mc-2021", "topic": "cdiar", "title": "European guidelines on microscopic colitis: United European Gastroenterology and European Microscopic Colitis Group statements and recommendations", "org": "United European Gastroenterology and European Microscopic Colitis Group", "region": "Europe", "year": 2021, "lastUpdate": "February 2021", "status": "current", "supersededBy": "", "scope": "Diagnosis and treatment of microscopic colitis (budesonide, bile acid binders, immunomodulators, biologics).", "grading": "GRADE; Delphi.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Miehlke S, Guagnozzi D, Zabana Y, et al. United European Gastroenterol J 2021;9(1):13–37", "pmid": "33619914", "doi": "10.1177/2050640620951905", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-mc-2016", "topic": "cdiar", "title": "American Gastroenterological Association Institute Guideline on the Medical Management of Microscopic Colitis", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2016, "lastUpdate": "January 2016", "status": "current", "supersededBy": "", "scope": "Medical management of microscopic colitis.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Nguyen GC, Smalley WE, Vege SS, et al. Gastroenterology 2016;150(1):242–6; quiz e17–8", "pmid": "26584605", "doi": "10.1053/j.gastro.2015.11.008", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-ahp-2023", "topic": "cap", "alsoTopics": ["lft"], "title": "AGA Clinical Practice Update on Diagnosis and Management of Acute Hepatic Porphyrias: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2023, "lastUpdate": "March 2023", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of acute hepatic porphyrias.", "grading": "Expert review.", "recommendations": [{"text": "Consider porphyria in recurrent severe abdominal pain not explained by common causes, especially in women aged 15–50.", "strength": "Best practice advice", "quality": "Expert review"}, {"text": "Screen with random urine porphobilinogen and ALA corrected for creatinine.", "strength": "Best practice advice", "quality": "Expert review"}, {"text": "Treat attacks by stopping porphyrinogenic drugs, giving dextrose and IV hemin, analgesics and antiemetics.", "strength": "Best practice advice", "quality": "Expert review"}, {"text": "4 or more attacks a year: consider prophylactic IV hemin or subcutaneous givosiran.", "strength": "Best practice advice", "quality": "Expert review"}], "recNote": "Paraphrased from the abstract.", "citation": "Wang B, Bonkovsky HL, Lim JK, et al. Gastroenterology 2023;164(3):484–491", "pmid": "36642627", "doi": "10.1053/j.gastro.2022.11.034", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "acg-sibo-2020", "topic": "malab", "title": "ACG Clinical Guideline: Small Intestinal Bacterial Overgrowth", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2020, "lastUpdate": "February 2020", "status": "current", "supersededBy": "", "scope": "Diagnosis, testing and treatment of SIBO.", "grading": "GRADE plus key concepts.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Pimentel M, Saad RJ, Long MD, et al. Am J Gastroenterol 2020;115(2):165–178", "pmid": "32023228", "doi": "10.14309/ajg.0000000000000501", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "na-breath-2017", "topic": "malab", "title": "Hydrogen and Methane-Based Breath Testing in Gastrointestinal Disorders: The North American Consensus", "org": "North American Consensus (breath testing)", "region": "North America", "year": 2017, "lastUpdate": "May 2017", "status": "current", "supersededBy": "", "scope": "Indications, preparation, performance and interpretation of hydrogen and methane breath tests.", "grading": "Consensus; 26 statements.", "recommendations": [{"text": "Glucose and lactulose breath tests are the least invasive ways to diagnose SIBO.", "strength": "Consensus", "quality": "Not graded"}, {"text": "Hydrogen rise ≥20 ppm by 90 minutes is positive; methane ≥10 ppm is methane-positive.", "strength": "Consensus", "quality": "Not graded"}, {"text": "Doses: lactulose 10 g, glucose 75 g, fructose 25 g, lactose 25 g.", "strength": "Consensus", "quality": "Not graded"}, {"text": "Exclude SIBO before testing for carbohydrate malabsorption; not useful for oro-cecal transit.", "strength": "Consensus", "quality": "Not graded"}], "recNote": "Paraphrased from the abstract.", "citation": "Rezaie A, Buresi M, Lembo A, et al. Am J Gastroenterol 2017;112(5):775–784", "pmid": "28323273", "doi": "10.1038/ajg.2017.46", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aga-epi-2023", "topic": "malab", "alsoTopics": ["cpanc"], "title": "AGA Clinical Practice Update on the Epidemiology, Evaluation, and Management of Exocrine Pancreatic Insufficiency: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2023, "lastUpdate": "November 2023", "status": "current", "supersededBy": "", "scope": "Epidemiology, evaluation and management of exocrine pancreatic insufficiency.", "grading": "Expert review.", "recommendations": [{"text": "Suspect EPI in high-risk conditions: chronic pancreatitis, relapsing acute pancreatitis, pancreatic cancer, cystic fibrosis, prior pancreatic surgery.", "strength": "Best practice advice 1", "quality": "Expert review"}, {"text": "Consider EPI in moderate-risk conditions such as duodenal diseases.", "strength": "Best practice advice 2", "quality": "Expert review"}], "recNote": "Best practice advice 1–2 paraphrased from the abstract; later statements are not shown. A correction was published.", "citation": "Whitcomb DC, Buchner AM, Forsmark CE Gastroenterology 2023;165(5):1292–1301", "pmid": "37737818", "doi": "10.1053/j.gastro.2023.07.007", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed. Correction: PMID 43013368."}},
    {"id": "aga-sbs-2022", "topic": "malab", "alsoTopics": ["ifail"], "title": "AGA Clinical Practice Update on Management of Short Bowel Syndrome: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2022, "lastUpdate": "October 2022", "status": "current", "supersededBy": "", "scope": "Management of short bowel syndrome.", "grading": "Expert review.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Iyer K, DiBaise JK, Rubio-Tapia A Clin Gastroenterol Hepatol 2022;20(10):2185–2194.e2", "pmid": "35700884", "doi": "10.1016/j.cgh.2022.05.032", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "td-2017", "topic": "idiar", "title": "Guidelines for the prevention and treatment of travelers' diarrhea: a graded expert panel report", "org": "Expert panel (travelers' diarrhea)", "region": "International", "year": 2017, "lastUpdate": "April 2017", "status": "current", "supersededBy": "", "scope": "Prevention, diagnosis, treatment and follow-up of travelers' diarrhea.", "grading": "Graded expert panel; 20 graded recommendations.", "recommendations": [{"text": "Antimicrobial therapy is effective in most moderate to severe travelers' diarrhea.", "strength": "Strong", "quality": "See full text"}, {"text": "Mild travelers' diarrhea: fluids alone, loperamide or bismuth subsalicylate may suffice.", "strength": "Recommendation", "quality": "See full text"}, {"text": "New severity definitions for travelers' diarrhea.", "strength": "Statement", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Riddle MS, Connor BA, Beeching NJ, et al. J Travel Med 2017;24(suppl_1):S57–S74", "pmid": "28521004", "doi": "10.1093/jtm/tax026", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "acg-adi-2016", "topic": "idiar", "title": "ACG Clinical Guideline: Diagnosis, Treatment, and Prevention of Acute Diarrheal Infections in Adults", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2016, "lastUpdate": "May 2016", "status": "current", "supersededBy": "", "scope": "Diagnosis, treatment and prevention of acute diarrheal infections in adults, including travelers.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Riddle MS, DuPont HL, Connor BA Am J Gastroenterol 2016;111(5):602–22", "pmid": "27068718", "doi": "10.1038/ajg.2016.126", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "idsa-diar-2017", "topic": "idiar", "title": "2017 Infectious Diseases Society of America Clinical Practice Guidelines for the Diagnosis and Management of Infectious Diarrhea", "org": "Infectious Diseases Society of America (IDSA)", "region": "United States", "year": 2017, "lastUpdate": "November 2017", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of infectious diarrhea in children and adults.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Shane AL, Mody RK, Crump JA, et al. Clin Infect Dis 2017;65(12):e45–e80", "pmid": "29053792", "doi": "10.1093/cid/cix669", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-acg-cic-2023", "topic": "const", "title": "American Gastroenterological Association-American College of Gastroenterology Clinical Practice Guideline: Pharmacological Management of Chronic Idiopathic Constipation", "org": "American Gastroenterological Association (AGA) and American College of Gastroenterology (ACG)", "region": "United States", "year": 2023, "lastUpdate": "June 2023", "status": "current", "supersededBy": "", "scope": "Drug treatment of chronic idiopathic constipation in adults.", "grading": "GRADE; 10 recommendations.", "recommendations": [{"text": "Polyethylene glycol, sodium picosulfate, linaclotide, plecanatide and prucalopride.", "strength": "Strong", "quality": "See full text"}, {"text": "Fiber, lactulose, senna, magnesium oxide and lubiprostone.", "strength": "Conditional", "quality": "See full text"}], "recNote": "Paraphrased from the abstract. Published jointly in Gastroenterology and the American Journal of Gastroenterology.", "citation": "Chang L, Chey WD, Imdad A, et al. Gastroenterology 2023;164(7):1086–1106", "pmid": "37211380", "doi": "10.1053/j.gastro.2023.03.214", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "acg-anorectal-2021", "topic": "pfd", "alsoTopics": ["anor"], "title": "ACG Clinical Guidelines: Management of Benign Anorectal Disorders", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2021, "lastUpdate": "October 2021", "status": "current", "supersededBy": "", "scope": "Defecation disorders, proctalgia, hemorrhoids, anal fissure and fecal incontinence in adults.", "grading": "GRADE plus key concepts.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Wald A, Bharucha AE, Limketkai B, et al. Am J Gastroenterol 2021;116(10):1987–2008", "pmid": "34618700", "doi": "10.14309/ajg.0000000000001507", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-div-2021", "topic": "div", "title": "AGA Clinical Practice Update on Medical Management of Colonic Diverticulitis: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2021, "lastUpdate": "February 2021", "status": "current", "supersededBy": "", "scope": "Medical management of colonic diverticulitis.", "grading": "Expert review; 14 best practices.", "recommendations": [{"text": "CT is often needed for diagnosis.", "strength": "Best practice advice", "quality": "Expert review"}, {"text": "Colonoscopy after an episode depends on history, last colonoscopy and severity.", "strength": "Best practice advice", "quality": "Expert review"}, {"text": "Antibiotics selectively rather than routinely in immunocompetent patients with mild uncomplicated diverticulitis; strongly advised if immunocompromised.", "strength": "Best practice advice", "quality": "Expert review"}, {"text": "Reduce recurrence: high-quality diet, normal BMI, activity, no smoking, avoid NSAIDs (except cardiac aspirin).", "strength": "Best practice advice", "quality": "Expert review"}, {"text": "Elective resection should be personalized, not based on the number of episodes.", "strength": "Best practice advice", "quality": "Expert review"}], "recNote": "Paraphrased from the abstract.", "citation": "Peery AF, Shaukat A, Strate LL Gastroenterology 2021;160(3):906–911.e1", "pmid": "33279517", "doi": "10.1053/j.gastro.2020.09.059", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "esvs-mes-2025", "topic": "isch", "title": "Editor's Choice - European Society for Vascular Surgery (ESVS) 2025 Clinical Practice Guidelines on the Management of Diseases of the Mesenteric and Renal Arteries and Veins", "org": "European Society for Vascular Surgery (ESVS)", "region": "Europe", "year": 2025, "lastUpdate": "August 2025", "status": "current", "supersededBy": "", "scope": "Mesenteric and renal arteries and veins: chronic and acute mesenteric ischemia, NOMI, venous thrombosis, aneurysms, dissection.", "grading": "ESVS class I–III, level A–C; 102 recommendations.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Koelemay MJ, Geelkerken RH, Kärkkäinen J, et al. Eur J Vasc Endovasc Surg 2025;70(2):153–218", "pmid": "40513642", "doi": "10.1016/j.ejvs.2025.06.010", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "esvs-mes-2017", "topic": "isch", "title": "Editor's Choice - Management of the Diseases of Mesenteric Arteries and Veins: Clinical Practice Guidelines of the European Society of Vascular Surgery (ESVS)", "org": "European Society for Vascular Surgery (ESVS)", "region": "Europe", "year": 2017, "lastUpdate": "April 2017", "status": "superseded", "supersededBy": "esvs-mes-2025", "scope": "Diseases of the mesenteric arteries and veins.", "grading": "ESVS grading.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Björck M, Koelemay M, Acosta S, et al. Eur J Vasc Endovasc Surg 2017;53(4):460–510", "pmid": "28359440", "doi": "10.1016/j.ejvs.2017.01.010", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "ueg-cmi-2020", "topic": "isch", "title": "European guidelines on chronic mesenteric ischaemia - joint United European Gastroenterology, European Association for Gastroenterology, Endoscopy and Nutrition, European Society of Gastrointestinal and Abdominal Radiology, Netherlands Association of Hepatogastroenterologists, Hellenic Society of Gastroenterology, Cardiovascular and Interventional Radiological Society of Europe, and Dutch Mesenteric Ischemia Study group clinical guidelines on the diagnosis and treatment of patients with chronic mesenteric ischaemia", "org": "United European Gastroenterology and partner societies", "region": "Europe", "year": 2020, "lastUpdate": "May 2020", "status": "current", "supersededBy": "", "scope": "Diagnosis and treatment of chronic mesenteric ischemia.", "grading": "Multidisciplinary consensus.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Terlouw LG, Moelker A, Abrahamsen J, et al. United European Gastroenterol J 2020;8(4):371–395", "pmid": "32297566", "doi": "10.1177/2050640620916681", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-ci-2015", "topic": "isch", "title": "ACG clinical guideline: epidemiology, risk factors, patterns of presentation, diagnosis, and management of colon ischemia (CI)", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2015, "lastUpdate": "January 2015", "status": "current", "supersededBy": "", "scope": "Epidemiology, diagnosis and management of colon ischemia.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Brandt LJ, Feuerstadt P, Longstreth GF, et al. Am J Gastroenterol 2015;110(1):18–44; quiz 45", "pmid": "25559486", "doi": "10.1038/ajg.2014.395", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "bologna-asbo-2017", "topic": "obs", "title": "Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the world society of emergency surgery ASBO working group", "org": "World Society of Emergency Surgery (Bologna guidelines)", "region": "International", "year": 2018, "lastUpdate": "2018", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of adhesive small-bowel obstruction.", "grading": "Evidence-based guideline method.", "recommendations": [{"text": "Non-operative treatment works for most patients; peritonitis, strangulation and ischemia are contraindications.", "strength": "Recommendation", "quality": "See full text"}, {"text": "CT is the diagnostic test of choice when the cause is unsure or contraindications may be present.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Non-operative care: nil by mouth, nasogastric or long-tube decompression, IV fluids and electrolytes.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Laparoscopy may benefit selected simple cases when surgery is needed.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Ten Broek RPG, Krielen P, Di Saverio S, et al. World J Emerg Surg 2018;13:24", "pmid": "29946347", "doi": "10.1186/s13017-018-0185-2", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "esge-sb-2023", "topic": "sbt", "alsoTopics": ["gib", "ida"], "title": "Small-bowel capsule endoscopy and device-assisted enteroscopy for diagnosis and treatment of small-bowel disorders: European Society of Gastrointestinal Endoscopy (ESGE) Guideline - Update 2022", "org": "European Society of Gastrointestinal Endoscopy (ESGE)", "region": "Europe", "year": 2023, "lastUpdate": "January 2023", "status": "current", "supersededBy": "", "scope": "Small-bowel capsule endoscopy and device-assisted enteroscopy.", "grading": "GRADE.", "recommendations": [{"text": "Capsule endoscopy first-line for suspected small-bowel bleeding, ideally within 48 h of overt bleeding.", "strength": "Strong", "quality": "Moderate–high"}, {"text": "Device-assisted enteroscopy to confirm and treat lesions found on capsule.", "strength": "Strong", "quality": "High"}, {"text": "Capsule first-line in iron-deficiency anemia when small-bowel evaluation is indicated.", "strength": "Strong", "quality": "High"}, {"text": "Patency capsule before capsule endoscopy in established Crohn's disease.", "strength": "Strong", "quality": "Moderate"}], "recNote": "Selected main recommendations paraphrased from the abstract.", "citation": "Pennazio M, Rondonotti E, Despott EJ, et al. Endoscopy 2023;55(1):58–95", "pmid": "36423618", "doi": "10.1055/a-1973-3796", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "esge-sbqi-2025", "topic": "sbt", "title": "Performance measures for small-bowel endoscopy: a European Society of Gastrointestinal Endoscopy (ESGE) Quality Improvement Initiative - Update 2025", "org": "European Society of Gastrointestinal Endoscopy (ESGE)", "region": "Europe", "year": 2025, "lastUpdate": "April 2025", "status": "current", "supersededBy": "", "scope": "Performance measures for small-bowel endoscopy.", "grading": "Quality improvement consensus.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Sidhu R, Shiha MG, Carretero C, et al. Endoscopy 2025;57(4):366–389", "pmid": "39909070", "doi": "10.1055/a-2522-1995", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "uspstf-crc-2021", "topic": "crc", "alsoTopics": ["polyp"], "title": "Screening for Colorectal Cancer: US Preventive Services Task Force Recommendation Statement", "org": "US Preventive Services Task Force (USPSTF)", "region": "United States", "year": 2021, "lastUpdate": "May 2021", "status": "current", "supersededBy": "", "scope": "Colorectal cancer screening in average-risk adults.", "grading": "USPSTF letter grades.", "recommendations": [{"text": "Screen all adults aged 50–75.", "strength": "A", "quality": "High certainty"}, {"text": "Screen adults aged 45–49.", "strength": "B", "quality": "Moderate certainty"}, {"text": "Selectively offer screening to adults aged 76–85, based on health, prior screening and preferences.", "strength": "C", "quality": "Moderate certainty"}], "recNote": "Paraphrased from the abstract.", "citation": "US Preventive Services Task Force, Davidson KW, Barry MJ, et al. JAMA 2021;325(19):1965–1977", "pmid": "34003218", "doi": "10.1001/jama.2021.6238", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed. Correction: PMID 34427621."}},
    {"id": "esge-polyp-2024", "topic": "polyp", "title": "Colorectal polypectomy and endoscopic mucosal resection: European Society of Gastrointestinal Endoscopy (ESGE) Guideline - Update 2024", "org": "European Society of Gastrointestinal Endoscopy (ESGE)", "region": "Europe", "year": 2024, "lastUpdate": "July 2024", "status": "current", "supersededBy": "", "scope": "Colorectal polypectomy and endoscopic mucosal resection.", "grading": "GRADE.", "recommendations": [{"text": "Cold snare with a 1–2 mm margin for polyps ≤5 mm and 6–9 mm; avoid cold forceps.", "strength": "Strong", "quality": "High"}, {"text": "Hot snare for nonpedunculated adenomas 10–19 mm; EMR for ≥20 mm.", "strength": "Strong", "quality": "High"}, {"text": "Thermal ablation of margins after piecemeal hot EMR.", "strength": "Strong", "quality": "High"}, {"text": "Clip closure after EMR of large polyps in the right colon.", "strength": "Strong", "quality": "High"}], "recNote": "Selected recommendations paraphrased from the abstract.", "citation": "Ferlitsch M, Hassan C, Bisschops R, et al. Endoscopy 2024;56(7):516–545", "pmid": "38670139", "doi": "10.1055/a-2304-3219", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "usmstf-surv-2020", "topic": "polyp", "title": "Recommendations for Follow-Up After Colonoscopy and Polypectomy: A Consensus Update by the US Multi-Society Task Force on Colorectal Cancer", "org": "US Multi-Society Task Force on Colorectal Cancer", "region": "United States", "year": 2020, "lastUpdate": "March 2020", "status": "current", "supersededBy": "", "scope": "Surveillance intervals after colonoscopy and polypectomy.", "grading": "GRADE-based consensus.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Gupta S, Lieberman D, Anderson JC, et al. Gastroenterology 2020;158(4):1131–1153.e5", "pmid": "32044092", "doi": "10.1053/j.gastro.2019.10.026", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-hered-2015", "topic": "hered", "title": "ACG clinical guideline: Genetic testing and management of hereditary gastrointestinal cancer syndromes", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2015, "lastUpdate": "February 2015", "status": "current", "supersededBy": "", "scope": "Genetic testing and management of hereditary GI cancer syndromes (Lynch, FAP, MAP, hamartomatous and serrated polyposis).", "grading": "GRADE.", "recommendations": [{"text": "Take a family history including age at diagnosis and lineage for first- and second-degree relatives.", "strength": "Statement", "quality": "See full text"}, {"text": "Offer germline testing to the most informative family member, with pre- and post-test counseling.", "strength": "Statement", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Syngal S, Brand RE, Church JM, et al. Am J Gastroenterol 2015;110(2):223–62; quiz 263", "pmid": "25645574", "doi": "10.1038/ajg.2014.435", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "acg-polyposis-2026", "topic": "hered", "alsoTopics": ["polyp"], "title": "ACG Clinical Guideline: Diagnosis and Management of Adenomatous Colorectal Polyposis Syndromes", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2026, "lastUpdate": "September 2026", "status": "current", "supersededBy": "", "scope": "Adenomatous polyposis syndromes, focusing on FAP and MUTYH-associated polyposis.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Mankaney G, Idos GE, Stoffel EM, et al. Am J Gastroenterol 2026;121(9):2086–2120", "pmid": "42683623", "doi": "10.14309/ajg.0000000000004105", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "easl-masld-2024", "topic": "masld", "title": "EASL-EASD-EASO Clinical Practice Guidelines on the management of metabolic dysfunction-associated steatotic liver disease (MASLD)", "org": "EASL, EASD and EASO", "region": "Europe", "year": 2024, "lastUpdate": "September 2024", "status": "current", "supersededBy": "", "scope": "Definitions, screening, diagnosis and treatment of MASLD.", "grading": "Graded recommendations.", "recommendations": [{"text": "Case-find fibrosis with non-invasive tests in people with cardiometabolic risk, raised enzymes or steatosis, especially type 2 diabetes or obesity.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Stepwise testing: FIB-4, then elastography.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Lifestyle change, and incretin therapies for diabetes or obesity when indicated; bariatric surgery is an option.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Consider resmetirom for non-cirrhotic MASH with fibrosis ≥F2, if approved; no MASH drug is recommended in cirrhosis.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "European Association for the Study of the Liver (EASL), European Association for the Study of Diabetes (EASD), European Association for the Study of Obesity (EASO) J Hepatol 2024;81(3):492–542", "pmid": "38851997", "doi": "10.1016/j.jhep.2024.04.031", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "aasld-nafld-2023", "topic": "masld", "title": "AASLD Practice Guidance on the clinical assessment and management of nonalcoholic fatty liver disease", "org": "American Association for the Study of Liver Diseases (AASLD)", "region": "United States", "year": 2023, "lastUpdate": "May 2023", "status": "current", "supersededBy": "", "scope": "Clinical assessment and management of NAFLD.", "grading": "Practice guidance.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Rinella ME, Neuschwander-Tetri BA, Siddiqui MS, et al. Hepatology 2023;77(5):1797–1835", "pmid": "36727674", "doi": "10.1097/HEP.0000000000000323", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-ald-2024", "topic": "ah", "alsoTopics": ["lt"], "title": "ACG Clinical Guideline: Alcohol-Associated Liver Disease", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2024, "lastUpdate": "January 2024", "status": "current", "supersededBy": "", "scope": "Alcohol-associated liver disease, including alcohol-associated hepatitis and alcohol use disorder.", "grading": "GRADE.", "recommendations": [{"text": "MELD >20 defines severe AH.", "strength": "Statement", "quality": "See full text"}, {"text": "Corticosteroids are the only therapy with proven (1-month) benefit in severe AH.", "strength": "Statement", "quality": "See full text"}, {"text": "Integrated care with addiction medicine for alcohol use disorder.", "strength": "Statement", "quality": "See full text"}, {"text": "Consider transplant in selected non-responders at low relapse risk.", "strength": "Statement", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Jophlin LL, Singal AK, Bataller R, et al. Am J Gastroenterol 2024;119(1):30–54", "pmid": "38174913", "doi": "10.14309/ajg.0000000000002572", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "easl-aih-2025", "topic": "autoliv", "title": "EASL Clinical Practice Guidelines on the management of autoimmune hepatitis", "org": "European Association for the Study of the Liver (EASL)", "region": "Europe", "year": 2025, "lastUpdate": "August 2025", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of autoimmune hepatitis in adults and children, including variants and cirrhosis.", "grading": "Graded recommendations.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "European Association for the Study of the Liver J Hepatol 2025;83(2):453–501", "pmid": "40348684", "doi": "10.1016/j.jhep.2025.03.017", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "easl-sc-2022", "topic": "psc", "alsoTopics": ["bili"], "title": "EASL Clinical Practice Guidelines on sclerosing cholangitis", "org": "European Association for the Study of the Liver (EASL)", "region": "Europe", "year": 2022, "lastUpdate": "September 2022", "status": "current", "supersededBy": "", "scope": "Primary and secondary sclerosing cholangitis in adults and children.", "grading": "Graded recommendations.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "European Association for the Study of the Liver J Hepatol 2022;77(3):761–806", "pmid": "35738507", "doi": "10.1016/j.jhep.2022.05.011", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract. Correction: PMID 37735011."}},
    {"id": "aasld-psc-2023", "topic": "psc", "title": "AASLD practice guidance on primary sclerosing cholangitis and cholangiocarcinoma", "org": "American Association for the Study of Liver Diseases (AASLD)", "region": "United States", "year": 2023, "lastUpdate": "February 2023", "status": "current", "supersededBy": "", "scope": "Primary sclerosing cholangitis and cholangiocarcinoma.", "grading": "Practice guidance.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Bowlus CL, Arrivé L, Bergquist A, et al. Hepatology 2023;77(2):659–702", "pmid": "36083140", "doi": "10.1002/hep.32771", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "easl-alf-2017", "topic": "alf", "title": "EASL Clinical Practical Guidelines on the management of acute (fulminant) liver failure", "org": "European Association for the Study of the Liver (EASL)", "region": "Europe", "year": 2017, "lastUpdate": "May 2017", "status": "current", "supersededBy": "", "scope": "Management of acute (fulminant) liver failure.", "grading": "Graded recommendations.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "European Association for the Study of the Liver. Electronic address: easloffice@easloffice.eu, Clinical practice guidelines panel, Wendon, J, et al. J Hepatol 2017;66(5):1047–1081", "pmid": "28417882", "doi": "10.1016/j.jhep.2016.12.003", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aasld-hbv-2018", "topic": "vhep", "alsoTopics": ["pliv"], "title": "Update on prevention, diagnosis, and treatment of chronic hepatitis B: AASLD 2018 hepatitis B guidance", "org": "American Association for the Study of Liver Diseases (AASLD)", "region": "United States", "year": 2018, "lastUpdate": "April 2018", "status": "current", "supersededBy": "", "scope": "Prevention, diagnosis and treatment of chronic hepatitis B.", "grading": "Guidance.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Terrault NA, Lok ASF, McMahon BJ, et al. Hepatology 2018;67(4):1560–1599", "pmid": "29405329", "doi": "10.1002/hep.29800", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "easl-hev-2018", "topic": "ohep", "alsoTopics": ["immuno"], "title": "EASL Clinical Practice Guidelines on hepatitis E virus infection", "org": "European Association for the Study of the Liver (EASL)", "region": "Europe", "year": 2018, "lastUpdate": "June 2018", "status": "current", "supersededBy": "", "scope": "Hepatitis E virus infection, focusing on genotypes 3 and 4.", "grading": "Graded recommendations.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "European Association for the Study of the Liver J Hepatol 2018;68(6):1256–1271", "pmid": "29609832", "doi": "10.1016/j.jhep.2018.03.005", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-dili-2021", "topic": "dili", "alsoTopics": ["ici"], "title": "ACG Clinical Guideline: Diagnosis and Management of Idiosyncratic Drug-Induced Liver Injury", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2021, "lastUpdate": "May 2021", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of idiosyncratic DILI.", "grading": "GRADE.", "recommendations": [{"text": "DILI is a diagnosis of exclusion.", "strength": "Statement", "quality": "See full text"}, {"text": "Refer progressive jaundice with or without coagulopathy to a tertiary centre.", "strength": "Statement", "quality": "See full text"}, {"text": "Steroids may be given when DILI cannot be distinguished from autoimmune hepatitis.", "strength": "Statement", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Chalasani NP, Maddur H, Russo MW, et al. Am J Gastroenterol 2021;116(5):878–898", "pmid": "33929376", "doi": "10.14309/ajg.0000000000001259", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "acg-lft-2017", "topic": "lft", "alsoTopics": ["bili"], "title": "ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2017, "lastUpdate": "January 2017", "status": "current", "supersededBy": "", "scope": "Evaluation of abnormal liver chemistries.", "grading": "GRADE.", "recommendations": [{"text": "Healthy ALT is 29–33 IU/L for men and 19–25 IU/L for women; assess values above this.", "strength": "Statement", "quality": "See full text"}, {"text": "Classify injury as hepatocellular or cholestatic.", "strength": "Statement", "quality": "See full text"}, {"text": "Hepatocellular work-up: viral hepatitis, MASLD, alcohol, hemochromatosis, AIH, Wilson, alpha-1 antitrypsin.", "strength": "Statement", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "Kwo PY, Cohen SM, Lim JK Am J Gastroenterol 2017;112(1):18–35", "pmid": "27995906", "doi": "10.1038/ajg.2016.517", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed."}},
    {"id": "easl-hemo-2022", "topic": "hemo", "title": "EASL Clinical Practice Guidelines on haemochromatosis", "org": "European Association for the Study of the Liver (EASL)", "region": "Europe", "year": 2022, "lastUpdate": "August 2022", "status": "current", "supersededBy": "", "scope": "Diagnosis and management of haemochromatosis.", "grading": "Graded recommendations.", "recommendations": [{"text": "In C282Y homozygotes, TSAT >45% and ferritin >200 µg/L (females) or TSAT >50% and ferritin >300 µg/L (males, postmenopausal females) suffices for diagnosis.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Other genotypes need MRI or biopsy evidence of hepatic iron.", "strength": "Recommendation", "quality": "See full text"}, {"text": "Assess fibrosis at diagnosis; advanced fibrosis needs surveillance.", "strength": "Recommendation", "quality": "See full text"}], "recNote": "Paraphrased from the abstract.", "citation": "European Association for the Study of the Liver J Hepatol 2022;77(2):479–502", "pmid": "35662478", "doi": "10.1016/j.jhep.2022.03.033", "lastVerified": "2026-12-18", "verification": {"status": "verified", "note": "Bibliographic record and abstract verified in PubMed. Correction: PMID 37770291."}},
    {"id": "aasld-hcc-2023", "topic": "hcc", "alsoTopics": ["onc"], "title": "AASLD Practice Guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma", "org": "American Association for the Study of Liver Diseases (AASLD)", "region": "United States", "year": 2023, "lastUpdate": "December 2023", "status": "current", "supersededBy": "", "scope": "Prevention, diagnosis and treatment of HCC.", "grading": "Practice guidance.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Singal AG, Llovet JM, Yarchoan M, et al. Hepatology 2023;78(6):1922–1965", "pmid": "37199193", "doi": "10.1097/HEP.0000000000000466", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract. Correction: PMID 37843497."}},
    {"id": "easl-preg-2023", "topic": "pliv", "alsoTopics": ["preg"], "title": "EASL Clinical Practice Guidelines on the management of liver diseases in pregnancy", "org": "European Association for the Study of the Liver (EASL)", "region": "Europe", "year": 2023, "lastUpdate": "September 2023", "status": "current", "supersededBy": "", "scope": "Gestational and coincidental liver disease in pregnancy.", "grading": "Graded recommendations.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "European Association for the Study of the Liver J Hepatol 2023;79(3):768–828", "pmid": "37394016", "doi": "10.1016/j.jhep.2023.03.006", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aasld-lteval-2013", "topic": "lt", "title": "Evaluation for liver transplantation in adults: 2013 practice guideline by the American Association for the Study of Liver Diseases and the American Society of Transplantation", "org": "AASLD and American Society of Transplantation", "region": "United States", "year": 2014, "lastUpdate": "March 2014", "status": "current", "supersededBy": "", "scope": "Evaluation for liver transplantation in adults.", "grading": "Practice guideline.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Martin P, DiMartini A, Feng S, et al. Hepatology 2014;59(3):1144–65", "pmid": "24716201", "doi": "10.1002/hep.26972", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aasld-ltlong-2013", "topic": "ltpost", "title": "Long-term management of the successful adult liver transplant: 2012 practice guideline by the American Association for the Study of Liver Diseases and the American Society of Transplantation", "org": "AASLD and American Society of Transplantation", "region": "United States", "year": 2013, "lastUpdate": "January 2013", "status": "current", "supersededBy": "", "scope": "Long-term management of adult liver transplant recipients.", "grading": "Practice guideline.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Lucey MR, Terrault N, Ojo L, et al. Liver Transpl 2013;19(1):3–26", "pmid": "23281277", "doi": "10.1002/lt.23566", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-fll-2024", "topic": "lesion", "title": "ACG Clinical Guideline: Focal Liver Lesions", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2024, "lastUpdate": "July 2024", "status": "current", "supersededBy": "", "scope": "Adenoma, FNH, hemangioma, cystic lesions and polycystic liver disease.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Frenette C, Mendiratta-Lala M, Salgia R, et al. Am J Gastroenterol 2024;119(7):1235–1271", "pmid": "38958301", "doi": "10.14309/ajg.0000000000002857", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "acg-fll-2014", "topic": "lesion", "title": "ACG clinical guideline: the diagnosis and management of focal liver lesions", "org": "American College of Gastroenterology (ACG)", "region": "United States", "year": 2014, "lastUpdate": "September 2014", "status": "superseded", "supersededBy": "acg-fll-2024", "scope": "Focal liver lesions.", "grading": "GRADE.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Marrero JA, Ahn J, Rajender Reddy K, et al. Am J Gastroenterol 2014;109(9):1328–47; quiz 1348", "pmid": "25135008", "doi": "10.1038/ajg.2014.213", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "easl-benign-2016", "topic": "lesion", "title": "EASL Clinical Practice Guidelines on the management of benign liver tumours", "org": "European Association for the Study of the Liver (EASL)", "region": "Europe", "year": 2016, "lastUpdate": "August 2016", "status": "current", "supersededBy": "", "scope": "Benign liver tumours.", "grading": "Graded recommendations.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "European Association for the Study of the Liver (EASL) J Hepatol 2016;65(2):386–98", "pmid": "27085809", "doi": "10.1016/j.jhep.2016.04.001", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "easl-vasc-2016", "topic": "vasc", "alsoTopics": ["pvt"], "title": "EASL Clinical Practice Guidelines: Vascular diseases of the liver", "org": "European Association for the Study of the Liver (EASL)", "region": "Europe", "year": 2016, "lastUpdate": "January 2016", "status": "current", "supersededBy": "", "scope": "Vascular diseases of the liver.", "grading": "Graded recommendations.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "European Association for the Study of the Liver J Hepatol 2016;64(1):179–202", "pmid": "26516032", "doi": "10.1016/j.jhep.2015.07.040", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}},
    {"id": "aga-cirsurg-2019", "topic": "cirsurg", "title": "AGA Clinical Practice Update on Surgical Risk Assessment and Perioperative Management in Cirrhosis: Expert Review", "org": "American Gastroenterological Association (AGA)", "region": "United States", "year": 2019, "lastUpdate": "March 2019", "status": "current", "supersededBy": "", "scope": "Surgical risk assessment and perioperative management in cirrhosis.", "grading": "Expert review.", "recommendations": [], "recNote": "The abstract does not list recommendations. Not reproduced: unverified on this site.", "citation": "Northup PG, Friedman LS, Kamath PS Clin Gastroenterol Hepatol 2019;17(4):595–606", "pmid": "30273751", "doi": "10.1016/j.cgh.2018.09.043", "lastVerified": "2026-12-18", "verification": {"status": "partial", "note": "Bibliographic record and abstract verified in PubMed; recommendation text not in the abstract."}}
  ],

  /* Where societies differ. Each position is taken from the verified guideline text above. */
  differences: {
    gib: [
      { question: "Outpatient management threshold",
        positions: [["acg-2021", "GBS 0–1 (conditional)"], ["esge-2021", "GBS ≤1 (strong, moderate quality); not revised in 2026"], ["intl-2019", "GBS ≤1 may not need hospitalization (conditional)"]] },
      { question: "Red-cell transfusion threshold",
        positions: [["acg-2021", "Hb 7 g/dL"], ["intl-2019", "Hb <80 g/L without cardiovascular disease; higher with cardiovascular disease"]] },
      { question: "Endoscopy timing",
        positions: [["acg-2021", "Within 24 h"], ["esge-2026", "Not ≤6 h or ≤12 h unless hemodynamically unstable despite resuscitation"], ["intl-2019", "Within 24 h"]] },
      { question: "First-line endoscopic therapy for active bleeding (FIa/FIb)",
        positions: [["acg-2021", "Bipolar, heater probe or absolute ethanol (strong); clips, APC, soft monopolar also options; TC-325 suggested for active bleeding"], ["esge-2026", "OTS clip monotherapy suggested as an alternative to combination therapy; hemostatic powders not as first-line monotherapy"], ["intl-2019", "Thermocoagulation or sclerosant (strong), clips suggested; TC-325 only as temporizing therapy"]] },
      { question: "PPI after endoscopic hemostasis",
        positions: [["acg-2021", "High dose, continuous or intermittent, 3 days; then oral twice daily for 2 weeks"], ["esge-2021", "High dose for 72 h; intermittent IV or oral twice daily are alternatives (strong, high)"], ["intl-2019", "IV bolus plus continuous infusion for 3 days (strong); then oral twice daily through 14 days"]] },
      { question: "Pre-endoscopy PPI",
        positions: [["esge-2026", "May be considered, but must not delay endoscopy (suggest)"], ["acg-2012", "May be considered (historical; superseded)"]] }
    ],
    ibd: [
      { question: "Adalimumab as first advanced therapy",
        positions: [["aga-uc-2024", "UC: lower-efficacy option for advanced-therapy-naive patients"], ["aga-cd-2025", "Crohn's: higher-efficacy option for advanced-therapy-naive patients"]] },
      { question: "Upadacitinib (JAK inhibitor)",
        positions: [["aga-uc-2024", "UC: higher efficacy, both naive and after prior advanced therapy"], ["aga-cd-2025", "Crohn's: lower efficacy if naive; higher efficacy after prior advanced therapy"]] },
      { question: "Ustekinumab",
        positions: [["aga-uc-2024", "UC: intermediate efficacy if naive; higher efficacy after prior advanced therapy"], ["aga-cd-2025", "Crohn's: higher efficacy if naive; intermediate efficacy after prior advanced therapy"]] },
      { question: "Vedolizumab",
        positions: [["aga-uc-2024", "UC: recommended over no treatment; higher efficacy if naive, lower after prior advanced therapy"], ["aga-cd-2025", "Crohn's: suggested over no treatment; higher efficacy if naive, lower after prior advanced therapy"]] },
      { question: "Methotrexate",
        positions: [["aga-uc-2024", "UC: suggests against methotrexate monotherapy for induction or maintenance"], ["aga-cd-2025", "Crohn's: suggests subcutaneous methotrexate for induction and maintenance; against oral"]] },
      { question: "Combination with an immunomodulator",
        positions: [["aga-uc-2024", "UC: infliximab, adalimumab or golimumab plus immunomodulator over monotherapy; no recommendation for non-TNF biologics"], ["aga-cd-2025", "Crohn's: infliximab plus thiopurine over infliximab alone, particularly if thiopurine-naive"]] },
      { question: "Early advanced therapy vs step-up",
        positions: [["aga-uc-2024", "UC: early advanced therapy and/or immunomodulator rather than gradual step-up after 5-ASA failure"], ["aga-cd-2025", "Crohn's: initial advanced therapy over step therapy with corticosteroids and/or immunomodulators"]] }
    ],
    panc: [
      { question: "Prophylactic antibiotics",
        positions: [["esge-nec-2018", "Against antibiotic or probiotic prophylaxis (strong, high quality)"], ["aga-nec-2020", "No routine prophylactic antibiotics for sterile necrosis; treat culture-proven or strongly suspected infection"]] },
      { question: "Sampling collections (FNA)",
        positions: [["esge-nec-2018", "Against routine FNA; only if infection is suspected and signs are unclear"], ["aga-nec-2020", "CT-guided FNA unnecessary in most cases"]] },
      { question: "Timing of the first intervention",
        positions: [["esge-nec-2018", "Delay the first intervention for 4 weeks if tolerated (weak, low quality)"], ["aga-nec-2020", "Avoid debridement in the first 2 weeks; optimally delay 4 weeks. Percutaneous drainage may be considered earlier for infected or symptomatic collections"]] },
      { question: "First-line drainage route",
        positions: [["esge-nec-2018", "Endoscopic or percutaneous, by location and local expertise (strong, moderate quality)"], ["aga-nec-2020", "Both appropriate; endoscopic may be preferred because it avoids pancreatocutaneous fistula"]] },
      { question: "Disconnected pancreatic duct",
        positions: [["esge-nec-2018", "Long-term indwelling transluminal plastic stents (strong, low quality)"], ["aga-nec-2020", "Distal pancreatectomy for reasonable operative candidates; insufficient evidence for long-term transenteric stenting"]] }
    ],
    cdi: [
      { question: "First episode",
        positions: [["aga-cdi-2026", "Fidaxomicin favored; vancomycin acceptable"], ["escmid-cdi-2021", "Fidaxomicin preferred when available and feasible"], ["asid-cdi-2025", "Oral vancomycin replaces metronidazole; emerging role for fidaxomicin"]] },
      { question: "Metronidazole",
        positions: [["aga-cdi-2026", "Not outside fulminant disease (then IV, with high-dose vancomycin)"], ["escmid-cdi-2021", "No longer recommended when fidaxomicin or vancomycin are available"], ["asid-cdi-2025", "Replaced by vancomycin for initial infection"]] },
      { question: "First recurrence",
        positions: [["aga-cdi-2026", "Tapering vancomycin or fidaxomicin; consider microbiota restoration if high risk"], ["escmid-cdi-2021", "Fidaxomicin preferred; add bezlotoxumab if fidaxomicin treated the first episode"], ["aga-cdi-ibd-2026", "In IBD: offer microbiome-based therapy after at least 1 recurrence"]] },
      { question: "Second or later recurrence",
        positions: [["aga-cdi-2026", "Offer fecal microbiota-based therapy (approved products or FMT)"], ["escmid-cdi-2021", "FMT or bezlotoxumab with standard antibiotics"], ["aga-fmt-2024", "Select use of fecal microbiota-based therapy after antibiotics (immunocompetent); against in severe immunocompromise"]] },
      { question: "Bezlotoxumab",
        positions: [["aga-cdi-2026", "Not addressed in the abstract"], ["escmid-cdi-2021", "With antibiotics for recurrence; ancillary to vancomycin in high-risk episodes without fidaxomicin"]] },
      { question: "Severe or fulminant infection not responding",
        positions: [["aga-cdi-2026", "High-dose vancomycin plus IV metronidazole (rectal vancomycin if ileus); consider multi-dose FMT by lower endoscopy"], ["aga-fmt-2024", "Select use of conventional FMT"]] }
    ],
    gerd: [
      { question: "Nondysplastic Barrett's surveillance",
        positions: [["aga-be-surv-2025", "Conditional recommendation in favor of surveillance"], ["esge-be-2023", "Every 5 years (1–<3 cm) or 3 years (3–<10 cm); ≥10 cm to an expert center"], ["aga-be-tech-2022", "Every 3 to 5 years"]] },
      { question: "Columnar-lined esophagus <1 cm",
        positions: [["aga-be-surv-2025", "Conditional recommendation against surveillance"], ["esge-be-2023", "No routine biopsies or surveillance"]] },
      { question: "Low-grade dysplasia",
        positions: [["aga-eet-be-2024", "Conditional for eradication; surveillance a reasonable choice"], ["esge-be-2023", "Offer ablation if on ≥2 endoscopies and confirmed by a second pathologist (strong)"], ["acg-be-2022", "Endoscopic eradication therapy recommended"]] },
      { question: "PPI in Barrett's",
        positions: [["aga-be-surv-2025", "Daily PPI to prevent progression (conditional)"], ["aga-be-tech-2022", "At least daily PPI for all patients"], ["aga-ppi-2022", "Generally do not de-prescribe"]] },
      { question: "P-CABs (vonoprazan)",
        positions: [["aga-pcab-2024", "Not first line for NERD or LA A/B; option for LA C/D or failure of twice-daily PPI"], ["italian-gerd-2025", "Voted in favor for refractory GERD"]] },
      { question: "Endoscopic antireflux procedures",
        positions: [["asge-gerd-2025", "Suggests TIF for hernia ≤2 cm, Hill I–II; cTIF or surgery for larger hernias"], ["aga-gerd-2022", "TIF effective in carefully selected patients"], ["italian-gerd-2025", "Against MUSE, Stretta and anti-reflux mucosectomy outside trials"]] }
    ],
    "ida": [{"question": "First small-bowel test", "positions": [["esge-sb-2022", "Capsule endoscopy first line (strong)"], ["acg-sbb-2015", "Capsule first line; before deep enteroscopy"], ["bsg-ida-2021", "Capsule for recurrent or refractory IDA after bidirectional endoscopy"]]}, {"question": "Second-look endoscopy before capsule", "positions": [["esge-sb-2022", "Not routinely (strong, low quality)"], ["acg-sbb-2015", "Can be performed if indicated"]]}],
    "achal": [{"question": "Type I/II achalasia", "positions": [["aga-poem-2024", "POEM, Heller or dilation by shared decision"], ["sages-poem-2024", "POEM (with PPI) or Heller with fundoplication; POEM over dilation"]]}, {"question": "Type III achalasia", "positions": [["aga-poem-2024", "POEM preferred"], ["sages-poem-2024", "POEM favored over Heller (conditional)"]]}],
    "gp": [{"question": "Tricyclic antidepressants", "positions": [["aga-gp-2025", "Against nortriptyline first line in gastroparesis"], ["acg-cag-dys-2017", "TCA after PPI in functional dyspepsia"]]}],
    "pud": [{"question": "P-CABs to prevent ulcers", "positions": [["jsge-pud-2020", "Vonoprazan suggested for prevention on NSAIDs; PPI or vonoprazan recommended on low-dose aspirin"], ["aga-pcab-2024", "Not first line for treating or preventing peptic ulcer disease"]]}, {"question": "H. pylori first-line acid suppression", "positions": [["jsge-pud-2020", "Vonoprazan with antibiotics"], ["aga-pcab-2024", "P-CABs in place of PPIs for most patients"]]}],
    "hp": [{"question": "Empiric first-line regimen", "positions": [["acg-hp-2024", "14-day bismuth quadruple preferred; rifabutin triple or P-CAB dual as alternatives"], ["china-hp-2022", "Bismuth quadruple preferred; high-dose dual equally effective"], ["jsge-pud-2020", "Vonoprazan with antibiotics first line"]]}, {"question": "Clarithromycin-based regimens", "positions": [["acg-hp-2024", "Salvage only with confirmed susceptibility"], ["acg-hp-2017", "Triple only where resistance is low (superseded)"]]}],
    "gpre": [{"question": "Screening without symptoms", "positions": [["maps-3", "High-risk regions every 2–3 years; not in low-risk regions"], ["aga-gcscreen-2025", "Consider in identifiable US high-risk groups"], ["acg-gpmc-2025", "Insufficient evidence in US high-risk populations"], ["bsg-gc-2019", "Not in a low-risk population such as the UK"]]}, {"question": "Surveillance interval", "positions": [["acg-gpmc-2025", "Typically every 3 years if high risk of progression"], ["bsg-gc-2019", "Every 3 years for extensive atrophy or metaplasia"]]}],
    "cel": [{"question": "No-biopsy diagnosis", "positions": [["espghan-cel-2020", "Children: tTG ≥10× ULN + EMA on a second sample"], ["acg-cel-2023", "Suggested only in selected children; biopsy in most patients"], ["aga-cel-dx-2019", "PPV near 100% with tTG >10× ULN + EMA; adults may still need EGD"]]}]
  },

  /* Optional per-topic heading/note for the comparison table (defaults: "Where societies differ"). */
  diffMeta: {
    ibd: { title: "How AGA positions drugs in UC vs Crohn's disease",
           note: "The two AGA living guidelines are the only IBD guidelines whose PubMed abstracts list recommendations, so this table compares UC and Crohn's guidance within AGA. ECCO and ACG positions are not reproduced, so cross-society differences are not shown." },
    panc: { title: "Necrotizing pancreatitis: ESGE 2018 vs AGA 2020",
            note: "These are the only acute pancreatitis guidelines whose PubMed abstracts list their recommendations, so this table compares them on necrotizing pancreatitis. IAP 2025, ACG 2024 and iLATAM 2026 positions are not reproduced." },
    cdi: { title: "How guidelines differ on treating C. difficile",
           note: "Compares guidelines whose PubMed abstracts state their positions: AGA 2026 (adults and IBD), AGA 2024 on microbiota therapies, ESCMID 2021 and ASID 2025. IDSA/SHEA 2021, ACG 2021 and BSG/HIS 2024 positions are not reproduced." },
    gerd: { title: "How guidelines differ on GERD and Barrett's esophagus",
           note: "Compares guidelines whose PubMed abstracts state their positions: AGA 2022–2025 guidelines and practice updates, ESGE 2023, ACG 2022 (Barrett's), ASGE 2025 and the Italian 2025 consensus. ACG 2022 (GERD) and Seoul 2025 positions are not reproduced." },
    "ida": {"title": "How guidelines differ on small-bowel bleeding", "note": "Compares positions stated in PubMed abstracts: ESGE 2022, ACG 2015 and BSG 2021. AGA 2020 has no abstract and is not compared."},
    "achal": {"title": "How guidelines differ on achalasia treatment", "note": "Compares AGA 2024 and SAGES 2024, whose abstracts state positions. ACG, ASGE and UEG/ESNM 2020 abstracts do not list recommendations."},
    "gp": {"title": "Where guidance differs: gastroparesis vs functional dyspepsia", "note": "Contrasts positions stated in PubMed abstracts of AGA 2025 (gastroparesis) and ACG/CAG 2017 (dyspepsia). ACG 2022 and BSG 2022 abstracts do not list recommendations."},
    "pud": {"title": "Where guidance differs: acid suppression in peptic ulcer disease", "note": "Contrasts positions stated in PubMed abstracts of JSGE 2020 and the AGA 2024 P-CAB clinical practice update. Bleeding-ulcer guidance (ESGE 2026, ACG 2021) is shared with the GI bleeding topic."},
    "hp": {"title": "Where guidance differs: H. pylori treatment", "note": "Contrasts positions stated in PubMed abstracts of ACG 2024, the 2022 Chinese guideline and JSGE 2020. Maastricht VI and WGO abstracts do not list individual statements."},
    "gpre": {"title": "Where guidance differs: gastric cancer screening and surveillance", "note": "Contrasts positions stated in PubMed abstracts of MAPS III 2025, ACG 2025, the AGA 2025 clinical practice update and BSG 2019. The AGA 2020 guideline has no PubMed abstract."},
    "cel": {"title": "Where guidance differs: diagnosis without biopsy", "note": "Contrasts positions stated in PubMed abstracts of ESPGHAN 2020, ACG 2023 and the AGA 2019 clinical practice update."}
  }
};
