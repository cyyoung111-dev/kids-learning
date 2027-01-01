// Real Chrome transition from deployed v0.145: no restart or cache clearing is allowed.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),os=require('node:os');
const {chromium}=require('playwright');const old=path.resolve(process.argv[2]||'baseline-v145'),fresh=__dirname;
const releaseVersion=dir=>Number(fs.readFileSync(path.join(dir,'index.html'),'utf8').match(/name="learning-build" content="v0\.(\d+)"/)?.[1]);const previousVersion=releaseVersion(old),candidateVersion=releaseVersion(fresh);assert.equal(previousVersion,145);assert(Number.isInteger(candidateVersion)&&candidateVersion>previousVersion,'candidate must be newer than deployed baseline');assert(fs.readFileSync(path.join(old,'sw.js'),'utf8').includes("+'v"+previousVersion+"'"));assert(fs.readFileSync(path.join(fresh,'sw.js'),'utf8').includes("+'v"+candidateVersion+"'"));
let root=old, mixed=false,mixedHits=0;
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':url.pathname.endsWith('/sw.js')?'no-store':'public, max-age=600'});if(mixed&&root===fresh&&url.pathname==='/cloud-family.js'){mixedHits++;res.end(fs.readFileSync(path.join(old,'cloud-family.js')))}else res.end(fs.readFileSync(file))}catch{res.writeHead(404);res.end()}});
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
  // Existing version sets a synthetic PIN. The new release must unlock with
  // that exact same PIN without changing the protected hash or learning data.
  await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.locator('#pin-new').fill('024680');await p.locator('#pin-repeat').fill('024680');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();await p.getByRole('button',{name:'아이 화면으로',exact:true}).click();
  const originalPinRecord=await p.evaluate(()=>localStorage.getItem(parentLockKey));assert(originalPinRecord);
  await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});
  await p.getByRole('button',{name:'내 캐릭터 꾸미기'}).click();await p.getByRole('button',{name:'여우',exact:true}).click();
  await p.getByRole('button',{name:'놀이 학습',exact:true}).click();await p.getByRole('button',{name:'그림 놀이 시작'}).click();
  const oldPre=await p.evaluate(()=>preschoolSession.ids.slice());
  await p.getByRole('button',{name:await p.evaluate(()=>preschoolCurrent().opts[preschoolCurrent().answer]),exact:true}).click();
  await p.getByRole('button',{name:'다음 놀이'}).click();await p.getByRole('button',{name:'쉬기',exact:true}).click();
  await p.locator('.profile-card[data-profile="primary"]').click();await p.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor({state:'visible'});
  await p.getByRole('button',{name:'오늘의 학습',exact:true}).click();
  await p.locator('#child-diary').click();await p.locator('#diary-text').fill('저장한 일기 원본');await p.getByRole('button',{name:'일기 저장',exact:true}).click();
  await p.locator('#diary-text').fill('업데이트 전 일기 임시 입력');await p.getByRole('button',{name:'오늘의 학습',exact:true}).click();

  await p.getByRole('button',{name:'단원별 연습',exact:true}).click();await p.getByRole('button',{name:'한자 어휘 자유학습',exact:true}).click();const oldHanja=await p.evaluate(()=>JSON.stringify(practiceSession.qs));assert(await p.evaluate(()=>verifiedHanja73(current)));await p.locator('#answer').fill('한자 임시 입력');await p.getByRole('button',{name:'학습 나가기',exact:true}).click();await p.getByRole('button',{name:'오늘의 학습',exact:true}).click();
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();await p.locator('#answer').fill('12345');
  const protectedData=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>/^(learning-v1(?:-secondary)?|learning-draft-v1:.*|learning-practice-v1:.*)$/.test(k)).sort().map(k=>[k,localStorage.getItem(k)])));
  const original=await protectedData();assert(Object.values(original).some(x=>x.includes('12345')));assert(Object.values(original).some(x=>x.includes('저장한 일기 원본')));assert(Object.values(original).some(x=>x.includes('업데이트 전 일기 임시 입력')));
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.145"]').count(),1);
  const originalLongterm=await p.evaluate(async()=>{const copy=await writeLongtermCopy(familyBackupLatest(),null);return {revision:copy.revision,sha256:copy.sha256}});
  const peer=await c.newPage();await peer.goto(url);await peer.waitForFunction(()=>!!navigator.serviceWorker.controller);
  root=fresh;mixed=true;await p.getByRole('button',{name:'업데이트 확인'}).click();
  const deadline=Date.now()+20000;while(!mixedHits&&Date.now()<deadline)await new Promise(r=>setTimeout(r,100));assert(mixedHits>0,'mixed asset was not served');
  await p.waitForFunction(async version=>{const r=await navigator.serviceWorker.getRegistration();return !r.installing&&!r.waiting&&!(await caches.keys()).some(k=>k.endsWith(':v'+version))&&(await caches.keys()).some(k=>k.endsWith(':v145'))},candidateVersion,{timeout:20000});
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.145"]').count(),1);assert.deepEqual(await protectedData(),original);
  console.log('Mixed-release actual SW test: stale cloud-family.js rejected, candidate cache removed, old controller and profile records preserved.');
  mixed=false;await p.getByRole('button',{name:'업데이트 확인'}).click();await p.getByRole('button',{name:'새 버전 적용'}).waitFor({timeout:30000});
  await p.getByRole('button',{name:'새 버전 적용'}).click();await p.getByText('다른 배움탐험 탭이 열려 있어요.',{exact:false}).waitFor();
  assert.equal(await p.locator('meta[name="learning-build"][content="v0.145"]').count(),1);
  await peer.close();await p.getByRole('button',{name:'새 버전 적용'}).click();
  await p.locator('meta[name="learning-build"][content="v0.'+candidateVersion+'"]').waitFor({state:'attached',timeout:20000});
  assert.deepEqual(await protectedData(),original);
  assert.deepEqual(await p.evaluate(async()=>{const copy=await readLongtermCopy();return {revision:copy.revision,sha256:copy.sha256}}),originalLongterm);
  assert.equal(await p.evaluate(()=>segmentedEnabled()),false);
  await p.waitForFunction(async version=>{const keys=await caches.keys();return keys.some(k=>k.endsWith(':v'+version))&&!keys.some(k=>k.endsWith(':v145'))&&!keys.some(k=>k.endsWith(':v144'))},candidateVersion);
  assert.equal(await p.evaluate(()=>plan().version),28); // previously attempted v125 plan remains locked
  assert.equal(await p.evaluate(()=>localStorage.getItem(parentLockKey)),originalPinRecord);
  await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.locator('#pin-login').fill('024680');await p.getByRole('button',{name:'잠금 해제',exact:true}).click();await p.locator('#parent-nav').waitFor({state:'visible'});assert.equal(await p.evaluate(()=>localStorage.getItem(parentLockKey)),originalPinRecord);
  await p.getByRole('button',{name:'아이 화면으로',exact:true}).click();assert.deepEqual(await protectedData(),original);

  await p.getByRole('button',{name:'단원별 연습',exact:true}).click();await p.getByRole('button',{name:'한자 어휘 이어 하기',exact:true}).click();assert.equal(await p.evaluate(()=>JSON.stringify(practiceSession.qs)),oldHanja);assert(await p.evaluate(()=>verifiedHanja73(current)));assert.equal(await p.locator('#answer').inputValue(),'한자 임시 입력');await p.getByRole('button',{name:'학습 나가기',exact:true}).click();await p.getByRole('button',{name:'오늘의 학습',exact:true}).click();
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();assert.equal(await p.locator('#answer').inputValue(),'12345');
  await p.getByRole('button',{name:'용돈기입장'}).click();assert.match(await p.locator('#allowance-summary').innerText(),/3,000원/);
  assert.equal(await p.evaluate(()=>profileCharacter('secondary')),2);
  await p.locator('.profile-card[data-profile="secondary"]').click();
  await p.getByRole('button',{name:'그림 놀이 이어하기'}).click();
  assert.deepEqual(await p.evaluate(()=>preschoolSession.ids),oldPre);assert.equal(await p.evaluate(()=>preschoolSession.index),1);
  await p.getByRole('button',{name:await p.evaluate(()=>preschoolCurrent().opts[preschoolCurrent().answer]),exact:true}).click();
  assert.equal(await p.getByRole('button',{name:'건너뛰기'}).isVisible(),false);await p.getByRole('button',{name:'다음 놀이',exact:true}).click();for(let i=2;i<5;i++)await p.getByRole('button',{name:'건너뛰기'}).click();
  assert.deepEqual(await p.evaluate(()=>state.preschoolParticipation[today()].daily),['number','korean']);
  assert.equal(await p.evaluate(()=>state.preschoolDays.length),1);
  console.log('Actual v0.145 -> v0.'+candidateVersion+' button upgrade: competing tab blocked; one click; new cache, original plan, two profiles, draft, history, allowance and v129 uncompleted Hanja exact preservation verified.');
 }finally{if(c)await c.close();fs.rmSync(profile,{recursive:true,force:true});await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});

