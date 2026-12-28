const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const dirs=[__dirname,path.resolve(__dirname,'../kids-v110-glossary')],read=f=>fs.readFileSync(dirs.map(d=>path.join(d,f)).find(p=>fs.existsSync(p)),'utf8');
const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(read).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const ck=(a,b)=>{if(!a)throw Error(b)};let changed=0,unchanged=0,oldLong=0,oldPlans=0;
 const ids=new Set();
 const day='2027-03-02';
 for(let g=1;g<=6;g++)for(let l=0;l<=2;l++){
  const pool=readingPool93(g,l);
  for(const row of pool)for(let i=0;i<6;i++){
   const base={version:28,grade:g,levels:{문해력:l},readingExtension109:true,readingOrder:[row.id,...pool.filter(x=>x.id!==row.id).map(x=>x.id)],readingFocus:['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기'][i%3]};
   const q=makeQuestion({date:day,subject:'문해력',plan:base},i),r=makeQuestion({date:day,subject:'문해력',plan:{...base,readingExtension111:true}},i);
   const old=makeQuestion({date:day,subject:'문해력',plan:{...base,readingExtension111:false}},i);
   ck(JSON.stringify(old)===JSON.stringify(q),'explicit old plan drift');oldPlans++;
   ck(q.answer===r.answer&&JSON.stringify(q.opts)===JSON.stringify(r.opts)&&q.src===r.src,'key/options/source drift');
   if(r.readingLong111===1){
    ids.add(r.contentId);changed++;
    ck(!q.readingLong111&&isVerifiedReadingSource(r)&&readingEvidenceFor(r)===readingEvidenceFor(q),'evidence mismatch');
    ck(r.q.split('\\n\\n').length===2,'not two paragraphs');
    const {readingLong111,...trimmed}=r;trimmed.q=q.q;
    ck(JSON.stringify(trimmed)===JSON.stringify(q),'field drift');
    ck(!isVerifiedReadingSource({...r,q:r.q.replace('\\n\\n','\\n\\n변경 ')}),'tampering allowed');
   }else{unchanged++;ck(JSON.stringify(q)===JSON.stringify(r),'non-target drift');if(q.readingLong109===1)oldLong++}
  }
 }
 return {changed,unchanged,oldLong,oldPlans,topics:[...ids]}
})()`,ctx);
assert.equal(result.topics.length,8);assert(result.changed>0&&result.unchanged>0&&result.oldLong>0);console.log('READING111',JSON.stringify(result));
