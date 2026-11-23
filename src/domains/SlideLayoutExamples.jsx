import React, { useState } from 'react'
import './slide-layout-examples.css'

function Slide({ live, title, unit, children, insight, controls }) {
  return <div className={'deck-stage ' + (live ? 'deck-live' : 'deck-thumb')} aria-hidden={live ? undefined : true}>
    <div className="deck-sheet">
      <div className="deck-heading"><strong>{title}</strong>{unit && <small>{unit}</small>}</div>
      <div className="deck-graphic">{children}</div>
    </div>
    {live && <><div className="deck-controls">{controls}</div><p className="deck-insight" aria-live="polite">{insight}</p></>}
  </div>
}

function Options({ label, options, value, change }) {
  return <div className="deck-options" role="group" aria-label={label}>
    {options.map(option => <button key={option} type="button" aria-pressed={option === value} onClick={() => change(option)}>{option}</button>)}
  </div>
}

function Matrix({ live }) {
  const [effort, setEffort] = useState('노력 낮음')
  const selected = effort === '노력 낮음' ? 0 : 1
  return <Slide live={live} title="검색 개선의 우선순위" unit="효과 × 노력"
    insight={selected === 0 ? '효과가 크고 노력이 적어 먼저 실행할 후보예요.' : '노력 추정치가 높아져 같은 과제가 계획 수립 칸으로 옮겨졌어요.'}
    controls={<Options label="검색 개선의 예상 노력" options={['노력 낮음', '노력 높음']} value={effort} change={setEffort}/>}>
    <div className="deck-matrix">
      <span className="deck-matrix-y" aria-label="위로 갈수록 높은 효과"><b aria-hidden="true">↑</b>효과</span>
      <div className="deck-quadrants">{['먼저 실행', '계획 수립', '틈새 개선', '후순위'].map((label, i) =>
        <div key={label} className={selected === i ? 'deck-active' : ''}><span>{label}</span>{selected === i && <b>● 검색 개선</b>}</div>
      )}</div>
      <span className="deck-matrix-x">투입 노력 →</span>
    </div>
  </Slide>
}

const milestones = [
  { month: '3월', name: '리서치', output: '인터뷰 결과에서 우선 해결할 문제를 정해요.' },
  { month: '4월', name: '시범 운영', output: '소규모 사용자에게 먼저 공개하고 개선점을 모아요.' },
  { month: '5월', name: '정식 공개', output: '서비스를 공개하고 첫 달의 사용 지표를 살펴요.' },
]
function Timeline({ live }) {
  const [selected, setSelected] = useState('4월')
  const current = milestones.find(m => m.month === selected)
  return <Slide live={live} title="봄 서비스 공개 일정" unit="3–5월"
    insight={current.month + ' · ' + current.name + ' — ' + current.output}
    controls={<Options label="강조할 시점" options={milestones.map(m => m.month)} value={selected} change={setSelected}/>}>
    <div className="deck-timeline">{milestones.map(m =>
      <div key={m.month} className={m.month === selected ? 'deck-time-active' : ''}><small>{m.month}</small><i/><b>{m.name}</b></div>
    )}</div>
  </Slide>
}

function Gantt({ live }) {
  const [plan, setPlan] = useState('기준 일정')
  const delayed = plan === '디자인 1주 지연'
  const tasks = [['리서치', 1, 2], ['디자인', delayed ? 3 : 2, 3], ['검수', 4, 2]]
  return <Slide live={live} title="디자인과 검수의 겹침" unit="주차"
    insight={delayed ? '디자인이 3~5주로 이동해 검수와 4~5주, 두 주간 겹쳐요.' : '디자인은 2~4주, 검수는 4~5주라서 4주차에 함께 진행해요.'}
    controls={<Options label="프로젝트 일정" options={['기준 일정', '디자인 1주 지연']} value={plan} change={setPlan}/>}>
    <div className="deck-gantt">
      <div className="deck-gantt-row"><span/><div className="deck-weeks">{[1, 2, 3, 4, 5].map(w => <span key={w}>{w}주</span>)}</div></div>
      {tasks.map(([name, start, duration]) => <div key={name} className="deck-gantt-row"><b>{name}</b><div className="deck-gantt-track">
        <i className={name === '디자인' ? 'deck-key-task' : ''} style={{ gridColumn: start + ' / span ' + duration }} aria-label={start + '주부터 ' + (start + duration - 1) + '주까지'}/>
      </div></div>)}
    </div>
  </Slide>
}

function Waterfall({ live }) {
  const [scenario, setScenario] = useState('이탈 10명')
  const lost = scenario === '이탈 10명' ? 10 : 25
  const net = 100 + 30 - lost
  const columns = [
    { name: '기존', from: 0, to: 100, value: '100' }, { name: '신규', from: 100, to: 130, value: '+30' },
    { name: '이탈', from: 130, to: net, value: '−' + lost }, { name: '최종', from: 0, to: net, value: String(net) },
  ]
  return <Slide live={live} title={'활동 고객 ' + net + '명'} unit="단위 · 명"
    insight={'기존 100명에 30명이 가입하고 ' + lost + '명이 이탈해 ' + net + '명이 남았어요.'}
    controls={<Options label="이탈 고객 수" options={['이탈 10명', '이탈 25명']} value={scenario} change={setScenario}/>}>
    <div className="deck-waterfall">{columns.map(({ name, from, to, value }, i) => <div key={name}>
      <div className="deck-column-space">
        <i className={'deck-column deck-col-' + i} style={{ bottom: Math.min(from, to) / 155 * 100 + '%', height: Math.abs(to - from) / 155 * 100 + '%' }}/>
        <span className="deck-amount" style={{ bottom: Math.max(from, to) / 155 * 100 + '%' }}>{value}</span>
        {i < 3 && <i className="deck-connector" style={{ bottom: to / 155 * 100 + '%' }}/>}
      </div><b>{name}</b>
    </div>)}</div>
  </Slide>
}

const channelSamples = { '기존 구성': [[60, 40], [140, 60]], '현장 유입 증가': [[60, 40], [140, 140]] }
function Stacked({ live }) {
  const [scenario, setScenario] = useState('기존 구성')
  const rows = channelSamples[scenario]
  const share = row => Math.round(100 * row[0] / (row[0] + row[1]))
  return <Slide live={live} title="분기별 모집 채널 비중" unit="구성비"
    insight={'2분기에 온라인 ' + rows[1][0] + '명, 현장 ' + rows[1][1] + '명으로 온라인 비중은 ' + share(rows[1]) + '%예요.'}
    controls={<Options label="2분기 구성" options={Object.keys(channelSamples)} value={scenario} change={setScenario}/>}>
    <div className="deck-stack">{rows.map((row, i) => <div className="deck-stack-row" key={i}><b>{i + 1}분기<small>{row[0] + row[1]}명</small></b>
      <div className="deck-stack-bar"><span style={{ width: share(row) + '%' }}>{share(row)}%</span><span style={{ width: 100 - share(row) + '%' }}>{100 - share(row)}%</span></div>
    </div>)}<div className="deck-legend"><span>온라인</span><span>현장</span></div></div>
  </Slide>
}

const teams = [{ name: '디자인', before: 40, after: 70 }, { name: '운영', before: 60, after: 50 }]
function Slope({ live }) {
  const [selected, setSelected] = useState('디자인')
  const team = teams.find(t => t.name === selected)
  return <Slide live={live} title="팀별 완료율 변화" unit="%"
    insight={team.name + '팀은 ' + team.before + '%에서 ' + team.after + '%로 ' + Math.abs(team.before - team.after) + '%p ' + (team.before < team.after ? '상승' : '하락') + '했어요.'}
    controls={<Options label="강조할 팀" options={teams.map(t => t.name)} value={selected} change={setSelected}/>}>
    <div className="deck-slope">
      <div className="deck-slope-plot">{teams.map(t => {
        const y1 = (85 - t.before) * 1.6
        const y2 = (85 - t.after) * 1.6
        return <div key={t.name} className={'deck-series' + (t.name === selected ? ' deck-selected' : '')}>
          <span className="deck-slope-before" style={{ top: y1 + '%' }}>{t.name} {t.before}</span>
          <i className="deck-slope-line" style={{ clipPath: 'polygon(0 ' + (y1 - 1.7) + '%,100% ' + (y2 - 1.7) + '%,100% ' + (y2 + 1.7) + '%,0 ' + (y1 + 1.7) + '%)' }}/>
          <i className="deck-point deck-first" style={{ top: y1 + '%' }}/><i className="deck-point deck-last" style={{ top: y2 + '%' }}/>
          <span className="deck-slope-after" style={{ top: y2 + '%' }}>{t.after}%</span>
        </div>
      })}</div>
      <div className="deck-periods"><span>상반기</span><span>하반기</span></div>
    </div>
  </Slide>
}

const planRows = [['월 요금', '2만 원', '4만 원'], ['포함 인원', '3명', '10명'], ['지원 시간', '평일', '매일']]
function Comparison({ live }) {
  const [focus, setFocus] = useState('월 요금')
  const [label, basic, team] = planRows.find(row => row[0] === focus)
  return <Slide live={live} title="기본형과 팀형 요금제"
    insight={label + ' 기준으로 기본형은 ' + basic + ', 팀형은 ' + team + '입니다.'}
    controls={<Options label="강조할 판단 기준" options={planRows.map(row => row[0])} value={focus} change={setFocus}/>}>
    <table className="deck-table"><thead><tr><th scope="col">기준</th><th scope="col">기본형</th><th scope="col">팀형</th></tr></thead>
      <tbody>{planRows.map(([key, a, b]) => <tr key={key} className={key === focus ? 'deck-highlight' : ''}><th scope="row">{key}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
    </table>
  </Slide>
}

const steps = [
  { title: '접수', who: '상담원', output: '문의 요약' }, { title: '검토', who: '담당자', output: '해결 방안' }, { title: '회신', who: '상담원', output: '답변 기록' },
]
function Process({ live }) {
  const [selected, setSelected] = useState('검토')
  const step = steps.find(s => s.title === selected)
  return <Slide live={live} title="문의에서 답변까지" unit="3단계"
    insight={step.title + ' 단계 담당은 ' + step.who + '입니다. 산출물은 ‘' + step.output + '’입니다.'}
    controls={<Options label="살펴볼 업무 단계" options={steps.map(s => s.title)} value={selected} change={setSelected}/>}>
    <div className="deck-process">{steps.map((s, i) => <React.Fragment key={s.title}>
      {i > 0 && <i aria-hidden="true">→</i>}<div className={s.title === selected ? 'deck-focused' : ''}><b>{s.title}</b><small>{s.who}</small><span>{s.output}</span></div>
    </React.Fragment>)}</div>
  </Slide>
}

const layouts = { 'deck-matrix': Matrix, 'deck-timeline': Timeline, 'deck-gantt': Gantt, 'deck-waterfall': Waterfall, 'deck-stacked': Stacked, 'deck-slope': Slope, 'deck-comparison': Comparison, 'deck-process': Process }
export default function SlideLayoutExamples({ kind, live = false }) {
  const Layout = layouts[kind]
  return Layout ? <Layout key={kind} live={live}/> : null
}
