// Stage 1: verified local IndexedDB copy, not the authoritative learning store.
// No source localStorage deletion, cloud transfer, automatic migration or PIN.
const longtermDbName='kids-learning-longterm-v1',longtermStore='family-copies';
function longtermRequest(req){return new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||Error('database request failed'))})}
function longtermOpen(){
 return new Promise((resolve,reject)=>{
  if(typeof indexedDB==='undefined'){reject(Error('IndexedDB not available'));return}
  let finished=false;const req=indexedDB.open(longtermDbName,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(longtermStore))req.result.createObjectStore(longtermStore)};
  req.onsuccess=()=>{if(finished){req.result.close();return}finished=true;const db=req.result;db.onversionchange=()=>db.close();resolve(db)};
  req.onerror=()=>{finished=true;reject(req.error||Error('database open failed'))};
  req.onblocked=()=>{finished=true;reject(Error('database blocked by another tab'))};
 })
}
function txDone(tx){return new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||Error('database transaction aborted'));tx.onerror=()=>{/* abort handles failure */}})}
async function longtermDigest(raw){const bytes=new TextEncoder().encode(raw);const digest=await crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')}
async function longtermEnvelope(which='latest'){
 if(!['latest','previous'].includes(which))throw Error('invalid copy');
 const db=await longtermOpen();
 try{const tx=db.transaction(longtermStore,'readonly'),done=txDone(tx);const [raw]=await Promise.all([longtermRequest(tx.objectStore(longtermStore).get(which)),done]);return raw||null}finally{db.close()}
}
async function verifyLongtermEnvelope(record){
 if(!record||record.version!==1||typeof record.revision!=='string'||typeof record.raw!=='string'||typeof record.createdAt!=='string'||!Number.isFinite(Date.parse(record.createdAt))||record.bytes!==record.raw.length*2||typeof record.sha256!=='string'||await longtermDigest(record.raw)!==record.sha256)throw Error('copy verification failed');
 const data=JSON.parse(record.raw);if(!validFamily(data))throw Error('invalid archived family');return {revision:record.revision,createdAt:record.createdAt,bytes:record.bytes,sha256:record.sha256,data}
}
async function readLongtermCopy(which='latest'){const record=await longtermEnvelope(which);return record?verifyLongtermEnvelope(record):null}
async function writeLongtermCopy(data,expectedRevision){
 if(!validFamily(data))throw Error('invalid family');
 if(expectedRevision!==null&&typeof expectedRevision!=='string')throw Error('invalid expected revision');
 const raw=JSON.stringify(data),record={version:1,revision:crypto.randomUUID(),createdAt:new Date().toISOString(),raw,bytes:raw.length*2,sha256:await longtermDigest(raw)};
 const db=await longtermOpen();
 try{
  const tx=db.transaction(longtermStore,'readwrite'),done=txDone(tx),store=tx.objectStore(longtermStore);
  await new Promise((resolve,reject)=>{
   const req=store.get('latest');
   req.onerror=()=>reject(req.error||Error('copy read failed'));
   req.onsuccess=()=>{try{const old=req.result;
    if((old?.revision??null)!==expectedRevision)throw Error('copy revision conflict');
    if(old)store.put(old,'previous');store.put(record,'latest');resolve()
   }catch(e){try{tx.abort()}catch{}reject(e)}};
  }).catch(async e=>{try{await done}catch{}throw e});
  await done;
 }finally{db.close()}
 const check=await longtermEnvelope('latest');
 if(check?.revision!==record.revision||check.raw!==raw||check.sha256!==record.sha256)throw Error('copy readback mismatch');
 return verifyLongtermEnvelope(check)
}
function longtermCard(){
 return '<article class="storage-health"><h3>장기 저장소 준비 · 1단계</h3><p>기존 학습 기록은 그대로 두고 기기 안의 IndexedDB에 검증 복사본을 보관할 수 있어요. 아직 기본 저장소는 이전하지 않았습니다.</p><p id="longterm-status" role="status">복사본 상태 확인 중</p><button id="longterm-copy" onclick="saveLongtermCopy()">현재 저장 기록 복사</button><button id="longterm-export" onclick="exportLongtermCopy()" disabled>검증 복사본 내려받기</button><button id="longterm-previous" onclick="exportLongtermCopy(\'previous\')" disabled>직전 복사본 내려받기</button><p class="muted">복사본은 이 기기에만 저장됩니다. 파일을 따로 보관해 주세요. 두 자녀 기록·임시 입력을 포함하며 부모 PIN은 제외됩니다.</p></article>'
}
function longtermTime(iso){try{return new Intl.DateTimeFormat('ko-KR',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Seoul'}).format(new Date(iso))+' KST'}catch{return '시각 확인 불가'}}
async function refreshLongtermStatus(){
 const el=$('longterm-status');if(!el)return;const same=()=>parentMode&&$('longterm-status')===el;
 try{const [latest,previous]=await Promise.all([readLongtermCopy(),readLongtermCopy('previous').catch(()=>null)]);if(!same())return;
  el.textContent=latest?'검증 복사본 · '+longtermTime(latest.createdAt)+' · '+(latest.bytes/1024).toFixed(1)+' KiB':'아직 검증 복사본이 없습니다.';
  $('longterm-export').disabled=!latest;$('longterm-previous').disabled=!previous
 }catch{if(same()){el.textContent='장기 저장소 확인 실패. 기존 기록은 그대로 유지됩니다.';$('longterm-export').disabled=true;try{const prev=await readLongtermCopy('previous');if(same())$('longterm-previous').disabled=!prev}catch{}}}
}
let longtermBusy=false;
async function saveLongtermCopy(){
 if(!parentOnly()||longtermBusy)return;
 const el=$('longterm-status');if(!el)return;
 if(saveFailed||storageBlocked){el.textContent='원본 저장 상태를 먼저 확인하거나 긴급 백업을 사용해 주세요.';return}
 const same=()=>parentMode&&$('longterm-status')===el;
 longtermBusy=true;$('longterm-copy').disabled=true;el.textContent='저장된 가족 기록 복사 및 검증 중';
 try{
  const old=await readLongtermCopy(),data=familyBackupLatest();const check=await writeLongtermCopy(data,old?.revision??null);
  if(!same())return;
  const current=familyBackupLatest(),comparable=x=>JSON.stringify({profiles:x.profiles,auxiliary:x.auxiliary});
  const changed=comparable(data)!==comparable(current);
  el.textContent='복사 및 재조회 검증 완료 · '+longtermTime(check.createdAt)+(changed?' · 이후 기록이 변경됐어요. 다시 복사해 주세요.':'');
  $('longterm-export').disabled=false;$('longterm-previous').disabled=!old
 }catch{if(same())el.textContent='장기 저장소 복사 실패. 기존 학습 기록은 변경하지 않았습니다.'}
 finally{longtermBusy=false;if(same())$('longterm-copy').disabled=false}
}
async function exportLongtermCopy(which='latest'){
 if(!parentOnly()||longtermBusy)return;const el=$('longterm-status');
 try{const copy=await readLongtermCopy(which);if(!parentMode||$('longterm-status')!==el)return;if(!copy)throw Error('no copy');exportJson(copy.data,'learning-family-longterm-'+which+'-'+today()+'.json')}
 catch{if(parentMode&&$('longterm-status')===el)el.textContent='복사본을 검증할 수 없습니다. 원본 백업을 확인해 주세요.'}
}
