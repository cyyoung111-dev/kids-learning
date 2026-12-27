// v93 preschool Korean. All model records are synthetic.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),disk=new Map(),nodes={},ctx=vm.createContext({document:{getElementById:k=>nodes[k]??={}},localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,String(v)),removeItem:k=>disk.delete(k)},location:{protocol:'file:'},navigator:{},console,alert:()=>{}});
vm.runInContext(['question-art.js','drafts.js','content.js','engine.js','history.js','allowance.js','parent-lock.js','voice.js','preschool.js','diagnostic.js','storage.js','longterm.js','questions.js','games.js','parent.js','practice.js','reflection.js','app.js'].map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n'),ctx);
const result=vm.runInContext(`(()=>{
 const bank=preHangul93,counts=[0,0,0],ids=new Set(),date='2026-12-27';
 const initial=['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
 const vowel=['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
 const final=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
 const parts=c=>{const k=c.charCodeAt(0)-0xac00;return [initial[Math.floor(k/588)],vowel[Math.floor(k/28)%21],final[k%28]]};
 for(const q of bank){
  if(ids.has(q.id)||q.opts.length!==3||new Set(q.opts).size!==3||!q.opts[q.answer]||!q.explain||!q.hint||preschoolLookup89(q.id)!==q)throw Error(q.id);ids.add(q.id);counts[q.tier]++;
  const a=q.opts[q.answer];
  if(q.tier===0){if(q.audio!==a||q.audioLang93!=='ko-KR'||q.q!=='한글 소리를 듣고 같은 글자를 골라요.'||q.picture!=='👂 🔤'||preFirst86({},q,true)[q.id]!==null||preFirst86({heard86:[q.id],cue86:[q.id]},q,true)[q.id]!==null||preFirst86({heard86:[q.id]},q,true)[q.id]!==true)throw Error('sound '+q.id)}
  if(q.id.startsWith('h93-a-')){const [i,v]=q.picture.split(' + ');if(parts(a)[0]!==i||parts(a)[1]!==v.split(' ')[0]||parts(a)[2])throw Error('combine '+q.id)}
  if(q.id.startsWith('h93-v-')&&parts(q.picture[0])[1]!==a)throw Error('vowel '+q.id);
  if(q.id.startsWith('h93-f-')){const [base,j]=q.picture.split(' + '),p=parts(a),b=parts(base);if(p[0]!==b[0]||p[1]!==b[1]||p[2]!==j.split(' ')[0])throw Error('final '+q.id)}
  if(q.id.startsWith('h93-r-')&&parts(q.picture.slice(-1))[2]!==a)throw Error('final identify '+q.id)
 }
 // Existing v1 and v92 ID maps stay valid; v2 independent Korean tiers.
 const old={version:1,day:'2026-12-01',answers:Array(18).fill(true)},p=freshProfile();p.preschoolPlacement85=old;const before=JSON.stringify(p);
 if(!validProfile(p,'secondary')||placementScore85(old).korean!==undefined||preBaseLevel86(p,'korean')!==0)throw Error('legacy');
 const draft={version:2,day:date,mode:'daily',ids:preschoolIds(date,'secondary','daily'),index:1,answered:false,interacted:true};
 if(!validPreschoolSession(draft,date,'daily'))throw Error('legacy draft');
 const levels=[Array(9).fill(false),[true,true,true,true,true,false,false,false,false],Array(9).fill(true)];
 let scenarios=0;
 for(let i=0;i<3;i++){const r={version:2,day:'2026-12-01',answers:[...Array(18).fill(true),...levels[i]]},s=freshProfile();s.preschoolPlacement85=r;if(!validProfile(s,'secondary')||preLevel86(s,'korean',date)!==i||preLevel86(s,'number',date)!==2||preLevel86(s,'english',date)!==2)throw Error('placement '+i);const seen=new Set();
  for(let j=0;j<Math.min(35,counts[i]);j++){const day=new Date(Date.UTC(2026,11,j+2)).toISOString().slice(0,10),rotation=preschoolMatchedRotation85(day,'secondary','matched-daily',s,[]),id=rotation.ids[1],q=preschoolLookup89(id);if(q.tier!==i||q.category!=='korean'||seen.has(id)||rotation.reviewIds.includes(id)||!validPreschoolSession({version:2,day,mode:'matched-daily',...rotation,index:0,answered:false,interacted:false},day,'matched-daily'))throw Error('rotation '+i+' '+day);seen.add(id);s.preschoolVariantExposure89={...s.preschoolVariantExposure89,[id]:day};scenarios++}
 }
 if(JSON.stringify(p)!==before)throw Error('legacy mutated');
 // Incorrect first response -> fresh similar skill; four distinct days of
 // independent correct evidence promote from level 0, then next level, never same day.
 const a=freshProfile(),wrong=bank.find(q=>q.tier===0);a.preschoolVariantExposure89={[wrong.id]:'2026-12-10'};a.preschoolAdaptive86=preEvidence86(a,{day:'2026-12-10',mode:'matched-daily',ids:[wrong.id],first86:{[wrong.id]:false},reviewIds:[]});
 const fresh=hangulPick93(a,0,'2026-12-11','secondary',[]);if(fresh.id===wrong.id||fresh.repeat||!fresh.similar||preschoolLookup89(fresh.id).skill89!=='sound')throw Error('wrong fresh');
 // A lesson after placement on the same date is valid independent evidence.
 const assessed=freshProfile();assessed.preschoolPlacement85={version:2,day:date,answers:[...Array(18).fill(true),...Array(3).fill(true),...Array(6).fill(false)]};
 assessed.preschoolVariantExposure89={[wrong.id]:date};assessed.preschoolAdaptive86=preEvidence86(assessed,{day:date,mode:'matched-daily',ids:[wrong.id],first86:{[wrong.id]:false},reviewIds:[]});
 if(!hangulPick93(assessed,0,preNextDate86(date),'secondary').similar)throw Error('post-placement same-day evidence');
 const retake={...assessed,preschoolPlacement85:{...assessed.preschoolPlacement85,answers:[...Array(18).fill(false),...Array(3).fill(true),...Array(6).fill(false)]}};
 if(hangulPick93(retake,0,preNextDate86(date),'secondary').similar)throw Error('pre-retake same-day evidence');
 const next=freshProfile();for(let tier=0;tier<3;tier++){for(let k=0;k<4;k++){const q=bank.filter(x=>x.tier===tier)[k],day=new Date(Date.UTC(2026,11,tier*4+k+1)).toISOString().slice(0,10);next.preschoolAdaptive86=preEvidence86(next,{day,mode:'matched-daily',ids:[q.id],first86:{[q.id]:true},reviewIds:[]});if(!validPreAdaptive86(next.preschoolAdaptive86)||preLevel86(next,'korean',day)!==tier)throw Error('evidence '+day);if(k===3&&tier<2&&preLevel86(next,'korean',preNextDate86(day))!==tier+1)throw Error('promote')}}
 const skip={version:2,day:date,answers:[...Array(18).fill(true),...Array(9).fill(null)]};if(!validPreschoolPlacement85(skip)||placementScore85(skip).korean.level!==null)throw Error('skip');
 const pending={day:date,mode:'korean',ids:[fresh.id]};const r=hangulRotation93(preschoolRotatedIds78(date,'secondary','korean',a,[pending]),a,date,'secondary','korean',[pending]);if(new Set(r.ids).size!==3||r.ids.includes(fresh.id)||!validPreschoolSession({version:2,day:date,mode:'korean',...r,index:0,answered:false,interacted:false},date,'korean'))throw Error('pending');
 return {counts,total:bank.length,placement:placementBank93(2).length,legacy:placementBank93(1).length,scenarios,wrong:wrong.id,similar:fresh.id}
})()`,ctx);console.log('v93 Hangul model',result);assert.equal(result.placement,27);
