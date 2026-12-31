function profileKey(id){return id==='secondary'?'learning-v1-secondary':'learning-v1'}
function freshProfile(){return {records:{},config:{weekday:25,weekend:20},stars:0}}
const objectRecord=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
function normalizeExplorerName132(x){return typeof x==='string'?x.normalize('NFC').trim():null}
function validExplorerName132(x){return x===undefined||typeof x==='string'&&normalizeExplorerName132(x)===x&&[...x].length<=20&&!/[\u0000-\u001f\u007f]/.test(x)}

function validProfile(s,id){if(!objectRecord(s)||!objectRecord(s.records)||!objectRecord(s.config)||!Number.isSafeInteger(s.stars)||s.stars<0||(s.profile&&s.profile!==id))return false;
if(s.diary138!==undefined&&(typeof validDiary138!=='function'||!validDiary138(s.diary138)))return false;
if(s.reflections!=null&&!validReflections(s.reflections))return false;
if(!validCuriosity122(s.curiosity122))return false;
if(s.explorerStyle!=null&&!validExplorerStyle(s.explorerStyle))return false;
if(!validExplorerName132(s.explorerName132))return false;
if(s.playgroundUnlocked138!==undefined&&(!Array.isArray(s.playgroundUnlocked138)||new Set(s.playgroundUnlocked138).size!==s.playgroundUnlocked138.length||!s.playgroundUnlocked138.every(id=>typeof id==='string'&&(Object.hasOwn(playgroundGateTable128,id)||id.startsWith('challenge-')&&Object.hasOwn(preschoolCategories,id.slice(10))))))return false;
if(s.profileCharacter!=null&&(!Number.isInteger(s.profileCharacter)||s.profileCharacter<0||s.profileCharacter>5))return false;
if(s.profileAccessory!=null&&(!Number.isInteger(s.profileAccessory)||s.profileAccessory<0||s.profileAccessory>3))return false;
if(s.preschoolDays!=null&&(!Array.isArray(s.preschoolDays)||new Set(s.preschoolDays).size!==s.preschoolDays.length||!s.preschoolDays.every(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d))))return false;
if(s.preschoolExposure78!==undefined&&!validPreschoolExposure78(s.preschoolExposure78))return false;
if(!validPreschoolChallengeExposure84(s.preschoolChallengeExposure84))return false;
if(!validPreschoolPlacement85(s.preschoolPlacement85))return false;
if(!validPreAdaptive86(s.preschoolAdaptive86))return false;
if(!validEnglishExposure87(s.preschoolEnglishExposure87))return false;
if(!validPreCalendar88(s.preschoolDaily88))return false;
if(!validVariantExposure89(s.preschoolVariantExposure89))return false;
if(s.preschoolParticipation!=null&&!validPreschoolParticipation(s.preschoolParticipation))return false;
if(s.diagnostic!=null&&!validDiagnostic(s.diagnostic))return false;
if(s.allowance!=null&&!validAllowance(s.allowance))return false;
if(s.history!=null&&(!Array.isArray(s.history)||!s.history.every(validAttempt)))return false;
const c=s.config;if(c.voice!=null&&!validVoicePrefs(c.voice))return false;if(c.entryYear!=null&&!validEntryYear(c.entryYear))return false;for(const k of ['weekday','weekend','friday','sunday'])if(c[k]!=null&&(!Number.isInteger(c[k])||c[k]<0||c[k]>60))return false;
if(c.days!=null&&(!Array.isArray(c.days)||c.days.length!==7||!c.days.every(n=>Number.isInteger(n)&&n>=0&&n<=60)))return false;
if(c.difficulty!=null&&!['auto','0','1','2'].includes(String(c.difficulty)))return false;
if(s.buildings!=null&&(!Array.isArray(s.buildings)||new Set(s.buildings).size!==s.buildings.length||!s.buildings.every(n=>Number.isInteger(n)&&n>=0&&n<4)))return false;
if(s.visited!=null&&(!Array.isArray(s.visited)||!s.visited.every(n=>Number.isInteger(n)&&n>=0&&n<4)))return false;
if(s.games!=null&&!objectRecord(s.games))return false;
if(s.miniGameSessions!=null&&!validMiniSessions(s.miniGameSessions))return false;
return Object.entries(s.records).every(([d,r])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&objectRecord(r)&&Array.isArray(r.targets)&&r.targets.length===3&&r.targets.every(n=>Number.isInteger(n)&&n>=0&&n<=60)&&objectRecord(r.answers)&&validFamilyTalk91(r.familyTalk91,d,'school')&&Object.entries(r.answers).every(([k,a])=>{let m=/^(문해력|수학|영어):(\d+)$/.exec(k);return m&&Number(m[2])<r.targets[['문해력','수학','영어'].indexOf(m[1])]&&objectRecord(a)&&typeof a.first==='boolean'&&typeof a.last==='boolean'&&(a.firstReadingSupport146===undefined||a.firstReadingSupport146==='audio'&&m[1]!=='수학')})&&(r.questions==null||(objectRecord(r.questions)&&Object.values(r.questions).every(validQuestion))));}
// storageBlocked describes the active child's view; quarantine is profile-specific.
let storageBlocked=false,storageJournalBlocked=false;
const quarantinedProfiles=new Set();
function profileIsActive(id){try{return typeof activeProfile==='undefined'||activeProfile===id}catch{return true}}
function setProfileQuarantine(id,blocked){
 if(blocked)quarantinedProfiles.add(id);else quarantinedProfiles.delete(id);
 if(profileIsActive(id))storageBlocked=storageJournalBlocked||blocked
}
function profileQuarantined(id){return quarantinedProfiles.has(id)}
const loadedRaw=new Map();
function checkSnapshot(id){if(loadedRaw.has(id)&&localStorage.getItem(profileKey(id))!==loadedRaw.get(id))throw Error("record changed in another tab")}
function rememberSnapshot(id){loadedRaw.set(id,localStorage.getItem(profileKey(id)))}
const pendingFamilyKey='learning-family-pending';
const familyRecoveryKey='learning-family-recovery-v2';
function auxKey(k){return typeof k==='string'&&(/^(learning-draft-v1):(primary|secondary):.{1,350}$/.test(k)||/^learning-practice-v1:(primary|secondary):[a-z0-9-]{1,80}$/.test(k))}
function journalKey(k){return typeof k==='string'&&(familyIds.some(id=>profileKey(id)===k)||auxKey(k))}
function auxiliaryKeys(){const keys=[];if(typeof localStorage.key!=='function')return keys;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(auxKey(k))keys.push(k)}return [...new Set(keys)].sort()}
function validAuxEntry(pair){
 if(!Array.isArray(pair)||pair.length!==2||!auxKey(pair[0])||typeof pair[1]!=='string'||pair[1].length>30000)return false;
 try{const value=JSON.parse(pair[1]);if(pair[0].startsWith('learning-draft-v1:'))return objectRecord(value)&&Object.keys(value).length<=32&&Object.entries(value).every(([k,v])=>/^[a-zA-Z0-9_-]{1,60}$/.test(k)&&draftFieldValid(decodeURIComponent(pair[0].split(':').slice(2).join(':')),k,v));
 const id=pair[0].split(':').at(-1);return units.some(u=>u.id===id)&&validPracticeSnapshot(value,id)
 }catch{return false}
}
function validAuxiliary(list){return Array.isArray(list)&&list.length<=5000&&list.every(validAuxEntry)&&new Set(list.map(x=>x[0])).size===list.length}
function validJournal(j){return j?.version===2&&Array.isArray(j.values)&&j.values.length>=2&&j.values.length<=10002&&new Set(j.values.map(x=>x?.[0])).size===j.values.length&&j.values.every(x=>Array.isArray(x)&&x.length===2&&journalKey(x[0])&&(x[1]===null||typeof x[1]==='string'))&&familyIds.every(id=>j.values.some(x=>x[0]===profileKey(id)))}
function applyJournal(j,allowInvalidArchive=false){
 if(!validJournal(j))throw Error('invalid recovery journal');
 if(!allowInvalidArchive&&typeof validateArchiveJournal==='function')validateArchiveJournal(j);
 // Remove/shrink before expanding to reduce quota pressure during both
 // restore and rollback.
 for(const [key,raw] of j.values)if(raw===null)localStorage.removeItem(key);
 const changes=j.values.filter(x=>x[1]!==null).map(([key,raw])=>({key,raw,delta:raw.length-(localStorage.getItem(key)?.length||0)})).sort((a,b)=>a.delta-b.delta);
 for(const {key,raw} of changes)localStorage.setItem(key,raw);
 for(const [key,raw] of j.values)if(localStorage.getItem(key)!==raw)throw Error('family readback mismatch')
}
function recoverPendingFamily(){
 const raw=localStorage.getItem(pendingFamilyKey);if(raw===null)return;
 const previous=JSON.parse(raw);
 if(Array.isArray(previous)){
  if(previous.length!==2||!previous.every(x=>x===null||typeof x==='string'))throw Error('invalid legacy recovery journal');
  for(let i=0;i<familyIds.length;i++){const key=profileKey(familyIds[i]);if(previous[i]===null)localStorage.removeItem(key);else localStorage.setItem(key,previous[i])}
 }else if(previous?.version===3&&previous.recovery===familyRecoveryKey){const j=JSON.parse(localStorage.getItem(familyRecoveryKey)||'null');applyJournal(j,true)}else applyJournal(previous,true);
 localStorage.removeItem(pendingFamilyKey)
}
function snapshotJournal(keys){const uniq=[...new Set([...familyIds.map(profileKey),...keys])];return {version:2,values:uniq.map(k=>[k,localStorage.getItem(k)])}}
function applyFamilyTransaction(target,preparedPrevious=null){
 if(!validJournal(target))throw Error('invalid family transaction');
 if(typeof validateArchiveJournal==='function')validateArchiveJournal(target);
 recoverPendingFamily();const previous=preparedPrevious||snapshotJournal(target.values.map(x=>x[0]));
 if(!validJournal(previous))throw Error('invalid prepared recovery');
 if(preparedPrevious&&typeof verifyPreparedArchiveRecovery==='function')verifyPreparedArchiveRecovery(snapshotJournal(target.values.map(x=>x[0])),preparedPrevious);
 // Persist recovery before modifying any records. Quota failure must not
 // result in partial restoration or silent loss.
 // One full recovery copy plus tiny pending pointer, rather than two
 // duplicates of the entire family data; no target changes before both writes.
 const recoveryRaw=JSON.stringify(previous),pointer=JSON.stringify({version:3,recovery:familyRecoveryKey});
 localStorage.setItem(familyRecoveryKey,recoveryRaw);
 if(localStorage.getItem(familyRecoveryKey)!==recoveryRaw)throw Error('recovery readback mismatch');
 localStorage.setItem(pendingFamilyKey,pointer);
 if(localStorage.getItem(pendingFamilyKey)!==pointer)throw Error('pending pointer readback mismatch');
 try{applyJournal(target);localStorage.removeItem(pendingFamilyKey);for(const id of familyIds)rememberSnapshot(id);auxObserved.clear();quarantinedProfiles.clear();storageJournalBlocked=false;storageBlocked=false}
 catch(e){recoverPendingFamily();for(const id of familyIds)rememberSnapshot(id);auxObserved.clear();throw e}
}
function profileFromRaw(id,raw){return typeof archiveDecode==="function"?archiveDecode(id,raw):raw===null?freshProfile():JSON.parse(raw)}
function loadProfile(id){
 try{recoverPendingFamily();storageJournalBlocked=false}catch{storageJournalBlocked=true;storageBlocked=true;return freshProfile()}
 try{const raw=localStorage.getItem(profileKey(id));loadedRaw.set(id,raw);const s=profileFromRaw(id,raw);if(!validProfile(s,id))throw Error('invalid profile');setProfileQuarantine(id,false);return s}
 catch{setProfileQuarantine(id,true);return freshProfile()}
}
function persistProfile(id,s){if(storageJournalBlocked||profileQuarantined(id)||(profileIsActive(id)&&storageBlocked))throw Error('storage blocked');if(!validProfile(s,id))throw Error('invalid profile');checkSnapshot(id);const key=profileKey(id),raw=localStorage.getItem(key);if(!loadedRaw.has(id)&&raw!==null){try{if(!validProfile(profileFromRaw(id,raw),id))throw Error('invalid saved profile')}catch(e){setProfileQuarantine(id,true);throw e}}const encoded=typeof archiveEncode==="function"?archiveEncode(id,JSON.parse(JSON.stringify(s)),raw):JSON.stringify(s);localStorage.setItem(key,encoded);const saved=localStorage.getItem(key);if(saved!==encoded)throw Error("profile write readback");loadedRaw.set(id,saved);if(typeof archiveSchedule==="function")archiveSchedule(id);if(typeof scheduleSegmentedMirror==="function")scheduleSegmentedMirror();if(raw!==encoded&&typeof kidsAutoDataChanged==="function")kidsAutoDataChanged()}
function replaceProfile(id,s){if(!validProfile(s,id)||localStorage.getItem(pendingFamilyKey)!==null)throw Error('invalid backup or unresolved family journal');const key=profileKey(id),raw=localStorage.getItem(key),encoded=JSON.stringify(s);
 if(raw!==null){localStorage.setItem(key+'-before-restore',raw);if(localStorage.getItem(key+'-before-restore')!==raw)throw Error('recovery readback')}
 try{localStorage.setItem(key,encoded);if(localStorage.getItem(key)!==encoded)throw Error('profile replace readback')}
 catch(e){if(localStorage.getItem(key)!==raw){try{if(raw===null)localStorage.removeItem(key);else localStorage.setItem(key,raw);if(localStorage.getItem(key)!==raw)throw Error('rollback readback')}catch{setProfileQuarantine(id,true)}}throw e}
 rememberSnapshot(id);setProfileQuarantine(id,false);return s
}

function validEntryYear(y){return Number.isInteger(y)&&y>=2000&&y<=2100}

const familyIds=['primary','secondary'];
function familyBackup(active,s){
 const profiles={};for(const id of familyIds){const raw=localStorage.getItem(profileKey(id));const p=id===active?s:profileFromRaw(id,raw);if(!validProfile(p,id))throw Error('invalid profile');profiles[id]={...p,profile:id}}
 const auxiliary=auxiliaryKeys().map(k=>[k,localStorage.getItem(k)]);
 if(!validAuxiliary(auxiliary))throw Error('invalid draft or practice record');
 return {format:'kids-learning-family',version:2,profiles,auxiliary}
}
function validFamily(x){return x?.format==='kids-learning-family'&&[1,2].includes(x.version)&&familyIds.every(id=>x.profiles?.[id]?.profile===id&&validProfile(x.profiles[id],id))&&(x.version===1||validAuxiliary(x.auxiliary))}
function replaceFamily(x){
 if(!validFamily(x))throw Error('invalid family');
 recoverPendingFamily();
 const pending=new Map(x.version===2?x.auxiliary:[]);
 const keys=[...new Set([...auxiliaryKeys(),...pending.keys()])];
 // Older v1 files did not describe drafts, so preserve the current drafts in
 // the undo journal, not attached to possibly different restored questions.
 const target={version:2,values:[...familyIds.map(id=>[profileKey(id),JSON.stringify(x.profiles[id])]),...keys.map(k=>[k,pending.get(k)??null])]};
 applyFamilyTransaction(target)
}
function readFamilyRecovery(){
 const r=JSON.parse(localStorage.getItem(familyRecoveryKey)||'null');if(validJournal(r))return r;
 const legacy=JSON.parse(localStorage.getItem('learning-family-recovery')||'null');
 if(Array.isArray(legacy)&&legacy.length===2&&legacy.every(x=>x===null||typeof x==='string'))return {version:2,values:familyIds.map((id,i)=>[profileKey(id),legacy[i]])};
 return null
}
function canRecoverFamily(){try{const j=readFamilyRecovery();if(j&&typeof validateArchiveJournal==='function')validateArchiveJournal(j);return !!j}catch{return false}}
function recoverPreviousFamily(){const r=readFamilyRecovery();if(!validJournal(r))throw Error('no valid family recovery');
 const wanted=new Map(r.values),keys=[...new Set([...wanted.keys(),...auxiliaryKeys()])];
 applyFamilyTransaction({version:2,values:keys.map(k=>[k,wanted.get(k)??null])})
}

// Storage health measures only this app's own localStorage entries. The
// browser's actual quota is environment-specific; string footprint is not
// a claim about browser accounting, available space or cloud sync.
function rawRecoveryKeys(){return [...new Set([...familyIds.flatMap(id=>[profileKey(id),profileKey(id)+'-before-restore']),...auxiliaryKeys(),familyRecoveryKey,pendingFamilyKey,'learning-family-recovery'])]}
function storageFootprint(){
 const out={primary:0,secondary:0,aux:0,recovery:0,total:0,restoreCopy:0};
 for(const k of rawRecoveryKeys()){const raw=localStorage.getItem(k);if(raw===null)continue;const bytes=2*(k.length+raw.length),kind=k===profileKey('primary')?'primary':k===profileKey('secondary')?'secondary':auxKey(k)?'aux':'recovery';out[kind]+=bytes;out.total+=bytes}
 // Recovery journal escapes JSON strings, so calculate its own size, not a
 // multiple of the source footprint.
 const journal=JSON.stringify(snapshotJournal(auxiliaryKeys()));out.restoreCopy=2*(familyRecoveryKey.length+journal.length);return out
}
function storageHealthCard(){
 try{const r=storageFootprint(),fmt=n=>n<1024? n+' B':n<1024*1024?(n/1024).toFixed(1)+' KiB':(n/(1024*1024)).toFixed(2)+' MiB';
 const projected=r.primary+r.secondary+r.aux+r.restoreCopy;
 const damaged=familyIds.filter(id=>{try{committedProfile(id);return false}catch{return true}}).map(id=>id==='primary'?'첫째':'둘째');const quarantine=damaged.length?'<p role="alert"><strong>'+damaged.join('·')+' 기록 확인 필요.</strong> 손상 원본은 그대로 유지합니다. 다른 정상 자녀의 학습은 가능하며 가족 동기화는 복원 전까지 중단합니다.</p>':'';
 const warning=r.total>=4*1024*1024||projected>=4*1024*1024?'저장·복원 여유가 줄고 있습니다. 지금 전체 백업을 내려받아 보관하세요.':r.total>=2*1024*1024?'학습 기록이 쌓이고 있어요. 전체 백업을 주기적으로 보관해 주세요.':'기기 내 기록을 주기적으로 백업해 주세요.';
 return '<article class="storage-health" id="storage-health-card"><h3>학습 기록 보관 상태</h3><button type="button" onclick="parentSettingsJump(\'parent-settings-top\')">설정 바로가기로</button><p>첫째 '+fmt(r.primary)+' · 둘째 '+fmt(r.secondary)+'</p>'+quarantine+'<p>임시 입력·연습 '+fmt(r.aux)+' · 복구본 '+fmt(r.recovery)+'</p><p><strong>전체 기록 추정 크기 '+fmt(r.total)+'</strong></p><p>가족 복원 전 원본 복구본에 추가로 필요한 추정 크기 '+fmt(r.restoreCopy)+'</p><p>'+warning+'</p><p class="muted">기존 저장소와 장기 저장 델타의 문자열 크기 기준 추정입니다. IndexedDB 보관 구간 및 실제 브라우저 사용 가능 공간은 별도입니다. 자동 삭제하거나 서버로 전송하지 않습니다.</p><button onclick="downloadEmergency()">원본 긴급 백업</button><p class="muted">정상 백업이 실패하거나 저장 오류가 난 경우에만 사용하세요. 복구용 원본과 저장 실패 시 메모리 기록을 별도 파일로 보존합니다. PIN은 포함하지 않습니다.</p></article>'
 }catch{return '<article class="storage-health" id="storage-health-card"><h3>학습 기록 보관 상태</h3><button type="button" onclick="parentSettingsJump(\'parent-settings-top\')">설정 바로가기로</button><p>기기 저장 공간을 읽을 수 없습니다.</p><button onclick="downloadEmergency()">원본 긴급 백업</button></article>'}
}
function committedProfile(id){
 const raw=localStorage.getItem(profileKey(id)),p=profileFromRaw(id,raw);
 if(!validProfile(p,id))throw Error('invalid saved profile');return p
}
function familyBackupLatest(){
 if(storageJournalBlocked||localStorage.getItem(pendingFamilyKey)!==null)throw Error('family recovery pending');
 const p=committedProfile('primary'),x=familyBackup('primary',p);
 // Both profiles now come from committed data, not a stale open tab.
 return {...x,createdAt:new Date().toISOString()}
}
function emergencyBackup(active,s,unsaved=false){
 const records=[],errors=[];
 let keys;try{keys=rawRecoveryKeys()}catch{keys=familyIds.map(profileKey);errors.push('key enumeration unavailable')}
 for(const k of keys)try{const raw=localStorage.getItem(k);if(raw!==null)records.push([k,raw])}catch{errors.push(k)}
 const x={format:'kids-learning-emergency',version:1,createdAt:new Date().toISOString(),records,errors};
 if(typeof archiveEmergencyBases==="function"){const a=archiveEmergencyBases();if(a.bases.length||a.missing.length)x.archive=a}
 if(unsaved&&validProfile(s,active))x.unsaved={profile:active,data:s};
 return x
}
function profileBackupSummary(p){
 return {days:Object.keys(p.records||{}).length,answers:Object.values(p.records||{}).reduce((n,r)=>n+Object.keys(r.answers||{}).length,0),play:(p.preschoolDays||[]).length,allowance:(p.allowance?.entries||[]).length}
}
function familyRestoreSummary(x){
 const label=p=>{const a=profileBackupSummary(p);return '계획 '+a.days+'일 / 풀이 '+a.answers+'문항 / 놀이 '+a.play+'일 / 용돈 '+a.allowance+'건'};
 return familyIds.map(id=>{let current;try{current=label(committedProfile(id))}catch{current='기존 저장 기록을 읽을 수 없음'}return (id==='primary'?'첫째':'둘째')+'\n현재: '+current+'\n복원: '+label(x.profiles[id])}).join('\n\n')+'\n\n임시 입력·연습: 현재 '+auxiliaryKeys().length+'건 → 복원 '+(x.version===2?x.auxiliary.length:0)+'건';
}
