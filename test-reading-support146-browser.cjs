const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,mime={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile())throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(fs.readFileSync(file))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
try{for(const [width,height] of [[360,640],[800,1024]]){
 const c=await b.newContext({viewport:{width,height},locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{
  window.__syntheticTts146=[];
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[],addEventListener(){},removeEventListener(){},cancel(){},speak(u){window.__syntheticTts146.push(u.text)},speaking:false,pending:false}});
  Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text}}});
  if(!localStorage.getItem('learning-v1')){const d='2026-12-29',config={entryYear:2025,weekday:15,weekend:15,difficulty:'2',levels:{문해력:'2',영어:'2'}},diagnostic={version:1,grade:2,day:d,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:4,skipped:0,level:1}]))};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))}
 });
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-31T09:00:00+09:00'));await p.goto(url);await p.waitForFunction(()=>typeof today==='function');
 const sibling=await p.evaluate(()=>localStorage.getItem(profileKey('secondary')));
 const first=await p.evaluate(()=>{date=today();const plan=state.records[date]||buildLearningPlan(date);state.records[date]=plan;subject='문해력';const k=Object.keys(plan.questions).find(k=>k.startsWith('문해력:')&&plan.questions[k].contentId&&isVerifiedReadingSource(plan.questions[k])&&plan.questions[k].level===2);if(!k)throw Error('fixture');const i=Number(k.split(':')[1]);if(!save(true))throw Error('save');show(i);return {i,key:k,id:current.id,answer:current.answer}});
 await p.getByRole('button',{name:'문제 듣기',exact:true}).click();assert.equal(await p.evaluate(()=>window.__syntheticTts146.length),1);assert.equal(await p.getByRole('button',{name:'문제 듣기',exact:true}).getAttribute('aria-pressed'),'true');assert(await p.locator('#reading-support-status146').isVisible());
 assert.equal(await p.evaluate(i=>readDraft(activeProfile,'daily:'+today()+':문해력:'+i)['reading-support146'],first.i),'audio');
 await p.reload();await p.evaluate(i=>{date=today();subject='문해력';show(i)},first.i);assert(await p.locator('#reading-support-status146').isVisible());
 assert.equal(await p.evaluate(()=>current.id),first.id);
 await p.locator('#answer').fill(first.answer);await p.locator('[data-study-submit]').click();assert.match(await p.locator('#feedback').innerText(),/정답!/);
 const result=await p.evaluate(k=>{const a=state.records[today()].answers[k],q=state.records[today()].questions[k];return {first:a.first,last:a.last,marker:a.firstReadingSupport146,evidence:languageValidEvidence121(q,a,'문해력'),adaptive:adaptiveEligible82(q,a,'문해력'),history:state.history.at(-1).readingSupport146}},first.key);
 assert.deepEqual(result,{first:true,last:true,marker:'audio',evidence:false,adaptive:false,history:'audio'});
 assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('secondary'))),sibling);
 // Read the actual diagnostic prompt through the same control, then reload;
 // the neutral English-reading instructions remain independent.
 await p.evaluate(()=>startDiagnostic());await p.getByRole('button',{name:'문제 듣기',exact:true}).click();assert(await p.locator('#reading-support-status146').isVisible());
 await p.reload();await p.evaluate(()=>startDiagnostic());assert(await p.locator('#reading-support-status146').isVisible());
 const diagAnswer=await p.evaluate(()=>current.answer);await p.locator('#answer').fill(diagAnswer);await p.locator('[data-study-submit]').click();
 const progress=await p.evaluate(()=>JSON.parse(readDraft(activeProfile,'diagnostic-progress').progress));assert.deepEqual(progress.readingSupportModes146,[0]);assert.equal(progress.results[0],true);
 // Finish through the app's existing submission pathway with synthetic inputs.
 if(width===360){for(let i=1;i<30;i++){if(await p.evaluate(()=>diagnosticSession===null))break;await p.locator('#answer').fill(await p.evaluate(()=>current.answer));await p.locator('[data-study-submit]').click()}
 const diag=await p.evaluate(()=>({valid:validDiagnostic(state.diagnostic),support:diagnosticReadingExcluded146(state.diagnostic,'문해력'),raw:state.diagnostic.scores.문해력.correct}));assert.deepEqual(diag,{valid:true,support:{total:1,correct:1,skipped:0},raw:9});}
 assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('secondary'))),sibling);assert.deepEqual(errors,[]);await c.close();console.log('READING_SUPPORT146_UI',width,height,'synthetic TTS, actual click, draft restore, independent evidence and family isolation');
 }}finally{await b.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
