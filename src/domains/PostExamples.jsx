import React, { useEffect, useMemo, useRef, useState } from 'react'
import './post-examples.css'

const clamp = (v,min=0,max=1) => Math.max(min,Math.min(max,v))
const mix = (a,b,t) => a+(b-a)*t
const width=144, height=78
const luma = ([r,g,b]) => .2126*r+.7152*g+.0722*b
const scale = (rgb,k) => rgb.map(c=>c*k)
const blend = (a,b,t) => a.map((c,i)=>mix(c,b[i],t))

// An original three-plane landscape, with a warm roof and a neutral wall for sampling.
function scene(x,y) {
  const ridge = .54-.29*Math.max(0,1-Math.abs(x-.31)*3.2)-.13*Math.max(0,1-Math.abs(x-.76)*4)
  const slope = .57 + .071*Math.sin(x*9+.35)
  const ground = .71+.074*Math.sin(x*6.7)
  let rgb = blend([92,151,185],[241,215,163],clamp(y*1.8))
  if (((x-.78)*1.8)**2+(y-.22)**2 < .074**2) rgb=[252,234,182]
  if(y>ridge) rgb=blend([98,125,139],[165,172,155],clamp((y-ridge)*5))
  if(y>slope) rgb=blend([57,102,94],[111,138,108],clamp((y-slope)*6))
  if(y>ground) {
    rgb=blend([106,149,99],[49,95,80],clamp((y-ground)*3))
    if(Math.abs(x-(.57+.14*Math.sin(y*10))) < (y-ground)*.13) rgb=[184,171,121]
  }
  if (x>.46 && x<.64 && y>.57 && y<.755) rgb=[218,215,205]
  if (x>.53 && x<.57 && y>.65 && y<.755) rgb=[91,83,71]
  if (Math.abs(x-.55)<.112 && y<.605 && y>.45+Math.abs(x-.55)*1.25) rgb=[181,77,55]
  for(const [tx,ty,sz] of [[.13,.69,.26],[.19,.69,.17],[.81,.79,.25],[.88,.79,.17]]) {
    if(y>ty-sz && y<ty && Math.abs(x-tx)<(y-ty+sz)*.19) rgb=[45,83,77]
  }
  return rgb.map(c=>clamp(c/255+(Math.sin(x*170+y*129)*.006),0,1))
}
const pixels=Array.from({length:width*height},(_,i)=>scene(i%width/width,Math.floor(i/width)/height))

const colorSettings = {
  'white-balance':['색 균형',['차가운 조명','중립 보정','따뜻한 보정']],
  saturation:['채도',['0%','75%','150%']],
  curves:['커브의 중간점',['어둡게','직선','밝게']],
  secondary:['붉은 지붕 선택',['원본','선택 마스크','청록 지붕']],
  wheels:['푸른 색을 더할 영역',['그림자','중간톤','하이라이트']],
  lut:['변환표',['중립','저대비 앰버','쿨 블루']],
  waveform:['오른쪽 하늘',['감광','원본','증광']],
  parade:['빨강 채널 게인',['0.7배','1배','1.3배']],
  vectorscope:['색차 크기',['흑백','원본','채도 증가']],
  histogram:['밝기',['낮게','원본','높게']],
  vignette:['주변부 감광',['없음','약하게','강하게']],
  'split-tone':['두 색의 강도',['원본','은은하게','강하게']],
  clipping:['노출 배율',['1배','1.5배','2배']],
  'shot-match':['컷 B 중립 보정',['엇갈림','중간 보정','매칭 완료']]
}
const lutShapes = [
  [[0,.5,1],[0,.5,1],[0,.5,1]],
  [[.09,.59,.98],[.065,.5,.95],[.035,.42,.85]],
  [[.035,.42,.88],[.06,.48,.93],[.08,.57,1]]
]
function curve(v,mode) { return v**[1.8,1,.58][mode] }
function mapPixel(key,base,mode,x,y) {
  const lum=luma(base), [r,g,b]=base
  let rgb=base
  switch(key) {
    case 'white-balance': rgb=[r*[.77,1,1.15][mode],g,b*[1.2,1,.85][mode]]; break
    case 'saturation': case 'vectorscope': rgb=base.map(c=>lum+(c-lum)*(key==='saturation'?[0,.75,1.5]:[0,1,1.5])[mode]); break
    case 'curves': rgb=base.map(c=>curve(c,mode)); break
    case 'secondary': {
      const selected=r>g*1.4&&r>b*1.5
      rgb=mode===1 ? Array(3).fill(selected?1:0) : (mode===2&&selected ? [b*.85,r*.87,g*1.39] : base)
      break
    }
    case 'wheels': {
      const weight=[(1-lum)**2,4*lum*(1-lum),lum**2][mode]
      rgb=[r-.14*weight,g+.012*weight,b+.21*weight]; break
    }
    case 'lut': rgb=base.map((v,i)=>{const row=lutShapes[mode][i];return v<.5?mix(row[0],row[1],v*2):mix(row[1],row[2],v*2-1)});break
    case 'waveform': if(x>.51 && y<.42) rgb=scale(base,[.55,1,1.36][mode]);break
    case 'parade': rgb=[r*[.7,1,1.3][mode],g,b];break
    case 'histogram': case 'clipping': rgb=scale(base,(key==='clipping'?[1,1.5,2]:[.55,1,1.45])[mode]);break
    case 'vignette': rgb=scale(base,1-[0,.35,.75][mode]*clamp(((x-.5)*1.5)**2+((y-.5)*1.55)**2));break
    case 'split-tone': {
      const a=[0,.5,1][mode]*(1-Math.abs(lum-.5)*1.2)
      rgb=[r+.5*(lum-.5)*a,g-.04*(lum-.5)*a,b-.59*(lum-.5)*a];break
    }
    case 'shot-match': rgb=[r*[.7,.85,1][mode],g*[.92,.96,1][mode],b*[1.18,1.09,1][mode]];break
  }
  return rgb.map(c=>clamp(c))
}
const scopeTypes=new Set(['waveform','parade','vectorscope','histogram','curves'])
function renderImage(ctx,image) {
  const frame=ctx.createImageData(width,height)
  image.forEach((rgb,i)=>{const start=i*4;for(let c=0;c<3;c++) frame.data[start+c]=Math.round(rgb[c]*255);frame.data[start+3]=255})
  ctx.putImageData(frame,0,0)
}
function renderScope(ctx,kind,image,mode) {
  const w=width,h=height
  ctx.fillStyle='#14262d';ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#395057';ctx.lineWidth=.65;ctx.beginPath()
  for(let i=1;i<4;i++){ctx.moveTo(w*i/4,0);ctx.lineTo(w*i/4,h);ctx.moveTo(0,h*i/4);ctx.lineTo(w,h*i/4)}ctx.stroke()
  if(kind==='histogram'){
    const bins=Array(32).fill(0)
    image.forEach(rgb=>bins[Math.min(31,Math.floor(luma(rgb)*32))]++)
    const max=Math.max(...bins);ctx.fillStyle='#b2dca2'
    bins.forEach((n,i)=>{const hh=n/max*(h-5);ctx.fillRect(i*w/32,h-hh,w/32-1,hh)})
  }else if(kind==='curves'){
    ctx.strokeStyle='#91dfcb';ctx.lineWidth=2;ctx.beginPath()
    for(let i=0;i<w;i++){const yy=(1-curve(i/(w-1),mode))*(h-1);if(i===0)ctx.moveTo(0,yy);else ctx.lineTo(i,yy)}ctx.stroke()
  }else if(kind==='vectorscope'){
    const radius=h*.43
    ctx.beginPath();ctx.arc(w/2,h/2,radius,0,Math.PI*2);ctx.stroke()
    ctx.fillStyle='rgba(251,206,130,.32)'
    image.forEach(([r,g,b])=>{const y=luma([r,g,b]);ctx.fillRect(w/2+(b-y)/1.8556*radius*2,h/2-(r-y)/1.5748*radius*2,1.6,1.6)})
  }else{
    const colors=['rgba(249,152,141,.36)','rgba(163,215,151,.36)','rgba(140,186,245,.36)']
    if(kind==='waveform')ctx.fillStyle='rgba(172,227,188,.24)'
    image.forEach((rgb,i)=>{const x=i%w
      if(kind==='waveform'){ctx.fillRect(x,(1-luma(rgb))*(h-1),1,1.3);return}
      rgb.forEach((v,c)=>{ctx.fillStyle=colors[c];ctx.fillRect((x+c*w)/3,(1-v)*(h-1),1,1)})
    })
  }
}
function Monitor({image,scope,mode,title}) {
  const ref=useRef(null)
  useEffect(()=>{const ctx=ref.current?.getContext('2d');if(ctx){if(scope)renderScope(ctx,scope,image,mode);else renderImage(ctx,image)}},[image,scope,mode])
  return <div className={'pp-monitor'+(scope?' pp-instrument':'')}><canvas ref={ref} width={width} height={height} aria-hidden="true"/><small>{title}</small></div>
}
const scopeLabel={waveform:'가로 위치 × 밝기',parade:'R　 G　 B',vectorscope:'색차 평면',histogram:'어두움 → 밝음',curves:'입력 → 출력'}
function Choices({label,options,mode,select}){
  return <div className="pp-options" role="group" aria-label={label}>{options.map((name,i)=><button type="button" key={name} aria-pressed={mode===i} onClick={()=>select(i)}>{name}</button>)}</div>
}
function ColorDemo({kind,live}){
  const [mode,setMode]=useState(scopeTypes.has(kind)?1:2)
  const [label,options]=colorSettings[kind]
  const changed=useMemo(()=>pixels.map((rgb,i)=>mapPixel(kind,rgb,mode,(i%width)/width,Math.floor(i/width)/height)),[kind,mode])
  const original=useMemo(()=>kind==='white-balance'?pixels.map(rgb=>mapPixel(kind,rgb,0,0,0)):pixels,[kind])
  const scope=scopeTypes.has(kind)?kind:null
  const clipped=kind==='clipping'?changed.filter(c=>c.some(v=>v>=1)).length/changed.length:0
  return <><div className="pp-console"><div className="pp-monitors">
    {scope ? <><Monitor title="보정 화면" image={changed}/><Monitor title={scopeLabel[kind]} image={changed} scope={kind} mode={mode}/></>
      : <><Monitor title={kind==='shot-match'?'기준 컷 A':'원본'} image={original}/><Monitor title={kind==='shot-match'?'비교 컷 B':(kind==='secondary'&&mode===1?'마스크':'적용')} image={changed}/></>}
  </div></div>
  {live && <><Choices label={label} options={options} mode={mode} select={setMode}/><p role="status">{label} · {options[mode]}{kind==='clipping'?' · 포화 픽셀 '+(100*clipped).toFixed(1)+'%':''}</p></>}</>
}

const audioSettings = {
  'high-pass':['차단 주파수',['45 Hz','200 Hz','800 Hz']],
  eq:['중역 게인',['−9 dB','0 dB','+6 dB']],
  compressor:['압축비',['1:1','3:1','8:1']],
  limiter:['피크 상한',['−3 dBFS','−9 dBFS','−15 dBFS']],
  gate:['게이트 문턱',['열림','−24 dB','−12 dB']],
  'de-esser':['치찰 성분 감쇠',['원본','−6 dB','−15 dB']],
  delay:['반복 간격',['100 ms','220 ms','340 ms']],
  reverb:['잔향 길이',['원음','짧게','길게']],
  pan:['음상 위치',['왼쪽','가운데','오른쪽']],
  ducking:['배경음 감쇠',['원본','−8 dB','−18 dB']],
  fade:['페이드아웃 길이',['80 ms','450 ms','900 ms']],
  polarity:['두 트랙의 합',['같은 극성','B 극성 반전']],
  headroom:['출력 게인',['−6 dB','0 dB','+3 dB']],
  normalize:['목표 피크',['−12 dBFS','−6 dBFS','−1 dBFS']]
}
const sampleRate=22050, duration=1.6
const amp=db=>10**(db/20)
const peakDb=value=>value<=.000001?'−∞':(20*Math.log10(value)).toFixed(1)
const sine=(freq,time)=>Math.sin(2*Math.PI*freq*time)
function envelope(t,start,length){
  const phase=t-start
  if(phase<0 || phase>=length)return 0
  return Math.min(phase/.01,1,(length-phase)/.025)
}
function maxLevel(data){let val=0;for(const v of data)val=Math.max(val,Math.abs(v));return val}

function synth(kind,mode) {
  const len=Math.floor(sampleRate*duration)
  const input=new Float32Array(len), left=new Float32Array(len), right=new Float32Array(len)
  const eqGain=amp([-9,0,6][mode])
  const knee=.26,ratio=[1,3,8][mode],ceiling=amp([-3,-9,-15][mode])
  const hpCutoff=[45,200,800][mode], alpha=1/(1+2*Math.PI*hpCutoff/sampleRate)
  let hp=0,last=0,gateGain=0
  for(let n=0;n<len;n++){
    const t=n/sampleRate, fadeEdges=envelope(t,0,duration)
    const phrase=.1*envelope(t,.065,.24)+.71*envelope(t,.40,.20)+.21*envelope(t,.72,.22)+.80*envelope(t,1.08,.31)
    const tone=.8*sine(247,t)+.15*sine(494,t)+.05*sine(741,t)
    let raw=phrase*tone, out=raw
    if(kind==='high-pass'||kind==='eq'){
      const env=envelope(t,.04,1.43)*(.74+.26*sine(2,t))
      const low=.36*sine(82,t), mid=.19*sine(494,t), high=.08*sine(1480,t)
      raw=(low+mid+high)*env
      if(kind==='eq')out=(low+mid*eqGain+high)*env
      else{hp=alpha*(hp+raw-last);last=raw;out=hp}
    }else if(kind==='compressor'){
      const gain=phrase>knee?(knee/phrase)**(1-1/ratio):1
      out=raw*gain
    }else if(kind==='limiter'){
      raw=phrase*sine(330,t);out=Math.min(ceiling,phrase)*sine(330,t)
    }else if(kind==='gate'){
      raw=(phrase*tone+.032*sine(101,t))*fadeEdges
      const open=(phrase+.032)>[0,amp(-24),amp(-12)][mode]
      gateGain+=(Number(open)-gateGain)*.009
      out=raw*gateGain
    }else if(kind==='de-esser'){
      const hiss=envelope(t,.32,.12)+envelope(t,.87,.13)+envelope(t,1.13,.09)
      const high=.11*(sine(5250,t)+.5*sine(6810,t))*hiss
      const vowel=.28*tone*envelope(t,.08,1.33)
      raw=vowel+high;out=vowel+high*amp([0,-6,-15][mode])
    }else if(kind==='delay'||kind==='reverb'){
      const hit=Math.max(0,t-.055)
      raw=t>=.055&&hit<.2 ? Math.min(1,hit*450)*Math.exp(-25*hit)*(.65*sine(370,hit)+.22*sine(850,hit)):0
      out=raw
    }else if(kind==='ducking'){
      const cue=envelope(t,.28,.15)+envelope(t,.66,.18)+envelope(t,1.08,.17)
      const bed=(.28*sine(131,t)+.10*sine(196,t))*fadeEdges
      const key=cue*.12*sine(660,t)
      raw=bed+key;out=bed*mix(1,amp([0,-8,-18][mode]),cue)+key
    }else if(kind==='fade'){
      raw=.45*tone*fadeEdges;out=raw*clamp((duration-t)/[.08,.45,.9][mode])
    }else if(kind==='polarity'){
      out=mode===1?0:raw
    }else if(kind==='headroom'){
      raw*=.76;out=raw*amp([-6,0,3][mode])
    }else if(kind==='normalize'){
      raw*=.56;out=raw
    }
    input[n]=raw;left[n]=out;right[n]=out
  }
  if(kind==='delay'){
    const offset=Math.round([.1,.22,.34][mode]*sampleRate)
    for(let i=offset;i<len;i++){left[i]+=.55*input[i-offset]+.30*(i>=offset*2?input[i-offset*2]:0);right[i]=left[i]}
  }else if(kind==='reverb' && mode>0){
    const tail=mode===1?.27:.94
    // A deterministic, dense set of decaying room reflections after the direct sound.
    for(let tap=1;tap<=96;tap++){
      const fraction=tap/96
      const offset=Math.floor((.013+tail*(fraction+.003*Math.sin(tap*5.1)))*sampleRate)
      const weight=.095*Math.exp(-fraction*3)*Math.sin(tap*14.125)
      for(let n=offset;n<Math.min(len,offset+.27*sampleRate);n++){left[n]+=input[n-offset]*weight;right[n]+=input[n-offset]*weight*(tap%2?1:-.65)}
    }
  }else if(kind==='normalize'){
    const gain=amp([-12,-6,-1][mode])/(maxLevel(input)||1)
    for(let i=0;i<len;i++){left[i]*=gain;right[i]=left[i]}
  }else if(kind==='pan'){
    const theta=mode*Math.PI/4
    for(let i=0;i<len;i++){left[i]=input[i]*Math.cos(theta);right[i]=input[i]*Math.sin(theta)}
  }
  return {input,left,right,peak:Math.max(maxLevel(left),maxLevel(right))}
}

function waveEnvelope(ctx,data,top,span,w){
  ctx.beginPath()
  const stride=Math.floor(data.length/w), center=top+span/2
  const lows=[]
  for(let x=0;x<w;x++){
    let high=0,low=0
    for(let n=x*stride;n<(x+1)*stride;n+=2){high=Math.max(high,data[n]);low=Math.min(low,data[n])}
    if(x===0)ctx.moveTo(x,center-high*span*.49);else ctx.lineTo(x,center-high*span*.49)
    lows.push(center-low*span*.49)
  }
  for(let x=w-1;x>=0;x--)ctx.lineTo(x,lows[x])
  ctx.closePath();ctx.fill()
  ctx.fillRect(0,center,w,.45)
}
function WavePanel({data,kind,play}){
  const ref=useRef(null), w=228,h=76,stereo=kind==='pan'||kind==='reverb'
  useEffect(()=>{
    const ctx=ref.current?.getContext('2d')
    if(!ctx)return
    ctx.fillStyle='#26323a';ctx.fillRect(0,0,w,h)
    ctx.strokeStyle='#4f5b60';ctx.lineWidth=.55;ctx.beginPath()
    for(let x=w/8;x<w;x+=w/8){ctx.moveTo(x,0);ctx.lineTo(x,h)}ctx.stroke()
    ctx.fillStyle=stereo?'#f3c495':'#97acac';waveEnvelope(ctx,stereo?data.left:data.input,0,h/2,w)
    ctx.fillStyle='#8ed6c6';waveEnvelope(ctx,stereo?data.right:data.left,h/2,h/2,w)
  },[data,stereo])
  return <div className="pp-wave"><div><small>{stereo?'L':'IN'}</small><small>{stereo?'R':'OUT'}</small></div><canvas ref={ref} width={w} height={h} aria-label={stereo?'왼쪽과 오른쪽 채널 파형':'위는 원본, 아래는 처리된 신호의 파형'} />
    {play&&<i className="pp-play-line" aria-hidden="true"/>}</div>
}
function AudioDemo({kind,live}){
  const [mode,setMode]=useState(kind==='polarity'?0:1)
  const [playing,setPlaying]=useState(false)
  const [error,setError]=useState('')
  const session=useRef(null)
  const [label,options]=audioSettings[kind]
  const data=useMemo(()=>synth(kind,mode),[kind,mode])
  function stop(){
    const current=session.current
    if(!current)return
    session.current=null
    if(current.source){current.source.onended=null;try{current.source.stop()}catch{/* already ended */}}
    if(current.ctx.state!=='closed')current.ctx.close().catch(()=>{})
  }
  useEffect(()=>()=>stop(),[])
  async function play(){
    if(session.current){stop();setPlaying(false);return}
    setError('')
    const Context=window.AudioContext||window.webkitAudioContext
    if(!Context){setError('이 브라우저에서 오디오 재생을 지원하지 않아요. 파형으로 비교할 수 있어요.');return}
    let current
    try{
      const ctx=new Context()
      current={ctx,source:null};session.current=current;setPlaying(true)
      await ctx.resume()
      if(session.current!==current)return
      const buf=ctx.createBuffer(2,data.left.length,sampleRate)
      buf.copyToChannel(data.left,0);buf.copyToChannel(data.right,1)
      const source=ctx.createBufferSource(), gain=ctx.createGain()
      current.source=source;source.buffer=buf;gain.gain.value=.16
      source.connect(gain).connect(ctx.destination)
      source.onended=()=>{if(session.current===current){stop();setPlaying(false)}}
      source.start()
    }catch{
      if(current && session.current!==current)return
      stop();setPlaying(false);setError('오디오를 재생하지 못했어요. 파형은 계속 비교할 수 있어요.')
    }
  }
  function select(i){stop();setPlaying(false);setMode(i)}
  return <><div className="pp-console pp-audio-console"><WavePanel data={data} kind={kind} play={playing}/><div className="pp-readout"><span>{options[mode]}</span><b>{peakDb(data.peak)} dBFS</b></div></div>
    {live && <><Choices label={label} options={options} select={select} mode={mode}/><div className="pp-listen"><button type="button" aria-pressed={playing} onClick={play}>{playing?'■ 정지':'▶ 샘플 듣기'}</button><p role="status">{error || (kind==='headroom'?'남은 여유 '+(-Number(peakDb(data.peak))).toFixed(1)+' dB':label+' · '+options[mode])}</p></div></>}</>
}
export default function PostExamples({kind,live=false}){
  const color=kind.startsWith('color-'), key=kind.slice(6)
  return <div className={'pp-stage '+(color?'pp-grade':'pp-audio')+(live?' pp-live':'')}>{color?<ColorDemo key={key} kind={key} live={live}/>:<AudioDemo key={key} kind={key} live={live}/>}</div>
}
