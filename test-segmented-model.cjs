const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]??null},location:{protocol:'file:'},navigator:{},console,alert(){},crypto:require('node:crypto').webcrypto,TextEncoder,setTimeout,clearTimeout});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','segmented.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const run=x=>vm.runInContext(x,ctx);
(async()=>{
const result=await run(`(async()=>{
 const data={format:'kids-learning-family',version:2,profiles:{primary:{...freshProfile(),profile:'primary',history:Array.from({length:300},()=>({day:'2027-03-01',assigned:'2027-03-01',subject:'수학',unit:'math-add',mode:'daily',ok:true}))},secondary:{...freshProfile(),profile:'secondary',history:null}},auxiliary:[[draftStorageKey('secondary','market'),JSON.stringify({change:'둘째 임시'})]]};
 state=freshProfile();const sunday=buildLearningPlan('2026-12-27'),friday=buildLearningPlan('2027-01-01');
 for(const day of ['2027-03-01','2027-03-02'])data.profiles.primary.records[day]=buildLearningPlan(day);
 const a=await prepareSegmented(data),round=joinSegmented(a.parts,'2026-12-27T00:00:00Z');const same=JSON.stringify(partitionFamily(data))===JSON.stringify(partitionFamily(round));
 const old=JSON.stringify(data);data.profiles.primary.history.push({...data.profiles.primary.history[0],ok:false});data.profiles.primary.records['2027-03-02'].marker='fixture changed';
 const b=await prepareSegmented(data),map=new Map(a.entries.map(e=>[e.key,e.sha])),changed=b.entries.filter(e=>map.get(e.key)!==e.sha).map(e=>e.key);
 let rejected=0;for(const invalid of [[...a.parts,a.parts[0]],a.parts.filter(p=>p.key!=='primary/meta'),a.parts.map(p=>p.key==='primary/history/1'?{...p,key:'primary/history/7'}:p)])try{joinSegmented(invalid,'x')}catch{rejected++}
 return {same,changed,rejected,sunday:sunday.targets.reduce((a,b)=>a+b,0),friday:friday.targets.reduce((a,b)=>a+b,0),source:JSON.parse(old).profiles.primary.history.length,nullHistory:round.profiles.secondary.history===null}
})()`);
assert(result.same&&result.rejected===3&&result.nullHistory&&result.source===300);
assert.equal(result.sunday,15);assert.equal(result.friday,15);
assert.deepEqual(Array.from(result.changed),['primary/day/2027-03-02','primary/history/2']);
console.log('v51 partition model: '+JSON.stringify(result));
})().catch(e=>{console.error(e);process.exitCode=1});
