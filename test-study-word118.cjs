const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const dirs=[__dirname,...['kids-v117-short-reading','kids-v116-reading-glossary','kids-v115-reading-expanded','kids-v114-reading-voice','kids-v110-glossary'].map(d=>path.resolve(__dirname,'../'+d))],read=f=>fs.readFileSync(dirs.map(d=>path.join(d,f)).find(p=>fs.existsSync(p)),'utf8');
const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(read).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const ck=(a,b)=>{if(!a)throw Error(b)}, counts={reading:0,readingWithHelp:0,entries:0,math:0,mathWithHelp:0,grade3MathWithHelp:0};
 for(const g of [1,2,3,4,5,6])for(const level of [0,1,2]){
 const pool=readingPool93(g,level);for(const row of pool)for(const focus of ['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기']){
  const day='2027-03-02',plan={version:28,grade:g,levels:{문해력:level},readingExtension109:true,readingExtension111:true,readingGuided112:true,readingDeep113:true,readingExtension115:true,readingExtension117:true,readingFocus:focus,readingOrder:[row.id,...pool.filter(x=>x.id!==row.id).map(x=>x.id)]};
  const q=makeQuestion({date:day,subject:'문해력',plan},0),before=JSON.stringify(q),rows=studyGlossaryRows118(q,'문해력');
  counts.reading++;if(rows.length)counts.readingWithHelp++;counts.entries+=rows.length;
  for(const r of rows){const n=x=>String(x).replace(/\\s/g,'');ck(n(q.q.slice(0,q.q.lastIndexOf('\\n'))).includes(n(r.word)),'outside passage');ck(!n(q.q.slice(q.q.lastIndexOf('\\n')+1)+(q.opts||[]).join('')).includes(n(r.word)),'tested term');ck(!n(q.answer).includes(n(r.word)),'answer term');ck(studyGlossaryRows118(q,'문해력',r.word).some(x=>x.word===r.word),'search')}
  ck(JSON.stringify(q)===before,'changed question');ck(studyGlossaryRows118(q,'영어','',true).length===0,'english leak');
 }
 for(let i=0;i<120;i++){const q=makeQuestion({date:'2027-03-02',subject:'수학',plan:{version:28,grade:g,levels:{수학:level},mathFocus:'story'}},i);
 if(!mathStudyWordEligible118(q))continue;counts.math++;const rows=studyGlossaryRows118(q,'수학');if(rows.length){counts.mathWithHelp++;if(g===3&&level===1)counts.grade3MathWithHelp++;}ck(rows.every(r=>r.category==='수학 문장'),'math category')}
 }
 const q={q:'밀도와 부피를 관찰해요.\\n무엇을 비교했나요?',answer:'밀도',opts:['밀도','전통','가격']};ck(!studyGlossaryRows118(q,'문해력','밀도').length,'answer lookup');ck(studyGlossaryRows118(q,'문해력','부피').length===1,'related word');ck(studyGlossaryRows118(q,'문해력','밀도',true).length===1,'after grade');ck(studyGlossaryRows118({...q,hanja73:true},'문해력','부피',true).length===0,'Hanja questions excluded');return counts
})()`,ctx);console.log('STUDY_WORD118',JSON.stringify(result));if(!result.readingWithHelp||!result.mathWithHelp||!result.grade3MathWithHelp)throw Error('missing coverage');
