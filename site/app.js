(()=>{
const C=window.CONTENT, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const view=$('#view');
const store={get(k,d){try{const v=localStorage.getItem('gta6.'+k);return v===null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('gta6.'+k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=u=>/^https:\/\//i.test(u||'')?esc(u):'';
const date=d=>{const x=new Date(d);return isNaN(x)?'':x.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'})};
const srcs=a=>`<div class="src">Sources : ${(a||[]).map(s=>`<a href="${url(s.u)}" target="_blank" rel="noopener">${esc(s.n)} ↗</a>`).join('')}</div>`;
let live={generated:null,sources:[],items:[]}, favs=store.get('favs',{}), spoil=store.get('spoil',false);
const state={news:'tout',q:'',gl:'tout',mapCats:null,plus:'',focus:null};

function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,3200)}
function fav(id,kind,title){const on=!!favs[id];return `<button class="fav ${on?'on':''}" data-fav="${esc(id)}" data-kind="${kind}" data-title="${esc(title)}" aria-label="Favori" aria-pressed="${on}">${on?'♥':'♡'}</button>`}
function toggleFav(b){const id=b.dataset.fav;if(favs[id]){delete favs[id];toast('Retiré des favoris')}else{const k=b.dataset.kind;const item=find(id);favs[id]={kind:k,title:b.dataset.title,at:Date.now(),snap:k==='news'?item:null};toast('Ajouté aux favoris')}
 store.set('favs',favs);$$(`[data-fav="${CSS.escape(id)}"]`).forEach(x=>{const on=!!favs[id];x.classList.toggle('on',on);x.textContent=on?'♥':'♡';x.setAttribute('aria-pressed',on)});
 if(location.hash==='#plus-favoris')render()}
const allNews=()=>{const seen=new Set();return [...live.items,...C.news].filter(n=>!seen.has(n.id)&&seen.add(n.id)).sort((a,b)=>String(b.date).localeCompare(String(a.date)))};
function find(id){return allNews().find(n=>n.id===id)||C.glitches.find(g=>g.id===id)||C.places.find(p=>p.id===id)||C.mysteries.find(m=>m.id===id)||favs[id]?.snap}

/* Actualités */
function newsCard(n){const img=url(n.image);return `<article class="card"><div class="hero">VI${img?`<img src="${img}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</div><div class="body">
<div class="row"><span class="tag ${esc(n.type)}">${esc(n.type)}</span><span class="date">${date(n.date)}</span><span class="sp"></span>${fav(n.id,'news',n.title)}</div>
<h3>${esc(n.title)}</h3>${n.text?`<p>${esc(n.text)}</p>`:''}${srcs(n.src)}</div></article>`}
function actus(){
 const types=['tout','officiel','presse','rumeur','leak','communauté'];
 view.innerHTML=`<h2 class="title">Actus <span class="g">en direct</span></h2>
 ${live.generated?'':'<div class="note">Flux automatique pas encore actif : voici la sélection vérifiée du '+date(C.updated)+'.</div>'}
 <input type="search" id="q" placeholder="Rechercher une actu…" value="${esc(state.q)}">
 <div class="chips">${types.map(t=>`<button data-news="${t}" class="${state.news===t?'on':''}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div><div id="list"></div>`;
 const fill=()=>{const q=state.q.toLowerCase();const l=allNews().filter(n=>(state.news==='tout'||n.type===state.news)&&(n.title+' '+(n.text||'')).toLowerCase().includes(q));
  $('#list').innerHTML=l.slice(0,80).map(newsCard).join('')||'<div class="note">Aucune actualité dans ce filtre.</div>'};
 $('#q').oninput=e=>{state.q=e.target.value;fill()};
 $$('[data-news]').forEach(b=>b.onclick=()=>{state.news=b.dataset.news;$$('[data-news]').forEach(x=>x.classList.toggle('on',x===b));fill()});
 fill();
}

/* Glitchs */
const ST={ok:'Signalé fonctionnel',verify:'À confirmer',patched:'Corrigé'};
const CAT={tout:'Tout',argent:'Argent',vehicules:'Véhicules',duplication:'Duplication',bugs:'Bugs et astuces',lieux:'Lieux secrets',auto:'Nouveaux signalements'};
const votes=()=>store.get('votes',{});
function glCard(g){const v=votes()[g.id];return `<article class="card tap" data-gl="${g.id}" tabindex="0"><div class="body"><div class="row"><span class="tag ${g.status}">${ST[g.status]}</span><span class="date">au ${date(g.checked)}</span><span class="sp"></span>${fav(g.id,'glitch',g.title)}</div><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p>${v?`<p class="date">Ton test : ${v==='oui'?'✅ a marché':'❌ n’a pas marché'}</p>`:''}</div></article>`}
function openGlitch(g){const v=votes()[g.id];open_(`<span class="tag ${g.status}">${ST[g.status]}</span> <span class="date">vérifié dans les sources au ${date(g.checked)}</span>
<h2 class="title">${esc(g.title)}</h2><p>${esc(g.summary)}</p>
${g.need.length?`<h3>Il te faut</h3><ul>${g.need.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
${g.steps.length?`<h3>Tutoriel</h3><ol>${g.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}
<div class="note">⚠️ ${esc(g.warn)}</div>
${g.place?`<button class="ghost" data-map="${g.place}">📍 Voir sur la carte</button>`:''}
<div class="row"><button data-vote="oui" data-id="${g.id}" class="${v==='oui'?'btn':''}" style="flex:1;width:auto">✅ Marche chez moi</button><button data-vote="non" data-id="${g.id}" class="${v==='non'?'btn':''}" style="flex:1;width:auto">❌ Ne marche pas</button></div>
<p>${fav(g.id,'glitch',g.title)} Favori</p>${srcs(g.src)}`)}
function glitchs(){
 const auto=allNews().filter(n=>n.glitch&&n.id.startsWith('l-'));
 const patch=live.items.filter(n=>/patch|update|mise à jour|correctif/i.test(n.title)&&new Date(n.date)>new Date('2026-12-30T23:59:59Z'));
 view.innerHTML=`<h2 class="title">Glitchs <span class="g">&amp; astuces</span></h2>
 ${patch.length?`<div class="note">🔔 Un patch ou une mise à jour est évoqué dans l’actu récente : les statuts ci-dessous sont peut-être dépassés.</div>`:''}
 <div class="note">Statuts relevés dans les sources, non testés par l’application. Sauvegarde avant d’essayer.</div>
 <div class="chips">${Object.entries(CAT).map(([k,v])=>`<button data-cat="${k}" class="${state.gl===k?'on':''}">${v}${k==='auto'&&auto.length?' ('+auto.length+')':''}</button>`).join('')}</div><div id="list"></div>`;
 const fill=()=>{let h;
  if(state.gl==='auto')h=auto.map(newsCard).join('')||'<div class="note">Aucun nouveau signalement automatique pour le moment. Ils apparaissent ici quand le flux détecte un article sur un glitch.</div>';
  else if(state.gl==='lieux')h=C.places.filter(p=>['secret','lieu','arme'].includes(p.cat)).map(p=>`<article class="card tap" data-map="${p.id}" tabindex="0"><div class="body"><div class="row"><span class="tag info">${esc(p.region)}</span><span class="sp"></span>${fav(p.id,'secret',p.name)}</div><h3>${esc(p.name)}</h3><p>${esc(p.info)}</p></div></article>`).join('');
  else h=C.glitches.filter(g=>state.gl==='tout'||g.cat===state.gl).map(glCard).join('');
  $('#list').innerHTML=h};
 $$('[data-cat]').forEach(b=>b.onclick=()=>{state.gl=b.dataset.cat;$$('[data-cat]').forEach(x=>x.classList.toggle('on',x===b));fill()});
 fill();
}

/* Carte */
const MC={mission:['Missions','#ff3b47','★'],annexe:['Annexes','#ff8a2a','!'],secret:['Secrets','#b96bff','?'],arme:['Armes','#e8b923','⚔'],vehicule:['Véhicules','#2fb8ff','🚗'],lieu:['Lieux cachés','#2ee6a6','◆'],glitch:['Glitchs','#ff2e93','⚡'],perso:['Mes repères','#ffffff','📌']};
let map=null;
const BASE=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
<rect width="1000" height="1000" fill="#07182a"/>
<g stroke="#ff2e93" stroke-width="3" stroke-linejoin="round">
<path fill="#22142b" d="M150 90 L420 50 L620 80 L690 160 L720 300 L780 420 L850 560 L845 700 L760 760 L640 750 L540 785 L450 775 L380 735 L320 640 L330 500 L280 430 L170 390 L140 270 Z"/>
<path fill="#22142b" d="M390 835 l60 -12 45 28 -8 40 -55 14 -48 -30z M300 850 l45 -14 22 24 -40 22z M235 850 l40 -8 8 40 -45 18z M500 830 l30 -4 6 24 -30 8z M600 868 l45 2 8 24 -45 10z"/>
</g>
<g fill="none" stroke="#ff8a2a" stroke-width="3" opacity=".5"><path d="M760 610 L640 560 L520 420 L300 300 L220 280"/><path d="M520 420 L500 150"/><path d="M660 650 L520 760 L440 860 L340 868 L260 870"/></g>
<ellipse cx="470" cy="635" rx="24" ry="17" fill="#0d3350"/><ellipse cx="540" cy="255" rx="34" ry="20" fill="#0d3350"/>
<g fill="#ff9ecb" font-family="Impact,sans-serif" font-size="30" text-anchor="middle" opacity=".75" letter-spacing="2">
<text x="400" y="130">MOUNT KALAGA</text><text x="240" y="178">PORT GELLHORN</text><text x="540" y="455">AMBROSIA</text><text x="420" y="552">GRASSRIVERS</text><text x="722" y="495">VICE CITY</text><text x="390" y="945">LEONIDA KEYS</text></g>
<g fill="#8d7a95" font-family="sans-serif" font-size="18" text-anchor="middle"><text x="400" y="155">Lummox County</text><text x="240" y="200">Kelly County</text><text x="540" y="478">Leonard County</text><text x="420" y="575">Mariana County</text><text x="722" y="473">Vice-Dale County</text><text x="850" y="930">Atlantique</text><text x="90" y="560">Golfe</text></g></svg>`;
const mine=()=>store.get('pins',[]);
/* Carte officielle importée par l'utilisateur : reste dans IndexedDB sur l'appareil */
const idb=(mode,fn)=>new Promise((ok,ko)=>{const o=indexedDB.open('gta6',1);o.onupgradeneeded=()=>o.result.createObjectStore('f');o.onerror=()=>ko(o.error);
 o.onsuccess=()=>{const t=o.result.transaction('f',mode),r=fn(t.objectStore('f'));t.oncomplete=()=>{o.result.close();ok(r.result)};t.onerror=t.onabort=()=>ko(t.error)}});
const getMap=()=>idb('readonly',x=>x.get('map')).catch(()=>null);
const REFS=[['Vice City',720,590],['Port Gellhorn',240,290],['Key Lento (dans les Keys)',400,870]];
function solve(src,dst){ // affine à 3 points : renvoie (x,y) -> a*x+b*y+c
 const [[x1,y1],[x2,y2],[x3,y3]]=src, det=x1*(y2-y3)-y1*(x2-x3)+(x2*y3-x3*y2);
 if(Math.abs(det)<1e-6)return null;
 const [d1,d2,d3]=dst;
 return [(d1*(y2-y3)-y1*(d2-d3)+(d2*y3-d3*y2))/det,(x1*(d2-d3)-d1*(x2-x3)+(x2*d3-x3*d2))/det,(x1*(y2*d3-y3*d2)-y1*(x2*d3-x3*d2)+d1*(x2*y3-x3*y2))/det]}
function calibrate(pts){const src=REFS.map(r=>[r[1],r[2]]);const u=solve(src,pts.map(p=>p[0])),v=solve(src,pts.map(p=>p[1]));
 const det=u&&v?u[0]*v[1]-u[1]*v[0]:0;return Math.abs(det)>1e-9?{u,v}:null}
async function importMap(file){
 if(!file)return;toast('Préparation de la carte…');
 const link=URL.createObjectURL(file);
 try{const img=new Image();img.src=link;await img.decode();
  const k=Math.min(1,3200/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');
  c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));if(!blob)throw 0;
  await idb('readwrite',x=>x.put({blob,w:c.width,h:c.height},'map'));
  ['mapcal','mapfix'].forEach(n=>{try{localStorage.removeItem('gta6.'+n)}catch{}});render();
 }catch{toast('Image illisible. Choisis le fichier JPG ou PNG de la carte.')}
 URL.revokeObjectURL(link)}
let mapURL=null,drawing=0;
async function carte(){
 const turn=++drawing, own=await getMap();
 if(turn!==drawing||!location.hash.startsWith('#carte'))return;
 let cal=own?store.get('mapcal',null):null, moving=false, taps=own&&!cal?[]:null;
 state.mapCats=state.mapCats||new Set(Object.keys(MC));
 view.innerHTML=`<h2 class="title">Carte de <span class="g">Leonida</span></h2>
 <div class="chips">${Object.entries(MC).map(([k,v])=>`<button data-mc="${k}" class="${state.mapCats.has(k)?'on':''}">${v[2]} ${v[0]}</button>`).join('')}</div>
 <p id="step" class="note" hidden></p><div id="map"></div>
 <p class="date">${own?'Carte importée, stockée uniquement sur cet appareil. Repères <b>approximatifs</b> : déplace-les pour les corriger.':'Schéma simplifié : positions <b>approximatives</b>.'} Pince pour zoomer ; appui long pour ajouter un repère.</p>
 ${own?'<button class="ghost" id="move">✋ Déplacer les repères</button><button class="ghost" id="recal">🎯 Recaler les repères</button><button class="ghost" id="unmap">Retirer ma carte</button>'
 :'<div class="card"><div class="body"><h3>Utiliser la vraie carte</h3><p>1. Sur la page officielle, télécharge « Leonida Map » et enregistre l’image.<br>2. Reviens ici et importe-la.</p><p class="src"><a href="https://www.rockstargames.com/VI/media" target="_blank" rel="noopener">Page de téléchargement Rockstar ↗</a></p><label class="btn" style="display:block;text-align:center;border-radius:12px">Importer ma carte<input type="file" id="file" accept="image/*" hidden></label></div></div>'}
 <p class="src">Cartes détaillées externes : <a href="https://www.gtabase.com/gta-6/map/" target="_blank" rel="noopener">GTABase ↗</a><a href="https://gtascoop.com/map/" target="_blank" rel="noopener">GTA Scoop ↗</a></p>`;
 const W=own?1000*own.w/own.h:1000, b=[[0,0],[1000,W]];
 map=L.map('map',{crs:L.CRS.Simple,minZoom:-1.6,maxZoom:2.5,zoomSnap:.1,attributionControl:false,maxBounds:[[-200,-200],[1200,W+200]]});
 if(mapURL){URL.revokeObjectURL(mapURL);mapURL=null}
 L.imageOverlay(own?(mapURL=URL.createObjectURL(own.blob)):'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(BASE),b).addTo(map);
 map.fitBounds(own?b:[[40,120],[960,880]]);
 const pos=p=>{if(!own)return [1000-p.y,p.x];const f=store.get('mapfix',{})[p.id];const u=f?f[0]:cal.u[0]*p.x+cal.u[1]*p.y+cal.u[2], v=f?f[1]:cal.v[0]*p.x+cal.v[1]*p.y+cal.v[2];return [1000-v*1000,u*W]};
 const toXY=ll=>{if(!own)return [ll.lng,1000-ll.lat];const du=ll.lng/W-cal.u[2], dv=(1000-ll.lat)/1000-cal.v[2], det=cal.u[0]*cal.v[1]-cal.u[1]*cal.v[0];return [(du*cal.v[1]-cal.u[1]*dv)/det,(cal.u[0]*dv-du*cal.v[0])/det]};
 const layer=L.layerGroup().addTo(map), marks={};
 const icon=c=>L.divIcon({className:'',iconSize:[24,24],iconAnchor:[12,24],html:`<div class="pin" style="background:${MC[c][1]};color:${MC[c][1]}"><span style="color:#000">${MC[c][2]}</span></div>`});
 const draw=()=>{layer.clearLayers();if(taps)return;[...C.places,...mine()].filter(p=>state.mapCats.has(p.cat)).forEach(p=>{const m=L.marker(pos(p),{icon:icon(p.cat),title:p.name,alt:p.name,draggable:moving});
  m.on('click',()=>openPlace(p,draw)).on('dragend',()=>{const l=m.getLatLng(),f=store.get('mapfix',{});f[p.id]=[l.lng/W,(1000-l.lat)/1000];store.set('mapfix',f);toast('Position enregistrée')});marks[p.id]=m.addTo(layer)})};
 const step=()=>{const e=$('#step');e.hidden=!taps;if(taps)e.innerHTML=`🎯 Calage ${taps.length+1}/3 : zoome puis touche <b>${REFS[taps.length][0]}</b> sur la carte.`};
 step();
 map.on('click',e=>{if(!taps)return;taps.push([e.latlng.lng/W,(1000-e.latlng.lat)/1000]);L.circleMarker(e.latlng,{radius:7,color:'#ff2e93',className:'ref'}).addTo(layer);
  if(taps.length===3){const c=calibrate(taps);layer.clearLayers();if(c){cal=c;store.set('mapcal',c);store.set('mapfix',{});taps=null;draw();toast('Repères placés ✅')}else{taps=[];toast('Points trop alignés, recommence')}}step()});
 const on=(id,fn)=>{const e=$(id);if(e)e.onclick=fn};
 if($('#file'))$('#file').onchange=e=>importMap(e.target.files[0]);
 on('#move',()=>{if(taps)return;moving=!moving;$('#move').textContent=moving?'✅ Terminer le déplacement':'✋ Déplacer les repères';draw()});
 on('#recal',()=>{taps=[];draw();step();map.fitBounds(b)});
 on('#unmap',async()=>{const e=$('#unmap');if(!e.dataset.sure){e.dataset.sure=1;e.textContent='Toucher encore pour retirer';return}await idb('readwrite',x=>x.delete('map'));store.set('mapcal',null);store.set('mapfix',{});render()});
 draw();
 $$('[data-mc]').forEach(x=>x.onclick=()=>{const k=x.dataset.mc;state.mapCats.has(k)?state.mapCats.delete(k):state.mapCats.add(k);x.classList.toggle('on');draw()});
 map.on('contextmenu',e=>{if(taps)return;const pins=mine(), xy=toXY(e.latlng);const p={id:'u-'+Date.now(),cat:'perso',name:'Mon repère '+(pins.length+1),region:'Ajouté par toi',x:Math.round(xy[0]),y:Math.round(xy[1]),info:''};
  open_(`<h2 class="title">Nouveau repère</h2><input type="search" id="pn" value="${esc(p.name)}"><input type="search" id="pi" placeholder="Note (facultatif)"><button class="btn" id="ps">Enregistrer</button>`);
  $('#ps').onclick=()=>{p.name=$('#pn').value.trim()||p.name;p.info=$('#pi').value.trim();store.set('pins',[...mine(),p]);state.mapCats.add('perso');close_();draw()}});
 if(state.focus){const p=C.places.find(x=>x.id===state.focus);state.focus=null;if(p){state.mapCats.add(p.cat);$(`[data-mc="${p.cat}"]`).classList.add('on');draw();setTimeout(()=>{if(!map)return;map.invalidateSize();if(!taps)map.setView(pos(p),1,{animate:false});openPlace(p,draw)},60)}}
}
function openPlace(p,draw){open_(`<span class="tag info">${MC[p.cat][0]}</span><h2 class="title">${esc(p.name)}</h2><p class="date">${esc(p.region)} · position approximative</p><p>${esc(p.info)}</p>
${p.cat==='perso'?'<button class="ghost" id="del">Supprimer ce repère</button>':`<p>${fav(p.id,'secret',p.name)} Favori</p>${srcs(p.src)}`}`);
 if(p.cat==='perso')$('#del').onclick=()=>{store.set('pins',mine().filter(x=>x.id!==p.id));close_();draw&&draw()}}

/* Meilleure fin */
const PROFILES=['Professional','Hardened','Violent','Psycho','Irredeemable'], REL=['Running on Empty','Not So Hot','Crazy in Love','Hot Together','Couple séparé'];
function predict(s){
 const E=id=>C.ending.endings.find(e=>e.id===id), r=(id,note)=>({e:id?E(id):null,note:note||''});
 const rel=+s.rel,pj=+s.pj,pl=+s.pl,money=+s.money;
 if(s.truck==='deal'){
  if(rel===4&&pj===0&&pl===0)return money>=500000?r('rocco',money<2e6?'':'Avec 2 M$, un épilogue supplémentaire est rapporté.'):r(null,'Sous 500 000 $, le résultat n’est pas documenté.');
  if(pj>=2)return r('tower','La condition de profil n’est pas confirmée.');
  return r('swamp','Conditions non confirmées.');}
 if(rel===4)return r(null,'Couple séparé en prenant la route du pont : issue non documentée.');
 if(s.bridge==='nosur')return r('nosur');
 if(pj>=2)return r('swim');
 if(pl>=2)return r(null,'Lucia Violente avec Jason propre : issue non documentée.');
 if(rel<3)return r(null,'Sous Hot Together, les sources se contredisent. Monte la relation au maximum.');
 const note=(pj===1||pl===1)?'« Hardened » est accepté par plusieurs guides, pas par tous. Vise Professional.':'';
 return r(money>=2e6?'best':'prison',note);
}
function fin(){
 const E=C.ending, done=store.get('path',{}), sim=store.get('sim',{rel:3,pj:0,pl:0,money:0,truck:'shoot',bridge:'swim'});
 const n=E.path.filter(p=>done[p[0]]).length;
 const gate=spoil?'':'<div class="note">🙈 Ce guide dévoile la fin de l’histoire.<button class="btn" id="reveal">Afficher les spoilers</button></div>';
 const opt=(a,v)=>a.map((x,i)=>`<option value="${i}" ${+v===i?'selected':''}>${x}</option>`).join('');
 view.innerHTML=`<h2 class="title">La <span class="g">meilleure fin</span></h2>${gate}<div class="${spoil?'':'spoil'}" ${spoil?'':'inert aria-hidden="true"'}>
<div class="note">Rockstar ne publie pas les conditions des fins. Ce guide recoupe des guides spécialisés, qui comptent de 7 à 17 fins selon leur méthode. Les points incertains sont signalés.</div>
<div class="card"><div class="body"><h3>Parcours recommandé · ${n}/${E.path.length}</h3><div class="bar"><i style="width:${100*n/E.path.length}%"></i></div>${E.path.map(p=>`<label class="check"><input type="checkbox" data-path="${p[0]}" ${done[p[0]]?'checked':''}><span>${esc(p[1])}</span></label>`).join('')}</div></div>
<div class="card"><div class="body"><h3>Simulateur de fin</h3>
<label>Relation<select data-sim="rel">${opt(REL,sim.rel)}</select></label>
<label>Profil de Jason<select data-sim="pj">${opt(PROFILES,sim.pj)}</select></label>
<label>Profil de Lucia<select data-sim="pl">${opt(PROFILES,sim.pl)}</select></label>
<label>Épargne familiale<select data-sim="money">${[[0,'Moins de 500 000 $'],[500000,'De 500 000 à 1 999 999 $'],[2000000,'2 000 000 $ ou plus']].map(([v,t])=>`<option value="${v}" ${+sim.money===v?'selected':''}>${t}</option>`).join('')}</select></label>
<label>Face à Méndez<select data-sim="truck"><option value="shoot" ${sim.truck==='shoot'?'selected':''}>Tirer</option><option value="deal" ${sim.truck==='deal'?'selected':''}>Accepter l’accord</option></select></label>
<label>Sur le pont (si tu as tiré)<select data-sim="bridge"><option value="swim" ${sim.bridge==='swim'?'selected':''}>Swim for It + Exit</option><option value="nosur" ${sim.bridge==='nosur'?'selected':''}>No Surrender</option></select></label>
<div id="result" class="note"></div></div></div>
<h3>Choix importants et conséquences</h3>${E.choices.map(c=>`<div class="card"><div class="body"><span class="tag ${c[3]==='info'?'info':c[3]==='key'?'leak':'ok'}">${c[3]==='info'?'Neutre':c[3]==='key'?'Décisif':'Conseillé'}</span> <span class="date">${esc(c[0])}</span><h3>${esc(c[1])}</h3><p>${esc(c[2])}</p></div></div>`).join('')}
<h3>Missions à ne pas manquer</h3><div class="card"><div class="body">${E.missable.map(m=>`<p><b>${m[0]}</b> · ${esc(m[1])}</p>`).join('')}<p class="date">Selon PowerPyx, ces missions manquables n’affectent ni les trophées ni le 100 %.</p></div></div>
<h3>Personnages à aider</h3><div class="card"><div class="body"><p>${esc(E.allies)}</p></div></div>
<h3>Les fins documentées</h3>${E.endings.map(e=>`<div class="card"><div class="body"><span class="tag ${e.id==='best'?'ok':'verify'}">${e.tag}</span><h3>${esc(e.name)}</h3><p><b>Conditions :</b> ${esc(e.req)}</p><p>${esc(e.out)}</p></div></div>`).join('')}${srcs(E.sources)}</div>`;
 const rv=$('#reveal');if(rv)rv.onclick=()=>{spoil=true;store.set('spoil',true);fin()};
 const out=()=>{const p=predict(sim);$('#result').innerHTML=p.e?`<b class="g" style="font:22px Anton">${esc(p.e.name)}</b><br>${esc(p.e.out)}${p.note?'<br>⚠️ '+esc(p.note):''}`:`<b>Résultat non confirmé.</b> ${esc(p.note)}`};
 out();
 $$('[data-sim]').forEach(s=>s.onchange=()=>{sim[s.dataset.sim]=s.value;store.set('sim',sim);out()});
 $$('[data-path]').forEach(c=>c.onchange=()=>{done[c.dataset.path]=c.checked;store.set('path',done);const k=E.path.filter(p=>done[p[0]]).length;c.closest('.body').querySelector('h3').textContent=`Parcours recommandé · ${k}/${E.path.length}`;c.closest('.body').querySelector('.bar i').style.width=100*k/E.path.length+'%'});
}

/* Plus */
function plus(sub){
 const back='<p><a href="#plus" style="color:var(--orange)">‹ Retour</a></p>';
 if(sub==='indices'){const f=state.my||'tout';
  view.innerHTML=back+`<h2 class="title">Indices <span class="g">&amp; mystères</span></h2><div class="chips">${['tout','trailer','théorie','non résolu','résolu'].map(k=>`<button data-my="${k}" class="${f===k?'on':''}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div>`+
  C.mysteries.filter(m=>f==='tout'||m.kind===f).map(m=>`<article class="card"><div class="body"><div class="row"><span class="tag ${m.kind.split(' ')[0]}">${m.kind}</span><span class="sp"></span>${fav(m.id,'secret',m.title)}</div><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p>${srcs(m.src)}</div></article>`).join('');
  $$('[data-my]').forEach(b=>b.onclick=()=>{state.my=b.dataset.my;plus(sub)});return}
 if(sub==='personnages'){view.innerHTML=back+`<h2 class="title">Les <span class="g">personnages</span></h2>`+['Protagonistes','Histoire'].map(gr=>`<h3>${gr}</h3>`+C.characters.filter(c=>c.group===gr).map(c=>`<article class="card tap" data-char="${c.id}" tabindex="0"><div class="body row" style="flex-wrap:nowrap"><div class="avatar">${esc(c.name[0])}</div><div><h3>${esc(c.spoiler&&!spoil?'Personnage (spoiler)':c.name)}</h3><p class="date">${esc(c.spoiler&&!spoil?'Touche pour révéler':c.role)}</p></div></div></article>`).join('')).join('');return}
 if(sub==='favoris'){const e=Object.entries(favs).sort((a,b)=>b[1].at-a[1].at);
  view.innerHTML=back+`<h2 class="title">Mes <span class="g">favoris</span></h2>`+(e.length?[['news','Actualités'],['glitch','Glitchs'],['secret','Secrets']].map(([k,t])=>{const l=e.filter(x=>x[1].kind===k);if(!l.length)return '';
   return `<h3>${t}</h3>`+l.map(([id,f])=>{const it=find(id);if(k==='news'&&it)return newsCard(it);if(k==='glitch'&&it)return glCard(it);
    const isPlace=C.places.some(p=>p.id===id);return `<article class="card ${isPlace?'tap':''}" ${isPlace?`data-map="${esc(id)}" tabindex="0"`:''}><div class="body"><div class="row"><h3>${esc(f.title)}</h3><span class="sp"></span>${fav(id,k,f.title)}</div><p>${esc(it?.info||it?.text||'')}</p>${!isPlace&&it?.src?srcs(it.src):''}</div></article>`}).join('')}).join(''):'<div class="note">Aucun favori. Touche ♡ sur une actu, un glitch ou un secret.</div>');return}
 if(sub==='reglages'){reglages(back);return}
 view.innerHTML=`<h2 class="title">Plus</h2>`+[['indices','🔎','Indices et mystères','Trailers, théories, découvertes'],['personnages','👥','Personnages','Jason, Lucia et les autres'],['favoris','♥','Favoris',Object.keys(favs).length+' élément(s)'],['reglages','🔔','Notifications et réglages','Alertes, sources, données']].map(([k,i,t,d])=>`<a href="#plus-${k}" style="color:inherit;text-decoration:none"><article class="card tap"><div class="body row" style="flex-wrap:nowrap"><div class="avatar">${i}</div><div><h3>${t}</h3><p class="date">${d}</p></div></div></article></a>`).join('');
}

/* Notifications (Web Push) */
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
async function enablePush(){
 if(window.__noSW)throw new Error('Indisponible dans cet aperçu. Les notifications fonctionnent sur la version publiée en HTTPS (GitHub Pages).');
 if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))throw new Error(standalone()?'Notifications non prises en charge ici (iOS 16.4 ou plus requis).':'Ajoute d’abord l’appli à l’écran d’accueil, puis ouvre-la depuis son icône.');
 if(await Notification.requestPermission()!=='granted')throw new Error('Autorisation refusée. Active-la dans Réglages > Notifications.');
 const reg=await navigator.serviceWorker.ready;
 let cfg=store.get('push',null), sub=await reg.pushManager.getSubscription();
 if(sub&&!cfg){await sub.unsubscribe();sub=null}
 if(!sub){const k=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
  const raw=await crypto.subtle.exportKey('raw',k.publicKey), jwk=await crypto.subtle.exportKey('jwk',k.privateKey);
  sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:new Uint8Array(raw)});
  cfg={publicKey:b64(raw),privateKey:jwk.d,subscription:sub.toJSON()};store.set('push',cfg)}
 return cfg}
function reglages(back){
 const cfg=store.get('push',null), ok=live.sources.filter(s=>s.ok).length;
 view.innerHTML=back+`<h2 class="title">Notifications <span class="g">&amp; réglages</span></h2>
<div class="card"><div class="body"><h3>Alertes actus et glitchs</h3><p>1. Active les notifications ci-dessous.<br>2. Copie la clé affichée.<br>3. Sur GitHub : Settings › Secrets and variables › Actions › New repository secret, nom <b>PUSH_CONFIG</b>.</p>
<button class="btn" id="push">${cfg?'Réafficher ma clé':'Activer les notifications'}</button><div id="pushout"></div>
<p class="date">La clé est personnelle : ne la partage pas. Vérification prévue toutes les 30 minutes, mais GitHub la retarde souvent de plusieurs heures.</p></div></div>
<div class="card"><div class="body"><h3>Sources automatiques</h3><p>${live.generated?`Dernière collecte : ${new Date(live.generated).toLocaleString('fr-FR')} · ${ok}/${live.sources.length} sources joignables`:'La collecte automatique démarre une fois l’appli publiée sur GitHub Pages.'}</p>${live.sources.map(s=>`<p>${s.ok?'🟢':'🔴'} ${esc(s.name)} <span class="date">${s.ok?s.count+' article(s)':'injoignable'}</span></p>`).join('')}</div></div>
<div class="card"><div class="body"><h3>Mes données</h3><p>Favoris, repères et progression restent sur cet iPhone.</p><button class="ghost" id="hide">${spoil?'Masquer à nouveau les spoilers':'Spoilers masqués'}</button><button class="ghost" id="wipe">Effacer mes données</button></div></div>
<p class="date">Application de fan, non affiliée à Rockstar Games ni à Take-Two. Grand Theft Auto est une marque de Take-Two Interactive.</p>`;
 $('#push').onclick=async()=>{const o=$('#pushout');o.textContent='…';try{const c=await enablePush();o.innerHTML=`<textarea readonly id="key">${esc(JSON.stringify(c))}</textarea><button class="ghost" id="copy">Copier la clé</button>`;
   $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#key').value);toast('Clé copiée')}catch{$('#key').select();toast('Sélectionne puis copie')}}}catch(e){o.innerHTML=`<div class="note">${esc(e.message)}</div>`}};
 $('#hide').onclick=()=>{spoil=false;store.set('spoil',false);toast('Spoilers masqués');reglages(back)};
 $('#wipe').onclick=()=>{const w=$('#wipe');if(w.dataset.sure){['favs','pins','path','sim','votes','spoil','seen'].forEach(k=>{try{localStorage.removeItem('gta6.'+k)}catch{}});favs={};spoil=false;['mapcal','mapfix'].forEach(k=>{try{localStorage.removeItem('gta6.'+k)}catch{}});idb('readwrite',x=>x.delete('map')).catch(()=>{});reglages(back);toast('Données effacées')}else{w.dataset.sure=1;w.textContent='Toucher encore pour confirmer'}};
}

/* Feuille, navigation */
let lastFocus=null;
function open_(h){lastFocus=document.activeElement;$('#sheetbody').innerHTML=h;const s=$('#sheet');s.hidden=false;$('.panel',s).scrollTop=0;document.body.style.overflow='hidden';$('.close',s).focus({preventScroll:true})}
function close_(){$('#sheet').hidden=true;document.body.style.overflow='';lastFocus?.focus?.({preventScroll:true})}
$('#sheet .close').onclick=close_;$('#sheet .back').onclick=close_;
function render(){
 drawing++;close_();if(map){map.remove();map=null}
 const [t,sub]=(location.hash.slice(1)||'actus').split('-'), tab={actus,glitchs,carte,fin,plus:()=>plus(sub)}[t]?t:'actus';
 $$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));
 view.style.animation='none';view.offsetHeight;view.style.animation='';
 ({actus,glitchs,carte,fin,plus:()=>plus(sub)})[tab]();
}
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-fav]');if(f){e.preventDefault();e.stopPropagation();toggleFav(f);return}
 const v=e.target.closest('[data-vote]');if(v){const all=votes();all[v.dataset.id]=v.dataset.vote;store.set('votes',all);const g=C.glitches.find(x=>x.id===v.dataset.id);openGlitch(g);toast('Noté sur cet iPhone');return}
 const m=e.target.closest('[data-map]');if(m){state.focus=m.dataset.map;location.hash==='#carte'?render():location.hash='carte';return}
 if(e.target.closest('a'))return;
 const g=e.target.closest('[data-gl]');if(g){openGlitch(C.glitches.find(x=>x.id===g.dataset.gl));return}
 const c=e.target.closest('[data-char]');if(c){const p=C.characters.find(x=>x.id===c.dataset.char);const show=()=>open_(`<div class="avatar">${esc(p.name[0])}</div><h2 class="title">${esc(p.name)}</h2><p class="date">${esc(p.role)}${p.actor?' · interprété par '+esc(p.actor):''}</p><p>${esc(p.desc)}</p>${srcs(p.src)}`);
  if(p.spoiler&&!spoil){open_(`<h2 class="title">Spoiler</h2><p>Cette fiche révèle un élément de l’histoire.</p><button class="btn" id="ok">Afficher</button>`);$('#ok').onclick=show}else show()}
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close_();if(e.key==='Enter'&&e.target.matches('.tap'))e.target.click()});
window.addEventListener('hashchange',()=>{render();scrollTo(0,0)});

async function load(manual){
 const btn=$('#refresh');btn.classList.add('spin');
 try{const r=await fetch('data/live.json',{cache:'no-store'});if(!r.ok)throw 0;const d=await r.json();if(!Array.isArray(d.items))throw 0;
  const before=live.generated;live=d;
  if(d.generated){const seen=store.get('seen',null), ids=d.items.map(i=>i.id);const fresh=seen?ids.filter(i=>!seen.includes(i)).length:0;store.set('seen',ids.slice(0,400));
   $('#sync').textContent='Mis à jour '+new Date(d.generated).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
   if(fresh)toast(`🔔 ${fresh} nouveauté(s) depuis ta dernière visite`);else if(manual)toast('Tu es à jour')}
  else if(manual)toast('Flux automatique pas encore actif');
  const t=location.hash.slice(1)||'actus';if(d.generated&&d.generated!==before&&['actus','glitchs'].includes(t)&&$('#sheet').hidden&&document.activeElement?.id!=='q')render()
 }catch{if(manual)toast('Hors connexion : dernières données affichées')}
 btn.classList.remove('spin')}
$('#refresh').onclick=()=>load(true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{window.__noSW=true});else window.__noSW=true;
window.__predict=predict;
render();load();
})();
