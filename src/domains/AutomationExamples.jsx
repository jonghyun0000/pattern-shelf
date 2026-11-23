import React, { useState } from 'react'
import { ArrowDown, ArrowRight, CalendarDays, Check, CircleCheck, Clock, FileText, Filter, GitBranch, Inbox, Layers3, ListChecks, Mail, Merge, Pencil, Search, ShieldCheck, SlidersHorizontal, Split, Workflow, X } from 'lucide-react'
import './automation-examples.css'

const topics = ['영상 편집', 'UI 디자인']
const applications = [
  { name: '다온', team: '디자인', topic: topics[1], address: 'daon@example.com' },
  { name: '이안', team: '영상', topic: topics[0], address: 'ian@example.com' },
]
const files = ['기획안.pdf', '일정표.csv', '표지.png']

function Choices({ label, items, selected, onChoose }) {
  return <div className="au-controls" role="group" aria-label={label}>{items.map((item, i) =>
    <button key={item} type="button" aria-pressed={i === selected} onClick={() => onChoose(i)}>{item}</button>)}</div>
}
function Act({ children, onClick, disabled = false }) {
  return <button className="au-action" type="button" onClick={onClick} disabled={disabled}>{children}</button>
}
function Row({ label, children, mark = false }) {
  return <div className="au-row"><span>{label}</span><b className={mark ? 'au-mark' : undefined}>{children}</b></div>
}
function Sheet({ icon: Icon, title, children }) {
  return <div className="au-sheet"><div className="au-sheet-head"><Icon aria-hidden="true" /><strong>{title}</strong></div>
    <div className="au-sheet-body">{children}</div></div>
}
function Foot({ live, children }) {
  return live ? <p className="au-feedback" role="status">{children}</p> : null
}
function Week({ live }) {
  const [rule, setRule] = useState(0)
  const days = ['월', '화', '수', '목', '금', '토', '일']
  const runs = days.map((_, i) => rule === 0 ? i < 5 : rule === 1 || i === 0)
  const cron = ['0 9 * * 1-5', '0 9 * * *', '0 9 * * 1'][rule]
  return <><Sheet icon={CalendarDays} title="09:00 · 서울">
    <div className="au-week">{days.map((day, i) => <span key={day} data-on={runs[i]}>{day}<i>{runs[i] ? '●' : '–'}</i></span>)}</div>
    <code className="au-code">{cron}</code>
  </Sheet>{live && <Choices label="실행 주기" items={['평일', '매일', '월요일만']} selected={rule} onChoose={setRule}/>}
    <Foot live={live}>한국 시간 매주 {runs.filter(Boolean).length}회 실행하는 일정이에요.</Foot></>
}
function Form({ live }) {
  const [topic, setTopic] = useState(0)
  const [rows, setRows] = useState([])
  const visible = live ? rows : [topics[0]]
  return <><Sheet icon={Inbox} title="설문 접수대장">
    <Row label="희망 주제">{topics[topic]}</Row>
    <div className="au-divider"><ArrowDown aria-hidden="true"/>양식 제출</div>
    <Row label={visible.length ? '최근 접수' : '응답 행'} mark>{visible.length ? visible.at(-1) : '아직 없음'}</Row>
  </Sheet>{live && <><Choices label="제출할 주제" items={topics} selected={topic} onChoose={setTopic}/>
    <Act onClick={() => setRows(previous => [...previous, topics[topic]])}>응답 제출하기</Act></>}
    <Foot live={live}>접수대장 {rows.length}행 · 제출할 때마다 선택한 주제가 한 줄씩 쌓여요.</Foot></>
}
function CellEdit({ live }) {
  const [row, setRow] = useState({ status: '진행', minute: 0, stamp: null })
  function edit(status) {
    setRow(previous => {
      const minute = previous.minute + 1
      return { status, minute, stamp: status === '완료' ? previous.stamp ?? minute : previous.stamp }
    })
  }
  function time(minute) { return String((10 + Math.floor(minute / 60)) % 24).padStart(2, '0') + ':' + String(minute % 60).padStart(2, '0') }
  return <><Sheet icon={Pencil} title="업무 시트 · 2행">
    <div className="au-table"><span>C · 상태</span><span>D · 완료 시각</span>
      <b>{live ? row.status : '완료'}</b><b>{live ? row.stamp === null ? '비어 있음' : time(row.stamp) : '10:01'}</b></div>
  </Sheet>{live && <div className="au-controls"><Act onClick={() => edit('완료')}>완료 입력</Act><Act onClick={() => edit('진행')}>진행 입력</Act></div>}
    <Foot live={live}>예시 시계 {time(row.minute)} · 편집마다 1분이 지나며 첫 완료 시각을 보관해요.</Foot></>
}
function FilterRule({ live }) {
  const [seats, setSeats] = useState(5)
  const passes = seats > 4
  return <><Sheet icon={Filter} title="단체 예약 필터"><Row label="예약 인원">{seats}명</Row>
    <div className="au-condition">인원수 &gt; 4 <ArrowRight aria-hidden="true"/><b>{passes ? '통과' : '중단'}</b></div>
    <Row label="단체 목록">{passes ? '1건 추가' : '0건'}</Row></Sheet>
    {live && <Choices label="예약 인원" items={['3명', '4명', '5명', '6명']} selected={seats - 3} onChoose={i => setSeats(i + 3)}/>}
    <Foot live={live}>{seats}명 예약은 {passes ? '단체 접수 단계로 넘어가요.' : '필터에서 멈춰요.'}</Foot></>
}
function Router({ live }) {
  const [tags, setTags] = useState([true, false])
  const teams = ['정산 팀', '물류 팀', '운영 팀']
  const active = [...tags, tags.every(value => !value)]
  return <><Sheet icon={GitBranch} title="문의 라우터">
    <div className="au-routes">{teams.map((team, i) => <div key={team} data-on={active[i]}><span>{['결제', '배송', '기본'][i]}</span><ArrowRight aria-hidden="true"/><b>{team}</b><i>{active[i] ? '●' : '–'}</i></div>)}</div>
  </Sheet>{live && <div className="au-controls" role="group" aria-label="문의 태그">{['결제', '배송'].map((tag, i) =>
    <button key={tag} type="button" aria-pressed={tags[i]} onClick={() => setTags(previous => previous.map((on, index) => index === i ? !on : on))}>{tag} 태그</button>)}</div>}
    <Foot live={live}>{teams.filter((_, i) => active[i]).join(' · ')}에 전달해요. 두 태그를 함께 선택할 수 있어요.</Foot></>
}
function Mapping({ live }) {
  const [field, setField] = useState(0)
  const [person, setPerson] = useState(0)
  const applicant = applications[person]
  const key = ['name', 'team'][field]
  return <><Sheet icon={SlidersHorizontal} title="신청 폼 → 시트">
    <div className="au-table"><span>이름</span><span>팀</span><b>{applicant.name}</b><b>{applicant.team}</b></div>
    <Row label="담당자 열" mark>{applicant[key]}</Row>
  </Sheet>{live && <><Choices label="담당자 열의 원본 필드" items={['이름 연결', '팀 연결']} selected={field} onChoose={setField}/>
    <Act onClick={() => setPerson(previous => 1 - previous)}>다음 신청 보기</Act></>}
    <Foot live={live}>{applicant.name}의 신청에서 {field ? '팀' : '이름'} 필드를 꺼내 담당자 열에 넣어요.</Foot></>
}
function Iterator({ live }) {
  const [count, setCount] = useState(0)
  const visible = live ? count : 2
  return <><Sheet icon={Split} title="메일 한 통 · 첨부 3개">
    <div className="au-tokens">{files.map((file, i) => <span key={file} data-on={i < visible}><FileText aria-hidden="true"/>{file}</span>)}</div>
    <Row label="개별 파일 출력" mark>{visible} / 3</Row>
  </Sheet>{live && <div className="au-controls"><Act disabled={count === files.length} onClick={() => setCount(c => c + 1)}>다음 파일 분리</Act><Act disabled={!count} onClick={() => setCount(0)}>처음으로</Act></div>}
    <Foot live={live}>{count ? files[count - 1] + ' 한 개를 후속 단계에 전달했어요.' : '첨부 목록에서 하나씩 꺼내 보세요.'}</Foot></>
}
function Batch({ live }) {
  const [size, setSize] = useState(2)
  const [done, setDone] = useState(0)
  const visible = live ? done : 2
  const pending = [1, 2, 3, 4, 5].slice(done, done + size)
  return <><Sheet icon={Layers3} title={'자료 5건 · 묶음 크기 ' + size}>
    <div className="au-strip">{[1, 2, 3, 4, 5].map(n => <span key={n} data-on={n <= visible}>{n}</span>)}</div>
    <Row label="처리 완료" mark>{visible} / 5</Row></Sheet>
    {live && <><Choices label="묶음 크기" items={['1건씩', '2건씩', '3건씩']} selected={size - 1} onChoose={i => {setSize(i + 1); setDone(0)}}/>
    <Act disabled={!pending.length} onClick={() => setDone(previous => Math.min(previous + size, 5))}>다음 묶음 처리</Act></>}
    <Foot live={live}>{pending.length ? '다음 묶음에 자료 ' + pending.join('·') + '번을 담아요.' : '모든 자료를 처리해 done 출력으로 넘어가요.'}</Foot></>
}
const requests = [
  {team:'디자인',state:'진행'}, {team:'영상',state:'진행'},
  {team:'디자인',state:'완료'}, {team:'영상',state:'진행'},
]
function Group({ live }) {
  const [rule, setRule] = useState(0)
  const key = rule ? 'state' : 'team'
  const grouped = {}
  for (const item of requests) grouped[item[key]] = (grouped[item[key]] || 0) + 1
  return <><Sheet icon={Merge} title={'문의 4건 · ' + (rule ? '상태별' : '팀별')}>
    {Object.entries(grouped).map(([name, count]) => <div className="au-bar" key={name}><span>{name}</span><i><b style={{width: count * 25 + '%'}}/></i><strong>{count}건</strong></div>)}
  </Sheet>{live && <Choices label="묶을 기준" items={['팀별', '상태별']} selected={rule} onChoose={setRule}/>}
    <Foot live={live}>{requests.map(item => item[key]).join(' · ')} 입력을 같은 값끼리 묶었어요.</Foot></>
}
const notes = ['화면 설계', '폼 개선', '재고 조회', '라벨 수정', '카드 정리', '목록 개선']
function Digest({ live }) {
  const [count, setCount] = useState(0)
  const visible = live ? count : 2
  const buffer = visible % 3
  const releases = Math.floor(visible / 3)
  const start = visible - buffer
  const last = [0, 1, 2].map(i => notes[(start - 3 + i + notes.length) % notes.length])
  const queued = Array.from({length:buffer}, (_, i) => notes[(start + i) % notes.length])
  return <><Sheet icon={Inbox} title="출시 메모 · 3건마다 묶기">
    <div className="au-strip">{[0, 1, 2].map(i => <span key={i} data-on={i < buffer}>{i < buffer ? '●' : '○'}</span>)}</div>
    <Row label="대기 중">{queued.length ? queued.join(' · ') : '0건'}</Row><Row label="완성된 요약" mark>{releases}개</Row>
  </Sheet>{live && <Act onClick={() => setCount(n => n + 1)}>메모 추가 · {notes[count % notes.length]}</Act>}
    <Foot live={live}>{releases ? '최근 요약에 담긴 메모는 ' + last.join(', ') + '예요.' : '메모 3건을 추가하면 한 묶음으로 내보내요.'}</Foot></>
}
function Lookup({ live }) {
  const [row, setRow] = useState(0)
  const [completed, setCompleted] = useState([false, false])
  const [message, setMessage] = useState('번호를 선택하고 행을 찾아 업데이트해 보세요.')
  const ids = ['A-21', 'A-22', 'A-99']
  function update() {
    if (row === 2) { setMessage('A-99에 해당하는 행이 없어 업데이트를 건너뛰었어요.'); return }
    setCompleted(previous => previous.map((value, i) => i === row || value))
    setMessage('업무 번호 ' + ids[row] + '에 해당하는 행을 찾아 상태를 완료로 기록했어요.')
  }
  return <><Sheet icon={Search} title="업무 번호로 행 찾기">
    {ids.slice(0, 2).map((id, i) => <Row key={id} label={id} mark={live ? completed[i] : i === 0}>{(live ? completed[i] : i === 0) ? '완료' : '접수'}</Row>)}
  </Sheet>{live && <><Choices label="찾을 업무 번호" items={ids} selected={row} onChoose={i => {setRow(i);setMessage('선택한 업무 번호는 ' + ids[i] + '입니다.')}}/>
    <Act onClick={update}>행 찾아 업데이트</Act></>}<Foot live={live}>{message}</Foot></>
}
const signups = [{ id: 'S1', name:'다온' }, { id: 'S1', name:'다온' }, {id:'S2',name:'다온'}, {id:'S3',name:'이안'}]
function Dedupe({ live }) {
  const [field, setField] = useState(0)
  const key = field ? 'name' : 'id'
  const seen = new Set()
  const unique = signups.filter(item => {if (seen.has(item[key])) return false; seen.add(item[key]); return true})
  return <><Sheet icon={ListChecks} title="접수 목록 · 4행">
    <div className="au-tokens">{unique.map(item => <span data-on="true" key={item.id}>{item.id} {item.name}</span>)}</div>
    <Row label="남은 신청" mark>{unique.length}건</Row></Sheet>
    {live && <Choices label="중복 비교 필드" items={['신청 번호', '신청자 이름']} selected={field} onChoose={setField}/>}
    <Foot live={live}>입력은 S1 다온, S1 다온, S2 다온, S3 이안이에요. {field ? '이름이 같은 S2도 제거돼요.' : '이름이 같은 S2는 별도 신청으로 남아요.'}</Foot></>
}
function Wait({ live }) {
  const [elapsed, setElapsed] = useState(0)
  const hours = live ? elapsed : 1
  return <><Sheet icon={Clock} title="접수 A-21 · 2시간 대기">
    <div className="au-strip">{['10:00','11:00','12:00'].map((hour, i) => <span key={hour} data-on={i <= hours}>{hour}</span>)}</div>
    <Row label="현재 단계" mark>{hours < 2 ? '대기 중' : '확인 작업 시작'}</Row>
  </Sheet>{live && <div className="au-controls"><Act disabled={elapsed === 2} onClick={() => setElapsed(n => n + 1)}>1시간 경과</Act><Act disabled={!elapsed} onClick={() => setElapsed(0)}>처음으로</Act></div>}
    <Foot live={live}>{elapsed < 2 ? '예시 시계에서 재개까지 ' + (2 - elapsed) + '시간 남았어요.' : '정오가 되어 같은 접수 번호 A-21로 이어서 실행해요.'}</Foot></>
}
function Approval({ live }) {
  const [decision, setDecision] = useState(0)
  const states = ['검토 대기', '승인', '반려']
  return <><Sheet icon={ShieldCheck} title="원고 검토 요청">
    <div className="au-decision">{decision === 1 ? <CircleCheck/> : decision === 2 ? <X/> : <Clock/>}<b>{states[decision]}</b></div>
    <Row label="다음 단계" mark>{['응답 기다림', '발행 대기 목록', '수정 요청 목록'][decision]}</Row>
  </Sheet>{live && <div className="au-controls">{decision ? <Act onClick={() => setDecision(0)}>새 검토 요청</Act> : <><Act onClick={() => setDecision(1)}>승인</Act><Act onClick={() => setDecision(2)}>반려</Act></>}</div>}
    <Foot live={live}>{['검토자가 응답할 때까지 원고가 대기해요.', '승인된 원고를 발행 대기 목록에 넣었어요.', '반려된 원고를 수정 요청 목록에 넣었어요.'][decision]}</Foot></>
}
function Draft({ live }) {
  const [person, setPerson] = useState(0)
  const [draft, setDraft] = useState(null)
  const visible = live ? draft : applications[0]
  return <><Sheet icon={Mail} title="메일 임시보관함">
    <Row label="받는 사람">{visible?.address || '—'}</Row><Row label="제목">{visible ? visible.topic + ' 접수 안내' : '—'}</Row>
    {visible && <div className="au-mail-text">{visible.name}님, 신청을 접수했어요.</div>}
  </Sheet>{live && <><Choices label="초안에 쓸 신청" items={applications.map(a => a.name + '의 신청')} selected={person} onChoose={setPerson}/>
    <Act onClick={() => setDraft(applications[person])}>초안 만들기</Act></>}
    <Foot live={live}>{draft ? draft.name + '의 응답으로 예시 초안을 만들었어요. 발송 건수는 0건이에요.' : '신청을 고르면 해당 응답으로 초안을 만들 수 있어요.'}</Foot></>
}
const runs = [
  {id:'014', time:'09:10', ok:true, detail:'새 행을 추가했어요.', trail:['응답 수신', '필드 확인', '행 추가']},
  {id:'013', time:'09:05', ok:false, detail:'필수 주제 값이 비어 필드 확인 단계에서 중단됐어요.', trail:['응답 수신', '필드 확인']},
]
function History({ live }) {
  const [index, setIndex] = useState(0)
  const run = runs[index]
  return <><Sheet icon={Workflow} title={'실행 #' + run.id + ' · ' + run.time}>
    <div className="au-history">{run.trail.map((node, i) => <div key={node} data-error={!run.ok && i === run.trail.length - 1}>{!run.ok && i === run.trail.length - 1 ? <X/> : <Check/>}{node}</div>)}</div>
    <Row label="실행 결과" mark>{run.ok ? '성공' : '실패'}</Row></Sheet>
    {live && <Choices label="실행 기록 선택" items={['#014 성공', '#013 실패']} selected={index} onChoose={setIndex}/>}
    <Foot live={live}>{run.time} · {run.detail}</Foot></>
}

const scenes = {
  'auto-schedule': [Week, 'sage'], 'auto-form': [Form, 'iris'], 'auto-edit': [CellEdit, 'sage'],
  'auto-filter': [FilterRule, 'gold'], 'auto-router': [Router, 'iris'], 'auto-map': [Mapping, 'aqua'],
  'auto-iterator': [Iterator, 'rust'], 'auto-batch': [Batch, 'aqua'], 'auto-group': [Group, 'sage'],
  'auto-digest': [Digest, 'gold'], 'auto-lookup': [Lookup, 'aqua'], 'auto-dedupe': [Dedupe, 'iris'],
  'auto-wait': [Wait, 'gold'], 'auto-approval': [Approval, 'sage'], 'auto-draft': [Draft, 'rust'],
  'auto-history': [History, 'aqua'],
}

export default function AutomationExamples({ kind, live = false }) {
  if (!scenes[kind]) return null
  const [Scene, tone] = scenes[kind]
  return <div className={'au-stage au-' + tone + (live ? ' au-live' : '')} aria-hidden={live ? undefined : true}>
    <div className="au-content"><Scene key={kind} live={live}/></div>
  </div>
}
