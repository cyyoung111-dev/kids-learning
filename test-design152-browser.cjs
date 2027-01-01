// Synthetic profiles only; no remote auth, records, or network requests.
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');
const root=__dirname;
const MIME={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+'/'))throw Error();res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN});
try{
 for(const [w,h] of [[390,740],[1280,800]]){
 const c=await browser.newContext({viewport:{width:w,height:h},locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block'});await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);await p.getByRole('button',{name:'기초 진단 시작',exact:true}).waitFor();
 async function shot(name){
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const info=await p.evaluate(()=>{
   const visible=e=>!e.hidden&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
   const nav=[...document.querySelectorAll('#child-nav button')].filter(visible);
   return {width:innerWidth,docWidth:document.documentElement.scrollWidth,header:Math.round(document.querySelector('header').getBoundingClientRect().height),nav:nav.map(e=>({height:e.getBoundingClientRect().height,icon:getComputedStyle(e.querySelector('.menu-icon')).backgroundImage})),parent:visible(document.querySelector('#parent-nav')),storage:[...document.querySelectorAll('#app .storage-health,#app #kids-cloud-card')].filter(visible).map(e=>getComputedStyle(e).backgroundColor)};
  });
  assert(info.docWidth<=w+1,name+' has horizontal overflow');
  for(const e of info.nav){assert(e.height>=44,name+' navigation target too small');assert.match(e.icon,/menus\.webp/,name+' child icon inconsistent')}
  if(!name.startsWith('home-'))assert(info.header<=150,name+' compact header too tall');
  if(info.parent)for(const color of info.storage)assert.equal(color,'rgb(252, 250, 243)',name+' inconsistent storage surface');
  console.log('DESIGN152',w,name,JSON.stringify({header:info.header,nav:info.nav.length,parent:info.parent}));
 }
 await shot('home-primary');await p.getByRole('button',{name:'기초 진단 시작',exact:true}).click();await shot('study');await p.locator('#child-home').click();await p.evaluate(()=>{state.diagnostic=scoreDiagnostic(grade(today()),Array(diagnosticBank(grade(today()),6).length).fill(true),today(),6);if(!save())throw Error('synthetic diagnostic save');});await p.locator('#child-unit').click();await shot('unit');await p.locator('#child-review').click();await shot('review');await p.locator('#child-game').click();await shot('play');await p.locator('#child-allowance').click();await shot('wallet');await p.locator('#child-home').click();await p.locator('[data-profile=secondary]').click();await shot('home-secondary');await p.locator('#child-game').click();await shot('play-secondary');await p.locator('#child-home').click();await p.locator('.character-customize').click();await shot('shop');await p.locator('#open-parent').click();await p.locator('#pin-new').fill('482619');await p.locator('#pin-repeat').fill('482619');await p.getByRole('button',{name:'PIN 설정',exact:true}).click();await p.getByRole('button',{name:'코드를 보관했어요 · 부모 모드 열기'}).click();await shot('report');await p.locator('#parent-unit-nav').click();await shot('parent-unit');await p.locator('#parent-settings-nav').click();await shot('settings');await p.locator('[data-settings-tab130=sync]').click();await shot('family');await p.locator('[data-settings-tab130=storage]').click();await shot('storage');await p.locator('[data-settings-tab130=backup]').click();await shot('backup');await p.locator('#parent-voice-nav').click();await shot('voice');assert.deepEqual(errors,[]);await c.close()
 }
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
