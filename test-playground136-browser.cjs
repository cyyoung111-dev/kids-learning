const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
const root=__dirname,mime={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})}),out=[];
try{for(const [width,height] of [[360,640],[800,1024]]){
 const c=await browser.newContext({viewport:{width,height},locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block',reducedMotion:'reduce'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const config={entryYear:2025,weekday:15,weekend:15,friday:15,sunday:15,difficulty:'auto'};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-29T09:00:00+09:00'));await p.goto(url);await p.waitForFunction(()=>typeof sharedPlayground128==='function');
 const primaryBefore=await p.evaluate(()=>localStorage.getItem(profileKey('primary'))),secondaryBefore=await p.evaluate(()=>localStorage.getItem(profileKey('secondary')));
 const show=async()=>{
  await p.locator('#child-game').click();assert.equal(await p.locator('#playground-challenge-guide136').count(),1);assert.equal(await p.locator('.pre-challenge-locked132').count(),6);
  assert.equal(await p.getByText('기본 놀이에서 실력을 확인하면 도전 놀이가 열려요.',{exact:true}).count(),1);assert.equal(await p.locator('#playground-assessment136').count(),1);
  const box=await p.locator('#playground-assessment136').boundingBox();assert(box&&box.height>=44);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  if(await p.locator('.preschool-playgrid83 .piano-card85 button').count()){const piano=await p.locator('.preschool-playgrid83 .piano-card85 button').boundingBox();assert(piano&&piano.y+piano.height<=height,JSON.stringify({width,height,piano}));}
 };
 await show();assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('primary'))),primaryBefore);assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('secondary'))),secondaryBefore);
 await p.locator('#playground-assessment136').click();await p.locator('[data-study-kind="diagnostic"]').waitFor();assert.match(await p.locator('h2').last().innerText(),/1 \/ 30/);
 await p.getByRole('button',{name:'모르겠어요 · 다음'}).click();await p.getByRole('button',{name:'잠시 쉬기'}).click();await show();
 assert.equal(await p.locator('#playground-assessment136').innerText(),'수준 확인 이어하기');await p.locator('#playground-assessment136').click();assert.match(await p.locator('h2').last().innerText(),/2 \/ 30/);
 await p.getByRole('button',{name:'잠시 쉬기'}).click();const primary=await p.evaluate(()=>localStorage.getItem(profileKey('primary')));
 await p.locator('.profile-card[data-profile="secondary"]').click();await p.waitForFunction(()=>typeof activeProfile!=='undefined'&&activeProfile==='secondary');
 await show();assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('primary'))),primary);
 await p.locator('#playground-assessment136').click();await p.getByRole('button',{name:/숫자 · 기초 4문항/}).click();await p.locator('[data-study-kind="preschool-placement"]').waitFor();assert.match(await p.locator('h2').last().innerText(),/1 \/ 4/);
 await p.getByRole('button',{name:'모르겠어요 · 건너뛰기'}).click();await p.getByRole('button',{name:'쉬기',exact:true}).click();await show();
 assert.equal(await p.locator('#playground-assessment136').innerText(),'수준 확인 이어하기');await p.locator('#playground-assessment136').click();assert.match(await p.locator('h2').last().innerText(),/2 \/ 4/);
 assert.equal(await p.evaluate(()=>state.stars),0);assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('primary'))),primary);
 assert.deepEqual(errors,[]);out.push({width,height,first:'1→2/30',second:'1→2/4',sharedGuide:1,lockedBadges:6,wideOverflow:0});await c.close();
}}finally{await browser.close();await new Promise(r=>server.close(r))}console.log('PLAYGROUND136_BROWSER '+JSON.stringify(out))})().catch(e=>{console.error(e);server.close();process.exitCode=1});
