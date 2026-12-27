// Isolated synthetic P1-5 regression checks (no real account/browser data).
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const disk=new Map(),nodes={},ctx={document:{getElementById:id=>nodes[id]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}};
vm.createContext(ctx);
const files=['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'];
vm.runInContext(files.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n'),ctx);
const results=vm.runInContext(`(()=>{
 const report={dailyPlans:0,dailyQuestions:0,labeledDaily:0,unmarkedDailyRepeat:0,diagnosticKeys:0,practiceSessions:0,practiceQuestions:0,labeledPractice:0,preschoolSessions:0,preschoolQuestions:0,preschoolReviews:0,reproduced:{}};
 const origState=state,origProfile=activeProfile;
 const day='2027-03-02';
 try{
  // Legacy free-play first session and subsequent new one used identical IDs.
  const oldIds=preschoolIds(day,'secondary','number');report.reproduced.legacyPreschoolSame=JSON.stringify(oldIds)===JSON.stringify(preschoolIds(day,'secondary','number'));
  // Reproduce diagnostic vs old daily and cross-unit English duplication.
  let oldSame=0,oldGood=0;
  for(let g=1;g<=6;g++){
   const d=scoreDiagnostic(g,Array(15).fill(true),day),oldPlan={version:25,grade:g,levels:{영어:1},englishOrder:english20Schedule({records:{}},g,day).order},dx=new Set(diagnosticBank(g,d.version).filter(q=>q.subject==='영어').map(q=>questionRotationKey78(q,'영어',g)));
   for(let i=0;i<Math.min(15,oldPlan.englishOrder.length);i++)if(dx.has(questionRotationKey78(makeQuestion({date:day,subject:'영어',plan:oldPlan},i),'영어',g)))oldSame++;
   const pool=english20Pool(g),counts={};for(const r of pool){const k=rotationEnglishKey78(r.phrase);counts[k]=(counts[k]||0)+1}if(counts['en:goodmorning']>1)oldGood++;
  }
  report.reproduced.legacyDiagnosticOverlap=oldSame;report.reproduced.legacyGoodMorningPoolDuplicates=oldGood;
  for(let g=1;g<=6;g++)for(const level of [0,1,2]){
   activeProfile='primary';state=freshProfile();state.config.entryYear=2028-g;state.config.days=Array(7).fill(40);state.config.difficulty=String(level);state.config.levels={문해력:String(level),영어:String(level)};state.diagnostic=scoreDiagnostic(g,Array(15).fill(true),day);
   const diagnosticBefore=JSON.stringify(state.diagnostic);
   for(let d=2;d<=5;d++){
    const dt='2027-03-'+String(d).padStart(2,'0'),before=JSON.stringify(state),last=rotationSeen78(state,dt,g,true,false),p=buildLearningPlan(dt);
    if(p.version!==28||JSON.stringify(state)!==before||JSON.stringify(state.diagnostic)!==diagnosticBefore)throw Error('plan mutated source');
    if(Object.keys(p.questions).length!==p.targets.reduce((a,b)=>a+b,0))throw Error('target count');
    for(const [k,q] of Object.entries(p.questions)){
     const [s,i]=k.split(':'),key=questionRotationKey78(q,s,g),seen=last.get(key),label=seen===dt?'오늘 다시 복습':'최근 학습 복습';
     if(seen&&!q.rotationReview){report.unmarkedDailyRepeat++;throw Error('unmarked repeat '+s)}
     if(seen&&q.rotationReview!==label)throw Error('wrong label '+s);
     if(!seen&&q.rotationReview)throw Error('unexpected review');
     const recovered=rotationQuestionForSlot78({date:dt,subject:s,plan:p},+i);
     if(JSON.stringify(q)!==JSON.stringify(recovered))throw Error('recovery mismatch '+k);
     if(!validQuestion(q))throw Error('invalid q');
     if(q.rotationReview)report.labeledDaily++;
     report.dailyQuestions++;last.set(key,dt);
    }
    report.dailyPlans++;state.records[dt]=p
   }
   report.diagnosticKeys+=diagnosticBank(g,state.diagnostic.version).length;
   // Two practice sessions each of English dialogue and words on same day.
   const dt='2027-03-05';
   for(const id of ['english-dialogue','english-words','english-dialogue','reading-facts','reading-economy','reading-hanja']){
    const u=units.find(v=>v.id===id),last=rotationSeen78(state,dt,g,false,false),qs=unitQuestionsRotated78(id,dt,g,level);
    const keys=new Set();
    if(id==='reading-hanja'&&qs.some((q,i)=>q.hanja73.type!==(i%2===0?'root':'context')))throw Error('Hanja learning pair drift');
    if(u.subject==='영어'){const focus=english16Focus(state,g,dt),cycle=english16Skills.includes(focus)?[focus,...english16Skills.filter(s=>s!==focus),focus]:english16Skills;if(qs.some((q,i)=>q.englishSkill!==cycle[i%cycle.length]))throw Error('English skill cycle drift')}
    for(const q of qs){
     const key=questionRotationKey78(q,u.subject,g),review=last.get(key);
     if(keys.has(key)||review&&!q.rotationReview||!validQuestion(q))throw Error('bad practice rotation '+id);
     keys.add(key);if(q.rotationReview)report.labeledPractice++;report.practiceQuestions++;last.set(key,dt);
     (state.history??=[]).push({day:dt,subject:u.subject,unit:id,mode:'practice',ok:true,rotationKey:key})
    }
    if(qs.length)report.practiceSessions++
   }
  }
  const profile=freshProfile(),profileId='secondary';
  for(let i=0;i<5;i++){
   const p=preschoolRotatedIds78(day,profileId,'number',profile),prior=profile.preschoolExposure78?.last||{};
   if(new Set(p.ids).size!==3||p.ids.some(x=>!!prior[x]!==p.reviewIds.includes(x)))throw Error('preschool mismatch');
   if(i<4&&p.reviewIds.length||i===4&&p.reviewIds.length!==3)throw Error('preschool finite pool');
   const exposure=preschoolExposureMap78(profile,profileId,day);for(const id of p.ids)exposure.last[id]=day;profile.preschoolExposure78=exposure;
   if(!validPreschoolExposure78(exposure)||!validPreschoolSession({version:2,day,mode:'number',...p,index:0,answered:false,interacted:false},day,'number'))throw Error('preschool storage');
   report.preschoolSessions++;report.preschoolQuestions+=3;report.preschoolReviews+=p.reviewIds.length
  }
  // A problem assigned long ago but actually reviewed today is a recent
  // exposure, even though its old assigned date is outside the window.
  const longAgo='2026-10-01',oldQuestion={q:'오전 7시 이후 두 시간?',answer:'9시',ex:'7+2=9',unit:'math-time',grade:2};
  const reviewed={...freshProfile(),records:{[longAgo]:{grade:2,questions:{'수학:0':oldQuestion},answers:{'수학:0':{first:false,last:true,actual:day}}}}};
  if(rotationSeen78(reviewed,day,2).get(questionRotationKey78(oldQuestion,'수학',2))!==day)throw Error('actual reviewed old assignment ignored');
  report.actualOldReviewIncluded=true;
  const daily=preschoolRotatedIds78(day,profileId,'daily',freshProfile());
  const pending={day,ids:daily.ids};const free=preschoolRotatedIds78(day,profileId,'number',freshProfile(),[pending]);
  if(free.ids.some(x=>daily.ids.includes(x)))throw Error('pending preschool collision');
  return report
 }finally{state=origState;activeProfile=origProfile}
})()`,ctx);
assert(results.reproduced.legacyPreschoolSame);
assert(results.reproduced.legacyDiagnosticOverlap>0);
assert.equal(results.unmarkedDailyRepeat,0);
console.log(JSON.stringify(results,null,2));
