// Actual app screens with synthetic Firebase SDK and data. All external
// requests are intercepted or blocked. No Google/Firebase account is created.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
const scripts={
 'firebase-app.js':`export function initializeApp(){return {}}`,
 'firebase-auth.js':`const key='__fixture-sdk';const auth={currentUser:localStorage.getItem(key)?{uid:localStorage.getItem(key),isAnonymous:localStorage.getItem(key).startsWith('anon-')}:null,authStateReady:async()=>{}};let persistence='memory',watch=[];function notify(){watch.forEach(f=>f(auth.currentUser))}export const inMemoryPersistence='memory',browserLocalPersistence='device';export class GoogleAuthProvider{};export function getAuth(){return auth}export function onAuthStateChanged(a,f){watch.push(f);queueMicrotask(()=>f(a.currentUser));return()=>watch=watch.filter(x=>x!==f)}export async function setPersistence(a,p){persistence=p;if(p==='device'&&a.currentUser)localStorage.setItem(key,a.currentUser.uid);else localStorage.removeItem(key)}export async function signInWithPopup(a){if(window.fixturePopupHide){Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'))}if(window.fixturePopupExit)exitParent();if(window.fixturePopupCancel)throw Object.assign(Error('cancelled'),{code:'auth/popup-closed-by-user'});a.currentUser={uid:'synthetic-browser-owner'};if(persistence==='device')localStorage.setItem(key,a.currentUser.uid);notify();return {user:a.currentUser}}export async function signInAnonymously(a){a.currentUser={uid:'anon-'+crypto.randomUUID(),isAnonymous:true};if(persistence==='device')localStorage.setItem(key,a.currentUser.uid);notify();return {user:a.currentUser}}export async function signOut(a){a.currentUser=null;localStorage.removeItem(key);notify()}`,
 'firebase-firestore.js':`export function getFirestore(){return {}}export function doc(d,...parts){return parts.join('/')}export function serverTimestamp(){return '__fixture_timestamp__'}function snapshot(x){return {exists:()=>x!==null,data:()=>x?.updated_at==='__fixture_timestamp__'?{...x,updated_at:{toDate:()=>new Date('2027-01-01T00:00:00Z')}}:x}}export async function getDocFromServer(r){return snapshot(await window.fixtureRead148(r))}export async function setDoc(r,v){await window.fixtureWrite148([[r,v]])}export async function deleteDoc(r){await window.fixtureWrite148([[r,null]])}export function collection(d,...p){return p.join('/')}export async function getDocsFromServer(r){const rows=await window.fixtureList148(r);return {size:rows.length,forEach:f=>rows.forEach(([id,v])=>f({id,data:()=>v}))}}export async function runTransaction(d,fn){const pending=[];const result=await fn({get:async r=>snapshot(await window.fixtureRead148(r)),set:(r,v)=>pending.push([r,v])});await window.fixtureWrite148(pending);return result}`
};
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})}),rows=new Map(),contexts=[],errors=[];let writes=0,external=0;
try{
 const page=async(width,stars)=>{const c=await browser.newContext({viewport:{width,height:800},locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block',acceptDownloads:true});contexts.push(c);await c.route('**/*',r=>{const u=r.request().url();if(u.startsWith(url))return r.continue();const name=new URL(u).pathname.split('/').at(-1);if(u.startsWith('https://www.gstatic.com/firebasejs/13.5.0/')&&scripts[name])return r.fulfill({status:200,contentType:'application/javascript',headers:{'access-control-allow-origin':'*'},body:scripts[name]});external++;return r.abort()});await c.exposeFunction('fixtureRead148',key=>rows.get(key)??null);await c.exposeFunction('fixtureWrite148',pending=>{for(const [k,v] of pending){if(v===null)rows.delete(k);else rows.set(k,v);writes++}});await c.exposeFunction('fixtureList148',prefix=>[...rows].filter(([k])=>k.startsWith(prefix+'/')).map(([k,v])=>[k.split('/').at(-1),v]));await c.addInitScript(stars=>{if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:{weekday:25,weekend:20},stars}));},stars);const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
 const parent=async p=>{await p.locator('#open-parent').click();if(await p.locator('#pin-new').count()){await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click()}else{await p.locator('#pin-login').fill('482619');await p.getByRole('button',{name:'잠금 해제',exact:true}).click()}await p.getByRole('button',{name:'부모 설정',exact:true}).click();await p.locator('[data-settings-tab130=sync]').click()};
 const login=async p=>{assert(await p.locator('#kids-cloud-email').isHidden());await p.locator('#kids-cloud-google-prepare148').click();await p.locator('#kids-cloud-google148').waitFor({state:'visible'});await p.locator('#kids-cloud-google148').click();await p.locator('#kids-cloud-sync').waitFor({state:'visible'});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))};
 // Reproduce the mobile OAuth visibility lifecycle, not just a popup
 // resolving while the same parent settings screen remains open.
 const E=await page(360,5);await parent(E);const eWrites=writes;
 await E.locator('#kids-cloud-google-prepare148').click();await E.locator('#kids-cloud-google148').waitFor({state:'visible'});
 await E.evaluate(()=>window.fixturePopupHide=true);await E.locator('#kids-cloud-google148').click();
 await E.waitForFunction(()=>!kidsCloudBusy);
 assert.equal(await E.evaluate(()=>parentMode),false);assert.equal(await E.evaluate(()=>kidsCloudSession),null);
 assert(await E.evaluate(()=>kidsFirebasePendingReady154()));assert(!await E.locator('#kids-pair-scan151').count());
 assert.match(await E.locator('#parent-lock-return154').innerText(),/Google 로그인 완료/);
 assert.equal(await E.evaluate(()=>localStorage.getItem('__fixture-sdk')),null);assert.equal(writes,eWrites);
 await E.getByRole('button',{name:'부모 PIN 다시 입력'}).click();await E.locator('#pin-login').fill('000000');await E.getByRole('button',{name:'잠금 해제',exact:true}).click();
 await E.waitForFunction(()=>!gateBusy);assert.equal(await E.evaluate(()=>parentMode),false);assert.equal(await E.evaluate(()=>kidsCloudSession),null);
 await E.locator('#pin-login').fill('482619');await E.getByRole('button',{name:'잠금 해제',exact:true}).click();
 await E.locator('#kids-pair-scan151').waitFor({state:'visible'});assert(await E.locator('#kids-pair-photo151').isVisible());
 assert.equal(await E.evaluate(()=>document.querySelector('#parent-settings-top').dataset.settingsPanel),'sync');
 assert(await E.evaluate(()=>kidsCloudSession?.provider==='firebase'&&!kidsFirebasePending154&&!kidsAutoDevice()));
 assert.equal(await E.evaluate(()=>state.stars),5);assert.equal(writes,eWrites);
 await E.getByRole('button',{name:'아이 화면으로',exact:true}).click();assert(!await E.locator('#kids-pair-scan151').count());
 const F=await page(390,6);await parent(F);await F.locator('#kids-cloud-google-prepare148').click();await F.locator('#kids-cloud-google148').waitFor({state:'visible'});await F.evaluate(()=>window.fixturePopupHide=true);await F.locator('#kids-cloud-google148').click();await F.waitForFunction(()=>!kidsCloudBusy);
 await F.evaluate(()=>kidsFirebasePending154.until=Date.now()-1);
 await F.getByRole('button',{name:'부모 PIN 다시 입력'}).click();await F.locator('#pin-login').fill('482619');await F.getByRole('button',{name:'잠금 해제',exact:true}).click();await F.getByRole('button',{name:'부모 설정',exact:true}).click();await F.locator('[data-settings-tab130=sync]').click();
 assert(await F.locator('#kids-pair-scan151').isHidden());assert.equal(await F.evaluate(()=>kidsCloudSession),null);assert.equal(writes,eWrites);
 const G=await page(360,8);await parent(G);await G.locator('#kids-cloud-google-prepare148').click();await G.locator('#kids-cloud-google148').waitFor({state:'visible'});await G.evaluate(()=>window.fixturePopupExit=true);await G.locator('#kids-cloud-google148').click();await G.waitForFunction(()=>!kidsCloudBusy);
 assert.equal(await G.evaluate(()=>kidsCloudSession),null);assert.equal(await G.evaluate(()=>kidsFirebaseRuntime148.auth.currentUser),null);assert.equal(await G.evaluate(()=>kidsFirebasePending154),null);assert.equal(writes,eWrites);
 console.log('MOBILE_OAUTH154',JSON.stringify({visibilityLockPreserved:true,pendingMemoryOnly:true,wrongPinBlocked:true,rightPinDirectQr:true,photoVisible:true,expiredBlocked:true,voluntaryExitBlocked:true,serverWrites:0,profilePreserved:true}));

 // Two separate tablet backups; parent phone must not become the source.
 const M=await page(360,17);await parent(M);await login(M);
 const phoneBefore=await M.evaluate(()=>({family:kidsCloudFingerprint(kidsCloudLocal()),pin:localStorage.getItem(parentLockKey)}));
 const backups=await M.evaluate(async()=>{
  const x=familyBackupLatest(),y=JSON.parse(JSON.stringify(x));
  x.profiles.primary.stars=71;x.profiles.secondary.stars=2;y.profiles.primary.stars=3;y.profiles.secondary.stars=82;
  x.auxiliary=[['learning-draft-v1:primary:fixture155',JSON.stringify({answer:'first pending'})],['learning-draft-v1:secondary:fixture155',JSON.stringify({answer:'old secondary'})]];
  y.auxiliary=[['learning-draft-v1:primary:fixture155',JSON.stringify({answer:'old primary'})],['learning-draft-v1:secondary:fixture155',JSON.stringify({answer:'second pending'})]];
  return [await makePortableFamily148(x),await makePortableFamily148(y)];
 });
 const putBackup=async(id,data)=>M.locator(id).setInputFiles({name:'fixture-family.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
 const bad=JSON.parse(JSON.stringify(backups[0]));bad.profiles.primary.stars=1000;
 await putBackup('#kids-link-primary155',bad);await putBackup('#kids-link-secondary155',backups[1]);
 await M.locator('#kids-link-preview155').click();await M.waitForFunction(()=>!kidsCloudBusy);
 assert(await M.locator('#kids-link-upload155').isDisabled());assert.equal(writes,0);
 await putBackup('#kids-link-primary155',backups[0]);await M.locator('#kids-link-preview155').click();await M.waitForFunction(()=>!kidsCloudBusy);
 assert(await M.locator('#kids-link-summary155').isVisible());assert.equal(writes,0);assert(await M.locator('#kids-link-upload155').isEnabled());
 assert(await M.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await M.locator('#kids-link-upload155').click();await M.waitForFunction(()=>!kidsCloudBusy);
 assert.match(await M.locator('#kids-link-import-status155').innerText(),/저장·재조회 완료/);
 const merged=await M.evaluate(async()=>{const x=await cloudDownload(kidsCloudTransport(kidsCloudSession));return {stars:[x.data.profiles.primary.stars,x.data.profiles.secondary.stars],aux:x.data.auxiliary}});
 assert.deepEqual(merged.stars,[71,82]);assert.deepEqual(merged.aux.map(x=>JSON.parse(x[1]).answer),['first pending','second pending']);
 assert.deepEqual(await M.evaluate(()=>({family:kidsCloudFingerprint(kidsCloudLocal()),pin:localStorage.getItem(parentLockKey)})),phoneBefore);
 await M.getByRole('button',{name:'연결 기기 확인·해제'}).click();await M.waitForFunction(()=>document.querySelector('#kids-link-server155').textContent.includes('가족 서버 최근 저장'));
 assert.match(await M.locator('#kids-link-roster155').innerText(),/첫째: 미연결.*둘째: 미연결/);
 assert.match(await M.locator('#kids-link-record155').innerText(),/서버 저장 확인/);
 const savedWrites=writes;await M.locator('#kids-link-preview155').click();await M.waitForFunction(()=>!kidsCloudBusy);
 assert(await M.locator('#kids-link-upload155').isDisabled());assert.equal(writes,savedWrites);
 for(const [i,profile] of ['primary','secondary'].entries()){
  const T=await page(360,0);
  await Promise.all([T.waitForNavigation({waitUntil:'domcontentloaded'}),T.evaluate(data=>{replaceFamily(data);location.reload()},backups[i])]);
  await parent(T);await T.getByRole('button',{name:'아이 기기 연결코드 만들기'}).click();await T.locator('#kids-pair-code150').waitFor({state:'visible'});
  const pinBefore=await T.evaluate(()=>localStorage.getItem(parentLockKey)),code=await T.locator('#kids-pair-code150').inputValue();
  await M.locator('#kids-pair-input150').fill(code);await M.locator('#kids-pair-profile150').selectOption(profile);await M.getByRole('button',{name:'가족 기기 승인',exact:true}).click();await M.waitForFunction(()=>!kidsCloudBusy);
  assert.match(await M.locator('#kids-pair-status150').innerText(),/승인 완료/);
  await T.getByRole('button',{name:'부모 승인 확인'}).click();await T.waitForFunction(()=>kidsCloudSession?.familyUid);
  await T.locator('#kids-cloud-auto-opt130').check();await T.locator('#kids-cloud-sync').click();await T.locator('#kids-cloud-conflict').waitFor({state:'visible'});
  assert.match(await T.locator('#kids-cloud-conflict-help146').innerText(),/정확히 일치/);
  await Promise.all([T.waitForNavigation({waitUntil:'domcontentloaded'}),T.locator('#kids-cloud-choose-server').click()]);
  await T.waitForFunction(()=>kidsAutoReady()&&activeProfile===kidsAutoDevice().session.profile);
  await T.evaluate(()=>kidsAutoCancelTimer());
  const after=await T.evaluate(()=>({stars:[committedProfile('primary').stars,committedProfile('secondary').stars],aux:familyBackupLatest().auxiliary.map(x=>JSON.parse(x[1]).answer),pin:localStorage.getItem(parentLockKey)}));
  assert.deepEqual(after.stars,[71,82]);assert.deepEqual(after.aux,['first pending','second pending']);assert.equal(after.pin,pinBefore);
  await T.context().close();
 }
 await M.getByRole('button',{name:'연결 기기 확인·해제'}).click();await M.waitForFunction(()=>document.querySelector('#kids-link-roster155').textContent.includes('첫째: 1대 승인됨')&&document.querySelector('#kids-link-roster155').textContent.includes('둘째: 1대 승인됨'));
 // Previous confirmed baseline with a missing server head must never seed.
 await M.evaluate(async()=>{const h=await kidsCloudTransport(kidsCloudSession).head();kidsCloudSetBaseline(kidsCloudSession.id,h.revision,h.manifest)});
 rows.clear();const missingWrites=writes;await M.locator('#kids-link-preview155').click();await M.waitForFunction(()=>!kidsCloudBusy);assert(await M.locator('#kids-link-upload155').isDisabled());assert.match(await M.locator('#kids-link-import-status155').innerText(),/기존 서버 연결 기록/);assert.equal(writes,missingWrites);
 // Clean only this synthetic fixture to retain the old independent test.
 await M.context().close();rows.clear();writes=0;
 console.log('FAMILY_LINK155',JSON.stringify({twoChildSources:true,draftsPreserved:true,phoneUnchanged:true,pinUnchanged:true,tamperedBlocked:true,previewWrites:0,nonemptyHeadBlocked:true,serverReadback:true,rosterVisible:true,twoTabletsLinked:true,mobile360:true}));
 const A=await page(800,7);await parent(A);
 assert(await A.locator('#kids-pair-entry153').isVisible());assert(await A.locator('#kids-pair-parent-guide153').isVisible());assert(await A.locator('#kids-pair-scan151').isHidden());
 assert.match(await A.locator('#kids-pair-parent-hint153').innerText(),/PIN과 Google 계정은 다릅니다/);
 await A.locator('#kids-pair-entry153').click();assert.equal(await A.evaluate(()=>document.activeElement.id),'kids-cloud-google-prepare148');assert.equal(writes,0);assert.equal(await A.evaluate(()=>kidsCloudSession),null);
 await login(A);assert.equal(writes,0);assert(await A.locator('#kids-pair-parent-guide153').isHidden());assert(await A.locator('#kids-pair-scan151').isVisible());
 await A.locator('#kids-pair-entry153').click();assert.equal(await A.evaluate(()=>document.activeElement.id),'kids-pair-scan151');await A.locator('#kids-cloud-auto-opt130').check();const backup=A.waitForEvent('download');await A.locator('#kids-cloud-sync').click();const file=await backup;assert.equal(writes,0);await A.locator('#kids-cloud-backup150').setInputFiles(await file.path());await A.locator('#kids-cloud-sync').click();await A.waitForFunction(()=>kidsAutoReady());await A.evaluate(()=>kidsAutoCancelTimer());assert(await A.evaluate(()=>!(/token|refresh|password/.test(localStorage.getItem(kidsCloudDeviceKey)))));const initWrites=writes;
 const B=await page(360,1);await parent(B);await login(B);await B.locator('#kids-cloud-sync').click();await B.locator('#kids-cloud-conflict').waitFor({state:'visible'});assert.equal(writes,initWrites);assert.equal(await B.evaluate(()=>state.stars),1);await B.locator('#kids-cloud-auto-opt130').check();await Promise.all([B.waitForNavigation({waitUntil:'domcontentloaded'}),B.locator('#kids-cloud-restore').click()]);await B.waitForFunction(()=>state.stars===7&&kidsAutoReady());await B.evaluate(()=>kidsAutoCancelTimer());
 await A.evaluate(async()=>{state.stars=9;save();kidsAutoCancelTimer();await kidsAutoTick()});await B.evaluate(()=>kidsAutoCancelTimer());await Promise.all([B.waitForNavigation({waitUntil:'domcontentloaded'}),B.evaluate(()=>{kidsAutoTick()})]);await B.waitForFunction(()=>state.stars===9&&kidsAutoReady());await B.evaluate(()=>kidsAutoCancelTimer());assert.equal(await B.evaluate(()=>state.stars),9);assert.equal(await B.evaluate(()=>activeProfile),'primary');
 await A.evaluate(()=>kidsAutoCancelTimer());const before=writes;await A.evaluate(async()=>{await kidsAutoTick();kidsAutoCancelTimer()});assert.equal(writes,before);const C=await page(360,2);await parent(C);assert(await C.locator('#kids-pair-parent-guide153').isVisible());assert(await C.locator('#kids-pair-child150').isVisible());assert(await C.locator('#kids-pair-scan151').isHidden());assert(await C.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await C.getByRole('button',{name:'아이 기기 연결코드 만들기'}).click();await C.waitForFunction(()=>document.querySelector('#kids-pair-code150').value.startsWith('K150.'));const code=await C.locator('#kids-pair-code150').inputValue();assert(await C.locator('#kids-pair-qr150 svg').count());assert.equal(await C.evaluate(()=>kidsCloudSession),null);const qrPng=await C.locator('#kids-pair-qr150 svg').screenshot();assert((await C.locator('#kids-pair-qr150 svg').boundingBox()).width>=240);
 await A.evaluate(()=>{window.BarcodeDetector=class{async detect(){return []}}});
 // Camera image remains local; native detector deliberately returns no match.
 // Actual JSQR decodes an image and a simulated rear-camera video frame.
 await A.locator('#kids-pair-photo151').setInputFiles({name:'synthetic-qr.png',mimeType:'image/png',buffer:qrPng});
 await A.waitForFunction(expected=>document.querySelector('#kids-pair-input150').value===expected,code);
 assert(await A.locator('#kids-pair-status150').innerText().then(x=>x.includes('QR 인식 성공')));
 await A.locator('#kids-pair-input150').fill('');
 await A.evaluate(async b64=>{const i=new Image();i.src='data:image/png;base64,'+b64;await i.decode();const c=document.createElement('canvas');c.width=640;c.height=480;const ctx=c.getContext('2d');function draw(){ctx.fillStyle='#dedede';ctx.fillRect(0,0,640,480);ctx.save();ctx.translate(320,240);ctx.rotate(0.12);ctx.drawImage(i,-95,-95,190,190);ctx.restore()}draw();const stream=c.captureStream(10),timer=setInterval(draw,100);window.__qrSyntheticStream=stream;window.__qrSyntheticTimer=timer;Object.defineProperty(navigator.mediaDevices,'getUserMedia',{configurable:true,value:async()=>stream})},qrPng.toString('base64'));
 await A.getByRole('button',{name:'QR 읽기',exact:true}).click();
 await A.waitForFunction(expected=>document.querySelector('#kids-pair-input150').value===expected,code,{timeout:12000});
 await A.waitForFunction(()=>window.__qrSyntheticStream.getTracks().every(t=>t.readyState==='ended'));
 await A.evaluate(()=>clearInterval(window.__qrSyntheticTimer));
 assert(await A.locator('#kids-pair-camera151').isHidden());
 // Non-pair QR / external URL never auto-selects or triggers approval.
 assert(await A.evaluate(()=>kidsPairCodeFromQr151('https://example.com')===null));
 await A.locator('#kids-pair-profile150').selectOption('secondary');await A.getByRole('button',{name:'가족 기기 승인',exact:true}).click();await A.waitForFunction(()=>document.querySelector('#kids-pair-status150').textContent.includes('승인 완료'));const pairWrites=writes;await A.locator('#kids-pair-input150').fill(code);await A.getByRole('button',{name:'가족 기기 승인',exact:true}).click();await A.waitForFunction(()=>!kidsCloudBusy);assert.match(await A.locator('#kids-pair-status150').innerText(),/이미 승인 완료/);assert.equal(writes,pairWrites);await C.getByRole('button',{name:'부모 승인 확인'}).click();await C.waitForFunction(()=>kidsCloudSession?.profile==='secondary');assert(await C.locator('#kids-pair-scan151').isHidden());assert.match(await C.locator('#kids-pair-parent-hint153').innerText(),/승인된 아이 학습 기기/);assert(await C.locator('#kids-pair-parent-login153').isHidden());await C.locator('#kids-cloud-auto-opt130').check();await C.locator('#kids-cloud-sync').click();await C.locator('#kids-cloud-conflict').waitFor({state:'visible'});await Promise.all([C.waitForNavigation({waitUntil:'domcontentloaded'}),C.locator('#kids-cloud-restore').click()]);await C.waitForFunction(()=>activeProfile==='secondary'&&kidsAutoReady());assert(await C.evaluate(()=>profileFromRaw('primary',localStorage.getItem(profileKey('primary'))).stars===9));await C.evaluate(()=>kidsAutoCancelTimer());await A.getByRole('button',{name:'연결 기기 확인·해제'}).click();await A.getByRole('button',{name:'둘째 기기 · 연결 해제'}).click();await A.waitForFunction(()=>document.querySelector('#kids-pair-status150').textContent.includes('해제 완료'));await C.reload();await C.waitForTimeout(800);assert.equal(await C.evaluate(()=>kidsAutoReady()),false);const D=await page(360,3);await parent(D);const legacyWrites=writes;await D.evaluate(()=>{kidsCloudSession={id:'synthetic-legacy',expires:Date.now()+600000,token:'synthetic'};kidsCloudStatus('이전 서버 연결')});assert(await D.locator('#kids-pair-entry153').isVisible());assert(await D.locator('#kids-pair-scan151').isHidden());assert.match(await D.locator('#kids-pair-parent-hint153').innerText(),/이전 이메일 서버/);assert(await D.locator('#kids-pair-parent-login153').isHidden());await D.locator('#kids-pair-entry153').click();assert.equal(await D.evaluate(()=>kidsCloudSession.id),'synthetic-legacy');assert.equal(writes,legacyWrites);assert.deepEqual(errors,[]);console.log('FIREBASE_RUNTIME148_BROWSER',JSON.stringify({pc:800,mobile:360,parentQrEntry:true,legacyGuide:true,childRoleGuide:true,googleSynthetic:true,firstBackup:true,conflictHold:true,restore:true,automaticReload:true,unchangedWrites:0,anonymousPair:true,qr:true,photoQr:true,cameraSoftwareFallback:true,cameraStopped:true,approvedProfile:true,revocation:true,externalBlocked:external}));
}finally{await browser.close();await new Promise(r=>server.close(r))}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
