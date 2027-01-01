const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const app=path.join(__dirname,'..'),nodes={},disk=new Map();
const ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]??null},location:{protocol:'file:'},navigator:{},console,alert(){},crypto:require('node:crypto').webcrypto,TextEncoder,setTimeout,clearTimeout,fetch,URLSearchParams});
for(const f of ['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','segmented.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js','supabase/cloud-sync.js','supabase/cloud-reconcile.js','firebase/cloud-transport.js','portable-backup.js','firebase/web-auth.js'])vm.runInContext(fs.readFileSync(path.join(app,f),'utf8'),ctx,{filename:f});
(async()=>{
 const result=await vm.runInContext(`(async()=>{
 const check=(x,m)=>{if(!x)throw Error(m)},clone=x=>JSON.parse(JSON.stringify(x)),db=new Map(),fail=async(fn,m)=>{let failed=false;try{await fn()}catch{failed=true}check(failed,m)};
 function model(id){
  if(!db.has(id))db.set(id,{head:null,objects:new Map(),reads:0,writes:0,headWrites:0});const d=db.get(id);
  return {d,async readHead(){d.reads++;return clone(d.head)},async readObject(id){d.reads++;return clone(d.objects.get(id)??null)},
   async createImmutable(docs){for(const x of docs){const old=d.objects.get(x.id);if(old&&JSON.stringify(old)!==JSON.stringify(x))throw Error('immutable collision')}for(const x of docs)if(!d.objects.has(x.id)){d.objects.set(x.id,clone(x));d.writes++}},
   async compareAndSetHead(expected,next){const before=d.head?{revision:d.head.revision,current:d.head.current,previous:d.head.previous}:null;if(JSON.stringify(before)!==JSON.stringify(expected))throw Error('stale');if(!d.objects.has(next.current.id))throw Error('missing manifest');d.head=clone(next);d.headWrites++;return clone(d.head)}}
 }
 const family={format:'kids-learning-family',version:2,profiles:{primary:{...freshProfile(),profile:'primary',stars:4},secondary:{...freshProfile(),profile:'secondary',stars:2}},auxiliary:[['learning-draft-v1:primary:synthetic',JSON.stringify({answer:'초안'})]]};
 const p=model('family-a'),a=createFirebaseKidsTransport148(p),other=createFirebaseKidsTransport148(model('family-b'));
 const start=await cloudUpload(a,family,0);check(start.revision===1&&await other.head()===null,'initial/isolation');
 const read=await cloudDownload(a);check(JSON.stringify(partitionFamily(read.data))===JSON.stringify(partitionFamily(family)),'roundtrip');
 const firstWrites=p.d.writes,again=await cloudUpload(a,family,1);check(again.revision===1&&p.d.writes===firstWrites&&p.d.headWrites===1,'no-change writes');
 const updated=clone(family);updated.profiles.secondary.stars=7;const second=await cloudUpload(a,updated,1);
 const current=await cloudDownload(a),previous=await cloudDownload(a,'previous');check(second.revision===2&&second.changed===1&&current.data.profiles.secondary.stars===7&&previous.data.profiles.secondary.stars===2,'changed only/previous');
 await fail(()=>cloudUpload(a,family,1),'stale revision');await fail(()=>a.commit(2,[...current.manifest,{key:'primary/day/2027-01-01',sha:'a'.repeat(64)}]),'unknown block');
 const report=await cloudReadParentReport(a);check(report.profiles.secondary.stars===7&&report.blocks.size===2,'parent-only report excludes draft');
 const interrupted=clone(updated);interrupted.profiles.primary.stars=9;const beforeAbort=p.d.head.revision;
 const block=(await prepareSegmented(interrupted)).parts.find(x=>x.key==='primary/meta');const stagedCount=await a.stage([{key:block.key,sha:block.sha,raw:block.raw}]);check(stagedCount===1&&p.d.head.revision===beforeAbort,'stage alone does not publish');
 const afterStage=p.d.writes;await a.stage([{key:block.key,sha:block.sha,raw:block.raw}]);check(afterStage===p.d.writes,'same ID retry');
 await fail(()=>a.stage([{key:block.key,sha:'0'.repeat(64),raw:block.raw}]),'wrong digest');
 // Simulate two independently started clients racing the same expected head.
 const racingA=createFirebaseKidsTransport148(p),racingB=createFirebaseKidsTransport148(p),right=clone(updated);right.profiles.secondary.stars=8;
 const results=await Promise.allSettled([cloudUpload(racingA,interrupted,2),cloudUpload(racingB,right,2)]);
 check(results.filter(v=>v.status==='fulfilled').length===1&&results.filter(v=>v.status==='rejected').length===1&&p.d.head.revision===3,'CAS concurrent update');
 const big=JSON.stringify('가'.repeat(159998)+'😀'+'나'.repeat(170000)),sha=await longtermDigest(big),large={key:'primary/synthetic',sha,raw:big};
 await a.stage([large]);check(await a.block(large.key,large.sha)===big,'chunk/surrogate roundtrip');
 const id=await longtermDigest(JSON.stringify(['block',large.key,large.sha])),chunkId=await longtermDigest(JSON.stringify([id,1]));const saved=p.d.objects.get(chunkId);p.d.objects.set(chunkId,{...saved,raw:'broken'});await fail(()=>a.block(large.key,large.sha),'tamper detected');p.d.objects.set(chunkId,saved);
 const exportedAt='2027-01-01T00:00:00.000Z',laterAt='2027-01-01T01:00:00.000Z';
 const backup=await makePortableFamily148({...family,createdAt:exportedAt}),verifiedBackup=await verifyPortableFamily148(backup),laterBackup=await makePortableFamily148({...family,createdAt:laterAt});check(verifiedBackup.verified===true&&validFamily(backup)&&backup.createdAt===exportedAt&&verifiedBackup.data.createdAt===exportedAt,'old-format backup proof and timestamp');
 check(laterBackup.createdAt===laterAt&&laterBackup.integrity148.sha256===backup.integrity148.sha256,'timestamps do not invalidate identical family content');
 check(Number.isFinite(Date.parse((await makePortableFamily148(family)).createdAt)),'timestamp for previously undated family');
 const bad=clone(backup);bad.profiles.primary.stars++;await fail(()=>verifyPortableFamily148(bad),'backup tamper');
 check((await verifyPortableFamily148(family)).legacy,'legacy backup');
 check((await planBackupRecovery148({backup,target:null})).status==='READY_FOR_EXPLICIT_RECOVERY'&&(await planBackupRecovery148({backup,target:family})).status==='HOLD_NONEMPTY_TARGET'&&(await planBackupRecovery148({backup:family,target:null})).status==='HOLD_UNVERIFIED_BACKUP','disaster recovery plan');
 for(const [legacy,target,status] of [[undefined,null,'HOLD_UNKNOWN_SOURCE'],[family,undefined,'HOLD_UNKNOWN_SOURCE'],[updated,null,'HOLD_SOURCE_CONFLICT'],[family,updated,'HOLD_TARGET_CONFLICT'],[family,family,'ALREADY_MATCHED'],[null,null,'READY_FOR_EXPLICIT_TRANSFER']]){
  const plan=await planFamilyMigration148({local:family,legacy,target});check(plan.status===status&&!plan.activationAuthorized&&plan.readOnly&&plan.backups.local.integrity148.sha256,'migration guard '+status)
 }
 // Simulated outage: backup & local primary record remain independent.
 const off=createFirebaseKidsTransport148({...p,readHead:async()=>{throw Error('offline')}});
 await fail(()=>cloudDownload(off),'offline not empty');check((await verifyPortableFamily148(await makePortableFamily148(family))).verified,'offline local backup');
 // Auth binding is provider+project+UID; no credentials persisted by app.
 const auth={currentUser:null},sessionEvents=[];
 const sdk={GoogleAuthProvider:class{},inMemoryPersistence:'volatile',browserLocalPersistence:'device',setPersistence:async(_,v)=>sessionEvents.push(v),signInWithPopup:async()=>{auth.currentUser={uid:'synthetic-google'};return {user:auth.currentUser}},signOut:async()=>{auth.currentUser=null},onAuthStateChanged:()=>()=>{}};
 const login=createFirebaseGoogleAuth148({auth,sdk,projectId:'synthetic-family'});await fail(()=>login.login({}),'parent gesture');await fail(()=>login.prepare({remember:true}),'device consent');await login.prepare({remember:false});
 const subject=await login.login({parentGesture:true});check(subject.uid==='synthetic-google'&&sessionEvents[0]==='volatile'&&!('token'in subject),'minimal google session');
 check(firebaseBaselineKey148(subject)!==firebaseBaselineKey148({...subject,projectId:'synthetic-other'}),'provider project isolation');await login.logout({parentGesture:true});check(login.subject()===null,'logout');
 return {initial:start.revision,noChange:again.changed,changed:second.changed,reused:second.reused,race:true,previous:true,isolated:true,chunkRoundtrip:true,tamper:true,portable:true,outage:true,transferGuards:6,auth:true,headWrites:p.d.headWrites}
 })()`,ctx);
 assert.equal(result.initial,1);assert.equal(result.changed,1);assert.equal(result.noChange,0);console.log('FIREBASE_CANDIDATE148',JSON.stringify(result));
 // Syntax shape only; actual deployed/emulator rule authorization is a distinct gate.
 const rules=fs.readFileSync(path.join(__dirname,'firestore.rules'),'utf8');assert.match(rules,/request.auth.uid == uid/);assert.match(rules,/allow list, update, delete: if false/);assert.match(rules,/request.resource.data.previous == resource.data.current/);assert.match(rules,/allow read, write: if false/);
 console.log('RULES_STATIC_ONLY no live or emulator credentials used');
})().catch(e=>{console.error(e);process.exitCode=1});
