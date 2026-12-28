// Temporary input only; never writes learning attempts, ledger entries, or settings.
let draftGroups=[];
const auxObserved=new Map();
function draftStorageKey(profile,key){return 'learning-draft-v1:'+profile+':'+encodeURIComponent(key)}
function readAuxRaw(key){const raw=localStorage.getItem(key);auxObserved.set(key,raw);return raw}
function checkAuxRaw(key){
 const current=localStorage.getItem(key);
 if(auxObserved.has(key)&&auxObserved.get(key)!==current)throw Error('aux-conflict');
 if(!auxObserved.has(key))auxObserved.set(key,current);
}
function writeAuxRaw(key,raw){
 checkAuxRaw(key);const prior=localStorage.getItem(key);
 if(raw===null)localStorage.removeItem(key);else localStorage.setItem(key,raw);
 const saved=localStorage.getItem(key);if(saved!==raw)throw Error('aux-readback');auxObserved.set(key,saved);if(typeof scheduleSegmentedMirror==="function")scheduleSegmentedMirror();if(prior!==saved&&typeof kidsAutoDataChanged==="function")kidsAutoDataChanged()
}
function readDraft(profile,key){
 try{const raw=readAuxRaw(draftStorageKey(profile,key));return raw?JSON.parse(raw):null}catch{return null}
}
function draftWarn(message='임시 입력을 저장할 수 없어요. 현재 화면에서 내용을 확인해 주세요.'){const el=document.getElementById('draft-warning');if(el){el.hidden=false;el.textContent=message}}
function auxWarning(e){draftWarn(e?.message==='aux-conflict'?'다른 탭에서 임시 기록이 변경됐어요. 이 화면 내용을 복사해 두고 새로고침해 주세요. 다른 탭의 기록은 그대로 유지됩니다.':e?.message==='draft-length'?'임시 입력의 최대 길이는 500자입니다. 내용을 줄여 다시 입력해 주세요.':'임시 입력을 저장할 수 없어요. 현재 화면에서 내용을 확인해 주세요.')}
// The 500-character limit is for free-form input, not a validated game
// checkpoint. Review IDs and answer metadata can exceed it without extra text.
function draftFieldValid(key,id,v){
 if(typeof v!=='string')return false;if(v.length<=500)return true;
 if(id!=='progress'||v.length>2048)return false;
 const m=/^preschool-play-v2:(\d{4}-\d{2}-\d{2}):([a-z-]+)$/.exec(key);if(!m)return false;
 try{return typeof validPreschoolSession==='function'&&validPreschoolSession(JSON.parse(v),m[1],m[2])}catch{return false}
}
function writeDraft(profile,key,values){
 try{const out={};for(const [id,v] of Object.entries(values))if(typeof v==='string'){if(!draftFieldValid(key,id,v))throw Error('draft-length');out[id]=v}
  writeAuxRaw(draftStorageKey(profile,key),JSON.stringify(out));return true
 }catch(e){auxWarning(e);return false}
}
function removeDraft(profile,key){try{writeAuxRaw(draftStorageKey(profile,key),null);return true}catch(e){auxWarning(e);return false}}
function draftReset(){draftGroups=[]}
function draftValues(g){const values={};for(const field of g.ids){const el=document.getElementById(field);if(el&&typeof el.value==='string')values[field]=el.value}return values}
function draftBind(...groups){
 draftGroups=groups;
 for(const g of groups){const d=readDraft(activeProfile,g.key);
  for(const id of g.ids){const el=document.getElementById(id);if(el&&typeof d?.[id]==='string')el.value=d[id];
   if(el?.tagName==='INPUT'&&['text','search','email','tel','url','password'].includes(el.type)&&el.maxLength<0)el.maxLength=500;
  }
  g.baseline=JSON.stringify(draftValues(g));g.cleared=false
 }
}
function draftSaveId(id){
 const g=draftGroups.find(x=>x.ids.includes(id));if(!g)return;
 const values=draftValues(g),serialized=JSON.stringify(values);
 // A completed form may remain on screen. Profile switching or app updating
 // must not recreate its removed draft unless the child actually edits it.
 if(g.cleared&&g.baseline===serialized)return true;
 const ok=writeDraft(activeProfile,g.key,values);
 if(ok){g.baseline=serialized;g.cleared=false}return ok
}
// Retry only changed fields before leaving a screen. A failed write must not
// be treated as a saved draft, removed, or replaced by another tab.
function flushDrafts79(){
 let changed=false;for(const g of draftGroups){
  const field=g.ids.find(id=>document.getElementById(id));if(!field)continue;
  if(g.baseline===JSON.stringify(draftValues(g)))continue;
  if(draftSaveId(field)!==true)return false;changed=true
 }
 if(changed){const warning=document.getElementById('draft-warning');if(warning){warning.hidden=true;warning.textContent=''}}return true
}
function draftClear(key){
 const targets=key?[key]:draftGroups.map(g=>g.key);let ok=true;
 for(const k of targets)if(removeDraft(activeProfile,k)){const g=draftGroups.find(g=>g.key===k);if(g){g.cleared=true;g.baseline=JSON.stringify(draftValues(g))}}else ok=false;
 return ok
}
function draftConflict(){
 try{for(const g of draftGroups){if(g.cleared&&g.baseline===JSON.stringify(draftValues(g)))continue;checkAuxRaw(draftStorageKey(activeProfile,g.key));if(Object.values(draftValues(g)).some(v=>v.length>500))throw Error('draft-length')}return false}catch(e){auxWarning(e);return true}
}
if(document.addEventListener){
 document.addEventListener('input',e=>draftSaveId(e.target?.id));
 document.addEventListener('change',e=>draftSaveId(e.target?.id));
}
