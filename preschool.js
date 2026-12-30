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
// 입학 전 도전 풀: 기존 72문항의 ID·정답·복원은 그대로 유지.
const preschoolChallenge84=[["c84-n1","number","두 접시의 사과를 합치면 몇 개일까요?","🍎🍎🍎🍎🍎 / 🍎🍎🍎",["7개","8개","9개"],1,"다섯부터 여섯, 일곱, 여덟까지 세어요.","먼저 다섯 개를 세고 세 개를 더 세면 8개예요.",null],["c84-n2","number","공 9개에서 4개를 친구에게 줬어요. 몇 개 남나요?","🔵🔵🔵🔵🔵 / 🔵🔵🔵🔵",["5개","4개","6개"],0,"아홉 개 중 네 개를 손으로 가려 보세요.","9를 5와 4로 나누면 남은 것은 5개예요.",null],["c84-n3","number","왼쪽에 몇 개를 더 놓으면 양쪽 수가 같을까요?","🍐🍐🍐🍐 / 🍐🍐🍐🍐🍐🍐🍐",["2개","4개","3개"],2,"왼쪽과 오른쪽을 하나씩 짝지어 보세요.","오른쪽에는 짝이 없는 배가 3개 있어요.",null],["c84-n4","number","10개를 만들려면 몇 개가 더 필요할까요?","● ● ● ● ● / ● ● ○ ○ ○",["2개","3개","4개"],1,"빈 동그라미를 하나씩 짚어 보세요.","일곱 개와 세 개를 합치면 열 개가 돼요.",null],["c84-n5","number","8과 10 사이에 있는 수는 무엇일까요?","7 · 8 · □ · 10 · 11",["8","9","11"],1,"8보다 하나 큰 수를 찾아요.","8에 하나를 더하면 9이고, 9에 하나를 더하면 10이에요.",null],["c84-n6","number","과일 6개를 두 아이에게 똑같이 나누면 한 명은 몇 개 받을까요?","🍊🍊🍊🍊🍊🍊 → 👧 👦",["2개","4개","3개"],2,"둘에게 번갈아 한 개씩 줘 보세요.","3개씩 두 묶음을 만들면 모두 6개예요.",null],["c84-s1","shape","세모 두 개와 네모 하나의 꼭짓점은 모두 몇 개일까요?","△ △ □",["9개","10개","8개"],1,"세모는 꼭짓점이 세 개, 네모는 네 개예요.","3개와 3개와 4개를 합치면 10개예요.",null],["c84-s2","shape","세모와 빨간색이라는 조건을 모두 만족하는 것은?","🔺 🔴 🟦",["빨간 동그라미","파란 네모","빨간 세모"],2,"색과 모양을 둘 다 확인해요.","빨갛고 세모인 그림은 빨간 세모 하나예요.",null],["c84-s3","shape","가장 짧은 막대와 가장 긴 막대 사이 길이인 것은?","① ━━   ② ━━━━━━   ③ ━━━━",["①","③","②"],1,"막대의 양쪽 끝 사이 길이를 비교해요.","③은 ①보다 길고 ②보다 짧아요.",null],["c84-s4","shape","모서리가 없는 평면 모양을 찾아요.","○　△　□",["세모","동그라미","네모"],1,"뾰족하게 꺾이는 곳을 세어 보세요.","동그라미에는 모서리가 없어요.",null],["c84-s5","shape","네모 바로 왼쪽에 있는 도형은 무엇인가요?","🔵 🔺 🟨 🟢",["초록 동그라미","파란 동그라미","세모"],2,"네모에서 한 칸만 왼쪽으로 이동해요.","노란 네모의 바로 왼쪽은 빨간 세모예요.",null],["c84-s6","shape","세모를 반 바퀴 돌렸어요. 어떤 모양인가요?","▲ → ▼",["네모","세모","동그라미"],1,"방향은 달라졌지만 변의 수를 세어 봐요.","뒤집힌 방향이어도 변이 세 개인 세모예요.",null],["c84-k1","korean","‘바다’와 첫 글자가 같은 말은 무엇인가요?","🌊 바다",["나무","바구니","다리"],1,"바다의 첫 글자를 소리 내어 보세요.","바다와 바구니는 모두 바로 시작해요.",null],["c84-k2","korean","‘기차가 달려요.’에서 달리는 것은 무엇인가요?","🚆 기차가 달려요.",["기차","사람","나무"],0,"누가 또는 무엇이 달리는지 찾아요.","기차가 움직인다고 말하는 문장이에요.",null],["c84-k3","korean","빈칸에 들어갈 자연스러운 말을 골라요. ‘물을 __.’","🥛",["읽어요","입어요","마셔요"],2,"물을 입이나 컵으로 어떻게 하는지 생각해요.","물을 마셔요가 자연스러운 문장이에요.",null],["c84-k4","korean","‘비가 와서 우산을 써요.’ 왜 우산을 쓸까요?","🌧️ ☂️",["바람이 없어서","비가 와서","책을 읽어서"],1,"우산을 쓰게 된 까닭을 문장에서 찾아요.","비에 젖지 않기 위해 우산을 써요.",null],["c84-k5","korean","앞뒤 글자를 연결해 그림의 이름을 완성해요. ‘나 __’","🦋",["비","무","비누"],0,"나비가 몇 글자인지 소리 내어 말해요.","나와 비를 합치면 나비예요.",null],["c84-k6","korean","‘아침에 이를 닦고 유치원에 갔어요.’ 먼저 한 일은?","🪥 → 🎒",["유치원에 가기","옷 벗기","이 닦기"],2,"문장을 앞에서부터 차례대로 들어 봐요.","이를 닦은 다음 유치원에 갔어요.",null],["c84-e1","english","영어를 듣고 알맞은 그림을 골라요.","🍎🍎 / 🍎🍎🍎 / 🍐🍐",["사과 2개","배 2개","사과 3개"],0,"숫자와 과일 이름을 함께 들어요.","Two apples는 사과 두 개예요.","Two apples"],["c84-e2","english","영어를 듣고 색과 물건이 모두 맞는 그림을 골라요.","🔵🔴🟢",["빨간 공","파란 공","초록 공"],1,"색깔을 나타내는 첫 단어를 다시 들어요.","A blue ball은 파란 공이에요.","A blue ball"],["c84-e3","english","어떤 인사일까요?","🌞 🌙 👋",["잘 자요","고마워요","좋은 아침"],2,"아침에 만났을 때 하는 인사예요.","Good morning은 좋은 아침이라는 인사예요.","Good morning"],["c84-e4","english","영어를 듣고 움직임을 골라요.","🚶 🏃 🪑",["앉기","달리기","걷기"],1,"몸이 움직이는 뜻을 생각해요.","Run은 달리다라는 뜻이에요.","Run"],["c84-e5","english","영어를 듣고 알맞은 물건의 위치를 찾아요.","① 🐱 위 📦  /  ② 🐱 안 📦  /  ③ 🐱 아래 📦",["상자 위의 고양이","상자 안의 고양이","상자 아래의 고양이"],1,"in이라는 말에 귀 기울여요.","In the box는 상자 안이라는 뜻이에요.","The cat is in the box"],["c84-e6","english","영어로 도움을 요청하는 말이에요. 뜻은 무엇일까요?","🤝",["도와주세요","안녕히 주무세요","축하해요"],0,"Help라는 단어를 들어요.","Help me, please는 도와주세요라는 부탁이에요.","Help me, please"],["c84-p1","pattern","다음에 나올 두 그림을 골라요.","🔴🔴🔵 🔴🔴🔵 ❔❔",["🔵🔴","🔴🔵","🔴🔴"],2,"같은 세 그림이 한 묶음인지 살펴봐요.","빨강, 빨강, 파랑이 반복되므로 빨강 두 개예요.",null],["c84-p2","pattern","두 개씩 늘어나는 수의 다음 수는?","2 · 4 · 6 · □",["8","7","9"],0,"앞 수보다 두 개씩 늘고 있어요.","6에 2를 더하면 8이에요.",null],["c84-p3","pattern","빠진 그림을 찾아요.","🔺🔵🟨 🔺❔🟨 🔺🔵🟨",["네모","동그라미","세모"],1,"첫 번째 세 그림과 두 번째 묶음을 비교해요.","세모, 동그라미, 네모 순서이므로 동그라미예요.",null],["c84-p4","pattern","별의 개수가 세 번 늘어난 뒤 다음 개수는?","⭐ / ⭐⭐⭐ / ⭐⭐⭐⭐⭐ / ❔",["6개","8개","7개"],2,"매번 몇 개가 늘어나는지 세어 봐요.","1에서 3, 5로 2개씩 늘어나므로 7개예요.",null],["c84-p5","pattern","나머지 세 그림과 같은 종류가 아닌 것은?","🍎 🍐 🥕 🍇",["포도","당근","배"],1,"과일과 채소를 나누어 봐요.","당근은 채소이고 나머지는 과일이에요.",null],["c84-p6","pattern","어떤 순서가 같은 규칙을 따를까요?","큰·작은·작은 / 큰·작은·작은",["큰·작은·큰","작은·큰·큰","큰·작은·작은"],2,"세 개를 한 묶음으로 읽어 봐요.","큰 하나 뒤 작은 두 개가 반복돼요.",null],["c84-l1","life","집에서 5천 원을 가지고 과일을 사요. 3천 원을 쓰면 얼마 남나요?","💵 5000 − 🛒 3000",["1천 원","2천 원","3천 원"],1,"5개의 천 원짜리 중 3개를 빼요.","5천 원에서 3천 원을 쓰면 2천 원 남아요.",null],["c84-l2","life","약속 시간보다 일찍 도착하려면 무엇을 먼저 확인할까요?","🕒 🏠 → 🚌",["걸리는 시간","가방 색깔","날씨 그림만"],0,"출발부터 도착까지 얼마나 걸릴지 생각해요.","이동 시간을 알면 언제 출발할지 정할 수 있어요.",null],["c84-l3","life","식물이 햇빛을 받지 못하면 어떻게 도와줄까요?","🪴 🌞",["물을 얼려요","어두운 곳에 둬요","알맞은 빛이 드는 곳으로 옮겨요"],2,"식물이 자라려면 빛도 필요해요.","식물에 알맞은 빛을 받을 수 있는 곳을 찾아요.",null],["c84-l4","life","사고 싶은 장난감과 꼭 필요한 물건을 함께 발견했어요. 돈이 부족하면?","🧸 🥛 💵",["필요한 물건부터 생각해요","아무거나 먼저 사요","가격을 보지 않아요"],0,"먼저 필요한 것과 원하는 것을 나누어 봐요.","돈이 부족하면 꼭 필요한 것을 우선할 수 있어요.",null],["c84-l5","life","도로에서 공이 차도에 굴러갔어요. 어떻게 할까요?","⚽ 🛣️",["바로 달려가요","멈추고 어른에게 도움을 요청해요","눈을 감고 건너요"],1,"차가 오는 곳에서는 먼저 안전을 생각해요.","차도로 뛰어들지 않고 안전한 곳에서 어른에게 알려요.",null],["c84-l6","life","두 친구가 블록으로 놀고 싶어요. 블록이 8개라면 공평한 방법은?","🧱🧱🧱🧱🧱🧱🧱🧱",["한 친구가 모두 가지기","5개와 3개","4개씩 나누기"],2,"같은 수씩 나누어 보세요.","4개씩 나누면 두 친구 모두 같은 수를 가져요.",null]].map(([id,category,q,picture,opts,answer,hint,explain,audio])=>({id,category,q,picture,opts,answer,hint,explain,audio}));
const preschoolEnglish87=[["e87-b01","base","Cup",["🥤 컵","🥄 숟가락","📚 책"],0,"🥤 컵"],["e87-b02","base","Chair",["🚪 문","🛏️ 침대","🪑 의자"],2,"🪑 의자"],["e87-b03","base","Door",["🧸 인형","🚪 문","🪟 창문"],1,"🚪 문"],["e87-b04","base","Table",["🧦 양말","🪑 의자","탁자"],2,"탁자"],["e87-b05","base","Shoes",["👟 신발","🧤 장갑","🧢 모자"],0,"👟 신발"],["e87-b06","base","Hat",["🧦 양말","👟 신발","🧢 모자"],2,"🧢 모자"],["e87-b07","base","Spoon",["🍽️ 접시","🧃 주스","🥄 숟가락"],2,"🥄 숟가락"],["e87-b08","base","Water",["🍎 사과","💧 물","🥛 우유"],1,"💧 물"],["e87-b09","base","Flower",["🌷 꽃","🌳 나무","🍃 잎"],0,"🌷 꽃"],["e87-b10","base","Bird",["🐦 새","🐇 토끼","🐠 물고기"],0,"🐦 새"],["e87-b11","base","Duck",["🐱 고양이","🐝 벌","🦆 오리"],2,"🦆 오리"],["e87-b12","base","Rain",["🌙 달","🌧️ 비","☀️ 해"],1,"🌧️ 비"],["e87-b13","base","Snow",["🌈 무지개","❄️ 눈","☁️ 구름"],1,"❄️ 눈"],["e87-b14","base","Star",["⭐ 별","☀️ 해","🌙 달"],0,"⭐ 별"],["e87-b15","base","Green",["🔴 빨강","🔵 파랑","🟢 초록"],2,"🟢 초록"],["e87-b16","base","Yellow",["🟣 보라","⚫ 검정","🟡 노랑"],2,"🟡 노랑"],["e87-b17","base","Three",["4","3","5"],1,"3"],["e87-b18","base","Five",["5","7","2"],0,"5"],["e87-b19","base","Seven",["7","6","9"],0,"7"],["e87-b20","base","Ten",["8","12","10"],2,"10"],["e87-b21","base","Jump",["🪑 앉기","🙋 뛰어오르기","🛌 자기"],1,"🙋 뛰어오르기"],["e87-b22","base","Clap",["👣 걷기","👏 박수치기","✋ 손 흔들기"],1,"👏 박수치기"],["e87-b23","base","Sleep",["🛌 잠자기","🍽️ 먹기","🏃 달리기"],0,"🛌 잠자기"],["e87-b24","base","Open",["🔒 잠그다","🛏️ 눕다","📖 열다"],2,"📖 열다"],["c84-e87-01","challenge","Wash your hands",["손을 씻어요","이를 닦아요","책을 읽어요"],0,"손을 씻어요"],["c84-e87-02","challenge","Close the door",["창문을 열어요","가방을 놓아요","문을 닫아요"],2,"문을 닫아요"],["c84-e87-03","challenge","Put on your shoes",["장갑을 벗어요","신발을 신어요","모자를 써요"],1,"신발을 신어요"],["c84-e87-04","challenge","Sit down, please",["뛰어 주세요","앉아 주세요","일어나 주세요"],1,"앉아 주세요"],["c84-e87-05","challenge","Stand up",["일어나요","앉아요","누워요"],0,"일어나요"],["c84-e87-06","challenge","Turn left",["오른쪽으로 돌아요","뒤로 돌아요","왼쪽으로 돌아요"],2,"왼쪽으로 돌아요"],["c84-e87-07","challenge","Look up",["아래쪽을 봐요","뒤를 봐요","위쪽을 봐요"],2,"위쪽을 봐요"],["c84-e87-08","challenge","The book is on the table",["책이 가방 안에 있어요","책이 탁자 위에 있어요","책이 탁자 밑에 있어요"],1,"책이 탁자 위에 있어요"],["c84-e87-09","challenge","The dog is under the chair",["개가 의자 아래에 있어요","개가 의자 위에 있어요","개가 문 밖에 있어요"],0,"개가 의자 아래에 있어요"],["c84-e87-10","challenge","Three yellow stars",["노란 별 3개","파란 별 3개","노란 별 2개"],0,"노란 별 3개"],["c84-e87-11","challenge","Four green balls",["빨간 공 4개","초록 공 5개","초록 공 4개"],2,"초록 공 4개"],["c84-e87-12","challenge","Six pencils",["책 6권","연필 6자루","연필 5자루"],1,"연필 6자루"],["c84-e87-13","challenge","A small bird",["작은 고양이","작은 새","큰 새"],1,"작은 새"],["c84-e87-14","challenge","A long pencil",["긴 연필","짧은 연필","긴 자"],0,"긴 연필"],["c84-e87-15","challenge","I am hungry",["목이 말라요","졸려요","배가 고파요"],2,"배가 고파요"],["c84-e87-16","challenge","I am cold",["더워요","배고파요","추워요"],2,"추워요"],["c84-e87-17","challenge","Can I have some juice?",["문을 닫아도 돼요?","주스를 좀 마셔도 돼요?","책을 좀 읽어도 돼요?"],1,"주스를 좀 마셔도 돼요?"],["c84-e87-18","challenge","Where is my bag?",["내 가방은 어디에 있나요?","내 이름은 무엇인가요?","지금 몇 시인가요?"],0,"내 가방은 어디에 있나요?"],["c84-e87-19","challenge","See you tomorrow",["내일 봐요","좋은 아침","오늘 만났어요"],0,"내일 봐요"],["c84-e87-20","challenge","Good night",["좋은 아침","맛있게 드세요","안녕히 주무세요"],2,"안녕히 주무세요"],["c84-e87-21","challenge","I like flowers",["나는 자동차를 좋아해요","나는 꽃을 좋아해요","나는 비를 좋아해요"],1,"나는 꽃을 좋아해요"],["c84-e87-22","challenge","Let us play together",["혼자 가요","함께 놀아요","조용히 자요"],1,"함께 놀아요"],["c84-e87-23","challenge","Stop at the red light",["빨간불에서 멈춰요","초록불에서 멈춰요","빨간불에서 뛰어요"],0,"빨간불에서 멈춰요"],["c84-e87-24","challenge","Please give me the spoon",["연필을 주세요","가방을 주세요","숟가락을 주세요"],2,"숟가락을 주세요"]].map(([id,tier,audio,opts,answer,meaning])=>({id,tier,category:'english',q:'영어를 듣고 알맞은 보기를 골라요.',picture:'🎧',opts,answer,audio,hint:'영어를 다시 듣고 뜻이나 그림과 연결해 봐요.',explain:audio+' · '+meaning}));
// Deterministic, versioned compositional questions. The ID mapping is append-only.
// Generated candidates encode arithmetic or language rules, not copied problem text.
function buildPreschoolVariants89(){const out=[],nouns=[['사과','🍎'],['귤','🍊'],['블록','🧱'],['공','🔵'],['쿠키','🍪'],['별','⭐'],['딸기','🍓'],['배','🍐']];let serial=0;
 const add=(tier,category,skill,q,picture,opts,correct,explain,hint,audio)=>{if(new Set(opts).size!==opts.length||!opts.includes(correct))throw Error('bad preschool variant');const pos=serial%opts.length,shift=(opts.indexOf(correct)-pos+opts.length)%opts.length,id=(tier===2?'c84-g':'g89-')+(serial++).toString(36);out.push({id,tier,category,skill89:skill,q,picture,opts:opts.slice(shift).concat(opts.slice(0,shift)),answer:pos,explain,hint,audio})};
 const numerical=(tier,skill,q,picture,value,ex,hint)=>{const other=value>0?value-1:value+2;add(tier,'number',skill,q,picture,[value+'개',other+'개',(value+1)+'개'],value+'개',ex,hint)};
 const art=(ico,n)=>Array.from({length:n},()=>ico).join(' ');
 for(const [name,ico] of nouns){const withObj=name+((name.charCodeAt(name.length-1)-0xac00)%28?'을':'를'),withSub=name+((name.charCodeAt(name.length-1)-0xac00)%28?'이':'가');for(let n=2;n<=10;n++){numerical(0,'count',withObj+' 하나씩 세어 보세요. 모두 몇 개일까요?',art(ico,n),n,'하나씩 짚으며 세면 '+n+'개예요.','하나를 세고 다음 그림으로 이동해요.')}
 for(let a=2;a<=7;a++)for(let b=1;b<=5;b++){if(a+b<=10)numerical(0,'combine',withSub+' 두 묶음 있어요. 합치면 모두 몇 개일까요?',art(ico,a)+' / '+art(ico,b),a+b,a+'개부터 이어서 '+b+'개를 더 세면 '+(a+b)+'개예요.','한 묶음의 수에서 이어 세어 보세요.');if(a-b>=1)numerical(0,'take',name+' '+a+'개 중 '+b+'개를 친구에게 줬어요. 몇 개 남나요?',art(ico,a),a-b,a+'개를 '+b+'개와 '+(a-b)+'개로 나눌 수 있어요.','친구에게 준 만큼 가려 보세요.')}
 for(let a=2;a<=6;a++)for(let b=2;b<=6;b++){if(a===b)continue;const correct=a>b?'왼쪽':'오른쪽';add(0,'number','compare','어느 쪽에 '+withSub+' 더 많을까요?','왼쪽 '+art(ico,a)+' / 오른쪽 '+art(ico,b),['왼쪽','오른쪽','같아요'],correct,'한 개씩 짝지으면 '+correct+'에 '+Math.abs(a-b)+'개가 더 남아요.','양쪽을 하나씩 짝지어 봐요.')}
 for(let a=5;a<=9;a++)for(let b=2;b<=6;b++){if(a+b<=15)numerical(2,'combine',name+' '+a+'개가 있었어요. '+b+'개를 더 받았어요. 모두 몇 개일까요?',art(ico,a)+' / '+art(ico,b),a+b,a+'와 '+b+'를 합쳐 '+(a+b)+'개예요. 먼저 10을 만들 수 있는지도 생각해요.','큰 수에서 작은 수만큼 이어서 세어 봐요.')}
 for(let a=8;a<=15;a++)for(let b=3;b<=7;b++){if(a-b>=1)numerical(2,'take',name+' '+a+'개 중 '+b+'개를 따로 나눴어요. 몇 개 남나요?',art(ico,Math.min(a,10))+(a>10?' + '+art(ico,a-10):''),a-b,a+'개를 '+b+'개와 '+(a-b)+'개로 나눠 보세요.','전체에서 나눈 수만큼 가려 보세요.')}
 for(let a=4;a<=9;a++){numerical(2,'make10',withObj+' 10개로 만들려면 몇 개 더 필요할까요?',art(ico,a)+' / '+Array.from({length:10-a},()=> '○').join(' '),10-a,a+'개에 '+(10-a)+'개를 채우면 10개예요.','10까지 하나씩 더 세어 봐요.')}
 for(let a=4;a<=12;a+=2)numerical(2,'share',name+' '+a+'개를 두 사람에게 똑같이 나눠요. 한 명은 몇 개?',art(ico,a),a/2,(a/2)+'개씩 두 묶음을 합치면 '+a+'개예요.','두 사람에게 번갈아 하나씩 주어요.')}
 const colors=[['red','빨간','🔴'],['blue','파란','🔵'],['green','초록','🟢'],['yellow','노란','🟡'],['purple','보라색','🟣'],['orange','주황색','🟠']];const things=[['ball','공','⚽','개'],['bag','가방','🎒','개'],['book','책','📚','권'],['cup','컵','🥤','개'],['hat','모자','🧢','개'],['pencil','연필','✏️','자루'],['flower','꽃','🌷','송이'],['toy car','장난감 자동차','🚗','대'],['spoon','숟가락','🥄','개'],['plate','접시','🍽️','개'],['bottle','물병','🧴','개'],['sock','양말','🧦','개'],['shoe','신발','👟','개'],['teddy bear','곰인형','🧸','개'],['kite','연','🪁','개'],['umbrella','우산','☂️','개'],['clock','시계','🕒','개'],['ruler','자','📏','개'],['crayon','크레파스','🖍️','개'],['box','상자','📦','개'],['drum','북','🥁','개'],['toy train','장난감 기차','🚆','대'],['toy bus','장난감 버스','🚌','대'],['toy truck','장난감 트럭','🚚','대']];const nums=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];
 for(let i=0;i<things.length;i++){const [en,ko,ico,unit]=things[i],other=things[(i+1)%things.length];add(0,'english','noun','영어를 듣고 알맞은 그림을 골라요.','🎧',[ico+' '+ko,other[2]+' '+other[1],things[(i+2)%things.length][2]+' '+things[(i+2)%things.length][1]],ico+' '+ko,en+'은 '+ko+'이에요.','물건 이름을 다시 들어 보세요.',en);for(let j=0;j<colors.length;j++){const [col,kcol,cico]=colors[j],alt=colors[(j+1)%colors.length],correct=cico+' '+ico+' '+kcol+' '+ko,opts=[correct,alt[2]+' '+ico+' '+alt[1]+' '+ko,cico+' '+other[2]+' '+kcol+' '+other[1]];for(const tier of [0,2]){const article=col==='orange'?'an':'a',audio=(tier===2?'I see '+article+' ':article[0].toUpperCase()+article.slice(1)+' ')+col+' '+en+(tier===2?'.':'');add(tier,'english','color','영어를 듣고 색과 물건이 모두 맞는 것을 골라요.','🎧',opts,correct,audio+' · '+kcol+' '+ko+'를 말해요.','색과 물건 이름 두 가지를 모두 들어 보세요.',audio)}}
 for(let j=1;j<=10;j++){const correct=ico+' '+ko+' '+j+unit+',',opts=[correct,ico+' '+ko+' '+(j+1)+unit+',',other[2]+' '+other[1]+' '+j+other[3]+','];const sentence=nums[j]+' '+en+(j===1?'':['box','bus','toy bus'].includes(en)?'es':'s');add(j<=4?0:2,'english','number','영어를 듣고 물건과 개수가 맞는 것을 골라요.','🎧',opts.map(x=>x.slice(0,-1)),correct.slice(0,-1),sentence+'는 '+ko+' '+j+unit+'예요.','숫자와 물건 이름을 함께 들어요.',sentence)}
 for(const [pos,kpos] of [['in','안'],['on','위'],['under','아래']]){const correct=ko+' · 상자 '+kpos,opts=['상자 안의 '+ko,'상자 위의 '+ko,'상자 아래의 '+ko];if(i===1||i===6||en==='box'||en==='umbrella')continue;const display=opts[['in','on','under'].indexOf(pos)];add(2,'english','position','영어를 듣고 물건의 위치를 골라요.','🎧',opts,display,'The '+en+' is '+pos+' the box. · '+correct+'이에요.','in, on, under 중 어느 말인지 들어요.','The '+en+' is '+pos+' the box.')}}
 return out}
const preVariants89=buildPreschoolVariants89();
function validVariantExposure89(x){return x===undefined||!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([id,d])=>!!preschoolLookup89(id)?.skill89&&/^\d{4}-\d{2}-\d{2}$/.test(d))}
function preVariantSkill89(q){if(!q)return null;if(q.skill89)return q.skill89;if(q.category==='number'){const map={n1:'count',n2:'count',n3:'count',n4:'compare',n5:'combine',n6:'take',n7:'count',n8:'count',n9:'combine',n10:'take',n12:'compare','c84-n1':'combine','c84-n2':'take','c84-n3':'compare','c84-n4':'make10','c84-n6':'share'};return map[q.id]||null}if(q.category==='english'){const a=String(q.audio||'').toLowerCase().trim();if(/\b(?:under|in the|on the)\b/.test(a))return 'position';if(/\b(?:two|three|four|one|five|six|seven|eight|nine|ten)\b/.test(a))return 'number';if(/\b(?:red|blue|green|yellow|purple|orange)\b/.test(a))return 'color';if(/^(apple|cat|dog|milk|sun|book|banana|bus|fish|pencil|cup|chair|door|table|shoes|hat|spoon|water|flower|bird|duck|rain|snow|star)$/.test(a))return 'noun';return null}return null}
function variantSelection89(p,cat,level,day,profileId,pending=[]){let last={...p.preschoolVariantExposure89};for(const s of pending)if(s.day===day)for(const id of s.ids)last[id]=day;if(cat==='english')last=englishLast87(p,day,last);const tier=level===2?2:level===1&&Math.abs(preschoolEpoch(day))%2===1?2:0,choices=preVariants89.filter(q=>q.category===cat&&q.tier===tier);const placed=p.preschoolPlacement85&&validPreschoolPlacement85(p.preschoolPlacement85)?p.preschoolPlacement85.day:null,evidence=(p.preschoolAdaptive86?.evidence||[]).filter(e=>e.category===cat&&e.id!=='e87-b04'&&e.day<day&&(!placed||e.day>placed)&&preschoolEpoch(day)-preschoolEpoch(e.day)<=14).sort((a,b)=>b.day.localeCompare(a.day)),prior=evidence[0],skill=prior?.ok===false?preVariantSkill89(preschoolLookup89(prior.id)):null;
 const fresh=choices.filter(q=>!last[q.id]),same=fresh.filter(q=>skill&&q.skill89===skill);const candidates=same.length?same:fresh.length?fresh:choices.slice().sort((a,b)=>(last[a.id]||'').localeCompare(last[b.id]||'')||a.id.localeCompare(b.id)).slice(0,1);
 const q=candidates[hash(day+'|'+profileId+'|'+cat+'|'+tier)%candidates.length];return {id:q.id,repeat:!!last[q.id],similar:same.length>0&&q.skill89===skill}}

// v93 Hangul bank is append-only and independent of v89 arithmetic/English IDs.
function buildPreschoolHangul93(){
 const out=[],initials=['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'],initialIndex=[0,2,3,5,6,7,9,11,12,14,15,16,17,18],vowels=['ㅏ','ㅓ','ㅗ','ㅜ','ㅡ','ㅣ'],vowelIndex=[0,4,8,13,18,20],finals=['ㄴ','ㄹ','ㅁ','ㅇ','ㄱ','ㅂ'],finalIndex=[4,8,16,21,1,17];
 const syll=(i,v,t=0)=>String.fromCharCode(0xac00+(initialIndex[i]*21+vowelIndex[v])*28+t),add=(id,tier,skill,q,picture,opts,answer,explain,hint,audio)=>{const a=opts.indexOf(answer),pos=out.length%3,shift=(a-pos+3)%3;if(a<0||opts.length!==3||new Set(opts).size!==3)throw Error('invalid Hangul practice');out.push({id:'h93-'+id,tier,category:'korean',skill89:skill,q,picture,opts:opts.slice(shift).concat(opts.slice(0,shift)),answer:pos,explain,hint,...(audio?{audio,audioLang93:'ko-KR'}:{})})};
 // Level 0: hear and distinguish initial/medial sounds. The prompt and image
 // never contain the target; accessibility text is explicitly marked non-independent.
 for(let i=0;i<initials.length;i++)for(let v=0;v<vowels.length;v++){
  const target=syll(i,v),otherV=syll(i,(v+1)%vowels.length),otherI=syll((i+1)%initials.length,v),id=i+'-'+v;
  add('s-'+id,0,'sound','한글 소리를 듣고 같은 글자를 골라요.','👂 🔤',[target,otherV,otherI],target,'들린 글자는 '+target+'예요. '+initials[i]+'과 '+vowels[v]+'를 모으면 이 글자가 돼요.','첫 소리와 가운데 모음 소리를 천천히 다시 들어 보세요.',target);
  // Level 1: assemble a syllable and identify its missing component.
  add('a-'+id,1,'compose','두 글자 조각을 합치면 어떤 글자가 될까요?',initials[i]+' + '+vowels[v]+' → □',[target,otherV,otherI],target,initials[i]+'과 '+vowels[v]+'를 모으면 '+target+'예요.','첫 자음과 가운데 모음을 각각 찾아 보세요.');
  add('v-'+id,1,'compose','이 글자의 모음 조각을 찾아요.',target+' = '+initials[i]+' + □',[vowels[v],vowels[(v+1)%6],vowels[(v+2)%6]],vowels[v],target+'의 가운데 모음은 '+vowels[v]+'예요.','글자의 가운데에 있는 모음 모양을 살펴보세요.');
 }
 // Level 2: work with a written final consonant in familiar words; spelling
 // tasks are visual, not a claim that every final consonant has a unique sound.
 const words=[['손','✋'],['발','🦶'],['밤','🌰'],['공','⚽'],['문','🚪'],['별','⭐'],['곰','🐻'],['양','🐑'],['산','⛰️'],['달','🌙'],['김','🍙'],['종','🔔'],['책','📚'],['집','🏠'],['컵','🥤'],['눈','👁️'],['입','👄'],['길','🛣️'],['강','🌊'],['숲','🌳'],['닭','🐓'],['밥','🍚'],['콩','🫘'],['풀','🌱']];
 for(let i=0;i<words.length;i++){
  const [word,icon]=words[i],code=word.charCodeAt(0)-0xac00,t=code%28,base=String.fromCharCode(word.charCodeAt(0)-t),j=finalIndex.indexOf(t);
  // ㄺ/ㅍ/ㅌ etc are not introduced at this stage.
  if(j<0)continue;
  const other=(j+1)%finals.length,alt=String.fromCharCode(base.charCodeAt(0)+finalIndex[other]);
  add('f-'+i,2,'final','밑에 받침을 붙이면 어떤 글자가 될까요?',base+' + '+finals[j]+' → □',[word,base,alt],word,base+' 아래에 '+finals[j]+'을 붙이면 '+word+'이 돼요.','글자 아래의 받침까지 빠짐없이 보세요.');
  add('r-'+i,2,'final','그림 이름 글자의 받침을 찾아요.',icon+' '+word,[finals[j],finals[other],finals[(j+2)%finals.length]],finals[j],word+'의 아래에 붙은 받침은 '+finals[j]+'이에요.','첫 자음이 아니라 글자 밑에 있는 자음을 골라요.');
 }
 return out
}
const preHangul93=buildPreschoolHangul93();
function hangulSkill93(q){if(q?.category!=='korean')return null;return q.skill89||null}
function hangulPick93(p,level,day,profileId,pending=[],used=[]){
 const last={...(p.preschoolVariantExposure89||{})};
 for(const s of pending)if(s.day===day)for(const id of s.ids||[])last[id]=day;
 const choices=preHangul93.filter(q=>q.tier===level&&!used.includes(q.id));
 const placed=validPreschoolPlacement85(p.preschoolPlacement85)&&p.preschoolPlacement85?.day;
 const previous=(p.preschoolAdaptive86?.evidence||[]).filter(e=>e.category==='korean'&&e.day<day&&(!placed||e.day>placed||e.day===placed&&e.anchor93===preAnchor86(p))&&preschoolEpoch(day)-preschoolEpoch(e.day)<=14).sort((a,b)=>b.day.localeCompare(a.day))[0];
 const skill=previous?.ok===false?hangulSkill93(preschoolLookup89(previous.id)):null;
 const fresh=choices.filter(q=>!last[q.id]),related=fresh.filter(q=>skill&&q.skill89===skill);
 const pool=related.length?related:fresh.length?fresh:choices.slice().sort((a,b)=>(last[a.id]||'').localeCompare(last[b.id]||'')||a.id.localeCompare(b.id)).slice(0,1);
 const q=pool[hash(day+'|'+profileId+'|hangul93|'+level+'|'+used.length)%pool.length];
 return {id:q.id,repeat:!!last[q.id],similar:related.length>0&&q.skill89===skill}
}
function hangulRotation93(rotation,p,day,profileId,mode,pending=[]){
 const ids=[],reviewIds=rotation.reviewIds.slice();let similar89=rotation.similar89||0;
 for(const [i,x] of rotation.ids.entries()){
  if(preschoolLookup89(x)?.category!=='korean'){ids.push(x);continue}
  const level=preschoolIsChallenge84(mode)?2:preLevel86(p,'korean',day),z=hangulPick93(p,level,day,profileId,pending,ids);
  ids.push(z.id);const j=reviewIds.indexOf(x);if(j>=0)reviewIds.splice(j,1);if(z.repeat)reviewIds.push(z.id);if(z.similar)similar89|=1<<i;
 }
 return {ids,reviewIds,...(similar89?{similar89}:{})}
}
const preschoolLegacy89=preschoolBank2.concat(preschoolChallenge84,preschoolEnglish87);
// v120: Independent skill ladders, not an age-based ceiling. Every item has four distinct choices.
// First three of each tier are reserved for placement and never assigned as daily items.
function buildPreschoolLadder120(){
 const out=[];
 const add=(category,tier,skill,q,picture,opts,answer,explain,hint,audio)=>{
  if(opts.length!==4||new Set(opts).size!==4||!opts.includes(answer))throw Error('ladder120 choices');
  const index=out.length,n=(index*7+tier)%4,rot=(opts.indexOf(answer)-n+4)%4;
  out.push({id:'p120-'+category+'-'+tier+'-'+index,category,tier,skill89:'ladder120-'+skill,q,picture,opts:opts.slice(rot).concat(opts.slice(0,rot)),answer:n,explain,hint,audio});
 };
 const num=(tier,skill,q,pic,v,exp,hint,wrong)=>{
  const values=[v,...wrong].filter((x,i,a)=>x>=0&&a.indexOf(x)===i);
  for(let i=1;values.length<4;i++)if(!values.includes(v+i))values.push(v+i);
  add('number',tier,skill,q,pic,values.slice(0,4).map(String),String(v),exp,hint);
 };
 for(let i=0;i<18;i++){
  const a=3+i%7,b=2+(i*3)%5,c=11+i;
  const item=['별','공','사과'][Math.floor(i/7)],icon=['⭐','🔵','🍎'][Math.floor(i/7)];
  num(0,'count',item+(item==='사과'?'는':'은')+' 모두 몇 개일까요?',Array(a).fill(icon).join(' '),a,'하나씩 짚어 세면 '+a+'개예요.','같은 그림을 두 번 세지 않아요.',[a-1,a+1,a+2]);
  num(1,'combine','친구에게 블록 '+a+'개를 받고, '+b+'개를 더 받았어요. 모두 몇 개일까요?','🧱',a+b,a+'에서 '+b+'만큼 이어 세면 '+(a+b)+'개예요.','처음 받은 수에서 더 받은 만큼 세어요.',[a+b-1,a+b+1,Math.abs(a-b)]);
  num(2,'missing','접시에 과자가 '+c+'개 있었어요. 일부를 먹고 '+a+'개 남았어요. 몇 개 먹었을까요?','🍪',c-a,'전체 '+c+'개를 먹은 수와 남은 '+a+'개로 나누어요. '+a+'에 '+(c-a)+'을 더하면 '+c+'예요.','전체에서 남은 수를 빼 보세요.',[c+a,c-a-1,c-a+1]);
  const tens=20+i*2,sub=6+i%7;
  num(3,'place-value','연필 '+tens+'자루 중 '+sub+'자루를 나누어 줬어요. 몇 자루 남았을까요?','✏️',tens-sub,'십의 자리 한 묶음을 낱개로 바꾸면 '+(tens-10)+'과 10으로 생각할 수 있어요. '+tens+'−'+sub+' = '+(tens-sub)+'이에요.','10개 묶음을 풀어 낱개에서 빼 보세요.',[tens+sub,tens-sub+10,tens-sub-1]);
  const packs=3+i%6,per=2+(i*3)%7;
  num(4,'equal-groups','한 상자에 연필 '+per+'자루씩 들어 있어요. '+packs+'상자에는 모두 몇 자루일까요?','📦',packs*per,Array(packs).fill(per).join(' + ')+' = '+packs*per+'이에요. 같은 수의 묶음이 '+packs+'개 있는 거예요.','한 상자의 연필 수를 상자 수만큼 더해 보세요.',[packs+per,packs*per+per,packs*per-1]);
 }
 // Same-level variation combines sound, spelling, meaning, sentence comprehension and inference.
 const k=[
 [0,'sound','‘나’와 같은 글자를 골라요.','나',['너','나','다','마'],'나','ㄴ과 ㅏ를 합하면 나예요.','모음 ㅏ를 살펴보세요.'],
 [0,'sound','‘소’와 같은 글자를 골라요.','소',['수','고','소','사'],'소','ㅅ과 ㅗ를 합하면 소예요.','소의 자음과 모음을 살펴보세요.'],
 [0,'sound','‘무’와 같은 글자를 골라요.','무',['모','무','누','미'],'무','ㅁ과 ㅜ를 합하면 무예요.','ㅜ의 방향을 확인해요.'],
 [0,'word','그림 이름의 첫 글자를 골라요.','🐟 물고기',['물','불','문','고'],'물','물고기는 물로 시작해요.','천천히 소리 내어 읽어요.'],
 [0,'word','그림 이름의 첫 글자를 골라요.','🚂 기차',['차','키','기','가'],'기','기차는 기로 시작해요.','두 글자를 차례대로 말해요.'],
 [0,'word','그림 이름의 마지막 글자를 골라요.','🌳 나무',['무','나','문','모'],'무','나-무의 끝은 무예요.','마지막 소리를 들어요.'],
 [0,'word','그림 이름의 마지막 글자를 골라요.','🌸 장미',['미','비','장','니'],'미','장-미의 끝은 미예요.','끝 글자를 찾아요.'],
 [1,'compose','ㄷ과 ㅏ를 합하면?','ㄷ + ㅏ',['더','다','타','도'],'다','ㄷ이 먼저, ㅏ가 뒤에 와요.','자음과 모음을 함께 읽어요.'],
 [1,'compose','ㅂ과 ㅗ를 합하면?','ㅂ + ㅗ',['부','보','포','바'],'보','ㅂ과 ㅗ를 합하면 보예요.','ㅗ의 방향에 주목해요.'],
 [1,'compose','‘기’에 들어가는 모음은?','기 = ㄱ + □',['ㅏ','ㅗ','ㅣ','ㅜ'],'ㅣ','기에는 ㄱ과 ㅣ가 있어요.','기에서 ㄱ 부분을 빼고 봐요.'],
 [1,'compose','ㅅ과 ㅜ를 합하면?','ㅅ + ㅜ',['소','서','수','추'],'수','ㅅ과 ㅜ를 합해 수가 돼요.','모음 ㅜ를 찾아요.'],
 [1,'word','‘바다’의 글자 순서는?','🌊',['다바','바다','바타','바더'],'바다','바가 먼저, 다가 뒤에 나와요.','말을 두 음절로 나누어요.'],
 [1,'word','‘토끼’에 들어가는 첫 모음은?','🐇',['ㅗ','ㅏ','ㅣ','ㅜ'],'ㅗ','토는 ㅌ과 ㅗ를 합친 글자예요.','첫 글자를 둘로 나눠요.'],
 [1,'word','‘우산’의 두 번째 글자는?','☂️',['우','선','산','상'],'산','우 뒤에 산이 이어져요.','두 번째 음절을 말해요.'],
 [2,'batchim','가에 ㄴ을 붙이면?','가 + ㄴ',['갈','강','간','감'],'간','가 아래에 ㄴ을 붙여 간이 돼요.','밑의 받침을 확인해요.'],
 [2,'batchim','보에 ㄹ을 붙이면?','보 + ㄹ',['볼','본','봄','봉'],'볼','보 아래 ㄹ을 붙이면 볼이에요.','ㄴ과 ㄹ을 구별해요.'],
 [2,'batchim','‘밤’의 받침은?','밤',['ㄴ','ㅁ','ㄹ','ㅇ'],'ㅁ','밤의 아래에는 ㅁ이 있어요.','맨 아래 글자 모양을 봐요.'],
 [2,'batchim','‘문’의 받침을 바꾸어 ‘물’을 만들려면?','문 → 물',['ㅁ','ㄴ','ㄹ','ㅇ'],'ㄹ','문의 ㄴ을 ㄹ로 바꾸면 물이에요.','두 글자의 맨 아래를 비교해요.'],
 [2,'meaning','‘책을 덮다’의 뜻은?','📕',['책을 닫다','책을 펼치다','책을 읽다','책을 나누다'],'책을 닫다','덮다는 펼쳐진 것이 닫히도록 한다는 뜻이에요.','책을 다 읽은 뒤 하는 행동을 생각해요.'],
 [2,'meaning','‘바구니가 비었어요.’ 어떤 뜻일까요?','🧺',['아무것도 없어요','물건이 가득해요','바구니가 젖었어요','바구니가 무거워요'],'아무것도 없어요','비었다는 안에 물건이 없는 상태예요.','가득 찬 것과 비교해요.'],
 [2,'batchim','‘손’에서 받침을 빼면 어떤 글자가 될까요?','손 − ㄴ',['수','소','선','손'],'소','ㅅ과 ㅗ만 남으면 소예요.','받침 ㄴ만 없애요.'],
 [3,'fact','민지는 아침에 창문을 열었어요. 바람이 들어와 책장이 펄럭였어요. 무엇이 먼저 일어났나요?','',['창문을 열었어요','책장을 넘겼어요','바람이 멈췄어요','책을 닫았어요'],'창문을 열었어요','첫 문장에서 창문을 먼저 열었다고 했어요.','시간 순서대로 읽어요.'],
 [3,'cause','화분 흙이 말라 있었어요. 지우는 물을 조금 주었어요. 물을 준 까닭은 무엇일까요?','🪴',['흙이 말라서','꽃이 시들어서','햇빛이 없어서','화분이 깨져서'],'흙이 말라서','글에서 물을 주기 전에 흙이 말랐다고 설명해요.','행동 앞의 문장을 찾아요.'],
 [3,'meaning','‘조심스럽게 컵을 옮겼다.’ 조심스럽게의 뜻에 가까운 것은?','',['떨어뜨리지 않도록 살피며','아주 빨리 달리며','큰 소리로 외치며','무거운 물건만 들며'],'떨어뜨리지 않도록 살피며','조심스럽게는 실수가 없도록 주의를 기울이는 모습이에요.','컵을 옮길 때 필요한 태도를 생각해요.'],
 [3,'fact','준이는 빨간 우산을 가져갔어요. 비가 그치자 우산을 접었어요. 우산의 색은?','',['초록색','빨간색','노란색','파란색'],'빨간색','첫 문장에서 빨간 우산이라고 했어요.','색을 나타내는 단어를 찾아요.'],
 [3,'sequence','친구는 씨앗을 심고 흙을 덮었어요. 마지막에 물을 주었어요. 두 번째에 한 일은?','',['물을 주었어요','씨앗을 꺼냈어요','흙을 덮었어요','열매를 땄어요'],'흙을 덮었어요','심기, 덮기, 물 주기 순서예요.','행동을 순서대로 세어요.'],
 [3,'cause','비가 올 것 같아 하늘이가 빨래를 집 안으로 가져왔어요. 왜 가져왔을까요?','',['빨래가 비에 젖지 않도록','빨래의 색을 바꾸려고','빨래가 더 잘 보이도록','빨래를 잃어버려서'],'빨래가 비에 젖지 않도록','비가 오면 바깥 빨래가 젖을 수 있기 때문이에요.','비와 빨래의 관계를 생각해요.'],
 [3,'meaning','“도서관에서 책을 빌렸다.”에서 빌리다의 뜻은?','📚',['나중에 돌려주기로 하고 사용하다','자기 책을 다른 곳에 팔기','책을 버리기','책을 직접 만들기'],'나중에 돌려주기로 하고 사용하다','빌린 물건은 약속한 때에 돌려줘요.','내 물건인지 남의 물건인지 생각해요.'],
 [4,'inference','다은이는 약속 장소에 가는 데 20분이 걸린다는 것을 알아냈어요. 약속은 3시예요. 3시 전에 도착하려면 어떤 정보가 더 필요할까요?','',['지금 출발할 수 있는 시각','신발의 색깔','가방 안의 책 제목','친구의 이름 글자 수'],'지금 출발할 수 있는 시각','출발 시각과 이동 시간을 합쳐 도착 시각을 판단할 수 있어요.','시간을 결정하는 조건을 찾으세요.'],
 [4,'summary','학교 화단의 물이 금방 마르는 이유를 알아보았어요. 햇빛을 많이 받는 곳은 흙이 더 빨리 말랐어요. 그늘은 물이 조금 더 오래 남았어요. 글의 중심 내용은?','',['햇빛이 흙의 물 마름에 미치는 영향','화단에 꽃을 심는 순서','꽃의 이름을 구별하는 방법','그늘에서 책을 읽는 방법'],'햇빛이 흙의 물 마름에 미치는 영향','햇빛과 그늘에 따른 흙의 물 마름을 비교한 글이에요.','두 곳을 비교한 공통 주제를 찾아요.'],
 [4,'evidence','수아는 두 컵에 같은 양의 물을 담았어요. 한 컵은 따뜻한 곳에, 다른 컵은 차가운 곳에 두었어요. 공정하게 비교하려고 같게 한 것은?','',['처음 담은 물의 양','두 컵의 주변 온도','컵을 놓은 장소','물을 둔 이유'],'처음 담은 물의 양','처음 물의 양을 같게 해야 장소 조건의 차이를 살펴볼 수 있어요.','글에서 ‘같은’이라는 말이 붙은 대상을 찾아요.'],
 [4,'inference','정원에서 새를 관찰하던 두 친구가 기록했어요. 민호는 새가 나무에 앉았다고 했고, 지윤은 새가 날아갔다고 했어요. 두 기록 모두 맞을 수 있는 이유는?','',['서로 다른 순간을 보았을 수 있어서','새의 색깔이 달라져서','새는 나무에 앉을 수 없어서','두 친구가 같은 이름을 써서'],'서로 다른 순간을 보았을 수 있어서','앉았다가 날아갈 수도 있어요. 관찰 시점이 다르면 두 기록이 모두 사실일 수 있어요.','시간이 지나면 어떤 변화가 가능한지 생각해요.'],
 [4,'summary','시장에는 같은 가격이라도 크기가 다른 과일이 있었어요. 가족은 먹을 사람 수와 남기지 않을 양을 생각한 다음 골랐어요. 글에서 중요한 판단 기준은?','',['필요한 양과 가격을 함께 생각하기','가장 큰 과일만 사기','가격만 보고 고르기','가족 수와 관계없이 고르기'],'필요한 양과 가격을 함께 생각하기','가격과 실제 필요한 양을 함께 고민했어요.','가족이 무엇을 먼저 생각했는지 찾으세요.'],
 [4,'evidence','책에서는 개미가 먹이를 찾으면 다른 개미가 이동하는 모습도 관찰된다고 했어요. 이 내용을 직접 확인하려면 무엇이 좋을까요?','',['먹이를 발견한 뒤 다른 개미의 이동을 관찰하기','개미의 이름을 바꾸어 부르기','개미가 없는 곳의 돌 세기','책의 표지 색을 비교하기'],'먹이를 발견한 뒤 다른 개미의 이동을 관찰하기','글에서 설명한 상황과 같은 조건의 관찰이 필요해요.','확인하려는 주제와 직접 연결된 행동을 찾아요.'],
 [4,'inference','서준이는 정답을 맞힌 뒤에도 친구에게 풀이 방법을 설명해 보았어요. 친구가 다른 방법을 알려 주자 비교해 봤어요. 서준이가 얻을 수 있는 것은?','',['문제를 이해하는 여러 방법','정답을 지우는 방법','문제를 보지 않는 습관','친구의 이름을 기억하는 방법'],'문제를 이해하는 여러 방법','설명과 비교는 왜 정답이 되는지 더 깊게 이해하는 데 도움이 돼요.','친구와 서로 방법을 비교한 점을 생각해요.']
 ];
 for(const [tier,skill,q,pic,opts,a,exp,h] of k)add('korean',tier,skill,q,pic,opts,a,exp,h);
 const en=[
 [0,'Apple','사과','배','바나나','포도'],[0,'Red','빨강','초록','파랑','노랑'],[0,'Four','4','3','5','7'],[0,'Dog','개','고양이','새','물고기'],[0,'Milk','우유','물','주스','빵'],[0,'Chair','의자','책상','문','창문'],[0,'Pencil','연필','공책','지우개','자'],
 [1,'Two books','책 두 권','책 세 권','공 두 개','공 세 개'],[1,'A yellow ball','노란 공','파란 공','노란 가방','파란 가방'],[1,'Open the window','창문을 열어요','창문을 닫아요','문을 열어요','문을 닫아요'],[1,'Three birds','새 세 마리','새 두 마리','개 세 마리','개 두 마리'],[1,'Wash your hands','손을 씻어요','발을 씻어요','이를 닦아요','머리를 빗어요'],[1,'A big cat','큰 고양이','작은 고양이','큰 개','작은 개'],[1,'Five green pencils','초록 연필 다섯 자루','초록 연필 네 자루','파란 연필 다섯 자루','파란 연필 네 자루'],
 [2,'The bag is under the desk','가방이 책상 아래에 있어요','가방이 책상 위에 있어요','책이 책상 아래에 있어요','책이 책상 위에 있어요'],[2,'I want some bread','빵을 먹고 싶어요','물을 마시고 싶어요','잠을 자고 싶어요','책을 읽고 싶어요'],[2,'Put the cup on the table','컵을 탁자 위에 놓아요','컵을 탁자 밑에 놓아요','책을 탁자 위에 놓아요','책을 탁자 밑에 놓아요'],[2,'I have two sisters','자매가 두 명 있어요','형제가 두 명 있어요','자매가 한 명 있어요','형제가 한 명 있어요'],[2,'Please close the door','문을 닫아 주세요','문을 열어 주세요','창문을 닫아 주세요','창문을 열어 주세요'],[2,'My coat is blue','내 외투는 파란색이에요','내 외투는 빨간색이에요','내 신발은 파란색이에요','내 신발은 빨간색이에요'],[2,'The bird is next to the tree','새가 나무 옆에 있어요','새가 나무 아래에 있어요','새가 상자 옆에 있어요','새가 상자 안에 있어요'],
 [3,'I like apples, but I do not like pears','사과는 좋아하고 배는 좋아하지 않아요','배는 좋아하고 사과는 좋아하지 않아요','사과와 배를 모두 좋아해요','사과와 배를 모두 좋아하지 않아요'],[3,'Take your coat because it is cold','추우니 외투를 챙겨요','더우니 외투를 벗어요','비가 와서 우산을 챙겨요','추우니 물을 마셔요'],[3,'I have a red bag and a blue hat','빨간 가방과 파란 모자가 있어요','파란 가방과 빨간 모자가 있어요','빨간 가방과 빨간 모자가 있어요','파란 가방과 파란 모자가 있어요'],[3,'First wash your hands, then eat lunch','먼저 손을 씻고 점심을 먹어요','먼저 점심을 먹고 손을 씻어요','먼저 이를 닦고 잠을 자요','먼저 잠을 자고 이를 닦아요'],[3,'She is reading a book near the window','그녀는 창문 근처에서 책을 읽어요','그녀는 문 근처에서 책을 읽어요','그녀는 창문 근처에서 노래해요','그녀는 문 근처에서 노래해요'],[3,'I cannot find my keys','열쇠를 찾을 수 없어요','열쇠를 찾았어요','가방을 찾을 수 없어요','가방을 찾았어요'],[3,'There are three cups but only two plates','컵 세 개와 접시 두 개가 있어요','컵 두 개와 접시 세 개가 있어요','컵과 접시 모두 세 개예요','컵과 접시 모두 두 개예요'],
 [4,'I wanted to play outside, but it started raining','밖에서 놀고 싶었지만 비가 오기 시작했어요','밖에서 놀고 싶었고 눈이 왔어요','안에서 자고 싶었지만 비가 왔어요','안에서 놀고 싶었고 날씨가 맑았어요'],[4,'Can you tell me where the library is?','도서관이 어디인지 알려 줄 수 있나요?','버스가 언제 오는지 알려 줄 수 있나요?','도서관이 언제 문을 닫는지 알려 줄 수 있나요?','공원이 어디인지 알려 줄 수 있나요?'],[4,'We need four cups, but there are only two','컵 네 개가 필요한데 두 개만 있어요','컵 두 개가 필요한데 네 개가 있어요','접시 네 개가 필요한데 두 개만 있어요','접시 두 개가 필요한데 네 개가 있어요'],[4,'When you finish your book, put it back on the shelf','책을 다 읽으면 책장에 돌려놓아요','책을 다 읽으면 가방에 넣어요','밥을 다 먹으면 접시를 씻어요','책을 읽기 전에 책장에 넣어요'],[4,'My sister likes swimming more than running','동생은 달리기보다 수영을 더 좋아해요','동생은 수영보다 달리기를 더 좋아해요','동생은 둘 다 싫어해요','동생은 수영과 달리기를 늘 같이 해요'],[4,'We stayed at home because the weather was bad','날씨가 나빠서 집에 있었어요','날씨가 좋아서 밖에 나갔어요','날씨가 좋아서 집에 있었어요','날씨가 나빠서 밖에 나갔어요'],[4,'If you are thirsty, there is some water in the kitchen','목이 마르면 부엌에 물이 있어요','배가 고프면 부엌에 빵이 있어요','목이 마르면 거실에 물이 있어요','배가 고프면 거실에 빵이 있어요']
 ];
 for(const [tier,audio,a,...wrong] of en)add('english',tier,'listening','영어를 듣고 뜻이 맞는 보기를 골라요.','🎧',[a,...wrong],a,audio+' · '+a,'다시 듣고 물건, 위치, 수량, 상황을 확인해요.',audio);
 for(let i=0;i<8;i++){
  const a=3+i,b=2+i%3;
  num(4,'missing-groups','공 '+(a*b)+'개를 '+b+'개씩 묶어요. 몇 묶음이 될까요?','🔵',a,'전체 '+a*b+'개를 '+b+'개씩 나누면 '+a+'묶음이에요. '+a+'×'+b+'='+a*b+'로 확인해요.','몇 번 나누어야 모두 묶이는지 생각해요.',[b,a*b,a+1]);
  add('pattern',0,'sequence','빈칸에 올 수는?',''+a+' · '+(a+b)+' · '+(a+b*2)+' · □',[String(a+b*3),String(a+b*2+1),String(a+b*2-1),String(a+b*4)].filter((x,j,arr)=>arr.indexOf(x)===j),String(a+b*3),'같은 양 '+b+'씩 늘어나요.','연속한 두 수의 차이를 찾아요.');
 }
 const extras=[
 ['shape','삼각형의 꼭짓점은 몇 개일까요?','△',['2개','3개','4개','5개'],'3개','삼각형의 변 3개가 만나 꼭짓점 3개가 생겨요.','모서리를 하나씩 세어요.'],
 ['shape','직사각형의 꼭짓점은 몇 개일까요?','▭',['3개','4개','5개','6개'],'4개','네 변이 만나는 꼭짓점은 네 개예요.','도형의 모서리를 따라가요.'],
 ['shape','정사각형과 직사각형의 공통점은?','□ ▭',['꼭짓점이 4개','꼭짓점이 3개','변이 모두 5개','모서리가 하나도 없음'],'꼭짓점이 4개','두 도형 모두 네 변, 네 꼭짓점을 가져요.','꼭짓점 수를 비교해요.'],
 ['shape','세모 하나와 네모 하나의 꼭짓점 수를 합하면?','△ □',['6개','7개','8개','9개'],'7개','세모 3개와 네모 4개의 꼭짓점을 합치면 7개예요.','각 도형을 따로 세어요.'],
 ['shape','방향을 바꾼 세모의 변 수는?','△ → ▽',['2개','3개','4개','5개'],'3개','도형을 돌려도 변이 세 개라는 성질은 그대로예요.','방향과 변의 수를 구별해요.'],
 ['shape','모양이 같은 물건을 골라요.','⚽',['공 모양 구슬','책','네모 상자','세모 자'],'공 모양 구슬','공과 구슬은 둥근 입체 모양이에요.','물건 전체의 모양을 살펴봐요.'],
 ['shape','두 네모의 꼭짓점은 모두 몇 개일까요?','□ □',['4개','6개','7개','8개'],'8개','네모는 꼭짓점이 네 개씩이에요.','한 도형의 꼭짓점을 센 뒤 더해요.'],
 ['life','우유 2개를 사는데 1개 가격이 1000원이에요. 얼마가 필요할까요?','🥛',['1000원','1500원','2000원','3000원'],'2000원','같은 가격 1000원을 두 번 더하면 2000원이에요.','한 개의 가격과 개수를 함께 생각해요.'],
 ['life','버스가 10분 뒤에 도착해요. 지금 준비할 것은?','🚌',['탈 정류장과 갈 곳 확인','다른 버스의 색 확인','책의 페이지 수 확인','오늘의 신발 이름 확인'],'탈 정류장과 갈 곳 확인','목적지와 버스 정류장을 확인해야 맞는 버스를 탈 수 있어요.','이동에 필요한 정보를 찾아요.'],
 ['life','컵에 물을 조금만 담는 이유로 알맞은 것은?','🥛',['옮길 때 넘치지 않게','컵을 더 무겁게 하려고','물을 얼리려고','컵 색을 바꾸려고'],'옮길 때 넘치지 않게','가득 담으면 움직일 때 넘칠 수 있어요.','컵을 옮기는 장면을 떠올려요.'],
 ['life','똑같이 나누려면 무엇을 확인해야 할까요?','🍎',['사람마다 받은 개수','과일의 색만','접시의 무늬','바구니의 가격만'],'사람마다 받은 개수','같은 수씩 받았는지 비교해야 공평한 나눔을 확인할 수 있어요.','어떤 조건이 같아야 할까요?'],
 ['life','공원에서 물을 마시고 빈 병이 생겼어요. 무엇이 알맞을까요?','🧴',['빈 병 분리배출하기','잔디에 두고 오기','나무 위에 올리기','바닥에 물건과 함께 던지기'],'빈 병 분리배출하기','정해진 장소에서 병을 분리배출하면 재활용에 도움이 돼요.','함께 사용하는 공원이라고 생각해요.'],
 ['life','사고 싶은 물건이 두 가지인데 돈이 부족해요. 먼저 할 일은?','💰',['가진 돈과 가격 비교','둘 다 가격 없이 주문','다른 사람 돈 사용','가격표를 가리기'],'가진 돈과 가격 비교','가진 돈과 가격을 알면 구입할 수 있는지 판단할 수 있어요.','필요한 숫자가 무엇인지 살펴봐요.'],
 ['life','친구와 읽고 싶은 책이 같아요. 한 권뿐이라면?','📚',['순서를 정해 번갈아 읽기','먼저 책을 숨기기','책을 찢어서 나누기','책을 아무도 읽지 못하게 하기'],'순서를 정해 번갈아 읽기','서로 순서를 정하면 한 권도 함께 이용할 수 있어요.','두 사람 모두 읽을 방법을 생각해요.']
 ];
 for(const [cat,q,pic,opts,a,exp,h] of extras)add(cat,0,'apply',q,pic,opts,a,exp,h);
 // Broaden each number stage before increasing it; stable append-only IDs.
 for(let i=0;i<12;i++){
  const a=4+i%6,b=1+i%3;
  num(0,'number-order','빈칸의 수는 무엇일까요?',String(a-1)+' · □ · '+String(a+1),a,'앞뒤 수 사이의 수가 '+a+'예요.','한 개씩 늘어나는 순서를 따라가요.',[a-1,a+1,a+2]);
  num(1,'take','블록 '+(a+b)+'개 중 '+b+'개를 상자에 넣었어요. 밖에는 몇 개 남았나요?','🧱',a,(a+b)+'개를 '+b+'개와 '+a+'개로 나눌 수 있어요.','상자에 넣은 만큼 빼요.',[a+b,a-1,a+1]);
  num(2,'make10','10개로 만들려면 '+a+'개에 몇 개를 더해야 할까요?','●'.repeat(a)+' □',10-a,a+'와 '+(10-a)+'를 합치면 10이에요.','10까지 몇 칸 남았는지 생각해요.',[a,10-a+1,10-a-1]);
  const x=17+i*2,y=15+i%6;
  num(3,'add-place-value','책 '+x+'권과 '+y+'권을 한 책장에 모았어요. 모두 몇 권일까요?','📚',x+y,'십의 자리 묶음과 낱개의 수를 각각 합쳐요. 낱개가 열 개면 한 묶음으로 바꿔 '+(x+y)+'권을 확인해요.','십의 자리와 일의 자리를 각각 합쳐요.',[x+y-10,x+y+10,x+y-1]);
  const n=3+i%5,per=4+i%5;
  num(4,'share','쿠키 '+n*per+'개를 '+n+'명에게 똑같이 나눠 줍니다. 한 명은 몇 개를 받나요?','🍪',per,n+'명에게 '+per+'개씩 주면 모두 '+n*per+'개예요.','모두 같은 수씩 나누었는지 곱셈으로 확인해요.',[n,n+per,per+1]);
 }
 const more=[
 [3,'fact','도서관에서 읽던 책을 다 읽었어요. 지우는 책에 붙은 번호를 확인한 뒤 같은 번호가 적힌 책장에 돌려놓았어요. 무엇을 확인했나요?','',['책에 붙은 번호','책의 가격','책 표지의 색','친구의 가방'],'책에 붙은 번호','책을 알맞은 위치에 놓기 위해 번호를 확인했어요.','첫 문장보다 두 번째 문장을 살펴봐요.'],
 [3,'cause','창가에 두었던 얼음이 점점 작아졌어요. 바람에 날아간 것이 아니라 녹아서 아래 접시에 물이 생겼어요. 접시에 물이 생긴 까닭은?','🧊',['얼음이 녹아서','접시가 색을 바꿔서','얼음이 부서져 날아가서','접시를 씻어서'],'얼음이 녹아서','고체 얼음이 녹으면 물이 될 수 있어요.','물과 얼음 사이 변화를 생각해요.'],
 [3,'sequence','수빈이는 양말을 신고 신발을 신은 뒤 가방을 들었어요. 가장 마지막 행동은 무엇인가요?','',['양말 신기','가방 들기','신발 신기','물을 마시기'],'가방 들기','양말, 신발, 가방 순서로 행동했어요.','마지막 행동을 찾으세요.'],
 [3,'meaning','두 물건을 ‘비교한다’는 말을 가장 잘 설명한 보기는?','',['서로 같은 점과 다른 점을 살펴본다','한 물건을 숨긴다','두 물건의 이름을 바꾼다','둘 다 사야 한다고 정한다'],'서로 같은 점과 다른 점을 살펴본다','비교는 둘 이상을 놓고 같은 점과 다른 점을 확인하는 일이에요.','두 물건을 나란히 두고 보는 모습이에요.'],
 [4,'summary','수아는 두 종류 화분의 흙을 손으로 만져 보았어요. 하나는 축축했고 다른 하나는 말라 있었어요. 물을 줄 때는 흙의 상태를 먼저 확인한 뒤 알맞은 양을 주기로 했어요. 글의 핵심은?','',['흙의 상태를 살핀 뒤 물을 준다','모든 화분에 반드시 같은 양의 물을 준다','화분의 색으로 물을 줄 양을 정한다','흙이 젖을 때까지 계속해서 물을 준다'],'흙의 상태를 살핀 뒤 물을 준다','물을 주기 전에 흙이 마른 정도를 살폈어요.','두 화분을 비교한 뒤 어떤 선택을 했는지 찾으세요.'],
 [4,'evidence','같은 수의 구슬을 두 봉지에 담았다고 해서 두 봉지의 무게가 꼭 같은 것은 아니에요. 구슬의 크기나 재료가 다를 수 있기 때문이에요. 실제 무게가 같은지 알고 싶다면 어떤 방법이 좋을까요?','',['저울로 두 봉지의 무게를 비교한다','봉지 색깔을 비교한다','구슬 이름을 외운다','구슬을 다른 색으로 칠한다'],'저울로 두 봉지의 무게를 비교한다','개수가 같아도 크기와 재료에 따라 무게가 다를 수 있어요.','확인할 것은 개수가 아니라 무게예요.'],
 [4,'inference','두 친구가 같은 책을 읽었어요. 한 친구는 이야기 속 동물에 관심이 많았고, 다른 친구는 주인공이 문제를 해결한 방법이 궁금했어요. 무엇을 알 수 있나요?','',['같은 글도 서로 다른 점에 관심을 가질 수 있다','같은 글은 언제나 같은 질문만 생긴다','두 친구 중 한 사람만 책을 이해했다','책을 읽으면 궁금한 점이 생기면 안 된다'],'같은 글도 서로 다른 점에 관심을 가질 수 있다','사람마다 같은 글을 읽고도 더 알고 싶은 소재가 다를 수 있어요.','두 친구의 궁금한 점을 비교해 보세요.'],
 [4,'meaning','시장에 같은 이름의 과일이 두 종류 있었어요. 하나는 크고 비싸며 다른 하나는 작고 저렴했어요. 가족은 먹을 사람 수를 먼저 생각했어요. ‘저렴하다’와 가까운 말은?','',['가격이 낮다','크기가 작다','맛이 달다','색이 옅다'],'가격이 낮다','저렴하다는 가격이 비교적 낮다는 뜻이에요.','글에서 크기와 가격을 따로 말했어요.']
 ];
 for(const [tier,skill,q,pic,opts,a,exp,h] of more)add('korean',tier,skill,q,pic,opts,a,exp,h);
 const moreEn=[
 [0,'Blue','파랑','빨강','노랑','초록'],[0,'Three','3','2','4','5'],[0,'Book','책','연필','우산','가방'],[0,'Tree','나무','꽃','돌','구름'],
 [1,'Four cups','컵 네 개','컵 세 개','접시 네 개','접시 세 개'],[1,'A green tree','초록 나무','노란 나무','초록 공','노란 공'],[1,'Pick up the pencil','연필을 집어요','연필을 놓아요','책을 집어요','책을 놓아요'],[1,'A small fish','작은 물고기','큰 물고기','작은 새','큰 새'],
 [2,'The red book is on the desk','빨간 책이 책상 위에 있어요','파란 책이 책상 위에 있어요','빨간 책이 책상 아래에 있어요','빨간 공이 책상 위에 있어요'],[2,'I need a yellow pencil','노란 연필이 필요해요','빨간 연필이 필요해요','노란 가방이 필요해요','파란 공이 필요해요'],[2,'There are five birds in the tree','나무에 새 다섯 마리가 있어요','나무에 새 네 마리가 있어요','상자에 새 다섯 마리가 있어요','나무에 개 다섯 마리가 있어요'],
 [3,'I am tired because I ran a lot','많이 뛰어서 피곤해요','책을 읽어서 피곤해요','많이 뛰어서 배고파요','눈이 와서 추워요'],[3,'I like reading books, and my friend likes drawing','나는 책 읽기를 좋아하고 친구는 그림 그리기를 좋아해요','나는 그림 그리기를 좋아하고 친구는 책 읽기를 좋아해요','나와 친구 모두 그림 그리기를 좋아해요','나와 친구 모두 책 읽기를 좋아하지 않아요'],[3,'Put the blue cup next to the red cup','파란 컵을 빨간 컵 옆에 놓아요','빨간 컵을 파란 상자 안에 놓아요','파란 컵을 빨간 컵 아래에 놓아요','노란 컵을 빨간 컵 옆에 놓아요'],
 [4,'I forgot my umbrella, so I waited inside','우산을 잊어버려서 안에서 기다렸어요','우산을 가져와서 밖에서 기다렸어요','가방을 잊어버려서 밖에서 뛰었어요','우산을 잊어버려서 친구를 불렀어요'],[4,'After you finish your homework, you can play','숙제를 끝낸 뒤에 놀 수 있어요','놀고 나서 숙제를 하지 않아도 돼요','숙제를 끝내기 전에 잠을 자요','숙제를 마치면 책을 사야 해요'],[4,'I have two books, and I want to borrow one more','책 두 권이 있고 한 권 더 빌리고 싶어요','책 한 권이 있고 두 권 더 빌리고 싶어요','책 두 권을 모두 돌려주고 싶어요','책 한 권을 잃어버렸어요']
 ];
 for(const [tier,audio,a,...wrong] of moreEn)add('english',tier,'listening','영어를 듣고 의미가 맞는 보기를 골라요.','🎧',[a,...wrong],a,audio+' · '+a,'누가 무엇을 하는지, 수량과 장소를 들어 보세요.',audio);
 return out;
}
const preschoolLadder120=buildPreschoolLadder120();
// v133: stable append-only IDs. Reading and contextual replies complement
// listening-to-meaning; they are never substituted into an existing placement bank.
function buildLanguageDiversity133(){
 const out=[];
 const add=(cat,tier,form,q,opts,a,explain,hint,audio)=>{
  if(opts.length!==4||new Set(opts).size!==4||!opts.includes(a))throw Error('language133 choices');
  const n=(out.length+tier)%4,rot=(opts.indexOf(a)-n+4)%4;
  out.push({id:'p133-'+cat+'-'+tier+'-'+out.length,category:cat,tier,skill89:'ladder120-'+form,q,picture:audio?'🎧':'',opts:opts.slice(rot).concat(opts.slice(0,rot)),answer:n,explain,hint,...(audio?{audio}:{})});
 };
 const reading=[
 [0,'영어 낱말 ‘door’의 뜻은?',['문','창문','의자','책상'],'문','door는 방에 들어가거나 나올 때 여는 문이에요.','집에서 열고 닫는 물건을 떠올려요.'],
 [0,'영어 낱말 ‘cold’의 뜻은?',['차가운','따뜻한','큰','작은'],'차가운','cold는 얼음처럼 차가운 상태를 말해요.','얼음을 만질 때의 느낌을 생각해요.'],
 [0,'‘fish’는 무엇일까요?',['물고기','새','토끼','나비'],'물고기','fish는 물속에서 헤엄치는 물고기예요.','물속에 사는 동물을 생각해요.'],
 [1,'‘two chairs’는 무엇을 뜻할까요?',['의자 두 개','의자 한 개','책상 두 개','책 두 권'],'의자 두 개','two는 두 개, chairs는 의자 여러 개를 뜻해요.','수와 물건 이름을 나누어 살펴요.'],
 [1,'‘a blue bag’에 맞는 뜻은?',['파란 가방','빨간 가방','파란 모자','초록 가방'],'파란 가방','blue는 파란색, bag은 가방이에요.','색깔과 물건을 각각 확인해요.'],
 [1,'‘big dog’와 반대되는 표현은?',['small dog','big cat','big dog','small cat'],'small dog','dog는 그대로 두고 big을 반대말 small로 바꾸어요.','동물은 바꾸지 말고 크기만 바꿔요.'],
 [2,'‘The ball is under the bed.’ 공은 어디 있나요?',['침대 아래','침대 위','침대 옆','책상 아래'],'침대 아래','under는 아래, bed는 침대예요.','장소를 나타내는 말을 찾아요.'],
 [2,'‘I have three pencils.’에 알맞은 뜻은?',['연필이 세 자루 있어요','연필이 한 자루 있어요','책이 세 권 있어요','연필 세 자루를 잃었어요'],'연필이 세 자루 있어요','have는 가지고 있다는 뜻이고 three pencils는 연필 세 자루예요.','무엇을 몇 개 가지고 있는지 읽어요.'],
 [2,'‘She is reading a book.’ 무엇을 하고 있나요?',['책을 읽어요','책을 사요','그림을 그려요','편지를 써요'],'책을 읽어요','reading은 읽고 있는 행동, book은 책이에요.','행동을 나타내는 말을 찾아요.'],
 [3,'‘I like apples, but my brother likes oranges.’ 동생이 좋아하는 것은?',['오렌지','사과','포도','바나나'],'오렌지','but 뒤에는 다른 사람이 좋아하는 것이 나와요. brother가 좋아하는 것은 oranges예요.','but 앞뒤 주인공을 구별해요.'],
 [3,'‘Tom has a red hat. He puts it on.’ Tom이 쓰는 것은?',['빨간 모자','빨간 신발','파란 모자','빨간 장갑'],'빨간 모자','it은 앞에서 이야기한 red hat을 가리켜요.','it이 가리키는 물건을 첫 문장에서 찾아요.'],
 [3,'‘We cannot go outside because it is raining.’ 밖에 못 가는 이유는?',['비가 와서','눈이 와서','길을 잃어서','너무 늦어서'],'비가 와서','because는 이유를 알려 줘요. raining은 비가 오는 상태예요.','because 뒤의 내용을 읽어요.'],
 [4,'‘Mia had five stickers. She gave two to Ben.’ Mia에게 남은 스티커는?',['3개','2개','5개','7개'],'3개','five에서 two를 주었으므로 5−2=3이에요.','처음 수와 준 수를 구분해요.'],
 [4,'‘Before lunch, we washed our hands. After lunch, we played.’ 가장 먼저 한 일은?',['손을 씻었어요','점심을 먹었어요','놀았어요','책을 읽었어요'],'손을 씻었어요','before는 이전, after는 이후예요. 점심 전에 손을 씻었어요.','before와 after로 순서를 정리해요.'],
 [4,'‘Nora wants to draw, but her pencil is broken.’ Nora에게 필요한 물건은?',['쓸 수 있는 연필','새 신발','물 한 컵','우산'],'쓸 수 있는 연필','그림을 그리고 싶지만 연필이 부러졌으므로 쓸 연필이 필요해요.','하고 싶은 일과 못 하는 이유를 함께 읽어요.']
 ];
 for(const [t,q,o,a,e,h] of reading)add('english',t,'reading',q,o,a,e,h);
 const reply=[
 [0,'Hello!',['Hello!','Good night!','Thank you!','Sorry!'],'Hello!','Hello는 만났을 때의 인사예요. 같은 인사로 답할 수 있어요.','처음 만나는 상황을 떠올려요.'],
 [0,'Thank you!',['You’re welcome!','Good morning!','Good night!','I am here.'],'You’re welcome!','고맙다는 말에는 You’re welcome이라고 답할 수 있어요.','고맙다는 말에 어떻게 답할지 생각해요.'],
 [0,'Good night!',['Good night!','Hello!','Good afternoon!','See you at school!'],'Good night!','잠자리에 들 때 Good night이라고 인사해요.','하루 중 언제 하는 인사인지 들어요.'],
 [1,'How are you?',['I’m fine.','I’m seven.','It’s blue.','I have a dog.'],'I’m fine.','How are you는 기분이나 상태를 묻는 인사예요.','무엇을 묻는 질문인지 들어요.'],
 [1,'What color is it?',['It’s green.','It’s a ball.','It’s under the bed.','I have two.'],'It’s green.','What color는 색깔을 물어요. green은 초록색이에요.','색, 물건, 장소, 수량 중 무엇을 묻나요?'],
 [1,'How many apples do you have?',['I have three.','I like apples.','It’s red.','On the table.'],'I have three.','How many는 개수를 묻는 말이므로 숫자로 답해요.','수량을 묻는 표현을 들어요.'],
 [2,'Where is my coat?',['On the chair.','It’s blue.','I have two.','I’m cold.'],'On the chair.','Where는 장소를 물어요. On the chair는 의자 위라는 뜻이에요.','어디인지 묻는 말을 확인해요.'],
 [2,'Would you like some water?',['Yes, please.','I’m nine.','It’s a pencil.','Under the chair.'],'Yes, please.','물을 권할 때 원한다면 Yes, please로 답해요.','무언가 권하는 상황이에요.'],
 [2,'What are you doing?',['I’m drawing.','I’m eight.','It’s yellow.','In my bag.'],'I’m drawing.','What are you doing은 지금 무엇을 하는지 묻는 말이에요.','지금 하는 행동을 말하는 답을 찾아요.'],
 [3,'Can I borrow your eraser?',['Sure, here you are.','It’s raining.','I have lunch.','I’m from Korea.'],'Sure, here you are.','빌려 달라는 요청에 Sure, here you are는 그래, 여기 있어라는 답이에요.','물건을 빌릴 때 자연스러운 대답을 생각해요.'],
 [3,'Why are you wearing boots?',['Because it’s raining.','At seven o’clock.','I have two books.','They are on the desk.'],'Because it’s raining.','Why는 이유를 묻고 Because는 이유를 말할 때 써요.','이유를 설명하는 답을 찾아요.'],
 [3,'Which is bigger, a mouse or an elephant?',['An elephant.','A mouse.','It’s gray.','In the zoo.'],'An elephant.','bigger는 더 크다는 뜻이고 코끼리가 쥐보다 커요.','두 동물의 실제 크기를 비교해요.'],
 [4,'I can’t find my book. Can you help me look for it?',['Of course. Let’s look together.','I ate breakfast at seven.','The book has ten pages.','My shoes are new.'],'Of course. Let’s look together.','help me look for는 함께 찾는 일을 도와 달라는 요청이에요.','도움을 요청했을 때 상황에 맞는 답을 생각해요.'],
 [4,'We missed the bus. When is the next one?',['In ten minutes.','At the bus stop.','To the library.','By bus.'],'In ten minutes.','When은 시간을 묻고 In ten minutes는 10분 뒤라는 뜻이에요.','시간, 장소, 목적지, 이동 방법 중 무엇을 묻는지 들어요.'],
 [4,'I finished my homework. May I go outside now?',['Yes, you may.','It’s a yellow car.','I have three apples.','My school is big.'],'Yes, you may.','May I는 허락을 구하는 표현이고 Yes, you may는 허락하는 답이에요.','허락을 묻는 말인지 들어요.']
 ];
 for(const [t,audio,o,a,e,h] of reply)add('english',t,'reply','영어를 듣고 상황에 알맞게 대답해요.',o,a,e,h,audio);
 const ko=[
 ['compose','ㅁ과 ㅏ를 합하면?',['마','머','모','미'],'마','ㅁ과 ㅏ를 합치면 마예요.','모음의 방향을 비교해요.'],
 ['compose','ㄴ과 ㅗ를 합하면?',['나','노','너','누'],'노','ㄴ과 ㅗ가 만나 노가 돼요.','ㅗ가 위쪽을 향하는지 확인해요.'],
 ['sound','‘모’와 첫소리가 같은 글자는?',['마','소','고','노'],'마','모와 마는 첫소리 ㅁ이 같고 모음이 달라요.','첫소리 자음을 찾아요.'],
 ['sound','‘가’와 모음이 같은 글자는?',['나','고','구','기'],'나','가와 나는 모음 ㅏ가 같아요.','자음과 모음을 따로 살펴요.']
 ];
 for(const [f,q,o,a,e,h] of ko)add('korean',0,f,q,o,a,e,h);
 return out;
}
const preschoolLanguage133=buildLanguageDiversity133();
// v134: two additional independent practice items per reading/reply tier.
function buildLanguagePractice134(){
 const out=[];
 const add=(t,f,q,o,a,e,h,audio)=>{if(o.length!==4||new Set(o).size!==4||!o.includes(a))throw Error('language134 options');const n=(t+out.length)%4,rot=(o.indexOf(a)-n+4)%4;out.push({id:'p134-english-daily-'+t+'-'+out.length,category:'english',tier:t,skill89:'ladder120-'+f,q,picture:audio?'🎧':'',opts:o.slice(rot).concat(o.slice(0,rot)),answer:n,explain:e,hint:h,...(audio?{audio}:{})})};
 const reading=[
 [0,'‘sun’의 뜻은?',['해','달','별','구름'],'해','sun은 낮에 밝게 빛나는 해예요.','낮에 하늘을 밝히는 것을 생각해요.'],
 [0,'‘shoe’의 뜻은?',['신발','모자','양말','장갑'],'신발','shoe는 발에 신는 신발이에요.','몸의 어느 곳에 사용하는 물건인지 생각해요.'],
 [1,'‘four bananas’의 뜻은?',['바나나 네 개','바나나 세 개','사과 네 개','귤 네 개'],'바나나 네 개','four는 네 개, bananas는 바나나 여러 개예요.','숫자와 물건 이름을 함께 읽어요.'],
 [1,'‘a yellow flower’는 무엇일까요?',['노란 꽃','빨간 꽃','노란 나뭇잎','노란 공'],'노란 꽃','yellow는 노란색, flower는 꽃이에요.','색과 물건을 따로 확인해요.'],
 [2,'‘The keys are in the bag.’ 열쇠는 어디 있나요?',['가방 안','가방 위','상자 안','문 아래'],'가방 안','in은 안에, bag은 가방이라는 뜻이에요.','장소를 나타내는 두 낱말을 찾아요.'],
 [2,'‘He is cleaning the table.’ 무엇을 하고 있나요?',['탁자를 닦아요','탁자를 옮겨요','의자를 닦아요','그림을 그려요'],'탁자를 닦아요','cleaning은 깨끗하게 하는 행동이고 table은 탁자예요.','어떤 행동을 어떤 물건에 하는지 읽어요.'],
 [3,'‘The ice was cold. It melted in the sun.’ It이 가리키는 것은?',['얼음','해','바람','컵'],'얼음','It은 앞의 the ice를 가리켜요. 얼음이 햇볕에 녹았어요.','앞 문장에서 말한 물건을 찾아요.'],
 [3,'‘I wanted to swim, but the pool was closed.’ 왜 수영하지 못했나요?',['수영장이 문을 닫아서','물이 너무 깊어서','수영복을 잃어버려서','친구가 오지 않아서'],'수영장이 문을 닫아서','but 뒤의 pool was closed가 수영하지 못한 까닭이에요.','but 뒤의 내용을 읽어요.'],
 [4,'‘After breakfast, Min packed her bag. Then she walked to school.’ 가방을 챙긴 때는?',['아침 식사 후, 학교에 가기 전','학교에서 돌아온 뒤','아침 식사 전','학교에 도착한 뒤'],'아침 식사 후, 학교에 가기 전','after와 then은 일이 일어난 순서를 알려 줘요.','아침 식사, 가방, 걸어가기 순서로 정리해요.'],
 [4,'‘The plant had dry soil. Joon watered it. The next day, its leaves looked less droopy.’ 물을 준 까닭은?',['흙이 말라서','잎이 너무 커서','화분을 바꾸려고','꽃을 따려고'],'흙이 말라서','dry soil은 마른 흙이라는 뜻이고, 다음 문장에서 물을 주었다고 해요.','행동 이전에 나타난 변화를 찾아요.']
 ];
 for(const [t,q,o,a,e,h] of reading)add(t,'reading',q,o,a,e,h);
 const reply=[
 [0,'Bye!',['Bye!','Thank you!','Sorry!','Good morning!'],'Bye!','헤어질 때 Bye로 인사하고 같은 말로 답할 수 있어요.','만나는 인사인지 헤어지는 인사인지 들어요.'],
 [0,'I’m sorry.',['That’s okay.','Good night!','Thank you!','Hello!'],'That’s okay.','미안하다는 말에 괜찮다고 답할 수 있어요.','사과를 들었을 때 하는 말을 생각해요.'],
 [1,'How old are you?',['I’m five.','I’m happy.','It’s red.','I like cats.'],'I’m five.','How old는 나이를 물어요.','나이와 기분을 구별해요.'],
 [1,'What is this?',['It’s a pencil.','It’s under the chair.','I’m good.','At five.'],'It’s a pencil.','What is this는 물건의 이름을 물어요.','이름, 장소, 시간 중 무엇을 묻는지 들어요.'],
 [2,'May I sit here?',['Yes, you may.','It’s green.','I have three.','I am hungry.'],'Yes, you may.','자리에 앉아도 되는지 허락을 구했어요.','허락에 답하는 표현을 찾아요.'],
 [2,'What time is it?',['It’s two o’clock.','It’s a clock.','In the kitchen.','I have one.'],'It’s two o’clock.','What time은 시각을 묻는 질문이에요.','시간을 말하는 답을 찾아요.'],
 [3,'Can you open the window, please?',['Sure, I can.','It’s a window.','I’m seven.','It is on the shelf.'],'Sure, I can.','창문을 열어 달라는 부탁이므로 가능하다고 대답하는 것이 자연스러워요.','무언가를 부탁하는 문장인지 들어요.'],
 [3,'Which do you want, tea or juice?',['Juice, please.','At the shop.','It’s eight o’clock.','Because I’m tired.'],'Juice, please.','Which는 두 가지 중 무엇을 원하는지 물어요.','제시된 두 가지를 확인해요.'],
 [4,'I have a test tomorrow, but I forgot my book. What can I do?',['Ask to borrow a book.','It is on Monday.','I like orange juice.','The book has ten pages.'],'Ask to borrow a book.','책을 잊었으므로 빌리는 방법을 제안하는 것이 적절해요.','필요한 물건과 해결 방법을 생각해요.'],
 [4,'The library is closed today. When can we come back?',['Tomorrow morning.','By train.','For two children.','On the bookshelf.'],'Tomorrow morning.','When은 시간을 묻고 Tomorrow morning은 내일 아침을 뜻해요.','시간이나 다른 정보를 묻는지 들어요.']
 ];
 for(const [t,audio,o,a,e,h] of reply)add(t,'reply','영어를 듣고 상황에 알맞게 대답해요.',o,a,e,h,audio);
 return out;
}
const preschoolLanguage134=buildLanguagePractice134();
const ladderGroups120=(cat,tier)=>preschoolLadder120.concat(preschoolLanguage133,preschoolLanguage134,preHangul93).filter(q=>q.category===cat&&q.tier===tier);
const ladderPlacement120=['number','english','korean'].flatMap(cat=>[0,1,2,3,4].flatMap(t=>ladderGroups120(cat,t).slice(0,3).map(q=>({...q,skill:cat}))));
function ladderPick120(p,cat,level,day,pending=[],used=[]){
 const formWise=cat==='english'&&p.preschoolPlacement85?.version>=5,pool=formWise?englishForms134.flatMap(f=>ladderGroups120('english',preEnglishFormLevel134(p,f,day)).slice(3).filter(q=>englishForm134(q)===f)):ladderGroups120(cat,['number','english','korean'].includes(cat)?level:0).slice(['number','english','korean'].includes(cat)?3:0),last=englishLast87(p,day,{...p.preschoolVariantExposure89});
 for(const sd of pending)if(sd.day===day)for(const id of sd.ids)last[id]=day;
 const available=pool.filter(q=>!used.includes(q.id)),offset=((preschoolEpoch(day)%available.length)+available.length)%available.length;
 const counts={};for(const e of p.preschoolAdaptive86?.evidence||[]){const q=preschoolLookup89(e.id);if(e.category===cat&&(formWise||q?.tier===level)&&e.day<day&&preschoolEpoch(day)-preschoolEpoch(e.day)<=21)counts[q.skill89]=(counts[q.skill89]||0)+1}const formsSeen={};if(formWise)for(const [id,when] of Object.entries(p.preschoolVariantExposure89||{})){const f=englishForm134(preschoolLookup89(id));if(f&&when<=day&&preschoolEpoch(day)-preschoolEpoch(when)<=21)formsSeen[f]=(formsSeen[f]||0)+1}const rotated=available.slice(offset).concat(available.slice(0,offset)),novel=rotated.filter(q=>!last[q.id]),fresh=novel.length?novel:rotated.filter(q=>!rotationRecent78(last[q.id],day));const ordered=(fresh.length?fresh:rotated).sort((a,b)=>(formWise&&fresh.length?(formsSeen[englishForm134(a)]||0)-(formsSeen[englishForm134(b)]||0):0)||(last[a.id]||'').localeCompare(last[b.id]||'')||(counts[a.skill89]||0)-(counts[b.skill89]||0));
 const q=ordered[0]; return {id:q.id,repeat:!!last[q.id]};
}

// v129: number stories and different reasoning forms; append-only question IDs.
// No new default asks a child simply to pick the left or right side.
function buildNumberReasoning129(){
 const out=[],add=(tier,form,index,q,picture,value,explain,hint,wrong=[])=>{
  const nums=[value,...wrong,value-1,value+1,value+2,value+3].filter((n,i,a)=>Number.isInteger(n)&&n>=0&&a.indexOf(n)===i).slice(0,4),pos=(tier*3+index+out.length)%4,rot=(4-pos)%4;
  const opts=nums.slice(rot).concat(nums.slice(0,rot)).map(String);
  out.push({id:'p129-number-'+tier+'-'+form+'-'+index,category:'number',tier,skill89:'ladder120-'+form,q,picture,opts,answer:pos,explain,hint});
 };
 const art=(n,ico='🔵')=>Array(n).fill(ico).join(' ');
 for(let i=0;i<6;i++){
  const a=3+i,b=1+i%3,c=4+i;
  add(0,'count',i,'동물 친구들에게 먹이를 하나씩 주려고 해요. 먹이는 모두 몇 개일까요?',art(a,'🥕'),a,'먹이를 하나씩 짚어 세면 '+a+'개예요.','한 번 센 먹이는 다시 세지 않아요.');
  add(0,'number-order',i,'책의 번호가 하나씩 커져요. 빈칸에 들어갈 수는?',(a-1)+' · □ · '+(a+1),a,(a-1)+' 다음 수는 '+a+', 그 다음은 '+(a+1)+'예요.','앞 수보다 1 큰 수를 생각해요.');
  add(0,'equalize',i,'친구 '+c+'명에게 컵을 하나씩 주려 해요. 컵이 '+(c-b)+'개라면 몇 개 더 필요할까요?',art(c,'👤')+' / '+art(c-b,'🥤'),b,(c-b)+'개에 '+b+'개를 더 놓으면 친구 수와 같아져요.','친구 한 명마다 컵을 하나씩 짝지어 봐요.',[c,c-b]);
  add(0,'combine',i,'바구니에 사과 '+a+'개가 있어요. '+b+'개를 더 담으면 모두 몇 개일까요?',art(a,'🍎')+' + '+art(b,'🍎'),a+b,a+'개부터 '+b+'개를 이어 세면 '+(a+b)+'개예요.','이미 있는 사과에 더 담는 만큼 세어요.',[a,b]);
  add(1,'take',i,'가방에 색연필 '+(a+b+2)+'자루가 있었는데 '+b+'자루를 친구에게 빌려줬어요. 몇 자루 남았나요?','✏️',a+2,(a+b+2)+'자루를 빌려준 '+b+'자루와 남은 '+(a+2)+'자루로 나눌 수 있어요.','처음 수에서 나간 만큼 빼요.',[a+b+2,b]);
  add(1,'compare',i,'지우는 블록 '+(c+b)+'개, 민수는 '+c+'개로 만들었어요. 지우가 몇 개 더 사용했나요?','🧱',b,(c+b)+'개와 '+c+'개의 같은 수를 짝지으면 '+b+'개가 남아요.','두 사람의 수가 얼마나 다른지 생각해요.',[c,c+b]);
  add(1,'missing',i,'접시에 과자 '+a+'개가 있어요. 모두 '+(a+b+3)+'개가 되려면 몇 개를 더 준비해야 하나요?','🍪',b+3,a+'개에 '+(b+3)+'개를 더하면 '+(a+b+3)+'개가 돼요.','전체가 될 수와 지금 있는 수를 비교해요.',[a,a+b+3]);
  add(1,'equalize',i,'친구 두 명이 가진 구슬 수가 달라요. 첫째 친구는 '+a+'개, 둘째 친구는 '+(a+b)+'개예요. 적게 가진 친구에게 몇 개 더 주면 같아질까요?','🔵',b,a+'개에 '+b+'개를 더하면 '+(a+b)+'개로 같아져요.','두 수의 차이를 구해요.',[a,a+b]);
  add(2,'make10',i,'공을 열 개씩 상자에 담고 싶어요. '+a+'개를 담았으면 몇 개 더 넣어야 할까요?','📦 '+art(a),10-a,a+'와 '+(10-a)+'을 합치면 10이 돼요.','10을 만들 수 있는 두 수를 생각해요.',[a,10]);
  add(2,'missing',i,'열쇠고리 '+(12+i)+'개를 만들었는데 몇 개를 선물하고 '+a+'개가 남았어요. 몇 개를 선물했나요?','🎁',12+i-a,(12+i)+'개를 선물한 수와 남은 '+a+'개로 나눠요.','남은 수에서 처음 수까지 거꾸로 생각해요.',[a,12+i]);
  add(2,'two-step',i,'장난감 '+(a+2)+'개를 정리하다 '+b+'개를 더 찾고 2개를 친구에게 주었어요. 지금 몇 개 있나요?','🧸',a+b,(a+2)+'+'+b+'−2 = '+(a+b)+'예요.','늘어난 일과 줄어든 일을 차례대로 생각해요.',[a+b+2,a]);
  add(2,'compare',i,'한 반은 책 '+(12+i)+'권, 다른 반은 '+(a+1)+'권을 도서관에서 빌렸어요. 빌린 책의 차이는 몇 권인가요?','📚',12+i-(a+1),(12+i)+'권에서 '+(a+1)+'권을 빼면 차이가 나와요.','더 큰 수에서 작은 수를 빼요.',[12+i,a+1]);
  const x=24+i*3,y=17+i;
  add(3,'place-value',i,'10개 묶음 '+(2+i%3)+'개와 낱개 '+a+'개가 있어요. 모두 몇 개일까요?','▰'.repeat(2+i%3)+'  '+art(a),10*(2+i%3)+a,'열 개 묶음의 수와 낱개의 수를 합쳐요.','묶음마다 열 개임을 생각해요.',[2+i%3+a,10*(2+i%3)]);
  add(3,'add-place-value',i,'두 책장에 각각 '+x+'권과 '+y+'권이 있어요. 모두 몇 권인가요?','📚',x+y,'십의 자리와 일의 자리를 각각 묶어 합치면 '+(x+y)+'권이에요.','낱개가 열 개가 되면 새 묶음을 만들어요.',[x-y,x+y-10]);
  add(3,'take-place',i,'만들어 둔 카드 '+x+'장 중 '+y+'장을 나눠 줬어요. 몇 장 남았나요?','🃏',x-y,'처음 수를 나눠 준 수와 남은 수로 나누면 '+(x-y)+'장이에요.','낱개가 모자라면 십의 자리 한 묶음을 풀어요.',[x+y,x-y+10]);
  add(3,'compare',i,'어제는 상자 '+x+'개, 오늘은 '+y+'개를 정리했어요. 두 날의 수는 몇 개 차이인가요?','📦',x-y,'두 날의 공통 수를 맞춘 뒤 남은 수가 차이예요.','더 큰 수에서 작은 수를 빼요.',[x,y]);
  const packs=3+i%4,each=2+i%5;
  add(4,'equal-groups',i,'접시 '+packs+'개마다 귤을 '+each+'개씩 놓으려면 귤이 모두 몇 개 필요할까요?','🍊',packs*each,'같은 수 '+each+'를 '+packs+'번 더하면 '+(packs*each)+'개예요.','접시 수와 한 접시의 개수를 구별해요.',[packs+each,packs*each+each]);
  add(4,'share',i,'과자 '+packs*each+'개를 '+packs+'명에게 모두 똑같이 나눠 주어요. 한 명당 몇 개 받을까요?','🍪',each,packs+'명에게 '+each+'개씩 주면 모두 '+(packs*each)+'개예요.','한 사람씩 번갈아 나눠 보세요.',[packs+each,packs*each]);
  add(4,'two-step',i,'연필을 한 봉지에 '+each+'자루씩 '+packs+'봉지 넣고 '+b+'자루를 따로 준비했어요. 모두 몇 자루인가요?','✏️',packs*each+b,packs+'묶음의 수를 먼저 구한 뒤 따로 둔 '+b+'자루를 더해요.','묶음과 낱개를 따로 생각해요.',[packs*each,packs+each+b]);
  add(4,'remainder',i,'공 '+(packs*each+1)+'개를 '+each+'개씩 상자에 넣었어요. 상자에 꽉 채우고 남은 공은 몇 개인가요?','📦',1,packs+'상자에는 '+(packs*each)+'개가 들어가고 1개가 남아요.','같은 수씩 묶고 남은 것을 세어요.',[each,packs]);
 }
 return out;
}
const preschoolNumber129=buildNumberReasoning129(),number129Ids=new Set(preschoolNumber129.map(q=>q.id));
const preschoolAll84=preschoolLegacy89.concat(preVariants89,preHangul93,preschoolLadder120,preschoolNumber129,preschoolLanguage133,preschoolLanguage134);
function numberRotation129(rotation,p,day,mode,pending=[]){
 if(!rotation.ids.some(id=>preschoolLookup89(id)?.category==='number'))return rotation;
 const ids=rotation.ids.slice(),reviewIds=rotation.reviewIds.slice(),usedForms=new Set();let similar89=rotation.similar89||0;
 const base=preschoolActive()?preLevel86(p,'number',day):playgroundEvidence128(p,day).number.stage,
  tier=preschoolIsChallenge84(mode)?Math.min(4,base+1):base;
 const last={...p.preschoolVariantExposure89,...p.preschoolExposure78?.last,...p.preschoolChallengeExposure84},pendingIds=new Set(pending.filter(x=>x.day===day).flatMap(x=>x.ids||[]));
 const skill=q=>String(preVariantSkill89(q)||'').replace(/^ladder120-/,'');
 const recent=new Map();for(const [id,d] of Object.entries(last))if(d<=day&&preschoolEpoch(day)-preschoolEpoch(d)<=14){const q=preschoolLookup89(id);if(q?.category==='number')recent.set(skill(q),(recent.get(skill(q))||0)+1)}
 for(const id of pendingIds){const q=preschoolLookup89(id);if(q?.category==='number')recent.set(skill(q),(recent.get(skill(q))||0)+1)}
 const wrong=(p.preschoolAdaptive86?.evidence||[]).filter(e=>e.category==='number'&&e.day<day&&preschoolEpoch(day)-preschoolEpoch(e.day)<=3).sort((a,b)=>b.day.localeCompare(a.day))[0];
 const weak=wrong?.ok===false?skill(preschoolLookup89(wrong.id)):null;
 for(const [i,old] of rotation.ids.entries()){
  if(preschoolLookup89(old)?.category!=='number')continue;
  const all=preschoolNumber129.filter(q=>q.tier===tier&&!ids.includes(q.id)),unseen=all.filter(q=>!last[q.id]&&!pendingIds.has(q.id)),different=unseen.filter(q=>!usedForms.has(skill(q))),fallback=all.filter(q=>!pendingIds.has(q.id)&&!usedForms.has(skill(q)));
  let pool=different.length?different:unseen.length?unseen:fallback.length?fallback:all;if(!pool.length)continue;const notRecent=pool.filter(q=>!rotationRecent78(last[q.id],day)&&!pendingIds.has(q.id));if(notRecent.length)pool=notRecent;
  const target=weak&&!usedForms.has(weak)?pool.filter(q=>skill(q)===weak):[];
  if(target.length)pool=target;
  pool.sort((a,b)=>(recent.get(skill(a))||0)-(recent.get(skill(b))||0)||(last[a.id]||'').localeCompare(last[b.id]||'')||hash(day+a.id)-hash(day+b.id)||a.id.localeCompare(b.id));
  const q=pool[0],form=skill(q);ids[i]=q.id;usedForms.add(form);recent.set(form,(recent.get(form)||0)+1);const j=reviewIds.indexOf(old);if(j>=0)reviewIds.splice(j,1);if(last[q.id]||pendingIds.has(q.id))reviewIds.push(q.id);similar89&=~(1<<i);if(target.length)similar89|=1<<i;
 }
 return {ids,reviewIds,...(similar89?{similar89}:{})}
}

const preLookup89=new Map(preschoolAll84.map(q=>[q.id,q]));
function preschoolLookup89(id){return preLookup89.get(id)}
function preTierBank87(challenge){return (challenge?preschoolChallenge84:preschoolBank2).concat(preschoolEnglish87.filter(q=>q.tier===(challenge?'challenge':'base')))}
function validEnglishExposure87(x){return x===undefined||!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([id,d])=>preschoolEnglish87.some(q=>q.id===id)&&typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d))}
function englishKey87(q){return String(q?.audio||'').toLowerCase().replace(/[^a-z ]/g,'').trim()}
function englishLast87(p,day,last){const all={...p.preschoolExposure78?.last,...p.preschoolChallengeExposure84,...p.preschoolEnglishExposure87,...p.preschoolVariantExposure89,...last},keys={};for(const q of preschoolAll84.filter(q=>q.category==='english'&&q.audio))if(all[q.id]&&all[q.id]<=day){const k=englishKey87(q);if(!keys[k]||keys[k]<all[q.id])keys[k]=all[q.id]}const d=p.preschoolPlacement85;if(d?.day&&d.day<=day)for(const q of placementBank93(d.version).filter(q=>q.audio&&q.skill==='english')){const k=englishKey87(q);if(!keys[k]||keys[k]<d.day)keys[k]=d.day}for(const q of preschoolAll84.filter(q=>q.category==='english'&&q.audio)){const k=englishKey87(q);if(keys[k]&&(!all[q.id]||all[q.id]<keys[k]))all[q.id]=keys[k]}return all}

const preschoolCategories={
 number:['🔢','숫자 그림 놀이','하나씩 손가락으로 짚으며 세어 봐요.'],
 shape:['🔺','모양·색깔 놀이','모양, 크기, 색깔을 천천히 비교해 봐요.'],
 korean:['🔤','한글 그림 카드','말을 천천히 소리 내고 글자를 찾아봐요.'],
 english:['🎧','영어 그림 카드','영어를 다시 듣고 그림과 연결해 봐요.'],
 pattern:['🧩','그림 규칙 놀이','앞에서부터 같은 순서가 반복되는지 살펴봐요.'],
 life:['🌱','생활 탐험 놀이','우리 생활에서 어떻게 하면 좋을지 생각해 봐요.']
};
const preschoolModes=['daily',...Object.keys(preschoolCategories)];
const preschoolChallengeModes84=preschoolModes.map(m=>'challenge-'+m);
const preschoolAllModes84=preschoolModes.concat(preschoolChallengeModes84,['matched-daily']);
const preschoolBase84=m=>m.replace(/^(?:challenge|matched)-/,'');
const preschoolIsChallenge84=m=>preschoolChallengeModes84.includes(m);
function validPreschoolChallengeExposure84(x){return x===undefined||!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([id,d])=>preschoolChallenge84.some(q=>q.id===id)&&typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d))}
function preschoolChallengeRotation84(day,profileId,mode,profile,pending=[]){const base=preschoolIds(day,profileId,preschoolBase84(mode)),last={...(profile.preschoolChallengeExposure84||{})};for(const s of pending)if(s.day===day)for(const id of s.ids)last[id]=day;Object.assign(last,englishLast87(profile,day,last));const ids=[],reviewIds=[];for(const b of base){const cat=preschoolBank2.find(q=>q.id===b).category;const pool=(cat==='english'?preTierBank87(true):preschoolChallenge84).filter(q=>q.category===cat).map(q=>q.id),offset=((preschoolEpoch(day)%pool.length)+pool.length)%pool.length;const order=pool.slice(offset).concat(pool.slice(0,offset)).filter(x=>!ids.includes(x));order.sort((a,b)=>(last[a]||'').localeCompare(last[b]||''));const id=order[0];ids.push(id);if(last[id])reviewIds.push(id)}return {ids,reviewIds}}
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
 return '<p>최근 '+days+'일 · '+from+' ~ '+end+'</p><button onclick="parentDashboard(7)">최근 7일</button><button onclick="parentDashboard(30)">최근 30일</button><div class="metrics"><article>일일 놀이<strong>'+r.daily+'일</strong></article><article>자유 놀이<strong>'+r.free+'일</strong></article></div><h3>실제로 답을 골라 본 영역</h3><div class="pre-report">'+r.areas.map(a=>'<article><strong>'+preschoolCategories[a.category][0]+' '+preschoolCategories[a.category][1]+'</strong><p>일일 '+a.daily+'일 · 자유 '+a.free+'일</p></article>').join('')+'</div>'+preschoolPlacementSummary85(state)+preAdaptiveSummary86(state,end)+'<button onclick="learningCalendar88()">📅 일자별 학습 달력</button>'+familyTalk86(-1,end)+(r.legacy?'<p>이전 형식 참여 '+r.legacy+'일은 영역 정보가 없어 일수에만 포함합니다.</p>':'')+'<p class="muted">완료한 놀이에서 보기 선택에 참여한 날을 집계합니다. 건너뛰기만 한 영역은 제외하며, 정답률이나 능력 등급은 기록하지 않습니다.</p>'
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
 let last={...preschoolExposureMap78(profile,profileId,day).last};
 for(const session of pending)if(session?.day===day)for(const id of session.ids||[])last[id]=day;
 last=englishLast87(profile,day,last);const base=preschoolIds(day,profileId,mode),ids=[],reviewIds=[];
 for(const baseId of base){
  const q=preschoolBank2.find(x=>x.id===baseId),pool=(q.category==='english'?preTierBank87(false):preschoolBank2).filter(x=>x.category===q.category).map(x=>x.id),offset=q.category==='english'?((preschoolEpoch(day)+ids.length)%pool.length+pool.length)%pool.length:pool.indexOf(baseId);
  const order=pool.slice(offset).concat(pool.slice(0,offset)).filter(id=>!ids.includes(id));
  // A recent item is eligible only when the remaining age-appropriate pool
  // is exhausted. Oldest exposure wins, with the original date pattern tie.
  order.sort((a,b)=>(last[a]||'').localeCompare(last[b]||''));
  const id=order[0];ids.push(id);if(last[id])reviewIds.push(id)
 }
 return {ids,reviewIds}
}
function preschoolPending78(day,except){
 const rows=[];
 for(const mode of preschoolAllModes84)if(mode!==except)try{
  const raw=localStorage.getItem(draftStorageKey(activeProfile,preschoolProgressKey(day,mode))),p=JSON.parse(JSON.parse(raw||'null')?.progress||'null');
  if(validPreschoolSession(p,day,mode))rows.push(p)
 }catch{}
 return rows
}

// v144: shared, read-only recommendation basis. Past partial checkpoints
// reserve only shown prompts and include only genuinely submitted independent
// answers. No completion, reward or past snapshot is synthesized.
function preschoolPromptKey144(q){
 if(!q)return '';
 return JSON.stringify([q.category,String(q.q||'').trim(),String(q.audio||'').trim().toLowerCase(),String(q.picture||'').trim(),q.opts?.[q.answer]||'']);
}
function preschoolRotationBasis144(profile,profileId,day,read=readDraft){
 if(!['primary','secondary'].includes(profileId))return profile;
 const base=preschoolExposureMap78(profile,profileId,day),last={};
 const note=(id,d)=>{if(preschoolLookup89(id)&&typeof d==='string'&&d<=day&&(last[id]||'')<d)last[id]=d};
 for(const lane of [base.last,profile.preschoolChallengeExposure84,profile.preschoolEnglishExposure87,profile.preschoolVariantExposure89])for(const [id,d] of Object.entries(lane||{}))note(id,d);
 for(const [d,modes] of Object.entries(profile.preschoolDaily88||{}))if(d<day)for(const row of Object.values(modes||{}))for(const id of row.ids||[])note(id,d);
 const candidates=[];
 if(typeof localStorage.length==='number'&&typeof localStorage.key==='function'){
  const prefix='learning-draft-v1:'+profileId+':';
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k?.startsWith(prefix))continue;
   try{const m=/^preschool-play-v2:(\d{4}-\d{2}-\d{2}):([a-z-]+)$/.exec(decodeURIComponent(k.slice(prefix.length)));if(m)candidates.push([m[1],m[2]])}catch{}
  }
 }else for(let delta=1;delta<=21;delta++){const d=new Date(Date.parse(day+'T00:00:00Z')-delta*86400000).toISOString().slice(0,10);for(const mode of preschoolAllModes84)candidates.push([d,mode])}
 let adaptive=profile.preschoolAdaptive86;
 for(const [d,mode] of candidates.sort((a,b)=>a[0].localeCompare(b[0])||a[1].localeCompare(b[1]))){
  if(d>=day||preschoolEpoch(day)-preschoolEpoch(d)>21||!preschoolAllModes84.includes(mode)||profile.preschoolDaily88?.[d]?.[mode])continue;
  let checkpoint;try{checkpoint=JSON.parse(read(profileId,preschoolProgressKey(d,mode))?.progress||'null')}catch{continue}
  if(!validPreschoolSession(checkpoint,d,mode))continue;
  for(const id of checkpoint.ids.slice(0,checkpoint.index+1))note(id,d);
  if(checkpoint.interacted&&checkpoint.first86&&(!profile.preschoolPlacement85?.day||d>profile.preschoolPlacement85.day)){
   const submitted={};for(const id of checkpoint.ids.slice(0,checkpoint.index+1)){const q=preschoolLookup89(id),v=checkpoint.first86[id];if(typeof v!=='boolean'||!checkpoint.tried?.includes(id)||checkpoint.reviewIds?.includes(id)||checkpoint.cue86?.includes(id)||q?.audio&&!checkpoint.heard86?.includes(id))continue;submitted[id]=v}
   adaptive=preEvidence86({...profile,preschoolAdaptive86:adaptive},{...checkpoint,first86:submitted});
  }
 }
 const keys=new Map();for(const [id,d] of Object.entries(last)){const key=preschoolPromptKey144(preschoolLookup89(id));if(key&&d<=day&&(keys.get(key)||'')<d)keys.set(key,d)}
 for(const q of preschoolAll84){const d=keys.get(preschoolPromptKey144(q));if(d)note(q.id,d)}
 const variant={},challenge={},english={},basic={};
 const basicIds=new Set(preschoolBank2.map(q=>q.id)),challengeIds=new Set(preschoolChallenge84.map(q=>q.id)),englishIds=new Set(preschoolEnglish87.map(q=>q.id));
 for(const [id,d] of Object.entries(last)){const q=preschoolLookup89(id);if(!q)continue;if(q.skill89)variant[id]=d;if(basicIds.has(id))basic[id]=d;if(challengeIds.has(id))challenge[id]=d;if(englishIds.has(id))english[id]=d}
 return {...profile,preschoolExposure78:{...base,last:basic},preschoolVariantExposure89:variant,preschoolChallengeExposure84:challenge,preschoolEnglishExposure87:english,preschoolAdaptive86:adaptive};
}

function preschoolProgressKey(day,mode){return 'preschool-play-v2:'+day+':'+mode}
function validPreschoolSession(x,day,mode){return !!x&&x.version===2&&x.day===day&&x.mode===mode&&preschoolAllModes84.includes(mode)&&Array.isArray(x.ids)&&x.ids.length===(preschoolBase84(mode)==='daily'?5:3)&&new Set(x.ids).size===x.ids.length&&x.ids.every(id=>(mode==='matched-daily'?!!preschoolLookup89(id):(preTierBank87(preschoolIsChallenge84(mode)).some(q=>q.id===id)||((preschoolBase84(mode)==='daily'||preschoolBase84(mode)==='korean')&&preHangul93.some(q=>q.id===id))||((preschoolBase84(mode)==='daily'||preschoolBase84(mode)==='number')&&number129Ids.has(id)))))&&Number.isInteger(x.index)&&x.index>=0&&x.index<x.ids.length&&typeof x.answered==='boolean'&&typeof x.interacted==='boolean'&&(x.reviewIds===undefined||Array.isArray(x.reviewIds)&&new Set(x.reviewIds).size===x.reviewIds.length&&x.reviewIds.every(id=>x.ids.includes(id)))&&(x.tried===undefined||(Array.isArray(x.tried)&&new Set(x.tried).size===x.tried.length&&x.tried.every(id=>x.ids.slice(0,x.index+1).includes(id))))&&['heard86','cue86'].every(k=>x[k]===undefined||Array.isArray(x[k])&&new Set(x[k]).size===x[k].length&&x[k].every(id=>x.ids.slice(0,x.index+1).includes(id)))&&(x.first86===undefined||!!x.first86&&typeof x.first86==='object'&&!Array.isArray(x.first86)&&Object.entries(x.first86).every(([id,v])=>x.ids.slice(0,x.index+1).includes(id)&&[true,false,null].includes(v)))&&(x.lastChoice87===undefined||x.lastChoice87===null||Number.isInteger(x.lastChoice87)&&x.lastChoice87>=0&&x.lastChoice87<preschoolAll84.find(q=>q.id===x.ids[x.index]).opts.length||!!x.lastChoice87&&x.lastChoice87.id===x.ids[x.index]&&Number.isInteger(x.lastChoice87.i)&&x.lastChoice87.i>=0&&x.lastChoice87.i<preschoolAll84.find(q=>q.id===x.lastChoice87.id).opts.length)&&(x.done88===undefined||Array.isArray(x.done88)&&x.done88.length<=x.index+1&&x.done88.every(v=>[null,'c','a','s'].includes(v)))&&(x.replay88===undefined||typeof x.replay88==='boolean')&&(x.similar89===undefined||Number.isInteger(x.similar89)&&x.similar89>=0&&x.similar89<32)}
function readPreschoolSession(day,mode){try{const x=JSON.parse(readDraft(activeProfile,preschoolProgressKey(day,mode))?.progress||'null');return validPreschoolSession(x,day,mode)?x:null}catch{return null}}
function savePreschoolSession(x){return validPreschoolSession(x,x.day,x.mode)&&writeDraft(activeProfile,preschoolProgressKey(x.day,x.mode),{progress:JSON.stringify(x)})}
// A mixed advanced set is a recommendation, not a new age or ability ceiling.
// Prior access and saved challenge sessions remain visible; individual games
// continue to unlock by the existing per-skill rules independently.
function preschoolChallengeRecommended140(){
 const day=today();if(readPreschoolSession(day,'challenge-daily')||preReplay88(state,day,'challenge-daily')||Object.keys(state.preschoolChallengeExposure84||{}).length||Object.values(state.preschoolDaily88||{}).some(x=>!!x?.['challenge-daily']))return true;
 const e=playgroundEvidence128(state,day);return ['number','english','korean'].every(id=>playgroundBasicChallenge128(id,e));
}
function preschoolHome(){
 markMainMenu('child-home');placeAppForIntro(false);stopVoice();draftReset();current=null;preschoolSession=null;
 const ready=!!placementScore85(state.preschoolPlacement85),basicDraft=readPreschoolSession(today(),'daily'),showBasic=!ready||state.preschoolPlacement85?.version<3||!!basicDraft||!!preReplay88(state,today(),'daily'),showChallenge=preschoolChallengeRecommended140(),manual=showBasic||showChallenge?'<div class="pre-secondary93">'+(showBasic?'<button onclick="preschoolStart(\'daily\')">'+(basicDraft?'그림 놀이 이어하기':'그림 놀이 시작')+'</button>':'')+(showChallenge?'<button class="pre-challenge84" onclick="preschoolStart(\'challenge-daily\')">🚀 '+(readPreschoolSession(today(),'challenge-daily')?'도전 놀이 이어하기':'도전 놀이 시작')+'</button>':'')+'</div>':'';
 $('app').innerHTML='<span id="kids-cloud-idle-home" hidden></span><p id="kids-cloud-child-status" role="status" hidden></p><section class="preschool-intro home-pre125"><h2 class="preschool-heading100">'+chapterArt100('입학 전')+'<span>오늘의 놀이 학습</span></h2>'+((state.preschoolDays||[]).includes(today())?'<p>오늘 놀이를 마쳤어요.</p>':'')+placementHome85()+(ready&&manual?'<details class="home-other-play125" '+(readPreschoolSession(today(),'daily')||readPreschoolSession(today(),'challenge-daily')?'open':'')+'><summary>다른 놀이 선택</summary>'+manual+'</details>':manual)+'<small>하루 5문항씩, 수준에 맞춰 생각해요.</small></section>'+calendarStrip88()+familyTalk86(-1,today());refreshProfileWallet127();if(typeof kidsAutoIdleEntered==='function')kidsAutoIdleEntered()
}
function preschoolGameHub(){return sharedPlayground128()}
function preschoolStart(mode='daily'){
 if(mode==='daily'&&state.preschoolPlacement85?.version>=3&&!readPreschoolSession(today(),'daily')&&!preReplay88(state,today(),'daily'))mode='matched-daily';
 if(parentMode||holdLearning()||!playgroundBasicAllowed128(mode))return;const day=today();
 let x=readPreschoolSession(day,mode)||preReplay88(state,day,mode);if(!x){const pending=preschoolPending78(day,mode),basis=preschoolRotationBasis144(state,activeProfile,day),raw=(mode==='matched-daily'?preschoolMatchedRotation85:preschoolIsChallenge84(mode)?preschoolChallengeRotation84:preschoolRotatedIds78)(day,activeProfile,mode,basis,pending),rotation=numberRotation129(mode==='matched-daily'?raw:hangulRotation93(raw,basis,day,activeProfile,mode,pending),basis,day,mode,pending);x={version:2,day,mode,...rotation,index:0,answered:false,interacted:false,tried:[]}}
 if(!savePreschoolSession(x)){alert('놀이 임시 저장을 확인해 주세요.');return}
 preschoolSession=x;placeAppForIntro(false);preschoolShow()
}
function preschoolCurrent(){
 const s=preschoolSession;if(!s)return null;const q=preschoolLookup89(s.ids[s.index]),rot=((preschoolEpoch(s.day)+s.index)%q.opts.length+q.opts.length)%q.opts.length;
 return {...q,opts:q.opts.slice(rot).concat(q.opts.slice(0,rot)),answer:(q.answer-rot+q.opts.length)%q.opts.length}
}

/* v126: optional keyboard or speech for choice-based preschool learning.
   Do not grade a transcription or an unrecognized answer. Resolve only a
   unique existing choice and use exactly the original submit path. */
function preChoiceContext126(){
 const k=activeStudyPanel()?.dataset.studyKind;
 if(k==='preschool-placement'&&placementRun85){const i=placementIndex138(placementRun85),q=placementBank93(placementRun85.version)[i];return q?{q,identity:placementRun85,key:'pre-answer126:placement:'+placementRun85.version+':'+i,kind:'placement',heard:!q.audio||placementHeard85}:null}
 if(k==='preschool'&&preschoolSession&&!preschoolSession.answered){const q=preschoolCurrent();return q?{q,identity:preschoolSession,key:'pre-answer126:'+preschoolSession.day+':'+preschoolSession.mode+':'+preschoolSession.index+':'+q.id,kind:'play',heard:true}:null}
 return null
}
function preChoiceNormalize126(v){return String(v??'').normalize('NFKC').toLowerCase().replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,'').replace(/\s+/g,'').replace(/[.!?。]+$/g,'')}
function preChoiceNumber126(v){
 const n=preChoiceNormalize126(v),m=n.match(/^([0-9]+|영|공|하나|한|일|둘|두|이|셋|세|삼|넷|네|사|다섯|오|여섯|육|일곱|칠|여덟|팔|아홉|구|열|십)(개|명|마리|칸)?$/);
 if(!m)return null;const words={영:0,공:0,하나:1,한:1,일:1,둘:2,두:2,이:2,셋:3,세:3,삼:3,넷:4,네:4,사:4,다섯:5,오:5,여섯:6,육:6,일곱:7,칠:7,여덟:8,팔:8,아홉:9,구:9,열:10,십:10};return {n:/^\d+$/.test(m[1])?Number(m[1]):words[m[1]],unit:m[2]||''}
}
function preChoiceIndex126(input,opts){
 const raw=String(input??'').trim(),circ='①②③④⑤⑥⑦⑧⑨'.indexOf(raw);if(circ>=0)return circ<opts.length?circ:-1;
 const n=preChoiceNormalize126(raw),explicit=n.match(/^(?:보기|선택지)?([1-9])번$/);if(explicit)return Number(explicit[1])-1<opts.length?Number(explicit[1])-1:-1;
 if(!n)return -1;
 const exact=opts.map((x,i)=>preChoiceNormalize126(x)===n?i:-1).filter(i=>i>=0);if(exact.length)return exact.length===1?exact[0]:-1;
 const t=preChoiceNumber126(raw);if(!t)return -1;
 const match=opts.map((x,i)=>{const z=preChoiceNumber126(x);return z&&z.n===t.n&&(!t.unit||!z.unit||z.unit===t.unit)?i:-1}).filter(i=>i>=0);return match.length===1?match[0]:-1;
}
function preChoiceInput126(){return '<details class="study-entry-group pre-input126" id="pre-input126"><summary>🎙 말하거나 자판으로 답하기</summary><label for="pre-answer126" class="muted">보기 내용 또는 “2번”처럼 입력해요.</label><input id="pre-answer126" type="text" maxlength="120" autocomplete="off" enterkeyhint="done" placeholder="답 또는 보기 번호"><div class="pre-input-actions126"><button type="button" id="pre-voice126" onclick="listenPreChoice126()">🎙 말로 답하기</button><button type="button" id="pre-submit126" onclick="confirmPreChoice126()">답 확인</button></div><p id="pre-input-status126" role="status" aria-live="polite"></p></details>'}
function bindPreChoice126(){const c=preChoiceContext126(),el=$('pre-answer126');if(!c||!el)return;draftBind({key:c.key,ids:['pre-answer126']});if(el.value)$('pre-input126').open=true;el.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();confirmPreChoice126()}})}
function preInputStatus126(msg){const el=$('pre-input-status126');if(el)el.textContent=msg}
function confirmPreChoice126(){const c=preChoiceContext126();if(!c||!$('pre-answer126'))return false;if(!c.heard){preInputStatus126('먼저 소리를 듣고 답을 확인해요.');return false}const i=preChoiceIndex126($('pre-answer126').value,c.q.opts);if(i<0){preInputStatus126('보기의 뜻이나 번호를 한번 더 확인해 주세요. 아직 답을 기록하지 않았어요.');return false}stopRecognition();if(c.kind==='placement')placementSubmit85(i);else preschoolAnswer(i);return true}
function listenPreChoice126(){
 const c=preChoiceContext126(),el=$('pre-answer126');if(!c||!el)return false;
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){preInputStatus126('이 기기는 음성 인식을 지원하지 않아요. 자판으로 입력해 주세요.');return false}
 stopPronunciationPractice108();stopSpeechPlayback();stopRecognition();const r=new R();activeRecognition=r;r.lang=c.q.opts.every(x=>!/[가-힣]/.test(String(x)))&&c.q.opts.some(x=>/[A-Za-z]/.test(String(x)))?'en-US':'ko-KR';
 const valid=()=>activeRecognition===r&&preChoiceContext126()?.identity===c.identity&&$('pre-answer126')===el;
 r.onresult=e=>{if(!valid())return;el.value=String(e.results[0][0].transcript||'').slice(0,120);draftSaveId('pre-answer126');preInputStatus126('인식한 답을 확인하고 답 확인을 눌러요. 아직 기록하지 않았어요.')};
 r.onerror=()=>{if(valid())preInputStatus126('음성 인식에 실패했어요. 다시 말하거나 자판으로 입력해 주세요. 오답으로 기록하지 않아요.')};
 r.onend=()=>{if(activeRecognition===r)activeRecognition=null};
 try{r.start();preInputStatus126('듣는 중이에요. 답을 말해 주세요.');return true}catch{if(activeRecognition===r)activeRecognition=null;preInputStatus126('마이크를 사용할 수 없어요. 자판으로 답해 주세요.');return false}
}
function clearPreChoice126(key,done=false){const el=$('pre-answer126');if(!key||!el)return;el.value='';draftClear(key);preInputStatus126('');if(done){$('pre-input126').hidden=true}}
function pausePlacement126(){if(flushDrafts79())preschoolHome()}

function preschoolShow(){
 if(parentMode||!preschoolSession||!playgroundBasicAllowed128(preschoolSession.mode))return;stopVoice();const s=preschoolSession,q=preschoolCurrent();preschoolIndex=s.index;preschoolAnswered=s.answered;current=null;
 const title=s.replay88?'🌱 오늘의 복습 놀이':s.mode==='matched-daily'?'🌱 맞춤 놀이':preschoolIsChallenge84(s.mode)?'🚀 도전 놀이':s.mode==='daily'?'그림 놀이터':'자유 그림 놀이';
 $('app').innerHTML='<section class="study-screen" data-study-kind="preschool"><h2>'+title+' '+(s.index+1)+' / '+s.ids.length+'</h2><p class="muted pre-session-date144">'+s.day.slice(5).replace('-','월 ')+'일'+(s.replay88?' · 다시 연습':' · 오늘의 놀이')+'</p>'+(s.reviewIds?.includes(q.id)?'<p class="muted rotation-review-label">🌱 다시 만나요 · 복습 놀이</p>':s.similar89&(1<<s.index)?'<p class="muted rotation-review-label">🌱 다른 상황으로 다시 생각해요 · 유사 연습</p>':q.skill89?'<p class="muted rotation-review-label">✨ 새로운 맞춤 문제</p>':'')+'<p id="pre-q"></p><div class="preschool-picture" id="pre-picture" role="img"></div><button onclick="preschoolReadPrompt134()">문제 듣기</button>'+(q.audio?'<button onclick="preschoolListen86()">'+(q.audioLang93==='ko-KR'?'한글 소리 듣기':'영어 듣기')+'</button><button onclick="preschoolTextCue()">소리가 안 들려요</button><p id="pre-cue" hidden></p>':'')+'<button onclick="preschoolReadChoices()">보기 듣기</button>'+'<div class="pre-choices">'+q.opts.map((_,i)=>'<button id="pre-choice-'+i+'" onclick="preschoolAnswer('+i+')"></button>').join('')+'</div><p id="pre-feedback" aria-live="polite"></p>'+(!s.answered?preChoiceInput126():'')+'<button id="pre-day-changed" hidden onclick="preschoolPause()">오늘 놀이로</button><button id="pre-next" onclick="preschoolNext()" '+(s.answered?'':'disabled')+'>다음 놀이</button><button onclick="preschoolNext(true)">건너뛰기</button><button onclick="preschoolPause()">쉬기</button></section>';
 $('pre-q').textContent=q.q;$('pre-picture').textContent=q.picture;$('pre-picture').setAttribute?.('aria-label',q.picture);q.opts.forEach((v,i)=>$('pre-choice-'+i).textContent=v);if(s.answered){preFeedback87('success',(q.id==='e87-b04'?'저장된 완료 상태예요. Table은 탁자(테이블)예요. 이전 기록은 바꾸지 않아요. ':'잘했어요! ')+q.opts[q.answer]+(q.explain?' · '+q.explain:' · 다음 놀이로 가도 좋아요.'));preschoolMarkCorrect(q)}else if(Number.isInteger(s.lastChoice87)||s.lastChoice87?.id===q.id){preFeedback87('retry','괜찮아요. '+(q.hint||preschoolCategories[q.category][2]));const lastChoice=Number.isInteger(s.lastChoice87)?s.lastChoice87:s.lastChoice87.i;if(q.id==='e87-b04'&&lastChoice===q.answer)preFeedback87('retry','이 단어 문제의 기준을 바로잡았어요. 다시 골라요.');else preWrong87(lastChoice)}if(q.audio&&s.cue86?.includes(q.id))preschoolShowTextCue94(q);syncStudyLayout(null,'');if(!s.answered)bindPreChoice126();if(s.answered){renderPronunciationPractice108();renderCuriosity122()}
}
function preschoolReadPrompt134(){const q=preschoolCurrent();if(!q)return false;if((q.category==='korean'&&!q.audio||englishForm134(q)==='reading')&&!preschoolSession.cue86?.includes(q.id)&&!preMarkAudio86('cue86',q.id))return false;return speak(q.q)}
function preschoolReadChoices(){const q=preschoolCurrent();if(!q)return;if((q.category==='korean'||englishForm134(q)==='reading')&&!preschoolSession.cue86?.includes(q.id)&&!preMarkAudio86('cue86',q.id))return false;const en=q.category==='english'&&q.opts.every(x=>!/[가-힣]/.test(x))&&q.opts.some(x=>/[A-Za-z]/.test(x));return speak(q.opts.map((v,i)=>en?'Option '+(i+1)+', '+v:(i+1)+'번, '+v).join('. '),en?'en-US':'ko-KR')}
function preschoolShowTextCue94(q){const el=$('pre-cue');if(!el)return;el.textContent=(q.audioLang93==='ko-KR'?'한글 글자: ':'영어 글자: ')+q.audio+' · 어른과 함께 읽어 봐요.';el.hidden=false}
function preschoolTextCue(){const q=preschoolCurrent();if(!q?.audio)return;if(!preMarkAudio86('cue86',q.id))return;preschoolShowTextCue94(q)}
function preschoolPause(){if(!flushDrafts79())return;if(preschoolBase84(preschoolSession?.mode||'')==='daily')preschoolHome();else preschoolGameHub();screenStart()}
function preschoolMarkCorrect(q){for(let i=0;i<q.opts.length;i++){const b=$('pre-choice-'+i);if(!b)continue;b.classList?.remove('pre-wrong');b.disabled=true;b.setAttribute?.('aria-pressed',String(i===q.answer));if(i===q.answer)b.classList?.add('pre-correct')}}
function preschoolDayBoundary80(){
 const s=preschoolSession;if(!s||s.day===today())return false;stopVoice();const saved=flushDrafts79();$('pre-feedback').textContent=saved?'날짜가 바뀌었어요. 이전 놀이 진행은 보존했습니다. 오늘 놀이를 시작해요.':'날짜가 바뀌었고 입력을 저장하지 못했어요. 지금 화면을 유지하고 다시 시도해 주세요.';const b=$('pre-day-changed');if(b)b.hidden=false;return true
}
function preschoolAnswer(i){
 if(parentMode||!preschoolSession||!playgroundBasicAllowed128(preschoolSession.mode)||preschoolDayBoundary80()||preschoolAnswered||holdLearning())return;const q=preschoolCurrent(),inputKey=preChoiceContext126()?.key;if(!q.opts[i])return;
 const next={...preschoolSession,interacted:true,answered:i===q.answer,first86:preFirst86(preschoolSession,q,i===q.answer),lastChoice87:i,tried:[...new Set([...(preschoolSession.tried||[]),q.id])]};if(!savePreschoolSession(next)){$('pre-feedback').textContent='임시 저장을 확인해 주세요.';return}preschoolSession=next;stopRecognition();clearPreChoice126(inputKey,next.answered);
 if(next.answered){preschoolAnswered=true;preFeedback87('success','잘했어요! '+q.opts[q.answer]+(q.explain?' · '+q.explain:'')+(q.skill89?' · 어떻게 알았는지 부모와 이야기해요.':''));preschoolMarkCorrect(q); $('pre-next').disabled=false;revealPreschoolNext104();renderPronunciationPractice108()}else{preFeedback87('retry','괜찮아요. '+(q.hint||preschoolCategories[q.category][2]));preWrong87(i)}
}
function preschoolNext(skip=false){
 if(parentMode||!preschoolSession||!playgroundBasicAllowed128(preschoolSession.mode)||preschoolDayBoundary80()||(!skip&&!preschoolAnswered)||holdLearning())return;const s=preschoolSession,inputKey=preChoiceContext126()?.key;
 const done=preDone88(s);if(s.index+1<s.ids.length){const next={...s,index:s.index+1,answered:false,lastChoice87:null,done88:done};if(!savePreschoolSession(next)){$('pre-feedback').textContent='진행 저장 확인 필요';return}clearPreChoice126(inputKey);preschoolSession=next;preschoolShow();return}
 try{checkAuxRaw(draftStorageKey(activeProfile,preschoolProgressKey(s.day,s.mode)))}catch(e){auxWarning(e);return}
 // Session exposure records include skipped prompts, but never award scores
 // or participation for skipped-only play. Roll all profile fields back on
 // a failed persist; original pending session remains available.
 const oldDays=state.preschoolDays,oldAreas=state.preschoolParticipation,oldExposure=state.preschoolExposure78,oldChallenge=state.preschoolChallengeExposure84,oldAdaptive=state.preschoolAdaptive86,oldEnglish=state.preschoolEnglishExposure87,oldCalendar=state.preschoolDaily88,oldVariant=state.preschoolVariantExposure89,isChallenge=preschoolIsChallenge84(s.mode),isDaily=preschoolBase84(s.mode)==='daily';
 const adv=s.ids.filter(id=>preschoolChallenge84.some(q=>q.id===id)),bas=s.ids.filter(id=>preschoolBank2.some(q=>q.id===id));
 const generated=s.ids.filter(id=>preschoolLookup89(id)?.skill89);if(generated.length){const last={...oldVariant};for(const id of generated)if((last[id]||'')<=s.day)last[id]=s.day;state.preschoolVariantExposure89=last}
 const extra=s.ids.filter(id=>preschoolEnglish87.some(q=>q.id===id));if(extra.length){const last={...oldEnglish};for(const id of extra)if((last[id]||'')<=s.day)last[id]=s.day;state.preschoolEnglishExposure87=last}
 if(adv.length){const last={...oldChallenge};for(const id of adv)if((last[id]||'')<=s.day)last[id]=s.day;state.preschoolChallengeExposure84=last}
 if(bas.length||!oldExposure){const exposure=preschoolExposureMap78(state,activeProfile,s.day);for(const id of bas)if((exposure.last[id]||'')<=s.day)exposure.last[id]=s.day;state.preschoolExposure78=exposure}

 let rewardPlay=false;if(s.interacted){
  if(isDaily)rewardPlay=!(oldDays||[]).includes(s.day);
  if(isDaily)state.preschoolDays=[...new Set([...(oldDays||[]),s.day])];
  const categories=[...new Set((s.tried||[]).map(id=>preschoolLookup89(id)?.category).filter(Boolean))];
  if(categories.length){const type=isDaily?'daily':'free',row=oldAreas?.[s.day]||{};state.preschoolParticipation={...oldAreas,[s.day]:{...row,[type]:[...new Set([...(row[type]||[]),...categories])]}}}
 }
 const dailyCalendar=preCalendarStore88(state,s,done);if(dailyCalendar!==undefined)state.preschoolDaily88=dailyCalendar;
 const basis=preschoolRotationBasis144(state,activeProfile,s.day),adaptive=preEvidence86(basis,s);if(adaptive!==undefined)state.preschoolAdaptive86=adaptive;
 if(!save(true)){if(oldVariant===undefined)delete state.preschoolVariantExposure89;else state.preschoolVariantExposure89=oldVariant;if(oldCalendar===undefined)delete state.preschoolDaily88;else state.preschoolDaily88=oldCalendar;if(oldEnglish===undefined)delete state.preschoolEnglishExposure87;else state.preschoolEnglishExposure87=oldEnglish;if(oldAdaptive===undefined)delete state.preschoolAdaptive86;else state.preschoolAdaptive86=oldAdaptive;if(oldDays===undefined)delete state.preschoolDays;else state.preschoolDays=oldDays;if(oldAreas===undefined)delete state.preschoolParticipation;else state.preschoolParticipation=oldAreas;if(oldExposure===undefined)delete state.preschoolExposure78;else state.preschoolExposure78=oldExposure;if(oldChallenge===undefined)delete state.preschoolChallengeExposure84;else state.preschoolChallengeExposure84=oldChallenge;$('pre-feedback').textContent=studySaveRetrySafe()?'놀이 저장 실패 · 진행을 보존했어요. 다시 눌러 주세요.':'저장 상태가 달라졌어요. 부모 설정에서 백업을 확인해 주세요.';return}
 if(!removeDraft(activeProfile,preschoolProgressKey(s.day,s.mode))){$('pre-feedback').textContent='놀이 기록은 저장했지만 종료 확인에 실패했어요. 다시 눌러도 보상은 중복되지 않아요.';return}clearPreChoice126(inputKey);preschoolSession=null;preschoolAnswered=false;stopVoice();
 $('app').innerHTML='<section><h2>오늘의 놀이 끝! 🌟</h2><p>즐겁게 함께해서 기뻐요. 오늘은 여기까지만 해도 좋아요.</p>'+(rewardPlay?'<p>🏅 +15 XP · 🪙 +3 코인 획득!</p>'+explorerCelebrationMarkup('오늘의 놀이 완료!'):'')+'<p>💬 부모와 이야기: '+familyReason86(preschoolAll84.find(q=>q.id===s.ids[s.ids.length-1]))+'</p><button onclick="'+(isDaily?'navigate(preschoolHome)':'navigate(preschoolGameHub)')+'">놀이 홈</button></section>';screenStart()
}

// Short, age-appropriate placement: 9 number and 9 English tasks; no grades or rewards.
const preschoolPlacementBank85=[
 ['number',0,'공은 모두 몇 개일까요?','● ● ●',['2','3','4'],1],
 ['number',0,'숫자 5를 찾아요.','',['3','8','5'],2],
 ['number',0,'어느 쪽이 더 많아요?','왼쪽 ● ● / 오른쪽 ● ● ● ●',['왼쪽','오른쪽','같아요'],1],
 ['number',1,'8보다 하나 작은 수는?','',['7','8','9'],0],
 ['number',1,'빈칸의 수를 골라요.','3   4   □   6',['4','5','7'],1],
 ['number',1,'공 6개 중 2개를 친구에게 줬어요. 남은 공은?','● ● ● ● ● ●',['3개','5개','4개'],2],
 ['number',2,'두 묶음을 합치면 몇 개일까요?','● ● ● ● ● ● / ● ● ● ●',['9개','10개','11개'],1],
 ['number',2,'10을 만들려면 몇 개가 더 필요해요?','● ● ● ● ● / ● ● ● ○ ○',['1개','2개','3개'],1],
 ['number',2,'사과 8개를 두 아이에게 같은 수로 나누면 한 명이 몇 개 받을까요?','🍎 🍎 🍎 🍎 🍎 🍎 🍎 🍎',['3개','4개','5개'],1],
 ['english',0,'영어를 듣고 그림을 골라요.','',['🍌 바나나','🐕 개','🍎 사과'],2,'Apple'],
 ['english',0,'영어를 듣고 색을 골라요.','',['🔴 빨강','🟡 노랑','🔵 파랑'],0,'Red'],
 ['english',0,'영어를 듣고 숫자를 골라요.','',['1','2','3'],1,'Two'],
 ['english',1,'영어를 듣고 맞는 그림을 골라요.','',['🐶 개 한 마리','🐶🐶 개 두 마리','🐱🐱 고양이 두 마리'],1,'Two dogs'],
 ['english',1,'어떤 인사인지 영어로 들어요.','',['안녕히 주무세요','안녕하세요','감사합니다'],2,'Thank you'],
 ['english',1,'영어를 듣고 알맞은 동작을 골라요.','',['🏃 달리기','🪑 앉기','🚶 걷기'],0,'Run'],
 ['english',2,'영어를 듣고 색과 물건을 골라요.','',['빨간 가방','파란 가방','파란 모자'],1,'A blue bag'],
 ['english',2,'영어를 듣고 위치를 골라요.','',['상자 아래 공','상자 위 공','상자 안 공'],2,'The ball is in the box'],
 ['english',2,'영어를 듣고 적절한 상황을 골라요.','',['물이 마시고 싶어요','책을 읽고 싶어요','자고 싶어요'],0,'I want some water']
].map(([skill,tier,q,picture,opts,answer,audio],i)=>{const target=[1,0,2,2,1,0,0,2,1,2,1,0,1,2,0,0,1,2][i],shift=(answer-target+opts.length)%opts.length;return {id:'place85-'+i,skill,tier,q,picture,opts:opts.slice(shift).concat(opts.slice(0,shift)),answer:target,audio}});
const preschoolPlacementHangul93=[
 ['korean',0,'한글 소리를 듣고 같은 글자를 골라요.','👂',['나','다','너'],0,'나'],
 ['korean',0,'한글 소리를 듣고 같은 글자를 골라요.','👂',['비','바','피'],1,'바'],
 ['korean',0,'한글 소리를 듣고 같은 글자를 골라요.','👂',['무','모','누'],2,'누'],
 ['korean',1,'두 글자 조각을 합쳐요.','ㄱ + ㅗ → □',['가','고','도'],1],
 ['korean',1,'이 글자의 모음 조각을 찾아요.','미 = ㅁ + □',['ㅏ','ㅗ','ㅣ'],2],
 ['korean',1,'두 글자 조각을 합쳐요.','ㅅ + ㅏ → □',['사','소','자'],0],
 ['korean',2,'밑에 받침을 붙이면 어떤 글자가 될까요?','다 + ㄹ → □',['단','다','달'],2],
 ['korean',2,'그림 이름 글자의 받침을 찾아요.','✋ 손',['ㄴ','ㅁ','ㅇ'],0],
 ['korean',2,'밑에 받침을 붙이면 어떤 글자가 될까요?','바 + ㅁ → □',['발','밤','바'],1]
].map(([skill,tier,q,picture,opts,answer,audio],i)=>({id:'place93-k-'+i,skill,tier,q,picture,opts,answer,audio,audioLang93:audio?'ko-KR':undefined}));
const placementNumbers122=[
 [0,'숫자 7을 찾아요.','',['1','7','4','9'],1],
 [0,'구슬은 모두 몇 개일까요?','● ● ● ● ●',['4','5','6','7'],1],
 [0,'왼쪽과 오른쪽 중 어디에 공이 더 많나요?','왼쪽 ● ● ● / 오른쪽 ● ● ● ● ●',['왼쪽','오른쪽','같아요','둘 다 없어요'],1],
 [1,'공 4개와 공 3개를 합치면 몇 개일까요?','🔵🔵🔵🔵 / 🔵🔵🔵',['5','6','7','8'],2],
 [1,'사과 9개 중 2개를 먹었어요. 남은 개수는?','🍎',['6','7','8','11'],1],
 [1,'5부터 8까지 한 칸씩 세어요. 가운데 빠진 수는?','5 · □ · 7 · 8',['4','6','8','9'],1],
 [2,'10을 만들려면 6에 무엇을 더해야 하나요?','●●●●●●□□□□',['2','3','4','5'],2],
 [2,'8개를 가지고 있는데 합하면 13개가 되도록 몇 개를 더 모아야 하나요?','8 + □ = 13',['4','5','6','21'],1],
 [2,'두 상자에 연필이 7개, 5개씩 들어 있어요. 모두 몇 개 있나요?','📦 📦',['11','12','13','14'],1],
 [3,'30의 십의 자리 숫자와 일의 자리 숫자는 무엇인가요?','30',['3과 0','0과 3','3과 3','0과 0'],0],
 [3,'책 28권에 8권을 더하면 모두 몇 권일까요?','📚',['34','35','36','46'],2],
 [3,'연필 42자루에서 17자루를 나눠 줬어요. 몇 자루 남을까요?','✏️',['15','25','35','59'],1],
 [4,'상자 4개마다 공이 3개씩 있으면 모두 몇 개일까요?','📦 📦 📦 📦',['7','10','12','16'],2],
 [4,'사과 18개를 아이 3명에게 똑같이 나눠 줍니다. 한 명은 몇 개일까요?','🍎',['3','5','6','9'],2],
 [4,'쿠키를 5개씩 3봉지에 담고 2개를 더 준비했어요. 모두 몇 개일까요?','🍪',['15','16','17','18'],2]
].map(([tier,q,picture,opts,answer],i)=>({id:'place122-number-'+i,skill:'number',tier,q,picture,opts,answer}));
// v134: an assessment-only bank, distinct from daily practice. Keep v1–v4 intact.
const englishForms134=['listening','reading','reply'];
const englishFormLabels134={listening:'듣기 이해',reading:'읽기 이해',reply:'상황별 대답'};
function englishForm134(q){const f=q?.skill89?.replace(/^ladder120-/,'');return englishForms134.includes(f)?f:null}
function buildEnglishPlacement134(){
 const reading=[
 ['영어 낱말을 읽고 뜻을 골라요. ‘bird’',['새','물고기','꽃','나무'],'새'],
 ['영어를 읽고 맞는 뜻을 골라요. ‘three cups’',['컵 세 개','컵 두 개','책 세 권','접시 세 개'],'컵 세 개'],
 ['‘The cat is on the sofa.’ 고양이는 어디 있나요?',['소파 위','소파 아래','침대 위','책상 아래'],'소파 위'],
 ['‘Sam is hungry, so he eats a sandwich.’ Sam이 샌드위치를 먹는 이유는?',['배가 고파서','목이 말라서','친구가 와서','학교에 가서'],'배가 고파서'],
 ['‘Lily brought a book to school. She lent it to Mina during lunch.’ it이 가리키는 것은?',['책','학교','점심','미나'],'책']
 ];
 const replies=[
 ['Hi there!',['Hi!','Good night!','Sorry!','Thank you!'],'Hi!'],
 ['What’s your name?',['My name is Jiyu.','I’m six.','It’s red.','I have a bag.'],'My name is Jiyu.'],
 ['Where is the library?',['Next to the park.','It is Sunday.','I like books.','Two books.'],'Next to the park.'],
 ['Why did you bring an umbrella?',['Because it may rain.','At four o’clock.','I have two bags.','In the classroom.'],'Because it may rain.'],
 ['I don’t understand this word. Could you explain it?',['Sure, let me tell you what it means.','I had lunch at noon.','The library closes at six.','My bag is blue.'],'Sure, let me tell you what it means.']
 ];
 const create=(tier,form,q,opts,a,audio)=>{if(opts.length!==4||new Set(opts).size!==4||!opts.includes(a))throw Error('placement134 opts');let n=(tier+englishForms134.indexOf(form))%4,rot=(opts.indexOf(a)-n+4)%4;return {id:'place134-english-'+tier+'-'+form,category:'english',skill:'english',tier,placementForm134:form,q,picture:audio?'🎧':'',opts:opts.slice(rot).concat(opts.slice(0,rot)),answer:n,...(audio?{audio}:{})}};
 return [0,1,2,3,4].flatMap(t=>{const old=ladderPlacement120.find(q=>q.skill==='english'&&q.tier===t);const [q,o,a]=reading[t],[audio,ro,ra]=replies[t];return [{...old,placementForm134:'listening'},create(t,'reading',q,o,a),create(t,'reply','영어를 듣고 알맞은 대답을 골라요.',ro,ra,audio)]});
}
const englishPlacement134=buildEnglishPlacement134();
// v6: short, independently resumable area/tier blocks. Each form uses two
// separate probes; a split result can request an additional distinct probe.
const placementDomains138=['number','english','korean'];
const placementDomainLabels138={number:'숫자',english:'영어',korean:'한글'};
const placementBank138=placementDomains138.flatMap(skill=>[0,1,2,3,4].flatMap(tier=>{
 const all=ladderGroups120(skill,tier),forms=skill==='english'?englishForms134:[...new Set(all.map(q=>q.skill89))];
 return forms.flatMap(form=>{const samples=all.filter(q=>(skill==='english'?englishForm134(q):q.skill89)===form&&q.opts.length===4).slice(0,3);return samples.length<2?[]:samples.map(q=>({...q,skill,placementKind138:form,...(skill==='english'?{placementForm134:form}:{})}))});
}));
function placementFormRows138(p,skill,tier){
 const rows=new Map(),a=measuredPlacement138(p).answers;
 placementBank138.forEach((q,i)=>{if(q.skill!==skill||q.tier!==tier)return;const row=rows.get(q.placementKind138)||[];row.push({i,value:a[i]??null});rows.set(q.placementKind138,row)});
 return [...rows.entries()].map(([form,items])=>({form,items,correct:items.filter(x=>x.value===true).length,wrong:items.filter(x=>x.value===false).length}));
}
function placementScore138(p){
 const prior=p.prior138?placementScore85(p.prior138):null,out={};
 for(const skill of placementDomains138){
  const tiers=[0,1,2,3,4].map(t=>{const forms=placementFormRows138(p,skill,t);return {total:forms.reduce((n,f)=>n+f.items.length,0),correct:forms.reduce((n,f)=>n+f.correct,0),skipped:forms.reduce((n,f)=>n+f.items.filter(i=>i.value===null).length,0),confirmed:forms.length>0&&forms.every(f=>f.correct>=2),measured:forms.length>0&&forms.every(f=>f.correct>=2||f.wrong>=2),forms}});
  let level=null;for(let t=0;t<5;t++){if(tiers[t].confirmed)level=t;else{if(t===0&&tiers[t].measured)level=0;break}}
  if(level===null)level=prior?.[skill]?.level??null;
  out[skill]={level,tiers};
  if(skill==='english'){out.english.forms=Object.fromEntries(englishForms134.map(form=>{const rows=tiers.map(t=>t.forms.find(f=>f.form===form)),measured=rows.flatMap(f=>f?.items||[]);let level=null,verifiedTiers=0;for(let t=0;t<5;t++){if(rows[t]?.correct>=2){level=t;verifiedTiers++}else{if(t===0&&rows[t]?.wrong>=2)level=0;break}}return [form,{level:level??prior?.english?.forms?.[form]?.level??null,verifiedTiers,correct:measured.filter(x=>x.value===true).length,attempted:measured.filter(x=>x.value!==null).length,skipped:measured.filter(x=>x.value===null).length}]}))}
 }
 const sub=placementSubstituteSummary138(p);return {...out,...(sub?{substitutes138:sub}:{})}
}
function placementFresh138(prior){
 return prior?.version===6?prior:{version:6,day:today(),answers:placementBank138.map(()=>null),...(prior&&validPreschoolPlacement85(prior)?{prior138:prior}:{})};
}
function placementQueue138(p,skill){
 for(let t=0;t<5;t++){
  const rows=placementFormRows138(p,skill,t);
  if(rows.every(f=>f.correct>=2))continue;
  // Two independent correct or two independent incorrect responses are enough
  // for a starting recommendation; a split is not a definitive judgment.
  const queue=rows.flatMap(f=>f.correct>=2||f.wrong>=2?[]:f.items.filter(x=>x.value===null).slice(0,Math.max(1,2-f.correct-f.wrong)).map(x=>x.i));
  return {tier:t,queue};
 }
 return {tier:4,queue:[]}
}
function placementIndex138(r){return r.version===6?r.queue[r.answers.length]:r.answers.length}
function placementCount138(r){return r.version===6?r.queue.length:placementBank93(r.version).length}
function validPlacementRun138(r){return !!r&&r.version===6&&placementDomains138.includes(r.domain)&&Array.isArray(r.queue)&&r.queue.length>0&&r.queue.length<=12&&new Set(r.queue).size===r.queue.length&&r.queue.every(i=>Number.isInteger(i)&&placementBank138[i]?.skill===r.domain&&placementBank138[i]?.tier===r.tier)&&Array.isArray(r.answers)&&r.answers.length<=r.queue.length&&r.answers.every(v=>v===true||v===false||v===null)&&(r.substitutes138===undefined||Array.isArray(r.substitutes138)&&new Set(r.substitutes138).size===r.substitutes138.length&&r.substitutes138.every(i=>r.queue.slice(0,r.answers.length).includes(i)&&placementBank138[i]?.audio))&&(r.cue138===undefined||r.cue138===true&&!!placementBank138[placementIndex138(r)]?.audio)}
function placementDomainMenu138(){
 if(!preschoolActive()||parentMode||holdLearning())return;const r=placementFresh138(state.preschoolPlacement85);
 placeAppForIntro(false);$('app').innerHTML='<section><h2>🌱 어떤 놀이를 확인할까요?</h2><p>한 영역씩 짧게 나누어 확인해요. 아직 확인하지 못한 문제는 다음에 이어서 할 수 있어요.</p>'+placementDomains138.map(skill=>{const x=placementQueue138(r,skill);return x.queue.length?'<button onclick="placementStart85(\''+skill+'\')">'+placementDomainLabels138[skill]+' · '+placementLabel85(x.tier)+' '+x.queue.length+'문항</button>':'<p>'+placementDomainLabels138[skill]+' · 맞춤 놀이에서 더 연습해요.</p>'}).join('')+'<button onclick="preschoolHome()">놀이 홈</button></section>';screenStart();
}
function placementBank93(version){return version===6?placementBank138:version===5?placementNumbers122.concat(englishPlacement134,ladderPlacement120.filter(q=>q.skill==='korean')):version===4?placementNumbers122.concat(ladderPlacement120.filter(q=>q.skill!=='number')):version===3?ladderPlacement120:version===2?preschoolPlacementBank85.concat(preschoolPlacementHangul93):preschoolPlacementBank85}
const placementKey85='preschool-placement85';let placementRun85=null,placementHeard85=false;
const validPlacementAnswers85=(a,v=1)=>Array.isArray(a)&&a.length<=placementBank93(v).length&&a.every(x=>x===true||x===false||x===null);
// Alternative text remains an answered item, but it is not independent listening evidence.
function validPlacementSubstitutes138(x,v,n){return x===undefined||Array.isArray(x)&&new Set(x).size===x.length&&x.every(i=>Number.isInteger(i)&&i>=0&&i<n&&!!placementBank93(v)[i]?.audio)}
function measuredPlacement138(p){return {...p,substitutes138:undefined,answers:p.answers.map((a,i)=>p.substitutes138?.includes(i)?null:a)}}
function placementSubstituteSummary138(p){const a=p?.substitutes138||[];return a.length?{total:a.length,correct:a.filter(i=>p.answers[i]===true).length,skipped:a.filter(i=>p.answers[i]===null).length}:null}
function validPreschoolPlacement85(x){return x===undefined||!!x&&[1,2,3,4,5,6].includes(x.version)&&typeof x.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.day)&&validPlacementAnswers85(x.answers,x.version)&&x.answers.length===placementBank93(x.version).length&&validPlacementSubstitutes138(x.substitutes138,x.version,x.answers.length)&&(x.version!==6?x.prior138===undefined:x.prior138===undefined||[1,2,3,4,5].includes(x.prior138.version)&&validPreschoolPlacement85(x.prior138))}
function placementScoreLegacy134(p){if(!p||!validPreschoolPlacement85(p))return null;const bank=placementBank93(p.version);return Object.fromEntries((p.version>=2?['number','english','korean']:['number','english']).map(skill=>{const tiers=(p.version>=3?[0,1,2,3,4]:[0,1,2]).map(tier=>{const a=p.answers.filter((_,i)=>bank[i].skill===skill&&bank[i].tier===tier);return {correct:a.filter(x=>x===true).length,skipped:a.filter(x=>x===null).length}});let level=null;for(let i=0;i<tiers.length;i++){if(tiers[i].skipped)break;if(i===0)level=0;if(tiers[i].correct<2)break;level=i}return [skill,{level,tiers}]}))}
function placementScore85(p){if(!p||!validPreschoolPlacement85(p))return null;if(p.version===6)return placementScore138(p);const subs=placementSubstituteSummary138(p);p=measuredPlacement138(p);const r=placementScoreLegacy134(p);if(!r||p.version!==5)return r?{...r,...(subs?{substitutes138:subs}:{})}:r;const bank=placementBank93(5),forms={};for(const f of englishForms134){const checks=[0,1,2,3,4].map(t=>p.answers[bank.findIndex(q=>q.skill==='english'&&q.tier===t&&q.placementForm134===f)]);let level=checks[0]===null?null:0,verifiedTiers=0;for(let t=0;t<5;t++){if(checks[t]!==true)break;verifiedTiers++;level=t}forms[f]={level,verifiedTiers,correct:checks.filter(v=>v===true).length,attempted:checks.filter(v=>v!==null).length,skipped:checks.filter(v=>v===null).length}}return {...r,english:{...r.english,forms},...(subs?{substitutes138:subs}:{})}}
function englishFormReport134(p,day){const r=placementScore85(p.preschoolPlacement85)?.english?.forms;if(!r)return '';return '<div class="pre-placement-card"><h4>영어 영역별 추천</h4><p class="muted">형태별 독립 응답으로 시작점을 참고하고, 이후 독립 풀이로 조정합니다. 건너뛴 문제는 오답이 아닙니다.</p>'+englishForms134.map(f=>'<p><strong>'+englishFormLabels134[f]+' · '+placementLabel85(preEnglishFormLevel134(p,f,day))+'</strong> · 최초 '+r[f].correct+'/'+r[f].attempted+' 확인'+(r[f].skipped?' · 미확인 '+r[f].skipped+'문항':'')+'</p>').join('')+'</div>'}
function placementLabel85(n){return n===null?'아직 확인 필요':['기초','기본','도전','확장','심화'][n]||'확인 전'}
function preschoolPlacementSummary85(p){const d=p?.preschoolPlacement85,r=placementScore85(d);if(!r)return '<p>숫자·영어·한글 놀이 단계는 아직 확인 전입니다.</p>';return '<h3>숫자·영어·한글 맞춤 학습</h3><p>최근 확인 '+d.day+' · 놀이 추천용이며 능력 등급이나 점수가 아닙니다.</p>'+[['number','숫자'],['english','영어'],['korean','한글']].map(([k,name])=>{const v=r[k];return '<p><strong>'+name+' · '+placementLabel85(v?.level??null)+'</strong>'+(k==='korean'&&d.version<3?' · 소리 구분 → 글자 합성 → 받침':v?' · '+v.tiers.map((t,i)=>placementLabel85(i)+' '+t.correct+'/'+((t.total||3)-t.skipped)+(t.skipped?' (미확인 '+t.skipped+')':'')).join(' / '):'')+'</p>'}).join('')+englishFormReport134(p,today())+(r.substitutes138?'<p>글·그림 대체 '+r.substitutes138.total+'문항 · 맞힌 답 '+r.substitutes138.correct+'건 · 독립 듣기 근거 제외</p>':'')}
function placementRead85(){try{const r=JSON.parse(readDraft(activeProfile,placementKey85)?.progress||'null');if(r?.version===6)return validPlacementRun138(r)?r:null;return [1,2,3,4,5].includes(r?.version)&&validPlacementAnswers85(r.answers,r.version)&&validPlacementSubstitutes138(r.substitutes138,r.version,r.answers.length)&&(r.cue138===undefined||r.cue138===true&&!!placementBank93(r.version)[r.answers.length]?.audio)?r:null}catch{return null}}
function placementStart85(domain){if(!preschoolActive()||parentMode||holdLearning())return;let r=placementRead85();if(!r){if(!placementDomains138.includes(domain)){placementDomainMenu138();return}const x=placementQueue138(placementFresh138(state.preschoolPlacement85),domain);if(!x.queue.length){placementDomainMenu138();return}r={version:6,domain,tier:x.tier,queue:x.queue,answers:[]};if(!writeDraft(activeProfile,placementKey85,{progress:JSON.stringify(r)}))return}placementRun85=r;placementShow85()}
function placementShow85(){if(!preschoolActive()||parentMode||!placementRun85)return;stopVoice();placementHeard85=false;const bank=placementBank93(placementRun85.version);if(placementRun85.answers.length===placementCount138(placementRun85)){placementFinish85();return}const i=placementRun85.answers.length,q=bank[placementIndex138(placementRun85)];placeAppForIntro(false);current=null;preschoolSession=null;$('app').innerHTML='<section class="study-screen" data-study-kind="preschool-placement"><h2>🌱 '+(q.skill==='number'?'숫자':q.skill==='korean'?'한글':q.placementForm134?'영어 '+englishFormLabels134[q.placementForm134]:'영어 듣기')+' 수준 확인 '+(i+1)+' / '+placementCount138(placementRun85)+'</h2><p>정답을 보여 주지 않는 짧은 수준 확인이에요. 어려우면 건너뛰어도 괜찮아요!</p><p id="pre85-q"></p><div id="pre85-picture" class="preschool-picture"></div><button onclick="placementReadPrompt85()">🔊 문제 듣기</button>'+(q.audio?'<button id="pre85-audio" onclick="placementAudio85()">'+(q.audioLang93==='ko-KR'?'🎧 한글 소리 듣기':'🎧 영어 듣기')+'</button><button onclick="placementTextCue138()">소리가 안 들려요</button><p id="pre85-cue" role="status" hidden></p>':'')+'<div class="pre-choices" id="pre85-choices">'+q.opts.map((v,k)=>'<button data-placement-choice="'+k+'" '+(q.audio?'disabled':'')+' onclick="placementSubmit85('+k+')"></button>').join('')+'</div><p id="pre85-feedback" role="status"></p>'+preChoiceInput126()+'<button onclick="placementSubmit85(null)">모르겠어요 · 건너뛰기</button><button onclick="pausePlacement126()">쉬기</button></section>'; $('pre85-q').textContent=q.q;$('pre85-picture').textContent=q.picture;$('pre85-picture').hidden=!q.picture;q.opts.forEach((v,k)=>document.querySelector('[data-placement-choice="'+k+'"]').textContent=v);studyChoiceNumbers($('pre85-choices'));syncStudyLayout(null,'');if(placementRun85.cue138===true)placementShowCue138(q);bindPreChoice126()}
function placementReadPrompt85(){const q=placementRun85&&placementBank93(placementRun85.version)[placementIndex138(placementRun85)];if(q)speak(q.placementForm134==='reading'||placementRun85.version===6&&q.skill==='korean'&&!q.audio?'화면을 직접 읽고 알맞은 보기를 골라요. 어렵다면 건너뛰어요.':q.q)}
function placementAudio85(){const q=placementRun85&&placementBank93(placementRun85.version)[placementIndex138(placementRun85)];if(!q?.audio)return;const ok=speak(q.audio,q.audioLang93||'en-US');if(ok===true){placementHeard85=true;for(const b of $('pre85-choices').querySelectorAll('button'))b.disabled=false}else $('pre85-feedback').textContent='소리가 안 들리면 글로 확인하거나 건너뛸 수 있어요. 독립 듣기 근거에는 넣지 않아요.'}
function placementShowCue138(q){const el=$('pre85-cue');if(!el||!q?.audio)return false;el.textContent=(q.audioLang93==='ko-KR'?'한글 글자: ':'영어 글자: ')+q.audio+' · 읽고 답해 보세요.';el.hidden=false;placementHeard85=true;for(const b of $('pre85-choices').querySelectorAll('button'))b.disabled=false;return true}
function placementTextCue138(){if(!preschoolActive()||parentMode||!placementRun85)return false;const q=placementBank93(placementRun85.version)[placementIndex138(placementRun85)];if(!q?.audio)return false;const n={...placementRun85,cue138:true};if(!writeDraft(activeProfile,placementKey85,{progress:JSON.stringify(n)}))return false;placementRun85=n;return placementShowCue138(q)}
function placementSubmit85(i){if(!preschoolActive()||parentMode||!placementRun85)return;const q=placementBank93(placementRun85.version)[placementIndex138(placementRun85)];if(!q||i!==null&&(!Number.isInteger(i)||i<0||i>=q.opts.length||q.audio&&!placementHeard85))return;const inputKey=preChoiceContext126()?.key,n={...(placementRun85.version===6?{domain:placementRun85.domain,tier:placementRun85.tier,queue:placementRun85.queue}:{}),version:placementRun85.version,answers:[...placementRun85.answers,i===null?null:i===q.answer],...((placementRun85.substitutes138?.length||placementRun85.cue138)?{substitutes138:[...(placementRun85.substitutes138||[]),...(placementRun85.cue138?[placementIndex138(placementRun85)]:[])]}:{})};if(!writeDraft(activeProfile,placementKey85,{progress:JSON.stringify(n)})){$('pre85-feedback').textContent='기록 저장 실패 · 다시 눌러 주세요.';return}stopRecognition();clearPreChoice126(inputKey);placementRun85=n;placementShow85()}
function placementFinish85(){if(!placementRun85||placementRun85.answers.length!==placementCount138(placementRun85))return;if(placementRun85.version===6)return placementFinish138();const old=state.preschoolPlacement85,r={version:placementRun85.version,day:today(),answers:placementRun85.answers.slice(),...(placementRun85.substitutes138?.length?{substitutes138:placementRun85.substitutes138.slice()}:{})};state.preschoolPlacement85=r;if(!save(true)){if(old===undefined)delete state.preschoolPlacement85;else state.preschoolPlacement85=old;$('app').innerHTML='<section><h2>수준 확인 저장 실패</h2><button onclick="placementFinish85()">다시 저장</button><button onclick="preschoolHome()">쉬기</button></section>';return}if(!removeDraft(activeProfile,placementKey85)){$('app').innerHTML='<section><h2>수준 확인 저장 완료</h2><p>임시기록 정리 실패. 다시 정리할 수 있어요.</p><button onclick="placementFinish85()">다시 정리</button></section>';return}placementRun85=null;const score=placementScore85(r);$('app').innerHTML='<section><h2>확인 놀이 끝! 🌟</h2><p>숫자 '+placementLabel85(score.number.level)+' · 영어 '+placementLabel85(score.english.level)+' · 한글 '+placementLabel85(score.korean?.level??null)+'</p><p>다음 맞춤 놀이에 반영해요. 한글·수학·영어는 각각 다른 단계로 진행하며, 충분히 확인되지 않은 영역은 기초부터 확인합니다.</p><button onclick="preschoolHome()">놀이 홈</button></section>';screenStart()}
function placementFinish138(){
 const run=placementRun85;if(!validPlacementRun138(run)||run.answers.length!==run.queue.length)return;
 const old=state.preschoolPlacement85,base=placementFresh138(old),answers=base.answers.slice(),sub=new Set(base.substitutes138||[]),previousExposure=state.preschoolVariantExposure89,exposure={...previousExposure};
 run.queue.forEach((i,j)=>{if(run.answers[j]!==null){answers[i]=run.answers[j];if(run.substitutes138?.includes(i))sub.add(i);else sub.delete(i);exposure[placementBank138[i].id]=today()}});
 const r={...base,day:today(),answers,substitutes138:[...sub].sort((a,b)=>a-b)},oldAdaptive=state.preschoolAdaptive86;
 state.preschoolPlacement85=r;state.preschoolVariantExposure89=exposure;
 if(oldAdaptive?.anchor===preAnchor86({...state,preschoolPlacement85:old})){const levels={...oldAdaptive.levels};delete levels[run.domain];state.preschoolAdaptive86={...oldAdaptive,anchor:preAnchor86(state),levels,...(run.domain==='english'?{forms134:{}}:{})}}
 if(!save(true)){if(old===undefined)delete state.preschoolPlacement85;else state.preschoolPlacement85=old;if(previousExposure===undefined)delete state.preschoolVariantExposure89;else state.preschoolVariantExposure89=previousExposure;if(oldAdaptive===undefined)delete state.preschoolAdaptive86;else state.preschoolAdaptive86=oldAdaptive;$('app').innerHTML='<section><h2>수준 확인 저장 실패</h2><button onclick="placementFinish85()">다시 저장</button><button onclick="preschoolHome()">쉬기</button></section>';return}
 if(!removeDraft(activeProfile,placementKey85)){$('app').innerHTML='<section><h2>수준 확인 저장 완료</h2><button onclick="placementFinish85()">임시기록 다시 정리</button></section>';return}
 placementRun85=null;$('app').innerHTML='<section><h2>확인 놀이 끝! 🌟</h2><p>'+placementDomainLabels138[run.domain]+' 확인 기록을 저장했어요. 건너뛴 문제는 다음에 다시 확인해요.</p><button onclick="placementDomainMenu138()">다른 영역 또는 다음 단계 확인</button><button onclick="preschoolHome()">놀이 홈</button></section>';screenStart();
}
function placementHome85(){const p=state.preschoolPlacement85,r=placementScore85(p),draft=placementRead85(),basis=preschoolRotationBasis144(state,activeProfile,today());return '<div class="pre-placement-card">'+(r?'<p>숫자 '+placementLabel85(r.number?.level===null?null:preLevel86(basis,'number',today()))+' · 영어 '+placementLabel85(r.english?.level===null?null:preLevel86(basis,'english',today()))+' · 한글 '+placementLabel85(r.korean?.level!=null||basis.preschoolAdaptive86?.levels?.korean?preLevel86(basis,'korean',today()):null)+'</p><button onclick="preschoolStart(\'matched-daily\')">'+(readPreschoolSession(today(),'matched-daily')?'맞춤 놀이 이어하기':preReplay88(state,today(),'matched-daily')?'오늘 맞춤 놀이 복습':'맞춤 놀이 시작')+'</button>':'')+'<button onclick="placementStart85()">'+(draft?'수준 확인 이어하기':r?'수준 다시 확인':'숫자·영어·한글 수준 확인 시작')+'</button></div>'}
function preschoolMatchedRotation85(day,id,mode,p,pending){if(p.preschoolPlacement85?.version>=3){const ids=[],reviewIds=[];const old=preschoolRotatedIds78(day,id,'daily',p,pending);for(const x of old.ids){const cat=preschoolLookup89(x).category;const z=ladderPick120(p,cat,preLevel86(p,cat,day),day,pending,ids);ids.push(z.id);if(z.repeat)reviewIds.push(z.id)}return {ids,reviewIds}}const b=preschoolRotatedIds78(day,id,'daily',p,pending),c=preschoolChallengeRotation84(day,id,'challenge-daily',p,pending),odd=Math.abs(preschoolEpoch(day))%2===1;let similar89=0;const reviewIds=[],ids=b.ids.map((x,i)=>{const cat=preschoolLookup89(x).category,level=preLevel86(p,cat,day);if(cat==='number'||cat==='english'){const z=variantSelection89(p,cat,level,day,id,pending);if(z.repeat)reviewIds.push(z.id);if(z.similar)similar89|=1<<i;return z.id}const pick=level===2||level===1&&odd?c.ids[i]:x;if(b.reviewIds.includes(pick)||c.reviewIds.includes(pick))reviewIds.push(pick);return pick});return hangulRotation93({ids,reviewIds,...(similar89?{similar89}:{})},p,day,id,mode,pending)}

// Adaptive evidence from new daily play only, independent first responses; not a child score.
function preAnchor86(p){const x=p.preschoolPlacement85;return x?.day&&validPreschoolPlacement85(x)?x.day+(x.version===6?':v6:'+hash(measuredPlacement138(x).answers.map(v=>v===true?'1':v===false?'0':'x').join('')): (x.version===5?':v5:':':')+measuredPlacement138(x).answers.map(v=>v===true?'1':v===false?'0':'x').join('')):'none'}
function preBaseLevel86(p,cat){const r=placementScore85(p.preschoolPlacement85);return (cat==='english'?r?.english.level:cat==='korean'?r?.korean?.level:cat==='number'?r?.number.level:['shape','pattern'].includes(cat)?Math.min(2,r?.number.level??0):0)??0}
function preNextDate86(day){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10)}
function validPreAdaptive86(x){return x===undefined||!!x&&x.version===1&&typeof x.anchor==='string'&&x.anchor.length<=64&&!!x.levels&&typeof x.levels==='object'&&!Array.isArray(x.levels)&&Object.entries(x.levels).every(([c,v])=>Object.hasOwn(preschoolCategories,c)&&v&&[0,1,2,3,4].includes(v.level)&&[0,1,2,3,4].includes(v.prior)&&/^\d{4}-\d{2}-\d{2}$/.test(v.effective))&&Array.isArray(x.evidence)&&x.evidence.length<=144&&x.evidence.every(e=>!!e&&preschoolLookup89(e.id)?.category===e.category&&/^\d{4}-\d{2}-\d{2}$/.test(e.day)&&typeof e.ok==='boolean'&&(e.anchor93===undefined||typeof e.anchor93==='string'&&e.anchor93.length<=64))&&new Set(x.evidence.map(e=>e.day+':'+e.category)).size===x.evidence.length&&(x.forms134===undefined||!!x.forms134&&typeof x.forms134==='object'&&!Array.isArray(x.forms134)&&Object.entries(x.forms134).every(([k,v])=>englishForms134.includes(k)&&v&&[0,1,2,3,4].includes(v.level)&&[0,1,2,3,4].includes(v.prior)&&/^\d{4}-\d{2}-\d{2}$/.test(v.effective)))}
function preEnglishFormLevel134(p,f,day){if(!englishForms134.includes(f))return 0;const initial=placementScore85(p.preschoolPlacement85)?.english?.forms?.[f]?.level??0,a=p.preschoolAdaptive86,row=a?.anchor===preAnchor86(p)&&a.forms134?.[f];return row?(day<row.effective?row.prior:row.level):initial}
function updateEnglishForms134(p,result,s,anchor){if(!(p.preschoolPlacement85?.version>=5))return result;const forms={...result.forms134};for(const f of englishForms134){const row=forms[f];if(row&&row.effective>s.day)continue;const current=preEnglishFormLevel134(p,f,s.day);const list=result.evidence.filter(e=>e.category==='english'&&e.day<=s.day&&e.day>anchor.slice(0,10)&&(!row||e.day>=row.effective)&&preschoolEpoch(s.day)-preschoolEpoch(e.day)<=35&&englishForm134(preschoolLookup89(e.id))===f&&preschoolLookup89(e.id)?.tier===current);const unique=[...new Map(list.slice().reverse().map(e=>[e.id,e])).values()].slice(0,6);if(unique.length<4||new Set(unique.map(e=>e.day)).size<3)continue;const rate=unique.filter(e=>e.ok).length/unique.length,next=rate>=.8?Math.min(4,current+1):rate<=.5?Math.max(0,current-1):current;if(next!==current)forms[f]={prior:current,level:next,effective:preNextDate86(s.day)}}return {...result,forms134:forms}}
function preLevel86(p,cat,day){const a=p.preschoolAdaptive86,v=a?.anchor===preAnchor86(p)&&a.levels?.[cat];return v?(day<v.effective?v.prior:v.level):preBaseLevel86(p,cat)}
function preEvidence86(p,s){const old=p.preschoolAdaptive86,anchor=preAnchor86(p),previous=old?.anchor===anchor?old:{version:1,anchor,levels:{},evidence:old?.evidence?.slice()||[]};const result={version:1,anchor,levels:{...previous.levels},evidence:previous.evidence.slice(),...(p.preschoolPlacement85?.version>=5?{forms134:{...previous.forms134}}:{})};if(preschoolBase84(s.mode)!=='daily')return old;const first=s.first86||{},seen=new Set(result.evidence.map(e=>e.day+':'+e.category));let changed=false;for(const id of s.ids){const q=preschoolAll84.find(x=>x.id===id),ok=first[id];if(!q||id==='e87-b04'||typeof ok!=='boolean'||s.reviewIds?.includes(id)||seen.has(s.day+':'+q.category))continue;seen.add(s.day+':'+q.category);result.evidence.push({day:s.day,category:q.category,id,ok,...(q.category==='korean'?{anchor93:anchor}:{})});changed=true}
 if(!changed)return old;result.evidence=result.evidence.sort((a,b)=>a.day.localeCompare(b.day)).slice(-144);
 for(const cat of Object.keys(preschoolCategories)){const row=result.levels[cat];if(row&&row.effective>s.day)continue;const current=preLevel86(p,cat,s.day);const recent=result.evidence.filter(e=>e.category===cat&&e.id!=='e87-b04'&&e.day<=s.day&&(anchor==='none'||e.day>anchor.slice(0,10)||cat==='korean'&&e.day===anchor.slice(0,10)&&e.anchor93===anchor)&&(!row||e.day>=row.effective)&&preschoolEpoch(s.day)-preschoolEpoch(e.day)<=21);const unique=xs=>[...new Map(xs.slice().reverse().map(e=>[e.id,e])).values()].slice(0,6);const basic=unique(recent.filter(e=>!(e.id.startsWith('c84-')||number129Ids.has(e.id)&&preschoolLookup89(e.id)?.tier>=2))),hard=unique(recent.filter(e=>e.id.startsWith('c84-')||number129Ids.has(e.id)&&preschoolLookup89(e.id)?.tier>=2));const ratio=xs=>xs.length>=4&&new Set(xs.map(x=>x.day)).size>=3?xs.filter(x=>x.ok).length/xs.length:null,br=ratio(basic),hr=ratio(hard);let next=current;if(p.preschoolPlacement85?.version>=3&&['number','english','korean'].includes(cat)){const samples=unique(recent.filter(e=>(preschoolLookup89(e.id)?.skill89?.startsWith('ladder120-')||cat==='korean'&&e.id.startsWith('h93-'))&&preschoolLookup89(e.id)?.tier===current));const rate=ratio(samples);if(rate!==null){if(rate>=.8&&current<4&&new Set(samples.filter(e=>e.ok).map(e=>preschoolLookup89(e.id)?.skill89)).size>=2)next=current+1;else if(rate<=.5&&current>0&&(cat==='number'||new Set(samples.map(e=>preschoolLookup89(e.id)?.skill89)).size>=2))next=current-1}if(next!==current)result.levels[cat]={prior:current,level:next,effective:preNextDate86(s.day)};continue}if(cat==='korean'){const evidence=unique(recent.filter(e=>preschoolLookup89(e.id)?.id.startsWith('h93-')&&preschoolLookup89(e.id)?.tier===current)),rate=ratio(evidence);if(rate!==null){if(rate>=.8&&current<2)next=current+1;else if(rate<=.5&&current>0)next=current-1}if(next!==current)result.levels[cat]={prior:current,level:next,effective:preNextDate86(s.day)};continue}if(current===0&&br!==null&&br>=.8)next=1;if(current===1){if(hr!==null&&hr>=.8)next=2;else if(br!==null&&br<=.5)next=0}if(current===2&&hr!==null&&hr<=.5)next=1;if(next!==current)result.levels[cat]={prior:current,level:next,effective:preNextDate86(s.day)}}return updateEnglishForms134(p,result,s,anchor)}
function preFirst86(s,q,ok){if(Object.hasOwn(s.first86||{},q.id))return s.first86;const independent=!s.tried?.includes(q.id)&&!s.reviewIds?.includes(q.id)&&(!q.audio||s.heard86?.includes(q.id)&&!s.cue86?.includes(q.id))&&((q.category!=='korean'&&englishForm134(q)!=='reading')||!s.cue86?.includes(q.id));return {...s.first86,[q.id]:independent?ok:null}}
function preMarkAudio86(kind,id){const s=preschoolSession;if(!s||!s.ids.includes(id))return false;const n={...s,[kind]:[...new Set([...(s[kind]||[]),id])]};if(!savePreschoolSession(n))return false;preschoolSession=n;return true}
function preschoolListen86(){const q=preschoolCurrent();if(q?.audio&&speak(q.audio,q.audioLang93||'en-US')===true)preMarkAudio86('heard86',q.id)}
function preAdaptiveSummary86(p,day){if(p===state)p=preschoolRotationBasis144(p,activeProfile,day);if(!p.preschoolPlacement85&&!p.preschoolAdaptive86)return '';return '<h3>일일 놀이 기반 추천</h3><p>새로운 문항의 최초 독립 풀이를 여러 날 확인한 뒤 다음 날 단계를 조정합니다. 반복·듣기 대체·건너뛰기는 제외하며, 놀이 점수는 매기지 않아요.</p><div class="plan-levels">'+Object.keys(preschoolCategories).map(c=>'<span>'+preschoolCategories[c][0]+' '+preschoolCategories[c][1]+' · '+placementLabel85(preLevel86(p,c,day))+'</span>').join('')+'</div>'}

const familyTalkPreschool86=[
 ['숫자·생활','귤 6개를 가족 두 사람이 나누려면 어떻게 할까요?','실제로 귤 대신 장난감을 놓고 다른 나누는 방법도 찾아봐요.'],
 ['말·이해','오늘 가장 재미있었던 일을 처음, 다음, 마지막 순서로 말해 볼까요?','부모는 아이의 말을 끊지 않고 마지막에 한 가지 더 물어요.'],
 ['관찰','같은 길이로 보이는 두 물건을 어떻게 비교할 수 있을까요?','종이띠를 옮겨 길이를 맞춰 보고 어떤 방법이 정확한지 이야기해요.'],
 ['경제','동전 세 개가 있다면 지금 쓰고 싶은 것과 다음에 쓰고 싶은 것은?','원하는 것과 필요한 것을 그림으로 나누어 봐요.'],
 ['규칙','집에서 반복되는 소리나 무늬를 찾아볼까요?','아이에게 규칙을 만들게 하고 부모가 다음을 맞혀요.'],
 ['영어','집에서 소리 내어 말하고 싶은 영어 단어를 세 개 골라요.','아이가 골라 준 물건을 부모가 영어로 말하면 아이가 찾아요.'],
 ['마음','친구가 장난감을 먼저 쓰고 있을 때 어떻게 부탁하면 좋을까요?','아이가 부탁하는 사람과 듣는 사람 역할을 번갈아 해요.'],
 ['수 비교','숟가락과 포크를 하나씩 짝지으면 어느 쪽이 남나요?','남은 수와 전체 수를 어떻게 알았는지 설명해 봐요.'],
 ['과학','얼음 한 조각을 접시 두 곳에 놓으면 어디서 더 빨리 녹을까요?','안전한 곳에서 관찰하고 예상과 실제 결과를 비교해요.'],
 ['문해','책의 그림만 보고 다음에 어떤 일이 있을지 생각해요.','책을 읽은 뒤 처음 예상과 달랐던 부분을 말해요.'],
 ['생활','외출 전에 꼭 가져가야 할 물건은 무엇일까요?','가는 장소나 날씨가 바뀌면 필요한 물건이 어떻게 바뀌는지 이야기해요.'],
 ['음악','피아노에서 낮은 소리와 높은 소리를 번갈아 눌러요.','부모가 짧은 순서를 쳐 주고 아이가 새 순서를 만들어요.'],
 ['선택','장난감 두 개 중 하나만 가져갈 수 있다면 무엇을 고를까요?','선택한 까닭을 말하고 부모는 다른 선택의 이유도 이야기해요.'],
 ['수·그림','상자 안에 공이 4개 있고 두 개를 더 넣으면 어떻게 셀까요?','하나씩 세는 방법과 4부터 이어 세는 방법을 번갈아 해요.']
];
const familyTalkSchool86=[
 ['수학 원리','42에서 17을 빼는 방법을 두 가지로 설명해 보세요.','십의 자리와 일의 자리를 나누는 방법, 수직선에서 이동하는 방법을 비교해요.'],
 ['문해력','오늘 읽은 글에서 가장 중요한 문장은 무엇인가요?','그 문장을 고른 이유와 다른 문장의 역할을 함께 이야기해요.'],
 ['경제','같은 과자 두 봉지가 크기와 가격이 다르다면 어떤 것이 더 유리할까요?','한 조각이나 100g 기준으로 가격을 비교하고 실제 필요량도 생각해요.'],
 ['과학','비가 온 뒤 바닥의 물은 어디로 갔을까요?','그늘과 햇빛 아래에서 관찰할 실험을 아이가 직접 설계해 봐요.'],
 ['영어','가족 여행에서 길을 묻는 짧은 영어 대화를 만들어 봐요.','부모와 아이가 여행자와 안내자 역할을 번갈아 해요.'],
 ['의사 결정','한 시간의 여가를 공부, 운동, 게임으로 나눈다면 어떻게 나눌까요?','선택에는 무엇을 포기하는지도 포함된다는 점을 이야기해요.'],
 ['금융 기초','용돈을 일부 쓰고 일부 저축한다면 어떤 목표를 정할까요?','필요한 시기와 금액에 따라 저축 계획을 함께 계산해 봐요.'],
 ['읽기·추론','책이나 뉴스의 제목만 보고 어떤 내용일지 예상해요.','본문을 확인한 뒤 사실과 본인의 추측을 구분해 말해요.'],
 ['수학·측정','집에서 길이가 다른 물건 두 개를 정확히 비교하려면?','단위가 다른 표시를 바꾸어 비교하는 이유를 설명해요.'],
 ['역사·관찰','옛날과 지금의 생활 도구 하나를 비교해 볼까요?','모양이 왜 달라졌는지, 달라지지 않은 기능은 무엇인지 말해요.'],
 ['사회·규칙','가족이 함께 쓰는 물건의 규칙을 새로 정한다면?','모두에게 공평한지 다른 사람이 어떻게 느낄지 검토해요.'],
 ['금융 기초','회사 주식을 산다는 말은 무엇을 의미할까요?','회사의 일부를 가진다는 의미와 가격이 달라질 수 있다는 점을 함께 설명해요. 실제 투자는 하지 않아요.'],
 ['문제 해결','오늘 문제 중 어려웠던 하나를 부모에게 가르쳐 주세요.','정답보다 처음 생각, 막힌 곳, 바꾼 방법을 천천히 설명해요.'],
 ['자산·선택','집, 예금, 채권, 주식은 모두 같은 성격일까요?','필요할 때 현금으로 바꾸기 쉬운지와 손실 가능성을 가상의 예로 이야기해요.']
];
function familyTalkChoices91(g,day){if(!validReflectionDay(day)||!Number.isFinite(Date.parse(day+'T00:00:00Z'))||new Date(day+'T00:00:00Z').toISOString().slice(0,10)!==day)return [];const pool=g<1?familyTalkPreschool86:familyTalkSchool86,i=((preschoolEpoch(day)*2%pool.length)+pool.length)%pool.length;return [pool[i],pool[(i+1)%pool.length],g<1?['오늘 놀이','오늘 가장 재미있었던 놀이를 부모님께 보여 줄까요?','아이에게 먼저 생각을 듣고, 물건이나 그림으로 한 가지 다른 방법을 함께 해 봐요.']:['오늘 배운 것','오늘 배운 문제 하나를 부모님에게 직접 가르쳐 주세요.','처음 생각한 방법, 그 이유, 다른 방법을 차례로 이야기해요. 부모님도 질문 하나를 해 보세요.']]}
function familyTalk86(g,day=today()){const choices=familyTalkChoices91(g,day);if(!choices.length)return '';const localEdit=!parentMode&&day===today(),ready=localEdit&&!!familyTalk91Anchor(state,day,g),saved=localEdit?familyTalk91Saved(state,day):null;return '<section class="family-talk86"><h2>💬 오늘의 가족 생각 나누기</h2><p>정답이나 점수 없이, 아이가 먼저 생각하고 부모가 질문해요. 하루 5분, 원하는 한 가지면 충분해요.</p>'+choices.slice(0,1).map(([cat,q,guide])=>'<article><strong>'+cat+'</strong><h3>'+q+'</h3><p>함께 해보기: '+guide+'</p></article>').join('')+(choices.length>1?'<details class="family-alternate125"><summary>다른 이야기 주제</summary>'+choices.slice(1,2).map(([cat,q,guide])=>'<article><strong>'+cat+'</strong><h3>'+q+'</h3><p>함께 해보기: '+guide+'</p></article>').join('')+'</details>':'')+(localEdit?(saved?'<p>✓ 오늘의 가족 대화가 저장되었어요.</p><button onclick="familyTalk91Open()">가족 대화 보기</button>':ready?'<button onclick="familyTalk91Open()">함께 생각하고 기록하기</button>':'<p class="muted">오늘 학습 또는 일일 놀이를 마치면 배운 것과 대화를 기록할 수 있어요.</p>'):'')+'</section>'}

function familyReason86(q){if(!q)return '';const cat=q.category||q.subject;return ({number:'그 답을 어떻게 세었는지 아빠·엄마에게 손가락이나 물건으로 보여 주세요.',shape:'모양의 어떤 특징을 보고 골랐는지 말해요.',pattern:'무슨 규칙이 반복되는지 설명하고 다음 규칙도 만들어 봐요.',korean:'문장이나 그림에서 어떤 단서를 찾았는지 이야기해요.',english:'그 영어 말이 어떤 상황에서 쓰이는지 부모와 말해 봐요.',life:'다른 선택을 했다면 어떤 일이 생길지 이야기해요.'}[cat]||'어떻게 생각했는지 다른 방법도 함께 말해 봐요.')}

function preFeedback87(kind,text){const el=$('pre-feedback');if(!el)return;el.textContent=text;if(kind==='success')renderCuriosity122();el.setAttribute?.('data-feedback-kind',kind);if(typeof window!=='undefined'&&typeof el.getBoundingClientRect==='function'){const r=el.getBoundingClientRect(),dock=activeStudyPanel()?.querySelector?.('.study-action-dock93'),edge=dock&&typeof getComputedStyle==='function'&&getComputedStyle(dock).position==='fixed'?dock.getBoundingClientRect().top:innerHeight;if(r.bottom>edge||r.top<0)el.scrollIntoView?.({block:'nearest',behavior:'auto'})}}
// After marking the choice and enabling Next, its final height can grow
// on 320px screens. Reveal the final action, not the pre-mark geometry.
function revealPreschoolNext104(){
 if(typeof window==='undefined'||typeof getComputedStyle!=='function')return;
 const panel=activeStudyPanel(),dock=panel?.querySelector?.('.study-action-dock93');
 if(!dock||getComputedStyle(dock).position!=='static')return;
 const reveal=()=>{if(activeStudyPanel()===panel&&getComputedStyle(dock).position==='static'&&dock.getBoundingClientRect().bottom>innerHeight-10)dock.scrollIntoView?.({block:'end',behavior:'auto'})};
 reveal();if(typeof requestAnimationFrame==='function')requestAnimationFrame(reveal)
}
function preWrong87(i){for(const [j,b] of Array.from(document.querySelectorAll?.('#app .pre-choices button')||[]).entries())b.classList.toggle('pre-wrong',j===i)}

// Daily preschool plans are frozen once first completed; legacy participation is never reconstructed.
const preCalendarModes88=['daily','challenge-daily','matched-daily'];
const preModeLabel88={daily:'기본 놀이','challenge-daily':'도전 놀이','matched-daily':'맞춤 놀이'};
function validPreCalendar88(x){return x===undefined||!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([day,entry])=>/^\d{4}-\d{2}-\d{2}$/.test(day)&&!!entry&&typeof entry==='object'&&!Array.isArray(entry)&&Object.entries(entry).every(([mode,r])=>preCalendarModes88.includes(mode)&&r?.version===1&&Array.isArray(r.ids)&&r.ids.length===5&&new Set(r.ids).size===5&&r.ids.every(id=>!!preschoolLookup89(id))&&Array.isArray(r.items)&&r.items.length===r.ids.length&&r.items.every((q,i)=>q?.id===r.ids[i]&&typeof q.prompt==='string'&&q.prompt.length<=500&&typeof q.audio==='string'&&q.audio.length<=120&&['correct','attempted','skipped','unknown'].includes(q.outcome))&&Array.isArray(r.reviewIds)&&r.reviewIds.every(id=>r.ids.includes(id))&&(r.similar89===undefined||Number.isInteger(r.similar89)&&r.similar89>=0&&r.similar89<32)&&validFamilyTalk91(r.familyTalk91,day,'preschool'))&&Object.values(entry).filter(r=>r.familyTalk91).length<=1)}
function preDone88(s){const id=s.ids[s.index],v=s.answered?'c':s.tried?.includes(id)?'a':'s',a=(s.done88||[]).slice();a[s.index]=v;return a}
function preCalendarRecord88(s,done){return {version:1,ids:s.ids.slice(),...(s.similar89?{similar89:s.similar89}:{}),reviewIds:(s.reviewIds||[]).slice(),items:s.ids.map((id,i)=>{const q=preschoolAll84.find(x=>x.id===id);return {id,prompt:q.q,audio:q.audio||'',outcome:({c:'correct',a:'attempted',s:'skipped'}[done[i]])||(s.tried?.includes(id)?'attempted':'unknown')}})}}
function preCalendarStore88(p,s,done){if(!preCalendarModes88.includes(s.mode)||p.preschoolDaily88?.[s.day]?.[s.mode])return p.preschoolDaily88;return {...p.preschoolDaily88,[s.day]:{...p.preschoolDaily88?.[s.day],[s.mode]:preCalendarRecord88(s,done)}}}
function preReplay88(p,day,mode){const old=p.preschoolDaily88?.[day]?.[mode];return old?{version:2,day,mode,ids:old.ids.slice(),reviewIds:old.ids.slice(),index:0,answered:false,interacted:false,tried:[],replay88:true}:null}
function calendarDayStatus88(p,id,day,g){g=familyTalk91Grade92(p,day,g);if(g>=1){const r=p.records?.[day];if(!r)return '미배정';const a=Object.values(r.answers||{}).filter(x=>!x.hintPending).length,n=r.targets?.reduce((x,y)=>x+y,0)||0;return n===0?'휴식':a>=n?'완료':a?'학습 중':'배정됨'}const past=p.preschoolDaily88?.[day],joined=(p.preschoolDays||[]).includes(day)||!!p.preschoolParticipation?.[day]?.free?.length;if(past)return joined?'완료':'놀이 종료';if(joined)return '참여 기록';if(preCalendarModes88.some(mode=>readPreschoolSession(day,mode)))return '학습 중';return day>today()?'예정':'미배정'}
function calendarSummary88(p,day,g,includePending=true){g=familyTalk91Grade92(p,day,g);if(g>=1){const r=p.records?.[day];if(!r)return '<p>이 날짜에 저장된 학습 계획이 없습니다. 새 문제를 생성하지 않습니다.</p>';const counts=r.targets.map((n,i)=>{const s=subjects[i],done=Object.entries(r.answers||{}).filter(([k,v])=>k.startsWith(s+':')&&!v.hintPending).length;return '<p><strong>'+s+'</strong> · '+done+'/'+n+'문항 · '+studyLevelName(frozenPlanLevel(r,s))+'</p>'});const localPast=includePending&&p===state&&day<today();const rows=Object.entries(r.questions||{}).filter(([k])=>!localPast||!r.answers?.[k]).map(([k,q])=>{const a=r.answers?.[k],label=a?(a.hintPending?'다시 생각 중':a.last?'완료 · 맞혔어요':'완료 · 다시 배워요'):'미풀이';return '<details><summary>'+learningEscape(k.split(':')[0])+' '+(Number(k.split(':')[1])+1)+'번 · '+label+'</summary><p>'+learningEscape(q.q||'')+'</p>'+(a&&!a.hintPending?'<p class="muted">처음 풀이: '+(a.first?'맞혔어요':'다시 생각했어요')+'</p>':'')+'</details>'});return counts.join('')+familyTalk91DraftButton92(p,day,g,includePending)+familyTalk91SavedMarkup(familyTalk91Saved(p,day))+(localPast?pastPlanReadOnly78(r,day):'')+(rows.length?'<div class="calendar-history88">'+rows.join('')+'</div>':localPast&&Object.keys(r.questions||{}).length?'':'<p>이전 기록에는 문제 원문이 저장되어 있지 않습니다.</p>')}
 const records=p.preschoolDaily88?.[day],rows=Object.entries(records||{}).map(([mode,r])=>'<article><h3>'+preModeLabel88[mode]+'</h3>'+r.items.map((q,i)=>'<details><summary>'+(i+1)+'번 · '+({correct:'완료',attempted:'다시 생각했어요',skipped:'건너뜀',unknown:'이전 진행 미확인'}[q.outcome])+(q.id.startsWith('h93-')?' · '+placementLabel85(preschoolLookup89(q.id)?.tier):q.id.startsWith('c84-')?' · 도전':' · 기본')+(r.reviewIds.includes(q.id)?' · 복습':r.similar89&(1<<i)?' · 유사 연습':'')+'</summary><p>'+learningEscape(q.prompt)+'</p>'+(q.audio&&['correct','attempted'].includes(q.outcome)?'<p>듣기 표현: '+learningEscape(q.audio)+'</p>':'')+'</details>').join('')+'</article>');const pending=includePending?preCalendarModes88.map(mode=>readPreschoolSession(day,mode)).filter(Boolean):[];for(const s of pending){if(records?.[s.mode])continue;rows.push('<article><h3>'+preModeLabel88[s.mode]+' · 진행 중 '+(s.index+1)+'/'+s.ids.length+'</h3><p>이날의 배정 문제는 그대로 임시 저장되어 있습니다.</p>'+(day===today()&&!parentMode?'<button onclick="preschoolStart(\''+s.mode+'\')">이어하기</button>':'')+'</article>')}
 const draft=familyTalk91DraftButton92(p,day,g,includePending);if(draft)rows.unshift(draft);const conversation=familyTalk91Saved(p,day);if(conversation)rows.unshift(familyTalk91SavedMarkup(conversation));if(p.preschoolParticipation?.[day]?.free?.length)rows.push('<p>자유 놀이 참여: '+p.preschoolParticipation[day].free.map(c=>learningEscape(preschoolCategories[c][1])).join(', ')+'</p>');if(!rows.length&&(p.preschoolDays||[]).includes(day))return '<p>이전 형식의 놀이 참여 날짜만 남아 있습니다. 문제를 추정하거나 복원하지 않습니다.</p>';return rows.length?rows.join(''):'<p>기록이 없습니다. 지난 날짜나 아직 오지 않은 날짜에 새 문제를 생성하지 않습니다.</p>'}
let calendarMonth88=null,calendarSelected88=null;
function calendarDate88(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function calendarStrip88(){const now=new Date(today()+'T12:00:00'),g=grade(today()),ds=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()-6+i);return calendarDate88(d)});return '<section class="calendar-strip88"><div class="calendar-actions142"><button onclick="learningCalendar88()" class="calendar-open88">📅 일자별 학습 달력</button><button id="child-diary" class="diary-open142" type="button" onclick="diaryScreen138()">📔 일기 쓰기</button></div><div class="calendar-week88">'+ds.map(day=>{const status=calendarDayStatus88(state,activeProfile,day,g);return '<button onclick="learningCalendar88(\''+day+'\')" aria-label="'+day+' '+status+'" class="'+(day===today()?'today88':'')+'"><strong>'+Number(day.slice(-2))+'</strong><small>'+status+'</small></button>'}).join('')+'</div></section>'}
function learningCalendar88(day=today()){if(storageBlocked||archiveBootPending||!/^\d{4}-\d{2}-\d{2}$/.test(day)||!flushDrafts79())return;stopVoice();draftReset();current=null;preschoolSession=null;calendarSelected88=day;calendarMonth88=new Date(day.slice(0,7)+'-01T12:00:00');placeAppForIntro(false);markMainMenu(parentMode?'parent-report-nav':'child-home');renderCalendar88()}
function calendarShift88(n){if(!calendarMonth88||![1,-1].includes(n))return;calendarMonth88.setMonth(calendarMonth88.getMonth()+n);renderCalendar88()}
function calendarSelect88(day){if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return;calendarSelected88=day;renderCalendar88()}
function renderCalendar88(){const m=calendarMonth88,y=m.getFullYear(),n=m.getMonth(),g=grade(calendarSelected88),last=new Date(y,n+1,0).getDate(),first=new Date(y,n,1).getDay();$('app').innerHTML='<section class="calendar-view88"><h2>📅 일자별 학습 달력</h2><p>저장된 문제와 풀이는 그대로 보존하고 새 날짜에 새로운 수준을 반영합니다.</p><div class="calendar-month88"><button onclick="calendarShift88(-1)" aria-label="이전 달">◀</button><strong>'+y+'년 '+(n+1)+'월</strong><button onclick="calendarShift88(1)" aria-label="다음 달">▶</button></div><div class="calendar-grid88">'+['일','월','화','수','목','금','토'].map(x=>'<span>'+x+'</span>').join('')+'<span></span>'.repeat(first)+Array.from({length:last},(_,i)=>{const day=calendarDate88(new Date(y,n,i+1,12)),status=calendarDayStatus88(state,activeProfile,day,grade(day));return '<button aria-pressed="'+(day===calendarSelected88)+'" data-date88="'+day+'" onclick="calendarSelect88(\''+day+'\')" aria-label="'+day+' '+status+'">'+(i+1)+'<small>'+status+'</small></button>'}).join('')+'</div><div id="calendar-detail88"><h3>'+calendarSelected88+' 학습 기록</h3>'+calendarSummary88(state,calendarSelected88,g)+'</div><button onclick="'+(parentMode?'navigate(parentDashboard)':'navigate(todayLearning)')+'">'+(parentMode?'부모 리포트로':'오늘 학습으로')+'</button></section>';screenStart()}

function serverCalendar88(p,id,from,end,source='server'){const days=[...new Set([...Object.keys(p.records||{}),...Object.keys(p.preschoolDaily88||{}),...(p.preschoolDays||[]),...Object.keys(p.preschoolParticipation||{})])].filter(day=>day>=from&&day<=end).sort().reverse();return '<h3>📅 '+(source==='local'?'이 기기':'서버')+' 일자별 학습 기록</h3><p class="muted">저장된 날짜만 표시합니다. 이 기기의 임시 입력이나 기록을 바꾸지 않습니다.</p>'+(days.length?days.map(day=>'<details class="calendar-history88"><summary>'+learningEscape(day)+'</summary>'+calendarSummary88(p,day,cloudReportGrade(p,id,day),false)+'</details>').join(''):'<p>기간 내 날짜별 저장 기록 없음</p>')}


// Optional family conversation anchored to already saved daily learning.
// A new note never creates a study plan, scores or rewards.
function validFamilyTalk91(x,day,stage=null){if(x===undefined)return true;if(!x||x.version!==1||x.day!==day||!validReflectionDay(day)||!['school','preschool'].includes(x.stage)||stage&&x.stage!==stage||!Number.isInteger(x.choice)||x.choice<0||x.choice>2||typeof x.child!=='string'||!x.child.trim()||x.child.length>300||typeof x.together!=='string'||x.together.length>250)return false;const c=familyTalkChoices91(x.stage==='school'?1:0,day)[x.choice];return !!c&&x.topic===c[0]&&x.prompt===c[1]&&x.guide===c[2]}
function familyTalk91Saved(profile,day){const a=profile.records?.[day]?.familyTalk91;if(a&&validFamilyTalk91(a,day))return a;return Object.values(profile.preschoolDaily88?.[day]||{}).map(r=>r.familyTalk91).find(r=>r&&validFamilyTalk91(r,day))||null}
function familyTalk91Anchor(profile,day,g){if(g>=1){const p=profile.records?.[day];return p&&Object.values(p.answers||{}).some(a=>typeof a.first==='boolean'&&!a.hintPending)?p:null}const rows=profile.preschoolDaily88?.[day];if(!rows)return null;return Object.values(rows).find(r=>r.familyTalk91)||Object.values(rows).find(r=>r.items?.some(i=>['correct','attempted'].includes(i.outcome)))||null}
function familyTalk91SavedMarkup(note){if(!note||!validFamilyTalk91(note,note.day))return '';const e=learningEscape;return '<article class="family-note91"><h3>💬 함께한 생각 · '+e(note.day)+'</h3><p><strong>'+e(note.topic)+'</strong> · '+e(note.prompt)+'</p><p><b>아이의 생각</b><br>'+e(note.child)+'</p>'+(note.together?'<p><b>함께 이야기한 것</b><br>'+e(note.together)+'</p>':'')+'<small>점수나 보상과 관계없는 가족 기록입니다.</small></article>'}
let familyTalkSession91=null;
function familyTalk91DraftKey(day,choice){return 'family-talk91:'+day+':'+choice}
function familyTalk91Open(choice=null,day=today()){if(parentMode||storageBlocked||archiveBootPending||!validReflectionDay(day)||day>today()||!flushDrafts79())return false;const g=familyTalk91Grade92(state,day,grade(day)),saved=familyTalk91Saved(state,day),anchor=familyTalk91Anchor(state,day,g);if(!anchor&&!saved)return false;const pending=familyTalk91DraftChoice92(activeProfile,day);if(day<today()&&!saved&&pending===null)return false;const choices=familyTalkChoices91(g,day);if(choice===null||day<today()&&!saved&&!familyTalk91HasDraft92(activeProfile,day,choice))choice=pending??2;if(!Number.isInteger(choice)||choice<0||choice>=choices.length)return false;
 stopVoice();draftReset();current=null;preschoolSession=null;practiceSession=null;placeAppForIntro(false);markMainMenu('child-home');familyTalkSession91={profile:activeProfile,day,g,choice};
 const ch=choices[choice],e=learningEscape;$('app').innerHTML='<section class="family-talk86 family-screen91"><h2>💬 가족 생각 나누기</h2><p>'+day+' · 우리 가족만의 기록</p>'+(saved?familyTalk91SavedMarkup(saved):'<p>아이가 먼저 이야기하고 부모님은 이유를 물어봐요. 자판으로 적거나 마이크에 이야기해 보세요. 부모님도 아이의 말을 그대로 적어 줄 수 있어요.</p><div class="family-select91">'+choices.map(([cat,q],i)=>'<button type="button" aria-pressed="'+(choice===i)+'" onclick="familyTalk91Open('+i+',\''+day+'\')">'+e(cat)+'</button>').join('')+'</div><article><h3>'+e(ch[1])+'</h3><p>'+e(ch[2])+'</p></article><button onclick="familyTalk91Listen()">🔊 질문 듣기</button><label for="family-child91">① 아이의 생각</label><textarea id="family-child91" rows="3" maxlength="300" placeholder="아이가 말한 생각 또는 방법"></textarea>'+noteVoiceControls127('family-child91','아이 생각 말하기')+'<label for="family-together91">② 함께 나눈 이야기 (선택)</label><textarea id="family-together91" rows="3" maxlength="250" placeholder="부모의 질문, 같이 해 본 일, 오늘의 추억"></textarea>'+noteVoiceControls127('family-together91','함께 나눈 이야기 말하기')+'<p class="muted">정답·점수·별·코인에 반영하지 않아요. 저장한 대화는 달력과 부모 리포트에서 읽을 수 있어요.</p><button type="button" onclick="familyTalk91Save()">가족 대화 저장</button>')+'<p id="feedback" role="status"></p><button onclick="navigate(todayLearning)">오늘 학습으로</button></section>';
 if(!saved)draftBind({key:familyTalk91DraftKey(day,choice),ids:['family-child91','family-together91']});screenStart();return true}
function familyTalk91Save(){const s=familyTalkSession91;if(parentMode||!s||s.profile!==activeProfile||holdLearning()||draftConflict()||!flushDrafts79())return false;if(s.day>today()||s.day<today()&&familyTalk91DraftChoice92(activeProfile,s.day)===null)return false;const anchor=familyTalk91Anchor(state,s.day,s.g);if(!anchor||familyTalk91Saved(state,s.day))return false;const child=$('family-child91')?.value.trim()||'',together=$('family-together91')?.value.trim()||'',c=familyTalkChoices91(s.g,s.day)[s.choice];if(!child||child.length>300||together.length>250){$('feedback').textContent='아이의 생각을 한마디 적어 주세요.';return false}const note={version:1,day:s.day,stage:s.g<1?'preschool':'school',choice:s.choice,topic:c[0],prompt:c[1],guide:c[2],child,together};if(!validFamilyTalk91(note,s.day))return false;anchor.familyTalk91=note;if(!save(true)){delete anchor.familyTalk91;$('feedback').textContent='저장하지 못했어요. 임시 입력은 그대로예요. 다시 시도해 주세요.';return false}draftClear();familyTalk91Open(s.choice,s.day);$('feedback').textContent='오늘 함께 나눈 생각이 저장되었어요.';return true}

function familyTalk91Listen(){const s=familyTalkSession91;if(!s||s.profile!==activeProfile)return false;return speak(familyTalkChoices91(s.g,s.day)[s.choice][1])}

function familyTalk91Report(p,from,end){const days=[...new Set([...Object.keys(p.records||{}),...Object.keys(p.preschoolDaily88||{})])].filter(d=>d>=from&&d<=end).sort().reverse(),notes=days.map(d=>familyTalk91Saved(p,d)).filter(Boolean);return '<section class="family-talk86"><h2>💬 가족 대화 기록</h2><p>기간 내 '+notes.length+'일 · 최근 5일 표시 · 점수와 별개</p>'+(notes.length?notes.slice(0,5).map(familyTalk91SavedMarkup).join(''):'<p>저장된 대화가 아직 없어요.</p>')+'</section>'}

function familyTalk91HasDraft92(id,day,choice){const d=readDraft(id,familyTalk91DraftKey(day,choice));return !!(d?.['family-child91']||d?.['family-together91'])}
function familyTalk91DraftChoice92(id,day){return [0,1,2].find(i=>familyTalk91HasDraft92(id,day,i))??null}
function familyTalk91Grade92(p,day,fallback){return p.records?.[day]?.grade??(p.preschoolDaily88?.[day]?0:fallback)}
function familyTalk91DraftButton92(p,day,g,includePending){g=familyTalk91Grade92(p,day,g);if(!includePending||parentMode||p!==state||day>today()||familyTalk91Saved(p,day)||!familyTalk91Anchor(p,day,g)||familyTalk91DraftChoice92(activeProfile,day)===null)return '';return '<button type="button" onclick="familyTalk91Open(null,\''+day+'\')">💬 가족 대화 임시 글 이어쓰기</button>'}
