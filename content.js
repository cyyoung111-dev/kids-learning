const reading=[['달은 스스로 빛을 내지 않고 태양의 빛을 반사합니다.','달이 밝게 보이는 까닭은?',['태양의 빛을 반사해서','달이 스스로 빛을 내서','별이 달을 비춰서'],0,'NASA Moon Facts: https://science.nasa.gov/moon/facts/'],['지구는 태양 주위를 돕니다. 지구가 태양 주위를 한 바퀴 도는 데 약 1년이 걸립니다.','지구가 태양 주위를 한 바퀴 도는 데 걸리는 시간은?',['하루','약 1년','한 달'],1,'NASA Earth Facts: https://science.nasa.gov/earth/facts/'],['한글은 세종 때 만들어졌으며 훈민정음이라는 이름으로 1446년에 반포되었습니다.','훈민정음이 반포된 해는?',['1446년','1945년','2026년'],0,'국가유산청 국가유산포털: https://www.heritage.go.kr/']];const english=[['Apple','사과'],['Milk','우유'],['Bread','빵'],['Water','물'],['Two','둘'],['Hello','안녕하세요'],['Thank you','감사합니다'],['Cat','고양이'],['Dog','개'],['Book','책']];const englishExtra=[['School','학교'],['Teacher','선생님'],['Friend','친구'],['Pencil','연필'],['Chair','의자'],['Table','탁자'],['Bus','버스'],['Train','기차'],['Banana','바나나'],['Orange','오렌지'],['Good morning','좋은 아침'],['Good night','잘 자요'],['Please','부탁합니다'],['Sorry','미안합니다'],['Yes','네'],['No','아니요']];
const curriculum = Array.from({length:6},(_,i)=>({grade:i+1,terms:[1,2],subjects:["문해력","수학","영어"],verified:false}));

// Source verification for the three existing factual paraphrases only.
// This is independent of grade/term curriculum verification.
const readingSources=[
 {label:'NASA Science — Moonlight',url:'https://science.nasa.gov/moon/moonlight/',reviewed:'2026-12-26'},
 {label:'NASA Science — Facts About Earth',url:'https://science.nasa.gov/earth/facts/',reviewed:'2026-12-26'},
 {label:'국가유산청 국가유산포털 — 훈민정음',url:'https://www.heritage.go.kr/heri/dic/selectDicList.do?id=5975',reviewed:'2026-12-26'}
];
function isVerifiedReadingSource(q){
 if(!q||q.sourceVerified!==true)return false;
 const i=reading.findIndex(r=>q.q===r[0]+'\n'+r[1]&&q.answer===r[2][r[3]]);
 const s=readingSources[i];
 return !!s&&q.src===s.label+': '+s.url&&q.sourceReviewed===s.reviewed;
}
