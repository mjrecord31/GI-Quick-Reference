/* ---------- NEW MODULES (anorectal, Correa, esophageal cancer, angioectasia, AIP/IgG4, HBV/HCV, DILI, A1AT) ---------- */
(function(){
const r1=v=>Math.round(v*10)/10;
const pg=(pts)=>pts.map(p=>p.join(',')).join(' ');
/* anal canal (rest position): J = anorectal junction, 86 px to the verge, N points posterior */
const AJ=[362,296],AU=[0.627,0.779],AN=[0.779,-0.627];
const Q=(t,o)=>[r1(AJ[0]+86*t*AU[0]+o*AN[0]),r1(AJ[1]+86*t*AU[1]+o*AN[1])];
const cush=(c,rx,ry,fill,x='')=>`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx}" ry="${ry}" transform="rotate(51 ${c[0]} ${c[1]})" fill="${fill}" stroke="#5a1730" stroke-width="1.4" ${x}/>`;
const fern=(x,y,r,c=RED)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`+[0,1,2,3,4,5].map(k=>{const a=k*Math.PI/3+.3;return `<path d="M${x},${y} L${r1(x+r*2.3*Math.cos(a))},${r1(y+r*2.3*Math.sin(a))}" stroke="${c}" stroke-width="1.3"/>`;}).join('');
const row=(x,y,w,h,t,on,col,tag)=>`<g opacity="${on?1:.42}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col}" fill-opacity="${on?.2:.06}" stroke="${col}" stroke-width="${on?1.8:1}"/>${T(x+7,y+14,t,'s')}${tag?T(x+7,y+27,tag,'s b','fill="'+GRN+'"'):''}</g>`;
const NX={
 pelvic(s){let o='';if(!(s.nhem||s.nfiss||s.nfist))return o;
  const lines=[];
  if(s.nhem){const h=s.nhem;let g='';
   if(h==='int'||h==='band'){const sc=h==='band'?.55:1;g+=cush(Q(.36,-10),7*sc,11*sc,'#9b2c5a')+cush(Q(.33,10),7*sc,11*sc,'#9b2c5a');
    if(h==='band')g+=[Q(.46,-10),Q(.43,10)].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="none" stroke="#111" stroke-width="2.4"/>`).join('');}
   if(h==='prol')g+=cush(Q(.62,-9),8,15,'#9b2c5a')+cush(Q(1.06,-4),9,12,'#b8406f');
   if(h==='ext'||h==='thr')g+=cush(Q(1.06,-15),8,10,h==='thr'?'#3b1530':'#9b2c5a')+(h==='thr'?T(Q(1.06,-15)[0]-92,Q(1.06,-15)[1]+20,'thrombosed external','s b','fill="'+RED+'"'):'');
   o+=ov('nhem',g);
   lines.push(h==='band'?'Hemorrhoid: banded cushion sloughs in 5–10 d':h==='ext'||h==='thr'?'External hemorrhoid: below dentate → painful':h==='prol'?'Internal hemorrhoid prolapse (grade II–IV)':'Internal hemorrhoids: above dentate → painless');}
  if(s.nfiss){const f=s.nfiss,a=Q(.63,9),b=Q(.96,9);let g='';
   if(f==='healed')g+=`<path d="M${a} L${b}" stroke="${GRN}" stroke-width="2" stroke-dasharray="4 3"/>`;
   else{g+=`<path d="M${a} L${b}" stroke="${RED}" stroke-width="${f==='chronic'?5:3.6}" stroke-linecap="round"/>`;
    if(f==='chronic'){const t=Q(1.1,13),p=Q(.58,8);g+=`<path d="M${t[0]-6},${t[1]-2} L${t[0]+7},${t[1]+4} L${t[0]-2},${t[1]+11}Z" fill="#c78b7a" stroke="#7a4a3a"/>`+`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="#e0a49a" stroke="#7a4a3a"/>`;}
    g+=arr(a[0]+30,a[1]-6,a[0]+10,a[1]-2,'s-art','red',1.6)+T(a[0]+32,a[1]-4,'IAS spasm → ischemia','s','fill="'+RED+'"');}
   o+=ov('nfiss',g);
   lines.push(f==='healed'?'Fissure healed (sphincter relaxed)':f==='chronic'?'Chronic fissure: sentinel tag + papilla, >6–8 wk':'Acute fissure: posterior midline, below dentate');}
  if(s.nfist){const f=s.nfist,c=Q(.55,-9),k=Q(.8,-30),sk=Q(1.18,-44);let g=`<circle cx="${c[0]}" cy="${c[1]}" r="3" fill="${ORG}"/>`;
   if(f==='abs')g+=`<ellipse cx="${k[0]}" cy="${k[1]}" rx="15" ry="11" fill="#e2c35a" stroke="${ORG}" stroke-width="2"/>`+T(k[0]-62,k[1]-14,'abscess','s b','fill="'+ORG+'"');
   if(f==='tract'||f==='seton'){g+=`<path d="M${c} Q${k[0]},${k[1]} ${sk}" fill="none" stroke="${ORG}" stroke-width="3.4"/>`+`<circle cx="${sk[0]}" cy="${sk[1]}" r="3.4" fill="${ORG}"/>`+T(sk[0]-96,sk[1]+4,'external opening','s','fill="'+ORG+'"');}
   if(f==='seton'){const v=Q(1.02,-6);g+=`<path d="M${c} Q${k[0]},${k[1]} ${sk} Q${r1((sk[0]+v[0])/2-6)},${r1((sk[1]+v[1])/2+14)} ${v} L${c}" fill="none" stroke="${BLU}" stroke-width="2" stroke-dasharray="5 3"/>`;}
   o+=ov('nfist',g);
   lines.push(f==='abs'?'Crypt gland infection → perianal abscess':f==='seton'?'Seton drains the tract, protects sphincter':'Fistula-in-ano: crypt (internal) → skin (external)');}
  o+=ov('npan',PAN(14,30,262,22+lines.length*14,'Anorectal disease')+TL(24,62,lines,'s'));
  return o;},
 stom(s){let o='';const n=s.ncorr;if(n==null||n===0&&!s.nstx)return o;
  if(n>=1)o+=ov('ncinf',dots([[226,286],[246,304],[272,314],[298,310],[322,298],[214,300]],2.6,'','fill="'+PUR+'"'));
  if(n>=2)o+=ov('natr',[[252,300,26,11,-14],[312,292,28,11,-28],[362,256,26,10,-48],[396,214,24,10,-60]].slice(0,n>=3?4:3).map(e=>`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" transform="rotate(${e[4]} ${e[0]} ${e[1]})" fill="#f6e6dc" opacity=".88"/>`).join(''));
  if(n>=3)o+=ov('nim',dots([[244,298],[258,302],[304,292],[318,288],[356,258],[366,252],[392,216]],2.6,'','fill="#2aa7b8"'));
  if(n>=4)o+=ov('ndys',`<path d="M272,296 q8,-10 20,-6 q12,6 6,16 q-10,8 -22,2 q-8,-4 -4,-12Z" fill="${ORG}" opacity=".7"/>`);
  if(n>=5)o+=ov('nca',`<path d="M262,288 q12,-18 32,-10 q20,8 14,28 q-8,18 -30,14 q-22,-6 -16,-32Z" fill="#7a2133" stroke="#4a0f1d" stroke-width="2"/><ellipse cx="284" cy="300" rx="8" ry="5" fill="#2a0a10"/>`);
  const on=Math.max(0,Math.min(n,5));
  o+=ov('ncorrp',PAN(360,292,272,120,'Correa cascade (intestinal type)')+chain(370,316,['Gastritis','Atrophy','Metaplasia'],Math.min(on,3),88,PUR)+chain(370,354,['Dysplasia','Cancer'],Math.max(0,on-3),88,RED)+TL(370,400,[s.nstx||'CagA, salt, smoking, family history ↑ risk'],'s'));
  return o;},
 eso(s){let o='';const t=s.neca;if(!t)return o;
  const sq=t==='scc',y=sq?200:286,adv=s.nadv||0,h=adv?34:14;
  o+=ov('nmass',adv?`<path d="M212,${y-h} q-2,${h} 6,${h*2} q10,-6 10,-${h} q0,-${h-6} -16,-${h}Z" fill="#7a2133" stroke="#4a0f1d" stroke-width="1.6"/><path d="M248,${y-h+4} q4,${h} -4,${h*2-6} q-10,-4 -10,-${h-2} q0,-${h-8} 14,-${h-2}Z" fill="#7a2133" stroke="#4a0f1d" stroke-width="1.6"/>`:`<path d="M247,${y-h} q-10,6 -10,${h} q0,${h-4} 10,${h}Z" fill="#9b2c3f" stroke="#4a0f1d" stroke-width="1.4"/>`);
  if(adv)o+=ov('nln',dots([[286,y-24],[296,y+20],[300,y-2]],6,'','fill="#7d6bb0" stroke="#3d2f6a"')+T(308,y+4,'nodes','s'));
  if(adv>=2)o+=ov('ninv',(sq?arr(206,y-6,176,y-30,'s-art','red',1.6)+T(112,y-34,'airway (TEF)','s','fill="'+RED+'"'):arr(206,y-14,176,y-22,'s-art','red',1.6)+T(100,y-20,'aorta / crura','s','fill="'+RED+'"')));
  if(s.nstent)o+=ov('nstent',`<rect x="219" y="${y-50}" width="22" height="100" rx="8" fill="none" stroke="${GRN}" stroke-width="3"/>`+[0,1,2,3,4,5,6,7].map(i=>`<path d="M219,${y-44+i*12} L241,${y-38+i*12}" stroke="${GRN}" stroke-width="1.2"/>`).join(''));
  const L1=sq?['Squamous cell carcinoma · upper/mid','Smoking + alcohol, hot drinks, achalasia,','caustic injury, tylosis']:['Adenocarcinoma · distal / GEJ','GERD → Barrett → dysplasia; obesity, male'];
  o+=ov('necap',PAN(360,40,270,adv?124:96,'Esophageal cancer')+TL(370,74,L1.concat(['T1a mucosa → T1b submucosa: node risk ↑']).concat(adv?['No serosa → early local + nodal spread']:[]),'s'));
  return o;},
 bowel(s){let o='';const a=s.nangio;if(!a)return o;
  const P=a>=2?[[318,158],[388,196],[290,222],[420,150],[122,352]]:[[318,158],[388,196],[122,352]];
  o+=ov('nangio',P.map(p=>fern(p[0],p[1],4)+(a==='apc'?`<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="none" stroke="${GRN}" stroke-width="2.4"/>`:'')).join(''));
  if(s.nheyde)o+=ov('nheyde',PAN(400,262,232,78,'Heyde / LVAD mechanism')+chain(408,290,['shear','vWF ↓','bleed'],3,74,RED)+'');
  return o;},
 hpb(s){let o='';
  if(s.naip){const r=s.naip==='resp';o+=ov('naip',r?`<ellipse cx="470" cy="272" rx="112" ry="22" fill="none" stroke="${GRN}" stroke-width="2.4" stroke-dasharray="6 4"/>`+T(400,318,'gland shrinks on steroids','s b','fill="'+GRN+'"'):`<ellipse cx="470" cy="272" rx="122" ry="34" fill="#e6c08f" fill-opacity=".42" stroke="#b98d63" stroke-width="7" stroke-opacity=".55"/>`+dots([[400,268],[430,262],[460,280],[492,266],[522,276],[552,268],[446,252],[508,288]],3,'','fill="'+PUR+'"')+T(386,322,'“sausage” gland + rim; IgG4+ plasma cells','s b','fill="'+PUR+'"'));}
  if(s.nigg4)o+=ov('nigg4',`<path d="M300,288 q8,6 0,14 M328,288 q-8,6 0,14" stroke="${RED}" stroke-width="3.6" fill="none"/>`+T(336,300,'distal CBD stricture','s b','fill="'+RED+'"'));
  if(s.naip&&s.naip!=='resp')o+=ov('naipp',PAN(380,30,252,92,'IgG4-related disease')+TL(390,62,['Type 1 AIP: IgG4-RD, older men, relapses','Type 2: duct-centric (GEL), IBD-associated','Mikulicz, retroperitoneal fibrosis, TIN','Dramatic steroid response'],'s'));
  return o;},
 lob(s){let o='';const V=hexP(LR);
  if(s.nhep)o+=ov('nhep',V.map(v=>{const dx=(LC[0]-v[0])*.12,dy=(LC[1]-v[1])*.12;return dots([[v[0]+dx,v[1]+dy],[v[0]+dx*1.6+6,v[1]+dy*1.6],[v[0]+dx*1.4-6,v[1]+dy*1.4+5],[v[0]+dx*2,v[1]+dy*2-4]],3.2,'','fill="'+PUR+'"');}).join('')+T(18,410,'interface hepatitis: T cells kill infected hepatocytes','s','fill="'+PUR+'"'));
  if(s.nlc){const b=s.nlc==='hbv',k=s.nlcs||0;
   const R=b?[['1 · entry via NTCP','bulevirtide (HDV)'],['2 · rcDNA → nucleus → cccDNA','persists → rarely cured'],['3 · pgRNA → reverse transcription','NUCs: ETV, TDF, TAF'],['4 · virions + excess HBsAg out','HBsAg loss = functional cure']]
     :[['1 · entry: CD81, SR-B1, claudin','—'],['2 · IRES translation → polyprotein',''],['3 · NS3/4A protease cleaves','-previr (glecaprevir)'],['4 · NS5B + NS5A replicate RNA','-buvir, -asvir (SOF/VEL)'],['5 · assembly; no nuclear form','SVR = cure']];
   o+=ov('nlc',PAN(400,26,234,210,b?'HBV life cycle (DNA virus)':'HCV life cycle (RNA virus)')+R.map((r,i)=>row(408,48+i*(b?44:36),218,b?36:31,r[0],!k||k===i+1,b?BLU:ORG,r[1]&&r[1]!=='—'?r[1]:'')).join(''));}
  if(s.ndili){const d=s.ndili,on=x=>d===x;
   o+=ov('ndili',PAN(400,250,234,156,'DILI pattern: R = (ALT/ULN) ÷ (ALP/ULN)')+row(408,272,218,30,'R ≥ 5 · hepatocellular',on('hep'),RED,'')+row(408,306,218,30,'R 2–5 · mixed',on('mix'),ORG,'')+row(408,340,218,30,'R ≤ 2 · cholestatic',on('chol'),GRN,'')+TL(410,388,[d==='idio'?'Idiosyncratic: amox-clav, INH, HDS':'Hy’s law: ALT >3× + bili >2× → ~10% die'],'s'));}
  if(s.na1at){const n=s.na1at;
   o+=ov('na1at',V.map(v=>{const dx=(LC[0]-v[0]),dy=(LC[1]-v[1]);return [.14,.2,.26].map((f,i)=>`<circle cx="${r1(v[0]+dx*f+(i-1)*7)}" cy="${r1(v[1]+dy*f+(i===1?6:-3))}" r="${n>=2?5:3.6}" fill="#c2186b" stroke="#6d0d3c"/>`).join('');}).join('')+T(18,410,'PAS-D+ globules (periportal, zone 1): retained Z-AAT polymers','s','fill="#c2186b"'));
   o+=ov('na1atp',PAN(400,250,234,156,'α1-antitrypsin: two mechanisms')+TL(410,282,['Liver = toxic GAIN: Z-AAT polymers','  trapped in ER → injury, fibrosis, HCC','Lung = LOSS: serum AAT ↓ → elastase','  unopposed → lower-lobe emphysema'],'s')+(n>=2?`<g transform="translate(560,350)"><path d="M-4,-24 L-4,-6 M4,-24 L4,-6" stroke="var(--vp-ink)" stroke-width="2"/><path d="M-6,-6 q-26,-6 -26,22 q2,18 20,16 q8,-2 6,-14Z" fill="#f0b8c0" stroke="#a5485a"/><path d="M6,-6 q26,-6 26,22 q-2,18 -20,16 q-8,-2 -6,-14Z" fill="#f0b8c0" stroke="#a5485a"/>${dots([[-18,18],[-10,24],[18,20],[12,26],[22,12]],3.4,'','fill="var(--vp-panel)"')}</g>`+T(424,392,'emphysema (lower lobes)','s','fill="#a5485a"'):''));}
  return o;}
};
const NXA={pelvic:{hem:Q(.36,0),fissure:Q(.8,9),fistula:Q(.8,-30)},stom:{mass:[284,300]},eso:{tumor:[230,250]},bowel:{angio:[318,158]},hpb:{sausage:[470,272]},lob:{}};
Object.keys(NX).forEach(k=>{const base=SCX[k]||({pelvic,stom,eso,bowel,hpb,lob})[k];if(!base)return;const f=s=>base(s)+NX[k](s);f.anch=Object.assign({},base.anch,NXA[k]);SCX[k]=f;});

/* new imaging schematics */
const H=(inner)=>`<rect x="0" y="24" width="320" height="180" fill="#f6dbe6"/>${inner}`;
IMG['anoscopy']=()=>fr('Anoscopy',egd(`<ellipse cx="112" cy="84" rx="30" ry="22" fill="#8a2c5a"/><ellipse cx="214" cy="96" rx="28" ry="22" fill="#8a2c5a"/><ellipse cx="160" cy="176" rx="30" ry="18" fill="#8a2c5a"/><path d="M70,150 Q160,196 250,150" stroke="#f3d1c8" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`),'purple cushions bulge above the dentate line');
IMG['mri-fist']=()=>fr('Pelvic MRI (T2, axial)',`<rect x="0" y="24" width="320" height="180" fill="#1d1f23"/><circle cx="160" cy="114" r="56" fill="none" stroke="#5c5f66" stroke-width="16"/><circle cx="160" cy="114" r="34" fill="none" stroke="#7a7d84" stroke-width="10"/><circle cx="160" cy="114" r="18" fill="#2a2c30"/><path d="M178,120 Q214,140 240,176" stroke="#f4f4f4" stroke-width="6" fill="none"/><circle cx="244" cy="180" r="7" fill="#f4f4f4"/>`,'bright tract crossing the external sphincter');
IMG['egd-gim']=()=>fr('EGD (NBI)',egd(`<path d="M80,70 q30,-20 60,0 q-10,30 -60,0Z" fill="#9fd6d9" opacity=".75"/><path d="M190,160 q30,-14 54,6 q-24,24 -54,-6Z" fill="#9fd6d9" opacity=".75"/><path d="M90,150 q20,-10 34,6" stroke="#bfe9f0" stroke-width="3" fill="none"/>`),'light-blue crests = intestinal metaplasia; map with biopsies');
IMG['egd-gca']=()=>fr('EGD',egd(`<path d="M190,70 q40,-6 52,36 q6,40 -34,50 q-40,4 -46,-36 q-4,-40 28,-50Z" fill="#7a2133"/><ellipse cx="212" cy="112" rx="18" ry="13" fill="#f2efe4"/>`),'ulcerated mass, heaped edges: biopsy the rim');
IMG['egd-eca']=()=>fr('EGD',egd(`<path d="M120,60 q50,-22 92,10 q30,40 10,90 q-40,40 -92,10 q-36,-40 -10,-110Z" fill="#7a2133" opacity=".92"/><circle cx="160" cy="118" r="14" fill="#1b0608"/><path d="M130,90 l10,6 M196,150 l-8,-8" stroke="#f2efe4" stroke-width="3"/>`),'friable circumferential mass narrowing the lumen');
IMG['eus-eca']=()=>fr('EUS (radial)',`<rect x="0" y="24" width="320" height="180" fill="#2b2d31"/>`+[70,62,54,46,38].map((r,i)=>`<circle cx="160" cy="114" r="${r}" fill="none" stroke="${i%2?'#111':'#d9d9d9'}" stroke-width="7"/>`).join('')+`<circle cx="160" cy="114" r="18" fill="#9a9da3"/><path d="M200,70 q30,10 22,44 q-10,22 -34,8Z" fill="#141414"/><circle cx="252" cy="58" r="12" fill="#141414"/>`,'hypoechoic mass into muscularis (T2) + round node');
IMG['vce-angio']=()=>fr('Video capsule',`<rect x="0" y="24" width="320" height="180" fill="#000"/><circle cx="160" cy="114" r="88" fill="#d9967a"/><circle cx="160" cy="114" r="88" fill="url(#IMGRAD)"/>${fern(176,104,7,'#c4122b')}${fern(120,148,4,'#c4122b')}`,'flat cherry-red fern-like lesions');
IMG['ct-aip']=()=>fr('CT (pancreatic phase)',ctBody(`<ellipse cx="170" cy="96" rx="78" ry="17" fill="#8d8f95"/><ellipse cx="170" cy="96" rx="78" ry="17" fill="none" stroke="#4d4f54" stroke-width="6"/>`),'“sausage” pancreas with low-density rim');
IMG['bx-igg4']=()=>fr('EUS-FNB histology',H(`<path d="M20,60 C80,90 60,140 130,160 S240,120 300,170" stroke="#c98fb0" stroke-width="6" fill="none"/><path d="M30,120 C90,100 120,60 190,80 S280,60 300,90" stroke="#c98fb0" stroke-width="6" fill="none"/>${dots([[70,80],[110,120],[160,110],[200,140],[240,100],[260,150],[140,180],[90,170],[220,60]],7,'','fill="#7a3c8a"')}`),'IgG4+ plasma cells, storiform fibrosis');
IMG['bx-a1at']=()=>fr('Liver biopsy (PAS-D)',H(`${[[60,70],[120,90],[190,70],[250,100],[80,150],[150,160],[220,170],[280,150]].map(p=>`<path d="M${p[0]-24},${p[1]} l12,-20 h24 l12,20 l-12,20 h-24z" fill="#f2d3dc" stroke="#c9a0b0"/>`).join('')}${dots([[64,66],[124,94],[186,74],[254,96],[84,146]],6,'','fill="#c2186b"')}`),'magenta globules resist diastase');
IMG['ct-emph']=()=>fr('CT chest',`<ellipse cx="160" cy="114" rx="140" ry="86" fill="#5e6066"/><ellipse cx="100" cy="110" rx="54" ry="64" fill="#303236"/><ellipse cx="220" cy="110" rx="54" ry="64" fill="#303236"/><ellipse cx="100" cy="146" rx="40" ry="24" fill="#0c0d0f"/><ellipse cx="220" cy="146" rx="40" ry="24" fill="#0c0d0f"/><circle cx="160" cy="118" r="12" fill="#9a9da3"/>`,'lower-lobe panacinar emphysema');
IMG['us-dili']=()=>fr('US (RUQ + Doppler)',fan+`<path d="M60,90 C120,70 210,70 270,110 L250,190 L80,190Z" fill="#6f7279" opacity=".7"/><path d="M110,120 C150,126 190,130 230,150" stroke="#111" stroke-width="3" fill="none"/>`,'no duct dilation, patent vessels');
IMG['ba-eca']=()=>fr('Barium esophagram',`<rect x="0" y="24" width="320" height="180" fill="#26282c"/><path d="M146,30 L146,96 Q150,108 156,112 L156,138 Q148,146 146,160 L146,204 L174,204 L174,160 Q172,146 164,138 L164,112 Q170,108 174,96 L174,30Z" fill="#f2f2f2"/>`,'irregular shouldered narrowing (rat-tail/apple-core)');
IMG['dbe-apc']=()=>fr('Device-assisted enteroscopy',egd(`${fern(118,90,5,'#c4122b')}<circle cx="206" cy="150" r="12" fill="#f2efe4" opacity=".8"/><circle cx="206" cy="150" r="16" fill="none" stroke="#7fd18b" stroke-width="3"/><path d="M300,40 L222,140" stroke="#9fe3ff" stroke-width="5"/>`),'APC probe ablates the lesion (white coagulum)');
})();
