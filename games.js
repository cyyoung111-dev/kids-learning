const gameCatalog=[{id:'market',name:'꼬마 사장님',missions:['change','change-small','change-medium'],open:'shop()'},{id:'travel',name:'영어 여행',missions:['0','1','2','3'],open:'englishGame()'}];
function gameProgress(s,id){let g=gameCatalog.find(x=>x.id===id);if(!g)return [];let legacy=id==='travel'?(s.visited||[]).map(String):[];return [...new Set([...legacy,...(Array.isArray(s.games?.[id])?s.games[id]:[])])].filter(x=>g.missions.includes(x));}
function awardMission(s,id,mission){let g=gameCatalog.find(x=>x.id===id);if(!g||!g.missions.includes(String(mission))||gameProgress(s,id).includes(String(mission)))return false;s.games ||= {};s.games[id]=[...gameProgress(s,id),String(mission)];s.stars++;return true;}
const avatars=[['새싹',0],['토끼',3],['여우',8],['부엉이',15]];
function avatarUnlocked(s,i){return Number.isInteger(i)&&!!avatars[i]&&s.stars>=avatars[i][1];}
function growth(s){return {level:1+Math.floor(Math.max(0,s.stars)/10),next:10-Math.max(0,s.stars)%10};}

// v0.37 — fixed educational missions, profile-local progress, no timed or random rewards.
const miniMazeMaps=[
 {id:'m1-1',band:1,name:'꽃밭 산책',rows:['S...','.##.','....','...G']},
 {id:'m1-2',band:1,name:'다리 건너기',rows:['S.#.','..#.','#...','...G']},
 {id:'m1-3',band:1,name:'보물 상자',rows:['S#..','...#','##..','...G']},
 {id:'m2-1',band:2,name:'숲의 갈림길',rows:['S...#','###.#','....#','.####','....G']},
 {id:'m2-2',band:2,name:'호숫가 탐험',rows:['S#...','...#.','.###.','...#.','##..G']},
 {id:'m2-3',band:2,name:'별이 빛나는 길',rows:['S....','.###.','...#.','##.#.','...#G']},
 {id:'m3-1',band:3,name:'산길 원정',rows:['S.#...','..#.#.','#...#.','###.#.','....#.','.####G']},
 {id:'m3-2',band:3,name:'섬의 지도',rows:['S....#','####.#','...#.#','.#.#..','.#.##.','...#.G']},
 {id:'m3-3',band:3,name:'미로 연구소',rows:['S#....','.#.##.','...#..','###.#.','....#.','.#...G']}
];
const miniDetectiveCases=[
 {id:'d1-1',band:1,topic:'hands',tier:0,variant:0,clues:[0],title:'건강한 손'},
 {id:'d1-2',band:1,topic:'water',tier:0,variant:0,clues:[1],title:'컵의 물방울'},
 {id:'d1-3',band:1,topic:'reuse',tier:0,variant:0,clues:[0],title:'지구를 아끼는 가방'},
 {id:'d2-1',band:2,topic:'hwaseong',tier:1,variant:1,clues:[1],title:'수원 화성의 연도',opts:['1794년','1796년','1800년']},
 {id:'d2-2',band:2,topic:'bees',tier:1,variant:2,clues:[1],title:'꽃을 돕는 벌'},
 {id:'d2-3',band:2,topic:'budget',tier:1,variant:1,clues:[1],title:'계획적인 용돈',opts:['가격','색깔','무게']},
 {id:'d3-1',band:3,topic:'stock',tier:2,variant:2,clues:[1,2,3],title:'주식의 위험'},
 {id:'d3-2',band:3,topic:'bond',tier:2,variant:2,clues:[1,3],title:'채권의 약속'},
 {id:'d3-3',band:3,topic:'diversify',tier:2,variant:2,clues:[1,3],title:'분산과 손실',cluePrompt:'손실 가능성을 직접 알려 주는 문장을 골라요.'}
];
const miniPairCases=Array.from({length:6},(_,g)=>Array.from({length:3},(_,i)=>({id:'p'+(g+1)+'-'+(i+1),grade:g+1,index:i,title:'카드 꾸러미 '+(i+1)}))).flat();
const miniGameDefinitions=[
 {id:'maze',name:'길찾기 로봇',icon:'🤖',description:'방향 버튼으로 장애물을 피해 보물을 찾아요.',missions:miniMazeMaps.map(x=>x.id)},
 {id:'pairs',name:'영어 카드 짝맞추기',icon:'🧩',description:'영어 카드와 우리말 카드의 짝을 찾아요.',missions:miniPairCases.map(x=>x.id)},
 {id:'detective',name:'지식 단서 탐정',icon:'🔎',description:'사실 지문에서 근거를 찾고 사건을 해결해요.',missions:miniDetectiveCases.map(x=>x.id)}
];
gameCatalog.push(...miniGameDefinitions.map(x=>({...x,open:"miniGameMenu('"+x.id+"')"})));
function miniCase(id,mission){return (id==='maze'?miniMazeMaps:id==='pairs'?miniPairCases:id==='detective'?miniDetectiveCases:[]).find(x=>x.id===mission)}
function miniCasesForGrade(id,g){const gr=diagnosticGrade(g),band=Math.ceil(gr/2);return (id==='maze'?miniMazeMaps:id==='pairs'?miniPairCases:id==='detective'?miniDetectiveCases:[]).filter(x=>id==='pairs'?x.grade===gr:x.band===band)}
function miniMazeCell(c,pos){return c.rows[Math.floor(pos/c.rows[0].length)]?.[pos%c.rows[0].length]}
function miniMazePositions(c){const flat=c.rows.join('');return {start:flat.indexOf('S'),goal:flat.indexOf('G'),width:c.rows[0].length,size:flat.length}}
function miniMazeNeighbor(c,pos,dir){
 const {width,size}=miniMazePositions(c),delta={up:-width,down:width,left:-1,right:1}[dir];
 if(!Number.isInteger(pos)||pos<0||pos>=size||!Number.isInteger(delta))return null;
 if(dir==='left'&&pos%width===0||dir==='right'&&pos%width===width-1)return null;
 const n=pos+delta;return n<0||n>=size||miniMazeCell(c,n)==='#'?null:n
}
function miniMazeAdjacent(c,a,b){return ['up','down','left','right'].some(d=>miniMazeNeighbor(c,a,d)===b)}
function miniPairOrder(c){return [[2,0,3,1],[1,3,0,2],[3,2,1,0]][hash(c.id)%3]}
function miniPairRows(c){return english16Pool(c.grade,'english-words').slice(c.index*4,c.index*4+4)}
function miniDetective(c){
 const r=readingBank13.find(x=>x.id===c.topic),v=r.variants[c.variant],lines=r.passages[c.tier].match(/[^.!?]+[.!?]?/g).map(t=>t.trim()).filter(Boolean);
 return {r,v,lines,opts:(c.opts||v.opts).slice().sort((a,b)=>hash(c.id+a)-hash(c.id+b))}
}
function miniInitial(id,c){return id==='maze'?{mission:c.id,path:[miniMazePositions(c).start]}:id==='pairs'?{mission:c.id,matched:[],selected:null}:{mission:c.id,stage:0,clue:null}}
function miniFinished(id,s){
 const c=miniCase(id,s?.mission);if(!c)return false;
 return id==='maze'?s.path?.at(-1)===miniMazePositions(c).goal:id==='pairs'?s.matched?.length===4:s.stage===2
}
function validMiniSession(id,s){
 const c=miniCase(id,s?.mission);if(!s||typeof s!=='object'||Array.isArray(s)||!c)return false;
 if(id==='maze'){const {start,goal,size}=miniMazePositions(c),p=s.path;return Array.isArray(p)&&p.length>0&&p.length<=size&&p[0]===start&&p.every((v,i)=>Number.isInteger(v)&&v>=0&&v<size&&miniMazeCell(c,v)!=='#'&&(i===0||miniMazeAdjacent(c,p[i-1],v))&&(v!==goal||i===p.length-1))&&new Set(p).size===p.length}
 if(id==='pairs'){const m=s.matched;return Array.isArray(m)&&m.length<=4&&new Set(m).size===m.length&&m.every(i=>Number.isInteger(i)&&i>=0&&i<4)&&(s.selected===null||Number.isInteger(s.selected)&&s.selected>=0&&s.selected<4&&!m.includes(s.selected))}
 return [0,1,2].includes(s.stage)&&(s.stage===0?s.clue===null:c.clues.includes(s.clue))
}
function validMiniSessions(s){return !!s&&typeof s==='object'&&!Array.isArray(s)&&Object.keys(s).every(id=>miniGameDefinitions.some(g=>g.id===id)&&s[id]&&typeof s[id]==='object'&&!Array.isArray(s[id])&&Object.entries(s[id]).every(([mission,session])=>mission===session?.mission&&validMiniSession(id,session)))}
function miniTransition(id,s,action){
 if(!validMiniSession(id,s)||miniFinished(id,s))return {next:s,message:'이미 해결했어요. 다시 도전할 수 있어요.'};
 const c=miniCase(id,s.mission);
 if(id==='maze'){
  if(action==='undo'){return s.path.length>1?{next:{...s,path:s.path.slice(0,-1)},message:'한 칸 되돌아왔어요.'}:{next:s,message:'출발 지점이에요.'}}
  const n=miniMazeNeighbor(c,s.path.at(-1),action);if(n===null)return {next:s,message:'벽이나 지도 바깥으로는 갈 수 없어요.'};
  const i=s.path.indexOf(n);return {next:{...s,path:i>=0?s.path.slice(0,i+1):[...s.path,n]},message:'한 칸 이동했어요.'}
 }
 if(id==='pairs'){
  const m=/^([ek])([0-3])$/.exec(action);if(!m)return {next:s,message:'카드를 골라요.'};
  const i=Number(m[2]);if(s.matched.includes(i))return {next:s,message:'이미 찾은 짝이에요.'};
  if(m[1]==='e')return {next:{...s,selected:i},message:'짝이 되는 우리말 카드를 골라요.'};
  if(s.selected===null)return {next:s,message:'먼저 영어 카드를 선택해요.'};
  if(s.selected!==i)return {next:s,message:'다른 뜻이에요. 다시 생각해 봐요.'};
  return {next:{...s,matched:[...s.matched,i],selected:null},message:'짝을 찾았어요!'}
 }
 const info=miniDetective(c),i=Number(String(action).slice(1));
 if(s.stage===0&&/^c\d+$/.test(action)&&Number.isInteger(i)&&i>=0&&i<info.lines.length)
  return c.clues.includes(i)?{next:{...s,stage:1,clue:i},message:'근거를 찾았어요! 이제 답을 골라요.'}:{next:s,message:'질문과 직접 관련된 다른 문장을 찾아봐요.'};
 if(s.stage===1&&/^a\d+$/.test(action)&&Number.isInteger(i)&&i>=0&&i<info.opts.length)
  return matchesQuestion(info.opts[i],info.v)?{next:{...s,stage:2},message:'사건 해결!'}:{next:s,message:'찾은 단서를 다시 읽고 골라 봐요.'};
 return {next:s,message:'현재 단계의 카드를 골라요.'}
}
let miniScreen=null;
function miniAllowed(){return !parentMode&&!holdLearning()}
function miniPersist(id,next){
 if(!validMiniSession(id,next))return {ok:false,earned:false};
 const prev=state.miniGameSessions,prevGames=state.games,prevStars=state.stars;
 // Copy both maps so a failed write cannot mutate the old in-memory data.
 state.miniGameSessions={...(prev||{}),[id]:{...(prev?.[id]||{}),[next.mission]:next}};state.games={...(prevGames||{})};
 const earned=miniFinished(id,next)&&awardMission(state,id,next.mission);
 if(!save(true)){state.stars=prevStars;if(prev===undefined)delete state.miniGameSessions;else state.miniGameSessions=prev;if(prevGames===undefined)delete state.games;else state.games=prevGames;return {ok:false,earned:false,retry:studySaveRetrySafe()}}
 return {ok:true,earned}
}
function miniAvailable(id){return playgroundMiniAvailable128(id)}
function miniGameMenu(id){
 if(!playgroundAccess128(id))return;const def=miniGameDefinitions.find(x=>x.id===id);if(!def)return;stopVoice();draftReset();current=null;practiceSession=null;miniScreen=null;
 const pending=state.miniGameSessions?.[id],done=gameProgress(state,id),cases=miniAvailable(id);
 $('app').innerHTML='<section class="mini-mission-menu102"><button onclick="gameHub()">← 놀이터</button><h2>'+def.icon+' '+def.name+'</h2><p>'+def.description+' 시간 제한은 없어요.</p><p class="muted">미션마다 처음 완료했을 때 별 1개만 받아요. 다시 놀아도 별이 늘지 않아요.</p><div class="mission-grid">'+cases.map(c=>{const active=pending?.[c.id]&&!miniFinished(id,pending[c.id]),title=c.name||c.title;return '<article class="game-card playground-mission">'+playgroundScene83(id)+'<h3>'+miniEsc(title)+'</h3><p class="playground-tag">'+(active?(done.includes(c.id)?'다시 도전 중':'진행 중'):done.includes(c.id)?'🏅 완료':'새로운 미션')+'</p>'+(active&&validMiniSession(id,pending[c.id])?miniProgress83(id,pending[c.id]):'')+'<button onclick="openMiniGame(\''+id+'\',\''+c.id+'\')">'+(active?'이어 하기':done.includes(c.id)?'다시 도전':'미션 시작')+'</button></article>'}).join('')+'</div></section>'
}
function openMiniGame(id,mission){
 if(!miniAllowed()||!miniAvailable(id).some(c=>c.id===mission))return;
 const c=miniCase(id,mission),p=state.miniGameSessions?.[id]?.[mission];let next=p?.mission===mission&&!miniFinished(id,p)&&validMiniSession(id,p)?p:miniInitial(id,c);
 if(next!==p){const saved=miniPersist(id,next);if(!saved.ok){alert(rewardRetryMessage81(saved.retry));return}}miniScreen={id,mission,profile:activeProfile};stopVoice();draftReset();current=null;practiceSession=null;renderMini();$('mini-game-board')?.scrollIntoView?.({block:'start',behavior:'instant'})
}
function miniAct(action){
 if(!miniScreen||miniScreen.profile!==activeProfile||!$('mini-game-board')||!miniAllowed())return;
 const id=miniScreen.id,s=state.miniGameSessions?.[id]?.[miniScreen.mission],r=miniTransition(id,s,action);
 if(r.next===s){miniShowStatus102(r.message,'retry');return}
 const result=miniPersist(id,r.next);
 if(!result.ok){miniShowStatus102(rewardRetryMessage81(result.retry),'retry');return}
 renderMini(result.earned?'별 1개를 받았어요!':r.message,miniFinished(id,r.next)||id==='pairs'&&r.next.matched.length>s.matched.length||id==='detective'&&r.next.stage>s.stage?'success':'info')
}
function miniEsc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function miniShowStatus102(message,kind){const el=$('mini-status');if(el){el.dataset.kind=kind;el.textContent=message}}
function renderMini(message='',kind='info'){
 if(!miniScreen||miniScreen.profile!==activeProfile||parentMode)return;
 const id=miniScreen.id,s=state.miniGameSessions?.[id]?.[miniScreen.mission],c=miniCase(id,s?.mission);if(!c||!validMiniSession(id,s))return;
 const def=miniGameDefinitions.find(x=>x.id===id),complete=miniFinished(id,s);let board='';
 if(id==='maze'){
  const {width,goal}=miniMazePositions(c),pos=s.path.at(-1);
  const dirs=['up','down','left','right'],targets=new Set(complete?[]:dirs.map(d=>miniMazeNeighbor(c,pos,d)).filter(x=>x!==null));
  board='<p>로봇을 보물 상자까지 이동시켜요. 빛나는 옆 칸을 누르거나 방향 버튼을 사용해요.</p><div class="mini-maze-play102"><div class="maze-grid maze-explore83" style="--maze-columns:'+width+'" role="group" aria-label="미로 지도, 로봇 위치 '+(Math.floor(pos/width)+1)+'행 '+(pos%width+1)+'열">'+c.rows.join('').split('').map((cell,i)=>{const move=targets.has(i),label=(Math.floor(i/width)+1)+'행 '+(i%width+1)+'열로 이동';return '<span class="maze-cell '+(cell==='#'?'wall':s.path.includes(i)?'trail':'open')+(i===pos?' robot':'')+(i===goal?' maze-goal':'')+(move?' maze-target':'')+'" '+(move?'data-maze-target="'+i+'" role="button" tabindex="0" aria-label="'+label+'" onclick="mazeTap83('+i+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();mazeTap83('+i+')}"':'aria-hidden="true"')+'>'+(i===pos?'🤖':i===goal?'🎁':cell==='#'?'🌳':cell==='S'?'🏁':move?'·':'')+'</span>'}).join('')+'</div><div class="mini-maze-tools102"><div class="maze-controls">'+[['up','↑ 위'],['left','← 왼쪽'],['down','↓ 아래'],['right','→ 오른쪽']].map(([d,label])=>'<button '+(complete?'disabled':'')+' onclick="miniAct(\''+d+'\')">'+label+'</button>').join('')+'<button class="maze-undo" '+(complete||s.path.length===1?'disabled':'')+' onclick="miniAct(\'undo\')">한 칸 되돌리기</button></div><p>지나온 칸 '+(s.path.length-1)+'개</p></div></div>'
 }else if(id==='pairs'){
  const rows=miniPairRows(c),order=miniPairOrder(c);
  board='<p>왼쪽 영어 카드부터 누른 다음 알맞은 우리말 뜻을 골라요.</p><p>찾은 짝 <strong>'+s.matched.length+'/4</strong></p><div class="pair-grid"><div><h3>영어</h3>'+rows.map((r,i)=>'<div class="pair-word"><button data-pair="e'+i+'" lang="en" aria-pressed="'+String(s.selected===i)+'" '+(s.matched.includes(i)?'disabled':'')+' onclick="miniAct(\'e'+i+'\')">'+(s.matched.includes(i)?'✓ ':'')+miniEsc(r.phrase)+'</button><button class="pair-listen" aria-label="'+miniEsc(r.phrase)+' 듣기" onclick="miniListen('+i+')">🔊</button></div>').join('')+'</div><div><h3>우리말</h3>'+order.map(i=>'<button data-pair="k'+i+'" '+(s.matched.includes(i)?'disabled':'')+' onclick="miniAct(\'k'+i+'\')">'+(s.matched.includes(i)?'✓ ':'')+miniEsc(rows[i].meaning)+'</button>').join('')+'</div></div>'
 }else{
  const info=miniDetective(c);board='<div id="mini-reading-art"></div><p class="mini-case-question">'+miniEsc(info.v.prompt)+'</p><div class="mini-audio-controls"><button onclick="miniReadDetective83(\'question\')">🔊 질문 듣기</button><button onclick="miniReadDetective83(\'clues\')">🔊 단서 듣기</button></div><p>'+(s.stage===0?'1. '+miniEsc(c.cluePrompt||'답을 알려 주는 문장을 먼저 골라요.'):'2. 찾은 단서를 바탕으로 답을 골라요.')+'</p><div class="clue-grid">'+info.lines.map((line,i)=>'<button data-clue="'+i+'" '+(s.stage!==0?'disabled':'')+' class="'+(s.clue===i?'clue-chosen':'')+'" onclick="miniAct(\'c'+i+'\')">'+(s.clue===i?'✅ ':'')+miniEsc(line)+'</button>').join('')+'</div>'+(s.stage>0?'<div class="answer-choices">'+info.opts.map((a,i)=>'<button data-answer="'+i+'" '+(complete?'disabled':'')+' onclick="miniAct(\'a'+i+'\')">'+miniEsc(a)+'</button>').join('')+'</div>':'')+(complete?'<p>'+miniEsc(info.v.ex)+'</p>':'')+'<p class="muted">사실 지문 출처: '+miniEsc(info.r.source)+'</p>'
 }
 const initial=id==='maze'?'빛나는 옆 칸을 눌러 이동해요.':id==='pairs'?(s.selected===null?'먼저 영어 카드를 선택해요.':'짝이 되는 우리말 카드를 골라요.'):(s.stage===0?'질문을 읽고 근거를 찾아요.':'찾은 근거로 답을 골라요.');
 $('app').innerHTML='<section id="mini-game-board" data-mini-kind="'+id+'"><div class="mini-top102"><button onclick="miniGameMenu(\''+id+'\')">'+(complete?'← 미션 목록':'잠시 쉬기')+'</button></div><h2>'+def.icon+' '+miniEsc(c.name||c.title)+'</h2>'+miniProgress83(id,s)+'<p id="mini-status" role="status" aria-live="polite" class="mini-status" data-kind="'+(complete?'success':kind)+'">'+miniEsc(complete?'🎉 미션 완료! '+message:message||initial)+'</p>'+board+(complete?'<div class="mini-finish83" aria-hidden="true">'+explorerPortrait(profileCharacter(activeProfile),profileAccessory(activeProfile),true,profileBackground(activeProfile),'celebrate')+'<span>🎉</span></div><button onclick="openMiniGame(\''+id+'\',\''+c.id+'\')">다시 도전</button>':'')+'</section>';

 if(id==='detective')$('mini-reading-art').innerHTML=questionArt({q:miniDetective(c).v.prompt,contentId:c.topic},'문해력')
}
function miniListen(i){if(miniScreen?.id!=='pairs'||!$('mini-game-board')||parentMode)return;const c=miniCase('pairs',miniScreen.mission),r=c&&miniPairRows(c)[i];if(r)speak(r.phrase,'en-US')}
function miniGameSummary(s){return miniGameDefinitions.map(g=>({id:g.id,name:g.name,icon:g.icon,completed:gameProgress(s,g.id).length,total:g.missions.length}))}

// v0.38 original vector illustrations: kept in code so offline sprite states and
// map construction change together. The six identity indices and old reward IDs are unchanged.
const explorerNames=['새싹','토끼','여우','부엉이','고양이','곰','숲 탐험가','별빛 탐험가','과학 탐험가','책별 탐험가','판다','펭귄','사자','강아지','레서판다','고슴도치','꼬마 공룡','귤빛 펭귄','정원 탐험가','지도 탐험가','보라빛 탐험가','바람 탐험가',"바다 수달","초록길 탐험가","알파카","주황 숲친구","눈표범","코알라","바다 돌고래","황금 드래곤","숲길 친구","햇살 탐험가","꽃길 탐험가","우주 과학자"];
const explorerAccessories=['기본','탐험 모자','별 배지','목도리','동그란 안경','꽃 머리띠','음악 헤드폰','우주 헬멧','탐험 가방','무지개 리본','항해 모자','보석 왕관','나비 머리핀','뜨개 모자','빨간 선글라스','민트 나비넥타이','노란 비옷 모자','가죽 책가방',"민트 베레모","복숭아 리본핀","해바라기 화관","깃털 숲모자","별 안경","비행 모자","눈꽃 귀마개","별 마법 모자","루비 베레모","파랑 나비넥타이","하늘 헤드폰","나침반 가방"];
const explorerBackgrounds=['기본 배경','푸른 숲','별빛 밤','바닷가','벚꽃 정원','도서관','우주 여행','눈꽃 마을','한옥 꽃마당','바다 항구','단풍 숲','별 관측소','향긋한 빵집','정글 폭포','공룡 박물관','산속 눈집',"꽃밭 산책로","햇살 책쉼터","라벤더 언덕","산호초 바닷속","반딧불 초원","작은 기차역","한옥 시장길","대나무 숲","사막 오아시스","하늘 섬","과학 공방","오로라 숲"];
const explorerPets132=['펫 없이 탐험','포근 토끼','골든 강아지','구름 고양이','꼬마 고슴도치','노래 새','사막 여우','아기 알파카','초록 거북','눈꽃 부엉이','장난꾸러기 수달'];
// v0.95: original painted atlas art. All catalog indices are unchanged.
// SVG viewports crop the atlases without duplicating raster payloads; each
// equipped item's placement is relative to the measured character face.
const explorerArt95={"characters":{"size":[1254,1254],"cells":[[73,26,172,281],[391,6,158,303],[652,16,227,292],[989,54,213,254],[46,321,213,299],[363,324,209,296],[676,319,198,301],[957,320,269,300],[54,630,201,305],[345,638,238,297],[670,644,220,290],[982,657,224,276],[38,946,229,300],[341,956,256,286]]},"accessories":{"size":[1293,1216],"cells":[[40,30,386,327],[476,24,344,327],[856,31,413,339],[26,484,408,177],[443,402,404,283],[867,381,399,351],[11,754,428,414],[451,763,384,410],[853,796,422,358]]},"backgrounds":{"size":[1774,887],"cells":[[0,0,444,444],[444,0,443,444],[887,0,443,444],[1330,0,444,444],[0,444,444,443],[444,444,443,443],[887,444,443,443],[1330,444,444,443]]},"menus":{"size":[1448,1086],"cells":[[0,0,362,362],[362,0,362,362],[724,0,362,362],[1086,0,362,362],[0,362,362,362],[362,362,362,362],[724,362,362,362],[1086,362,362,362],[0,724,362,362],[362,724,362,362],[724,724,362,362],[1086,724,362,362]]},"actors":[[40.2,24.0,77.12,126.0,89.94,33.18,114.68,"#e9d59a"],[46.52,24.0,65.7,126.0,79.91,25.55,103.9,"#f6e9ca"],[22.61,24.0,97.95,126.0,73.91,29.76,98.26,"#e6a461"],[25.06,24.0,105.66,126.0,62.53,32.97,93.01,"#f1e5cf"],[30.69,24.0,89.76,126.0,71.57,31.71,94.82,"#eabd85"],[35.95,24.0,88.97,126.0,59.57,33.63,85.72,"#be8c57"],[37.52,24.0,82.88,126.0,65.27,28.35,85.74,"#f2c59a"],[20.04,24.0,112.98,126.0,62.88,29.49,91.32,"#c18a56"],[34.96,24.0,83.04,126.0,49.7,27.97,74.57,"#e8b885"],[26.86,24.0,100.97,126.0,60.83,25.54,86.9,"#f1c29e"],[33.3,24.0,95.59,126.0,62.93,32.69,86.35,"#554a41"],[27.39,24.0,102.26,126.0,58.97,30.91,84.73,"#f1e7ce"],[28.54,24.0,96.18,126.0,60.14,29.49,82.26,"#e9b86b"],[23.61,24.0,112.78,126.0,48.66,29.28,79.6,"#e9d0a0"]]};
// v0.97 collection is appended; original atlas coordinates and item IDs stay fixed.
Object.assign(explorerArt95,{"characters97":{"size":[1774,887],"cells":[[46,18,329,409],[514,19,310,407],[948,20,302,407],[1407,39,293,389],[55,455,328,422],[516,455,300,422],[921,462,366,415],[1413,456,270,421]]},"accessories97":{"size":[1774,887],"cells":[[17,74,415,297],[464,68,403,284],[900,100,410,344],[1355,10,387,412],[16,562,412,188],[474,549,380,210],[906,444,395,429],[1363,460,391,404]]},"backgrounds97":{"size":[1774,887],"cells":[[0,0,444,444],[444,0,443,444],[887,0,443,444],[1330,0,444,444],[0,444,444,443],[444,444,443,443],[887,444,443,443],[1330,444,444,443]]}});
explorerArt95.actors.push(...[[20.08,24,101.35,126,64.51,28.65,90.85,"#f2d0a5"],[30.62,24,95.97,126,67.19,30.65,94.28,"#f1d6af"],[20.41,24,93.49,126,63.32,36.84,90.56,"#c3bd74"],[31.74,24,94.9,126,61.25,39.52,90.4,"#f7e5ca"],[27.45,24,97.93,126,67.0,26.27,88.79,"#f2c39a"],[32.82,24,89.57,126,67.44,25.68,89.39,"#efc094"],[21.71,24,111.12,126,65.6,26.72,90.19,"#d4a579"],[38.1,24,80.81,126,66.5,24.54,86.55,"#f2c399"]]);
// v0.132: original storybook reward collection, append-only IDs and exact atlas cells.
Object.assign(explorerArt95,{"characters132":{"size":[1448,1086],"cells":[[86,16,219,334],[410,10,265,346],[799,4,211,350],[1118,5,254,349],[35,373,270,334],[385,383,318,322],[774,379,257,326],[1119,371,294,331],[78,727,216,357],[419,729,257,356],[767,732,277,352],[1154,724,228,360]]},"accessories132":{"size":[1448,1086],"cells":[[19,74,327,223],[385,115,317,163],[734,97,335,190],[1097,67,336,235],[14,457,338,155],[391,385,305,306],[739,391,326,284],[1097,383,337,301],[15,780,337,233],[387,802,314,207],[746,753,308,288],[1110,757,312,292]]},"backgrounds132":{"size":[1448,1086],"cells":[[0,0,362,362],[362,0,362,362],[724,0,362,362],[1086,0,362,362],[0,362,362,362],[362,362,362,362],[724,362,362,362],[1086,362,362,362],[0,724,362,362],[362,724,362,362],[724,724,362,362],[1086,724,362,362]]},"pets132":{"size":[1774,887],"cells":[[20,60,335,345],[355,42,344,359],[730,30,312,375],[1080,48,311,353],[1421,54,322,350],[27,459,317,391],[376,465,305,383],[711,518,330,313],[1085,477,296,365],[1424,486,330,365]]}});
explorerArt95.actors.push(...[[38.4,24,82.62,126,50.74,31.56,82.91,"#eec4a0"],[30.1,24,96.5,126,61.37,22.85,84.81,"#eec4a0"],[38.08,24,75.96,126,63.1,21.43,85.11,"#eec4a0"],[26.5,24,91.7,126,62.86,22.07,83.77,"#eec4a0"],[22.19,24,101.86,126,61.73,34.6,87.83,"#eec4a0"],[14.71,24,124.43,126,64.89,34.63,97.0,"#eec4a0"],[21.6,24,99.33,126,49.77,40.42,84.59,"#eec4a0"],[24.58,24,111.92,126,65.28,31.23,92.23,"#eec4a0"],[38.82,24,76.24,126,63.83,25.55,89.95,"#eec4a0"],[32.98,24,90.96,126,63.23,28.47,88.29,"#eec4a0"],[26.28,24,99.15,126,60.87,30.52,86.21,"#eec4a0"],[36.79,24,79.8,126,62.85,24.21,88.76,"#eec4a0"]]);
// New illustrated reward-only collection. One compressed sprite atlas (<1 MB).
explorerNames.push('황금 너구리 탐험가','푸른 작업복 탐험가','꽃 정원 탐험가','눈숲 토끼');
explorerAccessories.push('초록 잎 모자','비행 고글','금빛 별 리본','보랏빛 꽃 왕관');
explorerBackgrounds.push('별빛 기차역','벚꽃 돌다리','햇살 식물원','은하 관측소');
explorerPets132.push('도토리 햄스터','눈송이 물범','햇살 병아리','보라 꼬마 드래곤');
explorerArt95['reward-atlas139']={size:[1254,1254],cells:[[28,16,247,332],[378,8,189,340],[667,15,225,334],[1000,2,202,347],[23,392,271,183],[328,402,297,175],[665,393,245,204],[957,399,290,176],[4,633,307,304],[318,633,306,304],[632,634,305,303],[941,634,310,302],[40,966,235,283],[316,988,309,252],[659,972,245,269],[944,951,295,296]]};
explorerArt95.actors.push([33.13,24,93.74,126,65.7,24.5,84.5,'#e9c8a2'],[44.98,24,70.04,126,62.5,20.1,79.6,'#eec4a0'],[37.56,24,84.88,126,61.7,21.9,80.8,'#eec4a0'],[43.32,24,73.36,126,67.6,21.1,86.1,'#f0e2cc']);
const explorerAtlasBoundary139={characters:[34,0],accessories:[29,4],backgrounds:[28,8],pets:[10,12]};
const explorerAtlasBoundary132={characters:22,accessories:17,backgrounds:16,pets:0};
const explorerAtlasBoundary97={characters:14,accessories:9,backgrounds:8};
function explorerAtlas97(sheet,index){const next=explorerAtlasBoundary139[sheet];if(next&&index>=next[0])return {sheet:'reward-atlas139',index:next[1]+index-next[0],folder:'art139'};const fresh=explorerAtlasBoundary132[sheet];if(fresh!==undefined&&index>=fresh)return {sheet:sheet+"132",index:index-fresh,folder:"art132"};const boundary=explorerAtlasBoundary97[sheet];if(boundary!==undefined&&index>=boundary)return {sheet:sheet+"97",index:index-boundary,folder:"art97"};return {sheet,index,folder:"art95"}}
function explorerCell97(sheet,index){const p=explorerAtlas97(sheet,index);return explorerArt95[p.sheet]?.cells[p.index]}
function explorerSprite95(sheet,index,x,y,w,h,cls=''){
 const mapped=explorerAtlas97(sheet,index),spec=explorerArt95[mapped.sheet],c=spec?.cells[mapped.index];if(!c)return '';
 const n=v=>Math.round(v*10000)/10000,[aw,ah]=spec.size,sx=w/c[2],sy=h/c[3],left=c[0]/aw*100,top=c[1]/ah*100,right=(1-(c[0]+c[2])/aw)*100,bottom=(1-(c[1]+c[3])/ah)*100;
 // A fill-box clip is local to the scaled atlas image, avoiding duplicate
 // clip identifiers or nested SVG elements in every costume preview.
 return '<image class="art95-sprite '+cls+'" data-art-sheet="'+sheet+'" data-art-index="'+index+'" x="'+n(x-c[0]*sx)+'" y="'+n(y-c[1]*sy)+'" width="'+n(aw*sx)+'" height="'+n(ah*sy)+'" href="assets/'+mapped.folder+'/'+mapped.sheet+'.webp" preserveAspectRatio="none" style="clip-path:inset('+[top,right,bottom,left].map(v=>n(v)+'%').join(' ')+') fill-box" aria-hidden="true"/>'
}
function explorerItemArt95(kind,index){
 if((kind==='accessory'||kind==='pet')&&index===0)return '<svg class="explorer-portrait art95-item" viewBox="0 0 160 160" aria-hidden="true"><rect x="4" y="4" width="152" height="152" rx="28" fill="#efe8d6"/><path d="M56 83l17 18 32-37" fill="none" stroke="#58775d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const sheet=kind==='background'?'backgrounds':kind==='pet'?'pets':'accessories',i=kind==='background'?index:index-1,c=explorerCell97(sheet,i),w=kind==='background'?152:116,h=kind==='background'?152:w*c[3]/c[2],fit=Math.min(1,120/h);
 return '<svg class="explorer-portrait art95-item" viewBox="0 0 160 160" aria-hidden="true"><rect x="4" y="4" width="152" height="152" rx="28" fill="#efe8d6"/>'+explorerSprite95(sheet,i,kind==='background'?4:(160-w*fit)/2,kind==='background'?4:(160-h*fit)/2,kind==='background'?152:w*fit,kind==='background'?152:h*fit)+'</svg>'
}
function explorerAccessoryArt95(i,a){
 if(!a)return {back:'',front:''};
 const [x,y,w,h,eye,sep,neck]=explorerArt95.actors[i],c=explorerCell97('accessories',a-1),ratio=c[3]/c[2],min=(n,l,u)=>Math.max(l,Math.min(u,n));
 let ww,hh,xx,yy,back=false;
 switch(a){
  case 1:ww=Math.min(sep*2.55,(eye-13)/ratio);hh=ww*ratio*([0,1].includes(i)?.65:[2,4].includes(i)?.80:1);xx=80-ww/2;yy=eye-hh-7;break;
  case 2:ww=18;hh=ww*ratio;xx=93;yy=Math.min(neck+14,122);break;
  case 3:ww=sep*1.77;hh=ww*ratio;xx=80-ww/2+5;yy=neck-10;break;
  case 4:ww=sep/0.49;hh=ww*ratio;xx=80-ww/2;yy=eye-hh/2;break;
  case 5:ww=sep*2.65;hh=ww*ratio;xx=80-ww/2;yy=eye-hh*.83;break;
  case 6:ww=Math.min(130,sep*3.85);hh=Math.min(ww*ratio,eye*1.25);xx=80-ww/2;yy=eye-hh*.70;break;
  case 7:ww=Math.max(78,sep*3.05);hh=ww*ratio;xx=80-ww/2;yy=eye-hh*.51;break;
  case 8:ww=49;hh=ww*ratio;xx=88;yy=neck+3;back=true;break;
  case 9:ww=38;hh=ww*ratio;xx=78+sep*.40;yy=eye-hh+2;break;
  case 10:ww=Math.min(sep*2.8,(eye-7)/ratio);hh=ww*ratio;xx=80-ww/2;yy=eye-hh-6;break;
  case 11:ww=Math.min(sep*2.2,(eye-9)/ratio);hh=ww*ratio;xx=80-ww/2;yy=eye-hh-9;break;
  case 12:ww=32;hh=ww*ratio;xx=80+sep*.65;yy=eye-hh-2;break;
  case 13:ww=Math.min(sep*2.45,(eye-8)/ratio);hh=ww*ratio;xx=80-ww/2;yy=eye-hh-6;break;
  case 14:ww=sep/.50;hh=ww*ratio;xx=80-ww/2;yy=eye-hh/2;break;
  case 15:ww=29;hh=ww*ratio;xx=80-ww/2;yy=neck-3;break;
  case 16:ww=Math.min(125,sep*3.5);hh=Math.min(125,ww*ratio);xx=80-ww/2;yy=eye-hh*.55;back=true;break;
  case 17:ww=44;hh=ww*ratio;xx=85;yy=neck+15;break;
  case 18:ww=sep*2.6;hh=ww*ratio;xx=80-ww/2;yy=eye-hh-4;break;
  case 19:ww=34;hh=ww*ratio;xx=80+sep*.52;yy=eye-hh-3;break;
  case 20:ww=sep*2.65;hh=ww*ratio;xx=80-ww/2;yy=eye-hh-4;break;
  case 21:ww=sep*3.05;hh=ww*ratio;xx=80-ww/2;yy=eye-hh-2;break;
  case 22:ww=sep/.49;hh=ww*ratio;xx=80-ww/2;yy=eye-hh/2;break;
  case 23:ww=sep*2.85;hh=ww*ratio;xx=80-ww/2;yy=eye-hh*.78;break;
  case 24:ww=sep*2.95;hh=ww*ratio;xx=80-ww/2;yy=eye-hh*.55;break;
  case 25:ww=Math.min(110,sep*3.3);hh=Math.min(eye+6,ww*ratio);xx=80-ww/2;yy=eye-hh-3;break;
  case 26:ww=sep*2.7;hh=ww*ratio;xx=80-ww/2;yy=eye-hh-4;break;
  case 27:ww=40;hh=ww*ratio;xx=80-ww/2;yy=neck-5;break;
  case 28:ww=sep*2.8;hh=ww*ratio;xx=80-ww/2;yy=eye-hh*.53;break;
  case 29:ww=43;hh=ww*ratio;xx=83;yy=neck+12;break;
  case 30:ww=Math.min(105,sep*3.0);hh=ww*ratio;xx=80-ww/2;yy=eye-hh-2;break;
  case 31:ww=sep*2.7;hh=ww*ratio;xx=80-ww/2;yy=eye-hh*.53;break;
  case 32:ww=38;hh=ww*ratio;xx=80-ww/2;yy=neck-2;break;
  case 33:ww=Math.min(108,sep*3.2);hh=ww*ratio;xx=80-ww/2;yy=eye-hh*.9;break;
  default:return {back:'',front:''};
 }
 xx=min(xx,5,155-ww);yy=min(yy,5,153-hh);
 const art=explorerSprite95('accessories',a-1,xx,yy,ww,hh,'art95-wear');
 if(a===16)return {back:art,front:''};
 return back?{back:art,front:'<path d="M'+(80+sep*.45)+' '+(neck+6)+' q4 12 7 23" stroke="#805e31" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".82"/>'}:{back:'',front:art}
}
function explorerPortrait(index,accessory=0,decorative=true,background=0,motion='static',pet=0){
 const i=Number.isInteger(index)&&index>=0&&index<explorerNames.length?index:0,a=Number.isInteger(accessory)&&accessory>=0&&accessory<explorerAccessories.length?accessory:0,b=Number.isInteger(background)&&background>=0&&background<explorerBackgrounds.length?background:0;
 const [x,y,w,h,eye,sep,neck,color]=explorerArt95.actors[i],wear=explorerAccessoryArt95(i,a),moving=motion==='idle'?' explorer-live':motion==='celebrate'?' explorer-cheering':'';
 // The blink is a brief painted-face lid overlay, separated from the
 // character and equipment. Reduced-motion preference still disables it.
 const lids=(i>=22?[]:[80-sep/2,80+sep/2]).map(cx=>'<ellipse cx="'+cx+'" cy="'+eye+'" rx="'+(sep*.205)+'" ry="'+(sep*.237)+'" fill="'+color+'"/><path d="M'+(cx-sep*.17)+' '+(eye+1)+' q'+(sep*.17)+' '+(sep*.17)+' '+(sep*.34)+' 0" fill="none" stroke="#5a4438" stroke-width="1.8" stroke-linecap="round"/>').join('');
 const pi=Number.isInteger(pet)&&pet>0&&pet<explorerPets132.length?pet:0,pc=pi?explorerCell97('pets',pi-1):null,petScale=pc?Math.min(51/pc[2],53/pc[3]):0,petArt=pc?explorerSprite95('pets',pi-1,155-pc[2]*petScale,149-pc[3]*petScale,pc[2]*petScale,pc[3]*petScale,'explorer-pet132'):'';
 return '<svg class="explorer-portrait art95-portrait'+moving+'" data-explorer="'+i+'" data-accessory="'+a+'" data-background="'+b+'" data-pet="'+pi+'" viewBox="0 0 160 160" '+(decorative?'aria-hidden="true"':'role="img" aria-label="'+explorerNames[i]+' · '+explorerAccessories[a]+' · '+explorerBackgrounds[b]+(pi?' · '+explorerPets132[pi]:'')+'"')+'>'+explorerSprite95('backgrounds',b,0,0,160,160,'art95-scene')+'<ellipse cx="80" cy="148" rx="42" ry="4" fill="#342f25" opacity=".23"/><g class="explorer-actor">'+wear.back+explorerSprite95('characters',i,x,y,w,h,'art95-character')+'<g class="explorer-eyes">'+lids+'</g>'+wear.front+'</g>'+petArt+'</svg>'
}
function villageBuildingShape(i){
 const outline='#435768',wall=['#ffe8b4','#ffe3cc','#dfebff','#efe0f5'][i],roof=['#d37a66','#ed9654','#5a9abe','#9f79bb'][i];
 const base='<ellipse cx="90" cy="116" rx="72" ry="10" fill="#425e51" opacity=".13"/>';
 const win=(x,y,w=20,h=25)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="#bfe4ee" stroke="'+outline+'" stroke-width="2"/><path d="M'+(x+w/2)+' '+(y+2)+' v'+(h-4)+' M'+(x+2)+' '+(y+h/2)+' h'+(w-4)+'" stroke="#fff" stroke-width="2"/>';
 const door='<rect x="78" y="83" width="24" height="32" rx="5" fill="#8fbbad" stroke="'+outline+'" stroke-width="2"/><circle cx="96" cy="99" r="2" fill="'+outline+'"/>';
 if(i===0)return base+'<rect x="24" y="50" width="132" height="65" rx="8" fill="'+wall+'" stroke="'+outline+'" stroke-width="2"/><path d="M15 54 L90 12 L165 54Z" fill="'+roof+'" stroke="'+outline+'" stroke-width="2" stroke-linejoin="round"/><circle cx="90" cy="42" r="9" fill="#fef2d6" stroke="'+outline+'" stroke-width="2"/>'+win(38,70)+win(122,70)+door+'<path d="M77 63 Q84 58 90 63 Q96 58 103 63 V77 Q96 72 90 77 Q84 72 77 77Z" fill="#fff" stroke="#667987" stroke-width="1.5"/>';
 if(i===1)return base+'<rect x="28" y="45" width="124" height="70" rx="7" fill="'+wall+'" stroke="'+outline+'" stroke-width="2"/><rect x="37" y="24" width="106" height="23" rx="8" fill="#e9af62" stroke="'+outline+'" stroke-width="2"/><path d="M77 38 h26 M80 33 h20" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M22 46 H158 L168 67 Q162 77 151 67 Q140 77 129 67 Q118 77 107 67 Q96 77 85 67 Q74 77 63 67 Q52 77 41 67 Q30 77 12 67Z" fill="'+roof+'" stroke="'+outline+'" stroke-width="2"/><path d="M49 47 L42 67 M82 47 L80 67 M118 47 L122 67" stroke="#fff1cf" stroke-width="12"/>'+win(39,81,31,24)+win(112,81,31,24)+door+'<rect x="18" y="105" width="15" height="8" rx="2" fill="#d9a96d"/><circle cx="23" cy="103" r="5" fill="#e56f5e"/><circle cx="30" cy="102" r="5" fill="#e5c35b"/>';
 if(i===2)return base+'<rect x="20" y="51" width="140" height="64" rx="8" fill="'+wall+'" stroke="'+outline+'" stroke-width="2"/><path d="M14 54 L49 26 H132 L166 54Z" fill="'+roof+'" stroke="'+outline+'" stroke-width="2"/><path d="M64 54 V28 L90 8 L116 28 V54Z" fill="#fff3d8" stroke="'+outline+'" stroke-width="2"/><circle cx="90" cy="35" r="10" fill="#fff" stroke="'+outline+'" stroke-width="2"/><path d="M90 29 V35 H96" fill="none" stroke="#567792" stroke-width="2" stroke-linecap="round"/><path d="M90 8 V-1 L112 5 L90 10" fill="#ea8d6d"/>'+win(31,70,23,26)+win(126,70,23,26)+door;
 return base+'<rect x="43" y="61" width="94" height="54" rx="7" fill="'+wall+'" stroke="'+outline+'" stroke-width="2"/><path d="M35 61 Q40 15 90 15 Q140 15 145 61Z" fill="'+roof+'" stroke="'+outline+'" stroke-width="2"/><path d="M90 17 Q108 35 111 61" stroke="#cbb4df" stroke-width="9" fill="none"/><path d="M71 60 L96 33 L110 46 L85 73Z" fill="#d7edf0" stroke="'+outline+'" stroke-width="2"/><ellipse cx="104" cy="40" rx="8" ry="11" transform="rotate(-43 104 40)" fill="#a7d4e4" stroke="'+outline+'" stroke-width="2"/>'+win(54,79,17,22)+win(109,79,17,22)+door+'<path d="M151 20 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" fill="#f6c65b"/>';
}
function villagePlot(i,built){
 const shape=built?villageBuildingShape(i):'<rect x="21" y="55" width="138" height="57" rx="13" fill="#e1e6d8" stroke="#77927f" stroke-width="2" stroke-dasharray="7 5"/><path d="M54 103 V75 M45 85 L54 75 L63 85" fill="none" stroke="#92aa95" stroke-width="2.5" stroke-linecap="round"/><path d="M96 85 H126 M111 70 V100" stroke="#8da493" stroke-width="5" stroke-linecap="round"/>';
 return '<g data-building="'+i+'" data-built="'+built+'">'+shape+'</g>'
}
function villageBuildingArt(i,built){return '<svg class="building-art" viewBox="0 0 180 128" aria-hidden="true">'+villagePlot(i,built)+'</svg>'}
function villageSummary(s){
 const owned=(s.buildings||[]).filter(i=>Number.isInteger(i)&&buildings[i]),spent=owned.reduce((n,i)=>n+buildings[i][1],0);
 return {owned,spent,available:Math.max(0,s.stars-spent)}
}
function villageMap(s){
 const {owned}=villageSummary(s),labels=buildings.map(([name],i)=>name+' '+(owned.includes(i)?'완공':'빈 터')),spots=[[73,60],[487,60],[73,260],[487,260]];
 const trees=[[26,122],[242,49],[279,150],[720,75],[739,300],[29,320],[250,388],[475,402],[713,205],[403,33]];
 const tree=(x,y)=>'<g transform="translate('+x+' '+y+')"><ellipse cy="15" rx="18" ry="6" fill="#52745a" opacity=".16"/><path d="M0 17V-8" stroke="#98704c" stroke-width="5" stroke-linecap="round"/><circle cx="-7" cy="-8" r="13" fill="#86bf7e"/><circle cx="8" cy="-9" r="14" fill="#66ac77"/><circle cy="-17" r="14" fill="#9ccb84"/></g>';
 return '<svg class="village-map" viewBox="0 0 760 430" role="img" aria-label="탐험 마을 '+owned.length+'개 완공. '+labels.join(', ')+'"><rect width="760" height="430" rx="30" fill="#e3f2d5"/><path d="M0 65 Q100 28 220 44 T450 32 T760 45 V0 H0Z" fill="#c4e6b2"/><path d="M0 388 Q112 338 228 390 T459 392 T760 365 V430 H0Z" fill="#c6e4b2"/><path d="M350 -14 Q300 80 372 152 Q428 220 358 296 Q318 344 404 446" fill="none" stroke="#acdce6" stroke-width="80" stroke-linecap="round"/><path d="M350 -14 Q300 80 372 152 Q428 220 358 296 Q318 344 404 446" fill="none" stroke="#d0ecf0" stroke-width="5" stroke-dasharray="12 20"/><path d="M160 135 V332 M575 135 V332 M160 214 H575" stroke="#fff2d3" stroke-width="25" fill="none" stroke-linecap="round"/><rect x="326" y="197" width="112" height="34" rx="9" fill="#c8a579" stroke="#9b754f" stroke-width="2"/><path d="M336 198 V230 M350 198 V230 M364 198 V230 M378 198 V230 M392 198 V230 M406 198 V230 M420 198 V230" stroke="#f0d8b3" stroke-width="3"/>'+trees.map(([x,y])=>tree(x,y)).join('')+spots.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><rect x="-9" y="-12" width="198" height="164" rx="22" fill="#f8f3d9" stroke="#c2d6ae" stroke-width="2"/>'+villagePlot(i,owned.includes(i))+'<rect x="26" y="119" width="128" height="26" rx="13" fill="'+(owned.includes(i)?'#d2eed8':'#eeefdf')+'"/><text x="90" y="137" font-family="system-ui,sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="#324d47">'+buildings[i][0]+'</text></g>').join('')+'<circle cx="381" cy="214" r="15" fill="#ffe4a0" stroke="#c59b44" stroke-width="2"/><path d="M381 204 L384 210 L391 211 L386 216 L387 223 L381 220 L375 223 L376 216 L371 211 L378 210Z" fill="#fff7dc"/></svg>'
}
function companionIndex(s){return Number.isInteger(s.avatar)&&s.avatar>=0&&s.avatar<avatars.length?s.avatar:0}
function explorerBadge(icon,earned){return '<div class="explorer-badge '+(earned?'earned':'unearned')+'" aria-hidden="true"><span>'+icon+'</span></div>'}

// v0.61: deterministic cosmetics and earned-only learning rewards.
// Keep legacy identity fields 0..5 and 0..3; optional versioned selections
// are forward-compatible with old backups and old installed clients.
const explorerBackgroundPalette=['#e5f2df','#d2efcd','#283761','#c4e8f6','#f9dce7','#f6e5c7','#42416c','#dceffa'];
function explorerBackgroundArt(b){
 switch(b){
 case 1:return '<path d="M5 112 L5 82 L24 45 L43 82 H32 L47 112 M115 112 L127 76 L118 76 L135 41 L153 76 L144 76 L156 112Z" fill="#75ac7a" opacity=".85"/><path d="M5 128 Q40 105 80 127 Q120 106 155 128 V154 H5Z" fill="#98c98d"/>';
 case 2:return '<circle cx="118" cy="32" r="18" fill="#fff2b4"/><circle cx="125" cy="26" r="16" fill="#283761"/><g fill="#fdf4d7"><circle cx="19" cy="50" r="2.5"/><circle cx="52" cy="17" r="2"/><circle cx="144" cy="70" r="2.5"/><circle cx="28" cy="95" r="2"/></g><path d="M5 128 Q46 106 80 129 Q111 106 155 127 V152 H5Z" fill="#516390"/>';
 case 3:return '<circle cx="120" cy="33" r="16" fill="#ffe48a"/><path d="M5 108 Q34 97 62 108 T114 108 T155 107 V146 H5Z" fill="#79c9e4"/><path d="M5 130 Q42 118 80 129 T155 130 V152 H5Z" fill="#ffdfac"/><path d="M9 116 Q22 110 35 116 M125 117 Q138 110 151 117" fill="none" stroke="#fff" stroke-width="3"/>';
 case 4:return '<path d="M10 114 Q24 72 10 28 M150 114 Q135 74 152 27" stroke="#9d725a" stroke-width="5" fill="none"/>'+[14,29,130,146].map((x,i)=>'<circle cx="'+x+'" cy="'+(29+(i%2)*17)+'" r="17" fill="#eab1c5"/><circle cx="'+x+'" cy="'+(65+(i%2)*10)+'" r="6" fill="#f8f1c1"/>').join('')+'<path d="M5 135 Q80 113 155 135 V152 H5Z" fill="#f5cfda"/>';
 case 5:return '<g stroke="#ac835c" stroke-width="3" fill="#fff0d2"><rect x="8" y="18" width="33" height="109" rx="3"/><rect x="119" y="18" width="33" height="109" rx="3"/><path d="M8 54 H41 M8 91 H41 M119 54 H152 M119 91 H152"/></g><g fill="#ac83ba"><rect x="11" y="25" width="7" height="24"/><rect x="26" y="62" width="8" height="24"/><rect x="122" y="25" width="8" height="24"/><rect x="137" y="64" width="8" height="22"/></g>';
 case 6:return '<circle cx="128" cy="29" r="17" fill="#e6a5aa"/><ellipse cx="128" cy="29" rx="26" ry="7" fill="none" stroke="#f4cc91" stroke-width="3" transform="rotate(-22 128 29)"/><g fill="#fff4cf"><circle cx="20" cy="27" r="3"/><circle cx="30" cy="93" r="2.5"/><circle cx="141" cy="99" r="2.5"/><circle cx="50" cy="12" r="2"/></g><path d="M5 139 Q80 107 155 139 V152 H5Z" fill="#8884b5"/>';
 case 7:return '<path d="M5 130 L34 57 L60 101 L87 52 L122 104 L150 64 L156 133Z" fill="#a9c2df"/><path d="M5 135 Q80 112 155 135 V152 H5Z" fill="#fbfdff"/><g fill="#fff"><circle cx="17" cy="41" r="4"/><circle cx="141" cy="36" r="4"/><circle cx="48" cy="20" r="3"/><circle cx="130" cy="81" r="3"/></g>';
 default:return ''
 }
}
const explorerPrices={
 character:[0,0,0,0,0,0,0,0,8,12,6,8,14,10,0,0,0,0,0,0,0,0],
 accessory:[0,0,0,0,4,5,8,15,9,7,0,0,0,0,0,0,0,0],
 background:[0,0,5,6,8,10,15,9,0,0,0,0,0,0,0,0]
};
const explorerLevels={
 character:[1,1,1,1,1,1,1,1,2,3,1,2,4,2,3,4,5,6,7,8,10,12],
 accessory:[1,1,1,1,1,1,2,4,2,2,3,8,4,5,6,7,9,12],
 background:[1,1,1,1,2,2,4,3,3,4,5,6,7,8,10,12]
};
// Separate, append-only 132 collection. Existing purchase ledger and 97
// earned-only fields remain valid on upgrades and older client backups.
const explorerNewBoundary132={character:22,accessory:18,background:16,pet:0};
explorerPrices.character.push(0,0,0,0,0,0,0,6,8,10,12,16);
explorerPrices.accessory.push(0,0,0,0,0,0,0,3,4,5,6,8);
explorerPrices.background.push(0,0,0,0,0,0,0,6,8,10,13,16);
explorerLevels.character.push(1,1,2,3,5,7,9,2,3,4,5,6);
explorerLevels.accessory.push(1,1,2,3,4,5,6,1,2,3,4,5);
explorerLevels.background.push(1,1,3,4,6,8,10,2,3,4,5,6);
explorerPrices.pet=Array(11).fill(0);
explorerLevels.pet=[1,2,3,4,5,6,8,10,12,15,18];
for(const kind of ['character','accessory','background','pet'])explorerPrices[kind].push(0,0,0,0);
explorerLevels.character.push(9,12,15,18);explorerLevels.accessory.push(7,10,12,15);explorerLevels.background.push(8,10,15,18);explorerLevels.pet.push(12,15,20,24);
const explorerNewBoundary139={character:34,accessory:30,background:28,pet:11};
const explorerLevelGate95={'character:3':2,'character:5':2,'character:6':2,'character:7':3,'accessory:1':2,'accessory:2':2,'accessory:3':3,'background:1':2};
function explorerItem(kind,i){
 const names={character:explorerNames,accessory:explorerAccessories,background:explorerBackgrounds,pet:explorerPets132};
 if(!Object.hasOwn(names,kind)||!Number.isInteger(i)||i<0||i>=names[kind].length)return null;
 return {id:kind+':'+i,kind,index:i,name:names[kind][i],price:explorerPrices[kind][i],level:explorerLevelGate95[kind+':'+i]||explorerLevels[kind][i]}
}
function explorerItemById(id){
 if(typeof id!=='string'||!/^(character|accessory|background|pet):(?:0|[1-9][0-9]*)$/.test(id))return null;
 const [kind,n]=id.split(':');return explorerItem(kind,Number(n))
}
function explorerOwned(s,item){return !!item&&(item.price===0||Array.isArray(s?.explorerStyle?.owned)&&s.explorerStyle.owned.includes(item.id))}
function legacyEquipped95(s,item){
 if(!s||!item)return false;return s.explorerStyle?.[item.kind]===item.index||(item.kind==='character'&&s.profileCharacter===item.index)||(item.kind==='accessory'&&s.profileAccessory===item.index)
}
const explorerNewBoundary97={character:14,accessory:10,background:8};
function explorerNewItem97(item){return !!item&&item.index>=explorerNewBoundary97[item.kind]&&item.index<explorerNewBoundary132[item.kind]}
function explorerNewItem139(item){return !!item&&Object.hasOwn(explorerNewBoundary139,item.kind)&&item.index>=explorerNewBoundary139[item.kind]}
function explorerNewItem132(item){return !!item&&Object.hasOwn(explorerNewBoundary132,item.kind)&&item.index>=explorerNewBoundary132[item.kind]&&!explorerNewItem139(item)}
function explorerBaseToken132(s,kind){return kind==='pet'?'[null,null,null]':JSON.stringify([...JSON.parse(explorerBaseToken97(s,kind)),explorerActive97(s,kind)??null])}
function explorerActive132(s,kind){const e=s?.explorerStyle?.extra132?.active?.[kind],item=e&&explorerItem(kind,e.index);return explorerNewItem132(item)&&s.explorerStyle.extra132.earned.includes(item.id)&&e.base===explorerBaseToken132(s,kind)?e.index:null}
function validExplorerExtra132(e){
 if(e===undefined)return true;
 if(!e||e.version!==1||!Array.isArray(e.earned)||e.earned.length>47||new Set(e.earned).size!==e.earned.length||e.earned.some(id=>!explorerNewItem132(explorerItemById(id)))||!e.active||typeof e.active!=='object'||Array.isArray(e.active))return false;
 return Object.entries(e.active).every(([k,v])=>Object.hasOwn(explorerNewBoundary132,k)&&v&&explorerNewItem132(explorerItem(k,v.index))&&e.earned.includes(k+':'+v.index)&&typeof v.base==='string'&&v.base.length<=64&&/^\[(?:null|[0-9]+),(?:null|[0-9]+),(?:null|[0-9]+)\]$/.test(v.base))
}
function explorerBaseToken139(s,kind){return JSON.stringify([...JSON.parse(explorerBaseToken132(s,kind)),explorerActive132(s,kind)??null])}
function explorerActive139(s,kind){const e=s?.explorerStyle?.extra139?.active?.[kind],item=e&&explorerItem(kind,e.index);return explorerNewItem139(item)&&s.explorerStyle.extra139.earned.includes(item.id)&&e.base===explorerBaseToken139(s,kind)?e.index:null}
function validExplorerExtra139(e){if(e===undefined)return true;if(!e||e.version!==1||!Array.isArray(e.earned)||e.earned.length>16||new Set(e.earned).size!==e.earned.length||e.earned.some(id=>!explorerNewItem139(explorerItemById(id)))||!e.active||typeof e.active!=='object'||Array.isArray(e.active))return false;return Object.entries(e.active).every(([k,v])=>Object.hasOwn(explorerNewBoundary139,k)&&v&&explorerNewItem139(explorerItem(k,v.index))&&e.earned.includes(k+':'+v.index)&&typeof v.base==='string'&&v.base.length<=80&&/^\[(?:null|[0-9]+),(?:null|[0-9]+),(?:null|[0-9]+),(?:null|[0-9]+)\]$/.test(v.base))}
function explorerNickname132(p){return typeof p?.explorerName132==='string'?p.explorerName132:''}

function explorerBaseToken97(s,kind){return JSON.stringify([s?.explorerStyle?.[kind]??null,kind==='character'?s?.profileCharacter??null:kind==='accessory'?s?.profileAccessory??null:null])}
function explorerActive97(s,kind){const e=s?.explorerStyle?.extra97?.active?.[kind],item=e&&explorerItem(kind,e.index);return explorerNewItem97(item)&&s.explorerStyle.extra97.earned.includes(item.id)&&e.base===explorerBaseToken97(s,kind)?e.index:null}
function validExplorerExtra97(e){
 if(e===undefined)return true;
 if(!e||e.version!==1||!Array.isArray(e.earned)||e.earned.length>24||new Set(e.earned).size!==e.earned.length||e.earned.some(id=>!explorerNewItem97(explorerItemById(id)))||!e.active||typeof e.active!=='object'||Array.isArray(e.active))return false;
 return Object.entries(e.active).every(([k,v])=>Object.hasOwn(explorerNewBoundary97,k)&&v&&explorerNewItem97(explorerItem(k,v.index))&&e.earned.includes(k+':'+v.index)&&typeof v.base==='string'&&v.base.length<=64&&/^\[(?:null|[0-9]+),(?:null|[0-9]+)\]$/.test(v.base))
}
function explorerUnlocked95(s,item,level=null){
 if(!item)return false;
 if(explorerNewItem139(item))return !!s?.explorerStyle?.extra139?.earned?.includes(item.id);
 if(explorerNewItem132(item))return !!s?.explorerStyle?.extra132?.earned?.includes(item.id)||(item.price===0&&(level??explorerRewardSummary(s).level)>=item.level);
 if(explorerNewItem97(item))return !!s?.explorerStyle?.extra97?.earned?.includes(item.id)||(level??explorerRewardSummary(s).level)>=item.level;
 if(item.price>0)return explorerOwned(s,item);
 if(!explorerLevelGate95[item.id]||legacyEquipped95(s,item)||s.explorerStyle?.freeEarned95?.includes(item.id))return true;
 return (level??explorerRewardSummary(s).level)>=explorerLevelGate95[item.id]
}
// Pacing candidate: keep the existing XP, coin ledger, item IDs and prices.
// Previously equipped/purchased/earned items remain available. A fixed release
// date must be set once at deployment; history before then retains the old
// free-item eligibility. No new mutable permission or reward balance.
const explorerRewardRevision139='2026-12-31'; // candidate: preserve eligibility through 12/30; pin on actual release
function explorerMilestone139(item){
 if(!item||item.level<=1)return item?.price>0?2:0;
 const days={2:2,3:4,4:7,5:10,6:14,7:18,8:21,9:28,10:35,12:45,15:60,18:90,20:110,24:150};
 return days[item.level]??Math.max(1,item.level*4)
}
function explorerOldReward139(s){
 const before=explorerRewardRevision139;
 return explorerRewardSummary({...s,records:Object.fromEntries(Object.entries(s?.records||{}).filter(([d])=>d<before)),history:(s?.history||[]).filter(e=>e.day<before),preschoolDays:(s?.preschoolDays||[]).filter(d=>d<before)})
}
function explorerEligibility139(s,item,g=explorerRewardSummary(s),old=null){
 if(!item)return {unlocked:false,canBuy:false,required:0,days:0,remaining:0};
 const required=explorerMilestone139(item),days=g.learningDays??explorerRewardSummary(s).learningDays;
 const oldLevel=item.price===0?(old?.level??g.legacyLevel139??explorerOldReward139(s).level):0;
 const oldEligible=item.price===0&&oldLevel>=item.level&&explorerUnlocked95(s,item,oldLevel);
 const earned=item.price>0?explorerUnlocked95(s,item):item.level===1||legacyEquipped95(s,item)||s?.explorerStyle?.freeEarned95?.includes(item.id)||s?.explorerStyle?.extra97?.earned?.includes(item.id)||s?.explorerStyle?.extra132?.earned?.includes(item.id)||s?.explorerStyle?.extra139?.earned?.includes(item.id)||oldEligible;
 const gate=g.level>=item.level&&days>=required;
 return {unlocked:!!(earned||item.price===0&&gate),canBuy:!earned&&item.price>0&&gate&&g.coins>=item.price,required,days,remaining:Math.max(0,required-days),gate}
}
function validExplorerStyle(s){
 if(s===undefined||s===null)return true;
 if(!s||s.version!==1||!validExplorerExtra97(s.extra97)||!validExplorerExtra132(s.extra132)||!validExplorerExtra139(s.extra139)||s.freeEarned95!==undefined&&(!Array.isArray(s.freeEarned95)||new Set(s.freeEarned95).size!==s.freeEarned95.length||s.freeEarned95.some(id=>!Object.hasOwn(explorerLevelGate95,id)))||!Array.isArray(s.owned)||s.owned.length>32||new Set(s.owned).size!==s.owned.length||s.owned.some(id=>!explorerItemById(id)||explorerItemById(id).price===0||explorerNewItem132(explorerItemById(id))||explorerNewItem139(explorerItemById(id))))return false;
 for(const kind of ['character','accessory','background'])if(s[kind]!=null){
  const item=explorerItem(kind,s[kind]);if(!item||explorerNewItem97(item)||explorerNewItem132(item)||explorerNewItem139(item)||!explorerOwned({explorerStyle:s},item))return false;
  if(kind==='character'&&s[kind]<6||kind==='accessory'&&s[kind]<4)return false;
 }
 return true
}
function explorerDailyReward(p){
 let attempts=0,subjectsDone=0,planned=0;
 if(Array.isArray(p?.targets)&&p.targets.length===3)for(let k=0;k<3;k++){
  const subject=['문해력','수학','영어'][k],target=p.targets[k];if(!Number.isInteger(target)||target<=0||target>60)continue;
  planned+=target;let count=0,complete=0;for(let i=0;i<target;i++){const a=p.answers?.[subject+':'+i];if(typeof a?.first==='boolean'){count++;if(a.hintPending!=='daily')complete++}}
  attempts+=count;if(complete===target)subjectsDone++;
 }
 const daysDone=planned>0&&attempts===planned&&subjectsDone===p.targets.filter(n=>n>0).length?1:0;
 return {attempts,subjectsDone,daysDone,xp:2*attempts+8*subjectsDone+10*daysDone,earned:Math.floor(attempts/5)+2*subjectsDone+3*daysDone}
}
function explorerRewardSummary(s){
 let attempts=0,subjectsDone=0,daysDone=0,dailyCoins=0;const learningDays=new Set();
 for(const [d,p] of Object.entries(s?.records||{})){const r=explorerDailyReward(p);attempts+=r.attempts;subjectsDone+=r.subjectsDone;daysDone+=r.daysDone;dailyCoins+=r.earned;if(r.daysDone&&/^\d{4}-\d{2}-\d{2}$/.test(d))learningDays.add(d)}
 const review=new Set(),practice=new Map();
 for(const e of s?.history||[]){
  if(!e||typeof e.day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(e.day))continue;
  if(e.mode==='review'&&e.ok===true&&typeof s.records?.[e.assigned]?.answers?.[e.reviewKey]?.first==='boolean')review.add(e.assigned+':'+e.reviewKey);
  if(e.mode==='practice'&&e.practiceRetry!==true&&e.practiceHintPending!==true&&['문해력','수학','영어'].includes(e.subject)&&typeof e.practiceSession==='string'&&Number.isInteger(e.practiceIndex)&&e.practiceIndex>=0&&e.practiceIndex<5){
   const key=e.subject+':'+e.practiceSession,old=practice.get(key)||{indices:new Set(),last:e.day,subject:e.subject};
   if(!old.indices.has(e.practiceIndex)){old.indices.add(e.practiceIndex);if(e.day>old.last)old.last=e.day}practice.set(key,old)
  }
 }
 const practiceDays=new Set();for(const x of practice.values())if(x.indices.size===5){practiceDays.add(x.last+':'+x.subject);learningDays.add(x.last)}
 const preDays=new Set((s?.preschoolDays||[]).filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)));for(const d of preDays)learningDays.add(d);const preschool=preDays.size;
 const xp=2*attempts+8*subjectsDone+10*daysDone+3*review.size+5*practiceDays.size+15*preschool;
 const earned=dailyCoins+Math.floor(review.size/5)+practiceDays.size+3*preschool;
 const owned=[...new Set([...(s?.explorerStyle?.owned||[]),...(s?.explorerStyle?.extra132?.earned||[]).filter(id=>explorerNewItem132(explorerItemById(id)))])],spent=owned.reduce((n,id)=>n+(explorerItemById(id)?.price||0),0);
 return {xp,level:1+Math.floor(xp/60),progress:xp%60,next:60-xp%60,earned,spent,coins:Math.max(0,earned-spent),attempts,subjectsDone,daysDone,reviews:review.size,practice:practiceDays.size,preschool,shortfall:Math.max(0,spent-earned),learningDays:learningDays.size}
}

// v0.83: original decorative vector scenes; no external images, new game
// records, reward types, or network calls. Each station is a distinct place.
const playgroundArtIds95=['market','travel','maze','pairs','detective','number','shape','korean','english','pattern','life','piano'];
function playgroundScene83(id){
 const i=playgroundArtIds95.indexOf(id==='words'?'korean':id==='englishwords'?'english':id),c=explorerArt95.menus.cells[i<0?10:i];
 // Keep whole human-readable scene instead of stretching it into a banner.
 return '<svg class="playground-scene art95-cover" viewBox="0 0 160 130" aria-hidden="true" focusable="false">'+explorerSprite95('menus',i<0?10:i,0,-15,160,160)+(id==='words'?'<g transform="translate(89 87)"><rect x="0" y="0" width="30" height="32" rx="5" fill="#f9edcc" stroke="#7a5d32"/><text x="15" y="22" text-anchor="middle" font-size="19" font-weight="700" fill="#355744">말</text><rect x="31" y="0" width="30" height="32" rx="5" fill="#dce9d4" stroke="#53734d"/><text x="46" y="22" text-anchor="middle" font-size="19" font-weight="700" fill="#355744">뜻</text></g>':id==='englishwords'?'<g transform="translate(88 86)"><rect width="30" height="32" rx="5" fill="#f9edcc" stroke="#7a5d32"/><text x="15" y="22" text-anchor="middle" font-size="19" font-weight="700" fill="#355744">A</text><rect x="31" width="30" height="32" rx="5" fill="#dce9d4" stroke="#53734d"/><text x="46" y="22" text-anchor="middle" font-size="19" font-weight="700" fill="#355744">B</text></g>':'')+'</svg>'
}

function playgroundStation83(x,s,g){
 if(x.id==='englishwords'){const available=englishPuzzleCases121(s,g,today()),progress=gameProgress(s,'englishwords');return {count:available.filter(c=>progress.includes(c.id)).length,total:available.length,pending:available.filter(c=>{const d=englishPuzzleDraft121(c);return d?.selected.length>0&&!d.solved}).length}}
 if(x.id==='words'){const available=wordPuzzleCases119(g,s),progress=gameProgress(s,'words');return {count:available.filter(c=>progress.includes(c.id)).length,total:available.length,pending:available.filter(c=>{const d=wordPuzzleDraft119(c);return d?.selected.length>0&&!d.solved}).length}}
 const fresh=miniGameDefinitions.some(m=>m.id===x.id),available=fresh?miniCasesForGrade(x.id,g):x.missions.map(id=>({id})),progress=gameProgress(s,x.id);
 // Prior-grade unfinished missions remain resumable, but do not inflate
 // the current-grade denominator; progress is a read-only projection.
 const pending=fresh?Object.values(s.miniGameSessions?.[x.id]||{}).filter(v=>validMiniSession(x.id,v)&&!miniFinished(x.id,v)):[];
 const count=available.filter(c=>progress.includes(c.id)).length,total=available.length;
 return {count,total,pending:pending.length}
}
function playgroundRecommendation83(s,g){
 for(const x of miniGameDefinitions){const pending=Object.values(s.miniGameSessions?.[x.id]||{}).find(v=>validMiniSession(x.id,v)&&!miniFinished(x.id,v));if(pending){const c=miniCase(x.id,pending.mission);return {id:x.id,mission:c.id,title:c.name||c.title,station:x.name,resume:true}}}
 for(const x of miniGameDefinitions){const done=gameProgress(s,x.id),c=miniCasesForGrade(x.id,g).find(c=>!done.includes(c.id));if(c)return {id:x.id,mission:c.id,title:c.name||c.title,station:x.name,resume:false}}
 return null
}
function playgroundFeature83(s,g){
 const r=playgroundRecommendation83(s,g);if(!r)return '<article class="playground-feature"><div><strong>마음에 드는 탐험을 다시 즐겨요!</strong><p>별을 더 모으지 않아도 즐길 수 있어요.</p></div></article>';
 return '<article class="playground-feature">'+playgroundScene83(r.id)+'<div><span class="playground-tag">'+(r.resume?'이어서 탐험':'다음 탐험 추천')+'</span><h3>'+miniEsc(r.title)+'</h3><p>'+miniEsc(r.station)+' · '+(r.resume?'저장된 미션에서 다시 만나요.':'원하는 미션은 자유롭게 골라도 좋아요.')+'</p><button id="playground-feature-start" onclick="openMiniGame(\''+r.id+'\',\''+r.mission+'\')">'+(r.resume?'이어서 탐험하기':'이 탐험 해보기')+'</button></div></article>'
}
function miniProgress83(id,s){
 const c=miniCase(id,s?.mission);if(!c)return '';
 const done=id==='pairs'?s.matched.length:id==='detective'?s.stage:miniFinished(id,s)?1:0,total=id==='pairs'?4:id==='detective'?2:1;
 const labels=id==='pairs'?['첫째 짝','둘째 짝','셋째 짝','넷째 짝']:id==='detective'?['근거 찾기','답 고르기']:['보물 상자'];
 return '<div class="mini-stage-track" aria-label="미션 진행 '+done+'/'+total+'">'+labels.map((label,i)=>'<span class="'+(i<done?'stage-earned':i===done?'stage-now':'')+'">'+(i<done?'✓ ':'')+miniEsc(label)+'</span>').join('')+'</div>'
}
function mazeTap83(pos){
 if(miniScreen?.id!=='maze'||parentMode)return;
 const s=state.miniGameSessions?.maze?.[miniScreen.mission],c=miniCase('maze',s?.mission);if(!c||!validMiniSession('maze',s)||miniFinished('maze',s))return;
 const dir=['up','down','left','right'].find(x=>miniMazeNeighbor(c,s.path.at(-1),x)===pos);if(dir)miniAct(dir)
}
function miniReadDetective83(part){
 if(miniScreen?.id!=='detective'||!$('mini-game-board')||parentMode)return;
 const c=miniCase('detective',miniScreen.mission);if(!c)return;const info=miniDetective(c);
 if(part==='question')return speak(info.v.prompt);
 if(part==='clues')return speak(info.lines.join(' '))
}
if(typeof document.addEventListener==='function')document.addEventListener('keydown',e=>{
 const dir={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];
 if(!dir||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.repeat||miniScreen?.id!=='maze'||parentMode||!$('mini-game-board')||['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName))return;
 e.preventDefault();miniAct(dir)
});

// A virtual instrument, not a recorded song. Basic pitch exercises use isolated notes.
// Two full octaves (C4–C6). Keep legacy indices 0–12, including C5 at 12.
const pianoKeys85=[
 ['도','C4',261.626],['도♯','C♯4',277.183],['레','D4',293.665],['레♯','D♯4',311.127],['미','E4',329.628],['파','F4',349.228],['파♯','F♯4',369.994],['솔','G4',391.995],['솔♯','G♯4',415.305],['라','A4',440],['라♯','A♯4',466.164],['시','B4',493.883],['높은 도','C5',523.251],
 ['높은 도♯','C♯5',554.365],['높은 레','D5',587.330],['높은 레♯','D♯5',622.254],['높은 미','E5',659.255],['높은 파','F5',698.456],['높은 파♯','F♯5',739.989],['높은 솔','G5',783.991],['높은 솔♯','G♯5',830.609],['높은 라','A5',880],['높은 라♯','A♯5',932.328],['높은 시','B5',987.767],['더 높은 도','C6',1046.502]
];
const pianoExercises85=[[0,2,4],[7,4,2,0],[0,4,7,12],[12,11,9,7],[0,2,4,2,0,4,2,0],[4,5,7,5,4,2,4,0],[0,4,2,7,5,2,4,0],[7,9,11,12,9,7,5,4]];
const pianoTitles145=['첫 세 음','솔에서 도까지','높은 도를 찾아요','높은 곳에서 내려와요','새싹의 발걸음','작은 바람','소풍 가는 길','별빛 계단'];let pianoAudio85=null,pianoPlaying85=[],pianoExercise85=-1,pianoStep85=0;const pianoHeld86=new Map();
function pianoStop85(){for(const id of [...pianoHeld86.keys()])pianoRelease86(id);for(const o of pianoPlaying85)try{o.stop()}catch{}pianoPlaying85=[]}
function pianoRelease86(id){const h=pianoHeld86.get(id);if(!h)return;pianoHeld86.delete(id);clearTimeout(h.timer);try{const t=h.a.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setTargetAtTime(.001,t,Math.max(.018,(h.release??.14)/4));h.o.stop(t+Math.max(.10,h.release??.2))}catch{}if(![...pianoHeld86.values()].some(x=>x.i===h.i)){const el=typeof document!=='undefined'&&document.querySelector?.('[data-piano-key="'+h.i+'"]');el?.classList.remove('piano-pressed85')}}
// v0.149: local synthesized instrument colors; a voice uses one oscillator and
// one envelope. No audio downloads, new records, rewards or remote calls.
const pianoInstruments149=Object.freeze({
 piano:{label:'피아노',wave:'triangle',harmonics:[1,.32,.20,.09,.045],attack:.012,decay:.17,sustain:.28,release:.12,peak:.075},
 electric:{label:'전자피아노',wave:'sine',harmonics:[1,.10,.40,.08,.12],attack:.014,decay:.22,sustain:.34,release:.16,peak:.07},
 organ:{label:'오르간',wave:'sine',harmonics:[1,.60,.42,.26,.12],attack:.035,decay:.10,sustain:.82,release:.08,peak:.065},
 guitar:{label:'기타',wave:'triangle',harmonics:[1,.52,.29,.14,.07],attack:.006,decay:.11,sustain:.12,release:.10,peak:.070},
 xylophone:{label:'실로폰',wave:'sine',harmonics:[1,.05,.20,.33,.04],attack:.004,decay:.07,sustain:.035,release:.07,peak:.075},
 marimba:{label:'마림바',wave:'sine',harmonics:[1,.02,.08,.19,.02],attack:.007,decay:.16,sustain:.08,release:.10,peak:.075},
 bells:{label:'뮤직벨',wave:'sine',harmonics:[1,.08,.35,.42,.20,.16],attack:.005,decay:.26,sustain:.14,release:.18,peak:.060},
 flute:{label:'플루트',wave:'sine',harmonics:[1,.09,.10,.025],attack:.08,decay:.14,sustain:.75,release:.12,peak:.070},
 synth:{label:'신시사이저',wave:'sawtooth',harmonics:[1,.50,.33,.25,.20,.16,.12],attack:.023,decay:.16,sustain:.55,release:.14,peak:.055},
 strings:{label:'현악기',wave:'triangle',harmonics:[1,.43,.31,.17,.12,.08],attack:.11,decay:.17,sustain:.66,release:.18,peak:.060}
});
let pianoInstrument149='piano',pianoWaveContext149=null;const pianoWaves149=new Map();
function pianoVoice149(a,o,id){
 const preset=pianoInstruments149[id];
 o.type=preset.wave;
 if(typeof a.createPeriodicWave==='function'&&typeof o.setPeriodicWave==='function'){
  if(pianoWaveContext149!==a){pianoWaveContext149=a;pianoWaves149.clear()}
  if(!pianoWaves149.has(id))pianoWaves149.set(id,a.createPeriodicWave(new Float32Array(preset.harmonics.length+1),new Float32Array([0,...preset.harmonics])));
  o.setPeriodicWave(pianoWaves149.get(id));
 }
 return preset;
}
function pianoSelectInstrument149(id){
 if(!Object.hasOwn(pianoInstruments149,id)||!$('piano-instrument149')||parentMode||id===pianoInstrument149)return;
 pianoStop85();pianoInstrument149=id;$('piano-instrument149').value=id;
 if($('piano-feedback85'))$('piano-feedback85').textContent=pianoInstruments149[id].label+' 음색 · '+(pianoExercise85<0?'원하는 건반을 눌러요.':'현재 악보에서 계속 연주해요.');
}
function pianoTone85(i,when=0,pointerId=null){
 if(!Number.isInteger(i)||!pianoKeys85[i])return false;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('audio');
  if(!pianoAudio85||pianoAudio85.state==='closed')pianoAudio85=new C();
  const a=pianoAudio85;if(a.state==='suspended')a.resume().catch(()=>{});
  if(pointerId!==null&&pianoHeld86.has(pointerId))pianoRelease86(pointerId);
  if(pianoPlaying85.length>=16){const oldest=pianoPlaying85[0],held=[...pianoHeld86].find(([,v])=>v.o===oldest);if(held)pianoRelease86(held[0]);try{oldest.stop()}catch{}pianoPlaying85=pianoPlaying85.filter(o=>o!==oldest)}
  const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain(),p=pianoVoice149(a,o,pianoInstrument149),sustain=Math.max(.001,p.peak*p.sustain);
  o.frequency.value=pianoKeys85[i][2];g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(p.peak,t+p.attack);g.gain.exponentialRampToValueAtTime(sustain,t+p.attack+p.decay);
  if(pointerId===null)g.gain.exponentialRampToValueAtTime(.001,t+.43);else g.gain.exponentialRampToValueAtTime(Math.max(.001,sustain*.8),t+4.8);
  o.connect(g);g.connect(a.destination);pianoPlaying85.push(o);o.onended=()=>{pianoPlaying85=pianoPlaying85.filter(x=>x!==o);o.disconnect();g.disconnect()};
  o.start(t);if(pointerId===null)o.stop(t+.45);else{const timer=setTimeout(()=>pianoRelease86(pointerId),5000);pianoHeld86.set(pointerId,{i,o,g,a,timer,release:p.release})}return true;
 }catch{return false}
}
function pianoPointerDown86(e,i){if(e.pointerType==='mouse'&&e.button!==0)return;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}pianoPress85(i,e.pointerId)}
function pianoPointerUp86(e){pianoRelease86(e.pointerId)}
let pianoOctaves139=2;
function pianoVisibleKeys139(){return pianoOctaves139===1?13:25}
function pianoKeyMarkup86(){
 const keys=pianoKeys85.slice(0,pianoVisibleKeys139()),white=keys.map((k,i)=>k[1].includes('♯')?null:i).filter(i=>i!==null),black=keys.map((k,i)=>k[1].includes('♯')?i:null).filter(i=>i!==null);
 const button=(i,pos)=>{const [label,note]=pianoKeys85[i],short=label.replace(/^더 높은 |^높은 /,'');return '<button type="button" class="piano-key85 '+(note.includes('♯')?'piano-black85':'piano-white85')+'" style="--piano-pos:'+pos+'" data-piano-key="'+i+'" onpointerdown="pianoPointerDown86(event,'+i+')" onpointerup="pianoPointerUp86(event)" onpointercancel="pianoPointerUp86(event)" onlostpointercapture="pianoPointerUp86(event)" onclick="if(event.detail===0)pianoPress85('+i+')" aria-label="'+label+' '+note+'"><span>'+short+'<small>'+note.replace('♯','')+'</small></span></button>'};
 return white.map((i,j)=>button(i,j+1)).join('')+black.map(i=>button(i,(white.filter(w=>w<i).length/white.length*100)+'%')).join('')
}
let pianoView96=null;
function pianoLayoutStatus96(view=pianoView96){
 if(!view||pianoView96!==view||!view.section.isConnected)return;
 const portrait=window.matchMedia('(orientation: portrait)').matches, status=$('piano-orientation96'),retry=$('piano-wide96');
 if(status)status.textContent=pianoOctaves139===1?'1옥타브 · 13건반':portrait?(view.pending?'가로 화면 전환 중…':'2옥타브 · 25건반. 가로로 돌리면 모든 건반이 보여요. 세로에서는 음역 이동을 눌러요.'):'2옥타브 · 25건반';
 if(retry)retry.textContent=document.fullscreenElement===view.section?'가로 모드 다시 시도':'가로 전체화면';
}
async function pianoEnterOrientation96(section){
 if(!section||!section.isConnected)return;
 let view=pianoView96;
 if(!view||view.section!==section){view={section,pending:false,locked:false,full:false};pianoView96=view}
 if(view.pending)return;view.pending=true;pianoLayoutStatus96(view);
 try{
  if(!document.fullscreenElement&&typeof section.requestFullscreen==='function'){
   try{await section.requestFullscreen();view.full=document.fullscreenElement===section}catch{}
  }
  if(pianoView96!==view||!section.isConnected){if(document.fullscreenElement===section)try{await document.exitFullscreen()}catch{}return}
  if(typeof screen.orientation?.lock==='function'){
   try{await screen.orientation.lock('landscape');if(pianoView96===view&&section.isConnected)view.locked=true;else if(!pianoView96)screen.orientation.unlock?.()}catch{}
  }
 }finally{view.pending=false;if(pianoView96===view)pianoLayoutStatus96(view)}
}
function pianoLeave96(){
 const view=pianoView96;if(!view)return;pianoView96=null;
 if(view.locked)try{screen.orientation.unlock?.()}catch{}
 if(document.fullscreenElement===view.section)try{document.exitFullscreen().catch(()=>{})}catch{}
}
function pianoViewport96(){
 const view=pianoView96;if(!view)return;
 if(view.full&&document.fullscreenElement!==view.section){view.full=false;if(view.locked)try{screen.orientation.unlock?.()}catch{}view.locked=false}
 pianoLayoutStatus96(view);
}
function pianoSetOctaves139(n){
 const view=pianoView96,board=$('piano-keyboard139');
 if(!view||!view.section.isConnected||!board||![1,2].includes(n)||pianoOctaves139===n)return;
 pianoStop85();pianoOctaves139=n;view.section.dataset.octaves=String(n);
 board.innerHTML=pianoKeyMarkup86();const scroll=$('piano-scroll96');if(scroll)scroll.scrollLeft=0;
 for(const v of [1,2])$('piano-octave-'+v+'-139')?.setAttribute('aria-pressed',String(v===n));
 pianoLayoutStatus96(view);pianoSheet145();
}
function pianoRange96(high){const sc=$('piano-scroll96');if(sc)sc.scrollTo({left:high?sc.scrollWidth-sc.clientWidth:0,behavior:'auto'})}
if(typeof window!=='undefined'&&typeof window.addEventListener==='function'){
 window.addEventListener('resize',()=>pianoLayoutStatus96());
 window.addEventListener('pagehide',()=>{pianoStop85();pianoLeave96()});
 document.addEventListener('fullscreenchange',pianoViewport96);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pianoStop85()});
}
function pianoSheet145(){
 const panel=$('piano-sheet144'),select=$('piano-song144');if(!panel)return;
 if(pianoExercise85<0){panel.hidden=true;if(select)select.value='';document.querySelectorAll?.('.piano-next144').forEach(e=>e.classList.remove('piano-next144'));return;}
 const row=pianoExercises85[pianoExercise85];panel.hidden=false;if(select)select.value=String(pianoExercise85);
 const width=480,steps={0:0,2:1,4:2,5:3,7:4,9:5,11:6,12:7},notes=row.map((n,i)=>{const x=56+i*(width-82)/Math.max(1,row.length-1),y=76-steps[n]*6,active=i===pianoStep85,done=i<pianoStep85;return '<g class="'+(active?'piano-current144':done?'piano-done144':'')+'">'+(n===0?'<line x1="'+(x-13)+'" x2="'+(x+13)+'" y1="76" y2="76"/>':'')+'<ellipse cx="'+x+'" cy="'+y+'" rx="7" ry="4.8" transform="rotate(-17 '+x+' '+y+')"/><path d="M'+(x+6)+' '+y+'v-24"/><text x="'+x+'" y="96" text-anchor="middle">'+pianoKeys85[n][0].replace('높은 ','↑')+'</text></g>'}).join('');
 panel.innerHTML='<div class="piano-sheet-head144"><strong>'+pianoTitles145[pianoExercise85]+'</strong><span>'+Math.min(pianoStep85,row.length)+' / '+row.length+'</span></div><svg viewBox="0 0 480 102" role="img" aria-label="'+row.map(n=>pianoKeys85[n][0]).join(' ')+'"><g class="piano-staff144">'+[16,28,40,52,64].map(y=>'<line x1="8" x2="472" y1="'+y+'" y2="'+y+'"/>').join('')+'</g><text x="13" y="59" class="piano-clef144">𝄞</text>'+notes+'</svg>';
 document.querySelectorAll?.('.piano-next144').forEach(e=>e.classList.remove('piano-next144'));if(pianoStep85<row.length)document.querySelector('[data-piano-key="'+row[pianoStep85]+'"]')?.classList.add('piano-next144');
}
function pianoSelect145(value){if(value===''){pianoFree85();return}const v=Number(value);if(!Number.isInteger(v)||v<0||v>=pianoExercises85.length)return;pianoStop85();pianoExercise85=v;pianoStep85=0;syncPianoMode129();pianoSheet145();$('piano-feedback85').textContent='첫 음: '+pianoKeys85[pianoExercises85[v][0]][0]+' · 천천히 따라 쳐요.';}
function pianoCard85(){return '<article class="game-card piano-card85"><div class="piano-card-art" aria-hidden="true"><svg class="art95-cover" viewBox="0 0 160 130">'+explorerSprite95('menus',11,0,-15,160,160)+'</svg></div><h3>🎹 피아노 놀이터</h3><p>건반을 누르고 높은 소리와 낮은 소리를 비교해요.</p><button onclick="pianoScreen85()">피아노 치기</button></article>'}
function pianoScreen85(){
 if(parentMode||holdLearning())return;stopVoice();draftReset();current=null;preschoolSession=null;miniScreen=null;markMainMenu('child-game');placeAppForIntro(false);pianoExercise85=-1;pianoStep85=0;
 $('app').innerHTML='<section class="piano-screen85" id="piano-view96" data-octaves="'+pianoOctaves139+'"><div class="piano-toolbar96"><h2>피아노 놀이터</h2><button type="button" id="piano-wide96" onclick="pianoEnterOrientation96(this.closest(&quot;section&quot;))">가로 전체화면</button><button type="button" onclick="appHome139()">홈</button><button type="button" onclick="navigate(gameHub)">놀이터로</button></div><div class="piano-octave-row139"><div class="piano-octave-controls139" role="group" aria-label="건반 음역"><button type="button" id="piano-octave-1-139" aria-pressed="'+(pianoOctaves139===1)+'" onclick="pianoSetOctaves139(1)">1옥타브</button><button type="button" id="piano-octave-2-139" aria-pressed="'+(pianoOctaves139===2)+'" onclick="pianoSetOctaves139(2)">2옥타브</button></div><p id="piano-orientation96" role="status"></p><div class="piano-song-row144"><label for="piano-song144">악보 선택</label><select id="piano-song144" onchange="pianoSelect145(this.value)"><option value="">자유 연주</option>'+pianoTitles145.map((title,i)=>'<option value="'+i+'">'+title+' ('+pianoExercises85[i].length+'음)</option>').join('')+'</select><label for="piano-instrument149">악기</label><select id="piano-instrument149" onchange="pianoSelectInstrument149(this.value)">'+Object.entries(pianoInstruments149).map(([id,p])=>'<option value="'+id+'" '+(id===pianoInstrument149?'selected':'')+'>'+p.label+'</option>').join('')+'</select></div></div><section id="piano-sheet144" class="piano-sheet144" aria-label="따라치기 악보" hidden></section><div class="piano-range96"><button type="button" onclick="pianoRange96(false)">← 낮은 음</button><button type="button" onclick="pianoRange96(true)">높은 음 →</button></div><div id="piano-scroll96" class="piano-scroll96"><div id="piano-keyboard139" class="piano-keyboard85">'+pianoKeyMarkup86()+'</div></div><p id="piano-feedback85" role="status">건반을 눌러 보세요.</p><div class="piano-controls96"><button type="button" id="piano-exercise129" aria-pressed="false" onclick="pianoExerciseStart85()">소리 순서 따라하기</button><button type="button" id="piano-demo129" disabled onclick="pianoDemo85()">다시 듣기</button><button type="button" id="piano-free129" aria-pressed="true" onclick="pianoFree85()">자유 연주</button></div><p class="piano-note96">점수와 보상 없이 즐기는 음악 놀이예요.</p></section>';
 const section=$('piano-view96');pianoView96={section,pending:false,locked:false,full:false};pianoLayoutStatus96();
 if(window.matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0)pianoEnterOrientation96(section);
 screenStart()
}
function syncPianoMode129(){const current=pianoExercise85>=0,ex=$('piano-exercise129'),free=$('piano-free129'),demo=$('piano-demo129');if(ex)ex.setAttribute?.('aria-pressed',String(current));if(free)free.setAttribute?.('aria-pressed',String(!current));if(demo)demo.disabled=!current;pianoSheet145()}
function pianoFree85(){pianoStop85();pianoExercise85=-1;pianoStep85=0;syncPianoMode129();if($('piano-feedback85'))$('piano-feedback85').textContent='자유 연주 · 원하는 건반을 눌러요.'}
function pianoPress85(i,pointerId=null){if(parentMode||!$('piano-feedback85')||!pianoKeys85[i]||i>=pianoVisibleKeys139())return;stopSpeechPlayback();const ok=pianoTone85(i,0,pointerId),el=document.querySelector('[data-piano-key="'+i+'"]');if(el){el.classList.add('piano-pressed85');if(pointerId===null||!ok||!pianoHeld86.has(pointerId))setTimeout(()=>el.classList.remove('piano-pressed85'),180)}if(!ok){$('piano-feedback85').textContent='소리를 낼 수 없어요. 기기 소리 설정을 확인해 주세요.';return}if(pianoExercise85<0){$('piano-feedback85').textContent=pianoKeys85[i][0]+' ♪';return}const row=pianoExercises85[pianoExercise85];if(pianoStep85>=row.length){pianoStep85=0;pianoSheet145()}if(row[pianoStep85]!==i){$('piano-feedback85').textContent='괜찮아요! '+pianoKeys85[row[pianoStep85]][0]+' 건반을 찾아요.';return}pianoStep85++;pianoSheet145();if(pianoStep85===row.length){$('piano-feedback85').textContent='잘했어요! 순서대로 연주했어요. 다시 누르면 처음부터 연주해요.';return}$('piano-feedback85').textContent=pianoStep85+'/'+row.length+' · 다음은 '+pianoKeys85[row[pianoStep85]][0]}
function pianoExerciseStart85(){pianoExercise85=(pianoExercise85+1)%pianoExercises85.length;pianoStep85=0;syncPianoMode129();pianoDemo85()}
function pianoDemo85(){if(! $('piano-feedback85')||pianoExercise85<0)return;pianoStop85();const row=pianoExercises85[pianoExercise85];pianoStep85=0;pianoSheet145();const ok=row.every((n,i)=>pianoTone85(n,i*.6));$('piano-feedback85').textContent=ok?'따라 쳐요: '+row.map(i=>pianoKeys85[i][0]).join(' → '):'소리 설정을 확인해 주세요.'}

// v0.119: Optional meaning-to-word game. The existing generic draft format
// and stable game reward IDs preserve compatibility with older releases.
// No new graded attempts, skill statistics, or miniGameSessions schema.
const wordPuzzleBasic119=[
 ['w1-1',1,'학교','학습 공간',['공','원']],['w1-2',1,'독서','책 읽는 시간',['학','생']],['w1-3',1,'일기','오늘의 기록',['달','력']],['w1-4',1,'휴식','몸과 마음 돌보기',['운','동']],['w1-5',1,'생물','주변의 생명',['식','꽃']],['w1-6',1,'가격','물건과 돈',['잔','돈']],
 ['w2-1',2,'전통','오래 이어진 생활',['현','대']],['w2-2',2,'점자','손끝으로 읽기',['문','손']],['w2-3',2,'꽃가루','식물의 성장',['나','무']],['w2-4',2,'응결','물의 변화',['증','발']],['w2-5',2,'나머지','수량의 관계',['합','계']],['w2-6',2,'보존','문화유산 지키기',['복','원']],
 ['w3-1',3,'자전축','우주와 지구',['공','회']],['w3-2',3,'산호초','바닷속 생물',['해','물']],['w3-3',3,'영양분','생물의 성장',['수','질']],['w3-4',3,'밀도','물체의 성질',['질','량']],['w3-5',3,'금속 활자','역사 속 기술',['목','판']],['w3-6',3,'식별','정보를 구분하기',['인','정']]
].map(([_,band,word,title,decoys])=>({band,word,title,decoys}));
// Stable word identity is derived from the actual Hangul spelling, not
// dictionary index or date; repeated learning never creates another reward.
function wordPuzzleHash119(s){return Array.from(String(s)).reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,7)}
const wordPuzzleId119=word=>'wp-'+Array.from(word.replace(/\s+/g,'')).map(x=>x.codePointAt(0).toString(16)).join('-');
const wordPuzzleEasy119=new Set('합계 차이 각각 나머지 가격 수도 수분 학교 학생 독서 서점 산림 등산 일기 일출 월요일 월말 인원 목재 목공 화재 화산 휴식 휴일 생물 생명 현금 예금 전통 꽃가루'.split(' '));
const wordPuzzleHard119=new Set('밀도 질량 부피 축척 자전축 위상 만조 간조 달팽이관 상감 전력 분해 영양분 마그마 태양전지 산호초'.split(' ').concat('금속 활자'));
const wordPuzzleBank119=glossaryEntries110().filter(r=>Array.from(r.word.replace(/\s+/g,'')).length>=2).map(r=>{
 const base=wordPuzzleBasic119.find(c=>c.word===r.word),letters=Array.from(r.word.replace(/\s+/g,''));
 const difficulty=wordPuzzleEasy119.has(r.word)?1:wordPuzzleHard119.has(r.word)?3:2;
 const extra=Array.from('학문빛물숲길책산별꽃돌날손눈잎봄금소나무집').filter((x,i,a)=>!letters.includes(x)&&a.indexOf(x)===i&&!base?.decoys.includes(x)).sort((a,b)=>wordPuzzleHash119(r.word+a)-wordPuzzleHash119(r.word+b));
 const decoys=[...(base?.decoys||[]),...extra].slice(0,difficulty+1);
 return {id:wordPuzzleId119(r.word),word:r.word,title:base?.title||r.category,band:base?.band||null,difficulty,decoys}
});
gameCatalog.push({id:'words',name:'낱말 퍼즐',description:'배운 내용의 뜻과 문장 단서로 낱말을 완성해요.',missions:wordPuzzleBank119.map(c=>c.id),open:'wordPuzzleMenu119()'});
function wordPuzzleLearned119(p,through=today()){
 const items=[];
 for(const [day,record] of Object.entries(p?.records||{}).filter(([d])=>d<=through).sort(([a],[b])=>b.localeCompare(a)).slice(0,30)){
  for(const [key,a] of Object.entries(record.answers||{})){
   const subject=key.split(':')[0],q=record.questions?.[key];
   if(!['문해력','수학'].includes(subject)||!q||!validQuestion(q)||a.hintPending==='daily'||a.hintPending==='review')continue;
   items.push({day,subject,wrong:a.first===false,expected:q.answer,prompt:q.q,text:q.q+' '+q.answer+' '+(q.ex||'')})
  }
 }
 const hist=(p?.history||[]).filter(e=>e.mode==='practice'&&e.day<=through&&['문해력','수학'].includes(e.subject)&&e.answerDetail?.prompt);
 const attemptKey=e=>typeof e.practiceSession==='string'&&Number.isInteger(e.practiceIndex)?e.practiceSession+':'+e.practiceIndex:null;
 const previouslyWrong=new Set(hist.filter(e=>!e.ok&&attemptKey(e)).map(attemptKey));
 for(const e of hist.slice(-80)){
  if(e.practiceHintPending&&!e.practiceHintRetry)continue;
  items.push({day:e.day,subject:e.subject,wrong:!e.ok||!!attemptKey(e)&&previouslyWrong.has(attemptKey(e)),expected:e.answerDetail.expected,prompt:e.answerDetail.prompt,text:e.answerDetail.prompt+' '+e.answerDetail.expected})
 }
 const matched=new Map(),done=new Set(gameProgress(p,'words')),normalize=x=>String(x).replace(/\s+/g,'');
 const searchable=wordPuzzleBank119;
 for(const item of items.sort((a,b)=>b.day.localeCompare(a.day)).slice(0,120)){
  const text=normalize(item.text),aliases=new Set();
  if(item.subject==='수학'){if(/모두|합계|총\s/.test(item.text))aliases.add('합계');if(/남은|나머지|남나요|남았|남겨/.test(item.text))aliases.add('나머지');if(/씩|각각/.test(item.text))aliases.add('각각');if(/몇.{1,12}더\s*(많|적|길|짧|읽)/.test(item.text))aliases.add('차이')}
  for(const c of searchable){
   const word=normalize(c.word);if(!text.includes(word)&&!aliases.has(c.word))continue;
   // Homographs must match the meaning of the actual dictionary entry.
   if(c.word==='수도'&&!/수도(?:꼭지|관|시설|에서)|수돗물/.test(text))continue;
   if(['이상','이하','초과','미만'].includes(c.word)&&item.subject!=='수학')continue;
   // Contextual terms can enrich the learned pool, but an incorrect
   // comprehension/calculation answer is not a spelling or vocabulary error.
   // Only the exact expected word of an actual word-focused item is marked wrong.
   const direct=normalize(item.expected||'')===word&&/낱말|단어|뜻|무엇이라고|무엇이라|무슨 말|한자어|어떤 말/.test(item.prompt||'');
   const wrong=!!item.wrong&&direct,old=matched.get(c.id);if(!old||wrong&&!old.wrong)matched.set(c.id,{...c,learned:true,wrong,day:item.day,subject:item.subject})
  }
 }
 return [...matched.values()].sort((a,b)=>Number(done.has(a.id))-Number(done.has(b.id))||Number(b.wrong)-Number(a.wrong)||b.day.localeCompare(a.day)||a.word.localeCompare(b.word,'ko')).slice(0,12)
}
function wordPuzzleLevel119(p,g){
 const done=gameProgress(p,'words').length;
 return {done,level:1+Math.floor(done/4),next:Math.min(4-done%4,wordPuzzleBank119.length-done),
  difficulty:Math.min(3,Math.max(Math.ceil(diagnosticGrade(g)/2),1+Math.floor(done/8)))}
}
function wordPuzzleCases119(g,p=state){
 const learned=wordPuzzleLearned119(p),done=new Set(gameProgress(p,'words')),level=wordPuzzleLevel119(p,g),band=Math.ceil(diagnosticGrade(g)/2);
 const known=learned.filter(c=>!done.has(c.id)).slice(0,4),knownIds=new Set(learned.map(c=>c.id));
 let fresh=wordPuzzleBank119.filter(c=>!done.has(c.id)&&!knownIds.has(c.id)&&c.difficulty<=level.difficulty);
 fresh.sort((a,b)=>Number(b.band===band)-Number(a.band===band)||b.difficulty-a.difficulty||a.id.localeCompare(b.id));
 const picked=[...known,...fresh.slice(0,known.length?Math.max(4,8-known.length):6).map(c=>({...c,discovery:true}))];
 // If new material is temporarily exhausted, still surface unmastered
 // learned words; completed words may be replayed voluntarily with no reward.
 const seen=new Set(picked.map(c=>c.id));
 if(picked.length<6)for(const c of learned){if(!seen.has(c.id)&&picked.length<6){picked.push(c);seen.add(c.id)}}
 if(picked.length<6)for(const c of wordPuzzleBank119.filter(c=>c.difficulty<=level.difficulty)){if(!seen.has(c.id)&&picked.length<6){picked.push({...c,discovery:!done.has(c.id)});seen.add(c.id)}}
 return picked
}
const wordPuzzleCase119=id=>wordPuzzleBank119.find(c=>c.id===id);
const wordPuzzleEntry119=c=>glossaryEntries110().find(r=>r.word===c?.word);
const wordPuzzleLetters119=c=>Array.from(c.word.replace(/\s+/g,''));
function wordPuzzleTiles119(c){
 const letters=wordPuzzleLetters119(c),arr=[...letters,...c.decoys].map((letter,i)=>({letter,i}));
 arr.sort((a,b)=>wordPuzzleHash119(c.id+':'+a.letter+':'+a.i)-wordPuzzleHash119(c.id+':'+b.letter+':'+b.i));
 if(arr.slice(0,letters.length).map(t=>t.letter).join('')===letters.join(''))arr.push(arr.shift());
 return arr.map(t=>t.letter)
}
function wordPuzzleAnswer119(c,selected){const tiles=wordPuzzleTiles119(c);return selected.map(i=>tiles[i]).join('')===wordPuzzleLetters119(c).join('')}
function wordPuzzleValid119(c,a){return !!c&&Array.isArray(a)&&a.length<=wordPuzzleLetters119(c).length&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<wordPuzzleTiles119(c).length)}
function wordPuzzleClue119(c){const r=wordPuzzleEntry119(c);if(!r)return null;const contains=r.example.includes(r.word),blank=r.word.replace(/[^\s]/g,'□');return {meaning:r.meaning,context:contains?r.example.replaceAll(r.word,blank):r.example,masked:contains}}
const wordPuzzleKey119=c=>'word-puzzle119:'+c.id;
function wordPuzzleDraft119(c){const d=readDraft(activeProfile,wordPuzzleKey119(c));if(!d)return null;
 try{const selected=JSON.parse(d.selected);if(!wordPuzzleValid119(c,selected))return null;return {selected,solved:d.solved==='1'&&wordPuzzleAnswer119(c,selected)&&gameProgress(state,'words').includes(c.id)}}catch{return null}
}
function wordPuzzleAvailable119(){
 const rows=wordPuzzleCases119(playgroundWordGrade128('words')),seen=new Set(rows.map(c=>c.id));
 const pending=wordPuzzleBank119.filter(c=>{if(seen.has(c.id))return false;const d=wordPuzzleDraft119(c);return d?.selected.length>0&&!d.solved});
 for(const c of pending)seen.add(c.id);
 const replay=gameProgress(state,'words').slice(-4).reverse().map(wordPuzzleCase119).filter(c=>c&&!seen.has(c.id));
 return [...pending,...rows,...replay.map(c=>({...c,replay:true}))]
}
let wordPuzzleRun119=null;
function wordPuzzleMenu119(){
 if(!playgroundAccess128('words'))return;
 stopVoice();draftReset();current=null;practiceSession=null;miniScreen=null;wordPuzzleRun119=null;
 const cases=wordPuzzleAvailable119(),done=gameProgress(state,'words'),level=wordPuzzleLevel119(state,playgroundWordGrade128('words'));
 $('app').innerHTML='<section class="word-puzzle-menu119"><button type="button" onclick="gameHub()">← 놀이터</button><h2>한글 낱말 퍼즐</h2><p>뜻을 읽고 문장 속 낱말을 생각해요. 알맞은 글자를 순서대로 골라 완성해요.</p><p class="muted">'+(cases.some(c=>c.learned)?'배운 낱말과 새로운 낱말을 함께 탐험해요.':'새로운 낱말로 탐험을 시작해요.')+' · 첫 완료 별 1개</p><div class="word-puzzle-level119"><strong>낱말 탐험 레벨 '+level.level+'</strong><span>'+level.done+'/'+wordPuzzleBank119.length+'개 낱말 완성</span><progress value="'+(level.next?level.done%4:4)+'" max="4"></progress><small>'+ (level.next?'다음 레벨까지 '+level.next+'개':'현재 낱말을 모두 완성했어요. 다시 도전도 가능해요.')+' · 현재 '+['','쉬운','교과','도전'][level.difficulty]+' 낱말까지</small></div>'+crosswordLaunch147('ko')+'<div class="word-puzzle-menu-grid119">'+cases.map((c,i)=>{const d=wordPuzzleDraft119(c);return '<article><small>'+miniEsc(c.learned?(c.wrong?'다시 생각 · ':'학습 연결 · ')+c.subject+' '+c.day.slice(5).replace('-','/'):c.discovery?'새로운 낱말':'다시 탐험')+'</small><h3>'+miniEsc(c.title)+'</h3><small>'+['','쉬운 낱말','교과 낱말','도전 낱말'][c.difficulty]+'</small><p>'+miniEsc(wordPuzzleClue119(c)?.meaning||'')+'</p><button type="button" onclick="openWordPuzzle119(\''+c.id+'\')">'+(d&&!d.solved&&d.selected.length?'이어 하기':done.includes(c.id)?'다시 도전':'퍼즐 시작')+'</button></article>'}).join('')+'</div></section>'
}
function openWordPuzzle119(id){
 if(!miniAllowed()||!playgroundAccess128('words')||!wordPuzzleAvailable119().some(c=>c.id===id))return;
 const c=wordPuzzleCase119(id),saved=wordPuzzleDraft119(c);
 if(saved?.solved&&!removeDraft(activeProfile,wordPuzzleKey119(c))){alert('저장 상태를 확인해 주세요.');return}
 stopVoice();draftReset();current=null;practiceSession=null;miniScreen=null;
 wordPuzzleRun119={id,profile:activeProfile,selected:saved&&!saved.solved?saved.selected:[],solved:false,hint:false};renderWordPuzzle119('',true)
}
function wordPuzzleActive119(){return wordPuzzleRun119&&wordPuzzleRun119.profile===activeProfile&&!parentMode&&!!$('word-puzzle-board119')}
function wordPuzzleMove119(index){
 if(!wordPuzzleActive119()||wordPuzzleRun119.solved||holdLearning())return;
 const s=wordPuzzleRun119,c=wordPuzzleCase119(s.id),next=index==='undo'?s.selected.slice(0,-1):index==='reset'?[]:s.selected.includes(index)?s.selected:[...s.selected,index];
 if(!wordPuzzleValid119(c,next)||next===s.selected)return;
 if(!writeDraft(activeProfile,wordPuzzleKey119(c),{selected:JSON.stringify(next),solved:'0'})){wordPuzzleFeedback119('임시 저장에 실패했어요. 다시 눌러 주세요.');return}
 s.selected=next;renderWordPuzzle119(''); if(typeof document.querySelector==='function')document.querySelector(s.selected.length===wordPuzzleLetters119(c).length?'.word-puzzle-check119':'.word-puzzle-tiles119 button:not([disabled])')?.focus({preventScroll:true})
}
function wordPuzzleFeedback119(message){const el=$('word-puzzle-feedback119');if(el)el.textContent=message}
function wordPuzzleHint119(){if(!wordPuzzleActive119()||wordPuzzleRun119.solved)return;wordPuzzleRun119.hint=true;wordPuzzleFeedback119('첫 글자는 '+wordPuzzleLetters119(wordPuzzleCase119(wordPuzzleRun119.id))[0]+'예요. 뜻을 다시 읽어 봐요.')}
function wordPuzzleCheck119(){
 if(!wordPuzzleActive119()||wordPuzzleRun119.solved||holdLearning())return;
 const s=wordPuzzleRun119,c=wordPuzzleCase119(s.id);
 if(!wordPuzzleAnswer119(c,s.selected)){wordPuzzleFeedback119('뜻과 문장을 다시 읽고 글자의 순서를 바꿔 봐요.');return}
 const result=saveGameReward81('words',c.id);if(!result.ok){wordPuzzleFeedback119(rewardRetryMessage81(result.retry));return}
 s.solved=true;const saved=writeDraft(activeProfile,wordPuzzleKey119(c),{selected:JSON.stringify(s.selected),solved:'1'});renderWordPuzzle119((result.earned?'낱말 완성! 별 1개를 받았어요. 탐험 레벨 '+wordPuzzleLevel119(state,playgroundWordGrade128('words')).level+'!':'낱말 완성! 다시 생각하는 것도 좋은 공부예요.')+(saved?'':' · 임시 저장 확인 필요'))
}
function renderWordPuzzle119(message='',start=false){
 const s=wordPuzzleRun119,c=wordPuzzleCase119(s?.id),r=wordPuzzleEntry119(c),clue=wordPuzzleClue119(c);if(!s||!r||!clue||s.profile!==activeProfile)return;
 const tiles=wordPuzzleTiles119(c),letters=wordPuzzleLetters119(c),n=letters.length,filled=s.selected.map(i=>tiles[i]);
 $('app').innerHTML='<section id="word-puzzle-board119" class="word-puzzle119"><div class="mini-top102"><button type="button" onclick="wordPuzzleMenu119()">'+(s.solved?'← 낱말 목록':'잠시 쉬기')+'</button></div><h2>'+miniEsc(c.title)+'</h2><div class="word-puzzle-clue119"><small>뜻 단서</small><p>'+miniEsc(clue.meaning)+'</p><small>'+(clue.masked?'문장의 빈칸':'관련 상황')+'</small><p>'+miniEsc(clue.context)+'</p></div><div class="word-puzzle-answer119" role="group" aria-label="내가 고른 글자">'+Array.from({length:n},(_,i)=>'<span aria-label="'+(i+1)+'번째 글자 '+(filled[i]||'비어 있음')+'">'+miniEsc(filled[i]||'')+'</span>').join('')+'</div><p id="word-puzzle-feedback119" class="mini-status" data-kind="'+(s.solved?'success':'info')+'" role="status">'+miniEsc(message||'글자 카드를 순서대로 골라요.')+'</p><div class="word-puzzle-tiles119" role="group" aria-label="글자 카드">'+tiles.map((t,i)=>'<button type="button" data-word-tile119="'+i+'" '+(s.solved||s.selected.includes(i)||s.selected.length>=n?'disabled':'')+' onclick="wordPuzzleMove119('+i+')">'+miniEsc(t)+'</button>').join('')+'</div>'+(s.solved?'<article class="word-entry110"><h3>'+miniEsc(r.word)+(r.hanja?' · '+miniEsc(r.hanja):'')+'</h3><p>'+miniEsc(r.meaning)+'</p><p><strong>예문</strong> '+miniEsc(r.example)+'</p><p><strong>함께 이야기</strong> 이 낱말을 넣어 새로운 문장을 만들어 봐요.</p></article><button type="button" onclick="wordPuzzleMenu119()">다른 낱말 탐험</button>':'<div class="word-puzzle-actions119"><button type="button" onclick="wordPuzzleMove119(\'undo\')" '+(!filled.length?'disabled':'')+'>한 글자 지우기</button><button type="button" onclick="wordPuzzleMove119(\'reset\')" '+(!filled.length?'disabled':'')+'>다시 고르기</button><button type="button" onclick="wordPuzzleHint119()">첫 글자 힌트</button><button type="button" class="word-puzzle-check119" onclick="wordPuzzleCheck119()" '+(filled.length!==n?'disabled':'')+'>낱말 확인</button></div>')+'</section>';
 if(start)$('word-puzzle-board119')?.scrollIntoView?.({block:'start',behavior:'instant'})
}

// English spelling explorer. Separate missions, drafts and reward ledger;
// learned words and genuinely new vocabulary share the menu.
const englishWordPuzzleBank121=[
 [0,'cat','고양이','🐱','I see a cat.'],[0,'dog','개','🐶','The dog is small.'],[0,'sun','해','☀️','The sun is bright.'],[0,'hat','모자','🧢','Put on your hat.'],[0,'bag','가방','🎒','My bag is blue.'],[0,'cup','컵','🥤','This is my cup.'],[0,'pen','펜','🖊️','I have a pen.'],[0,'red','빨간색','🔴','The ball is red.'],[0,'bus','버스','🚌','I go by bus.'],[0,'bed','침대','🛏️','It is on the bed.'],[0,'box','상자','📦','Open the box.'],[0,'map','지도','🗺️','Look at the map.'],
 [1,'book','책','📖','I read a book.'],[1,'ball','공','⚽','Catch the ball.'],[1,'milk','우유','🥛','I drink milk.'],[1,'fish','물고기','🐟','The fish can swim.'],[1,'bird','새','🐦','A bird can fly.'],[1,'door','문','🚪','Close the door.'],[1,'rain','비','🌧️','I can hear the rain.'],[1,'star','별','⭐','Look at that star.'],[1,'tree','나무','🌳','The tree is tall.'],[1,'shoe','신발','👟','My shoe is wet.'],[1,'swim','수영하다','🏊','I can swim.'],[1,'help','돕다','🤝','Can you help me?'],[1,'jump','뛰다','🐇','I can jump high.'],
 [2,'apple','사과','🍎','I eat an apple.'],[2,'water','물','💧','I drink water.'],[2,'chair','의자','🪑','Sit on the chair.'],[2,'table','탁자','','The cup is on the table.'],[2,'green','초록색','🟢','The leaf is green.'],[2,'bread','빵','🍞','I want some bread.'],[2,'clock','시계','🕒','Look at the clock.'],[2,'plant','식물','🪴','A plant needs water.'],[2,'clean','깨끗한','🧼','My hands are clean.'],[2,'under','~ 아래에','','The ball is under the chair.'],[2,'small','작은','🐭','The mouse is small.'],[2,'happy','행복한','😊','I feel happy today.'],
 [3,'school','학교','🏫','I go to school.'],[3,'pencil','연필','✏️','Write with a pencil.'],[3,'window','창문','🪟','Open the window.'],[3,'friend','친구','🤝','My friend likes books.'],[3,'flower','꽃','🌷','I see a flower.'],[3,'yellow','노란색','🟡','The flower is yellow.'],[3,'garden','정원','🌱','We play in the garden.'],[3,'listen','듣다','👂','Please listen carefully.'],[3,'before','~ 전에','🕒','Wash your hands before lunch.'],[3,'because','~ 때문에','💡','I stayed home because it rained.'],[3,'compare','비교하다','🔍','We compare the two pictures.'],[3,'library','도서관','📚','We read books at the library.'],[3,'question','질문','❓','I have a question.']
].map(([tier,word,meaning,picture,example])=>({id:'ew121-'+word,tier,word,meaning,picture,example,title:'영어 글자 '+word.length+'개',decoys:Array.from('qxzjvkrm').filter(x=>!word.includes(x)).slice(0,Math.min(3,tier+1))}));
gameCatalog.push({id:'englishwords',name:'영어 낱말 퍼즐',description:'발음·그림·문장으로 영어 철자를 생각해요.',missions:englishWordPuzzleBank121.map(c=>c.id),open:'englishWordPuzzleMenu121()'});
const englishPuzzleCase121=id=>englishWordPuzzleBank121.find(x=>x.id===id),englishPuzzleKey121=c=>'english-puzzle121:'+c.id;
function englishPuzzleLearned121(p,day){
 const out=new Map(),words=new Map(englishWordPuzzleBank121.map(c=>[c.word,c.id])),pools=new Map();
 // Only the word actually assessed may become a spelling priority. Seeing a
 // word in a contextual sentence is not individual word knowledge or error.
 const note=(text,date,wrong)=>{const tokens=[...new Set(String(text||'').toLowerCase().match(/[a-z]+/g)||[])];if(tokens.length!==1)return;const id=words.get(tokens[0]),prior=out.get(id);if(id&&(!prior||prior.day<date||prior.day===date&&wrong&&!prior.wrong))out.set(id,{id,day:date,wrong})};
 const directReading={'p133-english-0-0':'door','p133-english-0-1':'cold','p133-english-0-2':'fish','p134-english-daily-0-0':'sun','p134-english-daily-0-1':'shoe'};
 for(const [d,r] of Object.entries(p.records||{})){if(d>day)continue;for(const [k,a] of Object.entries(r.answers||{})){if(!k.startsWith('영어:')||typeof a.first!=='boolean'||a.hintPending)continue;const q=r.questions?.[k];if(!q)continue;const grade=diagnosticGrade(q.grade||r.grade);if(!pools.has(grade))pools.set(grade,new Map(english90Pool(grade).map(x=>[x.id,x.phrase])));note(pools.get(grade).get(q.englishId)||q.audio||q.answer,d,a.first===false)}}
 for(const e of p.preschoolAdaptive86?.evidence||[]){if(e.day<=day&&e.category==='english'){const q=preschoolLookup89(e.id);if(englishForm134(q)==='reading')note(directReading[q.id],e.day,!e.ok);else if(englishForm134(q)!=='reply'&&q?.audio)note(q.audio,e.day,!e.ok)}}
 for(const e of p.history||[]){if(e.mode!=='practice'||e.subject!=='영어'||e.day>day||e.practiceHintPending&&!e.practiceHintRetry||!e.answerDetail)continue;note(e.answerDetail.expected+' '+e.answerDetail.prompt,e.day,!e.ok)}
 return [...out.values()].sort((a,b)=>b.day.localeCompare(a.day));
}
function englishPuzzleLevel121(p,g,day){const done=gameProgress(p,'englishwords').length,known=englishPuzzleLearned121(p,day),diagnostic=playgroundSkill135(playgroundEvidence128(p,day),'englishwords').stage;
 // No age ceiling: prior exposure, known skill and voluntary play can unlock
 // longer words. Unassessed children start with short words.
 const proved=[0,1,2,3].filter(t=>known.filter(x=>!x.wrong&&englishPuzzleCase121(x.id)?.tier===t).length>=3);const entry=Math.min(3,Math.max(diagnostic===null?0:Math.floor(diagnostic/2),...proved,Math.floor(done/4)));
 return {done,tier:entry,level:1+Math.floor(done/4),next:4-done%4}}
function englishPuzzleCases121(p,g,day){
 const {tier}=englishPuzzleLevel121(p,g,day),done=new Set(gameProgress(p,'englishwords')),learned=englishPuzzleLearned121(p,day).filter(x=>!done.has(x.id)&&englishPuzzleCase121(x.id).tier<=tier),known=learned.sort((a,b)=>Number(b.wrong)-Number(a.wrong)||b.day.localeCompare(a.day)).slice(0,3).map(x=>({...englishPuzzleCase121(x.id),learned:true})),knownIds=new Set(learned.map(x=>x.id));
 const fresh=englishWordPuzzleBank121.filter(c=>c.tier<=tier&&!done.has(c.id)&&!knownIds.has(c.id)).sort((a,b)=>b.tier-a.tier||wordPuzzleHash119(day+a.id)-wordPuzzleHash119(day+b.id));
 const items=known.concat(fresh.slice(0,6-known.length).map(c=>({...c,discovery:true})));if(items.length<6){const used=new Set(items.map(c=>c.id));for(const c of englishWordPuzzleBank121.filter(x=>x.tier<=tier&&!used.has(x.id))){if(items.length>=6)break;items.push({...c,replay:done.has(c.id)})}}
 return items;
}
function englishPuzzleDraft121(c){
 try{const r=readDraft(activeProfile,englishPuzzleKey121(c)),selected=JSON.parse(r?.selected||'null');return wordPuzzleValid119(c,selected)?{selected,solved:r.solved==='1'&&wordPuzzleAnswer119(c,selected)&&gameProgress(state,'englishwords').includes(c.id)}:null}catch{return null}
}
// A school child's existing puzzle remains available. Before school, a
// verified English challenge level opens the same puzzle; old play is never lost.
function englishPuzzleReady127(p,g,day,hasDraft=false){return playgroundReady128(p,'englishwords',day,hasDraft)}
function englishPuzzleAccess127(){return playgroundAccess128('englishwords')}
function englishPuzzleAvailable121(){const rows=englishPuzzleCases121(state,grade(today()),today()),ids=new Set(rows.map(c=>c.id));const pending=englishWordPuzzleBank121.filter(c=>!ids.has(c.id)&&englishPuzzleDraft121(c)?.selected.length>0&&!englishPuzzleDraft121(c)?.solved);return pending.concat(rows)}
let englishPuzzleRun121=null;
function englishWordPuzzleMenu121(){
 if(parentMode||holdLearning()||!englishPuzzleAccess127())return;
 stopVoice();draftReset();current=null;practiceSession=null;preschoolSession=null;miniScreen=null;englishPuzzleRun121=null;
 const rows=englishPuzzleAvailable121(),level=englishPuzzleLevel121(state,grade(today()),today()),done=new Set(gameProgress(state,'englishwords'));
 $('app').innerHTML='<section class="word-puzzle-menu119"><button onclick="'+(preschoolActive()?'preschoolGameHub()':'gameHub()')+'">← 놀이터</button><h2>🔤 영어 낱말 퍼즐</h2><p>뜻과 그림을 보고 영어 소리를 들어 보세요. 글자 카드를 순서대로 골라 단어를 완성해요.</p><div class="word-puzzle-level119"><strong>영어 탐험 레벨 '+level.level+'</strong><span>'+level.done+'/'+englishWordPuzzleBank121.length+'개 단어 완성</span><progress value="'+(level.done%4)+'" max="4"></progress><small>학습한 단어와 새 단어를 함께 만나요. 별은 게임 보상이며 학습 점수가 아니에요.</small></div>'+crosswordLaunch147('en')+'<div class="game-hub-grid word-puzzle-menu-grid119">'+rows.map(c=>'<article class="game-card"><h3>'+miniEsc(c.picture)+' '+miniEsc(c.meaning)+'</h3><p>'+miniEsc(c.learned?'배운 단어':c.discovery?'새로운 단어':'다시 탐험')+' · '+c.word.length+'글자</p><button onclick="openEnglishPuzzle121(\''+c.id+'\')">'+(englishPuzzleDraft121(c)?.selected.length&&!englishPuzzleDraft121(c)?.solved?'이어하기':done.has(c.id)?'다시 풀기':'탐험하기')+'</button></article>').join('')+'</div></section>';
 screenStart();
}
function openEnglishPuzzle121(id){
 if(parentMode||holdLearning()||!englishPuzzleAccess127()||!englishPuzzleAvailable121().some(c=>c.id===id))return;
 const c=englishPuzzleCase121(id),saved=englishPuzzleDraft121(c);if(saved?.solved&&!removeDraft(activeProfile,englishPuzzleKey121(c)))return;
 englishPuzzleRun121={id,profile:activeProfile,selected:saved&&!saved.solved?saved.selected:[],solved:false};renderEnglishPuzzle121();
}
function englishPuzzleActive121(){return englishPuzzleRun121&&englishPuzzleRun121.profile===activeProfile&&!parentMode&&!!$('english-puzzle-board121')}
function englishPuzzleMove121(i){
 if(!englishPuzzleActive121()||englishPuzzleRun121.solved||holdLearning())return;const s=englishPuzzleRun121,c=englishPuzzleCase121(s.id),next=i==='undo'?s.selected.slice(0,-1):i==='reset'?[]:s.selected.includes(i)?s.selected:[...s.selected,i];if(!wordPuzzleValid119(c,next)||next===s.selected)return;
 if(!writeDraft(activeProfile,englishPuzzleKey121(c),{selected:JSON.stringify(next),solved:'0'})){$('english-puzzle-feedback121').textContent='임시 저장 실패. 다시 눌러 주세요.';return}
 s.selected=next;renderEnglishPuzzle121();
}
function englishPuzzleListen121(){if(englishPuzzleActive121())speak(englishPuzzleCase121(englishPuzzleRun121.id).word,'en-US')}
function englishPuzzleHint121(){if(englishPuzzleActive121()&&!englishPuzzleRun121.solved)$('english-puzzle-feedback121').textContent='첫 글자는 '+englishPuzzleCase121(englishPuzzleRun121.id).word[0]+'예요.'}
function englishPuzzleCheck121(){
 if(!englishPuzzleActive121()||englishPuzzleRun121.solved||holdLearning())return;const s=englishPuzzleRun121,c=englishPuzzleCase121(s.id);
 if(!wordPuzzleAnswer119(c,s.selected)){$('english-puzzle-feedback121').textContent='소리를 다시 듣고 글자를 차례로 생각해요.';return}
 const reward=saveGameReward81('englishwords',c.id);if(!reward.ok){$('english-puzzle-feedback121').textContent=rewardRetryMessage81(reward.retry);return}
 s.solved=true;const saved=writeDraft(activeProfile,englishPuzzleKey121(c),{selected:JSON.stringify(s.selected),solved:'1'});renderEnglishPuzzle121('단어 완성! '+(reward.earned?'별 1개 획득.':'다시 풀어도 별은 중복되지 않아요.')+(saved?'':' 저장 확인 필요.'));
}
function renderEnglishPuzzle121(message=''){
 const s=englishPuzzleRun121,c=englishPuzzleCase121(s.id);if(!s||s.profile!==activeProfile||!c)return;
 const n=c.word.length,tiles=wordPuzzleTiles119(c),filled=s.selected.map(i=>tiles[i]),blank=c.example.replace(new RegExp('\\b'+c.word+'\\b','ig'),'□'.repeat(n));
 $('app').innerHTML='<section id="english-puzzle-board121" class="word-puzzle119"><div class="mini-top102"><button onclick="englishWordPuzzleMenu121()">'+(s.solved?'← 낱말 목록':'잠시 쉬기')+'</button></div><h2>영어 글자 '+n+'개</h2><div class="word-puzzle-clue119"><small>뜻과 그림</small><p><span style="font-size:2rem" aria-hidden="true">'+miniEsc(c.picture)+'</span> '+miniEsc(c.meaning)+'</p><small>문장의 빈칸</small><p lang="en">'+miniEsc(blank)+'</p><button onclick="englishPuzzleListen121()">🔊 단어 듣기 · 다시 듣기</button></div><div class="word-puzzle-answer119" role="group" aria-label="내가 고른 글자">'+Array.from({length:n},(_,i)=>'<span>'+miniEsc(filled[i]||'')+'</span>').join('')+'</div><p id="english-puzzle-feedback121" class="mini-status" role="status">'+miniEsc(message||'글자를 순서대로 골라요.')+'</p><div class="word-puzzle-tiles119">'+tiles.map((t,i)=>'<button data-english-tile121="'+i+'" '+(s.solved||s.selected.includes(i)||s.selected.length>=n?'disabled':'')+' onclick="englishPuzzleMove121('+i+')">'+miniEsc(t)+'</button>').join('')+'</div>'+(s.solved?'<article class="word-entry110"><h3 lang="en">'+miniEsc(c.word)+'</h3><p>'+miniEsc(c.meaning)+'</p><p lang="en">'+miniEsc(c.example)+'</p><button onclick="speak(englishPuzzleCase121(englishPuzzleRun121.id).example,\'en-US\')">🔊 예문 듣기</button><p>이 단어를 넣어 다른 문장을 말해 봐요.</p></article><button onclick="englishWordPuzzleMenu121()">다른 영어 낱말</button>':'<div class="word-puzzle-actions119"><button onclick="englishPuzzleMove121(\'undo\')" '+(!filled.length?'disabled':'')+'>한 글자 지우기</button><button onclick="englishPuzzleMove121(\'reset\')">다시 고르기</button><button onclick="englishPuzzleHint121()">첫 글자 힌트</button><button class="word-puzzle-check119" onclick="englishPuzzleCheck121()" '+(filled.length!==n?'disabled':'')+'>단어 확인</button></div>')+'</section>';
}

// v128 — shared playground readiness based on evidence, not profile order or age.
// Scores used here are independent first answers; no reward or draft writes.
const playgroundGateTable128={
 maze:{area:'logic',min:0},piano:{area:'logic',min:0},pairs:{area:'english',min:1},
 words:{area:'reading',min:2},englishwords:{area:'english',min:2},
 detective:{area:'reading',min:3},travel:{area:'english',min:3},market:{area:'number',min:3}
};
// Use evidence for the actual game skill. A spelling/matching game needs
// reading; a situational conversation needs response ability. Legacy aggregate
// diagnoses are kept when a modality was not separately measured.
function playgroundEnglishForms135(p,day){
 const dx=validDiagnostic(p.diagnostic)&&p.diagnostic.day<=day?p.diagnostic:null,pre=p.preschoolPlacement85;
 if(pre?.version>=5&&pre.day<=day&&(!dx||dx.day<pre.day))return Object.fromEntries(['reading','reply'].map(f=>[f,{stage:preEnglishFormLevel134(p,f,day),grade:0}]));
 if(!dx||dx.version<3)return null;
 const out={};for(const [form,skill] of [['reading','읽기 이해'],['reply','표현 연습']]){
  const r=diagnosticIndependentSkill146(dx,'영어',skill),initial=Math.min(2,r.correct),seen=new Set(),rows=[];
  for(const [d,record] of Object.entries(p.records||{}).sort(([a],[b])=>a.localeCompare(b))){if(d>day||d<dx.day||Date.parse(day)-Date.parse(d)>90*86400000)continue;
   for(const [k,a] of Object.entries(record.answers||{})){const q=record.questions?.[k],actual=a?.actual||d;if(actual<dx.day||actual>day||!k.startsWith('영어:')||q?.englishSkill!==skill||!languageValidEvidence121(q,a,'영어'))continue;
    const g=diagnosticGrade(q.grade||record.grade||dx.grade),key=questionRotationKey78(q,'영어',g);if(!key||seen.has(key))continue;seen.add(key);rows.push({day:actual,g,ok:a.first,hard:q.level===2})
   }
  }
  const recent=rows.slice(-30),n=recent.length,ok=recent.filter(x=>x.ok),days=new Set(recent.map(x=>x.day)).size,rate=n?ok.length/n:0,hard=ok.filter(x=>x.hard).length;
  const measured=n>=10&&days>=3&&rate>=.85&&hard>=2?4:n>=6&&days>=2&&rate>=.8?3:n>=4&&days>=2&&rate>=.75?2:0;
  let stage=Math.max(initial,measured),g=initial?dx.grade:0;
  if(measured>=2){const counts=new Map();for(const v of ok)counts.set(v.g,(counts.get(v.g)||0)+1);g=Math.max(g,...[...counts].filter(([,n])=>n>=3).map(([g])=>g),0)}
  if(n>=6&&days>=2&&rate<.5){stage=Math.min(stage,1);g=0}out[form]={stage,grade:g}
 }
 return out
}
function playgroundSkill135(e,id){const rule=playgroundGateTable128[id],form=id==='pairs'||id==='englishwords'?'reading':id==='travel'?'reply':null;return form&&e.englishForms135?e.englishForms135[form]:e[rule?.area||'english']}
function playgroundEvidence128(p,day){
 const names={number:'수학',reading:'문해력',english:'영어'},out={};
 const pre={number:'number',reading:'korean',english:'english'};
 for(const [area,subject] of Object.entries(names)){
  const preStage=preLevel86(p,pre[area],day);let stage=preStage,provedGrade=0,hasProbe=false;const dx=p.diagnostic;
  if(validDiagnostic(dx)&&dx.day<=day){
   const d=dx.scores[subject],excluded=diagnosticExcluded146(dx,subject),n=d.total-excluded.total,c=d.correct-excluded.correct;
   if(n>=3){
    const rate=c/n,measured=rate>=.8?4:rate>=.6?3:rate>=.4?2:rate>0?1:0;
    // A partial listening assessment cannot justify the maximum level.
    const actual=excluded.total?Math.min(3,measured):measured;
    if(actual>=stage&&c>0)provedGrade=dx.grade;stage=Math.max(stage,actual)
   }
  }
  const unique=new Map();
  for(const [d,r] of Object.entries(p.records||{}).sort(([a],[b])=>a.localeCompare(b))){
   if(d>day||Date.parse(day)-Date.parse(d)>120*86400000)continue;
   for(const [k,v] of Object.entries(r.answers||{})){
    const q=r.questions?.[k];if(k.startsWith(subject+':')&&q&&(q.languageProbe121||q.skillProbe120)&&v.first===true)hasProbe=true;if(!k.startsWith(subject+':')||!q||v.hintPending||!adaptiveEligible82(q,v,subject)||typeof q.q!=='string')continue;
    const key=subject+'|'+q.q+'|'+String(q.answer);if(!unique.has(key))unique.set(key,{day:d,ok:v.first,g:diagnosticGrade(q.grade||r.grade||1),level:q.level??q.readingTier??r.levels?.[subject]??0});
   }
  }
  const rows=[...unique.values()].slice(-30),n=rows.length,correct=rows.filter(x=>x.ok),days=new Set(rows.map(x=>x.day)).size,
   hard=correct.filter(x=>x.level>=1),rate=n?correct.length/n:0;
  const measured=n>=10&&days>=3&&rate>=.85&&hard.length>=6?4:n>=6&&days>=2&&rate>=.8?3:n>=4&&days>=2&&rate>=.75?2:0;
  if(measured>=stage&&measured>0){const counts=new Map();for(const x of correct)counts.set(x.g,(counts.get(x.g)||0)+1);const grades=[...counts].filter(([,count])=>count>=3).map(([g])=>g);provedGrade=Math.max(provedGrade,...grades,0)}
  stage=Math.max(stage,measured);const newer=validDiagnostic(dx)?rows.filter(r=>r.day>dx.day):rows;if(newer.length>=10&&new Set(newer.map(r=>r.day)).size>=3&&newer.filter(r=>r.ok).length/newer.length<.6){stage=Math.max(preStage,1);provedGrade=0}
  const enrolled=validDiagnostic(dx)&&dx.day<=day?dx.grade:provedGrade;
  if(hasProbe&&enrolled>0&&stage>=3){
   if(area==='number'){for(const r of mathSkillReview120(p,enrolled,day))if(r.reason==='verified'||r.verifiedGrade>enrolled)provedGrade=Math.max(provedGrade,r.verifiedGrade);}
   else {for(const r of languageReview121(p,enrolled,day))if(r.subject===subject&&r.verifiedGrade>enrolled)provedGrade=Math.max(provedGrade,r.verifiedGrade);}
  }
  out[area]={stage,grade:provedGrade};
 }
 out.logic={stage:Math.max(out.number.stage,preLevel86(p,'shape',day),preLevel86(p,'pattern',day)),grade:out.number.grade};const forms=playgroundEnglishForms135(p,day);if(forms)out.englishForms135=forms;
 return out;
}
function playgroundProgress128(p,id){
 return gameProgress(p,id).length>0||Object.values(p.miniGameSessions?.[id]||{}).some(s=>validMiniSession(id,s))
}
function playgroundReady128(p,id,day,hasDraft=false,evidence=null){
 const rule=playgroundGateTable128[id];if(!rule)return false;
 const e=evidence||playgroundEvidence128(p,day);
 return p.playgroundUnlocked138?.includes(id)||playgroundSkill135(e,id).stage>=rule.min||playgroundProgress128(p,id)||hasDraft===true;
}
function playgroundDraft128(id){
 try{
  if(id==='market')return ['market','market:change-small','market:change-medium'].some(key=>!!localStorage.getItem(draftStorageKey(activeProfile,key)));
  if(id==='travel')return dialogues.some((_,i)=>!!localStorage.getItem(draftStorageKey(activeProfile,'travel:'+i)));
  if(id==='words'||id==='englishwords'){
   const bank=id==='words'?wordPuzzleBank119:englishWordPuzzleBank121,key=id==='words'?wordPuzzleKey119:englishPuzzleKey121,read=id==='words'?wordPuzzleDraft119:englishPuzzleDraft121;
   return bank.some(c=>{if(!localStorage.getItem(draftStorageKey(activeProfile,key(c))))return false;const d=read(c);return !!d?.selected.length&&!d.solved});
  }
 }catch{}return false
}
function playgroundAccess128(id,evidence=null){
 return !parentMode&&!storageBlocked&&!archiveBootPending&&playgroundReady128(state,id,today(),playgroundDraft128(id),evidence)
}
// Use the assessed material grade when available, and otherwise start with
// the simplest board. Completing boards unlocks later practice, not a school grade.
function playgroundMiniCases128(p,id,day,evidence=null){
 const e=evidence||playgroundEvidence128(p,day),rule=playgroundGateTable128[id];if(!rule)return [];
 const proof=playgroundSkill135(e,id),done=gameProgress(p,id).length;
 const g=Math.max(1,Math.min(6,proof.grade||Math.max(1,proof.stage-1)));
 let target=g;if(id==='maze')target=Math.min(5,Math.max(1,proof.grade||1,1+2*Math.min(Math.floor(done/3),Math.floor(proof.stage/2))));
 // The next set is offered only from demonstrated proficiency or completed
 // practice with an appropriate independent area level.
 if(id==='pairs')target=Math.min(6,Math.max(g,1+Math.min(Math.floor(done/3),proof.stage)));
 if(id==='detective')target=Math.min(6,Math.max(g,1+2*Math.min(Math.floor(done/3),Math.max(0,proof.stage-2))));
 return miniCasesForGrade(id,target)
}
function playgroundWordGrade128(id,evidence=null){
 const all=evidence||playgroundEvidence128(state,today()),e=id==='words'?all.reading:playgroundSkill135(all,id==='travel'?'travel':'englishwords');return Math.max(1,Math.min(6,e.grade||Math.max(1,e.stage-1)))
}
function playgroundMiniAvailable128(id){
 const cases=playgroundAccess128(id)?playgroundMiniCases128(state,id,today()):[],seen=new Set(cases.map(c=>c.id)),prior=[...Object.values(state.miniGameSessions?.[id]||{}).filter(s=>validMiniSession(id,s)).map(s=>s.mission),...gameProgress(state,id)];
 return [...new Set(prior)].map(m=>miniCase(id,m)).filter(c=>c&&!seen.has(c.id)).concat(cases)
}
function playgroundBasicChallenge128(id,e=playgroundEvidence128(state,today())){
 const area=id==='english'?'english':id==='korean'?'reading':id==='number'?'number':'logic';
 return state.playgroundUnlocked138?.includes('challenge-'+id)|| (id==='english'&&e.englishForms135?Math.max(e.englishForms135.reading.stage,e.englishForms135.reply.stage,e.english.stage):e[area].stage)>=1||!!readPreschoolSession(today(),'challenge-'+id)||Object.keys(state.preschoolChallengeExposure84||{}).some(k=>preschoolLookup89(k)?.category===id);
}
function playgroundBasicAllowed128(mode){
 if(!preschoolAllModes84.includes(mode)||!preschoolActive()&&preschoolBase84(mode)==='daily')return false;
 const id=preschoolBase84(mode);return id==='daily'||!preschoolIsChallenge84(mode)||playgroundBasicChallenge128(id)
}
function playgroundBasicCards128(e){
 return Object.entries(preschoolCategories).map(([id,[icon,title]])=>{
  const pending=readPreschoolSession(today(),id),challenge=readPreschoolSession(today(),'challenge-'+id),area=id==='english'?'english':id==='korean'?'reading':id==='number'?'number':'logic',challengeOpen=playgroundBasicChallenge128(id,e);
  return '<article class="game-card playground-station">'+playgroundScene83(id)+'<h3>'+title+'</h3>'+(pending?'<p class="playground-tag">이어 놀기 · '+(pending.index+1)+'번째</p>':'<p>'+preschoolCategories[id][2]+'</p>')+'<button onclick="preschoolStart(\''+id+'\')">'+title+(pending?' 이어하기':' 시작')+'</button>'+(challengeOpen?'<button class="pre-challenge84" onclick="preschoolStart(\'challenge-'+id+'\')">🚀 '+(challenge?'도전 이어하기':'도전하기')+'</button>':'<p class="pre-challenge-locked132" aria-describedby="playground-challenge-guide136">🔒 도전 준비</p>')+'</article>'
 }).join('')
}
function playgroundCard128(x,e){
 const z=x.id==='maze'||x.id==='pairs'||x.id==='detective'?(()=>{const cases=playgroundMiniCases128(state,x.id,today(),e),done=gameProgress(state,x.id),pending=Object.values(state.miniGameSessions?.[x.id]||{}).filter(s=>validMiniSession(x.id,s)&&!miniFinished(x.id,s)).length;return {count:cases.filter(c=>done.includes(c.id)).length,total:cases.length,pending}})():x.id==='market'?(()=>{const cases=marketAvailable128(state,e);return {count:cases.filter(k=>gameProgress(state,'market').includes(k)).length,total:cases.length,pending:0}})():playgroundStation83(x,state,playgroundWordGrade128(x.id,e));
 const name=x.id==='market'?'마트 게임':x.id==='travel'?'영어 여행':x.name+' 시작';
 return '<article class="game-card playground-station" data-playground-id128="'+x.id+'">'+playgroundScene83(x.id)+'<h3>'+x.name+'</h3><p>'+(x.description||'생활 속에서 배우는 짧은 미션')+'</p><div class="playground-station-progress"><span>미션 '+z.count+'/'+z.total+'</span>'+(z.pending?' <span class="playground-tag">이어할 미션 '+z.pending+'개</span>':'')+'</div><progress max="'+Math.max(1,z.total)+'" value="'+z.count+'" aria-label="'+x.name+' 미션 진행"></progress><button onclick="openPlayground128(\''+x.id+'\')">'+name+'</button></article>'
}
function playgroundFeature128(e){
 for(const x of miniGameDefinitions.filter(x=>playgroundAccess128(x.id,e))){
  const pending=Object.values(state.miniGameSessions?.[x.id]||{}).find(v=>validMiniSession(x.id,v)&&!miniFinished(x.id,v)),done=gameProgress(state,x.id),c=pending?miniCase(x.id,pending.mission):playgroundMiniCases128(state,x.id,today(),e).find(c=>!done.includes(c.id));
  if(c)return '<article class="playground-feature">'+playgroundScene83(x.id)+'<div><span class="playground-tag">'+(pending?'이어서 탐험':'다음 탐험 추천')+'</span><h3>'+miniEsc(c.name||c.title)+'</h3><p>'+miniEsc(x.name)+'</p><button id="playground-feature-start" onclick="openMiniGame(\''+x.id+'\',\''+c.id+'\')">'+(pending?'이어서 탐험하기':'이 탐험 해보기')+'</button></div></article>'
 }
 return ''
}
function openPlayground128(id){
 if(!playgroundAccess128(id)||holdLearning())return false;
 if(id==='market')shop(marketRecommended128());
 else if(id==='travel')englishGame();
 else if(id==='words')wordPuzzleMenu119();
 else if(id==='englishwords')englishWordPuzzleMenu121();
 else if(id==='piano')pianoScreen85();
 else miniGameMenu(id);return true
}
// Offer an existing assessment, never start/restart it merely by opening
// the playground. The child must choose; existing in-flight draft resumes.
function playgroundAssessment136(){
 if(parentMode||holdLearning())return false;
 return navigate(()=>{markMainMenu('child-home');if(preschoolActive())placementStart85();else startDiagnostic()})
}
function playgroundAssessmentGuide136(){
 const pre=preschoolActive(),pending=pre?!!placementRead85():diagnosticHasPending(),needed=pre?!placementScore85(state.preschoolPlacement85):diagnosticOfferNeeded();
 if(!needed&&!pending)return '';
 return '<button type="button" id="playground-assessment136" class="secondary" onclick="playgroundAssessment136()">'+(pending?'수준 확인 이어하기':'내 수준 확인하기')+'</button>'
}
function rememberPlaygroundUnlocked138(e){
 const before=state.playgroundUnlocked138,added=[...Object.keys(playgroundGateTable128).filter(id=>playgroundGateTable128[id].min>0&&playgroundReady128(state,id,today(),playgroundDraft128(id),e)),...Object.keys(preschoolCategories).filter(id=>playgroundBasicChallenge128(id,e)).map(id=>'challenge-'+id)],next=[...new Set([...(before||[]),...added])].sort();
 if(next.length===(before||[]).length)return true;
 state.playgroundUnlocked138=next;
 if(save(true))return true;
 if(before===undefined)delete state.playgroundUnlocked138;else state.playgroundUnlocked138=before;
 return false;
}
function sharedPlayground128(){
 if(parentMode||storageBlocked||archiveBootPending||!flushDrafts79())return false;markMainMenu('child-game');placeAppForIntro(false);stopVoice();draftReset();current=null;practiceSession=null;miniScreen=null;preschoolSession=null;
 const e=playgroundEvidence128(state,today()),g=explorerRewardSummary(state),compact=preschoolActive()&&Math.max(e.number.stage,e.reading.stage,e.english.stage,e.englishForms135?.reading.stage||0,e.englishForms135?.reply.stage||0)<2;
 const unlockSaved=rememberPlaygroundUnlocked138(e);
 const unlocked=gameCatalog.filter(x=>!x.grouped&&playgroundAccess128(x.id,e)),locked=gameCatalog.filter(x=>!x.grouped&&!playgroundAccess128(x.id,e));
 const legend={number:'수학',reading:'문해력',english:'영어',logic:'생각 놀이'},labels=['기초','기본','도전','확장','심화'];
 const summary='<details class="playground-levels128"><summary>나의 놀이 단계 · 열린 놀이 '+(unlocked.length+7)+'개</summary><p>'+['number','reading','english'].map(k=>legend[k]+' '+labels[e[k].stage]).join(' · ')+'</p>'+(e.englishForms135?'<p>영어 읽기 '+labels[e.englishForms135.reading.stage]+' · 상황별 대답 '+labels[e.englishForms135.reply.stage]+'</p>':'')+(locked.length?'<p>다음에 만날 놀이</p><ul>'+locked.map(x=>'<li>'+miniEsc(x.name)+' · '+(e.englishForms135&&['pairs','englishwords'].includes(x.id)?'영어 읽기':e.englishForms135&&x.id==='travel'?'영어 대답':legend[playgroundGateTable128[x.id].area])+' '+labels[playgroundGateTable128[x.id].min]+'부터</li>').join('')+'</ul>':'<p>모든 탐험을 열었어요!</p>')+'<small>학년이나 나이가 아닌 실제 학습 근거로 열려요. 한 번 열린 놀이는 유지돼요.</small></details>';
 const basicLocked=Object.keys(preschoolCategories).some(id=>!playgroundBasicChallenge128(id,e));
 const guide=playgroundAssessmentGuide136(),challengeGuide=basicLocked?'<p id="playground-challenge-guide136" class="playground-challenge-guide136">기본 놀이에서 실력을 확인하면 도전 놀이가 열려요.</p>':'';
 const base=playgroundBasicCards128(e),advanced=unlocked.map(x=>playgroundCard128(x,e)).join('');
 const hero=compact?'<div class="preschool-playguide83">'+explorerPortrait(profileCharacter(activeProfile),profileAccessory(activeProfile),true,profileBackground(activeProfile),'idle',profilePet132(activeProfile))+'<div>'+(challengeGuide||'<p>원하는 놀이를 골라요.</p>')+guide+'</div></div>':'<div class="game-hub-hero"><div class="hero-avatar">'+explorerPortrait(profileCharacter(activeProfile),profileAccessory(activeProfile),true,profileBackground(activeProfile),'idle',profilePet132(activeProfile))+'</div><div><h3>'+explorerNames[profileCharacter(activeProfile)]+' · 탐험 레벨 '+g.level+'</h3><p>별 '+state.stars+'개 · 꾸밈 코인 '+g.coins+'개 · 다음 레벨까지 '+g.next+' XP</p><progress value="'+g.progress+'" max="60"></progress><div class="companion-chip">'+explorerPortrait(companionIndex(state))+'<span>함께하는 탐험 친구 · '+avatars[companionIndex(state)][0]+'</span></div><p class="muted">학습 성적과 게임 보상은 달라요.</p></div></div>';
 $('app').innerHTML='<section class="shared-playground128" data-playground-layout140="'+(compact?'foundation':'explore')+'"><h2>'+(compact?'그림 놀이터 🎮':'탐험 놀이터')+'</h2>'+hero+(compact?'':'<div class="playground-assessment-wrap136">'+guide+'</div>')+(compact?'':challengeGuide)+(compact?'<div class="game-hub-grid preschool-playgrid83">'+base+pianoCard85()+advanced+'</div>':playgroundFeature128(e)+'<h3 class="playground-map-title">🗺️ 탐험 지도</h3><p class="muted">원하는 놀이를 골라요. 시간 제한 없이 즐겨요.</p><div class="game-hub-grid playground-map-grid">'+advanced+pianoCard85()+'</div><details class="playground-foundation128"><summary>기초 그림 놀이</summary><div class="game-hub-grid preschool-playgrid83">'+base+'</div></details>')+summary+(!unlockSaved?'<p role="status">놀이 해금 기록을 저장하지 못했어요. 다음 방문에서 다시 저장해요.</p>':'')+'<h3>나의 탐험 공간</h3><button onclick="avatarScreen()">탐험 친구 선택</button><button onclick="collection()">탐험 도감</button><button onclick="village()">탐험 마을</button></section>';screenStart();return true
}

// Subjective crossword challenge — shared engine, immutable board IDs,
// no learner-grade assumptions or external services. Only whole-board first
// completion earns a star, and never changes diagnostic or daily evidence.
const crosswordExtra147={"자연":"사람이 만들지 않은 산, 강, 하늘과 생물 등.","생태계":"생물과 주변 환경이 서로 영향을 주고받는 관계의 전체.","생태":"생물이 주변 환경에 적응하며 살아가는 모습.","환경":"생물을 둘러싸고 있는 여러 조건과 주변 세계.","환경오염":"공기나 물, 땅 따위가 해로운 물질로 더러워지는 일.","수증기":"물이 기체 상태로 변한 것.","기온":"공기의 따뜻하거나 차가운 정도.","온도계":"따뜻하고 차가운 정도를 수치로 재는 기구.","온실":"식물이 잘 자라도록 따뜻하게 만든 건물.","기후변화":"오랜 기간 지역이나 지구의 날씨 특성이 달라지는 현상.","태양":"지구에 빛과 열을 주는 가장 가까운 별.","지구":"우리가 살고 있는 태양계의 행성.","태양계":"태양과 그 주위를 도는 천체들의 모임.","지구본":"우리가 사는 행성의 모습을 둥근 모형으로 나타낸 것.","에너지":"물체가 움직이거나 일을 할 수 있게 하는 능력.","열에너지":"물질을 구성하는 입자의 운동과 관련된 에너지.","재생에너지":"햇빛, 바람처럼 이용해도 자연에서 다시 얻을 수 있는 에너지.","전기에너지":"전류의 흐름과 관련되어 기계나 전등 등을 작동시키는 에너지.","전기":"전하와 관련된 현상이나 힘을 통틀어 이르는 말.","전지":"화학적 작용 등으로 전류를 공급하는 장치.","전기회로":"전류가 흐를 수 있게 연결된 길.","회로":"전류가 흐르는 연결된 경로.","화산재":"화산이 분출할 때 나오는 아주 작은 암석 조각.","화산활동":"땅속의 마그마 또는 기체 등이 바깥으로 나오는 현상.","활화산":"지금도 분출할 가능성이 있는 화산.","과학자":"자연 현상을 관찰하고 연구하는 사람.","과학":"관찰과 실험을 통해 자연의 규칙을 탐구하는 학문.","탐구":"궁금한 것을 자세히 조사하고 알아보는 일.","식물":"대부분 햇빛을 이용해 스스로 양분을 만드는 생물.","식물원":"여러 종류의 풀과 나무를 모아 기르고 보여 주는 곳.","생물학":"살아 있는 존재의 특징과 관계를 연구하는 학문.","양분":"생물이 살아가는 데 필요한 영양 물질.","분수":"전체를 똑같이 나눈 부분의 크기를 나타내는 수.","수학":"수, 양, 모양과 관계의 규칙을 탐구하는 학문.","수학자":"수와 관계의 규칙을 연구하는 사람.","학교생활":"학교에서 공부하고 친구들과 지내는 일상.","일기예보":"앞으로의 날씨가 어떨지 미리 알려 주는 정보.","대기":"지구를 둘러싸고 있는 공기의 층.","대기오염":"공기 중에 해로운 물질이 늘어나 공기가 더러워지는 일.","오염물질":"주변 환경에 나쁜 영향을 주는 물질.","과일":"나무나 풀에 열리는 먹을 수 있는 열매."};
const crosswordBoards147=[{"id":"ko-1-1","level":1,"words":[["수학자",2,0,"a"],["점자",1,2,"d"],["학생",2,1,"d"],["인구수",0,0,"d"]]},{"id":"ko-1-2","level":1,"words":[["인원",3,0,"a"],["식물원",1,1,"d"],["서식지",1,0,"a"],["전지",0,2,"d"]]},{"id":"ko-1-3","level":1,"words":[["월요일",0,0,"a"],["일기",0,2,"d"],["월말",0,0,"d"],["기온",1,2,"a"]]},{"id":"ko-1-4","level":1,"words":[["수도",1,1,"a"],["수증기",1,1,"d"],["습도",0,2,"d"],["일기예보",3,0,"a"]]},{"id":"ko-1-5","level":1,"words":[["화산재",1,1,"a"],["화산",1,1,"d"],["등산",2,0,"a"],["목재",0,3,"d"]]},{"id":"ko-1-6","level":1,"words":[["생태",0,1,"a"],["생물",0,1,"d"],["식물",1,0,"a"],["식별",1,0,"d"]]},{"id":"ko-2-1","level":2,"words":[["환경",1,2,"a"],["환경오염",0,3,"d"],["대기오염",3,0,"a"],["대기",2,1,"d"],["오염물질",2,3,"a"]]},{"id":"ko-2-2","level":2,"words":[["화산활동",4,0,"a"],["화폐",4,0,"d"],["활화산",2,1,"d"],["재활용",2,0,"a"],["재사용",0,2,"d"]]},{"id":"ko-2-3","level":2,"words":[["지구본",1,1,"a"],["지하수",1,1,"d"],["분수",3,0,"a"],["분해",3,0,"d"],["탐구",0,2,"d"]]},{"id":"ko-2-4","level":2,"words":[["자전축",4,0,"a"],["태양전지",2,1,"d"],["생태계",2,0,"a"],["온도계",0,2,"d"],["온실",0,2,"a"]]},{"id":"ko-2-5","level":2,"words":[["열에너지",0,3,"a"],["에너지",0,4,"d"],["전기에너지",2,0,"a"],["자전",1,0,"d"],["기후변화",2,1,"d"]]},{"id":"ko-2-6","level":2,"words":[["산림",0,2,"a"],["산호초",0,2,"d"],["초과",2,2,"a"],["과학자",2,3,"d"],["금속 활자",4,0,"a"]]},{"id":"ko-3-1","level":3,"words":[["생명",0,1,"a"],["생물학",0,1,"d"],["학교생활",2,1,"a"],["유물",1,0,"a"],["재생에너지",1,3,"d"],["지구",5,3,"a"]]},{"id":"ko-3-2","level":3,"words":[["수학",1,2,"a"],["과학",0,3,"d"],["과일",0,3,"a"],["수분",1,2,"d"],["영양분",2,0,"a"],["양분",2,1,"d"]]},{"id":"ko-3-3","level":3,"words":[["전력",0,2,"a"],["전기",0,2,"d"],["일기",1,1,"a"],["일식",1,1,"d"],["휴식",2,0,"a"],["휴일",2,0,"d"]]},{"id":"ko-3-4","level":3,"words":[["태양",3,0,"a"],["태양계",2,1,"d"],["태양전지",2,1,"a"],["나머지",0,4,"d"],["전기회로",2,3,"d"],["회로",4,3,"a"]]},{"id":"ko-3-5","level":3,"words":[["예금",1,2,"a"],["공예",0,2,"d"],["목공",0,1,"a"],["금속 활자",1,3,"d"],["자연",4,3,"a"],["학교생활",3,0,"a"]]},{"id":"ko-3-6","level":3,"words":[["서점",1,0,"a"],["독서",0,0,"d"],["점자",1,1,"d"],["자전축",2,1,"a"],["저축 목표",1,3,"d"],["목판",3,3,"a"]]},{"id":"en-1-1","level":1,"words":[["red",3,0,"a"],["bird",0,2,"d"],["star",0,0,"d"],["rain",2,2,"a"]]},{"id":"en-1-2","level":1,"words":[["cup",2,1,"a"],["map",0,3,"d"],["cat",2,1,"d"],["swim",0,0,"a"]]},{"id":"en-1-3","level":1,"words":[["hat",1,1,"a"],["shoe",0,1,"d"],["bed",3,0,"a"],["dog",3,2,"d"]]},{"id":"en-1-4","level":1,"words":[["milk",4,0,"a"],["ball",2,2,"d"],["bus",2,2,"a"],["fish",0,4,"d"]]},{"id":"en-1-5","level":1,"words":[["door",1,0,"a"],["box",0,1,"d"],["tree",0,3,"d"],["pen",3,2,"a"]]},{"id":"en-1-6","level":1,"words":[["jump",3,0,"a"],["help",0,3,"d"],["sun",2,1,"d"],["shoe",0,2,"a"]]},{"id":"en-2-1","level":2,"words":[["chair",1,0,"a"],["table",0,2,"d"],["green",0,4,"d"],["clean",4,0,"a"],["clock",1,0,"d"]]},{"id":"en-2-2","level":2,"words":[["water",2,1,"a"],["bread",1,5,"d"],["plant",0,2,"d"],["under",5,3,"a"],["happy",0,0,"a"]]},{"id":"en-2-3","level":2,"words":[["bag",0,6,"a"],["book",0,6,"d"],["milk",3,3,"a"],["small",2,3,"d"],["apple",6,0,"a"]]},{"id":"en-2-4","level":2,"words":[["table",3,0,"a"],["cat",1,0,"d"],["clean",1,0,"a"],["apple",3,1,"d"],["under",0,4,"d"]]},{"id":"en-2-5","level":2,"words":[["plant",2,3,"a"],["hat",1,5,"d"],["happy",0,3,"d"],["water",0,7,"d"],["fish",0,0,"a"]]},{"id":"en-2-6","level":2,"words":[["green",4,0,"a"],["pen",3,2,"d"],["sun",2,4,"d"],["small",2,4,"a"],["chair",0,6,"d"]]},{"id":"en-3-1","level":3,"words":[["before",4,0,"a"],["garden",0,5,"d"],["flower",0,1,"d"],["library",1,1,"a"],["yellow",1,7,"d"],["compare",3,3,"d"]]},{"id":"en-3-2","level":3,"words":[["listen",8,0,"a"],["friend",4,5,"d"],["question",6,0,"a"],["pencil",4,7,"d"],["because",0,2,"d"],["school",2,1,"a"]]},{"id":"en-3-3","level":3,"words":[["school",4,0,"a"],["window",0,4,"d"],["flower",0,1,"a"],["rain",0,6,"d"],["pencil",2,2,"a"],["listen",2,0,"d"]]},{"id":"en-3-4","level":3,"words":[["clock",3,3,"a"],["book",2,5,"d"],["because",1,3,"d"],["yellow",7,2,"a"],["tree",2,0,"a"],["garden",0,1,"d"]]},{"id":"en-3-5","level":3,"words":[["red",5,5,"a"],["dog",5,7,"d"],["bread",4,5,"d"],["before",6,0,"a"],["friend",8,0,"a"],["compare",0,1,"d"]]},{"id":"en-3-6","level":3,"words":[["door",4,5,"a"],["bird",1,5,"d"],["window",0,7,"d"],["question",2,0,"a"],["jump",1,1,"d"],["swim",2,3,"d"]]}];
const crosswordGame147=lang=>'crossword-'+lang;
for(const lang of ['ko','en'])gameCatalog.push({id:crosswordGame147(lang),name:lang==='ko'?'한글 가로세로 낱말퍼즐':'영어 가로세로 낱말퍼즐',grouped:true,missions:crosswordBoards147.filter(b=>b.id.startsWith(lang+'-')).map(b=>b.id)});
const crosswordLang147=b=>b.id.split('-')[0];
function crosswordNormalize147(v,lang){const text=String(v??'').normalize('NFC').trim().replace(/\s+/g,'').replace(/[.!?。]+$/,'');return lang==='en'?text.toLowerCase():text}
const crosswordKey147=b=>'crossword147:'+b.id;
const crosswordClueOverrides147={'습도':'공기가 얼마나 축축한지 나타내는 정도.','화산재':'땅속의 뜨거운 물질이 분출할 때 함께 나오는 아주 작은 암석 조각.','생태':'살아 있는 존재가 주변 조건에 적응하며 살아가는 모습.','생물':'살아 있는 존재를 통틀어 이르는 말.','식물':'대부분 햇빛을 이용해 스스로 양분을 만드는 살아 있는 존재.','오염물질':'공기나 물, 땅에 나쁜 영향을 주는 물질.','열에너지':'물질을 구성하는 입자의 운동과 관련된 일을 할 수 있는 능력.','전기에너지':'전류가 흐르며 기계나 전등을 작동시킬 수 있는 능력.','전력':'전류가 흐를 때 단위 시간당 하는 일의 양.','태양계':'지구에 빛과 열을 주는 별과 그 주위를 도는 천체들의 모임.'};
function crosswordDefinition147(lang,word){
 if(lang==='ko'&&crosswordClueOverrides147[word])return crosswordClueOverrides147[word];
 const entry=lang==='ko'?glossaryEntries110().find(r=>r.word===word):englishWordPuzzleBank121.find(r=>r.word===word);
 return entry?.meaning||crosswordExtra147[word]||'';
}
function crosswordLayout147(b){
 const lang=crosswordLang147(b),cells=new Map(),words=b.words.map(([word,r,c,d],i)=>{
  const letters=Array.from(crosswordNormalize147(word,lang)),coords=letters.map((_,j)=>[r+(d==='d'?j:0),c+(d==='a'?j:0)]);
  coords.forEach(([y,x],j)=>{const key=y+','+x,cell=cells.get(key)||{letter:letters[j],owners:[]};cell.owners.push(i);cells.set(key,cell)});
  return {word,r,c,d,letters,coords,clue:crosswordDefinition147(lang,word)}
 });
 const starts=[...new Set(words.map(w=>w.r+','+w.c))].sort((a,b)=>{const [ar,ac]=a.split(',').map(Number),[br,bc]=b.split(',').map(Number);return ar-br||ac-bc});
 words.forEach(w=>w.number=starts.indexOf(w.r+','+w.c)+1);
 return {words,cells,width:Math.max(...words.flatMap(w=>w.coords.map(p=>p[1])))+1,height:Math.max(...words.flatMap(w=>w.coords.map(p=>p[0])))+1,starts}
}
function crosswordReady147(p,lang,day=today(),e=null){
 if(!['ko','en'].includes(lang))return false;
 const saved=p.games?.[crosswordGame147(lang)];
 if(Array.isArray(saved)&&(saved.includes('access')||gameProgress(p,crosswordGame147(lang)).length))return true;
 const evidence=e||playgroundEvidence128(p,day);
 return (lang==='ko'?evidence.reading.stage:playgroundSkill135(evidence,'englishwords').stage)>=3;
}
function crosswordLaunch147(lang){
 return '<aside class="crossword-launch147"><strong>가로세로 낱말퍼즐 · 고레벨</strong><p>뜻을 읽고 답을 직접 써요. 가로와 세로 글자가 서로 만나요.</p>'+(crosswordReady147(state,lang)?'<button type="button" onclick="crosswordMenu147(\''+lang+'\')">가로세로 낱말퍼즐 시작</button>':'<small>독립 '+(lang==='ko'?'문해력':'영어 읽기')+' 확장 단계부터 열려요.</small>')+'</aside>';
}
function crosswordRead147(b,profile=activeProfile){
 const d=readDraft(profile,crosswordKey147(b)); if(!d)return {answers:{},selected:0,input:''};
 try{
  const {words}=crosswordLayout147(b),a=JSON.parse(d['cw-solved']||'{}'),answers={};
  if(!a||typeof a!=='object'||Array.isArray(a))return {answers:{},selected:0,input:''};
  for(const [i,v] of Object.entries(a))if(/^\d+$/.test(i)&&words[Number(i)]&&typeof v==='string'&&crosswordNormalize147(v,crosswordLang147(b))===crosswordNormalize147(words[Number(i)].word,crosswordLang147(b)))answers[Number(i)]=v;
  const selected=Number(d['cw-selected']);return {answers,selected:Number.isInteger(selected)&&words[selected]?selected:0,input:typeof d['cw-answer']==='string'?d['cw-answer'].slice(0,40):''}
 }catch{return {answers:{},selected:0,input:''}}
}
function crosswordLevel147(p,lang){return Math.min(3,1+Math.floor(gameProgress(p,crosswordGame147(lang)).length/3))}
function crosswordMenuBoards147(p,lang,day=today()){
 const level=crosswordLevel147(p,lang),done=new Set(gameProgress(p,crosswordGame147(lang))),learned=new Set(lang==='ko'?wordPuzzleLearned119(p,day).map(x=>x.word):englishPuzzleLearned121(p,day).map(x=>englishPuzzleCase121(x.id)?.word));
 const score=b=>b.words.filter(w=>learned.has(w[0])).length;
 // In-progress first, then new boards at current level; prioritize learned +
 // discovery mix, never repeat a completed board before available new boards.
 const all=crosswordBoards147.filter(b=>crosswordLang147(b)===lang&&b.level<=level);
 return all.sort((a,b)=>Number(done.has(a.id))-Number(done.has(b.id))||b.level-a.level||Number(score(b)>0&&score(b)<b.words.length)-Number(score(a)>0&&score(a)<a.words.length)||score(b)-score(a)||a.id.localeCompare(b.id))
}
let crosswordRun147=null;
function crosswordParentMenu147(lang){return lang==='ko'?wordPuzzleMenu119():englishWordPuzzleMenu121()}
function crosswordMenu147(lang){
 if(!miniAllowed()||!crosswordReady147(state,lang)||!flushDrafts79())return false;
 const id=crosswordGame147(lang),old=state.games;
 if(!Array.isArray(old?.[id])||!old[id].length){
  state.games={...(old||{}),[id]:['access']};
  if(!save(true)){if(old===undefined)delete state.games;else state.games=old;studySaveRetrySafe();draftWarn('놀이 해금을 저장하지 못했어요. 다시 시도해 주세요.');return false}
 }
 stopVoice();draftReset();current=null;practiceSession=null;miniScreen=null;preschoolSession=null;crosswordRun147=null;
 const done=new Set(gameProgress(state,id)),level=crosswordLevel147(state,lang),available=crosswordMenuBoards147(state,lang);
 const learned=new Set(lang==='ko'?wordPuzzleLearned119(state,today()).map(x=>x.word):englishPuzzleLearned121(state,today()).map(x=>englishPuzzleCase121(x.id)?.word));
 const rows=available.map(b=>({b,d:crosswordRead147(b),count:b.words.filter(w=>learned.has(w[0])).length})).sort((a,b)=>Number(Object.keys(b.d.answers).length>0&&!done.has(b.b.id))-Number(Object.keys(a.d.answers).length>0&&!done.has(a.b.id)));
 $('app').innerHTML='<section class="crossword-menu147"><button type="button" onclick="crosswordParentMenu147(\''+lang+'\')">← 낱말 퍼즐</button><h2>'+(lang==='ko'?'한글':'영어')+' 가로세로 낱말퍼즐</h2><p>고레벨 놀이터 · 주관식 · 탐험 레벨 '+level+'</p><progress value="'+done.size+'" max="18" aria-label="완성 퍼즐"></progress><p class="muted">완성 '+done.size+'/18 · 퍼즐 3개를 완성하면 다음 난이도가 열려요. 첫 완료에만 별 1개, 학습 점수와 코인은 그대로예요.</p><div class="crossword-menu-grid147">'+rows.map(({b,d,count})=>'<article class="game-card"><strong>'+['','도전','확장','심화'][b.level]+' '+b.id.split('-')[2]+'</strong><p>'+b.words.length+'낱말 · '+(count?'학습 연결 '+count+'개':'새 어휘 탐험')+'</p><button type="button" data-crossword147="'+b.id+'" onclick="openCrossword147(\''+b.id+'\')">'+(done.has(b.id)?'다시 도전':Object.keys(d.answers).length||d.input?'이어 하기':'시작')+'</button></article>').join('')+'</div></section>';screenStart();return true
}
function openCrossword147(id){
 const b=crosswordBoards147.find(x=>x.id===id);if(!b||!miniAllowed()||!crosswordReady147(state,crosswordLang147(b))||!flushDrafts79()||b.level>crosswordLevel147(state,crosswordLang147(b)))return false;
 const existing=crosswordRead147(b),done=gameProgress(state,crosswordGame147(crosswordLang147(b))).includes(id);
 if(done&&Object.keys(existing.answers).length===b.words.length&&!removeDraft(activeProfile,crosswordKey147(b)))return false;
 stopVoice();draftReset();current=null;practiceSession=null;miniScreen=null;preschoolSession=null;
 crosswordRun147={b,profile:activeProfile,...(done&&Object.keys(existing.answers).length===b.words.length?{answers:{},selected:0,input:''}:existing)};
 renderCrossword147('',true);return true
}
function crosswordActive147(){return crosswordRun147&&crosswordRun147.profile===activeProfile&&!parentMode&&!!$('crossword-board147')}
function crosswordFeedback147(m){if($('cw-feedback'))$('cw-feedback').textContent=m}
function crosswordPersist147(next){
 const s=crosswordRun147;
 if(!writeDraft(activeProfile,crosswordKey147(s.b),{'cw-solved':JSON.stringify(next.answers),'cw-selected':String(next.selected),'cw-answer':next.input||''})){crosswordFeedback147('임시 저장 실패 · 다시 시도해 주세요.');return false}
 Object.assign(s,next);return true
}
function crosswordSelect147(i){
 if(!crosswordActive147()||holdLearning()||!flushDrafts79())return;
 const s=crosswordRun147;if(!Number.isInteger(i)||!s.b.words[i]||Object.hasOwn(s.answers,i))return;
 stopRecognition();if(crosswordPersist147({answers:s.answers,selected:i,input:''})){renderCrossword147();$('cw-answer')?.focus({preventScroll:true})}
}
function crosswordSubmit147(){
 if(!crosswordActive147()||holdLearning()||!flushDrafts79())return;
 const s=crosswordRun147,lang=crosswordLang147(s.b),w=s.b.words[s.selected]?.[0],answer=$('cw-answer')?.value||'';
 if(Object.keys(s.answers).length===s.b.words.length){crosswordFinish147();return}
 if(!w||Object.hasOwn(s.answers,s.selected))return;
 if(crosswordNormalize147(answer,lang)!==crosswordNormalize147(w,lang)){crosswordFeedback147('뜻과 교차 글자를 다시 확인해 보세요.');return}
 const answers={...s.answers,[s.selected]:answer},next=s.b.words.findIndex((_,i)=>!Object.hasOwn(answers,i));
 if(!crosswordPersist147({answers,selected:next<0?s.selected:next,input:''}))return;
 stopRecognition();if(next<0)crosswordFinish147();else renderCrossword147('맞았어요! 연결된 글자가 채워졌어요.');
}
function crosswordFinish147(){
 const s=crosswordRun147;if(!crosswordActive147()||Object.keys(s.answers).length!==s.b.words.length)return;
 const r=saveGameReward81(crosswordGame147(crosswordLang147(s.b)),s.b.id);
 if(!r.ok){renderCrossword147(rewardRetryMessage81(r.retry));return}
 renderCrossword147(r.earned?'퍼즐 완성! 별 1개를 받았어요.':'퍼즐 완성! 이미 받은 보상은 그대로예요.');
}
function crosswordVoice147(){
 if(!crosswordActive147()||Object.hasOwn(crosswordRun147.answers,crosswordRun147.selected))return;
 stopRecognition();stopSpeechPlayback();const R=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!R){crosswordFeedback147('이 기기는 음성 입력을 지원하지 않아요. 자판으로 써 주세요.');return}
 const r=new R(),s=crosswordRun147,index=s.selected;activeRecognition=r;r.lang=crosswordLang147(s.b)==='ko'?'ko-KR':'en-US';
 r.onresult=e=>{if(activeRecognition!==r||!crosswordActive147()||crosswordRun147!==s||s.selected!==index||!$('cw-answer'))return;$('cw-answer').value=e.results[0][0].transcript.slice(0,40);if(draftSaveId('cw-answer'))crosswordFeedback147('인식한 답을 확인하고 제출해 주세요.')};
 r.onerror=()=>{if(activeRecognition===r&&crosswordActive147())crosswordFeedback147('음성 입력에 실패했어요. 자판으로 입력할 수 있어요.')};
 r.onend=()=>{if(activeRecognition===r)activeRecognition=null};
 try{r.start()}catch{if(activeRecognition===r)activeRecognition=null;crosswordFeedback147('마이크를 사용할 수 없어요. 자판으로 입력해 주세요.')}
}
function renderCrossword147(message='',first=false){
 const s=crosswordRun147;if(!s||s.profile!==activeProfile)return;
 const b=s.b,lang=crosswordLang147(b),{words,cells,width,height,starts}=crosswordLayout147(b),completed=Object.keys(s.answers).length===words.length,awarded=gameProgress(state,crosswordGame147(lang)).includes(b.id);
 const board=Array.from({length:width*height},(_,i)=>{const key=Math.floor(i/width)+','+i%width,cell=cells.get(key);if(!cell)return '<span class="cw-empty147" aria-hidden="true"></span>';
  const filled=cell.owners.some(x=>Object.hasOwn(s.answers,x)),focus=cell.owners.includes(s.selected),n=starts.indexOf(key)+1;return '<span class="cw-cell147'+(focus?' cw-focus147':'')+'">'+(n?'<small>'+n+'</small>':'')+'<b>'+(filled?miniEsc(lang==='en'?cell.letter.toUpperCase():cell.letter):'')+'</b></span>'}).join('');
 const clue=w=>'<button type="button" class="cw-clue147" data-cw-index="'+words.indexOf(w)+'" aria-pressed="'+(words.indexOf(w)===s.selected)+'" '+(Object.hasOwn(s.answers,words.indexOf(w))?'disabled':'')+' onclick="crosswordSelect147('+words.indexOf(w)+')"><span>'+w.number+'. '+miniEsc(w.clue)+'</span><small>'+(Object.hasOwn(s.answers,words.indexOf(w))?'완성':w.letters.length+'글자')+'</small></button>';
 const cur=words[s.selected],dir=cur.d==='a'?'가로':'세로';
 $('app').innerHTML='<section id="crossword-board147" class="crossword-board147"><button type="button" onclick="crosswordMenu147(\''+lang+'\')">← 퍼즐 목록</button><h2>가로세로 낱말퍼즐</h2><p>'+Object.keys(s.answers).length+'/'+words.length+'개 완성</p><div class="cw-grid147" style="--cw-cols:'+width+'" role="img" aria-label="가로세로 퍼즐, 가로 '+width+'칸 세로 '+height+'칸">'+board+'</div>'+
 (!completed?'<div class="cw-answer147"><strong>'+dir+' '+cur.number+'번 · '+miniEsc(cur.clue)+'</strong><p class="muted">'+cur.letters.length+'글자 · 겹친 글자를 단서로 답을 써요.</p><form onsubmit="crosswordSubmit147();return false"><label for="cw-answer">내 답</label><input id="cw-answer" type="text" maxlength="40" autocomplete="off" autocapitalize="off" lang="'+lang+'" spellcheck="false"><input type="hidden" id="cw-solved"><input type="hidden" id="cw-selected"><div class="cw-actions147"><button type="button" onclick="crosswordVoice147()">🎙 말로 답하기</button><button type="submit">확인</button></div></form></div>':'<div class="cw-answer147">'+(awarded?'<strong>모든 낱말을 완성했어요!</strong>':'<button type="button" onclick="crosswordSubmit147()">완료 저장 다시 시도</button>')+'</div>')+'<p id="cw-feedback" role="status">'+miniEsc(message)+'</p><div class="cw-clues147"><div><h3>가로 열쇠</h3>'+words.filter(w=>w.d==='a').sort((a,b)=>a.number-b.number).map(clue).join('')+'</div><div><h3>세로 열쇠</h3>'+words.filter(w=>w.d==='d').sort((a,b)=>a.number-b.number).map(clue).join('')+'</div></div>'+(completed&&awarded?'<button type="button" onclick="crosswordMenu147(\''+lang+'\')">다른 퍼즐 도전</button>':'')+'</section>';
 draftReset();if(!completed){draftBind({key:crosswordKey147(b),ids:['cw-solved','cw-selected','cw-answer']});$('cw-solved').value=JSON.stringify(s.answers);$('cw-selected').value=String(s.selected);$('cw-answer').value=s.input||'';draftGroups[0].baseline=JSON.stringify(draftValues(draftGroups[0]))}
 if(first)screenStart()
}
