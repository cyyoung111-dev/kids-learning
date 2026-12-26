// Temporary input only; never writes learning attempts, ledger entries, or settings.
let draftGroups=[];
function draftStorageKey(profile,key){return 'learning-draft-v1:'+profile+':'+encodeURIComponent(key)}
function readDraft(profile,key){
 try{const raw=localStorage.getItem(draftStorageKey(profile,key));return raw?JSON.parse(raw):null}catch{return null}
}
function draftWarn(){const el=document.getElementById('draft-warning');if(el){el.hidden=false;el.textContent='임시 입력을 저장할 수 없어요. 현재 화면에서 내용을 확인해 주세요.'}}
function writeDraft(profile,key,values){
 try{const out={};for(const [id,v] of Object.entries(values))if(typeof v==='string')out[id]=v.slice(0,500);
  localStorage.setItem(draftStorageKey(profile,key),JSON.stringify(out));return true
 }catch{draftWarn();return false}
}
function removeDraft(profile,key){try{localStorage.removeItem(draftStorageKey(profile,key))}catch{draftWarn()}}
function draftReset(){draftGroups=[]}
function draftBind(...groups){
 draftGroups=groups;
 for(const g of groups){const d=readDraft(activeProfile,g.key);if(!d||typeof d!=='object')continue;
  for(const id of g.ids){const el=document.getElementById(id);if(el&&typeof d[id]==='string')el.value=d[id]}
 }
}
function draftSaveId(id){
 const g=draftGroups.find(x=>x.ids.includes(id));if(!g)return;
 const values={};for(const field of g.ids){const el=document.getElementById(field);if(el&&typeof el.value==='string')values[field]=el.value}
 return writeDraft(activeProfile,g.key,values)
}
function draftClear(key){if(key)removeDraft(activeProfile,key);else for(const g of draftGroups)removeDraft(activeProfile,g.key)}
if(document.addEventListener){
 document.addEventListener('input',e=>draftSaveId(e.target?.id));
 document.addEventListener('change',e=>draftSaveId(e.target?.id));
}
