import track from './track.js'
import pointerCode from './track.js?raw'
import React,{useId,useState,useEffect} from 'react'
import {ArrowUpRight,Copy as CopyIcon,RotateCcw,Code2,ShoppingBag,Layers3,GraduationCap,Newspaper,CalendarDays,ChartColumnIncreasing,Building2,GalleryHorizontalEnd} from 'lucide-react'
import {cssFor,sites} from './effects.js'
import notices from './world/notices.json'
import {contrast} from './atlas-terms.js'
import './world.css'

export function Copy({label,value}){
  const [status,set]=useState('')
  useEffect(()=>{set('')},[value])
  useEffect(()=>{if(status==='복사 완료'){const t=setTimeout(()=>set(''),1800);return ()=>clearTimeout(t)}},[status])
  return <><button className="ps-action" onClick={async()=>{try{await navigator.clipboard.writeText(value);set('복사 완료')}catch{set('직접 복사')}}}><CopyIcon size={14}/>{status||label}</button>
    {status==='직접 복사'&&<textarea readOnly aria-label={label} onFocus={e=>e.target.select()} value={value}/>}</>
}
export const ink=hex=>contrast(hex,'#ffffff')>contrast(hex,'#000000')?'#ffffff':'#000000'
const illustrations=[ShoppingBag,GalleryHorizontalEnd,Layers3,Building2,Newspaper,GraduationCap,CalendarDays,ChartColumnIncreasing]
const hints={pointer:'마우스를 움직여 보세요',press:'길게 눌러 보세요',frame:'재생을 눌러 확인하세요',hover:'마우스를 올리거나 탭하세요',inner:'카드에 마우스를 올려 보세요',still:'탭하거나 Tab 키로 이동하세요'}

export function Sample({f,copy,site=1,color='#5f48c3',ms=450,play=0,small=false,disabled=false}){
  const id='fx'+useId().replace(/[^a-zA-Z0-9]/g,'')
  const [demo,setDemo]=useState(false)
  useEffect(()=>{
    if(!play||f.css||disabled)return
    setDemo(true)
    const timer=setTimeout(()=>setDemo(false),ms+600)
    return ()=>{clearTimeout(timer);setDemo(false)}
  },[play,f,disabled,ms])
  const [label,heading,action,,,,tile]=sites[site]
  const title=f.target==='제목'&&copy||heading
  const cta=f.target==='버튼'&&copy||action
  const card=f.target==='카드'&&copy||tile
  const Icon=illustrations[site]
  const target=type=>type===f.target?{id,tabIndex:small?undefined:0,'data-demo':demo?'':undefined,onPointerMove:f.mode==='pointer'&&!disabled?track:undefined}:{}
  const pieces={
    '제목':<strong className="ps-title" {...target('제목')}>{small?'Aa 한글':title}</strong>,
    '카드':<div className="ps-tile" {...target('카드')}><div><Icon size={small?28:40} strokeWidth={1.6}/><b>{card}</b></div></div>,
    '버튼':<span className="ps-cta" {...target('버튼')}>{cta}<ArrowUpRight size={16}/></span>
  }
  return <div style={{'--brand':color,'--inkOn':ink(color)}} className={'ps-screen'+(small?' ps-mini':'')}>
    {!disabled&&!(small&&f.css)&&<style>{cssFor(f,color,ms,'#'+id).replace('animation: ps-'+f.key,'animation: ps-'+id).replace('@keyframes ps-'+f.key,'@keyframes ps-'+id).replace(' ease both',' ease backwards')}</style>}
    {small&&f.css&&<style>{cssFor(f,color,ms,'.card-open:is(:hover,:focus-visible) #'+id).replace(' ease both',' ease backwards')}</style>}
    {small?pieces[f.target]:<>
      <div className="ps-chrome"><i/><i/><i/><span>{label} 미리보기</span></div>
      <div className="ps-scene" key={play}>
        <div><small>STUDIO &nbsp; / &nbsp; 0{site+1}</small>{pieces['제목']}{pieces['버튼']}</div>
        {pieces['카드']}
      </div>
    </>}
  </div>
}

export default function EffectDemo({f,copy,color='#634aba',site=1,reduce=false}){
  const [play,setPlay]=useState(0)
  const [off,setOff]=useState(false)
  const [ms,setMs]=useState(f.css?750:320)
  const [show,setShow]=useState(false)
  const title=f.target==='제목', card=f.target==='카드'
  const tag=title?'a':'button'
  const label=copy||sites[site][title?1:card?6:2]
  const selector='.shelf-'+f.key
  const design=title?'display:inline-block; color:inherit; text-decoration:none; font:inherit; font-weight:700; padding-bottom:4px;':
    'display:inline-block; cursor:pointer; border:0; font:inherit; font-weight:650; padding:'+(card?'38px 48px':'12px 18px')+'; border-radius:'+(card?'16':'9')+'px; background-color:'+color+'; color:'+ink(color)+';'
  const css=(f.css?'/* '+notices.Animate+' */\n':'')+selector+' { '+design+' }\n'+cssFor(f,color,ms)
  const pointer=f.mode==='pointer'
  const source='import React from "react"\n'+(pointer?pointerCode.replace('export default ','')+'\n':'')+
    'export default function ShelfEffect({children, ...props}) {\n  return (<>\n    <style>{`'+css+'`}</style>\n    <'+tag+(title?' href="#content"':' type="button"')+' {...props} className={"shelf-'+f.key+' " + (props.className || "")}'+(pointer?' onPointerMove={track}':'')+'>\n      <span style={{display:"block"}}>{children ?? '+JSON.stringify(label)+'}</span>\n    </'+tag+'>\n  </>)\n}'
  return <div className="ps-demo">
    <Sample {...{f,copy,color,site,ms,play,disabled:off}}/>
    <div className="ps-controls">
      <button className="ps-action" onClick={()=>{setOff(false);setPlay(x=>x+1)}}><RotateCcw size={15}/>재생</button>
      <button className="ps-action" aria-pressed={off} onClick={()=>setOff(!off)}>{off?'효과 켜기':'효과 끄기'}</button>
      {f.mode!=='still'&&!reduce&&<label><input aria-label="효과 시간 (ms)" type="range" min="150" max="1500" step="10" value={ms} onChange={e=>setMs(+e.target.value)}/>{ms}ms</label>}
    </div>
    <p className="ps-tip">{off?'효과를 끈 상태입니다.':f.target+' · '+hints[f.mode]} {pointer&&'CSS와 포인터 좌표 처리가 함께 필요합니다.'}</p>
    <div className="ps-controls">
      <Copy label="React 복사" value={source}/><Copy label="CSS 복사" value={css}/>
      <button className="ps-action" aria-expanded={show} onClick={()=>setShow(!show)}><Code2 size={15}/>코드 {show?'닫기':'보기'}</button>
    </div>
    {show&&<><p className="ps-tip">React 예제는 {title?'링크':'버튼'}에 적용됩니다. CSS만 쓸 때는 대상에 shelf-{f.key} 클래스를 붙이세요.</p><pre>{source}</pre></>}
  </div>
}
