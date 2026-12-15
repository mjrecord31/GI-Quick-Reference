"""Second set of calculators: VOCAL-Penn helper (surgery in cirrhosis), ABIC (alcohol-associated hepatitis),
Ganzoni iron deficit, West Haven grade, SES-CD and UCEIS (IBD). Maddrey is already in the AH severity calculator.
Idempotent. Run from the repo root after add_topics_more.py: python3 tools/clinical/add_calcs2.py"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from add_calcs import sel, numrow, chk, out, INDEX

ASA = [(3, 'ASA 3: severe systemic disease'), (4, 'ASA 4: constant threat to life'), (2, 'ASA 2: mild systemic disease')]
CATS = [('lap', 'Abdominal, laparoscopic'), ('open', 'Abdominal, open'), ('wall', 'Abdominal wall (e.g. hernia)'),
        ('vasc', 'Vascular'), ('ortho', 'Major orthopedic'), ('chest', 'Chest / cardiac')]

VOCAL = ('<div class="scoregrid"><div class="scorecard" id="vocal">\n<h3>VOCAL-Penn helper (surgery in cirrhosis)</h3>\n' +
         sel('vocal-cat', 'Surgery category', CATS) +
         sel('vocal-asa', 'ASA class', ASA) +
         chk('vocal-em', 'Emergency operation') +
         chk('vocal-nafld', 'MASLD (NAFLD) is the cause of cirrhosis') +
         chk('vocal-ob', 'BMI &ge; 30 (lower risk)') +
         numrow('vocal-bili', 'Bilirubin (mg/dL)', 1.0, 0, 40, 0.1) +
         numrow('vocal-alb', 'Albumin (g/dL)', 3.5, 1, 6, 0.1) +
         numrow('vocal-plt', 'Platelets (×10³/µL)', 150, 5, 800, 1) +
         out('vocal', 'Observed mortality 30 · 90 · 180 days') +
         '<div class="btnrow"><a class="btn primary" href="https://www.vocalpennscore.com" rel="noopener" target="_blank">Exact VOCAL-Penn estimate</a></div>\n'
         '<p class="note">The VOCAL-Penn model uses spline terms published only in its supplement, so this card does not reproduce it. It shows the mortality observed in the derivation cohort for the same surgery category and ASA class (Mahmud, Hepatology 2021, table 2; ASA 2 groups were small) and lists the other predictors that move risk up or down. Use the official calculator for an individual estimate.</p>\n</div></div>\n')

ABIC = ('<div class="scorecard" id="abic">\n<h3>ABIC score (alcohol-associated hepatitis)</h3>\n' +
        numrow('abic-age', 'Age (years)', 50, 18, 100, 1) +
        numrow('abic-bili', 'Bilirubin (mg/dL)', 12, 0, 60, 0.1) +
        numrow('abic-inr', 'INR', 1.9, 0.5, 10, 0.1) +
        numrow('abic-cr', 'Creatinine (mg/dL)', 1.0, 0.1, 15, 0.1) +
        out('abic', 'ABIC', 'Reset to example') +
        '<p class="note">ABIC = age × 0.1 + bilirubin × 0.08 + creatinine × 0.3 + INR × 0.8. In the derivation study (Dominguez 2008), 90-day survival was 100% below 6.71, 70% from 6.71 to 9.0 and 25% above 9.0. Maddrey and MELD are in the severity calculator above.</p>\n</div>\n')

GANZ = ('<div class="scoregrid"><div class="scorecard" id="ganz">\n<h3>Ganzoni total iron deficit</h3>\n' +
        numrow('ganz-wt', 'Body weight (kg)', 70, 1, 300, 1) +
        numrow('ganz-hb', 'Current hemoglobin (g/dL)', 9, 2, 20, 0.1) +
        numrow('ganz-tgt', 'Target hemoglobin (g/dL)', 15, 8, 16, 0.1) +
        numrow('ganz-st', 'Iron stores (mg)', 500, 0, 1000, 50) +
        out('ganz', 'Iron deficit (mg)') +
        '<p class="note">Total iron deficit = weight (kg) × (target − current Hb, g/dL) × 2.4 + iron stores. Stores are usually 500 mg for adults &ge; 35 kg (15 mg/kg below 35 kg); the original target was 15 g/dL and many use 13–15. Ganzoni tends to underestimate need; many give a simplified dose (e.g. 1,000–1,500 mg; 1,000 mg if Hb &ge; 10 and weight &lt; 70 kg is a common lower tier). Round to the IV product\'s maximum single doses.</p>\n</div></div>\n')

WH = ('<div class="scoregrid"><div class="scorecard" id="whgr">\n<h3>West Haven grade (hepatic encephalopathy)</h3>\n' +
      sel('whgr-m', 'Mental state', [(0, 'Normal on exam'), (1, 'Trivial lack of awareness, euphoria or anxiety, short attention, slowed sums'),
                                     (2, 'Lethargy or apathy, disoriented to time, obvious personality change, inappropriate behavior'),
                                     (3, 'Somnolent to semi-stupor but responds to stimuli; confused, grossly disoriented, bizarre behavior'),
                                     (4, 'Coma: no response to pain')]) +
      chk('whgr-ast', 'Asterixis present') +
      chk('whgr-psy', 'Abnormal psychometric or neurophysiological tests (PHES, animal naming, Stroop)') +
      out('whgr', 'Grade') +
      '<p class="note">Vilstrup 2014 AASLD/EASL guideline. Asterixis or disorientation to time make it at least grade 2 (overt). Grades 0 with abnormal tests (minimal) and 1 are "covert" HE.</p>\n</div></div>\n')


def ses_row(seg, name):
    o = lambda k, opts: '<td><select id="sescd-%s-%s" aria-label="%s %s">' % (k, seg, name, k) + ''.join('<option value="%d">%s</option>' % (i, t) for i, t in enumerate(opts)) + '</select></td>'
    return ('<tr><th scope="row">%s</th>' % name +
            o('u', ['None', 'Aphthous 0.1–0.5 cm', 'Large 0.5–2 cm', 'Very large &gt; 2 cm']) +
            o('s', ['None', '&lt; 10%', '10–30%', '&gt; 30%']) +
            o('a', ['Unaffected', '&lt; 50%', '50–75%', '&gt; 75%']) +
            o('n', ['None', 'Single, passable', 'Multiple, passable', 'Cannot be passed']) + '</tr>\n')


SESCD = ('<div class="scorecard sescd" id="sescd" style="grid-column:1/-1">\n<h3>SES-CD (Simple Endoscopic Score for Crohn\'s disease)</h3>\n'
         '<div class="tablewrap"><table class="sestable"><thead><tr><th>Segment</th><th>Ulcer size</th><th>Ulcerated surface</th><th>Affected surface</th><th>Narrowing</th></tr></thead><tbody>\n' +
         ''.join(ses_row(k, n) for k, n in [('il', 'Ileum'), ('rc', 'Right colon'), ('tc', 'Transverse'), ('lc', 'Left colon &amp; sigmoid'), ('re', 'Rectum')]) +
         '</tbody></table></div>\n' +
         out('sescd', 'SES-CD') +
         '<p class="note">Each item 0–3 in each of 5 segments (Daperno 2004). Common bands: 0–2 remission, 3–6 mild, 7–15 moderate, &gt; 15 severe. Endoscopic response is usually a fall of &ge; 50%; STRIDE-II endoscopic healing is SES-CD &lt; 3 (no ulcers).</p>\n</div>\n')

UCEIS = ('<div class="scorecard" id="uceis">\n<h3>UCEIS (ulcerative colitis endoscopic index)</h3>\n' +
         sel('uceis-v', 'Vascular pattern', [(0, '0: normal'), (1, '1: patchy obliteration'), (2, '2: obliterated')]) +
         sel('uceis-b', 'Bleeding', [(0, '0: none'), (1, '1: mucosal (spots or streaks, washes away)'), (2, '2: luminal mild (some free blood)'), (3, '3: luminal moderate or severe')]) +
         sel('uceis-e', 'Erosions &amp; ulcers', [(0, '0: none'), (1, '1: erosions (&le; 5 mm, flat)'), (2, '2: superficial ulcer'), (3, '3: deep ulcer')]) +
         out('uceis', 'UCEIS (0–8)') +
         '<p class="note">Score the worst-affected area (Travis 2012). Usual bands: 0–1 remission, 2–4 mild, 5–6 moderate, 7–8 severe. In acute severe UC, UCEIS &ge; 7 on admission predicts need for rescue therapy or colectomy.</p>\n</div>\n')

JS = r"""
// NEW CALCS 2 START
function vocal(){
  const T={lap:{2:[0,0,0],3:[0.5,1.8,2.3],4:[1.6,1.6,4.9]},open:{2:[0,0,0],3:[3.5,6.6,9.2],4:[13.0,21.9,27.7]},wall:{2:[0,0,0],3:[0.6,1.7,3.3],4:[6.1,10.1,14.6]},
    vasc:{2:[0,0,0],3:[1.2,4.1,5.2],4:[2.9,6.3,10.2]},ortho:{2:[0,0,0],3:[1.5,3.7,5.0],4:[8.2,16.1,20.1]},chest:{2:[0,0,0],3:[1.9,3.1,5.6],4:[6.8,12.4,15.2]}};
  const r=T[v('vocal-cat')][v('vocal-asa')];
  $('vocal-total').textContent=r.map(x=>x.toFixed(1)+'%').join(' · ');
  const up=[],dn=[];
  if($('vocal-em').checked)up.push('emergency (about 2.5× odds of 30-day death)');
  if($('vocal-nafld').checked)up.push('MASLD cause (about 2.3×)');
  const b=num('vocal-bili'),a=num('vocal-alb'),p=num('vocal-plt');
  if(isFinite(b)&&b>1.2)up.push('bilirubin '+b+' mg/dL (about 1.16× per mg/dL)');
  if(isFinite(a)&&a<3.5)up.push('albumin '+a+' g/dL (risk rises as albumin falls)');
  if(isFinite(p)&&p<100)up.push('platelets '+p+' (portal hypertension)');
  if($('vocal-ob').checked)dn.push('BMI ≥30 (about 0.5×)');
  const k=r[0]<2?'low':r[0]<5?'mid':'high';
  $('vocal-interp').innerHTML=tier(k,k==='low'?'Lower-risk group':k==='mid'?'Intermediate group':'High-risk group')+
    (up.length?' <b>Raises risk:</b> '+up.join('; ')+'.':' No added risk factors entered.')+(dn.length?' <b>Lowers risk:</b> '+dn.join('; ')+'.':'')+' Use the official calculator for a personal estimate.';
}
function abic(){
  const ag=num('abic-age'),b=num('abic-bili'),i=num('abic-inr'),c=num('abic-cr');
  if(![ag,b,i,c].every(x=>isFinite(x)&&x>0)){$('abic-total').textContent='-';$('abic-interp').textContent='Enter all four values.';return;}
  const s=ag*0.1+b*0.08+c*0.3+i*0.8;
  $('abic-total').textContent=s.toFixed(2);
  $('abic-interp').innerHTML=s<6.71?tier('low','Low risk')+' 90-day survival about 100% in the derivation cohort.':s<=9?tier('mid','Intermediate risk')+' 90-day survival about 70%.':tier('high','High risk')+' 90-day survival about 25%.';
}
function ganz(){
  const w=num('ganz-wt'),h=num('ganz-hb'),t=num('ganz-tgt'),st=num('ganz-st');
  if(![w,h,t].every(x=>isFinite(x)&&x>0)||!isFinite(st)){$('ganz-total').textContent='-';$('ganz-interp').textContent='Enter weight, hemoglobin, target and stores.';return;}
  const d=Math.max(0,w*(t-h)*2.4)+Math.max(0,st);
  $('ganz-total').textContent=Math.round(d);
  $('ganz-interp').innerHTML=(h>=t?tier('low','At or above target')+' Only stores to replace.':tier(d>1500?'high':'mid',Math.round(d/100)*100+' mg'))+' Ferric carboxymaltose: up to 750 mg (US) or 1,000 mg per dose; ferric derisomaltose up to 20 mg/kg per dose; iron sucrose 200 mg per dose.';
}
function whgr(){
  let g=Number(v('whgr-m'));const ast=$('whgr-ast').checked,psy=$('whgr-psy').checked;
  if(ast&&g<2&&g>=0)g=2;
  const lab=g===0?(psy?'Minimal HE':'No HE'):'Grade '+g;
  $('whgr-total').textContent=lab;
  const cov=g===0?(psy?tier('mid','Covert')+' Minimal HE: impairs driving and quality of life; consider lactulose.':tier('low','Normal')+' No encephalopathy found. Consider psychometric testing if symptoms suggest it.'):
    g===1?tier('mid','Covert')+' Look for a precipitant; lactulose; review sedating drugs.':
    g===2?tier('high','Overt')+' Find the precipitant (infection, bleeding, constipation, electrolytes, drugs); lactulose to 2–3 soft stools/day; add rifaximin after recurrence.':
    g===3?tier('high','Overt, severe')+' Admit (often ICU or step-down); aspiration precautions; lactulose by NG tube or enema.':
    tier('high','Coma')+' ICU; protect the airway (intubate); lactulose via NG or rectally; image the head if focal signs or normal ammonia.';
  $('whgr-interp').innerHTML=cov;
}
function sescd(){
  let t=0,ulc=0;
  document.querySelectorAll('#sescd select').forEach(s=>{t+=Number(s.value);if(s.id.startsWith('sescd-u-')&&s.value!=='0')ulc++;});
  $('sescd-total').textContent=t;
  $('sescd-interp').innerHTML=t<=2?tier('low','Remission')+(ulc?' Ulcers present: not endoscopic healing.':' Meets STRIDE-II endoscopic healing (&lt; 3, no ulcers).'):t<=6?tier('mid','Mild')+' SES-CD 3–6.':t<=15?tier('high','Moderate')+' SES-CD 7–15.':tier('high','Severe')+' SES-CD &gt; 15.';
}
function uceis(){
  const t=Number(v('uceis-v'))+Number(v('uceis-b'))+Number(v('uceis-e'));
  $('uceis-total').textContent=t;
  $('uceis-interp').innerHTML=t<=1?tier('low','Remission')+' UCEIS 0–1.':t<=4?tier('mid','Mild')+' UCEIS 2–4.':t<=6?tier('high','Moderate')+' UCEIS 5–6.':tier('high','Severe')+' UCEIS 7–8: in acute severe UC, high risk of needing rescue therapy or colectomy.';
}
// NEW CALCS 2 END
"""

CSS = '.sestable select{min-width:120px;padding:5px 6px;border:1px solid var(--inputline);border-radius:7px;background:var(--input);color:var(--ink);font:inherit;font-size:12.5px}.sestable th[scope=row]{white-space:nowrap}\n'


def main():
    s = open(INDEX).read()
    if 'NEW CALCS 2 START' in s:
        print('already added')
        return

    def ins_before(anchor, html):
        nonlocal s
        assert s.count(anchor) == 1, anchor[:70]
        s = s.replace(anchor, html + anchor)

    def ins_after(anchor, html):
        nonlocal s
        assert s.count(anchor) == 1, anchor[:70]
        s = s.replace(anchor, anchor + html)

    ins_before('<div class="callout">Scores do not capture frailty', VOCAL)
    ins_after('Maddrey = 4.6 × (PT − control) + bilirubin. Example values pre-filled.</p>\n</div>\n', ABIC)
    i = s.index('id="ida-treat"'); j = s.index('</section>', i)
    s = s[:j] + GANZ + s[j:]
    i = s.index('id="cir-he"'); j = s.index('</section>', i)
    s = s[:j] + WH + s[j:]
    ins_after('Mainly a trial instrument; response = fall of ≥100 (sometimes ≥70).</p>\n</div>\n', UCEIS + SESCD)
    ins_before('const calcs={rock,', JS.lstrip('\n'))
    s = s.replace('const calcs={rock,', 'const calcs={vocal,abic,ganz,whgr,sescd,uceis,rock,', 1)
    ins_before('.scoregrid{display:grid;', CSS)
    open(INDEX, 'w').write(s)
    print('calculators 2 added')


if __name__ == '__main__':
    main()


SOURCES = [
    ('ah', 'Dominguez M et al. A new scoring system for prognostic stratification of patients with alcoholic hepatitis (ABIC). Am J Gastroenterol 2008', '10.1111/j.1572-0241.2008.02104.x'),
    ('cirr', 'Vilstrup H et al. Hepatic encephalopathy in chronic liver disease: AASLD/EASL practice guideline. Hepatology 2014', '10.1002/hep.27210'),
    ('ibd', 'Daperno M et al. Development and validation of the SES-CD. Gastrointest Endosc 2004', '10.1016/s0016-5107(04)01878-4'),
    ('ibd', 'Travis SP et al. Developing an instrument to assess endoscopic severity of UC: the UCEIS. Gut 2012', '10.1136/gutjnl-2011-300486'),
]
# (sources were added with add_topics_gaps.add_source; rerun is idempotent)
if __name__ == '__main__':
    from add_topics_gaps import add_source, sources_id
    for t, txt, d in SOURCES:
        add_source(sources_id(t)[:-len('-sources')], txt, d)
