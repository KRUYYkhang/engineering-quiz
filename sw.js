// Network first, so updates arrive at once; the saved copy is used offline.
addEventListener('install',e=>e.waitUntil(caches.open('stj-quiz').then(c=>c.add('./')).then(()=>skipWaiting())));
addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open('stj-quiz').then(c=>c.put('./',copy)))}return r}).catch(()=>caches.match('./')));
});
