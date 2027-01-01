const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const check=(x,m)=>{if(!x)throw Error(m)},seen=new Set(),langs={ko:new Set(),en:new Set()};let n=0;
 for(const b of crosswordBoards147){
  const lang=crosswordLang147(b),{words,cells,width,height}=crosswordLayout147(b);
  check(!seen.has(b.id)&&words.length===b.level+3,'board identity');seen.add(b.id);
  check(width<=(lang==='ko'?8:10)&&height<=(lang==='ko'?8:10),'dimensions');
  check(words.some(w=>w.d==='a')&&words.some(w=>w.d==='d'),'both directions');
  const rendered=new Map(),linked=new Set([0]);
  for(const [i,w] of words.entries()){
   langs[lang].add(w.word);check(w.clue&&words.every(x=>!w.clue.includes(x.word)),'leaked clue '+b.id+' '+w.word);
   check(w.letters.length===w.coords.length,'length');
   w.coords.forEach(([r,c],j)=>{const k=r+','+c,old=rendered.get(k);check(!old||old.letter===w.letters[j]&&!old.dirs.includes(w.d),'collision');rendered.set(k,{letter:w.letters[j],dirs:[...(old?.dirs||[]),w.d],ids:[...(old?.ids||[]),i]})});
  }
  for(let k=0;k<words.length;k++)for(const v of rendered.values())if(v.ids.some(i=>linked.has(i)))v.ids.forEach(i=>linked.add(i));
  check(linked.size===words.length,'disconnected');
  // Every touching pair must belong to a declared across/down clue.
  for(const [k,v] of rendered){const [r,c]=k.split(',').map(Number);for(const [dr,dc] of [[0,1],[1,0]]){const other=rendered.get((r+dr)+','+(c+dc));check(!other||v.ids.some(i=>other.ids.includes(i)),'unintended word')}}
  n+=words.length;
 }
 check(seen.size===36,'catalogue');check(crosswordNormalize147(' SCHOOL. ','en')==='school'&&crosswordNormalize147('금속 활자','ko')==='금속활자','normalization');
 const p=freshProfile(),q=freshProfile(),day='2027-01-01',e={reading:{stage:3},english:{stage:0},englishForms135:{reading:{stage:2},reply:{stage:4}}};
 check(crosswordReady147(p,'ko',day,e)&&!crosswordReady147(p,'en',day,e),'separate evidence');check(!crosswordReady147(q,'ko',day,{reading:{stage:0}}),'second not preopen');
 p.games={'crossword-ko':['access']};check(crosswordReady147(p,'ko',day,{reading:{stage:0}})&&validProfile(p,'primary'),'once open persists');
 const list=crosswordMenuBoards147(p,'ko',day);check(list.length===6,'level 1 only');const oldStars=p.stars;
 list.slice(0,3).forEach(b=>{check(awardMission(p,'crossword-ko',b.id)&&!awardMission(p,'crossword-ko',b.id),'reward once')});
 check(crosswordLevel147(p,'ko')===2&&crosswordMenuBoards147(p,'ko',day).some(b=>b.level===2)&&p.stars===oldStars+3,'level up');
 check(crosswordLevel147(q,'ko')===1,'isolation');
 const b=list[0],answer=b.words[0][0];check(writeDraft('primary',crosswordKey147(b),{'cw-solved':JSON.stringify({0:answer,1:'wrong'}),'cw-selected':'1','cw-answer':'test'}),'draft');check(Object.keys(crosswordRead147(b,'primary').answers).length===1&&crosswordRead147(b,'secondary').input==='','draft validation isolation');
 const key=draftStorageKey('primary',crosswordKey147(b));check(validAuxEntry([key,localStorage.getItem(key)]),'backup compatible');
 return {boards:seen.size,words:n,unique:Object.fromEntries(Object.entries(langs).map(([k,v])=>[k,v.size])),directions:true,clueLeak:false,unlock:true,level:true,draft:true,reward:true};
})()`,ctx);console.log('CROSSWORD147',JSON.stringify(result));
