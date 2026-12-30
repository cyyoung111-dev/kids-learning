const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]??null},location:{protocol:'file:'},navigator:{},console,alert(){},crypto:require('node:crypto').webcrypto,TextEncoder,URLSearchParams,setTimeout,clearTimeout});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','diary.js','storage.js','longterm.js','segmented.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const run=x=>vm.runInContext(x,ctx);
(async()=>{
const r=await run(`(async()=>{
 const day='2026-12-28',asOf='2026-12-29',city='seoul',raw={daily:{time:[day],weather_code:[3],temperature_2m_min:[-2.1],temperature_2m_max:[4.8]}};
 const w=diaryWeatherFrom138(raw,day,city,'recent-model');
 if(w.kind!=='cloudy'||!diaryWeatherUrl138(day,city,asOf).url.includes('timezone=Asia%2FSeoul')||!diaryWeatherUrl138('2026-12-20',city,asOf).url.startsWith('https://archive-api.open-meteo.com/'))throw Error('weather');
 if(diaryWeatherUrl138('2026-12-30',city,asOf)!==null||diaryWeatherUrl138('2026-02-30',city,asOf)!==null||diaryWeatherUrl138(day,'precise address',asOf)!==null||
 diaryWeatherFrom138({...raw,daily:{...raw.daily,time:[asOf]}},day,city,'recent-model')!==null||diaryWeatherFrom138({...raw,daily:{...raw.daily,weather_code:[null]}},day,city,'recent-model')!==null)throw Error('invalid weather');
 const primary={...freshProfile(),profile:'primary',diary138:{[day]:{day,text:'오늘 재미있게 놀았어요.',city,weather:w.kind,weatherData:w.data,shared:false}}},secondary={...freshProfile(),profile:'secondary'};
 const family={format:'kids-learning-family',version:2,profiles:{primary,secondary},auxiliary:[[draftStorageKey('primary','diary138:'+day),JSON.stringify({'diary-text':'임시 일기'})]]};
 if(!validFamily(family)||!validDiary138(primary.diary138))throw Error('valid diary');
 const parts=partitionFamily(family),joined=joinSegmented(parts,'2026-12-29T00:00:00Z');
 if(JSON.stringify(partitionFamily(joined))!==JSON.stringify(parts)||joined.profiles.secondary.diary138!==undefined||Object.keys(primary.records).length||primary.stars!==0)throw Error('roundtrip/profile');
 let rejected=0;for(const bad of [{...primary.diary138[day],day:asOf},{...primary.diary138[day],text:'a'.repeat(501)},{...primary.diary138[day],city:'bad'},{...primary.diary138[day],weatherData:{...w.data,day:asOf}}])if(!validDiary138({[day]:bad}))rejected++;
 return {valid:true,roundtrip:true,otherProfileUntouched:true,rejected,archive:diaryWeatherUrl138('2026-12-20',city,asOf).source};
})()`);
assert.equal(r.rejected,4);assert.equal(r.roundtrip,true);console.log('DIARY138_MODEL',JSON.stringify(r));
})().catch(e=>{console.error(e);process.exitCode=1});
