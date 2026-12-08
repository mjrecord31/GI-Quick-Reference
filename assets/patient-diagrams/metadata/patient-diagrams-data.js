/*
 * Patient Education Diagrams: catalog data
 * ========================================
 * The diagram gallery on patient-diagrams.html is built entirely from this list.
 *
 * TO ADD A DIAGRAM
 *   1. Put the PDF in       assets/patient-diagrams/pdf/
 *   2. Put a thumbnail in   assets/patient-diagrams/thumbnails/   (PNG/JPG/SVG, about 4:3; 640 x 480 works well)
 *   3. Add one object below. That is all: cards, search, filters, favorites and
 *      "recently used" pick it up automatically.
 *
 * FIELDS
 *   id           unique, lowercase-with-dashes; also the card's #anchor and the localStorage key for favorites
 *   title        card title
 *   category     must match a category in CATEGORIES (patient-library.js) to get its own filter button;
 *                new categories can be added there
 *   description  one or two sentences shown on the card and searched
 *   thumbnail    path to the preview image; leave "" to show a placeholder
 *   pdf          path to the printable PDF; leave "" while the PDF is not ready (buttons are disabled)
 *   pdfBlank     optional: the same diagram with labels off (blank template). When present the card
 *                shows a "Labels" switch and Open / Download / Print use whichever version is chosen
 *   thumbnailBlank optional: preview of the blank version
 *   svg          optional: line drawing used as the base layer by the planned "Draw Online" canvas
 *   tags         optional: extra search words (e.g. ["GERD", "heartburn"])
 *   status       "ready" or "placeholder"
 *
 * Drawn diagrams can be regenerated with tools/patient-diagrams/build.py.
 */
const patientDiagrams = [
  {
    id: "esophagus-anatomy",
    title: "Esophagus Anatomy",
    category: "Upper GI",
    description: "Throat to stomach: upper and lower sphincters and where the esophagus passes through the diaphragm.",
    thumbnail: "assets/patient-diagrams/thumbnails/esophagus-anatomy.png",
    pdf: "assets/patient-diagrams/pdf/esophagus-anatomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/esophagus-anatomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/esophagus-anatomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/esophagus-anatomy.svg",
    tags: ["swallowing", "dysphagia", "food pipe", "LES", "UES"],
    status: "ready"
  },
  {
    id: "stomach-anatomy",
    title: "Stomach Anatomy",
    category: "Upper GI",
    description: "Fundus, body, antrum and pylorus, with the lesser and greater curvatures and the start of the duodenum.",
    thumbnail: "assets/patient-diagrams/thumbnails/stomach-anatomy.png",
    pdf: "assets/patient-diagrams/pdf/stomach-anatomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/stomach-anatomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/stomach-anatomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/stomach-anatomy.svg",
    tags: ["ulcer", "gastritis", "pylorus", "gastric"],
    status: "ready"
  },
  {
    id: "gerd-anatomy",
    title: "GERD Anatomy",
    category: "Upper GI",
    description: "How a weak lower esophageal sphincter lets stomach acid flow back up into the esophagus.",
    thumbnail: "assets/patient-diagrams/thumbnails/gerd-anatomy.png",
    pdf: "assets/patient-diagrams/pdf/gerd-anatomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/gerd-anatomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/gerd-anatomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/gerd-anatomy.svg",
    tags: ["reflux", "heartburn", "acid", "GERD", "LES"],
    status: "ready"
  },
  {
    id: "hiatal-hernia",
    title: "Hiatal Hernia",
    category: "Upper GI",
    description: "Part of the stomach pushed up through a widened opening in the diaphragm into the chest.",
    thumbnail: "assets/patient-diagrams/thumbnails/hiatal-hernia.png",
    pdf: "assets/patient-diagrams/pdf/hiatal-hernia.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/hiatal-hernia-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/hiatal-hernia-blank.pdf",
    svg: "assets/patient-diagrams/svg/hiatal-hernia.svg",
    tags: ["hernia", "reflux", "diaphragm", "hiatus"],
    status: "ready"
  },
  {
    id: "upper-endoscopy",
    title: "Upper Endoscopy Anatomy",
    category: "Upper GI",
    description: "Path of the scope during an EGD: mouth, esophagus, stomach and duodenum.",
    thumbnail: "assets/patient-diagrams/thumbnails/upper-endoscopy.png",
    pdf: "assets/patient-diagrams/pdf/upper-endoscopy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/upper-endoscopy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/upper-endoscopy-blank.pdf",
    svg: "assets/patient-diagrams/svg/upper-endoscopy.svg",
    tags: ["EGD", "endoscopy", "scope", "procedure"],
    status: "ready"
  },
  {
    id: "liver-anatomy",
    title: "Liver Anatomy",
    category: "Hepatobiliary",
    description: "Right and left lobes, falciform ligament, gallbladder, portal vein, hepatic veins and IVC.",
    thumbnail: "assets/patient-diagrams/thumbnails/liver-anatomy.png",
    pdf: "assets/patient-diagrams/pdf/liver-anatomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/liver-anatomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/liver-anatomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/liver-anatomy.svg",
    tags: ["hepatic", "cirrhosis", "portal vein", "IVC"],
    status: "ready"
  },
  {
    id: "biliary-tree",
    title: "Biliary Tree",
    category: "Hepatobiliary",
    description: "Hepatic ducts, cystic duct, gallbladder and common bile duct, which passes behind the duodenal bulb and joins the pancreatic duct at the ampulla in the 2nd part of the duodenum.",
    thumbnail: "assets/patient-diagrams/thumbnails/biliary-tree.png",
    pdf: "assets/patient-diagrams/pdf/biliary-tree.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/biliary-tree-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/biliary-tree-blank.pdf",
    svg: "assets/patient-diagrams/svg/biliary-tree.svg",
    tags: ["bile duct", "CBD", "common bile duct", "gallstones", "choledocholithiasis"],
    status: "ready"
  },
  {
    id: "gallbladder",
    title: "Gallbladder",
    category: "Hepatobiliary",
    description: "Fundus, body and neck of the gallbladder with the cystic, common hepatic and common bile ducts.",
    thumbnail: "assets/patient-diagrams/thumbnails/gallbladder.png",
    pdf: "assets/patient-diagrams/pdf/gallbladder.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/gallbladder-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/gallbladder-blank.pdf",
    svg: "assets/patient-diagrams/svg/gallbladder.svg",
    tags: ["cholecystitis", "gallstones", "cystic duct", "cholecystectomy"],
    status: "ready"
  },
  {
    id: "ercp-anatomy",
    title: "ERCP Anatomy",
    category: "Hepatobiliary",
    description: "Duodenoscope at the papilla with a catheter passed into the bile duct; shows the pancreatic duct.",
    thumbnail: "assets/patient-diagrams/thumbnails/ercp-anatomy.png",
    pdf: "assets/patient-diagrams/pdf/ercp-anatomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/ercp-anatomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/ercp-anatomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/ercp-anatomy.svg",
    tags: ["ERCP", "papilla", "stent", "sphincterotomy", "procedure"],
    status: "ready"
  },
  {
    id: "pancreatic-anatomy",
    title: "Pancreatic Anatomy",
    category: "Pancreas",
    description: "Head, neck, body, tail and uncinate process, cradled by the duodenum, with the spleen and SMA/SMV.",
    thumbnail: "assets/patient-diagrams/thumbnails/pancreatic-anatomy.png",
    pdf: "assets/patient-diagrams/pdf/pancreatic-anatomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/pancreatic-anatomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/pancreatic-anatomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/pancreatic-anatomy.svg",
    tags: ["pancreas", "pancreatitis", "spleen", "SMA", "SMV"],
    status: "ready"
  },
  {
    id: "pancreatic-duct",
    title: "Pancreatic Duct Anatomy",
    category: "Pancreas",
    description: "Main and accessory pancreatic ducts, common bile duct, and the major and minor papillae.",
    thumbnail: "assets/patient-diagrams/thumbnails/pancreatic-duct.png",
    pdf: "assets/patient-diagrams/pdf/pancreatic-duct.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/pancreatic-duct-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/pancreatic-duct-blank.pdf",
    svg: "assets/patient-diagrams/svg/pancreatic-duct.svg",
    tags: ["pancreas", "duct of Wirsung", "Santorini", "pancreas divisum", "papilla"],
    status: "ready"
  },
  {
    id: "small-intestine",
    title: "Small Intestine Anatomy",
    category: "Small Bowel",
    description: "Duodenum, jejunum and ileum from the stomach to the ileocecal valve, framed by the colon.",
    thumbnail: "assets/patient-diagrams/thumbnails/small-intestine.png",
    pdf: "assets/patient-diagrams/pdf/small-intestine.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/small-intestine-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/small-intestine-blank.pdf",
    svg: "assets/patient-diagrams/svg/small-intestine.svg",
    tags: ["small bowel", "jejunum", "ileum", "duodenum"],
    status: "ready"
  },
  {
    id: "celiac-disease",
    title: "Celiac Disease Template",
    category: "Small Bowel",
    description: "Healthy villi beside the flattened villi, deeper crypts and inflammation of celiac disease.",
    thumbnail: "assets/patient-diagrams/thumbnails/celiac-disease.png",
    pdf: "assets/patient-diagrams/pdf/celiac-disease.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/celiac-disease-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/celiac-disease-blank.pdf",
    svg: "assets/patient-diagrams/svg/celiac-disease.svg",
    tags: ["celiac", "gluten", "villi", "villous atrophy", "sprue"],
    status: "ready"
  },
  {
    id: "crohn-small-bowel",
    title: "Crohn Disease Small Bowel Template",
    category: "Small Bowel",
    description: "Inflamed segments with skip areas, a stricture and a fistula between loops.",
    thumbnail: "assets/patient-diagrams/thumbnails/crohn-small-bowel.png",
    pdf: "assets/patient-diagrams/pdf/crohn-small-bowel.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/crohn-small-bowel-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/crohn-small-bowel-blank.pdf",
    svg: "assets/patient-diagrams/svg/crohn-small-bowel.svg",
    tags: ["Crohn", "IBD", "stricture", "fistula", "inflammatory bowel disease"],
    status: "ready"
  },
  {
    id: "colon-anatomy",
    title: "Colon Anatomy",
    category: "Colon",
    description: "Cecum and appendix through the ascending, transverse, descending and sigmoid colon to the rectum.",
    thumbnail: "assets/patient-diagrams/thumbnails/colon-anatomy.png",
    pdf: "assets/patient-diagrams/pdf/colon-anatomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/colon-anatomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/colon-anatomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/colon-anatomy.svg",
    tags: ["large intestine", "large bowel", "cecum", "sigmoid"],
    status: "ready"
  },
  {
    id: "diverticulosis",
    title: "Diverticulosis Template",
    category: "Colon",
    description: "Small pouches in the colon wall, most often in the sigmoid colon.",
    thumbnail: "assets/patient-diagrams/thumbnails/diverticulosis.png",
    pdf: "assets/patient-diagrams/pdf/diverticulosis.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/diverticulosis-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/diverticulosis-blank.pdf",
    svg: "assets/patient-diagrams/svg/diverticulosis.svg",
    tags: ["diverticula", "diverticulitis", "sigmoid"],
    status: "ready"
  },
  {
    id: "colon-polyp-map",
    title: "Colon Polyp Location Map",
    category: "Colon",
    description: "Numbered colon segments with approximate distances from the anal opening, to mark where polyps were found.",
    thumbnail: "assets/patient-diagrams/thumbnails/colon-polyp-map.png",
    pdf: "assets/patient-diagrams/pdf/colon-polyp-map.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/colon-polyp-map-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/colon-polyp-map-blank.pdf",
    svg: "assets/patient-diagrams/svg/colon-polyp-map.svg",
    tags: ["polyp", "polypectomy", "adenoma", "colonoscopy", "report"],
    status: "ready"
  },
  {
    id: "colonoscopy-anatomy",
    title: "Colonoscopy Anatomy",
    category: "Colon",
    description: "Path of the colonoscope from the anus around to the cecum and terminal ileum.",
    thumbnail: "assets/patient-diagrams/thumbnails/colonoscopy-anatomy.png",
    pdf: "assets/patient-diagrams/pdf/colonoscopy-anatomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/colonoscopy-anatomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/colonoscopy-anatomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/colonoscopy-anatomy.svg",
    tags: ["colonoscopy", "scope", "screening", "procedure"],
    status: "ready"
  },
  {
    id: "rectum-anus",
    title: "Rectum and Anus",
    category: "Rectum and Pelvic Floor",
    description: "Rectum, anal canal, dentate line, internal and external sphincters and pelvic floor muscle.",
    thumbnail: "assets/patient-diagrams/thumbnails/rectum-anus.png",
    pdf: "assets/patient-diagrams/pdf/rectum-anus.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/rectum-anus-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/rectum-anus-blank.pdf",
    svg: "assets/patient-diagrams/svg/rectum-anus.svg",
    tags: ["anal canal", "sphincter", "dentate line"],
    status: "ready"
  },
  {
    id: "hemorrhoids",
    title: "Hemorrhoid Template",
    category: "Rectum and Pelvic Floor",
    description: "Internal and external hemorrhoids on a side view, plus a clock-face map to mark locations.",
    thumbnail: "assets/patient-diagrams/thumbnails/hemorrhoids.png",
    pdf: "assets/patient-diagrams/pdf/hemorrhoids.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/hemorrhoids-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/hemorrhoids-blank.pdf",
    svg: "assets/patient-diagrams/svg/hemorrhoids.svg",
    tags: ["hemorrhoid", "piles", "bleeding", "banding"],
    status: "ready"
  },
  {
    id: "pelvic-floor",
    title: "Pelvic Floor Anatomy",
    category: "Rectum and Pelvic Floor",
    description: "Side view of the bladder, rectum, puborectalis sling, anorectal angle and pelvic floor muscles.",
    thumbnail: "assets/patient-diagrams/thumbnails/pelvic-floor.png",
    pdf: "assets/patient-diagrams/pdf/pelvic-floor.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/pelvic-floor-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/pelvic-floor-blank.pdf",
    svg: "assets/patient-diagrams/svg/pelvic-floor.svg",
    tags: ["pelvic floor", "dyssynergia", "constipation", "puborectalis", "incontinence"],
    status: "ready"
  },

  // ---- Lines, drains and tubes; ostomies
  {
    id: "ng-tube",
    title: "Nasogastric (NG) Tube",
    category: "Lines, Drains and Tubes",
    description: "Tube through the nose and esophagus into the stomach, for suction (drainage) or feeding.",
    thumbnail: "assets/patient-diagrams/thumbnails/ng-tube.png",
    pdf: "assets/patient-diagrams/pdf/ng-tube.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/ng-tube-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/ng-tube-blank.pdf",
    svg: "assets/patient-diagrams/svg/ng-tube.svg",
    tags: ["NG tube", "nasogastric", "Salem sump", "decompression", "feeding tube", "lines drains tubes"],
    status: "ready"
  },
  {
    id: "nasoenteric-tube",
    title: "Nasoenteric Feeding Tube (NJ / Dobhoff)",
    category: "Lines, Drains and Tubes",
    description: "Thin feeding tube through the nose and stomach, past the pylorus, with its tip in the small intestine.",
    thumbnail: "assets/patient-diagrams/thumbnails/nasoenteric-tube.png",
    pdf: "assets/patient-diagrams/pdf/nasoenteric-tube.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/nasoenteric-tube-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/nasoenteric-tube-blank.pdf",
    svg: "assets/patient-diagrams/svg/nasoenteric-tube.svg",
    tags: ["NJ tube", "Dobhoff", "post-pyloric", "nasojejunal", "feeding tube", "enteral nutrition"],
    status: "ready"
  },
  {
    id: "peg-tube",
    title: "PEG Tube (Gastrostomy)",
    category: "Lines, Drains and Tubes",
    description: "Feeding tube through the belly wall into the stomach: where it sits, plus a cross-section of the bumper and bolster.",
    thumbnail: "assets/patient-diagrams/thumbnails/peg-tube.png",
    pdf: "assets/patient-diagrams/pdf/peg-tube.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/peg-tube-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/peg-tube-blank.pdf",
    svg: "assets/patient-diagrams/svg/peg-tube.svg",
    tags: ["PEG", "G-tube", "gastrostomy", "feeding tube", "bumper", "bolster"],
    status: "ready"
  },
  {
    id: "gastrostomy-button",
    title: "Low-Profile Gastrostomy Button",
    category: "Lines, Drains and Tubes",
    description: "Balloon button in cross-section: feeding and balloon ports, extension set, and the water-filled balloon.",
    thumbnail: "assets/patient-diagrams/thumbnails/gastrostomy-button.png",
    pdf: "assets/patient-diagrams/pdf/gastrostomy-button.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/gastrostomy-button-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/gastrostomy-button-blank.pdf",
    svg: "assets/patient-diagrams/svg/gastrostomy-button.svg",
    tags: ["MIC-KEY", "button", "low profile", "balloon G-tube", "gastrostomy", "feeding tube"],
    status: "ready"
  },
  {
    id: "gj-tube",
    title: "Gastrojejunostomy (GJ) Tube",
    category: "Lines, Drains and Tubes",
    description: "One tube with two ports: G port drains the stomach, J port feeds through an inner tube into the jejunum.",
    thumbnail: "assets/patient-diagrams/thumbnails/gj-tube.png",
    pdf: "assets/patient-diagrams/pdf/gj-tube.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/gj-tube-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/gj-tube-blank.pdf",
    svg: "assets/patient-diagrams/svg/gj-tube.svg",
    tags: ["GJ tube", "PEG-J", "jejunal feeding", "gastrojejunostomy", "feeding tube"],
    status: "ready"
  },
  {
    id: "esophageal-stent",
    title: "Esophageal Stent",
    category: "Lines, Drains and Tubes",
    description: "Self-expanding metal mesh stent holding open a narrowed esophagus, with flared ends.",
    thumbnail: "assets/patient-diagrams/thumbnails/esophageal-stent.png",
    pdf: "assets/patient-diagrams/pdf/esophageal-stent.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/esophageal-stent-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/esophageal-stent-blank.pdf",
    svg: "assets/patient-diagrams/svg/esophageal-stent.svg",
    tags: ["SEMS", "stent", "esophageal cancer", "stricture", "dysphagia"],
    status: "ready"
  },
  {
    id: "biliary-stent",
    title: "Biliary and Pancreatic Stents",
    category: "Lines, Drains and Tubes",
    description: "ERCP stents in the common bile duct and pancreatic duct, ending in the duodenum.",
    thumbnail: "assets/patient-diagrams/thumbnails/biliary-stent.png",
    pdf: "assets/patient-diagrams/pdf/biliary-stent.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/biliary-stent-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/biliary-stent-blank.pdf",
    svg: "assets/patient-diagrams/svg/biliary-stent.svg",
    tags: ["ERCP", "stent", "plastic stent", "metal stent", "CBD", "pancreatic stent"],
    status: "ready"
  },
  {
    id: "biliary-drain",
    title: "Percutaneous Biliary Drain (PTBD)",
    category: "Lines, Drains and Tubes",
    description: "Drain through the skin and liver into the bile ducts, curled tip in the intestine, draining to a bag.",
    thumbnail: "assets/patient-diagrams/thumbnails/biliary-drain.png",
    pdf: "assets/patient-diagrams/pdf/biliary-drain.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/biliary-drain-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/biliary-drain-blank.pdf",
    svg: "assets/patient-diagrams/svg/biliary-drain.svg",
    tags: ["PTBD", "PTC", "biliary drain", "internal external drain", "IR drain"],
    status: "ready"
  },
  {
    id: "cholecystostomy-tube",
    title: "Cholecystostomy Tube",
    category: "Lines, Drains and Tubes",
    description: "Drain through the skin and liver edge into the gallbladder, with a curled tip.",
    thumbnail: "assets/patient-diagrams/thumbnails/cholecystostomy-tube.png",
    pdf: "assets/patient-diagrams/pdf/cholecystostomy-tube.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/cholecystostomy-tube-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/cholecystostomy-tube-blank.pdf",
    svg: "assets/patient-diagrams/svg/cholecystostomy-tube.svg",
    tags: ["cholecystostomy", "perc chole", "gallbladder drain", "cholecystitis", "IR drain"],
    status: "ready"
  },
  {
    id: "tips",
    title: "TIPS (Liver Shunt)",
    category: "Lines, Drains and Tubes",
    description: "Stent through the liver connecting the portal vein to a hepatic vein to lower portal pressure.",
    thumbnail: "assets/patient-diagrams/thumbnails/tips.png",
    pdf: "assets/patient-diagrams/pdf/tips.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/tips-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/tips-blank.pdf",
    svg: "assets/patient-diagrams/svg/tips.svg",
    tags: ["TIPS", "shunt", "portal hypertension", "varices", "ascites", "cirrhosis"],
    status: "ready"
  },
  {
    id: "peritoneal-catheter",
    title: "Paracentesis and Tunneled Peritoneal Drain",
    category: "Lines, Drains and Tubes",
    description: "Ascites with the usual paracentesis site and a tunneled drain: exit site, tunnel, cuff and valve.",
    thumbnail: "assets/patient-diagrams/thumbnails/peritoneal-catheter.png",
    pdf: "assets/patient-diagrams/pdf/peritoneal-catheter.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/peritoneal-catheter-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/peritoneal-catheter-blank.pdf",
    svg: "assets/patient-diagrams/svg/peritoneal-catheter.svg",
    tags: ["paracentesis", "PleurX", "tunneled peritoneal catheter", "ascites", "drain"],
    status: "ready"
  },
  {
    id: "rectal-tube",
    title: "Rectal Tube / Fecal Management System",
    category: "Lines, Drains and Tubes",
    description: "Soft catheter through the anal canal held by a balloon in the rectum, draining to a bag.",
    thumbnail: "assets/patient-diagrams/thumbnails/rectal-tube.png",
    pdf: "assets/patient-diagrams/pdf/rectal-tube.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/rectal-tube-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/rectal-tube-blank.pdf",
    svg: "assets/patient-diagrams/svg/rectal-tube.svg",
    tags: ["Flexi-Seal", "fecal management system", "rectal tube", "diarrhea", "incontinence"],
    status: "ready"
  },
  {
    id: "picc-line",
    title: "PICC Line (IV Nutrition)",
    category: "Lines, Drains and Tubes",
    description: "Catheter from an upper-arm vein to the large vein near the heart, used for TPN and IV medicines.",
    thumbnail: "assets/patient-diagrams/thumbnails/picc-line.png",
    pdf: "assets/patient-diagrams/pdf/picc-line.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/picc-line-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/picc-line-blank.pdf",
    svg: "assets/patient-diagrams/svg/picc-line.svg",
    tags: ["PICC", "TPN", "parenteral nutrition", "IV access", "central line", "line"],
    status: "ready"
  },
  {
    id: "central-line-port",
    title: "Tunneled Central Line and Implanted Port",
    category: "Lines, Drains and Tubes",
    description: "Tunneled line entering the neck vein with a chest exit site, and a port implanted under the skin.",
    thumbnail: "assets/patient-diagrams/thumbnails/central-line-port.png",
    pdf: "assets/patient-diagrams/pdf/central-line-port.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/central-line-port-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/central-line-port-blank.pdf",
    svg: "assets/patient-diagrams/svg/central-line-port.svg",
    tags: ["Hickman", "tunneled line", "port", "Port-a-Cath", "TPN", "central venous catheter", "line"],
    status: "ready"
  },
  {
    id: "colostomy",
    title: "Colostomy",
    category: "Ostomies",
    description: "End of the colon brought out through the belly as a stoma with a pouch; the rectum is closed or removed.",
    thumbnail: "assets/patient-diagrams/thumbnails/colostomy.png",
    pdf: "assets/patient-diagrams/pdf/colostomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/colostomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/colostomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/colostomy.svg",
    tags: ["colostomy", "stoma", "ostomy", "pouch", "Hartmann"],
    status: "ready"
  },
  {
    id: "ileostomy",
    title: "Ileostomy",
    category: "Ostomies",
    description: "End of the small intestine (ileum) brought out on the lower right belly as a stoma with a pouch.",
    thumbnail: "assets/patient-diagrams/thumbnails/ileostomy.png",
    pdf: "assets/patient-diagrams/pdf/ileostomy.pdf",
    thumbnailBlank: "assets/patient-diagrams/thumbnails/ileostomy-blank.png",
    pdfBlank: "assets/patient-diagrams/pdf/ileostomy-blank.pdf",
    svg: "assets/patient-diagrams/svg/ileostomy.svg",
    tags: ["ileostomy", "stoma", "ostomy", "pouch", "IBD", "colectomy"],
    status: "ready"
  }
];

window.patientDiagrams = patientDiagrams;
