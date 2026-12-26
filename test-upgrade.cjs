// Real Chrome transition from deployed v0.39: no restart or cache clearing is allowed.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),os=require('node:os');
const {chromium}=require('playwright');const old=path.resolve(process.argv[2]||'baseline-v39'),fresh=__dirname;
assert(fs.readFileSync(path.join(old,'sw.js'),'utf8').includes("+'v39'"));
let root=old;
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':url.pathname.endsWith('/sw.js')?'no-store':'public, max-age=600'});res.end(fs.readFileSync(file))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/';
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'learning-upgrade-'));let c;
 try{
  c=await chromium.launchPersistentContext(profile,{headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
  await c.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const p=c.pages()[0]||await c.newPage();p.on('dialog',d=>d.accept());await p.goto(url);await p.evaluate(async()=>{await navigator.serviceWorker.ready});await p.reload();
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();await p.locator('#answer').fill(await p.evaluate(()=>current.answer));await p.getByRole('button',{name:'확인',exact:true}).click();
  await p.getByRole('button',{name:'용돈기입장'}).click();await p.locator('#allowance-amount').fill('3000');await p.getByRole('button',{name:'기록 추가'}).click();
  await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});
  await p.getByRole('button',{name:'내 캐릭터 꾸미기'}).click();await p.getByRole('button',{name:'여우',exact:true}).click();
  await p.locator('.profile-card[data-profile="primary"]').click();await p.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor({state:'visible'});
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();await p.locator('#answer').fill('12345');
  const protectedData=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>/^(learning-v1(?:-secondary)?|learning-draft-v1:.*)$/.test(k)).sort().map(k=>[k,localStorage.getItem(k)])));
  const original=await protectedData();assert(Object.values(original).some(x=>x.includes('12345')));
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.39"]').count(),1);
  const peer=await c.newPage();await peer.goto(url);await peer.waitForFunction(()=>!!navigator.serviceWorker.controller);
  root=fresh;await p.getByRole('button',{name:'업데이트 확인'}).click();await p.getByRole('button',{name:'새 버전 적용'}).waitFor({timeout:20000});
  await p.getByRole('button',{name:'새 버전 적용'}).click();await p.getByText('다른 배움탐험 탭이 열려 있어요.',{exact:false}).waitFor();
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.39"]').count(),1);
  await peer.close();await p.getByRole('button',{name:'새 버전 적용'}).click();
  await p.locator('meta[name="learning-build"][content="v0.40"]').waitFor({state:'attached',timeout:20000});
  assert.deepEqual(await protectedData(),original);
  const keys=await p.evaluate(()=>caches.keys());assert(keys.some(k=>k.endsWith(':v40')));assert(!keys.some(k=>k.endsWith(':v39')));
  assert.equal(await p.evaluate(()=>plan().version),17); // previously attempted today remains old plan
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();assert.equal(await p.locator('#answer').inputValue(),'12345');
  await p.getByRole('button',{name:'용돈기입장'}).click();assert.match(await p.locator('#allowance-summary').innerText(),/3,000원/);
  assert.equal(await p.evaluate(()=>profileCharacter('secondary')),2);
  console.log('Actual v0.39 -> v0.40 button upgrade: competing tab blocked; one click; new cache, original plan, two profiles, draft, history and allowance exact preservation verified.');
 }finally{if(c)await c.close();fs.rmSync(profile,{recursive:true,force:true});await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
