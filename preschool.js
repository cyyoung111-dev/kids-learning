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
const preschoolAll84=preschoolBank2.concat(preschoolChallenge84);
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
function preschoolChallengeRotation84(day,profileId,mode,profile,pending=[]){const base=preschoolIds(day,profileId,preschoolBase84(mode)),last={...(profile.preschoolChallengeExposure84||{})};for(const s of pending)if(s.day===day)for(const id of s.ids)last[id]=day;const ids=[],reviewIds=[];for(const b of base){const cat=preschoolBank2.find(q=>q.id===b).category;const pool=preschoolChallenge84.filter(q=>q.category===cat).map(q=>q.id),offset=((preschoolEpoch(day)%pool.length)+pool.length)%pool.length;const order=pool.slice(offset).concat(pool.slice(0,offset)).filter(x=>!ids.includes(x));order.sort((a,b)=>(rotationRecent78(last[a],day)?last[a]:'').localeCompare(rotationRecent78(last[b],day)?last[b]:''));const id=order[0];ids.push(id);if(rotationRecent78(last[id],day))reviewIds.push(id)}return {ids,reviewIds}}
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
 return '<p>최근 '+days+'일 · '+from+' ~ '+end+'</p><button onclick="parentDashboard(7)">최근 7일</button><button onclick="parentDashboard(30)">최근 30일</button><div class="metrics"><article>일일 놀이<strong>'+r.daily+'일</strong></article><article>자유 놀이<strong>'+r.free+'일</strong></article></div><h3>실제로 답을 골라 본 영역</h3><div class="pre-report">'+r.areas.map(a=>'<article><strong>'+preschoolCategories[a.category][0]+' '+preschoolCategories[a.category][1]+'</strong><p>일일 '+a.daily+'일 · 자유 '+a.free+'일</p></article>').join('')+'</div>'+preschoolPlacementSummary85(state)+(r.legacy?'<p>이전 형식 참여 '+r.legacy+'일은 영역 정보가 없어 일수에만 포함합니다.</p>':'')+'<p class="muted">완료한 놀이에서 보기 선택에 참여한 날을 집계합니다. 건너뛰기만 한 영역은 제외하며, 정답률이나 능력 등급은 기록하지 않습니다.</p>'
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
 for(const mode of preschoolAllModes84)if(mode!==except)try{
  const raw=localStorage.getItem(draftStorageKey(activeProfile,preschoolProgressKey(day,mode))),p=JSON.parse(JSON.parse(raw||'null')?.progress||'null');
  if(validPreschoolSession(p,day,mode))rows.push(p)
 }catch{}
 return rows
}
function preschoolProgressKey(day,mode){return 'preschool-play-v2:'+day+':'+mode}
function validPreschoolSession(x,day,mode){return !!x&&x.version===2&&x.day===day&&x.mode===mode&&preschoolAllModes84.includes(mode)&&Array.isArray(x.ids)&&x.ids.length===(preschoolBase84(mode)==='daily'?5:3)&&new Set(x.ids).size===x.ids.length&&x.ids.every(id=>(mode==='matched-daily'?preschoolAll84:preschoolIsChallenge84(mode)?preschoolChallenge84:preschoolBank2).some(q=>q.id===id))&&Number.isInteger(x.index)&&x.index>=0&&x.index<x.ids.length&&typeof x.answered==='boolean'&&typeof x.interacted==='boolean'&&(x.reviewIds===undefined||Array.isArray(x.reviewIds)&&new Set(x.reviewIds).size===x.reviewIds.length&&x.reviewIds.every(id=>x.ids.includes(id)))&&(x.tried===undefined||(Array.isArray(x.tried)&&new Set(x.tried).size===x.tried.length&&x.tried.every(id=>x.ids.slice(0,x.index+1).includes(id))))}
function readPreschoolSession(day,mode){try{const x=JSON.parse(readDraft(activeProfile,preschoolProgressKey(day,mode))?.progress||'null');return validPreschoolSession(x,day,mode)?x:null}catch{return null}}
function savePreschoolSession(x){return validPreschoolSession(x,x.day,x.mode)&&writeDraft(activeProfile,preschoolProgressKey(x.day,x.mode),{progress:JSON.stringify(x)})}
function preschoolHome(){markMainMenu('child-home');placeAppForIntro(true);stopVoice();draftReset();current=null;preschoolSession=null;$('app').innerHTML='<span id="kids-cloud-idle-home" hidden></span><p id="kids-cloud-child-status" role="status" hidden></p>'+placementHome85()+'<section class="preschool-intro"><h2>입학 전 놀이 학습 🌱</h2>'+((state.preschoolDays||[]).includes(today())?'<p>오늘 놀이를 끝냈어요. 더 놀아도 좋아요!</p>':'')+'<button onclick="preschoolStart(\'daily\')">'+(readPreschoolSession(today(),'daily')?'그림 놀이 이어하기':'그림 놀이 시작')+'</button><button class="pre-challenge84" onclick="preschoolStart(\'challenge-daily\')">'+(readPreschoolSession(today(),'challenge-daily')?'🚀 도전 놀이 이어하기':'🚀 도전 놀이 시작')+'</button><p>기본이 쉽다면 도전 놀이! 수 비교·덧뺄셈 원리·문장 이해·영어 표현·규칙을 생각해요. 두 단계 모두 5문항, 점수는 없어요.</p></section>'+explorerRewardPanel(state,true);if(typeof kidsAutoIdleEntered==='function')kidsAutoIdleEntered()}
function preschoolGameHub(){if(!preschoolActive()||parentMode)return;markMainMenu('child-game');placeAppForIntro(false);stopVoice();draftReset();current=null;preschoolSession=null;const games=Object.entries(preschoolCategories).map(([id,[icon,title]])=>[id,icon,title]);$('app').innerHTML='<section><h2>그림 놀이터 🎮</h2><div class="preschool-playguide83">'+explorerPortrait(profileCharacter(activeProfile),profileAccessory(activeProfile),true,profileBackground(activeProfile),'idle')+'<p>오늘은 어디로 놀러 갈까요? 원하는 그림을 골라요. 짧게 세 놀이씩, 시험 점수는 없어요.</p></div><div class="game-hub-grid preschool-playgrid83">'+games.map(([id,icon,title])=>{const pending=readPreschoolSession(today(),id);return '<article class="game-card playground-station">'+playgroundScene83(id)+'<h3>'+icon+' '+title+'</h3>'+(pending?'<p class="playground-tag">이어 놀기 · '+(pending.index+1)+'번째</p>':'<p>그림과 소리를 만나요.</p>')+'<button onclick="preschoolStart(\''+id+'\')">'+title+(pending?' 이어하기':' 시작')+'</button><button class="pre-challenge84" onclick="preschoolStart(\'challenge-'+id+'\')">🚀 '+(readPreschoolSession(today(),'challenge-'+id)?'도전 이어하기':'도전하기')+'</button></article>'}).join('')+'</div>'+pianoCard85()+'</section>'}
function preschoolStart(mode='daily'){
 if(!preschoolActive()||parentMode||holdLearning()||!preschoolAllModes84.includes(mode))return;const day=today();
 let x=readPreschoolSession(day,mode);if(!x){const rotation=(mode==='matched-daily'?preschoolMatchedRotation85:preschoolIsChallenge84(mode)?preschoolChallengeRotation84:preschoolRotatedIds78)(day,activeProfile,mode,state,preschoolPending78(day,mode));x={version:2,day,mode,...rotation,index:0,answered:false,interacted:false,tried:[]}}
 if(!savePreschoolSession(x)){alert('놀이 임시 저장을 확인해 주세요.');return}
 preschoolSession=x;placeAppForIntro(false);preschoolShow()
}
function preschoolCurrent(){
 const s=preschoolSession;if(!s)return null;const q=preschoolAll84.find(x=>x.id===s.ids[s.index]),rot=((preschoolEpoch(s.day)+s.index)%q.opts.length+q.opts.length)%q.opts.length;
 return {...q,opts:q.opts.slice(rot).concat(q.opts.slice(0,rot)),answer:(q.answer-rot+q.opts.length)%q.opts.length}
}
function preschoolShow(){
 if(!preschoolActive()||parentMode||!preschoolSession)return;stopVoice();const s=preschoolSession,q=preschoolCurrent();preschoolIndex=s.index;preschoolAnswered=s.answered;current=null;
 const title=s.mode==='matched-daily'?'🌱 맞춤 놀이':preschoolIsChallenge84(s.mode)?'🚀 도전 놀이':s.mode==='daily'?'그림 놀이터':'자유 그림 놀이';
 $('app').innerHTML='<section class="study-screen" data-study-kind="preschool"><h2>'+title+' '+(s.index+1)+' / '+s.ids.length+'</h2>'+(s.reviewIds?.includes(q.id)?'<p class="muted rotation-review-label">🌱 다시 만나요 · 복습 놀이</p>':'')+'<p id="pre-q"></p><div class="preschool-picture" id="pre-picture" role="img"></div><button onclick="speak(preschoolCurrent().q)">문제 듣기</button>'+(q.audio?'<button onclick="speak(preschoolCurrent().audio,\'en-US\')">영어 듣기</button><button onclick="preschoolTextCue()">소리가 안 들려요</button><p id="pre-cue" hidden></p>':'')+'<button onclick="preschoolReadChoices()">보기 듣기</button>'+'<div class="pre-choices">'+q.opts.map((_,i)=>'<button id="pre-choice-'+i+'" onclick="preschoolAnswer('+i+')"></button>').join('')+'</div><p id="pre-feedback" aria-live="polite"></p><button id="pre-day-changed" hidden onclick="preschoolPause()">오늘 놀이로</button><button id="pre-next" onclick="preschoolNext()" '+(s.answered?'':'disabled')+'>다음 놀이</button><button onclick="preschoolNext(true)">건너뛰기</button><button onclick="preschoolPause()">쉬기</button></section>';
 $('pre-q').textContent=q.q;$('pre-picture').textContent=q.picture;$('pre-picture').setAttribute?.('aria-label',q.picture);q.opts.forEach((v,i)=>$('pre-choice-'+i).textContent=v);if(s.answered){$('pre-feedback').textContent='잘했어요! '+q.opts[q.answer]+(q.explain?' · '+q.explain:' · 다음 놀이로 가도 좋아요.');preschoolMarkCorrect(q)}syncStudyLayout(null,'')
}
function preschoolReadChoices(){const q=preschoolCurrent();if(q)speak(q.opts.map((v,i)=>(i+1)+'번, '+v).join('. '))}
function preschoolTextCue(){const q=preschoolCurrent();if(!q?.audio)return;const el=$('pre-cue');el.textContent='영어 글자: '+q.audio+' · 어른과 함께 읽어 봐요.';el.hidden=false}
function preschoolPause(){if(preschoolBase84(preschoolSession?.mode||'')==='daily')preschoolHome();else preschoolGameHub();screenStart()}
function preschoolMarkCorrect(q){for(let i=0;i<q.opts.length;i++){const b=$('pre-choice-'+i);if(!b)continue;b.disabled=true;b.setAttribute?.('aria-pressed',String(i===q.answer));if(i===q.answer)b.classList?.add('pre-correct')}}
function preschoolDayBoundary80(){
 const s=preschoolSession;if(!s||s.day===today())return false;stopVoice();$('pre-feedback').textContent='날짜가 바뀌었어요. 이전 놀이 진행은 보존했습니다. 오늘 놀이를 시작해요.';const b=$('pre-day-changed');if(b)b.hidden=false;return true
}
function preschoolAnswer(i){
 if(!preschoolActive()||parentMode||!preschoolSession||preschoolDayBoundary80()||preschoolAnswered||holdLearning())return;const q=preschoolCurrent();if(!q.opts[i])return;
 const next={...preschoolSession,interacted:true,answered:i===q.answer,tried:[...new Set([...(preschoolSession.tried||[]),q.id])]};if(!savePreschoolSession(next)){$('pre-feedback').textContent='임시 저장을 확인해 주세요.';return}preschoolSession=next;
 if(next.answered){preschoolAnswered=true;$('pre-feedback').textContent='잘했어요! '+q.opts[q.answer]+(q.explain?' · '+q.explain:'');preschoolMarkCorrect(q);$('pre-next').disabled=false}else $('pre-feedback').textContent='괜찮아요. '+(q.hint||preschoolCategories[q.category][2])
}
function preschoolNext(skip=false){
 if(!preschoolActive()||parentMode||!preschoolSession||preschoolDayBoundary80()||(!skip&&!preschoolAnswered)||holdLearning())return;const s=preschoolSession;
 if(s.index+1<s.ids.length){const next={...s,index:s.index+1,answered:false};if(!savePreschoolSession(next)){$('pre-feedback').textContent='진행 저장 확인 필요';return}preschoolSession=next;preschoolShow();return}
 try{checkAuxRaw(draftStorageKey(activeProfile,preschoolProgressKey(s.day,s.mode)))}catch(e){auxWarning(e);return}
 // Session exposure records include skipped prompts, but never award scores
 // or participation for skipped-only play. Roll all profile fields back on
 // a failed persist; original pending session remains available.
 const oldDays=state.preschoolDays,oldAreas=state.preschoolParticipation,oldExposure=state.preschoolExposure78,oldChallenge=state.preschoolChallengeExposure84,isChallenge=preschoolIsChallenge84(s.mode),isDaily=preschoolBase84(s.mode)==='daily';
 const adv=s.ids.filter(id=>preschoolChallenge84.some(q=>q.id===id)),bas=s.ids.filter(id=>preschoolBank2.some(q=>q.id===id));
 if(adv.length){const last={...oldChallenge};for(const id of adv)if((last[id]||'')<=s.day)last[id]=s.day;state.preschoolChallengeExposure84=last}
 if(bas.length||!oldExposure){const exposure=preschoolExposureMap78(state,activeProfile,s.day);for(const id of bas)if((exposure.last[id]||'')<=s.day)exposure.last[id]=s.day;state.preschoolExposure78=exposure}

 let rewardPlay=false;if(s.interacted){
  if(isDaily)rewardPlay=!(oldDays||[]).includes(s.day);
  if(isDaily)state.preschoolDays=[...new Set([...(oldDays||[]),s.day])];
  const categories=[...new Set((s.tried||[]).map(id=>preschoolAll84.find(q=>q.id===id)?.category).filter(Boolean))];
  if(categories.length){const type=isDaily?'daily':'free',row=oldAreas?.[s.day]||{};state.preschoolParticipation={...oldAreas,[s.day]:{...row,[type]:[...new Set([...(row[type]||[]),...categories])]}}}
 }
 if(!save(true)){if(oldDays===undefined)delete state.preschoolDays;else state.preschoolDays=oldDays;if(oldAreas===undefined)delete state.preschoolParticipation;else state.preschoolParticipation=oldAreas;if(oldExposure===undefined)delete state.preschoolExposure78;else state.preschoolExposure78=oldExposure;if(oldChallenge===undefined)delete state.preschoolChallengeExposure84;else state.preschoolChallengeExposure84=oldChallenge;$('pre-feedback').textContent=studySaveRetrySafe()?'놀이 저장 실패 · 진행을 보존했어요. 다시 눌러 주세요.':'저장 상태가 달라졌어요. 부모 설정에서 백업을 확인해 주세요.';return}
 if(!removeDraft(activeProfile,preschoolProgressKey(s.day,s.mode))){$('pre-feedback').textContent='놀이 기록은 저장했지만 종료 확인에 실패했어요. 다시 눌러도 보상은 중복되지 않아요.';return}preschoolSession=null;preschoolAnswered=false;stopVoice();
 $('app').innerHTML='<section><h2>오늘의 놀이 끝! 🌟</h2><p>즐겁게 함께해서 기뻐요. 오늘은 여기까지만 해도 좋아요.</p>'+(rewardPlay?'<p>🏅 +15 XP · 🪙 +3 코인 획득!</p>'+explorerCelebrationMarkup('오늘의 놀이 완료!'):'')+'<button onclick="'+(isDaily?'navigate(preschoolHome)':'navigate(preschoolGameHub)')+'">놀이 홈</button></section>';screenStart()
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
const placementKey85='preschool-placement85';let placementRun85=null,placementHeard85=false;
const validPlacementAnswers85=a=>Array.isArray(a)&&a.length<=preschoolPlacementBank85.length&&a.every(x=>x===true||x===false||x===null);
function validPreschoolPlacement85(x){return x===undefined||!!x&&x.version===1&&typeof x.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.day)&&validPlacementAnswers85(x.answers)&&x.answers.length===preschoolPlacementBank85.length}
function placementScore85(p){if(!p||!validPreschoolPlacement85(p))return null;return Object.fromEntries(['number','english'].map(skill=>{const tiers=[0,1,2].map(tier=>{const a=p.answers.filter((_,i)=>preschoolPlacementBank85[i].skill===skill&&preschoolPlacementBank85[i].tier===tier);return {correct:a.filter(x=>x===true).length,skipped:a.filter(x=>x===null).length}});let level=null;for(let i=0;i<3;i++){if(tiers[i].skipped)break;if(i===0)level=0;if(tiers[i].correct<2)break;level=Math.min(2,i)}return [skill,{level,tiers}]}))}
function placementLabel85(n){return n===null?'아직 확인 필요':['기초','기본','도전'][n]||'확인 전'}
function preschoolPlacementSummary85(p){const d=p?.preschoolPlacement85,r=placementScore85(d);if(!r)return '<p>숫자·영어 수준은 아직 확인 전입니다.</p>';return '<h3>숫자·영어 맞춤 학습</h3><p>최근 확인 '+d.day+' · 놀이 추천용이며 능력 등급이 아닙니다.</p>'+[['number','숫자'],['english','영어']].map(([k,name])=>{const v=r[k];return '<p><strong>'+name+' · '+placementLabel85(v.level)+'</strong> · '+v.tiers.map((t,i)=>['기초','기본','도전'][i]+' '+t.correct+'/'+(3-t.skipped)+(t.skipped?' (미확인 '+t.skipped+')':'')).join(' / ')+'</p>'}).join('')}
function placementRead85(){try{const r=JSON.parse(readDraft(activeProfile,placementKey85)?.progress||'null');return r?.version===1&&validPlacementAnswers85(r.answers)?r:null}catch{return null}}
function placementStart85(){if(!preschoolActive()||parentMode||holdLearning())return;let r=placementRead85();if(!r){r={version:1,answers:[]};if(!writeDraft(activeProfile,placementKey85,{progress:JSON.stringify(r)}))return}placementRun85=r;placementShow85()}
function placementShow85(){if(!preschoolActive()||parentMode||!placementRun85)return;stopVoice();placementHeard85=false;if(placementRun85.answers.length===preschoolPlacementBank85.length){placementFinish85();return}const i=placementRun85.answers.length,q=preschoolPlacementBank85[i];placeAppForIntro(false);current=null;preschoolSession=null;$('app').innerHTML='<section class="study-screen" data-study-kind="preschool-placement"><h2>🌱 '+(q.skill==='number'?'숫자':'영어 듣기')+' 수준 확인 '+(i+1)+' / '+preschoolPlacementBank85.length+'</h2><p>정답을 보여 주지 않는 짧은 수준 확인이에요. 어려우면 건너뛰어도 괜찮아요!</p><p id="pre85-q"></p><div id="pre85-picture" class="preschool-picture"></div><button onclick="placementReadPrompt85()">🔊 문제 듣기</button>'+(q.audio?'<button id="pre85-audio" onclick="placementAudio85()">🎧 영어 듣기</button><button onclick="placementSubmit85(null)">소리가 안 들려요</button>':'')+'<div class="pre-choices" id="pre85-choices">'+q.opts.map((v,k)=>'<button data-placement-choice="'+k+'" '+(q.audio?'disabled':'')+' onclick="placementSubmit85('+k+')"></button>').join('')+'</div><p id="pre85-feedback" role="status"></p><button onclick="placementSubmit85(null)">모르겠어요 · 건너뛰기</button><button onclick="preschoolHome()">쉬기</button></section>'; $('pre85-q').textContent=q.q;$('pre85-picture').textContent=q.picture;$('pre85-picture').hidden=!q.picture;q.opts.forEach((v,k)=>document.querySelector('[data-placement-choice="'+k+'"]').textContent=v);studyChoiceNumbers($('pre85-choices'));syncStudyLayout(null,'')}
function placementReadPrompt85(){const q=preschoolPlacementBank85[placementRun85?.answers.length];if(q)speak(q.q)}
function placementAudio85(){const q=preschoolPlacementBank85[placementRun85?.answers.length];if(!q?.audio)return;const ok=speak(q.audio,'en-US');if(ok===true){placementHeard85=true;for(const b of $('pre85-choices').querySelectorAll('button'))b.disabled=false}else $('pre85-feedback').textContent='소리가 안 들리면 건너뛰세요. 오답으로 기록하지 않아요.'}
function placementSubmit85(i){if(!preschoolActive()||parentMode||!placementRun85)return;const q=preschoolPlacementBank85[placementRun85.answers.length];if(!q||i!==null&&(!Number.isInteger(i)||i<0||i>=q.opts.length||q.audio&&!placementHeard85))return;const n={version:1,answers:[...placementRun85.answers,i===null?null:i===q.answer]};if(!writeDraft(activeProfile,placementKey85,{progress:JSON.stringify(n)})){$('pre85-feedback').textContent='기록 저장 실패 · 다시 눌러 주세요.';return}placementRun85=n;placementShow85()}
function placementFinish85(){if(!placementRun85||placementRun85.answers.length!==preschoolPlacementBank85.length)return;const old=state.preschoolPlacement85,r={version:1,day:today(),answers:placementRun85.answers.slice()};state.preschoolPlacement85=r;if(!save(true)){if(old===undefined)delete state.preschoolPlacement85;else state.preschoolPlacement85=old;$('app').innerHTML='<section><h2>수준 확인 저장 실패</h2><button onclick="placementFinish85()">다시 저장</button><button onclick="preschoolHome()">쉬기</button></section>';return}if(!removeDraft(activeProfile,placementKey85)){$('app').innerHTML='<section><h2>수준 확인 저장 완료</h2><p>임시기록 정리 실패. 다시 정리할 수 있어요.</p><button onclick="placementFinish85()">다시 정리</button></section>';return}placementRun85=null;const score=placementScore85(r);$('app').innerHTML='<section><h2>확인 놀이 끝! 🌟</h2><p>숫자 '+placementLabel85(score.number.level)+' · 영어 '+placementLabel85(score.english.level)+'</p><p>다음 맞춤 놀이에 반영해요. 충분히 확인되지 않은 영역은 기본 놀이부터 시작합니다.</p><button onclick="preschoolHome()">놀이 홈</button></section>';screenStart()}
function placementHome85(){const p=state.preschoolPlacement85,r=placementScore85(p),draft=placementRead85();return '<section class="pre-placement-card">'+(r?'<p>숫자 '+placementLabel85(r.number.level)+' · 영어 '+placementLabel85(r.english.level)+'</p><button onclick="preschoolStart(\'matched-daily\')">'+(readPreschoolSession(today(),'matched-daily')?'맞춤 놀이 이어하기':'맞춤 놀이 시작')+'</button>':'')+'<button onclick="placementStart85()">'+(draft?'수준 확인 이어하기':r?'수준 다시 확인':'숫자·영어 수준 확인 시작')+'</button></section>'}
function preschoolMatchedRotation85(day,id,mode,p,pending){const b=preschoolRotatedIds78(day,id,'daily',p,pending),c=preschoolChallengeRotation84(day,id,'challenge-daily',p,pending),r=placementScore85(p.preschoolPlacement85),odd=Math.abs(preschoolEpoch(day))%2===1;const ids=b.ids.map((x,i)=>{const cat=preschoolBank2.find(q=>q.id===x).category,level=cat==='english'?r?.english.level:['number','shape','pattern'].includes(cat)?r?.number.level:null;return level===2||level===1&&odd?c.ids[i]:x});return {ids,reviewIds:ids.filter(x=>b.reviewIds.includes(x)||c.reviewIds.includes(x))}}
