// Read-only public deployment proof. Does not open app or create a learner record.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||__dirname),origin='https://cyyoung111-dev.github.io/kids-learning/',worker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const hashes=vm.runInNewContext('('+worker.match(/^const RELEASE_HASHES=(\{[^\n]+\});$/m)[1]+')');
hashes['sw.js']=crypto.createHash('sha256').update(worker).digest('hex');
const version=worker.match(/\+'v(\d+)'/)[1],sha=b=>crypto.createHash('sha256').update(b).digest('hex');
(async()=>{let verified=false;for(let i=0;i<10;i++){try{const r=await fetch(origin+'index.html?releaseproof='+version+'-'+Date.now(),{signal:AbortSignal.timeout(10000)});if(r.ok&&sha(Buffer.from(await r.arrayBuffer()))===hashes['./']){verified=true;break}}catch{}await new Promise(r=>setTimeout(r,6000))}assert(verified,'Public index is not expected v0.'+version);
const entries=Object.entries(hashes),bad=[];for(let i=0;i<entries.length;i+=8)await Promise.all(entries.slice(i,i+8).map(async([name,want])=>{try{const r=await fetch(origin+(name==='./'?'index.html':name)+'?releaseproof='+version,{signal:AbortSignal.timeout(15000)});if(!r.ok||sha(Buffer.from(await r.arrayBuffer()))!==want)bad.push(name)}catch{bad.push(name)}}));assert.deepEqual(bad,[]);console.log('PUBLIC v0.'+version+' '+entries.length+'/'+entries.length+' SHA256 match')})().catch(e=>{console.error(e);process.exitCode=1});
