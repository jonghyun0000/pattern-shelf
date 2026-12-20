import React, {useState} from 'react'
import {paletteTerms} from './palette-terms.js'
import './deck-samples.css'

const palettes = new Map(paletteTerms.map(term => [term.id, term]))

function ColorChart({colors, group, grid}) {
  const n = colors.length
  if (grid) return <g>{Array.from({length: 4*n}, (_, i) =>
    <rect key={i} width={265/n} height="21" rx="3" x={12 + (i%n)*276/n} y={9 + Math.floor(i/n)*24}
      fill={colors[(i + Math.floor(i/n)*2 + (i%3 === 0 ? 3 : 0))%n]} />)}</g>
  if (group === '순환 팔레트') {
    const step = 2*Math.PI*43/n
    return colors.map((color,i) => <circle key={i} cx="150" cy="57" r="43" fill="none" strokeWidth="23"
      strokeDasharray={step-1 + ' 300'} transform={'rotate(' + (i*360/n-90) + ' 150 57)'} stroke={color} />)
  }
  const diverge = group === '발산 팔레트'
  const baseline = diverge ? 57 : 107
  return <>
    {colors.map((color,i) => {
      const value = diverge ? (i-3)*15 : group === '범주 팔레트' ? [62,95,43,80,65,36][i] : 17+i*13
      return <rect key={i} x={18+i*270/n} y={value > 0 ? baseline-value : baseline} width={270/n-6} rx="3"
        height={Math.max(Math.abs(value),3)} fill={color} stroke="#16303e22" strokeWidth="0.7" />
    })}
    <path d={'M12 '+baseline+'h276'} stroke="#657271" strokeWidth="1.2"/>
  </>
}

export default function PaletteExamples({kind, live}) {
  const {library, group, colors:original, scheme} = palettes.get(kind)
  const [reverse, setReverse] = useState(false)
  const [grid, setGrid] = useState(false)
  const [message, setMessage] = useState('')
  const colors = reverse ? [...original].reverse() : original
  const preview = <svg viewBox="0 0 300 154" className="palette-plot" role="img" aria-label={scheme + ' ' + group + ' 적용 예시'}>
    <ColorChart colors={colors} group={group} grid={grid}/>
    {colors.map((c,i) => <rect key={c} x={15+i*270/colors.length} y="122" width={270/colors.length+.2} height="23" fill={c}/>)}
  </svg>
  if (!live) return <div className="palette-thumb">{preview}</div>
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text)
      setMessage((text.includes(',') ? '전체 색상' : text) + ' 복사 완료')
    } catch {
      setMessage('복사할 코드 · ' + text)
    }
  }
  return <div className="deck-sample">
    <div className="ds-controls">
      <button aria-pressed={!grid} onClick={() => setGrid(false)}>차트</button>
      <button aria-pressed={grid} onClick={() => setGrid(true)}>격자</button>
      <button aria-pressed={reverse} onClick={() => setReverse(!reverse)}>순서 뒤집기</button>
    </div>
    {preview}
    <div className="palette-values">{colors.map(c => <button key={c} title={c + ' 복사'} onClick={() => copy(c)}><i style={{background:c}} />{c}</button>)}</div>
    <div className="ds-controls"><button onClick={() => copy(colors.join(', '))}>전체 HEX 복사</button>
      <small role="status">{message || '색을 누르면 코드가 복사됩니다'}</small>
    </div>
    <small>{group} · {colors.length}색 발췌 · <a href={'/licenses/'+library+'.txt'} target="_blank" rel="noreferrer">{library} 이용 조건 ↗</a></small>
  </div>
}
