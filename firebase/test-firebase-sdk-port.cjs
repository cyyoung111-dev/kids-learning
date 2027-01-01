const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const ctx=vm.createContext({console,TextEncoder,crypto});
vm.runInContext(fs.readFileSync('firebase/cloud-transport.js','utf8'),ctx);
(async()=>{const out=await vm.runInContext(`(async()=>{
 const rows=new Map(),auth={currentUser:{uid:'owner'}},db={},clock=new Date('2027-01-01T00:00:00Z'),stamp={toDate:()=>clock};let transactions=0,mutations=0;
 const snapshot=x=>({exists:()=>x!==undefined,data:()=>x});
 const sdk={doc:(d,...segments)=>segments.join('/'),getDocFromServer:async r=>snapshot(rows.get(r)),serverTimestamp:()=>stamp,runTransaction:async(d,fn)=>{transactions++;const writes=[];const result=await fn({get:async r=>snapshot(rows.get(r)),set:(r,v)=>writes.push([r,v])});for(const [r,v] of writes){rows.set(r,v);mutations++}return result}};
 const port=createFirebaseSdkPort148({db,auth,sdk,uid:'owner'}),id='a'.repeat(64),sha='b'.repeat(64),obj={id,kind:'manifest',key:'manifest',sha,parts:1,raw:'[]'};
 await port.createImmutable([obj]);await port.createImmutable([{raw:'[]',sha,parts:1,kind:'manifest',key:'manifest',id}]);if(mutations!==1)throw Error('non-idempotent');
 const head={schema:1,revision:1,current:{id,sha},previous:null,updated_at:'clock is ignored'};
 const saved=await port.compareAndSetHead(null,head);if(saved.updated_at!==clock.toISOString()||saved.revision!==1||mutations!==2)throw Error('server timestamp or CAS');
 let conflict=false,immutable=false,cross=false;
 try{await port.compareAndSetHead(null,head)}catch{conflict=true}
 try{await port.createImmutable([{...obj,raw:'other'}])}catch{immutable=true}
 auth.currentUser.uid='other';try{await port.readHead()}catch{cross=true}
 if(!conflict||!immutable||!cross||mutations!==2)throw Error('guard failure');return {transactions,mutations,serverTimestamp:true,conflict,immutable,cross};
})()`,ctx);assert.equal(out.mutations,2);console.log('FIREBASE_SDK_PORT_MODEL',JSON.stringify(out))})().catch(e=>{console.error(e);process.exitCode=1});
