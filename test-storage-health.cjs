const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const disk=new Map(),nodes={};let loseTarget=false;
const ls={get length(){return disk.size},key:i=>[...disk.keys()][i]??null,getItem:k=>disk.get(k)??null,setItem:(k,v)=>{if(loseTarget&&k==='learning-v1-secondary'&&String(v).includes('"stars":999')){loseTarget=false;return}disk.set(k,String(v))},removeItem:k=>disk.delete(k)};
const ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:ls,location:{protocol:'file:'},navigator:{},alert(){},console});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const run=s=>vm.runInContext(s,ctx);
run("localStorage.setItem(profileKey('primary'),JSON.stringify({...freshProfile(),stars:8}));localStorage.setItem(profileKey('secondary'),JSON.stringify({...freshProfile(),stars:2}));writeDraft('secondary','market',{change:'둘째 임시'});");
disk.set('learning-parent-lock-v1','PIN SECRET');disk.set('unrelated-site-key','not part of app');
assert.equal(run('familyBackupLatest().profiles.primary.stars'),8);assert.equal(run('familyBackupLatest().profiles.secondary.stars'),2);
const initial=run('storageFootprint()'),records=run("emergencyBackup('primary',state).records");
assert.equal(initial.total,records.reduce((n,[k,raw])=>n+2*(k.length+raw.length),0));
assert(initial.aux>0&&initial.restoreCopy>initial.primary+initial.secondary+initial.aux);
assert(!JSON.stringify(records).includes('PIN SECRET'));assert(!JSON.stringify(records).includes('unrelated-site-key'));
const oldRaw=disk.get('learning-v1');disk.set('learning-v1','{broken');
assert.throws(()=>run('familyBackupLatest()'),/JSON|Unexpected/);
assert.equal(run("emergencyBackup('primary',state).records.find(([k])=>k===profileKey('primary'))[1]"),'{broken');
assert.equal(run("emergencyBackup('primary',{...freshProfile(),stars:11},true).unsaved.data.stars"),11);
disk.set('learning-v1',oldRaw);
const before=JSON.stringify([...disk.entries()].filter(([k])=>run('journalKey('+JSON.stringify(k)+')')).sort());
loseTarget=true;
assert.throws(()=>run("(()=>{const x=familyBackupLatest();x.profiles.primary.stars=100;x.profiles.secondary.stars=999;replaceFamily(x)})()"),/readback mismatch/);
assert.equal(JSON.stringify([...disk.entries()].filter(([k])=>run('journalKey('+JSON.stringify(k)+')')).sort()),before);
assert(!disk.has('learning-family-pending'));assert.equal(disk.get('learning-parent-lock-v1'),'PIN SECRET');
assert.match(run('familyRestoreSummary(familyBackupLatest())'),/첫째[\s\S]*현재:[\s\S]*복원:[\s\S]*둘째[\s\S]*임시 입력/);
// Representative measured growth for v20, one primary school profile.
// Synthetic complete days with standard 25 question target, 30 consecutive
// days, all first answers recorded. Not a forecast of a real device's quota.
const growth=run(`(()=>{const old=state;try{state=freshProfile();state.config={weekday:25,weekend:25,entryYear:2025,days:Array(7).fill(25)};for(let d=1;d<=30;d++){const day='2027-03-'+String(d).padStart(2,'0'),p=buildLearningPlan(day);state.records[day]=p;for(const [k,q] of Object.entries(p.questions)){p.answers[k]={first:true,last:true,attempts:1,actual:day,stage:5,due:null,reviewed:day,needsReview:false,ever:true};recordAttempt(state,{day,assigned:day,subject:k.split(':')[0],unit:q.unit,mode:'daily',ok:true})}}return {days:30,questions:Object.values(state.records).reduce((n,r)=>n+Object.keys(r.answers).length,0),bytes:JSON.stringify(state).length*2,valid:validProfile(state,'primary')}}finally{state=old}})()`);
assert(growth.valid&&growth.questions===750);console.log('Measured synthetic 30-day v20 profile:',JSON.stringify(growth));
console.log('Storage health: committed latest, raw emergency exact, PIN excluded, restore preview and silent write mismatch rollback passed.');
