import React, { useEffect, useRef, useState } from 'react'
import { Play, Pause, AudioLines, Film } from 'lucide-react'
import { studioTerms } from './studio-terms.js'
import data from './studio-data.json'
import './studio-examples.css'

// Vite fingerprints the local media, but a card never preloads an audio track.
const media = import.meta.glob('./studio-media/*', { eager: true, query: '?no-inline', import: 'default' })
const asset = (id, ext) => media['./studio-media/' + id + '.' + ext]
const samples = new Map(studioTerms.map(term => [term.kind, term]))
const recordings = {
  music: '연주', wide: '좌우 이동', buzz: '잡음 추가', pop: '순간 잡음',
  offset: '직류 추가', gentle: '강약 변화', clip: '피크 잘림', gaps: '무음 포함'
}
const green = '#97e6c2', saffron = '#ffd28c'

function Choice({ options, value, onChange, label }) {
  return <div className="studio-choice" role="group" aria-label={label}>
    {options.map((text, index) =>
      <button key={text} type="button" aria-pressed={index === value} onClick={() => onChange(index)}>{text}</button>
    )}
  </div>
}

function Transport({ playing, onClick, action }) {
  const Icon = playing ? Pause : Play
  return <button type="button" className="studio-play" onClick={onClick}>
    <Icon size={14} fill="currentColor" aria-hidden />{playing ? '일시정지' : action}
  </button>
}

// The full view uses peak envelopes per channel. The close-up uses eight
// milliseconds of actual samples, before lossy encoding, starting at 30 ms.
function Wave({ track, detail, fraction, title }) {
  const [, channels] = data.peaks[track]
  const wave = data.cycle[track]
  const amplitude = Math.max(5, ...wave.map(Math.abs))
  const scale = Math.max(112, ...channels[0], ...channels[1])
  const marker = fraction * 288
  return <svg viewBox="0 0 320 144" role="img" aria-label={title + (detail ? ' 왼쪽 채널 파형 확대' : ' 좌우 채널 피크')}>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i =>
      <path key={i} d={'M' + (16 + i * 36) + ' 14v116'} opacity=".13" stroke={green} />)}
    {detail ? <>
      <path d="M16 72H304" stroke={green} opacity=".25" />
      <polyline fill="none" strokeWidth="1.8" strokeLinejoin="round" stroke={green}
        points={wave.map((v, i) => [16 + i * 288 / (wave.length - 1), 72 - v * 44 / amplitude]).join(' ')} />
      <text x="16" y="131">L · 30–38 ms</text>
    </> : channels.map((values, row) => {
      const baseline = row ? 102 : 42
      return <g key={row}>
        <text x="4" y={baseline + 3}>{row ? 'R' : 'L'}</text>
        <path fill="none" strokeWidth="2" strokeLinecap="round" stroke={row ? saffron : green}
          d={values.map((v, i) => {
            const h = v * 25 / scale
            return 'M' + (17.5 + i * 3) + ' ' + (baseline - h) + 'v' + 2 * h
          }).join('')} />
      </g>
    })}
    {!detail && fraction > 0 && <path stroke="#fff" strokeWidth="2" d={'M' + (marker + 16) + ' 10v124'} />}
  </svg>
}

function numberText(num, unit) {
  const value = Math.abs(num) < .01 ? Number(num.toPrecision(3)) : Number(num.toFixed(2))
  return value.toLocaleString('ko-KR', {maximumSignificantDigits: 5}) + (unit ? ' ' + unit : '')
}

function Measurement({ sample, page, time, title }) {
  const [a, b, unit] = data.analysis[sample]
  const min = Math.min(...a, ...b)
  const max = Math.max(...a, ...b)
  const x = i => 16 + i * 288 / (a.length - 1)
  const y = v => 111 - (v - min) * 80 / (max - min || 1)
  const index = Math.min(a.length - 1, Math.floor(time * a.length))
  const selected = page ? b : a
  return <svg viewBox="0 0 320 144" role="img" aria-label={title + ' 왼쪽 채널 분석 그래프'}>
    {[31, 51, 71, 91, 111].map(line => <path key={line} stroke={green} opacity=".19" d={'M16 ' + line + 'h288'} />)}
    {[a, b].map((values, i) =>
      <polyline key={i} points={values.map((v, j) => [x(j), y(v)]).join(' ')}
        stroke={i ? saffron : green} strokeWidth={i === page ? 2.5 : 1.4} opacity={i === page ? 1 : .38}
        strokeLinejoin="round" fill="none" />)}
    <path d={'M' + x(index) + ' 28v87'} stroke="white" opacity=".4" />
    <circle fill="white" cx={x(index)} cy={y(selected[index])} r="3" />
    <text x="16" y="20">{numberText(max, unit)}</text>
    <text x="16" y="131">{numberText(min, unit)}</text>
    <text x="304" y="20" textAnchor="end">{numberText(selected[index], unit)}</text>
    <text x="304" y="131" textAnchor="end">0 – 2 s</text>
  </svg>
}

function Listening({ term, live }) {
  const { key, mode, input } = term.sample
  const analysis = mode === 'analysis'
  const before = analysis ? 'music' : input || (key === 'pure' ? 'music' : 'pure')
  const after = analysis ? input : key
  const [page, setPage] = useState(1)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [detail, setDetail] = useState(input ? 0 : 1)
  const [failed, setFailed] = useState(false)
  const player = useRef(null)
  const track = page ? after : before
  const length = data.peaks[track][0]
  const label = analysis ? recordings[after] : input ? '효과 적용' : '합성음'
  useEffect(() => {
    const audio = player.current
    return () => audio?.pause()
  }, [])

  function choose(index) {
    player.current.pause()
    player.current.currentTime = 0
    setFailed(false)
    setTime(0)
    setPage(index)
  }
  function toggle() {
    const audio = player.current
    if (!audio.paused) return audio.pause()
    setFailed(false)
    audio.play().catch(err => { if (err.name !== 'AbortError') setFailed(true) })
  }
  function seek(event) {
    const fraction = Number(event.target.value) / 100
    setTime(fraction)
    player.current.currentTime = fraction * length
  }

  return <>
    <div className="studio-player">
      {analysis
        ? <Measurement sample={key} title={term.name} page={page} time={time} />
        : <Wave title={term.name} track={track} detail={detail} fraction={time} />}
    </div>
    {live && <>
      <audio ref={player} src={asset(track, 'm4a')} preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={e => setTime(Math.min(1, e.currentTarget.currentTime / length))}
        onEnded={() => { setPlaying(false); setTime(0) }} />
      <div className="studio-row">
        <Choice label="소리 비교" options={[recordings[before] || '440 Hz', label]} value={page} onChange={choose} />
        <Transport playing={playing} onClick={toggle} action="듣기" />
      </div>
      <label className="studio-row studio-control">
        {analysis ? '분석 시점' : '재생 위치'}
        <input type="range" min="0" max="100" step="1" value={Math.round(time * 100)} onChange={seek} />
        <span>{(time * length).toFixed(2)}초</span>
      </label>
      {analysis ? <div className="studio-info">왼쪽 채널 · 연주와 {label} 신호를 겹쳐 표시합니다. 선택한 신호가 진하게 보여요.</div>
        : <Choice label="파형 보기" options={['전체 파형', '8 ms 확대']} value={detail} onChange={setDetail} />}
      {failed && <div role="alert">소리를 재생할 수 없습니다. <a href={asset(track, 'm4a')} download>음원 내려받기</a></div>}
    </>}
  </>
}

function Picture({ term, live }) {
  const { key, input, mode } = term.sample
  const timed = mode === 'frames'
  const test = input === '@'
  const [position, setPosition] = useState(100)
  const [frame, setFrame] = useState(live ? 1 : 3)
  const [playing, setPlaying] = useState(false)
  const [magnify, setMagnify] = useState(1)
  const [view, setView] = useState(0)
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setFrame(i => (i + 1) % 6), 333)
    return () => clearInterval(id)
  }, [playing])

  function layer(name, percent = 100) {
    const style = {
      backgroundImage: 'url("' + asset(name, 'jpg') + '")',
      backgroundPosition: timed ? (frame % 3 * 50) + '% ' + Math.floor(frame / 3) * 100 + '%' : 'center',
      backgroundSize: timed ? '300% 200%' : '100% 100%',
      clipPath: 'inset(0 ' + (100 - percent) + '% 0 0)'
    }
    return <div className="studio-layer" style={style} />
  }
  return <>
    <div className="studio-screen">
      <div className="studio-frame" role="img" aria-label={term.name + ' 예시'} style={{
        transform: 'scale(' + magnify + ')', filter: test && view ? 'grayscale(1)' : 'none'
      }}>
        {live && !test && layer(input + '-base')}
        {layer(key, position)}
        {position > 0 && position < 100 && <span className="studio-split" style={{ left: position + '%' }} />}
      </div>
      {timed && !live && <Film className="studio-badge" size={25} aria-hidden />}
    </div>
    {live && <>
      {timed && <div className="studio-row studio-control">
        <Transport playing={playing} onClick={() => setPlaying(!playing)} action="재생" />
        <input type="range" aria-label="미리보기 프레임" min="0" max="5" value={frame}
          onChange={e => { setPlaying(false); setFrame(Number(e.target.value)) }} />
        <span>{frame + 1} / 6</span>
      </div>}
      {test
        ? <Choice label="시험 화면 보기" options={['원색', '흑백']} value={view} onChange={setView} />
        : <div className="studio-row studio-control">
          <button type="button" aria-pressed={position === 0} onClick={() => setPosition(0)}>원본</button>
          <input type="range" value={position} min="0" max="100" aria-label="결과 화면이 차지하는 비율"
            onChange={e => setPosition(Number(e.target.value))} />
          <button type="button" aria-pressed={position === 100} onClick={() => setPosition(100)}>결과</button>
        </div>}
      {timed
        ? <div className="studio-info">첫 2초를 여섯 장으로 비교합니다. 먼저 끝난 영상은 마지막 화면에서 멈춰요.</div>
        : <label className="studio-row studio-control">중앙 확대
          <input type="range" min="1" max="3" step=".1" value={magnify} onChange={e => setMagnify(Number(e.target.value))} />
          <span>{magnify.toFixed(1)}×</span>
        </label>}
    </>}
  </>
}

export default function StudioExamples({ kind, live }) {
  const term = samples.get(kind)
  const sound = ['audio', 'analysis'].includes(term.sample.mode)
  const Demo = sound ? Listening : Picture
  return <div className={'studio-demo' + (live ? ' studio-live' : '')}>
    <Demo key={kind} term={term} live={live} />
    {live && <details className="studio-settings">
      <summary>{sound && <AudioLines size={14} aria-hidden />} FFmpeg {term.sample.mode === 'analysis' ? '분석 항목' : '필터 설정'}</summary>
      <code>{term.sample.effect}</code>
    </details>}
  </div>
}
