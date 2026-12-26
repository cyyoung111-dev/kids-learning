// Stable question contract. Existing snapshots remain unchanged.
const units=[{id:'reading-economy',subject:'문해력',name:'경제와 자산'},{id:'reading-facts',subject:'문해력',name:'사실과 근거'},{id:'math-add',subject:'수학',name:'덧셈'},{id:'math-sub',subject:'수학',name:'뺄셈'},{id:'math-money',subject:'수학',name:'생활 속 돈 계산'},{id:'math-mul',subject:'수학',name:'곱셈'},{id:'math-div',subject:'수학',name:'나눗셈'},{id:'math-time',subject:'수학',name:'시간 계산'},{id:'english-words',subject:'영어',name:'단어와 표현'},{id:'math-shape',subject:'수학',name:'도형'},{id:'math-length',subject:'수학',name:'길이'},{id:'math-fraction',subject:'수학',name:'분수'},{id:'math-decimal',subject:'수학',name:'소수'},{id:'math-mass',subject:'수학',name:'들이와 무게'},{id:'math-data',subject:'수학',name:'자료 읽기'},{id:'english-dialogue',subject:'영어',name:'생활 영어 회화'}];
function questionUnit(s,q){if(s==='문해력')return q.unit==='reading-economy'?'reading-economy':'reading-facts';if(s==='영어')return q.unit==='english-dialogue'?'english-dialogue':'english-words';if(units.some(u=>u.subject===s&&u.id===q.unit))return q.unit;return q.ex.includes('×')?'math-mul':q.q.includes('원')?'math-money':q.ex.includes(' - ')?'math-sub':'math-add'}
function validQuestion(q){return !!q&&['q','answer','ex'].every(k=>typeof q[k]==='string'&&q[k].trim())&&(!q.opts||(Array.isArray(q.opts)&&q.opts.every(x=>typeof x==='string')&&q.opts.includes(q.answer)))&&(q.aliases==null||(Array.isArray(q.aliases)&&q.aliases.length<=12&&q.aliases.every(x=>typeof x==='string'&&!!x.trim()&&x.length<=100)))}
function makeQuestion(context,index){const v=context.plan.version,level=context.plan.levels?.[context.subject]??1;let q=context.subject==='문해력'&&v>=13?makeReading13(context.plan.grade,context.date,index,level,context.plan.readingOrder,context.plan.readingFocus):context.subject==='문해력'&&v>=12?makeReading12(context.plan.grade,context.date,index,level,context.plan.readingOrder,context.plan.readingFocus):context.subject==='문해력'&&v>=11?makeReading11(readingGradeForLevel(context.plan.grade,level),context.date,index,level):context.subject==='문해력'&&v>=7?factualQuestion(v>=9?readingGradeForLevel(context.plan.grade,level):context.plan.grade,context.date,index):context.subject==='수학'&&v>=14?generateMath14(context,index):context.subject==='수학'&&v>=10?generateMath10(context,index):context.subject==='수학'&&v>=9?generateMath9(context,index):context.subject==='영어'&&v>=10?generateEnglish10(context,index):generateLegacy(context,index);if(context.subject==='문해력'&&v<11&&(v===8&&index%2===1||v>=9&&(level===1&&index%2===1||level===2&&index%4!==0)))q=toShortReading(q);if(!validQuestion(q))throw Error('Invalid question');const source=context.subject==='문해력'&&context.plan.version>=6?readingSources[reading.findIndex(r=>q.q===r[0]+'\n'+r[1])]:null;return {...q,schema:1,id:`${context.date}:${context.subject}:${index}`,unit:questionUnit(context.subject,q),grade:context.plan.grade,level:context.plan.levels?.[context.subject]??context.plan.level??1,term:Number(context.date.slice(5,7))>=3&&Number(context.date.slice(5,7))<=8?1:2,verified:false,...(source?{src:source.label+': '+source.url,sourceVerified:true,sourceReviewed:source.reviewed}:{})}}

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
 const p=context.plan,g=diagnosticGrade(p.grade),level=p.levels?.['수학']??1,term=Number(context.date.slice(5,7))>=3&&Number(context.date.slice(5,7))<=8?1:2;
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
 const unit=base.unit,term=Number(context.date.slice(5,7))>=3&&Number(context.date.slice(5,7))<=8?1:2,h=hash(context.date+'math-v14:'+unit+':'+i),a=2+h%8,b=2+Math.floor(h/13)%8;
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
