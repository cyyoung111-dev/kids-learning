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
function diagnosticReading(g){
 const ids=g===1?['legacy-fact-0','hands','water','kimjang','reuse']:g===2?['legacy-fact-1','hands','kimjang','reuse','hwaseong']:g<=4?['water','hwaseong','artemis','budget','risk']:['artemis','hwaseong','stock','bond','diversify'];
 return ids.map((id,i)=>{const r=factualTopics.find(x=>x[0]===id);const q={q:r[3]+'\n'+r[4],opts:r[5],answer:r[5][r[6]],ex:r[7],src:r[8]+': '+r[9],sourceVerified:true,sourceReviewed:'2026-12-26',topic:r[2],contentId:r[0],subject:'문해력',unit:r[2].startsWith('경제')?'reading-economy':'reading-facts'};return i%2?toShortReading(q):q})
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
function diagnosticBank(g){g=diagnosticGrade(g);return [...diagnosticReading(g),...diagnosticMath(g),...diagnosticEnglish(g)]}
function scoreDiagnostic(g,results,day){
 const qs=diagnosticBank(g);if(!Array.isArray(results)||results.length!==qs.length||!results.every(v=>v===true||v===false||v===null))return null;
 const scores={};for(const s of diagnosticSubjects){const rows=results.filter((_,i)=>qs[i].subject===s),correct=rows.filter(v=>v===true).length,skipped=rows.filter(v=>v===null).length;scores[s]={total:rows.length,correct,skipped,level:correct===5?2:correct>=3?1:0}}
 return {version:1,grade:diagnosticGrade(g),day,scores}
}
function validDiagnostic(d){
 return !!d&&d.version===1&&diagnosticGrade(d.grade)===d.grade&&typeof d.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d.day)&&diagnosticSubjects.every(s=>{const v=d.scores?.[s];return v?.total===5&&Number.isInteger(v.correct)&&Number.isInteger(v.skipped)&&v.correct>=0&&v.skipped>=0&&v.correct+v.skipped<=5&&v.level===(v.correct===5?2:v.correct>=3?1:0)})
}
function diagnosticRecommendation(subject,g){const d=state.diagnostic;return validDiagnostic(d)&&d.grade===diagnosticGrade(g)?d.scores[subject]?.level??1:1}
function diagnosticOfferNeeded(){if(preschoolActive())return false;return !validDiagnostic(state.diagnostic)||state.diagnostic.grade!==diagnosticGrade(grade(today()))}
function diagnosticOffer(){
 draftReset();current=null;$('app').innerHTML='<section><h2>학습 시작 전 기초 진단</h2><p>문해력, 수학, 영어를 조금씩 풀어 보고 알맞은 난이도로 시작해요. 점수 경쟁이 아니라 나에게 맞는 문제를 고르기 위한 15문항입니다. 모르는 문제는 모르겠어요를 누르고 넘어갈 수 있어요.</p><button onclick="startDiagnostic()">'+(readDraft(activeProfile,'diagnostic-progress')?'기초 진단 이어하기':'기초 진단 시작')+'</button></section>'
}

let diagnosticSession=null;
function startDiagnostic(){
 if(parentMode||holdLearning())return;if(preschoolActive()){preschoolHome();return}stopVoice();practiceSession=null;draftReset();
 const g=diagnosticGrade(grade(today())),qs=diagnosticBank(g);let prev;
 try{prev=JSON.parse(readDraft(activeProfile,'diagnostic-progress')?.progress||'null')}catch{}
 const results=prev?.grade===g&&Array.isArray(prev.results)&&prev.results.length<=qs.length&&prev.results.every(v=>v===true||v===false||v===null)?prev.results:[];
 diagnosticSession={grade:g,qs,results};renderDiagnostic()
}
function renderDiagnostic(){
 const d=diagnosticSession;if(!d)return;
 if(d.results.length===d.qs.length){finishDiagnostic();return}
 stopVoice();const i=d.results.length;current=d.qs[i];
 $('app').innerHTML='<section><h2>기초 진단 · '+current.subject+' ('+(i+1)+' / '+d.qs.length+')</h2><progress max="'+d.qs.length+'" value="'+i+'"></progress><div id="question-art"></div><p id="q"></p><button onclick="speak(current.q)">문제 듣기</button>'+(current.audio?'<button onclick="speak(current.audio,\'en-US\')">영어 듣기</button>':'')+'<div>'+(current.opts||[]).map((_,j)=>'<button id="diag-choice-'+j+'" onclick="diagnosticAnswer(current.opts['+j+'])"></button>').join('')+'</div><input id="answer" placeholder="답을 입력하세요"><button onclick="listen()">말로 답하기</button><button onclick="diagnosticAnswer($(\'answer\').value)">답 확인하고 다음</button><button onclick="diagnosticAnswer(\'\',true)">모르겠어요 · 다음</button><button onclick="home()">잠시 쉬기</button><p id="feedback" aria-live="polite"></p></section>';
 $('q').textContent=current.q;renderQuestionArt(current,current.subject);(current.opts||[]).forEach((v,j)=>$('diag-choice-'+j).textContent=v);
 draftBind({key:'diagnostic-answer:'+d.grade+':'+i,ids:['answer']})
}
function diagnosticAnswer(a,skip=false){
 const d=diagnosticSession;if(!d||parentMode||!current||d.qs[d.results.length]!==current||holdLearning()||(!skip&&!a.trim()))return;
 const results=[...d.results,skip?null:matchesQuestion(a,current)];
 if(!writeDraft(activeProfile,'diagnostic-progress',{progress:JSON.stringify({grade:d.grade,results})})){$('feedback').textContent='진행 저장을 확인하지 못했어요. 이 화면에서 다시 시도해 주세요.';return}
 draftClear();d.results=results;renderDiagnostic()
}
function finishDiagnostic(){
 const d=diagnosticSession,res=scoreDiagnostic(d.grade,d.results,today());if(!validDiagnostic(res))return;
 state.diagnostic=res;const prior=state.records[today()],refreshed=refreshDiagnosticPlan(today(),true);if(!save()){$('app').innerHTML='<section><h2>진단 저장 확인 필요</h2><p>기록은 메모리에 남아 있습니다. 부모 모드에서 백업한 뒤 다시 열어 주세요.</p></section>';return}
 removeDraft(activeProfile,'diagnostic-progress');diagnosticSession=null;draftReset();current=null;
 $('app').innerHTML='<section><h2>기초 진단 완료!</h2><p>수고했어요. '+(refreshed?'오늘 아직 풀지 않은 계획을 새 난이도로 다시 만들었어요.':prior?'오늘 풀이하거나 입력 중인 기록이 있어 그대로 유지해요. 다음 새 날짜부터 반영합니다.':'첫 학습 계획부터 알맞은 난이도로 출발해요.')+' 부모 모드에서 추천을 볼 수 있어요.</p><button onclick="home()">학습 시작</button></section>'
}
function diagnosticReport(){
 if(preschoolActive())return '<h3>입학 전 놀이 참여</h3><p>놀이한 날짜 '+(state.preschoolDays||[]).length+'일 · 정답률이나 등급은 매기지 않습니다.</p>';const d=state.diagnostic;if(!validDiagnostic(d))return '<h3>기초 진단</h3><p>아직 진단 결과가 없어요. 아이 화면에서 시작할 수 있습니다.</p>';
 const levels=['기초','기본','응용'];return '<h3>기초 진단 ('+d.day+' · 추천 시작 수준)</h3>'+diagnosticSubjects.map(s=>{const r=d.scores[s];return '<p>'+s+' '+r.correct+'/'+r.total+' · 건너뜀 '+r.skipped+' · '+levels[r.level]+' 추천</p>'}).join('')+'<p class="muted">짧은 기초 점검이며 능력 판정이나 학교 성적이 아닙니다. 기존 수동 난이도 설정을 우선하고 이후 학습 이력으로 조절합니다.</p>';
}
