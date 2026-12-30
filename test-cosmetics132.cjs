const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'];
const disk=new Map(),nodes={},c=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(files.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n'),c);
const r=vm.runInContext(`(()=>{
 const assert=(x,m)=>{if(!x)throw Error(m)},p=freshProfile(),newIds={},catalog={character:explorerNames,accessory:explorerAccessories,background:explorerBackgrounds};
 for(const [kind,list] of Object.entries(catalog)){
  const items=list.map((_,i)=>explorerItem(kind,i)),fresh=items.filter(explorerNewItem132);
  assert(fresh.length===12,'new count '+kind);
  assert(fresh.filter(x=>x.price===0&&x.level===1&&explorerUnlocked95(p,x,1)).length===2,'starter '+kind);
  assert(fresh.filter(x=>x.price===0&&x.level>1).length===5,'reward '+kind);
  assert(fresh.filter(x=>x.price>0).length===5,'paid '+kind);
  for(const x of fresh){assert(explorerItemById(x.id).index===x.index,'ID');if(x.price>0)assert(!explorerUnlocked95(p,x,100),'paid must be purchased');else assert(explorerUnlocked95(p,x,x.level),'level reward')}
  newIds[kind]=fresh.map(x=>x.id)
 }
 const pets=explorerPets132.slice(1,11).map((_,i)=>explorerItem('pet',i+1));assert(pets.length===10&&pets.every(x=>x.price===0&&x.level>1&&!explorerUnlocked95(p,x,1)&&explorerUnlocked95(p,x,x.level)),'pets are reward only');
 let combos=0;for(let i=22;i<34;i++)for(let a=18;a<30;a++)for(let b=16;b<28;b++)for(let pet=1;pet<=10;pet++){
  const html=explorerPortrait(i,a,true,b,'idle',pet);assert(!/undefined|NaN/.test(html)&&html.includes('data-pet="'+pet+'"')&&html.includes('art132/pets132.webp'),'sprite');combos++;
 }
 const old={...p,profileCharacter:5,profileAccessory:2,explorerStyle:{version:1,owned:['accessory:4'],accessory:4,background:1}};
 const extra={version:1,earned:['character:14'],active:{character:{index:14,base:explorerBaseToken97(old,'character')}}};
 old.explorerStyle.extra97=extra;
 const bought=explorerItem('character',29),pet=explorerItem('pet',1);
 const style={...old.explorerStyle,extra132:{version:1,earned:[bought.id,pet.id],active:{character:{index:29,base:explorerBaseToken132(old,'character')},pet:{index:1,base:explorerBaseToken132(old,'pet')}}}};
 const current={...old,explorerStyle:style,explorerName132:'별빛 친구'};
 assert(validProfile(current,'primary')&&explorerActive132(current,'character')===29&&explorerActive132(current,'pet')===1,'valid profile');
 assert(explorerRewardSummary(current).spent===4+bought.price,'coin ledger once, pet free');
 assert(!validExplorerStyle({...style,extra132:{...style.extra132,earned:[bought.id,bought.id]}}),'duplicate');
 assert(!validExplorerStyle({...style,extra132:{...style.extra132,earned:['character:1']}}),'invalid scope');
 assert(!validExplorerStyle({...style,owned:[...style.owned,bought.id]}),'new cost cannot duplicate legacy ledger');
 assert(!validExplorerStyle({...style,character:22}),'new id cannot leak into legacy field');
 assert(!validExplorerStyle({...style,extra97:{...extra,earned:[bought.id]}}),'new id cannot leak into old extension');
 const changed=JSON.parse(JSON.stringify(current));changed.profileCharacter=2;assert(explorerActive132(changed,'character')===null&&explorerUnlocked95(changed,bought),'old client change preserves earned');
 assert(!validExplorerName132('x'.repeat(21))&&!validExplorerName132(' space ')&&validExplorerName132('달빛🌙')&&validExplorerName132(''),'nickname validation');
 const family={format:'kids-learning-family',version:2,profiles:{primary:{...current,profile:'primary'},secondary:{...freshProfile(),profile:'secondary',explorerName132:'다른 친구'}},auxiliary:[]};
 assert(validFamily(family),'family backup accepts extension and nickname');return {newIds,pets:pets.length,combos,spent:explorerRewardSummary(current).spent}
})()`,c);
assert.equal(r.combos,17280);
console.log('COSMETICS132 model:',JSON.stringify({added:Object.fromEntries(Object.entries(r.newIds).map(([k,v])=>[k,v.length])),pets:r.pets,combinations:r.combos,legacyAndNewSpent:r.spent}));
