const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),disk=new Map(),nodes={};
const localStorage={get length(){return disk.size},key:i=>[...disk.keys()][i]??null,getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)};
const ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage,location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const r=vm.runInContext(`(()=>{
 const must=(x,m)=>{if(!x)throw Error(m)},out={partialPrior:0,partialAfter:0,fullRepeat:0,profileIsolation:0,submittedEvidence:0,unsubmittedEvidence:0,schoolCases:0};
 must(learningDayKst144(new Date('2026-12-30T14:59:59Z'))==='2026-12-30'&&learningDayKst144(new Date('2026-12-30T15:00:00Z'))==='2026-12-31','KST boundary');const days=['2026-12-29','2026-12-30'];activeProfile='secondary';state=freshProfile();state.config.entryYear=2028;
 const mode='matched-daily',pick=(p,d)=>numberRotation129(preschoolMatchedRotation85(d,'secondary',mode,p,[]),p,d,mode,[]);
 for(const version of [3,5,6])for(let tier=0;tier<5;tier++){
  state=freshProfile();state.config.entryYear=2028;state.preschoolPlacement85={version,day:'2026-12-20',answers:placementBank93(version).map(q=>q.tier<=tier)};
  const old=pick(state,days[0]),unaware=pick(state,days[1]),oldNumber=old.ids.find(id=>preschoolLookup89(id).category==='number');
  const idx=old.ids.indexOf(oldNumber),checkpoint={version:2,day:days[0],mode,...old,index:idx,answered:true,interacted:true,tried:[oldNumber],first86:{[oldNumber]:true}};
  must(savePreschoolSession(checkpoint),'save prior checkpoint');
  const raw=readDraft('secondary',preschoolProgressKey(days[0],mode)).progress,but=JSON.stringify(state);
  if(unaware.ids.includes(oldNumber))out.partialPrior++;
  const basis=preschoolRotationBasis144(state,'secondary',days[1]),next=pick(basis,days[1]);
  must(!next.ids.includes(oldNumber),'yesterday duplicate '+version+'/'+tier);out.partialAfter+=Number(next.ids.includes(oldNumber));
  must(JSON.stringify(state)===but&&readDraft('secondary',preschoolProgressKey(days[0],mode)).progress===raw,'original or draft altered');
  must(basis.preschoolAdaptive86?.evidence?.some(e=>e.id===oldNumber&&e.ok===true),'submitted answer not in derived evidence');
  out.submittedEvidence++;
  const other=preschoolRotationBasis144(freshProfile(),'primary',days[1]);must(!other.preschoolVariantExposure89[oldNumber],'child exposure leak');out.profileIsolation++;
  must(!basis.preschoolVariantExposure89[old.ids.at(-1)]||old.ids.at(-1)===oldNumber,'unseen item falsely exposed');
  removeDraft('secondary',preschoolProgressKey(days[0],mode));
 }
 // Completed and replayed sessions retain date, item IDs and markers.
 const p=freshProfile(),a=preschoolRotatedIds78(days[0],'secondary','daily',p),s={version:2,day:days[0],mode:'daily',...a,index:4,answered:true,interacted:true,tried:a.ids.slice(),first86:{}};
 p.preschoolDaily88=preCalendarStore88(p,s,['c','c','c','c','c']);
 const replay=preReplay88(p,days[0],'daily');must(replay.replay88===true&&JSON.stringify(replay.ids)===JSON.stringify(a.ids)&&replay.reviewIds.length===a.ids.length,'same-day replay identity');
 // Incorrectly stored first86 on an audio item without audio heard must not
 // silently turn into listening evidence.
 state=freshProfile();const listen=preschoolRotatedIds78(days[0],'secondary','daily',state),id=listen.ids.find(id=>preschoolLookup89(id).audio&&preschoolLookup89(id).category==='english'),i=listen.ids.indexOf(id);
 const skip={version:2,day:days[0],mode:'daily',...listen,index:i,answered:false,interacted:true,tried:[id],first86:{[id]:true}};
 must(savePreschoolSession(skip),'save listening fixture');out.unsubmittedEvidence=preschoolRotationBasis144(state,'secondary',days[1]).preschoolAdaptive86?.evidence?.length||0;
 must(out.unsubmittedEvidence===0,'unmeasured audio evidence');removeDraft('secondary',preschoolProgressKey(days[0],'daily'));
 // School assignment is ranked, but unattempted material does not falsely
 // become a completed/independent review. Actual submitted evidence does.
 activeProfile='primary';state=freshProfile();state.config.entryYear=2025;state.config.days=Array(7).fill(25);
 const first=buildLearningPlan(days[0]);state.records[days[0]]=first;const pair=Object.entries(first.questions)[0],key=questionRotationKey78(pair[1],pair[0].split(':')[0],first.grade);
 must(rotationSeen78(state,days[1],first.grade,true,false,21).has(key),'assigned diversity missing');must(!dailyActualExposure144(state,days[1],first.grade).has(key),'unanswered falsely exposed');
 first.answers[pair[0]]={first:true,last:true,actual:days[0]};must(dailyActualExposure144(state,days[1],first.grade).has(key),'submitted evidence missing');
 const snapshot=JSON.stringify(state),second=buildLearningPlan(days[1]);must(JSON.stringify(state)===snapshot&&second.dailyExposure144,'new daily plan mutates old');
 must(!Object.entries(second.questions).some(([k,q])=>questionRotationKey78(q,k.split(':')[0],second.grade)===key&&!q.rotationReview),'seen material not marked');out.schoolCases++;
 return out;
})()`,ctx);
assert.equal(r.partialAfter,0);assert.equal(r.submittedEvidence,15);assert.equal(r.profileIsolation,15);console.log('DAILY_EXPOSURE144',JSON.stringify(r));
