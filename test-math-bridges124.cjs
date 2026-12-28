const fs=require('fs'),vm=require('vm'),ctx=vm.createContext({console,localStorage:{getItem(){return null}},document:{getElementById(){return {}}},location:{protocol:'file:'},navigator:{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
console.log('MATH_BRIDGES124',JSON.stringify(vm.runInContext(`(()=>{
 const ck=(v,m)=>{if(!v)throw Error(m)},g=4,day='2026-12-29',p=freshProfile();p.config={entryYear:2023,weekday:35,weekend:35,difficulty:'auto'};
 const edge=(n,u)=>mathBridges124.find(e=>e.grade===n&&e.unit===u);
 function sample(u,n,count,offset,opts={}){const keys=new Set();for(let i=0;i<count;i++){
  const d='2026-12-'+String(offset+i%3).padStart(2,'0'),r=p.records[d]??={grade:g,version:28,targets:[0,30,0],levels:{수학:2},questions:{},answers:{}},slot=Object.keys(r.questions).length,term=[1,2].find(t=>math21Units(n,t,2).includes(u));let q;
  for(let j=0;j<100;j++){const spec={unit:u,grade:n,term,slot,level:opts.easy?1:2,index:100+i*8+j,variant124:true};if(opts.oneForm&&spec.index%2!==0)continue;if(opts.alternate&&spec.index%2!==i%2)continue;const x=mathProbeQuestion120(r,d,spec),k=questionRotationKey78(x,'수학',n);if(keys.has(k))continue;keys.add(k);q=x;break}
  ck(q,'no distinct q '+u);if(n===g)q={...q,skillProbe120:false};r.questions['수학:'+slot]=q;r.answers['수학:'+slot]={first:opts.wrong?false:true,last:opts.wrong?false:true,actual:d};
 }return keys.size}
 const mixed=edge(5,'math-mixed');ck(!mathBridgeDecision124(p,day,g,mixed),'unearned');
 sample('math-mul',4,8,5,{alternate:true});ck(!mathBridgeDecision124(p,day,g,mixed),'missing divisor prerequisite');
 sample('math-div',4,8,5,{alternate:true});ck(mathBridgeDecision124(p,day,g,mixed)?.reason==='ready','mixed not ready');
 state=p;const before=JSON.stringify(p),plan=buildLearningPlan(day);
 ck(JSON.stringify(p)===before,'records mutated');ck(plan.mathBridge124?.grade===5,'no actual bridge slot '+JSON.stringify(plan.mathBridge124));
 const spec=plan.mathBridge124,q=plan.questions['수학:'+spec.slot];ck(q.mathBridge124&&q.grade===5&&JSON.stringify(q)===JSON.stringify(rotationQuestionForSlot78({subject:'수학',date:day,plan},spec.slot)),'restore');
 ck(Object.keys(plan.questions).length===35,'target changed');
 sample('math-shape',4,8,8,{alternate:true});sample('math-angle',4,8,8,{alternate:true});
 ck(mathBridgeDecision124(p,day,g,edge(5,'math-area'))?.reason==='ready','area');
 ck(mathBridgeDecision124(p,day,g,edge(5,'math-solid'))?.reason==='ready','solid');
 sample('math-area',5,6,12,{alternate:true});sample('math-solid',5,6,15,{alternate:true});
 ck(mathBridgeDecision124(p,day,g,edge(5,'math-area'))?.reason==='verified','area evidence');
 ck(mathBridgeDecision124(p,day,g,edge(5,'math-solid'))?.reason==='verified','solid evidence');
 const vol=mathBridgeDecision124(p,day,g,edge(6,'math-volume'));ck(vol?.reason==='ready','volume '+JSON.stringify(vol));
 const volspec={unit:'math-volume',grade:6,term:1,slot:0,level:2,index:135,variant124:true};ck(validQuestion(mathBridgeQuestion124(plan,day,volspec)),'volume question');
 ck(mathSkillReport120(p,g,day).includes('6학년 연결'),'parent report');
 const weak=freshProfile();weak.config=p.config;ck(!mathBridgeDecision124(weak,day,g,edge(6,'math-volume')),'no unearned');
 return {mixed:spec,volume:vol.grade,priorVerified:vol.base.every(x=>x.ok),restore:true,oldUnchanged:true,maintainsTargets:true,report:true};
})()`,ctx)));
