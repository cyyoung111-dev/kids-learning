// Stable question contract. Existing snapshots remain unchanged.
const units=[{id:'reading-economy',subject:'문해력',name:'경제와 자산'},{id:'reading-facts',subject:'문해력',name:'사실과 근거'},{id:'reading-hanja',subject:'문해력',name:'한자 어휘'},{id:'math-add',subject:'수학',name:'덧셈'},{id:'math-sub',subject:'수학',name:'뺄셈'},{id:'math-money',subject:'수학',name:'생활 속 돈 계산'},{id:'math-mul',subject:'수학',name:'곱셈'},{id:'math-div',subject:'수학',name:'나눗셈'},{id:'math-time',subject:'수학',name:'시간 계산'},{id:'english-words',subject:'영어',name:'단어와 표현'},{id:'math-shape',subject:'수학',name:'도형'},{id:'math-length',subject:'수학',name:'길이'},{id:'math-fraction',subject:'수학',name:'분수'},{id:'math-decimal',subject:'수학',name:'소수'},{id:'math-mass',subject:'수학',name:'들이와 무게'},{id:'math-data',subject:'수학',name:'자료 읽기'},{id:'english-dialogue',subject:'영어',name:'생활 영어 회화'},{id:'math-big-number',subject:'수학',name:'큰 수와 자릿값'},{id:'math-angle',subject:'수학',name:'각도'},{id:'math-pattern',subject:'수학',name:'규칙과 대응'},{id:'math-transform',subject:'수학',name:'평면도형 이동'},{id:'math-polygon',subject:'수학',name:'다각형'},{id:'math-mixed',subject:'수학',name:'혼합 계산'},{id:'math-factors',subject:'수학',name:'약수와 배수'},{id:'math-equivalent',subject:'수학',name:'약분과 통분'},{id:'math-area',subject:'수학',name:'둘레와 넓이'},{id:'math-rounding',subject:'수학',name:'수의 범위와 어림'},{id:'math-solid',subject:'수학',name:'입체도형'},{id:'math-average',subject:'수학',name:'평균'},{id:'math-probability',subject:'수학',name:'가능성'},{id:'math-ratio',subject:'수학',name:'비와 비율'},{id:'math-volume',subject:'수학',name:'겉넓이와 부피'},{id:'math-proportion',subject:'수학',name:'비례 배분'},{id:'math-circle',subject:'수학',name:'원의 둘레와 넓이'}];
function questionUnit(s,q){if(s==='문해력')return q.unit==='reading-economy'?'reading-economy':'reading-facts';if(s==='영어')return q.unit==='english-dialogue'?'english-dialogue':'english-words';if(units.some(u=>u.subject===s&&u.id===q.unit))return q.unit;return q.ex.includes('×')?'math-mul':q.q.includes('원')?'math-money':q.ex.includes(' - ')?'math-sub':'math-add'}
function validQuestion(q){return !!q&&(q.mathDataBank==null||q.mathDataBank===26&&validMathData26(q))&&(q.graph23==null||validGraph23(q))&&(q.story17==null||validStory17(q.story17))&&(q.place20==null||validPlace20(q.place20)&&q.unit===math20Unit(place20Skill(q.place20))&&q.answer===String(q.place20.op==='+'?q.place20.a+q.place20.b:q.place20.a-q.place20.b))&&['q','answer','ex'].every(k=>typeof q[k]==='string'&&q[k].trim())&&(!q.opts||(Array.isArray(q.opts)&&q.opts.every(x=>typeof x==='string')&&q.opts.includes(q.answer)))&&(q.aliases==null||(Array.isArray(q.aliases)&&q.aliases.length<=12&&q.aliases.every(x=>typeof x==='string'&&!!x.trim()&&x.length<=100)))}
function makeQuestion(context,index){const v=context.plan.version,level=context.plan.levels?.[context.subject]??1;let q=context.subject==='문해력'&&v>=28?makeReading93(context.plan.grade,context.date,index,level,context.plan.readingOrder,context.plan.readingFocus):context.subject==='문해력'&&v>=27?makeReading16(context.plan.grade,context.date,index,level,context.plan.readingOrder,context.plan.readingFocus):context.subject==='문해력'&&v>=22?makeReading15(context.plan.grade,context.date,index,level,context.plan.readingOrder,context.plan.readingFocus):context.subject==='문해력'&&v>=18?makeReading14(context.plan.grade,context.date,index,level,context.plan.readingOrder,context.plan.readingFocus):context.subject==='문해력'&&v>=13?makeReading13(context.plan.grade,context.date,index,level,context.plan.readingOrder,context.plan.readingFocus):context.subject==='문해력'&&v>=12?makeReading12(context.plan.grade,context.date,index,level,context.plan.readingOrder,context.plan.readingFocus):context.subject==='문해력'&&v>=11?makeReading11(readingGradeForLevel(context.plan.grade,level),context.date,index,level):context.subject==='문해력'&&v>=7?factualQuestion(v>=9?readingGradeForLevel(context.plan.grade,level):context.plan.grade,context.date,index):context.subject==='수학'&&v>=26?generateMath24(context,index):context.subject==='수학'&&v>=25?generateMath23(context,index):context.subject==='수학'&&v>=24?generateMath22(context,index):context.subject==='수학'&&v>=21?generateMath21(context,index):context.subject==='수학'&&v>=20?generateMath20(context,index):context.subject==='수학'&&v>=17?generateMath17(context,index):context.subject==='수학'&&v>=15?generateMath15(context,index):context.subject==='수학'&&v>=14?generateMath14(context,index):context.subject==='수학'&&v>=10?generateMath10(context,index):context.subject==='수학'&&v>=9?generateMath9(context,index):context.subject==='영어'&&v>=27?generateEnglish90(context,index):context.subject==='영어'&&v>=23?generateEnglish20(context,index):context.subject==='영어'&&v>=19?generateEnglish19(context,index):context.subject==='영어'&&v>=16?generateEnglish16(context,index):context.subject==='영어'&&v>=10?generateEnglish10(context,index):generateLegacy(context,index);if(context.subject==='수학'&&context.plan.mathVariants124===true&&context.plan.grade>=4&&q?.unit){q=mathProbeVariant124(context.plan,context.date,{grade:context.plan.grade,term:mathContentTerm120(context),level,index,unit:q.unit,variant124:true})}if(context.subject==='문해력'&&v<11&&(v===8&&index%2===1||v>=9&&(level===1&&index%2===1||level===2&&index%4!==0)))q=toShortReading(q);if(context.subject==='문해력'&&context.plan.readingExtension109===true)q=extendReading109(q,context.plan.grade);if(context.subject==='문해력'&&context.plan.readingExtension111===true)q=extendReading111(q,context.plan.grade);if(context.subject==='문해력'&&context.plan.readingGuided112===true)q=extendGuided112(q,context.plan.grade,context.date);if(context.subject==='문해력'&&context.plan.readingDeep113===true)q=extendDeep113(q,context.plan.grade,context.date);if(context.subject==='문해력'&&context.plan.readingExtension115===true)q=extendReading115(q,context.plan.grade,context.date);if(context.subject==='문해력'&&context.plan.readingExtension117===true)q=extendReading117(q,context.plan.grade,context.date);if(!validQuestion(q))throw Error('Invalid question');const source=context.subject==='문해력'&&context.plan.version>=6?readingSources[reading.findIndex(r=>q.q===r[0]+'\n'+r[1])]:null;return {...q,schema:1,id:`${context.date}:${context.subject}:${index}`,unit:questionUnit(context.subject,q),grade:context.plan.grade,level:context.plan.levels?.[context.subject]??context.plan.level??1,term:Number(context.date.slice(5,7))>=3&&Number(context.date.slice(5,7))<=8?1:2,verified:false,...(source?{src:source.label+': '+source.url,sourceVerified:true,sourceReviewed:source.reviewed}:{})}}

function generateLegacy(context,i){let {date,subject,plan:p}=context;let h=hash(date+subject),a=10+(h+i*7)%40,b=10+(h+i*13)%40;if(p.version>=5){let level=p.levels[subject];if(subject==='수학'){let x=level===0?1+a%9:level===2?20+a: a,y=level===0?1+b%9:b;if(p.grade>=3&&level===2&&i%4===0){let q=2+b%8;return {q:`연필 ${q}자루씩 ${x}묶음이 있어요. 모두 몇 자루인가요?`,answer:String(q*x),ex:`${q} × ${x} = ${q*x}`}}if(level>0&&i%4===0){let price=x*100;return {q:`${(x+y)*100}원 중 ${price}원을 썼어요. 얼마 남았나요?`,answer:String(y*100),ex:`${(x+y)*100} - ${price} = ${y*100}원`}}if(i%2)return {q:`사과 ${x+y}개 중 ${y}개를 팔았어요. 몇 개 남았나요?`,answer:String(x),ex:`${x+y} - ${y} = ${x}`};return {q:`사과 ${x}개와 배 ${y}개는 모두 몇 개일까요?`,answer:String(x+y),ex:`${x} + ${y} = ${x+y}`}}if(subject==='영어'){let bank=english.concat(englishExtra),[w,k]=bank[(h+i)%bank.length];if(level===2)return {q:`'${k}'을 영어로 말해 보세요.`,audio:w,lang:'en-US',answer:w,ex:`${w} = ${k}`};let opts=level===0?[k,bank[(h+i+1)%bank.length][1],bank[(h+i+2)%bank.length][1]]:null;if(opts&&h%2)opts.reverse();return {q:`${w}의 뜻은 무엇일까요?`,audio:w,opts,answer:k,ex:`${w} = ${k}`}}}if(subject==='수학'&&p.version>=4&&i%5===4){let price=100*(2+a%8),qty=2+b%4;return {q:`빵 한 개가 ${price}원이에요. ${qty}개를 사면 얼마인가요?`,answer:String(price*qty),ex:`${price} × ${qty} = ${price*qty}원`}}if(subject==='수학'&&p.version>=4&&i%5===0){let hour=1+a%10,mins=10+10*(b%4);return {q:`오후 ${hour}시부터 ${mins}분 동안 책을 읽었어요. 오후 ${hour}시 몇 분에 끝났나요?`,answer:String(mins),ex:`${hour}시 ${mins}분`}}if(subject==='수학' && p.version>=3 && i%4===3){return {q:`용돈 ${a+b}백 원 중 ${b}백 원을 썼어요. 남은 돈은 몇 원인가요?`,answer:String(a*100),ex:`${(a+b)*100} - ${b*100} = ${a*100}`}}if(subject==='수학' && p.level===2 && i%2===1)return {q:`마트에 사과 ${a+b}개가 있었는데 ${b}개를 팔았어요. 몇 개 남았나요?`,answer:String(a),ex:`${a+b} - ${b} = ${a}`};if(subject==='수학' && p.level===0){a=a%10;b=b%10}if(subject==='수학'&&p.version>=3&&i%4===2)return {q:`책 ${a+b}권 중 ${b}권을 읽었어요. 남은 책은 몇 권인가요?`,answer:String(a),ex:`${a+b} - ${b} = ${a}`};if(subject==='수학')return {q:`마트에서 사과 ${a}개와 배 ${b}개를 진열했어요. 모두 몇 개일까요?`,answer:String(a+b),ex:`${a} + ${b} = ${a+b}`};if(subject==='영어'){let bank=p.version>=4?english.concat(englishExtra):english;let [w,k]=bank[(h+i)%bank.length];return {q:`${w}의 뜻은 무엇일까요?`,audio:w,answer:k,ex:`${w} = ${k}`}}let [pass,q,opts,c,src]=reading[(h+i)%reading.length];return {q:pass+'\n'+q,opts,answer:opts[c],ex:pass,src}}
// Version 9 only: bounded grade/level arithmetic for the initial learning path.
// 5–6 uses foundational 3–4 review pending complete curriculum coverage.
function readingGradeForLevel(g,l){return l===0?Math.min(g,2):g}
function generateMath9(context,i){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1,h=hash(context.date+'math-v9'),a=2+(h+i*7)%8,b=2+(h+i*13)%8;
 let x=a,y=b;
 const small=level===0||g===1;
 if(g>=2&&level>0){x=10+(h+i*17)%40;y=10+(h+i*23)%40}
 if(g>=3&&level>=1){x=100+(h+i*17)%300;y=100+(h+i*23)%300}
 if(!small&&g>=3&&level===2&&i%5===0)return {q:`쿠키 ${a*b}개를 ${a}명에게 똑같이 나눠 줍니다. 한 명당 몇 개일까요?`,answer:String(b),ex:`${a*b} ÷ ${a} = ${b}`,unit:'math-div'};
 if(!small&&g>=2&&level===2&&i%4===0||!small&&g>=3&&i%5===1){const qty=g>=3&&level===2?10+x%30:a;return {q:`연필 ${qty}자루씩 ${b}묶음에는 모두 몇 자루가 있을까요?`,answer:String(qty*b),ex:`${qty} × ${b} = ${qty*b}`,unit:'math-mul'}}
 if(!small&&g>=3&&i%5===2){const start=5+a,mins=5+b;return {q:`오후 2시 ${start}분에 독서를 시작해 ${mins}분 동안 읽었어요. 오후 2시 몇 분에 끝났나요?`,answer:String(start+mins),ex:`${start} + ${mins} = ${start+mins}분`,unit:'math-time'}}
 if(!small&&i%5===3){const have=(a+b)*100,spend=a*100;return {q:`용돈 ${have}원 중 ${spend}원을 썼어요. 남은 돈은 몇 원일까요?`,answer:String(have-spend),ex:`${have} - ${spend} = ${have-spend}원`,unit:'math-money'}}
 if(i%2)return {q:`책 ${x+y}권 중 ${y}권을 빌려 줬어요. 남은 책은 몇 권인가요?`,answer:String(x),ex:`${x+y} - ${y} = ${x}`,unit:'math-sub'};
 return {q:`사과 ${x}개와 배 ${y}개는 모두 몇 개일까요?`,answer:String(x+y),ex:`${x} + ${y} = ${x+y}`,unit:'math-add'};
}

// Plan v10 only: first/second grade review and third-grade foundations.
// Existing v9 plans are generated by the unchanged previous generator.
function math10Units(g,term,level){
 if(g<=1)return ['math-add','math-sub','math-shape','math-time','math-data'];
 if(g===2)return ['math-add','math-sub',...(level>0?['math-mul']:[]),'math-time','math-length','math-money','math-shape','math-data'];
 if(level===0)return ['math-add','math-sub','math-mul','math-time','math-length','math-money'];
 const base=['math-add','math-sub','math-mul','math-div','math-time','math-length','math-fraction','math-decimal','math-shape','math-money'];
 return term===1?base:base.concat(['math-mass','math-data']);
}
function generateMath10(context,i,forcedUnit){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1,term=mathContentTerm120(context);
 const pool=math10Units(g,term,level),unit=forcedUnit||pool[(hash(context.date+"units-v10")+i)%pool.length],h=hash(context.date+'math-v10:'+unit+':'+i),a=2+h%8,b=2+Math.floor(h/17)%8;
 const pack=(q,answer,ex,extra={})=>({q,answer:String(answer),ex,unit,...extra});
 const big=g>=3&&level>0,small=g<=1||level===0, x=small?a:big?100+h%400:10+h%40,y=small?b:big?100+Math.floor(h/13)%400:10+Math.floor(h/13)%40;
 switch(unit){
 case 'math-add':{const contexts=[[`도서관에 책이 ${x}권 있었어요. 새 책 ${y}권을 들여오면 모두 몇 권일까요?`,'권'],[`텃밭에서 토마토 ${x}개와 딸기 ${y}개를 땄어요. 모두 몇 개일까요?`,'개'],[`박물관 오전 관람객은 ${x}명, 오후 관람객은 ${y}명이에요. 모두 몇 명일까요?`,'명'],[`모은 스티커가 ${x}장인데 친구에게 ${y}장을 더 받았어요. 모두 몇 장인가요?`,'장']];const [q,u]=contexts[h%4];return pack(q,x+y,`${x} + ${y} = ${x+y}${u}`,{answerUnit:u})}
 case 'math-sub':{const contexts=[[`마트에 사과가 ${x+y}개 있었는데 ${y}개를 팔았어요. 몇 개 남았나요?`,'개'],[`도서관에 책 ${x+y}권 중 ${y}권이 대출되었어요. 몇 권 남았나요?`,'권'],[`공연장 좌석 ${x+y}개 중 ${y}개에 사람이 앉았어요. 빈 좌석은 몇 개인가요?`,'개'],[`친구와 종이학 ${x+y}개를 접고 ${y}개를 선물했어요. 몇 개 남았나요?`,'개']];const [q,u]=contexts[h%4];return pack(q,x,`${x+y} - ${y} = ${x}${u}`,{answerUnit:u})}
 case 'math-mul':{const n=big&&level===2?10+h%30:a,ctx=[`빵을 한 봉지에 ${n}개씩 담아요. ${b}봉지에는 몇 개가 있나요?`,`꽃 화분마다 씨앗 ${n}개씩 심어요. 화분 ${b}개에는 씨앗이 몇 개일까요?`,`스티커 한 장에 별 ${n}개가 있어요. 스티커 ${b}장에는 별이 몇 개일까요?`];return pack(ctx[h%3],n*b,`${n} × ${b} = ${n*b}개`)}
 case 'math-div':{const n=big&&level===2?10+h%20:b,ctx=[`쿠키 ${a*n}개를 ${a}명에게 똑같이 나눠 줘요. 한 명당 몇 개일까요?`,`공 ${a*n}개를 같은 크기의 상자 ${a}개에 똑같이 넣어요. 상자마다 몇 개일까요?`,`귤 ${a*n}개를 ${a}봉지에 똑같이 나눠 담아요. 한 봉지에 몇 개일까요?`];return pack(ctx[h%3],n,`${a*n} ÷ ${a} = ${n}개`)}
 case 'math-money':{const pay=(a+b)*500,cost=a*500;return pack(`용돈 ${pay.toLocaleString('ko-KR')}원 중 문구점에서 ${cost.toLocaleString('ko-KR')}원을 썼어요. 얼마 남았나요?`,pay-cost,`${pay} - ${cost} = ${pay-cost}원`)}
 case 'math-time':{
  if(g===1){const hr=1+h%12;return pack('시계의 긴바늘이 12를 가리켜요. 그림의 시계는 몇 시인가요?',hr,`짧은바늘이 ${hr}, 긴바늘이 12를 가리키면 ${hr}시예요.`,{art:{kind:'clock',hour:hr,minute:0},answerUnit:'시'})}
  const start=40+h%15,duration=10+b,end=start+duration,hr=end>=60?3:2,m=end%60;
  return pack(`오후 2시 ${start}분에 독서를 시작했어요. ${duration}분 뒤는 오후 몇 시 몇 분인가요? 보기에서 골라요.`,`${hr}시 ${m}분`,`${start} + ${duration} = ${end}분. ${end>=60?'60분은 1시간이에요. ':''}오후 ${hr}시 ${m}분이에요.`,{opts:[`${hr}시 ${m}분`,`${hr}시 ${(m+7)%60}분`,`${hr===2?3:2}시 ${m}분`].sort((u,v)=>hash(u+String(h))-hash(v+String(h)))})
 }
 case 'math-length':{
  const cm=1+a,mm=b;
  if(g<=2||level===0)return pack(`리본이 ${a}cm와 ${b}cm 있어요. 두 리본을 이어 붙이면 몇 cm일까요?`,a+b,`${a} + ${b} = ${a+b}cm`,{answerUnit:'cm'});
  return pack(`연필 길이는 ${cm}cm ${mm}mm예요. 몇 mm일까요?`,cm*10+mm,`1cm = 10mm이므로 ${cm} × 10 + ${mm} = ${cm*10+mm}mm`,{answerUnit:'mm'})
 }
 case 'math-fraction':{const d=3+h%6,n=1+Math.floor(h/11)%(d-1);return pack('케이크를 똑같은 크기로 나눈 그림이에요. 색칠한 부분은 전체의 몇 분의 몇일까요? 2/3처럼 답해요.',`${n}/${d}`,`전체 ${d}조각 중 ${n}조각이므로 ${d}분의 ${n}이에요.`,{responseType:'fraction',art:{kind:'fraction',total:d,filled:n}})}
 case 'math-decimal':{const n=1+h%9;return pack('전체를 10등분했어요. 색칠한 부분을 소수로 나타내세요.',`0.${n}`,`10분의 ${n}은 소수 0.${n}이에요.`,{responseType:'decimal',art:{kind:'fraction',total:10,filled:n}})}
 case 'math-shape':{
 if(g>=3&&level>0&&term===1){const square=h%2===0;return pack('그림에 있는 각은 직각인가요?',square?'직각이에요':'직각이 아니에요',square?'두 선이 직각으로 만나요.':'두 선의 벌어진 정도가 직각과 달라요.',{opts:['직각이에요','직각이 아니에요'],art:{kind:'angle',right:square}})}
 if(g>=3&&level>0&&term===2){return pack(`원의 반지름이 ${a}cm라면 지름은 몇 cm인가요?`,a*2,`원의 지름은 반지름의 2배예요. ${a} × 2 = ${a*2}cm`,{answerUnit:'cm',art:{kind:'circle-radius',radius:a}})}
 const names=['삼각형','사각형','원'],n=h%3,shape=names[n];return pack('그림에 나온 도형의 이름은 무엇인가요?',shape,`${shape}이에요. ${n===0?'세 개의 변이 있어요.':n===1?'네 개의 변이 있어요.':'뾰족한 꼭짓점이 없어요.'}`,{opts:names.slice().sort((u,v)=>hash(u+String(h))-hash(v+String(h))),art:{kind:'shape',shape:n}})}
 case 'math-mass':{if(h%2)return pack(`물 ${a}L와 ${b*100}mL를 섞으면 모두 몇 mL인가요?`,a*1000+b*100,`1L = 1000mL, ${a} × 1000 + ${b*100} = ${a*1000+b*100}mL`,{answerUnit:'mL'});
 return pack(`쌀 ${a}kg과 ${b*100}g은 모두 몇 g인가요?`,a*1000+b*100,`1kg = 1000g, ${a} × 1000 + ${b*100} = ${a*1000+b*100}g`,{answerUnit:'g'})}
 case 'math-data':{const c=1+(a+b)%8;return pack('간식 투표 표에서 사과와 바나나에 투표한 사람은 모두 몇 명인가요?',a+b,`사과 ${a}명과 바나나 ${b}명을 더해 ${a+b}명이에요.`,{art:{kind:'data',values:[a,b,c]},answerUnit:'명'})}
 default:throw Error('Unknown math unit')
 }
}
const dialogueBank=[
 ['아침에 선생님을 만났어요. 인사해요.','Good morning.','좋은 아침이에요.','Good night.','See you.'],
 ['친구가 도와주었어요. 감사해요.','Thank you.','고마워요.','I am sorry.','Good night.'],
 ['친구의 물건을 실수로 떨어뜨렸어요. 사과해요.','I am sorry.','미안해요.','Thank you.','I am fine.'],
 ['친구에게 이름을 물어봐요.','What is your name?','이름이 뭐니?','How old are you?','Where is my bag?'],
 ['친구가 나이를 물어봐요. 아홉 살이라고 말해요.','I am nine.','나는 아홉 살이에요.','I am fine.','I like nine.'],
 ['우유를 부탁해요.','Milk, please.','우유 주세요.','Water, please.','No, thank you.'],
 ['친구가 어떤 색깔을 좋아하는지 물어봐요. 파란색이라고 답해요.','I like blue.','나는 파란색을 좋아해요.','I like apples.','It is green.'],
 ['교실에서 지우개를 빌려 달라고 해요.','Can I borrow an eraser?','지우개를 빌려도 될까요?','Can I have water?','Open the door.'],
 ['배고프다고 말해요.','I am hungry.','배가 고파요.','I am cold.','I am happy.'],
 ['길을 묻는 친구에게 왼쪽이라고 알려요.','Turn left.','왼쪽으로 도세요.','Turn right.','Stop here.'],
 ['이것이 무엇인지 물어요.','What is this?','이것은 무엇인가요?','Where are you?','How old are you?'],
 ['내일 다시 만나자고 해요.','See you tomorrow.','내일 만나요.','Good morning.','See you today.'],
 ['책이 몇 권인지 물어봐요.','How many books?','책이 몇 권이에요?','How much is it?','What color is it?'],
 ['가격을 물어봐요.','How much is it?','얼마인가요?','How many books?','How old are you?'],
 ['친구가 어디로 가는지 물으면 학교에 간다고 해요.','I am going to school.','학교에 가고 있어요.','I am at home.','I like school.'],
 ['친구에게 같이 놀자고 해요.','Let us play.','우리 같이 놀자.','Let us eat.','Come home.']
];
function generateEnglish10(context,i,forcedDialogue=false){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['영어']??1,h=hash(context.date+'dialogue-v10');
 if(!forcedDialogue&&i%2===0)return generateLegacy(context,i/2);
 const pool=g<=2?dialogueBank.slice(0,8):dialogueBank;
 const pos=forcedDialogue?i:Math.floor(i/2),[scene,phrase,meaning,w1,w2]=pool[(h+pos)%pool.length];
 const options=[phrase,w1,w2].sort((a,b)=>hash(a+String(h+pos))-hash(b+String(h+pos)));
 if(g>=3&&level===1&&pos%3===1){
  const row=(h+pos)%pool.length, distractors=[pool[(row+1)%pool.length][2],pool[(row+2)%pool.length][2]];
  return {q:'영어 듣기 '+(pos+1)+'번. 영어 듣기 버튼을 눌러 알맞은 우리말 뜻을 골라요.',opts:[meaning,...distractors].sort((a,b)=>hash(a+String(h+pos))-hash(b+String(h+pos))),answer:meaning,audio:phrase,lang:'ko-KR',ex:phrase+' = '+meaning,unit:'english-dialogue'}
 }
 if(level<=1||g<=2)return {q:scene+' 알맞은 영어 표현을 골라요.',opts:options,answer:phrase,audio:phrase,lang:'en-US',ex:phrase+' = '+meaning,unit:'english-dialogue'};
 const variants={
 'Good morning.':['Morning'],'Thank you.':['Thanks','Thank you very much'],'I am sorry.':["I'm sorry",'Sorry'],
 'What is your name?':["What's your name?"],'I am nine.':["I'm nine",'I am nine years old',"I'm nine years old"],
 'Milk, please.':['May I have milk, please?','Can I have milk, please?'],
 'I like blue.':['My favorite color is blue'],'Can I borrow an eraser?':['May I borrow an eraser?'],
 'I am hungry.':["I'm hungry"],'Turn left.':['Go left'],'What is this?':["What's this?"],
 'See you tomorrow.':['See you tomorrow!'],'How many books?':['How many books are there?'],
 'How much is it?':["What's the price?"],'I am going to school.':["I'm going to school"],'Let us play.':["Let's play"]
 };
 return {q:scene+' 영어로 말하거나 써 보세요.',answer:phrase,audio:phrase,lang:'en-US',responseType:'english-phrase',aliases:variants[phrase]||[],ex:phrase+' = '+meaning,unit:'english-dialogue'};
}

// Plan v14 builds on the stable v10 bank. In grade 3+ add curriculum-aligned
// second question forms without changing any stored earlier plan.
function generateMath14(context,i,forcedUnit){
 const base=generateMath10(context,i,forcedUnit),p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1;
 if(g<3||level===0)return base;
 const unit=base.unit,term=mathContentTerm120(context),h=hash(context.date+'math-v14:'+unit+':'+i),a=2+h%8,b=2+Math.floor(h/13)%8;
 if(h%3===0)return base;
 const pack=(q,answer,ex,extra={})=>({q,answer:String(answer),ex,unit,...extra});
 const mixed=items=>items.slice().sort((x,y)=>hash(x+String(h))-hash(y+String(h)));
 switch(unit){
 case 'math-add':{
  // Estimate as a separate concept; exact vs approximate is explicit.
  const xx=100+h%700,yy=100+Math.floor(h/17)%700,x=xx%100===50?xx+1:xx,y=yy%100===50?yy+1:yy,rounded=Math.round(x/100)*100+Math.round(y/100)*100;
  return pack(`박물관 입장객이 오전 ${x}명, 오후 ${y}명입니다. 각각 가장 가까운 백의 자리 수로 어림하여 합하면 약 몇 명일까요?`,rounded,`${x}≈${Math.round(x/100)*100}, ${y}≈${Math.round(y/100)*100}. 어림한 합은 약 ${rounded}명이에요.`,{answerUnit:'명',mathStyle:'estimate'})
 }
 case 'math-div':if(term===2){const quotient=2+b,remain=1+Math.floor(h/5)%(a-1),total=a*quotient+remain;return pack(`사탕 ${total}개를 상자에 ${a}개씩 담아요. 상자를 꽉 채운 뒤 사탕 몇 개가 남나요?`,remain,`${total} ÷ ${a} = ${quotient} (나머지 ${remain})`,{answerUnit:'개',mathStyle:'remainder'})}break;
 case 'math-shape':if(term===1){
  const triangle=h%2===0;
  return pack('그림의 삼각형에 직각인 각이 있나요?',triangle?'있어요':'없어요',triangle?'한 각이 90도로 직각삼각형입니다.':'그림에는 90도인 각이 없습니다.',{opts:mixed(['있어요','없어요']),art:{kind:'triangle-right',right:triangle},mathStyle:'right-triangle'})
 }else{const d=2*a;return pack(`원의 지름은 ${d}cm예요. 반지름은 몇 cm인가요?`,a,`지름은 반지름의 두 배이므로 ${d} ÷ 2 = ${a}cm`,{answerUnit:'cm',art:{kind:'circle-diameter',diameter:d},mathStyle:'diameter'})}
 case 'math-fraction':{
  const d=4+h%6,one=1+Math.floor(h/11)%(d-2),two=one+1+Math.floor(h/31)%(d-one-1),x=`${one}/${d}`,y=`${two}/${d}`;
  return pack('두 분수 그림을 비교해요. 색칠한 양이 더 많은 쪽의 분수를 골라요. ',y,`분모가 똑같이 ${d}라서 분자 ${one}과 ${two}를 비교해요. ${y}가 더 큽니다.`,{opts:mixed([x,y]),responseType:'fraction',art:{kind:'fraction-compare',total:d,first:h%2?one:two,second:h%2?two:one},mathStyle:'fraction-comparison'})
 }
 case 'math-decimal':{
  const x=1+h%8,y=x+1;return pack('두 그림에서 색칠한 부분이 더 많은 소수를 골라요.',`0.${y}`,`각각 10분의 ${x}, 10분의 ${y}이므로 0.${y}가 더 큽니다.`,{opts:mixed([`0.${x}`,`0.${y}`]),responseType:'decimal',art:{kind:'fraction-compare',total:10,first:h%2?x:y,second:h%2?y:x},mathStyle:'decimal-comparison'})
 }
 case 'math-time':return pack(`줄넘기를 ${a}분 ${b*5}초 동안 했어요. 모두 몇 초인가요?`,a*60+b*5,`1분은 60초, ${a} × 60 + ${b*5} = ${a*60+b*5}초`,{answerUnit:'초',mathStyle:'seconds'});
 case 'math-length':return pack(`산책로의 길이가 ${a}km ${b*100}m예요. 몇 m인가요?`,a*1000+b*100,`1km = 1000m, ${a} × 1000 + ${b*100} = ${a*1000+b*100}m`,{answerUnit:'m',mathStyle:'kilometres'});
 case 'math-mass':if(term===2){const total=a*1000+b*100,pour=b*100;return pack(`물 ${a}L ${b*100}mL 중 ${pour}mL를 컵에 따랐어요. 남은 물은 몇 mL인가요?`,total-pour,`${total} - ${pour} = ${total-pour}mL`,{answerUnit:'mL',mathStyle:'capacity-subtract'})}break;
 case 'math-data':if(term===2){
  const vals=[a,a+b,a+1],rot=h%3,values=vals.slice(rot).concat(vals.slice(0,rot)),names=['사과','바나나','당근'],idx=values.indexOf(Math.max(...values));return pack('그림의 가로 막대그래프에서 가장 많은 표를 받은 간식은?',names[idx],`${names[idx]}에 투표한 사람들이 ${values[idx]}명으로 가장 많아요.`,{opts:mixed(names),art:{kind:'bar-chart',values},mathStyle:'bar-reading'})
 }break;
 }
 return base
}

// v15 upper elementary study foundations by grade and semester.
// Coverage is representative, not a certification of full textbook coverage.
function math15Units(g,term,level){
 if(g<=3)return math10Units(g,term,level);
 if(g===4)return term===1?['math-big-number','math-angle','math-mul','math-div','math-transform','math-data','math-pattern']:['math-fraction','math-decimal','math-shape','math-polygon','math-data','math-angle'];
 if(g===5)return term===1?['math-mixed','math-factors','math-pattern','math-equivalent','math-fraction','math-area']:['math-rounding','math-fraction','math-decimal','math-solid','math-average','math-probability'];
 return term===1?['math-fraction','math-decimal','math-solid','math-ratio','math-data','math-volume']:['math-fraction','math-decimal','math-proportion','math-circle','math-solid','math-ratio']
}
function integerGcd(a,b){for(;b!==0;){const t=b;b=a%b;a=t}return a}
function simplifiedFraction(n,d){const f=integerGcd(n,d);n/=f;d/=f;return d===1?String(n):n+'/'+d}
function scaledDecimal(n,places){const str=String(n).padStart(places+1,'0');return (str.slice(0,-places)+'.'+str.slice(-places)).replace(/0+$/,'').replace(/\.$/,'')}
function generateMath15(context,i,forcedUnit){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1,term=mathContentTerm120(context);
 if(g<=3)return generateMath14(context,i,forcedUnit);
 const pool=math15Units(g,term,level),unit=forcedUnit||pool[(hash(context.date+'units-v15')+i)%pool.length],h=hash(context.date+'math-v15:'+g+':'+unit+':'+i),a=2+h%7,b=2+Math.floor(h/17)%7,c=2+Math.floor(h/53)%7;
 const selector=(forcedUnit?i:Math.floor(i/pool.length))+hash(context.date+':'+unit+':variants');
 const pack=(q,answer,ex,extra={})=>({q,answer:String(answer),ex,unit,...extra});
 const mixed=items=>items.slice().sort((x,y)=>hash(x+String(h))-hash(y+String(h)));
 const chooseFraction=(q,n,d,ex,extra={})=>{const ans=simplifiedFraction(n,d);return pack(q,ans,ex,{...(ans.includes('/')?{responseType:'fraction'}:{}),...extra})};
 const decimal=(q,n,places,ex,extra={})=>pack(q,scaledDecimal(n,places),ex,{responseType:'decimal-value',...extra});
 switch(unit){
 case 'math-big-number':{
  const n=(level===0?1:level===1?10:100)*(10+a),m=(b*1000+c*100+a*10);const total=n*10000+m;
  return pack(`지역 도서관이 책 ${n}만 권과 ${m.toLocaleString('ko-KR')}권을 보관합니다. 모두 몇 권일까요?`,total,`${n}만 = ${n*10000}이므로 ${n*10000} + ${m} = ${total}`,{answerUnit:'권',upperStyle:'place-value'})
 }
 case 'math-angle':{const d=30+5*(a+b),answer=180-d;return pack(`일직선을 이루는 두 각 중 한 각은 ${d}도예요. 다른 각은 몇 도인가요?`,answer,`일직선의 각은 180도이므로 180 - ${d} = ${answer}도`,{answerUnit:'도',art:{kind:'supplementary',given:d},upperStyle:'supplementary'})}
 case 'math-mul':{const x=(level===0?10:100)+a*3,y=10+b;return pack(`공책 ${x}권씩 ${y}상자를 주문했어요. 공책은 모두 몇 권일까요?`,x*y,`${x} × ${y} = ${x*y}`,{answerUnit:'권',upperStyle:'long-multiply'})}
 case 'math-div':{const divisor=10+a,qt=(level===0?2:10)+b,rem=c%divisor,total=divisor*qt+rem;return pack(`사과 ${total}개를 한 상자에 ${divisor}개씩 넣어요. 가득 채우는 상자는 몇 개일까요?`,qt,`${total} ÷ ${divisor} = ${qt} (나머지 ${rem})`,{answerUnit:'개',upperStyle:'long-divide'})}
 case 'math-transform':{const dist=2+a%3,left=selector%2===0;return pack('그리드의 같은 모양이 A에서 B로 움직였어요. 가로로 어느 쪽으로 몇 칸 이동했나요?',(left?'왼쪽':'오른쪽')+' '+dist+'칸',`${left?'왼쪽':'오른쪽'}으로 ${dist}칸 이동했어요.`,{opts:mixed([`왼쪽 ${dist}칸`,`오른쪽 ${dist}칸`,`${left?'왼쪽':'오른쪽'} ${dist+1}칸`]),art:{kind:'grid-shift',dist,left},upperStyle:'grid-shift'})}
 case 'math-data':{
  const values=[a,a+b,a+b+c,a+c],names=['월','화','수','목'];
  if(g===4&&term===1)return pack('막대그래프에서 화요일과 수요일의 독서 인원 차이는 몇 명인가요?',c,`${values[2]} - ${values[1]} = ${c}명`,{answerUnit:'명',art:{kind:'upper-bars',values},upperStyle:'chart-difference'});
  if(g===6&&term===1){const pcts=[20,30,10,40],rot=h%4,values=pcts.slice(rot).concat(pcts.slice(0,rot)),idx=values.indexOf(40);return pack('원그래프를 읽어요. 가장 많은 비율의 요일은 무엇인가요?',names[idx], names[idx]+'요일이 40%로 가장 커요.',{opts:mixed(names),art:{kind:'pie-chart',values},upperStyle:'pie-largest'})}
  return pack('꺾은선그래프를 읽어요. 화요일에서 수요일 사이 얼마나 증가했나요?',c,`${values[2]} - ${values[1]} = ${c}명`,{answerUnit:'명',art:{kind:'line-chart',values},upperStyle:'chart-difference'})
 }
 case 'math-pattern':{
  const first=a,step=b,values=[first,first+step,first+step*2,first+step*3];return pack(`계단을 ${values.join(', ')}개씩 놓는 규칙이에요. 다음에는 몇 개를 놓나요?`,first+step*4,`매번 ${step}개씩 늘어나므로 ${values[3]} + ${step} = ${first+step*4}개`,{answerUnit:'개',upperStyle:'arithmetic-pattern'})
 }
 case 'math-fraction':{
  if(g===4){const d=5+a,x=1+b%(d-2),y=1+c%(d-x-1);return pack(`케이크의 ${x}/${d}와 ${y}/${d}을 먹었어요. 모두 얼마를 먹었나요? 분모는 그대로 써요.`,`${x+y}/${d}`,`같은 분모를 유지하고 분자를 더하면 ${x+y}/${d}예요.`,{responseType:'fraction',art:{kind:'fraction-add',total:d,first:x,second:y},upperStyle:'same-denominator'})}
  if(g===5&&term===1){const n1=1,n2=1,d1=a+1,d2=b+2,n=n1*d2+n2*d1,d=d1*d2;return chooseFraction(`물 ${n1}/${d1}L와 ${n2}/${d2}L를 합하면 몇 L인가요? 기약분수 또는 자연수로 쓰세요.`,n,d,`${n1*d2}/${d} + ${n2*d1}/${d} = ${simplifiedFraction(n,d)}L`,{upperStyle:'fraction-add',answerUnit:'L'})}
  if(g===5){const x=a,y=a+b,n=c,z=c+1;return chooseFraction(`리본 길이 ${x}/${y}m의 ${n}/${z}를 썼어요. 몇 m를 썼나요? 기약분수로 쓰세요.`,x*n,y*z,`${x}/${y} × ${n}/${z} = ${simplifiedFraction(x*n,y*z)}m`,{upperStyle:'fraction-multiply',answerUnit:'m'})}
  const x=a,y=a+b,n=level===0?b:1,z=level===0?1:c;return chooseFraction(`물 ${x}/${y}L를 ${z===1?n:n+'/'+z}L 단위로 나눌 때 나눗셈의 몫은 얼마인가요? 기약분수 또는 자연수로 쓰세요.`,x*z,y*n,`${x}/${y} ÷ ${n}/${z} = ${simplifiedFraction(x*z,y*n)}`,{upperStyle:'fraction-divide'})
 }
 case 'math-decimal':{
  if(g===4){const x=a*100+b*10+c,y=b*100+c*10+a;return decimal(`리본 ${scaledDecimal(x,2)}m와 ${scaledDecimal(y,2)}m를 이었어요. 길이는 몇 m인가요?`,x+y,2,`소수점을 맞춰 더하면 ${scaledDecimal(x+y,2)}m입니다.`,{answerUnit:'m',upperStyle:'decimal-add'})}
  if(g===5){const x=a*10+b,y=c;return decimal(`주스 병마다 ${scaledDecimal(x,1)}L씩 담아요. ${y}병에 들어가는 주스는 몇 L인가요?`,x*y,1,`${scaledDecimal(x,1)} × ${y} = ${scaledDecimal(x*y,1)}L`,{answerUnit:'L',upperStyle:'decimal-multiply'})}
  const divisor=a,m=b*10+c,total=divisor*m;return decimal(`리본 ${scaledDecimal(total,1)}m를 ${divisor}명에게 똑같이 나누면 한 명당 몇 m인가요?`,m,1,`${scaledDecimal(total,1)} ÷ ${divisor} = ${scaledDecimal(m,1)}m`,{answerUnit:'m',upperStyle:'decimal-divide'})
 }
 case 'math-shape':{const same=selector%2===0;return pack('세 변이 모두 같으면 정삼각형, 두 변만 같으면 이등변삼각형으로 구별해요. 그림의 삼각형은 무엇인가요?',same?'정삼각형':'이등변삼각형',same?'세 변의 길이가 모두 같으므로 정삼각형입니다.':'두 변의 길이만 같으므로 이등변삼각형입니다.',{opts:mixed(['정삼각형','이등변삼각형','직사각형']),art:{kind:'triangle-lengths',a:6,b:same?6:4,c:6},upperStyle:'triangle-classify'})}
 case 'math-polygon':{const n=5+a%4;return pack(`${n}각형에서 이웃하지 않은 두 꼭짓점을 이은 선을 대각선이라고 해요. 한 꼭짓점에서 그을 수 있는 대각선은 몇 개인가요?`,n-3,`자기 자신과 이웃한 두 꼭짓점을 제외하므로 ${n} - 3 = ${n-3}개`,{art:{kind:'polygon',sides:n},answerUnit:'개',upperStyle:'one-vertex-diagonal'})}
 case 'math-mixed':return pack(`색종이 ${a}장에 ${b}장씩 들어 있는 묶음 ${c}개를 더 샀어요. 모두 몇 장인가요?`,a+b*c,`${a} + ${b} × ${c} = ${a} + ${b*c} = ${a+b*c}`,{answerUnit:'장',upperStyle:'mixed-operations'});
 case 'math-factors':{const x=a*b,y=a*c,f=integerGcd(x,y);return pack(`${x}개와 ${y}개를 각각 남김없이 같은 수씩 묶으려 해요. 한 묶음에 넣을 수 있는 가장 큰 개수는?`,f,`${x}와 ${y}의 최대공약수는 ${f}입니다.`,{answerUnit:'개',upperStyle:'gcd'})}
 case 'math-equivalent':{const x=a,y=a+b,f=2+c;return chooseFraction(`${x*f}/${y*f}을 더 이상 약분할 수 없는 기약분수로 쓰세요.`,x*f,y*f,`분자와 분모를 최대공약수로 나누면 ${simplifiedFraction(x*f,y*f)}입니다.`,{upperStyle:'reduce-fraction'})}
 case 'math-area':{const w=2*(a+1),t=b+2;
 if(selector%3===0)return pack(`밑변 ${w}m, 높이 ${t}m인 삼각형 꽃밭의 넓이는 몇 ㎡인가요?`,w*t/2,`삼각형 넓이 = ${w} × ${t} ÷ 2 = ${w*t/2}㎡`,{answerUnit:'㎡',art:{kind:'triangle-area',w,t},upperStyle:'triangle-area'});
 if(selector%3===1)return pack(`가로 ${w}m, 세로 ${t}m인 직사각형 텃밭의 둘레는 몇 m인가요?`,2*(w+t),`직사각형의 둘레 = 2 × (${w} + ${t}) = ${2*(w+t)}m`,{answerUnit:'m',art:{kind:'rectangle-dimensions',w,t,unit:'m'},upperStyle:'perimeter'});
 return pack(`가로 ${w}m, 세로 ${t}m인 직사각형 텃밭의 넓이는 몇 ㎡인가요?`,w*t,`직사각형의 넓이 = ${w} × ${t} = ${w*t}㎡`,{answerUnit:'㎡',art:{kind:'rectangle-dimensions',w,t,unit:'m'},upperStyle:'area'})}
 case 'math-rounding':{const x=1000+h%8000,ans=Math.round(x/100)*100;return pack(`박물관 관람객 ${x.toLocaleString('ko-KR')}명을 백의 자리까지 반올림하면 몇 명인가요?`,ans,`십의 자리 숫자 ${Math.floor(x/10)%10}를 보고 반올림하면 ${ans}명입니다.`,{answerUnit:'명',upperStyle:'round-hundred'})}
 case 'math-solid':{
 if(g===5){const shape=selector%2===0?'직육면체':'정육면체',edge=selector%3===0,ans=edge?12:6;return pack(`그림의 ${shape}에는 ${edge?'모서리가':'면이'} 몇 개 있나요?`,ans,`${shape}의 ${edge?'모서리':'면'}는 모두 ${ans}개입니다.`,{answerUnit:'개',art:{kind:'solid-faces',shape},upperStyle:edge?'solid-edges':'solid-faces'})}
 if(term===1){const shape=selector%2===0?'삼각기둥':'삼각뿔',n=shape==='삼각기둥'?5:4;return pack(`그림의 ${shape}에는 면이 몇 개 있나요?`,n,`${shape}의 면은 모두 ${n}개입니다.`,{answerUnit:'개',art:{kind:'solid-faces',shape},upperStyle:'solid-faces'})}
 const shapes=['원기둥','원뿔','구'],n=selector%3,shape=shapes[n];return pack(n===0?'같은 크기의 원 모양 밑면이 두 개인 입체도형은 무엇인가요?':n===1?'밑면이 원이고 뾰족한 꼭짓점이 하나 있는 입체도형은?':'공처럼 둥글고 꼭짓점이 없는 입체도형은?',shape,`${shape}의 특징입니다.`,{opts:mixed(shapes),art:{kind:'solid-faces',shape},upperStyle:'solid-classify'})
 }
 case 'math-average':{ // four balanced values guarantee exact integer
  const mid=a+b+c,vals=[mid-2,mid+2,mid-1,mid+1];return pack(`책을 읽은 쪽 수가 월 ${vals[0]}쪽, 화 ${vals[1]}쪽, 수 ${vals[2]}쪽, 목 ${vals[3]}쪽이에요. 하루 평균 몇 쪽인가요?`,mid,`(${vals.join(' + ')}) ÷ 4 = ${mid}쪽`,{answerUnit:'쪽',upperStyle:'average'})}
 case 'math-probability':{const red=a+b,blue=a;return pack(`주머니에 빨간 구슬 ${red}개와 파란 구슬 ${blue}개가 있어요. 눈을 감고 무작위로 한 개를 꺼내면 어느 색이 나올 가능성이 더 클까요?`,'빨강',`빨간 구슬이 ${red}개로 파란 구슬 ${blue}개보다 많으므로 빨강이 나올 가능성이 더 큽니다.`,{opts:mixed(['빨강','파랑','두 색이 같음']),upperStyle:'probability-compare'})}
 case 'math-ratio':{const base=20*a,part=a*b*2,pct=part*100/base;return pack(`학생 ${base}명 중 ${part}명이 걸어서 등교합니다. 걸어 오는 학생의 비율은 몇 %인가요?`,pct,`${part} ÷ ${base} × 100 = ${pct}%`,{answerUnit:'%',upperStyle:'percentage'})}
 case 'math-volume':{const w=a+1,t=b+2,height=c+1;if(selector%2===0)return pack(`가로 ${w}cm, 세로 ${t}cm, 높이 ${height}cm인 닫힌 상자의 겉넓이는 몇 cm²인가요?`,2*(w*t+w*height+t*height),`2 × (${w} × ${t} + ${w} × ${height} + ${t} × ${height}) = ${2*(w*t+w*height+t*height)}cm²`,{answerUnit:'cm²',art:{kind:'rectangular-box',w,t,height},upperStyle:'surface-area'});
 return pack(`가로 ${w}cm, 세로 ${t}cm, 높이 ${height}cm인 상자의 부피는 몇 cm³인가요?`,w*t*height,`부피 = ${w} × ${t} × ${height} = ${w*t*height}cm³`,{answerUnit:'cm³',art:{kind:'rectangular-box',w,t,height},upperStyle:'volume'})}
 case 'math-proportion':{const per=100*c,total=(a+b)*per;return pack(`공동 간식비 ${total.toLocaleString('ko-KR')}원을 첫째와 둘째가 ${a}:${b}의 비율로 나누어 부담해요. 첫째의 부담액은 몇 원인가요?`,a*per,`${total} ÷ (${a}+${b}) × ${a} = ${a*per}원`,{answerUnit:'원',upperStyle:'proportional-share'})}
 case 'math-circle':{const radius=a+1;if(selector%2===0){const n=628*radius;return decimal(`반지름 ${radius}cm인 원의 둘레를 구해요. 원주율은 3.14로 계산하세요. 몇 cm인가요?`,n,2,`2 × ${radius} × 3.14 = ${scaledDecimal(n,2)}cm`,{answerUnit:'cm',art:{kind:'circle-radius',radius},upperStyle:'circumference'})}
 const n=314*radius*radius;return decimal(`반지름 ${radius}cm인 원의 넓이를 구해요. 원주율은 3.14로 계산하세요. 몇 cm²인가요?`,n,2,`3.14 × ${radius} × ${radius} = ${scaledDecimal(n,2)}cm²`,{answerUnit:'cm²',art:{kind:'circle-radius',radius},upperStyle:'circle-area'})}
 default:throw Error('Unsupported upper-grade math unit')
 }
}

// v16: original level-scaled English material; early grades are informal exposure,
// not an assertion that English is an official grade 1–2 subject.
const english16Skills=['듣기 이해','읽기 이해','표현 연습'];
const english16Vocabulary=[
 [['cat','고양이'],['dog','개'],['apple','사과'],['book','책'],['red','빨간색'],['milk','우유'],['two','둘'],['moon','달']],
 [['pencil','연필'],['window','창문'],['bread','빵'],['green','초록색'],['happy','행복한'],['rain','비'],['chair','의자'],['elephant','코끼리']],
 [['library','도서관'],['swim','수영하다'],['breakfast','아침 식사'],['purple','보라색'],['cloudy','흐린'],['clock','시계'],['behind','뒤에'],['neighbor','이웃']],
 [['museum','박물관'],['usually','보통'],['healthy','건강한'],['between','사이에'],['sometimes','가끔'],['weekend','주말'],['recycle','재활용하다'],['bicycle','자전거']],
 [['weather','날씨'],['borrow','빌리다'],['favorite','가장 좋아하는'],['different','다른'],['practice','연습하다'],['mountain','산'],['ticket','표'],['future','미래']],
 [['environment','환경'],['prepare','준비하다'],['expensive','비싼'],['compare','비교하다'],['protect','보호하다'],['journey','여행'],['because','왜냐하면'],['improve','개선하다']]
];
const english16Phrases=[
 [
 ['Hello!','안녕!',['Hi!']],['Goodbye!','잘 가!',['Bye!','Bye-bye!']],['Thank you.','고마워요.',['Thanks.']],['Yes, please.','네, 주세요.'],['No, thank you.','아니요, 괜찮아요.'],['I am happy.','나는 행복해요.',["I'm happy."]],['Good night.','안녕히 주무세요.'],['I like cats.','나는 고양이를 좋아해요.']
 ],[
 ['Good morning.','좋은 아침이에요.',['Morning.']],['I am hungry.','나는 배가 고파요.',["I'm hungry."]],['Open the door.','문을 열어 주세요.',['Please open the door.']],['What is this?','이것은 무엇인가요?',["What's this?"]],['I like blue.','나는 파란색을 좋아해요.'],['I have a pencil.','나는 연필 한 자루가 있어요.'],['Water, please.','물 주세요.',['Please give me water.','Can I have some water?']],['See you tomorrow.','내일 만나요.']
 ],[
 ['How old are you?','몇 살인가요?'],['I can swim.','나는 수영할 수 있어요.'],['It is sunny.','날씨가 맑아요.',["It's sunny."]],['Where is my book?','내 책은 어디에 있나요?',["Where's my book?"]],['I go to school at eight.','나는 여덟 시에 학교에 가요.'],['Can I borrow your pencil?','네 연필을 빌려도 될까요?',['May I borrow your pencil?']],['What color is it?','그것은 무슨 색인가요?'],['I have two sisters.','나는 자매가 두 명 있어요.']
 ],[
 ['How much is this bag?','이 가방은 얼마인가요?'],['The library is next to the park.','도서관은 공원 바로 옆에 있어요.'],['I usually eat breakfast at seven.','나는 보통 일곱 시에 아침을 먹어요.'],['Can you help me?','나를 도와줄 수 있나요?',['Could you help me?']],['I went to the museum yesterday.','나는 어제 박물관에 갔어요.'],['What time do you get up?','몇 시에 일어나나요?'],['I am looking for my shoes.','나는 내 신발을 찾고 있어요.',["I'm looking for my shoes."]],['Let us ride our bikes.','우리 자전거를 타자.',["Let's ride our bikes."]]
 ],[
 ['What did you do last weekend?','지난 주말에 무엇을 했나요?'],['I am going to visit my grandparents.','나는 조부모님을 찾아뵐 예정이에요.',["I'm going to visit my grandparents."]],['This book is longer than that one.','이 책은 저 책보다 길어요.'],['You should drink some water.','물을 좀 마시는 게 좋겠어요.'],['How can I get to the station?','역에 어떻게 갈 수 있나요?'],['I like spring because it is warm.','따뜻해서 봄을 좋아해요.',['I like spring because it\'s warm.']],['I want to learn how to cook.','나는 요리하는 법을 배우고 싶어요.'],['Please tell me about your hobby.','취미에 대해 말해 주세요.']
 ],[
 ['Could you show me the way to the museum?','박물관으로 가는 길을 알려 주시겠어요?',['Can you show me the way to the museum?']],['If it rains, we will stay at home.','비가 오면 우리는 집에 있을 거예요.',["If it rains, we'll stay at home."]],['I would like to order a salad.','샐러드를 주문하고 싶어요.',["I'd like to order a salad."]],['We can save energy by turning off the lights.','우리는 불을 끄면 에너지를 절약할 수 있어요.'],['I agree with you because that is a good idea.','좋은 생각이어서 네 의견에 동의해요.',['I agree with you because that\'s a good idea.']],['This is the most interesting book I have read.','이것은 내가 읽은 책 중 가장 흥미로운 책이에요.',["This is the most interesting book I've read."]],['I have a plan to save my pocket money.','나는 용돈을 저축할 계획이 있어요.'],['Could you speak a little more slowly, please?','조금 더 천천히 말해 주시겠어요?',['Can you speak a little more slowly, please?']]
 ]
];
// Additional school, everyday routines and situation themes; four more per category.
const english16ExtraWords=[
 [['sun','해'],['fish','물고기'],['ball','공'],['yellow','노란색']],
 [['family','가족'],['flower','꽃'],['school','학교'],['cold','추운']],
 [['Monday','월요일'],['kitchen','부엌'],['soccer','축구'],['twelve','열둘']],
 [['travel','여행하다'],['quiet','조용한'],['market','시장'],['tomorrow','내일']],
 [['delicious','맛있는'],['direction','방향'],['exercise','운동'],['promise','약속']],
 [['choice','선택'],['budget','예산'],['resource','자원'],['community','공동체']]
];
const english16ExtraPhrases=[
 [['Sit down.','앉아 주세요.',['Please sit down.']],['Stand up.','일어나 주세요.',['Please stand up.']],['It is a dog.','그것은 개예요.',["It's a dog."]],['I am tired.','나는 피곤해요.',["I'm tired."]]],
 [['I like apples.','나는 사과를 좋아해요.'],['Close the window.','창문을 닫아 주세요.',['Please close the window.']],['It is red.','그것은 빨간색이에요.',["It's red."]],['How are you?','어떻게 지내나요?']],
 [['May I come in?','들어가도 될까요?',['Can I come in?']],['I do not like carrots.','나는 당근을 좋아하지 않아요.',["I don't like carrots."]],['It is under the table.','그것은 탁자 아래에 있어요.',["It's under the table."]],['Let us play soccer.','우리 축구하자.',["Let's play soccer."]]],
 [['What are you doing?','무엇을 하고 있나요?'],['I am reading a book.','나는 책을 읽고 있어요.',["I'm reading a book."]],['It is ten minutes away.','그곳은 10분 거리에 있어요.',["It's ten minutes away."]],['Please turn off the light.','불을 꺼 주세요.',['Turn off the light, please.']]],
 [['I had a great time at the museum.','박물관에서 즐거운 시간을 보냈어요.'],['Which do you prefer, tea or milk?','차와 우유 중 어느 것을 더 좋아하나요?'],['I will finish my homework before dinner.','저녁 식사 전에 숙제를 끝낼 거예요.',["I'll finish my homework before dinner."]],['We need to protect the forest.','우리는 숲을 보호해야 해요.']],
 [['I would rather walk than take the bus.','버스를 타기보다는 걷고 싶어요.',["I'd rather walk than take the bus."]],['Let us compare the prices before we buy it.','사기 전에 가격을 비교해 보자.',["Let's compare the prices before we buy it."]],['We should make a budget before spending money.','돈을 쓰기 전에 예산을 세우는 게 좋아요.'],['I think this plan will help our community.','이 계획이 우리 공동체에 도움이 될 것 같아요.']]
];
function english16Pool(g,unit){
 const grade=diagnosticGrade(g),rows=[];
 for(let i=0;i<12;i++)for(const type of ['english-words','english-dialogue']){
  const [phrase,meaning,aliases=[]]=(i<8?(type==='english-words'?english16Vocabulary:english16Phrases)[grade-1][i]:(type==='english-words'?english16ExtraWords:english16ExtraPhrases)[grade-1][i-8]);
  if(!unit||unit===type)rows.push({id:'en16-'+grade+'-'+(type==='english-words'?'w':'p')+i,phrase,meaning,aliases,unit:type})
 }
 return rows
}
function english16Question(row,pool,skill,level,g,seed,placement=false){
 const other=pool.filter(r=>r.id!==row.id&&r.unit===row.unit&&r.meaning!==row.meaning&&r.phrase!==row.phrase);
 const ordered=other.slice().sort((a,b)=>hash(seed+a.id)-hash(seed+b.id));
 const shuffle=arr=>arr.slice().sort((a,b)=>hash(seed+a)-hash(seed+b));
 const base={englishBank:16,englishSkill:skill,englishId:row.id,unit:row.unit,audio:row.phrase,ex:row.phrase+' = '+row.meaning};
 if(skill==='듣기 이해')return {...base,q:'영어 듣기를 누르고 알맞은 우리말 뜻을 골라요.',opts:shuffle([row.meaning,...ordered.slice(0,2).map(r=>r.meaning)]),answer:row.meaning,lang:'ko-KR'};
 if(skill==='읽기 이해')return {...base,q:row.phrase+'\n알맞은 우리말 뜻을 골라요.',opts:shuffle([row.meaning,...ordered.slice(0,2).map(r=>r.meaning)]),answer:row.meaning,lang:'ko-KR'};
 const useChoices=placement||level===0||g<=2&&level===1;
 const q="'"+row.meaning+"'을 영어로 "+(useChoices?'골라요.':'말하거나 써 보세요. (정해진 표현 연습)');
 return {...base,q,answer:row.phrase,lang:'en-US',responseType:'english-phrase',aliases:row.aliases.slice(),...(useChoices?{opts:shuffle([row.phrase,...ordered.slice(0,2).map(r=>r.phrase)])}:{})}
}
function english16Focus(profile,g,day){
 const d=profile.diagnostic,usable=d?.version>=3&&d.grade===diagnosticGrade(g)&&d.day<=day&&validDiagnostic(d),rates={};
 for(const skill of english16Skills){
  const rows=Object.entries(profile.records||{}).filter(([date,p])=>date<day&&(!usable||date>d.day)&&diagnosticGrade(p.grade)===diagnosticGrade(g)).sort(([a],[b])=>a.localeCompare(b)).flatMap(([_,p])=>Object.entries(p.answers||{}).filter(([k,v])=>k.startsWith('영어:')&&p.questions?.[k]?.englishSkill===skill&&typeof v.first==='boolean'&&v.firstReadingSupport146!=='audio'&&(skill!=='듣기 이해'||v.firstEnglishMode!=='text'&&v.firstListeningRequested94!==false)).map(([_,v])=>v.first)).slice(-8);
  if(rows.length>=3)rates[skill]=rows.filter(Boolean).length/rows.length;
  else if(usable){const x=diagnosticIndependentSkill146(d,'영어',skill);if(x.total>0)rates[skill]=x.correct/x.total}
 }
 const weak=english16Skills.filter(k=>rates[k]!=null&&rates[k]<.8).sort((a,b)=>rates[a]-rates[b]);
 return weak[0]||null
}
function generateEnglish16(context,i,unit){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['영어']??1,pool=english16Pool(g,unit);
 const dayIndex=Math.floor(Date.parse(context.date+'T00:00:00Z')/86400000),offset=((dayIndex*5)%pool.length+pool.length)%pool.length;
 const row=pool[(offset+i)%pool.length],focus=english16Skills.includes(p.englishFocus)?p.englishFocus:null;
 const cycle=focus?[focus,...english16Skills.filter(s=>s!==focus),focus]:english16Skills;
 return english16Question(row,english16Pool(g),cycle[i%cycle.length],level,g,context.date+':'+i+':'+row.id)
}
function diagnosticEnglish16(g){
 const pool=english16Pool(g),indices=[0,3,4,7,9],skills=['듣기 이해','듣기 이해','읽기 이해','읽기 이해','표현 연습'];
 return indices.map((n,i)=>({...english16Question(pool[n],pool,skills[i],1,g,'placement16-'+g+'-'+i,true),subject:'영어'}))
}

// v17: story models for grades 1–3. Retain the unit schedule and specialized
// v14/v15 curriculum styles; older saved plans continue their original generator.
const story17Types=['join','increase','remaining','comparison','missing-start','two-step','groups','share','budget','purchase','ribbons'];
function generateMath17(context,i,forcedUnit){
 const base=generateMath15(context,i,forcedUnit),p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1;
 if(g>3||base.mathStyle||!['math-add','math-sub','math-mul','math-div','math-money','math-length'].includes(base.unit))return base;
 // Lower grades use modeled situations for eligible units. Grade 3 retains a
 // mix of ordinary and new situations as well as all specialized styles.
 const term=mathContentTerm120(context);
 const h=hash(context.date+'story-v17:'+base.unit+':'+i),sel=hash(context.date+':story-mode:'+base.unit)+(forcedUnit?i:Math.floor(i/math15Units(g,term,level).length));
 if(g===3&&sel%2!==0)return base;
 const a=2+h%8,b=2+Math.floor(h/17)%8,c=2+Math.floor(h/97)%8;
 const x=g===1||level===0?a:g===2?12+h%48:110+h%290;
 const y=g===1||level===0?b:g===2?9+Math.floor(h/19)%40:100+Math.floor(h/19)%280;
 const pack=(q,answer,ex,type,n,unit)=>({q,answer:String(answer),ex,unit:base.unit,answerUnit:unit,story17:{type,nums:n}});
 const variant=Math.floor(sel/2)%3;
 switch(base.unit){
 case 'math-add':
  if(variant===0)return pack(`도서관 책꽂이에 동화책 ${x}권과 과학책 ${y}권이 있어요. 두 종류의 책은 모두 몇 권인가요?`,x+y,`동화책과 과학책의 수를 모으면 ${x} + ${y} = ${x+y}권이에요.`,'join',[x,y],'권');
  return pack(`스티커를 ${x}장 모았어요. 오늘 친구에게 ${y}장을 더 받았어요. 지금 스티커는 모두 몇 장인가요?`,x+y,`처음 수에 받은 수를 더해요. ${x} + ${y} = ${x+y}장이에요.`,'increase',[x,y],'장');
 case 'math-sub':{
  const whole=x+y,part=y;
  if(variant===0)return pack(`교실에 색종이가 ${whole}장 있었어요. 만들기에 ${part}장을 사용했어요. 남은 색종이는 몇 장인가요?`,x,`처음 색종이에서 사용한 색종이를 빼요. ${whole} - ${part} = ${x}장이에요.`,'remaining',[whole,part],'장');
  if(variant===1){const larger=Math.max(x,y)+a,smaller=Math.min(x,y);return pack(`첫째가 책을 ${larger}쪽, 둘째가 ${smaller}쪽 읽었어요. 첫째가 몇 쪽 더 읽었나요?`,larger-smaller,`많은 양에서 적은 양을 빼면 차이를 알 수 있어요. ${larger} - ${smaller} = ${larger-smaller}쪽이에요.`,'comparison',[larger,smaller],'쪽')}
  if(g>=3&&level>0){const take=c*10;return pack(`학급 문고에 ${x}권이 있었어요. 새 책 ${y}권을 들이고 ${take}권을 빌려 줬어요. 지금 남은 책은 몇 권인가요?`,whole-take,`새 책을 더한 뒤 빌려 준 책을 빼요. ${x} + ${y} = ${whole}, ${whole} - ${take} = ${whole-take}권이에요.`,'two-step',[x,y,take],'권')}
  return pack(`처음에 모은 스티커가 몇 장인지 몰라요. 친구에게서 ${part}장을 더 받아 모두 ${whole}장이 되었어요. 처음 스티커는 몇 장이었나요?`,x,`받은 뒤의 전체에서 더 받은 수를 빼면 처음 수를 알 수 있어요. ${whole} - ${part} = ${x}장이에요.`,'missing-start',[whole,part],'장')
 }
 case 'math-mul':{const each=g===3&&level>0?10+h%30:a,groups=b;return pack(`간식 봉지마다 쿠키가 ${each}개씩 있어요. 같은 봉지가 ${groups}개라면 쿠키는 모두 몇 개인가요?`,each*groups,`한 봉지의 수에 봉지 수를 곱해요. ${each} × ${groups} = ${each*groups}개예요.`,'groups',[each,groups],'개')}
 case 'math-div':{const total=a*b;return pack(`친구 ${a}명에게 연필 ${total}자루를 똑같이 나눠 주어요. 한 명에게 몇 자루씩 줄 수 있나요?`,b,`전체 연필을 친구 수로 나눠요. ${total} ÷ ${a} = ${b}자루예요.`,'share',[total,a],'자루')}
 case 'math-money':{
  const price=a*100,have=(a+b+c)*100;
  if(g>=3&&level>0&&variant===1){const qty=2+c%3;return pack(`공책 한 권은 ${price}원이에요. 공책 ${qty}권을 사면 모두 몇 원을 내야 하나요?`,price*qty,`한 권 가격에 권 수를 곱해요. ${price} × ${qty} = ${price*qty}원이에요.`,'purchase',[price,qty],'원')}
  return pack(`용돈 ${have}원에서 학용품을 사는 데 ${price}원을 썼어요. 남겨 둔 용돈은 몇 원인가요?`,have-price,`가진 돈에서 쓴 돈을 빼요. ${have} - ${price} = ${have-price}원이에요.`,'budget',[have,price],'원')
 }
 case 'math-length':
  // Preserve grade 3 mm/km conversion practice; grade 1 has no length unit in this pool.
  return g>=3&&level>0?base:pack(`분홍 리본은 ${a}cm, 파란 리본은 ${b}cm예요. 겹치지 않게 끝을 이어 붙이면 전체 길이는 몇 cm인가요?`,a+b,`두 리본의 길이를 더해요. ${a} + ${b} = ${a+b}cm예요.`,'ribbons',[a,b],'cm');
 default:return base
 }
}

// v19: original graded practice vocabulary / situational expressions.
// Keep v16 and its diagnostic / mini-game identifiers unchanged.
const english19MoreWords=[
 [['bus','버스','이동'],['shoe','신발 한 짝','일상'],['egg','달걀','음식'],['bird','새','자연'],['door','문','학교'],['white','흰색','일상'],['tree','나무','자연'],['three','셋','일상']],
 [['umbrella','우산','날씨'],['bag','가방','학교'],['rice','쌀','음식'],['orange','오렌지','음식'],['teacher','선생님','학교'],['rabbit','토끼','자연'],['morning','아침','일상'],['friend','친구','친구']],
 [['playground','놀이터','친구'],['sandwich','샌드위치','음식'],['bathroom','화장실','일상'],['pocket','주머니','일상'],['autumn','가을','날씨'],['thirsty','목마른','일상'],['umbrella','우산','날씨'],['street','거리','이동']],
 [['station','역','이동'],['across','건너편에','이동'],['vegetable','채소','음식'],['invite','초대하다','친구'],['birthday','생일','친구'],['message','메시지','학교'],['temperature','온도','날씨'],['notebook','공책','학교']],
 [['schedule','일정','학교'],['museum','박물관','여행'],['spend','쓰다 (돈·시간을)','경제'],['save','저축하다','경제'],['entrance','입구','여행'],['reusable','다시 사용할 수 있는','자연'],['comfortable','편안한','일상'],['explain','설명하다','학교']],
 [['receipt','영수증','경제'],['discount','할인','경제'],['ingredient','재료','음식'],['passport','여권','여행'],['suggest','제안하다','친구'],['electricity','전기','자연'],['information','정보','학교'],['promise','약속','친구']]
];
const english19MorePhrases=[
 [
 ['Good afternoon.','안녕하세요. (오후 인사)',['Good afternoon!'],'일상','오후에 만나는 사람에게 인사해요'],
 ['I am thirsty.','나는 목이 말라요.',["I'm thirsty."],'일상','물을 마시고 싶은 마음을 전해요'],
 ['Come here, please.','여기로 와 주세요.',['Please come here.'],'친구','친구에게 가까이 와 달라고 부탁해요'],
 ['Look at me.','나를 봐요.',['Look at me, please.'],'친구','친구의 주의를 끌어요'],
 ['It is a bird.','그것은 새예요.',["It's a bird."],'자연','새를 가리키며 말해요'],
 ['I can jump.','나는 뛸 수 있어요.',[],'친구','할 수 있는 동작을 소개해요'],
 ['Here you are.','여기 있어요. (건네줄 때)',['Here you go.'],'일상','물건을 상대방에게 건네요'],
 ['See you later.','나중에 봐요.',['See you.' ],'친구','헤어지며 나중에 또 만나자고 말해요']
 ],[
 ['I am sorry.','미안해요.',["I'm sorry.","Sorry."],'친구','실수해서 친구에게 사과해요'],
 ['Can I help you?','도와드릴까요?',['May I help you?'],'친구','도움이 필요한 사람에게 물어요'],
 ['I am cold.','나는 추워요.',["I'm cold."],'날씨','추위를 느껴요'],
 ['Please wait.','잠깐 기다려 주세요.',['Wait, please.'],'일상','상대방에게 잠시 기다려 달라고 해요'],
 ['I want a sandwich.','나는 샌드위치를 원해요.',[],'음식','먹고 싶은 것을 표현해요'],
 ['Where is the bathroom?','화장실은 어디에 있나요?',['Where is the restroom?',"Where's the bathroom?"],'이동','화장실 위치를 물어요'],
 ['Put your book away.','책을 제자리에 놓으세요.',['Please put your book away.'],'학교','교실을 정리해요'],
 ['Happy birthday!','생일 축하해요!',[],'친구','친구의 생일을 축하해요']
 ],[
 ['Can I have some juice?','주스를 좀 마셔도 될까요?',['May I have some juice?'],'음식','주스를 정중하게 요청해요'],
 ['Turn left at the corner.','모퉁이에서 왼쪽으로 도세요.',['Please turn left at the corner.'],'이동','길을 알려 줘요'],
 ['I am wearing a blue hat.','나는 파란 모자를 쓰고 있어요.',["I'm wearing a blue hat."],'일상','입고 있는 것을 설명해요'],
 ['How many books do you have?','책이 몇 권 있나요?',[],'학교','책의 수를 물어요'],
 ['It is raining outside.','밖에 비가 오고 있어요.',["It's raining outside."],'날씨','지금의 날씨를 알려 줘요'],
 ['Do you want to play with me?','나와 같이 놀래요?',['Would you like to play with me?'],'친구','친구에게 놀이를 제안해요'],
 ['I brush my teeth every morning.','나는 매일 아침 이를 닦아요.',[],'일상','매일 하는 일을 설명해요'],
 ['Excuse me, where is the bus stop?','실례합니다, 버스 정류장은 어디인가요?',["Excuse me, where's the bus stop?"],'이동','정류장 위치를 예의 있게 물어요']
 ],[
 ['Could I have the menu, please?','메뉴를 보여 주시겠어요?',['May I have the menu, please?','Can I have the menu, please?'],'음식','식당에서 메뉴를 요청해요'],
 ['I am waiting for the bus.','나는 버스를 기다리고 있어요.',["I'm waiting for the bus."],'이동','지금 무엇을 하는지 알려 줘요'],
 ['The train leaves at nine.','기차는 아홉 시에 출발해요.',[],'여행','기차 출발 시각을 말해요'],
 ['I forgot my homework.','숙제를 잊어버렸어요.',[],'학교','숙제를 잊었다고 설명해요'],
 ['Would you like some fruit?','과일 좀 드실래요?',['Do you want some fruit?'],'음식','상대방에게 먹을 것을 권해요'],
 ['I have a fever.','나는 열이 있어요.',[],'일상','몸 상태를 어른에게 알려 줘요'],
 ['How was your trip?','여행은 어땠나요?',[],'여행','상대방의 여행 경험을 물어요'],
 ['Let us meet after school.','학교가 끝나고 만나자.',["Let's meet after school."],'친구','친구와 만날 시간을 정해요']
 ],[
 ['I need to check the timetable.','시간표를 확인해야 해요.',[],'이동','출발하기 전에 운행 시간을 확인해요'],
 ['Can I try this on?','이것을 입어 봐도 될까요?',['May I try this on?'],'경제','가게에서 옷을 입어 보려 해요'],
 ['I saved some money for a book.','책을 사려고 돈을 조금 모았어요.',[],'경제','저축 목적을 이야기해요'],
 ['Please show me how to use it.','사용하는 방법을 보여 주세요.',[],'학교','무언가를 사용하는 방법을 물어요'],
 ['I would like a glass of water.','물 한 잔 주세요.',["I'd like a glass of water."],'음식','정중하게 물을 요청해요'],
 ['It takes twenty minutes to get there.','거기까지 가는 데 20분 걸려요.',[],'이동','이동에 걸리는 시간을 말해요'],
 ['I could not finish it yesterday.','어제 그것을 끝내지 못했어요.',["I couldn't finish it yesterday."],'학교','어제 하지 못한 일을 설명해요'],
 ['What should we bring to the picnic?','소풍에 무엇을 가져갈까요?',[],'친구','함께 필요한 준비물을 의논해요']
 ],[
 ['Could I get a receipt, please?','영수증을 받을 수 있을까요?',['Can I get a receipt, please?','May I have a receipt, please?'],'경제','계산할 때 영수증을 요청해요'],
 ['We should check the unit price.','단위 가격을 확인하는 게 좋겠어요.',[],'경제','같은 기준의 물건 가격을 비교해요'],
 ['I am saving money for a trip.','여행을 위해 돈을 모으고 있어요.',["I'm saving money for a trip."],'경제','목표를 정해 저축하는 일을 말해요'],
 ['Could you tell me when the next bus leaves?','다음 버스가 언제 출발하는지 알려 주시겠어요?',['Can you tell me when the next bus leaves?'],'이동','다음 교통편의 시간을 물어요'],
 ['I have never tried this food before.','이 음식을 전에 먹어 본 적이 없어요.',["I've never tried this food before."],'음식','처음 경험하는 음식을 말해요'],
 ['We can reduce waste by reusing bags.','가방을 다시 사용해서 쓰레기를 줄일 수 있어요.',[],'자연','환경을 돕는 행동을 설명해요'],
 ['I think we should ask for help.','도움을 요청하는 것이 좋겠다고 생각해요.',[],'친구','문제를 함께 해결하는 방법을 제안해요'],
 ['Would you mind repeating that?','다시 한번 말씀해 주시겠어요?',['Could you repeat that?','Can you repeat that?'],'학교','잘 듣지 못한 내용을 다시 요청해요']
 ]
];
function english19Pool(g,unit){
 const grade=diagnosticGrade(g),rows=english16Pool(grade,unit).map(r=>({...r,theme:r.unit==='english-words'?'일상':'친구'}));
 for(let i=0;i<8;i++)for(const type of ['english-words','english-dialogue']){
  if(unit&&unit!==type)continue;
  if(type==='english-words'){const [phrase,meaning,theme]=english19MoreWords[grade-1][i];rows.push({id:'en19-'+grade+'-w'+i,phrase,meaning,aliases:[],unit:type,theme})}
  else {const [phrase,meaning,aliases,theme,situation]=english19MorePhrases[grade-1][i];rows.push({id:'en19-'+grade+'-p'+i,phrase,meaning,aliases,unit:type,theme,situation})}
 }
 return rows
}
// Use past assigned snapshots, not scores, so a prior day's plan does not
// repeat the same expressions simply because its small fixed offset overlaps.
function english19Schedule(profile,g,day,unit,pool=english19Pool(g,unit)){
 const ids=new Set(pool.map(r=>r.id)),last=new Map();
 for(const [d,p] of Object.entries(profile.records||{}).filter(([d])=>d<day).sort(([a],[b])=>a.localeCompare(b)))for(const [k,q] of Object.entries(p.questions||{}))if(k.startsWith('영어:')&&ids.has(q?.englishId))last.set(q.englishId,d);
 const groups=new Map();for(const row of pool){const d=last.get(row.id)||'';if(!groups.has(d))groups.set(d,[]);groups.get(d).push(row)}
 const order=[];
 for(const d of [...groups.keys()].sort()){
  const rows=groups.get(d),sort=(a,b)=>hash(day+':en19:'+a.id)-hash(day+':en19:'+b.id)||a.id.localeCompare(b.id),words=rows.filter(x=>x.unit==='english-words').sort(sort),phrases=rows.filter(x=>x.unit==='english-dialogue').sort(sort);
  for(let i=0;i<Math.max(words.length,phrases.length);i++){if(words[i])order.push(words[i].id);if(phrases[i])order.push(phrases[i].id)}
 }
 return {order,distinctAssigned:last.size}
}
function generateEnglish19(context,i,unit){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['영어']??1,pool=english19Pool(g,unit),ids=new Set(pool.map(r=>r.id)),stored=Array.isArray(p.englishOrder)?p.englishOrder.filter(id=>ids.has(id)):[];
 const order=stored.length===pool.length&&new Set(stored).size===pool.length?stored:english19Schedule({},g,context.date,unit).order,row=pool.find(r=>r.id===order[i%order.length]);
 const focus=english16Skills.includes(p.englishFocus)?p.englishFocus:null,cycle=focus?[focus,...english16Skills.filter(s=>s!==focus),focus]:english16Skills,skill=cycle[i%cycle.length];
 const q={...english16Question(row,english19Pool(g),skill,level,g,context.date+':en19:'+i+':'+row.id),englishBank:19,englishTheme:row.theme};
 if(skill==='표현 연습'&&row.situation)q.q='상황: '+row.situation+'.\n'+q.q;
 return q
}

// v20: second-grade place-value practice alongside preserved word problems.
const math20Names={'add-no-carry':'받아올림 없는 덧셈','add-carry':'받아올림 있는 덧셈','sub-no-borrow':'받아내림 없는 뺄셈','sub-borrow':'받아내림 있는 뺄셈','story-add':'덧셈 문장제','story-sub':'뺄셈 문장제'};
function validPlace20(m){return !!m&&['+','-'].includes(m.op)&&Number.isInteger(m.a)&&Number.isInteger(m.b)&&m.a>=10&&m.a<=99&&m.b>=1&&m.b<=99&&(m.op==='+'?m.a+m.b<=99:m.a>=m.b)}
function place20Skill(m){if(!validPlace20(m))return null;return m.op==='+'?(m.a%10+m.b%10>=10?'add-carry':'add-no-carry'):(m.a%10<m.b%10?'sub-borrow':'sub-no-borrow')}
function math20Skill(q){
 if(validPlace20(q?.place20))return place20Skill(q.place20);
 if(validStory17(q?.story17)){if(['join','increase'].includes(q.story17.type))return 'story-add';if(['remaining','comparison','missing-start','two-step'].includes(q.story17.type))return 'story-sub'}
 return null
}
function math20Unit(skill){return ['add-no-carry','add-carry','story-add'].includes(skill)?'math-add':['sub-no-borrow','sub-borrow','story-sub'].includes(skill)?'math-sub':null}
function math20Focus(profile,g,day,includeToday=false){
 if(diagnosticGrade(g)!==2)return null;
 const records=Object.entries(profile.records||{}).filter(([d,p])=>(includeToday?d<=day:d<day)&&p.grade===2).sort(([a],[b])=>a.localeCompare(b));
 const rows=records.flatMap(([d,p])=>Object.entries(p.answers||{}).filter(([k,a])=>k.startsWith('수학:')&&typeof a.first==='boolean').map(([k,a])=>({skill:math20Skill(p.questions?.[k]),ok:a.first}))).filter(x=>x.skill).slice(-30);
 const counts={};for(const r of rows){const t=counts[r.skill]??={n:0,correct:0};t.n++;t.correct+=Number(r.ok)}
 const choice=Object.entries(counts).filter(([,t])=>t.n>=2&&t.correct/t.n<.75).sort((a,b)=>a[1].correct/a[1].n-b[1].correct/b[1].n||b[1].n-a[1].n||a[0].localeCompare(b[0]))[0];
 return choice?{skill:choice[0],unit:math20Unit(choice[0]),n:choice[1].n,correct:choice[1].correct}:null
}
function makePlace20(day,i,unit,level,regroup){
 const h=hash(day+':place20:'+unit+':'+i+':'+level+':'+regroup),dig=(mod,div=1)=>Math.floor(h/div)%mod,op=unit==='math-add'?'+':'-';let a,b;
 if(op==='+'){
  const x=1+dig(4),y=level===0?0:1+dig(8-x,17),ones=regroup?2+dig(8,31):1+dig(7,31),other=regroup?10-ones+dig(ones,73):1+dig(9-ones,73);
  a=x*10+ones;b=y*10+other;
 }else{
  const y=level===0?0:1+dig(7,17),x=y+1+dig(9-y,3),ones=regroup?dig(8,31):1+dig(9,31),other=regroup?ones+1+dig(9-ones,73):1+dig(ones,73);
  a=x*10+ones;b=y*10+other;
 }
 const m={op,a,b},skill=place20Skill(m),ans=op==='+'?a+b:a-b;if(!skill)throw Error('invalid place value');
 const a1=a%10,b1=b%10,a10=Math.floor(a/10),b10=Math.floor(b/10);
 let ex;
 if(op==='+'){
  const one=a1+b1,carry=one>=10?1:0,tens=a10+b10+carry;
  ex='일의 자리 '+a1+' + '+b1+' = '+one+'。'+(carry?'일의 자리에는 '+(one%10)+'을 쓰고 십의 자리로 1을 올려요. ':'받아올림은 없어요. ')+'십의 자리 '+a10+' + '+b10+(carry?' + 1':'')+' = '+tens+'。따라서 '+a+' + '+b+' = '+ans+'입니다.';
 }else{
  const borrow=a1<b1?1:0,one=a1+10*borrow-b1,tens=a10-borrow-b10;
  ex=(borrow?'일의 자리가 모자라 십의 자리에서 1묶음을 가져와 '+(a1+10)+' - '+b1+' = '+one+'。 남은 십의 자리 '+(a10-1)+' - '+b10+' = '+tens+'。':'일의 자리 '+a1+' - '+b1+' = '+one+'。 십의 자리 '+a10+' - '+b10+' = '+tens+'。')+'따라서 '+a+' - '+b+' = '+ans+'입니다.';
 }
 return {q:'일의 자리부터 계산해 보세요.\n'+a+' '+op+' '+b+' = ?',answer:String(ans),ex:ex.replace(/。/g,'. '),unit,place20:m};
}
function generateMath20(context,i,forcedUnit){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1,base=generateMath17(context,i,forcedUnit),unit=base.unit;
 if(g!==2||!['math-add','math-sub'].includes(unit))return base;
 const term=mathContentTerm120(context),story=unit==='math-add'?'story-add':'story-sub',easy=unit==='math-add'?'add-no-carry':'sub-no-borrow',hard=unit==='math-add'?'add-carry':'sub-borrow',focus=math20Unit(p.mathFocus)===unit?p.mathFocus:null;
 const cycle=focus===story?[story,easy,story,hard,story]:focus===easy?[story,easy,hard,easy,easy]:focus===hard?[story,hard,easy,hard,hard]:[story,easy,hard,story,hard];
 const idx=forcedUnit?i:Math.floor(i/math15Units(g,term,level).length)+hash(context.date+':math20:'+unit)%cycle.length,skill=cycle[idx%cycle.length];
 return skill===story?base:makePlace20(context.date,i,unit,level,skill===hard)
}

// v21: grade 3 core units at every level. Preserve all v20 snapshots and
// other-grade generators; these are representative grade-band exercises.
function math21Units(g,term,level){
 if(g!==3)return math15Units(g,term,level);
 return term===1?['math-add','math-sub','math-shape','math-div','math-mul','math-length','math-time','math-fraction','math-decimal']:['math-mul','math-div','math-shape','math-fraction','math-mass','math-data'];
}
function math21PracticeUnits(g,term,level){
 return g===3?[...math21Units(g,term,level),'math-money',...(term===2?['math-decimal']:[])]:math21Units(g,term,level)
}
function generateMath21(context,i,forcedUnit){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1,term=mathContentTerm120(context);
 if(g!==3||forcedUnit)return generateMath21Raw(context,i,forcedUnit);
 const pool=math21Units(g,term,level),seen=new Set();let q;
 // Replay only this unit's earlier positions to choose a stable, unique daily
 // question even when loading a single index from an old unsnapshotted plan.
 for(let j=i%pool.length;j<=i;j+=pool.length){
  for(let attempt=0;attempt<64;attempt++){q=generateMath21Raw(context,j,undefined,attempt);const key=q.q+JSON.stringify(q.art||{});if(!seen.has(key)){seen.add(key);break}}
 }
 return q
}
function generateMath21Raw(context,i,forcedUnit,attempt=0){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1,term=mathContentTerm120(context);
 if(g!==3)return generateMath20(context,i,forcedUnit);
 const pool=math21Units(g,term,level),unit=forcedUnit||pool[(hash(context.date+':grade3-units')+i)%pool.length];
 if(unit==='math-money')return generateMath20(context,i,unit);
 const variant=(forcedUnit?i:Math.floor(i/pool.length))+hash(context.date+':grade3:'+unit)+attempt,h=hash(context.date+':grade3:'+unit+':'+i+':'+level+(attempt?':retry:'+attempt:'')),n=(a,b,d=1)=>a+Math.floor(h/d)%(b-a+1);
 const pack=(q,answer,ex,standard,skill,data,extra={})=>({q,answer:String(answer),ex,unit,grade3:{standard,skill,...data},...extra});
 const mixed=items=>items.slice().sort((a,b)=>hash(a+':'+h)-hash(b+':'+h));
 switch(unit){
 case 'math-add':case 'math-sub':{
  const plus=unit==='math-add';let a=n(100,999),b=n(100,999,19);
  if(level===0){const x=n(1,4),y=n(1,4,17),z=n(1,4,31);a=100*x+10*y+z;b=plus?100*n(1,4,47)+10*n(0,4,61)+n(0,4,79):100*n(1,x,47)+10*n(0,y,61)+n(0,z,79)}
  if(!plus&&a<b)[a,b]=[b,a];
  const ans=plus?a+b:a-b,op=plus?'+':'−';
  if(level===2&&variant%4===0){const r=x=>Math.round(x/100)*100,ans=r(a)+(plus?r(b):-r(b));return pack(a+'와 '+b+'를 각각 가장 가까운 백의 자리 수로 어림한 뒤 '+(plus?'더하면':'빼면')+' 얼마인가요?',ans,a+' ≈ '+r(a)+', '+b+' ≈ '+r(b)+'. '+r(a)+' '+op+' '+r(b)+' = '+ans+'.','4수01-08',plus?'estimate-add':'estimate-sub',{a,b})}
  return pack(variant%2===0?a+' '+op+' '+b+' = ?':plus?'도서관에 과학책 '+a+'권, 역사책 '+b+'권이 있어요. 모두 몇 권인가요?':'도서관 책 '+a+'권 중 '+b+'권이 대출되었어요. 남은 책은 몇 권인가요?',ans,'백, 십, 일의 자리끼리 '+(plus?'더하고 10개가 되면 윗자리로 올려요.':'빼고 모자란 자리는 윗자리에서 받아내려요.')+' '+a+' '+op+' '+b+' = '+ans+'.','4수01-03',plus?'add':'sub',{a,b});
 }
 case 'math-mul':{
  const a=term===2&&variant%2===0?n(100,level===0?299:999):n(10,level===0?29:99),b=term===2&&variant%2===1?n(10,level===0?19:49,19):n(2,level===0?5:9,19);
  return pack(variant%3===0?'스티커가 한 묶음에 '+a+'장씩 '+b+'묶음 있어요. 모두 몇 장인가요?':a+' × '+b+' = ?',a*b,a+'를 '+b+'번 더한 수예요. '+a+' × '+b+' = '+a*b+'.','4수01-04','mul',{a,b});
 }
 case 'math-div':{
  const b=n(2,level===0?5:9),q=n(2,term===1?9:level===0?19:level===1?49:99,19),r=term===1||variant%3===0?0:n(1,b-1,37),a=b*q+r,rem=term===2&&variant%3===1;
  return pack(rem?a+'개를 '+b+'개씩 묶으면 남는 것은 몇 개인가요?':term===1?a+'개를 '+b+'명에게 똑같이 나누면 한 명에 몇 개인가요?':a+' ÷ '+b+'의 몫은 얼마인가요?',rem?r:q,a+' = '+b+' × '+q+' + '+r+'. 몫은 '+q+', 나머지는 '+r+'예요.',term===1?'4수01-05':'4수01-06',rem?'remainder':'quotient',{a,b});
 }
 case 'math-shape':{
  if(term===2){const radius=n(2,9);if(variant%3===0)return pack('원에서 지름은 반지름의 몇 배인가요?',2,'지름은 중심을 지나 반지름 두 개를 이어 놓은 길이예요.','4수03-06','circle-ratio',{}, {art:{kind:'circle-radius',radius}});
   const d=variant%3===1;return pack(d?'그림 속 원의 반지름은 몇 cm인가요?':'그림 속 원의 지름은 몇 cm인가요?',d?radius:radius*2,d?'지름 '+radius*2+'cm를 2로 나누면 '+radius+'cm예요.':'반지름 '+radius+'cm의 두 배는 '+radius*2+'cm예요.','4수03-06',d?'radius':'diameter',{radius},{answerUnit:'cm',art:d?{kind:'circle-diameter',diameter:radius*2}:{kind:'circle-radius',radius}})}
  if(variant%3===0){const shape=n(0,2),names=['선분','반직선','직선'];return pack('그림에 나타낸 선의 이름은 무엇인가요?',names[shape],['두 끝점 사이만 이은 곧은 선이에요.','한 끝점에서 한쪽으로 끝없이 뻗어요.','양쪽으로 끝없이 뻗는 곧은 선이에요.'][shape],'4수03-01','line',{shape},{opts:mixed(names),art:{kind:'grade3-line',shape}})}
  const right=n(0,1)===1;return pack(variant%3===1?'그림의 각은 직각인가요?':'그림은 직각삼각형인가요?',right?'예':'아니요',right?'두 변이 직각으로 만나요.':'두 변이 직각으로 만나지 않아요.',variant%3===1?'4수03-02':'4수03-09','right',{right},{opts:['예','아니요'],art:{kind:variant%3===1?'angle':'triangle-right',right}})
 }
 case 'math-length':{
  const a=n(2,level===0?9:49),b=n(1,9,19),km=variant%2===0,m=km?1000:10,large=km?'km':'cm',small=km?'m':'mm',x=level===0?0:b;
  return pack(a+large+' '+x+small+'는 모두 몇 '+small+'인가요?',a*m+x,'1'+large+' = '+m+small+'. '+a+' × '+m+' + '+x+' = '+(a*m+x)+small+'.','4수03-16','length',{a,b:x,m},{answerUnit:small});
 }
 case 'math-time':{
  const a=n(1,level===0?5:19),b=n(1,59,19);
  if(variant%3!==0){const c=n(15,level===0?45:125,37),sum=variant%3===1,base=a*60+b,d=sum?c:Math.min(c,base-1),ans=sum?base+d:base-d;return pack('타이머에 '+a+'분 '+b+'초가 '+(sum?'걸렸어요. 이어서 '+d+'초가 더 걸렸다면 총':'남았어요. '+d+'초가 지났다면 남은')+' 시간은 몇 초인가요?',ans,a+'분 '+b+'초는 '+base+'초예요. '+base+(sum?' + ':' − ')+d+' = '+ans+'초.','4수03-14',sum?'seconds-add':'seconds-sub',{a,b,c:d},{answerUnit:'초'})}
  return pack(a+'분 '+b+'초는 모두 몇 초인가요?',a*60+b,'1분은 60초예요. '+a+' × 60 + '+b+' = '+(a*60+b)+'초.','4수03-13','seconds',{a,b},{answerUnit:'초'});
 }
 case 'math-fraction':{
  const d=n(3,level===0?5:9),a=n(1,d-1,19);
  if(term===2&&variant%4===0){const m=n(2,level===0?5:12,47);return pack(d*m+'개의 '+a+'/'+d+'는 몇 개인가요?',a*m,'전체를 '+d+'등분하면 한 부분은 '+m+'개예요. '+a+'부분은 '+a*m+'개예요.','4수01-09','fraction-of',{a,d,m});}
  if(term===2&&variant%4===1){const num=variant%2===0?d+a:a;return pack(num+'/'+d+'는 어떤 분수인가요?',num<d?'진분수':'가분수',num<d?'분자가 분모보다 작으면 진분수예요.':'분자가 분모보다 크거나 같으면 가분수예요.','4수01-10','fraction-type',{num,d},{opts:mixed(['진분수','가분수','대분수'])});}
  if(term===2&&variant%4===2){const whole=n(1,level===0?2:5,37),num=whole*d+a,ans=whole+'와 '+a+'/'+d;return pack(num+'/'+d+'를 대분수로 나타낸 것은?',ans,num+'를 '+d+'로 나누면 몫 '+whole+', 나머지 '+a+'예요. 따라서 '+ans+'입니다.','4수01-10','mixed-fraction',{whole,a,d},{opts:mixed([ans,(whole+1)+'와 '+a+'/'+d,whole+'와 '+(a===1?2:a-1)+'/'+d])})}
  if(level===0||variant%2===0)return pack('그림에서 색칠한 부분은 전체의 얼마인가요?',a+'/'+d,d+'등분 중 '+a+'칸을 색칠했으므로 '+a+'/'+d+'예요.','4수01-09','fraction-picture',{a,d},{responseType:'fraction',art:{kind:'fraction',total:d,filled:a}});
  const b=a===d-1?a-1:a+1,ans=Math.max(a,b);return pack(a+'/'+d+'와 '+b+'/'+d+' 중 더 큰 분수는 무엇인가요?',ans+'/'+d,'분모가 같으면 분자가 큰 분수가 더 커요.','4수01-11','fraction-compare',{a,b,d},{opts:mixed([a+'/'+d,b+'/'+d]),art:{kind:'fraction-compare',total:d,first:a,second:b}});
 }
 case 'math-decimal':{
  const a=n(1,9),b=n(0,level===0?1:9,19);
  if(variant%2===0){const c=a===9?8:a+1,ans=b+'.'+Math.max(a,c);return pack(b+'.'+a+'와 '+b+'.'+c+' 중 더 큰 소수는 무엇인가요?',ans,'일의 자리가 같으면 소수 첫째 자리의 수가 큰 쪽이 더 커요.','4수01-14','decimal-compare',{a,b,c},{responseType:'decimal-value',opts:mixed([b+'.'+a,b+'.'+c])})}
  return pack(b+'와 0.1이 '+a+'개인 수를 소수로 쓰세요.',b+'.'+a,'0.1이 '+a+'개면 0.'+a+'예요. '+b+'를 더하면 '+b+'.'+a+'입니다.','4수01-12','tenths',{a,b},{responseType:'decimal-value'});
 }
 case 'math-mass':{
  const a=n(1,level===0?5:12),b=n(1,9,19)*100,liquid=n(0,1,73)===0,large=liquid?'L':'kg',small=liquid?'mL':'g';
  if(variant%4>=2){const c=n(1,9,47)*100,add=variant%4===2,ans=a*1000+b+(add?c:-c);return pack(a+large+' '+b+small+'에서 '+c+small+'를 '+(add?'더하면':'빼면')+' 몇 '+small+'인가요?',ans,a+large+' '+b+small+'는 '+(a*1000+b)+small+'예요. '+(a*1000+b)+(add?' + ':' − ')+c+' = '+ans+small+'.',liquid?'4수03-19':'4수03-23',add?'measure-add':'measure-sub',{a,b,c},{answerUnit:small})}
  return pack(a+large+' '+b+small+'는 모두 몇 '+small+'인가요?',a*1000+b,'1'+large+' = 1000'+small+'. '+a+' × 1000 + '+b+' = '+(a*1000+b)+small+'.',liquid?'4수03-18':'4수03-21','measure',{a,b},{answerUnit:small});
 }
 case 'math-data':{
  const values=[n(2,4),n(5,7,19),n(1,4,37)],scale=level===0?1:level===1?2:5,diff=variant%2===0,ans=(diff?values[1]-values[0]:values.reduce((a,b)=>a+b,0))*scale;
  return pack(diff?'그림그래프에서 화요일에 월요일보다 몇 권 더 읽었나요?':'그림그래프에서 월~수요일에 모두 몇 권을 읽었나요?',ans,'그림 하나는 '+scale+'권이에요. '+(diff?'('+values[1]+' − '+values[0]+')': '('+values.join(' + ')+')')+' × '+scale+' = '+ans+'권.','4수04-01',diff?'picture-difference':'picture-total',{values,scale},{answerUnit:'권',art:{kind:'grade3-picture',values,scale}});
 }
 default:return generateMath20(context,i,unit);
 }
}

// v23: short, contextual response practice for grades 2–3. Each cue is
// spoken by the other person; the requested intent disambiguates valid replies.
const english20Dialogues={
 2:[
 ['학교','선생님과 아침에 만났어요. 아침 인사로 답해요.','Hello! It is morning.','Good morning!','좋은 아침이에요!',['Morning!']],
 ['친구','친구가 이름을 물어요. 이름이 민이라고 답해요.','What is your name?','My name is Min.','제 이름은 민이에요.',["I'm Min.","I am Min."]],
 ['음식','가게에서 무엇을 원하는지 물어요. 우유를 달라고 말해요.','What would you like?','Milk, please.','우유 주세요.',['I would like milk.',"I'd like milk."]],
 ['일상','가족이 기분을 물어요. 기분이 좋다고 답해요.','How are you today?','I am happy.','기분이 좋아요.',["I'm happy."]],
 ['학교','친구가 연필을 빌려 달라고 해요. 건네주며 말해요.','Can I borrow your pencil?','Here you are.','여기 있어요.',['Here you go.']],
 ['친구','친구가 고맙다고 해요. 천만에요라고 답해요.','Thank you!','You are welcome.','천만에요.',["You're welcome."]],
 ['자연','친구가 무엇이 보이는지 물어요. 새 한 마리가 보인다고 답해요.','What do you see?','I see a bird.','새 한 마리가 보여요.',[]],
 ['날씨','가족이 날씨를 물어요. 비가 온다고 답해요.','How is the weather?','It is raining.','비가 와요.',["It's raining.","It is rainy.","It's rainy."]],
 ['친구','친구가 함께 놀자고 해요. 좋다고 답해요.','Let us play together!','Sure!','좋아요!',['Okay!','Yes!']],
 ['음식','친구가 사과를 좋아하는지 물어요. 좋아한다고 답해요.','Do you like apples?','Yes, I do.','네, 좋아해요.',['Yes, I like apples.']],
 ['이동','가족이 버스를 찾았다고 알려줘요. 고맙다고 답해요.','Here is our bus.','Thank you.','고마워요.',['Thanks.']],
 ['일상','가족이 잘 시간이라고 알려줘요. 잘 자라고 인사해요.','It is time for bed.','Good night!','잘 자요.',[]]
 ],
 3:[
 ['학교','선생님이 준비물을 물어요. 공책이 필요하다고 말해요.','What do you need?','I need a notebook.','공책이 필요해요.',[]],
 ['학교','친구가 책의 위치를 물어요. 책상 위에 있다고 답해요.','Where is my book?','It is on the desk.','책상 위에 있어요.',["It's on the desk.","On the desk."]],
 ['친구','친구가 무엇을 하는지 물어요. 그림을 그리고 있다고 답해요.','What are you doing?','I am drawing a picture.','그림을 그리고 있어요.',["I'm drawing a picture.","I'm drawing."]],
 ['경제','가게에서 얼마인지 물어보려 해요. 가격을 물어봐요.','Can I help you?','How much is this?','이것은 얼마예요?',['How much does this cost?']],
 ['음식','점원이 주문을 받아요. 물 한 잔을 부탁해요.','What would you like?','A glass of water, please.','물 한 잔 주세요.',['I would like a glass of water.',"I'd like a glass of water.","Can I have a glass of water?"]],
 ['여행','역에서 화장실을 찾고 있어요. 위치를 물어봐요.','May I help you?','Where is the restroom?','화장실이 어디예요?',['Where is the bathroom?',"Where's the restroom?","Where's the bathroom?"]],
 ['이동','친구가 집에서 학교까지 어떻게 오는지 물어요. 걸어온다고 말해요.','How do you get to school?','I walk to school.','학교에 걸어서 와요.',['On foot.','I go to school on foot.']],
 ['날씨','친구가 우산을 가져갈지 물어요. 비가 올 거라고 답해요.','Should we take an umbrella?','It will rain.','비가 올 거예요.',["It's going to rain.","It is going to rain."]],
 ['친구','친구가 수영을 할 수 있는지 물어요. 할 수 있다고 답해요.','Can you swim?','Yes, I can.','네, 할 수 있어요.',['Yes, I can swim.']],
 ['학교','선생님이 설명했지만 잘 듣지 못했어요. 다시 말해 달라고 부탁해요.','Do you understand?','Could you say that again, please?','다시 말씀해 주시겠어요?',['Please say that again.','Can you say that again, please?','Can you repeat that, please?']],
 ['일상','가족이 언제 숙제를 할지 물어요. 저녁 식사 전이라고 답해요.','When will you do your homework?','Before dinner.','저녁 식사 전에요.',['I will do it before dinner.',"I'll do it before dinner."]],
 ['자연','친구가 좋아하는 계절을 물어요. 봄을 좋아한다고 말해요.','What is your favorite season?','I like spring.','봄을 좋아해요.',['My favorite season is spring.','Spring.']]
 ]
};
function english20Pool(g,unit){
 const grade=diagnosticGrade(g),base=english19Pool(grade,unit);
 if(unit&&unit!=='english-dialogue')return base;
 return base.concat((english20Dialogues[grade]||[]).map(([theme,situation,cue,phrase,meaning,aliases],i)=>({id:'en20-'+grade+'-p'+i,theme,situation,cue,phrase,meaning,aliases,unit:'english-dialogue'})))
}
function english20Schedule(profile,g,day,unit){return english19Schedule(profile,g,day,unit,english20Pool(g,unit))}
function generateEnglish20(context,i,unit){
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['영어']??1;
 if(!english20Dialogues[g])return generateEnglish19(context,i,unit);
 const pool=english20Pool(g,unit),ids=new Set(pool.map(r=>r.id)),stored=Array.isArray(p.englishOrder)?p.englishOrder.filter(id=>ids.has(id)):[];
 const order=stored.length===pool.length&&new Set(stored).size===pool.length?stored:english20Schedule({},g,context.date,unit).order,row=pool.find(r=>r.id===order[i%order.length]);
 const focus=english16Skills.includes(p.englishFocus)?p.englishFocus:null,cycle=focus?[focus,...english16Skills.filter(s=>s!==focus),focus]:english16Skills,skill=cycle[i%cycle.length];
 const seed=context.date+':en20:'+i+':'+row.id;
 if(!row.cue){
  const q={...english16Question(row,english19Pool(g),skill,level,g,context.date+':en19:'+i+':'+row.id),englishBank:19,englishTheme:row.theme};
  if(skill==='표현 연습'&&row.situation)q.q='상황: '+row.situation+'.\n'+q.q;
  return q
 }
 const choices=skill!=='표현 연습'||level===0||g===2&&level===1;
 const other=pool.filter(r=>r.cue&&r.id!==row.id&&r.phrase!==row.phrase&&r.meaning!==row.meaning&&!row.aliases.includes(r.phrase)).sort((a,b)=>hash(seed+a.id)-hash(seed+b.id));
 const opts=[row.phrase,...other.slice(0,2).map(r=>r.phrase)].sort((a,b)=>hash(seed+a)-hash(seed+b));
 return {englishBank:20,englishSkill:skill,englishId:row.id,englishTheme:row.theme,dialogueCue:row.cue,unit:row.unit,
  q:'상황: '+row.situation+(skill==='읽기 이해'?'\n상대방: '+row.cue:'')+'\n'+(skill==='읽기 이해'?'상대방의 말을 읽고 알맞은 대답을 골라요.':choices?'상대방의 말을 듣고 알맞은 대답을 골라요.':'상대방의 말을 듣고 알맞은 영어 표현으로 답해요.'),
  audio:row.cue,answer:row.phrase,aliases:row.aliases.slice(),lang:'en-US',responseType:'english-phrase',
  ex:'상대방: '+row.cue+' · 내 대답: '+row.phrase+' ('+row.meaning+')',...(choices?{opts}:{})}
}

// v24 plans: strengthen grade 3 gaps whilst retaining v21–23 generators.
function generateMath22(context,i,forcedUnit){
 const g=diagnosticGrade(context.plan.grade),level=context.plan.levels?.['수학']??1,term=mathContentTerm120(context);
 if(g!==3)return generateMath21(context,i,forcedUnit);
 if(forcedUnit)return generateMath22Raw(context,i,forcedUnit,0);
 const pool=math21Units(g,term,level),seen=new Set();let q;
 for(let j=i%pool.length;j<=i;j+=pool.length){
  for(let retry=0;retry<64;retry++){q=generateMath22Raw(context,j,undefined,retry);const key=q.q+JSON.stringify(q.art||{});if(!seen.has(key)){seen.add(key);break}}
 }
 return q
}
function generateMath22Raw(ctx,i,forcedUnit,retry=0){
 const p=ctx.plan,level=p.levels?.['수학']??1,term=mathContentTerm120(ctx),pool=math21Units(3,term,level),unit=forcedUnit||pool[(hash(ctx.date+':grade3-units')+i)%pool.length];
 const slot=(forcedUnit?i:Math.floor(i/pool.length))+retry,seed=hash(ctx.date+':math22:'+unit),h=hash(ctx.date+':math22:'+unit+':'+i+':'+level+':'+retry),n=(a,b,d=1)=>a+Math.floor(h/d)%(b-a+1),variant=Math.floor(slot/2)+seed;
 const prior=()=>generateMath21Raw(ctx,i,forcedUnit,retry);
 // Alternate established calculation types with new reasoning tasks.
 if((slot+seed)%2===0||unit==='math-money'||forcedUnit&&i===0&&['math-add','math-sub'].includes(unit))return prior();
 const pack=(q,answer,ex,standard,skill,data,extra={})=>({q,answer:String(answer),ex,unit,grade3Bank:22,grade3:{standard,skill,...data},...extra});
 const shuffle=a=>a.slice().sort((x,y)=>hash(x+':'+h)-hash(y+':'+h));
 switch(unit){
 case 'math-add':case 'math-sub':{
  const a=n(120,level===0?399:699),b=n(110,level===0?299:699,31),sum=a+b;
  if(unit==='math-add')return pack('두 상자에 색연필이 모두 '+sum+'자루 있어요. 첫째 상자에 '+a+'자루가 있다면 둘째 상자에는 몇 자루 있나요?',b,'전체 '+sum+'자루는 두 부분의 합이에요. 모르는 부분을 찾으려면 '+sum+' − '+a+' = '+b+'자루로 계산해요. 다시 '+a+' + '+b+' = '+sum+'인지 확인해요.','4수01-03','part-missing',{a,b,sum},{answerUnit:'자루'});
  const start=n(300,900),used=n(100,start-100,19),left=start-used;
  return pack('도서관에서 책을 '+used+'권 빌려 주고 '+left+'권이 남았어요. 빌려 주기 전에는 몇 권이 있었나요?',start,'처음 양에서 빌려 준 양을 빼면 남은 양이에요. 처음 양을 찾을 때는 남은 '+left+'권과 빌려 준 '+used+'권을 더해 '+start+'권을 만들어요.','4수01-03','start-missing',{start,used,left},{answerUnit:'권'});
 }
 case 'math-mul':{
  const a=n(2,level===0?4:9)*10,b=n(1,9,19),factor=n(2,level===0?5:9,37);
  return pack((a+b)+' × '+factor+'를 ('+a+' × '+factor+') + ('+b+' × '+factor+')로 나눠 계산해요. 십의 자리 부분 '+a+' × '+factor+'는 얼마인가요?',a*factor,'십 묶음 '+a/10+'개를 '+factor+'번 모으면 '+(a/10*factor)+'묶음, 즉 '+(a*factor)+'이에요. 낱개 부분 '+b+' × '+factor+'를 나중에 더하면 전체 '+((a+b)*factor)+'가 돼요.','4수01-04','partial-product',{a,b,factor});
 }
 case 'math-div':{
  const divisor=n(2,level===0?5:9),quotient=n(2,term===1?9:level===0?19:49,19),rem=term===1?0:n(0,divisor-1,43),total=divisor*quotient+rem;
  if(term===1)return pack('사탕 '+total+'개를 '+divisor+'개씩 봉투에 담아요. '+divisor+' × □ = '+total+'를 이용해 봉투가 몇 개 필요한지 구하세요.',quotient,'곱셈은 같은 양을 모으고, 나눗셈은 전체를 같은 양의 묶음으로 나누어요. '+divisor+' × '+quotient+' = '+total+'이므로 몫은 '+quotient+'예요.','4수01-05','division-inverse',{divisor,quotient,total,rem});
  return pack('어떤 수를 '+divisor+'로 나누니 몫은 '+quotient+', 나머지는 '+rem+'이었어요. 나누기 전 수는 얼마였나요?',total,'몫만큼의 묶음과 남은 낱개를 다시 모아요. '+divisor+' × '+quotient+' + '+rem+' = '+total+'이에요.','4수01-06','division-check',{divisor,quotient,total,rem});
 }
 case 'math-shape':{
  if(term===2){const radius=n(2,9);return pack('컴퍼스의 바늘과 연필 끝 사이를 '+radius+'cm로 벌려 원을 그렸어요. 이 원의 반지름은 몇 cm인가요?',radius,'바늘이 원의 중심에 있고 연필 끝이 원 위를 돌아요. 두 끝 사이의 일정한 거리가 반지름이므로 '+radius+'cm예요. 지름은 중심을 지나 그 두 배예요.','4수03-06','compass-radius',{radius},{answerUnit:'cm'})}
  const square=variant%2===0,w=n(3,6),height=square?w:w+n(1,3,19);
  return pack('그림은 네 각이 모두 직각이에요. 네 변의 길이도 모두 같은가요?',square?'예':'아니요',square?'네 변의 길이가 모두 '+w+'cm이고 네 각이 직각이므로 정사각형이에요. 정사각형은 직사각형의 조건도 만족해요.':'가로와 세로가 '+w+'cm, '+height+'cm로 달라요. 네 각은 직각이므로 직사각형이지만 정사각형은 아니에요.','4수03-10','quadrilateral',{w,height,square},{opts:['예','아니요'],art:{kind:'grade3-rectangle',w,height}});
 }
 case 'math-length':{
  const examples=[['연필심의 굵기를 나타낼 때 가장 알맞은 단위는?','mm',['mm','m','km'],'아주 작은 길이는 밀리미터가 알맞아요.'],['두 도시 사이 거리를 나타낼 때 가장 알맞은 단위는?','km',['mm','cm','km'],'수십 km처럼 긴 거리는 킬로미터로 나타내면 편리해요.'],['교실의 긴 벽 길이를 나타낼 때 가장 알맞은 단위는?','m',['mm','m','km'],'교실 한쪽 벽처럼 몇 미터인 길이는 미터가 알맞아요.']];
  const row=variant%examples.length,[q,a,opts,ex]=examples[row];return pack(q,a,ex+' 단위의 크기를 실제 물건과 비교해 봐요.','4수03-15','length-unit',{row},{opts:shuffle(opts)});
 }
 case 'math-time':{
  const min=n(1,9),sec=n(40,59,19),extra=n(60-sec,59,37),total=min*60+sec+extra,minute=Math.floor(total/60),second=total%60;
  return pack(min+'분 '+sec+'초가 걸린 달리기 뒤에 '+extra+'초를 더 달렸어요. 모두 '+minute+'분 몇 초인가요?',second,'초끼리 더하면 '+sec+' + '+extra+' = '+(sec+extra)+'초예요. 60초는 1분이므로 1분을 올리고 '+second+'초가 남아요. 모두 '+minute+'분 '+second+'초예요.','4수03-14','time-regroup',{min,sec,extra,minute,second},{answerUnit:'초'});
 }
 case 'math-fraction':{
  const d=n(3,level===0?5:9),a=n(1,d-1,19);
  if(term===1){const e=d===9?d-1:d+1,ans='1/'+Math.min(d,e);return pack('크기가 같은 케이크를 각각 '+d+'등분, '+e+'등분 했어요. 한 조각이 더 큰 쪽을 분수로 쓰세요.',ans,'같은 전체에서 나누는 조각 수가 많을수록 한 조각은 작아요. '+ans+'의 한 조각이 더 커요.','4수01-11','unit-fraction-compare',{d,e},{responseType:'fraction',opts:shuffle(['1/'+d,'1/'+e]),art:{kind:'grade3-unit-fraction',d,e}})}
  const type=variant%4,whole=n(1,level===0?2:4,37);
  if(type===0){const kind=hash(ctx.date+':fraction-kind:'+i+':'+level+':'+retry)%3,num=kind===0?a:kind===1?d:d+a,ans=num<d?'진분수':'가분수';return pack(num+'/'+d+'는 어떤 분수인가요?',ans,num<d?'분자가 분모보다 작아서 진분수예요.':'분자가 분모와 같거나 더 커서 가분수예요. 전체 하나 이상을 나타내요.','4수01-10','fraction-kind-balanced',{num,d},{opts:shuffle(['진분수','가분수','대분수'])})}
  if(type===1)return pack(whole+'와 '+a+'/'+d+'를 가분수로 쓰세요.',(whole*d+a)+'/'+d,'전체 '+whole+'개는 각각 '+d+'조각이므로 '+(whole*d)+'/'+d+'예요. 남은 '+a+'조각을 모으면 '+(whole*d+a)+'/'+d+'예요.','4수01-10','improper-from-mixed',{whole,a,d},{responseType:'fraction'});
  if(type===2){const b=a===d-1?a-1:a+1,large=whole+'와 '+Math.max(a,b)+'/'+d;return pack('대분수 ('+whole+'와 '+a+'/'+d+')와 ('+whole+'와 '+b+'/'+d+') 중 더 큰 수는?',large,'자연수 부분이 같으므로 분모가 같은 분수 부분을 비교해요. 분자가 큰 '+large+'가 더 커요.','4수01-11','mixed-compare',{whole,a,b,d},{opts:shuffle([whole+'와 '+a+'/'+d,whole+'와 '+b+'/'+d])})}
  return pack(whole+'개의 온전한 원과 '+a+'/'+d+'인 원 조각을 모두 모았어요. 전체를 분모가 '+d+'인 하나의 분수로 나타내세요.',(whole*d+a)+'/'+d,'온전한 원 하나마다 '+d+'조각이에요. '+whole+' × '+d+' + '+a+' = '+(whole*d+a)+'조각이므로 '+(whole*d+a)+'/'+d+'예요.','4수01-10','fraction-wholes',{whole,a,d},{responseType:'fraction'});
 }
 case 'math-decimal':{
  const a=n(1,9);return pack('전체를 10등분한 그림에서 색칠한 부분을 소수로 나타내세요.','0.'+a,'한 칸은 전체의 10분의 1인 0.1이에요. '+a+'칸은 0.1이 '+a+'개 모인 0.'+a+'예요.','4수01-12','decimal-diagram',{a},{responseType:'decimal-value',art:{kind:'grade3-tenths',a}});
 }
 case 'math-mass':{
  const examples=[['주스 한 컵의 들이를 나타낼 때 가장 알맞은 단위는?','mL',['mm','mL','kg'],'컵의 들이는 보통 수백 밀리리터로 나타낼 수 있어요.','4수03-17'],['물통의 들이를 나타낼 때 가장 알맞은 단위는?','L',['cm','L','g'],'물이 얼마나 들어가는지는 리터나 밀리리터로 나타내요.','4수03-17'],['연필 한 자루의 무게를 나타낼 때 가장 알맞은 단위는?','g',['g','L','km'],'가벼운 물건의 무게는 그램으로 나타낼 수 있어요.','4수03-20'],['쌀 한 포대의 무게를 나타낼 때 가장 알맞은 단위는?','kg',['kg','mL','cm'],'무거운 물건의 무게는 킬로그램으로 나타내면 편해요.','4수03-20']];
  const row=variant%examples.length,[q,a,opts,ex,standard]=examples[row];return pack(q,a,ex+' 길이, 들이, 무게는 서로 다른 양이에요.',standard,'measure-unit',{row},{opts:shuffle(opts)});
 }
 case 'math-data':{
  const values=[n(2,4),n(5,7,19),n(1,4,37)],scale=level===0?1:level===1?2:5,row=n(0,2,71),names=['월요일','화요일','수요일'];
  return pack('그림그래프에서 '+names[row]+'에 읽은 책은 몇 권인가요?',values[row]*scale,'그림 하나는 '+scale+'권이고 '+names[row]+' 그림은 '+values[row]+'개예요. '+values[row]+' × '+scale+' = '+(values[row]*scale)+'권이에요.','4수04-01','picture-row',{values,scale,row},{answerUnit:'권',art:{kind:'grade3-picture',values,scale}});
 }
 default:return prior();
 }
}

// v25 plans: turn grade-three semester-two table entries into a picture graph.
// Other grades, semesters, subjects and previously saved plans remain unchanged.
const graph23Themes=[
 {title:'과일 바구니',labels:['사과','배','바나나'],unit:'개'},
 {title:'도서관 빌린 책',labels:['과학책','역사책','동화책'],unit:'권'},
 {title:'분리배출한 물건',labels:['종이','플라스틱','캔'],unit:'개'}
];
function validGraph23(q){
 const m=q?.graph23,a=q?.art;
 if(!m||!['build','scale'].includes(m.kind)||!Number.isInteger(m.theme)||!graph23Themes[m.theme]||![1,2,5].includes(m.scale)||!Array.isArray(m.values)||m.values.length!==3||!m.values.every(x=>Number.isInteger(x)&&x>=1&&x<=7)||!Number.isInteger(m.row)||m.row<0||m.row>2||q.unit!=='math-data'||q.grade3?.standard!=='4수04-01'||!a||a.kind!=='grade3-graph-'+m.kind)return false;
 if(!Array.isArray(a.values)||a.values.length!==3||a.values.some((x,i)=>x!==m.values[i])||a.theme!==m.theme||a.scale!==m.scale||a.row!==m.row)return false;
 return m.kind==='build'?q.grade3.skill==='graph-build'&&q.answer===String(m.values[m.row])&&!q.opts:q.grade3.skill==='graph-scale'&&q.answer===String(m.scale)&&Array.isArray(q.opts)&&q.opts.length===(q.choiceCount139===4?4:3)&&new Set(q.opts).size===q.opts.length&&q.opts.every(x=>(q.choiceCount139===4?['1','2','3','5']:['1','2','5']).includes(x))
}
function generateMath23(ctx,i,forcedUnit){
 const p=ctx.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1,term=mathContentTerm120(ctx);
 if(g!==3||term!==2)return generateMath22(ctx,i,forcedUnit);
 const pool=math21Units(g,term,level),unit=forcedUnit||pool[(hash(ctx.date+':grade3-units')+i)%pool.length];
 if(unit!=='math-data')return generateMath22(ctx,i,forcedUnit);
 if(forcedUnit)return generateMath23Data(ctx,i,forcedUnit,0);
 const seen=new Set();let q;
 for(let j=i%pool.length;j<=i;j+=pool.length){for(let retry=0;retry<64;retry++){q=generateMath23Data(ctx,j,undefined,retry);const key=q.q+JSON.stringify(q.art||{});if(!seen.has(key)){seen.add(key);break}}}
 return q
}
function generateMath23Data(ctx,i,forcedUnit,retry){
 const level=ctx.plan.levels?.['수학']??1,pool=math21Units(3,2,level),slot=(forcedUnit?i:Math.floor(i/pool.length))+retry,cycle=forcedUnit?slot%3:(slot+hash(ctx.date+':graph23-cycle'))%3;
 if(cycle===0)return generateMath22Raw(ctx,i,forcedUnit,retry);
 const h=hash(ctx.date+':graph23:'+i+':'+level+':'+retry),n=(a,b,d=1)=>a+Math.floor(h/d)%(b-a+1),theme=n(0,2,19),t=graph23Themes[theme],row=n(0,2,37),scale=level===0?(n(0,1,13)===0?1:2):level===1?(n(0,1,13)===0?2:5):[1,2,5][n(0,2,13)],values=[n(1,7),n(1,7,29),n(1,7,73)];
 const kind=cycle===1?'build':'scale',m={kind,theme,row,scale,values};
 const common={unit:'math-data',grade3Bank:23,grade3:{standard:'4수04-01',skill:'graph-'+kind},graph23:m,art:{...m,kind:'grade3-graph-'+kind}};
 if(kind==='build')return {...common,q:'표에 있는 '+t.labels[row]+' 자료를 그림그래프로 옮겨요. 범례를 보고 빈 행에 필요한 그림을 직접 추가해 보세요. 그림은 몇 개가 필요한가요?',answer:String(values[row]),answerUnit:'개',ex:t.labels[row]+'은 모두 '+(values[row]*scale)+t.unit+'예요. 그림 한 개가 '+scale+t.unit+'에 해당하므로 '+(values[row]*scale)+' ÷ '+scale+' = '+values[row]+'개예요. 그림 '+values[row]+'개를 그리면 표와 같은 양을 나타내요.'};
 return {...common,q:'표와 그림그래프를 비교해요. 그림 한 개가 나타내는 실제 수가 몇 '+t.unit+'인지 범례를 완성해 보세요.',answer:String(scale),answerUnit:t.unit,opts:['1','2','5'].sort((a,b)=>hash(a+':'+h)-hash(b+':'+h)),ex:t.labels[row]+'은 표에서 '+(values[row]*scale)+t.unit+', 그림그래프에서는 그림 '+values[row]+'개예요. '+(values[row]*scale)+' ÷ '+values[row]+' = '+scale+'이므로 그림 하나는 '+scale+t.unit+'에 해당해요. 같은 범례를 모든 행에 적용해요.'}
}

// P1-5: a per-profile, three-day exposure window. Stored plans/drafts are
// immutable: only a newly assigned version-26 plan/new practice is rotated.
// P1-4: only NEW v26+ plans and new free sessions use varied table/chart
// numbers. Existing frozen question objects (including identical old counts)
// remain exact; do not retrofit answers, art values or explanations.
function distinctData77(values,lo,hi){
 const used=new Set();return values.map(v=>{
  if(!used.has(v)){used.add(v);return v}
  for(let step=1;step<=hi-lo;step++){const n=lo+(v-lo+step)%(hi-lo+1);if(!used.has(n)){used.add(n);return n}}
  return v
 })
}
function validMathData26(q){
 const a=q?.art,v=a?.values;
 if(q?.unit!=='math-data'||!Array.isArray(v)||v.length<3||v.length>4||v.some(n=>!Number.isSafeInteger(n)||n<1||n>100)||new Set(v).size!==v.length)return false;
 if(a.kind==='data')return v.length===3&&v.every(n=>n<=20)&&q.q==='간식 투표 표에서 가장 많은 표를 받은 간식은 가장 적은 표를 받은 간식보다 몇 명 더 많나요?'&&q.answer===String(Math.max(...v)-Math.min(...v));
 if(q.graph23)return validGraph23(q);
 if(a.kind==='grade3-picture'){
  if(v.length!==3||v.some(n=>n>7)||![1,2,5].includes(a.scale)||q.grade3?.scale!==a.scale||JSON.stringify(q.grade3?.values)!==JSON.stringify(v))return false;
  const m=q.grade3,expected=m.skill==='picture-difference'?(v[1]-v[0])*a.scale:m.skill==='picture-total'?v.reduce((s,n)=>s+n,0)*a.scale:m.skill==='picture-row'&&[0,1,2].includes(m.row)?v[m.row]*a.scale:null;
  return expected!==null&&q.answer===String(expected)
 }
 if(a.kind==='bar-chart')return v.length===3&&v.every(n=>n<=20)&&q.answer===['사과','바나나','당근'][v.indexOf(Math.max(...v))];
 if(['upper-bars','line-chart'].includes(a.kind))return v.length===4&&q.answer===String(v[2]-v[1]);
 if(a.kind==='pie-chart')return v.length===4&&v.reduce((s,n)=>s+n,0)===100&&q.answer===['월','화','수','목'][v.indexOf(Math.max(...v))];
 return false
}
function generateMath24(ctx,i,forcedUnit){
 const q=generateMath23(ctx,i,forcedUnit);
 if(q.unit!=='math-data'||!Array.isArray(q.art?.values))return q;
 const a=q.art;
 if(a.kind==='data'){
  const values=distinctData77(a.values,1,20),names=['사과','바나나','당근'],high=values.indexOf(Math.max(...values)),low=values.indexOf(Math.min(...values)),answer=values[high]-values[low];
  return {...q,q:'간식 투표 표에서 가장 많은 표를 받은 간식은 가장 적은 표를 받은 간식보다 몇 명 더 많나요?',answer:String(answer),ex:names[high]+' '+values[high]+'명은 가장 많고, '+names[low]+' '+values[low]+'명은 가장 적어요. '+values[high]+' − '+values[low]+' = '+answer+'명이에요.',art:{...a,values},mathDataBank:26};
 }
 if(q.graph23&&validGraph23(q)){
  const old=q.graph23,values=distinctData77(old.values,1,7);
  if(values.every((v,j)=>v===old.values[j]))return {...q,mathDataBank:26};
  const m={...old,values},t=graph23Themes[m.theme],amount=values[m.row]*m.scale;
  return {...q,graph23:m,art:{...a,values},answer:String(m.kind==='build'?values[m.row]:m.scale),ex:m.kind==='build'?t.labels[m.row]+'은 모두 '+amount+t.unit+'예요. 그림 한 개가 '+m.scale+t.unit+'에 해당하므로 '+amount+' ÷ '+m.scale+' = '+values[m.row]+'개예요. 그림 '+values[m.row]+'개를 그리면 표와 같은 양을 나타내요.':t.labels[m.row]+'은 표에서 '+amount+t.unit+', 그림그래프에서는 그림 '+values[m.row]+'개예요. '+amount+' ÷ '+values[m.row]+' = '+m.scale+'이므로 그림 하나는 '+m.scale+t.unit+'에 해당해요. 같은 범례를 모든 행에 적용해요.',mathDataBank:26};
 }
 if(a.kind==='grade3-picture'&&q.grade3){
  // Monday and Tuesday were deliberately generated in disjoint ranges.
  // Vary the third value independently without changing their comparison.
  const values=distinctData77(a.values,1,7),scale=a.scale,skill=q.grade3.skill,row=q.grade3.row;
  if(values.every((v,j)=>v===a.values[j]))return {...q,mathDataBank:26};
  const answer=skill==='picture-difference'?(values[1]-values[0])*scale:skill==='picture-total'?values.reduce((s,v)=>s+v,0)*scale:skill==='picture-row'&&[0,1,2].includes(row)?values[row]*scale:null;
  if(answer===null)return q;
  const stem=skill==='picture-difference'?'('+values[1]+' − '+values[0]+')':skill==='picture-total'?'('+values.join(' + ')+')':String(values[row]);
  return {...q,answer:String(answer),ex:'그림 하나는 '+scale+'권이에요. '+(skill==='picture-row'?['월요일','화요일','수요일'][row]+' 그림은 '+values[row]+'개예요. ':'')+stem+' × '+scale+' = '+answer+'권.',grade3:{...q.grade3,values},art:{...a,values},mathDataBank:26};
 }
 if(['upper-bars','line-chart'].includes(a.kind)&&a.values.length===4){
  // Asked Tuesday/Wednesday difference uses entries 1 and 2. Preserve their
  // original values and answer; only disambiguate the unasked entries.
  const values=a.values.slice(),used=new Set([values[1],values[2]]);
  for(const j of [0,3]){for(let step=0;step<100;step++){const n=1+(values[j]-1+step)%100;if(!used.has(n)){values[j]=n;used.add(n);break}}}
  if(values.every((v,j)=>v===a.values[j]))return {...q,mathDataBank:26};
  return {...q,art:{...a,values},mathDataBank:26};
 }
 return {...q,mathDataBank:26}
}

function rotationNorm78(value){
 return String(value??'').normalize('NFKC').toLowerCase().replace(/[\p{P}\p{S}\s]+/gu,'')
}
function rotationText78(value){return String(value??'').normalize('NFKC').replace(/\s+/g,' ').trim()}
function rotationDigest78(value){
 // Compact stable passport for question text. Two differently ordered hashes
 // keep free-practice attempt metadata small instead of copying large prompts.
 const a=String(value),b=Array.from(a).reverse().join('');
 return hash(a).toString(36)+':'+hash('rotation78:'+b).toString(36)+':'+a.length
}
function rotationEnglishKey78(phrase){const v=rotationNorm78(phrase);return v?'en:'+v:''}
function questionRotationKey78(q,s=q?.subject,g=q?.grade){
 if(!q)return '';
 if(s==='영어'||q.englishId||q.englishBank||String(q.unit||'').startsWith('english')){
  const row=q.englishId?(q.englishId.startsWith('en90-')?english90ByGrade[diagnosticGrade(g)]:english20Pool(diagnosticGrade(g))).find(r=>r.id===q.englishId):null;
  const phrase=row?.phrase||(q.lang==='en-US'?q.answer:q.audio);
  if(phrase)return rotationEnglishKey78(phrase);
  return 'enq:'+rotationDigest78(rotationText78(q.q)+'|'+rotationText78(q.answer))
 }
 if(q.contentId)return 'reading:'+q.contentId;
 // The prompt+expected answer includes the concrete quantities of generated
 // math. Intentionally treat same wording/value as one exposure even when a
 // merely decorative image differs.
 return (s==='수학'||String(q.unit||'').startsWith('math')?'math:':'q:')+
  rotationDigest78(rotationText78(q.q)+'|'+rotationText78(q.answer))
}
function validRotationKey78(k){return k===undefined||typeof k==='string'&&k.length>0&&k.length<=300}
function rotationRecent78(d,day,span=3){
 if(typeof d!=='string'||d>day)return false;
 const n=Date.parse(day+'T00:00:00Z')-Date.parse(d+'T00:00:00Z');
 return Number.isFinite(n)&&n>=0&&n<=span*86400000
}
function rotationAttemptKey78(e,g){
 if(typeof e.rotationKey==='string'&&validRotationKey78(e.rotationKey))return e.rotationKey;
 const detail=e.answerDetail;if(e.mode!=='practice'||!detail?.prompt||!detail.expected||detail.promptCut||detail.expectedCut)return '';
 if(e.subject==='문해력'&&e.unit!=='reading-hanja'){
  const matches=readingBank15.filter(r=>r.passages.some(p=>detail.prompt.startsWith(p+'\n')));
  if(matches.length===1)return 'reading:'+matches[0].id
 }
 if(e.subject==='영어'){
  const exp=rotationNorm78(detail.expected),prompt=rotationNorm78(detail.prompt),pool=english20Pool(g);
  // Prior records do not preserve the audio/English ID. Recover a key only
  // from a unique answer or a phrase explicitly in the saved prompt.
  let rows=pool.filter(r=>rotationNorm78(r.phrase)===exp);
  if(!rows.length)rows=pool.filter(r=>rotationNorm78(r.meaning)===exp);
  if(!rows.length)rows=pool.filter(r=>{const p=rotationNorm78(r.phrase);return p.length>=4&&prompt.startsWith(p)});
  const keys=[...new Set(rows.map(r=>rotationEnglishKey78(r.phrase)))];
  if(keys.length===1)return keys[0]
 }
 return questionRotationKey78({q:detail.prompt,answer:detail.expected,unit:e.unit},e.subject,g)
}
function rotationSeen78(profile,day,g,excludeCurrentPlan=false,includePending=false,span=3){
 const last=new Map(),note=(key,d)=>{if(key&&validRotationKey78(key)&&rotationRecent78(d,day,span)&&(last.get(key)||'')<d)last.set(key,d)};
 const d=profile.diagnostic;
 if(d&&validDiagnostic(d)&&rotationRecent78(d.day,day,span))
  for(const q of diagnosticBank(d.grade,d.version))note(questionRotationKey78(q,q.subject,d.grade),d.day);
 for(const [when,p] of Object.entries(profile.records||{})){
  const assigned=rotationRecent78(when,day,span)&&!(excludeCurrentPlan&&when===day);
  if(!assigned&&!Object.values(p.answers||{}).some(a=>rotationRecent78(a.actual,day,span)))continue;
  for(const [k,q] of Object.entries(p.questions||{})){
   const actual=p.answers?.[k]?.actual;
   if(!assigned&&!rotationRecent78(actual,day,span))continue;
   const key=questionRotationKey78(q,k.split(':')[0],p.grade??g);
   if(assigned)note(key,when);if(rotationRecent78(actual,day,span))note(key,actual)
  }
 }
 for(const e of profile.history||[])if(rotationRecent78(e.day,day,span)){
  if(e.mode==='practice')note(rotationAttemptKey78(e,g),e.day);
  else if(e.mode==='review'||e.mode==='daily'){
   const p=profile.records?.[e.assigned],q=p?.questions?.[e.reviewKey||e.answerDetail?.key];
   if(q)note(questionRotationKey78(q,e.subject,p.grade??g),e.day)
  }
 }
 // Reserve unfinished sessions in this same profile without touching their
 // observations, answers, or draft keys. Never read the other child's slots.
 if(includePending&&typeof localStorage!=='undefined'&&typeof practiceStorageKey==='function'&&typeof activeProfile!=='undefined'){
  for(const u of units)try{
   const raw=localStorage.getItem(practiceStorageKey(activeProfile,u.id));
   const p=raw&&raw.length<=30000?JSON.parse(raw):null;
   if(p&&validPracticeSnapshot(p,u.id))for(const q of p.qs){
    const when=typeof q.id==='string'?q.id.slice(0,10):'';
    if(rotationRecent78(when,day,span))note(questionRotationKey78(q,u.subject,q.grade??g),when)
   }
  }catch{}
 }
 return last
}
// v144 assigned inventory is a diversity constraint, not proof a child
// read/answered it. Only saved attempts (and completed diagnostic exposure)
// mark historical material as review; assigned-only snapshots remain
// eligible as independent new attempts.
function dailyActualExposure144(profile,day,g){
 const last=new Map(),note=(key,d)=>{if(key&&rotationRecent78(d,day,21)&&(last.get(key)||'')<d)last.set(key,d)};
 const dx=profile.diagnostic;if(dx&&validDiagnostic(dx)&&rotationRecent78(dx.day,day,21))for(const q of diagnosticBank(dx.grade,dx.version))note(questionRotationKey78(q,q.subject,dx.grade),dx.day);
 for(const [d,r] of Object.entries(profile.records||{}))for(const [key,a] of Object.entries(r.answers||{})){
  if(typeof a?.first!=='boolean'&&typeof a?.last!=='boolean')continue;
  const q=r.questions?.[key];if(q)note(questionRotationKey78(q,key.split(':')[0],r.grade??g),a.actual||d);
 }
 for(const e of profile.history||[])if(rotationRecent78(e.day,day,21)){
  if(e.mode==='practice')note(rotationAttemptKey78(e,g),e.day);
  else if(e.mode==='review'||e.mode==='daily'){const p=profile.records?.[e.assigned],q=p?.questions?.[e.reviewKey||e.answerDetail?.key];if(q)note(questionRotationKey78(q,e.subject,p.grade??g),e.day)}
 }
 return last;
}
function rotationOrder78(order,keyFor,last){
 const tagged=order.map((id,i)=>({id,i,key:keyFor(id)}));
 tagged.sort((a,b)=>(last.get(a.key)||'').localeCompare(last.get(b.key)||'')||a.i-b.i);
 const seen=new Set(),first=[],repeat=[];
 for(const row of tagged){(seen.has(row.key)?repeat:first).push(row.id);seen.add(row.key)}
 return first.concat(repeat)
}
function rotationMarked78(q,key,last,day,observed=last){
 const date=observed.get(key),result=date?{...q,rotationReview:date===day?'오늘 다시 복습':'최근 학습 복습'}:q;
 if(key){last.set(key,day);observed.set(key,day)}return result
}
function reviewBadge78(q){
 if(q?.languageMaintenance123===true)return '<p class="muted rotation-review-label">🌱 지금 수준 연습 · 배운 원리를 새 자료에 적용해요.</p>';
 if(q?.languageProbe121===true)return '<p class="muted rotation-review-label">🌱 새로운 수준 도전 · 충분히 생각해 봐요.</p>';
 if(q?.mathBridge124===true)return '<p class="muted rotation-review-label">🌱 연결 개념 도전 · 이해한 원리를 새 단원에 써요.</p>';
 if(q?.mathMaintenance124===true)return '<p class="muted rotation-review-label">🌱 지금 수준 연습 · 다른 형태로 확인해요.</p>';
 if(q?.skillProbe120===true)return '<p class="muted rotation-review-label">🌱 개념 도전 · 배운 원리를 새로운 상황에 적용해요.</p>';
 return ['오늘 다시 복습','최근 학습 복습'].includes(q?.rotationReview)?'<p class="muted rotation-review-label">🌱 '+q.rotationReview+' · 이전에 만난 문제나 표현이에요.</p>':q?.generationLabel90?'<p class="muted rotation-review-label">✨ '+q.generationLabel90+'</p>':q?.readingBank===16?'<p class="muted rotation-review-label">✨ 새 자료 · 글의 근거를 찾아요.</p>':''
}
function rotationPick78(candidates,wanted,last,day,subject,g,preferred=[],observed=last){
 const out=[],used=new Set();
 // Prefer untouched material; within that group stay with the scheduled unit
 // when possible. Previously seen material is chosen oldest first and marked.
 for(let slot=0;slot<wanted&&used.size<candidates.length;slot++){
  const rows=candidates.map((c,i)=>({c,i,key:questionRotationKey78(c.q,subject,g)})).filter(x=>!used.has(x.i));
  rows.sort((a,b)=>(last.get(a.key)||'').localeCompare(last.get(b.key)||'')||
   Number(b.c.q.unit===preferred[slot])-Number(a.c.q.unit===preferred[slot])||a.i-b.i);
  const row=rows[0];if(!row)break;used.add(row.i);
  out.push({...row.c,q:rotationMarked78(row.c.q,row.key,last,day,observed)})
 }
 return out
}
function assignLearningRotation78(profile,p,day){
 const g=p.grade,last=rotationSeen78(profile,day,g,true,true,p.dailyExposure144?21:3),observed=p.dailyExposure144?dailyActualExposure144(profile,day,g):last;
 p.readingOrder=rotationOrder78(p.readingOrder,id=>'reading:'+id,last);
 const englishKeys=new Map((p.version>=27?english90Pool(g):english20Pool(g)).map(r=>[r.id,rotationEnglishKey78(r.phrase)]));
 p.englishOrder=rotationOrder78(p.englishOrder,id=>englishKeys.get(id)||id,last);
 p.rotation78={indices:{},reviews:{}};
 for(let si=0;si<subjects.length;si++){
  const s=subjects[si],n=p.targets[si],ctx={date:day,subject:s,plan:p};
  let selected=[];
  if(s==='수학'&&n){
   const candidates=Array.from({length:(p.dailyExposure144?Math.max(n*5,n+72):Math.max(n*2,n+24))},(_,index)=>({index,q:makeQuestion(ctx,index)}));
   selected=rotationPick78(candidates,n,last,day,s,g,candidates.slice(0,n).map(x=>x.q.unit),observed)
  }else for(let index=0;index<n;index++){
   const q=makeQuestion(ctx,index);selected.push({index,q:rotationMarked78(q,questionRotationKey78(q,s,g),last,day,observed)})
  }
  p.rotation78.indices[s]=selected.map(x=>x.index);
  p.rotation78.reviews[s]=selected.map(x=>x.q.rotationReview||null);
  selected.forEach(({q},i)=>{p.questions[s+':'+i]={...q,id:day+':'+s+':'+i}})
 }
 return p
}
function rotationQuestionForSlot78(ctx,slot){
 const q=rotationQuestionBase139(ctx,slot);
 return ctx.plan?.schoolChoices139===true?schoolFourth139(q,ctx.subject,q.grade||ctx.plan.grade,ctx.date+":"+ctx.subject+":"+slot):q;
}
function rotationQuestionBase139(ctx,slot){
 const p=ctx.plan,index=p.rotation78?.indices?.[ctx.subject]?.[slot];
 if(p.languageMaintenance123?.[ctx.subject]?.[slot])return languageMaintenanceQuestion123(p,ctx.date,p.languageMaintenance123[ctx.subject][slot]);
 if(p.languageProbes121?.[ctx.subject]?.slot===slot)return languageProbeQuestion121(p,ctx.date,p.languageProbes121[ctx.subject]);
 if(ctx.subject==='수학'&&p.mathBridge124?.slot===slot)return mathBridgeQuestion124(p,ctx.date,p.mathBridge124);
 if(ctx.subject==='수학'&&p.mathMaintenance124?.slot===slot)return mathMaintenanceQuestion124(p,ctx.date,p.mathMaintenance124);
 if(ctx.subject==='수학'&&p.skillProbe120?.slot===slot)return mathProbeQuestion120(p,ctx.date,p.skillProbe120);
 if(!Number.isInteger(index)||index<0)return makeQuestion(ctx,slot);
 const q=makeQuestion(ctx,index),review=p.rotation78?.reviews?.[ctx.subject]?.[slot];
 return {...q,id:ctx.date+':'+ctx.subject+':'+slot,...(['오늘 다시 복습','최근 학습 복습'].includes(review)?{rotationReview:review}:{})}
}


// The recommendation uses independent first daily attempts only. Existing
// daily records and all score/reward reports remain unchanged.
function adaptiveEligible82(q,a,subject){
 return typeof a?.first==='boolean'&&a.firstReadingSupport146!=='audio'&&q?.languageProbe121!==true&&!(subject==='수학'&&q?.skillProbe120===true)&&!['오늘 다시 복습','최근 학습 복습'].includes(q?.rotationReview)&&!(subject==='영어'&&(a.firstEnglishMode==='text'||a.firstListeningRequested94===false))
}
function adaptiveProfile82(profile){
 const records={};for(const [day,p] of Object.entries(profile.records||{})){
  const rows=Object.entries(p.answers||{}),kept=rows.filter(([k,a])=>adaptiveEligible82(p.questions?.[k],a,k.split(':')[0]));
  records[day]=kept.length===rows.length?p:{...p,answers:Object.fromEntries(kept)}
 }
 return {...profile,records}
}
function readingSchedule82(profile,g,level,day){return readingSchedule15(adaptiveProfile82(profile),g,level,day)}
function englishFocus82(profile,g,day){return english16Focus(adaptiveProfile82(profile),g,day)}
function mathTerm82(day){const m=Number(day.slice(5,7));return m>=3&&m<=8?1:2}
function mathUnitLabel82(unit,g,term){
 if(g===3&&unit==='math-shape')return term===1?'평면도형':'원';
 if(g===3&&unit==='math-mass')return '들이와 무게';
 if(g===3&&unit==='math-data')return '그림그래프';
 return units.find(u=>u.id===unit)?.name||unit
}
function mathFocus82(profile,g,day,includeToday=false,level=1){
 if(!Number.isInteger(g)||g<1||g>6)return null;const term=mathTerm82(day),allowed=new Set(math21PracticeUnits(g,term,level)),filtered=adaptiveProfile82(profile);
 filtered.records=Object.fromEntries(Object.entries(filtered.records).filter(([d,p])=>(includeToday?d<=day:d<day)&&p.grade===g&&mathTerm82(d)===term));
 // Preserve the established grade-two place-value recommendation when data
 // support it, then offer a current-term unit recommendation for any grade.
 const exact=math20Focus(filtered,g,day,includeToday);if(exact&&allowed.has(exact.unit))return {...exact,kind:'skill',label:math20Names[exact.skill]};
 const rows=Object.entries(filtered.records).sort(([a],[b])=>a.localeCompare(b)).flatMap(([_,p])=>Object.entries(p.answers||{}).filter(([k,a])=>k.startsWith('수학:')&&typeof a.first==='boolean'&&allowed.has(p.questions?.[k]?.unit)).sort(([a],[b])=>Number(a.split(':')[1])-Number(b.split(':')[1])).map(([k,a])=>({unit:p.questions[k].unit,ok:a.first}))).slice(-30);
 const counts={};for(const e of rows){const t=counts[e.unit]??={n:0,correct:0};t.n++;t.correct+=Number(e.ok)}
 const best=Object.entries(counts).filter(([,t])=>t.n>=2&&t.correct/t.n<.75).sort((a,b)=>a[1].correct/a[1].n-b[1].correct/b[1].n||b[1].n-a[1].n||a[0].localeCompare(b[0]))[0];
 return best?{kind:'unit',unit:best[0],label:mathUnitLabel82(best[0],g,term),...best[1]}:null
}

// v27 original language practice. Compositional contexts are versioned and
// independent of the historical v20 phrase schedule; no external AI needed.
function buildEnglish90Rows(g){const rows=[],items=[['pencil','연필'],['book','책'],['bag','가방'],['ruler','자'],['eraser','지우개'],['notebook','공책'],['ball','공'],['hat','모자'],['cup','컵'],['umbrella','우산']],colors=[['red','빨간'],['blue','파란'],['green','초록색'],['yellow','노란'],['purple','보라색'],['orange','주황색']],foods=[['water','물'],['milk','우유'],['juice','주스'],['bread','빵'],['rice','밥'],['an apple','사과 한 개'],['a sandwich','샌드위치 하나'],['a banana','바나나 한 개']],places=[['on the desk','책상 위에'],['under the chair','의자 아래에'],['in the bag','가방 안에'],['next to the box','상자 옆에']],actions=[['draw','그림 그리기'],['swim','수영하기'],['read books','책 읽기'],['play soccer','축구하기'],['ride a bike','자전거 타기'],['sing','노래하기'],['dance','춤추기'],['cook','요리하기']],routines=[['get up','일어나요','일어나는'],['eat breakfast','아침을 먹어요','아침을 먹는'],['go to school','학교에 가요','학교에 가는'],['read a book','책을 읽어요','책을 읽는'],['go to bed','잠자리에 들어요','잠자리에 드는']],nums=[['six','6시'],['seven','7시'],['eight','8시'],['nine','9시']];
 let n=0;const add=(frame,theme,phrase,meaning,situation,cue,aliases=[])=>rows.push({id:'en90-'+g+'-'+n++,frame90:frame,theme,situation,cue,phrase,meaning,aliases,unit:cue?'english-dialogue':'english-words'}),a=x=>/^[aeiou]/i.test(x)?'an ':'a ',josa=(w,c,v)=>w+((w.charCodeAt(w.length-1)-0xac00)%28?c:v);
 for(const [word,ko] of items.slice(0,g<=2?8:10))for(const [color,kcolor] of colors.slice(0,g===1?4:6)){const phrase=g<=2?(a(color)+color+' '+word):('My '+word+' is '+color+'.'),meaning=g<=2?kcolor+' '+ko:'내 '+ko+' 색은 '+(kcolor.endsWith('색')?kcolor:kcolor+'색')+'이에요.';add('color','일상',phrase,meaning,'물건의 색을 설명해요.');}
 for(const [word,ko] of items.slice(0,g<=2?6:10)){const phrase='Can I borrow your '+word+'?';add('borrow','학교',phrase,josa(ko,'을','를')+' 잠깐 빌려도 될까요?','친구의 '+josa(ko,'이','가')+' 필요해요. 잠깐 빌려 달라고 부탁해요.','Do you need something?',['May I borrow your '+word+'?','Can I borrow the '+word+'?']);}
 for(const [food,kfood] of foods){const amount=food.startsWith('a ')||food.startsWith('an ')?food:'some '+food,phrase='Can I have '+amount+'?';add('request','식사',phrase,josa(kfood,'을','를')+' 주시겠어요?','식탁에서 '+josa(kfood,'이','가')+' 먹고 싶어 부탁해요.','What would you like?',['May I have '+amount+'?','I would like '+amount+', please.']);}
 for(const [word,ko] of items.slice(0,g<=2?5:9))for(const [place,kplace] of places.slice(0,g===1?3:4)){if(word==='bag'&&place==='in the bag'||word==='umbrella'&&place==='in the bag')continue;const phrase='The '+word+' is '+place+'.';add('location','찾기',phrase,josa(ko,'은','는')+' '+kplace+' 있어요.','친구가 '+josa(ko,'을','를')+' 찾고 있어요. '+kplace+' 있다고 답해요.','Where is the '+word+'?',['It is '+place+'.',"It's "+place+'.']);}
 for(const [action,ka] of actions){const phrase='I can '+action+'.';add('ability','활동',phrase,josa(ka,'을','를')+' 할 수 있어요.','친구가 할 수 있는 일을 묻습니다. '+josa(ka,'을','를')+' 할 수 있다고 답해요.','What can you do?');}
 if(g>=2)for(const [act,ka,noun] of routines)for(const [time,kt] of nums){if(act==='go to bed'&&time==='six'||act==='go to school'&&time==='nine'&&g===2)continue;const phrase='I '+act+' at '+time+'.';add('routine','시간',phrase,kt+'에 '+ka,'친구에게 '+noun+' 시간을 '+kt+'라고 말해요.','What time do you '+act+'?',['At '+time+'.','I '+act+' at '+time+' o’clock.']);}
 if(g>=3)for(const [word,ko] of items.slice(0,6))for(const [price,eng] of [[1000,'one thousand'],[2000,'two thousand'],[3000,'three thousand'],[5000,'five thousand']]){const phrase='The '+word+' is '+eng+' won.';add('price','가상 상점',phrase,josa(ko,'은','는')+' '+price+'원이에요.','가상 가격표에서 '+josa(ko,'이','가')+' '+price+'원입니다. 금액을 말해요.','How much is the '+word+'?',['It costs '+eng+' won.','It is '+price+' won.','It is '+eng+' won.','It is '+price.toLocaleString('en-US')+' won.']);}
 if(g>=4)for(const [reason,kr] of [['it is raining','비가 와서'],['I am tired','피곤해서'],['I have homework','숙제가 있어서'],['it is cold','추워서'],['I like reading','독서를 좋아해서'],['my friend is coming','친구가 와서']]){const phrase='I want to stay home because '+reason+'.';add('reason','이유',phrase,kr+' 집에 있고 싶어요.',kr+' 집에 있고 싶다고 설명해요.','Why do you want to stay home?');}
 return rows}
const english90ByGrade=Object.fromEntries(Array.from({length:6},(_,i)=>[i+1,buildEnglish90Rows(i+1)]));
function english90Pool(g,unit){const old=english20Pool(g,unit),seen=new Set(old.map(q=>rotationEnglishKey78(q.phrase))),added=english90ByGrade[diagnosticGrade(g)].filter(r=>!unit||r.unit===unit).filter(r=>{const k=rotationEnglishKey78(r.phrase);if(seen.has(k))return false;seen.add(k);return true});return old.concat(added)}
function english90FocusFrame(p,g,day){const rows=Object.entries(p.records||{}).filter(([d,r])=>d<day&&diagnosticGrade(r.grade)===diagnosticGrade(g)&&Date.parse(day)-Date.parse(d)<=14*86400000).sort(([a],[b])=>b.localeCompare(a));for(const [d,r] of rows)for(const [k,q] of Object.entries(r.questions||{}).reverse()){const a=r.answers?.[k];if(!k.startsWith('영어:')||!q.contextFrame90||!adaptiveEligible82(q,a,'영어'))continue;return a.first===false?q.contextFrame90:null}return null}
function english90Schedule(p,g,day,unit){const pool=english90Pool(g,unit),base=english19Schedule(p,g,day,unit,pool),byId=new Map(pool.map(r=>[r.id,r])),focus=english90FocusFrame(p,g,day),last=new Set(Object.entries(p.records||{}).filter(([d])=>d<day).flatMap(([,r])=>Object.values(r.questions||{}).filter(q=>q.englishId).map(q=>q.englishId)));if(!focus)return {...base,frame:null};const order=base.order.slice(),preferred=order.filter(id=>byId.get(id)?.frame90===focus&&!last.has(id)).slice(0,2);for(let i=0;i<preferred.length;i++){const id=preferred[i];order.splice(order.indexOf(id),1);order.splice(Math.min(i*3,order.length),0,id)}return {...base,order,frame:preferred.length?focus:null}}
function generateEnglish90(ctx,i,unit){const p=ctx.plan,g=diagnosticGrade(p.grade),level=p.levels?.['영어']??1,pool=english90Pool(g,unit),ids=new Set(pool.map(r=>r.id)),stored=Array.isArray(p.englishOrder)?p.englishOrder.filter(id=>ids.has(id)):[],order=stored.length===pool.length&&new Set(stored).size===pool.length?stored:english90Schedule({},g,ctx.date,unit).order,row=pool.find(r=>r.id===order[i%order.length]);if(!row?.frame90){const old=english20Pool(g,unit).map(r=>r.id),idx=i%old.length,pos=old.indexOf(row.id);[old[idx],old[pos]]=[old[pos],old[idx]];return generateEnglish20({...ctx,plan:{...p,englishOrder:old}},i,unit)}const focus=english16Skills.includes(p.englishFocus)?p.englishFocus:null,cycle=focus?[focus,...english16Skills.filter(s=>s!==focus),focus]:english16Skills,skill=cycle[i%cycle.length],seed=ctx.date+':en90:'+i+':'+row.id,frame=pool.filter(r=>r.id!==row.id&&r.frame90===row.frame90&&r.phrase!==row.phrase&&r.meaning!==row.meaning&&!row.aliases.includes(r.phrase)),other=(frame.length>=2?frame:pool.filter(r=>r.unit===row.unit&&r.id!==row.id&&r.phrase!==row.phrase&&r.meaning!==row.meaning)).slice().sort((a,b)=>hash(seed+a.id)-hash(seed+b.id)),label=p.englishFrame90===row.frame90?'다른 상황으로 유사 연습':'새 상황 표현';
 const same={contextFrame90:row.frame90,generationLabel90:label,englishTheme:row.theme};if(!row.cue){return {...english16Question(row,[row,...other],skill,level,g,seed),...same,englishBank:19}}const choices=skill!=='표현 연습'||level===0||g<=2&&level===1,opts=[row.phrase,...other.slice(0,2).map(r=>r.phrase)].sort((a,b)=>hash(seed+a)-hash(seed+b));return {englishBank:20,englishSkill:skill,englishId:row.id,...same,dialogueCue:row.cue,unit:row.unit,q:'상황: '+row.situation+(skill==='읽기 이해'?'\n상대방: '+row.cue:'')+'\n'+(skill==='읽기 이해'?'상대방의 말을 읽고 알맞은 대답을 골라요.':choices?'상대방의 말을 듣고 알맞은 대답을 골라요.':'상대방의 말을 듣고 알맞은 영어 표현으로 답해요.'),audio:row.cue,answer:row.phrase,aliases:row.aliases.slice(),lang:'en-US',responseType:'english-phrase',ex:'상대방: '+row.cue+' · 내 대답: '+row.phrase+' ('+row.meaning+')',...(choices?{opts}:{})}}
// v0.93 listening presentation: the former Korean dialogue situation stated
// the intended answer. Keep the persisted prompt, choices, answer and ID intact
// (including old unfinished or completed plans), but show a neutral prompt.
// Give the otherwise underdetermined reply a short *English* clue, then the
// original audio question. Text fallback renders exactly the same two sentences.
function dialogueListening93(q){
 return q?.englishSkill==='듣기 이해'&&q.englishBank===20&&typeof q.audio==='string';
}
function dialogueReading138(q){return q?.englishSkill==='읽기 이해'&&q.englishBank===20&&typeof q.audio==='string'}
function listeningPrompt93(q){
 if(dialogueListening93(q))return '상황: 두 사람이 대화하고 있어요.\n영어 상황과 질문을 듣고 알맞은 대답을 골라요.';
 if(dialogueReading138(q)){const text=dialogueContext138(q);if(text)return '상황: 두 사람이 대화하고 있어요.\n'+text+'\n알맞은 대답을 골라요.'}
 return q?.q||'';
}
const listeningContext93={
 2:[
  'You meet your teacher in the morning.',
  'Imagine your name is Min.',
  'You want a glass of milk.',
  'You feel very good today.',
  'You pass your pencil to your friend.',
  'Your friend thanks you for helping.',
  'Look! There is a bird.',
  'Look outside. Rain is falling.',
  'You want to join the game.',
  'You enjoy eating apples.',
  'Your family has helped you.',
  'It is late in the evening.'
 ],
 3:[
  'You have no notebook for class.',
  'Look on the desk.',
  'You have a pencil and paper. You are making a picture.',
  'You want to know the price.',
  'You feel thirsty. You want a glass of water.',
  'You need to find the restroom.',
  'You travel on foot.',
  'Dark clouds are coming. Expect some rain.',
  'You know how to swim.',
  'You did not hear the words clearly.',
  'You plan to finish your homework and then eat dinner.',
  'Your favorite season is spring.'
 ]
};
function generatedListeningContext93(q){
 const id=/^en90-([1-6])-\d+$/.exec(q.englishId||'');
 if(!id)return null;
 const row=english90ByGrade[Number(id[1])]?.find(r=>r.id===q.englishId);
 // Do not substitute content for an unknown/edited historical item. Match its
 // canonical answer as well as its identifier before using the English clue.
 if(!row||row.phrase!==q.answer||row.cue!==q.audio)return null;
 let m;
 switch(row.frame90){
  case 'borrow':
   m=/^Can I borrow your (.+)\?$/.exec(row.phrase);return m?'Your friend has '+(/^[aeiou]/i.test(m[1])?'an ':'a ')+m[1]+'. You left yours at home.':null;
  case 'request':
   m=/^Can I have (.+)\?$/.exec(row.phrase);return m?'You are at the table. You decide to ask for '+m[1]+'.':null;
  case 'location':
   m=/^The (.+?) is ((?:on|under|in|next to) the .+)\.$/.exec(row.phrase);return m?'You have found it. Look '+m[2].replace(/^under /,'below ').replace(/^next to /,'beside ').replace(/^on /,'on top of ').replace(/^in /,'inside ')+'.':null;
  case 'ability':
   m=/^I can (.+)\.$/.exec(row.phrase);return m?'You learned how to '+m[1]+'. Now you can do it yourself.':null;
  case 'routine':
   m=/^I (.+) at (.+)\.$/.exec(row.phrase);return m?'Check your daily schedule. The clock shows '+m[2]+" o'clock.":null;
  case 'price':
   m=/^The (.+?) is (.+) won\.$/.exec(row.phrase);return m?'You are at a shop. The price tag shows '+m[2]+' won.':null;
  case 'reason':
   m=/^I want to stay home because (.+)\.$/.exec(row.phrase);
   if(!m)return null;
   return ({
    'it is raining':'Rain is falling outside.',
    'I am tired':'You need some rest.',
    'I have homework':'You still need to finish your homework.',
    'it is cold':'The weather is very cold.',
    'I like reading':'You enjoy reading books.',
    'my friend is coming':'A friend will visit you.'
   })[m[1]]||null;
  default:return null
 }
}
function dialogueContext138(q){
 const id=/^en20-([23])-p(\d+)$/.exec(q.englishId||'');
 let clue=null;
 if(id){
  const g=Number(id[1]),i=Number(id[2]),row=english20Dialogues[g]?.[i];
  if(row&&row[2]===q.audio&&row[3]===q.answer)clue=listeningContext93[g]?.[i]
 }else clue=generatedListeningContext93(q);
 return clue?clue+' '+q.audio:null
}
function listeningAudio93(q){return dialogueListening93(q)||dialogueReading138(q)?dialogueContext138(q)||q.audio:q?.audio||''}


// v0.120 isolated pilot: evidence-based adjacent-grade math challenge by unit.
// Prototype; not connected to production plans. The actual enrollment grade is never changed.
const mathSkillUnits120 = new Set(['math-add','math-sub','math-mul','math-div','math-shape','math-data','math-fraction','math-decimal','math-length','math-time','math-mass','math-angle','math-polygon','math-pattern','math-big-number','math-transform','math-mixed','math-factors','math-equivalent','math-area','math-rounding','math-solid','math-average','math-probability','math-ratio','math-volume','math-proportion','math-circle']);
function mathProbeForm120(q){return q.mathProbeForm124||q.grade3?.skill||q.upperStyle||q.mathStyle||q.story17?.type||q.art?.kind||String(q.q||'').replace(/[0-9,]+/g,'#')}
function mathEvidence120(profile,before,enrolled,unit,keyOf){
 const byGrade=new Map(), unique=new Set(), min=new Date(Date.parse(before+'T00:00:00Z')-90*86400000).toISOString().slice(0,10);
 for(const [assigned,p] of Object.entries(profile.records||{}).sort(([a],[b])=>a.localeCompare(b))){
  if(assigned<min||assigned>=before)continue;
  for(const [k,a] of Object.entries(p.answers||{}).sort(([a],[b])=>Number(a.split(':')[1])-Number(b.split(':')[1]))){
   const q=p.questions?.[k],actual=a.actual||assigned,g=q?.grade;
   if(!k.startsWith('수학:')||!q||q.unit!==unit||!mathSkillUnits120.has(unit)||!Number.isInteger(g)||g<enrolled||g>6||typeof a.first!=='boolean'||a.hintPending||a.skipped||q.rotationReview||actual<min||actual>=before||![1,2].includes(q.level))continue;
   const key=keyOf(q,'수학',g);if(!key||unique.has(key))continue;unique.add(key);
   const rows=byGrade.get(g)||[];rows.push({day:actual,key,ok:a.first,probe:q.skillProbe120===true&&verifiedPriorProbe137(q,p),advanced:q.level===2,form:mathProbeForm120(q)});byGrade.set(g,rows);
  }
 }
 return byGrade;
}
function mathEvidenceStats120(rows){
 const recent=rows.slice(-20),n=recent.length,correct=recent.filter(x=>x.ok).length,days=new Set(recent.map(x=>x.day)).size,advanced=recent.filter(x=>x.advanced&&x.ok).length;
 return {n,correct,days,advanced,forms:new Set(recent.filter(x=>x.ok).map(x=>x.form)).size,rate:n?correct/n:0};
}
// A genuine independent challenge belongs to the skill/grade actually
// assessed, not to the child's enrollment on the day we read the report.
function verifiedPriorProbe137(q,plan){
 return Number.isInteger(q?.enrolledGrade120)&&q.enrolledGrade120>=1&&q.enrolledGrade120<q.grade&&plan?.grade===q.enrolledGrade120;
}
function strongProbe137(s){return s.n>=6&&s.days>=3&&s.rate>=.83&&s.advanced>=2&&s.forms>=2}
function weakRecent137(s){return s.n>=3&&s.rate<.6}
function levelContinuity137(evidence,enrolled,base,baseReady){
 const proofAt=g=>mathEvidenceStats120((evidence.get(g)||[]).filter(x=>x.probe));
 // Conflicting recent lower-level evidence pauses progression rather than
 // letting an older or higher sample hide a weakness.
 if(weakRecent137(base))return {ready:baseReady,grade:enrolled,proof:null};
 const priorBase=proofAt(enrolled),priorBaseReady=strongProbe137(priorBase);
 let grade=enrolled,proof=null;
 for(let n=enrolled+1;n<=6;n++){
  const recent=proofAt(n);if(weakRecent137(recent))break;
  if(strongProbe137(recent)){grade=n;proof=recent}
 }
 return {ready:baseReady||priorBaseReady||grade>enrolled,grade,proof};
}
function mathSkillDecision120(profile,before,enrolled,unit,keyOf){
 const evidence=mathEvidence120(profile,before,enrolled,unit,keyOf),base=mathEvidenceStats120(evidence.get(enrolled)||[]),result={unit,enrolled,verifiedGrade:enrolled,challengeGrade:null,base,probe:null,reason:'insufficient'};
 // No single diagnostic, basic-only success or repeated exposure may promote.
 const anchor=levelContinuity137(evidence,enrolled,base,base.n>=8&&base.days>=3&&base.rate>=.85&&base.advanced>=2);
 if(!anchor.ready)return result;
 if(anchor.grade>enrolled){result.verifiedGrade=anchor.grade;result.reason='verified';result.retainedEvidence137=anchor.proof;}else result.reason='ready';
 for(let g=anchor.grade+1;g<=6;g++){
  const rows=(evidence.get(g)||[]).filter(x=>x.probe),s=mathEvidenceStats120(rows);result.probe=s;
  if(s.n>=6&&s.days>=3&&s.rate>=0.83&&s.advanced>=2&&s.forms>=2){result.verifiedGrade=g;result.reason='verified';continue;}
  // A weak recent challenge sample stops further challenge until later base practice.
  if(s.n>=3&&s.rate<0.6){const last=rows.at(-1)?.day,remedial=(evidence.get(g-1)||[]).filter(x=>x.day>last&&x.ok);if(!last||Date.parse(before)-Date.parse(last)<7*86400000||remedial.length<4||new Set(remedial.map(x=>x.day)).size<2){result.reason='review';return result;}result.reason='retry_after_review';}
  result.challengeGrade=g;return result;
 }
 return result;
}


function mathContentTerm120(ctx){return [1,2].includes(ctx?.skillTerm120)?ctx.skillTerm120:mathTerm82(ctx.date)}
function mathProbeQuestion120(p,day,spec){
 const plan={...p,grade:spec.grade,levels:{...p.levels,'수학':spec.level},mathFocus:null};
 const raw=spec.variant124===true?mathProbeVariant124(p,day,spec):generateMath24({date:day,subject:'수학',plan,skillTerm120:spec.term},spec.index,spec.unit);
 if(!validQuestion(raw)||raw.unit!==spec.unit)throw Error('Invalid math challenge');
 return {...raw,schema:1,id:day+':수학:'+spec.slot,grade:spec.grade,level:spec.level,term:spec.term,verified:false,skillProbe120:true,enrolledGrade120:p.grade};
}
function addMathProbe120(profile,p,day){
 if((profile.config?.difficulty||'auto')!=='auto'||p.targets[1]<3||!Number.isInteger(p.grade)||p.grade<1||p.grade>=6)return p;
 const g=p.grade,term=mathTerm82(day),seen=rotationSeen78(profile,day,g,true,true);
 const slots=Object.entries(p.questions).filter(([k,q])=>k.startsWith('수학:')&&mathSkillUnits120.has(q.unit)&&!q.rotationReview);
 const eligible=slots.map(([k,q])=>({slot:Number(k.split(':')[1]),unit:q.unit,d:mathSkillDecision120(profile,day,g,q.unit,questionRotationKey78)})).filter(x=>x.d.challengeGrade).map(x=>({...x,term:[term,3-term].find(t=>math21Units(x.d.challengeGrade,t,1).includes(x.unit))})).filter(x=>x.term);
 // Prefer a repeated current unit, but a single same-unit challenge is allowed even for smaller study targets.
 const counts={};for(const [,q] of slots)counts[q.unit]=(counts[q.unit]||0)+1;
 const choices=eligible.sort((a,b)=>(a.d.probe?.n||0)-(b.d.probe?.n||0)||Number(counts[b.unit]>=2)-Number(counts[a.unit]>=2)||a.slot-b.slot);
 for(const row of choices){
  const level=(row.d.probe?.n||0)%3===2?2:1,used=new Set(Object.values(p.questions).map(q=>questionRotationKey78(q,'수학',q.grade??g)));
  const forms=new Map();for(const e of mathEvidence120(profile,day,g,row.unit,questionRotationKey78).get(row.d.challengeGrade)||[])if(e.probe)forms.set(e.form,(forms.get(e.form)||0)+1);let best=null;
  for(let i=0;i<32;i++){
   const spec={slot:row.slot,unit:row.unit,grade:row.d.challengeGrade,term:row.term,level,index:128+hash(day+':math-probe:'+row.unit)%128+i,variant124:true};
   let q;try{q=mathProbeQuestion120(p,day,spec)}catch(_){continue}const key=questionRotationKey78(q,'수학',q.grade);if(seen.has(key)||used.has(key))continue;
   const seenForm=forms.get(mathProbeForm120(q))||0;if(!best||seenForm<best.seenForm)best={spec,q,seenForm};if(seenForm===0)break;
  }
  if(best){p.skillProbe120=best.spec;p.questions['수학:'+row.slot]=best.q;p.rotation78.reviews['수학'][row.slot]=null;return p;}
 }
 return p;
}
function mathSkillReview120(profile,g,day){
 if(!Number.isInteger(g)||g<1||g>6)return [];
 return [...mathSkillUnits120].map(u=>mathSkillDecision120(profile,day,g,u,questionRotationKey78)).filter(r=>r.base.n>0||r.verifiedGrade>g).sort((a,b)=>b.base.n-a.base.n);
}

// v121: Separate, observed language levels by skill. Dates refer to actual
// independent first attempts. Past snapshots and enrollment remain unchanged.
const languageSkills121={'문해력':['글 속 단서 찾기','핵심 내용 짧게 답하기','이유·관계 생각하기'],'영어':['듣기 이해','읽기 이해','표현 연습']};
function languageSkill121(q,s){return s==='문해력'?q?.readingSkill:q?.englishSkill}
function languageValidEvidence121(q,a,s){
 if(!q||!a||typeof a.first!=='boolean'||a.firstReadingSupport146==='audio'||a.hintPending||a.skipped||q.rotationReview||![1,2].includes(q.level))return false;
 if(s==='문해력')return q.contentId&&isVerifiedReadingSource(q);
 if(s==='영어'){const skill=q.englishSkill;return skill==='듣기 이해'?a.firstEnglishMode==='listening'&&a.firstListeningRequested94===true:skill==='읽기 이해'?a.firstEnglishMode==='reading':skill==='표현 연습'?a.firstEnglishMode==='expression'&&(!q.opts||!q.opts.length):false}
 return false;
}
function languageEvidence121(profile,before,enrolled,s,skill){
 const byGrade=new Map(),seen=new Set(),min=new Date(Date.parse(before+'T00:00:00Z')-90*86400000).toISOString().slice(0,10);
 for(const [d,p] of Object.entries(profile.records||{}).sort(([a],[b])=>a.localeCompare(b))){
  if(d<min||d>=before)continue;
  for(const [k,a] of Object.entries(p.answers||{})){
   const q=p.questions?.[k],g=q?.grade,actual=a.actual||d;
   if(!k.startsWith(s+':')||languageSkill121(q,s)!==skill||!Number.isInteger(g)||g<enrolled||g>6||actual<min||actual>=before||!languageValidEvidence121(q,a,s))continue;
   const key=questionRotationKey78(q,s,g);if(!key||seen.has(key))continue;seen.add(key);
   const rows=byGrade.get(g)||[];rows.push({day:actual,key,ok:a.first,advanced:q.level===2,form:s==='문해력'?q.topic:q.contextFrame90||q.unit,probe:q.languageProbe121===true&&verifiedPriorProbe137(q,p)});byGrade.set(g,rows);
  }
 }
 return byGrade;
}
function languageDecision121(profile,day,g,s,skill){
 const evidence=languageEvidence121(profile,day,g,s,skill),base=mathEvidenceStats120(evidence.get(g)||[]),r={subject:s,skill,enrolled:g,verifiedGrade:g,challengeGrade:null,base,probe:null,reason:'insufficient'};
 const anchor=levelContinuity137(evidence,g,base,base.n>=8&&base.days>=3&&base.rate>=.85&&base.advanced>=2&&base.forms>=2);
 if(!anchor.ready)return r;
 if(anchor.grade>g){r.verifiedGrade=anchor.grade;r.reason='verified';r.retainedEvidence137=anchor.proof;}
 for(let n=anchor.grade+1;n<=6;n++){
  const rows=(evidence.get(n)||[]).filter(e=>e.probe),st=mathEvidenceStats120(rows);r.probe=st;
  if(st.n>=6&&st.days>=3&&st.rate>=.83&&st.advanced>=2&&st.forms>=2){r.verifiedGrade=n;r.reason='verified';continue}
  if(st.n>=3&&st.rate<.6){const last=rows.at(-1)?.day,rest=(evidence.get(n-1)||[]).filter(x=>x.day>last&&x.ok);if(!last||Date.parse(day)-Date.parse(last)<7*86400000||rest.length<4||new Set(rest.map(x=>x.day)).size<2){r.reason='review';return r}}
  r.reason='ready';r.challengeGrade=n;return r;
 }
 return r;
}
function languageProbeQuestion121(p,day,spec){
 const s=spec.subject,plan={...p,grade:spec.grade,levels:{...p.levels,[s]:spec.level}};
 const pool=s==='문해력'?languageReadingPool121(spec.grade,spec.level):english90Pool(spec.grade),ids=pool.map(r=>r.id);
 if(!ids.includes(spec.rowId))throw Error('unavailable language challenge');
 const newRow=s==='문해력'&&readingProbeRows121.find(r=>r.id===spec.rowId);if(newRow){const q=newReadingProbe121(newRow,spec.skill,spec.level,spec.grade,day);if(!isVerifiedReadingSource(q)||!validQuestion(q))throw Error('source');return {...q,id:day+':'+s+':'+spec.slot,languageProbe121:true,enrolledGrade120:p.grade}}
 const order=[spec.rowId,...ids.filter(id=>id!==spec.rowId)].filter(id=>s!=='문해력'||!id.startsWith('readprobe121-'));
 if(s==='문해력'){plan.readingOrder=order;plan.readingFocus=spec.skill}
 else{plan.englishOrder=order;plan.englishFocus=spec.skill;plan.englishFrame90=null}
 const q=makeQuestion({date:day,subject:s,plan},0);
 if(languageSkill121(q,s)!==spec.skill||s==='문해력'&&!isVerifiedReadingSource(q)||s==='영어'&&spec.skill==='표현 연습'&&q.opts?.length)throw Error('invalid language challenge');
 return {...q,id:day+':'+s+':'+spec.slot,languageProbe121:true,enrolledGrade120:p.grade};
}
function addLanguageProbes121(profile,p,day){
 if((profile.config?.difficulty||'auto')!=='auto'||p.grade<1||p.grade>=6)return p;
 const g=p.grade,specs={};
 for(const s of Object.keys(languageSkills121)){
  if(p.targets[subjects.indexOf(s)]<3)continue;
  const slots=Object.entries(p.questions).filter(([k,q])=>k.startsWith(s+':')&&!q.rotationReview&&languageSkills121[s].includes(languageSkill121(q,s)));
  const decisions=slots.map(([k,q])=>({slot:Number(k.split(':')[1]),skill:languageSkill121(q,s),d:languageDecision121(profile,day,g,s,languageSkill121(q,s))})).filter(r=>r.d.challengeGrade).sort((a,b)=>(a.d.probe?.n||0)-(b.d.probe?.n||0)||a.slot-b.slot);
  // Unlike an age label, a higher-level question must actually use a new
  // topic/phrase unavailable at the previous grade, with an evidence passport.
  const seen=new Set([...Object.values(profile.records||{}).flatMap(r=>Object.entries(r.questions||{}).filter(([k])=>k.startsWith(s+':')).map(([,q])=>questionRotationKey78(q,s,q.grade))),...slots.map(([,q])=>questionRotationKey78(q,s,q.grade)),...rotationSeen78(profile,day,g,true,true).keys()]);
  for(const row of decisions){
   const n=row.d.challengeGrade,level=(row.d.probe?.n||0)%3===2?2:1,prior=s==='문해력'?languageReadingPool121(n-1,2):english90Pool(n-1),current=s==='문해력'?languageReadingPool121(n,level):english90Pool(n),priorKeys=new Set(prior.map(r=>s==='문해력'?r.id:rotationEnglishKey78(r.phrase)));
   const candidates=current.filter(r=>!priorKeys.has(s==='문해력'?r.id:rotationEnglishKey78(r.phrase))).sort((a,b)=>hash(day+row.skill+a.id)-hash(day+row.skill+b.id));
   for(const candidate of candidates){
    const spec={subject:s,slot:row.slot,skill:row.skill,grade:n,level,rowId:candidate.id};let q;try{q=languageProbeQuestion121(p,day,spec)}catch(_){continue}
    const key=questionRotationKey78(q,s,n);if(seen.has(key))continue;
    specs[s]=spec;p.questions[s+':'+row.slot]=q;p.rotation78.reviews[s][row.slot]=null;break
   }
   if(specs[s])break;
  }
 }
 if(Object.keys(specs).length)p.languageProbes121=specs;
 return p;
}
function languageReview121(profile,g,day){if(!Number.isInteger(g)||g<1||g>6)return [];return Object.entries(languageSkills121).flatMap(([s,skills])=>skills.map(k=>languageDecision121(profile,day,g,s,k))).filter(r=>r.base.n>0||r.verifiedGrade>g)}

// v123: successful higher-level evidence should not leave the learner with
// only their enrollment-level bank after the last available challenge.
function languageMaintenanceQuestion123(p,day,spec){
 return {...languageProbeQuestion121(p,day,spec),languageMaintenance123:true};
}
function addLanguageMaintenance123(profile,p,day){
 if((profile.config?.difficulty||'auto')!=='auto'||p.grade<1||p.grade>=6)return p;
 const enrolled=p.grade,all={};
 for(const s of Object.keys(languageSkills121)){
  const target=p.targets[subjects.indexOf(s)]||0;if(target<3)continue;
  const decisions=new Map(languageSkills121[s].map(skill=>[skill,languageDecision121(profile,day,enrolled,s,skill)]));
  const slots=Object.entries(p.questions).filter(([k,q])=>k.startsWith(s+':')&&!q.rotationReview&&!q.languageProbe121&&decisions.get(languageSkill121(q,s))?.verifiedGrade>enrolled);
  const seen=new Set([...Object.values(profile.records||{}).flatMap(r=>Object.entries(r.questions||{}).filter(([k])=>k.startsWith(s+':'))).map(([,q])=>questionRotationKey78(q,s,q.grade)),...Object.entries(p.questions).filter(([k])=>k.startsWith(s+':')).map(([,q])=>questionRotationKey78(q,s,q.grade))]);
  const max=Math.min(2,Math.floor(target/3)),selected={};
  for(const [key,old] of slots){
   const skill=languageSkill121(old,s),n=decisions.get(skill).verifiedGrade,slot=Number(key.split(':')[1]),level=2;
   const prior=s==='문해력'?languageReadingPool121(n-1,2):english90Pool(n-1),current=s==='문해력'?languageReadingPool121(n,level):english90Pool(n),lower=new Set(prior.map(r=>s==='문해력'?r.id:rotationEnglishKey78(r.phrase)));
   const candidates=current.filter(r=>!lower.has(s==='문해력'?r.id:rotationEnglishKey78(r.phrase))).sort((a,b)=>hash(day+':maintain:'+skill+a.id)-hash(day+':maintain:'+skill+b.id));
   for(const r of candidates){const spec={subject:s,slot,skill,grade:n,level,rowId:r.id};let q;try{q=languageMaintenanceQuestion123(p,day,spec)}catch(_){continue}const k=questionRotationKey78(q,s,n);if(!k||seen.has(k))continue;
    selected[slot]=spec;p.questions[key]=q;p.rotation78.reviews[s][slot]=null;seen.add(k);break;
   }
   if(Object.keys(selected).length>=max)break;
  }
  if(Object.keys(selected).length)all[s]=selected;
 }
 if(Object.keys(all).length)p.languageMaintenance123=all;
 return p;
}

// The original generator remains the source for already-saved plans. New
// high-level probes use a second actual reasoning form, not just a new label.
function mathProbeVariant124(p,day,spec){
 const raw=generateMath24({date:day,subject:'수학',plan:{...p,grade:spec.grade,levels:{...p.levels,'수학':spec.level},mathFocus:null},skillTerm120:spec.term},spec.index,spec.unit);
 const g=spec.grade,u=spec.unit;if(g<4||spec.variant124!==true)return raw;
 const special=(g===4&&u==='math-shape')||(g===5&&u==='math-solid');if(!special&&spec.index%2===0)return raw;
 const h=hash(day+':math124:'+g+':'+u+':'+spec.index),a=2+h%7,b=2+Math.floor(h/17)%7,c=2+Math.floor(h/73)%7;
 const mk=(q,answer,ex,extra={})=>({q,answer:String(answer),ex,unit:u,...extra,...(extra.opts?{opts:extra.opts.slice(h%extra.opts.length).concat(extra.opts.slice(0,h%extra.opts.length))}:{}),mathProbeForm124:extra.mathProbeForm124||'reasoning-alternative'});
 const num=(n,d)=>simplifiedFraction(n,d),decimal=n=>scaledDecimal(n,2);
 if(g===4&&u==='math-mul'){const price=100+a*7,x=10+b,y=2+c;return mk('한 상자에 공책 '+price+'권이 들어 있어요. 오전에 '+x+'상자, 오후에 '+y+'상자를 받았어요. 모두 몇 권인가요?',price*(x+y),'먼저 상자 수를 합하면 '+(x+y)+'상자예요. 같은 수량의 묶음이므로 '+price+' × ('+x+' + '+y+') = '+price*(x+y)+'권입니다. 두 번 나누어 곱해도 같은 값이 돼요.',{answerUnit:'권',upperStyle:'long-multiply',mathProbeForm124:'distributive-groups'})}
 if(g===4&&u==='math-div'){const d=10+a,q=10+b,rem=c,total=d*q+rem;return mk('사탕 '+total+'개를 '+d+'개씩 묶었어요. 완성된 묶음으로 만들지 못하고 남은 사탕은 몇 개인가요?',rem,d+'개씩 '+q+'묶음이면 '+d*q+'개입니다. '+total+' − '+d*q+' = '+rem+'개가 남아요. 나머지는 한 묶음의 수보다 작아야 해요.',{answerUnit:'개',upperStyle:'long-divide',mathProbeForm124:'remainder-verification'})}
 if(g===4&&u==='math-fraction'){const d=10+a,x=2+b%4,missing=1+c%4,t=x+missing;return mk('같은 크기의 피자에서 이미 '+x+'/'+d+'를 먹었어요. 먹은 양이 모두 '+t+'/'+d+'가 되려면 얼마를 더 먹어야 할까요? 분모는 그대로 쓰세요.',missing+'/'+d,'같은 크기의 조각 수를 비교해요. '+t+' − '+x+' = '+missing+'조각이므로 '+missing+'/'+d+'예요. '+x+'/'+d+'에 더해서 확인할 수 있어요.',{responseType:'fraction',upperStyle:'same-denominator',mathProbeForm124:'missing-addend-fraction'})}
 if(g===4&&u==='math-decimal'){const x=a*100+b*10+c,y=b*100+c*10+a;return mk('철사 '+decimal(x)+'m에 같은 종류의 철사를 이어 전체 '+decimal(x+y)+'m가 되었어요. 새로 이은 부분은 몇 m인가요?',decimal(y),'전체 길이에서 처음 길이를 빼요. 같은 자릿값끼리 맞추면 '+decimal(x+y)+' − '+decimal(x)+' = '+decimal(y)+'m입니다. 다시 더하면 전체 길이가 됩니다.',{answerUnit:'m',responseType:'decimal-value',upperStyle:'decimal-add',mathProbeForm124:'missing-addend-decimal'})}
 if(g===4&&u==='math-angle'){const x=20+5*a,y=10+5*b,z=180-x-y;return mk('일직선 위의 이웃한 세 각이 '+x+'도, '+y+'도, 나머지 한 각입니다. 나머지 각은 몇 도인가요?',z,'일직선 위에서 이웃한 각의 합은 180도예요. '+x+' + '+y+' = '+(x+y)+'도이고, 180 − '+(x+y)+' = '+z+'도입니다.',{answerUnit:'도',upperStyle:'supplementary',mathProbeForm124:'three-adjacent-angles'})}
 if(g===4&&u==='math-data'){const x=a+b,y=b+c,z=a+c;return mk('도서관 이용 인원: 월 '+x+'명, 화 '+y+'명, 수 '+z+'명. 화요일과 수요일을 합하면 모두 몇 명인가요?',y+z,'표에서 필요한 두 항목만 골라 같은 단위로 더해요. '+y+' + '+z+' = '+(y+z)+'명입니다.',{answerUnit:'명',upperStyle:'chart-difference',mathProbeForm124:'table-selected-total'})}
 if(g===4&&u==='math-pattern'||g===5&&u==='math-pattern'){const x=a+b,y=x+c,z=y+c;return mk('같은 수씩 늘어나는 규칙입니다. '+x+', 빈칸, '+z+', '+(z+c)+' ... 빈칸에 들어가는 수는?',y,'뒤의 두 수 차이는 '+c+'입니다. '+x+'에 '+c+'를 더하면 '+y+'이고, 다시 '+c+'를 더하면 '+z+'가 되어 규칙에 맞아요.',{upperStyle:'arithmetic-pattern',mathProbeForm124:'missing-interior-term'})}
 if(g===4&&u==='math-shape'){
  const x=4+a,y=x+b%3+1,z=x+c%3+2,kind=h%3,L=kind===0?[x,x,x]:kind===1?[x,x,y]:[x,y,Math.max(y+1,z)],names=['정삼각형','두 변만 같은 이등변삼각형','세 변의 길이가 모두 다른 삼각형'];
  if(spec.index%2===0){const opts=names.concat(['직사각형']);return mk('세 변이 '+L.join('cm, ')+'cm인 삼각형은 어느 종류인가요?',names[kind],kind===0?'세 변이 모두 같으므로 정삼각형이에요.':kind===1?'두 변만 같으므로 두 변만 같은 이등변삼각형이에요.':'세 변의 길이가 모두 다르므로 세 변의 길이가 모두 다른 삼각형이에요.',{opts,upperStyle:'triangle-classify',mathProbeForm124:'triangle-length-classification'})}
  const opts=['세 변의 길이가 '+x+'cm로 모두 같다','두 변은 '+x+'cm, 나머지 한 변은 '+y+'cm이다','세 변이 모두 다른 길이다','네 변의 길이가 같다'];return mk('한 변이 '+x+'cm인 정삼각형이 있습니다. 다른 변까지 포함한 설명으로 옳은 것은?',opts[0],'정삼각형이면 모든 변의 길이가 같아야 해요. 한 변이 '+x+'cm이므로 나머지 두 변도 '+x+'cm입니다.',{opts,upperStyle:'triangle-classify',mathProbeForm124:'shape-property-reasoning'})}
 if(g===5&&u==='math-solid'){const groups=a+1;
  if(spec.index%2===0)return mk('서로 붙어 있지 않은 직육면체 상자가 '+groups+'개 있어요. 각 상자의 꼭짓점을 세어 합하면 모두 몇 개인가요?',groups*8,'직육면체 한 개의 꼭짓점은 8개예요. 서로 붙이지 않았으므로 '+groups+' × 8 = '+groups*8+'개입니다.',{answerUnit:'개',upperStyle:'solid-faces',mathProbeForm124:'solid-vertices'})
  return mk('서로 붙이지 않은 정육면체 '+groups+'개의 각 모서리를 모두 세면 몇 개인가요?',groups*12,'정육면체 하나의 모서리는 12개예요. 따로 놓인 '+groups+'개를 세면 '+groups+' × 12 = '+groups*12+'개입니다.',{answerUnit:'개',upperStyle:'solid-edges',mathProbeForm124:'solid-edges-models'})}
 if(g===4&&u==='math-polygon'){const n=5+a%4;return mk('어떤 다각형은 한 꼭짓점에서 대각선을 '+(n-3)+'개 그을 수 있어요. 이 다각형은 몇 각형인가요?',n,'한 꼭짓점에서 자기 자신과 이웃한 두 꼭짓점은 제외해요. 대각선 수에 3을 더하면 '+(n-3)+' + 3 = '+n+'각형입니다.',{answerUnit:'각형',upperStyle:'one-vertex-diagonal',mathProbeForm124:'diagonal-inverse'})}
 if(g===5&&u==='math-decimal'){const x=a*10+b,groups=2+c,y=x*groups;return mk('한 병에 '+scaledDecimal(x,1)+'L씩 '+groups+'병이에요. 한 병씩 담은 양을 모두 합한 뒤 남긴 '+scaledDecimal(x,1)+'L를 제외한 양은 몇 L인가요?',scaledDecimal(y-x,1),'한 병의 양이 같으므로 '+groups+'병 중 한 병을 제외한 '+(groups-1)+'병의 양을 구해요. '+scaledDecimal(x,1)+' × '+(groups-1)+' = '+scaledDecimal(y-x,1)+'L입니다.',{answerUnit:'L',responseType:'decimal-value',upperStyle:'decimal-multiply',mathProbeForm124:'group-reduction'})}
 if(g===6&&u==='math-fraction'){const x=a,y=a+b,k=2+c;return mk('길이 '+x+'/'+y+'m인 리본을 '+k+'등분할 때 한 조각의 길이는 몇 m인가요? 기약분수 또는 자연수로 나타내세요.',num(x,y*k),'전체를 같은 '+k+'부분으로 나누면 한 부분은 '+x+'/'+y+' ÷ '+k+' = '+num(x,y*k)+'m예요. 한 조각을 '+k+'개 모으면 처음 길이가 됩니다.',{responseType:'fraction',answerUnit:'m',upperStyle:'fraction-divide',mathProbeForm124:'fraction-equal-sharing'})}
 if(g===6&&u==='math-decimal'){const divisor=2+a,each=b*10+c,total=divisor*each;return mk('리본 '+scaledDecimal(total,1)+'m를 '+scaledDecimal(each,1)+'m씩 자르면 모두 몇 조각인가요?',divisor,'같은 단위의 길이끼리 나누어요. 소수점 위치를 똑같이 한 자리 옮기면 '+total+' ÷ '+each+' = '+divisor+'조각입니다. 다시 곱하면 처음 길이예요.',{answerUnit:'개',upperStyle:'decimal-divide',mathProbeForm124:'decimal-measurement-division'})}
 if(g===4&&u==='math-big-number'){const x=a*10000000+b*100000+c*1000;return mk('수 '+x.toLocaleString('ko-KR')+'의 십만의 자리 숫자 '+b+'는 실제로 얼마를 나타내나요?',b*100000,'십만 자리의 숫자는 '+b+' × 100,000이므로 '+(b*100000).toLocaleString('ko-KR')+'입니다. 같은 숫자도 자리 위치에 따라 값이 달라요.',{upperStyle:'place-value',mathProbeForm124:'place-value-meaning'})}
 if(g===4&&u==='math-transform'){return mk('그리드의 모양을 오른쪽 '+(a+b)+'칸 옮긴 뒤 왼쪽 '+b+'칸 옮겼어요. 처음 위치와 비교하면 어느 쪽으로 몇 칸 이동했나요?','오른쪽 '+a+'칸','오른쪽을 양의 방향으로 생각하면 '+(a+b)+' − '+b+' = '+a+'칸입니다. 서로 반대인 이동은 상쇄돼요.',{opts:['오른쪽 '+a+'칸','왼쪽 '+a+'칸','오른쪽 '+(a+b)+'칸','왼쪽 '+(a+b)+'칸'],upperStyle:'grid-shift',mathProbeForm124:'net-shift'})}
 if(g===5&&u==='math-mixed'){const x=a*b+c;return mk('연필 '+a+'자루씩 '+b+'묶음과 낱개 '+c+'자루가 있어요. 친구에게 '+c+'자루를 줬다면 남은 연필은 몇 자루인가요?',a*b,'묶음과 낱개를 합친 뒤 준 수를 빼요. '+a+' × '+b+' + '+c+' − '+c+' = '+a*b+'자루예요. 낱개 '+c+'자루가 더해졌다가 빠졌다는 것도 확인할 수 있어요.',{answerUnit:'자루',upperStyle:'mixed-operations',mathProbeForm124:'two-step-mixed'})}
 if(g===5&&u==='math-factors'){const x=a*b,y=a*c,d=integerGcd(x,y),l=x*y/d;return mk('버스 A는 '+x+'분마다, 버스 B는 '+y+'분마다 출발해요. 동시에 출발한 뒤 처음 다시 동시에 출발하려면 몇 분이 지나야 하나요?',l,'두 출발 간격의 공통 배수 중 가장 작은 수를 찾아요. 최대공약수 '+d+'를 이용하면 '+x+' × '+y+' ÷ '+d+' = '+l+'분입니다. '+l+'은 두 수로 모두 나누어떨어져요.',{answerUnit:'분',upperStyle:'gcd',mathProbeForm124:'least-common-multiple'})}
 if(g===5&&u==='math-equivalent'){const x=a,y=a+b,k=2+c;return mk(x+'/'+y+'와 크기가 같은 분수를 만들려고 분모를 '+y*k+'으로 바꿨어요. 분자는 얼마가 되어야 하나요?',x*k,'분모를 '+k+'배로 늘렸다면 분자도 '+k+'배로 늘려야 크기가 같아요. '+x+' × '+k+' = '+x*k+'입니다.',{upperStyle:'reduce-fraction',mathProbeForm124:'equivalent-scaling'})}
 if(g===5&&u==='math-rounding'){const x=1000+h%8000,v=Math.floor(x/100)*100;return mk('안내문에 관람객 '+x.toLocaleString('ko-KR')+'명을 백의 자리까지 버림해 나타내려 합니다. 몇 명으로 적나요?',v,'백보다 작은 자리의 수를 버려요. '+x.toLocaleString('ko-KR')+'에서 끝 두 자리 '+x%100+'를 빼면 '+v.toLocaleString('ko-KR')+'명입니다. 반올림과는 다른 방법이에요.',{answerUnit:'명',upperStyle:'round-hundred',mathProbeForm124:'rounding-down'})}
 if(g===5&&u==='math-average'){const mid=a+b+c+3,x=mid-2,y=mid+1,z=mid+3,last=mid*4-x-y-z;return mk('월 '+x+'쪽, 화 '+y+'쪽, 수 '+z+'쪽을 읽었어요. 목요일까지 하루 평균 '+mid+'쪽이면 목요일에 몇 쪽을 읽었나요?',last,'평균이 '+mid+'쪽이고 4일이므로 총 '+mid*4+'쪽입니다. 앞의 세 날 '+(x+y+z)+'쪽을 빼면 '+last+'쪽이에요.',{answerUnit:'쪽',upperStyle:'average',mathProbeForm124:'missing-from-average'})}
 if(g===5&&u==='math-probability'){const x=a+b,y=a;return mk('상자에 빨간 공 '+x+'개와 파란 공 '+y+'개가 있어요. 두 색이 나올 가능성이 같으려면 파란 공을 몇 개 더 넣어야 하나요?',x-y,'모든 공을 같은 방법으로 무작위로 꺼낸다면 각 색의 공 수가 같을 때 가능성이 같아요. '+x+' − '+y+' = '+(x-y)+'개 더 넣으면 됩니다.',{answerUnit:'개',upperStyle:'probability-compare',mathProbeForm124:'equal-probability-balance'})}
 if(g===6&&u==='math-ratio'){const all=20*a,part=all*b/10;return mk('학생 '+all+'명 중 '+part+'명이 동아리에 참여해요. 참여하지 않는 학생은 전체의 몇 %인가요?',100-b*10,'전체에서 참여한 인원을 빼면 '+(all-part)+'명입니다. 전체의 비율은 '+(all-part)+' ÷ '+all+' × 100 = '+(100-b*10)+'%예요.',{answerUnit:'%',upperStyle:'percentage',mathProbeForm124:'complement-ratio'})}
 if(g===6&&u==='math-proportion'){const each=100*c,total=(a+b)*each;return mk('두 친구가 '+a+':'+b+'의 비율로 '+total.toLocaleString('ko-KR')+'원짜리 재료를 나누어 부담합니다. 두 사람 부담액의 차이는 얼마인가요?',Math.abs(a-b)*each,'전체 비율의 칸 수는 '+(a+b)+'칸이고 한 칸은 '+each+'원입니다. 두 부담액은 '+a*each+'원과 '+b*each+'원으로 차이는 '+Math.abs(a-b)*each+'원입니다.',{answerUnit:'원',upperStyle:'proportional-share',mathProbeForm124:'ratio-share-difference'})}
 if(g===6&&u==='math-data'){const x=10+a*5,y=10+b*5;if(x+y>=100)return raw;return mk('전체 독서 인원을 100%로 보았을 때 과학책 '+x+'%, 역사책 '+y+'%, 그 외의 책이 나머지입니다. 그 외의 책은 몇 %인가요?',100-x-y,'전체 비율은 100%로 일정해요. '+x+' + '+y+' = '+(x+y)+'%를 먼저 합하고 100%에서 빼면 '+(100-x-y)+'%입니다.',{answerUnit:'%',upperStyle:'pie-largest',mathProbeForm124:'pie-complement'})}
 return raw;
}

// Cross-unit path: each edge has explicit prerequisite evidence at its own
// grade. Repeated easy answers cannot unlock a different advanced concept.
const mathBridges124=[
 {grade:3,unit:'math-div',needs:[[2,'math-mul'],[2,'math-sub']]},
 {grade:3,unit:'math-fraction',needs:[[2,'math-shape'],[3,'math-div']]},
 {grade:4,unit:'math-big-number',needs:[[3,'math-add'],[3,'math-sub']]},
 {grade:4,unit:'math-transform',needs:[[3,'math-shape'],[3,'math-length']]},
 {grade:5,unit:'math-mixed',needs:[[4,'math-mul'],[4,'math-div']]},
 {grade:5,unit:'math-factors',needs:[[4,'math-mul'],[4,'math-div']]},
 {grade:5,unit:'math-equivalent',needs:[[4,'math-fraction'],[4,'math-div']]},
 {grade:5,unit:'math-area',needs:[[4,'math-shape'],[4,'math-mul']]},
 {grade:5,unit:'math-rounding',needs:[[4,'math-big-number']]},
 {grade:5,unit:'math-solid',needs:[[4,'math-shape'],[4,'math-angle']]},
 {grade:5,unit:'math-average',needs:[[4,'math-data'],[4,'math-div']]},
 {grade:5,unit:'math-probability',needs:[[4,'math-data'],[4,'math-fraction']]},
 {grade:6,unit:'math-ratio',needs:[[5,'math-fraction'],[5,'math-decimal']]},
 {grade:6,unit:'math-volume',needs:[[5,'math-area'],[5,'math-solid']]},
 {grade:6,unit:'math-circle',needs:[[5,'math-area'],[5,'math-solid']]},
 {grade:6,unit:'math-proportion',needs:[[6,'math-ratio'],[5,'math-mixed']]}
];
function mathBridgeStats124(profile,day,enrolled,unit,g){
 if(g<enrolled)return null;
 const all=mathEvidence120(profile,day,enrolled,unit,questionRotationKey78).get(g)||[];
 const rows=g===enrolled?all:all.filter(r=>r.probe);
 return {stats:mathEvidenceStats120(rows),rows};
}
function mathBridgeStrong124(profile,day,enrolled,unit,g){
 const x=mathBridgeStats124(profile,day,enrolled,unit,g);if(!x)return false;
 const s=x.stats,standard=s.n>=(g===enrolled?8:6)&&s.days>=3&&s.rate>=(g===enrolled?.85:.83)&&s.advanced>=2&&s.forms>=2;
 return standard||(g===enrolled&&!weakRecent137(s)&&strongProbe137(mathEvidenceStats120(x.rows.filter(r=>r.probe))));
}
function mathBridgeDecision124(profile,day,enrolled,edge){
 const target=mathBridgeStats124(profile,day,enrolled,edge.unit,edge.grade);if(!target||edge.grade<=enrolled)return null;
 const base=edge.needs.map(([g,u])=>({grade:g,unit:u,ok:mathBridgeStrong124(profile,day,enrolled,u,g)}));
 if(!base.every(x=>x.ok))return null;const s=target.stats;
 const completed=mathBridgeStrong124(profile,day,enrolled,edge.unit,edge.grade);
 // Multiple independent weak attempts pause the cross-unit challenge;
 // further evidence on the prerequisite, not repeats of the target, unlocks it.
 if(!completed&&s.n>=3&&s.rate<.6){const last=target.rows.at(-1)?.day;const more=edge.needs.every(([g,u])=>{const a=mathBridgeStats124(profile,day,enrolled,u,g)?.rows||[],r=a.filter(x=>x.day>last&&x.ok);return r.length>=4&&new Set(r.map(x=>x.day)).size>=2});if(!last||Date.parse(day)-Date.parse(last)<7*86400000||!more)return {...edge,stats:s,base,reason:'review'};}
 return {...edge,stats:s,base,reason:completed?'verified':'ready'};
}
function mathBridgeQuestion124(p,day,spec){return {...mathProbeQuestion120(p,day,spec),mathBridge124:true}}
function mathMaintenanceQuestion124(p,day,spec){return {...mathProbeQuestion120(p,day,spec),mathMaintenance124:true}}
function addMathBridge124(profile,p,day){
 if((profile.config?.difficulty||'auto')!=='auto'||!Number.isInteger(p.grade)||p.grade<1||p.grade>=6||p.targets[1]<4)return p;
 const g=p.grade,term=mathTerm82(day),seen=rotationSeen78(profile,day,g,true,true),used=new Set(Object.entries(p.questions).filter(([k])=>k.startsWith('수학:')).map(([,q])=>questionRotationKey78(q,'수학',q.grade)));
 const slots=Object.entries(p.questions).filter(([k,q])=>k.startsWith('수학:')&&!q.rotationReview&&!q.skillProbe120);
 for(const record of Object.values(profile.records||{}))for(const [k,q] of Object.entries(record.questions||{}))if(k.startsWith('수학:'))used.add(questionRotationKey78(q,'수학',q.grade));
 const choices=mathBridges124.map(e=>mathBridgeDecision124(profile,day,g,e)).filter(e=>e?.reason==='ready').sort((a,b)=>b.stats.n-a.stats.n||a.grade-b.grade);
 for(const edge of choices){
  const targetTerm=[term,3-term].find(t=>math21Units(edge.grade,t,1).includes(edge.unit));
  // Use a daily slot belonging to a prerequisite so unrelated weak concepts
  // aren't displaced merely by evidence of one strong area.
  const counts=new Map();for(const [,q] of slots)counts.set(q.unit,(counts.get(q.unit)||0)+1);const pair=slots.find(([,q])=>mathBridgeAnchors124(edge).has(q.unit))||[...slots].reverse().find(([,q])=>(counts.get(q.unit)||0)>1);if(!targetTerm||!pair)continue;
  const slot=Number(pair[0].split(':')[1]),level=edge.stats.n%3===2?2:1;
  const forms=new Map();for(const row of mathBridgeStats124(profile,day,g,edge.unit,edge.grade)?.rows||[])forms.set(row.form,(forms.get(row.form)||0)+1);
  let best=null;for(let i=0;i<32;i++){const spec={slot,unit:edge.unit,grade:edge.grade,term:targetTerm,level,index:128+hash(day+':bridge:'+edge.unit)%128+i,variant124:true};let q;try{q=mathBridgeQuestion124(p,day,spec)}catch(_){continue}
   const k=questionRotationKey78(q,'수학',q.grade);if(!k||seen.has(k)||used.has(k))continue;const n=forms.get(mathProbeForm120(q))||0;if(!best||n<best.n)best={spec,q,n};if(n===0)break;
  }
  if(best){p.mathBridge124=best.spec;p.questions[pair[0]]=best.q;p.rotation78.reviews['수학'][slot]=null;return p;}
 }
 // A verified skill is practised at that level even when no next unit is
 // available; do not increase the total daily count or overwrite reviews.
 for(const [key,old] of slots){const unit=old.unit,d=mathSkillDecision120(profile,day,g,unit,questionRotationKey78),grade=d.verifiedGrade;
  if(grade<=g||!mathBridgeStrong124(profile,day,g,unit,grade))continue;
  const targetTerm=[term,3-term].find(t=>math21Units(grade,t,2).includes(unit));if(!targetTerm)continue;const slot=Number(key.split(':')[1]);
  for(let i=0;i<32;i++){const spec={slot,unit,grade,term:targetTerm,level:2,index:128+hash(day+':math-maintain:'+unit)%128+i,variant124:true};let q;try{q=mathMaintenanceQuestion124(p,day,spec)}catch{continue}const k=questionRotationKey78(q,'수학',q.grade);if(!k||seen.has(k)||used.has(k))continue;
   p.mathMaintenance124=spec;p.questions[key]=q;p.rotation78.reviews['수학'][slot]=null;return p;
  }
 }
 return p;
}
function mathBridgeAnchors124(edge,seen=new Set()){const result=new Set();for(const [grade,unit] of edge.needs){result.add(unit);const key=grade+':'+unit;if(seen.has(key))continue;seen.add(key);const prior=mathBridges124.find(x=>x.grade===grade&&x.unit===unit);if(prior)for(const u of mathBridgeAnchors124(prior,seen))result.add(u)}return result}
function mathBridgeReview124(profile,g,day){return mathBridges124.map(e=>mathBridgeDecision124(profile,day,g,e)).filter(Boolean)}

// New ordinary four-choice questions are frozen once in a new assignment or
// practice session. Historical question snapshots and existing answer indices
// are not rewritten. Exhaustive binary/ternary classifications remain explicit
// judgment/comparison tasks rather than adding a nonsensical extra option.
function addMathFourth139(q,seed){
 if(q?.opts?.length!==3)return q;
 const a=q.answer,opts=q.opts,other=[];let m;
 if(q.graph23?.kind==='scale'){const x=opts.slice();x.splice(hash(seed+a)%4,0,'3');return validQuestion({...q,opts:x,choiceCount139:4})?{...q,opts:x,choiceCount139:4}:q}
 if(q.unit==='math-shape')other.push(...(opts.some(x=>['반직선','선분','직선'].includes(x))?['곡선','반직선','선분','직선']:['사각형','삼각형','원','오각형']));
 if(q.unit==='math-solid')other.push('구','원뿔','원기둥','직육면체');
 if(q.unit==='math-mass')other.push(...(/^(kg|g)$/.test(a)?['kg','g','L','mL','cm']:['mL','L','g','kg','mm']));
 if(q.unit==='math-length')other.push('mm','cm','m','km');
 if((m=/^(\d+)시 (\d+)분$/.exec(a))){const hour=Number(m[1]),min=Number(m[2]);for(const d of [5,-5,10,-10]){const t=(hour*60+min+d+12*60)%(12*60);other.push((Math.floor(t/60)||12)+'시 '+(t%60)+'분')}}
 else if((m=/^(\d+)와 (\d+)\/(\d+)$/.exec(a))){const [whole,n,d]=m.slice(1).map(Number);for(const x of [whole+1,Math.max(0,whole-1)])for(const y of [n+1,Math.max(1,n-1),n])if(x>0&&y<d)other.push(x+'와 '+y+'/'+d)}
 else if((m=/^(\d+)\/(\d+)$/.exec(a))){const [n,d]=m.slice(1).map(Number);for(const [x,y] of [[n+1,d],[n,d+1],[Math.max(1,n-1),d],[n,d+2]])if(x>0&&y>0)other.push(x+'/'+y)}
 else if((m=/^(왼쪽|오른쪽) (\d+)칸$/.exec(a))){const n=Number(m[2]),side=m[1]==='왼쪽'?'오른쪽':'왼쪽';other.push(side+' '+(n+1)+'칸',m[1]+' '+Math.max(1,n-1)+'칸')}
 else if(/^\d+$/.test(a)&&q.opts.every(x=>/^\d+$/.test(x))){const n=Number(a);for(const d of [1,-1,2,-2,5,-5,10,-10])if(n+d>=1)other.push(String(n+d))}
 // Do not append a category to an exhaustive three-way classification:
 // fraction kind (proper/improper/mixed) and two-color chance comparison.
 if(q.unit==='math-fraction'&&opts.every(x=>['가분수','대분수','진분수'].includes(x))||q.unit==='math-probability')return q;
 const candidates=other.filter(x=>!opts.includes(x)&&!matchesQuestion(x,q));if(!candidates.length)return q;
 const result=opts.slice();result.splice(hash(seed+a)%4,0,candidates[0]);
 return validQuestion({...q,opts:result})?{...q,opts:result,choiceCount139:4}:q
}
function addEnglishFourth139(q,g,seed){
 if(q?.opts?.length!==3||!q.englishId||!q.englishSkill)return q;
 const pool=english90Pool(g),row=pool.find(r=>r.id===q.englishId);
 if(!row)return q;
 const isPhrase=q.englishBank===20||q.englishSkill==='표현 연습',form=r=>isPhrase?r.phrase:r.meaning,existing=new Set(q.opts.map(x=>englishKey77(x)));
 const eligible=pool.filter(r=>r.id!==row.id&&r.unit===row.unit&&r.meaning!==row.meaning&&r.phrase!==row.phrase&&!existing.has(englishKey77(form(r)))&&!matchesQuestion(form(r),q));
 // Prefer the same context construct, then same theme. In a fixed dialogue
 // keep alternatives semantically distinct from all already-shown choices.
 const order=eligible.slice().sort((a,b)=>Number(b.frame90===row.frame90)-Number(a.frame90===row.frame90)||Number(b.theme===row.theme)-Number(a.theme===row.theme)||hash(seed+a.id)-hash(seed+b.id));
 if(!order.length)return q;
 const opts=q.opts.slice();opts.splice(hash(seed+q.englishId)%4,0,form(order[0]));
 return {...q,opts,choiceCount139:4}
}
function schoolFourth139(q,subject,g,seed){
 if(!q||!Array.isArray(q.opts)||q.opts.length!==3)return q;
 if(subject==='문해력')return addReadingFourth139(q,seed);
 if(subject==='수학')return addMathFourth139(q,seed);
 if(subject==='영어')return addEnglishFourth139(q,g,seed);
 return q
}
