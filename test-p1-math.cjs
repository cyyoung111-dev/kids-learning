const vm=require('vm'),fs=require('fs'),assert=require('assert/strict');
const nodes={},ctx={document:{getElementById:id=>nodes[id]??={}},localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},location:{protocol:'file:'},navigator:{},console,alert:()=>{}};
vm.createContext(ctx);
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const t=(x)=>assert(vm.runInContext(x,ctx),x);
for(const x of [
"q77={unit:'math-time',q:'오후 시계의 시각은?',answer:'3시 5분',ex:'시계'}; matchesQuestion('오후 3시 5분',q77)",
"matchesQuestion('15:05',q77)&&matchesQuestion('세 시 오 분',q77)&&!matchesQuestion('오전 3시 5분',q77)&&!matchesQuestion('오후 3시 50분',q77)",
"q77={unit:'math-fraction',q:'색칠한 부분은 전체의 얼마인가요?',responseType:'fraction',answer:'1/2'};matchesQuestion('2/4',q77)&&matchesQuestion('사분의 이',q77)&&!matchesQuestion('3/4',q77)&&!matchesQuestion('2/0',q77)",
"q77.q='기약분수로 나타내요';!matchesQuestion('2/4',q77)&&!!answerExpressionIssue(q77,'2/4')&&!answerExpressionIssue(q77,'3/4')",
"q77.q='분모는 그대로 두어요';q77.answer='2/4'; !matchesQuestion('1/2',q77)&&!!answerExpressionIssue(q77,'1/2')&&matchesQuestion('2/4',q77)",
"q77={unit:'math-decimal',responseType:'decimal',q:'소수 한 자리로 나타내요',answer:'0.3'};!matchesQuestion('0.30',q77)&&!!answerExpressionIssue(q77,'0.30')",
"q77.responseType='decimal-value';matchesQuestion('0.30',q77)&&!matchesQuestion('0.03',q77)",
"q77={unit:'math-length',answerUnit:'cm',q:'합은 몇 cm?',answer:'15'};matchesQuestion('15cm',q77)&&!matchesQuestion('15mm',q77)&&!matchesQuestion('15개',q77)&&!!answerExpressionIssue(q77,'150mm')&&!answerExpressionIssue(q77,'15mm')",
"q77={responseType:'english-phrase',q:'배고파요를 영어로',answer:'I am hungry'};matchesQuestion(\"I'm hungry!\",q77)&&!matchesQuestion('I am not hungry',q77)",
"q77={responseType:'english-phrase',q:'공책을 빌려요',answer:'Can I borrow a notebook?'};matchesQuestion('Could I borrow a notebook?',q77)&&!matchesQuestion('Could I borrow a book?',q77)&&!!answerExpressionIssue(q77,'Can I borrow notebook?')",
"q77={unit:'math-length',q:'12cm와 3cm의 합은 몇 cm인가요?',answerUnit:'cm',answer:'15',ex:'12 + 3 = 15cm'};mathPrincipleKey(q77)==='lengthSame'&&questionArt(q77,'수학').includes('같은 단위의 길이')&&questionArt(q77,'수학').includes('12cm')&&!questionArt(q77,'수학').includes('15cm')",
"mathPrincipleKey({unit:'math-length',q:'12cm는 몇 mm인가요?',answerUnit:'mm'})==='length'",
"mathPrincipleKey({unit:'math-length',q:'2km는 몇 m인가요?',answerUnit:'m'})==='lengthKm'",
"mathPrincipleKey({unit:'math-data',art:{kind:'data'}})==='table'",
"q77={unit:'math-time',q:'지금 3시 5분에 시작해요. 시각은?',answer:'3시 5분'};!questionArt(q77,'수학').includes('수량을 비교해요')&&!questionArt(q77,'수학').includes('>3</text>')&&!questionArt(q77,'수학').includes('>5</text>')"
])t(x);
t(`(()=>{let q;for(let d=1;d<=24&&!q;d++)for(let i of [1,3]){const candidate=hanja73Question('2027-04-'+String(d).padStart(2,'0'),3,2,i);if(candidate.answer==='인구수')q=candidate}return !!q&&!!hanjaQuestionInfo(q)&&matchesQuestion('인구',q)&&matchesQuestion('인구수',q)&&!matchesQuestion('인원',q)&&!matchesQuestion('인구',{...q,ex:'tampered'})})()`);
console.log('P1-3/4 target checks: 16 passed, including a verified generated Hanja question');
const stats=vm.runInContext(`(()=>{
 const counts={total:0,data:0,legacy:0,artKinds:{},principles:{},invalid:[]};
 for(const day of ['2027-04-05','2027-10-04'])for(let grade=1;grade<=6;grade++)for(let level=0;level<3;level++)for(let i=0;i<60;i++){
  const ctx={date:day,subject:'수학',plan:{version:26,grade,levels:{수학:level}}};
  let q;
  try{q=makeQuestion(ctx,i)}catch(e){counts.invalid.push({grade,level,day,i,error:String(e)});continue}
  const original=JSON.stringify(q),key=mathPrincipleKey(q);
  if(!validQuestion(q)||!matchesQuestion(q.answer,q)||q.opts&&q.opts.filter(o=>matchesQuestion(o,q)).length!==1||!mathConceptCheck(q))counts.invalid.push({q,grade,level,day,i,error:'contract'});
  const art=questionArt(q,'수학');if(!art||JSON.stringify(q)!==original||art.includes('수량을 비교해요'))counts.invalid.push({q,error:'art'});
  counts.total++;counts.principles[key]=(counts.principles[key]||0)+1;
  if(q.unit==='math-data'){counts.data++;counts.artKinds[q.art?.kind]=(counts.artKinds[q.art?.kind]||0)+1;if(!validMathData26(q)||!q.mathDataBank||new Set(q.art.values).size!==q.art.values.length)counts.invalid.push({q,error:'data'});
   const bad={...q,art:{...q.art,values:q.art.values.map(()=>q.art.values[0])}};if(validQuestion(bad))counts.invalid.push({q,error:'invalid accepted'});
  }
  const old=makeQuestion({...ctx,plan:{...ctx.plan,version:25}},i),frozen=JSON.stringify(old);if(old.mathDataBank!=null||!validQuestion(old)||JSON.stringify(old)!==frozen)counts.invalid.push({old,error:'legacy'});counts.legacy++;
 }
 return counts
})()`,ctx);
console.log(JSON.stringify({...stats,invalid:stats.invalid.slice(0,3),invalidCount:stats.invalid.length},null,2));
assert.equal(stats.invalid.length,0);
