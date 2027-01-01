// Inactive candidate. Reuses the existing cloudUpload/cloudDownload contract.
// No SDK import, credentials, network action, or storage mutation until a caller
// explicitly supplies an authenticated same-family port.
const kidsFirebaseChunkChars148=160000; // <= 480 KiB UTF-8, below Firestore 1 MiB document size
const kidsFirebaseMaxParts148=64; // bounded logical object size; oversized values fail before staging
const kidsFirebaseHex148=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const kidsFirebaseEqual148=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function kidsFirebaseSplit148(raw){
 if(typeof raw!=='string'||new TextEncoder().encode(raw).length>4000000||new TextEncoder().encode(JSON.stringify(raw)).length>7000000)throw Error('invalid or oversized immutable object');
 const rows=[];for(let start=0;start<raw.length;){let end=Math.min(raw.length,start+kidsFirebaseChunkChars148);
  // Never split a surrogate pair; Firestore transports valid UTF-8 strings.
  if(end<raw.length&&raw.charCodeAt(end-1)>=0xd800&&raw.charCodeAt(end-1)<=0xdbff)end--;
  rows.push(raw.slice(start,end));start=end
 }
 if(!rows.length)rows.push('');
 if(rows.length>kidsFirebaseMaxParts148)throw Error('object exceeds bounded capacity');
 return rows
}
async function kidsFirebaseObject148(kind,key,raw,digest=longtermDigest){
 if(!['block','manifest'].includes(kind)||typeof key!=='string'||key.length<1||key.length>400)throw Error('invalid immutable key');
 const sha=await digest(raw),id=await digest(JSON.stringify([kind,key,sha])),rows=kidsFirebaseSplit148(raw);
 if(!kidsFirebaseHex148(sha)||!kidsFirebaseHex148(id))throw Error('invalid digest');
 const base={id,kind,key,sha,parts:rows.length};
 if(rows.length===1)return {ref:{id,sha},docs:[{...base,raw:rows[0]}]};
 const chunks=await Promise.all(rows.map(async (part,index)=>({id:await digest(JSON.stringify([id,index])),kind:'chunk',parent:id,index,sha:await digest(part),raw:part})));
 return {ref:{id,sha},docs:[base,...chunks]}
}
function createFirebaseKidsTransport148(port,digest=longtermDigest){
 if(!port||['readHead','readObject','createImmutable','compareAndSetHead'].some(k=>typeof port[k]!=='function'))throw Error('invalid Firebase port');
 const manifests=new Map(),staged=new Set();
 const validRef=r=>r&&kidsFirebaseHex148(r.id)&&kidsFirebaseHex148(r.sha)&&Object.keys(r).length===2;
 const sameRef=(a,b)=>a===null&&b===null||!!a&&!!b&&a.id===b.id&&a.sha===b.sha;
 async function read(kind,key,ref){
  if(!validRef(ref)||await digest(JSON.stringify([kind,key,ref.sha]))!==ref.id)throw Error('object reference mismatch');
  const base=await port.readObject(ref.id);
  if(!base||base.id!==ref.id||base.kind!==kind||base.key!==key||base.sha!==ref.sha||!Number.isSafeInteger(base.parts)||base.parts<1||base.parts>kidsFirebaseMaxParts148)throw Error('immutable object missing');
  let raw='';
  if(base.parts===1){if(typeof base.raw!=='string'||base.raw.length>kidsFirebaseChunkChars148)throw Error('invalid inline object');raw=base.raw}
  else{
   for(let i=0;i<base.parts;i+=6){const page=await Promise.all(Array.from({length:Math.min(6,base.parts-i)},async (_,j)=>{
    const index=i+j,id=await digest(JSON.stringify([ref.id,index])),p=await port.readObject(id);
    if(!p||p.id!==id||p.kind!=='chunk'||p.parent!==ref.id||p.index!==index||typeof p.raw!=='string'||p.raw.length>kidsFirebaseChunkChars148||await digest(p.raw)!==p.sha)throw Error('chunk integrity mismatch');
    return p.raw
   }));raw+=page.join('')}
  }
  if(await digest(raw)!==ref.sha)throw Error('immutable object integrity mismatch');return raw
 }
 function assertHead(h){
  if(h===null)return;
  if(!h||h.schema!==1||!Number.isSafeInteger(h.revision)||h.revision<1||!validRef(h.current)||h.previous!==null&&!validRef(h.previous)||h.revision===1&&h.previous!==null||h.revision>1&&h.previous===null||!Number.isFinite(Date.parse(h.updated_at)))throw Error('invalid Firebase head')
 }
 async function manifest(ref){
  if(ref===null)return null;
  const hit=manifests.get(ref.id);if(hit&&hit.sha===ref.sha)return hit.entries.map(x=>({...x}));
  const entries=cloudManifest(JSON.parse(await read('manifest','manifest',ref)));
  if(!entries.some(x=>x.key==='primary/meta')||!entries.some(x=>x.key==='secondary/meta'))throw Error('missing family profiles');
  // Small per-operation cache. Immutable docs disallow client update/delete;
  // head is always obtained from the server, never an offline cache.
  if(manifests.size>=4)manifests.delete(manifests.keys().next().value);
  manifests.set(ref.id,{sha:ref.sha,entries});return entries.map(x=>({...x}))
 }
 async function head(){
  const h=await port.readHead();assertHead(h);if(!h)return null;
  const [current,previous]=await Promise.all([manifest(h.current),manifest(h.previous)]);
  return {revision:h.revision,manifest:current,previous_manifest:previous,updated_at:h.updated_at}
 }
 async function stage(parts){
  if(!Array.isArray(parts)||parts.length<1||parts.length>32)throw Error('invalid stage batch');
  const ready=await Promise.all(parts.map(async p=>{
   if(!p||!kidsFirebaseHex148(p.sha)||typeof p.raw!=='string'||await digest(p.raw)!==p.sha)throw Error('stage block hash mismatch');
   JSON.parse(p.raw);return {p,o:await kidsFirebaseObject148('block',p.key,p.raw,digest)}
  }));
  if(new Set(ready.map(x=>x.o.ref.id)).size!==ready.length)throw Error('duplicate stage reference');
  // Each logical object is immutable and atomic; bounded transactions avoid
  // the 10 MiB request limit even when a large family backup contains chunks.
  // Completed, unreferenced staged objects are safe after interruption.
  let batch=[],batchBytes=0,proofs=[];
  const flush=async()=>{if(!batch.length)return;await port.createImmutable(batch);proofs.forEach(k=>staged.add(k));batch=[];proofs=[];batchBytes=0};
  for(const {p,o} of ready){
   const bytes=new TextEncoder().encode(JSON.stringify(o.docs)).length;
   if(bytes>7500000)throw Error('immutable transaction too large');
   if(batch.length+o.docs.length>kidsFirebaseMaxParts148+1||batchBytes+bytes>7500000)await flush();
   batch.push(...o.docs);batchBytes+=bytes;proofs.push(segmentBlockKey(p.key,p.sha))
  }await flush()
  return ready.length
 }
 async function commit(expected,entries){
  if(!Number.isSafeInteger(expected)||expected<0)throw Error('invalid revision');
  const next=cloudManifest(entries);if(!next.some(x=>x.key==='primary/meta')||!next.some(x=>x.key==='secondary/meta'))throw Error('missing family profiles');
  const h=await port.readHead();assertHead(h);if((h?.revision??0)!==expected)throw Error('cloud revision conflict');
  const [prior,prev]=await Promise.all([manifest(h?.current??null),manifest(h?.previous??null)]);
  if(prior&&kidsFirebaseEqual148(prior,next))return expected;
  const old=new Set([...(prior||[]),...(prev||[])].map(e=>segmentBlockKey(e.key,e.sha)));
  // New references must have been successfully staged by this exact transport.
  // Existing unchanged references carry forward only from immutable manifests.
  if(next.some(e=>!old.has(segmentBlockKey(e.key,e.sha))&&!staged.has(segmentBlockKey(e.key,e.sha))))throw Error('unverified new block');
  const o=await kidsFirebaseObject148('manifest','manifest',JSON.stringify(next),digest);
  await port.createImmutable(o.docs);
  // CAS is one server transaction. No change if another device advanced first.
  const saved=await port.compareAndSetHead(h?{revision:h.revision,current:h.current,previous:h.previous}:null,{schema:1,revision:expected+1,current:o.ref,previous:h?.current??null,updated_at:new Date().toISOString()});
  assertHead(saved);if(saved.revision!==expected+1||!sameRef(saved.current,o.ref)||!sameRef(saved.previous,h?.current??null))throw Error('Firebase commit unverified');
  return saved.revision
 }
 return {head,stage,commit,block:async(key,sha)=>read('block',key,{id:await digest(JSON.stringify(['block',key,sha])),sha})}
}
// Modular Web SDK port. Use getDocFromServer, never cached Firestore reads,
// and verify auth before each operation. The SDK is injected and not loaded by
// the normal offline app. No service-account/admin credentials in the browser.
function createFirebaseSdkPort148({db,auth,sdk,uid,familyUid=uid}){
 if(typeof uid!=='string'||!uid||uid.includes('/')||typeof familyUid!=='string'||!familyUid||familyUid.includes('/')||!sdk||['doc','getDocFromServer','runTransaction','serverTimestamp'].some(k=>typeof sdk[k]!=='function'))throw Error('invalid Firebase SDK port');
 const check=()=>{if(auth?.currentUser?.uid!==uid)throw Error('family session changed')};
 const ref=(collection,id)=>sdk.doc(db,'families',familyUid,collection,id),headRef=()=>ref('sync','head'),objectRef=id=>{if(!kidsFirebaseHex148(id))throw Error('invalid object ID');return ref('objects',id)};
 const data=s=>s.exists()?s.data():null;
 async function get(r){check();const v=data(await sdk.getDocFromServer(r));check();return v}
 const readHead=async()=>{const h=await get(headRef());if(!h)return null;if(!h.updated_at||typeof h.updated_at.toDate!=='function')throw Error('invalid server timestamp');return {...h,updated_at:h.updated_at.toDate().toISOString()}};
 return {
  readHead,readObject:id=>get(objectRef(id)),
  createImmutable:async docs=>{
   check();if(!Array.isArray(docs)||!docs.length||docs.length>kidsFirebaseMaxParts148+1)throw Error('invalid immutable batch');
   // SDK transaction retries naturally after contention; same content is a
   // no-op, and different content under the same ID fails closed.
   await sdk.runTransaction(db,async tx=>{
    check();const refs=docs.map(d=>objectRef(d.id)),old=await Promise.all(refs.map(r=>tx.get(r)));check();
    docs.forEach((d,i)=>{const existing=data(old[i]);if(existing===null)tx.set(refs[i],d);else if(Object.keys(existing).length!==Object.keys(d).length||!Object.keys(d).every(k=>kidsFirebaseEqual148(existing[k],d[k])))throw Error('immutable object conflict')})
   });check()
  },
  compareAndSetHead:async(expected,next)=>{
   check();await sdk.runTransaction(db,async tx=>{
    const r=headRef(),s=data(await tx.get(r)),object=data(await tx.get(objectRef(next.current.id)));check();
    const binding=s?{revision:s.revision,current:s.current,previous:s.previous}:null;
    // Firestore map key ordering isn't guaranteed by the SDK.
    const same=expected===null?binding===null:!!binding&&binding.revision===expected.revision&&binding.current?.id===expected.current.id&&binding.current?.sha===expected.current.sha&&
     (binding.previous===null&&expected.previous===null||binding.previous?.id===expected.previous?.id&&binding.previous?.sha===expected.previous?.sha);
    if(!same||!object||object.kind!=='manifest'||object.sha!==next.current.sha)throw Error('cloud revision conflict');
    tx.set(r,{...next,updated_at:sdk.serverTimestamp()})
   });check();return readHead()
  }
 }
}
