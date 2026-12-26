function norm(x){return x.trim().replace(/[\s,.!?]/g,'').replace(/(개|권|원|자루|분)?(입니다|이에요|예요|이요|요)$/,'').replace(/(개|권|원|자루|분)$/,'')}function matches(a,b){let x=norm(a),y=norm(b);if(x.toLowerCase()===y.toLowerCase())return true;if(/^\d+$/.test(y)){let digits={'영':0,'공':0,'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'칠':7,'팔':8,'구':9,'하나':1,'둘':2,'셋':3,'넷':4,'다섯':5,'여섯':6,'일곱':7,'여덟':8,'아홉':9};if(x in digits)return digits[x]===Number(y);let units={'십':10,'백':100,'천':1000,'만':10000};if(/^[일이삼사오육칠팔구십백천만]+$/.test(x)){let total=0,part=0,digit=0,last=10000,valid=true;for(let c of x){if(c in digits){if(digit)valid=false;digit=digits[c]}else if(c==='만'){total+=(part+digit||1)*10000;part=0;digit=0;last=10000}else{let u=units[c];if(u>=last)valid=false;part+=(digit||1)*u;digit=0;last=u}}if(valid&&total+part+digit===Number(y))return true}let m=x.match(/^([일이삼사오육칠팔구]?)십([일이삼사오육칠팔구]?)$/);if(m)return (m[1]?digits[m[1]]:1)*10+(digits[m[2]]||0)===Number(y);let native=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'];for(let i=1;i<10;i++)if(x.startsWith(native[i])){let tail=x.slice(native[i].length);return i*10+(tail?digits[tail]:0)===Number(y)}}return false}
function matchesQuestion(a,q){
 if(!q||typeof a!=='string')return false;
 if(q.mathStyle==='estimate')a=a.trim().replace(/^약\s*/,'');
 if(q.responseType==='fraction'){
  const t=a.trim().replace(/\s/g,'').replace(/(입니다|이에요|예요|이요|요)$/,'');
  const digits={'일':'1','이':'2','삼':'3','사':'4','오':'5','육':'6','칠':'7','팔':'8','구':'9','십':'10'},val=x=>digits[x]||x;
  const m=t.match(/^([0-9]+|[일이삼사오육칠팔구십])분의([0-9]+|[일이삼사오육칠팔구십])$/);
  return (m?val(m[2])+'/'+val(m[1]):t)===q.answer
 }
 if(q.responseType==='decimal'){
  const t=a.trim().replace(/\s/g,'').replace(/(입니다|이에요|예요|이요|요)$/,'');
  const d={'영':'0','공':'0','일':'1','이':'2','삼':'3','사':'4','오':'5','육':'6','칠':'7','팔':'8','구':'9'};
  const k=t.match(/^([영공일이삼사오육칠팔구])점([영공일이삼사오육칠팔구])$/);
  return (k?d[k[1]]+'.'+d[k[2]]:t)===q.answer
 }
 if(q.responseType==='english-phrase')return [q.answer,...(Array.isArray(q.aliases)?q.aliases:[])].some(x=>matches(a.replace(/’/g,"'"),x));
 if(/^\d+$/.test(q.answer)){
  if(/\d\.\d/.test(a))return false;
  const suffixes={cm:['cm','센티미터'],mm:['mm','밀리미터'],m:['m','미터'],초:['초'],mL:['ml','밀리리터'],g:['g','그램'],시:['시'],명:['명'],장:['장'],개:['개'],권:['권']};
  if(Object.hasOwn(suffixes,q.answerUnit)){const t=a.trim().replace(/(입니다|이에요|예요|이요|요)$/,'').trim();for(const suffix of suffixes[q.answerUnit])if(t.toLowerCase().endsWith(suffix))return matches(t.slice(0,-suffix.length),q.answer)}
 }
 return matches(a,q.answer)||(q.responseType==='short'&&isVerifiedReadingSource(q)&&Array.isArray(q.aliases)&&q.aliases.some(x=>matches(a,x)))
}
