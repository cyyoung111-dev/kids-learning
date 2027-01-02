// Only the dedicated Kids Learning project; public key is intentionally publishable.
// Parent-initiated sync only. No credential, PIN or recovery code goes into a backup.
const kidsCloudProject='https://qrsutzjipwadytsfvaaa.supabase.co';
const kidsCloudPublicKey='sb_publishable_Zh02u1DYpJbWHREo5E9e7Q_yJNDWLsz';
let kidsCloudSession=null,kidsCloudBusy=false,kidsCloudMessage='';
// Email-confirmation links may include short-lived tokens in their fragment.
// Clear them without storing or forwarding them; parent signs in explicitly.
if(typeof window!=='undefined'&&typeof history!=='undefined'&&typeof location.hash==='string'&&/(?:^|[&#])(?:access_token|refresh_token)=/.test(location.hash)){history.replaceState(null,'',location.pathname+location.search)}
function kidsCloudBaselineKey(id){return typeof id==='string'&&id.startsWith('firebase:')?'learning-cloud-baseline-firebase-v1:'+id.slice(9):'learning-cloud-baseline-v1:'+id}
function kidsCloudIsFirebase148(s){return s?.provider==='firebase'}
function kidsCloudActive148(s){if(!s)return false;const d=typeof kidsAutoDevice==='function'?kidsAutoDevice():null;if(d&&d.session.id!==s.id)return false;return kidsCloudIsFirebase148(s)?typeof kidsFirebaseActive148==='function'&&kidsFirebaseActive148(s):s.expires>Date.now()}
function kidsCloudCanRemember148(s){return kidsCloudActive148(s)&&(kidsCloudIsFirebase148(s)||!!s.refresh)}
function kidsCloudReadBaseline(id){try{const raw=localStorage.getItem(kidsCloudBaselineKey(id));if(!raw)return null;const b=JSON.parse(raw);return {revision:b.revision,manifest:cloudManifest(b.manifest)}}catch{return null}}
function kidsCloudSetBaseline(id,revision,manifest){localStorage.setItem(kidsCloudBaselineKey(id),JSON.stringify({revision,manifest:cloudManifest(manifest),verifiedAt:new Date().toISOString()}))}
// Map only documented/specific failure categories, never display raw errors,
 // account IDs or tokens. No login, registration or retry is done implicitly.
function kidsAuthFailure147(code,status=0){
 const e=Error('auth failed');e.authCode=typeof code==='string'?code.slice(0,80):'';e.authStatus=status;return e;
}
function kidsAuthMessage147(e,signup){
 const code=e?.authCode,status=e?.authStatus;
 if(code==='input_invalid')return '부모 이메일 주소와 8자 이상 비밀번호를 확인해 주세요. 새 이메일 주소를 만들 필요는 없어요.';
 if(code==='email_address_not_authorized')return '서버가 이 주소로 인증 메일을 보낼 수 없어요. 기존 부모 계정으로 로그인하거나 부모 계정 연결 설정을 확인해 주세요.';
 if(code==='over_email_send_rate_limit'||code==='over_request_rate_limit'||status===429)return '서버의 이메일·로그인 요청 한도에 도달했어요. 연속해서 누르지 말고 나중에 다시 시도해 주세요.';
 if(code==='email_not_confirmed')return '아직 부모 이메일 확인이 끝나지 않았어요. 수신함·스팸함에서 확인 링크를 찾아 주세요. 메일이 오지 않으면 서버의 이메일 발송 설정을 확인해야 해요.';
 if(code==='signup_disabled'||code==='email_provider_disabled')return '서버에서 이메일 가입이 비활성화되어 있어요. 기존 부모 계정을 사용하거나 연결 설정을 확인해 주세요.';
 if(code==='weak_password')return '서버 비밀번호 조건을 충족하지 못했어요. 더 긴 비밀번호로 시도해 주세요.';
 if(code==='user_already_exists'||code==='email_exists')return '이미 만들어 둔 부모 계정이라면 같은 이메일과 비밀번호로 로그인해 주세요.';
 if(code==='invalid_credentials')return '이메일 또는 비밀번호가 맞지 않거나 계정 확인이 끝나지 않았어요. 기존 부모 계정인지 확인해 주세요.';
 if(code==='network'||e instanceof TypeError)return '서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요. 학습 기록은 그대로예요.';
 if(status>=500||code==='unexpected_failure')return '계정 서버에서 오류가 발생했어요. 특히 가입 메일 발송 설정을 확인해야 할 수 있어요. 기록은 변경하지 않았어요.';
 return signup?'부모 계정 생성에 실패했어요. 기존 계정이 있다면 로그인해 주세요.':'로그인하지 못했어요. 기존 부모 이메일과 비밀번호를 확인해 주세요.';
}
async function kidsCloudAuth(email,password,signup=false,fetcher=fetch){
 if(typeof email!=='string'||!email.includes('@')||typeof password!=='string'||password.length<8)throw kidsAuthFailure147('input_invalid');
 let response;try{response=await fetcher(kidsCloudProject+'/auth/v1/'+(signup?'signup':'token?grant_type=password'),{method:'POST',headers:{apikey:kidsCloudPublicKey,'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),password}),cache:'no-store'})}catch{throw kidsAuthFailure147('network')}
 let obj;try{obj=await response.json()}catch{throw kidsAuthFailure147('invalid_response',response.status)}
 if(!response.ok)throw kidsAuthFailure147(obj?.error_code||obj?.code,response.status);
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
 if(!kidsCloudActive148(session))throw Error('login expired');
 if(kidsCloudIsFirebase148(session))return kidsFirebaseTransport148(session);
 return createKidsCloudTransport(kidsCloudProject,kidsCloudPublicKey,session.token)
}
// UI-only status: a remembered baseline is historical, not proof that
// today's server records already match. No credentials in this summary.
function kidsCloudGuide130(){
 if(typeof kidsFirebaseRefreshUI148==='function')kidsFirebaseRefreshUI148();const el=$('kids-cloud-guide130');if(!el)return;const connected=kidsCloudActive148(kidsCloudSession),device=typeof kidsAutoDevice==='function'&&kidsAutoDevice(),paused=device&&typeof kidsAutoAuthPaused==='function'&&kidsAutoAuthPaused(device),base=connected&&kidsCloudReadBaseline(kidsCloudSession.id);
 const autoReady=!!base&&device&&!paused,step=!connected?1:autoReady?3:2;
 const msg=!connected?(paused?'로그인 만료 · 같은 부모 계정으로 다시 로그인':'1단계 · 부모 계정 로그인'):autoReady?'자동 동기화 연결됨 · 마지막 확인 결과는 아래에서 확인':!base?'로그인 완료 · 리포트만 보거나 학습 기기의 기록 비교를 시작하세요.':'기록 비교 후 자동 동기화 연결(학습 기기만)';
 const steps=$('kids-cloud-steps131');if(steps?.children)for(const child of steps.children){child.classList.toggle('current',Number(child.dataset.step)===step);if(Number(child.dataset.step)===step)child.setAttribute('aria-current','step');else child.removeAttribute('aria-current')}
 el.textContent=msg;if(typeof kids155Refresh==='function')kids155Refresh();const row=$('kids-cloud-opt-row130');if(row)row.hidden=!connected||!!device;
 const auto=$('kids-cloud-auto');if(auto)auto.hidden=!connected&&!device;
}
function kidsCloudWantAuto130(){return $('kids-cloud-auto-opt130')?.checked===true&&!(typeof kidsAutoDevice==='function'&&kidsAutoDevice())}
// Optional continuation of an explicitly chosen connection after a verified
// manual compare/restore. Never log in, overwrite or upload on its own.
async function kidsCloudEnableAfterVerified130(want,session,revision,manifest,screen){
 if(!want)return false;
 try{
  if(!kidsCloudCanRemember148(session)||!navigator.locks||typeof kidsAutoStore!=='function'||kidsAutoDevice())throw Error('auto not available');
  const assert=()=>{if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||kidsAutoDevice())throw Error('source changed')};
  assert();const local=familyBackupLatest(),finger=kidsCloudFingerprint(local),m=cloudManifest((await prepareSegmented(local)).entries),remote=await kidsCloudTransport(session).head(),baseline=kidsCloudReadBaseline(session.id);
  assert();if(!baseline||baseline.revision!==revision||remote?.revision!==revision||!cloudSameManifest(m,manifest)||!cloudSameManifest(baseline.manifest,m)||!cloudSameManifest(remote.manifest,m)||kidsCloudFingerprint(familyBackupLatest())!==finger)throw Error('source changed');
  if(!confirm(kidsCloudIsFirebase148(session)?'기록 일치 확인 완료. 이 가족 전용 기기에서 Google 로그인을 유지하고 자동 동기화를 켤까요? Google 로그인 상태는 브라우저에 보관되며 PIN으로 암호화되지 않아요.':'기록 일치 확인 완료. 이 가족 전용 기기에서 자동 동기화를 켤까요? 비밀번호는 저장하지 않지만 갱신 토큰은 브라우저에 평문으로 보관됩니다. PIN으로 암호화되지 않습니다.'))return false;
  assert();if(kidsCloudFingerprint(familyBackupLatest())!==finger)throw Error('source changed');await kidsAutoStore(session);kidsAutoStatus('자동 동기화 켜짐 · 기록 일치 확인','ready');kidsCloudGuide130();kidsAutoSchedule();return true;
 }catch{kidsAutoStatus('자동 동기화는 시작하지 못했습니다. 기록 비교 후 다시 연결해 주세요.','error');return false}
}
function kidsCloudCard(){
 const connected=kidsCloudActive148(kidsCloudSession);
 const paused=typeof kidsAutoAuthPaused==='function'&&kidsAutoAuthPaused();
 const haveSession=!!kidsCloudSession||typeof kidsAutoDevice==='function'&&!!kidsAutoDevice();
 const conflictCopies='<details id="kids-cloud-conflict-copies"><summary>동기화 충돌 복구본 내려받기</summary><p>부모가 충돌을 해결하기 전에 기기·서버 양쪽을 검증해 이 기기의 IndexedDB에 별도로 보관합니다. 복원은 내려받은 가족 백업 파일로 합니다. PIN·토큰은 포함하지 않으며 파일은 따로 보관하세요.</p><p id="kids-cloud-conflict-copy-status" role="status">복구본 확인 중</p><label>보관 시각 <select id="kids-cloud-conflict-copy-list"></select></label><button type="button" id="kids-cloud-conflict-local-export" onclick="exportCloudConflictCopy(\'local\')" disabled>기기 백업 내려받기</button><button type="button" id="kids-cloud-conflict-server-export" onclick="exportCloudConflictCopy(\'server\')" disabled>서버 백업 내려받기</button></details>';
 return '<article class="storage-health" id="kids-cloud-card"><h3>가족 기기 연결</h3><ol class="cloud-steps131" id="kids-cloud-steps131"><li data-step="1">① 로그인</li><li data-step="2">② 기록 비교</li><li data-step="3">③ 자동 연결</li></ol><p id="kids-cloud-guide130" class="cloud-guide130" role="status">연결 상태 확인 중</p><p id="kids-cloud-status" role="status">'+(connected?'부모 계정 연결됨':paused?'부모 계정이 만료되었습니다. 같은 계정으로 다시 로그인하면 재개됩니다.':'아직 연결하지 않았습니다.')+'</p><p>부모는 기존 Google 계정으로 QR을 읽고, 아이 기기는 이메일 없이 QR·연결코드를 만들어요. PIN·복구 코드는 전송하지 않아요.</p><button type="button" id="kids-pair-entry153" onclick="kidsPairEntry153()">부모 기기 QR 읽기 · 연결 안내</button><p class="cloud-version140">연결 전 모든 기기를 최신 버전으로 업데이트해 주세요.</p><details class="cloud-help140"><summary>구버전 기록 및 코인 안내</summary><p class="muted">코인 정산은 v0.132 이상, 새 수준 확인 기록은 v0.138 이상에서 지원됩니다. 구버전에서 구매하면 잔액 계산이 다를 수 있으며 서버가 오래된 앱의 구매를 차단하는 것은 아닙니다.</p></details><div id="kids-cloud-auth" '+(connected?'hidden':'')+'><div id="kids-cloud-firebase148"><button type="button" id="kids-cloud-google-prepare148" onclick="kidsFirebasePrepare148()">Google 로그인 준비</button><button type="button" id="kids-cloud-google148" onclick="kidsFirebaseLogin148()" hidden>Google 계정으로 로그인</button><p class="muted">이미 사용하는 Google 계정으로 연결합니다. 새 이메일이나 새 비밀번호가 필요 없어요.</p></div><details><summary>기존 이메일 계정으로 연결 (이전 서버)</summary><label>부모 이메일 <input id="kids-cloud-email" type="email" autocomplete="username"></label><label>부모 계정 비밀번호 <input id="kids-cloud-password" type="password" autocomplete="current-password"><small>8자 이상 · 기기 PIN과는 달라요.</small></label><button type="button" id="kids-cloud-login" onclick="kidsCloudLogin(false)">로그인</button><button type="button" id="kids-cloud-signup" onclick="kidsCloudLogin(true)">부모 계정 만들기</button></details></div>'+(typeof kids155Card==='function'?kids155Card():'')+(typeof kidsPairCard150==='function'?kidsPairCard150():'')+(typeof kids155ImportCard==='function'?kids155ImportCard():'')+'<div id="kids-cloud-controls" '+(!connected?'hidden':'')+'><h4>부모 휴대폰에서 학습 기록만 보기</h4><button id="kids-cloud-view146" type="button" class="cloud-main130" onclick="kidsCloudViewReport146()">서버 학습 리포트 보기</button><p class="muted" id="kids-cloud-view-help146">서버에 저장된 두 자녀 기록을 확인합니다. 새 기기에 적용하거나 자동 동기화를 켤 필요가 없어요.</p><h4>아이 학습 기기 연결</h4><label class="cloud-opt130" id="kids-cloud-opt-row130"><input id="kids-cloud-auto-opt130" type="checkbox"> 기록 일치 후 자동 동기화 켜기</label><button id="kids-cloud-sync" class="cloud-main130" onclick="kidsCloudSync()">기록 비교·동기화</button><p class="muted">다른 기기에서 계속 학습할 경우에만 기록을 비교하세요. 기록이 다르면 보존할 쪽을 확인하고 선택해야 합니다.</p><h4 class="cloud-secondary131">수동 백업·복원 (필요한 경우)</h4><button id="kids-cloud-restore" onclick="kidsCloudRestore()">서버 기록 적용</button><button id="kids-cloud-export" onclick="kidsCloudExport()">서버 백업 내려받기</button><div id="kids-cloud-conflict" hidden><p><strong id="kids-cloud-conflict-title146">기기와 서버 기록이 달라요.</strong> <span id="kids-cloud-conflict-help146">선택한 쪽의 두 자녀 전체 기록을 일치시킵니다. 양쪽 복구본 저장·재조회가 확인되기 전에는 변경하지 않습니다.</span></p><button type="button" id="kids-cloud-choose-local" onclick="kidsCloudResolveConflict(\'local\')">이 기기 기록을 선택</button><button type="button" id="kids-cloud-choose-server" onclick="kidsCloudResolveConflict(\'server\')">서버 기록을 선택</button></div></div><button id="kids-cloud-signout" onclick="kidsCloudLogout()" '+(haveSession?'':'hidden')+'>로그아웃</button><button id="kids-cloud-auto" onclick="kidsAutoToggle()">기기 자동 동기화 '+(typeof kidsAutoDevice==='function'&&kidsAutoDevice()?'중지':'시작')+'</button><p id="kids-cloud-auto-status" role="status">'+(typeof kidsAutoNotice==='string'?kidsAutoNotice:'자동 동기화 꺼짐')+'</p>'+'<details><summary>처음 연결하거나 새 기기를 추가할 때</summary><ol><li>첫 기기에서 Google 로그인 준비 → 기존 Google 계정 로그인 (이전 서버의 이메일 계정은 별도)</li><li>기록 비교·동기화를 눌러 첫 기기의 기록 저장</li><li>부모 휴대폰에서 조회만: 같은 부모 계정으로 로그인 → 서버 학습 리포트 보기(복원하지 않음)</li><li>아이 학습 기기에서 이어 풀기: 아이 기기에서 QR 만들기 → 부모 휴대폰에서 QR 읽고 승인 → 아이 기기에서 부모 승인 확인 → 기록 비교·보존할 기록 선택</li><li>학습 기기별로 기록 일치 후 자동 동기화 켜기(선택)</li></ol><p>아이별 계정은 필요하지 않습니다. 앱을 닫으면 동기화가 멈추고, 다시 열면 이어집니다. 부모 계정 비밀번호와 기기 PIN, 데이터베이스 비밀번호는 서로 다릅니다.</p></details><p class="muted">자동 동기화는 부모가 기기별로 선택할 수 있습니다. 첫째와 둘째의 독립 변경은 안전하게 합치며, 같은 자녀의 동시 변경은 부모 선택 전까지 덮어쓰지 않습니다.</p><details><summary>자동 동기화의 로그인 정보 보관 위험</summary><p>Google 연결은 Firebase SDK가 로그인 상태를 보관합니다. 이전 이메일 연결을 켜면 접근 토큰과 갱신 토큰을 이 브라우저의 localStorage에 평문으로 보관합니다. 부모 PIN은 이를 암호화하지 않으므로 이 기기나 사이트 스크립트에 접근 가능한 사람은 로그인 상태를 이용할 수 있습니다. 가족 전용 기기에서만 사용하세요.</p><p>접근 토큰은 서버가 정한 만료 시각에 맞추어 갱신합니다. 갱신 토큰은 서버 정책상 계속 유효할 수 있으며, 자동 연결 중지는 이 기기의 보관 토큰을 제거하되 현재 로그인은 유지합니다. 로그아웃은 기기 보관 정보를 제거하고 현재 세션의 서버 갱신 토큰 폐기를 요청합니다. 기존 접근 토큰은 자체 만료까지 유효할 수 있고, 인터넷 오류 시 서버 폐기는 미확인으로 표시합니다.</p><p><a href="https://supabase.com/docs/guides/auth/signout" target="_blank" rel="noopener noreferrer">Supabase 세션 폐기 안내</a></p></details>'+conflictCopies+'</article>'
}
function kidsCloudStatus(msg){
 kidsCloudMessage=msg;const e=$('kids-cloud-status');if(e&&parentMode)e.textContent=msg;
 const active=kidsCloudActive148(kidsCloudSession);
 if($('kids-cloud-auth'))$('kids-cloud-auth').hidden=active;
 if($('kids-cloud-controls'))$('kids-cloud-controls').hidden=!active;
 if($('kids-cloud-signout'))$('kids-cloud-signout').hidden=!kidsCloudSession&&!(typeof kidsAutoDevice==='function'&&kidsAutoDevice());
 for(const id of ['kids-cloud-login','kids-cloud-signup','kids-cloud-sync','kids-cloud-restore','kids-cloud-export','kids-cloud-signout','kids-cloud-choose-local','kids-cloud-choose-server','kids-cloud-view146'])if($(id))$(id).disabled=kidsCloudBusy
 if(typeof kidsFirebaseRefreshUI148==='function')kidsFirebaseRefreshUI148();kidsCloudGuide130();cloudParentAccountChanged()
}
async function kidsCloudLogin(signup){
 if(!parentOnly()||kidsCloudBusy)return;
 if(kidsCloudIsFirebase148(kidsCloudSession)||(typeof kidsAutoDevice==='function'&&kidsCloudIsFirebase148(kidsAutoDevice()?.session))){kidsCloudStatus('Google 계정 연결을 먼저 해제해 주세요.');return}
 const e=$('kids-cloud-email'),p=$('kids-cloud-password');if(!e||!p)return;
 const email=e.value.trim(),password=p.value;
 if(signup&&!confirm('배움탐험 전용 부모 계정을 만드시겠어요? 인증 이메일을 받을 수 있습니다. 자녀의 이메일은 필요하지 않습니다.'))return;
 p.value='';kidsCloudBusy=true;kidsCloudStatus('연결 확인 중');
 try{const s=await kidsCloudAuth(email,password,signup);if(!parentMode||$('kids-cloud-email')!==e)return;if(s&&typeof kidsAutoDevice==='function'&&kidsAutoDevice()&&kidsAutoDevice().session.id!==s.id)await kidsAutoForget();kidsCloudSession=s;showCloudConflict(false);if(s&&typeof kidsAutoDevice==='function'&&kidsAutoDevice()?.session.id===s.id&&s.refresh){await kidsAutoStore(s);kidsAutoStatus('자동 동기화 연결 확인 중','checking');kidsAutoSchedule(500)}kidsCloudStatus(s?'부모 계정 로그인 완료. 리포트 보기 또는 학습 기기 연결을 선택하세요.':'계정 확인 이메일을 완료한 뒤 로그인해 주세요.')}
 catch(e){kidsCloudStatus(kidsAuthMessage147(e,signup))}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
// Local scope only: other family devices retain their own independent sessions.
// The server cannot invalidate an already issued access JWT before its expiry.
async function kidsCloudRevokeSession(session,fetcher=fetch){
 if(!session?.token)return false;
 try{
  let live=session;if(live.expires<=Date.now()+15000){if(!live.refresh||typeof kidsAutoRenew!=='function')return false;live=await kidsAutoRenew(live,fetcher)}
  const r=await fetcher(kidsCloudProject+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:kidsCloudPublicKey,Authorization:'Bearer '+live.token},cache:'no-store',...(typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?{signal:AbortSignal.timeout(10000)}:{})});
  return r.ok
 }catch{return false}
}
async function kidsCloudLogout(){
 if(!parentOnly()||kidsCloudBusy||typeof kidsAutoBusy==='boolean'&&kidsAutoBusy)return;
 const session=kidsCloudSession||(typeof kidsAutoDevice==='function'?kidsAutoDevice()?.session:null);kidsCloudBusy=true;showCloudConflict(false);
 clearCloudParentReport();try{if(typeof kidsAutoForget==='function')await kidsAutoForget()}catch{kidsCloudBusy=false;kidsCloudStatus('기기 연결 해제를 확인하지 못했습니다. 다시 시도하세요.');return}
 kidsCloudSession=null;const e=$('kids-cloud-password');if(e)e.value='';kidsCloudStatus('이 기기 로그아웃 완료 · 서버 세션 폐기 확인 중');
 let revoked=false;try{revoked=kidsCloudIsFirebase148(session)?await kidsFirebaseLogout148():await kidsCloudRevokeSession(session)}catch{}
 kidsCloudBusy=false;kidsCloudStatus(kidsCloudIsFirebase148(session)?(revoked?'이 기기 Google 로그아웃 완료 · 다른 기기 및 학습 기록 유지':'Google 로그아웃 미확인 · 기존 기록 유지'):(revoked?'이 기기 로그아웃 및 현재 서버 세션 폐기 요청 확인. 기존 접근 토큰은 만료 시각까지 유효할 수 있습니다.': '이 기기 로그아웃 완료 · 서버 세션 폐기는 미확인입니다. 기존 기기 기록은 유지됩니다.'))
}
// The first comparison lacks a common baseline: it is not proof that either
// child has edited the same record. Keep both explicit choices and backups.
function kidsCloudConflictCopy146(kind){
 return kind==='initial_conflict'?{title:'처음 비교하는 기기입니다.',help:'기기와 서버 기록의 공통 기준이 없어 어느 쪽이 최신인지 알 수 없어요. 아이 학습을 이어가려면 아래에서 보존할 전체 기록을 확인하세요. 조회만 원하면 위의 서버 학습 리포트로 이동하세요. 양쪽 복구본을 검증하기 전에는 변경하지 않습니다.'}:{title:'기기와 서버 기록이 모두 변경되었습니다.',help:'선택한 쪽의 두 자녀 전체 기록을 일치시킵니다. 다른 자녀의 차이도 포함되므로 다음 비교를 확인하세요. 양쪽 복구본 저장·재조회가 확인되기 전에는 변경하지 않습니다.'}
}
function showCloudConflict(visible,kind='conflict'){
 const el=$('kids-cloud-conflict');if(el)el.hidden=!visible;
 if(visible){const copy=kidsCloudConflictCopy146(kind),title=$('kids-cloud-conflict-title146'),help=$('kids-cloud-conflict-help146');if(title)title.textContent=copy.title;if(help)help.textContent=copy.help}
}
// This button is a navigation to the existing read-only report, not a
// reconciliation/restore. The normal parent lock and session check remain.
function kidsCloudViewReport146(){
 if(!parentOnly()||kidsCloudBusy||typeof kidsAutoBusy==='boolean'&&kidsAutoBusy||!kidsCloudActive148(kidsCloudSession))return;
 navigate(parentCloudReport)
}

async function kidsCloudSync(){
 if(!parentOnly()||kidsCloudBusy)return;const session=kidsCloudSession,screen=$('kids-cloud-status');
 const wantAuto=kidsCloudWantAuto130();kidsCloudBusy=true;showCloudConflict(false);kidsCloudStatus('기기 및 서버 기록 비교 중');
 try{
  const t=kidsCloudTransport(session),local=kidsCloudLocal(),fingerprint=kidsCloudFingerprint(local);
  const assert=()=>{if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed')};
  const manifest=cloudManifest((await prepareSegmented(local)).entries),remote=await t.head(),baseline=kidsCloudReadBaseline(session.id);
  let choice=cloudReconcile(manifest,remote,baseline);assert();
  if(choice==='identical'){kidsCloudSetBaseline(session.id,remote.revision,manifest);if(session.familyUid)localStorage.setItem('learning-active-profile',session.profile);kidsCloudStatus('기기와 서버 기록이 같습니다.');await kidsCloudEnableAfterVerified130(wantAuto,session,remote.revision,manifest,screen);return}
  if(choice==='remote_missing'||choice==='remote_inconsistent'){kidsCloudStatus('서버 기록 연속성을 확인할 수 없어 중단했습니다. 기존 기록은 유지됩니다.');return}
  if(choice==='conflict'||choice==='initial_conflict'){showCloudConflict(true,choice);if(typeof kids155RecommendChild==='function'&&kids155RecommendChild(manifest,remote,session,choice)){kidsCloudStatus('이 기기 자녀 기록 일치 · 서버 기록 선택 후 자동 동기화를 켜 주세요.');return}kidsCloudStatus((choice==='initial_conflict'?'첫 비교: 공통 저장 기준이 없습니다. ':'기기와 서버 기록이 달라 ')+'자동 덮어쓰지 않습니다. 학습 기기는 보존할 전체 기록을 명시적으로 선택해 주세요.');return}
  if(choice==='download'){
   const data=await cloudDownload(t);assert();if(!data||data.revision!==remote.revision)throw Error('remote changed');
   if(!confirm('서버 기록으로 두 자녀 기록을 복원할까요? 현재 기록은 복원 직전 복구본에 보존됩니다.\n\n'+familyRestoreSummary(data.data)))return;
   assert();if(typeof replaceFamilyPrepared==="function")await replaceFamilyPrepared(data.data,async staged=>{assert();if(staged){const current=await t.head();assert();if(current?.revision!==data.revision)throw Error("remote changed")}});else replaceFamily(data.data);try{kidsCloudSetBaseline(session.id,data.revision,data.manifest);if(session.familyUid)localStorage.setItem('learning-active-profile',session.profile)}catch{}if(wantAuto&&!await kidsCloudEnableAfterVerified130(wantAuto,session,data.revision,data.manifest,screen))alert('기록 복원 후 자동 연결은 켜지지 않았습니다. 다시 로그인해 연결할 수 있어요.');location.reload();return
  }
  if(choice==='initial_upload'||choice==='upload'){
   if(choice==='initial_upload'&&session.familyUid){kidsCloudStatus('부모 기기에서 먼저 가족 기록을 준비해 주세요.');return}
   if(choice==='initial_upload'&&kidsCloudIsFirebase148(session)){const proof=await makePortableFamily148(local);if(!(await verifyPortableFamily148(proof)).verified)throw Error('backup proof missing');assert();if(!confirm('새 Google 서버에는 아직 저장된 기록이 없습니다. 기존 이메일 서버의 기록은 자동으로 옮겨지지 않습니다. 다른 기기나 이전 서버에 더 최신 기록이 있다면 먼저 확인하세요. 두 아이가 각각 다른 태블릿에서 학습했다면 취소하고 위의 ‘두 아이의 기록을 처음 합치기’를 이용하세요. 현재 이 기기의 기록을 첫 기준으로 선택하시겠어요?'))return;assert();const file=$('kids-cloud-backup150')?.files?.[0];if(!file){exportJson(proof,'learning-family-before-google-'+today()+'.json');kidsCloudStatus('내려받은 백업 파일을 선택하고 다시 기록 비교를 눌러 주세요.');return}const checked=await verifyPortableFamily148(JSON.parse(await file.text()));assert();if(!checked.verified||kidsCloudFingerprint(checked.data)!==fingerprint)throw Error('backup proof missing')}
   if(!confirm('이 기기의 두 자녀 학습 기록과 임시 입력을 배움탐험 전용 서버로 저장할까요? PIN·복구 코드는 제외됩니다.'))return;
   assert();const r=await cloudUpload(t,local,remote?.revision??0,assert);
   if(kidsCloudSession===session)kidsCloudSetBaseline(session.id,r.revision,manifest);
   kidsCloudStatus('저장·재조회 검증 완료 · 변경 '+r.changed+' / 재사용 '+r.reused+' 구간');await kidsCloudEnableAfterVerified130(wantAuto,session,r.revision,manifest,screen);return
  }
 }catch(e){kidsCloudStatus(e?.message==='source changed'?'기기 기록 또는 화면이 바뀌어 중단했습니다. 다시 비교해 주세요.':'동기화를 확인하지 못했습니다. 기존 기기 기록은 유지됩니다. 로그인과 인터넷을 확인하세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}

// Conflict copies are separate from the authoritative data and regular backup
// slots. No automatic deletion/replacement: each explicit resolution gets a
// uniquely named pair; a parent's exported files use normal family restore.
const cloudConflictPrefix='cloud-conflict-v1:';
function validCloudConflictKey(key){return typeof key==='string'&&/^cloud-conflict-v1:\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z:[a-f0-9-]{36}$/.test(key)}
async function cloudConflictRecord(key){
 if(!validCloudConflictKey(key))throw Error('invalid conflict backup key');
 const db=await longtermOpen();
 let record;try{const tx=db.transaction(longtermStore,'readonly'),done=txDone(tx);[record]=await Promise.all([longtermRequest(tx.objectStore(longtermStore).get(key)),done])}finally{db.close()}
 if(record?.version!==1||record.key!==key||!Number.isFinite(Date.parse(record.createdAt))||!Number.isSafeInteger(record.remoteRevision)||record.remoteRevision<1)throw Error('conflict backup invalid');
 const out={key,createdAt:record.createdAt,remoteRevision:record.remoteRevision};
 for(const side of ['local','server']){
  const copy=record[side];if(!copy||typeof copy.raw!=='string'||typeof copy.sha256!=='string'||await longtermDigest(copy.raw)!==copy.sha256)throw Error('conflict backup integrity');
  const data=JSON.parse(copy.raw);if(!validFamily(data))throw Error('conflict backup data invalid');out[side]=data;
 }
 return out
}
async function writeCloudConflictCopies(local,server,remoteRevision){
 if(!validFamily(local)||!validFamily(server)||!Number.isSafeInteger(remoteRevision)||remoteRevision<1)throw Error('invalid conflict sources');
 const createdAt=new Date().toISOString(),key=cloudConflictPrefix+createdAt+':'+crypto.randomUUID(),record={version:1,key,createdAt,remoteRevision};
 for(const [side,data] of [['local',local],['server',server]]){const raw=JSON.stringify(data);record[side]={raw,sha256:await longtermDigest(raw)}}
 const db=await longtermOpen();
 try{const tx=db.transaction(longtermStore,'readwrite'),done=txDone(tx),store=tx.objectStore(longtermStore);await Promise.all([longtermRequest(store.add(record,key)),done])}finally{db.close()}
 const checked=await cloudConflictRecord(key);if(JSON.stringify(checked.local)!==record.local.raw||JSON.stringify(checked.server)!==record.server.raw)throw Error('conflict backup readback mismatch');return checked
}
async function refreshCloudConflictCopies(){
 const el=$('kids-cloud-conflict-copy-status'),select=$('kids-cloud-conflict-copy-list');if(!el||!select)return;
 const same=()=>parentMode&&$('kids-cloud-conflict-copy-list')===select;
 try{
  const db=await longtermOpen();let keys;try{const tx=db.transaction(longtermStore,'readonly'),done=txDone(tx);[keys]=await Promise.all([longtermRequest(tx.objectStore(longtermStore).getAllKeys()),done])}finally{db.close()}
  if(!same())return;keys=keys.filter(validCloudConflictKey).sort().reverse();select.textContent='';
  for(const key of keys){const o=document.createElement('option');o.value=key;o.textContent=longtermTime(key.slice(cloudConflictPrefix.length,cloudConflictPrefix.length+24));select.appendChild(o)}
  el.textContent=keys.length?'보관 복구본 '+keys.length+'쌍 · 내려받을 때 원문을 다시 검증합니다.':'아직 충돌 복구본이 없습니다.';
  for(const id of ['kids-cloud-conflict-local-export','kids-cloud-conflict-server-export'])if($(id))$(id).disabled=!keys.length
 }catch{if(same())el.textContent='충돌 복구본 확인 실패. 기존 기록은 변경하지 않았습니다.'}
}
async function exportCloudConflictCopy(side){
 if(!parentOnly()||!['local','server'].includes(side)||kidsCloudBusy)return;const select=$('kids-cloud-conflict-copy-list'),el=$('kids-cloud-conflict-copy-status');if(!select||!el)return;
 try{const copy=await cloudConflictRecord(select.value);if(!parentMode||$('kids-cloud-conflict-copy-list')!==select)return;exportJson(copy[side],'learning-conflict-'+side+'-'+copy.createdAt.slice(0,10)+'-'+copy.key.slice(-8)+'.json');el.textContent='검증된 '+(side==='local'?'기기':'서버')+' 복구본 내려받기 완료. 전체 자녀 복원에서 사용할 수 있습니다.'}
 catch{if(parentMode&&$('kids-cloud-conflict-copy-status')===el)el.textContent='충돌 복구본을 검증할 수 없어 내려받지 않았습니다.'}
}
function cloudConflictCompareText(local,server,head){
 const label=p=>{const a=profileBackupSummary(p),dates=[...Object.keys(p.records||{}),...(p.history||[]).map(e=>e.day),...(p.preschoolDays||[]),...(p.allowance?.entries||[]).map(e=>e.day)].filter(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)).sort();return '계획 '+a.days+'일 / 풀이 '+a.answers+'문항 / 실제 시도 '+(p.history?.length||0)+'회 / 놀이 '+a.play+'일 / 용돈 '+a.allowance+'건 / 마지막 기록 날짜 '+(dates.at(-1)||'없음')};
 return '서버 저장 시각: '+cloudReportKst(head.updated_at)+' (리비전 '+head.revision+')\n기기 기록은 비교 시점의 저장본이며 최신 여부를 자동 판단하지 않습니다.\n\n'+familyIds.map(id=>(id==='primary'?'첫째':'둘째')+'\n기기: '+label(local.profiles[id])+'\n서버: '+label(server.profiles[id])).join('\n\n')+'\n\n임시 입력·진행 중 연습: 기기 '+local.auxiliary.length+'건 / 서버 '+server.auxiliary.length+'건';
}
async function kidsCloudResolveConflict(side){
 if(!parentOnly()||kidsCloudBusy||!['local','server'].includes(side)||!$('kids-cloud-conflict')||$('kids-cloud-conflict').hidden)return;
 const session=kidsCloudSession,screen=$('kids-cloud-status');const wantAuto=kidsCloudWantAuto130();kidsCloudBusy=true;kidsCloudStatus('충돌 기록 및 복구 가능 여부 다시 검증 중');
 let archive=null;
 try{
  const t=kidsCloudTransport(session),local=kidsCloudLocal(),fingerprint=kidsCloudFingerprint(local),baseKey=kidsCloudBaselineKey(session.id),baselineRaw=localStorage.getItem(baseKey),baseline=kidsCloudReadBaseline(session.id);
  if(baselineRaw!==null&&!baseline)throw Error('invalid baseline');
  const assert=()=>{if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||localStorage.getItem(baseKey)!==baselineRaw||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed')};
  const m=cloudManifest((await prepareSegmented(local)).entries),head=await t.head();assert();
  const choice=cloudReconcile(m,head,baseline);if(!['conflict','initial_conflict'].includes(choice)){showCloudConflict(false);kidsCloudStatus('충돌 상태가 바뀌었습니다. 기록 비교·동기화를 먼저 실행해 주세요.');return}showCloudConflict(true,choice);
  const copy=await cloudDownload(t);assert();if(!copy||copy.revision!==head.revision||!cloudSameManifest(copy.manifest,head.manifest))throw Error('remote changed');
  const exact=async()=>{
   assert();if(typeof kidsAutoNoOtherTab!=='function'||!(await kidsAutoNoOtherTab()))throw Error('other tabs');const current=await t.head();assert();
   if(current?.revision!==head.revision||current.updated_at!==head.updated_at||!cloudSameManifest(current.manifest,head.manifest))throw Error('remote changed');
  };
  await exact();
  if(!confirm('선택: '+(side==='local'?'이 기기의 두 자녀 전체 기록을 서버에 적용':'서버의 두 자녀 전체 기록을 이 기기에 적용')+'\n선택하지 않은 쪽의 학습 기록 및 임시 입력·연습 전체가 달라질 수 있습니다. 양쪽 검증 복구본을 먼저 보관한 후에만 변경합니다.\n\n'+cloudConflictCompareText(local,copy.data,head))){kidsCloudStatus('충돌 해결 취소 · 아무 기록도 변경하지 않았습니다.');return}
  await exact();archive=await writeCloudConflictCopies(local,copy.data,head.revision);await exact();
  if(side==='local'){
   const result=await cloudUpload(t,local,head.revision,assert);
   if(kidsCloudSession!==session)throw Error('source changed');
   kidsCloudSetBaseline(session.id,result.revision,m);showCloudConflict(false);kidsCloudStatus('기기 기록 선택 · 서버 저장 및 재조회 검증 완료. 이전 서버·기기 기록은 충돌 복구본에 보존했습니다.');await kidsCloudEnableAfterVerified130(wantAuto,session,result.revision,m,screen);await refreshCloudConflictCopies()
  }else{
   // Re-read exact server revision after every async preparation phase,
   // including the small-data path, before any local transaction.
   if(typeof replaceFamilyPrepared==='function')await replaceFamilyPrepared(copy.data,exact);else{await exact();replaceFamily(copy.data)}
   if(!cloudSameManifest(cloudManifest((await prepareSegmented(familyBackupLatest())).entries),copy.manifest))throw Error('restore readback mismatch');
   kidsCloudSetBaseline(session.id,copy.revision,copy.manifest);if(session.familyUid)localStorage.setItem('learning-active-profile',session.profile);if(typeof kidsAutoStatus==='function')kidsAutoStatus('☁️ 서버 기록 적용 및 재조회 검증 완료','verified');if(wantAuto&&!await kidsCloudEnableAfterVerified130(wantAuto,session,copy.revision,copy.manifest,screen))alert('기록 복원 후 자동 연결은 켜지지 않았습니다. 다시 로그인해 연결할 수 있어요.');location.reload()
  }
 }catch(e){kidsCloudStatus(archive?'충돌 적용 결과 미확인 · 양쪽 검증 복구본을 보존했습니다. 기록 비교 후 다시 확인하세요.':e?.message==='other tabs'?'다른 앱 탭을 모두 닫고 다시 비교해 주세요. 기록은 변경하지 않았습니다.':'충돌 해결을 중단했습니다. 원본 또는 복구본 확인이 필요합니다.');if(archive)await refreshCloudConflictCopies()}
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
 if(!parentOnly()||kidsCloudBusy)return;const session=kidsCloudSession,screen=$('kids-cloud-status');const wantAuto=kidsCloudWantAuto130();kidsCloudBusy=true;kidsCloudStatus('서버 기록과 기기 복구 가능 여부 확인 중');
 try{
  const local=kidsCloudLocal(),fingerprint=kidsCloudFingerprint(local),t=kidsCloudTransport(session),x=await cloudDownload(t);
  if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session)return;if(!x)throw Error('no backup');
  if(!confirm('서버 기록을 이 기기에 적용할까요? 이 기기의 현재 기록과 임시 입력은 복원 직전 복구본에 보존됩니다.\n\n'+familyRestoreSummary(x.data))){kidsCloudStatus('서버 기록 적용 취소');return}
  const h=await t.head();
  if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||h?.revision!==x.revision||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed');
  if(typeof replaceFamilyPrepared==="function")await replaceFamilyPrepared(x.data,async staged=>{const check=()=>{if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed')};check();if(staged){const current=await t.head();check();if(current?.revision!==x.revision)throw Error("remote changed")}});else replaceFamily(x.data);try{kidsCloudSetBaseline(session.id,x.revision,x.manifest);if(session.familyUid)localStorage.setItem('learning-active-profile',session.profile)}catch{}if(wantAuto&&!await kidsCloudEnableAfterVerified130(wantAuto,session,x.revision,x.manifest,screen))alert('기록 복원 후 자동 연결은 켜지지 않았습니다. 다시 로그인해 연결할 수 있어요.');location.reload()
 }catch{kidsCloudStatus('서버 기록 적용을 확인하지 못했습니다. 기존 기록과 복구본을 확인해 주세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}

// Read-only server report for a parent's other device. It neither replaces
// the phone's local profile nor starts automatic uploads or retains credentials.
let cloudParentView=null;
function clearCloudParentReport(){cloudParentView=null}
function cloudParentReportActive(){return !!cloudParentView&&parentMode&&!!$('cloud-parent-report')&&cloudParentView.root===$('cloud-parent-report')}
function cloudParentAccountChanged(){
 if(!cloudParentReportActive())return;
 if(cloudParentView.owner&&cloudParentView.owner!==kidsCloudSession?.id){
  cloudParentView.snapshot=null;cloudParentView.owner=null;
  const body=$('cloud-report-body');if(body)body.textContent='';const selector=$('cloud-report-selector');if(selector)selector.hidden=true;
  const status=$('cloud-report-status');if(status)status.textContent='계정 연결이 바뀌었습니다. 다시 로그인한 뒤 새로고침해 주세요.'
 }
}
function parentCloudReportEntry(){return '<button class="cloud-report-open" type="button" onclick="navigate(parentCloudReport)">☁️ 서버 학습 리포트</button>'}
function openCloudReportSettings(){navigate(settings);parentSettingsJump('kids-cloud-card')}
function parentCloudReport(){
 if(!parentOnly())return;markMainMenu('parent-report-nav');stopVoice();draftReset();current=null;clearCloudParentReport();
 $('app').innerHTML='<section class="cloud-parent-report" id="cloud-parent-report"><button type="button" onclick="navigate(parentDashboard)">← 이 기기 리포트</button><h2>☁️ 서버 학습 리포트</h2><p>아이 기기에서 동기화한 학습 기록을 읽기 전용으로 봅니다. 이 리포트 조회는 학습 기록을 덮어쓰거나 서버에 올리지 않아요. 이 기기에서 기존에 자동 동기화를 켰다면 그 설정은 유지됩니다.</p><div class="cloud-report-actions"><button type="button" id="cloud-report-refresh" onclick="cloudParentRefresh()">↻ 서버 기록 새로고침</button><button type="button" onclick="openCloudReportSettings()">가족 기기 연결 설정</button></div><p id="cloud-report-status" role="status">서버 연결을 확인해요.</p><div id="cloud-report-selector" hidden><div class="cloud-report-actions"><button type="button" id="cloud-report-primary" onclick="cloudParentSelect(\'primary\')" aria-pressed="true">첫째</button><button type="button" id="cloud-report-secondary" onclick="cloudParentSelect(\'secondary\')" aria-pressed="false">둘째</button></div><div class="cloud-report-actions"><button type="button" id="cloud-report-7" onclick="cloudParentPeriod(7)" aria-pressed="true">최근 7일</button><button type="button" id="cloud-report-30" onclick="cloudParentPeriod(30)" aria-pressed="false">최근 30일</button></div></div><div id="cloud-report-body"></div><p class="muted">아이 기기가 인터넷에 연결되어 동기화한 뒤에 표시돼요. 이 화면을 열어 두면 약 45초 간격으로 새 기록을 확인합니다. 부모 계정 연결은 현재 기기에서 해야 합니다.</p></section>';
 cloudParentView={root:$('cloud-parent-report'),owner:kidsCloudSession?.id||null,child:'primary',days:7,snapshot:null};
 cloudParentRefresh()
}
function cloudParentSelect(id){
 if(!cloudParentReportActive()||!familyIds.includes(id)||!cloudParentView.snapshot)return;
 cloudParentView.child=id;renderCloudParentReport()
}
function cloudParentPeriod(days){
 if(!cloudParentReportActive()||![7,30].includes(days)||!cloudParentView.snapshot)return;
 cloudParentView.days=days;renderCloudParentReport()
}
function cloudReportKst(value){
 return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date(value))+' KST'
}
function cloudReportGrade(s,id,day){
 const year=Number(day.slice(0,4)),month=Number(day.slice(5,7));return 1+year-(s.config.entryYear??(id==='primary'?2025:2028))-(month<3?1:0)
}
function cloudParentProfileMarkup(s,id,days,end,source='server'){
 const esc=learningEscape,g=cloudReportGrade(s,id,end),from=periodStart(end,days),name=id==='primary'?'첫째':'둘째',local=source==='local';
 const range=local?'':'<p class="muted report-range146">집계 기간 · '+from+' ~ '+end+' (KST)</p>';
 const foot='<p class="muted">'+(local?'이 기기의 해당 자녀 기록을 읽기만 합니다. 실제 학습 자녀와 기록을 변경하지 않습니다.':'서버에 저장된 기록을 읽기만 합니다. 이 화면에서 학습 기록이나 부모 피드백을 수정하지 않습니다.')+'</p>';
 if(g<1)return '<h3>'+name+' · 입학 전 놀이 참여</h3>'+range+preschoolSummary131(s,from,end,days)+reportGroup131('진단·다음 단계',preschoolPlacementSummary85(s)+preAdaptiveSummary86(s,end))+reportGroup131('가족 대화·호기심',familyTalk86(g,end)+familyTalk91Report(s,from,end)+curiosityReport122(s,from,end))+reportGroup131('일자별 학습 기록',serverCalendar88(s,id,from,end,source))+foot;
 const r=learningSummary(s.records,from,end),h=historySummary(s,from,end),rv=reviewRows(s,end),d=s.diagnostic,actual=parentStudyActivity92(s,from,end),hanja=hanja72Summary(s,from,end);
 const notes=(s.history||[]).filter(e=>e.day>=from&&e.day<=end&&e.workNote&&validWorkAttempt(e)).slice(-5).reverse();
 const reflections=Object.entries(s.reflections||{}).filter(([day,r])=>reflectionLast(r)&&reflectionLast(r).submitted>=from&&reflectionLast(r).submitted<=end).sort(([a],[b])=>b.localeCompare(a)).slice(0,5);
 const diag=(validDiagnostic(d)?'<h3>기초 진단 ('+esc(d.day)+')</h3>'+subjects.map(k=>'<p>'+esc(k)+' '+d.scores[k].correct+'/'+d.scores[k].total+' · '+studyLevelName(diagnosticLevel82(d,k))+'</p>').join('')+diagnosticMathReport93(d)+diagnosticReadingSupportReport146(d):'<p>저장된 기초 진단은 아직 없어요.</p>')+mathSkillReport120(s,g,preNextDate86(end))+languageSkillReport121(s,g,preNextDate86(end));
 const history='<p>일일 '+h.daily+'회 · 자유학습 '+h.practice+'회 (재도전 '+practiceRetrySummary75(s,from,end).n+'회 포함) · 복습 '+h.review+'회</p><p>한자 어휘 자유학습 '+hanja.n+'문항 · 정답 '+hanja.correct+'문항</p><p class="muted">전체 시도 기준 정답률은 최초 정답률과 다릅니다.</p>'+Object.entries(h.subjects).map(([k,v])=>reportBar131(k,v.correct,v.total,'accuracy')).join('')+parentStudyActivityMarkup92(actual)+'<p>등록된 휴식일 '+r.rest+'일</p><p class="muted">배정 통계와 실제 제출일은 다를 수 있습니다. 재풀이로 최초 정답률을 변경하지 않습니다.</p>';
 const writing='<h3>수학 풀이 생각</h3>'+(notes.length?notes.map(e=>'<article class="cloud-report-detail"><small>'+esc(e.day)+'</small><p>'+esc(e.workQuestion)+'</p><p>'+esc(e.workNote)+'</p></article>').join(''):'<p>저장된 풀이 글 없음</p>')+'<h3>문해력 생각 쓰기 · 확인 대기 '+reflectionPendingCount(s)+'건</h3>'+(reflections.length?reflections.map(([day,r])=>'<article class="cloud-report-detail"><small>'+esc(day)+' · '+esc(reflectionLabel(r))+'</small><p>'+esc(reflectionLast(r).text)+'</p></article>').join(''):'<p>저장된 생각 글 없음</p>')+familyTalk91Report(s,from,end)+curiosityReport122(s,from,end);
 return '<h3>'+name+' · '+(g>6?'초등 과정 종료':g+'학년')+'</h3>'+range+reportSummary131(s,from,end)+'<section class="report-chart131"><h3>다음 학습 점검</h3><div class="report-kpis131"><article><span>오늘 복습</span><strong>'+rv.due.length+'<small>문항</small></strong></article><article><span>향후 복습</span><strong>'+rv.future.length+'<small>문항</small></strong></article></div></section>'+reportGroup131('진단·다음 학습 추천',diag)+reportGroup131('영어 듣기·수학 원리',readingSupportReport146(s,from,end)+englishListeningReport78(s,from,end)+mathConceptReport(s,from,end))+reportGroup131('최근 풀이 문제·오답',parentAttemptReport74(s,from,end))+reportGroup131('생각 쓰기·가족 대화',writing)+reportGroup131('전체 시도 기록',history)+reportGroup131('일자별 학습 기록',serverCalendar88(s,id,from,end,source))+foot
}
function renderCloudParentReport(){
 if(!cloudParentReportActive()||!cloudParentView.snapshot||cloudParentView.owner!==kidsCloudSession?.id)return;
 const v=cloudParentView,s=v.snapshot.profiles[v.child];if(!validProfile(s,v.child))return;
 $('cloud-report-selector').hidden=false;
 for(const id of familyIds)$('cloud-report-'+id).setAttribute('aria-pressed',String(v.child===id));
 for(const n of [7,30])$('cloud-report-'+n).setAttribute('aria-pressed',String(v.days===n));
 const body=$('cloud-report-body'),scope=v.child+':'+v.days,renderKey=scope+':'+today()+':'+v.snapshot.revision+':'+v.snapshot.updatedAt;if(body.dataset.renderKey131===renderKey&&body.childElementCount)return;const open=body.dataset.reportScope131===scope?new Set([...body.querySelectorAll('.report-group131[open] > summary')].map(e=>e.textContent)):new Set();
 body.innerHTML=cloudParentProfileMarkup(s,v.child,v.days,today());body.dataset.reportScope131=scope;body.dataset.renderKey131=renderKey;for(const group of body.querySelectorAll('.report-group131'))if(open.has(group.firstElementChild.textContent))group.open=true;
}
async function cloudParentRefresh(){
 if(!cloudParentReportActive()||document.hidden)return;
 const view=cloudParentView,session=kidsCloudSession,status=$('cloud-report-status'),button=$('cloud-report-refresh');
 if(!kidsCloudActive148(session)){view.snapshot=null;view.owner=null;$('cloud-report-selector').hidden=true;$('cloud-report-body').textContent='';status.textContent='부모 계정 로그인이 필요해요. 가족 기기 연결 설정에서 로그인해 주세요.';return}
 if(view.owner!==session.id){view.snapshot=null;view.owner=session.id;$('cloud-report-selector').hidden=true;$('cloud-report-body').textContent=''}
 if(kidsCloudBusy||typeof kidsAutoBusy==='boolean'&&kidsAutoBusy){status.textContent='기기 동기화 확인 중이에요. 잠시 뒤 새로고침해 주세요.';return}
 kidsCloudBusy=true;button.disabled=true;status.textContent='서버 학습 기록 확인 중…';
 const valid=()=>cloudParentReportActive()&&cloudParentView===view&&kidsCloudSession===session&&!document.hidden;
 try{
  const snapshot=await cloudReadParentReport(kidsCloudTransport(session),view.snapshot);
  if(!valid())return;
  if(!snapshot){view.snapshot=null;$('cloud-report-selector').hidden=true;$('cloud-report-body').textContent='아직 서버에 학습 기록이 없어요. 아이 기기에서 부모 계정 로그인 → 기록 비교·동기화 → 자동 동기화 시작을 먼저 해 주세요.';status.textContent='서버 기록 없음';return}
  view.snapshot=snapshot;renderCloudParentReport();status.textContent='가족 서버 마지막 저장: '+cloudReportKst(snapshot.updatedAt)+' · 조회 확인: '+cloudReportKst(new Date().toISOString());
 }catch(e){
  if(!valid())return;
  if(e?.status===401||e?.status===403){view.snapshot=null;$('cloud-report-selector').hidden=true;$('cloud-report-body').textContent='';status.textContent='부모 계정 확인이 필요해요. 가족 연결 설정에서 다시 로그인해 주세요.'}
  else status.textContent='서버 조회 미확인 · '+(view.snapshot?'이전 확인본을 표시합니다 (가족 서버 저장: '+cloudReportKst(view.snapshot.updatedAt)+').':'다시 새로고침해 주세요.')
 }
 finally{kidsCloudBusy=false;if(cloudParentReportActive()&&cloudParentView===view)button.disabled=false}
}
