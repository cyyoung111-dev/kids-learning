// Conservative per-device reconciliation. No automatic overwrite or merge.
// baseline is the last verified identical local/server manifest for this account.
function cloudSameManifest(a,b){
 if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length)return false;
 const map=new Map(a.map(e=>[e.key,e.sha]));
 return map.size===a.length&&new Set(b.map(e=>e.key)).size===b.length&&b.every(e=>map.get(e.key)===e.sha);
}
function cloudReconcile(local,remote,baseline){
 if(!Array.isArray(local))throw Error('invalid local manifest');
 if(remote==null)return baseline?'remote_missing':'initial_upload';
 if(!Array.isArray(remote.manifest)||!Number.isSafeInteger(remote.revision)||remote.revision<1)throw Error('invalid cloud head');
 if(cloudSameManifest(local,remote.manifest))return 'identical';
 if(!baseline)return 'initial_conflict';
 if(!Number.isSafeInteger(baseline.revision)||baseline.revision<1||!Array.isArray(baseline.manifest))throw Error('invalid baseline');
 if(remote.revision<baseline.revision||remote.revision===baseline.revision&&!cloudSameManifest(remote.manifest,baseline.manifest))return 'remote_inconsistent';
 const localUnchanged=cloudSameManifest(local,baseline.manifest),remoteUnchanged=cloudSameManifest(remote.manifest,baseline.manifest);
 if(localUnchanged&&!remoteUnchanged)return 'download';
 if(!localUnchanged&&remoteUnchanged)return 'upload';
 return 'conflict';
}
if(typeof module!=='undefined'&&module.exports)module.exports={cloudSameManifest,cloudReconcile};
