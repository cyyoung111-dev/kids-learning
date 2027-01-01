// Parent-controlled first connection. Two separately verified family backups can
// supply one child each without replacing the phone or transmitting anything
// before a separate explicit decision. No new server permissions or schema.
const kids155Previews=new WeakMap(),kids155Roster=new WeakMap();
function kids155Card(){
 return '<section id="kids-link155" class="kids-link155"><h4>가족 연결 상태</h4><div class="kids-link-grid155"><div><small>이 기기 로그인</small><strong id="kids-link-login155">확인 전</strong></div><div><small>학습 기록</small><strong id="kids-link-record155">확인 전</strong></div><div><small>자동 동기화</small><strong id="kids-link-auto155">꺼짐</strong></div><div><small>이 기기 마지막 검증</small><strong id="kids-link-time155">확인 전</strong></div></div><p id="kids-link-roster155" class="muted" role="status">가족 기기 승인과 기록 동기화는 별개입니다.</p><p id="kids-link-server155" class="muted" role="status">서버 저장 상태는 연결 기기 확인에서 조회할 수 있어요.</p></section>';
}
function kids155ImportCard(){
 return '<section id="kids-link-import155" class="kids-link155" hidden><h4>두 아이의 기록을 처음 합치기</h4><p>각 태블릿의 부모 설정 → 백업·복원 → 전체 자녀 백업을 내려받아 이 휴대폰에 전달하세요. 첫째와 둘째의 최신 기록을 각각 선택합니다. 기존 태블릿과 휴대폰 기록은 그대로 유지됩니다.</p><button type="button" onclick="downloadFamily()">이 기기의 전체 기록 백업</button><label>첫째 태블릿 백업 <input id="kids-link-primary155" type="file" accept=".json,application/json" onchange="kids155ResetImport()"></label><label>둘째 태블릿 백업 <input id="kids-link-secondary155" type="file" accept=".json,application/json" onchange="kids155ResetImport()"></label><button type="button" id="kids-link-preview155" onclick="kids155Preview()">기록 확인 및 합치기</button><pre id="kids-link-summary155" class="kids-link-summary155" hidden></pre><button type="button" id="kids-link-upload155" onclick="kids155Upload()" disabled>확인한 두 자녀 기록을 첫 서버에 저장</button><p id="kids-link-import-status155" role="status">백업을 선택하기 전에는 기록을 보내지 않아요.</p></section>';
}
function kids155StatusText(id,value){const e=$(id);if(e)e.textContent=value}
function kids155Refresh(){
 const root=$('kids-link155');if(!root||!parentMode)return;
 const s=kidsCloudSession,active=kidsCloudActive148(s),device=typeof kidsAutoDevice==='function'?kidsAutoDevice():null,base=active?kidsCloudReadBaseline(s.id):null,owner=active&&kidsCloudIsFirebase148(s)&&!s.familyUid;
 let stamp=null;try{if(base){const raw=JSON.parse(localStorage.getItem(kidsCloudBaselineKey(s.id)));if(raw.revision===base.revision&&Number.isFinite(Date.parse(raw.verifiedAt)))stamp=raw.verifiedAt}}catch{}
 kids155StatusText('kids-link-login155',active?(s.familyUid?(s.profile==='primary'?'첫째':'둘째')+' 기기 승인됨':'부모 로그인 완료'):device?'다시 로그인 필요':'미연결');
 const notice=typeof kidsAutoNotice==='string'?kidsAutoNotice:'';
 kids155StatusText('kids-link-record155',base?(notice.includes('동기화 대기')?'미전송 기록 있음':notice.includes('동기화 완료')||notice.includes('저장 확인')||notice.includes('기록 일치 확인')?'최근 기록 일치 확인':'기록 검증 이력 있음'):active?'첫 기록 연결 필요':'미확인');
 kids155StatusText('kids-link-auto155',device?(typeof kidsAutoAuthPaused==='function'&&kidsAutoAuthPaused(device)?'로그인 필요':kidsAutoNotice):'꺼짐');
 kids155StatusText('kids-link-time155',stamp?cloudReportKst(stamp):'아직 확인 전');
 const view=kids155Roster.get(root);if(view?.session===s&&view.headVerified&&!base)kids155StatusText('kids-link-record155',view.hasHead?'서버 저장 확인 · 이 기기 별도':'서버 첫 저장 필요');if(!view||view.session!==s){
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
 const screen=$('kids-link-import155');if(screen)kids155Previews.delete(screen);const p=$('kids-link-summary155'),b=$('kids-link-upload155');if(p){p.hidden=true;p.textContent=''}if(b)b.disabled=true;kids155StatusText('kids-link-import-status155','두 백업을 선택하고 기록 확인을 눌러 주세요.');
}
function kids155SourceText(p){
 const a=profileBackupSummary(p),dates=[...Object.keys(p.records||{}),...(p.history||[]).map(e=>e.day),...(p.preschoolDays||[]),...(p.allowance?.entries||[]).map(e=>e.day)].filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)).sort();
 return '학습 '+a.days+'일 · 풀이 '+a.answers+'문항 · 실제 시도 '+(p.history?.length||0)+'회 · 놀이 '+a.play+'일 · 최근 '+(dates.at(-1)||'기록 없음');
}
async function kids155MergeBackups(first,second){
 const x=await verifyPortableFamily148(first),y=await verifyPortableFamily148(second);
 if(!x.verified||!y.verified)throw Error('unverified backup');
 const combined=cloudMergeWholeFamilies(x.data,y.data,{primary:'local',secondary:'remote'});
 // Reuse the whole-profile merge, including each owner's auxiliary entries.
 const proof=await makePortableFamily148(combined),checked=await verifyPortableFamily148(proof);
 if(!checked.verified||kidsCloudFingerprint(checked.data)!==kidsCloudFingerprint(combined))throw Error('merge proof');
 return {data:checked.data,proof,source:[x.data,y.data]};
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
  const ctx=kids155ImportContext(),m=await kids155MergeBackups(JSON.parse(await ctx.a.text()),JSON.parse(await ctx.b.text()));ctx.assert();
  const t=kidsCloudTransport(ctx.s),head=await t.head();ctx.assert();
  if(head!==null){kids155StatusText('kids-link-import-status155','이미 가족 서버 기록이 있어요. 첫 저장으로 덮어쓰지 않습니다. 기록 비교를 이용하세요.');return}
  const local=kidsCloudLocal(),finger=kidsCloudFingerprint(local);
  kids155Previews.set(ctx.root,{...m,session:ctx.s,a:ctx.a,b:ctx.b,finger});
  const label=(id,source)=>{const own=id==='primary'?'첫째':'둘째';return own+' · 선택한 태블릿: '+kids155SourceText(source.profiles[id])+'\n현재 휴대폰: '+kids155SourceText(local.profiles[id])};
  const text=label('primary',m.source[0])+'\n\n'+label('secondary',m.source[1])+'\n\n작성 중 기록 '+m.data.auxiliary.length+'건 포함. 두 원본 파일은 별도로 유지하세요.';
  const box=$('kids-link-summary155');box.textContent=text;box.hidden=false;$('kids-link-upload155').disabled=false;kids155StatusText('kids-link-import-status155','검증 완료 · 아직 서버로 보내지 않았어요. 두 아이의 최신 기록인지 확인하세요.');
 }catch(e){if(e?.message==='existing baseline'){kids155StatusText('kids-link-import-status155','이 기기에 기존 서버 연결 기록이 있어요. 최초 저장으로 복구하지 않습니다. 기록 비교 또는 기존 서버 확인을 이용하세요.');return}kids155StatusText('kids-link-import-status155','백업을 확인하지 못했어요. 두 태블릿에서 최신 버전의 전체 자녀 백업을 내려받아 다시 선택하세요. 기록은 변경하지 않았습니다.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
async function kids155Upload(){
 if(!parentOnly()||kidsCloudBusy)return;kidsCloudBusy=true;
 try{
  const ctx=kids155ImportContext(),m=kids155Previews.get(ctx.root);if(!m||m.session!==ctx.s||m.a!==ctx.a||m.b!==ctx.b)throw Error('preview required');
  const assert=()=>{ctx.assert();if(kids155Previews.get(ctx.root)!==m||kidsCloudFingerprint(kidsCloudLocal())!==m.finger)throw Error('source changed')};
  assert();const t=kidsCloudTransport(ctx.s);if(await t.head()!==null)throw Error('server exists');assert();
  if(!confirm('선택한 첫째 태블릿의 첫째 기록과 둘째 태블릿의 둘째 기록을 가족 전용 Google 서버에 처음 저장할까요? 두 원본 파일과 현재 휴대폰 기록은 유지됩니다. PIN·복구 코드는 전송하지 않습니다.'))return;
  assert();const verified=await verifyPortableFamily148(m.proof);assert();if(!verified.verified||kidsCloudFingerprint(verified.data)!==kidsCloudFingerprint(m.data))throw Error('merge proof');
  // Each source is independently verified and already held by the parent.
  // Keep the phone untouched; the backend enforces a single initial revision.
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
