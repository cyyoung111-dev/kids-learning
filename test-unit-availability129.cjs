const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{},performance});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const out=vm.runInContext(`(()=>{
 const discrepancies=[];let n=0,open=0,fastMs=0,generateMs=0,oldMenuMs=0,oldMismatch=0;
 for(let g=1;g<=6;g++)for(let level=0;level<=2;level++)for(const day of ['2027-04-12','2027-10-12']){
  state=freshProfile();state.config.entryYear=2028-g;const levels=Object.fromEntries(['문해력','수학','영어'].map(s=>[s,level]));
  let t=performance.now();const available=practiceUnitAvailability129(g,levels,day);fastMs+=performance.now()-t;
  for(const u of units){t=performance.now();const actual=unitQuestionsRotated78(u.id,day,g,level).length>0;generateMs+=performance.now()-t;n++;if(actual)open++;if(actual!==available.has(u.id))discrepancies.push({g,day,level,id:u.id,actual,predicted:available.has(u.id)});t=performance.now();const prior=unitQuestions(u.id,day,g,level).length>0;oldMenuMs+=performance.now()-t;if(prior!==actual)oldMismatch++}
 }
 return {n,open,fastMs:Math.round(fastMs),generateMs:Math.round(generateMs),oldMenuMs:Math.round(oldMenuMs),oldMismatch,discrepancies}
})()`,ctx);console.log('UNIT_AVAILABILITY129',JSON.stringify(out));assert.equal(out.discrepancies.length,0)
