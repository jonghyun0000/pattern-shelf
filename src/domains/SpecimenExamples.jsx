import React, {useState} from 'react'
import {specimenTerms} from './specimen-terms.js'
import './deck-samples.css'

const samples = new Map(specimenTerms.map(term => [term.id, term]))

export default function SpecimenExamples({kind, live}) {
  const font = samples.get(kind)
  const alternatives = specimenTerms.filter(t => t.korean === font.korean && t.id !== kind)
  const reference = 'specimen-' + (font.korean ? 'noto-sans-kr' : 'inter')
  const [compare, setCompare] = useState(reference === kind ? alternatives[0].id : reference)
  const [number, setNumber] = useState(false)
  const text = number ? '2026' : font.korean ? '생각의 지도' : 'Studio'
  const proof = t => <img alt={t.en + ' · ' + text} src={'/type-samples/' + t.slug + '-' + Number(number) + '.svg'} />
  if (!live) return <div className="font-proof">{proof(font)}</div>
  return <div className="deck-sample">
    <div className="ds-controls">{['제목', '숫자'].map((x,i) => <button key={x} aria-pressed={number === Boolean(i)} onClick={() => setNumber(Boolean(i))}>{x}</button>)}</div>
    <div className="font-compare">
      {[font, samples.get(compare)].map(t => <div key={t.id}><div className="font-proof">{proof(t)}</div>
        <strong>{t.en} · {t.weight}</strong></div>)}
    </div>
    <label className="font-reference">비교 서체<select value={compare} onChange={e => setCompare(e.target.value)}>
      {alternatives.map(t => <option key={t.id} value={t.id}>{t.name} · {t.en}</option>)}
    </select></label>
    <small>{font.designer} · {font.en} 굵기 {font.weights.join(' / ')}</small>
  </div>
}
