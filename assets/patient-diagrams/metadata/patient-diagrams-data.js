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
    svg: "assets/patient-diagrams/svg/liver-anatomy.svg",
    tags: ["hepatic", "cirrhosis", "portal vein", "IVC"],
    status: "ready"
  },
  {
    id: "biliary-tree",
    title: "Biliary Tree",
    category: "Hepatobiliary",
    description: "Hepatic ducts, cystic duct, gallbladder and common bile duct draining at the ampulla.",
    thumbnail: "assets/patient-diagrams/thumbnails/biliary-tree.png",
    pdf: "assets/patient-diagrams/pdf/biliary-tree.pdf",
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
    svg: "assets/patient-diagrams/svg/diverticulosis.svg",
    tags: ["diverticula", "diverticulitis", "sigmoid"],
    status: "ready"
  },
  {
    id: "colon-polyp-map",
    title: "Colon Polyp Location Map",
    category: "Colon",
    description: "Numbered colon segments with approximate distances and a table to record polyp size and location.",
    thumbnail: "assets/patient-diagrams/thumbnails/colon-polyp-map.png",
    pdf: "assets/patient-diagrams/pdf/colon-polyp-map.pdf",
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
    svg: "assets/patient-diagrams/svg/pelvic-floor.svg",
    tags: ["pelvic floor", "dyssynergia", "constipation", "puborectalis", "incontinence"],
    status: "ready"
  }
];

window.patientDiagrams = patientDiagrams;
