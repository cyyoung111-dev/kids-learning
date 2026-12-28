const fs=require('fs'),vm=require('vm'),ctx=vm.createContext({console,localStorage:{getItem(){return null}},document:{getElementById(){return {}}},location:{protocol:'file:'},navigator:{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const out=vm.runInContext(`(()=>{
 const check=(v,m)=>{if(!v)throw Error(m)};
 const p=freshProfile(),s='문해력',skill='이유·관계 생각하기',day='2026-12-29',g=4,seen=new Set(),output={};
 p.config={entryYear:2023,weekday:35,weekend:35,difficulty:'auto'};
 function add(q,d,i,probe){const r=p.records[d]??={grade:g,version:28,targets:[3,0,0],levels:{문해력:2},questions:{},answers:{}};const k=s+':'+i;r.questions[k]=q;r.answers[k]={first:true,last:true,actual:d};}
 const base=languageReadingPool121(4,2).filter(r=>r.id.startsWith('readprobe121-'));
 for(let i=0;i<8;i++){const d=['2026-12-10','2026-12-11','2026-12-12','2026-12-13'][Math.floor(i/2)],q=newReadingProbe121(base[i],skill,2,4,d);add(q,d,i%2,false);}
 for(const n of [5,6]){
 const expected=languageDecision121(p,day,g,s,skill);check(expected.challengeGrade===n,'wrong challenge '+JSON.stringify(expected));
 const prior=new Set(languageReadingPool121(n-1,2).map(r=>r.id)),rows=languageReadingPool121(n,2).filter(r=>!prior.has(r.id));let accepted=0,topicCount=0;
 for(const row of rows){
  const d=['2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18','2026-12-19'][accepted%6].replace(/12-(\\d{2})/,(_,x)=>'12-'+String(Number(x)+(n===6?6:0)).padStart(2,'0'));
  const level=accepted%3===2?2:1;let q;try{q=languageProbeQuestion121({grade:g,version:28,levels:{문해력:2}},d,{subject:s,slot:0,skill,grade:n,level,rowId:row.id})}catch(err){continue}
  if(!validQuestion(q)||!isVerifiedReadingSource(q)||!languageValidEvidence121(q,{first:true},s))continue;
  topicCount++; const key=questionRotationKey78(q,s,n);if(seen.has(key)||accepted>=6)continue;
  seen.add(key);add(q,d,0,true);accepted++;
 }
 check(accepted===6,'unique 6 unavailable '+n);check(rows.filter(x=>x.id.startsWith('readprobe121-')).length>=7,'new independent source bank insufficient');const d=languageDecision121(p,day,g,s,skill);check(d.verifiedGrade===n,'promotion '+JSON.stringify(d));output[n]={newTopics:rows.length,confirmedUsable:topicCount,independentCorrect:accepted,verifiedGrade:d.verifiedGrade,next:d.challengeGrade};
 }
 const additions=readingProbeRows121.filter(r=>r.min>=5);for(const row of additions)for(const sc of languageProbeReadingSkills121)for(const l of [1,2]){const q=newReadingProbe121(row,sc,l,row.min,day);check(validQuestion(q)&&isVerifiedReadingSource(q)&&readingEvidenceFor(q).length>10,'invalid '+row.id);check(q.q.split('\\n\\n').length===2,'paragraph');if(q.opts)check(q.opts.length===4&&new Set(q.opts).size===4,'4 choices');}
 check(additions.length===14,'count');
 state=p;const before=JSON.stringify(p),plan=buildLearningPlan(day);check(JSON.stringify(p)===before,'old data mutated');const maintained=Object.values(plan.languageMaintenance123?.[s]||{});check(maintained.length>=1&&maintained.length<=2,'maintenance missing');for(const spec of maintained){const q=plan.questions[s+':'+spec.slot];check(q.grade===6&&q.languageMaintenance123&&JSON.stringify(q)===JSON.stringify(rotationQuestionForSlot78({subject:s,date:day,plan},spec.slot)),'maintenance restore');check(!seen.has(questionRotationKey78(q,s,6)),'repeated');}
 check(Object.keys(plan.questions).length===35,'target changed');state.records[day]=plan;check(validProfile(state,'primary'),'profile invalid');delete state.records[day];
 return {additions:additions.length,newQuestions:additions.length*6,output,maintenance:maintained.map(x=>({grade:x.grade,skill:x.skill,id:x.rowId})),oldUnchanged:true}
})()`,ctx);console.log('UPPER_READING123',JSON.stringify(out));
