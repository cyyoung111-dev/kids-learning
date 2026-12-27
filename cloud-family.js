// Only the dedicated Kids Learning project; public key is intentionally publishable.
// Parent-initiated sync only. No credential, PIN or recovery code goes into a backup.
const kidsCloudProject='https://qrsutzjipwadytsfvaaa.supabase.co';
const kidsCloudPublicKey='sb_publishable_Zh02u1DYpJbWHREo5E9e7Q_yJNDWLsz';
let kidsCloudSession=null,kidsCloudBusy=false,kidsCloudMessage='';
// Email-confirmation links may include short-lived tokens in their fragment.
// Clear them without storing or forwarding them; parent signs in explicitly.
if(typeof window!=='undefined'&&typeof history!=='undefined'&&typeof location.hash==='string'&&/(?:^|[&#])(?:access_token|refresh_token)=/.test(location.hash)){history.replaceState(null,'',location.pathname+location.search)}
function kidsCloudBaselineKey(id){return 'learning-cloud-baseline-v1:'+id}
function kidsCloudReadBaseline(id){try{const raw=localStorage.getItem(kidsCloudBaselineKey(id));if(!raw)return null;const b=JSON.parse(raw);return {revision:b.revision,manifest:cloudManifest(b.manifest)}}catch{return null}}
function kidsCloudSetBaseline(id,revision,manifest){localStorage.setItem(kidsCloudBaselineKey(id),JSON.stringify({revision,manifest:cloudManifest(manifest)}))}
async function kidsCloudAuth(email,password,signup=false,fetcher=fetch){
 if(typeof email!=='string'||!email.includes('@')||typeof password!=='string'||password.length<8)throw Error('invalid credentials');
 const response=await fetcher(kidsCloudProject+'/auth/v1/'+(signup?'signup':'token?grant_type=password'),{method:'POST',headers:{apikey:kidsCloudPublicKey,'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),password}),cache:'no-store'});
 if(!response.ok)throw Error('auth failed');
 const obj=await response.json();
 // A signup which needs confirmation does not create a usable app session.
 if(signup&&!obj.access_token)return null;
 if(typeof obj.access_token!=='string'||typeof obj.user?.id!=='string'||!/^[0-9a-f-]{36}$/i.test(obj.user.id))throw Error('invalid auth');
 return {token:obj.access_token,refresh:typeof obj.refresh_token==='string'?obj.refresh_token:null,id:obj.user.id,expires:Date.now()+Math.max(0,(Number(obj.expires_in)||0)-30)*1000}
}
function kidsCloudLocal(){
 if(storageBlocked||saveFailed||typeof archiveBootPending==='boolean'&&archiveBootPending||typeof archiveManualBusy==='boolean'&&archiveManualBusy||localStorage.getItem(pendingFamilyKey)!==null)throw Error('local storage blocked');
 return familyBackupLatest()
}
function kidsCloudFingerprint(x){return JSON.stringify(partitionFamily(x))}
function kidsCloudTransport(session){
 if(!session||session.expires<=Date.now())throw Error('login expired');
 return createKidsCloudTransport(kidsCloudProject,kidsCloudPublicKey,session.token)
}
function kidsCloudCard(){
 const connected=!!kidsCloudSession&&kidsCloudSession.expires>Date.now();
 const paused=typeof kidsAutoAuthPaused==='function'&&kidsAutoAuthPaused();
 return '<article class="storage-health" id="kids-cloud-card"><h3>☁️ 가족 기기 동기화</h3><button type="button" onclick="parentSettingsJump(\'parent-settings-top\')">설정 바로가기로</button><p>같은 부모 이메일 계정으로 두 기기를 연결합니다. 첫째·둘째 기록과 임시 입력을 클라우드에 보관할 수 있습니다. PIN·복구 코드는 전송하지 않습니다.</p><details><summary>처음 연결하거나 새 기기를 추가할 때</summary><ol><li>첫 기기에서 부모 계정 만들기 → 이메일 확인 → 로그인</li><li>기록 비교·동기화를 눌러 첫 기기의 기록 저장</li><li>다른 기기에서 같은 부모 계정으로 로그인 → 서버 기록 적용</li><li>각 기기에서 기기 자동 동기화 시작</li></ol><p>아이별 계정은 필요하지 않습니다. 앱을 닫으면 동기화가 멈추고, 다시 열면 이어집니다. 부모 계정 비밀번호와 기기 PIN, 데이터베이스 비밀번호는 서로 다릅니다.</p></details><p class="muted">자동 동기화는 부모가 기기별로 선택할 수 있습니다. 첫째와 둘째의 독립 변경은 안전하게 합치며, 같은 자녀의 동시 변경은 덮어쓰지 않습니다.</p><div id="kids-cloud-auth" '+(connected?'hidden':'')+'><label>부모 이메일 <input id="kids-cloud-email" type="email" autocomplete="username"></label><label>부모 계정 비밀번호 <input id="kids-cloud-password" type="password" autocomplete="current-password"></label><button type="button" id="kids-cloud-login" onclick="kidsCloudLogin(false)">로그인</button><button type="button" id="kids-cloud-signup" onclick="kidsCloudLogin(true)">부모 계정 만들기</button></div><div id="kids-cloud-controls" '+(!connected?'hidden':'')+'><button id="kids-cloud-sync" onclick="kidsCloudSync()">기록 비교·동기화</button><button id="kids-cloud-restore" onclick="kidsCloudRestore()">서버 기록 적용</button><button id="kids-cloud-export" onclick="kidsCloudExport()">서버 백업 내려받기</button><button id="kids-cloud-signout" onclick="kidsCloudLogout()">로그아웃</button></div><button id="kids-cloud-auto" onclick="kidsAutoToggle()">기기 자동 동기화 '+(typeof kidsAutoDevice==='function'&&kidsAutoDevice()?'중지':'시작')+'</button><p id="kids-cloud-auto-status" role="status">'+(typeof kidsAutoNotice==='string'?kidsAutoNotice:'자동 동기화 꺼짐')+'</p><p id="kids-cloud-status" role="status">'+(connected?'부모 계정 연결됨':paused?'부모 계정이 만료되었습니다. 같은 계정으로 다시 로그인하면 재개됩니다.':'아직 연결하지 않았습니다.')+'</p></article>'
}
function kidsCloudStatus(msg){
 kidsCloudMessage=msg;const e=$('kids-cloud-status');if(e&&parentMode)e.textContent=msg;
 const active=!!kidsCloudSession&&kidsCloudSession.expires>Date.now();
 if($('kids-cloud-auth'))$('kids-cloud-auth').hidden=active;
 if($('kids-cloud-controls'))$('kids-cloud-controls').hidden=!active;
 for(const id of ['kids-cloud-login','kids-cloud-signup','kids-cloud-sync','kids-cloud-restore','kids-cloud-export','kids-cloud-signout'])if($(id))$(id).disabled=kidsCloudBusy
 cloudParentAccountChanged()
}
async function kidsCloudLogin(signup){
 if(!parentOnly()||kidsCloudBusy)return;
 const e=$('kids-cloud-email'),p=$('kids-cloud-password');if(!e||!p)return;
 const email=e.value.trim(),password=p.value;p.value='';
 if(signup&&!confirm('배움탐험 전용 부모 계정을 만드시겠어요? 인증 이메일을 받을 수 있습니다. 자녀의 이메일은 필요하지 않습니다.'))return;
 kidsCloudBusy=true;kidsCloudStatus('연결 확인 중');
 try{const s=await kidsCloudAuth(email,password,signup);if(!parentMode||$('kids-cloud-email')!==e)return;if(s&&typeof kidsAutoDevice==='function'&&kidsAutoDevice()&&kidsAutoDevice().session.id!==s.id)kidsAutoForget();kidsCloudSession=s;if(s&&typeof kidsAutoDevice==='function'&&kidsAutoDevice()?.session.id===s.id&&s.refresh){kidsAutoStore(s);kidsAutoStatus('자동 동기화 연결 확인 중');kidsAutoSchedule(500)}kidsCloudStatus(s?'부모 계정 로그인 완료. 기록 비교 버튼을 눌러 주세요.':'계정 확인 이메일을 완료한 뒤 로그인해 주세요.')}
 catch{kidsCloudStatus('로그인 또는 계정 생성 실패. 이메일·비밀번호·인터넷을 확인하세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
function kidsCloudLogout(){if(!parentOnly()||kidsCloudBusy)return;clearCloudParentReport();try{if(typeof kidsAutoForget==='function')kidsAutoForget()}catch{kidsCloudStatus('기기 연결 해제를 확인하지 못했습니다. 다시 시도하세요.');return}kidsCloudSession=null;const e=$('kids-cloud-password');if(e)e.value='';kidsCloudStatus('로그아웃했습니다. 기존 기기 기록은 유지됩니다.')}
async function kidsCloudSync(){
 if(!parentOnly()||kidsCloudBusy)return;const session=kidsCloudSession,screen=$('kids-cloud-status');
 kidsCloudBusy=true;kidsCloudStatus('기기 및 서버 기록 비교 중');
 try{
  const t=kidsCloudTransport(session),local=kidsCloudLocal(),fingerprint=kidsCloudFingerprint(local);
  const assert=()=>{if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed')};
  const manifest=cloudManifest((await prepareSegmented(local)).entries),remote=await t.head(),baseline=kidsCloudReadBaseline(session.id);
  let choice=cloudReconcile(manifest,remote,baseline);assert();
  if(choice==='identical'){kidsCloudSetBaseline(session.id,remote.revision,manifest);kidsCloudStatus('기기와 서버 기록이 같습니다.');return}
  if(choice==='remote_missing'||choice==='remote_inconsistent'){kidsCloudStatus('서버 기록 연속성을 확인할 수 없어 중단했습니다. 기존 기록은 유지됩니다.');return}
  if(choice==='conflict'||choice==='initial_conflict'){kidsCloudStatus('기기와 서버 기록이 달라 자동 덮어쓰지 않습니다. 서버 백업을 내려받아 비교하거나, 서버 기록 적용을 명시적으로 선택하세요.');return}
  if(choice==='download'){
   const data=await cloudDownload(t);assert();if(!data||data.revision!==remote.revision)throw Error('remote changed');
   if(!confirm('서버 기록으로 두 자녀 기록을 복원할까요? 현재 기록은 복원 직전 복구본에 보존됩니다.\n\n'+familyRestoreSummary(data.data)))return;
   assert();if(typeof replaceFamilyPrepared==="function")await replaceFamilyPrepared(data.data,async staged=>{assert();if(staged){const current=await t.head();assert();if(current?.revision!==data.revision)throw Error("remote changed")}});else replaceFamily(data.data);try{kidsCloudSetBaseline(session.id,data.revision,data.manifest)}catch{}location.reload();return
  }
  if(choice==='initial_upload'||choice==='upload'){
   if(!confirm('이 기기의 두 자녀 학습 기록과 임시 입력을 배움탐험 전용 서버로 저장할까요? PIN·복구 코드는 제외됩니다.'))return;
   assert();const r=await cloudUpload(t,local,remote?.revision??0,assert);
   if(kidsCloudSession===session)kidsCloudSetBaseline(session.id,r.revision,manifest);
   kidsCloudStatus('저장·재조회 검증 완료 · 변경 '+r.changed+' / 재사용 '+r.reused+' 구간');return
  }
 }catch(e){kidsCloudStatus(e?.message==='source changed'?'기기 기록 또는 화면이 바뀌어 중단했습니다. 다시 비교해 주세요.':'동기화를 확인하지 못했습니다. 기존 기기 기록은 유지됩니다. 로그인과 인터넷을 확인하세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
async function kidsCloudExport(){
 if(!parentOnly()||kidsCloudBusy)return;const session=kidsCloudSession,screen=$('kids-cloud-status');kidsCloudBusy=true;kidsCloudStatus('서버 백업 검증 중');
 try{const x=await cloudDownload(kidsCloudTransport(session));if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session)return;if(!x)throw Error('no backup');exportJson(x.data,'learning-family-cloud-'+today()+'.json');kidsCloudStatus('서버 백업 내려받기 완료. 기기 기록은 변경하지 않았습니다.')}
 catch{kidsCloudStatus('서버 백업을 확인하지 못했습니다.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}

// A newly linked device often has a starter plan: never silently replace it.
async function kidsCloudRestore(){
 if(!parentOnly()||kidsCloudBusy)return;const session=kidsCloudSession,screen=$('kids-cloud-status');kidsCloudBusy=true;kidsCloudStatus('서버 기록과 기기 복구 가능 여부 확인 중');
 try{
  const local=kidsCloudLocal(),fingerprint=kidsCloudFingerprint(local),t=kidsCloudTransport(session),x=await cloudDownload(t);
  if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session)return;if(!x)throw Error('no backup');
  if(!confirm('서버 기록을 이 기기에 적용할까요? 이 기기의 현재 기록과 임시 입력은 복원 직전 복구본에 보존됩니다.\n\n'+familyRestoreSummary(x.data))){kidsCloudStatus('서버 기록 적용 취소');return}
  const h=await t.head();
  if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||h?.revision!==x.revision||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed');
  if(typeof replaceFamilyPrepared==="function")await replaceFamilyPrepared(x.data,async staged=>{const check=()=>{if(!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||kidsCloudFingerprint(kidsCloudLocal())!==fingerprint)throw Error('source changed')};check();if(staged){const current=await t.head();check();if(current?.revision!==x.revision)throw Error("remote changed")}});else replaceFamily(x.data);try{kidsCloudSetBaseline(session.id,x.revision,x.manifest)}catch{}location.reload()
 }catch{kidsCloudStatus('서버 기록 적용을 확인하지 못했습니다. 기존 기록과 복구본을 확인해 주세요.')}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}

// Read-only server report for a parent's other device. It neither replaces
// the phone's local profile nor starts automatic uploads or retains credentials.
let cloudParentView=null;
function clearCloudParentReport(){cloudParentView=null}
function cloudParentReportActive(){return !!cloudParentView&&parentMode&&!!$('cloud-parent-report')&&cloudParentView.root===$('cloud-parent-report')}
function cloudParentAccountChanged(){
 if(!cloudParentReportActive())return;
 if(cloudParentView.owner&&cloudParentView.owner!==kidsCloudSession?.id){
  cloudParentView.snapshot=null;cloudParentView.owner=null;
  const body=$('cloud-report-body');if(body)body.textContent='';const selector=$('cloud-report-selector');if(selector)selector.hidden=true;
  const status=$('cloud-report-status');if(status)status.textContent='계정 연결이 바뀌었습니다. 다시 로그인한 뒤 새로고침해 주세요.'
 }
}
function parentCloudReportEntry(){return '<button class="cloud-report-open" type="button" onclick="navigate(parentCloudReport)">☁️ 서버 학습 리포트</button>'}
function openCloudReportSettings(){navigate(settings);parentSettingsJump('kids-cloud-card')}
function parentCloudReport(){
 if(!parentOnly())return;markMainMenu('parent-report-nav');stopVoice();draftReset();current=null;clearCloudParentReport();
 $('app').innerHTML='<section class="cloud-parent-report" id="cloud-parent-report"><button type="button" onclick="navigate(parentDashboard)">← 이 기기 리포트</button><h2>☁️ 서버 학습 리포트</h2><p>아이 기기에서 동기화한 학습 기록을 읽기 전용으로 봅니다. 이 휴대폰의 학습 기록을 덮어쓰거나 서버에 올리지 않아요.</p><div class="cloud-report-actions"><button type="button" id="cloud-report-refresh" onclick="cloudParentRefresh()">↻ 서버 기록 새로고침</button><button type="button" onclick="openCloudReportSettings()">가족 기기 연결 설정</button></div><p id="cloud-report-status" role="status">서버 연결을 확인해요.</p><div id="cloud-report-selector" hidden><div class="cloud-report-actions"><button type="button" id="cloud-report-primary" onclick="cloudParentSelect(\'primary\')" aria-pressed="true">첫째</button><button type="button" id="cloud-report-secondary" onclick="cloudParentSelect(\'secondary\')" aria-pressed="false">둘째</button></div><div class="cloud-report-actions"><button type="button" id="cloud-report-7" onclick="cloudParentPeriod(7)" aria-pressed="true">최근 7일</button><button type="button" id="cloud-report-30" onclick="cloudParentPeriod(30)" aria-pressed="false">최근 30일</button></div></div><div id="cloud-report-body"></div><p class="muted">아이 기기가 인터넷에 연결되어 동기화한 뒤에 표시돼요. 이 화면을 열어 두면 약 45초 간격으로 새 기록을 확인합니다. 부모 계정 연결은 현재 기기에서 해야 합니다.</p></section>';
 cloudParentView={root:$('cloud-parent-report'),owner:kidsCloudSession?.id||null,child:'primary',days:7,snapshot:null};
 cloudParentRefresh()
}
function cloudParentSelect(id){
 if(!cloudParentReportActive()||!familyIds.includes(id)||!cloudParentView.snapshot)return;
 cloudParentView.child=id;renderCloudParentReport()
}
function cloudParentPeriod(days){
 if(!cloudParentReportActive()||![7,30].includes(days)||!cloudParentView.snapshot)return;
 cloudParentView.days=days;renderCloudParentReport()
}
function cloudReportKst(value){
 return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date(value))+' KST'
}
function cloudReportGrade(s,id,day){
 const year=Number(day.slice(0,4)),month=Number(day.slice(5,7));return 1+year-(s.config.entryYear??(id==='primary'?2025:2028))-(month<3?1:0)
}
function cloudParentProfileMarkup(s,id,days,end){
 const esc=learningEscape,g=cloudReportGrade(s,id,end),from=periodStart(end,days),name=id==='primary'?'첫째':'둘째';
 if(g<1){const p=preschoolParticipationSummary(s,from,end);
  return '<h3>'+name+' · 입학 전 놀이 참여</h3><p>'+from+' ~ '+end+'</p><div class="metrics"><article>일일 놀이<strong>'+p.daily+'일</strong></article><article>자유 놀이<strong>'+p.free+'일</strong></article></div><h3>놀이한 영역</h3><div class="pre-report">'+p.areas.map(a=>'<article><strong>'+esc(preschoolCategories[a.category][0]+' '+preschoolCategories[a.category][1])+'</strong><p>일일 '+a.daily+'일 · 자유 '+a.free+'일</p></article>').join('')+'</div><p class="muted">점수나 정답률을 평가하지 않습니다.</p>'
 }
 const r=learningSummary(s.records,from,end),h=historySummary(s,from,end),rv=reviewRows(s,end),d=s.diagnostic;
 const actualDays=new Set((s.history||[]).filter(e=>e.day>=from&&e.day<=end).map(e=>e.day));for(const [day,p] of Object.entries(s.records))for(const a of Object.values(p.answers||{})){const actual=a.actual||day;if(actual>=from&&actual<=end)actualDays.add(actual)}
 const rows=Object.entries(s.records).flatMap(([day,p])=>Object.entries(p.answers||{}).filter(([k,a])=>(a.actual||day)>=from&&(a.actual||day)<=end).map(([k,a])=>({day,k,a,q:p.questions?.[k]}))).sort((a,b)=>(b.a.actual||b.day).localeCompare(a.a.actual||a.day)||b.day.localeCompare(a.day)||b.k.localeCompare(a.k)).slice(0,8);
 const hanja=hanja72Summary(s,from,end);
 const notes=(s.history||[]).filter(e=>e.day>=from&&e.day<=end&&e.workNote&&validWorkAttempt(e)).slice(-5).reverse();
 const reflections=Object.entries(s.reflections||{}).filter(([day,r])=>reflectionLast(r)&&reflectionLast(r).submitted>=from&&reflectionLast(r).submitted<=end).sort(([a],[b])=>b.localeCompare(a)).slice(0,5);
 return '<h3>'+name+' · '+(g>6?'초등 과정 종료':g+'학년')+'</h3><p>'+from+' ~ '+end+'</p><div class="metrics"><article>기록상 학습일<strong>'+actualDays.size+'일</strong></article><article>배정 진도<strong>'+r.attempted+'/'+r.planned+'</strong></article><article>완료일<strong>'+r.completed+'일</strong></article><article>최초 정답률<strong>'+percent(r.correct,r.attempted)+'</strong></article></div><h3>과목별 학습</h3>'+Object.entries(r.subjects).map(([k,v])=>'<p><b>'+esc(k)+'</b> '+v.attempted+'/'+v.planned+'문항 · 최초 정답률 '+percent(v.correct,v.attempted)+'</p><progress max="'+Math.max(1,v.planned)+'" value="'+v.attempted+'"></progress>').join('')+'<h3>학습·복습 이력</h3><p>일일 '+h.daily+'회 · 자유학습 '+h.practice+'회 · 복습 '+h.review+'회</p><p>한자 어휘 자유학습 '+hanja.n+'문항 · 정답 '+hanja.correct+'문항</p><p>오늘 복습 '+rv.due.length+'문항 · 예정 '+rv.future.length+'문항</p>'+(validDiagnostic(d)?'<h3>기초 진단 ('+esc(d.day)+')</h3>'+subjects.map(k=>'<p>'+esc(k)+' '+d.scores[k].correct+'/'+d.scores[k].total+' · '+studyLevelName(d.scores[k].level)+'</p>').join(''):'<p>저장된 기초 진단은 아직 없어요.</p>')+'<h3>최근 풀이 문제 (최대 8개)</h3><p class="muted">저장된 문제, 정답 기준과 최초/마지막 결과입니다. 아이가 입력한 답 원문이 저장되지 않은 경우는 표시하지 않아요.</p>'+(rows.length?rows.map(({day,k,a,q})=>'<details class="cloud-report-detail"><summary>'+esc(a.actual||day)+' · '+esc(k.split(':')[0])+' '+(Number(k.split(':')[1])+1)+'번 · '+(a.last?'정답':'오답')+'</summary><p>'+esc(q?.q||'이전 형식으로 문제 원문 없음')+'</p>'+(q?'<p>정답 기준: '+esc(q.answer)+'</p>':'')+'<p>최초 '+(a.first?'정답':'오답')+' · 마지막 '+(a.last?'정답':'오답')+' · '+(a.attempts||1)+'회</p></details>').join(''):'<p>아직 기간 내 풀이가 없어요.</p>')+'<h3>수학 풀이 생각</h3>'+(notes.length?notes.map(e=>'<article class="cloud-report-detail"><small>'+esc(e.day)+'</small><p>'+esc(e.workQuestion)+'</p><p>'+esc(e.workNote)+'</p></article>').join(''):'<p>저장된 풀이 글 없음</p>')+'<h3>문해력 생각 쓰기 · 확인 대기 '+reflectionPendingCount(s)+'건</h3>'+(reflections.length?reflections.map(([day,r])=>'<article class="cloud-report-detail"><small>'+esc(day)+' · '+esc(reflectionLabel(r))+'</small><p>'+esc(reflectionLast(r).text)+'</p></article>').join(''):'<p>저장된 생각 글 없음</p>')+'<p class="muted">서버에 저장된 기록을 읽기만 합니다. 이 화면에서 학습 기록이나 부모 피드백을 수정하지 않습니다.</p>'
}
function renderCloudParentReport(){
 if(!cloudParentReportActive()||!cloudParentView.snapshot||cloudParentView.owner!==kidsCloudSession?.id)return;
 const v=cloudParentView,s=v.snapshot.profiles[v.child];if(!validProfile(s,v.child))return;
 $('cloud-report-selector').hidden=false;
 for(const id of familyIds)$('cloud-report-'+id).setAttribute('aria-pressed',String(v.child===id));
 for(const n of [7,30])$('cloud-report-'+n).setAttribute('aria-pressed',String(v.days===n));
 $('cloud-report-body').innerHTML=cloudParentProfileMarkup(s,v.child,v.days,today());
}
async function cloudParentRefresh(){
 if(!cloudParentReportActive()||document.hidden)return;
 const view=cloudParentView,session=kidsCloudSession,status=$('cloud-report-status'),button=$('cloud-report-refresh');
 if(!session||session.expires<=Date.now()){view.snapshot=null;view.owner=null;$('cloud-report-selector').hidden=true;$('cloud-report-body').textContent='';status.textContent='부모 계정 로그인이 필요해요. 가족 기기 연결 설정에서 로그인해 주세요.';return}
 if(view.owner!==session.id){view.snapshot=null;view.owner=session.id;$('cloud-report-selector').hidden=true;$('cloud-report-body').textContent=''}
 if(kidsCloudBusy||typeof kidsAutoBusy==='boolean'&&kidsAutoBusy){status.textContent='기기 동기화 확인 중이에요. 잠시 뒤 새로고침해 주세요.';return}
 kidsCloudBusy=true;button.disabled=true;status.textContent='서버 학습 기록 확인 중…';
 const valid=()=>cloudParentReportActive()&&cloudParentView===view&&kidsCloudSession===session&&!document.hidden;
 try{
  const snapshot=await cloudReadParentReport(kidsCloudTransport(session),view.snapshot);
  if(!valid())return;
  if(!snapshot){view.snapshot=null;$('cloud-report-selector').hidden=true;$('cloud-report-body').textContent='아직 서버에 학습 기록이 없어요. 아이 기기에서 부모 계정 로그인 → 기록 비교·동기화 → 자동 동기화 시작을 먼저 해 주세요.';status.textContent='서버 기록 없음';return}
  view.snapshot=snapshot;renderCloudParentReport();status.textContent='서버 마지막 저장: '+cloudReportKst(snapshot.updatedAt)+' · 조회 확인: '+cloudReportKst(new Date().toISOString());
 }catch(e){
  if(!valid())return;
  if(e?.status===401||e?.status===403){view.snapshot=null;$('cloud-report-selector').hidden=true;$('cloud-report-body').textContent='';status.textContent='부모 계정 확인이 필요해요. 가족 연결 설정에서 다시 로그인해 주세요.'}
  else status.textContent='서버 조회 미확인 · '+(view.snapshot?'이전 확인본을 표시합니다 (저장: '+cloudReportKst(view.snapshot.updatedAt)+').':'다시 새로고침해 주세요.')
 }
 finally{kidsCloudBusy=false;if(cloudParentReportActive()&&cloudParentView===view)button.disabled=false}
}
