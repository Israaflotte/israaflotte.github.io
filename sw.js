const C='fleet-mobile-v15';
const A=['./','./index.html','./app.js','./theme.js','./lib/supabase.js','./lib/qrcode.js','./lib/jsQR.js','./manifest.webmanifest','./lib/xlsx.full.min.js','./lib/jspdf.umd.min.js','./lib/jspdf.plugin.autotable.min.js','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/icon-180.png','./fonts/inter.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res
  }).catch(()=>caches.match('./index.html'))));
});
