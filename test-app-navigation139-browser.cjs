const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost');if(u.pathname==='/before'){res.writeHead(200,{'Content-Type':'text/html'});return res.end('<!doctype html><title>Before</title><h1>Before app</h1><a href="/">Open app</a>')};const f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});try{
 const c=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,timezoneId:'Asia/Seoul',serviceWorkers:'block'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{window.close=()=>{};const cfg={entryYear:2025,weekday:25,weekend:20,difficulty:'auto'},day='2026-12-30',d={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))};if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:cfg,stars:0,diagnostic:d}));if(!localStorage.getItem('learning-v1-secondary'))localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...cfg,entryYear:2028},stars:0}));});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-30T12:00:00+09:00'));await p.goto(url+'before');await p.getByRole('link',{name:'Open app'}).click();await p.locator('#child-home[aria-current=page]').waitFor();
 const guardedLength=await p.evaluate(()=>history.length);assert(await p.evaluate(()=>appBackHadPrior139));
 const sibling=await p.evaluate(()=>localStorage.getItem('learning-v1-secondary'));
 await p.evaluate(()=>{window.__nav139PopCount=0;window.addEventListener('popstate',()=>window.__nav139PopCount++)});
 const back=async()=>{const n=await p.evaluate(()=>window.__nav139PopCount);await p.evaluate(()=>history.back());await p.waitForFunction(n=>window.__nav139PopCount>n&&history.state?.['kids-learning-guard139']==='guard',n);assert.equal(p.url(),url)};
 await p.locator('#child-unit').click();assert.equal(await p.evaluate(()=>history.length),guardedLength,'first pointerdown must not grow history');await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>history.length),guardedLength,'first keydown must not grow history');await p.getByRole('button',{name:'🔎 뜻 찾기'}).click();await p.locator('.word-guide110').waitFor();await back();await p.locator('.unit-overview129').waitFor();await back();await p.locator('#child-home[aria-current=page]').waitFor();
 await back();await p.locator('#app-nav-notice139').waitFor({state:'visible'});assert.match(await p.locator('#app-nav-notice139').innerText(),/종료/);
 await p.locator('#child-game').click();await p.getByRole('button',{name:'피아노 치기',exact:true}).click();await p.locator('#piano-view96').waitFor();await back();await p.locator('.shared-playground128').waitFor();await p.locator('#app-home139').click();await p.locator('#child-home[aria-current=page]').waitFor();
 await p.locator('#open-parent').click();await p.locator('#pin-status').waitFor();await back();await p.locator('#child-home[aria-current=page]').waitFor();assert.equal(await p.evaluate(()=>parentMode),false);
 // One actual draft from a math short-answer daily session; no submission.
 const draftSubject=await p.evaluate(()=>{for(const s of ['수학','문해력','영어']){start(s);if(document.getElementById('answer')&&!current.opts)return s}return null});assert(draftSubject);await p.locator('#answer').waitFor();await p.locator('#answer').fill('123');await back();await p.locator('#child-home[aria-current=page]').waitFor();await p.evaluate(s=>start(s),draftSubject);assert.equal(await p.locator('#answer').inputValue(),'123');assert.equal(await p.locator('#study-home139').isVisible(),false);await p.locator('#study-pause').click();await p.locator('#child-home[aria-current=page]').waitFor();assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1-secondary')),sibling);
 p.once('dialog',d=>d.dismiss());await p.locator('#app-exit139').click();assert.equal(await p.evaluate(()=>appBackLeaving139),false);
 p.once('dialog',d=>d.accept());await p.locator('#app-exit139').click();
 // This context deliberately models script-close refusal. A known prior page must actually reopen.
 await p.waitForURL(url+'before',{timeout:10000});assert.equal(p.url(),url+'before');
 assert.deepEqual(errors,[]);console.log('NAV139 Chrome: mobile history, nested menu, repeated home, piano, PIN gate, answer draft, sibling exact, explicit exit');
 await c.close();
 // Model a standalone first launch without a predecessor, with window.close refused.
 const standalone=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,timezoneId:'Asia/Seoul',serviceWorkers:'block'});
 await standalone.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await standalone.addInitScript(()=>{window.close=()=>{};history.replaceState({...history.state,kidsBackPrior139:false},'')});
 const q=await standalone.newPage();await q.goto(url);
 await q.locator('#app-exit139').waitFor({state:'visible'});assert.equal(await q.evaluate(()=>appBackHadPrior139),false);
 q.once('dialog',d=>d.accept());await q.locator('#app-exit139').click();
 await q.waitForFunction(()=>history.state?.['kids-learning-guard139']==='base'&&document.querySelector('.app-exit-screen139'));
 assert.equal(q.url(),url);
 await q.getByRole('button',{name:'다시 탐험하기',exact:true}).click();
 await q.locator('#child-home[aria-current=page]').waitFor();
 assert.equal(await q.evaluate(()=>history.state?.['kids-learning-guard139']),'guard');
 assert.equal(await q.evaluate(()=>appBackLeaving139),false);
 console.log('NAV139 Chrome: standalone no-predecessor fallback and re-entry passed');
 await standalone.close()
}finally{await browser.close();await new Promise(r=>server.close(r))}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
