const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{
 await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 const out=path.join(root,'story97-shots');fs.mkdirSync(out,{recursive:true});
 try{const c=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul',reducedMotion:'reduce'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const day='2026-12-27',config={entryYear:2025,weekday:8,weekend:8,difficulty:'auto'},diagnostic={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:4,skipped:0,level:1}]))};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);
 const shot=async n=>{await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await p.screenshot({path:path.join(out,n+'.png')})};
 const sizes=await p.evaluate(async()=>Promise.all(['characters97','accessories97','backgrounds97','hero'].map(k=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res([k,i.naturalWidth,i.naturalHeight]);i.onerror=()=>rej(Error(k));i.src='assets/art97/'+k+'.webp'}))));
 assert.deepEqual(sizes,[['characters97',1774,887],['accessories97',1774,887],['backgrounds97',1774,887],['hero',1536,1024]]);
 for(const [width,height] of [[320,640],[390,844],[1024,768]]){
  await p.setViewportSize({width,height});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.match(await p.locator('main>header').evaluate(e=>getComputedStyle(e).backgroundImage),/art97\/hero.webp/);
  const button=p.getByRole('button',{name:'오늘 학습 바로 시작',exact:false});const r=await button.boundingBox();assert(r&&r.height>=44&&r.y+r.height<=height+1,JSON.stringify({width,height,r}));
  if(width===390)await shot('home-phone');if(width===1024)await shot('home-tablet');
 }
 const original=await p.evaluate(()=>localStorage.getItem('learning-v1'));await p.locator('.profile-card[data-profile="secondary"]').click();await p.locator('.profile-card[data-profile="secondary"][aria-pressed="true"]').waitFor();await p.setViewportSize({width:360,height:640});
 const btn=await p.getByRole('button',{name:'그림 놀이 시작',exact:true}).boundingBox();assert(btn&&btn.y+btn.height<=640,JSON.stringify(btn));await shot('preschool-phone');
 await p.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();const locked=await p.evaluate(()=>Object.fromEntries(['character','accessory','background'].map(k=>[k,[...document.querySelectorAll('[data-shop-item^="'+k+':"]')].filter(e=>!e.disabled).length])));assert.deepEqual(locked,{character:6,accessory:3,background:3});
 assert.equal(await p.locator('[data-shop-item]').count(),119);const before=await p.evaluate(()=>JSON.stringify(state));
 for(const [kind,index] of [['character',14],['accessory',10],['background',8]])assert.equal(await p.evaluate(([kind,index])=>changeExplorer(kind,index,true),[kind,index]),false);
 for(const [i,name] of ['레서판다 미리보기','항해 모자 미리보기','한옥 꽃마당 미리보기'].entries()){await p.locator('[data-shop-tab130='+['character','accessory','background'][i]+']').click();await p.getByRole('button',{name,exact:true}).click()}
 assert.deepEqual(await p.evaluate(()=>[explorerPreview95.character,explorerPreview95.accessory,explorerPreview95.background]),[14,10,8]);assert.equal(await p.evaluate(()=>JSON.stringify(state)),before);
 await p.setViewportSize({width:800,height:1024});await p.locator('.character-preview').scrollIntoViewIfNeeded();await shot('collection-preview');
 // Level 3 fixture earns each first new collection item; no extra debit.
 await p.evaluate(()=>{state.preschoolDays=['2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18','2026-12-19','2026-12-20','2026-12-21'];if(!save())throw Error('fixture');characterScreen()});
 const wallet=await p.evaluate(()=>explorerRewardSummary(state));assert.equal(wallet.level,3);
 for(const [i,name] of ['레서판다','항해 모자','한옥 꽃마당'].entries()){await p.locator('[data-shop-tab130='+['character','accessory','background'][i]+']').click();await p.getByRole('button',{name,exact:true}).click()}
 assert.deepEqual(await p.evaluate(()=>[profileCharacter(activeProfile),profileAccessory(activeProfile),profileBackground(activeProfile)]),[14,10,8]);assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),wallet.coins);
 assert(await p.evaluate(()=>validFamily(familyBackupLatest())&&state.explorerStyle.owned.length===0&&state.explorerStyle.extra97.earned.length===3));
 await p.reload();assert.deepEqual(await p.evaluate(()=>[profileCharacter(activeProfile),profileAccessory(activeProfile),profileBackground(activeProfile)]),[14,10,8]);
 await p.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();await p.getByRole('button',{name:'여우',exact:true}).click();assert.equal(await p.evaluate(()=>profileCharacter(activeProfile)),2);await p.getByRole('button',{name:'레서판다',exact:true}).click();assert.equal(await p.evaluate(()=>profileCharacter(activeProfile)),14);
 assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1')),original);assert.deepEqual(errors,[]);
 console.log('STORY97',JSON.stringify({sizes,locked,catalog:56,previewReadOnly:true,earnedAndReload:true,coinsUnchanged:true,siblingExact:true,homeViewports:3,preschoolCTA:btn}));
 await c.close();
 }finally{await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
