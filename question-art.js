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
