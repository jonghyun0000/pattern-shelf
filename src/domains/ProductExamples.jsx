import React, { useState } from 'react'
import { Bookmark, BookOpen, Check, ChevronRight, CornerDownRight, List, Search } from 'lucide-react'
import './product-examples.css'

function Choices({labels,value,choose}) {
  return <div className="px-choices">{labels.map((label,i) => <button type="button" aria-pressed={value === i} onClick={() => choose(i)} key={label}>{label}</button>)}</div>
}

function Funnel({live}) {
  const [mobile,setMobile] = useState(0)
  const counts = mobile ? [100,50,20] : [100,72,36]
  return <>
    <div className="px-sheet px-funnel">{['방문','상세 열기','북마크'].map((label,i) => <div key={label}><span>{label}</span><i style={{width:counts[i] + '%'}}/><strong>{counts[i]}명</strong></div>)}</div>
    {live && <><Choices labels={['데스크톱','모바일']} value={mobile} choose={setMobile}/><p role="status">샘플 방문자 100명 중 {counts[2]}명이 북마크했어요. 상세를 연 {counts[1]}명 중 {counts[1] - counts[2]}명이 다음 단계로 넘어가지 않았어요.</p></>}
  </>
}
function Wireframe({live}) {
  const [mode,choose] = useState(0)
  return <><div className="px-sheet px-wire"><div className="px-browser-line"><i/><i/><i/></div><div className="px-wire-heading"><b/><Search size={13}/></div>
    <div className={mode ? 'px-wire-list' : 'px-wire-grid'}>{[0,1,2].map(i => <div key={i}><i/><span/></div>)}</div></div>
    {live && <Choices labels={['격자 배치','목록 배치']} value={mode} choose={choose}/>}</>
}
function Prototype({live}) {
  const [step,setStep] = useState(0)
  const Icon = [Search,BookOpen,Check][step]
  const captions=['검색 결과','용어 상세','내 서가에 저장됨']
  return <><div className="px-sheet px-proto"><small>패턴서가</small><div><Icon size={21}/><b>{captions[step]}</b></div><span>{['토글 스위치','설정을 켜거나 끄는 스위치','저장한 용어 1개'][step]}</span><div className="px-dots">{captions.map((c,i) => <i key={c} data-selected={i===step}/>)}</div></div>
    {live && <button type="button" onClick={() => setStep((step+1)%3)}>{['용어 열기','북마크 저장','처음부터 체험'][step]}</button>}</>
}
function Flow({live}) {
  const [found,choose] = useState(0)
  return <><div className="px-sheet px-flow"><div><Search size={14}/> 검색</div><div className="px-fork">{['결과 있음','결과 없음'].map((x,i) => <div key={x} data-selected={i===found}><CornerDownRight size={13}/><small>{x}</small><ChevronRight size={11}/><b>{i ? '검색어 수정' : '상세 보기'}</b></div>)}</div></div>
    {live && <Choices labels={['결과 있음','결과 없음']} value={found} choose={choose}/>}</>
}
function Conversion({live}) {
  const [count,change] = useState(24)
  return <><div className="px-sheet px-rate"><div className="px-ring" style={{'--rate': count + '%'}}><strong>{count}%</strong></div><div><b>첫 북마크</b><small>방문자 100명</small><small>저장한 사람 {count}명</small></div></div>
    {live && <label className="px-range">저장한 사람 수 <b>{count}명</b><input type="range" min="0" max="100" value={count} onChange={e=>change(Number(e.target.value))}/></label>}</>
}
function Retention({live}) {
  const [day,choose] = useState(1)
  const days=['D1','D7','D30'], counts=[63,38,19]
  return <><div className="px-sheet px-retention"><div>{days.map((d,i)=><div key={d} data-selected={day===i}><small>{counts[i]}%</small><i style={{height:(counts[i]*.7+5)+'px'}}/><b>{d}</b></div>)}</div></div>
    {live && <><Choices labels={days} value={day} choose={choose}/><p role="status">같은 날 가입한 100명 중 정확히 {days[day].slice(1)}일 뒤 {counts[day]}명이 다시 용어를 열었어요.</p></>}</>
}
function ABTest({live}) {
  const [show,choose] = useState(0)
  return <><div className="px-ab">{['북마크','내 서가에 담기'].map((label,i)=><div key={label} className="px-sheet"><small>{i ? 'B안' : 'A안'}</small>{show ? <><b>{i ? '28%' : '24%'}</b><small>{i ? 28 : 24} / 100명 저장</small></> : <span><Bookmark size={13}/>{label}</span>}</div>)}</div>
    {live && <><Choices labels={['버튼 문구','예시 관측값']} value={show} choose={choose}/><p>{show ? '예시에서 관측된 차이는 4%p예요. 이 수치만으로 더 좋은 버전을 확정할 수는 없어요.' : '각 사용자에게 무작위로 한 버전을 배정하는 실험이에요. 여기서는 두 버전을 나란히 비교할 수 있어요.'}</p></>}</>
}
function Events({live}) {
  const [entries,change] = useState(live ? [] : ['term_open','bookmark_add'])
  const record = kind => change(current => [...current.slice(-3),kind])
  return <><div className="px-sheet px-log"><b><List size={13}/>이벤트 로그</b>{entries.length ? <ol aria-live="polite">{entries.map((name,i)=><li key={i}><i/>{name}<small>toggle</small></li>)}</ol> : <span>버튼을 눌러 첫 행동을 기록해 보세요.</span>}</div>
    {live && <div className="px-choices"><button type="button" onClick={()=>record('term_open')}>용어 열기</button><button type="button" onClick={()=>record('bookmark_add')}>북마크 추가</button><button type="button" disabled={!entries.length} onClick={()=>change([])}>로그 비우기</button></div>}</>
}
const scenes={'product-funnel':Funnel,'product-wireframe':Wireframe,'product-prototype':Prototype,'product-flow':Flow,'product-conversion':Conversion,'product-retention':Retention,'product-ab':ABTest,'product-event':Events}
export default function ProductExamples({kind,live=false}) {
  const Scene=scenes[kind]
  return <div className={'px-stage'+(live?' px-live':'')} aria-hidden={live ? undefined : true}><Scene live={live}/></div>
}
