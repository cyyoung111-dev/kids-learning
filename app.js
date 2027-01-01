
const $=id=>document.getElementById(id), today=()=>learningDayKst144();function learningDayKst144(d=new Date()){return new Date(d.getTime()+9*3600000).toISOString().slice(0,10)};let parentMode=false;let activeProfile='primary';try{activeProfile=localStorage.getItem('learning-active-profile')==='secondary'?'secondary':'primary'}catch{};let archiveBootPending=typeof archiveNeedsBoot==='function'&&archiveNeedsBoot();let state=archiveBootPending?freshProfile():loadProfile(activeProfile);let saveFailed=false;function save(quiet=false){try{persistProfile(activeProfile,state);saveFailed=false;return true}catch{saveFailed=true;if(!quiet)alert('기록 저장 실패: 다른 탭에서 변경했거나 저장 공간이 부족할 수 있습니다. 현재 기록을 백업하고 새로고침하세요.');return false}}function holdLearning(){if(archiveBootPending||typeof archiveManualBusy==="boolean"&&(archiveManualBusy||archiveRestoreBusy)){alert("학습 기록을 확인하고 있어요. 잠시 후 다시 시도해 주세요.");return true}if(draftConflict())return true;if(!saveFailed&&!storageBlocked)return false;alert('저장이 확인되지 않아 학습 기록 변경을 중단했습니다. 부모 설정에서 백업을 확인해 주세요.');return true}let date=today(),month=new Date(date+'T12:00:00'),subject='문해력',current=null,reviewSession=null;function grade(d){let x=new Date(d+'T12:00:00');return 1+x.getFullYear()-(state.config.entryYear??(activeProfile==='secondary'?2028:2025))-(x.getMonth()<2?1:0)}$('grade').textContent=`${activeProfile==='primary'?'첫째':'둘째'} · ${grade(today())<1?'입학 전':grade(today())>6?'초등 과정 종료':'초등 '+grade(today())+'학년'} · ${appBuildLabel()}`;state.config.difficulty ||= "auto"; state.config.friday ??= 15; state.config.sunday ??= 15; const subjects=['문해력','수학','영어'];function hash(s){return [...s].reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,7)}function allocate(n,readingCap=factualPool(grade(date)).length,englishCap=english.length+englishExtra.length){let weights=[.24,.4,.36],caps=[readingCap,60,englishCap],t=weights.map((w,i)=>Math.min(caps[i],Math.floor(n*w)));while(t.reduce((a,b)=>a+b,0)<n){let i=[0,1,2].filter(i=>t[i]<caps[i]).sort((a,b)=>(n*weights[b]-t[b])-(n*weights[a]-t[a]))[0];if(i===undefined)break;t[i]++}return t}function levelDecision(s='수학',before=date){
 const manual=s==='수학'?(state.config.difficulty||'auto'):state.config.levels?.[s]||'auto';
 if(manual!=='auto')return {level:Number(manual),reason:'manual',n:0,correct:0,days:0};
 const g=diagnosticGrade(grade(before)),dx=state.diagnostic,usable=validDiagnostic(dx)&&dx.grade===g&&dx.day<=before;
 const rows=Object.entries(state.records).filter(([d,r])=>d<before&&(!usable||d>dx.day)&&diagnosticGrade(r.grade??grade(d))===g).sort(([a],[b])=>a.localeCompare(b)).flatMap(([d,r])=>Object.entries(r.answers||{}).filter(([k,v])=>k.startsWith(s+':')&&adaptiveEligible82(r.questions?.[k],v,s)).sort(([a],[b])=>Number(a.split(':')[1])-Number(b.split(':')[1])).map(([k,v])=>{const q=r.questions?.[k];const level=[0,1,2].includes(q?.level)?q.level:[0,1,2].includes(q?.readingTier)?q.readingTier:frozenPlanLevel(r,s);return {day:d,ok:v.first,level}})).slice(-30);
 const n=rows.length,correct=rows.filter(r=>r.ok).length,days=new Set(rows.map(r=>r.day)).size;
 // Weight actual known difficulty; unknown legacy items remain visible
 // but are never sufficient evidence for promotion to 응용.
 const weight=r=>1+(r.level===1?0.5:r.level===2?1:0),weightedRate=n?rows.reduce((a,r)=>a+(r.ok?weight(r):0),0)/rows.reduce((a,r)=>a+weight(r),0):null;
 const standard=rows.filter(r=>r.level===1||r.level===2),standardCorrect=standard.filter(r=>r.ok).length,standardDays=new Set(standard.map(r=>r.day)).size;
 const reason=n>=10?'recent':usable?'diagnostic':'default',level=n<10?(usable?diagnosticLevel82(dx,s):1):weightedRate<.6?0:days>=3&&weightedRate>=.85&&standard.length>=10&&standardDays>=3&&standardCorrect/standard.length>=.85?2:1;
 return {level,reason,n,correct,days,weightedRate,standardN:standard.length,standardCorrect,standardDays}
}
function chooseLevel(s='수학',before=date){return levelDecision(s,before).level}
function buildLearningPlan(day){
 let dow=new Date(day+'T12:00:00').getDay(),n=state.config.days?.[dow]??(dow===0?(state.config.sunday??15):dow===5?(state.config.friday??15):dow===6?(state.config.weekend??20):(state.config.weekday??25));
 const g=grade(day),levels=Object.fromEntries(subjects.map(s=>[s,chooseLevel(s,day)])),p={version:28,dailyExposure144:true,mathVariants124:true,readingExtension109:true,readingExtension111:true,readingGuided112:true,readingDeep113:true,readingExtension115:true,readingExtension117:true,grade:g,level:levels['수학'],levels,targets:allocate(n,readingPool93(g,levels['문해력']).length,english90Pool(g).length),answers:{},questions:{}};
 const reading=readingSchedule93(state,g,levels['문해력'],day);p.readingOrder=reading.order;p.readingFocus=reading.focus;p.englishFocus=englishFocus82(state,g,day);const e=english90Schedule(state,g,day);p.englishOrder=e.order;p.englishFrame90=e.frame;p.mathFocus=mathFocus82(state,g,day,false,levels['수학'])?.skill||null;
 const built=addLanguageMaintenance123(state,addLanguageProbes121(state,addMathBridge124(state,addMathProbe120(state,assignLearningRotation78(state,p,day),day),day),day),day);
 built.schoolChoices139=true;
 for(const [k,q] of Object.entries(built.questions||{}))built.questions[k]=schoolFourth139(q,k.split(":")[0],q.grade||g,day+":"+k);return built
}
function canRebuildUntouched(day,p){
 if(!p||Object.keys(p.answers||{}).length)return false;
 if((state.history||[]).some(x=>x.mode==='daily'&&(x.assigned===day||(!x.assigned&&x.day===day))))return false;
 return !subjects.some((s,i)=>Array.from({length:p.targets[i]||0},(_,j)=>readDraft(activeProfile,'daily:'+day+':'+s+':'+j)).some(d=>(typeof d?.answer==='string'&&d.answer.length>0)||(typeof d?.['work-note']==='string'&&d['work-note'].length>0)||(typeof d?.['math-concept-draft']==='string'&&d['math-concept-draft'].length>0)||['text','listening'].includes(d?.['listening-mode'])||d?.['reading-support146']==='audio'))
}
function refreshDiagnosticPlan(day,force=false){
 const p=state.records[day];if(day!==today()||!p||!canRebuildUntouched(day,p))return false;
 const levels=Object.fromEntries(subjects.map(s=>[s,chooseLevel(s,day)]));
 if(!force&&p.version>=27&&p.grade===grade(day))return false;
 if(!force&&p.version>=17&&subjects.every(s=>p.levels?.[s]===levels[s])&&p.grade===grade(day))return false;
 state.records[day]=buildLearningPlan(day);return true
}
function pastPlanReadOnly78(p,day){
 if(day===today()||p.unassigned)return '';
 const rows=Object.entries(p.answers||{}).map(([k,a])=>{const q=p.questions?.[k],pending=a.hintPending==='daily'||a.hintPending==='review';return '<details><summary>'+learningEscape(k.split(':')[0])+' '+(Number(k.split(':')[1])+1)+'번 · 최초 '+(a.first?'정답':'오답')+'</summary><p>'+learningEscape(q?.q||'문제 원문 없음')+'</p>'+(pending?'<p>힌트 단계 · 해설은 복습에서 확인해요.</p>':q?'<p>정답 기준: '+learningEscape(q.answer)+'</p>':'')+'<p>마지막 '+(a.last?'정답':'오답')+'</p></details>'});
 const drafts=[];subjects.forEach((s,i)=>{for(let j=0;j<(p.targets[i]||0);j++){const a=p.answers?.[s+':'+j];if(a&&a.hintPending!=='daily')continue;const saved=readDraft(activeProfile,'daily:'+day+':'+s+':'+j);if(!saved)continue;const answer=typeof saved.answer==='string'?saved.answer:'',note=typeof saved['work-note']==='string'?saved['work-note']:'';if(answer.trim()||note.trim())drafts.push('<details><summary>'+learningEscape(s)+' '+(j+1)+'번 · 미제출 임시 입력</summary>'+(answer?'<p>내 답: '+learningEscape(answer)+'</p>':'')+(note?'<p>풀이 메모: '+learningEscape(note)+'</p>':'')+'</details>')}});
 return '<section><h2>지난 학습 기록 (조회 전용)</h2>'+(rows.length?rows.join(''):'<p>아직 제출된 기록이 없어요.</p>')+(drafts.length?'<h3>저장된 임시 입력 (조회 전용)</h3>'+drafts.join(''):'')+'</section>'
}
function dailyDayBoundary79(){
 if(!current||current.reviewMode||date===today())return false;
 stopVoice();const saved=flushDrafts79();
 const button=$('day-rollover');if(button)button.hidden=false;
 studyFeedback(saved?'날짜가 바뀌었어요. 이전 날짜는 조회만 할 수 있고, 저장한 임시 입력은 지난 학습 기록에서 확인할 수 있어요.':'날짜가 바뀌었고 임시 입력을 저장하지 못했어요. 화면을 닫지 말고 저장을 다시 시도해 주세요.');
 return true
}
function continueToday79(){
 if(!flushDrafts79()){studyFeedback('임시 입력 저장 실패 · 현재 입력을 확인하고 다시 시도해 주세요.');return false}
 return navigate(todayLearning)
}
function blockedPlan80(retry=false){return {targets:[0,0,0],answers:{},questions:{},saveBlocked:true,retry}}
function plan(){
 if(state.records[date])return state.records[date];
 if(date!==today())return {targets:[0,0,0],answers:{},questions:{},unassigned:true};
 if(saveFailed||storageBlocked)return blockedPlan80(false);
 const candidate=buildLearningPlan(date);state.records[date]=candidate;
 if(!save(true)){delete state.records[date];return blockedPlan80(studySaveRetrySafe())}
 return candidate
}
function showPlanRecovery80(retry){
 stopVoice();current=null;draftReset();const quick=$('home-quick');if(quick)quick.innerHTML='';
 $('app').innerHTML='<section><h2>학습 계획 저장 확인 필요</h2><p>새 계획을 저장하지 못했어요. 기존 학습 기록은 변경하지 않았습니다.</p>'+(retry?'<button onclick="navigate(todayLearning)">오늘 학습 다시 준비</button>':'<p>다른 탭의 기록 또는 저장 공간을 먼저 확인해 주세요. 부모 모드에서 원본 백업을 확인할 수 있어요.</p>')+'</section>';screenStart()
}function count(s){return Object.entries(plan().answers).filter(([k,a])=>k.startsWith(s+':')&&a.hintPending!=='daily').length}function todayLearning(){if(!storageBlocked&&!flushDrafts79())return false;clearReviewView();date=today();month=new Date(date+'T12:00:00');home()}function home(){markMainMenu("child-home");stopVoice();if(storageBlocked||archiveBootPending){$("app").innerHTML="<section><h2>학습 기록 확인 필요</h2><p>기존 기록을 읽을 수 없어요. 위 자녀 선택에서 다른 정상 기록으로 이동하거나 부모 모드에서 백업을 확인해 주세요. 손상 원본은 보존하며 새 학습 기록을 만들지 않습니다.</p></section>";return}clearReviewView();draftReset();current=null;if(preschoolActive()){preschoolHome();return}if(diagnosticOfferNeeded()){diagnosticOffer();return}placeAppForIntro(false);const priorPlan=state.records[date];if(!saveFailed&&date===today()&&refreshDiagnosticPlan(date)&&!save(true)){state.records[date]=priorPlan;showPlanRecovery80(studySaveRetrySafe());return}let p=plan();if(p.saveBlocked){showPlanRecovery80(p.retry);return}renderHomeQuick(p,date);$('app').innerHTML=`<span id="kids-cloud-idle-home" hidden></span><p id="kids-cloud-child-status" role="status" hidden></p>${dailyPlanOverview(p,date)}${calendarStrip88()}${pastPlanReadOnly78(p,date)}${date===today()?'<div class="home-support125"><section class="diagnostic-completed"><button onclick="startDiagnostic()">'+(diagnosticHasPending()?'기초 진단 이어하기':state.diagnostic?'기초 진단 다시하기':'기초 진단 시작')+'</button></section><section class="home-reflect125"><button onclick="navigate(reflectionScreen)">생각 쓰기</button><small>'+reflectionLabel(state.reflections?.[today()])+'</small></section></div>'+familyTalk86(grade(date),date):''}`;refreshProfileWallet127();if(typeof kidsAutoIdleEntered==='function')kidsAutoIdleEntered()}function shift(n){month=new Date(month.getFullYear(),month.getMonth()+n,1);home()}function choose(d){if(!validReviewDay(d))return;if(d>today()){alert('미래 날짜는 아직 학습할 수 없어요.');return}date=d;home()}function start(s){clearReviewView();if(date!==today()){alert('지난 날짜의 기록은 조회만 할 수 있어요. 오늘 학습으로 돌아가 주세요.');return}if(preschoolActive()){preschoolHome();return}if(diagnosticOfferNeeded()){diagnosticOffer();return}if(holdLearning())return;subject=s;let i=0,p=plan(),n=p.targets[subjects.indexOf(s)];if(p.saveBlocked){showPlanRecovery80(p.retry);return}if(!n){alert('오늘은 이 과목의 휴식일이에요.');return}while(i<n&&p.answers[s+':'+i]&&p.answers[s+':'+i].hintPending!=='daily')i++;if(i===n){alert('오늘 배정된 학습을 모두 풀었어요. 복습 목록에서 예정된 문제를 확인해요.');return}show(i)}function generate(i){return rotationQuestionForSlot78({date,subject,plan:plan()},i)}function question(i){
 const p=plan(),k=subject+':'+i;if(p.saveBlocked){showPlanRecovery80(p.retry);return null}
 if(p.questions?.[k])return p.questions[k];
 if(date!==today()||saveFailed||storageBlocked)return null;
 const previous=p.questions;p.questions={...(previous||{}),[k]:generate(i)};
 if(!save(true)){if(previous===undefined)delete p.questions;else p.questions=previous;showPlanRecovery80(studySaveRetrySafe());return null}
 return p.questions[k]
}function speak(t,lang='ko-KR'){stopRecognition();pronunciationBeforeTts108();return speakWithPreferences(t,lang)}function answerAudioReveals(q){return !!q?.audio&&q.lang==='en-US'&&matches(q.audio,q.answer)}
function updateListeningStatus94(q=current){
 const el=$('listening-status94');if(!el||q?.englishSkill!=='듣기 이해')return;
 el.textContent=q.attemptSaved?'채점 후 참고용 듣기 · 저장된 결과는 유지됩니다.':q.listeningMode==='text'?'글로 보기 대체 · 듣기 이해와 별도 기록':q.listeningMode==='listening'?'소리 재생 요청됨 · 잘 들리지 않으면 다시 듣거나 글로 보세요.':'먼저 영어 소리를 들어 보세요. 듣지 않고 제출한 답은 듣기 확인과 별도 기록해요.';
}
function englishTranscript(){if(!current?.audio||current.englishSkill!=='듣기 이해'&&current.englishBank!==20)return;const el=$('english-transcript'),field=$('listening-mode');if(el){current.listeningMode='text';if(field&&!current.attemptSaved){field.value='text';draftSaveId('listening-mode')}el.hidden=false;el.textContent=listeningAudio93(current);updateListeningStatus94()}}
// A text-to-speech request for the assessed material is support, not independent
// reading evidence. Save the flag before speaking; restarting cannot erase it.
function isReadingPrompt146(q){return !!q&&(q.englishSkill==='읽기 이해'||q.subject==='문해력'||String(q.unit||'').startsWith('reading'))}
function readingSupportControls146(q){return isReadingPrompt146(q)?'<input type="hidden" id="reading-support146" value=""><p id="reading-support-status146" class="muted" role="status" hidden></p>':''}
function updateReadingSupport146(q){const el=$('reading-support-status146');if(el){el.hidden=q?.readingSupport146!=='audio';el.textContent='음성 도움으로 풀이해요 · 이 문항은 독립 읽기 수준 확인과 구분합니다.'}}
function markReadingSupport146(q){
 if(!isReadingPrompt146(q)||q.attemptSaved||q.readingSupport146==='audio')return true;
 const field=$('reading-support146');if(!field)return false;
 field.value='audio';if(draftSaveId('reading-support146')!==true){field.value='';return false}
 q.readingSupport146='audio';updateReadingSupport146(q);return true
}
function readStudyPrompt146(q=current,diagnostic=false){
 const text=diagnostic?diagnosticPrompt138(q):listeningPrompt93(q);
 // Current English placement has only a neutral instruction, not the text
 // being assessed, and remains accessible without changing the reading metric.
 const neutral=diagnostic&&q?.englishSkill==='읽기 이해'&&diagnosticSession?.version>=5;
 if(!neutral&&isReadingPrompt146(q)&&!q.attemptSaved){
  if(typeof window==='undefined'||!window.speechSynthesis||typeof window.SpeechSynthesisUtterance!=='function')return speak(text);
  if(!markReadingSupport146(q))return false
 }
 return speak(text)
}
function readingAttempt146(q){return q?.readingSupport146==='audio'?{readingSupport146:'audio'}:{}}
function englishTranscriptControls(q){return readingSupportControls146(q)+((q?.englishSkill==='듣기 이해'||q?.englishBank===20)?'<button type="button" onclick="englishTranscript()">글로 보기 · 듣기 대체</button><p id="english-transcript" lang="en" aria-live="polite" hidden></p>'+(q?.englishSkill==='듣기 이해'?'<p id="listening-status94" class="listening-status94" role="status"></p>':'')+'<input type="hidden" id="listening-mode" value="">':'')}
function restoreListeningMode(q){if(!q)return;if(isReadingPrompt146(q)&&$('reading-support146')?.value==='audio')q.readingSupport146='audio';updateReadingSupport146(q);const value=$('listening-mode')?.value;if(value==='text'&&q.audio){q.listeningMode='text';const el=$('english-transcript');if(el){el.hidden=false;el.textContent=listeningAudio93(q)}}else if(value==='listening'&&q.englishSkill==='듣기 이해')q.listeningMode='listening';updateListeningStatus94(q)}
function englishListeningAttempt(q,s){if(s!=='영어'||!['듣기 이해','읽기 이해','표현 연습'].includes(q?.englishSkill))return {};const mode=q.listeningMode==='text'?'text':q.englishSkill==='듣기 이해'?'listening':q.englishSkill==='읽기 이해'?'reading':'expression';return {englishSkill:q.englishSkill,englishMode:mode,...(mode==='listening'?{listeningRequested94:q.listeningMode==='listening'}:{})}}
function markListeningRequested94(q){if(!q||q.attemptSaved||q.englishSkill!=='듣기 이해'||q.listeningMode==='text')return;q.listeningMode='listening';const field=$('listening-mode');if(field){field.value='listening';draftSaveId('listening-mode')}updateListeningStatus94(q);if(activeSpeech)activeSpeech.onError94=()=>{if(current!==q||q.attemptSaved||q.listeningMode!=='listening')return;delete q.listeningMode;if(field){field.value='';draftSaveId('listening-mode')}const status=$('listening-status94');if(status)status.textContent='소리를 재생하지 못했어요. 다시 듣거나 글로 보세요.'}}
function readAnswerAudio(){if(!current?.audio||answerAudioReveals(current)&&!current.attemptSaved)return false;const q=current;if(q.englishSkill==='읽기 이해'&&!q.attemptSaved&&typeof window!=='undefined'&&window.speechSynthesis&&typeof window.SpeechSynthesisUtterance==='function'&&!markReadingSupport146(q))return false;const ok=speak(listeningAudio93(q),'en-US');if(ok===true)markListeningRequested94(q);return ok}
function readEnglishReply(){if(current?.englishBank!==20||!current.attemptSaved)return false;return speak(current.answer,'en-US')}
function englishReplyControls(q){return q?.englishBank===20?'<button id="english-reply-audio" hidden type="button" onclick="readEnglishReply()">내 대답 듣기 · 따라 말하기</button><p id="english-practice-note" class="muted" hidden>예시 답을 듣고 따라 말해 보세요. 말하기 인식은 입력한 표현만 확인하며 발음 자체를 채점하지 않아요.</p>':''}
function readAnswerExplanation(){if(!current?.attemptSaved)return false;return speak(learningSolution(current))}
function showStudySource108(){const details=$('source-detail108');if(!details)return;const q=current;details.hidden=!(q?.attemptSaved&&(q.src||q.hanja72||q.hanja73));if(details.hidden)details.open=false}
function answerToolState(){const a=$('answer-explanation');if(a)a.disabled=!current?.attemptSaved;const b=$('answer-audio');if(b){b.disabled=!!current&&answerAudioReveals(current)&&!current.attemptSaved;if(current?.englishBank===20)b.textContent=dialogueListening93(current)?'영어 상황·질문 듣기':'상대방 말 듣기';else if(current?.englishBank===19)b.textContent=current.attemptSaved?'영어 듣기 · 따라 말하기':'영어 듣기'}const reply=$('english-reply-audio');if(reply)reply.hidden=!current?.attemptSaved;const note=$('english-practice-note');if(note)note.hidden=!current?.attemptSaved;decorateStudyAudio(activeStudyPanel());renderGraph23();lockStudySubmission93();showStudySource108();renderPronunciationPractice108()}
function show(i){stopVoice();const base=question(i);if(!base)return;const stored=state.records[date]?.answers?.[subject+':'+i],pending=stored?.hintPending,completed=!reviewSession&&!!stored&&pending!=='daily';current={...base,i,attemptSaved:completed,lastSubmit:null,reviewMode:!!reviewSession,hintPending:pending===(reviewSession?'review':'daily')};let q=current;$('app').innerHTML=`<section class="study-screen" data-study-kind="${reviewSession?'review':'daily'}"><button onclick="${reviewSession?'navigate(review)':'navigate(home)'}">${reviewSession?'← 복습 목록':'← 달력'}</button><h2>${reviewSession?'오답 복습 · '+subject+' · '+(reviewSession.index+1)+'/'+reviewSession.items.length:subject+' · '+(i+1)+'/'+plan().targets[subjects.indexOf(subject)]+'번'}</h2><progress aria-label="${reviewSession?'복습 진행':'문제 진행'}" max="${reviewSession?reviewSession.items.length:plan().targets[subjects.indexOf(subject)]}" value="${reviewSession?reviewSession.index+1:i+1}"></progress><div id="question-art"></div><p class="muted">${q.opts?'객관식':'주관식 · 짧게 답하기'}</p><p id="reading-skill" class="muted" hidden></p><div id="q"></div><button onclick="readStudyPrompt146(current)">문제 듣기</button>${q.audio?'<button id="answer-audio" onclick="readAnswerAudio()" '+(answerAudioReveals(q)?'disabled':'')+'>영어 듣기</button>':''}${englishTranscriptControls(q)}${englishReplyControls(q)}${mathPrincipleControls(q,subject)}${learningHintControls(q,subject)}${typeof reviewBadge78==='function'?reviewBadge78(q):''}<div class="answer-choices">${q.opts?q.opts.map((x,j)=>`<button id="choice-${j}" onclick="selectStudyChoice(${j})"></button>`).join(''):''}</div><input id="answer" placeholder="답을 입력하세요"><button onclick="listen()">말로 답하기</button>${mathWorkControls(q,subject)}<button data-study-submit onclick="submit($('answer').value)">확인</button><button id="hint-skip" type="button" hidden onclick="skipStudyHint()">모르겠어요 · 해설 보기</button><p id="feedback" aria-live="polite"></p>${reviewSession?'':'<button id="day-rollover" type="button" hidden onclick="continueToday79()">오늘의 학습으로</button>'}${current.englishBank===19?'<p id="english-practice-note" class="muted" hidden>표현을 듣고 소리 내어 따라 말해 보세요. 따라 말하기는 별도 채점하지 않아요.</p>':''}<button id="answer-explanation" disabled onclick="readAnswerExplanation()">해설 듣기</button><button id="next" disabled onclick="advance()">${reviewSession?(reviewSession.index===reviewSession.items.length-1?'복습 결과':'다음 복습'):'다음 문제'}</button>${q.src?`<details class="study-source108" id="source-detail108" hidden><summary>출처·자료 보기</summary><p class="muted" id="question-source"></p></details>`:''}</section>`;renderLearningText(q,subject);if($('reading-skill')){$('reading-skill').hidden=!q.readingSkill;$('reading-skill').textContent=(q.readingBank>=12?['기초 지문 · ','기본 지문 · ','도전 지문 · '][q.readingTier]||'':'')+(q.readingSkill||'')}renderQuestionArt(q,subject);(q.opts||[]).forEach((x,j)=>$('choice-'+j).textContent=x);if(q.src)$('question-source').textContent=(isVerifiedReadingSource(q)?'출처 사실 대조 완료: ':'참고 출처 후보 (원문 대조 전): ')+q.src;draftBind({key:'daily:'+date+':'+subject+':'+i,ids:mathWorkEligible(q)?['answer','listening-mode','reading-support146','work-note','math-concept-draft']:['answer','listening-mode','reading-support146']});if(typeof restoreListeningMode==='function')restoreListeningMode(current);renderMathConcept();syncStudyLayout(q,subject);syncStudyChoice();renderPronunciationPractice108();if(current.hintPending)showStudyHint(subject);else if(completed){renderMathConcept(true);studyFeedback((stored.last?'정답! ':'다시 생각해 보세요. ')+learningSolution(current)+' · 저장된 풀이');$('next').disabled=false;answerToolState()}}let activeRecognition=null;function listen(){if(current?.attemptSaved)return;if(validGraph23(current)&&graph23Locked(current))return;stopPronunciationPractice108();stopSpeechPlayback();let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){$('feedback').textContent='이 브라우저는 음성 인식을 지원하지 않습니다. 직접 입력하세요.';return}stopRecognition();let r=new R();activeRecognition=r;r.lang=current?.lang||'ko-KR';let captured=current;r.onresult=e=>{if(activeRecognition!==r||current!==captured||!$('answer')||!$('feedback'))return;$('answer').value=e.results[0][0].transcript;draftSaveId('answer');syncStudyChoice();renderGraph23();$('feedback').textContent='인식한 답을 확인하고 확인 버튼을 누르세요.'};r.onend=()=>{if(activeRecognition===r)activeRecognition=null};r.onerror=()=>{if(activeRecognition!==r||current!==captured||!$('feedback'))return;$('feedback').textContent='음성 인식 실패. 다시 시도하거나 직접 입력하세요.'};try{r.start()}catch{$('feedback').textContent='마이크를 사용할 수 없습니다.'}}function studySaveRetrySafe(){try{checkSnapshot(activeProfile);saveFailed=false;return true}catch{return false}}
function studyHintText(q,s,input){
 const expression=typeof answerExpressionIssue==='function'?answerExpressionIssue(q,input):null;
 if(expression)return '다시 생각해 보세요. '+expression+' 답을 다시 써 보거나 모르겠어요를 선택하세요.';
 const hint=s==='문해력'?readingHint106(q):s==='수학'?(mathRetryHint105(q)||'문제의 수와 단위를 다시 읽고 원리나 풀이 메모를 확인하세요.'):englishRetryHint106(q);
 return '다시 생각해 보세요. '+hint+' 한 번 더 답해 보거나 모르겠어요를 선택하세요.'
}
function studyFeedback(text){
 const el=$('feedback');if(!el)return;el.textContent=text;const kind=text.startsWith('정답!')?'success':text.startsWith('다시 생각해 보세요.')||text.startsWith('다시 확인해 보세요.')?(current?.hintPending?'hint':'retry'):'info';el.setAttribute?.('data-feedback-kind',kind);el.setAttribute?.('data-learning-explanation',String(!!current?.attemptSaved&&(text.includes('② 글 속 단서:')||text.includes('② 표현과 뜻 확인'))));renderMathWorked105(current,el,text);renderStudyPhotoAfter106(current,el,text);markStudyOutcome87(kind);renderCuriosity122();
 if(typeof el.getBoundingClientRect==='function'&&typeof window!=='undefined'&&typeof el.scrollIntoView==='function'){const r=el.getBoundingClientRect(),dock=activeStudyPanel()?.querySelector?.('.study-action-dock93'),edge=dock&&typeof getComputedStyle==='function'&&getComputedStyle(dock).position==='fixed'?dock.getBoundingClientRect().top:window.innerHeight;if(r.bottom>edge||r.top<0)el.scrollIntoView({block:'nearest',behavior:'auto'})}
}
function markStudyOutcome87(kind){if(typeof document.querySelectorAll!=='function')return;const panel=activeStudyPanel(),q=current,answer=$('answer')?.value;if(!panel||!['daily','review','practice'].includes(panel.dataset.studyKind)||!q?.opts||!['success','retry'].includes(kind))return;for(const [i,b] of Array.from(panel.querySelectorAll('.answer-choices button')).entries()){const v=q.opts[i],out=v===q.answer?'correct':v===answer&&kind==='retry'?'incorrect':'';if(out)b.setAttribute('data-choice-result',out);else b.removeAttribute('data-choice-result')}}
function showStudyHint(s,input=''){
 if($('hint-skip'))$('hint-skip').hidden=false;
 if(current?.opts&&input){const buttons=activeStudyPanel()?.querySelectorAll('.answer-choices button')||[];for(const [i,b] of Array.from(buttons).entries()){b.removeAttribute('data-choice-result');if(current.opts[i]===input)b.setAttribute('data-choice-result','incorrect')}}
 $('next').disabled=true;studyFeedback(studyHintText(current,s,input));answerToolState()
}
function skipStudyHint(){if(!current?.hintPending)return;if(practiceSession)practiceAnswer('모르겠어요',true);else submit('모르겠어요',true)}
function submit(a,skip=false){
 if(!current||parentMode||current.attemptSaved)return;const inReview=!!current.reviewMode;if(!inReview&&dailyDayBoundary79())return;if(holdLearning())return;
 if(skip&&!current.hintPending)return;
 if(!a.trim()){if(!current.attemptSaved)studyFeedback('답을 입력하거나 보기를 선택해 주세요.');return}
 if(inReview&&(!reviewSession||current.attemptSaved))return;
 const k=subject+':'+current.i,p=inReview?state.records[date]:plan(),old=p?.answers[k];
 if(!p||!current||(!inReview&&old&&old.hintPending!=='daily'))return;
 if(inReview&&(!old||!validQuestion(p.questions?.[k])||reviewSession.items[reviewSession.index]?.d!==date||reviewSession.items[reviewSession.index]?.k!==k||(!current.hintPending&&!reviewEligibility(old,date,today()).due)))return;
 stopVoice();const ok=!skip&&matchesQuestion(a,current),submitted=ok?'correct':'wrong:'+a.trim().replace(/\s+/g,' ').toLowerCase();
 const wasHint=!!current.hintPending,needHint=!skip&&!ok&&!wasHint;
 const schedule=typeof reviewSchedule78==='function'?reviewSchedule78(old,ok,inReview,today()):{stage:reviewStage(old,ok),due:reviewDue(old,ok),reviewed:ok?today():null,needsReview:(!ok||old?.needsReview===true||old?.first===false||old?.last===false)&&reviewStage(old,ok)<5},ever=old?.ever===true||old?.first===true||old?.last===true;
 const listening=typeof englishListeningAttempt==='function'?englishListeningAttempt(current,subject):{};
 const rewardBefore=!inReview&&(!old||wasHint)?explorerDailyReward(p):inReview&&ok?explorerRewardSummary(state):null;const oldStars=state.stars,historyBefore=state.history,historyLength=historyBefore?.length||0;
 p.answers[k]={first:old?old.first:ok,last:ok,attempts:(old?.attempts||0)+1,actual:today(),...schedule,ever:ever||ok,...(old?.firstReadingSupport146==='audio'||!old&&current.readingSupport146==='audio'?{firstReadingSupport146:'audio'}:{}),...(old?.firstEnglishMode?{firstEnglishMode:old.firstEnglishMode}:!old&&listening.englishMode?{firstEnglishMode:listening.englishMode}:{}),...(old&&typeof old.firstListeningRequested94==='boolean'?{firstListeningRequested94:old.firstListeningRequested94}:!old&&typeof listening.listeningRequested94==='boolean'?{firstListeningRequested94:listening.listeningRequested94}:{}),...(needHint?{hintPending:inReview?'review':'daily'}:{})};
 if(ok&&!ever)state.stars++;
 recordAttempt(state,{day:today(),assigned:date,subject,unit:current.unit||questionUnit(subject,current),mode:inReview?'review':'daily',...(inReview?{reviewKey:k}:{}),ok,...(wasHint?{hintRetry:true}:{}),...listening,...readingAttempt146(current),...submittedAnswer74(current,a,k),...mathWorkEntry(current),...mathConceptEntry(current)});
 if(!save(true)){
  if(old===undefined)delete p.answers[k];else p.answers[k]=old;
  state.stars=oldStars;if(historyBefore){historyBefore.length=historyLength;state.history=historyBefore}else delete state.history;
  studyFeedback(studySaveRetrySafe()?'저장 실패: 기존 기록을 유지했어요. 같은 화면에서 다시 시도해 주세요.':'저장 상태가 달라졌어요. 기존 기록을 확인하고 새로고침해 주세요.');$('next').disabled=true;return
 }
 current.hintPending=needHint;current.attemptSaved=!needHint;current.lastSubmit=submitted;if(!ok&&!skip&&current.opts?.includes(a))current.teachingWrong106=a;
 if(needHint){clearStudyAnswerForHint();showStudyHint(subject,a);return}
 if($('hint-skip'))$('hint-skip').hidden=true;
 answerToolState();renderMathConcept(true);if((ok||inReview)&&mathWorkEligible(current)&&$('work-note'))$('work-note').readOnly=true;draftClear();studyFeedback((ok?'정답! ':'다시 생각해 보세요. ')+learningSolution(current));
 if(rewardBefore){const after=inReview?explorerRewardSummary(state):explorerDailyReward(p),dx=after.xp-rewardBefore.xp,dc=after.earned-rewardBefore.earned;if(dx>0||dc>0){$('feedback').textContent+=' · 🏅 +'+dx+' XP'+(dc?' · 🪙 +'+dc+' 코인':'')+' 획득!';if(inReview&&ok)showExplorerCelebration('복습 성공!');else if(!inReview&&after.daysDone>rewardBefore.daysDone)showExplorerCelebration('하루 학습 완료!');else if(!inReview&&after.subjectsDone>rewardBefore.subjectsDone)showExplorerCelebration('과목 학습 완료!')}}
 $('next').disabled=false;if(inReview){reviewSession.done++;reviewSession.correct+=Number(ok)}
}
function clearStudyAnswerForHint(){if($('answer'))$('answer').value='';draftSaveId('answer');syncStudyChoice();renderGraph23()}
function advance(){if(!current)return;if(!current.reviewMode&&dailyDayBoundary79())return;if(!current.attemptSaved||holdLearning())return;if(current.reviewMode){if(!reviewSession)return;reviewSession.index++;showReviewNext();return}let n=plan().targets[subjects.indexOf(subject)];if(current.i+1<n)show(current.i+1);else{home();screenStart()}}
const marketPlans128={
 change:{id:'change',key:'market',budget:5000,apple:1200,milk:1800,unit:'원',title:'5,000원으로 장보기'},
 'change-small':{id:'change-small',key:'market:change-small',budget:10,apple:2,milk:3,unit:'개',title:'동전 10개로 장보기'},
 'change-medium':{id:'change-medium',key:'market:change-medium',budget:50,apple:12,milk:18,unit:'개',title:'동전 50개로 장보기'}
};
let marketSelected128='change';
function marketAvailable128(p=state,e=playgroundEvidence128(p,today())){
 const n=e.number,done=gameProgress(p,'market'),allowed=new Set();
 if(n.stage>=3)allowed.add('change-small');
 if(n.stage>=4)allowed.add('change-medium');
 if(n.stage>=3&&n.grade>=2||n.stage>=4&&done.includes('change-small')&&done.includes('change-medium'))allowed.add('change');
 for(const x of Object.values(marketPlans128)){if(done.includes(x.id))allowed.add(x.id);if(p===state)try{if(localStorage.getItem(draftStorageKey(activeProfile,x.key)))allowed.add(x.id)}catch{}}
 return Object.keys(marketPlans128).filter(k=>allowed.has(k))
}
function marketRecommended128(){
 const available=marketAvailable128();for(const k of available)try{if(localStorage.getItem(draftStorageKey(activeProfile,marketPlans128[k].key)))return k}catch{}
 const done=gameProgress(state,'market');return ['change','change-medium','change-small'].find(k=>available.includes(k)&&!done.includes(k))||available[0]||'change-small'
}
function marketPlan128(){return marketPlans128[marketSelected128]||marketPlans128.change}
function marketMoney128(n,m=marketPlan128()){return Number(n).toLocaleString('ko-KR')+m.unit}
function shop(id='change'){
 if(parentMode||arguments.length&&(!playgroundAccess128('market')||!marketAvailable128().includes(id))||!flushDrafts79())return false;
 if(!marketPlans128[id])return false;marketSelected128=id;stopVoice();current=null;const m=marketPlan128();
 $('app').innerHTML='<section><button onclick="gameHub()">← 놀이터</button><h2>꼬마 사장님</h2><p>'+m.title+'</p>'+(m.unit==='개'?'<p>연습용 동전으로 물건 가격과 남은 동전을 생각해요.</p>':'')+'<div class="market-grid"><article><div class="item-art">🍎</div><h3>사과 '+marketMoney128(m.apple,m)+'</h3><div class="stepper"><button aria-label="사과 줄이기" onclick="marketStep(\'apple\',-1)">−</button><input aria-label="사과 수량" id="apple" type="number" min="0" max="4" value="1" oninput="marketTotal()"><button aria-label="사과 늘리기" onclick="marketStep(\'apple\',1)">+</button></div></article><article><div class="item-art">🥛</div><h3>우유 '+marketMoney128(m.milk,m)+'</h3><div class="stepper"><button aria-label="우유 줄이기" onclick="marketStep(\'milk\',-1)">−</button><input aria-label="우유 수량" id="milk" type="number" min="0" max="2" value="1" oninput="marketTotal()"><button aria-label="우유 늘리기" onclick="marketStep(\'milk\',1)">+</button></div></article></div><p id="marketTotal" aria-live="polite"></p><label>'+(m.unit==='원'?'거스름돈':'남은 동전')+' <input id="change" type="number"></label><button onclick="shopCheck()">계산 확인</button><p id="shopresult"></p><details><summary>다른 장보기</summary>'+marketAvailable128().filter(k=>k!==id).map(k=>'<button onclick="shop(\''+k+'\')">'+marketPlans128[k].title+'</button>').join('')+'</details></section>';draftBind({key:m.key,ids:['apple','milk','change']});marketTotal();return true
}
function saveGameReward81(id,mission,visit){
 const earnedBefore=gameProgress(state,id).includes(String(mission)),needsVisit=visit!==undefined&&!(state.visited||[]).includes(visit);
 if(earnedBefore&&!needsVisit)return {ok:true,earned:false};
 const oldGames=state.games,oldStars=state.stars,oldVisits=state.visited;
 let earned=false;if(!earnedBefore){state.games={...(oldGames||{})};earned=awardMission(state,id,mission)}
 if(needsVisit)state.visited=[...(oldVisits||[]),visit];
 if(!save(true)){if(oldGames===undefined)delete state.games;else state.games=oldGames;state.stars=oldStars;if(oldVisits===undefined)delete state.visited;else state.visited=oldVisits;return {ok:false,earned:false,retry:studySaveRetrySafe()}}
 return {ok:true,earned}
}
function rewardRetryMessage81(retry){return retry?'저장 실패 · 이전 기록은 유지했어요. 다시 시도해 주세요.':'저장 상태가 달라졌어요. 부모 설정에서 백업을 확인해 주세요.'}
function shopCheck(){if(parentMode||holdLearning())return;const m=marketPlan128();let a=Number($('apple').value),b=Number($('milk').value),t=a*m.apple+b*m.milk;let valid=$('apple').value!==''&&$('milk').value!==''&&Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<=4&&b<=2&&a+b>0&&t<=m.budget;let ok=valid&&$('change').value!==''&&Number($('change').value)===m.budget-t;$('shopresult').textContent=!valid?'수량과 예산을 확인하세요.':ok?'정답!':'합계 '+marketMoney128(t,m)+'입니다. '+marketMoney128(m.budget,m)+'에서 빼 보세요.';if(ok){const result=saveGameReward81('market',m.id);if(!result.ok){$('shopresult').textContent=rewardRetryMessage81(result.retry);return}if(result.earned)$('shopresult').textContent+=' 별 1개 획득!';else $('shopresult').textContent+=' 이미 완료한 미션이에요.';if(!draftClear(m.key))$('shopresult').textContent+=' · 입력 정리 미확인(보상 중복 없음)'}}
function gameHub(){return sharedPlayground128()}function avatarScreen(){if(parentMode)return;stopVoice();current=null;const selected=companionIndex(state);$('app').innerHTML=`<section><button onclick="gameHub()">← 놀이터</button><h2>나와 함께하는 탐험 친구</h2><p>내 캐릭터와 별도로, 누적 별을 모으면 함께 다닐 친구가 열려요. 별은 차감되지 않아요.</p><div class="character-preview">${explorerPortrait(selected,0,false)}<div><h3>함께하는 친구 · ${avatars[selected][0]}</h3><p>누적 별 ${state.stars}개</p></div></div><div class="companion-grid">${avatars.map(([name,cost],i)=>`<article class="avatar-card">${explorerPortrait(i,0)}<h3>${name}</h3><p>${selected===i?'함께하는 중':avatarUnlocked(state,i)?'선택 가능':'누적 별 '+cost+'개 필요'}</p><progress value="${Math.min(state.stars,cost)}" max="${Math.max(1,cost)}"></progress><button ${!avatarUnlocked(state,i)||selected===i?'disabled':''} onclick="selectAvatar(${i})">${selected===i?'선택 완료':'함께 탐험하기'}</button></article>`).join('')}</div></section>`}
function selectAvatar(i){if(parentMode||holdLearning()||!avatarUnlocked(state,i))return;const old=state.avatar;state.avatar=i;if(save(true))avatarScreen();else{if(old===undefined)delete state.avatar;else state.avatar=old;alert(rewardRetryMessage81(studySaveRetrySafe()))}}
function reviewStage(old,ok){if(!ok)return 0;if(!old||old.last===false)return 1;if(old.reviewed===today()||validReviewDay(old.due)&&old.due>today())return old.stage||1;return Math.min(5,(old.stage||0)+1)}function reviewDue(old,ok){let stage=reviewStage(old,ok);if(stage===5)return null;if(ok&&old?.last&&validReviewDay(old.due)&&old.due>today())return old.due;return nextDue(stage)}function nextDue(stage){let d=new Date(today()+'T12:00:00');d.setDate(d.getDate()+[0,1,3,7,14][stage]);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}// v0.40: review is an independent queue over existing answered snapshots, never daily navigation.
function validReviewDay(d){if(typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d))return false;const dt=new Date(d+'T12:00:00');return Number.isFinite(dt.getTime())&&dt.getFullYear()===Number(d.slice(0,4))&&dt.getMonth()+1===Number(d.slice(5,7))&&dt.getDate()===Number(d.slice(8,10))}
function shiftReviewDay78(day,n){if(!validReviewDay(day))return null;const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function reviewAnchor78(a,assigned){return validReviewDay(a.actual)?a.actual:validReviewDay(a.reviewed)?a.reviewed:assigned}
function legacyRetention78(a){return !!a&&a.first===true&&a.last===true&&a.needsReview!==true&&(a.stage||0)<5&&a.retention!==false}
// First-correct gets one check after 14 days; wrong answers get the next day,
// then 1/3/7/14-day spaced checks. Same-session retries leave the first result intact.
function reviewSchedule78(old,ok,inReview,day=today()){
 const out=(stage,due,retention)=>({stage,due,reviewed:ok?day:null,needsReview:stage<5,retention});
 if(!ok)return out(0,shiftReviewDay78(day,1),false);
 if(!old)return out(4,shiftReviewDay78(day,14),true);
 const retention=old.retention===true||legacyRetention78(old);
 if(old.last===false)return out(1,shiftReviewDay78(day,1),false);
 if((old.stage||0)>=5)return out(5,null,retention);
 if(inReview&&retention)return out(5,null,true);
 if(!inReview&&retention){const due=old.retention===true&&validReviewDay(old.due)?old.due:shiftReviewDay78(reviewAnchor78(old,day),14);return out(4,due,true)}
 if(!inReview){const stage=Math.max(1,old.stage||1),due=validReviewDay(old.due)?old.due:shiftReviewDay78(day,1);return out(stage,due,false)}
 const stage=Math.min(5,Math.max(1,(old.stage||0)+1));return out(stage,stage===5?null:shiftReviewDay78(day,[1,1,3,7,14][stage]),false)
}
function reviewEligibility(a,assigned,day){
 if(!a||typeof a.first!=='boolean'||typeof a.last!=='boolean'||!validReviewDay(assigned)||!validReviewDay(day)||assigned>day)return {due:false,future:null};
 // An interrupted review retry is the same learning session, not a newly queued mistake.
 if(a.hintPending==='review')return {due:true,future:null,effective:day};
 const anchor=reviewAnchor78(a,assigned),earliest=shiftReviewDay78(anchor,1);
 let due;
 if(!a.last){due=validReviewDay(a.due)&&a.due>earliest?a.due:earliest}
 else if((a.stage||0)>=5)return {due:false,future:null};
 else if(a.retention===true||legacyRetention78(a)){due=a.retention===true&&validReviewDay(a.due)?a.due:shiftReviewDay78(anchor,14)}
 else if(a.needsReview===true||a.first===false){due=validReviewDay(a.due)&&a.due>=earliest?a.due:earliest}
 else return {due:false,future:null};
 return due<=day?{due:true,future:null,effective:due}:{due:false,future:due,effective:due}
}
function reviewRows(s,day){
 const due=[],future=[],missing=[];
 for(const [d,p] of Object.entries(s.records||{})){
  if(!validReviewDay(d)||d>day||!Array.isArray(p.targets))continue;
  for(const [k,a] of Object.entries(p.answers||{})){
   const m=/^(문해력|수학|영어):(\d+)$/.exec(k);if(!m||String(Number(m[2]))!==m[2]||Number(m[2])>=p.targets[subjects.indexOf(m[1])])continue;
   const status=reviewEligibility(a,d,day);if(!status.due&&!status.future)continue;
   const row={d,k,subject:m[1],i:Number(m[2]),date:status.effective||status.future||d};
   if(!validQuestion(p.questions?.[k])){missing.push(row);continue}
   (status.due?due:future).push(row)
  }
 }
 const order=(a,b)=>a.date.localeCompare(b.date)||a.d.localeCompare(b.d)||a.k.localeCompare(b.k);
 return {due:due.sort(order),future:future.sort(order),missing}
}
function clearReviewView(){
 if(reviewSession){date=reviewSession.returnDate;month=new Date(reviewSession.returnMonth);subject=reviewSession.returnSubject;reviewSession=null}
}
function review(){
 markMainMenu('child-review');clearReviewView();if(parentMode)return;if(preschoolActive()){preschoolHome();return}stopVoice();draftReset();current=null;practiceSession=null;
 const {due,future,missing}=reviewRows(state,today()),nextDay=future[0]?.date,nextCount=future.filter(x=>x.date===nextDay).length;
 const rows=due.slice(0,50).map(r=>`<article class="review-row"><div><strong>${r.subject} ${r.i+1}번</strong><small>${r.d} 학습 · ${state.records[r.d].answers[r.k].last?'간격 복습':'오답'}</small></div><button onclick="retry('${r.d}','${r.k}')">다시 풀기</button></article>`).join('');
 $('app').innerHTML='<section><h2>🌱 오답·간격 복습</h2>'+(typeof kidsAutoIdleMarkup==='function'?kidsAutoIdleMarkup('review'):'')+'<div class="review-metrics"><article><small>오늘 복습</small><strong>'+due.length+'문항</strong></article><article><small>다음 복습</small><strong>'+(nextDay?nextCount+'문항':'없음')+'</strong>'+(nextDay?'<span>'+nextDay+' 예정</span>':'')+'</article></div><p>틀린 문제는 다음 날부터, 처음 맞힌 문제는 14일 뒤 한 번 더 확인해요. 같은 문제를 푸는 중의 다시 생각하기는 따로 진행돼요.</p>'+(due.length?'<button class="review-start" onclick="startReview()">오늘 복습 시작 (최대 10문항)</button><div class="review-rows">'+rows+'</div>'+(due.length>50?'<p>나머지 '+(due.length-50)+'문항은 앞 문제를 복습하면 표시됩니다.</p>':''):'<p>오늘 복습할 문항이 없어요.</p>')+(missing.length?'<p class="muted">원문이 저장되지 않은 '+missing.length+'문항은 기록을 지키기 위해 제외했어요.</p>':'')+'<h3>예정된 복습</h3>'+(future.length?Object.entries(future.reduce((r,x)=>(r[x.date]=(r[x.date]||0)+1,r),{})).slice(0,14).map(([d,n])=>'<p>'+d+' · '+n+'문항</p>').join(''):'<p>예정된 복습이 없어요.</p>')+'</section>';if(typeof kidsAutoIdleEntered==='function')kidsAutoIdleEntered()
}
function startReview(firstDate,firstKey){
 if(parentMode||preschoolActive()||holdLearning())return;clearReviewView();
 let queue=reviewRows(state,today()).due;
 if(firstDate!==undefined){const i=queue.findIndex(r=>r.d===firstDate&&r.k===firstKey);if(i<0)return review();queue=[queue[i],...queue.filter((_,j)=>i!==j)]}
 if(!queue.length)return review();
 reviewSession={items:queue.slice(0,10),index:0,done:0,correct:0,returnDate:date,returnMonth:month.getTime(),returnSubject:subject};showReviewNext()
}
function retry(d,k){startReview(d,k)}
function showReviewNext(){
 const s=reviewSession;if(!s)return;
 while(s.index<s.items.length){
  const r=s.items[s.index],p=state.records[r.d];if(p&&validQuestion(p.questions?.[r.k])&&reviewEligibility(p.answers?.[r.k],r.d,today()).due){date=r.d;month=new Date(date+'T12:00:00');subject=r.subject;show(r.i);return}s.index++
 }
 const done=s.done,correct=s.correct;clearReviewView();stopVoice();current=null;draftReset();const left=reviewRows(state,today()).due.length;
 $('app').innerHTML='<section><h2>🌟 복습 한 묶음 완료!</h2><p>'+done+'문항을 다시 생각했고 '+correct+'문항이 맞았어요.</p><p>오늘 남은 복습 '+left+'문항 · 앞으로 예정된 복습은 복습 목록에서 볼 수 있어요.</p><button onclick="navigate(review)">복습 목록으로</button><button onclick="navigate(todayLearning)">오늘의 학습으로</button></section>';screenStart()
}
const dialogues=[['아이스크림 가게','Hello! What would you like?','Ice cream, please.'],['동물원','What animal do you see?','I see a lion.'],['학교','How are you?','I am fine.'],['여행','Where is the bathroom?','Over there.']];let scene=0;function englishGame(){if(parentMode)return;stopVoice();current=null;let d=dialogues[scene];$('app').innerHTML=`<section><button onclick="gameHub()">← 놀이터</button><h2>영어 여행 · ${d[0]}</h2><p>${d[1]}</p><button onclick="speak(dialogues[scene][1],'en-US')">질문 듣기</button><p>따라 말할 표현: ${d[2]}</p><button onclick="speak(dialogues[scene][2],'en-US')">발음 듣기</button><input id="answer" placeholder="영어로 답하기"><button onclick="listenEnglish()">말하기</button><button onclick="checkEnglish()">확인</button><p id="feedback"></p><button onclick="scene=(scene+1)%dialogues.length;englishGame()">다음 장소</button></section>`;draftBind({key:'travel:'+scene,ids:['answer']})}function listenEnglish(){stopSpeechPlayback();const capturedScene=scene;let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){$('feedback').textContent='음성 인식 미지원: 직접 입력하세요.';return}stopRecognition();let r=new R();activeRecognition=r;r.lang='en-US';r.onresult=e=>{if(activeRecognition!==r||scene!==capturedScene||!$('answer')||!$('feedback'))return;$('answer').value=e.results[0][0].transcript;draftSaveId('answer')};r.onend=()=>{if(activeRecognition===r)activeRecognition=null};r.onerror=()=>{if(activeRecognition!==r||scene!==capturedScene||!$('feedback'))return;$('feedback').textContent='인식 실패: 다시 시도하세요.'};try{r.start()}catch{$('feedback').textContent='마이크 사용 불가'}}function checkEnglish(){if(holdLearning())return;const ok=matches($('answer').value,dialogues[scene][2]);$('feedback').textContent=ok?'표현이 맞아요!':'예시 표현을 다시 듣고 말해 보세요.';if(ok){const result=saveGameReward81('travel',scene,scene);if(!result.ok){$('feedback').textContent=rewardRetryMessage81(result.retry);return}if(result.earned)$('feedback').textContent+=' 별 1개 획득!';else $('feedback').textContent+=' 이미 완료한 미션이에요.';if(!draftClear('travel:'+scene))$('feedback').textContent+=' · 입력 정리 미확인(보상 중복 없음)'}}function collection(){if(parentMode)return;stopVoice();current=null;const items=[['달 탐험가','🌙'],['숫자 탐험가','🔢'],['영어 여행자','✈️'],['지식 박사','🔎'],['배움의 별','⭐']];$('app').innerHTML='<section><button onclick="gameHub()">← 놀이터</button><h2>탐험 도감</h2><p>누적 별 '+state.stars+'개 · 획득한 배지 '+items.filter((_,i)=>state.stars>=(i+1)*5).length+'/'+items.length+'</p><div class="badge-grid">'+items.map(([name,icon],i)=>{const goal=(i+1)*5,done=state.stars>=goal;return '<article class="badge-card">'+explorerBadge(icon,done)+'<h3>'+name+'</h3><p>'+(done?'획득 완료':'별 '+goal+'개 필요')+'</p><progress value="'+Math.min(state.stars,goal)+'" max="'+goal+'"></progress></article>'}).join('')+'</div><h3>탐험 미션 도감</h3><div class="badge-grid">'+miniGameSummary(state).map(g=>'<article class="badge-card">'+explorerBadge(g.icon,g.completed>0)+'<h3>'+g.name+'</h3><p>'+g.completed+'/'+g.total+' 완료</p><progress value="'+g.completed+'" max="'+g.total+'"></progress></article>').join('')+'</div></section>'}
const buildings=[['도서관',3],['마트',5],['영어 학교',8],['과학관',12]];
const villageDescriptions=['새로운 책과 지식을 만나는 곳','생활 속 돈 계산을 연습하는 곳','영어로 인사하고 이야기하는 곳','자연과 우주를 탐험하는 곳'];
function village(){if(parentMode)return;stopVoice();current=null;const {owned,spent,available}=villageSummary(state);$('app').innerHTML=`<section><button onclick="gameHub()">← 놀이터</button><h2>나의 탐험 마을</h2><div class="village-overview"><div class="village-traveler">${explorerPortrait(profileCharacter(activeProfile),profileAccessory(activeProfile),true,profileBackground(activeProfile))}<span>${explorerNames[profileCharacter(activeProfile)]}의 마을</span><div class="companion-chip">${explorerPortrait(companionIndex(state))}<span>${avatars[companionIndex(state)][0]} 친구</span></div></div><div class="village-stats"><article><small>사용 가능</small><strong>⭐ ${available}개</strong></article><article><small>건설에 사용</small><strong>${spent}개</strong></article><article><small>누적 별</small><strong>${state.stars}개</strong></article><article><small>완공 건물</small><strong>${owned.length}/4</strong></article></div></div><div class="village-map-frame">${villageMap(state)}</div><p class="muted">별을 모아 빈 터에 건물을 세워요. 누적 별과 캐릭터 해금은 그대로 유지돼요.</p><div class="village">${buildings.map(([name,cost],i)=>{const done=owned.includes(i);return `<article class="village-building" data-village-building="${i}">${villageBuildingArt(i,done)}<h3>${name}</h3><p>${villageDescriptions[i]}</p><strong>${done?'✅ 건설 완료':'⭐ '+cost+'개 필요'}</strong><button ${done||available<cost?'disabled':''} onclick="build(${i})">${done?'완성':available<cost?'별 '+(cost-available)+'개 더 필요':'별 '+cost+'개로 건설'}</button></article>`}).join('')}</div></section>`}
function build(i){if(parentMode||holdLearning()||!Number.isInteger(i)||!buildings[i])return;const old=state.buildings,{owned,available}=villageSummary(state);if(!owned.includes(i)&&available>=buildings[i][1]){state.buildings=[...owned,i];if(!save(true)){if(old===undefined)delete state.buildings;else state.buildings=old;alert(rewardRetryMessage81(studySaveRetrySafe()));return}}village()}
// Only one settings panel at a time; all fields remain mounted so switching
// does not discard unsaved edits or change storage/parent authentication.
function parentSettingsPanel130(id){
 const section=$('parent-settings-top'),panel={'parent-settings-top':'learning','kids-cloud-card':'sync','storage-health-card':'storage','family-backup-tools':'backup'}[id];
 if(!section||!panel||typeof section.querySelectorAll!=='function')return;
 section.dataset.settingsPanel=panel;
 section.querySelectorAll('[data-settings-panel130]').forEach(el=>el.hidden=el.dataset.settingsPanel130!==panel);
 section.querySelectorAll('[data-settings-tab130]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.settingsTab130===panel)));
}
function parentSettingsJump(id){
 if(!parentOnly()||!['parent-settings-top','kids-cloud-card','storage-health-card','family-backup-tools'].includes(id))return;
 parentSettingsPanel130(id);
 const target=$(id);if(!target||typeof target.scrollIntoView!=='function')return;target.scrollIntoView({block:'start',behavior:'auto'});
 const title=target.querySelector?.('h2,h3');if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
}
function parentSettingsTop(){const section=$('parent-settings-top');if(section&&typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{if(parentMode&&$('parent-settings-top')===section&&(!section.dataset.settingsPanel||section.dataset.settingsPanel==='learning'))parentSettingsJump('parent-settings-top')})}
function damagedProfileSettings(){
 markMainMenu('parent-settings-nav');current=null;draftReset();$('app').innerHTML='<section id="parent-settings-top"><h2>부모 설정 · 기록 복구</h2><p role="alert"><strong>'+(activeProfile==='primary'?'첫째':'둘째')+'의 기록을 읽을 수 없습니다.</strong> 손상 원본에 새 기록을 덮어쓰지 않습니다. 다른 자녀로 전환하거나 아래에서 백업을 복구해 주세요.</p><button onclick="switchProfile()">다른 자녀로 전환</button><button onclick="navigate(parentSecurity)">부모 PIN 관리</button>'+storageHealthCard()+(typeof archiveCard==="function"?archiveCard():"")+longtermCard()+(typeof kidsCloudCard==="function"?kidsCloudCard():"")+'<article class="storage-health" id="family-backup-tools"><h3>백업 및 복원</h3><p>가족 동기화는 정상 기록 복원 전까지 중단합니다. 서버 백업을 내려받아 확인한 뒤 가족 백업 복원으로 적용할 수 있습니다.</p><label>이 자녀 백업 복원 <input type="file" accept=".json" onchange="restore(this.files[0])"></label><button onclick="recoverPrevious()">현재 자녀 복원 직전 기록 복구</button><label>전체 자녀 복원 <input type="file" accept=".json" onchange="restoreFamily(this.files[0])"></label><button onclick="restoreFamilyPrevious()" '+(canRecoverFamily()?'':'disabled')+'>전체 복원 이전으로 되돌리기</button></article></section>';refreshLongtermStatus();if(typeof refreshCloudConflictCopies==='function')refreshCloudConflictCopies();parentSettingsTop()
}
function settings(){if(!parentOnly())return;if(storageBlocked)return damagedProfileSettings();markMainMenu('parent-settings-nav');current=null;$('app').innerHTML=`<section id="parent-settings-top" data-settings-panel="learning"><h2>부모 설정</h2><div class="parent-settings-shortcuts settings-tabs130" aria-label="부모 설정 분류"><button type="button" data-settings-tab130="learning" aria-pressed="true" onclick="parentSettingsJump('parent-settings-top')">학습 설정</button><button type="button" data-settings-tab130="sync" aria-pressed="false" aria-label="☁️ 가족 기기 연결 바로가기" onclick="parentSettingsJump('kids-cloud-card')">가족 기기</button><button type="button" data-settings-tab130="storage" aria-pressed="false" aria-label="💾 저장 상태 바로가기" onclick="parentSettingsJump('storage-health-card')">저장 상태</button><button type="button" data-settings-tab130="backup" aria-pressed="false" aria-label="📦 백업·복원 바로가기" onclick="parentSettingsJump('family-backup-tools')">백업·복원</button></div><div data-settings-panel130="learning">${preschoolActive()?'<p>입학 전에는 초등 진단·요일별 문항 목표를 적용하지 않고 놀이 참여 날짜와 영역만 기록합니다.</p>':''}<p class="muted">기록은 이 브라우저에 보관됩니다. 말로 답하기는 기기의 음성 인식 서비스를 사용하며 브라우저에 따라 음성이 외부 인식 서비스로 전송될 수 있습니다. 앱은 음성 원본을 수집하거나 저장하지 않습니다. 마이크는 선택 사항입니다.</p><p>현재 프로필: ${activeProfile==='primary'?'첫째':'둘째'}</p><button onclick="switchProfile()">다른 자녀로 전환</button><p class="muted">학습 결과는 부모 학습 리포트에서 확인할 수 있어요.</p><label>수학 난이도 <select id="diff">${[["auto","자동"],["0","기초"],["1","기본"],["2","응용"]].map(([v,t])=>`<option value="${v}" ${state.config.difficulty===v?"selected":""}>${t}</option>`).join("")}</select></label><label>초등학교 입학연도 <input id="entryYear" type="number" min="2000" max="2100" value="${state.config.entryYear??(activeProfile==='secondary'?2028:2025)}"></label><h3>요일별 목표 (0은 휴식)</h3><div class="weekday-grid129">${['일','월','화','수','목','금','토'].map((d,i)=>`<label>${d} <input id="day${i}" type="number" min="0" max="60" value="${state.config.days?.[i]??(i===0?state.config.sunday:i===5?state.config.friday:i===6?state.config.weekend:state.config.weekday)}"></label>`).join('')}</div><label>문해력 난이도 <select id="readDiff">${['auto','0','1','2'].map((v,i)=>`<option value="${v}" ${(state.config.levels?.['문해력']||'auto')===v?'selected':''}>${['자동','기초','기본','응용'][i]}</option>`).join('')}</select></label><label>영어 난이도 <select id="engdiff">${['auto','0','1','2'].map((v,i)=>`<option value="${v}" ${(state.config.levels?.['영어']||'auto')===v?'selected':''}>${['자동','기초','기본','응용'][i]}</option>`).join('')}</select></label><button onclick="setConfig()">저장 (새 날짜부터)</button><button onclick="navigate(parentSecurity)">부모 PIN 관리</button></div><div data-settings-panel130="storage" hidden>${storageHealthCard()}${typeof archiveCard==="function"?archiveCard():""}${longtermCard()}${typeof segmentedCard==="function"?segmentedCard():""}</div><div data-settings-panel130="sync" hidden>${typeof kidsCloudCard==="function"?kidsCloudCard():""}</div><div data-settings-panel130="backup" hidden><article class="storage-health" id="family-backup-tools"><h3>백업 및 복원</h3><button type="button" onclick="parentSettingsJump('parent-settings-top')">설정 바로가기로</button><button onclick="backup()">기록 백업</button><button onclick="downloadFamily()">전체 자녀 백업 (임시 입력 포함)</button><p class="muted">가족 백업은 두 자녀 기록과 작성 중 내용이 들어 있는 개인 파일입니다. 가족 외 공유하지 마세요. 부모 PIN·복구 코드는 기기별로 보관하며 백업에 포함되지 않습니다.</p><label>전체 자녀 복원 <input type="file" accept=".json" onchange="restoreFamily(this.files[0])"></label><button onclick="restoreFamilyPrevious()" ${canRecoverFamily()?'':'disabled'}>전체 복원 이전으로 되돌리기</button><button onclick="recoverPrevious()">현재 자녀 복원 직전 기록 복구</button><label>백업 복원 <input type="file" accept="application/json,.json" onchange="restore(this.files[0])"></label></article></div><p class="muted">문항 은행과 학년별 출제 가능 수에 따라 실제 문항 수가 목표보다 적을 수 있습니다. 음성 인식은 기기 및 인터넷 환경에 따라 달라집니다.</p></section>`;draftBind({key:'parent-config',ids:['diff','entryYear','engdiff','readDiff',...Array.from({length:7},(_,i)=>'day'+i)]});refreshLongtermStatus();if(typeof refreshCloudConflictCopies==='function')refreshCloudConflictCopies();if(typeof kidsCloudGuide130==='function')kidsCloudGuide130();if(typeof refreshSegmentedStatus==="function")refreshSegmentedStatus();parentSettingsTop()}function setConfig(){if(!parentOnly())return;if(holdLearning())return;let days=Array.from({length:7},(_,i)=>$('day'+i).value.trim()===''?NaN:Number($('day'+i).value));if(!validDailyTargets(days)){alert('요일별 목표는 0~60 사이의 정수로 입력하세요.');return}let year=Number($('entryYear').value);if(!validEntryYear(year)){alert('입학연도를 확인하세요.');return}state.config.entryYear=year;state.config.difficulty=$('diff').value;state.config.days=days;state.config.levels={'영어':$('engdiff').value,'문해력':$('readDiff').value};if(save()){draftClear('parent-config');renderRole();settings()}}async function restore(file){if(!parentOnly())return;if(!file)return;try{let x=JSON.parse(await file.text());if(!parentMode)return;if(!validProfile(x,activeProfile))throw Error('invalid');if(!confirm('현재 기록을 백업 파일로 교체할까요?'))return;const id=activeProfile;state=typeof replaceProfilePrepared==='function'?await replaceProfilePrepared(id,x,()=>{if(!parentMode||activeProfile!==id)throw Error('source changed')}):replaceProfile(id,x);saveFailed=false;state.config.difficulty ||= 'auto';state.config.friday ??=15;state.config.sunday ??=15;draftClear('parent-config');settings()}catch{alert('복원 실패: 기존 기록은 유지됩니다. 백업 파일과 저장 공간을 확인하세요.')}}async function recoverPrevious(){if(!parentOnly())return;try{let raw=localStorage.getItem(profileKey(activeProfile)+'-before-restore');if(!raw)throw Error('missing');let x=profileFromRaw(activeProfile,raw);if(!validProfile(x,activeProfile))throw Error('invalid');if(confirm('복원 직전 기록으로 되돌릴까요?')){const id=activeProfile;state=typeof replaceProfilePrepared==='function'?await replaceProfilePrepared(id,x,()=>{if(!parentMode||activeProfile!==id)throw Error('source changed')}):replaceProfile(id,x);location.reload()}}catch{alert('복구 가능한 기록이 없습니다.')}}function backup(){if(!parentOnly())return;try{if(saveFailed||storageBlocked){alert('저장 상태가 확인되지 않았습니다. 원본 긴급 백업을 사용해 주세요.');return}exportJson({...committedProfile(activeProfile),profile:activeProfile},'learning-'+activeProfile+'-backup-'+today()+'.json')}catch{alert('기록 백업 실패. 원본 긴급 백업을 사용해 주세요.')}}function switchProfile(){if(!parentOnly())return;selectProfile(activeProfile==='primary'?'secondary':'primary')}
function selectChildProfile(id){if(parentMode||!['primary','secondary'].includes(id))return;if(id===activeProfile){const el=typeof document.querySelector==='function'?document.querySelector('.profile-card[data-profile="'+id+'"]'):null;greetExplorer(el);return}selectProfile(id)}
function selectProfile(id){
 if(!familyIds.includes(id)||id===activeProfile)return;
 // Quarantined placeholder is never saved. Let a healthy sibling be selected;
 // a shared unresolved journal still blocks both profiles after reload.
 if(storageBlocked&&(profileQuarantined(activeProfile)||storageJournalBlocked)){
  if(archiveBootPending||typeof archiveManualBusy==="boolean"&&(archiveManualBusy||archiveRestoreBusy))return;
 }else{
  if(holdLearning())return;try{checkSnapshot(activeProfile);for(const g of draftGroups){const field=g.ids.find(x=>$(x));if(field&&draftSaveId(field)!==true)throw Error('draft unavailable')}}catch{alert('임시 입력 또는 기록 저장 상태를 확인해 주세요.');return}if(!save())return;
 }
 try{localStorage.setItem('learning-active-profile',id);if(localStorage.getItem('learning-active-profile')!==id)throw Error('selection readback')}catch{alert('프로필 전환 실패');return}stopVoice();location.reload()
}
function explorerProfile(id){try{return id===activeProfile?state:profileFromRaw(id,localStorage.getItem(profileKey(id)))}catch{return freshProfile()}}
function characterOptions(){return explorerNames.map((name,i)=>[i,name])}
function profileCharacter(id){const raw=explorerProfile(id),latest=explorerActive139(raw,'character');if(latest!==null)return latest;const newer=typeof explorerActive132==='function'?explorerActive132(raw,'character'):null;if(newer!==null)return newer;const extra=explorerActive97(raw,'character'),n=raw.explorerStyle?.character;if(extra!==null)return extra;if(explorerOwned(raw,explorerItem('character',n)))return n;if(Number.isInteger(raw.profileCharacter)&&raw.profileCharacter>=0&&raw.profileCharacter<6)return raw.profileCharacter;return id==='primary'?1:4}
function profileAccessory(id){const raw=explorerProfile(id),latest=explorerActive139(raw,'accessory');if(latest!==null)return latest;const newer=typeof explorerActive132==='function'?explorerActive132(raw,'accessory'):null;if(newer!==null)return newer;const extra=explorerActive97(raw,'accessory'),n=raw.explorerStyle?.accessory;if(extra!==null)return extra;if(explorerOwned(raw,explorerItem('accessory',n)))return n;return Number.isInteger(raw.profileAccessory)&&raw.profileAccessory>=0&&raw.profileAccessory<4?raw.profileAccessory:0}
function profileBackground(id){const raw=explorerProfile(id),latest=explorerActive139(raw,'background');if(latest!==null)return latest;const newer=typeof explorerActive132==='function'?explorerActive132(raw,'background'):null;if(newer!==null)return newer;const extra=explorerActive97(raw,'background'),n=raw.explorerStyle?.background;if(extra!==null)return extra;return explorerOwned(raw,explorerItem('background',n))?n:0}
function profilePet132(id){const p=explorerProfile(id);return explorerActive139(p,'pet')??explorerActive132(p,'pet')??0}
function renderProfilePicker(){const el=$('profile-picker');if(!el)return;el.hidden=parentMode;el.innerHTML=familyIds.map(id=>{const index=profileCharacter(id),nickname=typeof explorerNickname132==='function'?explorerNickname132(explorerProfile(id)):'',label=nickname||explorerNames[index];return '<button type="button" class="profile-card" aria-pressed="'+(id===activeProfile)+'" data-profile="'+id+'" onclick="selectChildProfile(this.dataset.profile)">'+explorerPortrait(index,profileAccessory(id),true,profileBackground(id),id===activeProfile?'idle':'static',profilePet132(id))+'<strong>'+(id==='primary'?'첫째':'둘째')+'</strong><small>'+(id===activeProfile?(storageBlocked?'기록 확인 필요':nickname?learningEscape(nickname)+' · 학습 중':'학습 중'):learningEscape(label))+'</small></button>'}).join('')+'<button type="button" class="character-customize" onclick="navigate(characterScreen)"><span aria-hidden="true">✦ </span>내 캐릭터 꾸미기</button><div id="profile-wallet127" hidden></div>'}
function refreshProfileWallet127(){
 const el=$('profile-wallet127');if(!el)return;
 if(parentMode||storageBlocked||archiveBootPending){el.hidden=true;return}
 const g=explorerRewardSummary(state);el.innerHTML='<span class="profile-level127"><strong>Lv. '+g.level+'</strong><progress aria-label="다음 탐험 레벨" max="60" value="'+g.progress+'"></progress><small>'+g.next+' XP 남음</small></span><strong class="profile-coins127">🪙 탐험가 코인 '+g.coins+'</strong>';el.hidden=false;
}
function explorerRewardPanel(s,compact=false,reward=null){
 const g=reward||explorerRewardSummary(s);
 return '<div class="explorer-wallet'+(compact?' compact-wallet':'')+'"><div class="wallet-level"><strong>🏅 Lv. '+g.level+' · 탐험가</strong><progress aria-label="다음 탐험 레벨" max="60" value="'+g.progress+'"></progress><small>다음 레벨까지 '+g.next+' XP · 누적 '+g.xp+' XP</small></div><div class="wallet-coins"><strong>🪙 '+g.coins+' 코인</strong><small>학습으로 얻은 꾸미기 전용</small></div></div>'+(parentMode&&g.shortfall>0?'<p class="storage-health" role="status">코인 정산 부족 '+learningEscape(String(g.shortfall))+'개 · 누적 획득 '+g.earned+'개, 사용 '+g.spent+'개. 구매 기록은 유지됩니다. 가족 기기를 모두 최신 버전으로 업데이트한 뒤 동기화 상태를 확인하세요.</p>':'')
}
function explorerShopButton(kind,k,selected,g,i,a,b,pet=0){
 const item=explorerItem(kind,k),gate=explorerEligibility139(state,item,g),owned=gate.unlocked,ready=owned||gate.canBuy,fn=kind==='character'?'chooseCharacter':kind==='accessory'?'chooseAccessory':kind==='pet'?'choosePet132':'chooseBackground';
 const pic=kind==='character'?explorerPortrait(k,a,true,b,'static',pet):explorerItemArt95(kind,k);
 const milestone='학습 '+gate.days+'/'+gate.required+'일 · Lv. '+item.level;const status=owned?(selected?'착용 중':'사용 가능'):!gate.gate?milestone+(item.price>0?' · '+item.price+' 코인':''):ready?item.price+' 코인으로 열기':item.price+' 코인 필요';
 const tier=kind==='pet'&&k>0?'학습 보상':item.price>0?'코인 아이템':item.level===1?'기본 제공':'레벨 보상';
 const actionName=owned?item.name:item.price===0?item.name+' 학습 '+gate.required+'일 및 레벨 '+item.level+' 해금':item.name+' '+item.price+'코인으로 열기';
 return '<article class="shop-tile95"><button type="button" data-shop-item="'+item.id+'" aria-label="'+learningEscape(actionName)+'" aria-pressed="'+selected+'" '+(!ready?'disabled':'')+' onclick="'+(owned?fn+'('+k+')':'unlockExplorer(&#39;'+kind+'&#39;,'+k+')')+'">'+pic+'<strong>'+learningEscape(item.name)+'</strong>'+(tier?'<span class="shop-tier132">'+tier+'</span>':'')+'<small class="shop-status">'+status+'</small></button><button type="button" class="shop-preview95" aria-label="'+learningEscape(item.name+' 미리보기')+'" onclick="previewExplorer95(&#39;'+kind+'&#39;,'+k+')">미리보기</button></article>'
}
let explorerPreview95=null,explorerPreviewTarget98=null;
function explorerPreviewDecision98(item,g,unlocked,selected,eligibility=null){
 if(!item)return {disabled:true,label:'미리 볼 아이템을 골라요',detail:''};
 if(selected)return {disabled:true,label:'이미 착용 중',detail:'현재 사용 중인 아이템이에요.'};
 if(unlocked)return {disabled:false,label:'미리 본 아이템 착용',detail:'이 아이템만 착용해요. 코인 차감 없음.'};
 if(eligibility?eligibility.canBuy:item.price>0&&g.level>=item.level&&g.coins>=item.price)return {disabled:false,label:item.price+' 코인으로 열고 착용',detail:'코인을 사용하기 전에 한번 더 확인해요.'};
 const detail=eligibility&&!eligibility.gate?'학습 '+eligibility.days+'/'+eligibility.required+'일 · 탐험 레벨 '+item.level+'에서 열려요.':g.level<item.level?'탐험 레벨 '+item.level+'에 열려요.':item.price+' 코인이 필요해요.';
 return {disabled:true,label:'아직 잠겨 있어요',detail};
}
function renderExplorerPreviewAction98(item,saved){
 const button=$('explorer-preview-apply98'),back=$('explorer-preview-return98'),detail=$('explorer-preview-detail98');
 if(!button||!back||!detail)return;
 const g=explorerRewardSummary(state),gate=explorerEligibility139(state,item,g),d=explorerPreviewDecision98(item,g,gate.unlocked,item&&saved[item.kind]===item.index,gate);
 button.hidden=!item;button.disabled=d.disabled;button.textContent=d.label;detail.textContent=d.detail;back.hidden=!explorerPreviewTarget98;const reset=$('explorer-preview-reset129');if(reset)reset.hidden=!item||!explorerPreview95||Object.keys(saved).every(k=>explorerPreview95[k]===saved[k]);
}
function plazaTile98(item,preview=false){
 if(!item||typeof document.querySelector!=='function')return false;
 selectShopPanel130(item.kind);const card=document.querySelector('[data-shop-item="'+item.id+'"]')?.closest?.('.shop-tile95');
 if(!card)return false;
 card.scrollIntoView?.({block:'center',behavior:'auto'});
 (preview?card.querySelector('.shop-preview95'):card.querySelector('[data-shop-item]'))?.focus?.({preventScroll:true});
 return true;
}
function returnExplorerPreview98(){
 const target=explorerPreviewTarget98;if(!target)return false;
 return plazaTile98(target,true);
}
function applyExplorerPreview98(){
 if(parentMode||!explorerPreviewTarget98||!document.querySelector?.('.character-preview'))return false;
 const item=explorerPreviewTarget98,g=explorerRewardSummary(state),gate=explorerEligibility139(state,item,g),owned=gate.unlocked;
 const saved={character:profileCharacter(activeProfile),accessory:profileAccessory(activeProfile),background:profileBackground(activeProfile),pet:profilePet132(activeProfile)};
 if(explorerPreviewDecision98(item,g,owned,saved[item.kind]===item.index,gate).disabled)return false;
 if(!owned&&item.price>0&&!confirm(item.name+'을(를) '+item.price+' 코인으로 열고 착용할까요?'))return false;
 return changeExplorer(item.kind,item.index,!owned);
}
function previewExplorer95(kind,k){
 if(parentMode||!document.querySelector?.('.character-preview'))return false;
 const saved={character:profileCharacter(activeProfile),accessory:profileAccessory(activeProfile),background:profileBackground(activeProfile),pet:profilePet132(activeProfile)},item=kind==='current'?null:explorerItem(kind,k);
 if(kind!=='current'&&!item)return false;const p=document.querySelector('.character-preview .explorer-greet');
 if(!p)return false;if(!item){explorerPreview95={...saved};explorerPreviewTarget98=null}else{explorerPreview95=explorerPreview95||{...saved};explorerPreview95[kind]=k;explorerPreviewTarget98=item}const {character:i,accessory:a,background:b,pet}=explorerPreview95;p.innerHTML=explorerPortrait(i,a,true,b,'idle',pet);
 $('explorer-preview-name95').textContent=explorerNames[i];
 $('explorer-preview-style95').textContent=explorerAccessories[a]+' · '+explorerBackgrounds[b]+(pet?' · '+explorerPets132[pet]:'');
 $('explorer-preview-note95').textContent=item?'미리보기 · 기록이나 코인은 바뀌지 않아요.':'현재 착용 중';
 renderExplorerPreviewAction98(item,saved);
 if(item){document.querySelector('.character-preview')?.scrollIntoView?.({block:'start',behavior:'auto'});$('explorer-preview-return98')?.focus?.({preventScroll:true})}
 return true
}

function explorerShopOrder132(kind,n){const order=Array.from({length:n},(_,i)=>i),base=i=>{const item=explorerItem(kind,i);return item.price===0&&item.level===1?0:1};return order.sort((a,b)=>base(a)-base(b)||a-b)}
function characterScreen(category='character'){
 if(parentMode)return;markMainMenu(null);stopVoice();draftReset();current=null;const i=profileCharacter(activeProfile),a=profileAccessory(activeProfile),b=profileBackground(activeProfile),pet=profilePet132(activeProfile),g={...explorerRewardSummary(state),legacyLevel139:explorerOldReward139(state).level};explorerPreview95={character:i,accessory:a,background:b,pet};explorerPreviewTarget98=null;
 $('app').innerHTML='<section class="explorer-shop"><h2>내 탐험 캐릭터</h2><p>좋아하는 탐험가를 골라 꾸며요. 새 컬렉션은 서로 다른 날에 꾸준히 학습하고 레벨을 올리면 열려요. 잠긴 아이템도 미리 볼 수 있어요.</p>'+explorerRewardPanel(state,false,g)+'<div class="character-preview"><button type="button" class="explorer-greet" aria-label="캐릭터 인사하기" onclick="greetExplorer(this)">'+explorerPortrait(i,a,true,b,'idle',pet)+'</button><div><p class="art95-kicker">나의 탐험가</p><h3 id="explorer-preview-name95">'+explorerNames[i]+'</h3><p id="explorer-preview-style95">'+explorerAccessories[a]+' · '+explorerBackgrounds[b]+(pet?' · '+explorerPets132[pet]:'')+'</p><p id="explorer-preview-note95" class="art95-preview-label" aria-live="polite">현재 착용 중</p><div class="shop-preview-actions98"><button type="button" id="explorer-preview-apply98" hidden disabled onclick="applyExplorerPreview98()">미리 본 아이템 착용</button><button type="button" id="explorer-preview-return98" hidden onclick="returnExplorerPreview98()">목록으로 돌아가기</button><button type="button" id="explorer-preview-reset129" class="shop-preview-reset95" hidden onclick="previewExplorer95(&#39;current&#39;,0)">원래 착용 보기</button></div><p id="explorer-preview-detail98" aria-live="polite"></p><small>'+(activeProfile==='primary'?'첫째':'둘째')+'의 캐릭터</small><p id="explorer-greeting-message" class="explorer-greeting-message" aria-live="polite">캐릭터를 눌러 인사해 봐요!</p><div class="explorer-motion139" aria-label="캐릭터 동작"><button type="button" onclick="playExplorerMotion139(&#39;dance&#39;)">춤추기</button><button type="button" onclick="playExplorerMotion139(&#39;spin&#39;)">빙글 돌기</button><button type="button" onclick="playExplorerMotion139(&#39;think&#39;)">생각하기</button><button type="button" onclick="playExplorerMotion139(&#39;pet&#39;)">펫과 놀기</button></div></div></div><form class="explorer-name-form132" onsubmit="event.preventDefault();saveExplorerName132()"><label for="explorer-nickname132">내 탐험가 이름</label><div><input id="explorer-nickname132" type="text" maxlength="40" autocomplete="off" placeholder="별명을 입력해요" value="'+learningEscape(explorerNickname132(state))+'"><button type="submit">이름 저장</button></div><small id="explorer-name-status132" role="status">이름은 자녀별로 저장돼요.</small></form><div class="shop-jump shop-jump98" aria-label="꾸미기 종류 선택"><button data-shop-tab130="character" aria-pressed="true" onclick="scrollExplorerShop(&#39;shop-characters&#39;)">캐릭터</button><button data-shop-tab130="accessory" aria-pressed="false" onclick="scrollExplorerShop(&#39;shop-accessories&#39;)">액세서리</button><button data-shop-tab130="background" aria-pressed="false" onclick="scrollExplorerShop(&#39;shop-backgrounds&#39;)">배경</button><button data-shop-tab130="pet" aria-pressed="false" onclick="scrollExplorerShop(&#39;shop-pets132&#39;)">펫</button></div><div data-shop-panel130="character"><h3 id="shop-characters">캐릭터 · '+explorerNames.length+'종</h3><div class="character-grid">'+explorerShopOrder132('character',explorerNames.length).map(k=>explorerShopButton('character',k,k===i,g,i,a,b,pet)).join('')+'</div></div><div data-shop-panel130="accessory" hidden><h3 id="shop-accessories">액세서리 · '+explorerAccessories.length+'종</h3><div class="accessory-grid">'+explorerShopOrder132('accessory',explorerAccessories.length).map(k=>explorerShopButton('accessory',k,k===a,g,i,a,b,pet)).join('')+'</div></div><div data-shop-panel130="background" hidden><h3 id="shop-backgrounds">배경 · '+explorerBackgrounds.length+'종</h3><div class="character-grid background-grid">'+explorerShopOrder132('background',explorerBackgrounds.length).map(k=>explorerShopButton('background',k,k===b,g,i,a,b,pet)).join('')+'</div></div><div data-shop-panel130="pet" hidden><h3 id="shop-pets132">펫 · 보상 '+(explorerPets132.length-1)+'종</h3><p>꾸준히 학습한 날짜와 레벨로 만나는 친구예요. 펫은 코인으로 살 수 없어요.</p><div class="character-grid pet-grid132">'+explorerPets132.map((_,k)=>explorerShopButton('pet',k,k===pet,g,i,a,b,pet)).join('')+'</div></div><details class="reward-rules"><summary>경험치와 코인은 어떻게 모아요?</summary><p>새 학습 한 문항 +2 XP, 5문항마다 1코인. 한 과목 완료 +8 XP·2코인, 배정된 하루 학습 완료 +10 XP·3코인.</p><p>처음 성공한 오답 복습 +3 XP, 다섯 문제마다 1코인. 자유학습 5문항 완료는 과목별 하루 1번 +5 XP·1코인, 입학 전 일일 놀이 완료 +15 XP·3코인.</p><p>틀렸어도 새 문제를 진지하게 풀면 경험치를 얻어요. 같은 문제 재채점이나 게임 반복으로 코인을 받지 않아요. 별은 기존 마을과 탐험 친구에 사용하는 별도 보상이에요. 실제 돈이나 결제는 없어요.</p></details>'+(g.shortfall?'<p class="muted">복원된 학습 기록과 아이템의 잔액 차이가 있어요. 이미 가진 꾸밈은 유지하며 새 구매는 코인이 충분할 때만 가능해요.</p>':'')+'<button onclick="navigate(home)">학습 화면으로</button></section>';selectShopPanel130(category);draftBind({key:'ui-explorer-name132',ids:['explorer-nickname132']})
}
function saveExplorerName132(){
 if(parentMode||holdLearning())return false;const input=$('explorer-nickname132'),status=$('explorer-name-status132');if(!input||!status)return false;const name=normalizeExplorerName132(input.value);if(!validExplorerName132(name)){status.textContent='20글자 이내로 이름을 적어 주세요.';return false}
 const old=state.explorerName132;state.explorerName132=name;if(!save(true)){if(old===undefined)delete state.explorerName132;else state.explorerName132=old;status.textContent='이름을 저장하지 못했어요. 입력은 그대로 유지돼요.';return false}
 input.value=name;draftClear('ui-explorer-name132');renderProfilePicker();status.textContent=name?'이름을 저장했어요!':'기본 이름으로 돌아왔어요.';return true
}
// Presentation only: no save, reward, audio or navigation changes.
const explorerMotionTimers=new WeakMap();
function greetExplorer(el){
 if(!el||typeof el.querySelector!=='function')return false;
 const svg=el.querySelector('.explorer-portrait');if(!svg)return false;
 const message=$('explorer-greeting-message');if(message)message.textContent='안녕! 오늘도 함께 탐험하자! 👋';
 if(typeof window!=='undefined'&&typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return true;
 const timer=explorerMotionTimers.get(svg);if(timer)clearTimeout(timer);
 svg.classList.remove('explorer-greeting','explorer-dance139','explorer-spin139','explorer-think139','explorer-playpet139');void svg.getBoundingClientRect().width;
 svg.classList.add('explorer-greeting');
 const id=setTimeout(()=>{svg.classList.remove('explorer-greeting');explorerMotionTimers.delete(svg)},900);explorerMotionTimers.set(svg,id);return true
}
// A finite, decorative action. It never saves learning or grants rewards.
function playExplorerMotion139(kind){
 const moves={dance:['explorer-dance139','신나게 춤춰요! 🎵',1400],spin:['explorer-spin139','빙글, 안녕! ✨',900],think:['explorer-think139','음, 좋은 생각이 떠오르려 해요. 💭',1200],pet:['explorer-playpet139','우리 함께 놀자! 🐾',1250]},move=moves[kind];
 if(parentMode||!move)return false;const svg=document.querySelector?.('.character-preview .explorer-portrait'),message=$('explorer-greeting-message');if(!svg||!message)return false;
 if(kind==='pet'&&svg.getAttribute('data-pet')==='0'){message.textContent='펫을 만나면 함께 놀 수 있어요.';return false}
 message.textContent=move[1];
 const timer=explorerMotionTimers.get(svg);if(timer)clearTimeout(timer);
 for(const x of Object.values(moves))svg.classList.remove(x[0]);svg.classList.remove('explorer-greeting');
 if(typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return true;
 void svg.getBoundingClientRect().width;svg.classList.add(move[0]);explorerMotionTimers.set(svg,setTimeout(()=>{svg.classList.remove(move[0]);explorerMotionTimers.delete(svg)},move[2]));
 return true
}
function explorerCelebrationMarkup(label){
 return '<div class="explorer-celebration" role="status">'+explorerPortrait(profileCharacter(activeProfile),profileAccessory(activeProfile),true,profileBackground(activeProfile),'celebrate',profilePet132(activeProfile))+'<span>'+learningEscape(label)+' 🎉</span></div>'
}
function showExplorerCelebration(label){
 const el=$('feedback');if(!el||typeof el.insertAdjacentHTML!=='function'||typeof document.querySelector!=='function'||document.querySelector('.explorer-celebration'))return;
 el.insertAdjacentHTML('afterend',explorerCelebrationMarkup(label))
}
function selectShopPanel130(kind){if(!['character','accessory','background','pet'].includes(kind))kind='character';const shop=document.querySelector?.('.explorer-shop');if(!shop)return;shop.querySelectorAll('[data-shop-panel130]').forEach(e=>e.hidden=e.dataset.shopPanel130!==kind);shop.querySelectorAll('[data-shop-tab130]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.shopTab130===kind)))}
function scrollExplorerShop(id){const kind={'shop-characters':'character','shop-accessories':'accessory','shop-backgrounds':'background','shop-pets132':'pet'}[id];if(kind){selectShopPanel130(kind);$(id)?.scrollIntoView?.({block:'start'})}}
function saveIdentity(key,value){const before=state[key];state[key]=value;if(!save(true)){if(before===undefined)delete state[key];else state[key]=before;alert(rewardRetryMessage81(studySaveRetrySafe()));return false}renderProfilePicker();characterScreen();return true}
function changeExplorer(kind,index,buy=false){
 if(parentMode||holdLearning()||!flushDrafts79())return false;
 const item=explorerItem(kind,index);if(!item)return false;
 const gate=explorerEligibility139(state,item),owned=gate.unlocked;if(!owned&&(!buy||!gate.canBuy))return false
 const priorStyle=state.explorerStyle,priorCharacter=state.profileCharacter,priorAccessory=state.profileAccessory;
 const oldStyle=priorStyle||{version:1,owned:[]},style={...oldStyle,owned:oldStyle.owned.slice()};
 if(!owned&&item.price>0&&!explorerNewItem132(item))style.owned.push(item.id);
 const earned=new Set(oldStyle.freeEarned95||[]);for(const id of Object.keys(explorerLevelGate95)){const prior=explorerItemById(id);if(legacyEquipped95(state,prior))earned.add(id)}if(explorerLevelGate95[item.id])earned.add(item.id);if(earned.size)style.freeEarned95=[...earned];
 if(explorerNewItem139(item)){
  const prev=style.extra139||{version:1,earned:[],active:{}};
  style.extra139={version:1,earned:[...new Set([...prev.earned,item.id])],active:{...prev.active,[kind]:{index,base:explorerBaseToken139(state,kind)}}};
 }else{
  if(style.extra139?.active?.[kind]){style.extra139={...style.extra139,active:{...style.extra139.active}};delete style.extra139.active[kind]}
 if(explorerNewItem132(item)){
  const prev=style.extra132||{version:1,earned:[],active:{}};
  style.extra132={version:1,earned:[...new Set([...prev.earned,item.id])],active:{...prev.active,[kind]:{index,base:explorerBaseToken132(state,kind)}}};
 }else{
  if(style.extra132?.active?.[kind]){style.extra132={...style.extra132,active:{...style.extra132.active}};delete style.extra132.active[kind]}
 if(explorerNewItem97(item)){
  const prev=style.extra97||{version:1,earned:[],active:{}};
  style.extra97={version:1,earned:[...new Set([...prev.earned,item.id])],active:{...prev.active,[kind]:{index,base:explorerBaseToken97(state,kind)}}};
 }else{
  if(style.extra97?.active?.[kind]){style.extra97={...style.extra97,active:{...style.extra97.active}};delete style.extra97.active[kind]}
  if(kind==='character'&&index<6){state.profileCharacter=index;delete style.character}
 else if(kind==='accessory'&&index<4){state.profileAccessory=index;delete style.accessory}
 else if(kind==='background'&&index===0)delete style.background;
 else style[kind]=index;
 }
 }
 }
 if(priorStyle||style.extra97||style.extra132||style.extra139||style.owned.length||style.freeEarned95?.length||style.character!=null||style.accessory!=null||style.background!=null)state.explorerStyle=style;
 if(!save(true)){if(priorStyle===undefined)delete state.explorerStyle;else state.explorerStyle=priorStyle;if(priorCharacter===undefined)delete state.profileCharacter;else state.profileCharacter=priorCharacter;if(priorAccessory===undefined)delete state.profileAccessory;else state.profileAccessory=priorAccessory;alert(rewardRetryMessage81(studySaveRetrySafe()));return false}
 renderProfilePicker();characterScreen(kind);plazaTile98(item);return true
}
function chooseCharacter(i){return changeExplorer('character',i)}
function chooseAccessory(i){return changeExplorer('accessory',i)}
function chooseBackground(i){return changeExplorer('background',i)}
function choosePet132(i){return changeExplorer('pet',i)}
function unlockExplorer(kind,i){const item=explorerItem(kind,i);if(explorerNewItem132(item)&&item.price>0&&!explorerEligibility139(state,item).unlocked){if(parentMode||!explorerEligibility139(state,item).canBuy)return false;if(!confirm(item.name+'을(를) '+item.price+' 코인으로 열고 착용할까요?'))return false}return changeExplorer(kind,i,true)}
// UI-only focus preference uses the existing profile-scoped auxiliary store.
// It is independent of scores, and a failed save cannot trap a child in focus mode.
const studyFocusOverrides={};
function appBuildLabel(){return typeof document.querySelector==='function'?(document.querySelector('meta[name="learning-build"]')?.content||'개발판'):'개발판'}
function studyFocusPreference(id=activeProfile){return Object.hasOwn(studyFocusOverrides,id)?studyFocusOverrides[id]:readDraft(id,'ui-study-focus')?.enabled==='true'}
function placeAppForIntro(intro=false){
 const el=$('app'),anchor=intro?$('child-nav'):typeof document.querySelector==='function'?document.querySelector('main>footer.asset-credit'):null;
 if(el&&anchor&&typeof anchor.before==='function'&&el.nextElementSibling!==anchor)anchor.before(el)
}
function activeStudyPanel(){return typeof document.querySelector==='function'?document.querySelector('#app>.study-screen'):null}
function studyContextLabel(panel){const kind=panel?.dataset?.studyKind;let label=({daily:subject+' 학습',review:'오답 복습',practice:'단원 연습',diagnostic:'기초 진단',reflection:'생각 쓰기',preschool:'그림 놀이','preschool-placement':'입학 전 수준 확인'}[kind]||'학습 중');if(kind==='diagnostic'&&diagnosticSession)label+=' '+(diagnosticSession.results.length+1)+'/'+diagnosticSession.qs.length;return (activeProfile==='primary'?'첫째':'둘째')+' · '+label}
// Group controls by their actual function without changing buttons or inputs,
// event handlers, grading or accessible names.
function lockStudySubmission93(){
 const q=current,panel=activeStudyPanel();if(!q?.attemptSaved||!panel||!['daily','review','practice'].includes(panel.dataset.studyKind))return;
 for(const b of panel.querySelectorAll('[data-study-submit],.answer-choices button,button[onclick="listen()"]'))b.disabled=true;
 const answer=$('answer');if(answer)answer.readOnly=true;
 const work=$('work-note');if(work)work.readOnly=true;const workVoice=$('work-note-voice127');if(workVoice)workVoice.disabled=true;
}
function syncStudyChoice(){
 if(typeof document.querySelectorAll!=='function')return;
 const q=current,answer=$('answer')?.value;
 for(const [i,b] of Array.from(document.querySelectorAll('#app .answer-choices button')).entries())b.setAttribute('aria-pressed',String(!!q?.opts&&q.opts[i]===answer))
}
function selectStudyChoice(i){
 if(!current?.opts||!Number.isInteger(i)||i<0||i>=current.opts.length||!$('answer')||current.attemptSaved)return;
 $('answer').value=current.opts[i];for(const b of document.querySelectorAll?.('#app .answer-choices button')||[])b.removeAttribute('data-choice-result');draftSaveId('answer');syncStudyChoice()
}
if(typeof document.addEventListener==='function')document.addEventListener('input',e=>{if(e.target?.id==='answer')syncStudyChoice()});
function refreshLearningDay144(){if(document.hidden||typeof document.querySelector!=='function'||parentMode)return;if(document.querySelector('[data-study-kind="daily"]'))dailyDayBoundary79();else if(document.querySelector('[data-study-kind="preschool"]'))preschoolDayBoundary80()}
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',refreshLearningDay144);
if(typeof window!=='undefined'&&typeof window.addEventListener==='function')window.addEventListener('pageshow',refreshLearningDay144);

function studyChoiceNumbers(root){
 if(!root)return;for(const [i,b] of Array.from(root.querySelectorAll('button')).entries()){
  if(b.dataset.choiceNumber)return;
  const label=b.getAttribute('aria-label')||b.textContent.trim();if(!label)return;b.dataset.choiceNumber=String(i+1);b.setAttribute('aria-label',label);
  const n=document.createElement('span'),t=document.createElement('span');n.className='choice-number';n.setAttribute('aria-hidden','true');n.textContent=String(i+1);t.className='choice-label';t.textContent=label;b.replaceChildren(n,t)
 }
}
function decorateStudyAudio(panel){
 if(!panel||typeof panel.querySelectorAll!=='function')return;
 for(const b of panel.querySelectorAll('button')){
  const label=b.textContent.trim();let icon='';
  if(label==='문제 듣기'||label==='보기 듣기'||label==='원리 듣기'||label==='해설 듣기')icon='🔊';
  else if(label.startsWith('영어 듣기')||label==='상대방 말 듣기'||label==='영어 상황·질문 듣기'||label==='한글 소리 듣기'||label.startsWith('내 대답 듣기'))icon='🎧';
  else if(label==='말로 답하기')icon='🎙️';
  else if(label==='글로 보기 · 듣기 대체'||label==='소리가 안 들려요')icon='📝';
  if(!icon)continue;b.dataset.actionIcon=icon;b.setAttribute('aria-label',label);if(icon!=='🎙️'&&icon!=='📝'&&!b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed','false')
 }
}
function groupStudyControls(panel,q){
 if(!panel||panel.dataset.grouped||!['daily','review','practice','diagnostic','preschool'].includes(panel.dataset.studyKind))return;
 panel.dataset.grouped='true';
 const children=Array.from(panel.children),button=fn=>children.filter(x=>x.tagName==='BUTTON'&&fn(x.getAttribute('onclick')||'',x)),id=x=>children.find(el=>el.id===x);
 const group=(nodes,label,cls)=>{
  nodes=nodes.filter(n=>n&&n.parentElement===panel);if(!nodes.length)return;
  const box=document.createElement('div'),h=document.createElement('div');box.className='study-group '+cls;box.setAttribute('role','group');box.setAttribute('aria-label',label);h.className='study-group-title';h.textContent=label;nodes[0].before(box);box.append(h,...nodes)
 };
 const listening=button(v=>v.startsWith('speak(')||v.startsWith('readStudyPrompt146(')||v.startsWith('readAnswerAudio(')||v.startsWith('englishTranscript(')||v.startsWith('readEnglishReply(')||v.startsWith('preschoolReadChoices(')||v.startsWith('preschoolListen86(')||v.startsWith('preschoolTextCue('));group([...listening,id('english-transcript'),id('listening-status94'),id('reading-support-status146'),id('pre-cue')],'🔊 듣기','study-listen-group');
 const submit=children.find(n=>n.hasAttribute('data-study-submit'));const choices=children.find(n=>(n.classList.contains('answer-choices')||n.classList.contains('pre-choices'))),regular=!!(choices?.classList.contains('answer-choices')&&q?.opts?.length);if(choices?.querySelector('button')){studyChoiceNumbers(choices);group(regular?[choices,submit,id('hint-skip'),id('feedback'),id('day-rollover')]:[choices,id('pre-feedback'),id('pre-day-changed')],regular?'보기에서 답 고르고 확인':'보기에서 답 고르기',regular?'study-choice-group study-submit-group':'study-choice-group')}
 const entry=id('answer'),voice=button(v=>v==='listen()')[0];group([entry,voice],q?.opts?.length?'✍ 직접 입력 또는 말하기 (선택)':'✍ 답을 직접 입력하거나 말해요','study-entry-group');
 const note=id('work-note'),noteLabel=children.find(n=>n.classList.contains('work-note-label')),noteVoice=id('work-note-voice127')?.parentElement,noteNext=noteVoice?.nextElementSibling||note?.nextElementSibling,noteHelp=noteNext?.classList.contains('muted')?noteNext:null;group([noteLabel,note,noteVoice,noteHelp],'💡 풀이 생각','study-note-group');
 if(!regular)group([submit,id('hint-skip'),id('feedback'),id('day-rollover')],'✅ 답 확인','study-submit-group');
 const nav=children.filter(n=>n.tagName==='BUTTON'&&(n.id==='next'||n.id==='pre-next'||n.id==='answer-explanation'||['건너뛰기','쉬기','모르겠어요 · 다음','잠시 쉬기','다음 문제','다음 복습','복습 결과'].includes(n.textContent.trim())));group(nav,'학습 진행','study-nav-group');
 const kind=panel.dataset.studyKind,dockActions=['daily','review','practice'].includes(kind)?[submit,id('next')]:kind==='diagnostic'?[submit,button(v=>v.startsWith("diagnosticAnswer(")&&v.includes(',true'))[0]]:kind==='preschool'?[id('pre-next'),button(v=>v==='preschoolNext(true)')[0]]:[];
 if(dockActions.length===2&&dockActions.every(Boolean)){
   const dock=document.createElement('div');dock.className='study-action-dock93';dock.setAttribute('role','group');dock.setAttribute('aria-label',kind==='diagnostic'?'진단 답 확인과 건너뛰기':kind==='preschool'?'다음 놀이와 건너뛰기':'답 확인과 다음 문제');dock.append(...dockActions);panel.append(dock);
   // Keep DOM and reading order consistent; only wide landscape uses two columns.
   const columns=document.createElement('div'),left=document.createElement('div'),right=document.createElement('div');columns.className='study-columns93';left.className='study-problem93';right.className='study-response93';
   const blocks=Array.from(panel.children).filter(n=>n!==dock&&!['H2','PROGRESS'].includes(n.tagName)&&!(n.tagName==='BUTTON'&&n.textContent.startsWith('←')));
   for(const n of blocks){const response=n.matches('.study-choice-group,.study-entry-group,.study-note-group,.study-submit-group,.study-nav-group');(response?right:left).append(n)}
   columns.append(left,right);dock.before(columns);
 }
 studyChoiceNumbers(panel.querySelector('.concept-options'));
}
// The short-phone dock sits next to the answer, not over the question.
function placeStudyActions104(){
 const panel=activeStudyPanel();if(!panel||typeof window==='undefined'||typeof window.matchMedia!=='function')return;
 const dock=panel.querySelector('.study-action-dock93');if(!dock)return;
 const short=panel.dataset.studyKind!=='diagnostic'&&window.matchMedia('(max-width:600px) and (max-height:700px) and (orientation:portrait)').matches;
 if(!short){if(dock.parentElement!==panel)panel.append(dock);return}
 const choices=panel.querySelector('.answer-choices,.pre-choices');
 const feedback=panel.querySelector('#feedback,#pre-feedback');
 if(panel.dataset.studyKind==='preschool'&&feedback){if(dock.previousElementSibling!==feedback)feedback.after(dock)}
 else if(choices?.querySelector('button')){if(dock.previousElementSibling!==choices)choices.after(dock)}
 else if(feedback){if(dock.nextElementSibling!==feedback)feedback.before(dock)}
}
if(typeof window!=='undefined'&&typeof window.addEventListener==='function')window.addEventListener('resize',placeStudyActions104);
function syncStudyLayout(q,s){
 const panel=activeStudyPanel(),main=typeof document.querySelector==='function'&&document.querySelector('main');if(!panel||!main||parentMode)return;
 groupStudyControls(panel,q);
 // Keep the original back and heading controls together on short phones.
 const head=Array.from(panel.children).find(n=>n.tagName==='H2'),back=Array.from(panel.children).find(n=>n.tagName==='BUTTON'&&n.textContent.trim().startsWith('←'));
 if(head&&back){const row=document.createElement('div');row.className='study-heading104';head.before(row);row.append(back,head)}
 // Only genuinely short picture-play choices use the compact three-column row.
 const preChoices=panel.querySelector('.pre-choices');
 if(preChoices){const buttons=Array.from(preChoices.querySelectorAll('button'));preChoices.classList.toggle('pre-short104',(buttons.length===3||buttons.length===4)&&buttons.every(b=>Array.from((b.querySelector('.choice-label')?.textContent||b.textContent).trim()).length<=4))}
 placeStudyActions104();
 // Reading starts with the passage and question, not a large illustration. Keep
 // the original art, accessible description, and source immediately afterward.
 const reading=panel.querySelector('#q:has(.reading-passage)'),art=panel.querySelector('#question-art');
 if(reading&&art&&art.parentElement===reading.parentElement){panel.classList.add('reading-first103');reading.after(art);const listening=panel.querySelector('.study-listen-group');if(listening?.parentElement===reading.parentElement)reading.before(listening)}
 if(q?.englishBank===20&&$('answer-audio'))$('answer-audio').textContent=dialogueListening93(q)?'영어 상황·질문 듣기':'상대방 말 듣기';decorateStudyAudio(panel);const focus=studyFocusPreference();applyStudyFocusClass(main,panel,focus);
 applyStudyInputHints(q,s);renderGraph23();lockStudySubmission93();renderStudyGlossary118(panel,q,s);
 // Scroll only at a new question/render, not while editing a field or opening a hint.
 if(typeof window!=='undefined'&&typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{if(activeStudyPanel()===panel&&$('study-toolbar'))$('study-toolbar').scrollIntoView({block:'start',behavior:'auto'})})
}
function applyStudyFocusClass(main,panel,focus){
 main.classList.toggle('study-focus-on',focus);const btn=$('study-focus-toggle');if(btn){btn.textContent=focus?'메뉴 보기':'문제만 보기';btn.setAttribute('aria-pressed',String(focus))}if($('study-context'))$('study-context').textContent=studyContextLabel(panel)
}
function toggleStudyFocus(){
 const panel=activeStudyPanel(),main=typeof document.querySelector==='function'&&document.querySelector('main');if(!panel||!main||parentMode)return;
 const next=!main.classList.contains('study-focus-on');
 if(writeDraft(activeProfile,'ui-study-focus',{enabled:String(next)}))delete studyFocusOverrides[activeProfile];else studyFocusOverrides[activeProfile]=next;applyStudyFocusClass(main,panel,next);
 if(next){$('study-toolbar')?.scrollIntoView({block:'start',behavior:'auto'})}else studyMenuTop()
}
function markMainMenu(id){
 if(typeof document.querySelectorAll!=='function')return;
 for(const b of document.querySelectorAll('#child-nav button,#parent-nav button')){
  if(b.id===id)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')
 }
}
function renderHomeQuick(p,day){
 const el=$('home-quick');if(!el)return;const r=planProgress(p),rv=reviewRows(state,today()).due.length;
 let resume=r.done>0;if(!resume&&r.next&&day===today()){const count=p.targets[subjects.indexOf(r.next)]||0;for(let i=0;i<count;i++){const a=p.answers?.[r.next+':'+i];if(a&&a.hintPending!=='daily')continue;const draft=readDraft(activeProfile,'daily:'+day+':'+r.next+':'+i);resume=!!(a?.hintPending||['answer','work-note','math-concept-draft'].some(k=>typeof draft?.[k]==='string'&&draft[k].trim())||draft?.['listening-mode']);break}}
 if(day!==today()){el.innerHTML='<div class="quick-learning"><div><strong>지난 날짜 기록</strong></div><button type="button" onclick="todayLearning()">오늘 학습으로</button></div>';return}
 el.innerHTML='<div class="quick-learning adventure97"><div><strong role="heading" aria-level="2" class="home-hero-title125">오늘의 탐험</strong><small>'+(r.next?'나에게 맞는 학습을 해요.':rv?'아래 오답 복습에서 이어가요.':r.total?'오늘 학습을 마쳤어요.':'오늘은 쉬어도 좋아요!')+'</small></div>'+(r.next?'<button id="home-start125" type="button" aria-label="'+(resume?'남은 학습 이어가기':'▶ 오늘 학습 바로 시작')+'" onclick="start(\''+r.next+'\')">▶ '+(resume?'남은 학습 이어가기':'오늘 학습 바로 시작')+'</button>':'')+'</div>';
}
function screenStart(){
 if(typeof requestAnimationFrame!=='function'||typeof document.querySelector!=='function')return;
 const section=document.querySelector('#app>section');if(!section||section.classList.contains('study-screen'))return;
 if(!parentMode&&(section.classList.contains('daily-overview')||section.classList.contains('home-pre125'))){requestAnimationFrame(()=>{if(document.querySelector('#app>section')===section)studyMenuTop()});return}
 requestAnimationFrame(()=>{if(document.querySelector('#app>section')!==section||typeof section.scrollIntoView!=='function')return;const title=section.querySelector('h2'),focused=document.activeElement; // Don't steal input focus if the learner/parent already began interacting before the next frame.
 if(focused&&focused!==document.body&&focused!==title&&section.contains?.(focused))return;
 section.scrollIntoView({block:'start',behavior:'auto'});if(title){title.tabIndex=-1;title.focus({preventScroll:true})}})
}
function studyMenuTop(){if(typeof window!=='undefined')window.scrollTo({top:0,behavior:'auto'})}
function pauseStudy(){
 const panel=activeStudyPanel();if(!panel||parentMode)return;const kind=panel.dataset.studyKind;
 if(kind==='preschool-placement'){preschoolHome();screenStart();return}
 if(kind==='preschool'){preschoolPause();return}
 if(kind==='review'){navigate(review);return}
 if(kind==='practice'){navigate(unitOverview);return}
 navigate(home)
}
function applyStudyInputHints(q,s){
 const el=$('answer');if(!el||el.tagName!=='INPUT'||!q)return;
 el.setAttribute('autocomplete','off');el.setAttribute('enterkeyhint','done');
 if(s==='수학'&&/^[0-9]+$/.test(q.answer))el.setAttribute('inputmode','numeric');
 else if(s==='수학'&&['decimal','decimal-value'].includes(q.responseType))el.setAttribute('inputmode','decimal');
 else el.setAttribute('inputmode','text');
 if(s==='영어'&&q.lang==='en-US'){el.setAttribute('lang','en');el.setAttribute('autocapitalize','none');el.setAttribute('autocorrect','off');el.setAttribute('spellcheck','false')}
}
if(typeof document.addEventListener==='function')document.addEventListener('keydown',e=>{
 if(e.key!=='Enter'||e.isComposing||e.keyCode===229||e.repeat||e.target?.id!=='answer'||e.target.tagName!=='INPUT'||!activeStudyPanel()||parentMode)return;
 const submitButton=activeStudyPanel().querySelector('[data-study-submit]');
 if(!submitButton||submitButton.disabled||!e.target.value.trim())return;
 e.preventDefault();submitButton.click()
});
function finishLearningBoot(){if(typeof archiveSchedule==="function"&&!storageBlocked)archiveSchedule(activeProfile);if(storageBlocked)alert('저장 기록을 읽을 수 없습니다. 원본은 보존됩니다. 부모 설정에서 백업을 복원하세요.');renderRole();const route=typeof kidsAutoResumeRoute==='function'?kidsAutoResumeRoute():null;if(!storageBlocked&&route==='unit')unitOverview();else if(!storageBlocked&&route==='review')review();else home();if(typeof scheduleSegmentedMirror==="function")scheduleSegmentedMirror();if((location.protocol==='https:'||location.hostname==='localhost')&&'serviceWorker' in navigator)setupAppUpdates()}
if(archiveBootPending){const main=document.querySelector('main');main.inert=true;$('app').textContent='저장된 학습 기록을 확인하고 있어요.';archivePreload().catch(()=>{}).finally(()=>{state=loadProfile(activeProfile);state.config.difficulty||='auto';state.config.friday??=15;state.config.sunday??=15;archiveBootPending=false;main.inert=false;finishLearningBoot()})}else finishLearningBoot();
async function setupAppUpdates(){
 const el=$('update-notice'),detail=$('update-detail'),apply=$('apply-update'),check=$('check-update');
 let applying=false,requested=false,timer;
 function say(message,important=true){
  // The learning header shows only actionable update states. Routine checks
  // and a fresh installation are reported in the compact footer.
  el.hidden=!important;el.textContent=message;
  if(detail){detail.textContent=important?(!apply.hidden?'새 버전 준비 완료 · 상단에서 적용':''):message;detail.hidden=!detail.textContent}
 }
 function release(message){clearTimeout(timer);applying=false;requested=false;apply.disabled=false;document.querySelector('main').inert=false;say(message)}
 try{
  const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
  const observed=new WeakSet();let checking=false,installFailed=false;
  function notice(message){
   if(applying)return;
   const controlled=!!navigator.serviceWorker.controller;
   if(reg.waiting&&controlled){apply.hidden=false;say('새 버전이 준비됐어요. 학습 기록을 유지하며 업데이트할 수 있어요.');return}
   apply.hidden=true;
   if(reg.installing&&reg.installing.state!=='redundant'){say('새 버전을 준비하고 있어요.',controlled);return}
   if(installFailed){say('새 버전 준비에 실패했어요. 기존 버전과 학습 기록은 유지됩니다. 다시 확인해 주세요.',controlled);return}
   if(message)say(message,false);else if(el.textContent==='새 버전을 준비하고 있어요.'||el.textContent.startsWith('새 버전이 준비됐어요.'))say('현재 최신 버전이에요.',false)
  }
  function watchInstalling(){
   const w=reg.installing;
   if(w&&!observed.has(w)){
    observed.add(w);installFailed=false;
    const changed=()=>{if(w.state==='redundant')installFailed=true;notice()};
    w.addEventListener('statechange',changed);changed();
   }
   notice();
  }
  // register() can resolve after updatefound has already fired; subscribe to
  // both the existing installing worker and later updatefound events.
  reg.addEventListener('updatefound',watchInstalling);watchInstalling();
  check.hidden=false;
  async function checkVersion(manual=false){
   if(applying||checking)return;
   if(reg.installing&&reg.installing.state!=='redundant'){watchInstalling();return}
   if(reg.waiting){notice();if(manual&&!apply.hidden&&typeof el.scrollIntoView==='function')el.scrollIntoView({block:'center',behavior:'auto'});return}
   checking=true;installFailed=false;check.disabled=true;
   try{await reg.update();watchInstalling();notice(manual?'현재 최신 버전이에요.':null)}
   catch{notice('업데이트를 확인할 수 없어요. 인터넷 연결을 확인해 주세요.')}
   finally{checking=false;check.disabled=false}
  }
  check.onclick=()=>checkVersion(true);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)watchInstalling()});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(requested)location.reload();else notice()});
  apply.onclick=()=>{
   if(applying||!reg.waiting||holdLearning())return;
   // Verify against the last persisted snapshot; never overwrite another tab.
   try{checkSnapshot(activeProfile);for(const group of draftGroups){if(group.ids.some(id=>$(id))&&draftSaveId(group.ids.find(id=>$(id)))!==true)throw Error('draft unavailable')}}catch{say('저장 상태를 확인할 수 없어 업데이트를 중단했어요. 먼저 기록을 백업해 주세요.');return}
   if(!save()){say('학습 기록 저장에 실패하여 업데이트하지 않았어요.');return}
   stopVoice();applying=true;requested=true;apply.disabled=true;say('학습 기록을 보존하고 새 버전을 적용하고 있어요.');document.querySelector('main').inert=true;
   const channel=new MessageChannel();
   channel.port1.onmessage=e=>{channel.port1.close();if(e.data?.status==='other-tabs')release('다른 배움탐험 탭이 열려 있어요. 다른 탭을 닫고 다시 눌러 주세요.');else if(e.data?.status!=='activating')release('업데이트를 적용하지 못했어요. 다시 시도해 주세요.')};
   timer=setTimeout(()=>release('업데이트 확인이 지연되고 있어요. 다시 시도해 주세요.'),20000);
   try{reg.waiting.postMessage({type:'APPLY_UPDATE'},[channel.port2])}catch{release('업데이트를 적용하지 못했어요. 다시 시도해 주세요.')}
  };
  checkVersion();
 }catch{say('앱 업데이트 기능을 사용할 수 없어요. 브라우저에서 새로고침해 주세요.',false)}
}
function unitOverview(){
 markMainMenu('child-unit');stopVoice();if(preschoolActive()){preschoolHome();return}if(diagnosticOfferNeeded()){diagnosticOffer();return}practiceSession=null;current=null;draftReset();
 const day=today(),g=grade(day),term=Number(day.slice(5,7))>=3&&Number(day.slice(5,7))<=8?1:2,levels=Object.fromEntries(subjects.map(s=>[s,chooseLevel(s,day)])),available=practiceUnitAvailability129(g,levels,day),pending=new Set(units.filter(u=>practiceHasPending(u.id)).map(u=>u.id)),shown=units.filter(u=>pending.has(u.id)||available.has(u.id)),focus=mathFocus82(state,g,day,true,levels['수학']),label=u=>u.subject==='수학'?mathUnitLabel82(u.id,g,term):u.name;
 const counts=new Map();for(const r of Object.values(state.records))for(const [k,a] of Object.entries(r.answers||{})){const q=r.questions?.[k];if(!q)continue;const id=q.unit||questionUnit(k.split(':')[0],q);counts.set(id,(counts.get(id)||0)+1)}
 $('app').innerHTML='<section class="unit-overview129"><h2>단원별 연습</h2><div class="word-guide-entry110"><div><strong>낱말 사전</strong><small>모르는 말의 뜻과 예문을 찾아봐요.</small></div><button type="button" onclick="navigate(wordGlossary110)">🔎 뜻 찾기</button></div>'+(typeof kidsAutoIdleMarkup==='function'?kidsAutoIdleMarkup('unit'):'')+(g===3?'<p>초3 '+term+'학기 대표 단원 · 기초부터 심화까지 같은 핵심 단원을 연습합니다.</p>':'')+(focus?'<article class="math-focus-card"><h3>오늘의 수학 추천</h3><p>'+learningEscape(focus.label)+' · 최근 최초 풀이 '+focus.n+'문항 중 '+focus.correct+'문항 정답. '+(pending.has(focus.unit)?'저장된 연습을 먼저 이어서 끝내요.':'취약 단원을 더 연습해요.')+'</p><button onclick="startUnit(\''+focus.unit+'\')">추천 수학 연습 '+(pending.has(focus.unit)?'이어 하기':'시작')+'</button></article>':'')+subjects.map(s=>{
  const group=shown.filter(u=>u.subject===s);if(!group.length)return '';return '<article class="unit-chapter100" data-unit-subject="'+chapterArt100Ids[s]+'"><div class="unit-chapter-heading100">'+chapterArt100(s)+'<div><h3>'+s+'</h3><small>'+group.length+'개 단원 · 원하는 연습을 골라요.</small></div></div><div class="unit-rows100">'+group.map(u=>{const n=counts.get(u.id)||0,l=label(u),resume=pending.has(u.id),verb=resume?'이어 하기':'자유학습';let detail;if(u.id==='reading-hanja'){const h=hanja72Summary(state);detail=h.n+'문항 연습 · '+h.correct+'정답 · 12글자 · 24낱말 · 한 번에 5문제'}else detail=n?n+'문항 · 풀어 본 단원':'아직 학습 전';return '<div class="unit-row100"><div class="unit-name129"><strong>'+learningEscape(l)+'</strong><small>'+learningEscape(detail)+'</small></div><button aria-label="'+learningEscape(l)+' '+verb+'" onclick="startUnit(\''+u.id+'\')">'+(resume?'이어 하기':'연습 시작')+'</button></div>'}).join('')+'</div></article>'
 }).join('')+'<p>학년·학기와 난이도에 맞는 연습을 보여 줍니다. 초등 1~6학년 대표 수학 단원이며, 전체 교과 범위는 보강 중입니다.</p></section>';if(typeof kidsAutoIdleEntered==='function')kidsAutoIdleEntered()
}

function exportJson(data,name){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function downloadFamily(){if(!parentOnly())return;try{if(saveFailed||storageBlocked){alert('저장 상태가 확인되지 않았습니다. 원본 긴급 백업으로 현재 기록을 보존해 주세요.');return}const x=await makePortableFamily148(familyBackupLatest());if(!parentMode)return;exportJson(x,'learning-family-backup-'+today()+'.json')}catch{alert('전체 백업 실패: 원본 긴급 백업으로 원본을 보존해 주세요.')}}
function downloadEmergency(){if(!parentOnly())return;try{exportJson(emergencyBackup(activeProfile,state,saveFailed),'learning-emergency-'+today()+'.json')}catch{alert('원본 긴급 백업 파일 생성에 실패했습니다. 이 화면을 닫지 말고 저장 상태를 확인해 주세요.')}}
async function restoreFamily(file){if(!parentOnly())return;if(!file)return;try{if(file.size>64*1024*1024)throw Error('backup too large');const x=JSON.parse(await file.text());if(!parentMode)return;if(!validFamily(x))throw Error('invalid');if(Object.hasOwn(x,'integrity148')){if(typeof verifyPortableFamily148!=='function'||!(await verifyPortableFamily148(x)).verified)throw Error('invalid integrity');if(!parentMode)return}if(!confirm((x.version===2?'두 자녀의 학습 기록과 임시 입력·진행 중 연습을 백업 상태로 복원할까요? 지금 기록은 복원 직전 복구본에 보관합니다.':'이전 형식 백업에는 임시 입력이 없습니다. 현재 임시 입력을 복구본에 보관하고 두 자녀의 기록을 교체할까요?')+'\n\n'+familyRestoreSummary(x)))return;if(typeof replaceFamilyPrepared==='function')await replaceFamilyPrepared(x,()=>{if(!parentMode)throw Error('source changed')});else replaceFamily(x);location.reload()}catch{alert('전체 복원 실패. 복구용 원본 기록을 확인하세요.')}}
 function restoreFamilyPrevious(){if(!parentOnly())return;try{if(!canRecoverFamily())throw Error('missing');if(!confirm('전체 복원 직전의 두 자녀 기록과 임시 입력으로 되돌릴까요? 지금 기록도 복구점으로 저장합니다.'))return;recoverPreviousFamily();location.reload()}catch{alert('복구 가능한 전체 기록이 없거나 저장에 실패했습니다.')}}

function stopRecognition(){const r=activeRecognition;activeRecognition=null;if(r)try{r.abort()}catch{}}
function stopVoice(){stopPronunciationPractice108();stopRecognition();stopSpeechPlayback();if(typeof pianoStop85==='function')pianoStop85();if(typeof pianoLeave96==='function')pianoLeave96()}
function marketStep(id,delta){if(!['apple','milk'].includes(id)||![-1,1].includes(delta))return;const el=$(id);if(!el)return;el.value=String(Math.max(0,Math.min(id==='apple'?4:2,(Number(el.value)||0)+delta)));marketTotal();draftSaveId(id)}
function marketTotal(){const m=marketPlan128(),a=Number($('apple').value),b=Number($('milk').value),t=a*m.apple+b*m.milk;if($('marketTotal'))$('marketTotal').textContent=Number.isFinite(t)?'장바구니 '+marketMoney128(t,m)+' / '+marketMoney128(m.budget,m)+(t>m.budget?' · 예산 초과':''):'수량을 확인하세요.'}
function avatarArt(i){return ['🌱','🐰','🦊','🦉'][i]||'🌱'}
function parentOnly(){if(parentMode)return true;alert('부모 모드에서만 이용할 수 있습니다.');return false}
function renderRole(){renderProfilePicker();$('grade').textContent=`${activeProfile==='primary'?'첫째':'둘째'} · ${grade(today())<1?'입학 전':grade(today())>6?'초등 과정 종료':'초등 '+grade(today())+'학년'} · ${appBuildLabel()}`;$('child-nav').hidden=parentMode||storageBlocked;$('parent-nav').hidden=!parentMode;$('open-parent').hidden=parentMode;$('exit-parent').hidden=!parentMode;$('role-label').textContent=parentMode?'부모 관리 모드':preschoolActive()?'입학 전 놀이 모드':'아이 학습 모드';$('child-home-label').textContent=preschoolActive()?'놀이 학습':'오늘의 학습';$('child-game-label').textContent=preschoolActive()?'그림 놀이터':'탐험 놀이터';for(const id of ['child-unit','child-review','child-allowance'])$(id).hidden=preschoolActive()}
function enterParent(){if(!storageBlocked&&!flushDrafts79()&&!confirm('임시 입력을 저장하지 못했어요. 부모 복구 화면으로 이동하면 현재 미저장 입력이 사라질 수 있습니다. 먼저 내용을 복사한 후 이동할까요?'))return;stopPronunciationPractice108();placeAppForIntro(false);openParentGate();screenStart()}
function exitParent(){invalidateParentGate();parentMode=false;renderRole();navigate(home)}
function navigate(fn){const privileged=[parentDashboard,parentUnitReport,settings,voiceControls,parentSecurity,parentReflectionScreen,typeof parentCloudReport==='function'?parentCloudReport:null].includes(fn);if(parentMode!==privileged)return false;if(!storageBlocked&&!flushDrafts79())return false;if(storageBlocked){if(parentMode&&![settings,parentSecurity,typeof parentCloudReport==='function'?parentCloudReport:null].includes(fn))fn=settings;else if(!parentMode)fn=home}if(typeof clearCloudParentReport==='function')clearCloudParentReport();placeAppForIntro(false);clearReviewView();invalidateParentGate();stopVoice();practiceSession=null;current=null;draftReset();fn();screenStart();return true}

// A standalone, ungraded dictionary. Search never leaves the device and
// does not change plan, progress, rewards, or any profile state.
function wordGlossary110(){
 if(parentMode||preschoolActive()||storageBlocked)return;
 markMainMenu('child-unit');
 $('app').innerHTML='<section class="word-guide110"><button type="button" class="back" onclick="navigate(unitOverview)">← 단원별 연습</button><h2>낱말 사전</h2><p>모르는 낱말의 뜻을 찾고 예문을 읽어 봐요.</p><label for="word-query110">찾을 낱말</label><input id="word-query110" type="search" autocomplete="off" maxlength="40" placeholder="예: 차이, 수분, 水" oninput="wordGlossaryResults110()"><div class="word-tabs110" role="group" aria-label="낱말 종류">'+['전체','수학 문장','읽을 글','한자 어휘'].map((x,i)=>'<button type="button" aria-pressed="'+(i===0)+'" onclick="wordGlossaryCategory110(this)">'+x+'</button>').join('')+'</div><p id="word-count110" aria-live="polite"></p><div id="word-results110" class="word-results110"></div></section>';
 wordGlossaryResults110()
}
function wordGlossaryCategory110(b){for(const t of $('app').querySelectorAll('.word-tabs110 button'))t.setAttribute('aria-pressed',String(t===b));wordGlossaryResults110()}
function wordGlossaryResults110(){
 const query=$('word-query110'),results=$('word-results110'),count=$('word-count110');if(!query||!results||!count)return;
 const category=$('app').querySelector('.word-tabs110 button[aria-pressed="true"]')?.textContent||'전체',all=glossaryFind110(query.value,category),isEmpty=!query.value.trim()&&category==='전체',rows=isEmpty?all.slice(0,9):all;
 count.textContent=isEmpty?'추천 낱말 '+rows.length+'개 · 전체 '+all.length+'개':all.length+'개 낱말';
 results.innerHTML=rows.length?rows.map(r=>'<article class="word-entry110"><div class="word-head110"><h3>'+learningEscape(r.word)+'</h3>'+(r.hanja?'<span lang="ko">'+learningEscape(r.hanja)+'</span>':'')+'<small>'+learningEscape(r.category)+'</small></div><p class="word-meaning110">'+learningEscape(r.meaning)+'</p>'+(r.root?'<p class="word-root110">한자 뜻 · '+learningEscape(r.root)+'</p>':'')+'<p class="word-example110"><strong>예문</strong> '+learningEscape(r.example)+'</p>'+(r.sourceUrl?'<details class="word-source110"><summary>자료 확인</summary><a href="'+learningEscape(r.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+learningEscape(r.sourceLabel)+'</a></details>':'')+'</article>').join(''):'<p class="word-empty110">아직 사전에 없는 낱말이에요. 다른 말로 검색하거나 부모님과 함께 알아봐요.</p>';
}

// Contextual, read-only help. Never navigate or submit. Restrict the
// pre-grade reading dictionary to passage terms not in the prompt/options.
function mathStudyWordEligible118(q){
 return !!q&&typeof q.unit==='string'&&q.unit.startsWith('math-')&&/[가-힣]{2}/.test(String(q.q))&&/^[0-9,.]+(?:\/[0-9]+)?(?:\s*[가-힣a-zA-Z%]+)?$/.test(String(q.answer));
}
function studyGlossaryRows118(q,s,query='',graded=false){
 if(!q||!['문해력','수학'].includes(s)||q.hanja72||q.hanja73)return [];
 const normalize=v=>String(v??'').normalize('NFKC').replace(/\s+/g,'');
 const source=String(q.q||''),at=source.lastIndexOf('\n');
 const reading=s==='문해력'&&at>0,math=s==='수학'&&mathStudyWordEligible118(q);
 if(!reading&&!math)return [];
 const answer=normalize(q.answer),tested=normalize([source.slice(at+1),...(q.opts||[])].join(' '));
 const text=normalize(reading?source.slice(0,at):source);
 const mathAliases=math?[
  ['합계','모두',/모두|합계|총\s/.test(source)],
  ['나머지','남은',/남은|나머지|남나요|남았|남겨/.test(source)],
  ['차이','더',(q.story17?.type==='comparison'||/몇.{1,12}더\s*(많|적|길|짧|읽)/.test(source))&&/더|차이/.test(source)],
  ['각각','씩',/씩|각각/.test(source)]
 ].filter(x=>x[2]):[];
 const lookup=mathAliases.find(x=>normalize(query)===x[1]);
 return glossaryFind110(lookup?lookup[0]:query).filter(r=>{
   if(graded)return true;
   const term=normalize(r.word);
   if(math)return r.category==='수학 문장'&&(term.length>=2&&text.includes(term)||mathAliases.some(x=>x[0]===r.word));
   if(term.length<2||!text.includes(term))return false;
   if(tested.includes(term)||answer.includes(term)||term.includes(answer))return false;
   if(answer.length>=2&&normalize(r.meaning+' '+r.example).includes(answer))return false;
   return true;
 });
}
function renderStudyGlossary118(panel,q,s){
 if(!panel||!q||!['daily','review','practice'].includes(panel.dataset.studyKind)||panel.querySelector('#study-word118')||q.hanja72||q.hanja73)return;
 if(!((s==='문해력'&&String(q.q||'').lastIndexOf('\n')>0)||(s==='수학'&&mathStudyWordEligible118(q)&&studyGlossaryRows118(q,s).length>0)))return;
 const group=panel.querySelector('.study-listen-group');if(!group)return;
 const btn=document.createElement('button');btn.type='button';btn.id='study-word118';btn.className='study-word118';btn.textContent='🔎 낱말 뜻';btn.setAttribute('aria-haspopup','dialog');
 const dlg=document.createElement('dialog');dlg.id='study-word-dialog118';dlg.className='study-word-dialog118';dlg.setAttribute('aria-labelledby','study-word-title118');
 dlg.innerHTML='<div class="study-word-head118"><div id="study-word-title118" role="heading" aria-level="2">낱말 뜻 찾기</div><button type="button" id="study-word-close118" autofocus>문제로 돌아가기</button></div><p id="study-word-note118"></p><label for="study-word-query118">모르는 낱말</label><input id="study-word-query118" type="search" maxlength="40" autocomplete="off" placeholder="낱말을 입력해요"><p id="study-word-count118" role="status"></p><div id="study-word-results118"></div>';
 const query=dlg.querySelector('input'),note=dlg.querySelector('#study-word-note118'),count=dlg.querySelector('#study-word-count118'),results=dlg.querySelector('#study-word-results118'),close=dlg.querySelector('#study-word-close118');
 const paint=()=>{
   const graded=!!current?.attemptSaved,term=query.value.trim();
   note.textContent=graded?'채점이 끝났어요. 사전의 낱말을 자유롭게 찾아봐요.':'풀던 문제의 낱말을 찾아봐요. 정답에 직접 관련된 낱말은 풀이 뒤 확인해요.';
   const rows=term?studyGlossaryRows118(q,s,term,graded):[];
   count.textContent=term?rows.length+'개 낱말':'찾을 낱말을 입력하세요.';
   results.innerHTML=rows.map(r=>'<article class="word-entry110"><div class="word-head110"><h3>'+learningEscape(r.word)+'</h3>'+(r.hanja?'<span>'+learningEscape(r.hanja)+'</span>':'')+'</div><p class="word-meaning110">'+learningEscape(r.meaning)+'</p>'+(r.root?'<p class="word-root110">한자 뜻 · '+learningEscape(r.root)+'</p>':'')+(graded?'<p class="word-example110"><strong>예문</strong> '+learningEscape(r.example)+'</p>':'')+'</article>').join('')||(term?'<p class="word-empty110">지금 확인할 수 없는 낱말이에요. 풀이 뒤 다시 찾아보거나 부모님과 알아봐요.</p>':'');
 };
 btn.addEventListener('click',()=>{
   if(activeStudyPanel()!==panel||parentMode||current!==q||typeof dlg.showModal!=='function')return;
   if(typeof pronunciation108!=='undefined'&&['pending','recording','stopping'].includes(pronunciation108?.phase)){pronunciationStatus108('녹음을 먼저 끝낸 뒤 낱말 뜻을 찾아봐요.');return}
   stopRecognition();stopSpeechPlayback();if(typeof pronunciationStopPlayback108==='function')pronunciationStopPlayback108();
   query.value='';paint();dlg.showModal();close.focus({preventScroll:true});
 });
 close.addEventListener('click',()=>dlg.close());query.addEventListener('input',paint);
 dlg.addEventListener('keydown',e=>{if(e.key==='Escape'&&dlg.open){e.preventDefault();dlg.close()}});
 dlg.addEventListener('close',()=>{if(btn.isConnected)btn.focus({preventScroll:true})});
 group.append(btn);panel.append(dlg);
}
