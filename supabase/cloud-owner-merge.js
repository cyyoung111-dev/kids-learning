// Merge whole profiles, never infer independent fields within the same child.
function cloudSegmentOwner(key){
 if(typeof key!=='string')throw Error('invalid segment key');
 let m=/^(primary|secondary)\/(?:meta|day\/\d{4}-\d{2}-\d{2}|history\/(?:0|[1-9]\d*))$/.exec(key);
 if(m)return m[1];m=/^aux\/learning-(?:draft|practice)-v1:(primary|secondary):.+$/.exec(key);
 if(m)return m[1];throw Error('unknown segment owner')
}
function cloudOwnerMergePlan(baseline,local,remote){
 const map=(v)=>{if(!Array.isArray(v)||new Set(v.map(e=>e?.key)).size!==v.length)throw Error('invalid manifest');const x={primary:[],secondary:[]};for(const e of v)x[cloudSegmentOwner(e.key)].push(e);for(const a of Object.values(x))a.sort((e,f)=>e.key<f.key?-1:e.key>f.key?1:0);return x};
 const b=map(baseline),l=map(local),r=map(remote),eq=(a,b)=>a.length===b.length&&a.every((e,i)=>e.key===b[i].key&&e.sha===b[i].sha),picked={},conflicts=[];
 for(const owner of ['primary','secondary']){
  if(eq(l[owner],r[owner]))picked[owner]='local';
  else if(eq(l[owner],b[owner]))picked[owner]='remote';
  else if(eq(r[owner],b[owner]))picked[owner]='local';
  else conflicts.push(owner)
 }
 return conflicts.length?{status:'conflict',conflicts}:{status:'merge',picked}
}
function cloudMergeWholeFamilies(local,remote,picked){
 if(!validFamily(local)||!validFamily(remote)||!['local','remote'].includes(picked?.primary)||!['local','remote'].includes(picked?.secondary))throw Error('invalid family merge');
 const use=id=>picked[id]==='local'?local:remote,profiles={},auxiliary=[];
 for(const id of ['primary','secondary']){const source=use(id);profiles[id]=source.profiles[id];for(const pair of source.auxiliary||[])if(cloudSegmentOwner('aux/'+pair[0])===id)auxiliary.push(pair)}
 auxiliary.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 const x={format:'kids-learning-family',version:2,profiles,auxiliary};if(!validFamily(x))throw Error('invalid merged result');return x
}
if(typeof module!=='undefined'&&module.exports)module.exports={cloudOwnerMergePlan,cloudSegmentOwner};
