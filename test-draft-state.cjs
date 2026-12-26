const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/drafts.js','utf8'),shared=new Map();
function tab(id='primary'){
 const nodes={answer:{tagName:'INPUT',type:'text',maxLength:-1,value:''},'draft-warning':{hidden:true}};
 const c=vm.createContext({activeProfile:id,document:{getElementById:k=>nodes[k]},localStorage:{getItem:k=>shared.get(k)??null,setItem:(k,v)=>shared.set(k,v),removeItem:k=>shared.delete(k)}});
 vm.runInContext(src,c);const run=s=>vm.runInContext(s,c);return {nodes,run};
}
const a=tab(),b=tab(),s=tab('secondary');
for(const t of [a,b,s])t.run("draftBind({key:'test',ids:['answer']})");
a.nodes.answer.value='first';assert(a.run("draftSaveId('answer')"));
b.nodes.answer.value='second';assert.equal(b.run("draftSaveId('answer')"),false);assert(b.run('draftConflict()'));assert.match(b.nodes['draft-warning'].textContent,/다른 탭/);
assert.equal(b.run("removeDraft('primary','test')"),false);
assert.equal(JSON.parse(shared.get('learning-draft-v1:primary:test')).answer,'first');
s.nodes.answer.value='sibling';assert(s.run("draftSaveId('answer')"));assert.equal(JSON.parse(shared.get('learning-draft-v1:secondary:test')).answer,'sibling');
a.run("draftClear()");assert(!shared.has('learning-draft-v1:primary:test'));
assert(a.run("draftSaveId('answer')"));assert(!shared.has('learning-draft-v1:primary:test'),'completed input resurrected');
a.nodes.answer.value='retry';assert(a.run("draftSaveId('answer')"));
a.nodes.answer.value='x'.repeat(501);assert.equal(a.run("draftSaveId('answer')"),false);assert(a.run('draftConflict()'));assert.equal(JSON.parse(shared.get('learning-draft-v1:primary:test')).answer,'retry');
a.nodes.answer.value='x'.repeat(500);assert(a.run("draftSaveId('answer')"));assert.equal(JSON.parse(shared.get('learning-draft-v1:primary:test')).answer.length,500);
const reopened=tab();reopened.run("draftBind({key:'test',ids:['answer']})");assert.equal(reopened.nodes.answer.value.length,500);
a.run("readAuxRaw('learning-practice-v1:primary:math-add')");b.run("readAuxRaw('learning-practice-v1:primary:math-add')");a.run("writeAuxRaw('learning-practice-v1:primary:math-add','new')");assert.throws(()=>b.run("writeAuxRaw('learning-practice-v1:primary:math-add','old')"),/aux-conflict/);assert.throws(()=>b.run("writeAuxRaw('learning-practice-v1:primary:math-add',null)"),/aux-conflict/);
console.log('Auxiliary record fixture: cross-tab write/delete rejected; siblings isolated; completed draft not recreated; no silent truncation; 500-char boundary; practice snapshot conflict protected.');
