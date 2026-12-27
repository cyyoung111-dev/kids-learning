// Unconfigured until the new, separate kids Supabase project is verified.
// No service-role key, no real child data, no auto upload at this stage.
function isKidsPublicKey(key){if(typeof key!=='string')return false;if(/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))return true;try{const payload=key.split('.')[1];return JSON.parse(atob(payload.replace(/-/g,'+').replace(/_/g,'/'))).role==='anon'}catch{return false}}
function createKidsCloudTransport(project,publicKey,token,fetcher=fetch){
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(project)||!isKidsPublicKey(publicKey)||typeof token!=='string'||!token)throw Error('invalid cloud configuration');
 if(project==='https://utpapfpeyyjfdfzgigej.supabase.co')throw Error('game project prohibited');
 const request=async(path,method='GET',body)=>{
  const headers={apikey:publicKey,Authorization:'Bearer '+token,'Content-Type':'application/json'};
  const r=await fetcher(project+path,{method,headers,...(body===undefined?{}:{body:JSON.stringify(body)}),cache:'no-store'});
  if(!r.ok){const e=Error('cloud request failed');e.status=r.status;throw e}return r.json()
 };
 return {
  async head(){const rows=await request('/rest/v1/kids_family_heads?select=revision,manifest,previous_manifest,updated_at');if(!Array.isArray(rows)||rows.length>1)throw Error('invalid cloud head');return rows[0]||null},
  async block(key,sha){const q=new URLSearchParams({segment_key:'eq.'+key,sha:'eq.'+sha,select:'raw'});const rows=await request('/rest/v1/kids_family_blocks?'+q.toString());if(!Array.isArray(rows)||rows.length!==1||typeof rows[0].raw!=='string')throw Error('missing cloud block');return rows[0].raw},
  async stage(parts){return request('/rest/v1/rpc/kids_stage_blocks','POST',{p_blocks:parts})},
  async commit(revision,manifest){return request('/rest/v1/rpc/kids_commit_family','POST',{p_expected_revision:revision,p_manifest:manifest})}
 }
}
function cloudManifest(entries){if(!Array.isArray(entries)||entries.length<2||entries.length>20000||new Set(entries.map(e=>e?.key)).size!==entries.length||!entries.every(e=>typeof e.key==='string'&&e.key.length<=400&&/^[a-f0-9]{64}$/.test(e.sha)))throw Error('invalid manifest');return entries.map(e=>({key:e.key,sha:e.sha}))}
async function cloudDownload(transport,which='latest'){
 if(!['latest','previous'].includes(which))throw Error('invalid copy');
 const head=await transport.head();if(!head)return null;
 if(!Number.isSafeInteger(head.revision)||head.revision<1||!Number.isFinite(Date.parse(head.updated_at)))throw Error('invalid cloud head');
 const source=which==='previous'?head.previous_manifest:head.manifest;if(source==null)return null;
 const manifest=cloudManifest(source),parts=[];
 // Small concurrency to avoid flooding the free project.
 for(let i=0;i<manifest.length;i+=6){const chunk=await Promise.all(manifest.slice(i,i+6).map(async e=>{const raw=await transport.block(e.key,e.sha);if(await longtermDigest(raw)!==e.sha)throw Error('cloud block integrity');return {key:e.key,raw}}));parts.push(...chunk)}
 const data=joinSegmented(parts,head.updated_at);return {revision:which==='previous'?head.revision-1:head.revision,headRevision:head.revision,data,manifest}
}
async function cloudUpload(transport,data,expectedRevision,assertCurrent=()=>{}){
 if(!Number.isSafeInteger(expectedRevision)||expectedRevision<0)throw Error('invalid revision');
 const prior=await transport.head();if((prior?.revision??0)!==expectedRevision)throw Error('cloud revision conflict');
 const prepared=await prepareSegmented(data),manifest=cloudManifest(prepared.entries);
 const existing=new Set([...(prior?.manifest||[]),...(prior?.previous_manifest||[])].map(e=>segmentBlockKey(e.key,e.sha)));
 const missing=prepared.parts.filter(p=>!existing.has(segmentBlockKey(p.key,p.sha))).map(({key,raw,sha})=>({key,raw,sha}));
 // Keep individual upload requests bounded and only publish a head after all stages.
 const enc=new TextEncoder();let batch=[],size=2;
 const flush=async()=>{if(!batch.length)return;assertCurrent();if(await transport.stage(batch)!==batch.length)throw Error('stage unverified');batch=[];size=2};
 for(const p of missing){const n=enc.encode(JSON.stringify(p)).length+1;if(n>1500000)throw Error('segment too large');if(batch.length===32||size+n>1500000)await flush();batch.push(p);size+=n}
 await flush();assertCurrent();
 const revision=await transport.commit(expectedRevision,manifest);if(!Number.isSafeInteger(revision)||![expectedRevision,expectedRevision+1].includes(revision))throw Error('invalid cloud revision');
 const reread=await cloudDownload(transport);if(!reread||reread.revision!==revision||JSON.stringify(reread.manifest)!==JSON.stringify(manifest)||JSON.stringify(partitionFamily(reread.data))!==JSON.stringify(partitionFamily(data)))throw Error('cloud commit unverified');
 return {revision,changed:missing.length,reused:prepared.parts.length-missing.length}
}

// Parent report-only projection: authenticated GETs, no stage/commit/restore,
// no auxiliary draft downloads. The cache lives only in the current report.
async function cloudReadParentReport(transport,prior=null){
 const head=await transport.head();if(!head)return null;
 if(!Number.isSafeInteger(head.revision)||head.revision<1||!Number.isFinite(Date.parse(head.updated_at)))throw Error('invalid report head');
 const manifest=cloudManifest(head.manifest),signature=JSON.stringify(manifest);
 if(prior?.revision===head.revision&&prior.signature===signature&&prior.updatedAt===head.updated_at)return {...prior,downloaded:0,reused:prior.blocks.size};
 const profileManifest=manifest.filter(e=>!e.key.startsWith('aux/')),blocks=new Map(),parts=[];let downloaded=0,reused=0;
 if(!profileManifest.every(e=>/^(primary|secondary)\/(meta|day\/\d{4}-\d{2}-\d{2}|history\/(0|[1-9]\d*))$/.test(e.key)))throw Error('invalid report segment');
 for(let i=0;i<profileManifest.length;i+=6){
  const chunk=await Promise.all(profileManifest.slice(i,i+6).map(async e=>{
   const key=segmentBlockKey(e.key,e.sha);let raw=prior?.blocks?.get(key);
   if(typeof raw==='string'){reused++}else{raw=await transport.block(e.key,e.sha);downloaded++}
   if(typeof raw!=='string'||await longtermDigest(raw)!==e.sha)throw Error('report block integrity');
   blocks.set(key,raw);return {key:e.key,raw}
  }));parts.push(...chunk)
 }
 const result=joinSegmented(parts,head.updated_at);
 const latest=await transport.head();
 if(!latest||latest.revision!==head.revision||latest.updated_at!==head.updated_at||JSON.stringify(cloudManifest(latest.manifest))!==signature)throw Error('report revision changed');
 // Report objects cannot be passed to family restoration (no family envelope).
 return {revision:head.revision,updatedAt:head.updated_at,signature,profiles:result.profiles,blocks,downloaded,reused}
}
