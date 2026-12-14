/* edutchad.td – prototype (données fictives, connexion simulée) */
const CATS=['Maternelle','Primaire','Collège','Lycée général','Lycée technique industriel','Lycée technique commercial'];
const EXP={'Maternelle':3,'Primaire':4,'Collège':3,'Lycée général':2,'Lycée technique industriel':1,'Lycée technique commercial':1};
const ROLES={E:'Responsable d’établissement',P:'Planificateur provincial',I:'Inspecteur',D:'Délégué provincial',A:'Académie du Sud-Est'};
const NAV={E:[['dash','Tableau de bord'],['new','Nouveau rapport en ligne'],['dep','Déposer un PDF'],['corr','Corrections demandées']],P:[['recep','Réception et validation'],['compil','Compilation']],I:[['dash','Mes établissements'],['insp','Nouvelle inspection']],D:[['ident','Gestion des identités'],['trans','Approbation et transmission'],['prog','Progression']],A:[['dash','Réceptions']]};
const START={E:'dash',P:'recep',I:'dash',D:'ident',A:'dash'};
const USERS={E:['Responsable','Responsable d’établissement','directeur@exemple.td'],P:['Jean P.','Planificateur','planif@exemple.td'],I:['Moussa I.','Inspecteur','inspecteur@exemple.td'],D:['Délégué','Délégué provincial','delegue@exemple.td'],A:['Académie','Académie du Sud-Est','academie@exemple.td']};
const ETABS=['Maternelle Fictive de Sarh','École Fictive de Kyabé','École Fictive de Danamadji','École Fictive de Moïssala','Collège Fictif de Sarh','Collège Fictif de Kyabé','Collège et Lycée Fictif de Sarh','Lycée Fictif de Sarh','Lycée Fictif de Kyabé','LTI Fictif de Sarh','LTC Fictif de Sarh'];
const DEST=['Académie du Sud-Est','Gouvernorat','Ministère de l’Éducation nationale (N’Djamena)'];
const KEYS=['eff','f','g','adm','red','ab','ei','ev','sal','bon','dur','moy','sec','lat'];
const mk=(n,etab,cat,st,eff,f,adm,red,ab,obs='')=>{const sal=Math.max(1,Math.round(eff/45));return{id:n,ref:'RPT-2026-MCH-'+String(n).padStart(6,'0'),etab,cat,st,eff,f,g:eff-f,adm,red,ab,ei:Math.max(1,Math.round(eff/40)),ev:1,sal,bon:Math.round(sal*.6),dur:Math.round(sal*.7),moy:Math.round(sal*.3),sec:Math.round(sal*.2),lat:Math.max(1,Math.round(eff/60)),eau:'Oui',elec:'Oui',obs,hist:['Soumis le 12/12/2026']}};
const S={space:null,user:null,view:'dash',tab:'in',role:'',etab:'',cat:null,sel:null,edit:null,msg:'',dl:false,n:124,tmr:0,annual:null,clear:{},audit:[],insps:[],bts:[],
reports:[mk(119,'Maternelle Fictive de Sarh','Maternelle','Validé',120,60,90,5,2),mk(120,'École Fictive de Danamadji','Primaire','À corriger',300,150,200,30,12,'Merci de vérifier le nombre de salles utilisables.'),mk(121,'Lycée Fictif de Sarh','Lycée général','Reçu',350,170,260,20,9),mk(122,'École Fictive de Kyabé','Primaire','En vérification',280,140,210,25,7),mk(116,'École Fictive de Moïssala','Primaire','Validé',260,130,190,22,8),mk(117,'LTC Fictif de Sarh','Lycée technique commercial','Reçu',150,70,110,8,4),mk(118,'LTI Fictif de Sarh','Lycée technique industriel','Validé',90,20,70,4,2),mk(115,'Collège Fictif de Kyabé','Collège','Reçu',330,160,230,40,14),mk(112,'Collège et Lycée Fictif de Sarh','Lycée général','À corriger',200,100,150,20,9,'Les taux d’abandon semblent incohérents, merci de corriger.'),mk(113,'Collège et Lycée Fictif de Sarh','Collège','Validé',390,190,280,45,15)],
reqs:[{id:1,nom:'A. FICTIF',fn:'Responsable d’établissement',etab:'Collège Fictif Sarh',mat:'20114821',reg:'Conforme',st:'En attente'},{id:2,nom:'D. DEMO',fn:'Responsable d’établissement',etab:'Lycée Fictif Sarh',mat:'20110958',reg:'À vérifier',st:'En attente'},{id:3,nom:'C. TEST',fn:'Planificateur provincial',etab:'Délégation',mat:'20117733',reg:'Conforme',st:'En attente'}]};
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const COL={'Brouillon':'var(--mut)','En vérification':'var(--warn)','Reçu':'var(--act)','À corriger':'var(--err)','Validé':'var(--ok)','Approuvé':'var(--ok)','En attente':'var(--warn)','En attente du délégué':'var(--warn)','Compilé':'var(--act)','Accusé':'var(--ok)','Retourné':'var(--err)','Transmis':'var(--ok)','Refusé':'var(--err)'};
const bdg=(s,t)=>`<span class="b" style="color:${COL[s]||'var(--mut)'}">${esc(t||s)}</span>`;
const now=()=>new Date().toLocaleString('fr-FR'),today=()=>new Date().toLocaleDateString('fr-FR');
const log=(a,o)=>S.audit.unshift({t:now(),who:S.user?S.user[0]:'—',a,o});
const pct=(a,b)=>b>0?Math.round(a/b*100)+' %':'—';
const note=(t,c)=>`<div class="msg ${c}">${t}</div>`;
const tbl=(h,rows)=>`<div class="tw"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.join('')||`<tr><td colspan="${h.length}" class="mut">Aucun élément.</td></tr>`}</table></div>`;
const cnt=(l,c)=>`<div class="card"><div class="mut">${l}</div><div class="big">${c}</div></div>`;
const isRec=r=>r.st!=='En vérification'&&r.st!=='Brouillon';
function go(v){S.view=v;S.sel=null;S.cat=null;S.edit=null;S.msg='';S.dl=false;render()}
function logout(){S.space=null;S.user=null;S.msg='';S.tab='in';render()}
function idle(){clearTimeout(S.tmr);if(S.user)S.tmr=setTimeout(()=>{logout();alert('Session expirée après 15 minutes d’inactivité.')},900000)}
document.addEventListener('click',idle);
function render(){
  $('app').innerHTML=S.user?'<div class="wm"></div>'+shell():login();
  if($('chk'))calc();
  idle();
}

/* ---------- Connexion / inscription ---------- */
function roleSel(){return `<label for="role">Catégorie *</label><select id="role" onchange="S.role=this.value"><option value="">— Choisissez votre catégorie —</option>${Object.entries(ROLES).map(([k,v])=>`<option value="${k}" ${S.role===k?'selected':''}>${v}</option>`).join('')}</select>`}
function login(){
  const up=S.tab==='up';
  return `<div class="bg"></div><main class="lg"><div class="card lgc"><img class="lg-b" src="logo.png" alt="Armoiries du Tchad"><h1>edutchad.td</h1><p class="mut sub">Plateforme nationale de gestion des rapports scolaires</p>
  <div class="tabs"><button class="${up?'':'on'}" onclick="S.tab='in';S.msg='';render()">Se connecter</button><button class="${up?'on':''}" onclick="S.tab='up';S.msg='';render()">S’inscrire</button></div>${roleSel()}
  ${up?`<div class="row"><div><label>Nom *</label><input id="r_n" autocomplete="family-name"></div><div><label>Prénom *</label><input id="r_p" autocomplete="given-name"></div></div><label>Matricule professionnel *</label><input id="r_m" inputmode="numeric"><label>Adresse e-mail *</label><input id="r_e" type="email"><label>Mot de passe *</label><input id="r_w" type="password" autocomplete="new-password">${S.msg}<p><button style="width:100%" onclick="doReg(this)">S’inscrire</button></p><p class="mut">Votre demande sera examinée et approuvée par le Délégué provincial.</p>`
  :`<label>Adresse e-mail</label><input id="l_e" type="email" autocomplete="username" placeholder="exemple@education.td"><label>Mot de passe</label><input id="l_w" type="password" autocomplete="current-password">${S.msg}<p><button style="width:100%" onclick="doLogin(this)">Se connecter</button></p><p class="mut">Connexion simulée : seule la catégorie est exigée pour le moment.</p>`}
  </div></main>`;
}
function doLogin(b){
  const r=$('role').value;
  if(!r){S.msg=note('Veuillez choisir votre catégorie.','e');return render()}
  S.role=r;b.classList.add('load');b.disabled=true;
  setTimeout(()=>{S.space=r;S.user=USERS[r];S.view=START[r];S.msg='';S.cat=null;S.sel=null;log('Connexion',ROLES[r]);render()},700);
}
function doReg(b){
  const v=i=>$(i).value.trim(),r=$('role').value;
  if(!r||!v('r_n')||!v('r_p')||!v('r_m')||!v('r_e')||!v('r_w')){S.msg=note('Tous les champs sont obligatoires, catégorie comprise.','e');S.role=r;return render()}
  if(!/^\d{6,}$/.test(v('r_m'))||!/\S+@\S+\.\S+/.test(v('r_e'))){S.msg=note('Matricule (6 chiffres minimum) ou e-mail invalide.','e');S.role=r;return render()}
  b.classList.add('load');b.disabled=true;
  setTimeout(()=>{S.reqs.push({id:Date.now(),nom:v('r_p')+' '+v('r_n').toUpperCase(),fn:ROLES[r],etab:'—',mat:v('r_m'),reg:'À vérifier',st:'En attente'});S.tab='in';S.role=r;S.msg=note('✓ Demande envoyée. Vous pourrez vous connecter après approbation du Délégué.','o');render()},700);
}
function shell(){
  const k=S.space,u=S.user;
  return `<header><img class="lg-s" src="logo.png" alt=""><b>edutchad.td</b><small>${ROLES[k]}</small><span class="sp"></span><span>${u[0]} · ${u[1]}</span><button class="sec w" onclick="logout()">Déconnexion</button></header>
  <nav>${NAV[k].map(n=>`<button class="${S.view===n[0]?'on':''}" onclick="go('${n[0]}')">${n[1]}</button>`).join('')}</nav><main>${S.msg}${VIEWS[k][S.view]()}</main>`;
}

/* ---------- PDF (généré sans bibliothèque) ---------- */
function mkPDF(lines){
  const enc=s=>String(s).replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/[\\()]/g,m=>'\\'+m).replace(/[^\x00-\xFF]/g,'?');
  const wrap=(t,n)=>{const o=[];let c='';String(t).split(' ').forEach(w=>{if(c&&(c+' '+w).length>n){o.push(c);c=w}else c=c?c+' '+w:w});o.push(c);return o};
  const pages=[];let cur='',y=800;
  lines.forEach(l=>{const s=l.s||11;wrap(l.t,s>12?62:86).forEach(t=>{if(y<60){pages.push(cur);cur='';y=800}cur+=`BT /F${l.b?2:1} ${s} Tf 50 ${y} Td (${enc(t)}) Tj ET\n`;y-=s+7})});
  pages.push(cur);
  const o=[];
  o[1]='<< /Type /Catalog /Pages 2 0 R >>';
  o[2]=`<< /Type /Pages /Kids [${pages.map((_,i)=>(5+i*2)+' 0 R').join(' ')}] /Count ${pages.length} >>`;
  o[3]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  o[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  pages.forEach((c,i)=>{o[5+i*2]=`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6+i*2} 0 R >>`;o[6+i*2]=`<< /Length ${c.length} >>\nstream\n${c}endstream`});
  let out='%PDF-1.4\n';const off=[];
  for(let i=1;i<o.length;i++){off[i]=out.length;out+=`${i} 0 obj\n${o[i]}\nendobj\n`}
  const x=out.length;
  out+=`xref\n0 ${o.length}\n0000000000 65535 f \n`+off.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${o.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
  return new Blob([Uint8Array.from(out,c=>c.charCodeAt(0))],{type:'application/pdf'});
}
function dlPDF(lines,name){const a=document.createElement('a');a.href=URL.createObjectURL(mkPDF(lines));a.download=name+'.pdf';document.body.appendChild(a);a.click();a.remove()}
function pdfLines(r){
  const L=[{t:'RÉPUBLIQUE DU TCHAD',s:14,b:1},{t:'Unité - Travail - Progrès'},{t:'Ministère de l’Éducation nationale - Délégation provinciale du Moyen-Chari'},{t:''},{t:'RAPPORT DE RENTRÉE SCOLAIRE 2026-2027',s:14,b:1},{t:'Catégorie : '+r.cat+'   Réf. '+(r.ref||'provisoire')},{t:'Établissement : '+r.etab},{t:''}];
  if(r.dep)return L.concat([{t:'Rapport déposé au format PDF : '+r.file},{t:'Contenu préparé hors plateforme.'}]);
  return L.concat([{t:'1. Effectifs et résultats',b:1},{t:`Effectif total : ${r.eff}   Filles : ${r.f}   Garçons : ${r.g}`},{t:`Admis : ${r.adm} (${pct(r.adm,r.eff)})   Redoublants : ${r.red} (${pct(r.red,r.eff)})   Abandons : ${r.ab} (${pct(r.ab,r.eff)})`},{t:''},
  {t:'2. Personnel enseignant',b:1},{t:`Intégrés : ${r.ei}   Vacataires : ${r.ev}   Total : ${r.ei+r.ev}`},{t:''},
  {t:'3. Infrastructures',b:1},{t:`Salles de classe totales : ${r.sal}`},{t:`Bon état : ${r.bon}   En dur : ${r.dur}   Moyennes : ${r.moy}   En secko : ${r.sec}`},{t:`Latrines : ${r.lat}   Eau potable : ${r.eau}   Électricité : ${r.elec}`},{t:''},
  {t:'4. Observations',b:1},{t:r.obs||'-'},{t:''},{t:'Fait à Sarh, le '+today()},{t:'Signature et cachet : ____________________'}]);
}
const pdfDoc=r=>`<div class="pdf">${pdfLines(r).map(l=>`<div style="font-size:${l.s||12}px;font-weight:${l.b?700:400}">${esc(l.t)||'&nbsp;'}</div>`).join('')}</div>`;

/* ---------- Contrôles ---------- */
function check(d,strict){
  const e=[],w=[];
  if(strict&&['eff','f','g','adm','red','ab','ei','ev','sal','lat'].some(k=>isNaN(d[k])))e.push('C6 – Tous les champs obligatoires doivent être renseignés.');
  if(KEYS.some(k=>!isNaN(d[k])&&(d[k]<0||!Number.isInteger(d[k]))))e.push('C2 – Aucune valeur négative ou décimale.');
  if(!isNaN(d.f+d.g+d.eff)&&d.f+d.g!==d.eff)e.push(`C1 – Filles + garçons (${d.f+d.g}) ≠ effectif total (${d.eff}).`);
  [['adm','admis'],['red','redoublants'],['ab','abandons']].forEach(([k,n])=>{if(d[k]>d.eff)e.push(`C3 – Les ${n} (${d[k]}) dépassent l’effectif total : taux supérieur à 100 %.`)});
  ['bon','dur','moy','sec'].forEach(k=>{if(d[k]>d.sal)e.push('C5 – Un type de salles ne peut pas dépasser le total des salles de classe.')});
  if(d.eff===0)w.push('C8 – Effectif nul pour un établissement actif.');
  if(d.sal>0&&d.eff/d.sal>80)w.push('Plus de 80 élèves par salle : vérifiez les effectifs et le nombre de salles.');
  return{e:[...new Set(e)],w};
}
function vals(){const d={};KEYS.forEach(k=>{const e=$('f_'+k);d[k]=e&&e.value!==''?Number(e.value):NaN});return d}
function calc(){
  const d=vals(),c=check(d,false);S.dl=false;
  if($('sub'))$('sub').disabled=true;
  if(!$('chk'))return c;
  $('chk').innerHTML=c.e.map(x=>note(x,'e')).join('')+c.w.map(x=>note(x,'w')).join('')+(!c.e.length&&!isNaN(d.eff)&&d.f+d.g===d.eff?note('✓ Cohérence vérifiée','o'):'');
  const ens=(d.ei||0)+(d.ev||0);
  $('ind').innerHTML=[['% d’admis',pct(d.adm,d.eff)],['% de redoublants',pct(d.red,d.eff)],['% d’abandons',pct(d.ab,d.eff)],['Total enseignants',ens],['Élèves par enseignant',ens?Math.round(d.eff/ens):'—'],['Élèves par salle',d.sal?Math.round(d.eff/d.sal):'—']].map(x=>cnt(x[0],x[1])).join('');
  return c;
}
function arrive(r){setTimeout(()=>{if(r.st==='En vérification'){r.st='Reçu';r.hist.push('Reçu par la planification '+now());if(S.user&&((S.space==='P'&&!S.sel)||(S.space==='E'&&['dash','corr'].includes(S.view))||S.space==='D'))render()}},6000)}

/* ---------- Établissement ---------- */
function setEtab(v){if(!v)return;if(ETABS.includes(v)){S.etab=v;S.msg=''}else S.msg=note('Établissement introuvable dans le registre. Choisissez un nom dans la liste.','e');render()}
function goE(v){if(!S.etab){S.msg=note('Choisissez d’abord votre établissement.','w');return render()}go(v)}
function eDash(){
  const A=(v,t,d)=>`<div class="card act" role="button" tabindex="0" onclick="goE('${v}')"><h2>${t}</h2><p class="mut">${d}</p></div>`;
  return `<h1>Tableau de bord</h1><div class="card"><label for="etsel">Votre établissement *</label><input id="etsel" list="etl" placeholder="Tapez pour rechercher, puis choisissez dans la liste" value="${esc(S.etab)}" onchange="setEtab(this.value)"><datalist id="etl">${ETABS.map(e=>`<option value="${esc(e)}">`).join('')}</datalist>${S.etab?note('Établissement sélectionné : <b>'+esc(S.etab)+'</b>','o'):''}</div>
  <div class="grid" style="margin-top:14px">${A('new','Nouveau rapport en ligne','Remplir le formulaire et générer le PDF')}${A('dep','Déposer un PDF','Déposer un rapport déjà préparé')}${A('corr','Corrections demandées','Rapports renvoyés par les planificateurs')}</div>`;
}
function eCorr(){
  const m=S.reports.filter(r=>r.etab===S.etab&&r.st==='À corriger');
  return `<h1>Corrections demandées</h1><p class="mut">${esc(S.etab)}</p>${tbl(['Référence','Catégorie','Observation du planificateur',''],m.map(r=>`<tr><td>${r.ref}</td><td>${r.cat}</td><td>${esc(r.obs||'—')}</td><td><button onclick="S.view='new';S.edit=${r.id};S.msg='';render()">Corriger</button></td></tr>`))}`;
}
const num=(id,l,v)=>`<div><label for="f_${id}">${l} *</label><input id="f_${id}" type="number" min="0" step="1" inputmode="numeric" value="${v??''}" oninput="calc()"></div>`;
function eNew(){
  if(!S.etab){S.view='dash';S.msg=note('Choisissez d’abord votre établissement.','w');return eDash()}
  const r=S.edit?S.reports.find(x=>x.id===S.edit):null,v=k=>r?r[k]:'';
  const yn=(id,val)=>`<div><label for="f_${id}">${id==='eau'?'Eau potable':'Électricité'}</label><select id="f_${id}"><option ${val==='Oui'?'selected':''}>Oui</option><option ${val==='Non'?'selected':''}>Non</option></select></div>`;
  return `<h1>${r?'Corriger le rapport '+r.ref:'Nouveau rapport de rentrée 2026-2027'}</h1><div class="card"><p class="mut">Établissement : <b>${esc(S.etab)}</b></p>
  <label for="f_cat">Catégorie *</label><select id="f_cat" ${r?'disabled':''}>${CATS.map(c=>`<option ${r&&r.cat===c?'selected':''}>${c}</option>`).join('')}</select>
  <h2 style="margin-top:14px">1. Effectifs et résultats</h2><div class="row">${num('eff','Effectif total',v('eff'))}${num('f','Filles',v('f'))}${num('g','Garçons',v('g'))}</div><div class="row">${num('adm','Admis',v('adm'))}${num('red','Redoublants',v('red'))}${num('ab','Abandons',v('ab'))}</div>
  <h2 style="margin-top:14px">2. Personnel enseignant</h2><div class="row">${num('ei','Enseignants intégrés',v('ei'))}${num('ev','Enseignants vacataires',v('ev'))}</div>
  <h2 style="margin-top:14px">3. Infrastructures</h2><div class="row">${num('sal','Salles de classe totales',v('sal'))}${num('bon','Salles en bon état',v('bon'))}${num('dur','Salles en dur',v('dur'))}${num('moy','Salles moyennes',v('moy'))}${num('sec','Salles en secko',v('sec'))}</div><div class="row">${num('lat','Latrines',v('lat'))}${yn('eau',r?r.eau:'Oui')}${yn('elec',r?r.elec:'Oui')}</div>
  <h2 style="margin-top:14px">4. Observations générales</h2><textarea id="f_obs" rows="3" maxlength="1000">${esc(r?r.obs:'')}</textarea>
  <div id="chk"></div><div id="ind" class="grid"></div>
  <p class="sp1"><button class="sec" onclick="dlA()">1. Télécharger le PDF</button><button id="sub" disabled onclick="submitA()">2. Soumettre le rapport</button></p><p class="mut">Le rapport ne peut être soumis qu’après le téléchargement du PDF.</p><div id="prev"></div></div>`;
}
function readA(){const d=vals();d.eau=$('f_eau').value;d.elec=$('f_elec').value;d.cat=$('f_cat').value;d.obs=$('f_obs').value;d.etab=S.etab;return d}
function dlA(){
  const d=readA(),ck=check(d,true);
  if(ck.e.length){$('chk').innerHTML=ck.e.map(x=>note(x,'e')).join('');return}
  const old=S.edit?S.reports.find(x=>x.id===S.edit):null,ref=old?old.ref:'provisoire';
  $('prev').innerHTML=pdfDoc({...d,ref});
  dlPDF(pdfLines({...d,ref}),'rapport-'+d.cat.toLowerCase().replace(/[^a-z]+/g,'-'));
  S.dl=true;$('sub').disabled=false;
  $('chk').innerHTML=note('✓ PDF téléchargé. Vous pouvez maintenant soumettre le rapport.','o');
}
function submitA(){
  if(!S.dl)return;
  const d=readA(),ck=check(d,true);
  if(ck.e.length){$('chk').innerHTML=ck.e.map(x=>note(x,'e')).join('');return}
  const dup=S.reports.find(r=>r.etab===S.etab&&r.cat===d.cat&&r.id!==S.edit&&r.st!=='À corriger');
  if(dup){$('chk').innerHTML=note('RG-03 – Une version active existe déjà pour cette catégorie ('+dup.ref+').','e');return}
  $('sub').disabled=true;let r;
  if(S.edit){r=S.reports.find(x=>x.id===S.edit);Object.assign(r,d,{st:'En vérification'});r.hist.push('Version corrigée '+now())}
  else{r={id:S.n,ref:'RPT-2026-MCH-'+String(S.n).padStart(6,'0'),st:'En vérification',hist:['Soumis '+now()],...d};S.n++;S.reports.unshift(r)}
  log('Soumission',r.ref);arrive(r);S.view='dash';S.edit=null;S.msg=note('✓ Rapport soumis. Réf. '+r.ref+'. Statut : En vérification, jusqu’à sa réception par la planification.','o');render();
}
function eDep(){
  if(!S.etab){S.view='dash';S.msg=note('Choisissez d’abord votre établissement.','w');return eDash()}
  return `<h1>Déposer un PDF</h1><div class="card"><p class="mut">Établissement : <b>${esc(S.etab)}</b></p><label for="d_cat">Catégorie *</label><select id="d_cat">${CATS.map(c=>`<option>${c}</option>`).join('')}</select>
  <label for="d_file">Fichier PDF * (10 Mo maximum)</label><input id="d_file" type="file" accept="application/pdf"><div id="chk"></div><p><button id="sub" onclick="submitB()">Déposer et soumettre</button></p></div>`;
}
function submitB(){
  const f=$('d_file').files[0],err=[];
  const fin=()=>{
    if(err.length){$('chk').innerHTML=err.map(x=>note(x,'e')).join('');return}
    const cat=$('d_cat').value;
    if(S.reports.find(r=>r.etab===S.etab&&r.cat===cat&&r.st!=='À corriger')){$('chk').innerHTML=note('RG-03 – Une version active existe déjà pour cette catégorie.','e');return}
    $('sub').disabled=true;
    const r={id:S.n,ref:'RPT-2026-MCH-'+String(S.n).padStart(6,'0'),st:'En vérification',etab:S.etab,cat,dep:true,file:f.name,obs:'',hist:['PDF déposé '+now()]};S.n++;S.reports.unshift(r);log('Dépôt PDF',r.ref);arrive(r);
    S.view='dash';S.msg=note('✓ PDF contrôlé et soumis. Réf. '+r.ref,'o');render();
  };
  if(!f){err.push('Veuillez choisir un fichier PDF.');return fin()}
  if(f.size>10*1048576)err.push('Fichier trop volumineux (10 Mo maximum).');
  const fr=new FileReader();
  fr.onload=()=>{if(String.fromCharCode(...new Uint8Array(fr.result))!=='%PDF')err.push('Format réel non conforme : ce fichier n’est pas un PDF.');fin()};
  fr.readAsArrayBuffer(f.slice(0,4));
}

/* ---------- Planificateur ---------- */
const stat=c=>{const a=S.reports.filter(r=>r.cat===c);return{rec:a.filter(isRec).length,val:a.filter(r=>r.st==='Validé').length,t:EXP[c]}};
function pRecep(){
  if(S.sel)return pVerif(S.reports.find(r=>r.id===S.sel));
  if(S.cat){
    const c=S.cat;
    return `<h1>${c}</h1><button class="sec" onclick="S.cat=null;render()">← Retour aux catégories</button>${tbl(['Référence','Établissement','Catégorie','Statut',''],S.reports.filter(r=>r.cat===c).map(r=>`<tr><td>${r.ref}</td><td>${esc(r.etab)}</td><td>${r.cat}</td><td>${bdg(r.st)}</td><td>${r.st==='En vérification'?'<span class="mut">En attente de réception</span>':`<button class="sec" onclick="S.sel=${r.id};render()">Ouvrir</button>`}</td></tr>`))}`;
  }
  return `<h1>Réception et validation</h1><p class="mut">Campagne Rentrée 2026-2027 · cliquez sur une catégorie pour voir ses rapports.</p><div class="grid">${CATS.map((c,i)=>{const s=stat(c);return `<div class="card act" role="button" tabindex="0" onclick="S.cat=CATS[${i}];render()" style="text-align:left"><b>${c}</b><div class="mut">Attendus ${s.t} · Reçus ${s.rec} · Validés ${s.val} · Manquants ${Math.max(0,s.t-s.rec)}</div><div class="bar"><i style="width:${Math.min(100,s.rec/s.t*100)}%"></i></div><div class="mut">Taux de transmission ${pct(s.rec,s.t)}</div></div>`}).join('')}</div>`;
}
function pVerif(r){
  const fin=r.st==='Validé',c=r.dep?{e:[]}:check(r,false);
  return `<h1>Vérification – ${r.ref}</h1><button class="sec" onclick="S.sel=null;render()">← Retour à la liste</button>${pdfDoc(r)}
  <div class="card" style="margin-top:12px"><h2>Contrôles</h2>${r.dep?note('PDF déposé : contrôle manuel du contenu.','w'):c.e.length?c.e.map(x=>note('✗ '+x,'e')).join(''):note('✓ Cohérence des données et des taux','o')}
  <label for="ob">Observation (visible par l’établissement)</label><textarea id="ob" rows="2"></textarea>
  <p class="sp1"><button class="no" ${fin?'disabled':''} onclick="corr(${r.id})">Demander une correction</button><button class="ok" ${fin||c.e.length?'disabled':''} onclick="valid(${r.id})">Valider le rapport</button></p>
  <h2>Historique</h2><ul>${r.hist.map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div>`;
}
function corr(id){const o=$('ob').value.trim();if(!o){S.msg=note('Des observations précises sont obligatoires pour demander une correction.','e');return render()}
  const r=S.reports.find(x=>x.id===id);r.st='À corriger';r.obs=o;r.hist.push('Correction demandée '+now());log('Correction demandée',r.ref);S.sel=null;S.msg=note('Correction demandée : l’établissement est alerté.','o');render()}
function valid(id){const r=S.reports.find(x=>x.id===id);r.st='Validé';r.hist.push('Validé '+now());log('Validation',r.ref);S.sel=null;S.msg=note('Rapport validé et verrouillé.','o');render()}
function annualLines(){
  const L=[{t:'RÉPUBLIQUE DU TCHAD',s:14,b:1},{t:'Délégation provinciale du Moyen-Chari'},{t:''},{t:'RAPPORT ANNUEL PROVINCIAL - ANNÉE ACADÉMIQUE 2026-2027',s:14,b:1},{t:'Établi par le planificateur : '+S.annual.by+' ('+S.annual.mail+') le '+S.annual.date},{t:''}];
  CATS.forEach(c=>{const v=S.reports.filter(r=>r.cat===c&&r.st==='Validé'),s=k=>v.reduce((t,r)=>t+(r[k]||0),0);
    L.push({t:c+' : '+v.length+' rapport(s) validé(s)',b:1},{t:`Effectif ${s('eff')} (filles ${s('f')}, garçons ${s('g')}) - Admis ${pct(s('adm'),s('eff'))} - Redoublants ${pct(s('red'),s('eff'))} - Abandons ${pct(s('ab'),s('eff'))}`},{t:`Enseignants ${s('ei')+s('ev')} - Salles de classe ${s('sal')}`},{t:''})});
  return L;
}
function pCompil(){
  const A=S.annual,nv=S.reports.filter(r=>r.st==='Validé').length;
  return `<h1>Compilation du rapport annuel 2026-2027</h1><p class="mut">Toutes les catégories sont compilées ensemble en un seul rapport. Seuls les rapports validés sont retenus.</p>
  ${tbl(['Catégorie','Validés','Manquants ou à corriger'],CATS.map(c=>{const s=stat(c);return `<tr><td>${c}</td><td>${s.val}</td><td>${s.t-s.val}</td></tr>`}))}
  ${A?`<div class="card" style="margin-top:12px"><h2>Rapport annuel ${bdg(A.st)}</h2><p class="mut">${A.n} rapport(s) validé(s) compilés le ${A.date}</p><p class="sp1"><button class="sec" onclick="dlPDF(annualLines(),'rapport-annuel-2026-2027')">Télécharger le PDF</button>${A.st==='Compilé'?'<button onclick="sendAnnual()">Soumettre au délégué</button>':''}</p></div>`
  :`<p><button ${nv?'':'disabled'} onclick="compile()">Compiler le rapport annuel</button></p>`}`;
}
function compile(){S.annual={n:S.reports.filter(r=>r.st==='Validé').length,st:'Compilé',by:'Jean P.',mail:'planif@exemple.td',date:today()};log('Compilation','Rapport annuel');S.msg=note('Rapport annuel compilé.','o');render()}
function sendAnnual(){S.annual.st='En attente du délégué';log('Soumission au délégué','Rapport annuel');S.msg=note('Rapport annuel soumis au délégué provincial.','o');render()}

/* ---------- Inspecteur ---------- */
function iDash(){
  const L=[['Collège Fictif de Sarh',4],['Collège Fictif de Kyabé',10],['Lycée Fictif de Sarh',3],['Collège Fictif de Moïssala',7],['Collège Fictif de Danamadji',11]];
  return `<h1>Mes établissements</h1>${tbl(['Établissement','Abandons','Priorité'],L.map(l=>`<tr><td>${l[0]}</td><td>${l[1]} %</td><td>${l[1]>8?bdg('À corriger','Haute'):l[1]>5?bdg('En vérification','Moyenne'):bdg('Validé','Faible')}</td></tr>`))}
  <p class="mut">Lecture seule : l’inspecteur ne modifie jamais les données des rapports des établissements.</p>
  <h2>Rapports d’inspection (${S.insps.length})</h2>${tbl(['Référence','Établissement','Visite','Prochain suivi'],S.insps.map(i=>`<tr><td>${i.ref}</td><td>${esc(i.etab)}</td><td>${i.d}</td><td>${i.nx||'—'}</td></tr>`))}`;
}
function iInsp(){
  return `<h1>Nouvelle inspection</h1><div class="card"><label>Établissement *</label><select id="i1"><option>Collège Fictif de Kyabé</option><option>Collège Fictif de Danamadji</option><option>Collège Fictif de Moïssala</option></select>
  <div class="row"><div><label>Date de visite *</label><input id="i2" type="date"></div><div><label>Prochain suivi</label><input id="i3" type="date"></div></div>
  <label>Constats *</label><textarea id="i4" rows="3"></textarea><label>Observations pédagogiques</label><textarea id="i5" rows="2"></textarea>
  <label>Recommandation</label><input id="i6"><div class="row"><div><label>Responsable</label><input id="i7"></div><div><label>Priorité</label><select id="i8"><option>Haute</option><option>Moyenne</option><option>Faible</option></select></div></div>
  <p><button onclick="addI()">Enregistrer le rapport</button></p></div>`;
}
function addI(){if(!$('i2').value||!$('i4').value.trim()){S.msg=note('Date de visite et constats obligatoires.','e');return render()}
  const r={ref:'INS-2026-MCH-'+String(S.insps.length+32).padStart(4,'0'),etab:$('i1').value,d:$('i2').value,nx:$('i3').value};S.insps.push(r);log('Rapport d’inspection',r.ref);S.view='dash';S.msg=note('Rapport '+r.ref+' enregistré.','o');render()}

/* ---------- Délégué ---------- */
function dIdent(){
  return `<h1>Gestion des identités</h1>${tbl(['Nom','Fonction','Établissement','Matricule','Registre','Statut',''],S.reqs.map(r=>`<tr><td>${esc(r.nom)}</td><td>${esc(r.fn)}</td><td>${esc(r.etab)}</td><td>${S.clear[r.id]?esc(r.mat):'••••'+esc(r.mat.slice(-4))} <button class="sec" style="min-height:32px;padding:2px 8px" onclick="showMat(${r.id})">${S.clear[r.id]?'Masquer':'Afficher'}</button></td><td>${bdg(r.reg==='Conforme'?'Validé':'En attente',r.reg)}</td><td>${bdg(r.st)}</td><td>${r.st==='En attente'?`<button class="ok" onclick="idn(${r.id},'Approuvé')">Approuver</button> <button class="no" onclick="idn(${r.id},'Refusé')">Refuser</button>`:''}</td></tr>`))}
  <p class="mut">Seul le Délégué provincial valide les identités et active les comptes.</p>`;
}
function showMat(id){S.clear[id]=!S.clear[id];if(S.clear[id])log('Matricule lu en clair','Demande '+id);render()}
function idn(id,st){const r=S.reqs.find(x=>x.id===id);r.st=st;log('Compte '+st.toLowerCase(),r.nom);render()}
function dTrans(){
  const A=S.annual,sent=A&&A.st!=='Compilé';
  let h='<h1>Approbation et transmission</h1>';
  if(!sent)h+=note('Aucun rapport annuel reçu pour le moment. Le planificateur doit d’abord le compiler et le soumettre.','w');
  else{
    h+=`<div class="card"><h2>Rapport annuel 2026-2027 ${bdg(A.st)}</h2><p class="mut">Reçu de : ${esc(A.by)} (${esc(A.mail)}) · ${A.date}</p>`;
    if(A.st==='En attente du délégué')h+=`<button class="ok" onclick="S.annual.st='Approuvé';log('Rapport approuvé','Rapport annuel');render()">Approuver le rapport</button>`;
    if(A.st==='Approuvé')h+=`<h2>Transmettre à :</h2>${DEST.map((d,i)=>`<label style="font-weight:400"><input type="checkbox" id="dst${i}" style="width:auto;min-height:0"> ${d}</label>`).join('')}<p><button onclick="transmit()">Valider et transmettre</button></p>`;
    h+='</div>';
  }
  return h+`<h2 style="margin-top:16px">Bordereaux émis</h2>${tbl(['N°','Date','Destinataire','Statut'],S.bts.map(b=>`<tr><td>${b.ref}</td><td>${b.d}</td><td>${esc(b.dest)}</td><td>${bdg(b.st)}</td></tr>`))}`;
}
function transmit(){
  const sel=DEST.filter((d,i)=>$('dst'+i).checked);
  if(!sel.length){S.msg=note('Cochez au moins un destinataire.','e');return render()}
  sel.forEach(d=>S.bts.unshift({ref:'BT-2026-MCH-'+String(S.bts.length+8).padStart(4,'0'),d:today(),dest:d,st:'Transmis'}));
  S.annual.st='Transmis';log('Transmission',sel.join(', '));S.msg=note('Rapport transmis à : '+sel.join(', ')+'.','o');render();
}
function dProg(){
  const rec=S.reports.filter(isRec).length,val=S.reports.filter(r=>r.st==='Validé').length;
  return `<h1>Progression – Délégation provinciale</h1><p class="mut">Lecture seule : les rapports ne sont pas consultables par le délégué.</p><div class="grid">${cnt('Rapports reçus',rec)}${cnt('Rapports validés',val)}</div>
  <h2 style="margin-top:16px">Par catégorie</h2>${tbl(['Catégorie','Reçus','Validés'],CATS.map(c=>{const s=stat(c);return `<tr><td>${c}</td><td>${s.rec}</td><td>${s.val}</td></tr>`}))}`;
}

/* ---------- Académie ---------- */
function aDash(){
  const L=S.bts.map((b,i)=>[b,i]).filter(x=>x[0].dest===DEST[0]);
  return `<h1>Réceptions – Académie du Sud-Est</h1>${tbl(['N° transmission','Date','Contenu','Statut','Action'],L.map(([b,i])=>`<tr><td>${b.ref}</td><td>${b.d}</td><td>Rapport annuel 2026-2027</td><td>${bdg(b.st==='Transmis'?'Reçu':b.st)}</td><td>${b.st==='Transmis'?`<button class="ok" onclick="acc(${i})">Accuser réception</button><br><input id="m${i}" placeholder="Motif du retour"><button class="no" onclick="ret(${i})">Retourner</button>`:esc(b.ar||b.motif||'')}</td></tr>`))}`;
}
function acc(i){const b=S.bts[i];b.st='Accusé';b.ar='AR-2026-'+b.ref.slice(3);log('Accusé de réception',b.ar);render()}
function ret(i){const m=$('m'+i).value.trim();if(!m){S.msg=note('Un motif est obligatoire pour un retour.','e');return render()}S.bts[i].st='Retourné';S.bts[i].motif=m;log('Retour motivé',S.bts[i].ref);render()}

const VIEWS={E:{dash:eDash,new:eNew,dep:eDep,corr:eCorr},P:{recep:pRecep,compil:pCompil},I:{dash:iDash,insp:iInsp},D:{ident:dIdent,trans:dTrans,prog:dProg},A:{dash:aDash}};
render();
