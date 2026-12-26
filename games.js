const gameCatalog=[{id:'market',name:'꼬마 사장님',missions:['change'],open:'shop()'},{id:'travel',name:'영어 여행',missions:['0','1','2','3'],open:'englishGame()'}];
function gameProgress(s,id){let g=gameCatalog.find(x=>x.id===id);if(!g)return [];let legacy=id==='travel'?(s.visited||[]).map(String):[];return [...new Set([...legacy,...(Array.isArray(s.games?.[id])?s.games[id]:[])])].filter(x=>g.missions.includes(x));}
function awardMission(s,id,mission){let g=gameCatalog.find(x=>x.id===id);if(!g||!g.missions.includes(String(mission))||gameProgress(s,id).includes(String(mission)))return false;s.games ||= {};s.games[id]=[...gameProgress(s,id),String(mission)];s.stars++;return true;}
const avatars=[['새싹',0],['토끼',3],['여우',8],['부엉이',15]];
function avatarUnlocked(s,i){return Number.isInteger(i)&&!!avatars[i]&&s.stars>=avatars[i][1];}
function growth(s){return {level:1+Math.floor(Math.max(0,s.stars)/10),next:10-Math.max(0,s.stars)%10};}
