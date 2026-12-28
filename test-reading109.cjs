const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const tally=vm.runInContext(`(()=>{
 const ck=(a,b)=>{if(!a)throw Error(b)},out={topics:Object.keys(readingExtensions109).length,newQuestions:0,unchangedOld:0,basicUnchanged:0,paragraphs:0,mismatched:0,grade3Lengths:[]};
 const skills=['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기'];
 for(let g=1;g<=6;g++)for(let tier=0;tier<=2;tier++) {
   const pool=readingPool93(g,tier);
   for(const row of pool)for(const skill of skills){
     const plan={version:28,grade:g,levels:{문해력:tier},readingOrder:[row.id,...pool.filter(r=>r!==row).map(r=>r.id)],readingFocus:skill};
     const base=makeQuestion({date:'2027-01-05',subject:'문해력',plan},0),baseline=JSON.stringify(base);
     const q=makeQuestion({date:'2027-01-05',subject:'문해력',plan:{...plan,readingExtension109:true}},0);
     ck(isVerifiedReadingSource(base)&&isVerifiedReadingSource(q),row.id+' source');
     ck(JSON.stringify(base)===baseline,row.id+' base mutated');
     const eligible=g>=2&&tier>=1&&!!readingExtensions109[row.id];
     if(!eligible){ck(JSON.stringify(q)===baseline,row.id+' unexpectedly changed');out.unchangedOld++;if(tier===0)out.basicUnchanged++;continue}
     ck(q.readingLong109===1&&q.q.split('\\n\\n').length===2,row.id+' missing paragraph');
     ck(JSON.stringify(originalReading109(q))===baseline,row.id+' back reconstruction');
     ck(q.answer===base.answer&&JSON.stringify(q.opts)===JSON.stringify(base.opts)&&q.ex===base.ex,row.id+' changed answer');
     ck(readingEvidence106(q)===readingEvidence106(base),row.id+' evidence changed');
     ck(!isVerifiedReadingSource({...q,q:q.q.replace(readingExtensions109[row.id], 'altered')}),row.id+' corrupted paragraph accepted');
     ck(!isVerifiedReadingSource({...q,answer:'altered'}),row.id+' corrupted answer accepted');
     const passage=q.q.slice(0,q.q.lastIndexOf('\\n'));
     ck(passage.length<1200&&passage.split(/(?<=[.!?])\\s+/).length>=5,row.id+' length');
     if(g===3&&tier===1&&skill===skills[0])out.grade3Lengths.push(passage.length);
     out.newQuestions++;out.paragraphs++;
   }
 }
 return out
})()`,ctx);
assert.equal(tally.topics,12);assert.equal(tally.grade3Lengths.length,12);assert.ok(tally.newQuestions>0);assert.ok(tally.basicUnchanged>0);console.log('READING109',JSON.stringify(tally));
