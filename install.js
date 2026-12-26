// Browser controls the actual installation; never clear data or force consent.
(() => {
  const btn=document.getElementById('install-app');
  const status=document.getElementById('install-status');
  if(!btn||!status)return;
  const mode=window.matchMedia('(display-mode: standalone)');
  let pending=null,installedThisPage=false,busy=false;
  function installed(){return mode.matches||navigator.standalone===true||installedThisPage}
  function render(){
    btn.hidden=installed();
    btn.disabled=busy;
    if(installed()){status.hidden=false;status.textContent='앱 모드로 설치했어요.'}
  }
  function message(text){status.hidden=false;status.textContent=text}
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();
    pending=event;
    if(!installed()){message('이 기기에 배움탐험을 설치할 수 있어요.');render()}
  });
  window.addEventListener('appinstalled',()=>{
    installedThisPage=true;pending=null;busy=false;render();
  });
  mode.addEventListener?.('change',render);
  btn.addEventListener('click',async()=>{
    if(installed()||busy)return;
    if(!pending){
      message('Android: Chrome의 ⋮ 메뉴 → 앱 설치(또는 홈 화면에 추가). PC: 주소창 설치 아이콘 또는 브라우저 메뉴. iPhone/iPad: Safari 공유 → 홈 화면에 추가. 현재 브라우저에서 설치 메뉴가 없다면 Chrome에서 이 주소를 열어 주세요.');
      return;
    }
    const event=pending;pending=null;busy=true;render();
    try{
      await event.prompt();
      const choice=await event.userChoice;
      if(choice?.outcome==='accepted')message('설치를 승인했어요. 브라우저가 설치를 마칠 때까지 잠시 기다려 주세요.');
      else message('설치를 취소했어요. 나중에 브라우저 메뉴에서 설치할 수 있습니다.');
    }catch{message('설치 창을 열 수 없어요. Chrome의 ⋮ 메뉴에서 앱 설치를 선택해 주세요.')}
    finally{busy=false;render()}
  });
  render();
})();
