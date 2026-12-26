const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const app=fs.readFileSync(__dirname+'/app.js','utf8'),source=app.slice(app.indexOf('async function setupAppUpdates()'),app.indexOf('function unitOverview()'));
function emitter(){const listeners={};return {addEventListener(k,fn){(listeners[k]??=[]).push(fn)},emit(k){for(const fn of listeners[k]||[])fn()}}}
async function fixture(initial){
 const els=Object.fromEntries(['update-notice','apply-update','check-update','update-detail'].map(k=>[k,{hidden:true,disabled:false,textContent:''}]));
 const reg={...emitter(),installing:initial,waiting:null,update:async()=>{}};const nav={serviceWorker:{...emitter(),controller:{},register:async()=>reg}};
 const doc={...emitter(),hidden:false,querySelector:()=>({inert:false})};
 const ctx={document:doc,navigator:nav,$:k=>els[k],location:{reload(){}},setTimeout,clearTimeout};vm.createContext(ctx);vm.runInContext(source,ctx);await vm.runInContext('setupAppUpdates()',ctx);
 return {els,reg,nav,doc};
}
(async()=>{
 const w={...emitter(),state:'installing'},a=await fixture(w);
 assert.match(a.els['update-notice'].textContent,/준비하고/);
 a.reg.waiting=w;a.reg.installing=null;w.state='installed';w.emit('statechange');
 assert.equal(a.els['apply-update'].hidden,false);assert.match(a.els['update-notice'].textContent,/준비됐어요/);
 const b=await fixture(null),w2={...emitter(),state:'installing'};
 b.reg.installing=w2;b.reg.emit('updatefound');assert.match(b.els['update-notice'].textContent,/준비하고/);
 b.reg.installing=null;w2.state='redundant';w2.emit('statechange');assert.match(b.els['update-notice'].textContent,/준비에 실패/);assert.equal(b.els['apply-update'].hidden,true);
 await b.els['check-update'].onclick();assert.equal(b.els['update-notice'].hidden,true);assert.equal(b.els['update-detail'].hidden,false);assert.match(b.els['update-detail'].textContent,/최신 버전/);
 const w3={...emitter(),state:'installing'};b.reg.installing=w3;b.reg.emit('updatefound');b.reg.waiting=w3;b.reg.installing=null;b.doc.emit('visibilitychange');assert.equal(b.els['apply-update'].hidden,false);
 const first={...emitter(),state:'installing'},c=await fixture(first);c.nav.serviceWorker.controller=null;c.reg.installing=null;first.state='activated';first.emit('statechange');assert.equal(c.els['update-notice'].hidden,true);assert.match(c.els['update-detail'].textContent,/최신 버전/);
 console.log('Update-state regression: pre-existing installer, later updatefound, installed/failed/retry, visibility recovery passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
