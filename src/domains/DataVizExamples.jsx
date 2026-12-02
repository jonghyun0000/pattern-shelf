import React, { useState } from 'react'
import atlas from './data-viz-projections.json'
import { dataVizTerms } from './data-viz-terms'
import './data-viz-examples.css'

const dictionary = new Map(dataVizTerms.map(term => [term.kind, term]))
const teal = '#116963', gold = '#bd6125', ink = '#1b373f', pale = '#cde5df'
const round = n => Number(n.toFixed(2)).toLocaleString('ko-KR')
const text = (x, y, value, anchor = 'middle') => <text x={x} y={y} textAnchor={anchor}>{value}</text>
function line(x1, y1, x2, y2, color = ink, strokeWidth = 1) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={strokeWidth} />
}

function project(key, alt) {
  const {frame,land,grid,rings} = atlas.maps[key]
  return {
    options: ['해안선과 경위선', '왜곡 원 겹치기'],
    unit: 'Natural Earth 육지 윤곽 · 구면 기준',
    explanation: alt ? '주황 표식은 지구 표면에서 같은 반지름으로 그린 원입니다. 지도에서 모양과 넓이를 비교해 보세요.' : '경선은 45°, 위선은 30° 간격입니다. 같은 간격의 지구 격자가 어디서 좁아지거나 휘는지 살펴보세요.',
    art: <><path d={frame} fill="#e9f2f4" stroke="#6e909c"/><path d={land} fill="#6a9e8c"/><path d={grid} stroke="#6d989e" strokeWidth=".65" fill="none"/>{alt && <path d={rings} fill="#f5a458" fillOpacity=".67" stroke="#934815" strokeWidth=".8"/>}</>
  }
}

function distribution(key, alt) {
  const {min,max,options,discrete,values} = atlas.distributions[key]
  const selected = values[+alt]
  const peak = Math.max(...values.flat())
  const left = discrete ? 39 : 30, right = discrete ? 221 : 233, bottom = 100, top = 15
  const x = i => left + i * (right-left)/(selected.length-1)
  const y = probability => bottom - probability/peak*(bottom-top)
  const path = selected.map((p,i) => (i ? 'L' : 'M') + x(i).toFixed(2) + ',' + y(p).toFixed(2)).join(' ')
  const mode = selected.indexOf(Math.max(...selected))
  const modeLocation = min + mode * (max-min)/(selected.length-1)
  const explanation = key === 'uniform'
    ? options[+alt] + '에서는 범위 안의 밀도가 ' + round(Math.max(...selected)) + '로 일정합니다.'
    : (discrete ? '표시한 값 중 확률이 가장 큰 곳은 ' : '표시 구간에서 밀도가 가장 높은 곳은 약 ') + round(modeLocation) + '입니다. ' + (discrete ? '각 막대의 높이가 그 값의 확률입니다.' : '구간 확률은 그 구간에서 곡선 아래에 놓인 면적입니다.')
  return {
    options, explanation, unit: (discrete ? '가로 값 · 세로 확률' : '가로 값 · 세로 확률밀도') + ' · 두 조건 동일 축',
    art: <>{line(26,top,26,bottom)}{line(26,bottom,239,bottom)}
      {line(26,top,239,top,'#d4e0dd')}{text(23,top+3,round(peak),'end')}{text(23,103,0,'end')}
      {discrete ? selected.map((p,i) => <rect key={i} x={x(i)-4} y={y(p)} width={Math.min(13, (right-left)/selected.length*.66)} height={bottom-y(p)} fill={teal}/>)
        : <><path d={path+' L'+right+','+bottom+' L'+left+','+bottom+' Z'} fill={pale}/><path d={path} fill="none" stroke={teal} strokeWidth="2.5"/></>}
      {text(left,114,min)}{text(right,114,max)}{!discrete && max>0 && min<0 && text(left-min/(max-min)*(right-left),114,0)}</>
  }
}

const spatialLegend = {
  voronoi:'점 사이의 수직이등분 경계가 권역을 나눕니다.',tin:'점 세 개씩을 잇는 삼각형이 관측 범위를 채웁니다.',
  convex:'주변 점을 팽팽한 고무줄로 감싼 외곽입니다.',bbox:'가장 왼쪽·오른쪽·위·아래 점이 상자의 네 변을 정합니다.',
  buffer:'도로 중심선 주변 1.3km를 채웠습니다.',union:'두 도형 중 하나에라도 포함되는 전체 영역입니다.',
  intersect:'두 구역이 동시에 차지하는 겹친 면만 남습니다.',difference:'첫 번째 구역에서 두 번째 구역이 차지한 면을 뺐습니다.',
  bboxClip:'사각 창 안에 남은 원래 영역만 채워집니다.',simplify:'중간의 작은 꺾임을 생략하되 경로 양 끝은 유지합니다.',
  lineOffset:'원래 경로의 한쪽에 1km 간격으로 평행선을 그렸습니다.',lineIntersect:'두 꺾은선이 교차하는 곳마다 주황 점이 놓입니다.',
  nearestPointOnLine:'주황 연결선이 측정 위치에서 경로까지의 가장 짧은 거리를 표시합니다.',along:'시작점에서 경로를 따라 8km인 지점까지 강조했습니다.',
  nearestPoint:'금색 마름모가 기준점이며 주황 선이 가장 가까운 거점에 닿습니다.',pointsWithinPolygon:'외곽선 안에 있는 점만 주황 테두리로 표시합니다.',
  centerOfMass:'균일한 밀도의 이 도형이 균형을 이루는 지점입니다.',sector:'반경 5km, 방위각 288°에서 북쪽을 지나 35°까지의 영역입니다.',
  lineSlice:'두 표식에 가장 가까운 경로 위치 사이만 주황색으로 남습니다.'
}
function drawLayer([style,shape,value], i) {
  if (shape === 'point') {
    const [x,y]=value
    if(style==='anchor')return <path key={i} d={`M${x},${y-5}l5,5 -5,5 -5,-5Z`} fill="#eab640" stroke={ink}/>
    return style === 'hot'
      ? <circle key={i} cx={x} cy={y} r="5.6" fill="#f6a452" stroke={gold} strokeWidth="1.7"/>
      : <circle key={i} cx={x} cy={y} r="2.7" fill={teal} stroke="white" strokeWidth=".6"/>
  }
  const selected=style==='result'
  return <path key={i} d={value} stroke={selected ? gold : teal} strokeWidth={shape==='line' ? (selected ? 3 : 1.7) : 1.4}
    fillRule="evenodd" fill={shape==='area' ? (selected ? '#edb071' : pale) : 'none'} fillOpacity={selected ? .58 : .42}
    strokeLinejoin="round" strokeLinecap="round"/>
}
function geography(key, alt) {
  const [back,overlay,front]=atlas.spatial[key]
  return {options:['계산 결과', '입력만 보기'], unit:'가상의 지역 · 청록 입력 / 주황 결과',
    explanation:alt ? '원래의 입력 자료만 표시합니다. 계산 결과를 다시 켜서 위치와 범위를 대조하세요.' : spatialLegend[key],
    art:<>{back.map(drawLayer)}{!alt && overlay.map(drawLayer)}{front.map(drawLayer)}</>}
}

function quantile(values, p) {
  const idx=(values.length-1)*p, i=Math.floor(idx)
  return values[i]+(values[Math.ceil(idx)]-values[i])*(idx-i)
}
function summary(key, alt) {
  const ranked = key === 'rank' || key === 'dense'
  const alternateValue = ranked ? 9 : 22
  const values = [2,4,4,6,7,9,alt?alternateValue:12]
  const xs = values.map((_,i)=>27+33*i)
  const mean = values.reduce((a,b)=>a+b,0)/values.length
  const variance = values.reduce((sum,v)=>sum+(v-mean)**2,0)/(values.length-1)
  const q1=quantile(values,.25),q3=quantile(values,.75),hi=values.at(-1)
  const options=['마지막 값 12','마지막 값 '+alternateValue]
  const results = {
    mean:[mean,'분','평균'], median:[quantile(values,.5),'분','중앙값'],mode:[4,'분','최빈값'],extent:[hi-values[0],'분','범위'],
    variance:[variance,'분²','표본분산'],deviation:[Math.sqrt(variance),'분','표본 표준편차'],quartile:[q1,'분','하위 25%'],
    iqr:[q3-q1,'분','가운데 절반의 폭'],p90:[quantile(values,.9),'분','90백분위수']
  }
  if(results[key]){
    const [value,unit,name]=results[key]
    const x = v => 20+v/23*214
    const seen=new Map()
    const interval = key==='iqr'?[q1,q3]:key==='extent'?[2,hi]:null
    const hasMarker = !interval && key!=='variance' && key!=='deviation'
    const sd=Math.sqrt(variance)
    return {options,unit:'처리 시간 7건 · 가로축 분',
      explanation: name+'은 '+round(value)+unit+'입니다.'+(key==='iqr'?' 두 경계는 '+round(q1)+'분과 '+round(q3)+'분입니다.':key==='variance'||key==='deviation'?' 아래 선분은 평균에서 좌우로 표본 표준편차 한 개씩의 거리입니다.':''),
      art:<>{text(128,22,name+'   '+round(value)+' '+unit)}{line(x(0),82,x(23),82)}
        {[0,5,10,15,20].map(v=><g key={v}>{line(x(v),82,x(v),87)}{text(x(v),104,v)}</g>)}
        {values.map((v,i)=>{const n=seen.get(v)||0;seen.set(v,n+1);return <circle key={i} cx={x(v)} cy={72-n*11} r="4.6" fill={teal}/>})}
        {interval ? <>{line(x(interval[0]),48,x(interval[1]),48,gold,3)}{interval.map(v=><line key={v} x1={x(v)} y1="43" x2={x(v)} y2="53" stroke={gold}/>)}</>
          : hasMarker ? <path d={`M${x(value)-4},43h8l-4,9Z`} fill={gold}/>
          : <>{line(x(mean-sd),48,x(mean+sd),48,gold,3)}<circle cx={x(mean)} cy="48" r="4.4" fill={gold}/></>}
      </>}
  }
  let outputs, caption
  if(ranked) {
    const unique=[...new Set(values)]
    outputs=values.map(v=>1+(key==='rank'?values:unique).indexOf(v))
    caption='오름차순 순위'
  } else if (key==='cumsum'){
    let total=0;outputs=values.map(v=>(total+=v));caption='누적 시간(분)'
  } else {
    const cut=key==='quantize'?[2+(hi-2)/3,2+2*(hi-2)/3]:key==='quantile'?[quantile(values,1/3),quantile(values,2/3)]:[5,10]
    outputs=values.map(v=>1+cut.filter(c=>v>=c).length)
    caption='등급 경계 '+cut.map(round).join(' / ')+'분'
  }
  return {options, unit:'위쪽 입력 시간(분) · 아래쪽 계산값', explanation:caption+' 기준으로 '+outputs.join(' · ')+'을 얻습니다.',
    art:<>{text(128,20,caption)}{values.map((v,i)=><g key={i}>{text(xs[i],47,v)}
      {line(xs[i],54,xs[i],63,'#a8c1ba')}<rect x={xs[i]-13} y="67" width="26" height="24" rx="4" fill={pale}/>{text(xs[i],83,outputs[i])}</g>)}</>}
}

export default function DataVizExamples({ kind, live = false }) {
  const [alternateKind,setAlternateKind]=useState(null)
  const term=dictionary.get(kind)
  if(!term)return null
  const key=kind.slice('data-viz-'.length),alt=live && alternateKind===kind
  const demo = atlas.maps[key] ? project(key,alt) : atlas.distributions[key] ? distribution(key,alt)
    : atlas.spatial[key] ? geography(key,alt) : summary(key,alt)
  return <div className={'dv-example '+(live?'dv-live':'dv-mini')} aria-hidden={live?undefined:true}>
    <div className="dv-frame">
      <svg viewBox="0 0 256 122" role={live?'img':undefined} aria-label={live ? term.name+' · '+demo.options[+alt]:undefined}>{demo.art}</svg>
      {live && <small>{demo.unit}</small>}
    </div>
    {live && <><div className="dv-options" role="group" aria-label={term.name+' 표시 조건'}>
      {demo.options.map((s,i)=><button key={s} type="button" aria-pressed={Boolean(i)===alt}
        onClick={()=>setAlternateKind(i?kind:null)}>{s}</button>)}</div><p role="status">{demo.explanation}</p></>}
  </div>
}
