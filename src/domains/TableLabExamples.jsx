import React, { useState } from 'react'
import { tableLabTerms } from './tablelab-terms.js'
import './tablelab-examples.css'

const labs = new Map(tableLabTerms.map(t => [t.kind, t.lab]))

function DataTable({ rows, label, compact = false }) {
  const [columns, ...body] = rows
  const start = compact && columns[0] === 'idx' ? 1 : 0
  const visible = row => compact ? row.slice(start, start + 3) : row
  return <table aria-label={label}>
    <thead><tr>{visible(columns).map((column, i) =>
      <th key={i} scope="col">{column}</th>
    )}</tr></thead>
    <tbody>{(compact ? body.slice(0, 3) : body).map((row, i) =>
      <tr key={i}>{visible(row).map((v, j) =>
        <td key={j}>{v === null || v === '결측' ? <em>{v ?? 'NULL'}</em> : v}</td>
      )}</tr>
    )}</tbody>
  </table>
}

function Statement({ current, other }) {
  let left = 0
  let right = 0
  while (left < current.length && current[left] === other[left]) left++
  while (right < Math.min(current.length, other.length) - left &&
    current.at(-right-1) === other.at(-right-1)) right++
  const changed = current.slice(left, current.length - right)
  return <code>{current.slice(0, left)}{changed && <mark>{changed}</mark>}{current.slice(current.length - right)}</code>
}

function Practice({ lab }) {
  const [choice, setChoice] = useState(0)
  const [message, setMessage] = useState('')
  const [expanded, setExpanded] = useState(false)
  const { engine, setup, inputs, examples, results, math } = lab
  const sql = engine === 'SQLite'
  const expression = examples[choice]
  const runnable = [setup, sql ? expression + ';' : 'print(' + expression + ')'].filter(Boolean).join('\n')
  const tables = Object.entries(inputs)
  async function copy() {
    try {
      await navigator.clipboard.writeText(runnable)
      setMessage('입력 데이터와 코드를 복사했어요.')
    } catch {
      setExpanded(true)
      setMessage('아래 코드를 선택해서 복사하세요.')
    }
  }
  return <>
    <div className="tl-tools">
      <strong>{engine} {sql ? '3.50' : '2.3'}</strong>
      <div role="group" aria-label="예시 선택">
        {['예시 A', '예시 B'].map((label, i) => <button type="button" key={i}
          aria-pressed={choice === i} onClick={() => { setChoice(i); setMessage('') }}>{label}</button>)}
      </div>
    </div>
    <div className="tl-statement"><Statement current={expression} other={examples[1-choice]}/></div>
    <div className="tl-tables">
      {tables.map(([title, rows]) => <div key={title} className="tl-input">
        <span>입력 · {title}</span>
        <DataTable rows={rows} label={title + ' 입력'}/>
      </div>)}
      <div className="tl-output" aria-live="polite">
        <span>결과 · {choice ? 'B' : 'A'}</span>
        <DataTable rows={results[choice]} label="결과 표"/>
      </div>
    </div>
    <div className="tl-actions">
      <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? '코드 접기' : '전체 코드 보기'}</button>
      <button type="button" onClick={copy}>코드 복사</button>
    </div>
    <small role="status">{message || (math ? '수학 함수가 활성화된 SQLite에서 실행하세요.' : '미리 실행해 둔 두 결과를 비교하세요.')}</small>
    {expanded && <pre>{runnable}</pre>}
  </>
}

export default function TableLabExamples({ kind, live }) {
  const lab = labs.get(kind)
  if (!lab) return null
  const sql = lab.engine === 'SQLite'
  return <div className={'tl-demo ' + (sql ? 'tl-sql ' : 'tl-pandas ') + (live ? 'tl-live' : 'tl-preview')}>
    {live ? <Practice key={kind} lab={lab}/> : <div className="tl-snapshot">
      <div><b>{sql ? 'SQL' : 'pd'}</b><code>{lab.operation.split('.').at(-1)}</code></div>
      <DataTable rows={lab.results[0]} label="결과 미리보기" compact/>
    </div>}
  </div>
}
