// Independent practice: never changes daily assignment, first accuracy or stars.
// Pending session snapshots are keyed per child and unit, not counted as attempts.
let practiceSession=null;
function unitQuestions(id,day,g,level,mathVersion=25){const u=units.find(x=>x.id===id);if(!u)return [];if(u.subject==='문해력'&&id!=='reading-hanja')return unitQuestionsRotated78(id,day,g,level);if(id==='reading-hanja')return Array.from({length:5},(_,i)=>hanja73Question(day,g,level,i)).filter(q=>q&&validQuestion(q));const p={version:mathVersion,grade:g,levels:{[u.subject]:level},englishFocus:english16Focus(state,g,day),englishOrder:english20Schedule(state,g,day).order,mathFocus:math20Focus(state,g,day,true)?.skill||null};const seen=new Set(),out=[],term=Number(day.slice(5,7))>=3&&Number(day.slice(5,7))<=8?1:2;if(u.subject==='수학'&&!math21PracticeUnits(g,term,level).includes(id))return [];
 for(let i=0;i<120&&out.length<5;i++){let q;
 if(u.subject==='수학')q={...(mathVersion>=25?generateMath23:mathVersion>=24?generateMath22:generateMath21)({date:day,subject:u.subject,plan:p},i,id),schema:1,id:day+':practice:'+id+':'+i,grade:g,level,term,verified:false};
 else if(u.subject==='영어')q={...generateEnglish20({date:day,subject:u.subject,plan:p},i,id),schema:1,id:day+':practice:'+id+':'+i,grade:g,level,term,verified:false};
 else q=makeQuestion({date:day,subject:u.subject,plan:p},i);
 const key=q.englishId||q.contentId||q.q+JSON.stringify(q.art||{});if(q.unit===id&&!seen.has(key)&&validQuestion(q)){seen.add(key);out.push(q)}}return out}
function unitQuestionsRotated78(id,day,g,level){
 const u=units.find(x=>x.id===id);if(!u)return [];
 const last=rotationSeen78(state,day,g,false,true),candidates=[],term=Number(day.slice(5,7))>=3&&Number(day.slice(5,7))<=8?1:2;
 if(id==='reading-hanja'){
  // The five verified entries deliberately alternate root meaning and
  // its matching vocabulary context. Do not detach that learning pair
  // merely to move an unseen context before its root; label repeats.
  return unitQuestions(id,day,g,level).map(q=>rotationMarked78(q,questionRotationKey78(q,u.subject,g),last,day))
 }else{
  const p={version:28,readingExtension109:true,readingExtension111:true,readingGuided112:true,readingDeep113:true,readingExtension115:true,readingExtension117:true,grade:g,levels:{[u.subject]:level},englishFocus:englishFocus82(state,g,day),englishOrder:english90Schedule(state,g,day).order,mathFocus:mathFocus82(state,g,day,true,level)?.skill||null};if(u.subject==='문해력'){const reading=readingSchedule93(state,g,level,day);p.readingOrder=reading.order;p.readingFocus=reading.focus}
  if(u.subject==='수학'&&!math21PracticeUnits(g,term,level).includes(id))return [];
  // Rotate phrase identities before rendering, not finished question objects.
  // This preserves the learner's listening/reading/expression skill cycle.
  if(u.subject==='영어'){
   const pool=english90Pool(g,id),keys=new Map(pool.map(r=>[r.id,rotationEnglishKey78(r.phrase)]));
   const scheduled=english90Schedule(state,g,day,id);p.englishFrame90=scheduled.frame;p.englishOrder=rotationOrder78(scheduled.order,key=>keys.get(key)||key,last);
   const used=new Set(),out=[];
   for(let i=0;i<p.englishOrder.length&&out.length<5;i++){
    const q={...generateEnglish90({date:day,subject:u.subject,plan:p},i,id),schema:1,id:day+':practice:'+id+':'+i,grade:g,level,term,verified:false},key=questionRotationKey78(q,u.subject,g);
    if(used.has(key)||!validQuestion(q)||q.unit!==id)continue;used.add(key);out.push(rotationMarked78(schoolFourth139(q,u.subject,g,day+":"+id+":"+i),key,last,day))
   }
   return out
  }
  const cap=u.subject==='영어'?english90Pool(g,id).length:u.subject==='문해력'?readingPool93(g,level).length:48;
  for(let index=0;index<cap;index++){
   let q;
   if(u.subject==='수학'){
    const generator=typeof generateMath24==='function'?generateMath24:generateMath23;
    q={...generator({date:day,subject:u.subject,plan:p},index,id),schema:1,id:day+':practice:'+id+':'+index,grade:g,level,term,verified:false}
   }else if(u.subject==='영어')q={...generateEnglish90({date:day,subject:u.subject,plan:p},index,id),schema:1,id:day+':practice:'+id+':'+index,grade:g,level,term,verified:false};
   else q=makeQuestion({date:day,subject:u.subject,plan:p},index);
   if(q.unit===id&&validQuestion(q))candidates.push({index,q})
  }
 }
 // Within a session offer one question per identity. A short pool gets fewer
 // questions rather than artificially inflating completion/reward counts.
 const keys=new Set(),unique=candidates.filter(x=>{const key=questionRotationKey78(x.q,u.subject,g);if(keys.has(key))return false;keys.add(key);return true});
 return rotationPick78(unique,Math.min(5,unique.length),last,day,u.subject,g).map((x,i)=>schoolFourth139(x.q,u.subject,g,day+":"+id+":"+i))
}
// Menu-only eligibility uses the same current pools as the actual practice generator.
 // Do not generate and validate every possible five-question session just to draw a menu.
function practiceUnitAvailability129(g,levels,day){
 const term=Number(day.slice(5,7))>=3&&Number(day.slice(5,7))<=8?1:2,m=new Set(math21PracticeUnits(g,term,levels['수학'])),reading=readingPool93(g,levels['문해력']);
 return new Set(units.filter(u=>u.subject==='수학'?m.has(u.id):u.subject==='영어'?english90Pool(g,u.id).length>0:u.id==='reading-hanja'?!!hanja73Question(day,g,levels['문해력'],0):reading.some(r=>(r.topic.startsWith('경제')?'reading-economy':'reading-facts')===u.id)).map(u=>u.id))
}
function practiceStorageKey(profile,id){return 'learning-practice-v1:'+profile+':'+id}
function newPracticeId(){try{return window.crypto.randomUUID()}catch{return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}}
function validPracticeSnapshot(p,id){
 if(!(p&&p.id===id&&typeof p.sessionId==='string'&&p.sessionId.length>=6&&p.sessionId.length<=100&&Array.isArray(p.qs)&&p.qs.length>0&&p.qs.length<=5&&p.qs.every(q=>validQuestion(q)&&q.unit===id&&typeof q.id==='string')&&Number.isInteger(p.i)&&p.i>=0&&p.i<p.qs.length))return false;
 if(p.phase===undefined)return p.retryIndices===undefined;
 if(p.phase==='result')return p.i===p.qs.length-1&&p.retryIndices===undefined;
 return p.phase==='retry'&&Array.isArray(p.retryIndices)&&p.retryIndices.length>0&&p.retryIndices.length<=p.qs.length&&p.retryIndices.every((i,j)=>Number.isInteger(i)&&i>=0&&i<p.qs.length&&(j===0||i>p.retryIndices[j-1]))&&p.retryIndices.includes(p.i)
}
function readPracticeSnapshot(id){try{const raw=readAuxRaw(practiceStorageKey(activeProfile,id));if(!raw||raw.length>30000)return null;const p=JSON.parse(raw);return validPracticeSnapshot(p,id)?p:null}catch{return null}}
function storePracticeSnapshot(p){try{if(!validPracticeSnapshot(p,p.id))return false;const raw=JSON.stringify(p);if(raw.length>30000)return false;writeAuxRaw(practiceStorageKey(activeProfile,p.id),raw);return true}catch(e){auxWarning(e);return false}}
function clearPracticeSnapshot(id){try{writeAuxRaw(practiceStorageKey(activeProfile,id),null);return true}catch(e){auxWarning(e);return false}}
// First attempts remain authoritative; retries share the original session and
// question indices but are never allowed to replace an existing first attempt.
function practiceAttempts(p,retry=p.phase==='retry'){
 const result=new Map();for(const e of state.history||[])if(e.mode==='practice'&&e.practiceHintRetry!==true&&e.practiceSession===p.sessionId&&e.unit===p.id&&(e.practiceRetry===true)===retry&&Number.isInteger(e.practiceIndex)&&e.practiceIndex>=0&&e.practiceIndex<p.qs.length&&!result.has(e.practiceIndex))result.set(e.practiceIndex,e);return result
}
function practiceHintCompletion(p,i){return (state.history||[]).find(e=>e.mode==='practice'&&e.practiceHintRetry===true&&e.practiceSession===p.sessionId&&e.unit===p.id&&(e.practiceRetry===true)===(p.phase==='retry')&&e.practiceIndex===i)}
function practiceEntryComplete(p,i,attempts=practiceAttempts(p)){const a=attempts.get(i);return !!a&&(!a.practiceHintPending||!!practiceHintCompletion(p,i))}
function practiceIndices75(p){return p.phase==='retry'?p.retryIndices:p.qs.map((_,i)=>i)}
function practiceMisses75(p,attempts=practiceAttempts(p,false)){return p.qs.map((_,i)=>i).filter(i=>attempts.has(i)&&!attempts.get(i).ok)}
function reconcilePractice(p){
 const first=practiceAttempts(p,false),misses=practiceMisses75(p,first);
 if(p.phase==='result'&&(first.size!==p.qs.length||p.qs.some((_,i)=>!practiceEntryComplete(p,i,first))))delete p.phase;
 if(p.phase==='retry'&&(first.size!==p.qs.length||JSON.stringify(misses)!==JSON.stringify(p.retryIndices))){delete p.phase;delete p.retryIndices}
 const indices=practiceIndices75(p),attempts=practiceAttempts(p),firstMissing=indices.findIndex(i=>!practiceEntryComplete(p,i,attempts)),pos=indices.indexOf(p.i);
 if(pos<0||firstMissing>=0&&pos>firstMissing)p.i=indices[Math.max(0,firstMissing)];
 p.correct=indices.filter(i=>attempts.get(i)?.ok).length;p.answered=practiceEntryComplete(p,p.i,attempts);p.lastOk=p.answered?(practiceHintCompletion(p,p.i)||attempts.get(p.i)).ok:null;p.hintPending=!!attempts.get(p.i)?.practiceHintPending&&!p.answered;
 return p
}
function startUnit(id){
 if(preschoolActive()){preschoolHome();return}if(diagnosticOfferNeeded()){diagnosticOffer();return}if(holdLearning())return;const u=units.find(x=>x.id===id);if(!u)return;
 let p=readPracticeSnapshot(id);
 if(!p){const qs=unitQuestionsRotated78(id,today(),grade(today()),chooseLevel(u.subject,today()));if(!qs.length){alert('현재 학년과 난이도에 해당하는 문항이 없습니다.');return}p={id,sessionId:newPracticeId(),qs,i:0,correct:0,answered:false,lastOk:null}}
 practiceSession=reconcilePractice(p);
 if(!storePracticeSnapshot(practiceSession)){alert('연습 임시 진행을 저장하지 못했습니다. 저장 공간을 확인해 주세요.');practiceSession=null;return}
 if(practiceSession.phase==='result')renderPracticeResult75(practiceSession);else renderPractice()
}
function practiceHasPending(id){return !!readPracticeSnapshot(id)}
function renderPractice(){
 stopVoice();
 const p=practiceSession,indices=practiceIndices75(p),pos=indices.indexOf(p.i);current={...p.qs[p.i],attemptSaved:p.answered,hintPending:!!p.hintPending};$('app').innerHTML=`<section class="study-screen" data-study-kind="practice"><h2>${p.phase==='retry'?'오답 다시 도전':p.id==='reading-hanja'?'한자 어휘 탐험':'자유학습'} ${pos+1}/${indices.length}</h2>${p.phase==='retry'?'<p class="muted">처음 기록은 그대로 두고 다시 생각해요.</p>':''}<div id="question-art"></div><p class="muted">${current.opts?'객관식':'주관식 · 짧게 답하기'}</p><p id="reading-skill" class="muted" hidden></p><div id="q"></div><button onclick="readStudyPrompt146(current)">문제 듣기</button>${current.audio?'<button id="answer-audio" onclick="readAnswerAudio()" '+(answerAudioReveals(current)&&!p.answered?'disabled':'')+'>영어 듣기</button>':''}${englishTranscriptControls(current)}${englishReplyControls(current)}${mathPrincipleControls(current,units.find(u=>u.id===p.id).subject)}${learningHintControls(current,units.find(u=>u.id===p.id).subject)}${typeof reviewBadge78==='function'?reviewBadge78(current):''}<div id="choices" class="answer-choices"></div><input id="answer"><button onclick="listen()">말로 답하기</button>${mathWorkControls(current,units.find(u=>u.id===p.id).subject)}<button data-study-submit onclick="practiceAnswer($('answer').value)">확인</button><button id="hint-skip" type="button" hidden onclick="skipStudyHint()">모르겠어요 · 해설 보기</button><p id="feedback" aria-live="polite"></p>${current.englishBank===19?'<p id="english-practice-note" class="muted" hidden>표현을 듣고 소리 내어 따라 말해 보세요. 따라 말하기는 별도 채점하지 않아요.</p>':''}<button id="answer-explanation" ${p.answered?'':'disabled'} onclick="readAnswerExplanation()">해설 듣기</button><details class="study-source108" id="source-detail108" hidden><summary>출처·자료 보기</summary><p class="muted" id="practice-source"></p></details><button id="next" ${p.answered?'':'disabled'} onclick="practiceNext()">다음</button><button onclick="navigate(unitOverview)">잠시 쉬기</button></section>`;
 renderLearningText(current,units.find(u=>u.id===p.id).subject);if($('reading-skill')){$('reading-skill').hidden=!current.readingSkill;$('reading-skill').textContent=(current.readingBank>=12?['기초 지문 · ','기본 지문 · ','도전 지문 · '][current.readingTier]||'':'')+(current.readingSkill||'')}renderQuestionArt(current,units.find(u=>u.id===p.id).subject);$('practice-source').textContent=(current.hanja72||current.hanja73)?'':current.src?(isVerifiedReadingSource(current)?'출처 사실 대조 완료: ':'참고 출처 후보: ')+current.src:'';
 $('choices').innerHTML=(current.opts||[]).map((_,i)=>`<button id="practice-choice-${i}" onclick="selectStudyChoice(${i})"></button>`).join('');
 (current.opts||[]).forEach((v,i)=>$('practice-choice-'+i).textContent=v);
 draftBind({key:'practice:'+p.id+':'+current.id+':'+hash(current.q)+(p.phase==='retry'?':retry:'+p.sessionId:''),ids:mathWorkEligible(current)?['answer','listening-mode','reading-support146','work-note','math-concept-draft']:['answer','listening-mode','reading-support146']});if(typeof restoreListeningMode==='function')restoreListeningMode(current);renderMathConcept(p.answered,p.answered?practiceAttempts(p).get(p.i):null);
 if(p.answered){const submitted=(practiceHintCompletion(p,p.i)||practiceAttempts(p).get(p.i))?.answerDetail?.input;if(typeof submitted==='string'&&$('answer')){$('answer').value=submitted;const dg=draftGroups[0];if(dg){dg.baseline=JSON.stringify(draftValues(dg));dg.cleared=true}}if(mathWorkEligible(current)&&$('work-note')){const entry=practiceAttempts(p).get(p.i);$('work-note').value=entry?.workNote||'';$('work-note').readOnly=true}studyFeedback((p.lastOk?'정답! ':'다시 확인해 보세요. ')+learningSolution(current)+' · 저장된 풀이');$('next').disabled=false;answerToolState()}
 renderHanja72Source(p.answered);syncStudyLayout(current,units.find(u=>u.id===p.id).subject);syncStudyChoice();renderPronunciationPractice108();if(p.hintPending)showStudyHint(units.find(u=>u.id===p.id).subject)
}
function practiceAnswer(a,skip=false){
 const p=practiceSession;if(parentMode||!p||p.phase==='result'||p.answered||!current||!a.trim()||holdLearning()||skip&&!p.hintPending)return;
 try{checkAuxRaw(practiceStorageKey(activeProfile,p.id))}catch(e){auxWarning(e);return}
 const first=practiceAttempts(p).get(p.i),wasHint=!!p.hintPending;
 if(first&&(!wasHint||practiceHintCompletion(p,p.i))){reconcilePractice(p);renderPractice();return}
 const s=units.find(u=>u.id===p.id).subject;stopVoice();
 const rewardBefore=p.phase!=='retry'&&p.i===p.qs.length-1&&p.qs.length===5?explorerRewardSummary(state):null,ok=!skip&&matchesQuestion(a,current),needHint=!skip&&!ok&&!wasHint;
 const old={answered:p.answered,correct:p.correct,lastOk:p.lastOk,hintPending:p.hintPending},historyBefore=state.history,historyLength=historyBefore?.length||0;
 p.answered=!needHint;p.hintPending=needHint;if(!wasHint)p.correct+=Number(ok);p.lastOk=ok;
 recordAttempt(state,{day:today(),subject:s,unit:p.id,mode:'practice',ok,practiceSession:p.sessionId,practiceIndex:p.i,...(p.phase==='retry'?{practiceRetry:true}:{}),...(wasHint?{practiceHintRetry:true}:needHint?{practiceHintPending:true}:{}),...(typeof questionRotationKey78==='function'?{rotationKey:questionRotationKey78(current,s,current.grade)}:{}),...(typeof englishListeningAttempt==='function'?englishListeningAttempt(current,s):{}),...readingAttempt146(current),...submittedAnswer74(current,a),...mathWorkEntry(current),...mathConceptEntry(current)});
 if(!save(true)){
  Object.assign(p,old);if(historyBefore){historyBefore.length=historyLength;state.history=historyBefore}else delete state.history;
  studyFeedback(studySaveRetrySafe()?'저장 실패: 기존 기록을 유지했어요. 같은 화면에서 다시 시도해 주세요.':'저장 상태가 달라졌어요. 기존 기록을 확인하고 새로고침해 주세요.');$('next').disabled=true;return
 }
 current.hintPending=needHint;current.attemptSaved=!needHint;if(!ok&&!skip&&current.opts?.includes(a))current.teachingWrong106=a;
 if(needHint){clearStudyAnswerForHint();storePracticeSnapshot(p);showStudyHint(s,a);return}
 if($('hint-skip'))$('hint-skip').hidden=true;
 answerToolState();renderHanja72Source(true);renderMathConcept(true);if(mathWorkEligible(current)&&$('work-note'))$('work-note').readOnly=true;draftClear();const kept=storePracticeSnapshot(p);
 studyFeedback((ok?'정답! ':'다시 확인해 보세요. ')+learningSolution(current)+(kept?'':' · 풀이 저장 완료, 임시 진행 저장 실패'));if(rewardBefore){const after=explorerRewardSummary(state),dx=after.xp-rewardBefore.xp,dc=after.earned-rewardBefore.earned;if(dx>0||dc>0){$('feedback').textContent+=' · 🏅 +'+dx+' XP'+(dc?' · 🪙 +'+dc+' 코인':'')+' 획득!';showExplorerCelebration('단원 연습 완료!')}}$('next').disabled=false
}
function practiceNext(){
 const p=practiceSession;if(parentMode||!p?.answered||p.phase==='result'||!current?.attemptSaved||holdLearning())return;
 const indices=practiceIndices75(p),pos=indices.indexOf(p.i);
 if(pos+1<indices.length){const next={...p,i:indices[pos+1],answered:false,lastOk:null,hintPending:false};if(!storePracticeSnapshot(next)){$('feedback').textContent+=' · 다음 연습 저장 실패';return}practiceSession=next;renderPractice();return}
 const attempts=practiceAttempts(p);if(indices.some(i=>!practiceEntryComplete(p,i,attempts))){reconcilePractice(p);renderPractice();return}
 if(p.phase!=='retry'&&practiceMisses75(p,attempts).length){
  const result={...p,phase:'result'};if(!storePracticeSnapshot(result)){$('feedback').textContent+=' · 결과 저장 실패';return}practiceSession=result;renderPracticeResult75(result);return
 }
 if(!clearPracticeSnapshot(p.id))return;practiceSession=null;renderPracticeResult75(p)
}
function renderPracticeResult75(p){
 stopVoice();current=null;draftReset();const retry=p.phase==='retry',indices=practiceIndices75(p),attempts=practiceAttempts(p,retry),first=practiceAttempts(p,false),correct=indices.filter(i=>attempts.get(i)?.ok).length,wrong=indices.filter(i=>attempts.has(i)&&!attempts.get(i).ok),firstCorrect=[...first.values()].filter(e=>e.ok).length;
 const recap=wrong.length?'<div class="practice-recap"><h3>다시 생각할 문제</h3>'+wrong.map(i=>{const q=p.qs[i],d=attempts.get(i)?.answerDetail;return '<details><summary>문제 '+(i+1)+' · 풀이 확인</summary><p class="practice-recap-text">'+learningEscape(q.q)+'</p>'+(d?'<p>제출한 답: '+learningEscape(d.input)+(d.inputCut?' …':'')+'</p>':'')+'<p>정답: '+learningEscape(q.answer)+'</p><p class="practice-recap-text">'+learningEscape(learningSolution(q))+'</p></details>'}).join('')+'</div>':'';
 $('app').innerHTML='<section class="practice-result75"><h2>'+(retry?'오답 다시 도전 완료':'자유학습 완료')+'</h2>'+(retry?'<p>처음 풀이 '+firstCorrect+'/'+p.qs.length+' 정답</p>':'')+'<p class="practice-result-score">'+correct+'/'+indices.length+' 정답</p>'+(retry?'<p>처음 성적과 경험치는 바뀌지 않아요. 다시 생각한 것 자체가 좋은 학습이에요.</p>':wrong.length?'<p>틀린 '+wrong.length+'문제만 다시 도전해 보세요. 처음 성적은 그대로 남아요.</p>':'<p>모든 문제를 맞혔어요!</p>')+recap+(p.phase==='result'&&wrong.length?'<button class="practice-retry-start" onclick="startPracticeRetry75()">오답 '+wrong.length+'문제 다시 도전</button><button onclick="finishPracticeResult75()">이번 연습 마치기</button>':'')+'<button onclick="navigate(unitOverview)">단원 목록</button>'+(p.phase==='result'?'<p class="muted">단원 목록으로 가도 이어서 다시 도전할 수 있어요.</p>':'')+'</section>';screenStart()
}
function startPracticeRetry75(){
 const p=practiceSession;if(parentMode||p?.phase!=='result'||holdLearning())return;
 const first=practiceAttempts(p,false),wrong=practiceMisses75(p,first);if(first.size!==p.qs.length||!wrong.length)return;
 const retry={...p,phase:'retry',retryIndices:wrong,i:wrong[0],correct:0,answered:false,lastOk:null,hintPending:false};if(!storePracticeSnapshot(retry)){alert('다시 도전할 문제를 저장하지 못했어요.');return}practiceSession=reconcilePractice(retry);renderPractice()
}
function finishPracticeResult75(){
 const p=practiceSession;if(parentMode||p?.phase!=='result'||holdLearning()||!clearPracticeSnapshot(p.id))return;practiceSession=null;navigate(unitOverview)
}

function renderHanja72Source(answered){
 const el=$('practice-source');if(!el||!(current?.hanja72||current?.hanja73))return;
 const info=hanjaQuestionInfo(current);if(!answered||!info){el.textContent='';return}
 const r=info.root;el.innerHTML='근거: 국립국어원 한국어기초사전 · '+r.slice(4).map(w=>'<a href="https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo='+w[4]+'" target="_blank" rel="noopener noreferrer">'+w[0]+'</a>').join(' · ');
}
