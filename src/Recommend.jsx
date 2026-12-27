import React,{useMemo,useRef,useState} from 'react'
import {Sparkles,Bookmark,ArrowRight,Upload,Monitor,Smartphone,ChevronRight,RotateCcw} from 'lucide-react'
import {sites,goals,moods,rank,effectId} from './domains/effects.js'
import {paints} from './domains/world-terms.js'
import EffectDemo from './domains/EffectDemo.jsx'
import './recommend.css'

const rgb=hex=>hex.slice(1).match(/../g).map(c=>parseInt(c,16))
const palette=paints.map(t=>[t,rgb(t.world.hex)])
function nearest(hex){
  const target=rgb(hex)
  let best=Infinity,match
  for(const [t,channels] of palette){
    const dist=channels.reduce((sum,n,i)=>sum+(n-target[i])**2,0)
    if(dist<best){best=dist;match=t}
  }
  return match
}
async function sample(file){
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10485760)throw Error()
  const image=await createImageBitmap(file)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=96
  const ctx=canvas.getContext('2d')
  ctx.drawImage(image,0,0,96,96)
  image.close()
  const pix=ctx.getImageData(0,0,96,96).data
  const bins=new Map()
  for(let i=0;i<pix.length;i+=4){
    if(pix[i+3]<150)continue
    const c=[pix[i],pix[i+1],pix[i+2]]
    const key=c.map(v=>v>>5).join('')
    const b=bins.get(key)||{count:0,sum:[0,0,0]}
    b.count++
    c.forEach((v,j)=>b.sum[j]+=v)
    bins.set(key,b)
  }
  const list=[...bins.values()].map(({count,sum})=>{
    const c=sum.map(v=>Math.round(v/count))
    return {c,score:Math.sqrt(count)*(5+Math.max(...c)-Math.min(...c))}
  }).sort((a,b)=>b.score-a.score)
  const chosen=[]
  for(const {c} of list){
    if(chosen.every(v=>c.reduce((s,x,j)=>s+(x-v[j])**2,0)>1800))chosen.push(c)
    if(chosen.length===5)break
  }
  if(!chosen.length)throw Error()
  return chosen.map(c=>'#'+c.map(x=>x.toString(16).padStart(2,'0')).join(''))
}
const defaults=()=>({site:1,goal:2,mood:1,target:'자동',touch:matchMedia('(pointer:coarse)').matches,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches})
function Select({name,values,value,change}){
  return <label className="rs-select">{name}<select value={value} onChange={e=>change(+e.target.value)}>{values.map((v,i)=><option key={v} value={i}>{v}</option>)}</select></label>
}
export default function Recommend({saved,save,detail}){
  const [spec,update]=useState(defaults)
  const [index,pick]=useState(0)
  const [copy,edit]=useState({})
  const [hex,paint]=useState('')
  const [samples,setSamples]=useState([])
  const [state,message]=useState('')
  const job=useRef(0)
  const {site,goal,mood,touch,target,reduce}=spec
  const color=hex||sites[site][5]
  const tone=useMemo(()=>nearest(color),[color])
  const matches=useMemo(()=>rank(spec),[spec])
  const f=matches[index]||matches[0]
  const id=effectId(f)
  const list=matches.slice(Math.floor(index/3)*3,Math.floor(index/3)*3+3)
  const set=patch=>{update({...spec,...patch});pick(0)}
  async function upload(e){
    const file=e.target.files?.[0]
    e.target.value=''
    if(!file)return
    const n=++job.current
    message('색상을 찾고 있어요…')
    try{
      const colors=await sample(file)
      if(n!==job.current)return
      setSamples(colors);paint(colors[0]);message('화면에서 고른 색입니다. 원하는 색을 눌러 보세요.')
    }catch{if(n===job.current)message('10MB 이하의 PNG, JPG, WebP 화면을 선택해 주세요.')}
  }
  const example=f.target==='카드'?sites[site][6]:f.target==='버튼'?sites[site][2]:sites[site][1]
  const placement=copy[f.target]?.trim()||example
  const advice=['가격과 혜택은 항상 보이도록 두세요.','가입 양식으로 가는 경로를 한 곳에서 강조하세요.','주변 요소를 고정해 작품 자체가 돋보이게 하세요.','긴 이동이나 반복 재생은 피하세요.','본문을 읽기 시작한 뒤에는 움직임을 멈추세요.','첫 화면에서 한 요소에만 강조를 사용하세요.','처리 결과를 색과 문구로도 알려 주세요.'][goal]
  return <section className="rs">
    <div className="rs-head"><div><small><Sparkles size={15}/> EFFECT STUDIO</small><h1>내 사이트에 맞는 효과 찾기</h1>
      <p>사이트의 목적과 분위기를 고르면 추천 순서와 예시가 바로 바뀝니다.</p></div>
      <button onClick={()=>{job.current++;edit({});update(defaults());paint('');setSamples([]);pick(0);message('')}}><RotateCcw size={15}/> 초기화</button>
    </div>
    <div className="rs-layout">
      <aside>
        <div className="rs-options">
          <Select name="사이트 유형" values={sites.map(s=>s[0])} value={site} change={i=>set({site:i,goal:goals.indexOf(sites[i][4])})}/>
          <Select name="가장 중요한 목표" values={goals} value={goal} change={goal=>set({goal})}/>
          <Select name="분위기" values={moods} value={mood} change={mood=>set({mood})}/>
          <Select name="적용할 곳" values={['자동','버튼','카드','제목']} value={['자동','버튼','카드','제목'].indexOf(target)} change={i=>set({target:['자동','버튼','카드','제목'][i]})}/>
        </div>
        <div className="rs-device"><button aria-pressed={!touch} onClick={()=>set({touch:false})}><Monitor size={16}/>데스크톱</button><button aria-pressed={touch} onClick={()=>set({touch:true})}><Smartphone size={16}/>터치</button></div>
        <label className="rs-check"><input type="checkbox" checked={reduce} onChange={e=>set({reduce:e.target.checked})}/>동작 줄이기</label>
        <hr/>
        <div className="rs-brand"><b>브랜드 색상</b><label><input type="color" aria-label="브랜드 색상" value={color} onChange={e=>paint(e.target.value)}/>{color.toUpperCase()}</label></div>
        <button className="rs-near" onClick={()=>detail(tone.id)}>가까운 색 · {tone.name.split(' · ')[0]} <ChevronRight size={14}/></button>
        <label className="rs-upload"><Upload size={16}/>화면 캡처에서 색 추출<input type="file" aria-label="화면 캡처 업로드" accept="image/png,image/webp,image/jpeg" onChange={upload}/></label>
        <div className="rs-palette">{samples.map(c=><button key={c} aria-label={c} title={c} aria-pressed={c===hex} style={{background:c}} onClick={()=>paint(c)}/>)}</div>
        <p role="status">{state||'이미지는 이 기기에서만 처리합니다. 색상은 미리보기에 적용됩니다.'}</p>
      </aside>
      <section className="rs-result">
        <div className="rs-row"><h2>추천 효과 <small>{matches.length}개</small></h2>
          {matches.length>3&&<div className="rs-paging">{index>=3&&<button onClick={()=>pick(index-index%3-3)}>이전</button>}<button onClick={()=>pick(index-index%3+3>=matches.length?0:index-index%3+3)}>다른 추천 <ArrowRight size={15}/></button></div>}</div>
        <div className="rs-ranks">{list.map(item=>{
          const i=matches.indexOf(item)
          return <button key={item.key} onClick={()=>pick(i)} aria-pressed={f===item}><small>{String(i+1).padStart(2,'0')} · {item.target}</small>{item.title}</button>})}</div>
        <div className="rs-feature">
          <div className="rs-row"><h3 aria-live="polite">{f.title}</h3><button aria-pressed={saved.has(id)} onClick={()=>save(id)}><Bookmark size={17} fill={saved.has(id)?'currentColor':'none'}/>{saved.has(id)?'저장됨':'저장'}</button></div>
          <p><b>‘{placement}’ {f.target}</b>에 적용해 보세요. {f.why} {advice}</p>
          <div className="rs-tags">{[f.types.split(' ').includes(sites[site][3])&&sites[site][0],f.g.includes(goal)&&goals[goal],f.m.includes(mood)&&moods[mood]+' 분위기',touch&&'터치 가능',f.mode==='still'&&'이동 없음',f.target].filter(Boolean).map(t=><span key={t}>{t}</span>)}</div>
          <label className="rs-copy">{f.target} 문구<input maxLength={f.target==='제목'?42:18} value={copy[f.target]||''} onChange={e=>edit({...copy,[f.target]:e.target.value})} placeholder={example}/></label>
          <EffectDemo copy={placement} key={id+site} f={f} color={color} site={site} reduce={reduce}/>
          <button className="rs-detail" onClick={()=>detail(id)}>사전에서 설명과 AI 요청 예문 보기 <ArrowRight size={15}/></button>
        </div>
      </section>
    </div>
  </section>
}
