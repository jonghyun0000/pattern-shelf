import React, { useState } from 'react'
import {
  ArrowRight, Boxes, Braces, CheckCheck, Clock3, FileUp, Globe2, Layers,
  ListOrdered, Network, Package, Radio, Repeat2, ShieldCheck, Timer, Waypoints,
} from 'lucide-react'
import './integration-examples.css'

function Sample({ live, icon: Icon, title, tag, children, result, actions }) {
  return <div className={'intg-stage' + (live ? ' intg-live' : ' intg-thumb')} aria-hidden={live ? undefined : true}>
    <div className="intg-wrap">
      <div className="intg-sheet">
        <div className="intg-head"><Icon aria-hidden="true"/><b>{title}</b><code>{tag}</code></div>
        <div className="intg-content" aria-live={live ? 'polite' : undefined}>
          {children}
          <div className="intg-result">{result}</div>
        </div>
      </div>
      {live && <div className="intg-actions">{actions}</div>}
    </div>
  </div>
}

function Payload({ children }) {
  return <pre className="intg-code">{children}</pre>
}

function Path({ nodes, active }) {
  return <div className="intg-path">{nodes.map((node, i) => <React.Fragment key={node}>
    {i > 0 && <ArrowRight aria-hidden="true"/>}<span className={active === i ? 'intg-current' : ''}>{node}</span>
  </React.Fragment>)}</div>
}

function Choices({ values, selected, onChange, label }) {
  return <div role="group" aria-label={label} className="intg-choices">{values.map(value =>
    <button type="button" key={value} aria-pressed={selected === value} onClick={() => onChange(value)}>{value}</button>
  )}</div>
}

function Action({ children, onClick, disabled }) {
  return <button type="button" disabled={disabled} onClick={onClick}>{children}</button>
}

function Fetch({ live }) {
  const [field, setField] = useState('short_name')
  const [result, setResult] = useState(live ? '읽을 항목을 선택하세요' : '앱 이름 · 패턴서가')
  const [pending, setPending] = useState(false)
  async function readManifest(nextField) {
    setField(nextField)
    setPending(true)
    try {
      const response = await fetch('/site.webmanifest')
      if (!response.ok) throw new Error()
      const data = await response.json()
      setResult(nextField === 'short_name' ? '앱 이름 · ' + data.short_name : '앱 아이콘 · ' + data.icons.length + '개')
    } catch {
      setResult('앱 정보를 읽지 못했어요. 연결을 확인하고 다시 조회해 주세요.')
    } finally {
      setPending(false)
    }
  }
  return <Sample live={live} icon={Globe2} title="앱 정보 조회" tag="GET"
    result={pending ? '응답을 읽는 중…' : result}
    actions={<><Action disabled={pending} onClick={() => readManifest('short_name')}>앱 이름 조회</Action><Action disabled={pending} onClick={() => readManifest('icons')}>아이콘 수 조회</Action></>}>
    <Path nodes={['fetch()', 'json()', field]} active={2}/>
    {live && <p>이 사이트의 /site.webmanifest를 읽어요.</p>}
  </Sample>
}

function Sdk({ live }) {
  const [mode, setMode] = useState('저장소')
  const repo = mode === '저장소'
  return <Sample live={live} icon={Package} title="Octokit" tag="SDK"
    result={repo ? 'data.full_name → octocat/Hello-World' : 'data.login → octocat'}
    actions={<Choices values={['저장소', '사용자']} selected={mode} onChange={setMode} label="조회할 예시 객체"/>}>
    <Payload>{repo ? 'rest.repos.get(…)\nGET /repos/octocat/Hello-World' : 'rest.users.getByUsername(…)\nGET /users/octocat'}</Payload>
  </Sample>
}

const parcel = { status: '배송 중', eta: '금요일', route: 'R7' }

function Bff({ live }) {
  const [step, setStep] = useState(0)
  const values = ['GET /api/delivery/7', JSON.stringify(parcel), JSON.stringify({ status: parcel.status, eta: parcel.eta })]
  return <Sample live={live} icon={Network} title="배송 조회 경로" tag="BFF"
    result={['화면이 내 서버에 배송 정보를 요청', '내 서버가 배송사에서 원본 필드 3개 수신', '화면에 필요한 필드 2개 반환'][step]}
    actions={<Action onClick={() => setStep(s => (s + 1) % 3)}>{['배송사 응답 받기', '화면용 데이터 만들기', '다시 요청하기'][step]}</Action>}>
    <Path nodes={step === 0 ? ['화면', '내 서버'] : step === 1 ? ['배송사', '내 서버'] : ['내 서버', '화면']} active={1}/>
    {live && <Payload>{values[step]}</Payload>}
  </Sample>
}

function Body({ live }) {
  const [title, setTitle] = useState('회의록')
  const [shared, setShared] = useState(false)
  return <Sample live={live} icon={Braces} title="메모 등록" tag="POST"
    result="Content-Type: application/json" actions={<>
      <label>제목<input type="text" maxLength={32} value={title} onChange={e => setTitle(e.target.value)}/></label>
      <label><input type="checkbox" checked={shared} onChange={e => setShared(e.target.checked)}/>공개</label>
    </>}>
    <Payload>{JSON.stringify({ title, shared }, null, 2)}</Payload>
  </Sample>
}

function Version({ live }) {
  const [version, setVersion] = useState('v1')
  return <Sample live={live} icon={Layers} title="예시 도서 API" tag={version}
    result={version === 'v1' ? '기존 클라이언트가 title을 읽어요' : '새 클라이언트는 name을 읽어야 해요'}
    actions={<Choices values={['v1', 'v2']} selected={version} onChange={setVersion} label="요청 버전"/>}>
    <Payload>{'GET /' + version + '/books/7\n' + JSON.stringify(version === 'v1' ? { title: '봄의 기록' } : { name: '봄의 기록' })}</Payload>
  </Sample>
}

function Negotiation({ live }) {
  const [format, setFormat] = useState('JSON')
  const json = format === 'JSON'
  const mime = json ? 'application/json' : 'text/csv'
  return <Sample live={live} icon={Waypoints} title="시세표 형식" tag="Accept"
    result={'Content-Type: ' + mime}
    actions={<Choices values={['JSON', 'CSV']} selected={format} onChange={setFormat} label="요청할 형식"/>}>
    <Path nodes={['/prices', format]} active={1}/>
    <Payload>{json ? '{"item":"사과","price":900}' : 'item,price\n사과,900'}</Payload>
  </Sample>
}

const stockSamples = { 숫자: { count: 12 }, 문자열: { count: '12' }, 누락: {} }

function Schema({ live }) {
  const [sample, setSample] = useState('숫자')
  const payload = stockSamples[sample]
  const valid = Number.isInteger(payload.count) && payload.count >= 0
  return <Sample live={live} icon={ShieldCheck} title="재고 자료형 검사" tag={valid ? 'PASS' : 'FAIL'}
    result={valid ? '검사 통과 · 재고 12개' : '검사 실패 · count에 0 이상의 정수가 필요해요'}
    actions={<Choices values={Object.keys(stockSamples)} selected={sample} onChange={setSample} label="검사할 응답"/>}>
    <Payload>{JSON.stringify(payload) + '\ncount → 정수 ≥ 0'}</Payload>
  </Sample>
}

function Stale({ live }) {
  const [mode, setMode] = useState('최신 응답만')
  const [arrivals, setArrivals] = useState(live ? 0 : 2)
  const arrivalsText = ['‘서울’ 검색 직후 ‘부산’ 검색', '두 번째 요청 ‘부산’ 응답 도착', '첫 번째 요청 ‘서울’ 응답 뒤늦게 도착']
  const displayed = arrivals === 0 ? '…' : arrivals === 1 || mode === '최신 응답만' ? '부산' : '서울'
  return <Sample live={live} icon={Repeat2} title="현재 검색어 · 부산" tag="검색"
    result={'화면에 표시된 결과 · ' + displayed}
    actions={<>
      <Choices values={['최신 응답만', '도착하는 대로']} selected={mode} onChange={setMode} label="결과 반영 방식"/>
      <Action onClick={() => setArrivals(a => (a + 1) % 3)}>{arrivals === 2 ? '처음부터' : '다음 응답 도착'}</Action>
    </>}>
    <Path nodes={['검색', '부산 도착', '서울 도착']} active={arrivals}/>
    {live && <p>{arrivalsText[arrivals]}</p>}
  </Sample>
}

function Timeout({ live }) {
  const [time, setTime] = useState('2초 응답')
  const timedOut = time === '5초 응답'
  return <Sample live={live} icon={Timer} title="대기 한도 3초" tag="3 s"
    result={timedOut ? '3초 시점에 요청 중단 · TimeoutError' : '2초 만에 배송 상태 수신'}
    actions={<Choices values={['2초 응답', '5초 응답']} selected={time} onChange={setTime} label="서버 응답 지연"/>}>
    <div className="intg-meter" aria-hidden="true"><i style={{ width: timedOut ? '100%' : '66.67%' }}/></div>
    <p>{timedOut ? '0 ───── 3초 · 대기 종료' : '0 ─── 2초 · 도착'}</p>
  </Sample>
}

const books = ['봄의 기록', '유리 정원', '해변 산책', '나무 일기', '밤 기차']
const cursors = ['K2', 'J4', 'P5']
function Pagination({ live }) {
  const [page, setPage] = useState(1)
  const hasNext = page * 2 < books.length
  return <Sample live={live} icon={ListOrdered} title="두 권씩 조회" tag={page + '/3'}
    result={'받은 책 ' + Math.min(page * 2, books.length) + '권 · hasNextPage ' + hasNext}
    actions={<>
      <Action disabled={!hasNext} onClick={() => setPage(p => p + 1)}>다음 항목 받기</Action>
      <Action disabled={page === 1} onClick={() => setPage(1)}>처음부터</Action>
    </>}>
    <div className="intg-tokens">{books.slice(0, page * 2).map(book => <span key={book}>{book}</span>)}</div>
    {live && <Payload>{'이번 after = ' + (cursors[page - 2] ?? 'null') + '\n받은 endCursor = ' + cursors[page - 1]}</Payload>}
  </Sample>
}

function RateLimit({ live }) {
  const [calls, setCalls] = useState(live ? 0 : 2)
  const [blocked, setBlocked] = useState(false)
  function request() {
    if (calls >= 2) setBlocked(true)
    else setCalls(n => n + 1)
  }
  function waitWindow() {
    setCalls(0)
    setBlocked(false)
  }
  return <Sample live={live} icon={Clock3} title="10초당 2회" tag={blocked ? '429' : '한도'}
    result={blocked ? '429 · Retry-After: 10' : '남은 호출 ' + (2 - calls) + '회'}
    actions={<><Action onClick={request}>같은 시각에 호출</Action><Action onClick={waitWindow}>10초 경과</Action></>}>
    <div className="intg-slots" aria-hidden="true">{[1, 2].map(n => <i key={n} className={calls >= n ? 'intg-filled' : ''}/>)}</div>
    {live && <p>모의 시계를 10초 넘기면 새 구간이 열려요.</p>}
  </Sample>
}

function Backoff({ live }) {
  const [failures, setFailures] = useState(live ? 0 : 2)
  const delays = [1, 2, 4]
  const done = failures > delays.length
  const output = done ? '재시도 3회 소진 · 중단' : failures === 0 ? '첫 조회 준비' : delays[failures - 1] + '초 후 다음 조회'
  return <Sample live={live} icon={Repeat2} title="503 재시도 간격" tag="×2"
    result={output}
    actions={<Action onClick={() => setFailures(done ? 0 : failures + 1)}>{done ? '다시 시작' : failures === 0 ? '첫 조회 실패' : '대기 후 재시도 실패'}</Action>}>
    <div className="intg-bars">{delays.map((d, i) => <span key={d} className={i < failures ? 'intg-on' : ''}><i style={{ height: (d * .44 + .4) + 'em' }}/>{d}초</span>)}</div>
  </Sample>
}

function Idempotency({ live }) {
  const [state, setState] = useState({ orders: 1, calls: 1 })
  function send(newOrder) {
    setState(s => ({ calls: s.calls + 1, orders: s.orders + (newOrder ? 1 : 0) }))
  }
  return <Sample live={live} icon={CheckCheck} title="주문 접수" tag={'#' + state.orders}
    result={'요청 ' + state.calls + '회 · 생성된 주문 ' + state.orders + '건'}
    actions={<><Action onClick={() => send(false)}>같은 키로 재전송</Action><Action onClick={() => send(true)}>새 주문 보내기</Action></>}>
    <Path nodes={['키 K' + state.orders, '주문 #' + state.orders]} active={1}/>
    {live && <p>같은 키와 본문을 다시 보내면 기존 주문 번호를 돌려줘요.</p>}
  </Sample>
}

function Webhook({ live }) {
  const [state, setState] = useState({ processed: false, status: '이벤트 수신 대기' })
  function deliver(verified) {
    setState(s => {
      if (!verified) return { ...s, status: '서명 불일치 · 수신 거절' }
      return { processed: true, status: s.processed ? '같은 ID 재전달 · 기존 처리 유지' : '서명 확인 · 이벤트 처리 완료' }
    })
  }
  return <Sample live={live} icon={Radio} title="결제 완료 알림" tag="POST"
    result={state.status}
    actions={<><Action onClick={() => deliver(true)}>같은 이벤트 전달</Action><Action onClick={() => deliver(false)}>서명 오류 전달</Action></>}>
    <Path nodes={['결제사', '수신 서버']} active={state.processed ? 1 : 0}/>
    <p>evt_7 · 처리 {state.processed ? 1 : 0}건</p>
  </Sample>
}

function Multipart({ live }) {
  const [file, setFile] = useState('원고 포함')
  const form = new FormData()
  form.append('title', '여행기')
  if (file === '원고 포함') form.append('draft', new Blob(['예시 원고'], { type: 'text/plain' }), 'draft.txt')
  const parts = [...form].map(([key, value]) => key + ' = ' + (typeof value === 'string' ? value : value.name))
  return <Sample live={live} icon={FileUp} title="첨부 폼 구성" tag="FormData"
    result={'요청 본문 ' + parts.length + '개 부분'}
    actions={<Choices values={['원고 포함', '제목만']} selected={file} onChange={setFile} label="전송할 필드"/>}>
    <div className="intg-parts">{parts.map(part => <code key={part}>{part}</code>)}</div>
  </Sample>
}

function Graphql({ live }) {
  const [id, setId] = useState('B1')
  return <Sample live={live} icon={Boxes} title="도서 쿼리" tag="GraphQL"
    result={'title → ' + (id === 'B1' ? books[0] : books[1])}
    actions={<Choices values={['B1', 'B2']} selected={id} onChange={setId} label="도서 ID 변수"/>}>
    <Payload>{(live ? 'query Book($id: ID!) {\n  book(id: $id) { title }\n}\n' : 'book(id: $id) { title }\n') + 'variables: {"id":"' + id + '"}'}</Payload>
  </Sample>
}

const examples = {
  'int-fetch': Fetch, 'int-sdk': Sdk, 'int-bff': Bff, 'int-body': Body,
  'int-version': Version, 'int-negotiation': Negotiation, 'int-schema': Schema, 'int-stale': Stale,
  'int-timeout': Timeout, 'int-pagination': Pagination, 'int-rate-limit': RateLimit, 'int-backoff': Backoff,
  'int-idempotency': Idempotency, 'int-webhook': Webhook, 'int-multipart': Multipart, 'int-graphql': Graphql,
}

export default function IntegrationExamples({ kind, live = false }) {
  const Example = examples[kind]
  return Example ? <Example key={kind} live={live}/> : null
}
