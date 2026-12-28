// Isolated app/browser verification of P1-5, synthetic test data only.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error('not found');res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/';
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 const c=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));
 try{
  await p.goto(url);
  await p.getByRole('button',{name:'기초 진단 시작',exact:true}).waitFor();
  // Synthetic completed diagnosis, then exercise the actual child menus.
  await p.evaluate(()=>{state.diagnostic=scoreDiagnostic(grade(today()),Array(15).fill(true),today());state.config.days=Array(7).fill(25);if(!save())throw Error('fixture save');home()});
  const daily=await p.evaluate(()=>{const dx=new Set(diagnosticBank(state.diagnostic.grade,state.diagnostic.version).map(q=>questionRotationKey78(q,q.subject,state.diagnostic.grade))),p=plan();return {version:p.version,count:p.targets.reduce((a,b)=>a+b,0),keys:Object.entries(p.questions).map(([k,q])=>({key:questionRotationKey78(q,k.split(':')[0],q.grade),review:q.rotationReview||null})) ,diagnostic:[...dx]}});
  assert.equal(daily.version,28);assert.equal(daily.count,25);for(const row of daily.keys)if(daily.diagnostic.includes(row.key))assert(row.review,'diagnostic repeat mislabeled');
  await p.getByRole('button',{name:'단원별 연습',exact:true}).click();await p.getByRole('button',{name:'생활 영어 회화 자유학습',exact:true}).click();
  const practice=await p.evaluate(()=>practiceSession.qs.map(q=>({key:questionRotationKey78(q,'영어',q.grade),review:q.rotationReview||null})));
  assert(practice.length>0);assert.equal(new Set(practice.map(x=>x.key)).size,practice.length);for(const row of practice)if(daily.keys.some(x=>x.key===row.key)||daily.diagnostic.includes(row.key))assert(row.review,'English daily/practice repeat mislabeled');
  if(practice[0].review)assert.match(await p.locator('.rotation-review-label').innerText(),/복습/);
  // Navigate away without submitting. Same frozen practice snapshot resumes.
  const frozen=await p.evaluate(()=>JSON.stringify(practiceSession.qs));await p.getByRole('button',{name:'학습 나가기',exact:true}).click();await p.getByRole('button',{name:'생활 영어 회화 이어 하기',exact:true}).click();assert.equal(await p.evaluate(()=>JSON.stringify(practiceSession.qs)),frozen);
  await p.getByRole('button',{name:'학습 나가기',exact:true}).click();
  // Separate preschool child only, new same-category sessions rotate until the
  // 24-item level-specific number pool is used, and then explicitly mark the next three as reviews.
  const secondary=p.locator('.profile-card[data-profile="secondary"]');await secondary.click();await p.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});await p.locator('#child-game').click();
  const seen=new Set();let reviews=0;for(let session=0;session<9;session++){
   await p.getByRole('button',{name:'숫자 그림 놀이 시작',exact:true}).click();
   const pending=await p.evaluate(()=>({ids:preschoolSession.ids.slice(),reviews:preschoolSession.reviewIds.slice()}));
   assert.equal(new Set(pending.ids).size,3);assert.equal(await p.evaluate(()=>new Set(preschoolSession.ids.map(id=>preschoolLookup89(id).skill89)).size),3);
   for(const id of pending.ids){assert.equal(pending.reviews.includes(id),seen.has(id));seen.add(id)}
   if(session<8)assert.equal(pending.reviews.length,0);else assert.equal(pending.reviews.length,3);
   reviews+=pending.reviews.length;
   for(let j=0;j<3;j++){
    if(pending.reviews.includes(pending.ids[j]))assert.match(await p.locator('.rotation-review-label').innerText(),/복습 놀이/);
    if(session===8&&j===0){
     await p.getByRole('button',{name:'쉬기',exact:true}).click();await p.reload();await p.locator('#child-game').click();await p.getByRole('button',{name:'숫자 그림 놀이 이어하기',exact:true}).click();
     assert.deepEqual(await p.evaluate(()=>({ids:preschoolSession.ids.slice(),reviews:preschoolSession.reviewIds.slice()})),pending);
    }
    const answer=await p.evaluate(()=>preschoolCurrent().answer);await p.locator('#pre-choice-'+answer).click();assert(await p.locator('#pre-next').isEnabled(),JSON.stringify(await p.evaluate(()=>({feedback:document.querySelector('#pre-feedback')?.textContent,session:preschoolSession}))));
    if(session===8&&j===2){const saved=await p.evaluate(()=>{const x=readDraft(activeProfile,preschoolProgressKey(today(),'number'));return {raw:x.progress,valid:validFamily(familyBackup(activeProfile,state))}});assert(saved.raw.length>500);assert(saved.valid);await p.getByRole('button',{name:'쉬기',exact:true}).click();await p.reload();await p.locator('#child-game').click();await p.getByRole('button',{name:'숫자 그림 놀이 이어하기',exact:true}).click();assert.equal(await p.evaluate(()=>JSON.stringify(preschoolSession)),saved.raw);assert(await p.locator('#pre-next').isEnabled());console.log('LONG_PRESCHOOL_DRAFT129',saved.raw.length,'family backup and reload exact')}
    await p.getByRole('button',{name:'다음 놀이',exact:true}).click();
   }
   await p.getByRole('button',{name:'놀이 홈',exact:true}).click();
  }
  assert.equal(seen.size,24);assert.equal(reviews,3);assert.equal(await p.evaluate(()=>state.preschoolDays?.length||0),0);assert.equal(await p.evaluate(()=>state.stars),0);
  assert.equal(await p.evaluate(()=>validPreschoolExposure78(state.preschoolExposure78)),true);assert.deepEqual(errors,[]);
  console.log('Actual Chrome P1-5: 25 daily assigned, diagnostic/English practice repeat labels verified; separate preschool 9×3 sessions, 24 unique, 3 intentional reviews, resume exact, no daily reward.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
