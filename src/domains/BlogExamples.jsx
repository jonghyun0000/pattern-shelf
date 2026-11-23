import React, { useState } from 'react'
import { BookOpen, CalendarDays, Check, ExternalLink, FileText, Folder, Link2, Rss, Search, Tag } from 'lucide-react'
import './publishing-examples.css'

function Options({labels,index,set}) {
  return <div className="pb-actions">{labels.map((label,i)=><button key={label} aria-pressed={index===i} onClick={()=>set(i)}>{label}</button>)}</div>
}
function Calendar({live}) {
  const [day,set]=useState(2)
  const names=['월','화','수','목','금']
  return <><div className="pb-card"><b><CalendarDays/>편집 일정</b><div className="pb-week">{names.map((d,i)=><div key={d} className={day===i?'on':''}><small>{d}</small><i>{i===day?'발행':i===0?'초안':'·'}</i></div>)}</div></div>
    {live && <label className="pb-input">발행 요일 <select value={day} onChange={e=>set(Number(e.target.value))}>{names.slice(1).map((d,i)=><option key={d} value={i+1}>{d}요일</option>)}</select></label>}</>
}
function Evergreen({live}) {
  const [month,set]=useState(0)
  return <><div className="pb-card"><b><FileText/>발행 후 {month ? '6개월' : '1주'}</b><div className="pb-editor-row"><span>삼각대 수평 가이드</span><em>참고 가능</em></div><div className="pb-editor-row"><span>이번 달 전시 공지</span><em className={month?'old':''}>{month?'행사 종료':'예정'}</em></div></div>
    {live && <Options labels={['1주 뒤','6개월 뒤']} index={month} set={set}/>}</>
}
function Audit({live}) {
  const [fixed,set]=useState(false)
  return <><div className="pb-card"><b><Check/>글 점검표</b><div className="pb-editor-row"><span>렌즈 가이드</span><em>유지</em></div><div className="pb-editor-row"><span>장비 대여 안내</span><em className={fixed?'':'old'}>{fixed?'수정 완료':'요금표 만료'}</em></div></div>
    {live && <><button onClick={()=>set(!fixed)}>{fixed?'점검 전으로':'요금표 갱신'}</button><p role="status">수정이 필요한 글 {fixed?'0':'1'}개</p></>}</>
}
function Linking({live,anchor=false}) {
  const [dest,setDest]=useState(false),[specific,setSpecific]=useState(1)
  const label=anchor && !specific?'여기':'초점 거리 비교'
  return <><div className="pb-card"><b><BookOpen/>{dest?'초점 거리 실습':'렌즈 입문'}</b><div className="pb-page-lines"><i/><i/></div>
    {dest ? <em>35mm · 85mm</em> : live ? <button className="pb-inline-link" onClick={()=>setDest(true)}><Link2/>{label}</button> : <span className="pb-inline-link"><Link2/>{label}</span>}</div>
    {live && (dest ? <button onClick={()=>setDest(false)}>입문 글로 돌아가기</button> : anchor ? <Options labels={['모호한 문구','목적지가 보이는 문구']} index={specific} set={setSpecific}/> : <p>본문 안의 링크를 눌러 같은 블로그의 실습 글로 이동해 보세요.</p>)}</>
}
function Permalink({live}) {
  const [revised,set]=useState(false)
  return <><div className="pb-card"><b><FileText/>{revised?'저녁 빛을 담는 방법':'노을 촬영 노트'}</b><div className="pb-address"><Link2/>/notes/sunset</div><div className="pb-page-lines"><i/><i/></div></div>
    {live && <><button onClick={()=>set(!revised)}>{revised?'이전 제목 보기':'글 제목 수정'}</button><p>같은 글을 가리키는 고유주소를 확인하세요.</p></>}</>
}
function Feed({live}) {
  const [count,set]=useState(live?1:2)
  const posts=['렌즈 선택 노트','야간 촬영 후기','첫 인터뷰 녹음']
  return <><div className="pb-card"><b><Rss/>구독 피드</b>{posts.slice(0,count).reverse().map((title,i)=><div className="pb-editor-row" key={title}><FileText/><span>{title}</span>{!i&&<em>최신</em>}</div>)}</div>
    {live && <button onClick={()=>set(count===3?1:count+1)}>{count===3?'첫 글로 초기화':'샘플 글 발행'}</button>}</>
}
function Taxonomy({live}) {
  const [filter,set]=useState(0)
  const posts=[['야간 거리 스냅','촬영','야간'],['낮 풍경 구도','촬영','주간'],['야간 색 보정','편집','야간']]
  const rows=posts.filter(([,category,tag])=>filter===0||(filter===1?category==='촬영':tag==='야간'))
  return <><div className="pb-card"><b>{filter===2?<Tag/>:<Folder/>}{['전체 글','분류 · 촬영','태그 · 야간'][filter]}</b>{rows.map(([title,cat,tag])=><div className="pb-editor-row" key={title}><span>{title}</span><small>{cat} · {tag}</small></div>)}</div>
    {live && <Options labels={['전체','촬영 분류','야간 태그']} index={filter} set={set}/>}</>
}
function Cluster({live}) {
  const [topic,set]=useState(0)
  const names=['전체 가이드','조명','마이크','편집']
  return <><div className="pb-card pb-cluster"><b className={topic===0?'marked':''}>인터뷰 촬영</b><div className="pb-branch"/><div>{names.slice(1).map((n,i)=><span key={n} className={topic===i+1?'marked':''}>{n}</span>)}</div></div>
    {live && <><Options labels={names} index={topic} set={set}/><p>{['전체 준비 과정을 안내하고 세부 글로 연결해요.','조명이 얼굴에 만드는 그림자를 다루는 세부 글이에요.','녹음 거리와 마이크 위치를 다루는 세부 글이에요.','질문과 답을 잇는 편집을 다루는 세부 글이에요.'][topic]}</p></>}</>
}
function Meta({live}) {
  const [version,set]=useState(1)
  return <><div className="pb-card pb-search"><small><Search/>검색 결과 예시</small><strong>야간 촬영 가이드</strong><span>{version?'삼각대를 세우고 셔터 속도를 바꿔 빛 궤적을 담는 방법.':'야간 촬영에 관한 글입니다.'}</span></div>
    {live && <><Options labels={['간단한 설명','구체적인 설명']} index={version} set={set}/><p>설명을 비교하는 모형이에요. 실제 검색 결과의 문구는 달라질 수 있어요.</p></>}</>
}
function OpenGraph({live}) {
  const [cover,set]=useState(0),[title,setTitle]=useState(0)
  return <><div className="pb-card pb-share"><div className={'pb-landscape sky-'+cover}><i/><span/></div><small>FIELD NOTES</small><b>{title?'해 질 무렵의 강변':'도시의 저녁 빛'}</b></div>
    {live && <div className="pb-actions"><button onClick={()=>set(1-cover)}>대표 이미지 변경</button><button onClick={()=>setTitle(1-title)}>공유 제목 변경</button></div>}</>
}
function Canonical({live}) {
  const [channel,set]=useState(0)
  return <><div className="pb-card"><b><ExternalLink/>유입 주소</b><code>/notes/lens?utm_source={channel?'social':'mail'}</code><div className="pb-address"><Link2/>대표 · /notes/lens</div></div>
    {live && <Options labels={['소식지로 유입','소셜로 유입']} index={channel} set={set}/>}</>
}

const scenes={'blog-calendar':Calendar,'blog-evergreen':Evergreen,'blog-audit':Audit,'blog-link':Linking,'blog-anchor':Linking,'blog-permalink':Permalink,'blog-rss':Feed,'blog-taxonomy':Taxonomy,'blog-cluster':Cluster,'blog-meta':Meta,'blog-og':OpenGraph,'blog-canonical':Canonical}
export default function BlogExamples({kind,live=false}) {
  const Scene=scenes[kind]
  return <div className={'pb-stage'+(live?' pb-live':'')}><Scene live={live} anchor={kind==='blog-anchor'}/></div>
}
