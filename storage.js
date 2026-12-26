function profileKey(id){return id==='secondary'?'learning-v1-secondary':'learning-v1'}
function freshProfile(){return {records:{},config:{weekday:25,weekend:20},stars:0}}
const objectRecord=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
function validProfile(s,id){if(!objectRecord(s)||!objectRecord(s.records)||!objectRecord(s.config)||!Number.isSafeInteger(s.stars)||s.stars<0||(s.profile&&s.profile!==id))return false;
if(s.reflections!=null&&!validReflections(s.reflections))return false;
if(s.profileCharacter!=null&&(!Number.isInteger(s.profileCharacter)||s.profileCharacter<0||s.profileCharacter>5))return false;
if(s.preschoolDays!=null&&(!Array.isArray(s.preschoolDays)||new Set(s.preschoolDays).size!==s.preschoolDays.length||!s.preschoolDays.every(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d))))return false;
if(s.diagnostic!=null&&!validDiagnostic(s.diagnostic))return false;
if(s.allowance!=null&&!validAllowance(s.allowance))return false;
if(s.history!=null&&(!Array.isArray(s.history)||!s.history.every(validAttempt)))return false;
const c=s.config;if(c.voice!=null&&!validVoicePrefs(c.voice))return false;if(c.entryYear!=null&&!validEntryYear(c.entryYear))return false;for(const k of ['weekday','weekend','friday','sunday'])if(c[k]!=null&&(!Number.isInteger(c[k])||c[k]<0||c[k]>60))return false;
if(c.days!=null&&(!Array.isArray(c.days)||c.days.length!==7||!c.days.every(n=>Number.isInteger(n)&&n>=0&&n<=60)))return false;
if(c.difficulty!=null&&!['auto','0','1','2'].includes(String(c.difficulty)))return false;
if(s.buildings!=null&&(!Array.isArray(s.buildings)||new Set(s.buildings).size!==s.buildings.length||!s.buildings.every(n=>Number.isInteger(n)&&n>=0&&n<4)))return false;
if(s.visited!=null&&(!Array.isArray(s.visited)||!s.visited.every(n=>Number.isInteger(n)&&n>=0&&n<4)))return false;
if(s.games!=null&&!objectRecord(s.games))return false;
return Object.entries(s.records).every(([d,r])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&objectRecord(r)&&Array.isArray(r.targets)&&r.targets.length===3&&r.targets.every(n=>Number.isInteger(n)&&n>=0&&n<=60)&&objectRecord(r.answers)&&Object.entries(r.answers).every(([k,a])=>{let m=/^(문해력|수학|영어):(\d+)$/.exec(k);return m&&Number(m[2])<r.targets[['문해력','수학','영어'].indexOf(m[1])]&&objectRecord(a)&&typeof a.first==='boolean'&&typeof a.last==='boolean'})&&(r.questions==null||(objectRecord(r.questions)&&Object.values(r.questions).every(validQuestion))));}
let storageBlocked=false;
const loadedRaw=new Map();
function checkSnapshot(id){if(loadedRaw.has(id)&&localStorage.getItem(profileKey(id))!==loadedRaw.get(id))throw Error("record changed in another tab")}
function rememberSnapshot(id){loadedRaw.set(id,localStorage.getItem(profileKey(id)))}
const pendingFamilyKey='learning-family-pending';
function recoverPendingFamily(){const raw=localStorage.getItem(pendingFamilyKey);if(raw===null)return;const previous=JSON.parse(raw);if(!Array.isArray(previous)||previous.length!==2||!previous.every(x=>x===null||typeof x==='string'))throw Error('invalid recovery journal');for(let i=0;i<familyIds.length;i++){const key=profileKey(familyIds[i]);if(previous[i]===null)localStorage.removeItem(key);else localStorage.setItem(key,previous[i])}localStorage.removeItem(pendingFamilyKey)}
function loadProfile(id){try{recoverPendingFamily();let raw=localStorage.getItem(profileKey(id));loadedRaw.set(id,raw);if(raw===null)return freshProfile();let s=JSON.parse(raw);if(validProfile(s,id))return s;throw Error('invalid profile')}catch{storageBlocked=true;return freshProfile()}}
function persistProfile(id,s){if(storageBlocked)throw Error('storage blocked');if(!validProfile(s,id))throw Error('invalid profile');checkSnapshot(id);localStorage.setItem(profileKey(id),JSON.stringify(s));rememberSnapshot(id)}
function replaceProfile(id,s){if(!validProfile(s,id))throw Error('invalid backup');let key=profileKey(id),raw=localStorage.getItem(key);if(raw!==null)localStorage.setItem(key+'-before-restore',raw);localStorage.setItem(key,JSON.stringify(s));rememberSnapshot(id);storageBlocked=false;return s}

function validEntryYear(y){return Number.isInteger(y)&&y>=2000&&y<=2100}

const familyIds=['primary','secondary'];
function familyBackup(active,s){const profiles={};for(const id of familyIds){const raw=localStorage.getItem(profileKey(id));const p=id===active?s:raw===null?freshProfile():JSON.parse(raw);if(!validProfile(p,id))throw Error('invalid profile');profiles[id]={...p,profile:id}}return {format:'kids-learning-family',version:1,profiles}}
function validFamily(x){return x?.format==='kids-learning-family'&&x.version===1&&familyIds.every(id=>x.profiles?.[id]?.profile===id&&validProfile(x.profiles[id],id))}
function replaceFamily(x){if(!validFamily(x))throw Error('invalid family');recoverPendingFamily();const previous=familyIds.map(id=>localStorage.getItem(profileKey(id)));localStorage.setItem('learning-family-recovery',JSON.stringify(previous));localStorage.setItem(pendingFamilyKey,JSON.stringify(previous));try{for(const id of familyIds)localStorage.setItem(profileKey(id),JSON.stringify(x.profiles[id]));localStorage.removeItem(pendingFamilyKey);for(const id of familyIds)rememberSnapshot(id);storageBlocked=false}catch(e){recoverPendingFamily();throw e}}
