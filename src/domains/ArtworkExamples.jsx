import React, { useId, useState } from 'react'
import { artworkTerms } from './artwork-terms.js'
import './artwork-examples.css'

const byId = new Map(artworkTerms.map(term => [term.kind, term]))
const teal = '#176964', coral = '#e17a60', gold = '#f5c675', ink = '#243d48'

function Landscape({prefix}) {
  return <>
    <defs><linearGradient id={prefix+'-sky'} x2="0" y2="1" gradientUnits="objectBoundingBox">
      <stop stopColor="#223f5c"/><stop offset=".57" stopColor="#e39682"/><stop offset="1" stopColor="#f6d497"/>
    </linearGradient></defs>
    <rect width="280" height="140" fill={'url(#'+prefix+'-sky)'}/>
    <circle cx="201" cy="47" r="26" fill="#ffdea2"/>
    <path d="M0 97 54 48 83 73 115 55 186 112 229 76 280 108V140H0Z" fill="#647c82"/>
    <path d="M0 120 62 87 110 103 160 80 208 102 251 85 280 91V140H0Z" fill="#235457"/>
    <path d="M0 132 Q75 99 145 123 T280 115V140H0Z" fill={ink}/>
  </>
}

const warm = '#edb36f', pine = '#196364'
const soft = 'linear-gradient(90deg,'+pine+','+warm+')'
const backgrounds = {
  linear:[pine,soft], radial:[pine,'radial-gradient(circle,'+warm+','+pine+' 72%)'],
  conic:[soft,'conic-gradient(from 0deg,'+pine+','+warm+','+coral+','+pine+')'],
  stops:[soft,'linear-gradient(90deg,'+pine+' 0%,#e2d7a9 27%,'+warm+' 100%)'],
  'hard-stop':[soft,'linear-gradient(110deg,'+pine+' 49%,'+warm+' 49%)'],
  repeat:[soft,'repeating-linear-gradient(110deg,'+pine+' 0px,'+warm+' 20px)'],
  angle:[soft,'linear-gradient(160deg,'+pine+','+warm+')'],
  'alpha-stop':['none','linear-gradient(90deg,#102735 0%,transparent 83%)'],
  reflect:['repeating-linear-gradient(90deg,'+pine+','+warm+' 30px)','repeating-linear-gradient(90deg,'+pine+' 0px,'+warm+' 30px,'+pine+' 60px)'],
  ellipse:['radial-gradient(circle closest-side,'+warm+','+pine+')','radial-gradient(ellipse closest-side,'+warm+','+pine+')'],
  hint:[soft,'linear-gradient(90deg,'+pine+' 0%, 78%,'+warm+' 100%)'],
  hatch:['#e5eee7','repeating-linear-gradient(135deg,#e5eee7 0 7px,'+pine+' 7px 9px)'],
  crosshatch:['repeating-linear-gradient(45deg,transparent 0 8px,'+pine+' 8px 10px),#e5eee7','repeating-linear-gradient(135deg,transparent 0 8px,'+pine+' 8px 10px),repeating-linear-gradient(45deg,transparent 0 8px,'+pine+' 8px 10px),#e5eee7'],
  dot:['#e5eee7','radial-gradient(circle,'+pine+' 2px,transparent 2.5px) 0 0 / 13px 13px,#e5eee7'],
  tile:['#f1c787','conic-gradient(from 45deg at 50% 50%,'+pine+' 0 25%,#f1c787 25% 75%,'+pine+' 75%) 0 0 / 32px 32px']
}
function FillStudy({effect, on, prefix}) {
  if (effect === 'focus') return <svg className="artwork-frame" viewBox="0 0 280 140" aria-hidden="true">
    <defs><radialGradient id={prefix+'-spot'} gradientUnits="userSpaceOnUse" cx="140" cy="70" r="128" fx={on?55:140} fy="70">
      <stop stopColor={warm}/><stop offset="1" stopColor={pine}/>
    </radialGradient></defs>
    <rect width="280" height="140" fill={'url(#'+prefix+'-spot)'}/>
  </svg>
  return <div className="artwork-frame">{effect==='alpha-stop' && <svg viewBox="0 0 280 140"><Landscape prefix={prefix}/></svg>}
    <div className="artwork-swatch" style={{background:backgrounds[effect][Number(on)]}}/>
  </div>
}

function LineStudy({effect, on, prefix}) {
  const shape = {fill:'none', stroke:teal, strokeWidth:12}
  if (['butt','round-cap','square'].includes(effect)) return <>
    {[69,211].map(x=><path key={x} d={'M'+x+' 25v90'} stroke={coral} strokeDasharray="3 3"/>)}
    <path d="M69 70H211" {...shape} strokeWidth="22" strokeLinecap={on ? ({butt:'butt','round-cap':'round',square:'square'})[effect] : effect==='butt' ? 'round' : 'butt'}/>
  </>
  if (['limit','miter','round-join','bevel'].includes(effect)) return <path d="M64 108 127 43 117 103 210 51" {...shape} strokeWidth="17"
    strokeMiterlimit={effect==='limit' && on ? 1 : 5} strokeLinejoin={on ? ({limit:'miter',miter:'miter','round-join':'round',bevel:'bevel'})[effect] : effect==='miter' ? 'bevel' : 'miter'}/>
  if (['dashes','dashphase'].includes(effect)) return <><path d="M49 41H229V103H49Z" {...shape} strokeWidth="6" strokeDasharray={effect==='dashes' && !on ? undefined : '20 9 4 9'} strokeDashoffset={effect==='dashphase'&&on?16:0}/><circle cx="49" cy="41" r="4" fill={coral}/></>
  if (effect==='non-scaling') return <>{[1,2.1].map((s,i)=><path key={s} transform={'translate('+(i?186:76)+' 72) scale('+s+')'} d="m-15 0 11 10 19-22" {...shape} strokeWidth="4" vectorEffect={on?'non-scaling-stroke':'none'}/>)}</>
  if (['evenodd','nonzero'].includes(effect)) return <path d="M74 19H206V121H74Z M103 45H177V95H103Z" fill={teal} fillRule={(effect==='evenodd')===on?'evenodd':'nonzero'}/>
  if (effect==='paintorder') return <text x="140" y="98" textAnchor="middle" fontWeight="900" fontSize="78" fill={gold} stroke={teal} strokeWidth="8" paintOrder={on?'stroke fill':'fill stroke'}>Aa</text>
  if (effect==='midmarker') return <><defs><marker id={prefix+'-via'} viewBox="0 0 12 12" refX="6" refY="6" markerWidth="3" markerHeight="3"><circle cx="6" cy="6" r="4.5" fill="white" stroke={teal} strokeWidth="2"/></marker></defs>
    <path d="M27 98 77 62 139 77 190 43 250 50" {...shape} strokeWidth="5" markerMid={on?'url(#'+prefix+'-via)':undefined}/></>
  return <><path d="M29 95 251 43M34 39 235 103" fill="none" stroke={coral} strokeWidth="10"/>
    <rect x="79" y="29" width="124" height="82" rx="16" fill={gold} stroke={teal} strokeWidth="12" fillOpacity={effect==='fill-opacity' && on ? .35 : 1} strokeOpacity={effect==='stroke-opacity' && on ? .25 : 1}/></>
}

function Transfer({type, values, exponent}){
  return <feComponentTransfer>{['feFuncR','feFuncG','feFuncB'].map((Channel,i)=><Channel key={Channel} type={type} tableValues={Array.isArray(values)?values[i]:values} exponent={exponent}/>)}</feComponentTransfer>
}
function FilterRecipe({effect}) {
  switch(effect) {
    case 'gaussian': return <feGaussianBlur stdDeviation="4"/>
    case 'motion': return <feGaussianBlur stdDeviation="9 0.6"/>
    case 'shadow': return <feDropShadow dx="5" dy="9" stdDeviation="4" floodColor="#172e38"/>
    case 'glow': return <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#ffe48e" floodOpacity="1"/>
    case 'erode': case 'dilate': return <feMorphology operator={effect} radius="3"/>
    case 'displace': return <><feTurbulence baseFrequency=".018 .065" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="42" xChannelSelector="R" yChannelSelector="G"/></>
    case 'grain': return <><feTurbulence type="fractalNoise" baseFrequency=".57" numOctaves="3" result="noise"/><feBlend in="SourceGraphic" in2="noise" mode="soft-light"/></>
    case 'sharpen': return <feConvolveMatrix order="3" kernelMatrix="0 -1 0 -1 5 -1 0 -1 0"/>
    case 'edge': return <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true"/>
    case 'emboss': return <feConvolveMatrix order="3" kernelMatrix="-2 -1 0 -1 0 1 0 1 2" bias=".5" preserveAlpha="true"/>
    case 'posterize': return <Transfer type="discrete" values="0 .38 .7 1"/>
    case 'threshold': return <><feColorMatrix type="saturate" values="0"/><Transfer type="discrete" values="0 1"/></>
    case 'gamma': return <Transfer type="gamma" exponent=".48"/>
    case 'duotone': return <><feColorMatrix type="saturate" values="0"/><Transfer type="table" values={['.07 .98','.21 .77','.28 .48']}/></>
    case 'invert': return <Transfer type="table" values="1 0"/>
    case 'matrix': return <feColorMatrix values="0 0 1 0 0  0 1 0 0 0  1 0 0 0 0  0 0 0 1 0"/>
    default: return null
  }
}
function FilterStudy({effect,on,prefix}) {
  const url=s=>'url(#'+prefix+'-'+s+')'
  const mask=effect.endsWith('-mask')
  const symbol=['glow','shadow','erode','dilate'].includes(effect)
  return <><defs>
    <filter id={prefix+'-fx'} x="-20%" y="-25%" width="140%" height="155%" colorInterpolationFilters="sRGB"><FilterRecipe effect={effect}/></filter>
    <linearGradient id={prefix+'-fade'}><stop stopColor="white"/><stop offset="1" stopColor={mask&&effect==='alpha-mask'?'white':'black'} stopOpacity={effect==='alpha-mask'?0:1}/></linearGradient>
    <mask id={prefix+'-mask'} style={{maskType:effect==='alpha-mask'?'alpha':'luminance'}}><rect width="280" height="140" fill={url('fade')}/></mask>
    <clipPath id={prefix+'-clip'}><path d="M30 116 67 19H246L202 121Z"/></clipPath>
    </defs>
    {symbol && <rect width="280" height="140" fill={effect==='glow'?ink:'#e4ebe7'}/>}
    <g filter={on&&!mask&&effect!=='clip'?url('fx'):undefined} mask={on&&mask?url('mask'):undefined} clipPath={on&&effect==='clip'?url('clip'):undefined}>
      {symbol?<g fill="none" stroke={effect==='glow'?gold:teal} strokeWidth="11" strokeLinejoin="round"><path d="m84 100 26-64 28 64 30-64 29 64"/><circle cx="204" cy="44" r="7"/></g>:<Landscape prefix={prefix}/>}
    </g>
  </>
}
function Swatch({family,effect,on,prefix}) {
  if(family==='fill') return <FillStudy effect={effect} on={on} prefix={prefix}/>
  return <svg className="artwork-frame" viewBox="0 0 280 140" aria-hidden="true">
    <rect width="280" height="140" fill="#fbf6e9"/>
    {family==='line' && <LineStudy effect={effect} on={on} prefix={prefix}/>}
    {family==='filter' && <FilterStudy effect={effect} on={on} prefix={prefix}/>}
    {family==='blend' && <g style={{isolation:'isolate'}}><Landscape prefix={prefix}/>
      <g style={{mixBlendMode:on?effect:'normal'}}><rect x="108" y="16" width="79" height="110" rx="38" fill="#e79f63"/><rect x="145" y="16" width="65" height="110" rx="32" fill="#4d959f"/></g></g>}
  </svg>
}
const originalLabels = {blend:'일반 혼합', filter:'원본', line:'비교 견본', fill:'기본 채움'}
export default function ArtworkExamples({kind,live=false}) {
  const prefix=useId().replace(/[^a-zA-Z0-9_-]/g,'')
  const [on,setOn]=useState(true)
  const term=byId.get(kind)
  if(!term) return null
  const [,family,...parts]=kind.split('-')
  return <div className={'artwork-study'+(live?' artwork-live':'')}>
    <div className="artwork-mat" role={live?'img':undefined} aria-hidden={live?undefined:true} aria-label={term.name+' · '+(on?'적용 결과':originalLabels[family])}>
      <Swatch family={family} effect={parts.join('-')} prefix={prefix} on={on}/>
    </div>
    {live && <div className="artwork-controls" role="group" aria-label={term.name+' 비교'}>
      {[false,true].map(value=><button key={String(value)} type="button" aria-pressed={value===on} onClick={()=>setOn(value)}>{value?term.name:originalLabels[family]}</button>)}
    </div>}
  </div>
}
