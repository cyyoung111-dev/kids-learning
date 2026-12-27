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
  voiceClickButton=b&&/^(speak\(|speakAllowanceLesson\(|readAnswerAudio\(|readAnswerExplanation\(|readEnglishReply\(|readMathPrinciple\(|preschoolReadChoices\(|preschoolListen86\(|placementReadPrompt85\(|placementAudio85\(|previewVoice\()/.test(handler)?b:null;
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
