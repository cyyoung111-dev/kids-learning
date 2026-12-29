const fs=require('fs'),vm=require('vm'),ctx=vm.createContext({document:{getElementById:()=>({})},localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
console.log(vm.runInContext(`(()=>{
 const ck=(b,m)=>{if(!b)throw Error(m)};
 const bank=placementBank93(4), old=preschoolLadder120,plus=preschoolLanguage133;
 ck(plus.length===34&&old.length===275,'append-only count');
 ck(new Set(preschoolAll84.map(q=>q.id)).size===preschoolAll84.length,'all IDs unique');
 ck(bank.length===45&&bank.every(q=>!q.id.startsWith('p133-')),'existing placement unchanged');
 for(const q of plus){ck(q.opts.length===4&&new Set(q.opts).size===4&&q.answer>=0&&q.answer<4&&!!q.explain&&!!q.hint,'question '+q.id);ck(preschoolLookup89(q.id)===q,'lookup');}
 let combos=0;
 for(let level=0;level<5;level++){const pool=ladderGroups120('english',level).slice(3),forms=new Set(pool.map(x=>x.skill89));ck(forms.size===3,'forms '+level);ck(pool.filter(q=>q.id.startsWith('p133-')&&q.audio).length===3,'reply '+level);ck(pool.filter(q=>q.id.startsWith('p133-')&&!q.audio).length===3,'reading '+level);combos+=pool.length}
 const make=()=>{const p=freshProfile();p.preschoolPlacement85={version:4,day:'2026-12-20',answers:bank.map(q=>q.tier===0?true:null)};return p};
 const submit=(p,questions,okay=true)=>{questions.forEach((q,i)=>{const day='2026-12-'+(21+i);const s={mode:'matched-daily',day,ids:[q.id],reviewIds:[],first86:{[q.id]:okay}};p.preschoolAdaptive86=preEvidence86(p,s)});return preLevel86(p,questions[0].category,'2026-12-28')};
 const e=ladderGroups120('english',0).slice(3),same=e.filter(q=>q.skill89==='ladder120-listening').slice(0,4);
 ck(same.length===4&&submit(make(),same)===0,'single-form success cannot advance');
 const mixed=[e.find(q=>q.skill89==='ladder120-listening'),e.find(q=>q.skill89==='ladder120-reading'),e.find(q=>q.skill89==='ladder120-reply'),e.filter(q=>q.skill89==='ladder120-reading')[1]];
 ck(submit(make(),mixed)===1,'mixed evidence advances');
 const kor=ladderGroups120('korean',0).slice(3),p=make();ck(submit(p,kor.filter(q=>q.skill89==='ladder120-word').slice(0,4))===0,'single Korean form cannot advance');
 ck(submit(make(),[kor.find(q=>q.skill89==='ladder120-word'),kor.find(q=>q.skill89==='ladder120-compose'),kor.find(q=>q.skill89==='ladder120-sound'),kor.filter(q=>q.skill89==='ladder120-compose')[1]])===1,'diverse Korean evidence advances');
 const reply=mixed[2],session={first86:{},reviewIds:[],tried:[],heard86:[reply.id],cue86:[reply.id]};ck(preFirst86(session,reply,true)[reply.id]===null,'text substitute excluded');ck(preFirst86({...session,cue86:[]},reply,true)[reply.id]===true,'independent heard reply accepted');
 const initialized=make();for(let d=21;d<=27;d++){let day='2026-12-'+d,rr=preschoolMatchedRotation85(day,'secondary','matched-daily',initialized,[]);ck(rr.ids.every(id=>!!preschoolLookup89(id)),'session lookup');ck(validPreschoolSession({version:2,day,mode:'matched-daily',...rr,index:0,answered:false,interacted:false},day,'matched-daily'),'restore');}
 return JSON.stringify({new:plus.length,englishForms:3,levels:5,pool:combos,placement:bank.length,advancement:'mixed only',restorableDays:7});
 })()`,ctx));
