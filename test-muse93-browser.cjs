const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=process.argv[2]?path.resolve(process.argv[2]):__dirname,baseline=process.argv.includes('--baseline'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try{
 const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(!localStorage.getItem('learning-v1')){
  const day='2026-12-27',q=(id,s)=>({id,schema:1,grade:2,term:2,level:1,unit:s==='수학'?'math-add':s==='영어'?'english-words':'reading-facts',q:'테스트 문제 '+s,answer:'정답표시',ex:'정답표시 해설',opts:['정답표시','틀린보기','다른보기']});
  const questions=Object.fromEntries(['문해력','수학','영어'].map(s=>[s+':0',q(s,s)]));
  localStorage.setItem('learning-v1',JSON.stringify({records:{[day]:{version:25,grade:2,level:1,levels:{문해력:1,수학:1,영어:1},targets:[1,1,1],answers:{},questions}},config:{weekday:3,weekend:3,entryYear:2025,difficulty:'1',levels:{문해력:'1',영어:'1'}},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))}
  window.tts93={plays:[],cancels:0};Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],speak:u=>tts93.plays.push(u),cancel:()=>tts93.cancels++},configurable:true});window.SpeechSynthesisUtterance=function(text){this.text=text};
 });
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);
 const attempt=async(i)=>{await p.locator('#choice-'+i).click();await p.locator('[data-study-submit]').click()};
 const hash=()=>p.evaluate(()=>JSON.stringify({r:state.records,h:state.history,s:state.stars,reward:explorerRewardSummary(state)}));
 const results=[];
 for(const s of ['문해력','수학','영어']){
 await p.locator('#app button[onclick="start(\''+s+'\')"]').last().click();
 const dock=await p.locator('[data-study-submit]').boundingBox();if(!baseline){assert(dock.y>=0&&dock.y+dock.height<=844);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))}
 if(!baseline&&s==='수학'){await p.setViewportSize({width:1024,height:768});const layout=await p.evaluate(()=>{const l=document.querySelector('.study-problem93').getBoundingClientRect(),r=document.querySelector('.study-response93').getBoundingClientRect(),b=document.querySelector('.study-action-dock93').getBoundingClientRect();return {two:r.x>l.x&&Math.abs(r.y-l.y)<2,dock:b.top>=0&&b.bottom<=innerHeight,w:document.documentElement.scrollWidth,v:innerWidth}});assert(layout.two&&layout.dock&&layout.w<=layout.v);await p.setViewportSize({width:390,height:844})}
 await attempt(1);const hint=await p.locator('#hint-skip').isVisible(),revealed=(await p.locator('#feedback').innerText()).includes('정답표시 해설');
 if(baseline){assert(!hint&&revealed);const before=await hash();await attempt(0);assert.notEqual(await hash(),before);results.push({s,hint,revealed,mutable:true});await p.locator('#next').click();continue}
 assert(hint&&!revealed);assert(await p.locator('#next').isDisabled());assert(await p.locator('#answer-explanation').isDisabled());assert.equal(await p.locator('[data-choice-result="correct"]').count(),0);
 // Reload one unfinished multiple-choice hint and then finalize without success.
 if(s==='문해력'){await p.reload();await p.locator('#app button[onclick="start(\''+s+'\')"]').last().click();assert(await p.locator('#hint-skip').isVisible());await attempt(2)}else if(s==='수학')await p.locator('#hint-skip').click();else await attempt(0);
 assert(await p.locator('#next').isEnabled());assert(await p.locator('[data-study-submit]').isDisabled());assert(await p.locator('#choice-0').isDisabled());assert(await p.locator('#answer').evaluate(e=>e.readOnly));
 const before=await hash();await p.evaluate(()=>{selectStudyChoice(0);submit(current.answer);submit('오답');skipStudyHint();});assert.equal(await hash(),before);
 const ans=await p.evaluate(s=>state.records[today()].answers[s+':0'],s);assert.equal(ans.first,false);assert.equal(ans.attempts,2);assert.equal(ans.last,s==='영어');assert.equal(ans.due,'2026-12-28');
 results.push({s,hint,revealed,mutable:false,attempts:ans.attempts});
 await p.locator('#next').click();
 }
 if(!baseline){
  await p.getByRole('button',{name:'단원별 연습',exact:true}).click();
  await p.evaluate(()=>{const id='english-words',qs=[{id:'muse-book',q:'Book의 뜻은?',answer:'책',opts:['책','연필','가방'],ex:'Book은 책을 뜻해요.',unit:id}];if(!storePracticeSnapshot({id,sessionId:'muse93-book',qs,i:0,correct:0,answered:false,lastOk:null}))throw Error('fixture');startUnit(id)});
  await p.locator('#practice-choice-1').click();await p.locator('[data-study-submit]').click();assert(await p.locator('#hint-skip').isVisible());assert(!((await p.locator('#feedback').innerText()).includes('Book은 책')));await p.locator('#hint-skip').click();assert(await p.locator('#next').isEnabled());assert(await p.locator('[data-study-submit]').isDisabled());
  await p.locator('#study-pause').click();
  await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.locator('#pin-new').fill('024680');await p.locator('#pin-repeat').fill('024680');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();assert(await p.locator('.report-period131').first().isVisible());await p.getByText('생각 쓰기·가족 대화',{exact:true}).click();assert(await p.locator('.work-note-report').first().isVisible()||await p.getByText('아직 작성한 수학 풀이 생각이 없어요.',{exact:true}).isVisible());await p.locator('#exit-parent').click();
  await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('#child-game').click();const grid=await p.locator('.preschool-playgrid83').evaluate(el=>({cols:getComputedStyle(el).gridTemplateColumns.split(' ').length,piano:el.querySelector('.piano-card85').getBoundingClientRect().top,top:el.getBoundingClientRect().top}));assert.equal(grid.cols,2);assert(Math.abs(grid.piano-grid.top)<3);await p.locator('#child-home').click();await p.getByRole('button',{name:'그림 놀이 시작',exact:true}).click();
  const voice=p.getByRole('button',{name:'문제 듣기',exact:true}),prompt=await p.evaluate(()=>preschoolCurrent().q);
  await voice.click();assert.match(await voice.innerText(),/읽는 중 · 멈추기/);assert.equal(await voice.getAttribute('aria-pressed'),'true');await voice.click();assert.equal(await voice.getAttribute('aria-pressed'),'false');await voice.click();assert.deepEqual(await p.evaluate(()=>tts93.plays.slice(-2).map(x=>x.text)),[prompt,prompt]);await p.evaluate(()=>tts93.plays.at(-1).onend());assert.equal(await voice.getAttribute('aria-pressed'),'false');
 }
 assert.deepEqual(errors,[]);console.log('MUSE93 '+JSON.stringify({baseline,results,syntheticTTS:!baseline,practiceHint:!baseline}));await c.close()
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
