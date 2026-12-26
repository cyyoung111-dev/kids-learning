// Actual isolated Chromium checks. No microphone recordings or real child data.
const assert=require('node:assert/strict');
const http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webmanifest':'application/manifest+json'};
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
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 let passed=0;
 try{
  for(const width of [1280,800,390]){
   const c=await browser.newContext({viewport:{width,height:900}});
   await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
   await c.addInitScript(()=>{for(const k of ['SpeechRecognition','webkitSpeechRecognition'])Object.defineProperty(window,k,{value:undefined,configurable:true});});
   const p=await c.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
   await p.goto(url);await p.getByRole('heading',{name:'우리들의 배움탐험'}).waitFor();
   assert(await p.getByRole('heading',{name:'학습 달력'}).isVisible());passed++;
   // Select the first actual daily math question and answer through the UI.
   await p.getByRole('button',{name:'학습 시작 / 이어 풀기'}).nth(1).click();
   const answer=await p.evaluate(()=>current.answer);
   const countBeforeVoice=await p.evaluate(()=>state.history?.length||0);await p.getByRole('button',{name:'말로 답하기'}).click();assert.match(await p.locator('#feedback').innerText(),/지원하지 않습니다/);assert.equal(await p.evaluate(()=>state.history?.length||0),countBeforeVoice);passed++;
   await p.locator('#answer').fill(answer);await p.getByRole('button',{name:'확인',exact:true}).click();
   assert.match(await p.locator('#feedback').innerText(),/정답!/);
   const before=await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')));
   assert(before.history.some(e=>e.subject==='수학'&&e.ok));passed++;
   await p.reload();await p.getByRole('heading',{name:'학습 달력'}).waitFor();
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history.length),before.history.length);passed++;
   await p.getByRole('button',{name:'부모 설정'}).click();await p.getByRole('button',{name:'다른 자녀로 전환'}).click();
   await p.waitForFunction(()=>localStorage.getItem('learning-active-profile')==='secondary'&&document.querySelector('#grade').textContent.includes('둘째'));
   const primary=await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')));
   assert.deepEqual(primary.history,before.history);passed++;
   await p.getByRole('button',{name:'부모 설정'}).click();await p.getByRole('button',{name:'다른 자녀로 전환'}).click();
   await p.waitForFunction(()=>document.querySelector('#grade').textContent.includes('첫째'));
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history.length),before.history.length);passed++;
   // Parent read-only report and non-persistent voice failure path.
   await p.getByRole('button',{name:'학습 리포트'}).click();
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history.length),before.history.length);passed++;
   await p.getByRole('button',{name:'마트 게임'}).click();
   await p.locator('#apple').fill('1');await p.locator('#milk').fill('1');await p.locator('#change').fill('2000');
   await p.locator('button[onclick="shopCheck()"]').click();assert.match(await p.locator('#shopresult').innerText(),/정답/);passed++;
   // Real service-worker control and offline reload, including record retention.
   await p.evaluate(async()=>{await navigator.serviceWorker.ready});
   if(!await p.evaluate(()=>!!navigator.serviceWorker.controller)){await p.reload();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);}
   await c.setOffline(true);await p.reload();await p.getByRole('heading',{name:'우리들의 배움탐험'}).waitFor();
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).history.length),before.history.length);passed++;
   await c.setOffline(false);
   assert.deepEqual(errors,[]);passed++;
   await c.close();
  }
 }finally{await browser.close();await new Promise(r=>server.close(r));}
 console.log(`Actual Chromium fixture: ${passed}/30 checks, 1280/800/390px. Microphone recognition, installed standalone app and physical tablet are not claimed.`);
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
