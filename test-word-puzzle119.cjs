const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const dirs=[__dirname,...['kids-v118-word-help','kids-v117-short-reading','kids-v116-reading-glossary','kids-v114-reading-voice','kids-v110-glossary'].map(d=>path.resolve(__dirname,'../'+d))];
const load=old=>{const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
const read=f=>fs.readFileSync(old&&f==='games.js'?path.resolve(__dirname,'../kids-v110-glossary/games.js'):dirs.map(d=>path.join(d,f)).find(p=>fs.existsSync(p)),'utf8');
for(const f of ['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'])vm.runInContext(read(f),ctx,{filename:f});return ctx};
const ctx=load(false);const result=vm.runInContext(`(()=>{
 const ck=(a,b)=>{if(!a)throw Error(b)},bands={},seen=new Set();let completed=0;
 state=freshProfile();activeProfile='primary';
 for(const c of wordPuzzleBank119){
  ck(!seen.has(c.id),'duplicate ID');seen.add(c.id);if(c.band)bands[c.band]=(bands[c.band]||0)+1;
  const r=wordPuzzleEntry119(c),clue=wordPuzzleClue119(c),tiles=wordPuzzleTiles119(c),letters=wordPuzzleLetters119(c);
  ck(r&&r.sourceUrl?.startsWith('https://'),'source');ck(!clue.meaning.includes(c.word)&&!clue.context.includes(c.word),'answer leaked');
  ck(tiles.length===letters.length+c.difficulty+1&&c.decoys.every(x=>!letters.includes(x)),'tile duplication '+c.word);ck(tiles.slice(0,letters.length).join('')!==letters.join(''),'unshuffled');
  const used=new Set(),correct=letters.map(x=>{const i=tiles.findIndex((t,i)=>t===x&&!used.has(i));used.add(i);return i});ck(wordPuzzleValid119(c,correct)&&wordPuzzleAnswer119(c,correct),'correct order');
  const wrong=[tiles.findIndex(x=>c.decoys.includes(x)),...correct.slice(1)];ck(!wordPuzzleAnswer119(c,wrong),'wrong order');ck(!wordPuzzleValid119(c,[correct[0],correct[0]]),'tile repeat');
  const before=JSON.stringify(state),key=wordPuzzleKey119(c);
  ck(writeDraft('primary',key,{selected:JSON.stringify(correct.slice(0,1)),solved:'0'}),'draft');
  ck(wordPuzzleDraft119(c).selected.length===1&&JSON.stringify(state)===before,'draft changed grade');
  ck(readDraft('secondary',key)===null,'profile leak');
  ck(awardMission(state,'words',c.id)&&!awardMission(state,'words',c.id),'reward duplicate');completed++;
 }
 for(let g=1;g<=6;g++)ck(wordPuzzleCases119(g,freshProfile()).length===6,'grade group');
 ck(state.stars===wordPuzzleBank119.length&&Object.keys(state.records).length===0&&!state.history&&!state.miniGameSessions,'learning stats or incompatible schema touched');
 ck(validProfile(state,'primary'),'new profile invalid');
 const seaPool=readingPool93(3,1).filter(r=>r.id!=='ocean-salt'),seaOrder=[seaPool[0].id,'ocean-salt',...seaPool.slice(1).map(r=>r.id)],sea=makeReading93(3,'2026-12-30',1,1,seaOrder);
 ck(sea.answer==='바다'&&isVerifiedReadingSource(sea)&&matchesQuestion('바다',sea)&&matchesQuestion('바다로',sea)&&!matchesQuestion('바다에서',sea)&&!matchesQuestion('산으로',sea),'verified answer particle semantics');
 const learnedProfile=freshProfile(),day='2026-12-27',g=3,pool=readingPool93(g,1),q=makeQuestion({date:day,subject:'문해력',plan:{version:28,grade:g,levels:{문해력:1},readingExtension115:true,readingOrder:['ice-density',...pool.filter(x=>x.id!=='ice-density').map(x=>x.id)],readingFocus:'이유·관계 생각하기'}},0);
 learnedProfile.records[day]={targets:[1,0,0],answers:{'문해력:0':{first:false,last:false}},questions:{'문해력:0':q}};
 let learned=wordPuzzleLearned119(learnedProfile,day);ck(learned.length>0&&learned.every(c=>c.learned&&!c.wrong&&c.subject==='문해력'),'context words incorrectly treated as vocabulary errors');ck(learned.some(c=>['밀도','질량','부피'].includes(c.word)),'actual passage term omitted');
 learnedProfile.records[day].answers['문해력:0'].hintPending='daily';ck(!wordPuzzleLearned119(learnedProfile,day).length,'unsubmitted hint incorrectly eligible');
 learnedProfile.records[day].answers['문해력:0'].hintPending=undefined;
 learnedProfile.history=[{mode:'practice',subject:'수학',day,ok:true,practiceSession:'fixture',practiceIndex:0,answerDetail:{prompt:'공책과 연필은 모두 몇 개인가요?',expected:'10'}}];
 ck(wordPuzzleLearned119(learnedProfile,day).some(c=>c.word==='합계'&&c.subject==='수학'),'actual practice term omitted');
 learnedProfile.history.push({mode:'practice',subject:'문해력',day,ok:false,practiceSession:'direct-word',practiceIndex:0,answerDetail:{prompt:'물질의 질량을 부피로 나눈 값을 무엇이라고 하나요?',expected:'밀도'}});
 const direct=wordPuzzleLearned119(learnedProfile,day);ck(direct.some(c=>c.word==='밀도'&&c.wrong),'direct vocabulary error omitted');ck(direct.filter(c=>['질량','부피'].includes(c.word)).every(c=>!c.wrong),'related vocabulary wrongly attributed');

 ck(!wordPuzzleLearned119(learnedProfile,'2026-12-26').length,'future record leak');const mix=wordPuzzleCases119(3,learnedProfile);ck(mix.some(c=>c.learned)&&mix.some(c=>c.discovery),'learning/new mix');
 const leveling=freshProfile(),initial=wordPuzzleCases119(1,leveling);ck(wordPuzzleLevel119(leveling,1).level===1&&wordPuzzleLevel119(leveling,1).difficulty===1,'initial level');
 initial.slice(0,4).forEach(c=>awardMission(leveling,'words',c.id));ck(wordPuzzleLevel119(leveling,1).level===2,'level not advanced');ck(wordPuzzleCases119(1,leveling).every(c=>!gameProgress(leveling,'words').includes(c.id)),'repeated completed before new');
 for(const c of wordPuzzleCases119(1,leveling).slice(0,4))awardMission(leveling,'words',c.id);
 ck(wordPuzzleLevel119(leveling,1).difficulty===2&&wordPuzzleCases119(1,leveling).some(c=>c.difficulty===2),'harder words not unlocked');
 ck(wordPuzzleLearned119(freshProfile(),day).length===0,'invented learning record');
 const c=wordPuzzleBank119[0],k=draftStorageKey('primary',wordPuzzleKey119(c)),aux=[k,localStorage.getItem(k)];ck(validAuxEntry(aux),'draft schema invalid');
 return {completed,bands,profile:JSON.stringify(state),aux}
})()`,ctx);assert.equal(result.completed,70);
if(fs.existsSync(path.resolve(__dirname,'../kids-v110-glossary/games.js'))){const old=load(true);old.saved=JSON.parse(result.profile);old.savedAux=result.aux;assert(vm.runInContext("validProfile(saved,'primary')&&validAuxEntry(savedAux)",old),'old version rejects data')}
console.log('WORD_PUZZLE119',JSON.stringify({completed:result.completed,bands:result.bands,stableRewards:true,profileDraft:true}));
