// v0.94: synthetic data only. Run both production baseline and candidate.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=process.argv[2]?path.resolve(process.argv[2]):__dirname,baseline=process.argv.includes('--baseline'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try{
 const c=await b.newContext({viewport:{width:390,height:740},timezoneId:'Asia/Seoul'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(!localStorage.getItem('learning-v1')){const day='2026-12-27',config={entryYear:2025,weekday:8,weekend:8,difficulty:'auto'},diagnostic={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))}
 window.tts94={plays:[],cancels:0};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],speak:u=>tts94.plays.push(u),cancel:()=>tts94.cancels++},configurable:true});window.SpeechSynthesisUtterance=function(text){this.text=text};
 });
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);
 const fixture=await p.evaluate(()=>{const day=today(),q=(i,a,audio)=>({id:'audit'+i,grade:2,level:1,schema:1,unit:'english-words',q:'영어 듣기를 누르고 뜻을 골라요.',answer:a,opts:[a,'버스','바다'],audio,englishBank:19,englishSkill:'듣기 이해',ex:audio+'의 뜻은 '+a});const questions={'영어:0':q(0,'책','book'),'영어:1':q(1,'사과','apple'),'영어:2':q(2,'나무','tree')};state.records[day]={version:28,grade:2,level:1,levels:{문해력:1,수학:1,영어:1},targets:[0,0,3],answers:{},questions};if(!save())throw Error('fixture');todayLearning();return {questions:JSON.stringify(questions),sibling:localStorage.getItem('learning-v1-secondary')}});
 const start=()=>p.locator('#app button[onclick="start(\'영어\')"]').last().click();
 const answer=async()=>{await p.locator('#choice-0').click();await p.locator('[data-study-submit]').click();await p.locator('#next').click()};
 await start();await answer(); // no audio requested
 const first=await p.evaluate(()=>state.history.at(-1));assert.equal(first.englishMode,'listening');if(!baseline)assert.equal(first.listeningRequested94,false);
 await p.locator('#answer-audio').click();await p.evaluate(()=>tts94.plays.at(-1).onerror?.());if(!baseline){assert.match(await p.locator('#listening-status94').innerText(),/재생하지 못했어요/);assert.equal(await p.evaluate(()=>current.listeningMode??null),null)}await p.locator('#answer-audio').click();if(!baseline)assert.match(await p.locator('#listening-status94').innerText(),/재생 요청됨/);await p.reload();await start();if(!baseline)assert.match(await p.locator('#listening-status94').innerText(),/재생 요청됨/);await answer();
 await p.getByRole('button',{name:'글로 보기 · 듣기 대체',exact:true}).click();await answer();
 const result=await p.evaluate(()=>({m:state.history.map(e=>[e.englishMode,e.listeningRequested94??null]),q:JSON.stringify(plan().questions),a:Object.values(plan().answers).map(a=>a.firstListeningRequested94??null),report:englishListeningReport78(state,today(),today()),stars:state.stars}));
 assert.equal(result.q,fixture.questions);assert.equal(result.stars,3);
 if(baseline){assert.deepEqual(result.m,[['listening',null],['listening',null],['text',null]]);assert.match(result.report,/듣기 문항 \(글 대체 미사용\) · 2\/2/)}
 else{assert.deepEqual(result.m,[['listening',false],['listening',true],['text',null]]);assert.deepEqual(result.a,[false,true,null]);assert.match(result.report,/음성 재생 미확인 · 1\/1/);assert.match(result.report,/듣기 문항 \(글 대체 미사용\) · 1\/1/);assert.match(result.report,/글로 보기 대체 · 1\/1/);assert.equal(await p.evaluate(()=>adaptiveEligible82(plan().questions['영어:0'],plan().answers['영어:0'],'영어')),false);assert.equal(await p.evaluate(()=>adaptiveEligible82(plan().questions['영어:1'],plan().answers['영어:1'],'영어')),true)}
 const before=await p.evaluate(()=>JSON.stringify(state.records));if(!baseline)await p.evaluate(()=>writeDraft(activeProfile,'diagnostic-progress',{progress:JSON.stringify({grade:diagnosticGrade(grade(today())),bankVersion:4,results:[],index:0})}));await p.getByRole('button',{name:'기초 진단 다시하기',exact:true}).click();
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const dxPos=await p.locator('[data-study-submit]').boundingBox();const fit=dxPos.y>=0&&dxPos.y+dxPos.height<=740;
 if(!baseline){assert(fit);await p.setViewportSize({width:1024,height:768});const layout=await p.evaluate(()=>{const a=document.querySelector('.study-problem93').getBoundingClientRect(),b=document.querySelector('.study-response93').getBoundingClientRect();return b.x>a.x&&Math.abs(b.y-a.y)<3&&document.documentElement.scrollWidth<=innerWidth});assert(layout);await p.setViewportSize({width:390,height:740})}
 // Complete diagnostic using correct answers without audio for one listening
 // and explicit text alternative for the other. Only these two are excluded.
 for(let i=0;i<22;i++){const q=await p.evaluate(()=>current);if(q.englishSkill==='듣기 이해'&&i===18)await p.getByRole('button',{name:'글로 보기 · 듣기 대체'}).click();await p.locator('#answer').fill(q.answer);await p.locator('[data-study-submit]').click()}
 const dx=await p.evaluate(()=>({d:state.diagnostic,level:diagnosticLevel82(state.diagnostic,'영어'),valid:validProfile(state,'primary')}));
 assert(dx.valid);assert.equal(await p.evaluate(()=>JSON.stringify(state.records)),before);
 if(!baseline){assert.equal(dx.level,1);assert.equal(dx.d.listeningUnverified94.total+dx.d.listeningSubstitute.total,2);assert(dx.d.listeningUnverified94.total>=1)}
 await p.getByRole('button',{name:'학습 시작',exact:true}).click();
 await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('#child-game').click();await p.getByRole('button',{name:'영어 그림 카드 시작',exact:true}).click();
 // Force a legacy/current English sound question in the synthetic fixture only.
 await p.evaluate(()=>{const s=preschoolSession,q=preschoolLookup89(s.ids[s.index]);if(!q.audio){const audio=preschoolAll84.find(x=>x.category==='english'&&x.audio&&!s.ids.includes(x.id)&&preTierBank87(false).some(y=>y.id===x.id));s.ids[s.index]=audio.id;if(!savePreschoolSession(s))throw Error('fixture');preschoolShow()}});
 await p.getByRole('button',{name:'소리가 안 들려요',exact:true}).click();assert(await p.locator('#pre-cue').isVisible());const cue=await p.locator('#pre-cue').innerText();await p.reload();await p.locator('#child-game').click();await p.getByRole('button',{name:'영어 그림 카드 이어하기',exact:true}).click();
 const restored=await p.locator('#pre-cue').isVisible();if(baseline)assert(!restored);else{assert(restored);assert.equal(await p.locator('#pre-cue').innerText(),cue);const next=await p.locator('#pre-next').boundingBox();assert(next.y>=0&&next.y+next.height<=740);assert(await p.locator('#pre-next').isDisabled())}
 assert.deepEqual(errors,[]);console.log('EVIDENCE94 '+JSON.stringify({baseline,daily:result.m,diagnosticFit:fit,unverifiedDiagnosis:dx.d.listeningUnverified94||null,diagnosticLevel:dx.level,cueRestored:restored}));await c.close()
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
