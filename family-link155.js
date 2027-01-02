// Parent-controlled first connection. All three verified snapshots are
// compared per child. No source is selected from a filename, date or count.
const kids155Previews=new WeakMap(),kids155Roster=new WeakMap(),kids156LocalViews=new WeakMap();
let kids156Change=0;
const kids156Sources=['첫째 태블릿','둘째 태블릿','현재 휴대폰'];
function kids155Card(){
 return '<section id="kids-link155" class="kids-link155"><h4>가족 연결 상태</h4><div class="kids-link-grid155"><div><small>이 기기 로그인</small><strong id="kids-link-login155">확인 전</strong></div><div><small>학습 기록</small><strong id="kids-link-record155">확인 전</strong></div><div><small>자동 동기화</small><strong id="kids-link-auto155">꺼짐</strong></div><div><small>이 기기 마지막 검증</small><strong id="kids-link-time155">확인 전</strong></div></div><p id="kids-link-roster155" class="muted" role="status">가족 기기 승인과 기록 동기화는 별개입니다.</p><p id="kids-link-server155" class="muted" role="status">서버 저장 상태는 연결 기기 확인에서 조회할 수 있어요.</p></section>';
}
function kids155ImportCard(){
 return '<section id="kids-link-import155" class="kids-link155" hidden><h4>두 아이의 기록을 처음 합치기</h4><p>두 태블릿의 전체 자녀 백업과 현재 휴대폰 기록을 자녀별로 비교해요. 같은 아이의 서로 다른 기록은 자동으로 합치거나 최신 날짜만으로 판단하지 않습니다. 각 아이의 원본을 직접 선택하세요.</p><button type="button" onclick="downloadFamily()">이 기기의 전체 기록 백업</button><label>첫째 태블릿 백업 <input id="kids-link-primary155" type="file" accept=".json,application/json" onchange="kids155ResetImport()"></label><label>둘째 태블릿 백업 <input id="kids-link-secondary155" type="file" accept=".json,application/json" onchange="kids155ResetImport()"></label><button type="button" id="kids-link-preview155" onclick="kids155Preview()">기록 비교하기</button><div id="kids-link-choices156" hidden></div><pre id="kids-link-summary155" class="kids-link-summary155" hidden></pre><label id="kids-link-ack-label156" hidden><input id="kids-link-ack156" type="checkbox" onchange="kids156RefreshSelection()"> 선택한 기록을 확인했습니다. 제외되는 다른 기록과 작성 중 자료는 원본 백업·기기에 따로 보관하겠습니다.</label><button type="button" id="kids-link-upload155" onclick="kids155Upload()" disabled>확인한 두 자녀 기록을 첫 서버에 저장</button><p id="kids-link-import-status155" role="status">백업을 선택하기 전에는 기록을 보내지 않아요.</p></section>';
}
function kids155StatusText(id,value){const e=$(id);if(e)e.textContent=value}
// The status card never parses display messages or fetches the server. Local
// manifest verification is cached for one local mutation generation/baseline.
function kids156RecordChanged(){kids156Change++;if(typeof parentMode!=='undefined'&&parentMode&&$('kids-link155'))kids155Refresh()}
function kids156AutoLabel(device,active,paused,phase,busy){
 if(!device)return '꺼짐';
 if(paused||!active)return '로그인 필요';
 if(busy)return '동기화 확인 중';
 const labels={checking:'연결 확인 중',first_sync:'첫 기록 비교 필요',ready:'연결됨',pending:'전송 대기',verified:'마지막 동기화 검증 완료',remote_wait:'다른 기기 기록 적용 대기',conflict:'기록 비교 필요',error:'동기화 미확인 · 기록 유지',auth:'로그인 필요'};
 return labels[phase]||'연결됨 · 확인 전'
}
function kids156RecordLabel(base,result,active,roster){
 if(base)return result==='same'?'마지막 검증본과 일치':result==='different'?'미전송 가능 · 검증본과 다름':result==='error'?'이 기기 기록 확인 필요':'이 기기 기록과 검증본 비교 중';
 if(!active)return '미확인';
 if(roster?.headVerified)return roster.hasHead?'서버 저장 확인 · 이 기기 별도':'서버 첫 저장 필요';
 return '첫 기록 연결 필요'
}
function kids156CompareLocal(root,s,base,stamp){
 const key=JSON.stringify([s.id,base.revision,stamp,kids156Change]),prior=kids156LocalViews.get(root);
 if(prior?.key===key&&cloudSameManifest(prior.manifest,base.manifest))return prior.result;
 const current={key,result:'checking',manifest:base.manifest};kids156LocalViews.set(root,current);
 const generation=kids156Change;
 Promise.resolve().then(()=>prepareSegmented(kidsCloudLocal())).then(v=>{
  const manifest=cloudManifest(v.entries);
  current.result=cloudSameManifest(manifest,base.manifest)?'same':'different'
 }).catch(()=>{current.result='error'}).finally(()=>{
  if($('kids-link155')===root&&parentMode&&kidsCloudSession===s&&kids156LocalViews.get(root)===current&&kids156Change===generation)kids155Refresh()
 });
 return current.result
}
function kids155Refresh(){
 const root=$('kids-link155');if(!root||!parentMode)return;
 const s=kidsCloudSession,active=kidsCloudActive148(s),device=typeof kidsAutoDevice==='function'?kidsAutoDevice():null,base=active?kidsCloudReadBaseline(s.id):null,owner=active&&kidsCloudIsFirebase148(s)&&!s.familyUid;
 let stamp=null;try{if(base){const raw=JSON.parse(localStorage.getItem(kidsCloudBaselineKey(s.id)));if(raw.revision===base.revision&&Number.isFinite(Date.parse(raw.verifiedAt)))stamp=raw.verifiedAt}}catch{}
 const view=kids155Roster.get(root),roster=view?.session===s?view:null;
 kids155StatusText('kids-link-login155',active?(s.familyUid?(s.profile==='primary'?'첫째':'둘째')+' 기기 승인됨':'부모 로그인 완료'):device?'다시 로그인 필요':'미연결');
 const state=base?kids156CompareLocal(root,s,base,stamp):null;
 kids155StatusText('kids-link-record155',kids156RecordLabel(base,state,active,roster));
 const phase=typeof kidsAutoPhase156==='object'&&kidsAutoPhase156.generation===device?.generation?kidsAutoPhase156.phase:null;
 kids155StatusText('kids-link-auto155',kids156AutoLabel(device,active&&device?.session?.id===s?.id,device&&typeof kidsAutoAuthPaused==='function'&&kidsAutoAuthPaused(device),phase,typeof kidsAutoBusy==='boolean'&&kidsAutoBusy));
 kids155StatusText('kids-link-time155',stamp?cloudReportKst(stamp):'아직 확인 전');
 if(!base)kids156LocalViews.delete(root);
 if(!roster){
  kids155StatusText('kids-link-roster155',owner?'첫째·둘째 연결 기기를 확인할 수 있어요.':'기기 승인과 기록 동기화는 별개입니다.');
  kids155StatusText('kids-link-server155',owner?'서버 저장 상태는 연결 기기 확인에서 조회할 수 있어요.':'다른 기기의 최근 동기화는 해당 기기에서 확인하세요.');
 }
 const importer=$('kids-link-import155');if(importer)importer.hidden=!owner;
}
function kids155RosterSet(session,counts,head){
 const root=$('kids-link155');if(!root||!parentMode||kidsCloudSession!==session)return;
 kids155Roster.set(root,{session,headVerified:head!==undefined,hasHead:!!head});kids155StatusText('kids-link-roster155','첫째: '+(counts.primary?counts.primary+'대 승인됨':'미연결')+' · 둘째: '+(counts.secondary?counts.secondary+'대 승인됨':'미연결')+' (기기 승인 기준)');
 kids155Refresh();kids155StatusText('kids-link-server155',head===undefined?'가족 서버 저장 상태 미확인':head?'가족 서버 최근 저장: '+cloudReportKst(head.updated_at)+' · 각 기기 동기화는 해당 기기에서 확인':'가족 서버에 아직 저장된 기록 없음');
}
function kids155ResetImport(){
 const screen=$('kids-link-import155');if(screen)kids155Previews.delete(screen);
 for(const id of ['kids-link-summary155','kids-link-choices156']){const p=$(id);if(p){p.hidden=true;p.textContent=''}}
 const b=$('kids-link-upload155'),ack=$('kids-link-ack156'),label=$('kids-link-ack-label156');if(b)b.disabled=true;if(ack)ack.checked=false;if(label)label.hidden=true;
 kids155StatusText('kids-link-import-status155','두 백업을 선택하고 기록 비교를 눌러 주세요.');
}
function kids156Day(x){return typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))?x:null}
function kids156ProfileFacts(p,aux=[]){
 const actual=new Set(),note=d=>{if(kids156Day(d))actual.add(d)},a=profileBackupSummary(p);
 for(const [day,r] of Object.entries(p.records||{}))for(const v of Object.values(r.answers||{}))if(typeof v?.first==='boolean'||typeof v?.last==='boolean')note(v.actual||day);
 for(const e of p.history||[])if(typeof e?.ok==='boolean')note(e.day);
 for(const d of p.preschoolDays||[])note(d);
 const allowance=(p.allowance?.entries||[]).map(e=>kids156Day(e.day)).filter(Boolean).sort();
 return {planned:a.days,learning:actual.size,answers:a.answers,attempts:p.history?.length||0,play:a.play,latest:[...actual].sort().at(-1)||null,allowance:allowance.length,allowanceLatest:allowance.at(-1)||null,drafts:aux.length}
}
function kids155SourceText(p,aux=[]){
 const a=kids156ProfileFacts(p,aux);
 return '실제 학습 '+a.learning+'일 · 최근 '+(a.latest||'기록 없음')+' · 배정 '+a.planned+'일 · 풀이 '+a.answers+'문항 · 시도 '+a.attempts+'회 · 놀이 '+a.play+'일 · 임시 입력·연습 '+a.drafts+'건 · 용돈 '+a.allowance+'건'+(a.allowanceLatest?' (최근 '+a.allowanceLatest+')':'')
}
function kids156OwnerAux(data,id){return (data.auxiliary||[]).filter(e=>cloudSegmentOwner('aux/'+e[0])===id)}
function kids156OwnerView(data,id,parts){
 const p=data.profiles[id],aux=kids156OwnerAux(data,id),segments=parts.filter(e=>cloudSegmentOwner(e.key)===id).map(e=>[e.key,e.raw]).sort((a,b)=>a[0].localeCompare(b[0]));
 return {facts:kids156ProfileFacts(p,aux),text:kids155SourceText(p,aux),segments:new Map(segments),signature:JSON.stringify(segments)}
}
function kids156Difference(a,b){
 // A changed block may contain newer or older data. Report possible loss,
 // never infer semantic supersets or mix histories inside the same child.
 let different=0,missing=0,aux=0;
 for(const [key,raw] of b.segments){if(!a.segments.has(key)){missing++;if(key.startsWith('aux/'))aux++}else if(a.segments.get(key)!==raw){different++;if(key.startsWith('aux/'))aux++}}
 return {same:a.signature===b.signature,missing,different,aux}
}
function kids156Compare(sources){
 if(!Array.isArray(sources)||sources.length!==3||!sources.every(x=>x.version===2&&validFamily(x)))throw Error('invalid source');
 const parts=sources.map(partitionFamily);
 return Object.fromEntries(['primary','secondary'].map(id=>[id,sources.map((s,i)=>kids156OwnerView(s,id,parts[i]))]))
}
function kids156Combine(sources,picked){
 if(!['primary','secondary'].every(id=>Number.isInteger(picked?.[id])&&picked[id]>=0&&picked[id]<3))throw Error('explicit selection required');
 // Reuse the verified whole-profile merge, including each selected owner's
 // aux data. Sources can be either tablet or the phone, never mixed within one child.
 return cloudMergeWholeFamilies(sources[picked.primary],sources[picked.secondary],{primary:'local',secondary:'remote'})
}
function kids156Picked(){const result={};for(const id of ['primary','secondary']){const e=document.querySelector('input[name="kids-source-'+id+'156"]:checked');if(e&&/^[0-2]$/.test(e.value))result[id]=Number(e.value)}return result}
function kids156SelectionText(m,picked){
 return ['primary','secondary'].map(id=>{
  const own=id==='primary'?'첫째':'둘째',n=picked[id],views=m.views[id];if(!Number.isInteger(n))return own+' · 원본을 선택해 주세요.';
  return own+' · 선택: '+kids156Sources[n]+'\n'+views[n].text+'\n'+views.map((other,i)=>{
   if(i===n)return null;const x=kids156Difference(views[n],other);
   return kids156Sources[i]+': '+(x.same?'완전히 동일':'다른 자료 '+x.different+'블록, 선택에 없는 자료 '+x.missing+'블록'+(x.aux?' (작성 중 '+x.aux+'블록 포함)':'')+' · 원본 보관 필요')
  }).filter(Boolean).join('\n')
 }).join('\n\n')
}
function kids156RefreshSelection(reset=false){
 const root=$('kids-link-import155'),m=root&&kids155Previews.get(root),ack=$('kids-link-ack156'),label=$('kids-link-ack-label156'),button=$('kids-link-upload155');
 if(!m){if(button)button.disabled=true;return}
 if(reset&&ack)ack.checked=false;
 const picked=kids156Picked(),ready=['primary','secondary'].every(id=>Number.isInteger(picked[id]));
 const summary=$('kids-link-summary155');summary.textContent=kids156SelectionText(m,picked);summary.hidden=false;
 if(label)label.hidden=!ready;
 if(button)button.disabled=!ready||!ack?.checked;
}
function kids156RenderChoices(m){
 const div=$('kids-link-choices156');div.textContent='';
 for(const id of ['primary','secondary']){
  const section=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=(id==='primary'?'첫째':'둘째')+' 기록 원본 선택';section.append(legend);
  for(const [i,v] of m.views[id].entries()){
   const label=document.createElement('label'),input=document.createElement('input'),name=document.createElement('strong'),stats=document.createElement('small');
   input.type='radio';input.name='kids-source-'+id+'156';input.value=String(i);input.addEventListener('change',()=>kids156RefreshSelection(true));
   name.textContent=kids156Sources[i];stats.textContent=v.text;label.className='kids-link-source156';label.append(input,name,stats);section.append(label)
  }
  div.append(section)
 }
 div.hidden=false;kids156RefreshSelection(true)
}
function kids155ImportContext(){
 const root=$('kids-link-import155'),s=kidsCloudSession,p=$('kids-link-primary155'),q=$('kids-link-secondary155');
 if(!parentMode||!root||root.hidden||!kidsCloudActive148(s)||!kidsCloudIsFirebase148(s)||s.familyUid||!p?.files?.[0]||!q?.files?.[0])throw Error('choose backups');
 if(kidsCloudReadBaseline(s.id)||kidsAutoDevice())throw Error('existing baseline');
 const a=p.files[0],b=q.files[0];if(a.size>64*1024*1024||b.size>64*1024*1024)throw Error('backup too large');
 const assert=()=>{if(!parentMode||$('kids-link-import155')!==root||kidsCloudSession!==s||!kidsCloudActive148(s)||p.files[0]!==a||q.files[0]!==b||kidsCloudReadBaseline(s.id)||kidsAutoDevice())throw Error('source changed')};
 return {root,s,a,b,assert};
}
async function kids155Preview(){
 if(!parentOnly()||kidsCloudBusy)return;kids155ResetImport();kidsCloudBusy=true;
 try{
  const ctx=kids155ImportContext(),x=await verifyPortableFamily148(JSON.parse(await ctx.a.text())),y=await verifyPortableFamily148(JSON.parse(await ctx.b.text()));ctx.assert();
  if(!x.verified||!y.verified)throw Error('unverified backup');
  const t=kidsCloudTransport(ctx.s),head=await t.head();ctx.assert();
  if(head!==null){kids155StatusText('kids-link-import-status155','이미 가족 서버 기록이 있어요. 첫 저장으로 덮어쓰지 않습니다. 기록 비교를 이용하세요.');return}
  const local=kidsCloudLocal(),finger=kidsCloudFingerprint(local),source=[x.data,y.data,local],views=kids156Compare(source);
  const m={source,views,session:ctx.s,a:ctx.a,b:ctx.b,finger};kids155Previews.set(ctx.root,m);kids156RenderChoices(m);
  kids155StatusText('kids-link-import-status155','세 원본 비교 완료 · 아직 서버로 보내지 않았어요. 각 아이의 기록 원본을 직접 선택하세요.');
 }catch(e){if(e?.message==='existing baseline'){kids155StatusText('kids-link-import-status155','이 기기에 기존 서버 연결 기록이 있어요. 최초 저장으로 복구하지 않습니다. 기록 비교 또는 기존 서버 확인을 이용하세요.');return}kids155StatusText('kids-link-import-status155','백업을 확인하지 못했어요. 두 태블릿에서 최신 버전의 전체 자녀 백업을 내려받아 다시 선택하세요. 기록은 변경하지 않았습니다.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
async function kids155Upload(){
 if(!parentOnly()||kidsCloudBusy)return;kidsCloudBusy=true;
 try{
  const ctx=kids155ImportContext(),m=kids155Previews.get(ctx.root);if(!m||m.session!==ctx.s||m.a!==ctx.a||m.b!==ctx.b)throw Error('preview required');
  const picked=kids156Picked(),choice=JSON.stringify(picked),ack=$('kids-link-ack156');
  if(!ack?.checked||!['primary','secondary'].every(id=>Number.isInteger(picked[id])))throw Error('selection required');
  const assert=()=>{ctx.assert();if(kids155Previews.get(ctx.root)!==m||kidsCloudFingerprint(kidsCloudLocal())!==m.finger||JSON.stringify(kids156Picked())!==choice||!ack.checked)throw Error('source changed')};
  assert();const t=kidsCloudTransport(ctx.s);if(await t.head()!==null)throw Error('server exists');assert();
  if(!confirm('첫째: '+kids156Sources[picked.primary]+' / 둘째: '+kids156Sources[picked.secondary]+'의 선택한 전체 기록을 가족 전용 Google 서버에 처음 저장할까요? 제외된 자료는 원본 기기·파일에 남고 자동 병합되지 않습니다. PIN·복구 코드는 전송하지 않습니다.'))return;
  assert();const combined=kids156Combine(m.source,picked),proof=await makePortableFamily148(combined),verified=await verifyPortableFamily148(proof);assert();if(!verified.verified||kidsCloudFingerprint(verified.data)!==kidsCloudFingerprint(combined))throw Error('merge proof');
  const r=await cloudUpload(t,verified.data,0,assert);ctx.assert();kids155Previews.delete(ctx.root);$('kids-link-upload155').disabled=true;
  kids155StatusText('kids-link-import-status155','두 자녀 첫 서버 저장·재조회 완료 · 리비전 '+r.revision+'. 이제 각 태블릿에서 부모 승인 확인 → 기록 비교로 연결하세요.');
  const root=$('kids-link155');if(root)kids155Roster.set(root,{session:ctx.s,headVerified:true,hasHead:true});kids155StatusText('kids-link-server155','가족 서버 첫 기록 저장 완료 · 두 자녀 검증 완료');kidsCloudStatus('가족 서버 기록 저장 완료 · 이 휴대폰의 로컬 기록은 유지했습니다.');
 }catch{kids155StatusText('kids-link-import-status155','첫 저장을 확인하지 못했어요. 원본은 유지됩니다. 새로 저장하기 전에 서버 학습 리포트에서 결과를 확인하세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}

// Only recommend the already-existing explicit restore when ALL of the
// assigned child's segments (including drafts) match. The other child's
// data may differ; the explicit conflict resolver still archives both sides.
function kids155OwnMatch(local,remote,profile){
 if(!['primary','secondary'].includes(profile)||!Array.isArray(remote))return false;
 const own=a=>a.filter(e=>cloudSegmentOwner(e.key)===profile);
 try{const l=own(local),r=own(remote);return l.some(x=>x.key===profile+'/meta')&&cloudSameManifest(l,r)}catch{return false}
}
function kids155RecommendChild(local,remote,session,choice){
 if(choice!=='initial_conflict'||!session?.familyUid||!kids155OwnMatch(local,remote?.manifest,session.profile))return false;
 const label=session.profile==='primary'?'첫째':'둘째',el=$('kids-cloud-conflict-help146');
 if(el)el.textContent=label+'의 학습 기록과 작성 중 기록이 서버와 정확히 일치합니다. 다른 자녀 기록을 가져오려면 ‘서버 기록을 선택’을 누르세요. 양쪽 복구본을 보관하기 전에는 변경하지 않아요.';
 return true
}
