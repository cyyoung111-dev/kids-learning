// Actual Chromium P1-3/P1-4 checks. All profiles and injected questions are
// synthetic, with server access disabled; nothing uses a real family account.
const assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 try{const u=new URL(req.url,'http://localhost'),f=path.resolve(__dirname,'.'+(u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)));
 if(!f.startsWith(__dirname+path.sep)||!fs.statSync(f).isFile())throw Error('not found');
 res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f));
 }catch{res.writeHead(404);res.end('not found')}
});
(async()=>{
 await new Promise((r,j)=>{server.once('error',j);server.listen(0,r)});
 const url='http://localhost:'+server.address().port+'/';
 let browser;
 const errors=[];
 try{
  browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})});
  let checks=0;
  const fixture=async(kind,fn)=>{
   const c=await browser.newContext({viewport:{width:390,height:900},timezoneId:'Asia/Seoul'});
   try{
    await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
    await c.addInitScript(()=>{
     const d=new Date(),year=d.getFullYear()-(d.getMonth()<2?1:0)-1,day=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
     const profile={records:{},config:{weekday:25,weekend:20,entryYear:year,difficulty:'auto'},stars:0,diagnostic:{version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))}};
     localStorage.setItem('learning-v1',JSON.stringify(profile));
    });
    const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
    await p.goto(url);await p.getByRole('button',{name:'📅 일자별 학습 달력'}).waitFor();
    // Seed a precise reproduction in the frozen current-day plan and open
    // the actual study screen. All subsequent submission/retry is via UI.
    const meta=await p.evaluate(kind=>{
     date=today();const lp=plan(),s=kind==='hanja'?'문해력':kind==='english'?'영어':'수학',idx=subjects.indexOf(s);
     if(!lp.targets[idx])throw Error('fixture needs daily subject');
     let q={schema:1,id:date+':'+s+':0',grade:lp.grade,level:1,term:1,verified:false};
     if(kind==='clock')Object.assign(q,{unit:'math-time',q:'오후 시계의 시각은 몇 시 몇 분인가요?',answer:'3시 5분',ex:'짧은바늘과 긴바늘의 시각은 3시 5분이에요.'});
     else if(kind==='fraction')Object.assign(q,{unit:'math-fraction',q:'색칠한 부분은 전체의 얼마인지 분수로 나타내요.',responseType:'fraction',answer:'1/2',ex:'두 조각 중 한 조각이 색칠되어 있어요.'});
     else if(kind==='reduced')Object.assign(q,{unit:'math-fraction',q:'2/4를 기약분수로 나타내요.',responseType:'fraction',answer:'1/2',ex:'분자와 분모를 2로 나누어요.'});
     else if(kind==='decimal')Object.assign(q,{unit:'math-decimal',q:'소수 한 자리로 10분의 3을 나타내요.',responseType:'decimal',answer:'0.3',ex:'소수 첫째 자리가 3이에요.'});
     else if(kind==='hanja'){
      for(let d=1;d<=24;d++)for(let i of [1,3]){const c=hanja73Question('2027-04-'+String(d).padStart(2,'0'),3,2,i);if(c.answer==='인구수')q=c}
      if(!hanjaQuestionInfo(q))throw Error('no verified Hanja fixture');
     }else if(kind==='english')Object.assign(q,{unit:'english-dialogue',q:'공책을 빌리고 싶어요. 영어로 말해요.',responseType:'english-phrase',answer:'Can I borrow a notebook?',ex:'공손하게 요구하는 표현이에요.'});
     else if(kind==='length')Object.assign(q,{unit:'math-length',answerUnit:'cm',q:'리본 12cm와 3cm를 이어 붙이면 몇 cm인가요?',answer:'15',ex:'12 + 3 = 15cm'});
     else if(kind==='table'){
      q={...q,...generateMath24({date,subject:s,plan:{grade:2,levels:{수학:1},version:26}},0,'math-data')};
      if(q.art?.kind!=='data')throw Error('should generate elementary table');
     }else throw Error('unknown fixture');
     lp.questions[s+':0']=q;delete lp.answers[s+':0'];if(!save(true))throw Error('failed synthetic fixture write');
     start(s);return {s,answer:q.answer,values:q.art?.values};
    },kind);
    await p.locator('.study-screen #q').waitFor();
    await fn(p,meta);
    checks++;
   }finally{await c.close()}
  };
  const submit=async(p,value)=>{await p.locator('#answer').fill(value);await p.locator('[data-study-submit]').click()};
  const correct=async(p,meta,value)=>{
   await submit(p,value);assert.match(await p.locator('#feedback').innerText(),/정답!/);
   assert.equal(await p.evaluate(s=>plan().answers[s+':0'].last,meta.s),true);
   assert(await p.locator('#next').isEnabled());
  };
  await fixture('clock',async(p,m)=>{
   const text=await p.locator('#question-art').textContent();assert(!text.includes('수량을 비교해요'));
   assert(!await p.locator('#question-art text').filter({hasText:/^3$|^5$/}).count());
   await correct(p,m,'오후 3시 5분');
  });
  await fixture('fraction',(p,m)=>correct(p,m,'2/4'));
  await fixture('reduced',async(p,m)=>{
   await submit(p,'2/4');assert.match(await p.locator('#feedback').innerText(),/분수의 크기는 맞아요.*기약분수/);
   assert(!(await p.locator('#next').isEnabled()));assert(!await p.locator('#feedback').innerText().then(x=>x.includes('1/2')));
   await correct(p,m,'1/2');assert.equal(await p.evaluate(()=>plan().answers['수학:0'].first),false);
  });
  await fixture('decimal',async(p,m)=>{
   await submit(p,'0.30');assert.match(await p.locator('#feedback').innerText(),/수의 크기는 같아요.*자릿수/);
   assert(!(await p.locator('#next').isEnabled()));await correct(p,m,'0.3');
  });
  await fixture('hanja',(p,m)=>correct(p,m,'인구'));
  await fixture('english',(p,m)=>correct(p,m,'Could I borrow a notebook?'));
  await fixture('length',async(p,m)=>{
   assert.equal(await p.locator('.math-principle').getAttribute('data-principle'),'lengthSame');
   assert.match(await p.locator('#question-art').textContent(),/12cm/);
   assert(!await p.locator('#question-art').textContent().then(x=>x.includes('15cm')));
   await submit(p,'150mm');assert.match(await p.locator('#feedback').innerText(),/양은 같아요.*cm/);await correct(p,m,'15cm');
  });
  await fixture('table',async(p,m)=>{
   const values=(await p.locator('#question-art tbody td').allTextContents()).map(v=>Number(v.replace(/명$/,'')));
   assert.deepEqual(values,m.values);assert.equal(new Set(values).size,3);
   assert.equal(await p.locator('.math-principle').getAttribute('data-principle'),'table');
   assert.equal(String(Math.max(...values)-Math.min(...values)),m.answer);
   await correct(p,m,m.answer);
  });
  assert.deepEqual(errors,[]);
  console.log('P1 math/grading actual Chromium synthetic scenarios passed:',checks);
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1});
