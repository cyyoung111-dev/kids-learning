const PREFIX='kids-learning:'+self.registration.scope+':',CACHE=PREFIX+'v37';
const ASSETS=['./','./index.html','./install.js','./drafts.js','./question-art.js','./diagnostic.js','./preschool.js','./voice.js','./parent-lock.js','./manifest.webmanifest','./style.css','./content.js','./engine.js','./allowance.js','./storage.js','./history.js','./app.js','./reflection.js','./practice.js','./questions.js','./games.js','./parent.js','./icon-192.png','./icon-512.png', './ASSET_CREDITS.md', './assets/jupiter.webp', './assets/rainbow.webp', './assets/coral.webp', './assets/jikji.webp', './assets/voyager.webp', './assets/woodblocks.webp', './assets/jeju.webp', './assets/cheomseongdae.webp', './assets/bees.webp', './assets/1F331.svg', './assets/1F430.svg', './assets/1F431.svg', './assets/1F43B.svg', './assets/1F989.svg', './assets/1F98A.svg', './assets/earth.webp', './assets/hunminjeongeum.webp', './assets/hwaseong.webp', './assets/kimjang.webp', './assets/moon.webp', './assets/water.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE).then(async c=>{if(e.request.mode==='navigate')return await c.match('./index.html')||fetch(e.request);return await c.match(e.request)||fetch(e.request)}))});

// Only the requesting app may activate a fully cached waiting version.
self.addEventListener('message',e=>{
 if(e.data?.type!=='APPLY_UPDATE'||!e.source||!e.ports[0])return;
 e.waitUntil((async()=>{
  const reply=e.ports[0];
  try{
   const peers=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(self.registration.scope)&&c.id!==e.source.id);
   if(peers.length){reply.postMessage({status:'other-tabs'});return}
   reply.postMessage({status:'activating'});
   await self.skipWaiting();
  }catch{reply.postMessage({status:'failed'})}
 })());
});
