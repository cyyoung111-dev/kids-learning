// 날짜별 일기. 학습 진도/점수/별/보상과 독립. 음성 원본·GPS는 저장하지 않는다.
const diaryCities138={
 'seoul':['서울',37.57,126.98],'incheon':['인천',37.46,126.71],'suwon':['경기 수원',37.26,127.03],'goyang':['경기 고양',37.66,126.83],'chuncheon':['강원 춘천',37.88,127.73],'gangneung':['강원 강릉',37.75,128.90],
 'cheongju':['충북 청주',36.64,127.49],'daejeon':['대전',36.35,127.38],'sejong':['세종',36.48,127.29],'cheonan':['충남 천안',36.81,127.15],'jeonju':['전북 전주',35.82,127.15],
 'gwangju':['광주',35.16,126.85],'mokpo':['전남 목포',34.81,126.39],'daegu':['대구',35.87,128.60],'pohang':['경북 포항',36.02,129.34],'busan':['부산',35.18,129.08],'ulsan':['울산',35.54,129.31],'changwon':['경남 창원',35.23,128.68],'jeju':['제주',33.50,126.53]
};
const diaryWeather138={clear:'☀️ 맑음',partly:'⛅ 구름 조금',cloudy:'☁️ 흐림',rain:'🌧️ 비',snow:'❄️ 눈',fog:'🌫️ 안개',thunder:'⛈️ 천둥·번개'};
function diaryDay138(d){return typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d}
function diaryWeatherCode138(code){if(!Number.isInteger(code))return null;if(code===0)return 'clear';if([1,2].includes(code))return 'partly';if(code===3)return 'cloudy';if([45,48].includes(code))return 'fog';if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code))return 'rain';if([71,73,75,77,85,86].includes(code))return 'snow';if([95,96,99].includes(code))return 'thunder';return null}
function diaryMetaValid138(w,day,city,kind){
 if(w===null)return true;
 return !!w&&typeof w==='object'&&!Array.isArray(w)&&Object.keys(w).sort().join(',')==='city,code,day,max,min,source'&&w.day===day&&w.city===city&&Object.hasOwn(diaryCities138,city)&&
 ['recent-model','historical-model'].includes(w.source)&&diaryWeatherCode138(w.code)===kind&&[w.min,w.max].every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=-90&&n<=65)&&w.min<=w.max
}
function validDiary138(rows){
 return rows===undefined||!!rows&&typeof rows==='object'&&!Array.isArray(rows)&&Object.keys(rows).length<=3660&&JSON.stringify(rows).length<=300000&&Object.entries(rows).every(([d,r])=>diaryDay138(d)&&r&&Object.keys(r).sort().join(',')==='city,day,shared,text,weather,weatherData'&&r.day===d&&typeof r.text==='string'&&r.text.trim().length>0&&r.text.length<=500&&
 (r.city===''||Object.hasOwn(diaryCities138,r.city))&&(r.weather===''||Object.hasOwn(diaryWeather138,r.weather))&&typeof r.shared==='boolean'&&diaryMetaValid138(r.weatherData,d,r.city,r.weather))
}
function diaryWeatherUrl138(day,city,asOf){
 if(!diaryDay138(day)||!diaryDay138(asOf)||day>asOf||!Object.hasOwn(diaryCities138,city))return null;
 const age=(Date.parse(asOf)-Date.parse(day))/86400000,[,lat,lon]=diaryCities138[city];
 const historical=age>5,base=historical?'https://archive-api.open-meteo.com/v1/archive':'https://api.open-meteo.com/v1/forecast';
 return {source:historical?'historical-model':'recent-model',url:base+'?'+new URLSearchParams({latitude:String(lat),longitude:String(lon),daily:'weather_code,temperature_2m_min,temperature_2m_max',timezone:'Asia/Seoul',start_date:day,end_date:day})}
}
function diaryWeatherFrom138(data,day,city,source){
 const d=data?.daily;
 if(!Array.isArray(d?.time)||d.time.length!==1||d.time[0]!==day||
 ![d.weather_code,d.temperature_2m_min,d.temperature_2m_max].every(a=>Array.isArray(a)&&a.length===1))return null;
 const code=d.weather_code[0],kind=diaryWeatherCode138(code),w={day,city,code,min:d.temperature_2m_min[0],max:d.temperature_2m_max[0],source};
 return kind&&diaryMetaValid138(w,day,city,kind)?{kind,data:w}:null
}
let diaryView138=null,diaryFetch138=0,diaryController138=null;
function cancelDiaryWeather143(){
 diaryFetch138++;if(diaryController138){diaryController138.abort();diaryController138=null}
 const b=$('diary-weather-refresh');if(b)b.disabled=false
}
function diaryWeatherData138(){
 try{const raw=$('diary-weather-raw')?.value;if(!raw)return null;const w=JSON.parse(raw);return diaryMetaValid138(w,diaryView138.day,$('diary-city').value,$('diary-weather').value)?w:null}catch{return null}
}
function diaryWeatherLabel138(){
 const el=$('diary-weather-info');if(!el)return;
 const w=diaryWeatherData138();
 el.textContent=w?(w.source==='historical-model'?'과거 재분석 날씨':'예보·최근 모델 날씨')+' · 최저 '+Math.round(w.min)+'° / 최고 '+Math.round(w.max)+'° (지역 기준 참고값)':$('diary-weather').value?'직접 선택한 날씨':'지역을 고르면 날씨를 가져와요. 직접 선택해도 좋아요.';
}
function diaryScreen138(day=today()){
 if(parentMode||storageBlocked||archiveBootPending||!diaryDay138(day)||day>today()||!flushDrafts79())return false;
 stopVoice();draftReset();current=null;practiceSession=null;preschoolSession=null;placeAppForIntro(false);markMainMenu('child-home');cancelDiaryWeather143();diaryView138={day,profile:activeProfile};
 const r=state.diary138?.[day];
 $('app').innerHTML='<section class="diary138 child-diary142"><h2>📔 나의 하루 일기</h2><p class="muted">오늘 겪은 일과 마음을 자유롭게 남겨요. 정답이나 점수는 없어요.</p><div class="diary-date138"><label for="diary-day">날짜</label><input id="diary-day" type="date" max="'+today()+'"><button type="button" onclick="diaryScreen138(today())">오늘</button></div><label for="diary-text">오늘 가장 기억나는 일은?</label><textarea id="diary-text" rows="7" maxlength="500" placeholder="어떤 일이 있었고, 어떤 기분이었나요?"></textarea><button id="diary-mic" type="button" onclick="diaryListen138()">🎙️ 말로 쓰기</button><small>음성 입력은 브라우저 음성 서비스에서 처리하며 녹음 원본은 저장하지 않아요.</small><div class="diary-context138"><label for="diary-city">지역 (선택)</label><select id="diary-city"><option value="">지역을 골라요</option>'+Object.entries(diaryCities138).map(([k,v])=>'<option value="'+k+'">'+v[0]+'</option>').join('')+'</select><label for="diary-weather">날씨</label><select id="diary-weather"><option value="">아직 모르겠어요</option>'+Object.entries(diaryWeather138).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select><input type="hidden" id="diary-weather-raw"><p id="diary-weather-info" role="status"></p><button type="button" id="diary-weather-refresh">날씨 가져오기</button><small>지역의 대표 좌표와 날짜만 <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>로 조회해요. GPS·주소·일기 내용은 보내지 않아요.</small></div><label for="diary-share">부모님에게 보여주기</label><select id="diary-share"><option value="no">부모 리포트에 표시하지 않기</option><option value="yes">부모 리포트에도 보여주기</option></select><small>리포트 표시 여부와 별개로 가족 동기화·백업에는 원본이 포함돼요.</small><button class="diary-save138" type="button" onclick="diarySave138()">일기 저장</button><p id="diary-feedback" role="status"></p><h3>지난 일기</h3><div id="diary-days" class="diary-days138"></div></section>';
 $('diary-day').value=day;$('diary-text').value=r?.text||'';$('diary-city').value=r?.city||'';$('diary-weather').value=r?.weather||'';$('diary-weather-raw').value=r?.weatherData?JSON.stringify(r.weatherData):'';$('diary-share').value=r?.shared?'yes':'no';
 draftBind({key:'diary138:'+day,ids:['diary-text','diary-city','diary-weather','diary-weather-raw','diary-share']});
 $('diary-day').onchange=()=>{const next=$('diary-day').value;if(!diaryScreen138(next)&&$('diary-day'))$('diary-day').value=day};
 $('diary-city').onchange=()=>{cancelDiaryWeather143();$('diary-weather-raw').value='';$('diary-weather').value='';draftSaveId('diary-city');diaryWeatherLabel138();if($('diary-city').value)diaryFetchWeather138()};
 $('diary-weather').onchange=()=>{cancelDiaryWeather143();$('diary-weather-raw').value='';draftSaveId('diary-weather');diaryWeatherLabel138()};
 $('diary-weather-refresh').onclick=()=>diaryFetchWeather138();diaryWeatherLabel138();
 if(r)$('diary-feedback').textContent='저장한 일기예요. 수정해서 다시 저장할 수 있어요.';
 const days=Object.keys(state.diary138||{}).filter(d=>d!==day).sort().reverse().slice(0,30);
 if(!days.length)$('diary-days').textContent='아직 다른 날짜의 일기가 없어요.';
 for(const d of days){const b=document.createElement('button');b.type='button';b.textContent=d+' · '+(diaryWeather138[state.diary138[d].weather]||'일기');b.onclick=()=>diaryScreen138(d);$('diary-days').append(b)}
 screenStart();return true;
}
async function diaryFetchWeather138(fetcher=fetch){
 cancelDiaryWeather143();const view=diaryView138,city=$('diary-city')?.value,seq=++diaryFetch138;
 const query=view&&diaryWeatherUrl138(view.day,city,today());
 if(!query){if($('diary-weather-info'))$('diary-weather-info').textContent='지역을 먼저 선택해 주세요.';return false}
 $('diary-weather-info').textContent='날씨를 찾고 있어요…';$('diary-weather-refresh').disabled=true;const still=()=>diaryView138===view&&activeProfile===view.profile&&!parentMode&&$('diary-city')?.value===city&&seq===diaryFetch138&&!!$('diary-weather-raw');
 const controller=typeof AbortController==='function'?new AbortController():null,timeout=controller?setTimeout(()=>controller.abort(),8000):null;diaryController138=controller;
 try{const res=await fetcher(query.url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',...(controller?{signal:controller.signal}:{})});if(!res.ok)throw Error('weather');const w=diaryWeatherFrom138(await res.json(),view.day,city,query.source);if(!w||!still())throw Error('weather');
  $('diary-weather').value=w.kind;$('diary-weather-raw').value=JSON.stringify(w.data);if(!draftSaveId('diary-weather'))throw Error('draft');
  diaryWeatherLabel138();return true
 }catch{if(still())$('diary-weather-info').textContent='날씨를 가져오지 못했어요. 직접 선택하거나 다시 시도하세요.';return false}
 finally{if(timeout!==null)clearTimeout(timeout);if(still()){$('diary-weather-refresh').disabled=false;diaryController138=null}}
}
function diaryListen138(){
 const view=diaryView138,el=$('diary-text');if(parentMode||!view||!el)return false;
 if(activeRecognition&&activeRecognition===view.recognition){stopRecognition();view.recognition=null;$('diary-mic').textContent='🎙️ 말로 쓰기';return true}
 stopVoice();const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){$('diary-feedback').textContent='음성 입력을 지원하지 않아요. 직접 써 주세요.';return false}
 const r=new R();activeRecognition=r;view.recognition=r;r.lang='ko-KR';
 const still=()=>diaryView138===view&&activeProfile===view.profile&&!parentMode&&$('diary-text')===el;
 $('diary-mic').textContent='⏹ 말하기 멈추기';
 r.onresult=e=>{if(activeRecognition!==r||!still())return;const phrase=e.results?.[0]?.[0]?.transcript;if(typeof phrase!=='string'||!phrase.trim())return;const newText=[el.value.trim(),phrase.trim()].filter(Boolean).join(' ').slice(0,500);el.value=newText;const saved=draftSaveId('diary-text');$('diary-feedback').textContent=saved===true?'말한 내용을 글로 옮겼어요. 읽어 보고 수정해도 좋아요.':'말한 내용은 화면에 있어요. 임시 저장하지 못했으니 다시 저장해 주세요.'};
 const finish=()=>{if(activeRecognition===r)activeRecognition=null;if(still()&&view.recognition===r){view.recognition=null;$('diary-mic').textContent='🎙️ 말로 쓰기'}};
 r.onend=finish;
 r.onerror=()=>{if(activeRecognition===r&&still())$('diary-feedback').textContent='음성 인식이 되지 않았어요. 다시 말하거나 직접 써 주세요.';finish()};
 try{r.start();return true}catch{if(still())$('diary-feedback').textContent='마이크를 사용할 수 없어요.';finish();return false}
}
function diarySave138(){
 const v=diaryView138;if(parentMode||storageBlocked||archiveBootPending||typeof archiveManualBusy==='boolean'&&(archiveManualBusy||archiveRestoreBusy)||!v||v.profile!==activeProfile||!$('diary-text')||draftConflict()||!flushDrafts79())return false;
 stopVoice();cancelDiaryWeather143();const text=$('diary-text').value.trim();
 if(!text){$('diary-feedback').textContent='한 문장이라도 써 보세요.';return false}
 const before=state.diary138,next={...(before||{}),[v.day]:{day:v.day,text,city:$('diary-city').value,weather:$('diary-weather').value,weatherData:diaryWeatherData138(),shared:$('diary-share').value==='yes'}};
 if(!validDiary138(next)){$('diary-feedback').textContent='일기 보관 용량을 확인해 주세요. 입력은 보존했어요.';return false}
 state.diary138=next;if(!save(true)){if(before===undefined)delete state.diary138;else state.diary138=before;$('diary-feedback').textContent=studySaveRetrySafe()?'저장되지 않았어요. 임시 입력을 보존했어요. 다시 시도해 주세요.':'다른 기록과 충돌했어요. 임시 입력을 보존하고 백업을 확인해 주세요.';return false}
 const cleared=draftClear('diary138:'+v.day);$('diary-feedback').textContent=cleared?'오늘의 이야기를 저장했어요!':'저장했어요. 임시 입력 정리는 확인해 주세요.';return true
}
function diaryParentLink138(id){return familyIds.includes(id)?'<button type="button" data-profile="'+id+'" onclick="parentDiaryScreen138(this.dataset.profile)">📔 공유한 일기</button>':''}
function parentDiaryScreen138(id=activeProfile){
 if(!parentOnly()||!familyIds.includes(id))return false;stopVoice();draftReset();current=null;markMainMenu('parent-report-nav');
 let p;try{p=committedProfile(id);if(!validProfile(p,id))throw Error()}catch{$('app').innerHTML='<section><p role="alert">기록을 읽을 수 없어요.</p><button onclick="navigate(parentDashboard)">리포트</button></section>';return false}
 const rows=Object.values(p.diary138||{}).filter(r=>r.shared).sort((a,b)=>b.day.localeCompare(a.day));
 $('app').innerHTML='<section class="diary138 parent-diary142"><button onclick="parentDashboard(7,\''+id+'\')">← 학습 리포트</button><h2>📔 '+(id==='primary'?'첫째':'둘째')+'가 보여준 일기</h2><p>아이가 부모님에게 보여주기로 선택한 일기만 이 화면에 표시합니다.</p><div id="parent-diary-list"></div></section>';
 const list=$('parent-diary-list');if(!rows.length)list.textContent='아직 공유한 일기가 없어요.';
 for(const r of rows.slice(0,60)){const el=document.createElement('article');el.className='family-note91';const h=document.createElement('h3');h.textContent=r.day+' '+(diaryCities138[r.city]?.[0]||'')+' '+(diaryWeather138[r.weather]||'');const t=document.createElement('p');t.textContent=r.text;t.style.whiteSpace='pre-wrap';el.append(h,t);list.append(el)}
 screenStart();return true;
}
