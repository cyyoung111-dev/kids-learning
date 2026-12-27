const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const disk=new Map(),nodes={},ctx={document:{getElementById:id=>nodes[id]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}};
vm.createContext(ctx);vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const d=shiftReviewDay78(today(),-1),p={targets:[2,0,0],answers:{'문해력:0':{first:false,last:false,hintPending:'daily'}},questions:{'문해력:0':{q:'첫 질문',answer:'숨은 답',ex:'해설'},'문해력:1':{q:'둘째 질문',answer:'숨은 답2',ex:'해설'}}};state.records[d]=p;date=d;subject='문해력';current={...p.questions['문해력:0'],i:0,reviewMode:false,hintPending:true};
 const prior=JSON.stringify(state),key='daily:'+d+':문해력:0';$('answer').value='';draftBind({key,ids:['answer']});$('answer').value='이전 입력 <b>텍스트</b>';
 const set=localStorage.setItem;localStorage.setItem=()=>{};let rejected=false;try{persistProfile(activeProfile,state)}catch(e){rejected=e.message==='profile write readback'}if(!rejected)throw Error('unconfirmed profile accepted');if(writeDraft(activeProfile,key,{answer:'새 답'})!==false||flushDrafts79()!==false)throw Error('unconfirmed auxiliary accepted');
 if(navigate(home)!==false||!current||$('answer').value.indexOf('이전 입력')<0)throw Error('lost draft on navigation');
 localStorage.setItem=set;submit($('answer').value);if(!$('feedback').textContent.includes('날짜가 바뀌었어요')||$('day-rollover').hidden!==false||JSON.stringify(state)!==prior)throw Error('rollover old submission');
 const saved=readDraft(activeProfile,key);if(saved.answer!==$('answer').value)throw Error('draft not saved');
 const html=pastPlanReadOnly78(p,d);if(html.includes('숨은 답')||!html.includes('미제출 임시 입력')||!html.includes('&lt;b&gt;텍스트&lt;/b&gt;'))throw Error('past hint leak or draft not escaped');
 const remove=localStorage.removeItem;localStorage.removeItem=()=>{};if(removeDraft(activeProfile,key)!==false||!readDraft(activeProfile,key))throw Error('silent delete accepted');localStorage.removeItem=remove;
 const old=state.stars;current.attemptSaved=true;advance();if(!$('feedback').textContent.includes('날짜가 바뀌었어요')||state.stars!==old)throw Error('rollover advance');
 return {silentProfileRejected:true,silentWriteRejected:true,dirtyNavigationBlocked:true,rolloverFeedback:true,oldUnchanged:true,readOnlyDraft:true,answerLeak:false,silentDeleteRejected:true}
})()`,ctx);console.log('v79 continuity model:',JSON.stringify(result));assert.equal(result.answerLeak,false);
