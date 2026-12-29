const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
const root=__dirname,mime={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});try{
const c=await browser.newContext({viewport:{width:390,height:740},locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block'});
await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const config={entryYear:2025,weekday:15,weekend:15,friday:15,sunday:15,difficulty:'auto'};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}));localStorage.setItem('learning-active-profile','secondary')});
const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-30T09:00:00+09:00'));await p.goto(url);await p.waitForFunction(()=>typeof placementQueue138==='function');
const primary=await p.evaluate(()=>localStorage.getItem(profileKey('primary')));
await p.getByRole('button',{name:'숫자·영어·한글 수준 확인 시작',exact:true}).click();await p.getByRole('button',{name:/영어 · 기초 6문항/}).click();
let cueIndex=null,skipIndex=null;
for(let j=0;j<6;j++){
 const x=await p.evaluate(()=>{const i=placementIndex138(placementRun85),q=placementBank138[i];return {i,audio:!!q.audio,answer:q.answer}});
 assert.match(await p.locator('[data-study-kind="preschool-placement"] h2').innerText(),new RegExp((j+1)+' / 6'));
 assert.equal(await p.locator('#pre85-choices button').count(),4);
 if(x.audio&&cueIndex===null){cueIndex=x.i;await p.getByRole('button',{name:'소리가 안 들려요',exact:true}).click();assert(await p.locator('#pre85-cue').isVisible());assert.equal(await p.evaluate(()=>placementRun85.answers.length),j);await p.reload();await p.getByRole('button',{name:'수준 확인 이어하기',exact:true}).click();assert(await p.locator('#pre85-cue').isVisible());assert.equal(await p.evaluate(()=>placementIndex138(placementRun85)),x.i);await p.locator('[data-placement-choice="'+x.answer+'"]').click()}
 else if(skipIndex===null){skipIndex=x.i;await p.getByRole('button',{name:'모르겠어요 · 건너뛰기',exact:true}).click()}
 else if(x.audio){await p.getByRole('button',{name:'모르겠어요 · 건너뛰기',exact:true}).click()}
 else await p.locator('[data-placement-choice="'+x.answer+'"]').click();
}
await p.getByRole('heading',{name:'확인 놀이 끝! 🌟'}).waitFor();
assert.notEqual(cueIndex,null);assert.notEqual(skipIndex,null);
const sc=await p.evaluate(({cueIndex,skipIndex})=>({record:state.preschoolPlacement85.version,cue:state.preschoolPlacement85.answers[cueIndex],sub:state.preschoolPlacement85.substitutes138.includes(cueIndex),skip:state.preschoolPlacement85.answers[skipIndex],score:placementScore85(state.preschoolPlacement85),stars:state.stars}),{cueIndex,skipIndex});
assert.equal(sc.record,6);assert.equal(sc.cue,true);assert.equal(sc.sub,true);assert.equal(sc.skip,null);assert.equal(sc.score.substitutes138.correct,1);assert.equal(sc.score.number.level,null);assert.equal(sc.score.korean.level,null);assert.equal(sc.stars,0);
await p.getByRole('button',{name:'다른 영역 또는 다음 단계 확인',exact:true}).click();await p.getByRole('button',{name:/숫자 · 기초 4문항/}).click();assert.match(await p.locator('h2').last().innerText(),/1 \/ 4/);
assert.equal(await p.evaluate(()=>localStorage.getItem(profileKey('primary'))),primary);assert.deepEqual(errors,[]);await c.close();
console.log('MUSE135_P1_BROWSER v6 domain split, 6/4 questions, same-question cue reload, skipped unmeasured, sibling untouched');
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exit(1)});
