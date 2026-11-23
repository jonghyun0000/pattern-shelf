import React, { useState } from 'react'
import { Coffee, Coins, Factory, Flag, MapPin, Megaphone, Package, ShoppingBag, Store, Target, Users } from 'lucide-react'
import './business-examples.css'

const number = value => value.toLocaleString('ko-KR')
const won = value => number(value) + '원'

function Options({ labels, value, onChange, name }) {
  return <div className="bz-options" role="group" aria-label={name}>{labels.map((label,i) =>
    <button type="button" key={label} aria-pressed={value === i} onClick={() => onChange(i)}>{label}</button>
  )}</div>
}

function Range({ label, value, onChange, max, min=0, step=1, unit }) {
  return <label className="bz-range"><span>{label}</span><b>{number(value)}{unit}</b>
    <input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/>
  </label>
}

const mix = [
  { p:'Product', name:'제품', icon:Package, options:['블렌드 5봉','디카페인 5봉'] },
  { p:'Price', name:'가격', icon:Coins, options:['8,000원','9,500원'] },
  { p:'Place', name:'유통', icon:MapPin, options:['매장 픽업','온라인몰'] },
  { p:'Promotion', name:'촉진', icon:Megaphone, options:['매장 시음','소식지 쿠폰'] }
]

function Mix({live}) {
  const [choices,setChoices] = useState([0,0,0,0])
  return <>
    <div className="bz-mix">{mix.map(({p,name,icon:Icon,options},i)=><div key={p}>
      <span className="bz-icon"><Icon size={14}/></span><small>{p}</small><strong>{name}</strong>
      {live ? <select aria-label={name+' 결정'} value={choices[i]} onChange={e=>{
        const index=Number(e.target.value)
        setChoices(prev=>prev.map((old,k)=>i===k?index:old))
      }}>{options.map((label,k)=><option value={k} key={label}>{label}</option>)}</select>
      : <span className="bz-flat">{options[choices[i]]}</span>}
    </div>)}</div>
    {live && <p role="status"><b>드립백 판매안</b> · {mix[0].options[choices[0]]}을 {mix[1].options[choices[1]]}에 판매해요. {mix[2].options[choices[2]]}으로 주문받고 {mix[3].options[choices[3]]}으로 알려요.</p>}
  </>
}

const segments = ['홈카페 고객','선물 고객']
const positions = ['매일 즐기는 신선한 한 잔','향을 골라 선물하는 커피']
function STP({live}) {
  const [audience,setAudience] = useState(0)
  return <><div className="bz-sheet bz-steps">
    {[['S','세분화','집에서 마심 · 선물함'],['T','표적시장',segments[audience]],['P','포지셔닝',positions[audience]]].map(([id,label,text])=><div key={id}><i>{id}</i><span><small>{label}</small><strong>{text}</strong></span></div>)}
  </div>{live && <Options labels={segments} name="목표 고객 선택" value={audience} onChange={setAudience}/>}</>
}

const swot = [
  ['S','강점','당일 로스팅','내부 강점','신선한 원두를 자주 볶을 수 있으니 포장에 로스팅 날짜를 표시해요.'],
  ['W','약점','포장 인력 부족','내부 약점','포장 업무가 한 사람에게 몰려 있어 선물 주문 마감 시간을 정해요.'],
  ['O','기회','지역 장터 개설','외부 기회','동네에 새로 열리는 장터에서 시음 행사를 시험해요.'],
  ['T','위협','원두값 상승','외부 위협','생두 가격 변동을 반영해 대체 원산지를 소량 테스트해요.']
]
function SWOT({live}) {
  const [selected,select] = useState(0)
  const Tile=live?'button':'span'
  return <><div className="bz-swot">{swot.map(([letter,label,name],i)=><Tile key={letter} data-selected={selected===i}
    {...(live?{type:'button','aria-pressed':selected===i,onClick:()=>select(i)}:{})}><b>{letter}</b><small>{label}</small><strong>{name}</strong></Tile>)}</div>
    {live && <p role="status"><b>{swot[selected][3]}</b> · {swot[selected][4]}</p>}</>
}

const cItems=[
  {name:'고객',icon:Users,question:'무엇을 보고 고를까?',answer:'홈카페 고객에게 가격·향·신선도 중 어느 기준이 중요한지 물어봐요.'},
  {name:'자사',icon:Store,question:'우리가 잘하는 일은?',answer:'주 3회 소량 로스팅을 할 수 있어요. 볶은 날짜를 주문 페이지에 표시할 수 있어요.'},
  {name:'경쟁사',icon:ShoppingBag,question:'다른 선택지는?',answer:'근처 마트 드립백의 진열 가격과 제조일 표기를 확인해 비교해요.'}
]
function ThreeC({live}) {
  const [selected,select] = useState(0)
  const Tile=live?'button':'span'
  return <><div className="bz-sheet bz-cycle">{cItems.map(({name,icon:Icon},i)=><Tile key={name} data-selected={selected===i}
    {...(live?{type:'button','aria-pressed':selected===i,onClick:()=>select(i)}:{})}><Icon size={17}/><b>{name}</b></Tile>)}</div>
    {live && <p role="status"><b>{cItems[selected].question}</b> {cItems[selected].answer}</p>}</>
}

const values=[
  ['출근 전 준비 시간','도구 없이 뜨거운 물만 붓는 한 잔'],
  ['선물 고르는 시간','취향별 3가지 맛과 선물용 포장']
]
function Value({live}) {
  const [audience,select] = useState(0)
  return <><div className="bz-sheet bz-value"><span><Users size={15}/>{segments[audience]}</span>
    <div><small>줄이고 싶은 불편</small><b>{values[audience][0]}</b></div>
    <div><small>제공할 가치</small><b>{values[audience][1]}</b></div></div>
    {live && <Options name="가치 제안의 대상" labels={segments} value={audience} onChange={select}/>}</>
}

const canvas = [
  ['핵심 파트너','원두 수입사와 택배사','partner'],['핵심 활동','로스팅·소분·발송','activity'],
  ['핵심 자원','로스터와 블렌딩 기술','resource'],['가치 제안','갓 볶은 원두로 만든 간편한 한 잔','value'],
  ['고객 관계','취향 설문과 구독 관리','relation'],['채널','온라인 구독몰과 택배','channel'],
  ['고객군','집에서 커피를 마시는 직장인','segment'],['비용 구조','원두·인건비·포장·배송','cost'],['수익원','매월 받는 구독료','revenue']
]
function Canvas({live}) {
  const [selected,select] = useState(3)
  const Tile=live?'button':'span'
  return <><div className="bz-canvas">{canvas.map(([name,,area],i)=><Tile key={area} style={{gridArea:area}} data-selected={selected===i} {...(live?{type:'button','aria-pressed':i===selected,onClick:()=>select(i)}:{})}>{name}</Tile>)}</div>
    {live && <p role="status"><b>{canvas[selected][0]}</b> · {canvas[selected][1]}</p>}</>
}

function Bars({rows,max}) {
  return <div className="bz-bars">{rows.map(([label,value],i)=><div key={label}>
    <small>{label}</small><i><span style={{width:100*Math.max(value,0)/max+'%'}} data-accent={i%2}/></i><b>{won(value)}</b>
  </div>)}</div>
}
function Costs({live}) {
  const [boxes,setBoxes] = useState(30)
  const fixed=120000, variable=boxes*2000
  return <><div className="bz-sheet bz-cost"><strong><Factory size={14}/>월 비용</strong>
    <Bars rows={[[ '고정비',fixed],['변동비',variable]]} max={Math.max(fixed,variable)}/>
    <div className="bz-total"><span>합계</span><b>{won(fixed+variable)}</b></div></div>
    {live && <><Range label="한 달 판매량" value={boxes} onChange={setBoxes} max={100} unit="상자"/><p>월 고정비 12만 원과 상자당 변동비 2,000원을 가정했어요.</p></>}</>
}

function Margin({live}) {
  const [price,setPrice]=useState(8000)
  const variable=4000, margin=price-variable
  return <><div className="bz-sheet bz-ticket"><strong><Coffee size={14}/>드립백 한 상자</strong>
    <div><span>판매가</span><b>{won(price)}</b></div><div><span>변동비</span><b>−{won(variable)}</b></div>
    <div className="bz-total"><span>공헌이익</span><b>{won(margin)}</b></div></div>
    {live && <><Range label="상자당 판매가" value={price} onChange={setPrice} min={3000} max={12000} step={500} unit="원"/>
    <p role="status">{margin>0?'한 상자마다 '+won(margin)+'을 고정비 충당에 쓸 수 있어요.':margin===0?'판매가와 변동비가 같아 고정비를 충당할 몫이 없어요.':'상자당 변동비가 판매가를 넘어 한 상자를 팔 때마다 손실이 커져요.'}</p></>}</>
}

function BreakEven({live}) {
  const [price,setPrice]=useState(12000)
  const fixed=120000, variable=8000, unit=price-variable
  const boxes=unit>0?Math.ceil(fixed/unit):null
  return <><div className="bz-sheet bz-bep"><Flag size={20}/><small>손실 없는 월 최소 판매량</small>
    <strong>{boxes===null?'도달 불가':number(boxes)+'상자'}</strong><div><b>{won(fixed)}</b><span> ÷ </span><b>{won(unit)}/상자</b></div></div>
    {live && <><Range label="상자당 판매가" value={price} onChange={setPrice} min={7000} max={14000} step={500} unit="원"/>
    <p role="status">{boxes===null?'단위당 공헌이익이 0 이하이므로 월 고정비를 회수할 수 없어요.':'한 상품만 판매하며 월 고정비 12만 원, 상자당 변동비 8,000원을 가정해 필요한 상자 수를 올림했어요.'}</p></>}</>
}

function CAC({live}) {
  const [newCustomers,setNewCustomers]=useState(20)
  const spend=200000
  return <><div className="bz-sheet bz-cac"><div><Coins size={17}/><b>20만 원</b></div><span>÷</span>
    <div><Users size={17}/><b>{newCustomers}명</b></div>
    <strong>{newCustomers?won(Math.round(spend/newCustomers))+'/명':'산출 불가'}</strong></div>
    {live && <><Range label="이번 달 신규 고객" value={newCustomers} onChange={setNewCustomers} max={50} unit="명"/>
    <p role="status">{newCustomers?'이번 달 획득 비용 20만 원을 이번 달 신규 구매자 수로 나눠 원 단위로 반올림했어요.':'신규 고객이 0명이어서 1명당 비용을 계산할 수 없어요.'}</p></>}</>
}

function LTV({live}) {
  const [months,setMonths]=useState(6)
  const monthlyMargin=5000
  return <><div className="bz-sheet bz-ltv"><small>구독 고객 1명 · 총이익 기준</small>
    <strong>{won(monthlyMargin*months)}</strong><div className="bz-months">{Array.from({length:12},(_,i)=><i key={i} data-filled={i<months}/>)}</div>
    <span>월 {won(monthlyMargin)} × {months}개월</span></div>
    {live && <><Range label="예상 평균 유지 기간" value={months} onChange={setMonths} min={1} max={12} unit="개월"/><p>월 매출총이익이 일정하다고 가정한 단순 추정이에요. 미래 가치 할인과 고객획득비용은 반영하지 않았어요.</p></>}</>
}

function KPI({live}) {
  const [repeat,setRepeat]=useState(24)
  const target=30
  return <><div className="bz-sheet bz-kpi"><strong><Target size={15}/>월 재구매율</strong><div><b>{repeat}%</b><span>목표 {target}%</span></div>
    <div className="bz-track"><i style={{width:repeat+'%'}}/><em style={{left:target+'%'}}/></div>
    <small>{repeat>=target?'목표 달성':'목표까지 '+(target-repeat)+'%p'}</small></div>
    {live && <><Range label="이번 달 재구매한 사람" value={repeat} onChange={setRepeat} max={100} unit="명"/>
    <p>지난달 구매자 100명을 기준으로 잡고, 이 중 이번 달 다시 구매한 고유 고객 수를 세요.</p></>}</>
}

const scenes = {'biz-4p':Mix,'biz-stp':STP,'biz-swot':SWOT,'biz-3c':ThreeC,'biz-value':Value,'biz-canvas':Canvas,'biz-costs':Costs,'biz-margin':Margin,'biz-bep':BreakEven,'biz-cac':CAC,'biz-ltv':LTV,'biz-kpi':KPI}

export default function BusinessExamples({kind,live=false}) {
  const Scene = scenes[kind]
  return Scene ? <div className={'bz-stage'+(live?' bz-live':'')} aria-hidden={live?undefined:true}><div className="bz-content"><Scene live={live}/></div></div> : null
}
