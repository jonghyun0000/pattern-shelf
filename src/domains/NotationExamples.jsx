import React, { useState } from 'react'
import { notationTerms } from './notation-terms.js'
import './notation-examples.css'

const ink = '#234052'
const accent = '#0c706d'
const tint = '#e2f2ec'
const paper = '#fffefa'
const records = new Map(notationTerms.map(term => [term.kind.slice(9), term]))

function Caption({x=120, y=66, children, size=13, ...props}) {
  return <text x={x} y={y} textAnchor="middle" fill={ink} stroke="none" fontSize={size} fontWeight="600" {...props}>{children}</text>
}
function Box({x=54,y=37,width=132,height=50,...props}) {
  return <rect x={x} y={y} width={width} height={height} fill={tint} {...props}/>
}
function Arrow({x1=49,x2=188,y=62,open=false,dashed=false}) {
  const dir=Math.sign(x2-x1)
  return <g fill={open?'none':ink}><path d={`M${x1} ${y}H${x2}`} strokeDasharray={dashed?'5 4':undefined}/><path d={`M${x2-dir*8} ${y-5}L${x2} ${y}l${-dir*8} 5${open?'':'Z'}`}/></g>
}

const flowShapes = {
  decision:'M120 20 197 62 120 104 43 62Z', io:'M74 37H195L167 86H46Z',
  manualinput:'M54 48 186 32V87H54Z', manualop:'M48 37H192L170 87H70Z',
  prepare:'M48 62 68 37H172L192 62 172 87H68Z', delay:'M54 37H152A25 25 0 0 1 152 87H54Z',
  offpage:'M70 34H170V69L120 96 70 69Z',
  display:'M49 62 68 36H155Q187 36 192 62Q187 88 155 88H68Z',
  paper:'M55 36Q85 49 119 36T185 36V84Q153 71 119 84T55 84Z',
  document:'M55 35H185V81Q156 69 119 82T55 82Z',
  sort:'M120 20 185 62 120 104 55 62ZM55 62H185', collate:'M78 30H162L78 94H162Z',
}
function Flow({id,term}) {
  const external=['sort','collate'].includes(id)
  let shape
  switch(id) {
    case 'terminator': shape=<Box rx="25"/>;break
    case 'connector': shape=<circle cx="120" cy="62" r="29"/>;break
    case 'predefined': shape=<><Box/><path d="M65 37V87M175 37V87"/></>;break
    case 'internal': shape=<><Box/><path d="M65 37V87M54 47H186"/></>;break
    case 'db': shape=<><path d="M65 39V80C65 97 175 97 175 80V39Z"/><ellipse cx="120" cy="39" rx="55" ry="11"/></>;break
    case 'documents': shape=<>{[12,6,0].map(n=><path key={n} d={flowShapes.document} transform={`translate(${n} ${-n})`}/>)}</>;break
    default: shape=<path d={flowShapes[id]}/>
  }
  return <><g fill={tint}>{shape}</g><Caption y={external?119:66}>{term.example}</Caption></>
}

const eventMarks={
  timer:<><circle cx="120" cy="56" r="12"/><path d="M120 46V56L127 60"/></>,
  msgcatch:<><rect x="106" y="47" width="28" height="18"/><path d="m106 47 14 11 14-11"/></>,
  msgthrow:<><rect x="106" y="47" width="28" height="18" fill={ink}/><path d="m106 47 14 11 14-11" stroke={paper}/></>,
  signal:<path d="m120 43 15 24h-30Z"/>, linkevent:<path d="M105 52H122V46L135 56 122 66V60H105Z" fill={ink}/>,
  terminate:<circle cx="120" cy="56" r="16" fill={ink}/>, errorend:<path d="m107 68 8-21 7 8 11-12-6 23-7-9Z" fill={ink}/>,
  conditional:<><rect x="110" y="43" width="20" height="26"/><path d="M113 49h14m-14 6h14m-14 6h10"/></>,
}
const gateways={
  exclusive:<path d="m111 47 18 18m0-18-18 18"/>, inclusive:<circle cx="120" cy="56" r="12"/>,
  parallel:<path d="M120 42V70M106 56H134"/>,eventgateway:<><circle cx="120" cy="56" r="16"/><circle cx="120" cy="56" r="12.5"/><path d="m120 48 8 6-3 9h-10l-3-9Z"/></>,
}
const activityMarks={
  collapsed:<><rect x="114" y="70" width="12" height="12"/><path d="M120 72v8m-4-4h8"/></>,
  loop:<><path d="M125 77a6 6 0 1 1-3-7"/><path d="m120 68 4 3-4 3"/></>,
  sequentialmulti:<path d="M112 71h16m-16 5h16m-16 5h16"/>,
  parallelmulti:<path d="M114 71v12m6-12v12m6-12v12"/>,
}
function Bpmn({id,term}){
  if(id in gateways) return <><path d="m120 19 38 37-38 37-38-37Z" fill={tint}/><g fill="none">{gateways[id]}</g><Caption y={116}>{term.example}</Caption></>
  if(id in eventMarks || ['startevent','endevent'].includes(id)) {
    const end=['endevent','terminate','errorend'].includes(id)
    return <><circle cx="120" cy="56" r="28" fill={tint} strokeWidth={end?4:2}/>
      {!end && id!=='startevent' && <circle cx="120" cy="56" r="24" fill="none"/>}
      <g fill="none">{eventMarks[id]}</g><Caption y={110}>{term.example}</Caption></>
  }
  if(['sequenceflow','messageflow'].includes(id)) return <><Arrow open={id==='messageflow'} dashed={id==='messageflow'}/>{id==='messageflow'&&<circle cx="49" cy="62" r="4" fill={paper}/>}<Caption y={48}>{term.example}</Caption></>
  if(id==='dataobject')return <><path d="M95 20h34l16 16v52H95Zm34 0v16h16" fill={tint}/><Caption y={112}>{term.example}</Caption></>
  if(id==='textnote')return <><path d="M77 37H66V88H77" fill="none"/><Caption>{term.example}</Caption></>
  return <><Box rx="8" strokeWidth={id==='callactivity'?4:2} strokeDasharray={id==='eventsub'?'2 4':undefined}/>
    {id==='transaction'&&<Box x={58} y={41} width={124} height={42} rx="5" fill="none"/>}
    <Caption y={id in activityMarks?60:66}>{term.example}</Caption><g fill="none">{activityMarks[id]}</g></>
}

const classBoxes={
  classbox:['주문','상태','합계()'],abstract:['결제수단','승인한도','승인()'],interface:['«interface»','알림채널','발송()'],
  enum:['«enumeration»','배송상태','준비 · 이동 · 완료'],static:['주문','총주문수','계산()'],visibility:['계좌','− 잔액','+ 조회()'],
}
const classEdges={
  generalization:['카드결제','결제수단'],realization:['메일발송','알림채널'],aggregation:['팀','선수'],
  composition:['주문','항목'],dependency:['보고서','서식'],multiplicity:['주문','항목'],association:['고객','상담기록'],
}
function ClassDiagram({id}) {
  if(id in classBoxes){
    const [first, second, third]=classBoxes[id]
    const stereotype=['interface','enum'].includes(id)
    return <><Box x={47} y={18} width={146} height={89}/><path d={stereotype?'M47 70h146':'M47 48h146m-146 29h146'}/>
      <Caption y={39} fontStyle={id==='abstract'?'italic':undefined}>{first}</Caption>
      <Caption y={66} textDecoration={id==='static'?'underline':undefined}>{second}</Caption><Caption y={97}>{third}</Caption></>
  }
  const [left,right]=classEdges[id]
  const triangle=['generalization','realization'].includes(id), diamond=['composition','aggregation'].includes(id)
  return <><Box x={8} y={44} width={70} height={38}/><Box x={162} y={44} width={70} height={38}/>
    <Caption x={43}>{left}</Caption><Caption x={197}>{right}</Caption>
    <path d="M78 62h84" strokeDasharray={['realization','dependency'].includes(id)?'5 4':undefined}/>
    {triangle&&<path d="m162 62-15-10v20Z" fill={paper}/>}
    {diamond&&<path d="m78 62 11-7 11 7-11 7Z" fill={id==='composition'?ink:paper}/>}
    {id==='dependency'&&<path d="m152 56 10 6-10 6" fill="none"/>}
    {id==='multiplicity'&&<><Caption x={85} y={54} size={11}>1</Caption><Caption x={147} y={54} size={11}>1..*</Caption></>}</>
}

const erRows={
  entity:['고객','고객번호','이름'],attribute:['상품','상품명','단가'],primary:['고객','PK  고객번호','이름'],
  foreign:['주문','PK  주문번호','FK  고객번호'],unique:['고객','PK  고객번호','UK  이메일'],
}
const erEdges={
  exactone:['주문','고객'],zeroone:['주문','영수증'],zeromany:['고객','주문'],onemany:['주문','항목'],
  identifying:['주문','주문항목'],nonidentifying:['고객','주문'],
}
function ErDiagram({id}) {
  if(id in erRows){
    const [name,a,b]=erRows[id]
    return <><Box x={55} y={20} width={130} height={86}/><path d="M55 48h130"/><Caption y={40}>{name}</Caption>
      <Caption y={70} fill={id==='primary'||id==='attribute'?accent:ink}>{a}</Caption><Caption y={94} fill={id==='foreign'||id==='unique'?accent:ink}>{b}</Caption></>
  }
  if(id==='bridge')return <><path d="M49 63h141"/>{['학생','수강신청','과목'].map((name,i)=><g key={name}>
    <Box x={5+i*86} y={44} width={58} height={38} fill={i===1?tint:paper}/><Caption x={34+i*86} size={11}>{name}</Caption></g>)}
    <path d="m91 55-10 8 10 8m58-16 10 8-10 8" fill="none"/></>
  const [a,b]=erEdges[id]
  const many=['zeromany','onemany','identifying','nonidentifying'].includes(id)
  const zero=['zeroone','zeromany','nonidentifying'].includes(id)
  return <><Box x={7} y={43} width={62} height={39}/><Box x={172} y={43} width={62} height={39}/>
    <path d="M69 62h103" strokeDasharray={id==='identifying'?undefined:'5 3'}/>
    <path d={many?'m172 54-14 8 14 8':'M163 54v16'} fill="none"/>{zero?<circle cx="147" cy="62" r="5" fill={paper}/>:<path d="M151 54v16"/>}
    {id==='exactone'?<><path d="m69 54 14 8-14 8" fill="none"/><circle cx="90" cy="62" r="4" fill={paper}/></>:<path d="M76 54v16m5-16v16"/>}
    <Caption x={38}>{a}</Caption><Caption x={203}>{b}</Caption></>
}
const fragments = {
  alt:['alt','승인','출고','거절','사유 반환'],opt:['opt','쿠폰 있음','할인 요청'],
  loopfrag:['loop','최대 3회','재전송'],par:['par','','배송비 조회','','포인트 조회'],
  breakfrag:['break','인증 실패','오류 반환'], critical:['critical','','좌석 확정'],
}
function Sequence({id,term}){
  if(id in fragments){
    const [op,guard,msg,guard2,msg2]=fragments[id]
    return <><Box x={14} y={13} width={212} height={99} fill={paper}/><path d="M15 32h48l9-8V14" fill="none"/>
      <Caption x={43} y={26} size={11}>{op}</Caption>{guard&&<Caption x={133} y={27} size={10}>[{guard}]</Caption>}
      <path d="M54 34v75m132-75v75" strokeDasharray="3 4" stroke="#a9b8b8"/>
      <Caption y={49} size={11}>{msg}</Caption><Arrow x1={54} x2={186} y={56}/>
      {msg2&&<><path d="M14 68h212" strokeDasharray="4 3"/>{guard2&&<Caption x={37} y={82} size={9}>[{guard2}]</Caption>}<Caption y={86} size={11}>{msg2}</Caption><Arrow x1={54} x2={186} y={95}/></>}</>
  }
  const single=['lifeline','selfcall','destroy','activation'].includes(id)
  const xs=single?[100]:[47,191]
  return <>{xs.map((x,i)=><g key={x}><Box x={x-38} y={13} width={76} height={25}/><Caption x={x} y={30} size={10}>{single?(id==='destroy'?'세션':'주문 서비스'):i?'재고·알림':'주문 서비스'}</Caption>
    <path d={`M${x} 38V${id==='destroy'?94:109}`} strokeDasharray="3 4" stroke="#788d96"/></g>)}
    {id==='activation'&&<><Box x={95} y={55} width={10} height={40}/><Caption x={159} y={77} size={11}>요청 처리</Caption></>}
    {id==='destroy'&&<><path d="m92 87 16 16m0-16-16 16"/><Caption x={155} y={99} size={11}>세션 종료</Caption></>}
    {id==='selfcall'&&<><path d="M100 56h34v28h-34m8-5-8 5 8 5" fill="none"/><Caption x={165} y={72} size={11}>합계 계산</Caption></>}
    {!single&&<><Caption y={65} size={11}>{term.example}</Caption><Arrow x1={id==='reply'?191:47} x2={id==='reply'?47:191} y={76} dashed={id==='reply'} open={id!=='sync'}/></>}</>
}
function Actor({x=50,y=35}){
  return <g transform={`translate(${x} ${y})`} fill="none"><circle cy="0" r="8" fill={tint}/><path d="M0 8v24m-15-14h30M0 32l-13 17m13-17 13 17"/></g>
}
function UseCase({id,term}){
  if(id==='actor')return <><Actor x={120}/><Caption y={108}>{term.example}</Caption></>
  if(id==='usecase')return <><ellipse cx="120" cy="62" rx="72" ry="29" fill={tint}/><Caption>{term.example}</Caption></>
  if(id==='boundary')return <><Box x={78} y={18} width={150} height={88} fill={paper}/><Caption x={154} y={36} size={11}>도서 서비스</Caption>
    <path d="M44 65h62"/><Actor x={29} y={42}/><ellipse cx="156" cy="68" rx="50" ry="18" fill={tint}/><Caption x={156} y={72} size={11}>대출 신청</Caption></>
  const isInclude=id==='include'
  return <><ellipse cx="42" cy="64" rx="38" ry="21" fill={tint}/><ellipse cx="198" cy="64" rx="38" ry="21" fill={tint}/>
    <Caption x={42} y={68}>{isInclude?'신청':'할인'}</Caption><Caption x={198} y={68}>{isInclude?'인증':'결제'}</Caption>
    <Arrow x1={80} x2={160} y={64} open dashed/><Caption y={50} size={10}>«{id}»</Caption></>
}

const diagrams={flow:Flow,bpmn:Bpmn,class:ClassDiagram,er:ErDiagram,seq:Sequence,use:UseCase}
const comparisons = [
  ['terminator','offpage','connector'],['decision','prepare','sort','collate'],['io','manualinput','manualop'],
  ['predefined','internal','db'],['document','documents','paper'],['delay','display'],
  ['startevent','endevent','terminate','errorend'],['timer','conditional'],['msgcatch','msgthrow','signal','linkevent'],
  ['exclusive','inclusive','parallel','eventgateway'],['collapsed','callactivity','transaction','eventsub'],
  ['loop','sequentialmulti','parallelmulti'],['sequenceflow','messageflow'],['dataobject','textnote'],
  ['classbox','abstract','interface','enum'],['static','visibility'],['generalization','realization','dependency'],
  ['aggregation','composition'],['multiplicity','association'],['entity','attribute'],['primary','foreign','unique'],
  ['exactone','zeroone','zeromany','onemany'],['identifying','nonidentifying','bridge'],
  ['lifeline','activation','destroy'],['sync','async','reply','selfcall'],['alt','opt','loopfrag','par','breakfrag','critical'],
  ['actor','usecase','boundary'],['include','extend'],
]
const peer = new Map(comparisons.flatMap(group=>group.map((key,i)=>[key,group[(i+1)%group.length]])))
export default function NotationExamples({kind,live=false}) {
  const [selected,setSelected]=useState(null)
  const base=kind.slice(9), alternate=peer.get(base)
  const id=live && selected===alternate ? alternate : base
  const term=records.get(id)
  if(!term)return null
  const Diagram=diagrams[term.family]
  return <div className={'notation-example'+(live?' notation-live':'')}>
    <svg viewBox="0 0 240 125" role={live?'img':undefined} aria-hidden={live?undefined:true} aria-label={live?term.name+' · '+term.example:undefined}>
      <g stroke={ink} strokeWidth="1.8" strokeLinejoin="round" fill="none"><Diagram id={id} term={term}/></g>
    </svg>
    {live&&<><div className="notation-choices" role="group" aria-label="비슷한 기호 비교">{[base,alternate].map(key=><button key={key} type="button" aria-pressed={key===id} onClick={()=>setSelected(key)}>{records.get(key).name}</button>)}</div>
      <p aria-live="polite">{term.usage}</p></>}
  </div>
}
