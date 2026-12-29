const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ctx=vm.createContext({console,localStorage:{getItem(){return null}},document:{getElementById(){return {}}},location:{protocol:'file:'},navigator:{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
const profile=freshProfile(),oldGrade=2,skills={문해력:'이유·관계 생각하기',영어:'듣기 이해',수학:'math-mul'},subjects137=Object.keys(skills);
profile.config={entryYear:2025,weekday:35,weekend:35,difficulty:'auto'};
function dates(start,n){return Array.from({length:n},(_,i)=>new Date(Date.parse(start+'T00:00:00Z')+Math.floor(i/2)*86400000).toISOString().slice(0,10));}
const seen=new Set();
function plan(d){return profile.records[d]??={grade:oldGrade,version:28,targets:[20,20,20],levels:{문해력:2,영어:2,수학:2},questions:{},answers:{}}}
function seed(s,g,days,correct=true,invalid=false){
 let count=0;
 const skill=skills[s],pool=s==='문해력'?languageReadingPool121(g,2):s==='영어'?english90Pool(g):null;
 for(let i=0;i<days.length;i++){
  const d=days[i],p=plan(d),slot=Object.keys(p.questions).filter(k=>k.startsWith(s+':')).length;
  for(let j=0;j<(pool?.length||128);j++){
   let q;try{
    if(s==='수학'){
      const term=[1,2].find(t=>math21Units(g,t,2).includes(skill));if(!term)throw Error('math unavailable');
      q=mathProbeQuestion120(p,d,{slot,grade:g,term,level:2,index:j,unit:skill,variant124:true});
    }else q=languageProbeQuestion121(p,d,{subject:s,slot,skill,grade:g,level:2,rowId:pool[j].id});
   }catch{continue}
   if(g===oldGrade){q={...q};delete q.languageProbe121;delete q.skillProbe120;delete q.enrolledGrade120}
   if(invalid)q={...q,enrolledGrade120:1};
   const k=questionRotationKey78(q,s,g);if(seen.has(s+'|'+k)||!validQuestion(q))continue;seen.add(s+'|'+k);
   p.questions[s+':'+slot]=q;p.answers[s+':'+slot]={first:correct,last:correct,actual:d,...(s==='영어'?{firstEnglishMode:'listening',firstListeningRequested94:true}:{})};count++;break;
  }
 }
 if(count!==days.length)throw Error('fixture unavailable '+s+' '+g+' '+count+'/'+days.length);
}
for(const s of subjects137){
 seed(s,2,dates('2026-08-01',8));
 seed(s,3,dates('2026-10-03',6));
 seed(s,4,dates('2026-12-20',6));
}
for(const rec of Object.values(profile.records))rec.targets=['문해력','수학','영어'].map(s=>Object.keys(rec.questions).filter(k=>k.startsWith(s+':')).length);
const validFixture=validProfile(profile,'primary');
const decide=(s,day,g)=>s==='수학'?mathSkillDecision120(profile,day,g,skills[s],questionRotationKey78):languageDecision121(profile,day,g,s,skills[s]);
const packed=(r)=>({verified:r.verifiedGrade,next:r.challengeGrade,base:r.base,probe:r.probe,reason:r.reason});
const before=JSON.stringify(profile);
const aged=Object.fromEntries(subjects137.map(s=>[s,packed(decide(s,'2026-12-29',2))]));
const nextGrade=Object.fromEntries(subjects137.map(s=>[s,packed(decide(s,'2027-03-02',3))]));
const mathReport=mathSkillReport120(profile,3,'2027-03-02'),langReport=languageSkillReport121(profile,3,'2027-03-02');
const report={math:mathReport.includes('4학년')&&mathReport.includes('최근 확인 6/6')&&!mathReport.includes('재학 학년 근거 0/0'),language:langReport.includes('4학년')&&langReport.includes('최근 확인 6/6')&&!langReport.includes('기초 근거 0/0')};
state=profile;const nextPlan=buildLearningPlan('2027-03-02');
const newQuestions={grade:nextPlan.grade,size:Object.keys(nextPlan.questions).length,targets:nextPlan.targets.reduce((a,b)=>a+b,0),math:nextPlan.skillProbe120?.grade||nextPlan.mathMaintenance124?.grade||null,reading:nextPlan.languageProbes121?.문해력?.grade??null,english:nextPlan.languageProbes121?.영어?.grade??null};
const oldState=JSON.stringify(profile);
if(JSON.stringify(profile)!==before)throw Error('profile mutated');
const proof=Object.fromEntries(subjects137.map(s=>{const rows=(s==='수학'?mathEvidence120(profile,'2026-12-29',2,skills[s],questionRotationKey78):languageEvidence121(profile,'2026-12-29',2,s,skills[s])).get(4)||[];return [s,mathEvidenceStats120(rows.filter(x=>x.probe))]}));const invalid=JSON.parse(oldState);for(const r of Object.values(invalid.records))for(const q of Object.values(r.questions))if(q.grade>2)q.enrolledGrade120=1;
const invalidDecision=Object.fromEntries(subjects137.map(s=>[s,s==='수학'?mathSkillDecision120(invalid,'2026-12-29',2,skills[s],questionRotationKey78).verifiedGrade:languageDecision121(invalid,'2026-12-29',2,s,skills[s]).verifiedGrade]));
for(const s of subjects137)seed(s,2,dates('2026-12-27',3),false);
const weakness=Object.fromEntries(subjects137.map(s=>[s,packed(decide(s,'2026-12-29',2))]));
return {aged,nextGrade,report,proof,newQuestions,invalidDecision,weakness,validFixture,fixture:JSON.parse(oldState),unchanged:true};
})()`,ctx);
const {fixture,...metrics}=result;module.exports={fixture,metrics};if(require.main===module)console.log('LEVEL_CONTINUITY137',JSON.stringify(metrics));
if(process.argv.includes('--assert')){
 for(const scenario of [result.aged,result.nextGrade])for(const r of Object.values(scenario)){assert.equal(r.verified,4);assert.equal(r.next,5)}
 assert.deepEqual({...result.report},{math:true,language:true});assert.equal(result.unchanged,true);
 assert.equal(result.newQuestions.grade,3);assert.equal(result.newQuestions.size,result.newQuestions.targets);assert.equal(result.validFixture,true);assert.equal(result.newQuestions.reading,5);assert.equal(result.newQuestions.english,5);assert(result.newQuestions.math>=4);
 for(const grade of Object.values(result.invalidDecision))assert.equal(grade,2);
 for(const r of Object.values(result.weakness)){assert.equal(r.verified,2);assert.equal(r.next,null);}
}
