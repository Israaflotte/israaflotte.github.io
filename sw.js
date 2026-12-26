const C='fleet-mobile-v56';
const A=['./','./index.html','./app.js','./theme.js','./ar.js','./lib/supabase.js','./lib/qrcode.js','./lib/jsQR.js','./ocr1/km-worker2.js','./manifest.webmanifest','./lib/xlsx.full.min.js','./lib/jspdf.umd.min.js','./lib/jspdf.plugin.autotable.min.js','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/icon-180.png','./fonts/inter.woff2','./fonts/inter-500.ttf','./fonts/inter-700.ttf','./fonts/inter-800.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='km-ocr1').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cl=res.clone();caches.open(e.request.url.includes('/ocr1/')?'km-ocr1':C).then(c=>c.put(e.request,cl))}return res
  }).catch(()=>caches.match('./index.html'))));
});

self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'Fleet Control',{body:d.body||'',icon:'./icons/icon-192.png',badge:'./icons/badge-96.png',tag:d.tag||'fleet-alertes',renotify:true,lang:d.lang||'fr',dir:'auto',actions:d.tag?[]:[{action:'rap',title:'Rapport A4'}],data:{go:d.go||'home'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const g=e.action==='rap'?'rap':(e.notification.data&&e.notification.data.go)||'home';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{for(const c of l){try{await c.focus();c.postMessage({go:g});return}catch(x){}}
    return clients.openWindow('./?go='+g)}))});
