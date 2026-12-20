import React, { useState } from 'react'
import { playbookTerms } from './playbook-terms.js'
import './playbook-examples.css'

const examples = new Map(playbookTerms.map(term => [term.kind, term]))
const ink = '#193f45', ocean = '#146962', sky = '#9ecdc6', mist = '#deeeea'
const peach = '#f6ca8d', red = '#c85d3d', white = '#fffefa'
const colors = [sky, peach, '#c8d6ec', '#f1b9ad']
const tone = (index, active) => index === active ? ocean : colors[index]

function label(text, x, y, width = 80, color = ink, size = 13) {
  return <text x={x} y={y+4} textAnchor="middle" fill={color} fontWeight="700"
    fontSize={Math.min(size, width / Math.max(text.length, 1))}>{text}</text>
}
function box(x, y, w, h, fill, r=5) {
  return <rect x={x-w/2} y={y-h/2} width={w} height={h} rx={r} fill={fill}/>
}
function line(d, color=ink, width=2) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round"/>
}
function dot(x, y, r, fill=ocean) {
  return <circle cx={x} cy={y} r={r} fill={fill}/>
}
function times(n, draw) {
  return Array.from({length:n}, (_,i)=><g key={i}>{draw(i)}</g>)
}
function Person({x,y,fill}) {
  return <g>{dot(x,y-6,5,fill)}{box(x,y+6,16,10,fill,5)}</g>
}

function GroupSketch({kind,active}) {
  if(kind==='crowd')return <>{[1,2,4,8].map((n,i)=>
    <g key={n} transform={`translate(${47+75*i} 58)`}>
      {dot(0,0,34,i===active?mist:'#f1eee5')}
      {times(n,j=><Person x={n===1?0:Math.cos(j*2*Math.PI/n)*(n>4?24:15)}
        y={n<3?0:Math.sin(j*2*Math.PI/n)*(n>4?24:15)} fill={active===i?ocean:'#74888b'}/>)}
    </g>)}</>
  if(kind==='stations')return <>{line('M55 50H265',sky,5)}{times(3,i=><>
    {box(56+104*i,39,62,36,tone(i,active))}{box(56+104*i,61,75,7,ink)}
    <Person x={56+104*i} y={37} fill={i===active?white:ink}/>
    {active===i&&times(3,j=><Person x={34+104*i+22*j} y={88} fill={ocean}/>)}
  </>)}</>
  if(kind==='spectrum')return <>
    {line('M36 62H284',sky,4)}
    {times(8,i=><Person x={41+i*34} y={55} fill={i<4?ocean:red}/>)}
    {active>0&&times(4,i=>line(`M${41+34*i} 42 Q160 ${-15+i*13} ${279-34*i} 42`,i%2?red:ocean,1.6))}
    {label('준비 전',46,86)}{label('준비 완료',268,86)}</>
  if(kind==='symbols')return <g stroke={ocean} strokeWidth="3" fill="none">
    <circle cx="49" cy="55" r="17"/><rect x="82" y="38" width="34" height="34"/>
    <path d="M136 72 156 36 176 72Z"/><path d="M204 55c-7-13 17-16 12 1s-34 10-27-8 38-20 41 5"/>
    <circle cx="266" cy="36" r="7"/><path d="M266 43v19m-15-16 15 7 15-7m-27 32 12-16 12 16"/>
    {line(`M${[36,131,249][active]} 92h32`,red,4)}
  </g>
  if(kind==='partners')return <>
    {times(3,i=><g transform={`translate(${57+i*103} 60)`}>
      {i===active&&box(0,0,86,70,mist,20)}
      <Person x={-17} y={6} fill={ocean}/><Person x={17} y={6} fill={colors[i]}/>
      {line('M-23 -13Q0 -37 23 -13',i===active?red:sky)}
    </g>)}</>
  const isCircle = kind==='circle'
  return <>
    {isCircle?<ellipse cx="160" cy="57" rx="110" ry="41" stroke={sky} strokeWidth="2" fill="none"/>
      :line(kind==='triad'?'M72 82 160 24 248 82Z':'M54 26 160 58 262 28M58 90 160 58 262 88',sky,3)}
    {isCircle&&times(10,i=><Person x={160+110*Math.cos(i*Math.PI/5)} y={57+41*Math.sin(i*Math.PI/5)}
      fill={active===1?ocean:'#90b5b1'}/>)}
    {kind==='network'&&times(4,i=>dot(i%2?262:58,i<2?28:88,13,tone((i+1)%3,active)))}
    {kind==='network'?dot(160,58,23,ocean):times(3,i=><Person
      x={160+(i-1)*(isCircle?31:88)} y={i===1?(isCircle?42:25):(isCircle?67:81)} fill={active===i?red:ocean}/>)}
  </>
}

function DataSketch({kind,active}) {
  if(kind==='score')return <>
    {[4,5,4,4,5].map((n,i)=><g key={i}>{box(48+i*56,52,48,56,active===1?sky:mist)}
      {label(String(n),48+i*56,52,30,ink,22)}</g>)}
    {label(active===2?'22 / 25':'5회 × 5점',160,99,130,ocean)}</>
  if(kind==='capacity'||kind==='audit') {
    const values=kind==='capacity'?['40시간','12시간','28시간']:['3명','30분','90분']
    return <>{times(3,i=><>{box(64+96*i,60,72,63,tone(i,active))}
      {label(values[i],64+96*i,60,63,i===active?white:ink,16)}</>)}
      {label(kind==='capacity'?'−':'×',112,60,18)}{label('=',208,60,18)}</>
  }
  if(kind==='curves'||kind==='lead'){
    const labels=kind==='lead'?['보고 확인','문제 해결','코칭']:['좌석','메뉴 폭','주문 속도']
    return <>{times(3,i=>line(`M${64+i*96} 16V86`,mist,2))}
      {line('M64 23 160 37 256 73',active===1?sky:ocean,3)}
      {line('M64 79 160 55 256 21',active===0?peach:red,3)}
      {times(3,i=><>{dot(64+i*96,[23,37,73][i],4,active===1?sky:ocean)}
        {dot(64+i*96,[79,55,21][i],4,active===0?peach:red)}
        {label(labels[i],64+i*96,94,77,ink,11)}</>)}</>
  }
  if(kind==='matrix')return <>
    {times(36,i=>box(88+i%6*29,23+Math.floor(i/6)*14,26,12,[7,20,35][active]===i?ocean:mist,2))}
    {label('6 × 6',246,57,62,ocean,16)}</>
  if(kind==='ratings')return <>
    {label('모바일',51,37)}{label('전화',51,75)}
    {times(3,i=><>{box(116+68*i,37,61,32,i===active?ocean:mist)}
      {box(116+68*i,75,61,32,i===active?ocean:mist)}
      {label(['5','3','4'][i],116+68*i,37,36,i===active?white:ink)}
      {label(['3','5','3'][i],116+68*i,75,36,i===active?white:ink)}</>)}</>
  if(kind==='quadrant')return <>{times(4,i=>box(127+i%2*68,32+Math.floor(i/2)*46,65,43,active===i?sky:mist))}
    {dot([127,195,195][active],[32,32,78][active],8)}
    {label('효과 ↑',60,52,55)}{label('노력 →',268,88,54)}</>
  if(kind==='budget')return <>{[5,3,2].map((n,i)=><g key={i}>
    {times(n,j=>box(61+i*99,90-j*12,58,10,tone(i,active),4))}{label('$'+n,61+i*99,85-n*12,50)}
  </g>)}</>
  return <>{times(3,i=>dot(157+i*25,57,49-15*i,tone(2-i,active)))}
    {times(3,i=>label(String(i+1),208-i*42,57,20,active===i?white:ink))}</>
}

function ProcessSketch({kind,steps,active}) {
  const count=steps.length
  const cx=i=>160+(i-(count-1)/2)*(282/count)
  if(kind==='frame')return <>
    {box(160,56,166,88,sky)}{box(225,56,34,74,active===2?peach:ocean)}
    {times(3,i=>box(113+30*i,47,24,39,white,2))}
    <g transform="translate(151 75) scale(1.8)"><Person x={0} y={0} fill={ink}/></g>
    {box(126,85,18,23,red)}{box(176,85,18,23,red)}</>
  if(kind==='grid')return times(4,i=><>{box(104+i%2*112,31+Math.floor(i/2)*46,106,39,tone(i,active))}
    {label(steps[i][0],104+i%2*112,31+Math.floor(i/2)*46,91,i===active?white:ink)}</>)
  if(kind==='notes')return times(count,i=><g transform={`translate(${cx(i)} ${i%2?60:52}) rotate(${i%2?4:-4})`}>
    {box(0,0,78,66,tone(i,active),2)}{box(0,-32,29,10,'#e5dfc6',1)}
    {label(steps[i][0],0,2,69,i===active?white:ink)}</g>)
  if(kind==='compare')return <>
    {box(91,42,128,45,tone(0,active))}{box(229,42,128,45,tone(1,active))}
    {line('M91 65V77H229V65',ink,1.6)}{box(160,86,113,31,tone(2,active))}
    {times(3,i=>label(steps[i][0],[91,229,160][i],i===2?86:42,99,i===active?white:ink))}</>
  if(kind==='profile'||kind==='paper'||kind==='lanes'||kind==='dialog')return <>
    {kind==='profile'&&<g transform="translate(81 55) scale(2.6)"><Person x={0} y={0} fill={ocean}/></g>}
    {times(3,i=>{
      const x=kind==='profile'?199:kind==='dialog'?135+i%2*50:160
      return <>{box(x,25+i*32,kind==='lanes'?220:147,27,tone(i,active),kind==='dialog'?13:3)}
        {label(steps[i][0],x,25+i*32,129,i===active?white:ink,12)}
        {kind==='paper'&&dot(x-59,25+i*32,4,white)}
        {kind==='dialog'&&dot(x+(i%2?90:-90),25+i*32,10,ink)}</>
    })}</>
  if(kind==='funnel')return times(3,i=><>{box(160,25+i*33,210-i*52,30,tone(i,active),2)}
    {label(steps[i][0],160,25+i*33,96,i===active?white:ink,12)}</>)
  if(kind==='six')return times(6,i=><>{dot(48+i*45,55,20,tone(Math.floor(i/2),active))}
    {label(String(i+1),48+i*45,55,32,Math.floor(i/2)===active?white:ink)}</>)
  if(kind==='ladder')return times(3,i=><>{box(82+78*i,77-13*i,74,40+26*i,tone(i,active),3)}
    {label(steps[i][0],82+78*i,77-13*i,64,i===active?white:ink,12)}</>)
  if(kind==='focus')return <>
    {times(3,i=>dot(95,57,48-i*15,tone(2-i,active)))}
    {line('M95 57H141L170 30',ink,1.6)}{box(222,31,108,31,ocean)}
    {label(steps[active][0],222,31,99,white)}</>
  if(kind==='orbit')return <>
    {line('M160 26Q279 35 235 82Q160 111 85 82Q41 35 160 26',sky,4)}
    {times(3,i=>dot([160,235,85][i],[26,82,82][i],18,tone(i,active)))}</>
  const flip=kind==='back', chain=kind==='chain'
  return <>{line('M44 57H276',sky,chain?9:3)}
    {times(count,i=>{
      const x=flip?cx(count-i-1):cx(i)
      return <>{chain?box(x,57,72,44,tone(i,active)):dot(x,57,i===active?24:19,tone(i,active))}
        {label(chain?steps[i][0]:String(i+1),x,57,62,i===active?white:ink,chain?12:16)}
        {!chain&&i<count-1&&<g transform={`translate(${x+(flip?-1:1)*141/count} 57) scale(${flip?-1:1} 1)`}>{line('M-4 -5 2 0-4 5')}</g>}</>
    })}</>
}

const groupKinds = new Set(['crowd','partners','circle','triad','stations','network','symbols','spectrum'])
const dataKinds = new Set(['matrix','curves','lead','capacity','audit','budget','score','rings','quadrant','ratings'])
function CaseStudy({term,live}) {
  const {diagram,steps}=term
  const [active,setActive]=useState(0)
  const Drawing=groupKinds.has(diagram)?GroupSketch:dataKinds.has(diagram)?DataSketch:ProcessSketch
  return <div className={'pb-case'+(live?' pb-live':'')}>
    <svg className="pb-thumb" viewBox={live?'0 0 320 108':'0 0 320 140'} aria-hidden="true">
      <Drawing kind={diagram} steps={steps} active={active}/>
      {!live&&times(steps.length,i=>{
        const w=302/steps.length,x=9+w*(i+.5)
        return <>{box(x,122,w-4,24,i===active?ocean:mist,4)}
          {label(steps[i][0],x,122,w-10,i===active?white:ink,12)}</>
      })}
    </svg>
    {live&&<>
      <div className="pb-controls" role="group" aria-label={term.name+' 사례 선택'}>
        {steps.map(([name],i)=><button key={name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{name}</button>)}
      </div>
      <p role="status">{steps[active][1]}</p>
    </>}
  </div>
}

export default function PlaybookExamples({kind, live=false}) {
  const term=examples.get(kind)
  return term?<CaseStudy key={kind} term={term} live={live}/>:null
}
