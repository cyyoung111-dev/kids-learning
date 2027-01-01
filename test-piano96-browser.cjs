const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=__dirname,types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png'};
const server=http.createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f).isFile())throw Error();res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(fs.readFileSync(f))}catch{res.writeHead(404);res.end()}});
(async()=>{await new Promise(r=>server.listen(0,r));const url='http://localhost:'+server.address().port+'/',browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
try{
 fs.mkdirSync(path.join(root,'piano96-shots'),{recursive:true});
 for(const supported of [true,false]){
  const c=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,timezoneId:'Asia/Seoul'});
  await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
  await c.addInitScript((supported)=>{
   const day='2026-12-27',config={entryYear:2025,weekday:8,weekend:8,difficulty:'auto'},diagnostic={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:4,skipped:0,level:1}]))};
   if(!localStorage.getItem('learning-v1')){localStorage.setItem('learning-v1',JSON.stringify({records:{},config,stars:0,diagnostic}));localStorage.setItem('learning-v1-secondary',JSON.stringify({records:{},config:{...config,entryYear:2028},stars:0}))}
   window.orientation96={requests:0,locks:[],unlocks:0,exits:0,element:null};
   Object.defineProperty(document,'fullscreenElement',{configurable:true,get:()=>orientation96.element});
   HTMLElement.prototype.requestFullscreen=async function(){orientation96.requests++;if(!supported)throw Error('blocked fullscreen');orientation96.element=this;document.dispatchEvent(new Event('fullscreenchange'))};
   document.exitFullscreen=async()=>{orientation96.exits++;orientation96.element=null;document.dispatchEvent(new Event('fullscreenchange'))};
   Object.defineProperty(screen,'orientation',{configurable:true,value:{lock:async(t)=>{orientation96.locks.push(t);if(!supported)throw Error('blocked orientation')},unlock:()=>{orientation96.unlocks++}}});
  },supported);
  const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-27T12:00:00+09:00'));await p.goto(url);
  await p.locator('#child-game').click();const records=await p.evaluate(()=>[localStorage.getItem('learning-v1'),localStorage.getItem('learning-v1-secondary'),JSON.stringify(state)]);
  await p.getByRole('button',{name:'피아노 치기',exact:true}).click();
  await p.waitForFunction(()=>orientation96.locks.length===1&&!pianoView96.pending);
  assert.deepEqual(await p.evaluate(()=>[orientation96.requests,orientation96.locks,Boolean(pianoView96.locked)]),[1,['landscape'],supported]);
  assert.equal(await p.locator('[data-piano-key]').count(),25);
  if(!supported){assert.match(await p.locator('#piano-orientation96').innerText(),/가로로 돌리면/);await p.getByRole('button',{name:'높은 음 →',exact:true}).click();assert(await p.locator('#piano-scroll96').evaluate(e=>e.scrollLeft>200));await p.locator('[data-piano-key="24"]').tap();assert.match(await p.locator('#piano-feedback85').innerText(),/더 높은 도/);await p.getByRole('button',{name:'← 낮은 음',exact:true}).click();assert.equal(await p.locator('#piano-scroll96').evaluate(e=>e.scrollLeft),0);await p.screenshot({path:path.join(root,'piano96-shots','portrait-fallback.png')})}
  for(const [width,height] of [[640,360],[844,390],[1024,600],[1280,800]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(100);
   const geo=await p.evaluate(()=>{const w=[...document.querySelectorAll('.piano-white85')].map(e=>e.getBoundingClientRect()),b=[...document.querySelectorAll('.piano-black85')].map(e=>e.getBoundingClientRect()),bounds=document.querySelector('.piano-keyboard85').getBoundingClientRect(),exit=document.querySelector('.piano-toolbar96 button:last-child').getBoundingClientRect(),controls=document.querySelector('.piano-controls96').getBoundingClientRect(),scroll=document.querySelector('#piano-scroll96');return {white:w.length,black:b.length,visible:w.every(r=>r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1)&&b.every(r=>r.left>=0&&r.right<=innerWidth+1),alignment:b.every((r,i)=>Math.abs(r.left+r.width/2-w[[0,1,3,4,5,7,8,10,11,12][i]].right)<3),minWhite:Math.round(Math.min(...w.map(r=>r.width))),keyHeight:Math.round(bounds.height),exit:exit.bottom<=innerHeight,controls:controls.bottom<=innerHeight,scroll:scroll.scrollWidth-scroll.clientWidth}});
   assert.equal(geo.white,15);assert.equal(geo.black,10);assert(geo.visible&&geo.alignment&&geo.exit&&geo.controls,JSON.stringify({width,height,geo}));assert(geo.minWhite>=38&&geo.keyHeight>=130&&geo.scroll<=1,JSON.stringify({width,height,geo}));
   if(supported&&width===844)await p.screenshot({path:path.join(root,'piano96-shots','landscape-phone.png')});
   if(supported&&width===1024)await p.screenshot({path:path.join(root,'piano96-shots','landscape-tablet.png')});
   console.log('PIANO96 layout',JSON.stringify({supported,width,height,...geo}));
  }
  // Actual Chrome touch dispatch, not just synthetic key-count assertions.
  const points=await p.evaluate(()=>[0,4,24].map((i,id)=>{const b=document.querySelector('[data-piano-key="'+i+'"]').getBoundingClientRect();return {x:Math.round(b.x+b.width/2),y:Math.round(b.bottom-20),id:id+1}})),cdp=await c.newCDPSession(p);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points});await p.waitForFunction(()=>pianoHeld86.size===3);
  assert.equal(await p.locator('.piano-pressed85').count(),3);
  assert.equal(await p.locator('#piano-instrument149 option').count(),10);
  await p.locator('#piano-instrument149').selectOption('organ');assert.equal(await p.evaluate(()=>pianoHeld86.size),0);assert.equal(await p.locator('.piano-pressed85').count(),0);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForFunction(()=>pianoHeld86.size===0);
  // Octave switch retains actual screen, stops held notes and preserves learning data.
  await p.setViewportSize({width:390,height:844});
  await p.getByRole('button',{name:'1옥타브',exact:true}).click();
  assert.equal(await p.locator('[data-piano-key]').count(),13);
  assert.equal(await p.locator('.piano-white85').count(),8);
  assert.equal(await p.locator('.piano-black85').count(),5);
  assert.equal(await p.locator('#piano-octave-1-139').getAttribute('aria-pressed'),'true');
  assert.equal(await p.locator('.piano-range96').isVisible(),false);
  assert.equal(await p.locator('#piano-scroll96').evaluate(e=>e.scrollWidth-e.clientWidth),0);
  assert.match(await p.locator('#piano-orientation96').innerText(),/13건반/);
  for(const [width,height] of [[390,844],[640,360],[1024,600]]){
    await p.setViewportSize({width,height});
    const geo=await p.evaluate(()=>{const white=[...document.querySelectorAll('.piano-white85')].map(e=>e.getBoundingClientRect()),black=[...document.querySelectorAll('.piano-black85')].map(e=>e.getBoundingClientRect());return {white:Math.min(...white.map(r=>r.width)),alignment:black.every((r,i)=>Math.abs(r.left+r.width/2-white[[0,1,3,4,5][i]].right)<3),visible:white.every(r=>r.x>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1),controls:document.querySelector('.piano-controls96').getBoundingClientRect().bottom<=innerHeight}});
    assert(geo.white>=40&&geo.alignment&&geo.visible&&geo.controls,JSON.stringify({width,height,geo}));
  }
  const onePoints=await p.evaluate(()=>[0,4,12].map((i,id)=>{const b=document.querySelector('[data-piano-key="'+i+'"]').getBoundingClientRect();return {x:Math.round(b.x+b.width/2),y:Math.round(b.bottom-20),id:id+1}}));
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:onePoints});await p.waitForFunction(()=>pianoHeld86.size===3);
  await p.evaluate(()=>document.getElementById('piano-octave-2-139').click());
  assert.equal(await p.locator('[data-piano-key]').count(),25);
  assert.equal(await p.locator('#piano-octave-2-139').getAttribute('aria-pressed'),'true');
  assert.equal(await p.evaluate(()=>pianoHeld86.size),0);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert.equal(await p.locator('.piano-pressed85').count(),0);
  await p.locator('[data-piano-key="24"]').tap();assert.match(await p.locator('#piano-feedback85').innerText(),/더 높은 도/);
  assert.deepEqual(await p.evaluate(()=>[localStorage.getItem('learning-v1'),localStorage.getItem('learning-v1-secondary'),JSON.stringify(state)]),records);
  console.log('PIANO139 octaves 13/25, 3 viewports, held notes stopped, exact profiles',supported);
  await p.setViewportSize({width:640,height:360});
  await p.getByRole('button',{name:'1옥타브',exact:true}).click();
  await p.locator('#piano-song144').selectOption('4');
  for(const instrument of ['piano','electric','organ','guitar','xylophone','marimba','bells','flute','synth','strings']){
   await p.locator('#piano-instrument149').selectOption(instrument);await p.locator('[data-piano-key="1"]').tap();
   assert.equal(await p.evaluate(()=>pianoInstrument149),instrument);
   assert(await p.evaluate(()=>pianoWaves149.has(pianoInstrument149)));
   assert.equal(await p.evaluate(()=>pianoStep85),0);
  }
  assert.equal(await p.evaluate(()=>pianoWaves149.size),10);
  assert.equal(await p.locator('#piano-sheet144 ellipse').count(),8);
  assert.equal(await p.locator('.piano-next144').getAttribute('data-piano-key'),'0');
  const sheetGeo=await p.evaluate(()=>({sheet:document.querySelector('#piano-sheet144').getBoundingClientRect().bottom,keyboard:document.querySelector('#piano-scroll96').getBoundingClientRect().height,controls:document.querySelector('.piano-controls96').getBoundingClientRect().bottom,viewport:innerHeight}));
  assert(sheetGeo.sheet<sheetGeo.controls&&sheetGeo.controls<=sheetGeo.viewport+2&&sheetGeo.keyboard>=120,JSON.stringify(sheetGeo));
  await p.locator('[data-piano-key="1"]').tap();assert.equal(await p.evaluate(()=>pianoStep85),0);
  await p.locator('[data-piano-key="0"]').tap();assert.equal(await p.evaluate(()=>pianoStep85),1);
  await p.locator('#piano-instrument149').selectOption('electric');assert.equal(await p.evaluate(()=>pianoStep85),1);assert.equal(await p.locator('.piano-next144').getAttribute('data-piano-key'),'2');
  for(const i of [2,4,2,0,4,2,0])await p.locator('[data-piano-key="'+i+'"]').tap();
  assert.match(await p.locator('#piano-feedback85').innerText(),/잘했어요/);
  assert.equal(await p.locator('.piano-done144').count(),8);
  await p.getByRole('button',{name:'다시 듣기',exact:true}).click();assert.equal(await p.evaluate(()=>pianoStep85),0);
  await p.getByRole('button',{name:'자유 연주',exact:true}).click();assert.equal(await p.locator('#piano-sheet144').isVisible(),false);
  assert.deepEqual(await p.evaluate(()=>[localStorage.getItem('learning-v1'),localStorage.getItem('learning-v1-secondary'),JSON.stringify(state)]),records);
  console.log('PIANO145 actual score UI, score+keyboard+controls, wrong retry, completion, no records',supported);

  await p.getByRole('button',{name:'놀이터로',exact:true}).click();await p.locator('.piano-card85').waitFor();assert.equal(await p.locator('#piano-view96').count(),0);
  assert.deepEqual(await p.evaluate(()=>[orientation96.unlocks,orientation96.exits,pianoView96===null,pianoHeld86.size]),[supported?1:0,supported?1:0,true,0]);
  assert.deepEqual(await p.evaluate(()=>[localStorage.getItem('learning-v1'),localStorage.getItem('learning-v1-secondary'),JSON.stringify(state)]),records);
  assert.deepEqual(errors,[]);
  console.log('PIANO96 orientation',JSON.stringify({supported,threeTouch:true,released:true,exactProfiles:true}));
  await c.close();
 }
}finally{await browser.close();await new Promise(r=>server.close(r))}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
