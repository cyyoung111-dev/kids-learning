// Isolated browser + local static server; no family login or real record access.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try {
 const context=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});
 await context.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await context.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20,entryYear:2025,difficulty:'auto'},stars:0}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{entryYear:2028,weekday:25,weekend:20},stars:0}))});
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.clock.setFixedTime(new Date('2027-04-09T12:00:00+09:00'));await p.goto(url);
 const sibling=await p.evaluate(()=>localStorage.getItem('learning-v1-secondary'));
 await p.evaluate(()=>{if(!writeDraft(activeProfile,'diagnostic-progress',{progress:JSON.stringify({grade:diagnosticGrade(grade(today())),bankVersion:4,results:[],index:0})}))throw Error('legacy v4 fixture');diagnosticOffer()});await p.getByRole('button',{name:'기초 진단 이어하기',exact:true}).click();
 assert.equal(await p.evaluate(()=>diagnosticSession.version),4);assert.equal(await p.evaluate(()=>diagnosticSession.qs.length),22);
 for(let i=0;i<22;i++){
  const q=await p.evaluate(()=>current);
  if(i===8){const before=await p.evaluate(()=>({q:current.q,count:diagnosticSession.results.length}));await p.locator('#answer').fill('1/4');await p.reload();await p.getByRole('button',{name:'기초 진단 이어하기',exact:true}).click();assert.equal(await p.evaluate(()=>current.q),before.q);assert.equal(await p.locator('#answer').inputValue(),'1/4');assert.equal(await p.evaluate(()=>diagnosticSession.results.length),before.count)}
  const correct=q.subject==='수학'&&q.diagnosticLevel93===0;
  if(correct){if(q.opts){await p.locator('.answer-choices button').filter({hasText:q.answer}).first().click()}else await p.locator('#answer').fill(q.answer);await p.getByRole('button',{name:'답 확인하고 다음',exact:true}).click()}else await p.getByRole('button',{name:'모르겠어요 · 다음',exact:true}).click();
 }
 await p.getByRole('heading',{name:'기초 진단 완료!'}).waitFor();const d=await p.evaluate(()=>state.diagnostic);
 assert.equal(d.scores.수학.total,12);assert.equal(d.scores.수학.correct,4);assert.equal(d.scores.수학.level,0);assert.equal(Object.keys(d.mathSkills).length,4);assert.equal(await p.evaluate(()=>state.history?.length||0),0);assert.equal(await p.evaluate(()=>state.stars),0);
 await p.getByRole('button',{name:'학습 시작',exact:true}).click();
 assert.equal(await p.evaluate(()=>plan().version),28);assert.equal(await p.evaluate(()=>plan().levels.문해력),0);assert.equal(await p.evaluate(()=>Object.values(plan().questions).some(q=>['stock','bond','property','risk','purchasing-power','unit-price','savings-interest'].includes(q.contentId))),false);
 const saved=await p.evaluate(()=>JSON.stringify(state.records));await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.locator('#pin-new').fill('024680');await p.locator('#pin-repeat').fill('024680');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();
 await p.getByText('진단·다음 학습 추천',{exact:true}).click();assert.match(await p.locator('#app').innerText(),/수학 영역별 시작 점검/);for(const domain of ['수와 연산','분수·수 감각','도형','자료 해석'])assert.match(await p.locator('#app').innerText(),new RegExp(domain+' · 1/3'));
 assert.equal(await p.evaluate(()=>JSON.stringify(state.records)),saved);assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1-secondary')),sibling);assert.deepEqual(errors,[]);
 await context.close();
 // A v3 pending question remains on exact v3 index after upgrade to v4.
 const legacy=await browser.newContext({timezoneId:'Asia/Seoul'});await legacy.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await legacy.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{entryYear:2025,weekday:25,weekend:20},stars:0}));localStorage.setItem('learning-draft-v1:primary:'+encodeURIComponent('diagnostic-progress'),JSON.stringify({progress:JSON.stringify({grade:3,bankVersion:3,index:5,results:[true,false,true,false,true],textModes:[]})}));localStorage.setItem('learning-draft-v1:primary:'+encodeURIComponent('diagnostic-answer:v3:3:5'),JSON.stringify({answer:'이전 진단 임시 답'}))});
 const q=await legacy.newPage();await q.clock.setFixedTime(new Date('2027-04-09T12:00:00+09:00'));await q.goto(url);await q.getByRole('button',{name:'기초 진단 이어하기',exact:true}).click();assert.equal(await q.evaluate(()=>diagnosticSession.qs.length),15);assert.equal(await q.evaluate(()=>diagnosticSession.version),3);assert.equal(await q.evaluate(()=>diagnosticSession.results.length),5);assert.equal(await q.evaluate(()=>current.q),await q.evaluate(()=>diagnosticBank(3,3)[5].q));assert.equal(await q.locator('#answer').inputValue(),'이전 진단 임시 답');await legacy.close();
 console.log('v93 Chrome: actual 22-question grade3 placement, 8th draft reload, four area reports 1/3, easy-only math level0, new plan scoped, sibling + fixed records unchanged, v3 exact question/draft resume.')
 }finally{await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
