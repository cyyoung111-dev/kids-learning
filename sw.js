const PREFIX='kids-learning:'+self.registration.scope+':',CACHE=PREFIX+'v20';
const ASSETS=['./','./index.html','./install.js','./drafts.js','./question-art.js','./manifest.webmanifest','./style.css','./content.js','./engine.js','./allowance.js','./storage.js','./history.js','./app.js','./practice.js','./questions.js','./games.js','./parent.js','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE).then(async c=>{if(e.request.mode==='navigate')return await c.match('./index.html')||fetch(e.request);return await c.match(e.request)||fetch(e.request)}))});
