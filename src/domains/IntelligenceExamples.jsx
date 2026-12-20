import React, {useState} from 'react'
import { ArrowRight, BrainCircuit } from 'lucide-react'
import {intelligenceTerms} from './intelligence-terms.js'
import './workbench.css'

const terms = new Map(intelligenceTerms.map(t => [t.kind,t]))
const scores = ['accuracy','precision','recall','f1','confusion-matrix'].map(slug => 'intelligence-' + slug)

function Metrics() {
  const [tp,setTP] = useState(15)
  const [fp,setFP] = useState(5)
  const percent = x => (100*x).toFixed(1) + '%'
  return <div className="metric-model">
    <small>전체 100건 · 실제 양성 30건 · 음성 70건</small>
    <label>실제 양성 중 감지 <input type="range" value={tp} min="1" max="30" onChange={e=>setTP(+e.target.value)}/>{tp}</label>
    <label>실제 음성 중 오탐 <input type="range" value={fp} min="0" max="70" onChange={e=>setFP(+e.target.value)}/>{fp}</label>
    <table><thead><tr><th>혼동 행렬</th><th>양성 판정</th><th>음성 판정</th></tr></thead>
      <tbody><tr><th>실제 양성</th><td>{tp}</td><td>{30-tp}</td></tr><tr><th>실제 음성</th><td>{fp}</td><td>{70-fp}</td></tr></tbody></table>
    <div aria-live="polite">
      <span>정밀도 {tp} / {tp+fp}<b>{percent(tp/(tp+fp))}</b></span>
      <span>재현율 {tp} / 30<b>{percent(tp/30)}</b></span>
      <span>정확도<b>{percent((tp+70-fp)/100)}</b></span>
      <span>F1 점수<b>{(2*tp/(tp+fp+30)).toFixed(3)}</b></span>
    </div>
  </div>
}
function Example({item}) {
  return <div className="ai-flow"><span>{item.start}</span><ArrowRight size={18}/><strong>{item.end}</strong></div>
}

export default function IntelligenceExamples({kind,live}) {
  const item = terms.get(kind)
  const alternatives = intelligenceTerms.filter(x=>x.group===item.group && x!==item)
  const [other,setOther] = useState(alternatives[0])
  const [show,setShow] = useState(false)
  if (!live) return <div className="ai-thumb"><small><BrainCircuit size={15}/>{item.group}</small><Example item={item}/></div>
  return <div className="shelf-lab ai-lab">
    <strong>{item.name} · 예시</strong><Example item={item}/>
    {scores.includes(kind) ? <Metrics/> : <>
      <div className="shelf-actions"><button onClick={()=>setShow(!show)} aria-expanded={show}>{show ? '비교 닫기' : '비슷한 개념과 비교'}</button></div>
      {show && <><select aria-label="비교할 AI 개념" value={other.id} onChange={e=>setOther(terms.get(e.target.value))}>
        {alternatives.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
      </select>
      <Example item={other}/><span>{other.description}</span></>}
    </>}
  </div>
}
