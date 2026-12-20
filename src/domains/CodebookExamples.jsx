import React, {useState} from 'react'
import {codebookTerms} from './codebook-terms.js'
import './codebook-examples.css'

const entries = new Map(codebookTerms.map(t => [t.kind, t]))

function Terminal({term, index, concealed = false, live = false}) {
  const {input, expression, output} = term.cases[index]
  const compact = expression.length + output.length > 46 || expression.length > 32
  return <div className={'cb-terminal' + (compact ? ' cb-long' : '')}>
    <div className="cb-heading">
      <i/><i/><i/>
      <span>{term.category}</span>
    </div>
    <div className="cb-lines">
      <code>
        {live && term.dependency && <span className="cb-import">import {term.dependency}</span>}
        {term.before}<mark>{input}</mark>{term.after}
      </code>
      <div className="cb-result"><span aria-hidden="true">→</span>
        <code aria-live={live ? 'polite' : undefined}>{concealed ? '결과를 예측해 보세요' : output}</code>
      </div>
    </div>
  </div>
}

function Practice({term}) {
  const [index, setIndex] = useState(0)
  const [concealed, setConcealed] = useState(false)
  const [message, setMessage] = useState('')
  const js = term.category === 'JavaScript'
  async function copyCode() {
    const {expression} = term.cases[index]
    const start = term.dependency ? 'import ' + term.dependency + '\n' : ''
    const snippet = js ? 'console.log(JSON.stringify(' + expression + '));' : start + 'print(repr(' + expression + '))'
    try {
      await navigator.clipboard.writeText(snippet)
      setMessage('출력문을 포함한 코드를 복사했습니다.')
    } catch {
      setMessage('복사할 수 없어요. 위 코드를 직접 선택해 주세요.')
    }
  }
  return <>
    <div className="cb-toolbar">
      <div role="group" aria-label="코드 예시 선택">{['예시 A','예시 B'].map((label,i) =>
        <button key={label} type="button" aria-pressed={index === i}
          onClick={() => {setIndex(i); setMessage('')}}>{label}</button>)}</div>
      <button type="button" onClick={copyCode}>코드 복사</button>
    </div>
    <Terminal term={term} index={index} concealed={concealed} live/>
    <div className="cb-toolbar">
      <small>{js ? 'Node.js 22 · JSON 출력' : 'Python 3.13 · repr 출력'}</small>
      <button type="button" onClick={() => setConcealed(!concealed)}>{concealed ? '결과 확인' : '결과 가리기'}</button>
    </div>
    <small role="status">{message || '두 예시의 강조된 부분과 미리 계산한 결과를 비교하세요.'}</small>
  </>
}

export default function CodebookExamples({kind, live}) {
  const term = entries.get(kind)
  return <div className={'cb-demo ' + (term.category === 'Python' ? 'cb-python ' : '') + (live ? 'cb-live' : 'cb-mini')}>
    {live ? <Practice key={kind} term={term}/> : <Terminal term={term} index={0}/>}
  </div>
}
