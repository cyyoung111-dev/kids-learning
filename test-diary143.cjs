const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes={},get=k=>nodes[k]??={value:'',textContent:'',append(){}};
let requests=0,failed=true,draftOK=true,activeRecognition=null;
const context=vm.createContext({console,URLSearchParams,setTimeout,clearTimeout,AbortController,fetch:async url=>{requests++;assert.match(url,/start_date=2026-12-30/);if(failed)return{ok:false};return{ok:true,json:async()=>({daily:{time:['2026-12-30'],weather_code:[3],temperature_2m_min:[-2],temperature_2m_max:[5]}})}},
 $:get,parentMode:false,storageBlocked:false,archiveBootPending:false,activeProfile:'primary',state:{diary138:{}},current:null,practiceSession:null,preschoolSession:null,today:()=> '2026-12-30',flushDrafts79:()=>true,stopVoice(){if(context.activeRecognition){const r=context.activeRecognition;context.activeRecognition=null;r.abort?.()}},stopRecognition(){if(context.activeRecognition){const r=context.activeRecognition;context.activeRecognition=null;r.abort?.()}},draftReset(){},placeAppForIntro(){},markMainMenu(){},draftBind(){},draftSaveId:()=>draftOK,screenStart(){},activeRecognition,window:{SpeechRecognition:class{start(){context.lastRecognition=this;}abort(){/* a late onend may arrive */}}}});
vm.runInContext(fs.readFileSync(__dirname+'/diary.js','utf8'),context);
const run=s=>vm.runInContext(s,context);
(async()=>{
 // Actual screen creates the real DOM event handler. A DOM click carries an
 // event object, not an injected fetcher. Reproduce an automatic network failure.
 assert.equal(run('diaryScreen138()'),true);
 get('diary-city').value='seoul';
 get('diary-city').onchange({type:'change'});
 await new Promise(r=>setTimeout(r,0));
 assert.equal(requests,1);
 assert.match(get('diary-weather-info').textContent,/가져오지 못했어요/);
 failed=false;
 await get('diary-weather-refresh').onclick({type:'click'});
 assert.equal(requests,2,'explicit retry must make exactly one request');
 assert.equal(get('diary-weather').value,'cloudy');
 assert.match(get('diary-weather-info').textContent,/최저 -2°/);
 // Failed storage cannot silently claim success after a speech result.
 draftOK=false;assert.equal(run('diaryListen138()'),true);const first=context.lastRecognition;
 first.onresult({results:[[{transcript:'책을 읽었어요.'}]]});
 assert.equal(get('diary-text').value,'책을 읽었어요.');
 assert.match(get('diary-feedback').textContent,/저장.*못했|저장되지/);
 // A previous recognition ending after a new session begins cannot reset its stop button.
 draftOK=true;run('diaryListen138()');run('diaryListen138()');const second=context.lastRecognition;
 assert.notEqual(first,second);first.onend();
 assert.equal(get('diary-mic').textContent,'⏹ 말하기 멈추기');
 second.onresult({results:[[{transcript:'재미있었어요.'}]]});
 assert.equal(get('diary-text').value,'책을 읽었어요. 재미있었어요.');
 second.onend();assert.equal(get('diary-mic').textContent,'🎙️ 말로 쓰기');
 console.log('DIARY143_MODEL retry 1/1, failed draft truthful, stale recognition safe, subsequent session retained');
})().catch(e=>{console.error(e);process.exitCode=1});
