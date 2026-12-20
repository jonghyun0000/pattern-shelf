import React, {useState} from 'react'
import {
  ArrowRight, Barcode, Box, Boxes, Check, ClipboardList, Globe, Image, Link2, Mail, Megaphone,
  MousePointer2, Package, Play, RotateCcw, Search, ShoppingBag, ShoppingCart, Tag, Ticket, Truck,
  UserRound, Users, Warehouse,
} from 'lucide-react'
import { commerceTerms } from './commerce-terms.js'
import './commerce-examples.css'

const terms = new Map(commerceTerms.map(t => [t.id, t]))
const number = new Intl.NumberFormat('ko-KR', {maximumFractionDigits: 2})
const fmt = n => number.format(n)

function Metric({term, live}) {
  const [a, initial, b, base, multiplier, unit, short] = term.input
  const [amount, setAmount] = useState(initial)
  const cumulative = multiplier === 'sell'
  const denominator = cumulative ? (amount + base) : base
  const multiple = cumulative ? 100 : multiplier
  const value = amount * multiple / denominator
  const maximum = unit === '%' && multiple === 100 && !cumulative && short !== 'ROAS' ? base : initial * 2
  const percent = unit === '%' && short !== 'ROAS'
  const fraction = percent ? value / 100 : amount / maximum
  const calculation = fmt(amount) + ' ÷ ' + (cumulative ? '(' + fmt(amount) + ' + ' + fmt(base) + ')' : fmt(base))
  return <>
    <div className="cm-metric">
      <svg viewBox="0 0 84 84" aria-hidden="true">
        {percent ? <>
          <circle cx="42" cy="42" r="34" fill="none" stroke="var(--cm-tint)" strokeWidth="10"/>
          <circle cx="42" cy="42" r="34" fill="none" stroke="var(--cm-ink)" strokeWidth="10"
            pathLength="100" strokeDasharray={fraction*100 + ' 100'} transform="rotate(-90 42 42)"/>
          <text x="42" y="48" textAnchor="middle" fill="var(--cm-ink)" fontSize="15" fontWeight="700">%</text>
        </> : <>
          <rect x="4" y="9" width="76" height="66" rx="8" fill="var(--cm-tint)"/>
          <rect x="12" y="17" width="60" height="20" rx="3" fill="#fff"/>
          <rect x="12" y="17" width={60*fraction} height="20" rx="3" fill="var(--cm-ink)"/>
          <text x="42" y="60" textAnchor="middle" fill="var(--cm-ink)" fontSize="15" fontWeight="700">+ − × ÷</text>
        </>}
      </svg>
      <div><b>{short}</b>
        <output>{fmt(value)}{unit}</output>
        {!live && <small>{fmt(amount)} ÷ {fmt(denominator)}{multiple !== 1 && ' × ' + fmt(multiple)}</small>}
      </div>
    </div>
    {live && <>
      <div className="cm-math">{calculation}{multiple !== 1 && ' × ' + fmt(multiple)} = {fmt(value)}{unit}</div>
      <label className="cm-slider">{a} · {fmt(amount)}
        <input type="range" min="0" max={maximum} step="1" value={amount} onChange={e => setAmount(Number(e.target.value))}/>
      </label>
      <div className="cm-actions"><span>{b} · {fmt(base)} 고정</span>
        <button type="button" onClick={() => setAmount(initial)}>초기화</button>
      </div>
    </>}
  </>
}

const labels = {
  order: [ClipboardList, '주문'], inventory: [Warehouse, '재고'], shipping: [Truck, '배송'],
  return: [RotateCcw, '반품'], bundle: [Boxes, '판매 구성'],
}

function Scene({term}) {
  const {scene, input, output} = term
  if (scene === 'video') return <div className="cm-film">
    <div><Play fill="currentColor" /><b>{input}</b></div>
    <span><i/>{output}</span>
  </div>
  if (['asset', 'search', 'seo'].includes(scene)) {
    const Icon = scene === 'asset' ? Megaphone : scene === 'seo' ? Globe : Search
    return <div className="cm-search">
      <div><Icon/>{input}</div>
      <strong>{output}</strong>
      <span/><span/>
    </div>
  }
  if (scene === 'audience') return <div className="cm-people">
    <div><Users/><i/><UserRound/><i/><Users/></div>
    <span>{input}</span><strong>{output}</strong>
  </div>
  if (scene === 'mail') return <div className="cm-mail">
    <div><Mail/><b>{input}</b></div>
    <span>{output}</span>
  </div>
  if (scene === 'discount') return <div className="cm-coupon">
    <div><Ticket/><span>{input}</span></div><b>{output}</b>
  </div>
  if (['link', 'event', 'shopping'].includes(scene)) {
    const Icon = scene === 'link' ? Link2 : scene === 'shopping' ? ShoppingCart : MousePointer2
    return <div className="cm-event">
      <div><Icon/>{input}</div>
      <code>{scene === 'link' && (input.startsWith('utm_') || input === 'gclid') ? '= ' : ''}{output}</code>
    </div>
  }
  if (['product', 'feed'].includes(scene)) {
    const Icon = scene === 'product' ? ShoppingBag : Image
    return <div className="cm-product">
      <Icon/><div><small>{input}</small><b>{output}</b><Barcode/></div>
    </div>
  }
  const [Icon, label] = labels[scene]
  const Item = scene === 'order' ? Check : scene === 'inventory' ? Box : scene === 'bundle' ? Tag : Package
  return <div className="cm-flow">
    <small>{label} 예시</small>
    <div><Icon/><ArrowRight/><Item/></div>
    <div><span>{input}</span><span>{output}</span></div>
  </div>
}

function quizFor(term, last) {
  const group = commerceTerms.filter(t => t.group === term.group)
  const pool = group.filter(t => t !== last && t !== term)
  const target = pool[Math.floor(Math.random() * pool.length)]
  const options = group.filter(t => t !== target)
  const pick = () => options.splice(Math.floor(Math.random()*options.length), 1)[0]
  const answers = [pick(),pick()]
  answers.splice(Math.floor(Math.random()*3),0,target)
  return {target, answers}
}

function Practice({term}) {
  const [quiz,setQuiz] = useState(null)
  const [choice,setChoice] = useState(null)
  function start() {
    setQuiz(quizFor(term, quiz?.target))
    setChoice(null)
  }
  if (!quiz) return <>
    <Scene term={term}/>
    <div className="cm-actions"><span>{term.group} · 사례</span><button type="button" onClick={start}>같은 분야 퀴즈</button></div>
  </>
  return <>
    <small>{term.group} · 다음 설명에 맞는 용어를 골라보세요.</small>
    <strong>{quiz.target.description}</strong>
    <div className="cm-choices">{quiz.answers.map(item => <button key={item.id} type="button"
      className={choice && item === quiz.target ? 'cm-correct' : choice === item ? 'cm-wrong' : ''}
      disabled={Boolean(choice)} onClick={() => setChoice(item)}>{item.name}</button>)}</div>
    <div aria-live="polite">{choice && <>
      <div className="cm-result">{choice === quiz.target ? '정답이에요!' : '정답 · ' + quiz.target.name}</div>
      <Scene term={quiz.target}/>
    </>}</div>
    <div className="cm-actions"><button type="button" onClick={() => setQuiz(null)}>원래 사례 보기</button>
      <button type="button" onClick={start}>다음 문제</button></div>
  </>
}

export default function CommerceExamples({kind, live}) {
  const term = terms.get(kind)
  const color = term.category === '이커머스' ? 'shop' : 'market'
  return <div className={'cm-stage cm-' + color + (live ? ' cm-live' : '')}>
    <div className="cm-content">
      {term.scene === 'metric' ? <Metric key={kind} term={term} live={live}/> :
        live ? <Practice key={kind} term={term}/> : <Scene term={term}/>}
    </div>
  </div>
}
