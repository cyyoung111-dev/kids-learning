// Short, informal placement check; not a school exam or a diagnosis of ability.
const diagnosticSubjects=['문해력','수학','영어'];
function diagnosticGrade(g){return Math.max(1,Math.min(6,Number.isInteger(g)?g:1))}
function diagnosticMath(g){
 const b=g===1?[
 ['사과 6개와 3개는 모두 몇 개일까요?','9','6 + 3 = 9'],['공 9개 중 4개를 꺼냈어요. 남은 공은?','5','9 - 4 = 5'],['책 8권에 7권을 더 놓았어요. 모두 몇 권인가요?','15','8 + 7 = 15'],['연필 14자루 중 6자루를 나눠 줬어요. 몇 자루가 남았나요?','8','14 - 6 = 8'],['10개와 13개를 모으면 몇 개일까요?','23','10 + 13 = 23']
 ]:g===2?[
 ['사과 23개와 배 8개는 모두 몇 개인가요?','31','23 + 8 = 31'],['연필 41자루 중 9자루를 나눠 줬어요. 몇 자루 남았나요?','32','41 - 9 = 32'],['책 36권과 27권이 있어요. 모두 몇 권일까요?','63','36 + 27 = 63'],['공 72개 중 38개를 사용했어요. 몇 개 남았나요?','34','72 - 38 = 34'],['빵을 4개씩 6봉지에 담았어요. 모두 몇 개일까요?','24','4 × 6 = 24']
 ]:g<=4?[
 ['사과 57개와 배 48개는 모두 몇 개일까요?','105','57 + 48 = 105'],['도서관에 책 123권과 248권이 있어요. 모두 몇 권일까요?','371','123 + 248 = 371'],['색연필 320자루 중 145자루를 나눴어요. 몇 자루 남았나요?','175','320 - 145 = 175'],['연필 12자루씩 4묶음에는 모두 몇 자루가 있나요?','48','12 × 4 = 48'],['쿠키 35개를 5명에게 똑같이 나눠주면 한 명당 몇 개일까요?','7','35 ÷ 5 = 7']
 ]:[
 ['250원과 175원을 더하면 얼마일까요?','425','250 + 175 = 425'],['책 830권 중 275권을 빌려줬어요. 몇 권 남았나요?','555','830 - 275 = 555'],['36개씩 8상자가 있어요. 모두 몇 개일까요?','288','36 × 8 = 288'],['84개를 7명에게 똑같이 나누면 한 명당 몇 개일까요?','12','84 ÷ 7 = 12'],['4,500원으로 한 개에 1,200원인 빵 3개를 샀어요. 얼마 남았나요?','900','4500 - 1200 × 3 = 900']
 ];return b.map(([q,answer,ex])=>({q,answer,ex,subject:'수학',unit:q.includes('원')?'math-money':ex.includes('÷')?'math-div':ex.includes('×')?'math-mul':ex.includes('-')?'math-sub':'math-add'}));
}
function diagnosticReadingLegacy(g){
 const ids=g===1?['legacy-fact-0','hands','water','kimjang','reuse']:g===2?['legacy-fact-1','hands','kimjang','reuse','hwaseong']:g<=4?['water','hwaseong','artemis','budget','risk']:['artemis','hwaseong','stock','bond','diversify'];
 return ids.map((id,i)=>{const r=factualTopics.find(x=>x[0]===id);const q={q:r[3]+'\n'+r[4],opts:r[5],answer:r[5][r[6]],ex:r[7],src:r[8]+': '+r[9],sourceVerified:true,sourceReviewed:'2026-12-26',topic:r[2],contentId:r[0],subject:'문해력',unit:r[2].startsWith('경제')?'reading-economy':'reading-facts'};return i%2?toShortReading(q):q})
}
// v2 reading placement: short literal -> standard short/reason -> extended reason.
// v1 is frozen for resumed sessions and prior diagnostic records.
function diagnosticReading(g,version=2){
 if(version===1)return diagnosticReadingLegacy(g);
 const ids=g===1?['hands','bees','water','kimjang','legacy-fact-0']:g===2?['hands','bees','hwaseong','cheomseongdae','seasons']:g===3?['reuse','lava','hwaseong','tides','stock']:g===4?['bees','jeju','tides','stock','compound']:['water','jeju','artemis','compound','diversify'];
 const tiers=[0,0,1,1,2],types=[0,0,1,2,2];
 return ids.map((id,i)=>{const r=readingBank12.find(x=>x.id===id),tier=tiers[i],v=r.variants[types[i]],base={q:r.passages[tier]+'\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,sourceVerified:true,sourceReviewed:'2026-12-26',readingBank:12,readingTier:tier,readingSkill:v.skill,topic:r.topic,contentId:id,subject:'문해력',unit:r.topic.startsWith('경제')?'reading-economy':'reading-facts'};return v.opts?{...base,opts:v.opts.slice() }:{...base,responseType:'short',aliases:v.aliases.slice()}})
}
function diagnosticEnglish(g){
 const b=[
 ['Hello의 뜻은?','Hello',['안녕하세요','안녕히 주무세요','미안합니다'],0],
 ['Apple의 뜻은?','Apple',['책','사과','버스'],1],
 ['Thank you의 뜻은?','Thank you',['부탁합니다','만나서 반갑습니다','감사합니다'],2],
 ['What is your name?의 뜻은?','What is your name?',['이름이 뭐예요?','어디에 가나요?','몇 살이에요?'],0],
 ['상대가 Thank you!라고 말했어요. 적절한 답은?','Thank you!',['Good night.','You are welcome.','I am ten.'],1]
 ];return b.map(([q,audio,opts,i])=>({q,audio,opts,answer:opts[i],ex:opts[i],subject:'영어',unit:'english-words',lang:'ko-KR'}))
}
function diagnosticBank(g,version=3){g=diagnosticGrade(g);return [...diagnosticReading(g,version),...diagnosticMath(g),...(version>=3?diagnosticEnglish16(g):diagnosticEnglish(g))]}
function scoreDiagnostic(g,results,day,version=3){
 if(![1,2,3].includes(version))return null;const qs=diagnosticBank(g,version);if(!Array.isArray(results)||results.length!==qs.length||!results.every(v=>v===true||v===false||v===null))return null;
 const scores={};for(const s of diagnosticSubjects){const rows=results.filter((_,i)=>qs[i].subject===s),correct=rows.filter(v=>v===true).length,skipped=rows.filter(v=>v===null).length;scores[s]={total:rows.length,correct,skipped,level:correct===5?2:correct>=3?1:0}}
 const record={version,grade:diagnosticGrade(g),day,scores};
 if(version>=2){const readingSkills={};for(let i=0;i<5;i++){const skill=qs[i].readingSkill,t=readingSkills[skill]||{total:0,correct:0,skipped:0};t.total++;t.correct+=Number(results[i]===true);t.skipped+=Number(results[i]===null);readingSkills[skill]=t}record.readingSkills=readingSkills}
 if(version===3){const englishSkills={};for(let i=10;i<15;i++){const skill=qs[i].englishSkill,t=englishSkills[skill]||{total:0,correct:0,skipped:0};t.total++;t.correct+=Number(results[i]===true);t.skipped+=Number(results[i]===null);englishSkills[skill]=t}record.englishSkills=englishSkills}
 return record
}
function validDiagnostic(d){
 if(!(!!d&&[1,2,3].includes(d.version)&&diagnosticGrade(d.grade)===d.grade&&typeof d.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d.day)&&diagnosticSubjects.every(s=>{const v=d.scores?.[s];return v?.total===5&&Number.isInteger(v.correct)&&Number.isInteger(v.skipped)&&v.correct>=0&&v.skipped>=0&&v.correct+v.skipped<=5&&v.level===(v.correct===5?2:v.correct>=3?1:0)})))return false;
 if(d.version!==3&&d.listeningSubstitute!==undefined)return false;if(d.version===1)return true;
 const expected={'글 속 단서 찾기':2,'핵심 내용 짧게 답하기':1,'이유·관계 생각하기':2};
 if(!d.readingSkills||Object.keys(d.readingSkills).length!==3)return false;
 let correct=0,skipped=0;for(const [k,n] of Object.entries(expected)){const t=d.readingSkills[k];if(!t||t.total!==n||!Number.isInteger(t.correct)||!Number.isInteger(t.skipped)||t.correct<0||t.skipped<0||t.correct+t.skipped>n)return false;correct+=t.correct;skipped+=t.skipped}
 if(correct!==d.scores.문해력.correct||skipped!==d.scores.문해력.skipped)return false;
 if(d.version===2)return true;
 if(!d.englishSkills||Object.keys(d.englishSkills).length!==3)return false;
 correct=0;skipped=0;for(const [k,n] of Object.entries({'듣기 이해':2,'읽기 이해':2,'표현 연습':1})){const t=d.englishSkills[k];if(!t||t.total!==n||!Number.isInteger(t.correct)||!Number.isInteger(t.skipped)||t.correct<0||t.skipped<0||t.correct+t.skipped>n)return false;correct+=t.correct;skipped+=t.skipped}
 const sub=d.listeningSubstitute,listening=d.englishSkills['듣기 이해'];if(sub!==undefined&&(!sub||!['total','correct','skipped'].every(k=>Number.isInteger(sub[k])&&sub[k]>=0)||sub.total>listening.total||sub.correct>listening.correct||sub.skipped>listening.skipped||sub.correct+sub.skipped>sub.total||sub.total-sub.correct-sub.skipped>listening.total-listening.correct-listening.skipped))return false;
 return correct===d.scores.영어.correct&&skipped===d.scores.영어.skipped
}
function diagnosticLevel82(d,subject){
 const score=d?.scores?.[subject],sub=subject==='영어'?d?.listeningSubstitute:null;if(!score)return 1;if(!sub?.total)return score.level;
 const n=score.total-sub.total,correct=score.correct-sub.correct;
 // Text-accessibility substitutes are not independent listening evidence.
 // Do not promote to the highest general level from incomplete diagnosis.
 return n>=3&&correct/n<.6?0:1
}
function diagnosticRecommendation(subject,g){const d=state.diagnostic;return validDiagnostic(d)&&d.grade===diagnosticGrade(g)?diagnosticLevel82(d,subject):1}
function diagnosticOfferNeeded(){if(preschoolActive())return false;return !validDiagnostic(state.diagnostic)||state.diagnostic.grade!==diagnosticGrade(grade(today()))}
function diagnosticHasPending(){const g=diagnosticGrade(grade(today()));return !!(readDraft(activeProfile,'diagnostic-progress')||readDraft(activeProfile,'diagnostic-answer:'+g+':0')||readDraft(activeProfile,'diagnostic-answer:v2:'+g+':0')||readDraft(activeProfile,'diagnostic-answer:v3:'+g+':0'))}
function diagnosticOffer(){
 markMainMenu("child-home");draftReset();current=null;$('app').innerHTML='<span id="kids-cloud-idle-home" hidden></span><p id="kids-cloud-child-status" role="status" hidden></p><section class="diagnostic-intro"><h2>학습 시작 전 기초 진단</h2><button class="diagnostic-start" onclick="startDiagnostic()">'+(diagnosticHasPending()?'기초 진단 이어하기':'기초 진단 시작')+'</button><p>문해력·수학·영어 15문항으로 나에게 맞는 난이도를 찾아요. 모르면 모르겠어요를 눌러도 돼요.</p></section>';if(typeof placeAppForIntro==='function')placeAppForIntro(true);if(typeof kidsAutoIdleEntered==='function')kidsAutoIdleEntered()
}

let diagnosticSession=null;
function startDiagnostic(){
 if(parentMode||holdLearning())return;if(preschoolActive()){preschoolHome();return}if(typeof placeAppForIntro==='function')placeAppForIntro(false);stopVoice();practiceSession=null;draftReset();
 const g=diagnosticGrade(grade(today()));let prev;
 try{prev=JSON.parse(readDraft(activeProfile,'diagnostic-progress')?.progress||'null')}catch{}
 const validProgress=prev?.grade===g&&Array.isArray(prev.results)&&prev.results.length<=15&&prev.results.every(v=>v===true||v===false||v===null)&&(prev.index===undefined||prev.index===prev.results.length);if(prev?.grade===g&&prev.index!==undefined&&!validProgress){$('app').innerHTML='<section><h2>진단 진행 기록 확인 필요</h2><p>저장된 문항 번호가 일치하지 않아 진행 기록을 덮어쓰지 않았어요. 부모 설정에서 백업을 확인해 주세요.</p><button onclick="navigate(home)">나가기</button></section>';return}
 const existingV1Answer=!!readDraft(activeProfile,'diagnostic-answer:'+g+':0');
 const existingV2Answer=!!readDraft(activeProfile,'diagnostic-answer:v2:'+g+':0');
 const version=validProgress?([2,3].includes(prev.bankVersion)?prev.bankVersion:1):existingV1Answer?1:existingV2Answer?2:3;
 const qs=diagnosticBank(g,version),results=validProgress?prev.results:[];
 const textModes=validProgress&&Array.isArray(prev.textModes)?prev.textModes.filter((n,i,a)=>Number.isInteger(n)&&n>=0&&n<results.length&&qs[n]?.englishSkill==='듣기 이해'&&a.indexOf(n)===i):[];diagnosticSession={grade:g,version,qs,results,textModes};renderDiagnostic()
}
function renderDiagnostic(){
 const d=diagnosticSession;if(!d)return;
 if(d.results.length===d.qs.length){finishDiagnostic();return}
 stopVoice();const i=d.results.length;current=d.qs[i];
 $('app').innerHTML='<section class="study-screen" data-study-kind="diagnostic"><h2>기초 진단 · '+current.subject+' ('+(i+1)+' / '+d.qs.length+')</h2><progress max="'+d.qs.length+'" value="'+i+'"></progress><div id="question-art"></div><p id="diag-reading-skill" class="muted" hidden></p><div id="q"></div><button onclick="speak(current.q)">문제 듣기</button>'+(current.audio&&!(d.version===3&&answerAudioReveals(current))?'<button onclick="speak(current.audio,\'en-US\')">영어 듣기</button>':'')+englishTranscriptControls(current)+'<div class="answer-choices">'+(current.opts||[]).map((_,j)=>'<button id="diag-choice-'+j+'" onclick="selectStudyChoice('+j+')"></button>').join('')+'</div><input id="answer" placeholder="답을 입력하세요"><button onclick="listen()">말로 답하기</button><button data-study-submit onclick="diagnosticAnswer($(\'answer\').value)">답 확인하고 다음</button><button onclick="diagnosticAnswer(\'\',true)">모르겠어요 · 다음</button><button onclick="navigate(home)">잠시 쉬기</button><p id="feedback" aria-live="polite"></p></section>';
 renderLearningText(current,current.subject);if(current.readingBank===12){$('diag-reading-skill').hidden=false;$('diag-reading-skill').textContent=['기초 지문','기본 지문','도전 지문'][current.readingTier]+' · '+current.readingSkill}renderQuestionArt(current,current.subject);(current.opts||[]).forEach((v,j)=>$('diag-choice-'+j).textContent=v);
 draftBind({key:'diagnostic-answer:'+(d.version===1?'':'v'+d.version+':')+d.grade+':'+i,ids:['answer','listening-mode']});if(typeof restoreListeningMode==='function')restoreListeningMode(current);syncStudyLayout(current,current.subject);syncStudyChoice()
}
function diagnosticAnswer(a,skip=false){
 const d=diagnosticSession;if(!d||parentMode||!current||d.qs[d.results.length]!==current||holdLearning())return;
 if(!skip&&!a.trim()){$('feedback').textContent='답을 입력하거나 보기를 선택해 주세요. 모르면 모르겠어요를 눌러도 돼요.';return}
 stopVoice();const results=[...d.results,skip?null:matchesQuestion(a,current)],textModes=[...(d.textModes||[]),...(current.listeningMode==='text'&&current.englishSkill==='듣기 이해'?[d.results.length]:[])];
 if(!writeDraft(activeProfile,'diagnostic-progress',{progress:JSON.stringify({grade:d.grade,bankVersion:d.version,index:results.length,results,textModes})})){$('feedback').textContent='진행 저장을 확인하지 못했어요. 이 화면에서 다시 시도해 주세요.';return}
 draftClear();d.results=results;d.textModes=textModes;renderDiagnostic()
}
function finishDiagnostic(){
 const d=diagnosticSession,res=scoreDiagnostic(d.grade,d.results,today(),d.version);if(!validDiagnostic(res))return;
 if(d.version===3){const textModes=d.textModes||[];res.listeningSubstitute={total:textModes.length,correct:textModes.filter(i=>d.results[i]===true).length,skipped:textModes.filter(i=>d.results[i]===null).length}}const previous=state.diagnostic;state.diagnostic=res;const prior=state.records[today()],refreshed=refreshDiagnosticPlan(today(),true);if(!save(true)){if(previous===undefined)delete state.diagnostic;else state.diagnostic=previous;if(prior===undefined)delete state.records[today()];else state.records[today()]=prior;const safe=studySaveRetrySafe();$('app').innerHTML='<section><h2>진단 저장 확인 필요</h2><p>기존 기록은 유지했어요.</p>'+(safe?'<button onclick="finishDiagnostic()">진단 결과 다시 저장</button>':'<p>부모 모드에서 백업을 확인해 주세요.</p>')+'</section>';return}
 removeDraft(activeProfile,'diagnostic-progress');diagnosticSession=null;draftReset();current=null;
 $('app').innerHTML='<section><h2>기초 진단 완료!</h2><p>수고했어요. '+(refreshed?'오늘 아직 풀지 않은 계획을 새 난이도로 다시 만들었어요.':prior?'오늘 풀이하거나 입력 중인 기록이 있어 그대로 유지해요. 다음 새 날짜부터 반영합니다.':'첫 학습 계획부터 알맞은 난이도로 출발해요.')+' 부모 모드에서 추천을 볼 수 있어요.</p><button onclick="navigate(home)">학습 시작</button></section>'
}
function diagnosticReport(){
 if(preschoolActive())return '<h3>입학 전 놀이 참여</h3><p>놀이한 날짜 '+(state.preschoolDays||[]).length+'일 · 정답률이나 등급은 매기지 않습니다.</p>';const d=state.diagnostic;if(!validDiagnostic(d))return '<h3>기초 진단</h3><p>아직 진단 결과가 없어요. 아이 화면에서 시작할 수 있습니다.</p>';
 const levels=['기초','기본','응용'];return '<h3>기초 진단 ('+d.day+' · 추천 시작 수준)</h3>'+diagnosticSubjects.map(s=>{const r=d.scores[s];return '<p>'+s+' '+r.correct+'/'+r.total+' · 건너뜀 '+r.skipped+' · '+levels[diagnosticLevel82(d,s)]+' 추천'+(s==='영어'&&d.listeningSubstitute?.total?' (글 대체 제외·추가 확인)':'')+'</p>'}).join('')+(d.version>=2?'<h4>문해력 영역별 시작 점검</h4>'+['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기'].map(k=>'<p>'+k+' · '+d.readingSkills[k].correct+'/'+d.readingSkills[k].total+'</p>').join(''):'')+(d.version===3?'<h4>영어 영역별 시작 점검</h4>'+english16Skills.map(k=>{const r=d.englishSkills[k],sub=k==='듣기 이해'?d.listeningSubstitute:null;return '<p>'+k+(k==='듣기 이해'&&!sub?' (이전 대체 여부 미기록)':'')+' · '+(r.correct-(sub?.correct||0))+'/'+(r.total-(sub?.total||0))+'</p>'+(sub?.total?'<p>글로 보기 대체 · '+sub.correct+'/'+sub.total+'</p>':'')}).join('')+'<p class="muted">듣기 대신 문장 보기도 가능하며, 발음 능력을 평가하는 시험은 아닙니다.</p>':'')+'<p class="muted">5문항씩 보는 짧은 기초 점검이며 능력 판정이나 학교 성적이 아닙니다.'+(d.version>=2?' 문해력은 단계별 글과 사실·핵심·추론을 살핍니다.':'')+' 기존 수동 난이도 설정을 우선하고 이후 학습 이력으로 조절합니다.</p>';
}
