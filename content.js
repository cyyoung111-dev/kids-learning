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
// v11: source-grounded original passages and independent questions.
// Format [id, minimum suggested grade, topic, passage, source label, source URL, fact, reasoning, short]
// No news politics or actual investment recommendations.
const readingNew11=[
 ['seasons',2,'과학·지구','지구는 약간 기울어진 축을 중심으로 돌면서 태양 주위를 움직입니다. 그 기울기 때문에 한 해 동안 우리나라에 햇빛이 닿는 각도와 낮의 길이가 달라집니다. 햇빛을 더 오래, 더 직접 받는 때에는 따뜻해집니다.','NASA Science — Facts About Earth','https://science.nasa.gov/earth/facts/',
 ['계절이 달라지는 데 중요한 지구의 특징은?',['자전축이 기울어져 있음','자전축이 곧게 서 있음','지구가 스스로 빛을 냄'],0,'지구의 자전축이 기울어 있어 태양빛을 받는 정도가 달라집니다.'],
 ['우리나라에 햇빛이 더 오래, 더 직접 닿는 때는 어떨까요?',['더 따뜻해짐','햇빛과 관계없이 더 추워짐','낮이 더 짧아짐'],0,'낮이 길고 햇빛이 직접 닿으면 받는 태양 에너지가 늘어납니다.'],
 ['지구가 기울어진 채 움직이는 축을 무엇이라고 하나요?','자전축',['지구의 자전축'],'지구가 스스로 회전하는 축을 자전축이라 합니다.']],
 ['bees',1,'과학·생태','벌은 꽃에서 꿀과 꽃가루를 얻습니다. 벌의 몸에 묻은 꽃가루가 다른 꽃으로 옮겨지면 식물이 열매나 씨앗을 만드는 데 도움이 됩니다. 그래서 꽃을 찾는 벌은 식물에게도 중요한 친구입니다.','USDA NRCS — Insects and Pollinators','https://www.nrcs.usda.gov/conservation-basics/animals/insects-pollinators',
 ['벌이 꽃에서 꽃으로 옮기는 것은?',['꽃가루','돌멩이','빗물'],0,'벌의 몸에 묻은 꽃가루가 다른 꽃으로 갈 수 있습니다.'],
 ['꽃을 찾아다니는 벌이 식물에게 도움이 되는 까닭은?',['꽃가루를 옮겨 열매나 씨앗이 생기도록 돕기 때문','꽃잎을 모두 먹어 버리기 때문','식물이 물을 마시지 않게 하기 때문'],0,'꽃가루가 옮겨지면 식물이 열매와 씨앗을 만드는 데 도움이 됩니다.'],
 ['벌의 몸에 붙어 다른 꽃으로 옮겨가는 것은?','꽃가루',['꽃 가루'],'꽃을 찾는 벌의 몸에 꽃가루가 묻어 다른 꽃으로 이동합니다.']],
 ['tides',3,'과학·바다','바닷물의 높이는 시간이 지나면서 오르내립니다. 달과 태양의 중력이 이러한 변화를 일으키는 중요한 원인입니다. 바닷물 높이가 높은 때를 만조, 낮은 때를 간조라고 합니다. 장소마다 만조와 간조 시각이 다릅니다.','NOAA — Tides','https://noaa.gov/education/resource-collections/ocean-coasts/tides',
 ['바닷물 높이가 낮은 때의 이름은?',['만조','간조','일식'],1,'물 높이가 낮은 때를 간조, 높은 때를 만조라고 합니다.'],
 ['다른 해변으로 놀러 간다면 물때를 다시 확인해야 하는 까닭은?',['해변마다 만조와 간조 시각이 다를 수 있어서','어디든 바닷물 높이가 늘 똑같아서','모든 해변의 바닷물이 거꾸로 흐르기 때문에'],0,'해안의 지형 등이 달라 같은 날에도 물때가 다를 수 있습니다.'],
 ['바닷물의 높이가 높은 때를 무엇이라고 하나요?','만조',[],'만조는 조석으로 인해 바닷물 높이가 높은 때입니다.']],
 ['cheomseongdae',2,'역사·과학','경주 첨성대는 신라 사람이 하늘의 움직임을 살피려고 만들었던 돌 건축물로 알려져 있습니다. 선덕여왕 때 세워진 것으로 추정됩니다. 옛날에는 하늘의 움직임을 관찰하여 농사에 알맞은 시기를 짐작하는 데에도 도움을 얻었습니다.','국가유산청 — 경주 첨성대','https://my.heritage.go.kr/public/commentary/culSelectDetail.do?ccbaAsno=0000310000000&ccbaCpno=1113700310000&ccbaCtcd=37&ccbaKdcd=11',
 ['첨성대가 만들어진 시대는?',['고려','신라','조선'],1,'국가유산청은 첨성대를 신라의 천문 관측 시설로 설명합니다.'],
 ['농사에서 하늘의 변화를 관찰하면 어떤 점이 도움이 될까요?',['씨를 뿌리거나 거둘 시기를 생각하는 데 도움','땅의 크기를 재지 않아도 됨','모든 농작물이 저절로 자람'],0,'계절과 하늘의 변화는 농사 시기를 정하는 데 도움이 되었습니다.'],
 ['경주에 있는 신라의 돌 관측 시설 이름은?','첨성대',['경주 첨성대'],'경주 첨성대는 신라의 천문 관측 시설로 알려져 있습니다.']],
 ['jeju',2,'지리·과학','제주도에는 화산 활동이 남긴 특별한 지형이 있습니다. 한라산은 우리나라에서 가장 높은 산입니다. 성산일출봉, 한라산, 거문오름 용암동굴계는 유네스코 세계자연유산으로 함께 등재되었습니다. 용암이 지나간 흔적을 살피면 옛날 화산 활동을 이해하는 데 도움이 됩니다.','UNESCO — Jeju Volcanic Island and Lava Tubes','https://whc.unesco.org/en/list/1264',
 ['이 글에서 소개한 제주도의 자연유산은?',['수원 화성','성산일출봉','경주 첨성대'],1,'성산일출봉은 한라산·거문오름 용암동굴계와 함께 등재되었습니다.'],
 ['제주의 용암동굴을 보존할 가치가 있는 이유는?',['옛 화산 활동을 알아볼 수 있어서','동굴 속 용암이 매일 새로 흐르기 때문에','모든 동굴이 사람이 만든 건물이라서'],0,'용암이 남긴 지형은 지구의 과거 활동을 연구할 수 있는 자연 기록입니다.'],
 ['제주도의 세계자연유산 가운데 우리나라의 가장 높은 산 이름은?','한라산',[],'한라산은 제주도에 있으며 우리나라에서 가장 높은 산입니다.']],
 ['lava',2,'과학·지질','땅속에서 암석이 녹아 있는 물질을 마그마라고 합니다. 이 물질이 화산을 통해 지표 밖으로 나오면 용암이라고 부릅니다. 용암이 식어 굳으면 새로운 암석이 될 수 있습니다.','USGS — Magma and lava','https://www.usgs.gov/faqs/what-difference-between-magma-and-lava?page=1&qt-news_science_products=3',
 ['땅속에서 녹아 있는 암석을 무엇이라고 하나요?',['용암','마그마','흙'],1,'땅속에 있는 녹은 암석은 마그마입니다.'],
 ['마그마와 용암의 이름이 다른 기준은?',['물질의 위치가 땅속인지 지표 밖인지','암석이 빨간색인지 검은색인지','화산이 있는 나라'],0,'마그마가 지표 밖으로 나오면 용암이라고 부릅니다.'],
 ['마그마가 지표 밖으로 나온 것은 무엇이라고 하나요?','용암',[],'지표에 나온 녹은 암석을 용암이라고 부릅니다.']],
 ['save-goal',1,'경제·용돈','용돈을 한꺼번에 다 쓰지 않고 일부를 모아 두면 나중에 필요한 물건을 살 수 있습니다. 무엇을 위해 얼마를 모을지 먼저 정하면 저축 계획을 세우기 쉽습니다. 모은 돈을 기록하면 목표까지 얼마나 남았는지도 알 수 있습니다.','CFPB — School-age children and saving','https://www.consumerfinance.gov/consumer-tools/money-as-you-grow/school-age-children-preteens/explore-saving/',
 ['돈을 모으기 전에 정하면 좋은 것은?',['저축 목표','친구의 비밀','오늘의 날씨'],0,'저축 목표와 필요한 금액을 정하면 모으는 계획을 세우기 쉽습니다.'],
 ['8,000원짜리 물건을 위해 5,000원을 모았다면 다음 행동으로 알맞은 것은?',['목표까지 남은 돈을 확인하고 더 모으기','모든 돈을 다른 물건에 쓰기','이미 목표에 도달했다고 생각하기'],0,'목표 금액 8,000원에는 아직 3,000원이 부족하므로 더 모으면 됩니다.'],
 ['용돈을 나중에 쓰기 위해 모아 두는 행동은?','저축',['돈 모으기','돈을 모으기'],'미래에 쓸 돈을 모아 두는 것을 저축이라고 합니다.']],
 ['compound',4,'경제·자산','저축하거나 투자할 때 약속된 조건에 따라 이자를 받을 수 있습니다. 복리는 처음 맡긴 돈뿐 아니라 이전에 받은 이자도 다음 이자를 계산할 때 함께 포함하는 방식입니다. 다만 투자 수익이 언제나 일정하거나 보장되는 것은 아닙니다.','SEC Investor.gov — Compound interest','https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
 ['복리 방식에서 다음 이자를 계산할 때 포함되는 것은?',['처음 맡긴 돈과 이미 쌓인 이자','처음 맡긴 돈만','다른 사람의 돈만'],0,'복리는 원금과 쌓인 이자를 함께 기준으로 삼는 방식입니다.'],
 ['10,000원에 첫해 이자 500원이 붙고 이자를 그대로 두었다면 다음 해 복리 계산의 기준은?',['10,000원','10,500원','500원'],1,'처음 10,000원과 받은 이자 500원을 더한 10,500원이 기준입니다.'],
 ['원금과 이전에 받은 이자를 합쳐 다음 이자를 계산하는 방식은?','복리',['복리 이자','복리 방식'],'복리는 원금뿐 아니라 이미 쌓인 이자에도 이자가 붙을 수 있는 방식입니다.']]
];

// Only new-format snapshots use these short-answer-specific explanations.
const shortEx11={
 water:'공기 속 수증기가 식어 작은 물방울이 되는 현상을 응결이라고 합니다.',
 hands:'비누를 사용해 손의 여러 부분을 문지르면 세균이 퍼지는 것을 줄일 수 있습니다.',
 hwaseong:'수원 화성은 정조 때 1794년 공사를 시작하여 1796년 완성했습니다.',
 kimjang:'겨울을 준비하며 함께 김치를 담그는 전통은 김장입니다.',
 reuse:'재활용은 사용한 재료를 모아 새로운 제품으로 만드는 방법입니다.',
 eclipse:'일식은 달이 태양 앞을 지나가 지구 일부에서 햇빛을 가리는 현상입니다.',
 artemis:'아르테미스 2호의 우주인들은 오리온 우주선을 타고 달 주변을 비행했습니다.',
 budget:'물건을 구매하기 전에 가격을 비교하면 가진 돈으로 계획적인 소비를 할 수 있습니다.',
 stock:'주식은 회사의 일부를 소유할 수 있는 권리입니다.',
 bond:'채권은 기업이나 나라에 돈을 빌려주고 계약에 따른 권리를 받는 자산입니다.',
 property:'토지와 그 위에 고정된 건물을 부동산이라고 합니다.',
 risk:'투자한 돈을 잃을 수 있는 가능성은 손실 위험입니다.',
 diversify:'여러 자산에 나누어 보유하면 한 자산이 전체에 미치는 위험을 줄일 수 있습니다.',
 'legacy-fact-0':'달은 태양에서 오는 빛을 반사하여 우리 눈에 밝게 보입니다.',
 'legacy-fact-1':'지구가 태양을 한 바퀴 도는 데는 약 1년이 걸립니다.',
 'legacy-fact-2':'훈민정음은 1446년에 반포되었습니다.'
};
const old11=factualTopics.map(r=>({id:r[0],min:r[1],topic:r[2],passage:r[3],source:r[8]+': '+r[9],variants:[
 {skill:'글 속 단서 찾기',prompt:r[4],opts:r[5],answer:r[5][r[6]],ex:r[7]},
 {skill:'핵심 내용 짧게 답하기',prompt:shortReading[r[0]][0],answer:shortReading[r[0]][1],aliases:shortReading[r[0]][2],ex:shortEx11[r[0]]}
]}));
const new11=readingNew11.map(r=>({id:r[0],min:r[1],topic:r[2],passage:r[3],source:r[4]+': '+r[5],variants:[
 {skill:'글 속 단서 찾기',prompt:r[6][0],opts:r[6][1],answer:r[6][1][r[6][2]],ex:r[6][3]},
 {skill:'이유·관계 생각하기',prompt:r[7][0],opts:r[7][1],answer:r[7][1][r[7][2]],ex:r[7][3]},
 {skill:'핵심 내용 짧게 답하기',prompt:r[8][0],answer:r[8][1],aliases:r[8][2],ex:r[8][3]}
]}));
const readingBank11=old11.concat(new11);
function readingPool11(g){return readingBank11.filter(r=>r.min<=Math.max(1,g))}
function makeReading11(g,day,i,level){
 const pool=readingPool11(g),r=pool[(hash(day+'reading-v11')+i)%pool.length];
 if(!r)throw Error('No reading topic');
 const variants=r.variants;
 let n=0;if(level===1)n=variants.length===3?[0,2,1][i%3]:i%2;else if(level===2)n=variants.length===3?(i%2===0?2:1):1;
 const v=variants[n],base={q:r.passage+'\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,sourceVerified:true,sourceReviewed:'2026-12-26',readingBank:11,readingSkill:v.skill,contentId:r.id,topic:r.topic,unit:r.topic.startsWith('경제')?'reading-economy':'reading-facts'};
 if(v.opts){const k=hash(day+r.id+v.prompt)%v.opts.length;return {...base,opts:v.opts.slice(k).concat(v.opts.slice(0,k))}}
 return {...base,responseType:'short',aliases:v.aliases.slice()}
}
const verifiedBefore11=isVerifiedReadingSource;
isVerifiedReadingSource=function(q){
 if(q?.readingBank!==11)return verifiedBefore11(q);
 const r=readingBank11.find(x=>x.id===q.contentId);
 if(!r||q.sourceVerified!==true||q.sourceReviewed!=='2026-12-26'||q.src!==r.source||q.topic!==r.topic)return false;
 return r.variants.some(v=>q.q===r.passage+'\n'+v.prompt&&q.answer===v.answer&&q.ex===v.ex&&q.readingSkill===v.skill&&(
 v.opts?Array.isArray(q.opts)&&JSON.stringify(q.opts.slice().sort())===JSON.stringify(v.opts.slice().sort())&&q.responseType==null:
 q.responseType==='short'&&!q.opts&&JSON.stringify(q.aliases)===JSON.stringify(v.aliases)
 ))
}

// v12 personalized reading: each topic has a shorter factual passage, original
// passage, and a source-grounded extension plus reasoning prompt. No external AI
// call or new facts are synthesized at runtime.
const readingAdapt12={
 water:['차가운 컵에 물방울이 생겼어요. 공기 속 수증기가 물방울로 바뀐 것이며, 이것을 응결이라고 해요.','컵 안의 물이 새지 않아도 겉에는 물방울이 생길 수 있습니다. 물이 어디에서 왔는지 알아보려면 컵 바깥의 공기를 생각해 보아야 합니다.',['차가운 컵을 마른 수건으로 닦았는데 다시 물방울이 맺혔어요. 가장 알맞은 설명은?',['공기 속 수증기가 차가운 컵에서 물방울로 변했다','컵 속 물이 반드시 깨진 곳에서 새었다','수건에서 물이 새어 나왔다'],0,'같은 표면에서 다시 응결이 일어날 수 있습니다.']],
 hands:['손에 물과 비누를 묻혀 손가락 사이까지 문질러요. 손을 씻으면 세균이 다른 사람에게 옮는 것을 줄일 수 있어요.','겉으로 깨끗해 보이는 손에도 세균이 있을 수 있습니다. 손바닥만 씻는 것보다 손 전체를 고루 씻는 것이 중요합니다.',['손바닥만 씻은 친구에게 어떤 조언이 알맞을까요?',['손등과 손가락 사이도 비누로 씻자','손이 깨끗해 보이면 더 씻지 말자','물 대신 옷에 손을 닦자'],0,'손의 모든 부분을 비누로 문지르는 방법이 적절합니다.']],
 hwaseong:['수원 화성은 조선 정조 때 지었어요. 1794년에 시작해 1796년에 완성했어요.','공사에 대한 기록이 책으로 남아 있어 오늘날에도 건설 과정을 알아볼 수 있습니다. 건축물을 보는 일과 그것에 대한 기록을 읽는 일은 모두 역사를 이해하는 데 도움이 됩니다.',['화성의 공사 과정을 알고 싶다면 무엇을 함께 살펴보면 좋을까요?',['공사 과정을 기록한 책','오늘날 기차 시간표','다른 지역의 일기예보'],0,'공사 과정이 기록된 책은 당시 일을 알아보는 근거입니다.']],
 kimjang:['여러 사람이 겨울에 먹을 김치를 함께 담급니다. 김치도 나누고 만드는 방법도 나누는 전통을 김장이라고 합니다.','김장에서는 각자의 일을 나누어 맡고 함께 준비하는 일이 중요합니다. 음식을 만드는 방법이 가족과 이웃에게 전해지면서 전통도 이어질 수 있습니다.',['김장이 음식 문화와 공동체 모두에 관련되는 이유는?',['음식과 담그는 방법을 함께 나누기 때문에','김치를 혼자만 먹기 때문에','요리 도구를 버리기 때문에'],0,'김장은 김치 자체뿐 아니라 방법과 협력의 경험을 함께 나누는 전통입니다.']],
 reuse:['쓰던 가방을 다시 쓰면 쓰레기를 줄일 수 있어요. 사용한 재료로 새 제품을 만드는 것은 재활용이에요.','물건을 오래 사용하는 것은 아직 버리지 않은 물건을 활용하는 방법입니다. 재활용은 이미 나온 물건의 재료를 다시 이용하는 방법이라는 차이가 있습니다.',['깨끗한 물통을 세척해 다시 쓰는 것은 무엇에 가까울까요?',['재사용','새 물통을 만드는 재활용','쓰레기 배출'],0,'기존 물통 그대로 다시 사용하므로 재사용에 해당합니다.']],
 eclipse:['달이 태양과 지구 사이를 지나 태양빛을 가리기도 해요. 이 현상을 일식이라고 해요.','모든 지역에서 일식이 같은 모습으로 보이는 것은 아닙니다. 태양을 맨눈으로 직접 보면 위험하므로 안전한 관찰 방법이 필요합니다.',['일식을 보고 싶을 때 알맞은 행동은?',['안전한 관찰 방법을 먼저 확인한다','태양을 맨눈으로 계속 바라본다','일식 동안에는 눈을 보호할 필요가 없다'],0,'일식이어도 태양 관측에는 눈 보호가 필요합니다.']],
 artemis:['아르테미스 2호의 우주인들은 오리온 우주선을 탔어요. 달 주변을 지나 지구로 돌아왔어요.','이 임무에서는 달 표면을 걷는 대신 달 주변을 비행했습니다. 우주선이 사람을 태우고 먼 우주를 다녀올 수 있는지 확인하는 과정은 이후 탐사 준비에 의미가 있습니다.',['“아르테미스 2호가 달에 착륙했다”는 말을 들었어요. 글과 비교하면?',['달 주변 비행이므로 착륙했다는 말은 맞지 않다','달 표면에 건물을 지었다는 뜻이다','화성으로 간 임무라는 뜻이다'],0,'이 임무는 달 주변을 지나 지구로 귀환한 비행이며 달 착륙이 아닙니다.']],
 budget:['용돈을 쓸 때 필요한 물건부터 생각해요. 가격을 비교하고 남길 돈도 정하면 좋아요.','가격만 싼 물건이 항상 좋은 선택인 것은 아닙니다. 내게 필요한 물건인지, 가진 돈 안에서 살 수 있는지 함께 생각해야 합니다.',['필요하지 않은 장난감이 할인 중이고 필요한 공책도 사야 한다면?',['공책부터 사고 남은 돈으로 장난감이 필요한지 생각한다','장난감을 먼저 사고 공책은 무조건 포기한다','할인한 물건은 모두 산다'],0,'필요한 지출을 우선하고 예산 안에서 선택하는 것이 계획적인 소비입니다.']],
 stock:['주식은 회사의 일부를 소유하는 권리예요. 가격은 오를 수도, 내릴 수도 있어요.','주식 가격이 오른다는 기대만으로 돈을 반드시 번다고 할 수는 없습니다. 회사가 어떻게 운영되는지 이해하고 손실 가능성도 생각해야 합니다.',['친구가 어떤 회사의 주식을 사기만 하면 반드시 돈을 번다고 말해요. 알맞은 생각은?',['회사의 상태와 손실 위험도 살펴야 한다','주식은 언제나 수익이 확정된다','주식을 사면 회사 돈을 모두 받을 수 있다'],0,'회사의 가치와 시장 상황에 따라 주식은 상승하거나 하락할 수 있습니다.']],
 bond:['채권은 회사나 나라에 돈을 빌려주는 약속이에요. 약속대로 돈과 이자를 받을 권리가 있지만 갚지 못할 수도 있어요.','돈을 빌려주는 관계는 회사를 소유하는 관계와 다릅니다. 빌린 곳이 약속대로 갚을 수 있는지를 살펴보는 일도 중요합니다.',['채권을 이해할 때 먼저 생각할 것은?',['돈을 빌린 곳이 약속대로 갚을 수 있는지','회사가 주주에게 무료 물건을 주는지','아파트의 색깔이 무엇인지'],0,'채권의 위험에는 빌린 곳이 원금이나 이자를 갚지 못하는 경우가 포함됩니다.']],
 property:['땅과 땅에 고정된 아파트 같은 건물은 부동산이에요. 자전거와 책처럼 움직이는 물건과 달라요.','물건을 구분할 때 단지 크거나 비싼지만 살피는 것은 충분하지 않습니다. 땅 또는 땅에 고정된 물건인지가 중요한 기준입니다.',['커다란 냉장고와 작은 토지를 비교하면 부동산은?',['작은 토지','커다란 냉장고','크기가 큰 물건은 모두 부동산'],0,'부동산에는 토지가 포함되며 냉장고의 크기가 기준이 되는 것은 아닙니다.']],
 risk:['투자한 물건의 값은 오르거나 내릴 수 있어요. 돈을 잃을 가능성도 생각해야 해요.','예상한 수익이 실제 결과와 다를 수 있다는 사실은 중요한 투자 판단 기준입니다. 높은 수익을 이야기할 때에는 어떤 위험이 함께 있는지도 살펴야 합니다.',['투자하기 전에 질문할 내용으로 알맞은 것은?',['어떤 상황에서 돈을 잃을 수 있나요?','얼마나 빨리 무조건 부자가 되나요?','손실은 생각하지 않아도 되나요?'],0,'손실 가능성을 이해하는 것은 투자 위험을 살피는 과정입니다.']],
 diversify:['여러 종류의 자산에 나눠 투자하면 한 자산에만 의존하는 위험을 줄일 수 있어요. 그래도 손실이 없다는 뜻은 아니에요.','어느 한 자산의 가격이 내려갈 때 다른 자산의 움직임이 다르면 전체에 미치는 영향이 줄어들 수 있습니다. 하지만 여러 자산의 값이 같이 떨어질 수도 있습니다.',['여러 종류에 나누어 투자했을 때 알맞은 생각은?',['한 곳에 의존하는 위험을 줄일 수 있지만 손실도 가능하다','손실은 절대 생기지 않는다','아무 자산이나 고르면 항상 수익이 난다'],0,'분산은 위험을 줄이는 방법이지 수익이나 원금을 보장하는 방법이 아닙니다.']],
 'legacy-fact-0':['달은 스스로 빛을 내지 않아요. 태양빛을 반사해요.','달이 빛나는 것처럼 보인다고 해서 달이 빛을 만들어 내는 것은 아닙니다. 빛을 내는 물체와 빛을 받아 반사하는 물체를 구분할 수 있습니다.',['달이 태양처럼 스스로 빛을 낸다는 말은 어떨까요?',['틀렸다. 달은 태양빛을 반사한다','맞다. 달은 자신의 빛을 만든다','달은 별의 빛만 반사한다'],0,'달이 밝게 보이는 것은 태양의 빛을 반사하기 때문입니다.']],
 'legacy-fact-1':['지구는 태양 주위를 돌아요. 한 바퀴는 약 1년이에요.','지구가 태양 주위를 도는 운동을 공전이라고 합니다. 한 번 공전하는 데 걸리는 시간이 우리가 사용하는 해의 길이와 관계가 있습니다.',['지구가 태양을 두 바퀴 돈다면 약 몇 년이 지났을까요?',['약 2년','약 2일','약 2개월'],0,'한 바퀴에 약 1년이므로 두 바퀴에 약 2년입니다.']],
 'legacy-fact-2':['세종 때 만든 한글은 1446년에 훈민정음으로 반포됐어요.','한글이 만들어진 일과 훈민정음이 반포된 일을 구별해 이해할 수 있습니다. 글에 나온 반포 연도는 세종 시대에 있었던 역사적 사건의 시점을 알려 줍니다.',['이 글에서 날짜를 정확하게 확인할 수 있는 사건은?',['훈민정음의 반포','수원 화성의 완성','첨성대의 건설'],0,'글에 명시된 1446년은 훈민정음 반포 연도입니다.']],
 seasons:['지구의 자전축은 기울어져 있어요. 그래서 햇빛을 받는 정도가 달라지고 계절도 바뀌어요.','지구가 태양에 가까워지기만 해서 계절이 바뀌는 것은 아닙니다. 햇빛이 닿는 방향과 낮의 길이가 달라지는 점이 중요합니다.'],
 bees:['벌은 꽃에서 꿀과 꽃가루를 얻어요. 꽃가루가 다른 꽃으로 옮겨지면 식물이 열매나 씨앗을 만드는 데 도움이 돼요.','꽃가루를 옮기는 과정은 벌이 음식을 찾는 동안 일어납니다. 벌과 꽃이 서로 다른 방식으로 도움을 얻는 관계라는 점에 주목해 보세요.'],
 tides:['달과 태양의 중력으로 바닷물 높이가 오르내려요. 높은 때는 만조, 낮은 때는 간조라고 해요.','바닷가마다 지형이 달라 물높이가 바뀌는 때도 같지 않을 수 있습니다. 안전하게 해안을 탐방하려면 방문할 장소의 물때를 확인해야 합니다.'],
 cheomseongdae:['경주 첨성대는 신라 사람이 하늘을 관찰하려 만든 돌 건축물로 알려져 있어요. 선덕여왕 때 건립된 것으로 추정해요.','옛사람들에게 천문 관측은 농사 시기를 짐작하는 데에도 관련이 있었습니다. 그들이 남긴 건축물을 통해 당시의 과학 기술과 생활을 알아볼 수 있습니다.'],
 jeju:['한라산은 제주도에 있는 우리나라에서 가장 높은 산이에요. 성산일출봉과 거문오름 용암동굴계도 제주 세계자연유산이에요.','화산 활동이 만들어 낸 그릇 모양 지형이나 용암동굴은 오랜 자연 과정의 흔적입니다. 이러한 지형을 살피면 제주도가 어떻게 형성되었는지 이해하는 데 도움이 됩니다.'],
 lava:['땅속에서 녹은 암석은 마그마예요. 밖으로 나온 것은 용암이고, 식으면 굳어 암석이 될 수 있어요.','한 물질이 땅속과 지표에서 서로 다른 이름으로 불릴 수 있습니다. 그 차이를 이해하면 화산에서 암석이 만들어지는 과정을 설명할 수 있습니다.'],
 'save-goal':['용돈 중 일부를 모아 두어요. 무엇을 사기 위해 얼마를 모을지 정하고 기록하면 좋아요.','저축이 얼마나 이루어졌는지는 목표 금액과 현재 모은 돈을 비교하여 알 수 있습니다. 조금씩 모으더라도 꾸준히 확인하면 다음에 무엇을 할지 결정하기 쉽습니다.'],
 compound:['복리는 처음 맡긴 돈과 이전에 받은 이자를 함께 기준으로 이자를 계산하는 방식이에요.','이자를 꺼내 쓰는 경우와 그 이자를 그대로 두는 경우에는 다음 이자 계산의 기준이 달라질 수 있습니다. 복리는 계산 방법이지 투자 수익을 보장하는 약속이 아닙니다.']
};
const readingBank12=readingBank11.map(r=>{
 const a=readingAdapt12[r.id];if(!a)throw Error('Missing reading tier');
 const existingReason=r.variants.find(v=>v.skill==='이유·관계 생각하기');
 const reason=existingReason||{skill:'이유·관계 생각하기',prompt:a[2][0],opts:a[2][1],answer:a[2][1][a[2][2]],ex:a[2][3]};
 return {...r,passages:[a[0],r.passage,r.passage+' '+a[1]],variants:[r.variants[0],r.variants.find(v=>!v.opts),reason]}
});
function readingPool12(g){return readingBank12.filter(r=>r.min<=Math.max(1,g))}
// One child's history only. Unassigned topics first, then longest since
// last assigned/attempted, with deterministic date-based tie-breaking.
function readingSchedule12(s,g,level,day,bank=readingBank12,eligibleGrade=Math.max(1,readingGradeForLevel(g,level))){
 const pool=bank.filter(r=>r.min<=eligibleGrade),last=new Map(),tallies=new Map(),rows=[];
 const dx=s.diagnostic,usable=validDiagnostic(dx)&&dx.grade===diagnosticGrade(g)&&dx.day<=day;
 for(const [d,r] of Object.entries(s.records||{}).filter(([d])=>d<day).sort(([a],[b])=>a.localeCompare(b))){
  for(const [k,q] of Object.entries(r.questions||{})){if(!k.startsWith('문해력:')||!q?.contentId)continue;last.set(q.contentId,d);
   const ans=r.answers?.[k];if(ans&&typeof ans.first==='boolean'&&(!usable||d>dx.day)&&(r.grade==null||diagnosticGrade(r.grade)===diagnosticGrade(g))&&['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기'].includes(q.readingSkill))rows.push([q.readingSkill,ans.first])
  }
 }
 for(const [skill,ok] of rows.slice(-30)){const t=tallies.get(skill)||{n:0,correct:0};t.n++;t.correct+=Number(ok);tallies.set(skill,t)}
 let focus=[...tallies.entries()].filter(([,t])=>t.n>=3&&t.correct/t.n<.6).sort((a,b)=>a[1].correct/a[1].n-b[1].correct/b[1].n||a[0].localeCompare(b[0]))[0]?.[0]||null;
 if(!focus&&usable&&dx.version>=2){
  focus=Object.keys(s.diagnostic.readingSkills).map(k=>[k,diagnosticIndependentSkill146(s.diagnostic,'문해력',k)]).filter(([k,t])=>(tallies.get(k)?.n||0)<3&&t.total>=2&&t.correct/t.total<.6).sort((a,b)=>a[1].correct/a[1].total-b[1].correct/b[1].total)[0]?.[0]||null
 }
 const order=pool.slice().sort((a,b)=>(last.get(a.id)||'').localeCompare(last.get(b.id)||'')||hash(day+a.id)-hash(day+b.id)).map(r=>r.id);
 return {order,focus,distinctSeen:pool.filter(r=>last.has(r.id)).length,tallies:Object.fromEntries(tallies)}
}
function makeReading12(g,day,i,level,order,focus,bank=readingBank12,bankVersion=12,eligibleGrade=Math.max(1,readingGradeForLevel(g,level))){
 const pool=bank.filter(r=>r.min<=eligibleGrade),ids=new Set(pool.map(r=>r.id));const ordered=Array.isArray(order)&&order.length===pool.length&&new Set(order).size===pool.length&&order.every(x=>ids.has(x))?order:pool.slice().sort((a,b)=>hash(day+a.id)-hash(day+b.id)).map(x=>x.id);
 const r=pool.find(x=>x.id===ordered[i%ordered.length]),tier=level,pattern=level===0?[0]:level===1?[0,1,2]:[2,1,2,1,0];let n=pattern[i%pattern.length];
 // For weak skills, favor them twice per three tasks after enough evidence;
 // a basic-level learner still receives guided literal items.
 const preferred=r.variants.findIndex(v=>v.skill===focus);
 if(level>0&&preferred>=0&&i%3!==1)n=preferred;
 const v=r.variants[n],base={q:r.passages[tier]+'\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,sourceVerified:true,sourceReviewed:r.reviewed||'2026-12-26',readingBank:bankVersion,readingSkill:v.skill,readingTier:tier,contentId:r.id,topic:r.topic,unit:r.topic.startsWith('경제')?'reading-economy':'reading-facts'};
 if(v.opts){const k=hash(day+r.id+v.prompt)%v.opts.length;return {...base,opts:v.opts.slice(k).concat(v.opts.slice(0,k))}}
 return {...base,responseType:'short',aliases:v.aliases.slice()}
}
const verifiedBefore12=isVerifiedReadingSource;
isVerifiedReadingSource=function(q){
 if(q?.readingBank!==12)return verifiedBefore12(q);
 const r=readingBank12.find(x=>x.id===q.contentId);
 if(!r||![0,1,2].includes(q.readingTier)||q.sourceVerified!==true||q.sourceReviewed!=='2026-12-26'||q.src!==r.source||q.topic!==r.topic)return false;
 return r.variants.some((v,i)=>(q.readingTier!==0||i===0)&&q.q===r.passages[q.readingTier]+'\n'+v.prompt&&q.answer===v.answer&&q.ex===v.ex&&q.readingSkill===v.skill&&(
 v.opts?Array.isArray(q.opts)&&JSON.stringify(q.opts.slice().sort())===JSON.stringify(v.opts.slice().sort())&&q.responseType==null:
 q.responseType==='short'&&!q.opts&&JSON.stringify(q.aliases)===JSON.stringify(v.aliases)
 ))
}
// Additional source-grounded topics: independent fixed text at each reading tier.
const readingExtra13=[
 ['rainbow',1,'과학·날씨','NOAA National Weather Service — Rainbow','https://forecast.weather.gov/glossary.php?word=rainbow',[
 '햇빛이 작은 물방울을 만나면 여러 색으로 나뉘어 무지개가 보일 수 있어요.',
 '비가 오는 중이나 그친 뒤에 햇빛이 공기 속의 물방울을 통과하면 빛의 방향이 바뀌고 여러 색으로 나뉠 수 있습니다. 그래서 하늘에 색이 다른 띠로 이루어진 무지개가 보이기도 합니다.',
 '비가 오는 중이나 그친 뒤 햇빛이 공기 속 물방울을 만나면 빛의 방향이 바뀌고 여러 색으로 나뉠 수 있습니다. 이 과정에는 굴절, 반사, 분산이 관련됩니다. 무지개는 물방울이 스스로 여러 색의 빛을 내는 것이 아니라 햇빛 속 여러 색이 다르게 나뉘어 보이는 현상입니다.'],
 ['무지개가 보이도록 햇빛과 만나는 작은 것은?',['물방울','모래','종이'],0,'햇빛이 공기 속의 물방울을 만나면 무지개가 보일 수 있습니다.'],
 ['무지개에 여러 색이 생기는 까닭은?',['햇빛이 물방울을 만나 나뉘기 때문','물방울이 혼자 색깔의 빛을 만들기 때문','구름에 여러 색의 물감을 칠했기 때문'],0,'햇빛은 물방울에서 굴절·반사·분산되어 여러 색으로 보입니다.'],
 ['비가 그친 뒤 햇빛과 물방울 때문에 보이는 여러 색의 띠는?','무지개',[],'햇빛이 물방울을 만나 여러 색으로 보여 무지개가 생깁니다.']],
 ['coral',2,'과학·생태','NOAA — Coral reefs','https://www.noaa.gov/explainers/coral-reefs-essential-and-threatened',[
 '산호는 식물처럼 보이지만 동물이에요. 산호초에는 물고기와 여러 바다 생물이 살아요.',
 '산호는 돌이나 식물처럼 보일 수 있지만 동물입니다. 산호가 만든 산호초는 물고기와 해마, 바다거북 같은 다양한 바다 생물에 살아갈 공간을 제공합니다. 산호초는 바닷속의 중요한 생태계입니다.',
 '산호는 바위나 식물과 닮은 모습이어도 살아 있는 동물입니다. 산호초에는 물고기, 해마, 바다거북 등 여러 바다 생물이 의지하며 살아갑니다. 산호초의 환경이 나빠지면 산호뿐 아니라 산호초에서 먹이를 구하거나 몸을 숨기던 생물에게도 영향을 줄 수 있습니다.'],
 ['산호는 어떤 생물인가요?',['동물','식물','돌멩이'],0,'산호는 식물처럼 보여도 동물입니다.'],
 ['산호초를 보호하면 무엇에 도움이 될까요?',['많은 바다 생물이 살 곳을 지키는 데','모든 바닷물을 없애는 데','물고기가 바다에 살지 못하게 하는 데'],0,'산호초는 여러 종류의 바다 생물이 의지하는 서식지입니다.'],
 ['산호가 만든 많은 바다 생물의 생활 공간을 무엇이라고 하나요?','산호초',[],'산호초에는 다양한 바다 생물이 살아갑니다.']],
 ['jikji',2,'역사·기술','UNESCO — Jikji','https://www.unesco.org/en/memory-world/baegun-hwasang-chorok-buljo-jikji-simche-yojeol-volii-second-volume-anthology-great-buddhist-priests',[
 '직지는 고려 때 1377년에 청주에서 금속 활자로 인쇄한 책이에요. 지금 남아 있는 금속 활자 인쇄 책 가운데 가장 오래된 책이에요.',
 '직지는 고려 시대의 책입니다. 1377년 청주 흥덕사에서 금속으로 만든 활자를 이용해 인쇄했습니다. 지금까지 남아 있는 책 가운데 금속 활자로 인쇄한 가장 오래된 사례로, 옛 인쇄 기술을 보여 주는 자료입니다.',
 '직지는 고려 시대인 1377년 청주 흥덕사에서 금속 활자로 찍은 책입니다. 금속 활자는 글자 모양의 금속 조각을 조합하여 인쇄하는 방식입니다. 직지는 현존하는 금속 활자 인쇄 책 가운데 가장 오래된 사례로 알려져 있습니다. “현재 남아 있는 가장 오래된 책”이라는 뜻과 “활자 기술이 처음 발명된 때”는 구별해서 이해해야 합니다.'],
 ['직지를 인쇄할 때 사용한 것은?',['금속 활자','색연필','디지털 프린터'],0,'직지는 1377년 금속 활자로 인쇄한 책입니다.'],
 ['직지가 인쇄 기술의 역사에서 중요한 까닭은?',['현존하는 오래된 금속 활자 인쇄 사례를 보여 주어서','세계 모든 책의 내용이 그 안에 있어서','1377년이 금속 활자 첫 발명일임을 확정해서'],0,'직지는 남아 있는 금속 활자 인쇄물 중 가장 오래된 사례로 기술의 역사를 이해하는 데 중요합니다.'],
 ['1377년 청주에서 금속 활자로 인쇄한 책의 이름은?','직지',['직지심체요절','직지심체요절 하권'],'이 책은 직지 또는 직지심체요절이라고 부릅니다.']],
 ['woodblocks',2,'역사·문화','UNESCO — Haeinsa Janggyeong Panjeon','https://whc.unesco.org/en/list/737',[
 '해인사에는 고려 때 만든 팔만대장경 목판이 있어요. 목판을 잘 보관하는 건물도 문화유산이에요.',
 '해인사에는 고려 시대에 새긴 팔만대장경 목판이 보존되어 있습니다. 장경판전이라는 건물에는 귀중한 목판들이 상하지 않도록 보관되어 왔습니다. 목판과 보관 건물은 옛 기록과 보존 기술을 알려 줍니다.',
 '해인사 팔만대장경은 고려 시대에 글을 새긴 수많은 나무 목판으로 이루어져 있습니다. 이를 보관하는 장경판전은 목판이 오랫동안 보존될 수 있도록 설계된 특별한 건축물입니다. 옛 기록을 미래에 전하려면 내용뿐 아니라 기록을 담은 물건의 보존 환경도 중요합니다.'],
 ['해인사에 보존된 팔만대장경은 무엇에 글을 새긴 것인가요?',['나무 목판','유리창','플라스틱판'],0,'팔만대장경은 고려 시대 나무 목판에 새긴 기록입니다.'],
 ['장경판전이 문화유산으로 중요한 까닭은?',['귀중한 목판을 오래 보존하는 건축 기술을 보여 주어서','목판을 모두 태우는 건물이라서','기록과 아무 관련이 없어서'],0,'오랫동안 목판을 보존해 온 특별한 건축·보관 기술이 중요합니다.'],
 ['해인사에서 목판을 보관하는 건물 이름은?','장경판전',['해인사 장경판전'],'장경판전은 팔만대장경 목판을 보관하는 건물입니다.']],
 ['jupiter',1,'과학·우주','NASA — Jupiter','https://science.nasa.gov/jupiter/',[
 '목성은 태양계에서 가장 큰 행성이에요. 목성이 한 번 도는 데는 지구보다 짧은 시간이 걸려요.',
 '목성은 태양에서 다섯 번째로 가까운 행성이며 태양계에서 가장 큽니다. 이렇게 큰 행성이지만 스스로 한 바퀴 도는 데 약 10시간이 걸립니다. 지구의 하루인 약 24시간보다 짧습니다.',
 '목성은 태양에서 다섯 번째 행성이며 태양계에서 가장 큽니다. 목성의 자전 시간은 약 10시간으로 지구의 약 24시간보다 짧습니다. 행성의 크기와 그 행성에서 하루가 얼마나 긴지는 별개입니다. 크기만 보고 자전 시간이 길 것이라고 단정할 수는 없습니다.'],
 ['태양계에서 가장 큰 행성은?',['금성','목성','지구'],1,'목성은 태양계의 가장 큰 행성입니다.'],
 ['목성의 하루와 지구의 하루를 비교하면?',['목성의 하루가 더 짧다','목성의 하루가 더 길다','모든 행성의 하루는 같다'],0,'목성은 약 10시간, 지구는 약 24시간에 자전합니다.'],
 ['태양에서 다섯 번째에 있으며 가장 큰 행성은?','목성',[],'목성은 태양계의 다섯 번째 행성이자 가장 큰 행성입니다.']],
 ['voyager-2026',3,'과학·시사','NASA — Voyager 1, 2026-12-22','https://science.nasa.gov/blogs/voyager/2026/12/22/nasas-voyager-1-returns-science-data-to-earth-again/',[
 '보이저 1호는 먼 우주를 탐사하는 우주선이에요. 2026년 12월에 과학 자료를 지구로 다시 보내기 시작했어요.',
 '2026년 12월 22일 NASA는 보이저 1호에서 과학 자료를 다시 받기 시작했다고 발표했습니다. 자료를 보내는 데 문제가 있었지만 기술자들이 원인을 살피고 과학 관측 자료 전송을 재개했습니다. 멀리 있는 우주선의 자료는 우주를 이해하는 데 도움이 됩니다.',
 '2026년 12월 22일 NASA는 보이저 1호가 과학 관측 자료를 다시 지구로 보내고 있다고 발표했습니다. 문제 해결 과정에서는 우주선 상태를 나타내는 공학 자료를 확인한 뒤 과학 자료 전송을 재개했습니다. 해결한 부분과 앞으로 점검할 부분을 구분해야 합니다. 지구에서 멀리 떨어진 탐사선의 관측 자료는 직접 가기 어려운 우주 공간을 이해하도록 돕습니다.'],
 ['2026년 12월 22일 NASA가 발표한 소식은?',['보이저 1호가 과학 자료를 다시 보냄','보이저 1호가 지구로 착륙함','보이저 1호가 달에 집을 지음'],0,'NASA는 과학 자료 전송이 재개되었다고 발표했습니다.'],
 ['과학 자료를 다시 보낸다는 소식에서 알 수 있는 것은?',['전송 문제 해결에 진전이 있었다','우주선의 모든 향후 점검이 끝났다','우주선이 지구에 돌아왔다'],0,'과학 자료를 다시 받았다는 것은 문제 해결의 진전이며 모든 점검 종료를 뜻하지는 않습니다.'],
 ['이 소식의 우주 탐사선 이름은?','보이저 1호',['보이저1호','보이저 1','Voyager 1'],'보이저 1호는 먼 우주의 자료를 보내는 탐사선입니다.']],
 ['groundwater',2,'과학·환경','USGS — Infiltration and the Water Cycle','https://www.usgs.gov/water-science-school/science/infiltration-and-water-cycle',[
 '비가 땅에 스며들면 땅속의 물이 되기도 해요. 땅속에 있는 물을 지하수라고 해요.',
 '비가 내리면 물의 일부는 땅 위를 흘러 강과 바다로 갑니다. 또 다른 일부는 땅속으로 스며들어 지하수가 됩니다. 지하수는 땅속의 흙과 암석 틈에 있고 이동하면서 지표로 다시 나올 수도 있습니다.',
 '비가 내릴 때 모든 빗물이 강으로 곧장 흘러가는 것은 아닙니다. 일부분은 흙이나 암석 사이로 스며들어 지하수가 됩니다. 땅속으로 스며드는 물은 지하수의 양을 보충할 수 있고, 땅속의 물은 물의 순환을 이루는 중요한 부분입니다. 지표에서 보이는 강만이 물의 전부가 아닙니다.'],
 ['땅속에 스며들어 있는 물은?',['지하수','운동장','구름'],0,'일부 빗물이 땅속으로 스며들어 지하수가 됩니다.'],
 ['비가 땅으로 스며드는 현상이 중요한 이유는?',['지하수를 보충하는 데 도움이 되어서','모든 물이 영원히 사라지기 때문에','물이 다시는 흐르지 못하기 때문에'],0,'땅에 스며드는 물은 지하수의 양을 보충합니다.'],
 ['땅속의 흙과 암석 틈에 있는 물을 무엇이라고 하나요?','지하수',[],'지하수는 땅속의 물을 뜻합니다.']],
 ['exercise',1,'건강·생활','CDC — Health Benefits of Physical Activity for Children','https://www.cdc.gov/physical-activity-basics/health-benefits/children.html',[
 '달리기나 걷기처럼 몸을 움직이는 활동은 힘을 기르는 데 도움이 돼요. 뼈와 근육도 튼튼해질 수 있어요.',
 '즐겁게 뛰고 걷거나 놀이하며 몸을 움직이는 활동은 어린이에게 여러 이점이 있습니다. 근육과 뼈가 자라는 데 도움이 되고 몸과 마음의 건강에도 좋습니다. 이런 움직임을 신체활동이라고 합니다. 꾸준히 움직이는 습관을 기르는 것이 중요합니다.',
 '몸을 움직이는 활동은 근육과 뼈를 튼튼하게 하는 데 도움이 됩니다. 어린이의 주의 집중과 기억, 마음의 건강에도 좋은 영향을 줄 수 있습니다. 신체활동은 잘해야 하는 경쟁만을 뜻하는 것이 아니라 걷기, 뛰기, 놀이처럼 생활 속에서 즐겁게 이루어질 수도 있습니다.'],
 ['몸을 움직이는 활동은 무엇에 도움이 될까요?',['뼈와 근육을 튼튼하게 하기','뼈를 일부러 약하게 하기','몸을 전혀 쓰지 않기'],0,'어린이 신체활동은 뼈와 근육에 좋은 영향을 줍니다.'],
 ['운동이 꼭 대회에 나가는 것만을 뜻하지 않는 이유는?',['걷기와 놀이도 몸을 움직이는 활동이기 때문','운동을 하려면 반드시 상을 받아야 하기 때문','일상에서 하는 놀이는 운동과 관계없기 때문'],0,'걷기·뛰기·놀이 같은 움직임도 신체활동에 포함됩니다.'],
 ['걷기나 뛰기처럼 움직이는 것은 어떤 활동인가요?','신체활동',['운동','몸을 움직이는 활동'],'몸을 움직이는 활동을 신체활동이라고 합니다.']],
 ['purchasing-power',3,'경제·생활','SEC Investor.gov — Purchasing Power','https://www.investor.gov/introduction-investing/investing-basics/glossary/purchasing-power',[
 '같은 돈이라도 물건의 가격이 오르면 살 수 있는 양이 줄어들어요. 돈으로 살 수 있는 힘을 구매력이라고 해요.',
 '구매력은 일정한 돈으로 살 수 있는 물건과 서비스의 양을 뜻합니다. 예를 들어 빵 한 개가 1,000원에서 2,000원으로 오른다면 같은 2,000원으로 살 수 있는 빵은 두 개에서 한 개로 줄어듭니다.',
 '구매력은 일정한 돈으로 어느 정도의 물건이나 서비스를 살 수 있는지를 나타냅니다. 물건 가격이 오르면 같은 돈으로 살 수 있는 양이 줄어들 수 있습니다. 돈의 숫자가 같아도 가격의 변화에 따라 실제 생활에서 사용할 수 있는 가치가 달라질 수 있다는 점을 이해하는 것이 중요합니다.'],
 ['구매력은 무엇을 뜻하나요?',['돈으로 물건·서비스를 살 수 있는 힘','돈의 종이 색깔','돈이 지갑에서 차지하는 자리'],0,'구매력은 일정한 돈으로 살 수 있는 물건과 서비스의 양과 관련됩니다.'],
 ['같은 2,000원인데 빵 가격이 1,000원에서 2,000원으로 올랐다면?',['살 수 있는 빵이 두 개에서 한 개로 줄어든다','두 개에서 세 개로 늘어난다','항상 두 개를 살 수 있다'],0,'가격 상승으로 같은 돈이 살 수 있는 양이 줄어듭니다.'],
 ['일정한 돈으로 물건을 살 수 있는 힘을 무엇이라고 하나요?','구매력',[],'구매력은 돈으로 살 수 있는 물건과 서비스의 양을 뜻합니다.']],
 ['needs-wants',1,'경제·용돈','CFPB — Financial knowledge and decision-making skills','https://www.consumerfinance.gov/consumer-tools/educator-tools/youth-financial-education/learn/financial-knowledge-decision-making-skills/',[
 '물건을 살 때 꼭 필요한 것과 갖고 싶은 것을 나누어 생각해요. 가진 돈 안에서 필요한 것을 먼저 사면 좋아요.',
 '용돈은 무한하지 않으므로 무엇을 먼저 살지 정해야 합니다. 학교에서 쓸 공책처럼 필요한 물건과 사면 즐겁지만 꼭 필요하지 않을 수도 있는 물건을 나누어 생각해 볼 수 있습니다. 가진 돈을 어떻게 사용할지 미리 정하는 소비 계획이 중요합니다.',
 '필요한 물건과 갖고 싶은 물건은 상황에 따라 다를 수 있습니다. 가진 돈이 한정되어 있다면 먼저 필요한 것을 선택하고 남은 돈을 저축하거나 원하는 물건을 살지 결정할 수 있습니다. 이처럼 돈의 쓰임을 미리 정하는 소비 계획은 다른 것에 쓸 수 있는 돈도 생각하는 일입니다.'],
 ['돈이 많지 않을 때 무엇을 먼저 사는 것이 좋을까요?',['필요한 물건','보이는 모든 물건','값이 가장 비싼 물건'],0,'가진 돈으로 필요한 것을 우선하고 남은 돈의 사용을 계획할 수 있습니다.'],
 ['공책을 사야 하는데 갖고 싶은 장난감도 있다면 알맞은 방법은?',['공책에 필요한 금액을 남겨 두고 장난감도 살 수 있는지 생각한다','먼저 장난감을 사고 공책 살 돈을 생각하지 않는다','둘 다 값을 확인하지 않고 산다'],0,'필요한 것과 원하는 것을 구분해 예산 안에서 선택하는 것이 좋습니다.'],
 ['가진 돈을 어떻게 쓸지 미리 정하는 것을 무엇이라고 할 수 있나요?','소비 계획',['예산','용돈 계획','돈 쓰기 계획'],'필요한 지출과 남은 돈을 미리 정하면 계획적인 소비를 할 수 있습니다.']]
];

const new13=readingExtra13.map(r=>({id:r[0],min:r[1],topic:r[2],source:r[3]+': '+r[4],passages:r[5],variants:[
 {skill:'글 속 단서 찾기',prompt:r[6][0],opts:r[6][1],answer:r[6][1][r[6][2]],ex:r[6][3]},
 {skill:'핵심 내용 짧게 답하기',prompt:r[8][0],answer:r[8][1],aliases:r[8][2],ex:r[8][3]},
 {skill:'이유·관계 생각하기',prompt:r[7][0],opts:r[7][1],answer:r[7][1][r[7][2]],ex:r[7][3]}
]}));
const readingBank13=readingBank12.concat(new13);
function readingPool13(g){return readingBank13.filter(r=>r.min<=Math.max(1,g))}
function readingSchedule13(s,g,level,day){return readingSchedule12(s,g,level,day,readingBank13)}
function makeReading13(g,day,i,level,order,focus){return makeReading12(g,day,i,level,order,focus,readingBank13,13)}
const verifiedBefore13=isVerifiedReadingSource;
isVerifiedReadingSource=function(q){
 if(q?.readingBank!==13)return verifiedBefore13(q);
 const r=readingBank13.find(x=>x.id===q.contentId);
 if(!r||![0,1,2].includes(q.readingTier)||q.sourceVerified!==true||q.sourceReviewed!=='2026-12-26'||q.src!==r.source||q.topic!==r.topic)return false;
 return r.variants.some((v,i)=>(q.readingTier!==0||i===0)&&q.q===r.passages[q.readingTier]+'\n'+v.prompt&&q.answer===v.answer&&q.ex===v.ex&&q.readingSkill===v.skill&&(
 v.opts?Array.isArray(q.opts)&&JSON.stringify(q.opts.slice().sort())===JSON.stringify(v.opts.slice().sort())&&q.responseType==null:
 q.responseType==='short'&&!q.opts&&JSON.stringify(q.aliases)===JSON.stringify(v.aliases)
 ))
}

// v14: source-grounded, newly authored factual passages. v13 remains immutable.
const readingExtra14=[
 ['magnets',1,'과학·물리','NASA — Magnetic Math','https://science.nasa.gov/wp-content/uploads/2023/09/Magnetic_Math.pdf#page=14',[
 '자석에는 N극과 S극이 있어요. 같은 극끼리는 밀어내고 다른 극끼리는 끌어당겨요.',
 '막대자석의 양 끝에는 N극과 S극이 있습니다. N극끼리 또는 S극끼리 가까이 놓으면 서로 밀어냅니다. N극과 S극을 가까이 놓으면 서로 끌어당깁니다. 자석 끝의 방향을 바꾸면 작용하는 힘도 달라집니다.',
 '자석 두 개를 가까이 가져가면 눈에 보이지 않는 힘이 작용합니다. 막대자석에는 N극과 S극이 있고 같은 극은 서로 밀어내며 서로 다른 극은 끌어당깁니다. 따라서 한 자석을 뒤집어서 마주 보는 극이 달라지면 밀어내던 두 자석이 끌어당길 수 있습니다. 자석의 힘은 직접 닿지 않아도 작용할 수 있습니다.'],
 ['자석의 두 극은 무엇인가요?',['N극과 S극','위쪽 극과 아래쪽 극','동극과 서극'],0,'막대자석에는 N극과 S극이 있습니다.'],
 ['N극끼리 밀어내던 자석 중 하나를 뒤집으면 어떻게 될까요?',['서로 끌어당길 수 있다','여전히 같은 극끼리 만난다','두 자석이 스스로 사라진다'],0,'뒤집으면 N극과 S극이 마주 보므로 서로 끌어당깁니다.'],
 ['N극과 마주 보았을 때 끌어당기는 극은?','S극',['s 극','남극'],'서로 다른 극인 N극과 S극은 끌어당깁니다.']],
 ['ice-density',2,'과학·물질','USGS — Water Density','https://www.usgs.gov/water-science-school/science/water-density',[
 '얼음은 물에 뜰 수 있어요. 같은 크기의 물보다 얼음이 더 가볍기 때문이에요.',
 '물이 얼면 물질을 이루는 아주 작은 알갱이의 배열이 달라져 서로의 사이가 넓어집니다. 그 결과 같은 부피의 액체 물보다 얼음의 질량이 작습니다. 그래서 얼음은 물 위에 뜹니다. 같은 부피에 얼마나 많은 질량이 있는지를 밀도라고 합니다.',
 '물은 얼면서 물 분자들이 일정한 배열을 이루어 액체 상태일 때보다 공간을 더 많이 차지합니다. 같은 질량의 물이 더 넓은 부피를 차지하므로 얼음의 밀도는 액체 물보다 낮습니다. 이 차이 때문에 얼음 조각은 물 위에 뜨며, 추운 날 호수도 표면부터 얼 수 있습니다. 물질이 단단한지 여부만으로 뜨고 가라앉는지를 설명할 수는 없습니다.'],
 ['얼음은 보통 물 위에서 어떻게 되나요?',['뜬다','바닥으로 가라앉는다','물과 아무 관계가 없다'],0,'얼음의 밀도가 액체 물보다 낮아 뜰 수 있습니다.'],
 ['얼음이 물에 뜨는 이유는?',['같은 부피의 얼음이 물보다 질량이 작아서','얼음의 온도가 물보다 높아서','단단한 물질은 모두 떠서'],0,'같은 부피에서 얼음의 질량이 더 작으므로 밀도가 낮습니다.'],
 ['같은 부피에 얼마나 많은 질량이 있는지를 나타내는 말은?','밀도',[],'밀도는 질량을 부피로 나눈 성질을 나타냅니다.']],
 ['cloud-watch',1,'과학·날씨','NOAA — Clouds','https://www.noaa.gov/jetstream/clouds',[
 '구름은 공기 중의 아주 작은 물방울이나 얼음 알갱이가 모인 모습이에요. 구름의 모양과 빛깔은 여러 가지예요.',
 '공기 중의 물이 아주 작은 물방울이나 얼음 알갱이가 되어 모이면 구름을 볼 수 있습니다. 구름은 하늘에 높거나 낮게 나타나고 모양과 색깔도 여러 가지입니다. 구름이 있다고 항상 비가 내리는 것은 아니므로 날씨를 알아볼 때는 다른 정보도 함께 살펴야 합니다.',
 '하늘에 보이는 구름은 공기 속 물방울이나 얼음 결정이 모인 것입니다. 구름의 높이, 모양, 크기, 빛깔은 다양합니다. 구름 하나만 보고 비가 올지 확정하기는 어렵습니다. 여러 구름의 모습과 움직임, 다른 날씨 관측 정보를 함께 살피면 대기의 상태를 더 잘 이해할 수 있습니다.'],
 ['구름을 이루는 것은?',['작은 물방울이나 얼음 알갱이','모래 알갱이만','빛 알갱이만'],0,'구름은 물방울이나 얼음 알갱이가 모여 보이는 것입니다.'],
 ['구름만 보고 비가 올지 확정하기 어려운 이유는?',['구름의 모습이 다양하고 다른 날씨 정보도 필요해서','구름은 항상 같은 위치에 있어서','비는 구름과 관계없이 생겨서'],0,'구름의 종류와 기상 조건에 따라 날씨가 달라질 수 있습니다.'],
 ['작은 물방울이나 얼음 알갱이가 하늘에 모여 보이는 것은?','구름',[],'구름은 물방울 또는 얼음 결정이 공기 중에 모인 것입니다.']],
 ['hearing',2,'과학·인체','NIDCD — How Do We Hear?','https://www.nidcd.nih.gov/health/how-do-we-hear',[
 '소리가 귀 안으로 들어오면 고막이 떨려요. 귀에서 온 신호를 뇌가 받아 소리로 알아들어요.',
 '소리는 공기를 타고 귀 안으로 들어옵니다. 소리 때문에 귀 안의 얇은 막인 고막이 떨립니다. 그 떨림이 귀 안의 작은 뼈와 여러 기관에 전달되고, 신경을 통해 신호가 뇌로 전해집니다. 뇌는 이 신호를 소리로 알아들입니다.',
 '우리가 듣는 과정은 단순히 소리가 귀에 닿는 것으로 끝나지 않습니다. 소리의 움직임이 귓길을 지나 고막을 떨리게 하면, 가운데귀의 작은 뼈가 그 떨림을 전달합니다. 속귀의 기관이 이를 신경 신호로 바꾸면 청각 신경을 따라 뇌에 도착합니다. 뇌가 신호를 해석하여 말이나 음악 등으로 인식합니다.'],
 ['소리가 귀에 들어왔을 때 떨리는 얇은 막은?',['고막','눈꺼풀','혀'],0,'공기 중 소리가 귀에 들어오면 고막이 떨립니다.'],
 ['소리를 알아듣는 데 뇌가 중요한 까닭은?',['귀에서 온 신호를 해석하기 때문에','귀에서 공기를 만들어 내기 때문에','고막 대신 소리를 직접 내기 때문에'],0,'뇌는 귀에서 전달된 신경 신호를 소리로 인식합니다.'],
 ['귀에서 온 신호를 소리로 알아듣는 기관은?','뇌',['두뇌'],'귀에서 전달된 신호를 뇌가 처리합니다.']],
 ['braille',1,'사회·접근성','Library of Congress — About Braille','https://www.loc.gov/nls/services-and-resources/informational-publications/about-braille/',[
 '점자는 손끝으로 읽을 수 있도록 점을 볼록하게 만든 글이에요. 점의 배치를 바꾸어 여러 글자를 나타내요.',
 '점자는 볼록한 점을 여러 가지로 배열하여 글자와 숫자 등을 나타내는 방식입니다. 눈으로 인쇄된 글을 읽기 어려운 사람은 손끝으로 점의 모양을 알아보며 글을 읽을 수 있습니다. 책이나 표지에 점자를 사용하면 정보를 접할 방법이 늘어납니다.',
 '점자는 손끝의 촉각을 이용하는 읽기와 쓰기 방식입니다. 기본 점자 칸은 두 줄에 세 개씩 배치된 여섯 위치로 이루어지며, 볼록하게 표시된 점의 조합에 따라 글자나 숫자, 기호를 나타냅니다. 인쇄 글자를 보기 어려운 사람에게 점자 책과 표지는 정보를 스스로 확인할 수 있는 방법이 됩니다. 같은 정보를 다양한 방식으로 전달하면 더 많은 사람이 이용할 수 있습니다.'],
 ['점자는 주로 무엇으로 읽나요?',['손끝','귀','코'],0,'볼록한 점의 배치를 손끝으로 느끼며 읽습니다.'],
 ['표지나 책에 점자를 함께 표시하면 어떤 도움이 될까요?',['인쇄된 글을 보기 어려운 사람도 정보를 읽을 수 있다','모든 사람이 책을 빌릴 필요가 없어지게 한다','글자의 뜻이 서로 달라지게 한다'],0,'점자는 촉각으로 정보를 전달하는 읽기 방식입니다.'],
 ['손끝으로 볼록한 점을 읽는 글자 체계 이름은?','점자',[],'점자는 점의 조합으로 문자와 기호를 나타냅니다.']],
 ['celadon',2,'역사·미술','국립중앙박물관 — Celadon Maebyeong','https://www.museum.go.kr/ENG/contents/E0401000000.do?relicRecommendId=519688&schM=view',[
 '고려 청자는 아름다운 푸른빛이 도는 도자기예요. 청자에 구름과 학 같은 무늬를 새긴 작품도 있어요.',
 '고려 사람들은 푸른빛이 도는 도자기를 만들었습니다. 고려 청자에는 구름과 학 등 여러 무늬가 나타납니다. 상감 기법은 도자기의 바탕에 무늬를 새기고 다른 색의 흙을 채운 뒤 구워 장식하는 방법입니다. 고려 청자의 아름다운 색과 무늬는 옛 사람의 솜씨를 보여 줍니다.',
 '고려 청자는 옥빛을 닮은 유약 색과 세련된 형태로 잘 알려진 도자기입니다. 청자에 무늬를 나타내기 위해 바탕 흙에 선이나 그림을 새긴 다음 다른 색의 흙을 채우고 구운 상감 기법도 사용했습니다. 푸른 바탕에 서로 다른 빛깔의 무늬가 드러납니다. 오늘날 박물관에 보존된 작품을 보면 고려 장인들이 색과 무늬를 어떻게 조화시켰는지 생각할 수 있습니다.'],
 ['고려 청자에 도는 대표적인 빛은?',['푸른빛','분홍빛','형광 주황빛'],0,'고려 청자는 옥을 닮은 푸른빛으로 알려져 있습니다.'],
 ['상감 기법에서 무늬를 표현하는 방법은?',['무늬를 새겨 다른 색의 흙을 채우고 굽는다','완성된 그릇에 종이만 붙인다','흙을 쓰지 않고 유리만 녹인다'],0,'다른 색의 흙을 새긴 자리에 채워 장식하는 방식입니다.'],
 ['무늬를 새긴 곳에 다른 색의 흙을 채우는 장식 기법은?','상감',['상감 기법','상감기법'],'고려 청자의 대표적인 장식 방식 가운데 상감이 있습니다.']],
 ['unit-price',3,'경제·소비','NIST — Uniform Unit Pricing','https://www.nist.gov/programs-projects/uniform-unit-pricing-tools-consumers-fight-shrinkflation',[
 '같은 물건이 다른 크기로 팔릴 때는 한 개나 같은 무게당 가격도 비교할 수 있어요. 이를 단위 가격이라고 해요.',
 '마트에서 같은 종류의 물건이 서로 다른 양으로 팔릴 수 있습니다. 같은 단위의 양에 해당하는 가격을 단위 가격이라고 합니다. 예를 들어 연필 2개에 1,000원이면 한 개에 500원, 연필 3개에 1,200원이면 한 개에 400원입니다. 총가격뿐 아니라 단위 가격도 비교하면 도움이 됩니다.',
 '포장 크기가 다른 비슷한 물건을 고를 때에는 총가격만으로 같은 양의 비용을 비교하기 어렵습니다. 단위 가격은 한 개, 100그램처럼 같은 기준량당 가격을 나타냅니다. 연필 2개에 1,000원이면 개당 500원, 3개에 1,200원이면 개당 400원입니다. 단위 가격이 낮더라도 필요한 양과 예산에 맞는지 함께 생각해야 낭비를 줄일 수 있습니다.'],
 ['같은 기준량당 가격을 무엇이라고 하나요?',['단위 가격','전체 수량','저축 기간'],0,'단위 가격은 같은 기준량에 해당하는 가격입니다.'],
 ['연필을 한 개당 더 낮은 가격으로 사려면 어느 묶음이 유리한가요?',['3개에 1,200원인 묶음','2개에 1,000원인 묶음','두 묶음의 개당 가격이 같다'],0,'3개 묶음은 개당 400원, 2개 묶음은 개당 500원입니다.'],
 ['2개에 1,000원이라면 한 개의 가격은 몇 원인가요?','500원',['500','오백원'],'1,000원을 2개로 나누면 개당 500원입니다.']],
 ['opportunity-cost',2,'경제·선택','St. Louis Fed — Personal Finance Lessons','https://www.stlouisfed.org/open-vault/2019/august/back-to-school-free-lessons-personal-finance-economics',[
 '가진 시간이나 돈은 한정되어 있어요. 한 가지를 고르면 다른 좋은 선택을 못 할 수도 있어요.',
 '돈과 시간은 한정되어 있어서 하고 싶은 모든 것을 선택하기는 어렵습니다. 예를 들어 가진 돈으로 책, 퍼즐, 스티커 중 하나만 살 수 있고 책을 가장 좋아하며 퍼즐이 두 번째로 좋은 선택이라면, 책을 살 때 포기한 퍼즐의 가치가 기회비용입니다.',
 '선택할 수 있는 시간과 돈이 한정되어 있으면 여러 대안 중 하나를 선택해야 합니다. 기회비용은 내가 어떤 선택을 했을 때 포기한 대안 가운데 가장 가치 있다고 생각한 것의 가치입니다. 책이 가장 좋고 퍼즐이 그다음이며 스티커는 세 번째라고 생각하는 사람이 책을 사면 퍼즐이 다음으로 좋은 대안입니다. 내가 선택한 것과 포기하는 것을 함께 생각하면 현명한 결정을 하는 데 도움이 됩니다.'],
 ['한 가지를 선택해야 하는 이유로 글에 나온 것은?',['돈과 시간이 한정되어 있어서','선택할 때마다 시간이 늘어나서','돈으로 무엇이든 살 수 있어서'],0,'한정된 돈과 시간 때문에 모든 선택을 할 수는 없습니다.'],
 ['책을 골랐고 퍼즐이 두 번째로 좋았다면, 기회비용에 해당하는 것은?',['포기한 퍼즐의 가치','선택한 책과 퍼즐을 모두 얻는 것','세 번째로 좋았던 스티커의 가치'],0,'포기한 대안 중 가장 가치 있었던 것이 기회비용입니다.'],
 ['선택을 하면서 포기한 가장 좋은 대안의 가치를 무엇이라고 하나요?','기회비용',['기회 비용'],'기회비용은 선택하지 않은 가장 좋은 대안의 가치입니다.']],
 ['forest-fungi',2,'과학·생태','NPS — Decomposing Fungi','https://home.nps.gov/muwo/learn/nature/decomposing-fungi.htm',[
 '숲에는 죽은 나무를 분해하는 버섯을 비롯한 곰팡이류가 있어요. 나무 속 영양분이 흙으로 돌아가도록 도와요.',
 '숲에는 죽은 나무나 낙엽을 잘게 분해하는 곰팡이류가 있습니다. 이 생물들은 죽은 생물의 물질을 분해하며 영양분이 흙으로 돌아가는 데 중요한 역할을 합니다. 그 영양분은 새로운 생물이 자라는 데 도움을 줍니다. 모든 버섯을 먹을 수 있는 것은 아니므로 숲에서는 눈으로 관찰합니다.',
 '숲에서 죽은 나무가 오랫동안 쌓이기만 한다면 물질의 순환이 원활하지 않을 것입니다. 일부 곰팡이류는 썩어 가는 나무와 낙엽을 분해하며 그 속에 있던 영양분이 흙으로 돌아가도록 돕습니다. 이렇게 분해되는 물질은 다른 생물이 자랄 수 있는 환경과 이어집니다. 숲의 생태계를 이해하려면 살아 있는 식물과 동물뿐 아니라 분해에 참여하는 생물에도 관심을 가져야 합니다. 야생 버섯은 종류를 섣불리 판단하지 말고 관찰만 합니다.'],
 ['죽은 나무를 분해하는 생물로 글에 나온 것은?',['곰팡이류','햇빛','바람'],0,'일부 곰팡이류는 죽은 나무와 낙엽을 분해합니다.'],
 ['숲에서 분해하는 생물이 중요한 이유는?',['영양분이 흙으로 돌아가도록 돕기 때문에','낙엽을 모두 살아 있는 나무로 바꾸기 때문에','숲에 영양분이 전혀 없게 하기 때문에'],0,'분해 과정은 영양분의 순환과 새로운 생물의 성장에 기여합니다.'],
 ['죽은 나무에서 나온 영양분이 다시 돌아가는 곳은?','흙',['땅','토양'],'분해된 영양분은 흙으로 돌아갑니다.']],
 ['emergency-savings',2,'경제·저축','CFPB — Emergency Fund','https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/',[
 '갑자기 돈이 필요할 때를 생각해 조금씩 모아 둘 수 있어요. 이렇게 예상하지 못한 지출에 대비하는 돈은 비상금이에요.',
 '평소 계획하지 않았던 일 때문에 갑자기 돈이 필요할 수 있습니다. 자전거가 고장 나서 수리를 해야 하는 경우처럼 미리 알기 어려운 지출을 위해 돈을 모아 두는 방법이 있습니다. 이런 돈을 비상금이라고 합니다. 비상금은 평소 쓰는 돈이나 사고 싶은 물건을 위한 저축과 목적이 다릅니다.',
 '예산을 세워도 예상치 못한 수리비처럼 미리 정하지 못한 지출이 생길 수 있습니다. 비상금은 이런 상황에 대비해 따로 모아 둔 돈입니다. 평소에 작은 금액을 남겨 두면 갑작스러운 지출이 생겼을 때 계획을 크게 바꾸거나 다른 사람에게 돈을 빌려야 할 부담을 줄이는 데 도움이 됩니다. 필요한 금액은 사람마다 다를 수 있고, 돈을 모으는 목적을 구분하는 것이 중요합니다.'],
 ['뜻밖에 돈이 필요할 때를 대비해 모아 둔 돈은?',['비상금','물건의 판매 가격','할인 금액'],0,'비상금은 예상하지 못한 지출에 대비하는 돈입니다.'],
 ['비상금을 마련하는 까닭은?',['예상하지 못한 지출에 대비하려고','사고 싶은 모든 것을 당장 사려고','물건의 가격을 직접 바꾸려고'],0,'갑작스러운 지출이 생겨도 준비된 돈이 있으면 부담을 줄일 수 있습니다.'],
 ['예상하지 못한 지출에 대비하는 돈을 무엇이라고 하나요?','비상금',['긴급 자금','비상 자금'],'비상금은 갑자기 필요한 지출에 대비하여 모아 둔 돈입니다.']]
];
const new14=readingExtra14.map(r=>({id:r[0],min:r[1],topic:r[2],source:r[3]+': '+r[4],passages:r[5],variants:[
 {skill:'글 속 단서 찾기',prompt:r[6][0],opts:r[6][1],answer:r[6][1][r[6][2]],ex:r[6][3]},
 {skill:'핵심 내용 짧게 답하기',prompt:r[8][0],answer:r[8][1],aliases:r[8][2],ex:r[8][3]},
 {skill:'이유·관계 생각하기',prompt:r[7][0],opts:r[7][1],answer:r[7][1][r[7][2]],ex:r[7][3]}
]}));
const readingBank14=readingBank13.concat(new14);
function readingPool14(g){return readingBank14.filter(r=>r.min<=Math.max(1,g))}
function readingSchedule14(s,g,level,day){return readingSchedule12(s,g,level,day,readingBank14)}
function makeReading14(g,day,i,level,order,focus){return makeReading12(g,day,i,level,order,focus,readingBank14,14)}
const verifiedBefore14=isVerifiedReadingSource;
isVerifiedReadingSource=function(q){
 if(q?.readingBank!==14)return verifiedBefore14(q);
 const r=readingBank14.find(x=>x.id===q.contentId);
 if(!r||![0,1,2].includes(q.readingTier)||q.sourceVerified!==true||q.sourceReviewed!=='2026-12-26'||q.src!==r.source||q.topic!==r.topic)return false;
 return r.variants.some((v,i)=>(q.readingTier!==0||i===0)&&q.q===r.passages[q.readingTier]+'\n'+v.prompt&&q.answer===v.answer&&q.ex===v.ex&&q.readingSkill===v.skill&&(
 v.opts?Array.isArray(q.opts)&&JSON.stringify(q.opts.slice().sort())===JSON.stringify(v.opts.slice().sort())&&q.responseType==null:
 q.responseType==='short'&&!q.opts&&JSON.stringify(q.aliases)===JSON.stringify(v.aliases)
 ))
}

// v15: eight new factual topics. All passages and question text are original
// paraphrases of the linked institutional sources; legacy banks stay immutable.
const readingExtra15=[
 ['moon-phases',2,'과학·우주','NASA — Moon Phases','https://science.nasa.gov/moon/moon-phases/',[
  '달은 태양빛을 받아서 우리 눈에 보여요. 달이 지구 둘레를 돌면서 우리가 보는 밝은 부분의 모양이 바뀌어요.',
  '달 표면은 스스로 빛나는 것이 아니라 태양에서 온 빛을 반사합니다. 달이 지구 둘레를 움직이는 동안 우리가 볼 수 있는 밝은 부분의 크기는 달라집니다. 달이 실제로 작아졌다가 커지는 것은 아닙니다. 이러한 모습을 달의 위상이라고 합니다.',
  '태양빛을 직접 받는 달의 절반은 밝고 나머지는 어둡습니다. 달이 지구 주위를 도는 동안 지구에서 보이는 밝은 부분의 비율이 달라져 초승달이나 보름달처럼 여러 모습으로 보입니다. 이를 달의 위상이라고 합니다. 평소 달의 위상 변화는 지구의 그림자가 달을 매일 가리는 현상과 다릅니다. 달의 실제 크기도 그대로입니다.'],
  ['달을 밝게 보이게 하는 빛은 어디에서 오나요?',['태양','달 자체','지구의 가로등'],0,'달빛은 태양빛이 달 표면에서 반사되어 보이는 것입니다.'],
  ['달의 모양이 초승달에서 보름달로 달라져 보이는 이유는?',['달이 움직이면서 우리가 보는 밝은 부분의 크기가 달라지기 때문이다','달의 실제 몸체가 계속 커지기 때문이다','달이 밤마다 지구의 그림자를 통과하기 때문이다'],0,'달의 위치가 달라지면 우리가 볼 수 있는 햇빛을 받은 부분의 크기도 달라지지만 달 자체의 크기는 바뀌지 않습니다.'],
  ['달의 밝은 부분이 여러 모양으로 보이는 현상을 무엇이라고 하나요?','달의 위상',['위상','달 위상'],'지구에서 보이는 달의 밝은 부분 모양이 달라지는 현상을 달의 위상이라 합니다.']],
 ['seed-travel',2,'과학·생태','USDA Forest Service — Woody Plant Seed Manual','https://www.fs.usda.gov/nsl/Wpsm/Chapter1.pdf#page=18',[
  '나무의 씨앗 중에는 작은 날개나 털이 있는 것도 있어요. 이런 씨앗은 바람에 실려 떨어진 곳으로 옮겨질 수 있어요.',
  '나무의 씨앗은 바람이나 물, 동물에 의해 다른 곳으로 옮겨질 수 있습니다. 바람에 퍼지는 씨앗 중에는 작은 날개나 털이 있는 것도 있습니다. 이러한 모양은 공중에 더 오래 머무는 데 도움이 됩니다. 물에 뜨는 씨앗도 있고 동물이 옮기는 씨앗도 있습니다.',
  '나무 가까이에 떨어지는 씨앗도 있지만 바람, 물, 동물을 통해 멀리 퍼지는 씨앗도 있습니다. 바람으로 이동하는 씨앗은 작은 경우가 많고 종에 따라 털이나 날개 같은 구조가 있어 공중에 머무는 데 도움이 됩니다. 일부 씨앗은 물에 떠서 이동할 수 있습니다. 씨앗이 퍼지는 방법은 식물의 종류와 씨앗의 특징에 따라 다르므로 모든 씨앗이 한 가지 방법으로만 이동한다고 보기는 어렵습니다.'],
  ['작은 날개나 털이 있는 씨앗이 옮겨질 때 글에서 소개한 자연의 힘은?',['바람','햇빛의 색','달빛'],0,'일부 씨앗의 털과 날개는 바람에 실리는 데 도움이 됩니다.'],
  ['같은 장소에 자라는 여러 나무의 씨앗이 모두 같은 방법으로 멀리 갈까요?',['아니다. 씨앗의 생김새에 따라 바람이나 물, 동물로 퍼질 수 있다','그렇다. 모든 씨앗이 반드시 물에 떠서만 이동한다','그렇다. 씨앗의 모양과 이동은 전혀 관계가 없다'],0,'씨앗의 구조와 종류에 따라 퍼지는 방식이 달라집니다.'],
  ['바람에 이동하는 씨앗에 있을 수 있는 모양을 한 가지 쓰세요.','털',['날개','털과 날개','날개와 털','작은 날개'],'털이나 작은 날개는 일부 씨앗의 바람 이동을 돕습니다.']],
 ['soil-erosion',2,'과학·환경','USDA NRCS — Farmers and You: Conserving Our Natural Resources','https://www.nrcs.usda.gov/sites/default/files/2022-12/Montana-Farmers-and-You.pdf#page=3',[
  '비나 바람이 흙을 깎아 옮길 때가 있어요. 풀이 난 땅은 뿌리가 흙을 잡아 주어 흙이 덜 떠내려갈 수 있어요.',
  '비가 경사진 땅에 내리면 물이 흐르며 흙을 다른 곳으로 옮길 수 있습니다. 바람도 흙을 옮길 수 있습니다. 이 현상을 토양 침식이라고 합니다. 풀과 같은 식물의 뿌리는 흙을 붙잡고 잎과 줄기는 흙을 덮어 침식을 줄이는 데 도움이 됩니다.',
  '토양 침식은 바람이나 흐르는 물 때문에 땅 표면의 흙이 깎여 다른 곳으로 이동하는 현상입니다. 같은 경사와 비의 양이라도 식물이 자라는 땅에서는 뿌리가 흙을 붙잡고 식물은 표면을 덮기 때문에 흙이 덜 씻겨 갈 수 있습니다. 따라서 비가 많이 오는 때에는 흙을 덮어 보호하는 일도 중요합니다. 땅에 식물이 있다고 침식이 완전히 사라지는 것은 아닙니다.'],
  ['풀이 있는 땅에서 흙을 잡아 주는 식물의 부분은?',['뿌리','꽃잎의 색','씨앗의 냄새'],0,'식물의 뿌리는 흙을 붙잡는 데 도움이 됩니다.'],
  ['같은 비를 맞은 두 경사면에서 풀이 난 땅의 흙이 덜 떠내려갈 수 있는 이유는?',['뿌리가 흙을 붙잡고 식물이 지표를 덮기 때문이다','풀이 비가 내리는 양을 완전히 없애기 때문이다','풀 주변의 흙은 모두 돌로 바뀌기 때문이다'],0,'뿌리와 식물 덮개는 물과 바람에 흙이 이동하는 것을 줄일 수 있습니다.'],
  ['바람이나 물에 땅 표면의 흙이 깎여 이동하는 현상을 무엇이라고 하나요?','토양 침식',['침식','흙의 침식'],'흙이 물이나 바람에 의해 옮겨지는 토양 침식입니다.']],
 ['haenyeo-museum',2,'사회·문화','제주특별자치도 — 도정백서 2013~2014 해녀박물관','https://agri.jeju.go.kr/files/board/%EB%8F%84%EC%A0%95%EB%B0%B1%EC%84%9C%202013-2014.pdf#page=103',[
  '제주 해녀는 바다에서 해산물을 채취하는 일을 해 왔어요. 해녀박물관에는 해녀들이 사용한 도구와 생활 기록을 볼 수 있어요.',
  '제주에는 바다에서 해산물을 얻는 해녀들의 생활 문화가 남아 있습니다. 제주의 해녀박물관은 해녀들의 생활 모습, 바다에서 일할 때 쓰던 도구, 공동체의 역사 등을 소개합니다. 해녀가 살아온 이야기를 기록하고 전하는 것도 박물관의 중요한 역할입니다.',
  '제주 해녀의 문화는 바다에서 해산물을 얻는 일만을 뜻하지 않습니다. 함께 일하는 사람들 사이의 공동체 문화와 생활 방식, 세대를 거쳐 쌓인 경험도 포함됩니다. 제주 해녀박물관은 옛 생활 용품, 물질에 쓰인 도구, 사진과 영상, 해녀들의 살아온 이야기를 기록하고 전시해 왔습니다. 물건의 생김새뿐 아니라 그 물건을 사용하며 살아온 사람들의 이야기까지 알아야 문화를 더 깊이 이해할 수 있습니다.'],
  ['해녀박물관에서 해녀들의 생활과 일을 이해하는 데 도움이 되는 것은?',['해녀가 쓰던 도구와 생활 기록','새로 만든 로봇의 조립 설명서','다른 나라의 우주선 설계도'],0,'해녀들의 생활과 바다 일터를 기록한 자료가 박물관에 보존되어 있습니다.'],
  ['박물관에서 해녀의 도구뿐 아니라 살아온 이야기까지 기록하는 이유는?',['물건을 사용한 사람들의 생활과 공동체 문화를 함께 이해할 수 있어서','도구의 모양만 알면 사람들의 모든 생활을 이미 알 수 있어서','기록은 도구와 전혀 관계가 없어서'],0,'도구와 생활 이야기를 함께 살피면 그 문화가 어떻게 이어졌는지 더 깊이 이해할 수 있습니다.'],
  ['제주 해녀들의 도구와 생활 이야기를 보존·전시하는 곳은 어디인가요?','해녀박물관',['제주 해녀박물관','제주해녀박물관'],'제주특별자치도 해녀박물관은 해녀문화를 전하고 보존하는 기관입니다.']],
 ['pensive-bodhisattva',2,'역사·예술','국립중앙박물관 — 금동 반가사유상(덕수3312)','https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1256&schM=view',[
  '국립중앙박물관의 금동 반가사유상은 삼국 시대에 만들어진 작품이에요. 한쪽 다리를 다른 다리 위에 올리고 손을 뺨에 댄 채 생각하는 듯한 모습이에요.',
  '금동 반가사유상은 삼국 시대의 국보로, 금속을 이용해 만든 조각 작품입니다. 한 다리를 반대쪽 무릎에 걸치고 한 손을 얼굴에 대어 깊이 생각하는 듯한 자세를 표현했습니다. 국립중앙박물관 사유의 방에서 볼 수 있는 작품입니다.',
  '국립중앙박물관에 있는 금동 반가사유상(덕수3312)은 삼국 시대의 금동 조각이며 국보로 지정된 문화유산입니다. 앉은 자세와 손의 위치뿐 아니라 표정, 옷에 생긴 주름도 섬세하게 표현되어 있습니다. 사유의 방에서 이 조각을 관찰하면 당시 사람들이 금속으로 사람의 모습과 생각을 어떻게 표현했는지 공부할 수 있습니다. 작품 하나만으로 삼국 시대 사람들의 모든 생활을 알 수 있는 것은 아닙니다.'],
  ['금동 반가사유상은 어느 시대의 작품인가요?',['삼국 시대','고려 시대','조선 시대'],0,'국립중앙박물관 소장품 정보는 이 작품을 삼국 시대의 금동 조각으로 분류합니다.'],
  ['이 조각을 관찰하면서 알 수 있는 내용으로 알맞은 것은?',['당시 금속 조각 기술과 표정·자세를 표현한 모습을 살필 수 있다','삼국 시대 사람들의 모든 옷차림을 정확히 알 수 있다','조각가의 이름과 모든 생애가 반드시 기록되어 있다'],0,'작품은 재료와 표현 기술을 보여 주지만 당시 생활이나 제작자에 대한 모든 사실을 알려 주지는 않습니다.'],
  ['반가사유상을 볼 수 있는 국립중앙박물관 전시실 이름은?','사유의 방',['사유의방'],'국립중앙박물관의 소장품 정보에 전시 위치가 사유의 방으로 표시됩니다.']],
 ['barcode-id',2,'경제·생활 기술','GS1 — Get barcodes, FAQ product price and identifier','https://asset.gs1.org/standards/get-barcodes',[
  '마트 물건에 있는 검은 선과 빈칸으로 된 무늬를 바코드라고 해요. 기계가 읽으면 물건을 구별하는 번호를 찾을 수 있어요.',
  '마트 계산대에서 바코드를 읽는 기계는 포장에 인쇄된 선과 빈칸을 번호로 해석합니다. 일반적인 상품 바코드는 상품을 구별하는 번호를 나타냅니다. 계산대의 컴퓨터는 그 번호를 이용해 저장해 둔 상품 이름이나 가격 정보를 찾아 표시할 수 있습니다.',
  '마트에서 물건을 계산할 때 바코드를 읽으면 일반적인 상품의 식별 번호를 알아낼 수 있습니다. 번호와 연결된 상품의 이름과 가격은 컴퓨터 자료에 저장될 수 있습니다. 따라서 일반 상품의 할인 행사처럼 가격이 달라질 때에는 가격 자료를 갱신해 계산할 수 있습니다. 일부 특별한 바코드는 가격 등을 담기도 하지만 모든 바코드의 선 안에 상품 가격이 직접 들어 있다고 생각하면 안 됩니다.'],
  ['일반적인 상품 바코드를 기계가 읽어 찾는 것은?',['상품을 구별하는 번호','종이 포장지의 무게','상품을 산 사람의 주소'],0,'일반적인 상품 바코드는 물건을 구별하는 식별 번호를 읽을 수 있게 합니다.'],
  ['같은 일반 상품의 할인 가격이 바뀌어도 기존 바코드를 사용할 수 있는 이유는?',['컴퓨터에서 같은 식별 번호의 가격 자료를 바꿀 수 있기 때문이다','모든 바코드가 상품의 가격 자체를 직접 적어서 가격은 변할 수 없기 때문이다','할인할 때마다 상품의 종류도 무조건 달라지기 때문이다'],0,'일반적인 상품 식별번호와 컴퓨터에 기록된 가격 정보는 구분되므로 가격 자료를 갱신할 수 있습니다.'],
  ['기계가 읽을 수 있도록 물건 포장에 인쇄한 선과 빈칸의 무늬는?','바코드',['바 코드'],'상품 식별 번호 등의 정보를 읽을 수 있는 무늬를 바코드라고 합니다.']],
 ['savings-interest',3,'경제·저축','FDIC — Money Smart: Toolkit for Helping Youth Select Bank Accounts, Savings Accounts','https://www.fdic.gov/resources/consumers/youth-employment-resource-center/documents/money-smart-supplement-for-instructions.pdf#page=12',[
  '은행의 저축 계좌에 돈을 맡기면 조건에 따라 이자를 받을 수 있어요. 이자는 맡긴 돈에 더해 받는 돈을 뜻해요.',
  '저축 계좌는 쓰지 않을 돈을 은행에 맡겨 두는 방법입니다. 상품에 정해진 조건을 충족하면 이자를 받을 수 있습니다. 은행에서 정한 이자율이나 이용 조건은 계좌마다 다를 수 있으므로 돈을 모을 때에는 어떤 조건인지 확인하는 것이 중요합니다.',
  '저축 계좌를 이용하면 계획에 맞춰 쓰지 않을 돈을 맡겨 둘 수 있고, 정해진 조건에 따라 이자를 받을 수 있습니다. 돈을 맡겨 둔 기간과 이자율, 이자를 계산하는 방식은 상품에 따라 다를 수 있습니다. 계좌의 이용 조건과 수수료도 살펴볼 점입니다. 이자율이 표시되어 있다고 해서 실제로 받을 금액이나 이용 조건이 모든 은행에서 같다고 생각해서는 안 됩니다. 이 글은 저축 계좌의 일반 원리를 설명합니다.'],
  ['은행 저축 계좌에 돈을 맡겼을 때 조건에 따라 받는 추가 돈은?',['이자','상품 가격','교통비'],0,'돈을 맡긴 데 대해 조건에 따라 받을 수 있는 추가 금액을 이자라고 합니다.'],
  ['같은 금액을 맡길 수 있는 저축 계좌 두 개를 비교할 때 알맞은 생각은?',['이자율과 기간, 이용 조건을 함께 확인해야 한다','맡긴 금액이 같으면 조건과 이자도 무조건 같다','이자율이 적혀 있으면 다른 이용 조건은 확인할 필요가 없다'],0,'은행 상품에 따라 이자율과 계산 방식, 이용 조건이 다를 수 있으므로 함께 비교합니다.'],
  ['돈을 맡겨 모아 두는 은행 계좌의 한 종류를 무엇이라고 하나요?','저축 계좌',['저축계좌','예금 계좌','저축용 계좌'],'저축 계좌는 돈을 모아 두는 은행 계좌의 한 종류입니다.']],
 ['map-scale',3,'사회·지리','USGS — Map Scales','https://pubs.usgs.gov/fs/0038-00/report.pdf#page=1',[
  '지도는 실제 넓은 곳을 작은 종이에 나타내요. 지도에 그린 거리와 실제 거리의 관계를 축척이라고 해요.',
  '지도는 실제 땅을 줄여 나타낸 그림입니다. 예를 들어 A 지도에서 1cm가 실제 100m, B 지도에서 1cm가 실제 200m를 나타낸다고 해 봅시다. 같은 1cm라도 두 지도가 뜻하는 실제 거리는 다릅니다. 이런 관계를 축척이라고 합니다.',
  '지도에서 잰 거리가 실제 거리와 같지는 않습니다. 지도 거리와 실제 거리 사이의 관계를 축척이라고 합니다. 예를 들어 A 지도의 1cm가 실제 100m를, B 지도의 1cm가 실제 200m를 뜻한다고 해 봅시다. 두 지도에서 같은 길이를 재어도 실제 거리는 다를 수 있습니다. 지도에서 실제 거리를 알아보려면 어떤 축척을 사용했는지 확인해야 하며, 세밀한 길을 찾을지 넓은 지역을 파악할지에 따라서도 알맞은 지도가 달라질 수 있습니다.'],
  ['지도 거리와 실제 거리의 관계를 뜻하는 말은?',['축척','방위 표시','지도 제목'],0,'축척은 지도에서 잰 길이와 실제 길이의 관계를 보여 줍니다.'],
  ['A 지도와 B 지도에서 똑같이 1cm를 재면 실제 더 긴 거리를 나타내는 지도는?',['B 지도','A 지도','두 지도가 뜻하는 거리가 똑같다'],0,'글의 예에서 A 지도 1cm는 100m, B 지도 1cm는 200m를 나타내므로 B 지도가 더 긴 실제 거리입니다.'],
  ['지도에서 1cm가 실제 몇 m인지 알려 주는 관계를 무엇이라고 하나요?','축척',['지도 축척'],'지도 거리와 실제 거리의 관계가 축척입니다.']]
];
const new15=readingExtra15.map(r=>({id:r[0],min:r[1],topic:r[2],source:r[3]+': '+r[4],reviewed:'2026-12-27',passages:r[5],variants:[
 {skill:'글 속 단서 찾기',prompt:r[6][0],opts:r[6][1],answer:r[6][1][r[6][2]],ex:r[6][3]},
 {skill:'핵심 내용 짧게 답하기',prompt:r[8][0],answer:r[8][1],aliases:r[8][2],ex:r[8][3]},
 {skill:'이유·관계 생각하기',prompt:r[7][0],opts:r[7][1],answer:r[7][1][r[7][2]],ex:r[7][3]}
]}));
const readingBank15=readingBank14.concat(new15);
function readingEligible15(g,level){return g===3?3:Math.max(1,readingGradeForLevel(g,level))}
function readingPool15(g,level=1){return readingBank15.filter(r=>r.min<=readingEligible15(g,level))}
function readingSchedule15(s,g,level,day){return readingSchedule12(s,g,level,day,readingBank15,readingEligible15(g,level))}
function makeReading15(g,day,i,level,order,focus){return makeReading12(g,day,i,level,order,focus,readingBank15,15,readingEligible15(g,level))}
const verifiedBefore15=isVerifiedReadingSource;
isVerifiedReadingSource=function(q){
 if(q?.readingBank!==15)return verifiedBefore15(q);
 const r=readingBank15.find(x=>x.id===q.contentId);
 if(!r||![0,1,2].includes(q.readingTier)||q.sourceVerified!==true||q.sourceReviewed!==(r.reviewed||'2026-12-26')||q.src!==r.source||q.topic!==r.topic)return false;
 return r.variants.some((v,i)=>(q.readingTier!==0||i===0)&&q.q===r.passages[q.readingTier]+'\n'+v.prompt&&q.answer===v.answer&&q.ex===v.ex&&q.readingSkill===v.skill&&(
 v.opts?Array.isArray(q.opts)&&JSON.stringify(q.opts.slice().sort())===JSON.stringify(v.opts.slice().sort())&&q.responseType==null:
 q.responseType==='short'&&!q.opts&&JSON.stringify(q.aliases)===JSON.stringify(v.aliases)
 ))
}
// Evidence pointers are authored against the original Korean passages, not
// guessed after a child answers. Only render them after the answer is saved.
const readingEvidence15={
 'moon-phases':[[[0],[],[]],[[0],[3],[1,2]],[[0,1],[2],[1,4]]],
 'seed-travel':[[[1],[],[]],[[1,2],[1],[0,3]],[[1],[1],[0,3]]],
 'soil-erosion':[[[1],[],[]],[[3],[2],[3]],[[1],[0],[1]]],
 'haenyeo-museum':[[[1],[],[]],[[1],[1],[1,2]],[[2],[2],[2,3]]],
 'pensive-bodhisattva':[[[0],[],[]],[[0],[2],[0,1]],[[0],[2],[1,2]]],
 'barcode-id':[[[1],[],[]],[[1],[0],[1,2]],[[0],[0],[1,2]]],
 'savings-interest':[[[1],[],[]],[[1],[0],[2]],[[0],[0],[1,2]]],
 'map-scale':[[[1],[],[]],[[3],[3],[1,2]],[[1],[1],[2,3]]]
};
function readingEvidenceFor(q){
 if(q?.readingBank!==15||!Object.hasOwn(readingEvidence15,q.contentId)||!isVerifiedReadingSource(q))return '';
 const r=readingBank15.find(x=>x.id===q.contentId),v=r.variants.findIndex(x=>x.skill===q.readingSkill&&q.q.endsWith('\n'+x.prompt)),passage=r.passages[q.readingTier],indices=readingEvidence15[q.contentId][q.readingTier][v]||[];
 // Split only on a sentence boundary followed by whitespace; quoted abbreviations
 // or numbers inside a sentence stay intact.
 const sentences=passage.split(/(?<=[.!?])\s+/);
 return indices.length&&indices.every(i=>typeof sentences[i]==='string')?indices.map(i=>sentences[i]).join(' '):''
}

// Optional Hanja vocabulary: roots and senses are checked against the NIKL
// Korean Basic Dictionary. Example prompts and explanations are original.
// This bank is independent of the frozen daily plan; no grade-level curriculum claim.
const hanja72Roots=[
 ['水','수','물','💧',['수도','水道','집이나 건물에 물을 보내는 시설','화장실에서 손을 씻을 때 물이 나오게 하는 시설은?','64647'],['수분','水分','물체나 몸에 포함된 물','운동 뒤 몸에서 빠져나간 물을 보충할 때 말하는 낱말은?','65180']],
 ['學','학','배움','🎒',['학교','學校','학생들이 교육받는 곳','선생님과 친구들을 만나 여러 과목을 배우는 곳은?','73276'],['학생','學生','학교에서 배우는 사람','학교에서 수업을 듣고 공부하는 사람은?','31670']],
 ['書','서','책이나 글','📚',['독서','讀書','책을 읽는 활동','조용히 책 한 권을 읽는 활동은?','48896'],['서점','書店','책을 판매하는 가게','읽고 싶은 책을 돈을 내고 사는 가게는?','24163']],
 ['山','산','산','⛰️',['산림','山林','산에 자라는 숲','산속에 나무들이 모여 자라는 숲을 가리키는 낱말은?','61759'],['등산','登山','산에 올라가는 활동','운동을 하려고 산을 오르는 활동은?','40293']],
 ['日','일','날이나 해','☀️',['일기','日記','하루의 경험이나 생각을 적은 글','오늘 겪은 일과 기분을 글로 기록한 것은?','70780'],['일출','日出','해가 떠오르는 현상','아침에 해가 지평선 위로 올라오는 현상은?','72622']],
 ['月','월','달','🌙',['월요일','月曜日','한 주가 시작되는 요일','일요일 바로 다음 요일은?','70069'],['월말','月末','한 달의 끝 무렵','한 달이 거의 끝날 때를 가리키는 낱말은?','70003']]
];
function hanja72Source(r){return '국립국어원 한국어기초사전 · 한자 어원 대조'}
function hanja72Question(day,g,level,i){
 const n=Math.floor(Date.parse(day+'T00:00:00Z')/86400000);if(!Number.isFinite(n)||!Number.isInteger(g)||g<1||g>6||![0,1,2].includes(level)||!Number.isInteger(i)||i<0||i>=5)return null;
 const ri=((n%6+6)%6+Math.floor(i/2))%6,r=hanja72Roots[ri],[glyph,sound,meaning,icon,a,b]=r,word=i%2===0?a:b;
 const type=i%2===0?'root':'context',answer=type==='root'?meaning:word[0];
 const distractors=type==='root'?[hanja72Roots[(ri+1)%6][2],hanja72Roots[(ri+3)%6][2]]:[hanja72Roots[(ri+1)%6][5][0],hanja72Roots[(ri+3)%6][5][0]];
 const opts=type==='root'||level===0||g===1?[answer,...distractors]:null;
 if(opts){const offset=((n+i)%3+3)%3;opts.push(...opts.splice(0,offset))}
 const q=type==='root'?'한자 '+glyph+' ('+sound+') · 낱말 '+a[0]+'('+a[1]+'): '+a[2]+'.\n이 한자는 무엇과 관련이 있을까요?':glyph+' ('+sound+')의 뜻을 떠올려 보세요.\n'+b[3];
 return {schema:1,id:day+':practice:reading-hanja:'+i,unit:'reading-hanja',grade:g,term:Number(day.slice(5,7))>=3&&Number(day.slice(5,7))<=8?1:2,level,verified:false,hanja72:{root:ri,type},q,answer,...(opts?{opts}:{responseType:'short'}),ex:'한자 '+glyph+' ('+sound+')의 뜻: '+meaning+'. '+a[0]+'('+a[1]+'): '+a[2]+'. '+b[0]+'('+b[1]+'): '+b[2]+'.',src:hanja72Source(r),sourceVerified:true,sourceReviewed:'2026-12-27'};
}
function verifiedHanja72(q){
 if(q?.unit!=='reading-hanja'||typeof q.id!=='string')return false;
 const m=q.id.match(/^(\d{4}-\d{2}-\d{2}):practice:reading-hanja:([0-4])$/);if(!m)return false;
 const canonical=hanja72Question(m[1],q.grade,q.level,Number(m[2]));
 return !!canonical&&['q','answer','ex','src','sourceVerified','sourceReviewed','opts','hanja72','responseType'].every(k=>JSON.stringify(q[k])===JSON.stringify(canonical[k]));
}
const beforeHanja72Source=isVerifiedReadingSource;
isVerifiedReadingSource=q=>verifiedHanja72(q)||beforeHanja72Source(q);
function hanja72Summary(s,from='0000-00-00',to='9999-99-99'){const h=(s.history||[]).filter(e=>e.unit==='reading-hanja'&&e.mode==='practice'&&e.day>=from&&e.day<=to);return {n:h.length,correct:h.filter(e=>e.ok).length}}

// v0.73: twelve roots, two independently assessed words per root.
// v0.72 snapshots retain exact content and IDs; new sessions use a new bank ID.
const hanja73Roots=hanja72Roots.concat([
 ['人','인','사람','👥',['인구수','人口數','한 지역에 사는 사람의 수','도시나 마을에 사는 사람의 수를 가리키는 낱말은?','72975'],['인원','人員','모임이나 조직에 속한 사람들','현장 학습에 참가하는 사람들을 가리키는 낱말은?','70773']],
 ['木','목','나무','🌳',['목재','木材','건물이나 가구를 만들 때 쓰는 나무 재료','책상을 만들 때 쓰는 나무 재료는?','55881'],['목공','木工','나무를 가공해 물건을 만드는 활동','나무를 자르고 이어 의자를 만드는 작업은?','55846']],
 ['火','화','불','🔥',['화재','火災','불이 나서 물건이나 건물 등에 피해가 생기는 사고','건물에 불이 나 피해가 생긴 사고는?','87599'],['화산','火山','땅속 물질이 분출하면서 만들어진 산','용암과 가스가 분출할 수 있는 산은?','88010']],
 ['休','휴','쉼','🪑',['휴식','休息','하던 활동을 멈추고 쉬는 일','운동을 잠깐 멈추고 몸을 쉬게 하는 일은?','88433'],['휴일','休日','일을 하지 않고 쉬는 날','학교나 직장에서 쉬는 날을 가리키는 낱말은?','73252']],
 ['生','생','살아 있음','🌱',['생물','生物','동물과 식물처럼 살아 있는 존재','나무와 새처럼 살아 있는 것을 함께 부르는 낱말은?','29038'],['생명','生命','살아 있는 존재의 목숨','사람이나 동물의 목숨을 가리키는 낱말은?','29034']],
 ['金','금','돈','🪙',['현금','現金','지폐나 동전처럼 직접 쓸 수 있는 돈','지갑 속에 있는 지폐와 동전을 가리키는 낱말은?','73071'],['예금','預金','은행 같은 금융 기관에 맡겨 둔 돈','은행에 맡겨 놓은 돈을 가리키는 낱말은?','71102']]
]);
const hanja73Cloze=[
 ['깨끗한 물이 집까지 오도록 시에서 (   ) 시설을 설치했어요.','땀을 많이 흘렸으니 물을 마셔 몸의 (   )을 보충해요.'],
 ['나는 아침마다 선생님과 친구들을 만나 공부하는 (   )에 가요.','어린이도 어른도 학교에서 배우고 있다면 (   )이라고 할 수 있어요.'],
 ['쉬는 시간에 책을 읽으며 (   ) 습관을 길러요.','책을 빌리는 곳이 아니라 새 책을 사는 가게인 (   )에 갔어요.'],
 ['산에 자라는 숲인 (   )을 보호하면 동물의 보금자리를 지킬 수 있어요.','주말에 건강을 위해 산에 오르는 (   )을 했어요.'],
 ['잠자기 전에 오늘의 일을 글로 남기는 (   )를 썼어요.','아침에 수평선 너머로 태양이 솟는 (   )을 보았어요.'],
 ['일요일이 지나고 다음 날인 (   )에 학교에 갔어요.','한 달이 거의 끝나는 (   )에 이번 달 용돈을 정리해요.'],
 ['시청은 도시에 거주하는 사람의 수인 (   )를 조사했어요.','버스를 타기 전에 선생님이 현장 학습 참가 (   )을 확인했어요.'],
 ['책상을 만들려고 나무 재료인 (   )를 준비했어요.','나무를 자르고 다듬어 상자를 만드는 (   ) 활동을 했어요.'],
 ['건물이 불에 타는 (   )를 예방하려고 전기 기구를 안전하게 사용해요.','용암이 분출할 수 있는 산인 (   )을 과학 시간에 배웠어요.'],
 ['운동을 하다가 잠시 앉아 몸을 쉬게 하는 (   )을 취했어요.','일하지 않고 쉬는 날인 (   )에 가족과 시간을 보냈어요.'],
 ['물고기와 나무는 모두 살아 있는 (   )이에요.','아픈 동물의 목숨인 (   )을 구하기 위해 치료했어요.'],
 ['카드를 사용하지 않고 지폐와 동전인 (   )으로 물건값을 냈어요.','은행에 맡겨 둔 돈인 (   )이 통장에 표시돼요.']
];
function hanja73Question(day,g,level,i){
 const n=Math.floor(Date.parse(day+'T00:00:00Z')/86400000),len=hanja73Roots.length;
 if(!Number.isFinite(n)||!Number.isInteger(g)||g<1||g>6||![0,1,2].includes(level)||!Number.isInteger(i)||i<0||i>=5)return null;
 const mod=(a,b)=>(a%b+b)%b,ri=mod(n+Math.floor(i/2),len),r=hanja73Roots[ri],[glyph,sound,meaning,icon,a,b]=r;
 const wi=mod(Math.floor(n/len),2),target=r[4+wi],other=r[5-wi],type=i%2===0?'root':'context';
 const answer=type==='root'?meaning:target[0],opts=type==='root'?[answer,hanja73Roots[(ri+1)%len][2],hanja73Roots[(ri+4)%len][2]]:level===0||g===1?[answer,other[0],hanja73Roots[(ri+4)%len][4+wi][0]]:null;
 if(opts)opts.push(...opts.splice(0,mod(n+i,3)));
 const q=type==='root'?'한자 '+glyph+' ('+sound+') · 낱말 '+other[0]+'('+other[1]+'): '+other[2]+'.\n이 한자는 무엇과 관련이 있을까요?':level===2&&g>=2?'한자 '+glyph+' ('+sound+') · 배운 두 낱말 중 알맞은 낱말을 써요.\n'+hanja73Cloze[ri][wi]:'한자 '+glyph+' ('+sound+') · 배운 두 낱말 중 알맞은 낱말을 답해요.\n'+target[3];
 return {schema:1,id:day+':practice:reading-hanja:v73:'+i,unit:'reading-hanja',grade:g,term:Number(day.slice(5,7))>=3&&Number(day.slice(5,7))<=8?1:2,level,verified:false,hanja73:{root:ri,type,word:wi},q,answer,...(opts?{opts}:{responseType:'short'}),ex:'한자 '+glyph+' ('+sound+')의 '+(glyph==='金'?'여기서 쓰인 뜻':'뜻')+': '+meaning+'. '+a[0]+'('+a[1]+'): '+a[2]+'. '+b[0]+'('+b[1]+'): '+b[2]+'.',src:hanja72Source(r),sourceVerified:true,sourceReviewed:'2026-12-27'};
}
function verifiedHanja73(q){
 if(q?.unit!=='reading-hanja'||typeof q.id!=='string')return false;
 const m=q.id.match(/^(\d{4}-\d{2}-\d{2}):practice:reading-hanja:v73:([0-4])$/);if(!m)return false;
 const canonical=hanja73Question(m[1],q.grade,q.level,Number(m[2]));
 return !!canonical&&['q','answer','ex','src','sourceVerified','sourceReviewed','opts','hanja73','responseType'].every(k=>JSON.stringify(q[k])===JSON.stringify(canonical[k]));
}
const beforeHanja73Source=isVerifiedReadingSource;
isVerifiedReadingSource=q=>verifiedHanja73(q)||beforeHanja73Source(q);
function hanjaQuestionInfo(q){
 if(verifiedHanja73(q))return {root:hanja73Roots[q.hanja73.root],type:q.hanja73.type};
 if(verifiedHanja72(q))return {root:hanja72Roots[q.hanja72.root],type:q.hanja72.type};
 return null
}

// v16 verified factual topics: original Korean passages and application questions.
const readingExtra16=[
 ['ocean-salt',1,'과학·지구','NOAA — Why is the ocean salty?','https://oceanservice.noaa.gov/facts/whysalty.html?v=2',[
 '비가 바위를 조금씩 깎으면 물에 여러 물질이 녹아요. 그 물은 강을 따라 바다로 흘러가고, 바닷물에 녹은 소금 성분이 쌓일 수 있어요.',
 '바닷물이 짠 까닭 중 하나는 땅의 바위에서 나온 물질 때문입니다. 비와 흐르는 물이 바위를 깎으면서 물질의 일부가 물에 녹습니다. 강물은 이 물질을 바다로 운반합니다. 바다 밑의 뜨거운 물이 나오는 곳에서도 물질이 더해집니다.',
 '바닷물의 소금 성분은 땅에서 흘러온 물과 바다 밑에서 나온 물질 등에 의해 공급됩니다. 빗물이 바위를 깎으면 광물 성분이 녹아 강으로 이동하고 결국 바다에 들어갑니다. 바다 생물은 일부 성분을 이용하지만, 다른 성분은 바닷물에 남기도 합니다. 바다 밑의 뜨거운 물이 나오는 구멍도 여러 성분이 공급되는 곳입니다.'
 ],['바위에서 나온 물질을 바다까지 옮기는 것은 무엇인가요?',['강물','별빛','바람개비'],0,'강물이 물에 녹은 물질을 바다로 운반해요.'],['바위에서 녹은 물질이 강을 따라 어디로 흘러가나요?','바다',['바닷물'],'글에서 강물이 바다까지 물질을 옮긴다고 설명해요.'],['산에서 비가 내린 뒤 강으로 물이 흘러가는 그림을 봤어요. 바닷물의 소금 성분과 어떤 관련이 있나요?',['바위에서 녹은 물질이 강물로 바다에 들어갈 수 있다','강물이 바다의 모든 소금을 없앤다','바다의 소금은 오직 햇빛에서 생긴다'],0,'비와 강물은 바위 성분을 옮기는 한 가지 경로예요.'],'왜 강 주변의 돌과 바닷물을 함께 살펴보면 좋을지 이야기해요.'],
 ['fossil-traces',1,'과학·지질','USGS — Find-A-Feature: Fossil','https://www.usgs.gov/educational-resources/find-a-feature-fossil',[
 '아주 옛날에 살았던 동물이나 식물의 흔적이 돌에 남을 때가 있어요. 뼈나 조개껍데기, 발자국처럼 남은 흔적을 화석이라고 해요.',
 '화석은 옛날 생물의 몸이나 활동이 남긴 흔적입니다. 돌 속에 뼈나 조개껍데기가 남을 수도 있고 발자국이 남을 수도 있습니다. 연구자는 이런 흔적을 통해 그때 어떤 생물이 있었으며 어떤 곳에서 살았는지 알아봅니다.',
 '화석은 오래전 생물이 남긴 몸의 일부나 활동의 흔적을 말합니다. 뼈, 껍데기, 식물의 자국은 생물의 모양을 알려 줄 수 있습니다. 발자국이나 집을 파고 간 흔적은 생물이 움직이거나 생활한 일을 알려 줍니다. 모든 생물이 화석으로 남는 것은 아니어서 발견한 증거를 주의 깊게 해석해야 합니다.'
 ],['옛날 생물이 남긴 흔적을 무엇이라고 하나요?',['화석','온도계','구름'],0,'화석에는 몸의 일부와 활동의 흔적이 포함될 수 있어요.'],['돌에 남아 옛날 생물의 활동을 알려 주는 흔적 한 가지를 쓰세요.','발자국',['발 자국'],'발자국은 생물이 걸었던 활동을 보여 줄 수 있습니다.'],['친구가 뼈가 없는 발자국이 화석일 수 없다고 말해요. 글의 내용으로 어떻게 설명할까요?',['발자국도 옛날 생물의 활동 흔적이라 화석일 수 있다','화석은 반드시 뼈로만 이루어진다','발자국은 현재의 날씨만 알려 준다'],0,'몸이 남은 화석뿐 아니라 옛날 활동의 흔적도 화석이 될 수 있어요.'],'어떤 흔적만 보고 생물이 무엇인지 알 수 있을지, 무엇은 아직 알 수 없을지 말해요.'],
 ['money-exchange',1,'경제·생활','한국은행 — 19. 화폐란?','https://www.bok.or.kr/portal/bbs/B0000216/view.do?menuNo=200647&nttId=165636&pageIndex=',[
 '돈이 없으면 사과를 가진 사람이 빵을 가진 친구를 만나 서로 원하는 물건을 바꾸어야 해요. 돈을 사용하면 필요한 물건을 더 편리하게 구할 수 있어요.',
 '물물교환에서는 두 사람이 서로 상대방의 물건을 원해야 거래하기 쉽습니다. 돈은 물건을 사고팔 때 사이를 이어 주는 역할을 합니다. 물건의 가격을 같은 단위로 표시하는 데도 쓰입니다. 돈을 모아 나중에 쓸 수도 있지만, 나중의 가격은 달라질 수 있습니다.',
 '화폐에는 거래를 쉽게 이어 주는 기능, 여러 상품의 가격을 같은 단위로 비교할 수 있게 하는 기능, 나중에 쓰기 위해 구매력을 보관하는 기능이 있습니다. 사과를 팔아 돈을 받은 사람은 빵을 파는 사람이 사과를 원하지 않아도 빵을 살 수 있습니다. 다만 같은 금액으로 미래에 반드시 같은 양을 살 수 있는 것은 아닙니다.'
 ],['물건을 직접 바꾸는 불편을 줄이는 것이 무엇인가요?',['돈','빵의 모양','날씨'],0,'돈은 필요한 물건의 거래를 이어 주므로 서로 원하는 물건을 직접 바꿀 필요가 줄어들어요.'],['상품의 가치를 같은 단위로 나타낼 때 쓰는 것은 무엇인가요?','돈',['화폐'],'화폐는 상품의 가격을 같은 단위로 표시하는 수단이 됩니다.'],['사과를 파는 사람은 빵을 원하지만 빵집에서는 사과가 필요 없어요. 돈을 쓰면 어떻게 달라지나요?',['사과를 돈으로 팔고 그 돈으로 빵을 살 수 있다','두 사람은 반드시 사과와 빵을 직접 바꿔야 한다','돈을 쓰면 모든 물건의 가격이 같아진다'],0,'돈을 매개로 삼으면 서로 원하는 물건이 일치하지 않아도 거래할 수 있어요.'],'가족끼리 가상 물물교환 놀이와 동전 놀이를 해 보고 어떤 점이 달랐는지 이야기해요.'],
 ['solar-electricity',2,'과학·에너지','미국 에너지부 — Solar Photovoltaic Technology Basics','https://www.energy.gov/cmei/systems/solar-photovoltaic-technology-basics',[
 '햇빛을 받아 전기를 만드는 장치가 있어요. 여러 개의 작은 태양전지를 모으면 큰 태양광 패널을 만들 수 있어요.',
 '태양전지는 햇빛을 전기 에너지로 바꾸는 장치입니다. 작은 태양전지를 여러 개 연결하면 태양광 패널을 만들 수 있습니다. 패널을 더 많이 연결하여 필요한 전력을 얻도록 설계하기도 합니다. 햇빛이 잘 드는 장소와 빛의 방향이 중요합니다.',
 '태양광 발전은 태양전지를 이용해 빛 에너지를 전기 에너지로 바꿉니다. 하나의 작은 전지가 낼 수 있는 전력은 한정되어 있어서 여러 전지를 연결해 패널을 만듭니다. 여러 패널로 구성된 설비는 전기 사용 규모에 맞게 조정할 수 있습니다. 전지에 빛이 얼마나 도달하는지에 따라 얻을 수 있는 전력이 달라집니다.'
 ],['태양전지는 무엇을 받아 전기를 만드나요?',['햇빛','종이','흙'],0,'태양전지는 태양의 빛 에너지를 전기 에너지로 바꾸어요.'],['여러 작은 태양전지를 묶은 큰 장치를 무엇이라고 하나요?','태양광 패널',['패널','태양광 발전 패널'],'여러 셀을 연결해 패널을 만들어요.'],['같은 종류의 태양광 패널 두 장을 놓았는데 하나는 두꺼운 종이로 덮었어요. 햇빛으로 전기를 얻기에는 어떤 장이 유리할까요?',['햇빛이 직접 닿는 패널','두꺼운 종이로 덮은 패널','햇빛이 없어도 두 장이 반드시 같다'],0,'태양전지는 도달한 햇빛의 에너지를 이용하므로 빛을 가리지 않는 것이 유리해요.'],'햇빛을 잘 받는 곳이 어디인지 집에서 창문 방향을 관찰해요. 전기 장치를 직접 분해하지는 않아요.'],
 ['mars-rotation',2,'과학·우주','NASA — Mars Rotation','https://science.nasa.gov/asset/hubble/mars-rotation/',[
 '화성은 붉게 보이는 행성이에요. 바위와 흙에 있는 철 성분이 산소와 반응해 붉은 색에 영향을 줘요.',
 '화성은 붉은 행성으로도 불립니다. 표면의 바위와 흙 속 철 성분이 산소와 결합하면서 붉게 보이는 데 영향을 줍니다. 화성도 자기 축을 중심으로 도는 자전을 합니다. 한 바퀴를 도는 시간은 지구의 하루보다 조금 깁니다.',
 '화성이 붉게 보이는 까닭에는 표면의 철 성분이 산화된 것이 관련됩니다. 철 성분이 있는 물질이 산소와 반응하면 붉은 색을 띨 수 있습니다. 화성이 자기 축을 중심으로 도는 움직임은 자전입니다. 화성의 자전 한 바퀴에는 약 24시간 37분이 걸립니다. 지구와 화성이 모두 자전하더라도 하루 길이는 꼭 같지 않습니다.'
 ],['화성의 붉은 색과 관련 있는 성분은 무엇인가요?',['철','종이','소금물'],0,'화성 표면의 철 성분이 산화되는 현상이 색과 관련 있어요.'],['화성이 자기 축을 중심으로 도는 움직임은 무엇인가요?','자전',['자전 운동'],'행성이 자기 축을 중심으로 도는 움직임을 자전이라고 해요.'],['두 행성의 하루 길이가 꼭 같을 것이라고 말한 친구에게 글을 근거로 무엇을 알려 줄까요?',['자전하는 데 걸리는 시간이 서로 다를 수 있다','모든 행성은 같은 시간에 한 바퀴 돈다','행성의 색만 알면 하루 길이가 항상 같다'],0,'화성의 하루는 지구의 하루보다 조금 길어요. 자전 시간이 행성마다 다를 수 있어요.'],'행성의 색과 하루 길이가 서로 다른 특징이라는 점을 그림으로 나누어 설명해요.'],
 ['silla-crown',2,'역사·문화','국립중앙박물관 — 천마총 금관','https://www.museum.go.kr/MUSEUM/contents/M0202030000.do?exhiSpThemId=4124&listType=list&menuId=past&schM=view',[
 '경주 천마총에서는 신라 시대 금관이 발견되었어요. 둥근 머리띠에 나뭇가지와 사슴뿔을 닮은 금 장식이 달려 있어요.',
 '천마총 금관은 경주의 신라 무덤에서 나온 유물입니다. 금으로 만든 둥근 테두리 위에 나뭇가지 같은 장식과 사슴뿔을 닮은 장식이 세워져 있습니다. 작은 옥과 금장식도 달려 있습니다. 이러한 유물을 통해 당시의 금속 공예를 살펴볼 수 있습니다.',
 '신라 천마총에서 출토된 금관은 둥근 금 테두리와 위쪽에 세운 장식으로 이루어져 있습니다. 나뭇가지 형태의 장식 세 개와 사슴뿔을 닮은 장식 두 개가 있고 옥과 작은 금장식이 매달려 있습니다. 금관은 신라 시대의 정교한 공예를 보여 주는 자료입니다. 연구자는 생김새와 발견 장소를 다른 유물의 증거와 함께 살피면서 당시 문화를 연구합니다.'
 ],['천마총 금관은 어느 시대의 유물인가요?',['신라','고려','조선'],0,'천마총에서 발견된 금관은 신라 시대의 유물이에요.'],['금관의 장식이 닮은 자연의 모양 하나를 쓰세요.','나뭇가지',['사슴뿔','나무 가지','사슴의 뿔'],'나뭇가지 또는 사슴뿔 형태를 닮은 장식이 있어요.'],['박물관에 전시된 금관을 보며 신라에 대해 무엇을 연구할 수 있을까요?',['당시 사람들이 금을 어떻게 다루고 장식했는지','내일 신라에 내릴 비의 양','현대 자동차의 최고 속도'],0,'금관의 모양과 제작 방법은 그 시대의 공예를 이해하는 자료입니다.'],'사진 대신 말로 설명한 금관을 먼저 그려 보고 박물관의 실제 유물과 비교해요.']
];
const newReading16=readingExtra16.map(r=>({id:r[0],min:r[1],topic:r[2],source:r[3]+': '+r[4],reviewed:'2026-12-27',passages:r[5],variants:[{skill:'글 속 단서 찾기',prompt:r[6][0],opts:r[6][1],answer:r[6][1][r[6][2]],ex:r[6][3]},{skill:'핵심 내용 짧게 답하기',prompt:r[7][0],answer:r[7][1],aliases:r[7][2],ex:r[7][3]},{skill:'이유·관계 생각하기',prompt:r[8][0],opts:r[8][1],answer:r[8][1][r[8][2]],ex:r[8][3]}],think:r[9]}));
const readingBank16=readingBank15.concat(newReading16);
function readingPool16(g,level=1){return readingBank16.filter(r=>r.min<=readingEligible15(g,level))}
function readingSchedule16(s,g,level,day){return readingSchedule12(typeof adaptiveProfile82==='function'?adaptiveProfile82(s):s,g,level,day,readingBank16,readingEligible15(g,level))}
function makeReading16(g,day,i,level,order,focus){const q=makeReading12(g,day,i,level,order,focus,readingBank16,16,readingEligible15(g,level)),r=newReading16.find(x=>x.id===q.contentId);return r?{...q,thinkPrompt90:r.think}:{...q,readingBank:15}}
const oldReadingVerifier90=isVerifiedReadingSource;
isVerifiedReadingSource=function(q){if(q?.readingBank!==16)return oldReadingVerifier90(q);const r=newReading16.find(x=>x.id===q.contentId);if(!r||![0,1,2].includes(q.readingTier)||q.sourceVerified!==true||q.sourceReviewed!==r.reviewed||q.src!==r.source||q.topic!==r.topic)return false;return r.variants.some((v,i)=>(q.readingTier!==0||i===0)&&q.q===r.passages[q.readingTier]+'\n'+v.prompt&&q.answer===v.answer&&q.ex===v.ex&&q.readingSkill===v.skill&&(q.thinkPrompt90===undefined||q.thinkPrompt90===r.think)&&(v.opts?Array.isArray(q.opts)&&JSON.stringify(q.opts.slice().sort())===JSON.stringify(v.opts.slice().sort())&&q.responseType==null:q.responseType==='short'&&!q.opts&&JSON.stringify(q.aliases)===JSON.stringify(v.aliases)))};
const oldEvidence90=readingEvidenceFor;
readingEvidenceFor=function(q){if(q?.readingBank!==16)return oldEvidence90(q);if(!isVerifiedReadingSource(q))return '';const r=newReading16.find(x=>x.id===q.contentId);const v=r.variants.findIndex(x=>x.skill===q.readingSkill&&q.q.endsWith('\n'+x.prompt)),sentences=r.passages[q.readingTier].split(/(?<=[.!?])\s+/),table={
 'ocean-salt':[[[0,1],[],[]],[[2],[2],[0,1,2]],[[1],[1],[0,1]]],
 'fossil-traces':[[[0,1],[],[]],[[0,1],[1],[0,1]],[[0],[2],[0,2]]],
 'money-exchange':[[[0,1],[],[]],[[0,1],[2],[0,1]],[[0],[0],[0,1]]],
 'solar-electricity':[[[0],[],[]],[[0],[1],[0,3]],[[0],[1],[0,3]]],
 'mars-rotation':[[[0,1],[],[]],[[1],[2],[3]],[[0,1],[2],[3,4]]],
 'silla-crown':[[[0],[],[]],[[0],[1],[3]],[[0],[1],[2,3]]]
 };const idx=table[r.id]?.[q.readingTier]?.[v]||[];return idx.length&&idx.every(i=>sentences[i])?idx.map(i=>sentences[i]).join(' '):r.passages[q.readingTier]};
// v0.93: new assignments only. Distractors are drawn from related concepts,
// neighbouring facts or plausible misunderstandings of the passage, not
// unrelated objects or absurd actions. Keep each prior bank immutable.
// Each row has [literal, inference] entries: [wrong1, wrong2, optional
// reworded correct answer, optional reworded prompt]. The source/explanation
// and learning concept stay the same. Distinct answer placement is inherited.
const readingDistractors93={
 water:[['컵 안의 물이 컵 벽을 지나 밖으로 나와서','공기 속 작은 물방울이 수증기로 바뀌어서'],['컵 안의 물이 미세한 틈을 지나 계속 흘러나왔다','공기 속의 물방울이 수증기로 변했다']],
 hands:[['비누를 손바닥에만 묻혀 문지른다','손가락 사이를 물로 헹구고 비누는 생략한다'],['손바닥만 비누로 한 번 더 문지르자','손등과 손가락 사이는 물로만 헹구자']],
 hwaseong:[['화성은 조선 영조 때 완성됐다','화성은 1794년에 공사를 끝냈다'],['화성 주변의 현재 관광 지도','화성이 완성된 뒤의 놀이 행사 기록']],
 kimjang:[['김치를 담그는 방법은 혼자 익히기','각자의 김치를 따로 준비하고 보관하기'],['담그는 도구를 나누어 쓴다는 뜻이 중심이기 때문에','어떤 김치가 더 맛있는지 겨루기 때문에']],
 reuse:[['버린 가방의 재료로 새 가방을 만든다','새 가방을 사서 쓰던 가방과 바꾼다'],['기존 물통의 재료를 녹여 새 물통으로 만드는 재활용','물을 담는 새 통을 구입하는 것']],
 eclipse:[['금성','화성'],['일식 시작 시각을 알면 반드시 안전하게 관찰할 수 있다','태양이 보이는 장소만 먼저 확인한다','일식을 관찰하기 전 반드시 안전한 관찰 방법을 확인한다']],
 artemis:[['달 주변을 돌다가 달 표면에 착륙했다','지구 주변만 비행한 뒤 지구로 돌아왔다'],['달 주변을 비행했다는 말과 달에 착륙했다는 말은 같은 뜻이다','달 표면에 머물다 돌아온 비행이라는 뜻이다']],
 budget:[['필요한지보다 가격이 가장 낮은지를 먼저 본다','용돈의 남은 액수는 물건을 다 산 뒤 생각한다'],['할인 중인 장난감을 먼저 사 두고 남은 돈으로 공책을 구한다','둘을 같은 값으로 생각하고 먼저 마음에 드는 것을 산다']],
 stock:[['회사에 돈을 빌려주고 약속된 이자를 받을 권리','회사가 판매하는 물건을 정해진 값으로 살 권리'],['최근 주식 가격이 올랐는지만 살피면 된다','회사가 성장하면 손실 가능성은 고려하지 않아도 된다','주식을 사면 무조건 이익이 난다고 보지 말고 회사의 상태와 손실 위험을 살펴야 한다']],
 bond:[['회사 주식의 소유 지분을 얻는 것','상품을 먼저 결제하고 나중에 받는 것'],['채권을 발행한 곳의 주식 가격만 높은지','빌려준 돈보다 회사의 규모가 큰지만']],
 property:[['집 안의 옮길 수 있는 가구','아파트 앞에 세워 둔 자동차'],['값이 비싼 냉장고','운반하기 힘든 냉장고와 작은 토지 모두']],
 risk:[['예상 수익률만 높으면 좋은 투자라고 판단한다','지난번 가격이 올랐다는 이유로 이번 가격 상승을 예상한다'],['최근 얼마까지 가격이 올랐나요?','기대 수익은 얼마나 높나요?',null,'투자하기 전 글이 강조한 손실 위험을 확인하는 질문은?']],
 diversify:[['여러 자산의 가격은 같은 방향으로 움직이는 편이다','수익이 높았던 한 자산에 돈을 집중하는 방법이 핵심이다'],['여러 종류에 나누면 손실은 절대 생기지 않는다','이전에 가치가 오른 종류로만 나누면 수익이 확정된다','한 곳에 의존하는 위험은 줄지만 손실이 절대 없다고 단정할 수는 없다']],
 'legacy-fact-0':[['달이 스스로 빛을 만들어 내서','지구에서 만든 빛이 달에 닿아서'],['맞다. 달은 태양처럼 빛을 만들어 낸다','달은 밝은 부분에서 직접 빛을 만든다']],
 'legacy-fact-1':[['약 6개월','약 2년'],['약 1년','약 4년']],
 'legacy-fact-2':[['1443년','1450년'],['한글을 처음 만들기 시작한 시점','한글을 만드는 작업에 걸린 기간']],
 seasons:[['지구와 태양 사이의 거리가 계절마다 달라짐','지구가 자기 축을 중심으로 도는 속도가 달라짐'],['햇빛을 직접 받아도 기온은 더 낮아짐','받는 햇빛의 양이 전과 같아서 기온도 같음']],
 bees:[['꽃에서 얻는 꿀','꽃의 씨앗'],['꽃에서 얻은 꿀을 다른 꽃에 뿌려 주기 때문','벌이 꽃가루를 자기 집에만 저장하기 때문']],
 tides:[['만조','밀물'],['한 해변의 물때를 확인하면 다른 해변도 같은 시각이라고 볼 수 있어서','간조와 만조의 시각은 날짜가 아니라 물의 깊이만으로 정해져서']],
 cheomseongdae:[['백제','고려'],['논의 넓이를 하늘 관찰만으로 재는 데 도움','밭에 얼마나 비료를 줄지 별의 숫자로 정하는 데 도움']],
 jeju:[['백두산 천지','울릉도의 성인봉'],['오늘날의 관광객 수를 알아볼 수 있어서','현재 제주도의 날씨만을 조사할 수 있어서']],
 lava:[['용암','화산재'],['물질이 녹아 있는 시간의 길이','녹은 암석의 겉으로 보이는 색']],
 'save-goal':[['소비 예산','현재 저축액',null,'글에서 무엇을 위해 얼마를 모을지 먼저 정하는 것은?'],['모은 돈이 목표보다 3,000원 많다고 생각하기','목표 금액을 지금 가진 5,000원으로 낮추고 달성했다고 보기']],
 compound:[['처음 맡긴 돈만','바로 이전에 받은 이자만'],['10,000원','11,000원']],
 rainbow:[['공기 속 작은 얼음 알갱이','바람에 떠다니는 작은 먼지'],['햇빛의 색이 물방울 속에서 새로 만들어지기 때문','햇빛이 물방울을 만나면서 한 가지 색으로 합쳐지기 때문']],
 coral:[['식물','광물'],['바닷물의 온도를 낮추는 데','물고기에게 다른 장소에서만 먹이를 얻도록 하는 데']],
 jikji:[['나무 목판','나무 활자'],['현재 남은 모든 종류의 책 중 가장 오래되었다는 기록이 있어서','금속 활자를 처음 만든 해가 1377년임을 밝힌 자료여서']],
 woodblocks:[['금속 활자','종이 두루마리'],['새로운 목판을 빠르게 제작하는 기술을 보여 주어서','목판의 내용을 한 권의 책으로 옮기는 데 쓰인 건물이어서']],
 jupiter:[['토성','해왕성'],['목성의 하루가 더 길다','두 행성의 하루 길이는 같다']],
 'voyager-2026':[['보이저 1호가 공학 자료 전송까지 완전히 중단함','보이저 1호가 지구 가까이 이동해 새로 관측을 시작함'],['과학 자료보다 공학 자료만 보내기로 했다는 뜻이다','이후의 모든 관측 장치 점검까지 끝났다는 뜻이다']],
 groundwater:[['지표수','공기 속 수증기'],['빗물이 지표에 고이는 물의 양만 늘어나기 때문에','땅속의 물이 지표에서 사라져 강물만 남기 때문에']],
 exercise:[['뼈나 근육보다는 걷는 자세만 바르게 만들기','근육은 사용하지만 뼈의 성장과는 관련 없게 하기'],['운동은 경기 규칙을 따르는 움직임만 가리키기 때문','걷기와 놀이에서는 몸을 움직이지 않아도 되기 때문']],
 'purchasing-power':[['한 사람이 가지고 있는 돈의 총액','일정한 돈을 모으는 데 걸리는 기간'],['살 수 있는 빵이 한 개에서 두 개로 늘어난다','가격이 두 배가 되어도 살 수 있는 빵은 두 개다','다른 조건이 같다면 살 수 있는 빵은 반드시 두 개에서 한 개로 줄어든다']],
 'needs-wants':[['가장 갖고 싶은 물건','가장 싸게 보이는 물건'],['장난감에 필요한 금액을 먼저 쓰고 공책은 남은 돈으로 산다','두 물건의 가격을 더해 보지 않고 용돈을 반씩 나눈다']],
 magnets:[['막대자석에는 반드시 같은 N극 두 개가 있다','막대자석에는 S극 두 개가 있다','막대자석에는 반드시 N극과 S극이 있다'],['전과 같은 N극끼리 마주 보므로 밀어낸다','두 자석의 극이 바뀌어 힘이 없어질 수 있다']],
 'ice-density':[['물속 중간쯤에 머문다','물의 바닥에 가라앉는다'],['같은 부피의 얼음이 물보다 더 무거워서','물에 뜨고 가라앉는 것은 밀도보다 모양으로만 정해져서']],
 'cloud-watch':[['공기 속 눈에 보이지 않는 수증기만','공기 속 작은 먼지나 모래 알갱이만'],['구름의 색깔만 알면 비가 오는 시각을 알 수 있어서','구름의 종류가 달라도 비가 오는 조건은 같아서']],
 hearing:[['귓바퀴','달팽이관'],['귀에 들어온 소리를 뇌에서 더 큰 소리로 만들어 보내기 때문에','고막이 떨리면 뇌에 신호가 가지 않아도 소리를 이해하기 때문에']],
 braille:[['눈으로 점의 색을 구별해서','소리의 높낮이를 구별해서'],['점자가 인쇄 글자의 뜻을 다른 뜻으로 바꾸어 알려 주므로','점자를 색깔로 구분해 인쇄 글자가 더 크게 보이므로']],
 celadon:[['흰빛','검푸른 갈색빛'],['다 구운 도자기의 바깥을 다시 깎아 무늬만 남긴다','바탕에 무늬를 새기지 않고 같은 흙으로 덮어 굽는다']],
 'unit-price':[['총가격','판매 수량'],['2개에 1,000원인 묶음','두 묶음의 개당 가격이 같다']],
 'opportunity-cost':[['모든 선택의 가치가 같은 경우가 많아서','가진 돈이나 시간이 많을수록 선택 대상이 줄어서'],['가장 좋아해서 선택한 책의 가치','세 번째로 좋았던 스티커의 가치']],
 'forest-fungi':[['살아 있는 나무의 뿌리','숲에서 먹이를 찾는 새'],['죽은 나무 속 영양분이 오래 나무 안에만 남게 하기 때문에','영양분을 공기 중으로만 보내 흙의 영양분을 줄이기 때문에']],
 'emergency-savings':[['정해 둔 물건 구입을 위한 저축','매일 쓰기로 정한 생활비'],['이미 날짜와 금액을 아는 물건을 사려고','현재 판매 중인 물건을 할인받으려고']],
 'moon-phases':[['달 표면에서 만들어진 빛','지구가 반사한 빛'],['달의 실제 몸체가 지구를 돌며 커졌다 작아지기 때문이다','지구의 그림자가 달의 일부를 평소에도 가리기 때문이다']],
 'seed-travel':[['흐르는 물','씨앗을 먹는 동물'],['같은 나무 근처에 떨어지므로 바람으로만 퍼진다','씨앗의 크기가 다르더라도 이동 방법은 같다']],
 'soil-erosion':[['잎','줄기'],['풀이 난 땅에서는 흙이 물을 만나 단단한 돌이 되기 때문이다','풀이 난 경사면에서는 비의 양이 더 적어지기 때문이다']],
 'haenyeo-museum':[['제주 바다의 현재 물고기 종류 표','오늘날 제주로 가는 교통 안내'],['도구가 만들어진 재료의 이름만 알면 문화를 이해할 수 있어서','해녀의 이야기는 도구와 따로 떼어 이해해야 하기 때문에']],
 'pensive-bodhisattva':[['통일 신라 시대','고려 시대'],['조각에 표현되지 않은 당시 사람들의 옷차림까지 알 수 있다','이 조각을 만든 사람의 일생을 정확히 알 수 있다']],
 'barcode-id':[['일반 상품에 지금 정해진 최종 판매 가격','상품이 매장에 들어온 실제 날짜'],['할인 가격이 바뀌면 일반 상품 식별 번호도 함께 바뀌어야 하기 때문이다','바코드에 적힌 가격을 계산대에서는 변경할 수 없기 때문이다']],
 'savings-interest':[['돈을 맡길 때 내는 수수료','맡겨 둔 돈의 원금'],['처음 맡기는 금액이 같으면 실제 이자도 무조건 같다','표시된 이자율이 높으면 기간이 달라도 더 많은 이자를 받는다','이자율과 기간, 이용 조건을 반드시 함께 확인해야 한다']],
 'map-scale':[['지도에 표시된 방위','지도에서 사용하는 기호의 종류'],['A 지도','두 지도에서 실제로 뜻하는 거리는 같다']],
 'ocean-salt':[['바다 밑의 뜨거운 물','공기 중 수증기'],['빗물이 바위에서 성분을 녹였다가 강에서 모두 걸러진다','강과 바다는 물만 주고받으며 녹아 있는 성분은 이동하지 않는다']],
 'fossil-traces':[['돌의 갈라진 자국','현재 생물이 남긴 발자국'],['화석은 반드시 단단한 몸의 일부가 남을 때만 생긴다','발자국이 화석이 되려면 원래 생물의 뼈도 같은 곳에 있어야 한다','뼈가 없다는 이유만으로 화석이 절대 아니라고 단정할 수 없다']],
 'money-exchange':[['교환할 물건 자체','상품에 붙인 가격표',null,'글에서 물건끼리 직접 바꾸지 않고 사고팔 때 쓰는 것은?'],['빵집에서 사과가 필요할 때까지 기다려야 한다','사과를 팔아도 그 돈은 같은 종류의 사과만 사는 데 쓸 수 있다']],
 'solar-electricity':[['태양에서 느껴지는 열만','패널을 지나가는 바람'],['두꺼운 종이로 덮은 패널','빛이 닿는 양과 관계없이 두 패널은 같은 전기를 만든다']],
 'mars-rotation':[['구리','알루미늄'],['두 행성의 공전 시간이 같으면 하루 길이도 같다','두 행성의 크기가 같으면 자전 시간도 같다']],
 'silla-crown':[['고구려','백제'],['그 금관이 발견된 지역의 신라 사람 수를 정확히 알 수 있다','당시 신라에서 금을 채굴한 양을 금관 하나만으로 알 수 있다']]
};
const verifyReadingBefore93=isVerifiedReadingSource,evidenceReadingBefore93=readingEvidenceFor;
function readingChoiceDefinition93(q){
 if(!q||![12,13,14,15,16].includes(q.readingBank)||!Array.isArray(q.opts)||![0,1,2].includes(q.readingTier))return null;
 const r=readingBank16.find(x=>x.id===q.contentId),i=r?.variants.findIndex(v=>v.skill===q.readingSkill&&Array.isArray(v.opts));
 if(!r||i<0||q.readingTier===0&&i!==0)return null;
 const v=r.variants[i],row=readingDistractors93[r.id]?.[v.skill==='글 속 단서 찾기'?0:1];
 return row?{r,v,row}:null
}
function reviseReadingChoices93(q){
 if(q?.readingChoices93===1||!verifyReadingBefore93(q))return q;
 const d=readingChoiceDefinition93(q);if(!d)return q;
 const {r,v,row}=d,answer=row[2]||v.answer,wrong=row.slice(0,2),position=q.opts.indexOf(v.answer);
 if(position<0||new Set([answer,...wrong]).size!==3)return q;
 wrong.splice(position,0,answer);
 return {...q,q:r.passages[q.readingTier]+'\n'+(row[3]||v.prompt),answer,opts:wrong,readingChoices93:1}
}
function originalReadingChoice93(q){
 const d=readingChoiceDefinition93(q);if(!d||q.readingChoices93!==1)return null;
 const {r,v,row}=d,answer=row[2]||v.answer,expected=[answer,...row.slice(0,2)].sort();
 if(q.answer!==answer||q.q!==r.passages[q.readingTier]+'\n'+(row[3]||v.prompt)||JSON.stringify(q.opts.slice().sort())!==JSON.stringify(expected))return null;
 const {readingChoices93,...base}=q;
 const original={...base,q:r.passages[q.readingTier]+'\n'+v.prompt,answer:v.answer,opts:v.opts.slice()};
 return verifyReadingBefore93(original)?original:null
}
isVerifiedReadingSource=function(q){return q?.readingChoices93===1?!!originalReadingChoice93(q):verifyReadingBefore93(q)};
readingEvidenceFor=function(q){if(q?.readingChoices93!==1)return evidenceReadingBefore93(q);const old=originalReadingChoice93(q);return old?evidenceReadingBefore93(old):''};

// v28 new-assignment scope only. The v15/v16 banks and legacy plan
// generators remain untouched for history, resumed sessions, and validation.
const advancedEconomyGrade93={'stock':5,'bond':5,'property':5,'risk':5,'diversify':6,'compound':6,'purchasing-power':5,'unit-price':4,'savings-interest':4};
function readingPool93(g,level=1){
 const grade=diagnosticGrade(g),scope=level===0?Math.max(1,grade-(grade>=4?1:0)):grade;
 return readingBank16.filter(r=>r.min<=scope&&(!advancedEconomyGrade93[r.id]||grade>=advancedEconomyGrade93[r.id]+(level===0?1:0)));
}
function readingSchedule93(s,g,level,day){return readingSchedule12(typeof adaptiveProfile82==='function'?adaptiveProfile82(s):s,g,level,day,readingPool93(g,level),6)}
function makeReading93(g,day,i,level,order,focus){
 const q=makeReading12(g,day,i,level,order,focus,readingPool93(g,level),16,6),r=newReading16.find(x=>x.id===q.contentId);
 return reviseReadingChoices93(r?{...q,thinkPrompt90:r.think}:{...q,readingBank:15})
}

// v0.109: two-paragraph reading for new elementary assignments only.
// Each additional paragraph applies the already-reviewed source facts
// to a concrete situation; it does not replace or re-key a stored question.
// No invented historical events, new numerical claims or external AI calls.
const readingExtensions109=Object.freeze({
 water:'차가운 물을 담은 컵을 탁자 위에 올려놓고 겉을 닦았다고 생각해 봅시다. 컵에 금이 가지 않았는데도 잠시 뒤 겉이 다시 젖는다면, 물이 생긴 자리를 살펴볼 필요가 있습니다. 컵 안과 밖의 상황을 구별하면 눈에 잘 보이지 않는 공기 속 물도 생각할 수 있습니다.',
 hwaseong:'성벽을 직접 보러 간다고 생각해 봅시다. 돌로 쌓은 모습을 보면 성의 모양을 알 수 있지만, 언제 어떤 순서로 지었는지는 모습만으로 알아내기 어렵습니다. 옛 기록과 지금 남아 있는 건축물을 함께 살펴보면 서로 다른 종류의 역사 자료가 어떤 일을 하는지 알 수 있습니다.',
 kimjang:'한 가족이 혼자 음식을 준비할 때와 여러 이웃이 함께 준비할 때를 비교해 봅시다. 재료를 손질하는 사람, 양념을 준비하는 사람처럼 일을 나누면 서로 배우고 도울 수 있습니다. 완성한 음식을 맛보는 것뿐 아니라 만드는 과정을 함께 경험하는 것도 소중합니다.',
 reuse:'아직 쓸 수 있는 가방을 새 가방으로 바꾸지 않고 계속 쓴다고 생각해 봅시다. 물건 자체를 다시 쓰는 것과 버린 재료를 모아 다른 제품으로 만드는 것은 서로 다른 방법입니다. 우리 집에서 어떤 물건을 더 오래 사용할 수 있는지 찾아보면 생활 속에서 선택할 수 있는 일이 보입니다.',
 budget:'공책을 사려고 모아 둔 돈이 있는데, 가게에서 할인하는 장난감도 발견했다고 생각해 봅시다. 둘을 사고 싶은 마음이 들 수 있지만 가진 돈에는 한계가 있습니다. 먼저 필요한 물건이 무엇인지 생각하고, 남은 돈으로 할 수 있는 일을 비교해 보는 것이 계획을 세우는 방법입니다.',
 seasons:'계절마다 바깥에서 보내는 시간이나 해가 지는 때를 기록해 봅시다. 같은 장소에서도 한 해 동안 낮과 밤의 길이가 달라지는 모습을 관찰할 수 있습니다. 지구를 공처럼 생각하고 손전등을 태양이라고 놓아 보면 빛이 비추는 방향이 달라지는 까닭을 상상하기 쉽습니다.',
 bees:'꽃을 찾아다니는 벌은 자기에게 필요한 먹이를 얻으려고 움직입니다. 그런데 그 과정에서 식물에게도 도움이 되는 일이 일어납니다. 정원에서 꽃을 발견하면 꽃만 바라보지 말고 어떤 동물이 다가오는지 안전한 거리에서 관찰해 봅시다.',
 magnets:'자석 두 개를 책상 위에 놓고 한 개만 돌려 본다고 생각해 봅시다. 자석의 종류는 그대로인데 마주 보는 끝이 달라집니다. 어떤 끝끼리 마주 보았는지 기록한 뒤 관찰 결과를 비교하면 단순히 자석이 붙거나 떨어진다고 외우는 것보다 힘의 관계를 이해하기 쉽습니다.',
 'ice-density':'같은 크기의 두 물체를 비교할 때 무겁고 가벼운 정도는 서로 다를 수 있습니다. 그 차이를 살피지 않고 물체가 단단하다는 이유만으로 물에 가라앉을 것이라고 생각하면 틀릴 수 있습니다. 얼음이 든 컵을 관찰하면 물과 얼음이 같은 물질의 다른 상태라는 사실도 떠올릴 수 있습니다.',
 braille:'건물 안에서 가고 싶은 곳을 찾는 상황을 생각해 봅시다. 같은 안내라도 큰 글씨, 볼록한 점, 소리처럼 여러 방식으로 전달할 수 있습니다. 사람마다 정보를 얻는 방법이 다르다는 점을 생각하면 우리가 쓰는 책이나 안내판을 더 편리하게 만들 방법도 떠올릴 수 있습니다.',
 'seed-travel':'산책하면서 여러 가지 씨앗을 찾아 생김새를 비교한다고 생각해 봅시다. 날개나 털이 있는 씨앗을 발견하면 그 모양이 이동에 어떤 도움을 줄지 짐작해 볼 수 있습니다. 모양만 보고 모든 씨앗이 같은 거리까지 간다고 단정하지 말고 어떤 특징이 서로 다른지 살펴보세요.',
 'map-scale':'지도에서 두 곳 사이의 길이를 재는 것은 실제로 걸어서 잰 거리와 다릅니다. 지도의 축척을 먼저 확인해야 지도에 표시된 길이가 실제로 어느 정도인지 알아낼 수 있습니다. 목적지가 가까워 보인다고 바로 판단하지 말고, 지도마다 줄인 정도가 같은지를 비교해 보세요.'
});
const verifyBefore109=isVerifiedReadingSource,evidenceBefore109=readingEvidenceFor;
function originalReading109(q){
 if(q?.readingLong109!==1||![1,2].includes(q.readingTier))return null;
 const row=readingBank16.find(r=>r.id===q.contentId),extra=readingExtensions109[q.contentId];
 if(!row||!extra||typeof q.q!=='string')return null;
 const prefix=row.passages[q.readingTier]+'\n\n'+extra+'\n';
 if(!q.q.startsWith(prefix))return null;
 const prompt=q.q.slice(prefix.length);if(!prompt||prompt.includes('\n'))return null;
 const {readingLong109,...old}=q;
 old.q=row.passages[q.readingTier]+'\n'+prompt;
 return verifyBefore109(old)?old:null
}
function extendReading109(q,grade){
 if(q?.readingLong109===1||grade<2||grade>6||![1,2].includes(q?.readingTier)||!verifyBefore109(q))return q;
 const extra=readingExtensions109[q.contentId];if(!extra)return q;
 const split=q.q.lastIndexOf('\n');if(split<0)return q;
 return {...q,q:q.q.slice(0,split)+'\n\n'+extra+q.q.slice(split),readingLong109:1}
}
isVerifiedReadingSource=function(q){return q?.readingLong109===1?!!originalReading109(q):verifyBefore109(q)};
readingEvidenceFor=function(q){if(q?.readingLong109!==1)return evidenceBefore109(q);const old=originalReading109(q);return old?evidenceBefore109(old):''};

// v0.110: a local learning glossary. No external queries, account access,
// generated definitions on misses, or storage writes. Reuse the already
// verified Hanja vocabulary and distinguish dictionary vs passage references.
const wordMath110=[
 ['합계','合計','여러 수나 금액을 모두 더한 값.','사과 3개와 배 4개의 개수 합계는 7개예요.','85612'],
 ['차이','差異','서로 다른 정도. 수량을 비교하는 문제에서는 얼마만큼 다른지를 살펴봐요.','8개와 5개는 3개만큼 차이가 나요.','62404'],
 ['차','差','한 수에서 다른 수를 뺀 결과.','9와 4의 차는 5예요.','91720'],
 ['각각','各各','여러 대상을 하나씩 따로 생각하는 말.','두 친구에게 사탕을 각각 2개씩 주면 친구 한 명이 2개씩 받아요.','29233'],
 ['나머지','','쓰거나 나눈 뒤에 남은 양.','사탕 11개를 4개씩 나누면 2묶음이 되고 나머지는 3개예요.','59230'],
 ['이상','以上','기준이 되는 수와 그보다 큰 수를 말해요.','5 이상에는 5, 6, 7이 들어가요.','66580'],
 ['이하','以下','기준이 되는 수와 그보다 작은 수를 말해요.','5 이하에는 5, 4, 3이 들어가요.','70755'],
 ['초과','超過','기준이 되는 수보다 큰 것. 기준과 같은 수는 들어가지 않아요.','5 초과에는 6이 들어가지만 5는 들어가지 않아요.','79211'],
 ['미만','未滿','기준이 되는 수보다 작은 것. 기준과 같은 수는 들어가지 않아요.','5 미만에는 4가 들어가지만 5는 들어가지 않아요.','15762']
];
const wordReading110=[
 ['전통','傳統','오랫동안 여러 세대를 거쳐 전해 온 생활 방식이나 문화.','한옥과 김장 같은 전통을 알아봐요.','70841','kimjang'],
 ['점자','點字','손끝으로 볼록한 점의 배열을 읽는 문자 방식.','엘리베이터의 버튼에 점자가 표시되어 있어요.','91559','braille'],
 ['응결','','공기 속 수증기가 액체 물방울로 바뀌는 현상.','차가운 컵 겉에 생긴 물방울을 관찰해요.',null,'water'],
 ['재사용','','쓰던 물건을 버리지 않고 다시 사용하는 것.','지난해 쓰던 가방을 올해도 사용해요.',null,'reuse'],
 ['재활용','','쓰고 난 물건의 재료를 다시 이용해 제품을 만드는 방법.','다 쓴 종이의 재료를 이용해 새 종이를 만들 수 있어요.',null,'reuse'],
 ['자전축','','지구가 스스로 돌 때 중심을 지나는 가상의 선.','지구의 자전축이 기울어진 모습을 그림에서 살펴봐요.',null,'seasons'],
 ['꽃가루','','꽃에서 만들어져 씨앗이 생기는 데 관여하는 작은 알갱이.','벌이 꽃을 찾아다니며 꽃가루를 옮겨요.',null,'bees'],
 ['질량','','물체에 들어 있는 물질의 양.','같은 부피의 두 물체의 질량이 서로 다를 수 있어요.',null,'ice-density'],
 ['부피','','물체가 차지하는 공간의 크기.','100mL씩 물을 담은 두 컵에는 같은 부피의 물이 들어 있어요.',null,'ice-density'],
 ['밀도','','같은 부피에 들어 있는 질량이 얼마나 되는지를 나타내는 양.','같은 부피의 물과 얼음은 질량이 다르므로 밀도도 달라요.',null,'ice-density'],
 ['축척','','지도에서 잰 길이와 실제 거리 사이의 비율.','지도의 1cm가 실제 100m라는 관계를 먼저 확인해요.',null,'map-scale'],
 ['가격','','물건을 사거나 팔 때 내는 돈의 액수.','두 가게에서 공책의 가격을 비교해 봐요.',null,'budget']
];
const rootExamples110={
 수도:'수도에서 나온 물로 손을 씻어요.',수분:'목이 마르면 물을 마셔 수분을 보충해요.',학교:'학교에서 새로운 내용을 배워요.',학생:'학생들이 책을 읽으며 공부해요.',독서:'나는 잠들기 전에 독서를 해요.',서점:'서점에서 궁금한 주제의 책을 찾아봐요.',산림:'산림에는 다양한 나무와 생물이 있어요.',등산:'가족과 함께 등산을 해요.',일기:'오늘 겪은 일을 일기에 써요.',일출:'아침에 일출을 보았어요.',월요일:'월요일에 학교에 가요.',월말:'월말에 한 달 동안 쓴 용돈을 살펴봐요.',인구수:'두 마을의 인구수를 비교해요.',인원:'나들이에 갈 인원을 확인해요.',목재:'목재를 이용해 책상을 만들어요.',목공:'나무를 다듬는 목공 활동을 해요.',화재:'화재가 나면 안전하게 대피해요.',화산:'화산의 모양과 특징을 책에서 읽어요.',휴식:'운동한 뒤 잠시 휴식을 취해요.',휴일:'휴일에 가족과 책을 읽어요.',생물:'연못에 사는 생물을 관찰해요.',생명:'작은 씨앗에서 새 생명이 자라요.',현금:'현금으로 물건을 살 수 있어요.',예금:'은행에 예금을 해요.'
};
function glossaryEntries110(){
 const dict=id=>'https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo='+id;
 const base=hanja73Roots.flatMap(r=>r.slice(4).map(w=>({word:w[0],hanja:w[1],meaning:w[2],example:rootExamples110[w[0]],root:r[0]+' ('+r[1]+') · '+r[2],category:'한자 어휘',sourceUrl:dict(w[4]),sourceLabel:'국립국어원 한국어기초사전'})));
 const math=wordMath110.map(([word,hanja,meaning,example,id])=>({word,hanja,meaning,example,category:'수학 문장',sourceUrl:dict(id),sourceLabel:'국립국어원 한국어기초사전 · 수학 맥락 풀이'}));
 const reading=wordReading110.map(([word,hanja,meaning,example,id,topic])=>{const source=readingBank16.find(r=>r.id===topic)?.source||'',url=source.match(/https?:\/\/[^\s]+/)?.[0];return {word,hanja,meaning,example,category:'읽을 글',sourceUrl:id?dict(id):url,sourceLabel:id?'국립국어원 한국어기초사전':'기존 사실 지문 자료 · 학습용 쉬운 뜻'}});
 return [...math,...reading,...base]
}
function glossaryFind110(query='',category='전체'){
 const normalize=v=>String(v||'').normalize('NFKC').trim().replace(/\s+/g,'');
 const key=normalize(query).slice(0,40),exact=r=>[r.word,r.hanja].some(v=>v&&normalize(v)===key);
 return glossaryEntries110().filter(r=>(category==='전체'||r.category===category)&&(!key||[r.word,r.hanja].some(v=>v&&normalize(v).includes(key)))).sort((a,b)=>Number(exact(b))-Number(exact(a)))
}

// v0.111 draft: source-grounded additional explanatory paragraphs.
// A separate plan flag prevents any earlier plan from silently changing.
// Sources are the existing verified source URLs in readingBank16 (rechecked
// 2026-12-28); all Korean passages are original age-appropriate summaries.
const readingExtensions111=Object.freeze({
 'moon-phases':'보름달처럼 밝은 부분이 거의 둥글게 보이는 날도 있고, 초승달처럼 가늘게 보이는 날도 있습니다. 달의 위상은 약 29일 반마다 같은 순서로 되풀이됩니다. 달이 보이는 날에는 그 모양과 관찰한 날짜를 그림으로 남겨 보세요. 여러 날의 기록을 모으면 달이 어떻게 변해 보이는지 알아낼 수 있습니다.',
 tides:'우리나라 바닷가에서도 서로 다른 시간에 물이 들어오고 나가는 모습을 볼 수 있습니다. 많은 바다에서는 하루에 두 번씩 만조와 간조가 나타나지만 모든 바다가 그렇지는 않습니다. 배가 다니거나 바닷가에서 활동할 때 물높이와 시각을 미리 알아보는 까닭입니다. 갯벌에 갈 때에는 반드시 어른과 함께 현지의 안전 안내를 확인해야 합니다.',
 groundwater:'비가 그쳤는데도 시냇물이 흐르는 모습을 본 적이 있나요? 이전에 땅에 스며든 물이 천천히 시냇물로 흘러나오는 경우가 있기 때문입니다. 흙의 종류에 따라 물이 스며드는 속도도 다릅니다. 같은 양의 물을 모래와 찰흙에 부어 보는 실험을 한다면 어떤 차이를 관찰하게 될지 생각해 보세요.',
 jikji:'직지에는 고려 말의 백운 스님이 모은 불교 가르침이 담겨 있습니다. 더 오래된 금속 활자 인쇄에 관한 기록도 있지만, 지금 직접 확인할 수 있는 인쇄물 가운데 직지가 가장 오래되었습니다. 기록에 남은 사실과 실제로 남아 있는 유물을 구별하면 역사 연구에서 증거가 왜 중요한지 이해할 수 있습니다. 직지는 2001년 유네스코 세계기록유산에 등재되었습니다.',
 jeju:'제주도의 화산 지형은 장소에 따라 생김새가 다릅니다. 한라산 정상에는 화산 분화구에 물이 고인 호수가 있고, 성산일출봉에서는 바다 위로 솟은 화산 지형을 볼 수 있습니다. 용암동굴의 어두운 벽과 천장에 생긴 다양한 무늬도 자연의 오랜 변화를 보여 줍니다. 여행 사진을 비교하며 같은 화산 활동이 남긴 서로 다른 모습에 주목해 보세요.',
 hearing:'소리의 떨림은 귀 안쪽에 있는 달팽이관에도 도달합니다. 달팽이관 속 액체가 움직이면 아주 작은 감각 세포가 그 움직임을 신경 신호로 바꿉니다. 높은 소리와 낮은 소리를 알아차리는 데에는 달팽이관의 서로 다른 부분이 관여합니다. 그래서 우리가 들은 소리를 설명하려면 귀의 겉모습뿐 아니라 안쪽에서 일어나는 과정도 함께 알아야 합니다.',
 'save-goal':'책을 사기 위해 6천 원을 모으기로 했다면 매주 2천 원씩 저축하여 세 주 뒤에 목표 금액에 이를 수 있습니다. 다만 중간에 일부를 쓰면 더 오래 걸립니다. 같은 목표라도 자신의 용돈과 필요한 지출에 맞춰 작은 계획으로 나누는 편이 좋습니다. 가족과 함께 목표를 표로 만들어 지금 얼마를 모았는지, 얼마가 더 필요한지 살펴보세요.',
 'fossil-traces':'딱딱한 부분이 있는 생물은 부드러운 부분만 있는 생물보다 그 흔적이 남기 쉬운 편입니다. 죽은 생물이 흙이나 모래에 빠르게 덮이면 화석으로 남을 가능성이 커질 수 있습니다. 그래서 지금 발견되는 화석은 당시 살았던 모든 생물을 그대로 보여 주지는 않습니다. 발견한 화석은 중요한 증거이지만, 찾지 못했다는 사실이 곧 그 생물이 살지 않았다는 뜻은 아닙니다.'
});
const verifyBefore111=isVerifiedReadingSource,evidenceBefore111=readingEvidenceFor;
function originalReading111(q){
 if(q?.readingLong111!==1||q.readingLong109===1||![1,2].includes(q.readingTier))return null;
 const row=readingBank16.find(r=>r.id===q.contentId),extra=readingExtensions111[q.contentId];
 if(!row||!extra||typeof q.q!=='string')return null;
 const prefix=row.passages[q.readingTier]+'\n\n'+extra+'\n';
 if(!q.q.startsWith(prefix))return null;
 const prompt=q.q.slice(prefix.length);if(!prompt||prompt.includes('\n'))return null;
 const {readingLong111,...old}=q;old.q=row.passages[q.readingTier]+'\n'+prompt;
 return verifyBefore111(old)?old:null
}
function extendReading111(q,grade){
 if(q?.readingLong109===1||q?.readingLong111===1||grade<2||grade>6||![1,2].includes(q?.readingTier)||!verifyBefore111(q))return q;
 const extra=readingExtensions111[q.contentId];if(!extra)return q;
 const split=q.q.lastIndexOf('\n');if(split<0)return q;
 return {...q,q:q.q.slice(0,split)+'\n\n'+extra+q.q.slice(split),readingLong111:1}
}
isVerifiedReadingSource=function(q){return q?.readingLong111===1?!!originalReading111(q):verifyBefore111(q)};
readingEvidenceFor=function(q){if(q?.readingLong111!==1)return evidenceBefore111(q);const old=originalReading111(q);return old?evidenceBefore111(old):''};

// v0.112 draft: basic-level guided reasoning. These short, two-part
// explanations use existing reviewed sources and familiar situations.
// Old plans retain their literal-only questions; no level change or bonus.
const readingGuided112=Object.freeze({
 water:['차가운 컵 겉을 닦아도 주위에는 공기가 남아 있어요. 컵 겉에서 다시 작은 물방울이 맺힐 수 있어요.','컵 겉을 닦은 뒤 물방울이 다시 생긴 까닭은 무엇일까요?',['공기 속 수증기가 차가운 컵에서 물방울이 되었어요.','컵 안의 물이 컵 벽을 뚫고 나왔어요.','컵 겉의 물방울이 모두 수증기가 되었어요.'],0,'컵 겉의 물방울은 컵 주변 공기 속 수증기가 바뀌어 생긴 것이에요.'],
 hwaseong:['성벽을 보면 돌로 쌓은 모양을 알 수 있어요. 그러나 성을 어떻게 지었는지 알고 싶다면 당시 공사에 관한 기록도 살펴보아야 해요.','수원 화성을 어떻게 지었는지 알아볼 때 무엇이 도움이 될까요?',['화성을 찾아가는 오늘날의 지도','당시 공사 과정을 기록한 책','화성 근처의 오늘 날씨'],1,'공사 기록에는 성을 지은 때와 방법이 남아 있을 수 있어요. 지금의 지도와 날씨는 그때의 공사를 알려 주지 않아요.'],
 kimjang:['재료를 다듬는 사람과 양념하는 사람이 일을 나눌 수 있어요. 김치를 잘 담그는 방법을 서로 배우고, 완성한 김치도 나눌 수 있어요.','이웃과 함께 김장하면 어떤 점이 좋을까요?',['김치를 담글 때 필요한 재료의 종류가 없어져요.','서로 김치의 가격을 같게 정할 수 있어요.','김치를 만드는 방법과 김치를 서로 나눌 수 있어요.'],2,'김장은 음식을 만드는 방법도 배우고 완성된 음식도 나누는 전통이에요.'],
 reuse:['다 쓴 물통을 깨끗이 씻어서 다시 쓸 수 있어요. 물통을 잘게 부수어 재료로 쓰고 다른 제품을 만드는 것과는 방법이 달라요.','물통을 씻어서 다시 쓰는 것은 어떤 방법일까요?',['재사용','재활용하여 새 물통 만들기','새 물통 구입하기'],0,'물통의 재료를 바꾸거나 새 물통을 사지 않고 같은 물통을 다시 쓰는 재사용이에요.'],
 budget:['학교에 필요한 공책과 사고 싶은 장난감이 있어요. 두 가지를 모두 살 돈이 없다면 먼저 꼭 필요한 것이 무엇인지 생각해요.','두 가지를 모두 살 수 없다면 무엇을 먼저 사는 것이 좋을까요?',['할인한 장난감','필요한 공책','두 가지 중 가격이 더 낮은 물건'],1,'학습에 필요한 공책을 먼저 사고 남은 돈으로 다른 선택을 생각하면 돈이 부족할 때 도움이 돼요.'],
 seasons:['햇빛이 더 오래, 더 직접 비추는 때에는 땅이 더 많은 빛 에너지를 받아요. 받는 빛의 양이 달라지면 따뜻한 정도도 달라져요.','햇빛을 더 오래 받고 빛이 더 직접 닿는 때에는 보통 어떻게 될까요?',['같은 정도로 차갑게 유지돼요.','더 차가워져요.','더 따뜻해져요.'],2,'땅이 받는 태양 에너지가 늘어나므로 더 따뜻해지는 데 도움이 돼요. 날마다의 날씨는 다를 수 있어요.'],
 bees:['벌의 몸에는 꽃가루가 묻을 수 있어요. 벌이 다른 꽃에 가면 꽃가루도 함께 옮겨질 수 있어요.','벌이 꽃을 찾아다니는 것이 식물에게 도움이 되는 까닭은 무엇일까요?',['꽃가루를 다른 꽃으로 옮길 수 있기 때문','꽃에 물을 주기 때문','꽃의 뿌리를 자라게 할 흙을 나르기 때문'],0,'꽃가루가 다른 꽃으로 옮겨지는 일은 식물이 열매와 씨앗을 만드는 데 도움이 돼요.'],
 magnets:['두 자석의 N극을 가까이 가져가면 서로 밀어요. 한 자석을 반대로 돌려 N극과 S극이 마주 보게 해 보세요.','한 자석만 돌려 N극과 S극이 만나면 어떻게 될까요?',['서로 밀어내요.','서로 끌어당겨요.','극이 사라져 힘이 없어요.'],1,'서로 다른 극이 마주 보게 되었으므로 두 자석은 서로 끌어당겨요.'],
 'ice-density':['같은 크기의 물과 얼음을 하나씩 비교해요. 두 물체의 크기가 같더라도 무게는 다를 수 있어요.','같은 크기의 물과 얼음을 비교한 설명으로 알맞은 것은 무엇인가요?',['물이 더 가벼워요.','얼음과 물의 무게가 같아요.','얼음이 더 가벼워요.'],2,'같은 부피의 얼음은 물보다 질량이 작아요. 그래서 물에 뜰 수 있어요.'],
 braille:['건물의 안내판에 큰 글씨만 적혀 있다면 그 글을 보기 어려운 사람도 있어요. 볼록한 점자로 안내를 함께 적으면 손끝으로도 읽을 수 있어요.','안내판에 점자를 함께 적으면 누구에게 도움이 될까요?',['인쇄된 글씨를 보기 어려운 사람','안내판의 색을 구별하려는 사람','글씨를 더 멀리서 읽으려는 사람'],0,'점자는 손끝으로 읽을 수 있으므로 눈으로 글자를 읽기 어려운 사람도 안내를 알아볼 수 있어요.'],
 'seed-travel':['날개를 가진 씨앗은 바람을 타고 갈 수 있어요. 다른 모양의 씨앗은 물이나 동물의 도움으로 옮겨질 수도 있어요.','모양이 서로 다른 씨앗은 어떻게 퍼질 수 있을까요?',['크기가 달라도 꼭 같은 길로만 가요.','모양에 따라 퍼지는 방법이 다를 수 있어요.','날개를 가진 씨앗은 물에서만 퍼져요.'],1,'씨앗의 모양과 특성에 따라 바람, 물, 동물 등으로 퍼지는 방법이 달라질 수 있어요.'],
 'map-scale':['A 지도에서 1cm는 실제 100m이고 B 지도에서 1cm는 실제 200m라고 해요. 지도에서 잰 길이가 같아도 실제 거리는 다를 수 있어요.','두 지도에서 1cm씩 잰다면 실제 거리가 더 긴 쪽은 어느 지도일까요?',['A 지도','두 지도는 실제 거리가 같아요.','B 지도'],2,'A 지도는 실제 100m, B 지도는 실제 200m이므로 200m인 B 지도가 더 긴 거리를 나타내요.']
});
const verifyBefore112=isVerifiedReadingSource,evidenceBefore112=readingEvidenceFor;
function guidedDefinition112(q){
 if(q?.readingGuided112!==1||q.readingLong109===1||q.readingLong111===1||q.readingChoices93===1||q.readingTier!==0||![15,16].includes(q.readingBank)||q.readingSkill!=='이유·관계 생각하기'||!Array.isArray(q.opts)||(q.grade!==undefined&&(q.grade<3||q.grade>6)))return null;
 const r=readingBank16.find(x=>x.id===q.contentId),g=readingGuided112[q.contentId];
 if(!r||!g||q.src!==r.source||q.sourceVerified!==true||q.q!==r.passages[0]+'\n\n'+g[0]+'\n'+g[1]||q.answer!==g[2][g[3]]||q.ex!==g[4]||
 JSON.stringify(q.opts.slice().sort())!==JSON.stringify(g[2].slice().sort()))return null;
 return {r,g}
}
function extendGuided112(q,grade,day){
 if(grade<3||grade>6||q?.readingTier!==0||q.readingGuided112===1||!verifyBefore112(q))return q;
 const r=readingBank16.find(x=>x.id===q.contentId),g=readingGuided112[q.contentId];if(!r||!g)return q;
 const {readingChoices93,...same}=q;
 const k=hash(day+r.id+g[1])%g[2].length,opts=g[2].slice(k).concat(g[2].slice(0,k));
 return {...same,q:r.passages[0]+'\n\n'+g[0]+'\n'+g[1],answer:g[2][g[3]],opts,ex:g[4],readingSkill:'이유·관계 생각하기',readingGuided112:1}
}
isVerifiedReadingSource=function(q){return q?.readingGuided112===1?!!guidedDefinition112(q):verifyBefore112(q)};
readingEvidenceFor=function(q){if(q?.readingGuided112!==1)return evidenceBefore112(q);const v=guidedDefinition112(q);return v?v.r.passages[0]+' '+v.g[0]:''};

// v0.113 draft: longer texts need questions that actually use both parts.
// Only newly assigned, already verified v111 reasoning tasks are replaced;
// existing instances, literal questions, basic guided tasks and keys stay.
const readingDeep113=Object.freeze({
 'moon-phases':['달의 모양이 어떻게 되풀이되는지 알아보고 싶어요. 어떤 관찰 기록이 가장 도움이 될까요?',['한 달 동안 여러 날의 날짜와 달 모양을 함께 기록해요.','보름달 사진 한 장을 크게 인쇄해서 기록해요.','같은 날 한 시간 동안 달의 위치만 기록해요.'],0,'글은 달이 반사하는 빛의 보이는 부분이 달라지고 약 29일 반마다 순서가 되풀이된다고 설명해요. 여러 날의 날짜와 모양을 함께 기록해야 변화를 비교할 수 있어요.','달의 위상은 약 29일 반마다 같은 순서로 되풀이됩니다.'],
 tides:['다른 지역 바닷가에서 갯벌을 보려는 가족이 있어요. 어떤 정보부터 확인하는 것이 좋을까요?',['지난주에 방문했던 바닷가의 파도 높이','이번에 가려는 장소의 만조·간조 시각과 안전 안내','하루 중 달이 보이는 시각만 기록한 표'],1,'바닷물 높이는 오르내리고 장소에 따라 시각이 달라요. 방문 장소의 물때와 안전 안내를 확인해야 해요.','장소마다 만조와 간조 시각이 다릅니다.'],
 groundwater:['어제 비가 왔고 오늘은 비가 오지 않는데 시냇물이 계속 흐르고 있어요. 글을 바탕으로 설명하면?',['전에 내린 비가 지표로만 흘렀고 땅속 물은 관련이 없어요.','시냇물의 물이 증발하는 과정에서 새로운 시냇물이 생겨요.','전에 땅으로 스며든 물이 천천히 시냇물로 나올 수 있어요.'],2,'강으로 바로 흘러가는 물도 있고 땅에 스며드는 물도 있어요. 전에 스며든 물이 천천히 다시 나오면 비가 그친 날에도 시냇물이 흐를 수 있어요.','이전에 땅에 스며든 물이 천천히 시냇물로 흘러나오는 경우가 있기 때문입니다.'],
 jikji:['친구가 오래된 책에 금속 활자 인쇄 기록이 있으니 직지가 가장 오래된 사례라는 설명이 틀렸다고 해요. 어떻게 설명하면 좋을까요?',['기록으로 알려진 인쇄와 지금 실제로 남아 있는 인쇄물을 구별해야 해요.','기록에 적힌 인쇄물도 현재 원본이 확인된 것으로 보아야 해요.','오래된 기록이 발견되면 직지가 인쇄된 해도 바뀌어요.'],0,'이 글은 더 오래된 인쇄 기록이 있다는 사실과 직지가 현재 직접 확인할 수 있는 가장 오래된 사례라는 사실을 구별하고 있어요.','더 오래된 금속 활자 인쇄에 관한 기록도 있지만, 지금 직접 확인할 수 있는 인쇄물 가운데 직지가 가장 오래되었습니다.'],
 jeju:['제주 여행 사진 중 한라산 정상, 성산일출봉, 용암동굴을 나란히 살펴보려고 해요. 글에 비추어 알 수 있는 것은?',['세 장소의 지형은 같은 모양이며 사진의 차이는 찍은 방향에 따른 것이에요.','화산 활동이 남긴 지형도 장소마다 다른 모습일 수 있어요.','세 장소의 모양만으로 만들어진 정확한 해를 알 수 있어요.'],1,'글에는 한라산 정상의 호수, 바다 위로 솟은 성산일출봉, 용암동굴 등 서로 다른 지형이 소개돼요. 화산 활동의 결과가 여러 모습으로 남을 수 있다는 뜻이에요.','제주도의 화산 지형은 장소에 따라 생김새가 다릅니다.'],
 hearing:['아이가 낮은 소리와 높은 소리를 듣는 까닭을 설명하려고 해요. 글에서 어떤 내용을 함께 살펴야 할까요?',['귀의 겉모양이 높은 소리와 낮은 소리를 나누는 방법','고막의 떨림이 크면 높은 소리, 작으면 낮은 소리가 된다는 방법','소리의 떨림이 전달되고 달팽이관의 여러 부분이 서로 다른 높이의 소리에 관여하는 과정'],2,'고막의 떨림은 귀 안쪽으로 전달되고 달팽이관의 서로 다른 부분이 높고 낮은 소리를 알아차리는 데 관여해요.','높은 소리와 낮은 소리를 알아차리는 데에는 달팽이관의 서로 다른 부분이 관여합니다.'],
 'save-goal':['매주 2천 원씩 6천 원을 모으려고 했는데 두 번째 주에 모아 둔 돈 중 2천 원을 사용했어요. 계획을 어떻게 다시 생각하면 좋을까요?',['목표 금액까지 남은 돈을 계산하고 더 모을 기간을 정해요.','돈을 일부 썼더라도 처음 정한 세 주가 지나면 6천 원이 생겨요.','목표 금액을 더 높게 정하고 저축 기간은 그대로 두어요.'],0,'세 주 동안 2천 원씩 모으면 6천 원이지만 중간에 2천 원을 쓰면 목표까지 더 모아야 해요. 남은 액수를 다시 계산하는 것이 저축 계획의 핵심이에요.','다만 중간에 일부를 쓰면 더 오래 걸립니다.'],
 'fossil-traces':['어떤 곳에서 딱딱한 조개껍데기 화석은 많이 발견되었는데 부드러운 몸을 가진 생물의 화석은 거의 없어요. 가장 알맞은 해석은?',['부드러운 생물은 그곳에서 살 수 없었다고 결론 내릴 수 있어요.','딱딱한 부분이 더 잘 보존될 수 있으므로 발견된 화석만으로 모든 생물을 알 수 없어요.','조개껍데기가 많이 발견된 만큼 부드러운 생물도 꼭 같은 수로 살았다고 판단할 수 있어요.'],1,'화석으로 남기 쉬운 생물과 그렇지 않은 생물이 있어요. 발견된 화석은 중요한 증거지만, 화석이 없다고 생물이 존재하지 않았다고 단정할 수는 없어요.','지금 발견되는 화석은 당시 살았던 모든 생물을 그대로 보여 주지는 않습니다.']
});
const verifyBefore113=isVerifiedReadingSource,evidenceBefore113=readingEvidenceFor;
function deepDefinition113(q){
 if(q?.readingDeep113!==1||q.readingLong111!==1||q.readingLong109===1||q.readingGuided112===1||q.readingChoices93===1||![1,2].includes(q.readingTier)||![15,16].includes(q.readingBank)||q.readingSkill!=='이유·관계 생각하기'||!Array.isArray(q.opts)||(q.grade!==undefined&&(q.grade<3||q.grade>6)))return null;
 const r=readingBank16.find(x=>x.id===q.contentId),d=readingDeep113[q.contentId],extra=readingExtensions111[q.contentId];
 if(!r||!d||!extra||q.src!==r.source||q.sourceVerified!==true||q.q!==r.passages[q.readingTier]+'\n\n'+extra+'\n'+d[0]||q.answer!==d[1][d[2]]||q.ex!==d[3]||
 JSON.stringify(q.opts.slice().sort())!==JSON.stringify(d[1].slice().sort())||!(r.passages[q.readingTier]+' '+extra).includes(d[4]))return null;
 return {r,d}
}
function extendDeep113(q,grade,day){
 if(grade<3||grade>6||q?.readingLong111!==1||q.readingDeep113===1||q.readingSkill!=='이유·관계 생각하기'||!Array.isArray(q.opts)||!verifyBefore113(q))return q;
 const r=readingBank16.find(x=>x.id===q.contentId),d=readingDeep113[q.contentId],extra=readingExtensions111[q.contentId];if(!r||!d||!extra)return q;
 const {readingChoices93,...same}=q;
 const k=hash(day+r.id+d[0])%d[1].length,opts=d[1].slice(k).concat(d[1].slice(0,k));
 return {...same,q:r.passages[q.readingTier]+'\n\n'+extra+'\n'+d[0],answer:d[1][d[2]],opts,ex:d[3],readingDeep113:1}
}
isVerifiedReadingSource=function(q){return q?.readingDeep113===1?!!deepDefinition113(q):verifyBefore113(q)};
readingEvidenceFor=function(q){if(q?.readingDeep113!==1)return evidenceBefore113(q);const v=deepDefinition113(q);return v?v.d[4]:''};

// More words come directly from the new reading facts, not an open API.
wordReading110.push(
 ['지하수','','땅속의 흙과 암석 사이에 있는 물.','비가 흙에 스며들어 지하수가 될 수 있어요.',null,'groundwater'],
 ['화석','','오래전 생물의 몸이나 활동이 돌 등에 남긴 흔적.','돌에 남은 발자국 화석으로 옛 생물을 알아봐요.',null,'fossil-traces'],
 ['위상','','달의 밝은 부분이 우리 눈에 어떤 모양으로 보이는지 나타내는 말.','달의 위상을 날짜와 함께 기록해요.',null,'moon-phases'],
 ['만조','','바닷물의 높이가 높은 때.','만조 시각에 바닷가 물높이를 확인해요.',null,'tides'],
 ['간조','','바닷물의 높이가 낮은 때.','간조 시각에는 바닷물이 해안에서 물러나 있을 수 있어요.',null,'tides'],
 ['달팽이관','','귀 안에 있는 달팽이 모양의 기관. 소리의 떨림을 신경 신호로 바꾸는 데 관여해요.','달팽이관에는 소리를 감지하는 작은 세포가 있어요.',null,'hearing'],
 ['금속 활자','','금속으로 만들어 글자 모양을 찍을 수 있게 한 인쇄 도구.','직지는 금속 활자로 인쇄한 책이에요.',null,'jikji'],
 ['저축 목표','','어떤 일이나 물건을 위해 모으기로 정한 돈의 액수.','책을 사려고 6천 원을 저축 목표로 정해요.',null,'save-goal']
);

// v0.115 draft: additional real-world reading texts from the existing
// verified bank; separate plan flag preserves every earlier assignment.
// Each second paragraph adds source-grounded information rather than filler.
const readingExtensions115=Object.freeze({
 eclipse:['일식이라고 해서 지구의 모든 곳에서 태양이 똑같이 가려지는 것은 아닙니다. 달의 그림자가 지나가는 위치에 따라 태양의 일부가 가려지거나 전부 가려져 보일 수 있습니다. 그래서 같은 일식이라도 관찰하는 지역에 따라 다른 모습으로 기록됩니다. 일식 관찰은 어른과 함께 안전한 태양 관찰 장비를 사용해야 하며, 맨눈이나 일반 선글라스로 태양을 보아서는 안 됩니다.','같은 날 일식을 보는 두 지역에서 태양이 가려지는 모습이 다른 까닭은 무엇일까요?',['달의 그림자가 지나는 위치와 관찰하는 장소가 다르기 때문입니다.','태양과 달의 거리가 관찰하는 지역마다 크게 달라지기 때문입니다.','태양이 보이는 높이의 차이가 일식의 종류를 결정하기 때문입니다.'],0,'달의 그림자가 지구의 일부를 지나므로 관찰 위치에 따라 태양이 가려지는 모습이 달라질 수 있습니다.','달의 그림자가 지나가는 위치에 따라 태양의 일부가 가려지거나 전부 가려져 보일 수 있습니다.'],
 coral:['산호초는 다양한 생물의 집이 될 뿐 아니라 사람에게도 도움이 됩니다. 바닷가로 밀려오는 파도의 힘을 줄이는 데 관여하고, 물고기가 자랄 수 있는 공간을 제공하기 때문입니다. 하지만 바닷물 오염이나 지나친 어업, 바다의 온도 변화 등은 산호초를 해칠 수 있습니다. 산호초를 보호하는 일은 산호뿐 아니라 그곳에서 살아가는 여러 생물과 사람의 생활을 지키는 일이기도 합니다.','산호초가 줄어들면 산호뿐 아니라 바닷가 사람들의 생활에도 영향이 생길 수 있는 까닭은?',['산호초가 줄어들면 다른 바다 생물로 빈자리가 바로 채워지기 때문입니다.','물고기가 살아갈 공간과 해안 보호에 도움이 되는 산호초가 줄어들기 때문입니다.','산호초가 줄어들면 모래가 늘어 해안으로 들어오는 파도가 약해지기 때문입니다.'],1,'산호초는 바다 생물의 서식지이자 해안을 보호하는 자연환경으로 사람의 생활과도 관계가 있습니다.','바닷가로 밀려오는 파도의 힘을 줄이는 데 관여하고, 물고기가 자랄 수 있는 공간을 제공하기 때문입니다.'],
 woodblocks:['목판은 나무로 만들어졌으므로 잘 보관하려면 주위 환경을 살펴야 합니다. 장경판전은 자연스럽게 공기가 드나들고 온도와 습도를 조절하는 데 도움이 되도록 지어졌습니다. 이 건물 덕분에 오랫동안 많은 목판을 보존할 수 있었습니다. 옛 기술을 연구할 때에는 목판에 새긴 글자뿐 아니라 그것을 보존하기 위해 쌓은 지혜도 중요합니다.','팔만대장경의 글자뿐 아니라 장경판전도 연구할 가치가 있는 까닭은?',['건물에 남은 기록으로 목판을 새긴 순서를 알 수 있기 때문입니다.','목판을 처음 제작할 때 쓰인 판각 기술을 건물에서 직접 확인할 수 있기 때문입니다.','공기의 흐름과 습도를 조절하는 옛 보존 방법을 알 수 있기 때문입니다.'],2,'목판을 오래 보존할 수 있었던 환경과 건물의 구조에서 당시의 보존 기술을 알아볼 수 있습니다.','장경판전은 자연스럽게 공기가 드나들고 온도와 습도를 조절하는 데 도움이 되도록 지어졌습니다.'],
 'solar-electricity':['한 개의 태양전지는 크기가 작아 만들 수 있는 전력이 많지 않을 수 있습니다. 필요한 전기가 많다면 여러 전지를 연결한 패널을 더 넓은 설비로 구성할 수 있습니다. 집 지붕에 설치한 작은 설비와 넓은 땅에 설치된 발전 시설은 크기가 다르지만 이처럼 여러 전지를 연결하는 원리는 비슷합니다. 전기를 사용하는 규모와 설치할 수 있는 장소를 함께 생각해야 합니다.','같은 종류의 태양전지를 사용하는데 더 많은 전기가 필요하다면 무엇을 검토할까요?',['필요한 전력과 공간에 맞춰 전지와 패널을 더 연결할 수 있는지 살펴봅니다.','전지의 수는 그대로 두고 패널을 놓는 방향만 바꿉니다.','필요한 전력보다 남는 땅의 넓이만으로 설비 규모를 정합니다.'],0,'작은 전지를 연결해 패널을 만들고 여러 패널을 연결하면 설비의 규모를 조정할 수 있습니다. 실제 발전량은 햇빛 등 조건에도 영향을 받습니다.','필요한 전기가 많다면 여러 전지를 연결한 패널을 더 넓은 설비로 구성할 수 있습니다.'],
 'cloud-watch':['구름은 하늘을 가린다는 한 가지 특징으로만 설명할 수 없습니다. 얇게 퍼진 구름과 위로 높이 쌓인 구름은 생김새가 다르고 구름의 색도 여러 가지입니다. 구름은 햇빛을 가려 덜 덥게 만들기도 하지만 지표의 열이 빠져나가는 것을 줄이기도 합니다. 날씨를 알아보기 위해서는 구름이 있다는 사실뿐 아니라 구름의 종류와 다른 기상 정보도 살피는 것이 좋습니다.','구름이 보인다는 이유만으로 곧 비가 내린다고 판단하기 어려운 까닭은?',['구름이 얼마나 높이 떠 있는지 알면 다른 정보는 필요 없기 때문입니다.','구름의 종류와 모양이 다르고 다른 기상 정보도 필요하기 때문입니다.','구름이 하늘을 가리는 면적만으로 비가 올 시간을 알 수 있기 때문입니다.'],1,'구름은 모습이나 종류가 다양하고, 구름만으로 비가 올지를 단정하기 어렵습니다.','날씨를 알아보기 위해서는 구름이 있다는 사실뿐 아니라 구름의 종류와 다른 기상 정보도 살피는 것이 좋습니다.'],
 celadon:['국립중앙박물관에는 고려 시대의 구름과 학 무늬 매병이 있습니다. 이 매병은 입구가 좁고 어깨가 넓으며 푸른빛 도는 바탕에 검은색과 흰색 무늬가 어우러져 있습니다. 서로 다른 흙을 한 도자기에 채워 넣으면 가마에서 구울 때 늘어나는 정도도 다를 수 있어 정교한 기술이 필요합니다. 작품을 감상할 때에는 모양과 빛깔뿐 아니라 무늬를 만드는 과정도 생각해 보세요.','고려 청자 상감 무늬를 만드는 일이 쉽지 않았던 까닭은?',['무늬를 새긴 다음 한 가지 색의 흙만 채워야 했기 때문입니다.','푸른빛을 먼저 입히고 구운 뒤 무늬를 새겨야 했기 때문입니다.','서로 다른 흙을 한곳에 넣고 구울 때 생기는 차이까지 고려해야 했기 때문입니다.'],2,'상감 기법에서는 여러 색의 흙을 새긴 자리에 채우고 함께 굽기 때문에 서로 다른 흙의 성질을 고려하는 기술이 필요합니다.','서로 다른 흙을 한 도자기에 채워 넣으면 가마에서 구울 때 늘어나는 정도도 다를 수 있어 정교한 기술이 필요합니다.'],
 'barcode-id':['일반적인 상품 바코드는 상품을 구별하는 번호를 나타내므로 포장에 새 가격을 직접 넣는 도구가 아닙니다. 계산할 때에는 바코드에서 읽은 번호로 가게의 컴퓨터에 저장된 정보를 찾습니다. 따라서 같은 상품의 가격을 할인할 때 가게의 가격 정보를 바꾸면 같은 바코드로도 할인 가격을 표시할 수 있습니다. 일부 무게를 재서 파는 물건처럼 특별한 경우에는 다른 정보가 포함되는 바코드도 있습니다.','마트에서 같은 상품의 할인 가격을 표시할 때 일반적인 바코드의 역할은?',['상품 번호로 컴퓨터의 최신 가격 정보를 찾아요.','새 가격 정보를 담은 바코드를 상품마다 다시 붙여야 해요.','같은 종류의 상품은 가격이 바뀌면 다른 상품 번호로 조회해요.'],0,'일반 바코드는 상품을 식별하는 번호이고, 가격은 보통 컴퓨터에 저장된 정보에서 조회합니다.','따라서 같은 상품의 가격을 할인할 때 가게의 가격 정보를 바꾸면 같은 바코드로도 할인 가격을 표시할 수 있습니다.'],
 'money-exchange':['가게에 진열된 연필과 공책은 생김새도 쓰임새도 다릅니다. 하지만 가격표가 원 단위로 되어 있다면 두 물건에 얼마가 필요한지 비교하거나 두 가격을 더할 수 있습니다. 이처럼 화폐는 거래를 돕는 역할뿐 아니라 경제적 가치를 같은 단위로 나타내는 역할도 합니다. 돈을 모아 나중에 쓰는 경우에는 물건의 가격이 변할 수 있다는 점도 생각해야 합니다.','연필과 공책의 모양이 다르지만 어느 쪽이 더 비싼지 쉽게 비교할 수 있는 까닭은?',['물건의 크기를 같은 길이 단위로 재기 때문입니다.','두 상품의 가격을 같은 화폐 단위로 표시하기 때문입니다.','다른 물건이어도 값을 같은 금액으로 정하기 때문입니다.'],1,'화폐는 상품의 경제적 가치를 같은 단위로 나타내므로 서로 다른 상품의 가격도 비교하거나 합산할 수 있습니다.','이처럼 화폐는 거래를 돕는 역할뿐 아니라 경제적 가치를 같은 단위로 나타내는 역할도 합니다.'],
 jupiter:['목성이 태양계에서 아주 크다는 사실만으로 목성의 하루가 길 것이라고 생각하면 틀릴 수 있습니다. 목성은 빠르게 자전하기 때문에 지구보다 하루가 짧습니다. 과학자들은 오래전 망원경으로 목성의 모습을 관찰했고, 오늘날에는 우주선을 이용해 사진과 자료를 얻기도 합니다. 행성의 크기와 움직임은 서로 다른 특징이므로 관찰 자료를 각각 비교해야 합니다.','지구보다 훨씬 큰 목성에 관한 글을 읽고 무엇을 알 수 있나요?',['행성의 크기를 알면 자전 시간도 정확히 알 수 있습니다.','목성이 크므로 지구보다 하루가 더 깁니다.','행성의 크기와 자전 시간은 각각 관찰해야 하는 서로 다른 특징입니다.'],2,'목성은 매우 크지만 자전이 빨라서 하루가 지구보다 짧습니다. 크기만으로 하루 길이를 정할 수 없어요.','행성의 크기와 움직임은 서로 다른 특징이므로 관찰 자료를 각각 비교해야 합니다.'],
 lava:['화산을 공부할 때 마그마와 용암은 서로 다른 물질의 이름이라고 오해할 수 있습니다. 녹은 암석이 땅속에 있을 때와 땅 위로 나온 뒤를 구별하기 위한 이름입니다. 땅 위에 나온 용암은 식으면서 굳을 수 있으며, 이전 화산 활동이 남긴 암석은 그 지역의 자연환경을 알아보는 단서가 됩니다. 화산 사진이나 안전한 전시 자료에서 흐른 자국과 식어 굳은 모습을 비교해 보세요.','같은 녹은 암석을 땅속과 지표에서 서로 다른 이름으로 부르는 기준은?',['녹은 암석이 땅속에 있는지 지표 밖으로 나왔는지에 따라 구별합니다.','녹은 암석의 크기가 기준보다 크거나 작은지에 따라 구별합니다.','녹은 암석이 붉거나 검게 보이는 색에 따라 구별합니다.'],0,'이름은 녹은 암석이 있는 위치로 구별합니다. 땅속에 있으면 마그마, 지표로 나오면 용암이라고 부릅니다.','녹은 암석이 땅속에 있을 때와 땅 위로 나온 뒤를 구별하기 위한 이름입니다.'],
 'silla-crown':['천마총 금관은 금판을 세워 만든 장식뿐 아니라 작은 옥과 둥근 금 장식을 붙이는 정교한 기술을 보여 줍니다. 신라의 여러 금관은 비슷한 모양을 갖추면서도 나뭇가지 장식의 단수나 달려 있는 장식이 서로 다를 수 있습니다. 박물관에서 두 금관의 사진을 나란히 보면 비슷한 점과 다른 점을 찾을 수 있습니다. 여러 유물을 비교해 당시 사람들의 공예 기술과 문화를 연구하는 것이 중요합니다.','신라 금관의 사진 두 장을 비교할 때 무엇을 살피는 것이 역사 연구에 도움이 될까요?',['금관의 전체 크기만 비교해 제작 기술의 발전 정도를 판단합니다.','장식의 모양과 차이, 만들기 위한 기술을 함께 비교합니다.','나뭇가지 장식이 비슷하면 같은 장인이 만들었다고 판단합니다.'],1,'비슷한 형식과 서로 다른 장식을 비교하면 시대의 공예 기술과 유물마다의 특징을 함께 이해할 수 있습니다.','신라의 여러 금관은 비슷한 모양을 갖추면서도 나뭇가지 장식의 단수나 달려 있는 장식이 서로 다를 수 있습니다.'],
 cheomseongdae:['첨성대는 아래 부분과 가운데의 둥근 몸통, 위쪽의 돌 장식 등으로 이루어져 있습니다. 가운데 몸통의 바깥은 돌을 여러 층으로 쌓고 다듬은 모습이며, 창처럼 보이는 구멍도 있습니다. 당시 사람들이 하늘을 어떻게 관찰했는지는 옛 기록과 건축물의 구조를 함께 살펴 추정합니다. 이렇게 남아 있는 자료를 비교하면 옛사람이 쌓은 과학 지식과 건축 기술을 함께 알아볼 수 있습니다.','첨성대에서 당시 사람들이 하늘을 관찰한 방법을 알아보려면 무엇이 더 도움이 될까요?',['오늘날 천문대에서 사용하는 관측 기구의 목록','첨성대의 돌 개수와 다른 옛 탑의 높이만 비교한 자료','첨성대의 구조와 당시 관찰에 관한 옛 기록'],2,'당시 관찰 방법은 건축물의 구조와 옛 기록을 함께 대조하여 살피는 것이 적절합니다.','당시 사람들이 하늘을 어떻게 관찰했는지는 옛 기록과 건축물의 구조를 함께 살펴 추정합니다.'],
 'forest-fungi':['숲에서 쓰러진 나무나 쌓인 낙엽은 시간이 지나면서 모양이 바뀝니다. 죽은 나무에서 자라는 곰팡이류는 나무의 물질을 분해해 영양분이 흙으로 돌아가도록 돕습니다. 그래서 죽은 나무가 있다는 것은 숲에 나무가 자라지 않는다는 뜻만은 아닙니다. 나무가 쓰러진 자리에서도 새로운 생물이 살아가는 모습이 나타날 수 있습니다. 숲에서 발견한 버섯은 먹거나 함부로 만지지 않고 어른과 함께 관찰하세요.','쓰러진 나무에서 자라는 곰팡이류도 숲에 도움이 되는 까닭은?',['죽은 나무의 물질을 분해해 영양분이 흙으로 돌아가게 돕기 때문입니다.','죽은 나무가 분해되지 않도록 표면을 덮어 주기 때문입니다.','죽은 나무에 영양분을 모아 다른 생물이 이용하지 못하게 하기 때문입니다.'],0,'곰팡이류가 죽은 나무를 분해하면 영양분이 흙으로 돌아가 다른 생물이 자라는 데 도움이 될 수 있습니다.','죽은 나무에서 자라는 곰팡이류는 나무의 물질을 분해해 영양분이 흙으로 돌아가도록 돕습니다.']
});
const verifyBefore115=isVerifiedReadingSource,evidenceBefore115=readingEvidenceFor;
function originalReading115(q){
 if(q?.readingLong115!==1||q.readingLong109===1||q.readingLong111===1||![1,2].includes(q.readingTier))return null;
 const row=readingBank16.find(r=>r.id===q.contentId),d=readingExtensions115[q.contentId];if(!row||!d||typeof q.q!=='string')return null;
 const prefix=row.passages[q.readingTier]+'\n\n'+d[0]+'\n';if(!q.q.startsWith(prefix))return null;
 if(q.readingDeep115===1){
  if(q.readingSkill!=='이유·관계 생각하기'||q.readingChoices93===1||q.src!==row.source||q.sourceVerified!==true||![15,16].includes(q.readingBank)||q.q!==prefix+d[1]||q.answer!==d[2][d[3]]||q.ex!==d[4]||!Array.isArray(q.opts)||JSON.stringify(q.opts.slice().sort())!==JSON.stringify(d[2].slice().sort())||!d[0].includes(d[5]))return null;
  return {deep:true,evidence:d[5]}
 }
 const prompt=q.q.slice(prefix.length);if(!prompt||prompt.includes('\n'))return null;
 const {readingLong115,...old}=q;old.q=row.passages[q.readingTier]+'\n'+prompt;
 return verifyBefore115(old)?{old}:null
}
function extendReading115(q,grade,day){
 if(q?.readingLong115===1||q?.readingLong109===1||q?.readingLong111===1||grade<2||grade>6||![1,2].includes(q?.readingTier)||!verifyBefore115(q))return q;
 const d=readingExtensions115[q.contentId];if(!d)return q;
 const split=q.q.lastIndexOf('\n');if(split<0)return q;
 if(q.readingSkill==='이유·관계 생각하기'&&Array.isArray(q.opts)){
  const {readingChoices93,...same}=q,k=hash(day+q.contentId+d[1])%d[2].length,opts=d[2].slice(k).concat(d[2].slice(0,k));
  return {...same,q:q.q.slice(0,split)+'\n\n'+d[0]+'\n'+d[1],opts,answer:d[2][d[3]],ex:d[4],readingLong115:1,readingDeep115:1}
 }
 return {...q,q:q.q.slice(0,split)+'\n\n'+d[0]+q.q.slice(split),readingLong115:1}
}
isVerifiedReadingSource=function(q){return q?.readingLong115===1?!!originalReading115(q):verifyBefore115(q)};
readingEvidenceFor=function(q){if(q?.readingLong115!==1)return evidenceBefore115(q);const v=originalReading115(q);return v?(v.deep?v.evidence:evidenceBefore115(v.old)):''};

// v0.116: glossary for the newly extended factual reading passages.
// Dictionary IDs are verified NIKL headwords; other entries use the existing passage source.
wordReading110.push(
 ["일식","日蝕/日食","달이 태양을 가려 태양의 일부 또는 전부가 가려져 보이는 현상.","일식은 안전한 태양 관찰 장비를 사용해요.","73678","eclipse"],
 ["산호초","珊瑚礁","산호 등이 오랜 시간 자라며 바다에 만들어 낸 구조물.","산호초에는 다양한 물고기가 살아가요.","61875","coral"],
 ["서식지","","동물이나 식물이 살아가는 장소.","산호초는 여러 바다 생물의 서식지예요.",null,"coral"],
 ["보존","保存","물건이나 문화유산 등이 사라지거나 손상되지 않도록 지키는 것.","장경판전은 목판을 보존하는 데 도움을 줘요.","14528","woodblocks"],
 ["습도","濕度","공기 속에 수증기가 얼마나 있는지 나타내는 정도.","목판을 보관할 때 온도와 습도를 살펴요.","83455","woodblocks"],
 ["목판","","글이나 그림을 새겨 인쇄 등에 이용하는 나무판.","팔만대장경의 글자가 목판에 새겨져 있어요.",null,"woodblocks"],
 ["태양전지","","햇빛을 받아 전기를 만드는 장치.","태양전지를 여러 개 연결하여 패널을 만들어요.",null,"solar-electricity"],
 ["전력","電力","전기가 일을 하는 빠르기. 같은 시간에 쓰거나 만드는 전기의 양과 관련이 있어요.","필요한 전력에 맞게 발전 설비를 구성해요.","92464","solar-electricity"],
 ["상감","","도자기 표면에 무늬를 새긴 뒤 다른 색의 재료를 채워 장식하는 기법.","고려 청자의 상감 무늬를 살펴봐요.",null,"celadon"],
 ["식별","識別","서로 다른 대상을 구별하여 알아보는 것.","바코드의 번호로 어떤 상품인지 식별해요.","90728","barcode-id"],
 ["화폐","貨幣","상품이나 서비스를 사고팔 때 사용하는 돈.","화폐 단위로 공책과 연필의 가격을 비교해요.","87697","money-exchange"],
 ["자전","自轉","천체가 자기 축을 중심으로 스스로 도는 운동.","목성은 자전이 빨라 하루가 짧아요.","73166","jupiter"],
 ["마그마","","땅속에서 뜨겁게 녹아 있는 암석 물질.","마그마가 지표에 나오면 용암이라고 불러요.",null,"lava"],
 ["용암","鎔巖","화산 등에서 지표로 나온 뜨겁게 녹은 암석.","용암은 식으면서 굳을 수 있어요.","69251","lava"],
 ["공예","工藝","여러 재료를 다듬거나 꾸며 물건을 만드는 기술이나 활동.","신라 금관에는 당시의 공예 기술이 담겨 있어요.","85051","silla-crown"],
 ["유물","遺物","옛사람이 쓰거나 만든 물건 가운데 오늘날까지 남은 것.","박물관에서 여러 유물을 비교해요.","27116","silla-crown"],
 ["분해","分解","물질이 더 작거나 단순한 물질로 나뉘는 과정.","곰팡이류가 죽은 나무를 분해해요.","60269","forest-fungi"],
 ["영양분","營養分","생물이 살아가고 자라는 데 필요한 물질.","낙엽이 분해되면 영양분이 흙으로 돌아갈 수 있어요.","68413","forest-fungi"]
);

// v0.117: six shortest/foundation topics, new assignments only.
const readingExtensions117=Object.freeze({"hands":["손은 겉으로 깨끗해 보여도 눈에 보이지 않는 세균 등이 남아 있을 수 있습니다. 화장실에 다녀오거나 여러 사람이 쓰는 물건을 만진 뒤 음식에 손을 대면 그런 물질이 옮겨 갈 수 있습니다. 손을 씻을 때에는 비누를 묻히고 손톱 아래까지 약 20초 이상 문지른 뒤 깨끗한 흐르는 물로 헹굽니다. 물기를 닦아 내는 것까지 손 씻기의 한 과정입니다.","여러 사람이 만진 장난감을 정리한 뒤 간식을 먹으려 합니다. 손에 눈에 띄는 먼지가 없을 때 어떻게 하는 것이 좋을까요?",["먼지가 없으므로 손가락 끝만 물로 헹굽니다.","눈에 보이지 않아도 세균 등이 있을 수 있으므로 비누로 손 전체를 씻습니다.","간식을 먹고 나서 손을 씻으면 먹기 전에 씻는 것과 같은 효과가 있습니다."],1,"눈에 보이는 먼지가 없어도 세균 등이 남을 수 있고, 간식을 만질 때 옮겨 갈 수 있으므로 먼저 손을 씻는 것이 좋습니다.","손은 겉으로 깨끗해 보여도 눈에 보이지 않는 세균 등이 남아 있을 수 있습니다."],"legacy-fact-0":["달의 표면은 생각보다 많은 빛을 흡수하며, 닿은 태양빛의 약 10분의 1만 다시 내보냅니다. 달은 지구와 비교적 가까워 그 정도의 빛으로도 밤하늘에서 매우 밝게 보일 수 있습니다. 달 사진을 자세히 보면 밝은 부분과 어두운 부분을 찾을 수 있는데, 표면을 이루는 암석마다 빛을 반사하는 정도가 다르기 때문입니다. 달의 겉모습은 달을 이루는 물질을 알아보는 하나의 단서가 됩니다.","달의 밝은 부분과 어두운 부분이 찍힌 사진으로 과학자들이 살펴볼 수 있는 것은 무엇일까요?",["표면 암석마다 빛을 반사하는 정도가 달라지는 모습","달의 밝은 부분에서 태양빛이 새로 만들어지는 과정","달 전체에서 빛이 같은 양만큼 반사된다는 사실"],0,"달의 표면은 빛을 반사하는 정도가 서로 다른 암석으로 되어 있습니다. 사진 속 밝기의 차이는 그 물질을 조사할 단서가 됩니다.","표면을 이루는 암석마다 빛을 반사하는 정도가 다르기 때문입니다."],"legacy-fact-1":["우리가 쓰는 달력은 보통 한 해를 365일로 셉니다. 하지만 지구가 태양 주위를 도는 데 걸리는 시간은 약 365일과 6시간입니다. 이 차이가 몇 해 동안 쌓이면 실제 공전과 달력의 날짜가 조금씩 어긋납니다. 그래서 대부분 4년에 한 번 2월에 하루를 더하는 윤년을 두어 차이를 줄입니다. 자연의 움직임을 관찰하고 계산한 결과가 우리 생활 속 달력에 반영된 예입니다.","한 해마다 달력에 포함되지 않는 시간이 약 6시간이라면 4년 동안 얼마나 쌓일까요?",["약 6시간으로, 매해 차이는 다음 해에 사라집니다.","약 12시간으로, 2년 동안의 차이만 쌓입니다.","약 24시간으로, 하루만큼의 차이가 생깁니다."],2,"한 해의 약 6시간이 4번 쌓이면 6×4=24시간, 곧 약 하루입니다. 윤년은 공전과 달력의 차이를 줄이기 위한 방법입니다.","하지만 지구가 태양 주위를 도는 데 걸리는 시간은 약 365일과 6시간입니다."],"legacy-fact-2":["1446년의 훈민정음 해례본은 글자 스물여덟 자를 세상에 알릴 때 만든 책입니다. 세종이 새 글자를 만든 까닭을 설명한 글과 자음자·모음자의 소리, 글자를 사용하는 방법을 풀이한 부분이 있습니다. 오늘날 우리는 이 책을 통해 옛날 사람들이 어떤 글자를 썼는지만이 아니라 글자가 어떻게 사용되도록 만들어졌는지도 연구할 수 있습니다. 집에 있는 책에서 낯선 글자를 읽는 방법을 설명한 부분이 있는지 찾아보세요.","옛날 한글의 글자 모양만 그린 종이보다 훈민정음 해례본이 연구에 더 도움이 될 수 있는 까닭은?",["옛날 글자의 종류를 현대 글자의 개수와 같게 정해 주기 때문입니다.","글자를 만든 뜻과 소리, 사용 방법도 함께 설명되어 있기 때문입니다.","글자의 모양을 봐도 당시 소리와 쓰임은 모두 알 수 있기 때문입니다."],1,"훈민정음 해례본은 글자 모양 외에도 새 글자를 만든 뜻과 소리, 사용 방법에 관한 설명을 담고 있습니다.","세종이 새 글자를 만든 까닭을 설명한 글과 자음자·모음자의 소리, 글자를 사용하는 방법을 풀이한 부분이 있습니다."],"rainbow":["무지개를 찾을 때에는 비가 왔다는 사실만 확인하기보다 햇빛이 어느 쪽에 있는지도 살펴야 합니다. 공기 중에 작은 물방울이 있고 햇빛이 그 물방울을 통과하면 여러 색이 보일 수 있습니다. 무지개는 태양과 반대쪽 하늘에서 관찰됩니다. 그래서 햇빛을 등진 방향의 하늘을 안전하게 바라보면 무지개를 찾는 데 도움이 될 수 있습니다. 태양은 맨눈으로 직접 바라보지 마세요.","비가 그친 뒤 햇빛이 등 뒤에서 비치고 있습니다. 글을 바탕으로 무지개를 찾으려면 어디를 바라보는 것이 좋을까요?",["등 뒤의 태양 쪽이 아니라 앞쪽의 하늘","태양이 있는 방향만 계속 살피기","물방울이 어디에 있는지는 상관없이 땅만 바라보기"],0,"무지개는 관찰자가 태양을 등졌을 때 반대 방향의 하늘에서 보일 수 있습니다. 햇빛과 물방울의 위치를 함께 생각해야 합니다.","무지개는 태양과 반대쪽 하늘에서 관찰됩니다."],"exercise":["몸을 움직이는 활동은 운동 경기에서 누구보다 잘해야만 하는 일이 아닙니다. 어린이가 즐겁게 움직이면 근육과 뼈, 심장과 폐의 건강에 도움이 될 수 있으며, 집중하거나 기억하는 능력에도 좋은 영향을 줄 수 있습니다. 가족과 걷기, 공원에서 놀이하기처럼 생활 속에 활동을 넣는 방법을 찾아보세요. 자신이 좋아하는 움직임을 찾아 꾸준히 실천하는 것이 생활 속 신체활동을 늘리는 한 방법입니다.","달리기 경기에서 꼭 이겨야 운동 효과가 있다고 생각하는 친구에게 어떤 설명이 글의 내용과 가장 잘 맞을까요?",["좋아하는 활동은 재미는 있어도 집중력과 관련이 없습니다.","운동 결과뿐 아니라 꾸준히 즐겁게 몸을 움직이는 활동도 도움이 됩니다.","운동의 효과는 경기 순위로만 비교할 수 있습니다."],1,"신체활동은 경기 순위만 의미하는 것이 아니며, 생활 속에서 꾸준히 움직이는 것도 건강과 집중에 도움이 될 수 있습니다.","가족과 걷기, 공원에서 놀이하기처럼 생활 속에 활동을 넣는 방법을 찾아보세요."]});
const verifyBefore117=isVerifiedReadingSource,evidenceBefore117=readingEvidenceFor;
function originalReading117(q){
 if(q?.readingLong117!==1||q.readingLong109===1||q.readingLong111===1||q.readingLong115===1||![1,2].includes(q.readingTier))return null;
 const row=readingBank16.find(r=>r.id===q.contentId),d=readingExtensions117[q.contentId];if(!row||!d||typeof q.q!=='string')return null;
 const prefix=row.passages[q.readingTier]+'\n\n'+d[0]+'\n';if(!q.q.startsWith(prefix))return null;
 if(q.readingDeep117===1){
  if(q.readingSkill!=='이유·관계 생각하기'||q.readingChoices93===1||q.src!==row.source||q.sourceVerified!==true||![15,16].includes(q.readingBank)||q.q!==prefix+d[1]||q.answer!==d[2][d[3]]||q.ex!==d[4]||!Array.isArray(q.opts)||JSON.stringify(q.opts.slice().sort())!==JSON.stringify(d[2].slice().sort())||!d[0].includes(d[5]))return null;
  return {deep:true,evidence:d[5]}
 }
 const prompt=q.q.slice(prefix.length);if(!prompt||prompt.includes('\n'))return null;
 const {readingLong117,...old}=q;old.q=row.passages[q.readingTier]+'\n'+prompt;
 return verifyBefore117(old)?{old}:null
}
function extendReading117(q,grade,day){
 if(q?.readingLong117===1||q?.readingLong109===1||q?.readingLong111===1||q?.readingLong115===1||grade<2||grade>6||![1,2].includes(q?.readingTier)||!verifyBefore117(q))return q;
 const d=readingExtensions117[q.contentId];if(!d)return q;
 const split=q.q.lastIndexOf('\n');if(split<0)return q;
 if(q.readingSkill==='이유·관계 생각하기'&&Array.isArray(q.opts)){
  const {readingChoices93,...same}=q,k=hash(day+q.contentId+d[1])%d[2].length,opts=d[2].slice(k).concat(d[2].slice(0,k));
  return {...same,q:q.q.slice(0,split)+'\n\n'+d[0]+'\n'+d[1],opts,answer:d[2][d[3]],ex:d[4],readingLong117:1,readingDeep117:1}
 }
 return {...q,q:q.q.slice(0,split)+'\n\n'+d[0]+q.q.slice(split),readingLong117:1}
}
isVerifiedReadingSource=function(q){return q?.readingLong117===1?!!originalReading117(q):verifyBefore117(q)};
readingEvidenceFor=function(q){if(q?.readingLong117!==1)return evidenceBefore117(q);const v=originalReading117(q);return v?(v.deep?v.evidence:evidenceBefore117(v.old)):''};

// Reviewed factual paraphrases, written for the child rather than copied.
const readingProbeRows121=[
 ['thunder',3,'과학·날씨','NOAA — What Causes Lightning and Thunder?','https://www.nesdis.noaa.gov/about/k-12-education/severe-weather/what-causes-lightning-and-thunder',
 ['번개가 치고 나면 천둥소리가 뒤따라올 때가 있습니다. 번개가 지나가는 동안 주변 공기가 매우 뜨거워지고 빠르게 팽창합니다. 그때 만들어진 흔들림이 소리로 전해집니다.',
 '빛은 소리보다 훨씬 빠르게 이동합니다. 그래서 먼 곳에서 번개가 쳐도 빛은 먼저 눈에 들어오고, 천둥소리는 나중에 귀에 도착합니다. 번개와 천둥 사이의 시간이 길다면 상대적으로 먼 곳에서 번개가 쳤다고 생각할 수 있습니다.'],
 ['번개가 지나갈 때 주변 공기에는 어떤 변화가 생기나요?',['뜨거워지고 빠르게 팽창한다','차가워지고 천천히 얼어붙는다','온도는 그대로이고 빛만 사라진다','바람과 상관없이 물로 변한다'],0,'번개가 주변 공기를 빠르게 데우므로 공기가 팽창합니다.'],
 ['번개를 먼저 보는 이유를 나타내는 두 가지 중 더 빠른 것은 무엇인가요?','빛',['빛의 이동','빛의 속도'],'빛이 소리보다 빠르게 이동합니다.'],
 ['두 번개에서 빛과 소리 사이의 시간이 각각 2초, 8초였어요. 다른 조건이 같다면 어떤 판단이 적절할까요?',['8초 걸린 번개가 더 멀리 있을 수 있다','2초 걸린 번개가 반드시 더 강하다','두 번개의 거리는 항상 같다','8초 걸린 번개는 천둥을 만들지 않았다'],0,'빛과 소리의 도착 시간 차이가 길수록 번개가 더 먼 곳에서 쳤다고 추론할 수 있습니다.']],
 ['pollination',3,'과학·생물','Smithsonian Gardens — Pollinator Garden','https://gardens.si.edu/gardens/pollinator-garden/',
 ['많은 꽃식물은 씨를 만들기 위해 꽃가루를 옮기는 과정이 필요합니다. 꽃을 찾아가는 곤충의 몸에 꽃가루가 붙으면 다른 꽃으로 옮겨질 수 있습니다. 바람과 물이 꽃가루를 나르는 식물도 있습니다.',
 '곤충은 꽃에서 먹이를 얻고, 식물은 곤충의 움직임으로 꽃가루를 옮길 기회를 얻습니다. 꽃가루를 옮기는 곤충과 다양한 꽃이 함께 자라는 장소는 이런 관계를 관찰하기 좋습니다.'],
 ['곤충의 몸에 붙어 다른 꽃으로 옮겨질 수 있는 것은 무엇인가요?',['꽃가루','꽃잎 전체','흙 속의 뿌리','내려앉은 빗물'],0,'곤충은 몸에 붙은 꽃가루를 옮길 수 있습니다.'],
 ['꽃가루를 옮기는 동물 이외의 자연 요소 한 가지를 쓰세요.','바람',['물'],'바람 또는 물이 꽃가루를 옮길 수도 있습니다.'],
 ['꽃을 찾아오는 곤충이 줄어드는 장소에서 함께 관찰할 내용은?',['곤충이 옮기는 꽃가루와 식물의 씨 맺는 과정','곤충의 그림자 길이만','꽃의 이름만 바뀌는지','꽃밭에 있는 돌의 크기만'],0,'곤충과 식물의 번식 관계를 확인해야 하는 관찰입니다.']],
 ['hanji',3,'역사·문화·기술','UNESCO — Traditional knowledge and skills associated with hanji','https://ich.unesco.org/en/RL/traditional-knowledge-and-skills-associated-with-the-production-of-hanji-and-related-cultural-practices-in-the-republic-of-korea-02264',
 ['한지는 닥나무 껍질 등 자연에서 얻은 재료로 만드는 우리 전통 종이입니다. 섬유를 풀어 물에서 고르게 퍼지도록 한 뒤 종이를 뜨는 과정에는 여러 기술이 필요합니다. 한지는 글을 쓰거나 물건을 만드는 데 쓰였습니다.',
 '한지를 만드는 기술은 재료가 나는 지역과 오랫동안 종이를 만들어 온 사람들의 경험에 연결되어 있습니다. 만드는 모습을 직접 보고 배우며 재료의 상태를 살피는 방법을 익힐 수 있습니다. 전통 종이는 완성품뿐 아니라 기술을 전하는 과정도 소중합니다.'],
 ['한지의 재료 중 하나로 글에서 언급한 것은?',['닥나무 껍질','소나무 열매','철 조각','바닷가 모래'],0,'닥나무 껍질 등 자연 재료를 사용합니다.'],
 ['한지 공예에서 경험을 이어받는 방법 한 가지는 무엇인가요?','직접 보고 배우기',['보고 배우기','만드는 모습을 보고 배우기','함께 배우기'],'오랜 경험을 가진 사람이 만드는 모습을 보고 실습하며 기술을 익힙니다.'],
 ['전통 한지 공예를 보존하기 위한 활동으로 가장 적절한 것은?',['장인이 만드는 과정을 기록하고 다음 세대가 실습할 기회 제공','완성된 종이의 무게만 기록','같은 색의 보통 종이로 모두 대체','만드는 재료의 이름만 외우기'],0,'전통 기술은 실제 만들고 전하는 과정이 중요합니다.']],
 ['nongak',3,'문화·음악','UNESCO — Nongak, community band music, dance and rituals','https://ich.unesco.org/en/RL/nongak-community-band-music-dance-and-rituals-in-the-republic-of-korea-00717?RL=00717',
 ['농악은 여러 사람이 함께 악기를 연주하고 춤추며 펼치는 우리 전통 공연 예술입니다. 장단과 행렬, 몸짓이 어우러지며 지역에 따라 공연 방식에도 차이가 있습니다. 농악은 공동체의 행사에서도 연주되었습니다.',
 '공연은 연주자뿐 아니라 함께 보고 참여하는 사람들에게도 의미가 있습니다. 마을마다 서로 다른 장단과 놀이가 전해지는 까닭에, 농악을 한 가지 소리나 동작만으로 이해하기는 어렵습니다. 보고 따라 배우는 과정도 전승의 일부입니다.'],
 ['농악의 구성에 해당하는 것은 무엇인가요?',['악기 연주와 춤','조용한 독서와 그림 감상','혼자 하는 실험','종이 재료 손질'],0,'농악은 음악·춤·행렬 등이 어우러지는 공연입니다.'],
 ['농악에서 장단 외에 몸으로 하는 활동 한 가지는?','춤',['춤추기','행렬','행렬하기','몸짓'],'춤이나 행렬, 몸짓을 함께 볼 수 있습니다.'],
 ['두 지역에서 서로 다른 농악 공연을 보았다면 어떻게 판단하는 것이 적절할까요?',['지역에 따른 공연 방식의 차이를 살펴본다','한 공연은 농악이 아니라고 단정한다','장단이 다르면 문화적 가치가 없다고 판단한다','두 공연의 옷 색깔만 비교한다'],0,'농악은 지역에 따라 공연 모습과 특징이 다를 수 있습니다.']],
 ['wind',3,'과학·에너지','U.S. Department of Energy — How Do Wind Turbines Work?','https://www.energy.gov/cmei/systems/how-do-wind-turbines-work',
 ['바람이 풍력 발전기의 날개에 닿으면 날개가 회전할 수 있습니다. 회전하는 부분은 발전기와 연결되어 움직임을 전기로 바꿉니다. 바람의 움직임을 이용해 전기를 얻는 방법을 풍력 발전이라고 합니다.',
 '풍력 발전기는 바람이 잘 부는 곳에서 이용할 수 있습니다. 그러나 바람의 세기는 시간에 따라 달라집니다. 발전량이 언제나 같지 않다는 점을 고려해 다른 전기 공급 방법과 함께 계획하기도 합니다.'],
 ['풍력 발전기에서 회전하는 부분은 무엇인가요?',['날개','발전기 외부의 땅','바닥의 그림자','전기를 쓰는 사람'],0,'바람으로 날개가 회전합니다.'],
 ['움직임을 전기로 바꾸는 장치의 이름은?','발전기',['전기 발전기'],'날개가 돌아 발전기에 연결되면 전기를 만들 수 있습니다.'],
 ['바람이 일정하지 않을 때 전기를 공급할 계획에서 생각할 점은?',['발전량 변화를 고려해 다른 공급 수단도 준비한다','바람이 없어도 언제나 발전량이 같다고 가정한다','날개의 색깔에 따라 공급량을 정한다','전기를 쓰는 사람이 없다고 가정한다'],0,'풍력 발전량이 바람에 따라 달라질 수 있으므로 공급 계획에 반영합니다.']],
 ['historic-map',3,'사회·역사','Library of Congress — Maps From The World Digital Library','https://www.loc.gov/classroom-materials/maps-from-the-world-digital-library/',
 ['옛 지도는 당시 사람들이 세상을 어떻게 바라보고 어떤 정보를 중요하게 여겼는지 살필 수 있는 자료입니다. 어떤 지도는 해안선과 물길을 강조하고, 다른 지도는 철도나 도로, 사람이 모여 사는 곳을 표시할 수 있습니다.',
 '지도를 만든 시대와 목적이 다르면 같은 장소의 모습도 다르게 표현됩니다. 예전 지도와 지금 지도를 비교하면 교통이나 도시 생활이 달라진 모습을 발견할 수 있습니다. 다만 옛 지도에서 빠진 정보가 실제로 존재하지 않았다고 바로 결론 내리면 안 됩니다.'],
 ['지도마다 표시하는 정보가 달라지는 까닭은 무엇인가요?',['만든 시대와 목적이 다르기 때문에','언제나 같은 지도를 복사하기 때문에','지도는 장소의 정보가 필요 없기 때문에','지도에 표시된 길은 모두 사라졌기 때문에'],0,'시대와 목적이 다르면 표현하는 정보가 달라질 수 있습니다.'],
 ['교통의 변화를 확인하는 데 도움이 되는 지도 정보 한 가지를 쓰세요.','철도',['도로','철도 노선','도로망'],'철도나 도로를 비교하면 교통의 변화를 살펴볼 수 있습니다.'],
 ['옛 지도에 철도가 표시되지 않았다면 가장 좋은 다음 행동은?',['지도 제작 목적을 확인하고 다른 시대 자료도 비교한다','그 지역에 철도가 존재한 적이 없다고 결론 낸다','지도가 잘못됐으므로 연구 자료를 모두 버린다','옛 지도와 현대 지도는 비교할 수 없다고 판단한다'],0,'빠진 정보가 곧 존재하지 않았다는 뜻은 아니므로 다른 증거로 확인해야 합니다.']],
 ['water-cycle',3,'과학·환경','USGS — Water cycle','https://www.usgs.gov/water-science-school/water-cycle',
 ['지구의 물은 한 곳에만 머물지 않고 움직입니다. 햇빛의 에너지를 받아 물이 물방울이 아닌 수증기로 바뀔 수 있습니다. 공기 중 수증기가 물방울로 변하는 과정은 응결이며 구름이 생기는 데 관계가 있습니다.',
 '구름에서 비나 눈이 내려 땅과 바다로 돌아온 물은 다시 여러 장소를 이동합니다. 일부는 하천으로 흐르고 일부는 땅 속으로 스며듭니다. 물의 순환은 여러 경로가 연결된 과정이라, 한 가지 고정된 순서만 있는 것은 아닙니다.'],
 ['물방울이 되기 전 공기 중의 물을 무엇이라 하나요?',['수증기','소금','모래','얼음 조각'],0,'물은 수증기 상태로 공기 중에 있을 수 있습니다.'],
 ['공기 중 수증기가 물방울로 변하는 과정 이름은?','응결',['응결 과정'],'응결은 공기 속 수증기가 물방울로 되는 과정입니다.'],
 ['비가 땅에 내렸을 때 물이 모두 강으로 흘러간다고 보기 어려운 이유는?',['일부는 땅속으로 스며들거나 다른 경로로 이동할 수 있기 때문이다','물이 내리자마자 모두 사라지기 때문이다','공기가 없어지기 때문이다','모든 빗물이 얼어붙기 때문이다'],0,'물은 지표의 흐름, 땅속 침투 등 여러 경로로 이동할 수 있습니다.']],
 ['seismograph',4,'과학·지구','USGS — Seismographs - Keeping Track of Earthquakes','https://www.usgs.gov/programs/earthquake-hazards/seismographs-keeping-track-earthquakes',
 ['땅이 흔들릴 때 지진계는 땅과 함께 움직이는 부분과 상대적으로 움직임을 덜 보이는 부분 사이의 차이를 이용해 흔들림을 기록합니다. 이런 기록을 살펴보면 지진 때문에 퍼져 나간 파동의 움직임을 알아볼 수 있습니다.',
 '서로 다른 장소에 있는 지진계에 파동이 도착하는 시각은 다를 수 있습니다. 연구자는 여러 곳에서 얻은 기록을 비교해 지진이 일어난 위치와 흔들림의 특징에 대한 정보를 얻습니다. 기록 하나만 보고 알 수 있는 내용에는 한계가 있으므로 여러 증거를 함께 살핍니다.'],
 ['지진계가 기록하는 핵심 현상은?',['땅의 흔들림','공기의 습도','바다의 염분','지표의 색'],0,'지진계는 지진으로 발생한 땅의 흔들림을 기록합니다.'],
 ['지진이 일어난 위치를 알아보기 위해 서로 비교하는 자료는?','지진계 기록',['지진 기록','흔들림 기록','여러 지진계 기록'],'서로 다른 장소의 지진계 기록을 비교할 수 있습니다.'],
 ['한 장소의 지진계 기록만으로 위치를 단정하기 어렵다면 다음 방법으로 적절한 것은?',['여러 장소의 기록을 모아 도착 시각 차이를 비교한다','기록한 종이의 크기만 비교한다','같은 기록을 복사해 장소가 다른 것처럼 사용한다','가장 큰 소리를 들은 사람의 말만 믿는다'],0,'공간적으로 다른 위치에서 관찰한 기록이 추가 증거가 됩니다.']],
 ['compost',4,'과학·환경','US EPA — Composting At Home','https://www.epa.gov/recycle/composting-home',
 ['과일 껍질, 채소 찌꺼기, 마른 잎처럼 적절한 유기물을 퇴비로 바꿀 수 있습니다. 미생물 등이 유기물을 분해하는 동안 공기와 물이 필요합니다. 재료와 수분, 공기 조건이 조화를 이루도록 관리하면 흙에 보탤 수 있는 퇴비가 만들어집니다.',
 '마른 잎과 과일 찌꺼기는 서로 성질이 다른 재료입니다. 퇴비를 만드는 더미가 너무 젖거나 말라 있으면 분해 조건을 살펴야 합니다. 섞거나 상태를 조절하는 것은 필요한 환경을 갖추기 위한 것이지, 재료의 모양을 예쁘게 만들기 위한 일이 아닙니다.'],
 ['유기물을 분해하는 과정에서 필요한 조건은?',['알맞은 수분과 공기','빛을 계속 차단하는 것만','재료를 모두 얼리는 것','모든 재료를 같은 색으로 칠하는 것'],0,'분해에 물과 공기가 필요합니다.'],
 ['재료의 상태를 조절할 때 관찰하는 조건 한 가지를 쓰세요.','수분',['공기','물의 양','습기','공기 순환'],'수분이나 공기의 순환을 확인해 분해가 이루어지는 환경을 관리합니다.'],
 ['퇴비 더미가 지나치게 젖고 공기가 잘 통하지 않는다면 적절한 판단은?',['분해에 필요한 수분과 공기 상태를 점검한다','시간을 멈추기 위해 얼음을 계속 넣는다','퇴비가 되는지와 상관없이 모든 재료를 더 담는다','색이 진하면 퇴비 완성이라고 단정한다'],0,'분해 조건을 갖추는 것이 중요하므로 수분과 공기 상태를 확인해야 합니다.']],
 ['webb-infrared',4,'과학·우주','NASA — Webb FAQs','https://science.nasa.gov/mission/webb/faqs-full/',
 ['우주에는 우리의 눈으로 볼 수 있는 빛뿐 아니라 눈에 보이지 않는 종류의 빛도 있습니다. 제임스 웹 우주망원경은 적외선이라는 빛을 탐지하도록 만들어졌습니다. 적외선 중 일부는 작은 먼지 입자의 영향을 가시광선보다 적게 받습니다.',
 '별이 만들어지는 지역이 먼지구름에 가려져 있으면 눈에 보이는 빛만으로 내부를 알기 어려울 수 있습니다. 적외선 관측은 가려진 천체를 연구할 수 있는 또 다른 방법을 제공합니다. 모든 먼지구름을 완전히 볼 수 있다는 뜻은 아니므로 관측한 빛의 특성과 한계를 함께 고려합니다.'],
 ['제임스 웹 우주망원경이 주로 탐지하도록 만든 빛은?',['적외선','사람 눈으로 보는 빛만','음파','지진파'],0,'제임스 웹 우주망원경은 적외선을 탐지합니다.'],
 ['별을 가릴 수 있는 물질이 모여 있는 것을 글에서 무엇이라 했나요?','먼지구름',['먼지 구름','우주 먼지'],'먼지구름이 천체에서 오는 빛을 가릴 수 있습니다.'],
 ['가시광선 관측에서 보이지 않는 별의 영역도 연구하려는 이유 있는 선택은?',['적외선처럼 성질이 다른 빛을 탐지한다','그 영역은 별이 없다고 바로 결론 낸다','망원경 겉면의 모양을 바꾼다','이미지를 확대하면 항상 모든 먼지가 투명해진다고 가정한다'],0,'적외선은 먼지 입자의 영향을 상대적으로 덜 받는 영역이 있어 다른 정보를 얻을 수 있습니다.']],
 ['plant-water',4,'과학·생물·환경','USGS — Evapotranspiration and the Water Cycle','https://www.usgs.gov/water-science-school/science/evapotranspiration-and-water-cycle',
 ['식물은 뿌리로 물을 얻어 줄기와 잎 등으로 운반합니다. 잎을 통해 물이 수증기 형태로 공기 중으로 빠져나가는 과정은 증산입니다. 이는 흙이나 물 표면에서 물이 증발하는 과정과 더불어 대기로 물이 이동하는 경로입니다.',
 '공기의 온도나 토양의 물 상태 등 환경은 물이 이동하는 과정에 영향을 줄 수 있습니다. 같은 양의 물을 준 두 화분도 환경이 다르면 물이 줄어드는 모습이 다를 수 있습니다. 이를 비교하려면 물을 준 양 외에 햇빛, 식물의 크기, 흙의 상태 같은 조건도 살펴야 합니다.'],
 ['식물이 잎을 통해 물을 수증기로 내보내는 과정을 무엇이라 하나요?',['증산','응고','침전','발광'],0,'식물에서 물이 수증기로 빠져나가는 과정은 증산입니다.'],
 ['식물이 물을 얻는 기관은 무엇인가요?','뿌리',['식물의 뿌리'],'뿌리는 식물이 물을 얻는 주요 기관입니다.'],
 ['햇빛의 영향을 알아보려 두 화분을 비교할 때 적절한 방법은?',['햇빛 조건만 다르게 하고 물의 양과 식물 크기 등은 가능한 같게 한다','햇빛뿐 아니라 화분 크기와 물의 양도 모두 바꾼다','물의 양이 다르더라도 결과만 비교한다','화분 이름표만 보고 판단한다'],0,'다른 조건을 가능한 같게 하면 햇빛에 따른 차이를 더 잘 판단할 수 있습니다.']],
 ['historical-photo',4,'역사·정보 읽기','Library of Congress — Getting Started with Primary Sources','https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/',
 ['역사 연구에서는 그 시대에 작성된 편지, 사진, 물건처럼 당시의 자료를 일차 자료라고 부릅니다. 이런 자료는 사람들이 무엇을 기록했는지 보여 주지만, 과거의 모든 모습을 담고 있는 것은 아닙니다. 사진을 찍은 사람의 목적이나 장소에 따라 기록된 모습이 달라질 수 있습니다.',
 '한 장의 사진에서 보이는 사실을 먼저 적고, 그 사실로부터 추론한 내용을 따로 구분해 적어 보는 방법이 있습니다. 다른 시각이나 장소에서 남겨진 자료도 함께 비교하면 더 근거 있는 역사 설명을 만들 수 있습니다. 자료가 보여 주지 않는 내용은 새 증거가 필요합니다.'],
 ['일차 자료에 해당하는 것은?',['그 시대에 찍힌 사진','오랜 시간이 지난 뒤 작성한 추측만','그림과 무관한 숫자표','사진의 파일명만 바꾼 복사본'],0,'당시 직접 만들어진 사진은 일차 자료의 하나입니다.'],
 ['사진을 누가 왜 만들었는지 살필 때 글에서 말한 중요한 것은 무엇인가요?','목적',['기록 목적','촬영 목적','만든 목적'],'만든 사람의 의도와 목적을 함께 살펴야 자료를 해석할 수 있습니다.'],
 ['한 사진에 사람이 보이지 않는다는 이유로 그 지역에 아무도 살지 않았다고 결론 내린 친구에게 제안할 방법은?',['사진의 장소·시각·목적을 살피고 다른 자료를 확인한다','사진 한 장만 다시 보며 결론을 확정한다','보이지 않는 사람을 사진에 그려 넣는다','사진에 나타난 정보는 모두 쓸 수 없다고 여긴다'],0,'사진 한 장은 과거의 일부만 기록하므로 다른 증거와 함께 판단해야 합니다.']],
 ['groundwater-flow',4,'과학·지리','USGS — Groundwater Flow and the Water Cycle','https://www.usgs.gov/water-science-school/science/groundwater-flow-and-water-cycle',
 ['비의 일부는 땅 표면에서 흐르는 대신 흙과 암석 사이 공간으로 스며듭니다. 땅 아래 물은 빈 물통에 담긴 물처럼 한 곳에 정지해 있는 것이 아니라, 압력과 중력의 영향으로 이동할 수 있습니다. 이동하는 속도는 흙이나 암석의 종류 등 조건에 따라 다릅니다.',
 '지하에서 움직인 물이 샘이나 하천으로 다시 나오는 경우도 있습니다. 겉으로 보이는 하천만 보고 물의 이동 경로를 파악하면 땅 아래에서 이어지는 과정이 빠질 수 있습니다. 물을 연구할 때는 지표와 지하가 연결되어 있을 가능성을 함께 살핍니다.'],
 ['땅속 물의 이동에 영향을 주는 요소는?',['중력과 압력','별의 색만','나무의 이름만','돌의 이름을 붙인 순서'],0,'땅속 물은 중력과 압력 등의 영향을 받아 이동합니다.'],
 ['땅속 물이 지표로 다시 나오는 곳 한 가지는?','샘',['하천','강','샘물'],'지하수는 샘이나 하천으로 다시 나올 수 있습니다.'],
 ['비가 그친 뒤에도 하천으로 물이 들어오는 모습을 설명할 수 있는 과정은?',['땅속에서 이동한 물이 하천으로 다시 나오는 과정','모든 하천수가 즉시 얼어붙는 과정','물의 이동이 비가 그치면 항상 멈추는 과정','하천이 땅에 스며드는 모든 물을 차단하는 과정'],0,'지하수 이동과 지표로의 배출은 비가 그친 뒤에도 하천의 흐름에 관계할 수 있습니다.']],
["uigwe-record", 5, "역사·기록문화", "국립중앙박물관 — 의궤 소개", "https://www.museum.go.kr/uigwe/intro/intro?introType=1_1&lang=en", ["조선 시대와 대한제국에는 나라의 중요한 의식이 어떻게 준비되고 진행되었는지 자세히 정리한 의궤라는 기록이 있었습니다. 의궤는 글뿐 아니라 그림도 담아 여러 참가자가 서는 순서, 의식에 필요한 물건, 건축물의 모습 같은 정보를 남겼습니다. 왕실의 혼례나 행차처럼 참여하는 사람이 많은 행사에는 이러한 기록이 특히 상세하게 작성되었습니다.", "이 기록은 이미 열렸던 행사를 이해하는 자료이면서 비슷한 의식을 준비할 때 참고할 기준이기도 했습니다. 오늘날 연구자는 그림과 글을 함께 살펴 당시 사람의 역할, 물건의 배치, 행사의 절차를 알아봅니다. 다만 기록이 모든 시민의 일상을 보여 주는 것은 아니므로 다른 종류의 자료도 함께 읽을 필요가 있습니다."], ["의궤에서 함께 확인할 수 있는 정보로 가장 적절한 것은?", ["행차 순서와 의식에 필요한 물건", "모든 마을 주민의 하루 일과와 생일", "왕실 행사에 참여한 사람의 미래 계획", "조선 전체 지역의 매일 기온과 강수량"], 0, "글과 그림에 의식의 절차와 물건을 남겼습니다."], ["의궤의 두 가지 표현 방식 중 글 이외의 방식은?", "그림", ["삽화", "그림 자료"], "의궤는 글과 그림을 함께 활용했습니다."], ["같은 왕실 의식을 다시 준비하는 사람에게 의궤가 도움이 되는 이유는?", ["기존 행사의 절차와 배치를 참고할 수 있어서", "당시 의식에 쓰였던 물건을 그대로 구할 수 있어서", "기록에 없는 모든 의식까지 완전히 알 수 있어서", "행사를 준비할 필요가 없어지기 때문에"], 0, "의궤는 앞선 행사의 절차와 규범을 남겨 참고할 수 있게 했습니다."]],
["truss-bridge", 5, "기술·구조", "Smithsonian — Warren truss bridge", "https://www.si.edu/object/photo-men-standing-warren-truss-bridge%3Anmah_849502", ["다리가 무거운 하중을 받을 때에는 바닥뿐 아니라 여러 구조물이 힘을 나누어 버팁니다. 트러스는 막대나 보를 서로 연결해 힘을 여러 부분으로 전달하는 구조입니다. 워런 트러스는 삼각형이 이어지는 모양을 특징으로 하며, 과거 철도 다리에도 널리 활용되었습니다.", "삼각형은 세 변의 길이가 고정되면 모양이 쉽게 바뀌지 않습니다. 따라서 적절하게 연결된 삼각형 구조는 재료를 효율적으로 쓰면서 하중을 지지하는 데 유리할 수 있습니다. 그렇지만 다리의 안전은 모양만으로 정해지지 않으므로 재료, 연결 부분, 받침과 실제 하중도 함께 살펴야 합니다."], ["워런 트러스에 반복적으로 나타나는 기본 모양은?", ["삼각형", "원형", "반원형", "정오각형"], 0, "워런 트러스는 삼각형을 이어 만든 구조가 특징입니다."], ["다리가 받는 무게와 힘을 나타내는 말은?", "하중", ["무게", "받는 힘"], "하중은 구조물에 작용하는 무게나 힘입니다."], ["같은 재료로 만든 두 모형의 하중 지지 능력을 비교하려면?", ["연결과 받침 조건을 같게 하고 같은 방식으로 하중을 늘린다", "한 모형에만 더 튼튼한 재료를 사용한다", "받침 간격을 다르게 하고 적은 하중부터 비교하지 않는다", "모형의 이름만 바꾸고 결과를 예상한다"], 0, "구조 차이의 영향을 알려면 다른 조건을 가능한 한 같게 해야 합니다."]],
["hydro-flow", 5, "과학·에너지", "미국 에너지부 — How Hydropower Works", "https://www.energy.gov/cmei/water/how-hydropower-works", ["물이 높은 곳에서 낮은 곳으로 흐를 때 그 움직임을 전기 생산에 이용할 수 있습니다. 수력 발전 시설에서는 흐르는 물로 터빈을 돌리고, 터빈과 연결된 발전기가 회전하면서 전기를 만듭니다. 물을 높은 곳에 저장하는 방식뿐 아니라 강의 흐름을 이용하는 방식도 있습니다.", "발전량은 물이 얼마나 흐르는지, 물이 떨어지는 높이는 어느 정도인지 등의 영향을 받습니다. 비가 적게 오거나 물 사용 조건이 바뀌면 발전에 쓸 수 있는 물도 달라질 수 있습니다. 강을 이용하는 시설은 전기 생산뿐 아니라 하천 생태와 물을 이용하는 사람들의 필요도 함께 고려해야 합니다."], ["수력 발전에서 흐르는 물이 직접 돌리는 장치는?", ["터빈", "송전선", "전기 계량기", "축전지"], 0, "물의 흐름을 이용해 터빈을 회전시킵니다."], ["터빈과 연결되어 전기를 만드는 장치는?", "발전기", ["전기 발전기"], "발전기가 회전 운동을 전기 에너지로 바꿉니다."], ["비가 적어 발전에 이용할 물이 크게 줄었다면 예상할 수 있는 변화는?", ["다른 조건이 같을 때 발전량이 줄어들 수 있다", "같은 높이에서 물이 적을수록 발전량이 반드시 늘어난다", "물의 양은 발전량과 전혀 관계가 없다", "발전기의 작동만으로 새 물이 생긴다"], 0, "같은 시설에서 이용 가능한 유량이 줄면 발전량도 영향을 받을 수 있습니다."]],
["weather-climate", 6, "과학·자료해석", "NOAA — Climate and Weather", "https://www.noaa.gov/explainers/what-s-difference-between-climate-and-weather", ["날씨는 오늘 내리는 비나 이번 주의 기온처럼 짧은 기간 동안 나타나는 대기의 상태를 말합니다. 기후는 한 지역에서 오랫동안 관측한 날씨의 특징으로, 과학자들은 보통 여러 해에 걸친 기온과 강수량 등의 자료를 살핍니다. 30년 동안의 관측값을 평균한 자료는 특정 시점의 날씨를 비교할 기준으로 활용되기도 합니다.", "예를 들어 하루 동안 매우 추웠다는 관측은 그날의 날씨를 설명하지만, 그것만으로 지역의 기후가 변하는 방향을 정할 수는 없습니다. 여러 해의 같은 계절 자료와 변동 범위까지 비교하면 흩어진 날씨 기록 속에서 긴 흐름을 알아볼 수 있습니다. 평균은 유용하지만 극단적인 값이나 해마다의 차이도 함께 살피면 더 충분한 설명을 얻을 수 있습니다."], ["기후를 연구할 때 글에서 권한 자료는?", ["여러 해 동안 같은 지역에서 관측한 기온과 강수량", "오늘 오후 한 번 촬영한 구름 사진", "한 번 내린 눈의 깊이만 기록한 수치", "한 사람의 체감 날씨만 기록한 일기"], 0, "기후는 긴 기간의 날씨 특징을 뜻하므로 여러 해 자료가 필요합니다."], ["짧은 기간에 나타나는 대기의 상태를 무엇이라고 하나요?", "날씨", ["기상"], "날씨는 특정 시점이나 짧은 기간의 대기 상태입니다."], ["한 해의 겨울이 유난히 춥다는 이유로 긴 기간 기후 변화를 단정할 수 없는 까닭은?", ["짧은 변동과 장기간 흐름을 구별해야 하기 때문이다", "기후에는 기온 자료가 필요하지 않기 때문이다", "겨울의 날씨는 기록할 수 없기 때문이다", "긴 기간의 평균에는 계절 차이가 전혀 없기 때문이다"], 0, "한 해는 장기 자료의 일부일 뿐입니다."]],
["aurora-particles", 6, "과학·우주", "NASA — Auroras", "https://science.nasa.gov/sun/auroras/", ["오로라는 밤하늘에 빛의 띠나 커튼처럼 펼쳐지는 현상입니다. 태양에서 나온 전하를 띤 입자와 지구의 자기 환경이 상호 작용하면서 일부 입자가 극지방 쪽으로 이동할 수 있습니다. 이 입자들이 지구 상층 대기의 원자나 분자에 에너지를 전달하면 빛이 나며, 빛의 색은 대기의 구성 성분과 여러 조건에 따라 달라집니다.", "오로라는 단순히 지표의 조명이 구름에 반사되어 나타나는 빛이 아닙니다. 과학자들은 위성과 지상 관측 장치로 태양 활동, 지구 자기장의 변화, 대기에서 나타나는 빛을 함께 살펴봅니다. 서로 다른 장소와 장치의 자료를 비교하면 눈에 보이는 아름다운 현상 뒤에 있는 우주 환경의 변화를 연구할 수 있습니다."], ["오로라가 발생하는 과정에서 빛을 내는 곳은?", ["지구 상층 대기의 원자나 분자", "태양 표면만", "지표의 가로등", "달 표면의 돌"], 0, "입자가 상층 대기의 원자나 분자에 에너지를 전달하면 빛이 납니다."], ["입자가 극지방 쪽으로 움직이는 과정과 관련된 지구의 환경은?", "자기장", ["자기 환경", "지구 자기장"], "지구의 자기 환경은 전하를 띤 입자의 움직임과 관계가 있습니다."], ["오로라의 밝기가 변한 이유를 연구하려면 무엇을 함께 확인할까요?", ["태양 활동과 자기장 변화, 대기에서 관측한 빛", "가로등 설치 수와 도로의 길이", "낮 동안의 지표 그림자 길이만", "밤하늘을 본 사람의 수만"], 0, "태양에서 지구에 이르는 여러 단계의 자료를 비교해야 합니다."]],
["ocean-acid", 6, "과학·환경", "NOAA — Ocean Acidification", "https://oceanservice.noaa.gov/facts/acidification.html", ["공기 중의 이산화 탄소 가운데 일부는 바닷물에 녹습니다. 녹은 이산화 탄소가 물속에서 여러 화학 반응을 일으키면 수소 이온이 늘고, 물의 산성 정도를 나타내는 pH는 낮아질 수 있습니다. 이산화 탄소를 흡수하면서 바닷물의 pH가 장기간 낮아지는 현상을 해양 산성화라고 합니다.", "이 과정에는 조개나 산호가 껍데기와 골격을 만드는 데 필요한 탄산 이온이 줄어드는 변화도 함께 나타날 수 있습니다. 따라서 해양 산성화는 바닷물의 온도 변화와 구별해서 살펴야 하며 생물에게 미치는 영향도 종류마다 다를 수 있습니다. 연구자는 바닷물의 pH와 화학 성분, 생물의 성장 자료를 함께 비교합니다."], ["해양 산성화와 함께 나타날 수 있는 바닷물의 변화는?", ["pH가 낮아진다", "pH가 반드시 높아진다", "모든 바닷물이 즉시 증발한다", "산소의 양만 변하고 화학 성분은 그대로다"], 0, "물속에서 일어나는 반응으로 수소 이온이 늘면 pH가 낮아질 수 있습니다."], ["조개 껍데기와 산호 골격을 만드는 데 관계하는 이온은?", "탄산 이온", ["탄산이온"], "탄산 이온이 줄면 껍데기나 골격 형성이 어려워질 수 있습니다."], ["두 수조의 pH만 다르게 유지하며 조개 성장을 비교하는 까닭은?", ["다른 조건의 영향과 pH의 영향을 구분하기 위해", "조개가 pH를 스스로 정할 수 있기 때문에", "바닷물 온도만 비교하면 항상 충분하기 때문에", "조개의 길이는 물속 화학 성분과 무관하기 때문에"], 0, "다른 조건을 통제하면 비교 대상이 결과에 미치는 영향을 더 잘 알아볼 수 있습니다."]],
["tectonic-boundary", 6, "과학·지구", "USGS — The Science of Earthquakes", "https://www.usgs.gov/programs/earthquake-hazards/science-earthquakes", ["지구의 겉부분은 여러 개의 거대한 판으로 나뉘어 있으며, 판은 매우 느린 속도로 움직입니다. 서로 만나는 판의 경계에는 끊어진 암석이 맞닿은 단층이 많이 있습니다. 암석이 움직이려 할 때 마찰 때문에 한동안 걸려 있으면 힘이 쌓일 수 있고, 갑자기 미끄러지며 그동안 쌓인 에너지가 파동으로 전달될 수 있습니다.", "지표의 흔들림은 이 에너지의 이동과 관련 있습니다. 많은 지진이 판 경계에서 발생하지만 판 내부의 오래된 단층 등에서도 지진이 일어날 수 있습니다. 또한 지진의 규모가 같더라도 관측 장소와 지반의 종류가 다르면 느끼는 흔들림은 달라질 수 있어 연구자들은 여러 지역의 관측 자료를 비교합니다."], ["판이 움직이는 동안 단층에 힘이 쌓일 수 있는 이유는?", ["암석의 마찰로 움직임이 한동안 막힐 수 있어서", "판이 항상 같은 속도로 자유롭게 통과해서", "지진파가 지구 밖에서만 이동해서", "판의 경계에는 암석이 없어서"], 0, "마찰 때문에 이동이 막히면 힘이 축적될 수 있습니다."], ["암석이 끊어져 서로 맞닿고 움직일 수 있는 곳을 무엇이라고 하나요?", "단층", ["암석 단층"], "단층은 암석이 갈라져 상대적으로 움직일 수 있는 부분입니다."], ["판 경계에서 먼 곳에서 발생한 지진도 연구할 필요가 있는 이유는?", ["판 내부의 단층에서도 지진이 일어날 수 있기 때문이다", "판 안쪽에서는 지진파가 관측되지 않기 때문이다", "지진은 판 경계에서만 일어난다고 글에서 설명하기 때문이다", "모든 지진은 지표가 아닌 우주에서 시작하기 때문이다"], 0, "판의 내부에서도 지진이 발생할 수 있습니다."]],
["price-basket", 6, "경제·생활", "미국 노동통계국 — Consumer Price Index FAQ", "https://www.bls.gov/cpi/questions-and-answers.htm", ["물가가 변하는 흐름을 알아보기 위해 통계기관은 사람들이 소비하는 여러 상품과 서비스의 가격 변화를 조사합니다. 소비자 물가지수는 이러한 품목을 대표적으로 묶어, 시간이 지나면서 가격이 평균적으로 얼마나 움직였는지 나타내는 지표입니다. 모든 사람이 같은 물건을 사는 것은 아니므로 개인의 실제 생활비 변화와 지수가 정확히 일치하지 않을 수 있습니다.", "가령 한 가족은 식료품에 더 많은 돈을 쓰고 다른 가족은 교통과 주거에 더 큰 비중을 둘 수 있습니다. 식료품과 교통 요금이 다른 방향으로 움직인다면 두 가족이 느끼는 부담의 변화도 서로 다를 수 있습니다. 용돈의 액수가 같더라도 자주 사는 품목의 가격이 오르면 살 수 있는 양이 줄어들 수 있습니다."], ["소비자 물가지수가 나타내려는 것은?", ["대표 상품과 서비스 가격의 평균적 변화", "전 국민의 용돈 액수", "한 회사의 주식 수량", "모든 가정의 정확한 지출 액수"], 0, "소비자 물가지수는 여러 품목의 가격 변화를 요약한 지표입니다."], ["용돈 액수가 같아도 자주 사는 품목 가격이 오르면 살 수 있는 양은 어떻게 되나요?", "줄어든다", ["감소한다", "줄어듭니다", "적어진다"], "같은 금액으로 살 수 있는 양이 적어질 수 있습니다."], ["두 가족이 물가를 다르게 느낄 수 있는 이유는?", ["자주 사는 품목과 지출 비중이 서로 다르기 때문이다", "물가지수는 한 가정만 조사하기 때문이다", "소비하는 품목의 가격은 항상 같이 오르기 때문이다", "가족마다 돈의 숫자 표기가 다르기 때문이다"], 0, "가족마다 소비 항목과 지출 비율이 다릅니다."]],
["soil-erosion", 5, "과학·토양", "미국 농무부 NRCS — Understanding Soil Risks and Hazards", "https://www.nrcs.usda.gov/sites/default/files/2022-10/soil-risks-and-hazards.pdf", ["비가 빗방울로 땅에 떨어지고 물이 경사진 땅을 흘러내릴 때 흙의 작은 입자가 떨어져 나올 수 있습니다. 흙이 물이나 바람에 의해 이동하는 현상을 토양 침식이라고 합니다. 식물이 자라는 데 중요한 유기물과 영양분이 많은 표면 흙이 빠르게 사라지면 땅의 생산성이 낮아질 수 있습니다.", "토양 침식의 정도는 비의 양과 세기, 경사, 흙의 성질, 땅을 덮은 식물 등 여러 조건에 영향을 받습니다. 식물로 덮인 흙과 맨흙에 같은 양의 물을 부어 흘러나오는 물을 비교해 볼 수 있습니다. 흙탕물의 차이를 기록하면 식물 덮개와 흙의 이동 관계를 생각해 볼 수 있습니다."], ["토양 침식이 일어날 때 이동하는 것은?", ["흙의 입자", "땅의 위치 전체", "식물의 이름", "빗물의 온도"], 0, "침식은 표면의 흙 입자가 떨어져 이동하는 현상입니다."], ["식물을 키우는 데 중요한 표면 흙의 성분 한 가지는?", "영양분", ["유기물"], "표층에는 영양분과 유기물이 많이 포함될 수 있습니다."], ["맨흙과 식물로 덮인 흙을 비교할 때 물의 양과 경사를 같게 하는 이유는?", ["식물 덮개의 차이에 따른 흙 이동을 비교하기 위해", "두 흙의 종류를 서로 바꾸기 위해", "비의 양이 아무 영향이 없음을 가정하기 위해", "흘러나온 물의 양을 무조건 같게 하기 위해"], 0, "비교 실험에서는 알아보려는 조건 외의 변수를 통제합니다."]],
["surface-tension", 5, "과학·물질", "USGS — Surface Tension and Water", "https://www.usgs.gov/water-science-school/science/surface-tension-and-water", ["물방울이 둥근 모양을 띠거나 소금쟁이가 물 위에서 움직이는 모습은 물 표면의 성질과 관계가 있습니다. 물 분자는 서로 잡아당기는 힘을 갖고 있으며 물 표면에서는 물 안쪽으로 잡아당기는 효과가 나타납니다. 물의 표면이 쉽게 늘어나거나 깨지지 않으려는 이러한 성질을 표면 장력이라고 부릅니다.", "소금쟁이는 물에 잘 젖지 않는 긴 다리로 몸의 무게를 넓게 분산하여 물 표면을 이용해 이동합니다. 밀도가 물보다 큰 물체도 작고 가벼우며 물 표면을 깨뜨리지 않도록 조심히 올리면 잠시 떠 있을 수 있습니다. 물이 물체를 언제나 뜨게 하는 것은 아니므로 물체의 크기, 모양, 표면이 젖는 정도를 함께 고려해야 합니다."], ["물 표면이 늘어나거나 깨지지 않으려는 성질은?", ["표면 장력", "증발", "용해", "열팽창"], 0, "표면 장력은 물 분자의 끌어당기는 성질과 관련됩니다."], ["소금쟁이가 몸의 무게를 나누어 지탱하는 신체 부분은?", "다리", ["긴 다리"], "긴 다리를 이용해 무게를 여러 곳에 분산합니다."], ["작은 클립이 물에 뜬 것을 보고 할 수 있는 적절한 설명은?", ["물 표면이 깨지지 않고 장력이 클립을 지탱할 수 있다", "클립이 뜨면 모든 금속의 밀도가 물보다 작다", "물 위에 놓인 모든 금속은 항상 뜬다", "클립에 물이 전혀 닿지 않는다"], 0, "작은 물체는 물보다 밀도가 크더라도 표면 장력의 도움을 받을 수 있습니다."]],
["tide-range", 5, "과학·지리", "NOAA — What are tides?", "https://oceanservice.noaa.gov/facts/tides.html", ["바닷가에서는 시간에 따라 물 높이가 달라지는 모습을 볼 수 있습니다. 달과 태양의 인력이 바닷물에 영향을 주면서 오랜 주기의 물결이 바다를 지나고, 해안에서 물 높이가 규칙적으로 오르내립니다. 물이 높아지는 때를 밀물과 관련지어 이해하고, 높은 상태와 낮은 상태의 차이를 조차라고 부릅니다.", "실제로 해안에서 가장 높은 물 높이를 관측하는 시각은 위치와 바다의 모양, 물결이 이동하는 과정에 따라 다를 수 있습니다. 따라서 달이 머리 위에 있을 때 언제나 만조라고 가정하는 것은 적절하지 않습니다. 해안 관측 자료는 지역별 물 높이의 변화와 시각을 파악하는 데 도움이 됩니다."], ["조차가 뜻하는 것은?", ["높은 물 높이와 낮은 물 높이의 차이", "두 해안 사이의 거리", "하루 동안의 평균 기온", "파도 한 개의 이동 시간"], 0, "조차는 만조와 간조의 물 높이 차이입니다."], ["달과 함께 조석에 영향을 주는 천체는?", "태양", ["해"], "달과 태양의 인력이 조석에 영향을 줍니다."], ["다른 지역의 만조 시간이 같지 않을 수 있는 이유는?", ["해안 모양과 물결이 이동하는 과정이 다를 수 있어서", "모든 바다는 서로 연결되어 있지 않아서", "달이 지역마다 다른 날 생기기 때문에", "해안의 높이 자료를 비교할 수 없기 때문에"], 0, "지역별 지형과 조석파의 이동 과정에 차이가 있습니다."]],
["book-preservation", 5, "문학·책의 관리", "미국 의회도서관 — Preserving Your Books: Storing", "https://guides.loc.gov/preserving-your-books/storing", ["도서관은 오래된 책을 여러 세대가 읽을 수 있도록 보관 상태를 세심하게 관리합니다. 책의 종이와 제본 재료는 오랜 시간이 지나면서 약해질 수 있고, 뜨거운 온도나 많은 습기, 강한 빛은 손상의 위험을 높입니다. 그래서 책을 보관하는 장소는 온도와 습도가 크게 오르내리지 않고 깨끗한 곳이 좋습니다.", "책이 책장 한쪽으로 심하게 기울어져 있으면 다른 책과 제본 부분에 부담을 줄 수 있습니다. 강한 햇빛을 막고 먼지가 쌓이지 않게 하며, 약해진 책에는 알맞은 지지대나 보관 상자를 사용하는 것도 예방 방법입니다. 손상된 뒤에 되돌리기 어려운 변화가 있기 때문에, 도서관은 수리뿐 아니라 손상이 일어나지 않게 하는 방법을 중요하게 생각합니다."], ["책 보관 환경 가운데 손상 위험을 높이는 조건은?", ["많은 습기와 강한 빛", "안정된 온도와 깨끗한 선반", "그늘에서 책의 상태를 살피는 일", "책을 바르게 세워 지지하는 일"], 0, "높은 습도와 강한 빛은 책의 손상 위험을 높입니다."], ["책을 보호하는 데 사용하는 받침을 글에서는 무엇이라고 했나요?", "지지대", ["받침", "받침대", "보관 상자"], "약해진 책에는 지지대나 보관 상자를 활용할 수 있습니다."], ["창가에서 책을 오랫동안 보관하는 대신 다른 장소를 선택하는 이유는?", ["강한 햇빛에 오래 노출되는 것을 줄이기 위해", "책의 글자가 보이지 않게 만들기 위해", "책이 먼지와 습기를 더 흡수하게 하려고", "책장에 꽂힌 다른 책을 늘리려고"], 0, "강한 빛을 피하는 것은 예방적 보존 방법입니다."]],
["gps-location", 6, "기술·생활", "GPS.gov — How GPS Works", "https://www.gps.gov/gps", ["지도를 보는 스마트폰이나 자동차의 길 안내 기기는 현재 위치를 알아내는 데 위성 신호를 활용할 수 있습니다. GPS 위성은 자신의 위치와 시각에 관한 정보를 전파로 보내고, 수신기는 여러 위성이 보낸 신호를 받습니다. 서로 다른 위치의 위성에서 온 신호를 이용하면 지구 위에서 수신기의 위치와 시각을 계산할 수 있습니다.", "실제 기기에서 보이는 위치가 언제나 완벽하게 정확한 것은 아닙니다. 신호를 받기 어려운 환경이나 수신기의 조건 때문에 위치에 오차가 생길 수 있습니다. 따라서 지도에서 나온 위치는 주변 도로와 건물, 다른 정보와 비교하며 활용할 수 있고, 여러 정보를 함께 확인하는 습관도 중요합니다."], ["GPS 위성이 보내는 정보는?", ["위성의 위치와 시각에 관한 정보", "사용자의 집 주소와 전화번호", "모든 자동차의 목적지", "지도에서 걷는 사람의 발걸음 수"], 0, "위성은 자신의 위치와 시각에 관한 신호를 전송합니다."], ["위성 신호를 받아 위치 계산에 사용하는 장치를 무엇이라고 하나요?", "수신기", ["GPS 수신기", "신호 수신기"], "수신기는 위성의 신호를 수신하고 계산에 이용합니다."], ["지도에 표시된 위치와 주변 실제 도로가 다르게 보이면 어떻게 해야 할까요?", ["다른 주변 정보와 대조해 오차 가능성을 살펴본다", "표시된 위치가 반드시 맞다고 판단한다", "위성은 지도의 내용을 모두 직접 수정한다고 판단한다", "지도는 어떤 장소에서도 참고할 수 없다고 본다"], 0, "위치 표시에는 오차가 있을 수 있어 주변 정보와 함께 판단합니다."]],
["invasive-species", 6, "생물·생태계", "USGS — Invasive Species Science", "https://www.usgs.gov/science/invasive-species", ["어떤 생물이 원래 살던 지역이 아닌 새로운 곳으로 옮겨와 살아가는 경우가 있습니다. 이러한 외래 생물 가운데 새로운 환경에서 생태계나 경제 등에 피해를 일으키거나 일으킬 우려가 있는 생물을 침입성 외래종이라고 부릅니다. 따라서 외래 생물이라는 이유만으로 모두 해롭다고 판단할 수는 없습니다.", "연구자는 새로운 생물이 어디에서 얼마나 넓게 퍼지는지, 원래 살던 생물이나 서식 환경과 어떤 관계를 맺는지 관찰합니다. 새로운 생물의 발견을 기록하고 실제 영향과 확산 가능성을 조사하면 관리의 우선순위를 결정하는 데 도움이 됩니다. 이처럼 생물의 이름을 아는 것과 생태계에 미치는 영향을 근거로 판단하는 것은 서로 다른 일입니다."], ["침입성 외래종을 판단할 때 필요한 조건은?", ["새로운 지역에 온 생물이 해롭거나 피해 우려가 있다", "어떤 지역 생물이든 이름이 바뀌었다", "새로운 생물은 반드시 크기가 크다", "원래 살던 지역의 생물 수가 많다"], 0, "외래 생물 중 피해나 피해 가능성이 있는 경우에 해당합니다."], ["생물이 생활하는 장소와 조건을 함께 뜻하는 글 속 표현은?", "서식 환경", ["서식환경", "서식지"], "서식 환경은 생물이 살아가는 주변 조건을 가리킵니다."], ["새로운 생물 한 종류가 발견되면 어떤 후속 활동이 적절할까요?", ["확산 범위와 원래 생물에 미치는 영향을 조사한다", "새로운 종이라는 이유로 피해를 확정한다", "발견한 환경과는 상관없이 종의 색만 기록한다", "처음 관찰한 자료만으로 모든 지역을 판단한다"], 0, "실제 영향과 확산 가능성을 조사해야 피해 여부를 판단할 수 있습니다."]]
].map(([id,min,topic,title,url,passages,...variants])=>({id:'readprobe121-'+id,min,topic,source:title+': '+url,passages,variants:variants.map((v,i)=>i===1?{skill:'핵심 내용 짧게 답하기',prompt:v[0],answer:v[1],aliases:v[2],ex:v[3]}:{skill:i===0?'글 속 단서 찾기':'이유·관계 생각하기',prompt:v[0],opts:v[1],answer:v[1][v[2]],ex:v[3]})}));
const readingProbeHard121={
"soil-erosion":[["빠른 토양 침식이 농사에 불리할 수 있는 까닭은?", ["식물 성장에 중요한 표면의 유기물과 영양분이 줄 수 있어서", "깊은 땅 속의 물은 항상 얼어서", "모든 식물이 표면의 흙을 필요로 하지 않아서", "흙이 옮겨 가면 땅의 경사가 사라지기 때문에"], 0, "표층이 사라지면 생육에 중요한 성분을 잃을 수 있습니다."], ["비나 바람에 의해 흙 입자가 이동하는 현상의 이름은?", "토양 침식", ["침식", "토양침식"], "표면 흙이 떨어져 다른 곳으로 이동하는 현상입니다."], ["두 화단에서 흙탕물 양이 다르다면 결과를 해석하려면 무엇을 확인해야 할까요?", ["식물 덮개 외에 경사, 흙 성질과 물의 양도 같았는지", "화단의 이름이 같은 글자로 시작하는지", "흙탕물의 색이 다르면 실험이 항상 실패한 것으로 본다", "두 화단의 식물 수만 비교하고 나머지는 무시한다"], 0, "식물 덮개 이외에 침식에 영향을 주는 조건도 살펴야 합니다."]],
"surface-tension":[["소금쟁이의 움직임에 글이 제시한 두 조건은?", ["물 표면의 성질과 긴 다리의 무게 분산", "물의 깊이와 몸의 색깔", "물의 온도와 다리의 그림자", "표면 반사와 다리 개수만"], 0, "소금쟁이는 높은 표면 장력과 특수한 다리를 이용합니다."], ["물 분자들이 서로 끌어당길 때 표면에서 나타나는 이 성질의 이름은?", "표면 장력", ["표면장력"], "표면 장력은 표면의 응집 효과와 관계가 있습니다."], ["같은 재료인데 모양이 다른 두 작은 물체의 물 위 행동이 다를 수 있는 이유는?", ["접촉하는 면적과 물 표면을 누르는 방식이 달라질 수 있어서", "같은 재료는 모든 조건에서 반드시 같은 움직임을 보이므로", "표면 장력은 오직 물체의 색에서만 생기므로", "물의 표면은 어떤 힘에도 영향을 받지 않으므로"], 0, "물체가 표면과 접촉하는 모양과 무게 분산 방식도 중요합니다."]],
"tide-range":[["글에 근거한 물 높이 자료의 활용은?", ["해안별 물 높이 변화와 발생 시각을 비교하는 것", "달의 색만 보고 해안 방문 시각을 정하는 것", "조차가 같으면 모든 해안의 만조가 같은 때라고 보는 것", "해안 지형이 조석과 무관하다고 정하는 것"], 0, "관측 자료로 특정 지역의 조석 시각과 물 높이를 파악할 수 있습니다."], ["만조와 간조의 높이 차이를 뜻하는 낱말은?", "조차", ["조석 차", "물 높이 차이"], "조차는 두 해면 높이의 차입니다."], ["두 지점의 조차가 같아도 실제 만조 시각이 다르다는 결과를 어떻게 해석할까요?", ["높이의 차이와 물결이 도착하는 시각은 다른 정보다", "조차가 같으면 시각도 반드시 같다", "시각이 다르면 두 지점 중 하나는 바다가 아니다", "높이는 기록할 수 있지만 시각은 기록할 수 없다"], 0, "조차의 크기만으로 조석파가 도달하는 시각을 알 수는 없습니다."]],
"book-preservation":[["도서관이 수리보다 예방을 중요하게 다루는 까닭은?", ["몇몇 손상은 되돌리기 어렵기 때문이다", "책은 손상되어도 언제나 같은 상태로 돌아오기 때문이다", "책의 내용은 보존할 필요가 없기 때문이다", "깨끗한 책은 읽을 수 없기 때문이다"], 0, "손상 전에 환경을 관리하면 돌이키기 어려운 변화를 줄일 수 있습니다."], ["책 보관 장소에서 온도와 함께 안정적으로 관리할 조건은?", "습도", ["상대 습도", "습기"], "급격한 습도 변화나 높은 습도는 책에 좋지 않습니다."], ["읽기 편한 책장과 책 보존을 함께 만족하기 위한 방법으로 적절한 것은?", ["직사광선은 줄이고 책을 가지런히 지지하며 필요한 때 읽는다", "책을 창가에 펼쳐 놓고 강한 햇빛을 받게 한다", "손상이 생길 때마다 새 책으로 교체하는 것을 우선한다", "책을 한쪽으로 기울이고 먼지는 그대로 둔다"], 0, "독서의 편의성과 책을 보호하는 보관 환경을 함께 고려할 수 있습니다."]],
"gps-location":[["위성과 수신기의 역할을 바르게 구분한 것은?", ["위성은 위치·시각 정보를 보내고 수신기는 이를 이용해 위치를 계산한다", "위성은 사용자의 목적지를 정하고 수신기는 길을 바꾼다", "수신기는 모든 위성의 위치를 직접 변경한다", "위성은 지도 색만 보내고 위치는 계산에 쓰이지 않는다"], 0, "위성은 신호를 보내며 수신기는 그 정보로 위치를 계산합니다."], ["위치 정보 외에 GPS에서 중요한 위성 정보는?", "시각", ["시간", "정확한 시각"], "위성은 위치와 시각 정보를 함께 보냅니다."], ["신호를 받기 어려운 곳에서 지도 위치에 오차가 생겼다면 왜 다른 정보와 대조해야 하나요?", ["기기의 추정값과 실제 위치가 다를 수 있으므로", "기기의 지도 색이 언제나 달라지기 때문에", "위성의 위치가 모든 스마트폰과 항상 같기 때문에", "기기가 신호를 받으면 오차가 존재하지 않기 때문에"], 0, "신호 수신 조건 등으로 오차 가능성이 있으므로 다른 관찰을 함께 활용합니다."]],
"invasive-species":[["외래 생물과 침입성 외래종의 관계를 바르게 이해한 것은?", ["침입성 외래종은 피해나 피해 우려가 있는 외래 생물이다", "외래 생물은 모두 침입성 외래종이다", "원래 그곳에 사는 생물은 모두 외래종이다", "침입성 여부는 언제나 몸의 모양으로 결정된다"], 0, "새로운 지역에 유입됨과 실제 피해 우려를 구분합니다."], ["새로운 생물이 넓은 지역으로 퍼지는 일을 글에서는 무엇이라고 했나요?", "확산", ["퍼짐", "확산 가능성"], "확산 범위와 가능성은 관리 과정의 중요한 조사 대상입니다."], ["두 지역에서 같은 외래 생물이 발견됐지만 한 지역에서만 피해가 나타났다. 왜 다른 자료가 필요할까요?", ["서식 환경과 원래 생물의 관계가 지역에 따라 다를 수 있어서", "같은 생물은 모든 장소에서 반드시 똑같은 피해를 주므로", "두 지역의 피해를 비교할 수 없으므로", "새로운 생물의 종류만 같으면 영향도 같다"], 0, "같은 종도 환경과 다른 생물의 관계에 따라 영향이 다를 수 있습니다."]],
"uigwe-record":[["글에서 의궤가 갖는 두 가지 역할을 가장 잘 정리한 것은?", ["지난 의식의 기록이자 후속 의식의 참고 기준", "행차를 다룬 소설이자 전국의 인구 조사", "왕실 물품의 가격표이자 개인의 여행 일기", "날씨 보고서이자 왕실의 초상화 모음"], 0, "지난 행사에 관한 증거이면서 후속 행사의 기준으로 쓰였습니다."], ["의궤에서 그림과 함께 읽어야 할 또 다른 자료 형태는?", "글", ["문장", "글 기록", "글로 된 기록"], "글은 그림만으로 알기 어려운 절차와 의미를 보완합니다."], ["의궤만 읽고 당시 모든 집의 생활이 같았다고 결론 내릴 수 없는 이유는?", ["기록의 목적과 대상이 주로 왕실 의식이기 때문이다", "그림이 있으면 기록의 가치가 사라지기 때문이다", "당시 사람은 기록을 전혀 남기지 않았기 때문이다", "의궤에 행사 절차가 없기 때문이다"], 0, "자료가 기록된 목적과 관찰 범위를 구별해야 합니다."]],
"truss-bridge":[["트러스를 쓰는 이유로 글이 뒷받침하는 설명은?", ["힘을 나누어 전달해 효율적으로 하중을 지지하기 위해", "다리의 받침을 전부 없애기 위해", "재료의 종류와 관계없이 높이만 늘리기 위해", "모든 구조물의 무게를 정확히 같게 만들기 위해"], 0, "트러스는 연결된 구조가 힘을 분산하며 재료를 효율적으로 사용하도록 돕습니다."], ["세 변의 길이가 고정되면 모양이 쉽게 바뀌지 않는 도형은?", "삼각형", ["세모"], "삼각형은 변의 길이가 고정되면 형태가 고정됩니다."], ["삼각형 다리가 다른 다리보다 무조건 안전하다고 말할 수 없는 이유는?", ["재료와 연결부, 받침, 하중도 안전에 영향을 주기 때문이다", "삼각형 구조는 하중을 전달하지 못하기 때문이다", "다리의 안전은 오직 색과 길이로 결정되기 때문이다", "트러스는 철도 다리에 사용할 수 없기 때문이다"], 0, "구조 형상만으로 안전을 판단하지 않고 실제 조건을 확인해야 합니다."]],
"hydro-flow":[["수력 발전에서 에너지 변화의 순서를 바르게 나타낸 것은?", ["물의 움직임 → 터빈 회전 → 발전기의 전기 생산", "전기 계량 → 물의 생성 → 터빈 정지", "발전기의 전기 생산 → 강물 생성 → 터빈 회전", "물의 움직임 → 송전선 회전 → 발전기 정지"], 0, "흐르는 물로 터빈을 돌리고 발전기를 작동시킵니다."], ["유량과 함께 발전량에 영향을 주는 요소로 글에 나온 것은?", "물이 떨어지는 높이", ["낙차", "높이", "물의 낙차"], "물의 낙차 역시 이용 가능한 에너지에 영향을 줍니다."], ["강의 발전 시설을 평가할 때 전기 생산량 외에 살펴야 할 것은?", ["하천 생태와 물 이용자의 필요", "발전소 이름 길이와 외벽 색깔", "터빈을 만든 사람의 출생 월만", "전력선의 도색 방법만"], 0, "강은 생물과 사람도 이용하는 자원이므로 발전 외의 영향도 중요합니다."]],
"weather-climate":[["30년 관측 평균을 이용하는 목적은?", ["날씨를 긴 기간 기준과 비교할 수 있도록 하기 위해", "내일 기온을 오차 없이 알아내기 위해", "매일 동일한 기후를 유지시키기 위해", "모든 지역에서 같은 평균값을 얻기 위해"], 0, "장기 평균은 특정 날씨를 비교할 기준이 됩니다."], ["긴 기간 날씨의 특징을 나타내는 말은?", "기후", ["장기 기후"], "기후는 여러 해에 걸친 날씨의 전형적 모습입니다."], ["두 지역의 연평균 기온이 같지만 한 지역의 폭염 일수가 더 많을 수 있는 이유는?", ["평균이 같아도 관측값의 분포와 극단값은 다를 수 있기 때문이다", "연평균이 같으면 매일의 기온도 같다", "폭염 일수에는 기온이 전혀 영향이 없다", "두 지역의 계절 자료는 비교할 수 없다"], 0, "평균은 여러 관측값을 하나로 요약하므로 흩어짐과 극단값은 따로 봐야 합니다."]],
"aurora-particles":[["오로라의 빛이 단순한 지표 조명의 반사가 아니라는 근거는?", ["태양 기원의 입자가 상층 대기에 에너지를 전달하면서 빛이 난다", "가로등의 밝기는 지역마다 달라진다", "극지방에는 밤이 존재한다", "대기 아래의 물에는 빛이 비친다"], 0, "오로라의 빛은 상층 대기에서 일어나는 에너지 전달의 결과입니다."], ["오로라를 연구할 때 지상 장치 외에 사용하는 관측 수단은?", "위성", ["인공위성", "관측 위성"], "위성은 우주 환경을 관측하는 데 이용됩니다."], ["지상의 오로라 밝기 변화와 위성에서 본 태양 입자 변화의 시점이 다를 수 있는 이유로 적절한 것은?", ["입자 이동과 지구 주변의 상호 작용을 거치기 때문이다", "태양과 지구는 같은 위치에 있기 때문이다", "오로라는 관측 기기 자체에서 만들어지기 때문이다", "빛의 변화는 태양 활동과 관련될 수 없기 때문이다"], 0, "태양에서 시작한 변화가 지구에 영향을 주기까지 여러 물리 과정이 있습니다."]],
"ocean-acid":[["해양 산성화에 관한 원인과 결과의 연결로 적절한 것은?", ["이산화 탄소 흡수 → 화학 반응 → pH 감소 가능", "탄산 이온 증가 → 모든 조개 껍데기 감소", "바닷물 증발 → 이산화 탄소 흡수 중단 → 산성화 확정", "수온 상승 → 탄산 이온이 늘어남 → pH가 항상 일정"], 0, "핵심 과정은 바닷물의 이산화 탄소 흡수에서 시작하는 화학 변화입니다."], ["해양 산성화의 바닷물 상태를 비교하는 지표로 글에 나온 것은?", "pH", ["산성도", "피에이치", "산성 정도"], "pH를 측정하여 산성 정도의 변화를 살핍니다."], ["수온이 같은 두 바다에서 산호의 껍질 형성 정도가 다를 때 살펴볼 가설은?", ["pH와 탄산 이온 등 물의 화학 조건이 다를 수 있다", "수온이 같으면 산호 성장도 반드시 같다", "바닷물의 화학 조건은 산호와 무관하다", "산호의 이름이 다르면 같은 조건에서 비교할 수 없다"], 0, "온도와 물의 화학 조건은 서로 구별되는 요인입니다."]],
"tectonic-boundary":[["지진 때 나타나는 현상의 설명으로 적절한 것은?", ["쌓인 힘이 암석의 갑작스러운 이동으로 풀리며 파동이 전달된다", "판이 멈추면서 파동이 지표에서만 만들어진다", "판 내부에 마찰이 없어질 때마다 규모가 같은 지진이 난다", "관측 장치가 흔들리면 판의 이동이 시작된다"], 0, "단층에서 쌓인 에너지가 갑작스럽게 방출되어 파동이 이동합니다."], ["에너지가 전달될 때 지표의 흔들림과 관계하는 형태는?", "파동", ["지진파", "파"], "지진 에너지는 지진파로 전달됩니다."], ["같은 규모의 지진에서 두 마을의 흔들림이 달랐다면 어떤 점을 살펴야 하나요?", ["지진과의 거리 및 각 마을의 지반 조건", "두 마을의 이름과 행정구역 글자 수", "지진 규모가 같으므로 비교할 수 없다", "두 마을에서 지진계가 같은 색인지"], 0, "같은 지진도 위치와 지반에 따라 체감 흔들림이 달라질 수 있습니다."]],
"price-basket":[["물가지수의 변화와 개인의 실제 생활비가 다를 수 있다는 설명을 잘 나타낸 것은?", ["개인의 소비 구성과 대표 품목 묶음이 다를 수 있다", "가격 지표에는 소비하는 품목이 포함되지 않는다", "지수가 같으면 모든 가정이 같은 돈을 쓴다", "개인의 지출은 어떤 상품 가격이 변해도 같다"], 0, "대표 지표와 개인의 실제 지출 목록에는 차이가 있을 수 있습니다."], ["가격의 평균적 변화를 나타내는 지표의 이름은?", "소비자 물가지수", ["소비자물가지수", "CPI", "물가지수"], "대표 품목 소비자 가격을 비교하는 지표입니다."], ["용돈이 10퍼센트 늘고 자주 사는 상품 가격이 20퍼센트 올랐다면 무엇을 알 수 있나요?", ["그 상품을 살 수 있는 양은 전보다 감소할 수 있다", "용돈이 늘었으니 구매 가능한 양도 반드시 늘어난다", "상품 가격과 용돈이 모두 올랐으므로 살 수 있는 양은 항상 같다", "용돈 액수가 늘면 물가 상승은 영향을 주지 않는다"], 0, "가격이 용돈보다 더 큰 비율로 오르면 같은 비중의 용돈으로 살 수 있는 양은 줄어듭니다."]],
 thunder:[['빛과 소리의 도착 시각에 차이가 있는 이유로 글과 일치하는 설명은?',['빛과 소리의 이동 속도가 다르다','천둥은 번개와 전혀 관계가 없다','빛은 항상 소리보다 늦게 도착한다','번개에 필요한 물질의 양이 같다'],0,'빛의 이동 속도가 소리보다 빨라 도착 시각이 다를 수 있습니다.'],['번개의 열로 공기가 빠르게 부피를 늘리는 현상을 글에서는 무엇이라고 표현했나요?','팽창',['공기의 팽창','팽창한다'],'팽창은 부피가 늘어나는 것을 뜻합니다.'],['번개의 빛은 보였지만 천둥소리를 아직 듣지 못했다면 글에 따른 설명은?',['빛이 먼저 도착하고 소리가 뒤따라올 수 있다','소리의 속도가 빛보다 더 빠르다','천둥은 번개가 치기 전에만 발생한다','빛이 보이면 반드시 소리도 동시에 도착한다'],0,'빛이 소리보다 빨리 이동하므로 도착 시각이 다를 수 있습니다.']],
 pollination:[['곤충과 식물의 관계를 두 문단에서 종합한 설명은?',['곤충은 먹이를 얻고 꽃가루를 옮길 수 있다','곤충은 언제나 모든 식물의 씨를 먹는다','꽃은 곤충이 다니면 꽃가루를 잃고 씨를 만들 수 없다','모든 꽃가루는 바람만으로 이동한다'],0,'곤충이 먹이를 얻으며 꽃가루를 옮기는 관계를 설명했습니다.'],['많은 꽃식물이 꽃가루를 옮기는 과정이 필요한 까닭은 무엇을 만들기 위해서인가요?','씨',['씨앗'],'꽃가루 이동은 씨를 만드는 과정에 관계합니다.'],['꽃이 서로 멀리 있고 곤충도 거의 찾아오지 않는다면 어떤 관찰이 적절할까요?',['꽃가루가 옮겨질 다른 경로와 씨 맺는 정도를 살핀다','꽃가루는 이동하지 않아도 모든 꽃이 같은 수의 씨를 만든다고 가정한다','꽃이 없는 곳에서 빗방울의 색만 본다','곤충을 조사하지 않고 꽃의 이름만 바꾼다'],0,'꽃가루 이동에 바람·물·곤충 등 다양한 경로가 있으므로 함께 관찰합니다.']],
 hanji:[['한지의 가치에 대한 글의 설명을 모두 반영한 것은?',['자연 재료를 다루는 기술과 경험의 전승이 중요하다','재료를 구할 수 없는 곳에서만 기술이 발달한다','완성된 종이만 있으면 만드는 기술은 필요 없다','모든 종이는 한지와 같은 재료로 만들어진다'],0,'글은 재료, 기술, 경험을 연결하여 설명합니다.'],['종이를 뜨기 전에 물에서 고르게 퍼지도록 하는 것은 무엇인가요?','섬유',['닥나무 섬유','종이 섬유'],'물속에서 섬유를 고르게 퍼뜨리는 과정이 있습니다.'],['전통 종이 만들기 체험에서 결과물이 장인의 것만큼 훌륭하지 않더라도 의미가 있는 이유는?',['재료 상태를 살피고 만드는 기술을 직접 배울 기회이기 때문이다','완성품 모양이 다르면 한지가 아니기 때문이다','장인의 기술은 더 이상 배울 수 없기 때문이다','종이의 종류를 비교하지 않아도 된다는 뜻이기 때문이다'],0,'전통 기술의 경험과 배움 자체가 전승에 중요합니다.']],
 nongak:[['농악을 설명한 두 문단의 공통 내용은?',['여러 예술 요소와 사람들의 참여가 결합된 공동체 문화다','악기 한 종류로만 연주하는 독주 문화다','모든 지역에서 연주 방식이 같다','공연을 보는 사람은 문화 전승에 관계가 없다'],0,'농악에는 음악과 몸짓, 공동체 참여가 함께 나타납니다.'],['농악에서 시간에 따라 되풀이되고 변하는 음악의 흐름을 글은 어떤 낱말로 표현했나요?','장단',['장단과 놀이'],'글에서 장단은 공연마다 전해지는 음악 요소입니다.'],['농악을 학교에서 소개할 때 지역별 공연을 비교하는 활동의 장점은?',['공통된 모습과 지역마다 다른 표현을 발견할 수 있다','모든 지역이 똑같은 동작을 해야 한다는 사실을 확인한다','한 공연을 보고 다른 공연은 조사할 필요가 없다고 판단한다','공연의 이름을 외우면 음악을 듣지 않아도 충분하다'],0,'지역에 따라 다른 표현이 있으므로 비교 관찰을 통해 문화의 폭을 이해합니다.']],
 wind:[['날개의 회전과 전기 생산 관계를 정확하게 나타낸 것은?',['바람의 움직임이 날개를 돌리고 발전기가 회전을 이용한다','발전기가 날개의 움직임 없이 언제나 같은 전기를 만든다','전기를 먼저 만들어야 바람이 생긴다','바람보다 날개의 색이 전기를 만드는 핵심이다'],0,'풍력 발전은 바람에서 회전, 회전에서 전기로 에너지의 형태를 바꿉니다.'],['전기를 만들 때 달라질 수 있어 공급 계획에서 살펴야 하는 것은 무엇의 세기인가요?','바람',['바람의 세기','풍속'],'시간에 따라 바람 세기가 변하면 발전량도 달라질 수 있습니다.'],['바람이 강한 시간에 전기가 많이 만들어졌고 잠잠한 시간에는 적었다면 무엇을 추가로 살펴야 할까요?',['시간별 발전량과 필요한 전기량을 비교한다','발전기 날개의 색을 바꾸어 발전량을 늘린다','전기 사용량을 조사하지 않고 공급이 충분하다고 결론 낸다','바람의 세기는 시간에 따라 변하지 않는다고 가정한다'],0,'공급량이 변하므로 필요한 양과 시간별 발전량을 비교하는 계획이 필요합니다.']],
 'historic-map':[['두 문단에서 지도를 해석할 때 필요한 태도는?',['지도에 그려진 것과 그려지지 않은 것을 제작 목적과 함께 살핀다','옛 지도는 언제나 현재 지도보다 정확하다','표시되지 않은 길은 실제로 없다고 결론 낸다','지도는 시대와 상관없이 같은 정보만 기록한다'],0,'지도 제작의 목적과 빠진 정보를 확인하고 다른 자료를 비교합니다.'],['지도가 만들어진 때와 함께 확인해야 하는 것은 무엇인가요?','목적',['제작 목적','만든 목적'],'시대와 제작 목적에 따라 지도 정보가 달라집니다.'],['서로 같은 시기의 지도 두 장에서 하나만 도로를 자세히 그렸다면 적절한 해석은?',['지도 제작 목적이 달랐을 가능성을 살핀다','도로가 다른 지도에서 갑자기 없어졌다고 단정한다','상세한 지도는 모두 거짓이라고 판단한다','도로가 없는 지역은 사람이 살지 않았다고 판단한다'],0,'지도마다 어떤 정보가 중요한지 다른 제작 목적이 있을 수 있습니다.']],
 'water-cycle':[['땅과 대기 사이에서 물이 이동하는 과정을 함께 설명한 것은?',['증발과 응결, 비·눈, 스며드는 과정 등 여러 경로가 있다','모든 물은 비가 되면 즉시 바다로만 이동한다','수증기가 되는 과정은 바다에서만 일어난다','물은 땅과 대기 사이를 이동하지 않는다'],0,'두 문단은 물이 여러 장소와 상태를 오가는 과정을 설명합니다.'],['물을 수증기로 바꾸는 데 필요한 에너지를 주는 것은?','햇빛',['태양','태양의 에너지','햇빛의 에너지'],'햇빛의 에너지로 물이 수증기로 변할 수 있습니다.'],['같은 양의 비가 두 지역에 내렸지만 하천으로 들어간 물의 양이 달랐다면 어떻게 알아볼 수 있을까요?',['땅에 스며든 물과 지표로 흐른 물의 비율 차이 가능성을 살핀다','두 지역의 비는 반드시 모두 같은 양으로 하천에 들어가야 한다','비의 양이 같으면 흙의 상태는 조사할 필요가 없다','물을 수증기로 바꾸지 못하는 곳이라고 결론 낸다'],0,'물이 땅속으로도 스며들 수 있으므로 이동 경로를 비교해야 합니다.']],
 seismograph:[['지진계 여러 대의 기록을 함께 보는 이유는?',['기록 지점에 따라 흔들림과 파동 도착 시각 정보가 달라질 수 있어서','한 지진계를 다른 지진계로 복사하기 위해서','모든 지진의 흔들림이 어느 곳이든 동시에 같기 때문에','지진의 색깔이 여러 가지이기 때문에'],0,'장소마다 다른 정보가 위치와 특징 추정에 도움이 됩니다.'],['연구자가 위치를 추정할 때 여러 지진계에서 비교하는 파동의 정보 한 가지를 쓰세요.','도착 시각',['도착 시간','파동 도착 시각'],'파동이 도착한 시각을 서로 비교할 수 있습니다.'],['지진이 의심되는데 한 곳의 지진계만 흔들림을 기록했다면 다음 판단은?',['다른 곳의 기록을 더 확인해 지진과 위치를 판단한다','한 기록만으로 정확한 위치를 확정한다','모든 지진계에 동일하게 기록됐다고 가정한다','기록을 다시 만들기 위해 지진계의 모양을 바꾼다'],0,'한 장소에서 얻은 기록으로는 정보가 제한되므로 다른 증거를 찾아야 합니다.']],
 compost:[['건강한 퇴비 더미를 위한 조건으로 글에서 설명한 내용은?',['유기물의 성질을 생각하고 수분과 공기 상태를 관리한다','모든 재료를 물에 계속 잠기게 한다','퇴비의 색만 같으면 분해가 끝난다','미생물의 활동은 퇴비를 만들 때 필요하지 않다'],0,'적절한 재료, 수분과 공기가 분해 환경에 중요합니다.'],['퇴비를 만드는 동안 유기물을 작은 물질로 바꾸는 작용을 글에서는 무엇이라 하나요?','분해',['유기물 분해'],'미생물 등이 유기물을 분해합니다.'],['두 퇴비 더미에서 하나만 성질이 다른 마른 잎을 섞었고 분해 모습이 달라졌다면 어떻게 해야 할까요?',['수분과 공기 조건도 기록하여 차이를 함께 비교한다','재료가 다르면 공기나 수분은 관계없다고 판단한다','두 결과가 반드시 같아야 한다고 가정한다','완성품 색깔만 보고 어떤 재료가 좋다고 단정한다'],0,'분해에 여러 조건이 영향을 주므로 재료 외의 조건도 함께 살핍니다.']],
 'webb-infrared':[['적외선과 가시광선을 비교한 설명으로 적절한 것은?',['빛의 종류가 다르면 먼지 입자의 영향을 받는 정도도 다를 수 있다','가시광선은 항상 먼지구름의 내부를 모두 비춘다','적외선은 모든 먼지를 완전히 투과한다','눈에 보이지 않는 빛으로는 관측할 수 없다'],0,'적외선 중 일부는 가시광선보다 먼지 영향을 덜 받으며 한계도 있습니다.'],['먼지의 영향을 비교하는 두 빛 중 사람의 눈에 보이는 빛을 무엇이라 하나요?','가시광선',['가시 광선','눈에 보이는 빛'],'글에서는 눈에 보이는 빛을 가시광선이라고 설명합니다.'],['같은 별 영역을 가시광선과 적외선으로 촬영했더니 모습이 다릅니다. 어떻게 해석할까요?',['빛의 종류에 따라 관측 정보가 다를 수 있으므로 각각의 특징을 비교한다','두 사진 중 하나는 반드시 거짓이다','서로 다른 모습은 전부 별의 이동 때문이다','적외선 사진의 모든 점이 반드시 별이라고 가정한다'],0,'빛의 성질과 관측 한계를 알고 서로 다른 정보를 활용합니다.']],
 'plant-water':[['증산과 증발의 공통점을 옳게 설명한 것은?',['물이 공기 중 수증기로 이동하는 과정에 관계한다','두 과정 모두 반드시 식물의 뿌리에서만 일어난다','증산은 흙 표면에서만 일어난다','증발은 기온과 무관하고 식물도 영향을 받지 않는다'],0,'두 과정은 물이 대기로 이동하는 경로에 관계합니다.'],['증산 외에 흙이나 물 표면에서 물이 대기로 이동하는 과정을 무엇이라 하나요?','증발',['물의 증발'],'흙이나 물 표면에서는 물이 증발할 수 있습니다.'],['두 화분에서 물의 양이 다르게 줄었다는 관찰만으로 햇빛의 영향이라고 말할 수 없을 수 있는 이유는?',['식물의 크기나 흙 상태 등 다른 조건이 다를 수도 있기 때문이다','물은 항상 두 화분에서 같은 속도로 줄기 때문이다','햇빛이 있으면 물이 줄어드는 과정이 멈추기 때문이다','화분은 모두 식물의 종류가 같기 때문이다'],0,'여러 요소가 물의 이동에 영향을 주므로 비교 조건을 확인해야 합니다.']],
 'historical-photo':[['일차 자료를 읽는 태도를 글대로 나타낸 것은?',['보이는 사실과 추론을 구별하고 목적과 다른 자료를 함께 확인한다','사진에서 보이지 않는 것은 실제로 없었음을 뜻한다','사진에 나온 장면만으로 역사 전체가 설명된다','과거 자료의 제작 목적은 판단과 관계없다'],0,'관찰과 추론을 분리하고 자료의 제한된 범위를 인식해야 합니다.'],['사진에서 확인한 사실과 구별해 적어야 하는 것은 무엇인가요?','추론',['추론한 내용','추정','해석'],'확인한 사실과 그로부터 생각한 내용을 구별합니다.'],['같은 사건의 사진 두 장에서 군중의 모습이 전혀 다르게 보인다면 어떤 방식이 좋을까요?',['찍은 시간과 장소, 목적을 확인하고 다른 기록과 비교한다','한 사진은 무조건 조작됐다고 판단한다','두 사진을 한 장처럼 편집해 차이를 없앤다','사람의 표정만 보고 사건의 정치적 결과를 단정한다'],0,'자료가 만들어진 맥락을 비교해야 더 근거 있는 설명이 가능합니다.']],
 'groundwater-flow':[['지표의 물과 땅속 물의 관계를 바르게 설명한 것은?',['땅속으로 스며든 물은 이동해 샘이나 하천으로 나올 수 있다','땅속 물은 한 곳에 영원히 멈춰 있다','모든 빗물은 지표에만 남아 지하로 가지 않는다','지하수는 암석과 관계없이 어디에서나 같은 속도로 이동한다'],0,'지표와 지하의 물은 연결된 여러 이동 경로를 가질 수 있습니다.'],['땅속 물이 이동하는 속도에 영향을 주는 땅의 성질 한 가지를 쓰세요.','흙의 종류',['흙','암석의 종류','암석'],'흙이나 암석의 종류에 따라 이동 속도가 다를 수 있습니다.'],['비슷한 비가 내린 두 장소에서 샘이 다시 지표로 나온 시각이 다르면 무엇을 살펴볼까요?',['흙과 암석 사이 공간, 물의 이동 경로 차이를 살핀다','비의 양이 같으면 지하수 이동 시간도 반드시 같다','샘이 나온 시간만으로 지하수의 총량을 정확히 확정한다','지표와 지하의 물 이동은 관계없다고 가정한다'],0,'땅의 성질과 지하수 경로 차이는 물이 다시 나오는 시간에 영향을 줄 수 있습니다.']]
};

function readingProbeVariant121(row,skill,level){if(level!==2)return row.variants.find(v=>v.skill===skill);const i=languageProbeReadingSkills121.indexOf(skill),v=readingProbeHard121[row.id.slice(13)]?.[i];if(!v)return null;return i===1?{skill,prompt:v[0],answer:v[1],aliases:v[2],ex:v[3]}:{skill,prompt:v[0],opts:v[1],answer:v[1][v[2]],ex:v[3]}}
const languageProbeReadingSkills121=["글 속 단서 찾기","핵심 내용 짧게 답하기","이유·관계 생각하기"];
const beforeProbeVerify121=isVerifiedReadingSource,beforeProbeEvidence121=readingEvidenceFor;
function newReadingProbe121(row,skill,level,grade,day){const v=readingProbeVariant121(row,skill,level);if(!v)throw Error('skill');const shift=v.opts?hash(day+row.id+skill)%v.opts.length:0;
 return {q:row.passages.join('\n\n')+'\n'+v.prompt,answer:v.answer,ex:v.ex,src:row.source,sourceReviewed:'2026-12-28',sourceVerified:true,readingBank:121,readingProbeBank121:1,readingSkill:skill,readingTier:level,contentId:row.id,topic:row.topic,unit:'reading-facts',grade,level,schema:1,verified:false,...(v.opts?{opts:v.opts.slice(shift).concat(v.opts.slice(0,shift))}:{responseType:'short',aliases:v.aliases.slice()})};
}
function validReadingProbe121(q){const row=readingProbeRows121.find(r=>r.id===q.contentId),v=row&&readingProbeVariant121(row,q.readingSkill,q.level);return !!v&&q.readingProbeBank121===1&&q.sourceVerified===true&&q.sourceReviewed==='2026-12-28'&&q.src===row.source&&q.topic===row.topic&&q.grade>=row.min&&[1,2].includes(q.level)&&q.q===row.passages.join('\n\n')+'\n'+v.prompt&&q.answer===v.answer&&q.ex===v.ex&&(v.opts?Array.isArray(q.opts)&&JSON.stringify(q.opts.slice().sort())===JSON.stringify(v.opts.slice().sort()):!q.opts&&JSON.stringify(q.aliases)===JSON.stringify(v.aliases))}
isVerifiedReadingSource=function(q){return q?.readingBank===121?validReadingProbe121(q):beforeProbeVerify121(q)};
const readingProbeEvidence121={
"soil-erosion":[[0, 1], [2], [3, 4]],
"surface-tension":[[2], [3], [4, 5]],
"tide-range":[[2], [1], [3, 4]],
"book-preservation":[[1], [4], [3, 4]],
"gps-location":[[1], [1, 2], [3, 4]],
"invasive-species":[[1, 2], [3], [4, 5]],
"uigwe-record":[[1], [1], [3, 4]],
"truss-bridge":[[2], [0], [4, 5]],
"hydro-flow":[[1], [1], [3, 4]],
"weather-climate":[[1, 2], [0], [3, 4]],
"aurora-particles":[[2], [1], [4, 5]],
"ocean-acid":[[1, 2], [3], [3, 5]],
"tectonic-boundary":[[1, 2], [1], [4, 5]],
"price-basket":[[1], [5], [3, 4]],
 thunder:[[1],[3],[3,5]],pollination:[[1],[2],[0,4]],hanji:[[0],[4],[4,5]],nongak:[[0],[1],[1,4]],wind:[[0],[1],[4,5]],'historic-map':[[3],[1],[3,5]],'water-cycle':[[1],[2],[3,4]],seismograph:[[0],[3,4],[3,5]],compost:[[1],[1],[1,4]],'webb-infrared':[[1],[3],[2,4]],'plant-water':[[1],[0],[3,5]],'historical-photo':[[0],[2],[2,4]],'groundwater-flow':[[1],[3],[3,4]]
};
readingEvidenceFor=function(q){if(q?.readingBank!==121)return beforeProbeEvidence121(q);if(!validReadingProbe121(q))return '';const row=readingProbeRows121.find(r=>r.id===q.contentId),sentences=row.passages.join(' ').split(/(?<=[.!?])\s+/),idx=languageProbeReadingSkills121.indexOf(q.readingSkill);let chosen=readingProbeEvidence121[row.id.slice(13)]?.[idx]||[];if(q.level===2){const term=q.responseType==='short'?q.answer:null;const direct=term?sentences.findIndex(x=>x.includes(term)):-1;chosen=direct>=0?[direct]:idx===2?[0,sentences.length-2,sentences.length-1]:idx===0?[0,1,sentences.length-1]:chosen}
return [...new Set(chosen)].map(i=>sentences[i]).filter(Boolean).join(' ')};
function languageReadingPool121(g,level){return readingPool93(g,level).concat(readingProbeRows121.filter(r=>r.min<=g))}

// Candidate 139: a fourth reviewed, topic-specific misconception for future
// assignments. Keep v93 source verification and the three-option historical
// snapshot valid. A fourth option is never synthesized from unrelated topics.
const readingFourth139={
 water:['컵 밖의 물이 증발하다가 컵 벽에 붙어서','컵 안의 얼음이 녹아 밖으로 물방울을 만들었다'],
 hands:['손을 물에 적신 뒤 비누 없이 수건으로 닦는다','손가락 사이 대신 손목만 비누로 씻자'],
 hwaseong:['화성은 순조 때 공사를 마쳤다','화성 주변의 지형을 설명한 현재 안내서'],
 kimjang:['많은 김치를 한 집에서만 가지고 있기','김치를 오래 보관하는 기술만 배우기 때문에'],
 reuse:['쓰던 가방을 버리고 같은 종류의 새 가방으로 바꾼다','물통을 분리수거함에 넣는 분리배출'],
 eclipse:['목성','날씨가 맑으면 맨눈으로 관찰해도 된다'],
 artemis:['달의 표면에 착륙한 뒤 달 주위를 비행했다','달까지 갔으므로 달 표면에 내려섰다고 볼 수 있다'],
 budget:['필요한 물건의 예산을 정하지 않고 진열 순서대로 산다','할인이 끝나기 전에 장난감을 사고 공책은 다음으로 미룬다'],
 stock:['회사의 상품을 다른 사람보다 먼저 살 권리','주가가 최근 떨어졌다면 반드시 앞으로 오른다고 판단한다'],
 bond:['기업에서 물건을 할인받을 권리를 사는 것','만기만 길면 돈을 갚을 가능성은 확인할 필요가 없다고 생각한다'],
 property:['집 안의 이동식 책장','옮기기 힘들면 크기와 관계없이 부동산으로 분류한다'],
 risk:['가장 익숙한 투자라면 손실 가능성은 따로 생각하지 않는다','어떤 상품이 친구들 사이에서 가장 인기 있나요?'],
 diversify:['여러 투자 대신 최근 수익이 가장 높은 곳에 집중하면 위험이 가장 작다','비슷한 종류의 자산을 여러 개 보유하면 서로의 위험이 없어지는 셈이다'],
 'legacy-fact-0':['달에 닿은 햇빛이 달 표면에서 모두 흡수되어서','태양이 보이지 않는 밤에는 달이 빛을 직접 만든다'],
 'legacy-fact-1':['약 1개월','약 3년'],
 'legacy-fact-2':['1453년','훈민정음의 첫 번째 책을 다시 인쇄한 시점'],
 seasons:['지구와 달이 서로 멀어지는 정도가 달라짐','햇빛이 더 오래 닿아도 하루의 길이는 변하지 않는다고 본다'],
 bees:['꽃잎','벌이 꽃잎을 가져가 씨앗으로 바꾸어 주기 때문'],
 tides:['썰물','달의 위치를 알면 해변의 물때가 모두 같은 시각이라고 볼 수 있어서'],
 cheomseongdae:['조선','하늘의 변화를 보면 올해 농작물의 정확한 수확량을 미리 알 수 있음'],
 jeju:['한강 하류의 습지','오늘날 동굴 주변 건물의 건축 양식만 확인할 수 있어서'],
 lava:['현무암','굳어서 돌이 되기까지 걸리는 시간의 길이'],
 'save-goal':['사고 싶은 물건의 당일 할인율','8,000원에서 이미 모은 5,000원을 빼지 않고 8,000원을 더 모으기'],
 compound:['매년 처음 맡긴 돈을 제외한 이자만','10,050원'],
 rainbow:['공기 중 눈에 보이지 않는 수증기 자체','물방울이 햇빛에서 특정 한 가지 색만 남기기 때문'],
 coral:['해조류','산호초가 바닷속의 모래를 모두 없애 주는 데'],
 jikji:['석판 인쇄용 판','직지가 현존하는 가장 오래된 목판 인쇄의 예이기 때문에'],
 woodblocks:['금속판','장경판전이 목판 인쇄 기술에 필요한 잉크를 만드는 시설이어서'],
 jupiter:['천왕성','목성과 지구의 하루는 길이가 같다'],
 'voyager-2026':['보이저 1호가 새로운 행성에 착륙함','보이저 1호가 새 우주선으로 바뀌었다'],
 groundwater:['강과 호수의 표면에 고인 물','땅에 스며든 물은 지하수가 되지 않고 모두 증발하기 때문에'],
 exercise:['한 자세로 오래 앉아 있는 능력을 키우기','운동은 정해진 경기 규칙대로 움직일 때만 시작되기 때문'],
 'purchasing-power':['돈을 저축하는 기간','빵의 가격이 올라도 가진 2,000원의 구매력으로 두 개를 살 수 있다'],
 'needs-wants':['당일 가장 많이 할인된 물건','두 물건을 모두 산 후에 남은 돈으로 필요한 공책을 살 계획을 세운다'],
 magnets:['양극과 양극','서로 끌어당기던 극이 뒤집혀도 같은 방향으로 힘이 작용한다'],
 'ice-density':['물속에서 모두 가라앉는다','같은 부피의 얼음이 물보다 질량이 커서'],
 'cloud-watch':['공기 속에 떠 있는 먼지 알갱이만','구름이 보이면 다른 날씨 조건과 사는 곳이 달라도 비가 같은 시각에 오기 때문에'],
 hearing:['이관','뇌에서 보내는 소리가 귀의 고막을 먼저 떨리게 하기 때문에'],
 braille:['점이 만드는 빛의 밝기를 구별해서','점자가 있으면 인쇄 글자를 읽는 데 더 큰 글꼴만 보이게 된다'],
 celadon:['붉은빛','흙을 굽고 나서 무늬 부분에만 물감을 바른다'],
 'unit-price':['할인 가격','묶음 총가격만 비교하면 3개짜리보다 2개짜리가 유리하다'],
 'opportunity-cost':['가진 돈이나 시간이 선택할 때마다 늘어나서','책과 퍼즐을 모두 선택했다고 보고 두 가지 가치의 합'],
 'forest-fungi':['나무 잎을 먹는 초식 동물','분해 생물이 죽은 나무를 살아 있는 나무로 되살리기 때문에'],
 'emergency-savings':['한 달에 반드시 써야 하는 고정 지출 비용','필요한 날짜가 정해진 정기 지출에만 쓰려고'],
 'moon-phases':['다른 행성 자체에서 만든 빛','달이 지구를 돌 때 태양의 빛 자체가 며칠 동안 약해졌다 강해지기 때문이다'],
 'seed-travel':['땅의 중력으로 바로 옆에 떨어지는 힘','아니다. 씨앗은 모양과 관계없이 모두 물로만 이동한다'],
 'soil-erosion':['꽃','식물이 자라 있는 곳에서는 빗물이 흙에서 모두 튕겨 나오기 때문이다'],
 'haenyeo-museum':['제주의 숙박 시설 예약 안내','도구의 수가 많을수록 해녀의 삶이 저절로 정확하게 드러나기 때문에'],
 'pensive-bodhisattva':['조선 시대','조각이 출토되기 전 각 나라에서 어떻게 이동했는지 정확히 알 수 있다'],
 'barcode-id':['상품을 사러 온 사람의 번호','할인할 때마다 새로운 일반 상품 식별 번호를 반드시 발급해야 하기 때문이다'],
 'savings-interest':['계좌에 맡긴 돈 전체의 합계','이자율이 높은 계좌라면 실제 적용되는 조건을 따로 볼 필요가 없다'],
 'map-scale':['지도의 두 지점 사이의 방향','두 지도의 축척을 알아도 제시된 실제 거리를 비교할 수 없다'],
 'ocean-salt':['산의 얼음 자체','바위에 녹아 나온 성분은 강물에서 물과 만나면 모두 사라진다'],
 'fossil-traces':['지금 살아 있는 생물 자체','발자국 화석은 뼈가 없으면 과거 생물의 존재에 대한 증거가 될 수 없다'],
 'money-exchange':['각 물건의 포장지','사과와 빵을 서로 주고받는 경우에만 돈을 사용할 수 있다'],
 'solar-electricity':['패널 아래 땅속의 열','두 패널의 빛을 받는 면적은 같으므로 실제 빛이 가려져도 결과는 같다'],
 'mars-rotation':['탄소','화성의 붉은색이 지구보다 짙으므로 화성의 하루가 정확히 두 배라고 볼 수 있다'],
 'silla-crown':['고려','금관의 모양만으로 신라 왕의 정확한 재위 기간을 알 수 있다']
};
const readingDeepFourth139={
 celadon:'다른 흙을 채우지 않아도 굽는 온도만 다르게 하면 같은 무늬가 생기기 때문입니다.',
 coral:'산호초가 줄면 해안의 파도는 그대로인데 물고기만 더 깊은 곳으로 이동하기 때문입니다.',
 eclipse:'관찰자가 보는 태양의 크기가 지역마다 크게 달라지기 때문입니다.',
 'money-exchange':'두 상품을 같은 물건으로 바꾸어야 가격을 비교할 수 있기 때문입니다.',
 'legacy-fact-1':'약 18시간으로, 3년 동안의 차이만 쌓입니다.',
 'legacy-fact-0':'달의 사진에서 받은 햇빛의 양과 관계없이 암석의 종류가 모두 같다는 사실',
 'solar-electricity':'전기의 사용량을 확인하지 않고 기존 패널의 크기만 비교합니다.',
 'barcode-id':'상품마다 가격이 바뀌면 바코드가 예전 번호인지 새 번호인지 확인해 다른 상품으로 등록해요.',
 woodblocks:'보존 방법보다 건물에 전시하는 목판의 수를 정확히 알 수 있기 때문입니다.',
 exercise:'한 번에 운동을 오래 하면 여러 날 운동한 것과 같은 효과가 있다고 봅니다.',
 rainbow:'햇빛이 비치는 방향과 직각인 하늘만 계속 바라보기',
 cheomseongdae:'첨성대 근처의 현재 밤하늘 사진 한 장',
 'legacy-fact-2':'글자만 보고서는 알 수 없는 발명 시기의 모든 날짜를 기록했기 때문입니다.',
 jupiter:'행성의 크기가 큰 순서대로 하루의 길이도 정해집니다.',
 hands:'눈에 보이는 먼지가 없으면 손을 마른 수건으로 닦기만 합니다.',
 lava:'녹은 암석이 흘러가는 속도에 따라 구별합니다.',
 'cloud-watch':'하늘에 구름이 처음 나타난 시각만 알면 강수 여부가 정해지기 때문입니다.',
 'fossil-traces':'딱딱한 껍데기 화석이 많으면 다른 생물의 몸체는 화석이 될 수 없다고 판단해요.',
 tides:'방문할 장소와 관계없이 전국의 하루 평균 물 높이',
 'save-goal':'앞으로 저축할 돈을 계산할 때 이미 써 버린 돈도 그대로 가지고 있다고 생각해요.',
 'forest-fungi':'죽은 나무의 영양분을 땅에 보내지 않고 모두 공기로 내보내기 때문입니다.',
 jikji:'오래된 인쇄 기록이 있다면 실제 남아 있는 책의 확인이 필요 없어요.',
 'moon-phases':'같은 날짜에 다른 장소에서 찍은 달 사진만 비교해요.',
 groundwater:'땅으로 스며든 물은 시냇물이 아니라 모두 땅속 깊이 남아 있어요.',
 jeju:'지형이 모두 화산과 관련되면 정확히 같은 과정과 모양으로 만들어졌다고 할 수 있어요.',
 hearing:'귓바퀴의 크기에 따라 소리의 높낮이가 결정되는 과정',
 'silla-crown':'금관을 찍은 사진의 크기 차이로 당시 금 사용량 전체를 계산합니다.'
};
const readingGuidedFourth139={
 'map-scale':'지도에 표시된 축척만으로 두 실제 거리를 비교할 수 없어요.',
 braille:'안내판의 위치를 찾기 어려운 사람만',
 hwaseong:'화성 주변의 현재 관광 행사 안내',
 'seed-travel':'씨앗의 모양이 달라도 동물이 옮기는 방법만 사용해요.',
 magnets:'서로 아무런 힘도 주지 않아요.',
 reuse:'물통을 분리수거하는 것',
 water:'컵 속의 얼음이 수증기가 되어서 컵 밖으로 나오기도 했어요.',
 'ice-density':'물보다 얼음의 온도가 낮으므로 같은 크기라면 더 무거워요.',
 budget:'먼저 눈에 띄는 물건',
 bees:'꽃잎을 다른 꽃에 나누어 주기 때문',
 seasons:'날씨는 햇빛의 영향을 받지 않으므로 계절과 관계없어요.',
 kimjang:'함께 김장하면 김치를 서로 나누지 않아도 되는 점이 좋아요.'
};
function fourthReadingValue139(q){
 if(q.readingGuided112===true||q.readingGuided112===1)return readingGuidedFourth139[q.contentId];
 if(q.readingDeep113||q.readingDeep115||q.readingDeep117)return readingDeepFourth139[q.contentId];
 return readingFourth139[q.contentId]?.[q.readingSkill==='글 속 단서 찾기'?0:1]
}
function addReadingFourth139(q,seed=''){
 if(!q||q.readingChoices139===1||q.opts?.length!==3||!isVerifiedReadingSource(q))return q;
 const extra=fourthReadingValue139(q);
 if(!extra||q.opts.includes(extra)||extra===q.answer)return q;
 const opts=q.opts.slice();opts.splice(hash(seed+'|'+q.q)%4,0,extra);
 return {...q,opts,readingChoices139:1}
}
const verifyReadingBefore139=isVerifiedReadingSource,evidenceReadingBefore139=readingEvidenceFor;
function readingOriginal139(q){
 if(q?.readingChoices139!==1||!Array.isArray(q.opts)||q.opts.length!==4||new Set(q.opts).size!==4)return null;
 const extra=fourthReadingValue139(q);
 if(!extra||extra===q.answer||!q.opts.includes(extra))return null;
 const {readingChoices139,...rest}=q;
 const base={...rest,opts:q.opts.filter(x=>x!==extra)};
 return verifyReadingBefore139(base)?base:null
}
isVerifiedReadingSource=function(q){return q?.readingChoices139===1?!!readingOriginal139(q):verifyReadingBefore139(q)};
readingEvidenceFor=function(q){if(q?.readingChoices139!==1)return evidenceReadingBefore139(q);const old=readingOriginal139(q);return old?evidenceReadingBefore139(old):''};
