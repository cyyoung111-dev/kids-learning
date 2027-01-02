// Automatic sync is disabled by default. A parent must first verify a common
// baseline, then consent to retain this device's account session.
const kidsCloudDeviceKey='learning-cloud-device-v1';
function kidsAutoIsFirebase148(s){return s?.provider==='firebase'}
let kidsAutoPhase156={generation:null,phase:'off'};
let kidsAutoTimer=null,kidsAutoLast=0,kidsAutoBusy=false,kidsAutoNotice='자동 동기화 꺼짐',kidsAutoPresence=false,kidsAutoBlockedGeneration=null,kidsAutoRetryAt=0,kidsAutoFailures=0,kidsAutoQueued=false,kidsAutoRemoteWaiting=false;
const kidsAutoPresenceName='kids-learning-app-presence-v1';
function kidsAutoDevice(){try{const d=JSON.parse(localStorage.getItem(kidsCloudDeviceKey)||'null');if(typeof kidsFirebaseValidDescriptor148==='function'&&kidsFirebaseValidDescriptor148(d?.session)&&d.project===kidsFirebaseProject148&&typeof d.generation==='string'){const live=kidsFirebaseSession148();return {...d,session:live?.id===d.session.id?live:{...d.session,expires:0}}}if(d?.project===kidsCloudProject&&typeof d.generation==='string'&&typeof d.session?.id==='string'&&typeof d.session.token==='string'&&typeof d.session.refresh==='string'&&Number.isFinite(d.session.expires))return d}catch{}return null}
function kidsAutoAuthPaused(d=kidsAutoDevice()){return !!d&&(d.authRequired===true||d.generation===kidsAutoBlockedGeneration)}
function kidsAutoReady(){const d=kidsAutoDevice();return !!d&&!kidsAutoAuthPaused(d)&&(!kidsAutoIsFirebase148(d.session)||kidsCloudActive148(d.session))}
function kidsAutoSameBinding148(a,b){return !!a&&!!b&&a.id===b.id&&(kidsAutoIsFirebase148(a)||kidsAutoIsFirebase148(b)?kidsAutoIsFirebase148(a)&&kidsAutoIsFirebase148(b)&&a.epoch===b.epoch&&kidsCloudActive148(a):a.token===b.token)}
function kidsAutoResetRetry(){kidsAutoRetryAt=0;kidsAutoFailures=0}
function kidsAutoPauseAuth(d){
 const current=kidsAutoDevice();
 if(!current||current.generation!==d.generation||!kidsAutoSameBinding148(current.session,d.session))return false;
 // Retain consent and baseline, but remove unusable credentials. A storage
 // failure also blocks retries in this tab without touching learning data.
 kidsAutoBlockedGeneration=d.generation;kidsAutoCancelTimer();kidsAutoResetRetry();
 try{localStorage.setItem(kidsCloudDeviceKey,JSON.stringify({...current,authRequired:true,session:kidsAutoIsFirebase148(d.session)?kidsFirebaseDescriptor148(d.session.uid):{id:d.session.id,token:'',refresh:'',expires:0}}))}catch{}
 kidsCloudSession=null;kidsCloudStatus('부모 계정이 만료되었습니다. 다시 로그인해 주세요.');return true
}
function kidsAutoStore(session){if(kidsAutoIsFirebase148(session))return kidsAutoStoreFirebase148(session);if(!session?.refresh)throw Error('refresh unavailable');const old=kidsAutoDevice();localStorage.setItem(kidsCloudDeviceKey,JSON.stringify({project:kidsCloudProject,generation:old?.session.id===session.id&&!kidsAutoAuthPaused(old)?old.generation:crypto.randomUUID(),session}));const saved=kidsAutoDevice();if(saved?.session.id!==session.id||saved.session.token!==session.token||saved.session.refresh!==session.refresh||saved.authRequired)throw Error('device storage failed');kidsAutoBlockedGeneration=null;kidsAutoResetRetry()}
async function kidsAutoStoreFirebase148(session){const old=kidsAutoDevice();if(old&&old.project!==kidsFirebaseProject148)throw Error('legacy session active');await kidsFirebaseRemember148(session);try{if(kidsCloudSession!==session||!kidsCloudActive148(session))throw Error('source changed');const now=kidsAutoDevice();if(now&&(old?.generation!==now.generation||now.session.id!==session.id))throw Error('source changed');const generation=old?.session.id===session.id&&!kidsAutoAuthPaused(old)?old.generation:crypto.randomUUID();localStorage.setItem(kidsCloudDeviceKey,JSON.stringify({project:kidsFirebaseProject148,generation,session:kidsFirebaseDescriptor148(session.uid)}));const saved=kidsAutoDevice();if(saved?.generation!==generation||!kidsAutoSameBinding148(saved.session,session))throw Error('device storage failed');kidsAutoBlockedGeneration=null;kidsAutoResetRetry()}catch(e){await kidsFirebaseForget148();throw e}}
function kidsAutoForget(){const device=kidsAutoDevice();localStorage.removeItem(kidsCloudDeviceKey);if(localStorage.getItem(kidsCloudDeviceKey)!==null)throw Error('device still linked');kidsAutoCancelTimer();kidsAutoBlockedGeneration=null;kidsAutoResetRetry();kidsAutoRemoteWaiting=false;kidsAutoNotice='자동 동기화 꺼짐';kidsAutoPhase156={generation:null,phase:'off'};if(kidsAutoIsFirebase148(device?.session))return kidsFirebaseForget148()}
function kidsAutoStatus(msg,phase){if(phase!==undefined)kidsAutoPhase156={generation:kidsAutoDevice()?.generation??null,phase};kidsAutoNotice=msg;const e=$('kids-cloud-auto-status');if(e)e.textContent=msg;const b=$('kids-cloud-auto');if(b){b.textContent=kidsAutoDevice()?'기기 자동 동기화 중지':'기기 자동 동기화 시작';b.disabled=kidsCloudBusy||kidsAutoBusy}const home=$('kids-cloud-child-status');if(home){home.hidden=!kidsAutoDevice();home.textContent=msg}if(typeof kidsCloudGuide130==='function')kidsCloudGuide130()}
// Read-only child screens only. Never apply a remote snapshot during a form,
// live question, pending result, parent mode, recognition or another open tab.
const kidsAutoResumeRouteKey='learning-auto-resume-route-v76';
function kidsAutoIdleMarkup(route){
 if(!['unit','review'].includes(route))return '';
 return '<span id="kids-cloud-idle-home" data-sync-route="'+route+'" hidden></span><p id="kids-cloud-child-status" class="muted cloud-child-status" role="status" hidden></p>'
}
function kidsAutoSafeRoute(){
 const marker=$('kids-cloud-idle-home'),route=marker?.dataset?.syncRoute||'home';
 return !parentMode&&marker&&['home','unit','review'].includes(route)&&!current&&!practiceSession&&!draftGroups.length&&!activeRecognition&&!document.hidden&&document.activeElement?.tagName!=='INPUT'&&document.activeElement?.tagName!=='TEXTAREA'?route:null
}
function kidsAutoSafeHome(){return !!kidsAutoSafeRoute()}
function kidsAutoResumeRoute(){try{const route=sessionStorage.getItem(kidsAutoResumeRouteKey);sessionStorage.removeItem(kidsAutoResumeRouteKey);return ['unit','review'].includes(route)?route:null}catch{return null}}
function kidsAutoReloadSafeRoute(){
 const route=kidsAutoSafeRoute();
 try{if(['unit','review'].includes(route))sessionStorage.setItem(kidsAutoResumeRouteKey,route);else sessionStorage.removeItem(kidsAutoResumeRouteKey)}catch{}
 location.reload()
}
function kidsAutoIdleEntered(){
 kidsAutoStatus(kidsAutoNotice);
 if(kidsAutoReady())kidsAutoSchedule(kidsAutoRemoteWaiting||kidsAutoTimer!==null?500:Math.max(500,3000-(Date.now()-kidsAutoLast)))
}
async function kidsAutoNoOtherTab(){try{if(!kidsAutoPresence||!navigator.locks?.query)return false;const q=await navigator.locks.query();return q.held.filter(x=>x.name===kidsAutoPresenceName).length===1&&!q.pending.some(x=>x.name===kidsAutoPresenceName)}catch{return false}}
async function kidsAutoRenew(session,fetcher=fetch){
 if(kidsAutoIsFirebase148(session)){if(!kidsCloudActive148(session))throw Error('reauth');return session}
 if(session.expires>Date.now()+15000)return session;
 const r=await fetcher(kidsCloudProject+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:kidsCloudPublicKey,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:session.refresh}),cache:'no-store'});
 if(!r.ok){const err=Error(r.status===401||r.status===400?'reauth':'refresh failed');err.status=r.status;throw err}
 const x=await r.json();if(x?.user?.id!==session.id||!x.access_token||!x.refresh_token)throw Error('reauth');
 return {id:session.id,token:x.access_token,refresh:x.refresh_token,expires:Date.now()+Math.max(0,(Number(x.expires_in)||0)-30)*1000}
}
async function kidsAutoToggle(){
 if(!parentOnly()||kidsAutoBusy||kidsCloudBusy)return;
 if(kidsAutoDevice()){try{await kidsAutoForget();kidsAutoStatus('자동 동기화 중지 · 현재 로그인과 서버 복사본 유지','off')}catch{kidsAutoStatus('자동 동기화 중지를 확인하지 못했습니다. 기기 저장소를 확인하세요.','error')}return}
 if(!kidsCloudCanRemember148(kidsCloudSession)){kidsAutoStatus('부모 계정으로 다시 로그인해 주세요.','auth');return}
 if(!navigator.locks){kidsAutoStatus('이 브라우저는 자동 동기화 보호 기능을 지원하지 않습니다. 수동 동기화를 이용하세요.','error');return}
 kidsAutoBusy=true;kidsAutoStatus('기기 연결 확인 중','checking');
 try{
  const session=kidsCloudSession,t=kidsCloudTransport(session),local=kidsCloudLocal(),finger=kidsCloudFingerprint(local);
  const manifest=cloudManifest((await prepareSegmented(local)).entries),remote=await t.head(),baseline=kidsCloudReadBaseline(session.id);
  if(!parentMode||kidsCloudSession!==session||kidsCloudFingerprint(kidsCloudLocal())!==finger)throw Error('source changed');
  if(!baseline||!remote||baseline.revision!==remote.revision||!cloudSameManifest(manifest,remote.manifest)||!cloudSameManifest(baseline.manifest,manifest)){kidsAutoStatus('먼저 기록 비교·동기화로 두 기록을 일치시켜 주세요.','first_sync');return}
  if(!confirm(kidsAutoIsFirebase148(session)?'이 가족 전용 기기에서 Google 로그인을 유지하고 기록을 자동 동기화할까요? Google 로그인 상태는 브라우저에 보관되며 PIN 암호화 대상이 아닙니다. 다른 기기와 동시 수정된 기록은 함부로 덮어쓰지 않습니다.':'이 기기에서 부모 계정 연결을 유지하고 학습 기록을 자동으로 전송·가져올까요? 다른 기기와 동시 수정된 기록은 덮어쓰지 않고 중지합니다. 비밀번호는 보관하지 않지만 로그인 토큰은 이 브라우저에 평문으로 보관되며 PIN 암호화 대상이 아닙니다. 가족 전용 기기에서만 연결하세요.')){kidsAutoStatus('자동 동기화 시작 취소','off');return}
  if(!parentMode||kidsCloudSession!==session||kidsCloudFingerprint(kidsCloudLocal())!==finger)throw Error('source changed');
  await kidsAutoStore(session);kidsAutoStatus('자동 동기화 켜짐','ready')
 }catch{kidsAutoStatus('자동 연결 확인 실패. 수동 동기화를 먼저 확인해 주세요.','error')}
 finally{kidsAutoBusy=false;kidsAutoStatus(kidsAutoNotice);kidsAutoSchedule()}
}
function kidsAutoCancelTimer(){clearTimeout(kidsAutoTimer);kidsAutoTimer=null;kidsAutoQueued=false}
// Committed changes that occur during a sync get a single trailing attempt;
// do not drop them merely because the previous synchronization is still busy.
function kidsAutoSchedule(delay=4000){
 if(!kidsAutoReady())return;
 if(kidsAutoBusy){kidsAutoQueued=true;return}
 clearTimeout(kidsAutoTimer);kidsAutoTimer=setTimeout(()=>{kidsAutoTimer=null;kidsAutoTick()},Math.max(delay,kidsAutoRetryAt-Date.now()))
}
function kidsAutoDataChanged(){if(typeof kids156RecordChanged==='function')kids156RecordChanged();if(!kidsAutoReady())return;if(Date.now()>=kidsAutoRetryAt&&!['conflict','first_sync'].includes(kidsAutoPhase156.phase))kidsAutoStatus('☁️ 기기에 저장됨 · 서버 동기화 대기','pending');kidsAutoSchedule()}
async function kidsAutoTick(){
 if(!kidsAutoReady()||Date.now()<kidsAutoRetryAt||document.hidden||navigator.onLine===false||!navigator.locks)return;
 if(kidsAutoBusy){kidsAutoQueued=true;return}
 if(kidsCloudBusy){kidsAutoSchedule();return}
 clearTimeout(kidsAutoTimer);kidsAutoTimer=null;
 try{await navigator.locks.request('kids-learning-cloud-device-sync-v1',{ifAvailable:true},async lock=>{
  if(!lock||kidsAutoBusy||kidsCloudBusy)return;const d=kidsAutoDevice();if(!d||kidsAutoAuthPaused(d)||Date.now()<kidsAutoRetryAt)return;kidsAutoBusy=true;kidsCloudBusy=true;kidsAutoLast=Date.now();
  let attempted=d;
  try{
   const session=await kidsAutoRenew(d.session);
   if(kidsAutoDevice()?.generation!==d.generation||!kidsAutoSameBinding148(kidsAutoDevice()?.session,d.session))return;
   if(session!==d.session){await kidsAutoStore(session);attempted=kidsAutoDevice()}kidsCloudSession=session;
   const t=kidsCloudTransport(session),baseline=kidsCloudReadBaseline(session.id),local=kidsCloudLocal(),finger=kidsCloudFingerprint(local);
   const assert=()=>{if(document.hidden||kidsAutoDevice()?.generation!==d.generation||!kidsAutoSameBinding148(kidsAutoDevice()?.session,session)||kidsCloudFingerprint(kidsCloudLocal())!==finger)throw Error('source changed')};
   const m=cloudManifest((await prepareSegmented(local)).entries),remote=await t.head();assert();
   if(!baseline){kidsAutoResetRetry();kidsAutoStatus('부모 모드에서 첫 동기화가 필요해요.','first_sync');return}
   const choice=cloudReconcile(m,remote,baseline);
   if(choice==='identical'){kidsAutoRemoteWaiting=false;kidsAutoResetRetry();if(remote.revision!==baseline.revision||!cloudSameManifest(m,baseline.manifest)||typeof kids155Refresh==='function')kidsCloudSetBaseline(session.id,remote.revision,m);kidsAutoStatus('☁️ 기기 기록 동기화 완료','verified');return}
   if(choice==='upload'){kidsAutoRemoteWaiting=false;const r=await cloudUpload(t,local,remote.revision,assert);kidsAutoResetRetry();if(kidsAutoDevice()?.generation===d.generation)kidsCloudSetBaseline(session.id,r.revision,m);kidsAutoStatus('☁️ 새 학습 기록 저장 확인','verified');return}
   if(choice==='download'){
    if(!kidsAutoSafeHome()||!(await kidsAutoNoOtherTab())){kidsAutoRemoteWaiting=true;kidsAutoResetRetry();kidsAutoStatus('☁️ 다른 기기 기록이 있어요. 학습 홈에서 또는 단원·복습 목록에서 적용됩니다.','remote_wait');return}
    const copy=await cloudDownload(t);const h=await t.head();assert();if(!kidsAutoSafeHome()||!copy||h?.revision!==copy.revision||!(await kidsAutoNoOtherTab()))throw Error('source changed');assert();kidsAutoResetRetry();
    if(typeof replaceFamilyPrepared==='function')await replaceFamilyPrepared(copy.data,async staged=>{assert();if(!kidsAutoSafeHome())throw Error('source changed');if(staged){const current=await t.head();assert();if(current?.revision!==copy.revision||!kidsAutoSafeHome()||!(await kidsAutoNoOtherTab()))throw Error('source changed');assert()}});else replaceFamily(copy.data);try{kidsCloudSetBaseline(session.id,copy.revision,copy.manifest)}catch{}kidsAutoRemoteWaiting=false;kidsAutoReloadSafeRoute();return
   }
   if(choice==='conflict'){
    const copy=await cloudDownload(t);assert();if(!copy||copy.revision!==remote.revision)throw Error('source changed');
    const plan=cloudOwnerMergePlan(baseline.manifest,m,copy.manifest);
    if(plan.status==='merge'){
     const combined=cloudMergeWholeFamilies(local,copy.data,plan.picked),combinedManifest=cloudManifest((await prepareSegmented(combined)).entries);assert();
     if(cloudSameManifest(combinedManifest,m)){
      // Local already contains both independently edited profiles. Publish
      // only if the exact server revision and local source still match.
      const result=await cloudUpload(t,local,copy.revision,assert);kidsAutoRemoteWaiting=false;kidsAutoResetRetry();if(kidsAutoDevice()?.generation===d.generation)kidsCloudSetBaseline(session.id,result.revision,m);kidsAutoStatus('☁️ 두 자녀 기록 병합·저장 확인','verified');return
     }
     if(!kidsAutoSafeHome()||!(await kidsAutoNoOtherTab())){kidsAutoRemoteWaiting=true;kidsAutoResetRetry();kidsAutoStatus('☁️ 두 자녀 기록을 합칠 수 있어요. 학습 홈에서 또는 단원·복습 목록에서 적용됩니다.','remote_wait');return}
     const h=await t.head();assert();
     if(!kidsAutoSafeHome()||h?.revision!==copy.revision||!(await kidsAutoNoOtherTab()))throw Error('source changed');
     assert();kidsAutoResetRetry();if(typeof replaceFamilyPrepared==='function')await replaceFamilyPrepared(combined,async staged=>{assert();if(!kidsAutoSafeHome())throw Error('source changed');if(staged){const current=await t.head();assert();if(current?.revision!==copy.revision||!kidsAutoSafeHome()||!(await kidsAutoNoOtherTab()))throw Error('source changed');assert()}});else replaceFamily(combined); // recovery journal saves the entire previous local family
     // Retain the old common baseline until the combined family is verified
     // on the server. Reload prevents stale in-memory state after replacement.
     kidsAutoRemoteWaiting=false;kidsAutoReloadSafeRoute();return
    }
   }
   kidsAutoRemoteWaiting=false;kidsAutoResetRetry();kidsAutoStatus('기기와 서버 기록이 달라요. 부모 모드에서 확인해 주세요.','conflict')
  }catch(e){
   if(e?.message==='reauth'||e?.status===401||e?.code==='unauthenticated'||e?.code==='permission-denied'){
    if(kidsAutoPauseAuth(attempted))kidsAutoStatus('부모 계정 로그인이 필요해요. 자동 동기화를 잠시 멈췄습니다.','auth')
   }else if(kidsAutoReady()){
    // Network/server failures must not generate an attempt on every keystroke.
    // A source/revision race is not an authentication failure.
    if(e?.status===429||e?.status>=500||e instanceof TypeError||e?.message==='refresh failed'||['unavailable','deadline-exceeded','resource-exhausted'].includes(e?.code)){
     kidsAutoRetryAt=Date.now()+Math.min(300000,45000*2**Math.min(kidsAutoFailures++,3));kidsAutoSchedule(500)
    }
    kidsAutoStatus('동기화 미확인 · 기기 기록은 유지합니다.','error')
   }
  }
  finally{kidsCloudBusy=false;kidsAutoBusy=false;kidsAutoStatus(kidsAutoNotice);if(kidsAutoAuthPaused())kidsCloudStatus(kidsCloudMessage);const trailing=kidsAutoQueued;kidsAutoQueued=false;if(trailing&&kidsAutoReady()){if(Date.now()>=kidsAutoRetryAt&&!['conflict','first_sync'].includes(kidsAutoPhase156.phase))kidsAutoStatus('☁️ 추가 기록 동기화 대기','pending');kidsAutoSchedule(500)}}
 })}catch{kidsAutoStatus('자동 동기화 보호 장치 확인 실패 · 수동 동기화 가능','error')}
}
async function kidsAutoResumeFirebase148(d){kidsAutoCancelTimer();if(kidsCloudSession&&!kidsAutoIsFirebase148(kidsCloudSession)){kidsCloudSession=null;kidsCloudStatus('Google 기기 연결로 변경되었습니다.')} if(await kidsFirebaseResumeAuto148(d)){kidsAutoStatus('Google 자동 동기화 연결 확인 중','checking');kidsCloudStatus('Google 계정 연결됨');kidsAutoSchedule(500)}else{if(d.session.familyUid)kidsAutoBlockedGeneration=d.generation;if(kidsAutoIsFirebase148(kidsCloudSession))kidsCloudSession=null;kidsAutoStatus('Google 계정 연결을 확인하지 못했어요. 부모 모드에서 다시 연결해 주세요.','auth')}}
if(typeof window!=='undefined'&&window.addEventListener){
 window.addEventListener('load',()=>{if(navigator.locks)navigator.locks.request(kidsAutoPresenceName,{mode:'shared'},()=>{kidsAutoPresence=true;return new Promise(()=>{})}).catch(()=>{});const d=kidsAutoDevice();if(d){if(kidsAutoIsFirebase148(d.session)){kidsAutoResumeFirebase148(d);return}if(kidsAutoAuthPaused(d)){kidsCloudSession=null;kidsAutoStatus('부모 계정 로그인이 필요해요. 자동 동기화를 잠시 멈췄습니다.','auth')}else{kidsCloudSession=d.session;kidsAutoStatus('자동 동기화 연결 확인 중','checking');kidsAutoSchedule(500)}}});
 window.addEventListener('online',()=>kidsAutoSchedule(500));
 window.addEventListener('storage',e=>{if(e.key===kidsCloudDeviceKey){const d=kidsAutoDevice();if(!d){kidsAutoCancelTimer();kidsCloudSession=null;kidsAutoRemoteWaiting=false;kidsAutoStatus('자동 동기화 중지','off')}else if(kidsAutoIsFirebase148(d.session)){kidsAutoResumeFirebase148(d)}else if(kidsAutoAuthPaused(d)){kidsAutoCancelTimer();kidsCloudSession=null;kidsCloudStatus('부모 계정이 만료되었습니다. 다시 로그인해 주세요.');kidsAutoStatus('부모 계정 로그인이 필요해요. 자동 동기화를 잠시 멈췄습니다.','auth')}else{kidsAutoBlockedGeneration=null;kidsAutoResetRetry();kidsCloudSession=d.session;kidsCloudStatus('부모 계정 연결 확인 중');kidsAutoStatus('자동 동기화 연결 확인 중','checking');kidsAutoSchedule(1500)}}else if(e.key===null||journalKey(e.key)){if(typeof kids156RecordChanged==='function')kids156RecordChanged();kidsAutoSchedule()}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)kidsAutoSchedule(500)});
 setInterval(()=>{if(typeof cloudParentReportActive==='function'&&cloudParentReportActive()){if(kidsAutoReady()&&kidsCloudSession?.expires<=Date.now()+15000)kidsAutoTick().then(()=>cloudParentRefresh());else cloudParentRefresh();return}if(kidsAutoReady()&&Date.now()>=kidsAutoRetryAt&&Date.now()-kidsAutoLast>40000)kidsAutoTick()},45000)
}
