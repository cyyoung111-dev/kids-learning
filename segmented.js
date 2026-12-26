// Stage 2: transactional date/attempt segments. localStorage remains authoritative.
// Only an explicitly enabled on-device mirror is maintained; no network or PIN data.
const segmentedDbName='kids-learning-segmented-v1',segmentedAutoKey='learning-segmented-auto-v1';
const segmentChunkSize=128;
function segmentedOpen(){return new Promise((resolve,reject)=>{
 if(typeof indexedDB==='undefined'){reject(Error('IndexedDB not available'));return}
 let settled=false;const r=indexedDB.open(segmentedDbName,1);
 r.onupgradeneeded=()=>{const db=r.result;db.createObjectStore('heads');db.createObjectStore('blocks',{keyPath:'key'})};
 r.onsuccess=()=>{if(settled){r.result.close();return}settled=true;r.result.onversionchange=()=>r.result.close();resolve(r.result)};
 r.onerror=()=>{settled=true;reject(r.error||Error('database open failed'))};r.onblocked=()=>{settled=true;reject(Error('database blocked'))}
})}
function segmentedSource(data){return {format:data.format,version:data.version,profiles:data.profiles,auxiliary:data.auxiliary}}
function partitionFamily(data){
 if(data.version!==2||!validFamily(data))throw Error('invalid family');
 const parts=[];
 const add=(key,value)=>parts.push({key,raw:JSON.stringify(value)});
 for(const id of familyIds){
  const p=data.profiles[id],{records,history,...meta}=p;
  add(id+'/meta',{meta,historyPresent:Object.prototype.hasOwnProperty.call(p,'history'),historyNull:history===null});
  for(const [day,plan] of Object.entries(records))add(id+'/day/'+day,plan);
  if(Array.isArray(history))for(let i=0;i<history.length;i+=segmentChunkSize)add(id+'/history/'+i/segmentChunkSize,history.slice(i,i+segmentChunkSize));
 }
 for(const [key,raw] of data.auxiliary)add('aux/'+key,raw);
 return parts
}
function joinSegmented(parts,createdAt){
 const result={format:'kids-learning-family',version:2,profiles:{},auxiliary:[],createdAt};
 const seen=new Set(),order=new Map(),historyPresent=new Map();
 for(const {key,raw} of parts){
  if(typeof key!=='string'||typeof raw!=='string'||seen.has(key))throw Error('invalid segment');
  seen.add(key);const v=JSON.parse(raw);
  if(key.startsWith('aux/')){result.auxiliary.push([key.slice(4),v]);continue}
  const [id,type,index,...rest]=key.split('/');
  if(!familyIds.includes(id)||rest.length)throw Error('invalid segment key');
  if(type==='meta'&&index===undefined){
   if(!objectRecord(v?.meta)||v.meta.profile!==id||'records' in v.meta||'history' in v.meta||typeof v.historyPresent!=='boolean'||typeof v.historyNull!=='boolean'||v.historyNull&&!v.historyPresent)throw Error('invalid metadata');
   result.profiles[id]={...v.meta,records:{}};historyPresent.set(id,v.historyPresent&&!v.historyNull);if(v.historyPresent)result.profiles[id].history=v.historyNull?null:[];order.set(id,0);continue
  }
  const p=result.profiles[id];if(!p)throw Error('missing metadata');
  if(type==='day'&&/^\d{4}-\d{2}-\d{2}$/.test(index))p.records[index]=v;
  else if(type==='history'&&/^(0|[1-9]\d*)$/.test(index)&&Number(index)===order.get(id)&&historyPresent.get(id)&&Array.isArray(v)&&v.length>0&&v.length<=segmentChunkSize){
   if(Number(index)>0&&p.history.length%segmentChunkSize!==0)throw Error('incomplete history chunk');
   p.history.push(...v);order.set(id,Number(index)+1)
  }else throw Error('invalid segment key');
 }
 if(!validFamily(result))throw Error('invalid reconstructed family');return result
}
async function prepareSegmented(data){
 const parts=await Promise.all(partitionFamily(data).map(async p=>({...p,sha:await longtermDigest(p.raw),bytes:p.raw.length*2})));
 const entries=parts.map(p=>({key:p.key,sha:p.sha,bytes:p.bytes}));
 const sha=await longtermDigest(JSON.stringify(entries));
 return {parts,entries,sha}
}
function validSegmentedHead(h){return h&&h.version===1&&typeof h.revision==='string'&&typeof h.createdAt==='string'&&Number.isFinite(Date.parse(h.createdAt))&&typeof h.sha==='string'&&/^[a-f0-9]{64}$/.test(h.sha)&&Array.isArray(h.entries)&&new Set(h.entries.map(e=>e?.key)).size===h.entries.length&&h.entries.every(e=>typeof e.key==='string'&&/^[a-f0-9]{64}$/.test(e.sha)&&Number.isSafeInteger(e.bytes)&&e.bytes>=0)}
const segmentBlockKey=(key,sha)=>JSON.stringify([key,sha]);
async function segmentedHeads(){
 const db=await segmentedOpen();try{const tx=db.transaction('heads','readonly'),done=txDone(tx),s=tx.objectStore('heads');const [latest,previous]=await Promise.all([longtermRequest(s.get('latest')),longtermRequest(s.get('previous')),done]);return {latest:latest||null,previous:previous||null}}finally{db.close()}
}
async function readSegmentedFamily(which='latest'){
 if(!['latest','previous'].includes(which))throw Error('invalid generation');
 const db=await segmentedOpen();let h,rows;
 try{const tx=db.transaction(['heads','blocks'],'readonly'),done=txDone(tx);
  [h,rows]=await Promise.all([longtermRequest(tx.objectStore('heads').get(which)),longtermRequest(tx.objectStore('blocks').getAll()),done])
 }finally{db.close()}
 if(!h)return null;
 if(!validSegmentedHead(h)||await longtermDigest(JSON.stringify(h.entries))!==h.sha)throw Error('invalid head proof');
 const map=new Map(rows.map(r=>[r.key,r])),parts=await Promise.all(h.entries.map(async e=>{
  const b=map.get(segmentBlockKey(e.key,e.sha));if(typeof b?.raw!=='string'||b.raw.length*2!==e.bytes||await longtermDigest(b.raw)!==e.sha)throw Error('segment verification failed');return {key:e.key,raw:b.raw}
 }));
 return {revision:h.revision,createdAt:h.createdAt,sha:h.sha,entries:h.entries,data:joinSegmented(parts,h.createdAt),bytes:h.entries.reduce((n,e)=>n+e.bytes,0)}
}
async function writeSegmentedFamily(data,expectedRevision,assertCurrent=()=>{}){
 if(expectedRevision!==null&&typeof expectedRevision!=='string')throw Error('invalid revision');
 const prepared=await prepareSegmented(data),h={version:1,revision:crypto.randomUUID(),createdAt:new Date().toISOString(),entries:prepared.entries,sha:prepared.sha};
 const db=await segmentedOpen();let written=0,reused=0,revision=h.revision;
 try{const tx=db.transaction(['heads','blocks'],'readwrite'),done=txDone(tx),heads=tx.objectStore('heads'),blocks=tx.objectStore('blocks');
  try{
   const [old,previous,existing]=await Promise.all([longtermRequest(heads.get('latest')),longtermRequest(heads.get('previous')),longtermRequest(blocks.getAll())]);
   if((old?.revision??null)!==expectedRevision)throw Error('segmented revision conflict');
   if(old&&!validSegmentedHead(old)||previous&&!validSegmentedHead(previous))throw Error('invalid prior generation');
   assertCurrent();
   const same=old?.sha===h.sha,oldBlocks=new Map(existing.map(b=>[b.key,b]));
   for(const p of prepared.parts){const key=segmentBlockKey(p.key,p.sha);if(oldBlocks.get(key)?.raw===p.raw)reused++;else{blocks.put({key,raw:p.raw});written++}}
   // Keep two independently restorable generations; prune only unreferenced
   // mirror blocks, never localStorage, family-copies, or the input backup.
   const keep=new Set([...(same?old.entries:h.entries),...(same?previous?.entries||[]:old?.entries||[])].map(e=>segmentBlockKey(e.key,e.sha)));
   for(const b of existing)if(!keep.has(b.key))blocks.delete(b.key);
   if(!same){if(old)heads.put(old,'previous');heads.put(h,'latest')}else revision=old.revision;
  }catch(e){try{tx.abort()}catch{}try{await done}catch{}throw e}
  await done;
 }finally{db.close()}
 const checked=await readSegmentedFamily();if(!checked||checked.revision!==revision||checked.sha!==h.sha||JSON.stringify(partitionFamily(checked.data))!==JSON.stringify(partitionFamily(data)))throw Error('segmented readback mismatch');
 return {...checked,written,reused}
}
function segmentedEnabled(){try{return localStorage.getItem(segmentedAutoKey)==='1'}catch{return false}}
let segmentedTimer=null,segmentedBusy=false,segmentedPending=false,segmentedRetries=0,segmentedStatusMessage='';
function scheduleSegmentedMirror(retry=false){
 if(!segmentedEnabled())return;if(!retry)segmentedRetries=0;
 segmentedPending=true;if(segmentedBusy)return;clearTimeout(segmentedTimer);
 segmentedTimer=setTimeout(()=>{if(segmentedEnabled())syncSegmentedMirror(false)},900)
}
async function syncSegmentedMirror(manual=true){
 if(manual&&!parentOnly()||segmentedBusy||!manual&&!segmentedEnabled())return;
 clearTimeout(segmentedTimer);segmentedBusy=true;segmentedPending=false;
 segmentedStatusMessage='날짜별 기록 저장 및 검증 중';showSegmentedMessage();
 try{
  if(storageBlocked||saveFailed||localStorage.getItem(pendingFamilyKey)!==null)throw Error('source not ready');
  const head=(await segmentedHeads()).latest,data=familyBackupLatest(),raw=JSON.stringify(segmentedSource(data));
  const result=await writeSegmentedFamily(data,head?.revision??null,()=>{
   if(!manual&&!segmentedEnabled()||storageBlocked||saveFailed||localStorage.getItem(pendingFamilyKey)!==null||JSON.stringify(segmentedSource(familyBackupLatest()))!==raw)throw Error('source changed');
  });
  const same=JSON.stringify(segmentedSource(familyBackupLatest()))===raw;
  segmentedStatusMessage='분할 기록 검증 완료 · '+result.entries.length+'개 구간 · 변경 '+result.written+' / 재사용 '+result.reused+(same?'':' · 새 기록 반영 예정');
  segmentedRetries=0;if(!same)segmentedPending=true;
 }catch(e){segmentedStatusMessage='분할 복사 미확인. 기존 원본은 그대로입니다.';if(['source changed','segmented revision conflict','segmented readback mismatch'].includes(e?.message)&&segmentedRetries<2){segmentedRetries++;segmentedPending=true}}
 finally{segmentedBusy=false;showSegmentedMessage();refreshSegmentedStatus();if(segmentedPending&&segmentedEnabled())scheduleSegmentedMirror(true)}
}
function showSegmentedMessage(){const el=$('segmented-status');if(el&&parentMode){el.textContent=segmentedStatusMessage||'확인 중';$('segmented-sync').disabled=segmentedBusy}}
function segmentedCard(){return '<article class="storage-health"><h3>장기 저장소 준비 · 2단계</h3><p>학습 날짜·풀이 이력·자녀 설정과 임시 입력을 나누어 변경된 구간만 저장합니다. 기본 학습 기록은 아직 기존 저장소를 사용합니다.</p><p id="segmented-status" role="status">상태 확인 중</p><p id="segmented-count"></p><button id="segmented-sync" onclick="syncSegmentedMirror()">날짜별 기록 복사</button><button id="segmented-toggle" onclick="toggleSegmentedMirror()">자동 복사 시작</button><button id="segmented-export" onclick="exportSegmentedFamily()" disabled>분할 검증본 내려받기</button><button id="segmented-prev" onclick="exportSegmentedFamily(\'previous\')" disabled>직전 분할 검증본 내려받기</button><p class="muted">기기 안에서만 동작합니다. 자동 복사는 성공한 저장 이후에 진행되며 즉시 앱을 닫으면 다음 실행에서 다시 확인합니다. 별도 백업을 함께 보관하세요.</p></article>'}
async function refreshSegmentedStatus(){
 const el=$('segmented-status');if(!el||!parentMode)return;
 $('segmented-toggle').textContent=segmentedEnabled()?'자동 복사 중지':'자동 복사 시작';
 try{const h=await segmentedHeads();if(!parentMode||$('segmented-status')!==el)return;
  const latest=h.latest?await readSegmentedFamily():null,prev=h.previous?await readSegmentedFamily('previous').catch(()=>null):null;
  if(!parentMode||$('segmented-status')!==el)return;
  $('segmented-count').textContent=latest?'검증된 날짜 '+latest.entries.filter(e=>e.key.includes('/day/')).length+'일 · 이력 구간 '+latest.entries.filter(e=>e.key.includes('/history/')).length+'개 · '+(latest.bytes/1024).toFixed(1)+' KiB':'아직 분할 복사본이 없습니다.';
  $('segmented-export').disabled=!latest;$('segmented-prev').disabled=!prev;
  if(!segmentedStatusMessage&&!segmentedBusy)el.textContent=latest?'검증 복사본 · '+longtermTime(latest.createdAt):'아직 분할 복사본이 없습니다.';
 }catch{if(parentMode&&$('segmented-status')===el){el.textContent='분할 저장소 검증 실패. 기존 원본은 그대로입니다.';$('segmented-export').disabled=true;try{$('segmented-prev').disabled=!(await readSegmentedFamily('previous'))}catch{}}}
}
function toggleSegmentedMirror(){if(!parentOnly())return;try{if(segmentedEnabled()){localStorage.removeItem(segmentedAutoKey);clearTimeout(segmentedTimer);segmentedPending=false;segmentedStatusMessage='자동 복사 중지 · 보관된 복사본은 유지'}else{localStorage.setItem(segmentedAutoKey,'1');scheduleSegmentedMirror();segmentedStatusMessage='자동 복사 시작 · 검증 대기'}showSegmentedMessage();refreshSegmentedStatus()}catch{segmentedStatusMessage='자동 복사 설정 실패';showSegmentedMessage()}}
async function exportSegmentedFamily(which='latest'){if(!parentOnly()||segmentedBusy)return;const el=$('segmented-status');try{const x=await readSegmentedFamily(which);if(!parentMode||$('segmented-status')!==el)return;if(!x)throw Error('no copy');exportJson(x.data,'learning-family-segmented-'+which+'-'+today()+'.json')}catch{if(parentMode&&$('segmented-status')===el)el.textContent='분할 복사본 검증 실패.'}}
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('storage',e=>{if(e.key===segmentedAutoKey){if(segmentedEnabled())scheduleSegmentedMirror();else clearTimeout(segmentedTimer)}else if(e.key===null||journalKey(e.key))scheduleSegmentedMirror()});
