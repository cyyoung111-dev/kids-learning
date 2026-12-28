// Actual Chrome; child profiles and all gameplay are synthetic.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try{
 const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const day='2026-12-27',config={weekday:8,weekend:8,entryYear:2025,difficulty:'auto'},diagnostic={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))});

 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);
 await p.evaluate(()=>{
  const day=today(),pl=buildLearningPlan(day),g=pl.grade,level=1,pool=typeof readingPool93==='function'&&pl.version>=28?readingPool93(g,level):readingPool16(g,level);
  pl.targets=[2,0,0];pl.levels.문해력=level;pl.questions={};pl.answers={};
  for(const [i,id,skill] of [[0,'jikji','글 속 단서 찾기'],[1,'fossil-traces','이유·관계 생각하기']]){
   pl.readingOrder=[id,...pool.filter(x=>x.id!==id).map(x=>x.id)];pl.readingFocus=skill;
   const base=makeQuestion({date:day,subject:'문해력',plan:pl},0);
   // The isolated P1-3 branch has the new transform but not the integrated
   // v28 plan producer; integrated v28 must call it without a fallback.
   const q=pl.version>=28?base:reviseReadingChoices93(base);
   if(q.readingChoices93!==1||q.contentId!==id||!isVerifiedReadingSource(q))throw Error('new assignment missing revision '+id);
   pl.questions['문해력:'+i]={...q,id:day+':문해력:'+i}
  }
  state.records[day]=pl;
  const prev='2026-12-26',prior=buildLearningPlan(prev);prior.version=27;prior.targets=[1,0,0];prior.levels.문해력=1;prior.readingOrder=['jikji',...readingPool16(g,1).filter(x=>x.id!=='jikji').map(x=>x.id)];prior.readingFocus='글 속 단서 찾기';prior.questions={'문해력:0':makeQuestion({date:prev,subject:'문해력',plan:prior},0)};prior.answers={};
  if(prior.questions['문해력:0'].readingChoices93)throw Error('legacy assignment changed');
  state.records[prev]=prior;window.prior93=JSON.stringify(prior);if(!save())throw Error('fixture save failed');todayLearning()
 });
 await p.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).first().click();
 assert.equal(await p.evaluate(()=>current.contentId),'jikji');
 assert.deepEqual((await p.locator('.answer-choices .choice-label').allTextContents()).sort(),['금속 활자','나무 목판','나무 활자'].sort());
 assert.match(await p.locator('#question-source').innerText(),/출처 사실 대조 완료/);assert(await p.locator('#source-detail108').isHidden());
 const q1=await p.evaluate(()=>current); await p.locator('#choice-'+q1.opts.indexOf(q1.answer)).click();await p.getByRole('button',{name:'확인',exact:true}).click();assert.match(await p.locator('#feedback').innerText(),/정답!/);await p.locator('#next').click();
 const q2=await p.evaluate(()=>current);
 assert.equal(q2.contentId,'fossil-traces');assert.match(q2.answer,/절대/);
 assert.equal(q2.opts.filter(x=>x.includes('반드시')).length,1);
 assert.match(await p.locator('#question-source').innerText(),/출처 사실 대조 완료/);assert(await p.locator('#source-detail108').isHidden());
 await p.locator('#choice-'+q2.opts.indexOf(q2.answer)).click();await p.getByRole('button',{name:'확인',exact:true}).click();assert.match(await p.locator('#feedback').innerText(),/정답![\s\S]*글 속 단서:/);
 assert.equal(await p.evaluate(()=>Object.keys(plan().answers).length),2);
 assert(await p.evaluate(()=>JSON.stringify(state.records['2026-12-26'])===window.prior93&&validFamily(familyBackupLatest())));
 assert.deepEqual(errors,[]);console.log('v93 actual Chrome: Jikji plausible alternatives, fossil absolute-correct/absolute-wrong option pair, source/evidence feedback and real scoring, legacy dated snapshot unchanged.');await c.close();
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
