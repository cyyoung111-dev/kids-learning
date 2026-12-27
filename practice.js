// Independent practice: never changes daily assignment, first accuracy or stars.
// Pending session snapshots are keyed per child and unit, not counted as attempts.
let practiceSession=null;
function unitQuestions(id,day,g,level,mathVersion=25){const u=units.find(x=>x.id===id);if(!u)return [];if(id==='reading-hanja')return Array.from({length:5},(_,i)=>hanja73Question(day,g,level,i)).filter(q=>q&&validQuestion(q));const p={version:mathVersion,grade:g,levels:{[u.subject]:level},englishFocus:english16Focus(state,g,day),englishOrder:english20Schedule(state,g,day).order,mathFocus:math20Focus(state,g,day,true)?.skill||null};const seen=new Set(),out=[],term=Number(day.slice(5,7))>=3&&Number(day.slice(5,7))<=8?1:2;if(u.subject==='수학'&&!math21PracticeUnits(g,term,level).includes(id))return [];
 for(let i=0;i<120&&out.length<5;i++){let q;
 if(u.subject==='수학')q={...(mathVersion>=25?generateMath23:mathVersion>=24?generateMath22:generateMath21)({date:day,subject:u.subject,plan:p},i,id),schema:1,id:day+':practice:'+id+':'+i,grade:g,level,term,verified:false};
 else if(u.subject==='영어')q={...generateEnglish20({date:day,subject:u.subject,plan:p},i,id),schema:1,id:day+':practice:'+id+':'+i,grade:g,level,term,verified:false};
 else q=makeQuestion({date:day,subject:u.subject,plan:p},i);
 const key=q.englishId||q.contentId||q.q+JSON.stringify(q.art||{});if(q.unit===id&&!seen.has(key)&&validQuestion(q)){seen.add(key);out.push(q)}}return out}
function practiceStorageKey(profile,id){return 'learning-practice-v1:'+profile+':'+id}
function newPracticeId(){try{return window.crypto.randomUUID()}catch{return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}}
function validPracticeSnapshot(p,id){return !!p&&p.id===id&&typeof p.sessionId==='string'&&p.sessionId.length>=6&&p.sessionId.length<=100&&Array.isArray(p.qs)&&p.qs.length>0&&p.qs.length<=5&&p.qs.every(q=>validQuestion(q)&&q.unit===id&&typeof q.id==='string')&&Number.isInteger(p.i)&&p.i>=0&&p.i<p.qs.length}
function readPracticeSnapshot(id){try{const raw=readAuxRaw(practiceStorageKey(activeProfile,id));if(!raw||raw.length>30000)return null;const p=JSON.parse(raw);return validPracticeSnapshot(p,id)?p:null}catch{return null}}
function storePracticeSnapshot(p){try{if(!validPracticeSnapshot(p,p.id))return false;const raw=JSON.stringify(p);if(raw.length>30000)return false;writeAuxRaw(practiceStorageKey(activeProfile,p.id),raw);return true}catch(e){auxWarning(e);return false}}
function clearPracticeSnapshot(id){try{writeAuxRaw(practiceStorageKey(activeProfile,id),null);return true}catch(e){auxWarning(e);return false}}
function practiceAttempts(p){const result=new Map();for(const e of state.history||[])if(e.mode==='practice'&&e.practiceSession===p.sessionId&&e.unit===p.id&&Number.isInteger(e.practiceIndex)&&e.practiceIndex>=0&&e.practiceIndex<p.qs.length&&!result.has(e.practiceIndex))result.set(e.practiceIndex,e);return result}
function reconcilePractice(p){
 const attempts=practiceAttempts(p);let firstMissing=0;while(firstMissing<p.qs.length&&attempts.has(firstMissing))firstMissing++;
 if(p.i>firstMissing)p.i=firstMissing;
 p.correct=[...attempts.values()].filter(x=>x.ok).length;p.answered=attempts.has(p.i);p.lastOk=p.answered?attempts.get(p.i).ok:null;
 return p
}
function startUnit(id){
 if(preschoolActive()){preschoolHome();return}if(diagnosticOfferNeeded()){diagnosticOffer();return}if(holdLearning())return;const u=units.find(x=>x.id===id);if(!u)return;
 let p=readPracticeSnapshot(id);
 if(!p){const qs=unitQuestions(id,today(),grade(today()),chooseLevel(u.subject,today()));if(!qs.length){alert('현재 학년과 난이도에 해당하는 문항이 없습니다.');return}p={id,sessionId:newPracticeId(),qs,i:0,correct:0,answered:false,lastOk:null}}
 practiceSession=reconcilePractice(p);
 if(!storePracticeSnapshot(practiceSession)){alert('연습 임시 진행을 저장하지 못했습니다. 저장 공간을 확인해 주세요.');practiceSession=null;return}
 renderPractice()
}
function practiceHasPending(id){return !!readPracticeSnapshot(id)}
function renderPractice(){
 stopVoice();
 const p=practiceSession;current={...p.qs[p.i],attemptSaved:p.answered};$('app').innerHTML=`<section class="study-screen" data-study-kind="practice"><h2>${p.id==='reading-hanja'?'한자 어휘 탐험':'자유학습'} ${p.i+1}/${p.qs.length}</h2><div id="question-art"></div><p class="muted">${current.opts?'객관식':'주관식 · 짧게 답하기'}</p><p id="reading-skill" class="muted" hidden></p><div id="q"></div><button onclick="speak(current.q)">문제 듣기</button>${current.audio?'<button id="answer-audio" onclick="readAnswerAudio()" '+(answerAudioReveals(current)&&!p.answered?'disabled':'')+'>영어 듣기</button>':''}${englishTranscriptControls(current)}${englishReplyControls(current)}${mathPrincipleControls(current,units.find(u=>u.id===p.id).subject)}${learningHintControls(current,units.find(u=>u.id===p.id).subject)}<div id="choices" class="answer-choices"></div><input id="answer"><button onclick="listen()">말로 답하기</button>${mathWorkControls(current,units.find(u=>u.id===p.id).subject)}<button data-study-submit onclick="practiceAnswer($('answer').value)">확인</button><p id="feedback" aria-live="polite"></p>${current.englishBank===19?'<p id="english-practice-note" class="muted" hidden>표현을 듣고 소리 내어 따라 말해 보세요. 따라 말하기는 별도 채점하지 않아요.</p>':''}<button id="answer-explanation" ${p.answered?'':'disabled'} onclick="readAnswerExplanation()">해설 듣기</button><p class="muted" id="practice-source"></p><button id="next" ${p.answered?'':'disabled'} onclick="practiceNext()">다음</button><button onclick="unitOverview()">잠시 쉬기</button></section>`;
 renderLearningText(current,units.find(u=>u.id===p.id).subject);if($('reading-skill')){$('reading-skill').hidden=!current.readingSkill;$('reading-skill').textContent=(current.readingBank>=12?['기초 지문 · ','기본 지문 · ','도전 지문 · '][current.readingTier]||'':'')+(current.readingSkill||'')}renderQuestionArt(current,units.find(u=>u.id===p.id).subject);$('practice-source').textContent=(current.hanja72||current.hanja73)?'':current.src?(isVerifiedReadingSource(current)?'출처 사실 대조 완료: ':'참고 출처 후보: ')+current.src:'';
 $('choices').innerHTML=(current.opts||[]).map((_,i)=>`<button id="practice-choice-${i}" onclick="practiceAnswer(current.opts[${i}])"></button>`).join('');
 (current.opts||[]).forEach((v,i)=>$('practice-choice-'+i).textContent=v);
 draftBind({key:'practice:'+p.id+':'+current.id+':'+hash(current.q),ids:mathWorkEligible(current)?['answer','work-note','math-concept-draft']:['answer']});renderMathConcept(p.answered,p.answered?practiceAttempts(p).get(p.i):null);
 if(p.answered){if(mathWorkEligible(current)&&$('work-note')){const entry=practiceAttempts(p).get(p.i);$('work-note').value=entry?.workNote||'';$('work-note').readOnly=true}$('feedback').textContent=(p.lastOk?'정답! ':'다시 확인해 보세요. ')+learningSolution(current)+' · 저장된 풀이';$('next').disabled=false;answerToolState()}
 renderHanja72Source(p.answered);syncStudyLayout(current,units.find(u=>u.id===p.id).subject)
}
function practiceAnswer(a){
 const p=practiceSession;if(parentMode||!p||p.answered||!current||!a.trim()||holdLearning())return;
 try{checkAuxRaw(practiceStorageKey(activeProfile,p.id))}catch(e){auxWarning(e);return}
 if(practiceAttempts(p).has(p.i)){reconcilePractice(p);renderPractice();return}
 stopVoice();const rewardBefore=p.i===p.qs.length-1&&p.qs.length===5?explorerRewardSummary(state):null;const ok=matchesQuestion(a,current);p.answered=true;p.correct+=Number(ok);p.lastOk=ok;
 recordAttempt(state,{day:today(),subject:units.find(u=>u.id===p.id).subject,unit:p.id,mode:'practice',ok,practiceSession:p.sessionId,practiceIndex:p.i,...submittedAnswer74(current,a),...mathWorkEntry(current),...mathConceptEntry(current)});
 if(!save()){$('feedback').textContent='채점 결과 저장 미확인 · 부모 설정에서 백업하세요.';$('next').disabled=true;return}
 current.attemptSaved=true;answerToolState();renderHanja72Source(true);renderMathConcept(true);if(mathWorkEligible(current)&&$('work-note'))$('work-note').readOnly=true;draftClear();const kept=storePracticeSnapshot(p);
 $('feedback').textContent=(ok?'정답! ':'다시 확인해 보세요. ')+learningSolution(current)+(kept?'':' · 풀이 저장 완료, 임시 진행 저장 실패');if(rewardBefore){const after=explorerRewardSummary(state),dx=after.xp-rewardBefore.xp,dc=after.earned-rewardBefore.earned;if(dx>0||dc>0){$('feedback').textContent+=' · 🏅 +'+dx+' XP'+(dc?' · 🪙 +'+dc+' 코인':'')+' 획득!';showExplorerCelebration('단원 연습 완료!')}}$('next').disabled=false
}
function practiceNext(){
 const p=practiceSession;if(!p?.answered||!current?.attemptSaved||holdLearning())return;
 if(p.i+1<p.qs.length){const next={...p,i:p.i+1,answered:false,lastOk:null};if(!storePracticeSnapshot(next)){$('feedback').textContent+=' · 다음 연습 저장 실패';return}practiceSession=next;renderPractice();return}
 if(!clearPracticeSnapshot(p.id))return;stopVoice();practiceSession=null;current=null;draftReset();$('app').innerHTML=`<section><h2>자유학습 완료</h2><p>${p.correct}/${p.qs.length} 정답</p><button onclick="unitOverview()">단원 목록</button></section>`
}

function renderHanja72Source(answered){
 const el=$('practice-source');if(!el||!(current?.hanja72||current?.hanja73))return;
 const info=hanjaQuestionInfo(current);if(!answered||!info){el.textContent='';return}
 const r=info.root;el.innerHTML='근거: 국립국어원 한국어기초사전 · '+r.slice(4).map(w=>'<a href="https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo='+w[4]+'" target="_blank" rel="noopener noreferrer">'+w[0]+'</a>').join(' · ');
}
