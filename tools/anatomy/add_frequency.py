#!/usr/bin/env python3
"""Rate how commonly each anatomy view is met in practice and show it on the page.

Tiers (how often a gastroenterologist or hepatologist in Western practice meets the anatomy today):
  4 Very common · 3 Common · 2 Uncommon · 1 Rare or historic
Reference (normal) views get no rating.

Idempotent; run after tools/anatomy/add_procedures.py:
    python3 tools/anatomy/add_frequency.py
"""
import json, re, pathlib

PAGE = pathlib.Path(__file__).resolve().parents[2] / 'anatomy.html'

FREQ = {
    # bariatric
    'rygb': 4, 'sleeve': 4, 'ds': 2, 'oagb': 2, 'revision': 2, 'lagb': 2, 'vbg': 1, 'esg': 2,
    # gastric
    'b1': 1, 'b2': 2, 'vagpyl': 1, 'gparesis': 2, 'tg': 2, 'dgry': 2, 'proxg': 1,
    # pancreatic
    'whipple': 3, 'pppd': 3, 'pgwhipple': 2, 'tpiat': 1, 'distpanc': 3, 'cpdrain': 1, 'central': 1, 'cystgastro': 1,
    # biliary
    'rouxhj': 2, 'cdd': 1, 'ccyst': 1, 'hd': 1, 'hilar': 2, 'kasai': 1, 'chole': 4, 'ampullectomy': 2,
    'eusbd': 2, 'pcchole': 3, 'ptbd': 3,
    # esophageal & foregut
    'esoph': 3, 'interpos': 1, 'tgpouch': 1, 'fundo': 4, 'pehr': 3, 'achalasia': 2, 'zenker': 2, 'tif': 1,
    # transplant
    'ltd2d': 3, 'ltroux': 2, 'ldlt': 2, 'panctx': 2, 'itx': 1,
    # endoscopic
    'necro': 2, 'eusge': 2, 'duostent': 3, 'esostent': 3, 'colstent': 2, 'dmr': 1,
    # small bowel & colorectal
    'ipaa': 3, 'icr': 3, 'rhemi': 4, 'lhemi': 3, 'sigcol': 4, 'strictureplasty': 2, 'ostomy': 4, 'hartmann': 3,
    'tacira': 2, 'lar': 3, 'apr': 3, 'tpc': 2, 'tamis': 2, 'konos': 1, 'sbs': 1,
    # hepatic & portal
    'tips': 3, 'dsrs': 1, 'mesocaval': 1, 'brto': 2, 'hepatectomy': 3, 'ldt': 3,
    # feeding tubes
    'ng': 4, 'nj': 3, 'gtube': 4, 'irg': 3, 'surgg': 2, 'pegj': 3, 'dpej': 2, 'surgj': 2, 'rygbg': 2,
    'btube': 3, 'irgj': 3, 'ventg': 2, 'ngj': 2, 'lapg': 2, 'pteg': 1, 'eusj': 1, 'ace': 1,
}

NOTES = {
    'ventg': 'Mostly palliative care and gynecologic or GI oncology.',
    'pteg': 'Mainly used in Japan; few Western centers.',
    'eusj': 'Emerging, expert centers only.',
    'ace': 'Mostly children (spina bifida, anorectal malformations); some adults.',
    'b1': 'Still a standard reconstruction after distal gastrectomy for cancer in East Asia; in Western practice now met mainly in older patients after ulcer surgery.',
    'b2': 'Common in older patients who had ulcer surgery decades ago and after distal gastrectomy for cancer; rarely done new for ulcers.',
    'vagpyl': 'A historic ulcer operation; met mainly in older patients. Pyloroplasty alone is used for gastroparesis.',
    'vbg': 'Largely abandoned; met in patients operated in the 1980s–90s, often needing revision.',
    'lagb': 'Rarely placed now, but many patients still have a band or need its removal.',
    'oagb': 'Widely performed in Europe, the Middle East and Asia; less common in the United States.',
    'kasai': 'Rare overall but the standard operation for biliary atresia; adult survivors with native livers are increasing.',
    'dmr': 'Investigational; offered mainly in trials.',
    'tif': 'Performed in a limited number of centres.',
    'esg': 'Growing quickly; availability depends on local expertise.',
    'eusbd': 'Increasingly used where EUS expertise is available; numbers vary widely between centres.',
    'eusge': 'Increasingly used where EUS expertise is available; numbers vary widely between centres.',
    'ldlt': 'Common in Asia, where deceased donors are scarce; a minority of transplants in the West.',
    'ccyst': 'More common in East Asian populations; usually done in childhood.',
    'tpiat': 'Done in a small number of specialist centres.',
    'konos': 'Newer technique for Crohn\'s disease; adoption is growing.',
    'gparesis': 'G-POEM is increasingly available; stimulators and surgical pyloroplasty are done in selected centres.',
}

CSS = r'''
/* FREQ CSS START */
.anat-fbars{display:inline-flex;align-items:flex-end;gap:1.5px;height:11px;margin-right:6px;vertical-align:-1px}
.anat-fbars i{display:block;width:3px;border-radius:1px;background:currentColor;opacity:.22}
.anat-fbars i:nth-child(1){height:4px}.anat-fbars i:nth-child(2){height:6px}.anat-fbars i:nth-child(3){height:8.5px}.anat-fbars i:nth-child(4){height:11px}
.anat-fbars i.on{opacity:1}
.anat-btn .anat-fbars{opacity:.9}
.anat-freqbar{display:flex;align-items:center;justify-content:space-between;gap:8px 14px;flex-wrap:wrap;margin:-4px 0 14px;font-size:12.5px;color:var(--muted)}
.anat-freqkey{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}
.anat-freqkey span{display:inline-flex;align-items:center;white-space:nowrap}
.anat-freqkey b{color:var(--ink);font-weight:700;margin-right:2px}
.anat-freqsort{cursor:pointer;font:inherit;font-size:12.5px;font-weight:700;border:1px solid var(--btnline);background:var(--btn);color:var(--btnfg);border-radius:8px;padding:5px 10px;white-space:nowrap}
.anat-freqsort:hover{background:var(--hover)}
.anat-freqsort[aria-pressed="true"]{background:var(--soft);border-color:var(--blue);color:var(--blue2)}
.anat-freqsort:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.anat-freqchip{display:inline-flex;align-items:center;font-size:12px;font-weight:700;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:2px 9px 2px 8px;margin-left:10px;vertical-align:3px;white-space:nowrap}
.anat-freqchip.f4,.anat-freqchip.f3{color:var(--blue2);border-color:var(--blue)}
.anat-freqnote{font-size:13px;color:var(--muted);margin:2px 0 6px}
.anat-freqnote[hidden]{display:none}
.anat-table td.anat-ftd{white-space:nowrap;font-size:13px}
/* FREQ CSS END */
'''

JS = r'''
  // FREQ JS START: how commonly each anatomy is met (data: v.freq 1-4, optional v.freqNote)
  const FREQ={4:['Very common','Met regularly in GI, hepatology and endoscopy practice'],3:['Common','Met often in hospital and endoscopy practice'],
    2:['Uncommon','Met occasionally; more often in referral centres'],1:['Rare or historic','Rarely performed now, or done only in specialist centres']};
  function freqBars(n){const s=document.createElement('span');s.className='anat-fbars';s.setAttribute('aria-hidden','true');
    for(let i=1;i<=4;i++){const b=document.createElement('i');if(i<=n)b.className='on';s.appendChild(b);}return s;}
  function freqMark(btn,v){if(!v.freq)return;btn.insertBefore(freqBars(v.freq),btn.firstChild);
    btn.setAttribute('aria-label',v.name+' ('+FREQ[v.freq][0].toLowerCase()+')');}
  function freqChip(c,v){
    let note=c.nameEl.nextElementSibling;if(!note||!note.classList.contains('anat-freqnote')){note=document.createElement('p');note.className='anat-freqnote';c.nameEl.after(note);}
    note.hidden=true;if(!v.freq)return;
    const ch=document.createElement('span');ch.className='anat-freqchip f'+v.freq;
    ch.appendChild(freqBars(v.freq));ch.appendChild(document.createTextNode(FREQ[v.freq][0]));c.nameEl.appendChild(ch);
    note.textContent=FREQ[v.freq][1]+'.'+(v.freqNote?' '+v.freqNote:'');note.hidden=false;}
  // FREQ JS END
'''


def sub1(s, old, new):
    assert s.count(old) == 1, old[:70]
    return s.replace(old, new)


def main():
    s = PAGE.read_text()
    m = re.search(r'(<script type="application/json" id="gi-anatomy-data">)(.*?)(</script>)', s, re.S)
    D = json.loads(m.group(2))
    for v in D['views']:
        v.pop('freq', None); v.pop('freqNote', None)
        if v['category'] == 'reference':
            continue
        assert v['id'] in FREQ, 'no rating for ' + v['id']
        v['freq'] = FREQ[v['id']]
        if v['id'] in NOTES:
            v['freqNote'] = NOTES[v['id']]
    js = json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    s = s[:m.start(2)] + js + s[m.end(2):]

    if 'FREQ CSS START' not in s:
        s = sub1(s, '.anat-tabletools{', CSS.strip() + '\n.anat-tabletools{')
    if 'FREQ JS START' not in s:
        anchor = "  const $=id=>document.getElementById(id);\n"
        s = sub1(s, anchor, anchor + JS.lstrip('\n'))
        # buttons
        s = sub1(s, "b.dataset.view=v.id;b.textContent=v.name;", "b.dataset.view=v.id;b.textContent=v.name;freqMark(b,v);")
        # title chip and note (main and reference figure)
        s = sub1(s, "c.nameEl.textContent=v.name;", "c.nameEl.textContent=v.name;freqChip(c,v);")
        # table column
        s = sub1(s, "tr.innerHTML='<td><a href=\"#anat-'+v.id+'\"></a></td><td></td><td></td><td></td>';",
                 "tr.innerHTML='<td><a href=\"#anat-'+v.id+'\"></a></td><td class=\"anat-ftd\"></td><td></td><td></td><td></td>';")
        s = sub1(s, "tr.children[1].textContent=v.table.papilla;tr.children[2].textContent=v.table.limbs;tr.children[3].textContent=v.table.ercp;",
                 "if(v.freq){tr.children[1].appendChild(freqBars(v.freq));tr.children[1].appendChild(document.createTextNode(FREQ[v.freq][0]));}else tr.children[1].textContent='Reference';"
                 "tr.dataset.freq=v.freq||0;tr.children[2].textContent=v.table.papilla;tr.children[3].textContent=v.table.limbs;tr.children[4].textContent=v.table.ercp;")
        s = sub1(s, '<th>Procedure</th><th>Papilla intact?</th>', '<th>Procedure</th><th>How common</th><th>Papilla intact?</th>')
        # key + sort toggle under the procedure buttons
        bar = ('<div class="anat-freqbar" id="anat-freqbar"><div class="anat-freqkey" aria-label="How common each procedure is">'
               '<b>How common:</b>' + ''.join(
                   '<span><span class="anat-fbars" aria-hidden="true">' + ''.join('<i class="on"></i>' if i <= n else '<i></i>' for i in range(1, 5)) + '</span>' + lab + '</span>'
                   for n, lab in [(4, 'Very common'), (3, 'Common'), (2, 'Uncommon'), (1, 'Rare or historic')]) +
               '</div><button type="button" class="anat-freqsort" id="anat-freqsort" aria-pressed="false">Most common first</button></div>')
        s = sub1(s, '<div class="anat-cats" id="anat-cats"></div>', '<div class="anat-cats" id="anat-cats"></div>\n' + bar)
        # sorting behaviour
        sort_js = r'''
  // FREQ SORT START: optionally order each category's buttons (and the table) by how common they are
  (function(){const btn=$('anat-freqsort');if(!btn)return;let on=false;try{on=localStorage.getItem('gi-anat-sort')==='freq'}catch(_){}
    const orig=new Map();document.querySelectorAll('.anat-group').forEach(g=>orig.set(g,[...g.children]));
    const torig=[...$('anat-tbody').children];
    function apply(){btn.setAttribute('aria-pressed',String(on));btn.textContent=on?'Most common first ✓':'Most common first';
      orig.forEach((kids,g)=>{const list=on?[...kids].sort((a,b)=>(byId[b.dataset.view].freq||0)-(byId[a.dataset.view].freq||0)):kids;list.forEach(k=>g.appendChild(k));});
      const tb=$('anat-tbody');(on?[...torig].sort((a,b)=>(+b.dataset.freq)-(+a.dataset.freq)):torig).forEach(r=>tb.appendChild(r));}
    btn.addEventListener('click',()=>{on=!on;try{localStorage.setItem('gi-anat-sort',on?'freq':'')}catch(_){}apply();});apply();})();
  // FREQ SORT END
'''
        anchor = "  function fromHash(){"
        s = sub1(s, anchor, sort_js.lstrip('\n') + anchor)
    # no native hover tooltips inside the diagrams: anastomosis dots carry an aria-label instead of an SVG <title>
    old_t = "el('title',{},ci).textContent=a.name;"
    if old_t in s:
        s = sub1(s, old_t, "ci.setAttribute('role','img');ci.setAttribute('aria-label',a.name);")
    PAGE.write_text(s)
    print('rated', sum(1 for v in D['views'] if v.get('freq')), 'views')


if __name__ == '__main__':
    main()
