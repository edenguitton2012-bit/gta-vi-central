const V='gta6-v1';
const SHELL=['./','index.html','app.css','app.js','data/content.js','data/live.json','manifest.webmanifest','vendor/leaflet.js','vendor/leaflet.css','vendor/Anton-Regular.ttf','vendor/Poppins-Regular.ttf','vendor/Poppins-Bold.ttf','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Réseau d'abord (contenu toujours frais), cache en secours hors ligne
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,copy)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 e.waitUntil(self.registration.showNotification(d.title||'GTA VI CENTRAL',{body:d.body||'Nouveauté disponible',icon:'icons/icon-192.png',data:{hash:d.hash||'#actus'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const target=new URL('./'+(e.notification.data?.hash||''),self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{if(l[0]){try{await l[0].navigate(target)}catch{}return l[0].focus()}return clients.openWindow(target)}))});
