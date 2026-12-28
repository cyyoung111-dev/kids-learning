const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const code=fs.readFileSync(__dirname+'/voice.js','utf8').split('// v127: optional spoken reasoning')[1];
let fields={},saved=[],abortCount=0,started,fail=false;
const node=(value='',maxLength=300)=>({value,maxLength,readOnly:false,disabled:false,hidden:false,textContent:'',attrs:{},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]}});
function setup(id){fields[id]=node('기존 글');fields[id+'-voice127']=node();fields[id+'-status127']=node();ctx.draftGroups=[{ids:[id]}]}
const ctx=vm.createContext({$:id=>fields[id],window:{SpeechRecognition:class{start(){started=this}abort(){abortCount++;this.onend?.()}}},
 activeProfile:'primary',parentMode:false,storageBlocked:false,archiveBootPending:false,current:{attemptSaved:false},draftGroups:[],activeRecognition:null,
 stopPronunciationPractice108(){},stopSpeechPlayback(){},stopRecognition(){const r=ctx.activeRecognition;ctx.activeRecognition=null;r?.abort()},
 draftSaveId:id=>{saved.push([id,fields[id].value]);return !fail}});
vm.runInContext('// v127: optional spoken reasoning'+code,ctx);
const speak=t=>started.onresult({results:[[{transcript:t}]]});
setup('work-note');assert(ctx.dictateNote127('work-note'));speak('두 번째 생각');assert.equal(fields['work-note'].value,'기존 글 두 번째 생각');assert.equal(saved.length,1);
setup('family-child91');assert(ctx.dictateNote127('family-child91'));const previous=started;ctx.activeProfile='secondary';previous.onresult({results:[[{transcript:'잘못된 자녀'}]]});assert.equal(fields['family-child91'].value,'기존 글');assert.equal(saved.length,1);
ctx.activeProfile='primary';assert(ctx.dictateNote127('family-child91'));started.onerror({error:'no-speech'});assert.equal(fields['family-child91'].value,'기존 글');assert.equal(saved.length,1);
assert(ctx.dictateNote127('family-child91'));speak('가'.repeat(301));assert.equal(fields['family-child91'].value,'기존 글');assert.equal(saved.length,1);
setup('family-together91');fail=true;assert(ctx.dictateNote127('family-together91'));speak('임시저장 실패');assert.match(fields['family-together91-status127'].textContent,/임시저장에 실패/);assert.match(fields['family-together91'].value,/임시저장 실패/);
fail=false;assert(ctx.dictateNote127('family-together91'));assert(ctx.dictateNote127('family-together91'));assert.equal(ctx.activeRecognition,null);assert(abortCount>0);
setup('work-note');ctx.current.attemptSaved=true;assert.equal(ctx.dictateNote127('work-note'),false);
console.log('VOICE_NOTES127 model: append, sibling stale callback, error, length, failed draft, stop, locked result passed');
