const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]??null},location:{protocol:'file:'},navigator:{},console,alert:()=>{},crypto:require('node:crypto').webcrypto,TextEncoder,URLSearchParams,AbortSignal,setTimeout,clearTimeout});
const files=['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','segmented.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js','supabase/cloud-sync.js','supabase/cloud-reconcile.js','supabase/cloud-owner-merge.js','portable-backup.js','family-link155.js','cloud-family.js'];
vm.runInContext(files.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n'),ctx);
(async()=>{const result=await vm.runInContext(`(async()=>{
 const mk=(n,draft)=>({format:'kids-learning-family',version:2,profiles:{primary:{...freshProfile(),profile:'primary',stars:n},secondary:{...freshProfile(),profile:'secondary',stars:n+1}},auxiliary:[['learning-draft-v1:primary:fixture',JSON.stringify({answer:draft+' p'})],['learning-draft-v1:secondary:fixture',JSON.stringify({answer:draft+' s'})]]});
 const a=mk(10,'tablet1'),b=mk(20,'tablet2'),p=mk(30,'phone');
 a.profiles.primary.records['2026-12-29']={targets:[1,0,0],answers:{'문해력:0':{first:true,last:true,actual:'2026-12-29'}}};
 a.profiles.primary.records['2027-01-02']={targets:[1,0,0],answers:{}};
 a.profiles.primary.allowance={goal:0,entries:[{type:allowanceTypes[0],amount:100,day:'2027-01-02',note:''}]};
 b.profiles.primary.records['2026-12-31']={targets:[1,0,0],answers:{'문해력:0':{first:true,last:true,actual:'2026-12-31'}}};
 p.profiles.primary.records['2027-01-01']={targets:[1,0,0],answers:{'문해력:0':{first:true,last:true,actual:'2027-01-01'}}};
 if(![a,b,p].every(validFamily))throw Error('fixture');
 const raw=JSON.stringify([a,b,p]),views=kids156Compare([a,b,p]);
 if(views.primary[0].facts.latest!=='2026-12-29'||views.primary[0].facts.planned!==2||views.primary[0].facts.allowanceLatest!=='2027-01-02'||views.primary[0].facts.learning!==1)throw Error('date contamination');
 if(views.primary[1].facts.latest!=='2026-12-31'||views.primary[2].facts.latest!=='2027-01-01')throw Error('cross comparison');
 let refused=false;try{kids156Combine([a,b,p],{primary:0})}catch{refused=true}if(!refused)throw Error('implicit pick');
 const merged=kids156Combine([a,b,p],{primary:2,secondary:0});
 if(JSON.stringify(merged.profiles.primary)!==JSON.stringify(p.profiles.primary)||JSON.stringify(merged.profiles.secondary)!==JSON.stringify(a.profiles.secondary)||merged.auxiliary.map(x=>JSON.parse(x[1]).answer).join()!=='phone p,tablet1 s'||JSON.stringify([a,b,p])!==raw)throw Error('selected ownership');
 const proof=await makePortableFamily148(merged),checked=await verifyPortableFamily148(proof);if(!checked.verified||JSON.stringify(partitionFamily(checked.data))!==JSON.stringify(partitionFamily(merged)))throw Error('verified selection');
 const d=kids156Difference(views.primary[0],views.primary[2]);if(d.same||d.missing<1||d.aux!==1)throw Error('difference');
 if(kids156RecordLabel({},'same',true,null)!=='마지막 검증본과 일치'||!kids156RecordLabel({},'different',true,null).includes('미전송 가능')||kids156RecordLabel({},'checking',true,null).includes('일치')||!kids156RecordLabel(null,null,true,{headVerified:true,hasHead:true}).includes('서버 저장 확인'))throw Error('record status');
 if(kids156AutoLabel({},true,false,'conflict',false)!=='기록 비교 필요'||kids156AutoLabel({},true,true,'verified',false)!=='로그인 필요'||kids156AutoLabel({},true,false,'verified',true)!=='동기화 확인 중'||kids156AutoLabel(null,true,false,'verified',false)!=='꺼짐')throw Error('auto status');
 return {date:'2026-12-29',explicit:true,sources:3,wholeProfile:true,aux:true,proof:true,unchanged:true,state:true}
 })()`,ctx);
 assert.deepEqual(JSON.parse(JSON.stringify(result)),{date:'2026-12-29',explicit:true,sources:3,wholeProfile:true,aux:true,proof:true,unchanged:true,state:true});console.log('FAMILY156_MODEL',result);
})().catch(e=>{console.error(e);process.exitCode=1});
