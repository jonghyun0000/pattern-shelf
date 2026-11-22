import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Archive, Bookmark, BookOpen, Check, ChevronDown, Copy, Download,
  Grid2X2, Layers3, LayoutGrid, List, MessageSquare,
  Plus, Route, Search, SlidersHorizontal, Sparkles, SquareCode, X
} from 'lucide-react'
import { categories, terms } from './terms.js'
import { changeLibrary, initialLibrary, mergeLibrary, subscribeLibrary } from './library.js'
import Preview from './Preview.jsx'
import Editor from './Editor.jsx'
import Backup from './Backup.jsx'

const categoryIcons = { '전체': LayoutGrid, '입력 요소': SlidersHorizontal, '내비게이션': Route, '피드백': MessageSquare, '레이아웃·콘텐츠': Layers3, '개발 개념': SquareCode }
const norm = value => value.normalize('NFKC').toLocaleLowerCase().replace(/[\s·_-]+/g, '')
const categoryStyle = value => ['blue', 'amber', 'green', 'violet', 'pink'][[...categories, '개발 개념'].indexOf(value)] || 'blue'

function CategoryTag({ category }) {
  return <span className={'category-tag ' + categoryStyle(category)}><i />{category}</span>
}

function Illustration({ term, live = false }) {
  if (term.image) return <div className="user-image-stage"><img src={term.image} alt={term.name + ' 예시 이미지'} /></div>
  if (term.kind === 'note') return <div className="note-stage"><div className="note-page"><BookOpen size={19} /><strong>{term.name}</strong><span /><span /></div></div>
  return <Preview kind={term.kind} live={live} />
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
  return <>
    <div className="detail-intro"><div>{term.en && <span className="detail-en" lang="en">{term.en}</span>}<CategoryTag category={term.category} /></div>
      <button className={'compact-button' + (saved ? ' is-saved' : '')} aria-pressed={saved} onClick={bookmark}><Bookmark size={16} />{saved ? '북마크됨' : '북마크'}</button></div>
    <p className="definition">{term.description}</p>
    <div className="detail-example"><Illustration term={term} live /></div>
    {term.usage && <section className="detail-section"><h3><BookOpen size={17} />이럴 때 써요</h3><p>{term.usage}</p></section>}
    {term.prompt && <section className="prompt-block"><div><h3><Sparkles size={17} />AI 요청 예시</h3><button className="copy-button" onClick={copy}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? '복사됨' : '복사'}</button></div><p>{term.prompt}</p></section>}
    {custom && <div className="custom-tools">
      {confirm ? <><span>이 용어를 삭제할까요?</span><button className="text-action" onClick={() => setConfirm(false)}>취소</button><button className="text-action danger" onClick={remove}>삭제하기</button></> :
      <><button className="text-action" onClick={edit}>용어 수정</button><button className="text-action danger" onClick={() => setConfirm(true)}>삭제</button></>}
    </div>}
  </>
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy"><div className="eyebrow"><BookOpen size={15} strokeWidth={2.2} /> VISUAL DICTIONARY</div>
      <h1 id="hero-title">눈으로 보는 <br /><span>개발 용어 사전</span></h1>
      <p>이름이 떠오르지 않는 UI, 예시로 찾고 내 서가에 담아 두세요.</p>
    </div><img className="hero-art" src="/hero-art.webp" width="1325" height="715" alt="" fetchPriority="high" />
  </section>
}

export default function App() {
  const [library, setLibrary] = useState(initialLibrary)
  const [page, setPage] = useState(() => location.hash === '#shelf' ? 'shelf' : 'all')
  const [shelfFilter, setShelfFilter] = useState('전체')
  const [category, setCategory] = useState('전체')
  const [query, setQuery] = useState('')
  const [layout, setLayout] = useState('grid')
  const [limit, setLimit] = useState(12)
  const [modal, setModal] = useState(null)
  const [notice, setNotice] = useState('')
  const timer = useRef(null)
  const search = useRef(null)
  const shelf = page === 'shelf'
  const all = useMemo(() => [...library.custom, ...terms], [library.custom])
  const saved = useMemo(() => new Set(library.saved), [library.saved])
  const active = modal?.id ? all.find(term => term.id === modal.id) : null

  useEffect(() => subscribeLibrary(setLibrary), [])
  useEffect(() => {
    const route = () => {
      setPage(location.hash === '#shelf' ? 'shelf' : 'all')
      setCategory('전체'); setShelfFilter('전체'); setQuery(''); setLimit(12); setModal(null)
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
  const filters = ['전체', ...categories, ...(collection.some(t => t.category === '개발 개념') ? ['개발 개념'] : [])]
  const parts = query.trim().split(/\s+/).filter(Boolean).map(norm)
  const filtered = collection.filter(t => {
    if (category !== '전체' && category !== t.category) return false
    const haystack = norm([t.name, t.en, t.category, t.description, ...t.keywords].join(' '))
    return parts.every(part => haystack.includes(part))
  })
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
  function setScope(value) { setShelfFilter(value); setFilter('전체') }
  function openModal(next) { setNotice(''); setModal(next) }
  const clear = () => { setFilter('전체'); setQuery(''); setShelfFilter('전체') }
  return <>
    <header className="mast"><div className="container mast-inner">
      <a href="#dictionary" className="brand" aria-label="패턴서가 홈"><img src="/brand.svg" width="37" height="37" alt="" /><span>패턴서가</span></a>
      <nav className="topnav" aria-label="주 메뉴">
        <a href="#dictionary" aria-current={!shelf ? 'page' : undefined} title="용어 사전"><BookOpen size={17} /><span>용어 사전</span></a>
        <a href="#shelf" aria-current={shelf ? 'page' : undefined} title="내 서가"><Bookmark size={17} /><span>내 서가</span></a>
      </nav>
      <button className="add-button" onClick={() => openModal({type:'edit'})}><Plus size={17} strokeWidth={2.4} /> 용어 추가</button>
    </div></header>
    <main className="container main-content">
      {!shelf ? <Hero /> : <section className="shelf-banner"><div className="shelf-symbol"><Archive size={28} /></div><div><h1>내 서가</h1><p>북마크한 용어와 직접 기록한 용어를 모아 봐요.</p></div><button className="compact-button backup-open" onClick={() => openModal({type:'backup'})}><Download size={16} /> 백업 관리</button></section>}
      <section className="catalog" aria-labelledby="catalog-title">
        <div className="catalog-heading"><div className="catalog-title"><h2 id="catalog-title">{shelf ? '내 용어' : '용어 둘러보기'}</h2><span className="total-count" aria-label={filtered.length + '개'}>{filtered.length}</span></div>
          <div className="searchbox"><Search size={18} /><input ref={search} type="search" aria-label="용어 검색" placeholder="어떤 용어를 찾고 있나요?" value={query} onChange={e => {setQuery(e.target.value);setLimit(12)}} onKeyDown={e => {if(e.key === 'Escape') setQuery('')}} />
            {query ? <button aria-label="검색어 지우기" className="clear-search" onClick={() => {setQuery('');search.current.focus()}}><X size={14} /></button> : <kbd>/</kbd>}</div>
        </div>
        {shelf && <div className="shelf-scopes" role="group" aria-label="내 서가 종류">{['전체','북마크','직접 추가'].map(s => <button key={s} aria-pressed={s === shelfFilter} onClick={() => setScope(s)}>{s}</button>)}</div>}
        <div className="toolbar"><div className="filter-strip" role="group" aria-label="카테고리">{filters.map(f => { const Icon=categoryIcons[f];return <button key={f} className="filter" aria-pressed={f === category} onClick={() => setFilter(f)}><Icon size={15} />{f}</button> })}</div>
          <div className="view-switch" role="group" aria-label="보기 방식"><button title="카드 보기" aria-label="카드 보기" aria-pressed={layout === 'grid'} onClick={() => setLayout('grid')}><Grid2X2 size={16} /></button><button title="목록 보기" aria-label="목록 보기" aria-pressed={layout === 'list'} onClick={() => setLayout('list')}><List size={17} /></button></div>
        </div>
        {filtered.length ? <div className={'terms ' + layout}>{filtered.slice(0,limit).map(term => <TermCard key={term.id} term={term} saved={saved.has(term.id)} open={() => openModal({type:'detail',id:term.id})} bookmark={() => toggleSave(term.id)} />)}</div>
          : <div className="empty-state">{query || category !== '전체' ? <Search size={30}/> : <BookOpen size={30} />}<h3>{query || category !== '전체' ? '일치하는 용어가 없어요' : '아직 담아 둔 용어가 없어요'}</h3><p>{query || category !== '전체' ? '다른 이름이나 동의어로 검색해 보세요.' : '사전에서 북마크를 누르거나 나만의 용어를 추가해 보세요.'}</p>{query || category !== '전체' ? <button className="compact-button" onClick={clear}>검색과 필터 초기화</button> : <a className="compact-button" href="#dictionary">사전 둘러보기</a>}</div>}
        {filtered.length > limit && <div className="more-row"><button className="more-button" onClick={() => setLimit(limit + 12)}>용어 더 보기 <span>{Math.min(limit,filtered.length)} / {filtered.length}</span><ChevronDown size={15} /></button></div>}
      </section>
    </main>
    <footer className="site-footer container"><div><img src="/brand.svg" alt="" width="21" height="21" /><strong>패턴서가</strong><span>Pattern Shelf</span></div><button onClick={() => openModal({type:'backup'})}>내 데이터 관리</button></footer>
    {modal?.type === 'detail' && active && <Dialog key={'detail'+active.id} title={active.name} detail feedback={notice} onClose={() => setModal(null)}><Detail term={active} saved={saved.has(active.id)} bookmark={() => toggleSave(active.id)} edit={() => openModal({type:'edit',id:active.id})} remove={() => removeTerm(active.id)} notify={notify} /></Dialog>}
    {modal?.type === 'edit' && <Dialog key={'edit'+(active?.id || '')} title={active ? '용어 수정' : '새 용어 추가'} feedback={notice} onClose={() => setModal(active ? {type:'detail',id:active.id} : null)}><Editor term={active || undefined} onSave={saveTerm} onCancel={() => setModal(active ? {type:'detail',id:active.id} : null)} /></Dialog>}
    {modal?.type === 'backup' && <Dialog key="backup" title="내 데이터 관리" feedback={notice} onClose={() => setModal(null)}><Backup library={library} onMerge={data => mutate(current => mergeLibrary(current,data))} notify={notify} /></Dialog>}
    {notice && !modal && <div className="app-notice" role="status">{notice}</div>}
  </>
}
