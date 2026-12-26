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
 if(s==='수학'&&validPlace20(q.place20))return place20Art(q.place20);
 if(s==='수학'&&validStory17(q.story17))return story17Art(q.story17);
 if(s==='문해력'&&Object.hasOwn(photoArt,q.contentId)){const [file,title,credit,url]=photoArt[q.contentId];return '<figure class="photo-art question-art"><img src="assets/'+file+'.webp" alt="'+title+'"><figcaption>'+title+' · <a href="https://commons.wikimedia.org/wiki/File:'+url+'" target="_blank" rel="noopener noreferrer">'+credit+'</a></figcaption></figure>'}

 if(s==='문해력'&&Object.hasOwn(reading14Art,q.contentId))return reading14Scene(q.contentId);
 if(s==='문해력'&&Object.hasOwn(economy17Themes,q.contentId))return economy17Art(q.contentId);

 if(s==='수학'&&q.art&&typeof q.art==='object'){
  const x=q.art;
  if(x.kind==='grade3-line'&&[0,1,2].includes(x.shape)){
   return '<svg class="question-art" viewBox="0 0 320 110" role="img" aria-label="가로선, '+(x.shape===0?'양끝에 점':x.shape===1?'왼쪽에 점과 오른쪽에 화살표':'양끝에 화살표')+'"><rect width="320" height="110" rx="14" fill="#edf8f1"/><path d="M45 55 H275" stroke="#315f9e" stroke-width="4"/>'+(x.shape<2?'<circle cx="45" cy="55" r="6" fill="#315f9e"/>':'<path d="M58 43 L45 55 L58 67" fill="none" stroke="#315f9e" stroke-width="4"/>')+(x.shape===0?'<circle cx="275" cy="55" r="6" fill="#315f9e"/>':'<path d="M262 43 L275 55 L262 67" fill="none" stroke="#315f9e" stroke-width="4"/>')+'</svg>';
  }
  if(x.kind==='grade3-picture'&&Array.isArray(x.values)&&x.values.length===3&&x.values.every(v=>Number.isInteger(v)&&v>=1&&v<=7)&&[1,2,5].includes(x.scale)){
   const labels=['월','화','수'];return '<figure class="question-art"><svg viewBox="0 0 320 176" role="img" aria-label="독서 그림그래프, 책 그림 하나는 '+x.scale+'권, '+labels.map((v,i)=>v+'요일 그림 '+x.values[i]+'개').join(', ')+'"><rect width="320" height="176" rx="14" fill="#edf8f1"/>'+labels.map((v,i)=>'<text x="12" y="'+(30+i*39)+'" font-size="15">'+v+'</text>'+Array.from({length:x.values[i]},(_,j)=>'<rect x="'+(54+j*32)+'" y="'+(10+i*39)+'" width="21" height="25" rx="3" fill="#f1bf67" stroke="#41685d"/><path d="M'+(60+j*32)+' '+(13+i*39)+' v19" stroke="#41685d"/>').join('')).join('')+'<rect x="54" y="137" width="21" height="25" rx="3" fill="#f1bf67" stroke="#41685d"/><text x="85" y="155" font-size="15">책 그림 1개 = '+x.scale+'권</text></svg><figcaption>요일별 독서량</figcaption></figure>';
  }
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
 else{[left,right,caption]=q.englishBank===19&&Object.hasOwn(english19Art,q.englishTheme)?english19Art[q.englishTheme]:['🎧','💬','영어 탐험']}
 return '<svg class="question-art" viewBox="0 0 320 112" role="img" aria-label="'+caption+'"><rect x="0" y="0" width="320" height="112" rx="16" fill="#e8f5ee"/><path d="M0 85 Q60 62 125 86 T320 82 V112 H0Z" fill="#b8dfcb"/><rect x="35" y="13" width="110" height="80" rx="15" fill="#fff" stroke="#a2cdb9"/><rect x="175" y="13" width="110" height="80" rx="15" fill="#fff" stroke="#a2cdb9"/><text x="90" y="54" text-anchor="middle" font-size="33">'+left+'</text><text x="230" y="54" text-anchor="middle" font-size="33">'+right+'</text>'+labels.map((n,i)=>'<text x="'+(i?230:90)+'" y="78" fill="#245d58" text-anchor="middle" font-size="17" font-weight="bold">'+n.toLocaleString('ko-KR')+'</text>').join('')+'<text x="160" y="107" fill="#245d58" text-anchor="middle" font-size="13">'+caption+'</text></svg>';
}
function renderQuestionArt(q,s){const el=document.getElementById('question-art');if(el)el.innerHTML=questionArt(q,s)}

// v0.39 reading layout and quantitative models. Only the known quantities are
// rendered; the quantity the learner must calculate is always a question mark.
const story17Labels={
 join:['동화책','과학책','전체 권수'],increase:['처음 모은 것','더 받은 것','지금 개수'],remaining:['처음 색종이','사용한 것','남은 것'],comparison:['첫째','둘째','차이'], 'missing-start':['받은 뒤 전체','더 받은 것','처음 모은 것'],'two-step':['처음 책','새 책','빌려 준 책','남은 책'],groups:['한 봉지에','봉지 수','전체 개수'],share:['전체 연필','친구 수','한 명당'],budget:['처음 용돈','쓴 돈','남은 돈'],purchase:['한 권 가격','공책 수','전체 가격'],ribbons:['분홍 리본','파란 리본','전체 길이']
};
const story17Units={
 join:['권','권','권'],increase:['장','장','장'],remaining:['장','장','장'],comparison:['쪽','쪽','쪽'],'missing-start':['장','장','장'],'two-step':['권','권','권','권'],groups:['개','봉지','개'],share:['자루','명','자루'],budget:['원','원','원'],purchase:['원','권','원'],ribbons:['cm','cm','cm']
};
function validStory17(m){
 return !!m&&Object.hasOwn(story17Labels,m.type)&&Array.isArray(m.nums)&&m.nums.length===(m.type==='two-step'?3:2)&&m.nums.every(n=>Number.isSafeInteger(n)&&n>0&&n<=9999)
}
function learningEscape(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function story17Art(m){
 if(!validStory17(m))return '';
 const type=m.type,nums=m.nums,labels=story17Labels[type],units=story17Units[type],known=(i)=>nums[i].toLocaleString('ko-KR')+units[i],unknown='? '+units[labels.length-1],ink='#285257';
 const text=(x,y,t,size=15,color=ink,weight=600)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'">'+learningEscape(t)+'</text>';
 const box=(x,y,w,h,label,val,color='#e5f3ff')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="'+color+'" stroke="#8cb7b8" stroke-width="1.5"/>'+text(x+w/2,y+19,label,13)+text(x+w/2,y+41,val,19,'#244760',700);
 const symbol=(x,y,which)=>which==='book'?'<g transform="translate('+x+' '+y+')"><rect x="-15" y="-14" width="30" height="28" rx="4" fill="#8fb8db" stroke="#476783" stroke-width="1.5"/><path d="M-9 -8 H9 M-9,-2 H7 M-9,4 H5" stroke="#eff8ff" stroke-width="2" stroke-linecap="round"/></g>':which==='sticker'?'<g transform="translate('+x+' '+y+')"><path d="M0 -15 L5 -5 L16 -4 L8 4 L10 15 L0 10 L-10 15 L-8 4 L-16 -4 L-5 -5Z" fill="#f9cc6c" stroke="#a77c32" stroke-width="1.5"/></g>':which==='person'?'<g transform="translate('+x+' '+y+')"><circle cy="-8" r="7" fill="#f5c8a8"/><rect x="-9" y="0" width="18" height="17" rx="7" fill="#7db7aa"/></g>':'<g transform="translate('+x+' '+y+')"><path d="M-12 -13 H12 L10 15 H-10Z" fill="#f0d4a1" stroke="#ad8a54" stroke-width="1.5"/><circle cx="-4" cy="1" r="2.5" fill="#aa7448"/><circle cx="4" cy="6" r="2.5" fill="#aa7448"/></g>';
 let body='';
 if(['join','increase','ribbons'].includes(type)){
  if(type==='ribbons'){
   const w=324*nums[0]/(nums[0]+nums[1]),right=324-w;body='<rect x="18" y="32" width="'+w+'" height="34" rx="7" fill="#f6c5d8" stroke="#cc82a2"/><rect x="'+(18+w)+'" y="32" width="'+right+'" height="34" rx="7" fill="#c0dcf7" stroke="#82aede"/>'+text(18+w/2,54,known(0),16)+text(18+w+right/2,54,known(1),16)+text(18+w/2,22,labels[0],13)+text(18+w+right/2,22,labels[1],13)+'<path d="M18 77 V85 H342 V77" fill="none" stroke="#61858a" stroke-width="2"/>'+box(112,100,136,55,labels[2],unknown,'#fff2cd');
  }else{
   const ic=type==='join'?'book':'sticker';
   body=symbol(88,25,ic)+symbol(272,25,ic)+box(17,45,142,53,labels[0],known(0))+box(201,45,142,53,labels[1],known(1),'#e2f3df')+'<path d="M88 100 V114 H180 M272 100 V114 H180 V122" stroke="#719a9c" stroke-width="2" fill="none" stroke-linecap="round"/>'+box(110,125,140,48,labels[2],unknown,'#fff2cd');
  }
 }else if(['remaining','budget','missing-start'].includes(type)){
  const total=known(0),part=known(1),missing=type==='missing-start';
  body=box(78,10,204,55,labels[0],total,'#e5f3ff')+'<path d="M180 66 V83 M84 91 V83 H276 V91" stroke="#719a9c" stroke-width="2.5" fill="none"/>'+
  box(16,94,158,57,missing?labels[2]:labels[1],missing?unknown:part,missing?'#fff2cd':'#f7e6cc')+
  box(186,94,158,57,missing?labels[1]:labels[2],missing?part:unknown,missing?'#f7e6cc':'#fff2cd');
 }else if(type==='comparison'){
  const max=Math.max(...nums),w1=208*nums[0]/max,w2=208*nums[1]/max;
  body=text(35,35,labels[0],14)+text(35,81,labels[1],14)+'<rect x="68" y="15" width="'+w1+'" height="28" rx="6" fill="#a9d9ec"/><rect x="68" y="61" width="'+w2+'" height="28" rx="6" fill="#b8dcb1"/>'+text(310,35,known(0),15)+text(310,81,known(1),15)+'<path d="M'+(68+w2)+' 92 V103 H'+(68+w1)+' V92" stroke="#789a9b" stroke-width="2" fill="none"/>'+box(109,113,142,53,'얼마나 더?',unknown,'#fff2cd');
 }else if(type==='two-step'){
  body=box(7,18,110,54,labels[0],known(0))+box(125,18,110,54,labels[1],known(1),'#e2f3df')+box(243,18,110,54,labels[2],known(2),'#f7e6cc')+'<path d="M62 74 V93 H298 V74 M180 93 V113" stroke="#719a9c" stroke-width="2" fill="none"/>'+box(104,116,152,53,labels[3],unknown,'#fff2cd');
 }else{
  const icon=type==='share'?'person':type==='purchase'?'book':'bag';
  body=box(17,12,158,53,labels[0],known(0))+box(185,12,158,53,labels[1],known(1),'#e2f3df')+
   Array.from({length:Math.min(9,nums[1])},(_,i)=>symbol(30+(i+.5)*300/Math.min(9,nums[1]),89,icon)).join('')+box(108,117,144,53,labels[2],unknown,'#fff2cd');
 }
 const description=labels.map((t,i)=>t+' '+(i<nums.length?known(i):unknown)).join(' · ');
 return '<svg class="question-art story-model" data-story-model="'+type+'" viewBox="0 0 360 180" role="img" aria-label="'+learningEscape(description)+'"><rect x="1" y="1" width="358" height="178" rx="19" fill="#f5faf6" stroke="#d1e6db"/>'+body+'</svg>'
}
const story17Hints={
 join:'서로 다른 두 묶음에 몇 개(권)씩 있는지 먼저 찾아보세요. 두 수를 모으면 무엇을 알 수 있나요?',
 increase:'처음 가진 수와 새로 받은 수를 찾아보세요. 처음보다 많아졌나요, 적어졌나요?',
 remaining:'처음에 몇 개가 있었고 얼마를 사용했는지 확인해 보세요.',
 comparison:'두 양이 얼마나 다른지 찾는 문제예요. 두 사람의 수를 비교해 보세요.',
 'missing-start':'마지막 수는 이미 알고 있어요. 어떤 일이 있었는지 거꾸로 생각해 보세요.',
 'two-step':'먼저 무슨 일이 있었나요? 그다음에 무엇이 달라졌나요? 두 번 나누어서 생각해 보세요.',
 groups:'한 봉지에 있는 개수와 같은 봉지 수를 따로 찾아보세요.',
 share:'전체가 몇 개인지, 몇 사람에게 똑같이 나누는지 확인해 보세요.',
 budget:'가지고 있던 돈과 실제 사용한 돈을 구분해 보세요.',
 purchase:'공책 한 권의 가격과 몇 권을 샀는지 찾아보세요.',
 ribbons:'리본 두 개의 길이가 각각 몇 cm인지 확인해 보세요.'
};
function learningHintControls(q,s){
 const hint=s==='수학'&&validPlace20(q.place20)?(q.place20.op==='+'?'일의 자리끼리 먼저 더해요. 10이 되거나 넘으면 십의 자리로 한 묶음을 옮길 수 있어요.':'일의 자리끼리 먼저 빼요. 모자라면 십의 자리에서 한 묶음을 가져와 일의 자리 10개로 바꿔요.'):s==='수학'&&validStory17(q.story17)?story17Hints[q.story17.type]:s==='문해력'&&q.readingSkill?({'글 속 단서 찾기':'질문에 나온 낱말을 먼저 찾고, 비슷한 뜻을 가진 문장이 글에 있는지 확인해 보세요.','핵심 내용 짧게 답하기':'글에서 가장 중요한 대상이나 내용을 찾아 짧게 표현해 보세요.','이유·관계 생각하기':'글에 직접 나온 사실과 그 사실로부터 알 수 있는 이유를 구분해 보세요.'}[q.readingSkill]||'질문을 먼저 읽고 글의 근거를 찾아보세요.'):null;
 return hint?'<details class="learning-hint"><summary>💡 생각할 힌트</summary><p>'+learningEscape(hint)+'</p></details>':''
}
function renderLearningText(q,s){
 const el=document.getElementById('q');if(!el)return;
 if(s==='문해력'&&q.q.includes('\n')){
  const at=q.q.lastIndexOf('\n');el.innerHTML='<div class="reading-passage"><small>📖 읽을 글</small><p>'+learningEscape(q.q.slice(0,at))+'</p></div><div class="reading-prompt"><small>🔎 질문</small><p>'+learningEscape(q.q.slice(at+1))+'</p></div>'
 }else el.textContent=q.q
}
function mathWorkControls(q,s){return s==='수학'&&validStory17(q.story17)?'<label class="work-note-label" for="work-note">✏️ 풀이 생각 (선택)</label><textarea id="work-note" maxlength="500" rows="2" placeholder="어떤 수를 어떻게 계산할지 답 확인 전에 적어 보세요."></textarea><p class="muted">풀이 글은 부모님이 볼 수 있으며 자동 정답률에는 반영하지 않아요.</p>':''}
function mathWorkEntry(q){
 const value=document.getElementById('work-note')?.value;
 if(!validStory17(q?.story17)||typeof value!=='string'||!value.trim())return {};
 return {workNote:value.trim().slice(0,500),workQuestion:q.q.slice(0,500)}
}

// Context illustrations for abstract economic topics: no numeric returns,
// recommendations or text revealing a question answer.
const economy17Themes={
 budget:['장보기와 용돈','wallet','notebook'],'save-goal':['저축 생활','jar','notebook'],'needs-wants':['생활 속 물건','book','gift'],'purchasing-power':['물건과 돈','wallet','basket'],
 stock:['회사와 경제','company','coins'],bond:['금융과 약속','bank','notebook'],property:['생활 속 자산','house','trees'],risk:['선택과 경제','wallet','sign'],diversify:['여러 가지 자산','house','coins'],compound:['돈과 시간','coins','clock']
};
function economy17Art(id){
 const [,left,right]=economy17Themes[id],ink='#486268';
 const paths={
 wallet:'<rect x="16" y="28" width="110" height="76" rx="14" fill="#b98c65" stroke="#705d4c" stroke-width="3"/><rect x="20" y="20" width="85" height="20" rx="3" fill="#a7d6a9" stroke="#779f7b" stroke-width="2"/><rect x="91" y="49" width="44" height="30" rx="8" fill="#e5b38b" stroke="#705d4c" stroke-width="2"/><circle cx="112" cy="64" r="5" fill="#fff2ca"/>',
 notebook:'<rect x="30" y="12" width="90" height="105" rx="9" fill="#fffdf3" stroke="#84a8a2" stroke-width="3"/><path d="M46 15V114 M57 38 H104 M57 55 H104 M57 72 H104 M57 89 H94" stroke="#acc8c5" stroke-width="3" stroke-linecap="round"/><path d="M122 22 L134 28 L83 104 L72 110 L74 98Z" fill="#e9bd61" stroke="#a68745" stroke-width="2"/>',
 jar:'<path d="M39 40 Q20 52 23 91 Q25 117 75 117 Q125 117 127 91 Q130 51 111 40Z" fill="#e3f3ed" stroke="#7ba69b" stroke-width="3"/><rect x="42" y="24" width="66" height="20" rx="6" fill="#9fbaa6"/><circle cx="55" cy="95" r="14" fill="#f6cb69" stroke="#bd9748" stroke-width="2"/><circle cx="93" cy="99" r="13" fill="#f6cb69" stroke="#bd9748" stroke-width="2"/>',
 book:'<path d="M16 23 Q48 12 75 29 Q102 12 134 23 V105 Q104 95 75 109 Q47 95 16 105Z" fill="#fff8da" stroke="#829eaa" stroke-width="3"/><path d="M75 29V109 M28 39 H62 M28 54 H62 M28 69 H62 M87 39 H121 M87 54 H121 M87 69 H121" stroke="#b1c2c6" stroke-width="3"/>',
 gift:'<rect x="24" y="52" width="102" height="64" rx="8" fill="#eaa4af" stroke="#b77383" stroke-width="2"/><rect x="18" y="45" width="114" height="22" rx="7" fill="#f2c1c8" stroke="#b77383" stroke-width="2"/><path d="M75 22 Q40 3 44 29 Q49 47 75 45 Q101 47 106 29 Q110 3 75 22 M75 45V116" stroke="#f9df86" stroke-width="9" fill="none" stroke-linecap="round"/>',
 basket:'<path d="M25 48 H125 L115 111 H35Z" fill="#e5bf88" stroke="#b49261" stroke-width="3"/><path d="M49 49 Q50 10 75 10 Q100 10 101 49" stroke="#ac8d61" stroke-width="8" fill="none"/><circle cx="48" cy="44" r="15" fill="#e99782"/><circle cx="83" cy="42" r="20" fill="#9dcf8a"/><path d="M45 63 V99 M68 63 V99 M91 63 V99 M111 63 V99" stroke="#f6d7a9" stroke-width="5"/>',
 company:'<rect x="18" y="27" width="76" height="94" rx="4" fill="#b4d4e8" stroke="#7194a9" stroke-width="3"/><rect x="84" y="56" width="48" height="65" rx="3" fill="#edcc95" stroke="#ae946a" stroke-width="3"/>'+[40,60,80].map(y=>'<rect x="31" y="'+y+'" width="19" height="12" rx="2" fill="#eff8ff"/><rect x="62" y="'+y+'" width="19" height="12" rx="2" fill="#eff8ff"/>').join('')+'<rect x="101" y="72" width="16" height="12" rx="2" fill="#fff4dd"/>',
 coins:'<ellipse cx="58" cy="102" rx="41" ry="15" fill="#caa34e"/><rect x="17" y="76" width="82" height="25" fill="#e5bd61"/><ellipse cx="58" cy="76" rx="41" ry="15" fill="#f9db82" stroke="#bb974d" stroke-width="2"/><ellipse cx="100" cy="57" rx="30" ry="30" fill="#f6d277" stroke="#bb974d" stroke-width="3"/><circle cx="100" cy="57" r="19" fill="none" stroke="#fdf0b6" stroke-width="3"/>',
 bank:'<path d="M11 41 L75 11 L139 41Z" fill="#8eabc8" stroke="#65809a" stroke-width="2"/><rect x="21" y="44" width="108" height="68" rx="3" fill="#eaf0ef"/><path d="M38 46V109 M64 46V109 M86 46V109 M112 46V109" stroke="#91b4b9" stroke-width="11"/><rect x="13" y="112" width="124" height="11" rx="3" fill="#8ca9b0"/>',
 house:'<rect x="26" y="55" width="98" height="63" rx="5" fill="#f8d9ad" stroke="#b08d67" stroke-width="2"/><path d="M12 58 L75 14 L138 58Z" fill="#cd8b78" stroke="#ac7061" stroke-width="2"/><rect x="61" y="83" width="28" height="35" rx="4" fill="#85b4a1"/><rect x="36" y="68" width="18" height="20" rx="3" fill="#b9dce8"/><rect x="97" y="68" width="18" height="20" rx="3" fill="#b9dce8"/>',
 trees:'<path d="M65 115 V53 M104 115 V65" stroke="#9c795c" stroke-width="10" stroke-linecap="round"/><circle cx="43" cy="55" r="27" fill="#9bc78d"/><circle cx="77" cy="42" r="28" fill="#82b980"/><circle cx="100" cy="65" r="26" fill="#b5d69a"/>',
 sign:'<path d="M75 29V117" stroke="#a88966" stroke-width="8" stroke-linecap="round"/><path d="M22 28 H101 L123 43 L101 58 H22Z" fill="#b9d8e5" stroke="#80a4b7" stroke-width="2"/><path d="M31 64 H130 V94 H31 L10 79Z" fill="#f5d38a" stroke="#c9a360" stroke-width="2"/>',
 clock:'<circle cx="75" cy="65" r="53" fill="#fff7dd" stroke="#88aaa6" stroke-width="5"/><path d="M75 25 V35 M75 95 V105 M35 65 H45 M105 65 H115" stroke="#708e8a" stroke-width="3" stroke-linecap="round"/><path d="M75 65 V38 M75 65 L95 78" stroke="#587c83" stroke-width="5" stroke-linecap="round"/>'
 };
 return '<svg class="question-art economy-context-art" viewBox="0 0 360 170" role="img" aria-label="생활 속 경제 이해 도움 그림"><rect x="1" y="1" width="358" height="168" rx="18" fill="#f3f8ed" stroke="#d7e5d2"/><ellipse cx="90" cy="128" rx="69" ry="9" fill="#c8d9c4"/><ellipse cx="270" cy="128" rx="69" ry="9" fill="#c8d9c4"/><g transform="translate(15,4)">'+paths[left]+'</g><g transform="translate(195,4)">'+paths[right]+'</g><text x="180" y="151" text-anchor="middle" font-size="15" font-weight="650" fill="'+ink+'">'+'생활 속 경제 · 예시 그림</text></svg>'
}


// Original contextual scenes, no answer labels, units or source-photo claims.
const reading14Art={
 magnets:['물리 탐험','#ecf5ff','<rect x="58" y="42" width="82" height="30" rx="9" fill="#ed6a62"/><rect x="100" y="42" width="40" height="30" rx="5" fill="#6394d3"/><rect x="190" y="29" width="65" height="48" rx="12" fill="#fff" stroke="#798aa9"/><path d="M204 50h36M222 37v26" stroke="#bccee9" stroke-width="5" stroke-linecap="round"/>'],
 'ice-density':['물질 탐험','#e7f7fb','<path d="M107 27h100l-13 71h-74z" fill="#d7eef7" stroke="#5e97ae" stroke-width="3"/><path d="M113 53h88l-8 44h-70z" fill="#a0dce9"/><rect x="43" y="46" width="45" height="42" rx="10" fill="#b2e8fa" stroke="#75b2d0"/><rect x="235" y="37" width="40" height="45" rx="10" fill="#d9f5ff" stroke="#75b2d0"/>'],
 'cloud-watch':['날씨 탐험','#e9f4ff','<circle cx="245" cy="35" r="22" fill="#ffd378"/><path d="M37 69q-8-24 21-27 16-28 42-9 21-2 30 17 25-1 24 19zM164 82q-7-15 12-21 10-23 33-12 20-5 27 13 21-1 23 20z" fill="#fff" stroke="#bad0e5" stroke-width="3"/>'],
 hearing:['우리 몸 탐험','#fff1eb','<circle cx="103" cy="58" r="39" fill="#ffd1b6"/><path d="M104 38c24-14 37 13 24 29-7 8-4 19-19 20-11 0-11-12-5-18 17-18 3-22-2-10" fill="none" stroke="#b76a53" stroke-width="6" stroke-linecap="round"/><path d="M183 36v44l24-14V50z" fill="#7e9ac7"/><path d="M218 43q19 15 0 30M232 32q33 26 0 52" stroke="#7e9ac7" stroke-width="4" fill="none" stroke-linecap="round"/>'],
 braille:['함께 읽는 세상','#f4eafa','<rect x="79" y="21" width="161" height="80" rx="12" fill="#fff" stroke="#b8a3cf" stroke-width="3"/><g fill="#a190b8"><circle cx="113" cy="43" r="6"/><circle cx="130" cy="60" r="6"/><circle cx="113" cy="77" r="6"/><circle cx="170" cy="43" r="6"/><circle cx="187" cy="43" r="6"/><circle cx="187" cy="77" r="6"/><circle cx="213" cy="60" r="6"/></g><path d="M38 103q14-36 32-29l24 15" stroke="#e8b99c" stroke-width="15" fill="none" stroke-linecap="round"/>'],
 celadon:['박물관 탐험','#eff7ed','<rect x="40" y="92" width="240" height="8" rx="4" fill="#b8ae95"/><path d="M129 24h62v12q-25 17-6 29 36 30 4 37h-58q-32-7 4-37 19-12-6-29z" fill="#78b6a4" stroke="#427e70" stroke-width="3"/><path d="M143 76q17-20 34 0M150 84q10-11 20 0" stroke="#e8eed8" stroke-width="4" fill="none"/><circle cx="73" cy="55" r="20" fill="#e3c6a5"/><rect x="238" y="31" width="24" height="55" rx="7" fill="#c0d3c6"/>'],
 'unit-price':['마트 산책','#fff4df','<rect x="59" y="30" width="79" height="65" rx="8" fill="#ffcf85" stroke="#bd955f" stroke-width="3"/><rect x="173" y="21" width="94" height="74" rx="8" fill="#9dd8b4" stroke="#77ac91" stroke-width="3"/><path d="M72 42h52M186 34h66" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect x="83" y="72" width="31" height="12" rx="3" fill="#fff"/><rect x="202" y="72" width="39" height="12" rx="3" fill="#fff"/>'],
 'opportunity-cost':['선택 탐험','#f3efff','<rect x="45" y="35" width="70" height="59" rx="7" fill="#7da7d8"/><path d="M55 45h48M55 54h48" stroke="#f9fafb" stroke-width="4"/><rect x="122" y="30" width="70" height="64" rx="8" fill="#ffcb80"/><path d="M130 52h54M155 38v48" stroke="#fff" stroke-width="4"/><rect x="202" y="41" width="66" height="53" rx="9" fill="#9dd2b0"/><circle cx="235" cy="67" r="15" fill="#fff9cf"/>'],
 'forest-fungi':['숲속 탐험','#eaf6df','<path d="M29 96q30-43 75-15t94-8q45-10 93 20V112H29z" fill="#94be79"/><rect x="73" y="64" width="126" height="23" rx="11" fill="#af8663"/><circle cx="88" cy="76" r="8" fill="#e6c39a"/><path d="M215 92v-24M254 94V76" stroke="#ead6b3" stroke-width="10"/><path d="M188 69q27-51 54 0zM233 77q21-39 42 0z" fill="#bf805d"/>'],
 'emergency-savings':['생활 경제','#fff0e8','<rect x="93" y="44" width="137" height="53" rx="21" fill="#eba6a9"/><circle cx="203" cy="58" r="5" fill="#89596a"/><path d="M131 44h40M101 92v9M212 92v9" stroke="#bd727e" stroke-width="7" stroke-linecap="round"/><circle cx="161" cy="26" r="17" fill="#f9ce74" stroke="#d7a34c" stroke-width="3"/><path d="M56 75l12-20 12 20zM252 74l12-19 12 19z" fill="#b7c9e2"/>']
};
function reading14Scene(id){const r=reading14Art[id];return '<svg class="question-art reading14-scene" viewBox="0 0 320 122" role="img" aria-label="'+r[0]+'"><rect width="320" height="122" rx="16" fill="'+r[1]+'"/>'+r[2]+'<text x="160" y="117" text-anchor="middle" font-size="13" fill="#385d59">'+r[0]+'</text></svg>'}

const english19Art={'일상':['🏠','💬','일상 영어'],'학교':['🏫','🎧','학교 영어'],'친구':['👋','💬','친구와 영어'],'이동':['🗺️','💬','길에서 영어'],'음식':['🍽️','💬','음식점 영어'],'자연':['🌿','💬','자연 탐험 영어'],'날씨':['☁️','💬','날씨 영어'],'여행':['🧳','💬','여행 영어'],'경제':['🛍️','💬','생활 경제 영어']};

function place20Art(m){
 if(!validPlace20(m))return '';
 const digits=n=>[Math.floor(n/10),n%10],ink='#285257';
 const text=(x,y,t,size=16,weight=600)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="'+size+'" fill="'+ink+'" font-weight="'+weight+'">'+learningEscape(t)+'</text>';
 const block=(x,y,n,ten)=>Array.from({length:n},(_,i)=>ten?'<rect x="'+(x+i*10)+'" y="'+y+'" width="7" height="30" rx="2" fill="#83b5d7" stroke="#4c809e"/>':'<rect x="'+(x+(i%5)*10)+'" y="'+(y+Math.floor(i/5)*10)+'" width="8" height="8" rx="2" fill="#f6cb75" stroke="#bd9252"/>').join('');
 const row=(n,y)=>{const [t,o]=digits(n);return text(50,y+21,n,24,700)+block(88,y,t,true)+block(220,y+4,o,false)};
 return '<svg class="question-art place-model" data-place-skill="'+place20Skill(m)+'" viewBox="0 0 320 168" role="img" aria-label="'+learningEscape('십의 자리와 일의 자리: '+m.a+' '+m.op+' '+m.b+' = ?')+'"><rect width="320" height="168" rx="16" fill="#f0f9f4"/>'+text(130,20,'십의 자리',13)+text(247,20,'일의 자리',13)+row(m.a,30)+text(25,93,m.op,24,700)+row(m.b,72)+'<path d="M25 111h270" stroke="#8eaaa0" stroke-width="2"/><rect x="83" y="120" width="100" height="32" rx="8" fill="#fff5d4" stroke="#bda55f"/><rect x="205" y="120" width="84" height="32" rx="8" fill="#fff5d4" stroke="#bda55f"/>'+text(133,143,'?',23,700)+text(247,143,'?',23,700)+'</svg>';
}
