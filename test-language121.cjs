const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const check=(v,m)=>{if(!v)throw Error(m)};
 const profile=freshProfile();profile.config={entryYear:2025,weekday:35,weekend:35,difficulty:'auto'};
 const day='2026-12-29',g=2,skills={'문해력':'이유·관계 생각하기','영어':'듣기 이해'};
 const dates=['2026-12-20','2026-12-21','2026-12-22','2026-12-23'];
 for(const s of Object.keys(skills)){
  const pool=s==='문해력'?readingPool93(g,2):english90Pool(g),ids=pool.map(r=>r.id),seen=new Set();
  for(let i=0;i<8;i++){
   const d=dates[Math.floor(i/2)],p=profile.records[d]??={grade:g,version:28,targets:[2,0,2],levels:{문해력:2,영어:2},questions:{},answers:{}};
   for(let n=0;n<ids.length;n++){
    const row=ids[(i*7+n)%ids.length],order=[row,...ids.filter(v=>v!==row)],plan={...p,readingOrder:order,readingFocus:skills[s],englishOrder:order,englishFocus:skills[s]};
    const q=makeQuestion({date:d,subject:s,plan},0),key=questionRotationKey78(q,s,g);
    if(languageSkill121(q,s)!==skills[s]||seen.has(key)||!validQuestion(q)||s==='문해력'&&!isVerifiedReadingSource(q))continue;
    seen.add(key);p.questions[s+':'+(i%2)]={...q,id:d+':'+s+':'+(i%2)};p.answers[s+':'+(i%2)]={first:true,last:true,actual:d,...(s==='영어'?{firstEnglishMode:'listening',firstListeningRequested94:true}:{})};break;
   }
  }
  check(seen.size===8,s+' evidence');
  const r=languageDecision121(profile,day,g,s,skills[s]);check(r.challengeGrade===3,s+' decision '+JSON.stringify(r));
 }
 state=profile;const original=JSON.stringify(profile),plan=buildLearningPlan(day);
 check(JSON.stringify(profile)===original,'original mutated');
 const output={};
 for(const s of Object.keys(skills)){
  const spec=plan.languageProbes121?.[s];check(spec?.grade===3,s+' challenge missing');const q=plan.questions[s+':'+spec.slot];
  check(q.grade===3&&q.enrolledGrade120===2&&q.languageProbe121&&languageSkill121(q,s)===skills[s],s+' metadata');
  check(JSON.stringify(q)===JSON.stringify(rotationQuestionForSlot78({date:day,subject:s,plan},spec.slot)),s+' restore');
  check(!adaptiveEligible82(q,{first:true},s),'separate level');
  if(s==='문해력')check(isVerifiedReadingSource(q),'source lost');else check(!languageValidEvidence121(q,{first:true,firstEnglishMode:'text'},s),'text counted as listening');
  output[s]={grade:q.grade,skill:skills[s],id:q.contentId||q.englishId};
 }
 check(Object.keys(plan.questions).length===35,'target altered');
 state.records[day]=plan;check(validProfile(state,'primary'),'profile invalid');delete state.records[day];
 for(const s of Object.keys(skills)){
  const prior=s==='문해력'?languageReadingPool121(2,2):english90Pool(2),pool=s==='문해력'?languageReadingPool121(3,2):english90Pool(3),priorKeys=new Set(prior.map(r=>s==='문해력'?r.id:rotationEnglishKey78(r.phrase))),rows=pool.filter(r=>!priorKeys.has(s==='문해력'?r.id:rotationEnglishKey78(r.phrase))),seen=new Set();
  for(let i=0;i<6;i++){
   const d=['2026-12-24','2026-12-24','2026-12-25','2026-12-25','2026-12-26','2026-12-26'][i],p=profile.records[d]??={grade:g,version:28,targets:[2,0,2],levels:{문해력:2,영어:2},questions:{},answers:{}};
   const level=i===2||i===5?2:1;
   for(const r of rows){let q;try{q=languageProbeQuestion121(p,d,{subject:s,slot:i%2,skill:skills[s],grade:3,level,rowId:r.id})}catch{continue}const k=questionRotationKey78(q,s,3);if(seen.has(k))continue;seen.add(k);p.questions[s+':'+(i%2)]=q;p.answers[s+':'+(i%2)]={first:true,last:true,actual:d,...(s==='영어'?{firstEnglishMode:'listening',firstListeningRequested94:true}:{})};break}
  }
  const r=languageDecision121(profile,day,g,s,skills[s]);check(seen.size===6&&r.verifiedGrade===3&&r.challengeGrade===4,s+' advanced '+JSON.stringify(r));
 }
 const advanced=buildLearningPlan(day);for(const s of Object.keys(skills)){check(advanced.languageProbes121[s]?.grade===4,s+' 4th grade');output[s].advanced=advanced.languageProbes121[s].grade;}
 return output;
})()`,ctx);console.log('LANGUAGE121_INTEGRATION',JSON.stringify(result));
