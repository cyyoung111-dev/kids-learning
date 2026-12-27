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
  for(const width of [1280,800,390]){
   const c=await browser.newContext({viewport:{width,height:900}});
   await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
   await c.addInitScript(()=>{for(const k of ['SpeechRecognition','webkitSpeechRecognition'])Object.defineProperty(window,k,{value:undefined,configurable:true});
    // Synthetic already-diagnosed school-age children for existing feature regression.
    const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    const profile={records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}};
    for(const key of ['learning-v1','learning-v1-secondary'])if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(profile));
   });
   const p=await c.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
   await p.goto(url);await p.getByRole('heading',{name:'우리들의 배움탐험'}).waitFor();
   assert(await p.getByRole('heading',{name:'학습 달력'}).isVisible());assert.equal(await p.locator('#child-nav .menu-icon[aria-hidden=true]').count(),5);assert(await p.getByRole('button',{name:'오늘의 학습',exact:true}).isVisible());passed++;
   assert(await p.locator('#parent-nav').isHidden());assert.equal(await p.getByRole('button',{name:'마트 게임',exact:true}).count(),0);assert.equal(await p.getByRole('button',{name:'부모 설정',exact:true}).count(),0);passed++;
   // Select the first actual daily math question and answer through the UI.
   await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();
   assert(await p.locator('.question-art').isVisible());passed++;
   await p.locator('#answer').fill('임시 답안');await p.getByRole('button',{name:'탐험 놀이터',exact:true}).click();assert(await p.getByRole('button',{name:'탐험 도감'}).isVisible());assert(await p.getByRole('button',{name:'탐험 마을'}).isVisible());await p.getByRole('button',{name:'오늘의 학습',exact:true}).click();await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();assert.equal(await p.locator('#answer').inputValue(),'임시 답안');passed++;
   await p.reload();await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();assert.equal(await p.locator('#answer').inputValue(),'임시 답안');passed++;
   assert(!(await p.locator('#answer-explanation').isEnabled()));
   const answer=await p.evaluate(()=>current.answer);
   const countBeforeVoice=await p.evaluate(()=>state.history?.length||0);await p.getByRole('button',{name:'말로 답하기'}).click();assert.match(await p.locator('#feedback').innerText(),/지원하지 않습니다/);assert.equal(await p.evaluate(()=>state.history?.length||0),countBeforeVoice);passed++;
   await p.locator('#answer').fill(answer);await p.getByRole('button',{name:'확인',exact:true}).click();
   assert.match(await p.locator('#feedback').innerText(),/정답!/);assert(await p.locator('#answer-explanation').isEnabled());
   const once=await p.evaluate(()=>({a:plan().answers['수학:0'].attempts,h:state.history.length}));
   await p.getByRole('button',{name:'확인',exact:true}).click();
   assert.deepEqual(await p.evaluate(()=>({a:plan().answers['수학:0'].attempts,h:state.history.length})),once);
   const before=await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')));
   assert(before.history.some(e=>e.subject==='수학'&&e.ok));passed++;
   await p.reload();await p.getByRole('heading',{name:'학습 달력'}).waitFor();
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history.length),before.history.length);passed++;
   await parentSettings(p);assert(await p.locator('#child-nav').isHidden());assert(await p.locator('#parent-nav').isVisible());passed++;
   await p.locator('#entryYear').fill('2024');await p.getByRole('button',{name:'학습 리포트',exact:true}).click();await p.getByRole('button',{name:'부모 설정',exact:true}).click();
   assert.equal(await p.locator('#entryYear').inputValue(),'2024');assert.notEqual(await p.evaluate(()=>state.config.entryYear),2024);passed++;
   await p.getByRole('button',{name:'다른 자녀로 전환'}).click();
   await p.waitForFunction(()=>localStorage.getItem('learning-active-profile')==='secondary'&&document.querySelector('#grade')?.textContent?.includes('둘째'));
   const primary=await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')));
   assert.deepEqual(primary.history,before.history);passed++;
   await parentSettings(p);await p.getByRole('button',{name:'다른 자녀로 전환'}).click();
   await p.waitForFunction(()=>document.querySelector('#grade')?.textContent?.includes('첫째'));
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history.length),before.history.length);passed++;
   // Parent read-only report and non-persistent voice failure path.
   await openParent(p);await p.getByRole('button',{name:'학습 리포트',exact:true}).click();
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history.length),before.history.length);passed++;
   await p.getByRole('button',{name:'아이 화면으로',exact:true}).click();await p.getByRole('button',{name:'탐험 놀이터',exact:true}).click();await p.getByRole('button',{name:'마트 게임',exact:true}).click();
   await p.locator('#apple').fill('1');await p.locator('#milk').fill('1');await p.locator('#change').fill('2000');
   await p.locator('button[onclick="shopCheck()"]').click();assert.match(await p.locator('#shopresult').innerText(),/정답/);passed++;
   // Allowance ledger uses a dedicated field in the same profile, not learning history or stars.
   await p.getByRole('button',{name:'용돈기입장'}).click();
   await p.locator('#allowance-type').selectOption('income');
   await p.locator('#allowance-amount').fill('5000');
   await p.locator('#allowance-note').fill('<b>테스트 메모</b>');
   await p.getByRole('button',{name:'오늘의 학습',exact:true}).click();await p.getByRole('button',{name:'용돈기입장'}).click();
   assert.equal(await p.locator('#allowance-amount').inputValue(),'5000');assert.equal(await p.locator('#allowance-note').inputValue(),'<b>테스트 메모</b>');assert.equal(await p.evaluate(()=>state.allowance?.entries.length||0),0);passed++;
   await p.getByRole('button',{name:'기록 추가'}).click();
   assert.match(await p.locator('#allowance-summary').innerText(),/5,000원/);
   assert.equal(await p.locator('#allowance-history b').count(),0);passed++;
   await p.locator('#allowance-type').selectOption('save');
   await p.locator('#allowance-amount').fill('2000');
   await p.getByRole('button',{name:'기록 추가'}).click();
   const balance=await p.evaluate(()=>allowanceTotals(state.allowance));
   assert.deepEqual(balance,{cash:3000,savings:2000,income:5000,expense:0});passed++;
   await p.locator('#allowance-type').selectOption('expense');
   await p.locator('#allowance-amount').fill('4000');await p.getByRole('button',{name:'기록 추가'}).click();
   assert.match(await p.locator('#allowance-feedback').innerText(),/잔액/);
   assert.equal(await p.evaluate(()=>state.allowance.entries.length),2);passed++;
   await p.locator('#allowance-goal').fill('10000');await p.getByRole('button',{name:'목표 저장'}).click();
   assert.match(await p.locator('#allowance-progress').innerText(),/8,000원/);passed++;
   const storedBook=await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).allowance);
   await parentSettings(p);await p.getByRole('button',{name:'다른 자녀로 전환'}).click();
   await p.waitForFunction(()=>localStorage.getItem('learning-active-profile')==='secondary'&&document.querySelector('#grade')?.textContent?.includes('둘째'));
   await p.getByRole('button',{name:'용돈기입장'}).click();assert.match(await p.locator('#allowance-summary').innerText(),/쓸 수 있는 돈 0원/);passed++;
   await parentSettings(p);await p.getByRole('button',{name:'다른 자녀로 전환'}).click();
   await p.waitForFunction(()=>localStorage.getItem('learning-active-profile')==='primary'&&document.querySelector('#grade')?.textContent?.includes('첫째'));
   assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).allowance),storedBook);
   assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history),before.history);passed++;
   assert.deepEqual(await p.evaluate(()=>familyBackup(activeProfile,state).profiles.primary.allowance),storedBook);passed++;
   // Real service-worker control and offline reload, including record retention.
   await p.evaluate(async()=>{await navigator.serviceWorker.ready});
   if(!await p.evaluate(()=>!!navigator.serviceWorker.controller)){await p.reload();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);}
   await c.setOffline(true);await p.reload();await p.getByRole('heading',{name:'우리들의 배움탐험'}).waitFor();
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history.length),before.history.length);assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).allowance),storedBook);passed++;
   await c.setOffline(false);
   assert.deepEqual(errors,[]);passed++;
   await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).first().click();await p.locator('#answer').fill(await p.evaluate(()=>current.answer));await p.getByRole('button',{name:'확인',exact:true}).click();await p.locator('#next').click();
   assert(await p.getByText('주관식 · 짧게 답하기',{exact:true}).isVisible());assert.equal(await p.locator('button[id^=choice-]').count(),0);
   await p.locator('#answer').fill(await p.evaluate(()=>current.aliases?.[0]||current.answer));await p.getByRole('button',{name:'확인',exact:true}).click();assert.match(await p.locator('#feedback').innerText(),/정답!/);passed++;
   await c.close();
  }
  // Fresh child: initial placement, unfinished draft recovery, distinct score levels and first plan.
  const dc=await browser.newContext({viewport:{width:800,height:900}});
  const dp=await dc.newPage();dp.on('dialog',d=>d.accept());
  await dp.goto(url);await dp.getByRole('heading',{name:'학습 시작 전 기초 진단'}).waitFor();
  assert.equal(await dp.evaluate(()=>Object.keys(state.records).length),0);
  await dp.getByRole('button',{name:'기초 진단 시작'}).click();
  await dp.locator('#answer').fill(await dp.evaluate(()=>current.answer));await dp.getByRole('button',{name:'답 확인하고 다음'}).click();
  await dp.locator('#answer').fill('진단 임시 답');await dp.getByRole('button',{name:'잠시 쉬기'}).click();
  await dp.reload();await dp.getByRole('button',{name:'기초 진단 이어하기'}).click();
  assert.equal(await dp.locator('#answer').inputValue(),'진단 임시 답');assert.equal(await dp.evaluate(()=>diagnosticSession.results.length),1);
  for(let i=1;i<15;i++){
   const doCorrect=i<5||i===5||i===6||i===10||i===11||i===12;
   if(doCorrect){await dp.locator('#answer').fill(await dp.evaluate(()=>current.answer));await dp.getByRole('button',{name:'답 확인하고 다음'}).click()}
   else await dp.getByRole('button',{name:'모르겠어요 · 다음'}).click();
  }
  await dp.getByRole('heading',{name:'기초 진단 완료!'}).waitFor();
  const placement=await dp.evaluate(()=>({d:state.diagnostic,records:Object.keys(state.records).length,history:state.history?.length||0,stars:state.stars}));
  assert.deepEqual(Object.values(placement.d.scores).map(s=>s.level),[2,0,1]);assert.equal(placement.d.version,3);assert.equal(placement.d.readingSkills['이유·관계 생각하기'].correct,2);assert.equal(placement.records,0);assert.equal(placement.history,0);assert.equal(placement.stars,0);
  await dp.getByRole('button',{name:'학습 시작',exact:true}).click();
  const firstPlan=await dp.evaluate(()=>plan());assert.equal(firstPlan.version,26);assert.equal(firstPlan.englishFocus,'표현 연습');assert.equal(firstPlan.questions['영어:0'].englishSkill,'표현 연습');assert.deepEqual(firstPlan.levels,{'문해력':2,'수학':0,'영어':1});
  await openParent(dp);assert.match(await dp.locator('#app').innerText(),/기초 진단.*추천 시작 수준/);
  assert.match(await dp.locator('#app').innerText(),/수학 2\/5/);assert.match(await dp.locator('#app').innerText(),/영어 영역별 시작 점검/);
  await dc.close();
  // Existing unattempted plan gets new levels only after diagnostic. No old history is overwritten.
  const uc=await browser.newContext();await uc.addInitScript(()=>{
   const d=new Date(),day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
   if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{[day]:{version:8,grade:2,level:1,levels:{문해력:1,수학:1,영어:1},targets:[1,0,0],answers:{},questions:{'문해력:0':{q:'이전 미풀이 문항',answer:'기존 답',ex:'기존 설명'}}}},config:{weekday:25,weekend:20,entryYear:d.getFullYear()-(d.getMonth()<2?1:0)-1,difficulty:'auto'},stars:0}));
  });
  const up=await uc.newPage();await up.goto(url);await up.getByRole('heading',{name:'학습 시작 전 기초 진단'}).waitFor();
  assert.equal(await up.getByRole('button',{name:'학습 시작 / 이어 풀기'}).count(),0);
  await up.getByRole('button',{name:'기초 진단 시작'}).click();
  for(let i=0;i<15;i++)await up.getByRole('button',{name:'모르겠어요 · 다음'}).click();
  assert.match(await up.locator('#app').innerText(),/오늘 아직 풀지 않은 계획/);
  const rebuilt=await up.evaluate(()=>state.records[today()]);
  assert.equal(rebuilt.version,26);assert.deepEqual(rebuilt.levels,{'문해력':0,'수학':0,'영어':0});assert.equal(Object.keys(rebuilt.answers).length,0);assert.notEqual(rebuilt.questions['문해력:0'].q,'이전 미풀이 문항');
  await uc.close();
  // 2021-born pre-school path: no school diagnostic or daily 25-question plan, only play participation.
  const pc=await browser.newContext({timezoneId:'Asia/Seoul'});await pc.addInitScript(()=>{localStorage.setItem('learning-active-profile','secondary')});
  const pp=await pc.newPage();await pp.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));pp.on('dialog',d=>d.accept());await pp.goto(url);await pp.getByRole('heading',{name:'입학 전 놀이 학습 🌱'}).waitFor();
  assert.equal(await pp.getByRole('button',{name:'기초 진단 시작'}).count(),0);
  await pp.getByRole('button',{name:'그림 놀이 시작'}).click();const firstPre=await pp.evaluate(()=>preschoolSession.ids.slice());
  await pp.getByRole('button',{name:await pp.evaluate(()=>preschoolCurrent().opts[preschoolCurrent().answer]),exact:true}).click();await pp.getByRole('button',{name:'다음 놀이'}).click();
  await pp.getByRole('button',{name:'쉬기',exact:true}).click();await pp.reload();await pp.getByRole('button',{name:'그림 놀이 이어하기'}).click();
  assert.deepEqual(await pp.evaluate(()=>preschoolSession.ids),firstPre);assert.equal(await pp.evaluate(()=>preschoolSession.index),1);
  for(let i=1;i<5;i++)await pp.getByRole('button',{name:'건너뛰기'}).click();
  await pp.getByRole('heading',{name:'오늘의 놀이 끝! 🌟'}).waitFor();
  assert.deepEqual(await pp.evaluate(()=>({days:state.preschoolDays.length,records:Object.keys(state.records).length,history:state.history?.length||0,diagnostic:!!state.diagnostic})),{days:1,records:0,history:0,diagnostic:false});
  await pp.getByRole('button',{name:'놀이 홈'}).click();await pp.getByRole('button',{name:'그림 놀이터',exact:true}).click();await pp.getByRole('heading',{name:'그림 놀이터 🎮'}).waitFor();
  await pp.getByRole('button',{name:'영어 그림 카드 시작'}).click();await pp.getByRole('button',{name:'소리가 안 들려요'}).click();assert.match(await pp.locator('#pre-cue').innerText(),/영어 글자:/);assert.match(await pp.locator('#app h2').innerText(),/자유 그림 놀이 1 \/ 3/);
  await pp.getByRole('button',{name:await pp.evaluate(()=>preschoolCurrent().opts[preschoolCurrent().answer]),exact:true}).click();await pp.getByRole('button',{name:'다음 놀이'}).click();
  await pp.getByRole('button',{name:'쉬기',exact:true}).click();await pp.getByRole('button',{name:'영어 그림 카드 이어하기'}).click();assert.equal(await pp.evaluate(()=>preschoolSession.index),1);
  await pp.getByRole('button',{name:'건너뛰기'}).click();await pp.getByRole('button',{name:'건너뛰기'}).click();await pp.getByRole('heading',{name:'오늘의 놀이 끝! 🌟'}).waitFor();
  assert.deepEqual(await pp.evaluate(()=>({days:state.preschoolDays.length,history:state.history?.length||0,stars:state.stars})),{days:1,history:0,stars:0});
  assert.deepEqual(await pp.evaluate(()=>state.preschoolParticipation[today()]),{daily:['number'],free:['english']});
  await pp.getByRole('button',{name:'놀이 홈'}).click();
  for(const name of ['모양·색깔 놀이 시작','한글 그림 카드 시작','생활 탐험 놀이 시작']){
   await pp.getByRole('button',{name,exact:true}).click();await pp.getByRole('button',{name:'보기 듣기'}).click();
   for(let j=0;j<3;j++)await pp.getByRole('button',{name:'건너뛰기'}).click();
   await pp.getByRole('button',{name:'놀이 홈'}).click();
  }
  assert.deepEqual(await pp.evaluate(()=>state.preschoolParticipation[today()]),{daily:['number'],free:['english']});
  await openParent(pp);assert.match(await pp.locator('#app').innerText(),/놀이한 날짜 1일/);assert.match(await pp.locator('.pre-report').innerText(),/숫자 그림 놀이[\s\S]*일일 1일 · 자유 0일/);
  await pp.getByRole('button',{name:'최근 30일'}).click();assert.match(await pp.locator('#app').innerText(),/최근 30일/);
  assert.equal(await pp.evaluate(()=>validProfile(state,'secondary')),true);await pc.close();
  console.log('Mandatory initial gate, untouched existing plan regeneration and preschool play participation proven in isolated Chromium.');
  console.log('Actual Chrome placement: initial 15 checks, resumed draft, score 5/2/3 -> levels 2/0/1, no false learning history, first version 20 plan and parent report confirmed.');
  // Simulated OS TTS voices exercise real Chrome selectors, persistence, preview and fallback.
  const vc=await browser.newContext({viewport:{width:390,height:800}});
  await vc.addInitScript(()=>{
   const voices=[{voiceURI:'ko1',name:'Korean A',lang:'ko-KR',default:true,localService:true},{voiceURI:'ko2',name:'Korean B',lang:'ko-KR',localService:true},{voiceURI:'en1',name:'English A',lang:'en-US',default:true,localService:true},{voiceURI:'en2',name:'English B',lang:'en-GB',localService:true}];
   const synth=new EventTarget();synth.getVoices=()=>voices;synth.cancel=()=>{};synth.speak=u=>{window.lastUtterance={text:u.text,lang:u.lang,voice:u.voice?.voiceURI||null,rate:u.rate}};
   Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true});Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}},configurable:true});
   window.removeKoreanB=()=>{voices.splice(voices.findIndex(v=>v.voiceURI==='ko2'),1);synth.dispatchEvent(new Event('voiceschanged'))};
  });
  const vp=await vc.newPage();vp.on('dialog',d=>d.accept());await vp.goto(url);await openParent(vp);await vp.getByRole('button',{name:'음성 설정',exact:true}).click();
  assert.match(await vp.locator('#voice-info').innerText(),/한국어 2개 · 영어 2개/);
  await vp.locator('#voice-ko').selectOption('ko2');await vp.locator('#voice-en').selectOption('en2');await vp.locator('#voice-ko-rate').selectOption('0.7');await vp.locator('#voice-en-rate').selectOption('1.15');
  await vp.getByRole('button',{name:'한국어 미리 듣기'}).click();assert.deepEqual(await vp.evaluate(()=>({voice:lastUtterance.voice,rate:lastUtterance.rate,lang:lastUtterance.lang})),{voice:'ko2',rate:0.7,lang:'ko-KR'});
  await vp.getByRole('button',{name:'영어 미리 듣기'}).click();assert.deepEqual(await vp.evaluate(()=>({voice:lastUtterance.voice,rate:lastUtterance.rate,lang:lastUtterance.lang})),{voice:'en2',rate:1.15,lang:'en-GB'});
  assert.equal(await vp.evaluate(()=>state.config.voice??null),null);
  await vp.getByRole('button',{name:'학습 리포트',exact:true}).click();await vp.getByRole('button',{name:'음성 설정',exact:true}).click();assert.equal(await vp.locator('#voice-ko').inputValue(),'ko2');
  await vp.getByRole('button',{name:'음성 설정 저장'}).click();
  await vp.reload();await openParent(vp);await vp.getByRole('button',{name:'음성 설정',exact:true}).click();assert.equal(await vp.locator('#voice-en').inputValue(),'en2');
  await vp.evaluate(()=>removeKoreanB());assert.match(await vp.locator('#voice-info').innerText(),/한국어 1개/);assert.equal(await vp.locator('#voice-ko').inputValue(),'ko2');
  await vp.getByRole('button',{name:'한국어 미리 듣기'}).click();assert.equal(await vp.evaluate(()=>lastUtterance.voice),null);assert.equal(await vp.evaluate(()=>lastUtterance.rate),0.7);
  await vp.getByRole('button',{name:'부모 설정',exact:true}).click();await vp.getByRole('button',{name:'다른 자녀로 전환'}).click();await vp.waitForFunction(()=>document.querySelector('#grade')?.textContent?.includes('둘째'));
  await openParent(vp);await vp.getByRole('button',{name:'음성 설정',exact:true}).click();assert.equal(await vp.locator('#voice-ko').inputValue(),'');assert.equal(await vp.locator('#voice-ko-rate').inputValue(),'0.85');
  assert.equal(await vp.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).config.voice.koVoice),'ko2');
  await vc.close();console.log('Chrome TTS selection fixture: simulated language-filtered voices, preview, draft, saved profile, unavailable voice fallback and two-child isolation passed.');
  // actual independent practice interruption and recovery, then family backup UI.
  const qc=await browser.newContext({viewport:{width:800,height:900}});await qc.addInitScript(()=>{
   const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
   if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}));
  });
  const qp=await qc.newPage();qp.on('dialog',d=>d.accept());await qp.goto(url);
  await qp.getByRole('button',{name:'단원별 연습'}).click();await qp.getByRole('button',{name:'덧셈 자유학습'}).click();
  const practiceFirst=await qp.evaluate(()=>practiceSession.sessionId);
  assert(!(await qp.locator('#answer-explanation').isEnabled()));
  await qp.locator('#answer').fill(await qp.evaluate(()=>current.answer));await qp.getByRole('button',{name:'확인',exact:true}).click();
  assert(await qp.locator('#answer-explanation').isEnabled());await qp.getByRole('button',{name:'다음',exact:true}).click();
  await qp.locator('#answer').fill('연습 임시 입력');
  await qp.getByRole('button',{name:'오늘의 학습',exact:true}).click();await qp.reload();
  await qp.getByRole('button',{name:'단원별 연습'}).click();await qp.getByRole('button',{name:'덧셈 이어 하기'}).click();
  assert.equal(await qp.locator('#answer').inputValue(),'연습 임시 입력');assert.match(await qp.locator('#app h2').innerText(),/2\/5/);
  assert.equal(await qp.evaluate(()=>practiceSession.sessionId),practiceFirst);
  assert.equal(await qp.evaluate(id=>state.history.filter(e=>e.practiceSession===id).length,practiceFirst),1);
  await qp.locator('#answer').fill(await qp.evaluate(()=>current.answer));await qp.getByRole('button',{name:'확인',exact:true}).click();await qp.getByRole('button',{name:'잠시 쉬기'}).click();
  await qp.getByRole('button',{name:'덧셈 이어 하기'}).click();assert.match(await qp.locator('#feedback').innerText(),/저장된 풀이/);
  assert.equal(await qp.evaluate(id=>state.history.filter(e=>e.practiceSession===id).length,practiceFirst),2);
  await qp.getByRole('button',{name:'다음',exact:true}).click();await qp.locator('#answer').fill('백업 전 연습 입력');
  await qp.getByRole('button',{name:'용돈기입장'}).click();await qp.locator('#allowance-amount').fill('1200');await qp.getByRole('button',{name:'기록 추가'}).click();
  await qp.evaluate(()=>{writeDraft('secondary','market',{change:'둘째 임시'});});
  await parentSettings(qp);
  assert.match(await qp.locator('.storage-health').filter({hasText:'학습 기록 보관 상태'}).innerText(),/전체 기록 추정 크기/);
  assert.match(await qp.locator('.storage-health').filter({hasText:'학습 기록 보관 상태'}).innerText(),/복원 전 원본 복구본/);
  const emergencyDownload=qp.waitForEvent('download');await qp.getByRole('button',{name:'원본 긴급 백업'}).click();
  const emergency=JSON.parse(fs.readFileSync(await (await emergencyDownload).path(),'utf8'));assert.equal(emergency.format,'kids-learning-emergency');
  assert(!emergency.records.some(([k])=>k==='learning-parent-lock-v1'));assert(!JSON.stringify(emergency).includes('pinHash'));
  assert.equal(emergency.records.find(([k])=>k==='learning-v1')[1],await qp.evaluate(()=>localStorage.getItem('learning-v1')));
  const downloading=qp.waitForEvent('download');await qp.getByRole('button',{name:'전체 자녀 백업'}).click();const dl=await downloading;
  const family=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));
  assert.equal(family.version,2);assert(Number.isFinite(Date.parse(family.createdAt)));assert.equal(family.profiles.primary.allowance.entries[0].amount,1200);assert(!JSON.stringify(family).includes('pinHash'));
  assert(family.auxiliary.some(([k,v])=>k.startsWith('learning-practice-v1:primary:')&&v.includes(practiceFirst)));
  assert(family.auxiliary.some(([k,v])=>k.startsWith('learning-draft-v1:primary:')&&v.includes('백업 전 연습 입력')));
  assert(family.auxiliary.some(([k,v])=>k.startsWith('learning-draft-v1:secondary:')&&v.includes('둘째 임시')));
  await qp.getByRole('button',{name:'아이 화면으로'}).click();await qp.getByRole('button',{name:'용돈기입장'}).click();await qp.locator('#allowance-amount').fill('800');await qp.getByRole('button',{name:'기록 추가'}).click();
  await qp.evaluate(()=>{writeDraft('secondary','market',{change:'복원 직전 변경'});writeDraft('primary','new-draft',{answer:'복구용 임시 입력'})});
  await parentSettings(qp);await qp.locator('input[onchange="restoreFamily(this.files[0])"]').setInputFiles({name:'isolated-family.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(family))});
  await qp.waitForFunction(()=>typeof parentMode!=='undefined'&&typeof state!=='undefined'&&!parentMode&&state.allowance?.entries.length===1);
  assert.equal(await qp.evaluate(()=>state.allowance.entries[0].amount),1200);assert.equal(await qp.evaluate(()=>readParentLock().status),'ok');
  assert.equal(await qp.evaluate(()=>readDraft('secondary','market').change),'둘째 임시');assert.equal(await qp.evaluate(()=>readDraft('primary','new-draft')),null);
  await qp.getByRole('button',{name:'단원별 연습'}).click();await qp.getByRole('button',{name:'덧셈 이어 하기'}).click();assert.equal(await qp.locator('#answer').inputValue(),'백업 전 연습 입력');assert.equal(await qp.evaluate(()=>practiceSession.sessionId),practiceFirst);
  // A separate browser storage context imports both profiles with its own PIN.
  const other=await browser.newContext();const op=await other.newPage();op.on('dialog',d=>d.accept());await op.goto(url);await parentSettings(op);
  const localPin=await op.evaluate(()=>localStorage.getItem(parentLockKey));
  await op.locator('input[onchange="restoreFamily(this.files[0])"]').setInputFiles({name:'other-device-family.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(family))});
  await op.waitForFunction(()=>typeof parentMode!=='undefined'&&typeof state!=='undefined'&&!parentMode&&state.allowance?.entries.length===1);
  assert.equal(await op.evaluate(()=>localStorage.getItem(parentLockKey)),localPin);assert.equal(await op.evaluate(()=>readDraft('secondary','market').change),'둘째 임시');
  await op.getByRole('button',{name:'단원별 연습'}).click();await op.getByRole('button',{name:'덧셈 이어 하기'}).click();assert.equal(await op.locator('#answer').inputValue(),'백업 전 연습 입력');assert.equal(await op.evaluate(()=>practiceSession.sessionId),practiceFirst);
  await other.close();
  await parentSettings(qp);await qp.getByRole('button',{name:'전체 복원 이전으로 되돌리기'}).click();await qp.waitForFunction(()=>typeof parentMode!=='undefined'&&typeof state!=='undefined'&&!parentMode&&state.allowance?.entries.length===2);
  assert.equal(await qp.evaluate(()=>readDraft('secondary','market').change),'복원 직전 변경');assert.equal(await qp.evaluate(()=>readDraft('primary','new-draft').answer),'복구용 임시 입력');
  await qc.close();console.log('Actual Chrome family v2: download/import to same and distinct storage, both profiles, pending practice and drafts restored, separate PIN untouched, full restore undo exact.');
  // A damaged committed profile cannot be silently exported as empty.
  const ec49=await browser.newContext({viewport:{width:390,height:844}});await ec49.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1','{broken-profile')});
  const ep49=await ec49.newPage();ep49.on('dialog',d=>d.accept());await ep49.goto(url);await parentSettings(ep49);
  const rawDownload=ep49.waitForEvent('download');await ep49.getByRole('button',{name:'원본 긴급 백업'}).click();
  const broken=JSON.parse(fs.readFileSync(await (await rawDownload).path(),'utf8'));assert.equal(broken.records.find(([k])=>k==='learning-v1')[1],'{broken-profile');
  assert.equal(await ep49.evaluate(()=>localStorage.getItem('learning-v1')),'{broken-profile');assert(!broken.records.some(([k])=>k==='learning-parent-lock-v1'));
  await ec49.close();console.log('Actual Chrome v49: measured storage panel, normal dated backup and emergency raw backup, corrupt original preserved and PIN excluded.');
  // Actual local PIN lifecycle with synthetic credentials. No user PIN is used.
  const lc=await browser.newContext({viewport:{width:390,height:800}});const lp=await lc.newPage();lp.on('dialog',d=>d.accept());await lp.goto(url);
  await lp.getByRole('button',{name:'용돈기입장'}).click();await lp.locator('#allowance-amount').fill('1000');await lp.getByRole('button',{name:'기록 추가'}).click();
  const initialLedger=await lp.evaluate(()=>JSON.stringify(state.allowance));
  await lp.getByRole('button',{name:'부모 모드',exact:true}).click();
  await lp.locator('#pin-new').fill('246810');await lp.locator('#pin-repeat').fill('246811');await lp.getByRole('button',{name:'PIN 설정',exact:true}).click();assert.match(await lp.locator('#pin-status').innerText(),/서로 같은/);assert.equal(await lp.evaluate(()=>localStorage.getItem('learning-parent-lock-v1')),null);
  await lp.locator('#pin-repeat').fill('246810');await lp.getByRole('button',{name:'PIN 설정',exact:true}).click();await lp.locator('#recovery-code').waitFor();
  const firstRecovery=await lp.locator('#recovery-code').innerText();assert.equal(firstRecovery.length,12);
  const rec=await lp.evaluate(()=>readParentLock().record);assert.equal(rec.pinHash.length,64);assert.equal(rec.recoveryHash.length,64);assert(!('pin' in rec)&&!('recoveryCode' in rec));
  assert(await lp.locator('#parent-nav').isHidden());await lp.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();
  assert(await lp.locator('#parent-nav').isVisible());await lp.getByRole('button',{name:'아이 화면으로'}).click();
  assert(await lp.locator('#parent-nav').isHidden());await lp.getByRole('button',{name:'부모 모드',exact:true}).click();await lp.locator('#pin-login').fill('0000');await lp.getByRole('button',{name:'잠금 해제'}).click();await lp.getByText('PIN이 일치하지 않습니다.',{exact:true}).waitFor();assert(await lp.locator('#parent-nav').isHidden());
  await lp.locator('#pin-login').fill('246810');await lp.getByRole('button',{name:'잠금 해제'}).click();await lp.locator('#parent-nav').waitFor({state:'visible'});
  // Simulate Android app backgrounding; it must relock without data mutation.
  await lp.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{value:false,configurable:true})});
  await lp.getByRole('heading',{name:'부모 모드가 잠겼어요'}).waitFor();assert(await lp.locator('#parent-nav').isHidden());
  await lp.getByRole('button',{name:'부모 모드',exact:true}).click();await lp.locator('#pin-login').fill('246810');await lp.getByRole('button',{name:'잠금 해제'}).click();await lp.locator('#parent-nav').waitFor({state:'visible'});
  await lp.getByRole('button',{name:'부모 설정',exact:true}).click();await lp.getByRole('button',{name:'부모 PIN 관리'}).click();await lp.locator('#pin-old').fill('246810');await lp.locator('#pin-new').fill('135790');await lp.locator('#pin-repeat').fill('135790');await lp.getByRole('button',{name:'PIN 변경'}).click();await lp.locator('#recovery-code').waitFor();
  const secondRecovery=await lp.locator('#recovery-code').innerText();assert.notEqual(secondRecovery,firstRecovery);await lp.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();
  await lp.reload();assert(await lp.locator('#parent-nav').isHidden());await lp.getByRole('button',{name:'부모 모드',exact:true}).click();
  await lp.getByRole('button',{name:'PIN을 잊었어요'}).click();await lp.locator('#pin-recovery').fill(secondRecovery);await lp.locator('#pin-new').fill('987654');await lp.locator('#pin-repeat').fill('987654');await lp.getByRole('button',{name:'PIN 복구'}).click();await lp.locator('#recovery-code').waitFor();
  assert.notEqual(await lp.locator('#recovery-code').innerText(),secondRecovery);await lp.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();
  assert.equal(await lp.evaluate(()=>JSON.stringify(state.allowance)),initialLedger);
  assert(!(await lp.evaluate(()=>JSON.stringify(familyBackup(activeProfile,state)))).includes('pinHash'));
  await lp.getByRole('button',{name:'아이 화면으로'}).click();await lp.getByRole('button',{name:'부모 모드',exact:true}).click();
  for(let i=0;i<5;i++){
   await lp.locator('#pin-login').fill('1111');await lp.getByRole('button',{name:'잠금 해제'}).click();await lp.getByText('PIN이 일치하지 않습니다.',{exact:true}).waitFor();await lp.waitForFunction(()=>!gateBusy);
  }
  assert(await lp.evaluate(()=>readParentLock().record.blockedUntil>Date.now()));
  await lp.locator('#pin-login').fill('987654');await lp.getByRole('button',{name:'잠금 해제'}).click();await lp.getByText('여러 번 틀렸어요. 잠시 기다린 뒤 다시 시도해 주세요.',{exact:true}).waitFor();
  assert(await lp.locator('#parent-nav').isHidden());await lc.close();
  console.log('Actual Chrome parental lock: first PIN, mismatch, login, exit/reload/background lock, PIN change, recovery rotation, 5-try throttling, protected data intact; local-only UX.');
  // v68: synthetic mobile PIN across keyboard submit, background/return, five failures and recovery.
  const pc68=await browser.newContext({viewport:{width:360,height:640},hasTouch:true});
  const pp68=await pc68.newPage();await pp68.goto(url);await pp68.getByRole('button',{name:'부모 모드',exact:true}).click();
  await pp68.locator('#pin-new').fill('024680');await pp68.locator('#pin-new').press('Enter');assert.equal(await pp68.evaluate(()=>document.activeElement.id),'pin-repeat');
  await pp68.locator('#pin-repeat').fill('024680');await pp68.locator('#pin-repeat').press('Enter');await pp68.locator('#recovery-code').waitFor();
  const lock68=await pp68.evaluate(()=>localStorage.getItem(parentLockKey));const original68=await pp68.evaluate(()=>localStorage.getItem(profileKey(activeProfile)));
  await pp68.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();await pp68.getByRole('button',{name:'아이 화면으로'}).click();
  await pp68.getByRole('button',{name:'부모 모드',exact:true}).click();await pp68.locator('#pin-login').fill('024681');await pp68.getByRole('button',{name:'부모 PIN 입력값 보기',exact:true}).click();assert.equal(await pp68.locator('#pin-login').getAttribute('type'),'text');await pp68.getByRole('button',{name:'부모 PIN 입력값 숨기기',exact:true}).click();assert.equal(await pp68.locator('#pin-login').getAttribute('type'),'password');
  await pp68.locator('#pin-login').press('Enter');await pp68.getByText('PIN이 일치하지 않습니다.',{exact:true}).waitFor();assert.match(await pp68.locator('#pin-detail').innerText(),/이 브라우저/);
  await pp68.locator('#pin-login').fill('024680');await pp68.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
  await pp68.locator('#pin-login').waitFor();assert.equal(await pp68.locator('#pin-login').inputValue(),'');assert(await pp68.locator('#parent-nav').isHidden());assert.match(await pp68.locator('#pin-detail').innerText(),/다시 입력/);
  await pp68.locator('#pin-login').fill('０２４６８０');
  // Deterministically model the pending screenStart frame firing AFTER the
  // parent starts typing. Old unconditional title focus lost the Enter event.
  const focus77=await pp68.evaluate(()=>{let frame=null;const raf=window.requestAnimationFrame;try{window.requestAnimationFrame=cb=>{frame=cb;return 1};screenStart()}finally{window.requestAnimationFrame=raf}const field=$('pin-login'),title=document.querySelector('#app>section h2');field.focus();title.tabIndex=-1;title.focus({preventScroll:true});const oldLostFocus=document.activeElement===title;field.focus();if(!frame)throw Error('expected pending frame');frame(performance.now());return {oldLostFocus,active:document.activeElement.id,length:field.value.length}});
  assert.deepEqual(focus77,{oldLostFocus:true,active:'pin-login',length:6});await pp68.locator('#pin-login').press('Enter');try{await pp68.locator('#parent-nav').waitFor({state:'visible'})}catch(e){console.log('PIN gate fixture state',await pp68.evaluate(()=>({hidden:document.hidden,mode:gateMode,visible:gateVisible,busy:gateBusy,status:$('pin-status')?.textContent,detail:$('pin-detail')?.textContent,active:document.activeElement?.id,fieldLength:$('pin-login')?.value.length})));throw e}assert.equal(await pp68.evaluate(()=>localStorage.getItem(parentLockKey)),lock68);assert.equal(await pp68.evaluate(()=>localStorage.getItem(profileKey(activeProfile))),original68);
  await pp68.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true})));assert(await pp68.locator('#parent-nav').isHidden());await pp68.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));assert(await pp68.locator('#parent-nav').isHidden());
  await pp68.getByRole('button',{name:'부모 PIN 다시 입력',exact:true}).click();await pp68.locator('#pin-login').fill('024680');
  // Slow hashing is simulated without changing cryptographic computation: status and buttons while pending.
  await pp68.evaluate(()=>{const original=lockHash;lockHash=async(...args)=>{await new Promise(r=>window.releasePinHash=r);return original(...args)}});await pp68.getByRole('button',{name:'잠금 해제',exact:true}).click();
  assert.match(await pp68.locator('#pin-status').innerText(),/확인하는 중/);assert(await pp68.getByRole('button',{name:'잠금 해제',exact:true}).isDisabled());await pp68.evaluate(()=>window.releasePinHash());await pp68.locator('#parent-nav').waitFor({state:'visible'});assert.equal(await pp68.evaluate(()=>localStorage.getItem(parentLockKey)),lock68);
  assert(!(await pp68.evaluate(()=>JSON.stringify(familyBackupLatest()))).includes('pinHash'));await pc68.close();
  console.log('Actual Chrome v77 PIN: delayed title focus retained typed field and legacy-compatible leading zero/full-width, input visibility, keyboard Enter, mismatched status, background fresh locked form, BFCache relock, delayed verification and existing hash/data preserved.');
  // Real grade-three UI: fractional and decimal representations, graphic, no answer reveal, dialogue.
  const tc=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
  await tc.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto',levels:{영어:'2'}},stars:0,diagnostic:{version:1,grade:3,day:'2027-04-16',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const tp=await tc.newPage();await tp.clock.setFixedTime(new Date('2027-04-16T12:00:00+09:00'));await tp.goto(url);
  await tp.getByRole('button',{name:'단원별 연습'}).click();
  await tp.getByRole('button',{name:'분수 자유학습',exact:true}).click();
  assert(await tp.locator('#question-art svg').isVisible());
  const f=await tp.evaluate(()=>current.answer),[num,den]=f.split('/');
  await tp.locator('#answer').fill(den+'/'+num);await tp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await tp.locator('#feedback').innerText(),/다시 (확인|생각)/);if(await tp.locator('#hint-skip').isVisible())await tp.locator('#hint-skip').click();
  await tp.getByRole('button',{name:'다음',exact:true}).click();
  const f2=await tp.evaluate(()=>current.answer);assert.match(f2,/^\d+\/\d+$/);await tp.locator('#answer').fill(f2.split('/').reverse().join('분의 '));await tp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await tp.locator('#feedback').innerText(),/정답!/);
  await tp.getByRole('button',{name:'단원별 연습'}).click();await tp.getByRole('button',{name:'소수 자유학습',exact:true}).click();
  const dec=await tp.evaluate(()=>current.answer);await tp.locator('#answer').fill(dec.replace('.',''));await tp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await tp.locator('#feedback').innerText(),/다시 (확인|생각)/);if(await tp.locator('#hint-skip').isVisible())await tp.locator('#hint-skip').click();
  await tp.getByRole('button',{name:'다음',exact:true}).click();await tp.locator('#answer').fill(await tp.evaluate(()=>current.answer));await tp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await tp.locator('#feedback').innerText(),/정답!/);
  await tp.getByRole('button',{name:'단원별 연습'}).click();await tp.getByRole('button',{name:'생활 영어 회화 자유학습',exact:true}).click();
  assert.equal(await tp.evaluate(()=>current.englishSkill),'듣기 이해');assert(await tp.locator('#answer-audio').isEnabled());assert(await tp.locator('#english-transcript').isHidden());
  await tp.getByRole('button',{name:'글로 보기 · 듣기 대체'}).click();assert.equal(await tp.locator('#english-transcript').innerText(),await tp.evaluate(()=>current.audio));
  await tp.locator('#answer').fill(await tp.evaluate(()=>current.answer));await tp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await tp.locator('#feedback').innerText(),/정답!/);
  await tp.getByRole('button',{name:'다음',exact:true}).click();assert.equal(await tp.evaluate(()=>current.englishSkill),'읽기 이해');
  await tp.locator('#answer').fill(await tp.evaluate(()=>current.answer));await tp.getByRole('button',{name:'확인',exact:true}).click();
  await tp.getByRole('button',{name:'다음',exact:true}).click();assert.equal(await tp.evaluate(()=>current.englishSkill),'표현 연습');if(await tp.evaluate(()=>current.englishBank===20)){assert(await tp.locator('#answer-audio').isEnabled());assert(await tp.locator('#english-reply-audio').isHidden())}else assert(!(await tp.locator('#answer-audio').isEnabled()));
  await tp.locator('#answer').fill(await tp.evaluate(()=>current.aliases[0]||current.answer));await tp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await tp.locator('#feedback').innerText(),/정답!/);assert(await tp.locator('#answer-audio').isEnabled());if(await tp.evaluate(()=>current.englishBank===20))assert(await tp.locator('#english-reply-audio').isVisible());
  assert.equal(await tp.evaluate(()=>state.history.filter(e=>e.mode==='practice'&&!e.practiceHintRetry).length),7);await tc.close();
  console.log('Actual grade-3 Chrome: fraction drawing and reverse-fraction rejection, Korean verbal fraction, decimal-point rejection, correct decimal, English dialogue and alias; seven practice attempts, listening transcript and answer audio gated.');
  // Grade-3 v14 new graph/fraction visualization through actual question controls.
  const gc=await browser.newContext({viewport:{width:390,height:844}});
  await gc.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-2,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:3,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const gp=await gc.newPage();await gp.goto(url);
  await gp.evaluate(()=>{const p=plan(),ctx={date:'2027-09-01',subject:'수학',plan:{version:14,grade:3,levels:{수학:1}}},find=unit=>Array.from({length:40},(_,i)=>generateMath14(ctx,i,unit)).find(q=>q.mathStyle===(unit==='math-data'?'bar-reading':'fraction-comparison'));const chart=find('math-data'),fraction=find('math-fraction');if(!chart||!fraction)throw Error('missing math fixture');p.targets=[0,2,0];p.answers={};p.questions={'수학:0':chart,'수학:1':fraction};save();home()});
  await gp.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).first().click();assert(await gp.locator('#question-art svg').isVisible());assert.match(await gp.locator('#question-art svg').getAttribute('aria-label'),/간식 투표/);
  await gp.getByRole('button',{name:await gp.evaluate(()=>current.answer),exact:true}).click();await gp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await gp.locator('#feedback').innerText(),/정답!/);await gp.getByRole('button',{name:'다음 문제'}).click();
  assert.match(await gp.locator('#question-art svg').getAttribute('aria-label'),/색칠/);await gp.getByRole('button',{name:await gp.evaluate(()=>current.answer),exact:true}).click();await gp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await gp.locator('#feedback').innerText(),/정답!/);
  assert.equal(await gp.evaluate(()=>state.history.filter(e=>e.subject==='수학'&&e.ok).length),2);await gc.close();
  console.log('Actual Chrome new grade-3 variants: bar graph and fraction comparison diagrams, selectable answers and saved correct attempts.');
  // Actual source-backed reading UI with fresh grade-2 fixture, both MC and short.
  const rc=await browser.newContext({viewport:{width:800,height:900}});
  await rc.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const rp=await rc.newPage();await rp.goto(url);
  const reader=await rp.evaluate(()=>{const day=today(),pool=readingPool11(2),start=hash(day+'reading-v11')%pool.length,i=(pool.findIndex(r=>r.id==='bees')-start+pool.length)%pool.length;const a=makeReading11(2,day,i,0);let b;for(let d=1;d<=10&&!b;d++){const seed='2027-03-'+String(d).padStart(2,'0');for(let step=0;step<pool.length;step++){const c=makeReading11(2,seed,step,2);if(c.contentId==='bees'&&c.responseType==='short'){b=c;break}}}if(!b)throw Error('short fixture unavailable');const record=plan();record.targets=[2,0,0];record.questions={'문해력:0':a,'문해력:1':b};record.answers={};save();home();return {a:a.answer,b:b.answer}});
  await rp.getByRole('button',{name:'학습 시작 / 이어 풀기'}).first().click();
  await rp.waitForFunction(()=>document.querySelector('#question-art img')?.naturalWidth>0);
  assert.match(await rp.locator('#reading-skill').innerText(),/글 속 단서/);
  assert.match(await rp.locator('#question-source').innerText(),/출처 사실 대조 완료/);
  await rp.getByRole('button',{name:reader.a,exact:true}).click();await rp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await rp.locator('#feedback').innerText(),/정답!/);
  await rp.getByRole('button',{name:'다음 문제'}).click();assert.match(await rp.locator('#reading-skill').innerText(),/핵심 내용/);
  await rp.locator('#answer').fill('꽃 가루');await rp.getByRole('button',{name:'확인',exact:true}).click();assert.match(await rp.locator('#feedback').innerText(),/정답!/);
  assert.equal(await rp.evaluate(()=>state.history.filter(e=>e.subject==='문해력'&&e.ok).length),2);
  for(const [id,file] of [['rainbow','rainbow'],['coral','coral'],['jikji','jikji'],['woodblocks','woodblocks'],['jupiter','jupiter'],['voyager-2026','voyager']]){
   await rp.evaluate(x=>renderQuestionArt({q:'교육 사진',contentId:x},'문해력'),id);
   assert.equal(await rp.locator('#question-art img').getAttribute('src'),'assets/'+file+'.webp');
   await rp.waitForFunction(()=>document.querySelector('#question-art img')?.naturalWidth>0);
  }
  const newTopic=await rp.evaluate(()=>{const day=today(),order=readingSchedule13(freshProfile(),2,1,day).order;const i=order.indexOf('rainbow');const q=makeReading13(2,day,i,1,order);return {source:isVerifiedReadingSource(q),id:q.contentId,tier:q.readingTier}});
  assert.deepEqual(newTopic,{source:true,id:'rainbow',tier:1});
  console.log('Actual Chrome: all six new licensed education photos decoded and new reading source verified.');
  await rc.close();console.log('Actual Chrome reading: sourced photograph decoded; skill and verified source labels, MC and short-alias grading, history intact.');
  // Two synthetic profiles with the same grade but different diagnostic reading levels.
  const ac=await browser.newContext({viewport:{width:390,height:844}});
  await ac.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');for(const [key,l] of [['learning-v1',0],['learning-v1-secondary',2]])if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:{문해력:{total:5,correct:l===0?1:5,skipped:0,level:l},수학:{total:5,correct:3,skipped:0,level:1},영어:{total:5,correct:3,skipped:0,level:1}}}}))});
  const ap=await ac.newPage();await ap.goto(url);
  await ap.getByRole('button',{name:'학습 시작 / 이어 풀기'}).first().click();assert.match(await ap.locator('#reading-skill').innerText(),/기초 지문/);
  const easy=await ap.evaluate(()=>({id:current.contentId,passage:current.q.split('\n')[0],tier:current.readingTier,opts:!!current.opts}));
  assert.equal(easy.tier,0);assert(easy.opts);
  await ap.locator('#answer').fill(await ap.evaluate(()=>current.answer));await ap.getByRole('button',{name:'확인',exact:true}).click();
  await ap.locator('.profile-card[data-profile="secondary"]').click();await ap.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});
  await ap.getByRole('button',{name:'학습 시작 / 이어 풀기'}).first().click();assert.match(await ap.locator('#reading-skill').innerText(),/도전 지문.*이유·관계/);
  const hard=await ap.evaluate(()=>({id:current.contentId,passage:current.q.split('\n')[0],tier:current.readingTier}));
  assert.equal(hard.id,easy.id);assert.equal(hard.tier,2);assert(hard.passage.length>easy.passage.length);
  assert.equal(await ap.evaluate(()=>state.history?.length||0),0);
  await ap.locator('.profile-card[data-profile="primary"]').click();await ap.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor({state:'visible'});
  assert.equal(await ap.evaluate(()=>state.history.length),1);assert.equal(await ap.evaluate(()=>plan().levels['문해력']),0);
  await ac.close();console.log('Actual Chrome individualized reading: same grade and topic, diagnostic 1/5 vs 5/5 gives short factual vs extended inference; child histories isolated.');
  // Old partially completed v1 diagnostic resumes the identical v1 problem and draft.
  const oldDx=await browser.newContext();
  await oldDx.addInitScript(()=>{const d=new Date(),g=2,year=d.getFullYear()-(d.getMonth()<2?1:0)-1;localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year},stars:0}));localStorage.setItem('learning-draft-v1:primary:'+encodeURIComponent('diagnostic-progress'),JSON.stringify({progress:JSON.stringify({grade:g,results:[true,false]})}));localStorage.setItem('learning-draft-v1:primary:'+encodeURIComponent('diagnostic-answer:'+g+':2'),JSON.stringify({answer:'구 진단 임시 입력'}))});
  const ox=await oldDx.newPage();await ox.goto(url);await ox.getByRole('button',{name:'기초 진단 이어하기'}).click();
  assert.equal(await ox.evaluate(()=>diagnosticSession.version),1);assert.equal(await ox.evaluate(()=>current.q),await ox.evaluate(()=>diagnosticBank(2,1)[2].q));assert.equal(await ox.locator('#answer').inputValue(),'구 진단 임시 입력');assert.deepEqual(await ox.evaluate(()=>diagnosticSession.results),[true,false]);
  await oldDx.close();
  console.log('Actual Chrome old diagnostic v1 resumes identical question/result/draft; new v2 diagnostic stores per-skill evidence.');
  // Optional long-answer reading: isolated child, draft, parent gate, revise and retain both attempts.
  const old2=await browser.newContext({viewport:{width:390,height:844}});
  const op2=await old2.newPage();await op2.goto(url);
  await op2.evaluate(()=>{const g=diagnosticGrade(grade(today()));writeDraft(activeProfile,'diagnostic-progress',{progress:JSON.stringify({grade:g,bankVersion:2,results:Array(10).fill(true)})});writeDraft(activeProfile,'diagnostic-answer:v2:'+g+':10',{answer:'구 영어 답안'});home()});
  await op2.getByRole('button',{name:'기초 진단 이어하기'}).click();assert.equal(await op2.evaluate(()=>diagnosticSession.version),2);assert.equal(await op2.evaluate(()=>current.q),await op2.evaluate(()=>diagnosticEnglish(diagnosticGrade(grade(today())))[0].q));assert.equal(await op2.locator('#answer').inputValue(),'구 영어 답안');await old2.close();
  console.log('Actual Chrome v2 diagnostic resume: existing English question and draft preserved.');
  const sc=await browser.newContext({viewport:{width:390,height:844}});
  await sc.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');for(const key of ['learning-v1','learning-v1-secondary'])if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const sr=await sc.newPage();sr.on('dialog',d=>d.accept());await sr.goto(url);
  await sr.getByRole('button',{name:'생각 쓰기',exact:true}).click();
  const text='글의 이유를 내 말로 설명해요. <img src=x onerror=alert(1)>';
  await sr.locator('#answer').fill(text);await sr.getByRole('button',{name:'오늘의 학습',exact:true}).click();
  await sr.getByRole('button',{name:'생각 쓰기',exact:true}).click();assert.equal(await sr.locator('#answer').inputValue(),text);
  await sr.reload();await sr.getByRole('button',{name:'생각 쓰기',exact:true}).click();assert.equal(await sr.locator('#answer').inputValue(),text);
  await sr.getByRole('button',{name:'부모님에게 보여주기'}).click();assert.match(await sr.locator('#feedback').innerText(),/부모님이 읽어/);
  assert.equal(await sr.locator('#reflection-history img').count(),0);assert.match(await sr.locator('#reflection-history').innerText(),/<img src=x/);
  assert.equal(await sr.evaluate(()=>state.history?.length||0),0);assert.equal(await sr.evaluate(()=>state.stars),0);
  assert.equal(await sr.evaluate(()=>parentReflectionScreen()),false);
  await openParent(sr);await sr.getByRole('button',{name:'생각 쓰기 확인'}).click();await sr.getByRole('button',{name:/부모 확인 대기/}).click();
  assert.equal(await sr.locator('#parent-reflection-answer').innerText(),text);await sr.getByRole('button',{name:'다시 생각할 질문 보내기'}).click();assert.match(await sr.locator('#feedback').innerText(),/한마디 적어/);
  await sr.locator('#reflection-feedback').fill('어떤 문장이 근거인지 찾아 보세요.');await sr.getByRole('button',{name:'다시 생각할 질문 보내기'}).click();
  await sr.getByRole('button',{name:'아이 화면으로'}).click();await sr.getByRole('button',{name:'생각 쓰기',exact:true}).click();assert.match(await sr.locator('#reflection-history').innerText(),/어떤 문장이 근거/);
  await sr.locator('#answer').fill('글 속 단서를 찾아 다시 설명했습니다.');await sr.getByRole('button',{name:'부모님에게 보여주기'}).click();
  await openParent(sr);await sr.getByRole('button',{name:'생각 쓰기 확인'}).click();await sr.getByRole('button',{name:/부모 확인 대기/}).click();
  await sr.locator('#reflection-feedback').fill('근거를 잘 설명했어요.');await sr.getByRole('button',{name:'확인하고 격려하기'}).click();
  const result=await sr.evaluate(()=>familyBackup(activeProfile,state).profiles.primary.reflections[today()]);
  assert.equal(result.attempts.length,2);assert.equal(result.attempts[0].review.choice,'revise');assert.equal(result.attempts[1].review.choice,'encourage');
  await sr.getByRole('button',{name:'아이 화면으로'}).click();await sr.locator('.profile-card[data-profile="secondary"]').click();await sr.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});
  assert.equal(await sr.evaluate(()=>Object.keys(state.reflections||{}).length),0);await sc.close();
  console.log('Actual Chrome reflection: draft survives menu/reload; literal text safe; no auto score/history; PIN parent review/revise/encourage, both attempts retained and sibling isolated.');
  // Responsive portrait/landscape and upper-grade actual UI, isolated synthetic profiles.
  let responsive=0;
  for(const [width,height] of [[320,640],[360,780],[390,844],[600,960],[768,1024],[1024,768],[1280,800],[844,390]]){
   const c=await browser.newContext({viewport:{width,height},hasTouch:true});
   await c.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-5,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:6,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
   const p=await c.newPage(); const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(url);
   const check=async label=>{const data=await p.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth,small:[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length&&b.getBoundingClientRect().height<43).map(b=>b.textContent)}));assert(data.w<=data.v+1,width+' '+label+' overflow '+JSON.stringify(data));assert.equal(data.small.length,0,width+' '+label+' small '+data.small);responsive++};
   await check('home');if(width>=900&&width>height)assert.equal(await p.locator('#app').evaluate(e=>getComputedStyle(e).display),'grid');
   await p.getByRole('button',{name:'단원별 연습',exact:true}).click();await check('units');
   assert(await p.getByRole('button',{name:'비와 비율 자유학습',exact:true}).isVisible());assert.equal(await p.getByRole('button',{name:'각도 자유학습',exact:true}).count(),0);
   await p.getByRole('button',{name:'비와 비율 자유학습',exact:true}).click();await check('practice');
   await p.locator('#answer').fill(String(await p.evaluate(()=>current.answer))+'%');await p.getByRole('button',{name:'확인',exact:true}).click();assert.match(await p.locator('#feedback').innerText(),/정답/);
   // Daily fixture draws actual circle diagram and checks typed decimal with unit.
   await p.getByRole('button',{name:'오늘의 학습',exact:true}).click();
   await p.evaluate(()=>{const p=plan(),ctx={date:'2027-09-01',subject:'수학',plan:{version:15,grade:6,levels:{수학:1}}};const circle=Array.from({length:20},(_,i)=>generateMath15(ctx,i,'math-circle')).find(q=>q.upperStyle==='circle-area');p.targets=[0,1,0];p.answers={};p.questions={'수학:0':circle};save();home()});
   await p.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).click();await check('circle question');
   assert(await p.locator('#question-art svg').isVisible());const a=String(await p.evaluate(()=>current.answer));await p.locator('#answer').fill((a.includes('.')?a+'0':a+'.0')+'cm²');await p.getByRole('button',{name:'확인',exact:true}).click();assert.match(await p.locator('#feedback').innerText(),/정답/);
   await p.getByRole('button',{name:'용돈기입장',exact:true}).click();await check('allowance');
   await openParent(p);await check('parent report');await p.getByRole('button',{name:'부모 설정',exact:true}).click();await check('parent settings');
   assert.deepEqual(errors,[]);await c.close();
  }
  console.log('Responsive actual Chrome: '+responsive+' screen checks across 8 viewport sizes, no horizontal overflow, 44px button targets; grade 6 ratio, circle art and typed units correct.');
  // New educational mini-games: isolated child profiles, resume, one-time reward, actual UI.
  const mc=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await mc.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');for(const key of ['learning-v1','learning-v1-secondary'])if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const mp=await mc.newPage();const gameErrors=[];mp.on('pageerror',e=>gameErrors.push(e.message));await mp.goto(url);
  const academic=await mp.evaluate(()=>JSON.stringify({records:state.records,history:state.history,diagnostic:state.diagnostic}));
  const go=async name=>{await mp.getByRole('button',{name:'탐험 놀이터',exact:true}).click();await mp.getByRole('button',{name:name+' 시작',exact:true}).click()};
  const mission=async title=>mp.locator('.mission-grid article').filter({has:mp.getByRole('heading',{name:title,exact:true})}).getByRole('button').click();
  const step=async name=>mp.getByRole('button',{name,exact:true}).click();
  const fit=async()=>{const v=await mp.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth,min:Math.min(...Array.from(document.querySelectorAll('#mini-game-board button')).map(e=>e.getBoundingClientRect().height))}));assert(v.w<=v.v+1&&v.min>=44,JSON.stringify(v))};
  await go('길찾기 로봇');await mission('꽃밭 산책');await fit();
  await step('← 왼쪽');assert.match(await mp.locator('#mini-status').innerText(),/벽이나 지도 바깥/);
  await step('→ 오른쪽');assert.deepEqual(await mp.evaluate(()=>state.miniGameSessions.maze['m1-1'].path),[0,1]);
  await step('← 미션 목록');await mission('다리 건너기');await step('← 미션 목록');await mission('꽃밭 산책');
  assert.deepEqual(await mp.evaluate(()=>state.miniGameSessions.maze['m1-1'].path),[0,1]);
  await mp.reload();await go('길찾기 로봇');await mission('꽃밭 산책');
  assert.deepEqual(await mp.evaluate(()=>state.miniGameSessions.maze['m1-1'].path),[0,1]);
  for(const d of ['→ 오른쪽','→ 오른쪽','↓ 아래','↓ 아래','↓ 아래'])await step(d);
  assert.match(await mp.locator('#mini-status').innerText(),/별 1개/);assert.equal(await mp.evaluate(()=>state.stars),1);
  await step('다시 도전');for(const d of ['→ 오른쪽','→ 오른쪽','→ 오른쪽','↓ 아래','↓ 아래','↓ 아래'])await step(d);
  assert.equal(await mp.evaluate(()=>state.stars),1);
  await go('영어 카드 짝맞추기');await mission('카드 꾸러미 1');await fit();
  await mp.locator('[data-pair="e0"]').click();await mp.locator('[data-pair="k1"]').click();assert.match(await mp.locator('#mini-status').innerText(),/다른 뜻/);
  await mp.locator('[data-pair="k0"]').click();assert.deepEqual(await mp.evaluate(()=>state.miniGameSessions.pairs['p2-1'].matched),[0]);
  await mp.locator('.profile-card[data-profile="secondary"]').click();await mp.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});assert.equal(await mp.evaluate(()=>state.stars),0);assert.equal(await mp.evaluate(()=>Object.keys(state.miniGameSessions||{}).length),0);
  await mp.locator('.profile-card[data-profile="primary"]').click();await mp.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor({state:'visible'});
  await go('영어 카드 짝맞추기');await mission('카드 꾸러미 1');assert(await mp.locator('[data-pair="e0"]').isDisabled());
  for(let i=1;i<4;i++){await mp.locator('[data-pair="e'+i+'"]').click();await mp.locator('[data-pair="k'+i+'"]').click()}
  assert.equal(await mp.evaluate(()=>state.stars),2);
  await go('지식 단서 탐정');await mission('건강한 손');await fit();
  assert.equal(await mp.locator('[data-answer]').count(),0);await mp.locator('[data-clue="1"]').click();assert.equal(await mp.locator('[data-answer]').count(),0);
  await mp.locator('[data-clue="0"]').click();assert.equal(await mp.locator('[data-answer]').count(),3);
  await mp.getByRole('button',{name:'비누로 손가락 사이까지 문지른다',exact:true}).click();assert.equal(await mp.evaluate(()=>state.stars),3);
  await mp.setViewportSize({width:320,height:640});await fit();await mp.setViewportSize({width:768,height:1024});await fit();await mp.setViewportSize({width:1024,height:768});await fit();
  assert.equal(await mp.evaluate(()=>JSON.stringify({records:state.records,history:state.history,diagnostic:state.diagnostic})),academic);
  const mg=await mp.evaluate(()=>familyBackup(activeProfile,state));assert.equal(mg.profiles.primary.miniGameSessions.maze['m1-1'].path.at(-1),15);assert.equal(mg.profiles.primary.miniGameSessions.pairs['p2-1'].matched.length,4);assert.equal(mg.profiles.secondary.miniGameSessions,undefined);
  await go('길찾기 로봇');await openParent(mp);assert.match(await mp.locator('#app').innerText(),/탐험 놀이터 · 학습 성적과 별도/);assert.deepEqual(gameErrors,[]);await mc.close();
  console.log('Actual Chrome v37: three games solved, wall/incorrect clues/cards blocked, same and different mission resume after reload/profile switch, one-time rewards, family backup and academic isolation, phone/tablet fit.');
  // v38 character edits and map growth; isolated fixture with earlier stars/building/companion.
  const wc=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await wc.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');for(const [key,p] of [['learning-v1',{stars:15,buildings:[0],avatar:1,profileCharacter:2}],['learning-v1-secondary',{stars:0,profileCharacter:4}]])if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))},...p}))});
  const wp=await wc.newPage();const visualErrors=[];wp.on('pageerror',e=>visualErrors.push(e.message));await wp.goto(url);
  const originalAcademic=await wp.evaluate(()=>JSON.stringify({records:state.records,history:state.history,diagnostic:state.diagnostic}));
  const viewFit=async()=>{const o=await wp.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth,small:[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length&&b.getBoundingClientRect().height<43).map(b=>b.textContent)}));assert(o.w<=o.v+1&&o.small.length===0,JSON.stringify(o))};
  await wp.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();await viewFit();
  assert.equal(await wp.locator('.character-grid:not(.background-grid) .explorer-portrait').count(),14);assert.equal(await wp.locator('.accessory-grid .explorer-portrait').count(),10);assert.equal(await wp.locator('.background-grid .explorer-portrait').count(),8);
  await wp.getByRole('button',{name:'곰',exact:true}).click();await wp.getByRole('button',{name:'별 배지',exact:true}).click();
  assert.equal(await wp.locator('.profile-card[data-profile="primary"] svg').getAttribute('data-explorer'),'5');assert.equal(await wp.locator('.profile-card[data-profile="primary"] svg').getAttribute('data-accessory'),'2');
  assert.equal(await wp.evaluate(()=>state.avatar),1);assert.equal(await wp.evaluate(()=>state.stars),15);
  await wp.locator('.profile-card[data-profile="secondary"]').click();await wp.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});
  await wp.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();await wp.getByRole('button',{name:'목도리',exact:true}).click();assert.equal(await wp.evaluate(()=>state.profileAccessory),3);
  await wp.locator('.profile-card[data-profile="primary"]').click();await wp.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor({state:'visible'});
  assert.equal(await wp.evaluate(()=>state.profileAccessory),2);assert.equal(await wp.evaluate(()=>state.profileCharacter),5);
  await wp.getByRole('button',{name:'탐험 놀이터',exact:true}).click();
  assert.equal(await wp.locator('.game-hub-hero .hero-avatar svg').getAttribute('data-explorer'),'5');assert.equal(await wp.locator('.game-hub-hero .companion-chip svg').getAttribute('data-explorer'),'1');
  await wp.getByRole('button',{name:'탐험 친구 선택',exact:true}).click();await viewFit();
  await wp.locator('.companion-grid article').filter({has:wp.getByRole('heading',{name:'부엉이',exact:true})}).getByRole('button',{name:'함께 탐험하기'}).click();
  assert.equal(await wp.evaluate(()=>state.avatar),3);assert.equal(await wp.evaluate(()=>state.stars),15);assert.equal(await wp.evaluate(()=>state.profileCharacter),5);
  await wp.getByRole('button',{name:'← 놀이터'}).click();await wp.getByRole('button',{name:'탐험 마을',exact:true}).click();
  assert.equal(await wp.locator('.village-map [data-built="true"]').count(),1);assert.equal(await wp.locator('.village-map [data-built="false"]').count(),3);
  for(const [width,height] of [[320,640],[390,844],[768,1024],[1024,768]]){await wp.setViewportSize({width,height});await viewFit()}
  assert.equal(await wp.locator('.village-traveler>.explorer-portrait').getAttribute('data-accessory'),'2');
  await wp.getByRole('button',{name:'별 5개로 건설',exact:true}).click();
  assert.equal(await wp.locator('.village-map [data-building="1"]').getAttribute('data-built'),'true');assert.equal(await wp.evaluate(()=>villageSummary(state).available),7);assert.equal(await wp.evaluate(()=>state.stars),15);
  assert(await wp.getByRole('button',{name:'별 1개 더 필요',exact:true}).isDisabled());
  await wp.reload();await wp.getByRole('button',{name:'탐험 놀이터',exact:true}).click();await wp.getByRole('button',{name:'탐험 마을',exact:true}).click();
  assert.equal(await wp.locator('.village-map [data-built="true"]').count(),2);
  assert.deepEqual(await wp.evaluate(()=>state.buildings),[0,1]);assert.equal(await wp.evaluate(()=>JSON.stringify({records:state.records,history:state.history,diagnostic:state.diagnostic})),originalAcademic);
  await wp.getByRole('button',{name:'← 놀이터'}).click();await wp.getByRole('button',{name:'탐험 도감',exact:true}).click();assert.equal(await wp.locator('.badge-card .earned').count(),3);await viewFit();
  const vf=await wp.evaluate(()=>familyBackup(activeProfile,state));assert.equal(vf.profiles.primary.profileAccessory,2);assert.equal(vf.profiles.secondary.profileAccessory,3);assert.deepEqual(vf.profiles.primary.buildings,[0,1]);assert.equal(vf.profiles.primary.avatar,3);
  await openParent(wp);assert.match(await wp.locator('#app').innerText(),/탐험 마을 완공 2\/4/);assert.deepEqual(visualErrors,[]);await wc.close();
  console.log('Actual Chrome v38: 6 avatars/4 accessories, sibling customization persistence, unlocked companion separate, construction budget and map update, 4 mobile/tablet viewports, collection and family backup, original academic data exact.');
  // v61 earned-only learning rewards and expanded identity. Actual new daily
  // attempts plus pre-existing synthetic six questions, no star conversion.
  const ec=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
  await ec.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const d='2026-12-27',p='2026-12-26',subjects=['문해력','수학','영어'],levels=Object.fromEntries(subjects.map(s=>[s,1])),diagnostic={version:1,grade:2,day:d,scores:Object.fromEntries(subjects.map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))};const answers=Object.fromEntries(subjects.flatMap(s=>[0,1].map(i=>[s+':'+i,{first:true,last:true}])));const record={version:21,grade:2,levels,targets:[1,1,1],answers:{},questions:{}};localStorage.setItem('learning-v1',JSON.stringify({records:{[p]:{version:21,grade:2,levels,targets:[2,2,2],answers},[d]:record},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},diagnostic,stars:0}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},diagnostic,stars:0}))});
  const ep=await ec.newPage();await ep.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await ep.goto(url);
  const firstReward=await ep.evaluate(()=>explorerRewardSummary(state));assert.equal(firstReward.xp,46);assert.equal(firstReward.coins,10);
  for(let i=0;i<3;i++){
   await ep.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).first().click();
   assert.equal(await ep.locator('.explorer-celebration').count(),0);
   assert.equal(await ep.locator('.profile-card[aria-pressed="true"] .explorer-actor').evaluate(n=>getComputedStyle(n).animationName),'none');
   await ep.locator('#answer').fill(await ep.evaluate(()=>current.answer));await ep.getByRole('button',{name:'확인',exact:true}).click();assert.match(await ep.locator('#feedback').innerText(),/XP/);
   await ep.locator('.explorer-celebration').waitFor();assert.equal(await ep.locator('.explorer-celebration .explorer-actor').evaluate(n=>getComputedStyle(n).animationName),'explorer-cheer');
   assert.match(await ep.locator('.explorer-celebration').innerText(),i===2?/하루 학습 완료/:/과목 학습 완료/);
   await ep.locator('#next').click()
  }
  const reward=await ep.evaluate(()=>explorerRewardSummary(state));assert.equal(reward.xp,86);assert.equal(reward.level,2);assert.equal(reward.coins,19);assert.equal(await ep.evaluate(()=>state.stars),3);
  const academic61=await ep.evaluate(()=>JSON.stringify({records:state.records,stars:state.stars,history:state.history,diagnostic:state.diagnostic}));
  await ep.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();
  await ep.getByRole('button',{name:'숲 탐험가',exact:true}).click();assert.equal(await ep.locator('.character-preview svg').getAttribute('data-explorer'),'6');
  const savedMotion=await ep.evaluate(()=>JSON.stringify(state));
  const actor=ep.locator('.character-preview .explorer-actor'),eye=ep.locator('.character-preview .explorer-eyes');
  assert.equal(await actor.evaluate(n=>getComputedStyle(n).animationName),'explorer-idle');assert.equal(await eye.evaluate(n=>getComputedStyle(n).animationName),'explorer-blink');
  assert.equal(await ep.locator('.character-grid:not(.background-grid) button .explorer-actor').first().evaluate(n=>getComputedStyle(n).animationName),'none');
  const greet=ep.getByRole('button',{name:'캐릭터 인사하기',exact:true});await greet.click();assert.equal(await actor.evaluate(n=>getComputedStyle(n).animationName),'explorer-wave');assert.match(await ep.locator('#explorer-greeting-message').innerText(),/안녕/);
  await ep.waitForFunction(()=>!document.querySelector('.character-preview svg').classList.contains('explorer-greeting'));
  await ep.emulateMedia({reducedMotion:'reduce'});assert.equal(await actor.evaluate(n=>getComputedStyle(n).animationName),'none');await greet.click();assert.equal(await actor.evaluate(n=>getComputedStyle(n).animationName),'none');assert.equal(await ep.evaluate(()=>JSON.stringify(state)),savedMotion);await ep.emulateMedia({reducedMotion:'no-preference'});

  await ep.locator('[data-shop-item="character:10"]').click();assert.equal(await ep.evaluate(()=>explorerRewardSummary(state).coins),13);assert.equal(await ep.locator('.character-preview svg').getAttribute('data-explorer'),'10');
  await ep.locator('[data-shop-item="accessory:4"]').click();assert.equal(await ep.evaluate(()=>explorerRewardSummary(state).coins),9);
  await ep.locator('[data-shop-item="background:2"]').click();assert.equal(await ep.evaluate(()=>explorerRewardSummary(state).coins),4);assert.equal(await ep.locator('.character-preview svg').getAttribute('data-background'),'2');assert.equal(await ep.locator('.profile-card[data-profile="primary"] svg').getAttribute('data-background'),'2');
  await ep.locator('[data-shop-item="character:10"]').click();assert.equal(await ep.evaluate(()=>explorerRewardSummary(state).coins),4);assert.equal(await ep.evaluate(()=>state.explorerStyle.owned.length),3);
  assert(await ep.locator('[data-shop-item="character:12"]').isDisabled());assert(await ep.locator('[data-shop-item="background:6"]').isDisabled());assert.equal(await ep.evaluate(()=>unlockExplorer('character',12)),false);assert.equal(await ep.evaluate(()=>explorerRewardSummary(state).coins),4);
  assert.equal(await ep.evaluate(()=>JSON.stringify({records:state.records,stars:state.stars,history:state.history,diagnostic:state.diagnostic})),academic61);
  for(const width of [320,390,800,1280]){await ep.setViewportSize({width,height:844});assert(await ep.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert(await ep.locator('.character-preview svg').isVisible())}
  await ep.reload();await ep.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();assert.equal(await ep.locator('.character-preview svg').getAttribute('data-accessory'),'4');assert.equal(await ep.locator('.character-preview svg').getAttribute('data-background'),'2');
  await ep.locator('.profile-card[data-profile="secondary"]').click();await ep.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor();assert.equal(await ep.evaluate(()=>explorerRewardSummary(state).coins),0);assert.equal(await ep.evaluate(()=>state.explorerStyle),undefined);
  await ep.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();assert(await ep.locator('[data-shop-item="character:10"]').isDisabled());
  await ep.locator('.profile-card[data-profile="primary"]').click();await ep.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor();const family61=await ep.evaluate(()=>familyBackupLatest());assert.deepEqual(family61.profiles.primary.explorerStyle.owned,['character:10','accessory:4','background:2']);assert.equal(family61.profiles.secondary.explorerStyle,undefined);assert(await ep.evaluate(()=>validFamily(familyBackupLatest())));
  // Restore the exact synthetic family after selecting a different free character.
  await ep.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();await ep.getByRole('button',{name:'별빛 탐험가',exact:true}).click();assert.equal(await ep.locator('.character-preview svg').getAttribute('data-explorer'),'7');
  await ep.evaluate(f=>replaceFamily(f),family61);await ep.reload();await ep.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();assert.equal(await ep.locator('.character-preview svg').getAttribute('data-explorer'),'10');assert.equal(await ep.evaluate(()=>explorerRewardSummary(state).coins),4);await ec.close();
  console.log('Actual Chrome v61: earned XP/coin from actual daily submissions, 14 characters/10 accessories/8 backgrounds, level/coin locks, free people, unique purchases, reload, sibling and backup isolation, 320/390/800/1280 layout, academic and stars unchanged by cosmetics. v62 visible animated actor/eyes, tap greeting, reduced motion, saved-stage celebration and study header stillness verified.');
  // v39 actual lower-grade learning: diagram, optional hints, note-only draft and parent review.
  const nc=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await nc.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const npage=await nc.newPage(),learningErrors=[];npage.on('pageerror',e=>learningErrors.push(e.message));await npage.goto(url);
  await npage.evaluate(()=>{const p=plan(),ctx={date:today(),subject:'수학',plan:p};const math=Array.from({length:40},(_,i)=>generateMath17(ctx,i,'math-sub')).find(q=>q.story17?.type==='comparison');const reading=Array.from({length:34},(_,i)=>makeReading13(2,today(),i,1)).find(q=>q.contentId==='budget');if(!math||!reading)throw Error('fixture unavailable');p.targets=[1,1,0];p.answers={};p.questions={'문해력:0':reading,'수학:0':math};save();home()});
  const verifyFit=async()=>{const v=await npage.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));assert(v.w<=v.v+1,JSON.stringify(v))};
  await npage.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).first().click();
  assert(await npage.locator('.reading-passage').isVisible());assert(await npage.locator('.reading-prompt').isVisible());assert(await npage.locator('.economy-context-art').isVisible());assert.match(await npage.locator('#question-source').innerText(),/출처 사실 대조 완료/);
  await npage.locator('.learning-hint summary').click();assert(await npage.locator('.learning-hint[open] p').isVisible());assert.equal(await npage.evaluate(()=>Object.keys(plan().answers).length),0);await verifyFit();
  await npage.getByRole('button',{name:'오늘의 학습',exact:true}).click();await npage.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).nth(1).click();
  assert.equal(await npage.locator('.story-model').getAttribute('data-story-model'),'comparison');assert.match(await npage.locator('.story-model').getAttribute('aria-label'),/차이 \?/);
  const note='먼저 큰 수에서 작은 수를 빼요. <img src=x>';
  await npage.locator('#work-note').fill(note);assert.equal(await npage.locator('#answer').inputValue(),'');
  await npage.getByRole('button',{name:'오늘의 학습',exact:true}).click();await npage.reload();await npage.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).nth(1).click();
  assert.equal(await npage.locator('#work-note').inputValue(),note);assert.equal(await npage.locator('#answer').inputValue(),'');
  for(const [width,height] of [[320,640],[390,844],[768,1024],[1024,768]]){await npage.setViewportSize({width,height});await verifyFit()}
  await npage.locator('.learning-hint summary').click();assert(await npage.locator('.learning-hint[open] p').isVisible());assert.equal(await npage.evaluate(()=>state.stars),0);
  await npage.locator('#answer').fill(await npage.evaluate(()=>current.answer));await npage.getByRole('button',{name:'확인',exact:true}).click();assert.match(await npage.locator('#feedback').innerText(),/정답!/);
  assert(await npage.locator('#work-note').evaluate(e=>e.readOnly));assert.equal(await npage.evaluate(()=>state.history.at(-1).workNote),note);assert.equal(await npage.evaluate(()=>state.stars),1);
  await npage.getByRole('button',{name:'단원별 연습',exact:true}).click();await npage.getByRole('button',{name:'덧셈 자유학습',exact:true}).click();
  assert(await npage.locator('.story-model').isVisible());await npage.locator('#work-note').fill('두 수를 모아요.');await npage.locator('#answer').fill(await npage.evaluate(()=>current.answer));await npage.getByRole('button',{name:'확인',exact:true}).click();
  assert.equal(await npage.evaluate(()=>state.history.at(-1).workNote),'두 수를 모아요.');assert.equal(await npage.evaluate(()=>state.history.at(-1).mode),'practice');assert.equal(await npage.evaluate(()=>state.stars),1);assert.equal(await npage.evaluate(()=>Object.keys(plan().answers).length),1);
  await openParent(npage);const notes=npage.locator('.work-note-report');assert.equal(await notes.count(),2);assert.match(await npage.locator('#app').innerText(),/자동 채점하지 않습니다/);assert.equal(await notes.locator('img').count(),0);assert.match(await notes.last().innerText(),/<img src=x>/);
  const backup39=await npage.evaluate(()=>familyBackup(activeProfile,state));assert.equal(backup39.profiles.primary.history[0].workNote,note);assert.deepEqual(learningErrors,[]);await nc.close();
  console.log('Actual Chrome v39: split sourced reading, contextual artwork, no-answer hints, story diagram, note-only draft reload, daily/practice notes and numeric accuracy separation, family backup and parent literal text safety, 4 mobile/tablet views.');
  // v40 review-only queue with old snapshots, future reservation and missing-original exclusion.
  const rc40=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await rc40.addInitScript(()=>{const now=new Date(),year=now.getFullYear()-(now.getMonth()<2?1:0)-1,fmt=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),move=n=>{const d=new Date(now);d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return fmt(d)},day=move(0),d1=move(-2),d2=move(-1),future=move(1),q={q:'3 + 4는?',answer:'7',ex:'3 + 4 = 7',unit:'math-add'},r={q:'근거를 고르세요',answer:'책',ex:'책',unit:'reading-facts'},e={q:'Hello 뜻?',answer:'안녕',ex:'인사',unit:'english-words'},wrong={first:false,last:false,stage:0,due:d1,attempts:1,ever:false},spaced={first:false,last:true,stage:4,due:day,attempts:3,ever:true},later={first:false,last:true,stage:1,due:future,attempts:2,ever:true};
   if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:3,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))},records:{[d1]:{version:17,grade:2,targets:[0,3,0],answers:{'수학:0':wrong,'수학:2':later},questions:{'수학:0':q,'수학:1':q,'수학:2':q}},[d2]:{version:17,grade:2,targets:[1,1,1],answers:{'문해력:0':{...wrong,first:true,ever:true,due:d2},'영어:0':spaced,'수학:0':{...wrong,due:d2}},questions:{'문해력:0':r,'영어:0':e}}}}))});
  const rev=await rc40.newPage(),err40=[];rev.on('pageerror',e=>err40.push(e.message));await rev.goto(url);
  const initial40=await rev.evaluate(()=>({day:today(),daily:JSON.stringify(plan()),d1:reviewRows(state,today()).due[0].d,d2:reviewRows(state,today()).due[1].d}));
  const revFit=async()=>{const o=await rev.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));assert(o.w<=o.v+1,JSON.stringify(o))};
  await rev.getByRole('button',{name:'오답 복습',exact:true}).click();assert.match(await rev.locator('.review-metrics').innerText(),/오늘 복습\s*3문항/);assert.match(await rev.locator('.review-metrics').innerText(),/다음 복습\s*1문항/);assert.match(await rev.locator('#app').innerText(),/원문이 저장되지 않은 1문항/);
  await revFit();await rev.getByRole('button',{name:'오늘 복습 시작 (최대 10문항)'}).click();assert.match(await rev.locator('#app h2').innerText(),/오답 복습 · 수학 · 1\/3/);
  await rev.locator('#answer').fill('6');await rev.getByRole('button',{name:'← 복습 목록'}).click();await rev.reload();
  await rev.getByRole('button',{name:'오답 복습',exact:true}).click();await rev.getByRole('button',{name:'오늘 복습 시작 (최대 10문항)'}).click();assert.equal(await rev.locator('#answer').inputValue(),'6');
  await rev.locator('#answer').fill('7');await rev.getByRole('button',{name:'확인',exact:true}).click();assert.match(await rev.locator('#feedback').innerText(),/정답!/);assert.equal(await rev.evaluate(()=>state.stars),4);
  await rev.locator('#answer').fill('999');await rev.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await rev.evaluate(()=>state.history.length),1);
  await rev.getByRole('button',{name:'다음 복습'}).click();assert.match(await rev.locator('#app h2').innerText(),/문해력 · 2\/3/);
  await rev.locator('#answer').fill('틀린 답');await rev.getByRole('button',{name:'확인',exact:true}).click();if(await rev.locator('#hint-skip').isVisible())await rev.locator('#hint-skip').click();await rev.getByRole('button',{name:'다음 복습'}).click();assert.match(await rev.locator('#app h2').innerText(),/영어 · 3\/3/);
  await rev.locator('#answer').fill('안녕');await rev.getByRole('button',{name:'확인',exact:true}).click();await rev.getByRole('button',{name:'복습 결과'}).click();assert.match(await rev.locator('#app').innerText(),/3문항을 다시 생각했고 2문항/);
  assert.equal(await rev.evaluate(()=>date),initial40.day);
  const after40=await rev.evaluate(({d1,d2})=>({today:JSON.stringify(plan()),newKey:state.records[d1].answers['수학:1'],first:state.records[d2].answers['문해력:0'].first,stage:state.records[d2].answers['영어:0'].stage,due:state.records[d2].answers['영어:0'].due,modes:state.history.map(e=>e.mode),count:reviewRows(state,today()).due.length,future:reviewRows(state,today()).future.length,stars:state.stars}),initial40);
  assert.equal(after40.today,initial40.daily);assert.equal(after40.newKey,undefined);assert.equal(after40.first,true);assert.equal(after40.stage,5);assert.equal(after40.due,null);assert.deepEqual(after40.modes,['review','review','review','review']);assert.equal(after40.count,0);assert.equal(after40.future,3);assert.equal(after40.stars,4);
  await rev.getByRole('button',{name:'복습 목록으로'}).click();assert.match(await rev.locator('.review-metrics').innerText(),/오늘 복습\s*0문항/);assert.match(await rev.locator('.review-metrics').innerText(),/다음 복습\s*3문항/);
  for(const [width,height] of [[320,640],[390,844],[768,1024],[1024,768]]){await rev.setViewportSize({width,height});await revFit()}
  await rev.getByRole('button',{name:'오늘의 학습',exact:true}).click();assert.equal(await rev.evaluate(()=>date),initial40.day);assert.equal(await rev.evaluate(()=>reviewSession),null);
  await openParent(rev);assert.match(await rev.locator('#app').innerText(),/오답·간격복습 4회/);assert.match(await rev.locator('#app').innerText(),/오늘 복습 0문항 · 향후 예정 3문항/);
  const back40=await rev.evaluate(()=>familyBackup(activeProfile,state));assert.equal(back40.profiles.primary.history.filter(e=>e.mode==='review').length,4);assert.deepEqual(err40,[]);await rc40.close();
  console.log('Actual Chrome v40: due/future/missing originals separated, reload draft, review-only three-question queue, duplicate submit blocked, no new daily progress, five-stage schedule completion, one-time stars, parent and family backup, 4 mobile/tablet views.');
  // v41: compact focus UI uses profile-local preferences; actual input and IME behavior.
  const fc=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await fc.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');for(const k of ['learning-v1','learning-v1-secondary'])if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const fp=await fc.newPage(),focusErrors=[];fp.on('pageerror',e=>focusErrors.push(e.message));await fp.goto(url);
  await fp.evaluate(()=>{const p=plan(),q=i=>generateMath17({date:today(),subject:'수학',plan:p},i,'math-add');p.targets=[0,2,0];p.answers={};p.questions={'수학:0':q(0),'수학:1':q(1)};save();home()});
  await fp.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).click();
  assert(await fp.locator('#study-toolbar').isVisible());assert.equal(await fp.locator('#answer').getAttribute('inputmode'),'numeric');
  await fp.locator('#answer').fill('123');await fp.locator('#work-note').fill('먼저 수를 모아요.');
  const initialFocus=await fp.evaluate(()=>JSON.stringify(state));
  await fp.getByRole('button',{name:'문제만 보기',exact:true}).click();
  assert(await fp.locator('main>header').isHidden());assert(await fp.locator('#child-nav').isHidden());assert(await fp.locator('#profile-picker').isHidden());assert.equal(await fp.locator('#study-focus-toggle').getAttribute('aria-pressed'),'true');
  assert.equal(await fp.locator('#answer').inputValue(),'123');assert.equal(await fp.locator('#work-note').inputValue(),'먼저 수를 모아요.');assert.equal(await fp.evaluate(()=>JSON.stringify(state)),initialFocus);
  for(const [width,height] of [[320,640],[390,844],[768,1024],[1024,768]]){await fp.setViewportSize({width,height});const bounds=await fp.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth,t:document.querySelector('#study-toolbar').getBoundingClientRect().height}));assert(bounds.w<=bounds.v+1,JSON.stringify(bounds));assert(bounds.t<180,JSON.stringify(bounds))}
  await fp.locator('#answer').evaluate(e=>e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',isComposing:true,bubbles:true})));assert.equal(await fp.evaluate(()=>JSON.stringify(state)),initialFocus);
  await fp.locator('#answer').fill(await fp.evaluate(()=>current.answer));await fp.locator('#answer').press('Enter');assert.match(await fp.locator('#feedback').innerText(),/정답!/);assert.equal(await fp.evaluate(()=>state.history.length),1);
  await fp.getByRole('button',{name:'다음 문제',exact:true}).click();assert.equal(await fp.locator('#study-focus-toggle').getAttribute('aria-pressed'),'true');
  await fp.locator('#work-note').fill('두 번째 문제 메모');await fp.getByRole('button',{name:'학습 나가기',exact:true}).click();assert(await fp.locator('#child-nav').isVisible());
  await fp.locator('.profile-card[data-profile="secondary"]').click();await fp.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});assert.equal(await fp.evaluate(()=>studyFocusPreference()),false);
  await fp.locator('.profile-card[data-profile="primary"]').click();await fp.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor({state:'visible'});
  await fp.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).click();assert.equal(await fp.locator('#work-note').inputValue(),'두 번째 문제 메모');assert.equal(await fp.locator('#study-focus-toggle').getAttribute('aria-pressed'),'true');
  await fp.getByRole('button',{name:'메뉴 보기',exact:true}).click();assert(await fp.locator('#child-nav').isVisible());assert.equal(await fp.evaluate(()=>state.history.length),1);assert.deepEqual(focusErrors,[]);await fc.close();
  console.log('Actual Chrome v41: compact focus toolbar at four sizes, profile preference isolation, content and draft preserved, composing Enter blocked and numeric Enter accepted once, next question and leave/resume, no academic mutation from focus toggle.');
  // v42: actual v3 placement -> frozen personalized plan -> child / parent screens.
  const dc42=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await dc42.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1;if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto',days:Array(7).fill(12)},stars:0}))});
  const d42=await dc42.newPage(),errors42=[];d42.on('pageerror',e=>errors42.push(e.message));await d42.goto(url);
  await d42.getByRole('button',{name:'기초 진단 시작',exact:true}).click();
  for(let i=0;i<15;i++){const answer=(i===3||i===4)?'테스트 오답':await d42.evaluate(()=>current.answer);await d42.locator('#answer').fill(answer);await d42.getByRole('button',{name:'답 확인하고 다음',exact:true}).click()}
  await d42.getByRole('button',{name:'학습 시작',exact:true}).click();assert.match(await d42.locator('.daily-overview').innerText(),/남은 학습 12문항/);
  assert.match(await d42.locator('.daily-overview').innerText(),/문해력 연습: 이유·관계 생각하기/);
  assert.equal(await d42.evaluate(()=>plan().readingFocus),'이유·관계 생각하기');assert.equal(await d42.evaluate(()=>plan().questions['문해력:0'].readingSkill),'이유·관계 생각하기');
  await d42.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();assert.match(await d42.locator('#app h2').innerText(),/문해력/);
  await d42.locator('#answer').fill(await d42.evaluate(()=>current.answer));await d42.getByRole('button',{name:'확인',exact:true}).click();
  await d42.getByRole('button',{name:'학습 나가기',exact:true}).click();assert.match(await d42.locator('.daily-overview').innerText(),/신규 1\/12문항/);
  const frozen42=await d42.evaluate(()=>JSON.stringify(state.records));await openParent(d42);
  assert.match(await d42.locator('.parent-plan-overview').innerText(),/오늘 확정 계획 · 1\/12문항/);
  assert.match(await d42.locator('.parent-plan-overview').innerText(),/내일 새 계획 추천: 기본 · 기초 진단/);
  assert.equal(await d42.evaluate(()=>JSON.stringify(state.records)),frozen42);
  for(const [width,height] of [[320,640],[390,844],[768,1024],[1024,768]]){await d42.setViewportSize({width,height});const size=await d42.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));assert(size.w<=size.v+1,JSON.stringify(size))}
  assert.deepEqual(errors42,[]);await dc42.close();
  console.log('Actual Chrome v42: 15-question v3 diagnosis, reading weakness feeds first plan, 12-question route and one answered item, frozen plan vs tomorrow recommendation, parent report does not write plans, four mobile/tablet views.');
  // v43: render all ten newly sourced topics and check the bank transition.
  const ct43=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await ct43.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-2,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:12,weekend:12,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:3,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const cp43=await ct43.newPage(),err43=[];cp43.on('pageerror',e=>err43.push(e.message));await cp43.goto(url);
  const ids43=await cp43.evaluate(()=>new14.map(r=>r.id));assert.equal(ids43.length,10);
  for(const id of ids43){
    await cp43.evaluate(id=>{const p=plan(),order=readingSchedule14(state,3,1,today()).order;p.version=18;p.targets=[1,0,0];p.answers={};p.readingOrder=[id,...order.filter(x=>x!==id)];p.questions={'문해력:0':makeQuestion({date:today(),subject:'문해력',plan:p},0)};save();home()},id);
    await cp43.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();
    assert.equal(await cp43.evaluate(()=>current.contentId),id);assert.equal(await cp43.evaluate(()=>current.readingBank),14);assert(await cp43.locator('.reading14-scene').isVisible());assert(await cp43.locator('.reading-passage').isVisible());assert(await cp43.locator('.reading-prompt').isVisible());assert.match(await cp43.locator('#question-source').innerText(),/출처 사실 대조 완료/);const o=await cp43.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));assert(o.w<=o.v+1);
    await cp43.getByRole('button',{name:'학습 나가기',exact:true}).click();
  }
  await cp43.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();await cp43.locator('#answer').fill(await cp43.evaluate(()=>current.answer));await cp43.getByRole('button',{name:'확인',exact:true}).click();assert.match(await cp43.locator('#feedback').innerText(),/정답!/);
  await cp43.getByRole('button',{name:'학습 나가기',exact:true}).click();await cp43.getByRole('button',{name:'생각 쓰기',exact:true}).click();assert.equal(await cp43.evaluate(()=>current.readingBank),14);assert.equal(await cp43.evaluate(()=>current.contentId),ids43.at(-1));assert(await cp43.locator('.reading14-scene').isVisible());
  const backup43=await cp43.evaluate(()=>familyBackup(activeProfile,state));assert.equal(backup43.profiles.primary.reflections[Object.keys(backup43.profiles.primary.reflections)[0]].sourceQ.readingBank,14);assert.deepEqual(err43,[]);await ct43.close();
  console.log('Actual Chrome v43: 10 new source-grounded topics rendered with illustrations and source badge; actual answer saved once, same-topic reflection and family backup verified.');
  // v44: isolated grade-two daily English route, actual new context and non-scored echo practice.
  const ec44=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await ec44.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:12,weekend:12,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const ep44=await ec44.newPage(),err44=[];ep44.on('pageerror',e=>err44.push(e.message));await ep44.goto(url);
  await ep44.evaluate(()=>{const p=plan(),ids=['en19-2-w0','en19-2-w1','en19-2-p0'],order=english19Schedule(state,2,today()).order;p.version=19;p.targets=[0,0,3];p.answers={};p.englishFocus=null;p.englishOrder=[...ids,...order.filter(x=>!ids.includes(x))];p.questions=Object.fromEntries(ids.map((_,i)=>['영어:'+i,makeQuestion({date:today(),subject:'영어',plan:p},i)]));save();home()});
  await ep44.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();assert.equal(await ep44.evaluate(()=>current.englishSkill),'듣기 이해');assert(await ep44.locator('#english-transcript').isHidden());assert(await ep44.locator('#english-practice-note').isHidden());
  await ep44.getByRole('button',{name:'글로 보기 · 듣기 대체',exact:true}).click();assert.equal(await ep44.locator('#english-transcript').innerText(),'umbrella');
  await ep44.locator('#answer').fill(await ep44.evaluate(()=>current.answer));await ep44.getByRole('button',{name:'확인',exact:true}).click();assert.match(await ep44.locator('#feedback').innerText(),/정답!/);assert(await ep44.locator('#english-practice-note').isVisible());assert.match(await ep44.locator('#answer-audio').innerText(),/따라 말하기/);
  await ep44.getByRole('button',{name:'다음 문제',exact:true}).click();assert.equal(await ep44.evaluate(()=>current.englishSkill),'읽기 이해');
  await ep44.locator('#answer').fill(await ep44.evaluate(()=>current.answer));await ep44.getByRole('button',{name:'확인',exact:true}).click();await ep44.getByRole('button',{name:'다음 문제',exact:true}).click();
  assert.equal(await ep44.evaluate(()=>current.englishId),'en19-2-p0');assert.match(await ep44.locator('#q').innerText(),/상황: 실수해서 친구에게 사과해요/);assert(!(await ep44.locator('#answer-audio').isEnabled()));
  await ep44.locator('#answer').fill("I'm sorry.");await ep44.getByRole('button',{name:'확인',exact:true}).click();assert.match(await ep44.locator('#feedback').innerText(),/정답!/);assert(await ep44.locator('#answer-audio').isEnabled());
  const beforeEcho=await ep44.evaluate(()=>JSON.stringify(state));await ep44.getByRole('button',{name:'영어 듣기 · 따라 말하기',exact:true}).click();assert.equal(await ep44.evaluate(()=>JSON.stringify(state)),beforeEcho);assert.match(await ep44.locator('#english-practice-note').innerText(),/별도 채점하지/);
  for(const [width,height] of [[320,640],[390,844],[768,1024],[1024,768]]){await ep44.setViewportSize({width,height});const o=await ep44.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));assert(o.w<=o.v+1)}
  assert.deepEqual(err44,[]);await ec44.close();console.log('Actual Chrome v44: new grade-two listening, reading and situation expression, answer audio gated, contraction accepted, non-scored echo playback, four screen sizes.');
  // v45: targeted grade-two place-value practice retains first scores and resumes draft.
  const mc45=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  await mc45.addInitScript(()=>{const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:12,weekend:12,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const mp45=await mc45.newPage(),err45=[];mp45.on('pageerror',e=>err45.push(e.message));await mp45.goto(url);
  await mp45.evaluate(()=>{const d=periodStart(today(),2),p={version:20,grade:2,targets:[0,3,0],answers:{},questions:{}};for(let i=0;i<3;i++){const k='수학:'+i;p.questions[k]=makePlace20(d,i,'math-sub',1,true);p.answers[k]={first:i===2,last:true,stage:1,due:today()}}state.records[d]=p;save();home()});
  const original45=await mp45.evaluate(()=>JSON.stringify(state.records));await mp45.getByRole('button',{name:'단원별 연습',exact:true}).click();
  assert.match(await mp45.locator('.math-focus-card').innerText(),/받아내림 있는 뺄셈.*3문항 중 1문항 정답/);await mp45.getByRole('button',{name:'추천 수학 연습 시작',exact:true}).click();assert(await mp45.locator('.story-model').isVisible());
  await mp45.locator('#answer').fill(await mp45.evaluate(()=>current.answer));await mp45.getByRole('button',{name:'확인',exact:true}).click();await mp45.getByRole('button',{name:'다음',exact:true}).click();
  assert.equal(await mp45.locator('.place-model').getAttribute('data-place-skill'),'sub-borrow');assert.match(await mp45.locator('.place-model').getAttribute('aria-label'),/= \?/);await mp45.locator('.learning-hint summary').click();assert.match(await mp45.locator('.learning-hint p').innerText(),/십의 자리/);
  await mp45.locator('#answer').fill('123');await mp45.getByRole('button',{name:'학습 나가기',exact:true}).click();await mp45.getByRole('button',{name:'추천 수학 연습 이어 하기',exact:true}).click();assert.equal(await mp45.locator('#answer').inputValue(),'123');
  for(const [width,height] of [[320,640],[390,844],[768,1024],[1024,768]]){await mp45.setViewportSize({width,height});const o=await mp45.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));assert(o.w<=o.v+1)}
  await mp45.locator('#answer').fill(await mp45.evaluate(()=>current.answer));await mp45.getByRole('button',{name:'확인',exact:true}).click();assert.match(await mp45.locator('#feedback').innerText(),/정답!.*일의 자리가 모자라/);
  await mp45.getByRole('button',{name:'다음',exact:true}).click();assert.equal(await mp45.locator('.place-model').getAttribute('data-place-skill'),'sub-no-borrow');assert.equal(await mp45.evaluate(()=>JSON.stringify(state.records)),original45);assert.equal(await mp45.evaluate(()=>state.stars),0);
  await mp45.getByRole('button',{name:'학습 나가기',exact:true}).click();await openParent(mp45);assert.match(await mp45.locator('.parent-plan-overview').innerText(),/수학 추천 유형: 받아내림 있는 뺄셈/);
  assert.deepEqual(err45,[]);await mc45.close();console.log('Actual Chrome v45: first-result weak-type recommendation, mixed word/borrow/no-borrow diagram, hint, draft exit/resume, 4 sizes, separate practice and daily records, parent report.');
  // v48 same-profile tabs independently bind the same draft; the stale
  // tab cannot replace, delete or submit over the newer stored entry.
  const dc48=await browser.newContext({viewport:{width:390,height:844}});
  await dc48.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const d=new Date(),day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),year=d.getFullYear()-(d.getMonth()<2?1:0)-1;localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const a48=await dc48.newPage();a48.on('dialog',d=>d.accept());await a48.goto(url);
  await a48.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();
  const b48=await dc48.newPage();b48.on('dialog',d=>d.accept());await b48.goto(url);await b48.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();
  const key48=await a48.evaluate(()=>draftStorageKey(activeProfile,draftGroups[0].key));
  await a48.locator('#answer').fill('123');await b48.locator('#answer').fill('456');
  assert.match(await b48.locator('#draft-warning').innerText(),/다른 탭/);assert.equal(await a48.evaluate(k=>JSON.parse(localStorage.getItem(k)).answer,key48),'123');
  await b48.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await b48.evaluate(()=>Object.keys(plan().answers).length),0);
  await b48.reload();await b48.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();assert.equal(await b48.locator('#answer').inputValue(),'123');await b48.close();
  await a48.locator('#answer').fill(await a48.evaluate(()=>current.answer));await a48.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await a48.evaluate(k=>localStorage.getItem(k),key48),null);
  await a48.locator('.profile-card[data-profile="secondary"]').click();await a48.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});
  assert.equal(await a48.evaluate(k=>localStorage.getItem(k),key48),null);
  await a48.locator('.profile-card[data-profile="primary"]').click();await a48.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor({state:'visible'});
  assert.equal(await a48.evaluate(()=>Object.keys(plan().answers).length),1);
  await dc48.close();console.log('Actual Chrome v48: competing draft and submission blocked, reloaded newest draft, completed answer not recreated by sibling switch, recorded result preserved.');
  // v50 native IndexedDB stage 1, with actual browser persistence well above
  // localStorage's typical capacity. All data is synthetic in a separate origin context.
  const lt50=await browser.newContext({viewport:{width:390,height:844}});const lp50=await lt50.newPage();lp50.on('dialog',d=>d.accept());await lp50.goto(url);await parentSettings(lp50);
  await lp50.getByText('아직 검증 복사본이 없습니다.',{exact:true}).waitFor();
  await lp50.evaluate(()=>{writeDraft('primary','market',{change:'첫째 장기 보관'});writeDraft('secondary','market',{change:'둘째 장기 보관'})});
  const original50=await lp50.evaluate(()=>JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)])));
  await lp50.getByRole('button',{name:'현재 저장 기록 복사'}).click();await lp50.getByText('복사 및 재조회 검증 완료',{exact:false}).waitFor();
  assert.equal(await lp50.evaluate(()=>JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)]))),original50);
  const small50=await lp50.evaluate(async()=>{const x=await readLongtermCopy();return {revision:x.revision,aux:x.data.auxiliary}});assert.equal(small50.aux.length,2);
  const down50=lp50.waitForEvent('download');await lp50.getByRole('button',{name:'검증 복사본 내려받기'}).click();
  const exported50=JSON.parse(fs.readFileSync(await (await down50).path(),'utf8'));assert.equal(exported50.version,2);assert.equal(exported50.auxiliary.length,2);assert(!JSON.stringify(exported50).includes('pinHash'));
  const large50=await lp50.evaluate(async()=>{
   const data=familyBackupLatest(),p=buildLearningPlan('2027-03-01'),count=Math.ceil(10*1024*1024/(new TextEncoder().encode(JSON.stringify(p)).length));
   for(let i=0;i<count;i++){const d=new Date(Date.UTC(2027,2,1+i)).toISOString().slice(0,10);data.profiles.primary.records[d]={...p,questions:Object.fromEntries(Object.entries(p.questions).map(([k,q])=>[k,{...q,id:d+':'+k}]))}}
   const raw=JSON.stringify(data),old=await readLongtermCopy(),big=await writeLongtermCopy(data,old.revision),prev=await readLongtermCopy('previous');
   let conflict=false;try{await writeLongtermCopy(old.data,old.revision)}catch(e){conflict=String(e).includes('revision conflict')}
   const latest=await readLongtermCopy();
   return {utf8:new TextEncoder().encode(raw).length,days:count,verified:JSON.stringify(latest.data)===raw,revision:big.revision,previous:prev.revision,conflict}
  });
  assert(large50.utf8>=9*1024*1024&&large50.verified&&large50.conflict&&large50.previous===small50.revision);
  await lp50.reload();
  const after50=await lp50.evaluate(async()=>{const x=await readLongtermCopy();return {revision:x.revision,days:Object.keys(x.data.profiles.primary.records).length,raw:JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)]))}});
  assert.equal(after50.revision,large50.revision);assert.equal(after50.days,large50.days);assert.equal(after50.raw,original50);
  const corrupt50=await lp50.evaluate(async()=>{
   const rec=await longtermEnvelope('latest'),db=await longtermOpen();const tx=db.transaction(longtermStore,'readwrite'),done=txDone(tx);tx.objectStore(longtermStore).put({...rec,raw:'{}'},'latest');await done;db.close();
   let rejected=false;try{await readLongtermCopy()}catch{rejected=true}return {rejected,previous:(await readLongtermCopy('previous')).revision}
  });assert(corrupt50.rejected&&corrupt50.previous===small50.revision);
  assert.equal(await lp50.evaluate(()=>JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)]))),original50);
  await lt50.close();console.log('Actual Chromium IndexedDB v50: '+JSON.stringify(large50)+'; reload exact, stale revision aborted, damaged copy rejected, previous copy valid, source untouched.');
  // Grade 3 new term-specific units: actual UI, isolated synthetic grade3, no real records.
  for(const term of [1,2]){
   const gc=await browser.newContext({viewport:{width:term===1?390:800,height:844}});
   await gc.addInitScript(({term})=>{const day=term===1?'2027-04-16':'2027-10-16';localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'0'},stars:0,diagnostic:{version:1,grade:3,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:1,skipped:0,level:0}]))}}))},{term});
   const gp=await gc.newPage();await gp.clock.setFixedTime(new Date(term===1?'2027-04-16T12:00:00':'2027-10-16T12:00:00'));await gp.goto(url);
   await gp.getByRole('button',{name:'단원별 연습',exact:true}).click();
   await gp.getByText('초3 '+term+'학기 대표 단원',{exact:false}).waitFor();
   const label=term===1?'평면도형':'그림그래프';
   await gp.getByRole('button',{name:'나눗셈 자유학습',exact:true}).waitFor();
   await gp.getByRole('button',{name:'분수 자유학습',exact:true}).waitFor();
   await gp.getByRole('button',{name:label+' 자유학습',exact:true}).click();
   await gp.locator('#question-art svg').waitFor();
   const before=await gp.evaluate(()=>({q:current.q,answer:current.answer,opts:current.opts,kind:current.art.kind}));
   if(term===2)assert.equal(before.kind,'grade3-picture');
   const guide=gp.locator('.math-principle');await guide.waitFor();assert.match(await guide.innerText(),/내 말로 설명하기/);
   assert.equal(await gp.locator('#answer-explanation').isDisabled(),true);
   const note=term===1?'점과 방향을 비교하고 설명해요.':'그림 하나가 몇 권인지 확인해요.';
   const ccheck=await gp.evaluate(()=>mathConceptCheck(current)),unchangedConcept=await gp.evaluate(()=>JSON.stringify(state));
   if(!await gp.locator('.concept-check').evaluate(x=>x.open))await gp.locator('.concept-check summary').click();
   assert.equal(await gp.locator('#concept-choice-0 .choice-number').textContent(),'1');
   await gp.locator('#concept-choice-'+(1-ccheck.correct)).click();
   assert.match(await gp.locator('#concept-feedback').innerText(),/다시 생각/);
   assert.equal(await gp.evaluate(()=>JSON.stringify(state)),unchangedConcept);

   await gp.locator('#work-note').fill(note);await gp.getByRole('button',{name:'잠시 쉬기',exact:true}).click();await gp.getByRole('button',{name:label+' 이어 하기',exact:true}).click();
   assert.equal(await gp.locator('#work-note').inputValue(),note);
   assert.equal(await gp.evaluate(()=>mathConceptDraft(current).first),false);assert.equal(await gp.evaluate(()=>mathConceptDraft(current).solved),false);
   await gp.locator('#concept-choice-'+ccheck.correct).click();assert.match(await gp.locator('#concept-feedback').innerText(),/원리를 확인/);
   assert.equal(await gp.evaluate(()=>JSON.stringify(state)),unchangedConcept);
   assert.equal(await gp.locator('#concept-choice-0').isDisabled(),true);assert.equal(await gp.locator('#concept-choice-1').isDisabled(),true);

   const voice=await gp.evaluate(()=>{let spoken='';const old=speak;try{speak=x=>{spoken=x;return true};readMathPrinciple();return spoken}finally{speak=old}});assert.match(voice,/생각|그림|끝점|각/);

   if(before.opts){await gp.locator('#choices button').filter({hasText:before.answer}).first().click();await gp.getByRole('button',{name:'확인',exact:true}).click()}
   else{await gp.locator('#answer').fill(before.answer);await gp.getByRole('button',{name:'확인',exact:true}).click()}
   assert.equal(await gp.evaluate(()=>practiceSession.correct),1);
   assert.equal(await gp.evaluate(()=>state.history.at(-1).ok),true);assert.equal(await gp.evaluate(()=>state.history.at(-1).workNote),note);assert.deepEqual(await gp.evaluate(()=>state.history.at(-1).conceptCheck),{id:ccheck.id,first:false,solved:true});assert.equal(await gp.evaluate(()=>state.stars),0);
   await gp.locator('#next').click();await gp.getByRole('button',{name:'잠시 쉬기',exact:true}).click();await gp.getByRole('button',{name:label+' 이어 하기',exact:true}).click();
   assert.equal(await gp.evaluate(()=>practiceSession.i),1);
   assert.equal(await gp.evaluate(()=>Object.values(state.records).flatMap(p=>Object.keys(p.answers)).length),0);
   assert(await gp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(term===1){
    await gp.getByRole('button',{name:'잠시 쉬기',exact:true}).click();await gp.getByRole('button',{name:'덧셈 자유학습',exact:true}).click();
    await gp.locator('.grade3-place-model').waitFor();assert.match(await gp.locator('.grade3-place-model').getAttribute('aria-label'),/= \?/);
    assert.match(await gp.locator('.math-principle').innerText(),/낱개 10개/);assert(await gp.locator('#answer-explanation').isDisabled());
    await gp.locator('#work-note').fill('같은 자리끼리 묶어서 더해요.');await gp.locator('#answer').fill(await gp.evaluate(()=>current.answer));await gp.getByRole('button',{name:'확인',exact:true}).click();
    assert.match(await gp.locator('#feedback').innerText(),/백의 자리/);assert.match(await gp.locator('#feedback').innerText(),/십의 자리/);assert.equal(await gp.evaluate(()=>state.history.at(-1).workNote),'같은 자리끼리 묶어서 더해요.');
    assert(await gp.locator('#work-note').evaluate(e=>e.readOnly));
   }
   if(term===2){await openParent(gp);assert.match(await gp.locator('.concept-report').innerText(),/첫 선택 0회 성공/);assert.match(await gp.locator('.concept-report').innerText(),/뒤까지 1회 성공/)}
   await gc.close();
  }
  console.log('Actual Chrome v58: grade3 term1 geometry and term2 picture graph, grade-level basic coverage, answer, history, resume and 390/800px layout verified; v59 visible principle, voice text and independent work note preserved. v60 wrong→retry correct, concept draft resume, separate history/parent report, answer score unchanged.');
  // v63 source-grounded grade3 lesson: new bank, actual KOGL photo, evidence after grading, same-topic reflection.
  const rc63=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
  await rc63.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:3,day:'2027-04-16',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const rp63=await rc63.newPage();await rp63.clock.setFixedTime(new Date('2027-04-16T12:00:00+09:00'));await rp63.goto(url);
  await rp63.evaluate(()=>{const d=today();state.diagnostic=scoreDiagnostic(3,[true,true,true,false,false,...Array(10).fill(true)],d,3);const p=buildLearningPlan(d);p.targets=[1,0,0];p.readingFocus='이유·관계 생각하기';p.readingOrder=['pensive-bodhisattva',...p.readingOrder.filter(x=>x!=='pensive-bodhisattva')];p.questions={'문해력:0':makeQuestion({date:d,subject:'문해력',plan:p},0)};state.records[d]=p;if(!save())throw Error('synthetic save');todayLearning()});
  await rp63.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).first().click();
  assert.equal(await rp63.evaluate(()=>current.readingBank),15);assert.equal(await rp63.evaluate(()=>current.contentId),'pensive-bodhisattva');assert.equal(await rp63.evaluate(()=>current.readingSkill),'이유·관계 생각하기');
  const pic63=rp63.locator('img[src="assets/pensive-bodhisattva.webp"]');await pic63.waitFor();await rp63.waitForFunction(()=>{const img=document.querySelector('img[src="assets/pensive-bodhisattva.webp"]');return img?.complete&&img.naturalWidth>0});
  assert.match(await rp63.locator('.photo-art figcaption').innerText(),/공공누리/);assert.match(await rp63.locator('#question-source').innerText(),/출처 사실 대조 완료/);assert.equal(await rp63.locator('#answer-explanation').isDisabled(),true);
  assert(!((await rp63.locator('#feedback').innerText()).includes('글 속 단서:')));
  await rp63.locator('#answer').fill(await rp63.evaluate(()=>current.answer));await rp63.getByRole('button',{name:'확인',exact:true}).click();assert.match(await rp63.locator('#feedback').innerText(),/정답!.*글 속 단서:/);
  assert.equal(await rp63.evaluate(()=>Object.values(plan().answers)[0].first),true);
  await rp63.locator('#next').click();await rp63.getByRole('button',{name:'생각 쓰기',exact:true}).click();assert.equal(await rp63.evaluate(()=>current.readingBank),15);assert.equal(await rp63.evaluate(()=>current.contentId),'pensive-bodhisattva');await rp63.locator('img[src="assets/pensive-bodhisattva.webp"]').waitFor();
  await rp63.locator('#answer').fill('삼국 시대 사람들이 금속으로 사람의 표정과 자세를 표현한 모습을 알 수 있어요.');await rp63.getByRole('button',{name:'부모님에게 보여주기'}).click();
  assert(await rp63.evaluate(()=>validReflections(state.reflections)));assert.equal(await rp63.evaluate(()=>state.reflections[today()].sourceQ.readingBank),15);assert.equal(await rp63.evaluate(()=>state.history.length),1);
  await openParent(rp63);await rp63.getByRole('button',{name:'생각 쓰기 확인'}).click();assert.match(await rp63.locator('#app').innerText(),/부모 확인 대기/);await rp63.getByRole('button',{name:'2027-04-16 · 부모 확인 대기'}).click();assert.match(await rp63.locator('#parent-reflection-rubric').innerText(),/글 속 단서:/);
  const bf63=await rp63.evaluate(()=>familyBackupLatest());assert.equal(bf63.profiles.primary.reflections['2027-04-16'].sourceQ.contentId,'pensive-bodhisattva');assert(await rp63.evaluate(()=>validFamily(familyBackupLatest())));await rc63.close();
  console.log('Actual Chrome v63: bank15 source-grounded new lesson, museum photo credit/load, reason prompt, post-grade exact evidence, same-topic reflection, parent and family backup verified.');
  // v64: listen to the interlocutor, confirm recognized text, hear reply only after grade.
  const ec64=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
  await ec64.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:3,day:'2027-04-16',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}));window.SpeechRecognition=class{start(){window.testRecognizer=this}abort(){this.onend?.()}};window.webkitSpeechRecognition=window.SpeechRecognition});
  const ep64=await ec64.newPage();await ep64.clock.setFixedTime(new Date('2027-04-16T12:00:00+09:00'));await ep64.goto(url);
  await ep64.evaluate(()=>{const d=today(),p=buildLearningPlan(d);p.targets=[0,0,2];p.levels.영어=1;p.englishFocus='표현 연습';p.englishOrder=['en20-3-p2','en20-3-p4',...p.englishOrder.filter(x=>!['en20-3-p2','en20-3-p4'].includes(x))];p.questions=Object.fromEntries([0,1].map(i=>['영어:'+i,makeQuestion({date:d,subject:'영어',plan:p},i)]));state.records[d]=p;if(!save())throw Error('synthetic save');todayLearning();window.spoken64=[];speak=(t,l)=>{window.spoken64.push([t,l]);return true}});
  await ep64.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();assert.equal(await ep64.evaluate(()=>current.englishBank),20);assert(await ep64.locator('.dialogue-context').isVisible());assert(await ep64.locator('#english-reply-audio').isHidden());assert(await ep64.locator('#answer-explanation').isDisabled());
  await ep64.getByRole('button',{name:'상대방 말 듣기',exact:true}).click();assert.deepEqual(await ep64.evaluate(()=>window.spoken64.at(-1)),['What are you doing?','en-US']);
  await ep64.getByRole('button',{name:'글로 보기 · 듣기 대체',exact:true}).click();assert.equal(await ep64.locator('#english-transcript').innerText(),'What are you doing?');
  await ep64.getByRole('button',{name:'말로 답하기',exact:true}).click();await ep64.evaluate(()=>window.testRecognizer.onerror({error:'no-speech'}));assert.match(await ep64.locator('#feedback').innerText(),/음성 인식 실패/);assert.equal(await ep64.evaluate(()=>Object.keys(plan().answers).length),0);
  await ep64.getByRole('button',{name:'말로 답하기',exact:true}).click();await ep64.evaluate(()=>{window.testRecognizer.onresult({results:[[{transcript:"I'm drawing a picture."}]]});window.testRecognizer.onend()});assert.equal(await ep64.locator('#answer').inputValue(),"I'm drawing a picture.");assert.equal(await ep64.evaluate(()=>Object.keys(plan().answers).length),0);
  await ep64.getByRole('button',{name:'학습 나가기',exact:true}).click();await ep64.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();assert.equal(await ep64.locator('#answer').inputValue(),"I'm drawing a picture.");
  await ep64.getByRole('button',{name:'확인',exact:true}).click();assert.match(await ep64.locator('#feedback').innerText(),/정답!.*What are you doing/);assert(await ep64.locator('#english-reply-audio').isVisible());
  const before64=await ep64.evaluate(()=>JSON.stringify(state));await ep64.getByRole('button',{name:'내 대답 듣기 · 따라 말하기',exact:true}).click();assert.deepEqual(await ep64.evaluate(()=>window.spoken64.at(-1)),['I am drawing a picture.','en-US']);assert.equal(await ep64.evaluate(()=>JSON.stringify(state)),before64);
  for(const [width,height] of [[320,640],[390,844],[800,1024],[1280,800]]){await ep64.setViewportSize({width,height});assert(await ep64.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))}
  await ep64.getByRole('button',{name:'다음 문제',exact:true}).click();assert(await ep64.locator('#english-reply-audio').isHidden());await ep64.locator('#answer').fill('A glass of water, please.');await ep64.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await ep64.evaluate(()=>Object.keys(plan().answers).length),2);assert(await ep64.evaluate(()=>validFamily(familyBackupLatest())));await ec64.close();
  console.log('Actual Chrome v64 contextual reply: cue playback, transcript fallback, recognition failure and transcript confirm simulated, draft preserved, reply after grade only, no echo reward, four sizes and backup valid.');
  // v65: actual ledger, read-only financial simulation, sibling isolation and draft.
  const fc65=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
  await fc65.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:3,day:'2027-04-16',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const fp65=await fc65.newPage();await fp65.clock.setFixedTime(new Date('2027-04-16T12:00:00+09:00'));await fp65.goto(url);
  await fp65.getByRole('button',{name:'용돈기입장',exact:true}).click();await fp65.locator('#allowance-amount').fill('5000');await fp65.getByRole('button',{name:'기록 추가',exact:true}).click();
  await fp65.locator('#allowance-type').selectOption('save');await fp65.locator('#allowance-amount').fill('2000');await fp65.getByRole('button',{name:'기록 추가',exact:true}).click();
  await fp65.locator('#allowance-type').selectOption('expense');await fp65.locator('#allowance-amount').fill('1000');await fp65.getByRole('button',{name:'기록 추가',exact:true}).click();
  await fp65.locator('#allowance-goal').fill('10500');await fp65.getByRole('button',{name:'목표 저장',exact:true}).click();
  const before65=await fp65.evaluate(()=>JSON.stringify(state));await fp65.getByRole('button',{name:'돈의 원리 탐험',exact:false}).click();
  assert.match(await fp65.locator('.money-balance').innerText(),/2,000원.*2,000원.*4,000원/s);assert.match(await fp65.locator('.money-equation').first().innerText(),/5,000원 − 1,000원 = \+4,000원/);
  await fp65.locator('#allowance-weekly-plan').fill('3000');await fp65.getByRole('button',{name:'몇 주 걸릴지 알아보기'}).click();assert.match(await fp65.locator('#allowance-plan-result').innerText(),/2주 × 3,000원.*2,500원.*총 3주/s);
  await fp65.getByRole('button',{name:'예산 안에서 선택하기',exact:false}).click();await fp65.locator('.money-lesson-options button').nth(1).click();assert.match(await fp65.locator('#allowance-lesson-feedback').innerText(),/다시 생각/);
  await fp65.locator('.money-lesson-options button').nth(0).click();assert.match(await fp65.locator('#allowance-lesson-feedback').innerText(),/잘 생각/);
  await fp65.locator('.money-advanced summary').click();await fp65.getByRole('button',{name:'주식은 회사의 일부',exact:false}).click();assert.match(await fp65.locator('#allowance-lesson-question').innerText(),/주식 한 주/);
  await fp65.getByRole('button',{name:'회사의 일부를 소유한다는 뜻이에요',exact:false}).click();assert.match(await fp65.locator('#allowance-lesson-feedback').innerText(),/손해/);
  assert.equal(await fp65.evaluate(()=>JSON.stringify(state)),before65);
  for(const [width,height] of [[320,640],[390,844],[800,1024],[1280,800]]){await fp65.setViewportSize({width,height});assert(await fp65.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))}
  await fp65.getByRole('button',{name:'← 용돈기입장',exact:true}).click();await fp65.getByRole('button',{name:'돈의 원리 탐험',exact:false}).click();assert.equal(await fp65.locator('#allowance-weekly-plan').inputValue(),'3000');
  assert.equal(await fp65.evaluate(()=>JSON.stringify(state)),before65);const backup65=await fp65.evaluate(()=>familyBackupLatest());assert.equal(backup65.profiles.primary.allowance.entries.length,3);assert(backup65.auxiliary.some(([k,v])=>k.includes('primary:allowance-plan')&&v.includes('3000')));assert(!backup65.auxiliary.some(([k])=>k.includes('secondary:allowance-plan')));assert(await fp65.evaluate(()=>validFamily(familyBackupLatest())));await fc65.close();
  console.log('Actual Chrome v65: three ledger entries, recent period and combined cash/savings, final-week calculation, wrong/correct feedback and stock risk, four sizes, no ledger or score changes, draft and sibling backup isolation.');
  // v67: grade-three original reasoning tasks, real choice, written and typed answers, no original user data.
  const mc67=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
  await mc67.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:3,day:'2027-04-16',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const mp67=await mc67.newPage();await mp67.clock.setFixedTime(new Date('2027-04-16T12:00:00+09:00'));await mp67.goto(url);
  await mp67.evaluate(()=>{const d=today(),p=buildLearningPlan(d),ctx={date:d,subject:'수학',plan:p},bank=Array.from({length:60},(_,i)=>makeQuestion(ctx,i)),skills=['quadrilateral','unit-fraction-compare','decimal-diagram','division-inverse'];p.targets=[0,skills.length,0];p.questions=Object.fromEntries(skills.map((skill,i)=>{const q=bank.find(q=>q.grade3Bank===22&&q.grade3.skill===skill);if(!q)throw Error('missing fixture '+skill);return ['수학:'+i,{...q,id:d+':수학:'+i}]}));state.records[d]=p;if(!save())throw Error('synthetic save');todayLearning()});
  await mp67.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();assert(await mp67.locator('.grade3-rectangle').isVisible());assert(await mp67.locator('.math-principle').isVisible());await mp67.getByRole('button',{name:await mp67.evaluate(()=>current.answer),exact:true}).click();await mp67.getByRole('button',{name:'확인',exact:true}).click();assert.match(await mp67.locator('#feedback').innerText(),/정답!.*직각/);
  await mp67.getByRole('button',{name:'다음 문제',exact:true}).click();assert(await mp67.locator('.grade3-unit-fraction').isVisible());assert.equal(await mp67.locator('.math-principle').getAttribute('data-principle'),'unitFracCompare');
  await mp67.locator('#work-note').fill('같은 케이크를 더 많이 나누면 조각이 더 작아요.');const frac=await mp67.evaluate(()=>current.answer);await mp67.locator('#answer').fill(frac.split('/').reverse().join('분의 '));await mp67.getByRole('button',{name:'확인',exact:true}).click();assert.match(await mp67.locator('#feedback').innerText(),/정답!/);
  await mp67.getByRole('button',{name:'다음 문제',exact:true}).click();assert(await mp67.locator('.grade3-tenths').isVisible());const dec67=await mp67.evaluate(()=>current.answer);await mp67.locator('#answer').fill(dec67.replace('0.',''));await mp67.getByRole('button',{name:'확인',exact:true}).click();assert.match(await mp67.locator('#feedback').innerText(),/다시 생각/);await mp67.locator('#answer').fill(dec67);await mp67.getByRole('button',{name:'확인',exact:true}).click();assert.match(await mp67.locator('#feedback').innerText(),/정답!/);
  await mp67.getByRole('button',{name:'다음 문제',exact:true}).click();assert.equal(await mp67.evaluate(()=>current.grade3.skill),'division-inverse');await mp67.locator('#answer').fill(await mp67.evaluate(()=>current.answer));await mp67.getByRole('button',{name:'확인',exact:true}).click();assert.match(await mp67.locator('#feedback').innerText(),/정답!/);const records67=await mp67.evaluate(()=>plan().answers);assert.equal(Object.keys(records67).length,4);assert.equal(records67['수학:2'].first,false);assert.equal(records67['수학:2'].last,true);assert(await mp67.evaluate(()=>state.history.some(x=>x.workNote?.includes('더 작아요'))));assert(await mp67.evaluate(()=>validFamily(familyBackupLatest())));
  await mp67.getByRole('button',{name:'다음 문제',exact:true}).click();await mp67.getByRole('button',{name:'단원별 연습',exact:true}).click();await mp67.getByRole('button',{name:'분수 자유학습',exact:true}).click();assert.equal(await mp67.evaluate(()=>practiceSession.qs.length),5);assert(await mp67.evaluate(()=>practiceSession.qs.some(q=>q.grade3Bank===22)));await mc67.close();
  console.log('Actual Chrome v67: rectangle geometry and choices, unit-fraction diagrams/reason note, decimal wrong then correct, inverse division, first scores/backup and new practice preserved.');
  const fc67=await browser.newContext({viewport:{width:800,height:1024},timezoneId:'Asia/Seoul'});
  await fc67.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:3,day:'2027-10-16',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const fp67=await fc67.newPage();await fp67.clock.setFixedTime(new Date('2027-10-16T12:00:00+09:00'));await fp67.goto(url);
  await fp67.evaluate(()=>{const d=today(),p=buildLearningPlan(d),bank=[];for(let j=1;j<=12;j++){const date='2027-10-'+String(j).padStart(2,'0');for(let i=0;i<60;i++)bank.push(makeQuestion({date,subject:'수학',plan:p},i))}const targets=[q=>q.grade3?.skill==='fraction-kind-balanced'&&q.grade3.num>q.grade3.d,q=>q.grade3?.skill==='fraction-kind-balanced'&&q.grade3.num===q.grade3.d,q=>q.grade3?.skill==='improper-from-mixed',q=>q.grade3?.skill==='picture-row'];p.targets=[0,4,0];p.questions=Object.fromEntries(targets.map((test,i)=>{const q=bank.find(test);if(!q)throw Error('fall fixture '+i);return ['수학:'+i,{...q,id:d+':수학:'+i}]}));state.records[d]=p;if(!save())throw Error('synthetic save');todayLearning()});
  await fp67.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();for(let i=0;i<2;i++){await fp67.getByRole('button',{name:'가분수',exact:true}).click();await fp67.getByRole('button',{name:'확인',exact:true}).click();assert.match(await fp67.locator('#feedback').innerText(),/정답!/);await fp67.getByRole('button',{name:'다음 문제',exact:true}).click()}
  const improper=await fp67.evaluate(()=>current.answer);await fp67.locator('#answer').fill(improper.split('/').reverse().join('분의 '));await fp67.getByRole('button',{name:'확인',exact:true}).click();assert.match(await fp67.locator('#feedback').innerText(),/정답!/);await fp67.getByRole('button',{name:'다음 문제',exact:true}).click();assert.match(await fp67.locator('#question-art svg').getAttribute('aria-label'),/그림그래프/);await fp67.locator('#answer').fill(await fp67.evaluate(()=>current.answer));await fp67.getByRole('button',{name:'확인',exact:true}).click();assert.match(await fp67.locator('#feedback').innerText(),/정답!/);assert.equal(await fp67.evaluate(()=>Object.keys(plan().answers).length),4);await fc67.close();
  console.log('Actual Chrome v67 second term: improper and equal-numerator classification, mixed-to-improper spoken representation, pictograph row interpretation.');
  // v69 authentic table-to-picture construction; buttons feed the existing draft and grader.
  const gc69=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
  await gc69.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:3,day:'2027-10-16',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}));window.SpeechRecognition=class{start(){window.rec69=this}abort(){this.onend?.()}};window.webkitSpeechRecognition=window.SpeechRecognition});
  const gp69=await gc69.newPage();await gp69.clock.setFixedTime(new Date('2027-10-16T12:00:00+09:00'));await gp69.goto(url);
  await gp69.getByRole('button',{name:'단원별 연습',exact:true}).click();await gp69.getByRole('button',{name:'그림그래프 자유학습',exact:true}).click();assert.equal(await gp69.evaluate(()=>practiceSession.qs[0].graph23??null),null);
  await gp69.locator('#answer').fill(await gp69.evaluate(()=>current.answer));await gp69.getByRole('button',{name:'확인',exact:true}).click();await gp69.getByRole('button',{name:'다음',exact:true}).click();
  assert.equal(await gp69.evaluate(()=>current.graph23.kind),'build');assert(await gp69.locator('.graph23-table').isVisible());assert(await gp69.locator('.graph23-chart').isVisible());assert(await gp69.locator('#graph23-solution').isHidden());assert.equal(await gp69.locator('#graph23-preview circle').count(),0);
  const n69=Number(await gp69.evaluate(()=>current.answer)),before69=await gp69.evaluate(()=>JSON.stringify(state));
  await gp69.getByRole('button',{name:'그림 하나 더하기',exact:true}).click();await gp69.getByRole('button',{name:'그림 하나 더하기',exact:true}).click();assert.equal(await gp69.locator('#answer').inputValue(),'2');assert.equal(await gp69.locator('#graph23-preview circle').count(),2);assert.equal(await gp69.evaluate(()=>JSON.stringify(state)),before69);
  await gp69.getByRole('button',{name:'학습 나가기',exact:true}).click();await gp69.getByRole('button',{name:'그림그래프 이어 하기',exact:true}).click();assert.equal(await gp69.locator('#answer').inputValue(),'2');assert.equal(await gp69.locator('#graph23-preview circle').count(),2);
  await gp69.getByRole('button',{name:'처음부터 그리기',exact:true}).click();assert.equal(await gp69.locator('#answer').inputValue(),'');assert.equal(await gp69.locator('#graph23-preview circle').count(),0);
  for(let i=0;i<n69;i++)await gp69.getByRole('button',{name:'그림 하나 더하기',exact:true}).click();assert.equal(await gp69.locator('#graph23-preview circle').count(),n69);await gp69.locator('#work-note').fill('표의 수를 그림 하나가 나타내는 수로 나눴어요.');
  assert.equal(await gp69.evaluate(()=>JSON.stringify(state)),before69);
  for(const [width,height] of [[320,640],[390,844],[800,1180],[1280,800]]){await gp69.setViewportSize({width,height});assert(await gp69.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))}
  await gp69.getByRole('button',{name:'확인',exact:true}).click();assert.match(await gp69.locator('#feedback').innerText(),/정답!/);assert(await gp69.locator('#graph23-solution').isVisible());assert(await gp69.locator('#graph23-plus').isDisabled());assert(await gp69.locator('#answer').evaluate(e=>e.readOnly));
  await gp69.getByRole('button',{name:'학습 나가기',exact:true}).click();await gp69.getByRole('button',{name:'그림그래프 이어 하기',exact:true}).click();assert(await gp69.locator('#graph23-solution').isVisible());assert(await gp69.locator('#graph23-plus').isDisabled());assert.match(await gp69.locator('#feedback').innerText(),/저장된 풀이/);
  await gp69.getByRole('button',{name:'다음',exact:true}).click();assert.equal(await gp69.evaluate(()=>current.graph23.kind),'scale');assert.match(await gp69.locator('.graph23-legend').innerText(),/= \?/);await gp69.getByRole('button',{name:await gp69.evaluate(()=>current.answer),exact:true}).click();await gp69.getByRole('button',{name:'확인',exact:true}).click();assert.match(await gp69.locator('#feedback').innerText(),/정답!/);assert(await gp69.evaluate(()=>state.history.some(x=>x.workNote?.includes('나눴어요'))));
  // Daily wrong then correct: same original first score, no duplicates.
  await gp69.getByRole('button',{name:'학습 나가기',exact:true}).click();await gp69.evaluate(()=>{const d=today(),p=buildLearningPlan(d),ctx={date:d,subject:'수학',plan:p},q=Array.from({length:60},(_,i)=>makeQuestion(ctx,i)).find(q=>q.graph23?.kind==='build');p.targets=[0,1,0];p.questions={'수학:0':{...q,id:d+':수학:0'}};state.records[d]=p;if(!save())throw Error('synthetic save');todayLearning()});
  await gp69.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();assert(await gp69.locator('#graph23-solution').isHidden());
  const dailyN=Number(await gp69.evaluate(()=>current.answer));await gp69.locator('#answer').fill('0');assert.equal(await gp69.locator('#graph23-preview circle').count(),0);await gp69.getByRole('button',{name:'확인',exact:true}).click();assert.match(await gp69.locator('#feedback').innerText(),/다시 생각/);assert(await gp69.locator('#graph23-solution').isHidden());assert(await gp69.locator('#next').isDisabled());
  await gp69.getByRole('button',{name:'말로 답하기',exact:true}).click();await gp69.evaluate(n=>{window.rec69.onresult({results:[[{transcript:String(n)+'개'}]]});window.rec69.onend()},dailyN);assert.equal(await gp69.locator('#graph23-preview circle').count(),dailyN);assert.equal(await gp69.evaluate(()=>plan().answers['수학:0'].first),false);await gp69.getByRole('button',{name:'확인',exact:true}).click();assert.match(await gp69.locator('#feedback').innerText(),/정답!/);assert.equal(await gp69.evaluate(()=>plan().answers['수학:0'].last),true);assert.equal(await gp69.evaluate(()=>Object.keys(plan().answers).length),1);assert(await gp69.evaluate(()=>validFamily(familyBackupLatest())));await gc69.close();
  console.log('Actual Chrome v69: table→empty row, add/remove/clear and input/recognition mock, draft/resume, after-grade answer only, practice one try and daily first score, legend choice, four viewport sizes, backup.');
  // v72 isolated vocabulary practice; preserve prior plan and learner profiles.
  const hc72=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul',hasTouch:true});
  await hc72.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:12,weekend:12,entryYear:2025,difficulty:'1'},stars:0,diagnostic:{version:1,grade:2,day:'2026-12-27',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const hp72=await hc72.newPage(),he72=[];hp72.on('pageerror',e=>he72.push(e.message));await hp72.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await hp72.goto(url);
  const daily72=await hp72.evaluate(()=>JSON.stringify(plan()));
  await hp72.getByRole('button',{name:'단원별 연습',exact:true}).click();await hp72.getByRole('button',{name:'한자 어휘 자유학습',exact:true}).click();
  assert.equal(await hp72.locator('.hanja-glyph').count(),1);assert.match(await hp72.locator('.hanja-stage').innerText(),/뜻 알아보기/);assert(await hp72.evaluate(()=>verifiedHanja73(current)));assert.equal(await hp72.locator('#practice-source a').count(),0);assert(await hp72.locator('#answer-explanation').isDisabled());
  for(const w of [360,390,800,1280]){await hp72.setViewportSize({width:w,height:844});assert.equal(await hp72.evaluate(()=>document.documentElement.scrollWidth),w);assert(await hp72.locator('.hanja-glyph').isVisible())}
  await hp72.setViewportSize({width:390,height:844});await hp72.getByRole('button',{name:await hp72.evaluate(()=>current.answer),exact:true}).click();await hp72.getByRole('button',{name:'확인',exact:true}).click();assert.match(await hp72.locator('#feedback').innerText(),/정답!/);assert.equal(await hp72.locator('#practice-source a').count(),2);assert.equal(await hp72.evaluate(()=>hanja72Summary(state).n),1);
  await hp72.getByRole('button',{name:'다음',exact:true}).click();assert.equal(await hp72.evaluate(()=>current.responseType),'short');assert.match(await hp72.locator('.hanja-stage').innerText(),/낱말 적용하기/);const key72=await hp72.evaluate(()=>current.id),answer72=await hp72.evaluate(()=>current.answer);
  await hp72.locator('#answer').fill(answer72);await hp72.getByRole('button',{name:'학습 나가기',exact:true}).click();await hp72.getByRole('button',{name:'한자 어휘 이어 하기',exact:true}).click();assert.equal(await hp72.evaluate(()=>current.id),key72);assert.equal(await hp72.locator('#answer').inputValue(),answer72);
  await hp72.getByRole('button',{name:'확인',exact:true}).click();assert.match(await hp72.locator('#feedback').innerText(),/정답!/);
  for(let i=2;i<5;i++){await hp72.getByRole('button',{name:'다음',exact:true}).click();await hp72.locator('#answer').fill(await hp72.evaluate(()=>current.answer));await hp72.getByRole('button',{name:'확인',exact:true}).click();assert.match(await hp72.locator('#feedback').innerText(),/정답!/)}
  await hp72.getByRole('button',{name:'다음',exact:true}).click();assert.match(await hp72.locator('#app').innerText(),/5\/5 정답/);assert.deepEqual(await hp72.evaluate(()=>hanja72Summary(state)),{n:5,correct:5});assert.equal(await hp72.evaluate(()=>JSON.stringify(plan())),daily72);assert(await hp72.evaluate(()=>validFamily(familyBackup(activeProfile,state))));assert.match(await hp72.evaluate(()=>cloudParentProfileMarkup(state,'primary',7,today())),/한자 어휘 자유학습 5문항 · 정답 5문항/);
  await hp72.evaluate(()=>{parentMode=true;parentUnitReport()});assert.match(await hp72.locator('#app').innerText(),/한자 어휘 · 자유학습 5문항 · 정답률 100%/);await hp72.evaluate(()=>parentDashboard());const localAttempt74=hp72.locator('.attempt-report .attempt-detail[data-mode="practice"]').first();await localAttempt74.locator('summary').click();assert.match(await localAttempt74.innerText(),/아이의 제출 답:/);assert.match(await localAttempt74.innerText(),/정답 기준:/);assert(await hp72.evaluate(()=>state.history.filter(e=>e.mode==='practice').every(e=>e.answerDetail&&validAttempt(e))));await hp72.evaluate(()=>{parentMode=false;renderRole();navigate(home)});
  await hp72.evaluate(()=>{state.config.levels={...(state.config.levels||{}),'문해력':'2'};save()});await hp72.getByRole('button',{name:'단원별 연습',exact:true}).click();await hp72.getByRole('button',{name:'한자 어휘 자유학습',exact:true}).click();await hp72.getByRole('button',{name:await hp72.evaluate(()=>current.answer),exact:true}).click();await hp72.getByRole('button',{name:'확인',exact:true}).click();await hp72.getByRole('button',{name:'다음',exact:true}).click();assert.match(await hp72.locator('#q').textContent(),/\(   \)/);assert.equal(await hp72.evaluate(()=>current.level),2);assert.equal(await hp72.locator('#choices button').count(),0);await hp72.locator('#answer').fill(await hp72.evaluate(()=>current.answer));await hp72.getByRole('button',{name:'확인',exact:true}).click();assert.match(await hp72.locator('#feedback').innerText(),/정답!/);await hp72.getByRole('button',{name:'학습 나가기',exact:true}).click();

  await hp72.locator('.profile-card[data-profile="secondary"]').click();await hp72.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});await hp72.locator('#child-unit').waitFor({state:'hidden'});assert.equal(await hp72.evaluate(()=>activeProfile),'secondary');assert(await hp72.locator('#child-unit').isHidden());assert.equal(await hp72.evaluate(()=>hanja72Summary(state).n),0);assert.deepEqual(he72,[]);await hc72.close();
  console.log('Actual Chrome v73: Hanja 5/5 and advanced cloze, 4 viewports, source gated, optional short answer, draft resume, daily plan untouched, parent unit report, separate preschool profile.');
  // v75 independent practice retry: original attempts, exact snapshot, review on resume.
  const rc75=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
  await rc75.addInitScript(()=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:12,weekend:12,entryYear:2025,difficulty:'1'},stars:0,diagnostic:{version:1,grade:2,day:'2026-12-27',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
  const rp75=await rc75.newPage(),err75=[];rp75.on('pageerror',e=>err75.push(e.message));await rp75.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await rp75.goto(url);
  const frozen75=await rp75.evaluate(()=>JSON.stringify(plan()));await rp75.getByRole('button',{name:'단원별 연습',exact:true}).click();await rp75.getByRole('button',{name:'덧셈 자유학습',exact:true}).click();
  const qs75=await rp75.evaluate(()=>practiceSession.qs.map(q=>({id:q.id,q:q.q,answer:q.answer}))),snapshot75=await rp75.evaluate(()=>JSON.stringify(practiceSession.qs));
  for(let i=0;i<5;i++){await rp75.locator('#answer').fill([1,3].includes(i)?'틀린 답':qs75[i].answer);await rp75.getByRole('button',{name:'확인',exact:true}).click();if(await rp75.locator('#hint-skip').isVisible())await rp75.locator('#hint-skip').click();await rp75.getByRole('button',{name:'다음',exact:true}).click()}
  assert.match(await rp75.locator('#app').innerText(),/3\/5 정답/);assert.equal(await rp75.locator('.practice-recap details').count(),2);
  const original75=await rp75.evaluate(()=>JSON.stringify(state.history)),originalCount75=await rp75.evaluate(()=>state.history.length);const reward75=await rp75.evaluate(()=>explorerRewardSummary(state));assert.equal(await rp75.evaluate(()=>readPracticeSnapshot('math-add').phase),'result');
  await rp75.getByRole('button',{name:'단원 목록',exact:true}).click();await rp75.reload();await rp75.getByRole('button',{name:'단원별 연습',exact:true}).click();await rp75.getByRole('button',{name:'덧셈 이어 하기',exact:true}).click();assert.match(await rp75.locator('#app').innerText(),/3\/5 정답/);
  await rp75.getByRole('button',{name:'오답 2문제 다시 도전',exact:true}).click();assert.match(await rp75.locator('h2').last().innerText(),/오답 다시 도전 1\/2/);assert.equal(await rp75.evaluate(()=>current.id),qs75[1].id);assert.equal(await rp75.evaluate(()=>current.q),qs75[1].q);assert.equal(await rp75.evaluate(()=>JSON.stringify(practiceSession.qs)),snapshot75);assert(await rp75.evaluate(()=>{const f=familyBackup(activeProfile,state);return validFamily(f)&&f.auxiliary.some(([k,v])=>k.endsWith(':math-add')&&JSON.parse(v).phase==='retry')}));assert(await rp75.locator('#answer-explanation').isDisabled());
  await rp75.locator('#answer').fill(qs75[1].answer);await rp75.getByRole('button',{name:'학습 나가기',exact:true}).click();await rp75.reload();await rp75.getByRole('button',{name:'단원별 연습',exact:true}).click();await rp75.getByRole('button',{name:'덧셈 이어 하기',exact:true}).click();assert.equal(await rp75.locator('#answer').inputValue(),qs75[1].answer);
  await rp75.getByRole('button',{name:'확인',exact:true}).click();assert.match(await rp75.locator('#feedback').innerText(),/정답!/);const retryOnce=await rp75.evaluate(()=>state.history.length);await rp75.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await rp75.evaluate(()=>state.history.length),retryOnce);await rp75.getByRole('button',{name:'다음',exact:true}).click();assert.equal(await rp75.evaluate(()=>current.id),qs75[3].id);await rp75.locator('#answer').fill('다시 틀림');await rp75.getByRole('button',{name:'확인',exact:true}).click();if(await rp75.locator('#hint-skip').isVisible())await rp75.locator('#hint-skip').click();await rp75.getByRole('button',{name:'다음',exact:true}).click();assert.match(await rp75.locator('#app').innerText(),/처음 풀이 3\/5 정답/);assert.match(await rp75.locator('#app').innerText(),/1\/2 정답/);assert.equal(await rp75.locator('.practice-recap details').count(),1);
  assert.equal(await rp75.evaluate(n=>JSON.stringify(state.history.slice(0,n)),originalCount75),original75);assert.deepEqual(await rp75.evaluate(()=>explorerRewardSummary(state)),reward75);assert.equal(await rp75.evaluate(()=>JSON.stringify(plan())),frozen75);assert.equal(await rp75.evaluate(()=>readPracticeSnapshot('math-add')),null);assert.deepEqual(await rp75.evaluate(()=>state.history.filter(e=>e.practiceRetry&&!e.practiceHintRetry).map(e=>[e.practiceIndex,e.ok])),[[1,true],[3,false]]);assert(await rp75.evaluate(()=>validFamily(familyBackup(activeProfile,state))));
  await rp75.evaluate(()=>{parentMode=true;parentDashboard()});assert.match(await rp75.locator('.attempt-report').textContent(),/자유학습 재도전/);assert.match(await rp75.locator('#app').innerText(),/재도전 [23]회 포함/);assert.match(await rp75.evaluate(()=>cloudParentProfileMarkup(state,'primary',7,today())),/재도전 [23]회 포함/);assert.deepEqual(err75,[]);await rc75.close();
  console.log('Actual Chrome v75: original 3/5, only two incorrect originals retried, result and retry drafts resume after reload, duplicate blocked, 1/2 retry result, rewards/first attempts/daily plan exact, parent label and backup.');
  // P1-1/2/6/9/13 actual interaction: explicit selection, pending resume, staged hint, rollback and unique parent rows.
  const dx78=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'}),dx78p=await dx78.newPage();
  await dx78p.goto(url);await dx78p.getByRole('button',{name:'기초 진단 시작',exact:true}).click();
  const firstDx78=await dx78p.evaluate(()=>current.q),choiceDx78=await dx78p.evaluate(()=>current.opts[0]);
  await dx78p.locator('#diag-choice-0').click();assert.equal(await dx78p.locator('#diag-choice-0').getAttribute('aria-pressed'),'true');assert.equal(await dx78p.evaluate(()=>diagnosticSession.results.length),0);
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
  await up78.getByRole('button',{name:'확인',exact:true}).click();assert.match(await up78.locator('#feedback').innerText(),/정답!/);assert(await up78.locator('.study-choice-group #feedback').isVisible());assert.equal(await up78.locator('#choice-0').getAttribute('aria-pressed'),'true');await up78.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await up78.evaluate(()=>state.history.length),1);
  await up78.getByRole('button',{name:'다음 문제',exact:true}).click();await up78.locator('#answer').fill('오답');await up78.getByRole('button',{name:'확인',exact:true}).click();assert(!((await up78.locator('#feedback').innerText()).includes('특별한 정답')));assert(await up78.locator('#next').isDisabled());assert(await up78.locator('#answer-explanation').isDisabled());assert.equal(await up78.evaluate(()=>readAnswerExplanation()),false);
  await up78.reload();await up78.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).first().click();assert.equal(await up78.evaluate(()=>current.q),'힌트 문제');assert(await up78.locator('#next').isDisabled());await up78.locator('#answer').fill('특별한 정답');await up78.getByRole('button',{name:'확인',exact:true}).click();assert(await up78.locator('#next').isEnabled());assert.deepEqual(await up78.evaluate(()=>[plan().answers['문해력:1'].first,plan().answers['문해력:1'].last]),[false,true]);
  await up78.getByRole('button',{name:'오답 복습',exact:true}).click();await up78.getByRole('button',{name:'오늘 복습 시작 (최대 10문항)',exact:true}).click();await up78.locator('#choice-0').click();await up78.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await up78.locator('#choice-0').getAttribute('aria-pressed'),'true');assert(await up78.locator('.study-choice-group #feedback').isVisible());assert.match(await up78.locator('#feedback').innerText(),/정답!/);
  await up78.getByRole('button',{name:'단원별 연습',exact:true}).click();
  await up78.evaluate(()=>{const id='english-dialogue',qs=[{id:'p1-78-english',q:'인사 문제',answer:'Hello',opts:['Hello','Bye'],ex:'인사 풀이',unit:id},{id:'p1-78-english2',q:'답 쓰기',answer:'Thank you',ex:'감사 표현',unit:id}];if(!storePracticeSnapshot({id,sessionId:'p1-78-synthetic-session',qs,i:0,correct:0,answered:false,lastOk:null}))throw Error('practice fixture');unitOverview()});
  await up78.getByRole('button',{name:'생활 영어 회화 이어 하기',exact:true}).click();await up78.locator('#practice-choice-0').click();assert.equal(await up78.locator('#practice-choice-0').getAttribute('aria-pressed'),'true');
  const beforePractice78=await up78.evaluate(()=>({raw:localStorage.getItem(profileKey(activeProfile)),h:state.history.length,correct:practiceSession.correct}));
  await up78.evaluate(()=>{window.ux78orig=Storage.prototype.setItem;let fail=true;Storage.prototype.setItem=function(k,v){if(fail&&k===profileKey(activeProfile)){fail=false;throw new DOMException('synthetic quota','QuotaExceededError')}return window.ux78orig.call(this,k,v)}});
  await up78.getByRole('button',{name:'확인',exact:true}).click();assert.match(await up78.locator('#feedback').innerText(),/저장 실패/);assert.deepEqual(await up78.evaluate(()=>({raw:localStorage.getItem(profileKey(activeProfile)),h:state.history.length,correct:practiceSession.correct})),beforePractice78);assert.equal(await up78.evaluate(()=>practiceSession.answered),false);
  await up78.getByRole('button',{name:'확인',exact:true}).click();assert.match(await up78.locator('#feedback').innerText(),/정답!/);assert(await up78.locator('.study-choice-group #feedback').isVisible());await up78.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await up78.evaluate(()=>state.history.filter(e=>e.practiceSession==='p1-78-synthetic-session').length),1);
  await up78.getByRole('button',{name:'잠시 쉬기',exact:true}).click();await up78.evaluate(()=>{parentMode=true;parentDashboard()});assert.equal(await up78.locator('.attempt-report .attempt-detail[data-mode="practice"]').count(),1);assert.equal(await up78.evaluate(()=>state.history.filter(e=>e.practiceSession==='p1-78-synthetic-session').length),1);assert.deepEqual(errors78,[]);await uc78.close();
  console.log('Actual P1 UX: choice confirms once in daily/review/practice, diagnosis selection and fifth draft reload, first wrong hint/next/audio lock and same-question resume, daily/practice quota rollback same-screen retry, one practice parent report row (duplicate not reproduced).');
  // v70 device-TTS control tests via a deterministic simulated native engine.
  const vc70=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul',hasTouch:true});
  await vc70.addInitScript(()=>{
   if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:12,weekend:12,entryYear:2025,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day:'2026-12-27',scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}));
   const synth=new EventTarget();window.tts70={plays:[],cancels:0,current:null,recStarts:0,recAborts:0};
   synth.getVoices=()=>[];synth.cancel=()=>{window.tts70.cancels++;window.tts70.current=null};synth.speak=u=>{window.tts70.plays.push(u);window.tts70.current=u;u.onstart?.()};
   Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true});Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}},configurable:true});
   window.SpeechRecognition=class{start(){window.tts70.recStarts++;window.rec70=this}abort(){window.tts70.recAborts++;this.onend?.()}};window.webkitSpeechRecognition=window.SpeechRecognition;
  });
  const vp70=await vc70.newPage();await vp70.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await vp70.goto(url);
  await vp70.getByRole('button',{name:'남은 학습 이어가기',exact:true}).click();const btn70=vp70.getByRole('button',{name:'문제 듣기',exact:true});
  const original70=await vp70.evaluate(()=>({q:current.q,state:JSON.stringify(state)}));
  await btn70.click();assert.equal(await btn70.getAttribute('aria-pressed'),'true');assert.equal(await btn70.getAttribute('data-tts-active'),'true');assert.match(await btn70.evaluate(b=>getComputedStyle(b,'::after').content),/멈추기/);
  assert.equal(await vp70.evaluate(()=>tts70.plays.length),1);assert.equal(await vp70.evaluate(()=>tts70.plays[0].text),original70.q);
  const cancels70=await vp70.evaluate(()=>tts70.cancels);await btn70.click();assert.equal(await btn70.getAttribute('aria-pressed'),'false');assert.equal(await vp70.evaluate(()=>tts70.plays.length),1);assert.equal(await vp70.evaluate(()=>tts70.cancels),cancels70+1);assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);
  await btn70.click();assert.equal(await vp70.evaluate(()=>tts70.plays.length),2);assert.equal(await vp70.evaluate(()=>tts70.plays[1].text),original70.q);await vp70.evaluate(()=>tts70.plays[0].onend?.());assert.equal(await btn70.getAttribute('aria-pressed'),'true');
  await vp70.evaluate(()=>tts70.plays[1].onend?.());assert.equal(await btn70.getAttribute('aria-pressed'),'false');await btn70.click();assert.equal(await vp70.evaluate(()=>tts70.plays.length),3);assert.equal(await vp70.evaluate(()=>tts70.plays[2].text),original70.q);
  await vp70.getByRole('button',{name:'말로 답하기',exact:true}).click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);assert.equal(await vp70.evaluate(()=>tts70.recStarts),1);
  await btn70.click();assert.equal(await vp70.evaluate(()=>tts70.recAborts),1);assert.equal(await btn70.getAttribute('aria-pressed'),'true');assert.equal(await vp70.evaluate(()=>JSON.stringify(state)),original70.state);
  await vp70.locator('#answer').fill(await vp70.evaluate(()=>current.answer));await vp70.getByRole('button',{name:'확인',exact:true}).click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);
  const expl70=vp70.getByRole('button',{name:'해설 듣기',exact:true});await expl70.click();assert.equal(await expl70.getAttribute('aria-pressed'),'true');await btn70.click();assert.equal(await expl70.getAttribute('aria-pressed'),'false');assert.equal(await btn70.getAttribute('aria-pressed'),'true');
  await vp70.getByRole('button',{name:'다음 문제',exact:true}).click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);await vp70.getByRole('button',{name:'문제 듣기',exact:true}).click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),true);
  await vp70.getByRole('button',{name:'학습 나가기',exact:true}).click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);
  // Diagnostic and preschool are separate reading paths using the same toggle.
  await vp70.getByRole('button',{name:'기초 진단 다시하기',exact:true}).click();const dx70=vp70.getByRole('button',{name:'문제 듣기',exact:true});await dx70.click();assert.equal(await dx70.getAttribute('aria-pressed'),'true');await dx70.click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);
  await dx70.click();await vp70.getByRole('button',{name:'모르겠어요 · 다음',exact:true}).click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);await vp70.getByRole('button',{name:'학습 나가기',exact:true}).click();
  await vp70.locator('.profile-card[data-profile="secondary"]').click();await vp70.getByRole('button',{name:'그림 놀이 시작',exact:true}).click();const pre70=vp70.getByRole('button',{name:'문제 듣기',exact:true});await pre70.click();assert.equal(await pre70.getAttribute('aria-pressed'),'true');await pre70.click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);
  await pre70.click();await vp70.getByRole('button',{name:'보기 듣기',exact:true}).click();assert.equal(await pre70.getAttribute('aria-pressed'),'false');assert.equal(await vp70.getByRole('button',{name:'보기 듣기',exact:true}).getAttribute('aria-pressed'),'true');
  await vp70.getByRole('button',{name:'쉬기',exact:true}).click();assert.equal(await vp70.evaluate(()=>voicePlaybackActive()),false);await vc70.close();
  console.log('Actual Chrome v70 TTS control: same button stop/no queue, restart full text, late old callback, natural end, different reading source, microphone mutual exclusion, next/pause/diagnosis and preschool paths; OS speech simulated.');
  // Browser-reported manifest and installability, plus isolated install UI events.
  const nativeDir=fs.mkdtempSync(path.join(os.tmpdir(),'kids-install-'));
  const native=await chromium.launchPersistentContext(nativeDir,{headless:true,viewport:{width:800,height:900},...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
  try{const np=native.pages()[0]||await native.newPage();await np.goto(url);await np.evaluate(async()=>{await navigator.serviceWorker.ready});await np.reload();await np.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const cdp=await native.newCDPSession(np);
  const manifest=await cdp.send('Page.getAppManifest');assert(!manifest.errors.some(e=>e.critical)); 
  const errors=await cdp.send('Page.getInstallabilityErrors');console.log('Chrome installability errors:',JSON.stringify(errors.installabilityErrors));assert.equal(errors.installabilityErrors.length,0);
  const parsed=JSON.parse(await np.evaluate(async()=>(await fetch('manifest.webmanifest')).text()));
  assert.equal(parsed.display,'standalone');assert.equal(new URL(parsed.id,url).href,new URL(parsed.start_url,url).href);
  assert(parsed.icons.some(i=>i.sizes==='192x192')&&parsed.icons.some(i=>i.sizes==='512x512'));
  }finally{await native.close();fs.rmSync(nativeDir,{recursive:true,force:true})}
  const ci=await browser.newContext({viewport:{width:390,height:800}});
  await ci.addInitScript(()=>window.addEventListener('beforeinstallprompt',e=>{if(e.isTrusted){e.preventDefault();e.stopImmediatePropagation()}},true));
  const ip=await ci.newPage();await ip.goto(url);await ip.getByRole('button',{name:'앱 설치',exact:true}).click();
  assert.match(await ip.locator('#install-status').innerText(),/Chrome의 ⋮ 메뉴/);
  await ip.evaluate(()=>{let e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=async()=>{window.promptCalls=(window.promptCalls||0)+1};e.userChoice=Promise.resolve({outcome:'dismissed'});window.dispatchEvent(e)});
  await ip.getByRole('button',{name:'앱 설치',exact:true}).click();assert.match(await ip.locator('#install-status').innerText(),/취소/);assert.equal(await ip.evaluate(()=>window.promptCalls),1);
  await ip.evaluate(()=>{let e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=async()=>{window.promptCalls++};e.userChoice=Promise.resolve({outcome:'accepted'});window.dispatchEvent(e)});
  await ip.getByRole('button',{name:'앱 설치',exact:true}).click();assert.match(await ip.locator('#install-status').innerText(),/승인/);assert.equal(await ip.evaluate(()=>window.promptCalls),2);
  await ip.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));assert(await ip.locator('#install-app').isHidden());assert(await ip.locator('#install-status').isHidden());assert.match(await ip.locator('#install-status').textContent(),/설치했어요/);
  await ci.close();
  const si=await browser.newContext();await si.addInitScript(()=>{const original=window.matchMedia.bind(window);window.matchMedia=q=>q.includes('display-mode: standalone')?{matches:true,addEventListener(){}}:original(q)});
  const sp=await si.newPage();await sp.goto(url);assert(await sp.locator('#install-app').isHidden());await si.close();
  console.log('Chrome manifest and installability: zero errors; fallback, prompt dismissed/accepted, installed and standalone UI checks passed (events simulated; no physical Android installation).');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
 console.log(`Actual Chromium fixture: ${passed}/75 checks, 1280/800/390px. Microphone recognition, installed standalone app and physical tablet are not claimed.`);
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
