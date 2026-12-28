const assert=require('node:assert/strict');const {mathSkillDecision120}=require('./adaptive-math120.cjs');
const before='2026-12-29',key=q=>q.q+'|'+q.answer;let seq=0;
function seed(p,grade,unit,rows,{probe=false,level=1,repeat=false,review=false,hint=false}={}){for(const [day,ok] of rows){const d=p.records[day]??={answers:{},questions:{}},k='수학:'+seq++,q={q:repeat?'same':'q'+seq,answer:'1',grade,unit,level,skillProbe120:probe,enrolledGrade120:2,mathStyle:seq%2?'concept-a':'concept-b',...(review?{rotationReview:'최근 학습 복습'}:{})};d.questions[k]=q;d.answers[k]={first:ok,actual:day,...(hint?{hintPending:'daily'}:{})}}}
const base=[['2026-12-20',true],['2026-12-20',true],['2026-12-21',true],['2026-12-21',true],['2026-12-22',true],['2026-12-22',true],['2026-12-23',true],['2026-12-23',true]];
function decision(p,unit='math-mul'){return mathSkillDecision120(p,before,2,unit,key)}
for(const flags of [{level:0},{level:2,repeat:true},{level:2,review:true},{level:2,hint:true}]){let p={records:{}};seed(p,2,'math-mul',base,flags);assert.equal(decision(p).challengeGrade,null)}
let p={records:{}};seed(p,2,'math-mul',base,{level:2});let old=JSON.stringify(p);assert.equal(decision(p).challengeGrade,3);assert.equal(decision(p).verifiedGrade,2);assert.equal(decision(p,'math-data').challengeGrade,null);assert.equal(JSON.stringify(p),old);
const next=[['2026-12-24',true],['2026-12-24',true],['2026-12-25',true],['2026-12-25',true],['2026-12-26',true],['2026-12-26',false]];
seed(p,3,'math-mul',next,{probe:true,level:2});assert.equal(decision(p).verifiedGrade,3);assert.equal(decision(p).challengeGrade,4);
let weak={records:{}};seed(weak,2,'math-mul',base,{level:2});seed(weak,3,'math-mul',next.slice(0,3).map(([d])=>[d,false]),{probe:true,level:2});assert.equal(decision(weak).reason,'review');assert.equal(decision(weak).verifiedGrade,2);assert.equal(decision(weak).challengeGrade,null);
let easy={records:{}};seed(easy,2,'math-mul',base);assert.equal(decision(easy).challengeGrade,null);
let one={records:{}};seed(one,2,'math-mul',base.map(()=>['2026-12-20',true]),{level:2});assert.equal(decision(one).challengeGrade,null);
let future={records:{}};seed(future,2,'math-mul',base.map(()=>['2026-12-29',true]),{level:2});assert.equal(decision(future).challengeGrade,null);
console.log('Adaptive math isolated prototype: 12 assertions groups pass; no production integration.');
