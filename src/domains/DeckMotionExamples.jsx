import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { deckMotionTerms } from './deck-motion-terms.js'
import './deck-motion-examples.css'

const byKind = new Map(deckMotionTerms.map(t => [t.kind, t]))
const teal = '#165c59', dark = '#1c3843', paper = '#fff9e9', gold = '#f4be64', red = '#c34b31'
const clamp = value => Math.min(1, Math.max(0, value))
const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
const mix = (a, b, t) => 'rgb(' + a.map((value, i) => Math.round(value + (b[i] - value) * t)).join(',') + ')'
const turn = Math.PI * 2
const tau = progress => turn * progress

function Page({ next = false }) {
  const bg = next ? '#f6c477' : teal
  const ink = next ? dark : paper
  return <>
    <rect width="300" height="156" fill={bg}/>
    <circle cx="231" cy="56" r="28" fill={next ? '#fff0c1' : gold}/>
    <path d={next ? 'M110 156 177 66 209 118 248 75 300 139V156Z' : 'M124 156 161 105 198 117 245 55 300 127V156Z'} fill={next ? '#d9754e' : '#488c7c'}/>
    <path d={next ? 'M108 156 180 110 228 128 273 97 300 114V156Z' : 'M140 156 196 123 247 130 300 97V156Z'} fill={next ? '#9c4139' : dark}/>
    <text x="23" y="41" fontSize="12" fontWeight="600" fill={ink}>{next ? '여름 캠페인' : '봄 캠페인'}</text>
    <text x="21" y="89" fontSize="37" fontWeight="850" fill={ink}>{next ? '7월' : '4월'}</text>
    <path d="M23 112h52" stroke={ink} strokeWidth="3"/>
  </>
}

function sector(start, width) {
  const point = angle => [150 + 180 * Math.sin(angle),78 - 180 * Math.cos(angle)].join(' ')
  return 'M150 78L' + point(start) + ' A180 180 0 ' + (width>Math.PI ? 1 : 0) + ' 1 ' + point(start+width) + 'Z'
}

function Reveal({ effect, t }) {
  switch (effect) {
    case 'split': return <rect x={150*(1-t)} width={300*t} height="156"/>
    case 'blind': return list(8,i=><rect key={i} x={i*37.5} width={37.5*t} height="156"/>)
    case 'random': return list(21,i=><rect key={i} y={i*7.5} width="300" height={7.6*clamp(5*t-(i*11%21)/5)}/>)
    case 'checker': return list(32,i=><rect key={i} x={i%8*37.5} y={Math.floor(i/8)*39}
      width={37.5*clamp(2*t-(i+Math.floor(i/8))%2)} height="39"/>)
    case 'strips': return list(8,i=><rect key={i} y={i*19.5} width={300*clamp(2*t-i/7)} height="19.6"/>)
    case 'wheel': return list(4,i=><path key={i} d={sector(tau(i/4),tau(t/4))}/>)
    case 'wedge': return <path d={sector(-Math.PI*t,tau(t))}/>
    case 'honey': return list(77,i=>{
      const y = Math.floor(i/11)
      const x = (i%11)*34 + (y%2 ? 17 : 0) - 17
      const size = 20.2 * clamp(2*t-(i%11)/10)
      const points = list(6,j=>[x + Math.sin(tau(j/6))*size, y*30 + Math.cos(tau(j/6))*size].join(',')).join(' ')
      return <polygon key={i} points={points}/>
    })
    default: return null
  }
}

function Transition({effect, t, uid, poster}) {
  const page = (next, transform, props={}) => <use href={'#'+uid+(next?'-b':'-a')} transform={transform} {...props}/>
  const old = page(false), incoming = page(true)
  const base = <defs><g id={uid+'-a'}><Page/></g><g id={uid+'-b'}><Page next/></g></defs>
  const centered = (x,scaleX,scaleY=scaleX) => 'translate('+x+' 78) scale('+scaleX+' '+scaleY+') translate(-150 -78)'
  function scene() {
    if (effect==='black' && poster) return <>
      {page(false,centered(49,.3))}
      <rect x="105" y="55" width="90" height="46" fill="#080808"/>
      {page(true,centered(251,.3))}
    </>
    if (t <= 0) return old
    if (t >= 1) return incoming
    switch(effect) {
      case 'push': return <>{page(false,'translate('+(-300*t)+' 0)')}{page(true,'translate('+(300-300*t)+' 0)')}</>
      case 'cover': return <>{old}{page(true,'translate('+(300-300*t)+' 0)')}</>
      case 'uncover': return <>{incoming}{page(false,'translate('+(-300*t)+' 0)')}</>
      case 'black': return t<.38 ? old : t<.62 ? <rect width="300" height="156" fill="#111"/> : incoming
      case 'comb': return <>{old}{list(6,i=><svg key={i} x="0" y={i*26} width="300" height="26" viewBox={'0 '+i*26+' 300 26'}>
        {page(true,'translate('+(i%2?-1:1)*300*(1-t)+' 0)')}
      </svg>)}</>
      case 'cube': return <>
        {page(false,'matrix('+(1-t)+' '+(-t*.08)+' 0 1 0 '+24*t+')')}
        {page(true,'matrix('+t+' '+((1-t)*.08)+' 0 1 '+300*(1-t)+' 0)')}
      </>
      case 'doors': case 'window': {
        const open = effect==='doors'
        const width = open ? 1-t : t
        return <>{open?incoming:old}{[0,1].map(side=>
          <svg key={side} x={side?300-150*width:0} y={13*(1-width)} width={150*width} height={130+26*width}
            viewBox={150*side+' 0 150 156'} preserveAspectRatio="none">{open?old:incoming}</svg>)}</>
      }
      case 'flip': return page(t>.5,centered(150,Math.abs(Math.cos(Math.PI*t)),1-.15*Math.sin(Math.PI*t)))
      case 'gallery': return <>
        {page(false,centered(150-230*t,1-.56*t,1-.38*t)+' translate(0 '+24*t+') skewY('+(-9*t)+')')}
        {page(true,centered(380-230*t,.44+.56*t,.62+.38*t)+' translate(0 '+(-24*(1-t))+') skewY('+9*(1-t)+')')}
      </>
      case 'switch': {
        const offset = 108*Math.sin(Math.PI*t)
        const a=page(false,centered(150-offset,1-.54*t))
        const b=page(true,centered(150+offset,.46+.54*t))
        return t<.5 ? <>{b}{a}</> : <>{a}{b}</>
      }
      case 'flythrough': return <>{page(false,centered(150,1+2*t),{opacity:1-t})}{page(true,centered(150,t),{opacity:t})}</>
      case 'shred': case 'vortex': return <>{incoming}{list(12,i=>{
        const v=clamp(1.35*t-(i*7%12)*.03)
        const transform=effect==='shred' ? 'translate(0 '+(i%2?-1:1)*156*v+')'
          : 'rotate('+v*240+' 150 78) '+centered(150,1-v)
        return <g key={i} transform={transform}><svg x={i*25} width="25" height="156" viewBox={i*25+' 0 25 156'}>{old}</svg></g>
      })}</>
      default: return <>{old}<clipPath id={uid+'-reveal'}><Reveal effect={effect} t={t}/></clipPath>
        <g clipPath={'url(#'+uid+'-reveal)'}>{incoming}</g></>
    }
  }
  return <>{base}{scene()}</>
}

function ObjectStudy({effect,t,uid}) {
  const left=1-t
  const curved=Math.sin(Math.PI*t)
  const states = {
    appear: {opacity:t<.35?0:1}, fade: {opacity:t},
    fly: {x:-216*left}, peek: {y:67*left}, zoom:{scale:t},
    growturn:{scale:t,angle:-155*left},
    bounce:{y:-130*left*Math.abs(Math.cos(Math.PI*3.5*t))},
    swivel:{width:Math.sin(Math.PI*t/2)},
    boomerang:{x:-210*left+117*curved,y:-46*Math.sin(tau(t)),angle:360*t},
    rise:{y:132*left**3-37*curved},
    stretch:{height:t,y:32*left}, expand:{width:t},
    lightspeed:{x:-230*Math.pow(left,3),skew:32*Math.sin(tau(t))*left},
    exit:{opacity:t<.67?1:0}, flyout:{x:t*220},
  }
  if (effect==='credits') return <g transform={'translate(0 '+(173-t*281)+')'}>
    {['함께 만든 사람들','기획   이새봄','디자인   김여름','진행   윤가을'].map((item,i)=>
      <text key={item} x="150" y={i*30} fontSize={i?15:20} fontWeight={i?550:800} textAnchor="middle" fill={teal}>{item}</text>)}
  </g>
  const {x=0,y=0,angle=0,scale=1,width=1,height=1,skew=0,opacity=1}=states[effect]
  const transform = 'translate('+(150+x)+' '+(83+y)+') rotate('+angle+') skewX('+skew+') scale('+scale*width+' '+scale*height+')'
  return <>
    <path d="M49 121H251" stroke="#a0aaa1" strokeDasharray="4 4"/>
    <clipPath id={uid+'-peek'}><rect x="85" y="50" width="130" height="66"/></clipPath>
    <g clipPath={effect==='peek'?'url(#'+uid+'-peek)':undefined}>
      <g transform={transform} opacity={opacity}>
        <rect x="-64" y="-32" width="128" height="64" rx="9" fill={teal}/>
        <path d="M-48 10v-9m9 9V-3m9 13V-12" stroke={gold} strokeWidth="5"/>
        <text x="17" y="10" fontSize="29" fontWeight="800" fill={paper} textAnchor="middle">+24%</text>
      </g>
    </g>
  </>
}

function Emphasis({effect,t,uid}) {
  const size=effect==='grow'||effect==='growcolor'?1+t*.31:1
  const angle=effect==='spin'?t*270:effect==='teeter'?Math.sin(3*Math.PI*t)*16:0
  const accent=mix([22,92,89],[182,68,42],t)
  const fill = effect==='fill'||effect==='growcolor' ? accent : effect==='desaturate' ? mix([22,92,89],[77,77,77],t) : teal
  if (effect==='wave'||effect==='colorwave') return <>{[...'함께한계절'].map((ch,i)=>{
    const strength=Math.sin(Math.PI*clamp(t*3-i*.5))
    return <text key={i} x={78+i*36} y={91-(effect==='wave'?strength*22:0)} fontSize="32" fontWeight="800"
      textAnchor="middle" fill={effect==='wave'?teal:mix([22,92,89],[225,102,47],strength)}>{ch}</text>
  })}</>
  const text = effect==='font'||effect==='style'?'Spring':'+24%'
  const color = effect==='fontcolor'?mix([255,249,233],[248,177,51],t):paper
  const font = effect==='font'&&t>.5?'Georgia, serif':'Arial, sans-serif'
  const fontSize = effect==='fontsize' ? 25+t*20 : 36
  const word = <text textAnchor="middle" fontSize={fontSize} fontWeight="bold" fontFamily={font}
    fontStyle={effect==='style'&&t>.5?'italic':'normal'} y="12">{text}</text>
  return <>
    {effect==='transparent' && <g fill={red}>{list(5,i=><circle key={i} cx={94+28*i} cy="78" r="10"/>)}</g>}
    <g transform={'translate(150 78) rotate('+angle+') scale('+size+')'} opacity={effect==='transparent'?1-.86*t:1}>
      <rect x="-84" y="-37" width="168" height="74" rx="10" fill={fill}
        stroke={effect==='line'?mix([22,92,89],[220,108,47],t):'none'} strokeWidth="8"/>
      <g fill={color}>{word}</g>
      {effect==='underline'&&<path d={'M-48 20h'+96*t} stroke={gold} strokeWidth="4"/>}
      {effect==='brush'&&<><clipPath id={uid+'-paint'}><rect x="-48" y="-37" width={96*t} height="74"/></clipPath>
        <g fill={gold} clipPath={'url(#'+uid+'-paint)'}>{word}</g></>}
    </g>
  </>
}


const tracks = {
  arc:'M31 111Q150 -42 269 111',
  turn:'M42 31V120H256',
  circle:'M150 22A56 56 0 1 1 150 134A56 56 0 1 1 150 22Z',
  eight:'M150 78C21 -85 21 241 150 78S279 241 150 78Z',
  sine:list(121,i=>[i?'L':'M',26+248*i/120,78-48*Math.sin(tau(i/60))].join(' ')).join(' '),
  decay:'M26 78Q53 -32 80 78Q107 161 134 78Q161 21 188 78Q215 114 242 78Q261 63 274 78',
  zigzag:'M26 116 57 40 88 116 119 40 150 116 181 40 212 116 243 40 274 116',
  stairs:'M36 30h57v31h57v31h57v31h57',
  curve:'M37 118C25 12 275 144 263 38',
  spring:list(181,i=>{
    const angle=tau(i/36)
    return [i?'L':'M',30+240*i/180+21*Math.sin(angle),78+44*Math.cos(angle)].join(' ')
  }).join(' '),
  spiral:list(121,i=>[i?'L':'M',150+(60-.44*i)*Math.cos(Math.PI*i/20),78+(60-.44*i)*Math.sin(Math.PI*i/20)].join(' ')).join(' '),
  loop:'M25 100C150 100 214 27 150 27S150 126 275 102',
  heartbeat:'M22 83H79L96 63 108 83 128 83 140 119 153 20 168 130 179 81 208 81 220 65 238 83H278',
  bounces:'M30 39Q52 39 70 123Q101 -43 132 123Q163 1 194 123Q219 45 244 123Q261 80 275 123',
  star:'M150 18 171 58 220 62 184 91 196 135 150 111 104 135 116 91 80 62 129 58Z',
  heart:'M150 133C-9 31 116 -10 150 50C184 -10 309 31 150 133Z',
  reverse:'M260 109C163 147 129 3 40 46',
  free:'M29 120L53 50H113Q151 19 167 77T239 103L270 41',
}

function Route({effect,t}) {
  const path=useRef(null)
  const dot=useRef(null)
  useLayoutEffect(()=>{
    const at=path.current.getPointAtLength(path.current.getTotalLength()*t)
    dot.current.setAttribute('transform','translate('+at.x+' '+at.y+')')
  },[t,effect])
  return <>
    <path ref={path} d={tracks[effect]} stroke="#73918d" fill="none" strokeDasharray="4 4" strokeWidth="2"/>
    <path d={tracks[effect]} pathLength="100" stroke={teal} fill="none" strokeDasharray={100*t+' 100'} strokeWidth="3"/>
    <g ref={dot}><circle r="10" fill={gold} stroke={dark} strokeWidth="2"/><circle r="3" fill={dark}/></g>
  </>
}

function Timing({effect,t}) {
  if(effect==='timer') return <>
    <text x="150" y="95" fill={teal} textAnchor="middle" fontWeight="800" fontSize="58">{t>=1?'종료':3-Math.floor(t*3)}</text>
    <rect x="45" y="119" width={210*(1-t)} height="6" fill={red}/>
  </>
  if(effect==='series'||effect==='category') return <>
    {['서울','인천','대전'].map((name,i)=><g key={i} transform={'translate('+(67+83*i)+' 0)'}>
      <text y="134" textAnchor="middle" fontSize="13" fill={dark}>{name}</text>
      {[42+11*i,79-10*i].map((h,j)=>{
        const factor = effect==='series'?clamp(2*t-j):clamp(3*t-i)
        return <rect key={j} y={110-h*factor} x={j?2:-22} width="20" height={h*factor} fill={j?teal:gold}/>
      })}
    </g>)}
    <path d="M21 111H279" stroke={dark}/>
    <circle cx="106" cy="15" r="5" fill={gold}/>
    <text x="117" y="19" fontSize="13" fill={dark}>작년</text>
    <circle cx="162" cy="15" r="5" fill={teal}/>
    <text x="173" y="19" fontSize="13" fill={dark}>올해</text>
  </>
  if (effect==='paragraph'||effect==='word') {
    const words=effect==='word'
    const items=words?['함께','걷는','길']:['새 도로 개통','환승 시간 단축','산책로 연결']
    return items.map((v,i)=><text key={v} x={words?82+i*68:150} y={words?87:48+i*39}
      opacity={clamp(4*t-i*1.45)} textAnchor="middle" fill={teal} fontSize={words?26:22} fontWeight="800">{v}</text>)
  }
  if (effect==='combo') return <g transform={'translate('+(60+154*clamp(2*t))+' 78) rotate('+120*clamp(2*t-1)+')'}>
    <rect x="-34" y="-29" width="68" height="58" fill={teal} rx="8"/><path d="M-16 0h32M3 -10l13 10L3 10" stroke={gold} fill="none" strokeWidth="5"/>
  </g>
  const sequence = effect==='dim'||effect==='hide'||effect==='after'
  const first = sequence || effect==='duration' ? clamp(2*t) : t
  const second = sequence ? clamp(2*t-1) : t
  const offsets = {
    repeat:[t,t===1?1:3*t%1], rewind:[clamp(t/.8),t<.8?t/.8:0],
    accel:[t,t*t], decel:[t,t*(2-t)], delay:[clamp(t/.75),clamp((t-.25)/.75)]
  }
  const positions=offsets[effect]||[first,second]
  return positions.map((v,i)=>{
    const finished=t>=.5&&i===0
    const opacity=finished && effect==='hide' ? 0 : finished && effect==='dim' ? .23 : 1
    return <g key={i} transform={'translate(0 '+(49+i*58)+')'} opacity={opacity}>
      <path d="M60 0H262" stroke="#b6c2b0" strokeWidth="2" strokeDasharray="4 3"/>
      <text x="29" y="6" fontSize="16" fontWeight="800" fill={dark}>{i?'B':'A'}</text>
      <circle cx={60+v*202} r="14" fill={i?red:teal}/>
    </g>
  })
}

const drawings = {slide:Transition, object:ObjectStudy, emphasis:Emphasis, path:Route, timing:Timing}
// Pick a frame where each technique is visible, including effects that switch instantly.
const posterFrames = {
  black: 0, flip: .31, fly: .62, peek: .67, growturn: .67, font: .86, style: .82,
  dim: .76, hide: .76, rewind: .91, repeat: .64, growcolor: .87, desaturate: .95,
  swivel: .34, flyout: .29, zoom: .56, rise: .24,
}
const timingNotes = {
  together: 'A와 B가 동시에 출발합니다.',
  after: 'A가 도착한 순간 B가 출발합니다.',
  delay: 'B는 A보다 0.5초 늦게 출발합니다.',
  duration: 'A는 1초, B는 2초 동안 이동합니다.',
  repeat: 'A가 한 번 이동하는 동안 B는 세 번 이동합니다.',
  rewind: '도착한 B만 곧바로 출발점으로 돌아갑니다.',
  accel: 'A의 속도는 일정하고 B는 점점 빨라집니다.',
  decel: 'A의 속도는 일정하고 B는 점점 느려집니다.',
  dim: 'A가 옅어지면 B가 출발합니다.',
  hide: 'A가 사라지면 B가 출발합니다.',
}

function Player({term,live}) {
  const uid = useId().replace(/[^a-z0-9]/gi,'')
  const [, ,family,effect] = term.kind.split('-')
  const Drawing = drawings[family]
  const [frame,setFrame] = useState(posterFrames[effect] ?? .43)
  const [running,setRunning] = useState(false)
  const [from,setFrom] = useState(0)
  const duration = effect==='timer' ? 3000 : 2000
  useEffect(()=>{
    if (!running) return
    let request
    const start = performance.now() - from*duration
    function tick(now) {
      const next = clamp((now-start)/duration)
      setFrame(next)
      if (next<1) request = requestAnimationFrame(tick)
      else {
        setFrom(0)
        setRunning(false)
      }
    }
    request = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(request)
  },[running,duration,from])

  function seek(next) {
    setRunning(false)
    setFrom(next===1 ? 0 : next)
    setFrame(next)
  }
  function toggle() {
    if (running) seek(frame)
    else {
      setFrame(from)
      setRunning(true)
    }
  }
  const value = Math.round(100*frame)
  const label = running ? '일시정지' : from>0 ? '이어서 재생' : '처음부터 재생'
  return <div className={'deck-move'+(live?' deck-move-live':'')} aria-hidden={live?undefined:true}>
    <svg viewBox="0 0 300 156" role={live?'img':undefined} aria-label={live?term.name+' 진행률 '+value+'%':undefined}>
      <rect width="300" height="156" fill={family==='slide'?dark:paper}/>
      <Drawing effect={effect} t={frame} uid={uid} poster={!live}/>
    </svg>
    {live && <div className="deck-move-controls">
      <button type="button" onClick={toggle}>{label}</button>
      <button type="button" className="deck-move-reset" aria-label="처음으로" title="처음으로" onClick={()=>seek(0)}>
        <RotateCcw size={16} aria-hidden="true"/>
      </button>
      <input type="range" min="0" max="100" aria-label={term.name+' 진행률'} value={value}
        aria-valuetext={value+'%'} onChange={event=>seek(Number(event.target.value)/100)}/>
      <span>{value}%</span>
    </div>}
    {live && timingNotes[effect] && <p>{timingNotes[effect]}</p>}
  </div>
}

export default function DeckMotionExamples({kind,live=false}) {
  const term=byKind.get(kind)
  return term?<Player key={kind} term={term} live={live}/>:null
}
