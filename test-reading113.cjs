const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const dirs=[__dirname,path.resolve(__dirname,'../kids-v112-guided-reading'),path.resolve(__dirname,'../kids-v111-reading-next'),path.resolve(__dirname,'../kids-v110-glossary')],read=f=>fs.readFileSync(dirs.map(d=>path.join(d,f)).find(p=>fs.existsSync(p)),'utf8');
const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(read).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const ck=(a,b)=>{if(!a)throw Error(b)},counts={changed:0,unchanged:0,priorUnchanged:0,topics:[],grade3:{}};const ids=new Set(),focuses=['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기'];
 for(const g of [1,2,3,4,5,6])for(const level of [0,1,2]){
  const pool=readingPool93(g,level);let reason=0,total=0;
  for(const row of pool)for(const focus of focuses){
   const day='2027-03-02',plan={version:28,grade:g,levels:{문해력:level},readingExtension109:true,readingExtension111:true,readingGuided112:true,readingFocus:focus,readingOrder:[row.id,...pool.filter(x=>x.id!==row.id).map(x=>x.id)]};
   const q=makeQuestion({date:day,subject:'문해력',plan},0),r=makeQuestion({date:day,subject:'문해력',plan:{...plan,readingDeep113:true}},0);
   ck(JSON.stringify(makeQuestion({date:day,subject:'문해력',plan:{...plan,readingDeep113:false}},0))===JSON.stringify(q),'prior plan drift');counts.priorUnchanged++;
   if(r.readingDeep113===1){
    ids.add(r.contentId);counts.changed++;reason++;
    ck(g>=3&&level>=1&&q.readingSkill==='이유·관계 생각하기'&&r.readingLong111===1,'scope');
    ck(r.id===q.id&&r.src===q.src&&r.contentId===q.contentId&&r.level===q.level,'identity or level drift');
    ck(r.opts.length===3&&new Set(r.opts).size===3&&r.opts.filter(o=>matchesQuestion(o,r)).length===1,'answer cardinality');
    const ev=readingEvidenceFor(r);ck(isVerifiedReadingSource(r)&&ev.length>10&&r.q.includes(ev),'evidence mismatch');
    ck(!isVerifiedReadingSource({...r,answer:r.opts.find(o=>o!==r.answer)}),'wrong answer accepted');
    ck(!isVerifiedReadingSource({...r,q:r.q+' 변경'}),'tampering accepted');
    ck(r.q.slice(0,r.q.lastIndexOf('\\n'))===q.q.slice(0,q.q.lastIndexOf('\\n')),'passage changed');
   }else{counts.unchanged++;ck(JSON.stringify(q)===JSON.stringify(r),'outside scope')}
   total++;
  }
  if(g===3&&level===1)counts.grade3={total,reason};
 }
 return {...counts,topics:[...ids]}
})()`,ctx);
assert.equal(result.topics.length,8);assert.equal(result.grade3.reason,8);assert(result.changed>0&&result.unchanged>0);console.log('READING113',JSON.stringify(result));
