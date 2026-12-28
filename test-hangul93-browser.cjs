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
 await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});const primary=await p.evaluate(()=>localStorage.getItem('learning-v1'));
 // Resume an existing v2 diagnostic; v3 is exercised in test-adaptive120-browser.cjs.
 await p.evaluate(()=>{if(!writeDraft(activeProfile,placementKey85,{progress:JSON.stringify({version:2,answers:[]})}))throw Error('v2 draft fixture');preschoolHome()});await p.getByRole('button',{name:'수준 확인 이어하기',exact:true}).click();
 assert.equal(await p.evaluate(()=>placementRun85.version),2);
 await p.evaluate(()=>{window.h93Sounds=[];speak=(text,lang='ko-KR')=>{window.h93Sounds.push([text,lang]);return true}});
 for(let i=0;i<27;i++){
  if(i===19){await p.reload();await p.getByRole('button',{name:'수준 확인 이어하기',exact:true}).click();assert.equal(await p.evaluate(()=>placementRun85.answers.length),19);assert.equal(await p.evaluate(()=>placementRun85.version),2);await p.evaluate(()=>{window.h93Sounds=[];speak=(text,lang='ko-KR')=>{window.h93Sounds.push([text,lang]);return true}})}
  const q=await p.evaluate(()=>placementBank93(placementRun85.version)[placementRun85.answers.length]);
  if(q.audio){assert(await p.locator('[data-placement-choice="0"]').isDisabled());await p.locator('#pre85-audio').click();assert.deepEqual(await p.evaluate(()=>window.h93Sounds.at(-1)),[q.audio,q.audioLang93||'en-US']);assert(await p.locator('[data-placement-choice="0"]').isEnabled())}
  // Korean basic mastered but composition/final not mastered: independent tier 0.
  const k=i>=21?(q.answer+1)%3:q.answer;await p.locator('[data-placement-choice="'+k+'"]').click()
 }
 const result=await p.evaluate(()=>({p:state.preschoolPlacement85,s:placementScore85(state.preschoolPlacement85),stars:state.stars,valid:validProfile(state,'secondary')}));
 assert(result.valid);assert.equal(result.p.version,2);assert.equal(result.p.answers.length,27);assert.equal(result.s.number.level,2);assert.equal(result.s.english.level,2);assert.equal(result.s.korean.level,0);assert.equal(result.stars,0);
 await p.getByRole('button',{name:'놀이 홈',exact:true}).click();await p.getByRole('button',{name:'맞춤 놀이 시작',exact:true}).click();
 await p.locator('#pre-next').isDisabled();await p.getByRole('button',{name:'건너뛰기',exact:true}).click();
 const old=await p.evaluate(()=>preschoolCurrent());assert.equal(old.category,'korean');assert.equal(old.tier,0);assert.equal(old.audioLang93,'ko-KR');
 await p.evaluate(()=>{window.h93Sounds=[];speak=(text,lang='ko-KR')=>{window.h93Sounds.push([text,lang]);return true}});
 // Audio target absent from question/picture. Click play, then wrong and correct.
 const shown=await p.locator('#pre-q').innerText();assert.equal(shown,'한글 소리를 듣고 같은 글자를 골라요.');
 assert.equal(await p.locator('#pre-picture').innerText(),'👂 🔤');
 await p.getByRole('button',{name:/한글 소리 듣기/}).click();assert.deepEqual(await p.evaluate(()=>window.h93Sounds.at(-1)),[old.audio,'ko-KR']);
 await p.locator('#pre-choice-'+((old.answer+1)%3)).click();assert.equal(await p.evaluate(()=>preschoolSession.first86[preschoolCurrent().id]),false);
 assert(await p.locator('#pre-next').isDisabled());await p.reload();await p.getByRole('button',{name:'맞춤 놀이 이어하기',exact:true}).click();assert.equal(await p.evaluate(()=>preschoolCurrent().id),old.id);assert.equal(await p.evaluate(()=>preschoolSession.first86[preschoolCurrent().id]),false);
 await p.locator('#pre-choice-'+old.answer).click();assert(await p.locator('#pre-next').isEnabled());await p.locator('#pre-next').click();
 for(let i=2;i<5;i++)await p.getByRole('button',{name:'건너뛰기',exact:true}).click();
 assert.equal(await p.evaluate(()=>state.preschoolAdaptive86.evidence.find(e=>e.category==='korean').ok),false);
 await p.clock.setFixedTime(new Date('2026-12-28T12:00:00+09:00'));await p.reload();
 await p.getByRole('button',{name:'맞춤 놀이 시작',exact:true}).click();await p.getByRole('button',{name:'건너뛰기',exact:true}).click();
 const next=await p.evaluate(()=>preschoolCurrent());assert.notEqual(next.id,old.id);assert.equal(next.skill89,old.skill89);assert.equal(next.tier,old.tier);assert.match(await p.locator('.rotation-review-label').innerText(),/유사 연습/);
 // Reading substitution is accessible, but not independent listening.
 await p.getByRole('button',{name:'소리가 안 들려요',exact:true}).click();assert.match(await p.locator('#pre-cue').innerText(),/한글 글자/);
 await p.locator('#pre-choice-'+next.answer).click();assert.equal(await p.evaluate(()=>preschoolSession.first86[preschoolCurrent().id]),null);
 assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1')),primary);assert.deepEqual(errors,[]);
 console.log('v93 Actual Chrome: new 27-item placement, Korean sound/compose/final, 19/27 reload, zero placement stars, independent Korean recommendation, wrong and correct saved, fresh similar next day, alternative excluded, sibling untouched. Physical TTS unverified.');await c.close();
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
