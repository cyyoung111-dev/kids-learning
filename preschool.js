// An entry-before-school play path, not a placement exam.
const preschoolItems=[
 {q:'사과가 몇 개 있나요?',picture:'🍎 🍎 🍎',opts:['2개','3개','4개'],answer:1},
 {q:'동그라미는 어느 것일까요?',picture:'🔵　🟨　🔺',opts:['🔵 동그라미','🔺 세모','🟨 네모'],answer:0},
 {q:'별이 더 많은 쪽은 어디일까요?',picture:'왼쪽 ⭐ ⭐　/　오른쪽 ⭐ ⭐ ⭐ ⭐',opts:['왼쪽','오른쪽'],answer:1},
 {q:'영어로 Apple은 무슨 그림일까요?',audio:'Apple',picture:'🍎　🐱　🚗',opts:['🍎 사과','🐱 고양이','🚗 자동차'],answer:0},
 {q:'영어로 Cat은 무엇일까요?',audio:'Cat',picture:'🐶　🐱　🐰',opts:['🐶 강아지','🐱 고양이','🐰 토끼'],answer:1}
];
let preschoolIndex=0,preschoolAnswered=false;
function preschoolActive(){return grade(today())<1}
function preschoolHome(){stopVoice();draftReset();current=null;$('app').innerHTML='<section><h2>입학 전 놀이 학습 🌱</h2><p>그림을 보며 숫자, 모양, 쉬운 영어를 놀이처럼 만나 봐요. 5문항이면 끝나요. 시험 점수나 등급은 매기지 않아요.</p><button onclick="preschoolStart()">그림 놀이 시작</button></section>'}
function preschoolStart(){if(!preschoolActive()||parentMode||holdLearning())return;preschoolIndex=0;preschoolShow()}
function preschoolShow(){
 if(!preschoolActive()||parentMode)return;const q=preschoolItems[preschoolIndex];preschoolAnswered=false;current=null;
 $('app').innerHTML='<section><h2>그림 놀이터 '+(preschoolIndex+1)+' / '+preschoolItems.length+'</h2><p id="pre-q"></p><div class="preschool-picture" id="pre-picture" role="img"></div><button onclick="speak(preschoolItems[preschoolIndex].q)">문제 듣기</button>'+(q.audio?'<button onclick="speak(preschoolItems[preschoolIndex].audio,\'en-US\')">영어 듣기</button>':'')+'<div>'+q.opts.map((v,i)=>'<button onclick="preschoolAnswer('+i+')">'+v+'</button>').join('')+'</div><p id="pre-feedback" aria-live="polite"></p><button id="pre-next" onclick="preschoolNext()" disabled>다음 놀이</button><button onclick="preschoolNext(true)">건너뛰기</button><button onclick="preschoolHome()">쉬기</button></section>';
 $('pre-q').textContent=q.q;$('pre-picture').textContent=q.picture;$('pre-picture').setAttribute?.('aria-label',q.picture)
}
function preschoolAnswer(i){if(!preschoolActive()||parentMode||preschoolAnswered)return;const q=preschoolItems[preschoolIndex];if(i===q.answer){preschoolAnswered=true;$('pre-feedback').textContent='잘했어요!';$('pre-next').disabled=false}else $('pre-feedback').textContent='괜찮아요. 그림을 다시 보며 천천히 골라 볼까요?'}
function preschoolNext(skip=false){if(!preschoolActive()||parentMode||(!skip&&!preschoolAnswered))return;if(++preschoolIndex<preschoolItems.length){preschoolShow();return}
 state.preschoolDays ||= [];if(!state.preschoolDays.includes(today())){state.preschoolDays.push(today());if(!save()){alert('놀이 기록 저장 미확인. 부모 모드에서 백업해 주세요.');return}}
 $('app').innerHTML='<section><h2>오늘의 놀이 끝! 🌟</h2><p>즐겁게 함께해서 기뻐요. 오늘은 여기까지만 해도 좋아요.</p><button onclick="preschoolHome()">놀이 홈</button></section>'
}
