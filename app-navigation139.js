// Same-document back guard. No synthetic learner records are created by the
// navigation layer, and parent authentication is never reconstructed from history.
const appBackState139='kids-learning-guard139';
let appBackEnabled139=false,appBackLeaving139=false,appBackHadPrior139=false,appBackBusy139=false,appExitBackPending139=false;
function appNavNotice139(message){
 const el=$('app-nav-notice139');if(el){el.hidden=false;el.textContent=message}
}
function appNavCanLeave139(){
 if(archiveBootPending||document.querySelector?.('main')?.inert||saveFailed){appNavNotice139('저장이 끝난 뒤 이동해 주세요.');return false}
 if(typeof pronunciation108!=='undefined'&&pronunciation108){
  if(['pending','recording','stopping'].includes(pronunciation108.phase)){pronunciationStatus108('녹음을 먼저 끝내 주세요.');appNavNotice139('녹음을 먼저 끝내 주세요.');return false}
  if(pronunciation108.url&&!confirm('지금 녹음한 목소리는 화면에서 나가면 삭제돼요. 이동할까요?'))return false
 }
 if(!flushDrafts79()){appNavNotice139('임시 입력이 저장되지 않았어요. 저장한 뒤 이동해 주세요.');return false}
 return true
}
function appHome139(){
 if(!appNavCanLeave139())return false;
 if(parentMode){exitParent();return true}
 return navigate(todayLearning)
}
function appBackRoute139(){
 const modal=document.querySelector?.('#app dialog[open]');
 if(modal){modal.close();return true}
 if(!appNavCanLeave139())return false;
 const panel=activeStudyPanel(),section=document.querySelector?.('#app>section'),selected=document.querySelector?.('nav button[aria-current="page"]')?.id;
 if(typeof gateVisible!=='undefined'&&gateVisible)
  return parentMode?navigate(settings):navigate(todayLearning);
 if(parentMode){
  if(section?.classList.contains('parent-diary142'))return navigate(parentDashboard);
  if(selected!=='parent-report-nav')return navigate(parentDashboard);
  exitParent();return true
 }
 if(panel){pauseStudy();return true}
 if(section?.classList.contains('child-diary142'))return navigate(todayLearning);
 if(selected==='child-unit'&&section?.classList.contains('word-guide110'))return navigate(unitOverview);
 if(selected==='child-game'&&!section?.classList.contains('shared-playground128'))return navigate(gameHub);
 if(selected!=='child-home'||date!==today())return navigate(todayLearning);
 // The diagnostic offer and daily home are roots, not a new history entry.
 const note=$('app-nav-notice139');if(note){note.hidden=false;note.textContent='홈이에요. 앱을 나가려면 종료 버튼을 눌러 주세요.';note.scrollIntoView?.({block:'nearest'})}
 return true
}
function appBackArm139(force=false){
 if(!appBackEnabled139||appBackLeaving139)return;
 try{
  if(force||history.state?.[appBackState139]!=='guard'){
   history.replaceState({...history.state,[appBackState139]:'base',kidsBackPrior139:appBackHadPrior139},'');
   history.pushState({...history.state,[appBackState139]:'guard',kidsBackPrior139:appBackHadPrior139},'');
  }
 }catch{appBackEnabled139=false}
}
function appBackPop139(){
 if(!appBackEnabled139)return;
 if(appBackLeaving139){if(appExitBackPending139&&history.state?.[appBackState139]==='base'){appExitBackPending139=false;try{history.back()}catch{}}return}
 appBackArm139(true);
 if(appBackBusy139)return; appBackBusy139=true;
 try{appBackRoute139()}finally{appBackBusy139=false}
}
function appExit139(){
 if(appBackLeaving139||!appNavCanLeave139())return false;
 if(!confirm('배움탐험을 종료할까요? 저장된 학습 기록은 유지돼요.'))return false;
 invalidateParentGate();parentMode=false;stopVoice();draftReset();practiceSession=null;current=null;renderRole();
 appBackLeaving139=true;
 const wasGuard=history.state?.[appBackState139]==='guard';appExitBackPending139=wasGuard&&appBackHadPrior139;
 const panel=$('app');panel.innerHTML='<section class="app-exit-screen139"><h2>오늘도 수고했어요!</h2><p>학습 기록을 저장했습니다. 기기에서 앱을 닫아 주세요.</p><button type="button" onclick="appRestart139()">다시 탐험하기</button></section>';
 const main=document.querySelector('main');main?.classList.remove('study-focus-on');studyMenuTop();
 // Browsers may refuse window.close for a user-opened tab or installed PWA.
 // In that case release our own guard and offer a clear exit screen.
 try{window.close()}catch{}
 try{if(wasGuard)history.back()}catch{}
 return true
}
function appRestart139(){
 appBackLeaving139=false;appExitBackPending139=false;appBackArm139();return navigate(todayLearning)
}
(function(){
 if(typeof window==='undefined'||typeof history==='undefined'||typeof history.pushState!=='function'||typeof window.addEventListener!=='function')return;
 const mobile=window.matchMedia?.('(pointer: coarse)').matches||window.matchMedia?.('(display-mode: standalone)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent||'');
 if(!mobile)return;
 appBackHadPrior139=typeof history.state?.kidsBackPrior139==='boolean'?history.state.kidsBackPrior139:history.length>1;
 appBackEnabled139=true;appBackArm139();window.addEventListener('popstate',appBackPop139);
 // Install on first interaction as well, without adding repeated history rows.
 window.addEventListener('pointerdown',()=>appBackArm139(),{once:true});
 window.addEventListener('keydown',()=>appBackArm139(),{once:true})
})();
