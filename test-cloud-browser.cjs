const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
const live=process.env.KIDS_CLOUD_LIVE==='1',emailA=live?process.env.KIDS_TEST_EMAIL_A:'a@example.invalid',emailB=live?process.env.KIDS_TEST_EMAIL_B:'b@example.invalid',pwA=live?process.env.KIDS_TEST_PASSWORD_A:'fixture-only-123',pwB=live?process.env.KIDS_TEST_PASSWORD_B:'fixture-only-456';
if(live&&![emailA,emailB,pwA,pwB].every(Boolean))throw Error('synthetic-only credentials required');
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 let readOnlyPage=null,readOnlyWrites=0,readOnlyAux=0;
 const logoutScopes=[],db=new Map(),ids={'a@example.invalid':'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','b@example.invalid':'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'};
 const mock=async r=>{const request=r.request(),p=new URL(request.url()),headers=request.headers(),cors={'access-control-allow-origin':'*','access-control-allow-headers':'apikey,authorization,content-type','access-control-allow-methods':'GET,POST,OPTIONS'};if(request.method()==='OPTIONS')return r.fulfill({status:204,headers:cors});const body=request.postDataJSON(),ok=x=>r.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify(x)}),no=()=>r.fulfill({status:401,headers:cors,contentType:'application/json',body:'{}'});
 if(p.pathname==='/auth/v1/token'){if(!ids[body.email])return no();return ok({access_token:ids[body.email],refresh_token:'fixture-refresh-'+ids[body.email],expires_in:3600,user:{id:ids[body.email]}})}
 const id=headers.authorization?.replace('Bearer ','');if(!Object.values(ids).includes(id))return no();if(!db.has(id))db.set(id,{head:null,blocks:new Map()});const d=db.get(id);
 if(p.pathname==='/auth/v1/logout'){logoutScopes.push(p.searchParams.get('scope'));return ok({})}
 if(p.pathname.endsWith('/kids_family_heads'))return ok(d.head?[d.head]:[]);
 if(p.pathname.endsWith('/kids_family_blocks')){if(readOnlyPage&&request.frame().page()===readOnlyPage&&p.searchParams.get('segment_key')?.includes('aux/'))readOnlyAux++;const v=d.blocks.get(JSON.stringify([p.searchParams.get('segment_key').slice(3),p.searchParams.get('sha').slice(3)]));return ok(v?[{raw:v}]:[])}
 if(p.pathname.endsWith('/kids_stage_blocks')){if(readOnlyPage&&request.frame().page()===readOnlyPage)readOnlyWrites++;for(const e of body.p_blocks)d.blocks.set(JSON.stringify([e.key,e.sha]),e.raw);return ok(body.p_blocks.length)}
 if(p.pathname.endsWith('/kids_commit_family')){if(readOnlyPage&&request.frame().page()===readOnlyPage)readOnlyWrites++;if(body.p_expected_revision!==(d.head?.revision??0))return r.fulfill({status:409,headers:cors,body:'{}'});if(JSON.stringify(body.p_manifest)===JSON.stringify(d.head?.manifest))return ok(d.head.revision);d.head={revision:body.p_expected_revision+1,manifest:body.p_manifest,previous_manifest:d.head?.manifest??null,updated_at:new Date().toISOString()};return ok(d.head.revision)}
 return no()};
 const contexts=[];
 try{
 const page=async(width,initialStars)=>{const c=await b.newContext({viewport:{width,height:900}});contexts.push(c);if(!live)await c.route('https://qrsutzjipwadytsfvaaa.supabase.co/**',mock);if(initialStars!==undefined)await c.addInitScript(stars=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20},stars}));},initialStars);const p=await c.newPage();p.on('dialog',d=>d.accept());await p.goto(url);await p.locator('#open-parent').click();if(await p.locator('#pin-new').count()){await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click()}else{await p.locator('#pin-login').fill('482619');await p.getByRole('button',{name:'잠금 해제',exact:true}).click()}await p.getByRole('button',{name:'부모 설정',exact:true}).click();await p.locator('[data-settings-tab130=sync]').click();return p};
 const login=async(p,email,password)=>{if(!await p.locator('#kids-cloud-email').isVisible())await p.getByText('기존 이메일 계정으로 연결 (이전 서버)',{exact:true}).click();await p.locator('#kids-cloud-email').fill(email);await p.locator('#kids-cloud-password').fill(password);await p.locator('#kids-cloud-login').click();await p.locator('#kids-cloud-sync').waitFor({state:'visible',timeout:25000});assert.equal(await p.locator('#kids-cloud-password').inputValue(),'')};
 const status=async(p,re)=>{await p.waitForFunction(re=>new RegExp(re).test(document.getElementById('kids-cloud-status')?.textContent||''),re,{timeout:40000})};
 const A=await page(800,7);await login(A,emailA,pwA);await A.locator('#kids-cloud-sync').click();await status(A,'저장·재조회 검증 완료');
 const A2=await page(390,1);await login(A2,emailA,pwA);
 // v146: parent viewer link reads the verified head and profile segments
 // without establishing a baseline, replacing records or enabling auto.
 if(!live){
  readOnlyPage=A2;const priorHead=JSON.stringify(db.get(ids[emailA]).head),priorBlockCount=db.get(ids[emailA]).blocks.size;
  const raw=await A2.evaluate(()=>JSON.stringify({family:partitionFamily(familyBackupLatest()),pin:localStorage.getItem(parentLockKey)}));
  await A2.locator('#kids-cloud-view146').click();await A2.locator('#cloud-parent-report').waitFor();
  await A2.waitForFunction(()=>document.getElementById('cloud-report-status')?.textContent.includes('서버 마지막 저장'),{},{timeout:40000});
  assert(await A2.locator('#cloud-report-primary').isVisible());await A2.locator('#cloud-report-secondary').click();
  assert.match(await A2.locator('#cloud-report-body').innerText(),/둘째/);
  const range=await A2.evaluate(()=>periodStart(today(),7)+' ~ '+today());assert.match(await A2.locator('#cloud-report-body .report-range146').innerText(),/집계 기간/);assert((await A2.locator('#cloud-report-body .report-range146').innerText()).includes(range));assert.match(await A2.locator('#cloud-report-status').innerText(),/가족 서버 마지막 저장: .+ KST · 조회 확인:/);
  assert.equal(await A2.evaluate(()=>JSON.stringify({family:partitionFamily(familyBackupLatest()),pin:localStorage.getItem(parentLockKey)})),raw);
  assert.equal(await A2.evaluate(()=>kidsCloudReadBaseline(kidsCloudSession.id)),null);
  assert.equal(await A2.evaluate(()=>kidsAutoDevice()),null);
  assert.equal(JSON.stringify(db.get(ids[emailA]).head),priorHead);assert.equal(db.get(ids[emailA]).blocks.size,priorBlockCount);assert.equal(readOnlyWrites,0);assert.equal(readOnlyAux,0);readOnlyPage=null;
  await A2.getByRole('button',{name:'가족 기기 연결 설정',exact:true}).click();await A2.locator('#kids-cloud-sync').waitFor();
 }
 await A2.locator('#kids-cloud-sync').click();await status(A2,'자동 덮어쓰지 않습니다');assert.equal(await A2.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).stars),1);
 assert.match(await A2.locator('#kids-cloud-conflict-title146').innerText(),/처음 비교하는 기기/);
 assert.match(await A2.locator('#kids-cloud-conflict-help146').innerText(),/공통 기준이 없어/);
 console.log('v146 first-device read-only report without baseline/write/restore/auto; initial comparison differentiated.');
 await Promise.all([A2.waitForNavigation({waitUntil:'domcontentloaded'}),A2.locator('#kids-cloud-restore').click()]);await A2.waitForFunction(()=>JSON.parse(localStorage.getItem('learning-v1')).stars===7);assert.equal(await A2.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).stars),7);assert(await A2.evaluate(()=>!!localStorage.getItem('learning-family-recovery-v2')));
 const B=await page(390,3);await login(B,emailB,pwB);await B.locator('#kids-cloud-export').click();await status(B,'서버 백업을 확인하지 못했습니다');assert.equal(await B.evaluate(()=>JSON.parse(localStorage.getItem('learning-v1')).stars),3);
 await B.locator('#kids-cloud-sync').click();await status(B,'저장·재조회 검증 완료');
 const A3=await page(390,2);await login(A3,emailA,pwA);await Promise.all([A3.waitForNavigation({waitUntil:'domcontentloaded'}),A3.locator('#kids-cloud-restore').click()]);await A3.waitForFunction(()=>JSON.parse(localStorage.getItem('learning-v1')).stars===7);
 // P1-11/12: only on the intercepted mock server, never real Supabase.
 if(!live){
  const settingsAgain=async p=>{await p.bringToFront();if(!await p.evaluate(()=>parentMode)){await p.locator('#open-parent').click();await p.locator('#pin-login').fill('482619');await p.getByRole('button',{name:'잠금 해제',exact:true}).click();await p.locator('#parent-nav').waitFor({state:'visible'})}await p.getByRole('button',{name:'부모 설정',exact:true}).click();await p.locator('[data-settings-tab130=sync]').click();if(await p.locator('#kids-cloud-sync').isHidden())await login(p,emailA,pwA);await p.waitForFunction(()=>kidsAutoPresence)};
  await settingsAgain(A);await A.evaluate(()=>{state.stars=10;if(!save())throw Error('fixture save')});await A.locator('#kids-cloud-sync').click();await status(A,'저장·재조회 검증 완료');
  await settingsAgain(A2);await A2.evaluate(()=>{state.stars=11;if(!save())throw Error('fixture save');writeDraft('primary','fixture-conflict',{answer:'고유 기기 임시 입력'})});await A2.locator('#kids-cloud-sync').click();await status(A2,'자동 덮어쓰지 않습니다');
  assert(await A2.locator('#kids-cloud-conflict').isVisible());assert.match(await A2.locator('#kids-cloud-conflict-title146').innerText(),/모두 변경/);const revBefore=db.get(ids[emailA]).head.revision;
  await A2.evaluate(()=>{window.fixtureConfirm=window.confirm;window.confirm=()=>false});await A2.locator('#kids-cloud-choose-local').click();await status(A2,'충돌 해결 취소');assert.equal(db.get(ids[emailA]).head.revision,revBefore);
  await A2.evaluate(()=>{window.confirm=window.fixtureConfirm;window.fixtureConflictWrite=writeCloudConflictCopies;writeCloudConflictCopies=async()=>{throw Error('fixture quota')}});await A2.locator('#kids-cloud-choose-local').click();await status(A2,'충돌 해결을 중단했습니다');assert.equal(db.get(ids[emailA]).head.revision,revBefore);assert.equal(await A2.evaluate(()=>committedProfile('primary').stars),11);
  await A2.evaluate(()=>{writeCloudConflictCopies=window.fixtureConflictWrite});await A2.locator('#kids-cloud-choose-local').click();await status(A2,'서버 저장 및 재조회 검증 완료');assert.equal(db.get(ids[emailA]).head.revision,revBefore+1);
  await A2.locator('#kids-cloud-conflict-copies summary').click();
  await A2.waitForFunction(()=>document.getElementById('kids-cloud-conflict-copy-list').options.length>0);
  const selected=await A2.locator('#kids-cloud-conflict-copy-list').inputValue(),pair=await A2.evaluate(key=>cloudConflictRecord(key),selected);assert.equal(pair.local.profiles.primary.stars,11);assert.equal(pair.server.profiles.primary.stars,10);assert(pair.local.auxiliary.some(([k,v])=>k.includes('fixture-conflict')&&v.includes('고유 기기 임시 입력')));
  const dlp=A2.waitForEvent('download');await A2.locator('#kids-cloud-conflict-server-export').click();const archived=JSON.parse(fs.readFileSync(await (await dlp).path(),'utf8'));assert.equal(archived.profiles.primary.stars,10);assert.equal(archived.format,'kids-learning-family');
  // Same-account third device obtains the verified latest, then changes the
  // same child independently; parent chooses server, local source retained.
  await settingsAgain(A3);await Promise.all([A3.waitForNavigation({waitUntil:'domcontentloaded'}),A3.locator('#kids-cloud-restore').click()]);await A3.waitForFunction(()=>state.stars===11);
  await settingsAgain(A3);await A3.evaluate(()=>{state.stars=20;if(!save())throw Error('fixture save')});await A3.locator('#kids-cloud-sync').click();await status(A3,'저장·재조회 검증 완료');
  await settingsAgain(A2);await A2.evaluate(()=>{state.stars=12;if(!save())throw Error('fixture save')});await A2.locator('#kids-cloud-sync').click();await status(A2,'자동 덮어쓰지 않습니다');const pin=await A2.evaluate(()=>localStorage.getItem(parentLockKey));
  await Promise.all([A2.waitForNavigation({waitUntil:'domcontentloaded'}),A2.locator('#kids-cloud-choose-server').click()]);await A2.waitForFunction(()=>state.stars===20);assert.equal(await A2.evaluate(()=>localStorage.getItem(parentLockKey)),pin);
  assert.equal(await A2.evaluate(()=>JSON.parse(readFamilyRecovery().values.find(([k])=>k===profileKey('primary'))[1]).stars),12);
  await settingsAgain(A2);assert.match(await A2.locator('#kids-cloud-card').textContent(),/localStorage에 평문/);await A2.locator('#kids-cloud-auto').click();await A2.waitForFunction(()=>kidsAutoReady()&&!kidsAutoBusy);assert(await A2.evaluate(()=>!!localStorage.getItem(kidsCloudDeviceKey)));
  await A2.locator('#kids-cloud-signout').click();await status(A2,'현재 서버 세션 폐기 요청 확인');assert.deepEqual(logoutScopes,['local']);assert.equal(await A2.evaluate(()=>localStorage.getItem(kidsCloudDeviceKey)),null);assert.equal(await A2.evaluate(()=>kidsCloudSession),null);
  console.log('P1-11 Chromium: explicit local/server choices, cancellation and backup failure no commit, verified IDB both sides + export, local recovery and PIN unchanged, scope-local logout.');
  const isolated=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'});contexts.push(isolated);await isolated.route('https://qrsutzjipwadytsfvaaa.supabase.co/**',mock);
  const corruptRaw='{"damaged"';await isolated.addInitScript(raw=>{if(localStorage.getItem('learning-v1')===null){localStorage.setItem('learning-v1',raw);localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{weekday:20,weekend:20,entryYear:2028},stars:4}))}},corruptRaw);
  const Q=await isolated.newPage();Q.on('dialog',d=>d.accept());await Q.goto(url);await Q.getByRole('heading',{name:'학습 기록 확인 필요'}).waitFor();assert.equal(await Q.evaluate(()=>localStorage.getItem(profileKey('primary'))),corruptRaw);
  await Promise.all([Q.waitForNavigation({waitUntil:'domcontentloaded'}),Q.locator('.profile-card[data-profile="secondary"]').click()]);await Q.waitForFunction(()=>activeProfile==='secondary'&&!storageBlocked);
  assert(await Q.evaluate(()=>{try{kidsCloudLocal();return false}catch{return true}}));await Q.getByRole('button',{name:'그림 놀이 시작',exact:true}).click();
  for(let i=0;i<5;i++){const index=await Q.evaluate(()=>preschoolCurrent().answer);await Q.locator('#pre-choice-'+index).click();await Q.getByRole('button',{name:'다음 놀이',exact:true}).click()}
  await Q.getByText('오늘의 놀이 끝!',{exact:false}).waitFor();assert(await Q.evaluate(()=>state.preschoolDays.includes(today())));assert.equal(await Q.evaluate(()=>localStorage.getItem(profileKey('primary'))),corruptRaw);
  const healthyRaw=await Q.evaluate(()=>localStorage.getItem(profileKey('secondary')));
  await Promise.all([Q.waitForNavigation({waitUntil:'domcontentloaded'}),Q.locator('.profile-card[data-profile="primary"]').click()]);await Q.waitForFunction(()=>activeProfile==='primary'&&storageBlocked);
  await Q.locator('#open-parent').click();await Q.locator('#pin-new').fill('482619');await Q.locator('#pin-repeat').fill('482619');await Q.getByRole('button',{name:'PIN 설정',exact:true}).click();await Q.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();await Q.getByRole('heading',{name:'부모 설정 · 기록 복구'}).waitFor();const qPin=await Q.evaluate(()=>localStorage.getItem(parentLockKey));
  const rawDownload=Q.waitForEvent('download');await Q.locator('#storage-health-card button').filter({hasText:'원본 긴급 백업'}).click();const emergency=JSON.parse(fs.readFileSync(await (await rawDownload).path(),'utf8'));assert.equal(emergency.records.find(([k])=>k==='learning-v1')[1],corruptRaw);assert(!emergency.records.some(([k])=>k==='learning-parent-lock-v1'));
  await Q.locator('#family-backup-tools input[type=file]').first().setInputFiles({name:'verified-fixture.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({records:{},config:{weekday:25,weekend:20},stars:22,profile:'primary'}))});
  await Q.waitForFunction(()=>!storageBlocked&&state.stars===22);assert.equal(await Q.evaluate(()=>localStorage.getItem(profileKey('primary')+'-before-restore')),corruptRaw);assert.equal(await Q.evaluate(()=>localStorage.getItem(profileKey('secondary'))),healthyRaw);assert.equal(await Q.evaluate(()=>localStorage.getItem(parentLockKey)),qPin);
  console.log('P1-12 Chromium: corrupted child isolated, healthy sibling completes actual preschool learning, family sync fail-closed, parent recovery screen + emergency download and individual verified restore, sibling raw/PIN exact.');
 }
 console.log((live?'LIVE':'MOCK')+' Chrome: independent contexts, A upload, A2 conflict/restore, local recovery, B isolation/upload, A3 unchanged verified.');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
