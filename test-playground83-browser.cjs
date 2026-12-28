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
 const academic=await p.evaluate(()=>JSON.stringify({records:state.records,history:state.history,diagnostic:state.diagnostic}));
 const fit=async()=>{const x=await p.evaluate(()=>({width:innerWidth,doc:document.documentElement.scrollWidth}));assert(x.doc<=x.width+1,JSON.stringify(x))};
 await p.locator('#child-game').click();assert.equal(await p.locator('.playground-map-grid .playground-scene').count(),7);assert.equal(await p.getByRole('button',{name:'낱말 퍼즐 시작',exact:true}).count(),1);assert.equal(await p.getByRole('button',{name:'영어 낱말 퍼즐 시작',exact:true}).count(),1);assert.equal(await p.locator('.playground-feature .playground-scene').count(),1);assert.match(await p.locator('.playground-feature').innerText(),/꽃밭 산책/);
 for(const [width,height] of [[320,640],[390,844],[800,1180],[1280,800]]){await p.setViewportSize({width,height});await fit()}
 await p.setViewportSize({width:390,height:844});await p.locator('#playground-feature-start').click();assert.match(await p.locator('#mini-game-board h2').innerText(),/꽃밭 산책/);
 const beforeTap=await p.evaluate(()=>JSON.stringify(state.miniGameSessions));await p.evaluate(()=>mazeTap83(15));assert.equal(await p.evaluate(()=>JSON.stringify(state.miniGameSessions)),beforeTap);
 await p.locator('[data-maze-target="1"]').click();assert.deepEqual(await p.evaluate(()=>state.miniGameSessions.maze['m1-1'].path),[0,1]);
 // The hub resume recommendation is now the exact saved mission; no reset.
 await p.locator('#child-game').click();assert.match(await p.locator('.playground-feature').innerText(),/이어서 탐험/);await p.locator('#playground-feature-start').click();assert.deepEqual(await p.evaluate(()=>state.miniGameSessions.maze['m1-1'].path),[0,1]);
 await p.keyboard.press('ArrowRight');assert.deepEqual(await p.evaluate(()=>state.miniGameSessions.maze['m1-1'].path),[0,1,2]);await p.locator('[data-maze-target="3"]').press('Enter');assert.deepEqual(await p.evaluate(()=>state.miniGameSessions.maze['m1-1'].path),[0,1,2,3]);
 for(const dir of ['↓ 아래','↓ 아래','↓ 아래'])await p.getByRole('button',{name:dir,exact:true}).click();assert.equal(await p.evaluate(()=>state.stars),1);assert(await p.locator('.mini-finish83').isVisible());assert.match(await p.locator('.mini-stage-track').innerText(),/✓ 보물 상자/);assert.equal(await p.locator('[data-maze-target]').count(),0);
 await p.emulateMedia({reducedMotion:'reduce'});assert.equal(await p.locator('.mini-finish83 span').evaluate(el=>getComputedStyle(el).animationName),'none');await p.emulateMedia({reducedMotion:'no-preference'});
 await p.getByRole('button',{name:'다시 도전',exact:true}).click();for(const dir of ['→ 오른쪽','→ 오른쪽','→ 오른쪽','↓ 아래','↓ 아래','↓ 아래'])await p.getByRole('button',{name:dir,exact:true}).click();assert.equal(await p.evaluate(()=>state.stars),1);
 await p.locator('#child-game').click();await p.getByRole('button',{name:'영어 카드 짝맞추기 시작',exact:true}).click();await p.locator('.mission-grid article').filter({has:p.getByRole('heading',{name:'카드 꾸러미 1',exact:true})}).getByRole('button').click();
 await p.locator('[data-pair="e0"]').click();await p.locator('[data-pair="k0"]').click();assert.match(await p.locator('.mini-stage-track').getAttribute('aria-label'),/1\/4/);assert.equal(await p.locator('.mini-stage-track .stage-earned').count(),1);
 await p.locator('#child-game').click();await p.getByRole('button',{name:'지식 단서 탐정 시작',exact:true}).click();await p.locator('.mission-grid article').filter({has:p.getByRole('heading',{name:'건강한 손',exact:true})}).getByRole('button').click();
 await p.evaluate(()=>{window.read83=[];speak=(text)=>{window.read83.push(text);return true}});
 const ds=await p.evaluate(()=>{const c=miniCase('detective',miniScreen.mission),d=miniDetective(c);return {question:d.v.prompt,clues:d.lines.join(' ')}});
 await p.getByRole('button',{name:'🔊 질문 듣기',exact:true}).click();await p.getByRole('button',{name:'🔊 단서 듣기',exact:true}).click();assert.deepEqual(await p.evaluate(()=>window.read83),[ds.question,ds.clues]);await p.locator('[data-clue="0"]').click();assert.equal(await p.locator('.mini-stage-track .stage-earned').count(),1);
 for(const [width,height] of [[320,640],[390,844],[800,1180]]){await p.setViewportSize({width,height});await fit()}
 assert.equal(await p.evaluate(()=>JSON.stringify({records:state.records,history:state.history,diagnostic:state.diagnostic})),academic);const primary=await p.evaluate(()=>JSON.stringify(state));await p.setViewportSize({width:390,height:844});
 await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor({state:'visible'});await p.locator('#child-game').click();
 assert.equal(await p.locator('.preschool-playgrid83 .playground-scene').count(),6);
 await p.getByRole('button',{name:'숫자 그림 놀이 시작',exact:true}).click();const session=await p.evaluate(()=>JSON.stringify(preschoolSession));await p.getByRole('button',{name:'쉬기',exact:true}).click();await p.getByRole('button',{name:'숫자 그림 놀이 이어하기',exact:true}).click();assert.equal(await p.evaluate(()=>JSON.stringify(preschoolSession)),session);assert.equal(await p.evaluate(()=>state.stars),0);
 await p.locator('.profile-card[data-profile="primary"]').click();await p.locator('.profile-card[data-profile="primary"][aria-pressed="true"]').waitFor({state:'visible'});assert.equal(await p.evaluate(()=>JSON.stringify(state)),primary);
 assert.deepEqual(errors,[]);console.log('v83 Actual Chrome: 6 unique station scenes (existing 5 + word puzzle) + recommendation resume, maze tap/keyboard/invalid move and single reward, pair/detective stages and speech control, 4 layouts, preschool 6 scene cards and exact resume, unchanged academic/sibling.');await c.close()
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
