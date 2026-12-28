const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),ctx=vm.createContext({console});
vm.runInContext(fs.readFileSync(__dirname+'/content.js','utf8'),ctx);
const result=vm.runInContext(`(()=>{
 const ck=(a,b)=>{if(!a)throw Error(b)},all=glossaryEntries110(),counts={total:all.length,roots:0,math:0,reading:0};
 ck(new Set(all.map(r=>r.word)).size===all.length,'duplicate words');
 for(const row of all){
  ck(row.word&&row.meaning&&row.example&&row.sourceUrl?.startsWith('https://'),row.word+' missing validated source/example');
  ck(glossaryFind110(row.word)[0].word===row.word,row.word+' exact lookup');
  if(row.hanja)ck(glossaryFind110(row.hanja).some(r=>r.word===row.word),row.word+' Hanja lookup');
  if(row.category==='한자 어휘')counts.roots++;
  if(row.category==='수학 문장')counts.math++;
  if(row.category==='읽을 글')counts.reading++;
 }
 ck(glossaryFind110(' 차 이 ')[0].word==='차이','whitespace');
 ck(glossaryFind110('금속활자')[0].word==='금속 활자'&&glossaryFind110('저축 목 표')[0].word==='저축 목표','compound word whitespace');
 ck(glossaryFind110('水').length>=2,'root search');
 ck(glossaryFind110('이상','수학 문장')[0].hanja==='以上','math sense');
 ck(!glossaryFind110('<script>alert(1)</script>').length,'unmatched unsafe query');
 ck(!glossaryFind110('알수없는말').length,'invented fallback');
 for(const w of ['지하수','화석','위상','만조','간조','달팽이관','금속 활자','저축 목표'])ck(glossaryFind110(w,'읽을 글').some(r=>r.word===w),'new sourced word missing '+w);
 for(const [w,h,id] of [['일식','日蝕','73678'],['보존','保存','14528'],['습도','濕度','83455'],['식별','識別','90728'],['자전','自轉','73166'],['화폐','貨幣','87697'],['분해','分解','60269']]){const r=glossaryFind110(h)[0];ck(r.word===w&&r.sourceUrl.endsWith(id),'new accurate Hanja or source');}
 ck(glossaryFind110('日食')[0].word==='일식'&&glossaryFind110('상감')[0].sourceLabel.includes('기존 사실 지문'),'alternate Hanja and passage-specific source');
 ck(glossaryFind110('','한자 어휘').length===24,'category');
 ck(glossaryFind110('이상')[0].meaning.includes('기준이 되는 수와'),'inclusive boundary');
 ck(glossaryFind110('초과')[0].meaning.includes('같은 수는 들어가지 않아요'),'exclusive boundary');
 return counts
})()`,ctx);assert.deepEqual(JSON.parse(JSON.stringify(result)),{total:71,roots:24,math:9,reading:38});console.log('GLOSSARY110',JSON.stringify(result));
// The source bank is independent of the app; load the whole model to
// exercise the existing validated story metadata and after-answer explanation.
const disk=new Map(),nodes={},model=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),model);
const cases=vm.runInContext(`(()=>{
 const ck=(a,b)=>{if(!a)throw Error(b)},types=new Set();let checked=0;
 for(let grade=1;grade<=3;grade++)for(let level=0;level<=2;level++)for(let i=0;i<180;i++){
  const q=generateMath17({date:'2027-03-02',plan:{grade,levels:{수학:level}}},i);
  if(!validStory17(q.story17)||!mathStoryWorked105(q))continue;
  types.add(q.story17.type);checked++;const before=JSON.stringify(q),read=mathStoryRead110(q),solution=mathTeachingSolution105(q),hint=learningHintControls(q,'수학');
  ck(read.includes('주어진 것:')&&read.includes('구할 것:'),q.story17.type+' missing comprehension');
  for(const [i,n] of q.story17.nums.entries())ck(read.includes(story17Labels[q.story17.type][i]+' '+n.toLocaleString('ko-KR')+story17Units[q.story17.type][i]),'quantity mismatch');
  ck(solution.includes(read)&&hint.includes('숫자마다 무엇을 나타내나요?'),q.story17.type+' integration');
  ck(JSON.stringify(q)===before,'question mutated');
 }
 return {checked,types:[...types]}
})()`,model);assert(cases.checked>100);assert(cases.types.length>=9);console.log('MATH_READING110',JSON.stringify(cases));
