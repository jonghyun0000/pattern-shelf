import React, { useEffect, useRef, useState } from 'react'
import { BookOpen, Check, ChevronLeft, ChevronRight, CircleDot, Download, FileText, GripVertical, Hand, Layers, MapPin, Minus, MousePointer2, MoveHorizontal, Plus, Search } from 'lucide-react'
import './interaction-examples.css'

function Button({ children, ...props }) {
  return <button type="button" className="ix-btn" {...props}>{children}</button>
}
function Caption({ children }) {
  return <small className="ix-caption" role="status">{children}</small>
}
function Pointer() { return <MousePointer2 className="ix-pointer" aria-hidden="true"/> }

function Hover({live}) {
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [manual, setManual] = useState(false)
  const on = !live || hover || focus || manual
  const tile = <><span className="ix-book"><BookOpen/></span><span><strong>디자인 노트</strong><small>{on ? '내용 미리보기' : '나의 책장'}</small></span>{!live && <Pointer/>}</>
  return <>{live ? <button type="button" className="ix-card ix-hover-target" data-on={on}
    onPointerEnter={e=>{if(e.pointerType !== 'touch') setHover(true)}} onPointerLeave={()=>setHover(false)}
    onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)} onClick={()=>setManual(true)}>{tile}</button>
    : <div className="ix-card ix-hover-target" data-on="true">{tile}</div>}
    {live && <><Button aria-pressed={manual} onClick={()=>setManual(!manual)}>{manual ? '터치 미리보기 끄기' : '터치로 미리보기'}</Button>
      <Caption>{on ? '강조 상태 · 내용이 보여요' : '카드에 포인터나 키보드 초점을 올려 보세요.'}</Caption></>}</>
}

function Focus({live}) {
  const [current,choose]=useState(null)
  return <><div className="ix-card ix-field-box">{['이름','메모'].map((name,i)=><label className="ix-field" key={name} data-on={live ? current === i : !i}><small>{name}</small>{live
    ? <input aria-label={name + ' 연습 입력'} placeholder={i ? '한 줄 메모' : '이름 입력'} onFocus={()=>choose(i)} onBlur={()=>choose(null)} maxLength={40}/>
    : <span>{i ? '한 줄 메모' : '이름 입력 │'}</span>}</label>)}</div>
    {live && <Caption>{current === null ? '칸을 선택한 뒤 Tab 키로 초점을 옮겨 보세요.' : ['이름','메모'][current]+' 칸에서 입력을 받아요.'}</Caption>}</>
}

function Active({live}) {
  const [down,setDown]=useState(false)
  const key=e=>[' ','Enter'].includes(e.key)
  const content=<><Download/> 내려받기</>
  return <>{live ? <button type="button" className="ix-press" data-down={down} onPointerDown={e=>{if(e.button===0){e.currentTarget.setPointerCapture(e.pointerId);setDown(true)}}} onPointerUp={()=>setDown(false)} onPointerCancel={()=>setDown(false)} onLostPointerCapture={()=>setDown(false)} onKeyDown={e=>{if(key(e))setDown(true)}} onKeyUp={e=>{if(key(e))setDown(false)}} onBlur={()=>setDown(false)}>{content}</button>
    : <div className="ix-press" data-down="true">{content}<Hand className="ix-pointer"/></div>}
    <Caption>{live ? (down ? '누르는 중' : '버튼을 누르고 있다가 떼 보세요.') : '누르는 동안'}</Caption></>
}

function Drag({live}) {
  const [done,setDone]=useState(false)
  const [offset,setOffset]=useState(null)
  const start=useRef(null)
  function begin(e){if(e.button!==0||start.current)return;e.currentTarget.setPointerCapture(e.pointerId);start.current={x:e.clientX,y:e.clientY,id:e.pointerId};setOffset({x:0,y:0})}
  function move(e){const a=start.current;if(a?.id===e.pointerId)setOffset({x:e.clientX-a.x,y:e.clientY-a.y})}
  function cancel(){start.current=null;setOffset(null)}
  function end(e){
    if(start.current?.id!==e.pointerId)return
    const board=e.currentTarget.closest('.ix-board')
    const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-ix-column]')
    if(target && board.contains(target))setDone(target.dataset.ixColumn==='done')
    cancel()
  }
  const item=<span className={'ix-task'+(offset ? ' ix-dragging':'')} style={offset ? {transform:'translate('+offset.x+'px,'+offset.y+'px)'} : undefined}
    {...(live ? {onPointerDown:begin,onPointerMove:move,onPointerUp:end,onPointerCancel:cancel,onLostPointerCapture:cancel} : {})}><GripVertical/>시안 검토</span>
  return <><div className="ix-board">{['대기','완료'].map((name,i)=><div key={name} data-ix-column={i?'done':'todo'}><small>{name}</small>{Number(done)===i ? item : <span className="ix-drop-zone">{live ? '놓기' : <MoveHorizontal/>}</span>}</div>)}</div>
    {live && <><Button onClick={()=>setDone(!done)}>{done?'대기로 이동':'완료로 이동'}</Button><Caption>카드를 다른 칸에 놓거나 이동 버튼을 누르세요.</Caption></>}</>
}

const covers=['산책 기록','지도 수집','바다 노트']
function Cover({index}){return <span className={'ix-cover ix-cover-'+index}><span className="ix-land"/><strong>{covers[index]}</strong></span>}
function PageButtons({index,choose}){return <div className="ix-controls"><Button aria-label="이전 표지" disabled={!index} onClick={()=>choose(index-1)}><ChevronLeft/></Button><span>{index+1} / {covers.length}</span><Button aria-label="다음 표지" disabled={index===2} onClick={()=>choose(index+1)}><ChevronRight/></Button></div>}
function Swipe({live}){
  const [index,choose]=useState(0)
  const start=useRef(null)
  function begin(e){if(e.button!==0||start.current)return;start.current=[e.clientX,e.clientY,e.pointerId];e.currentTarget.setPointerCapture(e.pointerId)}
  function end(e){if(start.current?.[2]!==e.pointerId)return;const [x,y]=start.current;start.current=null;const dx=e.clientX-x;if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(e.clientY-y))choose(n=>Math.max(0,Math.min(2,n+(dx<0?1:-1))))}
  return <><div className="ix-swipe-pad" {...(live ? {onPointerDown:begin,onPointerUp:end,onPointerCancel:()=>{start.current=null}}:{})}><Cover index={index}/>{!live&&<MoveHorizontal className="ix-swipe-hand"/>}</div>
    {live && <><PageButtons index={index} choose={choose}/><Caption>표지를 좌우로 밀거나 버튼으로 넘겨 보세요.</Caption></>}</>
}

function LongPress({live}){
  const [selected,select]=useState(false),[holding,hold]=useState(false)
  const timer=useRef(null), origin=useRef(null)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  function stop(){clearTimeout(timer.current);timer.current=null;origin.current=null;hold(false)}
  function begin(){if(timer.current!==null)return;hold(true);timer.current=setTimeout(()=>{select(true);hold(false)},600)}
  const key=e=>e.key===' '||e.key==='Enter'
  const content=<><span className="ix-note-symbol"><FileText/></span><strong>아이디어 메모</strong>{selected||!live?<Check/>:<CircleDot/>}</>
  return <>{live ? <button type="button" className="ix-card ix-note" data-on={selected} onContextMenu={e=>e.preventDefault()}
    onPointerDown={e=>{if(e.button!==0||origin.current)return;origin.current=[e.clientX,e.clientY,e.pointerId];e.currentTarget.setPointerCapture(e.pointerId);begin()}}
    onPointerMove={e=>{const a=origin.current;if(a&&a[2]===e.pointerId&&Math.hypot(e.clientX-a[0],e.clientY-a[1])>12)stop()}}
    onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} onBlur={stop}
    onKeyDown={e=>{if(key(e)){e.preventDefault();if(!e.repeat)begin()}}} onKeyUp={e=>{if(key(e)){e.preventDefault();stop()}}}>{content}</button>
    :<div className="ix-card ix-note" data-on="true">{content}</div>}
    <div className="ix-holdbar" data-on={holding} data-full={!live||selected}><i/></div>
    {live && <><Button aria-pressed={selected} onClick={()=>{stop();select(!selected)}}>{selected?'선택 해제':'선택 모드 켜기'}</Button><Caption>{selected?'메모 선택됨':holding?'누르는 중…':'메모를 0.6초간 누르고 있어 보세요.'}</Caption></>}</>
}

function DoubleClick({live}){
  const [picked,pick]=useState(false),[opened,open]=useState(false)
  const tile=<><FileText/><strong>{opened?'이번 주 할 일':'계획.txt'}</strong>{opened&&<small>새 용어 3개 정리하기</small>}</>
  return <>{live?<button type="button" className="ix-card ix-file" data-on={picked} onClick={()=>pick(true)} onDoubleClick={()=>{pick(true);open(true)}} onKeyDown={e=>{if(e.key==='Enter'){pick(true);open(true)}}}>{tile}</button>
    :<div className="ix-card ix-file" data-on="true">{tile}<MousePointer2 className="ix-pointer"/></div>}
    {live ? <><Button onClick={()=>{if(opened)pick(false);else pick(true);open(!opened)}}>{opened?'파일 닫기':'파일 열기'}</Button><Caption>{opened?'문서가 열렸어요.':picked?'선택됨 · 빠르게 두 번 클릭하면 열려요.':'한 번 클릭해서 선택하거나 두 번 클릭해 열어 보세요.'}</Caption></>:<span className="ix-chip">클릭 × 2</span>}</>
}

function ScrollSnap({live}){
  const [index,setIndex]=useState(0)
  const rail=useRef(null)
  function jump(n){const el=rail.current;if(el)el.scrollTo({left:n*el.clientWidth,behavior:'instant'})}
  return <>{live ? <div className="ix-rail" ref={rail} tabIndex={0} aria-label="가로 스크롤 스냅 예시"
    onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();jump(Math.max(0,Math.min(2,index+(e.key==='ArrowLeft'?-1:1))))}}}
    onScroll={e=>{const el=e.currentTarget;if(el.clientWidth)setIndex(Math.max(0,Math.min(2,Math.round(el.scrollLeft/el.clientWidth))))}}>{covers.map((c,i)=><div key={c}><Cover index={i}/></div>)}</div>
    :<div className="ix-track">{[0,1,2].map(i=><span key={i} data-on={i===1}><Layers/></span>)}</div>}
    {live ? <><PageButtons index={index} choose={jump}/><Caption>가로로 스크롤한 뒤 손을 떼면 표지에 맞춰 멈춰요.</Caption></>:<span className="ix-chip">스크롤 정렬점</span>}</>
}

function Pinch({live}){
  const [zoom,setZoom]=useState(100)
  const points=useRef(new Map()), base=useRef(null)
  function distance(){const [a,b]=Array.from(points.current.values());return Math.hypot(a.x-b.x,a.y-b.y)}
  function begin(e){if(points.current.size>=2)return;e.currentTarget.setPointerCapture(e.pointerId);points.current.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.current.size===2)base.current={distance:distance(),zoom}}
  function move(e){if(!points.current.has(e.pointerId))return;points.current.set(e.pointerId,{x:e.clientX,y:e.clientY});if(points.current.size===2&&base.current?.distance)setZoom(Math.round(Math.max(75,Math.min(200,base.current.zoom*distance()/base.current.distance))))}
  function end(e){points.current.delete(e.pointerId);base.current=null}
  return <><div className="ix-map-frame" {...(live?{onPointerDown:begin,onPointerMove:move,onPointerUp:end,onPointerCancel:end,onLostPointerCapture:end}:{})}>
    <div className="ix-map" style={{transform:'scale('+zoom/100+')'}}><i/><MapPin/><b>서가</b></div></div>
    {live?<><div className="ix-controls"><Button aria-label="축소" disabled={zoom<=75} onClick={()=>setZoom(Math.max(75,zoom-25))}><Minus/></Button><strong>{zoom}%</strong><Button aria-label="확대" disabled={zoom>=200} onClick={()=>setZoom(Math.min(200,zoom+25))}><Plus/></Button></div><Caption>도면 위에서 두 손가락을 벌리거나 모아 보세요.</Caption></>:<span className="ix-chip">두 손가락 확대</span>}</>
}

function Debounce({live}){
  const [draft,setDraft]=useState(''),[result,setResult]=useState('')
  useEffect(()=>{if(!live)return;const timer=setTimeout(()=>setResult(draft),500);return ()=>clearTimeout(timer)},[draft,live])
  return <><div className="ix-card ix-query"><Search/>{live?<input aria-label="검색어 연습" value={draft} maxLength={28} placeholder="검색어 입력" onChange={e=>setDraft(e.target.value)}/>:<strong>호버링 │</strong>}</div>
    <div className="ix-timeline"><i/><i/><i/><span>500ms</span><Check/></div>
    {live?<Caption>{draft!==result?'입력이 멈추기를 기다리는 중…':result?'반영된 검색어 · '+result:'마지막 입력 뒤 0.5초가 지나면 반영돼요.'}</Caption>:<span className="ix-chip">검색 1회</span>}</>
}

function Throttle({live}){
  const [stats,setStats]=useState({total:0,accepted:0,point:null})
  const last=useRef(-Infinity)
  function emit(point){const now=performance.now();const accept=now-last.current>=500;if(accept)last.current=now;setStats(s=>({total:s.total+1,accepted:s.accepted+Number(accept),point:accept?point:s.point}))}
  return <><div className="ix-sensor" onPointerMove={live?e=>{const r=e.currentTarget.getBoundingClientRect();emit(Math.round(e.clientX-r.left)+', '+Math.round(e.clientY-r.top))}:undefined}><MousePointer2/><span>{live ? (stats.point||'여기서 포인터 이동') : '좌표 샘플링'}</span></div>
    <div className="ix-readings"><span>입력 <b>{live?stats.total:12}</b></span><span>처리 <b>{live?stats.accepted:3}</b></span></div>
    {live&&<><Button onClick={()=>emit('버튼 입력')}>이벤트 보내기</Button><Caption>연달아 입력해도 0.5초 안에는 한 번만 처리해요.</Caption></>}</>
}

function Transition({live}){
  const [end,setEnd]=useState(false),[animate,enable]=useState(true)
  return <><div className="ix-card ix-stepper"><div><span>배송 정보</span><span>결제 확인</span></div><div className="ix-route" data-animated={animate} data-end={live?end:true}><i/></div></div>
    {live&&<><div className="ix-controls"><Button onClick={()=>setEnd(!end)}>{end?'이전 단계':'다음 단계'}</Button><Button aria-pressed={animate} onClick={()=>enable(!animate)}>{animate?'전환 효과 끄기':'전환 효과 켜기'}</Button></div><Caption>{animate?'450ms 전환 · 움직임 줄이기 설정을 따라요.':'즉시 전환'}</Caption></>}</>
}
const scenes={
  'ix-hover':Hover,'ix-focus':Focus,'ix-active':Active,'ix-drag':Drag,'ix-swipe':Swipe,'ix-long-press':LongPress,
  'ix-double-click':DoubleClick,'ix-scroll-snap':ScrollSnap,'ix-pinch':Pinch,'ix-debounce':Debounce,'ix-throttle':Throttle,'ix-transition':Transition
}
export default function InteractionExamples({kind,live=false}){
  const Scene=scenes[kind]
  return Scene?<div className={'ix-stage '+kind+(live?' ix-live':'')} aria-hidden={live?undefined:true}><div className="ix-demo"><Scene key={kind} live={live}/></div></div>:null
}
