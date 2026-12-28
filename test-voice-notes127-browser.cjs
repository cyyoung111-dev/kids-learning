const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
let root=__dirname;const baseline=path.resolve(process.argv[2]||"baseline-v126"),fresh=__dirname;const mime={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})}),rows=[],out=path.join(root,'voice-notes127-shots');fs.mkdirSync(out,{recursive:true});
try{for(const target of [baseline,fresh]){root=target;const candidate=target===fresh;for(const [width,height] of [[360,640],[800,1024]]){
 const c=await b.newContext({viewport:{width,height},locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block'});await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{class MockRecognition{start(){window.qaRec126=this}abort(){this.onend?.()}}Object.defineProperty(window,'SpeechRecognition',{value:MockRecognition,configurable:true});Object.defineProperty(window,'webkitSpeechRecognition',{value:MockRecognition,configurable:true});if(window.speechSynthesis){window.speechSynthesis.speak=u=>setTimeout(()=>u.onend?.(),30);window.speechSynthesis.cancel=()=>{}}
 if(localStorage.getItem('learning-v1'))return;const day='2026-12-29',cfg={entryYear:2025,weekday:15,weekend:15,difficulty:'auto'},diagnostic={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:4,skipped:0,level:1}]))};localStorage.setItem('learning-v1',JSON.stringify({records:{},config:cfg,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...cfg,entryYear:2028},stars:0}))});
 const p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.clock.setFixedTime(new Date('2026-12-29T09:00:00+09:00'));await p.goto(url);

 const wallet=async()=>p.evaluate(()=>{const w=document.querySelector('#profile-wallet127'),b=document.querySelector('#profile-picker .character-customize');return {visible:!!w?.getClientRects().length,below:w? w.getBoundingClientRect().top>=b.getBoundingClientRect().bottom-1:false,old:document.querySelectorAll('#app .explorer-wallet').length,coin:w?.textContent||'',overflow:document.documentElement.scrollWidth-innerWidth}});
 const w=await wallet();if(candidate){assert(w.visible&&w.below&&w.old===0&&w.overflow<=1);assert(w.coin.includes('탐험가 코인'));await p.screenshot({path:path.join(out,'home-'+width+'.png')})}else assert.equal(w.old,1);
 await p.locator('[data-home-subject125="수학"]').click();
 const note=p.locator('#work-note');assert(await note.isVisible());
 const oldState=await p.evaluate(()=>JSON.stringify(state)),history=await p.evaluate(()=>state.history?.length||0);await note.fill('먼저 묶음을 만들어요.');
 if(candidate){
  const mic=p.locator('#work-note-voice127');assert(await mic.isVisible());assert((await mic.boundingBox()).height>=44);
  await mic.click();await p.evaluate(()=>qaRec126.onresult({results:[[{transcript:'몇 개 남는지 세어요.'}]]}));
  assert.equal(await note.inputValue(),'먼저 묶음을 만들어요. 몇 개 남는지 세어요.');assert.equal(await p.evaluate(()=>JSON.stringify(state)),oldState);
  assert.match(await p.locator('#work-note-status127').innerText(),/직접 저장/);
  await mic.click();await p.evaluate(()=>qaRec126.onerror({error:'no-speech'}));assert.equal(await note.inputValue(),'먼저 묶음을 만들어요. 몇 개 남는지 세어요.');
  await mic.click();await p.evaluate(()=>window.lateNote127=qaRec126);
  await p.getByRole('button',{name:'학습 나가기',exact:true}).click();await p.reload();await p.locator('[data-home-subject125="수학"]').click();
  assert.equal(await note.inputValue(),'먼저 묶음을 만들어요. 몇 개 남는지 세어요.');
  assert.equal(await p.evaluate(()=>state.history?.length||0),history);
  await p.screenshot({path:path.join(out,'math-'+width+'.png')});
 }else assert.equal(await p.locator('.study-note-group button').count(),0);
 await p.locator('#answer').fill(await p.evaluate(()=>String(current.answer)));await p.locator('[data-study-submit]').click();
 assert.match(await p.locator('#feedback').innerText(),/정답/);assert.equal(await p.evaluate(()=>state.history.length),history+1);
 if(candidate){assert(await p.locator('#work-note-voice127').isDisabled());assert.equal(await p.evaluate(()=>state.history.at(-1).workNote),'먼저 묶음을 만들어요. 몇 개 남는지 세어요.');}
 await p.getByRole('button',{name:'학습 나가기',exact:true}).click();await p.locator('.family-talk86 button[onclick^="familyTalk91Open"]').first().click();
 assert(await p.locator('#family-child91').isVisible());await p.locator('#family-child91').fill('그림을 그렸어요.');
 if(candidate){
  const before=await p.evaluate(()=>JSON.stringify(state));await p.locator('#family-child91-voice127').click();await p.evaluate(()=>qaRec126.onresult({results:[[{transcript:'다른 방법도 생각했어요.'}]]}));
  await p.locator('#family-together91').fill('부모님과 이야기');
  await p.locator('#family-together91-voice127').click();await p.evaluate(()=>qaRec126.onresult({results:[[{transcript:'함께 그림을 보았어요.'}]]}));
  assert.equal(await p.locator('#family-child91').inputValue(),'그림을 그렸어요. 다른 방법도 생각했어요.');
  assert.equal(await p.locator('#family-together91').inputValue(),'부모님과 이야기 함께 그림을 보았어요.');
  assert.equal(await p.evaluate(()=>JSON.stringify(state)),before);
  await p.locator('#family-child91-voice127').click();await p.evaluate(()=>window.oldFamily127=qaRec126);
  await p.getByRole('button',{name:'오늘 학습으로',exact:true}).click();
  await p.locator('.family-talk86 button[onclick^="familyTalk91Open"]').first().click();
  await p.evaluate(()=>oldFamily127.onresult({results:[[{transcript:'이전 화면의 말'}]]}));
  assert.equal(await p.locator('#family-child91').inputValue(),'그림을 그렸어요. 다른 방법도 생각했어요.');
  await p.screenshot({path:path.join(out,'family-'+width+'.png')});
 }else assert.equal(await p.locator('.family-screen91 button[onclick^="dictateNote127"]').count(),0);
 const beforeStars=await p.evaluate(()=>state.stars);await p.getByRole('button',{name:'가족 대화 저장',exact:true}).click();assert.equal(await p.evaluate(()=>state.stars),beforeStars);assert.equal(await p.evaluate(()=>familyTalk91Saved(state,today()).child),candidate?'그림을 그렸어요. 다른 방법도 생각했어요.':'그림을 그렸어요.');
 const first=await p.evaluate(()=>localStorage.getItem('learning-v1'));await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:"visible"});await p.waitForFunction(()=>typeof familyTalk91Saved==="function"&&activeProfile==="secondary");
 assert.equal(await p.evaluate(()=>familyTalk91Saved(state,today())),null);assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1')),first);const w2=await wallet();if(candidate){assert(w2.visible&&w2.below&&w2.old===0&&w2.overflow<=1);await p.screenshot({path:path.join(out,'second-home-'+width+'.png')})}else assert.equal(w2.old,1);
 if(candidate){
  await p.getByRole('button',{name:'그림 놀이 시작',exact:true}).click();await p.locator('#pre-choice-'+await p.evaluate(()=>preschoolCurrent().answer)).click();await p.getByRole('button',{name:'다음 놀이',exact:true}).click();for(let i=1;i<5;i++)await p.getByRole('button',{name:'건너뛰기',exact:true}).click();await p.getByRole('button',{name:'놀이 홈',exact:true}).click();
  await p.getByRole('button',{name:'함께 생각하고 기록하기',exact:true}).click();const s2=await p.evaluate(()=>JSON.stringify(state));await p.locator('#family-child91-voice127').click();await p.evaluate(()=>qaRec126.onresult({results:[[{transcript:'물건을 하나씩 세었어요.'}]]}));assert.equal(await p.evaluate(()=>JSON.stringify(state)),s2);await p.getByRole('button',{name:'가족 대화 저장',exact:true}).click();assert.equal(await p.evaluate(()=>familyTalk91Saved(state,today()).child),'물건을 하나씩 세었어요.');assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1')),first);
 }

 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);assert.deepEqual(err,[]);rows.push({candidate,width,height,mathVoice:candidate,familyVoice:candidate,explicitSave:true,noReward:true,sibling:true});await c.close();
}}}finally{await b.close();await new Promise(r=>server.close(r))}console.log('VOICE_NOTES127',JSON.stringify(rows))})().catch(e=>{console.error(e);server.close();process.exitCode=1});
