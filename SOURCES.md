# 기존 문해력 지문 출처·사실 대조 (2026-12-26)

기존 3개 문항을 대조했다. 지문은 사실을 어린이 눈높이로 짧게 표현한 원래 앱 문장으로, 출처 사이트 본문·번역문·사진을 복제하지 않았다. 원문 링크만 표시한다. 수학/영어 공식 2022 개정 교육과정 단원 매핑은 별도 미검증이며 이 파일의 출처 대조를 교과정 검증으로 간주하지 않는다.

| 기존 문항 | 확인 근거 | 정답 |
|---|---|---|
| 달의 밝기 | NASA Science [Moonlight](https://science.nasa.gov/moon/moonlight/) — 스스로 빛을 내지 않고 태양빛을 반사하는 달 | 태양의 빛을 반사해서 |
| 지구의 공전 | NASA Science [Facts About Earth](https://science.nasa.gov/earth/facts/) — 태양을 공전하는 데 약 365.25일 | 약 1년 |
| 훈민정음 반포 | 국가유산청 [훈민정음 사전](https://www.heritage.go.kr/heri/dic/selectDicList.do?id=5975) — 세종 28년 1446년 반포 | 1446년 |

출처 사실 검증은 신규 v6 계획·자유학습에 적용. 기존 날짜별 문항 스냅샷과 정답·기록은 수정하지 않는다. 다시 복원된 JSON의 임의 출처는 원래 은행의 문장·정답·출처·검증일이 일치해야만 검증 완료 표시한다.

## v0.18 신규 학습용 지문
content.js의 factualTopics에 주제별 공식 원문 URL, 자체 작성한 지문, 질문, 보기, 정답, 근거 설명 및 자체 학년 추천을 함께 저장. 원문 본문이나 사진은 복제하지 않는다. 과학(USGS, NASA), 문화/역사(UNESCO, 국가유산청), 건강(CDC), 환경(EPA), 금융 기초(CFPB, SEC Investor.gov), 부동산 용어(국가법령정보센터 민법 99조). 시사 Artemis II는 NASA 임무 및 귀환 보도자료로 완료 사실 확인. 출처 검증 표시에는 은행 내 내용/답/보기/근거 일치 확인.
## 2022 개정 교육과정 출발점
교육부 고시 제2022-33호 [공식 고시](https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=93458&lev=0&m=040401&opType=N&page=1&s=moe&searchType=null&statusYN=W). 초 1~2 2024년, 3~4 2025년, 5~6 2026년 적용. NCIC의 [원문 성취기준 검색](https://ncic.re.kr/srch/result_more.do?cate=kr_original&order=desc&page=2&search=2022+%EA%B0%9C%EC%A0%95+%EA%B5%90%EC%9C%A1%EA%B3%BC%EC%A0%95+%EC%84%B1%EC%B7%A8%EA%B8%B0%EC%A4%80&searchOp=AND&sort=date)에서 1~2학년군 수학 2수01-06(두 자리수 덧셈), 3~4학년군 4수01-03(세 자리수 덧셈), 3~4학년군 영어의 이해·표현 영역을 확인. 앱 자체 추천과 공식 성취기준은 분리하고 교재별 학기·단원 순서를 공식적으로 검증하기 전까지 verified=false. 영어 1~2학년은 선행 흥미 학습으로 분류할 필요. 차기 우선은 2학년 복습과 3학년 수학, 읽기, 영어의 공식 원문 성취기준별 매핑.

## v0.27 수학 및 영어 범위 (2026-12-26)
- 교육부 2022-33호 [공식 고시](https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=93458&lev=0&m=040401&opType=N&page=1&s=moe&searchType=null&statusYN=W), [NCIC 원문 성취기준 검색](https://ncic.re.kr/srch/result_more.do?cate=kr_original&order=desc&page=1&search=%EC%84%B1%EC%B7%A8%EA%B8%B0%EC%A4%80&sort=date) 참고.
- [EBS 2022개정 만점왕 수학 3-1](https://primary.ebs.co.kr/course/view?courseId=100006149): 덧셈/뺄셈, 도형, 곱셈, 나눗셈, 길이/시간, 분수/소수 강좌 범위를 확인. [EBSMath 3학년 2학기 목록](https://primary.ebs.co.kr/course/series/list?seriesId=S00086): 곱셈/나눗셈, 원, 분수, 들이/무게, 자료 정리 확인.
- 앱 문제 및 도식은 개념에 맞게 직접 설계한 연습이며 교재 문항 복제 없음. 1·2·3학년 기초 우선, 3학년 1학기 분수/소수·길이/시간·직각, 2학기 원·들이/무게·자료 읽기 추가. 전체 세부 성취기준 및 4~6학년 학기별 매핑은 미완료; 4~6학년은 현재 3학년 기초 복습 제공.
- 영어는 일상 인사·감사·사과·물건 요청·가격·길 안내 등 16개 자체 상황을 도입. 1~2학년은 흥미/선행 학습, 3학년부터는 듣기·말하기·표현 연습으로 구분. 영어 공식 성취기준 전체 검증은 미완료.

## v0.28 문해력 확장
기존 16개 주제의 선택형/주관식 문항은 보존하고, 새 계획(v11)에서는 주관식 해설을 실제 질문에 맞게 구분. 새 사실 지문 8개는 각 3종(사실 확인·이유/관계·핵심 단답)으로 작성하여 총 24개 주제, 56개 문항 유형. 지문과 문항은 원문 정보를 어린이 수준으로 새로 정리한 자체 작성물이며, 외부 원문을 그대로 복제하지 않음. 문항 출처 표시·정답·보기·해설·별칭을 은행 대조로 확인. 개별 실제 아동 학습 성과는 미검증.

| 주제 | 근거 |
|---|---|
| 계절과 지구 | [NASA Earth Facts](https://science.nasa.gov/earth/facts/) — 자전축 기울기와 계절 |
| 벌과 식물 | [USDA NRCS](https://www.nrcs.usda.gov/conservation-basics/animals/insects-pollinators) — 꽃가루 운반, 열매·씨앗 |
| 밀물·썰물 | [NOAA](https://noaa.gov/education/resource-collections/ocean-coasts/tides) — 달·태양과 물높이 |
| 첨성대 | [국가유산청](https://my.heritage.go.kr/public/commentary/culSelectDetail.do?ccbaAsno=0000310000000&ccbaCpno=1113700310000&ccbaCtcd=37&ccbaKdcd=11) — 신라, 선덕여왕 추정, 천문 관측 |
| 제주 자연유산 | [UNESCO](https://whc.unesco.org/en/list/1264) — 성산일출봉·한라산·거문오름 |
| 마그마와 용암 | [USGS](https://www.usgs.gov/faqs/what-difference-between-magma-and-lava?page=1&qt-news_science_products=3) — 위치에 따른 명칭 |
| 저축 목표 | [CFPB](https://www.consumerfinance.gov/consumer-tools/money-as-you-grow/school-age-children-preteens/explore-saving/) — 목표와 계획 |
| 복리 | [Investor.gov](https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest) — 원금과 이전 이자로 계산 |

사진 3종은 ASSET_CREDITS.md에 별도로 이용 권한과 저작자를 기록.

## v0.29 읽기 난이도 맞춤
기존 24개 사실 출처를 그대로 사용하여 핵심만 담은 짧은 지문과 논리 연결 문장을 덧붙인 도전 지문을 각각 자체 작성(총 72개). 각 주제의 추론 문제는 지문 근거를 바탕으로 적용·판단하거나 두 사실을 연결하도록 작성. 출처/지문/문항/해설/보기/별칭을 조합별로 대조(168개). 독립적 서술형 채점 혹은 공식 표준화 읽기 검사 결과로 해석하지 않는다.

## v0.31 주제 추가
새 계획 v13에서 24→34개 주제(수준별 102개 글, 질문 원형 102개; 허용되는 지문/질문 조합 238개). 초2 추천 범위는 16→24개 주제. 새 주제 10개, 3단계 맞춤 글과 사실/핵심/추론 질문 자체 작성. 시사 자료는 날짜를 명시하고 논쟁적 정치 소재 제외.

| 주제 | 출처 |
|---|---|
| 무지개 | [NOAA NWS](https://forecast.weather.gov/glossary.php?word=rainbow) |
| 산호초 | [NOAA](https://www.noaa.gov/explainers/coral-reefs-essential-and-threatened) |
| 직지 | [UNESCO 기록유산](https://www.unesco.org/en/memory-world/baegun-hwasang-chorok-buljo-jikji-simche-yojeol-volii-second-volume-anthology-great-buddhist-priests) — 현존하는 금속활자 인쇄물이라는 점 구분 |
| 팔만대장경·장경판전 | [UNESCO 세계유산](https://whc.unesco.org/en/list/737) |
| 목성 | [NASA](https://science.nasa.gov/jupiter/) |
| 보이저 과학 자료 전송 재개 | [NASA, 2026-12-22](https://science.nasa.gov/blogs/voyager/2026/12/22/nasas-voyager-1-returns-science-data-to-earth-again/) — 전송 재개 및 남은 점검 구분 |
| 지하수 | [USGS](https://www.usgs.gov/water-science-school/science/infiltration-and-water-cycle) |
| 신체활동 | [CDC](https://www.cdc.gov/physical-activity-basics/health-benefits/children.html) |
| 구매력 | [Investor.gov](https://www.investor.gov/introduction-investing/investing-basics/glossary/purchasing-power) |
| 필요와 욕구·소비 계획 | [CFPB](https://www.consumerfinance.gov/consumer-tools/educator-tools/youth-financial-education/learn/financial-knowledge-decision-making-skills/) |

공개 이용 가능한 실물 그림 6개 추가: 무지개, 산호초, 직지, 장경판전, 목성, 보이저(1977 동일 설계 탐사선). 별도 ASSET_CREDITS.md에 저작자와 라이선스 기록.

## v0.32 추가 학습 유형
- 실제 글에서 근거를 찾아 자기 말로 표현하는 별도 생각 쓰기 활동. 기존 출처가 대조된 지문과 질문을 보관하고, 부모에게만 핵심 근거를 제시합니다. 자유 서술형은 정확한 자동 판정이 어려워 자동 정답/오답·성적·별 수에 반영하지 않습니다.
- 수학 3학년 1/2학기 [EBS 2022개정 3-1](https://primary.ebs.co.kr/course/view?courseId=100006149), [EBSMath 초3 2학기](https://primary.ebs.co.kr/course/series/list?seriesId=S00086) 및 교육부 2022-33호의 범위를 참고해 어림셈, 나머지, 직각삼각형, 원의 지름/반지름, 분수/소수 크기 비교, 초, km/m, 들이, 막대그래프 판독을 추가. 자체 생성 문제이며 공식 교재 문항을 복사하지 않았음. 전체 학년/학기 범위 완성 또는 공식 교과 평가로 해석하지 않음.

## v0.35 초4~6 대표 수학 단원
교육부 [2022 개정 교육과정 고시](https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=93458&lev=0&m=040401&opType=N&page=1&s=moe&searchType=null&statusYN=W), [국가교육과정정보센터](https://ncic.re.kr/), [EBS 초등 수학](https://primary.ebs.co.kr/course/series/list?seriesId=S00086) 과정 범위를 참고한 자체 제작 문항이다. 전체 공식 성취기준·교과서 단원 전수 대조 완료를 뜻하지 않는다.

| 학년 | 1학기 대표 | 2학기 대표 |
|---|---|---|
| 4 | 큰 수, 각도, 곱셈·나눗셈, 도형 이동, 자료, 규칙 | 분수·소수 연산, 삼각형/다각형, 자료 |
| 5 | 혼합 계산, 약수·배수, 대응, 약분·통분, 분수, 넓이 | 수의 범위·어림, 분수·소수 곱셈, 입체도형, 평균·가능성 |
| 6 | 분수·소수 나눗셈, 각기둥/각뿔, 비율, 원그래프, 부피 | 분수·소수 나눗셈, 비례배분, 원의 둘레·넓이, 원기둥/원뿔/구, 비율 복습 |

## v0.36 학년별 영어 (자체 제작)
교육부 [2022 개정 교육과정 고시, 영어과 별책14](https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=93458&lev=0&m=040401&opType=N&page=1&s=moe&searchType=null&statusYN=W) 및 [EBS 초등 영어 과정](https://primary.ebs.co.kr/course/series/list?seriesId=S00176) 범위를 참고해 일상 의사소통 표현을 직접 작성하였다. 교재 원문을 복사하지 않았으며 공식 성취기준 또는 학년별 필수 어휘 전수 매핑을 주장하지 않는다. 초1~2는 정규 영어 교과가 아닌 친숙화 활동이다.

| 학년 | 주제 |
|---|---|
| 1 | 인사, 색, 숫자, 반려동물, 감정 |
| 2 | 학용품, 가족, 음식, 교실 표현 |
| 3 | 소개, 날씨, 능력, 시간, 위치, 일상 |
| 4 | 가격, 장소, 도움 요청, 일과, 지난 일 |
| 5 | 계획, 비교, 이유, 길 찾기, 취미 |
| 6 | 여행, 요청, 의견, 환경, 돈과 예산 |

각 학년 24개(낱말 12·생활 문장 12) 자체 제작, 총 144개. 기기 합성음으로 듣기, 문장 보기, 표현 선택·짧게 말하거나 쓰기를 제공. 발음 자체를 채점하지 않으며 정해진 표현 및 등록된 자연스러운 대체 표현의 텍스트 일치 방식이다.

## v0.37 교육용 게임
영어 짝맞추기는 v0.36 자체 제작 어휘를 이용한다. 지식 단서 탐정은 기존 확인된 사실 지문(손 씻기, 응결, 재사용, 화성, 벌·꽃가루, 소비 계획, 주식, 채권, 분산)을 인용해 문장 근거 찾기와 질문을 연결한다. 각 게임 화면에서 기존 출처를 표시한다. 미로 도식과 지도는 자체 제작이며 외부 그림을 복사하지 않았다.

## v0.39 상황형 그림 및 도움말
수학 상황형 문제는 기존 교육과정 참고 범위(초1~3 대표 단원)를 유지하며 자체 제작한 생활 문제와 수 관계 도식이다. 문해력은 기존 공식 출처 대조 글·문항을 수정하지 않고 읽을 글과 질문을 구분한다. 경제 보조 그림은 기존 출처 검토 주제 10개를 시각적으로 보조하는 예시이며 새로운 사실이나 금융 권고를 추가하지 않는다.

## v0.43 문해력 은행 14 (2026-12-26)
공식 기관 원문의 사실을 확인하고 아동 수준에 맞게 자체 작성했다. 원문 문장·도표·사진을 복사하지 않았다. 돈 예시는 원칙을 연습하기 위해 자체 구성한 가상의 금액/선택이며 실거래나 투자 권유가 아니다. 새 내용의 그래픽은 직접 작성한 SVG이며 실제 사진이나 박물관 실물 재현으로 표현하지 않는다. 각 지문(기초·기본·도전)과 객관식/주관식 정답·근거를 개별 관리한다.

| 주제 | 공식 근거 | 대조 내용 |
|---|---|---|
| 자석 | [NASA Magnetic Math p.14](https://science.nasa.gov/wp-content/uploads/2023/09/Magnetic_Math.pdf#page=14) | 같은 극 반발, 다른 극 인력 |
| 얼음 | [USGS Water Density](https://www.usgs.gov/water-science-school/science/water-density) | 액체 물보다 낮은 얼음 밀도 |
| 구름 | [NOAA Clouds](https://www.noaa.gov/jetstream/clouds) | 물방울·얼음, 모양 다양, 단독 예보 한계 |
| 듣기 | [NIDCD How Do We Hear](https://www.nidcd.nih.gov/health/how-do-we-hear) | 고막 떨림→신경 신호→뇌 |
| 점자 | [Library of Congress About Braille](https://www.loc.gov/nls/services-and-resources/informational-publications/about-braille/) | 볼록한 점, 여섯 위치, 촉각 읽기 |
| 고려 청자 | [국립중앙박물관 운학문 매병](https://www.museum.go.kr/ENG/contents/E0401000000.do?relicRecommendId=519688&schM=view) | 옥빛 유약과 상감 장식 |
| 단위 가격 | [NIST Uniform Unit Pricing](https://www.nist.gov/programs-projects/uniform-unit-pricing-tools-consumers-fight-shrinkflation) | 같은 양의 비용 비교 |
| 기회비용 | [St. Louis Fed Personal Finance Lessons](https://www.stlouisfed.org/open-vault/2019/august/back-to-school-free-lessons-personal-finance-economics) | 포기하는 최선 대안의 가치 |
| 숲의 분해 | [NPS Decomposing Fungi](https://home.nps.gov/muwo/learn/nature/decomposing-fungi.htm) | 죽은 나무 분해와 흙으로 영양분 순환 |
| 비상금 | [CFPB Emergency Fund](https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/) | 예상하지 못한 지출 대비 저축 |

신규 10가지 주제의 교육용 출처와 답의 사실을 대조했으며, 교과서별 세부 성취기준·실제 학습효과 평가와는 별개다.

## v0.58 초3 수학 대표 단원 매핑 (2026-12-27)
- [교육부 고시 제2022-33호](https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=141&boardSeq=93458&lev=0&m=040401&opType=N&page=1&s=moe) 별책 8 수학과 교육과정 HWP 공식 첨부에서 3~4학년군 성취기준 대조. 초3·4 적용 시점 2025-03-01. 예제·해설은 직접 제작했으며 교과서 원문 문항을 사용하지 않음.
- [EBS 초3 1학기](https://primary.ebs.co.kr/course/view?courseId=100006149&lectId=LS00000000152379166), [EBSMath 초3 과정](https://primary.ebs.co.kr/course/series/list?seriesId=S00086), [비바샘 초3 2학기 그림그래프](https://v.vivasam.com/themeplace/digital/sub?lnbMenuSeq=930) 대표 학기 단원 참고. 출판사별 순서 차이 가능.
- 1학기: 세 자리 덧뺄셈(4수01-03,08), 곱셈·나눗셈(01-04,05), 평면도형(03-01,02,09), 길이·시간(03-13,14,16), 분수·소수(01-09,11,12,14).
- 2학기: 곱셈·몫/나머지(01-04,06), 원(03-06), 분수(01-09,10,11), 들이·무게(03-18,19,21,23), 그림그래프(04-01). 돈 계산 및 2학기 소수 연습은 보충 과정.
- 22개 관련 성취기준 코드의 일부 연습 유형만 제공. 실제 자/저울/컴퍼스 측정, 자료 수집과 그래프 직접 작성, 전체 성취기준·교과서 단원 완전 매핑은 별도. 교육부 검정 교재 또는 문항 인증이 아님.

## v0.63 문해력 은행 15 (2026-12-27 KST)
기관 원문에서 핵심 사실을 대조하고 8개 주제 각 기초·기본·응용의 서로 다른 길이 글을 자체 작성했다. 문제·보기·해설은 직접 제작. 수치·조건 등 예시는 설명용 가상의 사례로 표현했다. 금융 상품·해녀 물질의 구체 실습/현행 영업 조건이 아니라 교육용 일반 원리와 문화 설명이다.

| 주제 | 대조한 기관 원문 | 주요 근거 |
|---|---|---|
| 달의 위상 | [NASA Moon Phases](https://science.nasa.gov/moon/moon-phases/) | L320–323 달은 태양빛 반사, 지구에서 보이는 밝은 절반 변화. 일상적인 위상은 월식과 다름. |
| 씨앗의 이동 | [USDA Forest Service Woody Plant Seed Manual](https://www.fs.usda.gov/nsl/Wpsm/Chapter1.pdf#page=18) | L382–385 나무 씨앗의 바람·동물·물 이동, 털 및 날개. 모든 종의 방법은 같지 않음. |
| 토양 침식 | [USDA NRCS Farmers and You](https://www.nrcs.usda.gov/sites/default/files/2022-12/Montana-Farmers-and-You.pdf#page=3) | L59–77 식물 뿌리·덮개 흙 보호, 경사면 비교. |
| 제주 해녀박물관 | [제주특별자치도 도정백서 2013–2014 p.1219](https://agri.jeju.go.kr/files/board/%EB%8F%84%EC%A0%95%EB%B0%B1%EC%84%9C%202013-2014.pdf#page=103) | L10578–10589 해녀의 삶·작업 도구·사회 공동체·사진영상 기록 전시 및 문화 보존. 과거 백서의 가격/일정/통계는 사용하지 않음. UNESCO 페이지 직접 접근 제한으로 대신 실제 확인된 제주 공식 백서를 대조. |
| 금동 반가사유상 | [국립중앙박물관 덕수3312](https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1256&schM=view) | L334–378 삼국 시대 금동 국보, 사유의 방, 자세·조각 표현. 해당 소장품 공개 사진 공공누리 1유형. |
| 상품 바코드 | [GS1 공식 FAQ](https://asset.gs1.org/standards/get-barcodes) | L270–286 일반 상품 식별번호, 가격·설명 자료 컴퓨터 조회, 예외 존재. |
| 저축 계좌와 이자 | [FDIC Money Smart 청소년 은행 계좌 안내](https://www.fdic.gov/resources/consumers/youth-employment-resource-center/documents/money-smart-supplement-for-instructions.pdf#page=12) | L444–487 저축 계좌·이자 가능성·상품별 조건/수수료. 미국 특정 절차·한도·요율은 적용하지 않음. |
| 지도 축척 | [USGS Map Scales](https://pubs.usgs.gov/fs/0038-00/report.pdf#page=1) | L13–20 지도 길이와 실제 거리 관계, 지도 용도에 따른 축척. 본문 A/B 지도 길이는 자체 가상 예시. |

은행 14/13/12 및 과거 문제는 변경하지 않는다. 새 은행 15의 신규 지문만 2026-12-27 원문 확인으로 표시하며 기존 주제의 출처 확인 날짜는 유지. 초3은 기초 난이도에서도 해당 학년 대표 주제를 쉬운 지문으로 읽을 수 있게 조정한다. 정규 진단은 기존 독립 은행 그대로 유지한다.

## v0.65 용돈·실생활 경제 탐험
- CFPB [School-age children and saving](https://www.consumerfinance.gov/consumer-tools/money-as-you-grow/school-age-children-preteens/explore-saving/): 작은 목표 단위로 나누어 저축, 저축계좌와 이자 이해. [Financial knowledge and decision-making skills](https://www.consumerfinance.gov/consumer-tools/educator-tools/youth-financial-education/learn/financial-knowledge-decision-making-skills/): 필요/원함, 예산, 가격 비교, 현금 흐름과 선택. 자체 작성한 숫자 예제는 실제 이율·물가가 아님.
- SEC Investor.gov [Stocks](https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks), [Bonds](https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds), [What is Risk?](https://www.investor.gov/introduction-investing/investing-basics/what-risk): 주식은 소유 지분, 채권은 발행자에 대한 대여, 손실 가능성·조건·비용. 자산 종류 비교는 기존 [민법 제99조](https://www.law.go.kr/LSW/lsSideInfoP.do?docCls=jo&joBrNo=00&joNo=0099&lsiSeq=284415&urlMode=lsScJoRltInfoR) 및 [Investment options](https://www.investor.gov/introduction-investing/investing-basics/save-and-invest/learn-about-investment-options) 참고. 심화는 부모 동반 개념 학습, 특정 상품 권유·수익 예측·실제 투자 없음.

## v0.67 초3 수학 보강 (2026-12-27)
- [EBS 2022개정 만점왕 3-1](https://primary.ebs.co.kr/course/view?courseId=100006149&left=) 강의 범위: 직사각형/정사각형, 곱셈·나눗셈의 관계, 길이 단위·어림, 초 단위 시간, 분수와 소수. [EBS 2022개정 3-2](https://primary.ebs.co.kr/course/view?courseId=100006156&left=): 가분수와 대분수 양방향 변환, 크기 비교, 곱셈·나눗셈 등. [EBSMath 3학년 과정](https://primary.ebs.co.kr/course/series/list?seriesId=S00086): 원·들이와 무게·그림그래프. 공식 EBS 공개 강의 범위를 기준으로 자체 제작 예제, [NCIC 2022 개정 원문](https://ncic.re.kr/srch/result_more.do?cate=kr_original&order=desc&page=2&search=2022+%EA%B0%9C%EC%A0%95+%EA%B5%90%EC%9C%A1%EA%B3%BC%EC%A0%95+%EC%84%B1%EC%B7%A8%EA%B8%B0%EC%A4%80&searchOp=AND&sort=date) 및 기존 교육부 별책8 코드 대조 참고. 개별 교재별 완전한 매핑은 아님.
- 추가 유형에는 4수03-10 직사각형·정사각형 성질, 4수03-15 길이 단위 선택, 4수03-17/20 들이·무게 단위, 기존 코드의 역연산/분수/소수/그래프 문항 보완 포함. 실제 자·시계·컴퍼스·저울 측정, 자료 직접 수집/그래프 그리기는 향후 실습 필요. 원문 문제·그림 복제 없음.
- 문해력 52주제/156단계 지문(초3 50), 영어 264 표현(초3 52) 기존 상태 그대로. 이번 변경은 초3 수학 우선이며 국어/영어 성취기준 전수검증은 별도.

## v0.69 그림그래프 표현
- 경기도교육청 [2025학년도 3~4학년 2학기 수업·평가 계획 예시](https://www.goe.go.kr/resource/goe/na/bbs_2675/2025/07/f4c15fac-ae7b-46aa-8e16-b8d86b710d44.pdf#page=49) 49쪽(표시 페이지 L1433–1455): 3학년 2학기 그림그래프를 수집·정리·나타내기와 읽기/해석으로 구분. 4수04-01 중 주어진 표에서 그림그래프 부분 구성, 범례 판단을 자체 제작 문제로 추가. 실제 자료를 직접 수집하는 전체 수행평가까지 대체하는 것은 아님.
- 과일, 책, 분리배출 수치는 계산 연습을 위한 가상 표이며 실제 조사 결과가 아님. 그래프/표/교육 그림 직접 제작.

## v0.72 한자 어휘 탐험 (2026-12-27 대조)
국립국어원 한국어기초사전의 한자 표기와 해당 뜻을 대조했다. 사전 문장·삽화 복제 없이 어린이 수준으로 직접 문제 및 해설 작성. 공식 한자 급수·교과 성취기준으로 주장하지 않음.
- 水: [수도](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=64647), [수분](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=65180)
- 學: [학교](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=73276), [학생](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=31670)
- 書: [독서](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=48896), [서점](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=24163)
- 山: [산림](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=61759), [등산](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=40293)
- 日: [일기](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=70780), [일출](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=72622)
- 月: [월요일](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=70069), [월말](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=70003)

## v0.73 한자 어휘 보강 — 국립국어원 (2026-12-27)
v0.72의 12단어 유지, 아래 12단어 추가. 직접 대조한 의미 및 한자 표기에 기반한 자체 예문·빈칸 문제이며 사전 원문과 삽화 복제 없음.
- 人: [인구수](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=72975), [인원](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=70773)
- 木: [목재](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=55881), [목공](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=55846)
- 火: [화재](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=87599), [화산](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=88010)
- 休: [휴식](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=88433), [휴일](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=73252)
- 生: [생물](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=29038), [생명](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=29034)
- 金: [현금](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=73071), [예금](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=71102). 여기서는 돈 관련 의미만 학습(쇠 의미 및 성씨와 구분).

## v0.90 신규 문해력 6주제 (2026-12-27 KST 확인)
아래 기관의 공개 사실 설명을 직접 읽어 독자적인 한국어 지문·보기·해설·부모 대화 질문으로 재구성했다. 원문 번역·사진 복제 없이 사실만 참고하고 삽화는 자체 SVG 개념 그림이다. 전체 교육과정 공식 인증을 의미하지 않는다.

| 주제 | 공식 원천 및 확인 범위 |
|---|---|
| 바닷물 | [NOAA](https://oceanservice.noaa.gov/facts/whysalty.html?v=2) — 바위의 풍화, 강을 통한 성분 이동, 해저 열수 |
| 화석 | [USGS](https://www.usgs.gov/educational-resources/find-a-feature-fossil) — 생물의 몸과 활동 흔적 |
| 돈의 역할 | [한국은행](https://www.bok.or.kr/portal/bbs/B0000216/view.do?menuNo=200647&nttId=165636&pageIndex=) — 교환 매개, 가치 척도, 저장 |
| 태양전지 | [미국 에너지부](https://www.energy.gov/cmei/systems/solar-photovoltaic-technology-basics) — 빛에서 전기, 셀과 패널 |
| 화성 | [NASA](https://science.nasa.gov/asset/hubble/mars-rotation/) — 철 산화와 붉은 표면, 자전 24시간 37분 |
| 천마총 금관 | [국립중앙박물관](https://www.museum.go.kr/MUSEUM/contents/M0202030000.do?exhiSpThemId=4124&listType=list&menuId=past&schM=view) — 신라 금관 형태와 장식 |

영어는 자체 작성한 가상 일상 상황이며 실제 학생의 경험이나 가격 자료를 수집하지 않는다.
