const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const p=freshProfile(),before=JSON.stringify(p),r=playgroundRecommendation83(p,2);if(!r||r.id!=='maze'||r.resume||JSON.stringify(p)!==before)throw Error('initial recommendation');
 const m=miniInitial('maze',miniMazeMaps[0]);m.path.push(1);p.miniGameSessions={maze:{[m.mission]:m}};const pending=playgroundRecommendation83(p,3);if(!pending?.resume||pending.mission!==m.mission)throw Error('previous-grade pending');
 const stats=playgroundStation83(gameCatalog.find(x=>x.id==='maze'),p,3);if(stats.pending!==1||stats.total!==3||stats.count!==0)throw Error('current grade denominator');
 const old=JSON.stringify(p);if(!playgroundFeature83(p,3).includes('이어서 탐험하기')||JSON.stringify(p)!==old)throw Error('feature write');
 const pair=miniInitial('pairs',miniPairCases[0]);pair.matched=[0,2];if(!miniProgress83('pairs',pair).includes('2/4'))throw Error('pair progress');
 const detective=miniInitial('detective',miniDetectiveCases[0]);detective.stage=1;detective.clue=0;if(!miniProgress83('detective',detective).includes('1/2'))throw Error('detective progress');
 const arts=[...gameCatalog.filter(x=>!x.grouped).map(x=>x.id),...Object.keys(preschoolCategories)].map(playgroundScene83);if(arts.length!==13||arts.some(x=>!x.startsWith('<svg')||x.includes('http')||x.includes('<script'))||new Set(arts).size!==13)throw Error('vector art');
 state=p;parentMode=false;miniScreen={id:'maze',mission:m.mission,profile:activeProfile};const beforeTap=JSON.stringify(state);mazeTap83(15);if(JSON.stringify(state)!==beforeTap)throw Error('invalid tap jumped');
 return {art:arts.length,gradeDenominator:true,pendingResume:true,readOnly:true,pairProgress:true,detectiveProgress:true,invalidTapBlocked:true}
})()`,ctx);console.log('v83 playground model:',JSON.stringify(result));assert.equal(result.art,12)
