const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = '/home/user/hermeaning/hermeaning-cards';

const THEMES = {
  ovu: { main: '#E8789A', light: '#FDEBF1', mid: '#F8C3D3', name: '배란유도편', no: '①', dir: '01_배란유도편' },
  ivf: { main: '#E8789A', light: '#FDEBF1', mid: '#F8C3D3', name: '시험관편', no: '②', dir: '02_시험관편' },
  sup: { main: '#E8789A', light: '#FDEBF1', mid: '#F8C3D3', name: '영양제편', no: '③', dir: '03_영양제편' },
};

// **강조** -> theme color, !!경고!! -> coral
function md(s) {
  return s
    .replace(/\*\*(.+?)\*\*/g, '<b class="hl">$1</b>')
    .replace(/!!(.+?)!!/g, '<b class="warn">$1</b>');
}

const decks = {
  ovu: [
    { type: 'cover', title: '여보, 이제<br>같이 하자!', sub: '남편이 알아야 할<br>용어와 할 일' },
    { title: '왜 남편도 알아야 해요?', lines: ['병원은 대부분 **아내 혼자** 가요.', '주사도, 기다림도 아내가 먼저 겪어요.', '남편이 알면 → **대화가 되고, 힘이 돼요.**'] },
    { title: '남편이 먼저 할 일', lines: ['난임 원인의 절반 가까이는<br>**남성 쪽도 관련** 있어요.', '정자는 만들어지는 데 **약 3개월**!', '<span class="big">오늘 바꾼 습관 = 3개월 뒤 내 정자</span>'], mission: '정액검사 받기 · 금주·금연 시작하기' },
    { title: '정자를 지키는 습관', defs: [['열 피하기', '사우나·뜨거운 반신욕<br>꽉 끼는 속옷 · 무릎 위 노트북'], ['오래<br>앉지 않기', '틈틈이 일어나서 **움직이기**'], ['보충제<br>확인', '**남성호르몬제·스테로이드 성분**은<br>정자를 크게 줄일 수 있어요']], mission: '먹고 있는 보충제, 병원에 보여 주기' },
    { title: '배란유도가 뭐예요?', lines: ['약으로 **난자가 잘 자라서 나오도록**<br>도와주는 것이에요.', '임신준비에서 보통 **가장 먼저** 해요.'], flow: ['배란유도', '인공수정', '시험관'], mission: '우리가 지금 몇 단계인지 알기' },
    { title: '이렇게 진행돼요', steps: ['생리 시작하고 며칠 뒤부터 **약 먹기**', '초음파로 난자가 자라는지 확인<br><small>(병원에 여러 번 가요)</small>', '다 자라면 **배란 주사** 맞기', '병원이 정해 준 날 **관계** 또는 **인공수정**'], mission: '병원 가는 날, 같이 캘린더에 넣기' },
    { title: '약 먹으면 이럴 수 있어요', chips: ['얼굴 화끈', '두통', '감정 기복', '배 더부룩'], lines: ['쌍둥이 가능성이 조금 높아져요.', '<span class="big">예민해 보여도 <b class="hl">약 때문</b>일 수 있어요.</span>'], mission: '"괜찮아?" 한마디 먼저 하기' },
    { title: '난포 & AMH', defs: [['난포', '난자가 들어 있는 **작은 주머니**<br>약 2cm쯤 되면 다 자란 거예요.'], ['AMH', '남은 **난자 수를 짐작하는 숫자**<br>숫자가 임신 성공을 정하진 않아요.']], mission: '숫자보다 "오늘 고생했어"가 먼저' },
    { title: '배란 테스트기', lines: ['소변으로 **배란이 다가오는지**<br>확인하는 테스트기예요.', '진한 두 줄이 나오면<br>보통 **1~2일 안에** 배란돼요.'], mission: '테스트기 결과, 사진으로 같이 공유받기' },
    { title: '타이밍(숙제)이 뭐예요?', lines: ['병원이 <b class="hl">"이날 관계하세요"</b><br>하고 날짜를 알려 주는 거예요.'], vs: [['정자', '몸속에서<br><b>최대 약 5일</b>'], ['난자', '배란 후<br><b>약 하루</b>']], after: '그래서 배란일 당일보다<br><b class="hl">그 전 며칠</b>이 더 중요해요.', mission: '그 주는 야근·술약속 미리 빼기' },
    { title: '모아 두면 더 좋다?', lines: ['<span class="big">오히려 <b class="hl">반대</b>예요!</span>', '너무 오래 참으면<br>**정자 움직임이 떨어질** 수 있어요.', '배란기 전후에는 **1~2일 간격**이 좋아요.'], mission: '배란일 앞두고 일부러 참지 않기<br><small>(인공수정 전 금욕 기간은 병원 안내를 따라요)</small>' },
    { title: '인공수정이 뭐예요?', lines: ['건강한 정자만 골라서<br>**자궁 안에 직접 넣어 주는** 시술이에요.', '남편도 그날 병원에서 **정자를 채취**해요.'], mission: '병원이 알려 준 금욕 기간 지키기<br><small>(보통 2~5일, 병원마다 달라요)</small>' },
    { title: '생리가 시작된 날', lines: ['이번 주기에는 임신이 되지 않았다는 뜻이에요.', '아내에게는 **한 달 중 가장 힘든 날**일 수 있어요.', '<span class="big">실패한 날이 아니라<br><b class="hl">다음 주기 1일차</b>예요.</span>'], mission: '그날은 먼저 안아 주기 ·<br>다음 병원 날짜는 남편이 챙기기' },
    { type: 'check', items: ['정액검사 받기', '금주·금연, 보충제 확인', '병원 일정 같이 보기', '배란기엔 일정 비우기', '일부러 참지 않기', '생리 시작한 날, 먼저 안아 주기', '"고생했어" 매일 말하기'], next: '다음 편: 시험관편' },
    { type: 'next', title: '언제 다음 단계로 가나요?', lines: ['배란유도를 몇 번 시도해 보고,<br>결과에 따라 **인공수정이나 시험관**을 상담해요.', '<small>몇 번 시도할지는 나이·원인에 따라 달라요.</small>'], preview: ['과배란 주사', '난자 채취', '3일·5일 배아', '신선·동결이식'] },
  ],
  ivf: [
    { type: 'cover', title: '여보, 이제<br>같이 하자!', sub: '남편이 알아야 할<br>용어와 할 일' },
    { title: '시험관, 한눈에 보기', steps: ['주사로 **난자 여러 개** 키우기', '난자 꺼내기 <small>(채취)</small>', '정자와 만나게 하기 <small>(수정)</small>', '며칠 키운 뒤 자궁에 넣기 <small>(이식)</small>', '**피검사**로 결과 확인'], mission: '이 다섯 단계만 기억하기' },
    { title: '시작 전, 부부가 같이 해요', lines: ['남편도 **정액검사·피검사**를 받아요.', '시험관은 **부부가 함께 동의서**에<br>서명해야 시작할 수 있어요.', '<span class="big">처음부터 <b class="hl">둘이 같이</b> 가는 거예요.</span>'], mission: '첫 상담·동의서 날, 같이 가기' },
    { title: '과배란 주사', lines: ['**난자를 한 번에 여러 개** 키우는 주사예요.', '보통 **열흘 안팎**, 매일 같은 시간에 맞아요.', '중간중간 초음파·피검사로<br>얼마나 자랐는지 확인해요.'], mission: '주사 시간 알람, 남편 폰에도 맞추기' },
    { title: '주사, 남편이 놔 줘요', steps: ['병원에서 **놓는 법**을 같이 배우기', '대부분 **배 아래쪽** 피부에 놓아요', '매번 **자리를 조금씩** 바꾸기', '냉장 보관 약은 **보관법** 확인하기'], mission: '오늘 주사는 남편이 놓기' },
    { title: '주사가 하나 더 있어요', defs: [['조기배란<br>억제 주사', '난자가 **먼저 나가 버리지 않게**<br>막는 주사'], ['트리거<br>주사', '난자를 **마지막으로 다 키우는** 주사<br><b class="warn">정해진 시간에 딱 맞춰!</b>']], after: '트리거 주사 후 <b class="hl">약 하루 반 뒤</b>에 채취해요.', mission: '트리거 시간, 알람 2개로 이중 체크' },
    { title: '이런 신호는 바로 병원', lines: ['주사 때문에 난소가 너무 커지는<br>**난소과자극증후군**이 생길 수 있어요.'], warn: '배가 갑자기 많이 불러 옴<br>숨이 참 · 소변이 확 줄어듦<br>하루 이틀 새 체중이 급히 늚', after: '이럴 땐 <b class="warn">참지 말고 바로 병원에 연락</b>해요.', mission: '아내 상태, 매일 같이 체크하기' },
    { title: '채취하는 날', lines: ['아내는 **수면마취**를 하고 난자를 꺼내요.', '남편은 같은 날 **정자를 채취**해요.', '채취 후 며칠은 배가 더부룩하고<br>**쉬어야** 해요.'], mission: '연차 내기 · 운전은 남편 ·<br>그날 집안일은 전부 남편' },
    { title: '수정은 이렇게 해요', defs: [['체외수정', '난자 주변에 정자를 두고<br>**스스로 만나게** 해요.'], ['미세수정<br><small>(ICSI)</small>', '정자 **하나를 골라 난자에 직접**<br>넣어요. 정자 수가 적을 때 써요.']], after: '어떤 방법이 맞는지는 <b class="hl">병원이 정해요.</b>', mission: '정액검사 결과, 같이 설명 듣기' },
    { title: '3일 배아 & 5일 배아', lines: ['배아 = 난자와 정자가 만나<br>**자라기 시작한 것**'], defs: [['3일 배아', '세포 **약 8개**'], ['5일 배아<br><small>(배반포)</small>', '**더 많이 자란** 상태']], after: '매일 수가 줄 수 있어요. <b class="hl">정상이에요.</b><br><small>등급(예: 4AA)이 낮아도 임신될 수 있어요.</small>', mission: '배아 연락, 같이 받기' },
    { title: 'PGT 검사가 뭐예요?', lines: ['이식 전에 배아의 **염색체를 확인하는 검사**예요.', '<span class="big">모두 하는 게 아니라 <b class="hl">선택</b>이에요.</span>'], bulletsTitle: '이럴 때 주로 고려해요', bullets: ['유산을 **여러 번** 겪었을 때', '아내 나이가 **많을 때** <small>(고령)</small>', '이식을 여러 번 해도 **착상이 안 될 때**', '부부에게 **유전 질환**이 있을 때'], after: '정상이어도 임신이 보장되진 않아요.<br>비용·가능 여부는 <b class="hl">병원과 상담</b>해요.', mission: '할지 말지, 상담 자리에 같이 들어가기' },
    { title: '신선이식 vs 동결이식', vs: [['신선이식', '채취하고<br><b>바로</b> 넣기'], ['동결이식', '얼려 뒀다가<br><b>몸이 회복된 뒤</b> 넣기']], after: '신선이식이 취소돼도 <b class="hl">실패가 아니에요.</b><br>아내 몸을 지키려는 거예요.', mission: '이식 날에도 같이 가기' },
    { title: '이식 후엔 누워만 있어야?', lines: ['<span class="big"><b class="hl">아니에요!</b></span>', '무리한 운동만 피하면<br>**평소처럼 지내도** 괜찮아요.', '착상을 돕는 **황체호르몬**<br><small>(질정·주사)</small>은 빠뜨리지 않아요.'], mission: '약 시간 같이 챙기기 ·<br>무거운 짐은 남편이 들기' },
    { title: '결과를 기다리는 시간', lines: ['이식 후 **약 10일** 뒤<br>**피검사**로 결과를 확인해요.', '<span class="big">이 기간은 <b class="hl">하루가 일주일</b> 같아요.</span>', '결과가 아니어도 <b class="hl">끝이 아니에요.</b><br>남은 배아나 다음 차수를 같이 상담해요.'], mission: '결과는 같이 듣기.<br>어떤 결과든 "우리"라고 말하기' },
    { type: 'check', items: ['첫 상담·동의서 같이 가기', '주사 알람 같이 맞추기', '주사, 직접 놔 주기', '트리거 시간 이중 체크', '채취·이식 날 연차 내기', '배아 연락 같이 받기', '결과는 같이 듣기'], closing: '임신준비는 둘이 같이 하는 거예요', nextTopic: '임신준비 영양제편', preview: ['아내 영양제', '남편 영양제', '언제부터 먹을까?', '꼭 필요한 것 vs 아닌 것'] },
  ],
  sup: [
    { type: 'qcover' },
    { type: 'quiz', q: 1, title: '엽산을 고를 때', opts: ['라벨 안 보고<br>아무거나', '권고량 확인,<br>여건 되면 활성형'], ans: 1, lines: ['공식 권고는 **일반 엽산 하루 400~800mcg**예요.', '한국인 약 6명 중 1명은 엽산 전환 효소<br>기능이 낮은 **TT형**이라,', '<b class="hl">여건이 된다면</b> 전환 없이 바로 쓰는<br>**활성형**을 추천해요.'] },
    { type: 'quiz', q: 2, title: '엽산을 시작할 때', opts: ['임신 전부터<br>미리', '임신 확인 후'], ans: 0, lines: ['태아 신경관은 **임신을 알아차릴 무렵**<br>이미 만들어지고 있어요.', '**최소 1개월, 가능하면 3개월 전**부터<br>시작해요.', '아내는 <b class="hl">엽산 400~800mcg</b>, 남편은 <b class="hl">금주·금연</b><br>**둘이 같이** 챙겨요.'] },
    { type: 'quiz', q: 3, title: '엽산 용량을 정할 때', opts: ['많을수록 좋다', '필요한 만큼'], ans: 1, lines: ['권고량은 하루 **400~800mcg**이에요.', '<b class="hl">1000mcg를 넘게</b> 먹는다고<br>더 좋은 게 아니에요.', '이전에 신경관결손 아기를 임신했던 경우 등<br>**고위험군**은 진료 후 처방 용량을 따라요.'] },
    { type: 'quiz', q: 4, title: '비타민A를 확인할 때', opts: ['베타카로틴', '레티놀 고함량'], ans: 0, lines: ['레티놀을 과하게 먹으면<br>**태아 기형 위험**이 있어요.', '필요한 만큼만 바뀌는 **베타카로틴**인지<br>라벨을 확인해요.'] },
    { type: 'quiz', q: 5, title: '비타민D를 먹을 때', opts: ['무조건 고함량', '검사 먼저'], ans: 1, lines: ['**혈액검사**로 내 수치를 알고<br>용량을 정해요.', '지용성이라 **지방이 있는 식사와 함께**<br>먹으면 흡수에 좋아요.'] },
    { type: 'quiz', q: 6, title: '다낭성난소증후군일 때', opts: ['이노시톨 상담', '남들 따라 먹기'], ans: 0, lines: ['이노시톨은 **인슐린 작용**에 관여해<br>고려해 볼 수 있어요.', '**내 상태에 맞는지** 의료진과<br>상담 후 결정해요.'] },
    { type: 'quiz', q: 7, title: '코큐텐을 고민할 때', opts: ['누구나 필수', '내 상황 따라'], ans: 1, lines: ['세포의 에너지 공장인<br>**미토콘드리아**에 필요한 성분이에요.', '**난소기능 저하**로 시험관을 준비한다면<br>상담 후 고려해요.'] },
    { type: 'quiz', q: 8, title: 'DHEA 후기를 봤을 때', opts: ['주치의 상담', '일단 직구'], ans: 0, lines: ['DHEA는 몸에서 **남성호르몬 등으로**<br>**바뀌는** 호르몬 성분이에요.', '효과 근거도 부족해서<br>**임의 복용은 피해요.**'] },
    { type: 'quiz', q: 9, husband: true, tight: true, title: '남편이 헬스 보충제를 먹는다면', opts: ['성분 확인', '그대로 먹기'], ans: 0, lines: ['**남성호르몬·스테로이드** 성분은<br>정자를 크게 줄일 수 있어요.', '<b class="hl">고환 온도를 올리는 운동</b>도 피해요.<br><small>오래 타는 자전거·스피닝 · 핫요가<br>운동 후 사우나 · 꽉 끼는 운동복</small>', '운동은 <b class="hl">적당히</b>가 좋아요.<br>**과한 고강도 운동**은 정자에 부담이 될 수 있어요.'] },
    { type: 'msg' },
    { type: 'qcta' },
  ],
};

const heartsSVG = (c) => `<svg class="hearts" width="170" height="120" viewBox="0 0 170 120" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<path d="M52 98 C20 74 8 56 14 38 C20 20 42 18 52 36 C62 18 86 20 90 40 C94 58 80 76 52 98 Z"/>
<path d="M118 88 C96 72 88 60 92 47 C96 34 112 33 118 45 C125 33 141 35 144 48 C147 61 137 73 118 88 Z" stroke-dasharray="1 9"/>
</svg>`;

const checkSVG = (c) => `<svg width="44" height="44" viewBox="0 0 44 44"><rect x="3" y="3" width="38" height="38" rx="9" fill="none" stroke="${c}" stroke-width="4"/><path d="M12 23 L19 30 L33 14" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function header(t, i, total) {
  return `<div class="top"><span class="brand">허미닝 임신준비 가이드</span><span class="tag">${t.name} ${i}/${total}</span></div>`;
}

function body(card, t, i) {
  let h = '';
  h += `<div class="num">${i - 1}</div>`;
  h += `<h1><span class="mark">${card.title}</span></h1>`;
  h += '<div class="content">';
  if (card.chips) h += `<div class="chips">${card.chips.map(c => `<span>${c}</span>`).join('')}</div>`;
  if (card.lines) h += card.lines.map(l => `<p>${md(l)}</p>`).join('');
  if (card.flow) h += `<div class="flow">${card.flow.map((f, k) => `<span class="${k === 0 ? 'on' : ''}">${f}</span>`).join('<i>→</i>')}</div>`;
  if (card.steps) h += `<ol class="steps">${card.steps.map((s, k) => `<li><em>${k + 1}</em><div>${md(s)}</div></li>`).join('')}</ol>`;
  if (card.defs) h += `<div class="defs">${card.defs.map(([k, v]) => `<div class="def"><div class="k">${k}</div><div class="v">${md(v)}</div></div>`).join('')}</div>`;
  if (card.vs) h += `<div class="vs">${card.vs.map(([k, v]) => `<div class="box"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('<div class="vsmark">vs</div>')}</div>`;
  if (card.bullets) h += `<div class="bl"><div class="blt">${card.bulletsTitle}</div><ul>${card.bullets.map(x => `<li>${checkSVG(t.main)}<span>${md(x)}</span></li>`).join('')}</ul></div>`;
  if (card.warn) h += `<div class="warnbox"><span class="bang">!</span><div>${card.warn}</div></div>`;
  if (card.after) h += `<p class="after">${card.after}</p>`;
  h += '</div>';
  if (card.mission) h += `<div class="mission"><div class="mlabel">${checkSVG('#fff')}남편 미션</div><div class="mtext">${card.mission}</div></div>`;
  return h;
}

const xSVG = `<svg width="30" height="30" viewBox="0 0 30 30"><path d="M8 8 L22 22 M22 8 L8 22" stroke="#B5B5B5" stroke-width="4" stroke-linecap="round"/></svg>`;
function quiz(card, t) {
  return `<div class="qhead"><span class="qno">Q${card.q}</span>${card.husband ? '<span class="qhus">남편 문항</span>' : ''}</div>
  <h1 class="qtitle"><span class="mark">${card.title}</span></h1>
  <div class="opts">${card.opts.map((o, k) => `<div class="opt ${k === card.ans ? 'right' : 'wrong'}">
    <div class="olab">${'AB'[k]}</div><div class="otext">${o}</div>
    ${k === card.ans ? `<div class="obadge">${checkSVG('#fff')}고수의 선택</div>` : `<div class="oicon">${xSVG}</div>`}
  </div>`).join('')}</div>
  <div class="qexp${card.tight ? ' tight' : ''}"><div class="qbox"><div class="qwhy">왜 그럴까요?</div>${card.lines.map(l => `<p>${md(l)}</p>`).join('')}</div></div>`;
}
function qcover(t) {
  return `<div class="cover">
    <div class="cbrand">허미닝 임신준비 가이드 ${t.no}</div>
    ${heartsSVG(t.main)}
    <h1 class="ctitle qct">임신준비 영양제,<br>나는 고수일까?</h1>
    <div class="cpill">9가지 상황 테스트</div>
    <div class="csub">A · B 중 하나를 골라 보세요<br><span class="hlc">남편이랑 같이</span> 풀면 더 좋아요</div>
    <div class="cta">남편에게 공유하기 💌</div>
  </div>`;
}
function msg(t) {
  return `<div class="msg">
    <div class="mq">“</div>
    <h1 class="mbig">고수는<br><b>많이 먹는</b> 사람이 아니라,<br><span class="mark">왜 먹는지 아는</span> 사람</h1>
    <div class="recap"><div class="rt">오늘의 핵심 정리</div>
      <ul>${['엽산 400~800mcg, 임신 전부터 꾸준히', '레티놀 고함량은 피하기', '비타민D는 검사 먼저', '호르몬 성분은 꼭 상담', '남편은 보충제 성분·고환 온도 체크'].map(x => `<li>${checkSVG(t.main)}<span>${x}</span></li>`).join('')}</ul></div>
  </div>`;
}
function qcta(t) {
  return `<div class="msg">
    <h1 class="mbig2">우리 남편은<br><span class="mark">잘 알고 있을까?</span></h1>
    <p class="ctxt">이 게시물을 남편에게 공유하고<br><b>함께 풀어 보세요.</b></p>
    <div class="guide"><div>${checkSVG(t.main)}<span>남편에게 이 게시물 보내기</span></div><div>${checkSVG(t.main)}<span>A·B 중 각자 골라 보기</span></div><div>${checkSVG(t.main)}<span>우리 집 영양제 같이 점검하기</span></div></div>
    <div class="ckfoot qf"><span class="save">저장하기</span><span class="nextp">남편에게 공유하기 💌</span></div>
    <p class="disc">※ 영양제는 개인 상태에 따라 달라요.<br>복용 전 의료진과 상담하세요.</p>
  </div>`;
}

function cover(card, t) {
  return `<div class="cover">
    <div class="cbrand">허미닝 임신준비 가이드 ${t.no}</div>
    ${heartsSVG(t.main)}
    <h1 class="ctitle">${card.title}</h1>
    <div class="cpill">${t.name}</div>
    <div class="csub">${card.sub}</div>
    <div class="cta">남편에게 공유하기 💌</div>
  </div>`;
}

function check(card, t) {
  return `<div class="${card.nextTopic ? 'cmp' : ''}" style="display:contents"><h1 class="cktitle"><span class="mark">남편 체크리스트</span></h1>
  <ul class="ck">${card.items.map(x => `<li>${checkSVG(t.main)}<span>${x}</span></li>`).join('')}</ul>
  ${card.closing ? `<p class="closing">${card.closing} ♡</p>` : ''}
  ${card.nextTopic ? `<div class="nx nxs"><div class="nxtag">NEXT</div><div class="nxtitle">다음 편은 <b>${card.nextTopic}</b></div><div class="nxlist">${card.preview.map(x => `<span>${x}</span>`).join('')}</div><div class="nxsub">팔로우하고 다음 편 함께 보기 →</div></div>` : `<div class="ckfoot"><span class="save">저장하기</span><span class="nextp">${card.next} →</span></div>`}</div>`;
}

function nextCard(card, t) {
  return `<div class="num">?</div><h1><span class="mark">${card.title}</span></h1>
  <div class="nxq">${card.lines.map(l => `<p>${md(l)}</p>`).join('')}</div>
  <div class="nx">
    <div class="nxtag">NEXT</div>
    <div class="nxtitle">다음 편은 <b>시험관편</b></div>
    <div class="nxlist">${card.preview.map(x => `<span>${x}</span>`).join('')}</div>
    <div class="nxsub">남편이 알아야 할 시험관 용어와 할 일</div>
  </div>
  <div class="nxcta">팔로우하고 다음 편 함께 보기 →</div>`;
}

const css = (t) => `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px}
body{font-family:'Noto Sans KR',sans-serif;word-break:keep-all;letter-spacing:-1.5px;color:#222;background:#FFFFFF;position:relative;overflow:hidden}
.page{position:absolute;inset:0;padding:70px 90px 80px;display:flex;flex-direction:column}
.page::before{content:'';position:absolute;inset:28px;border:3px solid ${t.light};border-radius:36px;pointer-events:none}
.top,h1,.num,.cbrand,.ctitle,.cpill,.cta,.mlabel,.def .k,.vs .k,.chips span,.flow,.steps em,.bang,.vsmark,.closing,.ckfoot,.foot,.big{font-family:'Noto Sans KR',sans-serif;letter-spacing:-2px}
.top{display:flex;justify-content:space-between;align-items:center;font-size:28px;font-weight:700;color:#8A8A8A}
.tag{background:${t.light};color:${t.main};padding:6px 24px;border-radius:40px}
.num{margin:46px auto 0;width:84px;height:84px;border:4px solid ${t.main};border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900;color:${t.main}}
h1{text-align:center;font-size:76px;font-weight:900;margin-top:26px;line-height:1.15}
.mark{background:linear-gradient(transparent 58%, ${t.mid}99 58%, ${t.mid}99 92%, transparent 92%);padding:0 10px}
.content{flex:1;display:flex;flex-direction:column;justify-content:center;gap:30px;text-align:center}
.content p{font-size:42px;line-height:1.5;font-weight:500}
.def .k small{color:#fff;opacity:.85}
.content small,.mtext small{font-size:.75em;color:#777}
.big{font-size:48px;font-weight:900}
.hl{color:${t.main}}
.warn{color:#E2445C}
.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:18px}
.chips span{font-size:40px;font-weight:700;background:${t.light};color:${t.main};padding:8px 30px;border-radius:40px;border:3px dashed ${t.mid}}
.flow{display:flex;justify-content:center;align-items:center;gap:14px;font-size:40px;font-weight:700}
.flow span{padding:10px 26px;border-radius:24px;background:#F1F1EC;color:#888}
.flow span.on{background:${t.main};color:#fff}
.flow i{font-style:normal;color:#AAA}
.steps{list-style:none;text-align:left;display:flex;flex-direction:column;gap:22px}
.steps li{display:flex;gap:24px;align-items:center;font-size:40px;font-weight:500;line-height:1.35}
.steps em{flex:none;font-style:normal;width:64px;height:64px;border-radius:50%;background:${t.main};color:#fff;font-weight:700;font-size:44px;display:flex;align-items:center;justify-content:center;margin-top:-2px}
.defs{display:flex;flex-direction:column;gap:26px}
.def{display:flex;align-items:center;gap:28px;background:#fff;border:3px solid ${t.light};border-radius:28px;padding:26px 30px;text-align:left}
.def .k{flex:none;width:200px;text-align:center;font-size:38px;font-weight:700;color:#fff;background:${t.main};border-radius:20px;padding:12px 6px;line-height:1.1}
.def .v{font-size:36px;font-weight:500;line-height:1.45}
.vs{display:flex;align-items:center;gap:20px}
.vs .box{flex:1;background:#fff;border:3px solid ${t.light};border-radius:28px;padding:30px 16px}
.vs .k{font-size:54px;font-weight:700;color:${t.main};margin-bottom:12px}
.vs .v{font-size:38px;font-weight:500;line-height:1.45}
.vsmark{font-size:40px;font-weight:900;color:${t.main}}
.warnbox{display:flex;gap:24px;align-items:center;text-align:left;background:#FDECEA;border-radius:28px;padding:28px 34px;font-size:38px;line-height:1.5;font-weight:500}
.bang{flex:none;width:70px;height:70px;border-radius:50%;background:#E2445C;color:#fff;font-weight:700;font-size:52px;display:flex;align-items:center;justify-content:center}
.after{font-size:40px!important}
.mission{background:${t.light};border-radius:32px;padding:28px 36px 30px;display:flex;flex-direction:column;align-items:center;gap:10px;margin-top:10px}
.mlabel{display:flex;align-items:center;gap:10px;background:${t.main};color:#fff;font-weight:700;font-size:32px;padding:4px 26px 4px 14px;border-radius:30px}
.mlabel svg{width:36px;height:36px}
.mtext{font-size:40px;font-weight:700;text-align:center;line-height:1.3}
.foot{position:absolute;bottom:44px;left:0;right:0;text-align:center;font-size:28px;color:#999;font-weight:700}
.nxq{text-align:center;margin-top:34px}
.nxq p{font-size:40px;line-height:1.5;font-weight:500;margin-bottom:6px}
.nxq small{font-size:30px;color:#888}
.nx{margin-top:44px;background:${t.main};color:#fff;border-radius:40px;padding:44px 40px 46px;text-align:center;position:relative}
.nxtag{display:inline-block;background:#fff;color:${t.main};font-weight:900;font-size:34px;letter-spacing:2px;padding:4px 26px;border-radius:30px}
.nxtitle{font-size:72px;font-weight:900;margin-top:18px;letter-spacing:-2px}
.nxlist{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:26px}
.nxlist span{background:rgba(255,255,255,.22);border:2px solid rgba(255,255,255,.7);font-size:34px;font-weight:700;padding:6px 22px;border-radius:30px}
.nxsub{margin-top:24px;font-size:34px;font-weight:500;opacity:.95}
.nxcta{margin:auto auto 0;font-size:38px;font-weight:900;color:${t.main};border:4px solid ${t.main};padding:12px 40px;border-radius:50px}
.bl{background:${t.light};border-radius:28px;padding:24px 34px 28px;text-align:left}
.blt{font-size:32px;font-weight:900;color:${t.main};margin-bottom:12px;text-align:center}
.bl ul{list-style:none;display:flex;flex-direction:column;gap:12px}
.bl li{display:flex;align-items:center;gap:16px;font-size:36px;font-weight:500}
.bl li svg{width:38px;height:38px;flex:none}
.bl small{font-size:.8em;color:#888}
.nxs{margin-top:auto;margin-bottom:30px;padding:28px 30px 30px}
.nxs .nxtitle{font-size:54px;margin-top:12px}
.nxs .nxlist{margin-top:18px;gap:10px}
.nxs .nxlist span{font-size:30px}
.nxs .nxsub{margin-top:16px;font-size:32px;font-weight:700}
.cmp .cktitle{margin-top:36px;font-size:66px}
.cmp .ck{margin-top:30px;gap:14px}
.cmp .ck li{font-size:38px}
.cmp .ck svg{width:44px;height:44px}
.cmp .closing{font-size:36px;margin-top:26px}
.cmp .nxs{margin-bottom:40px}
.qhead{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:50px}
.qno{font-size:46px;font-weight:900;color:#fff;background:${t.main};border-radius:50px;padding:4px 30px}
.qhus{font-size:30px;font-weight:900;color:${t.main};border:3px solid ${t.main};border-radius:40px;padding:4px 20px}
.qtitle{margin-top:22px;font-size:70px}
.opts{display:flex;gap:24px;margin-top:40px}
.opt{flex:1;border-radius:32px;padding:30px 20px 26px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;position:relative}
.opt.wrong{background:#F4F4F4;color:#A0A0A0}
.opt.right{background:${t.main};color:#fff;box-shadow:0 10px 0 ${t.mid}}
.olab{font-size:34px;font-weight:900;width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.wrong .olab{background:#E3E3E3;color:#999}
.right .olab{background:#fff;color:${t.main}}
.otext{font-size:44px;font-weight:900;line-height:1.25;min-height:110px;display:flex;align-items:center}
.wrong .otext{text-decoration:line-through;text-decoration-thickness:3px;text-decoration-color:#C8C8C8}
.obadge{display:flex;align-items:center;gap:8px;font-size:28px;font-weight:900;background:rgba(255,255,255,.25);border-radius:30px;padding:4px 18px 4px 10px}
.obadge svg{width:30px;height:30px}
.oicon{height:38px;display:flex;align-items:center}
.qexp{flex:1;display:flex;flex-direction:column;justify-content:center;gap:22px;text-align:center;margin-top:20px}
.qexp p{font-size:40px;line-height:1.5;font-weight:500}
.qbox{border:3px dashed ${t.mid};border-radius:32px;padding:30px 30px 34px;display:flex;flex-direction:column;gap:22px}
.qwhy{align-self:center;font-size:32px;font-weight:900;color:${t.main};background:${t.light};border-radius:30px;padding:4px 24px}
.qexp small{font-size:28px;color:#888}
.qct{font-size:104px!important}
.hlc{color:${t.main}}
.msg{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.mq{font-size:160px;line-height:.6;color:${t.mid};font-weight:900;margin-bottom:10px}
.mbig{font-size:70px;line-height:1.35;margin-top:0}
.mbig b{color:#AAA;text-decoration:line-through;text-decoration-thickness:5px}
.recap{margin-top:60px;background:${t.light};border-radius:32px;padding:30px 50px 34px;width:100%}
.rt{font-size:34px;font-weight:900;color:${t.main};margin-bottom:16px}
.recap ul{list-style:none;display:inline-flex;flex-direction:column;gap:14px;text-align:left}
.recap li{display:flex;align-items:center;gap:16px;font-size:38px;font-weight:700}
.recap svg{width:42px;height:42px;flex:none}
.mbig2{font-size:96px;margin-top:0}
.ctxt{font-size:46px;line-height:1.5;margin-top:40px;font-weight:500}
.ctxt b{color:${t.main}}
.score{display:flex;gap:30px;margin-top:56px}
.score div{background:${t.light};border-radius:30px;padding:34px 70px;display:flex;flex-direction:column;gap:6px}
.score span{font-size:34px;font-weight:900;color:${t.main}}
.score em{font-style:normal;font-size:64px;font-weight:900}
.ckfoot.qf{margin-top:60px}
.guide{margin-top:46px;background:${t.light};border-radius:32px;padding:30px 50px;display:flex;flex-direction:column;gap:16px;text-align:left}
.guide div{display:flex;align-items:center;gap:16px;font-size:40px;font-weight:700}
.guide svg{width:44px;height:44px;flex:none}
.mbig2{line-height:1.3}
.guide + .ckfoot.qf{margin-top:44px}
.disc{margin-top:44px;font-size:30px;color:#999;line-height:1.5}
.qexp.tight p{font-size:36px;line-height:1.45}
.qexp.tight .qbox{gap:16px;padding:24px 26px 26px}
.qexp.tight small{font-size:28px}
/* cover */
.cover{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.cbrand{font-size:36px;font-weight:700;color:#888;border-bottom:3px solid ${t.mid};padding-bottom:6px}
.hearts{margin:60px 0 10px}
.ctitle{font-size:124px;line-height:1.2;margin-top:0;font-weight:900}
.cpill{margin-top:50px;font-size:56px;font-weight:700;color:#fff;background:${t.main};padding:8px 54px;border-radius:60px;transform:rotate(-2deg)}
.csub{margin-top:40px;font-size:46px;line-height:1.45;color:#444;font-weight:700}
.cta{margin-top:70px;font-size:42px;font-weight:700;color:${t.main};border:4px dashed ${t.main};padding:14px 44px;border-radius:50px}
/* checklist */
.cktitle{margin-top:70px}
.ck{list-style:none;margin:50px auto 0;display:flex;flex-direction:column;gap:24px}
.ck li{display:flex;align-items:center;gap:24px;font-size:46px;font-weight:700}
.ck svg{width:58px;height:58px;flex:none}
.closing{text-align:center;font-size:46px;font-weight:700;color:${t.main};margin-top:60px}
.ckfoot{margin-top:auto;display:flex;justify-content:center;gap:24px;font-size:34px;font-weight:700}
.save{background:${t.main};color:#fff;padding:12px 34px;border-radius:40px}
.nextp{background:${t.light};color:${t.main};padding:12px 34px;border-radius:40px;font-weight:900}
`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const key of Object.keys(decks)) {
    const t = THEMES[key];
    const dir = path.join(OUT, t.dir);
    fs.mkdirSync(dir, { recursive: true });
    const deck = decks[key];
    for (let i = 0; i < deck.length; i++) {
      const card = deck[i];
      const n = i + 1;
      let inner;
      if (card.type === 'cover') inner = cover(card, t);
      else if (card.type === 'qcover') inner = qcover(t);
      else if (card.type === 'quiz') inner = header(t, n, deck.length) + quiz(card, t);
      else if (card.type === 'msg') inner = header(t, n, deck.length) + msg(t);
      else if (card.type === 'qcta') inner = header(t, n, deck.length) + qcta(t);
      else if (card.type === 'check') inner = header(t, n, deck.length) + check(card, t);
      else if (card.type === 'next') inner = header(t, n, deck.length) + nextCard(card, t);
      else inner = header(t, n, deck.length) + body(card, t, n);
      const html = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><style>${css(t)}</style></head><body><div class="page">${inner}</div><div class="foot">@her.meaning 허미닝</div></body></html>`;
      await page.setContent(html, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => {
        const p = document.querySelector('.page');
        return [...p.querySelectorAll('*')].some(el => el.getBoundingClientRect().bottom > 1350 - 60);
      });
      if (overflow) console.log('OVERFLOW', key, n);
      await page.screenshot({ path: path.join(dir, `${String(n).padStart(2, '0')}.png`) });
    }
  }
  await browser.close();
  console.log('done');
})();
