const gameCatalog=[{id:'market',name:'꼬마 사장님',missions:['change'],open:'shop()'},{id:'travel',name:'영어 여행',missions:['0','1','2','3'],open:'englishGame()'}];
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
function miniAllowed(){return !parentMode&&!preschoolActive()&&!holdLearning()}
function miniPersist(id,next){
 if(!validMiniSession(id,next))return {ok:false,earned:false};
 const prev=state.miniGameSessions,prevGames=state.games,prevStars=state.stars;
 // Copy both maps so a failed write cannot mutate the old in-memory data.
 state.miniGameSessions={...(prev||{}),[id]:{...(prev?.[id]||{}),[next.mission]:next}};state.games={...(prevGames||{})};
 const earned=miniFinished(id,next)&&awardMission(state,id,next.mission);
 if(!save(true)){state.stars=prevStars;if(prev===undefined)delete state.miniGameSessions;else state.miniGameSessions=prev;if(prevGames===undefined)delete state.games;else state.games=prevGames;return {ok:false,earned:false,retry:studySaveRetrySafe()}}
 return {ok:true,earned}
}
function miniAvailable(id){
 const cases=miniCasesForGrade(id,grade(today())),pending=Object.values(state.miniGameSessions?.[id]||{}).filter(s=>!miniFinished(id,s)).map(s=>miniCase(id,s.mission)).filter(c=>c&&!cases.some(x=>x.id===c.id));
 return [...pending,...cases]
}
function miniGameMenu(id){
 if(parentMode||preschoolActive())return;const def=miniGameDefinitions.find(x=>x.id===id);if(!def)return;stopVoice();draftReset();current=null;practiceSession=null;miniScreen=null;
 const pending=state.miniGameSessions?.[id],done=gameProgress(state,id),cases=miniAvailable(id);
 $('app').innerHTML='<section><button onclick="gameHub()">← 놀이터</button><h2>'+def.icon+' '+def.name+'</h2><p>'+def.description+' 시간 제한은 없어요.</p><p class="muted">미션마다 처음 완료했을 때 별 1개만 받아요. 다시 놀아도 별이 늘지 않아요.</p><div class="mission-grid">'+cases.map(c=>{const active=pending?.[c.id]&&!miniFinished(id,pending[c.id]),title=c.name||c.title;return '<article class="game-card playground-mission">'+playgroundScene83(id)+'<h3>'+miniEsc(title)+'</h3><p class="playground-tag">'+(active?(done.includes(c.id)?'다시 도전 중':'진행 중'):done.includes(c.id)?'🏅 완료':'새로운 미션')+'</p>'+(active&&validMiniSession(id,pending[c.id])?miniProgress83(id,pending[c.id]):'')+'<button onclick="openMiniGame(\''+id+'\',\''+c.id+'\')">'+(active?'이어 하기':done.includes(c.id)?'다시 도전':'미션 시작')+'</button></article>'}).join('')+'</div></section>'
}
function openMiniGame(id,mission){
 if(!miniAllowed()||!miniAvailable(id).some(c=>c.id===mission))return;
 const c=miniCase(id,mission),p=state.miniGameSessions?.[id]?.[mission];let next=p?.mission===mission&&!miniFinished(id,p)&&validMiniSession(id,p)?p:miniInitial(id,c);
 if(next!==p){const saved=miniPersist(id,next);if(!saved.ok){alert(rewardRetryMessage81(saved.retry));return}}miniScreen={id,mission,profile:activeProfile};stopVoice();draftReset();current=null;practiceSession=null;renderMini()
}
function miniAct(action){
 if(!miniScreen||miniScreen.profile!==activeProfile||!$('mini-game-board')||!miniAllowed())return;
 const id=miniScreen.id,s=state.miniGameSessions?.[id]?.[miniScreen.mission],r=miniTransition(id,s,action);
 if(r.next===s){$('mini-status').textContent=r.message;return}
 const result=miniPersist(id,r.next);
 if(!result.ok){$('mini-status').textContent=rewardRetryMessage81(result.retry);return}
 renderMini(result.earned?'별 1개를 받았어요!':r.message)
}
function miniEsc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderMini(message=''){
 if(!miniScreen||miniScreen.profile!==activeProfile||parentMode||preschoolActive())return;
 const id=miniScreen.id,s=state.miniGameSessions?.[id]?.[miniScreen.mission],c=miniCase(id,s?.mission);if(!c||!validMiniSession(id,s))return;
 const def=miniGameDefinitions.find(x=>x.id===id),complete=miniFinished(id,s);let board='';
 if(id==='maze'){
  const {width,goal}=miniMazePositions(c),pos=s.path.at(-1);
  const dirs=['up','down','left','right'],targets=new Set(complete?[]:dirs.map(d=>miniMazeNeighbor(c,pos,d)).filter(x=>x!==null));
  board='<p>로봇을 보물 상자까지 이동시켜요. 빛나는 옆 칸을 누르거나 방향 버튼을 사용해요.</p><div class="maze-grid maze-explore83" style="--maze-columns:'+width+'" role="group" aria-label="미로 지도, 로봇 위치 '+(Math.floor(pos/width)+1)+'행 '+(pos%width+1)+'열">'+c.rows.join('').split('').map((cell,i)=>{const move=targets.has(i),label=(Math.floor(i/width)+1)+'행 '+(i%width+1)+'열로 이동';return '<span class="maze-cell '+(cell==='#'?'wall':s.path.includes(i)?'trail':'open')+(i===pos?' robot':'')+(i===goal?' maze-goal':'')+(move?' maze-target':'')+'" '+(move?'data-maze-target="'+i+'" role="button" tabindex="0" aria-label="'+label+'" onclick="mazeTap83('+i+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();mazeTap83('+i+')}"':'aria-hidden="true"')+'>'+(i===pos?'🤖':i===goal?'🎁':cell==='#'?'🌳':cell==='S'?'🏁':move?'·':'')+'</span>'}).join('')+'</div><div class="maze-controls">'+[['up','↑ 위'],['left','← 왼쪽'],['down','↓ 아래'],['right','→ 오른쪽']].map(([d,label])=>'<button '+(complete?'disabled':'')+' onclick="miniAct(\''+d+'\')">'+label+'</button>').join('')+'<button class="maze-undo" '+(complete||s.path.length===1?'disabled':'')+' onclick="miniAct(\'undo\')">한 칸 되돌리기</button></div><p>지나온 칸 '+(s.path.length-1)+'개</p>'
 }else if(id==='pairs'){
  const rows=miniPairRows(c),order=miniPairOrder(c);
  board='<p>왼쪽 영어 카드부터 누른 다음 알맞은 우리말 뜻을 골라요.</p><p>찾은 짝 <strong>'+s.matched.length+'/4</strong></p><div class="pair-grid"><div><h3>영어</h3>'+rows.map((r,i)=>'<div class="pair-word"><button data-pair="e'+i+'" lang="en" aria-pressed="'+String(s.selected===i)+'" '+(s.matched.includes(i)?'disabled':'')+' onclick="miniAct(\'e'+i+'\')">'+(s.matched.includes(i)?'✓ ':'')+miniEsc(r.phrase)+'</button><button class="pair-listen" aria-label="'+miniEsc(r.phrase)+' 듣기" onclick="miniListen('+i+')">🔊</button></div>').join('')+'</div><div><h3>우리말</h3>'+order.map(i=>'<button data-pair="k'+i+'" '+(s.matched.includes(i)?'disabled':'')+' onclick="miniAct(\'k'+i+'\')">'+(s.matched.includes(i)?'✓ ':'')+miniEsc(rows[i].meaning)+'</button>').join('')+'</div></div>'
 }else{
  const info=miniDetective(c);board='<div id="mini-reading-art"></div><p class="mini-case-question">'+miniEsc(info.v.prompt)+'</p><div class="mini-audio-controls"><button onclick="miniReadDetective83(\'question\')">🔊 질문 듣기</button><button onclick="miniReadDetective83(\'clues\')">🔊 단서 듣기</button></div><p>'+(s.stage===0?'1. '+miniEsc(c.cluePrompt||'답을 알려 주는 문장을 먼저 골라요.'):'2. 찾은 단서를 바탕으로 답을 골라요.')+'</p><div class="clue-grid">'+info.lines.map((line,i)=>'<button data-clue="'+i+'" '+(s.stage!==0?'disabled':'')+' class="'+(s.clue===i?'clue-chosen':'')+'" onclick="miniAct(\'c'+i+'\')">'+(s.clue===i?'✅ ':'')+miniEsc(line)+'</button>').join('')+'</div>'+(s.stage>0?'<div class="answer-choices">'+info.opts.map((a,i)=>'<button data-answer="'+i+'" '+(complete?'disabled':'')+' onclick="miniAct(\'a'+i+'\')">'+miniEsc(a)+'</button>').join('')+'</div>':'')+(complete?'<p>'+miniEsc(info.v.ex)+'</p>':'')+'<p class="muted">사실 지문 출처: '+miniEsc(info.r.source)+'</p>'
 }
 $('app').innerHTML='<section id="mini-game-board"><button onclick="miniGameMenu(\''+id+'\')">← 미션 목록</button><h2>'+def.icon+' '+miniEsc(c.name||c.title)+'</h2>'+miniProgress83(id,s)+board+(complete?'<div class="mini-finish83" aria-hidden="true">'+explorerPortrait(profileCharacter(activeProfile),profileAccessory(activeProfile),true,profileBackground(activeProfile),'celebrate')+'<span>🎉</span></div>':'')+'<p id="mini-status" role="status" class="mini-status">'+miniEsc(complete?'🎉 미션 완료! '+message:message)+'</p>'+(complete?'<button onclick="openMiniGame(\''+id+'\',\''+c.id+'\')">다시 도전</button>':'<button onclick="miniGameMenu(\''+id+'\')">잠시 쉬기</button>')+'</section>';
 if(id==='detective')$('mini-reading-art').innerHTML=questionArt({q:miniDetective(c).v.prompt,contentId:c.topic},'문해력')
}
function miniListen(i){if(miniScreen?.id!=='pairs'||!$('mini-game-board')||parentMode)return;const c=miniCase('pairs',miniScreen.mission),r=c&&miniPairRows(c)[i];if(r)speak(r.phrase,'en-US')}
function miniGameSummary(s){return miniGameDefinitions.map(g=>({id:g.id,name:g.name,icon:g.icon,completed:gameProgress(s,g.id).length,total:g.missions.length}))}

// v0.38 original vector illustrations: kept in code so offline sprite states and
// map construction change together. The six identity indices and old reward IDs are unchanged.
const explorerNames=['새싹','토끼','여우','부엉이','고양이','곰','숲 탐험가','별빛 탐험가','과학 탐험가','책별 탐험가','판다','펭귄','사자','강아지'];
const explorerAccessories=['기본','탐험 모자','별 배지','목도리','동그란 안경','꽃 머리띠','음악 헤드폰','우주 헬멧','탐험 가방','무지개 리본'];
const explorerBackgrounds=['기본 배경','푸른 숲','별빛 밤','바닷가','벚꽃 정원','도서관','우주 여행','눈꽃 마을'];
const explorerColors=[
 ['#d6f2cf','#68ad64','#eaf7d7','#287b59'],
 ['#fbe3eb','#fff6ec','#f7c9d9','#627ed4'],
 ['#ffe6bf','#e88b49','#fff3d3','#297d9b'],
 ['#e8dff6','#a98bca','#fff1d6','#4669a2'],
 ['#fdeacb','#f3c16c','#fff2d2','#9b69c4'],
 ['#e9dfd3','#ac805f','#f5dec4','#4a9a85'],
 ['#e0f2dc','#f1c5a1','#fff2db','#6eae72'],
 ['#f5e0f0','#9b684f','#e4b695','#987de0'],
 ['#d9edfc','#dca37c','#fbe2c2','#4a9db8'],
 ['#fff0cb','#e6b282','#ffdfbd','#dd8a7c'],
 ['#d9eee0','#f9f7f1','#f7d6cb','#55ab8f'],
 ['#d7ebfb','#344e66','#ffffff','#6385cd'],
 ['#ffebc6','#eab054','#fff0d7','#d88454'],
 ['#e4ebff','#c08c65','#f8dfb8','#6b98c8']
];
function explorerPortrait(index,accessory=0,decorative=true,background=0,motion='static'){
 const i=Number.isInteger(index)&&index>=0&&index<explorerNames.length?index:0,a=Number.isInteger(accessory)&&accessory>=0&&accessory<explorerAccessories.length?accessory:0,b=Number.isInteger(background)&&background>=0&&background<explorerBackgrounds.length?background:0, [bg,fur,light,coat]=explorerColors[i],ink='#374b58';
 const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="2.5" stroke-linejoin="round" '+extra+'/>';
 let ears='',head='',face='',tail='';
 if(i===0){
  ears=path('M80 55 Q51 52 43 13 Q68 12 80 42 Q88 13 120 12 Q119 42 88 56Z','#69b86f')+'<path d="M80 52 Q79 28 61 23 M83 49 Q98 26 108 23" fill="none" stroke="#378960" stroke-width="3" stroke-linecap="round"/>';
  head='<ellipse cx="80" cy="77" rx="42" ry="38" fill="#bce399" stroke="'+ink+'" stroke-width="2.5"/>';
 }else if(i===1){
  ears=path('M48 65 Q32 22 49 7 Q68 9 72 53Z',fur)+path('M90 55 Q94 9 111 7 Q129 19 113 66Z',fur)+'<path d="M53 48 Q44 21 51 17 Q61 26 63 53 M99 51 Q103 21 111 18 Q118 26 109 53" fill="#efb2c4"/>';
  head='<ellipse cx="80" cy="78" rx="43" ry="36" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/>';
 }else if(i===2){
  ears=path('M41 68 L31 25 Q34 16 44 24 L70 49 M93 49 L118 22 Q126 19 128 27 L119 67',fur)+path('M40 29 L55 51 L45 54','#f8cfc1')+path('M120 29 L105 51 L116 54','#f8cfc1');
  tail=path('M112 130 Q146 124 140 96 Q151 108 152 126 Q150 143 121 145Z',fur)+'<path d="M140 96 Q151 108 152 126 L139 123 Q143 109 140 96" fill="'+light+'"/>';
  head=path('M39 70 Q39 43 80 43 Q121 43 121 70 L125 86 Q104 112 80 112 Q56 112 35 86Z',fur)+path('M38 84 Q58 69 80 88 Q102 69 122 84 Q106 110 80 112 Q54 110 38 84Z',light);
 }else if(i===3){
  ears=path('M43 62 L41 35 L64 48 M96 48 L119 35 L117 62',fur);
  head=path('M36 78 Q36 43 80 43 Q124 43 124 78 Q124 112 80 112 Q36 112 36 78Z',fur)+'<ellipse cx="60" cy="73" rx="22" ry="23" fill="'+light+'"/><ellipse cx="100" cy="73" rx="22" ry="23" fill="'+light+'"/>';
  face='<path d="M74 84 L86 84 L80 95Z" fill="#e8a846" stroke="'+ink+'" stroke-width="2"/>';
 }else if(i===4){
  ears=path('M41 65 L33 29 Q34 22 41 25 L65 48 M95 48 L119 24 Q127 22 127 30 L120 65',fur)+path('M42 33 L55 50 L44 55','#f2b5ad')+path('M118 33 L105 50 L116 55','#f2b5ad');
  tail='<path d="M118 139 Q149 138 143 109" fill="none" stroke="'+fur+'" stroke-width="15" stroke-linecap="round"/><path d="M118 139 Q149 138 143 109" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/>';
  head='<ellipse cx="80" cy="78" rx="44" ry="37" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><path d="M64 47 L69 57 M80 45 L80 56 M96 47 L91 57" stroke="#be8b40" stroke-width="4" stroke-linecap="round"/>';
  face='<path d="M40 83 L27 80 M40 90 L27 93 M120 83 L133 80 M120 90 L133 93" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/>';
 }else if(i===5){
  ears='<circle cx="43" cy="46" r="19" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><circle cx="117" cy="46" r="19" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><circle cx="43" cy="46" r="10" fill="'+light+'"/><circle cx="117" cy="46" r="10" fill="'+light+'"/>';
  head='<ellipse cx="80" cy="78" rx="44" ry="38" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><ellipse cx="80" cy="90" rx="20" ry="15" fill="'+light+'"/>';
 }else if(i>=6&&i<=9){
  const hair=['#4a3932','#34272d','#55413c','#8b5438'][i-6];
  ears='<circle cx="39" cy="78" r="10" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><circle cx="121" cy="78" r="10" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/>';
  head='<ellipse cx="80" cy="75" rx="41" ry="39" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/>';
  const styles=['M40 66 Q32 24 80 25 Q128 26 120 66 Q109 58 105 46 Q85 64 62 48 Q56 59 40 66Z','M37 82 Q22 22 80 24 Q138 21 123 82 L115 107 L109 58 Q92 64 68 44 Q62 63 47 65 L43 104Z','M40 65 Q33 23 74 25 L85 16 L94 26 Q132 28 120 65 Q108 59 99 43 Q82 55 65 40 Q55 59 40 65Z','M40 66 Q34 29 65 25 Q93 7 115 32 Q135 49 120 75 L113 60 Q91 64 80 41 Q64 63 40 66Z'];
  head+=path(styles[i-6],hair);
  face='<path d="M71 89 Q80 99 89 89" fill="none" stroke="'+ink+'" stroke-width="2.8" stroke-linecap="round"/>';
 }else if(i===10){
  ears='<circle cx="44" cy="43" r="18" fill="#334a56"/><circle cx="116" cy="43" r="18" fill="#334a56"/>';
  head='<ellipse cx="80" cy="78" rx="44" ry="38" fill="#fffdf5" stroke="'+ink+'" stroke-width="2.5"/><ellipse cx="61" cy="73" rx="13" ry="17" fill="#334a56"/><ellipse cx="99" cy="73" rx="13" ry="17" fill="#334a56"/>';
 }else if(i===11){
  head='<ellipse cx="80" cy="79" rx="43" ry="40" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><path d="M42 86 Q42 49 80 61 Q118 49 118 86 Q110 111 80 114 Q49 111 42 86Z" fill="#fffdf8"/>';
  face='<path d="M72 87 L88 87 L80 98Z" fill="#f4b143" stroke="'+ink+'" stroke-width="2"/>';
 }else if(i===12){
  ears=path('M80 24 Q114 20 133 48 Q149 78 130 108 Q113 133 80 127 Q46 133 29 108 Q11 77 27 48 Q46 20 80 24Z','#c77c39')+'<circle cx="47" cy="47" r="13" fill="'+fur+'"/><circle cx="113" cy="47" r="13" fill="'+fur+'"/>';
  head='<ellipse cx="80" cy="78" rx="43" ry="37" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><ellipse cx="80" cy="91" rx="21" ry="13" fill="'+light+'"/>';
 }else{
  ears=path('M48 43 Q17 43 25 94 Q34 109 49 86Z','#95613f')+path('M112 43 Q143 43 135 94 Q126 109 111 86Z','#95613f');
  head='<ellipse cx="80" cy="77" rx="43" ry="38" fill="'+light+'" stroke="'+ink+'" stroke-width="2.5"/><path d="M39 60 Q51 37 72 43 L67 64Z" fill="'+fur+'"/>';
  face='<path d="M72 88 Q80 100 88 88" stroke="'+ink+'" stroke-width="2.5" fill="none"/>';
 }
 const eyes=i>=6&&i<=9?'<circle cx="64" cy="76" r="4.5" fill="'+ink+'"/><circle cx="96" cy="76" r="4.5" fill="'+ink+'"/><ellipse cx="53" cy="87" rx="7" ry="4" fill="#eaa39c" opacity=".6"/><ellipse cx="107" cy="87" rx="7" ry="4" fill="#eaa39c" opacity=".6"/><path d="M78 80 L75 85 L81 85" fill="none" stroke="'+ink+'" stroke-width="1.5" stroke-linecap="round"/>':i===10?'<circle cx="61" cy="73" r="5" fill="#fff"/><circle cx="99" cy="73" r="5" fill="#fff"/><circle cx="61" cy="73" r="3" fill="'+ink+'"/><circle cx="99" cy="73" r="3" fill="'+ink+'"/><path d="M75 87 Q80 92 85 87 M80 91 Q75 97 70 92 M80 91 Q85 97 90 92" fill="none" stroke="'+ink+'" stroke-width="2.5"/>':i===11?'<circle cx="63" cy="74" r="4.5" fill="'+ink+'"/><circle cx="97" cy="74" r="4.5" fill="'+ink+'"/>':i===3?'<circle cx="60" cy="73" r="8" fill="'+ink+'"/><circle cx="100" cy="73" r="8" fill="'+ink+'"/><circle cx="57" cy="70" r="2.5" fill="#fff"/><circle cx="97" cy="70" r="2.5" fill="#fff"/>':'<circle cx="63" cy="74" r="4.8" fill="'+ink+'"/><circle cx="97" cy="74" r="4.8" fill="'+ink+'"/><circle cx="62" cy="72.5" r="1.5" fill="#fff"/><circle cx="96" cy="72.5" r="1.5" fill="#fff"/><ellipse cx="51" cy="86" rx="7" ry="3.5" fill="#e7a49c" opacity=".65"/><ellipse cx="109" cy="86" rx="7" ry="3.5" fill="#e7a49c" opacity=".65"/><path d="M75 84 Q80 87 85 84 M80 87 V91 Q74 96 70 91 M80 91 Q86 96 90 91" fill="none" stroke="'+ink+'" stroke-width="2.4" stroke-linecap="round"/>';
 const body=path('M46 147 Q39 118 62 108 L98 108 Q121 118 114 147Z',coat)+'<path d="M80 113 V145" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M57 123 Q50 134 45 136 M103 123 Q110 134 115 136" fill="none" stroke="'+ink+'" stroke-width="2.5" stroke-linecap="round"/>';
 const accessoryArt=a===1?path('M40 56 Q42 35 80 33 Q118 35 120 56 L124 61 Q80 73 36 61Z','#f2cc67')+'<path d="M55 54 H105" stroke="#c38a3b" stroke-width="6" stroke-linecap="round"/>':a===2?'<path d="M111 116 L114 123 L122 124 L116 130 L117 138 L110 134 L103 138 L104 130 L98 124 L106 123Z" fill="#ffe082" stroke="#9a741c" stroke-width="2"/>':a===3?path('M57 106 Q80 116 103 106 L106 117 Q82 126 55 117Z','#e56e7e')+path('M100 116 L116 131 L106 138 L91 119Z','#e56e7e'):a===4?'<g fill="#eafaff" fill-opacity=".25" stroke="#355c74" stroke-width="3"><circle cx="63" cy="74" r="14"/><circle cx="97" cy="74" r="14"/><path d="M77 74 Q80 71 83 74 M49 72 L40 69 M111 72 L120 69" fill="none"/></g>':a===5?'<path d="M39 55 Q80 30 121 55" fill="none" stroke="#e88caa" stroke-width="6" stroke-linecap="round"/>'+Array.from({length:5},(_,n)=>'<circle cx="'+(55+13*n)+'" cy="'+(46-Math.abs(2-n)*-2)+'" r="6" fill="'+['#f4cb66','#efa4bd','#a9d6a9','#efa4bd','#f4cb66'][n]+'"/>').join(''):a===6?'<path d="M37 75 Q36 31 80 31 Q124 31 123 75" stroke="#6d82c6" stroke-width="7" fill="none"/><rect x="29" y="66" width="15" height="28" rx="6" fill="#6d82c6" stroke="#374b58" stroke-width="2"/><rect x="116" y="66" width="15" height="28" rx="6" fill="#6d82c6" stroke="#374b58" stroke-width="2"/>':a===7?'<circle cx="80" cy="77" r="52" fill="#a8e1f4" fill-opacity=".14" stroke="#6389ac" stroke-width="6"/><path d="M45 48 Q64 33 82 37" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="45" y="113" width="70" height="9" rx="4" fill="#a8c5dc" stroke="#374b58" stroke-width="2"/>':a===8?'<path d="M52 113 L58 143 M108 113 L102 143" stroke="#dba65b" stroke-width="8" stroke-linecap="round"/><rect x="95" y="120" width="24" height="25" rx="6" fill="#e2aa62" stroke="#374b58" stroke-width="2"/>':a===9?path('M79 48 Q48 30 43 50 Q45 68 79 54 Q112 68 117 50 Q111 30 79 48Z','#f3a5bb')+'<circle cx="80" cy="51" r="7" fill="#f8d96c" stroke="#374b58" stroke-width="2"/>':'';
 // The actor (including equipped accessories) moves together. Eye shapes
 // share an independently animated group, while background and shadow stay still.
 const eyeCount=(i>=6&&i<=9||i===11)?2:4,eyeTags=[...eyes.matchAll(/<circle\b[^>]*\/>/g)],eyeEnd=eyeTags[Math.min(eyeCount,eyeTags.length)-1];
 const eyeCut=eyeEnd?eyeEnd.index+eyeEnd[0].length:0;
 const animatedEyes=eyeCut?'<g class="explorer-eyes">'+eyes.slice(0,eyeCut)+'</g>'+eyes.slice(eyeCut):eyes;
 const moving=motion==='idle'?' explorer-live':motion==='celebrate'?' explorer-cheering':'';
 return '<svg class="explorer-portrait'+moving+'" data-explorer="'+i+'" data-accessory="'+a+'" data-background="'+b+'" viewBox="0 0 160 160" '+(decorative?'aria-hidden="true"':'role="img" aria-label="'+explorerNames[i]+' · '+explorerAccessories[a]+' · '+explorerBackgrounds[b]+'"')+'><rect x="4" y="4" width="152" height="152" rx="35" fill="'+(b?explorerBackgroundPalette[b]:bg)+'"/>'+explorerBackgroundArt(b)+'<circle cx="27" cy="29" r="9" fill="#fff" opacity=".63"/><path d="M125 20 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4Z" fill="#fff" opacity=".76"/><ellipse cx="80" cy="145" rx="55" ry="7" fill="#4d655a" opacity=".15"/>'+ '<g class="explorer-actor">'+tail+body+ears+head+animatedEyes+face+accessoryArt+'</g></svg>'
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
 character:[0,0,0,0,0,0,0,0,8,12,6,8,14,10],
 accessory:[0,0,0,0,4,5,8,15,9,7],
 background:[0,0,5,6,8,10,15,9]
};
const explorerLevels={
 character:[1,1,1,1,1,1,1,1,2,3,1,2,4,2],
 accessory:[1,1,1,1,1,1,2,4,2,2],
 background:[1,1,1,1,2,2,4,3]
};
function explorerItem(kind,i){
 const names={character:explorerNames,accessory:explorerAccessories,background:explorerBackgrounds};
 if(!Object.hasOwn(names,kind)||!Number.isInteger(i)||i<0||i>=names[kind].length)return null;
 return {id:kind+':'+i,kind,index:i,name:names[kind][i],price:explorerPrices[kind][i],level:explorerLevels[kind][i]}
}
function explorerItemById(id){
 if(typeof id!=='string'||!/^(character|accessory|background):(?:0|[1-9][0-9]*)$/.test(id))return null;
 const [kind,n]=id.split(':');return explorerItem(kind,Number(n))
}
function explorerOwned(s,item){return !!item&&(item.price===0||Array.isArray(s?.explorerStyle?.owned)&&s.explorerStyle.owned.includes(item.id))}
function validExplorerStyle(s){
 if(s===undefined||s===null)return true;
 if(!s||s.version!==1||!Array.isArray(s.owned)||s.owned.length>32||new Set(s.owned).size!==s.owned.length||s.owned.some(id=>!explorerItemById(id)||explorerItemById(id).price===0))return false;
 for(const kind of ['character','accessory','background'])if(s[kind]!=null){
  const item=explorerItem(kind,s[kind]);if(!item||!explorerOwned({explorerStyle:s},item))return false;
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
 let attempts=0,subjectsDone=0,daysDone=0,dailyCoins=0;
 for(const p of Object.values(s?.records||{})){const r=explorerDailyReward(p);attempts+=r.attempts;subjectsDone+=r.subjectsDone;daysDone+=r.daysDone;dailyCoins+=r.earned}
 const review=new Set(),practice=new Map();
 for(const e of s?.history||[]){
  if(!e||typeof e.day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(e.day))continue;
  if(e.mode==='review'&&e.ok===true&&typeof s.records?.[e.assigned]?.answers?.[e.reviewKey]?.first==='boolean')review.add(e.assigned+':'+e.reviewKey);
  if(e.mode==='practice'&&e.practiceRetry!==true&&e.practiceHintPending!==true&&['문해력','수학','영어'].includes(e.subject)&&typeof e.practiceSession==='string'&&Number.isInteger(e.practiceIndex)&&e.practiceIndex>=0&&e.practiceIndex<5){
   const key=e.subject+':'+e.practiceSession,old=practice.get(key)||{indices:new Set(),last:e.day,subject:e.subject};
   if(!old.indices.has(e.practiceIndex)){old.indices.add(e.practiceIndex);if(e.day>old.last)old.last=e.day}practice.set(key,old)
  }
 }
 const practiceDays=new Set();for(const x of practice.values())if(x.indices.size===5)practiceDays.add(x.last+':'+x.subject);
 const preschool=new Set((s?.preschoolDays||[]).filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x))).size;
 const xp=2*attempts+8*subjectsDone+10*daysDone+3*review.size+5*practiceDays.size+15*preschool;
 const earned=dailyCoins+Math.floor(review.size/5)+practiceDays.size+3*preschool;
 const owned=[...new Set(s?.explorerStyle?.owned||[])],spent=owned.reduce((n,id)=>n+(explorerItemById(id)?.price||0),0);
 return {xp,level:1+Math.floor(xp/60),progress:xp%60,next:60-xp%60,earned,spent,coins:Math.max(0,earned-spent),attempts,subjectsDone,daysDone,reviews:review.size,practice:practiceDays.size,preschool,shortfall:Math.max(0,spent-earned)}
}

// v0.83: original decorative vector scenes; no external images, new game
// records, reward types, or network calls. Each station is a distinct place.
function playgroundScene83(id){
 const palettes={market:['#fff1d5','#ffd29a','#b45330'],travel:['#dceeff','#bcdafa','#28518b'],maze:['#e2f5dc','#b8dfb4','#397048'],pairs:['#f0e7ff','#d4bff3','#6b4b9c'],detective:['#fff2df','#eed2ac','#8d5a30'],number:['#ffe8c9','#ffd0a0','#b15e31'],shape:['#e5e9ff','#cbcafa','#5a529d'],korean:['#ffebf0','#f5c7dc','#a84d72'],english:['#d9f1ff','#b4deee','#287095'],pattern:['#e7f5dc','#c3e4bb','#3e7855'],life:['#e1f3de','#b6dfb2','#38784b']};
 const p=palettes[id]||palettes.life;
 let art='';
 if(id==='market')art='<rect x="90" y="47" width="182" height="82" rx="10" fill="#fff8e9" stroke="#a66032" stroke-width="3"/><path d="M80 50l26-30h153l25 30z" fill="#e18b42" stroke="#a66032" stroke-width="3"/><path d="M82 50h200v17H82z" fill="#f9bb68"/><path d="M100 50h23v17h-23zm46 0h23v17h-23zm46 0h23v17h-23zm46 0h23v17h-23z" fill="#fff4da"/><rect x="111" y="79" width="50" height="35" rx="4" fill="#a6dce2"/><rect x="190" y="78" width="42" height="51" rx="4" fill="#d48a55"/><circle cx="226" cy="106" r="3" fill="#fff4ad"/><path d="M42 99h42l-8 27H49z" fill="#b9763d"/><circle cx="53" cy="98" r="11" fill="#ed765c"/><circle cx="70" cy="96" r="12" fill="#8fca6f"/><path d="M296 103h35l-6 22h-22z" fill="#b9763d"/><circle cx="309" cy="99" r="10" fill="#efb952"/><circle cx="323" cy="99" r="10" fill="#ed765c"/>';
 else if(id==='travel')art='<circle cx="285" cy="27" r="15" fill="#fff2a3"/><path d="M25 111l71-31 67 22 52-34 98 43z" fill="#94c7ac"/><path d="M0 125h360v20H0z" fill="#709bac"/><path d="M46 126h260l-24-55H72z" fill="#fff" stroke="#477aa7" stroke-width="3"/><path d="M44 126h263l-16-19H55z" fill="#f0ad58"/><rect x="85" y="80" width="42" height="25" rx="6" fill="#7fc5e6"/><rect x="144" y="80" width="42" height="25" rx="6" fill="#7fc5e6"/><rect x="203" y="80" width="42" height="25" rx="6" fill="#7fc5e6"/><circle cx="92" cy="132" r="8" fill="#385c73"/><circle cx="259" cy="132" r="8" fill="#385c73"/><path d="M134 12h81l-36 20 12 12-18 4-11-12-28 13-8-7 24-20z" fill="#fdfcff" stroke="#6993b9" stroke-width="2"/>';
 else if(id==='maze')art='<path d="M48 115h75V43h82v53h90" fill="none" stroke="#faf2d5" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 115h75V43h82v53h90" fill="none" stroke="#a9d6e4" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 9"/><g fill="#478956" stroke="#2e7140" stroke-width="2"><path d="M45 34l-20 36h40zM85 15L65 52h40zM258 20l-19 36h38zM310 28l-18 34h36zM160 90l-20 37h40z"/></g><rect x="34" y="98" width="28" height="28" rx="7" fill="#ffe99a" stroke="#537897" stroke-width="3"/><circle cx="42" cy="108" r="2.5" fill="#39576b"/><circle cx="54" cy="108" r="2.5" fill="#39576b"/><path d="M44 118h10" stroke="#39576b" stroke-width="2" stroke-linecap="round"/><path d="M48 98v-8" stroke="#537897" stroke-width="2"/><circle cx="48" cy="88" r="4" fill="#ee8c66"/><rect x="279" y="84" width="34" height="25" rx="5" fill="#e6a63e" stroke="#986139" stroke-width="3"/><path d="M279 94h34m-17-10v25" stroke="#fff0ad" stroke-width="4"/>';
 else if(id==='pairs')art='<g transform="rotate(-12 119 74)"><rect x="76" y="25" width="86" height="102" rx="13" fill="#fff" stroke="#8461b7" stroke-width="3"/><circle cx="119" cy="61" r="19" fill="#f7b87b"/><path d="M105 100h28" stroke="#8461b7" stroke-width="6" stroke-linecap="round"/></g><g transform="rotate(12 236 74)"><rect x="193" y="25" width="86" height="102" rx="13" fill="#fff" stroke="#8461b7" stroke-width="3"/><circle cx="236" cy="61" r="19" fill="#f7b87b"/><path d="M222 100h28" stroke="#8461b7" stroke-width="6" stroke-linecap="round"/></g><path d="M168 73l8 8 15-20" fill="none" stroke="#3c965a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 43l4 9 10 1-8 6 3 10-9-6-8 6 2-10-8-6 10-1zM316 92l4 9 10 1-8 6 3 10-9-6-8 6 2-10-8-6 10-1z" fill="#f5c95f"/>';
 else if(id==='detective')art='<path d="M74 33q51-11 105 5 54-16 105-5v94q-51-10-105 5-54-15-105-5z" fill="#fffdf0" stroke="#996942" stroke-width="3"/><path d="M179 38v94M94 57h63M94 72h63M94 87h44M199 57h63M199 72h48" stroke="#b29a76" stroke-width="4" stroke-linecap="round"/><path d="M91 90h66" stroke="#f8d477" stroke-width="8" stroke-linecap="round"/><circle cx="246" cy="87" r="34" fill="#d8edf2" fill-opacity=".7" stroke="#486f87" stroke-width="8"/><path d="M269 112l27 26" stroke="#486f87" stroke-width="13" stroke-linecap="round"/><circle cx="235" cy="77" r="8" fill="#fff" fill-opacity=".7"/>';
 else if(id==='number')art='<g stroke="#ac733a" stroke-width="2"><rect x="65" y="34" width="70" height="78" rx="12" fill="#ffe88d"/><rect x="144" y="27" width="70" height="85" rx="12" fill="#ffc58d"/><rect x="223" y="34" width="70" height="78" rx="12" fill="#f9a98e"/></g><g fill="#a25e34"><circle cx="100" cy="72" r="12"/><circle cx="167" cy="70" r="11"/><circle cx="191" cy="70" r="11"/><circle cx="258" cy="56" r="10"/><circle cx="243" cy="85" r="10"/><circle cx="273" cy="85" r="10"/></g>';
 else if(id==='shape')art='<rect x="47" y="36" width="76" height="76" rx="12" fill="#ffbd83" stroke="#bd734e" stroke-width="3"/><circle cx="182" cy="74" r="43" fill="#91d3c0" stroke="#4e9f91" stroke-width="3"/><path d="M277 24l48 90h-96z" fill="#bba7e9" stroke="#8067bc" stroke-width="3"/>';
 else if(id==='korean'||id==='english')art='<rect x="60" y="30" width="99" height="91" rx="13" fill="#fffaf5" stroke="'+p[2]+'" stroke-width="3"/><rect x="192" y="30" width="99" height="91" rx="13" fill="#fffaf5" stroke="'+p[2]+'" stroke-width="3"/><path d="M88 96V56h40m-40 27h40M222 57h40v39h-40z" stroke="'+p[2]+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M168 63q16-16 16-1m-16 14q24-24 24-2" fill="none" stroke="#eca44f" stroke-width="4" stroke-linecap="round"/>';
 else if(id==='pattern')art='<g stroke="#6d9267" stroke-width="3"><circle cx="73" cy="74" r="27" fill="#f5c66c"/><rect x="111" y="46" width="56" height="56" rx="11" fill="#a3c9ef"/><circle cx="208" cy="74" r="27" fill="#f5c66c"/><rect x="246" y="46" width="56" height="56" rx="11" fill="#a3c9ef"/></g>';
 else art='<path d="M65 121h230" stroke="#78a676" stroke-width="7" stroke-linecap="round"/><rect x="80" y="63" width="77" height="59" rx="9" fill="#fff1bf" stroke="#a98b4b" stroke-width="3"/><path d="M74 64l44-37 46 37z" fill="#f1a66e" stroke="#a56c3e" stroke-width="3"/><rect x="105" y="86" width="25" height="36" rx="4" fill="#9cba87"/><path d="M226 111V54" stroke="#88623b" stroke-width="8" stroke-linecap="round"/><circle cx="226" cy="44" r="34" fill="#82c57b"/><circle cx="212" cy="44" r="6" fill="#f4ba6e"/><circle cx="241" cy="34" r="6" fill="#ed8d77"/><path d="M262 115q17-28 37-13-8 18-37 13z" fill="#71b96b"/>';
 return '<svg class="playground-scene" viewBox="0 0 360 145" aria-hidden="true" focusable="false"><rect width="360" height="145" rx="17" fill="'+p[0]+'"/><circle cx="30" cy="22" r="18" fill="#fff" fill-opacity=".6"/><circle cx="335" cy="30" r="21" fill="#fff" fill-opacity=".5"/><path d="M0 119q78-18 142 3t218-5v28H0z" fill="'+p[1]+'"/>'+art+'</svg>'
}
function playgroundStation83(x,s,g){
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
 if(miniScreen?.id!=='maze'||parentMode||preschoolActive())return;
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
const pianoKeys85=[['도','C4',261.626],['도♯','C♯4',277.183],['레','D4',293.665],['레♯','D♯4',311.127],['미','E4',329.628],['파','F4',349.228],['파♯','F♯4',369.994],['솔','G4',391.995],['솔♯','G♯4',415.305],['라','A4',440],['라♯','A♯4',466.164],['시','B4',493.883],['높은 도','C5',523.251]];
const pianoExercises85=[[0,2,4],[7,4,2,0],[0,4,7,12],[12,11,9,7]];let pianoAudio85=null,pianoPlaying85=[],pianoExercise85=-1,pianoStep85=0;const pianoHeld86=new Map();
function pianoStop85(){for(const id of [...pianoHeld86.keys()])pianoRelease86(id);for(const o of pianoPlaying85)try{o.stop()}catch{}pianoPlaying85=[]}
function pianoRelease86(id){const h=pianoHeld86.get(id);if(!h)return;pianoHeld86.delete(id);clearTimeout(h.timer);try{const t=h.a.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setTargetAtTime(.001,t,.035);h.o.stop(t+.2)}catch{}if(![...pianoHeld86.values()].some(x=>x.i===h.i)){const el=typeof document!=='undefined'&&document.querySelector?.('[data-piano-key="'+h.i+'"]');el?.classList.remove('piano-pressed85')}}
function pianoTone85(i,when=0,pointerId=null){if(!Number.isInteger(i)||!pianoKeys85[i])return false;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('audio');if(!pianoAudio85||pianoAudio85.state==='closed')pianoAudio85=new C();const a=pianoAudio85;if(a.state==='suspended')a.resume().catch(()=>{});const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=pianoKeys85[i][2];g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.10,t+.018);if(pointerId===null)g.gain.exponentialRampToValueAtTime(.001,t+.43);else{g.gain.exponentialRampToValueAtTime(.025,t+.7);g.gain.exponentialRampToValueAtTime(.006,t+4.8)}o.connect(g);g.connect(a.destination);pianoPlaying85.push(o);o.onended=()=>{pianoPlaying85=pianoPlaying85.filter(x=>x!==o);o.disconnect();g.disconnect()};o.start(t);if(pointerId===null)o.stop(t+.45);else{if(pianoHeld86.has(pointerId))pianoRelease86(pointerId);const timer=setTimeout(()=>pianoRelease86(pointerId),5000);pianoHeld86.set(pointerId,{i,o,g,a,timer})}return true}catch{return false}}
function pianoPointerDown86(e,i){if(e.pointerType==='mouse'&&e.button!==0)return;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}pianoPress85(i,e.pointerId)}
function pianoPointerUp86(e){pianoRelease86(e.pointerId)}
function pianoKeyMarkup86(){const white=[0,2,4,5,7,9,11,12],black=[1,3,6,8,10],button=(i,pos)=>{const [label,note]=pianoKeys85[i];return '<button class="piano-key85 '+(note.includes('♯')?'piano-black85':'piano-white85')+'" style="--piano-pos:'+pos+'" data-piano-key="'+i+'" onpointerdown="pianoPointerDown86(event,'+i+')" onpointerup="pianoPointerUp86(event)" onpointercancel="pianoPointerUp86(event)" onlostpointercapture="pianoPointerUp86(event)" onclick="if(event.detail===0)pianoPress85('+i+')" aria-label="'+label+' '+note+'"><span>'+label+'</span></button>'};return white.map((i,j)=>button(i,j+1)).join('')+black.map((i,j)=>button(i,[12.5,25,50,62.5,75][j]+'%')).join('')}
function pianoCard85(){return '<article class="game-card piano-card85"><div class="piano-card-art" aria-hidden="true">🎹 ♪ ♫</div><h3>🎹 피아노 놀이터</h3><p>건반을 누르고 높은 소리와 낮은 소리를 비교해요.</p><button onclick="pianoScreen85()">피아노 치기</button></article>'}
function pianoScreen85(){if(parentMode||holdLearning())return;stopVoice();draftReset();current=null;preschoolSession=null;miniScreen=null;markMainMenu('child-game');placeAppForIntro(false);pianoExercise85=-1;pianoStep85=0;$('app').innerHTML='<section class="piano-screen85"><h2>🎹 피아노 놀이터</h2><p>도·레·미를 마음껏 누르거나 짧은 음 순서를 따라 해요.</p><div class="piano-keyboard85">'+pianoKeyMarkup86()+'</div><p id="piano-feedback85" role="status">건반을 눌러 보세요.</p><div><button onclick="pianoExerciseStart85()">소리 순서 따라하기</button><button onclick="pianoDemo85()">다시 듣기</button><button onclick="pianoFree85()">자유 연주</button><button onclick="navigate(gameHub)">놀이터로</button></div><p class="muted">점수와 보상 없이 즐기는 음악 놀이입니다. 기기 소리 크기를 확인하세요.</p></section>';screenStart()}
function pianoFree85(){pianoStop85();pianoExercise85=-1;pianoStep85=0;if($('piano-feedback85'))$('piano-feedback85').textContent='자유 연주 · 원하는 건반을 눌러요.'}
function pianoPress85(i,pointerId=null){if(parentMode||!$('piano-feedback85')||!pianoKeys85[i])return;stopSpeechPlayback();const ok=pianoTone85(i,0,pointerId),el=document.querySelector('[data-piano-key="'+i+'"]');if(el){el.classList.add('piano-pressed85');if(pointerId===null||!ok||!pianoHeld86.has(pointerId))setTimeout(()=>el.classList.remove('piano-pressed85'),180)}if(!ok){$('piano-feedback85').textContent='소리를 낼 수 없어요. 기기 소리 설정을 확인해 주세요.';return}if(pianoExercise85<0){$('piano-feedback85').textContent=pianoKeys85[i][0]+' ♪';return}const row=pianoExercises85[pianoExercise85];if(row[pianoStep85]!==i){$('piano-feedback85').textContent='괜찮아요! '+pianoKeys85[row[pianoStep85]][0]+' 건반을 찾아요.';return}pianoStep85++;if(pianoStep85===row.length){$('piano-feedback85').textContent='잘했어요! 순서대로 연주했어요.';pianoStep85=0;return}$('piano-feedback85').textContent=pianoStep85+'/'+row.length+' · 다음은 '+pianoKeys85[row[pianoStep85]][0]}
function pianoExerciseStart85(){pianoExercise85=(pianoExercise85+1)%pianoExercises85.length;pianoStep85=0;pianoDemo85()}
function pianoDemo85(){if(! $('piano-feedback85')||pianoExercise85<0)return;pianoStop85();const row=pianoExercises85[pianoExercise85];pianoStep85=0;const ok=row.every((n,i)=>pianoTone85(n,i*.5));$('piano-feedback85').textContent=ok?'따라 쳐요: '+row.map(i=>pianoKeys85[i][0]).join(' → '):'소리 설정을 확인해 주세요.'}
