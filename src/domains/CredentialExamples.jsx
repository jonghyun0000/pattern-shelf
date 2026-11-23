import React, { useState } from 'react'
import {
  Archive, ArrowRight, BadgeCheck, BookOpen, Bot, Braces, CalendarDays,
  Check, CircleMinus, Clock3, Cloud, CreditCard, FileKey2,
  FileText, Fingerprint, GitBranch, GitFork, Globe, KeyRound, Layers,
  LockKeyhole, Monitor, RefreshCw, Server, ShieldCheck, Ticket, User, Wallet,
} from 'lucide-react'
import './credential-examples.css'

function Flow({ left: Left, from, right: Right, to, caption }) {
  return <div className="cred-flow">
    <span className="cred-node"><Left aria-hidden="true"/><b>{from}</b></span>
    <span className="cred-link">{caption && <small>{caption}</small>}<ArrowRight aria-hidden="true"/></span>
    <span className="cred-node"><Right aria-hidden="true"/><b>{to}</b></span>
  </div>
}

function Rights({ rows }) {
  return <ul className="cred-rights">{rows.map(([name, allowed]) => <li key={name}>
    <span>{name}</span><b data-allowed={allowed}>{allowed ? <Check/> : <CircleMinus/>}{allowed ? '허용' : '제한'}</b>
  </li>)}</ul>
}

function TicketFace({ icon: Icon, name, subtitle }) {
  return <div className="cred-ticket"><span className="cred-stamp"><Icon aria-hidden="true"/></span>
    <div><b>{name}</b><small>{subtitle}</small></div></div>
}

function HeaderText({ title, value }) {
  return <div className="cred-code"><small>{title}</small><code>{value}</code></div>
}

function Meter({ label, text, amount }) {
  return <div className="cred-meter"><div><b>{label}</b><small>{text}</small></div>
    <span aria-hidden="true"><i style={{width: amount + '%'}}/></span></div>
}

function Frame({ title, icon: Icon, children }) {
  return <div className="cred-frame"><div className="cred-heading"><Icon aria-hidden="true"/>{title}</div>{children}</div>
}

const scenarios = {
  'cred-secret-key': {
    tone: 'mint', title: '결제 내역 조회', icon: KeyRound, question: '비밀 키를 어느 코드에서 읽을까요?',
    choices: [
      { label: '서버 함수', figure: <Flow left={Server} from="내 서버" right={CreditCard} to="결제 API" caption="비밀 키"/>, note: '서버가 주문 소유자를 확인하고 결제 API를 호출합니다. 브라우저에는 조회 결과만 돌아갑니다.' },
      { label: 'React 화면', figure: <Flow left={Monitor} from="브라우저" right={Globe} to="사용자에게 공개" caption="번들"/>, note: '화면 코드에 넣은 키는 방문자가 열어 볼 수 있습니다. 비밀 키를 읽는 코드를 서버로 옮기세요.' },
    ],
  },
  'cred-publishable-key': {
    tone: 'sky', title: '브라우저 · Stripe.js', icon: Monitor, question: '공개용 키로 어떤 일을 할 수 있을까요?',
    choices: [
      { label: '결제 폼 준비', figure: <TicketFace icon={CreditCard} name="결제 폼 연결" subtitle="pk_test_… · 공개용"/>, note: 'Stripe가 브라우저용으로 발급한 공개용 키로 Stripe.js를 초기화합니다. 필요한 결제 세션은 서버에서 준비합니다.' },
      { label: '고객 전체 조회', figure: <TicketFace icon={LockKeyhole} name="서버 권한 필요" subtitle="고객 목록 · 접근 제한"/>, note: '공개용 키는 고객 전체 목록을 읽을 권한이 없습니다. 접근 권한을 확인하는 서버 함수를 거쳐야 합니다.' },
    ],
  },
  'cred-restricted-key': {
    tone: 'ochre', title: '고객 명단 추출', icon: BookOpen, question: 'Customers 권한을 바꾸면 무엇이 달라질까요?',
    choices: [
      { label: '읽기', figure: <Rights rows={[[ '명단 조회', true ],[ '고객 수정', false ]]}/>, note: 'Read는 고객 명단을 생성하는 보고서에 충분합니다. 고객 정보 수정은 제한됩니다.' },
      { label: '쓰기', figure: <Rights rows={[[ '명단 조회', true ],[ '고객 수정', true ]]}/>, note: 'Write는 고객 수정까지 허용합니다. 명단을 읽기만 하는 작업에는 필요 이상의 권한입니다.' },
      { label: '없음', figure: <Rights rows={[[ '명단 조회', false ],[ '고객 수정', false ]]}/>, note: 'None이면 보고서에서 고객을 조회할 수 없습니다. 다른 리소스의 권한은 각각 별도로 정합니다.' },
    ],
  },
  'cred-test-live': {
    tone: 'plum', title: '샌드박스 고객 조회', icon: Layers, question: '연습 환경에서 만든 고객을 어떤 키로 조회할까요?',
    choices: [
      { label: '같은 샌드박스 키', figure: <TicketFace icon={Archive} name="연습용 고객" subtitle="TEST → TEST"/>, note: '고객을 생성한 샌드박스의 키로 해당 고객을 조회할 수 있습니다. 테스트 데이터로 동작을 검증합니다.' },
      { label: '운영 키', figure: <TicketFace icon={Wallet} name="해당 고객 없음" subtitle="LIVE → TEST"/>, note: '운영 키는 운영 데이터에 접근합니다. 샌드박스에 생성한 고객 ID는 운영 고객 목록에서 찾을 수 없습니다.' },
    ],
  },
  'cred-fine-grained-pat': {
    tone: 'sky', title: '개인 토큰 · Issues 쓰기', icon: GitFork, question: '토큰에 선택한 비공개 저장소는 studio 하나입니다. 이슈를 어디에 등록할까요?',
    choices: [
      { label: 'studio에 등록', figure: <TicketFace icon={GitFork} name="studio" subtitle="선택한 저장소 · 이슈 등록 허용"/>, note: '사용자에게 쓰기 권한이 있고 토큰에도 studio와 Issues 쓰기가 지정돼 이슈를 등록할 수 있습니다.' },
      { label: 'archive에 등록', figure: <TicketFace icon={LockKeyhole} name="archive" subtitle="선택 범위 밖 · 등록 제한"/>, note: '다른 비공개 저장소는 이 토큰의 대상이 아닙니다. 개인 계정이 접근할 수 있어도 토큰은 지정한 범위를 따릅니다.' },
    ],
  },
  'cred-access-token': {
    tone: 'mint', title: '일정 조회 · 토큰 수명', icon: Clock3, question: '예시 토큰의 유효기간은 60분입니다. 요청 시점을 바꿔 보세요.',
    choices: [
      { label: '발급 10분 후', figure: <Meter label="50분 남음" text="유효" amount={83}/>, note: '아직 유효한 토큰으로 허용된 일정을 읽습니다. 예시 응답은 200 OK입니다.' },
      { label: '발급 65분 후', figure: <Meter label="0분 남음" text="만료" amount={0}/>, note: '만료된 토큰으로는 일정을 읽을 수 없습니다. 예시 응답은 401이며, 새 액세스 토큰이 필요합니다.' },
    ],
  },
  'cred-refresh-token': {
    tone: 'plum', title: '액세스 토큰 갱신', icon: RefreshCw, question: '예약 작업 서버가 리프레시 토큰을 어디로 보낼까요?',
    choices: [
      { label: '토큰 발급 주소', figure: <Flow left={RefreshCw} from="갱신 토큰" right={Ticket} to="새 액세스 토큰" caption="교환"/>, note: '인증 서버의 토큰 엔드포인트에서 유효한 리프레시 토큰을 교환합니다. 새 액세스 토큰으로 예약 작업을 계속합니다.' },
      { label: '데이터 조회 주소', figure: <Flow left={RefreshCw} from="갱신 토큰" right={LockKeyhole} to="조회 불가" caption="데이터 API"/>, note: '데이터 조회 주소에 필요한 값은 액세스 토큰입니다. 리프레시 토큰의 목적지는 인증 서버입니다.' },
    ],
  },
  'cred-client-id': {
    tone: 'ochre', title: 'OAuth 웹앱 등록', icon: Fingerprint, question: '사용자 동의 화면에 보낼 값은 무엇일까요?',
    choices: [
      { label: '클라이언트 ID', figure: <HeaderText title="브라우저 · 동의 화면" value="client_id = studio-app"/>, note: 'client_id는 사용자가 어느 앱에 동의하는지 구분합니다. 이 값만으로 앱의 신원을 증명할 수는 없습니다.' },
      { label: '클라이언트 시크릿', figure: <HeaderText title="기밀 클라이언트 · 서버 보관" value="client_secret = ••••••"/>, note: '이 값은 기밀 클라이언트가 인증할 때 서버에서 사용합니다. 브라우저의 동의 화면 주소에는 포함하지 않습니다.' },
    ],
  },
  'cred-service-account': {
    tone: 'sky', title: '야간 보고서 · 실행 신원', icon: Bot, question: '자료 조회 역할은 보고 전용 계정에 부여했습니다. 어느 신원으로 실행할까요?',
    choices: [
      { label: '보고 전용 계정', figure: <TicketFace icon={Bot} name="report-worker" subtitle="서비스 계정 · 버킷 읽기"/>, note: '실행 환경에 이 서비스 계정을 연결하면 보고 작업이 자신의 권한으로 버킷을 읽습니다.' },
      { label: '권한 없는 계정', figure: <TicketFace icon={User} name="guest" subtitle="사용자 계정 · 조회 권한 없음"/>, note: 'guest에게 자료 조회 역할이 없어서 실행이 중단됩니다. 권한은 실제 실행한 신원을 기준으로 확인합니다.' },
    ],
  },
  'cred-federation': {
    tone: 'mint', title: '배포 신원 검증', icon: GitBranch, question: '허용한 저장소에서 main 브랜치의 배포만 신뢰합니다. 실행 브랜치를 선택하세요.',
    choices: [
      { label: 'main에서 실행', figure: <Flow left={GitBranch} from="main" right={Cloud} to="임시 자격 증명" caption="신뢰"/>, note: '발급자와 대상이 일치하고 저장소·브랜치 조건도 통과합니다. 배포 작업에 만료 시점이 있는 자격 증명을 발급합니다.' },
      { label: 'feature에서 실행', figure: <Flow left={GitBranch} from="feature" right={LockKeyhole} to="발급 제한" caption="검증"/>, note: '동일한 저장소라도 feature는 설정한 브랜치 조건에 맞지 않습니다. 이 배포 권한을 발급하지 않습니다.' },
    ],
  },
  'cred-scope': {
    tone: 'plum', title: '캘린더 동의 범위', icon: CalendarDays, question: '사용자가 소유한 캘린더에서 승인 범위를 바꿔 보세요.',
    choices: [
      { label: '일정 열람', figure: <Rights rows={[[ '일정 목록', true ],[ '일정 수정', false ]]}/>, note: 'calendar.events.readonly를 승인하면 일정을 읽을 수 있습니다. 날짜를 수정하려면 편집 권한이 더 필요합니다.' },
      { label: '일정 열람·편집', figure: <Rights rows={[[ '일정 목록', true ],[ '일정 수정', true ]]}/>, note: 'calendar.events를 승인하면 이 사용자가 편집할 수 있는 일정의 날짜도 바꿀 수 있습니다.' },
    ],
  },
  'cred-role': {
    tone: 'ochre', title: '백업 버킷 · 역할 선택', icon: ShieldCheck, question: '새 파일만 업로드할 백업 계정에 어떤 역할이 알맞을까요?',
    choices: [
      { label: '객체 생성자', figure: <Rights rows={[[ '새 파일 저장', true ],[ '기존 파일 열기', false ]]}/>, note: 'Object Creator는 새 이름으로 파일을 저장할 수 있습니다. 이 역할만 주면 기존 파일을 열거나 덮어쓸 수 없습니다.' },
      { label: '객체 뷰어', figure: <Rights rows={[[ '새 파일 저장', false ],[ '기존 파일 열기', true ]]}/>, note: 'Object Viewer는 파일을 열고 목록을 볼 수 있지만 백업 파일을 새로 저장할 권한이 없습니다.' },
    ],
  },
  'cred-env': {
    tone: 'plum', title: 'Vite · 배포 결과', icon: Braces, question: '비밀값을 어느 환경에서 읽도록 설정할까요?',
    choices: [
      { label: '서버 환경', figure: <Flow left={FileKey2} from="비밀값" right={Server} to="서버 함수" caption="런타임"/>, note: '서버에서만 값을 읽고 호출 결과를 React로 반환합니다. 변수명만 바꾸는 것으로는 충분하지 않고 실제로 서버 코드에서 읽어야 합니다.' },
      { label: 'VITE_로 화면에서 읽기', figure: <Flow left={Braces} from="VITE_KEY" right={Monitor} to="브라우저" caption="빌드"/>, note: 'Vite 기본 설정에서 import.meta.env.VITE_KEY를 화면 코드가 읽으면 그 값이 빌드 결과에 들어갑니다. 여기에 비밀값을 넣으면 노출됩니다.' },
    ],
  },
  'cred-key-restrictions': {
    tone: 'sky', title: '웹 지도 키 · 허용 조건', icon: Globe, question: '허용 사이트는 shop.example이고, 허용 API는 Maps JavaScript입니다. 어떤 요청이 통과할까요?',
    choices: [
      { label: '내 사이트의 지도', figure: <Rights rows={[[ '웹사이트 일치', true ],[ 'API 일치', true ]]}/>, note: '등록한 사이트에서 허용된 지도 API를 호출합니다. 두 사용처 제한을 모두 충족합니다.' },
      { label: '다른 사이트의 지도', figure: <Rights rows={[[ '웹사이트 일치', false ],[ 'API 일치', true ]]}/>, note: 'API는 일치하지만 요청 사이트가 허용 목록 밖입니다. 웹사이트 제한에 걸립니다.' },
      { label: '내 사이트의 다른 API', figure: <Rights rows={[[ '웹사이트 일치', true ],[ 'API 일치', false ]]}/>, note: '사이트는 일치하지만 요청한 API가 허용 목록 밖입니다. 이 키로는 해당 API를 호출할 수 없습니다.' },
    ],
  },
  'cred-bearer': {
    tone: 'mint', title: 'HTTPS · 보호된 자료 조회', icon: FileText, question: '유효한 예시 토큰을 요청에 어떻게 담을까요?',
    choices: [
      { label: 'Bearer 형식', figure: <HeaderText title="Authorization" value="Bearer DEMO_TOKEN"/>, note: '서버가 Bearer 방식과 토큰 값을 구분할 수 있습니다. 토큰의 유효성과 권한도 충족하면 자료를 반환합니다.' },
      { label: '토큰 값만', figure: <HeaderText title="Authorization" value="DEMO_TOKEN"/>, note: 'Bearer 인증을 요구하는 이 API는 방식 표시가 빠진 헤더를 인증 정보로 해석하지 못합니다.' },
      { label: '헤더 생략', figure: <HeaderText title="GET /report" value="인증 헤더 없음"/>, note: '보호된 자료 요청에 자격 증명이 없으므로 이 예시 API는 401 응답으로 인증을 요구합니다.' },
    ],
  },
}

function KeyRotation({ live }) {
  const [step, setStep] = useState(0)
  const steps = [
    ['기존 키로 운영', '새 키 발급', '서버가 첫 번째 키로 요청하고 있습니다. 정기 교체를 위해 기존 키에 유예 만료 시점을 정하고 새 키를 발급합니다.'],
    ['새 키 발급됨', '서버 전환·확인', '두 키가 잠시 유효합니다. 서버 설정을 새 키로 바꾸고 요청 성공을 확인하세요.'],
    ['새 키로 요청 성공', '기존 키 만료', '새 키로 서버 요청이 성공했습니다. 이전 배포에서 쓰던 키를 이제 종료할 수 있습니다.'],
    ['기존 키 만료됨', '다시 연습', '서버에는 새 키만 유효합니다. 만료된 기존 키로 보낸 요청은 인증에 실패합니다.'],
  ]
  const [title, action, note] = steps[step]
  return <div className={'cred-stage cred-ochre' + (live ? ' cred-live' : '')}><div className="cred-canvas">
    {live && <p className="cred-question">운영 중인 서버 키를 차례로 교체해 보세요.</p>}
    <Frame title="정기 키 교체" icon={RefreshCw}>
      <div className="cred-rotation"><span data-active={step < 3}><KeyRound/>기존 키<small>{step === 3 ? '만료' : '유효'}</small></span>
        <ArrowRight/><span data-active={step >= 1}><BadgeCheck/>새 키<small>{step === 0 ? '발급 전' : '유효'}</small></span></div>
    </Frame>
    {live && <><p className="cred-note" aria-live="polite"><b>{title}</b>{note}</p><div className="cred-options"><button type="button" onClick={() => setStep((step + 1) % steps.length)}>{action}</button></div></>}
  </div></div>
}

function Scenario({ spec, live }) {
  const [index, setIndex] = useState(0)
  const choice = spec.choices[index]
  return <div className={'cred-stage cred-' + spec.tone + (live ? ' cred-live' : '')}><div className="cred-canvas">
    {live && <p className="cred-question">{spec.question}</p>}
    <Frame title={spec.title} icon={spec.icon}>{choice.figure}</Frame>
    {live && <><div className="cred-options" role="group" aria-label={spec.question}>{spec.choices.map((option, i) =>
      <button type="button" key={option.label} aria-pressed={i === index} onClick={() => setIndex(i)}>{option.label}</button>)}</div>
      <p className="cred-note" aria-live="polite">{choice.note}</p></>}
  </div></div>
}

export default function CredentialExamples({ kind, live = false }) {
  if (kind === 'cred-rotation') return <KeyRotation live={live}/>
  const spec = scenarios[kind]
  return spec ? <Scenario key={kind} spec={spec} live={live}/> : null
}
