// Candidate web runtime. Firebase's web configuration is intentionally public;
// no admin key, password, refresh token, or family data is in this file.
const kidsFirebaseConfig148=Object.freeze({apiKey:'AIzaSyCQIqF1fHP7BnSHpfr3W_Mw9n51ymT0YMA',authDomain:'kids-learning-family.firebaseapp.com',projectId:'kids-learning-family',appId:'1:867614848556:web:5530a2290ecb42c6290389'});
const kidsFirebaseProject148=kidsFirebaseConfig148.projectId;
let kidsFirebaseRuntime148=null,kidsFirebaseLoad148=null,kidsFirebaseSubject148=null,kidsFirebasePreparation148=false;
// Android can background the app while the explicit Google popup is open.
// Retain only a short-lived, in-memory result. Parent PIN remains mandatory.
let kidsFirebaseLoginAttempt154=null,kidsFirebasePending154=null;
function kidsFirebaseNoteParentHide154(){
 const a=kidsFirebaseLoginAttempt154;
 if(a&&parentMode&&$('kids-cloud-status')===a.screen)a.locked=true;
}
function kidsFirebasePrior154(session){
 const prior=typeof kidsAutoDevice==='function'?kidsAutoDevice():null;
 if(prior&&prior.project===kidsFirebaseProject148&&prior.session.id!==session.id)throw Error('different family account');
 return prior
}
function kidsFirebasePendingReady154(){
 const p=kidsFirebasePending154;if(!p)return false;
 try{kidsFirebaseGuard148();kidsFirebasePrior154(p.session);
  if(Date.now()<p.until&&!p.session.familyUid&&!kidsFirebaseRuntime148?.auth.currentUser?.isAnonymous&&kidsFirebaseActive148(p.session))return true
 }catch{}
 kidsFirebasePending154=null;return false
}
async function kidsFirebaseRestoreOptIn154(session,prior){
 if(prior&&prior.project===kidsFirebaseProject148&&prior.session.id===session.id&&kidsCloudReadBaseline(session.id)){
  await kidsAutoStore(session);kidsAutoSchedule(500)
 }
}
function kidsFirebaseResumePending154(){
 if(!parentOnly()||kidsCloudBusy||!kidsFirebasePendingReady154())return false;
 const session=kidsFirebasePending154.session,prior=kidsFirebasePrior154(session);
 kidsFirebasePending154=null;kidsCloudSession=session;kidsFirebasePreparation148=false;
 navigate(settings);parentSettingsJump('kids-cloud-card');kidsCloudStatus('Google 계정 로그인 완료 · QR 읽기로 기기를 연결하세요.');
 if(typeof kidsPairEntry153==='function')kidsPairEntry153();
 kidsFirebaseRestoreOptIn154(session,prior).catch(()=>kidsCloudStatus('Google 로그인 완료 · 자동 동기화는 다시 확인해 주세요.'));
 return true
}
function kidsFirebaseIdentity148(uid){return 'firebase:'+kidsFirebaseProject148+':'+encodeURIComponent(uid)}
function kidsFirebaseDescriptor148(uid){const pair=typeof kidsPairBinding150==='function'?kidsPairBinding150(uid):null;return {provider:'firebase',projectId:kidsFirebaseProject148,uid,id:kidsFirebaseIdentity148(uid),...(pair||{})}}
function kidsFirebaseValidDescriptor148(s){return !!s&&s.provider==='firebase'&&s.projectId===kidsFirebaseProject148&&typeof s.uid==='string'&&s.uid.length>0&&s.uid.length<=128&&!s.uid.includes('/')&&s.id===kidsFirebaseIdentity148(s.uid)&&(s.familyUid===undefined||typeof s.familyUid==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(s.familyUid)&&['primary','secondary'].includes(s.profile))}
function kidsFirebaseSession148(){
 const uid=kidsFirebaseRuntime148?.auth.currentUser?.uid;
 if(!uid||kidsFirebaseRuntime148.auth.currentUser.isAnonymous&&!kidsPairBinding150(uid)){kidsFirebaseSubject148=null;return null}
 if(kidsFirebaseSubject148?.uid!==uid)kidsFirebaseSubject148=Object.freeze({...kidsFirebaseDescriptor148(uid),expires:Number.MAX_SAFE_INTEGER,epoch:crypto.randomUUID()});
 return kidsFirebaseSubject148
}
function kidsFirebaseActive148(s){return kidsFirebaseValidDescriptor148(s)&&kidsFirebaseSession148()===s}
function kidsFirebaseGuard148(){
 const legacy=typeof kidsAutoDevice==='function'&&kidsAutoDevice();
 if(legacy&&legacy.project!==kidsFirebaseProject148||kidsCloudSession&&kidsCloudSession.provider!=='firebase')throw Error('legacy session active');
}
// Only load the SDK when a parent explicitly opens Google setup, or on boot
// when a previously verified device has explicitly opted into persistence.
async function kidsFirebaseLoadSdk148(loader){
 if(kidsFirebaseRuntime148)return kidsFirebaseRuntime148;
 if(kidsFirebaseLoad148)return kidsFirebaseLoad148;
 const load=loader||async function(){const base='https://www.gstatic.com/firebasejs/13.5.0/';return Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')])};
 kidsFirebaseLoad148=(async()=>{
  const [appSdk,authSdk,dbSdk]=await load(),app=appSdk.initializeApp(kidsFirebaseConfig148,'kids-learning-family'),auth=authSdk.getAuth(app),db=dbSdk.getFirestore(app);
  if(typeof auth.authStateReady==='function')await auth.authStateReady();else await new Promise((resolve,reject)=>{let stop;stop=authSdk.onAuthStateChanged(auth,()=>{stop?.();resolve()},reject)});
  const helper=createFirebaseGoogleAuth148({auth,sdk:authSdk,projectId:kidsFirebaseProject148});
  kidsFirebaseRuntime148={auth,db,authSdk,dbSdk,helper};
  helper.subscribe(()=>{
   const current=kidsFirebaseSession148();
   if(kidsCloudSession?.provider==='firebase'&&kidsCloudSession!==current){kidsCloudSession=null;if(typeof kidsAutoCancelTimer==='function')kidsAutoCancelTimer();kidsCloudStatus('Google 계정 연결이 변경되었습니다. 부모 모드에서 다시 확인해 주세요.');}
  });return kidsFirebaseRuntime148
 })();
 try{return await kidsFirebaseLoad148}catch(e){kidsFirebaseLoad148=null;throw e}
}
async function kidsFirebasePrepare148(){
 if(!parentOnly()||kidsCloudBusy)return;if(kidsFirebaseResumePending154())return;const screen=$('kids-cloud-status');kidsCloudBusy=true;kidsCloudStatus('Google 로그인 준비 중');
 try{
  kidsFirebaseGuard148();const r=await kidsFirebaseLoadSdk148();
  if(!parentMode||$('kids-cloud-status')!==screen)throw Error('source changed');
  // A saved SDK session is not a new consent. It may not activate on an
  // unlinked device. Clear the SDK login before offering the Google popup.
  if(r.auth.currentUser&&!kidsFirebaseActive148(kidsCloudSession))await r.helper.logout({parentGesture:true});
  await r.helper.prepare({remember:false});kidsFirebasePreparation148=true;kidsCloudStatus('준비 완료 · Google 계정으로 로그인 버튼을 눌러 주세요.');
 }catch(e){kidsCloudStatus(e?.message==='legacy session active'?'기존 서버 연결이 있어요. 기존 기록을 먼저 백업하고 연결을 해제해 주세요.':'Google 로그인 준비 실패 · 인터넷 또는 설정을 확인해 주세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
async function kidsFirebaseLogin148(){
 if(!parentOnly()||kidsCloudBusy||!kidsFirebasePreparation148||!kidsFirebaseRuntime148)return;
 const screen=$('kids-cloud-status'),attempt={screen,locked:false};kidsFirebaseLoginAttempt154=attempt;kidsFirebasePending154=null;
 kidsCloudBusy=true;showCloudConflict(false);kidsCloudStatus('Google 계정 선택 중');
 let showQr=false;
 try{
  kidsFirebaseGuard148();await kidsFirebaseRuntime148.helper.login({parentGesture:true});const session=kidsFirebaseSession148();
  if(!session){await kidsFirebaseRuntime148.helper.logout({parentGesture:true});throw Error('source changed')}
  let prior;try{prior=kidsFirebasePrior154(session)}catch(e){await kidsFirebaseRuntime148.helper.logout({parentGesture:true});throw e}
  if(!parentMode||$('kids-cloud-status')!==screen){
   if(!attempt.locked||session.familyUid||kidsFirebaseRuntime148.auth.currentUser?.isAnonymous){await kidsFirebaseRuntime148.helper.logout({parentGesture:true});throw Error('source changed')}
   // No application session, token storage, server work or restored parent
   // screen until the parent's subsequent PIN unlock / explicit continuation.
   kidsFirebasePending154={session,until:Date.now()+300000};kidsFirebasePreparation148=false;
   kidsCloudStatus('Google 로그인 완료 · 부모 PIN을 다시 입력하면 QR 읽기로 이어집니다.');
   const note=$('parent-lock-return154');if(note)note.textContent='Google 로그인 완료! 부모 PIN을 다시 입력하면 QR 읽기로 이어집니다.';
   return
  }
  kidsCloudSession=session;kidsFirebasePreparation148=false;await kidsFirebaseRestoreOptIn154(session,prior);
  kidsCloudStatus('Google 계정 로그인 완료 · QR 읽기로 기기를 연결하거나 기록을 비교하세요.');showQr=!session.familyUid
 }catch(e){kidsCloudStatus(e?.message==='different family account'?'이 기기는 다른 Google 가족 계정에 연결되어 있어요. 같은 계정으로 로그인해 주세요. 계정을 바꾸려면 먼저 기존 기록을 백업하고 기기 연결을 해제하세요.':e?.code==='auth/popup-blocked'?'로그인 창이 차단되었어요. 브라우저에서 팝업을 허용한 뒤 다시 눌러 주세요.':e?.code==='auth/popup-closed-by-user'?'Google 로그인 취소 · 학습 기록은 유지됩니다.':'Google 로그인 실패 · 기존 학습 기록은 유지됩니다.')}
 finally{kidsFirebaseLoginAttempt154=null;kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage);if(showQr&&typeof kidsPairEntry153==='function')kidsPairEntry153()}
}
function kidsFirebaseTransport148(session){if(!kidsFirebaseActive148(session))throw Error('reauth');const r=kidsFirebaseRuntime148;return createFirebaseKidsTransport148(createFirebaseSdkPort148({db:r.db,auth:r.auth,sdk:r.dbSdk,uid:session.uid,familyUid:session.familyUid||session.uid}))}
async function kidsFirebaseRemember148(session){if(!kidsFirebaseActive148(session))throw Error('reauth');await kidsFirebaseRuntime148.helper.prepare({remember:true,parentConsent:true});if(!kidsFirebaseActive148(session))throw Error('reauth')}
async function kidsFirebaseForget148(){if(kidsFirebaseRuntime148)await kidsFirebaseRuntime148.helper.prepare({remember:false});kidsFirebasePreparation148=false}
async function kidsFirebaseLogout148(){kidsFirebasePending154=null;if(!kidsFirebaseRuntime148)await kidsFirebaseLoadSdk148();const old=kidsFirebaseRuntime148.auth.currentUser?.uid;await kidsFirebaseRuntime148.helper.logout({parentGesture:true});if(old&&typeof kidsPairForget150==='function')kidsPairForget150(old);kidsFirebaseSubject148=null;kidsFirebasePreparation148=false;return true}
async function kidsFirebaseResumeAuto148(d){
 if(!kidsFirebaseValidDescriptor148(d?.session)||d.project!==kidsFirebaseProject148||d.authRequired)return false;
 try{kidsFirebaseGuard148();await kidsFirebaseLoadSdk148();const current=kidsFirebaseSession148();if(!current||current.id!==d.session.id||current.familyUid!==d.session.familyUid||current.profile!==d.session.profile||kidsAutoDevice()?.generation!==d.generation)return false;if(current.familyUid)await kidsPairCheckMember150(current);kidsCloudSession=current;return true}catch{return false}
}
function kidsFirebaseRefreshUI148(){if(typeof kidsPairRefresh150==='function')kidsPairRefresh150();const b=$('kids-cloud-google148'),p=$('kids-cloud-google-prepare148'),pending=kidsFirebasePendingReady154();if(b){b.hidden=!kidsFirebasePreparation148||pending;b.disabled=kidsCloudBusy}if(p){p.hidden=kidsFirebasePreparation148||pending;p.disabled=kidsCloudBusy}}
