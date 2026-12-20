import React, {useEffect, useRef, useState} from 'react'
import {musicLabTerms} from './musiclab-terms.js'
import './workbench.css'

const byId = new Map(musicLabTerms.map(t=>[t.id,t]))
const whiteNotes = [0,2,4,5,7,9,11]
function Keyboard({steps, active}) {
  const keys = Array.from({length:Math.max(12, ...steps)+1}, (_,i)=>i)
  const white = keys.filter(n=>whiteNotes.includes(n%12))
  return <svg className="music-keys" viewBox={'0 0 '+white.length*22+' 90'} aria-label="건반 위 음의 위치" role="img">
    {[...white, ...keys.filter(n=>!white.includes(n))].map(n=>{
      const black = !white.includes(n)
      const x = white.indexOf(black ? n-1 : n)*22 + (black ? 15 : 1)
      const on = active ? active.includes(n) : steps.includes(n)
      return <g key={n}>
        <rect x={x} y="1" width={black?14:20} height={black?54:86} rx="3"
          stroke="#213949" strokeWidth=".7" fill={on?(active?'#ffb728':black?'#047563':'#75d6bc'):black?'#20394b':'#fff'}/>
        {on && <circle cx={x+(black?7:10)} cy={black?44:74} r="3" fill={black?'#fff':'#184452'}/>}
      </g>
    })}
  </svg>
}

function Beat({steps,active}) {
  return <div className="beat-row" aria-label="박자와 강세">{steps.map((gain,i)=>
    <span key={i} className={active?.includes(i)?'active':''}>
      {gain>0 && <i style={{width:(gain*34+21)+'%'}}/>}
    </span>)}</div>
}

function schedule(ctx, time, frequency, duration, volume, pulse) {
  const sound = ctx.createOscillator()
  sound.type = pulse ? 'triangle' : 'sine'
  sound.frequency.value = frequency
  const envelope = ctx.createGain()
  envelope.gain.setValueAtTime(0,time)
  envelope.gain.linearRampToValueAtTime(volume,time+.009)
  envelope.gain.exponentialRampToValueAtTime(.0001,time+duration)
  sound.connect(envelope).connect(ctx.destination)
  sound.start(time); sound.stop(time+duration+.02)
}

export default function MusicLabExamples({kind,live}) {
  const {sound, symbol, steps} = byId.get(kind)
  const rhythm = sound==='pulse'
  const scale = sound==='scale'
  const [speed, setSpeed] = useState(1)
  const [active, setActive] = useState(null)
  const [error, setError] = useState('')
  const player = useRef(null)
  function release() {
    const current = player.current
    if (!current) return
    player.current = null
    cancelAnimationFrame(current.frame)
    current.ctx.close().catch(()=>{})
  }
  useEffect(()=>release, [])
  function stop() { release(); setActive(null) }
  async function play(alt) {
    stop()
    setError('')
    try {
      const ctx = new AudioContext()
      const session = {ctx}
      player.current = session
      await ctx.resume()
      if (player.current !== session) return
      const together = sound==='chord' ? !alt : sound==='interval' && alt
      const notes = scale ? [...steps,12] : steps
      if (scale && alt) notes.reverse()
      const frames = rhythm ? Array.from({length:steps.length*2},(_,i)=>[i%steps.length])
        : together ? [steps] : notes.map(note=>[note])
      const tick = (rhythm ? .25 : together ? 1.45 : .37)/speed
      const start = ctx.currentTime+.04
      frames.forEach((frame,i)=>frame.forEach(n=>{
        const time = start + i*tick
        if (rhythm) {
          const level = steps[n]
          if (level) schedule(ctx,time,level===2?900:level>1?700:470,.115,.057*level,true)
        } else schedule(ctx,time,261.6256 * 2**(n/12), tick*1.2, .13/frame.length, false)
      }))
      function sync() {
        if (player.current !== session) return
        const i = Math.floor((ctx.currentTime-start)/tick)
        if (i>=frames.length) return stop()
        if (i>=0) setActive(frames[i])
        session.frame = requestAnimationFrame(sync)
      }
      sync()
    } catch { stop(); setError('오디오를 재생할 수 없습니다. 브라우저 소리 설정을 확인해 주세요.') }
  }
  const picture = rhythm ? <Beat steps={steps} active={active}/> : <Keyboard steps={scale?[...steps,12]:steps} active={active}/>
  if (!live) return <div className="music-thumb"><strong>{symbol}</strong>{picture}</div>
  return <div className="shelf-lab music-lab">
    <strong>{symbol} · {rhythm?'두 번 반복':'시작음 C4'}</strong>
    {picture}
    <div className="shelf-actions">
      <button onClick={()=>play(false)}>▶ {rhythm?'박자 듣기':scale?'올라가기':sound==='chord'?'함께 듣기':'차례로 듣기'}</button>
      {!rhythm && <button onClick={()=>play(true)}>{scale?'내려가기':sound==='chord'?'펼쳐 듣기':'함께 듣기'}</button>}
      {active && <button onClick={stop}>정지</button>}
    </div>
    <label>속도<input type="range" min=".5" max="1.5" step=".25" value={speed} onChange={e=>{stop();setSpeed(+e.target.value)}}/><output>{speed}×</output></label>
    <small>{error || (rhythm?'점이 클수록 강한 박자예요.':'색이 칠해진 건반을 따라 소리를 들어 보세요.')}</small>
  </div>
}
