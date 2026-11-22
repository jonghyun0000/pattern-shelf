import React, { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import './previews.css'

export const previewOptions = [
  ['toggle', '토글'], ['modal', '모달'], ['toast', '토스트'], ['tabs', '탭'],
  ['accordion', '아코디언'], ['tooltip', '툴팁'], ['dropdown', '드롭다운'],
  ['breadcrumb', '브레드크럼'], ['pagination', '페이지네이션'], ['stepper', '스테퍼'],
  ['radio', '라디오 버튼'], ['checkbox', '체크박스'], ['slider', '슬라이더'],
  ['progress', '프로그레스 바'], ['skeleton', '스켈레톤'], ['badge', '배지'],
  ['carousel', '캐러셀'], ['card', '카드'], ['hero', '히어로 섹션'], ['drawer', '드로어'],
  ['search', '검색창'], ['avatar', '아바타'], ['empty', '빈 상태'], ['spinner', '스피너']
].map(([kind, label]) => ({ kind, label }))

const Live = createContext(false)

function Action({ onClick, label, pressed, expanded, disabled, className = '', children, ...events }) {
  const live = useContext(Live)
  return live
    ? <button type="button" className={'pv-action ' + className} onClick={onClick}
        disabled={disabled} aria-label={label} aria-pressed={pressed} aria-expanded={expanded} {...events}>{children}</button>
    : <span className={'pv-action ' + className}>{children}</span>
}

function Icon({ name, size = 16 }) {
  const shapes = {
    check: <path d="m5 12 4.5 4.5L19 7" />,
    down: <path d="m6 9 6 6 6-6" />,
    up: <path d="m6 15 6-6 6 6" />,
    right: <path d="m9 6 6 6-6 6" />,
    left: <path d="m15 6-6 6 6 6" />,
    close: <path d="m7 7 10 10M17 7 7 17" />,
    bell: <><path d="M5 16.5c2-2.5 2-4.5 2-7a5 5 0 0 1 10 0c0 2.5 0 4.5 2 7ZM10 20h4" /></>,
    star: <path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3L12 17.4l-5.6 3 1.1-6.3L3 9.6l6.2-.9Z" />,
    link: <><path d="m9 15 6-6m-5-1 2.5-2.5a4 4 0 1 1 6 6L16 14m-2 2-2.5 2.5a4 4 0 1 1-6-6L8 10" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5"/></>,
    home: <><path d="m3 11 9-7 9 7M6 10v10h12V10M10 20v-6h4v6"/></>,
    book: <><path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1ZM12 6v14"/></>,
    folder: <path d="M3 7h6l2 2h9v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1ZM3 8V6a1 1 0 0 1 1-1h5l2 2h8" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    layout: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></>,
    bookmark: <path d="M6 4h12v17l-6-4-6 4Z"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    layers: <><path d="m3 8 9-5 9 5-9 5ZM3 12l9 5 9-5M3 16l9 5 9-5"/></>,
    file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6m-6 4h4"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 17 5-5 4 4 3-3 5 5"/><circle cx="15" cy="9" r="1"/></>,
    box: <><path d="m3 8 9-5 9 5-9 5zm0 0v9l9 5 9-5V8m-9 5v9"/></>,
    rotate: <><path d="M19 10a7 7 0 1 0 .3 5M19 5v5h-5"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>
  }
  return <svg className="pv-icon" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>
}

function WindowBar() {
  return <span className="pv-windowbar"><i/><i/><i/></span>
}

function Toggle() {
  const [values, setValues] = useState([true, false])
  return <div className="pv-switch-pair">{values.map((on, i) =>
    <Action key={i} className={'pv-switch-control ' + (on ? 'pv-on' : '')} role="switch" aria-checked={on}
      label={(i ? '두 번째' : '첫 번째') + ' 스위치'} onClick={() => setValues(values.map((v, j) => i === j ? !v : v))}>
      <span className="pv-switch-track"><i/></span><span className="pv-switch-caption">{on ? 'ON' : 'OFF'}</span>
    </Action>)}</div>
}

function Modal() {
  const [open, setOpen] = useState(true)
  const [saved, setSaved] = useState(false)
  if (!open) return <div className="pv-vertical"><span className="pv-result" role="status">{saved ? '변경 내용을 저장했어요.' : '저장을 취소했어요.'}</span><Action className="pv-btn pv-primary" onClick={() => setOpen(true)}>모달 다시 열기</Action></div>
  return <div className="pv-surface pv-modal-box">
    <span className="pv-modal-symbol"><Icon name="file" size={17}/></span>
    <strong>변경 내용을 저장할까요?</strong><span className="pv-caption">작업한 내용을 보관합니다.</span>
    <span className="pv-modal-actions"><Action className="pv-btn pv-muted" onClick={() => { setSaved(false); setOpen(false) }}>취소</Action><Action className="pv-btn pv-primary" onClick={() => { setSaved(true); setOpen(false) }}>저장</Action></span>
  </div>
}

function Toast() {
  const live = useContext(Live)
  const [visible, setVisible] = useState(true)
  const timer = useRef()
  function show() {
    clearTimeout(timer.current)
    setVisible(true)
    timer.current = setTimeout(() => setVisible(false), 3000)
  }
  useEffect(() => {
    if (live) timer.current = setTimeout(() => setVisible(false), 3000)
    return () => clearTimeout(timer.current)
  }, [live])
  return <div className="pv-vertical">
    {visible && <div className="pv-surface pv-toast-msg" role={live ? 'status' : undefined}>
      <span className="pv-toast-icon"><Icon name="check" size={16}/></span>
      <span><strong>저장했어요!</strong><span className="pv-caption">변경 사항이 반영되었어요.</span></span>
      <Action className="pv-plain-icon" label="알림 닫기" onClick={() => setVisible(false)}><Icon name="close" size={12}/></Action>
    </div>}
    {live && <Action className="pv-demo-control" onClick={show}>토스트 띄우기</Action>}
  </div>
}

function moveChoice(event, current, count, select) {
  const targets = {
    ArrowLeft: (current + count - 1) % count,
    ArrowUp: (current + count - 1) % count,
    ArrowRight: (current + 1) % count,
    ArrowDown: (current + 1) % count,
    Home: 0,
    End: count - 1
  }
  if (!(event.key in targets)) return
  event.preventDefault()
  const next = targets[event.key]
  select(next)
  event.currentTarget.parentElement.children[next].focus()
}

function Tabs() {
  const live = useContext(Live)
  const base = useId()
  const [index, setIndex] = useState(0)
  const names = ['개요', '활동', '설정']
  return <div className="pv-surface pv-tabs-window"><WindowBar/>
    <span className="pv-tab-list" role={live ? 'tablist' : undefined} aria-label="프로젝트 정보">{names.map((name, i) => <Action key={name} className={i === index ? 'pv-selected' : ''} role="tab"
      id={base + '-tab-' + i} aria-selected={i === index} aria-controls={i === index ? base + '-panel' : undefined}
      tabIndex={i === index ? 0 : -1} onKeyDown={e => moveChoice(e, i, names.length, setIndex)} onClick={() => setIndex(i)}>{name}</Action>)}</span>
    <span className="pv-tab-content" role={live ? 'tabpanel' : undefined} id={base + '-panel'} aria-labelledby={base + '-tab-' + index}><span className={'pv-tab-art pv-art-' + index}><Icon name={['layout', 'layers', 'sun'][index]} size={16}/></span><span className="pv-tab-label"><b>{['프로젝트 개요', '최근 활동', '환경 설정'][index]}</b><span className="pv-line"/></span></span>
  </div>
}

function Accordion() {
  const [index, setIndex] = useState(0)
  const entries = [['사용 방법', '버튼을 눌러 시작하세요.'], ['자주 묻는 질문', '변경 사항은 저장됩니다.']]
  return <div className="pv-accordion">{entries.map(([name, detail], i) => <div key={name} className="pv-surface pv-accordion-item">
    <Action className="pv-accordion-head" expanded={index === i} onClick={() => setIndex(index === i ? -1 : i)}>{name}<Icon name={index === i ? 'up' : 'down'} size={12}/></Action>
    {index === i && <span className="pv-accordion-content">{detail}</span>}</div>)}</div>
}

function Tooltip() {
  const live = useContext(Live)
  const [index, setIndex] = useState(1)
  const [pinned, setPinned] = useState(false)
  const labels = ['화면 구성', '즐겨찾기에 추가', '링크 복사']
  return <div className="pv-tooltip-demo"><span className="pv-surface pv-toolbar">{['layout', 'star', 'link'].map((name, i) =>
    <span className="pv-tool-wrap" key={name}>
      {index === i && <span className="pv-tip" role={live ? 'tooltip' : undefined}>{labels[i]}</span>}
      <Action className={'pv-tool ' + (index === i ? 'pv-selected' : '')} label={labels[i]}
        onFocus={() => { setPinned(false); setIndex(i) }} onBlur={() => setIndex(-1)}
        onMouseEnter={() => { setPinned(false); setIndex(i) }} onMouseLeave={() => !pinned && setIndex(-1)}
        onClick={() => { setPinned(!pinned); setIndex(pinned ? -1 : i) }}
        onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); setPinned(false); setIndex(-1) } }}><Icon name={name} size={16}/></Action>
    </span>)}</span>{!live && <span className="pv-pointer"/>}</div>
}

function Dropdown() {
  const [open, setOpen] = useState(true)
  const [value, setValue] = useState(0)
  const labels = ['최신순', '이름순', '오래된순']
  return <div className="pv-dropdown">
    <Action className="pv-surface pv-select-trigger" expanded={open} label="정렬 기준 선택" onClick={() => setOpen(!open)}>{labels[value]}<Icon name="down" size={12}/></Action>
    {open && <span className="pv-surface pv-select-menu">{labels.map((label, i) => <Action key={label} className={i === value ? 'pv-selected' : ''} onClick={() => { setValue(i); setOpen(false) }}>{label}{i === value && <Icon name="check" size={12}/>}</Action>)}</span>}
  </div>
}

function Breadcrumb() {
  const [depth, setDepth] = useState(2)
  const names = ['홈', '라이브러리', '컴포넌트']
  return <div className="pv-vertical"><div className="pv-surface pv-crumbs">{names.slice(0, depth + 1).map((label, i) =>
    <React.Fragment key={label}>{i > 0 && <Icon name="right" size={11}/>}<Action className={depth === i ? 'pv-selected' : ''} label={label + ' 열기'} onClick={() => setDepth(i)}>{i === 0 ? <Icon name="home" size={15}/> : label}</Action></React.Fragment>)}</div>
    {depth < 2 && <Action className="pv-demo-control" onClick={() => setDepth(depth + 1)}>{names[depth + 1]} 열기</Action>}
  </div>
}

function Pagination() {
  const [page, setPage] = useState(2)
  return <div className="pv-surface pv-pages"><span className="pv-pages-lines"><i/><i/><i style={{width: (48 + page * 8) + '%'}}/></span>
    <span className="pv-pages-nav"><Action label="이전 페이지" disabled={page === 1} onClick={() => setPage(page - 1)}><Icon name="left" size={12}/></Action>
      {[1, 2, 3].map(i => <Action key={i} label={i + '페이지'} pressed={page === i} className={page === i ? 'pv-selected' : ''} onClick={() => setPage(i)}>{i}</Action>)}
      <Action label="다음 페이지" disabled={page === 3} onClick={() => setPage(page + 1)}><Icon name="right" size={12}/></Action></span>
  </div>
}

function Stepper() {
  const [step, setStep] = useState(1)
  return <div className="pv-surface pv-steps">{['주문', '결제', '완료'].map((name, i) => <Action key={i} pressed={i === step} className={i <= step ? 'pv-selected' : ''} onClick={() => setStep(i)}><i>{i < step ? <Icon name="check" size={12}/> : i + 1}</i>{name}</Action>)}</div>
}

function Choices({ multiple = false }) {
  const live = useContext(Live)
  const [values, setValues] = useState(multiple ? [0, 2] : [1])
  const labels = multiple ? ['이메일', '문자', '앱 푸시'] : ['밝게', '시스템 설정', '어둡게']
  return <div className="pv-surface pv-choices" role={live ? (multiple ? 'group' : 'radiogroup') : undefined} aria-label={multiple ? '알림 받기' : '화면 모드'}>{labels.map((name, i) => <Action key={i} className={values.includes(i) ? 'pv-selected' : ''}
    role={multiple ? 'checkbox' : 'radio'} aria-checked={values.includes(i)}
    tabIndex={multiple || values.includes(i) ? 0 : -1}
    onKeyDown={multiple ? undefined : e => moveChoice(e, i, labels.length, next => setValues([next]))} onClick={() => setValues(multiple ? (values.includes(i) ? values.filter(v => v !== i) : [...values, i]) : [i])}><i className={multiple ? 'pv-square' : 'pv-circle'}>{multiple && values.includes(i) && <Icon name="check" size={12}/>}</i>{name}</Action>)}</div>
}

function Slider() {
  const live = useContext(Live)
  const [value, setValue] = useState(65)
  return <div className="pv-surface pv-meter"><span className="pv-meter-head"><span><Icon name="sun" size={14}/> 밝기</span><b>{value}%</b></span>
    {live ? <input type="range" aria-label="밝기 조절" min="0" max="100" value={value} onChange={e => setValue(+e.target.value)} style={{'--pv-value': value + '%'}}/>
      : <span className="pv-range-rail"><i style={{width: value + '%'}}/><b style={{left: value + '%'}}/></span>}
  </div>
}

function Progress() {
  const [value, setValue] = useState(60)
  const live = useContext(Live)
  return <div className="pv-vertical"><div className="pv-surface pv-meter"><span className="pv-meter-head"><span>{value === 100 ? '업로드 완료' : '업로드 중'}</span><b>{value}%</b></span>
    <span className="pv-range-rail" role={live ? 'progressbar' : undefined} aria-label="업로드 진행률" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><i style={{width: value + '%'}}/></span></div>
    {live && <Action className="pv-demo-control" onClick={() => setValue(value >= 100 ? 0 : Math.min(100, value + 20))}>{value === 100 ? '다시 시작' : '20% 진행'}</Action>}</div>
}

function Skeleton() {
  const live = useContext(Live)
  const [loaded, setLoaded] = useState(false)
  const [revision, setRevision] = useState(0)
  useEffect(() => {
    if (!live) return
    const timer = setTimeout(() => setLoaded(true), 2400)
    return () => clearTimeout(timer)
  }, [live, revision])
  return <div className="pv-vertical"><div className={'pv-surface pv-skeleton ' + (loaded ? 'pv-loaded' : '')}>
    <i className="pv-skel-avatar">{loaded && '서'}</i><span>{loaded ? <><strong>서재 소식</strong><span className="pv-caption">새 용어를 추가했어요.</span></> : <><i/><i/></>}</span>
  </div>{live && <Action className="pv-demo-control" onClick={() => { setLoaded(false); setRevision(revision + 1) }}>다시 불러오기</Action>}</div>
}

function Badge() {
  const [count, setCount] = useState(3)
  const live = useContext(Live)
  return <div className="pv-vertical"><div className="pv-surface pv-badge-app"><Icon name="bell" size={35}/>{count > 0 && <b>{count}</b>}</div>
    {live && <Action className="pv-demo-control" onClick={() => setCount(count ? count - 1 : 3)}>{count ? '알림 한 개 읽기' : '알림 다시 받기'}</Action>}</div>
}

function Carousel() {
  const [slide, setSlide] = useState(1)
  return <div className="pv-carousel"><span className={'pv-slide pv-slide-' + slide}><span/><i/><b/></span>
    <Action className="pv-slide-prev" label="이전 슬라이드" onClick={() => setSlide((slide + 2) % 3)}><Icon name="left" size={12}/></Action>
    <Action className="pv-slide-next" label="다음 슬라이드" onClick={() => setSlide((slide + 1) % 3)}><Icon name="right" size={12}/></Action>
    <span className="pv-slide-dots">{[0, 1, 2].map(i => <Action key={i} label={(i + 1) + '번째 슬라이드'} pressed={slide === i} className={slide === i ? 'pv-selected' : ''} onClick={() => setSlide(i)}/>)}</span>
  </div>
}

function Card() {
  const [expanded, setExpanded] = useState(false)
  return <Action className="pv-surface pv-mini-card" expanded={expanded} onClick={() => setExpanded(!expanded)}>
    <span className="pv-cover"><i/><b/></span><span className="pv-card-copy"><strong>나의 프로젝트</strong><span className="pv-caption">{expanded ? '기획부터 배포까지 담은 기록' : '개발 노트'}</span></span>
  </Action>
}

function Hero() {
  const [start, setStart] = useState(false)
  return <div className="pv-surface pv-hero"><WindowBar/><span className="pv-hero-inner"><span className="pv-hero-words"><strong>{start ? '둘러볼까요?' : '새로운 시작'}</strong><span className="pv-line"/><Action className="pv-btn pv-primary" onClick={() => setStart(!start)}>{start ? '처음으로' : '시작하기'}</Action></span><span className="pv-hero-art"><i/><b/></span></span></div>
}

function Drawer() {
  const [open, setOpen] = useState(true)
  const [page, setPage] = useState('내 서재')
  return <div className="pv-surface pv-drawer"><WindowBar/><div className="pv-drawer-body"><Action label="메뉴 열기" className="pv-menu-btn" onClick={() => setOpen(true)}><Icon name="menu" size={14}/></Action>
    <span className="pv-drawer-page">{page}<span className="pv-line"/></span>
    {open && <div className="pv-drawer-panel"><span className="pv-drawer-title">메뉴 <Action label="메뉴 닫기" onClick={() => setOpen(false)}><Icon name="close" size={12}/></Action></span>
      {['내 서재', '북마크'].map((label, i) => <Action key={label} onClick={() => { setPage(label); setOpen(false) }}><Icon name={i ? 'bookmark' : 'book'} size={11}/>{label}</Action>)}</div>}
  </div></div>
}

function Search() {
  const live = useContext(Live)
  const [query, setQuery] = useState('모')
  const labels = ['모달', '모바일 메뉴', '토글', '체크박스', '툴팁']
  const results = labels.filter(t => t.includes(query.trim()))
  return <div className="pv-search"><span className="pv-surface pv-search-input"><Icon name="search" size={14}/>
    {live ? <input aria-label="예시 용어 검색" value={query} onChange={e => setQuery(e.target.value)} placeholder="용어 검색"/> : <span>{query}<i/></span>}
    {query && <Action label="검색어 지우기" onClick={() => setQuery('')}><Icon name="close" size={12}/></Action>}</span>
    <span className="pv-surface pv-search-results">{results.length ? results.slice(0,3).map(t => <Action key={t} onClick={() => setQuery(t)}><Icon name="search" size={10}/>{t}</Action>) : <span>검색 결과가 없어요.</span>}</span>
  </div>
}

function Avatar() {
  const [selected, setSelected] = useState(null)
  const names = ['김지우', '박하린', '윤도현']
  return <div className="pv-vertical"><div className="pv-avatars">{names.map((name, i) => <Action key={name} label={name + ' 프로필 보기'} pressed={selected === i} className={'pv-avatar-' + i + (selected === i ? ' pv-selected' : '')} onClick={() => setSelected(i)}>{name[0]}</Action>)}</div>
    {selected !== null && <span className="pv-result" role="status">{names[selected]}의 프로필</span>}</div>
}

function Empty() {
  const [filled, setFilled] = useState(false)
  return <div className="pv-surface pv-empty"><span className="pv-folder-icon"><Icon name={filled ? 'file' : 'folder'} size={25}/></span><strong>{filled ? '첫 번째 메모' : '아직 메모가 없어요'}</strong>
    <Action className="pv-btn pv-primary" onClick={() => setFilled(!filled)}>{filled ? '비우기' : '메모 추가'}</Action></div>
}

function Spinner() {
  const live = useContext(Live)
  const [done, setDone] = useState(false)
  const [revision, setRevision] = useState(0)
  useEffect(() => {
    if (!live) return
    const timer = setTimeout(() => setDone(true), 3200)
    return () => clearTimeout(timer)
  }, [live, revision])
  return <div className="pv-vertical"><div className="pv-surface pv-spinner"><span className={done ? 'pv-done' : 'pv-ring'}>{done && <Icon name="check" size={19}/>}</span><strong>{done ? '준비되었어요' : '불러오는 중'}</strong></div>
    {live && done && <Action className="pv-demo-control" onClick={() => { setDone(false); setRevision(revision + 1) }}>다시 실행</Action>}</div>
}

const demos = {
  toggle: Toggle, modal: Modal, toast: Toast, tabs: Tabs, accordion: Accordion, tooltip: Tooltip,
  dropdown: Dropdown, breadcrumb: Breadcrumb, pagination: Pagination, stepper: Stepper,
  radio: Choices, checkbox: () => <Choices multiple/>, slider: Slider, progress: Progress, skeleton: Skeleton,
  badge: Badge, carousel: Carousel, card: Card, hero: Hero, drawer: Drawer, search: Search,
  avatar: Avatar, empty: Empty, spinner: Spinner
}

export default function Preview({ kind, live = false }) {
  const Scene = demos[kind] || Card
  return <Live.Provider value={live}><div className={'pv-stage pv-' + (demos[kind] ? kind : 'card') + '-stage' + (live ? ' pv-live' : '')} aria-hidden={live ? undefined : true}>
    <div className="pv-canvas"><Scene key={kind}/></div>
  </div></Live.Provider>
}
