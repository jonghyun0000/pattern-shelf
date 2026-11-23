import React, { useState } from 'react'
import './slide-examples.css'

function Paper({ children, styleName = '' }) {
  return <div className={'sld-page ' + styleName}><div className="sld-paper">{children}</div></div>
}

function Hierarchy({ applied }) {
  return <Paper styleName={'sld-stat ' + (applied ? 'sld-hier' : '')}>
    <span>반복 구매율</span><strong>24<span>%</span></strong><small>집계 기간 · 4~6월</small>
  </Paper>
}

function Title({ applied }) {
  return <Paper><h4>{applied ? '월 가입자가 120명에서 180명으로 늘었다' : '가입 추이'}</h4>
    <div className="sld-levels">{[['4월', 120], ['6월', 180]].map(([label, n]) =>
      <div key={label}><span>{label}</span><i style={{width: (n / 3) + '%'}}/><b>{n}명</b></div>)}</div>
  </Paper>
}

function Single({ applied }) {
  return <Paper><h4>{applied ? '재구매율이 6%p 올랐다' : '분기별 업무 보고'}</h4>
    <div className="sld-single"><div><b>재구매율</b><strong>18% → 24%</strong><small>1분기 대비 2분기</small></div>
      {!applied && <div><b>신규 채용</b><strong>2명 예정</strong><small>다음 분기 운영팀</small></div>}</div></Paper>
}

function Space({ applied }) {
  return <Paper styleName={'sld-quote ' + (applied ? 'sld-room' : 'sld-edge')}>
    <span className="sld-quote-mark" aria-hidden="true">“</span><strong>주문 확인이<br/>훨씬 쉬워졌어요.</strong><small>사용자 인터뷰 · 참여자 3</small>
  </Paper>
}

function Alignment({ applied }) {
  return <Paper><h4>신제품 출시 계획</h4><div className={'sld-outline' + (applied ? ' sld-aligned' : '')}>
    {['목표 확정', '시제품 제작', '사용자 검토'].map((label, i) => <div key={label} style={{marginLeft: applied ? 0 : [0, 15, 6][i] + '%'}}>{label}</div>)}
  </div></Paper>
}

function Distribute({ applied }) {
  return <Paper><h4>콘텐츠 제작 단계</h4><div className="sld-dist">{['기획', '제작', '공개'].map((label, i) =>
    <b key={label} style={{left: [0, applied ? 39 : 24, 78][i] + '%'}}>{label}</b>)}</div></Paper>
}

function Proximity({ applied }) {
  return <Paper><h4>프로젝트 일정</h4><div className={'sld-pairs' + (applied ? ' sld-grouped' : '')}>
    <b>사용자 인터뷰</b><span>6월 10일</span><b>결과 발표</b><span>6월 24일</span>
  </div></Paper>
}

function DeckPair({ applied, master = false }) {
  return <Paper styleName="sld-deck"><h4>{master ? '마스터 공통 표식' : '분기별 성과 보고'}</h4>
    <div className="sld-pair-pages">{['1분기', '2분기'].map((quarter, i) =>
      <div className={'sld-mini' + (!master && !applied && i ? ' sld-alt-mini' : '')} key={quarter}>
        <span>{quarter}</span><b>{i === 0 ? '32건' : '48건'}</b>
        {master && <small>{applied ? 'STUDIO B' : 'STUDIO A'}</small>}
      </div>)}</div></Paper>
}

function Theme({ applied }) {
  return <Paper styleName={applied ? 'sld-violet' : ''}><h4>목표 달성률</h4><div className="sld-theme">
    <strong>75%</strong><div><i/></div></div></Paper>
}

function Layout({ applied }) {
  return <Paper styleName="sld-wire"><div className="sld-wire-title">제목</div><div className="sld-boxes">
    {(applied ? ['왼쪽 내용', '오른쪽 내용'] : ['내용']).map(label => <span key={label}>{label}</span>)}</div></Paper>
}

function Scale({ applied, zero = false }) {
  const records = zero ? [['A안', 72], ['B안', 80]] : [['A점', 80], ['B점', 40]]
  const base = zero && !applied ? 70 : 0
  const unit = zero ? '점' : '건'
  return <Paper><h4>{zero ? '만족도 비교' : '매장별 주문 수'}</h4>
    <div className="sld-scales">{records.map(([label, value], i) => {
      const max = !zero && !applied && i === 1 ? 50 : 100
      return <div className="sld-axis" key={label}><div><b>{label}</b><span>{value}{unit}</span></div>
        <div className="sld-track"><i style={{width: (value - base) / (max - base) * 100 + '%'}}/></div>
        <div className="sld-ticks"><span>{base}</span><span>{max}{unit}</span></div></div>
    })}</div></Paper>
}

function Label({ applied }) {
  return <Paper><h4>채널별 주문</h4>
    <div className="sld-labels">{[['온라인', 80], ['매장', 50]].map(([name, value], i) =>
      <div key={name}><i className={'sld-series-' + i} style={{width: value * .68 + '%'}}/><b>{applied ? name + ' ' : ''}{value}건</b></div>)}</div>
    {!applied && <div className="sld-legend"><span>온라인</span><span>매장</span></div>}
  </Paper>
}

function ChartFocus({ applied }) {
  return <Paper><h4>월별 신청 수</h4><div className="sld-bars">{[40, 75, 55].map((value, i) =>
    <div key={value}><span className="sld-bar-holder"><i className={applied && i !== 1 ? 'sld-muted' : ''} style={{height: value / 75 * 90 + '%'}}>
      <b>{value}</b></i></span><small>{i + 4}월{applied && i === 1 ? ' · 최고' : ''}</small></div>)}</div>
  </Paper>
}

const districts = [['성수', [30, 55, 85]], ['연남', [70, 50, 30]]]
function Multiples({ applied }) {
  const days = ['월', '화', '수']
  return <Paper><h4>요일별 주문 <small>0~100건</small></h4>
    {applied ? <div className="sld-multiples">{districts.map(([name, counts], i) =>
      <div key={name}><b>{name}</b><div className="sld-days">{counts.map((v, j) =>
        <span key={j}><i className={'sld-series-' + i} style={{height: v + '%'}} aria-label={v + '건'}/><small>{days[j]}</small></span>)}</div></div>)}</div> :
      <><div className="sld-cluster">{days.map((day, j) => <div key={day}>{districts.map(([name, counts], i) =>
        <i key={name} className={'sld-series-' + i} style={{height: counts[j] + '%'}} aria-label={name + ' ' + counts[j] + '건'}/>)}<small>{day}</small></div>)}</div>
        <div className="sld-legend"><span>성수</span><span>연남</span></div></>}
  </Paper>
}

const comparisons = {
  'slide-hierarchy': [Hierarchy, '같은 크기', '수치 먼저', '수치·지표명·기간이 같은 크기여서 읽을 순서가 불분명합니다.', '24%가 먼저 보이고 지표 이름과 집계 기간이 그 의미를 보완합니다.'],
  'slide-action-title': [Title, '주제 제목', '메시지형 제목', '제목은 자료 주제를 알려 줍니다. 변화가 있었는지는 막대를 읽어야 합니다.', '제목만 읽어도 가입자 증가 폭을 알고, 두 막대에서 근거를 확인할 수 있습니다.'],
  'slide-single-message': [Single, '두 주제 함께', '재구매만 설명', '재구매와 채용은 다른 질문에 답합니다. 한 장에 담으면 논점이 둘로 나뉩니다.', '이 장에서는 재구매율의 변화와 기간만 설명합니다. 채용 계획은 별도 장에서 다룹니다.'],
  'slide-white-space': [Space, '가장자리에 붙이기', '여백 확보', '같은 인용문이 가장자리 가까이 놓여 시선이 화면 끝으로 쏠립니다.', '인용문과 출처를 안쪽에 함께 놓고 주위를 비웠습니다. 글자 크기와 내용은 같습니다.'],
  'slide-align': [Alignment, '제각각 배치', '왼쪽 맞춤', '행마다 시작점이 달라 눈이 좌우로 움직입니다.', '세 상자의 왼쪽 끝이 안내선에 맞아 목록을 한 방향으로 훑을 수 있습니다.'],
  'slide-distribute': [Distribute, '간격 불균형', '가로 균등 분배', '첫 두 카드가 붙어 보여 하나의 단계처럼 읽힐 수 있습니다.', '첫 카드와 마지막 카드를 유지한 채 가운데 카드를 옮겼습니다. 두 틈의 폭이 같습니다.'],
  'slide-proximity': [Proximity, '모두 같은 간격', '내용끼리 묶기', '날짜 위아래의 간격이 같아 어느 일정에 속한 날짜인지 구분하기 어렵습니다.', '일정명과 날짜를 가깝게 놓고 두 묶음 사이만 벌렸습니다.'],
  'slide-repetition': [DeckPair, '장마다 다른 위치', '위치 반복', '다음 장을 볼 때 분기와 수치가 나타나는 위치를 새로 찾아야 합니다.', '두 장에서 분기명과 수치의 위치·굵기를 반복해 숫자의 변화에 집중할 수 있습니다.'],
  'slide-theme': [Theme, '청록 테마', '보라 테마', '75%와 진행 막대 모두 테마의 청록 강조색을 참조합니다.', '강조색 슬롯 하나를 보라로 바꿨습니다. 여기에 연결된 숫자와 막대가 함께 바뀝니다.'],
  'slide-master': [DeckPair, '마스터 A', '마스터 B', '같은 마스터를 쓰는 두 장의 공통 표식이 STUDIO A로 표시됩니다.', '마스터의 표식 하나를 STUDIO B로 바꿨습니다. 두 장의 분기명과 수치는 각 장에 남습니다.'],
  'slide-layout': [Layout, '한 칸 레이아웃', '두 칸 레이아웃', '본문 전체에 쓸 수 있는 하나의 내용 자리 표시자가 있습니다.', '같은 제목 영역 아래에 자리 표시자 두 개를 놓아 항목을 나란히 비교할 수 있습니다.'],
  'slide-common-scale': [Scale, '서로 다른 축', '축 범위 통일', 'A점 축의 끝은 100건, B점은 50건입니다. 값이 두 배 차이인데 막대 길이는 같습니다.', '양쪽 모두 0~100건을 씁니다. 80건 막대 길이가 40건의 두 배입니다.'],
  'slide-direct-label': [Label, '별도 범례', '막대 직접 표시', '아래 범례의 색을 각 막대와 대조해야 채널 이름을 알 수 있습니다.', '온라인과 매장 이름을 수치 곁에 붙였습니다. 범례를 오가지 않고 채널과 건수를 읽습니다.'],
  'slide-chart-focus': [ChartFocus, '전체 같은 색', '5월에 초점', '모든 막대가 같은 색이라 설명할 대상을 수치에서 찾아야 합니다.', '5월 막대에만 강조색과 최고 표식을 주었습니다. 나머지 두 달은 중립색으로 비교를 돕습니다.'],
  'slide-small-multiples': [Multiples, '한 차트에 모으기', '매장별 작은 차트', '두 매장이 한 차트 안에 요일별 묶음으로 표시됩니다. 매장별 흐름을 보려면 색을 따라가야 합니다.', '같은 요일 순서와 축 범위를 유지하며 매장별로 나눴습니다. 성수는 증가하고 연남은 감소합니다.'],
  'slide-zero-baseline': [Scale, '70점부터 표시', '0점부터 표시', '70점에서 자르면 72점과 80점의 막대 길이가 다섯 배 차이로 보입니다.', '0에서 시작하면 길이가 실제 점수에 비례합니다. 두 안의 점수 차이는 8점입니다.'],
}

function Comparison({ kind, live }) {
  const [applied, setApplied] = useState(true)
  const [Example, before, after, beforeNote, afterNote] = comparisons[kind]
  return <div className={'sld-stage' + (live ? ' sld-live' : '')}><div className="sld-canvas">
    <Example applied={applied} master={kind === 'slide-master'} zero={kind === 'slide-zero-baseline'}/>
    {live && <><div className="sld-switch" role="group" aria-label="슬라이드 비교">
      <button type="button" aria-pressed={!applied} onClick={() => setApplied(false)}>{before}</button>
      <button type="button" aria-pressed={applied} onClick={() => setApplied(true)}>{after}</button>
    </div><p className="sld-note" aria-live="polite">{applied ? afterNote : beforeNote}</p></>}
  </div></div>
}

export default function SlideExamples({ kind, live = false }) {
  return comparisons[kind] ? <Comparison key={kind} kind={kind} live={live}/> : null
}
