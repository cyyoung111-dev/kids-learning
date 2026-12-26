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

// v0.18 original child-friendly passages, questions and explanations based on public factual sources.
// "min" is app reading guidance, not an official textbook/semester assignment.
const factualTopics=[
 ['water',1,'과학·환경','물이 담긴 컵을 따뜻한 곳에 두면 물의 일부가 공기 중으로 들어갑니다. 공기 속 수증기가 작은 물방울로 바뀌는 현상은 응결입니다.','차가운 컵 겉에 작은 물방울이 맺힌 까닭은?',['공기 속 수증기가 물방울로 바뀌어서','컵에서 물이 새어서','컵이 물을 만들어서'],0,'공기 속 수증기가 차가운 표면에서 액체 물로 변합니다.','USGS — Condensation','https://www.usgs.gov/water-science-school/science/condensation-and-water-cycle'],
 ['hands',1,'건강','손을 물에 적시고 비누를 묻혀 손바닥과 손등, 손가락 사이를 꼼꼼히 문지릅니다. 손을 씻으면 다른 사람에게 세균이 옮는 것을 줄일 수 있습니다.','건강한 손 씻기 방법은?',['물만 살짝 묻힌다','비누로 손가락 사이까지 문지른다','손등은 씻지 않는다'],1,'비누로 손의 여러 부분을 충분히 씻어야 합니다.','CDC — About Handwashing','https://www.cdc.gov/clean-hands/about/index.html'],
 ['hwaseong',2,'역사·기술','조선의 정조 때 수원에 화성을 지었습니다. 1794년에 공사를 시작하여 1796년에 완성했습니다. 그때의 공사 과정은 나중에 책으로 기록되었습니다.','이 글에서 알 수 있는 사실은?',['화성은 고려 시대에 완성됐다','화성은 같은 해에 공사를 끝냈다','화성은 정조 때 완성됐다'],2,'1794년부터 1796년까지 정조 때에 공사가 진행됐습니다.','국가유산청 — 수원 화성','https://www.heritage.go.kr/heri/html/HtmlPage.do?pageNo=1_2_2_1&pg=%2Funesco%2FHeritage%2FHeritage_05.jsp'],
 ['kimjang',1,'문화·공동체','김장은 여러 사람이 늦가을에 김치를 담가 겨울을 준비하는 전통입니다. 가족과 이웃은 김치뿐 아니라 담그는 방법도 서로 나눕니다.','김장에서 배울 수 있는 생활 태도는?',['함께 돕고 나누기','방법을 아무에게도 알려주지 않기','먹을 것을 모두 버리기'],0,'김장에는 함께 준비하고 나누는 공동체의 의미가 있습니다.','UNESCO — Kimjang','https://ich.unesco.org/en/RL/kimjang-00881'],
 ['reuse',1,'환경','새 물건을 덜 사거나 물건을 다시 쓰면 처음부터 쓰레기를 줄일 수 있습니다. 재활용은 쓰고 난 재료를 새 제품으로 만드는 방법입니다.','쓰레기가 생기기 전에 줄이는 행동은?',['언제나 새 가방을 산다','쓰던 가방을 다시 쓴다','멀쩡한 가방을 버린다'],1,'필요한 물건을 다시 쓰면 새 재료와 쓰레기가 줄어듭니다.','EPA — Recycling Basics','https://www.epa.gov/recycle/recycling-basics-and-benefits'],
 ['eclipse',2,'천문','달이 태양과 지구 사이를 지나가면 지구의 일부에서 태양의 빛이 가려질 수 있습니다. 이 현상을 일식이라고 합니다. 태양을 직접 바라보면 눈이 다칠 수 있어 주의해야 합니다.','일식 때 태양과 지구 사이에 있는 것은?',['화성','금성','달'],2,'일식은 달이 태양빛을 가리는 때에 일어납니다.','NASA — Types of Solar Eclipses','https://science.nasa.gov/eclipses/types/'],
 ['artemis',3,'과학·시사','2026년 4월, 아르테미스 2호 우주인 네 명이 오리온 우주선을 타고 달 주변을 지나 지구로 돌아왔습니다. 이번 비행은 달에 착륙하는 일이 아니라 우주선과 사람의 우주 탐사 능력을 확인하는 비행이었습니다.','아르테미스 2호의 비행을 설명한 것은?',['달 주변을 비행하고 지구로 돌아왔다','달에 건물을 지었다','화성 표면에 내렸다'],0,'아르테미스 2호는 달 주변 유인 비행 임무였습니다. 달 착륙과는 구별합니다.','NASA — Artemis II mission','https://www.nasa.gov/mission/artemis-ii/'],
 ['budget',1,'경제·용돈','용돈을 받았을 때 무엇을 먼저 살지 생각하고 남은 돈을 어떻게 쓸지 정하면 계획적으로 돈을 관리할 수 있습니다. 물건을 사기 전 가격을 비교하는 것도 도움이 됩니다.','계획적인 소비 행동은?',['필요가 없어도 모두 산다','필요한 물건의 가격을 비교한다','가진 돈을 먼저 다 써 버린다'],1,'무엇이 필요한지 생각하고 가격과 가진 돈을 비교합니다.','CFPB — Financial knowledge and decision-making','https://www.consumerfinance.gov/consumer-tools/educator-tools/youth-financial-education/learn/financial-knowledge-decision-making-skills/'],
 ['stock',3,'경제·자산','주식은 회사의 일부를 소유할 수 있는 권리입니다. 회사가 성장하면 주식의 가치가 오를 수도 있지만, 반대로 떨어져 돈을 잃을 수도 있습니다.','주식을 산 사람은 무엇을 갖게 될까요?',['회사 물건을 무료로 받는 권리','회사에 맡긴 모든 돈을 반드시 돌려받는 권리','회사의 일부를 소유하는 권리'],2,'주식은 회사의 소유 지분이며 가격 상승이나 수익이 보장되지는 않습니다.','SEC Investor.gov — Stocks','https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks'],
 ['bond',3,'경제·자산','기업이나 나라가 돈을 빌리기 위해 채권을 발행하기도 합니다. 채권을 산 사람은 돈을 빌려주고 약속에 따라 원금이나 이자를 받을 권리가 있지만, 빌린 곳이 갚지 못할 위험도 있습니다.','주식과 달리 채권을 사는 것은 어떤 뜻인가요?',['돈을 빌려주는 것','회사를 전부 소유하는 것','물건을 무료로 얻는 것'],0,'채권은 발행한 곳에 돈을 빌려주는 약속과 관계되며 갚지 못할 위험도 있습니다.','SEC Investor.gov — Bonds','https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds'],
 ['property',3,'경제·자산','땅과 그 위에 고정된 건물은 부동산의 대표적인 예입니다. 자전거와 책은 움직일 수 있는 물건이므로 부동산과 구별합니다.','다음 중 부동산의 예는?',['연필','아파트 건물','책가방'],1,'땅에 고정된 아파트 건물은 부동산에 해당합니다.','국가법령정보센터 — 민법 제99조','https://www.law.go.kr/LSW/lsSideInfoP.do?docCls=jo&joBrNo=00&joNo=0099&lsiSeq=284415&urlMode=lsScJoRltInfoR'],
 ['risk',3,'경제·자산','투자한 자산의 가격은 오르거나 내릴 수 있습니다. 기대하는 수익과 실제 결과는 다를 수 있으므로 투자하기 전 어떤 이유로 손실이 생길 수 있는지 이해하는 것이 중요합니다.','투자를 배울 때 필요한 생각은?',['높은 수익은 언제나 확정이다','한 번 오른 가격은 절대 내려가지 않는다','돈을 잃을 가능성도 생각한다'],2,'투자에는 불확실성과 손실 가능성이 있습니다.','SEC Investor.gov — What Is Risk?','https://www.investor.gov/introduction-investing/investing-basics/what-risk'],
 ['diversify',5,'경제·자산','여러 종류의 자산을 나누어 보유하면 어느 하나의 가격이 떨어졌을 때 전체에 미치는 영향을 줄일 수 있습니다. 하지만 여러 종류를 모아도 손실을 완전히 피할 수 있는 것은 아닙니다.','이 글의 중심 생각은?',['나누어 보유하는 것은 위험을 줄이는 방법 중 하나다','여러 자산을 갖고 있으면 손실이 절대 없다','한 종류의 자산에 모두 넣어야 한다'],0,'분산은 특정 자산에 의존하는 위험을 줄이지만 수익을 보장하지 않습니다.','SEC Investor.gov — Introduction to Investing','https://www.investor.gov/introduction-investing']
];
function factualPool(g){return factualTopics.filter(r=>r[1]<=Math.max(1,g))}
function factualQuestion(g,day,i){
 const pool=factualPool(g),r=pool[(hash(day+'문해력v7')+i)%pool.length];
 if(!r)throw Error('No factual question');
 return {q:r[3]+'\n'+r[4],opts:r[5],answer:r[5][r[6]],ex:r[7],src:r[8]+': '+r[9],sourceVerified:true,sourceReviewed:'2026-12-26',topic:r[2],contentId:r[0],unit:r[2].startsWith('경제')?'reading-economy':'reading-facts'};
}
const originalSourceCheck=isVerifiedReadingSource;
isVerifiedReadingSource=function(q){if(originalSourceCheck(q))return true;if(!q||q.sourceVerified!==true||q.sourceReviewed!=='2026-12-26')return false;
 const r=factualTopics.find(x=>x[0]===q.contentId);return !!r&&q.q===r[3]+'\n'+r[4]&&q.answer===r[5][r[6]]&&q.src===r[8]+': '+r[9]&&q.ex===r[7]&&JSON.stringify(q.opts)===JSON.stringify(r[5]);};
for(let i=0;i<reading.length;i++){const r=reading[i],s=readingSources[i];factualTopics.push(['legacy-fact-'+i,1,i===2?'역사·문화':'과학·천문',r[0],r[1],r[2],r[3],r[0],s.label,s.url])}
// Short-answer alternatives for existing source-verified facts. No free-form
// essay is automatically judged: only these bounded canonical answers/aliases.
const shortReading={
 water:['수증기가 작은 물방울로 바뀌는 현상의 이름은 무엇인가요?','응결',['응결 현상']],
 hands:['손을 꼼꼼히 씻기 위해 물과 함께 사용하는 것은?','비누',[]],
 hwaseong:['수원 화성이 완성된 해는 몇 년인가요?','1796년',['1796']],
 kimjang:['여럿이 모여 겨울에 먹을 김치를 담그는 전통의 이름은?','김장',[]],
 reuse:['쓰고 난 재료를 모아 새 제품으로 만드는 방법은?','재활용',[]],
 eclipse:['달이 태양과 지구 사이를 지나 태양빛을 가리는 현상의 이름은?','일식',[]],
 artemis:['아르테미스 2호 우주인들이 탔던 우주선 이름은 무엇인가요?','오리온',['오리온 우주선']],
 budget:['물건을 사기 전 여러 물건의 무엇을 비교하면 좋을까요?','가격',['물건 가격','값']],
 stock:['회사의 일부를 소유할 수 있는 권리를 무엇이라고 하나요?','주식',[]],
 bond:['기업이나 나라에 돈을 빌려주고 약속에 따른 권리를 받는 것은?','채권',[]],
 property:['땅과 그 위에 고정된 건물을 무엇이라고 하나요?','부동산',[]],
 risk:['투자에서 돈을 잃을 수 있는 가능성을 어떤 위험이라고 볼 수 있나요?','손실 위험',['손실 가능성','투자 위험','손실','손실의 위험']],
 diversify:['여러 종류의 자산에 나누어 보유하면 특정 자산에 의존하는 무엇을 줄일 수 있나요?','위험',['투자 위험','손실 위험','집중 위험']],
 'legacy-fact-0':['달은 무엇의 빛을 반사하나요?','태양의 빛',['태양빛','햇빛','태양','태양 빛']],
 'legacy-fact-1':['지구가 태양 주위를 한 바퀴 도는 데 약 몇 년이 걸리나요?','약 1년',['1년','일 년','약 일 년','1']],
 'legacy-fact-2':['훈민정음이 반포된 해는 몇 년인가요?','1446년',['1446']]
};
function toShortReading(q){const r=shortReading[q.contentId];if(!r)return q;const {opts,...base}=q;return {...base,q:q.q.split('\n')[0]+'\n'+r[0],answer:r[1],aliases:r[2],responseType:'short'}}
const previousSourceCheck=isVerifiedReadingSource;
isVerifiedReadingSource=function(q){
 if(q?.responseType!=='short')return previousSourceCheck(q);
 const r=factualTopics.find(x=>x[0]===q.contentId),v=shortReading[q.contentId];
 return !!r&&!!v&&q.sourceVerified===true&&q.sourceReviewed==='2026-12-26'&&q.q===r[3]+'\n'+v[0]&&q.answer===v[1]&&!q.opts&&JSON.stringify(q.aliases)===JSON.stringify(v[2])&&q.ex===r[7]&&q.src===r[8]+': '+r[9];
};
