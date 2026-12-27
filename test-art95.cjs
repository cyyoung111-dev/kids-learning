const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const files=['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'];
function load(root){const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});vm.runInContext(files.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n'),ctx);return ctx}
const ctx=load(__dirname),result=vm.runInContext(`(()=>{
 const fresh=freshProfile(),free=Object.fromEntries(['character','accessory','background'].map(k=>[k,[...Array(k==='character'?14:k==='accessory'?10:8).keys()].filter(i=>explorerUnlocked95(fresh,explorerItem(k,i)))]));
 if(JSON.stringify(free)!==JSON.stringify({character:[0,1,2,4],accessory:[0],background:[0]}))throw Error('free '+JSON.stringify(free));
 const old={...fresh,profileCharacter:5,profileAccessory:2,explorerStyle:{version:1,owned:['accessory:4'],accessory:4,background:1}};
 if(!validProfile(old,'primary')||!explorerUnlocked95(old,explorerItem('character',5))||!explorerUnlocked95(old,explorerItem('accessory',4))||!explorerUnlocked95(old,explorerItem('background',1)))throw Error('legacy selection');
 const granted={...old,profileCharacter:0,explorerStyle:{...old.explorerStyle,freeEarned95:['character:5','background:1'],background:undefined}};
 if(!validProfile(granted,'primary')||!explorerUnlocked95(granted,explorerItem('character',5))||explorerRewardSummary(granted).spent!==4)throw Error('grandfather');
 if(validExplorerStyle({...granted.explorerStyle,freeEarned95:['character:12']}))throw Error('paid item grant injection');
 const level={...fresh,preschoolDays:['2026-12-21','2026-12-22','2026-12-23','2026-12-24']};
 if(explorerUnlocked95(level,explorerItem('character',7))||!explorerUnlocked95(level,explorerItem('accessory',1))||!explorerUnlocked95(level,explorerItem('background',1))||explorerUnlocked95(level,explorerItem('accessory',4)))throw Error('gate versus paid');
 let combos=0;for(let i=0;i<14;i++)for(let a=0;a<10;a++)for(let b=0;b<8;b++){const html=explorerPortrait(i,a,false,b);if(/undefined|NaN/.test(html)||!html.includes('art95-portrait')||!html.includes('data-art-index="'+i+'"')||!html.includes('data-background="'+b+'"')||!html.includes('fill-box'))throw Error('art');combos++}
 return {free,combos,grandfather:JSON.stringify(granted)}
})()`,ctx);
if(process.argv[2]){let old=load(path.resolve(process.argv[2]));assert(vm.runInContext('validProfile('+result.grandfather+',"primary")',old),'v94 must accept unchanged paid ledger and optional legacy entitlement')}
console.log('ART95 model',JSON.stringify({free:result.free,combinations:result.combos,legacyValid:!!process.argv[2]}));assert.equal(result.combos,1120)
