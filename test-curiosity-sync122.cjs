const fs=require('fs'),vm=require('vm'),nodes={},disk=new Map(),ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','segmented.js','questions.js','games.js','parent.js','practice.js','reflection.js','cloud-family.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
const out=vm.runInContext(`(()=>{
 const check=(v,m)=>{if(!v)throw Error(m)};
 const day='2026-12-29',first=freshProfile(),second=freshProfile();first.profile='primary';first.config.entryYear=2025;second.profile='secondary';second.config.entryYear=2028;
 const x={day,subject:'문해력',topic:'과학·날씨',key:'readprobe121-thunder'},y={day,subject:'입학 전',topic:'숫자 그림 놀이',key:'p120-number-4-1'};
 first.curiosity122={[curiosityKey122(x)]:x};second.curiosity122={[curiosityKey122(y)]:y};
 const backup={format:'kids-learning-family',version:2,profiles:{primary:first,secondary:second},auxiliary:[]};check(validFamily(backup),'family backup validation');
 const parts=partitionFamily(backup),roundtrip=joinSegmented(parts,'2026-12-29T00:00:00Z');check(JSON.stringify(roundtrip.profiles.primary.curiosity122)===JSON.stringify(first.curiosity122)&&JSON.stringify(roundtrip.profiles.secondary.curiosity122)===JSON.stringify(second.curiosity122),'segmented merge');
 const a=cloudParentProfileMarkup(roundtrip.profiles.primary,'primary',7,day),b=cloudParentProfileMarkup(roundtrip.profiles.secondary,'secondary',7,day);
 check(a.includes('과학·날씨')&&!a.includes('숫자 그림 놀이')&&b.includes('숫자 그림 놀이')&&!b.includes('과학·날씨'),'parent report isolation');
 const old={...first};delete old.curiosity122;check(validProfile(old,'primary'),'legacy profile');
 return {roundtrip:true,parentReadOnly:true,legacy:true,profileIsolation:true,parts:parts.length};
})()`,ctx);console.log('CURIOSITY_SYNC122',JSON.stringify(out));
