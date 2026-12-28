const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'];
function load(root){const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});vm.runInContext(files.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n'),ctx);return ctx}
const c=load(__dirname),result=vm.runInContext(`(()=>{
 const p=freshProfile(),names={character:explorerNames,accessory:explorerAccessories,background:explorerBackgrounds},free={},newItems=[];
 for(const kind of Object.keys(names)){
  free[kind]=names[kind].slice(0,explorerNewBoundary132[kind]).map((_,i)=>i).filter(i=>explorerUnlocked95(p,explorerItem(kind,i)));
  for(let i=explorerNewBoundary97[kind];i<explorerNewBoundary132[kind];i++){
   const item=explorerItem(kind,i);if(item.price!==0||item.level<3||explorerUnlocked95(p,item)||explorerUnlocked95(p,item,item.level-1)||!explorerUnlocked95(p,item,item.level))throw Error('new gate '+item.id);
   newItems.push(item.id)
  }
 }
 const old={...p,profileCharacter:5,profileAccessory:2,explorerStyle:{version:1,owned:['accessory:4'],accessory:4,background:1}};
 const extra={version:1,earned:['character:14','accessory:10','background:8'],active:Object.fromEntries([['character',14],['accessory',10],['background',8]].map(([k,index])=>[k,{index,base:explorerBaseToken97(old,k)}]))};
 const current={...old,explorerStyle:{...old.explorerStyle,extra97:extra}};
 if(!validProfile(current,'primary')||explorerRewardSummary(current).spent!==4||!explorerUnlocked95(current,explorerItem('character',14))||explorerActive97(current,'character')!==14)throw Error('extension');
 const copied=JSON.parse(JSON.stringify(current));copied.profileCharacter=1;if(explorerActive97(copied,'character')!==null||!explorerUnlocked95(copied,explorerItem('character',14)))throw Error('older device change');
 for(const bad of [{...extra,earned:['character:1']},{...extra,active:{character:{index:15,base:'[null,null]'}}},{...extra,earned:['character:14','character:14']}])if(validExplorerStyle({...old.explorerStyle,extra97:bad}))throw Error('bad extension');
 if(validExplorerStyle({...old.explorerStyle,character:14}))throw Error('new item in legacy field');
 let combos=0;for(let i=0;i<22;i++)for(let a=0;a<18;a++)for(let b=0;b<16;b++){let h=explorerPortrait(i,a,true,b);if(/undefined|NaN/.test(h)||!h.includes('data-art-index="'+i+'"')||!h.includes('data-background="'+b+'"')||i>=14&&!h.includes('art97/characters97.webp')||a>=10&&!h.includes('art97/accessories97.webp')||b>=8&&!h.includes('art97/backgrounds97.webp'))throw Error('sprite');combos++}
 return {free,newItems:newItems.length,combos,profile:JSON.stringify(current)}
})()`,c);
assert.deepEqual(JSON.parse(JSON.stringify(result.free)),{character:[0,1,2,4],accessory:[0],background:[0]});assert.equal(result.newItems,24);assert.equal(result.combos,6336);
if(process.argv[2]){const old=load(path.resolve(process.argv[2]));assert(vm.runInContext('validProfile('+result.profile+',"primary")',old),'v96 validator must accept optional expansion');assert.equal(vm.runInContext('explorerRewardSummary('+result.profile+').spent',old),4)}
console.log('ART97 model',JSON.stringify({free:result.free,newItems:result.newItems,combos:result.combos,legacyValid:!!process.argv[2]}));
