const vm=require('vm'),fs=require('fs'),assert=require('assert');const nodes={},initialDisk=new Map();const ctx={document:{getElementById:id=>nodes[id]??={}},localStorage:{getItem:k=>initialDisk.get(k)??null,setItem:(k,v)=>initialDisk.set(k,String(v)),removeItem:k=>initialDisk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}};vm.createContext(ctx);vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);vm.runInContext("state.diagnostic=scoreDiagnostic(grade(today()),[true,true,true,false,false,true,true,true,false,false,true,true,true,false,false],today())",ctx);for(const expr of ["matches('삼십오','35')","matches('서른다섯','35')","!matches('삼십오','36')","(start('수학'),submit('999999'),plan().answers['수학:0'].first===false)","(submit(current.answer),plan().answers['수학:0'].last===true && plan().answers['수학:0'].first===false)","(englishGame(),$('answer').value='Ice cream, please.',checkEnglish(),state.visited.includes(0))","JSON.stringify(question(0))===JSON.stringify(question(0))"])assert(vm.runInContext(expr,ctx),expr);console.log('7 assertions passed (mock DOM)');
for(const expr of ["reviewStage({last:true,stage:1,reviewed:today(),due:nextDue(1)},true)===1","reviewStage({last:true,stage:4,due:today()},true)===5","reviewDue({last:true,stage:4,due:today()},true)===null","reviewStage({last:false,stage:0},true)===1","(state.stars=10,build(0),build(0),state.buildings.length===1)","(build(3),!state.buildings.includes(3))","english.concat(englishExtra).length===26"])assert(vm.runInContext(expr,ctx),expr);console.log('7 additional assertions passed');
for(const expr of ["allocate(25).reduce((a,b)=>a+b,0)===25","allocate(0).every(n=>n===0)","allocate(60).reduce((a,b)=>a+b,0)===60","Object.keys(plan().questions).length===plan().targets.reduce((a,b)=>a+b,0)","matches('삼천오백원','3500')","matches('십오분','15')","!matches('삼천오백원','3501')","grade('2027-03-01')===3","grade('2027-02-28')===2","(state.config.days=[0,0,0,0,0,0,0],date='2020-01-01',plan().targets.every(n=>n===0))"])assert(vm.runInContext(expr,ctx),expr);console.log('10 additional assertions passed');

for(const expr of ["curriculum.length===6","profileKey('primary')!==profileKey('secondary')","loadProfile('secondary').stars===0","(activeProfile='secondary',grade('2028-03-01')===1)"])assert(vm.runInContext(expr,ctx),expr);console.log("4 architecture assertions passed");

for(const expr of ["units.length===34","validQuestion({q:'q',answer:'a',ex:'e'})","!validQuestion({q:'q',answer:'a',ex:'e',opts:['b']})","(activeProfile='primary',date=today(),subject='수학',generate(0).schema===1)","generate(0).id===generate(0).id","units.some(u=>u.id===generate(0).unit)"])assert(vm.runInContext(expr,ctx),expr);console.log('6 question contract assertions passed');

for(const expr of ["(s={stars:0},awardMission(s,'market','change')&&s.stars===1)","!awardMission(s,'market','change')&&s.stars===1","!awardMission(s,'unknown','x')","!awardMission(s,'travel','9')","(s={stars:4,visited:[0]},!awardMission(s,'travel',0)&&s.stars===4)","awardMission(s,'travel',1)&&gameProgress(s,'travel').length===2","avatarUnlocked(s,1)&&!avatarUnlocked(s,3)","growth({stars:20}).level===3","(shop(),$('apple').value='1',$('milk').value='1',$('change').value='2000',before=state.stars,shopCheck(),state.stars===before+1)","(shopCheck(),state.stars===before+1)"])assert(vm.runInContext(expr,ctx),expr);console.log('10 game assertions passed');
for(const expr of ["(r=learningSummary({},'2026-01-01','2026-01-07'),r.active===0&&r.planned===0)","percent(0,0)==='—'","periodStart('2027-01-03',7)==='2026-12-28'","validDailyTargets([0,1,2,3,4,5,60])","!validDailyTargets([0,1,2,3,4,5,61])","!validDailyTargets([0,1,2,3,4,5,NaN])","(r=learningSummary({'2026-01-01':{targets:[1,0,0],answers:{'문해력:0':{first:false,last:true}}},'2026-01-02':{targets:[0,0,0],answers:{}}},'2026-01-01','2026-01-02'),r.completed===1&&r.rest===1&&r.correct===0&&r.active===1)","(r=learningSummary({'2026-01-01':{targets:[1,0,0],answers:{'문해력:0':{first:true}}}},'2026-01-02','2026-01-03'),r.attempted===0)","(before=JSON.stringify(state),parentMode=true,parentDashboard(7),parentMode=false,JSON.stringify(state)===before)","(r=learningSummary({'2026-01-01':{targets:[1,0,0],answers:{'문해력:9':{first:true}}}},'2026-01-01','2026-01-01'),r.attempted===0)"])assert(vm.runInContext(expr,ctx),expr);console.log('10 parent assertions passed');
for(const expr of ["validProfile(freshProfile(),'primary')","!validProfile({...freshProfile(),stars:-1},'primary')","!validProfile({...freshProfile(),profile:'secondary'},'primary')","!validProfile({...freshProfile(),config:{days:[1]}},'primary')","!validProfile({...freshProfile(),buildings:[9]},'primary')","!validProfile({...freshProfile(),records:{'2026-01-01':{targets:[1,0,0],answers:{'문해력:9':{first:true,last:true}}}}},'primary')","(localStorage.getItem=k=>k===profileKey('primary')?'{bad':null,loadProfile('primary'),storageBlocked)","(()=>{try{persistProfile('primary',freshProfile());return false}catch{return true}})()","(()=>{const old=localStorage,m=new Map();try{localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};replaceProfile('primary',freshProfile());return !storageBlocked}finally{localStorage=old;localStorage.getItem=()=>null;loadedRaw.clear()}})()"])assert(vm.runInContext(expr,ctx),expr);console.log('9 storage assertions passed');
for(const expr of ["validEntryYear(2025)","!validEntryYear(2025.5)","!validProfile({...freshProfile(),config:{entryYear:0}},'primary')","(activeProfile='primary',state.config.entryYear=2026,grade('2027-03-01')===2)","(delete state.config.entryYear,grade('2027-03-01')===3)","actualStudySummary({'2026-01-01':{answers:{a:{actual:'2026-01-03'},b:{actual:'2026-01-03'}}}},'2026-01-03','2026-01-03').days===1","actualStudySummary({'2026-01-01':{answers:{a:{actual:'2026-01-03'}}}},'2026-01-01','2026-01-02').answers===0"])assert(vm.runInContext(expr,ctx),expr);console.log('7 integration assertions passed');

for(const expr of ["unitQuestions('math-add','2026-12-26',2,1).length===5","unitQuestions('math-mul','2026-12-26',2,1).length===5","unitQuestions('reading-facts','2026-12-26',2,1).length===5","(()=>{const old=localStorage,m=new Map();try{localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};loadedRaw.clear();auxObserved.clear();return (state.diagnostic=scoreDiagnostic(grade(today()),[true,true,true,false,false,true,true,true,false,false,true,true,true,false,false],today()),before=JSON.stringify(state),startUnit('math-add'),practiceAnswer(current.answer),practiceAnswer(current.answer),practiceSession.correct===1&&state.history.length===JSON.parse(before).history.length+1&&JSON.stringify(state.records)===JSON.stringify(JSON.parse(before).records))}finally{localStorage=old;loadedRaw.clear();auxObserved.clear()}})()","(localStorage.getItem=()=>null,f=familyBackup('primary',freshProfile()),validFamily(f))","!validFamily({...f,profiles:{primary:f.profiles.primary}})","(()=>{const old=localStorage,m=new Map();try{localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};replaceFamily(f);return !storageBlocked}finally{localStorage=old;loadedRaw.clear();auxObserved.clear()}})()"])assert(vm.runInContext(expr,ctx),expr);console.log('7 v12 assertions passed');
for(const expr of ["(h=historySummary(state,today(),today()),h.daily>=2&&h.practice===1)","historySummary(state,'1900-01-01','1900-01-02').days===0","validProfile({...freshProfile(),history:[]},'primary')","!validProfile({...freshProfile(),history:[{ok:true}]},'primary')","(h=historySummary({history:[{day:'2026-01-01',subject:'수학',mode:'practice',ok:true},{day:'2026-01-01',subject:'수학',mode:'daily',ok:false}]},'2026-01-01','2026-01-01'),h.days===1&&h.daily===1&&h.practice===1&&h.subjects['수학'].correct===1)","(f=familyBackup('primary',state),f.profiles.primary.history.length===state.history.length)"])assert(vm.runInContext(expr,ctx),expr);console.log('6 v13 history assertions passed');
vm.runInContext("oldMarketStorage=localStorage;marketDisk=new Map();localStorage={getItem:k=>marketDisk.get(k)??null,setItem:(k,v)=>marketDisk.set(k,String(v)),removeItem:k=>marketDisk.delete(k)};auxObserved.clear();draftReset()",ctx);
for(const expr of ["avatarArt(1)==='🐰'","avatarArt(99)==='🌱'","(shop(),$('apple').value='4',marketStep('apple',1),$('apple').value==='4')","(marketStep('apple',-1),$('apple').value==='3')","(marketStep('unknown',1),$('apple').value==='3')","(marketTotal(),$('marketTotal').textContent.includes('5,000원'))","(navigate(gameHub),current===null&&practiceSession===null)"])assert(vm.runInContext(expr,ctx),expr);console.log('7 v14 UI assertions passed');
vm.runInContext("localStorage=oldMarketStorage;loadedRaw.clear();auxObserved.clear();draftReset()",ctx);

// Persistent storage simulation and interrupted family restore.
const disk=new Map();ctx.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)};
for(const expr of ["(persistProfile('primary',freshProfile()),loadProfile('primary').stars===0)","(()=>{try{persistProfile('primary',{...freshProfile(),stars:-1});return false}catch{return loadProfile('primary').stars===0}})()","(persistProfile('secondary',{...freshProfile(),stars:4}),localStorage.setItem(pendingFamilyKey,JSON.stringify(familyIds.map(id=>localStorage.getItem(profileKey(id))))),persistProfile('primary',{...freshProfile(),stars:99}),loadProfile('primary').stars===0&&loadProfile('secondary').stars===4)","localStorage.getItem(pendingFamilyKey)===null","(f=familyBackup('primary',{...freshProfile(),stars:7}),replaceFamily(f),loadProfile('primary').stars===7&&loadProfile('secondary').stars===4)","localStorage.getItem(pendingFamilyKey)===null"])assert(vm.runInContext(expr,ctx),expr);console.log('6 v15 persistent storage assertions passed');
for(const expr of ["(loadProfile('primary'),localStorage.setItem(profileKey('primary'),JSON.stringify({...freshProfile(),stars:12})),(()=>{try{persistProfile('primary',freshProfile());return false}catch{return true}})())","loadProfile('primary').stars===12","(persistProfile('primary',{...freshProfile(),stars:13}),loadProfile('primary').stars===13)"])assert(vm.runInContext(expr,ctx),expr);console.log('3 v16 stale snapshot assertions passed');
// v17 source/current plan, storage failure, and safe backup text rendering.
for(const expr of [
 "(()=>{const p={version:6,grade:2,levels:{문해력:1}};return [0,1,2].every(i=>{let q=makeQuestion({date:'2026-12-26',subject:'문해력',plan:p},i);return isVerifiedReadingSource(q)&&q.verified===false})})()",
 "(()=>{const p={version:5,grade:2,levels:{문해력:1}};return !isVerifiedReadingSource(makeQuestion({date:'2026-12-26',subject:'문해력',plan:p},0))})()",
 "!isVerifiedReadingSource({q:'거짓',answer:'거짓',src:'https://example.invalid',sourceVerified:true})"
])assert(vm.runInContext(expr,ctx),expr);
const nodes17={},disk17=new Map();let reloads17=0,quota17=false;
const c17=vm.createContext({document:{getElementById:id=>nodes17[id]??={}},localStorage:{getItem:k=>disk17.get(k)??null,setItem:(k,v)=>{if(quota17)throw Error('quota');disk17.set(k,String(v))},removeItem:k=>disk17.delete(k)},location:{protocol:'file:',reload(){reloads17++}},navigator:{},console,alert(){}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),c17);
vm.runInContext("state.diagnostic=scoreDiagnostic(grade(today()),[true,true,true,false,false,true,true,true,false,false,true,true,true,false,false],today());start('수학');",c17);
const previous17=disk17.get('learning-v1');quota17=true;
vm.runInContext("submit(current.answer)",c17);
assert.equal(disk17.get('learning-v1'),previous17);
assert.match(nodes17.feedback.textContent,/저장 실패/);assert.equal(nodes17.next.disabled,true);
const history17=vm.runInContext("state.history?.length||0",c17);
vm.runInContext("submit(current.answer);parentMode=true;switchProfile();parentMode=false",c17);
assert.equal(vm.runInContext("state.history?.length||0",c17),history17);assert.equal(reloads17,0);
assert.equal(disk17.get('learning-active-profile'),undefined);
quota17=false;
vm.runInContext("state=loadProfile('primary');saveFailed=false;date='2026-12-24';subject='문해력';state.records[date]={version:6,grade:2,level:1,levels:{문해력:1},targets:[1,0,0],answers:{},questions:{'문해력:0':{q:'q',answer:'<img src=x onerror=alert(1)>',ex:'e',opts:['<img src=x onerror=alert(1)>'],src:'<svg onload=alert(1)>',sourceVerified:true}}};show(0)",c17);
assert(!nodes17.app.innerHTML.includes('<img src=x'));assert(!nodes17.app.innerHTML.includes('<svg onload='));
assert.equal(nodes17['choice-0'].textContent,'<img src=x onerror=alert(1)>');
assert.match(nodes17['question-source'].textContent,/원문 대조 전/);
console.log('13 v17 assertions passed (verified sources, storage failure, safe text)');
// New curriculum-aware reading pool and ledger accounting invariants.
const assertions18=[
 "factualTopics.length===16",
 "factualPool(2).every(r=>r[1]<=2)",
 "factualPool(3).some(r=>r[0]==='stock')&&factualPool(3).some(r=>r[0]==='bond')&&factualPool(3).some(r=>r[0]==='property')",
 "!factualPool(2).some(r=>r[0]==='stock')",
 "(()=>{for(let g=1;g<=6;g++){let p={version:7,grade:g,levels:{문해력:1}};let qs=factualPool(g).map((_,i)=>makeQuestion({date:'2027-03-01',subject:'문해력',plan:p},i));if(new Set(qs.map(q=>q.contentId)).size!==qs.length||!qs.every(q=>validQuestion(q)&&isVerifiedReadingSource(q)&&!q.verified))return false}return true})()",
 "unitQuestions('reading-economy','2027-03-01',3,1).length===5",
 "unitQuestions('reading-economy','2026-12-26',2,1).length===5",
 "(()=>{const p={version:6,grade:2,levels:{문해력:1}};return !makeQuestion({date:'2026-12-26',subject:'문해력',plan:p},0).contentId})()",
 "validAllowance(emptyAllowance())",
 "!validAllowance({entries:[],goal:-1})",
 "(()=>{let b=emptyAllowance(),e={day:'2026-12-26',note:'',amount:1000};b=allowanceAdd(b,{...e,type:'income'});b=allowanceAdd(b,{...e,type:'save',amount:300});b=allowanceAdd(b,{...e,type:'expense',amount:200});b=allowanceAdd(b,{...e,type:'withdraw',amount:100});let t=allowanceTotals(b);return t.cash===600&&t.savings===200&&t.income===1000&&t.expense===200})()",
 "allowanceAdd(emptyAllowance(),{type:'expense',day:'2026-12-26',note:'',amount:1})===null",
 "allowanceAdd(emptyAllowance(),{type:'income',day:'2026-12-26',note:'',amount:0.5})===null",
 "allowanceAdd(emptyAllowance(),{type:'withdraw',day:'2026-12-26',note:'',amount:1})===null",
 "validProfile({...freshProfile(),allowance:emptyAllowance()},'primary')",
 "!validProfile({...freshProfile(),allowance:{entries:[],goal:-1}},'primary')",
 "validProfile(freshProfile(),'primary')"
];for(const e of assertions18)assert(vm.runInContext(e,ctx),e);console.log(assertions18.length+' v18 assertions passed');
// v20: grade-aware short answers, legacy shape stability, source/alias checks,
// art with no answer-derived numbers, role guard and isolated drafts.
const assertions20=[
"(()=>{let p={version:8,grade:2,levels:{문해력:1}};let qs=factualPool(2).map((_,i)=>makeQuestion({date:'2026-12-26',subject:'문해력',plan:p},i));return qs.some(q=>q.responseType==='short')&&qs.some(q=>q.opts)&&qs.every(q=>validQuestion(q)&&isVerifiedReadingSource(q))})()",
"(()=>{let p={version:7,grade:2,levels:{문해력:1}};return factualPool(2).map((_,i)=>makeQuestion({date:'2026-12-26',subject:'문해력',plan:p},i)).every(q=>q.opts&&q.responseType!=='short')})()",
"(()=>{let p={version:8,grade:3,levels:{문해력:1}};return factualPool(3).map((_,i)=>makeQuestion({date:'2027-03-01',subject:'문해력',plan:p},i)).filter(q=>q.responseType==='short').every(q=>matchesQuestion(q.answer,q)&&q.aliases.every(a=>matchesQuestion(a,q))&&!matchesQuestion('없는 답',q))})()",
"(()=>{let q=toShortReading(factualQuestion(2,'2026-12-26',0));return !isVerifiedReadingSource({...q,aliases:['정답 아닌 말']})&&!matchesQuestion('정답 아닌 말',{...q,aliases:['정답 아닌 말']})})()",
"questionArt({q:'사과 12개와 배 34개는 모두 몇 개?',answer:'46',unit:'math-add'},'수학').includes('12')&&!questionArt({q:'사과 12개와 배 34개는 모두 몇 개?',answer:'46',unit:'math-add'},'수학').includes('>46<')",
"(parentMode=false,renderRole(),$('parent-nav').hidden===true&&$('child-nav').hidden===false)",
"(before=JSON.stringify(state),settings(),setConfig(),JSON.stringify(state)===before)",
"(parentMode=true,renderRole(),$('child-nav').hidden===true&&$('parent-nav').hidden===false)",
"(parentMode=false,renderRole(),gameHub(),$('app').innerHTML.includes('탐험 도감')&&$('app').innerHTML.includes('탐험 마을'))",
"(writeDraft('primary','test',{answer:'12'}),writeDraft('secondary','test',{answer:'34'}),readDraft('primary','test').answer==='12'&&readDraft('secondary','test').answer==='34')",
"(removeDraft('primary','test'),readDraft('primary','test')===null&&readDraft('secondary','test').answer==='34')"
];for(const e of assertions20)assert(vm.runInContext(e,ctx),e);console.log(assertions20.length+' v20 assertions passed');
const checks21=[
"(()=>{for(let g=1;g<=6;g++){let q=diagnosticBank(g);if(q.length!==15||diagnosticSubjects.some(s=>q.filter(x=>x.subject===s).length!==5)||!q.every(validQuestion)||!q.filter(x=>x.subject==='문해력').every(isVerifiedReadingSource))return false;}return true})()",
"(()=>{const d=scoreDiagnostic(2,Array(15).fill(true),'2026-12-26');return validDiagnostic(d)&&Object.values(d.scores).every(s=>s.level===2&&s.correct===5)})()",
"(()=>{let d=scoreDiagnostic(2,[true,true,true,true,true,true,true,false,false,null,true,true,true,false,null],'2026-12-26');return validDiagnostic(d)&&d.scores['문해력'].level===2&&d.scores['수학'].level===0&&d.scores['영어'].level===1&&d.scores['수학'].skipped===1})()",
"scoreDiagnostic(2,[true],'2026-12-26')===null",
"!validDiagnostic({version:1,grade:3,day:'2026-12-26',scores:{}})",
"validProfile({...freshProfile(),diagnostic:scoreDiagnostic(2,Array(15).fill(true),'2026-12-26')},'primary')",
"!validProfile({...freshProfile(),diagnostic:{score:100}},'primary')",
"(()=>{const old=state;try{state=freshProfile();state.config.entryYear=2025;state.config.difficulty='auto';state.diagnostic=scoreDiagnostic(2,Array(15).fill(false),'2026-12-26');return chooseLevel('수학','2026-12-27')===0&&chooseLevel('문해력','2026-12-27')===0&&chooseLevel('영어','2026-12-27')===0&&chooseLevel('수학','2026-12-25')===1}finally{state=old}})()",
"(()=>{const old=state;try{state=freshProfile();state.config.entryYear=2025;state.config.difficulty='2';state.diagnostic=scoreDiagnostic(2,Array(15).fill(false),'2026-12-26');return chooseLevel('수학','2026-12-27')===2}finally{state=old}})()",
"(()=>{for(let g=1;g<=6;g++)for(let level=0;level<=2;level++)for(let i=0;i<60;i++){let q=makeQuestion({date:'2027-03-01',subject:'수학',plan:{version:9,grade:g,levels:{수학:level}}},i);if(!validQuestion(q)||!units.some(u=>u.id===q.unit))return false;const left=q.ex.split('=')[0].trim().replace(/×/g,'*').replace(/÷/g,'/');if(!/^[0-9 +*/-]+$/.test(left)||Number(q.answer)!==Function('return '+left)())return false}return true})()",
"(()=>{const p={version:9,grade:3,levels:{문해력:0}};return factualPool(2).map((_,i)=>makeQuestion({date:'2027-03-01',subject:'문해력',plan:p},i)).every(q=>q.opts&&isVerifiedReadingSource(q))})()",
"(()=>{const p={version:9,grade:3,levels:{문해력:2}};return [0,1,2,3].map(i=>makeQuestion({date:'2027-03-01',subject:'문해력',plan:p},i)).filter(q=>q.responseType==='short').length===3})()"
];for(const e of checks21)assert(vm.runInContext(e,ctx),e);console.log(checks21.length+' v21 assertions passed');
const checks22=[
 "(()=>{const old=state;try{state=freshProfile();state.records[today()]={version:8,targets:[1,0,0],answers:{},questions:{}};return diagnosticOfferNeeded()}finally{state=old}})()",
 "(()=>{const old=state;try{state=freshProfile();let d=today();state.diagnostic=scoreDiagnostic(grade(d),Array(15).fill(false),d);state.records[d]={version:8,targets:[1,0,0],answers:{},questions:{}};return refreshDiagnosticPlan(d,true)&&state.records[d].version===28&&Object.values(state.records[d].levels).every(x=>x===0)&&Object.keys(state.records[d].answers).length===0}finally{state=old}})()",
 "(()=>{let p={targets:[1,0,0],answers:{'문해력:0':{first:true}},questions:{}};return !canRebuildUntouched(today(),p)})()",
 "(()=>{const old=state;try{state=freshProfile();state.history=[{mode:'daily',assigned:today()}];return !canRebuildUntouched(today(),{targets:[1,0,0],answers:{}})}finally{state=old}})()",
 "(()=>{const d=today(),p={targets:[1,0,0],answers:{}};writeDraft(activeProfile,'daily:'+d+':문해력:0',{answer:'작성중'});let x=canRebuildUntouched(d,p);removeDraft(activeProfile,'daily:'+d+':문해력:0');return !x})()",
 "(()=>{const old=state;try{state=freshProfile();start('수학');return Object.keys(state.records).length===0&&$('app').innerHTML.includes('학습 시작 전 기초 진단')}finally{state=old}})()"
];for(const e of checks22)assert(vm.runInContext(e,ctx),e);console.log(checks22.length+' v22 assertions passed');
const checks23=[
"validVoicePrefs(defaultVoicePrefs())",
"!validVoicePrefs({...defaultVoicePrefs(),koRate:10})",
"!validVoicePrefs({...defaultVoicePrefs(),enVoice:3})",
"selectedVoice([{voiceURI:'x',lang:'ko-KR'}],'x','ko-KR').voiceURI==='x'",
"selectedVoice([{voiceURI:'x',lang:'en-US'}],'x','ko-KR')===null",
"selectedVoice([{voiceURI:'x',lang:'ko-KR'}],'missing','ko-KR')===null",
"validProfile({...freshProfile(),config:{...freshProfile().config,voice:defaultVoicePrefs()}},'primary')",
"!validProfile({...freshProfile(),config:{...freshProfile().config,voice:{koRate:-1}}},'primary')"
];for(const e of checks23)assert(vm.runInContext(e,ctx),e);console.log(checks23.length+' v23 assertions passed');
const checks24=[
"validPin('2468')&&validPin('12345678')",
"!validPin('123')&&!validPin('123456789')&&!validPin('abcd')",
"normalizeRecovery('ab-cd ef')==='ABCDEF'",
"(()=>{let r={version:1,rounds:600000,pinSalt:'a'.repeat(32),recoverySalt:'b'.repeat(32),pinHash:'c'.repeat(64),recoveryHash:'d'.repeat(64),failures:0,blockedUntil:0};return validLockRecord(r)&&!validLockRecord({...r,pinHash:'1234'})})()",
"(()=>{const x={failures:4,blockedUntil:0},y=lockFailure(x,1000);return y.failures===0&&y.blockedUntil===31000})()",
"lockFailure({failures:0,blockedUntil:0},1000).failures===1",
"(()=>{const d=familyBackup('primary',freshProfile());return !JSON.stringify(d).includes('pinHash')})()"
];for(const e of checks24)assert(vm.runInContext(e,ctx),e);console.log(checks24.length+' v24 assertions passed');
const checks25=[
"answerAudioReveals({audio:'Apple',lang:'en-US',answer:'Apple'})",
"!answerAudioReveals({audio:'Apple',answer:'사과'})",
"(()=>{const old=state,oldCurrent=current,oldDate=date,oldSubject=subject;try{state=freshProfile();state.config.difficulty='auto';state.diagnostic=scoreDiagnostic(grade(today()),Array(15).fill(true),today());date=today();start('수학');let a=current.answer;submit(a);const first=state.history.length;submit(a);return state.history.length===first&&plan().answers['수학:0'].attempts===1&&current.attemptSaved}catch{return false}finally{state=old;current=oldCurrent;date=oldDate;subject=oldSubject}})()",
"(()=>{const old=state;try{state=freshProfile();const p={id:'math-add',sessionId:'test-session',qs:unitQuestions('math-add','2026-12-26',2,1),i:1,correct:0,answered:false};state.history=[{day:'2026-12-26',subject:'수학',unit:'math-add',mode:'practice',ok:true,practiceSession:p.sessionId,practiceIndex:0},{day:'2026-12-26',subject:'수학',unit:'math-add',mode:'practice',ok:false,practiceSession:p.sessionId,practiceIndex:1}];const x=reconcilePractice(p);return x.i===1&&x.correct===1&&x.answered&&x.lastOk===false}finally{state=old}})()",
"!validAttempt({day:'2026-12-26',subject:'수학',unit:'math-add',mode:'practice',ok:true,practiceSession:'sample-id',practiceIndex:5})",
"validAttempt({day:'2026-12-26',subject:'수학',unit:'math-add',mode:'practice',ok:true})"
];for(const e of checks25)assert(vm.runInContext(e,ctx),e);console.log(checks25.length+' v25 assertions passed');

// v0.27 validated cross-grade/semester generation and explicit representation grading.
for(const expr of [
"(()=>{for(let g=1;g<=6;g++)for(let level=0;level<=2;level++)for(const day of ['2027-03-01','2027-09-01'])for(let i=0;i<60;i++){const plan={version:10,grade:g,levels:{수학:level}};const q=makeQuestion({date:day,subject:'수학',plan},i);if(!validQuestion(q)||!math10Units(g,day.slice(5,7)==='03'?1:2,level).includes(q.unit)||!matchesQuestion(q.answer,q)||q.opts&&new Set(q.opts).size!==q.opts.length)return false;if(q.art?.kind==='fraction'){if(q.responseType==='decimal'&&q.answer!=='0.'+q.art.filled||q.responseType==='fraction'&&q.answer!==q.art.filled+'/'+q.art.total)return false}if(q.art?.kind==='data'&&Number(q.answer)!==q.art.values[0]+q.art.values[1])return false}return true})()",
"(()=>{for(let g=1;g<=6;g++)for(let level=0;level<=2;level++){const seen=new Set();for(let i=0;i<(g<=2?16:32);i++){const q=makeQuestion({date:'2027-03-01',subject:'영어',plan:{version:10,grade:g,levels:{영어:level}}},i);if(!validQuestion(q)||seen.has(q.q)||!matchesQuestion(q.answer,q))return false;seen.add(q.q)}}return true})()",
"matchesQuestion('사분의 이',{responseType:'fraction',answer:'2/4'})&&!matchesQuestion('4/2',{responseType:'fraction',answer:'2/4'})",
"matchesQuestion('영점 삼',{responseType:'decimal',answer:'0.3'})&&!matchesQuestion('3',{responseType:'decimal',answer:'0.3'})&&!matchesQuestion('03',{responseType:'decimal',answer:'0.3'})",
"!matchesQuestion('1.2',{answer:'12'})&&matchesQuestion('12,000',{answer:'12000'})",
"matchesQuestion('십오 센티미터',{answer:'15',answerUnit:'cm'})&&!matchesQuestion('15mm',{answer:'15',answerUnit:'cm'})",
`matchesQuestion("I'm nine.",{responseType:'english-phrase',answer:'I am nine.',aliases:["I'm nine"]})`,
"math10Units(3,1,1).includes('math-fraction')&&!math10Units(3,1,1).includes('math-mass')&&math10Units(3,2,1).includes('math-mass')",
"unitQuestions('math-fraction','2027-03-01',3,1).length===5&&unitQuestions('math-fraction','2027-03-01',2,1).length===0",
"questionArt({q:'분수',unit:'math-fraction',art:{kind:'fraction',total:5,filled:2}},'수학').includes('색칠한 2칸')",
"questionArt({q:'자료',unit:'math-data',art:{kind:'data',values:[2,3,4]}},'수학').includes('<table')",
"(()=>{const q=makeQuestion({date:'2027-03-01',subject:'수학',plan:{version:9,grade:3,levels:{수학:1}}},0);return q.unit===generateMath9({date:'2027-03-01',subject:'수학',plan:{version:9,grade:3,levels:{수학:1}}},0).unit})()"
])assert(vm.runInContext(expr,c17),expr);console.log('12 v27 assertions passed; 2160 math and 480 English cases (grade, level, term)');
// Independent arithmetic reconstructs expected result from the actual prompt/diagram, not stored explanation.
assert(vm.runInContext(`(()=>{let tested=0;for(let g=1;g<=6;g++)for(let level=0;level<3;level++)for(const day of ['2027-03-01','2027-09-01'])for(let i=0;i<60;i++){
const q=makeQuestion({date:day,subject:'수학',plan:{version:10,grade:g,levels:{수학:level}}},i),n=(q.q.replace(/(\\d),(?=\\d{3})/g,'$1').match(/\\d+/g)||[]).map(Number);let expected;
switch(q.unit){
case 'math-add':expected=n[0]+n[1];break;
case 'math-sub':case 'math-money':expected=n[0]-n[1];break;
case 'math-mul':expected=n[0]*n[1];break;
case 'math-div':expected=n[0]/n[1];break;
case 'math-time':if(q.art?.kind==='clock')expected=q.art.hour;else{const m=n[1]+n[2];expected=(2+Math.floor(m/60))+'시 '+m%60+'분'}break;
case 'math-length':expected=q.answerUnit==='mm'?n[0]*10+n[1]:n[0]+n[1];break;
case 'math-mass':expected=n[0]*1000+n[1];break;
case 'math-fraction':expected=q.art.filled+'/'+q.art.total;break;
case 'math-decimal':expected='0.'+q.art.filled;break;
case 'math-shape':if(q.art.kind==='angle')expected=q.art.right?'직각이에요':'직각이 아니에요';else if(q.art.kind==='circle-radius')expected=n[0]*2;else expected=['삼각형','사각형','원'][q.art.shape];break;
case 'math-data':expected=q.art.values[0]+q.art.values[1];break;
default:return false
}if(String(expected)!==q.answer)return false;tested++;
}return tested===2160})()`,c17));console.log('2160 independent math prompt/diagram answers verified.');

assert(vm.runInContext(`(()=>{let old=state;try{state=freshProfile();saveFailed=false;storageBlocked=false;date=today();subject='수학';state.records[date]={version:10,grade:3,targets:[0,1,0],answers:{},questions:{'수학:0':{q:'소수',answer:'0.3',ex:'0.3',unit:'math-decimal',responseType:'decimal'}}};show(0);submit('03');submit('0.3');submit('영점 삼');return state.records[date].answers['수학:0'].first===false&&state.records[date].answers['수학:0'].last===true&&state.records[date].answers['수학:0'].attempts===2}finally{state=old}})()`,ctx));console.log('Daily decimal correction is not suppressed by duplicate-answer guard.');
// v28 source-grounded reading bank: distinct daily topics, all variants, provenance tamper rejection.
for(const expr of [
"readingBank11.length===24&&new11.length===8&&readingBank11.reduce((n,r)=>n+r.variants.length,0)===56",
"(()=>{for(const r of readingBank11){for(const v of r.variants){const q={readingBank:11,contentId:r.id,q:r.passage+'\\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,topic:r.topic,sourceVerified:true,sourceReviewed:'2026-12-26',readingSkill:v.skill,...(v.opts?{opts:v.opts.slice().reverse()}:{responseType:'short',aliases:v.aliases})};if(!validQuestion(q)||!isVerifiedReadingSource(q)||!matchesQuestion(q.answer,q)||isVerifiedReadingSource({...q,answer:'임의 변경'})||isVerifiedReadingSource({...q,src:'https://example.com'})||isVerifiedReadingSource({...q,ex:'잘못된 근거'}))return false;if(v.opts&&(new Set(v.opts).size!==3||v.opts.filter(x=>matchesQuestion(x,q)).length!==1))return false;if(v.aliases&&!v.aliases.every(a=>matchesQuestion(a,q)))return false}}return true})()",
"(()=>{for(let g=1;g<=6;g++)for(let l=0;l<3;l++)for(let month=1;month<=12;month++){const day='2027-'+String(month).padStart(2,'0')+'-10',pool=readingPool11(readingGradeForLevel(g,l)),seen=new Set();for(let i=0;i<pool.length;i++){const q=makeQuestion({date:day,subject:'문해력',plan:{version:11,grade:g,levels:{문해력:l}}},i);if(!isVerifiedReadingSource(q)||seen.has(q.contentId)||!pool.some(x=>x.id===q.contentId))return false;seen.add(q.contentId)}if(seen.size!==pool.length)return false}return true})()",
"(()=>{const q=makeQuestion({date:'2027-03-01',subject:'문해력',plan:{version:10,grade:2,levels:{문해력:1}}},0);return q.readingBank==null&&isVerifiedReadingSource(q)&&!new11.some(r=>r.id===q.contentId)})()",
"readingPool11(2).length>factualPool(2).length&&readingPool11(2).every(r=>r.min<=2)",
"unitQuestions('reading-economy','2026-12-26',2,1).length===5",
"new11.every(r=>r.variants.length===3&&r.variants[1].skill==='이유·관계 생각하기'&&r.variants[2].ex.length>10)",
"questionArt({q:'제주',contentId:'jeju'},'문해력').includes('assets/jeju.webp')&&questionArt({q:'벌',contentId:'bees'},'문해력').includes('assets/bees.webp')"
])assert(vm.runInContext(expr,c17),expr);console.log('8 v28 assertions: 24 source topics, all 56 variants, 6 grades × 3 levels × 12 months with unique topic and verified provenance.');
for(const expr of [
"readingBank12.length===24&&readingBank12.every(r=>r.passages.length===3&&r.passages[0].length<r.passages[1].length&&r.passages[1].length<r.passages[2].length&&r.variants.length===3)",
"(()=>{let n=0;for(const r of readingBank12)for(let tier=0;tier<3;tier++)for(let i=0;i<3;i++){if(tier===0&&i!==0)continue;const v=r.variants[i],q={readingBank:12,readingTier:tier,contentId:r.id,q:r.passages[tier]+'\\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,topic:r.topic,sourceVerified:true,sourceReviewed:'2026-12-26',readingSkill:v.skill,...(v.opts?{opts:v.opts.slice().reverse()}:{responseType:'short',aliases:v.aliases})};if(!validQuestion(q)||!isVerifiedReadingSource(q)||!matchesQuestion(q.answer,q)||isVerifiedReadingSource({...q,readingTier:(tier+1)%3})||isVerifiedReadingSource({...q,q:'changed'}))return false;if(v.opts&&v.opts.filter(a=>matchesQuestion(a,q)).length!==1)return false;n++}return n===168})()",
"(()=>{const sample=freshProfile(),seen=new Set();for(let d=1;d<=3;d++){const day='2027-03-0'+d,s=readingSchedule12(sample,2,1,day);sample.records[day]={questions:{},answers:{}};for(let i=0;i<4;i++){const q=makeReading12(2,day,i,1,s.order,s.focus);if(seen.has(q.contentId))return false;seen.add(q.contentId);sample.records[day].questions['문해력:'+i]=q}}return seen.size===12})()",
"(()=>{const s=freshProfile(),day='2027-03-01',order=readingSchedule12(s,2,1,day).order;const q=makeReading12(2,day,2,1,order);s.records[day]={questions:{'문해력:0':q,'문해력:1':q,'문해력:2':q},answers:{'문해력:0':{first:false},'문해력:1':{first:false},'문해력:2':{first:false}}};const next=readingSchedule12(s,2,1,'2027-03-02');return next.focus==='이유·관계 생각하기'&&makeReading12(2,'2027-03-02',0,1,next.order,next.focus).readingSkill===next.focus&&!readingSchedule12(freshProfile(),2,1,'2027-03-02').focus})()",
"(()=>{const day='2027-03-01',a=readingSchedule12(freshProfile(),2,0,day),b=readingSchedule12(freshProfile(),2,2,day);const q=makeReading12(2,day,0,0,a.order),r=makeReading12(2,day,0,2,b.order);return q.contentId===r.contentId&&q.readingTier===0&&r.readingTier===2&&q.q.split('\\n')[0].length<r.q.split('\\n')[0].length&&q.opts&&r.readingSkill==='이유·관계 생각하기'})()",
"(()=>{const q=makeQuestion({date:'2027-03-01',subject:'문해력',plan:{version:11,grade:2,levels:{문해력:1}}},1);return q.readingBank===11&&isVerifiedReadingSource(q)})()",
"(()=>{for(let g=1;g<=6;g++)for(let level=0;level<3;level++){const day='2027-03-01',s=readingSchedule12(freshProfile(),g,level,day),seen=new Set();for(let i=0;i<s.order.length;i++){const q=makeReading12(g,day,i,level,s.order,s.focus);if(!isVerifiedReadingSource(q)||seen.has(q.contentId)||q.readingTier!==level)return false;seen.add(q.contentId)}}return true})()"
])assert(vm.runInContext(expr,c17),expr);console.log('7 v29 assertions: 72 tiered passages, 168 valid level/question combinations, history-based new-topic priority, weak-skill focus, old v11 preserved.');
for(const expr of [
"(()=>{for(let g=1;g<=6;g++){const q=diagnosticBank(g,2).slice(0,5);if(q.map(x=>x.readingTier).join()!=='0,0,1,1,2'||q.map(x=>x.readingSkill).join('|')!=='글 속 단서 찾기|글 속 단서 찾기|핵심 내용 짧게 답하기|이유·관계 생각하기|이유·관계 생각하기'||!q.every(x=>validQuestion(x)&&isVerifiedReadingSource(x)&&matchesQuestion(x.answer,x)))return false}return true})()",
"(()=>{const d=scoreDiagnostic(2,[true,true,true,false,false,...Array(10).fill(true)],'2026-12-26',2);return validDiagnostic(d)&&d.version===2&&d.readingSkills['이유·관계 생각하기'].correct===0&&d.scores.문해력.level===1})()",
"(()=>{const d=scoreDiagnostic(2,Array(15).fill(true),'2026-12-26',1);return validDiagnostic(d)&&d.version===1&&!d.readingSkills&&diagnosticBank(2,1).slice(0,5).every(q=>q.readingBank==null)})()",
"(()=>{const d=scoreDiagnostic(2,[true,true,true,false,false,...Array(10).fill(true)],'2026-12-26',2);const s={...freshProfile(),diagnostic:d};const p=readingSchedule12(s,2,1,'2026-12-26');return p.focus==='이유·관계 생각하기'&&makeReading12(2,'2026-12-26',0,1,p.order,p.focus).readingSkill===p.focus})()",
"(()=>{const d=scoreDiagnostic(2,Array(15).fill(true),'2026-12-26',2);d.readingSkills['이유·관계 생각하기'].correct=0;return !validDiagnostic(d)})()"
])assert(vm.runInContext(expr,c17),expr);console.log('5 v30 assertions: balanced reading diagnostic, v1 compatibility and v2 diagnostic weakness feeds personalized plan.');
for(const expr of [
"readingBank13.length===34&&readingPool13(2).length===24&&new13.length===10&&new13.every(r=>r.passages[0].length<r.passages[1].length&&r.passages[1].length<r.passages[2].length)",
"(()=>{let n=0;for(const r of readingBank13)for(let tier=0;tier<3;tier++)for(let i=0;i<3;i++){if(tier===0&&i!==0)continue;const v=r.variants[i],q={readingBank:13,readingTier:tier,contentId:r.id,q:r.passages[tier]+'\\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,topic:r.topic,sourceVerified:true,sourceReviewed:'2026-12-26',readingSkill:v.skill,...(v.opts?{opts:v.opts.slice().reverse()}:{responseType:'short',aliases:v.aliases})};if(!validQuestion(q)||!isVerifiedReadingSource(q)||!matchesQuestion(q.answer,q)||isVerifiedReadingSource({...q,src:'tampered'})||isVerifiedReadingSource({...q,ex:'changed'}))return false;if(v.opts&&v.opts.filter(a=>matchesQuestion(a,q)).length!==1)return false;n++}return n===238})()",
"(()=>{const sample=freshProfile(),seen=new Set();for(let d=1;d<=4;d++){const day='2027-03-0'+d,s=readingSchedule13(sample,2,1,day);sample.records[day]={questions:{},answers:{}};for(let i=0;i<6;i++){const q=makeReading13(2,day,i,1,s.order,s.focus);if(seen.has(q.contentId)||!isVerifiedReadingSource(q))return false;seen.add(q.contentId);sample.records[day].questions['문해력:'+i]=q}}return seen.size===24})()",
"(()=>{let day='2027-03-01',g=2,l=1,order=readingSchedule12(freshProfile(),g,l,day).order;const q=makeQuestion({date:day,subject:'문해력',plan:{version:12,grade:g,levels:{문해력:l},readingOrder:order}},0);return q.readingBank===12&&q.contentId===order[0]&&isVerifiedReadingSource(q)})()",
"['rainbow','coral','jikji','woodblocks','jupiter','voyager-2026'].every(id=>questionArt({q:'photo',contentId:id},'문해력').includes('.webp'))"
])assert(vm.runInContext(expr,c17),expr);console.log('5 v31 assertions: 34 topics/102 passages, 238 source-verified combinations, grade-2 24 unique topics across four six-question days, old bank frozen.');
// v0.32 curriculum variants are recomputed independently from prompts or diagrams.
assert(vm.runInContext(`(()=>{const styles=new Set();let total=0;for(let g of [3,4,5,6])for(let level of [1,2])for(const day of ['2027-03-01','2027-09-01'])for(let i=0;i<180;i++){
const q=makeQuestion({date:day,subject:'수학',plan:{version:14,grade:g,levels:{수학:level}}},i);if(!validQuestion(q)||!matchesQuestion(q.answer,q)||q.opts&&q.opts.filter(a=>matchesQuestion(a,q)).length!==1)return false;if(!q.mathStyle)continue;styles.add(q.mathStyle);total++;let n=(q.q.replace(/(\\d),(?=\\d{3})/g,'$1').match(/\\d+/g)||[]).map(Number),expected;
switch(q.mathStyle){
case 'estimate':expected=Math.round(n[0]/100)*100+Math.round(n[1]/100)*100;if(n[0]%100===50||n[1]%100===50)return false;break;
case 'remainder':expected=n[0]%n[1];break;
case 'right-triangle':expected=q.art.right?'있어요':'없어요';break;
case 'diameter':expected=n[0]/2;break;
case 'fraction-comparison':expected=Math.max(q.art.first,q.art.second)+'/'+q.art.total;break;
case 'decimal-comparison':expected='0.'+Math.max(q.art.first,q.art.second);break;
case 'seconds':expected=n[0]*60+n[1];break;
case 'kilometres':expected=n[0]*1000+n[1];break;
case 'capacity-subtract':expected=n[0]*1000+n[1]-n[2];break;
case 'bar-reading':expected=['사과','바나나','당근'][q.art.values.indexOf(Math.max(...q.art.values))];break;
default:return false
}if(String(expected)!==q.answer)return false}return styles.size===10&&total>1000})()`,c17));console.log('v32: 2,880 grade 3–6 foundational math cases, 10 new variant styles and independent answer derivations verified.');
for(const expr of [
"(()=>{const old=state;try{state=freshProfile();state.config.entryYear=2025;const day='2026-12-26',q=reflectionQuestion(day);return q&&isVerifiedReadingSource(q)&&validReflections({[day]:{day,sourceQ:q,attempts:[]}})}finally{state=old}})()",
"(()=>{const old=state;try{state=freshProfile();state.config.entryYear=2025;const day='2026-12-26',q=reflectionQuestion(day),r={day,sourceQ:q,attempts:[{text:'내 설명',submitted:day,review:null}]};state.reflections={[day]:r};return reflectionPendingCount(state)===1&&validProfile(state,'primary')&&!validReflections({[day]:{...r,attempts:[{text:'',submitted:day,review:null}]}})}finally{state=old}})()",
"(()=>{const old=state;try{state=freshProfile();state.config.entryYear=2025;const day='2026-12-26',q=reflectionQuestion(day),r={day,sourceQ:q,attempts:[{text:'첫 설명',submitted:day,review:{choice:'revise',feedback:'근거 더 찾기',day}},{text:'다시 쓴 설명',submitted:day,review:{choice:'encourage',feedback:'좋아요',day}}]};return validReflections({[day]:r})&&reflectionLabel(r)==='부모 확인 완료'&&!validReflections({[day]:{...r,attempts:[{...r.attempts[0],review:null},r.attempts[1]]}})}finally{state=old}})()",
"matchesQuestion('약 500명',{answer:'500',mathStyle:'estimate',answerUnit:'명'})",
"matchesQuestion('60초',{answer:'60',answerUnit:'초'})&&matchesQuestion('2300미터',{answer:'2300',answerUnit:'m'})",
"(()=>{const q=makeQuestion({date:'2027-03-01',subject:'수학',plan:{version:13,grade:3,levels:{수학:1}}},0);return q.mathStyle==null})()"
])assert(vm.runInContext(expr,c17),expr);console.log('6 v32 assertions: reflection source, validation/revision, no score and measurement grading, old math v13 preserved.');
assert(vm.runInContext(`(()=>{
const original=localStorage,old=state,oldBlocked=storageBlocked,m=new Map();let fail=false,failed=false;
try{
 localStorage={get length(){return m.size},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>{if(fail&&!failed&&k===profileKey('secondary')&&String(v).includes('"stars":999')){failed=true;throw Error('simulated quota/interruption')}m.set(k,String(v))},removeItem:k=>m.delete(k)};
 const p=freshProfile(),s={...freshProfile(),stars:7};m.set(profileKey('primary'),JSON.stringify(p));m.set(profileKey('secondary'),JSON.stringify(s));
 const k1=draftStorageKey('primary','reflection:2026-12-26:0'),k2=draftStorageKey('secondary','market');
 m.set(k1,JSON.stringify({answer:'원본 아이 입력'}));m.set(k2,JSON.stringify({change:'원래 둘째 입력'}));m.set('learning-parent-lock-v1','PIN PLACEHOLDER');
 const q=unitQuestions('math-add','2026-12-26',2,1),pk=practiceStorageKey('primary','math-add');
 m.set(pk,JSON.stringify({id:'math-add',sessionId:'synthetic-session',qs:q,i:1,correct:1,answered:false}));
 const family=familyBackup('primary',p);if(family.version!==2||family.auxiliary.length!==3||!validFamily(family)||JSON.stringify(family).includes('PIN PLACEHOLDER')||validFamily({...family,auxiliary:[...family.auxiliary,['learning-parent-lock-v1','{}']]}))return false;
 const before=JSON.stringify([...m.entries()].filter(([k])=>journalKey(k)).sort());
 const target=JSON.parse(JSON.stringify(family));target.profiles.primary.stars=101;target.profiles.secondary.stars=999;target.auxiliary=[[k1,JSON.stringify({answer:'새 입력'})]];
 fail=true;try{replaceFamily(target);return false}catch{}
 fail=false;if(!failed||JSON.stringify([...m.entries()].filter(([k])=>journalKey(k)).sort())!==before||m.has(pendingFamilyKey)||m.get('learning-parent-lock-v1')!=='PIN PLACEHOLDER')return false;
 replaceFamily(target);if(loadProfile('secondary').stars!==999||m.has(k2)||m.has(pk)||!canRecoverFamily())return false;
 recoverPreviousFamily();if(JSON.stringify([...m.entries()].filter(([k])=>journalKey(k)).sort())!==before)return false;
 const legacy={format:family.format,version:1,profiles:family.profiles};replaceFamily(legacy);if(m.has(k1)||m.has(pk)||!canRecoverFamily())return false;
 recoverPreviousFamily();if(!m.has(k1)||!m.has(k2)||!m.has(pk)||m.get('learning-parent-lock-v1')!=='PIN PLACEHOLDER')return false;
 // Simulate a process ending after a partial write with new tiny pointer.
 const journal=snapshotJournal(auxiliaryKeys());m.set(familyRecoveryKey,JSON.stringify(journal));m.set(pendingFamilyKey,JSON.stringify({version:3,recovery:familyRecoveryKey}));m.set(k1,JSON.stringify({answer:'중단 후 오염'}));m.delete(pk);
 recoverPendingFamily();return m.get(k1)===JSON.stringify({answer:'원본 아이 입력'})&&m.has(pk)&&!m.has(pendingFamilyKey)
}finally{localStorage=original;state=old;storageBlocked=oldBlocked;loadedRaw.clear()}
})()`,c17));console.log('v33 synthetic family transaction: both profiles, draft + practice, simulated quota failure rollback, v1 import undo, crash recovery pointer and PIN exclusion verified.');
for(const expr of [
"preschoolBank2.length===72&&new Set(preschoolBank2.map(q=>q.id)).size===72&&preschoolBank2.every(q=>q.opts.length>=2&&q.answer>=0&&q.answer<q.opts.length)",
"(()=>{const seen=new Set();for(let d=1;d<=18;d++){const ids=preschoolIds('2027-03-'+String(d).padStart(2,'0'),'secondary','daily');if(ids.length!==5||new Set(ids).size!==5)return false;ids.forEach(id=>seen.add(id))}return seen.size===72})()",
"(()=>{for(let d=1;d<=9;d++)for(const mode of preschoolModes){const day='2027-03-0'+d,ids=preschoolIds(day,'secondary',mode);if(ids.length!==(mode==='daily'?5:3)||new Set(ids).size!==ids.length||!validPreschoolSession({version:2,day,mode,ids,index:0,answered:false,interacted:false},day,mode))return false}return true})()",
"(()=>{const old=preschoolSession;try{for(let d=1;d<=18;d++){const day='2027-03-'+String(d).padStart(2,'0'),ids=preschoolIds(day,'secondary','daily');for(let i=0;i<ids.length;i++){preschoolSession={day,mode:'daily',ids,index:i};const q=preschoolCurrent(),base=preschoolBank2.find(x=>x.id===ids[i]);if(q.opts[q.answer]!==base.opts[base.answer]||new Set(q.opts).size!==q.opts.length)return false}}return true}finally{preschoolSession=old}})()"
])assert(vm.runInContext(expr,c17),expr);console.log('4 preschool checks: 72 activities, all topics encountered within eighteen-day rotation, choice rotation correctness, stable resumable session.');
// v35 independent upper-grade computations, per-grade/semester unit set, answer representations.
assert(vm.runInContext(`(()=>{let checked=0;const styles=new Set(),simp=(n,d)=>{let f=1;for(let i=1;i<=Math.min(n,d);i++)if(n%i===0&&d%i===0)f=i;return d/f===1?String(n/f):n/f+'/'+d/f};
for(let g=4;g<=6;g++)for(let level=0;level<3;level++)for(const day of ['2027-03-01','2027-09-01'])for(let i=0;i<180;i++){
const q=makeQuestion({date:day,subject:'수학',plan:{version:15,grade:g,levels:{수학:level}}},i);
if(!validQuestion(q)||!matchesQuestion(q.answer,q)||!math15Units(g,day.slice(5,7)==='03'?1:2,level).includes(q.unit)||q.opts&&(new Set(q.opts).size!==q.opts.length||q.opts.filter(a=>matchesQuestion(a,q)).length!==1))return false;
const nums=(q.q.replace(/(\\d),(?=\\d{3})/g,'$1').match(/\\d+(?:\\.\\d+)?/g)||[]).map(Number);let expected;
switch(q.upperStyle){
case 'place-value':expected=nums[0]*10000+nums[1];break;
case 'supplementary':expected=180-nums[0];break;
case 'long-multiply':expected=nums[0]*nums[1];break;
case 'long-divide':expected=Math.floor(nums[0]/nums[1]);break;
case 'grid-shift':expected=(q.art.left?'왼쪽':'오른쪽')+' '+q.art.dist+'칸';break;
case 'chart-difference':expected=q.art.values[2]-q.art.values[1];break;
case 'pie-largest':expected=['월','화','수','목'][q.art.values.indexOf(Math.max(...q.art.values))];break;
case 'arithmetic-pattern':expected=nums[3]+nums[1]-nums[0];break;
case 'same-denominator':expected=(nums[0]+nums[2])+'/'+nums[1];break;
case 'fraction-add':expected=simp(nums[0]*nums[3]+nums[2]*nums[1],nums[1]*nums[3]);break;
case 'fraction-multiply':expected=simp(nums[0]*nums[2],nums[1]*nums[3]);break;
case 'fraction-divide':expected=simp(nums[0]*(nums[3]||1),nums[1]*nums[2]);break;
case 'decimal-add':expected=nums[0]+nums[1];break;
case 'decimal-multiply':expected=nums[0]*nums[1];break;
case 'decimal-divide':expected=nums[0]/nums[1];break;
case 'triangle-classify':expected=q.art.a===q.art.b&&q.art.b===q.art.c?'정삼각형':'이등변삼각형';break;
case 'one-vertex-diagonal':expected=nums[0]-3;break;
case 'mixed-operations':expected=nums[0]+nums[1]*nums[2];break;
case 'gcd':{expected=1;for(let d=1;d<=Math.min(nums[0],nums[1]);d++)if(nums[0]%d===0&&nums[1]%d===0)expected=d;break}
case 'reduce-fraction':expected=simp(nums[0],nums[1]);break;
case 'area':expected=nums[0]*nums[1];break;
case 'triangle-area':expected=nums[0]*nums[1]/2;break;
case 'perimeter':expected=2*(nums[0]+nums[1]);break;
case 'round-hundred':expected=Math.floor((nums[0]+50)/100)*100;break;
case 'solid-faces':expected={'직육면체':6,'정육면체':6,'삼각기둥':5,'삼각뿔':4}[q.art.shape];break;
case 'solid-edges':expected=12;break;
case 'solid-classify':expected=q.art.shape;break;
case 'average':expected=nums.reduce((a,b)=>a+b,0)/4;break;
case 'probability-compare':expected=nums[0]>nums[1]?'빨강':'파랑';break;
case 'percentage':expected=nums[1]*100/nums[0];break;
case 'volume':expected=nums[0]*nums[1]*nums[2];break;
case 'surface-area':expected=2*(nums[0]*nums[1]+nums[0]*nums[2]+nums[1]*nums[2]);break;
case 'proportional-share':expected=nums[0]*nums[1]/(nums[1]+nums[2]);break;
case 'circle-area':expected=nums[1]*nums[0]*nums[0];break;
case 'circumference':expected=nums[1]*nums[0]*2;break;
default:return false
}if(typeof expected==='number'){if(!Number.isFinite(Number(q.answer))||Math.abs(expected-Number(q.answer))>1e-8)return false}else if(expected!==q.answer)return false;
styles.add(q.upperStyle);checked++
}return checked===3240&&styles.size===35})()`,c17));console.log('v35: 3,240 generated upper-grade math examples, 35 representative subtypes, independent computations and options verified.');
for(const expr of [
"matchesQuestion('2.50',{responseType:'decimal-value',answer:'2.5'})&&matchesQuestion('이점오',{responseType:'decimal-value',answer:'2.5'})&&!matchesQuestion('25',{responseType:'decimal-value',answer:'2.5'})",
"matchesQuestion('십이분의오',{responseType:'fraction',answer:'5/12'})&&!matchesQuestion('십이분의육',{responseType:'fraction',answer:'5/12'})",
"matchesQuestion('오십 퍼센트',{answer:'50',answerUnit:'%'})&&matchesQuestion('24 세제곱센티미터',{answer:'24',answerUnit:'cm³'})&&!matchesQuestion('24cm²',{answer:'24',answerUnit:'cm³'})",
"!matchesQuestion('1,2',{answer:'12'})&&matchesQuestion('12,000원',{answer:'12000',answerUnit:'원'})",
"math15Units(4,1,1).includes('math-angle')&&math15Units(5,1,1).includes('math-factors')&&math15Units(6,2,1).includes('math-circle')&&!math15Units(2,2,1).includes('math-circle')",
"unitQuestions('math-ratio','2027-03-01',6,1).length===5&&unitQuestions('math-ratio','2027-03-01',3,1).length===0",
"(()=>{const q=makeQuestion({date:'2027-03-01',subject:'수학',plan:{version:14,grade:6,levels:{수학:1}}},0);return q.upperStyle==null})()"
])assert(vm.runInContext(expr,c17),expr);console.log('7 v35 checks: Korean fraction and decimal input, units and strict numeric separators, grade/semester unit rules and earlier v14 preserved.');
const english16Result=vm.runInContext(`(()=>{
 let total=0,ids=new Set(),types=new Set();
 for(let g=1;g<=6;g++)for(let level=0;level<=2;level++)for(const focus of [null,...english16Skills])for(let d=1;d<=4;d++){
  const date='2027-03-0'+d,plan={version:16,grade:g,levels:{영어:level},englishFocus:focus},pool=english16Pool(g),seen=new Set(),counts={};
  for(let i=0;i<16;i++){const q=makeQuestion({date,subject:'영어',plan},i),row=pool.find(r=>r.id===q.englishId);
   if(!row||seen.has(q.englishId)||!validQuestion(q)||q.audio!==row.phrase||q.unit!==row.unit||q.ex!==row.phrase+' = '+row.meaning||!matchesQuestion(q.answer,q))return false;
   if(q.answer!==(q.englishSkill==='표현 연습'?row.phrase:row.meaning))return false;
   if(q.opts&&(q.opts.length!==3||new Set(q.opts).size!==3||q.opts.filter(x=>matchesQuestion(x,q)).length!==1))return false;
   if(q.englishSkill==='듣기 이해'&&q.q.includes(row.phrase))return false;
   if(q.englishSkill==='표현 연습'&&(!answerAudioReveals(q)||q.aliases.some(x=>!matchesQuestion(x,q))))return false;
   counts[q.englishSkill]=(counts[q.englishSkill]||0)+1;types.add(q.englishSkill);seen.add(q.englishId);ids.add(q.englishId);total++;
  }
  if(Object.keys(counts).length!==3||focus&&counts[focus]!==8)return false;
 }
 return {total,ids:ids.size,skills:types.size}
})()`,c17);assert(english16Result&&english16Result.ids===144&&english16Result.total===4608&&english16Result.skills===3);console.log('v36 English: 144 original expressions, 4,608 generated grade/level/focus cases, unique sessions, exact meaning, distractor, alias and gating checks.');
for(const expr of [
"(()=>{for(let g=1;g<=6;g++){const qs=diagnosticBank(g,3);if(qs.length!==15||qs.slice(10).some(q=>!q.englishId.startsWith('en16-'+g+'-')||!matchesQuestion(q.answer,q)))return false;const d=scoreDiagnostic(g,[...Array(10).fill(true),false,false,true,true,true],'2027-03-01',3);if(!validDiagnostic(d)||d.englishSkills['듣기 이해'].correct!==0||english16Focus({diagnostic:d},g,'2027-03-01')!=='듣기 이해')return false}return true})()",
"(()=>{const d=scoreDiagnostic(3,Array(15).fill(true),'2027-03-01',3);d.englishSkills['듣기 이해'].correct=0;return !validDiagnostic(d)})()",
"(()=>{const day='2027-03-02',d=scoreDiagnostic(3,[...Array(10).fill(true),false,false,true,true,true],'2027-03-01',3),records={[day]:{grade:3,answers:{'영어:0':{first:true},'영어:1':{first:true},'영어:2':{first:true},'영어:3':{first:false},'영어:4':{first:false},'영어:5':{first:false}},questions:Object.fromEntries(Array.from({length:6},(_,i)=>['영어:'+i,{englishSkill:i<3?'듣기 이해':'읽기 이해'}]))}};return english16Focus({diagnostic:d,records},3,'2027-03-03')==='읽기 이해'})()",
"(()=>{for(let g=1;g<=6;g++){const d=scoreDiagnostic(g,Array(15).fill(true),'2027-03-01',2);if(!validDiagnostic(d)||d.englishSkills||diagnosticBank(g,2).slice(10).some(q=>q.englishBank))return false}return true})()",
"(()=>{const q=makeQuestion({date:'2027-03-01',subject:'영어',plan:{version:15,grade:4,levels:{영어:2}}},1);return q.englishBank==null&&q.unit==='english-dialogue'})()",
"(()=>{const q={englishBank:16,responseType:'english-phrase',answer:'I like cats.',aliases:[]};return matchesQuestion('i LIKE cats!',q)&&!matchesQuestion('I likecats',q)&&!matchesQuestion('Ilikecats',q)})()",
"(()=>{const u=unitQuestions('english-dialogue','2027-03-01',3,2);return u.length===5&&new Set(u.map(q=>q.englishId)).size===5&&u.every(q=>q.unit==='english-dialogue')})()"
])assert(vm.runInContext(expr,c17),expr);console.log('7 v36 diagnostic/focus/legacy/practice assertions passed.');
assert(vm.runInContext(`(()=>{for(let g=1;g<=6;g++){const day='2027-09-01',plan={version:16,grade:g,levels:{영어:1}},qs=Array.from({length:24},(_,i)=>generateEnglish16({date:day,subject:'영어',plan},i));if(new Set(qs.map(q=>q.englishId)).size!==24||new Set(english16Pool(g).map(r=>r.phrase)).size!==24||new Set(english16Pool(g).map(r=>r.meaning)).size!==24)return false}return true})()`,c17));console.log('v36 full 24-item grade pools: no duplicate IDs, English phrases or Korean meanings.');

// v0.37 exact simulation of all fixed missions, every valid path and one-time reward.
const mini37=vm.runInContext(`(()=>{
 let solved=0,moves=0,blocked=0,checks=0;const profile=freshProfile(),old=JSON.stringify({records:profile.records,history:profile.history});
 for(const c of miniMazeMaps){
  const {start,goal,size}=miniMazePositions(c),width=c.rows[0].length;
  if(c.rows.some(r=>r.length!==width)||c.rows.join('').split('S').length!==2||c.rows.join('').split('G').length!==2)return false;
  const q=[[start,[]]],seen=new Set([start]);let path;
  for(const [pos,steps] of q){if(pos===goal){path=steps;break}for(const d of ['up','down','left','right']){const n=miniMazeNeighbor(c,pos,d);if(n===null){blocked++;continue}if(!seen.has(n)){seen.add(n);q.push([n,[...steps,d]])}}}
  if(!path||path.length<6)return false;
  let s=miniInitial('maze',c);
  for(const d of path){const r=miniTransition('maze',s,d);if(r.next===s||!validMiniSession('maze',r.next))return false;s=r.next;moves++}
  if(!miniFinished('maze',s)||miniTransition('maze',s,'undo').next!==s||!awardMission(profile,'maze',s.mission)||awardMission(profile,'maze',s.mission))return false;solved++;
  let first=miniTransition('maze',miniInitial('maze',c),path[0]).next;
  if(miniTransition('maze',first,'undo').next.path.length!==1)return false;checks++;
 }
 for(const c of miniPairCases){
  const rows=miniPairRows(c),order=miniPairOrder(c);if(rows.length!==4||new Set(rows.map(r=>r.phrase)).size!==4||new Set(rows.map(r=>r.meaning)).size!==4||order.some((x,i)=>x===i)||new Set(order).size!==4)return false;
  let s=miniInitial('pairs',c);
  if(miniTransition('pairs',s,'k0').next!==s)return false;
  for(let i=0;i<4;i++){s=miniTransition('pairs',s,'e'+i).next;if(!validMiniSession('pairs',s)||s.selected!==i)return false;if(i<3&&miniTransition('pairs',s,'k'+(i+1)).next!==s)return false;s=miniTransition('pairs',s,'k'+i).next;if(!validMiniSession('pairs',s)||s.matched.length!==i+1)return false;checks++}
  if(!miniFinished('pairs',s)||!awardMission(profile,'pairs',c.id)||awardMission(profile,'pairs',c.id))return false;solved++;
 }
 for(const c of miniDetectiveCases){
  const {r,v,lines,opts}=miniDetective(c);
  if(!r.source||!c.clues.every(i=>i>=0&&i<lines.length)||c.clues.length>=lines.length||opts.filter(a=>matchesQuestion(a,v)).length!==1)return false;
  let s=miniInitial('detective',c);if(miniTransition('detective',s,'a0').next!==s)return false;
  const wrong=lines.findIndex((_,i)=>!c.clues.includes(i));if(miniTransition('detective',s,'c'+wrong).next!==s)return false;
  s=miniTransition('detective',s,'c'+c.clues[0]).next;
  if(s.stage!==1||!validMiniSession('detective',s)||miniTransition('detective',s,'a'+opts.findIndex(a=>!matchesQuestion(a,v))).next!==s)return false;
  s=miniTransition('detective',s,'a'+opts.findIndex(a=>matchesQuestion(a,v))).next;
  if(!miniFinished('detective',s)||!awardMission(profile,'detective',c.id)||awardMission(profile,'detective',c.id))return false;solved++;checks++
 }
 return {solved,moves,blocked,checks,stars:profile.stars,noAcademic:old===JSON.stringify({records:profile.records,history:profile.history})}
})()`,c17);
assert(mini37&&mini37.solved===36&&mini37.stars===36&&mini37.noAcademic);console.log('v37 fixed mission simulation:',JSON.stringify(mini37));
for(const expr of [
"(()=>{for(let g=1;g<=6;g++)for(const id of ['maze','pairs','detective'])if(miniCasesForGrade(id,g).length!==3)return false;return true})()",
"!validMiniSessions({maze:{'m1-1':{mission:'m1-1',path:[0,15]}}})",
"!validMiniSessions({pairs:{'p2-1':{mission:'p2-1',matched:[1,1],selected:null}}})",
"!validMiniSessions({detective:{'d1-1':{mission:'d1-1',stage:2,clue:1}}})",
"(()=>{let p=freshProfile();p.miniGameSessions={maze:{'m1-1':miniInitial('maze',miniMazeMaps[0])},pairs:{'p2-1':miniInitial('pairs',miniPairCases[3])}};const f=familyBackup('primary',p);return validProfile(p,'primary')&&validFamily(f)&&JSON.stringify(f.profiles.primary.miniGameSessions)===JSON.stringify(p.miniGameSessions)})()",
"(()=>{const old=state;try{state=freshProfile();saveFailed=false;storageBlocked=false;loadProfile(activeProfile);let p=miniInitial('pairs',miniPairCases[3]),q=miniInitial('pairs',miniPairCases[4]);if(!miniPersist('pairs',p).ok||!miniPersist('pairs',q).ok)return false;return Object.keys(state.miniGameSessions.pairs).length===2&&state.stars===0}finally{state=old}})()"
])assert(vm.runInContext(expr,c17),expr);console.log('6 v37 grade, invalid state, family backup and independent mission checks.');
const beforeMiniQuota=vm.runInContext(`(()=>{const s=miniInitial('pairs',miniPairCases[5]);s.matched=[0,1,2];s.selected=3;saveFailed=false;storageBlocked=false;loadProfile(activeProfile);state=freshProfile();if(!miniPersist('pairs',s).ok)throw Error('setup');return JSON.stringify(state)})()`,c17);
quota17=true;
assert(vm.runInContext("(()=>{const s=state.miniGameSessions.pairs['p2-3'],r=miniPersist('pairs',miniTransition('pairs',s,'k3').next);return !r.ok&&r.retry===true&&!saveFailed&&state.stars===0&&state.miniGameSessions.pairs['p2-3'].matched.length===3})()",c17));
assert.equal(vm.runInContext('JSON.stringify(state)',c17),beforeMiniQuota);quota17=false;
console.log('v37 storage denial: final mission and earned star rolled back together.');

// v38 exhaustive original vector combinations, map states and money-like star budget.
const graphics38=vm.runInContext(`(()=>{
 const images=new Set();for(let i=0;i<6;i++)for(let a=0;a<4;a++){let svg=explorerPortrait(i,a,false);if(!svg.includes('data-explorer="'+i+'"')||!svg.includes('data-accessory="'+a+'"')||!svg.includes('role="img"')||svg.includes('undefined'))return false;images.add(svg)}
 let maps=0,plots=0;for(let mask=0;mask<16;mask++){const owned=[0,1,2,3].filter(i=>mask&(1<<i)),s={stars:40,buildings:owned},before=JSON.stringify(s),summary=villageSummary(s),art=villageMap(s);if(art.includes('undefined')||summary.spent!==owned.reduce((n,i)=>n+[3,5,8,12][i],0)||summary.available!==40-summary.spent||JSON.stringify(s)!==before)return false;
 for(let i=0;i<4;i++){if(!art.includes('data-building="'+i+'" data-built="'+owned.includes(i)+'"'))return false;plots++}maps++}
 return {images:images.size,maps,plots}
})()`,c17);assert(graphics38&&graphics38.images===24&&graphics38.maps===16&&graphics38.plots===64);console.log('v38 graphics:',JSON.stringify(graphics38));
for(const expr of [
"validProfile({...freshProfile(),profileCharacter:5,profileAccessory:3},'primary')&&!validProfile({...freshProfile(),profileAccessory:4},'primary')",
"(()=>{let s={...freshProfile(),profileCharacter:2,avatar:1,buildings:[0],stars:15};let r=villageSummary(s);return r.spent===3&&r.available===12&&r.owned.join()==='0'})()",
"(()=>{let p={...freshProfile(),profileCharacter:5,profileAccessory:2,avatar:3,stars:20,buildings:[0,1]};let f=familyBackup('primary',p);return validFamily(f)&&f.profiles.primary.profileAccessory===2&&f.profiles.primary.avatar===3&&f.profiles.primary.buildings.join()==='0,1'})()",
"(()=>{const old=state;try{state={...freshProfile(),stars:6,buildings:[0]};saveFailed=false;storageBlocked=false;parentMode=false;activeProfile='primary';loadProfile(activeProfile);build(1);if(state.buildings.join()!=='0'||state.stars!==6)return false;build(0);return state.buildings.join()==='0'&&villageSummary(state).available===3}finally{state=old}})()"
])assert(vm.runInContext(expr,c17),expr);console.log('4 v38 saved identity, legacy state, backup and construction budget assertions passed.');
// Reject write while opening a new building, preserving the in-memory previous ownership.
const prior38=vm.runInContext(`(()=>{saveFailed=false;storageBlocked=false;parentMode=false;activeProfile='primary';loadProfile(activeProfile);state={...freshProfile(),stars:15,buildings:[0],avatar:1,profileCharacter:2};save();return JSON.stringify(state)})()`,c17);
quota17=true;assert(vm.runInContext("(()=>{build(1);return !saveFailed&&state.buildings.join()==='0'&&state.stars===15})()",c17));assert.equal(vm.runInContext('JSON.stringify(state)',c17),prior38);quota17=false;
assert(vm.runInContext("(()=>{build(1);return state.buildings.join()==='0,1'&&state.stars===15})()",c17));vm.runInContext('state=JSON.parse('+JSON.stringify(prior38)+');save()',c17);console.log('v38 construction storage denial: ownership/stars remain unchanged, retry succeeds once.');

// v39 derive each result from the printed question, verify model inputs and
// keep the grade/term unit schedule unchanged. No answers appear in model labels.
const story39=vm.runInContext(`(()=>{
 let modeled=0,total=0,types=new Set(),unchanged=0,grades={};
 for(let g=1;g<=6;g++)for(const month of ['03','09'])for(let level=0;level<=2;level++){
  const date='2027-'+month+'-15',plan={version:17,grade:g,levels:{수학:level}},ctx={date,subject:'수학',plan};
  for(let i=0;i<160;i++){
   const base=generateMath15(ctx,i),q=makeQuestion(ctx,i);
   if(!validQuestion(q)||q.unit!==base.unit||!matchesQuestion(q.answer,q))return false;total++;
   if(!q.story17){if(q.q!==base.q||q.answer!==base.answer||JSON.stringify(q.art)!==JSON.stringify(base.art))return false;unchanged++;continue}
   if(g>3||base.mathStyle)return false;
   const m=q.story17,n=(q.q.match(/\\d+/g)||[]).map(Number),[a,b,c]=n;let answer,meta;
   switch(m.type){
    case 'join':case 'increase':case 'ribbons':answer=a+b;meta=[a,b];break;
    case 'remaining':case 'comparison':case 'budget':answer=a-b;meta=[a,b];break;
    case 'missing-start':answer=b-a;meta=[b,a];break;
    case 'two-step':answer=a+b-c;meta=[a,b,c];break;
    case 'groups':case 'purchase':answer=a*b;meta=[a,b];break;
    case 'share':answer=b/a;meta=[b,a];break;
    default:return false
   }
   if(!Number.isInteger(answer)||answer<0||String(answer)!==q.answer||JSON.stringify(meta)!==JSON.stringify(m.nums)||!matchesQuestion(q.answer+q.answerUnit,q)||matchesQuestion(String(answer+1),q))return false;
   const svg=questionArt(q,'수학'),hint=learningHintControls(q,'수학');
   if(!svg.includes('data-story-model="'+m.type+'"')||!svg.includes('?')||svg.includes('undefined')||!hint.includes('생각할 힌트')||hint.includes(q.ex))return false;
   modeled++;types.add(m.type);grades[g]=(grades[g]||0)+1;
  }
 }
 return {total,modeled,unchanged,types:types.size,typeNames:[...types],grades}
})()`,c17);console.log('v39 story verification:',JSON.stringify(story39));assert(story39&&story39.types===11&&story39.total===5760,'story case verification');
for(const expr of [
"(()=>{for(let g=1;g<=6;g++)for(const l of [0,1,2]){const date='2027-03-01',p={version:16,grade:g,levels:{수학:l}};const q=makeQuestion({date,subject:'수학',plan:p},0);if(q.story17||q.q!==generateMath15({date,subject:'수학',plan:p},0).q)return false}return true})()",
"(()=>{for(const id of Object.keys(economy17Themes)){const r=readingBank13.find(x=>x.id===id);if(!r||!economy17Art(id).includes('예시 그림')||economy17Art(id).includes('undefined'))return false}return Object.keys(economy17Themes).length===10})()",
"!validStory17({type:'join',nums:['<script>',1]})&&!validStory17({type:'two-step',nums:[1,2]})",
"(()=>{const d=today(),p={targets:[0,1,0],answers:{},questions:{}};writeDraft(activeProfile,'daily:'+d+':수학:0',{'work-note':'풀이 중'});let held=!canRebuildUntouched(d,p);removeDraft(activeProfile,'daily:'+d+':수학:0');return held})()",
"(()=>{let e={day:'2027-03-01',assigned:'2027-03-01',subject:'수학',unit:'math-add',mode:'daily',ok:true,workNote:'먼저 두 수를 더했어요.',workQuestion:'두 책은 모두 몇 권인가요?'};return validAttempt(e)&&!validAttempt({...e,subject:'영어'})&&!validAttempt({...e,workNote:'x'.repeat(501)})})()",
"(()=>{const report=mathWorkReport({history:[{day:'2027-03-01',subject:'수학',mode:'daily',ok:true,workNote:'<img src=x>',workQuestion:'<script>'}]},'2027-03-01','2027-03-02');return report.includes('&lt;img src=x&gt;')&&!report.includes('<img')&&report.includes('&lt;script&gt;')})()"
])assert(vm.runInContext(expr,c17),expr);console.log('6 v39 legacy generator, contextual art, safe model, draft and note validation checks.');
assert(vm.runInContext(`(()=>{const old=state;try{activeProfile='primary';parentMode=false;saveFailed=false;storageBlocked=false;loadProfile(activeProfile);state=freshProfile();date=today();subject='수학';const g=grade(date);state.diagnostic=scoreDiagnostic(g,Array(15).fill(true),date);const p={version:17,grade:g,levels:{수학:1,영어:1,문해력:1},targets:[0,1,0],answers:{},questions:{}};const q=generateMath17({date,subject,plan:p},0,'math-add');p.questions['수학:0']=q;state.records[date]=p;save();show(0);$('work-note').value='동화책과 과학책을 더할래요';submit(current.answer);const e=state.history.at(-1);return e.workNote==='동화책과 과학책을 더할래요'&&e.workQuestion===q.q&&e.ok&&p.answers['수학:0'].first===true&&state.stars===1&&validProfile(state,'primary')}finally{state=old}})()`,c17));console.log('v39 optional reasoning is stored separately from first numeric accuracy and stars.');

// v40: a frozen review queue cannot reach a new daily question or another date accidentally.
const review40Fixture=`(()=>{
 const day=today(),d1=periodStart(day,3),d2=periodStart(day,2),future=nextDue(1),q={q:'3 + 4는?',answer:'7',ex:'3 + 4 = 7',unit:'math-add'},r={q:'근거를 고르세요',answer:'책',ex:'책',unit:'reading-facts'},e={q:'Hello 뜻?',answer:'안녕',ex:'인사',unit:'english-words'};
 const wrong={first:false,last:false,stage:0,due:d1,attempts:1,ever:false},spaced={first:false,last:true,stage:4,due:day,attempts:3,ever:true},later={first:false,last:true,stage:1,due:future,attempts:2,ever:true};
 return {day,d1,d2,future,records:{[d1]:{version:17,grade:2,targets:[0,3,0],answers:{'수학:0':wrong,'수학:2':later},questions:{'수학:0':q,'수학:1':q,'수학:2':q}},[d2]:{version:17,grade:2,targets:[1,1,1],answers:{'문해력:0':{...wrong,first:true,ever:true,due:d2},'영어:0':spaced,'수학:0':{...wrong,due:d2}},questions:{'문해력:0':r,'영어:0':e}}}}
})()`;
const review40Result=vm.runInContext(`(()=>{
 activeProfile='primary';parentMode=false;saveFailed=false;storageBlocked=false;clearReviewView();loadProfile(activeProfile);const f=${review40Fixture},g=grade(today());state={...freshProfile(),stars:3,records:f.records,diagnostic:scoreDiagnostic(g,Array(15).fill(true),f.day)};save();date=f.day;month=new Date(date+'T12:00:00');subject='수학';
 const begin=reviewRows(state,f.day);if(begin.due.length!==3||begin.future.length!==1||begin.missing.length!==1||begin.future[0].date!==f.future)return false;
 startReview();if(reviewSession.items.length!==3||date!==f.d1||current.i!==0||!current.reviewMode)return false;
 submit('7');const history=state.history.length;submit('999');if(state.history.length!==history||state.records[f.d1].answers['수학:0'].last!==true)return false;
 advance();if(date!==f.d2||subject!=='문해력'||current.i!==0)return false;submit('틀린 답');if(current.hintPending)skipStudyHint();advance();
 if(date!==f.d2||subject!=='영어'||current.i!==0)return false;submit('안녕');advance();
 const summary=reviewRows(state,f.day),h=historySummary(state,f.day,f.day);
 if(reviewSession!==null||date!==f.day||state.records[f.d1].answers['수학:1']||state.records[f.d2].answers['문해력:0'].first!==true||state.records[f.d2].answers['영어:0'].stage!==5||state.records[f.d2].answers['영어:0'].due!==null)return false;
 if(summary.due.length!==0||summary.future.length!==3||summary.missing.length!==1||h.review!==4||h.daily!==0||h.practice!==0||state.stars!==4)return false;
 if(state.history.some(x=>x.mode!=='review'||!x.reviewKey)||!validProfile(state,'primary'))return false;
 return {dueBefore:begin.due.length,dueAfter:summary.due.length,future:summary.future.length,missing:summary.missing.length,history:h.review,stars:state.stars}
})()`,c17);assert(review40Result,'review session must isolate assigned records');console.log('v40 independent review queue:',JSON.stringify(review40Result));
for(const expr of [
"validReviewDay('2028-02-29')&&!validReviewDay('2027-02-29')&&!validReviewDay('2027-99-99')",
"(()=>{const a={first:false,last:true,stage:1,due:'2027-01-02'};return !reviewEligibility(a,'2027-01-01','2027-01-01').due&&reviewEligibility(a,'2027-01-01','2027-01-01').future==='2027-01-02'&&reviewEligibility(a,'2027-01-01','2027-01-02').due&&reviewEligibility(a,'2027-01-01','2027-01-03').due})()",
"(()=>{const a={first:true,last:true,needsReview:true,stage:1,due:'2027-01-01'};return reviewEligibility(a,'2026-12-31','2027-01-01').due&&!reviewEligibility({...a,needsReview:false},'2026-12-31','2027-01-01').due&&!reviewEligibility({...a,stage:5},'2026-12-31','2027-01-01').due})()",
"reviewEligibility({first:false,last:true,stage:2,due:'invalid'},'2027-01-01','2027-01-02').due",
"(()=>{const e={day:'2027-01-01',assigned:'2026-12-31',subject:'수학',unit:'math-add',mode:'review',reviewKey:'수학:0',ok:true};return validAttempt(e)&&!validAttempt({...e,reviewKey:'영어:0'})&&!validAttempt({...e,assigned:null})})()",
"(()=>{const f=familyBackup('primary',state);return validFamily(f)&&f.profiles.primary.history.filter(e=>e.mode==='review').length===4})()"
])assert(vm.runInContext(expr,c17),expr);console.log('6 v40 calendar boundary, legacy/explicit review eligibility, review history and family backup tests passed.');
// Failed saving a review result restores the exact memory and file snapshot.
const review40Before=vm.runInContext(`(()=>{saveFailed=false;storageBlocked=false;clearReviewView();const oldDay=Object.keys(state.records).find(d=>state.records[d].questions?.['문해력:0']&&state.records[d].answers?.['문해력:0']?.last===false);if(oldDay){const a=state.records[oldDay].answers['문해력:0'];a.actual=periodStart(today(),2);a.due=today();delete a.hintPending;save()}startReview();return JSON.stringify(state)})()`,c17);const disk40Before=disk17.get('learning-v1');quota17=true;
assert(vm.runInContext("(()=>{submit(current.answer);return !saveFailed&&!current.attemptSaved&&reviewSession.done===0})()",c17));assert.equal(vm.runInContext('JSON.stringify(state)',c17),review40Before);assert.equal(disk17.get('learning-v1'),disk40Before);quota17=false;
console.log('v40 failed review write rolls back answer, star and review history together.');

assert(vm.runInContext(`(()=>{saveFailed=false;storageBlocked=false;clearReviewView();loadProfile(activeProfile);const day=today(),d=periodStart(day,2),q={q:'1+1?',answer:'2',ex:'2',unit:'math-add'},p={targets:[0,12,0],answers:{},questions:{}};for(let j=0;j<12;j++){p.answers['수학:'+j]={first:true,last:false,stage:0,due:d};p.questions['수학:'+j]=q}state={...freshProfile(),stars:10,records:{[d]:p}};save();date=day;startReview();if(reviewSession.items.length!==10||reviewRows(state,day).due.length!==12)return false;submit('2');let ok=state.stars===10&&p.answers['수학:0'].ever===true&&p.answers['수학:0'].needsReview===true;clearReviewView();return ok})()`,c17));console.log('v40 ten-item cap and legacy first-correct reward protection verified.');
assert(vm.runInContext(`(()=>{let results=[];for(let stage=0;stage<5;stage++){const old={first:false,last:stage>0,stage,due:today(),needsReview:true};const n=reviewStage(old,true),due=reviewDue(old,true);if(n!==stage+1||due!==(n===5?null:nextDue(n)))return false;results.push(n)}return results.join()==='1,2,3,4,5'})()`,c17));console.log('v40 full five-stage review schedule verified: 1, 3, 7, 14 days then complete.');
Object.defineProperty(c17.localStorage,'length',{get:()=>disk17.size});c17.localStorage.key=i=>[...disk17.keys()][i]??null;
assert(vm.runInContext(`(()=>{const before=JSON.stringify(state);if(!writeDraft('primary','ui-study-focus',{enabled:'true'}))return false;if(!studyFocusPreference('primary')||studyFocusPreference('secondary'))return false;const b=familyBackup(activeProfile,state);if(!validFamily(b)||!b.auxiliary.some(([k,v])=>k===draftStorageKey('primary','ui-study-focus')&&JSON.parse(v).enabled==='true'))return false;removeDraft('primary','ui-study-focus');return !studyFocusPreference('primary')&&JSON.stringify(state)===before})()`,c17));console.log('v41 focus preference profile separation, backup validity and academic data immutability verified.');
// v42: v3 reading weaknesses must reach the plan, but stale evidence cannot override a retest.
const v42Cases=[
 `(()=>{let n=0;for(const version of [2,3])for(let g=1;g<=6;g++){const day='2027-04-03',diagnostic=scoreDiagnostic(g,[true,true,true,false,false,...Array(10).fill(true)],day,version);const profile={...freshProfile(),diagnostic};const rec=readingSchedule13(profile,g,1,day);if(rec.focus!=='이유·관계 생각하기'||makeReading13(g,day,0,1,rec.order,rec.focus).readingSkill!==rec.focus)return false;n++}return n===12})()`,
 `(()=>{const day='2027-04-03',g=3,dx=scoreDiagnostic(g,[true,true,true,false,false,...Array(10).fill(true)],day,3),q=k=>({readingSkill:k,contentId:'budget'}),wrong={first:false},r=k=>({grade:g,questions:{'문해력:0':q(k),'문해력:1':q(k),'문해력:2':q(k)},answers:{'문해력:0':wrong,'문해력:1':wrong,'문해력:2':wrong}}),profile={...freshProfile(),diagnostic:dx,records:{'2027-04-02':r('글 속 단서 찾기')}};if(readingSchedule13(profile,g,1,'2027-04-04').focus!=='이유·관계 생각하기')return false;profile.records['2027-04-04']=r('글 속 단서 찾기');return readingSchedule13(profile,g,1,'2027-04-05').focus==='글 속 단서 찾기'})()`,
 `(()=>{const old=state;try{state=freshProfile();state.config.entryYear=2025;const d='2027-04-09',g=3;state.diagnostic=scoreDiagnostic(g,Array(15).fill(false),'2027-04-01',3);const rec=(grade,n)=>({grade,levels:{수학:1},answers:Object.fromEntries(Array.from({length:n},(_,i)=>['수학:'+i,{first:true}]))});state.records={'2027-04-02':rec(2,30),'2027-04-03':rec(3,30),'2027-04-04':rec(3,15),'2027-04-05':rec(3,15)};let x=levelDecision('수학',d);if(x.reason!=='recent'||x.n!==30||x.days!==2||x.level!==1)return false;state.records['2027-04-06']=rec(3,1);x=levelDecision('수학',d);if(x.days!==3||x.level!==2)return false;state.config.difficulty='0';return levelDecision('수학',d).reason==='manual'&&chooseLevel('수학',d)===0}finally{state=old}})()`,
 `(()=>{const old=state;try{state=freshProfile();state.config.entryYear=2025;state.diagnostic=scoreDiagnostic(3,Array(15).fill(true),'2027-04-01',3);const q={targets:[1,2,0],levels:{문해력:0,수학:1,영어:2},answers:{'문해력:0':{first:true},'수학:0':{first:false}}};state.records['2027-04-03']=q;const before=JSON.stringify(state),x=planProgress(q),render=parentPlanOverview('2027-04-03');return x.done===2&&x.remaining===1&&x.next==='수학'&&render.includes('오늘 계획: 기초')&&render.includes('내일 새 계획 추천: 응용')&&render.includes('기초 진단')&&JSON.stringify(state)===before&&!state.records['2027-04-04']}finally{state=old}})()`,
 `(()=>{let r=planProgress({targets:[0,0,0],answers:{}});return !r.total&&!r.next&&!r.remaining&&planProgress(null).total===0&&frozenPlanLevel({level:1},'영어')===null&&frozenPlanLevel({level:1},'수학')===1})()`
];for(const expr of v42Cases)assert(vm.runInContext(expr,c17),expr);console.log('v42: 12 grade/version reading diagnostic combinations, re-diagnostic evidence time boundary, 30-attempt/three-day threshold, manual setting, frozen plan vs recommendation, read-only report and rest day passed.');
assert(vm.runInContext(`(()=>{const p={targets:[1,0,0],levels:{문해력:0},answers:{},readingFocus:'이유·관계 생각하기'};return dailyPlanOverview(p,today()).includes('글 속 단서 찾기 (기초부터)')&&!dailyPlanOverview(p,today()).includes('문해력 연습: 이유·관계 생각하기')})()`,c17));console.log('v42 basic reading route labels actual literal practice, not deferred weak skill.');
// v43 source-grounded bank: independent per-topic coverage/answer and shuffle.
const v43Audit=vm.runInContext(`(()=>{const ids=new Set(readingBank14.map(r=>r.id));if(ids.size!==44||readingBank13.length!==34||new14.length!==10||readingPool14(2).length!==33)return false;let n=0,generated=0;for(const r of new14){if(!r.source.includes('https://')||r.passages[0].length>=r.passages[1].length||r.passages[1].length>=r.passages[2].length)return false;
 for(let tier=0;tier<3;tier++)for(let j=0;j<3;j++){if(tier===0&&j!==0)continue;const v=r.variants[j],q={readingBank:14,readingTier:tier,contentId:r.id,q:r.passages[tier]+'\\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,topic:r.topic,sourceVerified:true,sourceReviewed:'2026-12-26',readingSkill:v.skill,...(v.opts?{opts:v.opts.slice().reverse()}:{responseType:'short',aliases:v.aliases})};
 if(!validQuestion(q)||!isVerifiedReadingSource(q)||!matchesQuestion(q.answer,q)||isVerifiedReadingSource({...q,src:'tampered'})||isVerifiedReadingSource({...q,answer:'tampered'})||isVerifiedReadingSource({...q,ex:'tampered'}))return false;if(v.opts&&(new Set(v.opts).size!==3||v.opts.filter(x=>matchesQuestion(x,q)).length!==1))return false;if(!v.opts&&!v.aliases.every(x=>matchesQuestion(x,q)))return false;const art14=questionArt(q,'문해력');if((studyPhoto106[q.contentId]?(!studyPhoto106[q.contentId][4].includes(q.readingSkill)?!art14.includes('data-study-photo='):!art14.includes('study-scene106')):!art14.includes('reading14-scene'))||art14.includes('undefined'))return false;n++
 }}
 for(let g=1;g<=6;g++)for(let level=0;level<=2;level++){const date='2027-03-02',profile=freshProfile(),s=readingSchedule14(profile,g,level,date),plan={version:18,grade:g,levels:{문해력:level},readingOrder:s.order,readingFocus:s.focus},seen=new Set();for(let i=0;i<s.order.length;i++){const q=makeQuestion({date,subject:'문해력',plan},i);if(q.readingBank!==14||q.contentId!==s.order[i]||seen.has(q.contentId)||!isVerifiedReadingSource(q)||!matchesQuestion(q.answer,q))return false;seen.add(q.contentId);generated++}}
 return {newTopics:new14.length,totalTopics:readingBank14.length,grade2:readingPool14(2).length,variantChecks:n,generated}
})()`,c17);assert(v43Audit);assert.equal(v43Audit.variantChecks,70);console.log('v43 reading audit:',JSON.stringify(v43Audit));
assert(vm.runInContext(`(()=>{const day='2027-03-02',p={version:17,grade:2,levels:{문해력:1},readingOrder:readingSchedule13(freshProfile(),2,1,day).order};return p.readingOrder.length===24&&p.readingOrder.every((id,i)=>{const a=makeQuestion({date:day,subject:'문해력',plan:p},i),b=makeReading13(2,day,i,1,p.readingOrder,null);return a.readingBank===13&&a.contentId===id&&a.q===b.q&&a.answer===b.answer&&isVerifiedReadingSource(a)})})()`,c17));console.log('v43 legacy v17 generator unchanged for its original 24 grade-2 topics.');
assert(vm.runInContext(`(()=>{const old=state;try{const day='2026-12-26';state=freshProfile();state.config.entryYear=2025;let r=readingBank13[0],v=r.variants[0],q={readingBank:13,readingTier:0,contentId:r.id,q:r.passages[0]+'\\n'+v.prompt,answer:v.answer,ex:v.ex,opts:v.opts.slice(),src:r.source,topic:r.topic,sourceVerified:true,sourceReviewed:'2026-12-26',readingSkill:v.skill};if(!validReflections({[day]:{day,sourceQ:q,attempts:[]}}))return false;const p={version:18,grade:2,levels:{문해력:1},targets:[1,0,0],answers:{},questions:{}};const order=readingSchedule14(state,2,1,day).order;p.readingOrder=['magnets',...order.filter(x=>x!=='magnets')];p.questions['문해력:0']=makeQuestion({date:day,subject:'문해력',plan:p},0);state.records[day]=p;const r14=reflectionQuestion(day);return r14.readingBank===14&&r14.contentId==='magnets'&&validReflections({[day]:{day,sourceQ:r14,attempts:[]}})}finally{state=old}})()`,c17));console.log('v43 old and new reflection records both validate and reuse actual daily topic.');
// v44: full 240-expression bank and 6 x 3 x 4 study settings, daily and ongoing rotation.
const english19Audit=vm.runInContext(`(()=>{let total=0,newRows=0,oldRows=0,situations=0;const allIds=new Set();for(let g=1;g<=6;g++){const pool=english19Pool(g);if(pool.length!==40||new Set(pool.map(r=>r.id)).size!==40||new Set(pool.map(r=>r.phrase)).size!==40||new Set(pool.map(r=>r.meaning)).size!==40||english19Pool(g,'english-words').length!==20||english19Pool(g,'english-dialogue').length!==20)return false;for(const row of pool){allIds.add(row.id);if(row.id.startsWith('en19-'))newRows++;else oldRows++;if(row.situation)situations++}
 for(let level=0;level<3;level++)for(const focus of [null,...english16Skills]){
  const date='2027-03-02',plan={version:19,grade:g,levels:{영어:level},englishFocus:focus,englishOrder:english19Schedule({},g,date).order},seen=new Set(),counts={};for(let i=0;i<40;i++){const q=makeQuestion({date,subject:'영어',plan},i),row=pool.find(r=>r.id===q.englishId);if(!row||q.englishBank!==19||seen.has(row.id)||!validQuestion(q)||q.audio!==row.phrase||q.ex!==row.phrase+' = '+row.meaning||q.answer!==(q.englishSkill==='표현 연습'?row.phrase:row.meaning)||!matchesQuestion(q.answer,q)||q.opts&&(q.opts.length!==3||new Set(q.opts).size!==3||q.opts.filter(x=>matchesQuestion(x,q)).length!==1))return false;if(q.englishSkill==='표현 연습'&&(!answerAudioReveals(q)||!q.aliases.every(x=>matchesQuestion(x,q))||row.situation&&!q.q.includes('상황: '+row.situation)))return false;if(q.englishSkill==='듣기 이해'&&q.q.includes(row.phrase))return false;seen.add(row.id);counts[q.englishSkill]=(counts[q.englishSkill]||0)+1;total++}
  if(Object.keys(counts).length!==3||focus&&counts[focus]!==20)return false
 }}return {expressions:allIds.size,newRows,oldRows,situations,total}})()`,c17);assert(english19Audit);assert.deepEqual(JSON.parse(JSON.stringify(english19Audit)),{expressions:240,newRows:96,oldRows:144,situations:48,total:2880});console.log('v44 English audit:',JSON.stringify(english19Audit));
assert(vm.runInContext(`(()=>{for(let g=1;g<=6;g++){const profile=freshProfile(),seen=new Set();const sequence=[7,9,5,8,11];for(let j=0;j<sequence.length;j++){const date='2027-03-0'+(j+1),p={version:19,grade:g,levels:{영어:1},englishOrder:english19Schedule(profile,g,date).order,questions:{}};for(let i=0;i<sequence[j];i++){const q=makeQuestion({date,subject:'영어',plan:p},i);if(seen.has(q.englishId))return false;seen.add(q.englishId);p.questions['영어:'+i]=q}profile.records[date]=p}if(seen.size!==40||english19Schedule(profile,g,'2027-03-06').distinctAssigned!==40)return false}return true})()`,c17));console.log('v44 6 grades, irregular 7/9/5/8/11-plan sizes: all 40 expressions before any repeat.');
assert(vm.runInContext(`(()=>{const day='2027-03-01',g=2,p={version:18,grade:g,levels:{영어:1}},old=Array.from({length:8},(_,i)=>makeQuestion({date:day,subject:'영어',plan:p},i)),profile={records:{[day]:{questions:Object.fromEntries(old.map((q,i)=>['영어:'+i,q]))}}},order=english19Schedule(profile,g,'2027-03-02').order;return old.every(q=>q.englishBank===16&&order.indexOf(q.englishId)>=32)&&order.length===40&&diagnosticBank(g,3).slice(10).every(q=>q.englishBank===16)})()`,c17));console.log('v44 old English snapshots count toward rotation; old plans and placement remain bank16.');
assert(vm.runInContext(`(()=>{for(let g=1;g<=6;g++)for(const id of ['english-words','english-dialogue']){const q=unitQuestions(id,'2027-04-02',g,2);if(q.length!==5||new Set(q.map(x=>x.englishId)).size!==5||q.some(x=>![19,20].includes(x.englishBank)||x.unit!==id))return false}return true})()`,c17));console.log('v44 12 unit/grade practice checks passed.');
// v45 second-grade arithmetic and mixed word-problem route.
const v45Audit=vm.runInContext(`(()=>{let exact=0,direct=0,total=0;const skills={};for(let g=1;g<=6;g++)for(const month of ['03','09'])for(let level=0;level<3;level++){const date='2027-'+month+'-16',plan={version:20,grade:g,levels:{수학:level}},ctx={date,subject:'수학',plan};for(let i=0;i<60;i++){const a=generateMath20(ctx,i),b=generateMath17(ctx,i);if(!validQuestion(a)||!matchesQuestion(a.answer,a)||a.unit!==b.unit)return false;if(a.place20){const m=a.place20,expected=m.op==='+'?m.a+m.b:m.a-m.b,k=m.op==='+'?(m.a%10+m.b%10>=10?'add-carry':'add-no-carry'):(m.a%10<m.b%10?'sub-borrow':'sub-no-borrow');if(g!==2||a.answer!==String(expected)||place20Skill(m)!==k||!a.q.includes(m.a+' '+m.op+' '+m.b+' = ?')||validQuestion({...a,answer:String(expected+1)})||!questionArt(a,'수학').includes('place-model'))return false;skills[k]=(skills[k]||0)+1;direct++}else{if(JSON.stringify(a)!==JSON.stringify(b))return false;exact++}total++}}
 return {total,direct,exact,skills}})()`,c17);assert(v45Audit&&v45Audit.total===2160&&Object.keys(v45Audit.skills).length===4);console.log('v45 full math regression:',JSON.stringify(v45Audit));
const v45Place=vm.runInContext(`(()=>{let count=0;for(let level=0;level<3;level++)for(const unit of ['math-add','math-sub'])for(const regroup of [false,true])for(let d=1;d<=12;d++){for(let i=0;i<30;i++){const q=makePlace20('2027-03-'+String(d).padStart(2,'0'),i,unit,level,regroup),{op,a,b}=q.place20,actual=op==='+'?a%10+b%10>=10:a%10<b%10;if(actual!==regroup||!validQuestion(q)||Number(q.answer)!==(op==='+'?a+b:a-b)||level===0&&b>=10||level>0&&b<10||!a||!b||!q.ex.includes(a+' '+op+' '+b+' = '+q.answer))return false;count++}}return count})()`,c17);assert.equal(v45Place,4320);console.log('v45 4,320 targeted operand pairs: carry/borrow, two-digit bounds, answer and explanation verified.');
assert(vm.runInContext(`(()=>{const old=state;try{state=freshProfile();const date='2026-12-26',p={version:20,grade:2,targets:[0,3,0],answers:{},questions:{}};for(let i=0;i<3;i++){const q=makePlace20(date,i,'math-sub',1,true),k='수학:'+i;p.questions[k]=q;p.answers[k]={first:i===2,last:true}};state.records[date]=p;let r=math20Focus(state,2,date,true);if(!r||r.skill!=='sub-borrow'||r.n!==3||r.correct!==1||math20Focus(state,2,date,false)!==null||math20Focus(state,3,date,true)!==null)return false;const before=JSON.stringify(state),qs=unitQuestions('math-sub',date,2,1);return qs.length===5&&qs.filter(q=>math20Skill(q)==='sub-borrow').length===3&&qs.some(q=>math20Skill(q)==='story-sub')&&qs.some(q=>math20Skill(q)==='sub-no-borrow')&&JSON.stringify(state)===before}finally{state=old}})()`,c17));console.log('v45 focus based on FIRST answers (not repaired answers), selected unit includes 3 weak, 1 story, 1 counterpart; read-only.');

for(const expr of [
"Object.keys(preschoolCategories).every(c=>preschoolBank2.filter(q=>q.category===c).length===12)",
"(()=>{for(const profile of ['primary','secondary'])for(let d=1;d<=28;d++)for(const mode of preschoolModes){const day='2027-02-'+String(d).padStart(2,'0'),ids=preschoolIds(day,profile,mode),q={version:2,day,mode,ids,index:0,answered:false,interacted:false};if(!validPreschoolSession(q,day,mode)||!validPreschoolSession({...q,tried:[ids[0]]},day,mode)||validPreschoolSession({...q,tried:[ids[1]]},day,mode))return false}return true})()",
"validPreschoolParticipation({'2027-02-01':{daily:['number'],free:['english']}})&&!validPreschoolParticipation({'2027-02-01':{daily:['number','number']}})&&!validPreschoolParticipation({'2027-02-01':{free:['unknown']}})",
"(()=>{let p={preschoolDays:['2027-02-01','2027-02-02','2027-02-03'],preschoolParticipation:{'2027-02-02':{daily:['number'],free:['korean']},'2027-02-03':{daily:['number','english']},'2027-02-04':{free:['number']}}};let r=preschoolParticipationSummary(p,'2027-02-01','2027-02-03');return r.daily===3&&r.free===1&&r.legacy===1&&r.areas.find(a=>a.category==='number').daily===2&&r.areas.find(a=>a.category==='number').free===0})()",
"(()=>{const p={...freshProfile(),preschoolDays:['2027-02-01'],preschoolParticipation:{'2027-02-01':{daily:['number'],free:['english']}}};return validProfile(p,'secondary')&&validProfile({...p,preschoolParticipation:undefined},'secondary')&&!validProfile({...p,preschoolParticipation:{'2027-02-01':{daily:['invalid']}}},'secondary')})()"
])assert(vm.runInContext(expr,c17),expr);console.log('v46 preschool: 6 categories x 12; 392 day/profile/mode draft cases, legacy and category summary, backup validity.');
const grade3Audit=vm.runInContext(`(()=>{
 const old=state;state=freshProfile();try{
 const skills={},standards=new Set(),core=new Set();let newCount=0,unchanged=0,practice=0,uniqueSessions=0;
 const expected=m=>{const {a,b,c,d,num,whole,radius,shape,right,values,scale,skill}=m;switch(skill){
 case 'add':return a+b;case 'sub':return a-b;case 'estimate-add':return Math.round(a/100)*100+Math.round(b/100)*100;case 'estimate-sub':return Math.round(a/100)*100-Math.round(b/100)*100;
 case 'mul':return a*b;case 'quotient':return Math.floor(a/b);case 'remainder':return a%b;
 case 'circle-ratio':return 2;case 'radius':return radius;case 'diameter':return 2*radius;
 case 'line':return ['선분','반직선','직선'][shape];case 'right':return right?'예':'아니요';
 case 'length':return a*m.m+b;case 'seconds':return a*60+b;case 'seconds-add':return a*60+b+c;case 'seconds-sub':return a*60+b-c;
 case 'fraction-of':return a*m.m;case 'fraction-type':return num<d?'진분수':'가분수';case 'mixed-fraction':return whole+'와 '+a+'/'+d;case 'fraction-picture':return a+'/'+d;case 'fraction-compare':return Math.max(a,b)+'/'+d;
 case 'tenths':return b+'.'+a;case 'decimal-compare':return b+'.'+Math.max(a,c);
 case 'measure':return a*1000+b;case 'measure-add':return a*1000+b+c;case 'measure-sub':return a*1000+b-c;
 case 'picture-difference':return (values[1]-values[0])*scale;case 'picture-total':return values.reduce((x,y)=>x+y,0)*scale;
 default:throw Error(skill)}};
 for(let g=1;g<=6;g++)for(let term=1;term<=2;term++)for(let level=0;level<=2;level++){
  const date='2027-'+(term===1?'03':'09')+'-16',context={date,subject:'수학',plan:{version:21,grade:g,levels:{수학:level}}};
  const seen=new Set();for(let i=0;i<60;i++){const q=makeQuestion(context,i),prior=makeQuestion({...context,plan:{...context.plan,version:20}},i);
   if(g!==3){if(JSON.stringify(q)!==JSON.stringify(prior))throw Error('other grade '+g);unchanged++;continue}
   seen.add(q.unit);if(!validQuestion(q)||!q.grade3)throw Error('invalid '+JSON.stringify(q));
   if(String(expected(q.grade3))!==q.answer||!matchesQuestion(q.answer,q)||q.opts?.some(x=>x!==q.answer&&matchesQuestion(x,q)))throw Error('answer '+JSON.stringify(q));
   if(q.art&&!questionArt(q,'수학').includes('<svg'))throw Error('missing visual '+JSON.stringify(q));
   newCount++;skills[q.grade3.skill]=(skills[q.grade3.skill]||0)+1;standards.add(q.grade3.standard);
  }
  if(g===3){for(const unit of math21Units(g,term,level)){if(!seen.has(unit))throw Error('missing '+unit);core.add(term+':'+unit);const qs=unitQuestions(unit,date,g,level,21);if(qs.length!==5||qs.some(q=>String(expected(q.grade3))!==q.answer))throw Error('practice '+term+' '+level+' '+unit);practice+=qs.length}}
 }
 // Multiple dates and selectors exercise every subtype and arithmetic boundary.
 for(let term=1;term<=2;term++)for(let level=0;level<=2;level++)for(let day=1;day<=28;day++){
 const date='2027-'+(term===1?'04':'10')+'-'+String(day).padStart(2,'0'),context={date,subject:'수학',plan:{version:21,grade:3,levels:{수학:level}}};
 const daySeen=new Set();for(let i=0;i<60;i++){const q=makeQuestion(context,i),m=q.grade3;if(i<24){const k=q.q+JSON.stringify(q.art||{});if(daySeen.has(k))throw Error('daily duplicate '+date+' '+level+' '+JSON.stringify(q));daySeen.add(k)}if(!validQuestion(q)||!matchesQuestion(q.answer,q)||String(expected(m))!==q.answer||q.opts?.some(x=>x!==q.answer&&matchesQuestion(x,q)))throw Error('boundary '+JSON.stringify(q));if(q.art&&!questionArt(q,'수학').includes('<svg'))throw Error('visual');skills[m.skill]=(skills[m.skill]||0)+1;standards.add(m.standard);newCount++}uniqueSessions++
 }
 const legacy={version:20,grade:3,targets:[0,1,0],answers:{'수학:0':{first:false,last:false}},questions:{'수학:0':makeQuestion({date:'2027-03-01',subject:'수학',plan:{version:20,grade:3,levels:{수학:0}}},0)}};
 const saved={...freshProfile(),records:{'2027-03-01':legacy}};if(!validProfile(saved,'primary'))throw Error('legacy record');
 return {newCount,unchanged,practice,uniqueSessions,skills:Object.keys(skills).length,standards:standards.size,core:core.size,distribution:skills};
 }finally{state=old}
})()`,c17);console.log('v58 grade3 curriculum audit:',JSON.stringify(grade3Audit));assert.equal(grade3Audit.unchanged,1800);assert.equal(grade3Audit.core,15);
const principleAudit=vm.runInContext(`(()=>{
 let guides=0,worked=0,place=0,details=0;const keys=new Set();
 for(let g=1;g<=6;g++)for(const month of ['03','09'])for(let level=0;level<3;level++){
  const date='2027-'+month+'-16',plan={version:21,grade:g,levels:{수학:level}};
  for(let i=0;i<60;i++){
   const q=makeQuestion({date,subject:'수학',plan},i),before=JSON.stringify(q),key=mathPrincipleKey(q),guide=mathPrincipleControls(q,'수학'),sol=mathSolution(q);
   if(!mathWorkEligible(q)||!guide.includes('원리부터 알아봐요')||!guide.includes('내 말로 설명하기')||!guide.includes('원리 듣기')||!mathWorkControls(q,'수학').includes('work-note'))throw Error('missing guide '+JSON.stringify(q));
   if(mathPrincipleControls(q,'영어')||mathWorkControls(q,'문해력'))throw Error('cross subject');
   if(guide.includes('principle-example')){const e=mathPrinciples[key];if(!e[3]||e[4].split('|').some(x=>matchesQuestion(x,q)))throw Error('example reveals answer');worked++}
   if(validGrade3Place(q)){const a=questionArt(q,'수학');if(!a.includes('grade3-place-model')||!a.includes('백의 자리')||!a.includes('= ?')||!sol.includes('일의 자리')||!sol.includes('십의 자리')||!sol.includes('백의 자리')||!sol.endsWith(q.answer+'.'))throw Error('place model '+JSON.stringify(q));place++}
   if(sol!==q.ex)details++;if(JSON.stringify(q)!==before||!matchesQuestion(q.answer,q))throw Error('record/answer changed');
   keys.add(key);guides++;
  }
 }
 const q={q:'400 − 123 = ?',answer:'277',ex:'original',unit:'math-sub',grade3:{skill:'sub',a:400,b:123}};
 const zero=mathSolution(q);if(zero.includes('-1')||!zero.includes('9개를 남겨요')||!zero.endsWith('277.'))throw Error(zero);
 return {guides,keys:keys.size,worked,place,details}
})()`,c17);console.log('v59 conceptual teaching:',JSON.stringify(principleAudit));assert.equal(principleAudit.guides,2160);
const conceptAudit=vm.runInContext(`(()=>{
 let count=0,covered=new Set(),templates=new Set(),positions=[0,0];
 for(let g=1;g<=6;g++)for(const month of ['03','09'])for(let level=0;level<3;level++)for(let i=0;i<60;i++){
  const q=makeQuestion({date:'2027-'+month+'-16',subject:'수학',plan:{version:21,grade:g,levels:{수학:level}}},i),before=JSON.stringify(q),c=mathConceptCheck(q);
  if(!c||c.opts.length!==2||c.opts[0]===c.opts[1]||c.opts.some(x=>matchesQuestion(x,q))||JSON.stringify(c)!==JSON.stringify(mathConceptCheck(q)))throw Error('check invalid '+JSON.stringify(q));
  const [prompt,right,wrong,why]=mathConceptBank[c.key][Number(c.id.split(':').at(-1))];if(c.prompt!==prompt||c.opts[c.correct]!==right||c.opts[1-c.correct]!==wrong||c.why!==why||JSON.stringify(q)!==before)throw Error('check key');
  const first={id:c.id,picked:c.correct,first:true,solved:true},wrongDraft={id:c.id,picked:1-c.correct,first:false,solved:false},repaired={id:c.id,picked:c.correct,first:false,solved:true};
  if(!validConceptDraft(first,c)||!validConceptDraft(wrongDraft,c)||!validConceptDraft(repaired,c)||validConceptDraft({...wrongDraft,solved:true},c)||validConceptDraft({...first,id:'old'},c))throw Error('draft validation');
  const e={day:'2027-03-16',assigned:'2027-03-16',subject:'수학',unit:q.unit,mode:'daily',ok:false,conceptCheck:{id:c.id,first:false,solved:true}};
  if(!validAttempt(e)||validAttempt({...e,conceptCheck:{...e.conceptCheck,first:true,solved:false}})||validAttempt({...e,subject:'문해력'}))throw Error('history');
  if(!mathConceptControls(q,'수학').includes('원리 확인 한 문제')||mathConceptControls(q,'문해력'))throw Error('scope');
  positions[c.correct]++;covered.add(c.key);templates.add(c.id);count++;
 }
 const state={history:[{day:'2027-03-16',subject:'수학',mode:'daily',ok:false,conceptCheck:{id:'math-v1:add:0',first:false,solved:true}}]};const report=mathConceptReport(state,'2027-03-01','2027-03-31');if(!report.includes('첫 선택 0회 성공')||!report.includes('뒤까지 1회 성공'))throw Error(report);
 return {count,keys:covered.size,templates:templates.size,positions};
})()`,c17);console.log('v60 formative check:',JSON.stringify(conceptAudit));assert.equal(conceptAudit.count,2160);
for(const expr of [
 "matchesQuestion('오분의 삼',{unit:'math-fraction',answer:'3/5'})",
 "matchesQuestion('5분의 3',{unit:'math-fraction',answer:'3/5'})",
 "!matchesQuestion('3분의 5',{unit:'math-fraction',answer:'3/5'})",
 "matchesQuestion('삼과 삼분의 일',{unit:'math-fraction',answer:'3와 1/3'})",
 "matchesQuestion('3와 1/3',{unit:'math-fraction',answer:'3와 1/3'})",
 "!matchesQuestion('삼과 일분의 삼',{unit:'math-fraction',answer:'3와 1/3'})",
 "!matchesQuestion('10/3',{unit:'math-fraction',answer:'3와 1/3'})"
])assert(vm.runInContext(expr,c17),expr);console.log('v60 fraction choice and mixed fraction typed/spoken representations: 7 checks passed, exact form and reverse rejection preserved.');
const explorerAudit=vm.runInContext(`(()=>{
 let combos=0;for(let i=0;i<explorerNames.length;i++)for(let a=0;a<explorerAccessories.length;a++)for(let b=0;b<explorerBackgrounds.length;b++){
  const html=explorerPortrait(i,a,false,b);if(!html.includes('data-explorer="'+i+'"')||!html.includes('data-accessory="'+a+'"')||!html.includes('data-background="'+b+'"')||/undefined|NaN/.test(html))throw Error('art '+i+':'+a+':'+b);combos++;
 }
 const s=freshProfile(),day='2027-03-01',p={targets:[2,2,1],answers:{'문해력:0':{first:false,last:true},'문해력:1':{first:true,last:true},'수학:0':{first:false,last:false},'수학:1':{first:true,last:true},'영어:0':{first:true,last:true}}};
 s.records[day]=p;const before=JSON.stringify(s),r=explorerRewardSummary(s);
 if(r.xp!==44||r.coins!==10||r.daysDone!==1||r.subjectsDone!==3||JSON.stringify(s)!==before)throw Error(JSON.stringify(r));
 p.answers['문해력:0'].last=false;p.answers['문해력:0'].attempts=99;s.stars=1000;
 const repeat=explorerRewardSummary(s);if(repeat.xp!==r.xp||repeat.coins!==r.coins)throw Error('repeat/game farming');
 for(let i=0;i<3;i++)(s.history??=[]).push({mode:'review',day:'2027-03-02',assigned:day,reviewKey:'문해력:0',subject:'문해력',unit:'reading-facts',ok:true});
 for(let session of ['session-one','session-two'])for(let i=0;i<5;i++)s.history.push({mode:'practice',day:'2027-03-02',subject:'수학',unit:'math-add',ok:true,practiceSession:session,practiceIndex:i});
 s.preschoolDays=['2027-03-03'];const extra=explorerRewardSummary(s);if(extra.reviews!==1||extra.practice!==1||extra.preschool!==1||extra.xp!==67||extra.coins!==14)throw Error(JSON.stringify(extra));
 s.explorerStyle={version:1,owned:['character:10','accessory:4'],character:10,accessory:4,background:1};
 const paid=explorerRewardSummary(s);if(paid.spent!==10||paid.coins!==4||!validProfile(s,'primary')||!explorerOwned(s,explorerItem('character',10)))throw Error('wallet');
 const backup={format:'kids-learning-family',version:2,profiles:{primary:{...s,profile:'primary'},secondary:{...freshProfile(),profile:'secondary'}},auxiliary:[]};if(!validFamily(backup))throw Error('backup');
 for(const bad of [{...s.explorerStyle,owned:['character:10','character:10']},{...s.explorerStyle,character:12},{...s.explorerStyle,owned:['bad']},{...s.explorerStyle,accessory:12}])if(validExplorerStyle(bad))throw Error('invalid style accepted');
 return {characters:explorerNames.length,accessories:explorerAccessories.length,backgrounds:explorerBackgrounds.length,combos,initial:r,extra,paid};
})()`,c17);console.log('v61 explorer reward and art audit:',JSON.stringify(explorerAudit));assert.deepEqual([explorerAudit.characters,explorerAudit.accessories,explorerAudit.backgrounds,explorerAudit.combos],[38,34,32,41344]);
const motionAudit=vm.runInContext(`(()=>{
 let n=0;for(let i=0;i<explorerNames.length;i++)for(let a=0;a<explorerAccessories.length;a++)for(let b=0;b<explorerBackgrounds.length;b++){
  const stat=explorerPortrait(i,a,true,b),live=explorerPortrait(i,a,true,b,'idle'),cheer=explorerPortrait(i,a,true,b,'celebrate');
  if(!stat.includes('class="explorer-actor"')||!stat.includes('class="explorer-eyes"')||stat.includes('explorer-live')||!live.includes('explorer-live')||!cheer.includes('explorer-cheering')||live.replace(' explorer-live','')!==stat||cheer.replace(' explorer-cheering','')!==stat)throw Error('motion art '+i+':'+a+':'+b);
  n++;
 }
 return {combinations:n,variants:n*3}
})()`,c17);console.log('v62 motion SVG audit:',JSON.stringify(motionAudit));assert.equal(motionAudit.variants,124032);
const reading63Audit=vm.runInContext(`(()=>{
 if(new15.length!==8||readingBank15.length!==52||new Set(readingBank15.map(r=>r.id)).size!==52)throw Error('topic inventory');
 let variants=0,generated=0,old=0,newTopics=new Set,rotation=0;
 for(const r of new15){
  if(!r.source.includes('https://')||r.reviewed!=='2026-12-27'||r.passages[0].length>=r.passages[1].length||r.passages[1].length>=r.passages[2].length)throw Error(r.id);
  for(let tier=0;tier<3;tier++)for(let j=0;j<3;j++){
   if(tier===0&&j!==0)continue;
   const v=r.variants[j],q={readingBank:15,readingTier:tier,contentId:r.id,q:r.passages[tier]+'\\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,topic:r.topic,sourceVerified:true,sourceReviewed:r.reviewed,readingSkill:v.skill,...(v.opts?{opts:v.opts.slice().reverse()}:{responseType:'short',aliases:v.aliases})};
   if(!validQuestion(q)||!isVerifiedReadingSource(q)||!matchesQuestion(q.answer,q)||isVerifiedReadingSource({...q,sourceReviewed:'2026-12-26'})||isVerifiedReadingSource({...q,answer:'tampered'})||isVerifiedReadingSource({...q,src:'tampered'})||isVerifiedReadingSource({...q,ex:'tampered'}))throw Error('integrity '+r.id);
   if(v.opts&&(new Set(v.opts).size!==3||v.opts.filter(x=>matchesQuestion(x,q)).length!==1))throw Error('options '+r.id);
   if(!v.opts&&!v.aliases.every(x=>matchesQuestion(x,q)))throw Error('aliases '+r.id);
   const art=questionArt(q,'문해력');if(r.id==='pensive-bodhisattva'?!art.includes('assets/pensive-bodhisattva.webp')||!art.includes('공공누리'):!art.includes('reading15-scene'))throw Error('art '+r.id);
   variants++;
  }
 }
 for(let g=1;g<=6;g++)for(let level=0;level<=2;level++){
  const date='2027-03-02',profile=freshProfile(),s=readingSchedule15(profile,g,level,date),p={version:22,grade:g,levels:{문해력:level},readingOrder:s.order,readingFocus:s.focus},seen=new Set();
  for(let i=0;i<s.order.length;i++){const q=makeQuestion({date,subject:'문해력',plan:p},i);if(q.readingBank!==15||q.contentId!==s.order[i]||seen.has(q.contentId)||!isVerifiedReadingSource(q)||!matchesQuestion(q.answer,q)||level===0&&q.readingSkill!=='글 속 단서 찾기')throw Error('generation');seen.add(q.contentId);if(new15.some(r=>r.id===q.contentId))newTopics.add(q.contentId);generated++}
  const legacy=readingSchedule14(profile,g,level,date),p21={version:21,grade:g,levels:{문해력:level},readingOrder:legacy.order,readingFocus:legacy.focus};
  for(let i=0;i<legacy.order.length;i++){const q=makeQuestion({date,subject:'문해력',plan:p21},i);if(q.readingBank!==14||q.contentId!==legacy.order[i]||!isVerifiedReadingSource(q))throw Error('old snapshot');old++}
  if(g===3&&level===0&&s.order.length!==readingPool15(g,1).length)throw Error('grade3 basic gap');
 }
 // Rotate new grade-three reading assignments across 8 days, never repeat
 // until the full eligible pool has been scheduled.
 for(let level=0;level<3;level++){
  const s=freshProfile(),seen=new Set(),pool=readingPool15(3,level).length;
  for(let d=1;d<=8;d++){const day='2027-04-'+String(d).padStart(2,'0'),rec=readingSchedule15(s,3,level,day),p={version:22,grade:3,levels:{문해력:level},readingOrder:rec.order,readingFocus:rec.focus,questions:{},answers:{}};for(let i=0;i<7;i++){const q=makeQuestion({date:day,subject:'문해력',plan:p},i);if(seen.size===pool)seen.clear();if(seen.has(q.contentId))throw Error('rotation '+q.contentId);seen.add(q.contentId);p.questions['문해력:'+i]=q;rotation++}s.records[day]=p}
 }
 return {newTopics:newTopics.size,totalTopics:readingBank15.length,grade2:readingPool15(2,1).length,grade3:readingPool15(3,1).length,grade3Basic:readingPool15(3,0).length,variants,generated,old,rotation}
})()`,c17);console.log('v63 reading source bank audit:',JSON.stringify(reading63Audit));assert.equal(reading63Audit.variants,56);assert.equal(reading63Audit.newTopics,8);
assert(vm.runInContext(`(()=>{let n=0;for(const r of new15)for(let t=0;t<3;t++)for(let i=0;i<3;i++){if(t===0&&i!==0)continue;const v=r.variants[i],q={readingBank:15,readingTier:t,contentId:r.id,q:r.passages[t]+'\\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,topic:r.topic,sourceVerified:true,sourceReviewed:r.reviewed,readingSkill:v.skill,...(v.opts?{opts:v.opts}:{responseType:'short',aliases:v.aliases})};const e=readingEvidenceFor(q);if(!e||!e.split(/(?<=[.!?])\\s+/).every(x=>r.passages[t].includes(x))||readingEvidenceFor({...q,answer:'fake'})||!learningSolution(q).includes('글 속 단서: '+e))return false;n++}return n===56})()`,c17));console.log('v63 exact source-passage evidence pointers: 56/56 and tamper rejection verified.');
// v64: preserve previous plans; cover all new cues and accepted responses.
const dialogue64=vm.runInContext(`(()=>{
 let generated=0,newQuestions=0,legacyExact=0,rotation=0,aliases=0;
 for(let g=1;g<=6;g++)for(let level=0;level<=2;level++){
  const day='2027-04-16',pool=english20Pool(g),ids=pool.map(r=>r.id),seen=new Set(),p={version:23,grade:g,levels:{영어:level},englishOrder:ids};
  for(let i=0;i<ids.length;i++){
   const q=makeQuestion({date:day,subject:'영어',plan:p},i);generated++;
   if(!validQuestion(q)||seen.has(q.englishId))throw Error('duplicate/invalid '+q.englishId);seen.add(q.englishId);
   if(q.englishBank===20){
    newQuestions++;const r=pool.find(x=>x.id===q.englishId);
    if(q.audio!==r.cue||q.answer!==r.phrase||q.audio===q.answer||answerAudioReveals(q)||!matchesQuestion(q.answer,q)||matchesQuestion(q.audio,q))throw Error('cue leak '+q.englishId);
    for(const a of q.aliases){if(!matchesQuestion(a,q))throw Error('alias '+q.englishId);aliases++}
    if(q.opts&&(new Set(q.opts).size!==3||q.opts.filter(x=>matchesQuestion(x,q)).length!==1))throw Error('choice '+q.englishId);
    if(!q.ex.includes(q.answer)||!q.ex.includes(r.meaning))throw Error('feedback '+q.englishId);
   }
  }
  const old={...p,version:22,englishOrder:english19Schedule({},g,day).order},previous={...old,version:19};
  for(let i=0;i<40;i++){if(JSON.stringify(makeQuestion({date:day,subject:'영어',plan:old},i))!==JSON.stringify(makeQuestion({date:day,subject:'영어',plan:previous},i)))throw Error('legacy change');legacyExact++}
  if(g===2||g===3){const profile={records:{}},all=new Set();for(let d=1;d<=8;d++){const date='2027-05-'+String(d).padStart(2,'0'),p={version:23,grade:g,levels:{영어:level},englishOrder:english20Schedule(profile,g,date).order,questions:{}};for(let i=0;i<7&&all.size<52;i++){const q=makeQuestion({date,subject:'영어',plan:p},i);if(all.has(q.englishId))throw Error('rotation repeated '+q.englishId);all.add(q.englishId);p.questions['영어:'+i]=q;rotation++}profile.records[date]=p}if(all.size!==52)throw Error('incomplete rotation '+all.size)}
 }
 return {generated,newQuestions,legacyExact,rotation,aliases}
})()`,c17);console.log('v64 dialogue audit:',JSON.stringify(dialogue64));assert.equal(dialogue64.newQuestions,72);assert.equal(dialogue64.legacyExact,720);

assert(vm.runInContext(`(()=>{for(const g of [2,3])for(const focus of [null,...english16Skills])for(const level of [0,1,2]){const date='2027-04-16',p={version:23,grade:g,levels:{영어:level},englishFocus:focus,englishOrder:english20Schedule({},g,date).order},cycle=focus?[focus,...english16Skills.filter(x=>x!==focus),focus]:english16Skills;for(let i=0;i<52;i++){const q=makeQuestion({date,subject:'영어',plan:p},i);if(q.englishSkill!==cycle[i%cycle.length])return false;if(q.englishBank===20&&q.englishSkill==='읽기 이해'&&!q.q.includes(q.audio))return false}}return true})()`,c17));console.log('v64 adaptive listening/reading/expression order: 1,248 grade/focus/level checks passed.');
// v65: period arithmetic, partial weeks, no mutation, all lesson answer keys.
const money65=vm.runInContext(`(()=>{
 const book={goal:10000,entries:[
  {type:'income',amount:5000,day:'2027-01-01',note:''},
  {type:'save',amount:1000,day:'2027-01-01',note:''},
  {type:'income',amount:3000,day:'2027-01-02',note:''},
  {type:'expense',amount:1500,day:'2027-01-03',note:''},
  {type:'save',amount:2000,day:'2027-01-08',note:''},
  {type:'withdraw',amount:500,day:'2027-01-08',note:''},
  {type:'income',amount:100,day:'2027-01-09',note:''}
 ]},before=JSON.stringify(book);
 const r=allowancePeriodSummary(book,'2027-01-08');
 if(r.start!=='2027-01-02'||r.count!==4||r.income!==3000||r.expense!==1500||r.save!==2000||r.withdraw!==500||r.assetChange!==1500||r.netSaved!==1500)throw Error('period');
 let checks=0;
 for(const savings of [0,1,999,1000,9999,10000,12000])for(const goal of [0,1,1000,10000,100000000])for(const weekly of [1,500,1000,3333,100000000]){
  const b={goal,entries:savings?[{type:'income',amount:savings,day:'2027-01-01',note:''},{type:'save',amount:savings,day:'2027-01-01',note:''}]:[]};
  const p=allowanceSavingPlan(b,weekly),left=Math.max(0,goal-savings);
  if(!goal&&p.status!=='no-goal'||goal&&!left&&p.status!=='reached')throw Error('edge');
  if(goal&&left&&(p.status!=='planned'||p.remaining!==left||p.weeks!==Math.ceil(left/weekly)||p.last<1||p.last>weekly||(p.weeks-1)*weekly+p.last!==left))throw Error('arithmetic');
  checks++
 }
 for(const x of [0,-1,NaN,1.5,100000001,Infinity])if(allowanceSavingPlan(book,x)!==null)throw Error('invalid weekly');
 const keys=[1,0,2,1,1,0,2,1,0,2,0];let options=0;
 allowanceLessons.forEach((l,i)=>{if(l.answer!==keys[i]||!allowanceEducationSources[l.source]||new Set(l.opts).size!==3)throw Error('lesson');for(let j=0;j<3;j++){const f=allowanceLessonFeedback(l.id,j);if(f?.ok!==(j===keys[i])||!f.ex)throw Error('answer');options++}});
 if(allowanceLessonFeedback('not-found',0)!==null||allowanceLessonFeedback('transfer',-1)!==null||JSON.stringify(book)!==before)throw Error('mutation');
 return {checks,options,lessons:allowanceLessons.length,period:r}
})()`,c17);console.log('v65 allowance learning audit:',JSON.stringify(money65));assert.equal(money65.checks,175);assert.equal(money65.options,33);
// v67 grade-three supplementary tasks: independent arithmetic and subtype audit.
const math67=vm.runInContext(`(()=>{
 const distribution={},kinds={},standards=new Set(),dates=['03','09'];let checked=0,newCount=0,oldExact=0,otherExact=0,practice=0,sessions=0;
 const expected=m=>{switch(m.skill){
 case 'part-missing':return m.sum-m.a;case 'start-missing':return m.used+m.left;case 'partial-product':return m.a*m.factor;
 case 'division-inverse':return m.total/m.divisor;case 'division-check':return m.divisor*m.quotient+m.rem;
 case 'quadrilateral':return m.w===m.height?'예':'아니요';case 'compass-radius':return m.radius;
 case 'length-unit':return ['mm','km','m'][m.row];case 'time-regroup':return (m.sec+m.extra)%60;
 case 'unit-fraction-compare':return '1/'+Math.min(m.d,m.e);
 case 'fraction-kind-balanced':return m.num<m.d?'진분수':'가분수';
 case 'improper-from-mixed':case 'fraction-wholes':return (m.whole*m.d+m.a)+'/'+m.d;
 case 'mixed-compare':return m.whole+'와 '+Math.max(m.a,m.b)+'/'+m.d;
 case 'decimal-diagram':return '0.'+m.a;
 case 'measure-unit':return ['mL','L','g','kg'][m.row];
 case 'picture-row':return m.values[m.row]*m.scale;
 default:throw Error(m.skill)
 }};
 const verify=q=>{if(!validQuestion(q)||!matchesQuestion(q.answer,q)||q.opts?.some(x=>x!==q.answer&&matchesQuestion(x,q)))throw Error('invalid '+JSON.stringify(q));if(!q.grade3Bank)return;
  const m=q.grade3;if(String(expected(m))!==q.answer||!mathPrincipleControls(q,'수학').includes('원리부터')||!mathConceptCheck(q))throw Error('principle/answer '+JSON.stringify(q));if(q.art&&!questionArt(q,'수학').includes('<svg'))throw Error('missing actual art');if(m.skill==='fraction-kind-balanced')kinds[m.num<m.d?'proper':m.num===m.d?'equal':'improper']=(kinds[m.num<m.d?'proper':m.num===m.d?'equal':'improper']||0)+1;distribution[m.skill]=(distribution[m.skill]||0)+1;standards.add(m.standard);newCount++;
 };
 for(const month of dates)for(let level=0;level<=2;level++)for(let d=1;d<=12;d++){
  const date='2027-'+month+'-'+String(d).padStart(2,'0'),ctx={date,subject:'수학',plan:{version:24,grade:3,levels:{수학:level}}},seen=new Set();
  for(let i=0;i<60;i++){const q=makeQuestion(ctx,i);verify(q);checked++;if(i<24){const k=q.q+JSON.stringify(q.art||{});if(seen.has(k))throw Error('duplicate '+date+' '+q.q);seen.add(k)}const b=makeQuestion({...ctx,plan:{...ctx.plan,version:23}},i),c=makeQuestion({...ctx,plan:{...ctx.plan,version:21}},i);if(JSON.stringify(b)!==JSON.stringify(c))throw Error('legacy changed');oldExact++}
  sessions++;
 }
 for(const g of [1,2,4,5,6])for(const month of dates)for(let level=0;level<=2;level++)for(let i=0;i<60;i++){const ctx={date:'2027-'+month+'-15',subject:'수학',plan:{version:24,grade:g,levels:{수학:level}}};if(JSON.stringify(makeQuestion(ctx,i))!==JSON.stringify(makeQuestion({...ctx,plan:{...ctx.plan,version:23}},i)))throw Error('other grade');otherExact++}
 for(let term=1;term<=2;term++)for(let level=0;level<=2;level++)for(const unit of math21Units(3,term,level)){
  const date='2027-'+dates[term-1]+'-16',qs=unitQuestions(unit,date,3,level,24);if(qs.length!==5)throw Error('practice');qs.forEach(verify);practice+=qs.length;
 }
 return {checked,newCount,otherExact,oldExact,practice,sessions,skills:Object.keys(distribution).length,standards:standards.size,distribution,kinds};
})()`,c17);console.log('v67 grade3 supplementary audit:',JSON.stringify(math67));assert.equal(math67.checked,4320);assert.equal(math67.otherExact,1800);assert.equal(math67.skills,17);assert.equal(Object.keys(math67.kinds).length,3);
// v68: numeric input normalization does not remove leading zeros; verify write readback.
assert(vm.runInContext(`(()=>{const values=['024680','０２４６８０',' 024680 '];if(values.some(v=>normalizePinInput(v)!=='024680')||normalizePinInput('12a4')!=='12a4'||validPin(normalizePinInput('12a4')))return false;const old=localStorage;try{const next={version:1,rounds:lockRounds,pinSalt:'0'.repeat(32),recoverySalt:'1'.repeat(32),pinHash:'2'.repeat(64),recoveryHash:'3'.repeat(64),failures:0,blockedUntil:0};let raw=null;localStorage={getItem:()=>raw,setItem:(k,v)=>raw=v};writeParentLock(null,next);if(readParentLock().status!=='ok'||JSON.stringify(readParentLock().record)!==JSON.stringify(next))return false;let threw=false;localStorage={getItem:()=>raw,setItem:()=>{}};try{writeParentLock(raw,{...next,failures:1})}catch(e){threw=e.message==='Lock readback mismatch'}return threw&&JSON.stringify(readParentLock().record)===JSON.stringify(next)}finally{localStorage=old}})()`,c17));console.log('v68 PIN normalization and persisted-record readback: leading zero, full-width digits, invalid letters, failed write preserved.');
// v69: grade3 semester-two graph representation, answer contract and historic generators.
const graph69=vm.runInContext(`(()=>{
 let generated=0,build=0,scale=0,oldExact=0,otherExact=0,practice=0,sessions=0;const themes=new Set(),rows=new Set(),scales=new Set();
 const verify=q=>{
  if(!validQuestion(q)||!matchesQuestion(q.answer,q)||q.opts?.some(x=>x!==q.answer&&matchesQuestion(x,q)))throw Error('question');
  if(!q.graph23)return;const m=q.graph23,a=questionArt(q,'수학'),t=graph23Themes[m.theme];themes.add(m.theme);rows.add(m.row);scales.add(m.scale);
  if(!validGraph23(q)||!a.includes('graph23-table')||!a.includes('<svg')||!a.includes(t.title)||!mathPrincipleControls(q,'수학').includes('원리부터')||!mathConceptCheck(q))throw Error('graph art/guide');
  if(validQuestion({...q,answer:'99'})||validQuestion({...q,art:{...q.art,scale:m.scale===5?2:5}}))throw Error('tamper accepted');
  if(m.kind==='build'){
   build++;if(q.answer!==String(m.values[m.row])||!a.includes('id="graph23-preview" transform="translate(0 '+(30+44*m.row)+')"></g>')||!a.includes('id="graph23-solution" class="graph23-solution" hidden></div>')||graph23Count(q.answer,q)!==Number(q.answer)||graph23Count('0개',q)!==0||graph23Count('9',q)!==null||graph23Count('',q)!==null||graph23Count('1.5',q)!==null)throw Error('builder');
   const count=(a.match(/data-graph-dot="1"/g)||[]).length;if(count!==m.values.reduce((s,n)=>s+n,0)-m.values[m.row])throw Error('pre-grade row leak')
  }else{scale++;if(q.answer!==String(m.scale)||!a.includes('그림 1개 = ?')||a.includes('id="graph23-preview"')||q.opts.length!==3)throw Error('scale')}
 };
 for(let level=0;level<=2;level++)for(let d=1;d<=28;d++){
  const date='2027-10-'+String(d).padStart(2,'0'),ctx={date,subject:'수학',plan:{version:25,grade:3,levels:{수학:level}}},seen=new Set();
  for(let i=0;i<60;i++){const q=makeQuestion(ctx,i),old=makeQuestion({...ctx,plan:{...ctx.plan,version:24}},i);if(q.unit!=='math-data'&&JSON.stringify(q)!==JSON.stringify(old))throw Error('other unit changed');if(q.unit!=='math-data')otherExact++;verify(q);generated++;if(i<24){const k=q.q+JSON.stringify(q.art||{});if(seen.has(k))throw Error('duplicate');seen.add(k)}}sessions++;
  const qs=unitQuestions('math-data',date,3,level);if(qs.length!==5||qs[0].graph23||qs.filter(q=>q.graph23?.kind==='build').length!==2||qs.filter(q=>q.graph23?.kind==='scale').length!==1)throw Error('practice sequence');qs.forEach(verify);practice+=qs.length
 }
 for(const g of [1,2,3,4,5,6])for(const month of ['03','10'])for(let level=0;level<3;level++)for(let i=0;i<24;i++){const ctx={date:'2027-'+month+'-16',subject:'수학',plan:{version:25,grade:g,levels:{수학:level}}};if(g===3&&month==='10')continue;if(JSON.stringify(makeQuestion(ctx,i))!==JSON.stringify(makeQuestion({...ctx,plan:{...ctx.plan,version:24}},i)))throw Error('outside scope');oldExact++}
 return {generated,build,scale,otherExact,oldExact,practice,sessions,themes:themes.size,rows:rows.size,scales:scales.size}
})()`,c17);console.log('v69 graph construction audit:',JSON.stringify(graph69));assert.equal(graph69.generated,5040);assert.equal(graph69.practice,420);assert.equal(graph69.themes,3);assert.equal(graph69.rows,3);assert.equal(graph69.scales,3);

const hanjaAudit=vm.runInContext(`(()=>{let n=0,mc=0,short=0;const roots=new Set(),words=new Set();for(let g=1;g<=6;g++)for(let l=0;l<=2;l++)for(let d=1;d<=12;d++){const date='2027-03-'+String(d).padStart(2,'0'),qs=Array.from({length:5},(_,i)=>hanja72Question(date,g,l,i));if(qs.length!==5||new Set(qs.map(q=>q.id)).size!==5||new Set(qs.map(q=>q.hanja72.root)).size!==3)throw Error('session');for(const q of qs){if(!verifiedHanja72(q)||!validQuestion(q)||!matchesQuestion(q.answer,q)||matchesQuestion('틀린 답',q)||verifiedHanja72({...q,answer:'변조'}))throw Error('question');roots.add(q.hanja72.root);if(q.hanja72.type==='context')words.add(q.answer);if(q.opts){if(q.opts.length!==3||new Set(q.opts).size!==3)throw Error('options');mc++}else short++;n++}}if(unitQuestions('reading-hanja','2027-03-01',0,1).length||unitQuestions('reading-hanja','2027-03-01',7,1).length)throw Error('grade');return {n,mc,short,roots:roots.size,words:words.size}})()`,ctx);
assert.equal(hanjaAudit.n,1080);assert.equal(hanjaAudit.roots,6);assert.equal(hanjaAudit.words,6);console.log('v72 Hanja vocabulary audit:',JSON.stringify(hanjaAudit));

const hanja73Audit=vm.runInContext(`(()=>{let n=0,mc=0,short=0,cloze=0;const roots=new Set(),words=new Set(),ids=new Set();for(let g=1;g<=6;g++)for(let l=0;l<=2;l++){const localWords=new Set();for(let d=1;d<=30;d++){const day='2027-04-'+String(d).padStart(2,'0'),qs=unitQuestions('reading-hanja',day,g,l);if(qs.length!==5||new Set(qs.map(q=>q.id)).size!==5||new Set(qs.map(q=>q.hanja73.root)).size!==3)throw Error('session');for(const q of qs){if(!verifiedHanja73(q)||!validQuestion(q)||!matchesQuestion(q.answer,q)||verifiedHanja72(q)||verifiedHanja73({...q,answer:'변조'})||!hanjaQuestionInfo(q))throw Error('question');roots.add(q.hanja73.root);if(q.hanja73.type==='context'){words.add(q.answer);localWords.add(q.answer);if(l===2&&g>=2){if(!q.q.includes('(   )')||q.q.includes(q.answer)||q.opts)throw Error('cloze');cloze++}}if(q.opts){if(q.opts.length!==3||new Set(q.opts).size!==3)throw Error('options');if(q.hanja73.type==='context'){const r=hanja73Roots[q.hanja73.root];if(!q.opts.includes(r[5-q.hanja73.word][0]))throw Error('contrast')}mc++}else short++;n++}}if(localWords.size!==24)throw Error('incomplete word coverage '+g+' '+l+' '+localWords.size)}return {n,mc,short,cloze,roots:roots.size,words:words.size}})()`,ctx);
assert.equal(hanja73Audit.n,2700);assert.equal(hanja73Audit.roots,12);assert.equal(hanja73Audit.words,24);console.log('v73 Hanja meaning and context audit:',JSON.stringify(hanja73Audit));

const report74Audit=vm.runInContext(`(()=>{const q={q:'문제 <script>',answer:'정답'},daily={day:'2027-03-02',assigned:'2027-03-02',subject:'문해력',unit:'reading-facts',mode:'daily',ok:false,...submittedAnswer74(q,'<img src=x>','문해력:0')},practice={day:'2027-03-02',subject:'문해력',unit:'reading-hanja',mode:'practice',ok:true,practiceSession:'session-check',practiceIndex:0,...submittedAnswer74(q,'정답')},old={day:'2027-03-01',subject:'수학',unit:'math-add',mode:'practice',ok:false},clipped={...practice,...submittedAnswer74({q:'문'.repeat(1000),answer:'답'.repeat(200)},'글'.repeat(200))};const s=freshProfile();s.history=[old,daily,practice,clipped];s.records={'2027-03-02':{targets:[1,0,0],answers:{'문해력:0':{first:false,last:true}},questions:{'문해력:0':{...q,ex:'해설'}}},'2027-03-01':{targets:[0,1,0],answers:{'수학:0':{first:true,last:true}},questions:{'수학:0':{q:'기존 문제',answer:'1',ex:'해설'}}}};const markup=parentAttemptReport74(s,'2027-03-01','2027-03-02');if(!validProfile(s,'primary')||!s.history.every(validAttempt)||validAttempt({...daily,answerDetail:{...daily.answerDetail,key:'수학:0'}})||validAttempt({...practice,answerDetail:{...practice.answerDetail,input:'a'.repeat(161)}})||!clipped.answerDetail.inputCut||!clipped.answerDetail.promptCut||!clipped.answerDetail.expectedCut||!markup.includes('&lt;img src=x&gt;')||markup.includes('<img src=x>')||!markup.includes('이전 형식 문제 1개')||!markup.includes('최근 오답 시도 1개')||!markup.includes('문항 누적: 최초 오답 · 마지막 정답'))throw Error('attempt report');const backup=familyBackup('primary',s);if(!validFamily(backup)||JSON.stringify(backup.profiles.primary.history)!==JSON.stringify(s.history))throw Error('backup');return {detailed:3,legacy:1,wrong:1,clip:clipped.answerDetail.input.length,prompt:clipped.answerDetail.prompt.length}})()`,ctx);
assert.equal(report74Audit.detailed,3);console.log('v74 submitted answer report model:',JSON.stringify(report74Audit));
const worstDetail74=vm.runInContext(`(()=>{const q={q:'한'.repeat(900),answer:'답'.repeat(200)},e={day:'2027-03-01',subject:'수학',unit:'math-add',mode:'practice',ok:false,practiceSession:'a'.repeat(100),practiceIndex:0,workQuestion:'문'.repeat(500),workNote:'생'.repeat(500),...submittedAnswer74(q,'입'.repeat(200))};if(!validAttempt(e))throw Error('max detail');return JSON.stringify(Array.from({length:128},()=>e))})()`,ctx);const maxChunk74=Buffer.byteLength(worstDetail74,'utf8');assert(maxChunk74<1500000);console.log('v74 worst-case 128-history chunk:',maxChunk74,'bytes; cloud batch ceiling 1500000');
const retry75Audit=vm.runInContext(`(()=>{const old=state;try{let n=0;const day='2027-03-02',id='reading-hanja',qs=unitQuestions(id,day,3,1);for(let bits=0;bits<32;bits++){state=freshProfile();const p={id,sessionId:'fixture-session-'+bits,qs,i:4,phase:'result',answered:true};state.history=qs.map((q,i)=>({day,subject:'문해력',unit:id,mode:'practice',ok:!!(bits&(1<<i)),practiceSession:p.sessionId,practiceIndex:i,...submittedAnswer74(q,q.answer)}));const first=practiceAttempts(p,false),wrong=practiceMisses75(p,first);if(!validPracticeSnapshot(p,id)||first.size!==5||wrong.length!==[...first.values()].filter(e=>!e.ok).length)throw Error('first');const original=JSON.stringify(state.history),reward=JSON.stringify(explorerRewardSummary(state));if(!wrong.length)continue;const retry={...p,phase:'retry',retryIndices:wrong,i:wrong[0],answered:false,correct:0};if(!validPracticeSnapshot(retry,id)||practiceAttempts(retry).size||!validPracticeSnapshot(reconcilePractice(retry),id))throw Error('retry start');for(const i of wrong){const q=qs[i];recordAttempt(state,{day:'2027-03-03',subject:'문해력',unit:id,mode:'practice',ok:true,practiceSession:p.sessionId,practiceIndex:i,practiceRetry:true,...submittedAnswer74(q,q.answer)})}if(JSON.stringify(state.history.slice(0,5))!==original||JSON.stringify(explorerRewardSummary(state))!==reward||practiceAttempts(retry,false).size!==5||practiceAttempts(retry).size!==wrong.length||practiceRetrySummary75(state,day,'2027-03-03').n!==wrong.length)throw Error('retry changed records or rewards');if(!validProfile(state,'primary')||validPracticeSnapshot({...retry,retryIndices:[wrong[0],wrong[0]]},id)||validPracticeRetry75({...state.history.at(-1),mode:'daily'}))throw Error('validation');if(!parentAttemptReport74(state,day,'2027-03-03').includes('자유학습 재도전'))throw Error('report');n+=wrong.length}
 return {combinations:32,retries:n}}finally{state=old}})()`,ctx);
assert.equal(retry75Audit.combinations,32);assert.equal(retry75Audit.retries,80);console.log('v75 all first-answer combinations and retry isolation:',JSON.stringify(retry75Audit));

for(const expr of [
"reportDates131('2026-12-28','2027-01-03').length===7",
"reportTrend131({history:[{day:'2026-12-29',subject:'수학',unit:'math-add',mode:'practice',ok:true},{day:'2026-12-29',subject:'수학',unit:'math-add',mode:'practice',ok:false},{day:'2026-12-01',subject:'수학',unit:'math-add',mode:'practice',ok:true}]},'2026-12-23','2026-12-29').map(r=>r.n).join(',')==='0,0,0,0,0,0,2'",
"reportTrend131({history:[]},'2026-11-30','2026-12-29').length===6",
"reportBar131('정답률',0,0).includes('기록 없음')&&!reportBar131('정답률',0,0).includes('0%</strong>')",
"reportBar131('최초 정답률',2,3,'accuracy').includes('67%')",
"reportBar131('완료율',1,4).includes('25%')"
])assert(vm.runInContext(expr,ctx),expr);console.log('6 parent report visualization assertions passed');
