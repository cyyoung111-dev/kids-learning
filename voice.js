// Device TTS selection. No app-side audio generation, voice upload, or paid API.
const voiceRates=[0.7,0.85,1,1.15];
function defaultVoicePrefs(){return {koVoice:'',enVoice:'',koRate:0.85,enRate:0.85}}
function validVoicePrefs(p){return !!p&&typeof p==='object'&&['koVoice','enVoice'].every(k=>typeof p[k]==='string'&&p[k].length<=300)&&['koRate','enRate'].every(k=>voiceRates.includes(p[k]))}
function voicePrefs(){return validVoicePrefs(state.config.voice)?state.config.voice:defaultVoicePrefs()}
function deviceVoices(){try{return typeof window==='undefined'?[]:Array.from(window.speechSynthesis?.getVoices?.()||[])}catch{return []}}
function voiceLang(v,lang){return String(v.lang||'').toLowerCase().split('-')[0]===lang.toLowerCase().split('-')[0]}
function voiceIdentifier(v){return typeof v.voiceURI==='string'&&v.voiceURI?v.voiceURI:String(v.name||'')}
function selectedVoice(voices,uri,lang){return uri?voices.find(v=>voiceLang(v,lang)&&voiceIdentifier(v)===uri)||null:null}
// One shared device-TTS controller. Same control + same utterance toggles STOP,
// not pause. A subsequent click creates a fresh utterance from the original text.
let activeSpeech=null,voiceClickButton=null,voiceClickEpoch=0;
function voicePlaybackActive(){return !!activeSpeech}
function markVoiceButton(button,on,oldTitle=null,oldLabel=null){
 if(!button||typeof button.setAttribute!=='function')return;
 button.setAttribute('aria-pressed',String(on));
 if(on&&button.dataset){button.dataset.ttsLabel=button.textContent;button.dataset.ttsAria=button.getAttribute('aria-label')||button.textContent;button.textContent='읽는 중 · 멈추기';button.setAttribute('aria-label',button.dataset.ttsAria)}
 else if(button.dataset?.ttsLabel){button.textContent=button.dataset.ttsLabel;button.setAttribute('aria-label',button.dataset.ttsAria);delete button.dataset.ttsLabel;delete button.dataset.ttsAria}
 if(on){button.setAttribute('data-tts-active','true');button.setAttribute('title','읽는 중 · 다시 누르면 멈춰요')}
 else{button.removeAttribute('data-tts-active');if(oldTitle===null)button.removeAttribute('title');else button.setAttribute('title',oldTitle)}
}
function clearSpeechSession(session){
 if(!session||activeSpeech!==session)return false;
 activeSpeech=null;markVoiceButton(session.button,false,session.oldTitle);return true
}
function stopSpeechPlayback(){
 const session=activeSpeech;if(session)clearSpeechSession(session);
 try{if(typeof window!=='undefined'&&window.speechSynthesis)window.speechSynthesis.cancel();return true}catch{return false}
}
if(typeof document.addEventListener==='function'){
 document.addEventListener('click',e=>{
  const b=e.target?.closest?.('button'),handler=b?.getAttribute?.('onclick')||'';
  voiceClickButton=b&&/^(speak\(|readStudyPrompt146\(|speakAllowanceLesson\(|readAnswerAudio\(|readAnswerExplanation\(|readEnglishReply\(|playPronunciationSample108\(|readMathPrinciple\(|preschoolReadPrompt134\(|preschoolReadChoices\(|preschoolListen86\(|placementReadPrompt85\(|placementAudio85\(|previewVoice\()/.test(handler)?b:null;
  const token=++voiceClickEpoch;setTimeout(()=>{if(voiceClickEpoch===token)voiceClickButton=null},0)
 },true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSpeechPlayback()});
}
if(typeof window!=='undefined')window.addEventListener?.('pagehide',()=>stopSpeechPlayback());
function speakWithPreferences(text,lang='ko-KR',prefs=voicePrefs()){
 if(typeof window==='undefined'||!window.speechSynthesis||typeof window.SpeechSynthesisUtterance!=='function'){alert('이 기기는 음성 출력을 지원하지 않습니다.');return false}
 const type=lang.toLowerCase().startsWith('en')?'en':'ko',key=JSON.stringify([String(text),lang,prefs[type+'Voice'],prefs[type+'Rate']]),button=voiceClickButton;
 if(activeSpeech&&activeSpeech.key===key&&activeSpeech.button===button){
  const stopped=stopSpeechPlayback();if(!stopped)alert('음성을 멈출 수 없습니다. 기기 음성 설정을 확인하세요.');return stopped
 }
 // Clear before cancel: late end/error from a prior request cannot clear the
 // new playback's button or state.
 if(!stopSpeechPlayback()){alert('이전 음성을 멈출 수 없습니다. 기기 음성 설정을 확인하세요.');return false}let session;
 try{const utterance=new window.SpeechSynthesisUtterance(String(text)),v=selectedVoice(deviceVoices(),prefs[type+'Voice'],lang);
  utterance.lang=v?.lang||lang;utterance.rate=prefs[type+'Rate'];if(v)utterance.voice=v;
  session={utterance,key,button,oldTitle:button?.getAttribute?.('title')??null};activeSpeech=session;markVoiceButton(button,true);
  utterance.onend=()=>clearSpeechSession(session);
  utterance.onerror=()=>{if(clearSpeechSession(session))session.onError94?.()};
  window.speechSynthesis.speak(utterance);return true
 }catch{if(session)clearSpeechSession(session);alert('음성 출력을 시작할 수 없습니다. 기기 음성 설정을 확인하세요.');return false}
}
function addVoiceOption(select,value,label){const opt=document.createElement('option');opt.value=value;opt.textContent=label;select.appendChild(opt)}
function populateVoiceSelect(id,lang,desired){
 const el=$(id);if(!el)return;
 const voices=deviceVoices().filter(v=>voiceLang(v,lang)&&voiceIdentifier(v)).sort((a,b)=>Number(!!b.default)-Number(!!a.default)||String(a.name).localeCompare(String(b.name)));
 el.replaceChildren();addVoiceOption(el,'','기기 기본 목소리');
 const used=new Set();for(const v of voices){const id=voiceIdentifier(v);if(id.length>300||used.has(id))continue;used.add(id);addVoiceOption(el,id,String(v.name)+' ('+v.lang+')'+(v.localService?' · 기기 음성':''))}
 if(desired&&!used.has(desired))addVoiceOption(el,desired,'저장된 목소리 (현재 기기에서 미지원·기본 대체)');
 el.value=desired||'';return voices.length;
}
function readVoiceForm(){return {koVoice:$('voice-ko').value,enVoice:$('voice-en').value,koRate:Number($('voice-ko-rate').value),enRate:Number($('voice-en-rate').value)}}
function refreshVoiceOptions(){
 if(!document.getElementById('voice-ko')||!parentMode)return;
 const p=readVoiceForm();const ko=populateVoiceSelect('voice-ko','ko',p.koVoice),en=populateVoiceSelect('voice-en','en',p.enVoice);
 $('voice-info').textContent='이 기기에서 찾은 목소리: 한국어 '+ko+'개 · 영어 '+en+'개. 목록이 비어 있으면 기기 기본 음성으로 읽어요. 기기에서 추가 음성을 설치하면 목록이 갱신될 수 있습니다.';
}
function voiceControls(){
 if(!parentOnly())return;markMainMenu("parent-voice-nav");stopVoice();current=null;draftReset();
 const p=voicePrefs(),rates=voiceRates.map(v=>'<option value="'+v+'">'+({0.7:'아주 천천히',0.85:'천천히',1:'기본 속도',1.15:'조금 빠르게'}[v])+'</option>').join('');
 $('app').innerHTML='<section><h2>읽어주는 목소리</h2><p class="muted">이 기기가 제공하는 음성을 사용합니다. 기기마다 목록이 다르고 일부 목소리는 인터넷을 사용할 수 있어요. 별도 유료 음성 서비스는 연결하지 않았습니다.</p><p id="voice-info" aria-live="polite"></p><h3>한국어</h3><label>한국어 목소리 <select id="voice-ko"></select></label><label>한국어 속도 <select id="voice-ko-rate">'+rates+'</select></label><button onclick="previewVoice(\'ko-KR\')">한국어 미리 듣기</button><h3>영어</h3><label>영어 목소리 <select id="voice-en"></select></label><label>영어 속도 <select id="voice-en-rate">'+rates+'</select></label><button onclick="previewVoice(\'en-US\')">영어 미리 듣기</button><button onclick="saveVoiceSettings()">음성 설정 저장</button><button onclick="defaultVoiceForm()">기본값으로</button><p id="voice-feedback" aria-live="polite"></p></section>';
 // Draft is separate from actual saved voice config, including unavailable voices.
 const pending=readDraft(activeProfile,'voice-config')||{};
 populateVoiceSelect('voice-ko','ko',typeof pending['voice-ko']==='string'?pending['voice-ko']:p.koVoice);
 populateVoiceSelect('voice-en','en',typeof pending['voice-en']==='string'?pending['voice-en']:p.enVoice);
 $('voice-ko-rate').value=String(p.koRate);$('voice-en-rate').value=String(p.enRate);
 draftBind({key:'voice-config',ids:['voice-ko','voice-en','voice-ko-rate','voice-en-rate']});refreshVoiceOptions()
}
function previewVoice(lang){if(!parentOnly())return;const p=readVoiceForm();if(!validVoicePrefs(p))return;
 const text=lang==='en-US'?'Hello! Ready for an adventure? Let us learn together.':'안녕하세요! 오늘도 즐겁게 배움탐험을 시작해 볼까요?';
 if(speakWithPreferences(text,lang,p))$('voice-feedback').textContent=voicePlaybackActive()?'선택한 목소리와 속도로 읽고 있어요. 다시 누르면 멈춰요.':'읽기를 멈췄어요. 다시 누르면 처음부터 읽어요.';
}
function saveVoiceSettings(){
 if(!parentOnly()||holdLearning())return;const p=readVoiceForm();if(!validVoicePrefs(p)){$('voice-feedback').textContent='목소리와 속도 값을 확인하세요.';return}
 state.config.voice=p;if(save()){draftClear('voice-config');$('voice-feedback').textContent='이 자녀의 음성 설정을 저장했어요.'}
}
function defaultVoiceForm(){
 if(!parentOnly())return;const p=defaultVoicePrefs();$('voice-ko').value='';$('voice-en').value='';$('voice-ko-rate').value=String(p.koRate);$('voice-en-rate').value=String(p.enRate);draftSaveId('voice-ko');$('voice-feedback').textContent='기본값으로 바꿨어요. 저장하면 적용됩니다.';
}
if(typeof window!=='undefined'&&window.speechSynthesis?.addEventListener)window.speechSynthesis.addEventListener('voiceschanged',refreshVoiceOptions);

// v108: private, optional listen-and-compare practice after English grading.
// A short recording lives only in the current page's memory. No upload,
// durable storage, scoring, adaptive feedback, or report entry is performed.
let pronunciation108=null,pronunciationEpoch108=0;
function pronunciationTarget108(q){
 if(!q?.attemptSaved||!['듣기 이해','읽기 이해','표현 연습'].includes(q.englishSkill)||![16,19,20].includes(q.englishBank))return '';
 const phrase=q.englishBank===20?q.answer:q.audio;
 return typeof phrase==='string'&&phrase.length<=300&&/[A-Za-z]/.test(phrase)?phrase:'';
}
function pronunciationSupported108(){
 return typeof window!=='undefined'&&typeof window.MediaRecorder==='function'&&typeof navigator!=='undefined'&&typeof navigator.mediaDevices?.getUserMedia==='function'&&typeof URL!=='undefined'&&typeof URL.createObjectURL==='function';
}
// Short phrases retain their original time. Read-aloud practice allows
// a slower pace for longer passages without storing or uploading audio.
function readingRecordSeconds114(passage){const n=Array.from(String(passage||'').replace(/\s/g,'')).length;return n<=100?45:n<=190?90:120}
function pronunciationContext108(){
 if(typeof parentMode!=='undefined'&&parentMode)return null;
 const target=pronunciationTarget108(current);if(target)return {identity:current,target,kind:'study',lang:'en-US',seconds:15};
 if(current?.readingSkill&&typeof current.q==='string'&&current.q.includes('\n')&&typeof isVerifiedReadingSource==='function'&&isVerifiedReadingSource(current)){
  const passage=current.q.slice(0,current.q.lastIndexOf('\n'));if(passage&&passage.length<=1200)return {identity:current,target:passage,kind:'reading',lang:'ko-KR',seconds:readingRecordSeconds114(passage),graded:!!current.attemptSaved};
 }
 if(typeof preschoolSession!=='undefined'&&preschoolSession?.answered&&typeof preschoolCurrent==='function'){
  const q=preschoolCurrent();if(q?.category==='english'&&q.audioLang93!=='ko-KR'&&typeof q.audio==='string'&&q.audio.length<=300&&/[A-Za-z]/.test(q.audio))return {identity:preschoolSession,target:q.audio,kind:'preschool',lang:'en-US',seconds:15};
 }
 return null;
}
function pronunciationPanel108(){
 const panel=$('pronunciation108');return panel&&pronunciationContext108()?panel:null;
}
function pronunciationOpen108(panel){return !!panel&&(panel.tagName!=='DETAILS'||panel.open)}
function pronunciationStatus108(message){const e=$('pronunciation-status108');if(e)e.textContent=message}
function pronunciationSync108(){
 const panel=pronunciationPanel108();if(!panel)return;
 const s=pronunciation108,e=$('pronunciation-record108'),sample=$('pronunciation-sample108'),slow=$('pronunciation-slow108'),play=$('pronunciation-play108'),del=$('pronunciation-delete108');
 const busy=!!s&&(s.phase==='pending'||s.phase==='recording'||s.phase==='stopping');
 if(e){e.disabled=!pronunciationSupported108()||s?.phase==='pending'||s?.phase==='stopping';e.textContent=s?.phase==='recording'?'⏹ 녹음 끝내기':s?.phase==='pending'?'마이크 권한 확인 중…':s?.phase==='stopping'?'녹음 정리 중…':s?.url?'🎙 다시 녹음':'🎙 녹음 시작'}
 if(sample)sample.disabled=busy;if(slow)slow.disabled=busy;
 if(play){play.disabled=!s?.url||busy;play.textContent=s?.playing?'⏹ 내 목소리 멈추기':'▶ 내 목소리 듣기'}
 if(del)del.disabled=!s||s.phase==='stopping';
}
function pronunciationStopTracks108(stream){for(const track of stream?.getTracks?.()||[])try{track.stop()}catch{}}
function pronunciationStopPlayback108(){
 const s=pronunciation108,a=$('pronunciation-audio108');
 if(a?.pause)try{a.pause();a.currentTime=0}catch{}
 if(s){s.playing=false;s.playToken=(s.playToken||0)+1}pronunciationSync108();
}
function stopPronunciationPractice108(){
 // Clear identity first: late permission grant / recorder events cannot
 // reattach a recording to a different child, question, or screen.
 const s=pronunciation108;pronunciation108=null;pronunciationEpoch108++;
 if(s?.timer)clearTimeout(s.timer);s?.observer?.disconnect?.();
 const a=$('pronunciation-audio108');if(a?.pause)try{a.pause();a.removeAttribute('src');a.load?.()}catch{}
 if(s?.recorder&&s.recorder.state!=='inactive')try{s.recorder.stop()}catch{}
 pronunciationStopTracks108(s?.stream);
 if(s?.url)try{URL.revokeObjectURL(s.url)}catch{}
 if(s&&pronunciationPanel108())pronunciationStatus108('녹음을 종료하고 삭제했어요. 언제든 다시 녹음할 수 있습니다.');pronunciationSync108();
}
function pronunciationBeforeTts108(){
 const s=pronunciation108;if(!s)return;
 if(['pending','recording','stopping'].includes(s.phase)){stopPronunciationPractice108();pronunciationStatus108('다른 음성 재생을 위해 녹음을 취소했어요. 다시 녹음할 수 있어요.')}
 else pronunciationStopPlayback108();
}
function configurePronunciationPanel108(section,ctx,feedback){
 const reading=ctx.kind==='reading',mode=reading?(ctx.graded?'explain':'read'):ctx.kind;
 if(section.dataset?.practiceMode===mode){pronunciationSync108();return}
 if(section.dataset)section.dataset.practiceMode=mode;
 const title=reading?(ctx.graded?'📖 내 말로 설명하고 들어보기':'📖 지문 읽고 내 목소리 듣기'):'🎧 발음 비교 연습';
 $('pronunciation-title108').textContent=title;section.setAttribute('aria-label',title);
 $('pronunciation-help108').textContent=(reading?(ctx.graded?'글에서 알아낸 내용을 내 말로 설명하고 녹음을 들어 보세요.':'지문을 천천히 소리 내어 읽고 내 목소리를 들어 보세요. 낭독은 답 제출과 별개예요.'):'예시를 듣고 따라 말한 다음 내 목소리와 비교해 보세요. 처음·끝 소리와 문장의 리듬도 들어 보세요.')+(reading?' 최대 '+ctx.seconds+'초까지 녹음할 수 있어요.':'')+' 녹음은 지금 화면에만 남고, 문제를 채점하거나 나가면 삭제됩니다. 서버와 부모 리포트로 보내지 않아요.';
 const target=$('pronunciation-target108');target.lang=ctx.lang;target.textContent=ctx.target;target.tabIndex=reading?0:-1;if(reading)target.setAttribute('aria-label','읽을 지문');else target.removeAttribute('aria-label');
 $('pronunciation-sample108').textContent=reading?'🔊 지문 듣기':'🔊 예시 발음 듣기';
 if(ctx.kind==='preschool'){const screen=feedback.closest?.('.study-screen');if(screen?.append)screen.append(section);else feedback.after(section)}
 else if(reading&&!ctx.graded){const passage=$('q');if(passage?.after)passage.after(section);else feedback.after(section)}
 else feedback.after(section);
 if(section.open)section.open=false;
 pronunciationStatus108(pronunciationSupported108()?'녹음 버튼을 누르면 마이크 사용을 요청합니다.':'이 기기는 녹음 기능을 지원하지 않아요. 예시를 듣고 직접 소리 내어 말해 보세요.');pronunciationSync108();
}
function renderPronunciationPractice108(){
 const ctx=pronunciationContext108(),target=ctx?.target,feedback=$(ctx?.kind==='preschool'?'pre-feedback':'feedback');
 if(!target||!feedback||typeof feedback.after!=='function'||typeof document.createElement!=='function')return;
 const existing=$('pronunciation108');if(existing){configurePronunciationPanel108(existing,ctx,feedback);return}
 const section=document.createElement('details');section.id='pronunciation108';section.className='pronunciation-practice108';
 section.innerHTML='<summary><span id="pronunciation-title108">🎧 발음 비교 연습</span> <small id="pronunciation-optional126">선택 · 채점하지 않아요</small><span id="pronunciation-close126" hidden>✕ 닫기</span></summary><div class="pronunciation-body126"><p id="pronunciation-help108" class="muted"></p><p id="pronunciation-target108"></p><div class="pronunciation-buttons108"><button type="button" id="pronunciation-sample108" onclick="playPronunciationSample108()">🔊 예시 발음 듣기</button><button type="button" id="pronunciation-slow108" onclick="playPronunciationSample108(true)">🐢 천천히 듣기</button><button type="button" id="pronunciation-record108" onclick="togglePronunciationRecording108()">🎙 녹음 시작</button><button type="button" id="pronunciation-play108" onclick="playPronunciationRecording108()" disabled>▶ 내 목소리 듣기</button><button type="button" id="pronunciation-delete108" onclick="deletePronunciationRecording108()" disabled>녹음 지우기</button></div><p id="pronunciation-status108" class="muted" role="status" aria-live="polite"></p><audio id="pronunciation-audio108" preload="none" hidden></audio></div>';
 feedback.after(section);
 section.addEventListener('toggle',()=>{const focus=section.open&&['read','explain'].includes(section.dataset.practiceMode),close=$('pronunciation-close126');if(close)close.hidden=!focus;if(focus){section.setAttribute('role','dialog');section.setAttribute('aria-modal','true');section.querySelector('summary')?.focus({preventScroll:true})}else{section.removeAttribute('role');section.removeAttribute('aria-modal')}if(!section.open&&pronunciation108){stopPronunciationPractice108();pronunciationStatus108('연습을 닫아 녹음을 삭제했어요. 다시 녹음할 수 있어요.')}});section.addEventListener('keydown',e=>{if(!section.open||!['read','explain'].includes(section.dataset.practiceMode))return;if(e.key==='Escape'){e.preventDefault();section.open=false;section.querySelector('summary')?.focus();return}if(e.key==='Tab'){const items=[...section.querySelectorAll('summary,button:not(:disabled),[tabindex="0"]')].filter(x=>!x.hidden&&x.getClientRects().length),first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}});configurePronunciationPanel108(section,ctx,feedback);
}
function playPronunciationSample108(slow=false){
 const ctx=pronunciationContext108(),target=ctx?.target;if(!target||!pronunciationOpen108(pronunciationPanel108())||['pending','recording','stopping'].includes(pronunciation108?.phase))return false;
 pronunciationStopPlayback108();if(slow){stopRecognition();return speakWithPreferences(target,ctx.lang,{...voicePrefs(),[ctx.lang==='ko-KR'?'koRate':'enRate']:0.7})}return speak(target,ctx.lang)
}
async function togglePronunciationRecording108(){
 const ctx=pronunciationContext108(),target=ctx?.target;if(!target||!pronunciationOpen108(pronunciationPanel108())||!pronunciationSupported108())return false;
 const old=pronunciation108;if(old?.phase==='recording'){finishPronunciationRecording108(old);return true}
 if(old&&['pending','stopping'].includes(old.phase))return false;
 stopPronunciationPractice108();stopRecognition();stopSpeechPlayback();
 const s={epoch:++pronunciationEpoch108,question:ctx.identity,kind:ctx.kind,seconds:ctx.seconds,profile:activeProfile,panel:pronunciationPanel108(),phase:'pending',stream:null,recorder:null,chunks:[],bytes:0,timer:null,url:null,playing:false,playToken:0,observer:null};pronunciation108=s;
 const valid=()=>pronunciation108===s&&s.epoch===pronunciationEpoch108&&pronunciationContext108()?.identity===s.question&&activeProfile===s.profile&&pronunciationPanel108()===s.panel&&pronunciationOpen108(s.panel);
 if(typeof MutationObserver==='function'&&$('app')){s.observer=new MutationObserver(()=>{if(pronunciation108===s&&!valid())stopPronunciationPractice108()});s.observer.observe($('app'),{childList:true,subtree:true})}
 pronunciationStatus108('마이크 사용 권한을 확인해 주세요.');pronunciationSync108();
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
  if(!valid()){pronunciationStopTracks108(stream);return false}
  s.stream=stream;
  // Prefer a bounded speech bitrate for longer readings, while retaining a
  // compatible default on engines that reject this optional setting.
  if(ctx.kind==='reading'&&ctx.seconds>45){
   try{s.recorder=new window.MediaRecorder(stream,{audioBitsPerSecond:64000})}
   catch(e){if(!['TypeError','NotSupportedError'].includes(e?.name))throw e;s.recorder=new window.MediaRecorder(stream)}
  }else s.recorder=new window.MediaRecorder(stream);
  const r=s.recorder;
  r.ondataavailable=e=>{
   if(!valid()||!e.data?.size)return;
   // Finish before the hard cap, leaving headroom for the recorder's final
   // chunk. Never retain a malformed prefix or data in excess of the cap.
   if(s.bytes+e.data.size>2*1024*1024){stopPronunciationPractice108();pronunciationStatus108('녹음 크기가 너무 커졌어요. 짧게 다시 시도해 주세요.');return}
   s.bytes+=e.data.size;s.chunks.push(e.data);
   if(s.kind==='reading'&&s.seconds>45&&s.phase==='recording'&&s.bytes>=1792*1024){
    s.limited=true;finishPronunciationRecording108(s)
   }
  };
  r.onerror=()=>{if(valid()){stopPronunciationPractice108();pronunciationStatus108('녹음을 완료하지 못했어요. 마이크를 확인하고 다시 시도해 주세요.')}};
  r.onstop=()=>{
   pronunciationStopTracks108(stream);if(s.timer)clearTimeout(s.timer);s.timer=null;
   if(!valid())return;
   if(!s.chunks.length){stopPronunciationPractice108();pronunciationStatus108('녹음된 소리가 없어요. 다시 말해 보세요.');return}
   try{const blob=new Blob(s.chunks,{type:r.mimeType||s.chunks[0].type||'audio/webm'});s.chunks=[];s.url=URL.createObjectURL(blob);s.phase='ready';const audio=$('pronunciation-audio108');audio.src=s.url;audio.onended=()=>{if(pronunciation108===s){s.playing=false;pronunciationSync108()}};audio.onerror=()=>{if(pronunciation108===s){pronunciationStopPlayback108();pronunciationStatus108('이 기기에서 녹음을 재생할 수 없어요. 다시 시도해 보세요.')}};pronunciationStatus108(s.limited?'용량 제한에 가까워 여기까지 녹음을 마쳤어요. 내 목소리를 들어 보세요.':s.kind==='reading'?'녹음했어요. 내 목소리를 듣고 내용이 잘 전달되는지 확인해 보세요.':'녹음했어요. 예시 발음과 내 목소리를 번갈아 들어 보세요.');pronunciationSync108()}
   catch{stopPronunciationPractice108();pronunciationStatus108('녹음 파일을 만들지 못했어요. 다시 시도해 주세요.')}
  };
  r.start(500);s.phase='recording';s.timer=setTimeout(()=>{if(valid()&&s.phase==='recording')finishPronunciationRecording108(s)},s.seconds*1000);
  pronunciationStatus108('녹음 중이에요. '+s.seconds+'초 이내에 소리 내어 말하고 끝내기 버튼을 눌러요.');pronunciationSync108();return true
 }catch(e){if(valid()){stopPronunciationPractice108();pronunciationStatus108(e?.name==='NotAllowedError'?'마이크 권한이 허용되지 않았어요. 예시 듣기는 계속 사용할 수 있어요.':'마이크를 사용할 수 없어요. 기기 설정을 확인해 주세요.')}else pronunciationStopTracks108(s.stream);return false}
}
function finishPronunciationRecording108(s){
 if(pronunciation108!==s||s.phase!=='recording')return false;s.phase='stopping';if(s.timer)clearTimeout(s.timer);s.timer=null;
 pronunciationStatus108('녹음을 정리 중이에요.');pronunciationSync108();
 try{s.recorder.stop();pronunciationStopTracks108(s.stream)}catch{stopPronunciationPractice108();pronunciationStatus108('녹음을 완료하지 못했어요. 다시 시도해 주세요.');return false}
 // Bound a missing stop event as well; tracks are released by onstop or the discard timeout.
 s.timer=setTimeout(()=>{if(pronunciation108===s&&s.phase==='stopping'){stopPronunciationPractice108();pronunciationStatus108('녹음을 정리하지 못했어요. 다시 시도해 주세요.')}},3000);return true
}
async function playPronunciationRecording108(){
 const s=pronunciation108,a=$('pronunciation-audio108');if(!s?.url||s.phase!=='ready'||!a||!pronunciationOpen108(pronunciationPanel108()))return false;
 if(s.playing){pronunciationStopPlayback108();return true}
 stopSpeechPlayback();const token=++s.playToken;s.playing=true;pronunciationSync108();try{a.currentTime=0;await a.play();if(pronunciation108!==s){a.pause();return false}return s.playToken===token&&s.playing}catch{if(pronunciation108===s&&s.playToken===token){s.playing=false;pronunciationStatus108('녹음 재생을 시작하지 못했어요. 다시 눌러 주세요.');pronunciationSync108()}return false}
}
function deletePronunciationRecording108(){stopPronunciationPractice108();pronunciationStatus108('녹음을 삭제했어요. 다시 녹음할 수 있습니다.')}
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPronunciationPractice108()});
if(typeof window!=='undefined')window.addEventListener?.('pagehide',()=>stopPronunciationPractice108());

// v127: optional spoken reasoning and family conversation drafts, not answers.
// Speech only adds editable text. Neither recognition nor draft save submits it.
function noteVoiceControls127(id,label){
 return '<div class="note-voice127"><button type="button" id="'+id+'-voice127" aria-pressed="false" aria-controls="'+id+'" onclick="dictateNote127(\''+id+'\')">🎙 '+label+'</button><p id="'+id+'-status127" role="status" aria-live="polite" hidden></p></div>';
}
function dictateNote127(id){
 if(!['work-note','family-child91','family-together91'].includes(id)||parentMode||storageBlocked||archiveBootPending)return false;
 const field=$(id),button=$(id+'-voice127'),status=$(id+'-status127'),group=draftGroups.find(g=>g.ids.includes(id)),profile=activeProfile,q=current;
 if(!field||!button||!status||!group||field.readOnly||field.disabled||button.disabled||id==='work-note'&&(!q||q.attemptSaved))return false;
 const say=message=>{status.hidden=!message;status.textContent=message};
 if(button.getAttribute('aria-pressed')==='true'){stopRecognition();button.setAttribute('aria-pressed','false');say('말하기를 멈췄어요. 작성한 내용은 그대로예요.');return true}
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!R){say('이 기기는 음성 인식을 지원하지 않아요. 자판으로 적어 주세요.');return false}
 stopPronunciationPractice108();stopSpeechPlayback();stopRecognition();let r;try{r=new R()}catch{say('마이크를 사용할 수 없어요. 자판으로 적어 주세요.');return false}
 activeRecognition=r;r.lang='ko-KR';r.interimResults=false;r.continuous=false;
 const sameField=()=>activeProfile===profile&&!parentMode&&!storageBlocked&&$(id)===field&&$(id+'-voice127')===button&&draftGroups.includes(group)&&!field.readOnly&&!field.disabled&&!button.disabled&&(id!=='work-note'||current===q&&!q.attemptSaved);
 const valid=()=>activeRecognition===r&&sameField();
 const finish=()=>{if(activeRecognition===r)activeRecognition=null;if($(id+'-voice127')===button)button.setAttribute('aria-pressed','false')};
 r.onresult=e=>{
  if(!valid())return;
  const spoken=String(e.results?.[0]?.[0]?.transcript||'').trim();if(!spoken){finish();say('말을 알아듣지 못했어요. 다시 말하거나 자판으로 적어 주세요.');return}
  const next=field.value+(field.value&&!/\s$/.test(field.value)?' ':'')+spoken;
  const limit=field.maxLength>0?field.maxLength:500;
  if(next.length>limit){finish();say('입력 길이 '+limit+'자를 넘었어요. 기존 글은 그대로예요.');return}
  field.value=next;const saved=draftSaveId(id)===true;finish();
  say(saved?'말한 내용을 넣었어요. 수정하고 직접 저장해 주세요.':'말한 내용은 이 화면에 남았지만 임시저장에 실패했어요. 내용을 확인해 주세요.');
 };
 r.onerror=()=>{if(valid()){finish();say('음성 인식에 실패했어요. 기존 글은 그대로예요. 다시 말하거나 자판으로 적어 주세요.')}};
 r.onend=()=>{if(valid()){finish();say('말하기가 끝났어요. 다시 말하거나 자판으로 적어 주세요.')}else finish()};
 try{r.start();button.setAttribute('aria-pressed','true');say('듣는 중이에요. 생각을 말해 주세요. 다시 누르면 멈춰요.');return true}catch{finish();say('마이크를 사용할 수 없어요. 자판으로 적어 주세요.');return false}
}
