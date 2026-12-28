const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const dirs=[__dirname,...['kids-v116-reading-glossary','kids-v115-reading-expanded','kids-v114-reading-voice','kids-v113-reading-depth','kids-v112-guided-reading','kids-v111-reading-next','kids-v110-glossary'].map(d=>path.resolve(__dirname,'../'+d))],read=f=>fs.readFileSync(dirs.map(d=>path.join(d,f)).find(p=>fs.existsSync(p)),'utf8');
const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(read).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const ck=(a,b)=>{if(!a)throw Error(b)},counts={extended:0,reason:0,unchanged:0,priorUnchanged:0,topics:[],grade3:{}};const ids=new Set(),focuses=['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기'];
 for(const g of [1,2,3,4,5,6])for(const level of [0,1,2]){
  const pool=readingPool93(g,level);let reason=0,total=0,long=0,chars=0;
  for(const row of pool)for(const focus of focuses){
   const day='2027-03-02',plan={version:28,grade:g,levels:{문해력:level},readingExtension109:true,readingExtension111:true,readingGuided112:true,readingDeep113:true,readingExtension115:true,readingFocus:focus,readingOrder:[row.id,...pool.filter(x=>x.id!==row.id).map(x=>x.id)]};
   const q=makeQuestion({date:day,subject:'문해력',plan},0),r=makeQuestion({date:day,subject:'문해력',plan:{...plan,readingExtension117:true}},0);
   ck(JSON.stringify(makeQuestion({date:day,subject:'문해력',plan:{...plan,readingExtension117:false}},0))===JSON.stringify(q),'prior plan drift');counts.priorUnchanged++;
   if(r.readingLong117===1){
    ids.add(r.contentId);counts.extended++;long++;
    ck(g>=2&&level>=1&&!q.readingLong109&&!q.readingLong111&&!q.readingLong115,'scope');
    ck(r.id===q.id&&r.src===q.src&&r.contentId===q.contentId&&r.level===q.level,'identity or level drift');
    ck(isVerifiedReadingSource(r)&&r.q.split('\\n\\n').length===2,'source and paragraphs');
    ck(!isVerifiedReadingSource({...r,q:r.q.replace('\\n\\n','\\n\\n변경 ')}),'tampering accepted');
    if(r.readingDeep117===1){
      counts.reason++;reason++;
      ck(q.readingSkill==='이유·관계 생각하기'&&r.opts.length===3&&new Set(r.opts).size===3&&r.opts.filter(o=>matchesQuestion(o,r)).length===1,'answer cardinality');
      const ev=readingEvidenceFor(r);ck(ev.length>10&&r.q.includes(ev),'reason source');
      ck(!isVerifiedReadingSource({...r,answer:r.opts.find(o=>o!==r.answer)}),'wrong answer accepted');
    }else{ck(q.answer===r.answer&&JSON.stringify(q.opts)===JSON.stringify(r.opts)&&q.ex===r.ex&&readingEvidenceFor(q)===readingEvidenceFor(r),'literal or short response drift')}
   }else{counts.unchanged++;ck(JSON.stringify(q)===JSON.stringify(r),'outside scope')}
   chars+=r.q.slice(0,r.q.lastIndexOf('\\n')).length;total++;
  }
  if(g===3&&level===1)counts.grade3={total,addedLong:long,addedReason:reason,allLong:pool.filter(x=>readingExtensions109[x.id]||readingExtensions111[x.id]||readingExtensions115[x.id]||readingExtensions117[x.id]).length,avgChars:Math.round(chars/total)};
 }
 return {...counts,topics:[...ids]}
})()`,ctx);
assert.equal(result.topics.length,6);assert.equal(result.grade3.addedReason,6);assert(result.extended>0&&result.unchanged>0);console.log('READING117',JSON.stringify(result));
