// Isolated genuine v24 -> v25 cache transition using the immutable deployed baseline checkout.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const os=require('node:os');
const old=path.resolve(process.argv[2]||'baseline-v24'),fresh=__dirname;
assert(fs.readFileSync(path.join(old,'sw.js'),'utf8').includes("+'v24'"));
let root=old;
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{
 const url=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));
 if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile())throw Error();
 if(url.pathname.endsWith('/sw.js'))console.log('SW served',root===old?'v24':'v25');
 res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':url.pathname.endsWith('/sw.js')?'no-store':'public, max-age=600'});res.end(fs.readFileSync(file));
 }catch{res.writeHead(404);res.end()}})
;(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/';
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'learning-upgrade-'));
 const options={headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})};
 let c;
 try{
  c=await chromium.launchPersistentContext(profile,options);
  await c.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  let p=c.pages()[0]||await c.newPage();
  await p.goto(url);await p.evaluate(async()=>{await navigator.serviceWorker.ready});await p.reload();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();await p.locator('#answer').fill(await p.evaluate(()=>current.answer));await p.getByRole('button',{name:'확인',exact:true}).click();
  await p.getByRole('button',{name:'용돈기입장'}).click();await p.locator('#allowance-amount').fill('3000');await p.getByRole('button',{name:'기록 추가'}).click();
  const original=await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')));
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.25"]').count(),0);
  root=fresh;
  await p.evaluate(async()=>{await (await navigator.serviceWorker.getRegistration()).update()});
  let prepared=false;const installDeadline=Date.now()+20000;
  while(Date.now()<installDeadline&&!prepared){
   const status=await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration(),keys=await caches.keys(),key=keys.find(k=>k.endsWith(':v25'));let hasNew=false;if(key){const cache=await caches.open(key),html=await cache.match('./index.html');hasNew=!!html&&(await html.text()).includes('content="v0.25"')}return {waiting:r?.waiting?.state,installing:r?.installing?.state,keys,hasNew}});
   console.log('Install status',JSON.stringify(status));
   prepared=status.waiting==='installed'&&status.hasNew;
   if(!prepared)await new Promise(r=>setTimeout(r,300));
  }
  assert(prepared,'v25 worker must be fully installed and its actual new HTML cached before exit');
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.25"]').count(),0); // old tab never mixes assets
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),original.history);
  // Restart the actual browser with the same disk profile. Closing a single
  // Playwright page did not establish activation in the earlier headless run.
  await c.close();c=null;
  c=await chromium.launchPersistentContext(profile,options);
  p=c.pages()[0]||await c.newPage();await p.goto(url);
  const deadline=Date.now()+20000;
  while(!await p.locator('meta[name="learning-build"][content="v0.25"]').count()&&Date.now()<deadline){
   const status=await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();return {active:r?.active?.state,waiting:r?.waiting?.state,keys:await caches.keys()}});
   console.log('Restart state',status);
   // Leave scope completely before navigating back, so no old app client remains.
   await p.goto('about:blank');await new Promise(r=>setTimeout(r,500));await p.goto(url);
  }
  await p.locator('meta[name="learning-build"][content="v0.25"]').waitFor({state:'attached',timeout:2000});
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),original.history);
  const keys=await p.evaluate(()=>caches.keys());
  assert(keys.some(k=>k.endsWith(':v25')));assert(!keys.some(k=>k.endsWith(':v24')));
  await p.getByRole('button',{name:'용돈기입장'}).click();assert.match(await p.locator('#allowance-summary').innerText(),/3,000원/);assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).allowance),original.allowance);
  p.on('dialog',d=>d.accept());await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.getByRole('heading',{name:'보호자 PIN 최초 설정'}).waitFor();assert(await p.locator('#parent-nav').isHidden());
  await c.close();c=null;console.log('v24 -> v25 actual Chrome service-worker upgrade: old tab remains old; new assets, cache and original learning history verified.');
 }finally{if(c)await c.close();fs.rmSync(profile,{recursive:true,force:true});await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
