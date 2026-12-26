const assert=require('node:assert/strict');
const {cloudReconcile,cloudSameManifest}=require('./cloud-reconcile.js');
const m=(x,y='b')=>[{key:'primary/meta',sha:x.repeat(64)},{key:'secondary/meta',sha:y.repeat(64)}];
const head=(revision,manifest)=>({revision,manifest});
const old=m('a'),local=m('c'),remote=m('a','d'),base=head(1,old);
const cases=[
 [old,null,null,'initial_upload'],[old,null,base,'remote_missing'],
 [old,head(1,[...old].reverse()),null,'identical'],
 [local,head(1,old),null,'initial_conflict'],
 [local,head(1,old),base,'upload'],[old,head(2,remote),base,'download'],
 [local,head(2,remote),base,'conflict'],[local,head(2,local),base,'identical'],
 [old,head(1,remote),base,'remote_inconsistent'],
 [old,head(1,remote),head(2,old),'remote_inconsistent'],
 [local,head(2,old),base,'upload']
];
for(const [l,r,b,want] of cases)assert.equal(cloudReconcile(l,r,b),want);
assert.equal(cloudSameManifest([old[0],old[0]],old),false);
assert.throws(()=>cloudReconcile(old,head(0,old),base));
console.log('Cloud reconciliation model:',cases.length+2,'checks passed. Both changed: conflict, never overwrite.');
