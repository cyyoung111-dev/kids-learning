const assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs'),path=require('path');
function vmFolder(dir){const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
 vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n'),ctx);return ctx
}
const ctx=vmFolder(__dirname),evaluate=s=>vm.runInContext(s,ctx);
const result=evaluate(`(()=>{
 const bad=['stock','bond','property','risk','diversify','compound','purchasing-power','unit-price','savings-interest'];
 const oldBad=readingPool16(3,0).filter(r=>bad.includes(r.id)).map(r=>r.id),safeBank=readingPool93(3,0);
 if(oldBad.length<4||safeBank.some(r=>bad.includes(r.id)))throw Error('scope not corrected');
 let generated=0,daily=0,practice=0,reflection=0,diagnosisQuestions=0,oldVersions=0,gradeCases=0;
 const day='2027-04-09',orig=state;
 for(let g=1;g<=6;g++){
  const q=diagnosticBank(g,4),math=q.filter(x=>x.subject==='수학');
  if(q.length!==22||math.length!==12||!q.every(validQuestion)||!q.every(x=>matchesQuestion(x.answer,x)))throw Error('bank invalid grade '+g);
  if(!diagnosticMathAreas93.every(k=>math.filter(x=>x.diagnosticArea93===k).length===3))throw Error('missing area '+g);
  const scores=scoreDiagnostic(g,q.map(x=>x.subject!=='수학'||x.diagnosticLevel93===0),day,4);
  if(!validDiagnostic(scores)||scores.scores.수학.correct!==4||scores.scores.수학.level!==0||Object.keys(scores.mathSkills).length!==4)throw Error('easy only diagnosis promotion');
  const full=scoreDiagnostic(g,Array(22).fill(true),day,4);
  if(!validDiagnostic(full)||full.scores.수학.correct!==12||full.scores.수학.level!==2||!validProfile({...freshProfile(),diagnostic:full},'primary'))throw Error('complete score validation');
  const normal=scoreDiagnostic(g,q.map(x=>x.subject!=='수학'||x.diagnosticLevel93<2),day,4);
  if(!validDiagnostic(normal)||normal.scores.수학.level!==1)throw Error('basic math evidence');
  const failed=JSON.parse(JSON.stringify(full));failed.mathSkills.도형.results[0]=false;if(validDiagnostic(failed))throw Error('forged area result');
  full.listeningSubstitute={total:2,correct:2,skipped:0};
  if(!validDiagnostic(full)||diagnosticLevel82(full,'영어')!==1)throw Error('substitution regression');
  for(const v of [1,2,3]){const d=scoreDiagnostic(g,Array(15).fill(true),day,v);if(!validDiagnostic(d)||diagnosticBank(g,v).length!==15)throw Error('legacy bank '+v);oldVersions++}
  diagnosisQuestions+=q.length;gradeCases++;
  for(let level=0;level<=2;level++){
   const rows=readingPool93(g,level),order=rows.map(x=>x.id);for(let i=0;i<rows.length;i++){const x=makeReading93(g,day,i,level,order);if(!validQuestion(x)||!isVerifiedReadingSource(x)||x.contentId!==order[i])throw Error('scope bank '+g+'/'+level);if(g===3&&level===0&&bad.includes(x.contentId))throw Error('scope leak');generated++}
  }
 }
 state=freshProfile();state.config={entryYear:2025,weekday:60,weekend:60,days:Array(7).fill(60),difficulty:'0',levels:{문해력:'0',영어:'0'}};
 for(let d=1;d<=30;d++){const dt='2027-04-'+String(d).padStart(2,'0'),p=buildLearningPlan(dt);if(p.version!==28)throw Error('version');for(const [k,q] of Object.entries(p.questions)){if(k.startsWith('문해력:')){if(bad.includes(q.contentId)||q.level!==0)throw Error('daily leak '+q.contentId);daily++}}const free=unitQuestionsRotated78('reading-economy',dt,3,0);for(const q of free){if(bad.includes(q.contentId))throw Error('practice leak');practice++}state.records[dt]=p;const think=reflectionQuestion(dt);if(think&&bad.includes(think.contentId))throw Error('reflection leak');if(think)reflection++}
 // Easy evidence cannot jump directly to advanced, but real assessed standard
 // questions on independent dates can. Preserve legacy, manual and retry rules.
 const calibrate=(levels,correct=true)=>{state=freshProfile();state.config.entryYear=2025;state.diagnostic=scoreDiagnostic(3,Array(22).fill(false),'2027-04-01',4);for(let i=0;i<3;i++){const d='2027-04-0'+(i+2),answers={},questions={};for(let j=0;j<4;j++){const k='수학:'+j;answers[k]={first:correct,last:true};questions[k]={q:'문제'+i+j,answer:'1',ex:'근거',unit:'math-add',...(levels===null?{}:{level:levels})}}state.records[d]={grade:3,targets:[0,4,0],answers,questions}};return levelDecision('수학','2027-04-06')};
 const easy=calibrate(0),standard=calibrate(1),unknown=calibrate(null),wrong=calibrate(2,false);
 if(easy.level!==1||easy.standardN!==0||standard.level!==2||standard.standardN!==12||unknown.level===2||wrong.level!==0)throw Error('difficulty model');
 const original=JSON.stringify(state);const next=buildLearningPlan(day);if(JSON.stringify(state)!==original)throw Error('source changed');
 // Old bank output survives: old plan version27 has the old advanced choices
 const legacyOrder=['stock',...readingPool16(3,0).filter(r=>r.id!=='stock').map(r=>r.id)];
 const old=makeQuestion({date:day,subject:'문해력',plan:{version:27,grade:3,levels:{문해력:0},readingOrder:legacyOrder}},0);
 if(old.contentId!=='stock'||!isVerifiedReadingSource(old))throw Error('legacy changed');
 state=orig;
 return {oldBad,safeBasic:safeBank.length,legacy:old.contentId,generated,daily,practice,reflection,diagnosisQuestions,oldVersions,gradeCases,easyLevel:easy.level,standardLevel:standard.level,unknownLevel:unknown.level,wrongLevel:wrong.level}
})()`);
assert.equal(result.diagnosisQuestions,132);assert.equal(result.oldVersions,18);console.log('v93 placement scope + level model:',JSON.stringify(result));
