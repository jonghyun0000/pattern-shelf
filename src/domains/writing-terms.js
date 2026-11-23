const sba = 'https://www.sba.gov/counseling/plan-your-business/'
const sequoia = 'https://sequoiacap.com/article/writing-a-business-plan'
const records = [
  {
    id: 'writing-plan', name: '사업계획서', en: 'Business Plan',
    description: '누구의 어떤 문제를 해결하고, 어떻게 고객을 만나 수익을 내며, 어떤 자원으로 실행할지 정리한 문서.',
    usage: '동네 서점 구독 서비스를 시작한다면 책 선정 방식만큼 첫 고객을 만날 곳, 구독료, 준비 비용도 중요해요. 목차에서 항목을 골라 각 부분이 답하는 질문을 살펴보세요.',
    prompt: '동네 서점의 책 구독 서비스 사업계획서를 써 줘. 고객 문제, 해결책, 판매 계획, 수익과 비용으로 목차를 나누고 확인된 사실과 검증할 가정을 구분해 줘.',
    keywords: ['창업','사업 기획서','사업 계획','비즈니스 플랜','자금 조달','목차'],
    source: {label:'미국 중소기업청 사업계획서 작성 안내',url:sba}
  },
  {
    id: 'writing-lead-first', name: '두괄식', en: 'Main Point First',
    description: '결론이나 핵심 제안을 먼저 말하고 그 뒤에 이유와 근거를 붙이는 글의 구성 방식.',
    usage: '승인받을 내용을 첫 문장에 두면 독자는 나머지 근거를 어떤 관점에서 읽을지 알 수 있어요. 예시에서 결론을 앞으로 옮겨도 제안과 수치가 그대로인지 확인해 보세요.',
    prompt: '이 시범 운영 제안의 결론을 첫 문장에 놓고, 뒤에 고객 조사와 모집 현황을 붙여 줘. 원문의 수치와 의미는 유지해 줘.',
    keywords: ['두괄식 문장','미괄식','결론 먼저','핵심 먼저','보고서','BLUF'],
    source: {label:'Digital.gov 핵심을 먼저 배치하는 글쓰기',url:'https://digital.gov/guides/plain-language/principles/organize'}
  },
  {
    id: 'writing-bullets', name: '개조식', en: 'Itemized Writing',
    description: '내용을 짧은 항목으로 나누고 번호나 글머리표 등을 사용해 요점을 드러내는 서술 방식.',
    usage: '모집 대상, 기간, 정원처럼 한눈에 비교해야 하는 조건을 쓸 때 유용해요. 항목마다 같은 기준으로 문장을 나누고 단위와 조건을 빠뜨리지 마세요.',
    prompt: '아래 모집 공지를 대상, 기간, 정원 세 항목의 개조식으로 바꿔 줘. 각 항목은 한 줄로 쓰고 원문의 숫자와 대상을 유지해 줘.',
    keywords: ['개조식 문장','불릿','글머리표','항목식','서술형','목록','bullet points'],
    source: {label:'Digital.gov 목록으로 정보를 정리하는 방법',url:'https://digital.gov/guides/plain-language/design'}
  },
  {
    id: 'writing-summary', name: '사업 요약', en: 'Executive Summary',
    description: '사업의 대상, 제공 가치, 수익 방식과 핵심 실행 계획을 의사결정자가 빠르게 파악할 수 있도록 압축한 부분.',
    usage: '본문에 적어 둔 고객 문제, 구독료와 시범 목표를 한 문단으로 줄여 보세요. 요약에 나온 숫자는 본문의 근거와 일치해야 해요.',
    prompt: '이 사업계획서의 요약을 한 문단으로 써 줘. 누구에게 무엇을 얼마에 제공하고 어떤 가설부터 검증할지 포함하고, 본문에 없는 성과는 추가하지 마.',
    keywords: ['사업 개요','요약문','경영진 요약','핵심 요약','이그제큐티브 서머리'],
    source: {label:'미국 중소기업청 사업계획서 요약 안내',url:sba}
  },
  {
    id: 'writing-problem', name: '문제 정의', en: 'Problem Statement',
    description: '어떤 고객이 어느 상황에서 어떤 어려움을 겪으며, 그 어려움을 어떻게 확인했는지 구체화하는 일.',
    usage: '“책 구독 앱이 필요하다”라고 쓰면 해결책부터 정해져요. 퇴근 후 책을 고르는 직장인의 행동과 인터뷰에서 들은 불편을 따로 적어 보세요.',
    prompt: '서점 이용자 인터뷰를 바탕으로 고객, 상황, 겪는 불편을 담은 문제 정의를 한 문장으로 작성해 줘. 각 진술에 근거가 있는지도 표시해 줘.',
    keywords: ['문제 인식','고객 문제','페인 포인트','고객 불편','문제 진술'],
    source: {label:'세쿼이아의 사업계획서 문제 정의 안내',url:sequoia}
  },
  {
    id: 'writing-solution', name: '해결 방안', en: 'Proposed Solution',
    description: '제품이나 서비스의 어떤 작동 방식이 고객의 문제를 어떻게 줄여 주는지 설명한 제안.',
    usage: '책을 고르는 시간이 문제라면 취향 질문 세 개로 후보를 한 권으로 좁히는 과정을 보여 주세요. 시간이 실제로 줄었는지는 시범 운영에서 확인할 수 있어요.',
    prompt: '책 선택에 시간이 오래 걸린다는 문제에 대해 고객이 겪는 불편, 제안 기능, 기대 변화와 이를 측정할 방법을 연결해 줘.',
    keywords: ['솔루션','문제 해결','실현 가능성','해결책','제품 제안'],
    source: {label:'세쿼이아의 사업계획서 솔루션 안내',url:sequoia}
  },
  {
    id: 'writing-market', name: '시장 규모', en: 'TAM · SAM · SOM',
    description: '전체 수요(TAM), 현재 조건으로 서비스할 수 있는 시장(SAM), 그중 일정 기간에 확보할 수 있는 시장(SOM)으로 기회를 나눠 추정하는 방법.',
    usage: '동일한 연간 구독료를 기준으로 전체 독자 수, 배송 가능 지역의 독자 수, 첫해에 확보할 고객 수를 차례로 좁혀 보세요. 카드의 인원은 계산용 가정이에요.',
    prompt: '책 구독 시장을 TAM, SAM, SOM으로 나눠 줘. 고객 수 × 연간 구독료로 같은 기간과 단위를 사용하고, 각 범위를 좁힌 조건과 가정의 출처를 적어 줘.',
    keywords: ['시장규모','탐삼솜','목표 시장','전체 시장','유효 시장','수익 시장','타깃 시장','시장 추정'],
    source: {label:'보스턴대학교 혁신센터 시장 규모 산정 안내',url:'https://www.bu.edu/innovate/programs-competitions/innovation-pathway/details/applying-to-the-innovation-pathway-step-3-opportunity-sizing/'}
  },
  {
    id: 'writing-competition', name: '경쟁 분석', en: 'Competitive Analysis',
    description: '같은 고객 문제를 해결하는 다른 사업이나 대안을 같은 기준으로 비교해 강점과 빈틈을 찾는 과정.',
    usage: '서점 구독의 대안에는 온라인 단권 구매나 도서관 대출도 있어요. 예시 표에서 책 선택 방식과 이용 방식 두 기준으로 비교해 보세요.',
    prompt: '책 구독, 온라인 단권 구매, 도서관 대출을 책 선택 방식과 이용 방식으로 비교해 줘. 같은 행에는 같은 기준을 적용하고, 확인이 필요한 내용은 표시해 줘.',
    keywords: ['경쟁사','경쟁자','대체재','차별화','경쟁 환경','경쟁사 분석'],
    source: {label:'미국 중소기업청 시장 조사와 경쟁 분석',url:sba}
  },
  {
    id: 'writing-revenue', name: '수익 모델', en: 'Revenue Model',
    description: '어떤 고객이 무엇에 대해 얼마를 어떤 주기로 지불할지 정해 매출이 발생하는 구조를 설명한 것.',
    usage: '같은 서점이라도 매달 구독료를 받는 경우와 한 번씩 판매하는 경우는 매출의 계산 단위가 달라요. 예시에서 이용자 수와 판매 건수를 구분해 보세요.',
    prompt: '서점의 월 정액 구독과 단권 판매 수익 모델을 비교해 줘. 돈을 내는 사람, 과금 단위, 월매출 계산식과 가정을 표에 넣어 줘.',
    keywords: ['수익모델','수익 구조','매출 모델','과금','BM','구독료','매출원'],
    source: {label:'미국 중소기업청 수익원 작성 안내',url:sba}
  },
  {
    id: 'writing-gtm', name: '시장 진입 전략', en: 'Go-to-Market Strategy',
    description: '초기 고객층을 정하고 어떤 메시지와 판매 경로로 제품을 소개해 첫 구매를 이끌지 세운 계획.',
    usage: '동네 직장인과 독서 모임은 모이는 곳과 구매 이유가 달라요. 고객층을 바꿔 홍보 채널에서 가입까지 이어지는 경로를 확인해 보세요.',
    prompt: '책 구독 서비스의 초기 고객을 하나 정하고, 그 고객이 자주 찾는 채널에서 구독 결제까지 이어지는 시장 진입 전략을 짜 줘. 첫 달에 확인할 지표 하나도 골라 줘.',
    keywords: ['GTM','고투마켓','출시 전략','판매 채널','시장 진출','고객 확보'],
    source: {label:'Asana 시장 진입 전략 가이드',url:'https://asana.com/resources/go-to-market-gtm-strategy'}
  },
  {
    id: 'writing-milestone', name: '마일스톤', en: 'Milestone',
    description: '프로젝트의 중요한 결과나 의사결정이 완료됐음을 확인하는 이정표.',
    usage: '“시범 서점 모집”이라는 활동에 “협약서 3건 서명 완료”처럼 달성 기준을 붙여 보세요. 기준을 충족한 시점이 마일스톤이에요.',
    prompt: '책 구독 출시까지의 마일스톤을 정해 줘. 각 이정표에 목표 시점, 완료 여부를 판단할 수 있는 증거와 담당자를 붙여 줘.',
    keywords: ['이정표','단계별 목표','실행 일정','로드맵','완료 기준'],
    source: {label:'Asana 마일스톤 안내',url:'https://asana.com/resources/project-milestones'}
  },
  {
    id: 'writing-forecast', name: '재무 추정', en: 'Financial Projections',
    description: '가격, 판매량, 비용 등 가정을 바탕으로 앞으로의 매출과 비용, 손익이나 현금 흐름을 예상하는 일.',
    usage: '구독자 수를 바꿔 한 달의 예상 매출과 비용이 얼마나 달라지는지 확인해 보세요. 예상 손익은 비용의 범위와 판매량 가정에 따라 달라져요.',
    prompt: '월 구독료 2만 원, 구독자당 월 변동비 1만 2천 원, 월 고정비 40만 원으로 구독자 수에 따른 월매출, 비용, 단순 추정 손익 표를 만들어 줘. 계산식과 제외 항목을 표시해 줘.',
    keywords: ['손익 추정','추정 손익','재무 계획','예상 매출','매출 예측','재무추정','자금 계획'],
    source: {label:'미국 중소기업청 재무 추정 작성 안내',url:sba}
  }
]

export const writingTerms = records.map(term => ({ ...term, kind: term.id, category: '사업계획서·문서' }))
