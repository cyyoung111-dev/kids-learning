const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const files=['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'];
function load(root){const disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});vm.runInContext(files.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n'),ctx);return ctx}
const ctx=load(__dirname);
const raw=vm.runInContext(`(()=>{
 const d='2026-12-27',q={englishSkill:'듣기 이해',audio:'book',q:'듣고 뜻을 골라요',answer:'책',opts:['책','물'],ex:'book은 책',unit:'english-words'};
 current={...q};const modes=[englishListeningAttempt(current,'영어')];current.listeningMode='listening';modes.push(englishListeningAttempt(current,'영어'));current.listeningMode='text';modes.push(englishListeningAttempt(current,'영어'));
 if(modes[0].listeningRequested94!==false||modes[1].listeningRequested94!==true||modes[2].englishMode!=='text')throw Error('mode classification');
 const p=freshProfile();modes.forEach(x=>recordAttempt(p,{day:d,assigned:d,subject:'영어',unit:'english-words',mode:'daily',ok:true,...x}));p.diagnostic=scoreDiagnostic(2,Array(22).fill(true),d,4);p.diagnostic.listeningSubstitute={total:1,correct:1,skipped:0};p.diagnostic.listeningUnverified94={total:1,correct:1,skipped:0};
 if(!validProfile(p,'primary')||diagnosticLevel82(p.diagnostic,'영어')!==1)throw Error('new record');
 const invalid={...p.diagnostic,listeningUnverified94:{total:2,correct:2,skipped:0}};if(validDiagnostic(invalid))throw Error('overlap allowed');
 const html=englishListeningReport78(p,d,d);for(const label of ['듣기 문항 (글 대체 미사용) · 1/1','음성 재생 미확인 · 1/1','글로 보기 대체 · 1/1'])if(!html.includes(label))throw Error(label);
 if(adaptiveEligible82(q,{first:true,firstEnglishMode:'listening',firstListeningRequested94:false},'영어')||!adaptiveEligible82(q,{first:true,firstEnglishMode:'listening',firstListeningRequested94:true},'영어'))throw Error('adaptive');
 return JSON.stringify(p)
})()`,ctx);
if(process.argv[2]){const old=load(path.resolve(process.argv[2]));assert(vm.runInContext('validProfile('+raw+',"primary")',old),'v93 must accept new optional evidence fields without data loss')}
console.log('v94 evidence model: playback requested/unchecked/text 1 each, overcount rejected, promotion blocked; '+(process.argv[2]?'v93 profile validation passed':'legacy test run in CI'));
