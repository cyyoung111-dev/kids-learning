const fs=require('fs'),vm=require('vm'),ctx=vm.createContext({console,localStorage:{getItem(){return null}},document:{getElementById(){return {}}},location:{protocol:'file:'},navigator:{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
console.log('MATH_FORMS124',JSON.stringify(vm.runInContext(`(()=>{
const checks=[];let rawCount=0,legacyCount=0,newCount=0;
for(const g of [4,5,6]){
 const found={};for(const term of [1,2])for(const unit of math21Units(g,term,2)){const f=found[unit]??={forms:new Set(),var:0,invalid:0};for(let i=0;i<48;i++){const day='2026-12-'+String(1+i%27).padStart(2,'0'),p={grade:2,levels:{수학:2}},spec={unit,grade:g,term,slot:0,level:2,index:i,variant124:true};
 const q=mathProbeQuestion120(p,day,spec),old=mathProbeQuestion120(p,day,{...spec,variant124:undefined}),raw=generateMath24({date:day,subject:'수학',plan:{...p,grade:g,levels:{수학:2},mathFocus:null},skillTerm120:term},i,unit);
 if(!validQuestion(q)||q.unit!==unit||old.q!==raw.q||old.answer!==raw.answer||!validQuestion(old))throw Error('invalid '+g+' '+unit);legacyCount++;
 const name=mathProbeForm120(q);f.forms.add(name);if(q.mathProbeForm124){f.var++;newCount++;if(!q.ex||q.ex.length<18)throw Error('thin explanation');if(!matchesQuestion(q.answer,q)||matchesQuestion('틀렸어요',q))throw Error('grading '+q.q);if(q.opts&&(!q.opts.includes(q.answer)||q.opts.length!==4||new Set(q.opts).size!==4))throw Error('options '+q.q);if(!mathPrinciples[mathPrincipleKey(q)])throw Error('principle '+q.q)}else rawCount++;
 }}checks.push({g,units:Object.entries(found).map(([unit,f])=>({unit,forms:f.forms.size,alternative:f.var}))});
}
const g4=checks[0].units.filter(u=>mathSkillUnits120.has(u.unit));if(g4.some(u=>u.forms<2))throw Error('single-form supported grade4 '+JSON.stringify(g4));
return {legacyCount,newCount,rawCount,checks};
})()`,ctx)));
