#!/usr/bin/env python3
"""Add the high-priority procedure views to the surgical anatomy explorer.

Idempotent: shapes and views are replaced by id, so it can be run again after edits.
    python3 tools/anatomy/add_procedures.py
Then re-run tools/anatomy/add_frequency.py to restore the "how common" ratings.
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
PAGE = ROOT / 'anatomy.html'

# ---------------------------------------------------------------- new base shapes
BASE = {
    # --- colon (lower frame) ---
    'transProxGhost': {'d': 'M262 116 C278 114 292 113 306 113', 'w': 24},
    'transDistal': {'d': 'M306 113 C350 110 410 110 452 118', 'w': 24},
    'ileumRH': {'d': 'M330 170 C390 170 410 200 380 220 C340 244 300 230 300 260 C300 284 262 284 250 254 C240 224 262 168 300 128', 'w': 14},
    'transProx': {'d': 'M262 116 C300 112 340 111 372 111', 'w': 24},
    'transDistGhost': {'d': 'M372 111 C400 111 430 113 452 118', 'w': 24},
    'colonPulledLH': {'d': 'M372 111 C420 114 440 150 444 200 C448 260 452 310 470 340', 'w': 24},
    'sigmoidDistal': {'d': 'M470 340 C450 356 420 360 402 348 C376 336 362 352 362 376', 'w': 24},
    'descToRect': {'d': 'M452 118 C478 122 488 142 488 172 C490 230 488 290 470 320 C444 358 384 350 364 376', 'w': 24},
    'perinealClosure': {'type': 'staple', 'd': 'M328 452 L378 452'},
    'tpcIleum': {'d': 'M330 170 C390 170 410 200 380 220 C340 244 300 230 300 260 C300 292 240 300 162 300', 'w': 14},
    'endIleostomy': {'d': 'M162 300 L146 300', 'w': 22},
    'tamisLesion': {'type': 'area', 'd': 'M366 394 C376 392 382 402 378 412 C374 420 362 420 358 412 C354 404 358 396 366 394 Z'},
    'tamisClosure': {'type': 'staple', 'd': 'M352 404 L380 410'},
    'tamisPort': {'d': 'M342 458 L346 432 M366 458 L362 432', 'w': 3},
    'sigMass': {'type': 'area', 'd': 'M418 340 C430 334 446 338 450 350 C454 362 444 372 430 372 C416 372 408 360 410 350 C412 344 414 342 418 340 Z'},
    'colStent': {'d': 'M470 336 C458 352 440 360 420 358 C410 356 404 352 398 348', 'w': 30},
    # --- stomach (upper frame) ---
    'vagusAnt': {'d': 'M331 14 L331 86', 'w': 3},
    'vagusPost': {'d': 'M349 14 L349 86', 'w': 3},
    'vagCut': {'type': 'staple', 'd': 'M324 50 L338 50 M342 58 L356 58'},
    'pyloroplasty': {'type': 'staple', 'd': 'M310 214 L334 238'},
    'gpoemTunnel': {'d': 'M410 240 C384 244 356 238 332 226', 'w': 2.5},
    'gpoemCut': {'d': 'M354 236 L326 224', 'w': 3},
    'gpoemClips': {'type': 'dots', 'pts': [[412, 240], [420, 238]], 'r': 3},
    'gesLeads': {'d': 'M446 226 C470 250 500 254 526 244', 'w': 3},
    'gesBox': {'type': 'circle', 'x': 538, 'y': 240, 'r': 11},
    # --- biliary (upper frame) ---
    'cholePigtail': {'type': 'circle', 'x': 214, 'y': 162, 'r': 7, 'w': 2.5},
    'cholTube': {'d': 'M208 156 C196 140 180 124 160 116 C150 112 140 110 118 110', 'w': 3},
    'skinL': {'d': 'M131 40 L131 220', 'w': 3},
    'rhdPT': {'d': 'M184 92 C208 104 234 118 252 132', 'w': 5},
    'ptbdDrain': {'d': 'M118 90 L170 90 C196 96 228 114 251 136 C253 180 250 236 238 282 C232 300 238 316 252 326', 'w': 3},
    'ptbdTip': {'type': 'dots', 'pts': [[252, 326]], 'r': 4},
    'ampLesion': {'type': 'area', 'd': 'M224 283 C224 273 230 268 238 268 C247 268 252 275 252 283 C252 292 246 298 238 298 C230 298 224 292 224 283 Z'},
    'pancStent': {'d': 'M240 286 C250 292 262 296 278 298', 'w': 4},
    # --- transplant ---
    'graftDuo': {'d': 'M204 334 C178 338 166 362 170 386 C174 408 196 424 224 432', 'w': 12},
    'graftDuoStaple': {'type': 'staple', 'd': 'M196 326 L212 342'},
    'graftPanc': {'type': 'area', 'd': 'M192 354 C214 346 248 350 270 360 C284 368 280 386 264 390 C242 394 214 402 196 394 C182 384 180 364 192 354 Z'},
    'itxStub': {'d': 'M262 146 C290 146 316 156 330 170', 'w': 14},
    'itxGraft': {'d': 'M330 170 C390 170 410 200 380 220 C340 244 300 230 300 260 C300 290 360 280 360 310 C360 336 290 340 248 330 C236 326 226 326 214 326', 'w': 14},
    'itxChimney': {'d': 'M300 284 C260 292 214 300 162 304', 'w': 12},
    'itxStoma': {'type': 'circle', 'x': 154, 'y': 304, 'r': 9},
    # --- liver-directed therapy (portal frame) ---
    'hepArt': {'d': 'M330 440 L330 300 C326 262 318 228 304 204 C288 180 262 150 236 118', 'w': 5},
    'hccR': {'type': 'area', 'd': 'M212 96 C210 82 224 74 238 78 C252 82 256 98 246 108 C236 118 214 112 212 96 Z'},
    'hccL': {'type': 'area', 'd': 'M396 78 C396 68 406 62 416 64 C426 66 430 78 424 86 C418 94 398 90 396 78 Z'},
    'taceCath': {'d': 'M338 460 L338 302 C334 262 326 230 312 206 C296 182 270 150 244 118', 'w': 2.5},
    'embolics': {'type': 'dots', 'pts': [[230, 92], [236, 98], [224, 100], [240, 88], [228, 84]], 'r': 2.5},
    'ablProbe': {'d': 'M440 0 L414 76', 'w': 3},
    'ablZone': {'type': 'circle', 'x': 412, 'y': 77, 'r': 22, 'w': 2.5},
    'haiCath': {'d': 'M316 226 C370 252 450 320 506 380', 'w': 2.5},
    'haiPump': {'type': 'circle', 'x': 516, 'y': 392, 'r': 13},
    # --- foregut (upper frame) ---
    'diaphragm': {'d': 'M276 72 L330 72 M352 72 L540 72', 'w': 4},
    'cruraSut': {'type': 'staple', 'd': 'M326 64 L326 80 M356 64 L356 80'},
    'pehGhost': {'type': 'area', 'd': 'M354 68 C350 38 392 14 434 20 C470 26 476 56 452 68 C420 74 384 72 354 68 Z'},
    'pehWrap': {'d': 'M324 84 C328 98 354 98 358 84', 'w': 8},
    'gastropexy': {'type': 'staple', 'd': 'M470 150 L500 150 M470 172 L500 172'},
    'esoMass': {'type': 'area', 'd': 'M330 46 C330 36 350 36 350 46 L352 80 C352 90 328 90 328 80 Z'},
    'esoStent': {'d': 'M340 28 L340 100', 'w': 22},
}

NEW_KIND_ARTERY = True   # adds an "artery" stroke kind to the renderer and legend

S = 552  # right label column
L = 124  # left label column


def lbl(text, x, y, ty, side, target):
    return {'text': text, 'x': x, 'y': y, 'tx': S if side == 'R' else L, 'ty': ty, 'side': side, 'target': target}


def eff(t, x, y, title, text, zone=None):
    return {'t': t, 'x': x, 'y': y, 'zone': zone, 'title': title, 'text': text}


UPPER_BASE = [('liver', 'liver'), ('esophagus', 'native'), ('stomach', 'native'), ('pancreas', 'pancreas'),
              ('duodenalCLoop', 'native'), ('cbd', 'bile'), ('papilla', 'papilla'), ('jejunum', 'native')]


def layers(*pairs):
    out = []
    for p in pairs:
        if isinstance(p, dict):
            out.append(p)
        else:
            out.append({'base': p[0], 'kind': p[1]})
    return out


UP_LABELS_R = [lbl('Esophagus', 344, 50, 44, 'R', 'esophagus'), lbl('Stomach', 476, 190, 186, 'R', 'stomach'),
               lbl('Pancreas', 486, 268, 272, 'R', 'pancreas'), lbl('Jejunum', 434, 404, 408, 'R', 'jejunum')]

VIEWS = []

# =============================================================== COLORECTAL
VIEWS.append(dict(
    after='icr', id='rhemi', name='Right hemicolectomy', category='colorectal', frame='lower', ref='normal-lower',
    title='Right hemicolectomy',
    desc='The terminal ileum, cecum, ascending colon and proximal transverse colon are removed and the ileum is joined to the transverse colon (ileocolic or ileotransverse anastomosis).',
    indication='Cancer of the cecum, ascending colon or hepatic flexure (extended right hemicolectomy for the transverse colon); large polyps not removable endoscopically; right-sided Crohn\'s disease; cecal volvulus; appendiceal neoplasm.',
    caption='The right colon is removed with its ileocolic, right colic and right branch of the middle colic vessels and their lymph nodes (complete mesocolic excision in some centres). The ileum is joined to the transverse colon, usually side-to-side and stapled. At colonoscopy there is no cecum, appendiceal orifice or ileocecal valve: the anastomosis is the end of the colon, often with a short blind end beside it, and the small bowel is entered straight through it. Surveillance colonoscopy after cancer resection is at 1 year, then per guideline intervals.',
    svgLayers=layers(('cecumAsc', 'ghost'), ('tiGhost', 'ghost'), ('transProxGhost', 'ghost'), ('transDistal', 'native'),
                     ('descending', 'native'), ('sigmoid', 'native'), ('rectum', 'native'), ('analCanal', 'native'), ('ileumRH', 'native')),
    anastomoses=[{'x': 300, 'y': 126, 'name': 'Ileotransverse anastomosis'}],
    labels=[lbl('Resected right colon', 204, 230, 230, 'L', 'cecumAsc'), lbl('Ileotransverse anast.', 296, 128, 140, 'L', 'ileumRH'),
            lbl('Resected TI/cecum', 206, 360, 360, 'L', 'cecumAsc'), lbl('Anal canal', 351, 446, 450, 'L', 'analCanal'),
            lbl('Transverse colon', 380, 110, 100, 'R', 'transDistal'), lbl('Small bowel', 396, 200, 200, 'R', 'ileumRH'),
            lbl('Descending colon', 490, 236, 236, 'R', 'descending'), lbl('Sigmoid colon', 470, 340, 340, 'R', 'sigmoid'),
            lbl('Rectum', 362, 400, 400, 'R', 'rectum')],
    table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Colonoscopy; the ileotransverse anastomosis is the end of the colon'},
    texts=[], notes=[],
    effects=[eff('p', 260, 250, 'Loss of the ileocecal valve', 'Faster transit and small bowel bacterial overgrowth are more likely; looser stools are common early.', 'ileumRH'),
             eff('p', 410, 200, 'Bile acid diarrhea', 'Removing more than a short length of terminal ileum can cause bile acid diarrhea (responds to bile acid sequestrants). B12 is rarely affected after a standard resection.'),
             eff('c', 314, 140, 'Anastomotic leak or bleeding', 'Leak in roughly 1–4%; staple-line bleeding presents early as maroon stool and usually settles.'),
             eff('c', 222, 290, 'Missing landmarks', 'No valve or appendiceal orifice to confirm a complete colonoscopy; photograph the anastomosis instead.')]))

VIEWS.append(dict(
    after='rhemi', id='lhemi', name='Left hemicolectomy', category='colorectal', frame='lower', ref='normal-lower',
    title='Left hemicolectomy',
    desc='The distal transverse colon, splenic flexure and descending colon are removed; the transverse colon is brought down and joined to the sigmoid colon.',
    indication='Cancer of the distal transverse colon, splenic flexure or descending colon; complicated diverticular disease or ischemic stricture of the left colon.',
    caption='The left colon is removed with the left colic vessels; the splenic flexure is mobilised so the transverse colon reaches the pelvis without tension. The anastomosis (colocolic or colosigmoid) is usually stapled. Colonoscopy passes the anastomosis in the left abdomen; the remaining colon is shorter and the route straighter, so the cecum is often reached quickly.',
    svgLayers=layers(('transDistGhost', 'ghost'), ('descending', 'ghost'), ('sigmoid', 'ghost'), ('cecumAsc', 'native'), ('transProx', 'native'),
                     ('colonPulledLH', 'native'), ('sigmoidDistal', 'native'), ('rectum', 'native'), ('analCanal', 'native'), ('ileumTerminal', 'native')),
    anastomoses=[{'x': 470, 'y': 340, 'name': 'Colosigmoid anastomosis'}],
    labels=[lbl('Ascending colon', 204, 200, 200, 'L', 'cecumAsc'), lbl('Ileocecal valve', 214, 326, 312, 'L', 'ileumTerminal'),
            lbl('Cecum', 206, 372, 372, 'L', 'cecumAsc'), lbl('Anal canal', 351, 446, 450, 'L', 'analCanal'),
            lbl('Transverse colon', 320, 112, 100, 'R', 'transProx'), lbl('Resected left colon', 488, 200, 172, 'R', 'descending'),
            lbl('Colon brought down', 446, 240, 236, 'R', 'colonPulledLH'), lbl('Colosigmoid anast.', 474, 344, 316, 'R', 'colonPulledLH'),
            lbl('Remaining sigmoid', 420, 356, 360, 'R', 'sigmoidDistal'), lbl('Rectum', 362, 400, 400, 'R', 'rectum')],
    table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Colonoscopy past the colosigmoid anastomosis'},
    texts=[], notes=[],
    effects=[eff('p', 446, 280, 'Little absorptive change', 'Water and salt absorption is largely preserved; stool may be looser for some weeks.', 'colonPulledLH'),
             eff('c', 484, 360, 'Leak or anastomotic stricture', 'Leak risk is higher than for a right-sided join; a narrowed anastomosis can be dilated endoscopically.'),
             eff('c', 404, 140, 'Splenic injury', 'Splenic flexure mobilisation can tear the splenic capsule (rare).')]))

VIEWS.append(dict(
    after='lhemi', id='sigcol', name='Sigmoid colectomy', category='colorectal', frame='lower', ref='normal-lower',
    title='Sigmoid colectomy (high anterior resection)',
    desc='The sigmoid colon is removed and the descending colon is joined to the upper rectum (colorectal anastomosis), usually with a circular stapler passed through the anus.',
    indication='Sigmoid cancer; recurrent or complicated diverticulitis (fistula, stricture, abscess after drainage); sigmoid volvulus after detorsion.',
    caption='The sigmoid colon is removed down to the rectosigmoid junction, where the taenia coli splay out, because leaving distal sigmoid raises the risk of recurrent diverticulitis. The descending colon is joined to the top of the rectum (about 12–15 cm from the anal verge on rigid measurement) with a circular stapler. Flexible sigmoidoscopy reaches the anastomosis within the first 15–20 cm; a doughnut-shaped staple ring is normal.',
    svgLayers=layers(('sigmoid', 'ghost'), ('cecumAsc', 'native'), ('transverse', 'native'), ('descToRect', 'native'), ('rectum', 'native'),
                     ('analCanal', 'native'), ('ileumTerminal', 'native')),
    anastomoses=[{'x': 364, 'y': 376, 'name': 'Colorectal anastomosis'}],
    labels=[lbl('Ascending colon', 204, 200, 200, 'L', 'cecumAsc'), lbl('Cecum', 206, 372, 372, 'L', 'cecumAsc'),
            lbl('Anal canal', 351, 446, 450, 'L', 'analCanal'),
            lbl('Transverse colon', 360, 112, 100, 'R', 'transverse'), lbl('Descending colon', 490, 236, 236, 'R', 'descToRect'),
            lbl('Resected sigmoid', 470, 340, 316, 'R', 'sigmoid'), lbl('Colorectal anast.', 368, 378, 368, 'R', 'descToRect'),
            lbl('Rectum', 362, 400, 410, 'R', 'rectum')],
    table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Flexible sigmoidoscopy reaches the anastomosis at ~15–20 cm'},
    texts=[], notes=[],
    effects=[eff('p', 470, 290, 'Bowel function', 'Usually near normal; some patients have more frequent or urgent stools for months.', 'descToRect'),
             eff('c', 380, 362, 'Leak or stricture', 'Colorectal anastomoses leak more often than colocolic ones; strictures respond to balloon dilation.'),
             eff('c', 404, 330, 'Recurrent diverticulitis', 'More likely if distal sigmoid is left behind.')]))

VIEWS.append(dict(
    after='lar', id='apr', name='Abdominoperineal resection (APR)', category='colorectal', frame='lower', ref='normal-lower',
    title='Abdominoperineal resection (APR)',
    desc='The sigmoid colon, rectum and anus are removed through the abdomen and perineum; the perineum is closed and the descending colon is brought out as a permanent end colostomy.',
    indication='Low rectal cancer involving the sphincters or where a functional low anastomosis is not possible; anal cancer persisting or recurring after chemoradiation; some patients with poor baseline continence.',
    caption='There is no rectum or anus afterwards: the perineal wound is closed (sometimes with a muscle flap after radiation) and all stool comes out of the left-sided end colostomy. Endoscopy is only through the stoma. Surveillance after cancer resection is colonoscopy via the stoma at 1 year plus imaging and CEA; any perineal pain, mass or non-healing wound needs examination for recurrence.',
    svgLayers=layers(('sigmoid', 'ghost'), ('rectum', 'ghost'), ('analCanal', 'ghost'), ('cecumAsc', 'native'), ('transverse', 'native'),
                     ('descToStoma', 'native'), ('ileumTerminal', 'native'), ('wallR', 'wall'), ('colostomy', 'native'), ('perinealClosure', 'staple')),
    anastomoses=[],
    labels=[lbl('Ascending colon', 204, 200, 200, 'L', 'cecumAsc'), lbl('Small bowel', 300, 262, 262, 'L', 'ileumTerminal'),
            lbl('Resected rectum', 362, 400, 400, 'L', 'rectum'), lbl('Closed perineum', 340, 452, 446, 'L', 'perinealClosure'),
            lbl('Transverse colon', 360, 112, 100, 'R', 'transverse'), lbl('Descending colon', 490, 200, 200, 'R', 'descToStoma'),
            lbl('Abdominal wall', 512, 250, 250, 'R', 'wallR'), lbl('End colostomy', 524, 304, 300, 'R', 'colostomy'),
            lbl('Resected sigmoid', 430, 358, 350, 'R', 'sigmoid'), lbl('Resected anus', 353, 440, 420, 'R', 'analCanal')],
    table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Colonoscopy via the colostomy only'},
    texts=[], notes=[],
    effects=[eff('p', 498, 330, 'Permanent colostomy', 'Formed stool; some patients irrigate the colostomy to control output.', 'colostomy'),
             eff('c', 352, 432, 'Perineal wound', 'Slow healing, infection, sinus or perineal hernia, especially after radiation.', 'perinealClosure'),
             eff('c', 540, 330, 'Stoma problems', 'Parastomal hernia (common), prolapse, retraction, stenosis.'),
             eff('c', 396, 410, 'Urinary and sexual dysfunction', 'Pelvic nerve injury can cause bladder and erectile or ejaculatory dysfunction.')]))

VIEWS.append(dict(
    after='apr', id='tpc', name='Total proctocolectomy, end ileostomy', category='colorectal', frame='lower', ref='normal-lower',
    title='Total proctocolectomy with end ileostomy',
    desc='The whole colon, rectum and anus are removed and the terminal ileum is brought out as a permanent end (Brooke) ileostomy in the right lower abdomen.',
    indication='Ulcerative colitis or Crohn\'s colitis not suited to a pouch (patient choice, age, poor sphincters, low rectal cancer, Crohn\'s disease); familial adenomatous polyposis with rectal cancer.',
    caption='No colon or rectum remains, so there is no colorectal cancer risk from the large bowel and no colitis. All output comes from the ileostomy, which is spouted 2–3 cm so it drains cleanly into the bag. The perineum is closed, or an intersphincteric dissection keeps the sphincter muscles to help wound healing. Endoscopy is ileoscopy through the stoma (for Crohn\'s recurrence or bleeding). A subtotal colectomy with end ileostomy is the emergency first stage; it leaves a rectal stump that still needs surveillance.',
    svgLayers=layers(('cecumAsc', 'ghost'), ('transverse', 'ghost'), ('descending', 'ghost'), ('sigmoid', 'ghost'), ('rectum', 'ghost'), ('analCanal', 'ghost'),
                     ('wallL', 'wall'), ('tpcIleum', 'native'), ('endIleostomy', 'native'), ('perinealClosure', 'staple')),
    anastomoses=[],
    labels=[lbl('Abdominal wall', 160, 200, 200, 'L', 'wallL'), lbl('End ileostomy', 152, 300, 290, 'L', 'endIleostomy'),
            lbl('Resected colon', 206, 360, 360, 'L', 'cecumAsc'), lbl('Closed perineum', 340, 452, 446, 'L', 'perinealClosure'),
            lbl('Resected colon', 360, 112, 100, 'R', 'transverse'), lbl('Small bowel', 396, 200, 200, 'R', 'tpcIleum'),
            lbl('Resected rectum', 362, 400, 400, 'R', 'rectum')],
    table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Ileoscopy via the ileostomy'},
    texts=[], notes=[],
    effects=[eff('p', 196, 300, 'High-volume liquid output', 'Normal output 0.5–1.2 L/day; above 1.5–2 L/day causes dehydration, low sodium and magnesium, and acute kidney injury.', 'tpcIleum'),
             eff('p', 300, 230, 'Kidney stones and gallstones', 'Chronic low urine volume and salt loss raise uric acid and calcium oxalate stone risk.'),
             eff('c', 140, 330, 'Stoma problems', 'Peristomal skin injury, retraction, prolapse, parastomal hernia, blockage by food.'),
             eff('c', 362, 430, 'Perineal wound', 'Delayed healing or persistent sinus, particularly in Crohn\'s disease.', 'perinealClosure')]))

VIEWS.append(dict(
    after='tpc', id='tamis', name='Transanal local excision (TAMIS / TEM)', category='colorectal', frame='lower', ref='normal-lower',
    title='Transanal local excision (TAMIS / TEM)',
    desc='A rectal tumour is removed full-thickness through the anus using a port (TAMIS) or rigid operating proctoscope (TEM); the wall defect is closed or left open. No bowel is removed.',
    indication='Large rectal adenomas not suitable for endoscopic resection; selected early (T1, low-risk) rectal cancers; rectal neuroendocrine tumours; after a good response to neoadjuvant therapy in selected patients.',
    caption='Only a disc of rectal wall is removed, so bowel function is preserved. ESD is the endoscopic alternative for many of the same lesions. The scar is the key surveillance site: flexible sigmoidoscopy or rectal MRI and endoscopic ultrasound at intervals of 3–6 months early on, because local recurrence after excision of a cancer is higher than after radical resection. A high-risk pathology result (deep submucosal invasion, lymphovascular invasion, poor differentiation, positive margin) usually means completion TME surgery or chemoradiation.',
    svgLayers=layers(('cecumAsc', 'native'), ('transverse', 'native'), ('descending', 'native'), ('sigmoid', 'native'), ('rectum', 'native'),
                     ('analCanal', 'native'), ('ileumTerminal', 'native'), ('tamisLesion', 'ghostOutline'), ('tamisClosure', 'staple'), ('tamisPort', 'device')),
    anastomoses=[],
    labels=[lbl('Ascending colon', 204, 200, 200, 'L', 'cecumAsc'), lbl('Excision closure', 356, 404, 404, 'L', 'tamisClosure'),
            lbl('Transanal port', 344, 446, 446, 'L', 'tamisPort'),
            lbl('Transverse colon', 360, 112, 100, 'R', 'transverse'), lbl('Sigmoid colon', 470, 340, 340, 'R', 'sigmoid'),
            lbl('Rectum', 362, 380, 376, 'R', 'rectum'), lbl('Excised tumour', 378, 404, 410, 'R', 'tamisLesion')],
    table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Flexible sigmoidoscopy of the scar (with EUS or MRI for cancer)'},
    texts=[], notes=[],
    effects=[eff('p', 336, 380, 'Bowel function preserved', 'Temporary urgency or soiling from the port stretch is usually short-lived.'),
             eff('c', 388, 396, 'Local recurrence', 'Survey the scar closely; recurrence after excised cancer may be salvaged by radical surgery.', 'tamisLesion'),
             eff('c', 330, 420, 'Bleeding, stricture, or entry into the peritoneum', 'Upper anterior rectal lesions lie above the peritoneal reflection; a full-thickness defect there needs secure closure.')]))

# =============================================================== GASTRIC
VIEWS.append(dict(
    after='b2', id='vagpyl', name='Truncal vagotomy + pyloroplasty', category='gastric', frame='upper', ref='normal',
    title='Truncal vagotomy and pyloroplasty',
    desc='Both vagal trunks are divided at the lower esophagus to cut acid secretion, and the pylorus is opened lengthwise and closed crosswise (Heineke–Mikulicz) so the denervated stomach can empty.',
    indication='Historic operation for peptic ulcer disease; still used occasionally for bleeding or perforated ulcer that persists despite PPI and H. pylori treatment. Pyloroplasty alone is also used for gastroparesis.',
    caption='Vagotomy removes vagal stimulation of acid and of antral motility, so a drainage procedure is needed: pyloroplasty here, or a gastrojejunostomy. Vagotomy with antrectomy is the Billroth I or II reconstruction (see those views). The stomach and papilla are in normal position, so standard upper endoscopy and ERCP are possible; the pylorus looks wide and scarred. Selective and highly selective vagotomy spare the vagal branches to the pylorus and gut and need no drainage, but are now rarely performed.',
    svgLayers=layers(*UPPER_BASE, ('vagusAnt', 'cut'), ('vagusPost', 'cut'), ('vagCut', 'staple'), ('pyloroplasty', 'staple')),
    anastomoses=[],
    labels=[lbl('Liver', 142, 62, 66, 'L', 'liver'), lbl('Anterior vagal trunk', 331, 40, 30, 'L', 'vagusAnt'),
            lbl('Common bile duct', 251, 200, 186, 'L', 'cbd'), lbl('Pyloroplasty', 318, 224, 236, 'L', 'pyloroplasty'),
            lbl('Major papilla', 236, 283, 287, 'L', 'papilla'), lbl('Duodenum', 232, 322, 326, 'L', 'duodenalCLoop'),
            lbl('Posterior vagal trunk', 350, 30, 30, 'R', 'vagusPost'), lbl('Divided trunks', 354, 58, 66, 'R', 'vagCut'),
            *UP_LABELS_R[1:]],
    table={'papilla': 'Yes', 'limbs': 'Not applicable', 'ercp': 'Standard duodenoscope; wide, scarred pylorus'},
    texts=[], notes=[],
    effects=[eff('p', 420, 150, 'Less acid; slower solid emptying', 'Acid output falls by about half; solid emptying slows while liquids empty fast through the opened pylorus.', 'stomach'),
             eff('c', 300, 238, 'Dumping', 'Rapid entry of sugary liquids into the duodenum causes early dumping (cramps, flushing, diarrhea) and late hypoglycemia.'),
             eff('c', 380, 110, 'Post-vagotomy diarrhea', 'Episodic watery diarrhea after truncal vagotomy; bile acid sequestrants can help.'),
             eff('c', 470, 222, 'Gastric stasis and bezoars', 'Incomplete emptying can leave food residue at endoscopy.')]))

VIEWS.append(dict(
    after='vagpyl', id='gparesis', name='Gastroparesis: G-POEM, pyloroplasty, stimulator', category='gastric', frame='upper', ref='normal',
    title='Gastroparesis procedures: G-POEM, pyloroplasty and gastric electrical stimulator',
    desc='G-POEM cuts the pyloric muscle from inside a submucosal tunnel entered in the antrum; surgical pyloroplasty or pyloromyotomy opens the pylorus from outside; a gastric electrical stimulator has two leads in the antral muscle and a pulse generator under the skin.',
    indication='Refractory gastroparesis with delayed gastric emptying on scintigraphy despite diet, glycemic control and medicines. Pyloric therapies suit nausea and vomiting with evidence of pyloric dysfunction; the stimulator is used mainly for refractory nausea and vomiting in diabetic gastroparesis (humanitarian device exemption).',
    caption='In G-POEM, the endoscopist makes a mucosal entry on the greater curvature or posterior wall of the antrum about 3–5 cm from the pylorus, tunnels to the pylorus in the submucosa, divides the pyloric muscle, then closes the entry with clips. The stomach otherwise stays normal, so later endoscopy and ERCP are standard. A stimulator\'s leads sit in the antral muscle and the generator in the abdominal wall: avoid diathermy near the leads, and check MRI conditions before any scan.',
    svgLayers=layers(*UPPER_BASE, ('gpoemTunnel', 'device'), ('gpoemCut', 'cut'), ('gpoemClips', 'device'), ('wallRight', 'wall'), ('gesLeads', 'device'), ('gesBox', 'device')),
    anastomoses=[],
    labels=[lbl('Liver', 142, 62, 66, 'L', 'liver'), lbl('Common bile duct', 251, 200, 196, 'L', 'cbd'),
            lbl('Pyloric myotomy', 330, 226, 236, 'L', 'gpoemCut'), lbl('Major papilla', 236, 283, 287, 'L', 'papilla'),
            lbl('Duodenum', 232, 322, 326, 'L', 'duodenalCLoop'),
            lbl('Esophagus', 344, 50, 44, 'R', 'esophagus'), lbl('Stomach', 460, 160, 150, 'R', 'stomach'),
            lbl('Stimulator leads', 476, 248, 196, 'R', 'gesLeads'), lbl('Pulse generator', 538, 240, 232, 'R', 'gesBox'),
            lbl('Antral tunnel entry', 414, 242, 268, 'R', 'gpoemClips'), lbl('Submucosal tunnel', 380, 244, 300, 'R', 'gpoemTunnel'),
            lbl('Jejunum', 434, 404, 408, 'R', 'jejunum')],
    table={'papilla': 'Yes', 'limbs': 'Not applicable', 'ercp': 'Standard duodenoscope'},
    texts=[], notes=[{'title': 'Pyloric and device options', 'head': ['Option', 'Approach', 'Notes'],
                      'rows': [['G-POEM', 'Endoscopic, submucosal tunnel', 'Short stay; capnoperitoneum, bleeding, mucosal injury; symptom response about 60–80% in uncontrolled series'],
                               ['Surgical pyloroplasty / pyloromyotomy', 'Laparoscopic, from the serosa', 'Often combined with a stimulator or feeding jejunostomy'],
                               ['Gastric electrical stimulator', 'Leads in antral muscle, generator in the abdominal wall', 'Helps nausea and vomiting more than emptying; infection, lead migration, battery change'],
                               ['Pyloric botulinum toxin', 'Endoscopic injection', 'Not better than sham in controlled trials; sometimes used to predict response']]}],
    effects=[eff('p', 360, 212, 'Faster gastric emptying', 'Pyloric therapies speed solid emptying; the stimulator mainly reduces nausea and vomiting.', 'stomach'),
             eff('c', 402, 228, 'Tunnel complications', 'Capnoperitoneum, bleeding, mucosal perforation or delayed leak at the entry site.'),
             eff('c', 300, 240, 'Dumping or bile reflux', 'A wide-open pylorus can cause dumping or bile reflux.'),
             eff('c', 528, 262, 'Device problems', 'Pocket infection, lead dislodgement or erosion; avoid diathermy near the leads.')]))

# =============================================================== BILIARY
VIEWS.append(dict(
    after='eusbd', id='pcchole', name='Percutaneous cholecystostomy', category='biliary', frame='upper', ref='normal',
    title='Percutaneous cholecystostomy',
    desc='Under ultrasound or CT guidance a pigtail drain is placed through the skin into the gallbladder, usually crossing a short segment of liver (transhepatic) to lower the risk of bile leak.',
    indication='Acute cholecystitis in patients too unwell or high-risk for cholecystectomy (Tokyo grade II–III with organ failure or major comorbidity); acalculous cholecystitis in critical illness; bridge to surgery.',
    caption='The drain decompresses the gallbladder and controls sepsis; it is usually left for at least 2–6 weeks so a tract matures before removal (transhepatic tracts mature faster). A cholangiogram through the tube before removal checks cystic duct patency. Cholecystectomy is advised once fit; otherwise long-term tube, removal with recurrence risk, or conversion to EUS-guided gallbladder drainage. EUS-GBD with a lumen-apposing stent is the main alternative in experienced centres and in one randomised trial had fewer adverse events, reinterventions and recurrent cholecystitis at 1 year.',
    svgLayers=layers(*UPPER_BASE, ('gallbladder', 'gb'), ('cysticDuct', 'bile'), ('skinL', 'wall'), ('cholTube', 'device'), ('cholePigtail', 'device')),
    anastomoses=[],
    labels=[lbl('Abdominal wall', 131, 160, 160, 'L', 'skinL'), lbl('Transhepatic drain', 150, 114, 96, 'L', 'cholTube'),
            lbl('Liver', 160, 50, 50, 'L', 'liver'), lbl('Gallbladder', 200, 176, 200, 'L', 'gallbladder'), lbl('Pigtail in gallbladder', 214, 168, 236, 'L', 'cholePigtail'),
            lbl('Major papilla', 236, 283, 287, 'L', 'papilla'), lbl('Duodenum', 232, 322, 326, 'L', 'duodenalCLoop'),
            lbl('Cystic duct', 244, 178, 150, 'R', 'cysticDuct'), lbl('Common bile duct', 251, 220, 220, 'R', 'cbd'),
            *UP_LABELS_R],
    table={'papilla': 'Yes', 'limbs': 'Not applicable', 'ercp': 'Standard duodenoscope; cholangiogram via the tube'},
    texts=[], notes=[],
    effects=[eff('p', 196, 136, 'Bile drains externally', 'Drain output is usually small once the cystic duct is patent; large outputs suggest CBD obstruction.', 'cholTube'),
             eff('c', 180, 192, 'Dislodgement or bile leak', 'Tube displacement is the commonest problem; bile peritonitis if the tract has not matured.'),
             eff('c', 226, 140, 'Bleeding', 'Hepatic or gallbladder wall bleeding, especially with coagulopathy.'),
             eff('c', 160, 230, 'Recurrent cholecystitis', 'Common after tube removal without cholecystectomy.')]))

VIEWS.append(dict(
    after='pcchole', id='ptbd', name='Percutaneous transhepatic biliary drain (PTBD)', category='biliary', frame='upper', ref='normal',
    title='Percutaneous transhepatic biliary drainage (PTBD)',
    desc='A drain is placed through the skin and liver into a bile duct above an obstruction. An internal–external drain crosses the obstruction and papilla into the duodenum, with side holes above and below the stricture; an external drain ends above it.',
    indication='Biliary obstruction when ERCP fails or is not possible (altered anatomy, duodenal obstruction); complex hilar strictures; bile leaks; access for rendezvous ERCP, stone removal, cholangioscopy or metal stent placement.',
    caption='Bile can be drained into the bag (capped tube open) or, once the stricture is crossed, internally into the duodenum by capping the tube. The tract can later be used to place a metal stent across the obstruction and remove the tube, or to pass a wire to the papilla for a rendezvous ERCP. Compared with EUS-guided biliary drainage, PTBD has more adverse events and reinterventions in pooled data, but needs no endoscopic access.',
    svgLayers=layers(*UPPER_BASE, ('headMass', 'mass'), ('rhdPT', 'bile'), ('skinL', 'wall'), ('ptbdDrain', 'device'), ('ptbdTip', 'device')),
    anastomoses=[],
    labels=[lbl('Abdominal wall', 131, 180, 180, 'L', 'skinL'), lbl('PTBD drain', 150, 90, 100, 'L', 'ptbdDrain'),
            lbl('Liver', 160, 50, 50, 'L', 'liver'), lbl('Right hepatic duct', 210, 108, 140, 'L', 'rhdPT'),
            lbl('Obstructing mass', 252, 290, 290, 'L', 'headMass'), lbl('Drain tip', 252, 326, 330, 'L', 'ptbdTip'),
            lbl('Common bile duct', 251, 230, 240, 'L', 'cbd'), *UP_LABELS_R],
    table={'papilla': 'Crossed by the drain', 'limbs': 'Not applicable', 'ercp': 'Rendezvous ERCP over a PTBD wire, or stent via the tract'},
    texts=[], notes=[],
    effects=[eff('p', 270, 186, 'Bile can go in or out', 'Capped, bile flows internally and is absorbed; open, it drains to the bag and fluid, sodium and bicarbonate are lost.', 'ptbdDrain'),
             eff('c', 186, 74, 'Bleeding and hemobilia', 'Arterial injury can cause hemobilia (blood in the tube, melena, anemia); needs angiography.'),
             eff('c', 222, 120, 'Cholangitis and leak', 'Fever with a blocked or displaced tube; pericatheter bile leak.'),
             eff('c', 138, 210, 'Tube care', 'Pain at the skin site, dislodgement, and routine exchange every 2–3 months.')]))

VIEWS.append(dict(
    after='chole', id='ampullectomy', name='Ampullectomy (endoscopic papillectomy)', category='biliary', frame='upper', ref='normal',
    title='Endoscopic papillectomy (ampullectomy)',
    desc='An ampullary adenoma is removed with a snare at ERCP, usually en bloc, and a pancreatic stent is placed to prevent pancreatitis; a biliary stent may be added. Surgical transduodenal ampullectomy or sphincteroplasty opens the duodenum and excises or widens the papilla.',
    indication='Ampullary adenomas without intraductal extension of more than about 1 cm (or growth that can be treated), and selected small T1 cancers; familial adenomatous polyposis. Surgical transduodenal ampullectomy for larger or unresectable lesions in poor surgical candidates; sphincteroplasty for papillary stenosis.',
    caption='Afterwards the papilla is a flat scar with separate biliary and pancreatic orifices. The pancreatic stent is removed or checked for spontaneous passage within 1–2 weeks. Surveillance duodenoscopy with a side-viewing scope and biopsies is done at about 3 months, then every 6–12 months, because residual or recurrent adenoma is common (about 15–30%). Cannulation at later ERCP is usually easy, but the orifices can stenose.',
    svgLayers=layers(*UPPER_BASE, ('ampLesion', 'ghostOutline'), ('pductHead', 'pduct'), ('pancStent', 'device')),
    anastomoses=[],
    labels=[lbl('Liver', 142, 62, 66, 'L', 'liver'), lbl('Common bile duct', 251, 200, 204, 'L', 'cbd'),
            lbl('Resected adenoma', 226, 276, 262, 'L', 'ampLesion'), lbl('Papillectomy scar', 236, 283, 296, 'L', 'papilla'),
            lbl('Duodenum', 232, 322, 330, 'L', 'duodenalCLoop'),
            lbl('Pancreatic stent', 270, 297, 310, 'R', 'pancStent'), lbl('Pancreatic duct', 330, 298, 272, 'R', 'pductHead'),
            lbl('Esophagus', 344, 50, 44, 'R', 'esophagus'), lbl('Stomach', 476, 190, 186, 'R', 'stomach'),
            lbl('Pancreas', 486, 268, 236, 'R', 'pancreas'), lbl('Jejunum', 434, 404, 408, 'R', 'jejunum')],
    table={'papilla': 'Excised (separate bile and pancreatic orifices)', 'limbs': 'Not applicable', 'ercp': 'Duodenoscope surveillance with biopsy'},
    texts=[], notes=[],
    effects=[eff('c', 214, 296, 'Pancreatitis', 'About 5–15%; reduced by prophylactic pancreatic stenting and rectal NSAID.', 'papilla'),
             eff('c', 210, 260, 'Bleeding', 'Immediate or delayed (up to about 2 weeks); usually managed endoscopically.'),
             eff('c', 258, 312, 'Perforation', 'Retroperitoneal perforation in a few percent.'),
             eff('c', 290, 330, 'Recurrence and stenosis', 'Residual or recurrent adenoma, and biliary or pancreatic orifice stenosis.')]))

# =============================================================== TRANSPLANT
VIEWS.append(dict(
    after='ldlt', id='panctx', name='Pancreas transplant (enteric drainage)', category='transplant', frame='upper', ref='normal',
    title='Pancreas transplant with enteric exocrine drainage',
    desc='A donor pancreas with a short segment of donor duodenum is placed, usually in the right iliac fossa; the donor duodenum is joined to the recipient small bowel to drain pancreatic juice. The native pancreas stays in place.',
    indication='Type 1 diabetes with kidney failure (simultaneous pancreas–kidney transplant), after a kidney transplant, or alone for severe hypoglycemia unawareness.',
    caption='Graft arteries go to the iliac artery on a Y-graft and the portal vein to the iliac vein or (less often) the portal system. The donor duodenal segment is closed at both ends and joined side-to-side to the jejunum or ileum (duodenojejunostomy), or in older bladder-drained grafts to the bladder. The graft papilla is not used for ERCP: the native papilla and bile duct are unchanged. The donor duodenum can be reached with enteroscopy for biopsy (rejection, CMV) or to treat bleeding from the duodenojejunostomy, which can recur late.',
    svgLayers=layers(*UPPER_BASE, ('graftDuo', 'roux'), ('graftDuoStaple', 'staple'), ('graftPanc', 'pancreas')),
    anastomoses=[{'x': 226, 'y': 432, 'name': 'Duodenojejunostomy (donor duodenum to recipient bowel)'}],
    labels=[lbl('Liver', 142, 62, 66, 'L', 'liver'), lbl('Common bile duct', 251, 200, 204, 'L', 'cbd'),
            lbl('Native papilla', 236, 283, 270, 'L', 'papilla'), lbl('Native duodenum', 232, 322, 306, 'L', 'duodenalCLoop'),
            lbl('Closed duodenal end', 204, 334, 340, 'L', 'graftDuoStaple'), lbl('Donor duodenum', 170, 386, 380, 'L', 'graftDuo'),
            lbl('Duodenojejunostomy', 222, 432, 420, 'L', 'graftDuo'),
            lbl('Esophagus', 344, 50, 44, 'R', 'esophagus'), lbl('Stomach', 476, 190, 186, 'R', 'stomach'),
            lbl('Native pancreas', 486, 268, 272, 'R', 'pancreas'), lbl('Pancreas graft', 270, 370, 360, 'R', 'graftPanc'),
            lbl('Recipient jejunum', 434, 404, 408, 'R', 'jejunum')],
    table={'papilla': 'Native papilla intact; graft papilla not accessible for ERCP', 'limbs': 'Donor duodenum ~10 cm', 'ercp': 'Standard duodenoscope for native ducts; enteroscopy for the graft duodenum'},
    texts=[], notes=[],
    effects=[eff('p', 240, 372, 'Insulin from the graft', 'Graft insulin drains to systemic (iliac) veins in most cases, so peripheral insulin levels are high.', 'graftPanc'),
             eff('c', 248, 440, 'Bleeding at the anastomosis', 'GI bleeding from the duodenojejunostomy or donor duodenal ulcers (CMV, rejection, ischemia).'),
             eff('c', 150, 360, 'Leak or graft thrombosis', 'Early duodenal stump leak or vascular thrombosis may need graft removal.'),
             eff('c', 290, 392, 'Graft pancreatitis and rejection', 'Rising lipase or amylase and hyperglycemia; biopsy via enteroscopy or percutaneously.')]))

VIEWS.append(dict(
    after='panctx', id='itx', name='Intestinal / multivisceral transplant', category='transplant', frame='lower', ref='normal-lower',
    title='Intestinal and multivisceral transplant',
    desc='A donor small bowel is joined proximally to the recipient jejunum (or duodenum) and distally to the recipient colon; a temporary loop ("chimney") ileostomy allows repeated endoscopy and biopsy. Multivisceral grafts also include stomach, duodenum, pancreas and sometimes liver.',
    indication='Intestinal failure with life-threatening complications of parenteral nutrition (loss of venous access, recurrent line sepsis, PN-associated liver disease), ultrashort bowel, unresectable desmoid or mesenteric tumours; multivisceral for diffuse dysmotility or extensive portomesenteric thrombosis.',
    caption='Rejection is common and silent early, so the graft ileum is examined through the stoma with ileoscopy and biopsies, typically 1–2 times a week at first and then less often; the stoma is closed later. Endoscopic signs of rejection are friable or ulcerated mucosa, loss of villi and reduced peristalsis; CMV and EBV-related lymphoproliferative disease are other causes of bleeding and ulcers.',
    svgLayers=layers(('cecumAsc', 'native'), ('transverse', 'native'), ('descending', 'native'), ('sigmoid', 'native'), ('rectum', 'native'), ('analCanal', 'native'),
                     ('itxStub', 'native'), ('itxGraft', 'roux'), ('wallL', 'wall'), ('itxChimney', 'roux'), ('itxStoma', 'native')),
    anastomoses=[{'x': 330, 'y': 170, 'name': 'Proximal anastomosis (recipient jejunum to graft)'}, {'x': 214, 'y': 326, 'name': 'Distal anastomosis (graft ileum to colon)'}],
    labels=[lbl('Abdominal wall', 160, 200, 200, 'L', 'wallL'), lbl('Chimney ileostomy', 154, 304, 290, 'L', 'itxStoma'),
            lbl('Graft ileocolic anast.', 216, 326, 332, 'L', 'itxGraft'), lbl('Recipient colon', 206, 372, 372, 'L', 'cecumAsc'),
            lbl('Recipient jejunum', 290, 150, 140, 'R', 'itxStub'), lbl('Proximal anast.', 332, 172, 176, 'R', 'itxGraft'),
            lbl('Donor small bowel', 396, 200, 216, 'R', 'itxGraft'), lbl('Descending colon', 490, 236, 256, 'R', 'descending'),
            lbl('Sigmoid colon', 470, 340, 340, 'R', 'sigmoid'), lbl('Rectum', 362, 400, 400, 'R', 'rectum')],
    table={'papilla': 'Native (isolated graft); donor papilla in multivisceral grafts', 'limbs': 'Graft small bowel length varies', 'ercp': 'Ileoscopy via the chimney stoma; enteroscopy'},
    texts=[], notes=[],
    effects=[eff('p', 384, 222, 'Graft adaptation', 'Absorption recovers over weeks to months as PN is weaned; lymphatic drainage is interrupted, so fat absorption recovers last.', 'itxGraft'),
             eff('c', 330, 300, 'Acute rejection', 'Watch for rising stoma output, fever and bleeding; biopsy through the stoma.'),
             eff('c', 186, 270, 'Infection and PTLD', 'CMV enteritis and EBV-driven lymphoproliferative disease cause ulcers and bleeding.'),
             eff('c', 254, 340, 'Leak, stricture, GVHD', 'Anastomotic leak or stricture; graft-versus-host disease is more common than after solid organ transplant.')]))

# =============================================================== HEPATIC
VIEWS.append(dict(
    after='hepatectomy', id='ldt', name='Liver-directed therapy (TACE, Y-90, ablation, HAI)', category='portal', frame='portal', ref='normal-portal',
    title='Liver-directed therapy: TACE, radioembolization, ablation and hepatic artery infusion',
    desc='Liver tumours draw blood mainly from the hepatic artery. TACE and radioembolization (Y-90) deliver chemotherapy-loaded or radioactive particles through a catheter in the hepatic artery; thermal ablation destroys small tumours with a needle probe; a hepatic artery infusion (HAI) pump delivers chemotherapy into the hepatic artery.',
    indication='HCC that cannot be resected or transplanted, or as a bridge or downstaging to transplant (TACE, Y-90); small HCC up to about 3 cm (ablation); colorectal liver metastases (ablation, HAI pump, Y-90 in selected patients).',
    caption='Embolization works because tumours are fed by the hepatic artery whereas normal liver gets about 75% of its blood from the portal vein, so portal vein flow should be adequate (main portal vein thrombosis is a relative contraindication for TACE). Before Y-90, a mapping angiogram embolizes vessels to the stomach and duodenum, such as the gastroduodenal and right gastric arteries, and measures lung shunting, because particles reaching the gut cause radiation ulcers. HAI pump catheters sit in the gastroduodenal artery. After any of these, ERCP and the papilla are unchanged; new gastric or duodenal ulcers after Y-90 or HAI should raise suspicion of misplaced particles or drug.',
    svgLayers=layers(('liverP', 'liver'), ('pv', 'vein'), ('rpv', 'vein'), ('lpv', 'vein'), ('smv', 'vein'), ('splenicV', 'vein'), ('spleenP', 'organ'),
                     ('ivc', 'sysvein'), ('rhv', 'sysvein'), ('mhv', 'sysvein'), ('lhv', 'sysvein'),
                     ('hccR', 'mass'), ('hccL', 'mass'), ('hepArt', 'artery'), ('taceCath', 'device'), ('embolics', 'device'),
                     ('ablProbe', 'device'), ('ablZone', 'cut'), ('haiCath', 'device'), ('haiPump', 'device')),
    anastomoses=[],
    labels=[lbl('Liver', 156, 46, 46, 'L', 'liverP'), lbl('Tumour (TACE/Y-90)', 214, 94, 90, 'L', 'hccR'),
            lbl('Embolic particles', 224, 100, 122, 'L', 'embolics'), lbl('Hepatic artery', 300, 206, 200, 'L', 'hepArt'),
            lbl('Portal vein', 296, 230, 236, 'L', 'pv'), lbl('Catheter from groin', 338, 400, 400, 'L', 'taceCath'),
            lbl('IVC', 362, 160, 170, 'R', 'ivc'), lbl('Ablation probe', 430, 24, 24, 'R', 'ablProbe'), lbl('Ablation zone', 432, 80, 70, 'R', 'ablZone'),
            lbl('Tumour (ablated)', 422, 86, 110, 'R', 'hccL'), lbl('Splenic vein', 440, 242, 232, 'R', 'splenicV'),
            lbl('HAI catheter', 420, 300, 300, 'R', 'haiCath'), lbl('HAI pump', 516, 392, 380, 'R', 'haiPump')],
    table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Standard duodenoscope; check for post-Y-90 or HAI gastroduodenal ulcers'},
    texts=[], notes=[{'title': 'Comparing the options', 'head': ['Therapy', 'How it works', 'Main risks'],
                      'rows': [['TACE (conventional or drug-eluting beads)', 'Chemotherapy plus embolic particles into tumour-feeding arteries', 'Post-embolization syndrome (pain, fever, nausea), liver decompensation, abscess (higher after biliary-enteric anastomosis or sphincterotomy)'],
                               ['Radioembolization (Y-90)', 'Radioactive microspheres; little embolic effect', 'Radiation-induced liver disease, GI ulcers from non-target spread, radiation pneumonitis if lung shunt is high'],
                               ['Thermal ablation (RFA, microwave)', 'Percutaneous needle probe heats the tumour and a margin', 'Bleeding, bile duct injury near the hilum, abscess, tract seeding'],
                               ['HAI pump', 'Floxuridine infused into the gastroduodenal artery', 'Chemical cholangitis and biliary sclerosis, gastroduodenal ulcer, pump pocket or catheter problems']]}],
    effects=[eff('p', 256, 156, 'Dual blood supply', 'Tumour is fed by the hepatic artery while normal liver relies mostly on the portal vein, so arterial therapy spares the liver.', 'hepArt'),
             eff('c', 192, 72, 'Post-embolization syndrome', 'Pain, fever and nausea for several days after TACE; transaminases rise transiently.'),
             eff('c', 300, 300, 'Non-target embolization', 'Particles or drug reaching the stomach, duodenum, gallbladder or pancreas cause ulcers, cholecystitis or pancreatitis.'),
             eff('c', 470, 128, 'Liver decompensation and biliary injury', 'Ascites, jaundice or encephalopathy in borderline liver function; bilomas or biliary strictures after ablation or HAI.')]))

# =============================================================== FOREGUT
VIEWS.append(dict(
    after='fundo', id='pehr', name='Paraesophageal hernia repair ± gastropexy', category='esophageal', frame='upper', ref='normal',
    title='Paraesophageal hernia repair with fundoplication and gastropexy',
    desc='The stomach is reduced from the chest, the hernia sac is excised, the widened hiatus is closed with sutures (sometimes reinforced with mesh), usually with a fundoplication; a gastropexy or gastrostomy may anchor the stomach to the abdominal wall.',
    indication='Symptomatic paraesophageal (type II–IV) hiatal hernia: obstructive symptoms, anemia or Cameron lesions, aspiration, or acute gastric volvulus; gastropexy alone for frail patients.',
    caption='After repair the GE junction should sit below the diaphragm with a wrap around the distal esophagus. At endoscopy look for the wrap (an intact fundoplication is seen on retroflexion hugging the scope), recurrence of the hernia (common on imaging, often asymptomatic), or a slipped wrap. A gastropexy is a row of sutures or T-fasteners from the anterior stomach to the abdominal wall; a PEG used as a pexy leaves the stomach fixed at the tube site.',
    svgLayers=layers(*UPPER_BASE, ('pehGhost', 'ghostOutline'), ('diaphragm', 'wall'), ('cruraSut', 'staple'), ('pehWrap', 'roux'), ('wallRight', 'wall'), ('gastropexy', 'staple')),
    anastomoses=[],
    labels=[lbl('Liver', 142, 62, 66, 'L', 'liver'), lbl('Cruroplasty', 326, 72, 96, 'L', 'cruraSut'),
            lbl('Fundoplication', 326, 90, 130, 'L', 'pehWrap'), lbl('Common bile duct', 251, 200, 204, 'L', 'cbd'),
            lbl('Major papilla', 236, 283, 287, 'L', 'papilla'), lbl('Duodenum', 232, 322, 326, 'L', 'duodenalCLoop'),
            lbl('Esophagus', 340, 30, 20, 'R', 'esophagus'), lbl('Reduced hernia', 430, 30, 44, 'R', 'pehGhost'),
            lbl('Diaphragm', 500, 72, 80, 'R', 'diaphragm'), lbl('Gastropexy', 486, 160, 150, 'R', 'gastropexy'),
            lbl('Stomach', 440, 200, 196, 'R', 'stomach'), lbl('Pancreas', 486, 268, 272, 'R', 'pancreas'), lbl('Jejunum', 434, 404, 408, 'R', 'jejunum')],
    table={'papilla': 'Yes', 'limbs': 'Not applicable', 'ercp': 'Standard duodenoscope; gentle passage through the wrap'},
    texts=[], notes=[],
    effects=[eff('p', 380, 120, 'Reflux barrier restored', 'The wrap and hiatal closure reduce reflux; belching and vomiting may be limited.', 'pehWrap'),
             eff('c', 300, 56, 'Recurrence', 'Radiologic recurrence is common (up to about a quarter to a half long term), mostly small and asymptomatic.'),
             eff('c', 368, 100, 'Dysphagia and gas bloat', 'A tight wrap or narrow hiatus causes dysphagia; dilation helps some patients.'),
             eff('c', 512, 180, 'Gastropexy site', 'Pain, leak or infection at fixation points.')]))

VIEWS.append(dict(
    after='duostent', id='esostent', name='Esophageal stent', category='endoscopic', frame='upper', ref='normal',
    title='Esophageal self-expanding metal stent',
    desc='A covered or partially covered self-expanding metal stent is placed across an esophageal stricture, fistula or leak under endoscopic and fluoroscopic guidance.',
    indication='Dysphagia from malignant esophageal or GE junction obstruction (palliation); malignant tracheoesophageal fistula; leaks or perforations; refractory benign strictures (temporary, fully covered stents).',
    caption='Stents crossing the GE junction abolish the lower sphincter barrier, so reflux and aspiration follow: advise sitting up, PPI, and anti-reflux valve stents in some cases. Stents for malignant dysphagia relieve symptoms faster than brachytherapy but the effect lasts less; avoid stenting before curative surgery. Food bolus impaction, tumour ingrowth or overgrowth and migration (most with fully covered stents) are managed endoscopically. Benign-disease stents are removed by about 6–8 weeks to limit embedding.',
    svgLayers=layers(*UPPER_BASE, ('esoMass', 'mass'), ('esoStent', 'stent')),
    anastomoses=[],
    labels=[lbl('Liver', 142, 62, 66, 'L', 'liver'),
            lbl('Common bile duct', 251, 200, 204, 'L', 'cbd'), lbl('Major papilla', 236, 283, 287, 'L', 'papilla'),
            lbl('Duodenum', 232, 322, 326, 'L', 'duodenalCLoop'),
            lbl('Esophagus', 342, 16, 16, 'R', 'esophagus'), lbl('Covered metal stent', 350, 36, 38, 'R', 'esoStent'), lbl('Obstructing tumour', 350, 64, 64, 'R', 'esoMass'), lbl('Stent end in stomach', 344, 98, 100, 'R', 'esoStent'),
            lbl('Stomach', 476, 190, 186, 'R', 'stomach'), lbl('Pancreas', 486, 268, 272, 'R', 'pancreas'), lbl('Jejunum', 434, 404, 408, 'R', 'jejunum')],
    table={'papilla': 'Yes', 'limbs': 'Not applicable', 'ercp': 'Duodenoscope passed carefully through the stent'},
    texts=[], notes=[],
    effects=[eff('p', 370, 112, 'Reflux across the GE junction', 'A stent across the cardia keeps it open: reflux and aspiration risk.', 'esoStent'),
             eff('c', 312, 30, 'Migration', 'Most common with fully covered stents, often into the stomach.'),
             eff('c', 368, 40, 'Recurrent dysphagia', 'Tumour ingrowth or overgrowth, or food bolus impaction; treat endoscopically.'),
             eff('c', 300, 92, 'Pain, bleeding, fistula', 'Chest pain is common early; late erosion can cause bleeding or fistula.')]))

VIEWS.append(dict(
    after='esostent', id='colstent', name='Colonic stent (SEMS)', category='endoscopic', frame='lower', ref='normal-lower',
    title='Colonic self-expanding metal stent',
    desc='An uncovered self-expanding metal stent is placed across an obstructing colonic tumour, usually in the left colon, under endoscopic and fluoroscopic guidance.',
    indication='Palliation of malignant left-sided colonic obstruction; bridge to elective surgery in selected patients with obstructing left-sided colon cancer (instead of an emergency stoma); extracolonic malignant compression in selected cases.',
    caption='Decompression lets the colon be cleaned and the patient optimised so a single-stage resection can follow, typically within 2 weeks. ESGE advises against stenting for prevention of obstruction or with bevacizumab therapy (higher perforation risk), and against balloon dilation before or after stent placement. Afterwards, colonoscopy cannot pass the stent easily; a CT colonography or colonoscopy after resection completes evaluation of the proximal colon.',
    svgLayers=layers(('cecumAsc', 'native'), ('transverse', 'native'), ('descending', 'native'), ('sigmoid', 'native'), ('rectum', 'native'),
                     ('analCanal', 'native'), ('ileumTerminal', 'native'), ('sigMass', 'mass'), ('colStent', 'stent')),
    anastomoses=[],
    labels=[lbl('Ascending colon', 204, 200, 200, 'L', 'cecumAsc'), lbl('Cecum', 206, 372, 372, 'L', 'cecumAsc'),
            lbl('Anal canal', 351, 446, 450, 'L', 'analCanal'),
            lbl('Transverse colon', 360, 112, 100, 'R', 'transverse'), lbl('Descending colon', 490, 236, 236, 'R', 'descending'),
            lbl('Colonic stent', 456, 348, 316, 'R', 'colStent'), lbl('Obstructing tumour', 432, 366, 366, 'R', 'sigMass'),
            lbl('Rectum', 362, 400, 410, 'R', 'rectum')],
    table={'papilla': 'Not affected', 'limbs': 'Not applicable', 'ercp': 'Flexible sigmoidoscopy to the stent; avoid pushing the scope through'},
    texts=[], notes=[],
    effects=[eff('p', 480, 270, 'Proximal decompression', 'The dilated colon empties within 24–48 h; then bowel prep becomes possible.', 'descending'),
             eff('c', 404, 330, 'Perforation', 'The most feared complication; higher with bevacizumab and steroid therapy.'),
             eff('c', 470, 370, 'Migration or re-obstruction', 'Tumour ingrowth or overgrowth, or stool impaction; manage with stent-in-stent or surgery.'),
             eff('c', 380, 360, 'Tenesmus and pain', 'Stents near the rectum cause pain and urgency; avoid placing in the low rectum.')]))

# ---------------------------------------------------------------- sources added to the page
SOURCES = [
    ('https://doi.org/10.1097/DCR.0000000000002323', 'Vogel JD, et al. ASCRS clinical practice guidelines for the management of colon cancer. Dis Colon Rectum 2022;65:148-177'),
    ('https://doi.org/10.1097/DCR.0000000000003057', 'Langenfeld SJ, et al. ASCRS clinical practice guidelines for the management of rectal cancer 2023 supplement. Dis Colon Rectum 2024;67:18-31'),
    ('https://doi.org/10.1055/a-1140-3017', 'van Hooft JE, et al. Self-expandable metal stents for obstructing colonic and extracolonic cancer: ESGE guideline update 2020. Endoscopy 2020;52:389-407'),
    ('https://doi.org/10.14309/ajg.0000000000001874', 'Camilleri M, et al. ACG clinical guideline: gastroparesis. Am J Gastroenterol 2022;117:1197-1220'),
    ('https://doi.org/10.1093/bjs/znaf183', 'Eckhardt D, et al. Endoscopic and surgical treatment options for gastroparesis: systematic review and network meta-analysis. Br J Surg 2025;112'),
    ('https://doi.org/10.1002/jhbp.516', 'Okamoto K, et al. Tokyo Guidelines 2018: flowchart for the management of acute cholecystitis. J Hepatobiliary Pancreat Sci 2018;25:55-72'),
    ('https://doi.org/10.1136/gutjnl-2019-319996', 'Teoh AYB, et al. EUS-guided gallbladder drainage versus percutaneous cholecystostomy in very high-risk patients (DRAC 1). Gut 2020;69:1085-1091'),
    ('https://doi.org/10.3748/wjg.v28.i27.3514', 'Hassan Z, et al. Percutaneous transhepatic cholangiography vs EUS-guided biliary drainage: systematic review. World J Gastroenterol 2022;28:3514-3523'),
    ('https://doi.org/10.1055/a-1397-3198', 'Vanbiervliet G, et al. Endoscopic management of ampullary tumors: ESGE guideline. Endoscopy 2021;53:429-448'),
    ('https://doi.org/10.1111/ctr.13350', 'Messner F, et al. Late recurrent bleeding episodes from duodenojejunostomy after pancreas transplantation. Clin Transplant 2018;32:e13350'),
    ('https://doi.org/10.1097/MPG.0000000000000871', 'Yeh J, et al. Endoscopy following pediatric intestinal transplant. J Pediatr Gastroenterol Nutr 2015;61:636-640'),
    ('https://doi.org/10.1097/HEP.0000000000000466', 'Singal AG, et al. AASLD practice guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma. Hepatology 2023;78:1922-1965'),
    ('https://doi.org/10.1007/s00464-013-3173-3', 'Kohn GP, et al. Guidelines for the management of hiatal hernia (SAGES). Surg Endosc 2013;27:4409-4428'),
    ('https://doi.org/10.1055/a-1475-0063', 'Spaander MCW, et al. Esophageal stenting for benign and malignant disease: ESGE guideline update 2021. Endoscopy 2021;53:751-762'),
]


def main():
    s = PAGE.read_text()
    m = re.search(r'(<script type="application/json" id="gi-anatomy-data">)(.*?)(</script>)', s, re.S)
    D = json.loads(m.group(2))
    D['base'].update(BASE)
    new_ids = {v['id'] for v in VIEWS}
    views = [v for v in D['views'] if v['id'] not in new_ids]
    for v in VIEWS:
        v = dict(v)
        after = v.pop('after')
        idx = next(i for i, x in enumerate(views) if x['id'] == after)
        order = ['id', 'name', 'category', 'title', 'desc', 'caption', 'svgLayers', 'anastomoses', 'labels', 'table', 'frame', 'ref', 'texts', 'notes', 'effects', 'indication']
        views.insert(idx + 1, {k: v[k] for k in order})
    # sanity: every layer, zone and label target exists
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

    # renderer: an "artery" stroke kind
    if NEW_KIND_ARTERY and "artery:'#C0407A'" not in s:
        s = s.replace("const C={native:'#888780',", "const C={artery:'#C0407A',native:'#888780',", 1)
        s = s.replace("const STROKE={native:C.native,", "const STROKE={artery:C.artery,native:C.native,", 1)
        s = s.replace("const LEG={native:'native',", "const LEG={artery:'artery',native:'native',", 1)
        li = ('<li data-key="artery"><svg width="34" height="14" aria-hidden="true"><line x1="5" y1="7" x2="29" y2="7" style="stroke:#C0407A" '
              'stroke-width="5" stroke-linecap="round" opacity="1"/></svg>Hepatic artery</li>')
        anchor = '<li data-key="sysvein">'
        assert s.count(anchor) == 1
        s = s.replace(anchor, li + anchor)

    # sources
    for url, text in SOURCES:
        if url in s:
            continue
        item = '<li><a href="%s" rel="noopener" target="_blank">%s</a></li>\n' % (url, text)
        anchor = '</ol></div></section>'
        i = s.find(anchor, s.find('id="anat-sources"'))
        s = s[:i] + item + s[i:]

    PAGE.write_text(s)
    print('views:', len(views), 'new:', len(VIEWS))
    return len(views)


if __name__ == '__main__':
    main()
