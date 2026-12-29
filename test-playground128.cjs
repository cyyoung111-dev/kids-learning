const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const out=vm.runInContext(`(()=>{
 const ok=(x,m)=>{if(!x)throw Error(m)},day='2026-12-29',all=Object.keys(playgroundGateTable128),open=(p)=>all.filter(id=>playgroundReady128(p,id,day));
 const unknown=freshProfile();const first=freshProfile(),second=freshProfile();first.config.entryYear=2025;second.config.entryYear=2028;
 ok(JSON.stringify(open(first))===JSON.stringify(open(second)),'new profiles same baseline, not age');ok(open(unknown).join(',')==='maze,piano','baseline');
 const assessed=(n,k,en)=>({version:4,day,answers:placementBank93(4).map(q=>q.tier<=(q.skill==='number'?n:q.skill==='korean'?k:en))});
 second.preschoolPlacement85=assessed(3,2,0);const mixed=playgroundEvidence128(second,day);
 ok(mixed.number.stage===3&&mixed.reading.stage===2&&mixed.english.stage===0,'domains independent');
 ok(playgroundReady128(second,'market',day)&&playgroundReady128(second,'words',day),'numeracy and reading gate');
 ok(!playgroundReady128(second,'englishwords',day)&&!playgroundReady128(second,'travel',day)&&!playgroundReady128(second,'detective',day),'unproved gates');
 ok(marketAvailable128(second,mixed).join(',')==='change-small','small market not 5000');
 second.preschoolPlacement85=assessed(4,4,4);const upper=playgroundEvidence128(second,day);
 ok(open(second).length===all.length,'advanced preschool same full catalogue');
 ok(marketAvailable128(second,upper).includes('change-medium')&&!marketAvailable128(second,upper).includes('change'),'not cap by age, 5000 needs more evidence');
 awardMission(second,'market','change-small');awardMission(second,'market','change-medium');
 ok(marketAvailable128(second,upper).includes('change'),'progress unlocks advanced market');
 first.diagnostic={version:1,grade:2,day,scores:Object.fromEntries(['문해력','수학','영어'].map(s=>[s,{total:5,correct:3,skipped:0,level:1}]))};
 const proven=playgroundEvidence128(first,day);ok(open(first).length===all.length&&marketAvailable128(first,proven).includes('change'),'verified school readiness');
 first.diagnostic.scores.영어={total:5,correct:0,skipped:5,level:0};ok(!playgroundReady128(first,'englishwords',day)&&playgroundReady128(first,'market',day),'school weak area does not auto unlock');
 ok(playgroundReady128(first,'englishwords',day,true),'pending draft grandfathered');awardMission(first,'englishwords',englishWordPuzzleBank121[0].id);ok(playgroundReady128(first,'englishwords',day),'completed grandfathered');
 const unlocked=freshProfile();unlocked.playgroundUnlocked138=['englishwords','challenge-korean'];ok(validProfile(unlocked,'secondary')&&playgroundReady128(unlocked,'englishwords',day),'permanent unlock after evidence drops');
 ok(!validProfile({...unlocked,playgroundUnlocked138:['unknown']},'secondary'),'unknown unlock rejected');
 const prior=JSON.stringify(second);open(second);playgroundMiniCases128(second,'maze',day);ok(JSON.stringify(second)===prior,'read only');
 const empty=freshProfile();empty.config.difficulty='2';empty.config.levels={영어:'2'};ok(!playgroundReady128(empty,'englishwords',day),'manual difficulty not mastery');
 return {catalogue:all.length,unknown:open(unknown),mixed:open({...second,preschoolPlacement85:assessed(3,2,0),games:{}}),high:open(second),independent:true,marketTiers:true,legacyDraft:true,readOnly:true}
})()`,ctx);console.log('PLAYGROUND128',JSON.stringify(out))
