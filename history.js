// Append-only attempt history; legacy records remain authoritative for first accuracy.
function validAttempt(e){return !!e&&validWorkAttempt(e)&&validConceptAttempt(e)&&/^\d{4}-\d{2}-\d{2}$/.test(e.day)&&['문해력','수학','영어'].includes(e.subject)&&typeof e.unit==='string'&&['daily','practice','review'].includes(e.mode)&&typeof e.ok==='boolean'&&(e.mode==='practice'||/^\d{4}-\d{2}-\d{2}$/.test(e.assigned))&&(e.mode!=='review'||typeof e.reviewKey==='string'&&e.reviewKey.startsWith(e.subject+':')&&/^(문해력|수학|영어):\d+$/.test(e.reviewKey))&&((e.practiceSession==null&&e.practiceIndex==null)||(e.mode==='practice'&&typeof e.practiceSession==='string'&&e.practiceSession.length>=6&&e.practiceSession.length<=100&&Number.isInteger(e.practiceIndex)&&e.practiceIndex>=0&&e.practiceIndex<5))}
function recordAttempt(s,e){if(!validAttempt(e))throw Error('invalid attempt');(s.history??=[]).push(e)}
function historySummary(s,from,to){const days=new Set(),r={days:0,daily:0,practice:0,review:0,subjects:{}};for(const k of ['문해력','수학','영어'])r.subjects[k]={total:0,correct:0};for(const e of s.history||[]){if(e.day<from||e.day>to)continue;days.add(e.day);r[e.mode]++;r.subjects[e.subject].total++;r.subjects[e.subject].correct+=Number(e.ok)}r.days=days.size;return r}

function validWorkAttempt(e){
 if(e.workNote===undefined&&e.workQuestion===undefined)return true;
 return e.subject==='수학'&&typeof e.workNote==='string'&&e.workNote.trim().length>0&&e.workNote.length<=500&&typeof e.workQuestion==='string'&&e.workQuestion.trim().length>0&&e.workQuestion.length<=500
}

function validConceptAttempt(e){const c=e.conceptCheck;return c===undefined||e.subject==='수학'&&!!c&&typeof c.id==='string'&&/^math-v[1-9][0-9]*:[A-Za-z]{1,32}:[0-9]{1,3}$/.test(c.id)&&typeof c.first==='boolean'&&typeof c.solved==='boolean'&&(!c.first||c.solved)}
