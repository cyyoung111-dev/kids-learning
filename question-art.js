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
 if(s==='문해력'&&studyPhoto106[q?.contentId]&&isVerifiedReadingSource(q)){
  return studyPhotoMarkup106(q)||studySceneMarkup106('listen');
 }
 if(s==='영어')return studySceneMarkup106(contextScene106(q,s));

 if(s==='문해력'&&(q?.hanja72||q?.hanja73)){const info=hanjaQuestionInfo(q);if(info){const r=info.root;return '<div class="hanja-card"><span lang="ko-Hani" class="hanja-glyph">'+r[0]+'</span><div><small class="hanja-stage">'+(info.type==='root'?'① 뜻 알아보기':'② 낱말 적용하기')+'</small><br><span class="hanja-sound">소리: '+r[1]+'</span></div></div>'}}
 if(s==='수학'&&validGraph23(q))return graph23Art(q);
 if(s==='수학'&&validPlace20(q.place20))return place20Art(q.place20);
 if(s==='수학'&&validStory17(q.story17))return story17Art(q.story17);
 if(s==='수학'&&validGrade3Place(q))return grade3PlaceArt(q);

 if(s==='문해력'&&q.contentId==='pensive-bodhisattva')return '<figure class="photo-art question-art"><img src="assets/pensive-bodhisattva.webp" alt="국립중앙박물관 소장 금동 반가사유상 덕수3312"><figcaption>국립중앙박물관 소장 사진 · <a href="https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1256&amp;schM=view" target="_blank" rel="noopener noreferrer">국립중앙박물관 · 공공누리 제1유형(출처 표시)</a></figcaption></figure>';
 if(s==='문해력'&&Object.hasOwn(reading90Art,q.contentId))return reading90Scene(q.contentId);
 if(s==='문해력'&&Object.hasOwn(reading15Art,q.contentId))return reading15Scene(q.contentId);
 if(s==='문해력'&&Object.hasOwn(photoArt,q.contentId)){const [file,title,credit,url]=photoArt[q.contentId];return '<figure class="photo-art question-art"><img src="assets/'+file+'.webp" alt="'+title+'"><figcaption>'+title+' · <a href="https://commons.wikimedia.org/wiki/File:'+url+'" target="_blank" rel="noopener noreferrer">'+credit+'</a></figcaption></figure>'}

 if(s==='문해력'&&Object.hasOwn(reading14Art,q.contentId))return reading14Scene(q.contentId);
 if(s==='문해력'&&Object.hasOwn(economy17Themes,q.contentId))return economy17Art(q.contentId);

 if(s==='수학'&&q.art&&typeof q.art==='object'){
  const x=q.art;
  if(x.kind==='grade3-rectangle'&&Number.isInteger(x.w)&&x.w>=3&&x.w<=6&&Number.isInteger(x.height)&&x.height>=3&&x.height<=9){
   const scale=100/Math.max(x.w,x.height),w=x.w*scale,h=x.height*scale,l=160-w/2,t=35+(100-h)/2;
   return '<svg class="question-art grade3-rectangle" viewBox="0 0 320 166" role="img" aria-label="네 각이 직각인 사각형, 가로 '+x.w+'cm, 세로 '+x.height+'cm"><rect width="320" height="166" rx="14" fill="#edf8f1"/><rect x="'+l+'" y="'+t+'" width="'+w+'" height="'+h+'" fill="#f4d080" stroke="#315f9e" stroke-width="3"/><path d="M'+(l+12)+' '+t+' v12 h-12" stroke="#315f9e" fill="none" stroke-width="2"/><text x="160" y="'+(t-8)+'" text-anchor="middle" font-size="16">'+x.w+' cm</text><text x="'+(l-7)+'" y="'+(t+h/2+5)+'" text-anchor="end" font-size="16">'+x.height+' cm</text></svg>';
  }
  if(x.kind==='grade3-unit-fraction'&&[x.d,x.e].every(v=>Number.isInteger(v)&&v>=2&&v<=10)&&x.d!==x.e){
   const row=(count,y)=>Array.from({length:count},(_,i)=>'<rect x="'+(28+264*i/count)+'" y="'+y+'" width="'+(264/count)+'" height="30" fill="'+(i===0?'#f0a34d':'#fff')+'" stroke="#45675c"/>').join('');
   return '<svg class="question-art grade3-unit-fraction" viewBox="0 0 320 122" role="img" aria-label="같은 크기 막대 두 개, 첫 막대 '+x.d+'등분 중 한 칸, 둘째 막대 '+x.e+'등분 중 한 칸"><rect width="320" height="122" rx="14" fill="#edf8f1"/>'+row(x.d,15)+row(x.e,72)+'<text x="160" y="62" text-anchor="middle" font-size="13">각 전체의 크기는 같아요</text></svg>';
  }
  if(x.kind==='grade3-tenths'&&Number.isInteger(x.a)&&x.a>=1&&x.a<=9){
   return '<svg class="question-art grade3-tenths" viewBox="0 0 320 105" role="img" aria-label="전체를 10등분한 칸 중 색칠한 '+x.a+'칸"><rect width="320" height="105" rx="14" fill="#edf8f1"/>'+Array.from({length:10},(_,i)=>'<rect x="'+(20+28*i)+'" y="24" width="28" height="56" fill="'+(i<x.a?'#f0a34d':'#fff')+'" stroke="#45675c"/>').join('')+'</svg>';
  }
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
 // P1-4: a context illustration is decorative when the question has no
 // validated quantitative model. Never pull arbitrary first two numbers
 // from a sentence: e.g. hours/minutes aren't interchangeable quantities.
 let left,right,caption,labels=[];
 if(s==='수학'){
  const k=mathPrincipleKey(q),meta=mathFallbackArt77[k]||mathFallbackArt77.other;
  [left,right,caption]=meta;labels=knownMathQuantities77(q,k);if(!labels.length)return studySceneMarkup106('math');
 }else if(s==='문해력'){[left,right,caption]=(Object.hasOwn(artThemes,q.contentId)?artThemes[q.contentId]:null)||['📚','🔎','문해력 탐험']}
 else{[left,right,caption]=q.englishSkill!=='듣기 이해'&&[19,20].includes(q.englishBank)&&Object.hasOwn(english19Art,q.englishTheme)?english19Art[q.englishTheme]:['🎧','💬','영어 탐험']}
 return '<svg class="question-art" viewBox="0 0 320 112" role="img" aria-label="'+caption+'"><rect x="0" y="0" width="320" height="112" rx="16" fill="#e8f5ee"/><path d="M0 85 Q60 62 125 86 T320 82 V112 H0Z" fill="#b8dfcb"/><rect x="35" y="13" width="110" height="80" rx="15" fill="#fff" stroke="#a2cdb9"/><rect x="175" y="13" width="110" height="80" rx="15" fill="#fff" stroke="#a2cdb9"/><text x="90" y="54" text-anchor="middle" font-size="33">'+left+'</text><text x="230" y="54" text-anchor="middle" font-size="33">'+right+'</text>'+labels.map((n,i)=>'<text x="'+(i?230:90)+'" y="78" fill="#245d58" text-anchor="middle" font-size="17" font-weight="bold">'+learningEscape(typeof n==='number'?n.toLocaleString('ko-KR'):n)+'</text>').join('')+'<text x="160" y="107" fill="#245d58" text-anchor="middle" font-size="13">'+caption+'</text></svg>';
}
function knownMathQuantities77(q,key){
 const allowed={add:['+'],sub:['-','−'],multi:['×'],div:['÷'],money:['+','-','−','×','÷'],lengthSame:['+','-','−']};
 if(!Object.hasOwn(allowed,key)||typeof q?.ex!=='string'||!/^\d+$/.test(String(q.answer||'')))return [];
 const m=q.ex.match(/^([0-9]+)\s*([+−×÷-])\s*([0-9]+)\s*=\s*([0-9]+)/);if(!m||!allowed[key].includes(m[2]))return [];
 const a=Number(m[1]),b=Number(m[3]),answer=Number(q.answer),computed=m[2]==='+'?a+b:m[2]==='×'?a*b:m[2]==='÷'?a/b:a-b;
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||computed!==answer||Number(m[4])!==answer)return [];
 // Only quantities explicitly present in the prompt; never a computed or
 // guessed operand. Numeric token boundaries prevent 12 matching 123.
 const stem=String(q.q||'').replace(/(\d),(?=\d{3}\b)/g,'$1'),ns=(stem.match(/\d+/g)||[]).map(Number);
 if(!ns.includes(a)||!ns.includes(b))return [];
 const unit=key==='lengthSame'&&typeof inferredQuantityUnit77==='function'?inferredQuantityUnit77(q):null;
 return [a,b].map(n=>n.toLocaleString('ko-KR')+(unit||''))
}
const mathFallbackArt77={
 add:['📦','📦','수량을 모아 봐요'],sub:['📦','🧩','남은 양과 차이를 생각해요'],multi:['📦','📦','같은 양의 묶음'],div:['📦','🧩','똑같이 나누기'],money:['👛','🧾','돈 계산'],
 clock:['⏳','🗓️','시각 알아보기'],clockElapsed:['⏳','🗓️','시간의 흐름'],time:['⏳','🔢','시간과 단위'],
 length:['📏','📐','길이 단위'],lengthKm:['🚶','🗺️','거리와 단위'],lengthSame:['📏','📐','같은 단위의 길이'],lengthUnit:['📏','🗺️','알맞은 길이 단위'],measure:['🥤','⚖️','들이와 무게'],measureChoice:['🥤','⚖️','알맞은 들이·무게 단위'],
 frac:['🍰','🧩','전체와 부분'],fracCompare:['🍰','🧩','분수의 크기'],unitFracCompare:['🍰','🧩','한 조각의 크기'],mixedCompare:['🍰','🧩','대분수의 크기'],fracOf:['🍰','🧩','전체의 일부분'],fracType:['🍰','🧩','분수와 전체'],fracAdd:['🍰','🧩','분수 계산'],fracMul:['🍰','🧩','분수 계산'],fracDiv:['🍰','🧩','분수 계산'],equivalent:['🍰','🧩','같은 크기의 분수'],
 decimal:['🔢','🧩','소수와 자릿값'],decimalCompare:['🔢','🧩','소수의 크기'],decimalAdd:['🔢','🧩','소수 계산'],decimalMul:['🔢','🧩','소수 계산'],decimalDiv:['🔢','🧩','소수 계산'],big:['🔢','🧩','큰 수와 자릿값'],estimate:['🔢','💭','어림하기'],
 table:['📋','🔎','자료표 읽기'],graph:['📊','🔎','그림그래프 읽기'],graphBuild:['📋','📊','표와 그림그래프'],chart:['📊','🔎','그래프 읽기'],average:['📊','🔎','평균 알아보기'],
 shape:['📐','🧩','도형의 성질'],angle:['📐','🧩','각 알아보기'],angleSum:['📐','🧩','각의 크기'],line:['📐','🧩','선과 끝점'],circle:['⭕','📐','원의 성질'],circleUpper:['⭕','📐','원의 둘레와 넓이'],transform:['📐','🧩','도형의 이동'],polygon:['📐','🧩','다각형'],area:['📐','🧩','둘레와 넓이'],solid:['📦','🧩','입체도형'],volume:['📦','📐','부피와 겉넓이'],
 pattern:['🔢','🧩','규칙 찾기'],mixed:['🔢','🧩','계산 순서'],factors:['🔢','🧩','약수와 배수'],probability:['🎲','💭','가능성'],ratio:['🔢','🧩','비와 비율'],proportion:['🔢','🧩','비례 배분'],other:['📒','✏️','수학 생각하기']
};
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
 return hint?'<details class="learning-hint"><summary>💡 생각할 힌트</summary><p>'+(s==='수학'&&validStory17(q.story17)?'① 어떤 일이 일어났나요?<br>② 숫자마다 무엇을 나타내나요? 단위도 확인해요.<br>③ 마지막 문장이 무엇을 묻나요?<br><br>':'')+learningEscape(hint)+'</p></details>':''
}
function renderLearningText(q,s){
 const el=document.getElementById('q');if(!el)return;q={...q,q:listeningPrompt93(q)};
 if(s==='문해력'&&q.q.includes('\n')){
  const at=q.q.lastIndexOf('\n');el.innerHTML=((q.readingLong109===1||q.readingLong111===1||q.readingGuided112===1||q.readingLong115===1||q.readingLong117===1||q.readingProbeBank121===1)?'<div class="reading-passage long-reading109"><small>📖 읽을 글</small>'+q.q.slice(0,at).split('\n\n').map(p=>'<p>'+learningEscape(p)+'</p>').join('')+'</div>':'<div class="reading-passage"><small>📖 읽을 글</small><p>'+learningEscape(q.q.slice(0,at))+'</p></div>')+'<div class="reading-prompt"><small>🔎 질문</small><p>'+learningEscape(q.q.slice(at+1))+'</p></div>'
 }else if(s==='영어'&&q.englishBank===20&&q.q.includes('\n')){
  const at=q.q.lastIndexOf('\n');el.innerHTML='<div class="dialogue-context"><small>💬 회화 상황</small><p>'+learningEscape(q.q.slice(0,at).replace(/^상황: /,''))+'</p><div class="dialogue-flow">'+(dialogueListening93(q)?'<span>① 영어 상황·질문 듣기</span><span>② 알맞은 대답 고르기</span>':'<span>① 상대방 말 듣기</span><span>② 내 대답 말하기</span>')+'</div><p>'+learningEscape(q.q.slice(at+1))+'</p></div>'
 }else el.textContent=q.q
}
// A worked-example teaching card is separate from the independently marked question.
// Guides never inspect a question's answer except to exclude accidentally equal example results.
const mathPrinciples={
 add:['묶음을 모으는 덧셈','같은 자리끼리 모아요. 낱개 10개는 십 묶음 1개, 십 묶음 10개는 백 묶음 1개로 바꿀 수 있어요.','어느 자리에서 새 묶음이 생기는지 생각해 보세요.','23 + 18 → 20 + 10, 3 + 8 → 30 + 11 = 41','41','왜 10개가 모이면 윗자리로 옮기나요?'],
 sub:['묶음을 풀어 빼기','빼려는 양을 확인해요. 아래 자리의 낱개가 모자라면 윗자리 1묶음을 아래 자리 10개로 바꿔요. 전체 양은 그대로예요.','빌린 뒤 남은 윗자리와 아래 자리를 따로 생각해 보세요.','42 − 17 → 42 = 30 + 12 → (30 − 10) + (12 − 7) = 25','25','묶음을 풀었는데 왜 전체 수는 같나요?'],
 multi:['같은 수가 여러 묶음','한 묶음의 양과 묶음 수를 먼저 구별해요. 큰 수는 자릿값으로 나눈 뒤 각 부분의 묶음을 모을 수 있어요.','무엇을 몇 번 더하는 것인지 말해 보세요.','14 × 3 = (10 × 3) + (4 × 3) = 30 + 12 = 42','42','곱셈을 덧셈으로 설명하면 어떻게 되나요?'],
 div:['전체를 똑같이 나누기','전체, 한 묶음의 수 또는 묶음의 개수를 구별해요. 곱셈으로 다시 모아 처음 양이 되는지 확인해요.','남는 양은 한 묶음을 더 만들 수 없는 만큼이어야 해요.','17개를 5개씩 → 5개씩 3묶음, 낱개 2개. 5 × 3 + 2 = 17','17|3|2','왜 나머지가 나누는 수보다 작아야 하나요?'],
 estimate:['어림하여 크기 확인하기','정해진 자릿수에 맞출 때 가까운 두 수를 비교해요. 정확한 계산 전후에 대략 어느 크기여야 하는지 확인할 수 있어요.','각 수를 먼저 어림한 뒤 계산해요.','276 → 300, 143 → 100. 합은 약 400','400','어림한 결과와 정확한 답의 차이가 작은 이유는 무엇인가요?'],
 line:['끝점과 뻗는 방향','점을 찾아요. 끝점이 어디 있는지, 화살표가 어느 방향으로 계속되는지 살펴보세요.','양쪽이 멈추는지, 한쪽 또는 양쪽으로 뻗는지 그림으로 설명해요.',null,null,'그림의 끝점이 몇 개인지와 뻗는 방향을 설명해 보세요.'],
 angle:['직각을 알아보기','종이 모서리처럼 딱 맞게 만나는 각을 기준으로 비교해요. 모양을 돌려도 각의 크기는 변하지 않아요.','그림의 모서리 하나씩을 종이 모서리와 비교해 보세요.',null,null,'어느 각에 종이 모서리를 대면 확인할 수 있나요?'],
 circle:['원과 중심의 관계','원의 가운데 점과 가장자리 점을 연결해 봐요. 중심을 지나 반대쪽 가장자리까지 이어지는 선도 상상해 보세요.','연결한 선의 길이 관계를 그림으로 설명해요.',null,null,'원의 중심을 기준으로 선의 길이 관계를 설명해 보세요.'],
 length:['길이 단위를 같은 크기로 맞추기','큰 단위에 작은 단위가 몇 개 들어가는지 생각해요. 같은 단위로 바꾼 뒤 계산해야 크기를 비교할 수 있어요.','길이의 단위가 서로 같아졌는지 확인해 보세요.','2cm 4mm = 20mm + 4mm = 24mm','24','왜 cm와 mm를 그대로 더하면 안 될까요?'],
 time:['시간을 같은 단위로','시계에서 1분은 60초예요. 필요한 경우 분을 초로 바꾸고, 같은 단위끼리 계산해요.','처음 시간과 더하거나 빼는 시간을 구분해요.','2분 7초 = 120초 + 7초 = 127초','127','왜 시간은 100이 아니라 60을 기준으로 바꾸나요?'],
 frac:['똑같은 크기로 나눈 부분','전체를 똑같은 크기로 나눠야 해요. 분모는 전체를 나눈 개수, 분자는 생각하는 부분의 개수예요.','전체와 선택한 부분을 먼저 찾아요.','같은 크기의 조각 5개 중 2개를 고르면 2/5','2/5','똑같은 크기로 나누어야 하는 이유는 무엇일까요?'],
 fracCompare:['같은 전체에서 분수의 크기','비교할 때 전체의 크기가 같은지 봐요. 조각 크기가 같으면 가져간 조각 수로 비교해요.','두 분수의 조각 크기와 조각 수를 각각 비교해 보세요.','같은 크기의 네 조각 중 1개와 3개: 3/4가 더 커요.','3/4','분모가 같은 두 분수를 어떻게 비교하나요?'],
 unitFracCompare:['같은 전체에서 한 조각의 크기','크기가 같은 전체를 똑같이 나눌 때, 조각 수가 많아지면 한 조각은 작아져요.','두 전체의 크기가 같은지, 한 조각이 얼마나 큰지 살펴봐요.',null,null,'나누는 조각 수가 많아지면 왜 한 조각은 작아지나요?'],
 mixedCompare:['대분수의 크기 비교','온전한 전체 묶음 수를 먼저 비교해요. 그것이 같으면 남은 조각의 크기를 비교해요.','자연수 부분이 같은지 보고, 분모가 같은 남은 조각은 분자를 비교해요.',null,null,'대분수에서 먼저 어떤 부분을 비교하는지 설명해 보세요.'],
 fracOf:['전체에서 일부분 찾기','전체를 분모만큼 똑같이 나눈 뒤 분자만큼의 부분을 모아요.','전체, 한 부분의 크기, 가져갈 부분 수 순서로 생각해요.','15개 중 2/3 → 한 부분 5개, 두 부분 10개','10','왜 먼저 똑같이 나누고 그다음 여러 부분을 모으나요?'],
 fracType:['분수와 온전한 묶음','분모만큼 조각을 모으면 온전한 전체 하나가 돼요. 분자만큼 조각을 모아 온전한 묶음과 남은 조각을 구별해요.','분자와 분모의 관계를 말하거나 묶음으로 그려 보세요.',null,null,'온전한 전체와 남은 조각을 어떻게 나눌 수 있나요?'],
 decimal:['십분의 일과 소수','전체 1을 똑같이 10개로 나누면 한 조각은 0.1이에요. 소수점 왼쪽은 일의 자리, 오른쪽 첫 자리는 십분의 일 자리예요.','온전한 전체가 몇 개이고 작은 조각이 몇 개인지 생각해요.','전체 2개와 0.1 조각 3개 = 2.3','2.3','소수점 양쪽 숫자가 나타내는 크기가 어떻게 다른가요?'],
 decimalCompare:['소수의 자릿값 비교','가장 큰 자리부터 같은 자리끼리 비교해요. 앞자리가 같을 때 다음 자리로 넘어가요.','정수 부분이 같은지부터 살펴보세요.','1.4와 1.7은 일의 자리가 같고 십분의 일 자리는 4보다 7이 커요.','1.7','왜 소수점 아래 숫자의 개수만 비교하면 안 될까요?'],
 measure:['들이와 무게의 단위','큰 단위와 작은 단위의 관계를 확인해요. 1L는 1000mL, 1kg은 1000g이에요.','모두 같은 단위로 바꾼 다음 필요한 계산을 해요.','2kg 300g = 2000g + 300g = 2300g','2300','큰 단위 하나를 작은 단위 1000개로 바꿔도 양이 같은 이유는 무엇인가요?'],
 graphBuild:['표의 수를 그림으로 바꾸기','표의 수는 실제 물건의 양이에요. 그래프 그림 한 개가 여러 물건을 나타낼 수 있으므로 범례를 먼저 봐요.','표에 있는 양을 그림 한 개가 나타내는 양으로 나누거나, 그림 수와 범례를 곱해 표의 값과 비교해요.',null,null,'그림을 몇 개 그리는지 어떻게 결정했는지 설명해 보세요.'],
 graph:['그림이나 그래프 읽기','제목과 범례, 단위를 먼저 봐요. 그림 하나가 실제 여러 개를 나타낼 수도 있어요.','필요한 항목의 그림 수와 한 그림이 나타내는 양으로 실제 수를 알아봐요.','별 그림 1개가 책 2권이라면 그림 4개는 책 8권','8','왜 범례를 먼저 확인해야 하나요?'],
 money:['생활 속 돈의 크기','가진 돈, 물건 가격, 개수, 사용한 돈을 구분해요. 각각의 수가 어떤 뜻인지 생각해요.','무엇을 합하거나 빼야 하는지 말하고 계산해요.','5000원에서 1800원을 쓰면 3200원이 남아요.','3200','계산하기 전에 무엇을 알아야 하나요?'],
 shape:['도형의 성질을 살펴보기','변, 꼭짓점, 각을 각각 찾아요. 크기나 방향만 달라져도 같은 성질을 가진 도형일 수 있어요.','길이가 같은 변과 각의 모양을 비교해요.',null,null,'그 도형을 구별한 기준은 무엇인가요?'],
 big:['큰 수의 자릿값','왼쪽 자리는 오른쪽 자리의 10배 크기예요. 자리마다 나타내는 묶음 수를 생각하면 큰 수를 읽고 비교할 수 있어요.','가장 큰 자리부터 확인해요.','3,540 = 3,000 + 500 + 40','3540','0이 있는 자리도 왜 필요한가요?'],
 pattern:['변하는 규칙 찾기','연속된 두 양을 비교해서 무엇이 얼마만큼 변하는지 찾아요. 여러 쌍에서도 같은 규칙인지 확인해요.','찾은 규칙을 다음 항목에 적용해요.','2, 5, 8, 11은 3씩 커져요. 다음은 14','14','처음 한 쌍뿐 아니라 다른 쌍도 확인하는 이유는?'],
 transform:['모양은 그대로 위치만 변화','기준 꼭짓점을 하나 고르고 처음과 이동 뒤의 위치를 비교해요. 옮기거나 돌려도 변의 길이와 각은 변하지 않아요.','방향과 칸 수를 각각 살펴봐요.',null,null,'같은 모양이라고 판단할 수 있는 이유는 무엇인가요?'],
 polygon:['꼭짓점과 변의 관계','한 꼭짓점에서 다른 꼭짓점으로 선을 이어 봐요. 변과 대각선을 구분하고 이미 연결한 선을 중복해서 세지 않아요.','이웃한 꼭짓점인지 먼저 확인해요.',null,null,'그 선을 변과 구분하는 이유는 무엇인가요?'],
 mixed:['계산 순서와 묶음','전체 상황을 먼저 그림으로 생각해요. 여러 개씩 묶인 양은 한 부분으로 계산한 뒤 다른 양을 모으거나 빼요.','괄호에 해당하는 부분과 나머지를 구분해요.','5개가 있고 3개씩 4묶음이 더 생겨요. 5 + (3 × 4) = 17','17','왜 묶음 전체를 먼저 계산하는 것이 상황과 잘 맞나요?'],
 factors:['같은 크기의 묶음 찾기','두 양을 남김없이 나눌 수 있는 묶음 크기를 각각 찾아요. 두 양 모두에 해당하는 크기를 비교해요.','가능한 묶음 중 문제 조건에 맞는 것을 골라요.','12와 18을 각각 남김없이 묶는 공통 크기는 1, 2, 3, 6','6','두 양 모두에 나누어떨어져야 하는 까닭은?'],
 equivalent:['조각을 다시 묶어도 양은 같아요','전체와 선택한 부분을 같은 수만큼 더 잘게 나누거나 같은 크기로 다시 묶으면 차지하는 양은 그대로예요.','분자와 분모가 함께 변하는지 확인해요.','2/6은 두 조각씩 다시 묶으면 1/3과 같은 양','1/3','분자와 분모를 같은 수로 바꿔야 하는 이유는?'],
 fracAdd:['조각 크기를 맞추어 합하기','서로 다른 크기의 조각은 그대로 개수만 더할 수 없어요. 전체를 같은 크기의 조각으로 다시 나누고 선택한 조각을 합해요.','분모가 같아졌을 때 분자를 계산해요.','1/2 + 1/4 = 2/4 + 1/4 = 3/4','3/4','왜 분모끼리 더하면 안 되나요?'],
 fracMul:['일부분의 또 일부분','먼저 전체에서 한 분수가 나타내는 부분을 찾아요. 그 부분을 다시 똑같이 나누고 필요한 조각을 골라요.','처음 전체를 기준으로 남은 양을 표현해요.','1/2의 1/3은 전체를 6등분한 한 조각, 1/6','1/6','두 번 나누어 생각한 조각이 왜 더 작아지나요?'],
 fracDiv:['몇 묶음 들어가는지 생각하기','나누는 분수가 한 묶음의 크기라면 전체 양 안에 그 크기가 몇 번 들어가는지 생각해요. 같은 조각 크기로 비교하면 묶음 수를 알 수 있어요.','몫만큼 다시 곱하면 처음 양인지 확인해요.','3/4 안에 1/4 크기는 3번 들어가요.','3','나눗셈을 곱셈으로 어떻게 확인할 수 있나요?'],
 decimalAdd:['같은 소수 자리끼리 모으기','소수점은 일의 자리와 작은 자리의 경계예요. 소수점을 맞추면 같은 크기의 묶음끼리 더하거나 뺄 수 있어요.','자릿값이 같은 수끼리 계산해요.','1.2 + 0.35 = 1.20 + 0.35 = 1.55','1.55','소수점 아래에 0을 붙여도 크기가 같은 이유는?'],
 decimalMul:['작은 묶음을 여러 번 모으기','소수는 0.1이나 0.01 같은 작은 단위의 묶음으로 볼 수 있어요. 같은 양을 여러 번 모은 뒤 원래 단위로 표현해요.','어림으로 곱한 크기가 타당한지 확인해요.','0.3 × 4 = 0.1이 12개 = 1.2','1.2','왜 0.1이 10개 모이면 1인가요?'],
 decimalDiv:['작은 단위로 바꾸어 나누기','전체를 더 작은 단위의 묶음으로 바꾸면 자연수 나눗셈처럼 똑같이 나누기 쉬워요. 마지막에 원래 단위로 돌아와요.','나눈 양을 다시 모아 처음 양인지 확인해요.','1.2 ÷ 3 → 0.1이 12개를 셋에 나누어 0.4씩','0.4','단위를 바꾸어도 전체 양이 그대로인 이유는?'],
 area:['둘레와 넓이 구분','둘레는 가장자리를 한 바퀴 도는 길이, 넓이는 안쪽을 채우는 단위 넓이의 개수예요. 삼각형 두 개를 맞붙여 평행사변형을 생각할 수도 있어요.','문제가 길이를 묻는지 안쪽 넓이를 묻는지 확인해요.',null,null,'같은 도형의 둘레와 넓이는 무엇이 다른가요?'],
 solid:['입체도형의 구성','면은 평평한 부분, 모서리는 두 면의 만나는 선, 꼭짓점은 모서리가 만나는 점이에요. 그림에서 뒤쪽에도 같은 구성이 있는지 생각해요.','한 종류만 골라 중복 없이 세어요.',null,null,'보이지 않는 면이나 모서리는 어떻게 찾을까요?'],
 average:['전체 양을 고르게 나누기','여러 값의 합을 모두 같게 나누어 갖는다고 상상해요. 평균은 전체를 항목 수로 똑같이 나눈 값이에요.','먼저 전체 양과 항목 수를 구분해요.','4, 7, 10의 합은 21, 세 곳에 같게 나누면 7','7','평균이 모든 자료의 실제 값과 같을 필요가 없는 이유는?'],
 probability:['가능성 비교','일어날 수 있는 결과를 먼저 생각하고, 각 결과의 가능성이 같은지 확인해요. 같은 가능성이라면 원하는 결과가 전체에서 차지하는 부분을 비교할 수 있어요.','확실한 일, 불가능한 일, 그 사이를 구분해요.',null,null,'전체 가능한 경우가 무엇인지 설명해 보세요.'],
 ratio:['두 양의 관계 비교','무엇을 기준으로 무엇을 비교하는지 먼저 정해요. 기준 양이 달라지면 같은 차이라도 비율은 달라질 수 있어요.','두 양의 단위를 맞추고 기준 양을 확인해요.',null,null,'비율의 기준이 되는 양은 무엇인가요?'],
 proportion:['전체를 비의 단위로 나누기','비의 각 수를 합해 전체가 몇 똑같은 단위인지 생각해요. 한 단위 크기를 알아내고 각 부분에 필요한 단위를 모아요.','배분한 두 양을 더해 원래 전체가 되는지 확인해요.','20개를 2:3으로 나누면 5묶음, 한 묶음 4개. 8개와 12개','8|12','비의 두 수를 더하는 이유는 무엇인가요?'],
 volume:['공간을 단위 정육면체로 채우기','부피는 안에 채울 수 있는 작은 정육면체의 개수예요. 겉넓이는 바깥 면의 넓이를 모은 것이므로 부피와 다른 양이에요.','한 층의 개수와 층 수, 또는 바깥 면을 구분해요.',null,null,'부피와 겉넓이의 단위가 다른 이유는 무엇인가요?'],
 circleUpper:['원 둘레와 안쪽 넓이','지름과 원의 둘레의 크기 비율이 일정해요. 원을 같은 부채꼴 여러 개로 나누고 번갈아 붙이면 넓이의 원리도 생각할 수 있어요.','둘레의 길이를 묻는지 원 안쪽 넓이를 묻는지 확인해요.',null,null,'반지름이 커지면 둘레와 안쪽 넓이는 어떻게 달라질까요?'],
 chart:['그래프의 축과 값 읽기','제목, 축, 범례, 단위를 먼저 봐요. 막대는 길이, 꺾은선은 값과 변화, 원그래프는 전체에서 차지하는 부분을 나타내요.','필요한 항목의 값을 같은 단위로 비교해요.',null,null,'범례나 축의 눈금을 먼저 확인하는 이유는?'],
 other:['원리를 찾아보기','문제가 묻는 양과 주어진 조건을 구별해요. 그림을 그리거나 작은 수로 먼저 시험해 봐요.','계산한 뒤 처음 조건에 맞는지 다시 확인해요.',null,null,'어떤 방법을 선택했는지와 그 이유를 설명해 보세요.']
};
function legacyMathPrincipleKey77(q){
 const skill=q?.grade3?.skill;
 const grade3={add:'add',sub:'sub','estimate-add':'estimate','estimate-sub':'estimate',mul:'multi',quotient:'div',remainder:'div','circle-ratio':'circle',radius:'circle',diameter:'circle',line:'line',right:'angle',length:'length',seconds:'time','seconds-add':'time','seconds-sub':'time','fraction-of':'fracOf','fraction-type':'fracType','mixed-fraction':'fracType','fraction-picture':'frac','fraction-compare':'fracCompare',tenths:'decimal','decimal-compare':'decimalCompare',measure:'measure','measure-add':'measure','measure-sub':'measure','picture-difference':'graph','picture-total':'graph','part-missing':'sub','start-missing':'add','partial-product':'multi','division-inverse':'div','division-check':'div','quadrilateral':'shape','compass-radius':'circle','length-unit':'length','time-regroup':'time','unit-fraction-compare':'unitFracCompare','fraction-kind-balanced':'fracType','improper-from-mixed':'fracType','mixed-compare':'mixedCompare','fraction-wholes':'fracType','decimal-diagram':'decimal','measure-unit':'measure','picture-row':'graph','graph-build':'graphBuild','graph-scale':'graphBuild'};
 if(Object.hasOwn(grade3,skill))return grade3[skill];
 if(validPlace20(q?.place20))return q.place20.op==='+'?'add':'sub';
 if(validStory17(q?.story17)){const t=q.story17.type;if(['join','increase'].includes(t))return 'add';if(['remaining','comparison','missing-start'].includes(t))return 'sub';if(t==='two-step')return 'mixed';if(t==='groups')return 'multi';if(t==='share')return 'div';if(t==='ribbons')return 'length';return 'money'}
 if(['circle-radius','circle-diameter'].includes(q?.art?.kind))return 'circle';if(['angle','triangle-right'].includes(q?.art?.kind))return 'angle';
 const upper={'same-denominator':'fracAdd','fraction-add':'fracAdd','fraction-multiply':'fracMul','fraction-divide':'fracDiv','decimal-add':'decimalAdd','decimal-multiply':'decimalMul','decimal-divide':'decimalDiv'};
 if(Object.hasOwn(upper,q?.upperStyle))return upper[q.upperStyle];
 const unit={'math-add':'add','math-sub':'sub','math-mul':'multi','math-div':'div','math-length':'length','math-time':'time','math-fraction':'frac','math-decimal':'decimal','math-money':'money','math-mass':'measure','math-data':'chart','math-angle':'angle','math-circle':'circleUpper','math-rounding':'estimate','math-shape':'shape','math-big-number':'big','math-pattern':'pattern','math-transform':'transform','math-polygon':'polygon','math-mixed':'mixed','math-factors':'factors','math-equivalent':'equivalent','math-area':'area','math-solid':'solid','math-average':'average','math-probability':'probability','math-ratio':'ratio','math-volume':'volume','math-proportion':'proportion'};
 return Object.hasOwn(unit,q?.unit)?unit[q.unit]:'other'
}
function mathPrincipleKey(q){
 if(q?.mathProbeForm124==='least-common-multiple')return 'commonMultiple124';
 if(q?.mathProbeForm124==='rounding-down')return 'roundDown124';
 if(q?.mathProbeForm124==='table-selected-total')return 'table';
 const art=q?.art?.kind,unit=q?.unit,stem=String(q?.q||''),skill=q?.grade3?.skill;
 if(art==='clock')return 'clock';
 if(art==='data')return 'table';
 if(art==='supplementary'||q?.upperStyle==='supplementary')return 'angleSum';
 if(unit==='math-time'&&skill!=='seconds'&&!['seconds-add','seconds-sub','time-regroup'].includes(skill)&&q?.answerUnit!=='초'&&!/몇\s*초/.test(stem))return 'clockElapsed';
 if(unit==='math-length'){
  if(skill==='length-unit'||/가장 알맞은 단위|알맞은 길이 단위/.test(stem))return 'lengthUnit';
  const units=[...new Set((stem.match(/(?:\d)\s*(km|cm|mm|m)\b/gi)||[]).map(x=>x.match(/(km|cm|mm|m)$/i)[1].toLowerCase()))];
  if(validStory17(q?.story17)&&q.story17.type==='ribbons'||units.length===1&&(!q.answerUnit||units.includes(q.answerUnit))&&!(/몇\s*(km|cm|mm|m)\b/i.test(stem)&&!units.includes(stem.match(/몇\s*(km|cm|mm|m)\b/i)[1].toLowerCase())))return 'lengthSame';
  if(units.includes('km')||/km.*몇\s*m\b/.test(stem))return 'lengthKm';
  if(units.length===0&&!/단위/.test(stem))return 'lengthSame'
 }
 if(unit==='math-mass'&&skill==='measure-unit')return 'measureChoice';
 if(unit==='math-fraction'&&art==='fraction-compare')return 'fracCompare';
 if(unit==='math-decimal'&&art==='fraction-compare')return 'decimalCompare';
 return legacyMathPrincipleKey77(q)
}
Object.assign(mathPrinciples,{
 clock:['시계의 바늘로 시각 읽기','짧은바늘은 시, 긴바늘은 분을 나타내요. 긴바늘이 한 바퀴 돌면 한 시간이 지나가요.','긴바늘과 짧은바늘을 구별해 지금 시각을 읽어 봐요.',null,null,'두 시계바늘이 각각 무엇을 나타내나요?'],
 clockElapsed:['시각과 지나는 시간','시각은 어느 순간이고 시간은 얼마나 지났는지 나타내요. 60분은 1시간이에요.','처음 시각에서 지난 분만큼 나아가 보세요. 60분이 되면 시간을 바꿔요.',null,null,'시각과 지나간 시간은 어떻게 다른가요?'],
 lengthSame:['같은 단위의 길이 더하기와 빼기','두 길이가 같은 단위이면 그 단위의 개수를 모으거나 차이를 구할 수 있어요.','이어 붙인 길이인지 두 길이의 차이인지 먼저 생각해 보세요.',null,null,'길이 단위를 바꾸지 않고 계산할 수 있는 때는 언제인가요?'],
 lengthUnit:['물건의 크기에 알맞은 길이 단위 고르기','아주 작은 길이는 mm, 연필처럼 작은 물건은 cm, 방이나 교실의 길이는 m, 도시 사이처럼 먼 거리는 km로 나타내기 편해요.','어떤 물건이나 거리의 크기인지 떠올려 보세요.',null,null,'작은 물건과 먼 거리에 서로 다른 단위를 쓰는 이유는?'],
 lengthKm:['킬로미터와 미터','큰 단위와 작은 단위의 관계를 확인해요. 1km는 1000m이고 길이는 바뀌지 않아요.','킬로미터 부분을 미터로 바꾼 뒤 주어진 나머지 길이를 계산해요.',null,null,'단위를 바꿔도 실제 거리는 왜 같나요?'],
 measureChoice:['들이와 무게에 맞는 단위 고르기','들이는 그릇 안에 들어가는 양이고 무게는 물건이 얼마나 무거운지 나타내요. 작은 들이는 mL, 큰 들이는 L, 가벼운 물건은 g, 무거운 물건은 kg이 편리해요.','먼저 무엇을 재는지, 양이 어느 정도인지 생각해 보세요.',null,null,'같은 숫자라도 들이와 무게는 왜 다른 단위를 쓸까요?'],
 table:['자료표에서 필요한 값 찾기','표의 제목과 단위를 확인하고 가로·세로 제목이 만나는 칸에서 값을 찾아요.','묻는 항목의 값을 찾은 뒤 더하거나 차이를 비교해요.',null,null,'표에서 찾은 값이 어떤 항목의 값인지 어떻게 알 수 있나요?'],
 angleSum:['일직선의 두 각의 합','한 점에서 일직선을 양쪽으로 나눈 각의 합은 180도예요.','전체 각에서 이미 아는 쪽의 각을 빼요.',null,null,'일직선 위 두 각의 크기를 함께 더하면 얼마인가요?']
});
function mathWorkEligible(q){return !!q&&typeof q.q==='string'&&(validStory17(q.story17)||validPlace20(q.place20)||typeof q.unit==='string'&&q.unit.startsWith('math-'))}
function validGrade3Place(q){
 const m=q?.grade3;return !!m&&['add','sub'].includes(m.skill)&&Number.isInteger(m.a)&&Number.isInteger(m.b)&&m.a>=100&&m.a<=999&&m.b>=100&&m.b<=999&&(m.skill==='add'?m.a+m.b:m.a-m.b)===Number(q.answer)&&Number(q.answer)>=0
}
function grade3PlaceArt(q){
 const m=q.grade3,pack=n=>[String(n)[0],String(n)[1],String(n)[2]],xs=[105,185,265],op=m.skill==='add'?'+':'−';
 const row=(n,y)=>pack(n).map((d,i)=>'<rect x="'+(xs[i]-29)+'" y="'+(y-25)+'" width="58" height="35" rx="6" fill="'+['#d7e7fb','#d9f0df','#fff0c9'][i]+'"/><text x="'+xs[i]+'" y="'+y+'" text-anchor="middle" font-size="22" fill="#294f46">'+d+'</text>').join('');
 return '<svg class="question-art grade3-place-model" viewBox="0 0 320 174" role="img" aria-label="백, 십, 일 자리 표: '+m.a+' '+op+' '+m.b+' = ?"><rect width="320" height="174" rx="14" fill="#eff8f4"/>'+['백의 자리','십의 자리','일의 자리'].map((v,i)=>'<text x="'+xs[i]+'" y="20" text-anchor="middle" font-size="13">'+v+'</text>').join('')+row(m.a,56)+row(m.b,99)+'<text x="35" y="96" text-anchor="middle" font-size="23" fill="#315f9e">'+op+'</text><path d="M48 114 H302" stroke="#53746a" stroke-width="2"/><rect x="70" y="125" width="226" height="36" rx="7" fill="#fff" stroke="#90b4a4"/><text x="183" y="149" text-anchor="middle" font-size="18" fill="#315f9e">어떻게 모으거나 풀까요?</text></svg>'
}
function mathSolution(q){
 const m=q?.grade3,original=q?.ex||'';if(!m)return original;
 if(validGrade3Place(q)){
  const add=m.skill==='add',a=String(m.a).split('').map(Number),b=String(m.b).split('').map(Number),names=['백','십','일'],parts=[];let next=0;
  for(let i=2;i>=0;i--){
   if(add){const total=a[i]+b[i]+next,carry=Math.floor(total/10);parts.push(names[i]+'의 자리: '+a[i]+' + '+b[i]+(next?' + '+next:'')+' = '+total+(carry?' → '+(total%10)+'을 쓰고 윗자리로 1묶음을 올려요.':' → '+total+'을 써요.'));next=carry}
   else{let avail=a[i]-next;const borrow=avail<b[i]?1:0,qty=avail+10*borrow;parts.push(names[i]+'의 자리: '+(next&&a[i]===0?'아래 자리로 한 묶음을 보내야 하므로 윗자리 한 묶음을 풀어 10개 중 1개를 보내고 9개를 남겨요. ':((next?'아래 자리로 한 묶음을 보내고 남은 '+avail:avail)+(borrow?', 윗자리 한 묶음을 풀어 '+qty+'로 만들어요. ':'. ')))+qty+' − '+b[i]+' = '+(qty-b[i])+'.');next=borrow}
  }
  if(add&&next)parts.push('백 묶음 10개를 천 묶음 1개로 바꿔요.');
  return parts.join(' ').replace(/。/g,'.')+' 따라서 '+m.a+(add?' + ':' − ')+m.b+' = '+q.answer+'.';
 }
 if(m.skill==='mul'&&Number.isInteger(m.a)&&m.a>=10&&m.a<=999&&Number.isInteger(m.b)&&m.b>=2&&m.b<=99&&m.a*m.b===Number(q.answer)){
  const terms=String(m.a).split('').map((n,i,a)=>Number(n)*10**(a.length-i-1)).filter(Boolean);
  return m.a+'를 '+terms.join(' + ')+'로 나누어 생각해요. 각 부분을 '+m.b+'번씩 모으면 '+terms.map(n=>'('+n+' × '+m.b+')').join(' + ')+' = '+terms.map(n=>n*m.b).join(' + ')+' = '+q.answer+'. 큰 수를 나누어 계산해도 전체 묶음의 양은 같아요.';
 }
 // Quotient and remainder: inverse relationship verifies the original quantity.
 if(['quotient','remainder'].includes(m.skill)&&Number.isInteger(m.a)&&m.a>0&&m.a<=999&&Number.isInteger(m.b)&&m.b>=2&&m.b<=9){
  const n=Math.floor(m.a/m.b),r=m.a%m.b;if(Number(q.answer)===(m.skill==='quotient'?n:r))return original+' 곱셈으로 확인하면 '+m.b+'개씩 '+n+'묶음은 '+(m.b*n)+'개이고 남은 '+r+'개를 더하면 처음 '+m.a+'개예요. 나머지는 '+m.b+'보다 작아요.';
 }
 return original
}
// v0.105: the first incorrect answer asks about the concept without showing
// the scored answer. Full worked reasoning is only called after final grading.
const mathStoryHints105={
 join:'두 종류의 양은 서로 겹치지 않아요. 전체를 구하려면 어떤 양을 어떻게 모아야 할까요?',
 increase:'처음 가진 양과 더 받은 양을 그림에서 찾아 보세요. 전체는 어떻게 달라질까요?',
 remaining:'처음 양과 이미 사용한 양을 표시해 보세요. 남아 있는 부분만 어떻게 찾을까요?',
 comparison:'큰 양과 작은 양을 나란히 놓고 같은 부분을 맞춰 보세요. 남는 차이는 어떻게 찾을까요?',
 'missing-start':'받은 뒤의 전체와 새로 받은 양을 알아요. 처음의 양을 되찾으려면 어떤 연산을 거꾸로 해야 할까요?',
 'two-step':'처음 양부터 시작해서 늘어난 일과 줄어든 일을 순서대로 표시해 보세요.',
 groups:'한 묶음의 양과 같은 묶음의 개수를 따로 표시해 보세요. 모든 묶음은 어떻게 모을까요?',
 share:'전체를 같은 크기로 나누어 각 사람에게 똑같이 주려면 어떻게 하면 될까요?',
 budget:'처음 가진 돈에서 이미 쓴 돈은 어느 부분인가요? 남은 돈을 그림으로 생각해 보세요.',
 purchase:'한 개의 가격과 구입하는 개수를 구별해 보세요. 같은 가격을 몇 번 모을까요?',
 ribbons:'겹치지 않게 이어 붙인 두 길이를 같은 단위에서 어떻게 합칠까요?'
};
function mathRetryHint105(q){
 if(!mathWorkEligible(q))return '';
 const m=q.place20,g=q.grade3;let hint='';
 if(validStory17(q.story17))hint=mathStoryHints105[q.story17.type];
 else if(validPlace20(m)||validGrade3Place(q)){
  const add=m?m.op==='+':g.skill==='add';
  hint=add?'같은 자리의 낱개부터 모아요. 낱개가 십 묶음으로 바뀔 만큼 모였는지 생각해 보세요.':'같은 자리에서 뺄 수 있는 낱개가 충분한지 먼저 보세요. 부족하면 윗자리 묶음을 풀어도 전체 양은 같을까요?';
 }else{const guide=mathPrinciples[mathPrincipleKey(q)]||mathPrinciples.other;hint=guide[2]+' '+guide[5]}
 // Do not accidentally quote a short-answer/option as a hint on definition items.
 const comparable=x=>String(x??'').replace(/\s+/g,'').toLowerCase();
 const answer=comparable(q.answer);
 if(!hint||answer&&comparable(hint).includes(answer))return '주어진 수와 단위를 그림이나 표에서 찾아 보세요. 어떤 관계를 구하는지 먼저 말해 보고, 원리 카드에 나온 방법을 적용해 보세요.';
 return hint
}
function mathPlaceWorked105(a,b,op,answer){
 if(!validPlace20({a,b,op})||(op==='+'?a+b:a-b)!==Number(answer))return null;
 const at=a-a%10,bt=b-b%10,ao=a%10,bo=b%10,r=Number(answer);
 if(op==='+'){
  const one=ao+bo,carry=one>=10?10:0,tens=at+bt+carry,rest=one-carry;
  return '먼저 '+a+' = '+at+' + '+ao+', '+b+' = '+bt+' + '+bo+'로 나누어요. 십 묶음끼리, 낱개끼리 모으면 낱개 '+ao+' + '+bo+' = '+one+'개예요. '+(carry?'낱개 열 개를 십 묶음 하나로 바꾸면 낱개 '+rest+'개가 남아요. 전체 양은 바뀌지 않아요. ':'낱개가 열 개보다 적어 새 십 묶음을 만들 필요가 없어요. ')+
   '십 묶음의 값은 '+at+' + '+bt+(carry?' + 10':'')+' = '+tens+', 그래서 '+tens+' + '+rest+' = '+r+'.\n확인: '+r+' − '+b+' = '+a+'.';
 }
 const borrow=ao<bo,ones=ao+(borrow?10:0),tens=at-(borrow?10:0),remainOne=ones-bo,remainTen=tens-bt;
 return '처음 수는 '+a+' = '+at+' + '+ao+', 빼는 수는 '+b+' = '+bt+' + '+bo+'로 나타내요. '+(borrow?'낱개 '+ao+'개로 '+bo+'개를 뺄 수 없어요. 십 묶음 하나를 풀면 '+a+' = '+tens+' + '+ones+'예요. 묶는 방법만 바꿨으므로 전체는 같아요. ':'낱개가 충분하므로 십 묶음을 풀 필요가 없어요. ')+
  '\n낱개 '+ones+' − '+bo+' = '+remainOne+', 십 묶음의 값 '+tens+' − '+bt+' = '+remainTen+'. 남은 두 부분을 합쳐 '+remainTen+' + '+remainOne+' = '+r+'.\n확인: '+r+' + '+b+' = '+a+'.';
}
function mathStoryWorked105(q){
 const m=q.story17;if(!validStory17(m))return null;const [a,b,c]=m.nums,r=Number(q.answer),t=m.type;
 if(!Number.isSafeInteger(r))return null;
 const add=['join','increase','ribbons'].includes(t),sub=['remaining','comparison','missing-start','budget'].includes(t);
 const expected=add?a+b:sub?a-b:t==='groups'||t==='purchase'?a*b:t==='share'&&a%b===0?a/b:t==='two-step'?a+b-c:NaN;
 if(r!==expected)return null;
 const base=q.ex||'',worked=add||sub?mathPlaceWorked105(a,b,add?'+':'-',r):null;
 const check=add?r+' − '+b+' = '+a:sub?r+' + '+b+' = '+a:t==='share'?b+' × '+r+' = '+a:t==='groups'||t==='purchase'?r+' ÷ '+b+' = '+a:t==='two-step'?r+' + '+c+' = '+(a+b)+'로 빌려 주기 전 전체와 같아요.':'';
 return base+(worked?' '+worked:check?' 확인: '+check+'.':'');
}
function mathTeachingSolution105(q){
 const guide=mathPrinciples[mathPrincipleKey(q)]||mathPrinciples.other;
 const m=q.place20,worked=validPlace20(m)?mathPlaceWorked105(m.a,m.b,m.op,q.answer):mathStoryWorked105(q);
 const explanation=worked||mathSolution(q);
 const read=mathStoryRead110(q);return '\n① 원리 · '+guide[0]+'\n'+(read?read+'\n':'')+guide[1]+'\n\n② 풀이\n'+guide[2]+'\n'+explanation+'\n\n③ 내 말로 설명해 보기\n'+guide[5];
}
// A numeric diagram only for independently verified two-digit arithmetic.
function mathWorkedPlaceMeta105(q){
 let m=q?.place20;
 if(!validPlace20(m)&&validStory17(q?.story17)){const t=q.story17.type,[a,b]=q.story17.nums;if(['join','increase','ribbons','remaining','comparison','missing-start','budget'].includes(t))m={a,b,op:['join','increase','ribbons'].includes(t)?'+':'-'}}
 return validPlace20(m)&&(m.op==='+'?m.a+m.b:m.a-m.b)===Number(q.answer)?m:null
}
function mathWorkedArt105(q){
 const m=mathWorkedPlaceMeta105(q);if(!m)return '';
 const r=Number(q.answer),aT=Math.floor(m.a/10),bT=Math.floor(m.b/10),a1=m.a%10,b1=m.b%10,add=m.op==='+',borrow=!add&&a1<b1,t=add?aT+bT:aT-(borrow?1:0),ones=add?a1+b1:a1+(borrow?10:0);
 const finalT=Math.floor(r/10),finalO=r%10;
 const label=add?'낱개를 먼저 합쳐요':borrow?'십 묶음 하나를 풀어도 같은 수':'묶음을 풀지 않아도 빼기 가능';
 const last=add&&ones>=10?'열 낱개를 십 묶음 하나로 바꿔요':add?'같은 자리의 양을 모아요':m.b+'만큼 빼고 남은 양';
 const row=(ten,one,y,title)=>'<text x="12" y="'+(y+12)+'" font-size="13" font-weight="700" fill="#254f42">'+title+'</text><text x="14" y="'+(y+33)+'" font-size="12" fill="#345a51">십 묶음 '+ten+'개</text><text x="171" y="'+(y+33)+'" font-size="12" fill="#735627">낱개 '+one+'개</text>'+Array.from({length:ten},(_,i)=>'<rect x="'+(14+i*14)+'" y="'+(y+41)+'" width="10" height="29" rx="2" fill="#8ab4d9" stroke="#426d99"/>').join('')+Array.from({length:one},(_,i)=>'<rect x="'+(171+(i%10)*13)+'" y="'+(y+41+Math.floor(i/10)*15)+'" width="10" height="11" rx="2" fill="#f6d58b" stroke="#b18a3d"/>').join('');
 const aria=label+', 십 묶음 '+t+'개 낱개 '+ones+'개. '+last+', 십 묶음 '+finalT+'개 낱개 '+finalO+'개. '+m.a+' '+m.op+' '+m.b+' = '+r;
 return '<figure class="math-worked105" data-math-worked105="true"><svg viewBox="0 0 320 197" role="img" aria-label="'+learningEscape(aria)+'"><rect width="320" height="197" rx="12" fill="#f6f8ee"/>'+row(t,ones,8,label)+'<path d="M12 87 H308" stroke="#c7d1bb" stroke-dasharray="5 4"/>'+row(finalT,finalO,95,last)+'<text x="160" y="184" font-size="16" text-anchor="middle" font-weight="700" fill="#254f42">'+m.a+' '+(add?'+':'−')+' '+m.b+' = '+r+'</text></svg><figcaption>숫자를 묶음 그림으로 확인해요.</figcaption></figure>'
}
function renderMathWorked105(q,feedback,text){
 if(!feedback||typeof feedback.after!=='function'||!feedback.parentElement)return;
 const show=!!q?.attemptSaved&&text.includes('① 원리 ·')&&mathWorkEligible(q);
 feedback.setAttribute('data-math-explanation',String(show));const existing=feedback.parentElement.querySelector?.('[data-math-worked105]');
 if(existing)existing.remove();
 if(show){const markup=mathWorkedArt105(q);if(markup){const box=document.createElement('div');box.innerHTML=markup;feedback.after(box.firstElementChild)}}
}
function learningSolution(q){const evidence=readingEvidence106(q),solution=evidence?readingTeaching106(q,evidence):mathWorkEligible(q)?mathTeachingSolution105(q):q.englishSkill?englishTeaching106(q):mathSolution(q),contrast=(evidence||q.englishSkill)?studyWrongContrast106(q):'';return (q.thinkPrompt90?solution+' · 부모와 생각: '+q.thinkPrompt90:solution)+contrast}
function readMathPrinciple(){
 if(!mathWorkEligible(current))return false;const [title,understand,apply]=mathPrinciples[mathPrincipleKey(current)];
 // Read the displayed teaching instructions, not the problem solution.
 const guide=mathPrinciples[mathPrincipleKey(current)];return speak(title+'. '+understand+' '+apply+' '+guide[5])
}
function mathPrincipleControls(q,s){
 if(s!=='수학'||!mathWorkEligible(q))return '';
 const key=mathPrincipleKey(q),[title,understand,apply,example,result,prompt]=mathPrinciples[key];
 // Worked examples intentionally use different values and omit an example
 // whenever its stated outcome equals the currently scored answer.
 const showExample=example&&!result.split('|').some(a=>matchesQuestion(a,q));
 return '<section class="math-principle" aria-label="수학 원리 공부" data-principle="'+key+'"><h3>🧩 원리부터 알아봐요 · '+learningEscape(title)+'</h3><ol><li><strong>생각하기</strong> '+learningEscape(understand)+'</li><li><strong>적용하기</strong> '+learningEscape(apply)+'</li></ol>'+(showExample?'<details class="principle-example"><summary>다른 예로 원리 살펴보기</summary><p>'+learningEscape(example)+'</p></details>':'')+'<p class="principle-prompt"><strong>내 말로 설명하기:</strong> '+learningEscape(prompt)+'</p><button type="button" class="principle-read" onclick="readMathPrinciple()">원리 듣기</button>'+mathConceptControls(q,s)+'</section>'
}
function mathWorkControls(q,s){return s==='수학'&&mathWorkEligible(q)?'<label class="work-note-label" for="work-note">✏️ 풀이 생각 (선택)</label><textarea id="work-note" maxlength="500" rows="2" placeholder="그림이나 식을 생각하며 왜 그렇게 푸는지 적어 보세요."></textarea>'+noteVoiceControls127('work-note','풀이 생각 말하기')+'<p class="muted">풀이 글은 부모님이 볼 수 있으며 자동 정답률에는 반영하지 않아요.</p>':''}
function mathWorkEntry(q){
 const value=document.getElementById('work-note')?.value;
 if(!mathWorkEligible(q)||typeof value!=='string'||!value.trim())return {};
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

// v0.60: separate, optional formative reasoning. No stars, diagnosis,
// daily score or review scheduling changes. Choices are original mini-examples.
const mathConceptBank={
 add:[
 ['낱개 10개를 십 묶음 하나로 바꾸면 전체 양은 어떻게 될까요?','전체 양은 그대로예요.','전체 양이 늘어나요.','같은 낱개를 묶었을 뿐이에요. 묶음 하나가 낱개 10개를 나타내요.'],
 ['십 묶음과 낱개를 더할 때 왜 같은 자리끼리 모을까요?','묶음 크기가 같은 것끼리 모으기 위해서예요.','숫자 모양이 비슷해서예요.','자릿값은 묶음의 크기를 나타내므로 같은 단위끼리 합해요.']],
 sub:[
 ['십 묶음 1개를 낱개 10개로 풀었어요. 처음 양과 비교하면?','처음 양과 같아요.','처음보다 낱개 10개가 늘었어요.','묶음을 풀어 놓았을 뿐 전체 양은 같아요.'],
 ['일의 자리 낱개가 모자랄 때 먼저 무엇을 할까요?','윗자리 묶음을 하나 풀어요.','부족한 낱개를 새로 만들어요.','윗자리에서 묶음을 옮겨 풀면 처음 양은 유지돼요.']],
 multi:[
 ['한 봉지에 구슬 4개씩 있어요. 여러 봉지의 전체 양을 알려면 무엇이 필요할까요?','한 봉지의 양과 봉지의 개수','구슬의 색깔과 크기','같은 양이 몇 묶음 있는지 알면 모두 모아 계산할 수 있어요.'],
 ['묶음의 수가 두 배가 되고 한 묶음의 양은 같으면 전체는 어떻게 될까요?','전체도 두 배가 돼요.','전체는 그대로예요.','똑같은 묶음이 두 배로 늘어나므로 전체 양도 두 배예요.']],
 div:[
 ['사탕을 같은 크기로 묶었는데 남은 사탕이 한 묶음 크기보다 많아요. 무엇을 할까요?','한 묶음을 더 만들 수 있는지 살펴봐요.','그대로 모두 나머지라고 해요.','나머지는 더 이상 온전한 묶음을 만들 수 없는 양이에요.'],
 ['나눗셈이 제대로 되었는지 확인하는 방법은?','나눈 묶음을 다시 모아 처음 양과 비교해요.','묶음 크기만 보고 끝내요.','몫 만큼 묶음을 모으고 나머지를 더하면 처음 양이 돼요.']],
 estimate:[
 ['어림한 값은 무엇을 알려 줄까요?','정확한 답이 있을 만한 대략의 크기','언제나 정확한 답과 같은 값','어림은 규모를 알아보기 위한 것이고 정확한 계산과는 달라요.'],
 ['백의 자리로 어림할 때 두 가까운 백 단위 수 중 무엇을 고르나요?','원래 수에 더 가까운 쪽','항상 더 큰 쪽','양쪽 후보와의 거리를 비교하면 어림값을 정할 수 있어요.']],
 line:[
 ['선 그림에서 화살표는 무슨 뜻일까요?','그 방향으로 계속 뻗는다는 뜻','그곳에서 선이 끝난다는 뜻','화살표는 선이 그 방향으로 끝없이 이어짐을 나타내요.'],
 ['선을 구별할 때 어떤 부분을 먼저 살펴볼까요?','끝점과 뻗는 방향','색깔과 종이 크기','끝점의 위치와 뻗는 방향으로 선을 구별해요.']],
 angle:[
 ['종이 모서리처럼 맞닿은 각을 다른 방향으로 돌리면 각의 크기는?','같아요.','돌린 방향만큼 커져요.','방향은 달라져도 두 변이 벌어진 정도는 같아요.'],
 ['각의 크기를 비교할 때 살펴볼 것은?','두 변이 벌어진 정도','그려진 선의 길이만','변이 길다고 각이 더 큰 것은 아니에요.']],
 circle:[
 ['같은 원 위에서 중심과 여러 가장자리 점을 이어 보았어요. 무엇을 비교하면 좋을까요?','중심에서 각 점까지의 길이','그 점들의 색깔','원에서는 중심에서 가장자리까지의 길이가 같아요.'],
 ['원을 다룰 때 중심을 찾아두면 좋은 이유는?','중심을 기준으로 길이 관계를 생각할 수 있어요.','중심을 지우면 더 커져요.','반지름과 지름이 중심을 기준으로 정해져요.']],
 length:[
 ['서로 다른 길이 단위의 수를 비교하려면 어떻게 할까요?','같은 단위로 바꿔요.','숫자 크기만 비교해요.','단위가 다르면 숫자가 커도 실제 길이가 더 길다고 할 수 없어요.'],
 ['길이 단위를 더 작게 바꿔 표시하면 실제 물건 길이는?','바뀌지 않아요.','물건이 더 길어져요.','표시하는 단위만 바뀌고 실제 길이는 유지돼요.']],
 time:[
 ['분과 초가 함께 있을 때 초 단위로 합하려면?','분을 초로 바꾸고 더해요.','분 숫자와 초 숫자를 그대로 더해요.','1분은 60초이므로 같은 단위로 바꾸어 계산해요.'],
 ['같은 출발 시각에서 더 오래 걸린 두 사람은?','더 오래 걸린 사람이 나중에 도착해요.','누구나 같은 시각에 도착해요.','지나간 시간과 도착 시각의 관계를 생각해요.']],
 frac:[
 ['한 케이크를 나눈 부분을 분수로 표현할 때 필요한 조건은?','조각의 크기가 똑같아야 해요.','조각의 모양만 같으면 돼요.','전체를 같은 크기로 나눠야 조각 수로 양을 표현할 수 있어요.'],
 ['분모가 나타내는 것은 무엇일까요?','전체를 똑같이 나눈 조각 수','선택한 조각의 색깔','분모는 전체를 몇 등분했는지 나타내요.']],
 fracCompare:[
 ['같은 크기의 두 케이크를 똑같은 조각 크기로 잘랐어요. 더 많은 조각을 가진 쪽은?','더 많은 양을 가진 쪽이에요.','항상 같은 양이에요.','조각 하나의 크기가 같다면 조각 개수가 많을수록 양도 많아요.'],
 ['분수의 크기를 비교하기 전에 무엇을 확인해야 할까요?','같은 크기의 전체를 비교하는지','분수 글자의 길이','전체가 다르면 같은 분수라도 실제 양이 달라요.']],
 unitFracCompare:[['같은 크기의 종이 두 장을 각각 2등분과 6등분 했어요. 더 잘게 나눈 종이의 한 조각은?','더 작아요.','더 커요.','같은 전체에서 나눈 조각 수가 많으면 한 조각은 작아져요.']],
 mixedCompare:[['대분수에서 온전한 전체 묶음 수가 같아요. 무엇을 살펴볼까요?','남은 조각의 크기와 개수','분수에 쓰인 글자 수','전체 묶음이 같다면 남은 부분의 크기가 차이를 만들어요.']],
 fracOf:[
 ['전체 구슬을 똑같이 나눠 그중 두 묶음을 가져가려면 먼저?','전체를 같은 크기의 묶음으로 나눠요.','전체에 구슬 두 개를 더해요.','먼저 한 부분의 크기를 찾고 필요한 부분 수를 모아요.'],
 ['전체의 일정한 분수를 찾을 때 한 부분의 크기가 필요한 이유는?','같은 크기의 부분을 모아야 하기 때문이에요.','전체를 바꿔야 하기 때문이에요.','한 부분의 양에 필요한 부분 수를 곱하면 원하는 양이에요.']],
 fracType:[
 ['똑같은 조각을 모아 온전한 전체를 만들었어요. 남은 조각이 있다면?','완성된 전체와 남은 부분으로 나타낼 수 있어요.','남은 조각을 없애야 해요.','전체 묶음과 남은 조각을 함께 표현할 수 있어요.'],
 ['온전한 전체 하나를 분수의 조각으로 만들려면?','전체를 나눈 만큼의 조각을 모아요.','조각 하나만 항상 모아요.','분모는 전체 하나를 만드는 같은 조각의 개수예요.']],
 decimal:[
 ['하나의 전체를 똑같이 10조각으로 나누면 각 조각은?','전체보다 작은 같은 크기예요.','원래 전체와 같은 크기예요.','소수 한 자리의 0.1은 전체 1을 10등분한 양이에요.'],
 ['소수점은 무엇을 구분할까요?','일의 자리와 그보다 작은 자리','숫자의 예쁜 부분과 아닌 부분','소수점으로 자릿값의 경계를 알 수 있어요.']],
 decimalCompare:[
 ['소수의 크기를 비교할 때 먼저 어느 자리를 볼까요?','크기가 가장 큰 자리','글자가 더 많은 쪽','가장 큰 자리부터 같은 자리끼리 비교해요.'],
 ['1.2와 1.20은 어떤 관계일까요?','같은 양을 나타내요.','뒤에 숫자가 더 많으니 두 번째가 커요.','뒤에 작은 단위 0개를 더 표시했을 뿐 양은 같아요.']],
 measure:[
 ['들이나 무게 단위를 바꿀 때 변하지 않는 것은?','실제 들어 있는 양 또는 무게','표시하는 숫자 자체','단위 크기가 달라지면 숫자는 변해도 실제 양은 같아요.'],
 ['서로 다른 들이 단위의 수를 더하기 전에?','같은 단위로 바꿔요.','숫자만 더해요.','같은 크기의 단위끼리 더해야 실제 양을 알 수 있어요.']],
 graphBuild:[['표에서 실제 물건이 12개예요. 그림 하나가 여러 물건을 나타낼 때 확인해야 할 것은?','그림 한 개가 나타내는 실제 물건 수','그림의 색깔만 확인해요.','범례를 확인한 뒤 표의 수를 그림의 수로 바꿀 수 있어요.']],
 graph:[
 ['그림 그래프에서 그림 하나가 무엇을 뜻하는지 어디서 확인할까요?','범례','그래프의 색깔만','범례는 그림 하나가 나타내는 실제 양을 알려 줘요.'],
 ['두 그림 그래프의 그림 개수만 같은데 실제 수가 다를 수 있나요?','한 그림의 양이 다르면 그럴 수 있어요.','항상 실제 양이 같아요.','범례가 다르면 같은 그림 개수도 다른 실제 양을 표현해요.']],
 money:[
 ['물건을 여러 개 살 때 총가격을 알기 위해 필요한 것은?','한 개의 가격과 개수','물건의 이름만','한 개 가격을 개수만큼 모으면 총가격이에요.']],
 shape:[['도형을 돌렸어요. 같은 도형인지 어떻게 확인할까요?','변과 각의 성질을 비교해요.','방향만 비교해요.','방향이 달라도 변과 각의 성질은 그대로예요.']],
 big:[['숫자 3이 서로 다른 자리에 있으면 나타내는 양은?','자리 크기에 따라 달라요.','항상 같은 양이에요.','자릿값은 숫자가 나타내는 묶음의 크기예요.']],
 pattern:[['규칙을 찾았다고 생각했어요. 다음에 무엇을 할까요?','다른 항목들과도 같은 규칙인지 확인해요.','처음 두 항목만 보고 결정해요.','여러 항목에서 같은 규칙이 성립하는지 확인해야 해요.']],
 transform:[['도형이 평행하게 이동했어요. 변의 길이는?','그대로예요.','이동한 칸만큼 늘어나요.','위치만 달라지고 도형의 크기와 모양은 유지돼요.']],
 polygon:[['대각선과 변을 구별할 때 확인할 것은?','이웃하지 않는 꼭짓점을 잇는지','선의 색깔','대각선은 이웃하지 않은 두 꼭짓점을 이어요.']],
 mixed:[['색종이 몇 장과 여러 묶음을 합해야 해요. 무엇부터 생각할까요?','한 묶음의 양과 묶음 전체의 양','숫자 중 가장 큰 것만','묶음 전체를 계산하여 낱개와 합하는 상황이에요.']],
 factors:[['공통 묶음 크기를 찾을 때 필요한 조건은?','두 양 모두 남김없이 나누어져야 해요.','한 양만 나누어지면 돼요.','공약수는 두 양의 약수에 모두 들어 있어야 해요.']],
 equivalent:[['전체와 선택한 부분을 각각 같은 비율로 더 잘게 나누었어요. 선택한 양은?','그대로예요.','조각 수가 늘어 양도 늘어요.','조각 크기가 작아졌지만 선택한 전체 양은 변하지 않아요.']],
 fracAdd:[['크기가 다른 두 조각을 분수로 합할 때 먼저?','조각의 크기를 같게 맞춰요.','분모와 분자를 각각 무조건 더해요.','같은 단위 조각이 되어야 몇 조각인지 합할 수 있어요.']],
 fracMul:[['전체의 일부 중에서 다시 일부를 고르면?','처음 선택한 부분을 다시 나누어 생각해요.','전체에 선택한 부분을 더해요.','일부분의 일부분은 그 부분을 다시 등분하는 방식이에요.']],
 fracDiv:[['어떤 양을 분수 크기의 묶음으로 나눌 때 몫의 뜻은?','그 묶음이 몇 번 들어가는지','분자의 크기만','전체를 같은 단위 조각으로 비교해 묶음의 수를 구할 수 있어요.']],
 decimalAdd:[['소수점을 맞추어 더하는 이유는?','같은 자릿값끼리 묶기 위해서예요.','숫자의 글자 수를 같게 만들기 위해서예요.','소수점은 일의 자리와 더 작은 자리의 경계예요.']],
 decimalMul:[['아주 작은 같은 양을 여러 번 모으는 계산은?','작은 단위의 묶음 수를 늘리는 계산','작은 단위 자체를 크게 바꾸는 계산','한 단위의 크기는 그대로이고 그 묶음 개수가 달라져요.']],
 decimalDiv:[['1보다 작은 단위를 사용하면 나눗셈을 설명하기 쉬운 이유는?','작은 묶음의 개수로 똑같이 나눌 수 있어요.','실제 전체 양이 늘어나요.','표시 단위만 작게 바꿔도 전체 양은 그대로예요.']],
 area:[['울타리의 길이와 잔디가 덮는 넓이는 어떻게 다른가요?','가장자리 길이와 안쪽 크기예요.','항상 같은 양이에요.','둘레는 길이 단위, 넓이는 단위 넓이로 측정해요.']],
 solid:[['입체 도형에서 모서리는 무엇일까요?','두 면이 만나는 선','평평한 면 전체','모서리와 면과 꼭짓점을 따로 구별해요.']],
 average:[['평균은 무엇을 나타낼까요?','전체 양을 항목 수만큼 고르게 나눈 값','항상 가장 큰 값','전체 합을 유지하며 모두 같은 양으로 나눈 값이에요.']],
 probability:[['가능성이 같은 여러 결과 중 원하는 결과가 하나 더 늘어나면?','전체 경우가 같다면 가능성이 커져요.','가능성이 무조건 작아져요.','전체 경우가 같다는 조건에서 원하는 경우가 늘면 비율이 커져요.']],
 ratio:[['두 양의 비율을 비교할 때 필요한 것은?','비교하는 양과 기준 양','두 양의 차이만','기준 양에 대해 비교하는 양이 어느 정도인지 표현해요.']],
 proportion:[['전체를 비의 두 부분으로 나눌 때 먼저 알아낼 것은?','비 전체에 해당하는 단위 수','더 큰 부분의 색깔','비의 각 수를 합하면 전체가 몇 단위인지 알 수 있어요.']],
 volume:[['부피와 겉넓이를 구별하는 방법은?','안쪽을 채우는 양과 바깥 면의 넓이를 구별해요.','단위 숫자만 비교해요.','서로 다른 양과 단위를 나타내므로 구별해야 해요.']],
 circleUpper:[['원 안쪽 넓이와 원둘레의 차이는?','안쪽을 채우는 양과 가장자리 길이','모두 같은 길이','넓이와 둘레는 서로 다른 양이에요.']],
 chart:[['막대나 꺾은선 그래프를 읽기 전에 무엇을 확인할까요?','제목, 단위와 눈금','그림의 색깔만','눈금과 단위를 알아야 정확한 값과 변화를 읽을 수 있어요.']]
};
Object.assign(mathConceptBank,{
 clock:[['시계의 시와 분을 읽을 때 무엇을 보나요?','짧은바늘과 긴바늘의 위치','시계의 색깔','짧은바늘과 긴바늘은 시와 분을 나타내요.']],
 clockElapsed:[['시간이 60분 지나면 시각은 어떻게 변하나요?','한 시간 뒤의 시각','한 분 뒤의 시각','60분은 한 시간이에요.']],
 lengthSame:[['두 리본의 길이가 모두 cm예요. 길이를 이어 붙일 때 단위는?','cm로 그대로 계산할 수 있어요.','반드시 km로 바꿔야 해요.','같은 단위끼리 계산할 수 있어요.']],
 lengthUnit:[['어떤 길이 단위를 고를 때 먼저 생각할 것은?','재려는 물건이나 거리의 크기','숫자의 글자 수','단위는 실제 크기에 알맞게 고르면 편해요.']],
 lengthKm:[['거리의 단위를 km에서 m로 바꿀 때 실제 거리는?','그대로예요.','더 길어져요.','표시하는 단위만 달라져요.']],
 measureChoice:[['들이와 무게는 무엇을 구분하나요?','그릇에 들어가는 양과 무거운 정도','물건의 색깔과 모양','들이와 무게는 서로 다른 양이에요.']],
 table:[['표에서 어느 항목의 값을 찾았는지 확인하려면?','가로와 세로 제목을 함께 봐요.','숫자의 색만 봐요.','표의 제목과 항목을 확인해야 정확한 값을 찾아요.']],
 angleSum:[['일직선 위 두 각 중 하나가 더 커지면 다른 각은?','더 작아져요.','항상 같이 커져요.','일직선 위 두 각의 합은 일정해요.']]
});
function mathConceptCheck(q,override=null){
 if(!mathWorkEligible(q))return null;
 const key=override||mathPrincipleKey(q),bank=mathConceptBank[key];if(!bank)return null;
 const seed=hash(String(q.id||'')+':'+q.q+':concept-v1'),start=seed%bank.length;
 for(let i=0;i<bank.length;i++){
  const idx=(start+i)%bank.length,[prompt,right,wrong,why]=bank[idx];
  if([right,wrong].some(x=>matchesQuestion(x,q)))continue;
  const opts=Math.floor(seed/13)%2===0?[right,wrong]:[wrong,right],correct=opts.indexOf(right);
  return {id:'math-v1:'+key+':'+idx,key,prompt,opts,correct,why};
 }
 return null
}
function mathConceptControls(q,s){
 if(s!=='수학')return '';const c=mathConceptCheck(q);if(!c)return '';
 return '<details class="concept-check" '+(q.grade<=3&&(q.i===0||String(q.id).endsWith(':0'))?'open':'')+'><summary>🔍 원리 확인 한 문제 (연습)</summary><p class="muted">정답률이나 별에는 반영하지 않아요. 이유를 생각하고 골라요.</p><p class="concept-prompt">'+learningEscape(c.prompt)+'</p><div class="concept-options">'+c.opts.map((x,i)=>'<button type="button" id="concept-choice-'+i+'" onclick="chooseMathConcept('+i+')" aria-pressed="false">'+learningEscape(x)+'</button>').join('')+'</div><p id="concept-feedback" aria-live="polite"></p><input type="hidden" id="math-concept-draft" value=""></details>'
}
function validConceptDraft(d,c){
 return !!d&&!!c&&d.id===c.id&&[0,1].includes(d.picked)&&typeof d.first==='boolean'&&typeof d.solved==='boolean'&&d.solved===(d.picked===c.correct)&&(!d.first||d.solved)
}
function mathConceptDraft(q){
 const c=mathConceptCheck(q);try{const d=JSON.parse(document.getElementById('math-concept-draft')?.value||'null');return validConceptDraft(d,c)?d:null}catch{return null}
}
// If an old pending concept used a now-corrected teaching key, keep its
// stored answer/ID, do not silently reinterpret it as a new quiz.
function legacyConceptDraft77(q){
 const key=legacyMathPrincipleKey77(q);if(key===mathPrincipleKey(q))return null;
 const c=mathConceptCheck(q,key);try{const d=JSON.parse(document.getElementById('math-concept-draft')?.value||'null');return validConceptDraft(d,c)?d:null}catch{return null}
}
function mathConceptEntry(q){
 if(current?.attemptSaved)return {};const d=mathConceptDraft(q)||legacyConceptDraft77(q);return d?{conceptCheck:{id:d.id,first:d.first,solved:d.solved}}:{}
}
function renderMathConcept(frozen=false,entry=null){
 const c=mathConceptCheck(current),panel=document.getElementById('concept-feedback'),input=document.getElementById('math-concept-draft');if(!c||!panel||!input)return;
 const d=mathConceptDraft(current),legacy=legacyConceptDraft77(current),saved=entry?.conceptCheck,locked=frozen||current.attemptSaved||!!d?.solved||!!legacy;
 for(let i=0;i<2;i++){const b=document.getElementById('concept-choice-'+i);if(b){b.disabled=locked;b.setAttribute?.('aria-pressed',String(d?.picked===i))}}
 if(legacy){const details=panel.closest?.('details');if(details){details.open=true;for(const selector of ['.concept-prompt','.concept-options']){const el=details.querySelector?.(selector);if(el)el.hidden=true}}panel.textContent='이전에 입력한 원리 확인 기록을 그대로 보존했어요. 새 원리 확인은 다음 문제에서 시작해요.'}
 else if(d){panel.textContent=d.solved?'원리를 확인했어요! '+c.why:frozen?'저장한 원리 확인: 다시 생각해 볼 부분이에요.':'다시 생각해 보세요. 위의 원리 그림과 설명을 살펴보세요.';if(panel.closest?.('details'))panel.closest('details').open=true}
 else if(saved?.id===c.id){panel.textContent=saved.solved?'저장한 원리 확인: '+c.why:'저장한 원리 확인: 다시 생각해 볼 부분이에요.';if(panel.closest?.('details'))panel.closest('details').open=true}
 else panel.textContent=frozen?'본 문제 풀이를 저장했어요. 다음 문제에서 원리를 확인할 수 있어요.':'';
}
function chooseMathConcept(i){
 const c=mathConceptCheck(current),input=document.getElementById('math-concept-draft');if(!c||!input||current.attemptSaved||parentMode||![0,1].includes(i)||holdLearning())return false;
 const old=mathConceptDraft(current);if(old?.solved||legacyConceptDraft77(current))return false;
 const ok=i===c.correct,d={id:c.id,picked:i,first:old?old.first:ok,solved:ok},previous=input.value;
 input.value=JSON.stringify(d);if(draftSaveId('math-concept-draft')!==true){input.value=previous;return false}renderMathConcept();return true
}


// v15: original explanatory context drawings, no labels revealing the answer.
const reading15Art={
 'moon-phases':['하늘 관찰','#e9eefc','<path d="M22 99 Q88 79 144 101 Q218 76 298 97 V117 H22Z" fill="#849bbf"/><g fill="#f7d879"><circle cx="70" cy="42" r="18"/><circle cx="160" cy="36" r="23"/><circle cx="252" cy="44" r="19"/></g><circle cx="80" cy="37" r="18" fill="#e9eefc"/><path d="M160 13 A23 23 0 0 0 160 59Z" fill="#bdc8e3"/><circle cx="252" cy="44" r="19" fill="#f7d879"/><g fill="#9aaacf"><circle cx="112" cy="18" r="3"/><circle cx="204" cy="64" r="3"/><circle cx="27" cy="31" r="3"/></g>'],
 'seed-travel':['식물 관찰','#eff8e8','<path d="M21 105 Q71 88 112 104 T211 104 T299 105 V117 H21Z" fill="#9bc495"/><path d="M63 102 Q57 64 74 31 M67 69 Q38 47 32 69 Q51 88 67 69 M70 56 Q95 26 115 49 Q88 70 70 56" fill="#78ad74" stroke="#4d875a" stroke-width="3"/><g fill="#cf9b65" stroke="#946846" stroke-width="2"><ellipse cx="145" cy="62" rx="8" ry="12"/><ellipse cx="203" cy="42" rx="8" ry="12"/><ellipse cx="258" cy="67" rx="8" ry="12"/></g><path d="M144 51 Q127 30 139 18 Q158 31 149 52 M201 31 Q185 15 197 9 Q216 19 205 32 M257 55 Q240 38 249 28 Q268 38 261 55" fill="#e7dcc1" stroke="#b9aa8f" stroke-width="2"/>'],
 'soil-erosion':['자연 환경 탐험','#eef4e7','<path d="M27 49 L143 86 L143 105 H27Z" fill="#c49a6a"/><path d="M175 49 L295 86 L295 105 H175Z" fill="#c49a6a"/><path d="M175 49 L295 86" stroke="#83b66d" stroke-width="9"/><path d="M194 58 l-6 13 9-5 4 10 M221 66 l-7 16 12-6 M257 77 l-6 15 12-8" fill="none" stroke="#7c573b" stroke-width="2"/><path d="M44 20 v21 M65 24 v21 M84 18 v25 M194 20 v21 M215 24 v21 M234 18 v25" stroke="#77a9d4" stroke-width="4" stroke-linecap="round"/><path d="M91 75 q23 12 45 16 M252 86 l36 10" fill="none" stroke="#6f9dc0" stroke-width="4" stroke-linecap="round"/>'],
 'haenyeo-museum':['제주 문화 탐험','#e9f6f9','<path d="M20 78 Q80 68 145 79 T300 78 V114 H20Z" fill="#8cc7d6"/><path d="M20 95 Q80 82 124 101 T300 99 V116 H20Z" fill="#66afc7"/><path d="M114 76 V39 L161 15 L208 39 V76Z" fill="#f4e0bc" stroke="#967b5e" stroke-width="3"/><rect x="151" y="49" width="22" height="27" fill="#c89463"/><path d="M45 79 Q43 113 77 114 Q109 112 107 79" fill="none" stroke="#9a7952" stroke-width="4"/><g stroke="#9a7952" stroke-width="2"><path d="M48 84 L99 108 M103 84 L54 108 M58 82 L105 99 M96 83 L49 99"/></g><ellipse cx="77" cy="77" rx="31" ry="9" fill="#f4c969" stroke="#b38c4a" stroke-width="3"/>'],
 'barcode-id':['생활 속 기호 탐험','#fff2df','<rect x="37" y="28" width="103" height="69" rx="10" fill="#f7d58d" stroke="#cb9f60" stroke-width="3"/><rect x="62" y="41" width="52" height="42" rx="3" fill="#fff"/><g stroke="#50616a"><path d="M68 47v22 M74 47v22 M81 47v22 M87 47v22 M95 47v22 M104 47v22" stroke-width="3"/><path d="M71 47v22 M91 47v22 M109 47v22" stroke-width="1.5"/></g><rect x="189" y="27" width="82" height="49" rx="8" fill="#7d9fbe" stroke="#526b85" stroke-width="3"/><rect x="200" y="36" width="60" height="28" rx="4" fill="#e3f5f0"/><path d="M230 76v18 M202 94h55" stroke="#526b85" stroke-width="5" stroke-linecap="round"/><path d="M172 53 h-20" stroke="#d58f70" stroke-width="4" stroke-linecap="round"/>'],
 'savings-interest':['돈 관리 탐험','#eef6e8','<rect x="43" y="51" width="116" height="46" rx="16" fill="#e5afba" stroke="#b8828d" stroke-width="3"/><rect x="63" y="94" width="16" height="9" rx="3" fill="#b8828d"/><rect x="131" y="94" width="16" height="9" rx="3" fill="#b8828d"/><path d="M82 51h36" stroke="#986e75" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="31" r="17" fill="#f5d175" stroke="#c99e4a" stroke-width="3"/><rect x="200" y="23" width="71" height="77" rx="9" fill="#8bb9bc" stroke="#608d92" stroke-width="3"/><path d="M212 43h46 M212 53h46 M212 63h36" stroke="#ecf7ef" stroke-width="4" stroke-linecap="round"/>'],
 'map-scale':['지도 여행','#ecf7e9','<rect x="24" y="21" width="130" height="82" rx="8" fill="#fffdf2" stroke="#9cb799" stroke-width="3"/><rect x="166" y="16" width="130" height="88" rx="8" fill="#fffdf2" stroke="#9cb799" stroke-width="3"/><path d="M29 86 Q72 36 150 57 M170 35 Q220 95 292 51" fill="none" stroke="#7db9cf" stroke-width="12"/><g fill="#b5d695" stroke="#7bab79" stroke-width="2"><rect x="42" y="32" width="26" height="23" rx="3"/><rect x="115" y="72" width="22" height="21" rx="3"/><rect x="183" y="64" width="24" height="32" rx="3"/><rect x="251" y="28" width="27" height="22" rx="3"/></g><path d="M34 95h24 M173 95h49" stroke="#d18f5e" stroke-width="4" stroke-linecap="round"/>']
};
function reading15Scene(id){const r=reading15Art[id];return '<svg class="question-art reading15-scene" viewBox="0 0 320 122" role="img" aria-label="'+r[0]+'"><rect width="320" height="122" rx="16" fill="'+r[1]+'"/>'+r[2]+'<rect x="90" y="105" width="140" height="15" rx="7" fill="#fff" opacity=".9"/><text x="160" y="116" text-anchor="middle" font-size="12" fill="#385d59">'+r[0]+'</text></svg>'}

// A small table-to-graph editor. The existing answer draft is the only input
// state, so profile switching, backups, grades and review remain independent.
function graph23Dots(n){return Array.from({length:n},(_,i)=>'<circle data-graph-dot="1" cx="'+(111+i*25)+'" cy="0" r="8" fill="#e9ad4d" stroke="#74591e" stroke-width="1.2"/>').join('')}
function graph23Art(q){
 if(!validGraph23(q))return '';
 const m=q.graph23,t=graph23Themes[m.theme],labels=t.labels,build=m.kind==='build',esc=learningEscape;
 const table='<table class="graph23-table"><caption>① '+esc(t.title)+' 자료표</caption><thead><tr><th scope="col">종류</th><th scope="col">수 ('+esc(t.unit)+')</th></tr></thead><tbody>'+labels.map((l,i)=>'<tr><th scope="row">'+esc(l)+'</th><td>'+m.values[i]*m.scale+'</td></tr>').join('')+'</tbody></table>';
 const title='② '+esc(t.title)+' 그림그래프',legend='● 그림 1개 = '+(build?m.scale:'?')+esc(t.unit);
 const svg='<svg class="graph23-chart" viewBox="0 0 320 146" role="img" aria-label="'+esc(t.title+' 그림그래프. '+(build?labels[m.row]+' 행은 아직 비어 있어요.':'범례를 완성하세요.')+' '+labels.map((l,i)=>build&&i===m.row?l+' 빈 행':l+' 그림 '+m.values[i]+'개').join(', '))+'"><rect width="320" height="146" rx="12" fill="#f1f9f4"/>'+labels.map((l,i)=>{const y=30+44*i,missing=build&&i===m.row;return '<text x="12" y="'+(y+5)+'" font-size="15" font-weight="650">'+esc(l)+'</text><rect x="98" y="'+(y-17)+'" width="208" height="34" rx="5" fill="'+(missing?'#fff3d8':'#fff')+'" stroke="'+(missing?'#bd852e':'#c6dcd0')+'"'+(missing?' stroke-dasharray="4 3"':'')+'/><g '+(missing?'id="graph23-preview"':'')+' transform="translate(0 '+y+')">'+(missing?'':graph23Dots(m.values[i]))+'</g>'}).join('')+'</svg>';
 const controls=build?'<div class="graph23-editor"><strong>③ '+esc(labels[m.row])+' 행 직접 채우기</strong><div class="graph23-step"><button type="button" id="graph23-minus" onclick="adjustGraph23(-1)" aria-label="그림 하나 빼기">−</button><span id="graph23-count" aria-live="polite">아직 비어 있어요</span><button type="button" id="graph23-plus" onclick="adjustGraph23(1)" aria-label="그림 하나 더하기">+</button></div><button type="button" id="graph23-clear" onclick="clearGraph23()">처음부터 그리기</button><small>그림을 추가한 뒤 아래 확인 버튼을 눌러요. 숫자 직접 입력도 가능해요.</small></div><div id="graph23-solution" class="graph23-solution" hidden></div>':'';
 return '<figure class="graph23-lesson">'+table+'<div class="graph23-visual"><h3>'+title+'</h3><p class="graph23-legend">'+legend+'</p>'+svg+'</div>'+controls+'</figure>';
}
function graph23Count(value,q){
 if(!validGraph23(q)||q.graph23.kind!=='build'||typeof value!=='string'||!value.trim())return null;
 // Accept the same spoken/typed numbers as the established grader.
 for(let n=0;n<=8;n++)if(matchesQuestion(value,{...q,answer:String(n)}))return n;
 return null
}
function graph23Locked(q){
 const kind=activeStudyPanel()?.dataset?.studyKind;
 return !!q?.attemptSaved&&['daily','review','practice'].includes(kind)
}
function renderGraph23(){
 if(!validGraph23(current)||current.graph23.kind!=='build')return;
 const preview=$('graph23-preview'),count=$('graph23-count'),answer=$('answer');if(!preview||!count||!answer)return;
 const value=graph23Count(answer.value,current),locked=graph23Locked(current),invalid=value===null&&!!answer.value.trim();
 preview.innerHTML=value===null?'':graph23Dots(value);
 count.textContent=invalid?'0~8개 그림을 사용할 수 있어요.':value===null?'아직 비어 있어요':'그림 '+value+'개';
 if(typeof preview.setAttribute==='function')preview.setAttribute('aria-label',count.textContent);
 const minus=$('graph23-minus'),plus=$('graph23-plus'),clear=$('graph23-clear');
 if(minus)minus.disabled=locked||value===null||value===0;if(plus)plus.disabled=locked||value===8;if(clear)clear.disabled=locked||!answer.value;
 if(locked)answer.readOnly=true;
 const solution=$('graph23-solution');if(solution){solution.hidden=!current.attemptSaved;solution.textContent=current.attemptSaved?'채점 후 정답 그림: '+graph23Themes[current.graph23.theme].labels[current.graph23.row]+' · '+Array.from({length:Number(current.answer)},()=> '●').join(' ')+' ('+current.answer+'개)':''}
}
function adjustGraph23(delta){
 if(![-1,1].includes(delta)||parentMode||!validGraph23(current)||current.graph23.kind!=='build'||graph23Locked(current)||holdLearning())return;
 const el=$('answer');if(!el)return;const n=graph23Count(el.value,current)??0;el.value=String(Math.max(0,Math.min(8,n+delta)));draftSaveId('answer');renderGraph23()
}
function clearGraph23(){
 if(parentMode||!validGraph23(current)||current.graph23.kind!=='build'||graph23Locked(current)||holdLearning())return;
 const el=$('answer');if(!el)return;el.value='';draftSaveId('answer');renderGraph23()
}
if(typeof document.addEventListener==='function')document.addEventListener('input',e=>{if(e.target?.id==='answer')renderGraph23()});

// Original concept illustrations; not source photographs or answer labels.
const reading90Art={
 'ocean-salt':['자연 탐험','#e6f5ff','<path d="M0 76 L61 24 135 81 193 44 251 82 320 64 V122H0Z" fill="#8db8a1"/><path d="M0 92Q90 77 154 97T320 88V122H0Z" fill="#70bedb"/><path d="M10 103Q65 92 119 103T229 103T320 101" fill="none" stroke="#def7ff" stroke-width="3"/><circle cx="266" cy="26" r="14" fill="#ffd76f"/>'],
 'fossil-traces':['지질 탐험','#f6ead8','<path d="M0 44Q80 29 160 48T320 44V122H0Z" fill="#cbae85"/><path d="M0 70Q85 55 167 77T320 65V122H0Z" fill="#b89570"/><path d="M0 96Q80 83 153 100T320 89V122H0Z" fill="#98765a"/><path d="M220 21l-34 45" stroke="#725b4c" stroke-width="10" stroke-linecap="round"/><path d="M172 14q40-17 72 14" fill="none" stroke="#859398" stroke-width="9" stroke-linecap="round"/>'],
 'money-exchange':['생활 탐험','#fff0d9','<rect x="27" y="42" width="116" height="66" rx="8" fill="#e4ad73"/><rect x="177" y="42" width="116" height="66" rx="8" fill="#e4ad73"/><path d="M20 42h130l-13-23H34Z M170 42h130l-13-23H184Z" fill="#e28c84"/><g fill="#f7e4bd"><rect x="42" y="56" width="86" height="23" rx="5"/><rect x="192" y="56" width="86" height="23" rx="5"/></g><path d="M144 89h32" stroke="#7299ae" stroke-width="4" stroke-dasharray="5 5"/>'],
 'solar-electricity':['에너지 탐험','#e6f4f5','<path d="M0 86Q95 53 194 88T320 83V122H0Z" fill="#a6c98d"/><path d="M96 98V52l49-32 49 32v46Z" fill="#ffe2b7" stroke="#b28b66" stroke-width="3"/><path d="M83 55l62-40 63 40" fill="none" stroke="#a46e53" stroke-width="8" stroke-linecap="round"/><rect x="137" y="66" width="20" height="32" fill="#9baec2"/><g fill="#8acbd3"><rect x="110" y="61" width="15" height="17" rx="2"/><rect x="168" y="61" width="15" height="17" rx="2"/></g>'],
 'mars-rotation':['우주 탐험','#172842','<g fill="#e3efff"><circle cx="36" cy="21" r="2"/><circle cx="82" cy="90" r="3"/><circle cx="272" cy="23" r="3"/><circle cx="282" cy="91" r="2"/></g><circle cx="151" cy="60" r="40" fill="#bd856d"/><path d="M123 34Q151 20 173 29L190 54 175 63 150 49 123 58Z M118 76Q145 64 165 86L160 99 138 98Z" fill="#8b655c" opacity=".8"/><ellipse cx="151" cy="60" rx="62" ry="18" fill="none" stroke="#d6e5fd" stroke-width="1" stroke-dasharray="4 5" transform="rotate(-20 151 60)"/>'],
 'silla-crown':['박물관 탐험','#f4eddc','<rect x="76" y="94" width="168" height="14" rx="3" fill="#b4a389"/><rect x="105" y="23" width="110" height="71" rx="5" fill="#d7e9ec" opacity=".65" stroke="#86aab1" stroke-width="2"/><path d="M126 80Q157 64 194 80L190 86H130Z" fill="#b7954f"/><path d="M133 80V56 M160 76V42 M187 80V56" stroke="#c8a55e" stroke-width="5" stroke-linecap="round"/><rect x="120" y="13" width="80" height="6" rx="3" fill="#a8c0c4"/>']
};
function reading90Scene(id){const r=reading90Art[id];return '<svg class="question-art reading15-scene" viewBox="0 0 320 122" role="img" aria-label="'+r[0]+' · 개념 그림"><rect width="320" height="122" rx="16" fill="'+r[1]+'"/>'+r[2]+'<rect x="66" y="105" width="188" height="15" rx="7" fill="#fff" opacity=".92"/><text x="160" y="116" text-anchor="middle" font-size="11" fill="#385d59">'+r[0]+' · 개념 그림</text></svg>'}

// Proposed next release, not part of v0.105 or operating build.
// Real-photo references selected and verified on the file/license pages.
const studyPhoto106={
 'cloud-watch':['cloud-bright','실제 하늘에서 관찰한 적운','Hoodedwarbler12 · 퍼블릭 도메인','Cumulus_Cloud.jpg',['핵심 내용 짧게 답하기']],
 'ice-density':['ice-alt','물컵 속에 있는 실제 얼음','Cleiton Andrade Andrade · CC0','Ice_cubes_on_water.jpg',['글 속 단서 찾기']],
 lava:['lava-real','1973년 하와이 킬라우에아의 지표 용암 흐름','Don Peterson / USGS · 퍼블릭 도메인','Poliokeawe_Pali_lava_flow_1_january_1973.jpg',['핵심 내용 짧게 답하기']],
 celadon:['celadon-real','국립중앙박물관 고려 시대 청자','Gary Todd · CC0','Celadon_Vase,_Goryeo_Dynasty_(17263591814).jpg',['글 속 단서 찾기']],
 'forest-fungi':['forest-real','숲속 쓰러진 나무와 균류','Tyler Vigen · CC0','Mossy_log.jpg',['글 속 단서 찾기']]
};
function studyPhotoEligible106(q){
 const m=studyPhoto106[q?.contentId];if(!m||!isVerifiedReadingSource(q))return null;
 if(m[4].includes(q.readingSkill)&&!q.attemptSaved)return null;
 return m;
}
function studyPhotoMarkup106(q){
 const m=studyPhotoEligible106(q);if(!m)return '';
 const [file,description,credit,source]=m;
 return '<figure class="photo-art question-art study-photo106" data-study-photo="real"><img src="assets/learning106/'+file+'.webp" alt="'+learningEscape(description)+'"><figcaption>실제 사진 · '+learningEscape(description)+' · <a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(source)+'" target="_blank" rel="noopener noreferrer">'+learningEscape(credit)+'</a></figcaption></figure>';
}
const studyScene106={home:0,school:1,friends:2,travel:3,food:4,nature:5,listen:6,shop:7,math:8};
const studyEnglishTheme106={'일상':'home','시간':'home','학교':'school','찾기':'school','친구':'friends','활동':'friends','이동':'travel','여행':'travel','음식':'food','식사':'food','자연':'nature','경제':'shop','가상 상점':'shop','날씨':'listen'};
function contextScene106(q,s){
 if(s==='영어')return q.englishSkill==='듣기 이해'||q.englishBank!==20?'listen':studyEnglishTheme106[q.englishTheme]||'listen';
 if(s==='수학')return 'math';
 return 'listen';
}
function studySceneMarkup106(key){
 const index=studyScene106[key]??6,row=Math.floor(index/3),column=index%3;
 const label=key==='math'?'수학 원리 탐험':'영어·읽기 학습 장면';
 // Same atlas, no labels/object counts, available offline. Decorative only.
 return '<figure class="study-illustration106"><svg class="question-art study-scene106" viewBox="'+(column*400)+' '+(row*400)+' 400 400" width="160" height="160" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+label+'" data-study-scene="'+key+'"><image href="assets/learning106/study-scenes.webp" x="0" y="0" width="1200" height="1200"/></svg><figcaption>학습 상황 삽화</figcaption></figure>';
}

// Hand-selected exact sentences from existing checked passages for five new photo topics.
// 7 available tier/skill combinations per topic (no short/inference in tier 0).
const evidence106More={
 stock:[[[0],[],[]],[[0],[0],[1]],[[0],[0],[1,2,3]]],
 bond:[[[0],[],[]],[[0,1],[0,1],[1]],[[0,1],[0,1],[1,3]]],
 property:[[[0],[],[]],[[0],[0],[0,1]],[[0],[0],[0,2,3]]],
 risk:[[[1],[],[]],[[0,1],[0,1],[1]],[[0,1],[0,1],[1,3]]],
 diversify:[[[0,1],[],[]],[[0],[0],[0,1]],[[0,1],[0],[0,1,2,3]]],
 "legacy-fact-1":[[[0,1],[],[]],[[1],[1],[1]],[[1],[1],[1,2]]],
 "legacy-fact-2":[[[0],[],[]],[[0],[0],[0]],[[0],[0],[0,1]]],
 seasons:[[[0,1],[],[]],[[0,1],[0],[1,2]],[[0,1],[0],[1,2,4]]],
 bees:[[[0,1],[],[]],[[0,1],[0,1],[1,2]],[[0,1],[0,1],[1,3,4]]],
 tides:[[[1],[],[]],[[2],[2],[3]],[[2],[2],[3,4,5]]],
 cheomseongdae:[[[0],[],[]],[[0],[0],[2]],[[0],[0],[2,3]]],
 jeju:[[[1],[],[]],[[2],[1],[0,3]],[[2],[1],[3,4,5]]],
 "save-goal":[[[0,1],[],[]],[[0,1],[0,1],[1,2]],[[0,1],[0,1],[2,3,4]]],
 compound:[[[0],[],[]],[[1],[1],[1]],[[1],[1],[1,3]]],
 rainbow:[[[0],[],[]],[[0],[0,1],[0,1]],[[0],[0,2],[0,1,2]]],
 coral:[[[0],[],[]],[[0],[1],[1,2]],[[0],[1],[1,2]]],
 jikji:[[[0],[],[]],[[1],[0,1],[1,2]],[[0],[0],[0,2,3]]],
 woodblocks:[[[0],[],[]],[[0],[1],[1,2]],[[0],[1],[1,2]]],
 jupiter:[[[0],[],[]],[[0],[0],[1,2]],[[0],[0],[1,2]]],
 "voyager-2026":[[[1],[],[]],[[0],[0],[0,1]],[[0],[0],[0,1,2]]],
 groundwater:[[[0,1],[],[]],[[1],[1],[1,2]],[[1],[1],[1,2]]],
 exercise:[[[0,1],[],[]],[[1],[2],[0,2]],[[0],[2],[0,2]]],
 "purchasing-power":[[[0,1],[],[]],[[0],[0],[1]],[[0],[0],[1,2]]],
 "needs-wants":[[[0,1],[],[]],[[0,1],[2],[0,1,2]],[[0,1],[2],[0,1,2]]],
 "unit-price":[[[0,1],[],[]],[[1],[2],[2,3]],[[1],[2],[2,3]]],
 water:[[[1],[],[]],[[1],[1],[1]],[[1],[1],[1,2,3]]],
 hands:[[[0],[],[]],[[0],[0],[0]],[[0],[0],[0,3]]],
 hwaseong:[[[0,1],[],[]],[[0,1],[1],[2]],[[0,1],[1],[2,3]]],
 kimjang:[[[0,1],[],[]],[[0,1],[0],[1]],[[0,1,2],[0],[1,2,3]]],
 reuse:[[[0],[],[]],[[0],[1],[0]],[[0],[1],[0,2,3]]],
 eclipse:[[[0],[],[]],[[0],[0,1],[2]],[[0],[0,1],[2,4]]],
 artemis:[[[1],[],[]],[[0],[0],[0,1]],[[0],[0],[1,2]]],
 budget:[[[0,1],[],[]],[[1],[1],[0]],[[1],[1],[0,2,3]]],
 "legacy-fact-0":[[[0,1],[],[]],[[0],[0],[0]],[[0],[0],[0,1]]],
 magnets:[[[0],[],[]],[[0],[2],[1,2,3]],[[1],[1],[1,2]]],
 hearing:[[[0],[],[]],[[1],[3],[2,3]],[[1],[3],[2,3]]],
 braille:[[[0],[],[]],[[1],[0],[1,2]],[[0],[0],[2,3]]],
 "opportunity-cost":[[[0],[],[]],[[0],[1],[1]],[[0],[1],[1,2]]],
 "emergency-savings":[[[0,1],[],[]],[[1,2],[2],[0,1]],[[0,1],[1],[0,1,2]]],
 lava:[[[0],[],[]],[[0],[1],[0,1]],[[0],[1],[0,1,3]]],
 'ice-density':[[[0],[],[]],[[2],[3],[0,1,2]],[[2],[1],[0,1,2]]],
 'cloud-watch':[[[0],[],[]],[[0],[0],[1,2]],[[0],[0],[1,2,3]]],
 celadon:[[[0],[],[]],[[0],[2],[2]],[[0,2],[1],[1,2]]],
 'forest-fungi':[[[0],[],[]],[[0],[1],[1,2]],[[1],[1],[1,2]]]
};
function readingEvidence106(q){
 const old=readingEvidenceFor(q);if(old)return old;
 const row=readingBank15.find(r=>r.id===q?.contentId),map=evidence106More[q?.contentId];if(!row||!map||!isVerifiedReadingSource(q))return '';
 const v=row.variants.findIndex(x=>x.skill===q.readingSkill),indices=map[q.readingTier]?.[v]||[],sentences=row.passages[q.readingTier]?.split(/(?<=[.!?])\s+/)||[];
 return indices.length&&indices.every(i=>typeof sentences[i]==='string')?indices.map(i=>sentences[i]).join(' '):'';
}

// Candidate: principle-based help for common generated frames and question words.
const englishFrames106={
 color:['물건의 색을 나타내요','색을 나타내는 말은 물건 앞에 놓일 수 있고, 완전한 문장에서는 be 동사 뒤에 놓일 수 있어요.','주변에 있는 다른 물건의 색을 영어로 말해 보세요.','어떤 물건인지와 어떤 색인지 두 가지를 나누어 확인해 보세요.'],
 borrow:['물건을 빌려 달라고 부탁해요','Can I borrow ...? 에서 borrow는 잠시 빌리겠다는 뜻이에요. Can I ...?는 내가 해도 되는지 정중하게 물을 때 쓰여요.','연필 대신 지우개를 빌리고 싶을 때도 말해 보세요.','상대방 물건을 잠시 쓰고 돌려줄 때 어떤 부탁을 하는지 생각해 보세요.'],
 request:['원하는 것을 정중하게 부탁해요','Can I have ...? 또는 I would like ...는 필요한 물건이나 음식을 정중하게 요청하는 말이에요.','먹거나 마시고 싶은 다른 것을 골라 같은 방식으로 부탁해 보세요.','원하는 음식이나 물건을 정중하게 부탁하는 표현을 떠올려 보세요.'],
 location:['물건이 있는 위치를 알려 줘요','Where는 장소를 묻는 말이에요. on은 위에, in은 안에, under는 아래에 있음을 나타내요.','책이나 가방을 다른 곳으로 옮긴 뒤 영어로 위치를 설명해 보세요.','질문이 어떤 물건을 가리키는지, 위치가 어디인지 찾으세요.'],
 ability:['할 수 있는 일을 이야기해요','What can you do?는 어떤 일을 할 수 있는지 묻고, I can 뒤에는 동작을 나타내는 말의 기본형이 와요.','자신이 할 수 있는 다른 일을 영어로 말해 보세요.','상대방이 물어보는 것은 이름이나 기분이 아니라 할 수 있는 일이에요.'],
 routine:['일과를 하는 시각을 말해요','What time은 시각을 물어요. at 뒤에 시각을 붙이면 언제 그 일을 하는지 설명할 수 있어요.','등교하는 시간이나 잠자리에 드는 시간을 영어로 말해 보세요.','어떤 일과의 시각을 듣고 있는지 먼저 구별해 보세요.'],
 price:['가격을 묻고 답해요','How much is ...?는 물건의 가격을 물어요. 가격을 말할 때 숫자와 화폐 단위를 함께 확인해요.','다른 가격을 정해 상점에서 묻고 답하는 놀이를 해 보세요.','어떤 물건의 가격을 묻는지와 금액을 구별하세요.'],
 reason:['이유를 설명해요','Why는 이유를 묻는 말이에요. because 뒤에는 그 이유를 나타내는 문장이 와요.','같은 상황에서 다른 이유를 생각해 영어로 말해 보세요.','하고 싶은 일 자체와 그 일을 하고 싶은 이유를 구별하세요.']
};
const englishCue106=[
 [/^how are you\b/i,['기분이나 상태를 이야기해요','How are you?는 인사하면서 상대의 상태를 묻는 말이에요. 시간에 따른 인사와는 목적이 달라요.','오늘의 기분을 영어로 말해 보세요.','상대가 시간에 따른 인사를 하는지 상태를 묻는지 구별하세요.']],
 [/^what(?:'s| is) your name\b/i,['이름을 묻고 답해요','name은 이름을 뜻해요. 상대가 이름을 물으면 자신의 이름을 알려 주는 표현이 알맞아요.','인형의 이름을 정해 서로 이름을 묻고 답해 보세요.','상대가 어떤 정보를 묻는지 생각해 보세요.']],
 [/^how old\b/i,['나이를 말해요','How old는 나이를 묻는 표현이에요. 몇 살인지 알려 주는 것이 질문에 맞아요.','자신과 가족의 나이를 영어로 이야기해 보세요.','질문에서 나이를 묻는 표현을 들어 보세요.']],
 [/^where (?:is|are) (?:the|my|your|his|her|our|their)\b/i,englishFrames106.location],
 [/^what time\b/i,englishFrames106.routine],
 [/^how much (?:is|are) (?:the|this|that|these|those)\b/i,englishFrames106.price],
 [/^why\b/i,englishFrames106.reason],
 [/^what can you do\b/i,englishFrames106.ability],
 [/^what would you like\b/i,englishFrames106.request]
];
function englishGuide106(q){
 if(Object.hasOwn(englishFrames106,q?.contextFrame90))return englishFrames106[q.contextFrame90];
 const cue=String(q?.dialogueCue||'');return englishCue106.find(([r])=>r.test(cue))?.[1]||englishLegacyGuide107(q);
}
function englishRetryHint106(q){
 // First attempt: never reveal the target expression or translation.
 const g=englishGuide106(q),answer=String(q?.answer||'').replace(/\s+/g,'').toLowerCase(),hint=g?.[3]||'질문이 묻는 내용과 들은 표현 또는 읽은 문장을 다시 연결해 보세요.';
 const safe=[hint,'다시 한번 차근차근 생각해 보세요.','상황을 살펴보고 알맞은 내용을 골라 보세요.','한번 더 들어 보세요.'].find(x=>!answer||!x.replace(/\s+/g,'').toLowerCase().includes(answer));return safe||'';
}
function englishTeaching106(q){
 const g=englishGuide106(q),skill=q.englishSkill||'',cue=q.dialogueCue?'상대가 무슨 정보를 묻는지 확인해요.':skill==='듣기 이해'?'소리를 듣고 단어 전체의 뜻을 연결해요.':skill==='읽기 이해'?'문장의 단어와 전체 뜻을 연결해요.':'필요한 우리말 뜻에 어울리는 영어 표현을 만들어 봐요.';
 const played=dialogueListening93(q)?listeningAudio93(q):'',clue=played&&q.audio&&played.endsWith(q.audio)?played.slice(0,played.length-q.audio.length).trim():'';
 const originalSituation=clue&&/^상황:/.test(q.q)?q.q.split('\n')[0].replace(/^상황:\s*/,''):'';
 return '\n① '+(g?.[0]||'문제에서 묻는 것')+'\n'+(g?.[1]||cue)+'\n\n② 표현과 뜻 확인\n'+(clue?'영어 듣기에서 주어진 단서: '+clue+'\n'+(originalSituation?'한국어 상황 확인: '+originalSituation+'\n':'')+'질문의 형태가 같아도 이 단서가 알려 준 내용에 맞춰 답해야 해요.\n':'')+q.ex+'\n\n③ 다른 상황에 적용\n'+(g?.[2]||'표현을 소리 내어 읽고, 어떤 상황에서 쓸 수 있는지 부모님에게 이야기해 보세요.');
}

function readingHint106(q){
 const map={'글 속 단서 찾기':'질문에 나온 대상이나 행동을 글에서 찾아보세요.','핵심 내용 짧게 답하기':'질문에 맞는 낱말이나 표현을 글에서 찾아보세요.','이유·관계 생각하기':'글의 두 사건이나 사실을 연결해 보세요. 무엇이 원인이고 결과인가요?'};
 const answer=String(q?.answer||'').replace(/\s+/g,'').toLowerCase(),concept=readingConceptName107(q),choices=[concept?concept.hint:map[q.readingSkill]||'글에서 알맞은 근거를 찾아보세요.','다시 한번 차근차근 생각해 보세요.','알맞은 곳을 찾아 보세요.'];
 return choices.find(x=>!answer||!x.replace(/\s+/g,'').toLowerCase().includes(answer))||'';
}
function readingTeaching106(q,evidence){
 const guides={'글 속 단서 찾기':['질문에 맞는 사실을 찾아요.','글 속 어떤 문장이 답을 알려 줬나요?'],'핵심 내용 짧게 답하기':['질문이 요구하는 낱말이나 핵심 내용을 찾고 짧게 정리해요.','찾은 낱말의 뜻을 다른 말로 설명해 보세요.'],'이유·관계 생각하기':['글에 있는 사실을 연결하여 까닭을 생각해요.','글 속 사실과 자신의 생각을 구분해서 왜 그런지 설명해 보세요.']};
 const guide=guides[q.readingSkill]||['글에서 근거를 찾고 질문과 연결해요.','왜 그런지 자신의 말로 생각해 보세요.'];
 const concept=readingConceptName107(q);
 return '\n① 질문의 뜻\n'+(concept?'글의 설명으로 개념을 알아내는 문제예요. 정확한 이름이 글에 직접 나오지 않을 수도 있어요.':guide[0])+'\n\n② 글 속 단서: '+evidence+'\n'+(concept?'개념 연결: ':'')+q.ex+'\n\n③ 내 말로 설명해 보기\n'+(concept?concept.prompt:guide[1])
}
function renderStudyPhotoAfter106(q,feedback,text){
 if(!feedback?.parentElement||typeof feedback.after!=='function')return;
 const existing=feedback.parentElement.querySelector?.('[data-study-post-photo]');
 if(existing)existing.remove();
 if(!q?.attemptSaved||!text.includes('② 글 속 단서:')||!studyPhoto106[q.contentId]||!studyPhoto106[q.contentId][4].includes(q.readingSkill)||document.getElementById('question-art')?.querySelector?.('[data-study-photo]'))return;
 const markup=studyPhotoMarkup106(q);if(!markup)return;
 const box=document.createElement('div');box.innerHTML=markup;box.firstElementChild.setAttribute('data-study-post-photo','true');feedback.after(box.firstElementChild)
}

function studyWrongContrast106(q){
 if(q!==current||!q.attemptSaved||!Array.isArray(q.opts))return '';
 let wrong=q.teachingWrong106;
 if(!wrong&&state?.history){
  const p=practiceSession;
  const entry=state.history.slice().reverse().find(e=>!e.ok&&typeof e.answerDetail?.input==='string'&&(p?e.mode==='practice'&&e.practiceSession===p.sessionId&&e.practiceIndex===p.i&&(e.practiceRetry===true)===(p.phase==='retry'):e.mode===(q.reviewMode?'review':'daily')&&e.assigned===date&&e.subject===subject&&e.answerDetail.key===subject+':'+q.i)&&q.opts.includes(e.answerDetail.input)&&!matchesQuestion(e.answerDetail.input,q));
  wrong=entry?.answerDetail?.input;
 }
 if(!q.opts.includes(wrong)||matchesQuestion(wrong,q))return '';
 if(q.englishSkill){
  const korean=q.englishSkill!=='표현 연습'&&q.englishBank!==20;
  if(korean)return '\n\n다른 보기와 비교: 선택했던 뜻은 '+wrong+'이지만, 이 영어 표현이 뜻하는 것은 '+q.answer+'이에요.';
  if(typeof english90Pool==='function'){
   const meanings=new Set();for(let g=1;g<=6;g++)for(const r of english90Pool(g))if(englishKey77(r.phrase)===englishKey77(wrong))meanings.add(r.meaning);
   if(meanings.size===1)return '\n\n다른 보기와 비교: '+wrong+'은(는) '+[...meanings][0]+'라는 뜻이에요. 위 질문이 요구하는 뜻과 구별해 보세요.';
  }
  return '\n\n다른 보기와 비교: 선택했던 표현은 '+wrong+'이에요. 위에 표시한 질문과 올바른 대답이 의미상 어떻게 연결되는지 확인해요.';
 }
 return '\n\n다른 보기와 비교: 선택했던 답은 '+wrong+'이에요. 위에서 찾은 글 속 단서와 질문이 요구하는 답 '+q.answer+'를 대조해 보세요.';
}

function readingConceptName107(q){
 if(q?.readingSkill!=='핵심 내용 짧게 답하기'||!isVerifiedReadingSource(q))return null;
 const map={
  seasons:{hint:'지구가 어떤 축을 중심으로 돌고 있는지 설명을 찾아보세요. 이름이 글에 직접 나오지 않을 수도 있어요.',prompt:'지구가 어떤 축을 중심으로 회전하는지 설명해 보세요.'},
  risk:{hint:'투자한 돈을 잃을 수 있다는 설명이 가리키는 개념을 떠올려 보세요.',prompt:'돈을 잃을 가능성을 왜 살펴야 하는지 이야기해 보세요.'},
  diversify:{hint:'어느 한 자산의 가격이 내려갈 때 전체에 미치는 영향이 줄어드는 까닭을 생각해 보세요.',prompt:'한 곳에만 의존할 때와 나누어 보유할 때의 차이는 무엇인가요?'},
  'ice-density':{hint:'같은 부피의 물과 얼음에 담긴 질량이 어떻게 다른지 글을 살펴보세요.',prompt:'같은 부피인데 질량이 다르다는 말을 자기 말로 설명해 보세요.'},
  'solar-electricity':{hint:'여러 태양전지를 연결하면 무엇을 만드는지 글에서 짧게 불리는 이름을 찾으세요.',prompt:'여러 작은 전지를 연결하는 까닭은 무엇인가요?'}
 };
 const row=map[q.contentId];if(!row)return null;
 if(q.contentId==='ice-density'||q.contentId==='solar-electricity')return q.readingTier===2?row:null;
 return row;
}

// v107: contextual teaching for the original static vocabulary/phrase bank.
// These are authored examples and language patterns, not new scored questions.
const legacyWordTypes107={
 count:['하나씩 셀 수 있는 이름','한 개를 말할 때 a/an을 붙일 수 있고, 여러 개를 말할 때는 보통 복수형을 써요.','주변에서 하나와 여러 개를 찾아 영어로 말해 보세요.','사람, 물건, 동물처럼 셀 수 있는 대상의 이름을 떠올려요.'],
 mass:['한 개씩 세지 않는 말','이 뜻에서는 보통 a/an을 붙이지 않고, 양이나 종류가 필요할 때 다른 말을 덧붙여요.','생활에서 양 또는 상태를 나타낼 때 쓰는 표현을 생각해 보세요.','한 개씩 세는 대상인지 양이나 상태를 나타내는지 구별해요.'],
 meal:['식사를 나타내는 말','하루 중 먹는 식사의 종류를 뜻해요. eat 또는 have와 함께 식사를 한다고 말할 수 있어요.','오늘 먹은 식사에 대해 이야기해 보세요.','하루 중 어떤 식사를 뜻하는지 떠올려 보세요.'],
 activity:['활동의 이름을 나타내요','운동이나 놀이의 이름은 행동을 나타내는 말과 함께 쓸 수 있어요.','좋아하는 놀이 또는 운동을 영어로 말해 보세요.','어떤 놀이 또는 운동을 가리키는지 생각해 보세요.'],
 unique:['특정한 자연의 대상','우리가 함께 알고 있는 특정한 대상을 말할 때 the를 쓰는 경우가 많아요.','하늘이나 주변 자연에서 볼 수 있는 다른 대상을 말해 보세요.','자연에서 볼 수 있는 대상인지 생각해 보세요.'],
 color:['색을 설명하는 말','색 이름은 물건 앞에 붙여 어떤 색의 물건인지 설명할 수 있어요.','방 안의 물건에 색을 붙여 영어로 말해 보세요.','무엇을 가리키는 색인지 생각해 보세요.'],
 adj:['상태나 특징을 나타내는 말','사람이나 물건의 상태·특징을 나타내며, 명사 앞이나 be 동사 뒤에 쓸 수 있어요.','자신 또는 주변 물건의 상태를 다른 표현으로 말해 보세요.','대상의 이름인지, 상태나 특징을 나타내는 말인지 구별해요.'],
 num:['수량을 나타내는 말','숫자 다음에 물건의 이름을 붙여 수량을 나타낼 수 있어요.','주변 물건을 세고 개수를 영어로 말해 보세요.','수량을 나타내는 표현을 떠올려요.'],
 time:['시간이나 날을 나타내는 말','언제인지 알려 주는 표현은 하루 일과나 약속을 말할 때 사용해요.','오늘과 다른 날에 할 일을 한 문장으로 말해 보세요.','시간이나 시점을 가리키는 말인지 생각해 보세요.'],
 verb:['행동을 나타내는 말','누가 무엇을 하는지 말할 때 동작을 나타내는 표현을 써요.','자신이 할 수 있거나 해 본 행동을 한 가지 말해 보세요.','어떤 동작을 가리키는지 생각해 보세요.'],
 adv:['언제 얼마나 자주 하는지 나타내요','행동이 얼마나 자주 일어나는지를 나타내는 말이에요.','매일 또는 가끔 하는 일을 각각 말해 보세요.','행동을 얼마나 자주 하는지 알려 주는 말인지 생각해 보세요.'],
 prep:['위치나 관계를 나타내요','다른 대상과 어떤 위치 관계인지 함께 말하며, 뒤에 기준이 되는 대상을 붙여요.','두 물건의 위치를 바꿔 영어로 설명해 보세요.','어느 물건을 기준으로 어디에 있는지 떠올려요.'],
 abstract:['생각이나 계획을 나타내는 이름','눈에 보이는 물건뿐 아니라 개념도 이름으로 나타낼 수 있어요.','이 개념이 쓰이는 생활 속 예를 하나 말해 보세요.','구체적인 물건인지 생각·계획에 관한 말인지 구별해요.'],
 conj:['이유를 이어 주는 말','어떤 일이 일어난 까닭을 이어서 설명할 때 쓰는 말이에요.','오늘 한 일의 이유를 생각해 두 문장을 연결해 보세요.','까닭을 설명하기 위한 연결 표현인지 생각해 보세요.']
};
const legacyWordExamples107={
 cat:['count','a cat','고양이 한 마리'],dog:['count','two dogs','개 두 마리'],apple:['count','an apple','사과 한 개'],book:['count','a book','책 한 권'],red:['color','a red bag','빨간 가방'],milk:['mass','a glass of milk','우유 한 잔'],two:['num','two books','책 두 권'],moon:['unique','the moon','달'],sun:['unique','the sun','해'],fish:['count','a fish','물고기 한 마리'],ball:['count','a ball','공 한 개'],yellow:['color','a yellow hat','노란 모자'],bus:['count','a bus','버스 한 대'],shoe:['count','a shoe / two shoes','신발 한 짝 / 두 짝'],egg:['count','an egg','달걀 한 개'],bird:['count','two birds','새 두 마리'],door:['count','a door','문 하나'],white:['color','a white shirt','흰 셔츠'],tree:['count','a tree','나무 한 그루'],three:['num','three pencils','연필 세 자루'],
 pencil:['count','a pencil','연필 한 자루'],window:['count','a window','창문 하나'],bread:['mass','a slice of bread','빵 한 조각'],green:['color','a green leaf','초록 잎'],happy:['adj','I am happy.','기분이 좋아요.'],rain:['mass','heavy rain','많은 비'],chair:['count','two chairs','의자 두 개'],elephant:['count','an elephant','코끼리 한 마리'],family:['count','my family','우리 가족'],flower:['count','a flower','꽃 한 송이'],school:['count','a school','학교 한 곳'],cold:['adj','cold water','차가운 물'],umbrella:['count','an umbrella','우산 한 개'],bag:['count','a bag','가방 한 개'],rice:['mass','a bag of rice','쌀 한 봉지'],orange:['count','an orange','오렌지 한 개'],teacher:['count','a teacher','선생님 한 분'],rabbit:['count','a rabbit','토끼 한 마리'],morning:['time','in the morning','아침에'],friend:['count','my friend','내 친구'],
 library:['count','a library','도서관 한 곳'],swim:['verb','I can swim.','수영할 수 있어요.'],breakfast:['meal','eat breakfast','아침 식사를 하다'],purple:['color','a purple flower','보라색 꽃'],cloudy:['adj','a cloudy day','흐린 날'],clock:['count','a clock','시계 하나'],behind:['prep','behind the door','문 뒤에'],neighbor:['count','my neighbor','내 이웃'],Monday:['time','on Monday','월요일에'],kitchen:['count','a kitchen','부엌 한 곳'],soccer:['activity','play soccer','축구를 하다'],twelve:['num','twelve eggs','달걀 열두 개'],playground:['count','a playground','놀이터 한 곳'],sandwich:['count','a sandwich','샌드위치 하나'],bathroom:['count','a bathroom','화장실 한 곳'],pocket:['count','a pocket','주머니 하나'],autumn:['time','in autumn','가을에'],thirsty:['adj','I am thirsty.','목이 말라요.'],street:['count','a street','거리 하나'],
 museum:['count','a museum','박물관 한 곳'],usually:['adv','I usually read after dinner.','나는 보통 저녁 식사 후 읽어요.'],healthy:['adj','healthy food','건강에 좋은 음식'],between:['prep','between two trees','두 나무 사이에'],sometimes:['adv','I sometimes walk to school.','나는 가끔 학교에 걸어가요.'],weekend:['time','on the weekend','주말에'],recycle:['verb','recycle paper','종이를 재활용하다'],bicycle:['count','a bicycle','자전거 한 대'],travel:['verb','travel by train','기차로 여행하다'],quiet:['adj','a quiet room','조용한 방'],market:['count','a market','시장 한 곳'],tomorrow:['time','see you tomorrow','내일 만나요'],station:['count','a station','역 한 곳'],across:['prep','across the street','길 건너편에'],vegetable:['count','a vegetable','채소 한 종류'],invite:['verb','invite a friend','친구를 초대하다'],birthday:['count','my birthday','내 생일'],message:['count','a message','메시지 하나'],temperature:['abstract','check the temperature','온도를 확인하다'],notebook:['count','a notebook','공책 한 권'],
 weather:['mass','the weather','날씨'],borrow:['verb','borrow a book','책을 빌리다'],favorite:['adj','my favorite food','내가 가장 좋아하는 음식'],different:['adj','different colors','서로 다른 색'],practice:['verb','practice English','영어를 연습하다'],mountain:['count','a mountain','산 하나'],ticket:['count','a ticket','표 한 장'],future:['time','in the future','미래에'],delicious:['adj','delicious food','맛있는 음식'],direction:['abstract','the right direction','올바른 방향'],exercise:['mass','get some exercise','운동을 하다'],promise:['count','keep a promise','약속을 지키다'],schedule:['count','a schedule','일정표 하나'],spend:['verb','spend time','시간을 쓰다'],save:['verb','save money','돈을 저축하다'],entrance:['count','the entrance','입구'],reusable:['adj','a reusable bag','다시 쓸 수 있는 가방'],comfortable:['adj','a comfortable chair','편안한 의자'],explain:['verb','explain the rule','규칙을 설명하다'],
 environment:['abstract','protect the environment','환경을 보호하다'],prepare:['verb','prepare for a trip','여행을 준비하다'],expensive:['adj','an expensive bag','비싼 가방'],compare:['verb','compare two prices','두 가격을 비교하다'],protect:['verb','protect the forest','숲을 보호하다'],journey:['count','a long journey','긴 여행'],because:['conj','I stay home because it is cold.','추워서 집에 있어요.'],improve:['verb','improve my English','영어 실력을 개선하다'],choice:['abstract','make a choice','선택하다'],budget:['count','make a budget','예산을 세우다'],resource:['count','natural resources','천연자원'],community:['count','our community','우리 공동체'],receipt:['count','a receipt','영수증 한 장'],discount:['count','a discount','할인'],ingredient:['count','an ingredient','재료 하나'],passport:['count','a passport','여권 하나'],suggest:['verb','suggest an idea','아이디어를 제안하다'],electricity:['mass','save electricity','전기를 아끼다'],information:['mass','some information','정보 조금']
};
const legacyPhraseTypes107={
 greeting:['만날 때 인사해요','만나는 시간이나 상황에 어울리는 인사를 해요. 아침과 오후에 쓰는 표현이 다를 수 있어요.','시간대를 바꿔 두 사람이 서로 인사해 보세요.','서로 만나는 상황인지 헤어지는 상황인지 생각해 보세요.'],
 farewell:['헤어질 때 인사해요','헤어질 때 지금 잘 가라는 표현이나 다음에 만날 때를 알려 주는 표현을 사용해요.','내일 다시 만날 친구에게 인사해 보세요.','헤어지는 때인지, 다음에 언제 만날지 생각해 보세요.'],
 bedtime:['잠들기 전 인사해요','잠자리에 들기 전 건네는 인사는 저녁에 만날 때의 인사와 쓰임이 달라요.','가족에게 잠들기 전 인사해 보세요.','어떤 시간과 상황에서 인사하는지 떠올려요.'],
 gratitude:['감사와 답례를 주고받아요','도움을 받았을 때는 감사를, 감사 인사를 받은 사람은 이에 어울리는 답례를 해요.','가족에게 도움을 받고 감사와 답례를 번갈아 해 보세요.','누가 도움을 받았고 누가 답례하는지 생각해 보세요.'],
 accept:['권유에 응답해요','무언가를 권하거나 제안받았을 때 받아들이거나 정중하게 거절하는 말을 골라요.','음식을 권하고 각각 수락과 거절을 말해 보세요.','상대의 권유를 받아들이는지 거절하는지 구별해요.'],
 feel:['기분이나 몸 상태를 나타내요','I am 뒤에는 배고픔·기쁨·피곤함 같은 상태를 나타내는 말을 놓을 수 있어요.','지금 자신이 느끼는 다른 상태를 한 문장으로 말해 보세요.','질문이 사람의 현재 상태를 묻는지 생각해 보세요.'],
 like:['좋아하는 것을 이야기해요','like 뒤에 좋아하는 대상이나 활동을 말해요. do not을 쓰면 좋아하지 않는다는 뜻이 돼요.','좋아하는 음식과 좋아하지 않는 음식을 말해 보세요.','좋아하는 대상인지, 그렇지 않은지 구별해요.'],
 instruction:['행동을 부탁하거나 안내해요','동작을 나타내는 말로 문장을 시작하면 행동을 안내할 수 있고, please를 붙이면 더 정중해요.','책상에서 필요한 행동을 친구에게 정중하게 부탁해 보세요.','상대에게 하라고 요청하는 행동을 찾아보세요.'],
 identify:['물건이 무엇인지 알려 줘요','What is this?처럼 묻는 말은 대상의 이름을 알아보는 것이고, 답에는 물건의 이름이 와요.','주변 물건을 가리키고 무엇인지 묻고 답해 보세요.','대상의 이름을 묻는지 다른 특징을 묻는지 생각해 보세요.'],
 ability:englishFrames106.ability,
 handover:['물건을 건네줄 때 쓰는 말이에요','Here you are는 물건을 건네며 여기 있다는 뜻으로 쓰이는 표현이에요.','연필을 빌리는 역할 놀이에서 건네고 고마움을 표현해 보세요.','상대가 필요한 물건을 주고받는 상황을 떠올려요.'],
 possession:['가지고 있는 것을 말해요','have 뒤에 가지고 있는 물건이나 가족 관계를 나타내요. 개수도 함께 말할 수 있어요.','가지고 있는 학용품이나 책 개수를 말해 보세요.','무엇을 가지고 있는지 묻고 답하는 상황인지 생각해 보세요.'],
 color:englishFrames106.color,
 apology:['실수했을 때 사과해요','미안한 상황에서 사용하는 표현은 감사하거나 인사하는 표현과 목적이 달라요.','친구에게 작은 실수를 했을 때 어떻게 말할지 연습해 보세요.','실수해서 사과해야 하는 상황인지 생각해 보세요.'],
 offer:['도움을 제안해요','Can I help you?는 상대에게 도움을 줄 수 있는지 먼저 물어보는 표현이에요.','도움을 필요한 친구에게 먼저 물어보세요.','누가 누구를 도와주려고 하는지 생각해 보세요.'],
 request:englishFrames106.request,
 location:englishFrames106.location,
 celebrate:['좋은 일을 축하해요','생일처럼 축하할 상황에서 상대에게 축하의 마음을 전하는 표현을 사용해요.','가족의 생일에 축하하는 말을 영어로 해 보세요.','축하하는 상황인지 다른 인사인지 생각해 보세요.'],
 seeing:['보이는 것을 나타내요','see 뒤에는 눈으로 보이는 대상의 이름을 말해요. What do you see?는 무엇이 보이는지 물어요.','창밖에서 보이는 물건을 한 가지 영어로 말해 보세요.','무엇을 보고 있는지 묻는지 확인해요.'],
 weather:['날씨의 상태를 설명해요','날씨를 말할 때 it을 주어로 써요. 현재 상태와 앞으로 일어날 날씨를 구별할 수 있어요.','오늘과 내일의 날씨를 각각 생각해 말해 보세요.','지금 날씨인지 앞으로 예상하는 날씨인지 생각해요.'],
 yesdo:['좋아하는지 묻는 질문에 답해요','Do로 시작하는 질문에는 Yes, I do 또는 No, I do not처럼 질문에 쓰인 말에 맞춰 답할 수 있어요.','친구에게 좋아하는 음식이 있는지 묻고 답해 보세요.','상대가 좋아하는지 물었는지 확인해 보세요.'],
 age:['나이를 묻고 답해요','How old는 나이를 묻는 표현이에요. 시각이나 개수를 묻는 질문과 구별해요.','인형의 나이를 정해서 서로 묻고 답해 보세요.','어떤 정보를 묻는지 먼저 생각해 보세요.'],
 routine:englishFrames106.routine,
 borrow:englishFrames106.borrow,
 colorquestion:['색깔을 묻고 답해요','What color는 색깔을 묻는 표현이에요. 물건의 이름이나 개수가 아니라 색을 알려 줘야 해요.','물건 하나를 가리키고 어떤 색인지 묻고 답해 보세요.','물건의 어떤 특징을 묻는지 생각해 보세요.'],
 permission:['허락을 구해요','May I 또는 Can I 뒤에 원하는 행동을 말하면 해도 되는지 정중하게 물을 수 있어요.','교실에 들어가거나 물건을 사용할 때 허락을 구해 보세요.','무엇을 하려고 허락을 구하는지 생각해 보세요.'],
 propose:['함께할 일을 제안해요','Let us 뒤에 동작을 나타내는 말의 기본형을 써서 함께할 일을 제안할 수 있어요.','친구와 함께 할 다른 놀이를 제안해 보세요.','혼자 하는 일인지 함께 하자는 제안인지 생각해 보세요.'],
 direction:['가는 길과 방향을 알려 줘요','Where 또는 How can I get to는 장소나 가는 방법을 물어요. Turn left 같은 말은 길을 안내해요.','집에서 가까운 장소로 가는 길을 설명해 보세요.','장소를 묻는지 방향을 안내하는지 생각해 보세요.'],
 progress:['지금 하는 행동을 이야기해요','be 동사와 동작의 -ing 형태를 함께 써서 지금 하는 일을 나타낼 수 있어요.','지금 하고 있는 다른 행동을 한 문장으로 말해 보세요.','이미 끝난 일인지 지금 하고 있는 행동인지 구별해요.'],
 howmany:['개수를 묻고 답해요','How many 뒤에는 셀 수 있는 대상의 복수형을 써서 개수를 물어요.','학용품을 세고 친구와 개수를 묻고 답해 보세요.','가격이나 시간 대신 무엇의 개수를 세는지 확인해 보세요.'],
 invite:['함께 놀거나 참여하고 싶은지 물어요','Do you want to 뒤에 함께하고 싶은 행동을 넣어 상대방의 의사를 물을 수 있어요.','친구와 하고 싶은 활동을 서로 물어보세요.','함께할 의사가 있는지 묻는 상황인지 생각해 보세요.'],
 need:['필요한 것을 나타내요','need 뒤에 필요한 물건이나 to와 필요한 행동을 말해요. 원하는 것과 꼭 필요한 것을 구별할 수 있어요.','내일 학교에서 필요한 물건을 말해 보세요.','원하는 것인지 꼭 필요한 것인지 생각해 보세요.'],
 price:englishFrames106.price,
 transport:['이동 방법을 나타내요','How do you get to는 가는 방법을 묻는 표현이에요. 걸어가거나 버스 등 이동 방법으로 답해요.','학교나 도서관에 어떻게 가는지 말해 보세요.','어디에 가는지와 어떻게 가는지를 구별해 보세요.'],
 repeat:['다시 말해 달라고 부탁해요','잘 듣지 못했을 때 다시 또는 천천히 말해 달라고 정중히 요청할 수 있어요.','친구의 영어가 잘 안 들릴 때 다시 말해 달라고 부탁해 보세요.','상대의 말을 잘 못 들은 상황을 떠올려요.'],
 before:['사건의 앞뒤 순서를 나타내요','before는 어떤 일보다 앞에, after는 어떤 일보다 뒤에 일어난다는 뜻이에요.','저녁 식사 앞뒤에 할 일을 순서대로 말해 보세요.','두 일이 어떤 순서인지 생각해 보세요.'],
 past:['이미 있었던 일을 이야기해요','어제나 지난 주말처럼 끝난 일은 과거형으로 나타내요. went나 had처럼 모양이 달라지는 동사도 있어요.','어제 한 일을 한 문장으로 말해 보세요.','이미 일어난 일인지 앞으로 할 일인지 생각해 보세요.'],
 pastquestion:['이미 있었던 일을 물어요','What did ...?는 과거에 무엇을 했는지 묻고 How was ...?는 과거의 상태나 경험을 물어요.','지난 주말에 무엇을 했는지 서로 물어보세요.','언제 일어난 일에 관한 질문인지 확인해요.'],
 timeDistance:['거리 또는 소요 시간을 말해요','얼마나 시간이 걸리는지 말할 때 minutes 같은 시간 단위를 써요. 걸리는 시간과 시계의 시각은 달라요.','집에서 학교까지 걸리는 시간을 말해 보세요.','시계의 시각인지 걸리는 시간인지 구별해요.'],
 offerfood:['음식이나 음료를 권해요','Would you like ...?는 상대가 무엇을 먹거나 마시고 싶은지 정중하게 권할 때 쓰여요.','다른 음식을 가족에게 권해 보세요.','원하는 것을 부탁하는 건지 상대에게 권하는 건지 생각해요.'],
 future:['앞으로 할 일이나 예정된 일을 말해요','will이나 be going to를 써서 앞으로 할 일이나 예상을 나타낼 수 있어요.','내일 하고 싶은 일을 한 문장으로 말해 보세요.','이미 한 일인지 앞으로 할 일인지 생각해 보세요.'],
 compare:['두 대상을 비교해요','형용사에 -er를 붙이거나 more를 쓰고 than 뒤에 비교할 대상을 나타내요.','두 물건의 길이나 크기를 비교해 보세요.','어떤 두 대상을 무엇으로 비교하는지 생각해 보세요.'],
 advice:['좋은 방법을 조언해요','should는 해야 한다고 권하거나 좋겠다고 조언할 때 사용할 수 있어요.','목이 마른 친구나 기분이 좋지 않은 친구에게 조언해 보세요.','상대에게 어떤 행동을 권하는지 생각해 보세요.'],
 reason:englishFrames106.reason,
 wantlearn:['하고 싶은 일이나 배우고 싶은 방법을 말해요','want to 뒤에 하고 싶은 행동을 넣고 how to 뒤에는 방법을 알고 싶은 행동을 넣어요.','배우고 싶은 다른 활동을 이야기해 보세요.','무엇을 하고 싶은지 또는 어떤 방법을 배우고 싶은지 생각해요.'],
 tell:['내용이나 방법을 알려 달라고 부탁해요','tell me about는 어떤 내용에 관해 말해 달라는 부탁이고, show me how to는 방법을 보여 달라는 부탁이에요.','취미나 알고 싶은 방법을 서로 설명해 보세요.','내용을 묻는지 방법을 묻는지 생각해 보세요.'],
 prefer:['두 선택지 중 더 좋아하는 것을 말해요','Which do you prefer는 어느 것을 더 좋아하는지 물어요. would rather A than B도 B보다 A를 더 원하는 표현이에요.','두 가지 음식이나 이동 방법 중 어느 것을 선호하는지 말해 보세요.','두 선택지 중 어느 것이 더 좋은지 생각해 보세요.'],
 necessary:['필요한 행동을 설명해요','need to 뒤에는 필요한 행동을 나타내는 말의 기본형이 와요.','환경을 보호하기 위해 필요한 행동을 하나 정해 보세요.','꼭 해야 하는 행동인지 생각해 보세요.'],
 purpose:['목적을 나타내요','for 뒤에는 돈이나 물건을 모으는 목적을 나타낼 수 있어요. 계획을 말할 때는 어떤 목표를 위해 하는지 덧붙여요.','용돈을 모으는 다른 목표를 이야기해 보세요.','무엇을 하기 위해 준비하거나 모으는지 생각해 보세요.'],
 method:['목적을 이루는 방법을 설명해요','by 뒤에 -ing 형태를 쓰면 무엇을 해서 방법이나 효과를 이루는지 설명할 수 있어요.','쓰레기를 줄일 수 있는 다른 방법을 말해 보세요.','무엇을 해서 어떤 결과가 생기는지 구별해요.'],
 condition:['조건에 따른 결과를 설명해요','If로 시작하는 부분은 조건이고, 나머지 부분은 그 조건에서 일어날 일을 나타내요.','날씨가 달라지면 무엇을 할지 조건과 결과를 만들어 보세요.','어떤 조건에서 어떤 일이 일어나는지 생각해 보세요.'],
 opinion:['의견과 이유를 설명해요','I think 뒤에 자신의 생각을 말할 수 있어요. agree with는 다른 사람의 의견에 동의한다는 뜻이에요.','가족에게 자신의 생각과 까닭을 이야기해 보세요.','누구의 의견인지와 그 까닭을 생각해 보세요.'],
 superlative:['여러 대상 가운데 가장 뛰어난 것을 말해요','the most 뒤에 특징을 나타내는 말이 나오면 여러 대상 가운데 가장 그렇다는 뜻을 표현할 수 있어요.','여러 책이나 게임 중 가장 좋아하는 것을 말해 보세요.','두 대상 비교인지 여러 대상 중 가장인지 확인해요.'],
 plan:['계획이나 목표를 말해요','plan to 뒤에는 계획하고 있는 행동을 말할 수 있어요.','이번 주에 하고 싶은 계획을 한 가지 말해 보세요.','계획하고 있는 일과 이미 한 일을 구별해 보세요.'],
 indirect:['정중하게 정보를 물어요','Could you tell me 뒤에 알고 싶은 내용을 이어서 정중하게 물을 수 있어요.','이동 시간이나 다른 궁금한 내용을 정중하게 물어보세요.','상대에게 어떤 정보를 알려 달라고 하는지 생각해요.'],
 experience:['지금까지의 경험을 이야기해요','have never와 과거분사 형태를 함께 쓰면 지금까지 한 번도 경험하지 않았음을 나타낼 수 있어요.','아직 해 본 적 없는 활동을 한 가지 떠올려 보세요.','지금까지 해 본 경험인지 한 번도 하지 않았는지 구별해요.'],
 couldnot:['과거에 하지 못한 일을 설명해요','could not 뒤에는 동작을 나타내는 말의 기본형을 놓아 과거에 할 수 없었던 일을 말해요.','어제 끝내지 못한 일이 있는지 말해 보세요.','과거에 할 수 있었는지 하지 못했는지 생각해 보세요.']
};
const legacyPhraseGroups107={
 greeting:'Hello!|Good morning.|Good morning!|Good afternoon.',
 farewell:'Goodbye!|See you later.|See you tomorrow.',
 bedtime:'Good night.|Good night!',
 gratitude:'Thank you.|You are welcome.',
 accept:'Yes, please.|No, thank you.|Sure!',
 feel:'I am happy.|I am tired.|I am thirsty.|I am hungry.|I am cold.|I have a fever.',
 like:'I like cats.|I like blue.|I like apples.|I do not like carrots.|I like spring.',
 instruction:'Sit down.|Stand up.|Come here, please.|Look at me.|Open the door.|Close the window.|Please wait.|Put your book away.|Please turn off the light.',
 identify:'It is a dog.|It is a bird.|What is this?',
 ability:'I can jump.|I can swim.|Yes, I can.',
 handover:'Here you are.',
 possession:'I have a pencil.|I have two sisters.',
 color:'It is red.',
 apology:'I am sorry.',
 offer:'Can I help you?|Can you help me?',
 request:'Water, please.|I want a sandwich.|Can I have some juice?|Could I have the menu, please?|I would like a glass of water.|I would like to order a salad.|Could I get a receipt, please?',
 location:'Where is the bathroom?|Where is my book?|It is under the table.|The library is next to the park.|Where is the restroom?',
 celebrate:'Happy birthday!',
 seeing:'I see a bird.',
 weather:'It is raining.|It is sunny.|It is raining outside.|It will rain.',
 yesdo:'Yes, I do.',
 age:'How old are you?',
 routine:'I go to school at eight.|I brush my teeth every morning.|I usually eat breakfast at seven.|What time do you get up?|The train leaves at nine.',
 borrow:'Can I borrow your pencil?',
 colorquestion:'What color is it?',
 permission:'May I come in?|Can I try this on?',
 propose:'Let us play soccer.|Let us ride our bikes.|Let us meet after school.|Let us compare the prices before we buy it.',
 direction:'Turn left at the corner.|Excuse me, where is the bus stop?|How can I get to the station?|Could you show me the way to the museum?',
 progress:'I am wearing a blue hat.|I am drawing a picture.|I am looking for my shoes.|What are you doing?|I am reading a book.|I am waiting for the bus.',
 howmany:'How many books do you have?',
 invite:'Do you want to play with me?',
 need:'I need a notebook.',
 price:'How much is this?|How much is this bag?',
 transport:'I walk to school.',
 repeat:'Could you say that again, please?|Could you speak a little more slowly, please?|Would you mind repeating that?',
 before:'Before dinner.',
 past:'I went to the museum yesterday.|I forgot my homework.|I had a great time at the museum.',
 pastquestion:'What did you do last weekend?|How was your trip?',
 timeDistance:'It is ten minutes away.|It takes twenty minutes to get there.',
 offerfood:'Would you like some fruit?',
 future:'I am going to visit my grandparents.|I will finish my homework before dinner.',
 compare:'This book is longer than that one.',
 advice:'You should drink some water.|What should we bring to the picnic?|We should make a budget before spending money.|We should check the unit price.',
 reason:'I like spring because it is warm.',
 wantlearn:'I want to learn how to cook.',
 tell:'Please tell me about your hobby.|Please show me how to use it.',
 prefer:'Which do you prefer, tea or milk?|I would rather walk than take the bus.',
 necessary:'We need to protect the forest.|I need to check the timetable.',
 purpose:'I saved some money for a book.|I am saving money for a trip.',
 method:'We can save energy by turning off the lights.|We can reduce waste by reusing bags.',
 condition:'If it rains, we will stay at home.',
 opinion:'I agree with you because that is a good idea.|I think this plan will help our community.|I think we should ask for help.',
 superlative:'This is the most interesting book I have read.',
 plan:'I have a plan to save my pocket money.',
 indirect:'Could you tell me when the next bus leaves?',
 experience:'I have never tried this food before.',
 couldnot:'I could not finish it yesterday.'
};
// A few superficially similar expressions need their own explanation.
const legacyPhraseExact107={
 'How are you?':['기분이나 몸 상태를 묻는 인사','How are you?는 상대가 어떻게 지내는지 물어요. 답에는 기분이나 상태가 자연스러워요.','서로 오늘 기분을 묻고 답해 보세요.','지금 무엇에 관해 묻는 인사인지 생각해 보세요.'],
 'Can you help me?':['상대에게 도움을 부탁해요','Can you help me?는 상대가 나를 도와줄 수 있는지 묻는 표현이에요. 내가 도움을 주겠다고 제안하는 말과는 반대 방향이에요.','무엇을 도와 달라고 부탁할지 하나 더 생각해 보세요.','도움을 부탁하는 사람과 도움을 주는 사람을 구별해요.'],
 'I have a fever.':['몸이 어떤 상태인지 말해요','have a fever는 열이 있다는 뜻이에요. I am hot처럼 덥다는 말과 구별해요.','몸이 좋지 않은 다른 상태를 말해 보세요.','몸이 좋지 않은 상태를 나타내는지 생각해 보세요.'],
 'It is red.':['색깔을 설명해요','It is 뒤에 색 이름이 오면 대상의 색을 알려 주는 말이에요.','다른 색을 가리키며 같은 방식으로 말해 보세요.','대상의 어떤 특징을 말하는지 생각해 보세요.'],
 'I want a sandwich.':['원하는 물건을 이야기해요','I want 뒤에 원하는 물건을 말해요. 주문할 때는 please나 정중한 부탁을 덧붙일 수 있어요.','다른 먹고 싶은 음식을 말해 보세요.','어떤 것을 원하는 상황인지 생각해 보세요.'],
 'Yes, I can.':['할 수 있는지 묻는 질문에 답해요','Can으로 시작하는 질문에는 Yes, I can처럼 질문에 쓰인 말에 맞춰 답해요. 좋아하는지를 묻는 Do 질문의 답과 달라요.','친구와 할 수 있는 활동을 묻고 답해 보세요.','상대가 좋아하는지, 할 수 있는지를 구별해 보세요.']
};
let legacyRows107=null;
function englishLegacyGuide107(q){
 if(!q?.englishId||![16,19,20].includes(q.englishBank))return null;
 if(!legacyRows107){legacyRows107=new Map();for(let g=1;g<=6;g++)for(const row of english90Pool(g))legacyRows107.set(row.id,row)}
 const row=legacyRows107.get(q.englishId);if(!row)return null;
 const dialogue=q.englishBank===20,expected=dialogue||q.englishSkill==='표현 연습'?row.phrase:row.meaning;
 if(q.answer!==expected||q.audio!==(dialogue?row.cue:row.phrase))return null;
 const word=legacyWordExamples107[row.phrase];
 if(word&&/-w\d+$/.test(row.id)){
  const [kind,example,meaning]=word,guide=legacyWordTypes107[kind];
  return [guide[0],guide[1]+' 예를 들어 '+example+'은(는) ‘'+meaning+'’이라는 뜻이에요.',guide[2],guide[3]];
 }
 const exact=legacyPhraseExact107[row.phrase];if(exact)return exact;
 const key=englishKey77(row.phrase);
 for(const [kind,phrases] of Object.entries(legacyPhraseGroups107))if(phrases.split('|').some(p=>englishKey77(p)===key))return legacyPhraseTypes107[kind]||null;
 return null;
}

// Teach reading the actual quantities before explaining the operation.
function mathStoryRead110(q){
 const m=q?.story17;if(!validStory17(m)||!mathStoryWorked105(q))return '';
 const names=story17Labels[m.type],units=story17Units[m.type];
 return '주어진 것: '+m.nums.map((n,i)=>names[i]+' '+n.toLocaleString('ko-KR')+units[i]).join(' · ')+'\n구할 것: '+names[names.length-1]+' ('+units[units.length-1]+')';
}

Object.assign(mathPrinciples,{
 commonMultiple124:['두 규칙이 다시 만나는 시점','각 규칙의 배수를 찾아요. 처음 두 규칙이 만나는 수는 가장 작은 공배수예요.','두 간격으로 모두 나누어떨어지는 수를 찾아 확인해요.','4분마다, 6분마다: 4, 8, 12… / 6, 12… → 12분','12','왜 공배수가 두 규칙에 각각 맞아야 하나요?'],
 roundDown124:['정해진 자리 아래를 버리기','버림은 기준 자리보다 작은 자리의 수를 없애고 윗자리는 그대로 보존하는 방법이에요.','버림과 반올림을 구별하고 기준 자리 아래만 없애요.','백 자리까지 버림: 287 → 200','200','반올림과 버림은 어떻게 다른가요?']
});
Object.assign(mathConceptBank,{
 commonMultiple124:[['두 규칙이 처음 다시 동시에 이루어질 때 필요한 것은?','두 간격의 최소공배수','두 간격의 최대공약수','공배수는 두 간격으로 모두 나누어떨어져요.']],
 roundDown124:[['백의 자리까지 버림할 때 없애는 부분은?','십의 자리와 일의 자리','백의 자리와 천의 자리','기준 자리 아래만 0으로 바꾸어요.']]
});
