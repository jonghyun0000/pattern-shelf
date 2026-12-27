import React, {useState} from 'react'
import {Copy, ArrowRight, File, FileCode2, ArrowLeftRight} from 'lucide-react'
import {atlasCollections, contrast, statusTerms, unitTerms} from './atlas-terms.js'
import './atlas-examples.css'

const byId = new Map(atlasCollections.flat().map(t=>[t.kind,t]))
const glyph = t => t.atlas.sign
const number = value => String(Number(value.toPrecision(10)))
const unit = t => t.atlas.abbr
const inkChoice = ['#000000','#FFFFFF']
const encode = sign => Array.from(sign,x=>'U+'+x.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ')

function CopyBar({items}) {
  const [message,setMessage]=useState('')
  async function copy(label,value) {
    try {
      await navigator.clipboard.writeText(value)
      setMessage(label+' 완료')
    } catch { setMessage('직접 선택해 복사하세요 · '+value) }
  }
  return <div className="at-copy">{items.map(([label,value])=>
    <button key={label} onClick={()=>copy(label,value)}><Copy size={13}/>{label}</button>)}
    {message && <small role="status">{message}</small>}</div>
}

function Color({d,live}) {
  const [ink,setInk]=useState(d.ink)
  const [text,setText]=useState('한글 Aa')
  const ratio=contrast(d.hex,ink)
  return <>
    <div className="at-color" style={{color:ink,background:d.hex}}><strong>{text}</strong><span>{d.hex}</span></div>
    {live && <>
      <label>견본 문구<input value={text} maxLength={24} onChange={e=>setText(e.target.value)}/></label>
      <div className="at-tabs">{inkChoice.map((v,i)=><button key={v} aria-pressed={ink===v} onClick={()=>setInk(v)}>{i?'흰 글자':'검은 글자'}</button>)}
        <input type="color" value={ink} aria-label="글자색 선택" onChange={e=>setInk(e.target.value)}/></div>
      <span aria-live="polite">대비 {ratio.toFixed(2)} : 1 · 일반 글자 AA {ratio>=4.5?'충족':'미달'}</span>
      <small>{d.rgb}{d.aliases.length?' · 같은 색 '+d.aliases.join(' / '):''}</small>
      <CopyBar items={[['HEX 복사',d.hex],['RGB 복사',d.rgb],['CSS 복사','background-color: '+d.css+'; color: '+ink+';']]}/>
    </>}
  </>
}

function conversion(value,from,to) {
  const scale = row => row.atlas.factor * (row.group==='인쇄 치수' ? 0.0254 : 1)
  return (value*scale(from)+from.atlas.offset-to.atlas.offset)/scale(to)
}
function Units({t,live}) {
  const choices=unitTerms.filter(row=>row.group===t.group || (t.group==='인쇄 치수' && ['mm','in'].includes(unit(row))))
  const [a,setA]=useState(t)
  const [b,setB]=useState(choices.find(v=>v!==t))
  const [value,setValue]=useState(t.group==='온도'?'25':'1')
  const amount=Number(value)
  const valid=value!=='' && Number.isFinite(conversion(amount,a,b)) && (t.group!=='온도'||amount*a.atlas.factor+a.atlas.offset>=-1e-9)
  const result=valid?number(conversion(amount,a,b)):'—'
  const display=(n,u)=><div><b>{n}</b><small>{unit(u)}</small></div>
  return <>
    <div className="at-unit">{display(value||'—',a)}<ArrowRight size={16}/>{display(result,b)}</div>
    {live && <>
      <label>입력값<input type="number" step="any" value={value} onChange={e=>setValue(e.target.value)}/></label>
      <div className="at-select">
        <select aria-label="기준 단위" value={a.id} onChange={e=>setA(byId.get(e.target.value))}>{choices.map(v=><option key={v.id} value={v.id}>{v.name}</option>)}</select>
        <button aria-label="단위 맞바꾸기" onClick={()=>{setA(b);setB(a);if(valid)setValue(result)}}><ArrowLeftRight size={16}/></button>
        <select aria-label="결과 단위" value={b.id} onChange={e=>setB(byId.get(e.target.value))}>{choices.map(v=><option key={v.id} value={v.id}>{v.name}</option>)}</select>
      </div>
      <small>{valid?'1 '+unit(a)+' ≈ '+number(conversion(1,a,b))+' '+unit(b)+' · 최대 유효숫자 10자리':'변환 가능한 값을 입력하세요.'}</small>
      {valid && <CopyBar items={[['결과 복사',result],['단위 포함 복사',result+' '+unit(b)]]}/>}
    </>}
  </>
}

function Sign({t,live}) {
  const sign=glyph(t)
  const {sample,place,usage}=t.atlas
  const [text,setText]=useState(sample || usage)
  const line=sample?text:sign+' '+text
  return <>
    <div className="at-symbol"><b>{sign}</b><span>{sample?line:place}</span></div>
    {live && <>
      <label>{sample?'문장 편집':'문구 입력'}<input value={text} onChange={e=>setText(e.target.value)} maxLength={90}/></label>
      {!sample&&<strong>{line}</strong>}
      <code>{encode(sign)}</code>
      <CopyBar items={[['문자 복사',sign],['문구 복사',line],['코드값 복사',encode(sign)]]}/>
    </>}
  </>
}

function Format({d,live}) {
  const [filename,setName]=useState('sample.'+d.ext)
  const [mode,setMode]=useState(0)
  const code=['Content-Type: '+d.mime,'<input type="file" accept=".'+d.ext+','+d.mime+'">'][mode]
  return <>
    <div className="at-file"><File size={40}/><b>.{d.ext}</b><span>{d.mime}</span></div>
    {live && <>
      <label>파일 이름으로 확인<input value={filename} onChange={e=>setName(e.target.value)} maxLength={80}/></label>
      <small>{filename.toLowerCase().endsWith('.'+d.ext)?'예시 확장자와 일치합니다.':'다른 확장자입니다.'} 파일 내용은 검사하지 않습니다.</small>
      <div className="at-tabs">{['HTTP 응답','파일 선택창'].map((s,i)=><button aria-pressed={mode===i} key={s} onClick={()=>setMode(i)}>{s}</button>)}</div>
      <code>{code}</code>
      <CopyBar items={[['MIME 복사',d.mime],['예시 복사',code]]}/>
    </>}
  </>
}

const related={200:201,201:202,202:204,301:302,302:307,307:308,400:422,401:403,403:401,404:410,410:404,409:412,412:428,500:503,502:504,504:502}
function Http({t,d,live}) {
  const next=statusTerms.find(row=>row.atlas.number===related[d.number])||statusTerms.find(row=>row.group===t.group&&t!==row)
  const [other,setOther]=useState(next)
  return <>
    <div className={'at-http at-h'+Math.floor(d.number/100)}><small>HTTP</small><b>{d.number}</b><span>{d.reason}</span></div>
    {live && <>
      <span>{d.example}</span>
      <label>다른 응답과 비교<select value={other.id} onChange={e=>setOther(byId.get(e.target.value))}>{statusTerms.filter(v=>v!==t).map(row=><option value={row.id} key={row.id}>{row.name}</option>)}</select></label>
      <div className="at-paper"><b>{other.en}</b><p>{other.description}</p>{other.usage}</div>
      <CopyBar items={[['응답 코드 복사',String(d.number)]]}/>
    </>}
  </>
}

function Matcher({d,live}) {
  const [input,setInput]=useState(d.sample)
  const matches=Array.from(input.matchAll(new RegExp(d.pattern,'gu')))
  const parts=[]
  let last=0
  for(const m of matches) {
    parts.push(input.slice(last,m.index),<mark key={m.index}>{m[0].replaceAll('\t','⇥').replaceAll('\n','↵').replaceAll(' ','␣')}</mark>)
    last=m.index+m[0].length
  }
  parts.push(input.slice(last))
  return <>
    <div className="at-re"><code>/{d.pattern}/gu</code><div>{parts}</div></div>
    {live && <>
      <label>검사할 문장<textarea maxLength="240" value={input} rows={2} onChange={e=>setInput(e.target.value)}/></label>
      <div className="at-tabs"><b aria-live="polite">{matches.length}개 일치</b>
        <button onClick={()=>setInput(d.sample)}>예문 복원</button></div>
      {matches[0]?.length>1 && <code>첫 일치의 그룹 · {matches[0].slice(1).join(' / ')}</code>}
      <CopyBar items={[['패턴 복사',d.pattern],['JS 복사','/'+d.pattern.replaceAll('/','\\/')+'/gu']]}/>
    </>}
  </>
}

const frameStyle = '<style>body{margin:0;display:grid;place-content:center;min-height:108px;overflow-wrap:anywhere;color:#253842;font:16px/1.45 system-ui;text-align:center}body *{max-width:100%;box-sizing:border-box}p,h1,h2,h3,ul,ol,menu,figure,dl{margin:4px}button,select,input,textarea{font:inherit}table{border-collapse:collapse}td,th{border:1px solid #bccdc9;padding:5px 10px}dialog{position:static}kbd,code{background:#f4efd9;padding:3px}hr{width:100%}a{color:#137061;pointer-events:none}</style>'
function Markup({d,live}) {
  const [visible,setVisible]=useState(true)
  const html=d.type==='html'
  const source=html?d.html:d.raw
  if(!live)return <div className="at-mini-code"><small><FileCode2 size={14}/>{html?'HTML':'Markdown'}</small>
    <strong>{html?'<'+d.tag+'>':source}</strong></div>
  return <>
    <code className="at-code">{source}</code>
    {visible && (d.placeholder?<div className="at-paper"><small>설정 또는 예시 값</small><p>{d.placeholder}</p></div>:
      <iframe sandbox="" title="렌더링 결과" srcDoc={frameStyle+(html?source:d.output)} />)}
    <div className="at-tabs"><button aria-expanded={visible} onClick={()=>setVisible(!visible)}>{visible?'결과 숨기기':'결과 표시'}</button></div>
    <CopyBar items={html?[['HTML 복사',source]]:[['원문 복사',source],['HTML 복사',d.output]]}/>
  </>
}

function Locale({d,live}) {
  const [date,setDate]=useState('2026-12-28')
  const [currency,setCurrency]=useState('KRW')
  const [amount,setAmount]=useState('1234567.89')
  const lang=Intl.DateTimeFormat.supportedLocalesOf(d.tag).length ? d.tag : 'ko-KR'
  const preview = tag=><div className="at-region" lang={tag} dir="auto"><small>{tag}</small>
    <b>{date?new Intl.DateTimeFormat(tag,{dateStyle:'long',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z')):'—'}</b>
    <span>{amount?new Intl.NumberFormat(tag,{style:'currency',currency}).format(Number(amount)):'—'}</span>
  </div>
  return <>
    {preview(lang)}
    {live && <>
      {lang!==d.tag&&<small>이 브라우저가 지원하지 않아 한국어로 표시합니다.</small>}
      <label>날짜<input type="date" value={date} max="9999-12-31" onChange={e=>setDate(e.target.validity.valid?e.target.value:'')}/></label>
      <label>표시 금액<input type="number" step="any" value={amount} onChange={e=>setAmount(e.target.value)}/></label>
      <div className="at-tabs">{['KRW','USD','EUR','JPY'].map(c=><button key={c} aria-pressed={currency===c} onClick={()=>setCurrency(c)}>{c}</button>)}</div>
      <small>표기 비교 · 통화 기호와 반올림만 변경하며 환산하지 않습니다.</small>
      {preview(lang==='ko-KR'?'en-US':'ko-KR')}
      <CopyBar items={[['태그 복사',d.tag],['Intl 코드 복사',"new Intl.NumberFormat('"+d.tag+"', {style:'currency', currency:'"+currency+"'}).format("+(amount||'0')+")"]]}/>
    </>}
  </>
}

const demos={color:Color,unit:Units,sign:Sign,emoji:Sign,format:Format,status:Http,regex:Matcher,md:Markup,html:Markup,locale:Locale}
export default function AtlasExamples({kind,live}) {
  const t=byId.get(kind)
  const Demo=demos[t.atlas.type]
  return <div className={'at-stage at-'+t.atlas.type+(live?' at-live':' at-thumb')}>
    <Demo key={kind} t={t} d={t.atlas} live={live}/>
  </div>
}
