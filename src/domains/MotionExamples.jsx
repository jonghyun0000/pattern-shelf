import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { motionTerms } from './motion-terms.js'
import './motion-examples.css'

const clamp = (x, lo=0, hi=1) => Math.max(lo,Math.min(hi,x))
const local = (t,from,to) => clamp((t-from)/(to-from))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const color = { ink:'#36354c', accent:'#7560ba', pink:'#dc968d', pale:'#e1daf4', mint:'#8bc0b0', paper:'#fffdf8' }
const { ink,accent,pink,pale,mint,paper } = color
const pointerKinds = new Set(['magnetic-button','mo-follower','mo-trail','mo-tilt','mo-mask','mo-crosshair'])
const scrollKinds = new Set(['mo-parallax','mo-pin','mo-scrub','mo-stack','mo-horizontal','mo-reading'])

function Text({x,y,children,size=10,fill=ink,anchor='middle',...rest}) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={fill} fontWeight="650" {...rest}>{children}</text>
}
function Dot({x,y,r=4,fill=accent}) { return <circle cx={x} cy={y} r={r} fill={fill}/> }
function Box({x,y,w,h,fill=paper,stroke='#c2b8d2',radius=5,...rest}) {
  return <rect x={x} y={y} width={w} height={h} rx={radius} fill={fill} stroke={stroke} {...rest}/>
}
function Card({x,y,w=132,h=49,label,fill=paper}) {
  return <g><Box x={x} y={y} w={w} h={h} fill={fill}/><rect x={x+7} y={y+8} rx="3" width="18" height="18" fill={accent} opacity=".45"/>
    <Text x={x+30} y={y+17} anchor="start" size={9}>{label}</Text><path d={`M ${x+30} ${y+23} h ${w*.29}`} stroke={ink} opacity=".22" strokeWidth="2.5"/></g>
}
function Surface({children,viewBox='0 0 220 108'}) {
  return <svg viewBox={viewBox} preserveAspectRatio="xMidYMid meet" className="mtx-svg" aria-hidden="true">{children}</svg>
}

const pointerCaptions = {
  'magnetic-button':'포인터를 버튼 가까이에 대 보세요. 버튼은 중앙에서 조금만 움직여요.',
  'mo-follower':'작은 원은 목표 위치, 큰 고리는 따라오는 장식이에요.',
  'mo-trail':'포인터를 움직이면 지나간 위치에 짧은 꼬리가 남아요.',
  'mo-tilt':'작품 카드 가장자리로 이동하며 카드 면의 기울기를 비교하세요.',
  'mo-mask':'포인터 주변의 원 안에서만 포스터 색상이 드러나요.',
  'mo-crosshair':'도면을 가로지르는 두 선의 교차점이 포인터 위치예요.'
}
function Poster({colored}) {
  return <g><rect width="220" height="108" fill={colored?'#f6debb':'#e5e1e8'}/><circle cx="151" cy="28" r="18" fill={colored?'#da8582':'#c5c0c7'}/>
    <path d="M0 97 58 23 108 65 159 40 220 91V108H0Z" fill={colored?mint:'#b0acb6'}/><path d="M0 97Q50 59 107 86T220 73V108H0Z" fill={colored?accent:'#85828c'}/></g>
}
const defaultPoint = {x:0,y:0}
function PointerScene({kind,live}) {
  const id=useId()
  const [point,setPoint]=useState(live?defaultPoint:{x:.39,y:-.28})
  const [trail,setTrail]=useState([])
  const [selected,select]=useState(false)
  const [followButton,setFollowButton]=useState(false)
  const nextKey=useRef(0)
  const canvas=useRef(null)
  const move = (x,y) => {
    const pt={x:clamp(x,-.93,.93), y:clamp(y,-.85,.85)}
    setPoint(pt)
    if(kind==='mo-trail') {
      const sample={...pt,id:nextKey.current++}
      setTrail(old=>[...old.slice(-7),sample])
    }
  }
  const fromEvent=e=>{
    const r=canvas.current.getBoundingClientRect()
    move(((e.clientX-r.left)/r.width)*2-1,((e.clientY-r.top)/r.height)*2-1)
  }
  const reset=()=>{setPoint(defaultPoint);setTrail([])}
  const handlers=live?{onPointerMove:fromEvent,onPointerDown:fromEvent,onPointerLeave:reset,onPointerCancel:reset}:{}
  const {x,y}=point
  const px=110+x*100, py=54+y*48
  const distance=Math.hypot(x,y)
  const pull=clamp(1-distance/.95)
  const dx=35*x*pull, dy=24*y*pull
  const Button = live ? 'button':'span'
  const history=live?trail:[{x:-.62,y:.31},{x:-.44,y:.13},{x:-.25,y:.25},{x:-.07,y:.13},{x:.10,y:-.02},{x:.25,y:-.2}]
  return <><div className={'mtx-canvas mtx-pointer '+kind} ref={canvas} {...handlers}>
    {kind==='magnetic-button' && <><div className="mtx-halo"/><Button className="mtx-magnet" style={{'--mx':dx+'px','--my':dy+'px'}} {...(live?{type:'button',onClick:()=>select(!selected),'aria-pressed':selected}:{})}>{selected?'신청됨':'전시 신청'}</Button></>}
    {kind==='mo-tilt' && <div className="mtx-tiltcard" style={{transform:`perspective(240px) rotateX(${-y*18}deg) rotateY(${x*24}deg)`}}><i/><b>밤의 산책</b><small>NIGHT WALK</small></div>}
    {kind==='mo-mask' && <Surface><defs><clipPath id={id}><circle cx={px} cy={py} r="26"/></clipPath></defs><Poster/><g clipPath={`url(#${id})`}><Poster colored/></g><circle cx={px} cy={py} r="26" stroke={paper} fill="none" strokeWidth="2"/></Surface>}
    {kind==='mo-follower' && <>{live && followButton ?
      <button type="button" className="mtx-follow-action" style={{left:`clamp(44px, ${50+x*45}%, calc(100% - 44px))`,top:`clamp(18px, ${50+y*43}%, calc(100% - 18px))`}} aria-pressed={selected} onClick={()=>select(!selected)}>{selected?'담았어요':'작품 담기'}</button>
      : <div className="mtx-orbit" style={{left:(50+x*45)+'%',top:(50+y*43)+'%'}}/>}
      <div className="mtx-target" style={{left:(50+x*45)+'%',top:(50+y*43)+'%'}}/></>}
    {kind==='mo-trail' && <Surface>{history.map((p,i)=><circle className={live?'mtx-residue':''} key={p.id??i} cx={110+p.x*100} cy={54+p.y*48} r={3+i*.5} fill={[mint,pink,accent][i%3]} opacity={.35+i*.09}/>)}<Dot x={px} y={py} r={4} fill={ink}/></Surface>}
    {kind==='mo-crosshair' && <Surface><Box x={18} y={10} w={184} h={88} fill={paper}/><path d="M35 78h38V49h60V30h43" stroke={mint} strokeWidth="7" fill="none"/><path d={`M0 ${py}H220 M${px} 0V108`} stroke={accent} strokeDasharray="3 2"/><Dot x={px} y={py}/></Surface>}
    {!live && ['magnetic-button','mo-tilt'].includes(kind) && <span className="mtx-static-cursor">➤</span>}
    </div>{live && <>{kind==='mo-follower' && <div className="mtx-tools" role="group" aria-label="따라오는 요소"><button type="button" aria-pressed={!followButton} onClick={()=>setFollowButton(false)}>원형 장식</button><button type="button" aria-pressed={followButton} onClick={()=>setFollowButton(true)}>따라오는 버튼</button></div>}
    <div className="mtx-tools" aria-label="포인터 위치 체험">{[['왼쪽',-.48,.16],['중앙',0,0],['오른쪽',.52,-.2]].map(([label,a,b])=><button type="button" key={label} onClick={()=>move(a,b)}>{label}</button>)}</div><p>{followButton?'포인터를 옮기면 버튼도 영역 안에서 따라와요. 멈춘 뒤 작품을 담아 보세요.':pointerCaptions[kind]}</p></>}</>
}

function ScrollArt({kind,t}) {
  switch(kind){
    case 'mo-parallax': return <Surface><rect width="220" height="108" fill="#e7e9f5"/><circle cx="160" cy={23-t*8} r="13" fill={pink}/><g transform={`translate(0,${12-t*18})`}><path d="M0 90 62 30 114 84 167 42 220 79V140H0Z" fill="#b8aed4"/></g><g transform={`translate(0,${24-t*49})`}><path d="M0 92Q44 44 96 79T220 62V160H0Z" fill={mint}/></g><path d={`M0 ${106-t*40}Q65 ${82-t*60} 120 ${104-t*62}T220 ${95-t*70}V130H0Z`} fill="#74659b"/></Surface>
    case 'mo-pin': {
      const y=t<.25?40-112*t:t>.72?12-(t-.72)*100:12
      return <Surface><Card x={18} y={y+12} w={91} h={51} label="제품"/><g transform={`translate(0,${56-t*140})`}>{['한눈에 보기','세부 사양','사용 장면','다음 작품'].map((v,i)=><g key={v}><Box x={119} y={i*43} w={86} h={36} fill={i%2?pale:paper}/><Text x={162} y={i*43+21}>{v}</Text></g>)}</g></Surface>
    }
    case 'mo-scrub':return <Surface><circle cx="110" cy="54" r="33" fill={paper} stroke="#bcafd1" strokeWidth="3"/>{Array.from({length:8},(_,i)=><path key={i} d="M110 24v4" transform={`rotate(${i*45} 110 54)`} stroke={accent} strokeWidth="2"/>)}<path d="M110 54V32" transform={`rotate(${360*t} 110 54)`} stroke={ink} strokeWidth="4" strokeLinecap="round"/><Dot x={110} y={54}/></Surface>
    case 'mo-stack':return <Surface>{['봄의 풍경','여름의 기록','가을의 빛'].map((v,i)=><Card key={v} x={36+i*3} y={14+i*6+Math.max(0,i*.48-t)*150} label={v} fill={[paper,'#d4e6de',pale][i]}/>)}</Surface>
    case 'mo-horizontal': return <Surface><g transform={`translate(${-207*t},0)`}>{['강','언덕','숲','바다'].map((v,i)=><g key={v}><Box x={17+i*103} y={16} w={91} h={73} fill={[pale,'#fee2d3','#d1e6dc',paper][i]}/><path d={`M${29+i*103} 63 l22 -26 15 18 17 -11 14 19z`} fill={accent} opacity=".55"/><Text x={64+i*103} y={80}>{v}</Text></g>)}</g></Surface>
    case 'mo-reading': return <Surface><Box x={13} y={24} w={194} h={60}/>{['작은','아이디어가','모여요'].map((v,i)=><Text key={v} x={[40,109,176][i]} y={58} size={15} opacity={.25+.75*local(t,i/3,(i+1)/3)}>{v}</Text>)}</Surface>
    default:return null
  }
}
function ScrollScene({kind,live}) {
  const ref=useRef(null)
  const [t,setT]=useState(live?0:.46)
  const seek=value=>{
    setT(value)
    if(ref.current) ref.current.scrollTop=value*(ref.current.scrollHeight-ref.current.clientHeight)
  }
  return <><div className="mtx-canvas"><ScrollArt kind={kind} t={t}/>
    {live && <div className="mtx-scrollcapture" ref={ref} tabIndex={0} role="region" aria-label="스크롤 예시 영역" onScroll={e=>{const el=e.currentTarget;setT(clamp(el.scrollTop/(el.scrollHeight-el.clientHeight)))}}><div/></div>}
  </div>{live && <><label className="mtx-range">스크롤 위치 <b>{Math.round(t*100)}%</b><input type="range" min="0" max="100" value={Math.round(t*100)} onChange={e=>seek(Number(e.target.value)/100)}/></label><p>장면 안에서 스크롤하거나 슬라이더로 구간을 탐색하세요.</p></>}</>
}

const curve = 'M24 83 C61 78 83 4 121 32 S163 94 198 33'
function pathPoint(t){
  const segment=t<=.5?[[24,83],[61,78],[83,4],[121,32]]:[[121,32],[159,60],[163,94],[198,33]]
  const u=(t<=.5?t:t-.5)*2, v=1-u
  return [0,1].map(axis=>v**3*segment[0][axis]+3*v*v*u*segment[1][axis]+3*v*u*u*segment[2][axis]+u**3*segment[3][axis])
}
function TimedArt({kind,t}) {
  const sine=(1-Math.cos(t*Math.PI))/2
  switch(kind){
    case 'mo-easing':return <Surface>{[['등속',t],['이징',sine]].map(([label,v],i)=><g key={label}><Text x={34} y={40+i*30}>{label}</Text><path d={`M60 ${37+i*30}h134`} stroke="#c4b9d4" strokeWidth="3"/><Dot x={60+134*v} y={37+i*30} r={7} fill={i?accent:mint}/></g>)}</Surface>
    case 'mo-spring':{const x=37+126*(1-Math.exp(-5.8*t)*(Math.cos(13*t)+5.8/13*Math.sin(13*t)));return <Surface><path d="M163 16v77" stroke={pink} strokeDasharray="4 3"/><Text x={163} y={101}>목표</Text><polyline points={Array.from({length:18},(_,i)=>`${20+(x-20)*i/17},${i===0||i===17?54:54+(i%2?6:-6)}`).join(' ')} stroke={accent} fill="none" strokeWidth="2"/><Dot x={x} y={54} r={9}/></Surface>}
    case 'mo-stagger':return <Surface>{['가','나','다'].map((v,i)=>{const a=local(t,i*.18,i*.18+.48);return <g key={v} transform={`translate(0,${(1-a)*27})`} opacity={.16+.84*a}><Box x={29+55*i} y={25} w={47} h={51} fill={[pale,'#cee5dd','#f6d8cd'][i]}/><Text x={52+55*i} y={55} size={16}>{v}</Text></g>})}</Surface>
    case 'mo-keyframe':return <Surface><path d="M24 82 110 28 196 82" fill="none" stroke={accent} strokeDasharray="3 3"/>{[[24,82],[110,28],[196,82]].map(([x,y])=><Dot key={x} x={x} y={y} r={4} fill={mint}/>)}<Dot x={24+172*t} y={28+54*Math.abs(2*t-1)} r={8}/></Surface>
    case 'mo-yoyo':return <Surface><Box x={23} y={42} w={174} h={24} radius={12} fill={paper}/><Dot x={37+147*(1-Math.abs(2*t-1))} y={54} r={9}/><Text x={110} y={87}>{t<.5?'가는 길':'돌아오는 길'}</Text></Surface>
    case 'mo-timeline':return <Surface>{[['표지',0,.4],['선',.3,.77],['제목',.63,1]].map(([word,a,b],i)=><g key={word}><Text x={26} y={27+i*25}>{word}</Text><Box x={48+145*a} y={18+i*25} w={145*(b-a)} h={14} fill={[pale,'#cde7da','#f7d7ca'][i]}/><rect x={48+145*a} y={18+i*25} width={145*(b-a)*local(t,a,b)} height={14} rx={4} fill={accent} opacity=".65"/></g>)}<path d={`M${48+145*t} 9v84`} stroke={ink} strokeWidth="2"/></Surface>
    case 'mo-path':{const [x,y]=pathPoint(t);return <Surface><path d={curve} stroke={mint} strokeWidth="5" fill="none"/><Dot x={x} y={y} r={8}/></Surface>}
    case 'mo-pivot':return <Surface>{[0,1].map((_,i)=>{const x=33+100*i, pivot=i?x:x+25;return <g key={x}><Box x={x} y={34} w={50} h={28} fill="none" strokeDasharray="3 3"/><rect x={x} y={34} width={50} height={28} rx="3" fill={i?mint:pale} stroke={accent} transform={`rotate(${-50*t} ${pivot} 48)`}/><Dot x={pivot} y={48} r={3}/><Text x={x+25} y={88}>{i?'왼쪽 축':'중심축'}</Text></g>})}</Surface>
    case 'mo-morph':{const points=Array.from({length:12},(_,i)=>{const a=i*Math.PI/6-Math.PI/2;const r=(i%4===0?37:16)*(1-t)+33*t;return [110+r*Math.cos(a),54+r*Math.sin(a)]});return <Surface><polygon points={points.map(p=>p.join(',')).join(' ')} fill={pale} stroke={accent} strokeWidth="2"/>{points.map(([x,y],i)=><Dot key={i} x={x} y={y} r={2.3}/>)}</Surface>}
    case 'mo-stroke':return <Surface><path d={curve} fill="none" stroke="#c5c3cf" strokeDasharray="3 4"/><path d={curve} fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-t}/><Dot x={24} y={83} r={4} fill={mint}/></Surface>
    case 'mo-type':{const sentence='함께 보러 갈까요?';return <Surface><Box x={16} y={27} w={188} h={53}/><Text x={30} y={59} anchor="start" size={16}>{sentence.slice(0,Math.round(t*sentence.length))}│</Text></Surface>}
    case 'mo-marquee':return <Surface><Box x={0} y={32} w={220} h={44} radius={0} fill={accent}/><g transform={`translate(${-100*t},0)`}>{[0,1,2,3].map(i=><Text key={i} x={50+i*100} y={59} fill={paper} size={15}>북 마켓 ✷</Text>)}</g></Surface>
    case 'mo-pixel':return <Surface>{Array.from({length:40},(_,i)=>{const row=Math.floor(i/8),col=i%8;const on=t>=(row+col+1)/12;return <rect key={i} x={30+col*20} y={9+row*18} width={19.8} height={17.8} fill={on?(row%2?mint:'#b9d8c8'):(col%2?pale:'#d5cce9')}/>})}</Surface>
    case 'mo-shared':{const x=24+91*t,y=30-15*t,w=30+53*t,h=37+36*t;return <Surface><Box x={14} y={18} w={79} h={71}/><Box x={104} y={9} w={104} h={90}/><path d="M23 75h55m36 13h67" stroke="#bdb2cb" strokeWidth="3"/><rect x={x} y={y} width={w} height={h} rx="3" fill={accent}/><Text x={x+w/2} y={y+h*.6} size={11+6*t} fill={paper}>밤</Text></Surface>}
    default:return null
  }
}

function TimedScene({kind,live}) {
  const [t,setT]=useState(live?0:.40)
  const [playing,setPlaying]=useState(false)
  const cursor=useRef(0)
  const seek=n=>{cursor.current=n;setT(n)}
  useEffect(()=>{
    if(!playing) return
    if(reduced()){seek(1);setPlaying(false);return}
    let id
    const start=performance.now(), prior=cursor.current
    const draw=now=>{
      const elapsed=prior+(now-start)/1800
      const next=kind==='mo-marquee' ? elapsed%1 : clamp(elapsed)
      seek(next)
      if(next<1) id=requestAnimationFrame(draw)
      else setPlaying(false)
    }
    id=requestAnimationFrame(draw)
    return ()=>cancelAnimationFrame(id)
  },[playing,kind])
  const play=()=>{
    if(playing){setPlaying(false);return}
    if(reduced()){seek(1);return}
    if(cursor.current>=.999) seek(0)
    setPlaying(true)
  }
  return <><div className="mtx-canvas"><TimedArt kind={kind} t={t}/></div>
    {live && <><div className="mtx-tools"><button type="button" onClick={play}>{playing?'일시정지':t>=.999?'다시 재생':'재생'}</button><button type="button" onClick={()=>{setPlaying(false);seek(0)}}>처음으로</button></div>
      <label className="mtx-range">재생 위치 <b>{Math.round(t*100)}%</b><input type="range" min="0" max="100" value={Math.round(t*100)} onChange={e=>{setPlaying(false);seek(Number(e.target.value)/100)}}/></label>
      {kind==='mo-type'&&<p>완성 문장 · 함께 보러 갈까요?</p>}</>}</>
}
function FlipScene({live}) {
  const [reversed,setReversed]=useState(false)
  const items=useRef(new Map()), before=useRef(null), active=useRef([])
  const reverse=()=>{active.current.forEach(a=>a.cancel()); before.current=new Map(Array.from(items.current,([k,el])=>[k,el.getBoundingClientRect().left]));setReversed(!reversed)}
  useLayoutEffect(()=>{
    if(!before.current) return
    const first=before.current;before.current=null
    if(reduced()) return
    active.current=Array.from(items.current,([k,el])=>{
      const delta=first.get(k)-el.getBoundingClientRect().left
      return el.animate([{transform:`translateX(${delta}px)`},{transform:'translateX(0)'}],{duration:620,easing:'ease-out'})
    })
    return ()=>active.current.forEach(a=>a.cancel())
  },[reversed])
  const order=reversed?['다','나','가']:['가','나','다']
  return <><div className="mtx-canvas"><div className="mtx-reorder">{order.map(v=><span data-label={v} key={v} ref={el=>{if(el)items.current.set(v,el);else items.current.delete(v)}}>{v}</span>)}</div></div>{live && <><button type="button" onClick={reverse}>순서 뒤집기</button><p role="status">최종 배치 · {order.join(', ')}</p></>}</>
}
function Ripple({live}) {
  const [wave,setWave]=useState(null)
  const at=useRef(null), serial=useRef(0)
  const Tag=live?'button':'span'
  const handlers=live?{type:'button',onPointerDown:e=>{const r=e.currentTarget.getBoundingClientRect();at.current={x:100*(e.clientX-r.left)/r.width,y:100*(e.clientY-r.top)/r.height}},onClick:e=>{const center=e.detail===0?null:at.current;setWave({id:++serial.current,...(center||{x:50,y:50})});at.current=null}}:{}
  const mark=live?wave:{x:34,y:60,id:0}
  return <><div className="mtx-canvas"><Tag className="mtx-ripple" {...handlers}>{mark && <i key={mark.id} className={live?'runs':''} style={{left:mark.x+'%',top:mark.y+'%'}}/>}<b>도장 찍기</b></Tag></div>{live&&<p role="status">{wave?`${wave.id}번째 도장을 찍었어요.`:'버튼의 왼쪽이나 오른쪽을 눌러 보세요.'}</p>}</>
}
export default function MotionExamples({kind,live=false}) {
  const term=motionTerms.find(v=>v.id===kind)
  if(!term) return null
  const Scene=pointerKinds.has(kind)?PointerScene:scrollKinds.has(kind)?ScrollScene:kind==='mo-flip'?FlipScene:kind==='mo-ripple'?Ripple:TimedScene
  return <div className={'mtx-stage'+(live?' mtx-live':'')}><Scene key={kind} kind={kind} live={live}/></div>
}
