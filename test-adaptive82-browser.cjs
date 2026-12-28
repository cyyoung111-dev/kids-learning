// Synthetic grade-three child and parent; no actual family data.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try{
 const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const day='2027-10-01',records={},levels={문해력:1,수학:1,영어:1};
 for(let d=2;d<=4;d++){const when='2027-10-0'+d,r={version:26,grade:3,level:1,levels,targets:[0,4,4],answers:{},questions:{}};for(let i=0;i<4;i++){r.answers['수학:'+i]={first:i>=2,last:true,actual:when,stage:5,due:null};r.questions['수학:'+i]={q:'분수 예제 '+i,answer:'1/2',ex:'분수 기준',unit:'math-fraction',grade:3,...(i>=2?{rotationReview:'오늘 다시 복습'}:{})};r.answers['영어:'+i]={first:true,last:true,firstEnglishMode:'text',actual:when,stage:5,due:null};r.questions['영어:'+i]={q:'영어 뜻 '+i,answer:'책',ex:'뜻',unit:'english-words',englishSkill:'듣기 이해',grade:3}}records[when]=r}
 const config={weekday:12,weekend:12,entryYear:2025,difficulty:'auto'},diagnostic={version:1,grade:3,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))};
 localStorage.setItem('learning-v1',JSON.stringify({records,config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.clock.setFixedTime(new Date('2027-10-05T12:00:00+09:00'));await p.goto(url);
 await p.getByRole('heading',{name:'오늘의 학습 지도'}).waitFor();
 const d=await p.evaluate(()=>({math:levelDecision('수학',today()),english:levelDecision('영어',today()),focus:mathFocus82(state,grade(today()),today()),plan:JSON.stringify(plan()),records:JSON.stringify(state.records),sibling:localStorage.getItem(profileKey('secondary'))}));
 assert.equal(d.math.n,6);assert.equal(d.math.correct,0);assert.equal(d.english.n,0);assert.equal(d.english.level,1);assert.equal(d.focus.unit,'math-fraction');assert.equal(d.focus.n,6);assert.equal(d.focus.correct,0);
 await p.locator('#child-unit').click();assert.match(await p.locator('.math-focus-card').innerText(),/분수.*최근 최초 풀이 6문항 중 0문항 정답/);await p.getByRole('button',{name:'추천 수학 연습 시작',exact:true}).click();
 assert.equal(await p.evaluate(()=>practiceSession.id),'math-fraction');assert(await p.evaluate(()=>practiceSession.qs.length===5&&practiceSession.qs.every(q=>q.unit==='math-fraction')));
 await p.locator('#answer').fill(await p.evaluate(()=>current.answer));await p.locator('[data-study-submit]').click();assert.match(await p.locator('#feedback').innerText(),/정답/);assert.equal(await p.evaluate(()=>state.history.filter(e=>e.mode==='practice').length),1);assert.equal(await p.evaluate(()=>JSON.stringify(state.records)),d.records);
 await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.locator('#pin-new').fill('024680');await p.locator('#pin-repeat').fill('024680');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();
 await p.getByText('진단·다음 학습 추천',{exact:true}).click();assert.match(await p.locator('.parent-plan-overview').innerText(),/수학 추천 유형: 분수 · 최근 최초 풀이 0\/6 정답/);assert.match(await p.locator('.parent-plan-overview').innerText(),/복습 표시 문항·영어 글 대체는 난이도 근거에서 제외/);
 const before=await p.evaluate(()=>JSON.stringify(state));await p.locator('#parent-unit-nav').click();assert(await p.getByRole('heading',{name:/학습한 단원/}).isVisible());assert.equal(await p.evaluate(()=>JSON.stringify(state)),before);assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('secondary'))),d.sibling);
 // A completed diagnostic with text substitutions still has 5/5 displayed,
 // but the recommendation is explicitly basic until genuine evidence accrues.
 await p.evaluate(()=>{const dx=scoreDiagnostic(3,Array(15).fill(true),today(),3);dx.listeningSubstitute={total:2,correct:2,skipped:0};state.diagnostic=dx;if(!save())throw Error('synthetic dx');navigate(parentDashboard)});
 await p.getByText('진단·다음 학습 추천',{exact:true}).click();assert.match(await p.locator('#app').innerText(),/영어 5\/5 · 건너뜀 0 · 기본 추천 \(글 대체 제외·추가 확인\)/);assert.equal(await p.evaluate(()=>diagnosticRecommendation('영어',3)),1);assert.deepEqual(errors,[]);
 console.log('v82 Actual Chrome: grade3 term2 fraction recommendation from 6 first errors, repeated and text-substituted evidence excluded; actual practice 5 same-unit questions, parent recommendation and diagnostic cap, frozen records and sibling exact.');await c.close()
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
