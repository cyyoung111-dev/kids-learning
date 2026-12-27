// Actual isolated Chromium checks. No microphone recordings or real child data.
const assert=require('node:assert/strict');
const http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const os=require('node:os');
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const root=__dirname;
const server=http.createServer((req,res)=>{
 try{const u=new URL(req.url,'http://localhost');const f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)));
 if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error('not found');
 res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f));
 }catch{res.writeHead(404);res.end('not found');}
});
(async()=>{
 await new Promise((r,j)=>{server.once('error',j);server.listen(0,r)});
 const url='http://localhost:'+server.address().port+'/';
 const openParent=async p=>{const b=p.getByRole('button',{name:'부모 모드',exact:true});if(!(await b.isVisible()))return;await b.click();
  if(await p.getByRole('heading',{name:'보호자 PIN 최초 설정'}).count()){
   await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click()
  }else{await p.locator('#pin-login').fill('482619');await p.getByRole('button',{name:'잠금 해제',exact:true}).click()}
  await p.locator('#parent-nav').waitFor({state:'visible'});
 };
 const parentSettings=async p=>{await openParent(p);await p.getByRole('button',{name:'부모 설정',exact:true}).click()};
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 let passed=0;
 try{
  // P1-1/2/6/9/13 actual interaction: explicit selection, pending resume, staged hint, rollback and unique parent rows.
  const dx78=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'}),dx78p=await dx78.newPage();
  await dx78p.goto(url);await dx78p.getByRole('button',{name:'기초 진단 시작',exact:true}).click();
  const firstDx78=await dx78p.evaluate(()=>current.q),choiceDx78=await dx78p.evaluate(()=>current.opts[0]);
  await dx78p.locator('#diag-choice-0').click();assert.equal(await dx78p.locator('#diag-choice-0').getAttribute('aria-pressed'),'true');assert.equal(await dx78p.evaluate(()=>diagnosticSession.results.length),0);assert.equal(await dx78p.locator('[data-choice-result]').count(),0);
  await dx78p.reload();await dx78p.getByRole('button',{name:'기초 진단 이어하기',exact:true}).click();assert.equal(await dx78p.evaluate(()=>current.q),firstDx78);assert.equal(await dx78p.locator('#answer').inputValue(),choiceDx78);assert.equal(await dx78p.locator('#diag-choice-0').getAttribute('aria-pressed'),'true');assert.equal(await dx78p.evaluate(()=>diagnosticSession.results.length),0);
  await dx78p.getByRole('button',{name:'답 확인하고 다음',exact:true}).click();
  for(let i=0;i<3;i++)await dx78p.getByRole('button',{name:'모르겠어요 · 다음',exact:true}).click();
  const fifthDx78=await dx78p.evaluate(()=>current.q);await dx78p.locator('#answer').fill('5번 임시 입력');
  await dx78p.reload();await dx78p.getByRole('button',{name:'기초 진단 이어하기',exact:true}).click();assert.equal(await dx78p.evaluate(()=>current.q),fifthDx78);assert.equal(await dx78p.locator('#answer').inputValue(),'5번 임시 입력');assert.equal(await dx78p.evaluate(()=>diagnosticSession.results.length),4);assert.equal(await dx78p.evaluate(()=>state.history?.length||0),0);assert.equal(await dx78p.evaluate(()=>!!state.diagnostic),false);await dx78.close();
  const uc78=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'}),up78=await uc78.newPage(),errors78=[];
  up78.on('pageerror',e=>errors78.push(e.message));await up78.goto(url);
  await up78.evaluate(()=>{const day=today(),g=grade(day),d=periodStart(day,2);state.diagnostic=scoreDiagnostic(g,[true,true,true,false,false,true,true,true,false,false,true,true,true,false,false],day);state.records={ [day]:{version:25,grade:g,levels:{문해력:1,수학:1,영어:1},targets:[2,0,0],answers:{},questions:{'문해력:0':{q:'보기 문제',answer:'첫번째 답',opts:['첫번째 답','다른 답'],ex:'보기 풀이',unit:'reading-facts'},'문해력:1':{q:'힌트 문제',answer:'특별한 정답',ex:'특별한 정답을 설명합니다',unit:'reading-facts'}}},[d]:{version:25,grade:g,targets:[1,0,0],answers:{'문해력:0':{first:false,last:false,stage:0,due:d}},questions:{'문해력:0':{q:'복습 문제',answer:'복습 답',opts:['복습 답','틀린 보기'],ex:'복습 풀이',unit:'reading-facts'}}}};if(!save())throw Error('fixture');todayLearning()});
  await up78.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).first().click();await up78.locator('#choice-0').click();assert.equal(await up78.locator('#choice-0').getAttribute('aria-pressed'),'true');assert.equal(await up78.evaluate(()=>state.history?.length||0),0);
  const beforeDaily78=await up78.evaluate(()=>({raw:localStorage.getItem(profileKey(activeProfile)),history:state.history?.length||0,stars:state.stars}));
  await up78.evaluate(()=>{window.ux78orig=Storage.prototype.setItem;let fail=true;Storage.prototype.setItem=function(k,v){if(fail&&k===profileKey(activeProfile)){fail=false;throw new DOMException('synthetic quota','QuotaExceededError')}return window.ux78orig.call(this,k,v)}});
  await up78.getByRole('button',{name:'확인',exact:true}).click();assert.match(await up78.locator('#feedback').innerText(),/저장 실패/);assert.deepEqual(await up78.evaluate(()=>({raw:localStorage.getItem(profileKey(activeProfile)),history:state.history?.length||0,stars:state.stars})),beforeDaily78);assert(await up78.locator('#next').isDisabled());
  await up78.getByRole('button',{name:'확인',exact:true}).click();assert.match(await up78.locator('#feedback').innerText(),/정답!/);assert(await up78.locator('.study-choice-group #feedback').isVisible());assert.equal(await up78.locator('#choice-0').getAttribute('aria-pressed'),'true');assert(await up78.locator('[data-study-submit]').isDisabled());await up78.evaluate(()=>submit(current.answer));assert.equal(await up78.evaluate(()=>state.history.length),1);
  await up78.getByRole('button',{name:'다음 문제',exact:true}).click();await up78.locator('#answer').fill('오답');await up78.getByRole('button',{name:'확인',exact:true}).click();assert(!((await up78.locator('#feedback').innerText()).includes('특별한 정답')));assert.equal(await up78.locator('#feedback').getAttribute('data-feedback-kind'),'hint');assert(await up78.locator('#next').isDisabled());assert(await up78.locator('#answer-explanation').isDisabled());assert.equal(await up78.evaluate(()=>readAnswerExplanation()),false);
  await up78.reload();await up78.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).first().click();assert.equal(await up78.evaluate(()=>current.q),'힌트 문제');assert(await up78.locator('#next').isDisabled());await up78.locator('#answer').fill('특별한 정답');await up78.getByRole('button',{name:'확인',exact:true}).click();assert(await up78.locator('#next').isEnabled());assert.deepEqual(await up78.evaluate(()=>[plan().answers['문해력:1'].first,plan().answers['문해력:1'].last]),[false,true]);
  await up78.getByRole('button',{name:'오답 복습',exact:true}).click();await up78.getByRole('button',{name:'오늘 복습 시작 (최대 10문항)',exact:true}).click();await up78.locator('#choice-0').click();await up78.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await up78.locator('#choice-0').getAttribute('aria-pressed'),'true');assert(await up78.locator('.study-choice-group #feedback').isVisible());assert.match(await up78.locator('#feedback').innerText(),/정답!/);assert.equal(await up78.locator('#feedback').getAttribute('data-feedback-kind'),'success');assert.equal(await up78.locator('#choice-0').getAttribute('data-choice-result'),'correct');
  await up78.getByRole('button',{name:'단원별 연습',exact:true}).click();
  await up78.evaluate(()=>{const id='english-dialogue',qs=[{id:'p1-78-english',q:'인사 문제',answer:'Hello',opts:['Hello','Bye'],ex:'인사 풀이',unit:id},{id:'p1-78-english2',q:'답 쓰기',answer:'Thank you',ex:'감사 표현',unit:id}];if(!storePracticeSnapshot({id,sessionId:'p1-78-synthetic-session',qs,i:0,correct:0,answered:false,lastOk:null}))throw Error('practice fixture');unitOverview()});
  await up78.getByRole('button',{name:'생활 영어 회화 이어 하기',exact:true}).click();await up78.locator('#practice-choice-0').click();assert.equal(await up78.locator('#practice-choice-0').getAttribute('aria-pressed'),'true');
  const beforePractice78=await up78.evaluate(()=>({raw:localStorage.getItem(profileKey(activeProfile)),h:state.history.length,correct:practiceSession.correct}));
  await up78.evaluate(()=>{window.ux78orig=Storage.prototype.setItem;let fail=true;Storage.prototype.setItem=function(k,v){if(fail&&k===profileKey(activeProfile)){fail=false;throw new DOMException('synthetic quota','QuotaExceededError')}return window.ux78orig.call(this,k,v)}});
  await up78.getByRole('button',{name:'확인',exact:true}).click();assert.match(await up78.locator('#feedback').innerText(),/저장 실패/);assert.deepEqual(await up78.evaluate(()=>({raw:localStorage.getItem(profileKey(activeProfile)),h:state.history.length,correct:practiceSession.correct})),beforePractice78);assert.equal(await up78.evaluate(()=>practiceSession.answered),false);
  await up78.getByRole('button',{name:'확인',exact:true}).click();assert.match(await up78.locator('#feedback').innerText(),/정답!/);assert(await up78.locator('.study-choice-group #feedback').isVisible());assert.equal(await up78.locator('#feedback').getAttribute('data-feedback-kind'),'success');assert.equal(await up78.locator('#practice-choice-0').getAttribute('data-choice-result'),'correct');assert(await up78.locator('[data-study-submit]').isDisabled());await up78.evaluate(()=>practiceAnswer(current.answer));assert.equal(await up78.evaluate(()=>state.history.filter(e=>e.practiceSession==='p1-78-synthetic-session').length),1);
  await up78.getByRole('button',{name:'잠시 쉬기',exact:true}).click();await up78.evaluate(()=>{parentMode=true;parentDashboard()});assert.equal(await up78.locator('.attempt-report .attempt-detail[data-mode="practice"]').count(),1);assert.equal(await up78.evaluate(()=>state.history.filter(e=>e.practiceSession==='p1-78-synthetic-session').length),1);assert.deepEqual(errors78,[]);await uc78.close();
  console.log('Actual P1 UX: choice confirms once in daily/review/practice, diagnosis selection and fifth draft reload, first wrong hint/next/audio lock and same-question resume, daily/practice quota rollback same-screen retry, one practice parent report row (duplicate not reproduced).');
 }finally{await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
