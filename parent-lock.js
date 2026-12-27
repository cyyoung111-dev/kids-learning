// Local parental-control gate, not server authentication. No child data or PIN
// leaves this device. PIN and recovery are salted PBKDF2 hashes in a separate key.
const parentLockKey='learning-parent-lock-v1';
const lockRounds=600000;
let gateNonce=0,gateBusy=false,gateVisible=false,gateGrant=null,gateMode=null;
function validPin(pin){return typeof pin==='string'&&/^\d{4,8}$/.test(pin)}
function normalizeRecovery(code){return String(code||'').toUpperCase().replace(/[\s-]/g,'')}
function validLockRecord(x){return !!x&&x.version===1&&x.rounds===lockRounds&&['pinSalt','recoverySalt'].every(k=>typeof x[k]==='string'&&/^[0-9a-f]{32}$/.test(x[k]))&&['pinHash','recoveryHash'].every(k=>typeof x[k]==='string'&&/^[0-9a-f]{64}$/.test(x[k]))&&Number.isInteger(x.failures)&&x.failures>=0&&x.failures<5&&Number.isSafeInteger(x.blockedUntil)&&x.blockedUntil>=0}
function readParentLock(){
 try{const raw=localStorage.getItem(parentLockKey);if(raw===null)return {status:'missing',raw};const record=JSON.parse(raw);return validLockRecord(record)?{status:'ok',raw,record}:{status:'error'}}
 catch{return {status:'error'}}
}
function writeParentLock(expected,next){
 if(!validLockRecord(next))throw Error('Invalid lock record');
 if(localStorage.getItem(parentLockKey)!==expected)throw Error('Lock changed in another tab');
 localStorage.setItem(parentLockKey,JSON.stringify(next))
}
function lockCryptoAvailable(){return typeof window!=='undefined'&&!!window.crypto?.subtle&&typeof window.crypto.getRandomValues==='function'}
function bytesHex(bs){return Array.from(bs,x=>x.toString(16).padStart(2,'0')).join('')}
function hexBytes(s){return Uint8Array.from(s.match(/.{2}/g)||[],x=>parseInt(x,16))}
async function lockHash(value,salt){
 const crypto=window.crypto,key=await crypto.subtle.importKey('raw',new TextEncoder().encode(value),'PBKDF2',false,['deriveBits']);
 return bytesHex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:hexBytes(salt),iterations:lockRounds,hash:'SHA-256'},key,256)))
}
function newRecovery(){const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return Array.from(window.crypto.getRandomValues(new Uint8Array(12)),x=>alphabet[x%alphabet.length]).join('')}
async function makeParentLock(pin){
 const pinSalt=bytesHex(window.crypto.getRandomValues(new Uint8Array(16))),recoverySalt=bytesHex(window.crypto.getRandomValues(new Uint8Array(16))),code=newRecovery();
 const [pinHash,recoveryHash]=await Promise.all([lockHash(pin,pinSalt),lockHash(code,recoverySalt)]);
 return {record:{version:1,rounds:lockRounds,pinSalt,pinHash,recoverySalt,recoveryHash,failures:0,blockedUntil:0},code}
}
function lockFailure(old,now=Date.now()){const n=old.failures+1;return {...old,failures:n>=5?0:n,blockedUntil:n>=5?now+30000:0}}
function invalidateParentGate(){gateNonce++;gateBusy=false;gateVisible=false;gateGrant=null;gateMode=null}
function parentGateStatus(msg){const el=$('pin-status');if(el)el.textContent=msg}
function gateCurrent(n){return gateVisible&&gateNonce===n&&!!document.getElementById('pin-status')}
function gateInput(id,label,autocomplete='current-password',numeric=true){
 return '<label>'+label+' <input id="'+id+'" type="password" '+(numeric?'inputmode="numeric" maxlength="8"':'maxlength="24"')+' autocomplete="'+autocomplete+'"></label>'
}
function showGate(mode){
 invalidateParentGate();gateVisible=true;draftReset();stopVoice();practiceSession=null;current=null;
 const l=readParentLock();
 if(!lockCryptoAvailable()||l.status==='error'){
  $('app').innerHTML='<section><h2>부모 모드 잠금 확인 필요</h2><p>이 기기에서 잠금 정보를 읽거나 보호할 수 없습니다. 학습 기록은 삭제하지 않았습니다. HTTPS의 Chrome에서 열어 주세요. 기록을 지우지 말고 보호자에게 문의하세요.</p><button onclick="navigate(home)">아이 화면</button><p id="pin-status" role="status"></p></section>';return
 }
 if(l.status==='missing')mode='setup';gateMode=mode;
 if(mode==='setup'){
  $('app').innerHTML='<section><h2>보호자 PIN 최초 설정</h2><p>보호자만 직접 4~8자리 숫자를 정해 주세요. 아이가 보는 앞에서 입력하지 마세요. 뒤에 나오는 복구 코드는 안전한 곳에 보관해 주세요.</p>'+gateInput('pin-new','새 PIN','new-password')+gateInput('pin-repeat','PIN 확인','new-password')+'<button onclick="submitNewParentPin(\'setup\')">PIN 설정</button><p id="pin-status" role="status"></p><button onclick="navigate(home)">아이 화면</button></section>';
 }else if(mode==='recover'){
  $('app').innerHTML='<section><h2>부모 PIN 복구</h2><p>처음 설정하거나 변경할 때 받은 복구 코드를 입력하면 학습 기록을 지우지 않고 새 PIN으로 변경할 수 있습니다.</p>'+gateInput('pin-recovery','복구 코드','off',false)+gateInput('pin-new','새 PIN','new-password')+gateInput('pin-repeat','PIN 확인','new-password')+'<button onclick="submitNewParentPin(\'recover\')">PIN 복구</button><p id="pin-status" role="status"></p><button onclick="showGate(\'login\')">돌아가기</button></section>';
 }else{
  $('app').innerHTML='<section><h2>부모 모드 잠금</h2><p>보호자 PIN을 입력해 주세요.</p>'+gateInput('pin-login','부모 PIN')+'<button onclick="submitParentLogin()">잠금 해제</button><button onclick="showGate(\'recover\')">PIN을 잊었어요</button><p id="pin-status" role="status"></p><button onclick="navigate(home)">아이 화면</button></section>'
 }
}
function openParentGate(){if(parentMode)return;showGate('login')}
function checkLockWait(record){if(record.blockedUntil>Date.now()){parentGateStatus('여러 번 틀렸어요. 잠시 기다린 뒤 다시 시도해 주세요.');return false}return true}
function finishParentUnlock(n){
 if(gateGrant!==n||!gateCurrent(n))return false;
 invalidateParentGate();parentMode=true;renderRole();navigate(parentDashboard);return true
}
function showRecoveryCode(code,n){
 if(!gateCurrent(n))return;
 parentMode=false;renderRole();gateGrant=n;gateMode='recovery-code';
 $('app').innerHTML='<section><h2>복구 코드를 꼭 보관하세요</h2><p>이 코드는 지금 한 번만 표시됩니다. 다른 사람에게 공유하지 말고 안전한 곳에 적어 두세요. 잊으면 새 PIN으로 복구할 수 없을 수 있습니다.</p><p id="recovery-code" class="recovery-code"></p><button onclick="finishParentUnlock('+n+')">코드를 보관했어요 · 부모 모드 열기</button><p id="pin-status" role="status"></p><button onclick="navigate(home)">아이 화면</button></section>';
 $('recovery-code').textContent=code;screenStart()
}
async function submitParentLogin(){
 if(gateBusy||!gateVisible||parentMode||gateMode!=='login')return;
 const n=gateNonce,l=readParentLock(),pin=$('pin-login').value;
 if(l.status!=='ok'||!validPin(pin)){parentGateStatus('설정된 4~8자리 PIN을 입력해 주세요.');return}
 if(!checkLockWait(l.record))return;gateBusy=true;
 try{
  const hash=await lockHash(pin,l.record.pinSalt);if(!gateCurrent(n))return;
  if(hash!==l.record.pinHash){writeParentLock(l.raw,lockFailure(l.record));parentGateStatus('PIN이 일치하지 않습니다.');$('pin-login').value='';return}
  if(l.record.failures||l.record.blockedUntil)writeParentLock(l.raw,{...l.record,failures:0,blockedUntil:0});
  else if(localStorage.getItem(parentLockKey)!==l.raw)throw Error('Changed');
  $('pin-login').value='';gateGrant=n;finishParentUnlock(n);
 }catch{if(gateCurrent(n))parentGateStatus('PIN 확인 실패. 다른 탭에서 변경했거나 기기 저장 문제일 수 있습니다. 다시 열어 주세요.')}
 finally{if(gateCurrent(n))gateBusy=false}
}
async function submitNewParentPin(mode){
 if(gateBusy||!gateVisible||!['setup','recover','change'].includes(mode)||gateMode!==mode)return;
 const n=gateNonce,l=readParentLock(),pin=$('pin-new').value,repeat=$('pin-repeat').value;
 if(!validPin(pin)||pin!==repeat){parentGateStatus('서로 같은 4~8자리 숫자를 입력해 주세요.');return}
 if(mode==='setup'&&l.status!=='missing'||mode!=='setup'&&l.status!=='ok'){parentGateStatus('잠금 정보가 변경됐습니다. 부모 화면을 다시 열어 주세요.');return}
 if(mode!=='setup'&&!checkLockWait(l.record))return;
 if(mode==='change'&&!parentMode)return;
 gateBusy=true;
 try{
  if(mode==='recover'||mode==='change'){
   const val=mode==='recover'?normalizeRecovery($('pin-recovery').value):$('pin-old').value;
   const salt=mode==='recover'?l.record.recoverySalt:l.record.pinSalt,expected=mode==='recover'?l.record.recoveryHash:l.record.pinHash;
   if(!val||await lockHash(val,salt)!==expected){if(gateCurrent(n)){writeParentLock(l.raw,lockFailure(l.record));parentGateStatus('복구 코드 또는 현재 PIN이 일치하지 않습니다.')}return}
  }
  const next=await makeParentLock(pin);if(!gateCurrent(n))return;
  writeParentLock(l.raw,next.record);showRecoveryCode(next.code,n)
 }catch{if(gateCurrent(n))parentGateStatus('잠금 설정을 저장하지 못했습니다. 학습 기록은 변경하지 않았습니다.')}
 finally{if(gateCurrent(n))gateBusy=false}
}
function parentSecurity(){
 if(!parentOnly())return;invalidateParentGate();gateVisible=true;gateMode='change';stopVoice();draftReset();current=null;
 $('app').innerHTML='<section><h2>부모 PIN 관리</h2><p>현재 PIN을 입력한 뒤 새 PIN을 설정하면 복구 코드도 새로 발급됩니다. 이 기기에만 적용되며 가족 백업에 PIN은 포함하지 않습니다.</p>'+gateInput('pin-old','현재 PIN')+gateInput('pin-new','새 PIN','new-password')+gateInput('pin-repeat','PIN 확인','new-password')+'<button onclick="submitNewParentPin(\'change\')">PIN 변경</button><p id="pin-status" role="status"></p></section>'
}
function lockOnHide(){
 if(!parentMode&&!gateVisible)return;invalidateParentGate();parentMode=false;renderRole();stopVoice();current=null;practiceSession=null;draftReset();
 $('app').innerHTML='<section><h2>부모 모드가 잠겼어요</h2><p>아이 화면으로 돌아가거나 부모 PIN으로 다시 열어 주세요.</p><button onclick="navigate(home)">아이 화면</button></section>'
}
if(typeof window!=='undefined'){
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)lockOnHide()});
 window.addEventListener?.('storage',e=>{if(e.key===parentLockKey&&(parentMode||gateVisible))lockOnHide()})
}
