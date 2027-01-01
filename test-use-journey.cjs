// Exploratory browser journey with blank synthetic devices, no remote user data.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const f=path.resolve(root,'.'+(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 const reports=[],findings=[];
 const report=(name,data)=>{reports.push({name,...data});console.log('USE_JOURNEY '+name+' '+JSON.stringify(data))};
 const pos=async(p,locator)=>{await locator.waitFor({state:'visible'});return locator.evaluate(el=>{const r=el.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),height:Math.round(r.height),scrollY:Math.round(window.scrollY),viewport:innerHeight,fullyVisible:r.top>=0&&r.bottom<=innerHeight}})};
 const layout=async(p)=>p.evaluate(()=>({width:innerWidth,docWidth:document.documentElement.scrollWidth,viewport:innerHeight,docHeight:document.documentElement.scrollHeight}));
 const settle=async p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const open=async(width,height)=>{const c=await b.newContext({viewport:{width,height},locale:'ko-KR',timezoneId:'Asia/Seoul'});await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);await p.getByRole('button',{name:'기초 진단 시작',exact:true}).waitFor();return {c,p,errors}};
 const ask=p=>p.getByRole('button',{name:'기초 진단 시작',exact:true});
 try{
 for(const [w,h] of [[360,640],[390,740],[800,1180],[1280,800]]){
  const {c,p,errors}=await open(w,h);
  const primary=await pos(p,ask(p));report('fresh-'+w,{...await layout(p),diagnostic:primary,errors});
  assert.equal(await p.locator('.profile-card').count(),2);
  if(w===360||w===390)assert(primary.fullyVisible,'diagnostic CTA must be visible in first mobile viewport '+w);assert.equal((await layout(p)).docWidth,w);
  if(w!==390){await c.close();continue}
  await ask(p).click();await settle(p);assert(await p.locator('#q').isVisible());
  // The actual mobile screen reported by the owner: reading diagnosis.
  assert(await p.locator('.study-listen-group').isVisible());
  assert(await p.locator('.study-choice-group').isVisible());
  assert(await p.locator('.study-entry-group').isVisible());
  assert(await p.locator('.study-submit-group').isVisible());
  assert(await p.locator('.study-nav-group').isVisible());
  const numbered=await p.locator('.study-choice-group .choice-number').allTextContents();
  assert.deepEqual(numbered,numbered.map((_,i)=>String(i+1)));assert(numbered.length>=2);
  assert.equal(await p.locator('#diag-choice-0').getAttribute('aria-label'),await p.evaluate(()=>current.opts[0]));
  assert.match(await p.locator('#study-context').innerText(),/1\/30/);
  const listen=p.getByRole('button',{name:'문제 듣기',exact:true}),speak=p.getByRole('button',{name:'말로 답하기',exact:true});
  assert.equal(await listen.getAttribute('data-action-icon'),'🔊');assert.equal(await speak.getAttribute('data-action-icon'),'🎙️');
  assert.match(await listen.evaluate(b=>getComputedStyle(b,'::before').content),/🔊/);assert.match(await speak.evaluate(b=>getComputedStyle(b,'::before').content),/🎙/);

  assert.equal(await p.locator('.concept-check').count(),0); // diagnosis measures independently, no hints
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  console.log('v60 diagnostic mobile: numbered circles, five functional groups, progress, accessible labels, no hints or overflow.');

  const heading=await pos(p,p.locator('.study-screen h2'));report('diagnostic-1',{heading,question:await pos(p,p.locator('#q')),submit:await pos(p,p.locator('[data-study-submit]'))});
  await p.locator('[data-study-submit]').click();await settle(p);
  const blankDx=await p.locator('#feedback').innerText();report('diagnostic-blank',{feedback:blankDx,progress:await p.locator('.study-screen progress').getAttribute('value')});assert.match(blankDx,/답을 입력하거나/);assert.equal(await p.locator('.study-screen progress').getAttribute('value'),'0');
  // Real UI: 30 intentional skips. No answer or score is fabricated.
  for(let i=0;i<30;i++){await p.getByRole('button',{name:'모르겠어요 · 다음',exact:true}).click();await settle(p)}
  const done=p.getByRole('heading',{name:'기초 진단 완료!',exact:true});report('diagnostic-complete',{heading:await pos(p,done),start:await pos(p,p.getByRole('button',{name:'학습 시작',exact:true}))});
  await p.getByRole('button',{name:'학습 시작',exact:true}).click();await settle(p);
  await p.getByRole('button',{name:'학습 시작 / 이어 풀기',exact:true}).nth(1).click();await settle(p);
  await p.locator('[data-study-submit]').click();let blank=await p.locator('#feedback').innerText();report('daily-blank',{feedback:blank});assert.match(blank,/답을 입력하거나/);assert.equal(await p.evaluate(()=>state.history?.length||0),0);
  await p.locator('#answer').fill('999999');await p.locator('[data-study-submit]').click();assert.match(await p.locator('#feedback').innerText(),/다시 생각/);if(await p.locator('#hint-skip').isVisible()){assert(await p.locator('#next').isDisabled());await p.locator('#hint-skip').click()}
  await p.locator('#next').click();await settle(p);report('daily-next',{question:await pos(p,p.locator('#q'))});
  await p.locator('#study-pause').click();await settle(p);report('pause-to-home',{heading:await pos(p,p.getByRole('heading',{name:'오늘의 탐험',exact:true})),scrollY:await p.evaluate(()=>scrollY)});
  await p.locator('#child-review').click();assert.equal(await p.evaluate(()=>reviewRows(state,today()).due.length),0);const tomorrow=await p.evaluate(()=>new Date(today()+'T12:00:00').getTime()+86400000);await p.clock.setFixedTime(new Date(tomorrow));await p.locator('#child-review').click();await p.getByRole('button',{name:'오늘 복습 시작 (최대 10문항)'}).click();await settle(p);
  const correct=await p.evaluate(()=>current.answer);await p.locator('#answer').fill(correct);await p.locator('[data-study-submit]').click();assert.match(await p.locator('#feedback').innerText(),/정답/);await p.locator('#next').click();await settle(p);
  report('review-complete',{heading:await pos(p,p.getByRole('heading',{name:'🌟 복습 한 묶음 완료!'}))});
  await p.locator('#child-game').click();assert.equal(await p.getByRole('button',{name:'마트 게임',exact:true}).count(),0);await p.getByRole('button',{name:'길찾기 로봇 시작',exact:true}).click();await p.locator('.mission-grid button').first().click();report('readiness-maze',{ready:await p.locator('#mini-game-board').isVisible(),marketLocked:true});
  await p.locator('#child-allowance').click();await p.locator('#allowance-amount').fill('3000');await p.getByRole('button',{name:'기록 추가',exact:true}).click();report('allowance',{summary:await p.locator('#allowance-summary').innerText()});
  // From child to a genuinely new parent PIN, then discover sync.
  await p.locator('#open-parent').click();await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();await settle(p);
  await p.getByRole('button',{name:'부모 설정',exact:true}).click();await settle(p);
  const settingsHeading=await pos(p,p.getByRole('heading',{name:'부모 설정',exact:true}));assert(await p.locator('#kids-cloud-card').isHidden());
  const settingsData={heading:settingsHeading,syncHidden:true,layout:await layout(p)};report('parent-settings-from-report',settingsData);assert(settingsHeading.fullyVisible,'parent settings must open at its heading');
  const shortcut=p.getByRole('button',{name:'☁️ 가족 기기 연결 바로가기',exact:true});
  assert((await pos(p,shortcut)).fullyVisible,'parent sync shortcut must be visible');
  await shortcut.click();await settle(p);assert((await pos(p,p.getByRole('heading',{name:'가족 기기 연결',exact:true}))).fullyVisible);assert((await pos(p,p.locator('#kids-cloud-google-prepare148'))).fullyVisible,'Google login must be visible on mobile after choosing family settings');assert(await p.locator('#kids-cloud-email').isHidden());report('sync-shortcut',{heading:await pos(p,p.getByRole('heading',{name:'가족 기기 연결',exact:true}))});
  await p.locator('[data-settings-tab130=learning]').click();await settle(p);assert((await pos(p,p.getByRole('heading',{name:'부모 설정',exact:true}))).fullyVisible);
  await p.getByRole('button',{name:'📦 백업·복원 바로가기',exact:true}).click();await settle(p);assert((await pos(p,p.getByRole('heading',{name:'백업 및 복원',exact:true}))).fullyVisible);
  await p.locator('#family-backup-tools').getByRole('button',{name:'설정 바로가기로',exact:true}).click();await settle(p);assert((await pos(p,p.getByRole('heading',{name:'부모 설정',exact:true}))).fullyVisible);
  await p.getByRole('button',{name:'💾 저장 상태 바로가기',exact:true}).click();await settle(p);assert((await pos(p,p.getByRole('heading',{name:'학습 기록 보관 상태',exact:true}))).fullyVisible);

  await p.locator('[data-settings-tab130=sync]').click();await p.getByText('기존 이메일 계정으로 연결 (이전 서버)',{exact:true}).click();await p.locator('#kids-cloud-email').fill('example@example.invalid');await p.getByRole('button',{name:'학습 리포트',exact:true}).click();await p.getByRole('button',{name:'부모 설정',exact:true}).click();
  await p.locator('[data-settings-tab130=sync]').click();report('email-revisit',{emailRetained:await p.locator('#kids-cloud-email').inputValue()!==''}); // Do not persist passwords; email may be intentionally transient.
  await p.locator('#exit-parent').click();await p.locator('.profile-card[data-profile="secondary"]').click();await p.waitForFunction(()=>document.querySelector('#grade').textContent.includes('둘째'));
  const playButton=p.getByRole('button',{name:'그림 놀이 시작',exact:true});report('preschool-home',{start:await pos(p,playButton),layout:await layout(p)});
  await playButton.click();await settle(p);await p.locator('#pre-choice-0').click();await p.getByRole('button',{name:'쉬기',exact:true}).click();await p.getByRole('button',{name:'그림 놀이 이어하기',exact:true}).click();report('preschool-resume',{heading:await pos(p,p.locator('.study-screen h2'))});
  for(let i=0;i<5;i++){const next=p.getByRole('button',{name:'다음 놀이',exact:true}),skip=p.getByRole('button',{name:'건너뛰기',exact:true});if(await next.isEnabled()){assert(!await skip.isVisible());await next.click()}else await skip.click()}await p.getByRole('heading',{name:'오늘의 놀이 끝! 🌟'}).waitFor();
  report('preschool-end',{errors});assert.deepEqual(errors,[]);
  await c.close()
 }
 const installed=await b.newContext({viewport:{width:390,height:740},locale:'ko-KR',timezoneId:'Asia/Seoul'});
 await installed.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await installed.addInitScript(()=>Object.defineProperty(navigator,'standalone',{value:true,configurable:true}));
 const ip=await installed.newPage();await ip.goto(url);await ip.locator('#check-update').waitFor({state:'visible'});
 await ip.evaluate(async()=>{await navigator.serviceWorker.ready});await ip.reload();await ip.locator('#check-update').waitFor({state:'visible'});
 assert.equal(await ip.locator('header #check-update').count(),0);assert(await ip.locator('#install-app').isHidden());assert(await ip.locator('#install-status').isHidden());assert(await ip.locator('#update-notice').isHidden());
 const compactHeader=await pos(ip,ip.locator('header'));
 await ip.locator('#check-update').click();await ip.waitForFunction(()=>document.getElementById('update-detail')?.textContent.includes('최신 버전'));
 assert(await ip.locator('#update-notice').isHidden());assert(await ip.locator('#update-detail').isVisible());
 report('installed-compact-header',{header:compactHeader,manualStatus:await ip.locator('#update-detail').innerText(),updateLocation:await ip.locator('#check-update').evaluate(el=>el.closest('footer')!==null)});
 await installed.close();
 console.log('USE_JOURNEY_FINDINGS '+JSON.stringify(findings));
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
