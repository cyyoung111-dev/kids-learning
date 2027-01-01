const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,mime={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})}),out=path.join(root,'crossword147-shots');fs.mkdirSync(out,{recursive:true});const observations=[];
try{for(const [w,h] of [[360,640],[800,1024]]){
 const c=await b.newContext({viewport:{width:w,height:h},locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block'});await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const day='2027-03-02',config={entryYear:2025,weekday:15,weekend:15,difficulty:'auto'},diagnostic={version:1,grade:3,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:4,skipped:0,level:1}]))};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))});
 const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.clock.setFixedTime(new Date('2027-03-02T09:00:00+09:00'));await p.goto(url);
 const baseline=await p.evaluate(()=>JSON.stringify({records:state.records,history:state.history,secondary:localStorage.getItem('learning-v1-secondary'),rewards:explorerRewardSummary(state)}));
 for(const [lang,menu] of [['ko','낱말 퍼즐 시작'],['en','영어 낱말 퍼즐 시작']]){
  await p.locator('#child-game').click();await p.getByRole('button',{name:menu,exact:true}).click();await p.getByRole('button',{name:'가로세로 낱말퍼즐 시작',exact:true}).click();await p.locator('.crossword-menu147').waitFor();
  const id=await p.locator('[data-crossword147]').first().getAttribute('data-crossword147');await p.locator('[data-crossword147="'+id+'"]').click();
  await p.locator('#crossword-board147').waitFor();assert.equal(await p.locator('.cw-cell147 b').allTextContents().then(a=>a.join('')),'');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const before=await p.evaluate(()=>state.stars);await p.locator('#cw-answer').fill('incorrect');await p.locator('.cw-actions147 button[type="submit"]').click();assert.match(await p.locator('#cw-feedback').innerText(),/다시 확인/);assert.equal(await p.evaluate(()=>state.stars),before);
  const first=await p.evaluate(()=>crosswordRun147.b.words[crosswordRun147.selected][0]);await p.locator('#cw-answer').fill(first);await p.locator('.cw-actions147 button[type="submit"]').click();assert.equal(await p.evaluate(()=>Object.keys(crosswordRun147.answers).length),1);
  await p.getByRole('button',{name:'← 퍼즐 목록'}).click();await p.reload();await p.locator('#child-game').click();await p.getByRole('button',{name:menu,exact:true}).click();await p.getByRole('button',{name:'가로세로 낱말퍼즐 시작',exact:true}).click();await p.locator('[data-crossword147="'+id+'"]').click();assert.equal(await p.evaluate(()=>Object.keys(crosswordRun147.answers).length),1);
  // Voice input is a synthetic browser recognition event, not physical mic.
  await p.evaluate(()=>{window.SpeechRecognition=class{start(){this.onresult({results:[[{transcript:crosswordRun147.b.words[crosswordRun147.selected][0]}]]});this.onend()}abort(){}}});
  await p.getByRole('button',{name:'말로 답하기'}).click();assert.match(await p.locator('#cw-feedback').innerText(),/인식한 답/);await p.locator('.cw-actions147 button[type="submit"]').click();
  while(await p.locator('#cw-answer').count()){
   const ans=await p.evaluate(()=>crosswordRun147.b.words[crosswordRun147.selected][0]);await p.locator('#cw-answer').fill(ans);await p.locator('.cw-actions147 button[type="submit"]').click();
  }
  assert.equal(await p.evaluate(()=>state.stars),before+1);assert.match(await p.locator('#cw-feedback').innerText(),/별 1개/);
  await p.locator('#crossword-board147').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(out,lang+'-'+w+'.png')});
  await p.getByRole('button',{name:'다른 퍼즐 도전'}).click();await p.locator('[data-crossword147="'+id+'"]').click();while(await p.locator('#cw-answer').count()){await p.locator('#cw-answer').fill(await p.evaluate(()=>crosswordRun147.b.words[crosswordRun147.selected][0]));await p.locator('.cw-actions147 button[type="submit"]').click()}
  assert.equal(await p.evaluate(()=>state.stars),before+1);
 }
 assert.equal(await p.evaluate(()=>JSON.stringify({records:state.records,history:state.history,secondary:localStorage.getItem('learning-v1-secondary'),rewards:explorerRewardSummary(state)})),baseline);
 await p.locator('#child-game').click();await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('#child-game').click();assert.equal(await p.getByRole('button',{name:'낱말 퍼즐 시작',exact:true}).count(),0);
 assert.deepEqual(errs,[]);observations.push({w,h,ko:true,en:true,subjective:true,resume:true,voiceSynthetic:true,oneReward:true,recordPreserved:true,sibling:true});await c.close()
}console.log('CROSSWORD147_BROWSER',JSON.stringify(observations))}finally{await b.close();await new Promise(r=>server.close(r))}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
