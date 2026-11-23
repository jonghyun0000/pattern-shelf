import React, { useState } from 'react'
import './publishing-examples.css'

const commonText='Light travels across the page. Letters gather into words. A new line gives the eye a place to begin again.'
function FontChoice({id,live}) {
  const [on,set]=useState(true)
  const choices={
    'type-kern':{sample:'AVATAR',style:{fontKerning:on?'normal':'none'},name:'글자 쌍 커닝',caption:on?'글꼴의 간격 보정 적용':'간격 보정 해제'},
    'type-ligature':{sample:'office',style:{fontVariantLigatures:on?'common-ligatures':'none'},name:'표준 합자',caption:on?'ffi를 합자로 표시':'f · f · i를 개별 표시'},
    'type-smallcaps':{sample:'Workshop',style:{fontVariantCaps:on?'small-caps':'normal'},name:'스몰 캡',caption:on?'작은 대문자 글리프':'일반 소문자 글리프'},
    'type-figures':{sample:null,style:{fontVariantNumeric:on?'lining-nums tabular-nums':'lining-nums proportional-nums'},name:'고정폭 숫자',caption:on?'모든 숫자의 폭이 같음':'숫자마다 고유한 폭'}
  }
  const item=choices[id]
  return <><div className="ty-paper"><small>Source Serif 4</small><div className={'ty-specimen'+(id==='type-figures'?' ty-numbers':'')} style={item.style}>{item.sample || <><span>11,111</span><span>88,888</span></>}</div><em>{item.caption}</em></div>
    {live && <button aria-pressed={on} onClick={()=>set(!on)}>{item.name} {on?'끄기':'켜기'}</button>}</>
}

function Adjustable({kind,live}) {
  const settings={
    'type-track':{label:'글자 간격',min:-4,max:18,initial:8,value:v=>(v/100).toFixed(2)+'em',style:v=>({letterSpacing:(v/100)+'em'}),text:'FIELD'},
    'type-variable':{label:'굵기 축',min:200,max:900,initial:620,value:v=>'wght '+v,style:v=>({fontVariationSettings:'"wght" '+v}),text:'Aa'},
    'type-optical':{label:'광학 크기 축',min:8,max:60,initial:8,value:v=>'opsz '+v,style:v=>({fontOpticalSizing:'none',fontVariationSettings:'"opsz" '+v}),text:'Sight'},
    'type-leading':{label:'줄 높이',min:105,max:205,initial:135,value:v=>(v/100).toFixed(2)+'배',style:v=>({lineHeight:v/100}),text:commonText},
    'type-measure':{label:'문단 폭',min:52,max:100,initial:75,value:v=>v+'%',style:v=>({width:v+'%'}),text:commonText},
    'type-indent':{label:'첫 줄 들여쓰기',min:0,max:30,initial:15,value:v=>(v/10).toFixed(1)+'em',style:v=>({textIndent:v/10+'em'}),text:commonText}
  }
  const item=settings[kind],paragraph=item.text===commonText
  const [value,set]=useState(item.initial)
  return <><div className={'ty-paper'+(paragraph?' ty-page':'')}><small>{paragraph?'본문 견본':'Source Serif 4'}</small><div className={paragraph?'ty-paragraph':'ty-specimen'} style={item.style(value)}>{item.text}</div><em>{item.value(value)}</em></div>
    {live && <label className="pb-slider">{item.label} <input type="range" min={item.min} max={item.max} value={value} onChange={e=>set(Number(e.target.value))}/></label>}</>
}
function Ruler({kind,live}) {
  const [alternate,set]=useState(false)
  const x=kind==='type-xheight'
  return <><div className="ty-paper"><small>{x ? (alternate?'Arial':'Source Serif 4') : '공통 기준선'}</small><div className="ty-specimen ty-ruler" style={x && alternate ? {fontFamily:'Arial,sans-serif'} : undefined}><i className={x?'xline':''}/>{x?'xHx':<>Ag<span style={{fontSize:alternate?'1.1em':'.62em'}}>Ag</span></>}</div><em>{x?'아래 기준선부터 x의 윗선까지':'g의 꼬리는 기준선 아래로'}</em></div>
    {live && <button onClick={()=>set(!alternate)}>{x?'같은 크기의 다른 서체':'오른쪽 글자 크기 전환'}</button>}</>
}
export default function TypographyExamples({kind,live=false}) {
  const choice=['type-kern','type-ligature','type-smallcaps','type-figures'].includes(kind)
  return <div className={'ty-stage'+(live?' ty-live':'')}>{choice?<FontChoice id={kind} live={live}/>:['type-xheight','type-baseline'].includes(kind)?<Ruler kind={kind} live={live}/>:<Adjustable kind={kind} live={live}/>}</div>
}
