import React, {useState} from 'react'
import {officeTerms} from './office-terms.js'
import './workbench.css'

const entries = new Map(officeTerms.map(t => [t.kind,t]))
function choices(item) {
  const candidates = officeTerms.filter(t => t.group === item.group && t !== item)
  const random = () => Math.floor(Math.random()*candidates.length)
  const options = [candidates.splice(random(),1)[0], candidates[random()]]
  options.splice(Math.floor(Math.random()*3), 0, item)
  return options
}

export default function OfficeExamples({kind,live}) {
  const item = entries.get(kind)
  const [options, setOptions] = useState(() => choices(item))
  const [guess, setGuess] = useState(null)
  const [status, setStatus] = useState('')
  const [before,after] = item.phrase.split('~')
  async function copy() {
    try { await navigator.clipboard.writeText(item.sentence); setStatus('영문 예문을 복사했습니다.') }
    catch { setStatus('문장을 직접 선택해 복사하세요.') }
  }
  const line = <span lang="en">{before}<mark>{!live || guess ? item.en : ' ____ '}</mark>{after}</span>
  if (!live) return <div className="office-mini"><div>{line}</div></div>
  return <div className="shelf-lab office-lab">
    <small>{item.group} · 빈칸에 알맞은 말은?</small>
    <div className="office-line">{line}<small>{item.translation}</small></div>
    <div className="shelf-actions">{options.map(t => <button key={t.id} lang="en" onClick={()=>setGuess(t)}
      aria-pressed={guess === t} className={guess && t === item ? 'is-answer' : ''}>{t.en}</button>)}</div>
    <span aria-live="polite">{guess ? guess === item ? '맞았어요! ' + item.name : guess.en + '의 뜻은 ‘' + guess.name + '’입니다. 정답은 ' + item.en + '입니다.' : '한글 뜻을 보고 골라 보세요.'}</span>
    <div className="shelf-actions"><button onClick={copy}>예문 복사</button>
      <button onClick={()=>{setGuess(null); setOptions(choices(item));setStatus('')}}>다시 풀기</button></div>
    {status && <small role="status">{status}</small>}
  </div>
}
