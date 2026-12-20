import React, {useState} from 'react'
import {shortcutTerms} from './shortcut-terms.js'
import './deck-samples.css'

const shortcuts = new Map(shortcutTerms.map(term => [term.id, term]))

function Keycaps({combo}) {
  return <div className="deck-keys" aria-label={combo}>
    {combo.split(/(\+|, )/).filter(Boolean).map((key,i) => key === ', ' || key === '+'
      ? <span key={i}>{key === '+' ? '+' : '›'}</span>
      : <kbd key={i}>{key}</kbd>)}
  </div>
}

function shuffle(items) {
  const list = [...items]
  for (let i=list.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1))
    ;[list[i],list[j]] = [list[j],list[i]]
  }
  return list
}

function round(entry, previous) {
  const pool = shuffle(shortcutTerms.filter(item => item.group === entry.group))
  const target = previous ? pool.find(t => t.id !== previous.id) : entry
  const others = [...new Set(pool.map(t => t.combo))].filter(combo => combo !== target.combo)
  return {target, choices:shuffle([target.combo, ...others.slice(0,2)])}
}

export default function ShortcutExamples({kind, live}) {
  const entry = shortcuts.get(kind)
  const [game, setGame] = useState(null)
  const [guess, setGuess] = useState('')
  const target = game?.target || entry
  function start(previous) {
    setGuess('')
    setGame(round(entry, previous))
  }
  if (!live) return <div className="deck-keyboard">
    <small>PowerPoint · {entry.mode}</small>
    <Keycaps combo={entry.combo}/>
  </div>
  return <div className="deck-sample">
    <small>Windows용 PowerPoint · {target.mode} 모드</small>
    {game ? <>
      <strong>{target.name}는 무엇일까요?</strong>
      <div className="quiz-choices">{game.choices.map(combo => <button key={combo} disabled={!!guess}
        aria-pressed={guess === combo} onClick={() => setGuess(combo)}
        className={guess && combo === target.combo ? 'right' : guess === combo ? 'wrong' : ''}>{combo}</button>)}</div>
      <span role="status">{guess ? (guess === target.combo ? '정답입니다! ' : '정답은 ' + target.combo + '입니다. ') + target.description : '세 가지 중 하나를 골라 보세요.'}</span>
      <div className="ds-controls">
        <button onClick={() => setGame(null)}>원래 단축키</button>
        <button onClick={() => start(target)}>다음 문제</button>
      </div>
    </> : <>
      <Keycaps combo={entry.combo}/>
      <small>+ 기호는 동시에 누르기{entry.combo.includes(', ') && ' · › 기호는 순서대로 누르기'}</small>
      <div className="ds-controls"><button onClick={() => start()}>단축키 퀴즈</button></div>
    </>}
  </div>
}
