'use strict';
const ERAS={antike_ma:'Antike & Mittelalter',neuzeit:'Frühe Neuzeit','19jh':'19. Jahrhundert',moderne:'Klassische Moderne',nachkrieg:'Nachkrieg & Gegenwart'};
const KEY='arsatlas:v1:personal';
const defaultData=()=>({version:1,favorites:[],notes:{},history:[],theme:'light'});
let personal=defaultData(), canStore=true;
const epochsById=new Map(EPOCHS.map(e=>[e.id,e]));
const byId=id=>epochsById.get(id);
const allTags=new Set(Object.values(CATEGORIES).flat());
const keys=Object.keys(CATEGORIES);
const compareOptions=EPOCHS.map(e=>[e.id,e.name]).sort((a,b)=>a[1].localeCompare(b[1],'de'));
const normalizeSearch=text=>text.toLocaleLowerCase('de').normalize('NFD')
 .replace(/\p{M}/gu,'').replace(/ß/g,'ss');
const searchIndex=EPOCHS.map(epoch=>({
 epoch,
 text:normalizeSearch([epoch.name,epoch.time,epoch.artists,...epoch.tags,...epoch.bullets].join(' '))
}));
const tagWeights=new Map([...allTags].map(tag=>[
 tag,1+Math.log((EPOCHS.length+1)/(1+EPOCHS.filter(e=>e.tags.includes(tag)).length))
]));

function normalizeBackup(d){
 if(!d||d.version!==1||!Array.isArray(d.favorites)||!d.notes||typeof d.notes!=='object'||Array.isArray(d.notes)||!Array.isArray(d.history))throw new Error('Unbekanntes Backup-Format.');
 const notes={};
 for(const [id,note] of Object.entries(d.notes)){
  if(byId(id)&&typeof note==='string')notes[id]=note.slice(0,10000);
 }
 const history=[];
 for(const entry of d.history){
  if(!entry||typeof entry.date!=='string'||entry.date.length>40||
     !Number.isFinite(Date.parse(entry.date))||!Array.isArray(entry.tags)||!Array.isArray(entry.results))continue;
  const tags=[...new Set(entry.tags.filter(tag=>allTags.has(tag)))];
  const results=[];
  for(const result of entry.results){
   if(!result||!byId(result.id)||!Number.isFinite(result.score)||results.some(r=>r.id===result.id))continue;
   results.push({id:result.id,score:Math.max(0,Math.min(100,result.score))});
   if(results.length===5)break;
  }
  if(!tags.length||!results.length)continue;
  history.push({date:entry.date,tags,results});
  if(history.length===100)break;
 }
 return {
  version:1,
  favorites:[...new Set(d.favorites.filter(id=>byId(id)))],
  notes,history,theme:d.theme==='dark'?'dark':'light'
 };
}
try{const raw=localStorage.getItem(KEY);if(raw)personal=normalizeBackup(JSON.parse(raw));}catch(e){canStore=false}
function persist(next=personal){try{localStorage.setItem(KEY,JSON.stringify(next));personal=next;canStore=true;return true}catch(e){notify('Speichern nicht möglich. Bitte Browser-Speicher prüfen.');return false}}
const main=document.querySelector('#main'),dialog=document.querySelector('#detail'),detail=document.querySelector('#detail-content');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastTimer;
function notify(msg){
 const t=document.querySelector(dialog.open?'#detail-toast':'#toast');
 clearTimeout(toastTimer);
 document.querySelectorAll('.toast').forEach(toast=>toast.textContent='');
 t.textContent=msg;
 toastTimer=setTimeout(()=>t.textContent='',3600);
}
function applyTheme(){document.documentElement.dataset.theme=personal.theme;document.querySelector('meta[name=theme-color]').content=personal.theme==='dark'?'#201e1c':'#f5f2eb'}
document.querySelector('#theme').onclick=()=>{if(persist({...personal,theme:personal.theme==='dark'?'light':'dark'}))applyTheme()};applyTheme();
let selected=new Set(),guide=false,step=0,search='',era='all',timeline=false,compareIds=['','',''];
function ranked(tags){
 if(!tags.size)return [];
 const totalWeight=[...tags].reduce((sum,tag)=>sum+tagWeights.get(tag),0);
 return EPOCHS.flatMap(epoch=>{
  const matched=[],missing=[];
  let matchWeight=0;
  for(const tag of tags){
   if(epoch.tags.includes(tag)){
    matched.push(tag);
    matchWeight+=tagWeights.get(tag);
   }else missing.push(tag);
  }
  return matched.length?[{...epoch,matched,missing,score:Math.round(100*matchWeight/totalWeight)}]:[];
 }).sort((a,b)=>b.score-a.score||b.matched.length-a.matched.length||a.name.localeCompare(b.name,'de'));
}
function card(e,scored=false){
 const saved=personal.favorites.includes(e.id);
 return '<article class="card"><div class="era-strip"></div><div class="card-top"><span class="eyebrow">'+esc(ERAS[e.era])+'</span><button class="save" data-save="'+e.id+'" aria-label="'+(saved?'Aus Favoriten entfernen':'Als Favorit speichern')+'" aria-pressed="'+saved+'">'+(saved?'♥':'♡')+'</button></div><h3>'+esc(e.name)+'</h3><span class="date">'+esc(e.time)+'</span>'+ (scored?'<div class="result-line"><span class="subtle">Stilistische Übereinstimmung</span><span class="score">'+e.score+' %</span></div><div class="bar" aria-hidden="true"><span style="width:'+e.score+'%"></span></div><p><strong>Passend:</strong> '+esc(e.matched.join(' · '))+'</p>'+(e.missing.length?'<p><strong>Nicht im Profil:</strong> '+esc(e.missing.join(' · '))+'</p>':''):'<p>'+esc(e.bullets[0])+'</p>')+'<div class="actions"><button class="btn" data-open="'+e.id+'">Profil öffnen →</button>'+(scored?'<button class="btn" type="button" data-capture-epoch="'+e.id+'" aria-label="Foto zur Kunstströmung '+esc(e.name)+' speichern">Foto zuordnen</button>':'')+'</div></article>';
}
const routes={
 home,determine,explore,compare,collection,
 timeline:()=>AtlasTimeline.mount(main),
 gallery:()=>AtlasGallery.mount(main)
};
function page(){
 const route=location.hash.slice(1);
 return Object.hasOwn(routes,route)?route:'home';
}
function render(){
 const galleryItems=main.querySelector('#gallery-items');
 if(galleryItems&&typeof AtlasGallery!=='undefined')AtlasGallery.clear(galleryItems);
 const p=page();document.querySelectorAll('#nav a').forEach(a=>a.getAttribute('href')==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 routes[p]();
}
function home(){
 main.innerHTML='<section class="hero"><span class="eyebrow">Kunstgeschichte im Überblick</span><h1>Ein neuer Blick<br>auf die Kunst.</h1><p class="lead">Entdecken Sie Kunstströmungen, erkennen Sie charakteristische Bildmerkmale und ordnen Sie Kunstwerke stilistisch ein.</p><div class="actions"><a class="btn primary" href="#determine">Kunstwerk bestimmen →</a><a class="btn" href="#explore">Enzyklopädie öffnen</a></div></section><div class="section-head"><h2>Durch die Kunstgeschichte</h2><a href="#explore">Alle '+EPOCHS.length+' Strömungen →</a></div><div class="grid">'+Object.entries(ERAS).map(([id,name])=>'<article class="card"><div class="era-strip"></div><span class="eyebrow">'+EPOCHS.filter(e=>e.era===id).length+' Strömungen</span><h3>'+name+'</h3><div class="actions"><button class="btn" data-era="'+id+'">Entdecken →</button></div></article>').join('')+'</div><div class="section-head"><h2>Ausgewählte Strömungen</h2></div><div class="grid">'+['Barock','Impressionismus','Kubismus'].map(n=>card(EPOCHS.find(e=>e.name===n))).join('')+'</div>';
}
function explore(){
 main.innerHTML='<h1>Entdecken</h1><p class="lead">Kunstströmungen von der Antike bis zur Gegenwart. Suche nach Namen, Künstlern oder Merkmalen.</p><div class="toolbar"><input id="search" type="search" aria-label="Kunstströmungen durchsuchen" placeholder="Epoche, Künstler, Merkmal …" value="'+esc(search)+'"><select id="era" aria-label="Zeitabschnitt"><option value="all">Alle Zeitabschnitte</option>'+Object.entries(ERAS).map(([id,n])=>'<option value="'+id+'" '+(era===id?'selected':'')+'>'+n+'</option>').join('')+'</select><button class="btn" id="timeline" aria-pressed="'+timeline+'">Chronologische Liste</button></div><p id="count" class="subtle" role="status"></p><div id="explore-grid"></div>';
 const s=document.querySelector('#search');
 s.oninput=()=>{search=s.value;updateExplore()};
 document.querySelector('#era').onchange=e=>{era=e.target.value;updateExplore()};
 const viewToggle=document.querySelector('#timeline');
 viewToggle.onclick=()=>{
  timeline=!timeline;
  viewToggle.setAttribute('aria-pressed',String(timeline));
  updateExplore();
 };
 updateExplore();
}
function updateExplore(){
 const terms=normalizeSearch(search).trim().split(/\s+/).filter(Boolean);
 const list=searchIndex.filter(({epoch,text})=>
  (era==='all'||epoch.era===era)&&terms.every(term=>text.includes(term))
 ).map(({epoch})=>epoch);
 document.querySelector('#count').textContent=list.length+' von '+EPOCHS.length+' Kunstströmungen';
 const grid=document.querySelector('#explore-grid');grid.className=timeline?'timeline':'grid';grid.innerHTML=list.length?list.map(e=>card(e)).join(''):'<div class="empty">Keine passende Kunstströmung gefunden.</div>';
}
function determine(){
 const photoPanel=main.querySelector("#determine-photo");
 main.innerHTML='<h1>Bestimmen</h1><p class="lead">Wähle die sichtbaren Eigenschaften des Kunstwerks. Unsichere Merkmale kannst du auslassen.</p><div class="tabs"><button class="btn '+(!guide?'primary':'')+'" id="free" aria-pressed="'+!guide+'">Freie Auswahl</button><button class="btn '+(guide?'primary':'')+'" id="guided" aria-pressed="'+guide+'">Geführte Auswahl</button></div><section class="panel"><div id="groups"></div><div class="section-head"><span id="selection-count" class="subtle"></span><button class="btn" id="clear">Zurücksetzen</button></div>'+(guide?'<div class="actions"><button class="btn" id="prev" '+(step===0?'disabled':'')+'>← Zurück</button><button class="btn primary" id="next">'+(step===keys.length-1?'Ergebnisse ansehen':'Weiter →')+'</button></div>':'')+'</section><div class="section-head"><h2 id="results-heading" tabindex="-1">Passende Kunstströmungen</h2><button class="btn" id="save-result">Bestimmung speichern</button></div><p class="subtle">Seltene Merkmale werden stärker gewichtet. Die Werte sind keine statistischen Wahrscheinlichkeiten; nicht aufgeführte Merkmale sind keine sicheren Ausschlusskriterien.</p><details class="determine-photo" id="determine-photo"><summary class="btn">Foto in Galerie speichern</summary><div></div></details><div id="results" class="grid"></div>';
 const photoPlaceholder=main.querySelector("#determine-photo");
 if(photoPanel)photoPlaceholder.replaceWith(photoPanel);
 else AtlasGallery.mountCapture(photoPlaceholder.querySelector("div"));
 document.querySelector('#free').onclick=()=>{
  guide=false;
  determine();
  document.querySelector('#free').focus();
 };
 document.querySelector('#guided').onclick=()=>{
  guide=true;
  showGuideStep(0);
 };
 document.querySelector('#clear').onclick=()=>{
  selected.clear();
  if(guide&&step!==0)showGuideStep(0);
  else{
   drawGroups();
   updateResults();
  }
 };
 if(guide){
  document.querySelector('#prev').onclick=()=>showGuideStep(step-1);
  document.querySelector('#next').onclick=()=>{
   if(step<keys.length-1)showGuideStep(step+1);
   else document.querySelector('#results-heading').focus();
  };
 }
 document.querySelector('#save-result').onclick=()=>{const r=ranked(selected);if(!r.length){notify('Wähle zunächst passende Merkmale.');return}const history=[{date:new Date().toISOString(),tags:[...selected],results:r.slice(0,5).map(e=>({id:e.id,score:e.score}))},...personal.history].slice(0,100);if(persist({...personal,history}))notify('Bestimmung lokal gespeichert.')};
 drawGroups();updateResults();
}
function showGuideStep(index){
 step=index;
 determine();
 document.querySelector('#groups h3').focus();
}
function drawGroups(){
 const groups=guide?[keys[step]]:keys;
 document.querySelector('#groups').innerHTML=(guide?'<p class="eyebrow">Schritt '+(step+1)+' von '+keys.length+'</p>':'')+groups.map(k=>'<div class="group"><h3 tabindex="-1">'+esc(k)+'</h3><div class="tags">'+CATEGORIES[k].map(t=>'<button class="chip" data-tag="'+esc(t)+'" aria-pressed="'+selected.has(t)+'">'+esc(t)+'</button>').join('')+'</div></div>').join('');
}
function updateResults(){
 document.querySelector('#selection-count').textContent=selected.size+' Merkmale ausgewählt';
 const r=ranked(selected);document.querySelector('#save-result').disabled=!r.length;
 document.querySelector('#results').innerHTML=r.length?r.slice(0,9).map(e=>card(e,true)).join(''):'<div class="empty">'+(selected.size?'Keine Treffer. Wähle weitere Merkmale.':'Wähle mindestens ein Bildmerkmal, um Ergebnisse zu sehen.')+'</div>';
}
function compare(){
 const list=compareIds.map(byId).filter(Boolean);
 main.innerHTML='<h1>Vergleichen</h1><p class="lead">Stelle bis zu drei Kunstströmungen direkt gegenüber.</p><div class="toolbar">'+compareIds.map((id,i)=>'<select class="compare-select" data-compare="'+i+'" aria-label="Kunstströmung '+(i+1)+'"><option value="">Strömung '+(i+1)+' wählen</option>'+compareOptions.map(([v,n])=>'<option value="'+v+'" '+(id===v?'selected':'')+' '+(compareIds.includes(v)&&id!==v?'disabled':'')+'>'+esc(n)+'</option>').join('')+'</select>').join('')+'</div>'+(list.length<2?'<div class="empty">Wähle mindestens zwei verschiedene Strömungen.</div>':'<div class="compare-wrap" role="region" aria-label="Vergleichstabelle" tabindex="0"><table><thead><tr><th scope="col">Merkmal</th>'+list.map(e=>'<th scope="col">'+esc(e.name)+'</th>').join('')+'</tr></thead><tbody>'+[['Zeitraum',e=>e.time],['Stilmerkmale',e=>e.tags.join(' · ')],['Beschreibung',e=>e.bullets.join(' ')],['Künstler',e=>e.artists]].map(([label,f])=>'<tr><th scope="row">'+label+'</th>'+list.map(e=>'<td>'+esc(f(e))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');
 main.querySelectorAll('[data-compare]').forEach(select=>{
  select.onchange=()=>{
   const slot=select.dataset.compare;
   compareIds[slot]=select.value;
   compare();
   main.querySelector('[data-compare="'+slot+'"]').focus({preventScroll:true});
  };
 });
}
function collection(){
 const entries=EPOCHS.filter(e=>personal.favorites.includes(e.id)||personal.notes[e.id]);
 main.innerHTML='<h1>Meine Sammlung</h1><p class="lead">Favoriten, Notizen und Bestimmungen werden nur in diesem Browserprofil gespeichert.</p><div class="actions"><button class="btn" id="export">Backup exportieren</button><button class="btn" id="import">Backup importieren</button><input id="file" type="file" accept=".json,application/json" hidden><button class="btn danger" id="erase">Sammlungsdaten löschen</button></div><div class="section-head"><h2 id="collection-entries" tabindex="-1">Gemerkt & notiert</h2></div><div class="grid">'+(entries.length?entries.map(e=>card(e)).join(''):'<div class="empty">Noch keine Favoriten oder Notizen.</div>')+'</div><div class="section-head"><h2 id="collection-history" tabindex="-1">Gespeicherte Bestimmungen</h2></div><div class="grid">'+(personal.history.length?personal.history.map((h,i)=>'<article class="card"><span class="date">'+esc(new Date(h.date).toLocaleString('de-DE'))+'</span><h3>'+esc(byId(h.results[0]?.id)?.name||'Bestimmung')+'</h3><p>'+esc(h.tags.join(' · '))+'</p><p>'+h.results.map(r=>esc(byId(r.id).name)+' '+r.score+' %').join(' · ')+'</p><div class="actions"><button class="btn" data-restore="'+i+'">Erneut öffnen</button><button class="btn" data-delete-history="'+i+'">Löschen</button></div></article>').join(''):'<div class="empty">Noch keine Bestimmungen gespeichert.</div>')+'</div><div class="panel"><h3>Datenschutz & Sicherung</h3><p>Kein Konto, kein Backend, keine Analysedienste. Beim Löschen von Browserdaten können persönliche Inhalte verloren gehen. Exportiere regelmäßig eine Sicherung. Die Sicherungsdatei enthält deine Sammlungsnotizen im Klartext. Bilder und Bildnotizen aus „Meine Galerie“ sind darin nicht enthalten.</p></div>';
 document.querySelector('#export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(personal,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='ArsAtlas-Backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};
 const file=document.querySelector('#file');document.querySelector('#import').onclick=()=>file.click();
 file.onchange=async()=>{
  try{
   const backup=file.files[0];
   if(!backup)return;
   if(backup.size>5000000)throw new Error('Datei ist zu groß.');
   const next=normalizeBackup(JSON.parse(await backup.text()));
   if(!file.isConnected||!confirm('Vorhandene persönliche Daten durch dieses Backup ersetzen?')||!persist(next))return;
   applyTheme();
   collection();
   document.querySelector('#import').focus();
   notify('Backup wiederhergestellt.');
  }catch(e){
   if(file.isConnected)notify('Import fehlgeschlagen: '+e.message);
  }finally{
   file.value='';
  }
 };
 document.querySelector('#erase').onclick=()=>{
  if(!confirm('Alle Favoriten, Notizen und Bestimmungen unwiderruflich löschen?')||!persist(defaultData()))return;
  applyTheme();
  collection();
  document.querySelector('#erase').focus();
  notify('Sammlungsdaten gelöscht.');
 };
}
function openDetail(id){
 const e=byId(id);
 if(!e)return;
 const galleryAvailable=typeof AtlasGallery!=='undefined';
 const previousGallery=detail.querySelector('#profile-gallery');
 if(previousGallery&&galleryAvailable)AtlasGallery.clear(previousGallery);
 const saved=personal.favorites.includes(id);
 const compareFull=!compareIds.includes(id)&&!compareIds.includes('');
 detail.innerHTML='<button class="close" id="close" aria-label="Schließen">×</button><div class="eyebrow">'+esc(ERAS[e.era])+'</div><h2 id="detail-title">'+esc(e.name)+'</h2><p class="date">'+esc(e.time)+'</p><div class="actions"><button class="btn" data-save="'+id+'">'+(saved?'♥ Entfernen':'♡ Merken')+'</button><button class="btn" id="add-compare">'+(compareFull?'Vergleich öffnen':'Zum Vergleich')+'</button></div>'+(compareFull?'<p class="subtle">Alle drei Plätze sind belegt. Wähle im Vergleich, welche Strömung du ersetzen möchtest.</p>':'')+'<h3 style="margin-top:24px">Stilmerkmale</h3><ul class="detail-list">'+e.bullets.map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul><div class="tags">'+e.tags.map(t=>'<span class="chip">'+esc(t)+'</span>').join('')+'</div><h3 style="margin-top:24px">Bedeutende Vertreter</h3><p>'+esc(e.artists)+'</p>'+(typeof AtlasTimeline==='undefined'?'':AtlasTimeline.profile(id))+'<section class="profile-section" id="profile-gallery" hidden></section><h3 style="margin-top:24px">Meine Notiz</h3><p class="subtle">Nur in diesem Browserprofil gespeichert.</p><textarea class="note" id="note" maxlength="10000" aria-label="Notiz">'+esc(personal.notes[id]||'')+'</textarea><div class="actions"><button class="btn primary" id="save-note">Notiz speichern</button></div>';
 detail.querySelector('#close').onclick=()=>dialog.close();
 detail.querySelector('#save-note').onclick=()=>{
  const notes={...personal.notes};
  const field=detail.querySelector('#note');
  const value=field.value.trim();
  if(value)notes[id]=value;
  else delete notes[id];
  if(persist({...personal,notes})){
   field.value=value;
   notify(value?'Notiz lokal gespeichert.':'Notiz gelöscht.');
   if(page()==='collection')collection();
  }
 };
 detail.querySelector('#add-compare').onclick=()=>{
  if(!compareFull&&!compareIds.includes(id))compareIds[compareIds.indexOf('')]=id;
  dialog.close();
  if(page()==='compare')compare();
  else location.hash='compare';
 };
 if(!dialog.open)dialog.showModal();
 const gallery=detail.querySelector('#profile-gallery');
 if(galleryAvailable)AtlasGallery.mountProfile(gallery,id);
 detail.querySelector('#close').focus();
}
function toggleFavorite(button,id){
 const wasSaved=personal.favorites.includes(id);
 const favorites=wasSaved?personal.favorites.filter(item=>item!==id):[...personal.favorites,id];
 if(!persist({...personal,favorites}))return;

 const saved=!wasSaved;
 notify(saved?'Als Favorit gespeichert.':'Aus Favoriten entfernt.');
 if(dialog.open)button.textContent=saved?'♥ Entfernen':'♡ Merken';

 const selector='[data-save="'+id+'"]';
 if(page()==='collection'){
  collection();
  if(!dialog.open)(main.querySelector(selector)||main.querySelector('#collection-entries')).focus();
  return;
 }
 main.querySelectorAll(selector).forEach(btn=>{
  btn.textContent=saved?'♥':'♡';
  btn.setAttribute('aria-pressed',String(saved));
  btn.setAttribute('aria-label',saved?'Aus Favoriten entfernen':'Als Favorit speichern');
 });
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.open){openDetail(b.dataset.open);return}
 if(b.dataset.captureEpoch){
  const panel=main.querySelector('#determine-photo');
  panel.open=true;
  panel.querySelector('[name=epoch]').value=b.dataset.captureEpoch;
  panel.querySelector('[name=photo]').focus();
  return;
 }
 if(b.dataset.save){toggleFavorite(b,b.dataset.save);return}
 if(b.dataset.era){era=b.dataset.era;search='';location.hash='explore';return}
 if(b.dataset.tag!==undefined){const t=b.dataset.tag;if(selected.has(t))selected.delete(t);else selected.add(t);b.setAttribute('aria-pressed',String(selected.has(t)));updateResults();return}
 if(b.dataset.restore!==undefined){selected=new Set(personal.history[+b.dataset.restore].tags);guide=false;location.hash='determine';return}
 if(b.dataset.deleteHistory!==undefined){
  const index=Number(b.dataset.deleteHistory);
  if(confirm('Diese Bestimmung löschen?')&&persist({...personal,history:personal.history.filter((_,i)=>i!==index)})){
   collection();
   (main.querySelector('[data-delete-history="'+index+'"]')||main.querySelector('#collection-history')).focus();
  }
 }
});
dialog.addEventListener('close',()=>{
 if(dialog.open)return;
 const gallery=detail.querySelector('#profile-gallery');
 if(gallery&&typeof AtlasGallery!=='undefined')AtlasGallery.clear(gallery);
 document.querySelector('#detail-toast').textContent='';
 if(page()==='collection'&&document.activeElement===document.body)main.querySelector('#collection-entries')?.focus();
});
window.addEventListener('hashchange',()=>{
 if(dialog.open)dialog.close();
 render();
 main.focus({preventScroll:true});
 window.scrollTo(0,0);
});
render();if(!canStore)notify('Vorhandene lokale Daten konnten nicht gelesen werden.');

async function setupAppUpdates(){
 const worker=navigator.serviceWorker;
 const notice=document.querySelector('#app-update');
 let controller=worker.controller;
 let reloadRequested=false;
 const showUpdate=()=>{if(notice)notice.hidden=false};
 worker.addEventListener('controllerchange',()=>{
  const next=worker.controller;
  if(controller&&next&&controller!==next){
   if(reloadRequested)location.reload();
   else showUpdate();
  }
  controller=next;
 });

 const registration=await worker.register('./service-worker.js',{updateViaCache:'none'});
 if(notice){
  notice.querySelector('button').onclick=()=>{
   if(registration.waiting){
    reloadRequested=true;
    registration.waiting.postMessage('activate-update');
   }else location.reload();
  };
 }
 function trackInstallation(){
  const installing=registration.installing;
  installing?.addEventListener('statechange',()=>{
   if(installing.state==='installed'&&worker.controller)showUpdate();
  });
 }
 registration.addEventListener('updatefound',trackInstallation);
 trackInstallation();
 if(registration.waiting&&worker.controller)showUpdate();

 let lastCheck=0;
 function checkForUpdate(){
  if(document.visibilityState!=='visible'||Date.now()-lastCheck<30000)return;
  lastCheck=Date.now();
  registration.update().catch(()=>{});
 }
 document.addEventListener('visibilitychange',checkForUpdate);
 window.addEventListener('online',checkForUpdate);
 checkForUpdate();
}
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 window.addEventListener('load',()=>setupAppUpdates().catch(console.warn),{once:true});
}
