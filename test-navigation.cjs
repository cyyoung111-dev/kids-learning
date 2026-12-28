// Before/after actual-browser usability probe. Separate synthetic contexts only.
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(process.argv[2]||__dirname),before=process.argv.includes('--baseline');
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),p=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!p.startsWith(root+path.sep)||!fs.statSync(p).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(p))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 const settle=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const rect=loc=>loc.evaluate(e=>{const r=e.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),viewport:innerHeight,visible:r.top>=0&&r.bottom<=innerHeight}});
 try{
  for(const [width,height] of [[360,640],[390,740],[800,1180],[1280,800]]){
   const c=await b.newContext({viewport:{width,height},locale:'ko-KR',timezoneId:'Asia/Seoul'}),errors=[];
   await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
   await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const scores=Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]));localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:12,weekend:12,entryYear:2025,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day:'2026-12-27',scores}}))});
   const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);await settle(p);
   const quick=before?p.getByRole('button',{name:'남은 학습 이어가기',exact:true}):p.getByRole('button',{name:'오늘 학습 바로 시작',exact:false});
   const primary=await rect(quick);const first=await p.locator('#app>section').first().locator('h2').innerText();
   console.log('NAV_'+(before?'BEFORE':'AFTER')+' first-'+width+' '+JSON.stringify({primary,first}));
   if(!before)assert(primary.visible,'primary quick action offscreen '+width);
   if(!before)assert.match(first,/오늘의 학습 지도/);
   await quick.click();await settle(p);await p.locator('#answer').fill('임시 입력 보존');await p.getByRole('button',{name:'학습 나가기',exact:true}).click();await settle(p);
   const destination=await rect(before?p.locator('.daily-overview h2'):p.locator('#home-quick .home-hero-title125'));const resume=before?p.getByRole('button',{name:'남은 학습 이어가기',exact:true}):p.locator('#home-start125');const action=await rect(resume);
   console.log('NAV_'+(before?'BEFORE':'AFTER')+' pause-'+width+' '+JSON.stringify({destination,action}));
   if(!before){assert(destination.visible&&action.visible);assert.equal(await p.locator('#child-home').getAttribute('aria-current'),'page')}
   if(width!==360){await c.close();continue}
   await resume.click();assert.equal(await p.locator('#answer').inputValue(),'임시 입력 보존');if(!before)assert(await p.locator('#home-quick').isHidden());await p.getByRole('button',{name:'학습 나가기',exact:true}).click();
   for(const [button,heading] of [['#child-unit','단원별 연습'],['#child-review','오답·간격 복습'],['#child-game','탐험 놀이터'],['#child-allowance','나의 용돈기입장']]){
    await p.locator(button).click();await settle(p);const h=p.locator('#app>section').first().locator('h2');const position=await rect(h);console.log('NAV_'+(before?'BEFORE':'AFTER')+' menu '+button+' '+JSON.stringify({heading:await h.innerText(),position}));
    if(!before){assert(position.visible);assert.equal(await p.locator(button).getAttribute('aria-current'),'page');assert(await p.locator('#home-quick').isHidden())}
   }
   await p.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();await settle(p);if(!before){assert.equal(await p.locator('#child-nav [aria-current=page]').count(),0);assert((await rect(p.locator('#app>section>h2'))).visible)}
   const primaryState=await p.evaluate(()=>JSON.stringify(state));await p.locator('.profile-card[data-profile="secondary"]').click();await p.waitForFunction(()=>document.querySelector('#grade').textContent.includes('둘째'));await settle(p);
   const play=p.getByRole('button',{name:'그림 놀이 시작',exact:true}),playPos=await rect(play);console.log('NAV_'+(before?'BEFORE':'AFTER')+' preschool '+JSON.stringify(playPos));if(!before)assert(playPos.visible);
   await play.click();await settle(p);if(!before){assert(await p.locator('.study-listen-group').isVisible());assert.equal(await p.locator('.pre-choices .choice-number').count(),await p.locator('.pre-choices button').count());assert(await p.locator('#home-quick').isHidden())}
   const correct=await p.evaluate(()=>preschoolCurrent().answer);await p.locator('#pre-choice-'+correct).click();if(!before){assert(await p.locator('#pre-choice-'+correct).isDisabled());assert.equal(await p.locator('#pre-choice-'+correct).getAttribute('aria-pressed'),'true')}
   await p.getByRole('button',{name:'쉬기',exact:true}).click();await p.getByRole('button',{name:'그림 놀이 이어하기',exact:true}).click();if(!before){assert(await p.locator('#pre-choice-'+correct).isDisabled());assert.equal(await p.locator('#pre-choice-'+correct).getAttribute('aria-pressed'),'true')}
   await p.getByRole('button',{name:'다음 놀이',exact:true}).click();await p.getByRole('button',{name:'쉬기',exact:true}).click();
   assert.equal(await p.evaluate(()=>Object.keys(state.records).length),0);assert(!await p.evaluate(()=>state.allowance));
   await p.locator('.profile-card[data-profile="primary"]').click();await p.waitForFunction(()=>document.querySelector('#grade').textContent.includes('첫째'));assert.equal(await p.evaluate(()=>JSON.stringify(state)),primaryState);
   await p.locator('#open-parent').click();await settle(p);if(!before)assert((await rect(p.locator('#app>section>h2'))).visible);
   await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();await settle(p);
   if(!before){assert(await p.locator('#home-quick').isHidden());assert.equal(await p.locator('#parent-report-nav').getAttribute('aria-current'),'page');assert((await rect(p.locator('#app>section>h2'))).visible)}
   await p.getByRole('button',{name:'부모 설정',exact:true}).click();await settle(p);if(!before){assert.equal(await p.locator('#parent-settings-nav').getAttribute('aria-current'),'page');assert((await rect(p.locator('#parent-settings-top h2'))).visible)}
   await p.getByRole('button',{name:'음성 설정',exact:true}).click();await settle(p);if(!before){assert.equal(await p.locator('#parent-voice-nav').getAttribute('aria-current'),'page');assert((await rect(p.locator('#app>section>h2'))).visible)}
   await p.locator('#exit-parent').click();await settle(p);if(!before)assert.equal(await p.locator('#child-home').getAttribute('aria-current'),'page');
   assert.deepEqual(errors,[]);await c.close();
  }
  console.log('NAV_'+(before?'BEFORE':'AFTER')+' completed synthetic two-child journeys, UI-only, no real data.');
 }finally{await b.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
