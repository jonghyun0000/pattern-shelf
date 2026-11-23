import React, { useState } from 'react'
import { BookOpen, Check, ChevronRight, FileText, Flag, List, MessagesSquare, Store, Target } from 'lucide-react'
import './writing-examples.css'

function Choices({ labels, selected, onSelect }) {
  return <div className="wx-choices">{labels.map((label, i) =>
    <button type="button" key={label} aria-pressed={i === selected} onClick={() => onSelect(i)}>{label}</button>
  )}</div>
}

function Sheet({ heading, icon: Icon = FileText, children }) {
  return <div className="wx-sheet"><div className="wx-heading"><Icon aria-hidden="true"/><b>{heading}</b></div>{children}</div>
}

const sections = [
  ['고객 문제', '퇴근 후 읽을 책을 고르는 데 시간이 오래 걸린다.'],
  ['해결 방안', '서점이 취향 질문에 맞춰 매달 한 권을 고른다.'],
  ['판매 계획', '서점 방문객에게 시범 구독 신청을 받는다.'],
  ['수익과 비용', '월 구독료에서 도서 매입비와 배송비를 충당한다.']
]
function Plan({live}) {
  const [selected,select] = useState(0)
  const item = sections[selected]
  return <><Sheet heading="서점 구독 사업계획서" icon={BookOpen}>
    <div className="wx-index">{sections.map(([label],i)=><span key={label} data-current={selected === i}>{label}</span>)}</div>
    {live && <p aria-live="polite">{item[1]}</p>}</Sheet>
    {live && <Choices labels={sections.map(([label])=>label)} selected={selected} onSelect={select}/>}</>
}

const proposal = [
  {label:'결론',text:'한 달 동안 책 구독을 시범 운영하자.'},
  {label:'근거',text:'독자 인터뷰 10건 중 6건에서 책 선택의 어려움이 나왔다.'},
  {label:'준비',text:'동네 서점 2곳이 참여 의사를 밝혔다.'}
]
function Lead({live}) {
  const [first,select] = useState(1)
  const lines = first ? proposal : [proposal[1],proposal[2],proposal[0]]
  return <><Sheet heading="시범 운영 제안"><div className="wx-sequence">{lines.map(line=>
    <div key={line.label} data-current={line.label==='결론'}><b>{line.label}</b>{live ? <p>{line.text}</p> : <i/>}</div>
  )}</div></Sheet>{live && <Choices labels={['근거 먼저','결론 먼저']} selected={first} onSelect={select}/>}</>
}

const recruitment = [['대상','지역 독자'],['기간','4주'],['정원','20명']]
function Bullets({live}) {
  const [bullets,select] = useState(1)
  return <><Sheet heading="시범 구독 모집" icon={List}>
    {bullets ? <ul className="wx-bullets">{recruitment.map(([label,value])=><li key={label}><b>{label}</b><span>{value}</span></li>)}</ul> :
      <p>지역 독자 20명을 대상으로 4주 동안 시범 구독을 운영합니다.</p>}</Sheet>
    {live && <Choices labels={['서술형','개조식']} selected={bullets} onSelect={select}/>}</>
}

const outline = [
  ['대상', '책을 고를 시간이 부족한 직장인'],
  ['제공 가치', '취향에 맞춘 책을 매달 한 권 배송'],
  ['요금·목표', '월 2만 원, 첫 달 유료 구독자 20명 목표']
]
function Summary({live}) {
  const [condensed,select] = useState(1)
  return <><Sheet heading={condensed ? '사업 요약' : '본문의 핵심 항목'}>
    {condensed ? <p>{live
      ? '책을 고를 시간이 부족한 직장인에게 매달 한 권을 골라 보낸다. 구독료는 월 2만 원이며 첫 달 목표는 유료 구독자 20명이다.'
      : '직장인을 위한 월간 책 구독. 월 2만 원, 첫 달 20명 목표.'}</p> :
      <dl className="wx-facts">{outline.map(([label,body])=><div key={label}><dt>{label}</dt><dd>{body}</dd></div>)}</dl>}</Sheet>
    {live && <Choices labels={['본문 항목','한 문단 요약']} selected={condensed} onSelect={select}/>}</>
}

const problemNotes = [
  ['관찰 메모', '“퇴근하고 서점에 가도 고르다 지쳐 빈손으로 나와요.”'],
  ['문제 정의', '퇴근 후 서점에 들른 직장인은 책을 고르는 데 시간이 걸려 구매를 포기한다.']
]
function Problem({live}) {
  const [mode,select] = useState(0)
  return <><Sheet heading={problemNotes[mode][0]} icon={MessagesSquare}><p className="wx-quote">{problemNotes[mode][1]}</p>
    <small className="wx-footnote">가상 인터뷰 사례</small></Sheet>
    {live && <Choices labels={['인터뷰 읽기','문제로 정리']} selected={mode} onSelect={select}/>}</>
}

const solutionSteps = [
  ['불편', '고를 책이 너무 많다.', '어느 단계에서 독자가 지치는지 살펴봐요.'],
  ['제안', '취향 질문 3개로 한 권을 추천한다.', '선택지를 줄여 책을 고르는 시간을 덜어 주려는 가설이에요.'],
  ['검증', '추천 전후의 책 선택 시간을 잰다.', '시범 참여자가 실제로 더 빨리 골랐는지 확인해요.']
]
function Solution({live}) {
  const [selected,select] = useState(1)
  return <><Sheet heading="책 추천 방식"><div className="wx-path">{solutionSteps.map(([name],i)=><span key={name} data-current={selected===i}>{name}</span>)}</div>
    <p>{solutionSteps[selected][1]}</p></Sheet>{live && <><Choices labels={solutionSteps.map(([label])=>label)} selected={selected} onSelect={select}/><p className="wx-caption" aria-live="polite">{solutionSteps[selected][2]}</p></>}</>
}

const marketLevels = [
  ['TAM','전체 독자','10만 명','240억 원'],
  ['SAM','배송 권역 독자','1만 명','24억 원'],
  ['SOM','첫해 확보 가능 독자','200명','4,800만 원']
]
function Market({live}) {
  const [selected,select] = useState(2)
  const [key,segment,people,annual] = marketLevels[selected]
  return <><Sheet heading="연간 구독 시장 · 가정" icon={Target}><div className="wx-market">{marketLevels.map(([name],i)=>
    <div key={name} data-current={selected===i}><span>{name}</span><i style={{width:[100,64,31][i]+'%'}}/></div>)}</div>
    {live && <p aria-live="polite"><b>{key} · {segment}</b><br/>{people} × 연 24만 원 = {annual}</p>}</Sheet>
    {live && <><Choices labels={marketLevels.map(([label])=>label)} selected={selected} onSelect={select}/><p className="wx-caption">막대는 시장 범위가 좁아지는 단계를 보여 줘요. 계산은 1년 내내 구독한다고 가정해요.</p></>}</>
}

const alternatives = [
  ['서점 구독','서점 추천','유료 소장'],
  ['단권 구매','본인 선택','유료 소장'],
  ['도서관 대출','본인 선택','기한 내 반납']
]
function Competition({live}) {
  const [criterion,select] = useState(0)
  return <><Sheet heading="책을 만나는 세 방법"><div className="wx-matrix"><b>대안</b><b>{['선택 방식','이용 방식'][criterion]}</b>
    {alternatives.map(row=><React.Fragment key={row[0]}><span>{row[0]}</span><span>{row[criterion+1]}</span></React.Fragment>)}</div></Sheet>
    {live && <Choices labels={['선택 방식','이용 방식']} selected={criterion} onSelect={select}/>}</>
}

const revenueCases = [
  {name:'월 정액 구독',parts:['2만 원/월','50명'],line:'구독료 2만 원 × 유료 구독자 50명',revenue:'100만 원'},
  {name:'단권 판매',parts:['1만 8천 원/권','40권'],line:'판매가 1만 8천 원 × 한 달 판매량 40권',revenue:'72만 원'}
]
function Revenue({live}) {
  const [selected,select] = useState(0)
  const item = revenueCases[selected]
  return <><Sheet heading={item.name+' · 가정'}><div className="wx-equation"><span>{item.parts[0]}</span> × <span>{item.parts[1]}</span></div>
    <div className="wx-total"><span>월매출</span><strong>{item.revenue}</strong></div></Sheet>
    {live && <><Choices labels={revenueCases.map(item=>item.name)} selected={selected} onSelect={select}/><p className="wx-caption">{item.line}으로 계산한 금액이에요.</p></>}</>
}

const routes = [
  {audience:'근처 직장인',steps:['제휴 카페','체험 신청','월 구독'],offer:'퇴근길 카페에서 취향 질문에 답하면 첫 추천 도서를 안내해요.'},
  {audience:'독서 모임',steps:['모임 제휴','샘플 회차','단체 구독'],offer:'모임 운영자에게 한 회차 선정 도서와 토론 질문을 제공해요.'}
]
function GTM({live}) {
  const [selected, select] = useState(0)
  const route = routes[selected]
  return <><Sheet heading={route.audience+' 확보 경로'} icon={Store}><div className="wx-route">{route.steps.map((label,i)=>
    <React.Fragment key={label}>{i>0 && <ChevronRight aria-hidden="true"/>}<span>{label}</span></React.Fragment>)}</div>
    {live && <p aria-live="polite">{route.offer}</p>}</Sheet>
    {live && <Choices labels={routes.map(r=>r.audience)} selected={selected} onSelect={select}/>}</>
}

function Milestone({live}) {
  const [signed,change] = useState(live ? 0 : 2)
  const done = signed === 3
  return <><Sheet heading="서점 제휴 확정" icon={Flag}><div className="wx-progress">{[1,2,3].map(n=>
    <span key={n} data-current={signed>=n}>{signed>=n ? <Check aria-hidden="true"/> : n}</span>)}</div>
    <div className="wx-total"><span>협약서 서명</span><strong>{signed} / 3건</strong></div></Sheet>
    {live && <><button type="button" className="wx-action" onClick={()=>change(done ? 0 : signed+1)}>{done ? '다시 체험' : '서명 1건 반영'}</button>
      <p className="wx-caption" role="status">{done ? '3건 모두 서명해 제휴 확정 마일스톤에 도달했어요.' : '서점 세 곳의 협약서에 모두 서명하면 완료예요.'}</p></>}</>
}

function Forecast({live}) {
  const [clients,change] = useState(50)
  const sales = clients*2
  const costs = clients*1.2+40
  const profit = sales-costs
  const format = v => v.toLocaleString('ko-KR',{maximumFractionDigits:1})+'만 원'
  return <><Sheet heading="월 추정 손익 · 가정"><dl className="wx-tally"><div><dt>월매출</dt><dd>{format(sales)}</dd></div><div><dt>월비용</dt><dd>{format(costs)}</dd></div><div><dt>추정 손익</dt><dd>{profit===0 ? '0원' : format(profit)}</dd></div></dl></Sheet>
    {live && <><label className="wx-slider">구독자 수 <b>{clients}명</b><input type="range" min="0" max="100" step="5" value={clients} onChange={event=>change(Number(event.target.value))}/></label><p className="wx-caption">월 구독료 2만 원, 1인당 월 변동비 1만 2천 원, 월 고정비 40만 원을 가정해요. 세금 및 금융 비용은 제외한 예시예요.</p></>}</>
}

const scenes = {
  'writing-plan':Plan,'writing-lead-first':Lead,'writing-bullets':Bullets,'writing-summary':Summary,
  'writing-problem':Problem,'writing-solution':Solution,'writing-market':Market,'writing-competition':Competition,
  'writing-revenue':Revenue,'writing-gtm':GTM,'writing-milestone':Milestone,'writing-forecast':Forecast
}

export default function WritingExamples({kind,live=false}) {
  const Scene = scenes[kind]
  return Scene ? <div className={'wx-stage'+(live ? ' wx-live' : '')} aria-hidden={live ? undefined : true}><Scene key={kind} live={live}/></div> : null
}
