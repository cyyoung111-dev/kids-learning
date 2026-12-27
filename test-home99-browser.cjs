const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs'),{chromium}=require('playwright');
const base=path.resolve(process.argv[2]||'baseline-v98'),fresh=__dirname;let root=base;
const types={'.html':'text/html;charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',b=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});const out=path.join(fresh,'home99-shots');fs.mkdirSync(out,{recursive:true});const measured=[];
try{for(const dir of [base,fresh]){root=dir;const candidate=dir===fresh,c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul',reducedMotion:'reduce',serviceWorkers:'block'});await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
await c.addInitScript(()=>{if(localStorage.getItem('learning-v1'))return;const day='2026-12-27',config={entryYear:2025,weekday:15,weekend:15,difficulty:'auto'};const diagnostic={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:4,skipped:0,level:1}]))};localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}));});
const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);
const snapshots=[];for(const [width,height] of [[320,640],[390,844],[800,1024],[1024,768]]){
await p.setViewportSize({width,height});await p.evaluate(()=>scrollTo(0,0));await p.evaluate(()=>document.fonts.ready);
const cta=await p.getByRole('button',{name:'오늘 학습 바로 시작'}).boundingBox();assert(cta&&cta.height>=44&&cta.y+cta.height<=height+1,JSON.stringify({width,height,cta}));
const meta=await p.evaluate(()=>{const b=s=>{const x=document.querySelector(s),r=x.getBoundingClientRect(),c=getComputedStyle(x);return {height:r.height,width:r.width,y:r.y,border:c.borderTopWidth,bg:c.backgroundColor,shadow:c.boxShadow,color:c.color}};return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,header:b('main>header'),cta:b('#home-quick button'),profile:b('.profile-card'),nav:b('#child-nav button'),navCount:[...document.querySelectorAll('#child-nav button')].filter(e=>e.getBoundingClientRect().height>0).length}});
assert(meta.overflow<=1&&meta.navCount===5&&meta.profile.height>=44&&meta.nav.height>=44);
if(candidate){assert.equal(await p.locator('.calendar-open88').evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)');assert.equal(meta.header.border,'0px');assert.equal(meta.profile.border,'0px');assert.equal(meta.nav.border,'0px');assert.equal(meta.header.shadow,'none');assert.equal(meta.cta.bg,'rgb(243, 206, 131)');}
snapshots.push(meta);
if(width===390||width===1024)await p.screenshot({path:path.join(out,(candidate?'after':'before')+'-'+width+'.png')});
}
const prior=await p.evaluate(()=>localStorage.getItem('learning-v1'));await p.locator('.profile-card[data-profile="secondary"]').click();
await p.setViewportSize({width:360,height:640});await p.evaluate(()=>scrollTo(0,0));const pre=await p.getByRole('button',{name:'그림 놀이 시작',exact:true}).boundingBox();assert(pre&&pre.height>=44&&pre.y+pre.height<=640,JSON.stringify(pre));if(candidate){assert.equal(await p.locator('.pre-challenge84').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(243, 206, 131)');assert.equal(await p.locator('.pre-play-shortcut93').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(236, 238, 221)')}await p.screenshot({path:path.join(out,(candidate?'after':'before')+'-second.png')});
await p.getByRole('button',{name:'내 캐릭터 꾸미기'}).click();assert.equal(await p.locator('[data-shop-item]').count(),56);
await p.locator('.profile-card[data-profile="primary"]').click();assert.equal(await p.evaluate(()=>localStorage.getItem('learning-v1')),prior);
await p.getByRole('button',{name:'오늘 학습 바로 시작'}).click();assert.equal(await p.locator('.study-screen').count(),1);
await p.getByRole('button',{name:'학습 나가기'}).click();assert.equal(await p.locator('.study-screen').count(),0);
assert.deepEqual(errors,[]);measured.push({candidate,viewports:snapshots,secondCTA:pre,shop:true,study:true,siblingExact:true});await c.close();}
console.log('HOME99 '+JSON.stringify(measured));
}finally{await b.close();await new Promise(r=>server.close(r))}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
