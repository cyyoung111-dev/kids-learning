// Actual native Chrome IndexedDB + localStorage, synthetic records only.
// No remote API, secrets, or real child records.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');const root=__dirname;
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'}),errors=[];
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
 const ready=async(page)=>page.waitForFunction(()=>typeof archiveBootPending==='boolean'&&!archiveBootPending&&typeof state==='object');
 const fingerprint=page=>page.evaluate(()=>JSON.stringify(segmentedSource(familyBackupLatest())));
 try{
  await p.goto(url);await ready(p);
  const seeded=await p.evaluate(()=>{
   const x=familyBackupLatest(),old=state;
   const y=new Date(),entry=y.getFullYear()-(y.getMonth()<2?1:0)-1;
   state=freshProfile();state.config={entryYear:entry,weekday:25,weekend:25,days:Array(7).fill(25)};
   const sample=buildLearningPlan('2026-09-01');
   for(let i=0;i<32;i++){const day=new Date(Date.UTC(2026,8,1+i)).toISOString().slice(0,10),q=JSON.parse(JSON.stringify(sample));q.answers={};for(const k of Object.keys(q.questions)){q.answers[k]={first:true,last:true,attempts:1,actual:day,stage:5,due:null,reviewed:day,needsReview:false,ever:true};recordAttempt(state,{day,assigned:day,subject:k.split(':')[0],unit:q.questions[k].unit,mode:'daily',ok:true})}state.records[day]=q}
   state.diagnostic=scoreDiagnostic(2,Array(15).fill(true),today());state.stars=40;
   x.profiles.primary={...state,profile:'primary'};x.profiles.secondary={...freshProfile(),profile:'secondary',stars:3,profileCharacter:2};
   state=old;replaceFamily(x);writeDraft('secondary','market',{change:'둘째 임시 입력'});
   return {size:2*localStorage.getItem(profileKey('primary')).length,days:Object.keys(x.profiles.primary.records).length}
  });
  assert(seeded.size>1024*1024&&seeded.days===32);await p.reload();await ready(p);
  await p.waitForFunction(()=>kidsAutoPresence);
  await p.getByRole('button',{name:'부모 모드',exact:true}).click();
  await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');
  await p.getByRole('button',{name:'PIN 설정',exact:true}).click();
  await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();
  await p.getByRole('button',{name:'부모 설정',exact:true}).click();await p.locator('[data-settings-tab130=storage]').click();
  const before=await fingerprint(p),pin=await p.evaluate(()=>localStorage.getItem('learning-parent-lock-v1'));
  await p.getByRole('button',{name:'이 자녀 장기 저장 사용',exact:true}).click();
  await p.waitForFunction(()=>archiveProfileEnabled('primary')&&!archiveManualBusy);
  assert.equal(await fingerprint(p),before);
  const small=await p.evaluate(()=>localStorage.getItem(profileKey('primary')).length*2);
  assert(small<seeded.size/10);assert.equal(await p.evaluate(()=>localStorage.getItem('learning-parent-lock-v1')),pin);
  await p.reload();await ready(p);assert.equal(await fingerprint(p),before);
  // Real question UI with durable delta, then reload/restore draft and preserve earlier days.
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).nth(1).click();
  await p.locator('#answer').fill(await p.evaluate(()=>current.answer));await p.getByRole('button',{name:'확인',exact:true}).click();
  assert.match(await p.locator('#feedback').innerText(),/정답/);await p.locator('#next').click();await p.locator('#answer').fill('24680');
  const saved=await fingerprint(p);await p.reload();await ready(p);assert.equal(await fingerprint(p),saved);
  // Native stale-tab test: physical compact pointer still uses original snapshot guard.
  const peer=await c.newPage();peer.on('dialog',d=>d.accept());await peer.goto(url);await ready(peer);
  assert.equal(await p.evaluate(()=>{state.stars+=1;return save()}),true);
  const exact=await p.evaluate(()=>localStorage.getItem(profileKey('primary')));
  assert.equal(await peer.evaluate(()=>{state.stars+=100;return save()}),false);
  assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('primary'))),exact);await peer.close();
  // Rebase with one modified archived day and new history chunk: unchanged
  // content blocks are reused (no whole prior snapshot duplication).
  const blocks=await p.evaluate(async()=>{
   const a=committedProfile('primary'),r=await archivePut('primary',a);const d=Object.keys(a.records)[0];a.records[d].testMarker='updated';
   a.history.push({day:today(),assigned:today(),subject:'수학',unit:'math-add',mode:'daily',ok:true});
   const n=await archivePut('primary',a);return {written:n.written,reused:n.reused,entries:n.entries,base:r.sha,next:n.sha};
  });
  assert(blocks.reused>20&&blocks.written<=3&&blocks.base!==blocks.next);
  // Prove a genuine native localStorage size limit before using prepared restore.
  const previous=await fingerprint(p);
  const big=await p.evaluate(async()=>{
   const x=familyBackupLatest(),sample=Object.values(x.profiles.primary.records)[0];
   for(const id of familyIds){const p=x.profiles[id];p.records={};p.history=[];for(let i=0;i<240;i++){
    const day=new Date(Date.UTC(2025,2,1+i)).toISOString().slice(0,10);p.records[day]=JSON.parse(JSON.stringify(sample));
    p.history.push({day,assigned:day,subject:'수학',unit:'math-add',mode:'daily',ok:true})
   }}
   const json=JSON.stringify(segmentedSource(x)),size=new TextEncoder().encode(json).length;
   let quota=false;try{localStorage.setItem('archive-test-quota-probe',json)}catch(e){quota=e.name==='QuotaExceededError'}finally{localStorage.removeItem('archive-test-quota-probe')}
   await replaceFamilyPrepared(x);return {size,quota,exact:JSON.stringify(segmentedSource(familyBackupLatest()))===json,
    primary:localStorage.getItem(profileKey('primary')).length,secondary:localStorage.getItem(profileKey('secondary')).length,days:Object.keys(x.profiles.primary.records).length}
  });
  assert(big.size>5*1024*1024&&big.quota&&big.exact&&big.primary+big.secondary<10000&&big.days===240);
   await p.reload();await ready(p);
  // home may create today's previously absent record; all imported old days remain exact.
  const actual=await p.evaluate(()=>{const x=familyBackupLatest();return {p:Object.keys(x.profiles.primary.records).filter(d=>d!==today()).length,s:Object.keys(x.profiles.secondary.records).length,history:x.profiles.primary.history.length,secondaryDraft:x.auxiliary.some(x=>x[1].includes('둘째 임시 입력'))}});
  assert.deepEqual(actual,{p:240,s:240,history:240,secondaryDraft:true});
  // Restoring prior physical recovery containing archive refs reloads verified data.
  await p.evaluate(()=>recoverPreviousFamily());await p.reload();await ready(p);
  assert.equal(await fingerprint(p),previous);assert.equal(await p.evaluate(()=>localStorage.getItem('learning-parent-lock-v1')),pin);
  // Failing guard after staging cannot change the active family or recovery journal.
  const guarded=await p.evaluate(async()=>{const x=familyBackupLatest(),before=JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)]));x.profiles.primary.stars++;
   try{await replaceFamilyPrepared(x,async staged=>{if(staged!==true)throw Error('staging guard not called');await Promise.resolve();throw Error('source changed')})}catch(e){return e.message==='source changed'&&before===JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)]))}return false});
  assert(guarded);
  // A corrupt small delta must not hide the independently verified baseline.
  const goodRaw=await p.evaluate(()=>{const raw=localStorage.getItem(profileKey('primary')),x=JSON.parse(raw);x.check='00000000';localStorage.setItem(profileKey('primary'),JSON.stringify(x));return raw});
  await p.reload();await ready(p);assert.equal(await p.evaluate(()=>storageBlocked),true);
  await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.locator('#pin-login').fill('482619');await p.getByRole('button',{name:'잠금 해제',exact:true}).click();
  await p.getByRole('button',{name:'부모 설정',exact:true}).click();
  const dl=p.waitForEvent('download');await p.getByRole('button',{name:'마지막 기준 복사본 내려받기',exact:true}).click();
  const file=JSON.parse(fs.readFileSync(await (await dl).path(),'utf8'));
  assert.equal(file.profile,'primary');assert(Object.keys(file.records).length>=32);
  await p.waitForFunction(()=>kidsAutoPresence);
  await p.evaluate(async raw=>{await replaceFamilyPrepared(JSON.parse(raw));},previous);
  assert.equal(await fingerprint(p),previous);
  assert.equal(await p.evaluate(()=>canRecoverFamily()),false); // corrupt physical prior preserved but not presented as valid restore
  await p.reload();await ready(p);assert.equal(await fingerprint(p),previous);
  // Simulate a corrupt native block; missing/corrupt archive must not be mistaken for a new child.
  const raw=await p.evaluate(async()=>{
   const raw=localStorage.getItem(profileKey('primary')),x=archiveEnvelopeValue(raw),db=await archiveOpen();
   const tx=db.transaction(['heads','blocks'],'readwrite'),done=txDone(tx),h=await longtermRequest(tx.objectStore('heads').get(archiveRef('primary',x.base)));
   const e=h.entries.find(x=>x.key.startsWith('day/')),k=archiveBlockKey('primary',e.key,e.sha);
   tx.objectStore('blocks').put({key:k,raw:'corrupt'});await done;db.close();return raw
  });
  await p.reload();await ready(p);
  assert.equal(await p.evaluate(()=>storageBlocked),true);assert.equal(await p.evaluate(()=>save()),false);
  assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('primary'))),raw);
  assert.match(await p.locator('#app').innerText(),/학습 기록 확인 필요/);assert.deepEqual(errors,[]);
  console.log('ARCHIVE_NATIVE '+JSON.stringify({seeded,compactUtf16:small,blocks,large:big,staleTabBlocked:true,restorePrevious:true,missingOrCorruptBlocked:true,guarded,legacyPinPreserved:true,realQuotaExceeded:true}));
 }finally{await c.close();await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
