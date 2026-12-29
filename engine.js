function norm(x){return x.trim().replace(/[\s,.!?]/g,'').replace(/(개|권|원|자루|분)?(입니다|이에요|예요|이요|요)$/,'').replace(/(개|권|원|자루|분)$/,'')}function matches(a,b){let x=norm(a),y=norm(b);if(x.toLowerCase()===y.toLowerCase())return true;if(/^\d+$/.test(y)){let digits={'영':0,'공':0,'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'칠':7,'팔':8,'구':9,'하나':1,'둘':2,'셋':3,'넷':4,'다섯':5,'여섯':6,'일곱':7,'여덟':8,'아홉':9};if(x in digits)return digits[x]===Number(y);let units={'십':10,'백':100,'천':1000,'만':10000};if(/^[일이삼사오육칠팔구십백천만]+$/.test(x)){let total=0,part=0,digit=0,last=10000,valid=true;for(let c of x){if(c in digits){if(digit)valid=false;digit=digits[c]}else if(c==='만'){total+=(part+digit||1)*10000;part=0;digit=0;last=10000}else{let u=units[c];if(u>=last)valid=false;part+=(digit||1)*u;digit=0;last=u}}if(valid&&total+part+digit===Number(y))return true}let m=x.match(/^([일이삼사오육칠팔구]?)십([일이삼사오육칠팔구]?)$/);if(m)return (m[1]?digits[m[1]]:1)*10+(digits[m[2]]||0)===Number(y);let native=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'];for(let i=1;i<10;i++)if(x.startsWith(native[i])){let tail=x.slice(native[i].length);return i*10+(tail?digits[tail]:0)===Number(y)}}return false}
const mathUnitSuffixes={km:['km','킬로미터'],kg:['kg','킬로그램'],시간:['시간'],cm:['cm','센티미터'],mm:['mm','밀리미터'],m:['m','미터'],초:['초'],mL:['ml','밀리리터'],L:['l','리터'],g:['g','그램'],시:['시'],명:['명'],장:['장'],개:['개'],권:['권'],쪽:['쪽'],자루:['자루'],분:['분'],도:['도','°'],원:['원'],'%':['%','퍼센트'],'㎡':['㎡','m²','m2','제곱미터','미터제곱'],'cm²':['cm²','cm2','제곱센티미터','센티미터제곱'],'cm³':['cm³','cm3','세제곱센티미터','센티미터세제곱']};
function mathInput(a,q){
 let t=a.normalize('NFKC').trim().replace(/(입니다|이에요|예요|이요|요)$/,'').trim();
 if(Object.hasOwn(mathUnitSuffixes,q.answerUnit))for(const suffix of mathUnitSuffixes[q.answerUnit].slice().sort((x,y)=>y.length-x.length))if(t.toLowerCase().endsWith(suffix))return t.slice(0,-suffix.length).trim();
 return t
}
const koDigit15={'영':0,'공':0,'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'칠':7,'팔':8,'구':9};
function wholeKey15(x){
 if(/^\d{1,12}$/.test(x))return String(Number(x));
 if(!/^[영공일이삼사오육칠팔구십백천]+$/.test(x)||x.length>12)return null;
 if(Object.hasOwn(koDigit15,x))return String(koDigit15[x]);
 let total=0,digit=null,last=10000;const units={십:10,백:100,천:1000};
 for(const ch of x){if(Object.hasOwn(koDigit15,ch)){if(digit!=null||koDigit15[ch]===0)return null;digit=koDigit15[ch]}else{const v=units[ch];if(v>=last)return null;total+=(digit??1)*v;digit=null;last=v}}
 return String(total+(digit??0))
}
function decimalKey15(x){
 let t=x.trim().replace(/\s/g,'');
 if(t.includes(',')){if(!/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t))return null;t=t.replace(/,/g,'')}
 const spoken=t.split('점');if(spoken.length===2){const whole=wholeKey15(spoken[0]),frac=[...spoken[1]].map(c=>/^[0-9]$/.test(c)?c:Object.hasOwn(koDigit15,c)?String(koDigit15[c]):'?').join('');if(whole==null||!/^\d+$/.test(frac))return null;t=whole+'.'+frac}
 if(!/^\d{1,12}(\.\d{1,8})?$/.test(t))return null;
 const [w,f='']=t.split('.'),frac=f.replace(/0+$/,'');return String(Number(w))+(frac?'.'+frac:'')
}
function fractionKey60(input){
 const t=input.normalize('NFKC').replace(/⁄/g,'/').replace(/\s/g,'');const spoken=t.split('분의'),parts=spoken.length===2?[spoken[1],spoken[0]]:t.split('/');
 if(parts.length!==2)return null;const n=wholeKey15(parts[0]),d=wholeKey15(parts[1]);return n!==null&&d!==null&&d!=='0'?n+'/'+d:null
}
// P1-3: separate answer value, requested representation and units. Never
// accept an explicit distractor simply because a text normalizer expands it.
function rational77(value){
 const f=fractionKey60(value);
 if(f){const [n,d]=f.split('/');return [BigInt(n),BigInt(d)]}
 const x=decimalKey15(value);
 if(x!==null){const [whole,frac='']=x.split('.');return [BigInt(whole+frac),10n**BigInt(frac.length)]}
 const w=wholeKey15(value.replace(/\s/g,''));return w===null?null:[BigInt(w),1n]
}
function rationalSame77(a,b){return !!a&&!!b&&a[0]*b[1]===b[0]*a[1]}
function fractionForm77(q){
 const s=String(q.q||'');
 if(/기약분수|약분할 수 없는/.test(s)||['reduce-fraction','fraction-add','fraction-multiply','fraction-divide'].includes(q.upperStyle))return 'reduced';
 if(/분모는 그대로|분모가\s*\d+인/.test(s)||q.upperStyle==='same-denominator'||q.grade3?.skill==='fraction-wholes')return 'denominator';
 if(/가분수로\s*(쓰|나타내)/.test(s)||q.grade3?.skill==='improper-from-mixed')return 'improper';
 if(/대분수로\s*(쓰|나타내)/.test(s)||q.grade3?.skill==='mixed-fraction')return 'mixed';
 return 'value'
}
function fractionEq77(a,b){return rationalSame77(rational77(a),rational77(b))}
function fractionAsked77(q){return q.responseType==='fraction'||q.unit==='math-fraction'&&q.responseType==null&&/^\d+\/\d+$/.test(q.answer)}
function mixedParts77(a){const p=a.normalize('NFKC').replace(/\s/g,'').split(/[와과]/);if(p.length!==2)return null;const w=wholeKey15(p[0]),f=fractionKey60(p[1]);if(w===null||f===null)return null;const [n,d]=f.split('/').map(BigInt);return n<d?[BigInt(w),n,d]:null}
function fractionAccepted77(input,q){
 const f=fractionKey60(input),expected=fractionKey60(q.answer),form=fractionForm77(q);
 if(!f||!expected||!fractionEq77(f,expected))return false;
 if(form==='denominator'||form==='reduced')return f===expected;
 if(form==='improper'){const [n,d]=f.split('/').map(BigInt);return n>=d}
 return true
}
const quantityUnits77={km:['length',1000000],m:['length',1000],cm:['length',10],mm:['length',1],kg:['mass',1000],g:['mass',1],L:['capacity',1000],mL:['capacity',1],시간:['duration',3600],분:['duration',60],초:['duration',1],'㎡':['area',10000],'cm²':['area',1]};
function explicitUnit77(input){
 const clean=input.normalize('NFKC').trim().replace(/(입니다|이에요|예요|이요|요)$/,'').trim(),all=Object.entries(mathUnitSuffixes).flatMap(([unit,ss])=>ss.map(s=>[unit,s.normalize('NFKC')])).sort((a,b)=>b[1].length-a[1].length);
 for(const [unit,suffix] of all)if(clean.toLowerCase().endsWith(suffix.toLowerCase())){const body=clean.slice(0,-suffix.length).trim();if(body)return {unit,body}}
 return null
}
function inferredQuantityUnit77(q){
 if(q.answerUnit)return q.answerUnit;
 if(!String(q.unit||'').startsWith('math-'))return null;
 const stem=String(q.q||'');
 const suffix=stem.match(/몇\s*(킬로미터|센티미터|밀리미터|킬로그램|밀리리터|미터|그램|리터|kg|km|mL|cm|mm|m|L|g|시간|초|분|명|장|쪽|개|권|자루|원|도|시)(?=[가-힣\s?]|$)/);
 if(suffix){return Object.keys(mathUnitSuffixes).find(u=>mathUnitSuffixes[u].some(s=>s.toLowerCase()===suffix[1].toLowerCase()))||null}
 if(q.unit==='math-money')return '원';return null
}
const nativeHour77={한:1,하나:1,두:2,둘:2,세:3,셋:3,네:4,넷:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10,열한:11,열두:12};
function clock77(input){
 const t=input.normalize('NFKC').trim().replace(/(입니다|이에요|예요|이요|요)$/,'').replace(/\s/g,'');
 const m=t.match(/^(오전|오후)?([0-9가-힣]{1,4})시(?:([0-9가-힣]{1,4})분)?$/)||t.match(/^(오전|오후)?(\d{1,2}):(\d{1,2})$/);
 if(!m)return null;let h=Object.hasOwn(nativeHour77,m[2])?nativeHour77[m[2]]:Number(wholeKey15(m[2])??NaN),minute=m[3]?Number(wholeKey15(m[3])??NaN):0,meridiem=m[1]||null;
 if(!Number.isInteger(h)||h<0||h>23||!Number.isInteger(minute)||minute<0||minute>59||meridiem&&(h<1||h>12))return null;
 if(h===0||h>12){meridiem=h<12?'오전':'오후';h=h%12||12}
 return {h,minute,meridiem}
}
function clockMatch77(a,q){
 const expected=clock77(q.answer)||q.answerUnit==='시'&&/^\d+$/.test(q.answer)&&clock77(q.answer+'시');
 if(!expected)return null;
 const bare=a.trim(),bareHour=Object.hasOwn(nativeHour77,bare)?nativeHour77[bare]:wholeKey15(bare);const entered=clock77(a)||q.answerUnit==='시'&&bareHour!==null&&clock77(String(bareHour)+'시');if(!entered)return false;
 const stem=String(q.q||''),markers=stem.match(/오전|오후/g)||[],context=expected.meridiem||(/오전\s*몇\s*시/.test(stem)?'오전':/오후\s*몇\s*시/.test(stem)?'오후':new Set(markers).size===1?markers[0]:null);
 return entered.h===expected.h&&entered.minute===expected.minute&&(!context||!entered.meridiem||context===entered.meridiem)
}
const englishEquivalent77=[
 ['thank you','thanks','thank you very much','thanks a lot'],['you are welcome','my pleasure','no problem'],
 ['good morning','morning'],['i am sorry','sorry'],['good night','night'],
 ['where is the bathroom','where is the restroom','where is the toilet'],['here you are','here you go'],
 ['how much is this','how much does this cost','what is the price of this'],['how much is it','how much does it cost','what is the price'],
 ['i am fine','i am well','i am doing well'],['yes i do','yes i like apples'],['yes i can','yes i can swim'],
 ['i walk to school','i go to school on foot','on foot'],['sure','okay','ok','yes'],
 ['could you repeat that please','could you say that again please','can you repeat that please','please say that again']
];
// Yes/I do and swim are context-bound in the current en20 tasks, never
// extended outside their prompt. Keep article/negation and meaningful words.
function englishKey77(x){
 return x.normalize('NFKC').trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[,.!?;:]/g,' ').replace(/\s+/g,' ').trim()
 .replace(/\b(i'm)\b/g,'i am').replace(/\b(you|we|they)'re\b/g,'$1 are').replace(/\b(it|he|she|that|what|where|who|how)'s\b/g,'$1 is')
 .replace(/\b(i|you|we|they)'ve\b/g,'$1 have').replace(/\b(i|you|he|she|we|they)'ll\b/g,'$1 will')
 .replace(/\b(i|you|he|she|we|they)'d\s+like\b/g,'$1 would like')
 .replace(/\b(can't|cannot)\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/\b(don't|doesn't|didn't|couldn't|wouldn't|shouldn't|isn't|aren't|wasn't|weren't)\b/g,w=>({ "don't":'do not',"doesn't":'does not',"didn't":'did not',"couldn't":'could not',"wouldn't":'would not',"shouldn't":'should not',"isn't":'is not',"aren't":'are not',"wasn't":'was not',"weren't":'were not'}[w]))
 .replace(/\blet's\b/g,'let us').replace(/\bfavourite\b/g,'favorite').replace(/\bcolours?\b/g,w=>w.replace('colour','color')).replace(/\bgrey\b/g,'gray');
}
function englishAllowed77(q){
 const keys=[q.answer,...(Array.isArray(q.aliases)?q.aliases:[])].map(englishKey77),out=new Set(keys);
 // Additional semantic alternatives are only for short answers, and depend
 // on the registered target and (where necessary) the question's context.
 if(!q.opts)for(const group of englishEquivalent77){
  if(!group.some(a=>keys.includes(a)))continue;
  if(group.includes('yes i like apples')&&!/사과|apples/i.test(q.q||''))continue;
  if(group.includes('yes i can swim')&&!/수영|swim/i.test(q.q||''))continue;
  if(group.includes('on foot')&&!/학교|school/i.test(q.q||''))continue;
  if(group.includes('sure')&&!/좋다|놀자|play/i.test(q.q||''))continue;
  for(const a of group)out.add(a)
 }
 // Modal request variations keep the actual requested object/action and
 // polarity, without accepting arbitrary semantic paraphrases.
 if(!q.opts)for(const a of keys)if(/^(can|may|could) i (have|borrow|get|try) /.test(a)){
  for(const m of ['can','may','could'])out.add(a.replace(/^(can|may|could)/,m));
 }
 return out
}
function answerExpressionIssue(q,a){
 if(!q||typeof a!=='string'||matchesQuestion(a,q))return null;
 const unit=inferredQuantityUnit77(q),typed=explicitUnit77(a);
 if(unit&&typed&&typed.unit!==unit&&quantityUnits77[unit]&&quantityUnits77[typed.unit]&&quantityUnits77[unit][0]===quantityUnits77[typed.unit][0]){
  const got=rational77(typed.body),want=rational77(q.answer),u=quantityUnits77[unit],v=quantityUnits77[typed.unit];
  if(got&&want&&got[0]*BigInt(v[1])*want[1]===want[0]*BigInt(u[1])*got[1])return '양은 같아요. 문제에서 요구한 단위('+unit+')로 바꾸어 다시 써 보세요.'
 }
 const t=mathInput(a,q);
 if(fractionAsked77(q)&&fractionEq77(t,q.answer)&&q.answer.includes('/')){
  const form=fractionForm77(q);
  if(form==='reduced')return '분수의 크기는 맞아요. 더 이상 약분할 수 없는 기약분수로 써 보세요.';
  if(form==='denominator')return '분수의 크기는 맞아요. 문제에서 지정한 분모로 나타내 보세요.';
  if(form==='improper')return '분수의 크기는 맞아요. 가분수 모양으로 다시 써 보세요.';
  return '크기는 같아요. 이번 문제에서는 분수로 써 보세요.'
 }
 if(q.responseType==='decimal'&&decimalKey15(t)!==null&&decimalKey15(t)===decimalKey15(q.answer))return '수의 크기는 같아요. 문제에서 연습하는 소수 자릿수로 써 보세요.';
 if(q.responseType==='english-phrase'){
  const x=englishKey77(a),keys=[...englishAllowed77(q)],articles=v=>v.replace(/\b(a|an|the)\b/g,' ').replace(/\s+/g,' ').trim(),missingApostrophe=v=>v.replace(/\bim\b/g,"i'm").replace(/\b(dont|doesnt|cant|isnt|wasnt|wont|couldnt|wouldnt|shouldnt)\b/g,w=>w.replace(/nt$/,"n't"));
  if(keys.some(k=>articles(x)===articles(k)&&x!==k))return '뜻은 전달돼요. 필요한 영어 관사(a, an, the)를 확인해 다시 써 보세요.';
  if(keys.includes(englishKey77(missingApostrophe(x))))return '축약형의 표기(아포스트로피)를 확인해 다시 써 보세요.'
 }
 return null
}
// Strip only a context-compatible final Korean particle from a verified
// short reading answer. Never accept extra concepts or an explicit distractor.
function readingParticle138(a,q){
 if(q.opts?.length||q.responseType!=='short'||!isVerifiedReadingSource(q))return false;
 const compact=x=>String(x).normalize('NFKC').trim().replace(/[.!?。]+$/,'').replace(/(입니다|이에요|예요|이요|요)$/,'').replace(/\s/g,'');
 const stem=String(q.q||'').split('\n').at(-1),typed=compact(a),allowed=new Set(['은','는','이','가','을','를']);
 if(/어디로|어느\s*곳으로|흘러가는\s*곳|향하는\s*곳|이동하는\s*곳/.test(stem)){allowed.add('로');allowed.add('으로')}
 else if(/어디에|어느\s*곳에|있는\s*곳/.test(stem))allowed.add('에');
 else if(/어디에서|어느\s*곳에서|일어나는\s*곳/.test(stem))allowed.add('에서');
 return [q.answer,...(q.aliases||[])].some(x=>{const v=compact(x);return /^[가-힣]{2,20}$/.test(v)&&[...allowed].some(k=>typed===v+k)})
}
function matchesQuestion(a,q){
 if(!q||typeof a!=='string')return false;
 a=a.normalize('NFKC');
 if(q.mathStyle==='estimate')a=a.trim().replace(/^약\s*/,'');
 const clock=clockMatch77(a,q);if(clock!==null)return clock;
 const unit=inferredQuantityUnit77(q),typed=unit?explicitUnit77(a):null;
 if(typed&&typed.unit!==unit)return false;
 const t=typed?typed.body:mathInput(a,q);
 if(q.responseType==='decimal-value'){const x=decimalKey15(t),y=decimalKey15(q.answer);return x!==null&&x===y}
 if(fractionAsked77(q))return fractionAccepted77(t,q);
 if(q.unit==='math-fraction'&&q.responseType==null&&/^\d+와 \d+\/\d+$/.test(q.answer)){
  const x=mixedParts77(t),y=mixedParts77(q.answer);return !!x&&!!y&&x[0]===y[0]&&x[1]*y[2]===y[1]*x[2]
 }
 if(q.responseType==='decimal'){
  const t2=t.trim().replace(/\s/g,'').replace(/(입니다|이에요|예요|이요|요)$/,'');
  const d={'영':'0','공':'0','일':'1','이':'2','삼':'3','사':'4','오':'5','육':'6','칠':'7','팔':'8','구':'9'};
  const k=t2.match(/^([영공일이삼사오육칠팔구])점([영공일이삼사오육칠팔구])$/);
  return (k?d[k[1]]+'.'+d[k[2]]:t2)===q.answer
 }
 if(q.responseType==='english-phrase'){
  const key=englishKey77(a),correct=englishAllowed77(q);return correct.has(key)
 }
 // Population (인구 and 인구수) is an exact same-context synonym; do not
 // accept the different concept 인원 or arbitrary imported aliases.
 if(q.unit==='reading-hanja'&&q.answer==='인구수'&&typeof hanjaQuestionInfo==='function'&&hanjaQuestionInfo(q)&&matches(a,'인구'))return true;
 if(/^\d+$/.test(q.answer)){
  if(/\d\.\d/.test(t))return false;
  if(/\d,\d/.test(t)&&!/^\d{1,3}(,\d{3})+$/.test(t))return false;
  if(String(q.q||'').includes('기약분수 또는 자연수')&&fractionKey60(t))return fractionEq77(t,q.answer)&&fractionKey60(t).endsWith('/1');
  if(t!==a.trim())return matches(t,q.answer)
 }
 return matches(a,q.answer)||readingParticle138(a,q)||(q.responseType==='short'&&isVerifiedReadingSource(q)&&Array.isArray(q.aliases)&&q.aliases.some(x=>matches(a,x)))
}
