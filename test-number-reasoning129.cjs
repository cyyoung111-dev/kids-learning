const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const out=vm.runInContext(`(()=>{
 const ok=(x,m)=>{if(!x)throw Error(m)},day='2026-12-29',old=preschoolBank2.filter(q=>q.category==='number').slice(0,3).map(q=>q.id);let cases=0,sim=0,hist={},choices=0;
 for(const q of preschoolNumber129){ok(q.opts.length===4&&new Set(q.opts).size===4&&Number.isInteger(+q.opts[q.answer]),'choices '+q.id);ok(!/왼쪽|오른쪽/.test(q.q+q.picture),'side cue '+q.id);ok(preschoolLookup89(q.id)===q,'lookup');const [_,tier,form,iRaw]=q.id.match(/^p129-number-([0-4])-(.+)-([0-5])$/),i=+iRaw,a=3+i,b=1+i%3,c=4+i,x=24+i*3,y=17+i,packs=3+i%4,each=2+i%5;const byTier=[{count:a,'number-order':a,equalize:b,combine:a+b},{take:a+2,compare:b,missing:b+3,equalize:b},{make10:10-a,missing:12+i-a,'two-step':a+b,compare:12+i-(a+1)},{'place-value':10*(2+i%3)+a,'add-place-value':x+y,'take-place':x-y,compare:x-y},{'equal-groups':packs*each,share:each,'two-step':packs*each+b,remainder:1}];ok(+q.opts[q.answer]===byTier[+tier][form],'math '+q.id);choices++}
 for(let level=0;level<5;level++){
  state=freshProfile();state.config.entryYear=2028;state.preschoolPlacement85={version:4,day:'2026-12-01',answers:placementBank93(4).map(q=>q.skill==='number'&&q.tier<=level)};
  const forms=new Set(),ids=new Set();
  for(let i=0;i<12;i++){const d=new Date(Date.parse(day)+i*86400000).toISOString().slice(0,10),raw={ids:old,reviewIds:[]};
   const result=numberRotation129(raw,state,d,'number',[]),qs=result.ids.map(preschoolLookup89);ok(new Set(qs.map(q=>q.skill89)).size===3,'three distinct concepts '+level+' '+i);
   ok(qs.every(q=>q.tier===level),'level');ok(result.ids.every(id=>!ids.has(id))||ids.size>=24,'no repeats until pool exhausted');
   ok(validPreschoolSession({version:2,day:d,mode:'number',ids:result.ids,reviewIds:result.reviewIds,index:0,answered:false,interacted:false},d,'number'),'draft contract');
   for(const q of qs){forms.add(q.skill89);ids.add(q.id);state.preschoolVariantExposure89={...state.preschoolVariantExposure89,[q.id]:d};cases++}
  }
  hist[level]={forms:forms.size,unique:ids.size};ok(forms.size>=4,'all four forms');
 }
 state=freshProfile();state.config.entryYear=2028;const oldSession={version:2,day,mode:'number',ids:old,index:0,answered:false,interacted:false};ok(validPreschoolSession(oldSession,day,'number'),'legacy snapshot');
 const raw={ids:old,reviewIds:[]},before=JSON.stringify(state),r=numberRotation129(raw,state,day,'number',[]);ok(JSON.stringify(state)===before&&JSON.stringify(raw.ids)===JSON.stringify(old),'read only old plan');
 const legacySides=preVariants89.filter(q=>q.category==='number'&&/왼쪽|오른쪽/.test(q.q+q.picture)).length;
 const progress=[];for(const mode of ['number','daily']){
  const count=mode==='daily'?5:3,ids=preschoolNumber129.filter(q=>q.tier===0).slice(0,count).map(q=>q.id),x={version:2,day,mode,ids,reviewIds:ids,index:count-1,answered:true,interacted:true,tried:ids,first86:Object.fromEntries(ids.map(id=>[id,null])),lastChoice87:1,done88:Array(count-1).fill('c')},raw=JSON.stringify(x),key=preschoolProgressKey(day,mode),abs=draftStorageKey('secondary',key);
  ok(raw.length>500&&raw.length<=2048,'reproduced checkpoint size');activeProfile='secondary';ok(savePreschoolSession(x),'validated long progress saved');ok(JSON.stringify(readPreschoolSession(day,mode))===raw,'exact reload');ok(validAuxiliary([[abs,JSON.stringify({progress:raw})]]),'family backup accepts exact long progress');ok(!validAuxEntry([abs,JSON.stringify({progress:JSON.stringify({...x,index:99})})]),'invalid progress rejected');ok(!validAuxEntry([draftStorageKey('secondary','some-other-field'),JSON.stringify({progress:raw})]),'other draft field not loosened');ok(!writeDraft('secondary','ordinary-input',{answer:'x'.repeat(501)}),'ordinary input still capped');progress.push({mode,length:raw.length,valid:true})
 }
 return {bank:preschoolNumber129.length,choices,simulated:cases,perLevel:hist,legacySideVariants:legacySides,newSideVariants:0,legacy:true,progress}
})()`,ctx);console.log('NUMBER_REASONING129',JSON.stringify(out))
