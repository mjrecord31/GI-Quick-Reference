/*
  Visual GI Pharmacology Atlas: mechanism animations
  ==================================================
  window.PharmAnim.apply(svg, classId, barEl)

  Adds a moving layer to a mechanism-atlas scene so learners can watch what a drug changes:
  water pulled into the lumen, ions crossing channels, signals running along nerves,
  blood flow through the portal system. Every class that has an animation can be viewed
  "Without drug" (the untreated physiology) and "With drug".

  Spec items (coordinates are in the scene's viewBox):
    {f:'path d', k:kind, n:particles, dur:seconds,          a moving stream
       nOn, durOn  : different count / speed with the drug
       cut         : 0-1, with the drug the stream stops here and fades (a red ✕ is drawn)
       cutOff      : the same, but without the drug
       only        : 'on' | 'off'  draw in one mode only }
    {wave:[x,y,w,h], dur, durOn, op, opOn, only}           contraction wave sweeping along a muscle band
    {pulse:[x,y,r], dur, only}                             expanding ring (binding, neutralisation, heartbeat)
    {note:[x,y,'text'], only, anchor}                      short live label
  Uses SVG SMIL animation, so play/pause is svg.pauseAnimations() / unpauseAnimations().
*/
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var KIND = {
    water: { name: 'Water', shape: 'drop' },
    na: { name: 'Na⁺', label: 'Na' }, cl: { name: 'Cl⁻', label: 'Cl' }, h: { name: 'H⁺ (acid)', label: 'H' },
    k: { name: 'K⁺', label: 'K' }, nh3: { name: 'Ammonia (NH₃)', label: 'NH₃' }, nh4: { name: 'Ammonium (NH₄⁺)', label: 'NH₄' },
    chol: { name: 'Cholesterol', label: 'C' }, ba: { name: 'Bile acid', label: 'BA' },
    drug: { name: 'Drug', shape: 'sq' }, signal: { name: 'Nerve signal', r: 3.6 }, blood: { name: 'Arterial blood', r: 4 },
    vblood: { name: 'Portal blood', r: 4 }, chyme: { name: 'Chyme', r: 5.5 }, fat: { name: 'Undigested fat', r: 4.5 },
    enz: { name: 'Enzymes', r: 3.4 }, ach: { name: 'Acetylcholine', r: 3.2 }, ht: { name: 'Serotonin', r: 3.6 },
    da: { name: 'Dopamine', r: 3.6 }, hist: { name: 'Histamine', r: 3.6 }, hormone: { name: 'Hormone', r: 3.6 },
    caps: { name: 'Enzyme capsule', shape: 'caps' }, ffa: { name: 'Fatty acids', r: 3.4 },
    bile: { name: 'Bile', r: 3.6 }, bact: { name: 'Bacteria / antigen', shape: 'bact' }, lymph: { name: 'T cells', r: 6 },
    cyto: { name: 'Cytokines (IL-12, IL-23, TNF)', r: 3.4 }, food: { name: 'Food / chyme', r: 5 }
  };

  /* ------------------------------------------------------------------ specs per class, per scene */
  var TUB = 'M410,84 C470,84 480,130 450,150 C420,170 440,200 470,200 L470,380 C470,420 530,420 530,380 L530,210 C530,180 600,170 620,200 C640,230 660,240 680,230 L700,230 L700,440';
  var AORTA = 'M140,166 C150,240 150,300 160,380', BED = 'M160,430 L330,430 C380,430 410,420 420,400', PV = 'M420,390 C440,320 470,260 480,200',
    SPL = 'M600,370 C540,360 480,330 460,300', VARIX = 'M660,290 C680,280 690,270 700,250 C720,220 680,200 700,170 C720,140 680,120 700,90';
  var GUT_WATER_IN = ['M140,230 L140,74', 'M165,226 L165,66', 'M190,232 L190,80', 'M215,228 L215,70', 'M240,230 L240,84'];
  var GUT_WATER_OUT = ['M150,74 L150,228', 'M200,70 L200,232', 'M250,80 L250,226', 'M300,72 L300,230', 'M350,78 L350,228'];
  function many(paths, base) { return paths.map(function (d) { var o = { f: d }; for (var k in base) o[k] = base[k]; return o; }); }

  var A = {
    /* ---------------- acid */
    ppi: { gland: { items: [
        { f: 'M520,330 C512,300 494,270 474,226', k: 'h', n: 3, dur: 2.6, cut: .82 },
        { f: 'M490,300 L490,150', k: 'h', n: 4, dur: 2.4, nOn: 1 },
        { pulse: [467, 217, 16], only: 'on', dur: 1.6 }, { pulse: [513, 247, 16], only: 'on', dur: 1.6 }, { pulse: [467, 277, 16], only: 'on', dur: 1.6 },
        { f: 'M760,511 C700,560 560,560 520,300 C516,270 500,248 480,226', k: 'drug', n: 3, dur: 4, only: 'on' }],
        off: 'Without a PPI, the H⁺/K⁺ ATPase pumps H⁺ into the canaliculus and out to the lumen, whatever the stimulus.',
        on: 'The PPI reaches the parietal cell through the blood, is activated in the acid canaliculus and locks each active pump: H⁺ output falls by up to ~90%.' },
      gerd: { items: [
        { f: 'M620,400 C590,370 560,340 500,314', k: 'h', n: 4, dur: 2.6, nOn: 1 },
        { f: 'M356,300 C354,260 352,220 354,150', k: 'h', n: 3, dur: 2.4, nOn: 1 }],
        off: 'Parietal cells in the body keep the acid pocket topped up; acid refluxes when the LES relaxes.',
        on: 'With pumps blocked, far less acid reaches the pocket, so any reflux is less acidic.' } },
    h2ra: { gland: { items: [
        { f: 'M402,482 L400,462', k: 'hist', n: 3, dur: 1.4, cut: .8 },
        { f: 'M400,432 L400,388', k: 'signal', n: 2, dur: 1.4, only: 'off' },
        { f: 'M490,470 L490,432 C490,410 540,400 556,386', k: 'ach', n: 2, dur: 2 },
        { f: 'M600,511 C590,480 584,460 580,432 L572,386', k: 'hormone', n: 2, dur: 2.2 },
        { f: 'M490,300 L490,150', k: 'h', n: 4, dur: 2.4, nOn: 2 }],
        off: 'Histamine from the ECL cell binds H2 receptors → cAMP → pumps fire. ACh and gastrin add to the drive.',
        on: 'Histamine is blocked at the H2 receptor. ACh and gastrin still act, so acid falls by about 60–70% (most at night), less than with a PPI.' },
      gerd: { items: [
        { f: 'M620,400 C590,370 560,340 500,314', k: 'h', n: 4, dur: 2.6, nOn: 2 },
        { f: 'M356,300 C354,260 352,220 354,150', k: 'h', n: 3, dur: 2.4, nOn: 2 }],
        off: 'Acid from the parietal cells fills the acid pocket and refluxes.', on: 'Less acid is secreted, especially at night.' } },
    antacid: { gland: { items: [
        { f: 'M200,-10 C220,20 240,40 250,58', k: 'drug', n: 2, dur: 2, only: 'on' }, { f: 'M440,-10 C430,10 424,24 420,36', k: 'drug', n: 2, dur: 2, only: 'on' },
        { pulse: [250, 58, 14], only: 'on', dur: 2 }, { pulse: [420, 36, 14], only: 'on', dur: 2 }, { pulse: [330, 46, 14], only: 'on', dur: 2.4 },
        { f: 'M490,150 C440,120 380,80 300,60', k: 'h', n: 4, dur: 3, cut: .55 }],
        off: 'Secreted H⁺ accumulates in the lumen (pH 1–2).', on: 'The base neutralises H⁺ already in the lumen within minutes; secretion itself is unchanged, so the effect is short.' },
      gerd: { items: [
        { f: 'M330,240 C340,270 380,300 420,310', k: 'drug', n: 3, dur: 2.2, only: 'on' }, { pulse: [440, 312, 16], only: 'on', dur: 1.8 },
        { f: 'M356,300 C354,260 352,220 354,150', k: 'h', n: 3, dur: 2.4, cut: .3 }],
        off: 'Unbuffered acid in the pocket refluxes into the esophagus.', on: 'Swallowed antacid neutralises acid in the esophagus and the pocket.' } },
    sucralfate: { gland: { items: [
        { f: 'M640,0 C650,40 670,80 680,128', k: 'drug', n: 3, dur: 2.6, only: 'on' }, { f: 'M720,0 C716,40 708,90 700,130', k: 'drug', n: 3, dur: 2.6, only: 'on' },
        { f: 'M560,40 C600,70 640,110 660,130', k: 'h', n: 3, dur: 2.4, cut: .8, cutOff: 1 }],
        off: 'Acid and pepsin keep reaching the exposed ulcer base.', on: 'In acid, sucralfate forms a sticky paste that binds the ulcer base and shields it from acid, pepsin and bile.' } },
    alginate: { gerd: { items: [
        { f: 'M480,312 C420,312 380,308 358,300 C354,260 352,220 354,150', k: 'h', n: 5, dur: 3.2, cut: .3 },
        { f: 'M300,160 C320,220 360,260 420,286', k: 'drug', n: 3, dur: 2.6, only: 'on' }],
        off: 'After a meal the acid pocket sits just below the LES and refluxes into the esophagus.', on: 'The alginate raft floats on top of the meal over the acid pocket and physically blocks reflux.' } },

    /* ---------------- motility */
    d2pro: { motility: { items: [
        { f: 'M440,96 L466,114', k: 'da', n: 2, dur: 1.4, cut: .75 },
        { f: 'M520,168 C560,200 600,230 640,262', k: 'signal', n: 2, dur: 1.6, nOn: 4 },
        { f: 'M648,286 L648,340', k: 'ach', n: 2, dur: 1.4, nOn: 5 },
        { pulse: [600, 372, 30], dur: 1.6, only: 'on' },
        { f: 'M160,190 C220,240 270,280 330,302 C360,306 370,340 370,380', k: 'chyme', n: 2, dur: 5, nOn: 5, durOn: 3 }],
        off: 'Dopamine acting on D2 receptors brakes ACh release, so antral contractions and gastric emptying are weak.',
        on: 'Blocking D2 releases the brake: more ACh, stronger antral contractions, faster emptying.' } },
    motilin: { motility: { items: [
        { f: 'M760,300 L724,342', k: 'drug', n: 3, dur: 1.6, only: 'on' },
        { pulse: [600, 372, 34], dur: 1.2, only: 'on' },
        { f: 'M160,190 C220,240 270,280 330,302 C360,306 370,340 370,380', k: 'chyme', n: 2, dur: 5, nOn: 6, durOn: 2.4 }],
        off: 'Slow gastric emptying.', on: 'Erythromycin binds motilin receptors on smooth muscle and sets off strong phase III–type antral contractions that sweep chyme on.' },
      wall: null },
    ht4: { motility: { items: [
        { f: 'M590,90 L540,116', k: 'drug', n: 3, dur: 1.6, only: 'on' },
        { f: 'M520,168 C560,200 600,230 640,262', k: 'signal', n: 2, dur: 1.6, nOn: 4 },
        { f: 'M648,286 L648,340', k: 'ach', n: 2, dur: 1.4, nOn: 5 },
        { pulse: [600, 372, 30], dur: 1.6, only: 'on' },
        { f: 'M160,190 C220,240 270,280 330,302 C360,306 370,340 370,380', k: 'chyme', n: 2, dur: 5, nOn: 5, durOn: 3 }],
        off: 'Little 5-HT4 drive on the myenteric neuron.', on: '5-HT4 agonism makes the neuron release more ACh at the muscle, giving stronger propagated contractions.' },
      wall: { items: [
        { f: 'M380,290 L344,308', k: 'drug', n: 3, dur: 1.6, only: 'on' },
        { f: 'M60,318 L150,318 L240,318 L340,318 L410,318', k: 'signal', n: 2, dur: 2.4, nOn: 5, durOn: 1.6 },
        { wave: [20, 240, 390, 60], dur: 5, durOn: 2.6, op: .14, opOn: .45 },
        { f: 'M40,75 L400,75', k: 'chyme', n: 2, dur: 7, nOn: 4, durOn: 3.5 }],
        off: 'Slow colonic transit.', on: 'Prucalopride increases ACh release from myenteric neurons → high-amplitude propagated contractions move stool along.' } },

    /* ---------------- emesis */
    ht3: { emesis: { items: [
        { f: 'M440,456 L424,476', k: 'ht', n: 3, dur: 1.3 },
        { f: 'M420,478 C380,476 350,466 330,440 C300,400 300,350 308,298', k: 'signal', n: 4, dur: 2.4, cut: .12 },
        { f: 'M300,282 C220,330 150,360 110,400', k: 'signal', n: 3, dur: 2, only: 'off' }],
        off: 'Chemotherapy makes enterochromaffin cells release serotonin, which fires 5-HT3 receptors on vagal afferents → vomiting center.',
        on: 'Serotonin is still released, but the 5-HT3 receptor on the vagal afferent is blocked, so the signal never leaves the gut.' } },
    d2ae: { emesis: { items: [
        { f: 'M470,170 C450,190 430,196 418,200', k: 'drug', n: 2, dur: 1.6, only: 'on' },
        { f: 'M520,140 C490,170 450,190 418,200', k: 'hormone', n: 3, dur: 2 },
        { f: 'M382,216 C360,230 348,244 344,252', k: 'signal', n: 3, dur: 1.4, cut: .1 },
        { f: 'M300,282 C220,330 150,360 110,400', k: 'signal', n: 3, dur: 2, only: 'off' }],
        off: 'Toxins and drugs in the blood stimulate D2 receptors in the CTZ, which relays to the NTS.', on: 'D2 blockade silences the CTZ relay.' } },
    h1: { emesis: { items: [
        { f: 'M612,190 C520,250 420,270 356,270', k: 'signal', n: 4, dur: 2.4, cut: .2 },
        { f: 'M300,282 C220,330 150,360 110,400', k: 'signal', n: 3, dur: 2, only: 'off' }],
        off: 'Motion signals from the vestibular system travel through H1 and M1 synapses to the vomiting center.', on: 'H1 blockade cuts the vestibular signal (and sedates).' } },
    antim: { emesis: { items: [
        { f: 'M612,190 C520,250 420,270 356,270', k: 'signal', n: 4, dur: 2.4, cut: .2 },
        { f: 'M300,282 C220,330 150,360 110,400', k: 'signal', n: 3, dur: 2, only: 'off' }],
        off: 'Vestibular input reaches the NTS through cholinergic (M1) synapses.', on: 'Scopolamine blocks the muscarinic relay, so motion signals do not reach the vomiting center.' } },
    nk1: { emesis: { items: [
        { f: 'M382,216 C360,230 348,244 344,252', k: 'signal', n: 2, dur: 1.4 },
        { f: 'M318,430 C306,400 302,360 306,318', k: 'signal', n: 2, dur: 1.6 },
        { f: 'M612,190 C520,250 420,270 356,270', k: 'signal', n: 2, dur: 2.4 },
        { f: 'M300,282 C220,330 150,360 110,400', k: 'signal', n: 3, dur: 2, cut: .05 }],
        off: 'All inputs converge on the NTS, where substance P on NK1 receptors drives the vomiting reflex.', on: 'Inputs still arrive, but NK1 blockade damps the final common pathway, especially in delayed chemotherapy nausea.' } },

    /* ---------------- constipation / diarrhea / IBS (gut wall + colonocyte) */
    osmotic: { wall: { items: many(GUT_WATER_IN, { k: 'water', n: 2, dur: 2.6, only: 'on' }).concat([
        { note: [180, 52, 'water pulled in'], only: 'on', anchor: 'middle' }]).concat(many(GUT_WATER_OUT.slice(2), { k: 'water', n: 1, dur: 3, only: 'off' })),
        off: 'Normally the colon absorbs water from the lumen, drying the stool.',
        on: 'PEG or lactulose stays in the lumen; the osmotic load pulls water from the wall into the lumen and holds it there, softening and enlarging the stool.' } },
    bulk: { wall: { items: [
        { f: 'M200,110 C160,100 130,90 100,84', k: 'water', n: 3, dur: 2.4, only: 'on' }, { f: 'M180,40 C150,50 120,60 90,74', k: 'water', n: 3, dur: 2.4, only: 'on' },
        { note: [84, 56, 'gel holds water'], only: 'on', anchor: 'middle' },
        { wave: [20, 240, 390, 60], dur: 5, durOn: 3.4, op: .12, opOn: .35 }].concat(many(GUT_WATER_OUT.slice(2), { k: 'water', n: 1, dur: 3, only: 'off' })),
        off: 'Small, dry stool gives little stretch to the wall.', on: 'Psyllium forms a gel that holds water, so the stool is bulkier and softer; stretch triggers peristalsis.' } },
    stimulant: { wall: { items: [
        { f: 'M60,318 L150,318 L240,318 L340,318 L410,318', k: 'signal', n: 2, dur: 2.4, nOn: 5, durOn: 1.4 },
        { wave: [20, 240, 390, 60], dur: 5, durOn: 2, op: .14, opOn: .5 },
        { f: 'M40,75 L400,75', k: 'chyme', n: 2, dur: 7, nOn: 4, durOn: 3 }].concat(many(GUT_WATER_IN.slice(0, 3), { k: 'water', n: 1, dur: 2.6, only: 'on' })),
        off: 'Slow transit with weak contractions.', on: 'Senna and bisacodyl excite the myenteric plexus → high-amplitude propagated contractions, plus some fluid secretion into the lumen.' } },
    clc2: { wall: { items: [
        { f: 'M660,200 L660,90', k: 'cl', n: 3, dur: 2, only: 'on' },
        { f: 'M690,150 L670,140', k: 'drug', n: 2, dur: 1.2, only: 'on' },
        { f: 'M625,370 L625,100', k: 'water', n: 1, dur: 3, nOn: 4, durOn: 2.2 }],
        off: 'Little chloride secretion; water is not drawn into the lumen.', on: 'Lubiprostone opens ClC-2: Cl⁻ moves into the lumen and water follows it, softening the stool.' } },
    gcc: { wall: { items: [
        { f: 'M470,66 L496,128', k: 'drug', n: 2, dur: 1.4, only: 'on' },
        { f: 'M506,154 L530,200 C552,200 566,190 578,158', k: 'hormone', n: 3, dur: 2, only: 'on' },
        { f: 'M580,160 L580,90', k: 'cl', n: 3, dur: 2, only: 'on' },
        { f: 'M625,370 L625,100', k: 'water', n: 1, dur: 3, nOn: 4, durOn: 2.2 },
        { f: 'M520,216 C510,280 500,350 500,396', k: 'hormone', n: 2, dur: 2.4, only: 'on' },
        { f: 'M456,460 C520,450 600,470 700,456', k: 'signal', n: 4, dur: 2, nOn: 1, durOn: 3.6 }],
        off: 'Pain afferents fire and there is little chloride or water secretion.',
        on: 'Linaclotide/plecanatide bind GC-C → cGMP opens CFTR → Cl⁻ and HCO₃⁻ secreted, water follows. cGMP pumped out of the cell also quiets pain afferents.' } },
    nhe3: { wall: { items: [
        { f: 'M738,70 L738,128', k: 'na', n: 3, dur: 1.8, cut: .55 },
        { f: 'M772,70 L746,128', k: 'drug', n: 2, dur: 1.4, only: 'on' },
        { f: 'M770,170 L770,380', k: 'water', n: 4, dur: 2.4, nOn: 1 },
        { f: 'M470,100 C560,90 660,110 780,100', k: 'water', n: 2, dur: 4, nOn: 5, only: 'on' }],
        off: 'NHE3 absorbs Na⁺ from the lumen and water follows it out.', on: 'Tenapanor blocks NHE3: Na⁺ stays in the lumen and so does water. (It also tightens junctions to reduce pain signaling.)' } },
    bismuth: { wall: { items: [
        { f: 'M30,58 L400,58', k: 'bact', n: 4, dur: 7 },
        { f: 'M310,160 L310,100', k: 'cl', n: 3, dur: 2.2, nOn: 1 },
        { f: 'M330,230 L330,86', k: 'water', n: 3, dur: 2.4, nOn: 1 },
        { f: 'M30,70 L400,70', k: 'drug', n: 4, dur: 6, only: 'on' },
        { pulse: [200, 60, 22], only: 'on', dur: 1.8 }, { pulse: [330, 60, 22], only: 'on', dur: 1.8 }],
        off: 'Bacterial enterotoxins and prostaglandins drive chloride, and water with it, into the lumen.',
        on: 'Salicylate damps prostaglandin-driven secretion, and bismuth binds toxins and bacteria in the lumen, so far less fluid is lost.' } },
    opioidad: { wall: { items: [
        { f: 'M380,290 L246,302', k: 'drug', n: 2, dur: 1.6, only: 'on' },
        { f: 'M60,318 L150,318 L240,318 L340,318 L410,318', k: 'signal', n: 5, dur: 1.4, nOn: 3, cut: .48 },
        { wave: [20, 240, 390, 60], dur: 1.8, durOn: 6, op: .5, opOn: .12 },
        { f: 'M40,75 L400,75', k: 'chyme', n: 5, dur: 2.4, nOn: 2, durOn: 8 }].concat(many(GUT_WATER_OUT, { k: 'water', n: 1, dur: 3, only: 'on' })),
        off: 'In diarrhea, fast propulsive contractions rush stool through, leaving little time to absorb water.',
        on: 'Loperamide acts on μ receptors on myenteric neurons: less ACh, slower transit, more time for water to be absorbed, higher anal tone.' } },
    bas: { wall: { items: [
        { f: 'M420,40 C380,50 350,60 330,76', k: 'drug', n: 3, dur: 2, only: 'on' },
        { f: 'M310,160 L310,110', k: 'cl', n: 3, dur: 1.8, only: 'off' },
        { f: 'M330,230 L330,90', k: 'water', n: 3, dur: 2.2, only: 'off' },
        { pulse: [318, 86, 22], only: 'on', dur: 2 }],
        off: 'Unabsorbed bile acids reaching the colon trigger chloride and water secretion and faster transit.',
        on: 'Cholestyramine or colesevelam binds bile acids in the lumen, so they can no longer drive secretion.' } },
    antispas: { wall: { items: [
        { f: 'M150,318 C166,296 186,282 196,276', k: 'ach', n: 3, dur: 1.4, cut: .8 },
        { wave: [20, 240, 390, 60], dur: 1.4, durOn: 4, op: .5, opOn: .1 }],
        off: 'ACh on M3 receptors causes painful smooth-muscle spasm.', on: 'Dicyclomine/hyoscine block M3, so the muscle relaxes.' } },

    /* ---------------- hepatic encephalopathy */
    heLact: { he: { items: [
        { f: 'M120,330 C140,360 170,380 190,392', k: 'drug', n: 2, dur: 2, only: 'on' },
        { f: 'M330,410 C360,390 380,370 384,350 C392,300 410,240 450,170 C500,140 600,120 720,110', k: 'nh3', n: 4, dur: 4, nOn: 1, cut: .18 },
        { f: 'M400,436 C300,446 160,446 6,440', k: 'nh4', n: 3, dur: 4, only: 'on' },
        { f: 'M220,470 L220,420', k: 'water', n: 2, dur: 2, only: 'on' }],
        off: 'Colonic bacteria make NH₃, which is absorbed into the portal vein, bypasses the cirrhotic liver through shunts and reaches the brain.',
        on: 'Lactulose acidifies the colon: NH₃ is trapped as NH₄⁺ and carried out in loose stools (its osmotic effect speeds transit).' } },
    rifax: { he: { items: [
        { f: 'M40,330 C90,380 120,400 150,410', k: 'drug', n: 3, dur: 2.2, only: 'on' },
        { pulse: [93, 406, 14], only: 'on', dur: 1.8 }, { pulse: [233, 402, 14], only: 'on', dur: 1.8 },
        { f: 'M330,410 C360,390 380,370 384,350 C392,300 410,240 450,170 C500,140 600,120 720,110', k: 'nh3', n: 4, dur: 4, nOn: 1 }],
        off: 'Urease-producing bacteria generate NH₃ that reaches the brain through portosystemic shunts.', on: 'Rifaximin, barely absorbed, acts on gut bacteria so less ammonia is produced.' } },

    /* ---------------- portal hypertension */
    nsbb: { portal: { items: [
        { pulse: [130, 100, 46], dur: .7, durOn: 1.2 },
        { f: AORTA, k: 'blood', n: 5, dur: 2, nOn: 3, durOn: 3.2 }, { f: BED, k: 'blood', n: 4, dur: 2.2, nOn: 2, durOn: 3.6 },
        { f: PV, k: 'vblood', n: 5, dur: 2, nOn: 2, durOn: 3.4 }, { f: SPL, k: 'vblood', n: 3, dur: 2.2, nOn: 1, durOn: 3.4 },
        { f: VARIX, k: 'vblood', n: 4, dur: 2.4, nOn: 1, durOn: 4 }],
        off: 'High cardiac output and dilated splanchnic arterioles pour blood into the portal vein; excess flow is pushed into varices.',
        on: 'β1 blockade slows the heart; β2 blockade leaves α1 splanchnic constriction unopposed. Less portal inflow, less flow through varices.' } },
    carv: { portal: { items: [
        { pulse: [130, 100, 46], dur: .7, durOn: 1.1 },
        { f: AORTA, k: 'blood', n: 5, dur: 2, nOn: 3, durOn: 3 }, { f: BED, k: 'blood', n: 4, dur: 2.2, nOn: 2, durOn: 3.4 },
        { f: PV + ' C484,170 500,140 520,120', k: 'vblood', n: 5, dur: 2.4, nOn: 3, durOn: 2.8, cutOff: .82 },
        { f: SPL, k: 'vblood', n: 3, dur: 2.2, nOn: 1, durOn: 3.4 },
        { f: VARIX, k: 'vblood', n: 4, dur: 2.4, nOn: 1, durOn: 4 }],
        off: 'Inflow is high and the fibrotic liver resists flow, so blood backs up into collaterals and varices.',
        on: 'Carvedilol lowers inflow (β blockade) and also intrahepatic resistance (α1 blockade), so more blood passes through the liver and less through varices.' } },
    sst: { portal: { items: [
        { f: 'M240,300 C260,340 280,380 300,410', k: 'drug', n: 2, dur: 1.8, only: 'on' },
        { f: BED, k: 'blood', n: 4, dur: 2.2, nOn: 2, durOn: 3.6 },
        { f: PV, k: 'vblood', n: 5, dur: 2, nOn: 2, durOn: 3.4 },
        { f: VARIX, k: 'vblood', n: 4, dur: 2.4, nOn: 1, durOn: 4 }],
        off: 'During a variceal bleed, splanchnic vasodilation keeps portal inflow high.', on: 'Octreotide constricts the splanchnic bed (less glucagon), cutting portal inflow and variceal pressure.' } },

    /* ---------------- ascites (nephron) */
    loop: { nephron: { items: [
        { f: 'M532,336 C560,340 580,350 600,350', k: 'na', n: 3, dur: 1.6, cut: .15 },
        { f: TUB, k: 'water', n: 2, dur: 6, nOn: 6, durOn: 4.4 },
        { f: TUB, k: 'na', n: 1, dur: 6, nOn: 4, durOn: 4.4 }],
        off: 'NKCC2 in the thick ascending limb reabsorbs about a quarter of filtered Na⁺.', on: 'Furosemide blocks NKCC2: Na⁺, Cl⁻ and water stay in the tubule and leave as urine (natriuresis).' } },
    mra: { nephron: { items: [
        { f: 'M770,160 C760,220 740,280 716,320', k: 'hormone', n: 3, dur: 2, cut: .85 },
        { f: 'M690,330 L640,330', k: 'na', n: 3, dur: 1.6, cut: .1 },
        { f: TUB, k: 'water', n: 2, dur: 6, nOn: 4, durOn: 5 },
        { f: TUB, k: 'na', n: 1, dur: 6, nOn: 3, durOn: 5 }],
        off: 'In cirrhosis high aldosterone opens ENaC in the collecting duct, so Na⁺ (and water) are retained.', on: 'Spironolactone blocks the aldosterone receptor: fewer ENaC channels, more Na⁺ in the urine, K⁺ retained.' } },

    /* ---------------- pancreas */
    pert: { pancreas: { items: [
        { f: 'M150,140 C220,170 270,210 300,236', k: 'caps', n: 2, dur: 2.6, only: 'on' },
        { f: 'M306,240 C334,262 340,300 340,330', k: 'enz', n: 5, dur: 2.4, only: 'on' },
        { f: 'M290,232 C330,240 340,280 340,320 C340,380 340,410 380,420 C430,428 480,420 520,400', k: 'fat', n: 4, dur: 4, cut: .6, durOn: 4 },
        { f: 'M640,354 L700,354', k: 'ffa', n: 3, dur: 1.6, only: 'on' },
        { f: 'M746,370 C746,392 700,396 624,404', k: 'ffa', n: 3, dur: 2, only: 'on' }],
        off: 'Without enough lipase, fat passes undigested through the bowel (steatorrhea, weight loss, fat-soluble vitamin deficiency).',
        on: 'Enteric-coated microspheres travel with food, dissolve at duodenal pH > 5.5 and release enzymes; fat is broken into fatty acids that micelles carry into enterocytes.' } },

    /* ---------------- biliary */
    udca: { biliary: { items: [
        { f: 'M120,90 C200,100 230,116 300,116 C330,140 360,200 400,240 C440,270 480,290 500,300', k: 'chol', n: 4, dur: 4.4, nOn: 1 },
        { f: 'M120,126 C200,120 230,116 300,116 C330,140 360,200 380,240 C390,300 400,360 420,440', k: 'ba', n: 2, dur: 4, nOn: 4 },
        { f: 'M20,230 C60,200 80,170 80,140', k: 'drug', n: 2, dur: 2, only: 'on' },
        { pulse: [500, 300, 26], only: 'on', dur: 2.4 }],
        off: 'Bile supersaturated with cholesterol lets crystals and stones form in the gallbladder.',
        on: 'Ursodiol lowers biliary cholesterol secretion and increases bile flow, making bile unsaturated so small cholesterol stones can slowly dissolve.' } }
  };

  /* ------------------------------------------------------------------ rendering */
  var state = { mode: 'on', paused: false, svg: null, spec: null, cid: null, bar: null };
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  state.paused = reduce;
  /* the site-wide Motion switch (anim-toggle.js) decides the starting state and can pause or resume */
  function globalOn() { return window.GIAnim ? window.GIAnim.on() : !reduce; }
  var started = false;
  document.addEventListener('gi-anim', function (e) { state.paused = !e.detail.on; draw(); bar(); });

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function glyph(g, k) {
    var K = KIND[k] || {};
    if (K.shape === 'drop') el('path', { d: 'M0,-6 C3,-2 4.6,0.6 4.6,2.4 A4.6,4.6 0 0 1 -4.6,2.4 C-4.6,0.6 -3,-2 0,-6 Z' }, g);
    else if (K.shape === 'sq') el('rect', { x: -4, y: -4, width: 8, height: 8, rx: 2, transform: 'rotate(45)' }, g);
    else if (K.shape === 'caps') el('ellipse', { rx: 11, ry: 6 }, g);
    else if (K.shape === 'bact') el('rect', { x: -9, y: -4, width: 18, height: 8, rx: 4 }, g);
    else if (K.label) { el('circle', { r: 8.5 }, g); var t = el('text', { y: 3, 'text-anchor': 'middle' }, g); t.textContent = K.label; }
    else el('circle', { r: K.r || 4 }, g);
  }
  function fmt(x) { return (Math.round(x * 1000) / 1000).toString(); }

  function draw() {
    var svg = state.svg, spec = state.spec;
    if (!svg) return;
    var old = svg.querySelector('.pa-anim'); if (old) old.parentNode.removeChild(old);
    if (!spec) return;
    render(svg, spec, state.mode);
    /* data-anim-local="play": the learner pressed Play here, so the site-wide switch leaves this diagram running */
    if (state.paused) svg.removeAttribute('data-anim-local'); else svg.setAttribute('data-anim-local', 'play');
    svg.toggleAttribute('data-anim-paused', state.paused);
    try { if (state.paused) { svg.pauseAnimations(); } else svg.unpauseAnimations(); } catch (e) {}
  }
  function render(svg, spec, mode) {
    var on = mode === 'on';
    var layer = el('g', { 'class': 'pa-anim', 'aria-hidden': 'true' });
    var badges = svg.querySelector('.pa-badges');
    svg.insertBefore(layer, badges);
    var marks = [];
    spec.items.forEach(function (it) {
      if (it.only && it.only !== mode) return;
      if (it.wave) {
        var w = it.wave, dur = on && it.durOn ? it.durOn : it.dur, op = on && it.opOn != null ? it.opOn : it.op;
        var cp = 'pa-wclip' + Math.random().toString(36).slice(2, 8);
        var cl = el('clipPath', { id: cp }, layer); el('rect', { x: w[0], y: w[1], width: w[2], height: w[3] }, cl);
        var gr = el('g', { 'clip-path': 'url(#' + cp + ')' }, layer);
        var r = el('rect', { 'class': 'pa-wave', x: w[0] - 70, y: w[1], width: 70, height: w[3], rx: 10, opacity: op }, gr);
        el('animate', { attributeName: 'x', from: w[0] - 70, to: w[0] + w[2], dur: dur + 's', repeatCount: 'indefinite' }, r);
        return;
      }
      if (it.pulse) {
        var p = it.pulse, d2 = it.dur || 1.6;
        var c = el('circle', { 'class': 'pa-pulse', cx: p[0], cy: p[1], r: p[2] * .4 }, layer);
        el('animate', { attributeName: 'r', values: fmt(p[2] * .4) + ';' + p[2], dur: d2 + 's', repeatCount: 'indefinite' }, c);
        el('animate', { attributeName: 'opacity', values: '.9;0', dur: d2 + 's', repeatCount: 'indefinite' }, c);
        return;
      }
      if (it.note) {
        var tx = el('text', { 'class': 'pa-anote', x: it.note[0], y: it.note[1], 'text-anchor': it.anchor || 'start' }, layer);
        tx.textContent = it.note[2];
        return;
      }
      if (!it.f) return;
      var n = on && it.nOn != null ? it.nOn : it.n, dur3 = on && it.durOn ? it.durOn : it.dur;
      var cut = on ? it.cut : it.cutOff;
      if (cut != null && cut >= 1) cut = null;
      var trail = el('path', { 'class': 'pa-trail k-' + it.k, d: it.f }, layer);
      if (cut != null) {
        var L = trail.getTotalLength ? trail.getTotalLength() : 0;
        if (L) { var pt = trail.getPointAtLength(L * cut); marks.push([pt.x, pt.y]); trail.setAttribute('stroke-dasharray', fmt(L * cut) + ' ' + fmt(L)); }
      }
      for (var i = 0; i < n; i++) {
        var g = el('g', { 'class': 'pa-pt k-' + it.k }, layer);
        glyph(g, it.k);
        var begin = '-' + fmt(dur3 * i / n) + 's';
        var mo = { path: it.f, dur: dur3 + 's', begin: begin, repeatCount: 'indefinite', calcMode: 'linear' };
        if (cut != null) { mo.keyPoints = '0;' + fmt(cut) + ';' + fmt(cut); mo.keyTimes = '0;' + fmt(Math.max(.05, cut * .8)) + ';1'; }
        el('animateMotion', mo, g);
        var ka = cut != null ? Math.max(.05, cut * .8) : .9;
        el('animate', { attributeName: 'opacity', values: '0;1;1;0;0', keyTimes: '0;.06;' + fmt(Math.max(.07, ka - .04)) + ';' + fmt(Math.min(.99, ka + .08)) + ';1', dur: dur3 + 's', begin: begin, repeatCount: 'indefinite' }, g);
      }
    });
    marks.forEach(function (m) {
      var x = el('g', { 'class': 'pa-block', transform: 'translate(' + fmt(m[0]) + ',' + fmt(m[1]) + ')' }, layer);
      el('circle', { r: 10 }, x);
      el('path', { d: 'M-5,-5 L5,5 M5,-5 L-5,5' }, x);
    });
  }

  function legend() { return legendFor(state.spec, state.mode); }
  function legendFor(spec, mode) {
    var seen = {}, out = [];
    spec.items.forEach(function (it) { if (it.k && !seen[it.k] && (!it.only || it.only === mode)) { seen[it.k] = 1; out.push(it.k); } });
    var blocked = spec.items.some(function (it) { return it.f && (mode === 'on' ? it.cut != null : (it.cutOff != null && it.cutOff < 1)) && (!it.only || it.only === mode); });
    var h = out.map(function (k) {
      var K = KIND[k] || { name: k };
      return '<span class="pa-akey"><svg viewBox="-10 -10 20 20" aria-hidden="true"><g class="pa-pt k-' + k + '">' + keyGlyph(k) + '</g></svg>' + K.name + '</span>';
    }).join('');
    if (blocked) h += '<span class="pa-akey"><svg viewBox="-12 -12 24 24" aria-hidden="true"><g class="pa-block"><circle r="10"/><path d="M-5,-5 L5,5 M5,-5 L-5,5"/></g></svg>Blocked</span>';
    return h;
  }
  function keyGlyph(k) {
    var K = KIND[k] || {};
    if (K.shape === 'drop') return '<path d="M0,-6 C3,-2 4.6,0.6 4.6,2.4 A4.6,4.6 0 0 1 -4.6,2.4 C-4.6,0.6 -3,-2 0,-6 Z"/>';
    if (K.shape === 'sq') return '<rect x="-4" y="-4" width="8" height="8" rx="2" transform="rotate(45)"/>';
    if (K.shape === 'caps') return '<ellipse rx="8" ry="4.5"/>';
    if (K.shape === 'bact') return '<rect x="-8" y="-3.5" width="16" height="7" rx="3.5"/>';
    if (K.label) return '<circle r="8.5"/><text y="3" text-anchor="middle">' + K.label + '</text>';
    return '<circle r="' + Math.max(3.4, (K.r || 4)) + '"/>';
  }

  function bar() {
    var b = state.bar; if (!b) return;
    if (!state.spec) { b.hidden = true; b.innerHTML = ''; return; }
    b.hidden = false;
    b.innerHTML = '<div class="pa-anim-top"><b class="pa-anim-h">Watch it work</b>' +
      '<div class="pa-seg" role="group" aria-label="Animation state"><button type="button" data-am="off" aria-pressed="' + (state.mode === 'off') + '">Without drug</button><button type="button" data-am="on" aria-pressed="' + (state.mode === 'on') + '">With drug</button></div>' +
      '<button type="button" class="pa-btn pa-anim-play" aria-pressed="' + (!state.paused) + '">' + (state.paused ? '▶ Play' : '❚❚ Pause') + '</button></div>' +
      '<p class="pa-anim-cap" aria-live="polite">' + (state.mode === 'on' ? state.spec.on : state.spec.off) + '</p><div class="pa-anim-key">' + legend() + '</div>';
    Array.prototype.forEach.call(b.querySelectorAll('[data-am]'), function (x) {
      x.addEventListener('click', function () { state.mode = x.getAttribute('data-am'); draw(); bar(); });
    });
    b.querySelector('.pa-anim-play').addEventListener('click', function () { state.paused = !state.paused; draw(); bar(); });
  }

  function apply(svg, cid, barEl) {
    var scene = svg && svg.getAttribute('data-scene');
    var byScene = A[cid] || null, spec = byScene && scene ? byScene[scene] : null;
    if (!started) { started = true; state.paused = !globalOn(); }
    if (cid !== state.cid) state.mode = 'on';
    state.svg = svg; state.cid = cid; state.spec = spec || null; state.bar = barEl || state.bar;
    draw(); bar();
  }
  /* ------------------------------------------------------------------ explorer / IBD map: normal physiology in motion */
  var TRUNK = {
    items: [
      { f: 'M300,22 C302,90 306,160 316,222', k: 'food', n: 2, dur: 3.2 },
      { f: 'M298,374 C282,372 266,372 256,380 C246,392 246,430 248,452 C252,474 280,480 312,478 C334,476 346,466 352,446 C390,452 446,466 440,490 C434,514 320,494 298,514 C276,536 450,528 450,556 C450,584 330,566 320,590 C312,616 430,612 420,636 C410,660 290,646 262,630 C240,618 220,636 204,646', k: 'food', n: 6, dur: 16 },
      { f: 'M184,640 C176,560 168,460 164,370 C163,352 170,344 180,344 C230,400 300,430 340,428 C400,426 450,400 482,340 C496,336 504,346 504,362 C504,450 500,540 496,600 C494,650 450,676 410,664 C380,656 360,668 356,690 C354,712 354,730 356,748', k: 'chyme', n: 5, dur: 22 },
      { f: 'M310,520 C306,480 302,450 300,420 C288,380 270,330 250,290 C246,282 240,276 232,272', k: 'vblood', n: 4, dur: 4.2 },
      { f: 'M452,396 C400,410 340,416 300,420 C288,380 270,330 250,290 C246,282 240,276 232,272', k: 'vblood', n: 4, dur: 4.6 },
      { f: 'M338,392 C320,360 300,330 286,300 C276,280 262,272 252,268', k: 'blood', n: 3, dur: 2.2 },
      { f: 'M218,286 C226,300 234,320 238,350 L242,384 C246,400 250,412 256,424', k: 'bile', n: 3, dur: 3 },
      { f: 'M458,390 C420,402 370,412 330,422 C300,430 278,428 258,428', k: 'enz', n: 4, dur: 4 }],
    off: 'Food moves from the esophagus through the stomach and small bowel into the colon. Portal blood carries absorbed nutrients to the liver, the hepatic artery brings oxygen, and bile and pancreatic juice drain into the duodenum.' };
  var IBDMAP = {
    items: [
      { f: 'M10,60 L1190,60', k: 'bact', n: 7, dur: 18 },
      { f: 'M460,160 C420,190 380,210 350,236', k: 'bact', n: 2, dur: 2.6 },
      { f: 'M412,258 C520,220 600,220 660,226', k: 'cyto', n: 3, dur: 2.4 },
      { f: 'M412,352 C520,380 600,380 660,372', k: 'cyto', n: 3, dur: 2.4 },
      { f: 'M690,212 C680,180 640,160 560,140', k: 'cyto', n: 3, dur: 2.2 },
      { f: 'M924,140 L924,262 C860,300 820,310 780,320', k: 'lymph', n: 3, dur: 5 },
      { f: 'M1075,238 C1080,300 1040,360 1020,420 C1004,470 990,500 980,530', k: 'lymph', n: 2, dur: 5 },
      { pulse: [220, 248, 30], dur: 2 }],
    off: 'Bacteria and food antigens cross a damaged barrier; dendritic cells release IL-12 and IL-23 that drive Th1 and Th17 cells, macrophages release TNF, and α4β7 T cells home from the venule into the gut wall.' };
  var AMBCAP = {
    gland: 'Acid secretion at rest: histamine, gastrin and acetylcholine drive the proton pump, H⁺ leaves the parietal cell and acid fills the lumen.',
    wall: 'Normal gut-wall activity: chyme moves along the lumen, myenteric nerves fire and contraction waves sweep the muscle, while water and ions cross the epithelium.',
    emesis: 'The vomiting reflex: gut 5-HT and vagal afferents, the chemoreceptor trigger zone, the vestibular system and higher centres all signal the vomiting centre.'
  };
  function ambientSpec(scene) {
    if (scene === 'trunk') return TRUNK;
    if (scene === 'ibd') return IBDMAP;
    var items = [], seen = {};
    Object.keys(A).forEach(function (cid) {
      var sp = A[cid][scene]; if (!sp || !sp.items) return;
      sp.items.forEach(function (it) {
        if (it.only === 'on') return;
        var key = it.f ? it.f + '|' + it.k : it.wave ? 'w' + it.wave.join(',') : it.pulse ? 'p' + it.pulse.join(',') : null;
        if (!key || seen[key] || it.note) return; seen[key] = 1;
        var c = {}; for (var k in it) c[k] = it[k];
        if (c.f) { delete c.cut; if (c.cutOff != null && c.cutOff >= 1) delete c.cutOff; }
        items.push(c);
      });
    });
    return items.length ? { items: items, off: AMBCAP[scene] || 'Normal physiology in motion.' } : null;
  }
  /* one ambient layer per bar element (the explorer and the IBD map can both run) */
  function ambient(svg, scene, barEl) {
    if (!svg) return;
    var spec = ambientSpec(scene), inst = barEl ? (barEl.__amb = barEl.__amb || { paused: !globalOn() }) : { paused: !globalOn() };
    inst.svg = svg; inst.spec = spec; inst.bar = barEl;
    ambDraw(inst); ambBar(inst);
    if (barEl && !barEl.__ambWired) {
      barEl.__ambWired = 1;
      document.addEventListener('gi-anim', function (e) { inst.paused = !e.detail.on; ambDraw(inst); ambBar(inst); });
    }
  }
  function ambDraw(inst) {
    var svg = inst.svg; if (!svg) return;
    var old = svg.querySelector('.pa-anim'); if (old) old.parentNode.removeChild(old);
    if (!inst.spec) return;
    render(svg, inst.spec, 'off');
    if (inst.paused) svg.removeAttribute('data-anim-local'); else svg.setAttribute('data-anim-local', 'play');
    svg.toggleAttribute('data-anim-paused', inst.paused);
    try { if (inst.paused) svg.pauseAnimations(); else svg.unpauseAnimations(); } catch (e) {}
  }
  function ambBar(inst) {
    var b = inst.bar; if (!b) return;
    if (!inst.spec) { b.hidden = true; b.innerHTML = ''; return; }
    b.hidden = false;
    b.innerHTML = '<div class="pa-anim-top"><b class="pa-anim-h">Physiology in motion</b>' +
      '<button type="button" class="pa-btn pa-anim-play" aria-pressed="' + (!inst.paused) + '">' + (inst.paused ? '▶ Play' : '❚❚ Pause') + '</button></div>' +
      '<p class="pa-anim-cap">' + inst.spec.off + '</p><div class="pa-anim-key">' + legendFor(inst.spec, 'off') + '</div>';
    b.querySelector('.pa-anim-play').addEventListener('click', function () { inst.paused = !inst.paused; ambDraw(inst); ambBar(inst); });
  }

  window.PharmAnim = { ambient: ambient, apply: apply, specs: A, has: function (cid, scene) { return !!(A[cid] && A[cid][scene]); } };
})();
