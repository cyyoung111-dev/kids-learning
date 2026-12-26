// Real educational photographs where appropriate; numeric diagrams are original.
const photoArt={
 hwaseong:['hwaseong','수원 화성 성벽','Andrew Rutherford · 퍼블릭 도메인','Suwon,_Hwaseong_Fortress.jpg'],
 kimjang:['kimjang','김치를 담그는 모습','USAG-Humphreys · CC BY 2.0','Kimchi_making.jpg'],
 water:['water','유리 표면의 물방울','Dreamora96x · CC BY 4.0','Condensation_droplets_on_glass_surface.jpg'],
 'legacy-fact-0':['moon','아폴로 11호에서 본 달','NASA · 퍼블릭 도메인','AS11-44-6667_-_Full_Moon_Photographed_From_Apollo_11_Spacecraft.jpg'],
 'legacy-fact-1':['earth','아폴로 17호에서 본 지구','NASA · 퍼블릭 도메인','The_Blue_Marble,_AS17-148-22726.jpg'],
 'legacy-fact-2':['hunminjeongeum','훈민정음 해례본 복제본','조선 원저작 · 퍼블릭 도메인','Hunminjeongeum_Haerye_06.jpg']
};
const artThemes={
 water:['💧','☁️','물과 날씨'],hands:['🧼','🫧','건강 생활'],hwaseong:['🏯','🧱','우리 역사'],kimjang:['🥬','🥣','생활 문화'],
 reuse:['🛍️','🌿','환경 보호'],eclipse:['🌙','✨','우주 탐험'],artemis:['🪐','🌌','우주 탐사'],budget:['👛','🛍️','생활 경제'],
 stock:['🏢','📚','자산 공부'],bond:['🏦','📒','자산 공부'],property:['🏘️','🌳','자산 공부'],risk:['🧭','📘','경제 탐험'],diversify:['🧩','📚','경제 탐험'],
 'legacy-fact-0':['🌙','⭐','우주 탐험'],'legacy-fact-1':['🌍','⭐','우주 탐험'],'legacy-fact-2':['📜','🖌️','우리 역사']
};
function questionArt(q,s){
 if(s==='문해력'&&Object.hasOwn(photoArt,q.contentId)){const [file,title,credit,url]=photoArt[q.contentId];return '<figure class="photo-art question-art"><img src="assets/'+file+'.webp" alt="'+title+'"><figcaption>'+title+' · <a href="https://commons.wikimedia.org/wiki/File:'+url+'" target="_blank" rel="noopener noreferrer">'+credit+'</a></figcaption></figure>'}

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
