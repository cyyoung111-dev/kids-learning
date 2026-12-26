// Isolated genuine v17 -> v18 cache transition using the immutable deployed baseline checkout.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const old=path.resolve(process.argv[2]||'baseline-v17'),fresh=__dirname;
assert(fs.readFileSync(path.join(old,'sw.js'),'utf8').includes("+'v17'"));
let root=old;
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{
 const url=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));
 if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile())throw Error();
 res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':url.pathname.endsWith('/sw.js')?'no-store':'public, max-age=600'});res.end(fs.readFileSync(file));
 }catch{res.writeHead(404);res.end()}})
;(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/';
 const b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try{
  const c=await b.newContext();let p=await c.newPage();
  await p.goto(url);await p.evaluate(async()=>{await navigator.serviceWorker.ready});await p.reload();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();await p.locator('#answer').fill(await p.evaluate(()=>current.answer));await p.getByRole('button',{name:'확인',exact:true}).click();
  const original=await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')));
  assert.equal(await p.getByRole('button',{name:'용돈기입장'}).count(),0);
  root=fresh;
  await p.evaluate(async()=>{(await navigator.serviceWorker.getRegistration()).update()});
  await p.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting);
  assert.equal(await p.getByRole('button',{name:'용돈기입장'}).count(),0); // old tab never mixes assets
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),original.history);
  await p.close();
  // All controlled clients are closed. Wait for the new worker's activation to
  // complete before opening the next app window; opening immediately can keep
  // the previous service worker alive with a new client.
  const deadline=Date.now()+20000;
  let activated=false;
  while(Date.now()<deadline&&!activated){
   for(const w of c.serviceWorkers()){
    try{activated=await w.evaluate(async()=>{const keys=await caches.keys();return self.registration.active?.state==='activated'&&keys.some(k=>k.endsWith(':v18'))&&!keys.some(k=>k.endsWith(':v17'))})}catch{}
    if(activated)break;
   }
   if(!activated)await new Promise(r=>setTimeout(r,250));
  }
  assert(activated,'new service worker did not activate after all app clients closed');
  p=await c.newPage();await p.goto(url);await p.getByRole('button',{name:'용돈기입장'}).waitFor();
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),original.history);
  const keys=await p.evaluate(()=>caches.keys());
  assert(keys.some(k=>k.endsWith(':v18')));assert(!keys.some(k=>k.endsWith(':v17')));
  await p.getByRole('button',{name:'용돈기입장'}).click();assert.match(await p.locator('#allowance-summary').innerText(),/0원/);
  await c.close();console.log('v17 -> v18 actual Chrome service-worker upgrade: old tab remains old; new assets, cache and original learning history verified.');
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
