// Vendor-independent file: original family format remains readable by older
// apps, with optional integrity proof for new readers. No auth/PIN keys, cloud
// credentials or localStorage enumeration outside the existing family export.
function portableFamilyPayload148(x){
 if(!validFamily(x)||x.version!==2)throw Error('family backup invalid');
 const out={format:'kids-learning-family',version:2,profiles:x.profiles,auxiliary:x.auxiliary};
 return JSON.parse(JSON.stringify(out))
}
async function makePortableFamily148(x){
 // Keep the export timestamp for existing backup consumers, but hash only
 // the stable family content so exports at different times still compare equal.
 const out=portableFamilyPayload148(x),raw=JSON.stringify(out);
 return {...out,createdAt:Number.isFinite(Date.parse(x.createdAt))?x.createdAt:new Date().toISOString(),integrity148:{algorithm:'SHA-256',sha256:await longtermDigest(raw),bytes:new TextEncoder().encode(raw).length}}
}
async function verifyPortableFamily148(x){
 const out=portableFamilyPayload148(x),data=Number.isFinite(Date.parse(x.createdAt))?{...out,createdAt:x.createdAt}:out;if(!x.integrity148)return {data,verified:false,legacy:true};
 const raw=JSON.stringify(out),proof=x.integrity148;
 if(proof.algorithm!=='SHA-256'||proof.bytes!==new TextEncoder().encode(raw).length||proof.sha256!==await longtermDigest(raw))throw Error('portable backup integrity mismatch');
 return {data,verified:true,legacy:false}
}
// Undefined means no evidence / unreachable, null means verified empty.
// This is a pure plan, never calls a transport or changes real family state.
async function planFamilyMigration148({local,legacy,target}){
 const a=await makePortableFamily148(local),out={status:'HOLD_UNKNOWN_SOURCE',activationAuthorized:false,readOnly:true,backups:{local:a}};
 if(legacy===undefined||target===undefined)return out;
 const l=legacy===null?null:await makePortableFamily148(legacy),t=target===null?null:await makePortableFamily148(target);
 if(l)out.backups.legacy=l;if(t)out.backups.target=t;
 const same=(x,y)=>x.integrity148.sha256===y.integrity148.sha256;
 if(l&&!same(a,l)){out.status='HOLD_SOURCE_CONFLICT';return out}
 if(t&&!same(a,t)){out.status='HOLD_TARGET_CONFLICT';return out}
 out.status=t?'ALREADY_MATCHED':'READY_FOR_EXPLICIT_TRANSFER';
 return out
}

// Disaster recovery remains possible even if the old service no longer exists.
// An intact backup can be proposed as source; the owner must explicitly
// choose it and a freshly verified empty destination before copying.
async function planBackupRecovery148({backup,target}){
 const v=await verifyPortableFamily148(backup);
 if(!v.verified)return {status:'HOLD_UNVERIFIED_BACKUP',readOnly:true,activationAuthorized:false};
 if(target===undefined)return {status:'HOLD_UNKNOWN_TARGET',readOnly:true,activationAuthorized:false};
 if(target!==null)return {status:'HOLD_NONEMPTY_TARGET',readOnly:true,activationAuthorized:false};
 return {status:'READY_FOR_EXPLICIT_RECOVERY',readOnly:true,activationAuthorized:false,backup:await makePortableFamily148(v.data)}
}
