import React, { useState } from 'react'
import './strategy-lab-examples.css'

const range = (label,min,max,step,unit='') => ({label,min,max,step,unit})
const choice = (label,options) => ({label,options})
const n = value => new Intl.NumberFormat('ko-KR',{maximumFractionDigits:2}).format(value)
const percent = x => n(x)+'%'
const midpoint = (a,b) => (b-a)/((a+b)/2)
const point = (title,show,reason,metrics) => ({title,show,reason,metrics})
const matrix = (title,show,reason,cells,mark,legend) => ({title,show,reason,cells,mark,legend})

const forceCases=[
  ['기존 경쟁','유사 업체의 할인','같은 고객층을 두고 할인 경쟁이 늘면 판매 단가에 압력이 생깁니다. 가격 변화를 확인하세요.'],
  ['신규 진입','초기 투자 하락','공용 주방으로 초기 투자가 줄면 진입이 쉬워질 수 있습니다. 신규 사업자 수를 확인하세요.'],
  ['대체재','간편식 선택','같은 저녁 식사를 즉석식품으로 해결한다면 다른 방식의 대체재가 가격 상한에 영향을 줍니다.'],
  ['구매자','대형 발주처 집중','몇 곳이 주문 대부분을 차지하면 단가 협상력이 커질 수 있습니다. 상위 고객 비중을 확인하세요.'],
  ['공급자','원재료 공급처 집중','대체 조달처가 적으면 매입 단가 인상에 대응하기 어렵습니다. 공급처 전환 비용을 확인하세요.']
]
const actions=[
  ['제거','종이 티켓 발권','발권 인쇄와 수령 대기 부담을 없앨 수 있지만 스마트폰을 쓰지 않는 고객의 대체 수령 방식을 확인해야 합니다.'],
  ['감소','기본 인쇄 안내물','모든 관객에게 나눠 주던 인쇄물을 신청자에게만 제공할 때 폐기량과 접근성을 함께 확인합니다.'],
  ['증가','공연 전 음향 안내','음향 관련 안내를 강화하면 초행 관객이 좌석 특성을 파악하는 데 도움이 되는지 시험할 수 있습니다.'],
  ['창조','리허설 관람권','기존에 제공하지 않던 리허설 관람을 도입할 때 고객 수요와 공연팀의 운영 부담을 확인합니다.']
]
const stages=[
  ['도입','인지와 첫 구매','판매 규모가 작고 첫 사용자를 확보하는 시점입니다. 왜 시도하고 어디서 알게 되는지 살펴봅니다.'],
  ['성장','확장과 경쟁 대응','판매 증가 속도가 빨라지고 경쟁사가 유입되는 상황입니다. 확장 과정에서 품질을 유지할 수 있는지 확인합니다.'],
  ['성숙','유지와 차별화','판매 증가 속도가 낮아지고 기존 고객 유지가 중요해지는 상황입니다. 재구매와 대안 전환을 함께 봅니다.'],
  ['쇠퇴','유지·수확·철수','여러 기간에 걸쳐 수요가 줄고 대체재 채택이 늘었습니다. 특정 고객군을 유지할 가치와 철수 비용을 비교합니다.']
]

const labs={
  bcg:{
    title:'생활용품 사업의 위치', inputs:[range('자사 점유율',5,60,5,'%'),range('최대 경쟁사 점유율',5,60,5,'%'),range('시장 성장률',0,30,1,'%')],
    presets:[['빠른 성장',[30,20,15]],['선두 추격',[15,30,15]],['성숙 시장',[30,20,3]]],
    read([ours,rival,growth]){
      const relative=ours/rival, mark=(growth>=10?0:2)+(relative>=1?1:0)
      const cells=['물음표','스타','저성장·낮은 점유','캐시카우']
      return matrix('가상 사업',cells[mark],'상대점유율 '+n(ours)+' ÷ '+n(rival)+' = '+n(relative)+'배, 성장률 '+percent(growth)+'입니다. 여기서는 1배와 성장률 10%를 예시 경계로 사용합니다.',cells,mark,'상단은 성장률 높음 · 오른쪽은 상대점유율 높음')
    }
  },
  ansoff:{
    title:'커피 회사의 성장 방향',inputs:[choice('상품',['기존','신규']),choice('시장',['기존','신규'])],presets:[['현재 고객 심화',[0,0]],['신제품 출시',[1,0]],['신시장 진출',[0,1]],['다각화',[1,1]]],
    read([product,market]){const cells=['시장 침투','제품 개발','시장 개발','다각화'],mark=market*2+product;const reasons=['기존 원두를 현재 고객이 더 자주 사도록 정기 재주문을 제안합니다.','기존 고객군에 새로 개발한 커피 농축액을 제안합니다.','현재 원두를 지금까지 판매하지 않은 지역의 고객에게 제공합니다.','새 지역의 숙박업체에 새로 개발한 객실용 음료를 제안합니다.'];return matrix('성장 대안',cells[mark],reasons[mark],cells,mark,'아랫줄은 신규 시장 · 오른쪽은 신규 상품')}
  },
  forces:{
    title:'반찬 배송의 산업 구조',inputs:[choice('살펴볼 힘',forceCases.map(v=>v[0]))],presets:[['소비 대안',[2]],['조달 조건',[4]],['가격 경쟁',[0]]],
    read([k]){const [title,show,reason]=forceCases[k];return {...point(title,show,reason),list:forceCases.map(x=>x[0]),active:k}}
  },
  chain:{
    title:'유리컵 배송의 주문당 비용',inputs:[range('포장비',500,2500,100,'원'),range('파손 대응 기대비',0,3500,100,'원')],presets:[['기존 포장',[1000,1800]],['보강 포장',[1500,600]],['과잉 포장',[2400,600]]],
    read([pack,after]){const delta=pack+after-2800;return point('포장 + 사후 서비스',n(pack+after)+'원','주문당 포장비 '+n(pack)+'원과 파손 대응 기대비 '+n(after)+'원의 합입니다. 기존 총비용 2,800원 대비 '+(delta===0?'같습니다.':n(Math.abs(delta))+'원 '+(delta>0?'증가합니다.':'감소합니다.')),[['포장',n(pack)+'원'],['사후 서비스',n(after)+'원']])}
  },
  vrio:{
    title:'전용 배차 데이터의 조건',inputs:['가치가 있는가','희소한가','모방이 어려운가','활용 조직이 있는가'].map(label=>choice(label,['아니오','예'])),presets:[['데이터만 확보',[1,1,1,0]],['활용 체계 구축',[1,1,1,1]],['쉽게 복제',[1,1,0,1]]],
    read(v){const no=v.indexOf(0),idx=no<0?4:no;const out=['경쟁 열위','경쟁 동등','일시적 우위','미활용 우위','지속 우위 가능'];const reasons=['가치 있는 기회 활용이나 위협 완화에 연결되는지부터 확인합니다.','가치는 있지만 다른 경쟁사도 널리 가진다면 이 자원만으로 차별화하기 어렵습니다.','희소하더라도 쉽게 모방하면 이점이 오래 유지되기 어렵습니다.','가치 있고 모방이 어려워도 배차 의사결정에 활용할 인력과 절차가 필요합니다.','네 조건을 충족하는 가정입니다. 시장과 경쟁자의 역량이 바뀌는지 계속 확인합니다.'];return {...point('가상 조건 판정',out[idx],reasons[idx]),metrics:v.map((x,i)=>[['V','R','I','O'][i],x?'예':'아니오'])}}
  },
  rfm:{
    title:'최근 90일 구매 기록',inputs:[range('마지막 구매 후',0,90,1,'일'),range('구매 횟수',1,15,1,'회'),range('누적 구매액',1,50,1,'만 원')],presets:[['최근 단골',[3,8,25]],['오래된 고액 고객',[70,6,30]],['첫 구매',[1,1,2]]],
    read([days,count,money]){const r=days<=7?3:days<=30?2:1,f=count>=5?3:count>=2?2:1,m=money>=20?3:money>=5?2:1;return point('예시 R·F·M 점수',[r,f,m].join(' · '),'최근 '+days+'일 전, '+count+'회, '+money+'만 원입니다. R 기준은 7일·30일 이내, F는 5회·2회 이상, M은 20만·5만 원 이상을 각각 3점·2점으로 두고 나머지는 1점으로 둔 예시입니다.',[['최근성',r+'점'],['빈도',f+'점'],['금액',m+'점']])}
  },
  gross:{
    title:'한 달 매출과 원가',inputs:[range('매출',500,2000,50,'만 원'),range('매출원가',100,1500,50,'만 원')],presets:[['기준',[1000,650]],['매입가 상승',[1000,800]],['할인 판매',[850,650]]],
    read([sales,cost]){return point('매출총이익률',percent((sales-cost)/sales*100),'매출총이익 '+n(sales-cost)+'만 원 ÷ 매출 '+n(sales)+'만 원 × 100입니다. 판매관리비 등은 여기에서 차감하지 않았습니다.',[['매출',n(sales)+'만'],['매출원가',n(cost)+'만']])}
  },
  inventory:{
    title:'연간 재고 회전',inputs:[range('연간 매출원가',100,2400,50,'만 원'),range('기초 재고',50,600,10,'만 원'),range('기말 재고',50,600,10,'만 원')],presets:[['기준',[1200,200,200]],['기말 재고 증가',[1200,200,400]],['판매 확대',[1800,200,200]]],
    read([cost,open,close]){const avg=(open+close)/2;return point('연간 회전율',n(cost/avg)+'회','평균 재고 ('+n(open)+' + '+n(close)+') ÷ 2 = '+n(avg)+'만 원입니다. 연간 매출원가 '+n(cost)+'만 원을 이 값으로 나눕니다.',[['연간 원가',n(cost)+'만'],['평균 재고',n(avg)+'만']])}
  },
  cash:{
    title:'영업 자금이 묶이는 기간',inputs:[range('재고 보유',5,90,1,'일'),range('매출채권 회수',0,90,1,'일'),range('매입채무 지급',5,90,1,'일')],presets:[['기준',[40,20,30]],['조기 회수',[40,5,30]],['선수금 판매',[15,0,45]]],
    read([d,r,p]){const out=d+r-p;return point('현금전환주기',n(out)+'일',d+' + '+r+' − '+p+' = '+out+'일입니다. '+(out<0?'이 예에서는 대금을 지급하기 전에 판매대금을 먼저 회수합니다.':'일수가 짧아질 때 운전자금 부담도 줄어드는지 함께 확인합니다.'),[['재고',d+'일'],['회수',r+'일'],['지급',p+'일']])}
  },
  safety:{
    title:'손익분기 매출까지의 여유',inputs:[range('예상 매출',400,1600,50,'만 원'),range('손익분기 매출',300,1400,50,'만 원')],presets:[['여유 있음',[1000,800]],['손익분기 아래',[700,800]],['경계',[800,800]]],
    read([sales,be]){const gap=sales-be;return point('안전한계율',percent(gap/sales*100),'('+n(sales)+' − '+n(be)+') ÷ '+n(sales)+' × 100입니다. '+(gap<0?'예상 매출이 손익분기 매출에 '+n(-gap)+'만 원 부족합니다.':'손익분기 매출을 넘는 금액은 '+n(gap)+'만 원입니다.'),[['예상 매출',n(sales)+'만'],['손익분기 매출',n(be)+'만']])}
  },
  leverage:{
    title:'고정비와 이익의 민감도',inputs:[range('공헌이익',100,800,10,'만 원'),range('고정비',0,700,10,'만 원')],presets:[['기준',[400,200]],['고정비 상승',[400,350]],['손익분기점',[400,400]]],
    read([cm,fixed]){const op=cm-fixed;return point('영업레버리지도',op===0?'정의 불가':n(cm/op)+'배','영업이익은 '+n(cm)+' − '+n(fixed)+' = '+n(op)+'만 원입니다. '+(op===0?'분모가 0이므로 배수를 계산할 수 없습니다.':op<0?'영업손실 구간의 음수 배수입니다. 흑자 구간의 배수처럼 해석하지 않습니다.':'판매 단가·변동비율·고정비가 유지되면 매출 1% 변화에 영업이익은 약 '+n(cm/op)+'% 변합니다.'),[['공헌이익',n(cm)+'만'],['영업이익',n(op)+'만']])}
  },
  elasticity:{
    title:'가격과 주문량의 변화',inputs:[range('변경 후 가격',800,1600,50,'원'),range('변경 후 수량',40,160,5,'개')],presets:[['주문 소폭 감소',[1200,95]],['주문 큰 폭 감소',[1200,65]],['가격 그대로',[1000,90]]],
    read([price,qty]){const dp=midpoint(1000,price),dq=midpoint(100,qty);return point('자기 가격탄력성',dp===0?'계산 불가':n(dq/dp),'기준은 1,000원·100개입니다. 중점법으로 수량 변화율 '+percent(100*dq)+'를 가격 변화율 '+percent(100*dp)+'로 나눕니다. '+(dp===0?'가격 변화가 0입니다.':'여기서는 부호까지 표시합니다.'),[['새 가격',n(price)+'원'],['새 수량',qty+'개']])}
  },
  cross:{
    title:'A 가격과 B 주문량',inputs:[range('A 변경 후 가격',800,1600,50,'원'),range('B 변경 후 수량',40,160,5,'개')],presets:[['같은 방향',[1200,120]],['반대 방향',[1200,80]],['반응 없음',[1200,100]]],
    read([price,qty]){const dp=midpoint(1000,price),dq=midpoint(100,qty),v=dp?dq/dp:null;return point('교차가격탄력성',v===null?'계산 불가':n(v),'기준 A 가격 1,000원, B 수량 100개에서 중점법으로 계산합니다. '+(v===null?'A 가격이 같아 변화율로 나눌 수 없습니다.':v>0?'양수이므로 다른 조건이 같다면 대체재 관계와 부합합니다.':v<0?'음수이므로 다른 조건이 같다면 보완재 관계와 부합합니다.':'B 수량의 변화가 관찰되지 않았습니다.'),[['A 가격 변화',percent(100*dp)],['B 수량 변화',percent(100*dq)]])}
  },
  'make-buy':{
    title:'부품 1,000개의 조달',inputs:[range('자체 제작 변동비',1000,5000,100,'원/개'),range('회피 가능 고정비',0,200,10,'만 원'),range('외부 구매 단가',1000,6000,100,'원/개')],presets:[['자체 제작 우위',[2000,50,3000]],['구매 우위',[2500,100,2800]],['동일 비용',[2000,100,3000]]],
    read([variable,fixed,buy]){const make=variable/10+fixed,external=buy/10,delta=make-external;return point('비교 결과',delta===0?'비용 같음':delta<0?'자체 제작 유리':'외부 구매 유리','1,000개 제작의 관련원가 '+n(make)+'만 원과 구매비 '+n(external)+'만 원의 차이는 '+n(Math.abs(delta))+'만 원입니다. 양쪽에 남는 공통 고정비는 차액에서 제외하며 설비의 대체 사용 수익은 0으로 둡니다.',[['제작',n(make)+'만'],['구매',n(external)+'만']])}
  },
  perceptual:{
    title:'소비자가 느낀 가게 위치',inputs:[range('A 편의성 평점',1,5,.5,'점'),range('A 가격대 평점',1,5,.5,'점')],presets:[['첫 조사',[4,3]],['가격대 인식 상승',[4,4.5]],['접근성 인식 하락',[2,3]]],
    read([x,y]){return {...point('가게 A의 조사 평균',n(x)+' / '+n(y),'가상 조사에서 A의 편의성은 '+n(x)+'점, 지각된 가격대는 '+n(y)+'점입니다. B는 같은 5점 척도에서 2점·2점입니다.'),coordinates:[x,y],legend:'가로는 편의성 · 세로는 지각된 가격대'}}
  },
  hhi:{
    title:'4개 기업의 시장점유율',inputs:[range('A사 점유율',10,55,5,'%'),range('B사 점유율',10,40,5,'%')],presets:[['균등',[25,25]],['A에 집중',[55,20]],['두 곳이 주도',[45,40]]],
    read([a,b]){const rest=(100-a-b)/2,shares=[a,b,rest,rest],h=shares.reduce((sum,v)=>sum+v*v,0);return point('HHI',n(h),'C사와 D사는 남은 점유율을 반씩 가집니다. '+shares.map(v=>n(v)+'²').join(' + ')+' = '+n(h)+'입니다. 값이 클수록 이 예시 시장의 점유율이 집중돼 있습니다.',shares.map((v,i)=>['ABCD'[i]+'사',percent(v)]))}
  },
  errc:{
    title:'공연장 제공 요소 재설계',inputs:[choice('검토할 행동',actions.map(x=>x[0]))],presets:[['인쇄 비용',[0]],['정보 강화',[2]],['새로운 경험',[3]]],
    read([k]){const [title,show,reason]=actions[k];return {...point(title,show,reason),cells:actions.map(x=>x[0]),mark:k,legend:'각 칸은 기존 경쟁 요소에 던지는 다른 질문입니다.'}}
  },
  gap:{
    title:'예약 확인에 대한 평가',inputs:[range('기대한 서비스 수준',1,5,1,'점'),range('체감한 서비스 수준',1,5,1,'점')],presets:[['기대 미달',[5,2]],['기대 충족',[4,4]],['기대 초과',[3,5]]],
    read([expected,felt]){const difference=felt-expected;return point('체감 − 기대',(difference>0?'+':'')+difference+'점',difference<0?'기대보다 낮습니다. 안내한 응답 시간, 내부 기준과 실제 응답 기록을 대조해 격차의 원인을 찾습니다.':difference>0?'기대보다 높습니다. 어느 접점에서 기대를 넘겼는지 인터뷰로 확인합니다.':'점수가 같습니다. 평균값에 묻힌 개별 이용자의 불편도 함께 살펴봅니다.',[['기대',expected+'점'],['체감',felt+'점']])}
  },
  nps:{
    title:'추천 의향 설문 응답',inputs:[range('추천자 (9~10점)',0,100,1,'명'),range('중립 (7~8점)',0,100,1,'명'),range('비추천자 (0~6점)',0,100,1,'명')],presets:[['기준',[50,30,20]],['중립 증가',[50,60,20]],['비추천 우세',[20,30,50]]],
    read([pro,pass,det]){const total=pro+pass+det;return point('순추천지수',total?n((pro-det)/total*100)+'점':'응답 없음',total?'('+pro+' − '+det+') ÷ '+total+' × 100입니다. 중립 '+pass+'명은 전체 응답 수 '+total+'명에 포함됩니다.':'응답 수가 0이어서 점수를 계산할 수 없습니다.',[['추천',pro+'명'],['중립',pass+'명'],['비추천',det+'명']])}
  },
  plc:{
    title:'배송 서비스의 시장 단계',inputs:[choice('가정할 단계',stages.map(s=>s[0]))],presets:[['첫 출시',[0]],['빠른 확대',[1]],['재구매 중심',[2]],['수요 감소',[3]]],
    read([k]){const [title,show,reason]=stages[k];return {...point(title,show,reason),list:stages.map(x=>x[0]),active:k}}
  }
}

function LearningLab({lab,live}) {
  const [values,setValues]=useState(lab.presets[0][1])
  const result=lab.read(values)
  function change(index,value){setValues(prior=>prior.map((old,i)=>i===index?value:old))}
  return <div className={'slab '+(live?'slab-live':'slab-thumb')} aria-hidden={live?undefined:true}>
    <div className="slab-paper"><div className="slab-top"><strong>{lab.title}</strong><small>가상 사례</small></div>
      {result.cells ? <div className="slab-matrix">{result.cells.map((label,i)=><b key={label} className={result.mark===i?'slab-on':''}>{label}</b>)}</div> :
       result.coordinates ? <div className="slab-map"><i style={{left:'29%',bottom:'29%'}}>B</i><b style={{left:(result.coordinates[0]-1)*21+8+'%',bottom:(result.coordinates[1]-1)*21+8+'%'}}>{result.coordinates.every(v=>v===2)?'A·B':'A'}</b></div> :
       result.list ? <div className="slab-list">{result.list.map((label,i)=><i className={result.active===i?'slab-on':''} key={label}>{label}</i>)}</div> :
       <div className="slab-metrics">{result.metrics.map(([label,value])=><div key={label}><small>{label}</small><b>{value}</b></div>)}</div>}
      <div className="slab-output"><small>{result.title}</small><strong>{result.show}</strong></div>
      {result.legend && <small className="slab-legend">{result.legend}</small>}
    </div>
    {live && <div className="slab-interact"><div className="slab-presets" role="group" aria-label="가상 사례 선택">{lab.presets.map(([name,sample])=><button type="button" key={name} aria-pressed={sample.every((v,i)=>v===values[i])} onClick={()=>setValues(sample)}>{name}</button>)}</div>
      <div className="slab-inputs">{lab.inputs.map((input,i)=><label key={input.label}><span>{input.label}</span>{input.options ?
        <select value={values[i]} onChange={e=>change(i,Number(e.target.value))}>{input.options.map((name,j)=><option key={name} value={j}>{name}</option>)}</select> :
        <><input type="range" min={input.min} max={input.max} step={input.step} value={values[i]} onChange={e=>change(i,Number(e.target.value))}/><output>{n(values[i])}{input.unit}</output></>}</label>)}</div>
      <p aria-live="polite">{result.reason}</p></div>}
  </div>
}

export default function StrategyLabExamples({kind,live=false}){
  const lab=labs[kind.replace('strategy-lab-','')]
  return lab ? <LearningLab key={kind} lab={lab} live={live}/> : null
}
