"""Adds calculators to index.html: Rockall, Forrest classifier (GI bleed); Ranson, modified Marshall (acute pancreatitis);
MELD-Na, ALBI (cirrhosis); CDAI (IBD); Boston Bowel Preparation Scale (endoscopy logistics).
Idempotent. Run from the repo root: python3 tools/clinical/add_calcs.py"""
INDEX = '/home/user/gi-quick-reference/index.html'


def sel(cid, label, opts):
    return ('<div class="calcrow"><label for="%s">%s</label><select id="%s">' % (cid, label, cid) +
            ''.join('<option value="%s">%s</option>' % (v, t) for v, t in opts) + '</select></div>\n')


def numrow(cid, label, val, mn, mx, step):
    return '<div class="calcrow"><label for="%s">%s</label><input id="%s" type="number" min="%s" max="%s" step="%s" value="%s" inputmode="decimal"></div>\n' % (cid, label, cid, mn, mx, step, val)


def chk(cid, label, cls=''):
    return '<label class="checkrow"><input type="checkbox" id="%s"%s><span>%s</span></label>\n' % (cid, (' class="%s"' % cls) if cls else '', label)


def out(cid, title, reset='Reset'):
    return ('<div class="score-out"><div class="smallcaps">%s</div><div class="score" id="%s-total">0</div><div class="interp" id="%s-interp"></div></div>\n'
            '<button class="btn-reset" type="button" data-reset="%s">%s</button>\n' % (title, cid, cid, cid, reset))


ROCKALL = ('<div class="scorecard" id="rock">\n<h3>Rockall score (UGIB, 0-11)</h3>\n' +
           sel('rock-age', 'Age', [(0, '&lt;60'), (1, '60-79'), (2, '≥80')]) +
           sel('rock-shock', 'Shock', [(0, 'None: SBP ≥100, HR &lt;100'), (1, 'Tachycardia: SBP ≥100, HR ≥100'), (2, 'Hypotension: SBP &lt;100')]) +
           sel('rock-com', 'Comorbidity', [(0, 'None major'), (2, 'Heart failure, ischemic heart disease, any major comorbidity'), (3, 'Renal failure, liver failure, disseminated cancer')]) +
           sel('rock-dx', 'Endoscopic diagnosis', [('x', 'Not yet scoped (pre-endoscopy score)'), (0, 'Mallory-Weiss tear, or no lesion and no stigmata'), (1, 'All other diagnoses'), (2, 'Upper GI malignancy')]) +
           sel('rock-srh', 'Stigmata of recent hemorrhage', [(0, 'None, or dark spot only'), (2, 'Blood in upper GI tract, adherent clot, visible or spurting vessel')]) +
           out('rock', 'Rockall') +
           '<p class="note">Pre-endoscopy score uses age, shock and comorbidity (0-7). The complete score predicts death and rebleeding; for deciding who can go home before endoscopy the Glasgow-Blatchford score performs better.</p>\n</div>\n')

FORREST = ('<div class="scorecard" id="forr">\n<h3>Forrest classification (peptic ulcer)</h3>\n' +
           sel('forr-s', 'Ulcer appearance at endoscopy', [('Ia', 'Spurting (arterial) bleeding'), ('Ib', 'Oozing bleeding'), ('IIa', 'Non-bleeding visible vessel'), ('IIb', 'Adherent clot'), ('IIc', 'Flat pigmented spot'), ('III', 'Clean base')]) +
           out('forr', 'Forrest class') +
           '<p class="note">Rebleeding figures are for ulcers without endoscopic therapy (classic series). See the Forrest table above for therapy details.</p>\n</div>\n')

RANSON = ('<div class="scorecard" id="rans">\n<h3>Ranson criteria (acute pancreatitis, 0-11)</h3>\n' +
          sel('rans-et', 'Cause', [('ng', 'Not gallstone'), ('g', 'Gallstone')]) +
          '<div class="smallcaps" style="margin-top:8px">At admission</div>\n' +
          chk('rans-1', 'Age &gt;<span class="rv" data-ng="55" data-g="70">55</span> years', 'rans-c') +
          chk('rans-2', 'WBC &gt;<span class="rv" data-ng="16,000" data-g="18,000">16,000</span>/mm³', 'rans-c') +
          chk('rans-3', 'Glucose &gt;<span class="rv" data-ng="200" data-g="220">200</span> mg/dL', 'rans-c') +
          chk('rans-4', 'LDH &gt;<span class="rv" data-ng="350" data-g="400">350</span> IU/L', 'rans-c') +
          chk('rans-5', 'AST &gt;250 IU/L', 'rans-c') +
          '<div class="smallcaps" style="margin-top:8px">During the first 48 hours</div>\n' +
          chk('rans-6', 'Hematocrit falls by &gt;10 points', 'rans-c') +
          chk('rans-7', 'BUN rises by &gt;<span class="rv" data-ng="5" data-g="2">5</span> mg/dL', 'rans-c') +
          chk('rans-8', 'Calcium &lt;8 mg/dL', 'rans-c') +
          chk('rans-9', '<span class="rv" data-ng="PaO₂ &lt;60 mmHg" data-g="(not used for gallstone pancreatitis)">PaO₂ &lt;60 mmHg</span>', 'rans-c') +
          chk('rans-10', 'Base deficit &gt;<span class="rv" data-ng="4" data-g="5">4</span> mEq/L', 'rans-c') +
          chk('rans-11', 'Fluid sequestration &gt;<span class="rv" data-ng="6" data-g="4">6</span> L', 'rans-c') +
          out('rans', 'Ranson') +
          '<p class="note">Needs 48 hours of data, so it cannot guide early triage; BISAP, SIRS and organ failure (modified Marshall) are preferred. Shown for teaching and older literature.</p>\n</div>\n')

MARSHALL = ('<div class="scorecard" id="mmar">\n<h3>Modified Marshall score (organ failure)</h3>\n' +
            sel('mmar-r', 'Respiratory: PaO₂/FiO₂', [(0, '&gt;400'), (1, '301-400'), (2, '201-300'), (3, '101-200'), (4, '≤101')]) +
            sel('mmar-k', 'Renal: creatinine (mg/dL)', [(0, '&lt;1.4'), (1, '1.4-1.8'), (2, '1.9-3.6'), (3, '3.6-4.9'), (4, '&gt;4.9')]) +
            sel('mmar-c', 'Cardiovascular: systolic BP (no inotropes)', [(0, '&gt;90 mmHg'), (1, '&lt;90, fluid responsive'), (2, '&lt;90, not fluid responsive'), (3, '&lt;90, pH &lt;7.3'), (4, '&lt;90, pH &lt;7.2')]) +
            chk('mmar-48', 'Organ failure has lasted more than 48 hours') +
            out('mmar', 'Highest system score') +
            '<p class="note">Organ failure = a score of ≥2 in any system (revised Atlanta 2012). Rough FiO₂ on room air 21%; nasal oxygen 2 L/min ≈ 25%, 4 L ≈ 30%, 6–8 L ≈ 40%.</p>\n</div>\n')

MELDNA = ('<div class="scorecard" id="mna">\n<h3>MELD-Na (UNOS 2016)</h3>\n' +
          numrow('mna-bili', 'Total bilirubin (mg/dL)', '1.0', '0.1', '80', '0.1') +
          numrow('mna-inr', 'INR', '1.0', '0.5', '20', '0.1') +
          numrow('mna-cr', 'Creatinine (mg/dL)', '1.0', '0.1', '20', '0.1') +
          numrow('mna-na', 'Sodium (mEq/L)', '137', '100', '170', '1') +
          chk('mna-dial', 'Dialysis ≥2 times in the past week, or 24 h of CVVHD (creatinine set to 4.0)') +
          out('mna', 'MELD-Na', 'Reset to normal values') +
          '<p class="note">Lab values below 1.0 are set to 1.0, creatinine capped at 4.0, sodium bounded 125-137; the sodium term applies when MELD &gt;11. MELD 3.0 (the neighboring calculator) adds sex and albumin and replaced MELD-Na for US allocation in 2023.</p>\n</div>\n')

ALBI = ('<div class="scorecard" id="albi">\n<h3>ALBI grade (albumin-bilirubin)</h3>\n' +
        numrow('albi-bili', 'Total bilirubin (mg/dL)', '1.0', '0.1', '80', '0.1') +
        numrow('albi-alb', 'Albumin (g/dL)', '3.5', '0.5', '6', '0.1') +
        out('albi', 'ALBI score', 'Reset to normal values') +
        '<p class="note">ALBI = (log₁₀ bilirubin [µmol/L] × 0.66) + (albumin [g/L] × −0.085). Grade 1 ≤ −2.60; grade 2 −2.60 to −1.39; grade 3 &gt; −1.39. Objective liver-function grading used mainly in HCC.</p>\n</div>\n')

CDAI = ('<div class="scorecard" id="cdai">\n<h3>Crohn\'s Disease Activity Index (CDAI)</h3>\n' +
        numrow('cdai-st', 'Liquid or very soft stools: total over 7 days', '0', '0', '200', '1') +
        numrow('cdai-pain', 'Abdominal pain: sum of 7 daily ratings (0 none – 3 severe)', '0', '0', '21', '1') +
        numrow('cdai-wb', 'General well-being: sum of 7 daily ratings (0 well – 4 terrible)', '0', '0', '28', '1') +
        '<div class="smallcaps" style="margin-top:8px">Complications now present (+20 each)</div>\n<div class="grid2" style="gap:0 12px">\n' +
        chk('cdai-c1', 'Arthritis or arthralgia', 'cdai-c') + chk('cdai-c2', 'Iritis or uveitis', 'cdai-c') +
        chk('cdai-c3', 'Erythema nodosum, pyoderma gangrenosum or aphthous stomatitis', 'cdai-c') + chk('cdai-c4', 'Anal fissure, fistula or abscess', 'cdai-c') +
        chk('cdai-c5', 'Other fistula', 'cdai-c') + chk('cdai-c6', 'Fever &gt;37.8 °C in the past week', 'cdai-c') + '</div>\n' +
        chk('cdai-ad', 'Taking loperamide or opiates for diarrhea (+30)') +
        sel('cdai-mass', 'Abdominal mass', [(0, 'None'), (2, 'Questionable'), (5, 'Definite')]) +
        sel('cdai-sex', 'Sex (for hematocrit)', [('m', 'Male (standard Hct 47)'), ('f', 'Female (standard Hct 42)')]) +
        numrow('cdai-hct', 'Hematocrit (%)', '45', '10', '65', '0.1') +
        numrow('cdai-wt', 'Weight (kg)', '70', '20', '250', '0.1') +
        numrow('cdai-sw', 'Standard (ideal) weight (kg)', '70', '20', '250', '0.1') +
        out('cdai', 'CDAI') +
        '<p class="note">Stools ×2, pain ×5, well-being ×7, complications ×20, antidiarrheal ×30, mass ×10, hematocrit deficit ×6, percent below standard weight ×1 (not less than −10). Mainly a trial instrument; response = fall of ≥100 (sometimes ≥70).</p>\n</div>\n')

BBPS = ('<div class="scoregrid"><div class="scorecard" id="bbps">\n<h3>Boston Bowel Preparation Scale (BBPS, 0-9)</h3>\n' +
        ''.join(sel('bbps-' + k, n + ' colon (after washing)', [(3, '3: entire mucosa seen well, no residual stool'), (2, '2: minor residual staining or small fragments, mucosa seen well'), (1, '1: part of mucosa seen, rest obscured by stool or opaque liquid'), (0, '0: unprepared, solid stool cannot be cleared')]) for k, n in [('r', 'Right'), ('t', 'Transverse'), ('l', 'Left')]) +
        out('bbps', 'BBPS total') +
        '<p class="note">Score each segment after cleaning and suctioning. Adequate = total ≥6 with every segment ≥2 (USMSTF).</p>\n</div></div>\n')

JS = r"""
// NEW CALCS START
function rock(){
  const a=Number(v('rock-age')),s=Number(v('rock-shock')),c=Number(v('rock-com')),dx=v('rock-dx');
  const pre=a+s+c;
  if(dx==='x'){$('rock-srh').disabled=true;$('rock-total').textContent=pre+' (pre)';
    $('rock-interp').innerHTML=pre===0?tier('low','Pre-endoscopy 0')+' Very low risk of death.':tier(pre>=4?'high':'mid','Pre-endoscopy '+pre)+' Add endoscopic findings for the complete score.';return;}
  $('rock-srh').disabled=false;
  const t=pre+Number(dx)+Number(v('rock-srh'));
  $('rock-total').textContent=t;
  $('rock-interp').innerHTML=t<=2?tier('low','Low risk')+' Complete Rockall ≤2: low rebleeding and mortality; early discharge can be considered.':t<=7?tier('mid','Intermediate risk')+' Admit; mortality rises with each point.':tier('high','High risk')+' Score ≥8: mortality about 40% in the derivation cohort.';
}
function forr(){
  const k=v('forr-s');
  const D={Ia:['high','~90-100% rebleed','Endoscopic therapy (combination: epinephrine plus clips or thermal), then high-dose PPI for 72 h.'],
    Ib:['high','~10-55% rebleed','Endoscopic therapy, then high-dose PPI for 72 h.'],
    IIa:['high','~40-50% rebleed','Endoscopic therapy (thermal or clips ± epinephrine), then high-dose PPI for 72 h.'],
    IIb:['mid','~20-35% rebleed','Consider clot removal and treat the underlying stigma; high-dose PPI.'],
    IIc:['low','&lt;10% rebleed','No endoscopic therapy; oral PPI; early feeding.'],
    III:['low','&lt;5% rebleed','No endoscopic therapy; oral PPI; early discharge if otherwise low risk.']};
  const d=D[k];$('forr-total').textContent=k;$('forr-interp').innerHTML=tier(d[0],d[1])+' '+d[2];
}
function rans(){
  const g=v('rans-et')==='g';
  document.querySelectorAll('#rans .rv').forEach(s=>s.innerHTML=g?s.dataset.g:s.dataset.ng);
  $('rans-9').disabled=g;if(g)$('rans-9').checked=false;
  const t=document.querySelectorAll('.rans-c:checked').length;
  $('rans-total').textContent=t;
  $('rans-interp').innerHTML=t<3?tier('low','Mild')+' Ranson 0-2: mortality about 1-2% (historical).':t<=4?tier('mid','Severe')+' Ranson 3-4: mortality about 15%.':t<=6?tier('high','Severe')+' Ranson 5-6: mortality about 40%.':tier('high','Very severe')+' Ranson ≥7: very high mortality (historical series).';
}
function mmar(){
  const r=Number(v('mmar-r')),k=Number(v('mmar-k')),c=Number(v('mmar-c'));
  const of=[r,k,c].filter(x=>x>=2).length,mx=Math.max(r,k,c),p=$('mmar-48').checked;
  $('mmar-total').textContent=mx;
  if(!of){$('mmar-interp').innerHTML=tier('low','No organ failure')+' No system scores ≥2. Mild pancreatitis if no local or systemic complications.';return;}
  const names=['respiratory','renal','cardiovascular'].filter((n,i)=>[r,k,c][i]>=2).join(', ');
  $('mmar-interp').innerHTML=p?tier('high','Persistent organ failure')+' '+names+' failure &gt;48 h: <b>severe</b> acute pancreatitis (revised Atlanta). ICU-level care.':tier('mid','Organ failure')+' '+names+' failure. If it resolves within 48 h: moderately severe; if it persists: severe. Reassess at 48 h.';
}
function mna(){
  let b=num('mna-bili'),i=num('mna-inr'),c=num('mna-cr'),n=num('mna-na');
  if([b,i,c,n].some(x=>!isFinite(x)||x<=0)){$('mna-total').textContent='-';$('mna-interp').textContent='Enter all four lab values.';return;}
  b=Math.max(1,b);i=Math.max(1,i);c=Math.min(4,Math.max(1,c));if($('mna-dial').checked)c=4;n=Math.min(137,Math.max(125,n));
  let m=10*(0.957*Math.log(c)+0.378*Math.log(b)+1.120*Math.log(i))+6.43;m=Math.round(m*10)/10;
  if(m>11)m=m+1.32*(137-n)-0.033*m*(137-n);
  m=Math.min(40,Math.round(m));
  $('mna-total').textContent=m;
  $('mna-interp').innerHTML=m<15?tier('low','Below 15')+' Refer for transplant evaluation if decompensated or HCC.':m<25?tier('mid','≥15')+' Refer for transplant evaluation.':tier('high','≥25')+' High 90-day mortality; expedite transplant evaluation.';
}
function albi(){
  const b=num('albi-bili'),a=num('albi-alb');
  if(!(b>0&&a>0)){$('albi-total').textContent='-';$('albi-interp').textContent='Enter bilirubin and albumin.';return;}
  const s=Math.log10(b*17.1)*0.66+(a*10)*-0.085;
  $('albi-total').textContent=s.toFixed(2);
  $('albi-interp').innerHTML=s<=-2.60?tier('low','Grade 1')+' Best preserved liver function.':s<=-1.39?tier('mid','Grade 2')+' Intermediate liver function.':tier('high','Grade 3')+' Poor liver function; limits HCC treatment options.';
}
function cdai(){
  const st=Math.max(0,num('cdai-st')||0),pn=Math.max(0,num('cdai-pain')||0),wb=Math.max(0,num('cdai-wb')||0);
  const comp=document.querySelectorAll('.cdai-c:checked').length,ad=$('cdai-ad').checked?1:0,mass=Number(v('cdai-mass'));
  const hct=num('cdai-hct'),wt=num('cdai-wt'),sw=num('cdai-sw');
  if(!(hct>0&&wt>0&&sw>0)){$('cdai-total').textContent='-';$('cdai-interp').textContent='Enter hematocrit and weights.';return;}
  const std=v('cdai-sex')==='f'?42:47;
  const wtTerm=Math.max(-10,100*(1-wt/sw));
  const t=Math.round(2*st+5*pn+7*wb+20*comp+30*ad+10*mass+6*(std-hct)+wtTerm);
  $('cdai-total').textContent=t;
  $('cdai-interp').innerHTML=t<150?tier('low','Remission')+' CDAI &lt;150.':t<220?tier('mid','Mild')+' CDAI 150-219.':t<=450?tier('high','Moderate to severe')+' CDAI 220-450.':tier('high','Severe')+' CDAI &gt;450.';
}
function bbps(){
  const s=['r','t','l'].map(k=>Number(v('bbps-'+k))),t=s[0]+s[1]+s[2];
  $('bbps-total').textContent=t+' ('+s.join('-')+')';
  $('bbps-interp').innerHTML=(t>=6&&Math.min(...s)>=2)?tier('low','Adequate')+' Use the standard surveillance interval for the findings.':tier('high','Inadequate')+' Segment &lt;2 or total &lt;6: repeat colonoscopy within 1 year with an enhanced prep (sooner if advanced neoplasia was found).';
}
// NEW CALCS END
"""


def main():
    s = open(INDEX).read()
    if 'NEW CALCS START' in s:
        print('already added');
        return

    def ins_before(anchor, html):
        nonlocal s
        assert s.count(anchor) == 1, anchor[:60]
        s = s.replace(anchor, html + anchor)

    def ins_after(anchor, html):
        nonlocal s
        assert s.count(anchor) == 1, anchor[:60]
        s = s.replace(anchor, anchor + html)

    ins_before('<div class="scorecard" id="aims">', ROCKALL + FORREST)
    i = s.index('data-reset="bisap"'); j = s.index('</div>\n', i) + len('</div>\n')
    s = s[:j] + RANSON + MARSHALL + s[j:]
    ins_before('<div class="scorecard">\n<h3>Refer for transplant evaluation</h3>', MELDNA + ALBI)
    ins_after('<button class="btn-reset" type="button" data-reset="hbi">Reset</button>\n</div>\n', CDAI)
    ins_before('<div class="btnrow"><a class="btn primary" href="https://doi.org/10.14309/ajg.0000000000003287"', BBPS)
    ins_before('const calcs={gbs,', JS.lstrip('\n'))
    s = s.replace('const calcs={gbs,', 'const calcs={rock,forr,rans,mmar,mna,albi,cdai,bbps,gbs,', 1)
    open(INDEX, 'w').write(s)
    print('calculators added')


main()
