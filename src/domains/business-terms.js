const sba = 'https://legacy.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point'

const records = [
  {
    id: 'biz-4p', name: '4P 마케팅 믹스', en: 'Marketing Mix · 4Ps',
    description: '고객에게 무엇을 제공할지 제품(Product), 가격(Price), 유통(Place), 촉진(Promotion)의 네 결정으로 정리하는 방법.',
    usage: '드립백 커피의 구성을 먼저 정한 뒤 가격과 판매처, 알리는 방법을 맞춰 보세요. 같은 상품도 정기배송으로 팔 때와 매장에서 한 번에 팔 때 필요한 전략이 달라져요.',
    prompt: '드립백 커피의 4P를 제품 구성, 판매 가격, 구매 채널, 홍보 방식으로 나눠 줘. 각 선택이 목표 고객의 어떤 필요와 맞는지 한 문장씩 적어 줘.',
    keywords: ['4P','4Ps','4피','사피','포피','마케팅믹스','제품','가격','유통','촉진','판매촉진','마케팅 전략'],
    source: {label:'OpenStax 마케팅 믹스와 4P',url:'https://openstax.org/books/principles-marketing/pages/1-2-the-marketing-mix-and-the-4ps-of-marketing'}
  },
  {
    id: 'biz-stp', name: 'STP 전략', en: 'Segmentation · Targeting · Positioning',
    description: '시장을 나누고(S), 집중할 고객을 고른 뒤(T), 그 고객에게 어떤 차이로 기억될지 정하는(P) 과정.',
    usage: '커피를 집에서 편하게 마시려는 고객과 선물하려는 고객은 다른 기준으로 골라요. 누구를 택했는지에 맞춰 장점을 표현해 보세요.',
    prompt: '커피 구매자를 구매 목적으로 나누고, 한 집단을 목표 고객으로 선택해 줘. 그들이 대안과 비교할 때 기억할 한 문장을 제안해 줘.',
    keywords: ['에스티피','시장 세분화','타기팅','타겟팅','표적시장','포지셔닝','STP'],
    source: {label:'OpenStax 시장 세분화·표적시장·포지셔닝',url:'https://openstax.org/books/principles-marketing/pages/5-chapter-summary'}
  },
  {
    id: 'biz-swot', name: 'SWOT 분석', en: 'SWOT Analysis',
    description: '사업 내부의 강점·약점과 외부 환경의 기회·위협을 네 칸에 나눠 살피는 분석.',
    usage: '로스팅 경력은 우리 안에 있는 강점이고 원두 시세 상승은 밖에서 오는 위협이에요. 요인마다 다음에 할 일을 한 가지씩 적으면 의사결정에 활용할 수 있어요.',
    prompt: '동네 커피점의 관찰 내용을 강점, 약점, 기회, 위협으로 분류해 줘. 각 요인의 근거와 대응 아이디어를 한 가지씩 연결해 줘.',
    keywords: ['스왓','스워트','강점','약점','기회','위협','환경 분석'],
    source: {label:'OpenStax 마케팅 계획과 SWOT',url:'https://openstax.org/books/principles-marketing/pages/2-3-purpose-and-structure-of-the-marketing-plan'}
  },
  {
    id: 'biz-3c', name: '3C 분석', en: 'Customer · Company · Competitor',
    description: '고객의 선택 기준, 우리 회사의 역량, 경쟁 대안의 특성을 함께 살펴 전략을 찾는 방법.',
    usage: '고객이 신선도를 중시하고 우리 가게가 소량 로스팅을 잘한다면, 대안이 제공하는 신선도도 조사해 차별점을 확인해요.',
    prompt: '드립백 시장을 고객·자사·경쟁사로 나눠 조사 질문을 짜 줘. 세 관점을 연결해 고객이 우리를 고를 이유에 대한 가설을 작성해 줘.',
    keywords: ['3C','쓰리씨','삼씨','경쟁사 분석','자사 분석','고객 분석','전략 삼각형'],
    source: {label:'오마에 겐이치의 전략 삼각형 논문',url:'https://doi.org/10.1016/S0263-2373(82)80016-9'}
  },
  {
    id: 'biz-value', name: '가치 제안', en: 'Value Proposition',
    description: '특정 고객이 해결하려는 문제나 얻고 싶은 결과를 우리 제품이 어떻게 충족하는지 설명한 약속.',
    usage: '패키지의 구성품만 나열하기 전에 고객이 무엇을 더 편하게 할 수 있는지 짚어 보세요. 선물 고객이라면 고르는 수고와 포장 시간이 기준일 수 있어요.',
    prompt: '고객이 하려는 일과 겪는 불편을 먼저 적고, 드립백 선물 세트가 주는 이점을 연결해 가치 제안 한 문장으로 작성해 줘.',
    keywords: ['밸류 프로포지션','고객 가치','가치제안','혜택','페인포인트'],
    source: {label:'Strategyzer 가치 제안 캔버스',url:'https://www.strategyzer.com/library/the-value-proposition-canvas'}
  },
  {
    id: 'biz-canvas', name: '비즈니스 모델 캔버스', en: 'Business Model Canvas',
    description: '누구에게 어떤 가치를 어떻게 전달하고 수익을 얻는지, 사업의 작동 방식을 아홉 칸에 담는 도구.',
    usage: '커피 구독 서비스를 기획한다면 고객과 가치 제안에서 시작해 유통 채널, 협력사, 비용과 수입 사이의 연결을 확인해 보세요.',
    prompt: '드립백 구독 사업의 비즈니스 모델 캔버스 아홉 칸을 채워 줘. 각 칸에 한 가지 가설을 넣고 서로 충돌하는 가정이 있는지 짚어 줘.',
    keywords: ['BMC','비즈니스모델','사업 모델','비즈니스캔버스','비엠씨'],
    source: {label:'Strategyzer 비즈니스 모델 캔버스',url:'https://www.strategyzer.com/library/what-is-a-business-model'}
  },
  {
    id: 'biz-costs', name: '고정비와 변동비', en: 'Fixed and Variable Costs',
    description: '일정한 기간과 조업 범위에서 판매량이 달라져도 총액이 유지되는 비용과, 수량에 따라 총액이 변하는 비용.',
    usage: '월 임대료와 상자당 원두·포장 비용을 나눠 보세요. 이번 달에 10상자를 더 팔 때 추가로 드는 비용을 파악할 수 있어요.',
    prompt: '드립백 판매량을 조절하면 월 고정비, 총변동비, 총비용이 어떻게 바뀌는지 계산해 줘. 단위당 변동비가 일정한 범위에서 비교해 줘.',
    keywords: ['고정비','변동비','비용 구조','원가','고정원가','변동원가'],
    source: {label:'미국 중소기업청 고정비와 변동비',url:sba}
  },
  {
    id: 'biz-margin', name: '공헌이익', en: 'Contribution Margin',
    description: '매출에서 변동비를 뺀 금액. 고정비를 충당하고 그 뒤 이익을 만드는 데 기여하는 몫이에요.',
    usage: '커피 한 상자의 판매가와 상자당 변동비를 비교하면 할인할 때 한 상자가 고정비를 얼마나 더 부담할 수 있는지 볼 수 있어요.',
    prompt: '드립백 한 상자의 가격에서 상자당 변동비를 빼 단위당 공헌이익을 계산해 줘. 판매가를 낮추면 값이 어떻게 달라지는지 보여 줘.',
    keywords: ['한계이익','공헌마진','단위당 공헌이익','매출','변동비'],
    source: {label:'OpenStax 관리회계 공헌이익',url:'https://openstax.org/books/principles-managerial-accounting/pages/3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin'}
  },
  {
    id: 'biz-bep', name: '손익분기점', en: 'Break-even Point',
    description: '매출과 총비용이 같아지는 지점. 단일 상품의 단위당 공헌이익이 양수라면 고정비를 그 금액으로 나눠 필요한 판매량을 구해요.',
    usage: '한 달 고정비를 충당하려면 드립백을 최소 몇 상자 팔아야 하는지 추산할 때 써요. 낱상자로 팔면 계산값을 올림해 손실이 없는 최소 정수 수량을 잡아요.',
    prompt: '월 고정비, 상자당 판매가와 변동비를 입력받아 손익분기 판매량을 계산해 줘. 단위당 공헌이익이 0 이하이면 판매량만 늘려서 고정비를 충당할 수 없다고 표시해 줘.',
    keywords: ['BEP','브레이크이븐','손익분기','본전','고정비 회수'],
    source: {label:'미국 중소기업청 손익분기점 계산',url:sba}
  },
  {
    id: 'biz-cac', name: '고객획득비용', en: 'Customer Acquisition Cost · CAC',
    description: '일정 기간 고객 획득을 위해 지출한 비용을 그 기간에 확보한 신규 고객 수로 나눈 평균 비용.',
    usage: '월간 홍보·영업 비용과 처음 주문한 고객 수를 같은 범위로 집계해요. 기존 고객의 반복 주문은 신규 고객 수에서 제외해요.',
    prompt: '이번 달 고객 획득용 광고비와 영업비를 합산하고, 신규 구매자 수로 나눠 1인당 획득비용을 보여 줘. 신규 구매자가 0명인 경우도 처리해 줘.',
    keywords: ['CAC','고객 획득 비용','고객유치비용','신규 고객','고객획득단가','씨에이씨'],
    source: {label:'Stripe 고객획득비용 계산',url:'https://stripe.com/resources/more/what-is-the-cac-payback-period'}
  },
  {
    id: 'biz-ltv', name: '고객생애가치', en: 'Customer Lifetime Value · LTV',
    description: '고객 한 명과 거래를 유지하는 동안 예상하는 경제적 가치. 사용한 기준이 매출인지 이익인지 밝혀 비교해요.',
    usage: '구독 사업은 평균 월 매출총이익과 예상 유지 개월을 곱해 총이익 기준의 생애가치를 간단히 추정할 수 있어요. 유지 기간을 바꾸며 가정에 따른 차이를 확인해요.',
    prompt: '고객 1인당 월 평균 매출총이익과 평균 유지 개월로 할인 전 LTV를 추정해 줘. 획득비용을 차감하기 전의 추정액이라는 가정을 함께 적어 줘.',
    keywords: ['LTV','CLV','고객 생애 가치','고객평생가치','엘티브이','구독 유지'],
    source: {label:'Stripe 고객생애가치 계산 방식',url:'https://stripe.com/resources/more/customer-lifetime-value'}
  },
  {
    id: 'biz-kpi', name: '핵심성과지표', en: 'Key Performance Indicator · KPI',
    description: '사업 목표에 얼마나 가까워졌는지 판단하기 위해 중요하게 추적하는 지표.',
    usage: '이번 달 목표가 재구매라면, 지난달 구매자 가운데 이번 달 다시 구매한 사람의 비율을 정해 둔 목표와 비교해요. 지표 정의와 측정 주기도 같이 기록해요.',
    prompt: '드립백 재구매 개선을 위한 월간 KPI를 정의해 줘. 지표 이름, 분자·분모, 데이터 집계 기간, 목표치와 실제 값을 함께 보여 줘.',
    keywords: ['KPI','핵심 성과 지표','케이피아이','달성률','지표 관리'],
    source: {label:'GOV.UK 서비스 성과지표 설정',url:'https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service'}
  }
]

export const businessTerms = records.map(term => ({ ...term, kind: term.id, category: '경영·마케팅' }))
