import React, { useState } from 'react'
import { formulaTerms } from './formula-terms.js'
import './formula-examples.css'

const byKind = new Map(formulaTerms.map(term => [term.kind, term]))
const cells = text => text.split(';').map(row => row.split(','))

function SheetGrid({ text, result = false }) {
  const rows = cells(text)
  const label = result ? '계산 결과' : 'A1에서 시작하는 입력 데이터'
  return <table className={result ? 'fx-result' : 'fx-input'} aria-label={label}>
    {!result && <thead><tr><th />{rows[0].map((_, i) =>
      <th scope="col" key={i}>{String.fromCharCode(65 + i)}</th>)}</tr></thead>}
    <tbody>{rows.map((row, r) => <tr key={r}>
      {!result && <th scope="row">{r + 1}</th>}
      {row.map((value, c) => <td key={c}>{value}</td>)}
    </tr>)}</tbody>
  </table>
}

function Sample({ term, index }) {
  return <div className="fx-sample">
    <SheetGrid text={term.values} />
    <span className="fx-arrow" aria-hidden="true">→</span>
    <SheetGrid text={term.results[index]} result />
  </div>
}

// Mark the part that changed without splitting text when copying the formula.
function Difference({ current, other }) {
  let start = 0
  let end = current.length
  let otherEnd = other.length
  while (start < end && current[start] === other[start]) start++
  while (start < end && start < otherEnd && current[end - 1] === other[otherEnd - 1]) {
    end--
    otherEnd--
  }
  return <code>{current.slice(0, start)}<mark>{current.slice(start, end)}</mark>{current.slice(end)}</code>
}

function Playground({ term }) {
  const [index, setIndex] = useState(0)
  const [message, setMessage] = useState('')
  async function copy(data) {
    try {
      await navigator.clipboard.writeText(data ? cells(term.values).map(row => row.join('\t')).join('\n') : term.formulas[index])
      setMessage(data ? '복사한 표를 빈 시트의 A1에 붙여넣으세요.' : '복사한 수식을 빈 셀 E1에 붙여넣으세요.')
    } catch {
      setMessage('복사 권한을 확인하거나 위 내용을 직접 선택해 주세요.')
    }
  }
  return <div className="fx-sheet fx-live">
    <div className="fx-picker">
      <strong>Google Sheets</strong>
      <div>{['예시 A', '예시 B'].map((title, i) =>
        <button key={i} type="button" aria-pressed={index === i} onClick={() => { setIndex(i); setMessage('') }}>{title}</button>)}</div>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className="fx-bar"><i aria-hidden="true">ƒx</i>
        <Difference current={term.formulas[index]} other={term.formulas[1 - index]} />
      </div>
      <Sample term={term} index={index} />
    </div>
    <div className="fx-copy">
      <button type="button" onClick={() => copy(true)}>입력 표 복사</button>
      <button type="button" onClick={() => copy(false)}>수식 복사</button>
    </div>
    <small role="status">{message || '예시를 바꿔 결과를 비교하세요. 소수는 넷째 자리까지 표시합니다.'}</small>
  </div>
}

export default function FormulaExamples({ kind, live }) {
  const term = byKind.get(kind)
  if (!term) return null
  if (live) return <Playground key={kind} term={term} />
  return <div className="fx-sheet fx-mini" aria-hidden="true">
    <div className="fx-bar"><i>ƒx</i><code>={term.fn}(…)</code></div>
    <Sample term={term} index={0} />
  </div>
}
