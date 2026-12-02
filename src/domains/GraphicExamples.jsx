import React, {useState} from 'react'
import './graphic-examples.css'

const ink = '#273744'
const teal = '#087370'
const gold = '#dc9b34'
const gray = '#b6c6c7'
const pale = '#daeae7'

// Both options are visible in the live example. The caption explains the visible difference.
const settings = {
  sequential: ['도시별 방문 수', '청록 계열', '보라 계열', '어느 계열이든 색이 진해질수록 방문 수가 많습니다.'],
  diverging: ['목표 대비 실적', '손익 기준 0', '목표 기준 10', '가장 밝은 칸에 놓인 기준을 중심으로 부족과 초과를 읽습니다.'],
  qualitative: ['유입 경로', '세 경로', '네 경로', '새 경로를 추가해도 기존 경로의 색과 이름은 그대로입니다.'],
  stepped: ['표면 온도', '연속색', '10도 구간', '구간색에서는 같은 구간의 두 온도가 하나의 색으로 표시됩니다.'],
  semantic: ['발행 일정', '검토 중', '발행 지연', '진행 상태가 바뀐 항목에서 상태 이름과 표시색이 함께 바뀝니다.'],
  redundant: ['두 팀의 실적', '색만 사용', '선 모양 추가', '선의 모양이 다르면 색을 구별하기 어려워도 팀을 따라갈 수 있습니다.'],
  complement: ['보색 배색', '청록 주색', '보라 주색', '고른 주색과 색상환 맞은편의 색이 한 쌍을 이룹니다.'],
  analogous: ['유사색 배색', '청록 주색', '보라 주색', '표시된 세 색이 색상환의 이웃한 위치에 모입니다.'],
  triad: ['삼각 배색', '청록 주색', '보라 주색', '세 표식은 색상환에서 각각 120도씩 떨어져 있습니다.'],
  mono: ['단색 배색', '청록 주색', '보라 주색', '색상은 같은 위치에 두고 제목과 보조 면의 밝기를 나눴습니다.'],
  split: ['분할 보색', '청록 주색', '보라 주색', '주색 맞은편의 양옆 두 색이 작은 보조 면에 들어갑니다.'],
  tint: ['기준색 변형', '흰색 섞기', '검은색 섞기', '왼쪽은 원색입니다. 오른쪽으로 갈수록 선택한 색의 혼합 비율이 커집니다.'],
  columns: ['월간 리포트', '두 열', '세 열', '동일한 폭의 페이지에서 세로 안내선과 본문 폭이 달라집니다.'],
  modular: ['상품 구성', '동일한 칸', '칸 합치기', '행과 열은 유지하면서 주요 항목이 차지하는 칸 수를 늘립니다.'],
  gutter: ['두 단 편집', '좁은 단 사이', '넓은 단 사이', '바깥 경계는 고정하고 두 단 사이 간격만 바꿉니다.'],
  baselinegrid: ['기사 본문', '기준선 어긋남', '기준선 맞춤', '두 단에서 글자 아랫선이 같은 가로 안내선에 놓이는지 보세요.'],
  spacing: ['일정과 준비물', '같은 간격', '두 단계 간격', '같은 주제 안의 간격보다 다음 주제까지의 간격을 더 크게 둡니다.'],
  dropcap: ['작업 노트', '본문 첫 글자', '두 줄 첫 글자', '커진 첫 글자 옆에서 나머지 본문이 시작됩니다.'],
  pullquote: ['사용자 인터뷰', '본문에서 읽기', '인용문 발췌', '참가자의 말 한 문장이 원래 의미와 화자 표기를 유지한 채 커집니다.'],
  bleed: ['그림 표지', '테두리 남기기', '끝까지 채우기', '그림과 슬라이드 가장자리 사이의 흰 면이 달라집니다.'],
  stripes: ['지역별 주문', '흰 행', '교차 음영', '왼쪽의 지역에서 오른쪽 수치까지 같은 가로줄을 따라 읽어 보세요.'],
  numeric: ['지역별 주문', '숫자 왼쪽 정렬', '숫자 오른쪽 정렬', '단위와 자릿수 형식을 고정한 채 숫자의 끝자리 위치를 비교합니다.'],
  spanner: ['연도·반기별 주문', '머리글 한 줄', '그룹 머리글', '연도 아래 어느 두 열이 한 묶음인지 보세요.'],
  caption: ['실적표의 맥락', '짧은 제목', '범위를 밝힌 제목', '대상, 기간, 단위를 표와 함께 옮길 수 있습니다.'],
  similarity: ['일곱 작업의 종류', '모두 같은 모양', '검토에 같은 모양', '떨어진 검토 단계 두 개가 공통 모양으로 드러납니다.'],
  region: ['업무 소속', '경계 없음', '영역 묶기', '요소의 위치는 같고 공통 배경이 팀의 범위를 나타냅니다.'],
  closure: ['형태의 인식', '짧은 조각', '윤곽 더 남기기', '조각이 충분히 길어지면 끊긴 구간이 있어도 전체 원이 보입니다.'],
  figure: ['표지 제목', '무늬 위 제목', '제목 바탕 분리', '제목 주변 배경을 정리하면 전경이 더 뚜렷해집니다.'],
  connected: ['협업 관계', '개별 팀원', '관계선 표시', '같은 위치의 팀원 가운데 선으로 이어진 두 사람의 관계가 드러납니다.'],
  symmetry: ['공동 주최', '한쪽으로 치우침', '축에 맞춰 배치', '두 기관의 상징이 중심에서 같은 거리와 크기로 놓입니다.'],
  asymmetry: ['분기 성과', '근거 한 줄', '근거 세 줄', '왼쪽 수치와 오른쪽 설명의 면적과 밀도를 비교해 보세요.'],
  hang: ['작업 목록', '왼쪽 끝에서 줄바꿈', '본문 위치에서 줄바꿈', '둘째 줄의 첫 글자가 번호와 본문 중 어디에 맞는지 확인하세요.']
}

function Label({x, y, children, size = 10, fill = ink, anchor = 'start', bold = false}) {
  return <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={bold ? 730 : 520}>{children}</text>
}
function Lines({x, y, width, count = 3, gap = 7}) {
  return Array.from({length:count}, (_, i) => <rect key={i} x={x} y={y+i*gap} width={width*(i===count-1 ? .71 : 1)} height="3" rx="1.5" fill={gray}/>)
}
const wheelOffsets = {complement:[0,180], analogous:[-30,0,30], triad:[0,120,240], mono:[0], split:[0,150,210]}
function Harmony({kind, alt}) {
  const hue = alt ? 270 : 180
  const offsets = wheelOffsets[kind]
  const color = (degree, light=42) => 'hsl(' + degree + ' 52% ' + light + '%)'
  const point = degree => [72+36*Math.cos((degree-90)*Math.PI/180), 88+36*Math.sin((degree-90)*Math.PI/180)]
  const paints = kind === 'mono' ? [color(hue,29),color(hue,55),color(hue,79)] : offsets.map(offset=>color(hue+offset))
  return <>
    {Array.from({length:12},(_, i)=>{const [x,y]=point(i*30);return <circle key={i} cx={x} cy={y} r="8" fill={color(i*30)}/>})}
    {offsets.map(offset=>{const [x,y]=point(hue+offset);return <circle key={offset} cx={x} cy={y} r="4" fill="white" stroke={ink} strokeWidth="2"/>})}
    <rect x="141" y="51" width="123" height="78" rx="4" fill={paints[0]}/>
    {paints.slice(1).map((paint,i)=><rect key={paint} x={153+i*34} y="99" width="29" height="17" rx="2" fill={paint} stroke="white"/>)}
    <rect x="152" y="62" width="80" height="22" rx="2" fill="white"/><Label x={159} y={77} bold>여름 기록</Label>
  </>
}
const heat = ['#d7edeb','#a2d1c9','#66b3a7','#338a80','#0b635d']
function Scale({kind, alt}) {
  if (kind === 'qualitative') return ['검색','추천','직접','광고'].slice(0,alt?4:3).map((label,i)=><g key={label}>
    <rect x={21+i*65} y="62" width="56" height="34" rx="4" fill={['#216b76','#b97a39','#775589','#438a62'][i]}/><Label x={48+i*65} y={115} anchor="middle">{label}</Label></g>)
  if (kind === 'semantic') return ['표지 편집','본문 교정','최종 확인'].map((label,i)=><g key={label}>
    <Label x={33} y={58+i*31}>{label}</Label><rect x="150" y={44+i*31} width="100" height="22" rx="4" fill={i===0?pale:i===1&&alt?'#f7dcd1':'#f5e7b7'}/>
    <Label x={200} y={59+i*31} anchor="middle">{i===0?'완료':i===1&&alt?'지연':'검토 중'}</Label></g>)
  if (kind === 'redundant') return <><path d="M28 118 L94 86 L162 96 L261 52" stroke={teal} strokeWidth="4" fill="none"/><path d="M28 90 L94 102 L162 66 L261 82" stroke="#916492" strokeWidth="4" strokeDasharray={alt?'8 5':undefined} fill="none"/><Label x={269} y={55}>A</Label><Label x={269} y={85}>B</Label></>
  if (kind === 'stepped') return <>{Array.from({length:30},(_,i)=><rect key={i} x={25+i*8.35} y="65" width="8.6" height="29" fill={alt?['#cee7e2','#7fbcb3','#296e71'][Math.floor(i/10)]:'hsl(176 34% '+(86-i*1.9)+'%)'}/>)}{[0,10,20,30].map((n,i)=><Label key={n} x={25+i*83} y={111} anchor="middle">{n}°</Label>)}</>
  let colors, labels
  if (kind === 'diverging') {colors=['#a75438','#ddb294','#f0eee3','#a4cfc7','#427d77'];labels=[-20,-10,0,10,20].map(n=>n+(alt?10:0))}
  else if (kind === 'tint') {colors=alt?['#289b96','#207c78','#185d5a','#103e3c','#081f1e']:['#289b96','#53afaB','#7ec3c0','#a9d7d5','#d4ebea'];labels=['원색','20%','40%','60%','80%']}
  else {colors=alt?['#eee3f0','#d5bcdd','#b392c5','#8968a5','#60487e']:heat;labels=['10명','30명','50명','70명','90명']}
  return colors.map((paint,i)=><g key={i}><rect x={23+i*51} y="62" width="49" height="38" fill={paint}/><Label x={47+i*51} y={117} anchor="middle">{labels[i]}</Label></g>)
}

function Grid({kind,alt}) {
  if(kind==='baselinegrid')return <>
    {[61,83,105,127].map(y=><line key={y} x1="22" x2="278" y1={y} y2={y} stroke="#c8d4cf" strokeDasharray="3 2"/>)}
    {['지역 수요','첫 주문','두 번째 방문'].map((line,i)=><g key={line}><Label x={26} y={61+22*i}>{line}</Label><Label x={154} y={61+22*i+(alt?0:8)}>{['현장 기록','주문 경로','다음 일정'][i]}</Label></g>)}
  </>
  if(kind==='spacing'){const ys=alt?[55,72,109,126]:[55,78,101,124];return ['촬영 일정','목요일 오전 10시','준비할 자료','장소 사진 · 원고'].map((line,i)=><Label key={line} x={32} y={ys[i]} bold={i%2===0} size={i%2===0?14:10}>{line}</Label>)}
  if(kind==='modular')return <>{Array.from({length:12},(_,i)=><rect key={i} x={24+i%4*62} y={45+Math.floor(i/4)*29} width="58" height="25" rx="2" fill={i%3===0?gray:pale}/>)}{alt&&<><rect x="24" y="45" width="120" height="54" rx="2" fill={teal}/><Label x={34} y={77} fill="white" bold>대표 제품</Label></>}</>
  const count=kind==='columns'&&alt?3:2, gap=kind==='gutter'?(alt?32:4):11, width=(252-gap*(count-1))/count
  return Array.from({length:count},(_,i)=>{const x=24+(width+gap)*i;return <g key={i}><rect x={x} y="47" width={width} height="80" fill={i%2?'#e8edee':'#deece8'}/><Label x={x+6} y={68} size={11} bold>{['기획','제작','배포'][i]}</Label><Lines x={x+6} y={79} width={width-12} count={4}/></g>})
}

function Editorial({kind,alt}){
  if(kind==='bleed')return <><rect width="300" height="160" fill="white"/><image x={alt?0:18} y={alt?0:14} width={alt?300:264} height={alt?160:132} href="/hero-art.webp" preserveAspectRatio="xMidYMid slice"/></>
  if(kind==='hang')return <><Label x={25} y={67}>01.</Label><Label x={55} y={67}>표의 기준 기간과 단위를</Label><Label x={alt?55:25} y={88}>자료 아래에 함께 적습니다.</Label><Label x={25} y={120}>02.</Label><Label x={55} y={120}>범례의 이름을 점검합니다.</Label></>
  if(kind==='dropcap')return <>{alt?<><Label x={25} y={94} size={45} bold fill={teal}>첫</Label><Label x={78} y={65}>발표가 끝난 뒤</Label><Label x={78} y={85}>청중의 질문을 모았다.</Label></>:<><Label x={25} y={65}>첫 발표가 끝난 뒤</Label><Label x={25} y={85}>청중의 질문을 모았다.</Label></>}<Label x={25} y={110}>두 번째 원고는 그 질문에서 시작했다.</Label></>
  return <><Label x={24} y={60} bold>참가자 A · 인터뷰 기록</Label><Label x={24} y={80}>“표를 보니 바로 알겠어요.”</Label><Lines x={24} y={90} width={alt?105:244} count={3}/>{alt&&<><rect x="145" y="92" width="3" height="36" fill={teal}/><Label x={154} y={108} size={14} bold>“표를 보니</Label><Label x={154} y={126} size={14} bold>바로 알겠어요.”</Label></>}</>
}
function TableSample({kind,alt}){
  if(kind==='spanner')return <>{[0,1,2,3].map(i=><g key={i}><rect x={22+i*63} y="80" width="61" height="24" fill={pale}/><Label x={52+i*63} y={96} anchor="middle">{(alt?'':(i<2?'25년 ':'26년 '))+(i%2?'하반기':'상반기')}</Label><Label x={52+i*63} y={123} anchor="middle">{[82,99,86,110][i]}</Label></g>)}{alt&&['2025년','2026년'].map((v,i)=><g key={v}><rect x={22+i*126} y="52" width="124" height="25" fill={teal}/><Label x={84+i*126} y={68} fill="white" anchor="middle">{v}</Label></g>)}</>
  const title=kind==='caption'&&alt?'5월 지역별 온라인 주문 수(건)':'주문 수'
  return <><Label x={26} y={51} size={12} bold>{title}</Label>{['서울','부산','인천','대전'].map((place,i)=><g key={place}>
    {kind==='stripes'&&alt&&i%2===1&&<rect x="24" y={55+i*19} width="249" height="18" fill={pale}/>}
    <Label x={31} y={69+i*19}>{place}</Label><Label x={kind==='numeric'&&!alt?208:262} anchor={kind==='numeric'&&!alt?'start':'end'} y={69+i*19}>{['2,318','94','185','7'][i]}</Label></g>)}</>
}
function Perception({kind,alt}){
  if(kind==='closure')return <circle cx="150" cy="89" r="36" fill="none" stroke={teal} strokeWidth="6" pathLength="100" strokeDasharray={alt?'18 7':'5 20'}/>
  if(kind==='figure')return <>{Array.from({length:13},(_,i)=><path key={i} d={'M'+(i*26-85)+' 132 l80 -88'} stroke={i%2?gray:'#9db6b0'} strokeWidth="7"/>)}{alt&&<rect x="66" y="65" width="168" height="44" rx="3" fill="#fffdf5"/>}<Label x={150} y={93} size={22} anchor="middle" bold>우리의 다음 장</Label></>
  if(kind==='similarity')return Array.from({length:7},(_,i)=>{const x=36+i*38;const match=i===1||i===5;return <g key={i}>{match&&alt?<rect x={x-7} y="73" width="14" height="14" transform={'rotate(45 '+x+' 80)'} fill={teal}/>:<circle cx={x} cy="80" r="8" fill={teal}/>}<Label x={x} y={107} size={9} anchor="middle">{['설계','검토','제작','시안','편집','검토','출시'][i]}</Label></g>})
  if(kind==='symmetry')return <><path d="M150 49v86" stroke={gray} strokeDasharray="3 3"/>{[alt?81:130,219].map((x,i)=><g key={i}><rect x={x-25} y="65" width="50" height="40" rx="5" fill={i?gold:teal}/><Label x={x} y={121} anchor="middle">{i?'스튜디오 B':'스튜디오 A'}</Label></g>)}</>
  if(kind==='asymmetry')return <><Label x={30} y={98} size={42} fill={teal} bold>68%</Label>{(alt?['참여자 50명','완료자 34명','집계 7월']:['참여자 50명']).map((v,i)=><Label key={v} x={178} y={alt?65+21*i:89} size={12}>{v}</Label>)}</>
  const names=kind==='connected'?['민','진','준','윤']:['초안','검토','인쇄','배포']
  return <>{kind==='region'&&alt&&[25,153].map((x,i)=><rect key={x} x={x} y="56" width="122" height="63" rx="8" fill={i?'#f4e4c5':pale}/>)}{kind==='connected'&&alt&&<path d="M55 80 Q115 33 180 80" fill="none" stroke={teal} strokeWidth="3"/>}
    {names.map((v,i)=><g key={v}><circle cx={55+i*63} cy="84" r="10" fill={kind==='connected'?gray:teal}/><Label x={55+i*63} y={109} anchor="middle">{v}</Label></g>)}</>
}
const grids = new Set(['columns','modular','gutter','baselinegrid','spacing'])
const editorial = new Set(['dropcap','pullquote','bleed','hang'])
const tables = new Set(['stripes','numeric','spanner','caption'])
const scales = new Set(['sequential','diverging','qualitative','stepped','semantic','redundant','tint'])
export default function GraphicExamples({kind, live=false}){
  const key=kind.replace('graphic-','')
  const [choice,setChoice]=useState(1)
  const config=settings[key]
  if(!config)return null
  const [title,a,b,explanation]=config
  const alt=choice===1
  const Drawing=wheelOffsets[key]?Harmony:scales.has(key)?Scale:grids.has(key)?Grid:editorial.has(key)?Editorial:tables.has(key)?TableSample:Perception
  return <div className={'graphic-study'+(live?' graphic-study-live':'')}>
    <svg viewBox="0 0 300 160" role={live?'img':undefined} aria-hidden={live?undefined:true} aria-label={live ? title+' · '+(alt?b:a) : undefined}>
      <rect width="300" height="160" fill="#fffef9"/><Label x={22} y={28} size={12} bold>{title}</Label>
      <Drawing kind={key} alt={alt}/>
    </svg>
    {live&&<><div role="group" aria-label={title+' 예시 선택'}>{[a,b].map((label,i)=><button key={label} type="button" aria-pressed={choice===i} onClick={()=>setChoice(i)}>{label}</button>)}</div>
    <p>{explanation}</p></>}
  </div>
}
