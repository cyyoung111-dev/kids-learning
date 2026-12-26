// Run --write only after changing assets and bumping the HTML and SW release.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=__dirname,worker=path.join(root,'sw.js'),body=fs.readFileSync(worker,'utf8');
const assets=vm.runInNewContext(body.match(/^const ASSETS=(\[[^\n]+\]);$/m)[1]);
const meta=fs.readFileSync(path.join(root,'index.html'),'utf8').match(/name="learning-build" content="v0\.(\d+)"/);
assert(meta&&body.includes("+'v"+meta[1]+"'"),'HTML and SW version mismatch');
assert.equal(new Set(assets).size,assets.length);
const hashes=Object.fromEntries(assets.map(u=>[u,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,u==='./'?'index.html':u))).digest('hex')]));
const match=/^const RELEASE_HASHES=\{[^\n]*\};$/m;
assert(match.test(body),'missing release hash declaration');
const expected=body.replace(match,'const RELEASE_HASHES='+JSON.stringify(hashes)+';');
if(process.argv.includes('--write'))fs.writeFileSync(worker,expected);
else assert.equal(body,expected,'Cached files changed; update release version/hash manifest');
console.log('Release v0.'+meta[1]+': '+assets.length+' precached asset hashes verified.');
