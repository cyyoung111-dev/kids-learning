// All entries are child-entered KRW educational records, not transactions with a bank.
// Savings are transfers from spendable cash, never counted as another expense.
const allowanceTypes=['income','expense','save','withdraw'];
const allowanceNames={income:'받은 돈',expense:'쓴 돈',save:'저축',withdraw:'저축에서 꺼냄'};
function allowanceTotals(book){
 let cash=0,savings=0,income=0,expense=0;
 for(const e of book.entries){
  if(e.type==='income'){cash+=e.amount;income+=e.amount}
  else if(e.type==='expense'){cash-=e.amount;expense+=e.amount}
  else if(e.type==='save'){cash-=e.amount;savings+=e.amount}
  else if(e.type==='withdraw'){savings-=e.amount;cash+=e.amount}
  if([cash,savings,income,expense].some(n=>!Number.isSafeInteger(n)||n<0))return null;
 }
 return {cash,savings,income,expense};
}
function validAllowanceEntryId81(id){return typeof id==='string'&&/^a-[a-z0-9-]{12,80}$/.test(id)}
function newAllowanceEntryId81(){return 'a-'+(typeof crypto!=='undefined'&&typeof crypto.randomUUID==='function'?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2))}
function validAllowance(book){
 if(!(!!book&&Array.isArray(book.entries)&&book.entries.length<=3000&&Number.isSafeInteger(book.goal)&&book.goal>=0&&book.goal<=100000000&&book.entries.every(e=>e&&allowanceTypes.includes(e.type)&&Number.isSafeInteger(e.amount)&&e.amount>0&&e.amount<=100000000&&typeof e.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(e.day)&&typeof e.note==='string'&&e.note.length<=60&&(e.entryId===undefined||validAllowanceEntryId81(e.entryId)))&&!!allowanceTotals(book)))return false;
 const ids=book.entries.filter(e=>e.entryId!==undefined).map(e=>e.entryId);return new Set(ids).size===ids.length
}
function allowanceConsumed81(){const id=$('allowance-entry-id')?.value;return validAllowanceEntryId81(id)&&(state.allowance?.entries||[]).some(e=>e.entryId===id)}
function allowanceCleanupStatus81(){
 const consumed=allowanceConsumed81();for(const id of ['allowance-type','allowance-amount','allowance-note','allowance-add'])if($(id))$(id).disabled=consumed;
 if($('allowance-cleanup'))$('allowance-cleanup').hidden=!consumed;
 if(consumed)$('allowance-feedback').textContent='이 입력은 이미 기록했어요. 임시 입력 정리를 마치면 새 기록을 추가할 수 있어요.';
 return consumed
}
function retryAllowanceDraft81(){
 if(!allowanceConsumed81()||holdLearning())return false;
 if(!draftClear('allowance-entry')){$('allowance-feedback').textContent='기록은 이미 저장됐어요. 임시 입력 정리를 다시 시도해 주세요.';return false}
 allowanceScreen();$('allowance-feedback').textContent='이전 기록을 중복 없이 정리했어요. 새 기록을 입력할 수 있어요.';return true
}
function emptyAllowance(){return {entries:[],goal:0}}
function allowanceAdd(book,e){const next={...book,entries:[...book.entries,e]};return validAllowance(next)?next:null}
function allowanceSetGoal(book,goal){const next={...book,goal};return validAllowance(next)?next:null}
function moneyText(n){return n.toLocaleString('ko-KR')+'원'}
function allowanceScreen(){
 markMainMenu("child-allowance");current=null;const book=state.allowance||emptyAllowance(),t=allowanceTotals(book);
 $('app').innerHTML='<section><h2>나의 용돈기입장</h2><p class="muted">실제 돈을 옮기지 않아요. 직접 기록하는 경제 학습장입니다.</p><p id="allowance-summary" aria-live="polite"></p><button type="button" onclick="navigate(allowanceLearningScreen)">💰 돈의 원리 탐험</button><label>기록 종류 <select id="allowance-type"><option value="income">받은 돈</option><option value="expense">쓴 돈</option><option value="save">저축</option><option value="withdraw">저축에서 꺼냄</option></select></label><label>금액(원) <input id="allowance-amount" type="number" min="1" max="100000000" step="1" inputmode="numeric"></label><label>메모 <input id="allowance-note" maxlength="60" placeholder="간식, 심부름 등"></label><input type="hidden" id="allowance-entry-id"><button id="allowance-add" onclick="saveAllowance()">기록 추가</button><button id="allowance-cleanup" type="button" hidden onclick="retryAllowanceDraft81()">임시 입력 정리 다시 시도</button><p id="allowance-feedback" aria-live="polite"></p><h3>저축 목표</h3><label>목표 금액(원) <input id="allowance-goal" type="number" min="0" max="100000000" step="1" inputmode="numeric"></label><button onclick="saveAllowanceGoal()">목표 저장</button><p id="allowance-progress"></p><h3>최근 기록</h3><p id="allowance-history" style="white-space:pre-line"></p><button onclick="undoAllowance()">마지막 기록 취소</button></section>';
 $('allowance-summary').textContent='쓸 수 있는 돈 '+moneyText(t.cash)+' · 저축한 돈 '+moneyText(t.savings)+' · 전체 받은 돈 '+moneyText(t.income)+' · 전체 쓴 돈 '+moneyText(t.expense);
 $('allowance-goal').value=String(book.goal);
 $('allowance-progress').textContent=book.goal?'목표 '+moneyText(book.goal)+' / 모은 돈 '+moneyText(t.savings)+(t.savings>=book.goal?' · 목표 달성!':' · 남은 목표 '+moneyText(book.goal-t.savings)):'먼저 모으고 싶은 금액을 정해 보세요.';
 $('allowance-history').textContent=book.entries.length?book.entries.slice(-15).reverse().map(e=>e.day+' · '+allowanceNames[e.type]+' '+moneyText(e.amount)+(e.note?' · '+e.note:'')).join('\n'):'아직 기록이 없어요.';
 $('allowance-entry-id').value=newAllowanceEntryId81();draftBind({key:'allowance-entry',ids:['allowance-type','allowance-amount','allowance-note','allowance-entry-id']},{key:'allowance-goal',ids:['allowance-goal']});allowanceCleanupStatus81();
}
function updateAllowance(next,success,group){
 if(!next){$('allowance-feedback').textContent='금액이나 잔액을 확인하세요. 잔액보다 많이 쓰거나 저축할 수 없어요.';return false}
 const previous=state.allowance;state.allowance=next;
 if(!save(true)){if(previous===undefined)delete state.allowance;else state.allowance=previous;$('allowance-feedback').textContent=studySaveRetrySafe()?'저장 실패 · 기존 기록과 입력은 유지했어요. 다시 시도해 주세요.':'저장 상태가 달라졌어요. 현재 입력을 보존하고 부모 설정에서 백업하세요.';return false}
 const cleared=group?draftClear(group):true;allowanceScreen();$('allowance-feedback').textContent=cleared?success:'기록은 저장했지만 임시 입력 정리 실패 · '+(group==='allowance-entry'?'정리 버튼을 눌러 주세요.':'목표 입력을 다시 확인해 주세요.');return true;
}
function saveAllowance(){
 if(holdLearning())return;
 if(allowanceConsumed81())return retryAllowanceDraft81();
 const raw=$('allowance-amount').value;
 if(!/^\d+$/.test(raw)){ $('allowance-feedback').textContent='원 단위 양의 정수를 입력하세요.';return }
 const idField=$('allowance-entry-id');if(!validAllowanceEntryId81(idField.value))idField.value=newAllowanceEntryId81();
 const entry={type:$('allowance-type').value,amount:Number(raw),note:$('allowance-note').value.trim(),day:today(),entryId:idField.value};
 const next=allowanceAdd(state.allowance||emptyAllowance(),entry);if(!next)return updateAllowance(null,'','allowance-entry');
 // Durable id must exist in the input before the corresponding ledger append.
 if(draftSaveId('allowance-entry-id')!==true){$('allowance-feedback').textContent='임시 입력 저장 실패 · 기록을 추가하지 않았어요. 다시 시도해 주세요.';return false}
 
 return updateAllowance(next,'기록을 저장했어요.','allowance-entry');
}
function saveAllowanceGoal(){
 if(holdLearning())return;
 const raw=$('allowance-goal').value;
 if(!/^\d+$/.test(raw)){ $('allowance-feedback').textContent='목표 금액을 숫자로 입력하세요.';return }
 return updateAllowance(allowanceSetGoal(state.allowance||emptyAllowance(),Number(raw)),'저축 목표를 저장했어요.','allowance-goal');
}
function undoAllowance(){
 if(holdLearning())return;if(allowanceConsumed81()){$('allowance-feedback').textContent='먼저 저장된 임시 입력을 정리해 주세요.';return false}
 const b=state.allowance||emptyAllowance();
 if(!b.entries.length){$('allowance-feedback').textContent='취소할 기록이 없어요.';return}
 if(!confirm('마지막 기록 하나를 취소할까요?'))return;
 return updateAllowance({...b,entries:b.entries.slice(0,-1)},'마지막 기록을 취소했어요.');
}

// Read-only economic learning. No ledger, academic score, XP or virtual coin
// is changed by simulations; only the existing per-child draft stores inputs.
function allowancePeriodSummary(book,end,days=7){
 const start=periodStart(end,days),totals={income:0,expense:0,save:0,withdraw:0,count:0};
 for(const e of book.entries)if(e.day>=start&&e.day<=end){totals[e.type]+=e.amount;totals.count++}
 return {...totals,start,end,assetChange:totals.income-totals.expense,netSaved:totals.save-totals.withdraw}
}
function allowanceSavingPlan(book,weekly){
 if(!validAllowance(book)||!Number.isSafeInteger(weekly)||weekly<=0||weekly>100000000)return null;
 const savings=allowanceTotals(book).savings;
 if(!book.goal)return {status:'no-goal'};
 const remaining=Math.max(0,book.goal-savings);
 if(!remaining)return {status:'reached',remaining:0,weeks:0,last:0};
 const weeks=Math.ceil(remaining/weekly),last=remaining-(weeks-1)*weekly;
 return {status:'planned',remaining,weeks,last,weekly}
}
const allowanceEducationSources={
 planning:'https://www.consumerfinance.gov/consumer-tools/money-as-you-grow/school-age-children-preteens/explore-saving/',
 decision:'https://www.consumerfinance.gov/consumer-tools/educator-tools/youth-financial-education/learn/financial-knowledge-decision-making-skills/',
 stock:'https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks',
 bond:'https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds',
 realestate:'https://www.law.go.kr/LSW/lsSideInfoP.do?docCls=jo&joBrNo=00&joNo=0099&lsiSeq=284415&urlMode=lsScJoRltInfoR',
 risk:'https://www.investor.gov/introduction-investing/investing-basics/what-risk'
};
// Scenarios are invented for practice, not claims about current prices or rates.
const allowanceLessons=[
 {id:'transfer',icon:'🐷',title:'저축은 돈을 옮기는 것',level:1,source:'planning',q:'지갑에 5,000원, 저금통에 0원이 있어요. 지갑에서 저금통으로 2,000원을 옮기면 두 곳의 돈을 합쳐 얼마인가요?',opts:['3,000원','5,000원','7,000원'],answer:1,ex:'지갑 3,000원 + 저금통 2,000원 = 5,000원. 저축은 내 돈의 보관 장소를 바꾼 것이므로 지출이 아니에요.'},
 {id:'budget',icon:'🧺',title:'예산 안에서 선택하기',level:1,source:'decision',q:'5,000원이 있어요. 준비물 2,000원은 오늘 꼭 사고, 1,000원은 저축하기로 했어요. 나머지로 간식을 사려면 얼마까지 쓸 수 있나요?',opts:['2,000원','3,000원','4,000원'],answer:0,ex:'먼저 필요한 돈을 떼어 놓아요. 5,000 − 2,000 − 1,000 = 2,000원. 준비물과 저축 약속을 지키면서 남은 돈을 사용할 수 있어요.'},
 {id:'priority',icon:'🎒',title:'필요한 것과 원하는 것',level:1,source:'decision',q:'내일 수업에 꼭 필요한 공책이 없어요. 가진 2,000원으로 공책 또는 이미 많이 가진 스티커 중 하나만 살 수 있어요. 어떤 선택이 상황에 알맞나요?',opts:['스티커부터 사기','공책과 스티커를 모두 사기','수업에 필요한 공책 사기'],answer:2,ex:'이 상황에서는 내일 수업에 필요한 공책이 먼저예요. 원하는 물건을 사는 것이 나쁜 것은 아니지만 필요한 때와 가지고 있는 돈을 함께 생각해요.'},
 {id:'compare',icon:'🍎',title:'같은 양의 가격 비교',level:1,source:'decision',q:'크기와 품질이 같은 사과예요. A 가게는 2개 2,000원, B 가게는 3개 2,700원이에요. 한 개 가격이 더 싼 곳은 어디인가요?',opts:['A 가게','B 가게','두 가게가 같아요'],answer:1,ex:'A는 2,000 ÷ 2 = 1,000원, B는 2,700 ÷ 3 = 900원. 같은 양으로 비교해요. 많이 사는 것이 항상 좋은 것은 아니고 실제 필요한 양도 생각해요.'},
 {id:'goal',icon:'🎯',title:'목표를 작은 단계로',level:1,source:'planning',q:'9,000원짜리 책을 사려고 2,000원을 모았어요. 매주 2,000원씩 계속 모으면 몇 주 후 목표에 닿나요? 이자는 없다고 가정해요.',opts:['3주','4주','5주'],answer:1,ex:'남은 돈은 9,000 − 2,000 = 7,000원. 3주에 6,000원을 더 모으면 1,000원 부족해요. 4주째에 목표에 닿아요.'},
 {id:'opportunity',icon:'⚖️',title:'선택에는 다른 기회가 있어요',level:2,source:'decision',q:'3,000원으로 읽고 싶은 책 한 권이나 하고 싶은 만들기 재료 한 세트 중 하나만 살 수 있어요. 책을 사기로 하면 이번에 포기하는 기회는 무엇인가요?',opts:['만들기 재료를 사는 기회','책을 읽는 기회','돈을 두 배로 만드는 기회'],answer:0,ex:'한 가지를 선택하면 다른 선택을 할 기회가 줄어들어요. 이 경우 포기한 대안은 만들기 재료예요. 어느 쪽이 더 좋은지는 자신의 목적에 따라 달라져요.'},
 {id:'interest',icon:'🏦',title:'이자는 무엇일까요?',level:2,source:'planning',q:'가상의 저축 계좌에 10,000원을 넣었어요. 약속한 기간 뒤 이자 500원을 받고 수수료와 세금은 없다고 가정하면 합계는 얼마인가요?',opts:['9,500원','10,000원','10,500원'],answer:2,ex:'원래 돈 10,000원 + 이자 500원 = 10,500원. 이자는 돈을 맡기거나 빌릴 때 정해진 조건에 따라 더해지는 돈이에요. 실제 이율과 조건은 서로 달라요.'},
 {id:'stock',icon:'🏭',title:'주식은 회사의 일부',level:3,source:'stock',q:'가상의 회사 주식 한 주를 가진다는 것은 무엇을 뜻할까요?',opts:['회사에 돈을 빌려줬다는 뜻만 있어요','회사의 일부를 소유한다는 뜻이에요','가격이 항상 오른다는 약속이에요'],answer:1,ex:'주식은 회사에 대한 작은 소유 지분이에요. 회사가 잘되어도 주가가 항상 오르는 것은 아니고, 가격이 내려 손해를 볼 수도 있어요.'},
 {id:'bond',icon:'📄',title:'채권은 돈을 빌려주는 약속',level:3,source:'bond',q:'회사나 정부가 발행한 채권을 사는 사람은 어떤 역할인가요?',opts:['돈을 빌려주는 사람','회사의 주인이 되는 사람','손해가 절대 없는 사람'],answer:0,ex:'채권은 발행자에게 돈을 빌려주고 정해진 조건에 따라 돌려받기로 하는 약속이에요. 발행자가 갚지 못하거나 중간에 팔 때 손실이 생길 수 있어요.'},
 {id:'realestate',icon:'🏡',title:'부동산도 하나의 자산',level:3,source:'realestate',q:'아래 중 땅이나 건물처럼 부동산에 해당하는 것은 무엇인가요?',opts:['회사 주식 한 주','빌려준 돈을 나타내는 채권','토지와 그 위의 건물'],answer:2,ex:'땅과 건물은 부동산에 해당해요. 가격이 변할 수 있고 보유·관리 비용이 들며 필요할 때 바로 팔지 못할 수도 있어요.'},
 {id:'risk',icon:'🛟',title:'수익만큼 위험도 이해하기',level:3,source:'risk',q:'어떤 사람이 가상의 투자에서 무조건 수익이 난다고 말해요. 가장 알맞은 생각은 무엇인가요?',opts:['손실 가능성과 조건도 확인해요','무조건 믿고 모든 돈을 써요','수익이 보장되므로 비교할 필요 없어요'],answer:0,ex:'투자에는 불확실성과 손실 가능성이 있어요. 이해하지 못한 상품에 실제 돈을 넣지 말고 부모님과 위험·비용·목적부터 확인해요.'}
];
function allowanceLessonFeedback(id,choice){
 const l=allowanceLessons.find(x=>x.id===id);if(!l||!Number.isInteger(choice)||choice<0||choice>=l.opts.length)return null;
 return {ok:choice===l.answer,ex:l.ex}
}
function allowanceLearningScreen(){
 if(parentMode||preschoolActive())return;markMainMenu("child-allowance");
 if(saveFailed||storageBlocked||archiveBootPending){$('app').innerHTML='<section><h2>돈의 원리 탐험</h2><p>저장 기록 확인이 필요해요. 부모 설정에서 백업을 확인해 주세요.</p><button onclick="navigate(allowanceScreen)">← 용돈기입장</button></section>';return}
 current=null;activeAllowanceLesson=null;const book=state.allowance||emptyAllowance(),t=allowanceTotals(book),week=allowancePeriodSummary(book,today());
 const esc=learningEscape;
 const value=(n)=>moneyText(n),signed=n=>(n>0?'+':'')+value(n);
 $('app').innerHTML='<section class="money-learning"><button onclick="navigate(allowanceScreen)">← 용돈기입장</button><h2>💰 돈의 원리 탐험</h2><p class="muted">내 기록을 읽고 생각해요. 모의 문제와 계산은 실제 용돈이나 학습 점수, 별·코인을 바꾸지 않아요.</p><h3>① 내 돈의 흐름</h3><p class="muted">최근 7일 · '+esc(week.start)+' ~ '+esc(week.end)+' · '+week.count+'건</p><div class="money-flow-grid"><article><small>받은 돈</small><strong>'+value(week.income)+'</strong></article><article><small>쓴 돈</small><strong>'+value(week.expense)+'</strong></article><article><small>저축으로 이동</small><strong>'+value(week.save)+'</strong></article><article><small>저축에서 꺼냄</small><strong>'+value(week.withdraw)+'</strong></article></div><p class="money-equation">재산 변화 = 받은 돈 − 쓴 돈<br><strong>'+value(week.income)+' − '+value(week.expense)+' = '+signed(week.assetChange)+'</strong></p><p>저축통 순변화: '+signed(week.netSaved)+' (저축 − 꺼낸 돈). 저축은 지출이 아니에요.</p><div class="money-balance"><strong>현재 기록상 내 돈 합계</strong><p>지갑 '+value(t.cash)+' + 저축통 '+value(t.savings)+' = <b>'+value(t.cash+t.savings)+'</b></p></div><h3>② 저축 목표 계획하기</h3><p>목표 '+value(book.goal)+' · 현재 모은 돈 '+value(t.savings)+'</p><label>매주 모아 보고 싶은 금액 (원)<input id="allowance-weekly-plan" type="number" inputmode="numeric" min="1" max="100000000" step="1" value="1000"></label><button id="allowance-calculate" onclick="calculateAllowancePlan()">몇 주 걸릴지 알아보기</button><p id="allowance-plan-result" aria-live="polite" class="money-equation">매주 모을 돈을 정해 계산해 보세요.</p><p class="muted">앞으로 매주 같은 금액을 저축한다고 가정한 계산이에요. 실제 저축이나 자동 이체가 아니에요.</p><h3>③ 직접 생각해 보기</h3><p>상황을 읽고 답을 고른 뒤 왜 그런지 확인해요.</p><div class="money-lesson-grid">'+allowanceLessons.filter(l=>l.level<=2).map(moneyLessonButton).join('')+'</div><details class="money-advanced"><summary>🏡 부모님과 함께 자산 알아보기 (심화)</summary><p class="muted">실제 투자·매매 없이 주식, 채권, 부동산의 뜻과 위험을 배워요.</p><div class="money-lesson-grid">'+allowanceLessons.filter(l=>l.level===3).map(moneyLessonButton).join('')+'</div></details><div id="allowance-lesson" aria-live="polite"></div></section>';
 draftBind({key:'allowance-plan',ids:['allowance-weekly-plan']});
}
function moneyLessonButton(l){return '<button type="button" class="money-lesson-button" onclick="openAllowanceLesson(\''+l.id+'\')">'+l.icon+' '+l.title+'</button>'}
function calculateAllowancePlan(){
 const raw=$('allowance-weekly-plan')?.value,el=$('allowance-plan-result');if(!el||parentMode||preschoolActive())return;
 const result=/^\d+$/.test(raw||'')?allowanceSavingPlan(state.allowance||emptyAllowance(),Number(raw)):null;
 if(!result)el.textContent='1원 이상 1억 원 이하의 정수 금액을 입력해 주세요.';
 else if(result.status==='no-goal')el.textContent='용돈기입장에서 저축 목표를 먼저 정해 보세요.';
 else if(result.status==='reached')el.textContent='이미 목표에 도달했어요! 다른 목표를 정할 수 있어요.';
 else el.textContent='남은 목표 '+moneyText(result.remaining)+' = '+(result.weeks-1)+'주 × '+moneyText(result.weekly)+' + 마지막 주 '+moneyText(result.last)+'\n총 '+result.weeks.toLocaleString('ko-KR')+'주가 필요해요.';
}
let activeAllowanceLesson=null;
function openAllowanceLesson(id){
 const l=allowanceLessons.find(x=>x.id===id),el=$('allowance-lesson');if(!l||!el||parentMode||preschoolActive())return;
 stopSpeechPlayback();activeAllowanceLesson=id;const esc=learningEscape;
 el.innerHTML='<article class="money-lesson-card"><h3>'+l.icon+' '+esc(l.title)+'</h3><p id="allowance-lesson-question">'+esc(l.q)+'</p><button type="button" onclick="speakAllowanceLesson()">🔊 문제 듣기</button><div class="money-lesson-options">'+l.opts.map((v,i)=>'<button type="button" onclick="checkAllowanceLesson('+i+')"><span aria-hidden="true">'+['①','②','③'][i]+'</span> '+esc(v)+'</button>').join('')+'</div><p id="allowance-lesson-feedback" aria-live="polite"></p><p class="muted">모의 상황 · <a href="'+allowanceEducationSources[l.source]+'" target="_blank" rel="noopener noreferrer">개념 근거</a></p></article>';
 if(typeof el.scrollIntoView==='function')el.scrollIntoView({block:'nearest',behavior:'auto'});
}
function speakAllowanceLesson(){const l=allowanceLessons.find(x=>x.id===activeAllowanceLesson);if(l&&$('allowance-lesson-question'))return speak(l.q)}
function checkAllowanceLesson(choice){
 const el=$('allowance-lesson-feedback'),result=allowanceLessonFeedback(activeAllowanceLesson,choice);if(!el||!result||parentMode||preschoolActive())return;
 el.textContent=(result.ok?'잘 생각했어요! ':'다시 생각해 볼까요? ')+result.ex;
}
