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
 ['l6','life','잠자리에 들기 전에 이를 닦는 데 쓰는 것은?','🌙',['🪥 칫솔','🥄 숟가락','🖍️ 크레파스'],0],
 ['n7','number','딸기를 하나씩 세어 봐요. 모두 몇 개일까요?','🍓 🍓 🍓 🍓 🍓 🍓',['5개','6개','7개'],1],
 ['n8','number','나비가 모두 몇 마리인가요?','🦋 🦋 🦋 🦋　🦋 🦋 🦋',['6마리','8마리','7마리'],2],
 ['n9','number','두 접시에 쿠키가 있어요. 모두 몇 개일까요?','🍪 🍪 🍪　＋　🍪 🍪',['5개','4개','6개'],0],
 ['n10','number','귤 여섯 개 중 한 개를 먹으면 몇 개 남나요?','🍊 🍊 🍊 🍊 🍊 🍊',['4개','5개','6개'],1],
 ['n11','number','4 다음에 오는 수는 무엇인가요?','1　2　3　4　❔',['3','6','5'],2],
 ['n12','number','연필을 한 자루씩 나눠 줘요. 아이 수와 연필 수는 같나요?','👧 👦 👧　/　✏️ ✏️ ✏️',['같아요','연필이 더 많아요','아이가 더 많아요'],0],
 ['s7','shape','바퀴처럼 둥근 물건은 무엇인가요?','🚲',['⚽ 공','📕 책','📐 삼각자'],0],
 ['s8','shape','초록색 물건을 찾아요.','🍎　🍋　🥒',['🍎 사과','🥒 오이','🍋 레몬'],1],
 ['s9','shape','왼쪽보다 오른쪽이 더 긴 것은 무엇인가요?','━━　━━━━━━',['왼쪽','오른쪽'],1],
 ['s10','shape','세모는 모두 몇 개일까요?','🔺 🔵 🔺 🟨 🔺',['2개','4개','3개'],2],
 ['s11','shape','상자처럼 네모난 물건을 골라요.','📦',['🏀 농구공','📒 공책','🍊 귤'],1],
 ['s12','shape','서로 같은 모양 두 개는 어떤 것인가요?','🔵　🔺　🔵',['동그라미 두 개','세모 두 개','네모 두 개'],0],
 ['k7','korean','바다의 첫 글자를 골라요.','🌊 바다',['다','바','사'],1],
 ['k8','korean','기차의 마지막 글자는?','🚆 기차',['기','치','차'],2],
 ['k9','korean','그림을 보고 같은 말을 골라요.','🐘',['코끼리','기린','참새'],0],
 ['k10','korean','하늘은 몇 글자일까요?','☁️ 하늘',['한 글자','두 글자','세 글자'],1],
 ['k11','korean','그림의 이름인 ‘손’과 같은 글자는?','✋ 손',['솜','산','손'],2],
 ['k12','korean','책을 읽는 그림과 어울리는 말을 골라요.','📖',['읽어요','달려요','먹어요'],0],
 ['e7','english','영어를 듣고 과일 그림을 골라요.','🍌　🍎　🍇',['🍇 포도','🍌 바나나','🍎 사과'],1,'Banana'],
 ['e8','english','영어를 듣고 탈것을 골라요.','🚌　🚗　🚲',['🚲 자전거','🚗 자동차','🚌 버스'],2,'Bus'],
 ['e9','english','영어를 듣고 숫자를 골라요.','1　2　3',['2','1','3'],0,'Two'],
 ['e10','english','영어를 듣고 색깔을 골라요.','🔴　🔵　🟢',['🔴 빨강','🔵 파랑','🟢 초록'],1,'Blue'],
 ['e11','english','영어를 듣고 알맞은 그림을 골라요.','🐟　🐶　🐱',['🐱 고양이','🐶 강아지','🐟 물고기'],2,'Fish'],
 ['e12','english','영어로 어떤 물건을 말했을까요?','🖍️　✏️　📚',['✏️ 연필','📚 책','🖍️ 크레파스'],0,'Pencil'],
 ['p7','pattern','다음에 나올 그림은?','🍎 🍐 🍌 🍎 🍐 ❔',['🍐','🍌','🍎'],1],
 ['p8','pattern','다른 동물 하나를 골라요.','🐱 🐱 🐶 🐱',['🐶 강아지','🐱 고양이'],0],
 ['p9','pattern','다음에는 어떤 색이 올까요?','🟡 🟡 🔵 🟡 🟡 ❔',['🟡','🔴','🔵'],2],
 ['p10','pattern','작은 것, 큰 것이 번갈아 나와요. 다음은?','• ● • ● ❔',['큰 동그라미','작은 동그라미'],1],
 ['p11','pattern','그림 순서에서 빠진 것을 골라요.','🌞 🌙 🌞 ❔ 🌞',['🌙','🌞','☁️'],0],
 ['p12','pattern','그림이 하나씩 늘어나요. 다음은 몇 개일까요?','⭐　/ ⭐⭐　/ ⭐⭐⭐　/ ❔',['2개','4개','5개'],1],
 ['l7','life','신호등이 빨간불일 때 횡단보도 앞에서 어떻게 할까요?','🚦',['멈춰서 기다려요','뛰어서 건너요','눈을 감아요'],0],
 ['l8','life','친구가 넘어졌어요. 무엇을 하면 좋을까요?','🧒',['웃어요','괜찮은지 물어봐요','밀어요'],1],
 ['l9','life','다 읽은 책은 어디에 둘까요?','📚',['바닥','싱크대','책장'],2],
 ['l10','life','먹을 만큼만 담고 싶어요. 어떻게 할까요?','🍽️',['조금 담고 더 필요하면 받아요','한꺼번에 많이 담아요','먹지 않고 버려요'],0],
 ['l11','life','물건을 사기 전에 무엇을 확인하면 좋을까요?','🛒',['물건의 그림만 봐요','가격과 필요한 물건인지 봐요','아무거나 골라요'],1],
 ['l12','life','종이 상자를 버리려면 어떻게 할까요?','📦',['물에 넣어요','길에 놓아요','어른과 종이 분리배출 장소를 찾아요'],2]
].map(([id,category,q,picture,opts,answer,audio])=>({id,category,q,picture,opts,answer,audio}));
const preschoolCategories={
 number:['🔢','숫자 그림 놀이','하나씩 손가락으로 짚으며 세어 봐요.'],
 shape:['🔺','모양·색깔 놀이','모양, 크기, 색깔을 천천히 비교해 봐요.'],
 korean:['🔤','한글 그림 카드','말을 천천히 소리 내고 글자를 찾아봐요.'],
 english:['🎧','영어 그림 카드','영어를 다시 듣고 그림과 연결해 봐요.'],
 pattern:['🧩','그림 규칙 놀이','앞에서부터 같은 순서가 반복되는지 살펴봐요.'],
 life:['🌱','생활 탐험 놀이','우리 생활에서 어떻게 하면 좋을지 생각해 봐요.']
};
const preschoolModes=['daily',...Object.keys(preschoolCategories)];
function validPreschoolParticipation(x){
 return !!x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([day,r])=>/^\d{4}-\d{2}-\d{2}$/.test(day)&&!!r&&typeof r==='object'&&!Array.isArray(r)&&Object.keys(r).every(k=>['daily','free'].includes(k))&&['daily','free'].every(k=>r[k]===undefined||(Array.isArray(r[k])&&new Set(r[k]).size===r[k].length&&r[k].every(c=>Object.hasOwn(preschoolCategories,c)))))
}
function preschoolParticipationSummary(profile,from,to){
 const rows=Object.entries(profile.preschoolParticipation||{}).filter(([day])=>day>=from&&day<=to);
 const daily=(profile.preschoolDays||[]).filter(d=>d>=from&&d<=to);
 return {daily:daily.length,free:rows.filter(([,r])=>r.free?.length).length,legacy:daily.filter(d=>!profile.preschoolParticipation?.[d]?.daily?.length).length,areas:Object.keys(preschoolCategories).map(c=>({category:c,daily:rows.filter(([,r])=>r.daily?.includes(c)).length,free:rows.filter(([,r])=>r.free?.includes(c)).length}))}
}
function preschoolParticipationReport(days=7){
 const end=today(),from=periodStart(end,days),r=preschoolParticipationSummary(state,from,end);
 return '<p>최근 '+days+'일 · '+from+' ~ '+end+'</p><button onclick="parentDashboard(7)">최근 7일</button><button onclick="parentDashboard(30)">최근 30일</button><div class="metrics"><article>일일 놀이<strong>'+r.daily+'일</strong></article><article>자유 놀이<strong>'+r.free+'일</strong></article></div><h3>실제로 답을 골라 본 영역</h3><div class="pre-report">'+r.areas.map(a=>'<article><strong>'+preschoolCategories[a.category][0]+' '+preschoolCategories[a.category][1]+'</strong><p>일일 '+a.daily+'일 · 자유 '+a.free+'일</p></article>').join('')+'</div>'+(r.legacy?'<p>이전 형식 참여 '+r.legacy+'일은 영역 정보가 없어 일수에만 포함합니다.</p>':'')+'<p class="muted">완료한 놀이에서 보기 선택에 참여한 날을 집계합니다. 건너뛰기만 한 영역은 제외하며, 정답률이나 능력 등급은 기록하지 않습니다.</p>'
}
let preschoolSession=null,preschoolIndex=0,preschoolAnswered=false;
function preschoolActive(){return grade(today())<1}
function preschoolEpoch(day){return Math.floor(Date.parse(day+'T00:00:00Z')/86400000)}
function preschoolIds(day,profile,mode='daily'){
 const epoch=preschoolEpoch(day)+(profile==='secondary'?0:2),rot=((epoch%3)+3)%3,extras=['shape','pattern','life'];
 const cats=mode==='daily'?['number','korean','english',extras[rot],extras[(rot+1)%3]]:[mode,mode,mode];
 const used=new Map();
 return cats.map(cat=>{const pool=preschoolBank2.filter(x=>x.category===cat),n=used.get(cat)||0;used.set(cat,n+1);let sequence=epoch+n;if(mode==='daily'&&extras.includes(cat)){const included=k=>extras[k]===cat||extras[(k+1)%3]===cat;sequence=Math.floor(epoch/3)*2+Array.from({length:rot},(_,k)=>k).filter(included).length}return pool[((sequence)%pool.length+pool.length)%pool.length].id})
}
// Keep only one last exposure date per bank ID (72 entries maximum). The
// original v2 day/mode generator remains frozen for already saved sessions.
function validPreschoolExposure78(x){
 return x===undefined||!!x&&x.version===1&&typeof x.start==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.start)&&
  !!x.last&&typeof x.last==='object'&&!Array.isArray(x.last)&&Object.keys(x.last).length<=preschoolBank2.length&&
  Object.entries(x.last).every(([id,day])=>preschoolBank2.some(q=>q.id===id)&&typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day))
}
function preschoolExposureMap78(profile,profileId,day){
 const saved=validPreschoolExposure78(profile.preschoolExposure78)&&profile.preschoolExposure78;
 const last={...(saved?.last||{})},put=(ids,d)=>{if(d<=day)for(const id of ids)if((last[id]||'')<d)last[id]=d};
 // The old generator was deterministic. Completed dates from before the
 // first upgraded session can be recovered conservatively without changing
 // the original participation or reward record.
 for(const d of profile.preschoolDays||[])if(rotationRecent78(d,day)&&(!saved||d<saved.start))put(preschoolIds(d,profileId,'daily'),d);
 for(const [d,row] of Object.entries(profile.preschoolParticipation||{}))if(rotationRecent78(d,day)&&(!saved||d<saved.start))
  for(const mode of row.free||[])put(preschoolIds(d,profileId,mode),d);
 return {version:1,start:saved?.start||day,last}
}
function preschoolRotatedIds78(day,profileId,mode,profile,pending=[]){
 const last={...preschoolExposureMap78(profile,profileId,day).last};
 for(const session of pending)if(session?.day===day)for(const id of session.ids||[])last[id]=day;
 const base=preschoolIds(day,profileId,mode),ids=[],reviewIds=[];
 for(const baseId of base){
  const q=preschoolBank2.find(x=>x.id===baseId),pool=preschoolBank2.filter(x=>x.category===q.category).map(x=>x.id),offset=pool.indexOf(baseId);
  const order=pool.slice(offset).concat(pool.slice(0,offset)).filter(id=>!ids.includes(id));
  // A recent item is eligible only when the remaining age-appropriate pool
  // is exhausted. Oldest exposure wins, with the original date pattern tie.
  order.sort((a,b)=>(rotationRecent78(last[a],day)?last[a]:'').localeCompare(rotationRecent78(last[b],day)?last[b]:''));
  const id=order[0];ids.push(id);if(rotationRecent78(last[id],day))reviewIds.push(id)
 }
 return {ids,reviewIds}
}
function preschoolPending78(day,except){
 const rows=[];
 for(const mode of preschoolModes)if(mode!==except)try{
  const raw=localStorage.getItem(draftStorageKey(activeProfile,preschoolProgressKey(day,mode))),p=JSON.parse(JSON.parse(raw||'null')?.progress||'null');
  if(validPreschoolSession(p,day,mode))rows.push(p)
 }catch{}
 return rows
}
function preschoolProgressKey(day,mode){return 'preschool-play-v2:'+day+':'+mode}
function validPreschoolSession(x,day,mode){return !!x&&x.version===2&&x.day===day&&x.mode===mode&&preschoolModes.includes(mode)&&Array.isArray(x.ids)&&x.ids.length===(mode==='daily'?5:3)&&new Set(x.ids).size===x.ids.length&&x.ids.every(id=>preschoolBank2.some(q=>q.id===id))&&Number.isInteger(x.index)&&x.index>=0&&x.index<x.ids.length&&typeof x.answered==='boolean'&&typeof x.interacted==='boolean'&&(x.reviewIds===undefined||Array.isArray(x.reviewIds)&&new Set(x.reviewIds).size===x.reviewIds.length&&x.reviewIds.every(id=>x.ids.includes(id)))&&(x.tried===undefined||(Array.isArray(x.tried)&&new Set(x.tried).size===x.tried.length&&x.tried.every(id=>x.ids.slice(0,x.index+1).includes(id))))}
function readPreschoolSession(day,mode){try{const x=JSON.parse(readDraft(activeProfile,preschoolProgressKey(day,mode))?.progress||'null');return validPreschoolSession(x,day,mode)?x:null}catch{return null}}
function savePreschoolSession(x){return validPreschoolSession(x,x.day,x.mode)&&writeDraft(activeProfile,preschoolProgressKey(x.day,x.mode),{progress:JSON.stringify(x)})}
function preschoolHome(){markMainMenu('child-home');placeAppForIntro(true);stopVoice();draftReset();current=null;preschoolSession=null;$('app').innerHTML='<span id="kids-cloud-idle-home" hidden></span><p id="kids-cloud-child-status" role="status" hidden></p><section class="preschool-intro"><h2>입학 전 놀이 학습 🌱</h2>'+((state.preschoolDays||[]).includes(today())?'<p>오늘 놀이를 끝냈어요. 더 놀아도 좋아요!</p>':'')+'<button onclick="preschoolStart(\'daily\')">'+(readPreschoolSession(today(),'daily')?'그림 놀이 이어하기':'그림 놀이 시작')+'</button><p>숫자·글자·그림·영어 놀이 5개. 시험 점수는 매기지 않아요.</p></section>'+explorerRewardPanel(state,true);if(typeof kidsAutoIdleEntered==='function')kidsAutoIdleEntered()}
function preschoolGameHub(){if(!preschoolActive()||parentMode)return;markMainMenu('child-game');placeAppForIntro(false);stopVoice();draftReset();current=null;preschoolSession=null;const games=Object.entries(preschoolCategories).map(([id,[icon,title]])=>[id,icon,title]);$('app').innerHTML='<section><h2>그림 놀이터 🎮</h2><div class="preschool-playguide83">'+explorerPortrait(profileCharacter(activeProfile),profileAccessory(activeProfile),true,profileBackground(activeProfile),'idle')+'<p>오늘은 어디로 놀러 갈까요? 원하는 그림을 골라요. 짧게 세 놀이씩, 시험 점수는 없어요.</p></div><div class="game-hub-grid preschool-playgrid83">'+games.map(([id,icon,title])=>{const pending=readPreschoolSession(today(),id);return '<article class="game-card playground-station">'+playgroundScene83(id)+'<h3>'+icon+' '+title+'</h3>'+(pending?'<p class="playground-tag">이어 놀기 · '+(pending.index+1)+'번째</p>':'<p>그림과 소리를 만나요.</p>')+'<button onclick="preschoolStart(\''+id+'\')">'+title+(pending?' 이어하기':' 시작')+'</button></article>'}).join('')+'</div></section>'}
function preschoolStart(mode='daily'){
 if(!preschoolActive()||parentMode||holdLearning()||!preschoolModes.includes(mode))return;const day=today();
 let x=readPreschoolSession(day,mode);if(!x){const rotation=preschoolRotatedIds78(day,activeProfile,mode,state,preschoolPending78(day,mode));x={version:2,day,mode,...rotation,index:0,answered:false,interacted:false,tried:[]}}
 if(!savePreschoolSession(x)){alert('놀이 임시 저장을 확인해 주세요.');return}
 preschoolSession=x;placeAppForIntro(false);preschoolShow()
}
function preschoolCurrent(){
 const s=preschoolSession;if(!s)return null;const q=preschoolBank2.find(x=>x.id===s.ids[s.index]),rot=((preschoolEpoch(s.day)+s.index)%q.opts.length+q.opts.length)%q.opts.length;
 return {...q,opts:q.opts.slice(rot).concat(q.opts.slice(0,rot)),answer:(q.answer-rot+q.opts.length)%q.opts.length}
}
function preschoolShow(){
 if(!preschoolActive()||parentMode||!preschoolSession)return;stopVoice();const s=preschoolSession,q=preschoolCurrent();preschoolIndex=s.index;preschoolAnswered=s.answered;current=null;
 const title=s.mode==='daily'?'그림 놀이터':'자유 그림 놀이';
 $('app').innerHTML='<section class="study-screen" data-study-kind="preschool"><h2>'+title+' '+(s.index+1)+' / '+s.ids.length+'</h2>'+(s.reviewIds?.includes(q.id)?'<p class="muted rotation-review-label">🌱 다시 만나요 · 복습 놀이</p>':'')+'<p id="pre-q"></p><div class="preschool-picture" id="pre-picture" role="img"></div><button onclick="speak(preschoolCurrent().q)">문제 듣기</button>'+(q.audio?'<button onclick="speak(preschoolCurrent().audio,\'en-US\')">영어 듣기</button><button onclick="preschoolTextCue()">소리가 안 들려요</button><p id="pre-cue" hidden></p>':'')+'<button onclick="preschoolReadChoices()">보기 듣기</button>'+'<div class="pre-choices">'+q.opts.map((_,i)=>'<button id="pre-choice-'+i+'" onclick="preschoolAnswer('+i+')"></button>').join('')+'</div><p id="pre-feedback" aria-live="polite"></p><button id="pre-day-changed" hidden onclick="preschoolPause()">오늘 놀이로</button><button id="pre-next" onclick="preschoolNext()" '+(s.answered?'':'disabled')+'>다음 놀이</button><button onclick="preschoolNext(true)">건너뛰기</button><button onclick="preschoolPause()">쉬기</button></section>';
 $('pre-q').textContent=q.q;$('pre-picture').textContent=q.picture;$('pre-picture').setAttribute?.('aria-label',q.picture);q.opts.forEach((v,i)=>$('pre-choice-'+i).textContent=v);if(s.answered){$('pre-feedback').textContent='잘했어요! '+q.opts[q.answer]+' · 다음 놀이로 가도 좋아요.';preschoolMarkCorrect(q)}syncStudyLayout(null,'')
}
function preschoolReadChoices(){const q=preschoolCurrent();if(q)speak(q.opts.map((v,i)=>(i+1)+'번, '+v).join('. '))}
function preschoolTextCue(){const q=preschoolCurrent();if(!q?.audio)return;const el=$('pre-cue');el.textContent='영어 글자: '+q.audio+' · 어른과 함께 읽어 봐요.';el.hidden=false}
function preschoolPause(){if(preschoolSession?.mode==='daily')preschoolHome();else preschoolGameHub();screenStart()}
function preschoolMarkCorrect(q){for(let i=0;i<q.opts.length;i++){const b=$('pre-choice-'+i);if(!b)continue;b.disabled=true;b.setAttribute?.('aria-pressed',String(i===q.answer));if(i===q.answer)b.classList?.add('pre-correct')}}
function preschoolDayBoundary80(){
 const s=preschoolSession;if(!s||s.day===today())return false;stopVoice();$('pre-feedback').textContent='날짜가 바뀌었어요. 이전 놀이 진행은 보존했습니다. 오늘 놀이를 시작해요.';const b=$('pre-day-changed');if(b)b.hidden=false;return true
}
function preschoolAnswer(i){
 if(!preschoolActive()||parentMode||!preschoolSession||preschoolDayBoundary80()||preschoolAnswered||holdLearning())return;const q=preschoolCurrent();if(!q.opts[i])return;
 const next={...preschoolSession,interacted:true,answered:i===q.answer,tried:[...new Set([...(preschoolSession.tried||[]),q.id])]};if(!savePreschoolSession(next)){$('pre-feedback').textContent='임시 저장을 확인해 주세요.';return}preschoolSession=next;
 if(next.answered){preschoolAnswered=true;$('pre-feedback').textContent='잘했어요! '+q.opts[q.answer];preschoolMarkCorrect(q);$('pre-next').disabled=false}else $('pre-feedback').textContent='괜찮아요. '+preschoolCategories[q.category][2]
}
function preschoolNext(skip=false){
 if(!preschoolActive()||parentMode||!preschoolSession||preschoolDayBoundary80()||(!skip&&!preschoolAnswered)||holdLearning())return;const s=preschoolSession;
 if(s.index+1<s.ids.length){const next={...s,index:s.index+1,answered:false};if(!savePreschoolSession(next)){$('pre-feedback').textContent='진행 저장 확인 필요';return}preschoolSession=next;preschoolShow();return}
 try{checkAuxRaw(draftStorageKey(activeProfile,preschoolProgressKey(s.day,s.mode)))}catch(e){auxWarning(e);return}
 // Session exposure records include skipped prompts, but never award scores
 // or participation for skipped-only play. Roll all profile fields back on
 // a failed persist; original pending session remains available.
 const oldDays=state.preschoolDays,oldAreas=state.preschoolParticipation,oldExposure=state.preschoolExposure78;
 const exposure=preschoolExposureMap78(state,activeProfile,s.day);
 for(const id of s.ids)if((exposure.last[id]||'')<=s.day)exposure.last[id]=s.day;
 state.preschoolExposure78=exposure;
 let rewardPlay=false;if(s.interacted){
  if(s.mode==='daily')rewardPlay=!(oldDays||[]).includes(s.day);
  if(s.mode==='daily')state.preschoolDays=[...new Set([...(oldDays||[]),s.day])];
  const categories=[...new Set((s.tried||[]).map(id=>preschoolBank2.find(q=>q.id===id)?.category).filter(Boolean))];
  if(categories.length){const type=s.mode==='daily'?'daily':'free',row=oldAreas?.[s.day]||{};state.preschoolParticipation={...oldAreas,[s.day]:{...row,[type]:[...new Set([...(row[type]||[]),...categories])]}}}
 }
 if(!save(true)){if(oldDays===undefined)delete state.preschoolDays;else state.preschoolDays=oldDays;if(oldAreas===undefined)delete state.preschoolParticipation;else state.preschoolParticipation=oldAreas;if(oldExposure===undefined)delete state.preschoolExposure78;else state.preschoolExposure78=oldExposure;$('pre-feedback').textContent=studySaveRetrySafe()?'놀이 저장 실패 · 진행을 보존했어요. 다시 눌러 주세요.':'저장 상태가 달라졌어요. 부모 설정에서 백업을 확인해 주세요.';return}
 if(!removeDraft(activeProfile,preschoolProgressKey(s.day,s.mode))){$('pre-feedback').textContent='놀이 기록은 저장했지만 종료 확인에 실패했어요. 다시 눌러도 보상은 중복되지 않아요.';return}preschoolSession=null;preschoolAnswered=false;stopVoice();
 $('app').innerHTML='<section><h2>오늘의 놀이 끝! 🌟</h2><p>즐겁게 함께해서 기뻐요. 오늘은 여기까지만 해도 좋아요.</p>'+(rewardPlay?'<p>🏅 +15 XP · 🪙 +3 코인 획득!</p>'+explorerCelebrationMarkup('오늘의 놀이 완료!'):'')+'<button onclick="'+(s.mode==='daily'?'navigate(preschoolHome)':'navigate(preschoolGameHub)')+'">놀이 홈</button></section>';screenStart()
}
