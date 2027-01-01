// Append-only attempt history; legacy records remain authoritative for first accuracy.
function validAttempt(e){return !!e&&(e.readingSupport146===undefined||e.readingSupport146==='audio'&&['문해력','영어'].includes(e.subject))&&validWorkAttempt(e)&&validConceptAttempt(e)&&validAnswerDetail74(e)&&validPracticeRetry75(e)&&validEnglishMode78(e)&&validHintAttempt78(e)&&(typeof validRotationKey78!=='function'||validRotationKey78(e.rotationKey))&&/^\d{4}-\d{2}-\d{2}$/.test(e.day)&&['문해력','수학','영어'].includes(e.subject)&&typeof e.unit==='string'&&['daily','practice','review'].includes(e.mode)&&typeof e.ok==='boolean'&&(e.mode==='practice'||/^\d{4}-\d{2}-\d{2}$/.test(e.assigned))&&(e.mode!=='review'||typeof e.reviewKey==='string'&&e.reviewKey.startsWith(e.subject+':')&&/^(문해력|수학|영어):\d+$/.test(e.reviewKey))&&((e.practiceSession==null&&e.practiceIndex==null)||(e.mode==='practice'&&typeof e.practiceSession==='string'&&e.practiceSession.length>=6&&e.practiceSession.length<=100&&Number.isInteger(e.practiceIndex)&&e.practiceIndex>=0&&e.practiceIndex<5))}
function recordAttempt(s,e){if(!validAttempt(e))throw Error('invalid attempt');(s.history??=[]).push(e)}
function historySummary(s,from,to){const days=new Set(),r={days:0,daily:0,practice:0,review:0,subjects:{}};for(const k of ['문해력','수학','영어'])r.subjects[k]={total:0,correct:0};for(const e of s.history||[]){if(e.day<from||e.day>to)continue;days.add(e.day);r[e.mode]++;r.subjects[e.subject].total++;r.subjects[e.subject].correct+=Number(e.ok)}r.days=days.size;return r}

function validWorkAttempt(e){
 if(e.workNote===undefined&&e.workQuestion===undefined)return true;
 return e.subject==='수학'&&typeof e.workNote==='string'&&e.workNote.trim().length>0&&e.workNote.length<=500&&typeof e.workQuestion==='string'&&e.workQuestion.trim().length>0&&e.workQuestion.length<=500
}

function validConceptAttempt(e){const c=e.conceptCheck;return c===undefined||e.subject==='수학'&&!!c&&typeof c.id==='string'&&/^math-v[1-9][0-9]*:[A-Za-z]{1,32}:[0-9]{1,3}$/.test(c.id)&&typeof c.first==='boolean'&&typeof c.solved==='boolean'&&(!c.first||c.solved)}

// Submitted answer only: no microphone recording, interim recognition or draft.
// Daily/review attempts reference their frozen question; practice snapshots may
// disappear on completion, so keep a bounded textual question/answer pair.
function clipStudyText74(value,max){
 const original=String(value??'').trim();if(original.length<=max)return {text:original,cut:false};
 const text=original.slice(0,max).replace(/[\uD800-\uDBFF]$/,'');return {text,cut:true}
}
function submittedAnswer74(q,input,key=null){
 const v=clipStudyText74(input,160),d={v:1,input:v.text,inputCut:v.cut};
 if(key!==null)return {answerDetail:{...d,key}};
 const prompt=clipStudyText74(q.q,800),expected=clipStudyText74(q.answer,160);
 return {answerDetail:{...d,prompt:prompt.text,promptCut:prompt.cut,expected:expected.text,expectedCut:expected.cut}}
}
function validAnswerDetail74(e){
 const d=e.answerDetail;if(d===undefined)return true;
 const bounded=(v,n)=>typeof v==='string'&&v.trim().length>0&&v.length<=n;
 if(!d||Array.isArray(d)||typeof d!=='object'||d.v!==1||!bounded(d.input,160)||typeof d.inputCut!=='boolean')return false;
 if(e.mode==='practice')return Object.keys(d).length===7&&bounded(d.prompt,800)&&bounded(d.expected,160)&&typeof d.promptCut==='boolean'&&typeof d.expectedCut==='boolean';
 return Object.keys(d).length===4&&typeof d.key==='string'&&/^(문해력|수학|영어):(?:0|[1-9]\d*)$/.test(d.key)&&d.key.startsWith(e.subject+':')&&Number(d.key.split(':')[1])<60&&(e.mode!=='review'||d.key===e.reviewKey)
}

function validPracticeRetry75(e){return e.practiceRetry===undefined||e.practiceRetry===true&&e.mode==='practice'&&typeof e.practiceSession==='string'&&e.practiceSession.length>=6&&e.practiceSession.length<=100&&Number.isInteger(e.practiceIndex)&&e.practiceIndex>=0&&e.practiceIndex<5}
function practiceRetrySummary75(s,from,to){const a=(s.history||[]).filter(e=>e.mode==='practice'&&e.practiceRetry===true&&e.day>=from&&e.day<=to);return {n:a.length,correct:a.filter(e=>e.ok).length}}

function validEnglishMode78(e){if(e.listeningRequested94!==undefined&&(typeof e.listeningRequested94!=='boolean'||e.englishMode!=='listening'))return false;if(e.englishMode===undefined&&e.englishSkill===undefined)return true;return e.subject==='영어'&&['듣기 이해','읽기 이해','표현 연습'].includes(e.englishSkill)&&['text','listening','reading','expression'].includes(e.englishMode)&&(e.englishMode==='text'||e.englishMode===({'듣기 이해':'listening','읽기 이해':'reading','표현 연습':'expression'}[e.englishSkill]))}

function validHintAttempt78(e){if(e.hintRetry!==undefined&&!(e.hintRetry===true&&['daily','review'].includes(e.mode)))return false;if(e.practiceHintPending!==undefined||e.practiceHintRetry!==undefined)return e.mode==='practice'&&((e.practiceHintPending===true&&e.practiceHintRetry===undefined)||(e.practiceHintPending===undefined&&e.practiceHintRetry===true));return true}
