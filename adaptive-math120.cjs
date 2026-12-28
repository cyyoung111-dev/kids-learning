'use strict';
// Prototype; not connected to production plans. The actual enrollment grade is never changed.
const mathSkillUnits120 = new Set(['math-add','math-sub','math-mul','math-div','math-shape','math-data','math-fraction','math-decimal','math-length','math-time','math-mass','math-angle','math-polygon','math-pattern']);
function mathProbeForm120(q){return q.grade3?.skill||q.upperStyle||q.mathStyle||q.story17?.type||q.art?.kind||String(q.q||'').replace(/[0-9,]+/g,'#')}
function mathEvidence120(profile,before,enrolled,unit,keyOf){
 const byGrade=new Map(), unique=new Set(), min=new Date(Date.parse(before+'T00:00:00Z')-90*86400000).toISOString().slice(0,10);
 for(const [assigned,p] of Object.entries(profile.records||{}).sort(([a],[b])=>a.localeCompare(b))){
  if(assigned<min||assigned>=before)continue;
  for(const [k,a] of Object.entries(p.answers||{}).sort(([a],[b])=>Number(a.split(':')[1])-Number(b.split(':')[1]))){
   const q=p.questions?.[k],actual=assigned,g=q?.grade;
   if(!k.startsWith('수학:')||!q||q.unit!==unit||!mathSkillUnits120.has(unit)||!Number.isInteger(g)||g<enrolled||g>6||typeof a.first!=='boolean'||a.hintPending||a.skipped||q.rotationReview||actual<min||actual>=before||![1,2].includes(q.level))continue;
   const key=keyOf(q,'수학',g);if(!key||unique.has(key))continue;unique.add(key);
   const rows=byGrade.get(g)||[];rows.push({day:actual,key,ok:a.first,probe:q.skillProbe120===true&&q.enrolledGrade120===enrolled,advanced:q.level===2,form:mathProbeForm120(q)});byGrade.set(g,rows);
  }
 }
 return byGrade;
}
function mathEvidenceStats120(rows){
 const recent=rows.slice(-20),n=recent.length,correct=recent.filter(x=>x.ok).length,days=new Set(recent.map(x=>x.day)).size,advanced=recent.filter(x=>x.advanced&&x.ok).length;
 return {n,correct,days,advanced,forms:new Set(recent.filter(x=>x.ok).map(x=>x.form)).size,rate:n?correct/n:0};
}
function mathSkillDecision120(profile,before,enrolled,unit,keyOf){
 const evidence=mathEvidence120(profile,before,enrolled,unit,keyOf),base=mathEvidenceStats120(evidence.get(enrolled)||[]),result={unit,enrolled,verifiedGrade:enrolled,challengeGrade:null,base,probe:null,reason:'insufficient'};
 // No single diagnostic, basic-only success or repeated exposure may promote.
 if(base.n<8||base.days<3||base.rate<0.85||base.advanced<2)return result;
 result.reason='ready';
 for(let g=enrolled+1;g<=6;g++){
  const rows=(evidence.get(g)||[]).filter(x=>x.probe),s=mathEvidenceStats120(rows);result.probe=s;
  if(s.n>=6&&s.days>=3&&s.rate>=0.83&&s.advanced>=2&&s.forms>=2){result.verifiedGrade=g;result.reason='verified';continue;}
  // A weak recent challenge sample stops further challenge until later base practice.
  if(s.n>=3&&s.rate<0.6){const last=rows.at(-1)?.day,remedial=(evidence.get(g-1)||[]).filter(x=>x.day>last&&x.ok);if(!last||Date.parse(before)-Date.parse(last)<7*86400000||remedial.length<4||new Set(remedial.map(x=>x.day)).size<2){result.reason='review';return result;}result.reason='retry_after_review';}
  result.challengeGrade=g;return result;
 }
 return result;
}
module.exports={mathSkillUnits120,mathEvidence120,mathEvidenceStats120,mathSkillDecision120};
