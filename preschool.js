// 2021-born pre-school path: short daily play; no test score, grade, or stars.
const preschoolBank2=[
 ['n1','number','사과가 몇 개 있나요?','🍎 🍎 🍎',['2개','3개','4개'],1],
 ['n2','number','토끼는 몇 마리일까요?','🐰 🐰',['1마리','2마리','3마리'],1],
 ['n3','number','별이 몇 개 있나요?','⭐ ⭐ ⭐ ⭐ ⭐',['4개','5개','6개'],1],
 ['n4','number','왼쪽과 오른쪽 중 더 많은 쪽은?','왼쪽 🍐 🍐 🍐 🍐 / 오른쪽 🍐 🍐',['왼쪽','오른쪽'],0],
 ['n5','number','공 한 개를 더 가져오면 모두 몇 개일까요?','🔵 🔵 + 🔵',['2개','3개','4개'],1],
 ['n6','number','공 다섯 개 중 두 개를 치우면 몇 개 남을까요?','🔵 🔵 🔵 🔵 🔵',['2개','3개','4개'],1],
 ['s1','shape','동그라미는 어느 것일까요?','🔵　🟨　🔺',['🔵 동그라미','🔺 세모','🟨 네모'],0],
 ['s2','shape','세모 모양을 골라요.','🟩　🔺　🟣',['🟣 동그라미','🔺 세모','🟩 네모'],1],
 ['s3','shape','노란색 그림은?','🔵　🟡　🔴',['🔴 빨강','🔵 파랑','🟡 노랑'],2],
 ['s4','shape','파란색 그림은?','🟢　🟣　🔵',['🔵 파랑','🟣 보라','🟢 초록'],0],
 ['s5','shape','네모 모양을 골라요.','🟦　🟢　🔺',['🔺 세모','🟦 네모','🟢 동그라미'],1],
 ['s6','shape','큰 동그라미를 골라요.','●　·',['왼쪽 큰 동그라미','오른쪽 작은 동그라미'],0],
 ['k1','korean','사과의 첫 글자는?','🍎 사과',['사','과','가'],0],
 ['k2','korean','나무의 첫 글자를 골라요.','🌳 나무',['무','나','마'],1],
 ['k3','korean','토끼의 마지막 글자는?','🐰 토끼',['끼','토','코'],0],
 ['k4','korean','그림과 같은 말을 골라요.','🐱',['강아지','고양이','토끼'],1],
 ['k5','korean','그림과 같은 말을 골라요.','🚗',['자동차','사과','책'],0],
 ['k6','korean','나비의 마지막 글자는?','🦋 나비',['나','다','비'],2],
 ['e1','english','영어 듣기 버튼을 누르고 그림을 골라요.','🍎　🐱　🚗',['🍎 사과','🐱 고양이','🚗 자동차'],0,'Apple'],
 ['e2','english','어떤 동물의 영어일까요? 들어 보세요.','🐶　🐱　🐰',['🐶 강아지','🐱 고양이','🐰 토끼'],1,'Cat'],
 ['e3','english','영어 듣기 버튼을 눌러요.','🐶　🐥　🦊',['🐥 병아리','🐶 강아지','🦊 여우'],1,'Dog'],
 ['e4','english','영어 듣기 버튼을 누르고 그림을 골라요.','🥛　🍞　🍌',['🍌 바나나','🍞 빵','🥛 우유'],2,'Milk'],
 ['e5','english','어떤 그림인지 영어로 들어요.','🌙　☀️　⭐',['☀️ 해','🌙 달','⭐ 별'],0,'Sun'],
 ['e6','english','영어로 무엇이라고 말했을까요?','📚　🧸　🚲',['🧸 곰인형','🚲 자전거','📚 책'],2,'Book'],
 ['p1','pattern','다음에 나올 그림은?','🔴 🔵 🔴 🔵 ❓',['🔴','🔵','🟡'],0],
 ['p2','pattern','다음에 나올 그림은?','🐰 🐱 🐰 🐱 ❓',['🐶','🐰','🐱'],1],
 ['p3','pattern','다른 모양 하나를 찾아요.','⭐ ⭐ 🌙 ⭐',['⭐ 별','🌙 달'],1],
 ['p4','pattern','다음 그림을 골라요.','🟩 🟩 🟨 🟩 🟩 ❓',['🟨','🟩','🟣'],0],
 ['p5','pattern','다른 과일 하나는?','🍎 🍎 🍐 🍎',['🍎 사과','🍐 배'],1],
 ['p6','pattern','다음에는 무엇이 올까요?','🔺 🔵 🔺 🔵 ❓',['🔵','🟩','🔺'],2],
 ['l1','life','비가 올 때 가져가면 좋은 것은?','🌧️',['☂️ 우산','📚 책','🍎 사과'],0],
 ['l2','life','밥을 먹기 전에 손을 씻을 때 쓰는 것은?','👐',['🧸 인형','🧼 비누','🚗 자동차'],1],
 ['l3','life','목이 마를 때 마실 수 있는 것은?','💧',['🖍️ 색연필','🧩 퍼즐','🚰 물'],2],
 ['l4','life','날씨가 아주 추울 때 입으면 좋은 것은?','❄️',['🧥 따뜻한 외투','👙 수영복','👒 여름 모자'],0],
 ['l5','life','책을 읽고 싶으면 어디에 가면 좋을까요?','📖',['🚗 주차장','📚 도서관','🍳 부엌'],1],
 ['l6','life','잠자리에 들기 전에 이를 닦는 데 쓰는 것은?','🌙',['🪥 칫솔','🥄 숟가락','🖍️ 크레파스'],0]
].map(([id,category,q,picture,opts,answer,audio])=>({id,category,q,picture,opts,answer,audio}));
const preschoolModes=['daily','number','english','pattern'];
let preschoolSession=null,preschoolIndex=0,preschoolAnswered=false;
function preschoolActive(){return grade(today())<1}
function preschoolEpoch(day){return Math.floor(Date.parse(day+'T00:00:00Z')/86400000)}
function preschoolIds(day,profile,mode='daily'){
 const epoch=preschoolEpoch(day)+(profile==='secondary'?0:2),rot=((epoch%3)+3)%3,extras=['shape','pattern','life'];
 const cats=mode==='daily'?['number','korean','english',extras[rot],extras[(rot+1)%3]]:[mode,mode,mode];
 const used=new Map();
 return cats.map(cat=>{const pool=preschoolBank2.filter(x=>x.category===cat),n=used.get(cat)||0;used.set(cat,n+1);let sequence=epoch+n;if(mode==='daily'&&extras.includes(cat)){const included=k=>extras[k]===cat||extras[(k+1)%3]===cat;sequence=Math.floor(epoch/3)*2+Array.from({length:rot},(_,k)=>k).filter(included).length}return pool[((sequence)%pool.length+pool.length)%pool.length].id})
}
function preschoolProgressKey(day,mode){return 'preschool-play-v2:'+day+':'+mode}
function validPreschoolSession(x,day,mode){return !!x&&x.version===2&&x.day===day&&x.mode===mode&&preschoolModes.includes(mode)&&Array.isArray(x.ids)&&x.ids.length===(mode==='daily'?5:3)&&new Set(x.ids).size===x.ids.length&&x.ids.every(id=>preschoolBank2.some(q=>q.id===id))&&Number.isInteger(x.index)&&x.index>=0&&x.index<x.ids.length&&typeof x.answered==='boolean'&&typeof x.interacted==='boolean'}
function readPreschoolSession(day,mode){try{const x=JSON.parse(readDraft(activeProfile,preschoolProgressKey(day,mode))?.progress||'null');return validPreschoolSession(x,day,mode)?x:null}catch{return null}}
function savePreschoolSession(x){return validPreschoolSession(x,x.day,x.mode)&&writeDraft(activeProfile,preschoolProgressKey(x.day,x.mode),{progress:JSON.stringify(x)})}
function preschoolHome(){stopVoice();draftReset();current=null;preschoolSession=null;$('app').innerHTML='<section><h2>입학 전 놀이 학습 🌱</h2><p>숫자, 글자, 그림, 쉬운 영어를 만나 봐요. 날마다 다른 놀이 5개를 준비해요. 시험 점수나 등급은 매기지 않아요.</p>'+((state.preschoolDays||[]).includes(today())?'<p>오늘 놀이를 끝냈어요. 더 놀아도 좋아요!</p>':'')+'<button onclick="preschoolStart(\'daily\')">'+(readPreschoolSession(today(),'daily')?'그림 놀이 이어하기':'그림 놀이 시작')+'</button></section>'}
function preschoolGameHub(){if(!preschoolActive()||parentMode)return;stopVoice();draftReset();current=null;preschoolSession=null;const games=[['number','🔢','숫자 그림 놀이'],['english','🎧','영어 그림 카드'],['pattern','🧩','그림 규칙 놀이']];$('app').innerHTML='<section><h2>그림 놀이터 🎮</h2><p>원하는 놀이를 고르고 짧게 3개씩 즐겨요. 점수 없이 자유롭게 놀아요.</p>'+games.map(([id,icon,title])=>'<article class="game-card"><div class="item-art">'+icon+'</div><h3>'+title+'</h3><button onclick="preschoolStart(\''+id+'\')">'+title+(readPreschoolSession(today(),id)?' 이어하기':' 시작')+'</button></article>').join('')+'</section>'}
function preschoolStart(mode='daily'){
 if(!preschoolActive()||parentMode||holdLearning()||!preschoolModes.includes(mode))return;const day=today();
 const x=readPreschoolSession(day,mode)||{version:2,day,mode,ids:preschoolIds(day,activeProfile,mode),index:0,answered:false,interacted:false};
 if(!savePreschoolSession(x)){alert('놀이 임시 저장을 확인해 주세요.');return}
 preschoolSession=x;preschoolShow()
}
function preschoolCurrent(){
 const s=preschoolSession;if(!s)return null;const q=preschoolBank2.find(x=>x.id===s.ids[s.index]),rot=((preschoolEpoch(s.day)+s.index)%q.opts.length+q.opts.length)%q.opts.length;
 return {...q,opts:q.opts.slice(rot).concat(q.opts.slice(0,rot)),answer:(q.answer-rot+q.opts.length)%q.opts.length}
}
function preschoolShow(){
 if(!preschoolActive()||parentMode||!preschoolSession)return;stopVoice();const s=preschoolSession,q=preschoolCurrent();preschoolIndex=s.index;preschoolAnswered=s.answered;current=null;
 const title=s.mode==='daily'?'그림 놀이터':'자유 그림 놀이';
 $('app').innerHTML='<section class="study-screen" data-study-kind="preschool"><h2>'+title+' '+(s.index+1)+' / '+s.ids.length+'</h2><p id="pre-q"></p><div class="preschool-picture" id="pre-picture" role="img"></div><button onclick="speak(preschoolCurrent().q)">문제 듣기</button>'+(q.audio?'<button onclick="speak(preschoolCurrent().audio,\'en-US\')">영어 듣기</button>':'')+'<div class="pre-choices">'+q.opts.map((_,i)=>'<button id="pre-choice-'+i+'" onclick="preschoolAnswer('+i+')"></button>').join('')+'</div><p id="pre-feedback" aria-live="polite"></p><button id="pre-next" onclick="preschoolNext()" '+(s.answered?'':'disabled')+'>다음 놀이</button><button onclick="preschoolNext(true)">건너뛰기</button><button onclick="preschoolPause()">쉬기</button></section>';
 $('pre-q').textContent=q.q;$('pre-picture').textContent=q.picture;$('pre-picture').setAttribute?.('aria-label',q.picture);q.opts.forEach((v,i)=>$('pre-choice-'+i).textContent=v);if(s.answered)$('pre-feedback').textContent='잘했어요! 다음 놀이로 가도 좋아요.';syncStudyLayout(null,'')
}
function preschoolPause(){if(preschoolSession?.mode==='daily')preschoolHome();else preschoolGameHub()}
function preschoolAnswer(i){
 if(!preschoolActive()||parentMode||!preschoolSession||preschoolAnswered)return;const q=preschoolCurrent();if(!q.opts[i])return;
 const next={...preschoolSession,interacted:true,answered:i===q.answer};if(!savePreschoolSession(next)){$('pre-feedback').textContent='임시 저장을 확인해 주세요.';return}preschoolSession=next;
 if(next.answered){preschoolAnswered=true;$('pre-feedback').textContent='잘했어요!';$('pre-next').disabled=false}else $('pre-feedback').textContent='괜찮아요. 그림을 다시 보며 천천히 골라 볼까요?'
}
function preschoolNext(skip=false){
 if(!preschoolActive()||parentMode||!preschoolSession||(!skip&&!preschoolAnswered)||holdLearning())return;const s=preschoolSession;
 if(s.index+1<s.ids.length){const next={...s,index:s.index+1,answered:false};if(!savePreschoolSession(next)){$('pre-feedback').textContent='진행 저장 확인 필요';return}preschoolSession=next;preschoolShow();return}
 if(s.mode==='daily'&&s.interacted){state.preschoolDays ||= [];if(!state.preschoolDays.includes(s.day)){state.preschoolDays.push(s.day);if(!save()){alert('놀이 기록 저장 미확인. 부모 모드에서 백업해 주세요.');return}}}
 removeDraft(activeProfile,preschoolProgressKey(s.day,s.mode));preschoolSession=null;preschoolAnswered=false;stopVoice();
 $('app').innerHTML='<section><h2>오늘의 놀이 끝! 🌟</h2><p>즐겁게 함께해서 기뻐요. 오늘은 여기까지만 해도 좋아요.</p><button onclick="'+(s.mode==='daily'?'preschoolHome()':'preschoolGameHub()')+'">놀이 홈</button></section>'
}
