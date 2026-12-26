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
