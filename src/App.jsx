import SlideGroupOptions from './SlideGroupOptions.jsx'
import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import {
  Archive, Bookmark, BookOpen, Check, ChevronDown, Copy, Download,
  Grid2X2, Layers3, LayoutGrid, List, MessageSquare,
  Globe2, FileCode, Calculator, Brackets, Smile, Binary, Paintbrush, Regex, Pilcrow, FileType, Activity,
  BrainCircuit, Shapes, Braces, FileCode2, Table2, ChartSpline, Megaphone, ShoppingBag, Languages, Music, History,
  Sheet, SwatchBook, Clapperboard, Plus, Route, Search, SlidersHorizontal, Sparkles, SquareCode, X, Atom, Database, GitBranch, ChartNoAxesColumnIncreasing, ExternalLink, MousePointer2, BriefcaseBusiness, FileText, Accessibility, Link2, Film, Camera, PenLine, AudioLines, Type, Palette, Orbit, Library, KeyRound, Cable, Workflow, Presentation, ArrowUpRight
} from 'lucide-react'
import { fields, fieldOf, fieldGroups, latest, latestTerms, previous, third, second, editions, groupOf, matchesFilter, slideTopics, slideTopicByGroup, uiCategories, terms } from './terms.js'
import { changeLibrary, initialLibrary, mergeLibrary, subscribeLibrary } from './library.js'
import SourceIndex from './SourceIndex.jsx'
import { guides } from './practice-guides.js'
import Editor from './Editor.jsx'
import Backup from './Backup.jsx'

const Preview = lazy(() => import('./Preview.jsx'))
const Recommend = lazy(() => import('./Recommend.jsx'))
const WorldExamples = lazy(() => import('./domains/WorldExamples.jsx'))
const AtlasExamples = lazy(() => import('./domains/AtlasExamples.jsx'))
const CodebookExamples = lazy(() => import('./domains/CodebookExamples.jsx'))
const TableLabExamples = lazy(() => import('./domains/TableLabExamples.jsx'))
const CommerceExamples = lazy(() => import('./domains/CommerceExamples.jsx'))
const PictExamples = lazy(() => import('./domains/PictExamples.jsx'))
const OfficeExamples = lazy(() => import('./domains/OfficeExamples.jsx'))
const MusicLabExamples = lazy(() => import('./domains/MusicLabExamples.jsx'))
const IntelligenceExamples = lazy(() => import('./domains/IntelligenceExamples.jsx'))
const FormulaExamples = lazy(() => import('./domains/FormulaExamples.jsx'))
const StyleLabExamples = lazy(() => import('./domains/StyleLabExamples.jsx'))
const StudioExamples = lazy(() => import('./domains/StudioExamples.jsx'))
const SpecimenExamples = lazy(() => import('./domains/SpecimenExamples.jsx'))
const PaletteExamples = lazy(() => import('./domains/PaletteExamples.jsx'))
const ShortcutExamples = lazy(() => import('./domains/ShortcutExamples.jsx'))
const ReactExamples = lazy(() => import('./domains/ReactExamples.jsx'))
const ApiExamples = lazy(() => import('./domains/ApiExamples.jsx'))
const ProductExamples = lazy(() => import('./domains/ProductExamples.jsx'))
const InteractionExamples = lazy(() => import('./domains/InteractionExamples.jsx'))
const AccessibilityExamples = lazy(() => import('./domains/AccessibilityExamples.jsx'))
const BlogExamples = lazy(() => import('./domains/BlogExamples.jsx'))
const TypographyExamples = lazy(() => import('./domains/TypographyExamples.jsx'))
const PracticeGuide = lazy(() => import('./PracticeGuide.jsx'))
const CredentialExamples = lazy(() => import('./domains/CredentialExamples.jsx'))
const IntegrationExamples = lazy(() => import('./domains/IntegrationExamples.jsx'))
const AutomationExamples = lazy(() => import('./domains/AutomationExamples.jsx'))
const SlideLayoutExamples = lazy(() => import('./domains/SlideLayoutExamples.jsx'))
const ChartAtlasExamples = lazy(() => import('./domains/ChartAtlasExamples.jsx'))
const StoryAtlasExamples = lazy(() => import('./domains/StoryAtlasExamples.jsx'))
const PptToolExamples = lazy(() => import('./domains/PptToolExamples.jsx'))
const NotationExamples = lazy(() => import('./domains/NotationExamples.jsx'))
const ShapeExamples = lazy(() => import('./domains/ShapeExamples.jsx'))
const DataVizExamples = lazy(() => import('./domains/DataVizExamples.jsx'))
const ArtworkExamples = lazy(() => import('./domains/ArtworkExamples.jsx'))
const LetteringExamples = lazy(() => import('./domains/LetteringExamples.jsx'))
const PlaybookExamples = lazy(() => import('./domains/PlaybookExamples.jsx'))
const SmartExamples = lazy(() => import('./domains/SmartExamples.jsx'))
const DeckMotionExamples = lazy(() => import('./domains/DeckMotionExamples.jsx'))
const GraphicExamples = lazy(() => import('./domains/GraphicExamples.jsx'))
const ConnectionLabExamples = lazy(() => import('./domains/ConnectionLabExamples.jsx'))
const StrategyLabExamples = lazy(() => import('./domains/StrategyLabExamples.jsx'))
const WorkflowLabExamples = lazy(() => import('./domains/WorkflowLabExamples.jsx'))
const SlideExamples = lazy(() => import('./domains/SlideExamples.jsx'))
const MotionExamples = lazy(() => import('./domains/MotionExamples.jsx'))
const FilmExamples = lazy(() => import('./domains/FilmExamples.jsx'))
const PostExamples = lazy(() => import('./domains/PostExamples.jsx'))
const GitExamples = lazy(() => import('./domains/GitExamples.jsx'))
const BusinessExamples = lazy(() => import('./domains/BusinessExamples.jsx'))
const WritingExamples = lazy(() => import('./domains/WritingExamples.jsx'))
const categoryIcons = { '전체': LayoutGrid, '입력 요소': SlidersHorizontal, '내비게이션': Route, '피드백': MessageSquare, '레이아웃·콘텐츠': Layers3, '개발 개념': SquareCode }
const fieldIcons = {
  [third]:History, '웹 효과':Sparkles, '그라디언트':Paintbrush, 'SVG 아이콘':Shapes, '디자인 색상':Palette, '이모지 확장':Smile,
  [second]:History, '웹 색상':Paintbrush, '현지화':Globe2, '단위 변환':Calculator, '이모지':Smile, '편집 기호':Pilcrow,
  '수학 기호':Binary, 'HTML':FileCode, 'HTTP 상태':Activity, '정규식':Regex, '마크다운':Brackets, '파일 형식':FileType,
  [previous]:History, '아이콘 디자인':Shapes, '음악 이론':Music, 'AI·머신러닝':BrainCircuit, '업무 영어':Languages,
  JavaScript:Braces, Python:FileCode2, SQL:Table2, '데이터 분석':ChartSpline, '디지털 마케팅':Megaphone, '이커머스':ShoppingBag,
  [latest]:Sparkles, '엑셀·시트':Sheet, '디자인 기법':SwatchBook, '영상·음향 효과':Clapperboard, 'PPT 디자인':Presentation, 'API 키·인증':KeyRound, 'API 연동':Cable, '업무 자동화':Workflow, '모션·포인터':Orbit, '영상 촬영':Camera, '영상 편집':Film, '색보정':Palette, '오디오':AudioLines, '블로그·출판':PenLine, '타이포그래피':Type, '인터랙션':MousePointer2, '경영·마케팅':BriefcaseBusiness, '사업계획서·문서':FileText, '웹 접근성':Accessibility, '전체': LayoutGrid, 'UI 디자인': Layers3, React: Atom, 'API·데이터': Database, 'Git·배포': GitBranch, '기획·분석': ChartNoAxesColumnIncreasing, '개발 개념': SquareCode }
const demosByField = {
  '아이콘 디자인':PictExamples, '음악 이론':MusicLabExamples, 'AI·머신러닝':IntelligenceExamples, '업무 영어':OfficeExamples,
  JavaScript:CodebookExamples, Python:CodebookExamples, SQL:TableLabExamples, '데이터 분석':TableLabExamples,
  '디지털 마케팅':CommerceExamples, '이커머스':CommerceExamples,
  '엑셀·시트':FormulaExamples, '디자인 기법':StyleLabExamples, '영상·음향 효과':StudioExamples, 'PPT 디자인':SlideExamples, 'API 키·인증':CredentialExamples, 'API 연동':IntegrationExamples, '업무 자동화':AutomationExamples, '모션·포인터':MotionExamples, '영상 촬영':FilmExamples, '영상 편집':FilmExamples, '색보정':PostExamples, '오디오':PostExamples, '블로그·출판':BlogExamples, '타이포그래피':TypographyExamples, '인터랙션':InteractionExamples, '경영·마케팅':BusinessExamples, '사업계획서·문서':WritingExamples, '웹 접근성':AccessibilityExamples, React: ReactExamples, 'API·데이터': ApiExamples, 'Git·배포': GitExamples, '기획·분석': ProductExamples }
const collectionsWithExamples = [
  ['world-', WorldExamples],
  ['atlas-', AtlasExamples],
  ['specimen-', SpecimenExamples], ['palette-', PaletteExamples], ['ppt-keys-', ShortcutExamples],
  ['notation-', NotationExamples], ['shape-atlas-', ShapeExamples], ['data-viz-', DataVizExamples],
  ['playbook-', PlaybookExamples],
  ['lettering-', LetteringExamples], ['smart-', SmartExamples], ['deck-motion-', DeckMotionExamples],
  ['artwork-', ArtworkExamples],
  ['deck-', SlideLayoutExamples], ['chart-atlas-', ChartAtlasExamples], ['story-atlas-', StoryAtlasExamples],
  ['ppt-tool-', PptToolExamples], ['graphic-', GraphicExamples], ['connect-lab-', ConnectionLabExamples],
  ['strategy-lab-', StrategyLabExamples], ['work-lab-', WorkflowLabExamples],
]
const exampleByKind = new Map(terms.map(term => [
  term.kind, collectionsWithExamples.find(([prefix]) => term.kind.startsWith(prefix))?.[1] || demosByField[fieldOf(term)]
]))
const fieldKeywords = {
  '아이콘 디자인':'Lucide pictogram svg icon', 'AI·머신러닝':'인공지능 AI 머신러닝 기계학습',
  '업무 영어':'비즈니스 영어 이메일 예문', '음악 이론':'작곡 음악이론',
  JavaScript:'JS 자바스크립트', Python:'파이썬', SQL:'SQLite 데이터베이스 쿼리', '데이터 분석':'pandas 판다스 데이터 분석',
  '디지털 마케팅':'온라인 광고', '이커머스':'전자상거래 쇼핑몰',
  '엑셀·시트':'구글 시트 스프레드시트 Google Sheets 함수 수식 Excel', '디자인 기법':'CSS 웹 스타일', '영상·음향 효과':'오디오 비디오 필터 FFmpeg', 'PPT 디자인':'슬라이드 파워포인트 피피티 발표자료 프레젠테이션 presentation powerpoint', 'API 키·인증':'api키 인증 자격증명 credentials', 'API 연동':'api연동 서비스 연결 통합', '업무 자동화':'자동화 워크플로우 노코드 workflow automation', '모션·포인터':'애니메이션 마우스 효과 커서', '영상 촬영':'영화 카메라 촬영감독 filmmaking', '영상 편집':'영화 컷 타임라인 편집', '색보정':'영상 컬러 그레이딩 color colour', '오디오':'영상 소리 믹싱 음향 사운드', '블로그·출판':'블로그 콘텐츠 글 발행', '타이포그래피':'폰트 글꼴 서체 활자', '인터랙션':'상호작용 마우스 터치 제스처', '경영·마케팅':'경영학 마케팅전략 비즈니스', '사업계획서·문서':'사업기획 창업 문서작성 보고서 글쓰기', '웹 접근성':'접근성 a11y' }
const builtinTerms = new Map(terms.map(term => [term.id, term]))
function fieldHash(field, group = '전체') {
  if (field === '전체') return '#dictionary'
  const base = field === latest ? '#new' : field === previous ? '#previous' : field === third ? '#third' : field === second ? '#second' : '#field/' + encodeURIComponent(field)
  return fieldGroups.has(field) && group !== '전체' ? base + '/' + encodeURIComponent(group) : base
}
const routes = new Map([...fields, ...editions.keys(), '개발 개념'].map(field => [fieldHash(field), {field}]))
for (const [field, groups] of fieldGroups) {
  const topics = field === 'PPT 디자인' ? slideTopics.map(([topic]) => topic) : []
  for (const group of [...groups, ...topics]) routes.set(fieldHash(field, group), {field, group})
}
// Earlier editions shared links under #new. Resolve those to the original group.
for (const field of [previous,second,third]) {
  for (const group of fieldGroups.get(field)) {
    const hash = fieldHash(latest, group)
    if (!routes.has(hash)) routes.set(hash, {field, group})
  }
}
const linkedField = () => routes.get(location.hash)?.field || '전체'
const linkedGroup = () => routes.get(location.hash)?.group || '전체'
function linkedDetail() {
  const id = location.hash.startsWith('#term/') ? location.hash.slice(6) : ''
  const guide = guides.find(item => location.hash === '#guide/' + item.slug)
  if (guide) return {type:'guide', slug:guide.slug}
  return builtinTerms.has(id) ? {type:'detail',id} : null
}
const norm = value => value.normalize('NFKC').toLocaleLowerCase().replace(/[\s·_-]+/g, '')
const tagStyles = {
  '웹 색상':'rose', '현지화':'green', '단위 변환':'violet', '이모지':'amber', '편집 기호':'blue', '수학 기호':'green',
  'HTML':'amber', 'HTTP 상태':'violet', '정규식':'blue', '마크다운':'green', '파일 형식':'rose',
  '아이콘 디자인':'green', '음악 이론':'violet', 'AI·머신러닝':'violet', '업무 영어':'blue',
  JavaScript:'amber', Python:'green', SQL:'blue', '데이터 분석':'green', '디지털 마케팅':'rose', '이커머스':'amber',
  '엑셀·시트':'green', '디자인 기법':'rose', '영상·음향 효과':'violet', 'PPT 디자인':'amber', 'API 키·인증':'green', 'API 연동':'blue', '업무 자동화':'violet', '모션·포인터':'violet', '영상 촬영':'green', '영상 편집':'blue', '색보정':'pink', '오디오':'violet', '블로그·출판':'amber', '타이포그래피':'rose', '인터랙션':'blue', '경영·마케팅':'green', '사업계획서·문서':'amber', '웹 접근성':'green', '입력 요소':'blue', '내비게이션':'amber', '피드백':'green', '레이아웃·콘텐츠':'violet', '개발 개념':'pink', React:'blue', 'API·데이터':'green', 'Git·배포':'violet', '기획·분석':'rose' }
const categoryStyle = value => tagStyles[value] || 'blue'

function CategoryTag({ category }) {
  return <span className={'category-tag ' + categoryStyle(category)}><i />{category}</span>
}

function Illustration({ term, live = false }) {
  if (term.image) return <div className="user-image-stage"><img src={term.image} alt={term.name + ' 예시 이미지'} /></div>
  if (term.kind === 'note') return <div className="note-stage"><div className="note-page"><BookOpen size={19} /><strong>{term.name}</strong><span /><span /></div></div>
  const Example = exampleByKind.get(term.kind) || Preview
  return <Suspense fallback={<div className="example-loading">{live ? '예시 준비 중…' : null}</div>}><Example kind={term.kind} live={live} /></Suspense>
}

function TermCard({ term, saved, open, bookmark }) {
  return <article className="term-card">
    <button className="card-open" onClick={open} aria-label={term.name + ' 상세 보기'}>
      <div className="card-illustration" aria-hidden="true"><Illustration term={term} /></div>
      <div className="card-copy">
        <h3>{term.name}</h3>
        {term.en && <span className="english-name" lang="en">{term.en}</span>}
        <span className="row-description">{term.description}</span>
        <CategoryTag category={term.category} />
      </div>
    </button>
    <button className={'bookmark-button icon-button' + (saved ? ' marked' : '')} aria-pressed={saved} aria-label={term.name + (saved ? ' 북마크 해제' : ' 북마크 추가')} title={saved ? '북마크 해제' : '북마크 추가'} onClick={bookmark}><Bookmark size={19} /></button>
  </article>
}

function Dialog({ title, children, onClose, detail = false, feedback }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = old; dialog.close() }
  }, [])
  return <dialog className={'dialog' + (detail ? ' detail-dialog' : '')} ref={ref} aria-labelledby="dialog-title"
    onCancel={e => { e.preventDefault(); onClose() }}
    onClick={e => { if (e.target === e.currentTarget) { const box = e.currentTarget.getBoundingClientRect(); if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) onClose() } }}>
    <div className="dialog-content">
      <div className="dialog-top"><h2 id="dialog-title">{title}</h2><button className="icon-button close-button" autoFocus onClick={onClose} aria-label="닫기"><X size={20} /></button></div>
      {children}
      {feedback && <div className="dialog-feedback" role="status">{feedback}</div>}
    </div>
  </dialog>
}

function Detail({ term, saved, bookmark, edit, remove, notify }) {
  const [confirm, setConfirm] = useState(false)
  const [copied, setCopied] = useState(false)
  const custom = term.id.startsWith('user-')
  async function copy() {
    try {
      await navigator.clipboard.writeText(term.prompt)
      setCopied(true)
    } catch { notify('복사 권한을 확인하거나 예문을 길게 눌러 복사해 주세요.') }
  }
  async function copyLink() {
    const link = new URL(location.href)
    link.hash = 'term/' + term.id
    try {
      await navigator.clipboard.writeText(link.href)
      notify('이 용어의 링크를 복사했어요.')
    } catch { notify('링크를 복사하지 못했어요. 브라우저의 클립보드 권한을 확인해 주세요.') }
  }
  return <>
    <div className="detail-intro"><div>{term.en && <span className="detail-en" lang="en">{term.en}</span>}<CategoryTag category={term.category} /></div>
      <span className="detail-actions">{!custom && <button className="compact-button" aria-label="용어 링크 복사" title="용어 링크 복사" onClick={copyLink}><Link2 size={16}/></button>}<button className={'compact-button' + (saved ? ' is-saved' : '')} aria-pressed={saved} onClick={bookmark}><Bookmark size={16} />{saved ? '북마크됨' : '북마크'}</button></span></div>
    <p className="definition">{term.description}</p>
    <div className="detail-example"><Illustration term={term} live /></div>
    {term.usage && <section className="detail-section"><h3><BookOpen size={17} />이럴 때 써요</h3><p>{term.usage}</p></section>}
    {term.prompt && <section className="prompt-block"><div><h3><Sparkles size={17} />AI 요청 예시</h3><button className="copy-button" onClick={copy}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? '복사됨' : '복사'}</button></div><p>{term.prompt}</p></section>}
    {guides.filter(guide => guide.terms.includes(term.id)).map(guide => <a className="detail-guide" key={guide.slug} href={'#guide/'+guide.slug}><BookOpen size={15}/>실습 · {guide.title}<ArrowUpRight size={14}/></a>)}
    {term.source && <a className="detail-source" href={term.source.url} target="_blank" rel="noreferrer"><BookOpen size={15} />{term.source.label}<ExternalLink size={13}/></a>}
    {custom && <div className="custom-tools">
      {confirm ? <><span>이 용어를 삭제할까요?</span><button className="text-action" onClick={() => setConfirm(false)}>취소</button><button className="text-action danger" onClick={remove}>삭제하기</button></> :
      <><button className="text-action" onClick={edit}>용어 수정</button><button className="text-action danger" onClick={() => setConfirm(true)}>삭제</button></>}
    </div>}
  </>
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy"><div className="eyebrow"><BookOpen size={15} strokeWidth={2.2} /> VISUAL DICTIONARY</div>
      <h1 id="hero-title">눈으로 보는 <br /><span>실무 용어 사전</span></h1>
      <p>49개 분야 · 15,944개 용어와 디자인 자료 <a href="#new" className="new-arrivals">신규 {latestTerms.length.toLocaleString('ko-KR')}개 보기</a></p>
      <a className="studio-entry" href="#recommend"><Sparkles size={16}/> 내 사이트에 맞는 효과 찾기 <ArrowUpRight size={16}/></a>
      <a className="guide-entry" href="#guide/ppt">실습 가이드 열기 <ArrowUpRight size={15}/></a>
    </div><img className="hero-art" src="/hero-art.webp" width="1325" height="715" alt="" fetchPriority="high" />
  </section>
}

export default function App() {
  const [library, setLibrary] = useState(initialLibrary)
  const [page, setPage] = useState(() => location.hash === '#shelf' ? 'shelf' : location.hash === '#recommend' ? 'recommend' : 'all')
  const [shelfFilter, setShelfFilter] = useState('전체')
  const [field, setField] = useState(linkedField)
  const [expandedFields, setExpandedFields] = useState(false)
  const [category, setCategory] = useState(linkedGroup)
  const [query, setQuery] = useState('')
  const [layout, setLayout] = useState('grid')
  const [limit, setLimit] = useState(12)
  const [modal, setModal] = useState(linkedDetail)
  const [notice, setNotice] = useState('')
  const timer = useRef(null)
  const search = useRef(null)
  const studio = page === 'recommend'
  const shelf = page === 'shelf'
  const all = useMemo(() => [...library.custom, ...terms], [library.custom])
  const searchIndex = useMemo(() => new Map(all.map(term => {
    const name = norm(term.name), en = norm(term.en || '')
    const keywords = term.keywords.map(norm)
    const text = norm([term.name, term.en, fieldOf(term), fieldKeywords[fieldOf(term)] || '', term.category,
      term.group || '', slideTopicByGroup.get(term.group) || '', term.description, term.usage || '', term.source?.label || '', ...term.keywords].join(' '))
    return [term.id, {name, en, keywords, text}]
  })), [all])
  const saved = useMemo(() => new Set(library.saved), [library.saved])
  const guide = modal?.type === 'guide' ? guides.find(item => item.slug === modal.slug) : null
  const active = modal?.id ? all.find(term => term.id === modal.id) : null

  useEffect(() => subscribeLibrary(setLibrary), [])
  useEffect(() => {
    const route = () => {
      setPage(location.hash === '#shelf' ? 'shelf' : location.hash === '#recommend' ? 'recommend' : 'all')
      setField(linkedField()); setCategory(linkedGroup()); setShelfFilter('전체'); setQuery(''); setLimit(12); setModal(linkedDetail())
      window.scrollTo({top: 0, behavior: 'instant'})
    }
    window.addEventListener('hashchange', route)
    return () => window.removeEventListener('hashchange', route)
  }, [])
  useEffect(() => {
    const hotkey = e => {
      if (!modal && e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)) {
        e.preventDefault(); search.current?.focus()
      }
    }
    window.addEventListener('keydown', hotkey)
    return () => window.removeEventListener('keydown', hotkey)
  }, [modal])
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => { if (modal?.id && !active) setModal(null) }, [modal, active])

  const collection = all.filter(t => {
    if (!shelf) return true
    if (shelfFilter === '북마크') return saved.has(t.id)
    if (shelfFilter === '직접 추가') return t.id.startsWith('user-')
    return saved.has(t.id) || t.id.startsWith('user-')
  })
  const fieldCounts = new Map()
  const groupCounts = new Map()
  for (const term of collection) {
    const label = fieldOf(term)
    const group = groupOf(field, term)
    if (group && (editions.has(field) || field === label)) groupCounts.set(group, (groupCounts.get(group) || 0) + 1)
    fieldCounts.set(label, (fieldCounts.get(label) || 0) + 1)
  }
  if (!shelf) editions.forEach((list, name) => fieldCounts.set(name, list.length))
  if (field === 'PPT 디자인') {
    for (const [topic, groups] of slideTopics) {
      groupCounts.set(topic, groups.reduce((sum, group) => sum + (groupCounts.get(group) || 0), 0))
    }
  }
  const activeTopic = field === 'PPT 디자인' ? (slideTopicByGroup.get(category) || category) : category
  const topicGroups = field === 'PPT 디자인' && slideTopics.find(([topic]) => topic === activeTopic)?.[1]
  const filterGroups = field === 'PPT 디자인' ? slideTopics.map(([topic]) => topic) : fieldGroups.get(field)
  const filterName = field === 'PPT 디자인' ? 'PPT 분류' : '세부 분류'
  const fieldFilters = ['전체', ...(!shelf ? [...editions.keys()] : []), ...fields, ...(fieldCounts.has('개발 개념') || field === '개발 개념' ? ['개발 개념'] : [])]
  const compact = ['전체', latest, third, second, previous, 'PPT 디자인', 'UI 디자인', '웹 효과', '그라디언트', 'SVG 아이콘']
  const visibleFields = expandedFields ? fieldFilters : fieldFilters.filter(f => f === field || compact.includes(f))
  const editionField = editions.has(field) && fieldGroups.has(category)
  const hasFilters = Boolean(query) || category !== '전체' || field !== '전체'
  const parts = query.trim().split(/\s+/).filter(Boolean).map(norm)
  const filtered = (editions.get(field) || collection).filter(t => {
    if (!matchesFilter(t, field, category)) return false
    if (!parts.length) return true
    const entry = searchIndex.get(t.id)
    return parts.every(part => entry.text.includes(part))
  })
  if (parts.length) {
    const needle = norm(query.trim())
    const rank = term => {
      const entry = searchIndex.get(term.id)
      if (entry.name === needle || entry.en === needle) return 0
      if (entry.keywords.includes(needle)) return 1
      if (entry.name.includes(needle) || entry.en.includes(needle)) return 2
      return 3
    }
    filtered.sort((a,b) => rank(a) - rank(b))
  }
  function notify(message) {
    clearTimeout(timer.current); setNotice(message)
    timer.current = setTimeout(() => setNotice(''), 3400)
  }
  function mutate(transform) {
    try { setLibrary(changeLibrary(transform)); return true }
    catch { notify('저장하지 못했어요. 브라우저의 저장 공간과 접근 설정을 확인해 주세요.'); return false }
  }
  function toggleSave(id) {
    mutate(current => ({...current, saved: current.saved.includes(id) ? current.saved.filter(x => x !== id) : [...current.saved, id]}))
  }
  function saveTerm(item) {
    const success = mutate(current => ({...current, custom: [item, ...current.custom.filter(t => t.id !== item.id)]}))
    if (success) { setModal({type:'detail', id:item.id}); notify('내 서가에 저장했어요.') }
    return success
  }
  function removeTerm(id) {
    if (mutate(current => ({...current, custom: current.custom.filter(t => t.id !== id), saved: current.saved.filter(x => x !== id)}))) {
      setModal(null); notify('용어를 삭제했어요.')
    }
  }
  function setFilter(value) { setCategory(value); setLimit(12) }
  function chooseGroup(value) {
    setFilter(value)
    if (!shelf) history.replaceState(null, '', fieldHash(field, value))
  }
  function chooseField(value) {
    setField(value); setFilter('전체')
    if (!shelf) {
      const hash = fieldHash(value)
      history.replaceState(null, '', location.pathname + location.search + hash)
    }
  }
  function setScope(value) { setShelfFilter(value); chooseField('전체') }
  function openModal(next) { setNotice(''); setModal(next) }
  function closeDetail() {
    if (linkedDetail()) history.replaceState(null, '', location.pathname + location.search + '#dictionary')
    setModal(null)
  }
  const clear = () => { chooseField('전체'); setQuery(''); setShelfFilter('전체') }
  return <>
    <header className="mast"><div className="container mast-inner">
      <a href="#dictionary" className="brand" aria-label="패턴서가 홈"><img src="/brand.svg" width="37" height="37" alt="" /><span>패턴서가</span></a>
      <nav className="topnav" aria-label="주 메뉴">
        <a href="#dictionary" aria-current={!shelf && !studio ? 'page' : undefined} title="용어 사전"><BookOpen size={17} /><span>용어 사전</span></a>
        <a href="#recommend" aria-current={studio ? 'page' : undefined}><Sparkles size={17}/><span>효과 추천</span></a>
        <a href="#shelf" aria-current={shelf ? 'page' : undefined} title="내 서가"><Bookmark size={17} /><span>내 서가</span></a>
      </nav>
      <button className="add-button" aria-label="용어 추가" title="용어 추가" onClick={() => openModal({type:'edit'})}><Plus size={17} strokeWidth={2.4} /> 용어 추가</button>
    </div></header>
    <main className="container main-content">
      {studio ? <Suspense fallback={<p>효과 준비 중…</p>}><Recommend saved={saved} save={toggleSave} detail={id=>openModal({type:'detail',id})}/></Suspense> : <>
      {!shelf ? <Hero /> : <section className="shelf-banner"><div className="shelf-symbol"><Archive size={28} /></div><div><h1>내 서가</h1><p>북마크한 용어와 직접 기록한 용어를 모아 봐요.</p></div><button className="compact-button backup-open" onClick={() => openModal({type:'backup'})}><Download size={16} /> 백업 관리</button></section>}
      <section className="catalog" aria-labelledby="catalog-title">
        <div className="catalog-heading"><div className="catalog-title"><h2 id="catalog-title">{shelf ? '내 용어' : '용어 둘러보기'}</h2><span className="total-count" aria-label={filtered.length + '개'}>{filtered.length}</span></div>
          <div className="catalog-tools"><button className="sources-open" onClick={() => openModal({type:'sources'})}><Library size={16}/>참고 자료</button>
          <div className="searchbox"><Search size={18} /><input ref={search} type="search" aria-label="용어 검색" placeholder="어떤 용어를 찾고 있나요?" value={query} onChange={e => {setQuery(e.target.value);setLimit(12)}} onKeyDown={e => {if(e.key === 'Escape') setQuery('')}} />
            {query ? <button aria-label="검색어 지우기" className="clear-search" onClick={() => {setQuery('');search.current.focus()}}><X size={14} /></button> : <kbd>/</kbd>}</div></div>
        </div>
        {shelf && <div className="shelf-scopes" role="group" aria-label="내 서가 종류">{['전체','북마크','직접 추가'].map(s => <button key={s} aria-pressed={s === shelfFilter} onClick={() => setScope(s)}>{s}</button>)}</div>}
        <div className="toolbar field-toolbar">
          <label className="field-select">분야
            <span><select aria-label="분야 선택" value={field} onChange={e => chooseField(e.target.value)}>{fieldFilters.map(f => <option key={f} value={f}>{f === '전체' ? '전체 분야' : f} · {f === '전체' ? collection.length : (fieldCounts.get(f) || 0)}개</option>)}</select><ChevronDown size={16}/></span>
          </label>
          <div className="field-strip" role="group" aria-label="분야 선택">{visibleFields.map(f => {
            const Icon = fieldIcons[f]
            const count = f === '전체' ? collection.length : fieldCounts.get(f) || 0
            return <button key={f} className="field-button" aria-pressed={f === field} onClick={() => chooseField(f)}><Icon size={16}/><span>{f}</span><small aria-label={count + '개'}>{count}</small></button>
          })}
            <button className="field-button field-more" aria-expanded={expandedFields} onClick={() => setExpandedFields(open => !open)}>
              <ChevronDown size={15}/>{expandedFields ? '분야 접기' : fields.length + '개 분야 모두 보기'}
            </button>
          </div>
          <div className="view-switch" role="group" aria-label="보기 방식"><button title="카드 보기" aria-label="카드 보기" aria-pressed={layout === 'grid'} onClick={() => setLayout('grid')}><Grid2X2 size={16} /></button><button title="목록 보기" aria-label="목록 보기" aria-pressed={layout === 'list'} onClick={() => setLayout('list')}><List size={17} /></button></div>
        </div>
        {field === 'UI 디자인' && <div className="subfilters" role="group" aria-label="UI 세부 분류">{['전체', ...uiCategories].map(f => {
          const Icon=categoryIcons[f]
          return <button key={f} className="filter" aria-pressed={f === category} onClick={() => setFilter(f)}><Icon size={13}/>{f === '전체' ? '모든 UI' : f}</button>
        })}</div>}
        {filterGroups && <>
          <label className="slide-group-picker">{filterName}<select aria-label={filterName} value={category} onChange={event => chooseGroup(event.target.value)}>
            <option value="전체">{field === latest ? '신규 전체' : editions.has(field) ? field + ' 전체' : '모든 ' + field} · {fieldCounts.get(field) || 0}개</option>
            <SlideGroupOptions field={field} counts={groupCounts} includeTopics/>
          </select></label>
          <div className="slide-filters" role="group" aria-label={field + ' 분류'}>
            <div className="subfilters">
              <button className="filter" aria-pressed={category === '전체'} onClick={() => chooseGroup('전체')}>{field === latest ? '신규 전체' : editions.has(field) ? field + ' 전체' : '모든 ' + field}<small>{fieldCounts.get(field) || 0}</small></button>
              {filterGroups.map(topic => <button key={topic} className="filter" aria-pressed={activeTopic === topic}
                onClick={() => chooseGroup(topic)}>{topic}<small>{groupCounts.get(topic) || 0}</small></button>)}
            </div>
            {topicGroups && <div className="subfilters slide-subgroups" role="group" aria-label={activeTopic + ' 세부 분류'}>
              <button className="filter" aria-pressed={category === activeTopic} onClick={() => chooseGroup(activeTopic)}>전체</button>
              {topicGroups.map(group => <button key={group} className="filter" aria-pressed={category === group}
                onClick={() => chooseGroup(group)}>{group}<small>{groupCounts.get(group) || 0}</small></button>)}
            </div>}
          </div>
        </>}
        {editionField && <button className="edition-drill" onClick={() => chooseField(category)}>
          {category} 세부 분류 {fieldGroups.get(category).length}개 보기 <ArrowUpRight size={15}/>
        </button>}
        {filtered.length ? <div className={'terms ' + layout}>{filtered.slice(0,limit).map(term => <TermCard key={term.id} term={term} saved={saved.has(term.id)} open={() => openModal({type:'detail',id:term.id})} bookmark={() => toggleSave(term.id)} />)}</div>
          : <div className="empty-state">{hasFilters ? <Search size={30}/> : <BookOpen size={30} />}<h3>{hasFilters ? '일치하는 용어가 없어요' : '아직 담아 둔 용어가 없어요'}</h3><p>{hasFilters ? '다른 이름이나 동의어로 검색해 보세요.' : '사전에서 북마크를 누르거나 나만의 용어를 추가해 보세요.'}</p>{hasFilters ? <button className="compact-button" onClick={clear}>검색과 필터 초기화</button> : <a className="compact-button" href="#dictionary">사전 둘러보기</a>}</div>}
        {filtered.length > limit && <div className="more-row"><button className="more-button" onClick={() => setLimit(limit + 12)}>용어 더 보기 <span>{Math.min(limit,filtered.length)} / {filtered.length}</span><ChevronDown size={15} /></button></div>}
      </section>
    </>} </main>
    <footer className="site-footer container"><div><img src="/brand.svg" alt="" width="21" height="21" /><strong>패턴서가</strong><span>Pattern Shelf</span></div><button onClick={() => openModal({type:'backup'})}>내 데이터 관리</button></footer>
    {modal?.type === 'detail' && active && <Dialog key={'detail'+active.id} title={active.name} detail feedback={notice} onClose={closeDetail}><Detail term={active} saved={saved.has(active.id)} bookmark={() => toggleSave(active.id)} edit={() => openModal({type:'edit',id:active.id})} remove={() => removeTerm(active.id)} notify={notify} /></Dialog>}
    {modal?.type === 'edit' && <Dialog key={'edit'+(active?.id || '')} title={active ? '용어 수정' : '새 용어 추가'} feedback={notice} onClose={() => setModal(active ? {type:'detail',id:active.id} : null)}><Editor term={active || undefined} onSave={saveTerm} onCancel={() => setModal(active ? {type:'detail',id:active.id} : null)} /></Dialog>}
    {guide && <Dialog key="guide" title="실습 가이드" onClose={closeDetail} feedback={notice}><Suspense fallback={<p>실습 준비 중…</p>}><PracticeGuide guide={guide} terms={builtinTerms} notify={notify} illustration={guide.demo && <Illustration key={guide.demo} term={builtinTerms.get(guide.demo)} live/>}/></Suspense></Dialog>}
    {modal?.type === 'sources' && <Dialog key="sources" title="참고 자료" onClose={() => setModal(null)}><SourceIndex initialField={field} initialGroup={category}/></Dialog>}
    {modal?.type === 'backup' && <Dialog key="backup" title="내 데이터 관리" feedback={notice} onClose={() => setModal(null)}><Backup library={library} onMerge={data => mutate(current => mergeLibrary(current,data))} notify={notify} /></Dialog>}
    {notice && !modal && <div className="app-notice" role="status">{notice}</div>}
  </>
}
