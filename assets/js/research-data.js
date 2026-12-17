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
    }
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
    }
  ],

  guidelines: [
    {
      id: "esge-2026", topic: "gib",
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
      id: "acg-2021", topic: "gib",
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
      id: "baveno-8", topic: "gib",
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
      id: "aasld-2024", topic: "gib",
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
    }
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
    ]
  }
};
