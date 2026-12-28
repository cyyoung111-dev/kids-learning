// Optional open-ended literacy. This is never automatically scored.
function validReflectionDay(d){return typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)}
function validReflections(rows){
 if(!objectRecord(rows))return false;
 return Object.entries(rows).every(([day,r])=>validReflectionDay(day)&&objectRecord(r)&&r.day===day&&[13,14,15,16].includes(r.sourceQ?.readingBank)&&validQuestion(r.sourceQ)&&isVerifiedReadingSource(r.sourceQ)&&(r.prompt91===undefined||r.prompt91===reflectionPrompt91(r.sourceQ))&&Array.isArray(r.attempts)&&r.attempts.length<=20&&r.attempts.every((a,i)=>objectRecord(a)&&typeof a.text==='string'&&a.text.trim().length>0&&a.text.length<=500&&validReflectionDay(a.submitted)&&
 (a.review===null&&i===r.attempts.length-1||objectRecord(a.review)&&['encourage','revise'].includes(a.review.choice)&&typeof a.review.feedback==='string'&&a.review.feedback.length<=300&&(a.review.choice==='encourage'||a.review.feedback.trim().length>0)&&validReflectionDay(a.review.day)&&(i===r.attempts.length-1||a.review.choice==='revise'))))
}
function reflectionLast(r){return r?.attempts?.at(-1)||null}
function reflectionLabel(r){const last=reflectionLast(r);return !last?'아직 쓰지 않았어요':!last.review?'부모 확인 대기':last.review.choice==='revise'?'한 번 더 생각하기':'부모 확인 완료'}
function reflectionPendingCount(s){return Object.values(s.reflections||{}).filter(r=>reflectionLast(r)&&!reflectionLast(r).review).length}
function reflectionQuestion(day){
 const p=state.records[day]||null,sample=p?.questions?.['문해력:0'],level=p?.levels?.['문해력']??chooseLevel('문해력',day);
 const tier=[0,1,2].includes(level)?level:1,g=grade(day);
 const bank=sample?.readingBank===16||(!sample&&(!p||p.version>=27))?16:sample?.readingBank===15||(!sample&&(!p||p.version>=22))?15:sample?.readingBank===14||p?.version>=18?14:13;
 const scoped=!p||p.version>=28;
 const pool=scoped?readingPool93(g,tier):bank===16?readingPool16(g,tier):bank===15?readingPool15(g,tier):(bank===13?readingPool13:readingPool14)(readingGradeForLevel(g,tier));
 const schedule=(scoped?readingSchedule93:bank===16?readingSchedule16:bank===15?readingSchedule15:bank===13?readingSchedule13:readingSchedule14)(state,g,tier,day);
 const r=pool.find(x=>x.id===sample?.contentId)||pool.find(x=>x.id===schedule.order[0]);
 if(!r)return null;
 const v=r.variants[tier===0?0:2];
 const q={q:r.passages[tier]+'\n'+v.prompt,answer:v.answer,ex:v.ex,opts:v.opts.slice(),src:r.source,sourceVerified:true,sourceReviewed:r.reviewed||'2026-12-26',topic:r.topic,contentId:r.id,unit:r.topic.startsWith('경제')?'reading-economy':'reading-facts',readingBank:bank===16&&!newReading16.some(x=>x.id===r.id)?15:bank,readingTier:tier,readingSkill:v.skill};
 return isVerifiedReadingSource(q)?q:null
}
function reflectionPrompt91(q){const n=newReading16.find(x=>x.id===q.contentId);return n?n.think+' 글 속 단서를 한 가지 이용해 내 생각을 설명해요.':'글 속에서 근거가 되는 문장을 찾아 왜 그렇게 생각했는지 설명해요. 비슷한 상황을 한 가지 떠올려도 좋아요.'}
let reflectionDay=null,parentReflectionDay=null;
function reflectionScreen(day=today()){
 if(parentMode||preschoolActive())return false;
 if(diagnosticOfferNeeded()){diagnosticOffer();return false}
 if(!validReflectionDay(day)||day>today()||!flushDrafts79())return false;
 stopVoice();practiceSession=null;draftReset();current=null;
 let r=state.reflections?.[day];
 if(!r){if(day!==today()||holdLearning())return false;const sourceQ=reflectionQuestion(day);if(!sourceQ)return false;const prior=state.reflections;r={day,sourceQ,prompt91:reflectionPrompt91(sourceQ),attempts:[]};state.reflections={...(prior||{}),[day]:r};if(!save(true)){if(prior===undefined)delete state.reflections;else state.reflections=prior;const retry=studySaveRetrySafe();$('app').innerHTML='<section><h2>생각 쓰기 준비 저장 실패</h2><p>기존 기록은 그대로 보존했습니다.</p>'+(retry?'<button onclick="reflectionScreen()">다시 준비하기</button>':'<p>부모 설정에서 원본 백업을 확인해 주세요.</p>')+'<button onclick="navigate(todayLearning)">학습 화면으로</button></section>';return false}}
 reflectionDay=day;current=r.sourceQ;
 const last=reflectionLast(r),editable=!last||last.review?.choice==='revise';
 $('app').innerHTML='<section class="study-screen" data-study-kind="reflection"><h2>✏️ 생각 쓰기</h2><p>'+day+' · '+reflectionLabel(r)+'</p><div id="question-art"></div><div id="q"></div><button onclick="speak(current.q)">지문과 질문 듣기</button><p>내 생각을 한두 문장으로 설명해요. 글에서 찾은 단서를 함께 쓰면 좋아요. 이 활동은 자동으로 정답·오답을 매기지 않아요.</p>'+(r.prompt91?'<article class="family-note91"><strong>한 번 더 생각해요</strong><p>'+learningEscape(r.prompt91)+'</p></article>':'')+'<div id="reflection-history"></div>'+
 (editable&&r.attempts.length<20?'<label for="answer">내 생각</label><textarea id="answer" rows="4" maxlength="500" placeholder="내 말로 설명해 보세요"></textarea><button onclick="listen()">말로 쓰기</button><button id="submit-reflection" onclick="submitReflection()">부모님에게 보여주기</button>':'<p>부모님의 확인 결과를 여기서 볼 수 있어요. 다음 학습은 달력에서 이어 하세요.</p>')+
 '<p id="feedback" role="status"></p><p class="muted" id="reflection-source"></p><button onclick="navigate(home)">학습 화면으로</button><h3>이전 생각 쓰기</h3><div id="reflection-days"></div></section>';
 renderLearningText(current,'문해력');renderQuestionArt(current,'문해력');$('reflection-source').textContent='사실 출처: '+current.src;
 const history=$('reflection-history');
 for(const [i,a] of r.attempts.entries()){const box=document.createElement('article');box.className='reflection-note';const h=document.createElement('strong');h.textContent='나의 설명 '+(i+1);const p=document.createElement('p');p.textContent=a.text;box.append(h,p);if(a.review){const f=document.createElement('p');f.textContent=(a.review.choice==='encourage'?'부모님: 잘 확인했어요':'부모님: 한 번 더 생각해 볼까요?')+(a.review.feedback?' · '+a.review.feedback:'');box.append(f)}history.append(box)}
 for(const d of Object.keys(state.reflections||{}).filter(x=>x!==day).sort().reverse().slice(0,14)){const b=document.createElement('button');b.type='button';b.textContent=d+' · '+reflectionLabel(state.reflections[d]);b.onclick=()=>reflectionScreen(d);$('reflection-days').append(b)}
 if(editable&&r.attempts.length<20)draftBind({key:'reflection:'+day+':'+r.attempts.length,ids:['answer']});
 syncStudyLayout(current,'문해력');return true
}
function submitReflection(){
 if(parentMode||preschoolActive()||holdLearning()||!validReflectionDay(reflectionDay))return false;
 const r=state.reflections?.[reflectionDay],last=reflectionLast(r),text=$('answer')?.value.trim();
 if(!r||current!==r.sourceQ||!text||text.length>500||r.attempts.length>=20||last&&last.review?.choice!=='revise')return false;
 const attempt={text,submitted:today(),review:null};r.attempts.push(attempt);
 if(!save(true)){r.attempts.pop();$('feedback').textContent=studySaveRetrySafe()?'제출 저장 실패 · 초안은 그대로예요. 이 화면에서 다시 시도해 주세요.':'저장 상태가 달라졌어요. 현재 초안을 보존하고 부모 설정에서 백업을 확인해 주세요.';return false}
 draftClear();reflectionScreen(reflectionDay);$('feedback').textContent='생각을 잘 보내었어요! 부모님이 읽어 볼 거예요.';return true
}
function parentReflectionScreen(){
 if(!parentOnly())return false;draftReset();current=null;parentReflectionDay=null;
 $('app').innerHTML='<section><h2>생각 쓰기 확인</h2><p>자동 점수 없이 글의 근거와 아이의 설명을 함께 봅니다.</p><p>확인 대기 '+reflectionPendingCount(state)+'건</p><div id="parent-reflection-list"></div><button onclick="navigate(parentDashboard)">학습 리포트</button></section>';
 const el=$('parent-reflection-list'),days=Object.keys(state.reflections||{}).filter(d=>state.reflections[d].attempts.length).sort((a,b)=>{const p=d=>Number(!!reflectionLast(state.reflections[d])&&!reflectionLast(state.reflections[d]).review);return p(b)-p(a)||b.localeCompare(a)});
 if(!days.length)el.textContent='아직 제출한 생각 쓰기가 없어요.';
 for(const day of days){const b=document.createElement('button');b.type='button';b.textContent=day+' · '+reflectionLabel(state.reflections[day]);b.onclick=()=>parentReflectionReview(day);el.append(b)}return true
}
function parentReflectionReview(day){
 if(!parentOnly()||!validReflectionDay(day)||!flushDrafts79())return false;draftReset();const r=state.reflections?.[day],last=reflectionLast(r);if(!last)return false;parentReflectionDay=day;
 $('app').innerHTML='<section><h2>생각 쓰기 · 부모 확인</h2><p>'+day+'</p><p id="parent-reflection-prompt"></p><div class="reflection-note"><strong>아이의 설명</strong><p id="parent-reflection-answer"></p></div><div id="parent-reflection-history"></div><div class="reflection-note"><strong>함께 볼 글 속 핵심</strong><p id="parent-reflection-rubric"></p></div><p class="muted">표현이 예시와 달라도 글의 사실과 이유가 맞으면 격려해 주세요. 맞춤법은 필요한 부분만 부드럽게 알려 주세요.</p>'+
 (last.review?'<p id="parent-reflection-reviewed"></p>':'<label for="reflection-feedback">부모님 한마디 (300자)</label><textarea id="reflection-feedback" rows="3" maxlength="300"></textarea><button onclick="saveReflectionReview(\'encourage\')">확인하고 격려하기</button><button onclick="saveReflectionReview(\'revise\')">다시 생각할 질문 보내기</button>')+
 '<p id="feedback" role="status"></p><button onclick="parentReflectionScreen()">생각 쓰기 목록</button></section>';
 $('parent-reflection-prompt').textContent=r.sourceQ.q+(r.prompt91?'\n함께 생각할 질문: '+r.prompt91:'');$('parent-reflection-answer').textContent=last.text;$('parent-reflection-rubric').textContent=learningSolution(r.sourceQ);for(const [i,a] of r.attempts.slice(0,-1).entries()){const box=document.createElement('article');box.className='reflection-note';box.textContent='이전 설명 '+(i+1)+'\n'+a.text+'\n부모 의견: '+(a.review?.feedback||'');$('parent-reflection-history').append(box)}
 if(last.review)$('parent-reflection-reviewed').textContent=reflectionLabel(r)+(last.review.feedback?' · '+last.review.feedback:'');
 else draftBind({key:'reflection-review:'+day+':'+r.attempts.length,ids:['reflection-feedback']});return true
}
function saveReflectionReview(choice){
 if(!parentOnly()||holdLearning()||!['encourage','revise'].includes(choice)||!validReflectionDay(parentReflectionDay))return false;
 const r=state.reflections?.[parentReflectionDay],last=reflectionLast(r),feedback=$('reflection-feedback')?.value.trim()||'';
 if(!last||last.review||feedback.length>300)return false;
 if(choice==='revise'&&!feedback){$('feedback').textContent='어떤 부분을 다시 생각하면 좋을지 한마디 적어 주세요.';return false}
 const previous=last.review;last.review={choice,feedback,day:today()};if(!save(true)){last.review=previous;$('feedback').textContent=studySaveRetrySafe()?'확인 저장 실패 · 초안을 유지했어요. 다시 시도해 주세요.':'저장 상태가 달라졌어요. 초안을 보존하고 백업을 확인해 주세요.';return false}
 draftClear();parentReflectionReview(parentReflectionDay);$('feedback').textContent='부모님 의견을 저장했어요.';return true
}

// A child/parent-entered curiosity bookmark, not a score or an aptitude label.
// Only the question topic and day are saved; no personal recording or message.
function validCuriosity122(x){
 return x===undefined||!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length<=3000&&JSON.stringify(x).length<=250000&&Object.entries(x).every(([k,v])=>v&&validReflectionDay(v.day)&&typeof v.topic==='string'&&v.topic.trim().length>0&&v.topic.length<=80&&['문해력','수학','영어','입학 전'].includes(v.subject)&&typeof v.key==='string'&&v.key.length>0&&v.key.length<=200&&k===v.day+'|'+v.subject+'|'+v.key);
}
function curiosityCurrent122(){
 if(parentMode)return null;
 const day=today();
 if(typeof preschoolSession!=='undefined'&&preschoolSession?.answered){
  const q=preschoolCurrent();if(!q||preschoolSession.day!==day)return null;
  return {day,subject:'입학 전',key:q.id,topic:preschoolCategories[q.category]?.[1]||'놀이'};
 }
 const q=current;if(!q?.attemptSaved||q.hintPending)return null;
 const s=practiceSession?units.find(u=>u.id===practiceSession.id)?.subject:typeof subject==='string'?subject:null;
 if(!['문해력','수학','영어'].includes(s))return null;
 const name=q.topic||units.find(u=>u.id===q.unit)?.name||s;
 const key=q.contentId||q.englishId||q.id||questionRotationKey78(q,s,q.grade);
 if(typeof key!=='string'||!key||key.length>200||typeof name!=='string'||!name.trim()||name.length>80)return null;
 return {day,subject:s,key,topic:name};
}
function curiosityKey122(row){return row.day+'|'+row.subject+'|'+row.key}
function curiosityMark122(){
 if(holdLearning())return false;const row=curiosityCurrent122(),el=$('curiosity122');if(!row||!el)return false;
 const k=curiosityKey122(row),old=state.curiosity122;if(old?.[k])return true;
 const next={...(old||{}),[k]:row};if(!validCuriosity122(next)){el.textContent='관심 기록이 많아요. 부모님과 확인해요.';return false}
 state.curiosity122=next;if(!save(true)){if(old===undefined)delete state.curiosity122;else state.curiosity122=old;el.textContent='저장하지 못했어요. 다시 눌러 주세요.';return false}
 el.textContent='✓ 더 알아보고 싶은 주제로 저장했어요';el.disabled=true;return true;
}
function renderCuriosity122(){
 const prev=$('curiosity122'),row=curiosityCurrent122();if(!row){prev?.remove?.();return}
 const f=$('feedback')||$('pre-feedback');if(!f?.parentElement||typeof document.createElement!=='function')return;
 const b=prev||document.createElement('button');b.id='curiosity122';b.type='button';b.className='curiosity-mark122';b.onclick=curiosityMark122;const marked=!!state.curiosity122?.[curiosityKey122(row)];
 b.textContent=marked?'✓ 더 알아보고 싶은 주제로 저장했어요':'💡 이 주제 더 궁금해요';b.disabled=marked;
 if(!prev){const next=$('pre-next'),dock=next?.closest?.('.study-action-dock93'),anchor=dock||next||f;anchor.after(b)}
}
function curiosityReport122(profile,from,end){
 const marks=Object.values(profile.curiosity122||{}).filter(r=>r.day>=from&&r.day<=end),groups=new Map();
 for(const m of marks){const k=m.subject+'|'+m.topic;let g=groups.get(k)||{topic:m.topic,subject:m.subject,days:new Set(),n:0,last:m.day};g.n++;g.days.add(m.day);if(m.day>g.last)g.last=m.day;groups.set(k,g)}
 const rows=[...groups.values()].sort((a,b)=>b.days.size-a.days.size||b.last.localeCompare(a.last)||a.topic.localeCompare(b.topic,'ko'));
 if(!rows.length)return '<details class="curiosity-report122"><summary>더 궁금해요 · 관심 주제</summary><p>아이 또는 함께한 보호자가 ‘더 궁금해요’를 눌러 저장한 주제가 이곳에 표시됩니다. 아직 표시된 주제는 없어요. 관심을 보이지 않았다는 판단을 뜻하지 않습니다.</p></details>';
 return '<details class="curiosity-report122"><summary>더 궁금해요 · 관심 주제 '+rows.length+'개</summary><p>아이와 함께 체크한 소재의 기록입니다. 정답률이나 적성 판정이 아닙니다. 학습 상황에서 무엇이 궁금했는지 함께 이야기해 보세요.</p>'+rows.map(r=>'<p><strong>'+learningEscape(r.topic)+'</strong> · '+learningEscape(r.subject)+' · '+r.days.size+'일 · '+r.n+'번 · 최근 '+r.last+'</p>').join('')+'<p>가족 질문: 이 주제에 대해 책이나 도서관에서 무엇을 더 찾아보고 싶나요?</p></details>';
}
