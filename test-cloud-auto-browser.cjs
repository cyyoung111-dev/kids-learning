const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
const live=false,emailA=live?process.env.KIDS_TEST_EMAIL_A:'a@example.invalid',emailB=live?process.env.KIDS_TEST_EMAIL_B:'b@example.invalid',pwA=live?process.env.KIDS_TEST_PASSWORD_A:'fixture-only-123',pwB=live?process.env.KIDS_TEST_PASSWORD_B:'fixture-only-456';
if(live&&![emailA,emailB,pwA,pwB].every(Boolean))throw Error('synthetic-only credentials required');
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 let refreshFail=0,headFail=0,refreshCalls=0,headCalls=0,trackedPage=null,viewerPage=null,viewerBlocks=0,viewerWrites=0,viewerAux=0,viewerHeads=0,heldHeadPage=null,heldHeadSeen=false,releaseHeldHead=null;
 const db=new Map(),ids={'a@example.invalid':'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','b@example.invalid':'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'};
 const mock=async r=>{const request=r.request(),p=new URL(request.url()),headers=request.headers(),cors={'access-control-allow-origin':'*','access-control-allow-headers':'apikey,authorization,content-type','access-control-allow-methods':'GET,POST,OPTIONS'};if(request.method()==='OPTIONS')return r.fulfill({status:204,headers:cors});const body=request.postDataJSON(),ok=x=>r.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify(x)}),no=()=>r.fulfill({status:401,headers:cors,contentType:'application/json',body:'{}'});
 if(p.pathname==='/auth/v1/token'){if(body.refresh_token&&request.frame().page()===trackedPage){refreshCalls++;if(refreshFail)return r.fulfill({status:refreshFail,headers:cors,body:'{}'})}const id=body.email?ids[body.email]:body.refresh_token?.replace('fixture-refresh-','');if(!Object.values(ids).includes(id))return no();return ok({access_token:id,refresh_token:'fixture-refresh-'+id,expires_in:3600,user:{id}})}
 const id=headers.authorization?.replace('Bearer ','');if(!Object.values(ids).includes(id))return no();if(!db.has(id))db.set(id,{head:null,blocks:new Map()});const d=db.get(id);
 if(p.pathname.endsWith('/kids_family_heads')){if(request.frame().page()===heldHeadPage&&!heldHeadSeen){heldHeadSeen=true;await new Promise(resolve=>{releaseHeldHead=resolve})}if(request.frame().page()===viewerPage)viewerHeads++;if(request.frame().page()===trackedPage){headCalls++;if(headFail)return r.fulfill({status:headFail,headers:cors,body:'{}'})}return ok(d.head?[d.head]:[])}
 if(p.pathname.endsWith('/kids_family_blocks')){if(request.frame().page()===viewerPage){viewerBlocks++;if(p.searchParams.get('segment_key')?.includes('aux/'))viewerAux++}const v=d.blocks.get(JSON.stringify([p.searchParams.get('segment_key').slice(3),p.searchParams.get('sha').slice(3)]));return ok(v?[{raw:v}]:[])}
 if(p.pathname.endsWith('/kids_stage_blocks')){if(request.frame().page()===viewerPage)viewerWrites++;for(const e of body.p_blocks)d.blocks.set(JSON.stringify([e.key,e.sha]),e.raw);return ok(body.p_blocks.length)}
 if(p.pathname.endsWith('/kids_commit_family')){if(request.frame().page()===viewerPage)viewerWrites++;if(body.p_expected_revision!==(d.head?.revision??0))return r.fulfill({status:409,headers:cors,body:'{}'});if(JSON.stringify(body.p_manifest)===JSON.stringify(d.head?.manifest))return ok(d.head.revision);d.head={revision:body.p_expected_revision+1,manifest:body.p_manifest,previous_manifest:d.head?.manifest??null,updated_at:new Date().toISOString()};return ok(d.head.revision)}
 return no()};
 const contexts=[];
 try{
 const fixtureDay=new Date(Date.now()+9*3600000-2*86400000).toISOString().slice(0,10);
 const page=async(width,initialStars,useClock=false)=>{const c=await b.newContext({viewport:{width,height:900}});contexts.push(c);if(!live)await c.route('https://qrsutzjipwadytsfvaaa.supabase.co/**',mock);if(initialStars!==undefined)await c.addInitScript(stars=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20},stars}));},initialStars);const p=await c.newPage();p.on('dialog',d=>d.accept());if(useClock)await p.clock.install({time:new Date()});await p.goto(url);await p.locator('#open-parent').click();if(await p.locator('#pin-new').count()){await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click()}else{await p.locator('#pin-login').fill('482619');await p.getByRole('button',{name:'잠금 해제',exact:true}).click()}await p.getByRole('button',{name:'부모 설정',exact:true}).click();await p.locator('[data-settings-tab130=sync]').click();return p};
 const login=async(p,email,password)=>{if(!await p.locator('#kids-cloud-email').isVisible())await p.getByText('기존 이메일 계정으로 연결 (이전 서버)',{exact:true}).click();await p.locator('#kids-cloud-email').fill(email);await p.locator('#kids-cloud-password').fill(password);await p.locator('#kids-cloud-login').click();await p.locator('#kids-cloud-sync').waitFor({state:'visible',timeout:25000});assert.equal(await p.locator('#kids-cloud-password').inputValue(),'')};
 const status=async(p,re)=>{await p.waitForFunction(re=>new RegExp(re).test(document.getElementById('kids-cloud-status')?.textContent||''),re,{timeout:40000})};

 const A=await page(800,7);trackedPage=A;await login(A,emailA,pwA);await A.locator('#kids-cloud-sync').click();await status(A,'저장·재조회 검증 완료');
 await A.locator('#kids-cloud-auto').click();await A.waitForFunction(()=>!!localStorage.getItem('learning-cloud-device-v1'));
 assert(await A.evaluate(()=>!JSON.stringify(familyBackupLatest()).includes('fixture-refresh-')));
 await A.evaluate(async()=>{state.stars=9;save();clearTimeout(kidsAutoTimer);await kidsAutoTick()});
 const A2=await page(390,1);await login(A2,emailA,pwA);
 await Promise.all([A2.waitForNavigation({waitUntil:'domcontentloaded'}),A2.locator('#kids-cloud-restore').click()]);
 await A2.waitForFunction(()=>JSON.parse(localStorage.getItem('learning-v1')).stars===9);
 await A2.locator('#open-parent').click();await A2.locator('#pin-login').fill('482619');await A2.getByRole('button',{name:'잠금 해제',exact:true}).click();await A2.getByRole('button',{name:'부모 설정',exact:true}).click();await A2.locator('[data-settings-tab130=sync]').click();await login(A2,emailA,pwA);
 await A2.locator('#kids-cloud-auto').click();await A2.waitForFunction(()=>!!localStorage.getItem('learning-cloud-device-v1'));
 await A2.locator('#exit-parent').click();await A2.waitForFunction(()=>!!document.getElementById('kids-cloud-idle-home'));await A2.evaluate(()=>kidsAutoCancelTimer());
 await A.evaluate(async()=>{state.stars=11;save();clearTimeout(kidsAutoTimer);await kidsAutoTick()});
 await Promise.all([A2.waitForNavigation({waitUntil:'domcontentloaded'}),A2.evaluate(()=>{clearTimeout(kidsAutoTimer);kidsAutoTick()})]);
 assert.equal(await A2.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).stars),11);
 assert(await A2.evaluate(()=>!!localStorage.getItem('learning-cloud-device-v1')));await A2.waitForFunction(()=>!kidsAutoBusy);await A2.evaluate(()=>clearTimeout(kidsAutoTimer));
 // Two devices independently changed: do not overwrite either.
 await A2.evaluate(()=>{state.stars=12;save();clearTimeout(kidsAutoTimer)});
 await A.evaluate(async()=>{state.stars=13;save();clearTimeout(kidsAutoTimer);await kidsAutoTick()});
 await A2.evaluate(async()=>{clearTimeout(kidsAutoTimer);await kidsAutoTick()});
 assert.equal(await A2.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).stars),12);
 assert.match(await A2.locator('#kids-cloud-child-status').textContent(),/부모 모드/);
 // Renewal without password. Device setting and source records survive.
 await A.evaluate(async()=>{const d=kidsAutoDevice();d.session.expires=1;kidsAutoStore(d.session);await kidsAutoTick()});
 assert(await A.evaluate(()=>kidsAutoDevice().session.expires>Date.now()));
 // Transient API failure: do not hit the free backend on every input.
 await A.evaluate(()=>clearTimeout(kidsAutoTimer));
 headFail=503;let beforeHeads=headCalls;
 await A.evaluate(async()=>{await kidsAutoTick();clearTimeout(kidsAutoTimer);await kidsAutoTick();kidsAutoSchedule(0);await new Promise(r=>setTimeout(r,200));clearTimeout(kidsAutoTimer)});
 assert.equal(headCalls-beforeHeads,1);assert(await A.evaluate(()=>kidsAutoRetryAt>Date.now()&&kidsAutoReady()));
 headFail=0;await A.evaluate(async()=>{kidsAutoRetryAt=0;await kidsAutoTick();clearTimeout(kidsAutoTimer)});
 assert.equal(await A.evaluate(()=>kidsAutoRetryAt),0);
 // Explicitly revoked session, despite the local access token not expiring:
 // one request, no more network calls; local learning & baseline intact.
 const beforeAuth=await A.evaluate(()=>({family:JSON.stringify(partitionFamily(familyBackupLatest())),base:JSON.stringify(kidsCloudReadBaseline(kidsAutoDevice().session.id))}));
 headFail=401;beforeHeads=headCalls;
 await A.evaluate(async()=>{await kidsAutoTick();await kidsAutoTick();kidsAutoSchedule(0);await new Promise(r=>setTimeout(r,200))});
 assert.equal(headCalls-beforeHeads,1);
 assert(await A.evaluate(()=>kidsAutoAuthPaused()&&!kidsAutoDevice().session.token&&!kidsAutoDevice().session.refresh&&kidsCloudSession===null));
 await A.locator('#kids-cloud-login').waitFor({state:'visible'});headFail=0;
 assert.deepEqual(await A.evaluate(()=>({family:JSON.stringify(partitionFamily(familyBackupLatest())),base:JSON.stringify(kidsCloudReadBaseline(kidsAutoDevice().session.id))})),beforeAuth);
 // Reopen same device: pause survives and a parent can log in again.
 await A.reload();await A.waitForFunction(()=>kidsAutoAuthPaused());beforeHeads=headCalls;
 await A.evaluate(async()=>{await kidsAutoTick();kidsAutoSchedule(0);await new Promise(r=>setTimeout(r,200))});assert.equal(headCalls,beforeHeads);
 await A.locator('#open-parent').click();await A.locator('#pin-login').fill('482619');await A.getByRole('button',{name:'잠금 해제',exact:true}).click();await A.getByRole('button',{name:'부모 설정',exact:true}).click();await A.locator('[data-settings-tab130=sync]').click();
 await login(A,emailA,pwA);await A.waitForFunction(()=>kidsAutoReady()&&!kidsAutoBusy);await A.evaluate(()=>clearTimeout(kidsAutoTimer));
 assert.deepEqual(await A.evaluate(()=>({family:JSON.stringify(partitionFamily(familyBackupLatest())),base:JSON.stringify(kidsCloudReadBaseline(kidsAutoDevice().session.id))})),beforeAuth);
 // Invalid refresh uses the same stop path; no repeated refresh after reload.
 refreshFail=400;const beforeRefresh=refreshCalls;
 await A.evaluate(async()=>{const d=kidsAutoDevice();d.session.expires=1;kidsAutoStore(d.session);await kidsAutoTick();await kidsAutoTick()});
 assert.equal(refreshCalls-beforeRefresh,1);assert(await A.evaluate(()=>kidsAutoAuthPaused()&&!kidsAutoDevice().session.refresh));
 refreshFail=0;await login(A,emailA,pwA);await A.waitForFunction(()=>kidsAutoReady()&&!kidsAutoBusy);await A.evaluate(()=>clearTimeout(kidsAutoTimer));
 console.log('Auth recovery: transient backoff, revoked access token, invalid refresh, restart pause, same-account parent re-login and exact family/baseline preservation passed.');

 // Different siblings playing on different devices: merge entire profiles
 // (including each child's drafts) instead of combining arbitrary fields.
 const C=await page(800,1);await login(C,emailB,pwB);assert.match(await C.locator('#kids-cloud-guide130').innerText(),/기록 비교/);await C.locator('#kids-cloud-auto-opt130').check();await C.locator('#kids-cloud-sync').click();await status(C,'저장·재조회 검증 완료');await C.waitForFunction(()=>!!kidsAutoDevice()&&!kidsCloudBusy);assert.match(await C.locator('#kids-cloud-guide130').innerText(),/자동 동기화 연결됨/);
 const D=await page(390,2);await login(D,emailB,pwB);const pinD=await D.evaluate(()=>localStorage.getItem(parentLockKey));await D.locator('#kids-cloud-auto-opt130').check();await D.locator('#kids-cloud-sync').click();await status(D,'자동 덮어쓰지 않습니다');assert.equal(await D.evaluate(()=>state.stars),2);await D.waitForFunction(()=>kidsAutoPresence);
 await Promise.all([D.waitForNavigation({waitUntil:'domcontentloaded'}),D.locator('#kids-cloud-choose-server').click()]);await D.waitForFunction(()=>!!kidsAutoDevice()&&!kidsAutoBusy);assert.equal(await D.evaluate(()=>localStorage.getItem(parentLockKey)),pinD);assert.equal(await D.evaluate(()=>state.stars),1);
 await D.locator('#open-parent').click();await D.locator('#pin-login').fill('482619');await D.getByRole('button',{name:'잠금 해제',exact:true}).click();await D.getByRole('button',{name:'부모 설정',exact:true}).click();await D.locator('[data-settings-tab130=sync]').click();assert(await D.locator('#kids-cloud-auth').isHidden());assert.match(await D.locator('#kids-cloud-guide130').innerText(),/자동 동기화 연결됨/);
 console.log('SYNC130 guided first device upload and second device explicit conflict resolution, retained consented connection after reload, PIN unchanged, no second login.');
 await D.locator('#exit-parent').click();await D.waitForFunction(()=>!!document.getElementById('kids-cloud-idle-home'));await D.evaluate(()=>kidsAutoCancelTimer());
 await D.evaluate(fixtureDay=>{const sibling=loadProfile('secondary');sibling.stars=17;sibling.preschoolDays=[fixtureDay];persistProfile('secondary',sibling);writeDraft('secondary','merge-fixture',{answer:'saved draft'});clearTimeout(kidsAutoTimer)},fixtureDay);
 await C.evaluate(async fixtureDay=>{state.stars=21;state.records[fixtureDay]={targets:[1,0,0],answers:{'문해력:0':{first:true,last:true}}};save();clearTimeout(kidsAutoTimer);await kidsAutoTick()},fixtureDay);
 const other=await D.context().newPage();await other.goto(url);await other.waitForFunction(()=>kidsAutoPresence);await other.evaluate(()=>clearTimeout(kidsAutoTimer));await D.bringToFront();await D.waitForFunction(async()=>!document.hidden&&!(await navigator.locks.query()).held.some(x=>x.name==='kids-learning-cloud-device-sync-v1'));
 await D.evaluate(async()=>{clearTimeout(kidsAutoTimer);await kidsAutoTick()});
 assert.equal(await D.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).stars),1);
 assert.match(await D.locator('#kids-cloud-child-status').textContent(),/학습 홈에서/);
 await other.close();
 await Promise.all([D.waitForNavigation({waitUntil:'domcontentloaded'}),D.evaluate(()=>{clearTimeout(kidsAutoTimer);kidsAutoTick()})]);
 await D.waitForFunction(()=>!kidsAutoBusy);
 const d=await D.evaluate(fixtureDay=>({primary:JSON.parse(localStorage.getItem('learning-v1')).stars,secondary:JSON.parse(localStorage.getItem('learning-v1-secondary')).stars,draft:readDraft('secondary','merge-fixture')?.answer,answer:JSON.parse(localStorage.getItem('learning-v1')).records[fixtureDay]?.answers['문해력:0']?.first,play:JSON.parse(localStorage.getItem('learning-v1-secondary')).preschoolDays?.[0]}),fixtureDay);
 assert.deepEqual(d,{primary:21,secondary:17,draft:'saved draft',answer:true,play:fixtureDay});
 await D.evaluate(async()=>{clearTimeout(kidsAutoTimer);await kidsAutoTick()});
 const all=await C.evaluate(async fixtureDay=>{const x=await cloudDownload(kidsCloudTransport(kidsCloudSession));return {primary:x.data.profiles.primary.stars,secondary:x.data.profiles.secondary.stars,draft:x.data.auxiliary.some(e=>e[0].includes('merge-fixture')),answer:x.data.profiles.primary.records[fixtureDay]?.answers['문해력:0']?.first,play:x.data.profiles.secondary.preschoolDays?.[0]}},fixtureDay);
 assert.deepEqual(all,{primary:21,secondary:17,draft:true,answer:true,play:fixtureDay});
 console.log('Auto Chrome: opt-in, upload, safe-home restore, same-child collision protection, refresh, two-sibling concurrent whole-profile merge and draft preservation validated.');
 
 // Third, parent-only phone views the same authenticated family without restore
 // or enabling auto upload, then sees the child's next auto-saved attempt.
 const P=await page(390,99,true);viewerPage=P;await login(P,emailB,pwB);await P.getByRole('button',{name:'학습 리포트',exact:true}).click();const localBefore=await P.evaluate(()=>JSON.stringify(partitionFamily(familyBackupLatest())));
 await P.getByRole('button',{name:'서버 학습 리포트',exact:false}).click();
 await P.waitForFunction(()=>document.getElementById('cloud-report-status')?.textContent.includes('조회 확인'));
 assert.match(await P.locator('#cloud-report-body').innerText(),/첫째/);assert.match(await P.locator('#cloud-report-body').innerText(),/1\s*\/\s*1/);
 const firstBlocks=viewerBlocks;assert(firstBlocks>0);assert.equal(viewerAux,0);assert.equal(viewerWrites,0);
 await P.locator('#cloud-report-secondary').click();assert.match(await P.locator('#cloud-report-body').innerText(),/둘째.*놀이 참여/s);assert.match(await P.locator('#cloud-report-body').innerText(),/일일 놀이.*1일/s);
 await P.locator('#cloud-report-primary').click();await P.locator('#cloud-report-refresh').click();await P.waitForFunction(()=>!document.getElementById('cloud-report-refresh')?.disabled);assert.equal(viewerBlocks,firstBlocks);
 // D has the already merged, synchronized family; submit actual learning on the child UI.
 await D.bringToFront();await D.evaluate(()=>{state.diagnostic=scoreDiagnostic(grade(today()),Array(15).fill(true),today());if(!save())throw Error('fixture save');todayLearning()});
 await D.locator('#home-start125').click();const right74=await D.evaluate(()=>current.answer);await D.locator('#answer').fill('<img src=x>');await D.getByRole('button',{name:'확인',exact:true}).click();assert.match(await D.locator('#feedback').innerText(),/다시 생각/);await D.locator('#answer').fill(right74);await D.getByRole('button',{name:'확인',exact:true}).click();assert.match(await D.locator('#feedback').innerText(),/정답!/);
 await D.getByRole('button',{name:'학습 나가기',exact:true}).click();await D.getByRole('button',{name:'단원별 연습',exact:true}).click();await D.getByRole('button',{name:'한자 어휘 자유학습',exact:true}).click();await D.locator('#answer').fill('틀린 한자');await D.getByRole('button',{name:'확인',exact:true}).click();assert.match(await D.locator('#feedback').innerText(),/다시 (확인|생각)/);await D.getByRole('button',{name:'학습 나가기',exact:true}).click();
 // Do not manually tick or return to the home screen: the actual saved
 // practice snapshot and answer must be uploaded from the safe unit list.
 await D.waitForFunction(()=>kidsAutoSafeRoute()==='unit'&&!kidsAutoBusy&&kidsAutoTimer===null&&/저장 확인|동기화 완료/.test(kidsAutoNotice),{},{timeout:30000});assert.equal(await D.evaluate(()=>kidsAutoSafeRoute()),'unit');
 // Parent view is independent of the child local store. Test scheduled refresh
 // using the controlled clock rather than waiting 45 wall-clock seconds.
 await P.bringToFront();if(!(await P.evaluate(()=>parentMode))){await P.locator('#open-parent').click();await P.locator('#pin-login').fill('482619');await P.getByRole('button',{name:'잠금 해제',exact:true}).click();await P.getByRole('button',{name:'서버 학습 리포트',exact:false}).click()}
 await P.waitForFunction(()=>!document.getElementById('cloud-report-refresh')?.disabled);const scheduledHeadBefore=viewerHeads;await P.clock.fastForward(46000);await P.waitForFunction(()=>document.getElementById('cloud-report-body')?.textContent.includes('최근 풀이 문제')&&cloudParentView?.snapshot?.profiles.primary.history?.length>0);
 await P.waitForFunction(()=>!document.getElementById('cloud-report-refresh')?.disabled);assert(viewerHeads>scheduledHeadBefore);
 await P.getByText('최근 풀이 문제·오답',{exact:true}).click();const report74=P.locator('#cloud-report-body .attempt-report');const recentPractice=report74.locator('.attempt-detail[data-mode="practice"]').first();await recentPractice.locator('summary').click();assert.match(await recentPractice.innerText(),/틀린 한자/);assert.match(await recentPractice.innerText(),/정답 기준/);
 const recentDaily=report74.locator('.attempt-detail[data-mode="daily"]').first();await recentDaily.locator('summary').click();assert((await recentDaily.innerText()).includes(right74));assert.match(await recentDaily.innerText(),/최초 오답 · 마지막 정답/);
 await report74.locator('.attempt-wrong>summary').click();const wrongDaily=report74.locator('.attempt-wrong .attempt-detail[data-mode="daily"]').first();await wrongDaily.locator('summary').click();assert.equal(await wrongDaily.locator('.attempt-input').textContent(),'<img src=x>');assert.equal(await wrongDaily.locator('img').count(),0);
 assert.equal(await P.evaluate(()=>cloudParentView.snapshot.profiles.primary.history.filter(e=>e.answerDetail?.input==='<img src=x>').length),1);assert.match(await P.locator('#cloud-report-status').innerText(),/서버 마지막 저장/);assert.equal(viewerWrites,0);assert.equal(viewerAux,0);assert.equal(await P.evaluate(()=>JSON.stringify(partitionFamily(familyBackupLatest()))),localBefore);assert.equal(await P.evaluate(()=>!!kidsAutoDevice()),false);
 await P.locator('#cloud-report-30').click();assert.equal(await P.locator('#cloud-report-30').getAttribute('aria-pressed'),'true');
 await P.locator('#exit-parent').click();assert.equal(await P.evaluate(()=>cloudParentView),null);assert.equal(await P.locator('#cloud-report-body').count(),0);
 console.log('Actual Chrome v74 parent reader with actual daily/retry/practice inputs: third phone same account, both children read, unchanged refresh no blocks, child actual answer auto-save, scheduled refresh, no auxiliary reads or server writes or local replacement, parent exit clears cache.');

 // v76: active study must defer a remote change, then unit-list pause applies
 // it with the same route and original unfinished snapshot.
 await D.bringToFront();await D.getByRole('button',{name:'한자 어휘 이어 하기',exact:true}).click();const pending76=await D.evaluate(()=>JSON.stringify(readPracticeSnapshot('reading-hanja')));assert.equal(await D.evaluate(()=>kidsAutoSafeRoute()),null);
 await C.bringToFront();if(await C.evaluate(()=>parentMode))await C.locator('#exit-parent').click();await C.getByRole('button',{name:'오늘의 학습',exact:true}).click();try{await C.waitForFunction(()=>!kidsAutoBusy&&state.history?.some(e=>e.answerDetail?.input==='틀린 한자'),{},{timeout:30000})}catch(e){console.log('v76 fixture C wait diagnosis',await C.evaluate(()=>({route:kidsAutoSafeRoute(),ready:kidsAutoReady(),notice:kidsAutoNotice,busy:kidsAutoBusy,hidden:document.hidden,parentMode,history:state.history?.length||0,base:kidsCloudReadBaseline(kidsAutoDevice()?.session.id)?.revision})),{serverRevision:db.get(ids[emailB])?.head?.revision});throw e}
 const oldRev76=await C.evaluate(()=>kidsCloudReadBaseline(kidsAutoDevice().session.id).revision);
 // Direct persisted sibling change must schedule without any button/input event.
 await C.evaluate(()=>{const sibling=loadProfile('secondary');sibling.stars=18;persistProfile('secondary',sibling)});
 await C.waitForFunction(rev=>!kidsAutoBusy&&kidsCloudReadBaseline(kidsAutoDevice().session.id).revision>rev,oldRev76,{timeout:30000});
 await D.bringToFront();await D.evaluate(()=>kidsAutoTick());await D.waitForFunction(()=>kidsAutoRemoteWaiting&&!kidsAutoBusy,{},{timeout:30000});assert.equal(await D.evaluate(()=>kidsAutoSafeRoute()),null);assert.equal(await D.evaluate(()=>loadProfile('secondary').stars),17);assert.equal(await D.evaluate(()=>JSON.stringify(readPracticeSnapshot('reading-hanja'))),pending76);
 await Promise.all([D.waitForNavigation({waitUntil:'domcontentloaded',timeout:30000}),D.getByRole('button',{name:'학습 나가기',exact:true}).click()]);
 await D.waitForFunction(()=>!kidsAutoBusy&&kidsAutoSafeRoute()==='unit'&&loadProfile('secondary').stars===18,{},{timeout:30000});assert.equal(await D.evaluate(()=>JSON.stringify(readPracticeSnapshot('reading-hanja'))),pending76);assert.match(await D.locator('#app h2').first().innerText(),/단원별 연습/);
 // A programmatic draft write between head request and commit must not be
 // lost while the timer/previous request is busy. No manual second tick.
 const queuedRev76=await D.evaluate(()=>kidsCloudReadBaseline(kidsAutoDevice().session.id).revision);
 await D.waitForFunction(()=>!kidsAutoBusy);heldHeadPage=D;heldHeadSeen=false;await D.evaluate(()=>kidsAutoSchedule(0));
 const gateDeadline=Date.now()+10000;while(!heldHeadSeen&&Date.now()<gateDeadline)await new Promise(r=>setTimeout(r,50));assert(heldHeadSeen&&releaseHeldHead,'head gate not reached');
 assert(await D.evaluate(()=>{writeDraft('primary','queued-draft-v76',{answer:'programmatic draft'});return kidsAutoQueued}));releaseHeldHead();heldHeadPage=null;
 await D.waitForFunction(rev=>!kidsAutoBusy&&kidsCloudReadBaseline(kidsAutoDevice().session.id).revision>rev,queuedRev76,{timeout:30000});
 const uploaded76=await D.evaluate(async()=>{const x=await cloudDownload(kidsCloudTransport(kidsCloudSession));return x.data.auxiliary.some(([k,v])=>k.includes('queued-draft-v76')&&JSON.parse(v).answer==='programmatic draft')});assert(uploaded76);
 assert(await D.evaluate(()=>{clearTimeout(kidsAutoTimer);kidsAutoTimer=null;writeDraft('primary','queued-draft-v76',{answer:'programmatic draft'});return kidsAutoTimer===null}));
 await D.getByRole('button',{name:'오답 복습',exact:true}).click();assert.equal(await D.evaluate(()=>kidsAutoSafeRoute()),'review');
 console.log('Actual Chrome v76: automatic unit-list upload, active-question remote protection, safe list restore after pause and reload to same route, exact unfinished snapshot, queued programmatic draft during in-flight head re-uploaded, no duplicate unchanged draft, review list safe.');


 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
