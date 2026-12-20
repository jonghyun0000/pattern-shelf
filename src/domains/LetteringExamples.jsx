import React, { useId, useState } from 'react'
import { letteringTerms } from './lettering-terms.js'
import samples from './lettering-specimens.json'
import './lettering-examples.css'

const entries = new Map(letteringTerms.map(item => [item.kind, item]))
const ink = '#243c41'
const accent = '#aa452e'
const teal = '#146b65'
const grid = '#afc9c2'

function Anatomy({term, applied}) {
  const clip = useId().replace(/[^a-z0-9_-]/gi, '')
  const [height, path] = samples.glyphs[term.glyph]
  const scale = Math.min(108 / 1100, 104 / height)
  // Broad negative spaces need the bordering strokes visible in the loupe.
  const zoom = { 'lettering-counter':1.45, 'lettering-aperture':1.7, 'lettering-eye':2.15 }[term.id] || 4
  const x = (applied ? 78 : 150) - 550 * scale
  const y = 73 - height * scale / 2
  const fx = term.x * 11
  const fy = term.y * height / 100
  const cx = x + fx * scale
  const cy = y + fy * scale
  return <>
    <path d={path} transform={`translate(${x} ${y}) scale(${scale})`} fill={ink}/>
    {applied && <>
      <path d={`M${cx} ${cy}L221 73`} stroke={accent} strokeWidth="1.5" strokeDasharray="4 3"/>
      <circle cx={cx} cy={cy} r={49/zoom} fill="#ffb288" fillOpacity=".4" stroke={accent} strokeWidth="2"/>
      <clipPath id={clip}><circle cx="221" cy="73" r="49"/></clipPath>
      <circle cx="221" cy="73" r="49" fill="#fae8d4"/>
      <g clipPath={'url(#'+clip+')'}>
        <path d={path} transform={`translate(221 73) scale(${scale * zoom}) translate(${-fx} ${-fy})`} fill={ink}/>
      </g>
      <circle cx="221" cy="73" r="49" stroke={accent} strokeWidth="2" fill="none"/>
    </>}
  </>
}

function Family({term, applied}) {
  const family = applied ? term.family : term.compare
  const [height, path] = samples.styles[family]
  const scale = Math.min(202 / 1100, 80 / height)
  return <>
    <path d={path} transform={`translate(${150-550*scale} ${60-height*scale/2}) scale(${scale})`} fill={ink}/>
    <path d="M32 108H268" stroke={grid}/>
    <text x="150" y="130" textAnchor="middle" fill={teal} fontSize="14" fontWeight="650">{family}</text>
  </>
}

// Use the same local variable font for every feature pair. Each tuple separates
// the glyphs that change from their surrounding text.
const features = {
  onum:['','1937','', 'lnum'],
  lnum:['','5291','', 'onum'],
  pnum:['','1118','', 'tnum'],
  zero:['','O0O',''],
  frac:['','3/8',''],
  numr:['','3','/8'],
  dnom:['3/','8',''],
  sups:['m','2',''],
  subs:['H','2','O'],
  ordn:['21','st',''],
  case:['A','27','Z'],
  ss01:['','вгдж',''],
  locl:['','б',''],
}
function Feature({tag, applied}) {
  const [before, sample, after, alternative] = features[tag]
  const setting = applied ? '"' + tag + '" 1' : alternative ? '"' + alternative + '" 1' : '"' + tag + '" 0'
  const language = tag === 'locl' && applied ? 'sr' : 'ru'
  return <>
    <path d="M20 99H280" stroke={grid} strokeDasharray="3 2"/>
    <text x="150" y="99" textAnchor="middle" fontSize="79" fill={ink}
      fontFamily="LetteringSource, serif" fontWeight="500" lang={language}>
      {before}<tspan style={{fontFeatureSettings:setting}} fill={teal}>{sample}</tspan>{after}
    </text>
  </>
}

function Label({x=150,y,text,color=ink,size=17,anchor='middle',...rest}) {
  return <text x={x} y={y} fontSize={size} fontWeight="600" textAnchor={anchor} fill={color} {...rest}>{text}</text>
}
const wraps = {
  'word-wrap':[['올해의 디자인전','시회 안내'],['올해의','디자인전시회 안내']],
  syllable:[['문의처','데이터지원센터'],['문의처 데이터','지원센터']],
  'line-start':[['현장 안내(오전',') 및 질의응답'],['현장 안내(오','전) 및 질의응답']],
  'line-end':[['제안의 목적은 “','비용 절감”입니다.'],['제안의 목적은','“비용 절감”입니다.']],
  nonbreak:[['최대 적재량 25','kg 이하'],['최대 적재량','25 kg 이하']],
  hyphen:[['useful','information'],['useful infor-','mation']],
  balanced:[['모든 팀이 함께 만드는','변화'],['모든 팀이','함께 만드는 변화']],
}

function Wrap({type, applied}) {
  const lines = wraps[type][Number(applied)]
  const center = type === 'balanced'
  const useNarrow = type==='syllable' || type==='word-wrap'
  return <>
    <path d={useNarrow?'M43 29V117M202 29V117':'M43 29V117M257 29V117'} stroke={grid} strokeDasharray="3 3"/>
    {lines.map((text,i) => <Label key={i} y={65+i*31} x={center?150:50} text={text} size={20}
      color={i ? teal : ink} anchor={center?'middle':'start'}/>)}
  </>
}

const sentences = ['우리가 그리는 내일', '작은 발견에서 시작하는', '공간의 변화']
function Alignment({type,applied}) {
  const anchor = type === 'right' ? 'end' : type === 'center' ? 'middle' : 'start'
  const align = applied ? anchor : type === 'left' ? 'end' : 'start'
  const x = align === 'end' ? 261 : align === 'middle' ? 150 : 39
  const rules = align === 'middle' ? 'M150 15V131' : 'M37 15V131M263 15V131'
  return <>
    <path d={rules} stroke={grid} strokeDasharray="3 3"/>
    {sentences.map((text,i)=>{
      const stretch = (type==='justify' && applied && i<2) || (type==='last' && (i<2 || !applied))
      return <Label key={text} text={text} x={x} y={47+i*32} color={i===2 ? teal : ink}
        anchor={align} textLength={stretch?222:undefined} lengthAdjust="spacing"/>
    })}
  </>
}

function Vertical({type,applied}) {
  if (type==='vertical' && !applied) return <Label text="한글의 아름다움" y={80} size={22}/>
  if (type==='orientation') return <>
    {applied ? ['A','I'].map((letter,i)=><Label key={i} text={letter} x={150} y={39+28*i} size={23} color={teal}/>)
      : <Label text="AI" x={0} y={0} transform="translate(142 48) rotate(90)" size={25} color={teal}/>}
    <Label text="소" y={96} size={22}/><Label text="식" y={123} size={22}/>
  </>
  const cols = type==='upright' ? [applied?['12','월','호']:['1','2','월','호']] : [['한','글','의'],['아','름','다','움']]
  return cols.map((letters,j)=><g key={j}>{letters.map((letter,i)=>
    <Label key={i} text={letter} color={j===0?teal:ink} x={cols.length===1?150:171-42*j} y={40+i*28} size={22}/>)}</g>)
}

function PageBreak({type,applied}) {
  const widow = type==='widow'
  const count = widow ? (applied ? 2 : 3) : (applied ? 0 : 1)
  const lines = ['새로운 기획은','작은 질문에서','언제나 다시','시작됩니다.']
  return <>
    {[14,155].map(x=><rect key={x} x={x} y="11" width="131" height="124" rx="3" fill="#f0eee4" stroke={grid}/>)}
    {lines.map((text,i)=>{
      const left=i<count
      const y=left?117-23*(count-1-i):36+23*(i-count)
      const detached=!applied && (widow?!left:left)
      return <Label key={i} text={text} x={left?27:167} y={y} size={15} anchor="start" color={detached?accent:teal}/>
    })}
    {!widow && [30,51,72].map(y=><path key={y} d={'M28 '+y+'h98'} stroke={grid} strokeWidth="5"/>)}
  </>
}

function Layout({type,applied}) {
  if (wraps[type]) return <Wrap type={type} applied={applied}/>
  switch(type) {
    case 'left':case 'right':case 'center':case 'justify':case 'last':
      return <Alignment type={type} applied={applied}/>
    case 'vertical':case 'upright':case 'orientation':
      return <Vertical type={type} applied={applied}/>
    case 'widow':case 'orphan':return <PageBreak type={type} applied={applied}/>
    case 'hanging':return <>
      <path d="M47 27V118" stroke={grid} strokeWidth="1.5"/>
      <Label text="“" x={applied?34:48} y={67} color={teal} size={26} anchor="start"/>
      <Label text="배움은 늘" x={applied?49:63} y={67} size={22} anchor="start"/>
      <Label text="질문에서 시작한다.”" x={49} y={98} size={22} anchor="start"/>
    </>
    case 'inset':return <>
      {[25,122].map(y=><path key={y} d={'M32 '+y+'h236'} stroke={grid} strokeWidth="4"/>)}
      <path d="M32 32v83M268 32v83" stroke={grid} strokeDasharray="3 3"/>
      <path d={applied?'M63 43v61M237 43v61':'M33 43v61M267 43v61'} stroke={teal} strokeWidth="3"/>
      <Label text="기록을 시작하면" x={applied?76:46} y={67} anchor="start" size={18}/>
      <Label text="변화가 보입니다." x={applied?76:46} y={94} anchor="start" size={18}/>
    </>
    case 'space':return <Label text="We can do it" y={82} wordSpacing={applied?14:0} size={28}/>
    case 'ruby':return <>{['漢','江'].map((text,i)=><g key={i}>
      {applied && <Label text={i?'강':'한'} x={120+i*60} y={46} size={19} color={teal}/>}
      <Label text={text} x={120+i*60} y={102} size={51}/>
    </g>)}</>
    case 'emphasis':case 'underline':return <>
      <Label text="작은 변화" y={87} size={36}/>
      {applied && (type==='emphasis' ? <>{[174,208].map(x=><circle key={x} cx={x} cy="44" r="4" fill={accent}/>)}</> :
        <path d="M155 96H221" stroke={accent} strokeWidth="3"/>)}
    </>
    case 'strike':return <>
      <Label text="4월 12일" y={60} size={26} color={ink}/>
      {applied && <path d="M97 51H203" stroke={accent} strokeWidth="3"/>}
      <Label text="4월 19일" y={103} size={26} color={teal}/>
    </>
    default:return null
  }
}

const choices = {
  'word-wrap':['음절로 나누기','어절 유지'], syllable:['어절 유지','음절로 나누기'],
  'line-start':['행두 허용','행두 금칙'], 'line-end':['행말 허용','행말 금칙'],
  nonbreak:['일반 공백','나눔 금지'], hyphen:['단어 유지','하이픈 사용'],
  balanced:['긴 첫 줄','길이 조절'], hanging:['안쪽 배치','밖으로 빼기'],
  left:['오른쪽','왼쪽'],right:['왼쪽','오른쪽'],center:['왼쪽','가운데'],
  justify:['왼쪽','양쪽 맞춤'],last:['모두 맞춤','끝줄만 왼쪽'],
  inset:['기본 폭','들여짜기'],space:['기본 간격','넓은 간격'],
  vertical:['가로짜기','세로짜기'],upright:['숫자 분리','숫자 묶기'],orientation:['영문 회전','영문 세우기'],
  ruby:['원문','독음 표시'],emphasis:['원문','드러냄표'],underline:['원문','밑줄 표시'],strike:['원문','취소선 표시'],
  widow:['과부줄','두 줄 이동'],orphan:['고아줄','새 문단 이동'],
  locl:['러시아어','세르비아어'],lnum:['올드스타일','라이닝'],onum:['라이닝','올드스타일'],pnum:['고정폭','비례폭']
}
function LetteringStudy({term,live}) {
  const [applied,setApplied] = useState(true)
  const type = term.id.slice('lettering-'.length)
  let options, graphic
  if (term.glyph) {
    options=['글자만','구조 확대']
    graphic=<Anatomy term={term} applied={applied}/>
  } else if (term.family) {
    options=[term.compare,term.family]
    graphic=<Family term={term} applied={applied}/>
  } else if (features[type]) {
    options=choices[type] || ['기본 자형',type+' 적용']
    graphic=<Feature tag={type} applied={applied}/>
  } else {
    options=choices[type]
    graphic=<Layout type={type} applied={applied}/>
  }
  return <div className={'lt-study'+(live?' lt-study-live':'')}>
    <svg viewBox="0 0 300 146" role={live?'img':undefined} aria-hidden={!live}
      aria-label={live?term.name+' · '+options[Number(applied)]:undefined}>
      <rect width="300" height="146" fill="#fffdf5"/>{graphic}
    </svg>
    {live && <div className="lt-tools" role="group" aria-label={term.name+' 비교'}>
      {options.map((label,i)=><button type="button" key={label}
        aria-pressed={applied===Boolean(i)} onClick={()=>setApplied(Boolean(i))}>{label}</button>)}
    </div>}
  </div>
}

export default function LetteringExamples({kind,live=false}) {
  const term = entries.get(kind)
  return term ? <LetteringStudy key={kind} term={term} live={live}/> : null
}
