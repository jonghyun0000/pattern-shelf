import React, { useEffect, useId, useState } from 'react'
import './ppt-tool-examples.css'

const variants = {
  'selection': [
    ["띠 숨김","표지 띠를 숨겨 뒤의 제목 전체가 보입니다."],
    ["띠 표시","표지 띠를 표시해 제목 앞에 다시 놓았습니다."],
  ],
  'stack': [
    ["사각형이 앞","겹친 영역에서는 앞에 놓인 사각형이 보입니다."],
    ["원이 앞","원을 맨 앞으로 가져와 겹치는 면이 주황색으로 보입니다."],
  ],
  'group': [
    ["아이콘만 이동","아이콘만 오른쪽으로 옮겨 글자와의 간격이 좁아졌습니다."],
    ["묶어서 이동","같은 거리만큼 두 요소가 함께 움직여 서로의 간격이 유지됩니다."],
  ],
  'merge': [
    ["통합","두 면의 합집합이 하나의 윤곽을 이룹니다."],
    ["교차","원이 사각형과 겹친 면만 남았습니다."],
  ],
  'points': [
    ["기본 모서리","모서리 네 점이 직사각형을 이룹니다."],
    ["모서리 당기기","위쪽 꼭짓점 하나를 옮겨 오른쪽 변이 비스듬해졌습니다."],
  ],
  'connector': [
    ["상자 올리기","처리 상자가 위에 있어 연결선이 위쪽으로 꺾입니다."],
    ["상자 내리기","상자를 아래로 옮기자 끝점도 따라갑니다."],
  ],
  'eyedropper': [
    ["청록 채취","참고 그림의 청록색이 도형에 복사됐습니다."],
    ["주황 채취","참고 그림의 주황색이 도형에 복사됐습니다."],
  ],
  'painter': [
    ["적용 전","두 제목의 글자색과 굵기가 다릅니다."],
    ["서식 붙이기","‘일정’의 문구는 같고 서식이 ‘개요’와 같아졌습니다."],
  ],
  'crop': [
    ["전체 맞춤","가로 그림이 모두 보이며 정사각형 틀 위아래에 여백이 남습니다."],
    ["틀 채우기","정사각형을 채우며 그림의 좌우가 잘렸습니다."],
  ],
  'opacity': [
    ["투명도 0%","그림의 원래 색이 제목 뒤에 그대로 보입니다."],
    ["투명도 65%","투명도를 높여 바탕색이 사진을 통해 더 많이 보입니다."],
  ],
  'background': [
    ["원본 배경","주전자 뒤에 직사각형 사진 배경이 남습니다."],
    ["배경 제거","그림 배경을 지워 주전자 주위로 슬라이드 바탕이 보입니다."],
  ],
  'compress': [
    ["높은 해상도","원본 그림의 세부 윤곽이 남습니다."],
    ["낮은 해상도","같은 그림을 가로 16픽셀로 축소한 뒤 다시 확대해 세부 손실을 보여 줍니다."],
  ],
  'svg': [
    ["작은 아이콘","작은 아이콘 안에서도 경로로 그린 윤곽이 보입니다."],
    ["3배 확대","같은 경로를 세 배로 확대해도 가장자리가 매끄럽습니다."],
  ],
  'size': [
    ["표준 4:3","편집 영역의 가로와 세로 비율이 4:3입니다."],
    ["와이드 16:9","같은 높이에서 가로가 더 넓은 16:9 영역이 됩니다."],
  ],
  'sections': [
    ["구역 펼치기","현황과 제안 구역의 장표가 모두 보입니다."],
    ["현황 접기","현황 두 장을 접어 제안 구역만 펼쳤습니다."],
  ],
  'sorter': [
    ["원래 순서","축소판이 현황, 결론, 근거 순서입니다."],
    ["근거 먼저","근거를 가운데로 옮겨 결론이 세 번째 장이 됐습니다."],
  ],
  'font': [
    ["대체 글꼴","원래 글꼴이 없는 환경을 가정해 기본 고딕체로 표시합니다."],
    ["글꼴 포함","포함 가능한 명조체를 함께 저장한 상황을 예시로 보여 줍니다."],
  ],
  'smartart': [
    ["텍스트 목록","세 항목이 같은 깊이의 목록에 놓여 있습니다."],
    ["계층 구조","운영팀 아래 두 역할의 소속 관계가 보입니다."],
  ],
  'footer': [
    ["본문 장표","본문 아래에 자료 이름과 장 번호가 표시됩니다."],
    ["제목 장표","표지에서는 바닥글과 장 번호를 숨겼습니다."],
  ],
  'reuse': [
    ["현재 테마","가져온 장의 배경과 글자가 현재 테마를 따릅니다."],
    ["원본 테마","가져온 장에 원래 색과 폰트 구성이 남습니다."],
  ],
  'morph': [
    ["처음","원래 장의 원이 왼쪽에 있습니다."],
    ["중간","위치와 크기가 중간값으로 이어집니다."],
    ["끝","두 번째 장에서는 원이 오른쪽에서 커집니다."],
  ],
  'anim-order': [
    ["결론 먼저","첫 클릭에 결론이 나타나고 근거는 아직 보이지 않습니다."],
    ["근거 먼저","첫 클릭에 근거가 나타나고 결론은 이후에 나옵니다."],
  ],
  'trigger': [
    ["배경 누르기","배경은 실행 대상으로 지정되지 않아 힌트가 나타나지 않습니다."],
    ["힌트 누르기","지정한 힌트 도형을 눌러 단서가 나타났습니다."],
  ],
  'advance': [
    ["3초 경과","안내 장표의 대기 시간 5초 중 3초가 지났습니다."],
    ["5초 경과","5초가 되어 다음 장인 운영 시간으로 이동했습니다."],
  ],
  'media-mark': [
    ["소개 3초","재생 위치가 ‘소개’ 표식이 있는 3초로 이동합니다."],
    ["시연 8초","재생 위치가 ‘시연’ 표식이 있는 8초로 이동합니다."],
  ],
  'media-trim': [
    ["원본 12초","0초부터 12초까지 전 구간을 재생합니다."],
    ["2~9초만","시작 2초와 끝 9초 사이의 7초만 재생합니다."],
  ],
  'action': [
    ["부록 보기","부록 화면에 목차로 돌아가는 실행 단추가 있습니다."],
    ["목차로","실행 단추의 목적지인 목차 장표로 이동했습니다."],
  ],
  'zoom': [
    ["요약 화면","현황·제안 구역을 고르는 요약 장표입니다."],
    ["현황 구역","현황 구역의 첫 장을 열었습니다."],
    ["제안 구역","제안 구역의 첫 장을 열었습니다."],
  ],
  'presenter': [
    ["청중 화면","청중에게 현재 장표만 보입니다."],
    ["발표자 화면","발표자에게 현재 장과 다음 장 및 노트가 함께 보입니다."],
  ],
  'notes': [
    ["현황 노트","현황 장표에는 이번 달 수치를 설명하는 메모가 붙어 있습니다."],
    ["제안 노트","제안 장표의 메모가 다음 달 일정 확인으로 바뀝니다."],
  ],
  'rehearse': [
    ["도입 마침","도입에 15초를 사용해 전체도 15초입니다."],
    ["본문 마침","본문 35초가 더해져 전체 연습 시간이 50초입니다."],
  ],
  'hidden': [
    ["모두 발표","현황, 상세 근거, 제안 세 장이 차례로 재생됩니다."],
    ["근거 숨김","편집 파일에 남은 상세 근거를 쇼에서 건너뜁니다."],
  ],
  'custom': [
    ["경영진 쇼","경영진용 쇼에서는 현황과 결론을 발표합니다."],
    ["실무자 쇼","실무자용 쇼에는 실행 장이 포함됩니다."],
  ],
  'kiosk': [
    ["첫 장","세 장짜리 쇼의 첫 화면입니다."],
    ["마지막 장","마지막인 문의 장표에 도착했습니다."],
    ["반복 시작","자동 반복으로 첫 안내 장표에 돌아왔습니다."],
  ],
  'live-captions': [
    ["자막 끄기","샘플 발표의 자막 영역이 숨겨져 있습니다."],
    ["자막 켜기","예시 발언이 장표 하단의 자막으로 보입니다."],
  ],
  'media-captions': [
    ["영상 2초","재생 2초에 해당하는 첫 번째 사전 작성 자막입니다."],
    ["영상 6초","6초로 이동해 두 번째 시간 구간의 자막으로 바뀌었습니다."],
  ],
  'laser': [
    ["4월 가리키기","빨간 점이 첫 달 값 옆에 있습니다."],
    ["5월 가리키기","포인터가 목표 값으로 옮겨가고 이전 점은 사라집니다."],
  ],
  'ink': [
    ["주석 지우기","주석을 지워 원래 수치만 보입니다."],
    ["밑줄 긋기","발표자가 목표 수치 아래에 밑줄을 그었습니다."],
  ],
  'handout': [
    ["3장과 필기란","한 페이지에 축소판 세 장과 필기 줄이 배치됩니다."],
    ["6장 모아찍기","같은 페이지에 여섯 장의 축소판이 배치됩니다."],
  ],
  'reading': [
    ["숫자 먼저","보조 기기가 수치를 제목보다 먼저 읽는 순서입니다."],
    ["제목 먼저","시각 배치를 유지하면서 제목을 먼저 읽도록 정렬했습니다."],
  ],
  'record': [
    ["기존 테이크","세 장 모두 첫 테이크를 사용합니다."],
    ["2장 재녹화","두 번째 장의 녹음만 교체되어 1장과 3장은 그대로입니다."],
  ],
  'export': [
    ["녹화 시간","첫 장 2초와 둘째 장 5초를 이어 7초 영상을 만듭니다."],
    ["장마다 4초","두 장을 각각 4초로 렌더링하면 전체가 8초입니다."],
  ],
  'cameo': [
    ["차트 위","카메라 프레임이 오른쪽 막대의 값을 가리고 있습니다."],
    ["빈 여백","왼쪽 여백으로 옮기자 모든 값이 보입니다."],
  ],
}

const ink = '#233e45'
const teal = '#147b77'
const mint = '#bce0d1'
const orange = '#dc7843'
const pale = '#e8eeea'

function Box({x, y, w, h, fill = pale, radius = 3, stroke, ...rest}) {
  return <rect x={x} y={y} width={w} height={h} rx={radius} fill={fill} stroke={stroke} {...rest}/>
}
function Word({x, y, size = 13, fill = ink, bold, children, ...rest}) {
  return <text x={x} y={y} fill={fill} fontSize={size} fontWeight={bold ? 750 : 520} {...rest}>{children}</text>
}
function Line({x1, y1, x2, y2, color = '#a0b9b1', width = 2, ...rest}) {
  return <line {...{x1, y1, x2, y2}} stroke={color} strokeWidth={width} {...rest}/>
}
function Pill({x,y,w=62,text,active=true}) {
  return <g><Box {...{x,y,w}} h={27} fill={active ? teal : pale}/><Word x={x+w/2} y={y+18} size={12} bold fill={active ? '#fff' : ink} textAnchor="middle">{text}</Word></g>
}
function Flow({items,active=-1,y=56}) {
  const cell=226/items.length
  return <g>{items.map((item,i)=><g key={item}><Box x={20+i*cell} y={y} w={cell-5} h={48} fill={i===active?teal:pale}/>
    <Word x={26+i*cell} y={y+15} size={10} fill={i===active?'#d5ece5':'#54716a'}>{String(i+1).padStart(2,'0')}</Word>
    <Word x={26+i*cell} y={y+36} bold size={13} fill={i===active?'white':ink}>{item}</Word></g>)}</g>
}
function Chart({x=20,y=58,w=110}) {
  return <g transform={'translate('+x+' '+y+')'}><Word x={0} y={0} size={12}>월별 접수 건수</Word>
    <Box x={0} y={9} w={w*.58} h={11} fill={mint}/><Word x={w*.58+4} y={19} size={10}>32</Word>
    <Box x={0} y={26} w={w*.85} h={11} fill={teal}/><Word x={w*.85+4} y={36} size={10}>48</Word></g>
}
function Meter({x=20,y=78,w=222,part=0.5}) {
  return <g><Box x={x} y={y} w={w} h={6} fill={pale}/><Box x={x} y={y} w={part*w} h={6} fill={teal}/>
    <circle cx={x+w*part} cy={y+3} r={5} fill={ink}/></g>
}
function Mug({x=0,y=0}) {
  return <g transform={'translate('+x+' '+y+')'}><path d="M44 22h7q17 0 12 15q-2 7-15 8" fill="none" stroke={teal} strokeWidth="6"/>
    <path d="M9 15h42v27q0 14-20 14T9 42z" fill={teal}/><ellipse cx="30" cy="15" rx="21" ry="4" fill={mint}/></g>
}
function Marker({x,y}) { return <rect x={x-2.5} y={y-2.5} width="5" height="5" fill="white" stroke={ink} strokeWidth="1.25"/> }

// Make a genuinely lower-resolution copy of the same illustration for the compression comparison.
function CompressedPicture({low}) {
  const [sample,setSample]=useState('')
  useEffect(()=>{
    if(!low || sample) return
    let active=true
    const img=new Image()
    img.onload=()=>{
      if(!active) return
      const canvas=document.createElement('canvas')
      canvas.width=16; canvas.height=9
      const context=canvas.getContext('2d')
      if(context) {context.drawImage(img,0,0,16,9);setSample(canvas.toDataURL())}
    }
    img.src='/hero-art.webp'
    return ()=>{active=false}
  },[low,sample])
  return <image x="43" y="38" width="178" height="90" href={low && sample ? sample : '/hero-art.webp'} style={{imageRendering:low?'pixelated':'auto'}}/>
}
function Editing({type,n,uid}) {
  switch(type) {
    case 'selection':
      return <><Box x={17} y={44} w={145} h={67} fill="#f3ead7"/><Word x={26} y={84} size={24} bold>봄 전시 안내</Word>{n===1 && <Box x={26} y={70} w={105} h={18} fill={teal}/>}<Line x1={175} x2={175} y1={40} y2={123}/>
        <Word x={185} y={58} bold>선택 창</Word><Word x={185} y={83} size={12}>{n ? '●' : '○'}  표지 띠</Word><Word x={185} y={105} size={12}>●  제목</Word></>
    case 'stack': {
      const square=<Box x={70} y={52} w={78} h={62} fill={teal}/>, disk=<circle cx="155" cy="86" r="37" fill={orange}/>
      return n ? <>{square}{disk}</> : <>{disk}{square}</>
    }
    case 'group':
      return <><Box x={47} y={67} w={31} h={31} fill="none" stroke="#aebcb5" strokeDasharray="3 3"/><Box x={83} y={67} w={31} h={31} fill={teal}/>
        <Word x={n?153:117} y={89} size={18} bold>도자기</Word><Box x={80} y={60} w={n?128:38} h={46} fill="none" stroke={orange} strokeDasharray="4 3"/></>
    case 'merge':
      return <><defs><clipPath id={uid}><rect x="65" y="54" width="83" height="58"/></clipPath></defs>
        <Box x={65} y={54} w={83} h={58} fill={n?'none':teal} stroke="#a4b4a9" strokeDasharray={n?'4 3':undefined}/>
        <circle cx="152" cy="83" r="40" fill={n?'none':teal} stroke={n?'#a4b4a9':'none'} strokeDasharray="4 3"/>
        {n===1&&<circle cx="152" cy="83" r="40" fill={teal} clipPath={'url(#'+uid+')'}/>}</>
    case 'points': {
      const points=[[49,52],[n?160:205,52],[205,114],[49,114]]
      return <><polygon points={points.map(p=>p.join(',')).join(' ')} fill={mint} stroke={teal} strokeWidth="2"/>{points.map(([x,y])=><Marker key={x+'-'+y} x={x} y={y}/>)}</>
    }
    case 'connector': {
      const y=n?94:42
      return <><path d={`M86 78 H130 V${y+13} H174`} fill="none" stroke={ink} strokeWidth="2.5"/><Pill x={24} y={64} text="접수"/><Pill x={174} y={y} text="처리"/><circle cx="174" cy={y+13} r="3.5" fill={orange}/></>
    }
    case 'eyedropper':
      return <><Box x={25} y={49} w={56} h={45} fill={teal}/><Box x={81} y={49} w={56} h={45} fill={orange}/><circle cx={n?109:52} cy={71} r="8" fill="none" stroke="white" strokeWidth="3"/><Word x={35} y={115}>참고 팔레트</Word><Box x={167} y={57} w={68} h={29} fill={n?orange:teal}/><Word x={188} y={77} size={12} fill="white" bold>신청</Word></>
    case 'painter':
      return <><Word x={40} y={83} size={28} fill={teal} bold>개요</Word><Word x={110} y={83} size={22} fill="#819189">→</Word><Word x={156} y={83} size={n?28:19} fill={n?teal:ink} bold={Boolean(n)}>일정</Word></>
    case 'crop':
      return <><Box x={90} y={39} w={85} h={85} fill="#ecf0e7"/><svg x="90" y="39" width="85" height="85" viewBox="0 0 150 85" preserveAspectRatio={n?'xMidYMid slice':'xMidYMid meet'}><rect width="150" height="85" fill="#d9e8de"/><Mug x={45} y={11}/><circle cx="11" cy="25" r="9" fill={orange}/><circle cx="141" cy="61" r="9" fill={orange}/></svg><Box x={90} y={39} w={85} h={85} fill="none" stroke={ink}/></>
    case 'opacity':
      return <><Box x={29} y={41} w={206} h={80} fill="#faf0dd"/><image href="/hero-art.webp" x="63" y="38" width="164" height="82" opacity={n ? .35 : 1}/><Word x={36} y={93} size={24} bold>봄 기획전</Word></>
    case 'background':
      return <><Box x={30} y={45} w={205} h={77} fill="#f5e4c3"/>{!n&&<Box x={64} y={49} w={136} h={66} fill="#bdc8c7"/>}<Mug x={96} y={52}/></>
    case 'compress': return <CompressedPicture low={Boolean(n)}/>
    case 'svg': return <g transform={n?'translate(97 47) scale(3)':'translate(120 70)'}><path d="M12 0 24 6v12l-12 6L0 18V6z" fill={teal}/><path d="m3 7 9 5 9-5M12 12v9" fill="none" stroke="#fff" strokeWidth="1.5"/></g>
    case 'size': {
      const w=n?165:124,x=(264-w)/2
      return <><Box x={x} y={36} w={w} h={93} fill="#f4e8ca" stroke="#cbbd99"/><Word x={132} y={88} size={23} bold textAnchor="middle">{n?'16 : 9':'4 : 3'}</Word></>
    }
    case 'sections':return <><Word x={27} y={50} bold>{n?'▸':'▾'} 현황</Word>{!n&&<><Pill x={53} y={56} text="실적" active={false}/><Pill x={121} y={56} text="원인" active={false}/></>}<Word x={27} y={n?77:99} bold>▾ 제안</Word><Pill x={53} y={n?84:106} text="대안"/><Pill x={121} y={n?84:106} text="일정"/></>
    case 'sorter':return <Flow items={n?['현황','근거','결론']:['현황','결론','근거']} active={n?1:2}/>
    case 'font':return <><Word x={30} y={85} size={27} bold fontFamily={n?'Georgia, "AppleMyungjo", "Batang", serif':'Arial, sans-serif'}>Spring 2026</Word><Word x={32} y={109} size={11}>{n?'포함된 명조체 예시':'대체된 고딕체 예시'}</Word></>
    case 'smartart':return n?<><path d="M129 65v15H77v9M129 80h53v9" fill="none" stroke={ink} strokeWidth="2"/><Pill x={97} y={41} text="운영팀"/><Pill x={47} y={89} text="기획" active={false}/><Pill x={151} y={89} text="지원" active={false}/></>:<>{['운영팀','기획','지원'].map((x,i)=><Word key={x} x={72} y={61+22*i} bold>• {x}</Word>)}</>
    case 'footer':return <><Word x={31} y={81} size={24} bold>{n?'운영 보고':'월별 판매 수량'}</Word>{!n&&<><Line x1={28} y1={107} x2={236} y2={107}/><Word x={29} y={123} size={10}>운영 보고</Word><Word x={226} y={123} size={10}>2</Word></>}</>
    case 'reuse':return <><Box x={25} y={44} w={87} h={62} fill={mint}/><Word x={35} y={81} bold>현재 테마</Word><Box x={125} y={44} w={110} h={62} fill={n?'#514e70':mint}/><Word x={134} y={81} bold fill={n?'#fff':ink}>가져온 소개</Word></>
    default:return null
  }
}

function Delivery({type,n}) {
  switch(type) {
    case 'morph':
      return <><circle cx="61" cy="85" r="12" fill="none" stroke="#a5b6ac" strokeDasharray="3 3"/><circle cx="201" cy="85" r="33" fill="none" stroke="#a5b6ac" strokeDasharray="3 3"/><circle cx={[61,131,201][n]} cy="85" r={[12,22,33][n]} fill={teal}/></>
    case 'anim-order':
      return <><Word x={28} y={57} size={11}>첫 번째 클릭</Word><Word x={28} y={88} size={19} bold>{n?'근거 · 대기 12분 → 8분':'결론 · 대기가 줄었다'}</Word><Line x1={29} y1={105} x2={201} y2={105} color={mint}/></>
    case 'trigger':
      return <><Word x={27} y={59} size={18} bold>한 시간은 몇 분?</Word><Pill x={26} y={75} text="힌트"/>{n===1&&<Word x={105} y={94} bold>30분의 두 배</Word>}</>
    case 'advance':
      return <><Word x={29} y={64} size={22} bold>{n?'운영 시간':'이용 안내'}</Word><Meter part={n?1:.6}/><Word x={28} y={112} size={11}>{n?'다음 슬라이드 · 2 / 3':'5초 뒤 넘김 · 3초 경과'}</Word></>
    case 'media-mark':
      return <><Word x={23} y={58} bold size={18}>{n?'제품 시연':'문제 소개'}</Word><Meter part={(n?8:3)/12}/>{[3,8].map(t=><g key={t}><path d={`M${20+222*t/12-3} 71l3 5 3-5z`} fill={orange}/><Word x={20+222*t/12} y={107} textAnchor="middle" size={11}>{t}초</Word></g>)}</>
    case 'media-trim': {
      const start=n?2:0,end=n?9:12,step=18
      return <><Box x={23} y={65} w={12*step} h={21}/><Box x={23+start*step} y={65} w={(end-start)*step} h={21} fill={teal}/><Word x={23+start*step} y={59} textAnchor="middle" size={12}>{start}초</Word><Word x={23+end*step} y={59} textAnchor="middle" size={12}>{end}초</Word><Word x={131} y={112} textAnchor="middle" bold>재생 {end-start}초</Word></>
    }
    case 'action':return n?<><Word x={29} y={66} size={22} bold>목차</Word><Word x={29} y={95}>01 현황　 02 제안　 03 부록</Word></>:<><Word x={30} y={68} size={22} bold>부록 · 조사표</Word><Pill x={30} y={85} w={101} text="목차로 돌아가기"/></>
    case 'zoom':return n===0?<Flow items={['현황','제안']} active={0}/>:<><Word x={29} y={60} size={12}>구역 첫 슬라이드</Word><Word x={30} y={100} size={28} bold>{n===1?'현황 분석':'다음 분기 제안'}</Word></>
    case 'presenter':return n?<><Box x={16} y={44} w={140} h={77} fill="#f0e8d7"/><Word x={26} y={87} bold>5월 운영 현황</Word><Box x={165} y={44} w={80} h={37}/><Word x={172} y={68} size={11}>다음 · 제안</Word><Word x={166} y={98} size={10}>내 노트</Word><Word x={166} y={112} size={10}>변화 원인 설명</Word></>:<><Word x={33} y={83} size={25} bold>5월 운영 현황</Word><Line x1={35} y1={100} x2={187} y2={100} color={teal}/></>
    case 'notes':return <><Box x={24} y={41} w={212} h={45} fill="#e2eee7"/><Word x={34} y={69} size={17} bold>{n?'다음 달 제안':'운영 현황'}</Word><Word x={28} y={103} size={10}>발표 노트</Word><Word x={28} y={119} size={12}>{n?'다음 달 일정 승인 여부를 묻기':'지난달 대비 수치의 기준 설명'}</Word></>
    case 'rehearse':return <><Word x={22} y={63} bold>도입  00:15</Word><Box x={22} y={71} w={60} h={12} fill={mint}/>{n===1&&<><Word x={92} y={63} bold>본문  00:35</Word><Box x={83} y={71} w={140} h={12} fill={teal}/></>}<Word x={24} y={111} size={17} bold>누적  {n?'00:50':'00:15'}</Word></>
    case 'hidden':return <><Flow items={['현황','근거','제안']} active={n?2:1}/>{n===1&&<><Box x={95} y={56} w={70} h={48} fill="white" opacity=".58"/><Line x1={98} y1={100} x2={160} y2={58} color={ink}/></>}</>
    case 'custom':return <Flow items={n?['현황','실행','결론']:['현황','결론']} active={n?1:0}/>
    case 'kiosk':return <><Flow items={['안내','체험','문의']} active={n===1?2:0}/>{n===2&&<path d="M204 110v8H55v-8m-4 5 4-5 4 5" fill="none" stroke={orange} strokeWidth="2"/>}</>
    case 'live-captions':return <><Word x={23} y={65} size={22} bold>월간 리뷰</Word><Line x1={24} x2={164} y1={80} y2={80} color={mint}/>{n===1&&<><Box x={16} y={94} w={231} h={27} fill={ink}/><Word x={132} y={112} size={12} fill="white" textAnchor="middle">이번 달에는 48건을 접수했습니다.</Word></>}</>
    case 'media-captions':return <><Box x={27} y={40} w={208} h={77} fill="#d7e7db"/><Mug x={n?97:63} y={40}/><Box x={27} y={92} w={208} h={25} fill={ink}/><Word x={131} y={109} size={12} fill="white" textAnchor="middle">{n?'손잡이를 잡습니다.':'제품을 꺼냅니다.'}</Word><Meter x={27} y={120} w={208} part={n ? .75 : .25}/></>
    case 'laser':
    case 'ink':return <><Word x={28} y={61}>4월</Word><Word x={28} y={95} size={27} bold>32건</Word><Word x={151} y={61}>5월 목표</Word><Word x={151} y={95} size={27} bold>48건</Word>{type==='laser'?<circle cx={n?222:101} cy={84} r="5" fill="#cc351d"/>:n===1&&<path d="M150 102q25 3 62-2" fill="none" stroke={orange} strokeWidth="4"/>}</>
    case 'handout':return <><Box x={77} y={32} w={111} h={99} fill="#fff" stroke="#94a99f"/>{Array.from({length:n?6:3},(_,i)=>{
      const x=n?85+(i%2)*50:85,y=42+(n?Math.floor(i/2):i)*29
      return <g key={i}><Box x={x} y={y} w={39} h={22} fill={i%2?mint:pale}/><Word x={x+5} y={y+15} size={10}>{i+1}</Word>{!n&&[4,10,16].map(d=><Line key={d} x1={133} x2={178} y1={y+d} y2={y+d} width={1}/>)}</g>
    })}</>
    case 'reading':return <><Word x={26} y={63} size={16} bold>가입 현황</Word><Word x={26} y={103} size={28} bold>48명</Word><Line x1={135} x2={135} y1={42} y2={119}/><Word x={148} y={63} size={12}>읽기 순서</Word><Word x={148} y={87} bold>① {n?'가입 현황':'48명'}</Word><Word x={148} y={109} bold>② {n?'48명':'가입 현황'}</Word></>
    case 'record':return <>{[1,2,3].map((p,i)=><g key={p}><Word x={28} y={57+i*27} size={12}>장 {p}</Word>{[10,18,9,14,20,8,12,6,14].map((h,j)=><Box key={j} x={69+j*12} y={52+i*27-(n&&p===2?22-h:h)/2} w={7} h={n&&p===2?22-h:h} fill={n&&p===2?orange:teal}/>)}<Word x={185} y={56+i*27} size={11}>테이크 {n&&p===2?'2':'1'}</Word></g>)}</>
    case 'export': {
      const first=n?4:2,second=n?4:5
      return <><Box x={25} y={60} w={first*25} h={32} fill={mint}/><Box x={25+first*25} y={60} w={second*25} h={32} fill={teal}/>
        <Word x={31} y={81} size={12}>1장 {first}초</Word><Word x={31+first*25} y={81} size={12} fill="#fff">2장 {second}초</Word><Word x={27} y={115} bold>영상 길이　{first+second}초</Word></>
    }
    case 'cameo': {
      const x=n?54:183
      return <><Chart x={105} y={66} w={115}/><circle cx={x} cy={82} r={28} fill="#dce7da" stroke={teal}/><circle cx={x} cy={75} r={8} fill={ink}/><path d={`M${x-13} 99q0-24 13-21q14 0 14 21z`} fill={teal}/></>
    }
    default:return null
  }
}

const headings = {
  selection:'표지 편집',stack:'겹치는 면',group:'상품 라벨 이동',merge:'새 아이콘의 윤곽',points:'배너 모서리',connector:'접수 절차',eyedropper:'브랜드 색 적용',painter:'제목 서식',crop:'정사각형 제품 사진',opacity:'표지 배경',background:'제품 이미지',compress:'그림 확대 비교',svg:'배송 아이콘',size:'발표 화면',sections:'장표 목록',sorter:'보고 순서',font:'공유할 표지',smartart:'운영 조직',footer:'공통 바닥글',reuse:'소개 장표 가져오기',morph:'개체 위치와 크기','anim-order':'발표 효과 순서',trigger:'퀴즈 장표',advance:'안내 화면','media-mark':'시연 영상','media-trim':'제품 소개 재생 구간',action:'장표 탐색',zoom:'발표 구역',presenter:'화면 출력',notes:'장표별 메모',rehearse:'연습 시간',hidden:'발표 순서',custom:'청중별 발표',kiosk:'전시장 안내','live-captions':'샘플 발언 자막','media-captions':'제품 영상 자막',laser:'실적과 목표',ink:'실적과 목표',handout:'인쇄 미리 보기',reading:'화면 읽기',record:'장표별 녹음',export:'영상 타임라인',cameo:'발표자 프레임'
}

function ToolExample({type,live}) {
  const [step,setStep]=useState(0)
  const uid=useId()
  const choices=variants[type]
  const n=live?step:type==='compress'?0:1
  return <div className={'pptx-example'+(live?' pptx-live':' pptx-thumb')}>
    <div className="pptx-stage"><svg className="pptx-paper" viewBox="0 0 264 142" aria-hidden="true">
      <rect width="264" height="142" rx="2" fill="#fffdfa"/>
      <rect x="17" y="13" width="4" height="15" rx="1" fill={orange}/>
      <Word x={28} y={25} size={13} bold>{headings[type]}</Word>
      <Editing type={type} n={n} uid={'ppt-'+uid.replace(/[^a-zA-Z0-9_-]/g,'')}/><Delivery type={type} n={n}/>
    </svg></div>
    {live&&<><div className="pptx-options" role="group" aria-label={headings[type]+' 예시 설정'}>{choices.map(([label],i)=><button type="button" key={label} aria-pressed={step===i} onClick={()=>setStep(i)}>{label}</button>)}</div>
      <p className="pptx-readout" role="status">{choices[step][1]}</p></>}
  </div>
}

export default function PptToolExamples({kind,live=false}) {
  const type=kind.replace(/^ppt-tool-/,'')
  return variants[type]?<ToolExample key={type} type={type} live={live}/>:null
}
