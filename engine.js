function norm(x){return x.trim().replace(/[\s,.!?]/g,'').replace(/(개|권|원|자루|분)?(입니다|이에요|예요|이요|요)$/,'').replace(/(개|권|원|자루|분)$/,'')}function matches(a,b){let x=norm(a),y=norm(b);if(x.toLowerCase()===y.toLowerCase())return true;if(/^\d+$/.test(y)){let digits={'영':0,'공':0,'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'칠':7,'팔':8,'구':9,'하나':1,'둘':2,'셋':3,'넷':4,'다섯':5,'여섯':6,'일곱':7,'여덟':8,'아홉':9};if(x in digits)return digits[x]===Number(y);let units={'십':10,'백':100,'천':1000,'만':10000};if(/^[일이삼사오육칠팔구십백천만]+$/.test(x)){let total=0,part=0,digit=0,last=10000,valid=true;for(let c of x){if(c in digits){if(digit)valid=false;digit=digits[c]}else if(c==='만'){total+=(part+digit||1)*10000;part=0;digit=0;last=10000}else{let u=units[c];if(u>=last)valid=false;part+=(digit||1)*u;digit=0;last=u}}if(valid&&total+part+digit===Number(y))return true}let m=x.match(/^([일이삼사오육칠팔구]?)십([일이삼사오육칠팔구]?)$/);if(m)return (m[1]?digits[m[1]]:1)*10+(digits[m[2]]||0)===Number(y);let native=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'];for(let i=1;i<10;i++)if(x.startsWith(native[i])){let tail=x.slice(native[i].length);return i*10+(tail?digits[tail]:0)===Number(y)}}return false}
const mathUnitSuffixes={cm:['cm','센티미터'],mm:['mm','밀리미터'],m:['m','미터'],초:['초'],mL:['ml','밀리리터'],L:['l','리터'],g:['g','그램'],시:['시'],명:['명'],장:['장'],개:['개'],권:['권'],쪽:['쪽'],자루:['자루'],분:['분'],도:['도','°'],원:['원'],'%':['%','퍼센트'],'㎡':['㎡','m²','m2','제곱미터','미터제곱'],'cm²':['cm²','cm2','제곱센티미터','센티미터제곱'],'cm³':['cm³','cm3','세제곱센티미터','센티미터세제곱']};
function mathInput(a,q){
 let t=a.trim().replace(/(입니다|이에요|예요|이요|요)$/,'').trim();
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
 const t=input.replace(/\s/g,'');const spoken=t.split('분의'),parts=spoken.length===2?[spoken[1],spoken[0]]:t.split('/');
 if(parts.length!==2)return null;const n=wholeKey15(parts[0]),d=wholeKey15(parts[1]);return n!==null&&d!==null&&d!=='0'?n+'/'+d:null
}
function matchesQuestion(a,q){
 if(!q||typeof a!=='string')return false;
 if(q.mathStyle==='estimate')a=a.trim().replace(/^약\s*/,'');
 if(q.responseType==='decimal-value'){const x=decimalKey15(mathInput(a,q)),y=decimalKey15(q.answer);return x!==null&&x===y}
 // Explicit fractional response and older grade3 comparison snapshots with
 // fractional choice answers both accept the same typed/spoken representation.
 if(q.responseType==='fraction'||q.unit==='math-fraction'&&q.responseType==null&&/^\d+\/\d+$/.test(q.answer)){
  return fractionKey60(mathInput(a,q))===q.answer
 }
 if(q.unit==='math-fraction'&&q.responseType==null&&/^\d+와 \d+\/\d+$/.test(q.answer)){
  const input=mathInput(a,q).replace(/\s/g,'').split(/[와과]/);if(input.length!==2)return false;
  const whole=wholeKey15(input[0]),frac=fractionKey60(input[1]);return whole!==null&&frac!==null&&whole+'와 '+frac===q.answer
 }
 if(q.responseType==='decimal'){
  const t=a.trim().replace(/\s/g,'').replace(/(입니다|이에요|예요|이요|요)$/,'');
  const d={'영':'0','공':'0','일':'1','이':'2','삼':'3','사':'4','오':'5','육':'6','칠':'7','팔':'8','구':'9'};
  const k=t.match(/^([영공일이삼사오육칠팔구])점([영공일이삼사오육칠팔구])$/);
  return (k?d[k[1]]+'.'+d[k[2]]:t)===q.answer
 }
 if([16,19,20].includes(q.englishBank)&&q.responseType==='english-phrase'){const clean=x=>x.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[,.!?]/g,' ').replace(/\s+/g,' ').trim();return [q.answer,...(q.aliases||[])].some(x=>clean(a)===clean(x))}
 if(q.responseType==='english-phrase')return [q.answer,...(Array.isArray(q.aliases)?q.aliases:[])].some(x=>matches(a.replace(/’/g,"'"),x));
 if(/^\d+$/.test(q.answer)){
  const t=mathInput(a,q);
  if(/\d\.\d/.test(t))return false;
  if(/\d,\d/.test(t)&&!/^\d{1,3}(,\d{3})+$/.test(t))return false;
  if(t!==a.trim())return matches(t,q.answer)
 }
 return matches(a,q.answer)||(q.responseType==='short'&&isVerifiedReadingSource(q)&&Array.isArray(q.aliases)&&q.aliases.some(x=>matches(a,x)))
}
