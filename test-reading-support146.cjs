const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const files=['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'];
const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(files.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const day='2026-12-31';state=freshProfile();state.config.entryYear=2025;state.config.difficulty='2';state.config.levels={문해력:'2',영어:'2'};const plan=buildLearningPlan(day);
 const q=Object.values(plan.questions).find(q=>q.readingSkill&&q.contentId&&isVerifiedReadingSource(q)&&q.level===2);
 const answer={first:true,last:true,firstReadingSupport146:'audio'},independent={first:true,last:true};
 if(!q||languageValidEvidence121(q,answer,'문해력')||adaptiveEligible82(q,answer,'문해력')||!languageValidEvidence121(q,independent,'문해력')||!adaptiveEligible82(q,independent,'문해력'))throw Error('daily independent separation');
 const english={englishSkill:'읽기 이해',unit:'english-dialogue',level:2};if(languageValidEvidence121(english,{...answer,firstEnglishMode:'reading'},'영어')||!languageValidEvidence121(english,{...independent,firstEnglishMode:'reading'},'영어'))throw Error('English reading separation');
 for(let version=1;version<=6;version++){
  const qs=diagnosticBank(2,version),results=qs.map(()=>true),r=scoreDiagnostic(2,results,day,version);
  const readingSupportModes146=qs.map((q,i)=>q.subject==='문해력'||q.englishSkill==='읽기 이해'?i:null).filter(i=>i!==null);
  const support=diagnosticReadingSupportSummary146({qs,results,version,readingSupportModes146});
  r.readingSupport146=support;
  if(!validDiagnostic(r)||diagnosticLevel82(r,'문해력')===2||diagnosticExcluded146(r,'문해력').total!==r.scores.문해력.total||r.scores.문해력.correct!==r.scores.문해력.total)throw Error('diagnostic '+version);
  if(validDiagnostic({...r,readingSupport146:[...support,support[0]]}))throw Error('duplicate support '+version);
  if(version>=3&&diagnosticIndependentSkill146(r,'영어','읽기 이해').total!==0)throw Error('English diagnosis '+version)
 }
 const p=freshProfile();p.records[day]={...plan,answers:{'문해력:0':answer}};recordAttempt(p,{day,assigned:day,subject:'문해력',unit:'reading-facts',mode:'daily',ok:true,readingSupport146:'audio'});
 if(!validProfile(p,'primary')||!readingSupportReport146(p,day,day).includes('문해력 1회')||validAttempt({...p.history[0],subject:'수학'}))throw Error('record validation and separate report');
 const f=$('reading-support146');f.value='';draftBind({key:'daily:'+day+':문해력:0',ids:['reading-support146']});const reading={...q};if(!markReadingSupport146(reading)||readDraft(activeProfile,'daily:'+day+':문해력:0')['reading-support146']!=='audio')throw Error('draft evidence');
 const restored={...q};restoreListeningMode(restored);if(restored.readingSupport146!=='audio')throw Error('resume evidence');
 return {diagnosticVersions:6,independent:true,assistedExcluded:true,recordAndDraft:true}
})()`,ctx);
assert.deepEqual(JSON.parse(JSON.stringify(result)),{diagnosticVersions:6,independent:true,assistedExcluded:true,recordAndDraft:true});console.log('READING_SUPPORT146 model pass',result);
