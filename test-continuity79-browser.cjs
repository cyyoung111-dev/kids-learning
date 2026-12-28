// Actual Chromium; synthetic profiles and virtual dates only.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try{
 const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const day='2026-12-27',q=(id,a,p)=>({id,schema:1,grade:2,term:2,level:1,unit:'reading-facts',q:p,answer:a,ex:'근거 확인'}),records={[day]:{version:25,grade:2,level:1,levels:{문해력:1,수학:1,영어:1},targets:[2,0,0],answers:{},questions:{'문해력:0':q('r0','특별한 숨은 정답','문제를 읽고 답해요.'),'문해력:1':q('r1','둘째 정답','두 번째 질문')}}};localStorage.setItem('learning-v1',JSON.stringify({records,config:{weekday:4,weekend:4,entryYear:2025,difficulty:'1',levels:{문해력:'1',영어:'1'}},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}}))});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.dismiss());await p.clock.setFixedTime(new Date('2026-12-27T23:58:00+09:00'));await p.goto(url);
 await p.locator("#app button[onclick=\"start('문해력')\"]").last().click();
 // A silent storage write, unlike a thrown QuotaExceededError, formerly
 // looked successful. Same-screen retry and one correct history are tested.
 const initial=await p.evaluate(()=>JSON.stringify({records:state.records,history:state.history,stars:state.stars}));
 await p.locator('#answer').fill('잘못된 답');
 await p.evaluate(()=>{window.origSet79=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k===profileKey(activeProfile))return;return window.origSet79.call(this,k,v)}});
 await p.locator('[data-study-submit]').click();assert.match(await p.locator('#feedback').innerText(),/저장 실패/);
 assert.equal(await p.evaluate(()=>JSON.stringify({records:state.records,history:state.history,stars:state.stars})),initial);
 await p.evaluate(()=>{Storage.prototype.setItem=window.origSet79});await p.locator('[data-study-submit]').click();assert.match(await p.locator('#feedback').innerText(),/다시 생각/);assert.equal(await p.evaluate(()=>state.history.length),1);
 // Reject an unconfirmed draft and retain the currently typed answer rather
 // than silently navigating to another menu.
 await p.evaluate(()=>{window.origSet79=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith('learning-draft-v1:'))return;return window.origSet79.call(this,k,v)}});
 await p.locator('#answer').fill('미제출 두번째 <b>답</b>');await p.getByRole('button',{name:'오늘의 학습',exact:true}).click();assert.equal(await p.locator('#answer').inputValue(),'미제출 두번째 <b>답</b>');assert(await p.locator('#draft-warning').isVisible());
 // Midnight crossing: no late submission, same draft retained, no answer
 // disclosure from the past-date read-only screen.
 await p.clock.setFixedTime(new Date('2026-12-28T00:01:00+09:00'));const old=await p.evaluate(()=>JSON.stringify({records:state.records,history:state.history,stars:state.stars}));
 await p.locator('[data-study-submit]').click();assert.match(await p.locator('#feedback').innerText(),/저장하지 못했어요/);assert(await p.locator('#day-rollover').isVisible());await p.locator('#day-rollover').click();assert.equal(await p.locator('#answer').inputValue(),'미제출 두번째 <b>답</b>');
 await p.evaluate(()=>{Storage.prototype.setItem=window.origSet79});await p.locator('[data-study-submit]').click();assert.match(await p.locator('#feedback').innerText(),/날짜가 바뀌었어요/);
 assert.equal(await p.evaluate(()=>JSON.stringify({records:state.records,history:state.history,stars:state.stars})),old);
 assert.equal(await p.evaluate(()=>readDraft(activeProfile,'daily:2026-12-27:문해력:0').answer),'미제출 두번째 <b>답</b>');
 await p.locator('#day-rollover').click();assert.equal(await p.evaluate(()=>date),'2026-12-28');assert.equal(await p.evaluate(()=>state.history.length),1);
 await p.locator('.calendar-open88').click();await p.locator('[data-date88="2026-12-27"]').click();await p.getByText('문해력 1번 · 최초 오답',{exact:true}).click();await p.getByText('문해력 1번 · 미제출 임시 입력',{exact:true}).click();
 const content=await p.locator('#app').innerText();assert.match(content,/힌트 단계/);assert.match(content,/미제출 두번째 <b>답<\/b>/);assert(!content.includes('특별한 숨은 정답'));assert.equal(await p.locator('#app details b').count(),0);assert.equal(await p.locator('#app button[onclick^="start("]').count(),0);
 assert.equal(await p.evaluate(()=>JSON.stringify(state.records['2026-12-27'])),JSON.stringify(JSON.parse(old).records['2026-12-27']));
 assert.equal(await p.evaluate(()=>state.stars),0);assert.deepEqual(errors,[]);
 console.log('v79 actual Chrome: silent profile write rejected, retry one history; unconfirmed draft blocks navigation; midnight submit no mutation; draft retry and read-only past view, hidden answer, escaped text, no reward.');await c.close()
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
