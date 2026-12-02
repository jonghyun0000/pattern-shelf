import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, Check, Copy, ExternalLink, Thermometer } from 'lucide-react'
import { guides, weatherUrl } from './practice-guides.js'
import './practice-guide.css'

function WeatherLookup() {
  const [reading, setReading] = useState(null)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const request = useRef(null)
  useEffect(() => () => { request.current?.abort(); request.current = null }, [])

  async function lookup() {
    if (request.current) return
    const controller = new AbortController()
    request.current = controller
    const timer = setTimeout(() => controller.abort(), 10000)
    setPending(true)
    setError('')
    setReading(null)
    try {
      const response = await fetch(weatherUrl, { signal: controller.signal })
      if (!response.ok) throw new Error('HTTP ' + response.status)
      const {current, current_units} = await response.json()
      if (!Number.isFinite(current?.temperature_2m) || !current.time || !current_units?.temperature_2m) throw new Error()
      if (request.current === controller) setReading({temp: current.temperature_2m, unit: current_units.temperature_2m, time: current.time})
    } catch (failure) {
      if (request.current === controller) setError(failure.message.startsWith('HTTP ') ? failure.message + ' · 잠시 후 다시 조회해 주세요.' : '기온을 가져오지 못했어요. 연결을 확인하고 다시 조회해 주세요.')
    } finally {
      clearTimeout(timer)
      if (request.current === controller) { request.current = null; setPending(false) }
    }
  }
  return <div className="weather-lookup">
    <div className="weather-top"><span><Thermometer size={17} />서울 · 현재 기온</span>
      <button type="button" className="compact-button" disabled={pending} onClick={lookup}>{pending ? '조회 중…' : reading || error ? '다시 조회' : '서울 기온 조회'}</button></div>
    <div className="weather-reading" role="status">{reading ? <><strong>{reading.temp}{reading.unit}</strong><span>{reading.time.replace('T',' ')} · 한국 시각</span></> : error || (pending ? 'Open-Meteo에 요청하고 있어요.' : '조회하면 기온과 기준 시각이 표시됩니다.')}</div>
    <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">기상 데이터 · Open-Meteo <ExternalLink size={12} /></a>
  </div>
}

function SlidePractice() {
  const [stage, setStage] = useState(2)
  const labels = ['초안', '제목 수정', '차트 강조']
  return <section className="guide-slide-practice">
    <div role="group" aria-label="보고 슬라이드 비교">{labels.map((label, i) => <button key={label} aria-pressed={i === stage} onClick={() => setStage(i)}>{label}</button>)}</div>
    <figure className={'report-slide ' + (stage === 2 ? 'focused' : '')}>
      <figcaption>{stage === 0 ? '월별 가입 현황' : '5월 가입률이 4%p 올랐다'}</figcaption>
      <div className="report-plot" aria-label="가상 데이터, 4월 가입률 8%, 5월 가입률 12%">
        <div><span>4월</span><div className="report-track"><i style={{width:'48%'}}/><b>8%</b></div></div>
        <div><span>5월</span><div className="report-track"><i style={{width:'72%'}}/><b>12%</b></div></div>
      </div>
      <small>월별 가입자 ÷ 방문자 · 가상 데이터</small>
    </figure>
  </section>
}

export default function PracticeGuide({guide, terms, notify, illustration}) {
  const [copiedSlug, setCopiedSlug] = useState('')
  const copied = copiedSlug === guide.slug
  async function copyCode() {
    try { await navigator.clipboard.writeText(guide.code); setCopiedSlug(guide.slug) }
    catch { notify('아래 예시를 선택해 복사해 주세요.') }
  }
  return <article className="practice-guide">
    <label className="guide-picker"><span>실습 선택</span><select value={guide.slug} onChange={event => { location.hash = 'guide/' + event.target.value }}>
      {guides.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select></label>
    <div className="guide-intro"><span>{guide.platform}</span><h3>{guide.title}</h3><p>{guide.goal}</p></div>
    {guide.slug === 'ppt' && <SlidePractice />}
    {illustration && <div className="detail-example guide-illustration">{illustration}</div>}
    <div className="guide-needs"><strong>준비물</strong><span>{guide.needs}</span></div>
    <section><h4>따라 하기</h4><ol>{guide.steps.map(step => <li key={step}>{step}</li>)}</ol></section>
    {guide.slug === 'weather' && <WeatherLookup />}
    <section className="guide-code"><div><strong>{guide.file}</strong><button className="copy-button" onClick={copyCode}>{copied ? <Check size={14}/> : <Copy size={14}/>}{copied ? '복사됨' : '예시 복사'}</button></div><pre tabIndex={0} aria-label="복사할 예시"><code>{guide.code}</code></pre></section>
    <section className="guide-result"><h4>결과 확인</h4><p>{guide.result}</p></section>
    <section><h4>관련 용어</h4><div className="guide-links">{guide.terms.map(id => <a key={id} href={'#term/' + id}>{terms.get(id)?.name}<ArrowUpRight size={13}/></a>)}<a href={'#field/' + encodeURIComponent(guide.field)}>{guide.field} 전체 보기<ArrowUpRight size={13}/></a></div></section>
    <section><h4>참고 자료</h4><div className="guide-refs">{guide.refs.map(([name, url]) => <a key={url} href={url} target="_blank" rel="noreferrer"><BookOpen size={13}/>{name}<ExternalLink size={12}/></a>)}</div></section>
  </article>
}
