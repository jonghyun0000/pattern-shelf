import React, { createContext, useContext, useEffect, useState } from 'react'
import { ArrowDown, ArrowDownUp, ArrowRight, BookOpen, Check, Flag, Heart, Layers, LayoutGrid, Menu, Minus, Package, Pause, Play, Plus, RotateCcw, Save, ShoppingBag, Timer } from 'lucide-react'
import './react-examples.css'

function DemoButton({ children, live, ...props }) {
  if (!live) return <span className="rx-button">{children}</span>
  return <button type="button" className="rx-button" {...props}>{children}</button>
}

const books = ['나의 정원', '여행 기록', '오늘의 색']
function BookTile({ title, index }) {
  return <div className={'rx-book rx-cover-' + index}><span><BookOpen /></span><strong>{title}</strong></div>
}
function ComponentDemo({ live }) {
  const [count, setCount] = useState(2)
  return <><code className="rx-code">&lt;BookCard /&gt;</code>
    <div className="rx-books">{books.slice(0, count).map((title, i) => <BookTile title={title} index={i} key={title} />)}</div>
    {live && <DemoButton live onClick={() => setCount(count === 3 ? 2 : 3)}>{count === 3 ? <Minus /> : <Plus />}{count === 3 ? '마지막 카드 빼기' : '같은 카드 하나 추가'}</DemoButton>}
  </>
}

const priorities = ['보통', '높음']
function PriorityBadge({ priority }) {
  return <span className={'rx-priority' + (priority === '높음' ? ' rx-high' : '')}><Flag />{priority}</span>
}
function PropsDemo({ live }) {
  const [priority, setPriority] = useState('보통')
  return <><div className="rx-prop-line"><code>priority</code><span className="rx-prop-value">"{priority}"</span></div>
    <ArrowDown className="rx-connector" />
    <div className="rx-ticket"><span>디자인 검토</span><PriorityBadge priority={priority} /></div>
    {live && <div className="rx-actions">{priorities.map(item => <DemoButton live key={item} aria-pressed={priority === item} onClick={() => setPriority(item)}>{item} 전달</DemoButton>)}</div>}
  </>
}

function StateDemo({ live }) {
  const [likes, setLikes] = useState(live ? 0 : 12)
  return <div className="rx-counter"><div className="rx-heart"><Heart fill="currentColor" /></div><div><small>좋아요 수</small><strong aria-live={live ? 'polite' : undefined}>{likes}</strong></div>
    {live && <div className="rx-actions"><DemoButton live onClick={() => setLikes(n => n + 1)}><Plus />좋아요</DemoButton><DemoButton live onClick={() => setLikes(0)}><RotateCcw />초기화</DemoButton></div>}
  </div>
}

function EventDemo({ live }) {
  const [calls, setCalls] = useState(live ? 0 : 1)
  return <><div className="rx-event-route"><DemoButton live={live} onClick={() => setCalls(n => n + 1)}><Save />저장</DemoButton><ArrowRight /><code>onClick</code></div>
    <div className="rx-console"><span><i /><i /><i /></span><code aria-live={live ? 'polite' : undefined}>{calls ? 'handleSave() × ' + calls : '클릭 대기 중'}</code></div>
  </>
}

function ConditionalDemo({ live }) {
  const [stock, setStock] = useState(true)
  const [added, setAdded] = useState(false)
  return <><div className="rx-product"><span className="rx-package"><Package /></span><div><strong>포켓 노트</strong><small>{stock ? '재고 있음' : '재입고 준비 중'}</small></div>
    {stock ? <DemoButton live={live} onClick={() => setAdded(!added)}>{added ? <Check /> : <ShoppingBag />}{added ? '담음' : '담기'}</DemoButton> : <b className="rx-sold">품절</b>}</div>
    <code className="rx-code">inStock = {String(stock)}</code>
    {live && <DemoButton live onClick={() => { setStock(!stock); setAdded(false) }}>{stock ? '품절로 바꾸기' : '재고 채우기'}</DemoButton>}
  </>
}

const tasks = [{id:'A7',title:'표지 고르기'}, {id:'B2',title:'제목 정하기'}]
function KeyRow({ task, live }) {
  const [checked, setChecked] = useState(task.id === 'A7')
  const label = <><span aria-hidden="true" className={'rx-check' + (checked ? ' rx-checked' : '')}>{checked && <Check />}</span><strong>{task.title}</strong><code>{task.id}</code></>
  if (!live) return <div className="rx-task">{label}</div>
  return <button className="rx-task" type="button" aria-pressed={checked} aria-label={task.title + ' 완료'} onClick={() => setChecked(!checked)}>{label}</button>
}
function KeyDemo({ live }) {
  const [reversed, setReversed] = useState(false)
  const order = reversed ? [...tasks].reverse() : tasks
  return <><div className="rx-tasks">{order.map(task => <KeyRow key={task.id} task={task} live={live} />)}</div>
    {live && <DemoButton live onClick={() => setReversed(!reversed)}><ArrowDownUp />순서 뒤집기</DemoButton>}
  </>
}

function EffectDemo({ live }) {
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(live ? 0 : 8)
  useEffect(() => {
    if (!running) return
    const interval = window.setInterval(() => setSeconds(n => n + 1), 1000)
    return () => window.clearInterval(interval)
  }, [running])
  const time = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0')
  return <><div className="rx-clock"><Timer /><strong>{time}</strong><i className={running || !live ? 'rx-clock-on' : ''} /></div>
    {live ? <><DemoButton live onClick={() => setRunning(!running)}>{running ? <Pause /> : <Play />}{running ? '타이머 일시 정지' : '타이머 시작'}</DemoButton>
    <small className="rx-timer-label" role="status">{running ? '브라우저 타이머 연결됨' : '브라우저 타이머 꺼짐'}</small></> : <code className="rx-code">setInterval()</code>}
  </>
}

const themes = { forest: '숲', violet: '보라' }
const ThemeContext = createContext('forest')
function ThemedTile({ name, Icon }) {
  const theme = useContext(ThemeContext)
  return <div className={'rx-theme-tile rx-theme-' + theme}><Icon /><strong>{name}</strong><small>{themes[theme]}</small></div>
}
function ContextDemo({ live }) {
  const [theme, setTheme] = useState('forest')
  return <ThemeContext.Provider value={theme}><div className="rx-provider"><Layers />ThemeContext</div>
    <div className="rx-tree"><ThemedTile name="메뉴" Icon={Menu} /><ThemedTile name="카드" Icon={LayoutGrid} /></div>
    {live && <DemoButton live onClick={() => setTheme(theme === 'forest' ? 'violet' : 'forest')}>{theme === 'forest' ? '보라' : '숲'} 테마 적용</DemoButton>}
  </ThemeContext.Provider>
}

const demos = {
  'react-component': ComponentDemo, 'react-props': PropsDemo, 'react-state': StateDemo, 'react-event': EventDemo,
  'react-conditional': ConditionalDemo, 'react-key': KeyDemo, 'react-effect': EffectDemo, 'react-context': ContextDemo,
}

export default function ReactExamples({ kind, live = false }) {
  const Demo = demos[kind]
  if (!Demo) return null
  return <div className={'rx-stage rx-' + kind.slice(6) + (live ? ' rx-live' : '')} aria-hidden={live ? undefined : true}>
    <div className="rx-sample"><Demo key={kind} live={live} /></div>
  </div>
}
