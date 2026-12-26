// Isolated genuine v25 -> v26 cache transition using the immutable deployed baseline checkout.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const os=require('node:os');
const old=path.resolve(process.argv[2]||'baseline-v25'),fresh=__dirname;
assert(fs.readFileSync(path.join(old,'sw.js'),'utf8').includes("+'v25'"));
let root=old;
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{
 const url=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));
 if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile())throw Error();
 if(url.pathname.endsWith('/sw.js'))console.log('SW served',root===old?'v25':'v26');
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
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.26"]').count(),0);
  root=fresh;
  await p.evaluate(async()=>{await (await navigator.serviceWorker.getRegistration()).update()});
  let prepared=false;const installDeadline=Date.now()+20000;
  while(Date.now()<installDeadline&&!prepared){
   const status=await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration(),keys=await caches.keys(),key=keys.find(k=>k.endsWith(':v26'));let hasNew=false;if(key){const cache=await caches.open(key),html=await cache.match('./index.html');hasNew=!!html&&(await html.text()).includes('content="v0.26"')}return {waiting:r?.waiting?.state,installing:r?.installing?.state,keys,hasNew}});
   console.log('Install status',JSON.stringify(status));
   prepared=status.waiting==='installed'&&status.hasNew;
   if(!prepared)await new Promise(r=>setTimeout(r,300));
  }
  assert(prepared,'v26 worker must be fully installed and its actual new HTML cached before exit');
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.26"]').count(),0); // old tab never mixes assets
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),original.history);
  // Restart the actual browser with the same disk profile. Closing a single
  // Playwright page did not establish activation in the earlier headless run.
  await c.close();c=null;
  c=await chromium.launchPersistentContext(profile,options);
  p=c.pages()[0]||await c.newPage();await p.goto(url);
  const deadline=Date.now()+20000;
  while(!await p.locator('meta[name="learning-build"][content="v0.26"]').count()&&Date.now()<deadline){
   const status=await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();return {active:r?.active?.state,waiting:r?.waiting?.state,keys:await caches.keys()}});
   console.log('Restart state',status);
   // Leave scope completely before navigating back, so no old app client remains.
   await p.goto('about:blank');await new Promise(r=>setTimeout(r,500));await p.goto(url);
  }
  await p.locator('meta[name="learning-build"][content="v0.26"]').waitFor({state:'attached',timeout:2000});
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),original.history);
  const keys=await p.evaluate(()=>caches.keys());
  assert(keys.some(k=>k.endsWith(':v26')));assert(!keys.some(k=>k.endsWith(':v25')));
  await p.getByRole('button',{name:'용돈기입장'}).click();assert.match(await p.locator('#allowance-summary').innerText(),/3,000원/);assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).allowance),original.allowance);
  p.on('dialog',d=>d.accept());await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.getByRole('heading',{name:'보호자 PIN 최초 설정'}).waitFor();assert(await p.locator('#parent-nav').isHidden());
  // Profile cards are available without parent access; appearance is separate per child.
  await p.locator('.profile-card[data-profile="secondary"]').click();
  await p.waitForFunction(()=>activeProfile==='secondary');
  await p.getByRole('button',{name:'내 캐릭터 꾸미기'}).click();
  await p.getByRole('button',{name:'여우',exact:true}).click();
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1-secondary')).profileCharacter),2);
  await p.locator('.profile-card[data-profile="primary"]').click();await p.waitForFunction(()=>activeProfile==='primary');
  assert.equal(await p.evaluate(()=>profileCharacter('primary')),1);
  assert.equal(await p.evaluate(()=>profileCharacter('secondary')),2);
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),original.history);
  // Load real licensed images and verify browser decoding.
  await p.evaluate(()=>{document.querySelector('#app').innerHTML='<div id="question-art"></div>';renderQuestionArt({contentId:'hwaseong',q:'화성'},'문해력')});
  await p.locator('#question-art img').waitFor();
  await p.waitForFunction(()=>document.querySelector('#question-art img').naturalWidth>0);
  await p.getByRole('button',{name:'오늘의 학습'}).click();
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();
  await p.locator('#answer').fill('12345');
  const withDraft=await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('learning-draft-v1:')).map(k=>[k,localStorage.getItem(k)])));
  assert(Object.values(withDraft).some(x=>x.includes('12345')));
  const later=fs.mkdtempSync(path.join(os.tmpdir(),'learning-next-'));
  try{
   for(const name of fs.readdirSync(fresh)){if(name==='node_modules'||name.startsWith('.')||name.startsWith('baseline-'))continue;fs.cpSync(path.join(fresh,name),path.join(later,name),{recursive:true})}
   for(const [name,from,to] of [['sw.js',"+'v26'","+'v27-test'"],['index.html','content="v0.26"','content="v0.27-test"']]){const f=path.join(later,name);fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(from,to))}
   const peer=await c.newPage();await peer.goto(url);await peer.waitForFunction(()=>!!navigator.serviceWorker.controller);
   root=later;
   await p.getByRole('button',{name:'업데이트 확인'}).click();
   await p.getByRole('button',{name:'새 버전 적용'}).waitFor({timeout:20000});
   await p.getByRole('button',{name:'새 버전 적용'}).click();
   await p.getByText('다른 배움탐험 탭이 열려 있어요.',{exact:false}).waitFor();
   assert.equal(await p.locator('meta[name="learning-build"][content="v0.26"]').count(),1);
   await peer.close();
   await p.getByRole('button',{name:'새 버전 적용'}).click();
   await p.locator('meta[name="learning-build"][content="v0.27-test"]').waitFor({state:'attached',timeout:20000});
   assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),original.history);
   assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).allowance),original.allowance);
   const remaining=await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('learning-draft-v1:')).map(k=>[k,localStorage.getItem(k)])));
   assert.deepEqual(remaining,withDraft);
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1-secondary')).profileCharacter),2);
   const cacheKeys=await p.evaluate(()=>caches.keys());assert(cacheKeys.some(x=>x.endsWith(':v27-test')));assert(!cacheKeys.some(x=>x.endsWith(':v26')));
   console.log('Explicit update button: other tab blocked; one-click activation; new real cache; draft, history, allowance and both personas preserved.');
  }finally{fs.rmSync(later,{recursive:true,force:true})}
  await c.close();c=null;console.log('v25 -> v26 actual Chrome service-worker upgrade: old tab remains old; new assets, cache and original learning history verified.');
 }finally{if(c)await c.close();fs.rmSync(profile,{recursive:true,force:true});await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
