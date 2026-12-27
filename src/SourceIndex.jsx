import SlideGroupOptions from './SlideGroupOptions.jsx'
import React, {useState} from 'react'
import { ExternalLink, Search } from 'lucide-react'
import { terms, fields, fieldOf, fieldGroups, editions, slideTopics, matchesFilter } from './terms.js'

const byUrl = new Map()
for (const term of terms) {
  if (!term.source) continue
  const {label,url} = term.source
  const entry = byUrl.get(url) || {label,url,host:new URL(url).hostname.replace(/^www\./,''),terms:[]}
  entry.terms.push(term)
  byUrl.set(url,entry)
}
const articles = [...byUrl.values()]
const norm = s => s.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
export default function SourceIndex({initialField, initialGroup}) {
  const [field,setField] = useState(editions.has(initialField) || fields.includes(initialField) ? initialField : '전체')
  const [group,setGroup] = useState(fieldGroups.get(field)?.includes(initialGroup) || slideTopics.some(([topic]) => topic === initialGroup) ? initialGroup : '전체')
  const [query,setQuery] = useState('')
  const [limit,setLimit] = useState(18)
  const words = query.trim().split(/\s+/).filter(Boolean).map(norm)
  const matchesScope = term => matchesFilter(term, field, group)
  function names(article){
    const visible=article.terms.filter(matchesScope)
    return visible.slice(0,8).map(t=>t.name).join(' · ')+(visible.length>8?' 외 '+(visible.length-8).toLocaleString('ko-KR')+'개':'')
  }
  const list = articles.filter(a => {
    const relevant = a.terms.filter(matchesScope)
    if (!relevant.length) return false
    if(!words.length)return true
    const hay = norm([a.label,a.host,...relevant.flatMap(t=>[t.name,t.en,...t.keywords])].join(' '))
    return words.every(w=>hay.includes(w))
  })
  return <section className="source-index">
    <div className="source-controls"><label><span>자료 검색</span><div><Search size={15}/><input type="search" value={query} placeholder="저자, 매체, 용어" onChange={e=>{setQuery(e.target.value);setLimit(18)}}/></div></label>
      <label><span>분야</span><select value={field} onChange={e=>{setField(e.target.value);setGroup('전체');setLimit(18)}}>{['전체',...editions.keys(),...fields.filter(f=>articles.some(a=>a.terms.some(t=>fieldOf(t)===f)))].map(f=><option key={f}>{f}</option>)}</select></label></div>
    {fieldGroups.has(field) && <label className="source-topic">{field === 'PPT 디자인' ? 'PPT 분류' : '세부 분류'}<select aria-label={field === 'PPT 디자인' ? 'PPT 분류' : '세부 분류'} value={group} onChange={e=>{setGroup(e.target.value);setLimit(18)}}>
        <option>전체</option><SlideGroupOptions field={field} includeTopics/></select></label>}
    <p className="source-count" role="status">원문 {list.length}개</p>
    <ul className="source-list">{list.slice(0,limit).map(a=><li key={a.url}><a href={a.url} target="_blank" rel="noreferrer"><small>{a.host}</small><strong>{a.label} <ExternalLink size={13} aria-label="새 창"/></strong><span>{names(a)}</span></a></li>)}</ul>
    {list.length===0 && <p className="source-none">다른 저자나 용어로 검색해 보세요.</p>}
    {list.length>limit && <button className="compact-button" onClick={()=>setLimit(n=>n+30)}>원문 더 보기</button>}
  </section>
}
