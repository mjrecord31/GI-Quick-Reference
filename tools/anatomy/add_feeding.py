#!/usr/bin/env python3
"""Add more enteral-access procedures to the surgical anatomy explorer.

Button gastrostomy, IR gastrojejunostomy, venting gastrostomy, dual-lumen
nasogastric-jejunal tube, laparoscopic gastrostomy, PTEG, EUS-assisted jejunal
access and the antegrade continence enema (Malone / cecostomy).

Idempotent: shapes and views are replaced by id.
    python3 tools/anatomy/add_feeding.py
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
PAGE = ROOT / 'anatomy.html'


def bez(p0, p1, p2, p3, t):
    u = 1 - t
    return [round(u**3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t**3 * d) for a, b, c, d in zip(p0, p1, p2, p3)]


# gastric side-holes of the dual-lumen tube sit on the NJ tube's course through the stomach
_ports = [bez((346, 92), (348, 118), (405, 110), (438, 138), .55), bez((346, 92), (348, 118), (405, 110), (438, 138), .85),
          bez((438, 138), (474, 170), (470, 226), (424, 242), .2)]

BASE = {
    # low-profile balloon button
    'btnStem': {'d': 'M456 176 L520 176', 'w': 6},
    'btnHead': {'d': 'M522 164 L522 188', 'w': 9},
    'btnPort': {'d': 'M526 176 L538 176', 'w': 6},
    # venting gastrostomy
    'mboImplants': {'type': 'dots', 'pts': [[300, 436], [232, 434], [430, 396], [396, 350], [170, 440]], 'r': 6},
    'ventTube': {'d': 'M458 176 L530 176 C538 176 540 182 540 192 L540 240', 'w': 5},
    # dual-lumen nasogastric-jejunal tube
    'ngjPorts': {'type': 'dots', 'pts': _ports, 'r': 3.5},
    # laparoscopic gastrostomy
    'lapPexy': {'type': 'staple', 'd': 'M464 160 L512 160 M464 192 L512 192'},
    'lapPorts': {'d': 'M498 92 L528 92 M498 300 L528 300', 'w': 4},
    # PTEG
    'neckSkin': {'d': 'M262 0 L262 22', 'w': 3},
    'ptegTube': {'d': 'M248 10 L300 10 C324 10 340 16 344 30 L346 94 C350 114 392 116 420 126 C434 132 442 140 446 148', 'w': 4},
    'ptegTip': {'type': 'dots', 'pts': [[446, 148]], 'r': 4},
    # EUS-assisted jejunal access: PEG whose jejunal limb runs through an EUS-GE stent
    'eusjLimb': {'d': 'M458 176 C450 200 414 214 404 238 L404 278 C410 294 436 298 446 316 C454 334 446 352 432 364', 'w': 3},
    # antegrade continence enema (lower frame)
    'wallLowerR': {'d': 'M150 236 L150 452', 'w': 3},
    'aceAppx': {'d': 'M200 380 C190 392 172 398 154 398', 'w': 9},
    'aceStoma': {'d': 'M150 398 L140 398', 'w': 13},
    'aceValve': {'type': 'staple', 'd': 'M206 366 L190 380'},
}

UPPER = [('liver', 'liver'), ('esophagus', 'native'), ('stomach', 'native'), ('pancreas', 'pancreas'),
         ('duodenalCLoop', 'native'), ('cbd', 'bile'), ('papilla', 'papilla'), ('jejunum', 'native')]


def layers(extra, base=UPPER):
    return [{'base': b, 'kind': k} for b, k in base + extra]


def L(text, x, y, ty, side, target=None):
    d = {'text': text, 'x': x, 'y': y, 'tx': 124 if side == 'L' else 552, 'ty': ty, 'side': side}
    if target:
        d['target'] = target
    return d


LEFT = [L('Liver', 142, 62, 66, 'L', 'liver'), L('Pylorus', 318, 225, 244, 'L', 'stomach'),
        L('Major papilla', 236, 283, 287, 'L', 'papilla'), L('Duodenum', 232, 322, 326, 'L', 'duodenalCLoop')]


def P(x, y, title, text, zone=None):
    return {'t': 'p', 'x': x, 'y': y, 'zone': zone, 'title': title, 'text': text}


def C(x, y, title, text, zone=None):
    return {'t': 'c', 'x': x, 'y': y, 'zone': zone, 'title': title, 'text': text}


def notes(*rows):
    return [{'title': 'Pros, cons & practical details', 'head': ['Aspect', 'Details'], 'rows': [list(r) for r in rows]}]


GAST_TABLE = {'papilla': 'Yes', 'limbs': 'Stomach (anterior wall)', 'ercp': 'Standard duodenoscope'}

VIEWS = [
    dict(
        id='btube', after='irg', freq=3, freqNote=None,
        name='Low-profile button gastrostomy (balloon or bumper)',
        title='Low-profile ("button") replacement gastrostomy',
        desc='A short stem sits in a mature gastrostomy tract, held inside by a water-filled balloon (or a soft bumper) and outside by a flat head that rests on the skin.',
        caption='No bowel is removed. Once a PEG or radiologic tract has matured (usually 4-6 weeks or more), the long tube can be swapped for a low-profile device. Balloon buttons are changed at the bedside every few months; non-balloon (bumper) buttons last longer but need a push or endoscopic exchange. The stem length is chosen with a stoma-measuring device so the head sits snugly but not tightly. An extension set clicks into the port for each feed and is removed afterwards. The papilla and ERCP are unaffected.',
        indication='Long-term gastric feeding or venting in patients with a mature tract who want a discreet device: children, active adults, patients who pull at long tubes.',
        svgLayers=layers([('wallRight', 'wall'), ('btnStem', 'device'), ('balloon', 'device'), ('btnHead', 'device'), ('btnPort', 'device')]),
        anastomoses=[],
        labels=LEFT + [L('Esophagus', 344, 50, 44, 'R', 'esophagus'), L('Retention balloon', 456, 176, 130, 'R', 'balloon'),
                       L('Button stem', 490, 176, 160, 'R', 'btnStem'), L('Low-profile head', 524, 186, 192, 'R', 'btnHead'),
                       L('Abdominal wall', 512, 236, 226, 'R', 'wallRight'), L('Pancreas', 486, 268, 272, 'R', 'pancreas'),
                       L('Ligament of Treitz', 356, 336, 322, 'R', 'jejunum'), L('Jejunum', 434, 404, 408, 'R', 'jejunum')],
        table=GAST_TABLE, frame='upper', ref='normal', texts=[],
        notes=notes(
            ('Types', 'Balloon button: water-filled balloon (check volume weekly, sterile or distilled water, never air or saline unless the maker says so); changed every 3-6 months. Non-balloon (bumper) button: mushroom-type internal bolster; lasts longer; exchanged by push or endoscopy.'),
            ('Pros', 'Flush with the skin, hidden under clothes, hard to pull out; no long tube to snag; anti-reflux valve in the port.'),
            ('Cons', 'Needs a mature tract and correct stem length; extension set needed for every feed or vent; balloons fail and leak with time.'),
            ('Sizing', 'Measure the tract with a stoma gauge. Re-measure after weight change: too short causes pressure ulcers and buried bumper; too long causes leak and balloon migration.'),
            ('Feeding', 'Bolus, intermittent or continuous via the extension set; flush with water before and after feeds and medicines.'),
            ('If it comes out', 'The tract can narrow within hours: put in a new button, or a Foley or spare tube to hold the tract, then confirm position (aspirate, contrast check if any doubt). Tract under 4-6 weeks old: do not replace blindly.'),
        ),
        effects=[
            P(420, 190, 'Gastric feeding', 'Normal storage and emptying: bolus, intermittent or continuous feeds through a detachable extension set.', 'stomach'),
            C(330, 236, 'Balloon migration', 'A loose button lets the balloon be swept toward the pylorus or duodenum: intermittent gastric outlet obstruction, vomiting, pancreatitis if over the papilla. Check stem length and external position.'),
            C(450, 130, 'Balloon failure', 'Balloon deflates or bursts (water volume falls) and the button falls out; the tract can close within hours.'),
            C(536, 220, 'Leak and skin problems', 'Peristomal leak, granulation tissue and skin breakdown, often from a poorly fitting stem or a tract that widened.'),
            C(496, 214, 'Wrong stem length', 'Too tight: pressure necrosis and buried bumper (non-balloon devices). Too loose: leak and migration.'),
            C(372, 104, 'Aspiration', 'Gastric feeds can still reflux; aspiration risk persists.', 'esophagus'),
        ],
    ),
    dict(
        id='irgj', after='pegj', freq=3, freqNote=None,
        name='Radiologic gastrojejunostomy (GJ tube)',
        title='Percutaneous radiologic gastrojejunostomy (IR GJ tube)',
        desc='A tube placed through the abdominal wall into the stomach under X-ray, anchored by T-fasteners and a balloon, with a long jejunal limb passed through the pylorus and duodenum beyond the ligament of Treitz.',
        caption='No bowel is removed. Under fluoroscopy the stomach is inflated through an NG tube, fixed to the abdominal wall with T-fasteners (gastropexy) and punctured; a wire and catheter are steered through the pylorus and around the duodenum, and a GJ tube is placed with its tip in the proximal jejunum. The gastric port vents or drains the stomach; the jejunal port feeds. It can also be made by converting an existing gastrostomy. Feeding is continuous by pump.',
        indication='Need for post-pyloric feeding long term: gastroparesis, recurrent aspiration or reflux on gastric feeds, gastric outlet narrowing, or when gastric venting and jejunal feeding are both needed.',
        svgLayers=layers([('wallRight', 'wall'), ('tLines', 'device'), ('tFasteners', 'device'), ('pegJ', 'device'), ('irTube', 'device'), ('balloon', 'device'), ('pegExternal', 'device')]),
        anastomoses=[],
        labels=LEFT + [L('Esophagus', 344, 50, 44, 'R', 'esophagus'), L('T-fastener', 488, 156, 124, 'R', 'tFasteners'),
                       L('Retention balloon', 454, 176, 144, 'R', 'balloon'), L('Gastric port (venting)', 506, 176, 168, 'R', 'irTube'),
                       L('External disc', 522, 186, 194, 'R', 'pegExternal'), L('Abdominal wall', 512, 236, 224, 'R', 'wallRight'),
                       L('Pancreas', 486, 268, 272, 'R', 'pancreas'), L('Ligament of Treitz', 356, 336, 314, 'R', 'jejunum'),
                       L('Jejunal limb', 404, 356, 344, 'R', 'pegJ'), L('Jejunum', 434, 404, 408, 'R', 'jejunum')],
        table=GAST_TABLE, frame='upper', ref='normal', texts=[],
        notes=notes(
            ('Pros', 'No endoscope through the mouth (useful with obstructing head, neck or esophageal tumors); vents the stomach and feeds the jejunum through one tract; can be exchanged over a wire in IR.'),
            ('Cons', 'Thin jejunal lumen clogs; the limb flips back into the stomach; radiation; continuous pump feeding only into the jejunum.'),
            ('Placement', 'Fluoroscopy with T-fastener gastropexy; 14-22 Fr tube. Some centers place a gastrostomy first and convert later.'),
            ('Feeding', 'Jejunal port: continuous by pump. Gastric port: venting, drainage or medicines that need the stomach.'),
            ('Flushing', 'Flush the jejunal port with water every 4-6 h and around medicines; use liquid formulations.'),
            ('If it comes out or stops working', 'Keep the tract open (spare tube or Foley into the stomach only) and contact IR for a wire-guided exchange; do not push a new jejunal limb blindly.'),
        ),
        effects=[
            P(404, 372, 'Jejunal feeds', 'Stomach and duodenum bypassed for feeds: lower aspiration risk than gastric feeding; continuous pump feeding.', 'jejunum'),
            P(420, 200, 'Gastric venting', 'The gastric port drains or vents the stomach (gastroparesis, outlet obstruction) while the jejunum is fed.', 'stomach'),
            C(296, 252, 'Limb flips back', 'The jejunal limb recoils into the stomach or duodenum (the most common problem): feeds then go into the stomach; confirm position with contrast and reposition in IR.'),
            C(536, 220, 'Clogging', 'Narrow jejunal lumen blocks with formula or crushed tablets; flush often, warm water or enzyme declogging; exchange if it fails.'),
            C(440, 222, 'Balloon problems', 'Balloon deflation or rupture loosens the tube; leak and early dislodgement before the tract matures.'),
            C(372, 388, 'Rare: intussusception', 'The jejunal tip can act as a lead point: colicky pain, vomiting, bilious gastric output.'),
            C(492, 104, 'Leak and infection', 'Peristomal leak, infection, granulation tissue; T-fasteners can cause local pain until they pass.'),
        ],
    ),
    dict(
        id='ventg', after='irgj', freq=2, freqNote='Mostly palliative care and gynecologic or GI oncology.',
        name='Venting (decompression) gastrostomy',
        title='Venting gastrostomy for malignant bowel obstruction',
        desc='A wide-bore gastrostomy left open to a drainage bag so that secretions that cannot pass a malignant obstruction drain out instead of being vomited.',
        caption='No bowel is removed. In malignant bowel obstruction (often peritoneal carcinomatosis from ovarian, colorectal, gastric or pancreatic cancer) the stomach fills with swallowed saliva and gastric, biliary and pancreatic secretions. A large-bore (20-24 Fr or more) tube placed by endoscopy or IR is opened to a bag to vent the stomach, replacing a long-term NG tube. Patients may then take sips and liquids for comfort, which drain back out. A jejunal limb can be added (venting gastrostomy plus feeding) when the obstruction is above the jejunum.',
        indication='Malignant bowel obstruction not suitable for surgery or stenting and not controlled by medical treatment (antiemetics, octreotide, steroids); gastric outlet or high small-bowel obstruction in a patient who wants to avoid an NG tube.',
        svgLayers=layers([('mboImplants', 'mass'), ('wallRight', 'wall'), ('ventTube', 'device'), ('pegInternal', 'device'), ('pegExternal', 'device')]),
        anastomoses=[],
        labels=LEFT + [L('Esophagus', 344, 50, 44, 'R', 'esophagus'), L('Internal bumper', 458, 164, 130, 'R', 'pegInternal'),
                       L('Large-bore tube', 490, 176, 160, 'R', 'ventTube'), L('External bumper', 522, 186, 190, 'R', 'pegExternal'),
                       L('To drainage bag', 540, 232, 226, 'R', 'ventTube'), L('Pancreas', 486, 268, 268, 'R', 'pancreas'),
                       L('Tumor deposits', 430, 396, 380, 'R', 'mboImplants'), L('Jejunum', 434, 404, 412, 'R', 'jejunum')],
        table={'papilla': 'Yes', 'limbs': 'Stomach (anterior wall); downstream bowel obstructed', 'ercp': 'Standard duodenoscope if the duodenum is open'},
        frame='upper', ref='normal', texts=[],
        notes=notes(
            ('Pros', 'Relieves nausea and vomiting in most patients; replaces an uncomfortable NG tube; allows sips and soft liquids for pleasure; home or hospice discharge possible.'),
            ('Cons', 'Procedure in very frail patients; ascites and tumor on the stomach make placement harder; output must be replaced with IV or subcutaneous fluid if hydration is a goal of care.'),
            ('Placement', 'PEG or radiologic gastrostomy, 20-24 Fr or larger. Drain large-volume ascites first (paracentesis or a tunneled drain).'),
            ('Use', 'Open to a bag continuously or when nauseated; flush with water or carbonated water if it blocks; clamp for short periods to take liquids then vent.'),
            ('Options', 'Gastric venting + jejunal feeding (GJ) if the obstruction is distal and feeding is a goal. PTEG when the stomach cannot be reached through the abdominal wall.'),
            ('Goals of care', 'A palliative procedure: discuss hydration, nutrition (PN) and expected survival (often weeks to a few months) before placement.'),
        ),
        effects=[
            P(420, 190, 'Gastric decompression', 'Swallowed saliva and gastric, biliary and pancreatic secretions (several liters a day) drain to the bag instead of being vomited.', 'stomach'),
            P(372, 104, 'Comfort intake', 'Sips, ice and liquid diet are allowed for pleasure; they drain back through the tube.', 'esophagus'),
            C(528, 262, 'Leak with ascites', 'Peritoneal fluid leaks around the tube and raises infection risk; drain ascites before and after placement.'),
            C(450, 130, 'Blockage', 'Thick secretions or food particles block the tube: flush; a larger tube helps.'),
            C(214, 360, 'Fluid and electrolyte loss', 'High output (1-3 L/day): dehydration, hypokalemia, metabolic alkalosis; replace if consistent with goals of care.'),
            C(496, 214, 'Tumor at the site', 'Peritoneal tumor can seed or grow along the tract; tumor on the gastric wall makes placement harder.'),
        ],
    ),
    dict(
        id='ngj', after='nj', freq=2, freqNote=None,
        name='Dual-lumen nasogastric-jejunal tube',
        title='Dual-lumen nasogastric-jejunal (NGJ) tube',
        desc='One nasal tube with two channels: side holes in the stomach for suction or drainage, and a longer feeding channel that opens in the jejunum.',
        caption='No bowel is removed. The tube is passed through the nose like an NJ tube and positioned endoscopically or under fluoroscopy so its tip lies beyond the ligament of Treitz. The gastric channel (with side holes in the stomach) is put on suction or free drainage, while feeds run continuously into the jejunum. It allows early enteral feeding when the stomach empties poorly.',
        indication='Need for gastric decompression and post-pyloric feeding at the same time for a short period: severe acute pancreatitis with gastric outlet compression, postoperative or critical-illness gastroparesis, partial gastric outlet obstruction, high aspiration risk.',
        svgLayers=layers([('njTube', 'device'), ('ngjPorts', 'device'), ('njTip', 'device')]),
        anastomoses=[],
        labels=LEFT + [L('Dual-lumen tube', 346, 30, 24, 'R', 'njTube'), L('Esophagus', 336, 66, 50, 'R', 'esophagus'),
                       L('Gastric suction holes', _ports[1][0], _ports[1][1], 140, 'R', 'ngjPorts'),
                       L('Stomach', 476, 200, 190, 'R', 'stomach'), L('Pancreas', 486, 268, 272, 'R', 'pancreas'),
                       L('Ligament of Treitz', 356, 336, 322, 'R', 'jejunum'), L('Jejunal feeding tip', 410, 362, 350, 'R', 'njTip'),
                       L('Jejunum', 434, 404, 408, 'R', 'jejunum')],
        table={'papilla': 'Yes (tube passes it)', 'limbs': 'Tube through stomach and duodenum into jejunum', 'ercp': 'Standard duodenoscope; the tube may need to be withdrawn or worked around'},
        frame='upper', ref='normal', texts=[{'text': 'from nose', 'x': 352, 'y': 14, 'anchor': 'start'}],
        notes=notes(
            ('Pros', 'Decompresses the stomach and feeds the jejunum through one nostril; no percutaneous procedure; early enteral nutrition in pancreatitis and ICU.'),
            ('Cons', 'Uncomfortable; easily displaced; the jejunal channel is narrow and clogs; position must be checked on X-ray.'),
            ('Placement', 'Endoscopic (over a wire or with a clip) or fluoroscopic; confirm the tip beyond the ligament of Treitz and the gastric holes inside the stomach.'),
            ('How long', 'Days to a few weeks. If needed for more than about 4 weeks, convert to a GJ or PEG-J.'),
            ('Feeding', 'Continuous by pump into the jejunal channel; gastric channel to low suction or free drainage. Label the two ports clearly.'),
            ('If it comes out', 'Do not re-insert blindly to the old length; re-place under guidance and re-check position.'),
        ),
        effects=[
            P(420, 190, 'Gastric decompression', 'Gastric side holes drain or suction the stomach: less vomiting and aspiration when emptying is poor.', 'stomach'),
            P(380, 412, 'Jejunal feeds', 'Feeds enter beyond the ligament of Treitz: early enteral nutrition despite gastric stasis.', 'jejunum'),
            C(320, 30, 'Misplacement', 'Like any nasal tube it can enter the airway or coil in the stomach; confirm the tip on X-ray before feeding.'),
            C(470, 250, 'Migration back', 'The tip recoils into the stomach or duodenum, putting feeds where suction removes them.'),
            C(300, 250, 'Clogging', 'The jejunal channel is narrow; flush every 4 h and avoid crushed tablets.'),
            C(420, 90, 'Nose and sinus', 'Nasal pressure ulcers, sinusitis, epistaxis; discomfort with long use.'),
        ],
    ),
    dict(
        id='lapg', after='surgg', freq=2, freqNote=None,
        name='Laparoscopic gastrostomy',
        title='Laparoscopic gastrostomy (and laparoscopic-assisted PEG)',
        desc='A gastrostomy placed under laparoscopic view: the stomach is sutured (gastropexy) to the abdominal wall and a balloon tube is inserted through the sutured area.',
        caption='No bowel is removed. Under general anesthesia the abdomen is insufflated; through one or two small ports the anterior stomach is seen, fixed to the abdominal wall with T-fasteners or sutures, and punctured for a balloon tube or button. Because the stomach and colon are seen directly, it avoids blind puncture. In laparoscopic-assisted PEG, the laparoscope watches while the endoscopist places a standard PEG.',
        indication='Gastrostomy when PEG or radiologic placement is unsafe or impossible: no safe window (colon or liver in the way, prior surgery and adhesions), obstructing head, neck or esophageal tumor, or when general anesthesia is needed anyway (often children).',
        svgLayers=layers([('wallRight', 'wall'), ('lapPexy', 'staple'), ('irTube', 'device'), ('balloon', 'device'), ('pegExternal', 'device'), ('lapPorts', 'device')]),
        anastomoses=[],
        labels=LEFT + [L('Esophagus', 344, 50, 44, 'R', 'esophagus'), L('Laparoscope port', 512, 92, 92, 'R', 'lapPorts'),
                       L('Gastropexy sutures', 488, 160, 128, 'R', 'lapPexy'), L('Retention balloon', 454, 176, 152, 'R', 'balloon'),
                       L('Gastrostomy tube', 506, 176, 176, 'R', 'irTube'), L('Abdominal wall', 512, 236, 226, 'R', 'wallRight'),
                       L('Working port', 512, 300, 300, 'R', 'lapPorts'), L('Ligament of Treitz', 356, 336, 336, 'R', 'jejunum'),
                       L('Jejunum', 434, 404, 408, 'R', 'jejunum')],
        table=GAST_TABLE, frame='upper', ref='normal', texts=[],
        notes=notes(
            ('Pros', 'Direct view avoids colon and liver injury; works with adhesions and when an endoscope cannot pass; gastropexy makes early dislodgement less dangerous.'),
            ('Cons', 'General anesthesia and pneumoperitoneum; operating room time; more costly than PEG or IR.'),
            ('Variants', 'Laparoscopic gastrostomy (balloon tube or primary button through sutured stomach); laparoscopic-assisted PEG (pull PEG under laparoscopic view); open Stamm gastrostomy if laparoscopy is not possible.'),
            ('Feeding', 'Usually within 24 h; bolus, intermittent or continuous.'),
            ('If it comes out', 'With gastropexy the stomach stays against the wall; replace through the tract promptly and confirm position.'),
        ),
        effects=[
            P(420, 190, 'Gastric feeding', 'Normal storage and emptying; all absorption sites used.', 'stomach'),
            P(492, 64, 'Safe access under view', 'Colon, liver and adhesions are seen and avoided, so placement is possible when PEG has no safe window.'),
            C(536, 220, 'Leak and infection', 'Peristomal leak, wound infection and granulation tissue as for any gastrostomy.'),
            C(440, 214, 'Balloon problems', 'Balloon deflation or migration; scheduled exchanges.'),
            C(536, 320, 'Port-site problems', 'Port-site pain, bleeding or hernia; ileus after general anesthesia.'),
            C(372, 104, 'Aspiration', 'Gastric feeds can still reflux.', 'esophagus'),
        ],
    ),
    dict(
        id='pteg', after='ngj', freq=1, freqNote='Mainly used in Japan; few Western centers.',
        name='Percutaneous transesophageal gastrotubing (PTEG)',
        title='Percutaneous transesophageal gastrotubing (PTEG)',
        desc='A tube enters the cervical esophagus through the left side of the neck and runs down inside the esophagus into the stomach (or beyond) for decompression or feeding.',
        caption='No bowel is removed. Under ultrasound and fluoroscopy, a non-rupturing balloon is inflated in the cervical esophagus through the mouth or nose; it is punctured through the left neck, a wire is passed and a long tube is placed down the esophagus into the stomach, duodenum or jejunum. The abdomen is never punctured, so it can be used when a gastrostomy is impossible. A second tube (double PTEG) can vent the stomach while the other feeds the jejunum.',
        indication='Decompression or enteral access when gastrostomy is not possible: massive ascites, peritoneal carcinomatosis, prior gastrectomy, stomach high under the ribs or covered by colon or liver; malignant bowel obstruction or gastric outlet obstruction.',
        svgLayers=layers([('neckSkin', 'wall'), ('ptegTube', 'device'), ('ptegTip', 'device')]),
        anastomoses=[],
        labels=LEFT + [L('Neck entry site', 262, 10, 18, 'R', 'ptegTube'), L('Esophagus', 340, 66, 56, 'R', 'esophagus'),
                       L('Tube in esophagus', 346, 80, 90, 'R', 'ptegTube'), L('Tip in stomach', 446, 148, 136, 'R', 'ptegTip'),
                       L('Stomach', 476, 200, 190, 'R', 'stomach'), L('Pancreas', 486, 268, 272, 'R', 'pancreas'),
                       L('Ligament of Treitz', 356, 336, 322, 'R', 'jejunum'), L('Jejunum', 434, 404, 408, 'R', 'jejunum')],
        table={'papilla': 'Yes', 'limbs': 'Normal; tube runs down the esophagus', 'ercp': 'Standard duodenoscope'},
        frame='upper', ref='normal', texts=[{'text': 'left neck', 'x': 240, 'y': 12, 'anchor': 'end'}],
        notes=notes(
            ('Pros', 'No abdominal puncture: possible with ascites, carcinomatosis or a gastrectomy; more comfortable than a long-term NG tube; small neck wound.'),
            ('Cons', 'Specialized technique with limited availability outside Japan; long thin tube clogs; neck structures are close.'),
            ('Placement', 'Rupture-free balloon in the cervical esophagus, ultrasound-guided puncture from the left neck, fluoroscopy to place the tube.'),
            ('Use', 'Decompression (tip in stomach or small bowel) or feeding (tip in stomach or jejunum); double PTEG for both.'),
            ('Avoid / caution', 'Large thyroid goiter or neck tumor, tracheostomy close to the site, uncorrected coagulopathy.'),
        ),
        effects=[
            P(420, 190, 'Decompression or feeding', 'The stomach is vented, or fed, without puncturing the abdomen.', 'stomach'),
            P(372, 104, 'Avoids nasal tube', 'Relief similar to an NG tube without nasal discomfort; allows sips for comfort.', 'esophagus'),
            C(286, 24, 'Neck injury', 'Bleeding, thyroid injury, recurrent laryngeal nerve palsy (hoarseness), rarely tracheal or carotid injury.'),
            C(250, 34, 'Site infection and leak', 'Cervical wound infection or saliva leak around the tube.'),
            C(470, 120, 'Displacement and clogging', 'The long thin tube kinks, migrates or blocks; position checks on X-ray.'),
            C(372, 140, 'Reflux and aspiration', 'The tube crosses the LES; feeds into the stomach can reflux.', 'esophagus'),
        ],
    ),
    dict(
        id='eusj', after='dpej', freq=1, freqNote='Emerging, expert centers only.',
        name='EUS-assisted jejunal access (PEG-J through EUS-GE)',
        title='EUS-assisted jejunal feeding: PEG-J routed through an EUS gastrojejunostomy',
        desc='An EUS-guided lumen-apposing stent joins the stomach directly to a jejunal loop; the jejunal limb of a gastrostomy is then passed through the stent so feeds bypass the pylorus and duodenum.',
        caption='No bowel is removed. A jejunal loop next to the stomach is filled with fluid, found with endoscopic ultrasound and joined to the stomach with a lumen-apposing metal stent (as for EUS-gastroenterostomy). A gastrostomy is placed and its jejunal extension is steered through the stent into the jejunum, giving a short, straight route that is less likely to flip back than a limb looped through the duodenum. EUS can also guide a direct jejunostomy or a PEG when transillumination fails. Experience is limited to case series.',
        indication='Jejunal feeding when standard PEG-J limbs keep migrating, or the duodenum is narrowed (duodenal or pancreatic tumor, chronic pancreatitis); expert centers.',
        svgLayers=layers([('wallRight', 'wall'), ('lamsGE', 'device'), ('eusjLimb', 'device'), ('pegTube', 'device'), ('pegInternal', 'device'), ('pegExternal', 'device')],
                         base=[('liver', 'liver'), ('esophagus', 'native'), ('pancreas', 'pancreas'), ('stomach', 'native'), ('duodenalCLoop', 'native'),
                               ('cbd', 'bile'), ('papilla', 'papilla'), ('jejEUSGE', 'native')]),
        anastomoses=[],
        labels=LEFT + [L('Esophagus', 344, 50, 44, 'R', 'esophagus'), L('Internal bumper', 458, 164, 130, 'R', 'pegInternal'),
                       L('Gastric port', 500, 176, 160, 'R', 'pegTube'), L('External bumper', 522, 186, 190, 'R', 'pegExternal'),
                       L('EUS-GE stent (LAMS)', 406, 262, 236, 'R', 'lamsGE'), L('Pancreas', 486, 272, 276, 'R', 'pancreas'),
                       L('Limb through stent', 444, 330, 316, 'R', 'eusjLimb'), L('Jejunum', 438, 367, 370, 'R', 'jejEUSGE')],
        table={'papilla': 'Yes', 'limbs': 'Stomach joined to proximal jejunum by a stent; duodenum left in place', 'ercp': 'Standard duodenoscope through the pylorus; avoid dislodging the LAMS'},
        frame='upper', ref='normal', texts=[],
        notes=notes(
            ('Pros', 'Short direct route to the jejunum; limb less likely to recoil; avoids a narrowed duodenum; all endoscopic.'),
            ('Cons', 'Two procedures and expert EUS; LAMS misdeployment can cause a leak; limited data.'),
            ('Related techniques', 'EUS-guided PEG (EUS finds a target when the stomach cannot be transilluminated); EUS-guided direct jejunostomy; standard DPEJ or surgical jejunostomy if unavailable.'),
            ('Feeding', 'Continuous jejunal feeds by pump; gastric port vents.'),
            ('Follow-up', 'Exchange the jejunal limb through the stent; keep the stent in place while the limb is needed.'),
        ),
        effects=[
            P(410, 360, 'Jejunal feeds', 'Feeds go straight from stomach to jejunum through the stent: pylorus and duodenum bypassed.', 'jejEUSGE'),
            P(214, 320, 'Duodenum avoided', 'Useful when the duodenum is narrowed or the limb keeps flipping back through it.', 'duodenalCLoop'),
            C(424, 252, 'Stent misdeployment', 'The LAMS flange deploys outside the bowel: leak or peritonitis; closure or surgery may be needed.'),
            C(382, 290, 'Stent or limb blockage', 'Food or tissue overgrowth blocks the stent; the thin limb clogs.'),
            C(450, 130, 'Buried bumper', 'As for any PEG: keep 1-2 cm of play and push and rotate once healed.'),
            C(536, 220, 'Site problems', 'Peristomal infection, leak and granulation tissue.'),
        ],
    ),
    dict(
        id='ace', after='ostomy', freq=1, freqNote='Mostly children (spina bifida, anorectal malformations); some adults.',
        name='Antegrade continence enema (Malone appendicostomy / cecostomy)',
        title='Antegrade continence enema (ACE): Malone appendicostomy',
        desc='The appendix is brought out to the skin as a small, valved, catheterizable channel so the colon can be flushed from above with an enema each day.',
        caption='No bowel is removed. In the Malone procedure the appendix, still attached to the cecum, is tunneled (often with a valve-like plication at its base) and its tip is brought to a tiny stoma in the right lower abdomen or umbilicus. A catheter is passed through the stoma each day and saline (with or without additives) is flushed into the cecum, washing out the colon within about an hour so the patient stays clean between flushes. Without a usable appendix, a tube can be placed percutaneously or surgically into the cecum (cecostomy), or a neoappendix made from a tube of colon.',
        indication='Severe fecal incontinence or intractable constipation not controlled by retrograde enemas and laxatives: spina bifida and other neurogenic bowel, anorectal malformations, Hirschsprung disease after pull-through, functional constipation in children, selected adults.',
        svgLayers=layers([('wallLowerR', 'wall'), ('aceAppx', 'roux'), ('aceValve', 'staple'), ('aceStoma', 'native')],
                         base=[('cecumAsc', 'native'), ('transverse', 'native'), ('descending', 'native'), ('sigmoid', 'native'), ('rectum', 'native'),
                               ('analCanal', 'native'), ('ileumTerminal', 'native')]),
        anastomoses=[],
        labels=[L('Ascending colon', 204, 200, 200, 'L', 'cecumAsc'), L('Abdominal wall', 150, 260, 260, 'L', 'wallLowerR'),
                L('Cecum', 206, 360, 340, 'L', 'cecumAsc'), L('Appendix channel', 176, 394, 380, 'L', 'aceAppx'),
                L('Catheterizable stoma', 144, 398, 414, 'L', 'aceStoma'), L('Anal canal', 351, 446, 450, 'L', 'analCanal'),
                L('Transverse colon', 360, 112, 100, 'R', 'transverse'), L('Terminal ileum', 300, 250, 216, 'R', 'ileumTerminal'),
                L('Appendix valve', 198, 373, 336, 'R', 'aceValve'), L('Descending colon', 490, 236, 256, 'R', 'descending'),
                L('Sigmoid colon', 440, 356, 356, 'R', 'sigmoid'), L('Rectum', 362, 400, 410, 'R', 'rectum')],
        table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Not applicable'},
        frame='lower', ref='normal-lower', texts=[],
        notes=notes(
            ('Pros', 'Independence and social continence; flushing is done sitting on the toilet; no external bag; reversible.'),
            ('Cons', 'Daily routine of 30-60 min; stoma problems are common and about 1 in 5 need a stoma revision.'),
            ('Variants', 'Malone appendicostomy (open or laparoscopic); cecostomy tube or button (percutaneous, endoscopic or surgical); neoappendicostomy from a tube of colon; left-sided colonic conduit.'),
            ('Flush', 'Usually daily: saline or tap water, adjusted volume, sometimes with glycerin or bisacodyl; then sit on the toilet.'),
            ('Stoma care', 'Catheterize daily to keep it open; a stopper or a stent may be left in overnight early on.'),
            ('If the catheter will not pass', 'Do not force (false passage); try a smaller catheter and seek help the same day: stenosis can close the channel.'),
        ),
        effects=[
            P(226, 300, 'Antegrade washout', 'Flush enters the cecum and clears the whole colon from above, so the patient stays clean until the next flush.', 'cecumAsc'),
            P(470, 200, 'Normal colon kept', 'No bowel is removed; absorption and storage are unchanged between flushes.', 'descending'),
            C(130, 432, 'Stoma stenosis', 'The most common problem: the opening narrows and catheterization fails; dilatation or revision.'),
            C(116, 360, 'Leak from stoma', 'Stool or flush fluid leaks if the valve fails.'),
            C(200, 420, 'False passage', 'A forced catheter can create a false track; perforation risk.'),
            C(260, 400, 'Cramps and poor emptying', 'Cramping, nausea or incomplete washout; volume and additives are adjusted.'),
        ],
    ),
]

SOURCES = [
    ('https://doi.org/10.1055/a-1303-7449', 'Arvanitakis M, et al. Endoscopic management of enteral tubes in adult patients, part 1: definitions and indications (ESGE guideline). Endoscopy 2021;53:81-92'),
    ('https://doi.org/10.1055/a-1331-8080', 'Gkolfakis P, et al. Endoscopic management of enteral tubes in adult patients, part 2: peri- and post-procedural management (ESGE guideline). Endoscopy 2021;53:178-195'),
    ('https://doi.org/10.1177/0825859719864915', 'Thampy S, et al. Safety and efficacy of venting gastrostomy in malignant bowel obstruction: a systematic review. J Palliat Care 2020;35:93-102'),
    ('https://doi.org/10.1016/j.jss.2018.05.041', 'Iwase R, et al. Double percutaneous transesophageal gastrotubing for gastric cancer: a pilot study. J Surg Res 2018;232:470-474'),
    ('https://doi.org/10.1016/j.vgie.2022.03.001', 'Balassone V, et al. EUS-guided gastrojejunostomy with LAMS in a boy with neurological impairment requiring jejunal feeding. VideoGIE 2022;7:262-264'),
    ('https://doi.org/10.1111/den.13677', 'Baile-Maxia S, et al. Endoscopic ultrasound-guided percutaneous endoscopic gastrostomy. Dig Endosc 2020;32:984-988'),
    ('https://doi.org/10.1089/lap.2006.16.400', 'Kim J, et al. Appendicostomy stomas and antegrade colonic irrigation after laparoscopic antegrade continence enema. J Laparoendosc Adv Surg Tech A 2006;16:400-403'),
]


def main():
    s = PAGE.read_text()
    m = re.search(r'(<script type="application/json" id="gi-anatomy-data">)(.*?)(</script>)', s, re.S)
    D = json.loads(m.group(2))
    D['base'].update(BASE)
    new_ids = {v['id'] for v in VIEWS}
    views = [v for v in D['views'] if v['id'] not in new_ids]
    order = ['id', 'name', 'category', 'title', 'desc', 'caption', 'svgLayers', 'anastomoses', 'labels', 'table', 'frame', 'ref',
             'texts', 'notes', 'effects', 'indication', 'freq', 'freqNote']
    for v in VIEWS:
        v = dict(v, category='colorectal' if v['id'] == 'ace' else 'feeding')
        after = v.pop('after')
        idx = next(i for i, x in enumerate(views) if x['id'] == after)
        views.insert(idx + 1, {k: v[k] for k in order})
    for v in views:
        bases = {l['base'] for l in v['svgLayers']}
        for l in v['svgLayers']:
            assert l['base'] in D['base'], (v['id'], l['base'])
        for e in v['effects']:
            assert e['zone'] is None or e['zone'] in bases, (v['id'], e['zone'])
        for lb in v['labels']:
            assert not lb.get('target') or lb['target'] in bases, (v['id'], lb['target'])
    D['views'] = views
    js = json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    s = s[:m.start(2)] + js + s[m.end(2):]
    s = re.sub(r'Interactive schematics of \d+ post-surgical', 'Interactive schematics of %d post-surgical' % len(views), s)
    for url, text in SOURCES:
        if url in s:
            continue
        item = '<li><a href="%s" rel="noopener" target="_blank">%s</a></li>\n' % (url, text)
        anchor = '</ol></div></section>'
        i = s.find(anchor, s.find('id="anat-sources"'))
        s = s[:i] + item + s[i:]
    PAGE.write_text(s)
    print('views:', len(views))


if __name__ == '__main__':
    main()
