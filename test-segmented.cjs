// Native Chromium transactional mirror test, synthetic family only.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');const root=__dirname;
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),p=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!p.startsWith(root+path.sep)||!fs.statSync(p).isFile())throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(p))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/';
 const b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});const c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);
 await p.getByRole('button',{name:'부모 모드',exact:true}).click();await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();await p.getByRole('button',{name:'부모 설정',exact:true}).click();await p.locator('[data-settings-tab130=storage]').click();
 await p.getByRole('button',{name:'자동 복사 시작',exact:true}).waitFor();
 assert.equal(await p.evaluate(()=>segmentedEnabled()),false);
 assert.equal(await p.evaluate(async()=>(await segmentedHeads()).latest),null);
 await p.getByRole('button',{name:'자동 복사 시작',exact:true}).click();
 const waitCopy=async(stars,secondaryDraft=false)=>{const end=Date.now()+20000;while(Date.now()<end){const x=await p.evaluate(async()=>{if(segmentedBusy)return null;const x=await readSegmentedFamily();return x&&{revision:x.revision,stars:x.data.profiles.primary.stars,secondaryDraft:x.data.auxiliary.some(([k,v])=>k.includes('secondary')&&v.includes('둘째 임시'))}});if(x&&(stars===undefined||x.stars===stars)&&(!secondaryDraft||x.secondaryDraft))return x;await new Promise(r=>setTimeout(r,150))}throw Error('segmented copy did not verify: '+await p.locator('#segmented-status').innerText())};
 await waitCopy(undefined);
 const first=await p.evaluate(async()=>{const x=await readSegmentedFamily();return {revision:x.revision,entries:x.entries.length}});
 await p.evaluate(()=>{state.stars=7;save();writeDraft('secondary','market',{change:'둘째 임시'})});
 await waitCopy(7,true);
 const second=await p.evaluate(async()=>{const x=await readSegmentedFamily(),prev=await readSegmentedFamily('previous');return {revision:x.revision,prev:prev.revision,stars:x.data.profiles.primary.stars}});
 assert.notEqual(second.revision,first.revision);assert.equal(second.prev,first.revision);
 await p.getByRole('button',{name:'자동 복사 중지',exact:true}).click();
 assert.equal(await p.evaluate(()=>segmentedEnabled()),false);
 const original=await p.evaluate(()=>JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)])));
 const result=await p.evaluate(async()=>{
  const data=familyBackupLatest(),plan=buildLearningPlan('2027-03-01'),n=Math.ceil(10*1024*1024/new TextEncoder().encode(JSON.stringify(plan)).length);
  for(let i=0;i<n;i++){const day=new Date(Date.UTC(2027,2,1+i)).toISOString().slice(0,10);data.profiles.primary.records[day]={...plan,questions:Object.fromEntries(Object.entries(plan.questions).map(([k,q])=>[k,{...q,id:day+':'+k}]))}}
  data.profiles.primary.history=Array.from({length:300},()=>({day:'2027-03-01',assigned:'2027-03-01',subject:'수학',unit:'math-add',mode:'daily',ok:true}));
  const a=await writeSegmentedFamily(data,(await segmentedHeads()).latest.revision);
  const raw=JSON.stringify(partitionFamily(data)),same=JSON.stringify(partitionFamily((await readSegmentedFamily()).data))===raw;
  const day=Object.keys(data.profiles.primary.records).at(-1);data.profiles.primary.records[day].marker='changed synthetic';
  data.profiles.primary.history.push({...data.profiles.primary.history[0],ok:false});
  const d=await writeSegmentedFamily(data,a.revision),prev=await readSegmentedFamily('previous');
  let stale=false,abort=false;try{await writeSegmentedFamily(data,a.revision)}catch(e){stale=String(e).includes('revision conflict')}
  try{await writeSegmentedFamily(data,d.revision,()=>{throw Error('source changed')})}catch(e){abort=String(e).includes('source changed')}
  const now=await readSegmentedFamily(),sameAgain=await writeSegmentedFamily(data,now.revision);
  return {utf8:new TextEncoder().encode(JSON.stringify(data)).length,days:n,entries:d.entries.length,written:d.written,reused:d.reused,exact:same,prev:prev.revision===a.revision,stale,abort,unchanged:sameAgain.revision===d.revision&&sameAgain.written===0,revision:d.revision,prior:a.revision,pinExcluded:!JSON.stringify(now.data).includes('pinHash')}
 });
 assert(result.utf8>=9*1024*1024&&result.exact&&result.prev&&result.stale&&result.abort&&result.unchanged&&result.pinExcluded);
 assert.equal(result.written,2);assert.equal(result.written+result.reused,result.entries);
 assert.equal(await p.evaluate(()=>JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)]))),original);
 await p.reload();
 const re=await p.evaluate(async()=>{const x=await readSegmentedFamily();return {revision:x.revision,history:x.data.profiles.primary.history.length}});assert.equal(re.revision,result.revision);assert.equal(re.history,301);
 const damaged=await p.evaluate(async()=>{
  const h=await segmentedHeads(),previous=new Set(h.previous.entries.map(e=>segmentBlockKey(e.key,e.sha))),target=h.latest.entries.find(e=>!previous.has(segmentBlockKey(e.key,e.sha)));
  const db=await segmentedOpen(),tx=db.transaction('blocks','readwrite'),done=txDone(tx);tx.objectStore('blocks').put({key:segmentBlockKey(target.key,target.sha),raw:'tamper'});await done;db.close();
  let rejected=false;try{await readSegmentedFamily()}catch{rejected=true}
  return {rejected,prior:(await readSegmentedFamily('previous')).revision}
 });assert(damaged.rejected&&damaged.prior===result.prior);
 assert.equal(await p.evaluate(()=>JSON.stringify(rawRecoveryKeys().map(k=>[k,localStorage.getItem(k)]))),original);
 assert.deepEqual(errors,[]);console.log('v51 native Chromium segmented mirror: '+JSON.stringify(result)+'; opt-in, real save/draft auto-sync, two generations, tamper reject, source data unchanged.');
 await c.close();await b.close();server.close()
})().catch(e=>{console.error(e);server.close();process.exit(1)});
