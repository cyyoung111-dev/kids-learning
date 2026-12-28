const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const fresh=__dirname,baseline=path.resolve(process.argv[2]||'baseline-v97');let root=baseline;
const types={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
 try{const results=[];
  for(const dir of [baseline,fresh]){
   root=dir;const c=await browser.newContext({viewport:{width:390,height:740},timezoneId:'Asia/Seoul',reducedMotion:'reduce',serviceWorkers:'block'});
   await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
   await c.addInitScript(()=>{const cfg={entryYear:2025,weekday:8,weekend:8,difficulty:'auto'};if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:cfg,stars:0}));if(!localStorage.getItem('learning-v1-secondary'))localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...cfg,entryYear:2028},stars:0}));});
   const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);
   await p.locator('.profile-card[data-profile="secondary"]').click();await p.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click();
   const raw=await p.evaluate(()=>JSON.stringify(state)),sibling=await p.evaluate(()=>localStorage.getItem('learning-v1'));
   if(dir===fresh)await p.locator('[data-shop-tab130=background]').click();const last=(dir===fresh?p.locator('[data-shop-panel130=background] .shop-tile95'):p.locator('.shop-tile95')).last(),button=last.locator('.shop-preview95');await button.scrollIntoViewIfNeeded();const from=await p.evaluate(()=>scrollY);await button.click();const to=await p.evaluate(()=>scrollY);
   assert.equal(await p.evaluate(()=>JSON.stringify(state)),raw);assert.equal(await p.locator('.shop-tile95').count(),dir===fresh?103:56);
   if(dir===baseline){assert(from-to>1000);assert.equal(await p.locator('#explorer-preview-return98').count(),0);results.push({baselineJump:from-to,return:false,apply:false});await c.close();continue}
   const back=p.getByRole('button',{name:'목록으로 돌아가기'}),action=p.locator('#explorer-preview-apply98');
   assert(await back.isVisible());assert(await action.isDisabled());assert.match(await p.locator('#explorer-preview-detail98').textContent(),/레벨/);
   await back.click();assert(await button.evaluate(e=>document.activeElement===e));assert(await button.evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}));
   assert.equal(await p.evaluate(()=>JSON.stringify(state)),raw);
   const nav=p.locator('.shop-jump98');assert.equal(await nav.evaluate(e=>getComputedStyle(e).position),'sticky');const navbox=await nav.boundingBox();assert(navbox&&navbox.y>=-1&&navbox.y+navbox.height<=740);
   await nav.getByRole('button',{name:'캐릭터',exact:true}).click();
   await p.getByRole('button',{name:'여우 미리보기',exact:true}).click();await action.click();
   assert.equal(await p.evaluate(()=>profileCharacter('secondary')),2);assert.equal(await p.locator('[data-shop-item="character:2"]').getAttribute('aria-pressed'),'true');
   assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),0);
   await p.evaluate(()=>{state.preschoolDays=['2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18','2026-12-19','2026-12-20','2026-12-21'];if(!save())throw Error('fixture');characterScreen()});
   const before=await p.evaluate(()=>explorerRewardSummary(state).coins);
   await p.getByRole('button',{name:'과학 탐험가 미리보기',exact:true}).click();assert(await action.isEnabled());const prior=await p.evaluate(()=>JSON.stringify(state));
   p.once('dialog',d=>d.dismiss());await action.click();assert.equal(await p.evaluate(()=>JSON.stringify(state)),prior);
   p.once('dialog',d=>d.accept());await action.click();assert.equal(await p.evaluate(()=>profileCharacter('secondary')),8);assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),before-8);
   await p.getByRole('button',{name:'과학 탐험가 미리보기',exact:true}).click();assert(await action.isDisabled());assert.match(await action.textContent(),/이미 착용/);
   for(const [w,h] of [[320,640],[390,740],[800,1024],[1024,600]]){await p.setViewportSize({width:w,height:h});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));for(const el of [back,action]){const b=await el.boundingBox();assert(b&&b.height>=44)}}
   await p.reload();assert.equal(await p.evaluate(()=>profileCharacter('secondary')),8);assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),before-8);assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1')),sibling);assert.deepEqual(errors,[]);
   results.push({candidateReturnExact:true,sticky:true,lockedNoChange:true,freeEquip:true,paymentCancel:true,paidOnce:8,otherProfileExact:true,viewports:4});
   await c.close();
  }console.log('SHOP98',JSON.stringify(results));
 }finally{await browser.close();await new Promise(r=>server.close(r))}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
