// Only the dedicated Kids Learning project; public key is intentionally publishable.
// Parent-initiated sync only. No credential, PIN or recovery code goes into a backup.
const kidsCloudProject='https://qrsutzjipwadytsfvaaa.supabase.co';
const kidsCloudPublicKey='sb_publishable_Zh02u1DYpJbWHREo5E9e7Q_yJNDWLsz';
let kidsCloudSession=null,kidsCloudBusy=false,kidsCloudMessage='';
// Email-confirmation links may include short-lived tokens in their fragment.
// Clear them without storing or forwarding them; parent signs in explicitly.
if(typeof window!=='undefined'&&typeof history!=='undefined'&&typeof location.hash==='string'&&/(?:^|[&#])(?:access_token|refresh_token)=/.test(location.hash)){history.replaceState(null,'',location.pathname+location.search)}
function kidsCloudBaselineKey(id){return 'learning-cloud-baseline-v1:'+id}
function kidsCloudReadBaseline(id){try{const raw=localStorage.getItem(kidsCloudBaselineKey(id));if(!raw)return null;const b=JSON.parse(raw);return {revision:b.revision,manifest:cloudManifest(b.manifest)}}catch{return null}}
function kidsCloudSetBaseline(id,revision,manifest){localStorage.setItem(kidsCloudBaselineKey(id),JSON.stringify({revision,manifest:cloudManifest(manifest)}))}
async function kidsCloudAuth(email,password,signup=false,fetcher=fetch){
 if(typeof email!=='string'||!email.includes('@')||typeof password!=='string'||password.length<8)throw Error('invalid credentials');
 const response=await fetcher(kidsCloudProject+'/auth/v1/'+(signup?'signup':'token?grant_type=password'),{method:'POST',headers:{apikey:kidsCloudPublicKey,'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),password}),cache:'no-store'});
 if(!response.ok)throw Error('auth failed');
 const obj=await response.json();
 // A signup which needs confirmation does not create a usable app session.
 if(signup&&!obj.access_token)return null;
 if(typeof obj.access_token!=='string'||typeof obj.user?.id!=='string'||!/^[0-9a-f-]{36}$/i.test(obj.user.id))throw Error('invalid auth');
 return {token:obj.access_token,refresh:typeof obj.refresh_token==='string'?obj.refresh_token:null,id:obj.user.id,expires:Date.now()+Math.max(0,(Number(obj.expires_in)||0)-30)*1000}
}
function kidsCloudLocal(){
 if(storageBlocked||saveFailed||typeof archiveBootPending==='boolean'&&archiveBootPending||typeof archiveManualBusy==='boolean'&&archiveManualBusy||localStorage.getItem(pendingFamilyKey)!==null)throw Error('local storage blocked');
 return familyBackupLatest()
}
function kidsCloudFingerprint(x){return JSON.stringify(partitionFamily(x))}
function kidsCloudTransport(session){
 if(!session||session.expires<=Date.now())throw Error('login expired');
 return createKidsCloudTransport(kidsCloudProject,kidsCloudPublicKey,session.token)
}
function kidsCloudCard(){
 const connected=!!kidsCloudSession&&kidsCloudSession.expires>Date.now();
 const paused=typeof kidsAutoAuthPaused==='function'&&kidsAutoAuthPaused();
 return '<article class="storage-health" id="kids-cloud-card"><h3>☁️ 가족 기기 동기화</h3><button type="button" onclick="parentSettingsJump(\'parent-settings-top\')">설정 바로가기로</button><p>같은 부모 이메일 계정으로 두 기기를 연결합니다. 첫째·둘째 기록과 임시 입력을 클라우드에 보관할 수 있습니다. PIN·복구 코드는 전송하지 않습니다.</p><details><summary>처음 연결하거나 새 기기를 추가할 때</summary><ol><li>첫 기기에서 부모 계정 만들기 → 이메일 확인 → 로그인</li><li>기록 비교·동기화를 눌러 첫 기기의 기록 저장</li><li>다른 기기에서 같은 부모 계정으로 로그인 → 서버 기록 적용</li><li>각 기기에서 기기 자동 동기화 시작</li></ol><p>아이별 계정은 필요하지 않습니다. 앱을 닫으면 동기화가 멈추고, 다시 열면 이어집니다. 부모 계정 비밀번호와 기기 PIN, 데이터베이스 비밀번호는 서로 다릅니다.</p></details><p class="muted">자동 동기화는 부모가 기기별로 선택할 수 있습니다. 첫째와 둘째의 독립 변경은 안전하게 합치며, 같은 자녀의 동시 변경은 덮어쓰지 않습니다.</p><div id="kids-cloud-auth" '+(connected?'hidden':'')+'><label>부모 이메일 <input id="kids-cloud-email" type="email" autocomplete="username"></label><label>부모 계정 비밀번호 <input id="kids-cloud-password" type="password" autocomplete="current-password"></label><button type="button" id="kids-cloud-login" onclick="kidsCloudLogin(false)">로그인</button><button type="button" id="kids-cloud-signup" onclick="kidsCloudLogin(true)">부모 계정 만들기</button></div><div id="kids-cloud-controls" '+(!connected?'hidden':'')+'><button id="kids-cloud-sync" onclick="kidsCloudSync()">기록 비교·동기화</button><button id="kids-cloud-restore" onclick="kidsCloudRestore()">서버 기록 적용</button><button id="kids-cloud-export" onclick="kidsCloudExport()">서버 백업 내려받기</button><button id="kids-cloud-signout" onclick="kidsCloudLogout()">로그아웃</button></div><button id="kids-cloud-auto" onclick="kidsAutoToggle()">기기 자동 동기화 '+(typeof kidsAutoDevice==='function'&&kidsAutoDevice()?'중지':'시작')+'</button><p id="kids-cloud-auto-status" role="status">'+(typeof kidsAutoNotice==='string'?kidsAutoNotice:'자동 동기화 꺼짐')+'</p><p id="kids-cloud-status" role="status">'+(connected?'부모 계정 연결됨':paused?'부모 계정이 만료되었습니다. 같은 계정으로 다시 로그인하면 재개됩니다.':'아직 연결하지 않았습니다.')+'</p></article>'
}
function kidsCloudStatus(msg){
 kidsCloudMessage=msg;const e=$('kids-cloud-status');if(e&&parentMode)e.textContent=msg;
 const active=!!kidsCloudSession&&kidsCloudSession.expires>Date.now();
 if($('kids-cloud-auth'))$('kids-cloud-auth').hidden=active;
 if($('kids-cloud-controls'))$('kids-cloud-controls').hidden=!active;
 for(const id of ['kids-cloud-login','kids-cloud-signup','kids-cloud-sync','kids-cloud-restore','kids-cloud-export','kids-cloud-signout'])if($(id))$(id).disabled=kidsCloudBusy
}
async function kidsCloudLogin(signup){
 if(!parentOnly()||kidsCloudBusy)return;
 const e=$('kids-cloud-email'),p=$('kids-cloud-password');if(!e||!p)return;
 const email=e.value.trim(),password=p.value;p.value='';
 if(signup&&!confirm('배움탐험 전용 부모 계정을 만드시겠어요? 인증 이메일을 받을 수 있습니다. 자녀의 이메일은 필요하지 않습니다.'))return;
 kidsCloudBusy=true;kidsCloudStatus('연결 확인 중');
 try{const s=await kidsCloudAuth(email,password,signup);if(!parentMode||$('kids-cloud-email')!==e)return;if(s&&typeof kidsAutoDevice==='function'&&kidsAutoDevice()&&kidsAutoDevice().session.id!==s.id)kidsAutoForget();kidsCloudSession=s;if(s&&typeof kidsAutoDevice==='function'&&kidsAutoDevice()?.session.id===s.id&&s.refresh){kidsAutoStore(s);kidsAutoStatus('자동 동기화 연결 확인 중');kidsAutoSchedule(500)}kidsCloudStatus(s?'부모 계정 로그인 완료. 기록 비교 버튼을 눌러 주세요.':'계정 확인 이메일을 완료한 뒤 로그인해 주세요.')}
 catch{kidsCloudStatus('로그인 또는 계정 생성 실패. 이메일·비밀번호·인터넷을 확인하세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
function kidsCloudLogout(){if(!parentOnly()||kidsCloudBusy)return;try{if(typeof kidsAutoForget==='function')kidsAutoForget()}catch{kidsCloudStatus('기기 연결 해제를 확인하지 못했습니다. 다시 시도하세요.');return}kidsCloudSession=null;const e=$('kids-cloud-password');if(e)e.value='';kidsCloudStatus('로그아웃했습니다. 기존 기기 기록은 유지됩니다.')}
async function kidsCloudSync(){
 if(!parentOnly()||kidsCloudBusy)return;const session=kidsCloudSession,screen=$('kids-cloud-status');
 kidsCloudBusy=true;kidsCloudStatus('기기 및 서버 기록 비교 중');
 try{
  const t=kidsCloudTransport(session),local=kidsCloudLocal(),fingerprint=kidsCloudFingerprint(local);
  const assert=()=>{if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed')};
  const manifest=cloudManifest((await prepareSegmented(local)).entries),remote=await t.head(),baseline=kidsCloudReadBaseline(session.id);
  let choice=cloudReconcile(manifest,remote,baseline);assert();
  if(choice==='identical'){kidsCloudSetBaseline(session.id,remote.revision,manifest);kidsCloudStatus('기기와 서버 기록이 같습니다.');return}
  if(choice==='remote_missing'||choice==='remote_inconsistent'){kidsCloudStatus('서버 기록 연속성을 확인할 수 없어 중단했습니다. 기존 기록은 유지됩니다.');return}
  if(choice==='conflict'||choice==='initial_conflict'){kidsCloudStatus('기기와 서버 기록이 달라 자동 덮어쓰지 않습니다. 서버 백업을 내려받아 비교하거나, 서버 기록 적용을 명시적으로 선택하세요.');return}
  if(choice==='download'){
   const data=await cloudDownload(t);assert();if(!data||data.revision!==remote.revision)throw Error('remote changed');
   if(!confirm('서버 기록으로 두 자녀 기록을 복원할까요? 현재 기록은 복원 직전 복구본에 보존됩니다.\n\n'+familyRestoreSummary(data.data)))return;
   assert();if(typeof replaceFamilyPrepared==="function")await replaceFamilyPrepared(data.data,async staged=>{assert();if(staged){const current=await t.head();assert();if(current?.revision!==data.revision)throw Error("remote changed")}});else replaceFamily(data.data);try{kidsCloudSetBaseline(session.id,data.revision,data.manifest)}catch{}location.reload();return
  }
  if(choice==='initial_upload'||choice==='upload'){
   if(!confirm('이 기기의 두 자녀 학습 기록과 임시 입력을 배움탐험 전용 서버로 저장할까요? PIN·복구 코드는 제외됩니다.'))return;
   assert();const r=await cloudUpload(t,local,remote?.revision??0,assert);
   if(kidsCloudSession===session)kidsCloudSetBaseline(session.id,r.revision,manifest);
   kidsCloudStatus('저장·재조회 검증 완료 · 변경 '+r.changed+' / 재사용 '+r.reused+' 구간');return
  }
 }catch(e){kidsCloudStatus(e?.message==='source changed'?'기기 기록 또는 화면이 바뀌어 중단했습니다. 다시 비교해 주세요.':'동기화를 확인하지 못했습니다. 기존 기기 기록은 유지됩니다. 로그인과 인터넷을 확인하세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
async function kidsCloudExport(){
 if(!parentOnly()||kidsCloudBusy)return;const session=kidsCloudSession,screen=$('kids-cloud-status');kidsCloudBusy=true;kidsCloudStatus('서버 백업 검증 중');
 try{const x=await cloudDownload(kidsCloudTransport(session));if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session)return;if(!x)throw Error('no backup');exportJson(x.data,'learning-family-cloud-'+today()+'.json');kidsCloudStatus('서버 백업 내려받기 완료. 기기 기록은 변경하지 않았습니다.')}
 catch{kidsCloudStatus('서버 백업을 확인하지 못했습니다.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}

// A newly linked device often has a starter plan: never silently replace it.
async function kidsCloudRestore(){
 if(!parentOnly()||kidsCloudBusy)return;const session=kidsCloudSession,screen=$('kids-cloud-status');kidsCloudBusy=true;kidsCloudStatus('서버 기록과 기기 복구 가능 여부 확인 중');
 try{
  const local=kidsCloudLocal(),fingerprint=kidsCloudFingerprint(local),t=kidsCloudTransport(session),x=await cloudDownload(t);
  if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session)return;if(!x)throw Error('no backup');
  if(!confirm('서버 기록을 이 기기에 적용할까요? 이 기기의 현재 기록과 임시 입력은 복원 직전 복구본에 보존됩니다.\n\n'+familyRestoreSummary(x.data))){kidsCloudStatus('서버 기록 적용 취소');return}
  const h=await t.head();
  if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||h?.revision!==x.revision||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed');
  if(typeof replaceFamilyPrepared==="function")await replaceFamilyPrepared(x.data,async staged=>{const check=()=>{if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed')};check();if(staged){const current=await t.head();check();if(current?.revision!==x.revision)throw Error("remote changed")}});else replaceFamily(x.data);try{kidsCloudSetBaseline(session.id,x.revision,x.manifest)}catch{}location.reload()
 }catch{kidsCloudStatus('서버 기록 적용을 확인하지 못했습니다. 기존 기록과 복구본을 확인해 주세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
