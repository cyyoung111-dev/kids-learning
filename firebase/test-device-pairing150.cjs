// Actual Firestore rules on an isolated demo project; no production credentials.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),{execFileSync}=require('node:child_process');
const {initializeTestEnvironment,assertFails,assertSucceeds}=require('@firebase/rules-unit-testing'),sdk=require('firebase/firestore');
if(!/^127\.0\.0\.1:\d+$/.test(process.env.FIRESTORE_EMULATOR_HOST||''))throw Error('local emulator required');
(async()=>{
 const [host,port]=process.env.FIRESTORE_EMULATOR_HOST.split(':');
 const rules=execFileSync(process.execPath,[__dirname+'/prepare-device-rules150.cjs'],{encoding:'utf8',env:{...process.env,KIDS_APPROVED_OWNER_UID:'synthetic-owner'}});
 const t=await initializeTestEnvironment({projectId:'demo-kids-learning-150',firestore:{host,port:Number(port),rules}});
 const auth=(uid,provider)=>t.authenticatedContext(uid,{email_verified:true,firebase:{sign_in_provider:provider,identities:{}}}).firestore();
 const parent=auth('synthetic-owner','google.com'),outsider=auth('outsider','google.com'),child=auth('child-1','anonymous'),unlinked=auth('child-2','anonymous');
 let count=0;const ok=async p=>{try{await assertSucceeds(p);count++}catch(e){console.error('failed at successful assertion',count+1);throw e}},fail=async p=>{await assertFails(p);count++};
 const p=(db,id)=>sdk.doc(db,'devicePairs',id),d=(db,id)=>sdk.doc(db,'families','synthetic-owner','devices',id),head=db=>sdk.doc(db,'families','synthetic-owner','sync','head');
 const hash=crypto.createHash('sha256').update('synthetic').digest('hex');
 try{
  await t.clearFirestore();await ok(sdk.getDocFromServer(head(parent)));await fail(sdk.getDocFromServer(head(child)));await fail(sdk.getDocFromServer(head(outsider)));
  await ok(sdk.getDocFromServer(p(child,'child-1')));await ok(sdk.setDoc(p(child,'child-1'),{hash,createdAt:sdk.serverTimestamp(),status:'pending'}));
  await fail(sdk.getDocFromServer(p(unlinked,'child-1')));await fail(sdk.getDocFromServer(p(outsider,'child-1')));await ok(sdk.getDocFromServer(p(parent,'child-1')));
  await fail(sdk.setDoc(d(child,'child-1'),{active:true,profile:'primary',approvedAt:sdk.serverTimestamp()}));
  await fail(sdk.setDoc(d(parent,'child-1'),{active:true,profile:'primary',approvedAt:sdk.serverTimestamp()}));
  await fail(sdk.updateDoc(p(child,'child-1'),{status:'approved',familyUid:'synthetic-owner'}));
  const approve=async(db,id,profile)=>sdk.runTransaction(db,async tx=>{const snap=await tx.get(p(db,id));await tx.get(d(db,id));tx.set(d(db,id),{active:true,profile,approvedAt:sdk.serverTimestamp()});tx.set(p(db,id),{...snap.data(),status:'approved',familyUid:'synthetic-owner',profile,approvedAt:sdk.serverTimestamp()})});
  await ok(approve(parent,'child-1','secondary'));assert.equal((await sdk.getDocFromServer(p(child,'child-1'))).data().profile,'secondary');
  await ok(sdk.getDocFromServer(d(child,'child-1')));await ok(sdk.getDocFromServer(head(child)));await fail(sdk.getDocFromServer(head(unlinked)));await fail(sdk.getDocs(sdk.collection(child,'families','synthetic-owner','devices')));
  await fail(approve(parent,'child-1','primary'));await fail(sdk.deleteDoc(d(child,'child-1')));await fail(sdk.deleteDoc(d(outsider,'child-1')));
  for(let i=2;i<=5;i++){const id='child-'+i,device=auth(id,'anonymous');await ok(sdk.setDoc(p(device,id),{hash,createdAt:sdk.serverTimestamp(),status:'pending'}));await ok(approve(parent,id,i%2?'primary':'secondary'));await ok(sdk.getDocFromServer(head(device)))}
  await ok(sdk.deleteDoc(d(parent,'child-1')));await fail(sdk.getDocFromServer(head(child)));await ok(sdk.getDocFromServer(head(auth('child-2','anonymous'))));
  await ok(sdk.getDocFromServer(p(child,'child-1')));await ok(sdk.setDoc(p(child,'child-1'),{hash,createdAt:sdk.serverTimestamp(),status:'pending'}));await ok(approve(parent,'child-1','primary'));
  await t.withSecurityRulesDisabled(async c=>sdk.setDoc(p(c.firestore(),'expired'),{hash,createdAt:sdk.Timestamp.fromMillis(Date.now()-700000),status:'pending'}));
  await fail(approve(parent,'expired','primary'));
  console.log('DEVICE_PAIR150_PINNED_OWNER',count+' assertions passed, five devices, exact parent, replay/expiry/revoke; live=false');
 }finally{await t.cleanup()}
})().catch(e=>{console.error(e);process.exitCode=1});
