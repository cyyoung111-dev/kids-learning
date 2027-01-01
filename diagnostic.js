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
// v4 placement: 4 domains × 3 ordered difficulty samples. Lower grades
// check part-whole/number sense, not untaught formal fraction notation.
const diagnosticMathAreas93=['수와 연산','분수·수 감각','도형','자료 해석'];
function diagnosticMath93(g){
 const bank={
  1:[
   [['사과 6개와 3개를 모으면 몇 개인가요?','9','6 + 3 = 9','math-add'],['공 13개 중 5개를 꺼내면 몇 개 남나요?','8','13 - 5 = 8','math-sub'],['책 9권에 7권을 더한 뒤 3권을 빌려주면 몇 권인가요?','13','9 + 7 - 3 = 13','math-sub']],
   [['열 개 묶음 하나와 낱개 4개는 모두 몇 개인가요?','14','10 + 4 = 14','math-add'],['20보다 3 큰 수는?','23','20 + 3 = 23','math-add'],['스티커 12개를 두 사람이 똑같이 나누면 한 명당 몇 개인가요?','6','6과 6을 합하면 12','math-add']],
   [['변이 3개인 평면도형을 고르세요.','삼각형','삼각형은 세 변으로 둘러싸여요.','math-shape',['삼각형','사각형','원']],['사각형의 꼭짓점은 몇 개인가요?','4','사각형은 꼭짓점이 4개예요.','math-shape'],['동그란 모양과 네모난 모양을 한 개씩 놓았어요. 꼭짓점의 합은 몇 개인가요?','4','원에는 꼭짓점이 없고 사각형에는 네 개 있어요.','math-shape']],
   [['사과 3개, 배 5개 중 어느 쪽이 더 많은가요?','배','5는 3보다 커요.','math-data',['사과','배','같아요']],['월요일 책 2권, 화요일 책 6권을 읽었어요. 모두 몇 권인가요?','8','2 + 6 = 8','math-data'],['빨강 4개, 파랑 7개, 초록 2개 중 가장 많은 것과 가장 적은 것의 개수 차는?','5','7 - 2 = 5','math-data']]
  ],
  2:[
   [['사과 23개와 배 8개는 모두 몇 개인가요?','31','23 + 8 = 31','math-add'],['책 72권 중 38권을 빌려주면 몇 권 남나요?','34','72 - 38 = 34','math-sub'],['빵 4개씩 6봉지에 담고 3개를 더 놓았어요. 모두 몇 개인가요?','27','4 × 6 + 3 = 27','math-mul']],
   [['100개 묶음 2개와 10개 묶음 3개는 몇 개인가요?','230','200 + 30 = 230','math-add'],['8개의 쿠키를 두 접시에 똑같이 담으면 한 접시에 몇 개인가요?','4','4 + 4 = 8','math-add'],['12개의 사과를 세 접시에 똑같이 담을 때 1접시에 담긴 수는?','4','4 + 4 + 4 = 12','math-mul']],
   [['삼각형의 꼭짓점은 몇 개인가요?','3','삼각형에는 세 꼭짓점이 있어요.','math-shape'],['정사각형의 네 변 길이는 어떤가요?','모두 같아요','정사각형은 네 변의 길이가 같아요.','math-shape',['모두 같아요','두 변만 같아요','모두 달라요']],['삼각형 2개와 사각형 1개의 변의 수를 합하면 몇 개인가요?','10','3 + 3 + 4 = 10','math-shape']],
   [['도서 대출: 월 4권, 화 7권, 수 3권. 가장 많은 날은?','화요일','7권이 가장 많아요.','math-data',['월요일','화요일','수요일']],['월 4권, 화 7권, 수 3권. 세 날 합계는?','14','4 + 7 + 3 = 14','math-data'],['월 4권, 화 7권, 수 3권. 화요일은 수요일보다 몇 권 더 많나요?','4','7 - 3 = 4','math-data']]
  ],
  3:[
   [['책 57권과 48권은 모두 몇 권인가요?','105','57 + 48 = 105','math-add'],['쿠키 35개를 5명에게 똑같이 나누면 한 명당 몇 개인가요?','7','35 ÷ 5 = 7','math-div'],['연필 24자루씩 3묶음에서 15자루를 꺼냈어요. 남은 연필은 몇 자루인가요?','57','24 × 3 - 15 = 57','math-mul']],
   [['케이크를 똑같이 4조각으로 나누었어요. 한 조각은 전체의 얼마인가요?','1/4','전체를 똑같이 4부분으로 나눈 1부분은 1/4이에요.','math-fraction'],['같은 크기의 전체에서 1/5와 3/5 중 더 큰 분수는?','3/5','분모가 같으면 분자가 큰 분수가 더 커요.','math-fraction',['1/5','3/5','같아요']],['피자를 똑같이 8조각으로 나누어 3조각을 먹었어요. 남은 부분을 분수로 쓰세요.','5/8','남은 5조각은 전체 8조각 중 5조각이에요.','math-fraction']],
   [['삼각형의 꼭짓점은 몇 개인가요?','3','삼각형의 꼭짓점은 세 개예요.','math-shape'],['네 각이 모두 직각이고 가로와 세로 길이가 서로 다른 사각형은?','직사각형','네 각이 직각인 사각형이에요.','math-shape',['직사각형','마름모','삼각형']],['원의 중심에서 원 위의 점까지 이은 선분을 무엇이라고 하나요?','반지름','중심과 원 위의 점을 잇는 선분은 반지름이에요.','math-shape']],
   [['도서 대출: 월 7권, 화 11권, 수 5권. 가장 적은 날은?','수요일','5권이 가장 적어요.','math-data',['월요일','화요일','수요일']],['그림그래프에서 책 그림 1개가 5권을 뜻해요. 그림 3개는 몇 권인가요?','15','5 × 3 = 15','math-data'],['그림그래프에서 그림 하나는 4권이에요. A반 그림 5개, B반 그림 3개라면 A반은 몇 권 더 많나요?','8','(5 - 3) × 4 = 8','math-data']]
  ],
  4:[
   [['연필 123자루와 248자루는 모두 몇 자루인가요?','371','123 + 248 = 371','math-add'],['36개씩 8상자에 담으면 몇 개인가요?','288','36 × 8 = 288','math-mul'],['96개를 8명에게 똑같이 나누고 한 명이 5개를 먹었어요. 그 사람은 몇 개 남았나요?','7','96 ÷ 8 - 5 = 7','math-div']],
   [['1/7과 5/7 중 더 큰 분수는?','5/7','같은 분모라면 분자가 큰 것이 더 커요.','math-fraction',['1/7','5/7','같아요']],['2/7 + 3/7의 값은?','5/7','같은 분모끼리는 분자만 더해요.','math-fraction'],['7/9만큼의 주스에서 4/9만큼 마시면 얼마 남나요?','3/9','7/9 - 4/9 = 3/9','math-fraction']],
   [['직각은 몇 도인가요?','90','한 직각의 크기는 90도예요.','math-shape'],['두 각의 크기가 각각 35도와 55도라면 합은 몇 도인가요?','90','35 + 55 = 90','math-shape'],['직사각형의 가로는 7cm, 세로는 3cm예요. 둘레는 몇 cm인가요?','20','(7 + 3) × 2 = 20','math-shape']],
   [['막대그래프에 A반 8명, B반 13명, C반 7명이라고 표시되어 있어요. 가장 많은 반은?','B반','13명이 가장 많아요.','math-data',['A반','B반','C반']],['월 7개, 화 12개, 수 9개. 가장 많은 날과 가장 적은 날의 차이는 몇 개인가요?','5','12 - 7 = 5','math-data'],['목표 30권까지 월 8권, 화 12권을 읽었다면 몇 권 더 읽어야 하나요?','10','30 - (8 + 12) = 10','math-data']]
  ],
  5:[
   [['250원과 175원을 더하면 몇 원인가요?','425','250 + 175 = 425','math-add'],['4500원으로 1200원짜리 빵 3개를 사면 얼마 남나요?','900','4500 - 1200 × 3 = 900','math-sub'],['(18 + 6) × 4 - 12의 값은?','84','24 × 4 - 12 = 84','math-mul']],
   [['1/2와 같은 크기의 분수는?','2/4','분자와 분모를 함께 2배 하면 값이 같아요.','math-fraction',['2/4','1/4','2/3']],['1/2 + 1/4의 값은?','3/4','1/2 = 2/4이므로 3/4예요.','math-fraction'],['3/4m 리본에서 1/3m를 자르면 얼마 남나요?','5/12','9/12 - 4/12 = 5/12','math-fraction']],
   [['직사각형의 가로가 6cm, 세로가 4cm면 넓이는 몇 제곱센티미터인가요?','24','6 × 4 = 24','math-shape'],['밑변 8cm, 높이 5cm인 삼각형의 넓이는 몇 제곱센티미터인가요?','20','8 × 5 ÷ 2 = 20','math-shape'],['가로 5cm, 세로 3cm인 직사각형과 밑변 5cm, 높이 2cm인 삼각형의 넓이를 합하면 몇 제곱센티미터인가요?','20','5 × 3 + 5 × 2 ÷ 2 = 20','math-shape']],
   [['도서 대출: 8권, 12권, 10권. 총 몇 권인가요?','30','8 + 12 + 10 = 30','math-data'],['세 날에 각각 6권, 9권, 15권을 읽었어요. 하루 평균 몇 권인가요?','10','(6 + 9 + 15) ÷ 3 = 10','math-data'],['네 번의 점검 값이 5, 7, 8, 12예요. 평균은 몇인가요?','8','(5 + 7 + 8 + 12) ÷ 4 = 8','math-data']]
  ],
  6:[
   [['4500원으로 1200원짜리 빵 3개를 사면 얼마 남나요?','900','4500 - 1200 × 3 = 900','math-sub'],['2.4 + 3.8은 얼마인가요?','6.2','소수점을 맞추어 더해요.','math-add'],['한 상자에 36개씩 8상자를 나누어 9명에게 똑같이 주면 몇 개인가요?','32','36 × 8 ÷ 9 = 32','math-div']],
   [['2/3와 같은 크기의 분수는?','4/6','분자와 분모를 함께 두 배 하면 같아요.','math-fraction',['4/6','2/6','3/4']],['3/4 × 2/3의 값은?','1/2','6/12 = 1/2','math-fraction'],['3/4L를 1/8L씩 나누면 몇 컵인가요?','6','3/4 ÷ 1/8 = 6','math-fraction']],
   [['가로 7cm, 세로 6cm인 직사각형의 넓이는 몇 제곱센티미터인가요?','42','7 × 6 = 42','math-shape'],['가로 5cm, 세로 4cm, 높이 3cm 직육면체의 부피는 몇 세제곱센티미터인가요?','60','5 × 4 × 3 = 60','math-shape'],['원주율을 3.14로 할 때 지름 10cm인 원의 둘레는 몇 cm인가요?','31.4','3.14 × 10 = 31.4','math-shape']],
   [['월 8권, 화 12권, 수 10권의 평균은 몇 권인가요?','10','(8 + 12 + 10) ÷ 3 = 10','math-data'],['학생 20명 중 5명이 버스를 이용해요. 전체의 몇 퍼센트인가요?','25','5 ÷ 20 × 100 = 25%','math-data'],['30명 중 40%가 도보, 나머지가 버스를 이용했어요. 버스를 이용한 학생은 몇 명인가요?','18','30 × 0.6 = 18','math-data']]
  ]
 };
 return bank[diagnosticGrade(g)].flatMap((rows,j)=>rows.map(([q,answer,ex,unit,opts],level)=>({q,answer,ex,unit,subject:'수학',diagnosticArea93:diagnosticMathAreas93[j],diagnosticLevel93:level,...(opts?{opts}:{})})));
}
function diagnosticAreaScore93(results){
 const correct=results.filter(v=>v===true).length,skipped=results.filter(v=>v===null).length;
 const level=results[0]===true&&results[1]===true?(results[2]===true?2:1):0;
 return {total:3,correct,skipped,level,results:results.slice()};
}
function diagnosticMathLevel93(skills){
 const a=diagnosticMathAreas93.map(k=>skills[k]);
 const correct=a.reduce((n,x)=>n+x.correct,0);
 return correct>=10&&a.every(x=>x.level>=1)&&a.filter(x=>x.level===2).length>=2?2:correct>=6&&a.filter(x=>x.results[0]===true).length>=3&&a.some(x=>x.level>=1)?1:0
}
function diagnosticCurrentVersion93(){return 6}
function diagnosticReadingLegacy(g){
 const ids=g===1?['legacy-fact-0','hands','water','kimjang','reuse']:g===2?['legacy-fact-1','hands','kimjang','reuse','hwaseong']:g<=4?['water','hwaseong','artemis','budget','risk']:['artemis','hwaseong','stock','bond','diversify'];
 return ids.map((id,i)=>{const r=factualTopics.find(x=>x[0]===id);const q={q:r[3]+'\n'+r[4],opts:r[5],answer:r[5][r[6]],ex:r[7],src:r[8]+': '+r[9],sourceVerified:true,sourceReviewed:'2026-12-26',topic:r[2],contentId:r[0],subject:'문해력',unit:r[2].startsWith('경제')?'reading-economy':'reading-facts'};return i%2?toShortReading(q):q})
}
// v2 reading placement: short literal -> standard short/reason -> extended reason.
// v1 is frozen for resumed sessions and prior diagnostic records.
function diagnosticReading(g,version=2){
 if(version===1)return diagnosticReadingLegacy(g);
 const ids=version>=4&&g===3?['reuse','lava','hwaseong','tides','bees']:g===1?['hands','bees','water','kimjang','legacy-fact-0']:g===2?['hands','bees','hwaseong','cheomseongdae','seasons']:g===3?['reuse','lava','hwaseong','tides','stock']:g===4?['bees','jeju','tides','stock','compound']:['water','jeju','artemis','compound','diversify'];
 const tiers=[0,0,1,1,2],types=[0,0,1,2,2];
 return ids.map((id,i)=>{const r=readingBank12.find(x=>x.id===id),tier=tiers[i],v=r.variants[types[i]],base={q:r.passages[tier]+'\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,sourceVerified:true,sourceReviewed:'2026-12-26',readingBank:12,readingTier:tier,readingSkill:v.skill,topic:r.topic,contentId:id,subject:'문해력',unit:r.topic.startsWith('경제')?'reading-economy':'reading-facts'};return v.opts?{...base,opts:v.opts.slice() }:{...base,responseType:'short',aliases:v.aliases.slice()}})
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
// v5: three distinct samples per reading/English area, with written
// expression separated from speech assessment (no automatic pronunciation score).
function diagnosticReading138(g){
 const pool=readingPool93(g,1).filter(r=>!r.topic.startsWith('경제')),used=new Set(),rows=[];
 for(let type=0;type<3;type++)for(let j=0;j<3;j++){
  const eligible=pool.filter(r=>!used.has(r.id)&&r.variants[type]);
  const r=eligible[(g*3+type*5+j)%eligible.length];if(!r)throw Error('diagnostic reading pool incomplete');used.add(r.id);
  const tier=type===0?j:type===1?1+(j===2?1:0):1+(j>0?1:0),v=r.variants[type],base={q:r.passages[tier]+'\n'+v.prompt,answer:v.answer,ex:v.ex,src:r.source,sourceVerified:true,sourceReviewed:r.reviewed||'2026-12-26',readingBank:newReading16.some(t=>t.id===r.id)?16:15,readingTier:tier,readingSkill:v.skill,topic:r.topic,contentId:r.id,subject:'문해력',unit:'reading-facts'};
  rows.push(reviseReadingChoices93(v.opts?{...base,opts:v.opts.slice()}:{...base,responseType:'short',aliases:v.aliases.slice()}));
 }
 return rows
}
function diagnosticEnglish138(g){
 const pool=english16Pool(g),skills=['듣기 이해','읽기 이해','표현 연습'],indices=[[0,3,6],[4,7,10],[8,13,17]];
 return skills.flatMap((skill,k)=>indices[k].map((i,j)=>({...english16Question(pool[i],pool,skill,2,g,'placement138-'+g+'-'+k+'-'+j,false),subject:'영어'})))
}
function diagnosticLanguageLevel138(skills){
 const rows=Object.values(skills),n=rows.reduce((sum,r)=>sum+r.correct,0),strong=rows.filter(r=>r.correct>=2).length;
 return n>=8&&strong===3?2:n>=6&&strong>=2?1:0;
}
function diagnosticBank(g,version=3){g=diagnosticGrade(g);if(version===6)return diagnosticBank(g,5).map((q,i)=>schoolFourth139(q,q.subject,g,'diagnostic6:'+g+':'+i));return [...(version>=5?diagnosticReading138(g):version>=4?diagnosticReading(g,version).map(reviseReadingChoices93):diagnosticReading(g,version)),...(version>=4?diagnosticMath93(g):diagnosticMath(g)),...(version>=5?diagnosticEnglish138(g):version>=3?diagnosticEnglish16(g):diagnosticEnglish(g))]}
function scoreDiagnostic(g,results,day,version=3){
 if(![1,2,3,4,5,6].includes(version))return null;const qs=diagnosticBank(g,version);if(!Array.isArray(results)||results.length!==qs.length||!results.every(v=>v===true||v===false||v===null))return null;
 const scores={};for(const s of diagnosticSubjects){const rows=results.filter((_,i)=>qs[i].subject===s),correct=rows.filter(v=>v===true).length,skipped=rows.filter(v=>v===null).length;scores[s]={total:rows.length,correct,skipped,level:correct===5?2:correct>=3?1:0}}
 const record={version,grade:diagnosticGrade(g),day,scores};
 if(version>=4){
  record.mathSkills=Object.fromEntries(diagnosticMathAreas93.map(k=>[k,diagnosticAreaScore93(results.filter((_,i)=>qs[i].diagnosticArea93===k))]));
  scores.수학.level=diagnosticMathLevel93(record.mathSkills);
 }
 if(version>=2){const readingSkills={};for(let i=0;i<qs.length&&qs[i].subject==='문해력';i++){const skill=qs[i].readingSkill,t=readingSkills[skill]||{total:0,correct:0,skipped:0};t.total++;t.correct+=Number(results[i]===true);t.skipped+=Number(results[i]===null);readingSkills[skill]=t}record.readingSkills=readingSkills}
 if(version>=3){const englishSkills={};for(let i=qs.findIndex(q=>q.subject==='영어');i<qs.length;i++){const skill=qs[i].englishSkill,t=englishSkills[skill]||{total:0,correct:0,skipped:0};t.total++;t.correct+=Number(results[i]===true);t.skipped+=Number(results[i]===null);englishSkills[skill]=t}record.englishSkills=englishSkills}
 if(version>=5){scores.문해력.level=diagnosticLanguageLevel138(record.readingSkills);scores.영어.level=diagnosticLanguageLevel138(record.englishSkills)}
 return record
}
// Keep original result totals and correct/incorrect history intact, but
// exclude any material heard from independent reading recommendations.
function diagnosticReadingSupportSummary146(d){
 const groups=new Map();
 for(const i of new Set(d.readingSupportModes146||[])){
  const q=d.qs?.[i];if(!Number.isInteger(i)||i<0||i>=d.results.length||!isReadingPrompt146(q))continue;
  const subject=q.subject,skill=(subject==='문해력'&&d.version>=2?q.readingSkill:subject==='영어'&&d.version>=3?q.englishSkill:null)||null;if(!['문해력','영어'].includes(subject))continue;
  const key=subject+'|'+skill,row=groups.get(key)||{subject,skill,total:0,correct:0,skipped:0};
  row.total++;row.correct+=Number(d.results[i]===true);row.skipped+=Number(d.results[i]===null);groups.set(key,row)
 }
 return Array.from(groups.values())
}
function diagnosticReadingExcluded146(d,subject,skill=null){
 const rows=(d?.readingSupport146||[]).filter(x=>x.subject===subject&&(skill===null||x.skill===skill));
 return rows.reduce((a,x)=>({total:a.total+x.total,correct:a.correct+x.correct,skipped:a.skipped+x.skipped}),{total:0,correct:0,skipped:0})
}
function diagnosticExcluded146(d,subject){
 const r=diagnosticReadingExcluded146(d,subject),l=subject==='영어'?diagnosticListeningExcluded94(d):{total:0,correct:0,skipped:0};
 return {total:r.total+l.total,correct:r.correct+l.correct,skipped:r.skipped+l.skipped}
}
function diagnosticIndependentSkill146(d,subject,skill){
 const r=(subject==='문해력'?d?.readingSkills:d?.englishSkills)?.[skill];if(!r)return {total:0,correct:0,skipped:0};
 const x=subject==='영어'&&skill==='듣기 이해'?diagnosticListeningExcluded94(d):diagnosticReadingExcluded146(d,subject,skill);
 return {total:r.total-x.total,correct:r.correct-x.correct,skipped:r.skipped-x.skipped}
}
function validDiagnosticReadingSupport146(d){
 if(d.readingSupport146===undefined)return true;
 const a=d.readingSupport146,keys=new Set();if(!Array.isArray(a)||!a.length||a.length>4)return false;
 const bounded=(x,r)=>!!r&&['total','correct','skipped'].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0&&x[k]<=r[k])&&x.total>0&&x.correct+x.skipped<=x.total&&x.total-x.correct-x.skipped<=r.total-r.correct-r.skipped;
 for(const x of a){
  if(!x||!['문해력','영어'].includes(x.subject)||x.subject==='영어'&&x.skill!=='읽기 이해')return false;
  const skills=x.subject==='문해력'?d.readingSkills:d.englishSkills;
  // v1 did not record skill subdivisions; later versions must match one.
  if(skills?!Object.hasOwn(skills,x.skill):x.skill!==null)return false;
  const key=x.subject+'|'+x.skill;if(keys.has(key)||!bounded(x,skills?skills[x.skill]:d.scores[x.subject]))return false;keys.add(key)
 }
 for(const s of ['문해력','영어']){const x=diagnosticExcluded146(d,s);if(x.total&&!bounded(x,d.scores[s]))return false}
 return true
}
function diagnosticReadingSupportReport146(d){
 const n=diagnosticReadingExcluded146(d,'문해력').total,e=diagnosticReadingExcluded146(d,'영어').total;
 return n||e?'<p class="muted">음성 도움 문항 · 문해력 '+n+'개, 영어 읽기 '+e+'개. 전체 풀이 결과는 유지하며 독립 읽기 추천과 구분합니다.</p>':''
}
function validDiagnostic(d){
 if(!(!!d&&[1,2,3,4,5,6].includes(d.version)&&diagnosticGrade(d.grade)===d.grade&&typeof d.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d.day)&&diagnosticSubjects.every(s=>{const v=d.scores?.[s];const math4=d.version>=4&&s==='수학',total=math4?12:d.version>=5?9:5;return v?.total===total&&Number.isInteger(v.correct)&&Number.isInteger(v.skipped)&&v.correct>=0&&v.skipped>=0&&v.correct+v.skipped<=total&&(math4||d.version>=5?[0,1,2].includes(v.level):v.level===(v.correct===5?2:v.correct>=3?1:0))})))return false;
 if(d.version<3&&(d.listeningSubstitute!==undefined||d.listeningUnverified94!==undefined))return false;
 if(d.version>=4){
  const m=d.mathSkills;if(!m||Object.keys(m).length!==4)return false;
  let correct=0,skipped=0;
  for(const k of diagnosticMathAreas93){const t=m[k];if(!t||!Array.isArray(t.results)||t.results.length!==3||!t.results.every(v=>v===true||v===false||v===null))return false;const x=diagnosticAreaScore93(t.results);if(['total','correct','skipped','level'].some(f=>t[f]!==x[f]))return false;correct+=t.correct;skipped+=t.skipped}
  if(correct!==d.scores.수학.correct||skipped!==d.scores.수학.skipped||diagnosticMathLevel93(m)!==d.scores.수학.level)return false;
 }
 if(d.version===1)return validDiagnosticReadingSupport146(d);
 const expected=d.version>=5?{'글 속 단서 찾기':3,'핵심 내용 짧게 답하기':3,'이유·관계 생각하기':3}:{'글 속 단서 찾기':2,'핵심 내용 짧게 답하기':1,'이유·관계 생각하기':2};
 if(!d.readingSkills||Object.keys(d.readingSkills).length!==3)return false;
 let correct=0,skipped=0;for(const [k,n] of Object.entries(expected)){const t=d.readingSkills[k];if(!t||t.total!==n||!Number.isInteger(t.correct)||!Number.isInteger(t.skipped)||t.correct<0||t.skipped<0||t.correct+t.skipped>n)return false;correct+=t.correct;skipped+=t.skipped}
 if(correct!==d.scores.문해력.correct||skipped!==d.scores.문해력.skipped||d.version>=5&&d.scores.문해력.level!==diagnosticLanguageLevel138(d.readingSkills))return false;
 if(d.version===2)return validDiagnosticReadingSupport146(d);
 if(!d.englishSkills||Object.keys(d.englishSkills).length!==3)return false;
 correct=0;skipped=0;for(const [k,n] of Object.entries(d.version>=5?{'듣기 이해':3,'읽기 이해':3,'표현 연습':3}:{'듣기 이해':2,'읽기 이해':2,'표현 연습':1})){const t=d.englishSkills[k];if(!t||t.total!==n||!Number.isInteger(t.correct)||!Number.isInteger(t.skipped)||t.correct<0||t.skipped<0||t.correct+t.skipped>n)return false;correct+=t.correct;skipped+=t.skipped}
 const listening=d.englishSkills['듣기 이해'],sets=[d.listeningSubstitute,d.listeningUnverified94].filter(x=>x!==undefined);
 if(sets.some(x=>!x||!['total','correct','skipped'].every(k=>Number.isInteger(x[k])&&x[k]>=0)||x.correct+x.skipped>x.total))return false;
 const sub=diagnosticListeningExcluded94(d);
 if(sub.total>listening.total||sub.correct>listening.correct||sub.skipped>listening.skipped||sub.total-sub.correct-sub.skipped>listening.total-listening.correct-listening.skipped)return false;
 return validDiagnosticReadingSupport146(d)&&correct===d.scores.영어.correct&&skipped===d.scores.영어.skipped&&(d.version<5||d.scores.영어.level===diagnosticLanguageLevel138(d.englishSkills))
}
function diagnosticListeningExcluded94(d){return ['total','correct','skipped'].reduce((r,k)=>(r[k]=(d?.listeningSubstitute?.[k]||0)+(d?.listeningUnverified94?.[k]||0),r),{})}
function diagnosticLevel82(d,subject){
 const score=d?.scores?.[subject],sub=diagnosticExcluded146(d,subject);if(!score)return 1;if(!sub?.total)return score.level;
 const n=score.total-sub.total,correct=score.correct-sub.correct;
 // Text-accessibility substitutes are not independent listening evidence.
 // Do not promote to the highest general level from incomplete diagnosis.
 return n>=3&&correct/n<.6?0:1
}
function diagnosticRecommendation(subject,g){const d=state.diagnostic;return validDiagnostic(d)&&d.grade===diagnosticGrade(g)?diagnosticLevel82(d,subject):1}
function diagnosticOfferNeeded(){if(preschoolActive())return false;return !validDiagnostic(state.diagnostic)||state.diagnostic.grade!==diagnosticGrade(grade(today()))}
function diagnosticHasPending(){const g=diagnosticGrade(grade(today()));return !!(readDraft(activeProfile,'diagnostic-progress')||readDraft(activeProfile,'diagnostic-answer:'+g+':0')||readDraft(activeProfile,'diagnostic-answer:v2:'+g+':0')||readDraft(activeProfile,'diagnostic-answer:v3:'+g+':0')||readDraft(activeProfile,'diagnostic-answer:v4:'+g+':0')||readDraft(activeProfile,'diagnostic-answer:v5:'+g+':0')||readDraft(activeProfile,'diagnostic-answer:v6:'+g+':0'))}
function diagnosticOffer(){
 markMainMenu("child-home");draftReset();current=null;$('app').innerHTML='<span id="kids-cloud-idle-home" hidden></span><p id="kids-cloud-child-status" role="status" hidden></p><section class="diagnostic-intro"><h2>학습 시작 전 기초 진단</h2><button class="diagnostic-start" onclick="startDiagnostic()">'+(diagnosticHasPending()?'기초 진단 이어하기':'기초 진단 시작')+'</button><p>문해력·수학·영어 30문항으로 나에게 맞는 난이도를 찾아요. 수학은 네 영역을 짧게 살펴요. 이전에 시작한 진단은 그대로 이어가요. 모르면 모르겠어요를 눌러도 돼요.</p><button id="child-diary" class="diary-open142" type="button" onclick="diaryScreen138()">📔 일기 쓰기</button></section>';if(typeof placeAppForIntro==='function')placeAppForIntro(true);if(typeof kidsAutoIdleEntered==='function')kidsAutoIdleEntered()
}

let diagnosticSession=null;
function startDiagnostic(){
 if(parentMode||holdLearning())return;if(preschoolActive()){preschoolHome();return}if(typeof placeAppForIntro==='function')placeAppForIntro(false);stopVoice();practiceSession=null;draftReset();
 const g=diagnosticGrade(grade(today()));let prev;
 try{prev=JSON.parse(readDraft(activeProfile,'diagnostic-progress')?.progress||'null')}catch{}
 const savedVersion=[2,3,4,5,6].includes(prev?.bankVersion)?prev.bankVersion:1;
 const validProgress=prev?.grade===g&&Array.isArray(prev.results)&&prev.results.length<=diagnosticBank(g,savedVersion).length&&prev.results.every(v=>v===true||v===false||v===null)&&(prev.index===undefined||prev.index===prev.results.length);if(prev?.grade===g&&prev.index!==undefined&&!validProgress){$('app').innerHTML='<section><h2>진단 진행 기록 확인 필요</h2><p>저장된 문항 번호가 일치하지 않아 진행 기록을 덮어쓰지 않았어요. 부모 설정에서 백업을 확인해 주세요.</p><button onclick="navigate(home)">나가기</button></section>';return}
 const existingV1Answer=!!readDraft(activeProfile,'diagnostic-answer:'+g+':0');
 const existingV2Answer=!!readDraft(activeProfile,'diagnostic-answer:v2:'+g+':0');
 const existingV3Answer=!!readDraft(activeProfile,'diagnostic-answer:v3:'+g+':0');
 const existingV4Answer=!!readDraft(activeProfile,'diagnostic-answer:v4:'+g+':0');
 const existingV5Answer=!!readDraft(activeProfile,'diagnostic-answer:v5:'+g+':0');const version=validProgress?savedVersion:existingV1Answer?1:existingV2Answer?2:existingV3Answer?3:existingV4Answer?4:existingV5Answer?5:diagnosticCurrentVersion93();
 const qs=diagnosticBank(g,version),results=validProgress?prev.results:[];
 const textModes=validProgress&&Array.isArray(prev.textModes)?prev.textModes.filter((n,i,a)=>Number.isInteger(n)&&n>=0&&n<results.length&&qs[n]?.englishSkill==='듣기 이해'&&a.indexOf(n)===i):[];const unverifiedModes=validProgress&&Array.isArray(prev.unverifiedModes)?prev.unverifiedModes.filter((n,i,a)=>Number.isInteger(n)&&n>=0&&n<results.length&&qs[n]?.englishSkill==='듣기 이해'&&!textModes.includes(n)&&a.indexOf(n)===i):[];const readingSupportModes146=validProgress&&Array.isArray(prev.readingSupportModes146)?prev.readingSupportModes146.filter((n,i,a)=>Number.isInteger(n)&&n>=0&&n<results.length&&isReadingPrompt146(qs[n])&&a.indexOf(n)===i):[];diagnosticSession={grade:g,version,qs,results,textModes,unverifiedModes,readingSupportModes146};renderDiagnostic()
}
function diagnosticPrompt138(q){return diagnosticSession?.version>=5&&q?.englishSkill==='읽기 이해'?'영어 문장을 직접 읽고 알맞은 뜻을 골라요.':listeningPrompt93(q)}
function renderDiagnostic(){
 const d=diagnosticSession;if(!d)return;
 if(d.results.length===d.qs.length){finishDiagnostic();return}
 stopVoice();const i=d.results.length;current=d.qs[i];
 $('app').innerHTML='<section class="study-screen" data-study-kind="diagnostic"><h2>기초 진단 · '+current.subject+' ('+(i+1)+' / '+d.qs.length+')</h2><progress max="'+d.qs.length+'" value="'+i+'"></progress><div id="question-art"></div><p id="diag-reading-skill" class="muted" hidden></p><div id="q"></div><button onclick="readStudyPrompt146(current,true)">문제 듣기</button>'+(current.audio&&!(d.version>=3&&answerAudioReveals(current))&&!(d.version>=5&&current.englishSkill==='읽기 이해')?'<button onclick="readAnswerAudio()">영어 듣기</button>':'')+englishTranscriptControls(current)+'<div class="answer-choices">'+(current.opts||[]).map((_,j)=>'<button id="diag-choice-'+j+'" onclick="selectStudyChoice('+j+')"></button>').join('')+'</div><input id="answer" placeholder="답을 입력하세요"><button onclick="listen()">말로 답하기</button><button data-study-submit onclick="diagnosticAnswer($(\'answer\').value)">답 확인하고 다음</button><button onclick="diagnosticAnswer(\'\',true)">모르겠어요 · 다음</button><button onclick="navigate(home)">잠시 쉬기</button><p id="feedback" aria-live="polite"></p></section>';
 renderLearningText(current,current.subject);if(current.readingBank===12){$('diag-reading-skill').hidden=false;$('diag-reading-skill').textContent=['기초 지문','기본 지문','도전 지문'][current.readingTier]+' · '+current.readingSkill}renderQuestionArt(current,current.subject);(current.opts||[]).forEach((v,j)=>$('diag-choice-'+j).textContent=v);
 draftBind({key:'diagnostic-answer:'+(d.version===1?'':'v'+d.version+':')+d.grade+':'+i,ids:['answer','listening-mode','reading-support146']});if(typeof restoreListeningMode==='function')restoreListeningMode(current);syncStudyLayout(current,current.subject);syncStudyChoice()
}
function diagnosticAnswer(a,skip=false){
 const d=diagnosticSession;if(!d||parentMode||!current||d.qs[d.results.length]!==current||holdLearning())return;
 if(!skip&&!a.trim()){studyFeedback('답을 입력하거나 보기를 선택해 주세요. 모르면 모르겠어요를 눌러도 돼요.');return}
 stopVoice();const results=[...d.results,skip?null:matchesQuestion(a,current)],textModes=[...(d.textModes||[]),...(current.listeningMode==='text'&&current.englishSkill==='듣기 이해'?[d.results.length]:[])],unverifiedModes=[...(d.unverifiedModes||[]),...(current.englishSkill==='듣기 이해'&&!['text','listening'].includes(current.listeningMode)?[d.results.length]:[])];
 const readingSupportModes146=[...(d.readingSupportModes146||[]),...(current.readingSupport146==='audio'&&isReadingPrompt146(current)?[d.results.length]:[])];
 if(!writeDraft(activeProfile,'diagnostic-progress',{progress:JSON.stringify({grade:d.grade,bankVersion:d.version,index:results.length,results,textModes,unverifiedModes,readingSupportModes146})})){studyFeedback('진행 저장을 확인하지 못했어요. 이 화면에서 다시 시도해 주세요.');return}
 draftClear();d.results=results;d.textModes=textModes;d.unverifiedModes=unverifiedModes;d.readingSupportModes146=readingSupportModes146;renderDiagnostic()
}
function finishDiagnostic(){
 const d=diagnosticSession,res=scoreDiagnostic(d.grade,d.results,today(),d.version);if(!validDiagnostic(res))return;
 if(d.version>=3){const textModes=d.textModes||[];res.listeningSubstitute={total:textModes.length,correct:textModes.filter(i=>d.results[i]===true).length,skipped:textModes.filter(i=>d.results[i]===null).length};const unknown=d.unverifiedModes||[];res.listeningUnverified94={total:unknown.length,correct:unknown.filter(i=>d.results[i]===true).length,skipped:unknown.filter(i=>d.results[i]===null).length}}const support=diagnosticReadingSupportSummary146(d);if(support.length)res.readingSupport146=support;if(!validDiagnostic(res))return;const previous=state.diagnostic;state.diagnostic=res;const prior=state.records[today()],refreshed=refreshDiagnosticPlan(today(),true);if(!save(true)){if(previous===undefined)delete state.diagnostic;else state.diagnostic=previous;if(prior===undefined)delete state.records[today()];else state.records[today()]=prior;const safe=studySaveRetrySafe();$('app').innerHTML='<section><h2>진단 저장 확인 필요</h2><p>기존 기록은 유지했어요.</p>'+(safe?'<button onclick="finishDiagnostic()">진단 결과 다시 저장</button>':'<p>부모 모드에서 백업을 확인해 주세요.</p>')+'</section>';return}
 removeDraft(activeProfile,'diagnostic-progress');diagnosticSession=null;draftReset();current=null;
 $('app').innerHTML='<section><h2>기초 진단 완료!</h2><p>수고했어요. '+(refreshed?'오늘 아직 풀지 않은 계획을 새 난이도로 다시 만들었어요.':prior?'오늘 풀이하거나 입력 중인 기록이 있어 그대로 유지해요. 다음 새 날짜부터 반영합니다.':'첫 학습 계획부터 알맞은 난이도로 출발해요.')+' 부모 모드에서 추천을 볼 수 있어요.</p><button onclick="navigate(home)">학습 시작</button></section>'
}
function diagnosticReport(){
 if(preschoolActive())return '<h3>입학 전 놀이 참여</h3><p>놀이한 날짜 '+(state.preschoolDays||[]).length+'일 · 정답률이나 등급은 매기지 않습니다.</p>';const d=state.diagnostic;if(!validDiagnostic(d))return '<h3>기초 진단</h3><p>아직 진단 결과가 없어요. 아이 화면에서 시작할 수 있습니다.</p>';
 const levels=['기초','기본','응용'];return '<h3>기초 진단 ('+d.day+' · 추천 시작 수준)</h3>'+diagnosticSubjects.map(s=>{const r=d.scores[s];return '<p>'+s+' '+r.correct+'/'+r.total+' · 건너뜀 '+r.skipped+' · '+levels[diagnosticLevel82(d,s)]+' 추천'+(s==='영어'&&diagnosticListeningExcluded94(d).total?(d.listeningUnverified94?.total?' (글 대체·재생 미확인 제외)':' (글 대체 제외·추가 확인)'):'')+'</p>'}).join('')+(d.version>=2?'<h4>문해력 영역별 시작 점검</h4>'+['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기'].map(k=>'<p>'+k+' · '+diagnosticIndependentSkill146(d,'문해력',k).correct+'/'+diagnosticIndependentSkill146(d,'문해력',k).total+'</p>').join(''):'')+(d.version>=4?diagnosticMathReport93(d):'')+(d.version>=3?'<h4>영어 영역별 시작 점검</h4>'+english16Skills.map(k=>{const r=d.englishSkills[k],sub=k==='듣기 이해'?diagnosticListeningExcluded94(d):diagnosticReadingExcluded146(d,'영어',k),txt=k==='듣기 이해'?d.listeningSubstitute:null,unk=k==='듣기 이해'?d.listeningUnverified94:null;return '<p>'+k+(k==='듣기 이해'&&!d.listeningSubstitute?' (이전 대체 여부 미기록)':'')+' · '+(r.correct-(sub?.correct||0))+'/'+(r.total-(sub?.total||0))+'</p>'+(txt?.total?'<p>글로 보기 대체 · '+txt.correct+'/'+txt.total+'</p>':'')+(unk?.total?'<p>음성 재생 미확인 · '+unk.correct+'/'+unk.total+'</p>':'')}).join('')+'<p class="muted">듣기 대신 문장 보기도 가능하며, 표현은 문장 구성 확인일 뿐 말하기·발음 능력의 점수가 아닙니다.</p>':'')+diagnosticReadingSupportReport146(d)+'<p class="muted">'+(d.version>=5?'문해력·영어 9문항씩, 수학 12문항의 영역별 시작 점검이며':d.version===4?'문해력·영어 5문항씩, 수학 12문항의 영역별 시작 점검이며':'5문항씩 보는 짧은 기초 점검이며')+' 능력 판정이나 학교 성적이 아닙니다.'+(d.version>=2?' 문해력은 단계별 글과 사실·핵심·추론을 살핍니다.':'')+' 기존 수동 난이도 설정을 우선하고 이후 학습 이력으로 조절합니다.</p>';
}

function diagnosticMathReport93(d){if(!validDiagnostic(d)||d.version<4)return '';return '<h4>수학 영역별 시작 점검</h4>'+diagnosticMathAreas93.map(k=>{const r=d.mathSkills[k];return '<p>'+k+' · '+r.correct+'/'+r.total+' · '+['기초부터 확인','기본 학습','응용 가능'][r.level]+'</p>'}).join('')+'<p class="muted">영역별 세 문항의 시작 점검입니다. 아직 배우지 않은 개념은 모르겠어요를 눌러도 돼요.</p>'}
