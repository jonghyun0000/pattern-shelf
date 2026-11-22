const records = [
  {
    id: 'product-funnel', name: '전환 퍼널', en: 'Conversion Funnel',
    description: '정해 둔 단계를 차례로 통과한 사용자가 각 단계에 몇 명 남는지 보여 주는 분석 방법.',
    usage: '패턴서가를 방문한 사람이 용어를 열고 북마크까지 남기는 과정을 살펴보세요. 어느 단계에서 많이 떠나는지 알면 먼저 고칠 화면을 고르기 쉬워요.',
    prompt: '방문 → 상세 열기 → 북마크 순서로 통과한 고유 사용자 수를 보여 줘. 각 단계에 직전 단계 대비 이탈 인원과 이탈률도 표시해 줘.',
    keywords: ['퍼널','전환율','깔때기','이탈','이탈률','분석','funnel'],
    source: {label:'Google Analytics 퍼널 탐색',url:'https://support.google.com/analytics/answer/9327974?hl=ko'}
  },
  {
    id: 'product-wireframe', name: '와이어프레임', en: 'Wireframe',
    description: '화면에 무엇을 놓고 어떤 순서로 읽게 할지 단순한 선과 상자로 정리한 설계도.',
    usage: '같은 사전을 목록으로 보여 줄지 격자로 보여 줄지 정할 때 써요. 콘텐츠의 위치를 빠르게 바꿔 보며 필요한 자리를 확인할 수 있어요.',
    prompt: '개발 용어 사전의 와이어프레임을 만들어 줘. 목록형과 격자형 두 안에 같은 제목, 검색, 용어 영역을 배치해서 한 화면에서 비교하게 해 줘.',
    keywords: ['화면 설계','스케치','목업','뼈대','로우파이','레이아웃'],
    source: {label:'Figma 와이어프레임 안내',url:'https://www.figma.com/resource-library/what-is-wireframing/'}
  },
  {
    id: 'product-prototype', name: '프로토타입', en: 'Prototype',
    description: '제품의 아이디어나 사용 과정을 직접 시험해 볼 수 있도록 만든 시제품.',
    usage: '용어 검색에서 상세 화면을 거쳐 저장하는 과정이 자연스러운지 개발 전에 확인할 수 있어요. 검증할 행동 한 가지에 맞춰 필요한 화면만 연결해 보세요.',
    prompt: '샘플 용어 하나로 검색 결과, 상세, 저장 완료 화면을 연결한 클릭형 프로토타입을 만들어 줘. 실제 서버에 저장하지 않고 처음부터 다시 실행할 수 있게 해 줘.',
    keywords: ['시제품','프로토타이핑','클릭형','화면 연결'],
    source: {label:'GOV.UK 프로토타입 가이드',url:'https://www.gov.uk/service-manual/design/making-prototypes'}
  },
  {
    id: 'product-flow', name: '사용자 흐름', en: 'User Flow',
    description: '사용자가 목표에 도달하기까지 거치는 단계와 선택에 따른 갈림길을 표현한 그림.',
    usage: '사용자가 용어를 찾으려는데 검색 결과가 없을 때는 어디로 가는지 그려 보세요. 성공 경로만 그렸을 때 놓치기 쉬운 되돌아가는 길도 확인할 수 있어요.',
    prompt: '사전 검색의 사용자 흐름을 그려 줘. 검색 결과가 있으면 상세 보기로, 없으면 검색어 수정으로 이어지게 하고 두 갈래를 함께 보여 줘.',
    keywords: ['유저 플로우','유저플로우','사용자 여정','흐름도','분기'],
    source: {label:'Figma 사용자 흐름 안내',url:'https://www.figma.com/resource-library/user-flow/'}
  },
  {
    id: 'product-conversion', name: '전환율', en: 'Conversion Rate',
    description: '측정 대상 중 미리 정한 목표 행동을 완료한 비율. 사용자 기준이라면 완료한 사람 수를 전체 대상자 수로 나눠요.',
    usage: '방문자 100명 중 몇 명이 첫 용어를 저장했는지 계산할 때 유용해요. 같은 사람이 두 번 저장해도 사용자 기준 전환에서는 한 명으로 셉니다.',
    prompt: '지난주 방문자 중 첫 북마크를 남긴 고유 사용자 비율을 계산해 줘. 목표 행동과 기간, 분자와 분모를 숫자 옆에 표시해 줘.',
    keywords: ['CVR','성과 지표','비율','목표 행동','전환'],
    source: {label:'Google Analytics 사용자 기준 주요 이벤트 비율',url:'https://support.google.com/analytics/answer/12922540?hl=ko'}
  },
  {
    id: 'product-retention', name: '리텐션', en: 'Retention',
    description: '같은 시점에 시작한 사용자 집단 중 지정한 시점에 다시 돌아와 활동한 사람의 비율.',
    usage: '첫 방문일이 같은 100명 중 정확히 1일, 7일, 30일 뒤에 다시 용어를 열어 본 사람이 몇 명인지 비교할 수 있어요. 무엇을 활동으로 셌는지도 함께 적어 주세요.',
    prompt: '가입일이 같은 사람을 묶어 D1, D7, D30 리텐션을 보여 줘. 각 날짜에 용어를 다시 연 고유 사용자 수를 최초 가입자 수로 나눠 줘.',
    keywords: ['재방문','유지율','코호트','재방문율','잔존율'],
    source: {label:'Google Analytics 유지율 보고서',url:'https://support.google.com/analytics/answer/11004084?hl=ko'}
  },
  {
    id: 'product-ab', name: 'A/B 테스트', en: 'A/B Testing',
    description: '사용자를 무작위로 나눠 서로 다른 버전을 보여 주고, 미리 정한 지표로 차이를 비교하는 실험.',
    usage: '북마크 버튼의 문구를 바꿨을 때 저장 비율이 달라지는지 실험할 수 있어요. 예시의 관측값은 결과를 읽는 연습용이며, 실제 판단에는 표본 규모와 불확실성도 필요해요.',
    prompt: '북마크 버튼 문구 두 가지를 비교하는 실험을 설계해 줘. 사용자 단위 무작위 배정, 주요 지표, 실험 기간을 정하고 두 그룹의 결과를 비교하게 해 줘.',
    keywords: ['AB테스트','에이비 테스트','실험','대조군','실험군','변형'],
    source: {label:'Firebase A/B 테스팅',url:'https://firebase.google.com/docs/ab-testing?hl=ko'}
  },
  {
    id: 'product-event', name: '이벤트 추적', en: 'Event Tracking',
    description: '사용자가 수행한 행동에 이름을 붙이고, 분석에 필요한 추가 정보를 함께 기록하는 방법.',
    usage: '상세 화면을 열었는지, 북마크를 눌렀는지 구분해 기록하면 기능이 실제로 어떻게 쓰이는지 알 수 있어요. 어떤 용어에 대한 행동인지 용어 ID를 함께 남기면 돼요.',
    prompt: '용어를 열면 term_open, 북마크를 추가하면 bookmark_add 이벤트를 기록해 줘. term_id를 함께 남기고 테스트 화면에서 순서대로 확인하게 해 줘.',
    keywords: ['이벤트 트래킹','행동 로그','분석 이벤트','이벤트 로깅','트래킹'],
    source: {label:'Google Analytics 이벤트 설정',url:'https://developers.google.com/analytics/devguides/collection/ga4/events?hl=ko'}
  }
]

export const productTerms = records.map(term => ({...term, kind:term.id, category:'기획·분석'}))
