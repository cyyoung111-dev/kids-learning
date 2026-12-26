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
 if(!save()){state.stars=prevStars;if(prev===undefined)delete state.miniGameSessions;else state.miniGameSessions=prev;if(prevGames===undefined)delete state.games;else state.games=prevGames;return {ok:false,earned:false}}
 return {ok:true,earned}
}
function miniAvailable(id){
 const cases=miniCasesForGrade(id,grade(today())),pending=Object.values(state.miniGameSessions?.[id]||{}).filter(s=>!miniFinished(id,s)).map(s=>miniCase(id,s.mission)).filter(c=>c&&!cases.some(x=>x.id===c.id));
 return [...pending,...cases]
}
function miniGameMenu(id){
 if(parentMode||preschoolActive())return;const def=miniGameDefinitions.find(x=>x.id===id);if(!def)return;stopVoice();draftReset();current=null;practiceSession=null;miniScreen=null;
 const pending=state.miniGameSessions?.[id],done=gameProgress(state,id),cases=miniAvailable(id);
 $('app').innerHTML='<section><button onclick="gameHub()">← 놀이터</button><h2>'+def.icon+' '+def.name+'</h2><p>'+def.description+' 시간 제한은 없어요.</p><p class="muted">미션마다 처음 완료했을 때 별 1개만 받아요. 다시 놀아도 별이 늘지 않아요.</p><div class="mission-grid">'+cases.map(c=>{const active=pending?.[c.id]&&!miniFinished(id,pending[c.id]),title=c.name||c.title;return '<article class="game-card"><h3>'+title+'</h3><p>'+(active?(done.includes(c.id)?'다시 도전 중':'진행 중'):done.includes(c.id)?'🏅 완료':'새로운 미션')+'</p><button onclick="openMiniGame(\''+id+'\',\''+c.id+'\')">'+(active?'이어 하기':done.includes(c.id)?'다시 도전':'미션 시작')+'</button></article>'}).join('')+'</div></section>'
}
function openMiniGame(id,mission){
 if(!miniAllowed()||!miniAvailable(id).some(c=>c.id===mission))return;
 const c=miniCase(id,mission),p=state.miniGameSessions?.[id]?.[mission];let next=p?.mission===mission&&!miniFinished(id,p)&&validMiniSession(id,p)?p:miniInitial(id,c);
 if(next!==p&&!miniPersist(id,next).ok)return;miniScreen={id,mission,profile:activeProfile};stopVoice();draftReset();current=null;practiceSession=null;renderMini()
}
function miniAct(action){
 if(!miniScreen||miniScreen.profile!==activeProfile||!$('mini-game-board')||!miniAllowed())return;
 const id=miniScreen.id,s=state.miniGameSessions?.[id]?.[miniScreen.mission],r=miniTransition(id,s,action);
 if(r.next===s){$('mini-status').textContent=r.message;return}
 const result=miniPersist(id,r.next);
 if(!result.ok){$('mini-status').textContent='저장 실패: 이전 진행을 유지했어요.';return}
 renderMini(result.earned?'별 1개를 받았어요!':r.message)
}
function miniEsc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderMini(message=''){
 if(!miniScreen||miniScreen.profile!==activeProfile||parentMode||preschoolActive())return;
 const id=miniScreen.id,s=state.miniGameSessions?.[id]?.[miniScreen.mission],c=miniCase(id,s?.mission);if(!c||!validMiniSession(id,s))return;
 const def=miniGameDefinitions.find(x=>x.id===id),complete=miniFinished(id,s);let board='';
 if(id==='maze'){
  const {width,goal}=miniMazePositions(c),pos=s.path.at(-1);
  board='<p>로봇을 보물 상자까지 이동시켜요. 지나온 길은 파란색으로 보여요.</p><div class="maze-grid" style="--maze-columns:'+width+'" role="img" aria-label="미로 지도, 로봇 위치 '+(Math.floor(pos/width)+1)+'행 '+(pos%width+1)+'열">'+c.rows.join('').split('').map((cell,i)=>'<span class="maze-cell '+(cell==='#'?'wall':s.path.includes(i)?'trail':'open')+(i===pos?' robot':'')+'" aria-hidden="true">'+(i===pos?'🤖':i===goal?'🎁':cell==='#'?'🌳':cell==='S'?'🏁':'')+'</span>').join('')+'</div><div class="maze-controls">'+[['up','↑ 위'],['left','← 왼쪽'],['down','↓ 아래'],['right','→ 오른쪽']].map(([d,label])=>'<button '+(complete?'disabled':'')+' onclick="miniAct(\''+d+'\')">'+label+'</button>').join('')+'<button class="maze-undo" '+(complete||s.path.length===1?'disabled':'')+' onclick="miniAct(\'undo\')">한 칸 되돌리기</button></div><p>지나온 칸 '+(s.path.length-1)+'개</p>'
 }else if(id==='pairs'){
  const rows=miniPairRows(c),order=miniPairOrder(c);
  board='<p>왼쪽 영어 카드부터 누른 다음 알맞은 우리말 뜻을 골라요.</p><p>찾은 짝 <strong>'+s.matched.length+'/4</strong></p><div class="pair-grid"><div><h3>영어</h3>'+rows.map((r,i)=>'<div class="pair-word"><button data-pair="e'+i+'" lang="en" aria-pressed="'+String(s.selected===i)+'" '+(s.matched.includes(i)?'disabled':'')+' onclick="miniAct(\'e'+i+'\')">'+(s.matched.includes(i)?'✓ ':'')+miniEsc(r.phrase)+'</button><button class="pair-listen" aria-label="'+miniEsc(r.phrase)+' 듣기" onclick="miniListen('+i+')">🔊</button></div>').join('')+'</div><div><h3>우리말</h3>'+order.map(i=>'<button data-pair="k'+i+'" '+(s.matched.includes(i)?'disabled':'')+' onclick="miniAct(\'k'+i+'\')">'+(s.matched.includes(i)?'✓ ':'')+miniEsc(rows[i].meaning)+'</button>').join('')+'</div></div>'
 }else{
  const info=miniDetective(c);board='<div id="mini-reading-art"></div><p class="mini-case-question">'+miniEsc(info.v.prompt)+'</p><p>'+(s.stage===0?'1. '+miniEsc(c.cluePrompt||'답을 알려 주는 문장을 먼저 골라요.'):'2. 찾은 단서를 바탕으로 답을 골라요.')+'</p><div class="clue-grid">'+info.lines.map((line,i)=>'<button data-clue="'+i+'" '+(s.stage!==0?'disabled':'')+' class="'+(s.clue===i?'clue-chosen':'')+'" onclick="miniAct(\'c'+i+'\')">'+(s.clue===i?'✅ ':'')+miniEsc(line)+'</button>').join('')+'</div>'+(s.stage>0?'<div class="answer-choices">'+info.opts.map((a,i)=>'<button data-answer="'+i+'" '+(complete?'disabled':'')+' onclick="miniAct(\'a'+i+'\')">'+miniEsc(a)+'</button>').join('')+'</div>':'')+(complete?'<p>'+miniEsc(info.v.ex)+'</p>':'')+'<p class="muted">사실 지문 출처: '+miniEsc(info.r.source)+'</p>'
 }
 $('app').innerHTML='<section id="mini-game-board"><button onclick="miniGameMenu(\''+id+'\')">← 미션 목록</button><h2>'+def.icon+' '+miniEsc(c.name||c.title)+'</h2>'+board+'<p id="mini-status" role="status" class="mini-status">'+miniEsc(complete?'🎉 미션 완료! '+message:message)+'</p>'+(complete?'<button onclick="openMiniGame(\''+id+'\',\''+c.id+'\')">다시 도전</button>':'<button onclick="miniGameMenu(\''+id+'\')">잠시 쉬기</button>')+'</section>';
 if(id==='detective')$('mini-reading-art').innerHTML=questionArt({q:miniDetective(c).v.prompt,contentId:c.topic},'문해력')
}
function miniListen(i){if(miniScreen?.id!=='pairs'||!$('mini-game-board')||parentMode)return;const c=miniCase('pairs',miniScreen.mission),r=c&&miniPairRows(c)[i];if(r)speak(r.phrase,'en-US')}
function miniGameSummary(s){return miniGameDefinitions.map(g=>({id:g.id,name:g.name,icon:g.icon,completed:gameProgress(s,g.id).length,total:g.missions.length}))}

// v0.38 original vector illustrations: kept in code so offline sprite states and
// map construction change together. The six identity indices and old reward IDs are unchanged.
const explorerNames=['새싹','토끼','여우','부엉이','고양이','곰'];
const explorerAccessories=['기본','탐험 모자','별 배지','목도리'];
const explorerColors=[
 ['#d6f2cf','#68ad64','#eaf7d7','#287b59'],
 ['#fbe3eb','#fff6ec','#f7c9d9','#627ed4'],
 ['#ffe6bf','#e88b49','#fff3d3','#297d9b'],
 ['#e8dff6','#a98bca','#fff1d6','#4669a2'],
 ['#fdeacb','#f3c16c','#fff2d2','#9b69c4'],
 ['#e9dfd3','#ac805f','#f5dec4','#4a9a85']
];
function explorerPortrait(index,accessory=0,decorative=true){
 const i=Number.isInteger(index)&&index>=0&&index<explorerNames.length?index:0,a=Number.isInteger(accessory)&&accessory>=0&&accessory<4?accessory:0, [bg,fur,light,coat]=explorerColors[i],ink='#374b58';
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
 }else{
  ears='<circle cx="43" cy="46" r="19" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><circle cx="117" cy="46" r="19" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><circle cx="43" cy="46" r="10" fill="'+light+'"/><circle cx="117" cy="46" r="10" fill="'+light+'"/>';
  head='<ellipse cx="80" cy="78" rx="44" ry="38" fill="'+fur+'" stroke="'+ink+'" stroke-width="2.5"/><ellipse cx="80" cy="90" rx="20" ry="15" fill="'+light+'"/>';
 }
 const eyes=i===3?'<circle cx="60" cy="73" r="8" fill="'+ink+'"/><circle cx="100" cy="73" r="8" fill="'+ink+'"/><circle cx="57" cy="70" r="2.5" fill="#fff"/><circle cx="97" cy="70" r="2.5" fill="#fff"/>':'<circle cx="63" cy="74" r="4.8" fill="'+ink+'"/><circle cx="97" cy="74" r="4.8" fill="'+ink+'"/><circle cx="62" cy="72.5" r="1.5" fill="#fff"/><circle cx="96" cy="72.5" r="1.5" fill="#fff"/><ellipse cx="51" cy="86" rx="7" ry="3.5" fill="#e7a49c" opacity=".65"/><ellipse cx="109" cy="86" rx="7" ry="3.5" fill="#e7a49c" opacity=".65"/><path d="M75 84 Q80 87 85 84 M80 87 V91 Q74 96 70 91 M80 91 Q86 96 90 91" fill="none" stroke="'+ink+'" stroke-width="2.4" stroke-linecap="round"/>';
 const body=path('M46 147 Q39 118 62 108 L98 108 Q121 118 114 147Z',coat)+'<path d="M80 113 V145" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M57 123 Q50 134 45 136 M103 123 Q110 134 115 136" fill="none" stroke="'+ink+'" stroke-width="2.5" stroke-linecap="round"/>';
 const accessoryArt=a===1?path('M40 56 Q42 35 80 33 Q118 35 120 56 L124 61 Q80 73 36 61Z','#f2cc67')+'<path d="M55 54 H105" stroke="#c38a3b" stroke-width="6" stroke-linecap="round"/>':a===2?'<path d="M111 116 L114 123 L122 124 L116 130 L117 138 L110 134 L103 138 L104 130 L98 124 L106 123Z" fill="#ffe082" stroke="#9a741c" stroke-width="2"/>':a===3?path('M57 106 Q80 116 103 106 L106 117 Q82 126 55 117Z','#e56e7e')+path('M100 116 L116 131 L106 138 L91 119Z','#e56e7e'):'';
 return '<svg class="explorer-portrait" data-explorer="'+i+'" data-accessory="'+a+'" viewBox="0 0 160 160" '+(decorative?'aria-hidden="true"':'role="img" aria-label="'+explorerNames[i]+' · '+explorerAccessories[a]+'"')+'><rect x="4" y="4" width="152" height="152" rx="35" fill="'+bg+'"/><circle cx="27" cy="29" r="9" fill="#fff" opacity=".63"/><path d="M125 20 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4Z" fill="#fff" opacity=".76"/><ellipse cx="80" cy="145" rx="55" ry="7" fill="#4d655a" opacity=".15"/>'+tail+body+ears+head+eyes+face+accessoryArt+'</svg>'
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
