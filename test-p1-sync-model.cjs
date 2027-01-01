// Synthetic P1-11/12 model. Real IDB and rendered controls are separately
// exercised in test-cloud-browser.cjs in the runner's Chromium.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const disk=new Map(),nodes={},archive=new Map();let confirmChoice=true,archiveFail=false,reloadCount=0,revokes=[];
const ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]??null},location:{protocol:'file:',reload(){reloadCount++}},navigator:{},console,alert(){},confirm(){return confirmChoice},crypto:require('node:crypto').webcrypto,TextEncoder,URLSearchParams,AbortSignal,setTimeout,clearTimeout});
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','segmented.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js','supabase/cloud-sync.js','supabase/cloud-reconcile.js','cloud-family.js'].map(read).join('\n'),ctx);
// A minimal async IDB fixture models the longterm store's add/get/transaction
// contract; it is intentionally not represented as actual browser IDB.
ctx.longtermOpen=async()=>({close(){},transaction(){
 const tx={},request=(work)=>{const req={};setTimeout(()=>{try{req.result=work();req.onsuccess?.();setTimeout(()=>tx.oncomplete?.(),0)}catch(err){req.error=err;tx.error=err;req.onerror?.();tx.onabort?.()}},0);return req};
 tx.objectStore=()=>({add(r,k){return request(()=>{if(archiveFail||archive.has(k))throw Error('fixture quota');archive.set(k,structuredClone(r));return k})},get(k){return request(()=>structuredClone(archive.get(k)))},getAllKeys(){return request(()=>[...archive.keys()])}});return tx;
}});
const run=s=>vm.runInContext(s,ctx);
(async()=>{
 const setup=await run(`(async()=>{
 const clone=x=>JSON.parse(JSON.stringify(x));let head=null,blocks=new Map(),commitCount=0;
 const t={head:async()=>head?clone(head):null,block:async(k,s)=>{const raw=blocks.get(segmentBlockKey(k,s));if(raw===undefined)throw Error('missing');return raw},stage:async(parts)=>{for(const p of parts){if(await longtermDigest(p.raw)!==p.sha)throw Error('hash');blocks.set(segmentBlockKey(p.key,p.sha),p.raw)}return parts.length},commit:async(rev,m)=>{if((head?.revision??0)!==rev)throw Error('revision conflict');commitCount++;head={revision:rev+1,manifest:clone(m),previous_manifest:head?.manifest||null,updated_at:new Date().toISOString()};return head.revision}};
 globalThis.fixtureT=t;globalThis.fixtureCommit=()=>commitCount;
 kidsCloudTransport=()=>t;globalThis.kidsAutoNoOtherTab=async()=>true;
 const family=n=>({format:'kids-learning-family',version:2,profiles:{primary:{...freshProfile(),profile:'primary',stars:n},secondary:{...freshProfile(),profile:'secondary',stars:3}},auxiliary:[['learning-draft-v1:primary:fixture',JSON.stringify({answer:'draft-'+n})]]});
 globalThis.fixtureFamily=family;const common=family(7);replaceFamily(common);activeProfile='primary';state=loadProfile('primary');
 const first=await cloudUpload(t,common,0);kidsCloudSession={id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',token:'fixture-access',refresh:'fixture-refresh',expires:Date.now()+300000};kidsCloudSetBaseline(kidsCloudSession.id,first.revision,cloudManifest((await prepareSegmented(common)).entries));
 await cloudUpload(t,family(10),first.revision);state.stars=11;persistProfile(activeProfile,state);writeDraft('primary','fixture',{answer:'local-draft'});parentMode=true;showCloudConflict(true)
 return {baseline:kidsCloudReadBaseline(kidsCloudSession.id).revision,local:state.stars,remote:(await cloudDownload(t)).data.profiles.primary.stars}
 })()`);
 assert.deepEqual(JSON.parse(JSON.stringify(setup)),{baseline:1,local:11,remote:10});
 // UX distinction uses the existing reconcile outcome, not a new inference.
 assert.match(run("kidsCloudConflictCopy146('initial_conflict').title"),/처음 비교/);
 assert.match(run("kidsCloudConflictCopy146('initial_conflict').help"),/공통 기준이 없어/);
 assert.match(run("kidsCloudConflictCopy146('conflict').title"),/모두 변경/);
 assert.match(run("kidsCloudConflictCopy146('conflict').help"),/복구본 저장·재조회/);
 // Both copies are presentation-only; model state, revision, PIN and archive stay exact.
 const branchRaw=JSON.stringify(run('partitionFamily(familyBackupLatest())'));
 run("showCloudConflict(true,'initial_conflict')");
 assert.equal(JSON.stringify(run('partitionFamily(familyBackupLatest())')),branchRaw);assert.equal(run('fixtureCommit()'),2);assert.equal(archive.size,0);
 run("showCloudConflict(true,'conflict')");
 // The report's period filters intentionally differ: previous assignment
 // answered today is in actual activity, never fabricated as a new plan.
 const basis=run(`(()=>{const p={records:{'2026-12-20':{targets:[1,0,0],answers:{'문해력:0':{first:true,last:true,actual:'2026-12-30'}}}},history:[{day:'2026-12-30',assigned:'2026-12-20',mode:'daily',subject:'문해력',unit:'literacy',ok:true}]};return {summary:learningSummary(p.records,'2026-12-24','2026-12-30'),activity:parentStudyActivity92(p,'2026-12-24','2026-12-30'),html:reportSummary131(p,'2026-12-24','2026-12-30')}})()`);
 assert.equal(basis.summary.planned,0);assert.equal(basis.summary.attempted,0);assert.equal(basis.activity.days,1);
 assert.match(basis.html,/실제 학습일[\s\S]*제출일/);assert.match(basis.html,/아직 배정 없음/);assert.match(basis.html,/아직 미측정/);assert.match(basis.html,/실제 학습 흐름 <span>1회/);assert.match(basis.html,/배정 통계는 배정일, 실제 학습은 제출일 기준/);
 const preschoolReport=run(`cloudParentProfileMarkup({...freshProfile(),config:{...freshProfile().config,entryYear:2028}},'secondary',7,'2026-12-30','server')`);
 assert.match(preschoolReport,/집계 기간 · 2026-12-24 ~ 2026-12-30 \(KST\)/);
 const localReport=run(`cloudParentProfileMarkup({...freshProfile(),config:{...freshProfile().config,entryYear:2028}},'secondary',7,'2026-12-30','local')`);
 assert(!localReport.includes('report-range146'),'local dashboard already has the date range above this markup');
 
 
 confirmChoice=false;await run("kidsCloudResolveConflict('local')");assert.equal(run('fixtureCommit()'),2);assert.equal(archive.size,0);
 confirmChoice=true;archiveFail=true;await run("kidsCloudResolveConflict('local')");assert.equal(run('fixtureCommit()'),2);assert.equal(archive.size,0);archiveFail=false;
 // The fourth head is the check after parent consent and before archive.
 await run(`(async()=>{const real=fixtureT;let n=0;kidsCloudTransport=()=>({...real,head:async()=>{const h=await real.head();return ++n===4?{...h,revision:h.revision+1}:h}});await kidsCloudResolveConflict('local');kidsCloudTransport=()=>real})()`);
 assert.equal(run('fixtureCommit()'),2);assert.equal(archive.size,0);
 await run("kidsCloudResolveConflict('local')");assert.equal(run('fixtureCommit()'),3);assert.equal(archive.size,1);
 const localKey=[...archive.keys()][0],pair=await run('cloudConflictRecord('+JSON.stringify(localKey)+')');
 assert.equal(pair.local.profiles.primary.stars,11);assert.equal(pair.server.profiles.primary.stars,10);assert.equal(JSON.parse(pair.local.auxiliary[0][1]).answer,'local-draft');assert.equal(JSON.parse(pair.server.auxiliary[0][1]).answer,'draft-10');
 assert.equal((await run('cloudDownload(fixtureT)')).data.profiles.primary.stars,11);
 assert.equal(run('kidsCloudReadBaseline(kidsCloudSession.id).revision'),3);
 // Tampering with a durable copy must reject export, then restore test fixture.
 const original=structuredClone(archive.get(localKey));archive.get(localKey).server.raw='{}';await assert.rejects(run('cloudConflictRecord('+JSON.stringify(localKey)+')'),/integrity/);archive.set(localKey,original);
 await run(`(async()=>{await cloudUpload(fixtureT,fixtureFamily(20),3);state.stars=12;persistProfile('primary',state);writeDraft('primary','fixture',{answer:'draft-12'});showCloudConflict(true)})()`);
 await run("kidsCloudResolveConflict('server')");assert.equal(archive.size,2);assert.equal(run("committedProfile('primary').stars"),20);assert.equal(reloadCount,1);
 const pair2=await run('cloudConflictRecord('+JSON.stringify([...archive.keys()][1])+')');assert.equal(pair2.local.profiles.primary.stars,12);assert.equal(pair2.server.profiles.primary.stars,20);
 assert(run('canRecoverFamily()'));assert.equal(JSON.parse(run("readFamilyRecovery().values.find(([k])=>k===profileKey('primary'))[1]")).stars,12);
 // Scope-local server revoke request and visible failure status, no real fetch.
 ctx.fetch=async(u,o)=>{revokes.push({url:u,method:o.method,authorization:o.headers.Authorization});return {ok:true}};
 assert(await run('kidsCloudRevokeSession(kidsCloudSession)'));assert.equal(revokes[0].url,'https://qrsutzjipwadytsfvaaa.supabase.co/auth/v1/logout?scope=local');assert.equal(revokes[0].method,'POST');assert.equal(revokes[0].authorization,'Bearer fixture-access');
 const before=JSON.stringify(run('familyBackupLatest().profiles'));await run('kidsCloudLogout()');assert.equal(run('kidsCloudSession'),null);assert.match(run('kidsCloudMessage'),/현재 서버 세션 폐기 요청 확인/);assert.equal(JSON.stringify(run('familyBackupLatest().profiles')),before);assert.equal(revokes.length,2);
 await run("kidsCloudSession={id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',token:'fixture',refresh:'fixture',expires:Date.now()+300000}");ctx.fetch=async()=>{throw Error('fixture offline')};await run('kidsCloudLogout()');assert.match(run('kidsCloudMessage'),/서버 세션 폐기는 미확인/);assert.equal(run('kidsCloudSession'),null);
 // Corrupt exactly one profile, never allow its placeholder to be committed.
 disk.set('learning-v1','{"damaged"');run("activeProfile='primary';parentMode=false;state=loadProfile(activeProfile)");assert(run('storageBlocked&&profileQuarantined(activeProfile)'));assert.throws(()=>run("persistProfile('primary',freshProfile())"),/storage blocked/);
 assert.equal(disk.get('learning-v1'),'{"damaged"');
 run("selectProfile('secondary')");assert.equal(disk.get('learning-active-profile'),'secondary');assert.equal(reloadCount,2);
 run("activeProfile='secondary';state=loadProfile(activeProfile)");assert.equal(run('storageBlocked'),false);assert.equal(run("loadProfile('primary').stars"),0);assert.equal(run('storageBlocked'),false);
 run('state.stars=9;persistProfile(activeProfile,state)');assert.equal(run("committedProfile('secondary').stars"),9);assert.equal(disk.get('learning-v1'),'{"damaged"');assert.throws(()=>run('familyBackupLatest()'));assert.throws(()=>run('kidsCloudLocal()'));
 run("activeProfile='primary';state=loadProfile(activeProfile);parentMode=true;navigate(parentDashboard)");assert.match(nodes.app.innerHTML,/부모 설정 · 기록 복구/);assert.match(nodes.app.innerHTML,/원본 긴급 백업/);
 run("replaceProfile('primary',{...freshProfile(),stars:22})");assert.equal(run('storageBlocked'),false);assert.equal(disk.get('learning-v1-before-restore'),'{"damaged"');assert.equal(run("committedProfile('primary').stars"),22);assert.equal(run("committedProfile('secondary').stars"),9);
 console.log('P1-11/12 model: cancel/backup failure/head revision race all zero commits; explicit local and server resolution, paired recovery hash tamper rejection, previous journal, local-only revoke and offline status, one-child quarantine/switch/healthy write/recovery with exact raw retention passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
