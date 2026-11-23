const records = [
  {
    id: 'a11y-contrast', name: '명도 대비', en: 'Contrast Ratio',
    description: '글자와 배경의 상대 밝기가 얼마나 다른지를 비율로 나타낸 값.',
    usage: '밝은 배경에 회색 본문을 올릴 때 실제 색 조합을 검사해요. 일반 크기 텍스트의 WCAG AA 기준은 4.5:1 이상이에요.',
    prompt: '본문 글자색을 바꾸면 흰 배경과의 명도 대비를 계산해 줘. 일반 텍스트 AA 기준 4.5:1 충족 여부를 함께 표시해 줘.',
    keywords: ['웹접근성','가독성','색 대비','대비율','WCAG','contrast'],
    source: { label:'W3C · 최소 명도 대비', url:'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' }
  },
  {
    id: 'a11y-alt', name: '대체 텍스트', en: 'Alternative Text',
    description: '이미지가 전달하는 정보나 기능을 해당 맥락에서 이해할 수 있게 글로 표현한 내용.',
    usage: '좌석 현황 이미지를 설명할 때는 색상을 나열하기보다 전체 좌석과 예약 가능한 좌석 수를 알려 주세요. 순수한 장식 이미지는 빈 alt 속성을 쓸 수 있어요.',
    prompt: '좌석 현황 그림과 대체 텍스트가 같은 좌석 데이터를 읽게 해 줘. 예매할 수 있는 자리가 몇 개인지 그림 없이도 알 수 있게 해 줘.',
    keywords: ['알트','alt','이미지 설명','스크린리더'],
    source: { label:'W3C · 이미지 접근성', url:'https://www.w3.org/WAI/tutorials/images/' }
  },
  {
    id: 'a11y-label', name: '폼 레이블', en: 'Form Label',
    description: '입력칸이나 선택 항목의 목적을 알려 주며 해당 컨트롤과 연결된 이름표.',
    usage: '체크박스와 안내 문구를 연결하면 작은 네모뿐 아니라 글자를 눌러도 선택할 수 있어요. 보조 기술도 연결된 이름을 읽을 수 있어요.',
    prompt: '알림 수신 체크박스와 레이블을 연결해 줘. “마감 알림 받기” 문구를 눌러도 체크 상태가 바뀌게 해 줘.',
    keywords: ['라벨','레이블','label','htmlFor','입력 이름','체크박스 라벨'],
    source: { label:'W3C · 폼 컨트롤 레이블', url:'https://www.w3.org/WAI/tutorials/forms/labels/' }
  },
  {
    id: 'a11y-order', name: '초점 이동 순서', en: 'Focus Order',
    description: 'Tab 키 등으로 조작할 때 링크와 입력 요소가 차례로 키보드 초점을 받는 순서.',
    usage: '신청 절차의 일정 선택, 인원 선택, 확인이 화면에서 읽는 순서대로 초점을 받는지 살펴보세요.',
    prompt: '예약 화면의 일정, 인원, 확인 순서로 Tab 키가 이동하게 해 줘. 현재 초점을 테두리로 표시하고 Shift+Tab으로 돌아갈 수 있게 해 줘.',
    keywords: ['키보드','탭 순서','포커스 순서','tab order','tabindex'],
    source: { label:'W3C · 초점 순서', url:'https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html' }
  },
  {
    id: 'a11y-skip', name: '건너뛰기 링크', en: 'Skip Link',
    description: '반복되는 메뉴를 지나 본문처럼 원하는 구역으로 초점을 바로 옮기는 링크.',
    usage: '페이지마다 상단 메뉴가 길다면 첫 키보드 초점에서 “본문 바로가기”를 제공하세요. 본문에서 다음 작업을 바로 시작할 수 있어요.',
    prompt: '탐색 메뉴 앞에 “본문 바로가기” 링크를 추가해 줘. 키보드로 링크를 실행하면 본문 시작 지점으로 실제 초점도 이동하게 해 줘.',
    keywords: ['스킵 링크','바로가기','본문으로','키보드 탐색'],
    source: { label:'W3C · 본문으로 이동하는 링크', url:'https://www.w3.org/WAI/WCAG22/Techniques/general/G1' }
  },
  {
    id: 'a11y-landmark', name: '랜드마크', en: 'Landmark Region',
    description: '탐색·본문 등 페이지의 주요 구역을 보조 기술에서 식별하고 바로 찾아갈 수 있게 하는 구조.',
    usage: '사전에서 검색 메뉴와 용어 본문을 오갈 때 사용해요. 같은 종류의 탐색 구역이 여러 개라면 서로 구분할 이름을 붙여 주세요.',
    prompt: '사전의 상단 영역, 주 메뉴, 본문을 의미에 맞는 HTML로 구성해 줘. 탐색 구역마다 역할을 확인할 수 있게 해 줘.',
    keywords: ['시맨틱','시멘틱','nav','main','영역 탐색','semantic html'],
    source: { label:'W3C · 랜드마크 사용 지침', url:'https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/' }
  },
  {
    id: 'a11y-live', name: '라이브 영역', en: 'Live Region',
    description: '키보드 초점을 옮기지 않고도 내용의 변화를 보조 기술에 알릴 수 있는 영역.',
    usage: '관심 항목을 저장한 뒤 현재 작업을 이어 가면서 결과만 알려 줄 때 사용해요. 변경 전에 상태 영역을 화면에 마련해 두세요.',
    prompt: '관심 항목 버튼을 누르면 초점은 버튼에 둔 채 저장 결과를 알려 줘. 미리 만들어 둔 role="status" 영역의 문구를 갱신해 줘.',
    keywords: ['aria-live','status','스크린리더 알림','동적 상태','접근성 알림'],
    source: { label:'MDN · ARIA 라이브 영역', url:'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions' }
  },
  {
    id: 'a11y-motion', name: '모션 줄이기', en: 'Reduced Motion',
    description: '움직임을 줄이려는 사용자 설정에 맞춰 불필요한 이동이나 확대 효과를 최소화하는 방식.',
    usage: '단계가 바뀌었음을 보여 주는 화면에서 이동 애니메이션을 줄여도, 완료 상태와 다음 단계는 분명하게 전달하세요.',
    prompt: '단계 표시기의 움직임을 prefers-reduced-motion에 맞춰 줘. 모션을 줄여도 도착한 단계는 색과 글자로 확인할 수 있게 해 줘.',
    keywords: ['동작 줄이기','애니메이션','모션 감소','prefers-reduced-motion'],
    source: { label:'MDN · 모션 감소 미디어 쿼리', url:'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion' }
  }
]

export const accessibilityTerms = records.map(term => ({...term, kind:term.id, category:'웹 접근성'}))
