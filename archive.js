// Opt-in local archive: immutable IndexedDB blocks + synchronous, small
// localStorage delta. A completed save is durable before the UI reports it.
// No cloud/PIN records are stored here. Old referenced blocks are not pruned.
const archiveFormat='kids-learning-profile-archive-v1',archiveDb='kids-learning-profile-archive-v1',archiveLimit=128*1024;
const archiveCache=new Map(),archiveTimers=new Map(),archiveRunning=new Set();
let archiveManualBusy=false,archiveRestoreBusy=false,archiveNotice='';
const archiveJson=x=>JSON.stringify(x);
function archiveEqual(a,b){return archiveJson(a)===archiveJson(b)}
function archiveChecksum(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')}
function archiveRef(id,sha){return id+':'+sha}
function archiveEnvelopeValue(raw){
 if(typeof raw!=='string'||!raw.includes(archiveFormat))return null;
 const x=JSON.parse(raw);return x?.format===archiveFormat?x:null
}
function archiveEnvelopeValid(x,id){
 return x&&x.format===archiveFormat&&x.id===id&&typeof x.base==='string'&&/^[a-f0-9]{64}$/.test(x.base)&&
  objectRecord(x.delta)&&typeof x.check==='string'&&x.check===archiveChecksum(archiveJson([x.id,x.base,x.delta]))
}
function archiveParts(p,id){
 if(!validProfile(p,id))throw Error('invalid archive profile');
 const meta=Object.fromEntries(Object.entries(p).filter(([k])=>!['records','history'].includes(k)));
 const order=Object.keys(p),historyType=!Object.prototype.hasOwnProperty.call(p,'history')?'absent':p.history===null?'null':'array';
 const parts=[{key:'meta',raw:archiveJson({meta,order,historyType})}];
 for(const [day,plan] of Object.entries(p.records))parts.push({key:'day/'+day,raw:archiveJson(plan)});
 if(historyType==='array')for(let i=0;i<p.history.length;i+=128)parts.push({key:'history/'+i/128,raw:archiveJson(p.history.slice(i,i+128))});
 return parts
}
function archiveJoin(parts,id){
 if(!Array.isArray(parts)||parts[0]?.key!=='meta'||new Set(parts.map(x=>x.key)).size!==parts.length)throw Error('archive segments');
 const m=JSON.parse(parts[0].raw),recordPairs=[],history=[];
 if(!objectRecord(m.meta)||!Array.isArray(m.order)||new Set(m.order).size!==m.order.length||!['array','absent','null'].includes(m.historyType)||
  ['records','history'].some(k=>Object.prototype.hasOwnProperty.call(m.meta,k)))throw Error('archive metadata');
 let hi=0;for(const b of parts.slice(1)){
  const v=JSON.parse(b.raw);
  if(/^day\/\d{4}-\d{2}-\d{2}$/.test(b.key))recordPairs.push([b.key.slice(4),v]);
  else if(b.key==='history/'+hi&&m.historyType==='array'&&Array.isArray(v)&&v.length>0&&v.length<=128&&history.length%128===0){hi++;history.push(...v)}
  else throw Error('archive segment key')
 }
 const fields=new Map(Object.entries(m.meta));fields.set('records',Object.fromEntries(recordPairs));
 if(m.historyType!=='absent')fields.set('history',m.historyType==='null'?null:history);
 if(m.order.length!==fields.size||m.order.some(k=>!fields.has(k)))throw Error('archive field order');
 const p=Object.fromEntries(m.order.map(k=>[k,fields.get(k)]));if(!validProfile(p,id))throw Error('archive profile invalid');return p
}
function archiveDelta(base,p){
 const fields=[],removed=[];
 for(const k of Object.keys(base))if(k!=='records'&&k!=='history'&&!Object.prototype.hasOwnProperty.call(p,k))removed.push(k);
 for(const [k,v] of Object.entries(p))if(k!=='records'&&k!=='history'&&(!Object.prototype.hasOwnProperty.call(base,k)||!archiveEqual(v,base[k])))fields.push([k,v]);
 const days=[],deleted=[];for(const d of Object.keys(base.records))if(!Object.prototype.hasOwnProperty.call(p.records,d))deleted.push(d);
 for(const [d,v] of Object.entries(p.records))if(!Object.prototype.hasOwnProperty.call(base.records,d)||!archiveEqual(v,base.records[d]))days.push([d,v]);
 const natural=[...Object.keys(base.records).filter(k=>!deleted.includes(k)),...days.filter(([k])=>!Object.prototype.hasOwnProperty.call(base.records,k)).map(x=>x[0])];
 const patch={order:Object.keys(p),fields,removed,days,deleted};
 if(!archiveEqual(natural,Object.keys(p.records)))patch.recordOrder=Object.keys(p.records);
 const bh=base.history,ph=p.history;
 if(Object.prototype.hasOwnProperty.call(base,'history')!==Object.prototype.hasOwnProperty.call(p,'history')||(!Array.isArray(bh)||!Array.isArray(ph))&&!archiveEqual(bh,ph)){
  if(!Object.prototype.hasOwnProperty.call(p,'history'))patch.history={mode:'absent'};
  else if(ph===null)patch.history={mode:'null'};
  else patch.history={mode:'array',prefix:0,tail:ph}
 }else if(Array.isArray(bh)&&Array.isArray(ph)){
  let i=0;while(i<bh.length&&i<ph.length&&archiveEqual(bh[i],ph[i]))i++;
  if(i!==bh.length||i!==ph.length)patch.history={mode:'array',prefix:i,tail:ph.slice(i)}
 }
 return patch
}
function archiveApply(base,delta,id){
 if(!objectRecord(delta)||!Array.isArray(delta.order)||new Set(delta.order).size!==delta.order.length)throw Error('archive delta');
 const map=new Map(Object.entries(base)),days=new Map(Object.entries(base.records));
 function edit(m,rem,changes,allowed){
  if(!Array.isArray(rem)||!Array.isArray(changes)||new Set(rem).size!==rem.length||new Set(changes.map(x=>x?.[0])).size!==changes.length)throw Error('archive edits');
  for(const k of rem){if(!allowed(k)||!m.has(k))throw Error('archive removal');m.delete(k)}
  for(const x of changes){if(!Array.isArray(x)||x.length!==2||!allowed(x[0])||rem.includes(x[0]))throw Error('archive change');m.set(x[0],x[1])}
 }
 edit(map,delta.removed,delta.fields,k=>typeof k==='string'&&!['records','history'].includes(k));
 edit(days,delta.deleted,delta.days,k=>typeof k==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(k));
 const order=delta.recordOrder??[...days.keys()];
 if(!Array.isArray(order)||order.length!==days.size||new Set(order).size!==days.size||order.some(k=>!days.has(k)))throw Error('archive day order');
 map.set('records',Object.fromEntries(order.map(k=>[k,days.get(k)])));
 if(delta.history){
  const h=delta.history;if(h.mode==='absent')map.delete('history');else if(h.mode==='null')map.set('history',null);
  else if(h.mode==='array'&&Number.isInteger(h.prefix)&&h.prefix>=0&&h.prefix<=(Array.isArray(base.history)?base.history.length:0)&&Array.isArray(h.tail))
   map.set('history',[...(base.history||[]).slice(0,h.prefix),...h.tail]);
  else throw Error('archive history delta')
 }
 if(delta.order.length!==map.size||delta.order.some(k=>!map.has(k)))throw Error('archive order');
 const p=Object.fromEntries(delta.order.map(k=>[k,map.get(k)]));
 if(!validProfile(p,id))throw Error('archive profile invalid');return p
}
function archiveDecode(id,raw){
 const x=archiveEnvelopeValue(raw);
 if(!x)return raw===null?freshProfile():JSON.parse(raw);
 if(!archiveEnvelopeValid(x,id))throw Error('archive checksum');
 const row=archiveCache.get(archiveRef(id,x.base));if(!row)throw Error('archive unavailable');
 return archiveApply(JSON.parse(row.raw),x.delta,id)
}
function archiveEncode(id,p,prior){
 const x=archiveEnvelopeValue(prior);
 if(!x)return archiveJson(p);
 if(!archiveEnvelopeValid(x,id))throw Error('archive checksum');
 const b=archiveCache.get(archiveRef(id,x.base));if(!b)throw Error('archive unavailable');
 const delta=archiveDelta(JSON.parse(b.raw),p),s=archiveJson({format:archiveFormat,id,base:x.base,delta,check:archiveChecksum(archiveJson([id,x.base,delta]))});
 if(!archiveEqual(archiveDecode(id,s),p))throw Error('archive delta roundtrip');return s
}
function archiveOpen(){return new Promise((resolve,reject)=>{
 if(typeof indexedDB==='undefined'){reject(Error('IndexedDB unavailable'));return}
 let done=false;const req=indexedDB.open(archiveDb,1);
 req.onupgradeneeded=()=>{const db=req.result;db.createObjectStore('heads',{keyPath:'key'});db.createObjectStore('blocks',{keyPath:'key'})};
 req.onsuccess=()=>{if(done){req.result.close();return}done=true;req.result.onversionchange=()=>req.result.close();resolve(req.result)};
 req.onerror=()=>{done=true;reject(req.error||Error('archive open'))};req.onblocked=()=>{done=true;reject(Error('archive blocked'))}
})}
const archiveBlockKey=(id,key,sha)=>archiveJson([id,key,sha]);
async function archiveRead(id,sha){
 const db=await archiveOpen();let h,rows;
 try{
  const tx=db.transaction(['heads','blocks'],'readonly'),done=txDone(tx);
  h=await longtermRequest(tx.objectStore('heads').get(archiveRef(id,sha)));
  if(!h||h.id!==id||h.sha!==sha||!Array.isArray(h.entries)||h.entries.length<1||h.entries.length>10000||new Set(h.entries.map(e=>e?.key)).size!==h.entries.length||h.entries.some(e=>!e||typeof e.key!=='string'||!/^([a-f0-9]{64})$/.test(e.sha)||!Number.isSafeInteger(e.length)||e.length<0)) {await done;throw Error('archive head missing')}
  rows=await Promise.all(h.entries.map(e=>longtermRequest(tx.objectStore('blocks').get(archiveBlockKey(id,e.key,e.sha)))));await done
 }finally{db.close()}
 if(await longtermDigest(archiveJson([id,h.entries]))!==sha)throw Error('archive head digest');
 const parts=await Promise.all(h.entries.map(async(e,i)=>{
  const b=rows[i];if(typeof b?.raw!=='string'||b.raw.length!==e.length||await longtermDigest(b.raw)!==e.sha)throw Error('archive block digest');return {key:e.key,raw:b.raw}
 }));
 const p=archiveJoin(parts,id),raw=archiveJson(p),r={id,sha,raw,entries:h.entries.length};archiveCache.set(archiveRef(id,sha),r);return r
}
async function archivePut(id,p){
 const parts=await Promise.all(archiveParts(p,id).map(async b=>({...b,sha:await longtermDigest(b.raw),length:b.raw.length})));
 const entries=parts.map(({key,sha,length})=>({key,sha,length})),sha=await longtermDigest(archiveJson([id,entries])),key=archiveRef(id,sha);
 const db=await archiveOpen();let written=0,reused=0;
 try{
  const tx=db.transaction(['heads','blocks'],'readwrite'),done=txDone(tx),hs=tx.objectStore('heads'),bs=tx.objectStore('blocks');
  try{
   const old=await longtermRequest(hs.get(key));if(old&&!archiveEqual(old,{key,id,sha,entries}))throw Error('archive head conflict');
   await Promise.all(parts.map(async b=>{const k=archiveBlockKey(id,b.key,b.sha),old=await longtermRequest(bs.get(k));if(old){if(old.raw!==b.raw)throw Error('archive block conflict');reused++}else{bs.put({key:k,raw:b.raw});written++}}));
   if(!old)hs.put({key,id,sha,entries})
  }catch(e){try{tx.abort()}catch{}try{await done}catch{}throw e}
  await done
 }finally{db.close()}
 const read=await archiveRead(id,sha);if(read.raw!==archiveJson(p))throw Error('archive readback');
 return {...read,written,reused}
}
async function archiveStage(id,p){
 const r=await archivePut(id,p),delta=archiveDelta(p,p),encoded=archiveJson({format:archiveFormat,id,base:r.sha,delta,check:archiveChecksum(archiveJson([id,r.sha,delta]))});
 if(!archiveEqual(archiveDecode(id,encoded),p))throw Error('archive stage readback');
 return {encoded,...r}
}
// Read only the known profile/recovery keys, not other site/account values.
function archiveBootRefs(){
 const refs=new Map(),add=(id,raw)=>{try{const x=archiveEnvelopeValue(raw);if(x&&x.id===id&&typeof x.base==='string'&&/^[a-f0-9]{64}$/.test(x.base))refs.set(archiveRef(id,x.base),[id,x.base])}catch{}};
 const pids=['primary','secondary'];for(const id of pids)for(const k of [profileKey(id),profileKey(id)+'-before-restore'])add(id,localStorage.getItem(k));
 for(const key of [familyRecoveryKey,pendingFamilyKey,'learning-family-recovery']){
  try{const j=JSON.parse(localStorage.getItem(key)||'null');
   if(Array.isArray(j))pids.forEach((id,i)=>add(id,j[i]));
   else if(Array.isArray(j?.values))for(const [k,r] of j.values)for(const id of pids)if(k===profileKey(id))add(id,r)
  }catch{}
 }
 return [...refs.values()]
}
function archiveNeedsBoot(){try{return archiveBootRefs().length>0}catch{return false}}
async function archivePreload(){const refs=archiveBootRefs();await Promise.all(refs.map(async([id,sha])=>{try{await archiveRead(id,sha)}catch{}}))}
function archiveProfileEnabled(id){try{return !!archiveEnvelopeValue(localStorage.getItem(profileKey(id)))}catch{return false}}
function archiveShow(){const e=document.getElementById('archive-message');if(e)e.textContent=archiveNotice}
async function archiveCompact(id,manual=false){
 if(archiveRunning.has(id)||archiveRestoreBusy||typeof kidsCloudBusy==='boolean'&&kidsCloudBusy||storageBlocked||saveFailed||localStorage.getItem(pendingFamilyKey)!==null)return false;
 if(!manual&&!archiveProfileEnabled(id))return false;
 const run=async()=>{
  const key=profileKey(id),old=localStorage.getItem(key);
  if(id===activeProfile)checkSnapshot(id);
  const p=committedProfile(id),before=archiveJson(p),staged=await archiveStage(id,p);
  if(!(await kidsAutoNoOtherTab()))return false;
  // The logical data must be identical; no replacement after any other save,
  // profile drift, unsaved state or changed parent authorization.
  if(storageBlocked||saveFailed||archiveRestoreBusy||manual&&!parentMode||localStorage.getItem(key)!==old||
    archiveJson(committedProfile(id))!==before||localStorage.getItem(pendingFamilyKey)!==null)return false;
  if(id===activeProfile)checkSnapshot(id);
  localStorage.setItem(key,staged.encoded);
  if(localStorage.getItem(key)!==staged.encoded)throw Error('archive switch readback');
  if(id===activeProfile)rememberSnapshot(id);
  if(archiveJson(committedProfile(id))!==before)throw Error('archive logical readback');
  archiveTrimMemory();archiveNotice='장기 저장 전환 완료 · 보관 '+staged.entries+'개 구간 · 현재 기기 기록 유지';archiveShow();return true
 };
 archiveRunning.add(id);
 try{
  // A second app tab must not race an archive pointer switch. Use the
  // existing presence gate and a separate compaction mutex. The original
  // profile snapshot check is also retained immediately before committing.
  if(typeof kidsAutoNoOtherTab!=='function'||!navigator.locks||!(await kidsAutoNoOtherTab()))return false;
  return await navigator.locks.request('kids-learning-profile-archive:'+id,{ifAvailable:true},async lock=>{
   if(!lock||!(await kidsAutoNoOtherTab()))return false;return run()
  })
 }catch{archiveNotice='장기 저장 전환 미확인. 기존 저장 상태를 확인해 주세요.';archiveShow();return false}
 finally{archiveRunning.delete(id)}
}
function archiveSchedule(id){
 if(!archiveProfileEnabled(id))return;
 try{if((localStorage.getItem(profileKey(id))||'').length*2<archiveLimit)return}catch{return}
 clearTimeout(archiveTimers.get(id));archiveTimers.set(id,setTimeout(()=>{archiveTimers.delete(id);archiveCompact(id,false)},900))
}
function archiveCard(){
 const enabled=archiveProfileEnabled(activeProfile);
 return '<article class="storage-health" id="archive-card"><h3>장기 학습 기록 저장</h3><p>'+(enabled?'이 자녀는 날짜와 풀이 기록을 기기 내 장기 저장소에 보관합니다. 새 기록은 즉시 저장하고, 일정 크기마다 안전하게 정리합니다.':'기존 학습 기록이 많아지면 장기 저장소로 전환할 수 있습니다.')+'</p><p id="archive-message" role="status"></p><button id="archive-enable" onclick="archiveEnable()">'+(enabled?'보관 상태 새로 정리':'이 자녀 장기 저장 사용')+'</button>'+(enabled?'<button type="button" onclick="archiveExportBase()">마지막 기준 복사본 내려받기</button><p class="muted">기록 오류가 있을 때 복구용으로 이용하세요. 기준 복사본에는 이후 변경분이 없을 수 있습니다.</p>':'')+'<p class="muted">기존 날짜·풀이·임시 입력은 유지됩니다. 다른 앱 탭을 닫고 진행하세요. 기기 초기화에 대비하여 가족 백업을 별도로 보관하세요.</p></article>'
}
async function archiveEnable(){
 if(!parentOnly()||archiveManualBusy||holdLearning())return;
 if(!confirm('이 자녀의 현재 기록을 기기 내 장기 저장소에 검증 복사한 뒤 저장 방식을 전환할까요? 학습 기록과 부모 PIN은 유지합니다.'))return;
 const id=activeProfile,button=document.getElementById('archive-enable');archiveManualBusy=true;if(button)button.disabled=true;
 archiveNotice='기존 기록 복사 및 재조회 검증 중';archiveShow();
 try{if(!await archiveCompact(id,true)){archiveNotice='전환하지 않았어요. 다른 배움탐험 탭을 닫고 저장 상태를 확인해 주세요.';archiveShow();return}if(parentMode&&id===activeProfile){const b=document.getElementById('archive-enable');if(b)b.textContent='보관 상태 새로 정리';const h=document.getElementById('storage-health-card');if(h)h.outerHTML=storageHealthCard()}}
 finally{archiveManualBusy=false;if(button)button.disabled=false}
}
// Prepared restore preserves the physical prior journal. Large incoming or
// already archived records are staged in IndexedDB first. No pointer effect
// until both validated target and prior recovery archives are ready.
function archivePhysicalFamilySnapshot(){
 return snapshotJournal(auxiliaryKeys())
}
function archiveRestoreNeeded(x){
 return familyIds.some(id=>archiveProfileEnabled(id)||archiveJson(x.profiles[id]).length*2>=1024*1024||
   (localStorage.getItem(profileKey(id))||'').length*2>=1024*1024)
}
async function replaceFamilyPrepared(x,guard=()=>{}){
 if(!validFamily(x))throw Error('invalid family');
 if(!archiveRestoreNeeded(x)){await guard(false);return replaceFamily(x)}
 if(archiveRestoreBusy)throw Error('archive restore busy');archiveRestoreBusy=true;try{
 recoverPendingFamily();const old=archivePhysicalFamilySnapshot(),oldByKey=new Map(old.values),prepared=new Map(),prior=new Map(old.values);
 for(const id of familyIds){
  const key=profileKey(id),oldRaw=oldByKey.get(key),p=x.profiles[id];
  if(archiveProfileEnabled(id)||archiveJson(p).length*2>=1024*1024)prepared.set(key,(await archiveStage(id,p)).encoded);
  else prepared.set(key,archiveJson(p));
  if(oldRaw!==null&&!archiveEnvelopeValue(oldRaw)&&oldRaw.length*2>=1024*1024)prior.set(key,(await archiveStage(id,archiveDecode(id,oldRaw))).encoded)
 }
 if(typeof kidsAutoNoOtherTab!=='function'||!(await kidsAutoNoOtherTab()))throw Error('other tabs');
 await guard(true);
 if(!(await kidsAutoNoOtherTab())||localStorage.getItem(pendingFamilyKey)!==null||!archiveEqual(archivePhysicalFamilySnapshot(),old))throw Error('source changed');
 const pending=new Map(x.version===2?x.auxiliary:[]),keys=[...new Set([...auxiliaryKeys(),...pending.keys()])];
 const target={version:2,values:[...familyIds.map(id=>[profileKey(id),prepared.get(profileKey(id))]),...keys.map(k=>[k,pending.get(k)??null])]};
 const prev={version:2,values:[...familyIds.map(id=>[profileKey(id),prior.get(profileKey(id))??null]),...keys.map(k=>[k,prior.get(k)??null])]};
 applyFamilyTransaction(target,prev);
 for(const id of familyIds)if(!archiveEqual(committedProfile(id),x.profiles[id]))throw Error('archive family readback')
 }finally{archiveRestoreBusy=false}
}
async function replaceProfilePrepared(id,p,guard=()=>{}){
 if(!validProfile(p,id))throw Error('invalid backup');
 const key=profileKey(id),raw=localStorage.getItem(key);
 if(!archiveProfileEnabled(id)&&archiveJson(p).length*2<1024*1024&&(raw||'').length*2<1024*1024){guard();return replaceProfile(id,p)}
 if(archiveRestoreBusy)throw Error('archive restore busy');archiveRestoreBusy=true;try{
 const target=await archiveStage(id,p);let prior=raw;
 if(raw!==null&&!archiveEnvelopeValue(raw)){let before;try{before=archiveDecode(id,raw)}catch{}if(before&&validProfile(before,id))prior=(await archiveStage(id,before)).encoded}
 if(typeof kidsAutoNoOtherTab!=='function'||!(await kidsAutoNoOtherTab()))throw Error('other tabs');
 await guard(true);if(!(await kidsAutoNoOtherTab())||localStorage.getItem(pendingFamilyKey)!==null||localStorage.getItem(key)!==raw)throw Error('source changed');
 if(prior!==null){localStorage.setItem(key+'-before-restore',prior);if(localStorage.getItem(key+'-before-restore')!==prior)throw Error('recovery readback')}
 localStorage.setItem(key,target.encoded);if(localStorage.getItem(key)!==target.encoded||!archiveEqual(committedProfile(id),p))throw Error('archive replace readback');
 rememberSnapshot(id);setProfileQuarantine(id,false);return p
 }finally{archiveRestoreBusy=false}
}
function archiveEmergencyBases(){
 // Include only referenced, verified cached bases, not unrelated older
 // snapshots, tokens or parental security entries. A corrupt/missing base
 // is explicitly reported rather than silently reconstructed.
 const bases=[],missing=[];
 for(const [id,sha] of archiveBootRefs()){const r=archiveCache.get(archiveRef(id,sha));if(r)bases.push([id,sha,r.raw]);else missing.push([id,sha])}
 return {bases,missing}
}

function validateArchiveJournal(j){
 for(const [key,raw] of j.values){
  const id=familyIds.find(id=>profileKey(id)===key);
  if(id&&archiveEnvelopeValue(raw)&&!validProfile(archiveDecode(id,raw),id))throw Error('archive recovery unavailable')
 }
}
function verifyPreparedArchiveRecovery(original,prepared){
 const before=new Map(original.values),after=new Map(prepared.values);
 if(before.size!==after.size)throw Error('archive recovery shape');
 for(const [key,raw] of before){
  if(!after.has(key))throw Error('archive recovery shape');
  const next=after.get(key);if(next===raw)continue;
  const id=familyIds.find(id=>profileKey(id)===key);
  if(!id||!archiveEqual(archiveDecode(id,raw),archiveDecode(id,next)))throw Error('archive recovery changed')
 }
}

function archiveTrimMemory(){
 try{const refs=new Set(archiveBootRefs().map(([id,sha])=>archiveRef(id,sha)));for(const k of archiveCache.keys())if(!refs.has(k))archiveCache.delete(k)}catch{}
}

async function archiveExportBase(){
 if(!parentOnly())return;
 const id=activeProfile,screen=document.getElementById('archive-card');
 try{
  const x=archiveEnvelopeValue(localStorage.getItem(profileKey(id)));
  if(!x||x.id!==id||!/^([a-f0-9]{64})$/.test(x.base))throw Error('archive reference unavailable');
  const base=await archiveRead(id,x.base);
  if(!parentMode||id!==activeProfile||document.getElementById('archive-card')!==screen)return;
  exportJson({...JSON.parse(base.raw),profile:id},'learning-archive-baseline-'+id+'-'+today()+'.json');
  archiveNotice='기준 복사본을 내려받았어요. 이후 작성한 변경분은 포함되지 않을 수 있습니다.';archiveShow()
 }catch{if(parentMode&&id===activeProfile){archiveNotice='검증 가능한 기준 복사본을 읽지 못했어요. 기존 백업을 확인해 주세요.';archiveShow()}}
}
