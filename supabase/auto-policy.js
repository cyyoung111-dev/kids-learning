// Automatic sync must be explicitly enabled on an already-paired device.
// The controller is independent of browser/UI so failure scenarios are reproducible.
function autoSyncDecision({enabled,verifiedPair,online,visible,authenticated,busy,storageValid,localChanged,remoteChanged,conflict,atSafeHome,otherTab,readbackValid}){
 if(!enabled||!verifiedPair)return 'manual';
 if(!online||!visible||busy)return 'defer';
 if(!authenticated)return 'reauth';
 if(!storageValid||otherTab||!readbackValid)return 'pause';
 if(conflict||localChanged&&remoteChanged)return 'conflict';
 if(localChanged)return 'upload';
 if(remoteChanged)return atSafeHome?'restore-with-journal':'defer-restore';
 return 'no-change'
}
if(typeof module!=='undefined'&&module.exports)module.exports={autoSyncDecision};
