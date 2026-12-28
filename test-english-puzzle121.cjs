const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const out=vm.runInContext(`(()=>{
 const check=(x,m)=>{if(!x)throw Error(m)};
 const p=freshProfile(),date='2026-12-29';p.config.entryYear=2025;
 check(new Set(englishWordPuzzleBank121.map(c=>c.id)).size===englishWordPuzzleBank121.length,'ids');
 for(const c of englishWordPuzzleBank121){const tiles=wordPuzzleTiles119(c),letters=wordPuzzleLetters119(c),used=[];for(const ch of letters){const i=tiles.findIndex((t,i)=>t===ch&&!used.includes(i));check(i>=0,'missing');used.push(i)}check(wordPuzzleValid119(c,used)&&wordPuzzleAnswer119(c,used),'spelling '+c.id);check(!wordPuzzleAnswer119(c,[]),'empty accepted');const blank=c.example.replace(new RegExp('\\\\b'+c.word+'\\\\b','ig'),'□'.repeat(c.word.length));check(!blank.toLowerCase().includes(c.word),'answer shown');}
 const row=english90Pool(2).find(r=>/\bcat\b/.test(r.phrase.toLowerCase()))||english90Pool(2).find(r=>/\bbook\b/.test(r.phrase.toLowerCase()));
 const q={englishId:row?.id,grade:2,audio:row?.phrase||'Cat',answer:row?.meaning||'고양이'};
 p.records['2026-12-28']={grade:2,questions:{'영어:0':q},answers:{'영어:0':{first:false,last:true}}};
 const learned=englishPuzzleLearned121(p,date);check(learned.length>0,'learned');
 const cases=englishPuzzleCases121(p,2,date);check(cases.some(c=>c.learned)&&cases.some(c=>c.discovery),'mixed');
 const from=englishPuzzleLevel121(p,2,date);for(const c of englishWordPuzzleBank121.slice(0,4))check(awardMission(p,'englishwords',c.id),'reward');
 check(!awardMission(p,'englishwords',englishWordPuzzleBank121[0].id)&&!gameProgress(p,'words').length,'duplicate or korean cross');
 const next=englishPuzzleLevel121(p,2,date);check(next.level>from.level&&next.tier>from.tier,'level');
 const sibling=freshProfile();check(!gameProgress(sibling,'englishwords').length,'sibling');check(!englishPuzzleReady127(sibling,0,date),'unassessed preschool gate');sibling.preschoolPlacement85={version:4,day:date,answers:placementBank93(4).map(q=>q.skill==='english'&&q.tier<=2)};check(englishPuzzleReady127(sibling,0,date),'proved preschool gate without age ceiling');check(!englishPuzzleReady127(freshProfile(),2,date),'school unknown not age unlocked');check(englishPuzzleReady127(freshProfile(),0,date,true),'retain earlier draft');check(englishPuzzleReady127(p,0,date),'retain earlier completion');
 check(gameCatalog.filter(x=>!x.grouped).length===7,'station count');
 return {bank:englishWordPuzzleBank121.length,learned:learned.map(x=>x.id),stage:[from.tier,next.tier],koreanUnchanged:true,sibling:true,firstRewardOnly:true};
})()`,ctx);console.log('ENGLISH_PUZZLE121',JSON.stringify(out));
