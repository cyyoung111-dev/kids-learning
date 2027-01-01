// A child device authenticates anonymously only after a parent-mode gesture.
// The code shares a one-time secret, never an account token or learning record.
const kidsPairKey150='learning-firebase-pair-v150:';
let kidsPairPending150=null,kidsPairCamera150=null,kidsPairScanJob151=null;
function kidsPairBinding150(uid){try{const b=JSON.parse(localStorage.getItem(kidsPairKey150+uid));return b&&typeof b.familyUid==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(b.familyUid)&&['primary','secondary'].includes(b.profile)?{familyUid:b.familyUid,profile:b.profile}:null}catch{return null}}
function kidsPairForget150(uid){localStorage.removeItem(kidsPairKey150+uid)}
function kidsPairCode150(uid,secret){if(!/^[A-Za-z0-9_-]{1,128}$/.test(uid)||!(/^[a-f0-9]{32}$/).test(secret))throw Error('invalid code');return 'K150.'+uid+'.'+secret}
function kidsPairParse150(code){const p=String(code).trim().split('.');if(p.length!==3||p[0]!=='K150'||kidsPairCode150(p[1],p[2])!==String(code).trim())throw Error('invalid code');return {uid:p[1],secret:p[2]}}
function kidsPairSecret150(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')}
function kidsPairCard150(){return '<section id="kids-pair150"><h4>QR·연결코드로 가족 기기 연결</h4><p>아이 이메일 없이 부모 승인으로 연결합니다. 연결 기기는 두 자녀 가족 기록에 접근할 수 있어요.</p><div id="kids-pair-parent-guide153" class="kids-pair-role153"><h5>부모 휴대폰 · QR 읽기</h5><p id="kids-pair-parent-hint153" role="status">부모 모드 PIN과 Google 계정은 다릅니다. Google 로그인 후 QR을 읽을 수 있어요.</p><button type="button" id="kids-pair-parent-login153" onclick="kidsPairEntry153()">부모 Google 로그인으로 이동</button></div><div id="kids-pair-child150" class="kids-pair-role153"><h5>아이 태블릿 · QR 만들기</h5><p>이 기기가 아이의 학습 기기일 때만 아래 버튼을 눌러 주세요.</p><button type="button" onclick="downloadFamily()">이 태블릿의 전체 학습 기록 백업</button><button onclick="kidsPairStart150()">아이 기기 연결코드 만들기</button><div id="kids-pair-issued150" hidden><input id="kids-pair-code150" readonly aria-label="연결코드"><div id="kids-pair-qr150" aria-label="부모 기기로 읽을 연결 QR"></div><p class="muted">부모 휴대폰의 배움탐험에서 QR 읽기를 눌러 주세요.</p><button onclick="kidsPairCopy150()">코드 복사</button></div><button onclick="kidsPairFinish150()">부모 승인 확인</button></div><div id="kids-pair-parent150" class="kids-pair-role153" hidden><h5>부모 휴대폰 · QR 읽기 및 승인</h5><p>아이 기기의 연결 QR을 읽거나 코드를 입력한 뒤 자녀를 선택하고 승인하세요.</p><label>아이 기기 연결코드 <input id="kids-pair-input150" autocomplete="off"></label><label>기기 기본 자녀 <select id="kids-pair-profile150"><option value="primary">첫째</option><option value="secondary">둘째</option></select></label><div class="kids-pair-scan-actions151"><button id="kids-pair-scan151" onclick="kidsPairScan150()">QR 읽기</button><label class="kids-pair-photo151">QR 사진 읽기 <input id="kids-pair-photo151" type="file" accept="image/*" onchange="kidsPairReadPhoto151(this.files[0])"></label></div><div id="kids-pair-camera151" hidden><p>태블릿 QR 전체가 보이게 가까이 대 주세요. 흔들리지 않게 잠시 기다려 주세요.</p><video id="kids-pair-video150" playsinline muted autoplay></video><button id="kids-pair-cancel151" onclick="kidsPairStop151(true)">카메라 닫기</button></div><button onclick="kidsPairApprove150()">가족 기기 승인</button><button onclick="kidsPairList150()">연결 기기 확인·해제</button><div id="kids-pair-list150"></div></div><label id="kids-backup-label150" hidden>첫 서버 저장 전 내려받은 백업 확인 <input id="kids-cloud-backup150" type="file" accept=".json,application/json"></label><p id="kids-pair-status150" role="status"></p></section>'}
function kidsPairStatus150(msg){const e=$('kids-pair-status150');if(e)e.textContent=msg}
// Keep the parent QR entry discoverable even before Google authentication.
function kidsPairParentReady153(){return kidsCloudActive148(kidsCloudSession)&&kidsCloudSession.provider==='firebase'&&!kidsCloudSession.familyUid}
function kidsPairEntry153(){
 if(!parentOnly()||kidsCloudBusy)return;
 if(typeof kidsFirebaseResumePending154==='function'&&kidsFirebaseResumePending154())return;
 const parent=kidsPairParentReady153(),active=kidsCloudActive148(kidsCloudSession),stored=typeof kidsAutoDevice==='function'?kidsAutoDevice():null;
 const id=parent?'kids-pair-scan151':active||stored&&stored.project!==kidsFirebaseProject148?'kids-pair-parent-guide153':kidsFirebasePreparation148?'kids-cloud-google148':'kids-cloud-google-prepare148';
 const target=$(id);if(target){target.scrollIntoView?.({behavior:'smooth',block:'center'});if(target.matches?.('button'))target.focus?.({preventScroll:true})}
}
function kidsPairRefresh150(){
 const connected=kidsCloudActive148(kidsCloudSession),parent=kidsPairParentReady153(),pending=typeof kidsFirebasePendingReady154==='function'&&kidsFirebasePendingReady154(),stored=typeof kidsAutoDevice==='function'?kidsAutoDevice():null;
 const child=$('kids-pair-child150'),admin=$('kids-pair-parent150'),label=$('kids-backup-label150'),guide=$('kids-pair-parent-guide153'),hint=$('kids-pair-parent-hint153'),jump=$('kids-pair-parent-login153');
 if(child)child.hidden=connected||pending;if(admin)admin.hidden=!parent;if(label)label.hidden=!parent;if(guide)guide.hidden=parent;
 const legacy=kidsCloudSession&&!kidsCloudIsFirebase148(kidsCloudSession)||stored&&stored.project!==kidsFirebaseProject148;
 if(hint)hint.textContent=legacy?'현재 이전 이메일 서버에 연결되어 있어 QR 승인 메뉴를 사용할 수 없어요. 기존 기록을 먼저 백업하고 직접 로그아웃한 뒤 부모 Google 계정으로 로그인하세요.':connected?'이 기기는 승인된 아이 학습 기기입니다. QR 승인은 부모 Google 계정으로 로그인한 휴대폰에서 해 주세요.':pending?'Google 로그인 완료 · 아래 버튼으로 QR 읽기를 계속하세요.':'부모 모드 PIN과 Google 계정은 다릅니다. 부모 휴대폰에서 Google 로그인하면 QR 읽기·사진 읽기·연결코드 입력이 나타납니다.';
 if(jump){jump.hidden=!!(legacy||connected);jump.textContent=pending?'로그인 완료 · QR 읽기 계속':'부모 Google 로그인으로 이동'}
 const entry=$('kids-pair-entry153');if(entry)entry.textContent=parent?'QR 읽기 메뉴로 이동':legacy||connected?'QR 연결 안내 보기':pending?'로그인 완료 · QR 읽기 계속':'부모 Google 로그인 후 QR 읽기';
 if(!parent&&kidsPairScanJob151)kidsPairStop151(false)
}
function kidsPairRef150(r,uid){return r.dbSdk.doc(r.db,'devicePairs',uid)}
function kidsPairDeviceRef150(r,family,uid){return r.dbSdk.doc(r.db,'families',family,'devices',uid)}
async function kidsPairCheckMember150(s){const r=kidsFirebaseRuntime148;if(!s.familyUid||r.auth.currentUser?.uid!==s.uid)throw Error('reauth');const d=await r.dbSdk.getDocFromServer(kidsPairDeviceRef150(r,s.familyUid,s.uid));if(!d.exists()||d.data().active!==true||d.data().profile!==s.profile)throw Error('reauth')}
function kidsPairGuard150(screen){if(!parentMode||$('kids-cloud-status')!==screen)throw Error('source changed')}
async function kidsPairStart150(){if(!parentOnly()||kidsCloudBusy||kidsAutoDevice()||kidsCloudSession)return;let screen=$('kids-cloud-status');kidsCloudBusy=true;try{kidsFirebaseGuard148();const r=await kidsFirebaseLoadSdk148();kidsPairGuard150(screen);if(r.auth.currentUser&&!r.auth.currentUser.isAnonymous)throw Error('parent session');if(!r.auth.currentUser){await r.authSdk.setPersistence(r.auth,r.authSdk.browserLocalPersistence);await r.authSdk.signInAnonymously(r.auth)}kidsPairGuard150(screen);const uid=r.auth.currentUser.uid,ref=kidsPairRef150(r,uid),sdk=r.dbSdk;if(kidsPairPending150?.uid===uid&&Date.now()<kidsPairPending150.until){kidsPairShow150(kidsPairPending150.code);return}const secret=kidsPairSecret150(),hash=await longtermDigest(secret);await sdk.setDoc(ref,{hash,createdAt:sdk.serverTimestamp(),status:'pending'});kidsPairGuard150(screen);kidsPairPending150={uid,code:kidsPairCode150(uid,secret),until:Date.now()+600000};kidsPairShow150(kidsPairPending150.code);kidsPairStatus150('부모 기기에서 10분 안에 승인해 주세요. 아직 기록은 전송하지 않았습니다.')}catch{kidsPairStatus150('코드를 만들지 못했습니다. 승인 대기 중이면 부모 승인 확인을 눌러 주세요.')}finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}}
function kidsPairShow150(code){const issued=$('kids-pair-issued150');if(issued)issued.hidden=false;const input=$('kids-pair-code150'),qr=$('kids-pair-qr150');if(input)input.value=code;if(qr&&typeof qrcode==='function'){const q=qrcode(0,'M');q.addData(code);q.make();qr.innerHTML=q.createSvgTag(8,32)}}
async function kidsPairCopy150(){const e=$('kids-pair-code150');if(!e?.value)return;try{await navigator.clipboard.writeText(e.value);kidsPairStatus150('코드 복사 완료')}catch{e.select();kidsPairStatus150('코드를 길게 눌러 복사하세요.')}}
function kidsPairParent150(){const s=kidsCloudSession,r=kidsFirebaseRuntime148;if(!kidsFirebaseActive148(s)||s.familyUid||!r.auth.currentUser||r.auth.currentUser.isAnonymous)throw Error('parent only');return {s,r}}
function kidsPairApprovalMessage155(e){
 const m=e?.message,code=e?.code;
 if(m==='invalid code')return '연결코드 형식이 올바르지 않아요. QR을 다시 읽어 주세요.';
 if(m==='parent only'||m==='source changed'||code==='unauthenticated')return '부모 로그인 또는 PIN 상태가 바뀌었어요. 부모 모드에서 다시 연결해 주세요.';
 if(m==='missing request')return '아이 기기의 연결 요청이 없어요. 태블릿에서 새 QR을 만들어 주세요.';
 if(m==='secret mismatch')return '현재 태블릿의 코드와 달라요. 최신 QR을 읽어 주세요.';
 if(m==='different approval')return '이미 다른 연결 상태입니다. 연결 기기 확인 또는 아이 기기에서 부모 승인 확인을 눌러 주세요.';
 if(code==='permission-denied')return '서버가 승인을 허용하지 않았어요. 부모 Google 계정 및 QR 생성 후 10분 이내인지 확인해 주세요.';
 if(['unavailable','deadline-exceeded','resource-exhausted'].includes(code)||e instanceof TypeError)return '인터넷 또는 서버 응답이 불안정해요. 먼저 연결 기기 확인에서 승인 여부를 확인해 주세요.';
 return '승인 결과를 확인하지 못했어요. 아이 기기에서 부모 승인 확인을 먼저 눌러 보세요.';
}
async function kidsPairApprove150(){
 if(!parentOnly()||kidsCloudBusy)return;const screen=$('kids-cloud-status');kidsCloudBusy=true;
 try{
  const {s,r}=kidsPairParent150(),p=kidsPairParse150($('kids-pair-input150').value),profile=$('kids-pair-profile150').value,hash=await longtermDigest(p.secret);
  if(!['primary','secondary'].includes(profile))throw Error('invalid profile');
  if(!confirm('이 기기에 가족 두 자녀 학습 기록 접근을 허용할까요? 기본 자녀: '+(profile==='primary'?'첫째':'둘째')))return;
  kidsPairGuard150(screen);const sdk=r.dbSdk,ref=kidsPairRef150(r,p.uid),dev=kidsPairDeviceRef150(r,s.uid,p.uid);
  const already=await sdk.runTransaction(r.db,async tx=>{
   const a=await tx.get(ref),b=await tx.get(dev);kidsPairGuard150(screen);
   if(kidsCloudSession!==s)throw Error('source changed');
   if(!a.exists())throw Error('missing request');
   const d=a.data();if(d.hash!==hash)throw Error('secret mismatch');
   // A retry after an uncertain response may only confirm the same existing
   // binding, never change the child's owner or profile.
   if(d.status==='approved'&&d.familyUid===s.uid&&d.profile===profile&&b.exists()&&b.data().active===true&&b.data().profile===profile)return true;
   if(b.exists()||d.status!=='pending')throw Error('different approval');
   tx.set(dev,{active:true,profile,approvedAt:sdk.serverTimestamp()});
   tx.set(ref,{...d,status:'approved',familyUid:s.uid,profile,approvedAt:sdk.serverTimestamp()});return false
  });
  kidsPairGuard150(screen);if(kidsCloudSession!==s)throw Error('source changed');$('kids-pair-input150').value='';
  kidsPairStatus150(already?'이미 승인 완료된 기기입니다 · 아이 기기에서 부모 승인 확인을 눌러 주세요.':'승인 완료 · 아이 기기에서 부모 승인 확인을 눌러 주세요.');
 }catch(e){kidsPairStatus150(kidsPairApprovalMessage155(e))}
 finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}
}
async function kidsPairFinish150(){if(!parentOnly()||kidsCloudBusy||kidsCloudSession||kidsAutoDevice())return;const screen=$('kids-cloud-status');kidsCloudBusy=true;try{const r=await kidsFirebaseLoadSdk148(),u=r.auth.currentUser;if(!u?.isAnonymous)throw Error('no request');const v=await r.dbSdk.getDocFromServer(kidsPairRef150(r,u.uid)),p=v.data();if(!v.exists()||p.status!=='approved')throw Error('pending');await kidsPairCheckMember150({uid:u.uid,familyUid:p.familyUid,profile:p.profile});kidsPairGuard150(screen);localStorage.setItem(kidsPairKey150+u.uid,JSON.stringify({familyUid:p.familyUid,profile:p.profile}));kidsFirebaseSubject148=null;const s=kidsFirebaseSession148();if(!s||!s.familyUid)throw Error('binding failed');kidsCloudSession=s;kidsPairPending150=null;kidsCloudStatus('기기 승인 완료 · 기록 비교부터 시작하세요.');kidsPairStatus150('승인 완료. 아직 기록 동기화는 시작하지 않았습니다.')}catch{kidsPairStatus150('아직 승인되지 않았거나 연결이 해제되었습니다.')}finally{kidsCloudBusy=false;kidsCloudStatus(kidsCloudMessage)}}
async function kidsPairList150(){
 if(!parentOnly()||kidsCloudBusy)return;const target=$('kids-pair-list150');
 try{
  const {s,r}=kidsPairParent150(),sdk=r.dbSdk,rows=await sdk.getDocsFromServer(sdk.collection(r.db,'families',s.uid,'devices'));
  if(!parentMode||$('kids-pair-list150')!==target||kidsCloudSession!==s)return;
  target.replaceChildren();const counts={primary:0,secondary:0};
  rows.forEach(d=>{if(d.data().active!==true||!['primary','secondary'].includes(d.data().profile))return;const profile=d.data().profile;counts[profile]++;const b=document.createElement('button');b.textContent=(profile==='primary'?'첫째':'둘째')+' 기기 · 연결 해제';b.onclick=()=>kidsPairRevoke150(d.id);target.append(b)});
  if(!counts.primary&&!counts.secondary)target.textContent='연결된 아이 기기가 없습니다.';
  if(typeof kids155RosterSet==='function'){
   let head;try{head=await kidsCloudTransport(s).head()}catch{}
   if(parentMode&&$('kids-pair-list150')===target&&kidsCloudSession===s)kids155RosterSet(s,counts,head)
  }
 }catch{kidsPairStatus150('기기 목록을 확인하지 못했습니다.')}
}
async function kidsPairRevoke150(uid){if(!parentOnly()||kidsCloudBusy||!confirm('이 기기의 서버 접근만 해제합니다. 기기 내 기록은 유지합니다.'))return;try{const {s,r}=kidsPairParent150();await r.dbSdk.deleteDoc(kidsPairDeviceRef150(r,s.uid,uid));kidsPairStatus150('기기 서버 접근 해제 완료');await kidsPairList150()}catch{kidsPairStatus150('연결 해제를 확인하지 못했습니다.')}}
// v0.151: actual QR decoding is local. Native detection is an acceleration,
// never a required dependency. An invalid QR cannot select or approve a device.
function kidsPairCodeFromQr151(raw){try{const parsed=kidsPairParse150(raw);return kidsPairCode150(parsed.uid,parsed.secret)}catch{return null}}
function kidsPairQrCanvas151(source,maxSize=1280){
 const w=source.videoWidth||source.naturalWidth||source.width,h=source.videoHeight||source.naturalHeight||source.height;
 if(!Number.isFinite(w)||!Number.isFinite(h)||w<16||h<16)return null;
 const scale=Math.min(1,maxSize/Math.max(w,h)),canvas=document.createElement('canvas');
 canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
 const context=canvas.getContext('2d',{willReadFrequently:true});if(!context)return null;context.drawImage(source,0,0,canvas.width,canvas.height);
 return {canvas,context};
}
function kidsPairDecodeSoftware151(source,maxSize=1280){
 if(typeof jsQR!=='function')return null;
 const frame=kidsPairQrCanvas151(source,maxSize);if(!frame)return null;
 const {canvas,context}=frame,image=context.getImageData(0,0,canvas.width,canvas.height);
 const result=jsQR(image.data,image.width,image.height,{inversionAttempts:'attemptBoth'});
 return kidsPairCodeFromQr151(result?.data);
}
function kidsPairPresentQr151(code,screen,session){
 const checked=kidsPairCodeFromQr151(code);if(!checked||!parentMode||$('kids-cloud-status')!==screen||kidsCloudSession!==session||!kidsCloudActive148(session))return false;
 const input=$('kids-pair-input150');if(!input)return false;input.value=checked;kidsPairStatus150('QR 인식 성공! 첫째 또는 둘째를 선택한 뒤 가족 기기 승인을 눌러 주세요.');return true
}
function kidsPairStop151(show=true,job=kidsPairScanJob151){
 if(!job)return;
 job.cancelled=true;job.stream?.getTracks().forEach(t=>t.stop());
 if(kidsPairScanJob151!==job)return;
 kidsPairScanJob151=null;kidsPairCamera150=null;
 if(job.video){job.video.pause();job.video.srcObject=null}
 if(job.panel)job.panel.hidden=true;if(job.button)job.button.disabled=false;
 if(show&&parentMode&&$('kids-cloud-status')===job.screen)kidsPairStatus150('카메라를 닫았습니다. QR 사진 또는 연결코드로도 연결할 수 있어요.')
}
async function kidsPairScan150(){
 if(!parentOnly()||kidsCloudBusy||kidsPairScanJob151)return;
 const screen=$('kids-cloud-status');let session;try{session=kidsPairParent150().s}catch{kidsPairStatus150('부모 Google 로그인이 필요합니다.');return}
 if(!navigator.mediaDevices?.getUserMedia){kidsPairStatus150('카메라를 사용할 수 없어요. QR 사진 읽기 또는 연결코드를 사용하세요.');return}
 const video=$('kids-pair-video150'),panel=$('kids-pair-camera151'),button=$('kids-pair-scan151');if(!video||!panel)return;
 const job={screen,session,video,panel,button,stream:null,cancelled:false};kidsPairScanJob151=job;if(button)button.disabled=true;panel.hidden=false;
 const current=()=>!job.cancelled&&kidsPairScanJob151===job&&parentMode&&!document.hidden&&$('kids-cloud-status')===screen&&kidsCloudSession===session;
 try{
  kidsPairStatus150('카메라 준비 중 · 후면 카메라를 사용합니다.');
  job.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});if(!current()){job.stream.getTracks().forEach(t=>t.stop());return}
  kidsPairCamera150=job.stream;video.srcObject=job.stream;
  const track=job.stream.getVideoTracks?.()[0];try{if(track?.getCapabilities?.().focusMode?.includes('continuous'))await track.applyConstraints({advanced:[{focusMode:'continuous'}]})}catch{}
  await video.play();if(!current())return;
  let detector=null;try{if(typeof BarcodeDetector==='function')detector=new BarcodeDetector({formats:['qr_code']})}catch{}
  kidsPairStatus150('QR 읽는 중 · QR 전체가 밝고 선명하게 보이도록 가까이 대 주세요.');
  const deadline=Date.now()+45000;
  while(current()&&Date.now()<deadline){
   if(video.readyState>=2&&video.videoWidth>0&&video.videoHeight>0){
    let code=null;
    if(detector){try{for(const row of await detector.detect(video)){code=kidsPairCodeFromQr151(row.rawValue);if(code)break}}catch{detector=null}}
    if(!code&&current()){try{code=kidsPairDecodeSoftware151(video,960)}catch{}}
    if(code&&current()&&kidsPairPresentQr151(code,screen,session))return;
   }
   await new Promise(r=>setTimeout(r,220))
  }
  if(current())kidsPairStatus150('QR을 읽지 못했어요. 화면 밝기를 높이거나 QR 사진 읽기를 이용하세요. 연결코드 입력도 가능합니다.')
 }catch(e){if(current())kidsPairStatus150(e?.name==='NotAllowedError'?'카메라 권한이 없어요. QR 사진 읽기 또는 연결코드를 사용하세요.':'카메라를 열지 못했어요. QR 사진 읽기 또는 연결코드를 사용하세요.')}
 finally{kidsPairStop151(false,job)}
}
async function kidsPairReadPhoto151(file){
 if(!file||!parentOnly()||kidsCloudBusy)return;const input=$('kids-pair-photo151');let session,bitmap=null,url=null;const screen=$('kids-cloud-status');
 try{
  session=kidsPairParent150().s;kidsPairStop151(false);
  if(file.size>15*1024*1024||!file.type.startsWith('image/'))throw Error('invalid image');
  kidsPairStatus150('사진에서 QR을 읽는 중입니다. 사진은 기기 밖으로 전송하지 않아요.');
  if(typeof createImageBitmap==='function'){try{bitmap=await createImageBitmap(file)}catch{}}
  if(!bitmap){url=URL.createObjectURL(file);const image=new Image();await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=url});bitmap=image}
  if(!$('kids-cloud-status')||$('kids-cloud-status')!==screen||kidsCloudSession!==session||!parentMode)return;
  let code=null;try{if(typeof BarcodeDetector==='function'){const d=new BarcodeDetector({formats:['qr_code']});for(const item of await d.detect(bitmap)){code=kidsPairCodeFromQr151(item.rawValue);if(code)break}}}catch{}
  if(!code)code=kidsPairDecodeSoftware151(bitmap,1800);
  if(!kidsPairPresentQr151(code,screen,session))kidsPairStatus150('배움탐험 연결 QR을 읽지 못했어요. QR 전체가 나온 밝은 사진 또는 연결코드를 사용하세요.')
 }catch{if(parentMode&&$('kids-cloud-status')===screen)kidsPairStatus150('사진을 읽지 못했어요. QR 전체가 나온 이미지 또는 연결코드를 사용하세요.')}
 finally{bitmap?.close?.();if(url)URL.revokeObjectURL(url);if(input&&$('kids-pair-photo151')===input)input.value=''}
}
if(typeof document!=='undefined'&&typeof document.addEventListener==='function')document.addEventListener('visibilitychange',()=>{if(document.hidden)kidsPairStop151(false)});
if(typeof window!=='undefined'&&typeof window.addEventListener==='function')window.addEventListener('pagehide',()=>kidsPairStop151(false));
