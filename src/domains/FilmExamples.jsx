import React, { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import './film-examples.css'

const W=400, H=204
// Project the harbour model from the camera position and lens, including separate subject/background depths.
function harbour(ctx, options={}) {
  const c={x:0,y:1.4,z:-4,tx:0,ty:1.1,tz:3,f:450,roll:0,person:0,friend:1.55,people:true,focus:null,arm:null,...options}
  const yaw=Math.atan2(c.tx-c.x,c.tz-c.z)
  const pitch=Math.atan2(c.ty-c.y, Math.hypot(c.tx-c.x,c.tz-c.z))
  function proj(x,y,z) {
    const dx=x-c.x,dy=y-c.y,dz=z-c.z
    const side=dx*Math.cos(yaw)-dz*Math.sin(yaw)
    const ahead=dx*Math.sin(yaw)+dz*Math.cos(yaw)
    const vert=dy*Math.cos(pitch)-ahead*Math.sin(pitch)
    const depth=Math.max(.3,dy*Math.sin(pitch)+ahead*Math.cos(pitch))
    return [W/2+side*c.f/depth,H/2-vert*c.f/depth,c.f/depth]
  }
  function poly(points,color) {
    ctx.beginPath()
    points.forEach(([x,y,z],i)=>{const [px,py]=proj(x,y,z); if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py)})
    ctx.closePath();ctx.fillStyle=color;ctx.fill()
  }
  function line(points,color,width) {
    ctx.beginPath();points.forEach(([x,y,z],i)=>{const [px,py]=proj(x,y,z);if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py)})
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
  }
  function ellipse(x,y,rx,ry,color) {
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()
  }
  ctx.save();ctx.translate(W/2,H/2);ctx.rotate(c.roll);ctx.translate(-W/2,-H/2)
  const horizon=proj(0,0,10000)[1]
  const sky=ctx.createLinearGradient(0,-35,0,H);sky.addColorStop(0,'#6d9eb0');sky.addColorStop(.8,'#f5d3aa');sky.addColorStop(1,'#f5d3aa')
  ctx.fillStyle=sky;ctx.fillRect(-W,-H,W*3,H*3)
  const [sunX,sunY,sunScale]=proj(-21,9,101)
  ellipse(sunX,sunY,2.6*sunScale,2.6*sunScale,'#ffedbf')
  const mountain=[[-150,0],[-65,3],[-40,4],[-34,2],[-23,7],[-13,3],[-6,5],[3,1],[12,3],[19,6],[27,3],[38,9],[48,5],[60,8],[150,2]]
  poly([...mountain.map(([x,y])=>[x,y,80]),[150,-6,80],[-150,-6,80]],'#a6b7af')
  const water=ctx.createLinearGradient(0,horizon,0,horizon+H);water.addColorStop(0,'#80a9a6');water.addColorStop(1,'#3d777d');ctx.fillStyle=water;ctx.fillRect(-W,horizon,W*3,Math.max(0,H*3-horizon))
  for(let i=0;i<9;i++){const z=5+i*1.8;const x=((i*7)%16)-8;line([[x,-.1,z],[x+.6+i*.08,-.1,z]],'#bcd0bd',1.7)}
  const lx=3.4,lz=17
  ctx.save();if(c.focus!==null)ctx.filter='blur('+(1-c.focus)*4+'px)'
  poly([[lx-3,-.15,lz],[lx-1,.2,lz],[lx,.32,lz],[lx+2,.2,lz],[lx+3,-.15,lz]],'#698685')
  poly([[lx-.52,.1,lz],[lx-.27,3.1,lz],[lx+.27,3.1,lz],[lx+.52,.1,lz]],'#f8e2bd')
  poly([[lx-.45,.9,lz],[lx-.39,1.55,lz],[lx+.39,1.55,lz],[lx+.45,.9,lz]],'#ba6250')
  poly([[lx-.34,2.52,lz],[lx-.29,3.1,lz],[lx+.29,3.1,lz],[lx+.34,2.52,lz]],'#a95748')
  poly([[lx-.36,3.1,lz],[lx-.36,3.55,lz],[lx+.36,3.55,lz],[lx+.36,3.1,lz]],'#455966')
  poly([[lx-.48,3.55,lz],[lx,3.94,lz],[lx+.48,3.55,lz]],'#a55145')
  poly([[lx-.19,3.15,lz],[lx-.19,3.47,lz],[lx+.19,3.47,lz],[lx+.19,3.15,lz]],'#ffdd8b')
  ctx.restore()
  poly([[-3.5,0,.2],[3.5,0,.2],[2.5,0,15],[-2.5,0,15]],'#c49a74')
  for(let i=0;i<15;i++)line([[-2.5,0,i+.4],[2.5,0,i+.4]],'#9b795e',1.2)
  for(let i=0;i<6;i++){const z=4+i*1.9;line([[-2.3,0,z],[-2.3,.65,z]],'#856c59',Math.max(1,proj(-2.3,0,z)[2]*.06))}
  line([[-2.3,.62,4],[-2.3,.62,13.5]],'#a88b6a',2)
  function figure(x,z,coat,flip,raised,blur=0) {
    const [px,py,scale]=proj(x,0,z)
    ctx.save();ctx.translate(px,py);ctx.scale(scale*flip,scale);if(blur)ctx.filter='blur('+blur+'px)'
    function shape(coords,color) {
      ctx.beginPath();coords.forEach(([u,v],i)=>{if(i)ctx.lineTo(u,v);else ctx.moveTo(u,v)});ctx.closePath();ctx.fillStyle=color;ctx.fill()
    }
    ellipse(.03,-.005,.31,.052,'#917e68')
    shape([[-.2,-.81],[.16,-.81],[.18,-.03],[.05,-.03],[0,-.56],[-.07,-.03],[-.23,-.03]],'#354a59')
    shape([[-.11,-1.36],[.09,-1.36],[.21,-1.21],[.23,-.71],[-.24,-.71],[-.24,-1.15]],coat)
    ellipse(.02,-1.49,.162,.194,'#cf9b77')
    shape([[-.14,-1.49],[-.16,-1.61],[-.11,-1.69],[.02,-1.72],[.12,-1.68],[.17,-1.59],[.08,-1.6],[-.05,-1.55],[-.08,-1.43]],'#3f393b')
    shape([[.13,-1.55],[.20,-1.49],[.13,-1.48]],'#cf9b77')
    ellipse(.095,-1.537,.014,.012,'#332f37')
    shape([[-.13,-1.34],[.11,-1.34],[.12,-1.27],[.04,-1.24],[-.01,-1.06],[-.095,-1.09],[-.06,-1.27]],'#efba6f')
    if(raised!==null){
      const handY=-.91-raised*.42
      ctx.beginPath();ctx.moveTo(.11,-1.22);ctx.lineTo(.19,-.95);ctx.lineTo(.29,handY);ctx.strokeStyle=coat;ctx.lineWidth=.12;ctx.stroke()
      ellipse(.29,handY,.055,.05,'#d59f7a')
      ctx.fillStyle='#ffe9b5';ctx.fillRect(.27,handY-.08,.25,.12)
    }
    ctx.restore()
  }
  if(c.people){
    if(c.friend!==null)figure(c.friend,4.5,'#946058',c.reverse?1:-1,null)
    figure(c.person,3,c.reverse?'#946058':'#417583',c.reverse?-1:1,c.arm, c.focus===null?0:c.focus*3.5)
  }
  if(c.shoulder){ctx.save();const n=c.shoulder;ctx.fillStyle='#3f4651';ctx.beginPath();ctx.ellipse(-12,H*.74,42*n,70*n,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#38545e';ctx.beginPath();ctx.ellipse(-2,H*1.13,85*n,75*n,0,0,Math.PI*2);ctx.fill();ctx.restore()}
  ctx.restore()
}

function objectShot(ctx, kind, t) {
  const light=kind==='ticket'?'#c9996e':kind==='clock'?'#8da99b':'#b7855f'
  const dark=kind==='ticket'?'#8c5f46':kind==='clock'?'#486a68':'#7c503d'
  const grad=ctx.createLinearGradient(0,0,W,H);grad.addColorStop(0,light);grad.addColorStop(1,dark)
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H)
  if(kind==='ticket'){
    ctx.save();ctx.translate(200,103);ctx.rotate(-.08);ctx.fillStyle='#faedcc';ctx.fillRect(-99,-48,198,96);ctx.fillStyle='#9f533d';ctx.fillRect(-99,-48,198,13)
    ctx.fillStyle='#4a4940';ctx.font='bold 18px sans-serif';ctx.fillText('HARBOR LINE',-81,-7);ctx.font='13px monospace';ctx.fillText('PIER 03   /   08:40',-81,17)
    for(let i=0;i<17;i++){ctx.fillRect(-79+i*4,26,i%3+1,11)}ctx.restore();return
  }
  const x=200,y=101,r=71
  function disc(radius,color){ctx.beginPath();ctx.arc(x,y,radius,0,2*Math.PI);ctx.fillStyle=color;ctx.fill()}
  disc(r+6,'#493f3b');disc(r+2,kind==='clock'?'#c19d73':'#ba985c');disc(r-4,kind==='clock'?'#f4e6c8':'#e8ddba')
  for(let i=0;i<12;i++){const a=i*Math.PI/6;ctx.beginPath();ctx.moveTo(x+Math.sin(a)*(r-11),y-Math.cos(a)*(r-11));ctx.lineTo(x+Math.sin(a)*(r-7),y-Math.cos(a)*(r-7));ctx.lineWidth=2;ctx.strokeStyle='#6c685b';ctx.stroke()}
  ctx.save();ctx.translate(x,y);ctx.rotate(kind==='clock'?.15+.55*t:-.34)
  if(kind==='clock'){ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-23,-18);ctx.lineTo(0,0);ctx.lineTo(0,-42);ctx.strokeStyle='#465250';ctx.lineWidth=4;ctx.stroke()}
  else {for(let i=0;i<2;i++){ctx.rotate(Math.PI);ctx.beginPath();ctx.moveTo(0,-47);ctx.lineTo(8,0);ctx.lineTo(-8,0);ctx.closePath();ctx.fillStyle=i?'#a44d40':'#677874';ctx.fill()}}
  ctx.restore();disc(4,'#4f524c')
}

const close={z:1.55,y:1.53,ty:1.51,tz:3,f:465,friend:null}
const medium={z:-.3,y:1.44,ty:1.28,tz:3,f:610,friend:null}
const tower={x:1.6,y:1.3,z:4,tx:3.4,ty:2,tz:17,f:540,people:false}
const wide={z:-8,f:410,tx:.8,ty:1.05}
const walk = t => ({...wide,person:-1.5+3*t,friend:null})
function cameraShot(ctx, slug,t) {
  let opts={}
  switch(slug){
    case 'dolly-zoom':{const z=-5+5*t;opts={z,f:(3-z)*145,y:1.45,ty:1.45,friend:null};break}
    case 'rack-focus':opts={tx:.85,ty:1.4,x:-.2,f:620,focus:t,friend:null};break
    case 'establish':opts=t<.55?{...wide,z:-13}:{...medium};break
    case 'wide':opts={...wide,z:-3-t*9,f:400};break
    case 'medium':opts={...medium,ty:1.12+t*.2,f:310+360*t};break
    case 'close':opts={...medium,ty:1.28+.23*t,z:-.3+1.83*t,f:610-115*t};break
    case 'over-shoulder':opts={...medium,tx:-.32,x:-1,shoulder:.28+t*.82};break
    case 'two-shot':opts={...wide,z:-3.8,f:505,tx:.17,person:-1+.75*t,friend:1.3-.8*t};break
    case 'pov':opts=t<.48?{...medium}: {...tower,x:0,y:1.55,z:3};break
    case 'dutch':opts={...wide,roll:(t-.12)*.36};break
    case 'thirds':opts={z:-1.9,f:505,ty:1.1,tx:-.76*t,friend:null};break
    case 'headroom':opts={...medium,ty:1.23+t*.4};break
    case 'pan':opts={z:-3,tx:-2.3+4.8*t,ty:1.5,f:530};break
    case 'tilt':opts={...tower,ty:.15+3.8*t,f:850};break
    case 'tracking':{const x=-1.9+t*3.8;opts={x,tx:x,person:x,friend:null,z:-1.8,ty:1.25};break}
    case 'dolly':opts={z:-6+t*6.2,ty:1.2+t*.17,f:430};break
    default:opts=wide
  }
  harbour(ctx,opts)
  if(slug==='thirds'){
    ctx.save();ctx.strokeStyle='#fff5cbcb';ctx.lineWidth=1;ctx.setLineDash([5,4])
    for(const v of [1/3,2/3]){ctx.beginPath();ctx.moveTo(W*v,0);ctx.lineTo(W*v,H);ctx.moveTo(0,H*v);ctx.lineTo(W,H*v);ctx.stroke()}ctx.restore()
  }
}
const editConfigs={
  'j-cut':{video:[[.5,'등대'],[1,'인터뷰']],sound:[[.26,'파도'],[1,'인터뷰']]},
  'l-cut':{video:[[.5,'인터뷰'],[1,'부두']],sound:[[.76,'인터뷰'],[1,'파도']]},
  'match-cut':{video:[[.5,'시계'],[1,'나침반']]},
  'jump-cut':{video:[[.5,'걷기 앞부분'],[1,'걷기 뒷부분']]},
  cutaway:{video:[[.36,'기다림'],[.68,'시계'],[1,'기다림']]},
  insert:{video:[[.34,'안내원'],[.67,'승선권'],[1,'안내원']]},
  montage:{video:[[.3,'발권'],[.59,'방향 확인'],[1,'출발']]},
  'cross-cut':{video:[[.26,'부두'],[.52,'등대'],[.77,'부두'],[1,'등대']]},
  'cut-action':{video:[[.5,'넓은 구도'],[1,'가까운 구도']]},
  reverse:{video:[[.48,'안내원'],[1,'동료']]},
  eyeline:{video:[[.47,'보는 사람'],[1,'보이는 대상']]},
  dissolve:{video:[[.32,'인물'],[.68,'두 화면 겹침'],[1,'등대']]},
  fade:{video:[[.36,'부두'],[1,'검정으로']]},
  wipe:{video:[[.23,'인물'],[.77,'경계 이동'],[1,'등대']]},
  freeze:{video:[[.33,'걷기'],[.75,'한 프레임 유지'],[1,'걷기']]},
  'b-roll':{video:[[.29,'인터뷰'],[.6,'승선권'],[1,'등대']],sound:[[1,'인터뷰 음성 계속']]}
}
function editingShot(ctx,slug,t) {
  const draw=(o)=>harbour(ctx,o)
  const obj=(k)=>objectShot(ctx,k,t)
  switch(slug){
    case 'j-cut':return draw(t<.5?tower:medium)
    case 'l-cut':return draw(t<.5?medium:wide)
    case 'match-cut':return obj(t<.5?'clock':'compass')
    case 'jump-cut':return draw(walk(t<.5?t*.42:.57+t*.42))
    case 'cutaway':return t>=.36&&t<.68?obj('clock'):draw(medium)
    case 'insert':return t>=.34&&t<.67?obj('ticket'):draw({...medium,arm:.9})
    case 'montage':return t<.3?obj('ticket'):t<.59?obj('compass'):draw(walk((t-.59)/.41))
    case 'cross-cut':return draw(t<.26||t>=.52&&t<.77?{...medium,arm:t}: {...tower,z:3+t*4})
    case 'cut-action':return draw({...(t<.5?wide:medium),arm:t})
    case 'reverse':return draw(t<.48?{...medium,tx:.35}:{...medium,tx:-.35,reverse:true})
    case 'eyeline':return draw(t<.47?{...medium,tx:.29}:tower)
    case 'dissolve':draw(medium);ctx.save();ctx.globalAlpha=Math.min(1,Math.max(0,(t-.32)/.36));if(ctx.globalAlpha>0){
      // Blend each whole frame once, without changing opacity overlap within the background shot.
      const off=document.createElement('canvas');off.width=W;off.height=H;harbour(off.getContext('2d'),tower);ctx.drawImage(off,0,0)
    }ctx.restore();return
    case 'fade':draw(wide);ctx.fillStyle='rgba(0,0,0,'+Math.max(0,(t-.36)/.64)+')';ctx.fillRect(0,0,W,H);return
    case 'wipe':draw(medium);ctx.save();ctx.beginPath();ctx.rect(0,0,W*Math.max(0,Math.min(1,(t-.23)/.54)),H);ctx.clip();draw(tower);ctx.restore();return
    case 'freeze':return draw(walk(t<.33?t:t<=.75?.33:t-.42))
    case 'b-roll':return t<.29?draw(medium):t<.6?obj('ticket'):draw(tower)
  }
}
const cameraLabels={
  'dolly-zoom':['먼 카메라 · 긴 초점거리','가까운 카메라 · 짧은 초점거리'],
  'rack-focus':['인물에 초점','등대에 초점'],establish:['부두 전경','현장 인물'],
  wide:['좁은 프레임','넓은 프레임'],medium:['전신에 가깝게','허리 위까지'],close:['상반신','얼굴 가까이'],
  'over-shoulder':['작은 전경 어깨','큰 전경 어깨'],'two-shot':['멀리 선 두 사람','가까워진 두 사람'],
  pov:['보는 인물','인물의 눈높이'],dutch:['수평에 가깝게','기울어진 수평선'],
  thirds:['중앙에 배치','삼분선에 배치'],headroom:['작은 헤드룸','넓은 헤드룸'],
  pan:['왼쪽 방향','오른쪽 방향'],tilt:['등대 기단','등대 지붕'],tracking:['동선 시작','동선 끝'],dolly:['멀리서','가까이서']
}
function Frame({slug, value, live, label}) {
  const ref=useRef(null)
  useEffect(()=>{
    const canvas=ref.current
    const ctx=canvas.getContext('2d')
    ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);ctx.clearRect(0,0,W,H)
    if(editConfigs[slug])editingShot(ctx,slug,value);else cameraShot(ctx,slug,value)
  },[slug,value,live])
  return <canvas ref={ref} width={live?640:320} height={live?326:163} role="img" aria-label={label}/>
}
function stripAt(segments,t) {return (segments.find(([end])=>t<end)||segments.at(-1))[1]}
function ClipRow({segments,sound}) {
  return <div className={'fm-row'+(sound?' fm-audio':'')}>{segments.map(([end,title],i)=><span key={i} style={{width:((end-(i?segments[i-1][0]:0))*100)+'%'}}>{title}</span>)}</div>
}
function FilmDemo({slug,live}) {
  const config=editConfigs[slug]
  const labels=cameraLabels[slug]
  const [pct,setPct]=useState(0), [play,setPlay]=useState(false)
  const progress=useRef(0)
  useEffect(()=>{
    if(!play)return undefined
    let frameId
    const start=performance.now()-progress.current*40
    function tick(now) {
      const next=Math.min(100,Math.max(0,(now-start)/40));progress.current=next;setPct(next)
      if(next<100)frameId=requestAnimationFrame(tick);else setPlay(false)
    }
    frameId=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frameId)
  },[play])
  function seek(n){setPlay(false);progress.current=n;setPct(n)}
  function togglePlay(){if(!play&&progress.current>=100){progress.current=0;setPct(0)}setPlay(!play)}
  const poster={'j-cut':.37,'l-cut':.64,'match-cut':.51,cutaway:.5,insert:.5,'cut-action':.62,dissolve:.53,fade:.6,wipe:.5,'b-roll':.42,establish:.1,thirds:1,wide:.9,close:.95,medium:.9,'rack-focus':.96}
  const t=live?pct/100:(poster[slug]??.66)
  const picture=config?stripAt(config.video,t):t<.5?labels[0]:labels[1]
  const sound=config?.sound?stripAt(config.sound,t):null
  const status=config?'화면 · '+picture+(sound?'　소리 · '+sound:''):picture
  return <div className={'fm-stage'+(config?' fm-edit':'')+(live?' fm-live':'')}>
    <div className="fm-deck">
      <div className="fm-frame"><Frame slug={slug} value={t} live={live} label={picture}/><i className="fm-corner fm-tl"/><i className="fm-corner fm-br"/></div>
      {config&&<div className="fm-timeline"><ClipRow segments={config.video}/>{config.sound&&<ClipRow segments={config.sound} sound/>}<i className="fm-playhead" style={{left:(t*100)+'%'}}/></div>}
    </div>
    {live&&<div className="fm-controls">
      <div><button type="button" onClick={togglePlay} aria-label={play?'일시정지':'예시 재생'}>{play?<Pause size={15}/>:<Play size={15}/>}</button>
      <input type="range" min="0" max="100" step="1" value={Math.round(pct)} aria-label={config?'편집 타임라인 위치':'촬영 진행 위치'} aria-valuetext={status} onChange={e=>seek(Number(e.target.value))}/>
      <output>{(t*4).toFixed(1)}초</output></div>
      <p>{status}</p>{sound&&<small>소리 트랙은 색과 글로 표시해요.</small>}
    </div>}
  </div>
}
export default function FilmExamples({kind,live=false}) {
  return <FilmDemo key={kind} slug={kind.slice(5)} live={live}/>
}
