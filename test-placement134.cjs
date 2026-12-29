const fs=require('fs'),vm=require('vm'),ctx=vm.createContext({document:{getElementById:()=>({})},localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
console.log(vm.runInContext(`(()=>{
 const ck=(b,m)=>{if(!b)throw Error(m)},bank=placementBank93(5),old=placementBank93(4);
 ck(bank.length===45&&old.length===45&&placementBank93(1).length===18&&placementBank93(2).length===27&&placementBank93(3).length===45,'legacy and new counts');
 ck(JSON.stringify(bank.filter(q=>q.skill!=='english'))===JSON.stringify(old.filter(q=>q.skill!=='english')),'math and Korean assessment exact');
 const e=bank.filter(q=>q.skill==='english');ck(e.length===15&&new Set(e.map(q=>q.id)).size===15,'forms');
 for(let i=0;i<5;i++)for(const form of englishForms134){const q=e.find(q=>q.tier===i&&q.placementForm134===form);ck(q&&q.opts.length===4&&new Set(q.opts).size===4&&q.answer>=0&&q.answer<4,'placement options');ck(!!q.audio===(form!=='reading'),'audio distinction');const pool=ladderGroups120('english',i).slice(3).filter(q=>englishForm134(q)===form);ck(pool.length>=4,'enough independent daily probes '+form+i);ck(pool.every(item=>!e.some(a=>a.id===item.id)),'assessment not daily')}
 ck(preschoolLanguage134.length===20&&new Set(preschoolAll84.map(q=>q.id)).size===preschoolAll84.length,'append only practice');
 const make=()=>{const p=freshProfile();p.preschoolPlacement85={version:5,day:'2026-12-20',answers:bank.map(q=>q.skill!=='english'?null:q.placementForm134==='reading'?q.tier<=3:q.placementForm134==='reply'?q.tier<=1:q.tier===0)};return p}
 const p=make(),f=placementScore85(p.preschoolPlacement85).english.forms;ck(f.listening.level===0&&f.reading.level===3&&f.reply.level===1,'independent measured level');ck(validProfile(p,'secondary'),'v5 profile');
 let seen=new Set();for(let d=21;d<=30;d++){const day='2026-12-'+d,z=ladderPick120(p,'english',0,day),q=preschoolLookup89(z.id),form=englishForm134(q);ck(q.tier===f[form].level,'form-based pick '+form);seen.add(form);p.preschoolVariantExposure89={...p.preschoolVariantExposure89,[z.id]:day}}ck(seen.size===3,'all forms sampled');
 const p2=make(),success=ladderGroups120('english',3).slice(3).filter(q=>englishForm134(q)==='reading').slice(0,4);
 for(let i=0;i<4;i++){let q=success[i],day='2026-12-'+(21+i);p2.preschoolAdaptive86=preEvidence86(p2,{mode:'matched-daily',day,ids:[q.id],reviewIds:[],first86:{[q.id]:true}})}
 ck(preEnglishFormLevel134(p2,'reading','2026-12-24')===3&&preEnglishFormLevel134(p2,'reading','2026-12-25')===4,'promotion next day only');ck(preEnglishFormLevel134(p2,'reply','2026-12-25')===1&&preEnglishFormLevel134(p2,'listening','2026-12-25')===0,'other forms stable');ck(validPreAdaptive86(p2.preschoolAdaptive86)&&validProfile(p2,'secondary'),'form state validation');
 const p3=make(),failure=ladderGroups120('english',1).slice(3).filter(q=>englishForm134(q)==='reply').slice(0,4);
 for(let i=0;i<4;i++){let q=failure[i];p3.preschoolAdaptive86=preEvidence86(p3,{mode:'matched-daily',day:'2026-12-'+(21+i),ids:[q.id],reviewIds:[],first86:{[q.id]:false}})}
 ck(preEnglishFormLevel134(p3,'reply','2026-12-25')===0&&preEnglishFormLevel134(p3,'reading','2026-12-25')===3,'targeted recovery');
 const q=success[0];ck(preFirst86({first86:{},cue86:[q.id]},q,true)[q.id]===null,'read-aloud excluded');ck(preFirst86({first86:{}},q,true)[q.id]===true,'independent reading included');
 const sub=make(),subIndex=bank.findIndex(q=>q.placementForm134==='listening'&&q.tier===0);
 sub.preschoolPlacement85.substitutes138=[subIndex];const subScore=placementScore85(sub.preschoolPlacement85);
 ck(validProfile(sub,'secondary')&&subScore.substitutes138.total===1&&subScore.substitutes138.correct===1,'substitute retained');
 ck(subScore.english.forms.listening.level===null&&subScore.english.forms.listening.attempted===4,'substitute not independent listening evidence');
 const han=preHangul93.filter(q=>q.tier===1),h=han[0];ck(han.every(q=>ladderGroups120('korean',1).slice(3).includes(q)),'Hangul daily bank missing');
 ck(preFirst86({first86:{},cue86:[h.id]},h,true)[h.id]===null,'Hangul read-aloud not independent');
 ck(preFirst86({first86:{}},h,true)[h.id]===true,'Hangul unassisted included');
 const gap=make();gap.preschoolPlacement85.answers[bank.findIndex(q=>q.placementForm134==='reply'&&q.tier===0)]=null;let g=placementScore85(gap.preschoolPlacement85).english.forms.reply;ck(g.level===null&&g.skipped===1&&g.attempted===4,'skip not error or verified');
 return JSON.stringify({diagnostic:45,englishAssessment:15,newAssessment:10,newPractice:20,forms:[f.listening.level,f.reading.level,f.reply.level],nextDayPromotion:4,targetedRecovery:0,legacy:true});
})()`,ctx));
