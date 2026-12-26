function profileKey(id){return id==='secondary'?'learning-v1-secondary':'learning-v1'}
function freshProfile(){return {records:{},config:{weekday:25,weekend:20},stars:0}}
const objectRecord=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
function validProfile(s,id){if(!objectRecord(s)||!objectRecord(s.records)||!objectRecord(s.config)||!Number.isSafeInteger(s.stars)||s.stars<0||(s.profile&&s.profile!==id))return false;
if(s.reflections!=null&&!validReflections(s.reflections))return false;
if(s.profileCharacter!=null&&(!Number.isInteger(s.profileCharacter)||s.profileCharacter<0||s.profileCharacter>5))return false;
if(s.profileAccessory!=null&&(!Number.isInteger(s.profileAccessory)||s.profileAccessory<0||s.profileAccessory>3))return false;
if(s.preschoolDays!=null&&(!Array.isArray(s.preschoolDays)||new Set(s.preschoolDays).size!==s.preschoolDays.length||!s.preschoolDays.every(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d))))return false;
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
return Object.entries(s.records).every(([d,r])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&objectRecord(r)&&Array.isArray(r.targets)&&r.targets.length===3&&r.targets.every(n=>Number.isInteger(n)&&n>=0&&n<=60)&&objectRecord(r.answers)&&Object.entries(r.answers).every(([k,a])=>{let m=/^(문해력|수학|영어):(\d+)$/.exec(k);return m&&Number(m[2])<r.targets[['문해력','수학','영어'].indexOf(m[1])]&&objectRecord(a)&&typeof a.first==='boolean'&&typeof a.last==='boolean'})&&(r.questions==null||(objectRecord(r.questions)&&Object.values(r.questions).every(validQuestion))));}
let storageBlocked=false;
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
 try{const value=JSON.parse(pair[1]);if(pair[0].startsWith('learning-draft-v1:'))return objectRecord(value)&&Object.keys(value).length<=32&&Object.entries(value).every(([k,v])=>/^[a-zA-Z0-9_-]{1,60}$/.test(k)&&typeof v==='string'&&v.length<=500);
 const id=pair[0].split(':').at(-1);return units.some(u=>u.id===id)&&validPracticeSnapshot(value,id)
 }catch{return false}
}
function validAuxiliary(list){return Array.isArray(list)&&list.length<=5000&&list.every(validAuxEntry)&&new Set(list.map(x=>x[0])).size===list.length}
function validJournal(j){return j?.version===2&&Array.isArray(j.values)&&j.values.length>=2&&j.values.length<=10002&&new Set(j.values.map(x=>x?.[0])).size===j.values.length&&j.values.every(x=>Array.isArray(x)&&x.length===2&&journalKey(x[0])&&(x[1]===null||typeof x[1]==='string'))&&familyIds.every(id=>j.values.some(x=>x[0]===profileKey(id)))}
function applyJournal(j){
 if(!validJournal(j))throw Error('invalid recovery journal');
 // Remove/shrink before expanding to reduce quota pressure during both
 // restore and rollback.
 for(const [key,raw] of j.values)if(raw===null)localStorage.removeItem(key);
 const changes=j.values.filter(x=>x[1]!==null).map(([key,raw])=>({key,raw,delta:raw.length-(localStorage.getItem(key)?.length||0)})).sort((a,b)=>a.delta-b.delta);
 for(const {key,raw} of changes)localStorage.setItem(key,raw)
}
function recoverPendingFamily(){
 const raw=localStorage.getItem(pendingFamilyKey);if(raw===null)return;
 const previous=JSON.parse(raw);
 if(Array.isArray(previous)){
  if(previous.length!==2||!previous.every(x=>x===null||typeof x==='string'))throw Error('invalid legacy recovery journal');
  for(let i=0;i<familyIds.length;i++){const key=profileKey(familyIds[i]);if(previous[i]===null)localStorage.removeItem(key);else localStorage.setItem(key,previous[i])}
 }else if(previous?.version===3&&previous.recovery===familyRecoveryKey){const j=JSON.parse(localStorage.getItem(familyRecoveryKey)||'null');applyJournal(j)}else applyJournal(previous);
 localStorage.removeItem(pendingFamilyKey)
}
function snapshotJournal(keys){const uniq=[...new Set([...familyIds.map(profileKey),...keys])];return {version:2,values:uniq.map(k=>[k,localStorage.getItem(k)])}}
function applyFamilyTransaction(target){
 if(!validJournal(target))throw Error('invalid family transaction');
 recoverPendingFamily();const previous=snapshotJournal(target.values.map(x=>x[0]));
 // Persist recovery before modifying any records. Quota failure must not
 // result in partial restoration or silent loss.
 // One full recovery copy plus tiny pending pointer, rather than two
 // duplicates of the entire family data; no target changes before both writes.
 localStorage.setItem(familyRecoveryKey,JSON.stringify(previous));
 localStorage.setItem(pendingFamilyKey,JSON.stringify({version:3,recovery:familyRecoveryKey}));
 try{applyJournal(target);localStorage.removeItem(pendingFamilyKey);for(const id of familyIds)rememberSnapshot(id);auxObserved.clear();storageBlocked=false}
 catch(e){recoverPendingFamily();for(const id of familyIds)rememberSnapshot(id);auxObserved.clear();throw e}
}
function loadProfile(id){try{recoverPendingFamily();let raw=localStorage.getItem(profileKey(id));loadedRaw.set(id,raw);if(raw===null)return freshProfile();let s=JSON.parse(raw);if(validProfile(s,id))return s;throw Error('invalid profile')}catch{storageBlocked=true;return freshProfile()}}
function persistProfile(id,s){if(storageBlocked)throw Error('storage blocked');if(!validProfile(s,id))throw Error('invalid profile');checkSnapshot(id);localStorage.setItem(profileKey(id),JSON.stringify(s));rememberSnapshot(id)}
function replaceProfile(id,s){if(!validProfile(s,id))throw Error('invalid backup');let key=profileKey(id),raw=localStorage.getItem(key);if(raw!==null)localStorage.setItem(key+'-before-restore',raw);localStorage.setItem(key,JSON.stringify(s));rememberSnapshot(id);storageBlocked=false;return s}

function validEntryYear(y){return Number.isInteger(y)&&y>=2000&&y<=2100}

const familyIds=['primary','secondary'];
function familyBackup(active,s){
 const profiles={};for(const id of familyIds){const raw=localStorage.getItem(profileKey(id));const p=id===active?s:raw===null?freshProfile():JSON.parse(raw);if(!validProfile(p,id))throw Error('invalid profile');profiles[id]={...p,profile:id}}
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
function canRecoverFamily(){try{return !!readFamilyRecovery()}catch{return false}}
function recoverPreviousFamily(){const r=readFamilyRecovery();if(!validJournal(r))throw Error('no valid family recovery');
 const wanted=new Map(r.values),keys=[...new Set([...wanted.keys(),...auxiliaryKeys()])];
 applyFamilyTransaction({version:2,values:keys.map(k=>[k,wanted.get(k)??null])})
}
