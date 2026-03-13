const CACHE_NAME='qcm-cycle-superieur-ena-v1';
const FONTS_CACHE='qcm-cycle-superieur-ena-fonts-v1';
const FILES=[
'./',
'./accueil_cycle_superieur.html',
'./Cycle_superieur_ENA_-2014-2015-_QCM.html',
'./Cycle_superieur_ENA_-2016-2017-_QCM.html',
'./Cycle_superieur_ENA_-2017-2018-_QCM.html',
'./Cycle_superieur_ENA_-2018-2019-_QCM.html',
'./Cycle_superieur_ENA_-2019-2020-_QCM.html',
'./Cycle_superieur_ENA_-2020-2021-_QCM.html',
'./Cycle_superieur_ENA_-2021-2022-_QCM.html',
'./Cycle_superieur_ENA_-2022-2023-_QCM.html',
'./Cycle_superieur_ENA_-2023-2024-_QCM.html',
'./Cycle_superieur_ENA_-2024-2025-_QCM.html',
'./Cycle_superieur_ENA_-2025-2026-_QCM.html',
'./imprimer_cycle_superieur.html'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{const V=[CACHE_NAME,FONTS_CACHE];e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(k=>!V.includes(k)).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open(FONTS_CACHE).then(async c=>{const r=await c.match(e.request);if(r)return r;const n=await fetch(e.request);if(n&&n.status===200)c.put(e.request,n.clone());return n;}));return;}e.respondWith(fetch(e.request).then(r=>{if(r&&r.status===200){const cl=r.clone();caches.open(CACHE_NAME).then(c=>c.put(e.request,cl));}return r;}).catch(()=>caches.match(e.request)));});
