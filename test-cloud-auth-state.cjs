const assert=require('node:assert/strict'),{readFileSync}=require('node:fs'),vm=require('node:vm');
const code=readFileSync(process.argv[2]||__dirname+'/cloud-auto.js','utf8');
const id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
let clock=1000000,gen=0,headCalls=0,refreshCalls=0,headStatus=200,refreshStatus=200,status='',failStorage=false;
const values=new Map(),localStorage={getItem:k=>values.get(k)??null,setItem(k,v){if(failStorage)throw Error('quota');values.set(k,v)},removeItem:k=>values.delete(k)};
const session=()=>({id,token:'access-'+(++gen),refresh:'refresh-'+gen,expires:clock+300000});
function context(){
 const c=vm.createContext({localStorage,crypto:{randomUUID:()=>String(++gen)},Date:class extends Date{static now(){return clock}},setTimeout:()=>1,clearTimeout(){},
  document:{hidden:false},navigator:{onLine:true,locks:{request:async(n,o,f)=>f({})}},$:()=>null,kidsCloudProject:'https://example.supabase.co',kidsCloudPublicKey:'fixture',
  kidsCloudSession:null,kidsCloudBusy:false,kidsCloudStatus:s=>{status=s},kidsCloudLocal:()=>({x:1}),kidsCloudFingerprint:JSON.stringify,kidsCloudReadBaseline:()=>({revision:1,manifest:[]}),cloudManifest:x=>x,prepareSegmented:async()=>({entries:[]}),cloudReconcile:()=>'identical',cloudSameManifest:()=>true,kidsCloudSetBaseline(){},kidsCloudTransport:()=>({head:async()=>{headCalls++;if(headStatus!==200)throw Object.assign(Error('response'),{status:headStatus});return {revision:1,manifest:[]}}}),fetch:async()=>{refreshCalls++;return {ok:refreshStatus===200,status:refreshStatus,json:async()=>({user:{id},access_token:'new-access',refresh_token:'new-refresh',expires_in:3600})}}});
 vm.runInContext(code,c);return c;
}
(async()=>{
 let c=context(),s=session();c.kidsAutoStore(s);headStatus=401;
 await c.kidsAutoTick();await c.kidsAutoTick();assert.equal(headCalls,1,'revoked access token must stop repeat requests');
 assert(c.kidsAutoAuthPaused());assert.equal(c.kidsAutoDevice().session.token,'');assert.equal(c.kidsAutoDevice().session.refresh,'');assert.equal(c.kidsCloudSession,null);
 c=context();assert(c.kidsAutoAuthPaused());await c.kidsAutoTick();assert.equal(headCalls,1,'pause persisted through reload');
 const prior=c.kidsAutoDevice().generation;headStatus=200;c.kidsAutoStore(session());assert(c.kidsAutoReady());assert.notEqual(c.kidsAutoDevice().generation,prior);
 await c.kidsAutoTick();assert.equal(headCalls,2);
 s=session();s.expires=1;c.kidsAutoStore(s);refreshStatus=400;await c.kidsAutoTick();await c.kidsAutoTick();assert.equal(refreshCalls,1);assert(c.kidsAutoAuthPaused());
 c.kidsAutoStore(session());headStatus=503;let calls=headCalls;await c.kidsAutoTick();await c.kidsAutoTick();assert.equal(headCalls,calls+1);assert(c.kidsAutoReady());
 clock+=45001;await c.kidsAutoTick();assert.equal(headCalls,calls+2);clock+=45001;await c.kidsAutoTick();assert.equal(headCalls,calls+2);
 clock+=45001;headStatus=200;await c.kidsAutoTick();assert.equal(headCalls,calls+3);
 // Stale failure must not invalidate a newer account/session.
 let old=c.kidsAutoDevice();c.kidsAutoStore(session());assert.equal(c.kidsAutoPauseAuth(old),false);assert(c.kidsAutoReady());
 // In-memory suppression is retained if browser refuses the pause write.
 failStorage=true;headStatus=401;calls=headCalls;await c.kidsAutoTick();await c.kidsAutoTick();assert.equal(headCalls,calls+1);assert(c.kidsAutoAuthPaused());failStorage=false;
 c.kidsAutoStore(session());assert(c.kidsAutoReady());c.kidsAutoForget();assert(!c.kidsAutoDevice());
 console.log('Auth state: revoked/refresh pause, reload, re-login, 45s/90s backoff, stale session and local quota failure passed.');
})().catch(e=>{console.error(e);process.exitCode=1})
