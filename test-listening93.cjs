// P1-4: all stored listening questions keep their historical raw data. Only
// the child-visible question and its English stimulus are projected differently.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),disk=new Map(),nodes={},ctx=vm.createContext({
 document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]},
 location:{protocol:'file:'},navigator:{},console,alert:()=>{}
});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const audit=vm.runInContext(`(()=>{
 const d='2026-12-27',fixedIds=new Set(),generatedIds=new Set(),frames=new Set(),oldRawLeak=new Set();
 let tested=0,nonDialogue=0,unchanged=0;
 for(const version of [23,27])for(let g=1;g<=6;g++)for(let level=0;level<3;level++){
  const pool=version===27?english90Pool(g):english20Pool(g);
  for(const row of pool){
   const p={version,grade:g,levels:{영어:level},englishFocus:'듣기 이해',englishOrder:[row.id,...pool.filter(r=>r.id!==row.id).map(r=>r.id)]};
   const q=makeQuestion({date:d,subject:'영어',plan:p},0),raw=JSON.stringify(q);
   if(!validQuestion(q)||q.englishSkill!=='듣기 이해')throw Error('bad fixture');
   if(dialogueListening93(q)){
    const prompt=listeningPrompt93(q),audio=listeningAudio93(q);
    if(!prompt.includes('영어 상황과 질문')||prompt.includes(row.situation)||prompt.includes(row.phrase)||prompt.includes(row.meaning))throw Error('visible clue '+row.id);
    if(audio===q.audio||!audio.endsWith(q.audio)||audio.toLowerCase().includes(q.answer.toLowerCase()))throw Error('answer audio or ambiguous cue '+row.id+' '+audio);
    if(q.opts.filter(x=>matchesQuestion(x,q)).length!==1)throw Error('ambiguous options '+row.id);
    if(!q.q.includes(row.situation))throw Error('legacy question unexpectedly changed');
    if(row.frame90){generatedIds.add(row.id);frames.add(row.frame90)}else fixedIds.add(row.id);
    oldRawLeak.add(row.id);
    tested++;
   }else{
    if(listeningPrompt93(q)!==q.q||listeningAudio93(q)!==q.audio)throw Error('ordinary lexical listening changed');
    nonDialogue++;
   }
   if(JSON.stringify(q)!==raw)throw Error('stored snapshot changed');
   unchanged++;
   for(const skill of ['읽기 이해','표현 연습']){
    const x=makeQuestion({date:d,subject:'영어',plan:{...p,englishFocus:skill}},0);
    if(dialogueReading138(x)){const v=listeningPrompt93(x);if(v.includes(row.situation)||!v.includes(row.cue)||v.toLowerCase().includes(row.phrase.toLowerCase()))throw Error('reading clue '+row.id)}else if(listeningPrompt93(x)!==x.q||listeningAudio93(x)!==x.audio)throw Error('other non-listening changed '+row.id);
   }
  }
 }
 const q=makeQuestion({date:d,subject:'영어',plan:{version:23,grade:2,levels:{영어:1},englishFocus:'듣기 이해',englishOrder:['en20-2-p1',...english20Pool(2).filter(r=>r.id!=='en20-2-p1').map(r=>r.id)]}},0);
 if(!q.q.includes('민이라고')||listeningPrompt93(q).includes('민이라고')||!listeningAudio93(q).includes('Imagine your name is Min.'))throw Error('reported case');
 return {fixed:fixedIds.size,generated:generatedIds.size,frames:frames.size,legacyKoreanSituations:oldRawLeak.size,tested,nonDialogue,unchanged,example:{old:q.q,new:listeningPrompt93(q),audio:listeningAudio93(q)}}
})()`,ctx);
assert.equal(audit.fixed,24);assert.equal(audit.frames,7);assert(audit.generated>300);
console.log('v93 listening presentation audit:',JSON.stringify(audit));

// Exercise shared text renderer and audio/transcript click handlers even
// outside Chrome; the companion browser test verifies navigation and saving.
const ui=vm.runInContext(`(()=>{
 const d='2026-12-27',ids=['en20-2-p1',...english20Pool(2).filter(r=>r.id!=='en20-2-p1').map(r=>r.id)],q=makeQuestion({date:d,subject:'영어',plan:{version:23,grade:2,levels:{영어:1},englishFocus:'듣기 이해',englishOrder:ids}},0);
 const raw=JSON.stringify(q);current={...q,attemptSaved:false};
 renderLearningText(current,'영어');
 const visible=$('q').innerHTML;
 if(visible.includes('민이라고')||!visible.includes('영어 상황과 질문')||questionArt(current,'영어').includes('친구와 영어'))throw Error('visible presentation leaked');
 const calls=[],oldSpeak=speak;speak=(text,lang)=>{calls.push([text,lang]);return true};
 try{
  if(!readAnswerAudio()||JSON.stringify(calls[0])!==JSON.stringify([listeningAudio93(q),'en-US'])||readEnglishReply()!==false||readAnswerExplanation()!==false)throw Error('pregrade audio gating');
  if(englishListeningAttempt(current,'영어').englishMode!=='listening')throw Error('ordinary listening accounting');
  englishTranscript();if($('english-transcript').textContent!==listeningAudio93(q)||englishListeningAttempt(current,'영어').englishMode!=='text')throw Error('text accounting');
  current={...q};restoreListeningMode(current);if($('english-transcript').textContent!==listeningAudio93(q)||englishListeningAttempt(current,'영어').englishMode!=='text')throw Error('text restore');
  if(JSON.stringify(q)!==raw)throw Error('raw snapshot changed');
 }finally{speak=oldSpeak}
 return {visible,stimulus:calls[0][0],substitute:englishListeningAttempt(current,'영어').englishMode}
})()`,ctx);
console.log('v93 shared UI handler audit:',JSON.stringify(ui));
