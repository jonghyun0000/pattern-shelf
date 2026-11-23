import React, { useId, useRef, useState } from 'react'
import { ArrowDown, Bell, BookOpen, Check, List, MapPin, Navigation } from 'lucide-react'
import './accessibility-examples.css'

function Contrast({live}) {
  const [gray, setGray] = useState(95)
  const channel = gray / 255
  const luminance = channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  const ratio = 1.05 / (luminance + 0.05)
  return <><div className="az-panel az-contrast"><span style={{color:`rgb(${gray},${gray},${gray})`}}>가나다</span><b>{ratio.toFixed(2)}:1</b></div>
    {live && <><label className="az-range">회색 글자의 밝기 <input type="range" min="0" max="220" value={gray} onChange={e=>setGray(Number(e.target.value))}/></label><p role="status">일반 텍스트 AA 기준 {ratio >= 4.5 ? '충족' : '미달'} · 흰색 배경</p></>}</>
}
function Alt({live}) {
  const [asText, setAsText] = useState(false)
  const description = '워크숍 좌석 10개 중 3개 예약 가능'
  return <><div className="az-panel az-seats"><b><MapPin size={13}/>워크숍 좌석</b>
    {asText ? <p>{description}</p> : <div role="img" aria-label={description} className="az-seat-map">{Array.from({length:10},(_,n)=><i className={n < 7 ? 'taken' : ''} key={n}/>)}</div>}
    {!asText && <small>빈 좌석 3개</small>}</div>
    {live && <button type="button" aria-pressed={asText} onClick={()=>setAsText(!asText)}>{asText ? '좌석 그림 보기' : '대체 텍스트 보기'}</button>}</>
}
function Label({live}) {
  const id=useId()
  const [checked, setChecked]=useState(false)
  return <><div className="az-panel az-line"><Bell size={17}/>{live ? <><input id={id} type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/><label htmlFor={id}>마감 알림 받기</label></> : <><span className="az-check"><Check size={10}/></span><b>마감 알림 받기</b></>}</div>
    {live && <p role="status">문구를 눌러 보세요. 알림이 {checked ? '켜졌어요.' : '꺼져 있어요.'}</p>}</>
}
function Order({live}) {
  const refs=useRef([])
  const [index,setIndex]=useState(0)
  const labels=['일정','인원','확인']
  return <><div className="az-panel az-order">{labels.map((label,i)=>live ?
    <button key={label} ref={node=>{refs.current[i]=node}} type="button" onFocus={()=>setIndex(i)}><small>{i+1}</small>{label}</button>
    : <span key={label} className={index === i ? 'selected' : ''}><small>{i+1}</small>{label}</span>)}</div>
    {live && <><button type="button" onClick={()=>refs.current[(index+1)%labels.length]?.focus()}>다음 항목에 초점</button><p>Tab과 Shift+Tab으로 앞뒤 항목을 방문해 보세요.</p></>}</>
}
function Skip({live}) {
  const ref=useRef(null), id=useId()
  const [atMain,setAtMain]=useState(false)
  const jump=e=>{e.preventDefault();ref.current?.focus()}
  return <><div className="az-panel az-skip">
    {live ? <a href={'#'+id} onClick={jump}>본문 바로가기 <ArrowDown size={12}/></a> : <b>본문 바로가기 <ArrowDown size={12}/></b>}
    <div><List size={13}/>주 메뉴</div>
    <div ref={ref} id={id} tabIndex={live ? -1 : undefined} onFocus={()=>setAtMain(true)} onBlur={()=>setAtMain(false)} className={atMain?'selected':''}><BookOpen size={13}/>워크숍 본문</div></div>
    {live && <p role="status">{atMain ? '키보드 초점이 본문에 도착했어요.' : '링크를 실행해 본문으로 이동해 보세요.'}</p>}</>
}
function Landmark({live}) {
  const regions=[['header','페이지 머리말'],['nav','주 메뉴'],['main','본문']]
  const [index,choose]=useState(2)
  return <><div className="az-panel az-regions">{regions.map(([tag,label],i)=><div className={index===i?'selected':''} key={tag}><code>&lt;{tag}&gt;</code><span>{label}</span></div>)}</div>
    {live && <div className="az-controls">{regions.map(([tag,label],i)=><button key={tag} type="button" aria-pressed={index===i} onClick={()=>choose(i)}>{label}</button>)}</div>}</>
}
function LiveRegion({live}) {
  const [saved,setSaved]=useState(false), [changed,setChanged]=useState(false)
  return <><div className="az-panel az-live-area"><Bell size={17}/><b>상태 알림</b><span role={live ? 'status' : undefined}>{!live || changed ? (saved || !live ? '관심 목록에 저장했어요.' : '관심 목록에서 해제했어요.') : ''}</span></div>
    {live && <button type="button" aria-pressed={saved} onClick={()=>{setSaved(!saved);setChanged(true)}}>{saved ? '관심 해제' : '관심 목록에 저장'}</button>}</>
}
function Motion({live}) {
  const [reduce,setReduce]=useState(false), [arrived,setArrived]=useState(false)
  return <><div className="az-panel az-motion"><div><small>시작</small><small>도착</small></div><div className={'az-track'+(reduce?' reduce':'')}><i className={arrived?'arrived':''}><Navigation size={12}/></i></div></div>
    {live && <><div className="az-controls"><button type="button" aria-pressed={reduce} onClick={()=>setReduce(!reduce)}>모션 줄이기 {reduce?'켬':'끔'}</button>
      <button type="button" onClick={()=>setArrived(!arrived)}>{arrived ? '시작으로' : '도착으로'}</button></div><p>현재 단계는 {arrived?'도착':'시작'}이에요. 기기의 모션 감소 설정도 적용해요.</p></>}</>
}
const scenes={'a11y-contrast':Contrast,'a11y-alt':Alt,'a11y-label':Label,'a11y-order':Order,'a11y-skip':Skip,'a11y-landmark':Landmark,'a11y-live':LiveRegion,'a11y-motion':Motion}
export default function AccessibilityExamples({kind,live=false}) {
  const Scene=scenes[kind]
  return <div className={'az-stage'+(live?' az-live':'')}><Scene live={live}/></div>
}
