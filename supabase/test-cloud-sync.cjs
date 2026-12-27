const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const app=path.resolve(process.env.KIDS_APP_ROOT||path.join(__dirname,'..')),nodes={},disk=new Map();
const ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]??null},location:{protocol:'file:'},navigator:{},console,alert(){},crypto:require('node:crypto').webcrypto,TextEncoder,setTimeout,clearTimeout,fetch,URLSearchParams});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','segmented.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(path.join(app,f),'utf8')).join('\n'),ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,'cloud-sync.js'),'utf8'),ctx);
(async()=>{
 const report=await vm.runInContext(`(async()=>{
 const db=new Map(),clone=x=>JSON.parse(JSON.stringify(x));
 function account(id){if(!db.has(id))db.set(id,{head:null,blocks:new Map()});const d=db.get(id);return {
  async head(){return d.head?clone(d.head):null},
  async stage(parts){for(const p of parts){if(await longtermDigest(p.raw)!==p.sha)throw Error('hash');d.blocks.set(segmentBlockKey(p.key,p.sha),p.raw)}return parts.length},
  async block(key,sha){const raw=d.blocks.get(segmentBlockKey(key,sha));if(raw===undefined)throw Error('missing');return raw},
  async commit(expected,manifest){if((d.head?.revision??0)!==expected)throw Error('conflict');if(manifest.some(e=>!d.blocks.has(segmentBlockKey(e.key,e.sha))))throw Error('missing');if(JSON.stringify(d.head?.manifest)===JSON.stringify(manifest))return expected;d.head={revision:expected+1,manifest:clone(manifest),previous_manifest:d.head?.manifest||null,updated_at:new Date().toISOString()};return expected+1}
 }}
 const a=account('synthetic-family-a'),b=account('synthetic-family-b'),data={format:'kids-learning-family',version:2,profiles:{primary:{...freshProfile(),profile:'primary',stars:3},secondary:{...freshProfile(),profile:'secondary',stars:2}},auxiliary:[]};
 const first=await cloudUpload(a,data,0),other=await cloudDownload(b),before=await cloudDownload(a);
 data.profiles.primary.records['2027-03-01']=buildLearningPlan('2027-03-01');data.profiles.primary.stars=4;
 const second=await cloudUpload(a,data,first.revision),sync=await cloudDownload(a),previous=await cloudDownload(a,'previous');
 let stale=false,abort=false,game=false;try{await cloudUpload(a,data,first.revision)}catch(e){stale=String(e).includes('conflict')}
 const oldRevision=second.revision;data.profiles.primary.stars=5;
 try{await cloudUpload(a,data,oldRevision,()=>{throw Error('source changed')})}catch(e){abort=String(e).includes('source changed')}
 try{createKidsCloudTransport('https://utpapfpeyyjfdfzgigej.supabase.co','sb_publishable_test','fixture')}catch(e){game=String(e).includes('game project')}
 const latest=await cloudDownload(a);
 // Parent read-only report, independent account, no auxiliary draft fetch, changed chunks only.
 const c=account('synthetic-family-report'),reportData={format:'kids-learning-family',version:2,profiles:{primary:{...freshProfile(),profile:'primary',stars:8},secondary:{...freshProfile(),profile:'secondary',stars:3}},auxiliary:[['learning-draft-v1:primary:private-fixture',JSON.stringify({answer:'synthetic private draft'})]]};
 await cloudUpload(c,reportData,0);let fetched=[],heads=0;
 const readonly={head:async()=>{heads++;return c.head()},block:async(k,h)=>{fetched.push(k);return c.block(k,h)}};
 const report1=await cloudReadParentReport(readonly),firstFetched=fetched.slice();fetched=[];
 const reportSame=await cloudReadParentReport(readonly,report1);const unchangedReads=fetched.length;
 reportData.profiles.primary.stars=9;reportData.auxiliary[0][1]=JSON.stringify({answer:'new synthetic draft'});await cloudUpload(c,reportData,1);fetched=[];
 const report2=await cloudReadParentReport(readonly,reportSame),changedFetched=fetched.slice();
 let reportRace=false,reportTamper=false;const reportBad=db.get('synthetic-family-report');const oldHead=clone(reportBad.head);let readCount=0;
 const race={head:async()=>{const hd=clone(oldHead);if(++readCount===2)hd.revision++;return hd},block:c.block};
 try{await cloudReadParentReport(race)}catch(e){reportRace=String(e).includes('revision changed')}
 const broken=oldHead.manifest.find(e=>e.key==='primary/meta');reportBad.blocks.set(segmentBlockKey(broken.key,broken.sha),'{}');
 try{await cloudReadParentReport(readonly)}catch(e){reportTamper=String(e).includes('integrity')}
 const reportProof={firstFetched,unchangedReads,changedFetched,first:report1.profiles.primary.stars,latest:report2.profiles.primary.stars,secondary:report2.profiles.secondary.stars,aux:report2.blocks.size===2,race:reportRace,tamper:reportTamper,noEnvelope:!report2.format&&!report2.auxiliary};
 const bad=db.get('synthetic-family-a');const x=bad.head.manifest[0];bad.blocks.set(segmentBlockKey(x.key,x.sha),'{}');let tamper=false;try{await cloudDownload(a)}catch(e){tamper=String(e).includes('integrity')}
 return {initial:first.revision,latest:latest.revision,changed:second.changed,reused:second.reused,isolated:other===null,initialStars:before.data.profiles.primary.stars,currentStars:sync.data.profiles.primary.stars,priorStars:previous.data.profiles.primary.stars,stale,abort,game,tamper,reportProof}
 })()`,ctx);
 assert.equal(report.initial,1);assert.equal(report.latest,2);assert.equal(report.changed,2);assert.equal(report.reused,1);assert.equal(report.initialStars,3);assert.equal(report.priorStars,3);assert.equal(report.currentStars,4);assert(report.isolated&&report.stale&&report.abort&&report.game&&report.tamper);
 console.log('Isolated cloud candidate transport model:',JSON.stringify(report));
 assert.deepEqual(Array.from(report.reportProof.firstFetched),['primary/meta','secondary/meta']);assert.deepEqual(Array.from(report.reportProof.changedFetched),['primary/meta']);assert.equal(report.reportProof.unchangedReads,0);assert.equal(report.reportProof.first,8);assert.equal(report.reportProof.latest,9);assert.equal(report.reportProof.secondary,3);assert(report.reportProof.aux&&report.reportProof.race&&report.reportProof.tamper&&report.reportProof.noEnvelope);console.log('Read-only parent report: no auxiliary blocks, one changed profile block, unchanged zero, verified revision and tamper rejection.');
 const sql=fs.readFileSync(path.join(__dirname,'cloud-schema.sql'),'utf8');assert.match(sql,/enable row level security/g);assert.match(sql,/revoke all on public\.kids_family_heads,public\.kids_family_blocks from public,anon,authenticated/);assert.match(sql,/auth\.uid\(\)/);assert.match(sql,/REVISION_CONFLICT/);assert.match(sql,/extensions\.digest/);
 console.log('SQL design static checks passed; actual Supabase permission and PostgreSQL execution remain unverified.');
})().catch(e=>{console.error(e);process.exitCode=1});
