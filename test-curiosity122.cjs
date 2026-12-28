const fs=require('fs'),vm=require('vm'),nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const out=vm.runInContext(`(()=>{
 const check=(x,m)=>{if(!x)throw Error(m)};
 state=freshProfile();state.config.entryYear=2025;const day=today(),q={topic:'과학·날씨',unit:'reading-facts',contentId:'readprobe121-thunder',q:'글',answer:'빛',ex:'근거',grade:3,attemptSaved:false};current=q;subject='문해력';parentMode=false;
 check(curiosityCurrent122()===null,'pregrade exposed');current={...q,attemptSaved:true};
 let saves=0;save=()=>{saves++;return true};holdLearning=()=>false;
 check(curiosityMark122(),'mark');check(curiosityMark122(),'repeat');check(saves===1&&Object.keys(state.curiosity122).length===1&&state.stars===0,'score or duplicate');
 check(validProfile(state,'primary'),'profile');let old=JSON.stringify(state.curiosity122);current={...current,contentId:'another',topic:'문화'};save=()=>false;check(!curiosityMark122()&&JSON.stringify(state.curiosity122)===old,'rollback');
 check(curiosityReport122(state,day,day).includes('과학·날씨')&&curiosityReport122(state,day,day).includes('적성 판정이 아닙니다'),'report');
 const second=freshProfile();check(curiosityReport122(second,day,day).includes('아직 표시된 주제는 없어요'),'sibling');return {postGradeOnly:true,duplicateOne:true,rollback:true,report:true,sibling:true};
})()`,ctx);console.log('CURIOSITY122',JSON.stringify(out));
