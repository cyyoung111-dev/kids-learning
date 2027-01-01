// Run only against the local demo emulator. Never fall back to production.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto').webcrypto;
const {initializeTestEnvironment,assertFails}=require('@firebase/rules-unit-testing'),sdk=require('firebase/firestore');
const projectId='demo-kids-learning-148';
if(!/^127\.0\.0\.1:\d+$/.test(process.env.FIRESTORE_EMULATOR_HOST||''))throw Error('local emulator required');
const app=path.join(__dirname,'..'),nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]??null},location:{protocol:'file:'},navigator:{},console,alert(){},crypto,TextEncoder,setTimeout,clearTimeout,fetch,URLSearchParams});
for(const f of ['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','segmented.js','questions.js','games.js','parent.js','practice.js','reflection.js','portable-backup.js','app.js','supabase/cloud-sync.js','firebase/cloud-transport.js'])vm.runInContext(fs.readFileSync(path.join(app,f),'utf8'),ctx,{filename:f});
(async()=>{
 const [host,port]=process.env.FIRESTORE_EMULATOR_HOST.split(':');
 const test=await initializeTestEnvironment({projectId,firestore:{host,port:Number(port),rules:fs.readFileSync(path.join(__dirname,'firestore.rules'),'utf8')}});
 try{
  await test.clearFirestore();
  const one=test.authenticatedContext('family-one').firestore(),same=test.authenticatedContext('family-one').firestore(),two=test.authenticatedContext('family-two').firestore(),anon=test.unauthenticatedContext().firestore();
  const auth={currentUser:{uid:'family-one'}};
  // VM-created plain objects have a different prototype from the SDK module.
  // Normalize only those plain maps into the host realm; preserve SDK timestamp
  // sentinels and refs. No data or operation is otherwise changed.
  const hostPlain=v=>Array.isArray(v)?v.map(hostPlain):v&&typeof v==='object'&&v.constructor?.name==='Object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,hostPlain(x)])):v;
  ctx.sdk={...sdk,runTransaction:(db,work)=>sdk.runTransaction(db,tx=>work({get:r=>tx.get(r),set:(r,d)=>tx.set(r,hostPlain(d))}))};ctx.db=one;ctx.auth=auth;ctx.other=two;ctx.same=same;
  const result=await vm.runInContext(`(async()=>{
   const ck=(x,m)=>{if(!x)throw Error(m)},p=createFirebaseSdkPort148({db,auth,sdk,uid:'family-one'}),transport=createFirebaseKidsTransport148(p);
   const t2=createFirebaseKidsTransport148(createFirebaseSdkPort148({db:other,auth:{currentUser:{uid:'family-two'}},sdk,uid:'family-two'}));
   const data={format:'kids-learning-family',version:2,profiles:{primary:{...freshProfile(),profile:'primary',stars:3},secondary:{...freshProfile(),profile:'secondary',stars:1}},auxiliary:[['learning-draft-v1:primary:synthetic',JSON.stringify({answer:'초안'})]]};
   const first=await cloudUpload(transport,data,0);ck(first.revision===1&&await t2.head()===null,'owner isolation');
   const change=JSON.parse(JSON.stringify(data));change.profiles.secondary.stars=4;
   const second=await cloudUpload(transport,change,1),prior=await cloudDownload(transport,'previous');
   ck(second.changed===1&&prior.data.profiles.secondary.stars===1,'prior and incremental save');
   const left=JSON.parse(JSON.stringify(change)),right=JSON.parse(JSON.stringify(change));left.profiles.primary.stars=8;right.profiles.secondary.stars=9;
   const otherDevice=createFirebaseKidsTransport148(createFirebaseSdkPort148({db:same,auth:{currentUser:{uid:'family-one'}},sdk,uid:'family-one'}));
   const race=await Promise.allSettled([cloudUpload(transport,left,2),cloudUpload(otherDevice,right,2)]);
   ck(race.filter(x=>x.status==='fulfilled').length===1&&race.filter(x=>x.status==='rejected').length===1&&(await transport.head()).revision===3,'real concurrent CAS');
   const large=JSON.stringify('가'.repeat(159998)+'😀'+'나'.repeat(180000)),sha=await longtermDigest(large);
   await transport.stage([{key:'large-synthetic',sha,raw:large}]);ck(await transport.block('large-synthetic',sha)===large,'large Unicode chunk');
   const h=await p.readHead();return {first:first.revision,second:second.revision,changed:second.changed,large:true,race:true,current:h.current.id}
  })()`,ctx);
  const ownHead=sdk.doc(one,'families','family-one','sync','head'),ownObject=sdk.doc(one,'families','family-one','objects',result.current);
  const target=(db)=>sdk.doc(db,'families','family-one','sync','head');
  await assertFails(sdk.getDocFromServer(target(two)));await assertFails(sdk.getDocFromServer(target(anon)));
  await assertFails(sdk.getDocFromServer(sdk.doc(two,'families','family-one','objects',result.current)));
  await assertFails(sdk.getDocs(sdk.collection(one,'families','family-one','objects')));
  await assertFails(sdk.updateDoc(ownObject,{sha:'a'.repeat(64)}));await assertFails(sdk.deleteDoc(ownObject));
  await assertFails(sdk.updateDoc(ownHead,{revision:99,updated_at:sdk.serverTimestamp()}));
  await assertFails(sdk.deleteDoc(ownHead));
  await assertFails(sdk.setDoc(sdk.doc(one,'families','family-one','objects','c'.repeat(64)),{id:'c'.repeat(64),kind:'invalid',sha:'d'.repeat(64)}));
  await assertFails(sdk.setDoc(sdk.doc(one,'unrelated','test'),{x:1}));
  assert.equal(result.second,2);
  console.log('FIREBASE_REAL_EMULATOR',JSON.stringify({initial:result.first,second:result.second,incremental:result.changed,large:result.large,race:result.race,denied:10,actualRules:true,actualWebSDK:true,live:false}));
 }finally{await test.cleanup()}
})().catch(e=>{console.error(e);process.exitCode=1});
