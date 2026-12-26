// Real educational photographs where appropriate; numeric diagrams are original.
const photoArt={
 rainbow:['rainbow','비가 내린 뒤 하늘','Ralph F. Kresge / NOAA · 퍼블릭 도메인','Rainbow5_-_NOAA.jpg'],
 coral:['coral','여러 생물이 사는 바다','Curt Storlazzi / USGS · 퍼블릭 도메인','Corals_and_fish_of_Tumon_Bay,_Guam_in_2012.jpg'],
 jikji:['jikji','고려 시대 인쇄 책','BnF Gallica · 퍼블릭 도메인','Jikji_pages.jpg'],
 woodblocks:['woodblocks','옛 기록을 보관한 모습','Peter van Londen · CC BY-SA 3.0','Haeinsa-Tripitaka1.jpg'],
 jupiter:['jupiter','우주망원경이 관측한 행성','NASA, ESA, A. Simon · 공개 이용 이미지','Jupiter,_image_taken_by_NASA%27s_Hubble_Space_Telescope,_June_2019.png'],
 'voyager-2026':['voyager','1977년 NASA 탐사선','NASA/JPL-Caltech · 퍼블릭 도메인','Voyager.jpg'],
 jeju:['jeju','제주도의 화산 지형','Justin De La Ornellas · CC BY 2.0','Seongsan_Ilchulbong,_Jeju_Island.jpg'],
 cheomseongdae:['cheomseongdae','경주의 옛 돌 건축물','ProjectManhattan · CC0','Gyeongju_Cheomseongdae.jpg'],
 bees:['bees','꽃에 날아온 벌','Insects Unlocked · CC0','Honey_bee_(Apis_mellifera)_in_flower_(25928090920).jpg'],
 seasons:['earth','우주에서 본 지구','NASA · 퍼블릭 도메인','The_Blue_Marble,_AS17-148-22726.jpg'],
 hwaseong:['hwaseong','수원 화성 성벽','Andrew Rutherford · 퍼블릭 도메인','Suwon,_Hwaseong_Fortress.jpg'],
 kimjang:['kimjang','김치를 담그는 모습','USAG-Humphreys · CC BY 2.0','Kimchi_making.jpg'],
 water:['water','유리 표면의 물방울','Dreamora96x · CC BY 4.0','Condensation_droplets_on_glass_surface.jpg'],
 'legacy-fact-0':['moon','아폴로 11호에서 본 달','NASA · 퍼블릭 도메인','AS11-44-6667_-_Full_Moon_Photographed_From_Apollo_11_Spacecraft.jpg'],
 'legacy-fact-1':['earth','아폴로 17호에서 본 지구','NASA · 퍼블릭 도메인','The_Blue_Marble,_AS17-148-22726.jpg'],
 'legacy-fact-2':['hunminjeongeum','훈민정음 해례본 복제본','조선 원저작 · 퍼블릭 도메인','Hunminjeongeum_Haerye_06.jpg']
};
const artThemes={
 groundwater:['💧','🌱','물의 순환'],exercise:['🏃','🌳','건강 생활'],'purchasing-power':['🪙','🛒','생활 경제'],'needs-wants':['📚','🎁','용돈 계획'],
 tides:['🌊','🌙','바다 탐험'],lava:['🌋','🪨','지구 탐험'],'save-goal':['🐷','🎯','저축 목표'],compound:['🪙','📈','돈의 시간'],
 water:['💧','☁️','물과 날씨'],hands:['🧼','🫧','건강 생활'],hwaseong:['🏯','🧱','우리 역사'],kimjang:['🥬','🥣','생활 문화'],
 reuse:['🛍️','🌿','환경 보호'],eclipse:['🌙','✨','우주 탐험'],artemis:['🪐','🌌','우주 탐사'],budget:['👛','🛍️','생활 경제'],
 stock:['🏢','📚','자산 공부'],bond:['🏦','📒','자산 공부'],property:['🏘️','🌳','자산 공부'],risk:['🧭','📘','경제 탐험'],diversify:['🧩','📚','경제 탐험'],
 'legacy-fact-0':['🌙','⭐','우주 탐험'],'legacy-fact-1':['🌍','⭐','우주 탐험'],'legacy-fact-2':['📜','🖌️','우리 역사']
};
function questionArt(q,s){
 if(s==='문해력'&&Object.hasOwn(photoArt,q.contentId)){const [file,title,credit,url]=photoArt[q.contentId];return '<figure class="photo-art question-art"><img src="assets/'+file+'.webp" alt="'+title+'"><figcaption>'+title+' · <a href="https://commons.wikimedia.org/wiki/File:'+url+'" target="_blank" rel="noopener noreferrer">'+credit+'</a></figcaption></figure>'}

 if(s==='수학'&&q.art&&typeof q.art==='object'){
  const x=q.art;
  if(x.kind==='fraction'&&Number.isInteger(x.total)&&x.total>=2&&x.total<=10&&Number.isInteger(x.filled)&&x.filled>0&&x.filled<x.total){
   const width=280/x.total;
   return '<svg class="question-art" viewBox="0 0 320 118" role="img" aria-label="똑같이 나눈 '+x.total+'칸 중 색칠한 '+x.filled+'칸"><rect x="0" y="0" width="320" height="118" rx="15" fill="#f4faf5"/>'+Array.from({length:x.total},(_,i)=>'<rect x="'+(20+i*width)+'" y="32" width="'+width+'" height="54" fill="'+(i<x.filled?'#f0a34d':'#fff')+'" stroke="#43695e" stroke-width="1.4"/>').join('')+'</svg>';
  }
  if(x.kind==='shape'&&[0,1,2].includes(x.shape)){
   const paths=['<polygon points="160,17 65,105 255,105"','<rect x="83" y="20" width="154" height="86" rx="0"','<circle cx="160" cy="60" r="47"'];
   return '<svg class="question-art" viewBox="0 0 320 120" role="img" aria-label="도형 그림">'+paths[x.shape]+' fill="#f4ce77" stroke="#2f655d" stroke-width="4"/></svg>';
  }
  if(x.kind==='supplementary'&&Number.isInteger(x.given)&&x.given>=30&&x.given<=150){
   const rad=x.given*Math.PI/180,ex=160+93*Math.cos(rad),ey=117-93*Math.sin(rad);
   const ax=160+42*Math.cos(rad/2),ay=117-42*Math.sin(rad/2);
   return '<svg class="question-art" viewBox="0 0 320 145" role="img" aria-label="일직선 위 오른쪽 각 '+x.given+'도"><rect width="320" height="145" rx="13" fill="#f6faf7"/><path d="M25 117 H295 M160 117 L'+ex+' '+ey+'" fill="none" stroke="#35645b" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="117" r="4" fill="#ed9b4b"/><text x="'+ax+'" y="'+ay+'" font-size="14">'+x.given+'°</text><text x="106" y="95" font-size="18" fill="#35645b">?</text></svg>';
  }
  if(x.kind==='grid-shift'&&Number.isInteger(x.dist)&&x.dist>=2&&x.dist<=4&&typeof x.left==='boolean'){
   const from=x.left?5:1,to=x.left?from-x.dist:from+x.dist;const mark=(v,label,color)=>'<polygon points="'+(32+v*38)+',46 '+(21+v*38)+',69 '+(43+v*38)+',69" fill="'+color+'" stroke="#355e56"/><text x="'+(32+v*38)+'" y="40" text-anchor="middle" font-size="13">'+label+'</text>';
   return '<svg class="question-art" viewBox="0 0 320 112" role="img" aria-label="가로 격자에 그려진 같은 두 모양 A와 B"><rect x="13" y="13" width="294" height="86" fill="#fff" stroke="#a2c3b6"/>'+Array.from({length:8},(_,i)=>'<path d="M'+(13+i*38)+' 13 V99" stroke="#bfd7cd"/>').join('')+'<path d="M13 56 H307" stroke="#bfd7cd"/>'+mark(from,'A','#efc15e')+mark(to,'B','#82beb8')+'</svg>';
  }
  if(x.kind==='fraction-add'&&Number.isInteger(x.total)&&x.total>=4&&x.total<=20&&[x.first,x.second].every(Number.isInteger)&&x.first>0&&x.second>0&&x.first+x.second<=x.total){
   const w=270/x.total;return '<svg class="question-art" viewBox="0 0 320 108" role="img" aria-label="전체 '+x.total+'칸, 첫 부분 '+x.first+'칸과 두 번째 부분 '+x.second+'칸"><rect width="320" height="108" rx="14" fill="#f0f7ed"/>'+Array.from({length:x.total},(_,i)=>'<rect x="'+(25+i*w)+'" y="31" width="'+w+'" height="48" fill="'+(i<x.first?'#f0a25b':i<x.first+x.second?'#7dbbb7':'white')+'" stroke="#43695e"/>').join('')+'</svg>'
  }
  if(['upper-bars','line-chart','pie-chart'].includes(x.kind)&&Array.isArray(x.values)&&x.values.length===4&&x.values.every(v=>Number.isInteger(v)&&v>=1&&v<=100)){
   const labels=['월','화','수','목'],max=Math.max(...x.values),colors=['#efaa82','#8bc6b6','#f6d36b','#92b8ef'];
   let art='<svg class="question-art" viewBox="0 0 320 176" role="img" aria-label="'+labels.map((v,i)=>v+'요일 '+x.values[i]+(x.kind==='pie-chart'?'%':'명')).join(', ')+'"><rect width="320" height="176" rx="12" fill="#f2faf5"/>';
   if(x.kind==='pie-chart'&&x.values.reduce((a,b)=>a+b,0)===100){let start=-Math.PI/2;for(let i=0;i<4;i++){const end=start+Math.PI*2*x.values[i]/100,sx=88+61*Math.cos(start),sy=88+61*Math.sin(start),ex=88+61*Math.cos(end),ey=88+61*Math.sin(end);art+='<path d="M88 88 L'+sx+' '+sy+' A61 61 0 '+(x.values[i]>50?1:0)+' 1 '+ex+' '+ey+' Z" fill="'+colors[i]+'" stroke="#fff"/><rect x="165" y="'+(22+i*33)+'" width="15" height="15" fill="'+colors[i]+'"/><text x="185" y="'+(35+i*33)+'" font-size="15">'+labels[i]+' '+x.values[i]+'%</text>';start=end}}
   else if(x.kind==='upper-bars'){art+='<path d="M32 12 V143 H305" fill="none" stroke="#40665e"/>';for(let i=0;i<4;i++){const v=x.values[i],height=110*v/max,xx=49+i*67;art+='<rect x="'+xx+'" y="'+(143-height)+'" width="42" height="'+height+'" fill="'+colors[i]+'"/><text x="'+(xx+21)+'" y="'+(137-height)+'" text-anchor="middle" font-size="13">'+v+'</text><text x="'+(xx+21)+'" y="161" text-anchor="middle" font-size="13">'+labels[i]+'</text>'}}
   else{const pts=x.values.map((v,i)=>[47+i*79,139-105*v/max]);art+='<path d="M30 13 V143 H303" fill="none" stroke="#40665e"/><polyline points="'+pts.map(x=>x.join(',')).join(' ')+'" fill="none" stroke="#2f8c80" stroke-width="4"/>';for(let i=0;i<4;i++)art+='<circle cx="'+pts[i][0]+'" cy="'+pts[i][1]+'" r="5" fill="#f0a25b"/><text x="'+pts[i][0]+'" y="'+(pts[i][1]-10)+'" text-anchor="middle" font-size="14">'+x.values[i]+'</text><text x="'+pts[i][0]+'" y="161" text-anchor="middle" font-size="13">'+labels[i]+'</text>'}
   return art+'</svg>'
  }
  if(x.kind==='triangle-lengths'&&[x.a,x.b,x.c].every(v=>Number.isInteger(v)&&v>=2&&v<=12)){
   return '<svg class="question-art" viewBox="0 0 320 145" role="img" aria-label="삼각형 세 변 '+x.a+'cm, '+x.b+'cm, '+x.c+'cm"><polygon points="75,119 245,119 160,'+(x.b===x.a?'12':'35')+'" fill="#f8df99" stroke="#38665a" stroke-width="3"/><text x="113" y="63" font-size="15">'+x.a+'cm</text><text x="207" y="63" font-size="15">'+x.c+'cm</text><text x="160" y="139" text-anchor="middle" font-size="15">'+x.b+'cm</text></svg>';
  }
  if(x.kind==='polygon'&&Number.isInteger(x.sides)&&x.sides>=3&&x.sides<=10){
   const pts=Array.from({length:x.sides},(_,i)=>[160+55*Math.cos(-Math.PI/2+i*2*Math.PI/x.sides),70+55*Math.sin(-Math.PI/2+i*2*Math.PI/x.sides)]);
   return '<svg class="question-art" viewBox="0 0 320 140" role="img" aria-label="'+x.sides+'각형"><polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="#e4f4d7" stroke="#2f655d" stroke-width="3"/>'+pts.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="#246762"/>').join('')+'</svg>'
  }
  if(['rectangle-dimensions','triangle-area'].includes(x.kind)&&[x.w,x.t].every(v=>Number.isInteger(v)&&v>0&&v<=30)){
   const triangle=x.kind==='triangle-area';return '<svg class="question-art" viewBox="0 0 320 150" role="img" aria-label="'+(triangle?'삼각형 밑변':'직사각형 가로')+' '+x.w+'m, '+(triangle?'높이':'세로')+' '+x.t+'m">'+(triangle?'<polygon points="57,115 263,115 135,18" fill="#f7d98a" stroke="#35645b" stroke-width="3"/><path d="M135 18 V115" stroke="#67928a" stroke-dasharray="4 3"/><text x="145" y="76" font-size="14">'+x.t+'m</text>':'<rect x="57" y="18" width="206" height="97" fill="#d8eed2" stroke="#35645b" stroke-width="3"/><text x="40" y="70" text-anchor="end" font-size="14">'+x.t+'m</text>')+'<text x="160" y="137" text-anchor="middle" font-size="14">'+x.w+'m</text></svg>'
  }
  if(x.kind==='rectangular-box'&&[x.w,x.t,x.height].every(v=>Number.isInteger(v)&&v>0&&v<=15)){
   return '<svg class="question-art" viewBox="0 0 320 160" role="img" aria-label="직육면체 가로 '+x.w+'cm, 세로 '+x.t+'cm, 높이 '+x.height+'cm"><path d="M62 52 L210 52 L256 23 L108 23 Z" fill="#d8eede" stroke="#35645b" stroke-width="3"/><path d="M62 52 H210 V134 H62 Z" fill="#bde4d2" stroke="#35645b" stroke-width="3"/><path d="M210 52 L256 23 V105 L210 134 Z" fill="#85c7b9" stroke="#35645b" stroke-width="3"/><text x="136" y="151" text-anchor="middle" font-size="14">'+x.w+'cm</text><text x="268" y="75" font-size="14">'+x.height+'cm</text><text x="235" y="35" font-size="14">'+x.t+'cm</text></svg>'
  }
  if(x.kind==='solid-faces'&&['직육면체','정육면체','삼각기둥','삼각뿔','원기둥','원뿔','구'].includes(x.shape)){
   const diagrams={
    직육면체:'<path d="M65 52 L205 52 L250 23 L110 23 Z" fill="#e7f1dd" stroke="#35645b" stroke-width="3"/><path d="M65 52 H205 V132 H65 Z" fill="#c9e6b9" stroke="#35645b" stroke-width="3"/><path d="M205 52 L250 23 V103 L205 132 Z" fill="#96c9ac" stroke="#35645b" stroke-width="3"/>',
    정육면체:'<path d="M85 52 L175 52 L225 20 L135 20 Z" fill="#e7f1dd" stroke="#35645b" stroke-width="3"/><path d="M85 52 H175 V142 H85 Z" fill="#c9e6b9" stroke="#35645b" stroke-width="3"/><path d="M175 52 L225 20 V110 L175 142 Z" fill="#96c9ac" stroke="#35645b" stroke-width="3"/>',
    삼각기둥:'<polygon points="70,45 135,16 215,94 150,123" fill="#efdca4" stroke="#35645b" stroke-width="3"/><polygon points="70,45 150,123 70,123" fill="#f5e7b9" stroke="#35645b" stroke-width="3"/><polygon points="70,123 150,123 215,94 135,94" fill="#cfba80" stroke="#35645b" stroke-width="3"/><path d="M135 16 V94" stroke="#58776b" stroke-width="2" stroke-dasharray="5 4"/>',
    삼각뿔:'<path d="M160 15 L69 134 L244 134 Z M160 15 L180 100 M69 134 L180 100 L244 134" fill="#e9d795" stroke="#35645b" stroke-width="3"/>',
    원기둥:'<path d="M100 35 V115 A60 18 0 0 0 220 115 V35" fill="#c1e5db" stroke="#35645b" stroke-width="3"/><ellipse cx="160" cy="35" rx="60" ry="18" fill="#d8f2e3" stroke="#35645b" stroke-width="3"/>',
    원뿔:'<path d="M160 12 L95 120 A65 19 0 0 0 225 120 Z" fill="#f6d385" stroke="#35645b" stroke-width="3"/><ellipse cx="160" cy="120" rx="65" ry="19" fill="none" stroke="#35645b" stroke-width="2"/>',
    구:'<circle cx="160" cy="78" r="61" fill="#bbdfe8" stroke="#35645b" stroke-width="3"/><ellipse cx="160" cy="78" rx="61" ry="17" fill="none" stroke="#669b98" stroke-dasharray="4 3"/>'
   };
   return '<svg class="question-art" viewBox="0 0 320 160" role="img" aria-label="입체도형 그림">'+diagrams[x.shape]+'</svg>'
  }
  if(x.kind==='triangle-right'&&typeof x.right==='boolean'){
   return '<svg class="question-art" viewBox="0 0 320 140" role="img" aria-label="삼각형 그림"><polygon points="65,118 250,118 '+(x.right?'65,22':'140,22')+'" fill="#f6d98b" stroke="#31665e" stroke-width="4" stroke-linejoin="round"/></svg>';
  }
  if(x.kind==='circle-diameter'&&Number.isInteger(x.diameter)&&x.diameter>=4&&x.diameter<=18){
   return '<svg class="question-art" viewBox="0 0 320 140" role="img" aria-label="원의 지름 그림"><circle cx="160" cy="70" r="61" fill="#e7f5da" stroke="#2f655d" stroke-width="3"/><path d="M99 70 H221" stroke="#e9904d" stroke-width="4"/><circle cx="160" cy="70" r="4" fill="#2f655d"/><text x="160" y="58" text-anchor="middle" font-size="14">'+x.diameter+'cm</text></svg>';
  }
  if(x.kind==='fraction-compare'&&Number.isInteger(x.total)&&x.total>=2&&x.total<=10&&[x.first,x.second].every(v=>Number.isInteger(v)&&v>0&&v<x.total)&&x.first!==x.second){
   const w=240/x.total;
   return '<svg class="question-art" viewBox="0 0 320 145" role="img" aria-label="같은 크기로 나눈 '+x.total+'칸의 위·아래 그림, 위 '+x.first+'칸, 아래 '+x.second+'칸 색칠"><rect width="320" height="145" rx="15" fill="#f4faf5"/>'+[x.first,x.second].map((n,j)=>'<text x="12" y="'+(40+j*56)+'" font-size="13">'+(j?'아래':'위')+'</text>'+Array.from({length:x.total},(_,i)=>'<rect x="'+(52+i*w)+'" y="'+(16+j*56)+'" width="'+w+'" height="40" fill="'+(i<n?'#eea759':'#fff')+'" stroke="#32655d"/>').join('')).join('')+'</svg>';
  }
  if(x.kind==='bar-chart'&&Array.isArray(x.values)&&x.values.length===3&&x.values.every(v=>Number.isInteger(v)&&v>0&&v<=20)){
   const max=Math.max(...x.values);
   return '<figure class="question-art"><svg viewBox="0 0 320 180" role="img" aria-label="간식 투표, 사과 '+x.values[0]+'명, 바나나 '+x.values[1]+'명, 당근 '+x.values[2]+'명"><rect width="320" height="180" rx="15" fill="#edf8f1"/>'+['사과','바나나','당근'].map((name,i)=>'<text x="8" y="'+(43+i*48)+'" font-size="15" fill="#325e52">'+name+'</text><rect x="80" y="'+(22+i*48)+'" width="'+(190*x.values[i]/max)+'" height="28" fill="'+['#ef9f92','#f4d477','#91c5ab'][i]+'" rx="6"/><text x="'+(86+190*x.values[i]/max)+'" y="'+(42+i*48)+'" font-size="13">'+x.values[i]+'명</text>').join('')+'</svg><figcaption>간식 투표 막대그래프</figcaption></figure>';
  }
  if(x.kind==='angle'&&typeof x.right==='boolean'){
   return '<svg class="question-art" viewBox="0 0 320 130" role="img" aria-label="각의 모습"><path d="M90 105 H250 M90 105 L'+(x.right?'90 17':'160 30')+'" fill="none" stroke="#2f655d" stroke-width="5" stroke-linecap="round"/><circle cx="90" cy="105" r="5" fill="#eaa452"/></svg>';
  }
  if(x.kind==='circle-radius'&&Number.isInteger(x.radius)&&x.radius>=2&&x.radius<=9){
   return '<svg class="question-art" viewBox="0 0 320 140" role="img" aria-label="중심에서 원 둘레까지 이어진 반지름 그림"><circle cx="160" cy="70" r="61" fill="#e7f5da" stroke="#2f655d" stroke-width="3"/><path d="M160 70 H221" stroke="#e9904d" stroke-width="4"/><circle cx="160" cy="70" r="4" fill="#2f655d"/><text x="190" y="58" text-anchor="middle" font-size="14">'+x.radius+'cm</text></svg>';
  }
  if(x.kind==='clock'&&Number.isInteger(x.hour)&&x.hour>=1&&x.hour<=12&&x.minute===0){
   const angle=x.hour*Math.PI/6,ex=160+31*Math.sin(angle),ey=68-31*Math.cos(angle);
   return '<svg class="question-art" viewBox="0 0 320 136" role="img" aria-label="시계 그림"><circle cx="160" cy="68" r="62" fill="#fff" stroke="#2f655d" stroke-width="3"/>'+Array.from({length:12},(_,i)=>'<text x="'+(160+49*Math.sin((i+1)*Math.PI/6))+'" y="'+(73-49*Math.cos((i+1)*Math.PI/6))+'" text-anchor="middle" font-size="12">'+(i+1)+'</text>').join('')+'<path d="M160 68 L160 22" stroke="#3875a5" stroke-width="4" stroke-linecap="round"/><path d="M160 68 L'+ex+' '+ey+'" stroke="#dd8752" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="68" r="4" fill="#315f9e"/></svg>';
  }
  if(x.kind==='data'&&Array.isArray(x.values)&&x.values.length===3&&x.values.every(v=>Number.isInteger(v)&&v>0&&v<=20)){
   return '<figure class="question-art"><table class="learning-table"><caption>간식 투표</caption><thead><tr><th scope="col">간식</th><th scope="col">사람 수</th></tr></thead><tbody>'+['사과','바나나','당근'].map((name,i)=>'<tr><th scope="row">'+name+'</th><td>'+x.values[i]+'명</td></tr>').join('')+'</tbody></table></figure>';
  }
 }
 // Numeric labels are taken from the question stem only, never the solution.
 const ns=(q.q.replace(/(\d),(?=\d{3}\b)/g,'$1').match(/\d+/g)||[]).slice(0,2).map(Number).filter(n=>Number.isFinite(n)&&n>=0&&n<=100000000);
 let left,right,caption,labels=[];
 if(s==='수학'){
  if(q.unit==='math-money'){left='👛';right='🧾';caption='돈 계산';labels=ns}
  else if(q.unit==='math-mul'){left='📦';right='📦';caption='묶음으로 생각하기';labels=ns}
  else {left=q.q.includes('사과')?'🍎':q.q.includes('책')?'📚':'🟢';right=q.q.includes('배')?'🍐':q.q.includes('책')?'📚':left;caption='수량을 비교해요';labels=ns}
 }else if(s==='문해력'){[left,right,caption]=(Object.hasOwn(artThemes,q.contentId)?artThemes[q.contentId]:null)||['📚','🔎','문해력 탐험']}
 else{[left,right,caption]=['🎧','💬','영어 탐험']}
 return '<svg class="question-art" viewBox="0 0 320 112" role="img" aria-label="'+caption+'"><rect x="0" y="0" width="320" height="112" rx="16" fill="#e8f5ee"/><path d="M0 85 Q60 62 125 86 T320 82 V112 H0Z" fill="#b8dfcb"/><rect x="35" y="13" width="110" height="80" rx="15" fill="#fff" stroke="#a2cdb9"/><rect x="175" y="13" width="110" height="80" rx="15" fill="#fff" stroke="#a2cdb9"/><text x="90" y="54" text-anchor="middle" font-size="33">'+left+'</text><text x="230" y="54" text-anchor="middle" font-size="33">'+right+'</text>'+labels.map((n,i)=>'<text x="'+(i?230:90)+'" y="78" fill="#245d58" text-anchor="middle" font-size="17" font-weight="bold">'+n.toLocaleString('ko-KR')+'</text>').join('')+'<text x="160" y="107" fill="#245d58" text-anchor="middle" font-size="13">'+caption+'</text></svg>';
}
function renderQuestionArt(q,s){const el=document.getElementById('question-art');if(el)el.innerHTML=questionArt(q,s)}
