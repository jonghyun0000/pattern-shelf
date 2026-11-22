import React, { useState } from 'react'
import {
  Box, Braces, CircleCheck, CircleX, FileCode2, FolderOpen,
  GitBranch, GitMerge, GitPullRequest, Globe, History,
  Layers, Monitor, Search, TestTube2, Timer, Waypoints,
} from 'lucide-react'
import './git-examples.css'

function Label({ icon: Icon, children }) {
  return <span className="gx-label"><Icon aria-hidden="true" />{children}</span>
}

function Chip({ children, tone = 'neutral' }) {
  return <span className={'gx-chip gx-' + tone}>{children}</span>
}

function Commit({ step }) {
  const committed = step === 2
  return <>
    <div className="gx-line"><Label icon={FileCode2}>Search.jsx</Label><Chip tone={committed ? 'positive' : 'warm'}>{['변경됨', '스테이징', '기록됨'][step]}</Chip></div>
    <div className="gx-commit-track" aria-hidden="true"><i /><b /><i /><b className={!committed ? 'gx-ghost' : ''}/><i className={!committed ? 'gx-ghost' : 'gx-last'} /></div>
    <div className="gx-line gx-sub"><span>커밋 이력</span><strong>{committed ? '3개' : '2개'}</strong></div>
  </>
}

function BranchGraph({ merged, merging = false, step }) {
  const diverged = merging || step === 2
  return <svg className="gx-graph" viewBox="0 0 200 66" aria-hidden="true">
    <path className="gx-main-path" d={merging ? (merged ? 'M15 46 H182' : 'M15 46 H114') : 'M15 46 H92'} />
    {diverged && <path className="gx-work-path" d={merging ? 'M54 46 C79 46 74 15 101 15 H130' : 'M92 46 C117 46 112 15 139 15 H164'} />}
    {merged && <path className="gx-work-path" d="M130 15 C160 15 151 46 182 46" />}
    <circle cx="15" cy="46" r="5"/><circle cx={merging ? 54 : 92} cy="46" r="5"/>
    {merging && <circle cx="114" cy="46" r="5"/>}
    {diverged && <circle className="gx-work-node" cx={merging ? 130 : 164} cy="15" r="5"/>}
    {merged && <circle className="gx-join-node" cx="182" cy="46" r="6"/>}
    <text x="7" y="64">main</text>
    {diverged && <text x={merging ? 83 : 121} y="8">search</text>}
  </svg>
}

function Branch({ step }) {
  return <>
    <div className="gx-line"><Label icon={GitBranch}>브랜치</Label><Chip tone="purple">{step ? 'search' : 'main'}</Chip></div>
    <BranchGraph step={step}/>
    <div className="gx-line gx-sub"><span>main <b>A2</b></span>{step > 0 && <span>search <b>{step === 2 ? 'B1' : 'A2'}</b></span>}</div>
  </>
}

function Merge({ step }) {
  return <>
    <div className="gx-line"><Label icon={GitMerge}>main에 통합</Label><Chip tone={step ? 'positive' : 'warm'}>{step ? '병합 완료' : '병합 전'}</Chip></div>
    <BranchGraph merging merged={step === 1}/>
    <div className="gx-line gx-sub"><span>main</span><strong>{step ? 'M1 · 부모 2개' : 'A3'}</strong></div>
  </>
}

function PullRequest({ step }) {
  return <>
    <div className="gx-line"><Label icon={GitPullRequest}>PR #12</Label><Chip tone={step === 2 ? 'purple' : 'positive'}>{['검토 중', '승인됨', '병합됨'][step]}</Chip></div>
    <div className="gx-diff"><div><b>−</b> 찾아보기</div><div><b>+</b> 검색하기</div></div>
    <div className="gx-line gx-sub"><span>search → main</span><span>{step ? '승인 1' : '승인 0'}</span></div>
  </>
}

function Build({ step }) {
  return <>
    <div className="gx-line"><Label icon={Box}>빌드 결과</Label><Chip tone={step ? 'positive' : 'warm'}>{step ? '생성됨' : '준비'}</Chip></div>
    <div className="gx-build">
      <div><Braces aria-hidden="true"/><b>src/</b><small>App.jsx</small></div>
      <span className="gx-wire" aria-hidden="true"/>
      <div className={!step ? 'gx-idle' : ''}><FolderOpen aria-hidden="true"/><b>dist/</b><small>{step ? 'index.html' : '비어 있음'}</small></div>
    </div>
    <div className="gx-sub">{step ? 'dist/assets/에 JS 번들 생성' : '소스 파일 준비 완료'}</div>
  </>
}

function Preview({ step }) {
  return <>
    <div className="gx-line"><Label icon={Monitor}>{step ? '미리보기' : '운영'}</Label><Chip tone={step ? 'purple' : 'positive'}>{step ? 'search' : 'main'}</Chip></div>
    <div className={'gx-browser' + (step ? ' gx-browser-preview' : '')}>
      <div className="gx-address"><Globe aria-hidden="true"/><span>{step ? 'preview.example' : 'app.example'}</span></div>
      <div className="gx-sample-site"><Layers aria-hidden="true"/><b>내 서가</b></div>
      {step ? <div className="gx-sample-search"><Search aria-hidden="true"/> 용어 검색</div> : <div className="gx-site-lines"><i/><i/></div>}
    </div>
  </>
}

function CI({ step }) {
  const checked = step !== 0
  const good = step === 2
  const nodes = [
    { icon: checked ? CircleCheck : Timer, name: '설치', tone: checked ? 'positive' : 'neutral' },
    { icon: checked ? (good ? CircleCheck : CircleX) : TestTube2, name: '테스트', tone: checked ? (good ? 'positive' : 'negative') : 'neutral' },
    { icon: good ? CircleCheck : Box, name: '빌드', tone: good ? 'positive' : 'neutral' },
  ]
  return <>
    <div className="gx-line"><Label icon={Waypoints}>변경 검사</Label><Chip tone={checked ? (good ? 'positive' : 'negative') : 'neutral'}>{['대기', '실패', '통과'][step]}</Chip></div>
    <div className="gx-jobs">{nodes.map(({icon: Icon, name, tone}) => <div key={name} className={'gx-job gx-' + tone}><Icon aria-hidden="true"/><b>{name}</b></div>)}</div>
    <div className="gx-sub">{['새 커밋 대기 중', '검색 테스트 1개 실패', '모든 검사 통과'][step]}</div>
  </>
}

function Rollback({ step }) {
  const releases = [{ name: 'v1.2', state: '검색 오류' }, { name: 'v1.1', state: '검색 정상' }]
  return <>
    <div className="gx-line"><Label icon={History}>배포 이력</Label><Globe className="gx-minor-icon" aria-hidden="true"/></div>
    <div className="gx-releases">{releases.map((release, i) => <div key={release.name} className={step === i ? 'gx-current' : ''}>
      <span className="gx-release-dot"/><b>{release.name}</b><small>{release.state}</small>
      {step === i && <Chip tone="purple">운영</Chip>}
    </div>)}</div>
  </>
}

const demos = {
  'git-commit': {
    Scene: Commit, theme: 'peach', staticStep: 2,
    actions: ['파일 스테이징', '커밋 기록', '처음부터'],
    status: ['Search.jsx의 변경을 커밋에 담아 보세요.', '스테이징한 파일을 커밋할 수 있어요.', '“검색 버튼 추가” 커밋이 이력에 생겼어요.'],
  },
  'git-branch': {
    Scene: Branch, theme: 'lilac', staticStep: 2,
    actions: ['search 브랜치 만들기', 'search에서 커밋', '처음부터'],
    status: ['main이 가리키는 A2에서 작업을 시작해요.', '두 브랜치가 같은 커밋 A2를 가리켜요.', 'search만 B1로 이동하고 main은 A2에 있어요.'],
  },
  'git-merge': {
    Scene: Merge, theme: 'mint', staticStep: 1,
    actions: ['search를 main에 병합', '병합 전으로'],
    status: ['두 브랜치에 서로 다른 변경이 있어요.', 'main의 새 커밋 M1이 두 갈래 이력을 이어 줘요.'],
  },
  'git-pull-request': {
    Scene: PullRequest, theme: 'rose', staticStep: 0,
    actions: ['변경 승인', '승인한 변경 병합', '검토 다시 하기'],
    status: ['검색 버튼 문구의 변경을 검토해 보세요.', '승인을 받았어요. 이제 변경을 병합해 보세요.', '문구 변경이 main에 반영됐어요.'],
  },
  'dev-build': {
    Scene: Build, theme: 'sand', staticStep: 1,
    actions: ['빌드 실행', '빌드 전으로'],
    status: ['React 소스를 배포 파일로 만들어 보세요.', '브라우저가 읽을 HTML과 JS 번들이 준비됐어요.'],
  },
  'dev-preview': {
    Scene: Preview, theme: 'sky', staticStep: 1,
    actions: ['미리보기 열기', '운영 화면 보기'],
    status: ['현재 운영 주소의 화면을 보고 있어요.', '검색창이 추가된 별도 주소의 화면이에요.'],
  },
  'dev-ci': {
    Scene: CI, theme: 'lime', staticStep: 1,
    actions: ['커밋 검사 실행', '수정본으로 재검사', '처음부터'],
    status: ['설치, 테스트, 빌드를 차례로 검사해요.', '테스트 실패로 빌드가 실행되지 않았어요.', '수정본이 테스트와 빌드를 모두 통과했어요.'],
  },
  'dev-rollback': {
    Scene: Rollback, theme: 'lavender', staticStep: 1,
    actions: ['v1.1로 롤백', '예시 초기화'],
    status: ['현재 운영 중인 v1.2에서 검색 오류가 발생했어요.', '운영 주소가 정상 버전인 v1.1을 가리켜요.'],
  },
}

function Example({ demo, live }) {
  const [progress, setProgress] = useState(0)
  const step = live ? progress : demo.staticStep
  const Scene = demo.Scene
  return <div className={'gx-example gx-' + demo.theme + (live ? ' gx-live' : '')}>
    <div className="gx-paper"><Scene step={step}/></div>
    {live && <div className="gx-controls"><p role="status">{demo.status[step]}</p>
      <button type="button" onClick={() => setProgress((step + 1) % demo.actions.length)}>{demo.actions[step]}</button>
    </div>}
  </div>
}

export default function GitExamples({ kind, live = false }) {
  const demo = demos[kind]
  return demo ? <Example key={kind} demo={demo} live={live}/> : null
}
