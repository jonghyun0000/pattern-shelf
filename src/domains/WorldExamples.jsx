import React,{useEffect,useState} from 'react'
import {worldIndex} from './world-terms.js'
import EffectDemo,{Copy,Sample,ink} from './EffectDemo.jsx'
import {contrast} from './atlas-terms.js'
import notices from './world/notices.json'

const loaders=import.meta.glob('./world/icons/*.json')
const chunks=new Map()
function Vector({d,live}){
  const [paths,set]=useState(null)
  const [size,resize]=useState(48)
  const [color,paint]=useState('#264967')
  const [weight,adjust]=useState(1.7)
  useEffect(()=>{
    let active=true
    const key='./world/icons/'+d.chunk+'.json'
    if(!chunks.has(key))chunks.set(key,loaders[key]().then(x=>new Map(x.default)))
    chunks.get(key).then(m=>{if(active)set(m.get(d.slug))}).catch(()=>{chunks.delete(key);if(active)set(false)})
    return ()=>{active=false}
  },[d])
  if(!paths)return <small>{paths===false?'새로고침해 주세요':'…'}</small>
  const xml='<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="'+color+'" stroke-width="'+weight+'" stroke-linecap="round" stroke-linejoin="round">\n<!-- '+notices.Tabler+' -->\n'+paths.map(p=>'<path '+Object.entries(p).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('\n')+'\n</svg>'
  return <>
    <svg width={size} height={size} stroke={color} strokeWidth={weight} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" fill="none">{paths.map((p,i)=><path key={i} {...p}/>)}</svg>
    {live&&<><label>크기<input type="range" min="16" max="110" value={size} onChange={e=>resize(+e.target.value)}/>{size}px</label>
      <label>굵기<input type="range" min=".5" max="3" step=".1" value={weight} onChange={e=>adjust(+e.target.value)}/>{weight}</label>
      <label>선 색<input type="color" value={color} onChange={e=>paint(e.target.value)}/></label>
      <div className="ps-controls"><Copy label="SVG 복사" value={xml}/><a className="ps-action" download={d.slug+'.svg'} href={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)}>SVG 저장</a></div></>}
  </>
}
function Color({d,live}){
  const [angle,rotate]=useState(115)
  const [reverse,flip]=useState(false)
  const [label,edit]=useState('한글 Aa')
  const stops=reverse?[...d.stops].reverse():d.stops
  const bg=d.hex||'linear-gradient('+angle+'deg, '+stops.join(', ')+')'
  return <>
    <div className="ps-swatch" style={{background:bg,color:d.hex?ink(bg):'white'}}>{d.hex&&<><b>{label}</b><span>{bg}</span></>}</div>
    {live&&<>
      {d.hex?<><label>문구<input maxLength="28" value={label} onChange={e=>edit(e.target.value)}/></label>
        <span>대비 · 흰 글자 {contrast(bg,'#ffffff').toFixed(2)}:1 / 검은 글자 {contrast(bg,'#000000').toFixed(2)}:1</span></>:
        <><label>각도<input type="range" min="0" max="360" value={angle} onChange={e=>rotate(e.target.value)}/>{angle}°</label>
          <button className="ps-action" onClick={()=>flip(!reverse)}>순서 뒤집기</button></>}
      <div className="ps-controls">{(stops||[bg]).map((hex,i)=><Copy key={i} label={hex} value={hex}/>)}<Copy label="CSS 복사" value={'background: '+bg+';'+(d.hex?' color: '+ink(bg)+';':'')}/></div>
    </>}
  </>
}
function Emoji({d,live}){
  const [text,set]=useState('오늘의 소식')
  return <><b className="ps-glyph">{d.sign}</b>{live&&<>
    <label>문구<input value={text} maxLength={80} onChange={e=>set(e.target.value)}/></label>
    <strong>{d.sign} {text}</strong><div className="ps-controls"><Copy label="문자 복사" value={d.sign}/><Copy label="문구 복사" value={d.sign+' '+text}/><Copy label="HTML 복사" value={d.code.map(c=>'&#x'+c+';').join('')}/></div></>}</>
}
export default function WorldExamples({kind,live}){
  const d=worldIndex.get(kind).world
  if(d.f)return live?<EffectDemo key={kind} f={d.f}/>:<Sample small f={d.f} ms={820}/>
  const Content=d.slug?Vector:d.sign?Emoji:Color
  return <div className={'ps-wrap'+(live?' ps-live':'')} key={kind}><Content d={d} live={live}/></div>
}
