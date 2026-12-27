const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const counts=vm.runInContext(`(()=>{
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 const tally={topics:readingBank16.length,literal:0,inference:0,short:0,instances:0,generated:0,changed:0,retained:0,unchangedOld:0,diagnostic:0,evidence:0,beforeAbsoluteCorrect:0,beforeAbsoluteDistractors:0,afterAbsoluteCorrect:0,afterAbsoluteDistractors:0,answerReworded:0,promptReworded:0};
 const ab=/반드시|절대|무조건|언제나|항상|전혀/;
 for(const row of readingBank16){
  check(readingDistractors93[row.id]?.length===2,row.id+' missing two revisions');
  const actualBank=newReading16.includes(row)?16:15;
  for(const v of row.variants){
   const kind=v.skill==='글 속 단서 찾기'?'literal':v.skill==='이유·관계 생각하기'?'inference':'short';tally[kind]++;
   if(v.opts){tally.beforeAbsoluteCorrect+=Number(ab.test(v.answer));tally.beforeAbsoluteDistractors+=v.opts.filter(x=>x!==v.answer&&ab.test(x)).length}
   for(const tier of v.skill==='글 속 단서 찾기'?[0,1,2]:[1,2]){
    const base={q:row.passages[tier]+'\\n'+v.prompt,answer:v.answer,ex:v.ex,src:row.source,sourceVerified:true,sourceReviewed:row.reviewed||'2026-12-26',readingBank:actualBank,readingSkill:v.skill,readingTier:tier,contentId:row.id,topic:row.topic,unit:row.topic.startsWith('경제')?'reading-economy':'reading-facts',...(actualBank===16?{thinkPrompt90:row.think}:{}),...(v.opts?{opts:v.opts.slice()}:{responseType:'short',aliases:v.aliases.slice()})};
    const before=JSON.stringify(base),evidence=readingEvidenceFor(base);
    check(isVerifiedReadingSource(base),row.id+' original invalid');
    const q=reviseReadingChoices93(base);
    check(JSON.stringify(base)===before&&isVerifiedReadingSource(base),row.id+' changed old snapshot');tally.unchangedOld++;
    check(isVerifiedReadingSource(q)&&validQuestion(q),row.id+' revision unverified');
    if(!v.opts){check(JSON.stringify(q)===before,row.id+' short changed');continue}
    tally.instances++;check(q.readingChoices93===1,row.id+' not revised');
    check(new Set(q.opts).size===3&&q.opts.filter(x=>matchesQuestion(x,q)).length===1,row.id+' nonunique answer');
    check(q.opts.indexOf(q.answer)===v.opts.indexOf(v.answer),row.id+' answer position changed');
    if(q.opts.some(x=>!v.opts.includes(x))||q.q!==base.q)tally.changed++;else tally.retained++;
    check(!isVerifiedReadingSource({...q,opts:[q.answer,'tampered','deceptive']}),row.id+' tampered options accepted');
    check(!isVerifiedReadingSource({...q,answer:'tampered'}),row.id+' tampered key accepted');
    check(!isVerifiedReadingSource({...q,q:q.q+'tampered'}),row.id+' tampered prompt accepted');
    check(!isVerifiedReadingSource({...q,src:'tampered'}),row.id+' forged source accepted');
    check(readingEvidenceFor(q)===evidence,row.id+' original evidence changed');if(evidence)tally.evidence++;
    if(tier===1){tally.afterAbsoluteCorrect+=Number(ab.test(q.answer));tally.afterAbsoluteDistractors+=q.opts.filter(x=>x!==q.answer&&ab.test(x)).length;tally.answerReworded+=Number(q.answer!==v.answer);tally.promptReworded+=Number(q.q!==base.q)}
   }
  }
 }
 for(let g=1;g<=6;g++)for(let l=0;l<=2;l++){
  const pool=readingPool16(g,l);for(const row of pool)for(const skill of ['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기']){
   const q=makeReading16(g,'2026-12-28',0,l,[row.id,...pool.filter(x=>x!==row).map(x=>x.id)],skill),r=reviseReadingChoices93(q);
   check(q.contentId===row.id&&isVerifiedReadingSource(r)&&validQuestion(r),row.id+' generated');
   if(r.opts)check(r.readingChoices93===1,row.id+' generated MC not revised');tally.generated++;
  }
 }
 for(let g=1;g<=6;g++)for(const q of diagnosticReading(g,2)){
  const r=reviseReadingChoices93(q);check(isVerifiedReadingSource(r),q.contentId+' diagnostic invalid');if(q.opts)check(r.readingChoices93===1,q.contentId+' diagnostic not revised');tally.diagnostic++;
 }
 const jikji=readingBank16.find(r=>r.id==='jikji'),sample=reviseReadingChoices93(makeReading16(2,'2026-12-28',0,1,['jikji',...readingPool16(2,1).filter(r=>r!==jikji).map(r=>r.id)],'글 속 단서 찾기'));
 check(sample.opts.includes('나무 목판')&&sample.opts.includes('나무 활자')&&sample.opts.includes('금속 활자'),'Jikji exemplar');
 return tally
})()`,ctx);
assert.equal(counts.topics,58);assert.equal(counts.literal,58);assert.equal(counts.inference,58);assert.equal(counts.instances,290);assert.ok(counts.afterAbsoluteCorrect>0);console.log('v93 literacy choice audit',JSON.stringify(counts));
