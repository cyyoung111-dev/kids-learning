// Synthetic Chrome: reproduce saved v0.92 Korean dialogue clue, exercise
// corrected TTS + fallback + draft restore and verify both parent reports.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try{
 const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const day='2026-12-27',config={weekday:8,weekend:8,entryYear:2025,difficulty:'auto'},diagnostic={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);
 const initial=await p.evaluate(()=>{
  const day=today(),g=2,base=english90Pool(g),plan={version:27,grade:g,level:1,levels:{문해력:1,수학:1,영어:1},targets:[0,0,2],answers:{},questions:{}};
  const first='en20-2-p1',second=base.find(x=>x.frame90==='location').id;
  for(const [i,id] of [first,second].entries()){
   const ids=[id,...base.filter(r=>r.id!==id).map(r=>r.id)];
   plan.questions['영어:'+i]={...makeQuestion({date:day,subject:'영어',plan:{...plan,englishFocus:'듣기 이해',englishOrder:ids}},0),id:day+':영어:'+i};
  }
  state.records[day]=plan;if(!save())throw Error('fixture');todayLearning();
  return {questions:JSON.stringify(plan.questions),sibling:localStorage.getItem('learning-v1-secondary')};
 });
 const start=async()=>await p.locator("button[onclick=\"start('영어')\"]").last().click();
 await start();
 assert.match(await p.evaluate(()=>current.q),/이름이 민이라고/);assert.doesNotMatch(await p.locator('#q').innerText(),/이름이 민|민이라고/);
 assert.match(await p.locator('#q').innerText(),/영어 상황과 질문/);assert(await p.locator('#english-transcript').isHidden());assert(await p.locator('#answer-explanation').isDisabled());assert(await p.locator('#english-reply-audio').isHidden());
 await p.evaluate(()=>{window.spoken93=[];speak=(t,l)=>{window.spoken93.push([t,l]);return true}});
 await p.getByRole('button',{name:'문제 듣기',exact:true}).click();
 assert.doesNotMatch((await p.evaluate(()=>window.spoken93.at(-1)))[0],/민이라고/);
 await p.locator('#answer-audio').click();
 assert.deepEqual(await p.evaluate(()=>window.spoken93.at(-1)),['Imagine your name is Min. What is your name?','en-US']);
 await p.getByRole('button',{name:'글로 보기 · 듣기 대체',exact:true}).click();
 assert.equal(await p.locator('#english-transcript').innerText(),'Imagine your name is Min. What is your name?');
 await p.locator('#choice-'+await p.evaluate(()=>current.opts.indexOf(current.answer))).click();
 await p.reload();await start();assert(await p.locator('#english-transcript').isVisible());assert.equal(await p.locator('#english-transcript').innerText(),'Imagine your name is Min. What is your name?');
 assert.equal(await p.locator('#answer').inputValue(),await p.evaluate(()=>current.answer));
 await p.locator('[data-study-submit]').click();await p.locator('#next').click();
 assert.equal(await p.evaluate(()=>current.contextFrame90),'location');assert.doesNotMatch(await p.locator('#q').innerText(),/책상 위|의자 아래|상자 옆|가방 안/);
 await p.evaluate(()=>{window.spoken93=[];speak=(t,l)=>{window.spoken93.push([t,l]);return true}});
 await p.locator('#answer-audio').click();assert.deepEqual(await p.evaluate(()=>window.spoken93.at(-1)),[await p.evaluate(()=>listeningAudio93(current)),'en-US']);
 assert(await p.locator('#english-transcript').isHidden());await p.locator('#choice-'+await p.evaluate(()=>current.opts.indexOf(current.answer))).click();await p.locator('[data-study-submit]').click();await p.locator('#next').click();
 assert.deepEqual(await p.evaluate(()=>state.history.filter(e=>e.subject==='영어').map(e=>e.englishMode)),['text','listening']);
 assert.equal(await p.evaluate(()=>JSON.stringify(plan().questions)),initial.questions);assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1-secondary')),initial.sibling);
 await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.locator('#pin-new').fill('024680');await p.locator('#pin-repeat').fill('024680');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();
 await p.getByText('영어 듣기·수학 원리',{exact:true}).click();
 for(const report of [await p.locator('#app').innerText(),await p.evaluate(()=>cloudParentProfileMarkup(state,'primary',7,today()))]){
  assert.match(report,/글로 보기 대체 · 1\/1 정답/);assert.match(report,/듣기 문항 \(글 대체 미사용\) · 1\/1 정답/);
 }
 assert.deepEqual(errors,[]);console.log('v93 Chrome: historical dialogue clue hidden in visual and question speech; full English clue audio and identical transcript; draft reload; generated location listening; local/cloud listening mode separation; frozen questions and sibling bytes unchanged. Physical TTS unverified.');
 await c.close();
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
