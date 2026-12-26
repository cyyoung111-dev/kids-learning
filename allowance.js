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
function validAllowance(book){
 return !!book&&Array.isArray(book.entries)&&book.entries.length<=3000&&Number.isSafeInteger(book.goal)&&book.goal>=0&&book.goal<=100000000&&book.entries.every(e=>e&&allowanceTypes.includes(e.type)&&Number.isSafeInteger(e.amount)&&e.amount>0&&e.amount<=100000000&&typeof e.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(e.day)&&typeof e.note==='string'&&e.note.length<=60)&&!!allowanceTotals(book);
}
function emptyAllowance(){return {entries:[],goal:0}}
function allowanceAdd(book,e){const next={...book,entries:[...book.entries,e]};return validAllowance(next)?next:null}
function allowanceSetGoal(book,goal){const next={...book,goal};return validAllowance(next)?next:null}
function moneyText(n){return n.toLocaleString('ko-KR')+'원'}
function allowanceScreen(){
 current=null;const book=state.allowance||emptyAllowance(),t=allowanceTotals(book);
 $('app').innerHTML='<section><h2>나의 용돈기입장</h2><p class="muted">실제 돈을 옮기지 않아요. 직접 기록하는 경제 학습장입니다.</p><p id="allowance-summary" aria-live="polite"></p><label>기록 종류 <select id="allowance-type"><option value="income">받은 돈</option><option value="expense">쓴 돈</option><option value="save">저축</option><option value="withdraw">저축에서 꺼냄</option></select></label><label>금액(원) <input id="allowance-amount" type="number" min="1" max="100000000" step="1" inputmode="numeric"></label><label>메모 <input id="allowance-note" maxlength="60" placeholder="간식, 심부름 등"></label><button onclick="saveAllowance()">기록 추가</button><p id="allowance-feedback" aria-live="polite"></p><h3>저축 목표</h3><label>목표 금액(원) <input id="allowance-goal" type="number" min="0" max="100000000" step="1" inputmode="numeric"></label><button onclick="saveAllowanceGoal()">목표 저장</button><p id="allowance-progress"></p><h3>최근 기록</h3><p id="allowance-history" style="white-space:pre-line"></p><button onclick="undoAllowance()">마지막 기록 취소</button></section>';
 $('allowance-summary').textContent='쓸 수 있는 돈 '+moneyText(t.cash)+' · 저축한 돈 '+moneyText(t.savings)+' · 전체 받은 돈 '+moneyText(t.income)+' · 전체 쓴 돈 '+moneyText(t.expense);
 $('allowance-goal').value=String(book.goal);
 $('allowance-progress').textContent=book.goal?'목표 '+moneyText(book.goal)+' / 모은 돈 '+moneyText(t.savings)+(t.savings>=book.goal?' · 목표 달성!':' · 남은 목표 '+moneyText(book.goal-t.savings)):'먼저 모으고 싶은 금액을 정해 보세요.';
 $('allowance-history').textContent=book.entries.length?book.entries.slice(-15).reverse().map(e=>e.day+' · '+allowanceNames[e.type]+' '+moneyText(e.amount)+(e.note?' · '+e.note:'')).join('\n'):'아직 기록이 없어요.';
 draftBind({key:'allowance-entry',ids:['allowance-type','allowance-amount','allowance-note']},{key:'allowance-goal',ids:['allowance-goal']});
}
function updateAllowance(next,success,group){
 if(!next){$('allowance-feedback').textContent='금액이나 잔액을 확인하세요. 잔액보다 많이 쓰거나 저축할 수 없어요.';return false}
 state.allowance=next;
 if(!save()){$('allowance-feedback').textContent='저장 미확인 · 부모 설정에서 백업하세요.';return false}
 if(group)draftClear(group);allowanceScreen();$('allowance-feedback').textContent=success;return true;
}
function saveAllowance(){
 if(holdLearning())return;
 const raw=$('allowance-amount').value;
 if(!/^\d+$/.test(raw)){ $('allowance-feedback').textContent='원 단위 양의 정수를 입력하세요.';return }
 const entry={type:$('allowance-type').value,amount:Number(raw),note:$('allowance-note').value.trim(),day:today()};
 return updateAllowance(allowanceAdd(state.allowance||emptyAllowance(),entry),'기록을 저장했어요.','allowance-entry');
}
function saveAllowanceGoal(){
 if(holdLearning())return;
 const raw=$('allowance-goal').value;
 if(!/^\d+$/.test(raw)){ $('allowance-feedback').textContent='목표 금액을 숫자로 입력하세요.';return }
 return updateAllowance(allowanceSetGoal(state.allowance||emptyAllowance(),Number(raw)),'저축 목표를 저장했어요.','allowance-goal');
}
function undoAllowance(){
 if(holdLearning())return;
 const b=state.allowance||emptyAllowance();
 if(!b.entries.length){$('allowance-feedback').textContent='취소할 기록이 없어요.';return}
 if(!confirm('마지막 기록 하나를 취소할까요?'))return;
 return updateAllowance({...b,entries:b.entries.slice(0,-1)},'마지막 기록을 취소했어요.');
}
