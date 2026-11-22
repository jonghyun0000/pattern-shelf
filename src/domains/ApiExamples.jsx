import React, { useState } from 'react'
import {
  ArrowLeftRight, ArrowRight, BookOpen, Braces, Check, CircleAlert,
  Database, FileText, Globe2, HardDrive, KeyRound, Network, Server, Users
} from 'lucide-react'
import './api-examples.css'

function Choices({ options, selected, setSelected, label }) {
  return <div className="apix-actions" role="group" aria-label={label}>
    {options.map(([value, title]) => <button type="button" key={value}
      aria-pressed={selected === value} onClick={() => setSelected(value)}>{title}</button>)}
  </div>
}

function TerminalBar({ children }) {
  return <div className="apix-terminalbar"><span aria-hidden="true"><i/><i/><i/></span><b>{children}</b></div>
}

const routes = {
  terms: { path: '/terms', names: ['모달', '토글'], label: '용어', icon: BookOpen },
  authors: { path: '/authors', names: ['민서', '지우'], label: '작성자', icon: Users },
}

function Endpoint({ live }) {
  const [route, setRoute] = useState('terms')
  const { path, names, label, icon: Icon } = routes[route]
  return <>
    <div className="apix-panel apix-endpoint">
      <div className="apix-address"><Globe2/><code>GET {path}</code></div>
      <div className="apix-route"><span><Network/>클라이언트</span><i/><span><Server/>API 서버</span></div>
      <div className="apix-payload" aria-live={live ? 'polite' : undefined}><Icon/><strong>{label} 목록</strong>{names.join(' · ')}</div>
    </div>
    {live && <Choices options={[['terms', '/terms 조회'], ['authors', '/authors 조회']]} selected={route} setSelected={setRoute} label="조회할 주소"/>}
  </>
}

function Method({ live }) {
  const [state, setState] = useState({ count: 2, method: 'GET' })
  function request(method) {
    setState(s => ({ count: s.count + (method === 'POST' ? 1 : 0), method }))
  }
  const added = state.method === 'POST'
  return <>
    <div className="apix-panel apix-method">
      <TerminalBar>/notes</TerminalBar>
      <div className="apix-method-body"><span className={'apix-verb ' + (added ? 'apix-warm' : '')}>{state.method}</span><ArrowRight/><strong><FileText/>{state.count}개</strong></div>
      <div className="apix-result" aria-live={live ? 'polite' : undefined}>{added ? '201 Created · 메모를 추가했어요' : '200 OK · 메모 목록을 조회했어요'}</div>
    </div>
    {live && <div className="apix-actions"><button type="button" onClick={() => request('GET')}>GET 조회</button><button type="button" onClick={() => request('POST')}>POST 추가</button></div>}
  </>
}

const outcomes = [
  { code: 200, text: 'OK', note: '용어를 불러왔어요', scenario: '정상 조회' },
  { code: 404, text: 'Not Found', note: '용어를 찾을 수 없어요', scenario: '없는 용어' },
  { code: 503, text: 'Service Unavailable', note: '잠시 후 다시 시도해요', scenario: '서버 점검' },
]

function Status({ live }) {
  const [code, setCode] = useState(200)
  const outcome = outcomes.find(item => item.code === code)
  const Icon = code === 200 ? Check : CircleAlert
  return <>
    <div className={'apix-panel apix-status apix-status-' + code} aria-live={live ? 'polite' : undefined}>
      <span className="apix-code"><Icon/><b>{code}</b></span>
      <strong>{outcome.text}</strong><span>{outcome.note}</span>
      {!live && <div className="apix-other-status"><b>404</b><b>503</b></div>}
    </div>
    {live && <Choices options={outcomes.map(item => [item.code, item.scenario])} selected={code} setSelected={setCode} label="응답 상황"/>}
  </>
}

function Json({ live }) {
  const [name, setName] = useState('모달')
  const [saved, setSaved] = useState(true)
  return <>
    <div className="apix-panel apix-json">
      <div className="apix-json-header"><Braces/>term.json</div>
      <pre aria-live={live ? 'polite' : undefined}>{'{\n  '}<span>"name"</span>{': '}{JSON.stringify(name)}{',\n  '}<span>"saved"</span>{': '}<em>{String(saved)}</em>{'\n}'}</pre>
    </div>
    {live && <div className="apix-form"><label>이름<input value={name} maxLength={24} onChange={e => setName(e.target.value)}/></label><label className="apix-check"><input type="checkbox" checked={saved} onChange={e => setSaved(e.target.checked)}/> 북마크</label></div>}
  </>
}

const topicItems = [{ name: '모달', topic: 'ui' }, { name: '토글', topic: 'ui' }, { name: '캐시', topic: 'data' }]
const topics = [['', '전체'], ['ui', 'UI'], ['data', '데이터']]

function Params({ live }) {
  const [topic, setTopic] = useState('ui')
  const query = topic ? '?' + new URLSearchParams({ topic }).toString() : ''
  const items = topicItems.filter(item => !topic || item.topic === topic)
  return <>
    <div className="apix-panel apix-params">
      <div className="apix-address"><Globe2/><code>/terms<mark>{query}</mark></code></div>
      <div className="apix-param-content" aria-live={live ? 'polite' : undefined}>
        <span>검색 결과 <b>{items.length}개</b></span>
        <div>{items.map(item => <strong key={item.name}>{item.name}</strong>)}</div>
      </div>
    </div>
    {live && <Choices options={topics} selected={topic} setSelected={setTopic} label="분야 필터"/>}
  </>
}

function Cache({ live }) {
  const [state, setState] = useState({ now: 0, storedAt: null, hits: 0, requests: 0, result: '조회 대기' })
  const fresh = state.storedAt !== null && state.now - state.storedAt < 60
  function read() {
    setState(s => {
      const hit = s.storedAt !== null && s.now - s.storedAt < 60
      return hit ? { ...s, hits: s.hits + 1, result: '캐시에서 응답' }
        : { ...s, requests: s.requests + 1, storedAt: s.now, result: '서버에서 응답' }
    })
  }
  return <>
    <div className="apix-panel apix-cache">
      <div className="apix-cache-header"><HardDrive/><code>max-age=60</code></div>
      <div className="apix-meter-row"><strong>{!live ? '캐시 유효' : state.storedAt === null ? '캐시 비어 있음' : fresh ? '캐시 유효' : '캐시 만료'}</strong><b>{live ? state.now : 20}초</b></div>
      <div className="apix-meter"><span style={{ width: (!live ? 67 : fresh ? (1 - (state.now - state.storedAt) / 60) * 100 : 0) + '%' }}/></div>
      {live && <div className="apix-result" role="status">{state.result} · 서버 {state.requests}회 · 캐시 {state.hits}회</div>}
    </div>
    {live && <div className="apix-actions"><button type="button" onClick={read}>목록 조회</button><button type="button" onClick={() => setState(s => ({ ...s, now: s.now + 30, result: '시간 경과' }))}>30초 경과</button></div>}
  </>
}

function PrimaryKey({ live }) {
  const [ids, setIds] = useState([101, 102])
  const [draft, setDraft] = useState('102')
  const [feedback, setFeedback] = useState('')
  function insert(e) {
    e.preventDefault()
    const raw = draft.trim()
    const id = Number(raw)
    if (!/^\d{1,6}$/.test(raw)) { setFeedback('ID는 1~6자리 숫자로 입력해 주세요.'); return }
    if (ids.includes(id)) { setFeedback('ID ' + id + ' 중복 · 행을 추가할 수 없어요.'); return }
    setIds([...ids, id]); setFeedback('ID ' + id + ' 추가 · 총 ' + (ids.length + 1) + '행')
  }
  return <>
    <div className="apix-panel apix-key">
      <div className="apix-table-header"><KeyRound/><strong>id</strong><span>용어명</span></div>
      {(live ? ids.slice(-3) : ids).map(id => <div className="apix-table-row" key={id}><code>{id}</code><span>{id === 101 ? '모달' : id === 102 ? '토글' : '새 용어'}</span></div>)}
    </div>
    {live && <form className="apix-form apix-key-form" onSubmit={insert}>
      <label>추가할 ID<input inputMode="numeric" maxLength={6} value={draft} onChange={e => setDraft(e.target.value)}/></label>
      <button type="submit">행 추가</button><p className="apix-feedback" role="status">{feedback || '같은 ID와 새 ID를 각각 추가해 보세요.'}</p>
    </form>}
  </>
}

const joinTerms = [{ name: '모달', authorId: 1 }, { name: '토글', authorId: null }]
const authors = [{ id: 1, name: '민서' }]

function Join({ live }) {
  const [mode, setMode] = useState('INNER')
  const rows = joinTerms.map(term => ({ ...term, author: authors.find(author => author.id === term.authorId) }))
    .filter(row => mode === 'LEFT' || row.author)
  return <>
    <div className="apix-panel apix-join">
      <div className="apix-relations"><span><Database/>terms</span><ArrowLeftRight/><span><Database/>authors</span></div>
      {live && <small className="apix-join-input">용어 2개 중 ‘모달’에만 작성자가 있어요.</small>}
      <div className="apix-join-divider"><code>{mode} JOIN</code></div>
      <div aria-live={live ? 'polite' : undefined}>{rows.map(row => <div key={row.name} className="apix-table-row"><span>{row.name}</span><span>{row.author?.name ?? 'NULL'}</span></div>)}</div>
    </div>
    {live && <Choices options={[['INNER', 'INNER JOIN'], ['LEFT', 'LEFT JOIN']]} selected={mode} setSelected={setMode} label="조인 방식"/>}
  </>
}

const examples = {
  'api-endpoint': Endpoint, 'api-method': Method, 'api-status': Status, 'api-json': Json,
  'api-params': Params, 'api-cache': Cache, 'db-primary-key': PrimaryKey, 'db-join': Join,
}

export default function ApiExamples({ kind, live = false }) {
  const Example = examples[kind]
  if (!Example) return null
  return <div className={'apix-stage apix-' + kind + (live ? ' apix-live' : ' apix-thumb')} aria-hidden={live ? undefined : true}>
    <div className="apix-canvas"><Example key={kind} live={live}/></div>
  </div>
}
