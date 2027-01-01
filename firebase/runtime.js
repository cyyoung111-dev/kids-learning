// Candidate web runtime. Firebase's web configuration is intentionally public;
// no admin key, password, refresh token, or family data is in this file.
const kidsFirebaseConfig148=Object.freeze({apiKey:'AIzaSyCQIqF1fHP7BnSHpfr3W_Mw9n51ymT0YMA',authDomain:'kids-learning-family.firebaseapp.com',projectId:'kids-learning-family',appId:'1:867614848556:web:5530a2290ecb42c6290389'});
const kidsFirebaseProject148=kidsFirebaseConfig148.projectId;
let kidsFirebaseRuntime148=null,kidsFirebaseLoad148=null,kidsFirebaseSubject148=null,kidsFirebasePreparation148=false;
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
 if(!parentOnly()||kidsCloudBusy)return;const screen=$('kids-cloud-status');kidsCloudBusy=true;kidsCloudStatus('Google 로그인 준비 중');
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
 if(!parentOnly()||kidsCloudBusy||!kidsFirebasePreparation148||!kidsFirebaseRuntime148)return;const screen=$('kids-cloud-status');kidsCloudBusy=true;showCloudConflict(false);kidsCloudStatus('Google 계정 선택 중');
 try{
  kidsFirebaseGuard148();await kidsFirebaseRuntime148.helper.login({parentGesture:true});const session=kidsFirebaseSession148();
  if(!parentMode||$('kids-cloud-status')!==screen||!session){await kidsFirebaseRuntime148.helper.logout({parentGesture:true});throw Error('source changed')}
  const prior=typeof kidsAutoDevice==='function'?kidsAutoDevice():null;if(prior&&prior.project===kidsFirebaseProject148&&prior.session.id!==session.id){await kidsFirebaseRuntime148.helper.logout({parentGesture:true});throw Error('different family account')}
  kidsCloudSession=session;kidsFirebasePreparation148=false;if(prior&&prior.project===kidsFirebaseProject148&&prior.session.id===session.id&&kidsCloudReadBaseline(session.id)){await kidsAutoStore(session);kidsAutoSchedule(500)}kidsCloudStatus('Google 계정 로그인 완료 · 기록 비교 또는 리포트 보기를 선택하세요.');
 }catch(e){kidsCloudStatus(e?.message==='different family account'?'이 기기는 다른 Google 가족 계정에 연결되어 있어요. 같은 계정으로 로그인해 주세요. 계정을 바꾸려면 먼저 기존 기록을 백업하고 기기 연결을 해제하세요.':e?.code==='auth/popup-blocked'?'로그인 창이 차단되었어요. 브라우저에서 팝업을 허용한 뒤 다시 눌러 주세요.':e?.code==='auth/popup-closed-by-user'?'Google 로그인 취소 · 학습 기록은 유지됩니다.':'Google 로그인 실패 · 기존 학습 기록은 유지됩니다.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
function kidsFirebaseTransport148(session){if(!kidsFirebaseActive148(session))throw Error('reauth');const r=kidsFirebaseRuntime148;return createFirebaseKidsTransport148(createFirebaseSdkPort148({db:r.db,auth:r.auth,sdk:r.dbSdk,uid:session.uid,familyUid:session.familyUid||session.uid}))}
async function kidsFirebaseRemember148(session){if(!kidsFirebaseActive148(session))throw Error('reauth');await kidsFirebaseRuntime148.helper.prepare({remember:true,parentConsent:true});if(!kidsFirebaseActive148(session))throw Error('reauth')}
async function kidsFirebaseForget148(){if(kidsFirebaseRuntime148)await kidsFirebaseRuntime148.helper.prepare({remember:false});kidsFirebasePreparation148=false}
async function kidsFirebaseLogout148(){if(!kidsFirebaseRuntime148)await kidsFirebaseLoadSdk148();const old=kidsFirebaseRuntime148.auth.currentUser?.uid;await kidsFirebaseRuntime148.helper.logout({parentGesture:true});if(old&&typeof kidsPairForget150==='function')kidsPairForget150(old);kidsFirebaseSubject148=null;kidsFirebasePreparation148=false;return true}
async function kidsFirebaseResumeAuto148(d){
 if(!kidsFirebaseValidDescriptor148(d?.session)||d.project!==kidsFirebaseProject148||d.authRequired)return false;
 try{kidsFirebaseGuard148();await kidsFirebaseLoadSdk148();const current=kidsFirebaseSession148();if(!current||current.id!==d.session.id||current.familyUid!==d.session.familyUid||current.profile!==d.session.profile||kidsAutoDevice()?.generation!==d.generation)return false;if(current.familyUid)await kidsPairCheckMember150(current);kidsCloudSession=current;return true}catch{return false}
}
function kidsFirebaseRefreshUI148(){if(typeof kidsPairRefresh150==='function')kidsPairRefresh150();const b=$('kids-cloud-google148'),p=$('kids-cloud-google-prepare148');if(b){b.hidden=!kidsFirebasePreparation148;b.disabled=kidsCloudBusy}if(p){p.hidden=kidsFirebasePreparation148;p.disabled=kidsCloudBusy}}
