const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
try{
 const c=await browser.newContext({viewport:{width:390,height:820},timezoneId:'Asia/Seoul',reducedMotion:'reduce',serviceWorkers:'block'});
 await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await c.addInitScript(()=>{const cfg={entryYear:2025,weekday:8,weekend:8,difficulty:'auto'};if(!localStorage.getItem('learning-v1'))localStorage.setItem('learning-v1',JSON.stringify({records:{},config:cfg,stars:0}));if(!localStorage.getItem('learning-v1-secondary'))localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...cfg,entryYear:2028},stars:0}));});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-29T12:00:00+09:00'));await p.goto(url);
 const open=()=>p.getByRole('button',{name:'내 캐릭터 꾸미기',exact:true}).click(),tab=k=>p.locator('[data-shop-tab130='+k+']').click(),raw=k=>p.evaluate(k=>localStorage.getItem(k),k),shot=async n=>{fs.mkdirSync(path.join(root,'cosmetics132-shots'),{recursive:true});await p.screenshot({path:path.join(root,'cosmetics132-shots',n+'.png'),fullPage:false})};
 const fit=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
 await open();assert.equal(await p.locator('[data-shop-item]').count(),119);
 const counts=await p.evaluate(()=>Object.fromEntries(['character','accessory','background','pet'].map(k=>[k,[...document.querySelectorAll('[data-shop-item^="'+k+':"]')].filter(x=>!x.disabled).length])));
 assert.deepEqual(counts,{character:6,accessory:3,background:3,pet:1});
 await p.locator('#explorer-nickname132').fill('별빛');await p.getByRole('button',{name:'이름 저장',exact:true}).click();assert.equal(await p.evaluate(()=>state.explorerName132),'별빛');assert.match(await p.locator('.profile-card[data-profile=primary]').innerText(),/별빛/);
 await p.locator('[data-shop-item="character:22"]').click();assert.equal(await p.evaluate(()=>profileCharacter(activeProfile)),22);
 await tab('accessory');await p.locator('[data-shop-item="accessory:18"]').click();await tab('background');await p.locator('[data-shop-item="background:16"]').click();assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),0);
 await tab('pet');assert(await p.locator('[data-shop-item="pet:1"]').isDisabled());assert.equal(await p.evaluate(()=>unlockExplorer('pet',1)),false);assert(await p.locator('[data-shop-item="pet:1"]').isDisabled());
 await shot('primary-locked-pets');assert(await fit());
 const primary=await raw('learning-v1');await p.locator('.profile-card[data-profile=secondary]').click();await open();
 assert.equal(await p.locator('#explorer-nickname132').inputValue(),'');await p.locator('#explorer-nickname132').fill('달콩');await p.getByRole('button',{name:'이름 저장',exact:true}).click();
 await p.locator('#explorer-nickname132').fill('나중에 저장');await p.locator('#child-game').click();assert.equal(await p.locator('.pre-challenge-locked132').count(),6);
 await open();assert.equal(await p.locator('#explorer-nickname132').inputValue(),'나중에 저장');await p.locator('#explorer-nickname132').fill('달콩');await p.getByRole('button',{name:'이름 저장',exact:true}).click();assert.equal(await raw('learning-v1'),primary);
 await p.evaluate(()=>{state.preschoolDays=Array.from({length:76},(_,i)=>new Date(Date.parse('2026-09-01T12:00:00Z')+i*86400000).toISOString().slice(0,10));if(!save(true))throw Error('fixture failed');characterScreen()});
 const coins=await p.evaluate(()=>explorerRewardSummary(state).coins);assert(coins>=100);
 const coin='character:29',cost=await p.evaluate(()=>explorerItem('character',29).price);
 p.once('dialog',d=>d.dismiss());await p.locator('[data-shop-item="'+coin+'"]').click();assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),coins);
 p.once('dialog',d=>d.accept());await p.locator('[data-shop-item="'+coin+'"]').click();assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),coins-cost);assert.equal(await p.evaluate(()=>profileCharacter(activeProfile)),29);
 await p.locator('[data-shop-item="'+coin+'"]').click();assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),coins-cost);
 await tab('pet');assert.equal(await p.locator('[data-shop-item^="pet:"]:not(:disabled)').evaluateAll(es=>es.filter(e=>Number(e.dataset.shopItem.split(':')[1])<=10).length),11);await p.locator('[data-shop-item="pet:10"]').click();assert.equal(await p.evaluate(()=>profilePet132(activeProfile)),10);assert.equal(await p.evaluate(()=>explorerRewardSummary(state).coins),coins-cost);
 assert.equal(await p.locator('.character-preview .explorer-portrait').getAttribute('data-pet'),'10');
 assert.equal(await p.locator('.character-preview [data-art-sheet=pets]').count(),1);
 await p.locator('.character-preview').scrollIntoViewIfNeeded();await shot('secondary-earned-pet');
 for(const width of [360,800,1280]){await p.setViewportSize({width,height:820});assert(await fit());const tabs=await p.locator('.shop-jump98 button').evaluateAll(es=>es.map(x=>({width:x.getBoundingClientRect().width})));assert(tabs.length===4&&tabs.every(x=>x.width>0));}
 await p.reload();assert.equal(await p.evaluate(()=>profilePet132('secondary')),10);assert.equal(await p.evaluate(()=>explorerNickname132(explorerProfile('secondary'))),'달콩');assert.equal(await p.evaluate(()=>explorerRewardSummary(explorerProfile('secondary')).coins),coins-cost);assert.equal(await raw('learning-v1'),primary);
 assert(await p.evaluate(()=>validFamily(familyBackupLatest())));assert.deepEqual(errors,[]);
 assert.equal(await p.locator('.profile-card[data-profile=secondary] [data-pet="10"]').count(),1);
 console.log('COSMETICS132 Chrome: 119 tile slots, 36 new cosmetics, 10 rewards, nickname/draft/child isolation, cancel/rebuy/coin, pet-free, reload, family validation, 360/800/1280 fit');
 await c.close()
}finally{await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
