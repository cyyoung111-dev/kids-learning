const assert=require('node:assert/strict'),{autoSyncDecision}=require('./auto-policy.js');
const baseline={enabled:true,verifiedPair:true,online:true,visible:true,authenticated:true,busy:false,storageValid:true,localChanged:false,remoteChanged:false,conflict:false,atSafeHome:true,otherTab:false,readbackValid:true};
const cases=[
 [{enabled:false},'manual'],[{verifiedPair:false,localChanged:true},'manual'],
 [{online:false,localChanged:true},'defer'],[{visible:false},'defer'],[{busy:true},'defer'],
 [{authenticated:false},'reauth'],[{storageValid:false,localChanged:true},'pause'],
 [{readbackValid:false,localChanged:true},'pause'],[{otherTab:true},'pause'],
 [{localChanged:true,remoteChanged:true},'conflict'],[{conflict:true},'conflict'],
 [{localChanged:true},'upload'],[{remoteChanged:true},'restore-with-journal'],
 [{remoteChanged:true,atSafeHome:false},'defer-restore'],[{},'no-change']
];
for(const [x,y] of cases)assert.equal(autoSyncDecision({...baseline,...x}),y);
console.log('15 auto-sync policy scenarios passed; no sync without verified pairing and consent.');
